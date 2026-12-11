

"use strict";

const GG_STYLE_ID = "gg-style";
const GG_MODAL_ID = "gg-modal";
const GG_BTN_ID = "gg-sidebar-btn";
const GG_SIDEBAR = ".sidebar-results>:first-child";
const GG_PREVIEW_STORAGE_KEY = "yalsifyScorePreview";
const GG_SETTINGS_STORAGE_KEY = "yalsifyGridSettings";
const GG_GRADE_STORAGE_KEY = "yalsifyGrades";
const GG_EXTENSION_ENABLED_KEY = "yalsify_extension_enabled";
const GG_YALS_ORIGIN = "https://yals.netlify.app";
const GG_YALS_SYNC_URL = `${GG_YALS_ORIGIN}/sync.html`;
const GG_DEFAULT_GRADE_COLORS = Object.freeze({
  goodBg: "#e8f4ed",
  goodText: "#1c7045",
  midBg: "#fff0e7",
  midText: "#a74413",
  lowBg: "#fbeaec",
  lowText: "#a52d38",
});
let ggScorePreview = "actual";
let ggGridSettings = {
  showStats: true,
  showCourses: true,
  showPoints: true,
  showScoreChips: true,
  showProgress: true,
  neutralGrades: false,
  gradeColors: { ...GG_DEFAULT_GRADE_COLORS },
  passMark: 50,
  goodMark: 70,
  density: "comfortable",
  accent: "blue",
  sortOrder: "date-desc",
};
let ggCloseTimer = null;
const ggGradeSyncTargets = {
  yals: {
    origin: GG_YALS_ORIGIN,
    url: GG_YALS_SYNC_URL,
    label: "Sync with YALS",
    connecting: "Verbinden met YALS...",
    sent: "Punten verzonden...",
    timeoutMessage: "Geen verbinding met YALS. Controleer of YALS geladen is en probeer opnieuw.",
    popupMessage: "YALS kon niet worden geopend. Sta pop-ups toe voor Smartschool en probeer opnieuw.",
  },
};
const ggGradeSyncStates = {
  yals: { popup: null, payload: null, nonce: null, button: null, timeout: null },
};
let ggExtensionEnabled = false;

let ggSidebarObs = null;
let ggButtonResizeObs = null;
let ggButtonLayout = null;
window.addEventListener("resize", () => ggButtonLayout?.());

function ggFindSidebar() {
  return (
    document.querySelector(GG_SIDEBAR) ||
    document.querySelector('.sidebar-results [class*="itemsWrapper"]') ||
    document.querySelector(".sidebar-results ul, .sidebar-results ol") ||
    document.querySelector(".sidebar-results")
  );
}
let ggEnsureQueued = false;
function ggEnsureButton() {
  ggEnsureQueued = false;
  if (!ggExtensionEnabled) return;
  const sidebar = ggFindSidebar();
  if (!sidebar) return;
  const button = document.getElementById(GG_BTN_ID);
  if (!button || !sidebar.closest(".sidebar-results")?.contains(button)) {
    button?.closest("li,[class*=\"optionWrapper\"]")?.remove();
    document.getElementById(GG_BTN_ID)?.remove();
    ggInjectButton();
  }
}
function ggQueueEnsure() {
  if (ggEnsureQueued) return;
  ggEnsureQueued = true;
  setTimeout(ggEnsureButton, 50);
}
const ggMainObs = new MutationObserver(() => {
  if (document.querySelector(".sidebar-results")) ggQueueEnsure();
});
ggMainObs.observe(document.documentElement, { childList: true, subtree: true });

document.addEventListener(
  "click",
  (event) => {
    if (!ggExtensionEnabled) return;
    const target = event.target instanceof Element ? event.target.closest(`#${GG_BTN_ID}`) : null;
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    ggOpen();
  },
  true
);

function ggInjectNativeButton(toolbar) {
  const wrapper =
    toolbar.querySelector('[class*="itemsWrapper"]') ||
    toolbar.querySelector("ul") ||
    toolbar.querySelector("ol") ||
    toolbar;
  const sample =
    wrapper.querySelector('[class*="optionWrapper"]:not(:has(button[aria-current]))') ||
    wrapper.querySelector("li[class]:not(:has(button[aria-current]))") ||
    wrapper.querySelector("li:not(:has(button[aria-current]))") ||
    wrapper.querySelector('[class*="optionWrapper"]') ||
    wrapper.querySelector("li[class]") ||
    wrapper.querySelector("li") ||
    wrapper.querySelector('[role="listitem"]');
  if (!sample) return false;

  const clone = sample.cloneNode(true);
  const btn = clone.querySelector("button");
  if (!btn) return false;

  clone.removeAttribute("id");
  clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  clone.setAttribute("data-selected", "false");
  btn.id = GG_BTN_ID;
  btn.type = "button";
  btn.removeAttribute("aria-current");
  btn.setAttribute("aria-label", "Yalsify");
  btn.setAttribute("title", "Yalsify");
  btn.setAttribute("data-selected", "false");

  const icon = btn.querySelector('[data-type="icon"]');
  if (icon) {
    icon.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="display:block">
      <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
      <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
      <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
      <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
    </svg>`;
  }
  const label =
    btn.querySelector('[data-type="label"]') ||
    btn.querySelector('[class*="label"]') ||
    [...btn.querySelectorAll("*")].find(
      (el) => !el.querySelector("*") && el.textContent.trim() && !el.closest('[data-type="icon"]') && !el.closest("svg")
    );
  if (label) label.textContent = "Yalsify";

  btn.addEventListener(
    "click",
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      ggOpen();
    },
    true
  );
  wrapper.appendChild(clone);

  if (label) {
    const siblingLabel = [...wrapper.querySelectorAll('[class*="label"]')].find((el) => !btn.contains(el));
    if (siblingLabel) {
      const sync = () => {
        const hidden = siblingLabel.getAttribute("aria-hidden");
        if (hidden !== null) label.setAttribute("aria-hidden", hidden);
      };
      sync();
      new MutationObserver(sync).observe(siblingLabel, { attributes: true, attributeFilter: ["aria-hidden"] });
    }
  }
  return true;
}

function ggInjectButton() {
  if (!ggExtensionEnabled) return;
  const sidebar = ggFindSidebar();
  if (!sidebar) return;

  const sidebarRoot = sidebar.closest(".sidebar-results") || sidebar;
  if (sidebarRoot.dataset.ggCloseBound !== "1") {
    sidebarRoot.dataset.ggCloseBound = "1";
    sidebarRoot.addEventListener(
      "click",
      (event) => {
        const target = event.target.closest("a, button");
        if (!target || target.id === GG_BTN_ID) return;
        const panel = document.getElementById(GG_MODAL_ID);
        if (panel && !panel.hidden) ggClose();
      },
      true
    );
  }

  if (!document.getElementById(GG_BTN_ID) && ggInjectNativeButton(sidebarRoot)) return;

  if (!document.getElementById(GG_BTN_ID)) {
    const tmplLi = sidebar.querySelector("li");
    const tmplLink = tmplLi?.querySelector("a, button");

    if (tmplLi && tmplLink) {
      const li = tmplLi.cloneNode(true);
      const lnk = li.querySelector("a, button");

      li.removeAttribute("id");
      li.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      [li, ...li.querySelectorAll("*")].forEach((el) => {
        Array.from(el.attributes).forEach((attribute) => {
          if (/^on/i.test(attribute.name)) el.removeAttribute(attribute.name);
        });
      });
      lnk.id = GG_BTN_ID;
      lnk.removeAttribute("href");
      lnk.removeAttribute("data-href");
      lnk.removeAttribute("data-id");
      lnk.style.cursor = "pointer";

      const labels = [];
      lnk.querySelectorAll("*").forEach((el) => {
        if (el.children.length === 0 && el.textContent.trim().length > 0) {
          el.textContent = "Yalsify-punten";
          el.dataset.ggLabel = "true";
          labels.push(el);
        }
      });
      Array.from(lnk.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          const label = document.createElement("span");
          label.dataset.ggLabel = "true";
          label.textContent = "Yalsify-punten";
          node.replaceWith(label);
          labels.push(label);
        }
      });
      lnk.setAttribute("aria-label", "Yalsify-punten openen");
      lnk.title = "Yalsify-punten openen";

      const imgEl = lnk.querySelector("img");
      const svgEl = lnk.querySelector("svg");
      const iconTarget = imgEl || svgEl;
      if (iconTarget) {
        const ns = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        ns.setAttribute("width", "24");
        ns.setAttribute("height", "24");
        ns.setAttribute("viewBox", "0 0 24 24");
        ns.setAttribute("fill", "none");
        ns.style.cssText = iconTarget.style.cssText;
        if (imgEl) {
          ns.setAttribute("width", imgEl.width || imgEl.getAttribute("width") || "24");
          ns.setAttribute("height", imgEl.height || imgEl.getAttribute("height") || "24");
        }
        ns.innerHTML = `
          <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
          <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
        `;
        iconTarget.replaceWith(ns);
      }

      lnk.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        ggOpen();
      });

      ggButtonResizeObs?.disconnect();
      ggButtonLayout = () => {
        const collapsed = sidebar.getBoundingClientRect().width <= 120;
        lnk.dataset.ggCollapsed = String(collapsed);
        labels.forEach((label) => {
          label.hidden = collapsed;
        });
      };
      if (typeof ResizeObserver === "function") {
        ggButtonResizeObs = new ResizeObserver(ggButtonLayout);
        ggButtonResizeObs.observe(sidebar);
      }
      sidebar.appendChild(li);
      ggButtonLayout();
    } else {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      const label = document.createElement("span");
      btn.id = GG_BTN_ID;
      btn.type = "button";
      btn.style.cssText = `
        display:flex;flex-direction:row;align-items:center;
        width:100%;min-height:48px;padding:0 .833rem;gap:.6rem;
        border:none;border-radius:.5rem;background:transparent;
        cursor:pointer;font-family:inherit;font-size:.875rem;
        color:inherit;text-align:left;
      `;
      btn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="flex-shrink:0">
          <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
          <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
        </svg>
      `;
      label.textContent = "Yalsify-punten";
      label.dataset.ggLabel = "true";
      btn.appendChild(label);
      btn.addEventListener("click", ggOpen);
      li.appendChild(btn);
      ggButtonResizeObs?.disconnect();
      ggButtonLayout = () => {
        const collapsed = sidebar.getBoundingClientRect().width <= 120;
        btn.dataset.ggCollapsed = String(collapsed);
        label.hidden = collapsed;
      };
      if (typeof ResizeObserver === "function") {
        ggButtonResizeObs = new ResizeObserver(ggButtonLayout);
        ggButtonResizeObs.observe(sidebar);
      }
      sidebar.appendChild(li);
      ggButtonLayout();
    }
  }
}

