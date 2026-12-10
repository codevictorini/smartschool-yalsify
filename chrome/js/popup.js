"use strict";

const GRADE_STORAGE_KEY = "yalsifyGrades";
const PROFILE_STORAGE_KEY = "gg_profile";
const EXTENSION_ENABLED_KEY = "yalsify_extension_enabled";
const GRADE_BADGE_ENABLED_KEY = "yalsify_grade_badge_enabled";
const GRADE_BADGE_NOTICE_KEY = "yalsify_grade_badge_notice";
const averageElement = document.getElementById("average");
const countElement = document.getElementById("count");
const statusElement = document.getElementById("status");
const extensionToggle = document.getElementById("yalsify-enabled");
const extensionToggleLabel = document.getElementById("yalsify-toggle-label");
const extensionToggleStatus = document.getElementById("yalsify-toggle-status");
const badgeToggle = document.getElementById("grade-alert");
const badgeStatusElement = document.getElementById("grade-badge-status");
let currentGradePayload = null;
let currentBadgeEnabled = true;
let currentBadgeNotice = null;
let currentExtensionEnabled = true;

function renderExtensionPreference(enabled) {
  currentExtensionEnabled = enabled;
  extensionToggle.checked = enabled;
  extensionToggleLabel.textContent = enabled ? "Yalsify-extensie aan" : "Yalsify-extensie uit";
  extensionToggle.setAttribute("aria-label", enabled ? "Yalsify-extensie uitzetten" : "Yalsify-extensie aanzetten");
}

function saveExtensionPreference(enabled) {
  extensionToggle.disabled = true;
  extensionToggleStatus.hidden = false;
  extensionToggleStatus.textContent = "Instelling opslaan…";

  const onSaved = () => {
    const error = chrome.runtime.lastError;
    extensionToggle.disabled = false;
    if (error) {
      renderExtensionPreference(currentExtensionEnabled);
      extensionToggleStatus.textContent = `Instelling kon niet worden opgeslagen: ${error.message}`;
      return;
    }
    renderExtensionPreference(enabled);
    extensionToggleStatus.textContent = enabled
      ? "Yalsify is ingeschakeld."
      : "Yalsify is uitgeschakeld. Herlaad Smartschool om dit toe te passen.";
  };

  if (typeof browser !== "undefined") {
    browser.storage.local.set({ [EXTENSION_ENABLED_KEY]: enabled }).then(
      () => {
        extensionToggle.disabled = false;
        renderExtensionPreference(enabled);
        extensionToggleStatus.textContent = enabled
          ? "Yalsify is ingeschakeld."
          : "Yalsify is uitgeschakeld. Herlaad Smartschool om dit toe te passen.";
      },
      (error) => {
        extensionToggle.disabled = false;
        renderExtensionPreference(currentExtensionEnabled);
        extensionToggleStatus.textContent = `Instelling kon niet worden opgeslagen: ${error.message}`;
      }
    );
    return;
  }
  chrome.storage.local.set({ [EXTENSION_ENABLED_KEY]: enabled }, onSaved);
}

function applyAccentColor(profile) {
  const accentColor = profile?.colors?.navigation;
  if (typeof accentColor === "string" && /^#[0-9a-f]{6}$/i.test(accentColor)) {
    document.documentElement.style.setProperty("--accent", accentColor);
    const darkAccent = [1, 3, 5]
      .map((index) => Math.round(Number.parseInt(accentColor.slice(index, index + 2), 16) * 0.84).toString(16).padStart(2, "0"))
      .join("");
    document.documentElement.style.setProperty("--accent-dark", `#${darkAccent}`);
  }
}

function calculateAverage(payload) {
  if (
    !payload ||
    payload.format !== "yalsify-grades" ||
    payload.version !== 1 ||
    !Array.isArray(payload.grades)
  ) {
    return null;
  }

  let total = 0;
  let weight = 0;
  let count = 0;
  for (const grade of payload.grades) {
    if (!grade || typeof grade !== "object") continue;
    const score = typeof grade.score === "string"
      ? grade.score.match(/^([\d,.]+)\/([\d,.]+)$/)
      : null;
    if (score) {
      const numerator = Number.parseFloat(score[1].replace(",", "."));
      const denominator = Number.parseFloat(score[2].replace(",", "."));
      if (Number.isFinite(numerator) && Number.isFinite(denominator) && denominator > 0) {
        total += (numerator / denominator) * 100 * denominator;
        weight += denominator;
        count += 1;
        continue;
      }
    }
    if (typeof grade.percent === "number" && Number.isFinite(grade.percent)) {
      total += grade.percent;
      weight += 1;
      count += 1;
    }
  }
  return count && weight > 0 ? { percent: total / weight, count } : null;
}

