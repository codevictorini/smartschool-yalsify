"use strict";

(() => {
  if (window.top !== window) return;

  const apiEvaluationPath = /\/(?:results\/)?api\/v1\/evaluations\/?(?:$|\/)/;
  if (!apiEvaluationPath.test(location.pathname)) return;

  const resultsUrl = new URL("/results", location.origin);
  if (location.href !== resultsUrl.href) {
    location.replace(resultsUrl.href);
  }
})();
