

"use strict";

const GT_BTN_ID = "gg-tools-btn";
const GT_ACTION = "gg-tools-panel";
const GT_MOD_ID = "gg-tools-modal";
const GT_STY_ID = "gg-tools-style";
const GT_NOTE_KEY = "gg_tools_note";
const GT_KNOWN = [
  "berichten",
  "resultaten",
  "tabel",
  "rapporten",
  "feedback",
  "planner",
  "formulieren",
  "forum",
  "intradesk",
];

function gtFindMenu() {
  for (const el of document.querySelectorAll("a,button")) {
    if (!GT_KNOWN.includes(el.textContent.trim().toLowerCase())) continue;
    let node = el.parentElement;
    for (let i = 0; i < 6; i++) {
      if (!node) break;
      if (GT_KNOWN.filter((k) => node.textContent.toLowerCase().includes(k)).length >= 3)
        return node;
      node = node.parentElement;
    }
  }
  return null;
}

function gtInjectBtn() {
  const menu = gtFindMenu();
  if (!menu || menu.querySelector(`[data-gg-tools-action="${GT_ACTION}"]`)) return;

  const tmplLink = menu.querySelector("a,button");
  const tmplLi = menu.querySelector("li");

  let li = tmplLi ? tmplLi.cloneNode(true) : document.createElement("li");
  let btn = li.querySelector("a,button");
  if (!btn && tmplLink) btn = tmplLink.cloneNode(true);
  if (!btn) {
    btn = document.createElement("a");
    btn.style.cssText =
      "display:flex;align-items:center;gap:8px;padding:4px 8px;cursor:pointer;background:transparent;border:none;color:inherit;font-size:14px;font-family:inherit;width:100%;text-align:left;text-decoration:none;";
  }

  if (!btn.parentElement) li.appendChild(btn);

  li.removeAttribute("id");
  li.setAttribute("data-id", GT_ACTION);
  li.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  btn.id = GT_BTN_ID;
  btn.setAttribute("href", `#${GT_ACTION}`);
  btn.setAttribute("data-href", `#${GT_ACTION}`);
  btn.setAttribute("data-id", GT_ACTION);
  btn.setAttribute("data-gg-tools-action", GT_ACTION);
  btn.removeAttribute("type");

  if (btn instanceof HTMLButtonElement) {
    const link = document.createElement("a");
    for (const attr of [...btn.attributes]) link.setAttribute(attr.name, attr.value);
    link.innerHTML = btn.innerHTML;
    btn.replaceWith(link);
    btn = link;
  }

  const textElements = [...btn.querySelectorAll("*")].filter(
    (el) =>
      !el.children.length &&
      el.textContent.trim() &&
      !["svg", "path", "circle", "rect", "line"].includes(el.tagName.toLowerCase())
  );
  btn.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) node.textContent = "";
  });
  if (textElements.length) {
    textElements[0].textContent = "Tools";
    textElements.slice(1).forEach((el) => {
      el.textContent = "";
    });
  } else {
    btn.appendChild(document.createTextNode("Tools"));
  }
  btn.querySelectorAll("img,svg").forEach((icon) => icon.remove());

  li.replaceChildren(btn);
  li.style.cssText += ";display:flex;align-items:center;gap:4px;";
  btn.style.cursor = "pointer";
  btn.style.flex = "1";

  menu.appendChild(li);
}

function gtHandleClick(e) {
  const btn = e.target.closest(`[data-gg-tools-action="${GT_ACTION}"]`);
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  gtOpen();
}