function renderGrades(payload) {
  currentGradePayload = payload;
  const result = calculateAverage(payload);
  if (!result) {
    averageElement.textContent = "—";
    countElement.textContent = "Nog geen punten opgeslagen.";
    statusElement.textContent = "Open Smartschool met de extensie; je punten worden automatisch bijgewerkt.";
    return;
  }

  averageElement.textContent = `${result.percent.toLocaleString("nl-BE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}%`;
  countElement.textContent = `${result.count} ${result.count === 1 ? "resultaat" : "resultaten"}`;
  const updatedAt = new Date(payload.exportedAt);
  statusElement.textContent = Number.isNaN(updatedAt.getTime())
    ? "Automatisch opgeslagen op dit apparaat."
    : `Bijgewerkt op ${updatedAt.toLocaleDateString("nl-BE")} om ${updatedAt.toLocaleTimeString("nl-BE", {
        hour: "2-digit",
        minute: "2-digit",
      })}.`;
}

function hasGradePayload(payload) {
  return Boolean(
    payload &&
    payload.format === "yalsify-grades" &&
    payload.version === 1 &&
    Array.isArray(payload.grades)
  );
}

function renderBadgeNotice() {
  badgeStatusElement.hidden = false;
  badgeStatusElement.className = "";

  if (!currentBadgeEnabled) {
    badgeStatusElement.classList.add("disabled");
    badgeStatusElement.textContent = "Puntenmeldingen staan uit.";
    return;
  }
  if (!hasGradePayload(currentGradePayload)) {
    badgeStatusElement.classList.add("error");
    badgeStatusElement.textContent = "Rood !: er zijn nog geen punten opgehaald. Open Smartschool met de extensie om je punten te laden.";
    return;
  }
  if (currentGradePayload.grades.length === 0) {
    badgeStatusElement.classList.add("error");
    badgeStatusElement.textContent = "Rood !: Smartschool heeft nog geen resultaten doorgegeven.";
    return;
  }

  const notice = currentBadgeNotice;
  if (notice?.type === "new-grade" && Array.isArray(notice.grades) && notice.grades.length) {
    const descriptions = notice.grades.slice(0, 3).map((grade) => {
      const course = typeof grade?.course === "string" && grade.course.trim()
        ? grade.course.trim()
        : "Onbekend vak";
      const name = typeof grade?.name === "string" && grade.name.trim()
        ? grade.name.trim()
        : "Nieuw resultaat";
      const score = typeof grade?.score === "string" && grade.score.trim()
        ? grade.score.trim()
        : typeof grade?.percent === "number" && Number.isFinite(grade.percent)
          ? `${grade.percent.toLocaleString("nl-BE")}%`
          : "";
      return `${course} — ${name}${score ? ` (${score})` : ""}`;
    });
    const totalCount = Number.isInteger(notice.totalCount) && notice.totalCount > descriptions.length
      ? notice.totalCount
      : descriptions.length;
    const more = totalCount > descriptions.length
      ? ` en nog ${totalCount - descriptions.length} ${totalCount - descriptions.length === 1 ? "punt" : "punten"}`
      : "";
    badgeStatusElement.classList.add("success");
    badgeStatusElement.textContent = `Groen +${totalCount}: nieuw ${descriptions.length === 1 ? "punt" : "punten"} — ${descriptions.join("; ")}${more}.`;
    acknowledgeBadgeNotice(notice.id);
    return;
  }

  badgeStatusElement.hidden = true;
  badgeStatusElement.textContent = "";
}

function acknowledgeBadgeNotice(id) {
  if (typeof id !== "string") return;
  currentBadgeNotice = null;
  chrome.runtime.sendMessage(
    { type: "yalsify-ack-grade-badge-notice", id },
    () => {
      if (chrome.runtime.lastError) {
        statusElement.textContent = `Puntmelding kon niet worden bevestigd: ${chrome.runtime.lastError.message}`;
      }
    }
  );
}

function showStorageError(error) {
  statusElement.textContent = error?.message || "Punten konden niet worden geladen.";
  badgeStatusElement.hidden = false;
  badgeStatusElement.className = "error";
  badgeStatusElement.textContent = "De status van de puntenmelding kon niet worden geladen.";
}

