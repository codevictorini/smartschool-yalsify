"use strict";

const YALSIFY_SITE_ORIGIN = "https://codevictorini.github.io";
const GRADE_STORAGE_KEY = "yalsifyGrades";
const PLANNER_STORAGE_KEY = "yalsifyPlanner";
const PROFILE_STORAGE_KEY = "gg_profile";
const GRADE_BADGE_ENABLED_KEY = "yalsify_grade_badge_enabled";

function postGradeUpdate(payload, planner, accentColor, badgeEnabled) {
  window.postMessage(
    {
      source: "yalsify-extension",
      type: "yalsify-extension-grades-updated",
      payload,
      planner,
      accentColor:
        typeof accentColor === "string" && /^#[0-9a-f]{6}$/i.test(accentColor)
          ? accentColor
          : null,
      badgeEnabled: typeof badgeEnabled === "boolean" ? badgeEnabled : null,
    },
    YALSIFY_SITE_ORIGIN
  );
}

window.addEventListener("message", (event) => {
  const request = event.data;
  if (
    location.origin !== YALSIFY_SITE_ORIGIN ||
    event.source !== window ||
    event.origin !== YALSIFY_SITE_ORIGIN ||
    request?.source !== "yalsify-web" ||
    request.type !== "yalsify-request-extension-grades" ||
    typeof request.requestId !== "string" ||
    request.requestId.length > 128
  ) {
    return;
  }

  chrome.storage.local.get(
    [GRADE_STORAGE_KEY, PLANNER_STORAGE_KEY, PROFILE_STORAGE_KEY, GRADE_BADGE_ENABLED_KEY],
    (result) => {
      const error = chrome.runtime.lastError?.message || null;
      const accentColor = result?.[PROFILE_STORAGE_KEY]?.colors?.navigation;
      window.postMessage(
        {
          source: "yalsify-extension",
          type: "yalsify-extension-grades",
          requestId: request.requestId,
          payload: error ? null : result?.[GRADE_STORAGE_KEY] || null,
          planner: error ? null : result?.[PLANNER_STORAGE_KEY] || null,
          accentColor:
            !error && typeof accentColor === "string" && /^#[0-9a-f]{6}$/i.test(accentColor)
              ? accentColor
              : null,
          badgeEnabled: result?.[GRADE_BADGE_ENABLED_KEY] !== false,
          error,
        },
        YALSIFY_SITE_ORIGIN
      );
    }
  );
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (location.origin !== YALSIFY_SITE_ORIGIN || area !== "local") return;
  const grades = changes[GRADE_STORAGE_KEY];
  const planner = changes[PLANNER_STORAGE_KEY];
  const profile = changes[PROFILE_STORAGE_KEY];
  const badgePreference = changes[GRADE_BADGE_ENABLED_KEY];
  if (!grades && !planner && !profile && !badgePreference) return;
  const accentColor = profile
    ? profile.newValue?.colors?.navigation
    : undefined;
  postGradeUpdate(
    grades?.newValue || null,
    planner?.newValue || null,
    accentColor,
    badgePreference ? badgePreference.newValue !== false : undefined
  );
});