function gtInjectStyle() {
  if (document.getElementById(GT_STY_ID)) return;
  const s = document.createElement("style");
  s.id = GT_STY_ID;
  s.textContent = `
    @keyframes gt-bd-in  { from{opacity:0} to{opacity:1} }
    @keyframes gt-bd-out { from{opacity:1} to{opacity:0} }
    @keyframes gt-in  { from{opacity:0;transform:translate(-50%,-48%)} to{opacity:1;transform:translate(-50%,-50%)} }
    @keyframes gt-out { from{opacity:1;transform:translate(-50%,-50%)} to{opacity:0;transform:translate(-50%,-48%)} }

    #gt-bd {
      display:none;position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.3);
    }
    #gt-bd.gt-open { display:block;animation:gt-bd-in .18s ease forwards; }
    #gt-bd.gt-out  { animation:gt-bd-out .14s ease forwards; }

    #${GT_MOD_ID} {
      display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
      z-index:99999;width:480px;max-width:96vw;max-height:92vh;
      flex-direction:column;background:#fff;border-radius:4px;overflow:hidden;
      box-shadow:0 2px 14px rgba(0,0,0,.13);
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    #${GT_MOD_ID}.gt-open { display:flex;animation:gt-in .18s ease forwards; }
    #${GT_MOD_ID}.gt-out  { animation:gt-out .14s ease forwards; }

    /* Header */
    .gt-hd {
      display:flex;align-items:center;gap:10px;
      padding:12px 16px;border-bottom:1px solid #e8e8e8;flex-shrink:0;
    }
    .gt-hd-logo { width:22px;height:22px;flex-shrink:0;display:block; }
    .gt-hd-title { flex:1;font-size:.88rem;font-weight:600;color:#333; }
    .gt-x {
      width:26px;height:26px;border:1px solid #ddd;border-radius:4px;
      background:#fff;color:#888;cursor:pointer;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .gt-x:hover { background:#f5f5f5;border-color:#bbb;color:#333; }

    /* Tab bar */
    .gt-tabs {
      display:flex;gap:2px;padding:8px 16px 0;
      border-bottom:1px solid #e8e8e8;flex-shrink:0;background:#fafafa;
    }
    .gt-tab {
      padding:6px 14px;border:1px solid transparent;border-bottom:none;
      border-radius:4px 4px 0 0;background:transparent;
      color:#666;font-size:.78rem;font-weight:500;cursor:pointer;
      font-family:inherit;margin-bottom:-1px;position:relative;
    }
    .gt-tab:hover { background:#f0f0f0;color:#333; }
    .gt-tab.gt-active {
      background:#fff;border-color:#e8e8e8;color:#333;font-weight:600;
      border-bottom-color:#fff;
    }

    /* Body */
    .gt-body { flex:1;overflow:auto;min-height:0; }
    .gt-panel { display:none;padding:16px; }
    .gt-panel.gt-show { display:block; }

    /* ── Calculator ── */
    .gt-calc {
      background:#f8f8f8;border:1px solid #e4e4e4;border-radius:4px;overflow:hidden;
    }
    .gt-calc-display {
      background:#fff;border-bottom:1px solid #e4e4e4;
      padding:10px 14px;text-align:right;
    }
    .gt-calc-expr {
      font-size:.72rem;color:#aaa;min-height:1.2em;word-break:break-all;margin-bottom:2px;
    }
    .gt-calc-val {
      font-size:1.8rem;font-weight:300;color:#333;word-break:break-all;line-height:1.1;
    }
    .gt-calc-grid {
      display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#e4e4e4;
    }
    .gt-calc-btn {
      background:#fff;border:none;padding:0;height:52px;
      font-size:.95rem;font-weight:500;color:#333;cursor:pointer;font-family:inherit;
    }
    .gt-calc-btn:hover  { background:#f0f0f0; }
    .gt-calc-btn:active { background:#e8e8e8; }
    .gt-calc-btn.op  { background:#f5f5f5;color:#555; }
    .gt-calc-btn.op:hover { background:#ebebeb; }
    .gt-calc-btn.eq  { background:#333;color:#fff; }
    .gt-calc-btn.eq:hover { background:#222; }
    .gt-calc-btn.ac  { color:#c0392b; }
    .gt-calc-btn.span2 { grid-column:span 2; }

    /* ── Notepad ── */
    .gt-note-toolbar {
      display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px;
    }
    .gt-note-btn {
      padding:5px 12px;border:1px solid #ddd;border-radius:4px;
      background:#fff;color:#555;font-size:.74rem;font-weight:500;
      cursor:pointer;font-family:inherit;
    }
    .gt-note-btn:hover { background:#f5f5f5;border-color:#bbb; }
    .gt-note-btn.save { background:#333;color:#fff;border-color:#333; }
    .gt-note-btn.save:hover { background:#111; }
    .gt-note-area {
      width:100%;height:280px;box-sizing:border-box;
      border:1px solid #ddd;border-radius:4px;padding:10px 12px;
      font-family:'Segoe UI',Arial,sans-serif;font-size:.85rem;
      line-height:1.6;color:#333;background:#fff;resize:vertical;outline:none;
    }
    .gt-note-area:focus { border-color:#555; }
    .gt-note-status { font-size:.68rem;color:#aaa;margin-top:5px;text-align:right;min-height:1em; }

    /* ── Timer ── */
    .gt-timer {
      display:flex;flex-direction:column;align-items:center;gap:16px;padding:8px 0;
    }
    .gt-timer-display {
      font-size:3.2rem;font-weight:200;letter-spacing:.05em;color:#333;
      font-variant-numeric:tabular-nums;line-height:1;
    }
    .gt-timer-display.running { color:#1c7045; }
    .gt-timer-display.done    { color:#a52d38; }
    .gt-timer-inputs { display:flex;align-items:center;gap:8px; }
    .gt-timer-field { display:flex;flex-direction:column;align-items:center;gap:4px; }
    .gt-timer-field label { font-size:.65rem;color:#aaa;font-weight:600; }
    .gt-timer-input {
      width:60px;height:38px;text-align:center;
      border:1px solid #ddd;border-radius:4px;
      font-size:1.1rem;font-weight:500;color:#333;font-family:inherit;
      outline:none;background:#fff;
    }
    .gt-timer-input:focus { border-color:#555; }
    .gt-timer-sep { font-size:1.4rem;font-weight:300;color:#ccc;margin-top:12px; }
    .gt-timer-btns { display:flex;gap:8px; }
    .gt-timer-btn {
      padding:8px 20px;border:1px solid #ddd;border-radius:4px;
      background:#fff;color:#333;font-size:.82rem;font-weight:600;
      cursor:pointer;font-family:inherit;min-width:80px;text-align:center;
    }
    .gt-timer-btn:hover { background:#f5f5f5;border-color:#bbb; }
    .gt-timer-btn.start { background:#333;color:#fff;border-color:#333; }
    .gt-timer-btn.start:hover { background:#111; }
    .gt-timer-btn.reset { color:#888; }
    .gt-timer-label { font-size:.72rem;color:#aaa;min-height:1em; }
  `;
  document.head.appendChild(s);
}