function sendBadgePreference(enabled) {
  chrome.runtime.sendMessage(
    { type: "yalsify-set-grade-badge-enabled", enabled },
    (response) => {
      if (chrome.runtime.lastError) {
        statusElement.textContent = chrome.runtime.lastError.message;
        badgeToggle.checked = !enabled;
      } else if (response?.error) {
        statusElement.textContent = response.error;
        badgeToggle.checked = !enabled;
      } else {
        currentBadgeEnabled = enabled;
        renderBadgeNotice();
      }
    }
  );
}

badgeToggle.addEventListener("change", () => sendBadgePreference(badgeToggle.checked));
extensionToggle.addEventListener("change", () => saveExtensionPreference(extensionToggle.checked));

if (typeof browser !== "undefined") {
  browser.storage.local.get([
    GRADE_STORAGE_KEY,
    PROFILE_STORAGE_KEY,
    EXTENSION_ENABLED_KEY,
    GRADE_BADGE_ENABLED_KEY,
    GRADE_BADGE_NOTICE_KEY,
  ]).then(
    (result) => {
      applyAccentColor(result[PROFILE_STORAGE_KEY]);
      renderExtensionPreference(result[EXTENSION_ENABLED_KEY] !== false);
      renderGrades(result[GRADE_STORAGE_KEY]);
      badgeToggle.checked = result[GRADE_BADGE_ENABLED_KEY] !== false;
      currentBadgeEnabled = badgeToggle.checked;
      currentBadgeNotice = result[GRADE_BADGE_NOTICE_KEY] || null;
      renderBadgeNotice();
      chrome.runtime.sendMessage({ type: "yalsify-popup-opened" }, () => {
        void chrome.runtime.lastError;
      });
    },
    showStorageError
  );
} else {
  chrome.storage.local.get([
    GRADE_STORAGE_KEY,
    PROFILE_STORAGE_KEY,
    EXTENSION_ENABLED_KEY,
    GRADE_BADGE_ENABLED_KEY,
    GRADE_BADGE_NOTICE_KEY,
  ], (result) => {
    if (chrome.runtime.lastError) showStorageError(chrome.runtime.lastError);
    else {
      applyAccentColor(result[PROFILE_STORAGE_KEY]);
      renderExtensionPreference(result[EXTENSION_ENABLED_KEY] !== false);
      renderGrades(result[GRADE_STORAGE_KEY]);
      badgeToggle.checked = result[GRADE_BADGE_ENABLED_KEY] !== false;
      currentBadgeEnabled = badgeToggle.checked;
      currentBadgeNotice = result[GRADE_BADGE_NOTICE_KEY] || null;
      renderBadgeNotice();
      chrome.runtime.sendMessage({ type: "yalsify-popup-opened" }, () => {
        void chrome.runtime.lastError;
      });
    }

  });
}

(() => {
  const STREAK_ENABLED_KEY = "yalsify_streak_enabled";
  const toggle = document.getElementById("streak-enabled");
  if (!toggle) return;
  const storage = (typeof browser !== "undefined" ? browser : chrome).storage.local;
  Promise.resolve(storage.get({ [STREAK_ENABLED_KEY]: true })).then((stored) => {
    toggle.checked = stored[STREAK_ENABLED_KEY] !== false;
  });
  toggle.addEventListener("change", () => {
    Promise.resolve(storage.set({ [STREAK_ENABLED_KEY]: toggle.checked })).catch(() => {
      toggle.checked = !toggle.checked;
    });
  });
})();

(() => {
  const button = document.getElementById("whats-new-btn");
  const status = document.getElementById("whats-new-status");
  if (!button) return;
  const api = typeof browser !== "undefined" ? browser : chrome;
  const say = (text) => {
    status.textContent = text;
    status.hidden = false;
  };
  button.addEventListener("click", async () => {
    const version = api.runtime.getManifest().version;
    try {
      const [tab] = await api.tabs.query({ active: true, currentWindow: true });
      if (tab?.id !== undefined) {
        const response = await api.tabs.sendMessage(tab.id, { type: "yalsify-show-whats-new", version });
        if (response?.shown) {
          window.close();
          return;
        }
      }
    } catch (error) {}
    await api.storage.local.set({ yalsify_whats_new_pending: { version } });
    say("Open Smartschool: What's new verschijnt daar zodra je de pagina laadt.");
  });
})();