function ggInjectStyle() {
  if (document.getElementById(GG_STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = GG_STYLE_ID;
  s.textContent = `
    @keyframes gg-up  { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes gg-dn  { from{opacity:1;transform:translateY(0)} to{opacity:0;transform:translateY(5px)} }
    @keyframes gg-spin{ to{transform:rotate(360deg)} }
    @keyframes gg-bar { from{width:0} to{width:var(--w)} }

    body.gg-open { overflow:hidden !important; }
    #${GG_BTN_ID}[data-gg-collapsed]:hover,#${GG_BTN_ID}[data-gg-collapsed]:focus-visible { background-color:#f1f2f5; }
    #${GG_BTN_ID}[data-gg-collapsed]:hover [data-gg-label],#${GG_BTN_ID}[data-gg-collapsed]:focus-visible [data-gg-label] { text-decoration:underline; }
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed] {
      box-sizing:border-box !important;display:flex !important;align-items:center !important;
      justify-content:flex-start !important;gap:10px !important;
      width:100% !important;height:48px !important;min-height:48px !important;max-height:48px !important;
      padding:0 12px !important;
      border:var(--border-size,2px) solid var(--color-base02,#202583) !important;
      border-radius:.9rem !important;background:var(--color-base01,#080d2c) !important;
      color:var(--color-text,#85a0ff) !important;
      font:400 1rem/1.2 var(--font-family,Arial,Helvetica,sans-serif) !important;
      text-align:left !important;white-space:nowrap !important;cursor:pointer;
    }
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed] svg { width:24px !important;height:24px !important;flex-shrink:0; }
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed] [data-gg-label][hidden] { display:none !important; }
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed="true"] {
      justify-content:center !important;gap:0 !important;height:48px !important;
      min-height:48px !important;max-height:48px !important;padding:0 !important;
    }
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed]:hover,
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed]:focus-visible {
      background:var(--color-base02,#11183d) !important;
      border-color:var(--color-base03,#3436bd) !important;
      color:var(--color-text,#a9bdff) !important;
      outline:2px solid var(--color-base03,#3436bd);outline-offset:2px;
    }

    /* ── Modal ── */
    #${GG_MODAL_ID} {
      display:none;position:fixed;inset:0;z-index:19999;
      background:#f5f6f7;flex-direction:column;overflow:hidden;
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    body.gg-smpp #${GG_MODAL_ID} {
      --gg-user-accent:var(--color-accent,#315fbd);
      background:var(--color-base00,#fff) !important;
      color:var(--color-text,#333) !important;
      font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} a { color:var(--color-accent,#315fbd) !important; }
    #${GG_MODAL_ID}[hidden] { display:none !important; }
    #${GG_MODAL_ID}.gg-vis { display:flex;animation:gg-up .18s ease forwards; }
    #${GG_MODAL_ID}.gg-out { animation:gg-dn .14s ease forwards; }

    /* ── Docked panel (like a native results page) ── */
    #${GG_MODAL_ID}.gg-docked { inset:auto;left:var(--gg-dock-left,0);top:var(--gg-dock-top,0);right:0;bottom:0;z-index:2; }
    #${GG_BTN_ID}[data-gg-collapsed].gg-btn-active { background-color:#e6ebf6; }
    body.gg-smpp #${GG_BTN_ID}[data-gg-collapsed].gg-btn-active { background-color:var(--color-accent-subtle,rgba(49,95,189,.14)) !important; }

    /* ── Trends ── */
    .gg-trends { display:grid;gap:16px;padding:2px 0 8px; }
    .gg-t-toolbar { display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px; }
    .gg-t-toolbar h2 { margin:0;font-size:1.05rem;font-weight:650; }
    .gg-t-seg { display:inline-flex;border:1px solid #d9dde2;border-radius:4px;overflow:hidden;background:#fff; }
    .gg-t-seg button { padding:6px 12px;border:0;border-right:1px solid #e3e6ea;background:transparent;color:inherit;font:inherit;font-size:.78rem;cursor:pointer; }
    .gg-t-seg button:last-child { border-right:0; }
    .gg-t-seg button:hover { background:rgba(49,95,189,.07); }
    .gg-t-seg button.gg-on { background:var(--gg-user-accent,#315fbd);color:#fff; }
    .gg-t-kpis { display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px; }
    .gg-t-kpi,.gg-t-card { border:1px solid #d9dde2;border-radius:4px;background:#fff;color:#25364d; }
    .gg-t-kpi { padding:14px 16px;display:grid;gap:4px; }
    .gg-t-kpi small { color:#697586;font-size:.72rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em; }
    .gg-t-kpi strong { font-size:1.55rem;font-weight:750;line-height:1.1; }
    .gg-t-kpi span { color:#697586;font-size:.76rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-t-card { padding:16px 18px; }
    .gg-t-card h3 { margin:0 0 2px;font-size:.95rem;font-weight:650; }
    .gg-t-sub { margin:0 0 8px;color:#697586;font-size:.76rem; }
    .gg-t-badge { display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;font-size:.76rem;font-weight:700;white-space:nowrap; }
    .gg-t-up { color:#1c7045;background:#e8f4ed; }
    .gg-t-down { color:#a52d38;background:#fbeaec; }
    .gg-t-flat { color:#5b6678;background:#eef1f5; }
    .gg-t-text-up { color:#1c7045; } .gg-t-text-down { color:#a52d38; } .gg-t-text-flat { color:#5b6678; }
    .gg-t-chart { width:100%;height:auto;display:block;overflow:visible; }
    .gg-t-chart text { font:11px var(--font-family,Arial,sans-serif);fill:#7a8597; }
    .gg-t-grid { stroke:#e6eaef;stroke-width:1; }
    .gg-t-line { fill:none;stroke:var(--gg-user-accent,#315fbd);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round; }
    .gg-t-area { fill:var(--gg-user-accent,#315fbd);opacity:.1; }
    .gg-t-dot { fill:#fff;stroke:#9aa7bb;stroke-width:1.4; }
    .gg-t-end { fill:var(--gg-user-accent,#315fbd); }
    .gg-t-pass { stroke:#c9a23b;stroke-width:1;stroke-dasharray:4 4; }
    .gg-t-cols { display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px; }
    .gg-t-list { margin:6px 0 0;padding:0;list-style:none;display:grid;gap:8px; }
    .gg-t-list li { display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:.85rem; }
    .gg-t-list li span:first-child { overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-t-grid-cards { display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px; }
    .gg-t-course { padding:14px 15px;border:1px solid #d9dde2;border-radius:4px;background:#fff;color:#25364d;display:grid;gap:8px; }
    .gg-t-course:hover { border-color:#b9c4d4; }
    .gg-t-course-head { display:flex;justify-content:space-between;gap:8px;align-items:flex-start; }
    .gg-t-course-name { font-size:.88rem;font-weight:650;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-t-course-pct { font-size:1.15rem;font-weight:750; }
    .gg-t-course-foot { display:flex;justify-content:space-between;align-items:center;color:#697586;font-size:.74rem; }
    .gg-t-spark { width:100%;height:46px;display:block; }
    .gg-t-spark path { fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round; }
    .gg-t-up-c { color:#1c7045; } .gg-t-down-c { color:#a52d38; } .gg-t-flat-c { color:#7a8597; }
    body.gg-smpp .gg-t-kpi,body.gg-smpp .gg-t-card,body.gg-smpp .gg-t-course,body.gg-smpp .gg-t-seg {
      background:var(--color-base00,#fff) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#d9dde2) !important;
    }
    body.gg-smpp .gg-t-seg button { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-t-seg button.gg-on { color:#fff !important; }

    .gg-tool-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;margin-top:10px; }
    .gg-tool-grid .gg-goal-calculator,.gg-tool-grid .gg-average-simulator { margin:0; }
    .gg-period-picker { margin:0 0 12px; }
    #${GG_MODAL_ID} .gg-period-btn { min-height:34px;padding:5px 12px;border:1px solid #cfd4da;border-radius:3px;background:#fff;color:#333;font-weight:500; }
    #${GG_MODAL_ID} .gg-period-btn:hover { background:#f5f6f8;border-color:#aeb5bd; }
    body.gg-smpp #${GG_MODAL_ID} .gg-period-btn { background:var(--color-base00,#fff) !important;color:var(--color-text,#333) !important;border:1px solid var(--color-base02,#cfd4da) !important; }
    .gg-tab-menu { position:relative;display:inline-flex; }
    .gg-tab-menu .gg-tab::after { content:"";display:inline-block;margin-left:8px;width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg); }
    .gg-tab-list { position:absolute;top:calc(100% + 2px);left:0;z-index:20;min-width:200px;max-height:320px;overflow:auto;margin:0;padding:2px 0;list-style:none;background:#fff;border:1px solid #cfd4da;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.12); }
    .gg-tab-list[hidden] { display:none; }
    .gg-tab-list button { display:block;width:100%;padding:7px 12px;border:0;border-radius:0;background:transparent;color:#333;font:inherit;font-size:.84rem;text-align:left;cursor:pointer; }
    .gg-tab-list button:hover { background:#f1f3f6; }
    .gg-tab-list button[aria-selected="true"] { background:#e8edf7;color:#1f3d82;font-weight:600; }
    body.gg-smpp .gg-tab-list { background:var(--color-base00,#fff) !important;border-color:var(--color-base02,#d9dde2) !important; }
    body.gg-smpp .gg-tab-list button { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-tab-list button[aria-selected="true"] { background:var(--color-base02,#e8edf7) !important; }
    .gg-points-grid { border-collapse:separate;border-spacing:0;min-width:0 !important; }
    .gg-points-grid thead th { padding:8px 14px;border-bottom:1px solid #dfe3e8;background:transparent !important;color:#7a8597;font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase; }
    .gg-points-grid tbody tr { background:transparent !important; }
    .gg-points-grid tbody tr:hover { background:#f7f8fa !important; }
    .gg-points-grid tbody th,.gg-points-grid tbody td { padding:12px 14px;border-bottom:1px solid #eceff2;background:transparent !important;vertical-align:middle; }
    .gg-points-grid tbody th { width:180px;color:#1f2a3c;font-size:.88rem;font-weight:650;white-space:normal;line-height:1.25; }
    .gg-pg-cells { display:flex;flex-wrap:wrap;gap:6px;align-items:stretch; }
    .gg-points-grid .gg-pg-avg { width:96px;text-align:right !important;white-space:nowrap;font-size:1.05rem;font-weight:750;font-variant-numeric:tabular-nums; }
    .gg-pg-avg.ok { color:#23864d; } .gg-pg-avg.mid { color:#b27410; } .gg-pg-avg.low { color:#c53442; }
    .gg-pg-avg small { display:block;margin-top:4px;height:3px;border-radius:0;background:#e6e9ee; }
    .gg-pg-avg small i { display:block;height:100%; }
    .gg-pg-avg.ok small i { background:#2e9e5b; } .gg-pg-avg.mid small i { background:#d89a1d; } .gg-pg-avg.low small i { background:#d6414f; }
    .gg-pcell { display:inline-flex;flex-direction:column;justify-content:center;min-width:56px;padding:5px 10px 5px 9px;border:0;border-left:3px solid #9aa4b4;border-radius:0;background:#f3f5f8;color:#1f2a3c;font-variant-numeric:tabular-nums;line-height:1.15;cursor:default;transition:background .12s; }
    .gg-pcell b { font-size:.82rem;font-weight:700; }
    .gg-pcell i { margin-top:1px;color:#6b7788;font-size:.66rem;font-style:normal;font-weight:500; }
    .gg-pcell.ok { border-left-color:#2e9e5b; } .gg-pcell.mid { border-left-color:#d89a1d; } .gg-pcell.low { border-left-color:#d6414f; }
    .gg-pcell:hover,.gg-pcell:focus-visible { background:#e6eaf0;outline:0; }
    .gg-pcell:focus-visible { box-shadow:0 0 0 2px #315fbd; }
    body.gg-smpp .gg-points-grid tbody th { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-pcell { background:var(--color-base02,#f3f5f8) !important;color:var(--color-text,#333) !important; }
    #gg-ptip { position:fixed;z-index:20000;max-width:260px;padding:8px 10px;border-radius:2px;background:#1f2a3c;color:#fff;font:12px/1.4 var(--font-family,Arial,sans-serif);box-shadow:0 3px 10px rgba(0,0,0,.25);pointer-events:none; }
    #gg-ptip[hidden] { display:none; }
    #gg-ptip b { display:block;margin-bottom:2px;font-size:12.5px; }
    #gg-ptip span { display:block;color:#c9d2e0; }
    .gg-group-chip { padding:3px 9px;border:1px solid #cfd4da;border-radius:3px;background:#fff;color:#25364d;font:inherit;font-size:.76rem;cursor:pointer; }
    .gg-group-chip:hover { border-color:#a52d38;color:#a52d38; }
    .gg-group-members { display:flex;flex-wrap:wrap;gap:6px;margin-top:8px; }
    .gg-group-manage { display:grid;gap:4px; }
    .gg-group-select,.gg-group-name { height:34px;padding:0 9px;border:1px solid #cbd0d6;border-radius:5px;background:#fff;color:inherit;font:inherit;font-size:.78rem;min-width:0;flex:1 1 160px; }
    .gg-group-manage[hidden] { display:none; }
    .gg-group { margin-top:14px; }
    .gg-group-tag { margin-left:6px;padding:1px 6px;border:1px solid #cfd4da;border-radius:3px;color:#5b6678;font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.03em; }
    .gg-group-pick[hidden],.gg-group-owner[hidden],.gg-group-member-actions[hidden] { display:none; }
    .gg-group-link { flex:1 1 220px;min-width:0;height:34px;padding:0 9px;border:1px solid #cbd0d6;border-radius:5px;background:#fff;color:inherit;font:inherit;font-size:.78rem; }
    .gg-group-me,.gg-group-code { flex:1 1 200px;min-width:0;height:34px;padding:0 9px;border:1px solid #cbd0d6;border-radius:5px;background:#fff;color:inherit;font:inherit;font-size:.78rem; }
    .gg-pc-pick { display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:.84rem; }
    .gg-pc-select { height:34px;padding:0 10px;border:1px solid #cfd4da;border-radius:3px;background:#fff;color:inherit;font:inherit;font-size:.82rem; }
    .gg-pc-table { width:100%;border-collapse:collapse; }
    .gg-pc-table th,.gg-pc-table td { padding:10px 12px;border-bottom:1px solid #eceff2;text-align:left;vertical-align:middle;font-size:.84rem; }
    .gg-pc-table thead th { color:#7a8597;font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase; }
    .gg-pc-table td { font-variant-numeric:tabular-nums;min-width:120px; }
    .gg-pc-bar { display:block;height:3px;margin-top:5px;background:#e6e9ee; }
    .gg-pc-bar i { display:block;height:100%; }
    .gg-pc-a i { background:#9aa4b4; } .gg-pc-b i { background:#315fbd; }
    body.gg-smpp .gg-pc-select { background:var(--color-base00,#fff) !important;color:var(--color-text,#333) !important;border-color:var(--color-base02,#cfd4da) !important; }
    .gg-week-head { display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 18px;align-items:flex-start;margin-bottom:6px; }
    .gg-week-head h3 { margin:0; }
    .gg-week-stats { display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center; }
    .gg-week-stats > span:not(.gg-t-badge) { display:grid;gap:1px; }
    .gg-week-stats small { color:#7a8597;font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em; }
    .gg-week-stats strong { font-size:1rem;font-variant-numeric:tabular-nums; }
    .gg-week-changes { margin-top:12px;padding-top:10px;border-top:1px solid #eceff2; }
    /* ── Header ── */
    .gg-header {
      display:flex;align-items:center;gap:10px;flex-shrink:0;
      padding:10px max(24px,calc((100% - 1200px)/2));
      background:#fff;border-top:0;
      border-bottom:1px solid #d9dde2;color:#30343b;
    }
    .gg-logo {
      width:24px;height:24px;flex-shrink:0;display:block;
    }
    .gg-heading { flex:1;min-width:0; }
    .gg-eyebrow { display:block;font-size:.68rem;font-weight:600;color:#737b86; }
    .gg-eyebrow span { color:#555; }
    .gg-title { display:block;font-size:1.05rem;font-weight:650; }
    .gg-header-actions { display:flex;align-items:center;gap:8px;flex-shrink:0; }
    .gg-back {
      display:flex;align-items:center;gap:6px;
      padding:0 11px;min-height:32px;
      background:#fff;border:1px solid #cbd0d6;border-radius:4px;
      color:#414850;font-size:.76rem;font-weight:600;cursor:pointer;
      flex-shrink:0;
    }
    .gg-back:hover { background:#f1f3f5;border-color:#aeb5bd; }
    .gg-sync-header {
      min-height:32px;padding:0 11px;border:1px solid #315fbd;border-radius:4px;
      background:#315fbd;color:#fff;font:600 .76rem -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer;
    }
    .gg-sync-header:hover { background:#284f9d;border-color:#284f9d; }
    .gg-sync-header:disabled { cursor:wait;opacity:.7; }
    .gg-discord-header {
      display:grid;width:32px;height:32px;place-items:center;flex-shrink:0;
      padding:0;border:1px solid #d1d5da;border-radius:4px;
      background:#fff;color:#5865f2;cursor:pointer;
    }
    .gg-discord-header svg { display:block;width:19px;height:19px; }
    .gg-discord-header:hover,.gg-discord-header:focus-visible {
      border-color:#5865f2;background:#f3f4ff;outline:none;
    }
    .gg-yals-home,.gg-settings-trigger,.gg-help-trigger { display:grid;width:34px;height:34px;place-items:center;flex-shrink:0;padding:0;border:1px solid #d1d5da;border-radius:5px;background:#fff;cursor:pointer; }
    .gg-help-trigger { color:#526174;font:600 18px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    .gg-help-trigger:hover,.gg-help-trigger:focus-visible { border-color:#315fbd;background:#f3f6fc;color:#315fbd;outline:none; }
    .gg-yals-home img { display:block;width:25px;height:25px;object-fit:contain;border-radius:50%; }
    .gg-yals-home:hover,.gg-yals-home:focus-visible { border-color:#87936f;background:#fafaf5;outline:none; }
    .gg-settings-trigger { color:#526174; }
    .gg-settings-trigger svg { display:block;width:20px;height:20px; }
    .gg-settings-trigger:hover,.gg-settings-trigger[aria-expanded="true"] { border-color:#8793a5;background:#f3f5f7; }
    #gg-settings-popover { position:fixed;z-index:30;top:74px;right:max(18px,calc((100vw - 1200px)/2));width:min(380px,calc(100vw - 28px));max-height:calc(100vh - 96px);overflow:auto;box-sizing:border-box;padding:18px;border:1px solid #dce2e9;border-radius:9px;background:#fff;color:#263449;box-shadow:0 12px 36px rgba(26,39,57,.18); }
    #gg-settings-popover[hidden] { display:none !important; }
    .gg-settings-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px; }
    .gg-settings-head h2 { margin:0;font-size:1rem;font-weight:650; }
    .gg-settings-close { width:30px;height:30px;border:1px solid #d8dee7;border-radius:5px;background:#fff;color:#536175;font-size:1.1rem;cursor:pointer; }
    .gg-settings-section { display:grid;gap:9px;padding:12px 0;border-top:1px solid #edf0f4; }
    .gg-settings-section h3 { margin:0;color:#526174;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase; }
    .gg-settings-preview { display:flex;gap:6px; }
    .gg-settings-num { width:84px;height:34px;padding:0 8px;border:1px solid #cfd6df;border-radius:5px;background:#fff;color:#263449;font:inherit;font-size:.8rem;text-align:right; }
    .gg-settings-foot { gap:6px; }
    .gg-settings-choice { cursor:pointer; }
    .gg-settings-preview .gg-preview-btn { flex:1;min-width:0; }
    .gg-settings-choice { display:flex;align-items:center;justify-content:space-between;gap:12px;color:#35445a;font-size:.8rem; }
    .gg-settings-choice input[type="checkbox"] { width:16px;height:16px;accent-color:#315fbd; }
    .gg-settings-choice select { min-width:132px;height:34px;padding:0 8px;border:1px solid #cfd6df;border-radius:5px;background:#fff;color:#263449;font:inherit;font-size:.78rem; }
    .gg-grade-color-grid { display:grid;gap:7px; }
    .gg-grade-color-row { display:grid;grid-template-columns:minmax(92px,1fr) 34px 34px;align-items:center;gap:8px;color:#35445a;font-size:.78rem; }
    .gg-grade-color-row input[type="color"] { width:32px;height:30px;padding:2px;border:1px solid #d5dce5;border-radius:5px;background:#fff;cursor:pointer; }
    .gg-grade-color-head { display:grid;grid-template-columns:minmax(92px,1fr) 34px 34px;gap:8px;color:#718096;font-size:.66rem; }
    .gg-grade-colors-reset { justify-self:start;min-height:30px;padding:0 9px;border:1px solid #cfd6df;border-radius:5px;background:#fff;color:#43516a;font:inherit;font-size:.72rem;cursor:pointer; }
    .gg-grade-colors-reset:hover { background:#f3f5f7; }
    #${GG_MODAL_ID}[data-gg-accent="green"] { --gg-user-accent:#397763; }
    #${GG_MODAL_ID}[data-gg-accent="plum"] { --gg-user-accent:#765c91; }
    #${GG_MODAL_ID}[data-gg-accent="blue"] { --gg-user-accent:#315fbd; }
    #${GG_MODAL_ID}[data-gg-accent="rose"] { --gg-user-accent:#b34d69; }
    #${GG_MODAL_ID}[data-gg-accent="teal"] { --gg-user-accent:#167b8b; }
    #${GG_MODAL_ID}[data-gg-accent="amber"] { --gg-user-accent:#a56a1a; }
    #${GG_MODAL_ID}[data-gg-accent="slate"] { --gg-user-accent:#526477; }
    #${GG_MODAL_ID}[data-gg-accent="orange"] { --gg-user-accent:#c4572c; }
    #${GG_MODAL_ID} { --gg-user-accent:#315fbd; }
    #${GG_MODAL_ID} { --gg-grade-ok-bg:#e8f4ed;--gg-grade-ok-text:#1c7045;--gg-grade-mid-bg:#fff0e7;--gg-grade-mid-text:#a74413;--gg-grade-low-bg:#fbeaec;--gg-grade-low-text:#a52d38; }
    #${GG_MODAL_ID} .gg-tab.gg-active,#${GG_MODAL_ID} .gg-preview-btn.gg-selected,#${GG_MODAL_ID} .gg-export { border-color:var(--gg-user-accent);background:var(--gg-user-accent); }
    #${GG_MODAL_ID} .gg-goal-result,#${GG_MODAL_ID} .gg-average-result { border-left-color:var(--gg-user-accent); }
    #${GG_MODAL_ID} .gg-card-bar { background:var(--gg-user-accent) !important; }
    #gg-help-page,#gg-ads-page { flex:1;min-height:0;overflow:auto;padding:22px clamp(16px,4vw,42px) 32px;background:#f5f6f7;color:#28313a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #gg-help-page[hidden],#gg-ads-page[hidden] { display:none !important; }
    .gg-ads-trigger { height:34px;padding:0 12px;flex-shrink:0;border:1px solid #d1d5da;border-radius:5px;background:#fff;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gg-ads-trigger,#gg-ads-page { display:none !important; }
    .gg-ads-trigger:hover,.gg-ads-trigger:focus-visible { border-color:#315fbd;background:#f3f6fc;color:#315fbd;outline:none; }
    .gg-ad-tag { display:inline-block;margin:0 0 8px;padding:2px 7px;border:1px solid #cfd5dc;border-radius:3px;color:#66717d;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase; }
    .gg-ads-grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr)); }
    .gg-ad-card { display:flex;flex-direction:column; }
    .gg-ad-head { display:flex;align-items:center;gap:12px;margin-bottom:10px; }
    .gg-ad-head h2 { margin:0 !important; }
    .gg-ad-logo { display:block;flex:none;width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid #d7dadd;background:#fff; }
    .gg-ad-featured { grid-column:1/-1;padding:20px 22px;border-color:#b9c3d0;border-left:4px solid #ed5148; }
    .gg-ad-featured .gg-ad-logo { width:72px;height:72px;border-radius:12px; }
    .gg-ad-featured .gg-ad-head h2 { font-size:20px; }
    .gg-ad-featured > p { max-width:760px;font-size:14px;color:#354b63; }
    .gg-ad-featured ul { columns:2 300px;column-gap:32px;margin-top:12px !important; }
    .gg-ad-featured li { break-inside:avoid; }
    .gg-ad-foot { display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:auto;padding-top:12px; }
    .gg-ad-foot .gg-ad-link { margin-top:0; }
    .gg-ad-maker { color:#66717d;font-size:12px; }
    .gg-ads-howto { margin-top:11px; }
    .gg-ad-link { display:inline-flex;align-items:center;min-height:34px;margin-top:10px;padding:0 12px;border:1px solid #d1d6dc;border-radius:5px;background:#fff;color:#35404b !important;font-size:12px;font-weight:600;text-decoration:none; }
    .gg-ad-link:hover { background:#eef1f4; }
    body.gg-smpp #${GG_MODAL_ID} .gg-ads-trigger { background:var(--color-base01,#fff);border-color:var(--color-base02,#d1d5da);color:var(--color-text,#526174); }
    body.gg-smpp #${GG_MODAL_ID} .gg-ad-link { background:var(--color-base01,#fff);border-color:var(--color-base02,#d1d6dc);color:var(--color-text,#35404b) !important; }
    body.gg-smpp #${GG_MODAL_ID} .gg-ad-tag { border-color:var(--color-base02,#cfd5dc);color:var(--color-text,#66717d); }
    .gg-help-inner { width:min(100%,980px);margin:0 auto; }
    .gg-help-top { display:flex;align-items:center;gap:14px;margin-bottom:17px; }
    .gg-help-top h1 { margin:0;color:#ed5148;font-size:24px;font-weight:600; }
    .gg-help-top p { margin:4px 0 0;color:#66717d;font-size:13px; }
    .gg-help-logo-fullscreen { float:right;display:inline-flex;align-items:center;justify-content:center;width:24px;height:15px;margin:2px 0 0 8px;padding:0;border:1px solid #a6adb7;border-radius:3px;background:rgba(255,255,255,.72);color:#6c7785;font:700 7px/1 Arial,sans-serif;letter-spacing:-.3px;opacity:.62;cursor:pointer; }
    .gg-help-logo-fullscreen:hover { border-color:#697584;background:#fff;color:#435064;opacity:1; }
    .gg-help-logo-fullscreen:focus-visible { border-color:#315fbd;color:#315fbd;opacity:1;outline:2px solid #315fbd;outline-offset:2px; }
    .gg-help-return { min-height:34px;padding:0 11px;border:1px solid #d1d6dc;border-radius:5px;background:#fff;color:#35404b;font:inherit;font-size:12px;font-weight:600;cursor:pointer; }
    .gg-help-return:hover { background:#eef1f4; }
    .gg-help-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px; }
    .gg-help-card { min-width:0;padding:14px 15px;border:1px solid #d7dadd;border-radius:6px;background:#fff; }
    .gg-help-card h2 { margin:0 0 7px;color:#354b63;font-size:15px;font-weight:650; }
    .gg-help-card p,.gg-help-card li { color:#4e5964;font-size:13px;line-height:1.55; }
    .gg-help-card p { margin:0; }
    .gg-help-card ul { margin:6px 0 0;padding-left:19px; }
    .gg-help-card li+li { margin-top:3px; }
    .gg-help-shortcuts { display:grid;grid-template-columns:max-content 1fr;align-items:center;gap:7px 10px;margin:8px 0 0; }
    .gg-help-shortcuts kbd { padding:3px 6px;border:1px solid #cbd1d8;border-radius:4px;background:#f7f8f9;color:#35404b;font:inherit;font-size:11px;font-weight:600;line-height:1.2;white-space:nowrap; }
    .gg-help-note { margin:14px 0 0;padding:12px 14px;border-left:3px solid #ff8b4d;background:#fff;color:#59636d;font-size:12px;line-height:1.5; }
    @media(max-width:680px) { .gg-help-grid { grid-template-columns:1fr; } .gg-help-top { align-items:flex-start;flex-wrap:wrap; } .gg-help-top h1 { font-size:21px; } }
    #${GG_MODAL_ID}[data-gg-density="compact"] .gg-card { gap:6px;padding:9px 11px; }
    #${GG_MODAL_ID}[data-gg-density="compact"] .gg-summary-top { padding:10px 14px; }
    #${GG_MODAL_ID}[data-gg-density="compact"] .gg-stat { padding:8px 10px; }
    #${GG_MODAL_ID}[data-gg-density="compact"] .gg-table tbody th,#${GG_MODAL_ID}[data-gg-density="compact"] .gg-table tbody td { padding:6px 8px; }
    #${GG_MODAL_ID}[data-gg-show-stats="false"] .gg-stats,#${GG_MODAL_ID}[data-gg-show-courses="false"] .gg-cards,#${GG_MODAL_ID}[data-gg-show-courses="false"] .gg-subject-table,#${GG_MODAL_ID}[data-gg-show-points="false"] .gg-points-panel,#${GG_MODAL_ID}[data-gg-show-score-chips="false"] .gg-card-chips { display:none !important; }
    #${GG_MODAL_ID}[data-gg-show-progress="false"] .gg-bar-row,#${GG_MODAL_ID}[data-gg-show-progress="false"] .gg-period-bar-wrap { display:none !important; }
    #${GG_MODAL_ID}[data-gg-neutral-grades="true"] .gg-score.ok,#${GG_MODAL_ID}[data-gg-neutral-grades="true"] .gg-score.mid,#${GG_MODAL_ID}[data-gg-neutral-grades="true"] .gg-score.low { background:#f0f2f5;color:#46556a; }
    @media(max-width:480px) {
      .gg-header { gap:7px;padding:8px 10px;flex-wrap:wrap; }
      .gg-header-actions { flex:1 0 100%;justify-content:flex-end;flex-wrap:wrap;gap:5px; }
      .gg-sync-header,.gg-back { padding:0 7px;font-size:.68rem; }
    }

    /* ── Local score preview controls ── */
    .gg-preview {
      display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;
      padding:9px max(24px,calc((100% - 1200px)/2));
      background:#f8f8f8;border-bottom:1px solid #dedfe1;
    }
    .gg-preview-copy { min-width:0;color:#555;font-size:.72rem;line-height:1.4; }
    .gg-preview-copy strong { display:block;color:#414850;font-size:.75rem; }
    .gg-preview-controls { display:flex;gap:5px;flex-shrink:0; }
    .gg-preview-btn {
      min-height:30px;padding:5px 10px;border:1px solid #d1d5da;border-radius:4px;
      background:#fff;color:#414850;font:inherit;font-size:.7rem;font-weight:500;cursor:pointer;
    }
    .gg-preview-btn:hover { background:#f3f5f7;border-color:#aeb5bd; }
    .gg-preview-btn.gg-selected { border-color:#315fbd;background:#315fbd;color:#fff; }
    @media(max-width:640px){
      .gg-preview { align-items:flex-start;flex-direction:column;padding:9px 14px; }
      .gg-preview-controls { width:100%; }
      .gg-preview-btn { flex:1;padding-inline:5px; }
    }

    /* ── Period tabs ── */
    .gg-tabs {
      display:flex;gap:4px;flex-wrap:wrap;flex-shrink:0;
      padding:8px max(24px,calc((100% - 1200px)/2));
      background:#fff;border-bottom:1px solid #e3e3e3;
      position:sticky;top:0;z-index:4;
    }
    .gg-tab {
      padding:5px 14px;min-height:30px;
      border:1px solid #ddd;border-radius:4px;
      background:#fff;color:#555;
      font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit;
      white-space:nowrap;
    }
    .gg-tab:hover { background:#f5f5f5;color:#333; }
    .gg-tab { display:inline-flex;align-items:center;gap:7px; }
    .gg-tab-icon { flex-shrink:0;opacity:.85; }
    .gg-tab.gg-active .gg-tab-icon,.gg-tab:hover .gg-tab-icon { opacity:1; }
    .gg-tab.gg-active { background:#315fbd;border-color:#315fbd;color:#fff; }

    /* ── Scroll body ── */
    .gg-body {
      flex:1;overflow:auto;
      width:min(1200px,calc(100% - 48px));
      margin:0 auto;padding:18px 0 28px;
    }

    /* ── Summary card ── */
    .gg-summary {
      background:#fff;border:1px solid #d9dde2;border-radius:4px;
      margin-bottom:14px;overflow:hidden;
    }
    .gg-summary-top {
      display:flex;align-items:flex-start;gap:14px;
      padding:14px 18px;border-bottom:1px solid #f0f2f3;
    }
    .gg-motiv { flex:1; }
    .gg-rossi { flex:none;width:44px;height:44px;margin-right:12px; }
    .gg-rossi-note { display:flex;align-items:center;gap:0;margin:0 0 12px;padding:8px 14px;border:1px solid #e1e4e8;border-radius:10px;background:#fff;color:#4a5560;font-size:.8rem;line-height:1.4; }
    .gg-rossi-note .gg-rossi { width:34px;height:34px;margin-right:10px; }
    body.gg-smpp #${GG_MODAL_ID} .gg-rossi-note { border-color:var(--color-base02,#e1e4e8);background:var(--color-base01,#fff);color:var(--color-text,#4a5560); }
    .gg-rossi svg { display:block;width:100%;height:100%; }
    .gg-rossi.happy .eo { display:none; }
    .gg-rossi.happy .eh { display:inline; }
    .gg-motiv-main { font-size:.9rem;font-weight:600; }
    .gg-motiv-sub  { font-size:.72rem;color:#888;margin-top:2px; }
    .gg-avg-pill {
      display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0;
      padding:8px 14px;border-radius:4px;
      background:#f5f6f7;border:1px solid #e3e6e8;
      font-size:.66rem;font-weight:500;color:#888;gap:2px;
    }
    .gg-avg-pill strong { font-size:1.2rem;font-weight:700;line-height:1; }
    .gg-avg-pill.ok  strong { color:var(--gg-grade-ok-text); }
    .gg-avg-pill.mid strong { color:var(--gg-grade-mid-text); }
    .gg-avg-pill.low strong { color:var(--gg-grade-low-text); }

    .gg-stats {
      display:grid;grid-template-columns:repeat(6,1fr);
      border-top:1px solid #f0f2f3;
    }
    .gg-stat { padding:10px 16px;border-right:1px solid #f0f2f3; }
    .gg-stat:last-child { border-right:none; }
    .gg-stat-lbl { font-size:.6rem;font-weight:600;color:#aaa;margin-bottom:3px; }
    .gg-stat-val { font-size:.9rem;font-weight:600;color:#333;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-stat-val.ok  { color:var(--gg-grade-ok-text); }
    .gg-stat-val.mid { color:var(--gg-grade-mid-text); }
    .gg-stat-val.low { color:var(--gg-grade-low-text); }
    .gg-stat-sub { font-size:.62rem;color:#b0b8c0;margin-top:1px; }

    .gg-bar-row {
      display:flex;align-items:center;gap:12px;
      padding:10px 18px;background:#fafbfb;border-top:1px solid #f0f2f3;
    }
    .gg-bar-pill {
      padding:4px 10px;border-radius:3px;
      font-size:.72rem;font-weight:600;white-space:nowrap;flex-shrink:0;
      background:#f0f1f2;color:#555;border:1px solid #e3e6e8;
    }
    .gg-bar-pill.ok  { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text);border-color:var(--gg-grade-ok-text); }
    .gg-bar-pill.mid { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text);border-color:var(--gg-grade-mid-text); }
    .gg-bar-pill.low { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text);border-color:var(--gg-grade-low-text); }
    .gg-bar-wrap { flex:1;height:5px;border-radius:2px;background:#eceeef;overflow:hidden; }
    .gg-bar-fill { height:100%;border-radius:2px; }

    /* ── Period header ── */
    .gg-period-header {
      display:flex;align-items:center;gap:12px;padding:0 0 14px;
    }
    .gg-period-pill {
      padding:4px 10px;border-radius:3px;
      font-size:.74rem;font-weight:600;white-space:nowrap;flex-shrink:0;
      background:#f0f1f2;color:#555;border:1px solid #e3e6e8;
    }
    .gg-period-pill.ok  { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text);border-color:var(--gg-grade-ok-text); }
    .gg-period-pill.mid { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text);border-color:var(--gg-grade-mid-text); }
    .gg-period-pill.low { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text);border-color:var(--gg-grade-low-text); }
    .gg-period-bar-wrap { flex:1;height:5px;border-radius:2px;background:#eceeef;overflow:hidden; }
    .gg-period-bar { height:100%;border-radius:2px; }

    /* ── Search ── */
    .gg-tools { display:flex;justify-content:flex-end;margin-bottom:10px; }
    .gg-search {
      width:min(100%,260px);height:34px;padding:0 10px;box-sizing:border-box;
      border:1px solid #ddd;border-radius:4px;
      background:#fff;color:#333;font-family:inherit;font-size:.78rem;
      outline:none;
    }
    .gg-search:focus { border-color:#555; }

    /* ── Cards grid (period view) ── */
    .gg-cards {
      display:grid;
      grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
      gap:10px;margin-bottom:16px;
    }
    .gg-card {
      display:flex;flex-direction:column;gap:8px;
      background:#fff;border:1px solid #d9dde2;border-left:4px solid #d9dde2;border-radius:6px;
      padding:10px 12px;box-shadow:0 1px 0 rgba(17,24,39,.02);
    }
    .gg-card:hover { border-color:#bbb;box-shadow:0 2px 8px rgba(15,23,42,.06); }
    .gg-card-head {
      display:flex;align-items:flex-start;justify-content:space-between;gap:8px;
      min-height:28px;
    }
    .gg-card-main { display:flex;flex-direction:column;gap:2px;min-width:0; }
    .gg-card-name {
      flex:1;font-size:.82rem;font-weight:650;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
    }
    .gg-card-count {
      font-size:.66rem;line-height:1.2;font-weight:600;color:#718096;letter-spacing:.01em;
    }
    .gg-card-pct  { font-size:.9rem;font-weight:700;flex-shrink:0; }
    .gg-card-vs { display:inline-block;margin-top:3px;padding:1px 7px;border-radius:999px;font-size:.68rem;font-weight:700;line-height:1.5;white-space:nowrap;width:fit-content; }
    .gg-card-vs[hidden] { display:none !important; }
    .gg-card-vs.up { background:#e3f4ea;color:#1c7045; }
    .gg-card-vs.down { background:#fbe6e8;color:#a52d38; }
    .gg-card-vs.same { background:#eef1f5;color:#566579; }
    body.gg-smpp #${GG_MODAL_ID} .gg-card-vs.same { background:var(--color-base02,#eef1f5);color:var(--color-text,#566579); }
    .gg-card-bar-wrap { height:5px;border-radius:999px;background:#eceeef;overflow:hidden; }
    .gg-card-bar { height:100%;border-radius:999px; }
    .gg-card-chips {
      display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px;
      min-height:24px;
    }
    .gg-chip {
      position:relative;display:inline-flex;align-items:center;justify-content:center;
      min-width:46px;padding:5px 8px;border-radius:4px;border:1px solid rgba(0,0,0,.05);
      font-size:.72rem;font-weight:600;cursor:default;line-height:1.2;
      white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;
    }
    .gg-chip:hover .gg-tip { opacity:1;visibility:visible;transform:translateX(-50%) translateY(-4px); }
    .gg-tip {
      position:absolute;bottom:calc(100% + 6px);left:50%;
      transform:translateX(-50%) translateY(0);
      background:#fff;color:#333;font-size:.7rem;font-weight:400;
      padding:5px 10px;border:1px solid #ddd;border-radius:4px;
      white-space:nowrap;opacity:0;visibility:hidden;
      transition:opacity .15s,transform .15s;pointer-events:none;z-index:10;
      box-shadow:0 2px 6px rgba(0,0,0,.08);
    }

    /* ── Table (overview) ── */
    .gg-table-wrap { overflow-x:auto; }
    .gg-points-panel {
      margin-top:18px;padding:14px;background:#fff;border:1px solid #d9dde2;border-radius:4px;
    }
    .gg-points-heading { margin:0 0 3px;font-size:.95rem;font-weight:650;color:#30343b; }
    .gg-points-description { margin:0;color:#718096;font-size:.75rem; }
    .gg-points-tools { display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 9px; }
    .gg-points-tools .gg-search { flex:1;min-width:180px; }
    .gg-goal-calculator { display:grid;grid-template-columns:minmax(140px,1.3fr) minmax(95px,.7fr) minmax(190px,1.5fr);gap:9px;align-items:center;margin:10px 0;padding:11px 12px;border:1px solid #d9e2f0;border-radius:8px;background:#f7faff; }
    .gg-goal-calculator strong { grid-column:1/-1;font-size:.8rem;color:#31435e; }
    .gg-goal-calculator select,.gg-goal-calculator input { min-width:0;height:34px;padding:0 8px;border:1px solid #cbd0d6;border-radius:5px;background:#fff;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-goal-result { font-size:.74rem;font-weight:600;color:#31435e; }
    .gg-average-simulator { display:grid;grid-template-columns:minmax(140px,1.3fr) minmax(95px,.7fr) minmax(95px,.7fr) minmax(190px,1.5fr);gap:9px;align-items:center;margin:10px 0;padding:11px 12px;border:1px solid #d9e2f0;border-radius:8px;background:#f7faff; }
    .gg-average-simulator strong { grid-column:1/-1;font-size:.8rem;color:#31435e; }
    .gg-average-simulator select,.gg-average-simulator input { min-width:0;height:34px;padding:0 8px;border:1px solid #cbd0d6;border-radius:5px;background:#fff;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-average-result { grid-column:1/-1;font-size:.74rem;font-weight:600;color:#31435e; }
    @media(max-width:700px){.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-average-simulator strong,.gg-average-result{grid-column:1/-1}}
    .gg-compare { display:grid;gap:10px;margin:12px 0;padding:16px;border:1px solid #e0e5ec;border-radius:8px;background:#f8f9fb; }
    .gg-compare strong { font-size:.88rem;color:#25364d; }
    .gg-compare-row { display:flex;flex-wrap:wrap;gap:8px;align-items:center; }
    .gg-compare-row input { flex:1 1 200px;min-width:0;height:34px;padding:0 9px;border:1px solid #cbd0d6;border-radius:5px;background:#fff;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-compare-row[hidden] { display:none; }
    .gg-compare-hint { margin:0;color:#697586;font-size:.74rem; }
    .gg-compare-result { font-size:.8rem;color:#25364d; }
    .gg-compare-table { width:100%;border-collapse:collapse;margin-top:6px;background:#fff;border:1px solid #e0e5ec; }
    .gg-compare-table th,.gg-compare-table td { padding:7px 10px;border-bottom:1px solid #e8ecf1;text-align:left;font-size:.78rem; }
    .gg-compare-table .gg-diff-up { color:#1c7045;font-weight:700; }
    .gg-compare-table .gg-diff-down { color:#a52d38;font-weight:700; }
    .gg-compare-error { color:#a52d38; }
    @media(max-width:700px){.gg-goal-calculator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-goal-result{grid-column:1/-1}}
    .gg-sort,.gg-export {
      min-height:34px;padding:0 10px;border:1px solid #cbd0d6;border-radius:4px;
      background:#fff;color:#31435e;font:inherit;font-size:.75rem;
    }
    .gg-export { cursor:pointer;font-weight:600;background:#315fbd;color:#fff;border-color:#315fbd; }
    .gg-export:hover { background:#284f9d; }
    .gg-points-table { min-width:700px; }
    .gg-points-table tbody th { min-width:0; }
    .gg-points-table tbody td { text-align:left; }
    .gg-points-count { margin:8px 0 0;color:#718096;font-size:.7rem; }
    .gg-points-empty { padding:18px;text-align:center;color:#718096; }
    .gg-points-panel { padding:20px;background:#fff;border:1px solid #e0e5ec;border-radius:8px; }
    .gg-points-heading { font-size:1rem;font-weight:650;letter-spacing:0;color:#243246; }
    .gg-points-description { max-width:70ch;font-size:.78rem;line-height:1.5;color:#68778b; }
    .gg-points-tools { margin:16px 0 12px; }
    .gg-points-tools .gg-search { min-width:220px;height:38px; }
    .gg-points-tools .gg-sort,.gg-points-tools .gg-export { min-height:38px;border-radius:6px; }
    .gg-goal-calculator,.gg-average-simulator { grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin:12px 0;padding:16px;border:1px solid #e0e5ec;border-radius:8px;background:#f8f9fb; }
    .gg-goal-calculator strong,.gg-average-simulator strong { grid-column:1/-1;font-size:.88rem;color:#25364d; }
    .gg-calc-help { grid-column:1/-1;margin:-7px 0 0;color:#69778a;font-size:.75rem;line-height:1.45; }
    .gg-calc-field { display:grid;gap:5px;min-width:0;color:#46556a;font-size:.73rem;font-weight:600; }
    .gg-goal-calculator .gg-calc-field select,.gg-goal-calculator .gg-calc-field input,.gg-average-simulator .gg-calc-field select,.gg-average-simulator .gg-calc-field input { width:100%;height:38px;box-sizing:border-box;padding:0 10px;border:1px solid #cfd6df;border-radius:6px;background:#fff;color:#263449;font:inherit;font-size:.82rem;font-weight:400; }
    .gg-goal-result,.gg-average-result { grid-column:1/-1;display:block;padding:10px 12px;border-left:3px solid #315fbd;border-radius:4px;background:#fff;color:#263449;font-size:.8rem;font-weight:600;line-height:1.45; }
    .gg-card { gap:10px;padding:14px 15px;border:1px solid #dce2e9;border-left:1px solid #dce2e9;border-radius:7px;box-shadow:none; }
    .gg-card:hover { border-color:#bcc7d4;box-shadow:0 2px 8px rgba(31,47,71,.06); }
    .gg-card-name { color:#263449;font-size:.87rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-card-count { color:#778499;font-size:.7rem;font-weight:500; }
    .gg-card-pct { padding:4px 8px;border:1px solid #e1e6ed;border-radius:5px;background:#f7f8fa;color:#263449 !important;font-size:.82rem;font-variant-numeric:tabular-nums; }
    .gg-card-bar-wrap { height:6px;background:#edf1f5; }
    .gg-card-bar { background:#5578aa !important; }
    .gg-card-chips { gap:5px; }
    .gg-chip { min-width:0;padding:4px 7px;border:1px solid #e1e6ed;border-radius:4px;background:#f7f8fa !important;color:#425169 !important;font-size:.69rem;font-weight:500; }
    .gg-card .gg-tip { max-width:240px;white-space:normal;text-align:center; }
    @media(max-width:700px){.gg-goal-calculator,.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-average-simulator strong,.gg-calc-help,.gg-goal-result,.gg-average-result{grid-column:1/-1}}
    .gg-table {
      width:100%;min-width:560px;border-collapse:separate;border-spacing:0;
      background:#fff;border:1px solid #e3e6e8;border-radius:4px;overflow:hidden;
      font-size:.8rem;
    }
    .gg-table thead th {
      position:sticky;top:0;z-index:2;
      background:#edf2fa;padding:11px 12px;
      font-size:.67rem;font-weight:600;color:#666;
      border-bottom:1px solid #e2e5e7;white-space:nowrap;text-align:center;
    }
    .gg-table thead th:first-child { left:0;z-index:3;text-align:left; }
    .gg-table tbody tr:nth-child(even) { background:#fafbfb; }
    .gg-table tbody tr:hover td,
    .gg-table tbody tr:hover th { background:#f5f5f4; }
    .gg-table tbody th {
      position:sticky;left:0;z-index:1;min-width:150px;
      padding:9px 12px;text-align:left;
      background:#fff;font-weight:500;color:#333;
      white-space:nowrap;border-bottom:1px solid #eceeef;
    }
    .gg-table tbody tr:nth-child(even) th { background:#fafbfb; }
    .gg-table tbody td {
      padding:9px 10px;text-align:center;
      border-bottom:1px solid #eceeef;
    }
    .gg-table tfoot td,
    .gg-table tfoot th {
      position:sticky;bottom:0;z-index:2;
      padding:10px 12px;background:#f5f5f5;
      border-top:1px solid #dfe2e4;font-weight:600;
    }
    .gg-table tfoot th { left:0;text-align:left;color:#444; }
    .gg-table tfoot td { text-align:center; }

    /* Score chips in table */
    .gg-score {
      display:inline-flex;align-items:center;justify-content:center;
      min-width:56px;padding:5px 10px;border-radius:3px;
      font-size:.76rem;font-weight:600;
      background:#f0f1f2;color:#555;
    }
    .gg-score.ok    { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text); }
    .gg-score.mid   { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text); }
    .gg-score.low   { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text); }
    .gg-score.total { background:#f0f1f2;color:#333;font-size:.82rem;font-weight:700; }
    .gg-dash { color:#ccc; }

    /* ── Disclaimer ── */
    .gg-disclaimer {
      font-size:.68rem;color:#999;
      padding:8px 20px 10px;flex-shrink:0;text-align:center;
      background:#fff;border-top:1px solid #e3e3e3;
    }

    /* ── Loading / error ── */
    .gg-loading {
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      flex:1;gap:12px;color:#888;font-size:.88rem;
    }
    .gg-spinner {
      width:28px;height:28px;
      border:2px solid #e0e0e0;border-top-color:#555;
      border-radius:50%;animation:gg-spin .7s linear infinite;
    }

    @media(max-width:640px){
      .gg-header  { padding:10px 14px; }
      .gg-tabs    { padding:8px 14px; }
      .gg-body    { width:calc(100% - 28px);padding:14px 0; }
      .gg-stats   { grid-template-columns:repeat(3,1fr); }
      .gg-stat:nth-child(3)  { border-right:none; }
      .gg-stat:nth-child(4)  { border-top:1px solid #f0f2f3; }
      .gg-cards   { grid-template-columns:1fr; }
      .gg-points-panel { padding:11px; }
      .gg-points-tools .gg-search { flex-basis:100%; }
    }

    /* ── Refined results view ── */
    #${GG_MODAL_ID} {
      --gg-accent:#315fbd;
      --gg-ink:#202b3c;
      --gg-muted:#718096;
      --gg-line:#e4eaf2;
      background:#f5f6f7;
      color:var(--gg-ink);
    }
    .gg-header {
      min-height:62px;gap:11px;
      padding-top:12px;padding-bottom:12px;
      border-top:0;border-bottom:1px solid var(--gg-line);
      box-shadow:none;
    }
    .gg-header::before {
      display:none;
    }
    .gg-logo { width:28px;height:28px; }
    .gg-eyebrow { margin-bottom:2px;font-size:.7rem;letter-spacing:0;text-transform:none; }
    .gg-eyebrow span { color:var(--gg-ink); }
    .gg-title { font-size:1.08rem;letter-spacing:0; }
    .gg-back {
      min-height:34px;padding:0 11px;border-color:#d3d8de;border-radius:5px;
      color:#414850;transition:background .15s,border-color .15s;
    }
    .gg-back:hover { background:#f1f3f5;border-color:#aeb5bd; }
    .gg-preview {
      padding-top:13px;padding-bottom:13px;
      background:#fff;border-bottom-color:var(--gg-line);
    }
    .gg-preview-copy { color:var(--gg-muted);font-size:.76rem; }
    .gg-preview-copy strong { margin-bottom:2px;color:var(--gg-ink);font-size:.79rem; }
    .gg-preview-controls { gap:6px; }
    .gg-preview-btn {
      min-height:32px;padding:5px 10px;border-color:#d1d5da;border-radius:5px;
      color:#414850;font-size:.72rem;transition:background .15s,border-color .15s;
    }
    .gg-preview-btn:hover { background:#f4f7fc;border-color:#c4d0e0; }
    .gg-preview-btn.gg-selected {
      border-color:var(--gg-accent);background:var(--gg-accent);
      box-shadow:none;
    }
    .gg-tabs {
      gap:5px;flex-wrap:wrap;overflow-x:visible;
      padding-top:9px;padding-bottom:9px;
      background:#fff;border-bottom-color:var(--gg-line);
    }
    .gg-tab {
      min-height:31px;padding:5px 12px;flex:0 0 auto;
      border-color:#e0e3e7;border-radius:5px;
      background:#fff;color:#555;font-size:.76rem;font-weight:500;
      transition:background .15s,color .15s;
    }
    .gg-tab:hover { background:#f5f6f7;color:#333; }
    .gg-tab.gg-active {
      background:var(--gg-accent);border-color:var(--gg-accent);color:#fff;
      box-shadow:none;
    }
    .gg-body {
      width:min(1200px,calc(100% - 48px));
      padding:18px 0 28px;
    }
    .gg-summary,.gg-points-panel {
      border-color:var(--gg-line);border-radius:7px;
      box-shadow:none;
    }
    .gg-summary { margin-bottom:18px; }
    .gg-summary-top { align-items:center;gap:16px;padding:16px 18px; }
    .gg-motiv-main { color:var(--gg-ink);font-size:.94rem;letter-spacing:0; }
    .gg-motiv-sub { margin-top:3px;color:var(--gg-muted);font-size:.73rem; }
    .gg-avg-pill {
      min-width:100px;padding:9px 12px;border-color:#e3e6e8;border-radius:5px;
      background:#f5f6f7;color:#718096;
    }
    .gg-avg-pill strong { font-size:1.35rem; }
    .gg-stats { grid-template-columns:repeat(6,minmax(0,1fr));border-top-color:#edf1f6; }
    .gg-stat { padding:12px 16px;border-right-color:#edf1f6; }
    .gg-stat-lbl { color:#8793a5;font-size:.63rem;letter-spacing:0;text-transform:none; }
    .gg-stat-val { color:#263449;font-size:.92rem; }
    .gg-stat-sub { color:#8995a6;font-size:.65rem; }
    .gg-bar-row { gap:12px;padding:11px 18px;background:#fafbfb;border-top-color:#edf1f6; }
    .gg-bar-pill,.gg-period-pill {
      padding:5px 9px;border-radius:4px;font-size:.72rem;
    }
    .gg-bar-wrap,.gg-period-bar-wrap { height:5px;background:#e8edf4; }
    .gg-period-header {
      gap:12px;margin-bottom:12px;padding:10px 12px;
      border:1px solid var(--gg-line);border-radius:6px;background:#fff;
      box-shadow:none;
    }
    .gg-tools { margin-bottom:12px; }
    .gg-search {
      height:36px;padding:0 11px;border-color:#d3d8de;border-radius:5px;
      color:var(--gg-ink);font-size:.78rem;transition:border-color .15s;
    }
    .gg-search:focus { border-color:#7d9cdb; }
    .gg-cards { grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:11px;margin-bottom:16px; }
    .gg-card {
      gap:9px;padding:12px 13px;
      border-color:#d9dde2;border-left-width:4px;border-radius:6px;
      box-shadow:none;transition:border-color .15s;
    }
    .gg-card:hover {
      border-color:#b8c0c9;box-shadow:none;
    }
    .gg-card-head { min-height:34px;align-items:center; }
    .gg-card-name { color:#263449;font-size:.84rem; }
    .gg-card-count { color:#8290a3;font-size:.67rem; }
    .gg-card-pct { font-size:.92rem; }
    .gg-card-bar-wrap { height:5px;background:#edf1f6; }
    .gg-card-chips { gap:6px; }
    .gg-chip {
      min-width:46px;padding:5px 8px;border-color:rgba(31,47,71,.06);
      border-radius:4px;font-size:.72rem;
    }
    .gg-tip { border-color:var(--gg-line);border-radius:4px;box-shadow:0 2px 6px rgba(31,47,71,.08); }
    .gg-table-wrap {
      border:1px solid var(--gg-line);border-radius:6px;background:#fff;
      box-shadow:none;
    }
    .gg-table {
      border:0;border-radius:6px;font-size:.8rem;
    }
    .gg-table thead th {
      padding:11px 12px;background:#edf2fa;color:#666;
      border-bottom-color:#e6ebf2;font-size:.67rem;letter-spacing:0;text-transform:none;
    }
    .gg-table tbody tr:nth-child(even) { background:#fafbfd; }
    .gg-table tbody tr:hover td,.gg-table tbody tr:hover th { background:#f1f5fb; }
    .gg-table tbody th {
      padding:10px 12px;background:#fff;color:#344258;font-weight:500;
      border-bottom-color:#edf1f6;
    }
    .gg-table tbody tr:nth-child(even) th { background:#fafbfd; }
    .gg-table tbody td { padding:9px 10px;border-bottom-color:#edf1f6; }
    .gg-table tfoot td,.gg-table tfoot th {
      padding:10px 12px;background:#f5f5f5;border-top-color:#e1e8f1;
    }
    .gg-table tfoot th { color:#263449; }
    .gg-score {
      min-width:56px;padding:5px 10px;border-radius:4px;
      font-size:.77rem;font-variant-numeric:tabular-nums;
    }
    .gg-score.total { font-size:.82rem; }
    .gg-points-panel { margin-top:18px;padding:14px; }
    .gg-points-heading { color:#263449;font-size:.95rem; }
    .gg-points-description,.gg-points-count { color:#7c899c; }
    .gg-points-tools { margin:14px 0 11px; }
    .gg-sort,.gg-export {
      min-height:36px;padding:0 10px;border-color:#d3d8de;border-radius:5px;
    }
    .gg-sort { color:#44536a; }
    .gg-export {
      background:var(--gg-accent);border-color:var(--gg-accent);
      box-shadow:none;
    }
    .gg-export:hover { background:#284f9d; }
    .gg-disclaimer { padding-top:10px;padding-bottom:12px;background:#fff;color:#8390a2;border-top-color:var(--gg-line); }
    .gg-tab:focus-visible,.gg-back:focus-visible,.gg-preview-btn:focus-visible,
    .gg-export:focus-visible,.gg-sort:focus-visible {
      outline:3px solid rgba(49,95,189,.35);outline-offset:2px;
    }
    @media(max-width:640px){
      .gg-header { min-height:58px;padding:11px 14px; }
      .gg-preview { padding:10px 14px; }
      .gg-tabs { padding:8px 14px; }
      .gg-body { width:calc(100% - 28px);padding:14px 0 22px; }
      .gg-summary-top { align-items:flex-start;padding:14px; }
      .gg-avg-pill { min-width:90px;padding:8px 10px; }
      .gg-stats { grid-template-columns:repeat(2,minmax(0,1fr)); }
      .gg-stat { padding:12px 14px; }
      .gg-stat:nth-child(odd) { border-right:1px solid #edf1f6; }
      .gg-stat:nth-child(even) { border-right:none; }
      .gg-stat:nth-child(n+3) { border-top:1px solid #edf1f6; }
      .gg-stat:nth-child(3) { border-right:1px solid #edf1f6; }
      .gg-stat:nth-child(4) { border-top:1px solid #edf1f6; }
      .gg-cards { grid-template-columns:1fr;gap:11px; }
      .gg-points-panel { padding:11px; }
    }
    @media(max-width:420px){
      .gg-logo { width:24px;height:24px; }
      .gg-title { font-size:1rem; }
      .gg-back { min-height:32px;padding:0 8px;font-size:.72rem; }
      .gg-summary-top { flex-direction:column;gap:10px; }
      .gg-avg-pill { min-width:0;align-items:flex-start; }
      .gg-period-header { gap:9px;padding:10px; }
      .gg-period-pill { padding:4px 8px;font-size:.69rem; }
    }
    @media(prefers-reduced-motion:reduce){
      #${GG_MODAL_ID},#${GG_MODAL_ID} *,
      #${GG_MODAL_ID} *::before,#${GG_MODAL_ID} *::after {
        scroll-behavior:auto !important;animation-duration:.01ms !important;
        animation-iteration-count:1 !important;transition-duration:.01ms !important;
      }
    }
    .gg-cards .gg-card { gap:10px;padding:14px 15px;border:1px solid #dce2e9;border-radius:7px;box-shadow:none; }
    .gg-cards .gg-card:hover { border-color:#bcc7d4;box-shadow:0 2px 8px rgba(31,47,71,.06); }
    .gg-cards .gg-card-name { color:#263449;font-size:.87rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-cards .gg-card-count { color:#778499;font-size:.7rem;font-weight:500; }
    .gg-cards .gg-card-pct { padding:4px 8px;border:1px solid #e1e6ed;border-radius:5px;background:#f7f8fa;color:#263449;font-size:.82rem;font-variant-numeric:tabular-nums; }
    .gg-cards .gg-card-bar-wrap { height:6px;background:#edf1f5; }
    .gg-cards .gg-card-bar { background:#5578aa !important; }
    .gg-cards .gg-chip { min-width:0;padding:4px 7px;border:1px solid #e1e6ed;border-radius:4px;background:#f7f8fa;color:#425169;font-size:.69rem;font-weight:500; }
    .gg-cards .gg-tip { max-width:240px;white-space:normal;text-align:center; }
    .gg-points-panel { padding:20px;background:#fff;border:1px solid #e0e5ec;border-radius:8px; }
    .gg-points-heading { font-size:1rem;font-weight:650;letter-spacing:0;color:#243246; }
    .gg-points-description { max-width:70ch;font-size:.78rem;line-height:1.5;color:#68778b; }
    .gg-points-tools { margin:16px 0 12px; }
    .gg-points-tools .gg-search { min-width:220px;height:38px; }
    .gg-points-tools .gg-sort,.gg-points-tools .gg-export { min-height:38px;border-radius:6px; }
    .gg-goal-calculator,.gg-average-simulator { grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin:12px 0;padding:16px;border:1px solid #e0e5ec;border-radius:8px;background:#f8f9fb; }
    .gg-goal-calculator strong,.gg-average-simulator strong { grid-column:1/-1;font-size:.88rem;color:#25364d; }
    .gg-calc-help { grid-column:1/-1;margin:-7px 0 0;color:#69778a;font-size:.75rem;line-height:1.45; }
    .gg-calc-field { display:grid;gap:5px;min-width:0;color:#46556a;font-size:.73rem;font-weight:600; }
    .gg-goal-calculator .gg-calc-field select,.gg-goal-calculator .gg-calc-field input,.gg-average-simulator .gg-calc-field select,.gg-average-simulator .gg-calc-field input { width:100%;height:38px;box-sizing:border-box;padding:0 10px;border:1px solid #cfd6df;border-radius:6px;background:#fff;color:#263449;font:inherit;font-size:.82rem;font-weight:400; }
    .gg-goal-result,.gg-average-result { grid-column:1/-1;display:block;padding:10px 12px;border-left:3px solid #315fbd;border-radius:4px;background:#fff;color:#263449;font-size:.8rem;font-weight:600;line-height:1.45; }
    @media(max-width:700px){.gg-goal-calculator,.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-average-simulator strong,.gg-calc-help,.gg-goal-result,.gg-average-result{grid-column:1/-1}}

    body.gg-smpp #${GG_MODAL_ID} .gg-header,
    body.gg-smpp #${GG_MODAL_ID} .gg-tabs,
    body.gg-smpp #${GG_MODAL_ID} .gg-preview,
    body.gg-smpp #${GG_MODAL_ID} .gg-summary,
    body.gg-smpp #${GG_MODAL_ID} .gg-card,
    body.gg-smpp #${GG_MODAL_ID} .gg-points-panel,
    body.gg-smpp #${GG_MODAL_ID} .gg-period-header,
    body.gg-smpp #${GG_MODAL_ID} #gg-settings-popover,
    body.gg-smpp #${GG_MODAL_ID} #gg-help-page,
    body.gg-smpp #${GG_MODAL_ID} #gg-ads-page,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-card,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-note,
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-calculator,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-simulator,
    body.gg-smpp #${GG_MODAL_ID} .gg-table {
      background:var(--color-base01,#fff) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#e3e6e8) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-header {
      border-top-color:var(--color-accent,#315fbd) !important;
      border-bottom-color:var(--color-base02,#e3e6e8) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-table tbody tr,
    body.gg-smpp #${GG_MODAL_ID} .gg-table tbody tr:nth-child(even),
    body.gg-smpp #${GG_MODAL_ID} .gg-table tbody th,
    body.gg-smpp #${GG_MODAL_ID} .gg-table tbody tr:nth-child(even) th,
    body.gg-smpp #${GG_MODAL_ID} .gg-table tfoot th,
    body.gg-smpp #${GG_MODAL_ID} .gg-table tfoot td {
      background:var(--color-base01,#fff) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#e3e6e8) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-table tbody tr:hover td,
    body.gg-smpp #${GG_MODAL_ID} .gg-table tbody tr:hover th {
      background:var(--color-base02,#f3f4f6) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-table thead th {
      background:var(--color-base02,#f3f4f6) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#e3e6e8) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-eyebrow,
    body.gg-smpp #${GG_MODAL_ID} .gg-eyebrow span,
    body.gg-smpp #${GG_MODAL_ID} .gg-preview-copy,
    body.gg-smpp #${GG_MODAL_ID} .gg-preview-copy strong,
    body.gg-smpp #${GG_MODAL_ID} .gg-points-heading,
    body.gg-smpp #${GG_MODAL_ID} .gg-points-description,
    body.gg-smpp #${GG_MODAL_ID} .gg-points-count,
    body.gg-smpp #${GG_MODAL_ID} .gg-points-empty,
    body.gg-smpp #${GG_MODAL_ID} .gg-card-name,
    body.gg-smpp #${GG_MODAL_ID} .gg-card-count,
    body.gg-smpp #${GG_MODAL_ID} .gg-card-pct,
    body.gg-smpp #${GG_MODAL_ID} .gg-calc-field,
    body.gg-smpp #${GG_MODAL_ID} .gg-calc-help,
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-calculator strong,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-simulator strong,
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-result,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-result,
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-head,
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-section h3,
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-choice,
    body.gg-smpp #${GG_MODAL_ID} .gg-grade-color-row,
    body.gg-smpp #${GG_MODAL_ID} .gg-grade-color-head,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-top p,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-card h2,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-card p,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-card li,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-shortcuts kbd {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-chip,
    body.gg-smpp #${GG_MODAL_ID} .gg-card-pct,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-shortcuts kbd,
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-result,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-result {
      background:var(--color-base00,#fff) !important;
      border-color:var(--color-base02,#e3e6e8) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-result,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-result {
      border-left-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-bar-wrap,
    body.gg-smpp #${GG_MODAL_ID} .gg-period-bar-wrap,
    body.gg-smpp #${GG_MODAL_ID} .gg-card-bar-wrap { background:var(--color-base02,#e3e6e8) !important; }
    body.gg-smpp #${GG_MODAL_ID} .gg-card-bar { background:var(--color-accent,#315fbd) !important; }
    body.gg-smpp #${GG_MODAL_ID} .gg-back,
    body.gg-smpp #${GG_MODAL_ID} .gg-discord-header,
    body.gg-smpp #${GG_MODAL_ID} .gg-yals-home,
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-trigger,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-trigger,
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-close,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-return,
    body.gg-smpp #${GG_MODAL_ID} .gg-grade-colors-reset,
    body.gg-smpp #${GG_MODAL_ID} .gg-preview-btn,
    body.gg-smpp #${GG_MODAL_ID} .gg-tab,
    body.gg-smpp #${GG_MODAL_ID} .gg-sort,
    body.gg-smpp #${GG_MODAL_ID} .gg-export {
      background:var(--color-base00,#fff) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#d2d5d9) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-tab.gg-active,
    body.gg-smpp #${GG_MODAL_ID} .gg-preview-btn.gg-selected,
    body.gg-smpp #${GG_MODAL_ID} .gg-sync-header,
    body.gg-smpp #${GG_MODAL_ID} .gg-export {
      background:var(--color-base02,#e3e6e8) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-discord-header { color:#5865f2 !important; }
    body.gg-smpp #${GG_MODAL_ID} .gg-search,
    body.gg-smpp #${GG_MODAL_ID} #gg-settings-popover select,
    body.gg-smpp #${GG_MODAL_ID} .gg-grade-color-row input[type="color"],
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-calculator select,
    body.gg-smpp #${GG_MODAL_ID} .gg-goal-calculator input,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-simulator select,
    body.gg-smpp #${GG_MODAL_ID} .gg-average-simulator input {
      background:var(--color-base00,#fff) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#d2d5d9) !important;
      border-radius:.75rem;
      font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} input[type="checkbox"] { accent-color:var(--color-accent,#315fbd); }
    body.gg-smpp #${GG_MODAL_ID} .gg-tab:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-preview-btn:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-back:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-sort:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-export:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-return:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-grade-colors-reset:hover {
      background:var(--color-base02,#f3f4f6) !important;
      border-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} :focus-visible {
      outline-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-body { color:var(--color-text,#333) !important; }
    body.gg-smpp #${GG_MODAL_ID} .gg-summary-top,
    body.gg-smpp #${GG_MODAL_ID} .gg-stats,
    body.gg-smpp #${GG_MODAL_ID} .gg-stat,
    body.gg-smpp #${GG_MODAL_ID} .gg-bar-row,
    body.gg-smpp #${GG_MODAL_ID} .gg-disclaimer,
    body.gg-smpp #${GG_MODAL_ID} .gg-table-wrap {
      background:var(--color-base01,#fff) !important;
      border-color:var(--color-base02,#e3e6e8) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-section {
      border-color:var(--color-base02,#e3e6e8) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-avg-pill,
    body.gg-smpp #${GG_MODAL_ID} .gg-bar-pill:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${GG_MODAL_ID} .gg-period-pill:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${GG_MODAL_ID} .gg-score.total {
      background:var(--color-base02,#e3e6e8) !important;
      border-color:var(--color-base03,#d2d5d9) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-motiv-main,
    body.gg-smpp #${GG_MODAL_ID} .gg-motiv-sub,
    body.gg-smpp #${GG_MODAL_ID} .gg-stat-lbl,
    body.gg-smpp #${GG_MODAL_ID} .gg-stat-sub,
    body.gg-smpp #${GG_MODAL_ID} .gg-stat-val:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${GG_MODAL_ID} .gg-dash,
    body.gg-smpp #${GG_MODAL_ID} .gg-score:not(.ok):not(.mid):not(.low):not(.total),
    body.gg-smpp #${GG_MODAL_ID} .gg-disclaimer,
    body.gg-smpp #${GG_MODAL_ID} .gg-loading {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-help-top h1 { color:var(--color-accent,#315fbd) !important; }
    body.gg-smpp #${GG_MODAL_ID} .gg-help-logo-fullscreen,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-shortcuts kbd,
    body.gg-smpp #${GG_MODAL_ID} .gg-chip:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${GG_MODAL_ID} .gg-card-pct,
    body.gg-smpp #${GG_MODAL_ID} .gg-tip {
      background:var(--color-base00,#fff) !important;
      border-color:var(--color-base02,#e3e6e8) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-stat,
    body.gg-smpp #${GG_MODAL_ID} .gg-stats,
    body.gg-smpp #${GG_MODAL_ID} .gg-summary-top {
      border-color:var(--color-base02,#e3e6e8) !important;
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-spinner {
      border-color:var(--color-base02,#e3e6e8);
      border-top-color:var(--color-accent,#315fbd);
    }
    body.gg-smpp #${GG_MODAL_ID} .gg-back:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-settings-trigger:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-help-trigger:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-yals-home:hover,
    body.gg-smpp #${GG_MODAL_ID} .gg-discord-header:hover {
      background:var(--color-base02,#f3f4f6) !important;
      border-color:var(--color-base03,#d2d5d9) !important;
    }

  `;
  document.head.appendChild(s);
}

function ggBuildModal() {
  if (document.getElementById(GG_MODAL_ID)) return;
  const el = document.createElement("div");
  el.id = GG_MODAL_ID;
  el.hidden = true;
  el.setAttribute("aria-hidden", "true");
  el.inert = true;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "Yalsify-puntenoverzicht");
  el.innerHTML = `
    <div class="gg-header">
      <img class="gg-logo" src="${chrome.runtime.getURL("images/icon_48.png")}" alt="Yalsify">
      <div class="gg-heading">
        <span class="gg-eyebrow">Yalsify &middot; Resultaten</span>
        <span class="gg-title">Puntenoverzicht</span>
      </div>
      <div class="gg-header-actions">
        <a class="gg-discord-header" href="https://discord.gg/SM4xk86cER" target="_blank" rel="noopener noreferrer" title="Yalsify op Discord" aria-label="Yalsify op Discord">
          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M25.5 7.5a23 23 0 0 0-5.7-1.8l-.7 1.5a21 21 0 0 0-6.2 0l-.7-1.5a23 23 0 0 0-5.7 1.8C2.9 12.8 1.9 18 2.4 23.1a23 23 0 0 0 7 3.5l1.5-2.4-2.3-1.1.6-.5c4.4 2.1 9.2 2.1 13.5 0l.6.5-2.3 1.1 1.5 2.4a23 23 0 0 0 7-3.5c.6-5.9-1-11.1-4-15.6ZM11.7 19.8c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Zm8.6 0c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Z"/>
          </svg>
        </a>
        <a class="gg-yals-home" href="${GG_YALS_ORIGIN}" target="_blank" rel="noopener noreferrer" title="Open YALS" aria-label="Open YALS">
          <img src="${chrome.runtime.getURL("images/yals-logo.svg")}" alt="Yals">
        </a>
        <button class="gg-settings-trigger" id="gg-settings-trigger" type="button" aria-expanded="false" aria-controls="gg-settings-popover" aria-label="Punteninstellingen" title="Punteninstellingen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.7 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.7 8.92a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.02 4a1.65 1.65 0 0 0 1-1.51V2.4a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
        </button>
        <button class="gg-ads-trigger" id="gg-ads-trigger" type="button" aria-label="Extensies van dezelfde maker bekijken" title="Extensies van dezelfde maker">Extensies van dezelfde maker</button>
        <button class="gg-tour-btn" id="gg-tour-trigger" type="button" aria-label="Rondleiding met Rossi starten" title="Rondleiding met Rossi">Rondleiding</button>
        <button class="gg-help-trigger" id="gg-help-trigger" type="button" aria-label="Yalsify-help openen" title="Uitleg over Yalsify">?</button>
        <button class="gg-sync-header gg-yals-export" id="gg-yals-sync" type="button" disabled>Sync with YALS</button>
        <button class="gg-back" id="gg-back" aria-label="Sluiten">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M10.5 6.5H2.5M2.5 6.5l3.5 3.5M2.5 6.5l3.5-3.5"
                  stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Sluiten
        </button>
      </div>
    </div>
    <section id="gg-settings-popover" aria-label="Punteninstellingen" hidden>
      <div class="gg-settings-head"><h2>Punteninstellingen</h2><button class="gg-settings-close" id="gg-settings-close" type="button" aria-label="Instellingen sluiten">×</button></div>
      <div class="gg-settings-section"><h3>Scorevoorbeeld</h3><p class="gg-calc-help">Alleen zichtbaar in Yalsify; dit verandert geen officiële Smartschool-cijfers.</p><div class="gg-settings-preview" role="group" aria-label="Scorevoorbeeld">
        <button class="gg-preview-btn gg-selected" type="button" data-score-preview="actual" aria-pressed="true">Echte scores</button>
        <button class="gg-preview-btn" type="button" data-score-preview="100" aria-pressed="false">Alles 100%</button>
        <button class="gg-preview-btn" type="button" data-score-preview="0" aria-pressed="false">Alles 0%</button>
      </div></div>
      <div class="gg-settings-section"><h3>Onderdelen</h3>
        <label class="gg-settings-choice">Toon statistieken<input type="checkbox" data-gg-setting="showStats" checked></label>
        <label class="gg-settings-choice">Toon vakoverzicht<input type="checkbox" data-gg-setting="showCourses" checked></label>
        <label class="gg-settings-choice">Toon individuele punten<input type="checkbox" data-gg-setting="showPoints" checked></label>
        <label class="gg-settings-choice">Toon punten per vak<input type="checkbox" data-gg-setting="showScoreChips" checked></label>
        <label class="gg-settings-choice">Toon gemiddeldebalk<input type="checkbox" data-gg-setting="showProgress" checked></label>
        <label class="gg-settings-choice">Neutrale cijferkleuren<input type="checkbox" data-gg-setting="neutralGrades"></label>
      </div>
      <div class="gg-settings-section"><h3>Puntenkleuren</h3>
        <p class="gg-calc-help">Kies voor elk cijferniveau een achtergrond- en tekstkleur. Dit verandert alleen de Yalsify-weergave.</p>
        <div class="gg-grade-color-head" aria-hidden="true"><span></span><span>Achtergrond</span><span>Tekst</span></div>
        <div class="gg-grade-color-grid">
          <div class="gg-grade-color-row"><span>Goed · vanaf 70%</span><input type="color" data-gg-setting="gradeColors.goodBg" aria-label="Achtergrondkleur goede punten"><input type="color" data-gg-setting="gradeColors.goodText" aria-label="Tekstkleur goede punten"></div>
          <div class="gg-grade-color-row"><span>Bijna · vanaf 50%</span><input type="color" data-gg-setting="gradeColors.midBg" aria-label="Achtergrondkleur gemiddelde punten"><input type="color" data-gg-setting="gradeColors.midText" aria-label="Tekstkleur gemiddelde punten"></div>
          <div class="gg-grade-color-row"><span>Laag · onder 50%</span><input type="color" data-gg-setting="gradeColors.lowBg" aria-label="Achtergrondkleur lage punten"><input type="color" data-gg-setting="gradeColors.lowText" aria-label="Tekstkleur lage punten"></div>
        </div>
        <button class="gg-grade-colors-reset" id="gg-grade-colors-reset" type="button">Standaardkleuren herstellen</button>
      </div>
      <div class="gg-settings-section"><h3>Drempels</h3>
        <p class="gg-calc-help">Bepaalt welke kleur een punt krijgt en wat telt als voldoende of risico. Dit verandert alleen de Yalsify-weergave.</p>
        <label class="gg-settings-choice">Voldoende vanaf (%)<input class="gg-settings-num" type="number" min="1" max="100" step="1" data-gg-setting="passMark"></label>
        <label class="gg-settings-choice">Goed vanaf (%)<input class="gg-settings-num" type="number" min="1" max="100" step="1" data-gg-setting="goodMark"></label>
      </div>
      <div class="gg-settings-section"><h3>Weergave</h3>
        <label class="gg-settings-choice">Dichtheid<select data-gg-setting="density"><option value="comfortable">Ruim</option><option value="compact">Compact</option></select></label>
        <label class="gg-settings-choice">Accentkleur<select data-gg-setting="accent"><option value="blue">Blauw</option><option value="green">Groen</option><option value="plum">Paars</option><option value="rose">Roze</option><option value="teal">Turkoois</option><option value="amber">Goud</option><option value="slate">Leigrijs</option><option value="orange">Oranje</option></select></label>
        <label class="gg-settings-choice">Standaardsortering<select data-gg-setting="sortOrder"><option value="date-desc">Nieuwste eerst</option><option value="date-asc">Oudste eerst</option><option value="course-asc">Vak A–Z</option><option value="score-desc">Hoogste score</option><option value="score-asc">Laagste score</option></select></label>
      </div>
      <div class="gg-settings-section gg-settings-foot"><button class="gg-grade-colors-reset" id="gg-settings-reset-all" type="button">Alle instellingen herstellen</button><span class="gg-calc-help" id="gg-settings-saved" aria-live="polite">Wijzigingen worden automatisch bewaard.</span></div>
    </section>
    <div class="gg-tabs" id="gg-tabs" role="tablist"></div>
    <div class="gg-body"  id="gg-body">
      <div class="gg-loading">
        <div class="gg-spinner"></div>
        Resultaten laden&hellip;
      </div>
    </div>
    <section id="gg-ads-page" hidden aria-labelledby="gg-ads-title">
      <div class="gg-help-inner">
        <div class="gg-help-top"><button class="gg-help-return" id="gg-ads-return" type="button">← Terug naar punten</button><div><h1 id="gg-ads-title">Extensies van dezelfde maker</h1><p>Andere extensies en projecten van dezelfde maker.</p></div></div>
        <div class="gg-help-grid gg-ads-grid" id="gg-ads-list"></div>
        <article class="gg-help-card gg-ads-howto"><h2>Installeren</h2><p>Open de link, kies <strong>Toevoegen aan Chrome</strong> en herlaad daarna Smartschool. Bekijk altijd de machtigingen die een extensie vraagt voor je hem installeert. Verwijderen kan via <strong>chrome://extensions</strong>.</p></article>
        <p class="gg-help-note">Hier vind je andere extensies en projecten van dezelfde maker. De links gaan naar de Chrome Web Store. Yalsify is niet verantwoordelijk voor de inhoud van die extensies.</p>
      </div>
    </section>
    <section id="gg-help-page" hidden aria-labelledby="gg-help-title">
      <div class="gg-help-inner">
        <div class="gg-help-top"><button class="gg-help-return" id="gg-help-return" type="button">← Terug naar punten</button><div><h1 id="gg-help-title">Yalsify-help</h1><p>Uitleg bij de onderdelen en instellingen van de extensie.</p></div></div>
        <div class="gg-help-grid">
          <article class="gg-help-card"><h2>Wie zit achter Yalsify?</h2><p>Yalsify is een onafhankelijke browserextensie. We zijn niet van Smartschool, worden niet door Smartschool beheerd en zijn niet officieel door Smartschool goedgekeurd. We doen ons best om Yalsify betrouwbaar en zorgvuldig te laten werken, met duidelijke uitleg over functies en berekeningen. Yalsify is een extra hulpmiddel; Smartschool en je school blijven de officiële bron voor je punten en schoolinformatie. Deel je Smartschool-wachtwoord nooit in de Yalsify-chat.</p></article>
          <article class="gg-help-card"><h2>Startpagina en samenvatting</h2><p>Op de Smartschool-startpagina staat een Yalsify-paneel met je puntenoverzicht, Pomodoro, opgeslagen huiswerk en favorieten en het aantal nieuwe chatvermeldingen. De punten worden lokaal uit de beschikbare Smartschool-resultaten opgebouwd; gebruik <strong>Vernieuwen</strong> in het paneel als ze nog niet geladen zijn. Sleep het volledige paneel via de handgreep in de kop naar een andere plek; je positie wordt bewaard. Je kunt de onderdelen tonen, verbergen en herschikken via <strong>Yalsify → Aanpassen → Onderdelen van de samenvatting</strong>.</p></article>
          <article class="gg-help-card"><h2>Aanpassen en Smartschool-weergave</h2><p>Klik in de Smartschool-balk op <strong>Yalsify → Aanpassen</strong>. Daar wijzig je je Yalsify-weergavenaam en profielfoto, kleuren en lettertype. Onder <strong>Navigatie aanpassen</strong> kun je ondersteunde Smartschool-navigatie-items verbergen of compacter tonen. Onder <strong>Yalsify-menu aanpassen</strong> zet je tools aan of uit en sleep je ze naar een andere plek. Klik op <strong>Opslaan</strong> om wijzigingen te bewaren.</p></article>
          <article class="gg-help-card"><h2>Punten en instellingen</h2><p>Open <strong>Yalsify-punten</strong> vanaf de resultatenpagina voor je analyse. Via het tandwiel kies je een scorevoorbeeld, welke onderdelen zichtbaar zijn, vanaf welk percentage een punt voldoende of goed is, de weergavedichtheid, accentkleur, sortering en eigen kleuren voor goede, gemiddelde en lage punten. Je kunt achtergrond en tekstkleur apart instellen. Deze instellingen veranderen niets aan Smartschool-cijfers. Onderaan kun je alles terugzetten naar de standaard.</p></article>
          <article class="gg-help-card"><h2>Tabbladen in het puntenoverzicht</h2><ul><li><strong>Overzicht</strong>: gemiddelde, beste en zwakste vak en een kaart per vak.</li><li><strong>Trends</strong>: stijgers en dalers per vak en over de tijd.</li><li><strong>Periodes</strong>: vergelijk twee periodes naast elkaar.</li><li><strong>Weken</strong>: wat er per week veranderd is. Bij een nieuwe week toont het extensie-icoon een badge met het weeknummer, één keer per week.</li><li><strong>Kalender</strong>: je toetsen per dag in een maandkalender, met de drukke weken en de vakken die veel toetsen kort na elkaar hebben. Het gaat om toetsen waarvoor je al punten hebt, niet om toetsen die nog komen.</li><li><strong>Wat als</strong>: simulator en doelcalculator.</li><li><strong>Vergelijken</strong>: klasgroepen en je gemiddelde naast dat van klasgenoten.</li><li><strong>Rapport</strong>: een puntenrapport dat je als pdf downloadt.</li></ul></article>
          <article class="gg-help-card"><h2>Klasgemiddelde en klasgroepen</h2><p>Op een vakkaart in het Overzicht kan een label staan zoals <strong>▲ 3,2% boven klas</strong> of <strong>▼ 1,8% onder klas</strong>. Yalsify gebruikt daarvoor het klasgemiddelde dat Smartschool zelf bij een toets meegeeft. Is dat er niet, dan gebruikt het het gemiddelde van je klasgroep, op voorwaarde dat minstens twee leden dat vak hebben. Houd je muis boven het label om te zien waarop het gebaseerd is.</p><p style="margin-top:8px">Maak of join een klasgroep in het tabblad <strong>Vergelijken</strong>: vul je naam in en deel de uitnodigingslink, of gebruik een code. Er worden alleen gemiddelden per vak gedeeld, nooit losse punten. De eigenaar kan leden verwijderen en de link vernieuwen; je kunt zelf altijd een groep verlaten. Het groepsgemiddelde komt alleen van leden die Yalsify gebruiken.</p></article>
          <article class="gg-help-card"><h2>Rapport maken</h2><p>Open het tabblad <strong>Rapport</strong> voor een puntenrapport met Yalsify-watermerk: gemiddelde per vak, totaal, per periode en een lijst van alle toetsen. Kies een periode, vul eventueel je naam in en klik op <strong>Downloaden als PDF</strong>, <strong>Printen</strong> of <strong>Delen</strong>. Delen opent het deelmenu van je apparaat, als je browser dat ondersteunt; anders wordt de pdf gedownload. De pdf bestaat uit afbeeldingen van de pagina's, dus tekst selecteren of kopiëren lukt niet. Het rapport is geen officieel schoolrapport.</p></article>
          <article class="gg-help-card"><h2>Gemiddelde bekijken en simuleren</h2><p>Het tabblad <strong>Overzicht</strong> toont je totaalgemiddelde en een kaart per vak met al je toetsen. Onderaan staat een tabel met alle punten die je kunt doorzoeken en als CSV of JSON exporteren. In het tabblad <strong>Wat als</strong> kies je een vak en vul je een mogelijke behaalde score en maximumscore in om het nieuwe gemiddelde te zien. De doelcalculator gaat uit van gelijke weging per evaluatie en schat welk percentage je op één volgende evaluatie nodig hebt om het gekozen doelgemiddelde te halen. Dit zijn rekenhulpen op basis van de zichtbare scores, geen voorspelling van het officiële rapport.</p></article>
          <article class="gg-help-card"><h2>Sneltoetsen</h2><p>Standaardcombinaties; wijzig ze via <strong>Yalsify → Aanpassen → Sneltoetsen</strong>. Klik op <strong>Instellen</strong>, druk de gewenste combinatie (met Ctrl, Alt of Shift) en sla je aanpassingen op. Een combinatie die al in gebruik is, wordt geweigerd. Tijdens instellen annuleert <strong>Esc</strong> de opname.</p><div class="gg-help-shortcuts"><kbd>Ctrl + K</kbd><span>Chat openen/zoeken</span><kbd>Alt + Shift + Q</kbd><span>Quick menu openen als popup</span><kbd>Alt + Shift + P</kbd><span>Aanpassen openen</span><kbd>Alt + Shift + R</kbd><span>Rekenmachine</span><kbd>Alt + Shift + N</kbd><span>Notitieblok</span><kbd>Alt + Shift + T</kbd><span>Timer</span><kbd>Alt + Shift + G</kbd><span>Minigames</span></div></article>
          <article class="gg-help-card"><h2>Samenvatting-menu en back-up</h2><p>In <strong>Aanpassen</strong> kun je de Yalsify-samenvatting op de startpagina verbergen. Bij <strong>Back-up en herstel</strong> exporteer of importeer je de beschikbare Yalsify-voorkeuren, notities, favorieten en huiswerktaken. De chat-aanmeldgegevens worden niet in de back-up opgenomen. Bewaar het exportbestand op een veilige plek.</p></article>
          <article class="gg-help-card"><h2>Pomodoro en timer</h2><p>De Pomodoro gebruikt standaard 25 minuten focus, 5 minuten korte pauze en 15 minuten lange pauze. Je kunt deze duur aanpassen in de Pomodoro-instellingen; na vier focusblokken volgt de lange pauze. Pauzeer, start opnieuw of sla een fase over met de bediening in het timerpaneel. De gewone timer is een aparte tool in het Yalsify-menu.</p></article>
          <article class="gg-help-card"><h2>Rekenmachine, notities en flashcards</h2><p>Open tools vanuit het Yalsify-menu. Bij <strong>Flashcards</strong> maak je per vak kaarten met een vraag aan de voorkant en antwoord achteraan. Oefen kaarten die aan de beurt zijn; kies <strong>Gekend</strong> om de herhaalafstand te vergroten of <strong>Nog oefenen</strong> om de kaart over vijf minuten opnieuw te plannen. Kaarten en notities worden lokaal bewaard en zitten ook in je Yalsify-back-up. De sneltoetsen zijn aanpasbaar onder <strong>Aanpassen → Sneltoetsen</strong>.</p><div class="gg-help-shortcuts"><kbd>Alt + Shift + F</kbd><span>Flashcards openen</span></div></article>
          <article class="gg-help-card"><h2>Minigames en scorebord</h2><p>Kies uit Snake, Flappy Bird, Tetris, 2048 en Memory. Om te spelen log je in met Google; dan komen je scores op het scorebord, met je profielfoto naast je naam. Klik op een naam in het scorebord om dat profiel te bekijken. Liever geen account? Kies <strong>Offline spelen</strong>: dan speel je gewoon, maar zonder scorebord en zonder scores te bewaren op het scorebord. Je persoonlijke records staan bovenaan in het spelvenster.</p></article>
          <article class="gg-help-card"><h2>Studiehulp (AI-chat)</h2><p>Open <strong>AI-chat</strong> in het Yalsify-menu om uitleg of een voorbeeld te vragen. Je kiest een aanbieder en vult je eigen API-sleutel in. Die sleutel staat lokaal in je browser, niet versleuteld, en je berichten gaan naar de gekozen aanbieder. Het gebruik kan kosten met zich meebrengen. Controleer belangrijke antwoorden altijd zelf.</p></article>
          <article class="gg-help-card"><h2>Favorieten en huiswerk</h2><p>Voeg een Smartschool-pagina aan favorieten toe met de sterknop in het snelmenu en open die later via Yalsify. Open Planner en toon je opdrachten, bij voorkeur in lijstweergave. Open daarna het snelmenu en kies <strong>Taken uit Planner verzamelen</strong>. Yalsify verzamelt zichtbare taakitems en deadlines waar die beschikbaar zijn; dubbele taken worden overgeslagen. Je kunt ook zelf taken toevoegen. De lijst wordt lokaal bewaard.</p></article>
          <article class="gg-help-card"><h2>Yalsify-chat en beheer</h2><p>Open <strong>Yalsify-chat</strong> vanuit het Yalsify-menu (of met <strong>Ctrl + K</strong>). Meld je aan met Google, kies een naam en accepteer de regels om te lezen en te schrijven. Je ziet wanneer iemand aan het typen is. De chat-aanmelding wordt gedeeld met Smartschool, zodat je rol (zoals eigenaar of moderator) ook daar bekend is. Het menu toont een blok <strong>Ownerbeheer</strong> (themabibliotheek, community-iconen, minigamebeheer) alleen als je eigenaar bent, of enkel Minigamebeheer als je die machtiging hebt. Moderatielogs en andere beheerfuncties openen admins en moderators vanuit de chat zelf. Deel nooit je wachtwoord in de chat.</p></article>
          <article class="gg-help-card"><h2>Smartschool++</h2><p>Gebruik je de extensie Smartschool++, dan nemen het Yalsify-menu, het puntenvenster en de chat de kleuren van Smartschool++ over. Zonder Smartschool++ gebruikt Yalsify zijn eigen kleuren en thema onder <strong>Aanpassen</strong>. Zie je rare kleuren of een zwart scherm? Controleer dat je de nieuwste versie van Yalsify hebt en herlaad Smartschool met Ctrl + F5.</p></article>
          <article class="gg-help-card"><h2>Discord, YALS en updates</h2><p>De Discord-knop opent de Yalsify-community; de knop met het YALS-logo opent de YALS-website. De melding <strong>Wat is er nieuw?</strong> verschijnt één keer na een extensie-update op een ingelogde Smartschool-pagina en nooit op de loginpagina. Op de Yalsify-website vind je ook een uitgebreide helppagina.</p></article>
          <article class="gg-help-card"><h2>Gegevens verversen en problemen oplossen</h2><p>De extensie werkt je punten automatisch bij wanneer je Smartschool opent. Als een onderdeel ontbreekt, controleer dan of het niet verborgen is in <strong>Aanpassen</strong> of in de punteninstellingen. Na installatie of een extensie-update kan het nodig zijn Smartschool opnieuw te laden (Ctrl + F5).</p><ul><li>Geen label "boven/onder klas": Smartschool geeft het gemiddelde niet voor elke toets en een klasgroep heeft minstens twee leden met dat vak nodig.</li><li>Chat opent niet of sluit meteen: log in met Google, accepteer de regels en kies een naam.</li><li>Profiel opslaan lukt niet: log opnieuw in via de chat. Blijft het mislukken, meld het in de Discord.</li><li>Punten laden niet: zorg dat je bent ingelogd in Smartschool en klik op <strong>Vernieuwen</strong>.</li></ul></article>
        </div>
        <p class="gg-help-note">Yalsify leest de evaluaties die Smartschool beschikbaar maakt en bewaart je punten op dit apparaat. Totalen, gemiddelden en simulaties zijn indicatief en kunnen afwijken van het officiële rapport. Lokale voorkeuren en persoonlijke hulpmiddelen zijn gekoppeld aan dit browserprofiel. Alleen als je zelf in een klasgroep zit, wordt je gemiddelde per vak met die groep gedeeld.<button class="gg-help-logo-fullscreen" id="gg-help-logo-fullscreen" type="button" aria-label="Yalsify-DVD-easter egg openen">DVD</button></p>
      </div>
    </section>
    <div class="gg-disclaimer">
      Totalen zijn berekend op basis van beschikbare cijfers en kunnen afwijken van je officiële rapport.
    </div>
  `;
  document.body.appendChild(el);
  document.getElementById("gg-back").addEventListener("click", ggClose);
  el.querySelectorAll("[data-score-preview]").forEach((button) => {
    button.addEventListener("click", () => {
      ggSetScorePreview(button.dataset.scorePreview);
    });
  });
  const settingsPopover = el.querySelector("#gg-settings-popover");
  const settingsTrigger = el.querySelector("#gg-settings-trigger");
  const closeSettings = () => {
    settingsPopover.hidden = true;
    settingsTrigger.setAttribute("aria-expanded", "false");
  };
  settingsTrigger.addEventListener("click", () => {
    settingsPopover.hidden = !settingsPopover.hidden;
    settingsTrigger.setAttribute("aria-expanded", String(!settingsPopover.hidden));
  });
  el.querySelector("#gg-settings-close").addEventListener("click", closeSettings);
  const helpPage = el.querySelector("#gg-help-page");
  const helpTrigger = el.querySelector("#gg-help-trigger");
  const helpTabs = el.querySelector("#gg-tabs");
  const helpBody = el.querySelector("#gg-body");
  const helpDisclaimer = el.querySelector(".gg-disclaimer");
  const setHelpOpen = (open) => {
    helpPage.hidden = !open;
    helpTabs.hidden = open;
    helpBody.hidden = open;
    helpDisclaimer.hidden = open;
    el.querySelector(".gg-title").textContent = open ? "Yalsify-help" : "Puntenoverzicht";
    if (open) closeSettings();
    else helpTrigger.focus();
  };
  const adsPage = el.querySelector("#gg-ads-page");
  const adsTrigger = el.querySelector("#gg-ads-trigger");
  const setAdsOpen = (open) => {
    adsPage.hidden = !open;
    helpTabs.hidden = open;
    helpBody.hidden = open;
    helpDisclaimer.hidden = open;
    el.querySelector(".gg-title").textContent = open ? "Extensies van dezelfde maker" : "Puntenoverzicht";
    if (open) {
      helpPage.hidden = true;
      closeSettings();
      const list = el.querySelector("#gg-ads-list");
      list.replaceChildren(
        ...GG_ADS.map((ad) => {
          const card = document.createElement("article");
          card.className = "gg-help-card gg-ad-card" + (ad.featured ? " gg-ad-featured" : "");
          const head = document.createElement("div");
          head.className = "gg-ad-head";
          const logo = document.createElement("img");
          logo.className = "gg-ad-logo";
          logo.alt = "";
          logo.src = chrome.runtime.getURL(ad.logo);
          logo.addEventListener("error", () => logo.remove());
          const titles = document.createElement("div");
          const tag = document.createElement("span");
          tag.className = "gg-ad-tag";
      tag.textContent = ad.featured ? "Extensies van dezelfde maker · Uitgelicht" : "Extensies van dezelfde maker";
          const title = document.createElement("h2");
          title.textContent = ad.name;
          titles.append(tag, title);
          head.append(logo, titles);
          const text = document.createElement("p");
          text.textContent = ad.text;
          card.append(head, text);
          if (ad.features?.length) {
            const features = document.createElement("ul");
            ad.features.forEach((feature) => {
              const item = document.createElement("li");
              item.textContent = feature;
              features.appendChild(item);
            });
            card.appendChild(features);
          }
          const foot = document.createElement("div");
          foot.className = "gg-ad-foot";
          if (/^https:\/\//i.test(ad.url || "")) {
            link.className = "gg-ad-link";
            link.href = ad.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer sponsored";
            link.textContent = "Bekijk in de Chrome Web Store";
            foot.appendChild(link);
          }
          if (ad.maker) {
            const maker = document.createElement("span");
            maker.className = "gg-ad-maker";
            maker.textContent = `Door ${ad.maker}`;
            foot.appendChild(maker);
          }
          card.appendChild(foot);
          return card;
        })
      );
    } else {
      adsTrigger.focus();
    }
  };
  adsTrigger.addEventListener("click", () => setAdsOpen(adsPage.hidden));
  el.querySelector("#gg-tour-trigger").addEventListener("click", ggStartTour);
  el.querySelector("#gg-ads-return").addEventListener("click", () => setAdsOpen(false));
  helpTrigger.addEventListener("click", () => {
    if (!adsPage.hidden) adsPage.hidden = true;
    setHelpOpen(true);
  });
  el.querySelector("#gg-help-logo-fullscreen").addEventListener("click", () => {
    const extensionApi = globalThis.chrome || globalThis.browser;
    const logoUrl = extensionApi?.runtime?.getURL?.("html/bouncing-logo.html");
    if (!logoUrl) {
      window.alert(
        "De Yalsify-easter egg is niet beschikbaar. Werk de extensie bij en herlaad Smartschool."
      );
      return;
    }

    const overlay = document.createElement("div");
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Yalsify-logo schermvullend");
    Object.assign(overlay.style, {
      all: "initial",
      position: "fixed",
      inset: "0",
      zIndex: "2147483647",
      display: "block",
      overflow: "hidden",
      background: "#000",
      pointerEvents: "auto",
    });
    const frame = document.createElement("iframe");
    frame.src = logoUrl;
    frame.title = "Bewegend Yalsify-logo";
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("allow", "fullscreen");
    Object.assign(frame.style, {
      display: "block",
      width: "100%",
      height: "100%",
      border: "0",
      background: "#000",
    });
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "Schermvullende animatie sluiten");
    Object.assign(close.style, {
      position: "absolute",
      top: "16px",
      right: "16px",
      zIndex: "1",
      width: "38px",
      height: "38px",
      border: "1px solid rgba(255,255,255,.35)",
      borderRadius: "50%",
      background: "rgba(20,20,20,.72)",
      color: "#fff",
      font: "300 28px/1 Arial,sans-serif",
      cursor: "pointer",
    });
    const fallback = document.createElement("button");
    fallback.type = "button";
    fallback.textContent = "Animatie openen in een apart tabblad";
    fallback.hidden = true;
    Object.assign(fallback.style, {
      position: "absolute",
      left: "50%",
      bottom: "24px",
      zIndex: "2",
      transform: "translateX(-50%)",
      padding: "10px 14px",
      border: "1px solid #fff",
      borderRadius: "4px",
      background: "#222",
      color: "#fff",
      font: "14px Arial,sans-serif",
      cursor: "pointer",
    });
    frame.addEventListener("error", () => {
      fallback.hidden = false;
    });
    fallback.addEventListener("click", () => {
      window.open(logoUrl, "_blank", "noopener");
      if (document.fullscreenElement === overlay) document.exitFullscreen?.();
      removeOverlay();
    });
    const removeOverlay = () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      if (overlay.isConnected) overlay.remove();
    };
    const handleFullscreenChange = () => {
      if (document.fullscreenElement !== overlay) removeOverlay();
    };
    close.addEventListener("click", () => {
      if (document.fullscreenElement === overlay) document.exitFullscreen?.().catch(() => {});
      removeOverlay();
    });
    overlay.append(frame, close, fallback);
    document.body.appendChild(overlay);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    try {
      const request = overlay.requestFullscreen?.({ navigationUI: "hide" });
      request?.catch(() => {
        overlay.dataset.fullscreenFallback = "true";
      });
    } catch {
      overlay.dataset.fullscreenFallback = "true";
    }
  });
  el.querySelector("#gg-help-return").addEventListener("click", () => setHelpOpen(false));
  el.querySelector("#gg-back").addEventListener("click", () => {
    if (!adsPage.hidden) setAdsOpen(false);
    setHelpOpen(false);
  });
  el.querySelectorAll("[data-gg-setting]").forEach((control) => {
    control.addEventListener("change", () => {
      const path = control.dataset.ggSetting.split(".");
      let target = ggGridSettings;
      for (const key of path.slice(0, -1)) target = target[key];
      const last = path[path.length - 1];
      if (control.type === "checkbox") target[last] = control.checked;
      else if (control.type === "number") {
        target[last] = ggClampMark(control.value, last === "passMark" ? 50 : 70);
        control.value = target[last];
        if (ggGridSettings.goodMark < ggGridSettings.passMark) {
          ggGridSettings.goodMark = ggGridSettings.passMark;
        }
      } else target[last] = control.value;
      const savedNote = el.querySelector("#gg-settings-saved");
      if (savedNote) savedNote.textContent = "Bewaard.";
      ggApplyGridSettings(el);
      chrome.storage.local.set({ [GG_SETTINGS_STORAGE_KEY]: ggGridSettings });
      if (ggCache) {
        const activeTab = el.querySelector(".gg-tab.gg-active")?.textContent || "Overzicht";
        ggRender(ggCache, activeTab);
      }
    });
  });
  el.querySelector("#gg-grade-colors-reset").addEventListener("click", () => {
    ggGridSettings.gradeColors = { ...GG_DEFAULT_GRADE_COLORS };
    ggApplyGridSettings(el);
    chrome.storage.local.set({ [GG_SETTINGS_STORAGE_KEY]: ggGridSettings });
  });
  el.querySelector("#gg-settings-reset-all").addEventListener("click", () => {
    if (!confirm("Alle punteninstellingen terugzetten naar de standaardwaarden?")) return;
    ggGridSettings = {
      showStats: true,
      showCourses: true,
      showPoints: true,
      showScoreChips: true,
      showProgress: true,
      neutralGrades: false,
      gradeColors: { ...GG_DEFAULT_GRADE_COLORS },
      passMark: 50,
      goodMark: 70,
      density: "comfortable",
      accent: "blue",
      sortOrder: "date-desc",
    };
    ggApplyGridSettings(el);
    chrome.storage.local.set({ [GG_SETTINGS_STORAGE_KEY]: ggGridSettings });
    if (ggCache) ggRender(ggCache, el.querySelector(".gg-tab.gg-active")?.textContent || "Overzicht");
    const savedNote = el.querySelector("#gg-settings-saved");
    if (savedNote) savedNote.textContent = "Standaardinstellingen hersteld.";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!adsPage.hidden) setAdsOpen(false);
      else if (!helpPage.hidden) setHelpOpen(false);
      else if (!settingsPopover.hidden) closeSettings();
      else ggClose();
    }
  });
}