function gtBuild() {
  if (document.getElementById(GT_MOD_ID)) return;

  const bd = document.createElement("div");
  bd.id = "gt-bd";
  bd.addEventListener("click", gtClose);
  document.body.appendChild(bd);

  const m = document.createElement("div");
  m.id = GT_MOD_ID;
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.setAttribute("aria-label", "Tools");
  m.innerHTML = `
    <div class="gt-hd">
      <img class="gt-hd-logo" src="${chrome.runtime.getURL("images/icon_48.png")}" alt="Yalsify">
      <div class="gt-hd-title">Yalsify &middot; Tools</div>
      <button class="gt-x" id="gt-x" aria-label="Sluiten">
        <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
          <line x1="1" y1="1" x2="8" y2="8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="8" y1="1" x2="1" y2="8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <div class="gt-tabs" role="tablist">
      <button class="gt-tab gt-active" data-tab="calc"  role="tab" aria-selected="true" >🧮 Rekenmachine</button>
      <button class="gt-tab"           data-tab="note"  role="tab" aria-selected="false">📝 Notitieblok</button>
      <button class="gt-tab"           data-tab="timer" role="tab" aria-selected="false">⏱ Timer</button>
    </div>

    <div class="gt-body">
      <div class="gt-panel gt-show" id="gt-panel-calc">
        <div class="gt-calc">
          <div class="gt-calc-display">
            <div class="gt-calc-expr" id="gt-expr"></div>
            <div class="gt-calc-val"  id="gt-val">0</div>
          </div>
          <div class="gt-calc-grid" id="gt-calc-grid"></div>
        </div>
      </div>

      <div class="gt-panel" id="gt-panel-note">
        <div class="gt-note-toolbar">
          <button class="gt-note-btn" id="gt-note-clear">Wissen</button>
          <button class="gt-note-btn save" id="gt-note-save">Opslaan</button>
        </div>
        <textarea class="gt-note-area" id="gt-note" placeholder="Schrijf hier je notities…" spellcheck="true"></textarea>
        <div class="gt-note-status" id="gt-note-status"></div>
      </div>

      <div class="gt-panel" id="gt-panel-timer">
        <div class="gt-timer">
          <div class="gt-timer-display" id="gt-timer-disp">00:00:00</div>
          <div class="gt-timer-inputs">
            <div class="gt-timer-field">
              <label for="gt-t-h">Uur</label>
              <input class="gt-timer-input" id="gt-t-h" type="number" min="0" max="23" value="0">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="gt-t-m">Min</label>
              <input class="gt-timer-input" id="gt-t-m" type="number" min="0" max="59" value="5">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="gt-t-s">Sec</label>
              <input class="gt-timer-input" id="gt-t-s" type="number" min="0" max="59" value="0">
            </div>
          </div>
          <div class="gt-timer-btns">
            <button class="gt-timer-btn start" id="gt-timer-start">Start</button>
            <button class="gt-timer-btn reset" id="gt-timer-reset">Reset</button>
          </div>
          <div class="gt-timer-label" id="gt-timer-lbl"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(m);

  m.querySelector("#gt-x").addEventListener("click", gtClose);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") gtClose();
  });

  m.querySelectorAll(".gt-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      m.querySelectorAll(".gt-tab").forEach((t) => {
        t.classList.remove("gt-active");
        t.setAttribute("aria-selected", "false");
      });
      m.querySelectorAll(".gt-panel").forEach((p) => p.classList.remove("gt-show"));
      tab.classList.add("gt-active");
      tab.setAttribute("aria-selected", "true");
      m.querySelector(`#gt-panel-${tab.dataset.tab}`)?.classList.add("gt-show");
    });
  });

  gtBuildCalc(m);
  gtBuildNote(m);
  gtBuildTimer(m);
}

