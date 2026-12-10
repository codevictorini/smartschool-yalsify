"use strict";

(() => {
  const GRADE_STORAGE_KEY = "yalsifyGrades";
  const EXTENSION_ENABLED_KEY = "yalsify_extension_enabled";
  const REFRESH_INTERVAL_MS = 60 * 1000;
  const MAX_GRADES = 10000;
  let captureInProgress = false;

  if (window.top !== window) return;

  function readStoredState() {
    return new Promise((resolve, reject) => {
      chrome.storage.local.get(
        { [GRADE_STORAGE_KEY]: null, [EXTENSION_ENABLED_KEY]: true },
        (result) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
            return;
          }
          resolve({
            payload: result[GRADE_STORAGE_KEY],
            enabled: result[EXTENSION_ENABLED_KEY] !== false,
          });
        }
      );
    });
  }

  function savePayload(payload) {
    return new Promise((resolve, reject) => {
      chrome.storage.local.set({ [GRADE_STORAGE_KEY]: payload }, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        resolve();
      });
    });
  }

  function createGradeRows(evaluations) {
    const grades = [];
    for (const evaluation of evaluations) {
      if (evaluation?.type !== "normal") continue;
      const description = String(evaluation.graphic?.description || "");
      const match = description.match(/^([\d,.]+)\/([\d,.]+)$/);
      let score = description || "—";
      let percent = null;
      if (match) {
        const numerator = Number.parseFloat(match[1].replace(",", "."));
        const denominator = Number.parseFloat(match[2].replace(",", "."));
        if (Number.isFinite(numerator) && Number.isFinite(denominator)) {
          score = `${numerator}/${denominator}`;
          if (denominator > 0) percent = (numerator / denominator) * 100;
        }
      }

      for (const course of Array.isArray(evaluation.courses) ? evaluation.courses : []) {
        grades.push({
          period: String(evaluation.period?.name || "Onbekend"),
          course: String(course?.name || "Onbekend vak"),
          name: String(evaluation.name || "Evaluatie"),
          date: String(evaluation.date || ""),
          score,
          percent,
        });
        if (grades.length > MAX_GRADES) {
          throw new Error("Smartschool heeft meer resultaten teruggegeven dan Yalsify kan bewaren.");
        }
      }
    }
    return grades;
  }

  function looksLoggedOut() {
    const path = location.pathname.toLocaleLowerCase("nl-NL");
    if (/\/(login|log-in|aanmelden|signin|sign-in|auth)(\/|$)/.test(path)) return true;
    if (document.querySelector("input[type='password']")) return true;
    return !document.querySelector(".topnav, .smsc-top-bar, .smsc-top, #smsc-top, .smsc-header, header, [role='banner']");
  }

  async function captureGrades() {
    if (captureInProgress || looksLoggedOut()) return;
    captureInProgress = true;
    try {
      const state = await readStoredState();
      if (!state.enabled) return;
      const lastUpdate = Date.parse(state.payload?.exportedAt || "");
      const age = Date.now() - lastUpdate;
      const hasValidPayload =
        state.payload?.format === "yalsify-grades" &&
        state.payload.version === 1 &&
        Array.isArray(state.payload.grades) &&
        state.payload.grades.length <= MAX_GRADES;
      if (
        hasValidPayload &&
        Number.isFinite(lastUpdate) &&
        age >= 0 &&
        age < REFRESH_INTERVAL_MS
      ) {
        return;
      }

      const response = await fetch("/results/api/v1/evaluations?itemsOnPage=500", {
        credentials: "include",
      });
      if (!response.ok) throw new Error(`Smartschool antwoordde met ${response.status}`);
      const evaluations = await response.json();
      if (!Array.isArray(evaluations)) {
        throw new Error("Smartschool gaf een onverwacht formaat voor de punten terug.");
      }

      await savePayload({
        format: "yalsify-grades",
        version: 1,
        exportedAt: new Date().toISOString(),
        grades: createGradeRows(evaluations),
      });
    } catch (error) {
      console.error("Yalsify kon Smartschool-punten niet automatisch bijwerken:", error);
    } finally {
      captureInProgress = false;
    }
  }

  void captureGrades();
  window.setInterval(() => void captureGrades(), REFRESH_INTERVAL_MS);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void captureGrades();
  });
})();