function ggApplyGridSettings(modal = document.getElementById(GG_MODAL_ID)) {
  if (!modal) return;
  modal.dataset.ggDensity = ggGridSettings.density;
  modal.dataset.ggAccent = ggGridSettings.accent;
  for (const key of [
    "showStats",
    "showCourses",
    "showPoints",
    "showScoreChips",
    "showProgress",
    "neutralGrades",
  ]) {
    modal.dataset[`gg${key[0].toUpperCase()}${key.slice(1)}`] = String(ggGridSettings[key]);
  }
  modal.dataset.ggNeutralGrades = String(ggGridSettings.neutralGrades);
  const colorVariables = {
    "ok-bg": ggGridSettings.gradeColors.goodBg,
    "ok-text": ggGridSettings.gradeColors.goodText,
    "mid-bg": ggGridSettings.gradeColors.midBg,
    "mid-text": ggGridSettings.gradeColors.midText,
    "low-bg": ggGridSettings.gradeColors.lowBg,
    "low-text": ggGridSettings.gradeColors.lowText,
  };
  for (const [key, value] of Object.entries(colorVariables)) {
    modal.style.setProperty(`--gg-grade-${key}`, value);
  }
  modal.querySelectorAll("[data-gg-setting]").forEach((control) => {
    const value = control.dataset.ggSetting.split(".").reduce((current, key) => current?.[key], ggGridSettings);
    if (control.type === "checkbox") control.checked = value !== false;
    else if (value !== undefined && value !== null && value !== "") control.value = value;
  });
  modal.querySelectorAll("[data-score-preview]").forEach((button) => {
    const selected = button.dataset.scorePreview === ggScorePreview;
    button.classList.toggle("gg-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function ggSyncScorePreviewControls() {
  document.querySelectorAll("[data-score-preview]").forEach((button) => {
    const value = button.dataset.scorePreview;
    const selected = value === ggScorePreview;
    button.classList.toggle("gg-selected", selected);
    button.setAttribute("aria-pressed", selected ? "true" : "false");
  });
}

function ggSetScorePreview(mode) {
  if (!["actual", "100", "0"].includes(mode)) return;
  ggScorePreview = mode;
  ggSyncScorePreviewControls();
  ggApplyGridSettings();
  chrome.storage.local.set({ [GG_PREVIEW_STORAGE_KEY]: mode }, () => {
    if (chrome.runtime.lastError) {
      console.error(
        "Yalsify kon de scorepreview-instelling niet opslaan:",
        chrome.runtime.lastError.message
      );
    }
  });
  if (ggCache) {
    const activeTab =
      document.querySelector(`#${GG_MODAL_ID} .gg-tab.gg-active`)?.textContent || "Overzicht";
    ggRender(ggCache, activeTab);
  }
}

let ggTrendWindow = 5;

function ggTrendEntries(data) {
  return ggPointRows(data)
    .filter((row) => row.actualPercent !== null && row.actualDenominator > 0)
    .map((row) => ({
      course: row.course,
      date: row.date === "—" ? "" : row.date,
      n: row.actualNumerator,
      d: row.actualDenominator,
      pct: (row.actualNumerator / row.actualDenominator) * 100,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function ggTrendRunning(entries) {
  let n = 0;
  let d = 0;
  return entries.map((entry) => {
    n += entry.n;
    d += entry.d;
    return d > 0 ? (n / d) * 100 : null;
  });
}

function ggTrendDelta(entries, windowSize) {
  if (entries.length < 2) return null;
  const recent = Math.min(windowSize, entries.length - 1);
  const sum = (list) => list.reduce((acc, e) => ({ n: acc.n + e.n, d: acc.d + e.d }), { n: 0, d: 0 });
  const before = sum(entries.slice(0, -recent));
  const now = sum(entries);
  if (before.d <= 0 || now.d <= 0) return null;
  return { delta: (now.n / now.d) * 100 - (before.n / before.d) * 100, recent };
}

function ggTrendMeta(info) {
  if (!info) return { key: "flat", icon: "●", label: "Te weinig punten", text: "—" };
  const text = `${info.delta > 0 ? "+" : ""}${info.delta.toFixed(1)}%`;
  if (info.delta >= 1) return { key: "up", icon: "▲", label: "Stijgend", text };
  if (info.delta <= -1) return { key: "down", icon: "▼", label: "Dalend", text };
  return { key: "flat", icon: "●", label: "Stabiel", text };
}

function ggTrendBadge(meta, withLabel = true) {
  return `<span class="gg-t-badge gg-t-${meta.key}">${meta.icon} ${withLabel ? `${meta.label} ` : ""}${meta.text === "—" ? "" : meta.text}</span>`;
}

function ggTrendSpark(series, key) {
  const pts = series.filter((v) => v !== null);
  if (!pts.length) return "";
  const w = 200;
  const h = 46;
  const pad = 4;
  const low = Math.min(...pts);
  const high = Math.max(...pts);
  const span = high - low || 1;
  const x = (i) => (pts.length === 1 ? w / 2 : pad + (i / (pts.length - 1)) * (w - pad * 2));
  const y = (v) => h - pad - ((v - low) / span) * (h - pad * 2);
  const path = pts.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  return `<svg class="gg-t-spark gg-t-${key}-c" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${path}" stroke="currentColor" vector-effect="non-scaling-stroke"/>
  </svg>`;
}

function ggTrendChart(entries, running) {
  const w = 720;
  const h = 250;
  const left = 38;
  const right = 14;
  const top = 12;
  const bottom = 26;
  const all = [...running, ...entries.map((e) => e.pct)];
  let low = Math.floor((Math.min(...all, 50) - 5) / 10) * 10;
  let high = Math.ceil((Math.max(...all) + 3) / 10) * 10;
  low = Math.max(0, low);
  high = Math.min(100, Math.max(high, low + 20));
  const x = (i) => (entries.length === 1 ? (left + w - right) / 2 : left + (i / (entries.length - 1)) * (w - left - right));
  const y = (v) => top + (1 - (v - low) / (high - low)) * (h - top - bottom);
  const grid = [];
  for (let v = low; v <= high; v += 10) {
    grid.push(`<line class="gg-t-grid" x1="${left}" x2="${w - right}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}"/><text x="${left - 6}" y="${(y(v) + 3.5).toFixed(1)}" text-anchor="end">${v}%</text>`);
  }
  const pass = 50 >= low && 50 <= high ? `<line class="gg-t-pass" x1="${left}" x2="${w - right}" y1="${y(50).toFixed(1)}" y2="${y(50).toFixed(1)}"/>` : "";
  const line = running.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(running.length - 1).toFixed(1)} ${y(low).toFixed(1)} L${x(0).toFixed(1)} ${y(low).toFixed(1)} Z`;
  const dots = entries
    .map(
      (e, i) =>
        `<circle class="gg-t-dot" cx="${x(i).toFixed(1)}" cy="${y(e.pct).toFixed(1)}" r="3.2"><title>${ggEscapeHTML(e.course)} · ${e.pct.toFixed(0)}%${e.date ? " · " + ggEscapeHTML(e.date) : ""}</title></circle>`
    )
    .join("");
  const first = entries.find((e) => e.date)?.date || "";
  const last = [...entries].reverse().find((e) => e.date)?.date || "";
  const lastIndex = running.length - 1;
  return `<svg class="gg-t-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Verloop van je totaalgemiddelde">
    ${grid.join("")}${pass}
    <path class="gg-t-area" d="${area}"/>
    ${dots}
    <path class="gg-t-line" d="${line}"/>
    <circle class="gg-t-end" cx="${x(lastIndex).toFixed(1)}" cy="${y(running[lastIndex]).toFixed(1)}" r="4.6"/>
    <text x="${left}" y="${h - 6}" text-anchor="start">${ggEscapeHTML(first)}</text>
    <text x="${w - right}" y="${h - 6}" text-anchor="end">${ggEscapeHTML(last)}</text>
  </svg>`;
}

function ggRenderTrends(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  const entries = ggTrendEntries(data);
  if (!entries.length) {
    body.innerHTML = `<div class="gg-loading">Nog geen punten om trends te tonen.</div>`;
    return;
  }

  const running = ggTrendRunning(entries);
  const now = running[running.length - 1];
  const info = ggTrendDelta(entries, ggTrendWindow);
  const meta = ggTrendMeta(info);

  const byCourse = new Map();
  entries.forEach((e) => {
    if (!byCourse.has(e.course)) byCourse.set(e.course, []);
    byCourse.get(e.course).push(e);
  });
  const courses = [...byCourse.entries()]
    .map(([course, list]) => {
      const run = ggTrendRunning(list);
      const cInfo = ggTrendDelta(list, ggTrendWindow);
      return { course, list, run, now: run[run.length - 1], info: cInfo, meta: ggTrendMeta(cInfo) };
    })
    .sort((a, b) => (b.info?.delta ?? -Infinity) - (a.info?.delta ?? -Infinity));

  const risers = courses.filter((c) => c.info && c.info.delta >= 1).slice(0, 4);
  const fallers = courses.filter((c) => c.info && c.info.delta <= -1).sort((a, b) => a.info.delta - b.info.delta).slice(0, 4);
  const best = [...courses].sort((a, b) => b.now - a.now)[0];
  const worst = [...courses].sort((a, b) => a.now - b.now)[0];
  const rising = courses.filter((c) => c.meta.key === "up").length;
  const falling = courses.filter((c) => c.meta.key === "down").length;

  const list = (items, empty) =>
    items.length
      ? `<ul class="gg-t-list">${items.map((c) => `<li><span>${ggEscapeHTML(c.course)}</span>${ggTrendBadge(c.meta, false)}</li>`).join("")}</ul>`
      : `<p class="gg-t-sub">${empty}</p>`;

  const windows = [3, 5, 10]
    .map((n) => `<button type="button" data-win="${n}" class="${n === ggTrendWindow ? "gg-on" : ""}">Laatste ${n}</button>`)
    .join("");

  const cards = courses
    .map((c) => {
      const lastEntry = c.list[c.list.length - 1];
      return `<article class="gg-t-course">
        <div class="gg-t-course-head">
          <span class="gg-t-course-name">${ggEscapeHTML(c.course)}</span>
          <span class="gg-t-course-pct">${c.now.toFixed(0)}%</span>
        </div>
        ${ggTrendSpark(c.run, c.meta.key)}
        <div class="gg-t-course-foot">
          <span>${c.list.length} ${c.list.length === 1 ? "punt" : "punten"} · laatste ${lastEntry.pct.toFixed(0)}%</span>
          ${ggTrendBadge(c.meta, false)}
        </div>
      </article>`;
    })
    .join("");

  body.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar">
        <h2>Trends</h2>
        <div class="gg-t-seg" role="group" aria-label="Vergelijk met">${windows}</div>
      </div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>Totaalgemiddelde</small><strong>${now.toFixed(1)}%</strong><span>${entries.length} punten</span></div>
        <div class="gg-t-kpi"><small>Verandering</small><strong class="gg-t-text-${meta.key}">${meta.icon} ${meta.text}</strong><span>${info ? `${meta.label} · laatste ${info.recent} punten` : "Te weinig punten"}</span></div>
        <div class="gg-t-kpi"><small>Stijgend / dalend</small><strong><span class="gg-t-text-up">▲ ${rising}</span> <span class="gg-t-text-down">▼ ${falling}</span></strong><span>vakken</span></div>
        <div class="gg-t-kpi"><small>Sterkste / zwakste vak</small><strong style="font-size:1rem">${ggEscapeHTML(best.course)}</strong><span>${best.now.toFixed(0)}% · zwakste: ${ggEscapeHTML(worst.course)} (${worst.now.toFixed(0)}%)</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Verloop totaal</h3>
        <p class="gg-t-sub">De lijn is je lopende gemiddelde, de bolletjes zijn je afzonderlijke punten. De stippellijn is 50%.</p>
        ${ggTrendChart(entries, running)}
      </section>
      <div class="gg-t-cols">
        <section class="gg-t-card"><h3>▲ Stijgers</h3>${list(risers, "Geen vakken die duidelijk stijgen.")}</section>
        <section class="gg-t-card"><h3>▼ Dalers</h3>${list(fallers, "Geen vakken die duidelijk dalen.")}</section>
      </div>
      <section>
        <h3 style="margin:4px 0 10px;font-size:.95rem">Per vak</h3>
        <div class="gg-t-grid-cards">${cards}</div>
      </section>
    </div>`;

  body.querySelectorAll(".gg-t-seg button").forEach((button) => {
    button.addEventListener("click", () => {
      ggTrendWindow = Number(button.dataset.win) || 5;
      ggRenderTrends(data);
    });
  });
}

let ggPeriodCmp = { a: null, b: null };

function ggPeriodStats(rows, period) {
  const byCourse = new Map();
  let n = 0;
  let d = 0;
  rows
    .filter((row) => row.period === period && Number.isFinite(row.actualNumerator) && row.actualDenominator > 0)
    .forEach((row) => {
      const entry = byCourse.get(row.course) || { n: 0, d: 0, count: 0 };
      entry.n += row.actualNumerator;
      entry.d += row.actualDenominator;
      entry.count += 1;
      byCourse.set(row.course, entry);
      n += row.actualNumerator;
      d += row.actualDenominator;
    });
  return { byCourse, total: d > 0 ? (n / d) * 100 : null };
}

function ggRenderPeriodCompare(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  const periods = Object.keys(data);
  if (periods.length < 2) {
    body.innerHTML = `<div class="gg-loading">Je hebt minstens twee periodes nodig om te vergelijken.</div>`;
    return;
  }
  if (!periods.includes(ggPeriodCmp.a)) ggPeriodCmp.a = periods[0];
  if (!periods.includes(ggPeriodCmp.b) || ggPeriodCmp.b === ggPeriodCmp.a) {
    ggPeriodCmp.b = periods.find((p) => p !== ggPeriodCmp.a);
  }
  const rows = ggPointRows(data);
  const A = ggPeriodStats(rows, ggPeriodCmp.a);
  const B = ggPeriodStats(rows, ggPeriodCmp.b);
  const courses = [...new Set([...A.byCourse.keys(), ...B.byCourse.keys()])].sort((x, y) => x.localeCompare(y, "nl"));
  const pct = (entry) => (entry ? (entry.n / entry.d) * 100 : null);
  const lines = courses
    .map((course) => {
      const a = pct(A.byCourse.get(course));
      const b = pct(B.byCourse.get(course));
      return { course, a, b, diff: a !== null && b !== null ? b - a : null };
    })
    .sort((x, y) => (y.diff ?? -Infinity) - (x.diff ?? -Infinity));
  const better = lines.filter((l) => l.diff !== null && l.diff >= 1).length;
  const worse = lines.filter((l) => l.diff !== null && l.diff <= -1).length;
  const totalDiff = A.total !== null && B.total !== null ? B.total - A.total : null;
  const fmt = (value) => (value === null ? "—" : `${value.toFixed(1)}%`);
  const diffCell = (diff) => {
    if (diff === null) return `<span class="gg-t-badge gg-t-flat">—</span>`;
    const key = diff >= 1 ? "up" : diff <= -1 ? "down" : "flat";
    const icon = key === "up" ? "▲" : key === "down" ? "▼" : "●";
    return `<span class="gg-t-badge gg-t-${key}">${icon} ${diff > 0 ? "+" : ""}${diff.toFixed(1)}%</span>`;
  };
  const bar = (value, cls) =>
    value === null
      ? ""
      : `<span class="gg-pc-bar ${cls}"><i style="width:${Math.min(Math.max(value, 0), 100).toFixed(0)}%"></i></span>`;
  const options = (selected) =>
    periods.map((p) => `<option value="${ggEscapeHTML(p)}"${p === selected ? " selected" : ""}>${ggEscapeHTML(p)}</option>`).join("");
  const tableRows = lines
    .map(
      (l) => `<tr>
        <th scope="row">${ggEscapeHTML(l.course)}</th>
        <td>${fmt(l.a)}${bar(l.a, "gg-pc-a")}</td>
        <td>${fmt(l.b)}${bar(l.b, "gg-pc-b")}</td>
        <td>${diffCell(l.diff)}</td>
      </tr>`
    )
    .join("");

  body.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar">
        <h2>Periodes vergelijken</h2>
        <div class="gg-pc-pick">
          <select class="gg-pc-select" data-side="a" aria-label="Eerste periode">${options(ggPeriodCmp.a)}</select>
          <span>met</span>
          <select class="gg-pc-select" data-side="b" aria-label="Tweede periode">${options(ggPeriodCmp.b)}</select>
          <button type="button" class="gg-export gg-pc-swap" title="Wissel de periodes">⇄</button>
        </div>
      </div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>${ggEscapeHTML(ggPeriodCmp.a)}</small><strong>${fmt(A.total)}</strong><span>${A.byCourse.size} vakken</span></div>
        <div class="gg-t-kpi"><small>${ggEscapeHTML(ggPeriodCmp.b)}</small><strong>${fmt(B.total)}</strong><span>${B.byCourse.size} vakken</span></div>
        <div class="gg-t-kpi"><small>Verandering totaal</small><strong class="gg-t-text-${totalDiff === null ? "flat" : totalDiff >= 1 ? "up" : totalDiff <= -1 ? "down" : "flat"}">${totalDiff === null ? "—" : `${totalDiff > 0 ? "+" : ""}${totalDiff.toFixed(1)}%`}</strong><span>van ${ggEscapeHTML(ggPeriodCmp.a)} naar ${ggEscapeHTML(ggPeriodCmp.b)}</span></div>
        <div class="gg-t-kpi"><small>Beter / slechter</small><strong><span class="gg-t-text-up">▲ ${better}</span> <span class="gg-t-text-down">▼ ${worse}</span></strong><span>vakken</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Per vak</h3>
        <p class="gg-t-sub">Verschil = ${ggEscapeHTML(ggPeriodCmp.b)} min ${ggEscapeHTML(ggPeriodCmp.a)}. Vanaf 1% telt als stijging of daling.</p>
        <table class="gg-table gg-pc-table">
          <thead><tr><th>Vak</th><th>${ggEscapeHTML(ggPeriodCmp.a)}</th><th>${ggEscapeHTML(ggPeriodCmp.b)}</th><th>Verschil</th></tr></thead>
          <tbody>${tableRows}</tbody>
        </table>
      </section>
    </div>`;

  body.querySelectorAll(".gg-pc-select").forEach((select) => {
    select.addEventListener("change", () => {
      ggPeriodCmp[select.dataset.side] = select.value;
      ggRenderPeriodCompare(data);
    });
  });
  body.querySelector(".gg-pc-swap")?.addEventListener("click", () => {
    [ggPeriodCmp.a, ggPeriodCmp.b] = [ggPeriodCmp.b, ggPeriodCmp.a];
    ggRenderPeriodCompare(data);
  });
}

const GG_MONTHS_NL = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

function ggParseDate(text) {
  const value = String(text || "").trim();
  let match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  match = value.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/);
  if (match) return new Date(Date.UTC(+match[3], +match[2] - 1, +match[1]));
  return null;
}

function ggMonday(date) {
  const day = (date.getUTCDay() + 6) % 7;
  return new Date(date.getTime() - day * 86400000);
}

function ggIsoWeek(monday) {
  const thursday = new Date(monday.getTime() + 3 * 86400000);
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  return Math.ceil(((thursday - yearStart) / 86400000 + 1) / 7);
}

function ggWeekRange(monday) {
  const sunday = new Date(monday.getTime() + 6 * 86400000);
  const part = (date) => `${date.getUTCDate()} ${GG_MONTHS_NL[date.getUTCMonth()]}`;
  return `${part(monday)} – ${part(sunday)} ${sunday.getUTCFullYear()}`;
}

function ggBuildWeeks(data) {
  const entries = [];
  let undated = 0;
  ggPointRows(data).forEach((row) => {
    if (!Number.isFinite(row.actualNumerator) || !(row.actualDenominator > 0)) return;
    const date = ggParseDate(row.date === "—" ? "" : row.date);
    if (!date) {
      undated += 1;
      return;
    }
    entries.push({
      course: row.course,
      name: row.name,
      date,
      n: row.actualNumerator,
      d: row.actualDenominator,
      pct: (row.actualNumerator / row.actualDenominator) * 100,
      score: row.actualScore,
    });
  });
  entries.sort((a, b) => a.date - b.date);

  const byWeek = new Map();
  entries.forEach((entry) => {
    const key = ggMonday(entry.date).getTime();
    if (!byWeek.has(key)) byWeek.set(key, []);
    byWeek.get(key).push(entry);
  });

  const total = { n: 0, d: 0 };
  const perCourse = new Map();
  const percent = (t) => (t && t.d > 0 ? (t.n / t.d) * 100 : null);
  const weeks = [...byWeek.keys()]
    .sort((a, b) => a - b)
    .map((key) => {
      const list = byWeek.get(key);
      const before = percent(total);
      const courseBefore = new Map([...perCourse].map(([course, t]) => [course, percent(t)]));
      list.forEach((entry) => {
        total.n += entry.n;
        total.d += entry.d;
        const t = perCourse.get(entry.course) || { n: 0, d: 0 };
        t.n += entry.n;
        t.d += entry.d;
        perCourse.set(entry.course, t);
      });
      const after = percent(total);
      const weekN = list.reduce((sum, e) => sum + e.n, 0);
      const weekD = list.reduce((sum, e) => sum + e.d, 0);
      const courses = [...new Set(list.map((e) => e.course))]
        .sort((a, b) => a.localeCompare(b, "nl"))
        .map((course) => {
          const now = percent(perCourse.get(course));
          const prev = courseBefore.get(course) ?? null;
          return { course, now, delta: prev === null ? null : now - prev };
        });
      return {
        monday: new Date(key),
        list,
        weekAvg: weekD > 0 ? (weekN / weekD) * 100 : null,
        after,
        delta: before === null ? null : after - before,
        courses,
      };
    });
  return { weeks, undated };
}

function ggRenderWeeks(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  const { weeks, undated } = ggBuildWeeks(data);
  if (!weeks.length) {
    body.innerHTML = `<div class="gg-loading">Nog geen punten met een datum om weken te tonen.</div>`;
    return;
  }
  const lastFinished = [...weeks].reverse().find((w) => w.monday.getTime() < ggMonday(new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()))).getTime());
  if (lastFinished) chrome.storage.local.set({ yalsify_week_seen: lastFinished.monday.getTime() });

  const badge = (delta) => {
    if (delta === null || delta === undefined) return `<span class="gg-t-badge gg-t-flat">eerste week</span>`;
    const key = delta >= 0.5 ? "up" : delta <= -0.5 ? "down" : "flat";
    const icon = key === "up" ? "▲" : key === "down" ? "▼" : "●";
    return `<span class="gg-t-badge gg-t-${key}">${icon} ${delta > 0 ? "+" : ""}${delta.toFixed(1)}%</span>`;
  };
  const withDelta = weeks.filter((w) => w.delta !== null);
  const best = [...withDelta].sort((a, b) => b.delta - a.delta)[0];
  const worst = [...withDelta].sort((a, b) => a.delta - b.delta)[0];
  let streak = 0;
  for (let i = weeks.length - 1; i > 0 && weeks[i].delta >= 0.5; i -= 1) streak += 1;
  const label = (w) => (w ? `Week ${ggIsoWeek(w.monday)}` : "—");

  const barW = 720;
  const barH = 130;
  const maxAbs = Math.max(1, ...withDelta.map((w) => Math.abs(w.delta)));
  const slot = barW / weeks.length;
  const mid = barH / 2;
  const bars = weeks
    .map((w, i) => {
      if (w.delta === null) return "";
      const h = (Math.abs(w.delta) / maxAbs) * (mid - 8);
      const up = w.delta >= 0;
      return `<rect x="${(i * slot + slot * 0.18).toFixed(1)}" y="${(up ? mid - h : mid).toFixed(1)}" width="${(slot * 0.64).toFixed(1)}" height="${Math.max(h, 1).toFixed(1)}" fill="${up ? "#2e9e5b" : "#d6414f"}"><title>${label(w)} · ${w.delta > 0 ? "+" : ""}${w.delta.toFixed(1)}%</title></rect>`;
    })
    .join("");
  const chart = `<svg class="gg-t-chart" viewBox="0 0 ${barW} ${barH}" role="img" aria-label="Verandering van je gemiddelde per week">
    <line class="gg-t-grid" x1="0" x2="${barW}" y1="${mid}" y2="${mid}"/>${bars}
  </svg>`;

  const cards = [...weeks]
    .reverse()
    .map((w) => {
      const rows = [...w.list]
        .sort((a, b) => a.date - b.date || a.course.localeCompare(b.course, "nl"))
        .map((entry) => {
          const cls = ggCC(entry.pct);
          return `<tr>
            <th scope="row">${ggEscapeHTML(entry.course)}</th>
            <td>${ggEscapeHTML(entry.name || "Evaluatie")}</td>
            <td><span class="gg-pcell ${cls}"><b>${ggEscapeHTML(entry.score)}</b><i>${Math.round(entry.pct)}%</i></span></td>
          </tr>`;
        })
        .join("");
      const changes = w.courses
        .map(
          (c) =>
            `<li><span>${ggEscapeHTML(c.course)}</span><span>${c.now.toFixed(1)}% ${c.delta === null ? '<span class="gg-t-badge gg-t-flat">nieuw</span>' : badge(c.delta)}</span></li>`
        )
        .join("");
      return `<article class="gg-t-card gg-week">
        <header class="gg-week-head">
          <div><h3>${label(w)}</h3><p class="gg-t-sub">${ggWeekRange(w.monday)}</p></div>
          <div class="gg-week-stats">
            <span><small>Punten</small><strong>${w.list.length}</strong></span>
            <span><small>Weekgemiddelde</small><strong>${w.weekAvg.toFixed(1)}%</strong></span>
            <span><small>Totaal</small><strong>${w.after.toFixed(1)}%</strong></span>
            ${badge(w.delta)}
          </div>
        </header>
        <table class="gg-pc-table"><tbody>${rows}</tbody></table>
        <ul class="gg-t-list gg-week-changes" aria-label="Verandering per vak">${changes}</ul>
      </article>`;
    })
    .join("");

  body.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar"><h2>Weekoverzicht</h2></div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>Weken met punten</small><strong>${weeks.length}</strong><span>${undated ? `${undated} punten zonder datum overgeslagen` : "alle punten met datum"}</span></div>
        <div class="gg-t-kpi"><small>Beste week</small><strong class="gg-t-text-up">${best ? `${label(best)} · +${best.delta.toFixed(1)}%` : "—"}</strong><span>${best ? ggWeekRange(best.monday) : ""}</span></div>
        <div class="gg-t-kpi"><small>Zwaarste week</small><strong class="gg-t-text-down">${worst ? `${label(worst)} · ${worst.delta.toFixed(1)}%` : "—"}</strong><span>${worst ? ggWeekRange(worst.monday) : ""}</span></div>
        <div class="gg-t-kpi"><small>Weken op rij gestegen</small><strong>${streak}</strong><span>tot en met de laatste week</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Verandering per week</h3>
        <p class="gg-t-sub">Hoeveel je totaalgemiddelde omhoog (groen) of omlaag (rood) ging door de punten van die week.</p>
        ${chart}
      </section>
      ${cards}
    </div>`;
}

let ggDockObs = null;
function ggDockModal() {
  const modal = document.getElementById(GG_MODAL_ID);
  if (!modal) return;
  const sidebar = document.querySelector(".sidebar-results");
  if (!sidebar) {
    modal.classList.remove("gg-docked");
    return;
  }
  const topNav =
    document.querySelector('header[class*="topbar"]') ||
    document.querySelector('[class*="topbar"]') ||
    document.querySelector("header");
  modal.style.setProperty("--gg-dock-left", `${Math.round(sidebar.getBoundingClientRect().right)}px`);
  modal.style.setProperty("--gg-dock-top", `${topNav ? Math.round(topNav.getBoundingClientRect().bottom) : 0}px`);
  modal.classList.add("gg-docked");
  if (!ggDockObs && typeof ResizeObserver === "function") {
    ggDockObs = new ResizeObserver(ggDockModal);
    ggDockObs.observe(sidebar);
  }
}
window.addEventListener("resize", () => {
  if (!document.getElementById(GG_MODAL_ID)?.hidden) ggDockModal();
});

const GG_TOUR_SEEN_KEY = "yalsifyTourSeen";
const GG_TOUR_STYLE_ID = "gg-tour-style";
const GG_TOUR_ID = "gg-tour";
const GG_ROSSI_HEAD = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#ff520e"/><path d="M216 24 L148 82 L204 126 Z" fill="#ff520e"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#ff520e"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#fff6ee"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#fff"/><circle cx="165" cy="124" r="3" fill="#fff"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`;

const GG_SKIN_KEY = "yalsifyRossiSkin";
const GG_SKINS = [
  { id: "santa", label: "Kerstmuts", need: 0 },
  { id: "shades", label: "Zonnebril", need: 3 },
  { id: "cap", label: "Studentenpet", need: 7 },
  { id: "crown", label: "Kroon", need: 30 },
];
const GG_ACC = {
  santa: `<path d="M82 86C90 46 138 20 190 38 176 50 170 68 174 86Z" fill="#d8262c"/><rect x="76" y="76" width="104" height="22" rx="11" fill="#fff" stroke="#e6d8cc" stroke-width="2"/><circle cx="192" cy="38" r="13" fill="#fff" stroke="#e6d8cc" stroke-width="2"/>`,
  shades: `<rect x="72" y="113" width="44" height="28" rx="12" fill="#2b2f36"/><rect x="140" y="113" width="44" height="28" rx="12" fill="#2b2f36"/><rect x="114" y="120" width="28" height="6" fill="#2b2f36"/><path d="M80 121H96M148 121H164" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>`,
  cap: `<path d="M92 66V88Q128 104 164 88V66Q128 78 92 66Z" fill="#3a3f48"/><path d="M128 20L218 52L128 84L38 52Z" fill="#2b2f36" stroke="#1d2026" stroke-width="2"/><path d="M128 52L206 56V92" fill="none" stroke="#f2b705" stroke-width="4" stroke-linecap="round"/><circle cx="206" cy="94" r="6" fill="#f2b705"/>`,
  easter: `<path d="M148 196Q148 180 186 180 224 180 224 196" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><ellipse cx="170" cy="200" rx="9" ry="12" fill="#ffd23f" stroke="#e6b800" stroke-width="1.5"/><ellipse cx="188" cy="198" rx="9" ry="12" fill="#6ec1e4" stroke="#4aa3c9" stroke-width="1.5"/><ellipse cx="205" cy="200" rx="9" ry="12" fill="#f58fb5" stroke="#d96d97" stroke-width="1.5"/><path d="M152 206H222L214 242H160Z" fill="#c98a4b" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/><path d="M156 218H218M159 230H215" stroke="#8a5a2b" stroke-width="2.5" opacity=".6"/>`,
  pumpkin: `<ellipse cx="128" cy="62" rx="40" ry="25" fill="#ff9f1c" stroke="#b45f06" stroke-width="3"/><path d="M112 40Q104 62 112 85M144 40Q152 62 144 85" fill="none" stroke="#b45f06" stroke-width="3"/><path d="M125 38Q123 22 136 15" fill="none" stroke="#4b7a2b" stroke-width="8" stroke-linecap="round"/>`,
  heart: `<path d="M128 92C86 62 100 26 128 48 156 26 170 62 128 92Z" fill="#e0245e" stroke="#b01846" stroke-width="3" stroke-linejoin="round"/><path d="M108 46Q101 52 103 60" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`,
  mitre: `<path d="M86 88L98 34Q128 4 158 34L170 88Z" fill="#c8202f" stroke="#8f1620" stroke-width="3" stroke-linejoin="round"/><rect x="82" y="78" width="92" height="13" rx="6" fill="#f2b705" stroke="#c98f00" stroke-width="2"/><path d="M128 24V58M112 40H144" stroke="#f2b705" stroke-width="6" stroke-linecap="round"/>`,
  party: `<path d="M128 6L94 90H162Z" fill="#7c4dff" stroke="#5a32c8" stroke-width="3" stroke-linejoin="round"/><circle cx="122" cy="48" r="4" fill="#ffd23f"/><circle cx="136" cy="64" r="4" fill="#f58fb5"/><circle cx="116" cy="76" r="4" fill="#6ec1e4"/><circle cx="128" cy="8" r="9" fill="#ffd23f" stroke="#e6b800" stroke-width="2"/>`,
  crown: `<path d="M84 94L88 48L108 70L128 40L148 70L168 48L172 94Z" fill="#f2b705" stroke="#c98f00" stroke-width="3" stroke-linejoin="round"/><circle cx="88" cy="48" r="5" fill="#d8262c"/><circle cx="128" cy="40" r="5" fill="#d8262c"/><circle cx="168" cy="48" r="5" fill="#d8262c"/>`,
};
let ggRossiSkin = "auto";
let ggRossiBest = 0;
let ggRossiBirthday = "";
function ggIsBirthday(date = new Date()) {
  const match = /^\d{4}-(\d{2})-(\d{2})$/.exec(ggRossiBirthday);
  return !!match && Number(match[1]) === date.getMonth() + 1 && Number(match[2]) === date.getDate();
}
function ggSeasonSkin(date = new Date()) {
  const md = (date.getMonth() + 1) * 100 + date.getDate();
  if ((md >= 1212 && md <= 1221) || (md >= 115 && md <= 130) || (md >= 601 && md <= 625)) return "cap";
  if (md >= 1201 || md <= 106) return "santa";
  if (md >= 626 && md <= 831) return "shades";
  return "";
}
function ggEasterDate(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}
function ggFestiveSkin(date = new Date()) {
  const md = (date.getMonth() + 1) * 100 + date.getDate();
  if (md >= 1204 && md <= 1226) return "santa";
  if (md >= 1115 && md <= 1203) return "mitre";
  if (md >= 1024 && md <= 1101) return "pumpkin";
  if (md >= 210 && md <= 214) return "heart";
  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const easter = ggEasterDate(date.getFullYear());
  const diff = Math.round((today - easter) / 86400000);
  if (diff >= -7 && diff <= 1) return "easter";
  return "";
}
function ggRossiAccId() {
  if (ggRossiSkin === "none") return "";
  if (ggIsBirthday()) return "party";
  const festive = ggFestiveSkin();
  if (festive) return festive;
  const skin = GG_SKINS.find((item) => item.id === ggRossiSkin);
  if (skin && ggRossiBest >= skin.need) return skin.id;
  return ggSeasonSkin();
}
function ggRossiAcc() {
  return GG_ACC[ggRossiAccId()] || "";
}
function ggRossiSvg() {
  return GG_ROSSI_HEAD + ggRossiAcc() + "</svg>";
}
try {
  chrome.storage.local.get({ [GG_SKIN_KEY]: "auto", yalsifyStreak: null, yalsifyBirthday: "" }, (stored) => {
    void chrome.runtime.lastError;
    ggRossiBirthday = stored.yalsifyBirthday || "";
    ggRossiSkin = stored[GG_SKIN_KEY] || "auto";
    ggRossiBest = Number(stored.yalsifyStreak?.best) || 0;
    ggRefreshRossi();
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !(changes[GG_SKIN_KEY] || changes.yalsifyStreak || changes.yalsifyBirthday)) return;
    if (changes.yalsifyBirthday) ggRossiBirthday = changes.yalsifyBirthday.newValue || "";
    if (changes[GG_SKIN_KEY]) ggRossiSkin = changes[GG_SKIN_KEY].newValue || "auto";
    if (changes.yalsifyStreak) ggRossiBest = Number(changes.yalsifyStreak.newValue?.best) || 0;
    ggRefreshRossi();
  });
} catch (error) {}

function ggRefreshRossi() {
  document.querySelectorAll(".gg-tour-fox, .gg-rossi").forEach((el) => {
    el.innerHTML = ggRossiSvg();
  });
}
const GG_TOUR_STEPS = [
  { target: null, title: "Hey, ik ben Rossi", text: "Ik loop met je langs alle knoppen bovenaan. Eerst de tabbladen, daarna de knoppen rechtsboven." },
  { tab: "Overzicht", title: "Overzicht", text: "Je gemiddelde, je beste en zwakste vak en een kaart per vak met al je toetsen." },
  { tab: "Trends", title: "Trends", text: "Welke vakken stijgen of dalen, en hoe je gemiddelde over de tijd loopt." },
  { tab: "Periodes", title: "Periodes", text: "Zet twee periodes naast elkaar om ze te vergelijken." },
  { tab: "Weken", title: "Weken", text: "Wat er per week veranderd is. Bij een nieuwe week krijgt het extensie-icoon één keer een badge met het weeknummer." },
  { tab: "Kalender", title: "Kalender", text: "Je toetsen per dag in een maandkalender, met drukke weken. Het gaat om toetsen waarvoor je al punten hebt." },
  { tab: "Wat als", title: "Wat als", text: "Probeer uit wat een volgend punt met je gemiddelde doet, of bereken welk punt je nodig hebt voor een doel." },
  { tab: "Vergelijken", title: "Vergelijken", text: "Vergelijk je gemiddelde met dat van klasgenoten en beheer je klasgroepen. Je moet daarvoor ingelogd zijn bij de chat." },
  { tab: "Rapport", title: "Rapport", text: "Maakt een puntenrapport dat je als pdf kunt downloaden." },
  { target: ".gg-discord-header", title: "Discord", text: "Naar de Yalsify-server voor vragen en meldingen." },
  { target: ".gg-yals-home", title: "YALS", text: "Opent de YALS-website." },
  { target: "#gg-settings-trigger", title: "Punteninstellingen", text: "Kleuren, drempels voor voldoende en goed, en welke onderdelen je ziet." },
  { target: "#gg-ads-trigger", title: "Extensies van dezelfde maker", text: "Andere extensies en projecten van dezelfde maker. De links gaan naar de Chrome Web Store." },
  { target: "#gg-tour-trigger", title: "Rondleiding", text: "Start deze rondleiding opnieuw." },
  { target: "#gg-help-trigger", title: "Uitleg", text: "Uitleg bij alle onderdelen van Yalsify." },
  { target: "#gg-yals-sync", title: "Sync with YALS", text: "Stuurt je punten door naar je YALS-account. De knop werkt pas als je punten geladen zijn." },
  { target: "#gg-back", title: "Sluiten", text: "Sluit het puntenoverzicht en brengt je terug naar Smartschool." },
  { target: null, title: "Dat was het", text: "Succes met je punten." },
];
let ggTourState = null;

function ggEnsureTourStyle() {
  if (document.getElementById(GG_TOUR_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = GG_TOUR_STYLE_ID;
  style.textContent = `
    #${GG_TOUR_ID} { position:fixed;inset:0;z-index:2147483000;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #${GG_TOUR_ID} .gg-tour-spot { position:fixed;border-radius:8px;box-shadow:0 0 0 9999px rgba(24,32,45,.55);transition:all .2s ease;pointer-events:none; }
    #${GG_TOUR_ID} .gg-tour-card { position:fixed;width:min(340px,calc(100vw - 24px));padding:14px 16px 12px;border:1px solid #d6d8da;border-radius:8px;background:#fff;color:#27323c;box-shadow:0 6px 24px rgba(0,0,0,.25); }
    #${GG_TOUR_ID} .gg-tour-top { display:flex;align-items:center;gap:10px;margin-bottom:6px; }
    #${GG_TOUR_ID} .gg-tour-fox { flex:none;width:44px;height:44px; }
    #${GG_TOUR_ID} .gg-tour-fox svg { width:100%;height:100%; }
    #${GG_TOUR_ID} .gg-tour-title { font-size:15px;font-weight:700; }
    #${GG_TOUR_ID} .gg-tour-name { color:#707982;font-size:11px; }
    #${GG_TOUR_ID} .gg-tour-text { margin:0 0 12px;color:#4a5560; }
    #${GG_TOUR_ID} .gg-tour-foot { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    #${GG_TOUR_ID} .gg-tour-count { color:#707982;font-size:12px;white-space:nowrap; }
    #${GG_TOUR_ID} .gg-tour-btns { display:flex;gap:6px; }
    #${GG_TOUR_ID} button { height:32px;padding:0 12px;border:1px solid #cfd4d9;border-radius:6px;background:#fff;color:#27323c;font:inherit;font-size:13px;font-weight:600;cursor:pointer; }
    #${GG_TOUR_ID} button.gg-tour-next { border-color:#ff520e;background:#ff520e;color:#fff; }
    #${GG_TOUR_ID} button.gg-tour-skip { border-color:transparent;background:none;color:#707982; }
    #${GG_TOUR_ID} button:focus-visible { outline:2px solid #245eaa;outline-offset:2px; }
    .gg-tour-btn { height:34px;padding:0 12px;flex-shrink:0;border:1px solid #d1d5da;border-radius:5px;background:#fff;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gg-tour-btn:hover,.gg-tour-btn:focus-visible { border-color:#315fbd;background:#f3f6fc;color:#315fbd;outline:none; }
    body.gg-smpp #${GG_MODAL_ID} .gg-tour-btn { background:var(--color-base01,#fff);border-color:var(--color-base02,#d1d5da);color:var(--color-text,#526174); }
    @media (prefers-reduced-motion:reduce) { #${GG_TOUR_ID} .gg-tour-spot { transition:none; } }
  `;
  document.head.appendChild(style);
}

function ggTourSelectTab(name) {
  const tab = [...document.querySelectorAll(`#${GG_MODAL_ID} #gg-tabs .gg-tab`)].find(
    (item) => item.textContent.trim() === name
  );
  if (tab && !tab.classList.contains("gg-active")) tab.click();
}

function ggEndTour() {
  if (ggTourState?.initialTab) ggTourSelectTab(ggTourState.initialTab);
  document.getElementById(GG_TOUR_ID)?.remove();
  document.removeEventListener("keydown", ggTourKeydown, true);
  window.removeEventListener("resize", ggTourReposition);
  ggTourState = null;
}

function ggTourKeydown(event) {
  if (!ggTourState) return;
  if (event.key === "Escape") {
    event.stopPropagation();
    ggEndTour();
  } else if (event.key === "ArrowRight" || event.key === "Enter") {
    event.preventDefault();
    event.stopPropagation();
    ggTourGo(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    event.stopPropagation();
    ggTourGo(-1);
  }
}

function ggTourGo(delta) {
  if (!ggTourState) return;
  const next = ggTourState.index + delta;
  if (next < 0) return;
  if (next >= GG_TOUR_STEPS.length) {
    ggEndTour();
    return;
  }
  ggTourState.index = next;
  ggTourRender();
}

function ggTourReposition() {
  if (ggTourState) ggTourRender();
}

function ggTourRender() {
  const root = document.getElementById(GG_TOUR_ID);
  const modal = document.getElementById(GG_MODAL_ID);
  if (!root || !modal || modal.hidden) {
    ggEndTour();
    return;
  }
  const step = GG_TOUR_STEPS[ggTourState.index];
  const last = ggTourState.index === GG_TOUR_STEPS.length - 1;
  let target = null;
  if (step.tab) {
    target =
      [...modal.querySelectorAll("#gg-tabs .gg-tab")].find((tab) => tab.textContent.trim() === step.tab) || null;
  } else if (step.target) target = modal.querySelector(step.target);
  if (step.tab && target) ggTourSelectTab(step.tab);
  target?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  let rect = target?.getBoundingClientRect();
  if (!rect || rect.width < 2 || rect.height < 2 || target.closest("[hidden]")) {
    target = null;
    rect = null;
  }
  const spot = root.querySelector(".gg-tour-spot");
  const card = root.querySelector(".gg-tour-card");
  card.querySelector(".gg-tour-title").textContent = step.title;
  card.querySelector(".gg-tour-text").textContent = step.text;
  card.querySelector(".gg-tour-count").textContent = `${ggTourState.index + 1} / ${GG_TOUR_STEPS.length}`;
  card.querySelector(".gg-tour-prev").hidden = ggTourState.index === 0;
  card.querySelector(".gg-tour-skip").hidden = last;
  card.querySelector(".gg-tour-next").textContent = last ? "Sluiten" : ggTourState.index === 0 ? "Ok" : "Volgende";

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (rect) {
    const pad = 6;
    const top = Math.max(0, rect.top - pad);
    const left = Math.max(0, rect.left - pad);
    const height = Math.min(vh - top, rect.height + pad * 2);
    Object.assign(spot.style, {
      top: top + "px",
      left: left + "px",
      width: Math.min(vw - left, rect.width + pad * 2) + "px",
      height: Math.min(height, vh * 0.7) + "px",
    });
  } else {
    Object.assign(spot.style, { top: "50%", left: "50%", width: "0px", height: "0px" });
  }
  const cardRect = card.getBoundingClientRect();
  let top;
  let left;
  if (rect) {
    const spotBottom = parseFloat(spot.style.top) + parseFloat(spot.style.height);
    const below = spotBottom + 12;
    top = below + cardRect.height <= vh - 8 ? below : Math.max(8, parseFloat(spot.style.top) - cardRect.height - 12);
    if (top < 8 || top + cardRect.height > vh - 8) top = Math.max(8, vh - cardRect.height - 16);
    left = Math.min(Math.max(8, rect.left + rect.width / 2 - cardRect.width / 2), vw - cardRect.width - 8);
  } else {
    top = Math.max(8, (vh - cardRect.height) / 2);
    left = Math.max(8, (vw - cardRect.width) / 2);
  }
  card.style.top = Math.round(top) + "px";
  card.style.left = Math.round(left) + "px";
  card.querySelector(".gg-tour-next").focus({ preventScroll: true });
}

function ggStartTour() {
  const modal = document.getElementById(GG_MODAL_ID);
  if (!modal || modal.hidden) return;
  ggEndTour();
  ggEnsureTourStyle();
  const settings = modal.querySelector("#gg-settings-popover");
  if (settings && !settings.hidden) modal.querySelector("#gg-settings-close")?.click();
  modal.querySelector("#gg-help-return")?.click();
  modal.querySelector("#gg-ads-return")?.click();

  const root = document.createElement("div");
  root.id = GG_TOUR_ID;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Rondleiding door Rossi");
  root.innerHTML = `
    <div class="gg-tour-spot"></div>
    <div class="gg-tour-card">
      <div class="gg-tour-top"><div class="gg-tour-fox">${ggRossiSvg()}</div><div class="gg-tour-title"></div></div>
      <p class="gg-tour-text"></p>
      <div class="gg-tour-foot">
        <span class="gg-tour-count"></span>
        <div class="gg-tour-btns">
          <button class="gg-tour-skip" type="button">Overslaan</button>
          <button class="gg-tour-prev" type="button">Vorige</button>
          <button class="gg-tour-next" type="button">Start</button>
        </div>
      </div>
    </div>`;
  root.querySelector(".gg-tour-skip").addEventListener("click", ggEndTour);
  root.querySelector(".gg-tour-prev").addEventListener("click", () => ggTourGo(-1));
  root.querySelector(".gg-tour-next").addEventListener("click", () => ggTourGo(1));
  document.body.appendChild(root);
  ggTourState = {
    index: 0,
    initialTab: modal.querySelector("#gg-tabs .gg-tab.gg-active")?.textContent.trim() || "",
  };
  document.addEventListener("keydown", ggTourKeydown, true);
  window.addEventListener("resize", ggTourReposition);
  ggTourRender();
}

function ggMaybeStartTour() {
  chrome.storage.local.get({ [GG_TOUR_SEEN_KEY]: false }, (stored) => {
    void chrome.runtime.lastError;
    if (stored[GG_TOUR_SEEN_KEY]) return;
    chrome.storage.local.set({ [GG_TOUR_SEEN_KEY]: true });
    setTimeout(ggStartTour, 900);
  });
}

function ggOpen() {
  ggEnsureTourStyle();
  if (!document.getElementById(GG_STYLE_ID)) ggInjectStyle();
  if (!document.getElementById(GG_MODAL_ID)) {
    ggBuildModal();
    ggApplyGridSettings();
  }
  ggEnableSmartschoolPlusTheme();
  const modal = document.getElementById(GG_MODAL_ID);
  if (!modal) return;
  const heading = modal.querySelector(".gg-title");
  if (heading) heading.textContent = "Puntenoverzicht";
  clearTimeout(ggCloseTimer);
  modal.hidden = false;
  modal.inert = false;
  modal.setAttribute("aria-hidden", "false");
  modal.classList.remove("gg-out");
  document.body.classList.add("gg-open");
  modal.classList.add("gg-vis");
  ggDockModal();
  const openButton = document.getElementById(GG_BTN_ID);
  openButton?.classList.add("gg-btn-active");
  openButton?.setAttribute("aria-current", "page");
  openButton?.setAttribute("data-selected", "true");
  openButton?.closest("li,[class*=\"optionWrapper\"]")?.setAttribute("data-selected", "true");
  ggLoad();
  ggMaybeStartTour();
}

function ggClose() {
  const modal = document.getElementById(GG_MODAL_ID);
  if (!modal || modal.hidden) return;
  clearTimeout(ggCloseTimer);
  modal.inert = true;
  modal.setAttribute("aria-hidden", "true");
  modal.classList.add("gg-out");
  document.getElementById(GG_BTN_ID)?.classList.remove("gg-btn-active");
  document.getElementById(GG_BTN_ID)?.removeAttribute("aria-current");
  document.getElementById(GG_BTN_ID)?.setAttribute("data-selected", "false");
  document.getElementById(GG_BTN_ID)?.closest("li,[class*=\"optionWrapper\"]")?.setAttribute("data-selected", "false");
  ggCloseTimer = setTimeout(() => {
    modal.classList.remove("gg-vis", "gg-out");
    modal.hidden = true;
    document.body.classList.remove("gg-open");
    ggCloseTimer = null;
  }, 180);
}

let ggCache = null;

function ggLoad() {
  if (ggCache) {
    ggRender(ggCache, "Overzicht");
    return;
  }
  fetch("/results/api/v1/evaluations?itemsOnPage=500", { credentials: "include" })
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((raw) => {
      ggCache = ggProcess(raw);
      ggRender(ggCache, "Overzicht");
    })
    .catch((err) => {
      const body = document.getElementById("gg-body");
      if (body)
        body.innerHTML = `<div class="gg-loading" style="color:#dc2626">
        Kon resultaten niet laden.<br>
        <small style="color:#aaa;font-weight:400">Ben je ingelogd op Smartschool?</small>
      </div>`;
    });
}

function ggFindSmartschoolAverage(evaluation, maxPoints) {
  const keyPattern = /(avg|average|gemiddeld|mean)/i;
  const seen = new Set();
  const visit = (node, depth) => {
    if (!node || typeof node !== "object" || depth > 4 || seen.has(node)) return null;
    seen.add(node);
    for (const [key, value] of Object.entries(node)) {
      if (keyPattern.test(key) && !/(my|own|student|leerling)/i.test(key)) {
        if (typeof value === "string") {
          const m = value.trim().match(/^([\d.,]+)\s*\/\s*([\d.,]+)$/);
          if (m) return { n: parseFloat(m[1].replace(",", ".")), d: parseFloat(m[2].replace(",", ".")) };
          const pct = value.trim().match(/^([\d.,]+)\s*%$/);
          if (pct && maxPoints > 0) return { n: (parseFloat(pct[1].replace(",", ".")) / 100) * maxPoints, d: maxPoints };
          const num = parseFloat(value.replace(",", "."));
          if (Number.isFinite(num) && maxPoints > 0 && num <= maxPoints) return { n: num, d: maxPoints };
        } else if (typeof value === "number" && Number.isFinite(value) && maxPoints > 0 && value >= 0 && value <= maxPoints) {
          return { n: value, d: maxPoints };
        } else if (value && typeof value === "object") {
          const inner = visit(value, depth + 1);
          if (inner) return inner;
        }
      } else if (value && typeof value === "object") {
        const inner = visit(value, depth + 1);
        if (inner) return inner;
      }
    }
    return null;
  };
  return visit(evaluation, 0);
}

function ggProcess(raw) {
  const data = {};
  for (const r of raw) {
    if (r.type !== "normal") continue;
    const period = r.period?.name || "Onbekend";
    if (!data[period]) data[period] = {};
    for (const c of r.courses || []) {
      if (!data[period][c.name]) data[period][c.name] = [];
      const descMatch = String(r.graphic?.description || "").match(/^([\d,.]+)\/([\d,.]+)$/);
      const maxPoints = descMatch ? parseFloat(descMatch[2].replace(",", ".")) : 0;
      data[period][c.name].push({
        date: r.date || "",
        name: r.name || "",
        desc: r.graphic?.description || "",
        classAvg: ggFindSmartschoolAverage(r, maxPoints),
      });
    }
  }
  for (const p of Object.values(data))
    for (const arr of Object.values(p)) arr.sort((a, b) => a.date.localeCompare(b.date));
  return data;
}

function ggPct(n, d) {
  return (Math.round((n / d) * 1000) / 10).toFixed(1) + "%";
}
function ggEscapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]
  );
}

function ggPointRows(data, selectedPeriod = null) {
  const rows = [];
  Object.entries(data).forEach(([period, courses]) => {
    if (selectedPeriod && period !== selectedPeriod) return;
    Object.entries(courses).forEach(([course, results]) => {
      results.forEach((result) => {
        const match = result.desc.match(/^([\d,.]+)\/([\d,.]+)$/);
        const rawNumerator = match ? parseFloat(match[1].replace(",", ".")) : null;
        const denominator = match ? parseFloat(match[2].replace(",", ".")) : null;
        const numerator = match ? ggPreviewNumerator(rawNumerator, denominator) : null;
        const percent = match && denominator > 0 ? (numerator / denominator) * 100 : null;
        rows.push({
          period,
          course,
          name: result.name || "Evaluatie",
          date: result.date || "—",
          score: match ? `${numerator}/${denominator}` : result.desc || "—",
          percent,
          actualScore: match ? `${rawNumerator}/${denominator}` : result.desc || "—",
          actualNumerator: match ? rawNumerator : null,
          actualDenominator: match ? denominator : null,
          actualPercent: match && denominator > 0 ? (rawNumerator / denominator) * 100 : null,
        });
      });
    });
  });
  return rows;
}

function ggCourseOptionsHTML(rows) {
  return [...new Set(rows.filter((row) => row.actualPercent !== null).map((row) => row.course))]
    .sort((a, b) => a.localeCompare(b, "nl"))
    .map((course) => `<option value="${ggEscapeHTML(course)}">${ggEscapeHTML(course)}</option>`)
    .join("");
}

function ggWhatIfHTML(rows) {
  const courseOptions = ggCourseOptionsHTML(rows);
  return `
    <section class="gg-points-panel" aria-label="Wat als">
      <h2 class="gg-points-heading">Wat als</h2>
      <p class="gg-points-description">Bereken wat je nodig hebt voor je doel, of probeer een mogelijk cijfer uit. Dit verandert geen officiële cijfers.</p>
      <div class="gg-tool-grid">
      <section class="gg-goal-calculator" aria-label="Doelgemiddelde berekenen">
        <strong>Wat heb je nodig voor je doel?</strong>
        <p class="gg-calc-help">Schat je benodigde cijfer voor de volgende evaluatie. De berekening gaat uit van gelijke weging per evaluatie.</p>
        <label class="gg-calc-field">Vak<select class="gg-goal-course" aria-label="Vak voor doelberekening">${courseOptions}</select></label>
        <label class="gg-calc-field">Doelgemiddelde (%)<input class="gg-goal-target" type="number" min="0" max="100" step="1" value="70" aria-label="Doelgemiddelde in procent"></label>
        <output class="gg-goal-result" aria-live="polite">Kies een vak en doelpercentage.</output>
      </section>
      <section class="gg-average-simulator" aria-label="Gemiddelde simuleren">
        <strong>Een cijfer proberen</strong>
        <p class="gg-calc-help">Bekijk wat een mogelijk resultaat met het gemiddelde van dit vak doet.</p>
        <label class="gg-calc-field">Vak<select class="gg-average-course" aria-label="Vak voor gemiddelde simulatie">${courseOptions}</select></label>
        <label class="gg-calc-field">Mogelijk cijfer (%)<input class="gg-average-grade" type="number" min="0" max="100" step="0.1" value="70" aria-label="Mogelijk cijfer in procent"></label>
        <label class="gg-calc-field">Maximumscore<input class="gg-average-weight" type="number" min="0.1" step="0.1" value="1" aria-label="Maximumscore van de evaluatie"></label>
        <output class="gg-average-result" aria-live="polite">Kies een vak om het verwachte gemiddelde te zien.</output>
      </section>
      </div>
    </section>`;
}

function ggCompareHTML() {
  return `
    <section class="gg-points-panel" aria-label="Vergelijken met klasgenoten">
      <h2 class="gg-points-heading">Vergelijken met klasgenoten</h2>
      <p class="gg-points-description">Maak een link van je gemiddelden en laat je klasgenoot die plakken (en omgekeerd) om jullie per vak te vergelijken.</p>
      <section class="gg-compare" aria-label="Vergelijken met een klasgenoot">
        <strong>Vergelijk met een klasgenoot</strong>
        <p class="gg-compare-hint">Er wordt alleen je gemiddelde per vak gedeeld, niet je afzonderlijke punten. De code bevat alles; er wordt niets naar een server gestuurd.</p>
        <div class="gg-compare-row">
          <input class="gg-compare-name" type="text" maxlength="30" placeholder="Jouw naam (optioneel)" aria-label="Jouw naam voor de vergelijking">
          <button class="gg-export gg-compare-make" type="button">Maak mijn link</button>
        </div>
        <div class="gg-compare-row gg-compare-share" hidden>
          <input class="gg-compare-link" type="text" readonly aria-label="Jouw vergelijkingslink">
          <button class="gg-export gg-compare-copy" type="button">Kopieer</button>
        </div>
        <div class="gg-compare-row">
          <input class="gg-compare-input" type="text" placeholder="Plak hier de link of code van je klasgenoot" aria-label="Link of code van je klasgenoot">
          <button class="gg-export gg-compare-run" type="button">Vergelijk</button>
        </div>
        <div class="gg-compare-result" aria-live="polite"></div>
      </section>
      <section class="gg-compare gg-group" aria-label="Klasgroep">
        <strong>Klasgroep</strong>
        <p class="gg-compare-hint">Een eigenaar maakt een klasgroep en deelt de join-link. Wie die link hier plakt, wordt lid. Leden zien elkaars gemiddelde per vak (geen afzonderlijke punten). Je moet ingelogd zijn bij de Yalsify-chat.</p>
        <div class="gg-compare-row gg-group-login">
          <span class="gg-group-login-text" aria-live="polite">Inlogstatus controleren…</span>
          <button class="gg-export gg-group-login-btn" type="button" hidden>Inloggen bij chat</button>
        </div>
        <div class="gg-compare-row">
          <input class="gg-group-me" type="text" maxlength="30" placeholder="Jouw naam in de klasgroep" aria-label="Jouw naam in de klasgroep">
        </div>
        <div class="gg-compare-row">
          <input class="gg-group-name" type="text" maxlength="40" placeholder="Naam van een nieuwe klasgroep (bv. 6A)" aria-label="Naam van de nieuwe klasgroep">
          <button class="gg-export gg-group-make" type="button">Maak klasgroep</button>
        </div>
        <div class="gg-compare-row">
          <input class="gg-group-code" type="text" placeholder="Plak hier een join-link om een klasgroep te joinen" aria-label="Join-link van een klasgroep">
          <button class="gg-export gg-group-join" type="button">Join</button>
        </div>
        <div class="gg-compare-row gg-group-pick" hidden>
          <select class="gg-group-select" aria-label="Kies een klasgroep"></select>
        </div>
        <div class="gg-group-manage" hidden>
          <div class="gg-compare-row gg-group-owner" hidden>
            <input class="gg-group-link" type="text" readonly aria-label="Join-link van de klasgroep">
            <button class="gg-export gg-group-copy" type="button">Kopieer link</button>
            <button class="gg-export gg-group-renew" type="button">Nieuwe link</button>
            <button class="gg-export gg-group-delete" type="button">Verwijder klasgroep</button>
          </div>
          <div class="gg-compare-row gg-group-member-actions" hidden>
            <button class="gg-export gg-group-leave" type="button">Verlaat klasgroep</button>
          </div>
          <div class="gg-group-members"></div>
        </div>
        <div class="gg-group-result" aria-live="polite"></div>
      </section>
    </section>`;
}

const GG_REPORT_NAME_KEY = "gg_report_name";
const GG_REPORT_W = 1240;
const GG_REPORT_H = 1754;
const GG_REPORT_FONT = '"Inter", "Segoe UI", system-ui, -apple-system, Arial, sans-serif';

function ggReportModel(rows, period) {
  const used = rows.filter((row) => !period || row.period === period);
  const courses = new Map();
  const periods = new Map();
  let totalN = 0;
  let totalD = 0;
  used.forEach((row) => {
    totalN += row.n;
    totalD += row.d;
    if (!courses.has(row.course)) courses.set(row.course, { name: row.course, n: 0, d: 0, tests: [] });
    const course = courses.get(row.course);
    course.n += row.n;
    course.d += row.d;
    course.tests.push(row);
    if (!periods.has(row.period)) periods.set(row.period, { name: row.period, n: 0, d: 0 });
    const p = periods.get(row.period);
    p.n += row.n;
    p.d += row.d;
  });
  const list = [...courses.values()]
    .map((course) => {
      course.tests.sort((a, b) => String(a.date).localeCompare(String(b.date)));
      course.pct = (course.n / course.d) * 100;
      const tests = course.tests;
      course.trend = 0;
      if (tests.length >= 4) {
        const half = Math.floor(tests.length / 2);
        const pct = (part) => (part.reduce((s, t) => s + t.n, 0) / part.reduce((s, t) => s + t.d, 0)) * 100;
        const delta = pct(tests.slice(-half)) - pct(tests.slice(0, tests.length - half));
        course.trend = delta > 3 ? 1 : delta < -3 ? -1 : 0;
      }
      return course;
    })
    .sort((a, b) => a.name.localeCompare(b.name, "nl"));
  return {
    courses: list,
    periods: [...periods.values()].map((p) => ({ ...p, pct: (p.n / p.d) * 100 })),
    pct: totalD > 0 ? (totalN / totalD) * 100 : null,
    tests: used.length,
    period,
  };
}

function ggReportFmtPct(value) {
  return value == null ? "—" : `${value.toFixed(1).replace(".", ",")}%`;
}
function ggReportFmtNum(value) {
  return String(Math.round(value * 10) / 10).replace(".", ",");
}
function ggReportFmtDate(value) {
  const m = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : value || "";
}
function ggReportColor(pct) {
  return pct >= 60 ? "#1c7a4a" : pct >= 50 ? "#b7791f" : "#c0392b";
}
function ggReportLabel(pct) {
  return pct >= 60 ? "Goed" : pct >= 50 ? "Voldoende" : "Risico";
}

function ggReportRender(model, studentName) {
  const pages = [];
  const M = 110;
  const CW = GG_REPORT_W - M * 2;
  const INK = "#1b1b1b";
  const GREY = "#5f5f5f";
  const RED = "#a3281f";
  const SERIF = 'Georgia, "Times New Roman", serif';
  const today = new Date().toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" });
  let canvas;
  let ctx;
  let y;

  const fit = (value, maxWidth) => {
    let out = String(value);
    if (ctx.measureText(out).width <= maxWidth) return out;
    while (out.length > 1 && ctx.measureText(out + "…").width > maxWidth) out = out.slice(0, -1);
    return out + "…";
  };
  const text = (value, x, baseline, size, weight, color, align = "left", maxWidth, family = GG_REPORT_FONT) => {
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(maxWidth ? fit(value, maxWidth) : value, x, baseline);
  };
  const rule = (top, width = 1.5, color = INK, x1 = M, x2 = M + CW) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, top);
    ctx.lineTo(x2, top);
    ctx.stroke();
  };
  const pctColor = (pct) => (pct < 50 ? RED : INK);
  const newPage = () => {
    canvas = document.createElement("canvas");
    canvas.width = GG_REPORT_W;
    canvas.height = GG_REPORT_H;
    ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, GG_REPORT_W, GG_REPORT_H);
    ctx.save();
    ctx.translate(GG_REPORT_W / 2, GG_REPORT_H / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(40, 40, 40, 0.055)";
    ctx.font = `700 58px ${GG_REPORT_FONT}`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = "10px";
    const stepX = 400;
    const stepY = 230;
    for (let row = -9; row <= 9; row++) {
      for (let col = -6; col <= 6; col++) {
        ctx.fillText("YALSIFY", col * stepX + (row % 2 ? stepX / 2 : 0), row * stepY);
      }
    }
    ctx.restore();
    ctx.textBaseline = "alphabetic";
    pages.push(canvas);
    y = M;
  };
  const ensure = (height) => {
    if (y + height > GG_REPORT_H - 150) {
      newPage();
      return true;
    }
    return false;
  };

  newPage();
  text("Yalsify", M, y + 20, 24, 600, INK);
  text(today, M + CW, y + 20, 21, 400, GREY, "right");
  y += 50;
  rule(y, 1.5);
  y += 84;

  text("Rapport", M, y, 60, 700, INK, "left", CW, SERIF);
  y += 44;
  text("Overzicht van de behaalde resultaten", M, y, 24, 400, GREY, "left", CW, SERIF);
  y += 66;

  const facts = [];
  if (studentName) facts.push(["Naam", studentName]);
  facts.push(["Periode", model.period || "Alle periodes"]);
  facts.push(["Datum", today]);
  facts.forEach(([key, value]) => {
    text(key, M, y, 21, 400, GREY);
    text(value, M + 150, y, 21, 600, INK, "left", CW - 150);
    y += 36;
  });
  y += 40;

  const tableHead = (labels, columns) => {
    rule(y, 1.5);
    labels.forEach((label, i) => text(label, columns[i].x, y + 34, 19, 600, GREY, columns[i].align));
    rule(y + 52, 1);
    y += 52;
  };
  const cols = [
    { x: M, align: "left" },
    { x: M + 620, align: "right" },
    { x: M + 830, align: "right" },
    { x: M + CW, align: "right" },
  ];

  const section = (title) => {
    ensure(150);
    text(title, M, y + 4, 30, 700, INK, "left", CW, SERIF);
    y += 36;
  };

  section("Resultaten per vak");
  tableHead(["Vak", "Toetsen", "Punten", "Percentage"], cols);
  if (!model.courses.length) {
    text("Er zijn nog geen punten gevonden.", M, y + 40, 22, 400, GREY);
    y += 70;
  }
  model.courses.forEach((course) => {
    if (ensure(60)) tableHead(["Vak", "Toetsen", "Punten", "Percentage"], cols);
    text(course.name, cols[0].x, y + 38, 23, 400, INK, "left", 560);
    text(String(course.tests.length), cols[1].x, y + 38, 22, 400, INK, "right");
    text(`${ggReportFmtNum(course.n)} / ${ggReportFmtNum(course.d)}`, cols[2].x, y + 38, 22, 400, INK, "right");
    text(ggReportFmtPct(course.pct), cols[3].x, y + 38, 22, 600, pctColor(course.pct), "right");
    rule(y + 58, 0.75, "#cfcfcf");
    y += 58;
  });
  if (model.courses.length) {
    ensure(70);
    rule(y, 1.5);
    text("Totaal", cols[0].x, y + 42, 23, 700, INK);
    text(String(model.tests), cols[1].x, y + 42, 22, 700, INK, "right");
    const sumN = model.courses.reduce((s, c) => s + c.n, 0);
    const sumD = model.courses.reduce((s, c) => s + c.d, 0);
    text(`${ggReportFmtNum(sumN)} / ${ggReportFmtNum(sumD)}`, cols[2].x, y + 42, 22, 700, INK, "right");
    text(ggReportFmtPct(model.pct), cols[3].x, y + 42, 22, 700, pctColor(model.pct), "right");
    rule(y + 62, 1.5);
    y += 62;
  }
  y += 64;

  if (!model.period && model.periods.length > 1) {
    section("Resultaten per periode");
    tableHead(["Periode", "", "Punten", "Percentage"], cols);
    model.periods.forEach((p) => {
      ensure(60);
      text(p.name, cols[0].x, y + 38, 23, 400, INK, "left", 560);
      text(`${ggReportFmtNum(p.n)} / ${ggReportFmtNum(p.d)}`, cols[2].x, y + 38, 22, 400, INK, "right");
      text(ggReportFmtPct(p.pct), cols[3].x, y + 38, 22, 600, pctColor(p.pct), "right");
      rule(y + 58, 0.75, "#cfcfcf");
      y += 58;
    });
    rule(y, 1.5);
    y += 60;
  }

  if (model.courses.length) {
    newPage();
    text("Overzicht van de toetsen", M, y + 10, 36, 700, INK, "left", CW, SERIF);
    y += 40;
    rule(y, 1.5);
    y += 54;
    model.courses.forEach((course) => {
      ensure(140);
      text(course.name, M, y, 25, 700, INK, "left", CW - 220, SERIF);
      text(ggReportFmtPct(course.pct), M + CW, y, 22, 600, pctColor(course.pct), "right");
      y += 14;
      rule(y, 1, INK);
      course.tests.forEach((test) => {
        if (ensure(52)) {
          text(`${course.name} (vervolg)`, M, y, 22, 600, GREY, "left", CW, SERIF);
          y += 14;
          rule(y, 1, INK);
        }
        const pct = (test.n / test.d) * 100;
        text(ggReportFmtDate(test.date), M, y + 34, 20, 400, GREY);
        text(test.name, M + 170, y + 34, 21, 400, INK, "left", 560);
        text(`${ggReportFmtNum(test.n)} / ${ggReportFmtNum(test.d)}`, M + 930, y + 34, 21, 400, INK, "right");
        text(ggReportFmtPct(pct), M + CW, y + 34, 21, 400, pctColor(pct), "right");
        rule(y + 48, 0.5, "#dcdcdc");
        y += 48;
      });
      y += 46;
    });
  }

  ensure(70);
  text("Dit overzicht is gemaakt met Yalsify op basis van de resultaten in Smartschool en is geen officieel schoolrapport.", M, y + 6, 18, 400, GREY, "left", CW, SERIF);

  pages.forEach((page, index) => {
    ctx = page.getContext("2d");
    rule(GG_REPORT_H - 104, 1, "#bdbdbd");
    text(`Yalsify  ·  ${today}`, M, GG_REPORT_H - 66, 18, 400, GREY);
    text(`${index + 1} / ${pages.length}`, M + CW, GG_REPORT_H - 66, 18, 400, GREY, "right");
  });
  return pages;
}

function ggReportPdfBlob(canvases) {
  const encoder = new TextEncoder();
  const parts = [];
  const offsets = [];
  let length = 0;
  const push = (data) => {
    const bytes = typeof data === "string" ? encoder.encode(data) : data;
    parts.push(bytes);
    length += bytes.length;
  };
  const begin = (id) => {
    offsets[id] = length;
    push(`${id} 0 obj\n`);
  };
  const jpegs = canvases.map((canvas) => {
    const binary = atob(canvas.toDataURL("image/jpeg", 0.92).split(",")[1]);
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  });
  const W = 595.28;
  const H = 841.89;
  push("%PDF-1.4\n");
  begin(1);
  push("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  begin(2);
  push(`<< /Type /Pages /Count ${canvases.length} /Kids [${canvases.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>\nendobj\n`);
  canvases.forEach((canvas, i) => {
    const page = 3 + i * 3;
    const content = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
    begin(page);
    push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${page + 2} 0 R >> >> /Contents ${page + 1} 0 R >>\nendobj\n`);
    begin(page + 1);
    push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`);
    begin(page + 2);
    push(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegs[i].length} >>\nstream\n`);
    push(jpegs[i]);
    push("\nendstream\nendobj\n");
  });
  const count = 3 + canvases.length * 3;
  const xref = length;
  push(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let id = 1; id < count; id += 1) push(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
  push(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}

function ggRenderReport(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  if (!document.getElementById("gg-report-style")) {
    const style = document.createElement("style");
    style.id = "gg-report-style";
    style.textContent = `
      .gg-rep-bar { display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin-bottom:10px; }
      .gg-rep-field { display:flex;flex-direction:column;gap:4px;flex:1 1 180px;min-width:150px;max-width:260px; }
      .gg-rep-field span { font-size:.72rem;font-weight:600;opacity:.75; }
      .gg-rep-field input,.gg-rep-field select { height:34px;padding:0 10px;border:1px solid #d5dbe5;border-radius:6px;background:#fff;color:#263449;font:inherit;font-size:.82rem; }
      .gg-rep-actions { display:flex;gap:8px;flex-wrap:wrap;margin-left:auto; }
      .gg-rep-btn { height:34px;padding:0 14px;border:1px solid #d5dbe5;border-radius:6px;background:#fff;color:#263449;font:inherit;font-size:.82rem;font-weight:600;cursor:pointer; }
      .gg-rep-btn:hover { background:#f3f5f9; }
      .gg-rep-btn.primary { background:#315fbd;border-color:#315fbd;color:#fff; }
      .gg-rep-btn.primary:hover { filter:brightness(1.08); }
      .gg-rep-btn:disabled { opacity:.5;cursor:default; }
      .gg-rep-status { min-height:18px;margin:2px 0 12px;font-size:.78rem;opacity:.8; }
      .gg-rep-pages { display:flex;flex-direction:column;gap:16px;align-items:center;padding-bottom:20px; }
      .gg-rep-pages canvas { width:100%;max-width:720px;height:auto;background:#fff;border:1px solid rgba(0,0,0,.12);border-radius:4px;box-shadow:0 2px 10px rgba(0,0,0,.12); }
      body.gg-smpp #${GG_MODAL_ID} .gg-rep-field input,body.gg-smpp #${GG_MODAL_ID} .gg-rep-field select,body.gg-smpp #${GG_MODAL_ID} .gg-rep-btn { background:var(--color-base01,#fff);border-color:var(--color-base02,#d5dbe5);color:var(--color-text,#263449); }
      body.gg-smpp #${GG_MODAL_ID} .gg-rep-btn.primary { background:var(--color-accent,#315fbd);border-color:var(--color-accent,#315fbd);color:#fff; }
    `;
    document.head.appendChild(style);
  }
  const rows = ggPointRows(data)
    .filter((row) => Number.isFinite(row.actualNumerator) && row.actualDenominator > 0)
    .map((row) => ({ n: row.actualNumerator, d: row.actualDenominator, period: row.period, course: row.course, name: row.name, date: row.date === "—" ? "" : row.date }));
  const periods = [...new Set(rows.map((row) => row.period))];
  body.innerHTML = `
    <div class="gg-rep-bar">
      <label class="gg-rep-field"><span>Naam op het rapport</span><input id="gg-rep-name" type="text" maxlength="40" placeholder="Optioneel"></label>
      <label class="gg-rep-field"><span>Periode</span><select id="gg-rep-period"><option value="">Alle periodes</option>${periods
        .map((p) => `<option value="${ggEscapeHTML(p)}">${ggEscapeHTML(p)}</option>`)
        .join("")}</select></label>
      <div class="gg-rep-actions"><button type="button" class="gg-rep-btn" id="gg-rep-share"${rows.length ? "" : " disabled"}>Delen</button><button type="button" class="gg-rep-btn" id="gg-rep-print"${rows.length ? "" : " disabled"}>Printen</button><button type="button" class="gg-rep-btn primary" id="gg-rep-pdf"${rows.length ? "" : " disabled"}>Downloaden als PDF</button></div>
    </div>
    <div class="gg-rep-status" id="gg-rep-status" role="status"></div>
    <div class="gg-rep-pages" id="gg-rep-pages"></div>`;
  const nameInput = body.querySelector("#gg-rep-name");
  const periodSelect = body.querySelector("#gg-rep-period");
  const status = body.querySelector("#gg-rep-status");
  const pagesEl = body.querySelector("#gg-rep-pages");
  let pages = [];
  const draw = () => {
    const model = ggReportModel(rows, periodSelect.value);
    pages = ggReportRender(model, nameInput.value.trim());
    pagesEl.replaceChildren(...pages);
    status.textContent = rows.length
      ? `${model.tests} toetsen in ${model.courses.length} vakken · ${pages.length} ${pages.length === 1 ? "pagina" : "pagina's"}`
      : "Geen punten gevonden.";
  };
  chrome.storage.local.get({ [GG_REPORT_NAME_KEY]: "" }, (stored) => {
    if (!nameInput.isConnected) return;
    nameInput.value = stored[GG_REPORT_NAME_KEY] || "";
    draw();
  });
  nameInput.addEventListener("input", () => {
    chrome.storage.local.set({ [GG_REPORT_NAME_KEY]: nameInput.value.trim().slice(0, 40) });
    draw();
  });
  periodSelect.addEventListener("change", draw);
  const fileName = () => `Yalsify-rapport-${new Date().toISOString().slice(0, 10)}.pdf`;
  const download = (blob) => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName();
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  };
  body.querySelector("#gg-rep-pdf").addEventListener("click", () => {
    if (!pages.length) return;
    try {
      download(ggReportPdfBlob(pages));
      status.textContent = "Pdf gedownload.";
    } catch (error) {
      status.textContent = "De pdf kon niet gemaakt worden.";
    }
  });
  body.querySelector("#gg-rep-share").addEventListener("click", async () => {
    if (!pages.length) return;
    try {
      const blob = ggReportPdfBlob(pages);
      const file = new File([blob], fileName(), { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Mijn puntenrapport (Yalsify)" });
        status.textContent = "Rapport gedeeld.";
      } else {
        download(blob);
        status.textContent = "Delen wordt in deze browser niet ondersteund. De pdf is gedownload, je kunt hem zelf doorsturen.";
      }
    } catch (error) {
      status.textContent = error && error.name === "AbortError" ? "Delen geannuleerd." : "Delen is niet gelukt. Probeer de pdf te downloaden.";
    }
  });
  body.querySelector("#gg-rep-print").addEventListener("click", async () => {
    if (!pages.length) return;
    try {
      const frame = document.createElement("iframe");
      frame.setAttribute("aria-hidden", "true");
      frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
      document.body.appendChild(frame);
      const doc = frame.contentDocument;
      doc.open();
      doc.write(
        `<!doctype html><html><head><meta charset="utf-8"><title>Yalsify-rapport</title><style>@page{size:A4;margin:0}html,body{margin:0;background:#fff}img{display:block;width:210mm;height:296.5mm;page-break-after:always}img:last-child{page-break-after:auto}</style></head><body>${pages
          .map((page) => `<img src="${page.toDataURL("image/jpeg", 0.92)}" alt="">`)
          .join("")}</body></html>`
      );
      doc.close();
      await Promise.all([...doc.images].map((image) => (image.decode ? image.decode().catch(() => null) : null)));
      frame.contentWindow.focus();
      frame.contentWindow.print();
      status.textContent = "Printvenster geopend.";
      setTimeout(() => frame.remove(), 60000);
    } catch (error) {
      status.textContent = "Printen is niet gelukt. Download de pdf en print die.";
    }
  });
}

const GG_CAL_MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const GG_CAL_SHORT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
const GG_CAL_DAY = 86400000;

function ggCalKey(date) {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}
function ggCalShort(date) {
  return `${date.getUTCDate()} ${GG_CAL_SHORT[date.getUTCMonth()]}`;
}

function ggCalBusy(tests) {
  const week = [];
  const dates = [...new Set(tests.map((t) => t.time))].sort((a, b) => a - b);
  dates.forEach((start) => {
    const inside = tests.filter((t) => t.time >= start && t.time < start + 7 * GG_CAL_DAY);
    if (inside.length >= 3) week.push({ start, end: start + 6 * GG_CAL_DAY, tests: inside });
  });
  week.sort((a, b) => b.tests.length - a.tests.length || a.start - b.start);
  const chosen = [];
  week.forEach((candidate) => {
    if (chosen.length < 5 && !chosen.some((c) => candidate.start <= c.end && candidate.end >= c.start)) chosen.push(candidate);
  });
  chosen.sort((a, b) => b.start - a.start);

  const byCourse = new Map();
  tests.forEach((t) => {
    if (!byCourse.has(t.course)) byCourse.set(t.course, []);
    byCourse.get(t.course).push(t);
  });
  const courses = [];
  byCourse.forEach((list, course) => {
    let best = null;
    list.forEach((t) => {
      const inside = list.filter((x) => x.time >= t.time && x.time < t.time + 14 * GG_CAL_DAY);
      if (inside.length >= 3 && (!best || inside.length > best.count)) {
        best = { course, count: inside.length, start: t.time, end: Math.max(...inside.map((x) => x.time)) };
      }
    });
    if (best) courses.push(best);
  });
  courses.sort((a, b) => b.count - a.count || b.start - a.start);
  return { weeks: chosen, courses: courses.slice(0, 6) };
}

function ggRenderCalendar(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  if (!document.getElementById("gg-cal-style")) {
    const style = document.createElement("style");
    style.id = "gg-cal-style";
    style.textContent = `
      .gg-cal-bar { display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap; }
      .gg-cal-bar strong { min-width:150px;font-size:1rem;text-transform:capitalize; }
      .gg-cal-nav { width:34px;height:34px;border:1px solid #d5dbe5;border-radius:6px;background:#fff;color:#263449;font:inherit;font-size:1rem;cursor:pointer; }
      .gg-cal-nav:disabled { opacity:.4;cursor:default; }
      .gg-cal-note { margin-left:auto;color:#66717d;font-size:.78rem; }
      .gg-cal-grid { display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px; }
      .gg-cal-head { padding:4px 2px;color:#66717d;font-size:.7rem;font-weight:700;text-align:center;text-transform:uppercase; }
      .gg-cal-day { display:flex;flex-direction:column;gap:2px;min-height:78px;padding:5px 6px;border:1px solid #dfe3e8;border-radius:5px;background:#fff;color:#263449;font:inherit;text-align:left;cursor:default;overflow:hidden; }
      .gg-cal-day[data-n]:not([data-n="0"]) { cursor:pointer; }
      .gg-cal-day.out { opacity:.4; }
      .gg-cal-day .n { font-size:.72rem;font-weight:700;color:#66717d; }
      .gg-cal-day .c { overflow:hidden;font-size:.68rem;line-height:1.25;text-overflow:ellipsis;white-space:nowrap; }
      .gg-cal-day[data-n="1"] { background:#eef3fb;border-color:#c7d4ea; }
      .gg-cal-day[data-n="2"] { background:#dbe6f7;border-color:#a9bfe2; }
      .gg-cal-day[data-n="3"],.gg-cal-day[data-n="4"],.gg-cal-day[data-n="5"] { background:#f9dcd0;border-color:#e3a58c; }
      .gg-cal-day.sel { outline:2px solid #315fbd;outline-offset:-1px; }
      .gg-cal-day.today .n { color:#315fbd; }
      .gg-cal-legend { display:flex;flex-wrap:wrap;gap:12px;margin:10px 0 0;color:#66717d;font-size:.74rem; }
      .gg-cal-legend i { display:inline-block;width:11px;height:11px;margin-right:5px;border:1px solid #b9c3d3;border-radius:3px;vertical-align:-1px; }
      .gg-cal-panel { margin-top:16px;padding:14px 16px;border:1px solid #dfe3e8;border-radius:6px;background:#fff; }
      .gg-cal-panel h3 { margin:0 0 8px;font-size:.92rem; }
      .gg-cal-panel ul { margin:0;padding:0;list-style:none; }
      .gg-cal-panel li { display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:7px 0;border-top:1px solid #edf0f3;font-size:.84rem; }
      .gg-cal-panel li:first-child { border-top:0; }
      .gg-cal-panel small { color:#66717d;font-size:.76rem; }
      .gg-cal-empty { color:#66717d;font-size:.84rem; }
      body.gg-smpp #${GG_MODAL_ID} .gg-cal-nav,body.gg-smpp #${GG_MODAL_ID} .gg-cal-day,body.gg-smpp #${GG_MODAL_ID} .gg-cal-panel { background:var(--color-base01,#fff);border-color:var(--color-base02,#dfe3e8);color:var(--color-text,#263449); }
      body.gg-smpp #${GG_MODAL_ID} .gg-cal-day.sel { outline-color:var(--color-accent,#315fbd); }
      @media(max-width:640px){ .gg-cal-day { min-height:54px;padding:3px; } .gg-cal-day .c { display:none; } }
    `;
    document.head.appendChild(style);
  }
  const all = ggPointRows(data);
  const tests = [];
  let undated = 0;
  all.forEach((row) => {
    const date = ggParseDate(row.date);
    if (!date) {
      undated += 1;
      return;
    }
    tests.push({ ...row, time: date.getTime(), key: ggCalKey(date) });
  });
  if (!tests.length) {
    body.innerHTML = `<div class="gg-loading">Nog geen punten met een datum om een kalender te tonen.</div>`;
    return;
  }
  const byDay = new Map();
  tests.forEach((t) => {
    if (!byDay.has(t.key)) byDay.set(t.key, []);
    byDay.get(t.key).push(t);
  });
  const times = tests.map((t) => t.time);
  const first = new Date(Math.min(...times));
  const last = new Date(Math.max(...times));
  const firstMonth = first.getUTCFullYear() * 12 + first.getUTCMonth();
  const lastMonth = last.getUTCFullYear() * 12 + last.getUTCMonth();
  let month = lastMonth;
  let selected = "";
  const todayKey = ggCalKey(new Date());
  const busy = ggCalBusy(tests);

  body.innerHTML = `
    <div class="gg-cal-bar">
      <button type="button" class="gg-cal-nav" id="gg-cal-prev" aria-label="Vorige maand">‹</button>
      <strong id="gg-cal-title" aria-live="polite"></strong>
      <button type="button" class="gg-cal-nav" id="gg-cal-next" aria-label="Volgende maand">›</button>
      <span class="gg-cal-note">${tests.length} toetsen met een datum${undated ? ` · ${undated} zonder datum` : ""}</span>
    </div>
    <div class="gg-cal-grid" id="gg-cal-grid"></div>
    <div class="gg-cal-legend"><span><i style="background:#eef3fb"></i>1 toets</span><span><i style="background:#dbe6f7"></i>2 toetsen</span><span><i style="background:#f9dcd0"></i>3 of meer</span></div>
    <div class="gg-cal-panel" id="gg-cal-detail"><h3>Kies een dag</h3><p class="gg-cal-empty">Klik op een gekleurde dag om de toetsen van die dag te zien.</p></div>
    <div class="gg-cal-panel">
      <h3>Drukke weken</h3>
      ${
        busy.weeks.length
          ? `<ul>${busy.weeks
              .map((w) => {
                const per = new Map();
                w.tests.forEach((t) => per.set(t.course, (per.get(t.course) || 0) + 1));
                const parts = [...per.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => `${ggEscapeHTML(c)} ${n}`);
                return `<li><span><strong>${ggCalShort(new Date(w.start))} – ${ggCalShort(new Date(w.end))}</strong>: ${w.tests.length} toetsen</span><small>${parts.join(" · ")}</small></li>`;
              })
              .join("")}</ul>`
          : `<p class="gg-cal-empty">Geen week met 3 of meer toetsen.</p>`
      }
    </div>
    <div class="gg-cal-panel">
      <h3>Vakken met veel toetsen kort na elkaar</h3>
      ${
        busy.courses.length
          ? `<ul>${busy.courses
              .map((c) => `<li><span><strong>${ggEscapeHTML(c.course)}</strong>: ${c.count} toetsen in ${Math.round((c.end - c.start) / GG_CAL_DAY) + 1} ${Math.round((c.end - c.start) / GG_CAL_DAY) + 1 === 1 ? "dag" : "dagen"}</span><small>${ggCalShort(new Date(c.start))} – ${ggCalShort(new Date(c.end))}</small></li>`)
              .join("")}</ul>`
          : `<p class="gg-cal-empty">Geen vak met 3 of meer toetsen binnen 14 dagen.</p>`
      }
    </div>
    <p class="gg-cal-empty" style="margin-top:12px">Dit zijn de toetsen waarvoor je al punten hebt, op de datum die Smartschool erbij zet. Toetsen die nog moeten komen staan hier niet.</p>`;

  const grid = body.querySelector("#gg-cal-grid");
  const title = body.querySelector("#gg-cal-title");
  const prev = body.querySelector("#gg-cal-prev");
  const next = body.querySelector("#gg-cal-next");
  const detail = body.querySelector("#gg-cal-detail");

  const showDay = (key) => {
    selected = key;
    const list = byDay.get(key) || [];
    const [y, m, d] = key.split("-").map(Number);
    detail.innerHTML = `<h3>${d} ${GG_CAL_MONTHS[m - 1]} ${y}</h3><ul>${list
      .map((t) => {
        const pct = t.actualPercent === null ? "" : ` · ${Math.round(t.actualPercent)}%`;
        return `<li><span><strong>${ggEscapeHTML(t.course)}</strong> · ${ggEscapeHTML(t.name)}</span><small>${ggEscapeHTML(t.actualScore)}${pct}</small></li>`;
      })
      .join("")}</ul>`;
    grid.querySelectorAll(".gg-cal-day").forEach((cell) => cell.classList.toggle("sel", cell.dataset.date === key));
  };

  const draw = () => {
    const year = Math.floor(month / 12);
    const m = month % 12;
    title.textContent = `${GG_CAL_MONTHS[m]} ${year}`;
    prev.disabled = month <= firstMonth;
    next.disabled = month >= lastMonth;
    const startDate = new Date(Date.UTC(year, m, 1));
    const offset = (startDate.getUTCDay() + 6) % 7;
    const gridStart = startDate.getTime() - offset * GG_CAL_DAY;
    const cells = ["ma", "di", "wo", "do", "vr", "za", "zo"].map((n) => `<div class="gg-cal-head">${n}</div>`);
    const daysInMonth = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
    const total = Math.ceil((offset + daysInMonth) / 7) * 7;
    for (let i = 0; i < total; i += 1) {
      const date = new Date(gridStart + i * GG_CAL_DAY);
      const key = ggCalKey(date);
      const list = byDay.get(key) || [];
      const inMonth = date.getUTCMonth() === m;
      const names = [...new Set(list.map((t) => t.course))];
      const chips = names.slice(0, 2).map((c) => `<span class="c">${ggEscapeHTML(c)}</span>`).join("") + (names.length > 2 ? `<span class="c">+${names.length - 2} meer</span>` : "");
      cells.push(
        `<button type="button" class="gg-cal-day${inMonth ? "" : " out"}${key === todayKey ? " today" : ""}${key === selected ? " sel" : ""}" data-date="${key}" data-n="${Math.min(list.length, 5)}"${list.length ? "" : " tabindex=\"-1\""} aria-label="${date.getUTCDate()} ${GG_CAL_MONTHS[date.getUTCMonth()]}: ${list.length} ${list.length === 1 ? "toets" : "toetsen"}"><span class="n">${date.getUTCDate()}</span>${chips}</button>`
      );
    }
    grid.innerHTML = cells.join("");
  };
  grid.addEventListener("click", (event) => {
    const cell = event.target.closest(".gg-cal-day");
    if (cell && byDay.has(cell.dataset.date)) showDay(cell.dataset.date);
  });
  prev.addEventListener("click", () => {
    month = Math.max(firstMonth, month - 1);
    draw();
  });
  next.addEventListener("click", () => {
    month = Math.min(lastMonth, month + 1);
    draw();
  });
  draw();
  const lastKey = ggCalKey(last);
  showDay(lastKey);
  grid.querySelectorAll(".gg-cal-day").forEach((cell) => cell.classList.toggle("sel", cell.dataset.date === lastKey));
}

function ggRenderTool(data, kind) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  const rows = ggPointRows(data);
  body.innerHTML = kind === "whatif" ? ggWhatIfHTML(rows) : ggCompareHTML();
  ggWirePointsTable(body, rows);
}

let ggOverviewPeriod = null;

function ggMountPeriodPicker(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  const periods = Object.keys(data);
  if (!periods.length) return;
  const current = ggOverviewPeriod && data[ggOverviewPeriod] ? ggOverviewPeriod : null;

  const wrap = document.createElement("div");
  wrap.className = "gg-period-picker";
  const menu = document.createElement("div");
  menu.className = "gg-tab-menu";
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "gg-tab gg-period-btn";
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.appendChild(document.createTextNode(current ? `Periode: ${current}` : "Periode: alle"));
  const list = document.createElement("ul");
  list.className = "gg-tab-list";
  list.setAttribute("role", "listbox");
  list.hidden = true;

  const closeList = () => {
    list.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    document.removeEventListener("click", outside, true);
    document.removeEventListener("keydown", onKey, true);
  };
  const outside = (event) => {
    if (!menu.contains(event.target)) closeList();
  };
  const onKey = (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeList();
      trigger.focus();
    }
  };
  [null, ...periods].forEach((p) => {
    const item = document.createElement("li");
    const option = document.createElement("button");
    option.type = "button";
    option.textContent = p || "Alle periodes";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", p === current ? "true" : "false");
    option.addEventListener("click", () => {
      closeList();
      ggOverviewPeriod = p;
      ggRenderTab("Overzicht", data);
    });
    item.appendChild(option);
    list.appendChild(item);
  });
  trigger.addEventListener("click", () => {
    if (!list.hidden) return closeList();
    list.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    document.addEventListener("click", outside, true);
    document.addEventListener("keydown", onKey, true);
  });
  menu.append(trigger, list);
  wrap.appendChild(menu);
  body.prepend(wrap);
}

function ggPeriodPercent(data, period) {
  let n = 0;
  let d = 0;
  ggPointRows(data, period).forEach((row) => {
    if (Number.isFinite(row.actualNumerator) && row.actualDenominator > 0) {
      n += row.actualNumerator;
      d += row.actualDenominator;
    }
  });
  return d > 0 ? (n / d) * 100 : null;
}

function ggRossiTabNote(name, data) {
  const fmt = (value) => `${value.toFixed(1)}%`;
  try {
    if (name === "Trends") {
      const entries = ggTrendEntries(data);
      const info = ggTrendDelta(entries, 5);
      if (!info) return { text: "Ik heb nog te weinig punten om een trend te zien." };
      if (info.delta >= 1) return { text: `Je gemiddelde stijgt: ${info.delta.toFixed(1)}% erbij door je laatste ${info.recent} punten.`, happy: true };
      if (info.delta <= -1) return { text: `Je gemiddelde zakt: ${Math.abs(info.delta).toFixed(1)}% eraf door je laatste ${info.recent} punten. Kijk hieronder welk vak dat is.` };
      return { text: "Je gemiddelde blijft stabiel de laatste tijd." };
    }
    if (name === "Periodes") {
      const periods = Object.keys(data);
      if (periods.length < 2) return { text: "Ik heb minstens twee periodes nodig om te vergelijken." };
      const [a, b] = periods.slice(-2);
      const pa = ggPeriodPercent(data, a);
      const pb = ggPeriodPercent(data, b);
      if (pa === null || pb === null) return { text: "Een van de periodes heeft nog geen punten." };
      const diff = pb - pa;
      if (Math.abs(diff) < 0.5) return { text: `${b} (${fmt(pb)}) ligt even hoog als ${a} (${fmt(pa)}).` };
      return { text: `${b} (${fmt(pb)}) ligt ${Math.abs(diff).toFixed(1)}% ${diff > 0 ? "hoger" : "lager"} dan ${a} (${fmt(pa)}).`, happy: diff > 0 };
    }
    if (name === "Weken") {
      const { weeks } = ggBuildWeeks(data);
      if (!weeks.length) return { text: "Zodra er punten met een datum zijn, vertel ik hier wat er per week veranderde." };
      const last = weeks[weeks.length - 1];
      const count = last.list.length;
      const change = last.delta === null ? "" : last.delta >= 0.5 ? ` Je gemiddelde ging ${last.delta.toFixed(1)}% omhoog.` : last.delta <= -0.5 ? ` Je gemiddelde ging ${Math.abs(last.delta).toFixed(1)}% omlaag.` : " Je gemiddelde bleef gelijk.";
      return { text: `De laatste week met punten had ${count} ${count === 1 ? "punt" : "punten"}.${change}`, happy: last.delta !== null && last.delta >= 0.5 };
    }
    if (name === "Kalender") {
      const { weeks } = ggBuildWeeks(data);
      if (!weeks.length) return { text: "Zodra er punten met een datum zijn, zoek ik de drukste week voor je." };
      const busiest = weeks.reduce((best, week) => (week.list.length > best.list.length ? week : best), weeks[0]);
      const day = busiest.monday.toLocaleDateString("nl-BE", { day: "numeric", month: "long", timeZone: "UTC" });
      return { text: `Je drukste week begon op ${day}, met ${busiest.list.length} ${busiest.list.length === 1 ? "toets" : "toetsen"}.` };
    }
    if (name === "Wat als") return { text: "Vul een punt in en ik reken uit wat er met je gemiddelde gebeurt. Smartschool zelf verandert niet." };
    if (name === "Vergelijken") return { text: "Je deelt alleen je gemiddelde per vak, nooit je losse punten. Voor klasgroepen moet je ingelogd zijn bij de chat." };
    if (name === "Rapport") return { text: "Kies wat er in je rapport moet. Ik maak er een nette pdf van." };
  } catch (error) {
    void error;
  }
  return null;
}

function ggAddRossiNote(name, data) {
  const body = document.getElementById("gg-body");
  if (!body) return;
  body.querySelector(".gg-rossi-note")?.remove();
  const note = ggRossiTabNote(name, data);
  if (!note) return;
  const strip = document.createElement("div");
  strip.className = "gg-rossi-note";
  const fox = document.createElement("div");
  fox.className = "gg-rossi" + (note.happy ? " happy" : "");
  fox.title = "Rossi";
  fox.setAttribute("aria-hidden", "true");
  fox.innerHTML = ggRossiSvg();
  const text = document.createElement("span");
  text.textContent = note.text;
  strip.append(fox, text);
  body.prepend(strip);
}

function ggRenderTab(name, data) {
  ggRenderTabContent(name, data);
  if (name !== "Overzicht" && ["Trends", "Periodes", "Weken", "Kalender", "Wat als", "Vergelijken", "Rapport"].includes(name)) {
    ggAddRossiNote(name, data);
  }
}

function ggRenderTabContent(name, data) {
  if (name === "Overzicht") {
    if (ggOverviewPeriod && data[ggOverviewPeriod]) ggRenderPeriod(data[ggOverviewPeriod], ggOverviewPeriod);
    else ggRenderOverview(data);
    ggMountPeriodPicker(data);
  }
  else if (name === "Trends") ggRenderTrends(data);
  else if (name === "Periodes") ggRenderPeriodCompare(data);
  else if (name === "Weken") ggRenderWeeks(data);
  else if (name === "Kalender") ggRenderCalendar(data);
  else if (name === "Wat als") ggRenderTool(data, "whatif");
  else if (name === "Vergelijken") ggRenderTool(data, "compare");
  else if (name === "Rapport") ggRenderReport(data);
  else {
    ggOverviewPeriod = name;
    ggRenderTab("Overzicht", data);
  }
}

function ggPointsTableHTML(rows, title) {
  const courses = [
    ...new Set(rows.filter((row) => row.actualPercent !== null).map((row) => row.course)),
  ].sort((a, b) => a.localeCompare(b, "nl"));
  const courseOptions = courses
    .map((course) => `<option value="${ggEscapeHTML(course)}">${ggEscapeHTML(course)}</option>`)
    .join("");
  const byCourse = new Map();
  rows.forEach((row) => {
    if (!byCourse.has(row.course)) byCourse.set(row.course, []);
    byCourse.get(row.course).push(row);
  });
  const body = rows.length
    ? [...byCourse.entries()]
        .sort((a, b) => a[0].localeCompare(b[0], "nl"))
        .map(([course, list]) => {
          list = [...list].sort((a, b) => a.date.localeCompare(b.date));
          let cN = 0;
          let cD = 0;
          list.forEach((row) => {
            const m = String(row.score).match(/^([\d,.]+)\/([\d,.]+)$/);
            if (m) {
              cN += parseFloat(m[1].replace(",", "."));
              cD += parseFloat(m[2].replace(",", "."));
            }
          });
          const avg = cD > 0 ? (cN / cD) * 100 : null;
          const cells = list
            .map((row) => {
              const cls = row.percent === null ? "gg-pcell-na" : ggCC(row.percent);
              return `<span class="gg-pcell ${cls}" tabindex="0"
                data-name="${ggEscapeHTML(row.name)}" data-course="${ggEscapeHTML(row.course)}"
                data-period="${ggEscapeHTML(row.period)}" data-date="${ggEscapeHTML(row.date)}"
                data-score="${ggEscapeHTML(row.score)}"
                data-pct="${row.percent === null ? "" : row.percent.toFixed(1) + "%"}"><b>${ggEscapeHTML(row.score)}</b>${row.percent === null ? "" : `<i>${Math.round(row.percent)}%</i>`}</span>`;
            })
            .join("");
          const search = [course, ...list.map((row) => row.name)].join(" ").toLocaleLowerCase();
          const lastDate = list.map((row) => row.date).sort().pop() || "";
          return `
    <tr data-course="${ggEscapeHTML(course.toLocaleLowerCase())}" data-date="${ggEscapeHTML(lastDate)}"
        data-percent="${avg ?? -1}" data-search="${ggEscapeHTML(search)}" data-count="${list.length}">
      <th scope="row">${ggEscapeHTML(course)}</th>
      <td class="gg-pg-cells">${cells}</td>
      <td class="gg-pg-avg ${avg === null ? "" : ggCC(avg)}">${avg === null ? "—" : `${avg.toFixed(1)}%<small><i style="width:${Math.min(avg, 100).toFixed(0)}%"></i></small>`}</td>
    </tr>`;
        })
        .join("")
    : `<tr class="gg-empty-row"><td class="gg-points-empty" colspan="3">Geen punten gevonden.</td></tr>`;
  return `
    <section class="gg-points-panel" aria-label="${ggEscapeHTML(title)}">
      <h2 class="gg-points-heading">${ggEscapeHTML(title)}</h2>
      <p class="gg-points-description">Al je punten per vak. Ga er met je muis over om te zien om welke evaluatie het gaat.</p>
      <div class="gg-points-tools">
        <input class="gg-search" type="search" placeholder="Zoek vak of evaluatie…" aria-label="Zoek punten">
        <select class="gg-sort" aria-label="Sorteer punten">
          <option value="date-desc">Nieuwste eerst</option>
          <option value="date-asc">Oudste eerst</option>
          <option value="course-asc">Vak A–Z</option>
          <option value="score-desc">Hoogste score</option>
          <option value="score-asc">Laagste score</option>
        </select>
        <button class="gg-export gg-export-csv" type="button">Exporteer CSV</button>
        <button class="gg-export gg-export-json" type="button">Exporteer JSON</button>
      </div>
      <div class="gg-table-wrap">
        <table class="gg-table gg-points-table gg-points-grid">
          <thead><tr><th>Vak</th><th>Punten</th><th style="text-align:right">Gemiddelde</th></tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>
      <p class="gg-points-count" aria-live="polite">${rows.length} punten</p>
    </section>`;
}

const GG_COMPARE_PREFIX = "YALS1-";
const GG_COMPARE_PAGE = "https://codevictorini.github.io/yalsifyweb/compare.html";

function ggCourseAverages(rows) {
  const totals = new Map();
  rows.forEach((row) => {
    if (
      !Number.isFinite(row.actualNumerator) ||
      !Number.isFinite(row.actualDenominator) ||
      row.actualDenominator <= 0
    )
      return;
    const entry = totals.get(row.course) || { n: 0, d: 0, count: 0 };
    entry.n += row.actualNumerator;
    entry.d += row.actualDenominator;
    entry.count += 1;
    totals.set(row.course, entry);
  });
  return [...totals.entries()]
    .map(([course, t]) => [course, Math.round((t.n / t.d) * 1000) / 10, t.count])
    .sort((a, b) => a[0].localeCompare(b[0], "nl"));
}

function ggBase64UrlEncode(bytes) {
  let binary = "";
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function ggBase64UrlDecode(text) {
  const padded = text.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(text.length / 4) * 4, "=");
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function ggEncodeCompareCode(payload) {
  const bytes = new TextEncoder().encode(JSON.stringify(payload));
  const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  const packed = new Uint8Array(await new Response(stream).arrayBuffer());
  return GG_COMPARE_PREFIX + ggBase64UrlEncode(packed);
}

async function ggDecodeCompareCode(text) {
  const match = String(text || "").match(/YALS1-([A-Za-z0-9_-]+)/);
  if (!match) throw new Error("Dit is geen geldige Yalsify-link of -code.");
  const stream = new Blob([ggBase64UrlDecode(match[1])])
    .stream()
    .pipeThrough(new DecompressionStream("deflate-raw"));
  const data = JSON.parse(await new Response(stream).text());
  if (!data || data.v !== 1 || !Array.isArray(data.c) || data.c.length > 80)
    throw new Error("Deze code wordt niet ondersteund.");
  const courses = data.c
    .filter(
      (entry) =>
        Array.isArray(entry) &&
        typeof entry[0] === "string" &&
        Number.isFinite(entry[1]) &&
        entry[1] >= 0 &&
        entry[1] <= 1000
    )
    .map((entry) => [entry[0].slice(0, 80), entry[1], Number.isFinite(entry[2]) ? entry[2] : 0]);
  return {
    name: typeof data.n === "string" ? data.n.slice(0, 30) : "",
    courses,
  };
}

const GG_GROUP_ACTIVE_KEY = "yalsifyActiveClassGroup";

function ggClassGroupRpc(name, args = {}) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage({ target: "yalsify-chat", action: "class-group-rpc", name, args }, (response) => {
      if (chrome.runtime.lastError) reject(new Error(chrome.runtime.lastError.message));
      else if (!response || response.error) reject(new Error(response?.error || "Geen antwoord van de server."));
      else resolve(response.data);
    });
  });
}

function ggWireGroups(container, exportRows) {
  const root = container.querySelector(".gg-group");
  if (!root) return;
  const $ = (selector) => root.querySelector(selector);
  const meInput = $(".gg-group-me");
  const select = $(".gg-group-select");
  const manage = $(".gg-group-manage");
  const membersEl = $(".gg-group-members");
  const result = $(".gg-group-result");
  const mine = ggCourseAverages(exportRows);
  const key = (course) => course.trim().toLocaleLowerCase("nl");
  let groups = [];
  let detail = null;

  const message = (text, error = false) => {
    result.innerHTML = text ? `<span class="${error ? "gg-compare-error" : "gg-compare-hint"}">${ggEscapeHTML(text)}</span>` : "";
  };
  const myName = () => meInput.value.trim().slice(0, 30);
  const requireName = () => {
    if (myName()) {
      chrome.storage.local.set({ yalsifyCompareName: myName() });
      return true;
    }
    message("Vul eerst je naam in.", true);
    meInput.focus();
    return false;
  };
  const joinLink = (code) => `${GG_COMPARE_PAGE}#join=${code}`;
  const parseCode = (text) => {
    const value = String(text || "").trim();
    const match = value.match(/join=([A-Za-z0-9]{6,12})/) || value.match(/^([A-Za-z0-9]{8})$/);
    return match ? match[1].toUpperCase() : "";
  };
  const run = async (task) => {
    try {
      await task();
    } catch (error) {
      const text = error.message || "Er ging iets mis.";
      if (/log in om je klasgroepen/i.test(text)) {
        loginText.textContent = "Niet ingelogd bij de Yalsify-chat.";
        loginBtn.hidden = false;
        loggedIn = false;
        message("Log in bij de Yalsify-chat om je klasgroepen te zien.", true);
      } else message(text, true);
    }
  };

  const renderList = () => {
    $(".gg-group-pick").hidden = !groups.length;
    select.innerHTML = groups
      .map((group) => `<option value="${ggEscapeHTML(group.id)}">${ggEscapeHTML(group.name)} · ${group.member_count} ${group.member_count === 1 ? "lid" : "leden"}${group.is_owner ? " · eigenaar" : ""}</option>`)
      .join("");
    if (detail) select.value = detail.id;
  };

  const renderDetail = () => {
    manage.hidden = !detail;
    if (!detail) {
      membersEl.innerHTML = "";
      return;
    }
    $(".gg-group-owner").hidden = !detail.is_owner;
    $(".gg-group-member-actions").hidden = detail.is_owner;
    if (detail.is_owner) $(".gg-group-link").value = joinLink(detail.join_code);

    const members = detail.members;
    membersEl.innerHTML = `<table class="gg-compare-table gg-group-table">
      <thead><tr><th>Leden (${members.length})</th><th>Vakken</th><th></th></tr></thead>
      <tbody>${members
        .map(
          (member) => `<tr>
            <th scope="row">${ggEscapeHTML(member.name)}${member.is_owner ? ' <span class="gg-group-tag">eigenaar</span>' : ""}${member.me ? ' <span class="gg-group-tag">jij</span>' : ""}</th>
            <td>${Array.isArray(member.courses) ? member.courses.length : 0}</td>
            <td style="text-align:right">${detail.is_owner && !member.me ? `<button type="button" class="gg-group-chip" data-remove="${ggEscapeHTML(member.user_id)}" data-name="${ggEscapeHTML(member.name)}">Verwijder</button>` : ""}</td>
          </tr>`
        )
        .join("")}</tbody></table>`;
    renderTable();
  };

  const renderTable = () => {
    const members = detail.members;
    const byCourse = new Map();
    members.forEach((member, index) => {
      (Array.isArray(member.courses) ? member.courses : []).forEach((entry) => {
        if (!Array.isArray(entry) || typeof entry[0] !== "string" || !Number.isFinite(entry[1])) return;
        const k = key(entry[0]);
        if (!byCourse.has(k)) byCourse.set(k, { label: entry[0], values: [] });
        byCourse.get(k).values.push({ me: Boolean(member.me), pct: entry[1] });
      });
    });
    let sumMine = 0;
    let sumClass = 0;
    let shared = 0;
    const rows = [...byCourse.values()]
      .sort((a, b) => a.label.localeCompare(b.label, "nl"))
      .map((entry) => {
        const me = entry.values.find((value) => value.me);
        const avg = entry.values.reduce((sum, value) => sum + value.pct, 0) / entry.values.length;
        let diffCell = "<td>—</td>";
        let rank = "—";
        if (me) {
          const diff = me.pct - avg;
          const cls = diff > 0.05 ? "gg-diff-up" : diff < -0.05 ? "gg-diff-down" : "";
          diffCell = `<td class="${cls}">${diff > 0 ? "+" : ""}${diff.toFixed(1)}%</td>`;
          rank = `${entry.values.filter((value) => value.pct > me.pct).length + 1}/${entry.values.length}`;
          if (entry.values.length > 1) {
            shared += 1;
            sumMine += me.pct;
            sumClass += avg;
          }
        }
        return `<tr><th scope="row">${ggEscapeHTML(entry.label)}</th><td>${me ? me.pct.toFixed(1) + "%" : "—"}</td><td><strong>${avg.toFixed(1)}%</strong></td>${diffCell}<td>${rank}</td></tr>`;
      })
      .join("");
    if (members.length < 2) {
      result.innerHTML = '<p class="gg-compare-hint">Er zijn nog geen andere leden. Deel de join-link om het klasgemiddelde te zien.</p>';
      return;
    }
    const head = shared
      ? `<p><strong>Klasgemiddelde (${members.length} personen):</strong> ${(sumClass / shared).toFixed(1)}% · jij ${(sumMine / shared).toFixed(1)}% (${sumMine >= sumClass ? "+" : ""}${((sumMine - sumClass) / shared).toFixed(1)}%)</p>`
      : "";
    result.innerHTML = `${head}
      <table class="gg-compare-table">
        <thead><tr><th>Vak</th><th>Jij</th><th>Klasgemiddelde</th><th>Verschil</th><th>Plaats</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  };

  const loadDetail = async (id) => {
    if (!id) {
      detail = null;
      renderDetail();
      return;
    }
    detail = await ggClassGroupRpc("class_group_get", { p_group: id });
    chrome.storage.local.set({ [GG_GROUP_ACTIVE_KEY]: id });
    renderList();
    renderDetail();
  };

  const loadAll = async (preferredId) => {
    groups = (await ggClassGroupRpc("class_group_list")) || [];
    await Promise.all(
      groups.map((group) =>
        ggClassGroupRpc("class_group_update", { p_group: group.id, p_display_name: myName() || "Ik", p_courses: mine }).catch(() => null)
      )
    );
    const stored = await new Promise((resolve) => chrome.storage.local.get({ [GG_GROUP_ACTIVE_KEY]: "" }, resolve));
    const id = [preferredId, stored[GG_GROUP_ACTIVE_KEY]].find((value) => value && groups.some((group) => group.id === value)) || groups[0]?.id || null;
    renderList();
    await loadDetail(id);
  };

  const loginText = $(".gg-group-login-text");
  const loginBtn = $(".gg-group-login-btn");
  let loggedIn = null;
  const refreshLogin = () =>
    new Promise((resolve) => {
      chrome.runtime.sendMessage({ target: "yalsify-chat", action: "status" }, (response) => {
        void chrome.runtime.lastError;
        const data = response?.data || response || {};
        const now = Boolean(data.signedIn);
        const name = data.nickname || data.user?.name || data.user?.email || "";
        loginText.textContent = now ? `Ingelogd bij de Yalsify-chat${name ? " als " + name : ""}.` : "Niet ingelogd bij de Yalsify-chat.";
        loginBtn.hidden = now;
        const changed = loggedIn !== now;
        loggedIn = now;
        resolve({ now, changed });
      });
    });
  loginBtn.onclick = () => {
    if (typeof window.ggOpenGridGradesChat === "function") window.ggOpenGridGradesChat();
    else window.open("https://codevictorini.github.io/yalsifyweb/chat.html#chat", "_blank", "noopener");
  };
  const onLoginChange = async () => {
    const { now, changed } = await refreshLogin();
    if (!changed) return;
    if (now && myName()) run(() => loadAll(detail?.id));
    else if (!now) message("Log in bij de Yalsify-chat om je klasgroepen te zien.");
  };
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.yalsify_chat_google_session && root.isConnected) onLoginChange();
  });

  chrome.storage.local.get({ yalsifyCompareName: "" }, async (stored) => {
    meInput.value = stored.yalsifyCompareName || "";
    const { now } = await refreshLogin();
    if (!now) message("Log in bij de Yalsify-chat om je klasgroepen te zien.");
    else if (meInput.value) run(() => loadAll());
    else message("Vul je naam in en maak of join een klasgroep.");
  });

  select.onchange = () => run(() => loadDetail(select.value));
  meInput.addEventListener("change", () => {
    if (myName()) {
      chrome.storage.local.set({ yalsifyCompareName: myName() });
      run(() => loadAll(detail?.id));
    }
  });

  $(".gg-group-make").onclick = () =>
    run(async () => {
      if (!requireName()) return;
      if (!mine.length) throw new Error("Er zijn nog geen punten om te delen.");
      const created = await ggClassGroupRpc("class_group_create", {
        p_name: $(".gg-group-name").value,
        p_display_name: myName(),
        p_courses: mine,
      });
      $(".gg-group-name").value = "";
      await loadAll(created.id);
    });
  $(".gg-group-join").onclick = () =>
    run(async () => {
      if (!requireName()) return;
      const code = parseCode($(".gg-group-code").value);
      if (!code) throw new Error("Dit is geen geldige join-link.");
      if (!mine.length) throw new Error("Er zijn nog geen punten om te delen.");
      const joined = await ggClassGroupRpc("class_group_join", { p_code: code, p_display_name: myName(), p_courses: mine });
      $(".gg-group-code").value = "";
      await loadAll(joined.id);
    });
  $(".gg-group-copy").onclick = async () => {
    const input = $(".gg-group-link");
    try {
      await navigator.clipboard.writeText(input.value);
      message("Join-link gekopieerd. Stuur hem naar je klasgenoten.");
    } catch {
      input.select();
      message("Kopieer de link met Ctrl+C.");
    }
  };
  $(".gg-group-renew").onclick = () =>
    run(async () => {
      if (!confirm("Een nieuwe link maken? De oude link werkt dan niet meer voor nieuwe leden.")) return;
      await ggClassGroupRpc("class_group_regenerate_code", { p_group: detail.id });
      await loadDetail(detail.id);
      message("Nieuwe join-link gemaakt.");
    });
  $(".gg-group-delete").onclick = () =>
    run(async () => {
      if (!confirm(`Klasgroep ‘${detail.name}’ voor iedereen verwijderen?`)) return;
      await ggClassGroupRpc("class_group_delete", { p_group: detail.id });
      detail = null;
      await loadAll();
    });
  $(".gg-group-leave").onclick = () =>
    run(async () => {
      if (!confirm(`Klasgroep ‘${detail.name}’ verlaten?`)) return;
      await ggClassGroupRpc("class_group_leave", { p_group: detail.id });
      detail = null;
      await loadAll();
    });
  membersEl.onclick = (event) => {
    const button = event.target.closest("[data-remove]");
    if (!button || !detail) return;
    run(async () => {
      if (!confirm(`${button.dataset.name} uit de klasgroep verwijderen?`)) return;
      await ggClassGroupRpc("class_group_remove_member", { p_group: detail.id, p_user: button.dataset.remove });
      await loadDetail(detail.id);
      await loadAll(detail?.id);
    });
  };
}

function ggWireCompare(container, exportRows) {
  ggWireGroups(container, exportRows);
  const root = container.querySelector(".gg-compare");
  if (!root) return;
  const $ = (selector) => root.querySelector(selector);
  const nameInput = $(".gg-compare-name");
  const shareRow = $(".gg-compare-share");
  const linkInput = $(".gg-compare-link");
  const result = $(".gg-compare-result");
  const mine = ggCourseAverages(exportRows);

  chrome.storage.local.get({ yalsifyCompareName: "" }, (stored) => {
    if (!nameInput.value) nameInput.value = stored.yalsifyCompareName || "";
  });

  $(".gg-compare-make").onclick = async () => {
    if (!mine.length) {
      result.innerHTML = '<span class="gg-compare-error">Er zijn nog geen punten om te delen.</span>';
      return;
    }
    const name = nameInput.value.trim().slice(0, 30);
    chrome.storage.local.set({ yalsifyCompareName: name });
    const code = await ggEncodeCompareCode({ v: 1, n: name, t: Date.now(), c: mine });
    linkInput.value = `${GG_COMPARE_PAGE}#${code}`;
    shareRow.hidden = false;
    linkInput.select();
    result.textContent = "Stuur deze link naar je klasgenoot. Hij of zij plakt hem bij ‘Vergelijk’.";
  };

  $(".gg-compare-copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(linkInput.value);
      result.textContent = "Link gekopieerd.";
    } catch {
      linkInput.select();
      result.textContent = "Kopieer de link met Ctrl+C.";
    }
  };

  $(".gg-compare-run").onclick = async () => {
    try {
      const other = await ggDecodeCompareCode($(".gg-compare-input").value);
      const key = (course) => course.trim().toLocaleLowerCase("nl");
      const mineMap = new Map(mine.map((entry) => [key(entry[0]), entry]));
      const otherMap = new Map(other.courses.map((entry) => [key(entry[0]), entry]));
      const keys = [...new Set([...mineMap.keys(), ...otherMap.keys()])].sort((a, b) =>
        a.localeCompare(b, "nl")
      );
      const who = ggEscapeHTML(other.name || "Klasgenoot");
      let shared = 0;
      let sumMine = 0;
      let sumOther = 0;
      const body = keys
        .map((k) => {
          const a = mineMap.get(k);
          const b = otherMap.get(k);
          const label = ggEscapeHTML((a || b)[0]);
          if (a && b) {
            shared += 1;
            sumMine += a[1];
            sumOther += b[1];
            const diff = a[1] - b[1];
            const cls = diff > 0.05 ? "gg-diff-up" : diff < -0.05 ? "gg-diff-down" : "";
            return `<tr><th scope="row">${label}</th><td>${a[1].toFixed(1)}%</td><td>${b[1].toFixed(1)}%</td><td class="${cls}">${diff > 0 ? "+" : ""}${diff.toFixed(1)}%</td></tr>`;
          }
          return `<tr><th scope="row">${label}</th><td>${a ? a[1].toFixed(1) + "%" : "—"}</td><td>${b ? b[1].toFixed(1) + "%" : "—"}</td><td>—</td></tr>`;
        })
        .join("");
      if (!shared) {
        result.innerHTML =
          '<span class="gg-compare-error">Jullie hebben geen vakken met dezelfde naam. Controleer of je de juiste link hebt.</span>';
        return;
      }
      const avgMine = sumMine / shared;
      const avgOther = sumOther / shared;
      const total = avgMine - avgOther;
      result.innerHTML = `
        <p><strong>Gemiddeld over ${shared} gedeelde vakken:</strong> jij ${avgMine.toFixed(1)}% · ${who} ${avgOther.toFixed(1)}% (${total > 0 ? "+" : ""}${total.toFixed(1)}%)</p>
        <table class="gg-compare-table">
          <thead><tr><th>Vak</th><th>Jij</th><th>${who}</th><th>Verschil</th></tr></thead>
          <tbody>${body}</tbody>
        </table>`;
    } catch (error) {
      result.innerHTML = `<span class="gg-compare-error">${ggEscapeHTML(error.message || "De code kon niet worden gelezen.")}</span>`;
    }
  };
}

function ggWirePointsTable(container, exportRows) {
  ggWireCompare(container, exportRows);
  const syncButton = document.getElementById("gg-yals-sync");
  if (syncButton) {
    syncButton.disabled = exportRows.length === 0;
    syncButton.onclick = () => ggStartGradeSync("yals", exportRows, syncButton);
  }
  const goalCourse = container.querySelector(".gg-goal-course");
  const goalTarget = container.querySelector(".gg-goal-target");
  const goalResult = container.querySelector(".gg-goal-result");
  const averageCourse = container.querySelector(".gg-average-course");
  const averageGrade = container.querySelector(".gg-average-grade");
  const averageWeight = container.querySelector(".gg-average-weight");
  const averageResult = container.querySelector(".gg-average-result");
  const updateAverage = () => {
    if (!averageCourse || !averageGrade || !averageWeight || !averageResult) return;
    const scores = exportRows.filter(
      (row) =>
        row.course === averageCourse.value &&
        Number.isFinite(row.actualNumerator) &&
        Number.isFinite(row.actualDenominator) &&
        row.actualDenominator > 0
    );
    const grade = Number(averageGrade.value),
      weight = Number(averageWeight.value);
    if (!scores.length) {
      averageResult.textContent = "Voor dit vak zijn geen scorepunten beschikbaar.";
      return;
    }
    if (
      !Number.isFinite(grade) ||
      grade < 0 ||
      grade > 100 ||
      !Number.isFinite(weight) ||
      weight <= 0
    ) {
      averageResult.textContent = "Vul een cijfer van 0–100% en een weging groter dan 0 in.";
      return;
    }
    const totals = scores.reduce(
      (sum, row) => ({ n: sum.n + row.actualNumerator, d: sum.d + row.actualDenominator }),
      { n: 0, d: 0 }
    );
    const current = (totals.n / totals.d) * 100;
    const projected = ((totals.n + (grade / 100) * weight) / (totals.d + weight)) * 100;
    averageResult.textContent =
      "Huidig " +
      current.toFixed(1) +
      "% → na deze evaluatie " +
      projected.toFixed(1) +
      "% (weging " +
      weight +
      ").";
  };
  const updateSuggestedWeight = () => {
    if (averageCourse && averageWeight && !averageWeight.dataset.userEdited) {
      const courseScores = exportRows.filter(
        (row) =>
          row.course === averageCourse.value &&
          Number.isFinite(row.actualDenominator) &&
          row.actualDenominator > 0
      );
      if (courseScores.length)
        averageWeight.value = (
          courseScores.reduce((sum, row) => sum + row.actualDenominator, 0) / courseScores.length
        ).toFixed(1);
    }
    updateAverage();
  };
  averageCourse?.addEventListener("change", updateSuggestedWeight);
  averageGrade?.addEventListener("input", updateAverage);
  averageWeight?.addEventListener("input", () => {
    averageWeight.dataset.userEdited = "true";
    updateAverage();
  });
  updateSuggestedWeight();
  const updateGoal = () => {
    if (!goalCourse || !goalTarget || !goalResult) return;
    const scores = exportRows
      .filter((row) => row.course === goalCourse.value && Number.isFinite(row.actualPercent))
      .map((row) => row.actualPercent);
    const target = Number(goalTarget.value);
    if (!scores.length) {
      goalResult.textContent = "Voor dit vak zijn geen scorepunten beschikbaar.";
      return;
    }
    if (!Number.isFinite(target) || target < 0 || target > 100) {
      goalResult.textContent = "Kies een doel tussen 0 en 100%.";
      return;
    }
    const needed = target * (scores.length + 1) - scores.reduce((sum, score) => sum + score, 0);
    goalResult.textContent =
      needed <= 0
        ? `Je staat al op minstens ${target.toFixed(0)}% gemiddeld.`
        : needed > 100
          ? `Voor ${target.toFixed(0)}% is meer dan 100% nodig op de volgende evaluatie.`
          : `Je hebt ${needed.toFixed(1)}% nodig op de volgende evaluatie.`;
  };
  goalCourse?.addEventListener("change", updateGoal);
  goalTarget?.addEventListener("input", updateGoal);
  updateGoal();
  const table = container.querySelector(".gg-points-table");
  if (!table) return;

  let tip = document.getElementById("gg-ptip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "gg-ptip";
    tip.hidden = true;
    document.body.appendChild(tip);
  }
  const showTip = (cell) => {
    const d = cell.dataset;
    tip.innerHTML = `<b>${ggEscapeHTML(d.name || "Evaluatie")}</b>
      <span>${ggEscapeHTML(d.course)}${d.period ? " · " + ggEscapeHTML(d.period) : ""}</span>
      <span>${ggEscapeHTML(d.score)}${d.pct ? " · " + ggEscapeHTML(d.pct) : ""}${d.date && d.date !== "—" ? " · " + ggEscapeHTML(d.date) : ""}</span>`;
    tip.hidden = false;
    const r = cell.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    const top = r.top - h - 8 >= 8 ? r.top - h - 8 : r.bottom + 8;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  };
  const hideTip = () => {
    tip.hidden = true;
  };
  table.addEventListener("mouseover", (event) => {
    const cell = event.target.closest(".gg-pcell");
    if (cell) showTip(cell);
  });
  table.addEventListener("mouseout", (event) => {
    if (event.target.closest(".gg-pcell")) hideTip();
  });
  table.addEventListener("focusin", (event) => {
    const cell = event.target.closest(".gg-pcell");
    if (cell) showTip(cell);
  });
  table.addEventListener("focusout", hideTip);
  document.getElementById("gg-body")?.addEventListener("scroll", hideTip, { passive: true });

  const search = container.querySelector(".gg-points-tools .gg-search");
  const sort = container.querySelector(".gg-sort");
  const count = container.querySelector(".gg-points-count");
  if (
    sort &&
    ["date-desc", "date-asc", "course-asc", "score-desc", "score-asc"].includes(
      ggGridSettings.sortOrder
    )
  )
    sort.value = ggGridSettings.sortOrder;
  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const rows = [...table.tBodies[0].rows].filter(
      (row) => !row.classList.contains("gg-empty-row")
    );
    rows.forEach((row) => {
      row.hidden = Boolean(query) && !(row.dataset.search || row.textContent.toLocaleLowerCase()).includes(query);
    });
    const visible = rows.filter((row) => !row.hidden);
    const [key, direction] = sort.value.split("-");
    visible
      .sort((a, b) => {
        let comparison = 0;
        if (key === "course") comparison = a.dataset.course.localeCompare(b.dataset.course);
        if (key === "date") comparison = a.dataset.date.localeCompare(b.dataset.date);
        if (key === "score") comparison = Number(a.dataset.percent) - Number(b.dataset.percent);
        return direction === "desc" ? -comparison : comparison;
      })
      .forEach((row) => table.tBodies[0].appendChild(row));
    if (count) {
      const sumCount = (list) => list.reduce((sum, row) => sum + Number(row.dataset.count || 1), 0);
      count.textContent = `${sumCount(visible)} van ${sumCount(rows)} punten`;
    }
  };
  search.addEventListener("input", update);
  sort.addEventListener("change", () => {
    update();
    ggGridSettings.sortOrder = sort.value;
    chrome.storage.local.set({ [GG_SETTINGS_STORAGE_KEY]: ggGridSettings });
    const settingsSort = document.querySelector(`#${GG_MODAL_ID} [data-gg-setting="sortOrder"]`);
    if (settingsSort) settingsSort.value = sort.value;
  });
  container.querySelector(".gg-export-csv")?.addEventListener("click", () => {
    const visibleCourses = new Set(
      [...table.tBodies[0].rows].filter((row) => !row.hidden && row.dataset.course).map((row) => row.dataset.course)
    );
    const quote = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const csv = [
      ["Periode", "Vak", "Evaluatie", "Datum", "Punten", "Percentage"],
      ...exportRows
        .filter((row) => visibleCourses.has(row.course.toLocaleLowerCase()))
        .map((row) => [row.period, row.course, row.name, row.date, row.score, row.percent === null ? "" : row.percent.toFixed(1) + "%"]),
    ]
      .map((line) => line.map(quote).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "yalsify-punten.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  container.querySelector(".gg-export-json")?.addEventListener("click", () => {
    const visibleCourses = new Set(
      [...table.tBodies[0].rows].filter((row) => !row.hidden && row.dataset.course).map((row) => row.dataset.course)
    );
    const byCourse = new Map();
    exportRows
      .filter((row) => visibleCourses.has(row.course.toLocaleLowerCase()))
      .forEach((row) => {
        if (!byCourse.has(row.course)) byCourse.set(row.course, []);
        byCourse.get(row.course).push({
          period: row.period,
          name: row.name,
          date: row.date === "—" ? null : row.date,
          score: row.score,
          percent: row.percent === null ? null : Math.round(row.percent * 10) / 10,
        });
      });
    const courses = [...byCourse.entries()]
      .sort((a, b) => a[0].localeCompare(b[0], "nl"))
      .map(([course, points]) => {
        let n = 0;
        let d = 0;
        points.forEach((point) => {
          const m = String(point.score).match(/^([\d,.]+)\/([\d,.]+)$/);
          if (m) {
            n += parseFloat(m[1].replace(",", "."));
            d += parseFloat(m[2].replace(",", "."));
          }
        });
        return { course, average: d > 0 ? Math.round((n / d) * 1000) / 10 : null, points };
      });
    const json = JSON.stringify({ exportedAt: new Date().toISOString(), source: "Yalsify", courses }, null, 2);
    const url = URL.createObjectURL(new Blob([json], { type: "application/json;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "yalsify-punten.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  update();
}

function ggCreateGradePayload(rows) {
  return {
    format: "yalsify-grades",
    version: 1,
    exportedAt: new Date().toISOString(),
    grades: rows.map((row) => ({
      period: row.period,
      course: row.course,
      name: row.name,
      date: row.date,
      score: row.actualScore,
      percent: row.actualPercent,
    })),
  };
}

function ggSaveGradePayload(rows) {
  const payload = ggCreateGradePayload(rows);
  chrome.storage.local.set({ [GG_GRADE_STORAGE_KEY]: payload }, () => {
    if (chrome.runtime.lastError) {
      console.error("Yalsify kon de punten niet lokaal bewaren:", chrome.runtime.lastError.message);
    }
  });
}

function ggStartGradeSync(targetName, rows, button) {
  const target = ggGradeSyncTargets[targetName];
  const syncState = ggGradeSyncStates[targetName];
  if (!target || !syncState || syncState.popup || !rows.length) return;

  const syncUrl = new URL(target.url);
  syncUrl.searchParams.set("origin", location.origin);
  const popup = window.open(syncUrl.toString(), "_blank");
  if (!popup) {
    alert(target.popupMessage);
    return;
  }

  syncState.popup = popup;
  syncState.button = button;
  syncState.payload = ggCreateGradePayload(rows);
  button.disabled = true;
  button.textContent = target.connecting;
  syncState.timeout = window.setTimeout(() => {
    if (syncState.popup !== popup) return;
    ggResetGradeSync(targetName);
    alert(target.timeoutMessage);
  }, 30000);
}

function ggHandleGradeSyncMessage(event) {
  const targetName = Object.keys(ggGradeSyncStates).find((name) =>
    event.origin === ggGradeSyncTargets[name].origin &&
    event.source === ggGradeSyncStates[name].popup
  );
  if (!targetName) return;
  const target = ggGradeSyncTargets[targetName];
  const syncState = ggGradeSyncStates[targetName];

  if (event.data?.type === "yalsify-grades-sync-ready" && typeof event.data.nonce === "string") {
    syncState.nonce = event.data.nonce;
    syncState.popup.postMessage(
      {
        type: "yalsify-grades-sync-data",
        nonce: syncState.nonce,
        payload: syncState.payload,
      },
      target.origin
    );
    if (syncState.button) syncState.button.textContent = target.sent;
    return;
  }

  if (event.data?.type === "yalsify-grades-sync-received" && event.data.nonce === syncState.nonce) {
    const completedButton = syncState.button;
    if (completedButton) {
      completedButton.disabled = false;
      completedButton.textContent = "Gesynchroniseerd";
      window.setTimeout(() => {
        if (
          !syncState.popup &&
          syncState.button === completedButton &&
          completedButton.textContent === "Gesynchroniseerd"
        ) {
          completedButton.textContent = target.label;
        }
      }, 3000);
    }
    ggResetGradeSync(targetName, false);
  }
}

function ggResetGradeSync(targetName, clearButton = true) {
  const target = ggGradeSyncTargets[targetName];
  const syncState = ggGradeSyncStates[targetName];
  if (!target || !syncState) return;
  if (syncState.timeout) window.clearTimeout(syncState.timeout);
  syncState.timeout = null;
  if (clearButton && syncState.button) {
    syncState.button.disabled = false;
    syncState.button.textContent = target.label;
  }
  syncState.popup = null;
  syncState.payload = null;
  syncState.nonce = null;
  if (clearButton) syncState.button = null;
}

function ggPreviewNumerator(n, d) {
  if (ggScorePreview === "100") return d;
  if (ggScorePreview === "0") return 0;
  return n;
}
function ggPreviewDescription(desc) {
  const match = desc.match(/^([\d,.]+)\/([\d,.]+)$/);
  if (!match || ggScorePreview === "actual") return desc || "—";
  const n = parseFloat(match[1].replace(",", "."));
  const d = parseFloat(match[2].replace(",", "."));
  return `${ggPreviewNumerator(n, d)}/${d}`;
}
function ggClampMark(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 && n <= 100 ? Math.round(n * 10) / 10 : fallback;
}
function ggMarks() {
  const pass = ggClampMark(ggGridSettings.passMark, 50);
  const good = Math.max(pass, ggClampMark(ggGridSettings.goodMark, 70));
  return { pass, good };
}
function ggCC(pct) {
  const m = ggMarks();
  return pct >= m.good ? "ok" : pct >= m.pass ? "mid" : "low";
}
function ggColor(pct) {
  const m = ggMarks();
  return pct >= m.good ? "#16a34a" : pct >= m.pass ? "#d97706" : "#dc2626";
}

function ggRossiMessage(pct, hasData, worstName, risk) {
  const marks = ggMarks();
  if (!hasData) return { text: "Nog geen punten. Zodra er punten zijn, zie je hier hoe je ervoor staat.", happy: false };
  const watch = risk > 0 && worstName ? ` Let wel op ${worstName}.` : "";
  if (pct >= Math.max(marks.good + 10, 85)) return { text: "Dit loopt heel goed. Hou het zo vol." + watch, happy: true };
  if (pct >= marks.good) return { text: "Mooi gemiddelde, je zit boven de grens voor goed." + watch, happy: true };
  if (pct >= marks.pass) return { text: "Je bent voldoende. Met nog een paar goede toetsen zit je bij goed." + watch, happy: false };
  if (pct >= marks.pass - 5) return { text: `Net onder de grens, maar dat haal je nog.${worstName ? ` Begin bij ${worstName}.` : ""}`, happy: false };
  return { text: `Dit is lastig. Pak eerst je zwakste vak aan${worstName ? `: ${worstName}` : ""}.`, happy: false };
}

function ggMotiv(pct) {
  return {
    main: `Gemiddeld ${pct.toFixed(1)}%`,
    sub: "Berekening op basis van de beschikbare resultaten.",
  };
}

const GG_ADS = [
  {
    featured: true,
    name: "Samurai Ad Blocker",
    logo: "images/ad-samurai-ad-blocker.png",
    text: "Snelle adblocker: blokkeert advertenties, trackers, pop-ups en YouTube-advertenties. Met eigen filters, een elementkiezer en veel opties.",
    features: [
      "Blokkeert advertenties, trackers, pop-ups en YouTube-advertenties",
      "Ongeveer 25.000 netwerkregels via declarativeNetRequest van Chrome",
      "Filterlijsten (EasyList, uBlock, EasyPrivacy, badware en meer), automatisch bijgewerkt",
      "Verbergt lege advertentievakken",
      "Slaat YouTube-advertenties over",
      "Verwijdert trackingparameters uit links",
      "Elementkiezer om elementen van een pagina te verbergen",
      "Een site toestaan, 15 minuten pauzeren of aan/uit met Alt+Shift+S",
      "Eigen filters en lijst-URL's, instellingen exporteren en importeren",
      "Interface in het Nederlands, Engels, Duits, Frans en Spaans",
      "Geen account, geen analyse of dataverzameling; instellingen blijven in je browser",
      "Open source",
    ],
    maker: "victorini extensions",
    url: "https://chromewebstore.google.com/detail/dafdmaejjdlepjfkfdlpjfafjihhmaid",
  },
  {
    name: "Smartschool Mod",
    logo: "images/ad-smartschool-mod.png",
    text: "Pas je Smartschool aan: verander je profielfoto, naam, thema en meer.",
    features: ["Je profielfoto veranderen", "Je naam veranderen", "De favicon (het icoontje in je tabblad) aanpassen", "Smartschool een andere naam geven", "De kleuren van de topbalk aanpassen", "En nog meer aanpassingen"],
    maker: "",
    url: "https://chromewebstore.google.com/detail/ljckdkmlkanjmldpecjahangpfnpaldh",
  },
  {
    name: "Smartschool PuntKlik",
    logo: "images/ad-smartschool-puntklik.png",
    text: "Tik je punt tevoorschijn, verzamel coins en kies je klikfiguur.",
    features: ["Je punten blijven verborgen tot je erop tikt", "Een animatie toont je punt", "Verdien coins met goede punten", "Kies je eigen klikfiguur", "Een klein minigame voor in Smartschool"],
    maker: "victorini extensions",
    url: "https://chromewebstore.google.com/detail/gidgeobfhgfbofcidaaolchabbibcbbj",
  },
];

const GG_TAB_ICON_ATTRS = 'class="gg-tab-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const GG_TAB_ICONS = {
  Overzicht: `<svg ${GG_TAB_ICON_ATTRS}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
  Trends: `<svg ${GG_TAB_ICON_ATTRS}><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>`,
  Periodes: `<svg ${GG_TAB_ICON_ATTRS}><rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/></svg>`,
  Weken: `<svg ${GG_TAB_ICON_ATTRS}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>`,
  Kalender: `<svg ${GG_TAB_ICON_ATTRS}><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><circle cx="8.5" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>`,
  "Wat als": `<svg ${GG_TAB_ICON_ATTRS}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/></svg>`,
  Rapport: `<svg ${GG_TAB_ICON_ATTRS}><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="17" x2="9" y2="13"/><line x1="12" y1="17" x2="12" y2="11"/><line x1="15" y1="17" x2="15" y2="14"/></svg>`,
  Vergelijken: `<svg ${GG_TAB_ICON_ATTRS}><line x1="6" y1="20" x2="6" y2="11"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="14"/></svg>`,
};

function ggRender(data, selectedPeriod = "Overzicht") {
  const periods = Object.keys(data);
  if (!periods.length) {
    const body = document.getElementById("gg-body");
    if (body) body.innerHTML = `<div class="gg-loading">Geen resultaten gevonden.</div>`;
    return;
  }

  const tabsEl = document.getElementById("gg-tabs");
  if (tabsEl) {
    tabsEl.innerHTML = "";
    const fixedTabs = ["Overzicht", "Trends", "Periodes", "Weken", "Kalender", "Wat als", "Vergelijken", "Rapport"];
    const activeName = periods.includes(selectedPeriod) ? "Overzicht" : selectedPeriod;
    fixedTabs.forEach((p) => {
      const btn = document.createElement("button");
      const selected = p === activeName;
      btn.className = "gg-tab" + (selected ? " gg-active" : "");
      btn.innerHTML = `${GG_TAB_ICONS[p] || ""}<span>${p}</span>`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.addEventListener("click", () => {
        const heading = document.querySelector(`#${GG_MODAL_ID} .gg-title`);
        if (heading) heading.textContent = "Puntenoverzicht";
        tabsEl.querySelectorAll(".gg-tab").forEach((t) => {
          t.classList.remove("gg-active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("gg-active");
        btn.setAttribute("aria-selected", "true");
        ggRenderTab(p, data);
      });
      tabsEl.appendChild(btn);
    });
  }

  if (periods.includes(selectedPeriod)) ggOverviewPeriod = selectedPeriod;
  ggRenderTab(fixedTabsHas(selectedPeriod) ? selectedPeriod : "Overzicht", data);
}

function fixedTabsHas(name) {
  return ["Overzicht", "Trends", "Periodes", "Weken", "Kalender", "Wat als", "Vergelijken", "Rapport"].includes(name);
}

function ggRenderOverview(data) {
  const body = document.getElementById("gg-body");
  if (!body) return;

  const periods = Object.keys(data);
  const allSubjects = [...new Set(periods.flatMap((p) => Object.keys(data[p])))].sort();

  let gN = 0,
    gD = 0;
  const subTotals = {},
    perTotals = {};
  periods.forEach((p) => {
    perTotals[p] = { n: 0, d: 0 };
  });

  for (const course of allSubjects) {
    subTotals[course] = { n: 0, d: 0 };
    for (const p of periods) {
      for (const r of data[p][course] || []) {
        const m = r.desc.match(/^([\d,.]+)\/([\d,.]+)$/);
        if (!m) continue;
        const rawN = parseFloat(m[1].replace(",", ".")),
          d = parseFloat(m[2].replace(",", "."));
        const n = ggPreviewNumerator(rawN, d);
        subTotals[course].n += n;
        subTotals[course].d += d;
        perTotals[p].n += n;
        perTotals[p].d += d;
        gN += n;
        gD += d;
      }
    }
  }

  const { summaryHTML, avgPct } = ggSummaryHTML(subTotals, gN, gD, "gg-ov-bar");

  const merged = {};
  for (const p of periods) {
    for (const [course, results] of Object.entries(data[p])) {
      (merged[course] = merged[course] || []).push(...results);
    }
  }
  const tableHTML = `
    <div class="gg-tools">
      <input class="gg-search gg-overview-search" type="search" placeholder="Zoek een vak…" aria-label="Zoek een vak">
    </div>
    <div class="gg-cards">${ggCourseCardsHTML(merged).cards}</div>`;

  const pointRows = ggPointRows(data);
  ggSaveGradePayload(pointRows);
  body.innerHTML = summaryHTML + tableHTML + ggPointsTableHTML(pointRows, "Alle punten");
  ggWirePointsTable(body, pointRows);
  ggApplyClassBadges(body, pointRows);

  requestAnimationFrame(() => {
    const bar = document.getElementById("gg-ov-bar");
    if (bar) bar.style.width = Math.min(avgPct, 100) + "%";
    body.querySelectorAll(".gg-card-bar").forEach((el) => {
      el.style.width = (el.dataset.w || 0) + "%";
    });
  });

  body.querySelector(".gg-overview-search")?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    body.querySelectorAll(".gg-card").forEach((card) => {
      card.hidden = Boolean(q) && !(card.dataset.name || "").includes(q);
    });
  });
}

async function ggApplyClassBadges(body, pointRows) {
  try {
    const badges = [...body.querySelectorAll(".gg-card-vs:not([data-source])")];
    if (!badges.length) return;
    const stored = await new Promise((resolve) => chrome.storage.local.get({ [GG_GROUP_ACTIVE_KEY]: "" }, resolve));
    let id = stored[GG_GROUP_ACTIVE_KEY];
    if (!id) {
      const groups = (await ggClassGroupRpc("class_group_list")) || [];
      id = groups[0]?.id;
    }
    if (!id) return;
    const detail = await ggClassGroupRpc("class_group_get", { p_group: id });
    if (!detail || !Array.isArray(detail.members) || detail.members.length < 2) return;
    const key = (course) => String(course).trim().toLocaleLowerCase("nl");
    const mine = new Map(ggCourseAverages(pointRows).map((entry) => [key(entry[0]), entry[1]]));
    const byCourse = new Map();
    detail.members.forEach((member) => {
      (Array.isArray(member.courses) ? member.courses : []).forEach((entry) => {
        if (!Array.isArray(entry) || typeof entry[0] !== "string" || !Number.isFinite(entry[1])) return;
        const k = key(entry[0]);
        const value = member.me && mine.has(k) ? mine.get(k) : entry[1];
        if (!byCourse.has(k)) byCourse.set(k, []);
        byCourse.get(k).push(value);
      });
    });
    badges.forEach((badge) => {
      const k = key(badge.dataset.course || "");
      const values = byCourse.get(k);
      if (!values || values.length < 2 || !mine.has(k)) return;
      const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
      const diff = mine.get(k) - avg;
      const fmt = (n) => Math.abs(n).toFixed(1).replace(".", ",");
      let cls = "same";
      let text = "≈ gelijk aan klas";
      if (diff > 0.5) {
        cls = "up";
        text = `▲ ${fmt(diff)}% boven klas`;
      } else if (diff < -0.5) {
        cls = "down";
        text = `▼ ${fmt(diff)}% onder klas`;
      }
      badge.className = `gg-card-vs ${cls}`;
      badge.textContent = text;
      badge.title = `Klasgemiddelde ${fmt(avg)}% (${values.length} personen in "${detail.name}")`;
      badge.hidden = false;
    });
  } catch (error) {
  }
}

function ggSmartschoolBadgeHTML(course, results) {
  let mineN = 0;
  let classN = 0;
  let total = 0;
  let count = 0;
  results.forEach((r) => {
    const m = r.desc.match(/^([\d,.]+)\/([\d,.]+)$/);
    if (!m || !r.classAvg || !(r.classAvg.d > 0)) return;
    const d = parseFloat(m[2].replace(",", "."));
    mineN += parseFloat(m[1].replace(",", "."));
    classN += (r.classAvg.n / r.classAvg.d) * d;
    total += d;
    count += 1;
  });
  if (!count || total <= 0) return `<span class="gg-card-vs" data-course="${ggEscapeHTML(course)}" hidden></span>`;
  const diff = ((mineN - classN) / total) * 100;
  const fmt = (n) => Math.abs(n).toFixed(1).replace(".", ",");
  const cls = diff > 0.5 ? "up" : diff < -0.5 ? "down" : "same";
  const text = diff > 0.5 ? `▲ ${fmt(diff)}% boven klas` : diff < -0.5 ? `▼ ${fmt(diff)}% onder klas` : "≈ gelijk aan klas";
  const title = `Klasgemiddelde van Smartschool: ${fmt((classN / total) * 100)}% (op ${count} ${count === 1 ? "toets" : "toetsen"})`;
  return `<span class="gg-card-vs ${cls}" data-course="${ggEscapeHTML(course)}" data-source="smartschool" title="${ggEscapeHTML(title)}">${text}</span>`;
}

function ggCourseCardsHTML(period) {
  let tN = 0,
    tD = 0;
  const cards = Object.entries(period)
    .map(([course, results]) => {
      let cN = 0,
        cD = 0;
      results.forEach((r) => {
        const m = r.desc.match(/^([\d,.]+)\/([\d,.]+)$/);
        if (m) {
          const rawN = parseFloat(m[1].replace(",", ".")),
            d = parseFloat(m[2].replace(",", "."));
          cN += ggPreviewNumerator(rawN, d);
          cD += d;
        }
      });
      if (cD > 0) {
        tN += cN;
        tD += cD;
      }
      const pct = cD > 0 ? (cN / cD) * 100 : null;
      const col = pct === null ? "#a0a8b0" : ggColor(pct);

      const chips = results
        .map((r) => {
          const m = r.desc.match(/^([\d,.]+)\/([\d,.]+)$/);
          const rawN = m ? parseFloat(m[1].replace(",", ".")) : null;
          const d = m ? parseFloat(m[2].replace(",", ".")) : null;
          const p2 = m ? (ggPreviewNumerator(rawN, d) / d) * 100 : null;
          return `<span class="gg-chip" title="${ggEscapeHTML(r.name || "Evaluatie")}">
        ${ggEscapeHTML(ggPreviewDescription(r.desc))}
        <span class="gg-tip">${ggEscapeHTML(r.name || "Evaluatie")}</span>
      </span>`;
        })
        .join("");

      const scoreCount = results.filter((r) => /^([\d,.]+)\/([\d,.]+)$/.test(r.desc)).length;
      return `
      <div class="gg-card" data-name="${ggEscapeHTML(course.toLocaleLowerCase())}">
        <div class="gg-card-head">
          <div class="gg-card-main">
            <span class="gg-card-name" title="${ggEscapeHTML(course)}">${ggEscapeHTML(course)}</span>
            <span class="gg-card-count">${scoreCount} ${scoreCount === 1 ? "evaluatie" : "evaluaties"}</span>
            ${ggSmartschoolBadgeHTML(course, results)}
          </div>
          <span class="gg-card-pct">${pct !== null ? ggPct(cN, cD) : "—"}</span>
        </div>
        <div class="gg-card-bar-wrap">
          <div class="gg-card-bar" data-w="${pct !== null ? Math.min(pct, 100).toFixed(1) : 0}" style="width:0%"></div>
        </div>
        <div class="gg-card-chips">${chips}</div>
      </div>`;
    })
    .join("");
  return { cards, tN, tD };
}

function ggSummaryHTML(subTotals, gN, gD, barId) {
  const avgPct = gD > 0 ? (gN / gD) * 100 : 0;
  const scores = Object.keys(subTotals)
    .filter((c) => subTotals[c].d > 0)
    .map((c) => ({ name: c, pct: (subTotals[c].n / subTotals[c].d) * 100 }))
    .sort((a, b) => b.pct - a.pct);
  const best = scores[0];
  const worst = scores[scores.length - 1];
  const marks = ggMarks();
  const risk = scores.filter((s) => s.pct < marks.pass).length;
  const pass = scores.filter((s) => s.pct >= marks.pass).length;
  const motiv = ggMotiv(avgPct);
  const rossi = ggRossiMessage(avgPct, gD > 0, worst?.name, risk);
  if (ggIsBirthday()) rossi.text = "Gelukkige verjaardag! 🎉 " + rossi.text;
  const cc = ggCC(avgPct);
  const col = ggColor(avgPct);

  const summaryHTML = `
    <div class="gg-summary">
      <div class="gg-summary-top">
        <div class="gg-rossi${rossi.happy ? " happy" : ""}" title="Rossi" aria-hidden="true">${ggRossiSvg()}</div>
        <div class="gg-motiv">
          <div class="gg-motiv-main">${motiv.main}</div>
          <div class="gg-motiv-sub">${rossi.text}</div>
        </div>
        <div class="gg-avg-pill ${cc}">
          <span>Gemiddelde</span>
          <strong>${gD > 0 ? ggPct(gN, gD) : "—"}</strong>
        </div>
      </div>
      <div class="gg-stats">
        <div class="gg-stat">
          <div class="gg-stat-lbl">Totaal</div>
          <div class="gg-stat-val">${gD > 0 ? `${(Math.round(gN * 10) / 10).toFixed(1)} / ${(Math.round(gD * 10) / 10).toFixed(1)}` : "—"}</div>
          <div class="gg-stat-sub">punten</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Beste vak</div>
          <div class="gg-stat-val ok" title="${best?.name ?? ""}">${best?.name ?? "—"}</div>
          <div class="gg-stat-sub">${best ? best.pct.toFixed(1) + "%" : ""}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Zwakste vak</div>
          <div class="gg-stat-val low" title="${worst?.name ?? ""}">${worst?.name ?? "—"}</div>
          <div class="gg-stat-sub">${worst ? worst.pct.toFixed(1) + "%" : ""}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Vakken</div>
          <div class="gg-stat-val">${Object.keys(subTotals).length}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Voldoendes</div>
          <div class="gg-stat-val ok">${pass}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Risico</div>
          <div class="gg-stat-val ${risk > 0 ? "low" : "ok"}">${risk}</div>
          <div class="gg-stat-sub">&lt; ${marks.pass}%</div>
        </div>
      </div>
      <div class="gg-bar-row">
        <span class="gg-bar-pill ${cc}">${gD > 0 ? ggPct(gN, gD) : "—"} gemiddeld</span>
        <div class="gg-bar-wrap">
          <div class="gg-bar-fill" id="${barId}" style="width:0%;background:${col}"></div>
        </div>
      </div>
    </div>`;
  return { summaryHTML, avgPct };
}

function ggRenderPeriod(period, periodName) {
  const body = document.getElementById("gg-body");
  if (!body || !period) return;

  const { cards } = ggCourseCardsHTML(period);
  const subTotals = {};
  let tN = 0,
    tD = 0;
  for (const [course, results] of Object.entries(period)) {
    subTotals[course] = { n: 0, d: 0 };
    for (const r of results || []) {
      const m = r.desc.match(/^([\d,.]+)\/([\d,.]+)$/);
      if (!m) continue;
      const d = parseFloat(m[2].replace(",", "."));
      const n = ggPreviewNumerator(parseFloat(m[1].replace(",", ".")), d);
      subTotals[course].n += n;
      subTotals[course].d += d;
      tN += n;
      tD += d;
    }
  }
  const { summaryHTML } = ggSummaryHTML(subTotals, tN, tD, "gg-per-bar");

  body.innerHTML = `
    ${summaryHTML}
    <div class="gg-tools">
      <input class="gg-search" type="search" placeholder="Zoek een vak…" aria-label="Zoek een vak">
    </div>
    <div class="gg-cards">${cards}</div>
    ${ggPointsTableHTML(ggPointRows({ [periodName || "Periode"]: period }, periodName || "Periode"), "Punten van deze periode")}
  `;
  ggWirePointsTable(body, ggPointRows({ [periodName || "Periode"]: period }));

  requestAnimationFrame(() => {
    body.querySelectorAll(".gg-card-bar").forEach((el) => {
      el.style.width = (el.dataset.w || 0) + "%";
    });
    const perBar = document.getElementById("gg-per-bar");
    if (perBar) perBar.style.width = Math.min(tD > 0 ? (tN / tD) * 100 : 0, 100) + "%";
  });

  body.querySelector(".gg-search")?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    body.querySelectorAll(".gg-card").forEach((card) => {
      card.hidden = Boolean(q) && !(card.dataset.name || "").includes(q);
    });
  });
}

function ggBoot() {
  chrome.storage.local.get({ [GG_EXTENSION_ENABLED_KEY]: true }, (result) => {
    if (result[GG_EXTENSION_ENABLED_KEY] === false) return;
    ggExtensionEnabled = true;
    ggBootEnabled();
  });
}

function ggBootEnabled() {
  ggEnableSmartschoolPlusTheme();
  ggInjectStyle();
  ggBuildModal();
  document.addEventListener("gg-yalsify-open-help", () => {
    ggOpen();
    document.getElementById(GG_MODAL_ID)?.querySelector("#gg-help-trigger")?.click();
  });
  window.addEventListener("message", ggHandleGradeSyncMessage);
  chrome.storage.local.get(
    { [GG_PREVIEW_STORAGE_KEY]: "actual", [GG_SETTINGS_STORAGE_KEY]: null },
    (result) => {
      if (chrome.runtime.lastError) {
        console.error(
          "Yalsify kon de scorepreview-instelling niet laden:",
          chrome.runtime.lastError.message
        );
      } else if (["actual", "100", "0"].includes(result[GG_PREVIEW_STORAGE_KEY])) {
        ggScorePreview = result[GG_PREVIEW_STORAGE_KEY];
      }
      const saved = result[GG_SETTINGS_STORAGE_KEY];
      if (saved && typeof saved === "object") {
        const savedGradeColors = saved.gradeColors && typeof saved.gradeColors === "object"
          ? saved.gradeColors
          : {};
        ggGridSettings = {
          showStats: saved.showStats !== false,
          showCourses: saved.showCourses !== false,
          showPoints: saved.showPoints !== false,
          showScoreChips: saved.showScoreChips !== false,
          showProgress: saved.showProgress !== false,
          neutralGrades: saved.neutralGrades === true,
          gradeColors: Object.fromEntries(
            Object.entries(GG_DEFAULT_GRADE_COLORS).map(([key, fallback]) => [
              key,
              typeof savedGradeColors[key] === "string" && /^#[\da-f]{6}$/i.test(savedGradeColors[key])
                ? savedGradeColors[key]
                : fallback,
            ])
          ),
          passMark: ggClampMark(saved.passMark, 50),
          goodMark: ggClampMark(saved.goodMark, 70),
          density: ["comfortable", "compact"].includes(saved.density)
            ? saved.density
            : "comfortable",
          accent: ["blue", "green", "plum", "rose", "teal", "amber", "slate", "orange"].includes(
            saved.accent
          )
            ? saved.accent
            : "blue",
          sortOrder: ["date-desc", "date-asc", "course-asc", "score-desc", "score-asc"].includes(
            saved.sortOrder
          )
            ? saved.sortOrder
            : "date-desc",
        };
      }
      ggApplyGridSettings();
      ggInjectButton();
      ggLoad();
    }
  );
}

function ggEnableSmartschoolPlusTheme() {
  const body = document.body;
  if (!body || body.classList.contains("gg-smpp")) return;
  const rootStyle = getComputedStyle(document.documentElement);
  const hasSmartschoolPlusTokens = [
    "--color-accent",
    "--color-base00",
    "--color-base01",
  ].every((token) => rootStyle.getPropertyValue(token).trim());
  if (hasSmartschoolPlusTokens || body.classList.contains("smpp")) body.classList.add("gg-smpp");
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ggBoot);
else ggBoot();