let gtCalcExpr = "";
let gtCalcVal = "0";
let gtCalcJustEvaled = false;

const GT_CALC_BUTTONS = [
  { label: "AC", cls: "ac", action: "ac" },
  { label: "\u00b1", cls: "op", action: "negate" },
  { label: "%", cls: "op", action: "pct" },
  { label: "\u00f7", cls: "op", action: "op", val: "/" },
  { label: "7", cls: "", action: "num", val: "7" },
  { label: "8", cls: "", action: "num", val: "8" },
  { label: "9", cls: "", action: "num", val: "9" },
  { label: "\u00d7", cls: "op", action: "op", val: "*" },
  { label: "4", cls: "", action: "num", val: "4" },
  { label: "5", cls: "", action: "num", val: "5" },
  { label: "6", cls: "", action: "num", val: "6" },
  { label: "\u2212", cls: "op", action: "op", val: "-" },
  { label: "1", cls: "", action: "num", val: "1" },
  { label: "2", cls: "", action: "num", val: "2" },
  { label: "3", cls: "", action: "num", val: "3" },
  { label: "+", cls: "op", action: "op", val: "+" },
  { label: "0", cls: "span2", action: "num", val: "0" },
  { label: ",", cls: "", action: "dot" },
  { label: "=", cls: "eq", action: "eval" },
];

function gtBuildCalc(m) {
  const grid = m.querySelector("#gt-calc-grid");
  GT_CALC_BUTTONS.forEach((b) => {
    const btn = document.createElement("button");
    btn.className = "gt-calc-btn " + b.cls;
    btn.textContent = b.label;
    btn.type = "button";
    btn.addEventListener("click", () => gtCalcPress(b, m));
    grid.appendChild(btn);
  });
}

function gtCalcPress(b, m) {
  const valEl = m.querySelector("#gt-val");
  const exprEl = m.querySelector("#gt-expr");

  if (b.action === "ac") {
    gtCalcExpr = "";
    gtCalcVal = "0";
    gtCalcJustEvaled = false;
    exprEl.textContent = "";
  } else if (b.action === "num") {
    if (gtCalcJustEvaled) {
      gtCalcExpr = "";
      gtCalcJustEvaled = false;
    }
    gtCalcVal = gtCalcVal === "0" ? b.val : gtCalcVal + b.val;
    if (gtCalcVal.length > 14) gtCalcVal = gtCalcVal.slice(0, 14);
  } else if (b.action === "dot") {
    if (gtCalcJustEvaled) {
      gtCalcExpr = "";
      gtCalcVal = "0";
      gtCalcJustEvaled = false;
    }
    if (!gtCalcVal.includes(".")) gtCalcVal += ".";
  } else if (b.action === "op") {
    gtCalcExpr = (gtCalcExpr || gtCalcVal) + " " + b.val + " ";
    gtCalcVal = "0";
    gtCalcJustEvaled = false;
    exprEl.textContent = gtCalcExpr;
  } else if (b.action === "negate") {
    gtCalcVal = gtCalcVal.startsWith("-")
      ? gtCalcVal.slice(1)
      : gtCalcVal === "0"
        ? "0"
        : "-" + gtCalcVal;
  } else if (b.action === "pct") {
    const n = parseFloat(gtCalcVal.replace(",", "."));
    gtCalcVal = isNaN(n) ? "0" : String(n / 100);
  } else if (b.action === "eval") {
    const raw = (gtCalcExpr + gtCalcVal).replace(/,/g, ".");
    exprEl.textContent = gtCalcExpr + gtCalcVal + " =";
    try {
      if (!/^[\d\s+\-*/().]+$/.test(raw)) throw new Error("unsafe");
      const result = Function('"use strict";return(' + raw + ")")();
      if (!isFinite(result)) throw new Error("infinite");
      gtCalcVal = String(Math.round(result * 1e10) / 1e10);
    } catch {
      gtCalcVal = "Fout";
    }
    gtCalcExpr = "";
    gtCalcJustEvaled = true;
  }

  valEl.textContent = gtCalcVal.replace(".", ",");
}

function gtBuildNote(m) {
  const area = m.querySelector("#gt-note");
  const status = m.querySelector("#gt-note-status");

  chrome.storage.local.get({ [GT_NOTE_KEY]: "" }, (r) => {
    area.value = r[GT_NOTE_KEY] || "";
  });

  m.querySelector("#gt-note-save").addEventListener("click", () => {
    chrome.storage.local.set({ [GT_NOTE_KEY]: area.value }, () => {
      status.textContent = "Opgeslagen";
      setTimeout(() => {
        status.textContent = "";
      }, 2000);
    });
  });

  m.querySelector("#gt-note-clear").addEventListener("click", () => {
    if (!area.value || confirm("Notities wissen?")) {
      area.value = "";
      chrome.storage.local.set({ [GT_NOTE_KEY]: "" });
      status.textContent = "";
    }
  });

  let gtNoteTimer = null;
  area.addEventListener("input", () => {
    clearTimeout(gtNoteTimer);
    status.textContent = "…";
    gtNoteTimer = setTimeout(() => {
      chrome.storage.local.set({ [GT_NOTE_KEY]: area.value }, () => {
        status.textContent = "Automatisch opgeslagen";
        setTimeout(() => {
          status.textContent = "";
        }, 1500);
      });
    }, 1500);
  });
}

let gtTimerInterval = null;
let gtTimerRemaining = 0;
let gtTimerRunning = false;

function gtBuildTimer(m) {
  const disp = m.querySelector("#gt-timer-disp");
  const startBtn = m.querySelector("#gt-timer-start");
  const resetBtn = m.querySelector("#gt-timer-reset");
  const lbl = m.querySelector("#gt-timer-lbl");

  function gtTimerUpdate() {
    const h = Math.floor(gtTimerRemaining / 3600);
    const min = Math.floor((gtTimerRemaining % 3600) / 60);
    const s = gtTimerRemaining % 60;
    disp.textContent =
      String(h).padStart(2, "0") +
      ":" +
      String(min).padStart(2, "0") +
      ":" +
      String(s).padStart(2, "0");
  }

  function gtTimerReadInputs() {
    const h = parseInt(m.querySelector("#gt-t-h").value) || 0;
    const min = parseInt(m.querySelector("#gt-t-m").value) || 0;
    const s = parseInt(m.querySelector("#gt-t-s").value) || 0;
    return h * 3600 + min * 60 + s;
  }

  startBtn.addEventListener("click", () => {
    if (gtTimerRunning) {
      clearInterval(gtTimerInterval);
      gtTimerInterval = null;
      gtTimerRunning = false;
      startBtn.textContent = "Hervatten";
      startBtn.classList.add("start");
      lbl.textContent = "Gepauzeerd";
      disp.classList.remove("running", "done");
      return;
    }

    if (!gtTimerRemaining) {
      gtTimerRemaining = gtTimerReadInputs();
      if (!gtTimerRemaining) {
        lbl.textContent = "Stel een tijd in.";
        return;
      }
    }

    gtTimerRunning = true;
    startBtn.textContent = "Pauzeren";
    startBtn.classList.add("start");
    disp.classList.add("running");
    disp.classList.remove("done");
    lbl.textContent = "";
    gtTimerUpdate();

    gtTimerInterval = setInterval(() => {
      gtTimerRemaining--;
      gtTimerUpdate();
      if (gtTimerRemaining <= 0) {
        clearInterval(gtTimerInterval);
        gtTimerInterval = null;
        gtTimerRunning = false;
        gtTimerRemaining = 0;
        disp.classList.remove("running");
        disp.classList.add("done");
        startBtn.textContent = "Start";
        lbl.textContent = "Tijd is om!";
      }
    }, 1000);
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(gtTimerInterval);
    gtTimerInterval = null;
    gtTimerRunning = false;
    gtTimerRemaining = 0;
    startBtn.textContent = "Start";
    startBtn.classList.add("start");
    disp.classList.remove("running", "done");
    lbl.textContent = "";
    gtTimerUpdate();
  });
}

function gtOpen() {
  const m = document.getElementById(GT_MOD_ID);
  const bd = document.getElementById("gt-bd");
  if (!m) return;
  m.classList.remove("gt-out");
  bd.classList.remove("gt-out");
  m.classList.add("gt-open");
  bd.classList.add("gt-open");
  document.body.style.overflow = "hidden";
}

function gtClose() {
  const m = document.getElementById(GT_MOD_ID);
  const bd = document.getElementById("gt-bd");
  if (!m || !m.classList.contains("gt-open")) return;
  m.classList.add("gt-out");
  bd.classList.add("gt-out");
  setTimeout(() => {
    m.classList.remove("gt-open", "gt-out");
    bd.classList.remove("gt-open", "gt-out");
    document.body.style.overflow = "";
  }, 150);
}

function gtBoot() {
  gtInjectStyle();
  gtBuild();
  document.addEventListener("click", gtHandleClick, true);
  gtInjectBtn();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gtBoot);
else gtBoot();

new MutationObserver(() => {
  gtInjectBtn();
}).observe(document.body, { childList: true, subtree: true });
