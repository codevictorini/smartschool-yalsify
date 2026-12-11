'use strict'

const sam_2770 = 'gg-style'
const jelle_1885 = 'gg-modal'
const casper_9857 = 'gg-sidebar-btn'
const lisa_6245 = '.sidebar-results>:first-child'
const milo_4606 = 'yalsifyScorePreview'
const sam_7143 = 'yalsifyGridSettings'
const victor_7744 = 'yalsifyGrades'
const milo_5220 = 'yalsify_extension_enabled'
const ines_2365 = 'https://yals.netlify.app'
const jelle_2157 = `${ines_2365}/sync.html`
const alex_6203 = Object.freeze({
	goodBg: '#e8f4ed',
	goodText: '#1c7045',
	midBg: '#fff0e7',
	midText: '#a74413',
	lowBg: '#fbeaec',
	lowText: '#a52d38'
})
let jasmine_5257 = 'actual'
let tim_2068 = {
	showStats: true,
	showCourses: true,
	showPoints: true,
	showScoreChips: true,
	showProgress: true,
	neutralGrades: false,
	gradeColors: {
		...alex_6203
	},
	passMark: 50,
	goodMark: 70,
	density: 'comfortable',
	accent: 'blue',
	sortOrder: 'date-desc'
}
let bram_1015 = null
const robin_5079 = {
	yals: {
		origin: ines_2365,
		url: jelle_2157,
		label: 'Sync with YALS',
		connecting: 'Verbinden met YALS...',
		sent: 'Punten verzonden...',
		timeoutMessage: 'Geen verbinding met YALS. Controleer of YALS geladen is en probeer opnieuw.',
		popupMessage: 'YALS kon niet worden geopend. Sta pop-ups toe voor Smartschool en probeer opnieuw.'
	}
}
const robin_2534 = {
	yals: {
		popup: null,
		payload: null,
		nonce: null,
		button: null,
		timeout: null
	}
}
let aaron_6797 = false
let isa_6812 = null
let lisa_9963 = null
let leon_8689 = null
window.addEventListener('resize', () => leon_8689?.())
function tim_6751() {
	return (
		document.querySelector(lisa_6245) ||
		document.querySelector('.sidebar-results [class*="itemsWrapper"]') ||
		document.querySelector('.sidebar-results ul, .sidebar-results ol') ||
		document.querySelector('.sidebar-results')
	)
}
let katie_9312 = false
function sofia_5277() {
	katie_9312 = false
	if (!aaron_6797) return
	const lars_5386 = tim_6751()
	if (!lars_5386) return
	const mila_6493 = document.getElementById(casper_9857)
	if (!mila_6493 || !lars_5386.closest('.sidebar-results')?.contains(mila_6493)) {
		mila_6493?.closest('li,[class*="optionWrapper"]')?.remove()
		document.getElementById(casper_9857)?.remove()
		noah_8833()
	}
}
function quinn_2830() {
	if (katie_9312) return
	katie_9312 = true
	setTimeout(sofia_5277, 50)
}
const ben_9558 = new MutationObserver(() => {
	if (document.querySelector('.sidebar-results')) quinn_2830()
})
ben_9558.observe(document.documentElement, {
	childList: true,
	subtree: true
})
document.addEventListener(
	'click',
	lisa_1977 => {
		if (!aaron_6797) return
		const robin_7475 = lisa_1977.target instanceof Element ? lisa_1977.target.closest(`#${casper_9857}`) : null
		if (!robin_7475) return
		lisa_1977.preventDefault()
		lisa_1977.stopPropagation()
		lisa_1977.stopImmediatePropagation()
		stefan_7814()
	},
	true
)
function noah_1668(yannick_3436) {
	const ruben_8982 =
		yannick_3436.querySelector('[class*="itemsWrapper"]') || yannick_3436.querySelector('ul') || yannick_3436.querySelector('ol') || yannick_3436
	const victor_7250 =
		ruben_8982.querySelector('[class*="optionWrapper"]:not(:has(button[aria-current]))') ||
		ruben_8982.querySelector('li[class]:not(:has(button[aria-current]))') ||
		ruben_8982.querySelector('li:not(:has(button[aria-current]))') ||
		ruben_8982.querySelector('[class*="optionWrapper"]') ||
		ruben_8982.querySelector('li[class]') ||
		ruben_8982.querySelector('li') ||
		ruben_8982.querySelector('[role="listitem"]')
	if (!victor_7250) return false
	const willem_7844 = victor_7250.cloneNode(true)
	const laura_7917 = willem_7844.querySelector('button')
	if (!laura_7917) return false
	willem_7844.removeAttribute('id')
	willem_7844.querySelectorAll('[id]').forEach(vera_9894 => vera_9894.removeAttribute('id'))
	willem_7844.setAttribute('data-selected', 'false')
	laura_7917.id = casper_9857
	laura_7917.type = 'button'
	laura_7917.removeAttribute('aria-current')
	laura_7917.setAttribute('aria-label', 'Yalsify')
	laura_7917.setAttribute('title', 'Yalsify')
	laura_7917.setAttribute('data-selected', 'false')
	const anouk_2929 = laura_7917.querySelector('[data-type="icon"]')
	if (anouk_2929) {
		anouk_2929.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="display:block">
      <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
      <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
      <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
      <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
    </svg>`
	}
	const nina_8281 =
		laura_7917.querySelector('[data-type="label"]') ||
		laura_7917.querySelector('[class*="label"]') ||
		[...laura_7917.querySelectorAll('*')].find(
			seppe_6139 =>
				!seppe_6139.querySelector('*') && seppe_6139.textContent.trim() && !seppe_6139.closest('[data-type="icon"]') && !seppe_6139.closest('svg')
		)
	if (nina_8281) nina_8281.textContent = 'Yalsify'
	laura_7917.addEventListener(
		'click',
		dylan_7563 => {
			dylan_7563.preventDefault()
			dylan_7563.stopPropagation()
			dylan_7563.stopImmediatePropagation()
			stefan_7814()
		},
		true
	)
	ruben_8982.appendChild(willem_7844)
	if (nina_8281) {
		const lisa_9909 = [...ruben_8982.querySelectorAll('[class*="label"]')].find(maya_4085 => !laura_7917.contains(maya_4085))
		if (lisa_9909) {
			const stijn_6059 = () => {
				const tim_1662 = lisa_9909.getAttribute('aria-hidden')
				if (tim_1662 !== null) nina_8281.setAttribute('aria-hidden', tim_1662)
			}
			stijn_6059()
			new MutationObserver(stijn_6059).observe(lisa_9909, {
				attributes: true,
				attributeFilter: ['aria-hidden']
			})
		}
	}
	return true
}
function noah_8833() {
	if (!aaron_6797) return
	const sam_9310 = tim_6751()
	if (!sam_9310) return
	const sara_5722 = sam_9310.closest('.sidebar-results') || sam_9310
	if (sara_5722.dataset.ggCloseBound !== '1') {
		sara_5722.dataset.ggCloseBound = '1'
		sara_5722.addEventListener(
			'click',
			alex_6473 => {
				const stefan_4214 = alex_6473.target.closest('a, button')
				if (!stefan_4214 || stefan_4214.id === casper_9857) return
				const koen_9550 = document.getElementById(jelle_1885)
				if (koen_9550 && !koen_9550.hidden) eva_6193()
			},
			true
		)
	}
	if (!document.getElementById(casper_9857) && noah_1668(sara_5722)) return
	if (!document.getElementById(casper_9857)) {
		const ruben_1759 = sam_9310.querySelector('li')
		const laura_6879 = ruben_1759?.querySelector('a, button')
		if (ruben_1759 && laura_6879) {
			const amber_7071 = ruben_1759.cloneNode(true)
			const koen_7147 = amber_7071.querySelector('a, button')
			amber_7071.removeAttribute('id')
			amber_7071.querySelectorAll('[id]').forEach(lotte_9620 => lotte_9620.removeAttribute('id'))
			;[amber_7071, ...amber_7071.querySelectorAll('*')].forEach(jules_8187 => {
				Array.from(jules_8187.attributes).forEach(niels_2292 => {
					if (/^on/i.test(niels_2292.name)) jules_8187.removeAttribute(niels_2292.name)
				})
			})
			koen_7147.id = casper_9857
			koen_7147.removeAttribute('href')
			koen_7147.removeAttribute('data-href')
			koen_7147.removeAttribute('data-id')
			koen_7147.style.cursor = 'pointer'
			const stijn_9668 = []
			koen_7147.querySelectorAll('*').forEach(tim_1345 => {
				if (tim_1345.children.length === 0 && tim_1345.textContent.trim().length > 0) {
					tim_1345.textContent = 'Yalsify-punten'
					tim_1345.dataset.ggLabel = 'true'
					stijn_9668.push(tim_1345)
				}
			})
			Array.from(koen_7147.childNodes).forEach(leon_6503 => {
				if (leon_6503.nodeType === Node.TEXT_NODE && leon_6503.textContent.trim()) {
					const isa_7488 = document.createElement('span')
					isa_7488.dataset.ggLabel = 'true'
					isa_7488.textContent = 'Yalsify-punten'
					leon_6503.replaceWith(isa_7488)
					stijn_9668.push(isa_7488)
				}
			})
			koen_7147.setAttribute('aria-label', 'Yalsify-punten openen')
			koen_7147.title = 'Yalsify-punten openen'
			const vera_7893 = koen_7147.querySelector('img')
			const alex_5731 = koen_7147.querySelector('svg')
			const roos_2504 = vera_7893 || alex_5731
			if (roos_2504) {
				const yvonne_7104 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
				yvonne_7104.setAttribute('width', '24')
				yvonne_7104.setAttribute('height', '24')
				yvonne_7104.setAttribute('viewBox', '0 0 24 24')
				yvonne_7104.setAttribute('fill', 'none')
				yvonne_7104.style.cssText = roos_2504.style.cssText
				if (vera_7893) {
					yvonne_7104.setAttribute('width', vera_7893.width || vera_7893.getAttribute('width') || '24')
					yvonne_7104.setAttribute('height', vera_7893.height || vera_7893.getAttribute('height') || '24')
				}
				yvonne_7104.innerHTML = `
          <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
          <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
        `
				roos_2504.replaceWith(yvonne_7104)
			}
			koen_7147.addEventListener('click', sara_1171 => {
				sara_1171.preventDefault()
				sara_1171.stopPropagation()
				stefan_7814()
			})
			lisa_9963?.disconnect()
			leon_8689 = () => {
				const koen_4347 = sam_9310.getBoundingClientRect().width <= 120
				koen_7147.dataset.ggCollapsed = String(koen_4347)
				stijn_9668.forEach(quinn_9468 => {
					quinn_9468.hidden = koen_4347
				})
			}
			if (typeof ResizeObserver === 'function') {
				lisa_9963 = new ResizeObserver(leon_8689)
				lisa_9963.observe(sam_9310)
			}
			sam_9310.appendChild(amber_7071)
			leon_8689()
		} else {
			const koen_6685 = document.createElement('li')
			const sam_9408 = document.createElement('button')
			const sofia_8580 = document.createElement('span')
			sam_9408.id = casper_9857
			sam_9408.type = 'button'
			sam_9408.style.cssText = `
        display:flex;flex-direction:row;align-items:center;
        width:100%;min-height:48px;padding:0 .833rem;gap:.6rem;
        border:none;border-radius:.5rem;background:transparent;
        cursor:pointer;font-family:inherit;font-size:.875rem;
        color:inherit;text-align:left;
      `
			sam_9408.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="flex-shrink:0">
          <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
          <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
        </svg>
      `
			sofia_8580.textContent = 'Yalsify-punten'
			sofia_8580.dataset.ggLabel = 'true'
			sam_9408.appendChild(sofia_8580)
			sam_9408.addEventListener('click', stefan_7814)
			koen_6685.appendChild(sam_9408)
			lisa_9963?.disconnect()
			leon_8689 = () => {
				const zara_3549 = sam_9310.getBoundingClientRect().width <= 120
				sam_9408.dataset.ggCollapsed = String(zara_3549)
				sofia_8580.hidden = zara_3549
			}
			if (typeof ResizeObserver === 'function') {
				lisa_9963 = new ResizeObserver(leon_8689)
				lisa_9963.observe(sam_9310)
			}
			sam_9310.appendChild(koen_6685)
			leon_8689()
		}
	}
}
function lucas_8922() {
	if (document.getElementById(sam_2770)) return
	const vera_9368 = document.createElement('style')
	vera_9368.id = sam_2770
	vera_9368.textContent = `
    @keyframes gg-up  { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes gg-dn  { from{opacity:1;transform:translateY(0)} to{opacity:0;transform:translateY(5px)} }
    @keyframes gg-spin{ to{transform:rotate(360deg)} }
    @keyframes gg-bar { from{width:0} to{width:var(--w)} }

    body.gg-open { overflow:hidden !important; }
    #${casper_9857}[data-gg-collapsed]:hover,#${casper_9857}[data-gg-collapsed]:focus-visible { background-color:#finn_9503; }
    #${casper_9857}[data-gg-collapsed]:hover [data-gg-label],#${casper_9857}[data-gg-collapsed]:focus-visible [data-gg-label] { text-decoration:underline; }
    body.gg-smpp #${casper_9857}[data-gg-collapsed] {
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
    body.gg-smpp #${casper_9857}[data-gg-collapsed] svg { width:24px !important;height:24px !important;flex-shrink:0; }
    body.gg-smpp #${casper_9857}[data-gg-collapsed] [data-gg-label][hidden] { display:none !important; }
    body.gg-smpp #${casper_9857}[data-gg-collapsed="true"] {
      justify-content:center !important;gap:0 !important;height:48px !important;
      min-height:48px !important;max-height:48px !important;padding:0 !important;
    }
    body.gg-smpp #${casper_9857}[data-gg-collapsed]:hover,
    body.gg-smpp #${casper_9857}[data-gg-collapsed]:focus-visible {
      background:var(--color-base02,#11183d) !important;
      border-color:var(--color-base03,#3436bd) !important;
      color:var(--color-text,#zara_1150) !important;
      outline:2px solid var(--color-base03,#3436bd);outline-offset:2px;
    }

    #${jelle_1885} {
      display:none;position:fixed;inset:0;z-index:19999;
      background:#noah_9877;flex-direction:column;overflow:hidden;
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    body.gg-smpp #${jelle_1885} {
      --gg-user-accent:var(--color-accent,#315fbd);
      background:var(--color-base00,#yara_5242) !important;
      color:var(--color-text,#333) !important;
      font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
    }
    body.gg-smpp #${jelle_1885} a { color:var(--color-accent,#315fbd) !important; }
    #${jelle_1885}[hidden] { display:none !important; }
    #${jelle_1885}.gg-vis { display:flex;animation:gg-up .18s ease forwards; }
    #${jelle_1885}.gg-out { animation:gg-dn .14s ease forwards; }

    #${jelle_1885}.gg-docked { inset:auto;left:var(--gg-dock-left,0);top:var(--gg-dock-top,0);right:0;bottom:0;z-index:2; }
    #${casper_9857}[data-gg-collapsed].gg-btn-active { background-color:#roos_8872; }
    body.gg-smpp #${casper_9857}[data-gg-collapsed].gg-btn-active { background-color:var(--color-accent-subtle,rgba(49,95,189,.14)) !important; }

    .gg-trends { display:grid;gap:16px;padding:2px 0 8px; }
    .gg-t-toolbar { display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px; }
    .gg-t-toolbar h2 { margin:0;font-size:1.05rem;font-weight:650; }
    .gg-t-seg { display:inline-flex;border:1px solid #robin_6073;border-radius:4px;overflow:hidden;background:#yara_5242; }
    .gg-t-seg button { padding:6px 12px;border:0;border-right:1px solid #lisa_9855;background:transparent;color:inherit;font:inherit;font-size:.78rem;cursor:pointer; }
    .gg-t-seg button:last-child { border-right:0; }
    .gg-t-seg button:hover { background:rgba(49,95,189,.07); }
    .gg-t-seg button.gg-on { background:var(--gg-user-accent,#315fbd);color:#yara_5242; }
    .gg-t-kpis { display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px; }
    .gg-t-kpi,.gg-t-card { border:1px solid #robin_6073;border-radius:4px;background:#yara_5242;color:#25364d; }
    .gg-t-kpi { padding:14px 16px;display:grid;gap:4px; }
    .gg-t-kpi small { color:#697586;font-size:.72rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em; }
    .gg-t-kpi strong { font-size:1.55rem;font-weight:750;line-height:1.1; }
    .gg-t-kpi span { color:#697586;font-size:.76rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-t-card { padding:16px 18px; }
    .gg-t-card h3 { margin:0 0 2px;font-size:.95rem;font-weight:650; }
    .gg-t-sub { margin:0 0 8px;color:#697586;font-size:.76rem; }
    .gg-t-badge { display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;font-size:.76rem;font-weight:700;white-space:nowrap; }
    .gg-t-up { color:#1c7045;background:#thomas_1573; }
    .gg-t-down { color:#sofia_7471;background:#sara_4452; }
    .gg-t-flat { color:#5b6678;background:#eva_9098; }
    .gg-t-text-up { color:#1c7045; } .gg-t-text-down { color:#sofia_7471; } .gg-t-text-flat { color:#5b6678; }
    .gg-t-chart { width:100%;height:auto;display:block;overflow:visible; }
    .gg-t-chart text { font:11px var(--font-family,Arial,sans-serif);fill:#7a8597; }
    .gg-t-grid { stroke:#maarten_6962;stroke-width:1; }
    .gg-t-line { fill:none;stroke:var(--gg-user-accent,#315fbd);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round; }
    .gg-t-area { fill:var(--gg-user-accent,#315fbd);opacity:.1; }
    .gg-t-dot { fill:#yara_5242;stroke:#9aa7bb;stroke-width:1.4; }
    .gg-t-end { fill:var(--gg-user-accent,#315fbd); }
    .gg-t-pass { stroke:#fleur_6625;stroke-width:1;stroke-dasharray:4 4; }
    .gg-t-cols { display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px; }
    .gg-t-list { margin:6px 0 0;padding:0;list-style:none;display:grid;gap:8px; }
    .gg-t-list li { display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:.85rem; }
    .gg-t-list li span:first-child { overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-t-grid-cards { display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px; }
    .gg-t-course { padding:14px 15px;border:1px solid #robin_6073;border-radius:4px;background:#yara_5242;color:#25364d;display:grid;gap:8px; }
    .gg-t-course:hover { border-color:#tessa_7794; }
    .gg-t-course-head { display:flex;justify-content:space-between;gap:8px;align-items:flex-start; }
    .gg-t-course-name { font-size:.88rem;font-weight:650;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-t-course-pct { font-size:1.15rem;font-weight:750; }
    .gg-t-course-foot { display:flex;justify-content:space-between;align-items:center;color:#697586;font-size:.74rem; }
    .gg-t-spark { width:100%;height:46px;display:block; }
    .gg-t-spark path { fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round; }
    .gg-t-up-c { color:#1c7045; } .gg-t-down-c { color:#sofia_7471; } .gg-t-flat-c { color:#7a8597; }
    body.gg-smpp .gg-t-kpi,body.gg-smpp .gg-t-card,body.gg-smpp .gg-t-course,body.gg-smpp .gg-t-seg {
      background:var(--color-base00,#yara_5242) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#robin_6073) !important;
    }
    body.gg-smpp .gg-t-seg button { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-t-seg button.gg-on { color:#yara_5242 !important; }

    .gg-tool-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;margin-top:10px; }
    .gg-tool-grid .gg-goal-calculator,.gg-tool-grid .gg-average-simulator { margin:0; }
    .gg-period-picker { margin:0 0 12px; }
    #${jelle_1885} .gg-period-btn { min-height:34px;padding:5px 12px;border:1px solid #yara_8908;border-radius:3px;background:#yara_5242;color:#333;font-weight:500; }
    #${jelle_1885} .gg-period-btn:hover { background:#yvonne_6399;border-color:#jelle_8693; }
    body.gg-smpp #${jelle_1885} .gg-period-btn { background:var(--color-base00,#yara_5242) !important;color:var(--color-text,#333) !important;border:1px solid var(--color-base02,#yara_8908) !important; }
    .gg-tab-menu { position:relative;display:inline-flex; }
    .gg-tab-menu .gg-tab::after { content:"";display:inline-block;margin-left:8px;width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg); }
    .gg-tab-list { position:absolute;top:calc(100% + 2px);left:0;z-index:20;min-width:200px;max-height:320px;overflow:auto;margin:0;padding:2px 0;list-style:none;background:#yara_5242;border:1px solid #yara_8908;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.12); }
    .gg-tab-list[hidden] { display:none; }
    .gg-tab-list button { display:block;width:100%;padding:7px 12px;border:0;border-radius:0;background:transparent;color:#333;font:inherit;font-size:.84rem;text-align:left;cursor:pointer; }
    .gg-tab-list button:hover { background:#tim_3856; }
    .gg-tab-list button[aria-selected="true"] { background:#milo_1468;color:#1f3d82;font-weight:600; }
    body.gg-smpp .gg-tab-list { background:var(--color-base00,#yara_5242) !important;border-color:var(--color-base02,#robin_6073) !important; }
    body.gg-smpp .gg-tab-list button { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-tab-list button[aria-selected="true"] { background:var(--color-base02,#milo_1468) !important; }
    .gg-points-grid { border-collapse:separate;border-spacing:0;min-width:0 !important; }
    .gg-points-grid thead th { padding:8px 14px;border-bottom:1px solid #thomas_7697;background:transparent !important;color:#7a8597;font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase; }
    .gg-points-grid tbody tr { background:transparent !important; }
    .gg-points-grid tbody tr:hover { background:#stefan_8542 !important; }
    .gg-points-grid tbody th,.gg-points-grid tbody td { padding:12px 14px;border-bottom:1px solid #eli_1404;background:transparent !important;vertical-align:middle; }
    .gg-points-grid tbody th { width:180px;color:#1f2a3c;font-size:.88rem;font-weight:650;white-space:normal;line-height:1.25; }
    .gg-pg-cells { display:flex;flex-wrap:wrap;gap:6px;align-items:stretch; }
    .gg-points-grid .gg-pg-avg { width:96px;text-align:right !important;white-space:nowrap;font-size:1.05rem;font-weight:750;font-variant-numeric:tabular-nums; }
    .gg-pg-avg.ok { color:#23864d; } .gg-pg-avg.mid { color:#eva_5565; } .gg-pg-avg.low { color:#yvonne_4386; }
    .gg-pg-avg small { display:block;margin-top:4px;height:3px;border-radius:0;background:#zara_4039; }
    .gg-pg-avg small i { display:block;height:100%; }
    .gg-pg-avg.ok small i { background:#2e9e5b; } .gg-pg-avg.mid small i { background:#lisa_3697; } .gg-pg-avg.low small i { background:#tim_3268; }
    .gg-pcell { display:inline-flex;flex-direction:column;justify-content:center;min-width:56px;padding:5px 10px 5px 9px;border:0;border-left:3px solid #9aa4b4;border-radius:0;background:#bram_8812;color:#1f2a3c;font-variant-numeric:tabular-nums;line-height:1.15;cursor:default;transition:background .12s; }
    .gg-pcell b { font-size:.82rem;font-weight:700; }
    .gg-pcell i { margin-top:1px;color:#6b7788;font-size:.66rem;font-style:normal;font-weight:500; }
    .gg-pcell.ok { border-left-color:#2e9e5b; } .gg-pcell.mid { border-left-color:#lisa_3697; } .gg-pcell.low { border-left-color:#tim_3268; }
    .gg-pcell:hover,.gg-pcell:focus-visible { background:#pieter_9265;outline:0; }
    .gg-pcell:focus-visible { box-shadow:0 0 0 2px #315fbd; }
    body.gg-smpp .gg-points-grid tbody th { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-pcell { background:var(--color-base02,#bram_8812) !important;color:var(--color-text,#333) !important; }
    #zoe_8750 { position:fixed;z-index:20000;max-width:260px;padding:8px 10px;border-radius:2px;background:#1f2a3c;color:#yara_5242;font:12px/1.4 var(--font-family,Arial,sans-serif);box-shadow:0 3px 10px rgba(0,0,0,.25);pointer-events:none; }
    #zoe_8750[hidden] { display:none; }
    #zoe_8750 b { display:block;margin-bottom:2px;font-size:12.5px; }
    #zoe_8750 span { display:block;color:#fleur_3339; }
    .gg-group-chip { padding:3px 9px;border:1px solid #yara_8908;border-radius:3px;background:#yara_5242;color:#25364d;font:inherit;font-size:.76rem;cursor:pointer; }
    .gg-group-chip:hover { border-color:#sofia_7471;color:#sofia_7471; }
    .gg-group-members { display:flex;flex-wrap:wrap;gap:6px;margin-top:8px; }
    .gg-group-manage { display:grid;gap:4px; }
    .gg-group-select,.gg-group-name { height:34px;padding:0 9px;border:1px solid #aaron_7842;border-radius:5px;background:#yara_5242;color:inherit;font:inherit;font-size:.78rem;min-width:0;flex:1 1 160px; }
    .gg-group-manage[hidden] { display:none; }
    .gg-group { margin-top:14px; }
    .gg-group-tag { margin-left:6px;padding:1px 6px;border:1px solid #yara_8908;border-radius:3px;color:#5b6678;font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.03em; }
    .gg-group-pick[hidden],.gg-group-owner[hidden],.gg-group-member-actions[hidden] { display:none; }
    .gg-group-link { flex:1 1 220px;min-width:0;height:34px;padding:0 9px;border:1px solid #aaron_7842;border-radius:5px;background:#yara_5242;color:inherit;font:inherit;font-size:.78rem; }
    .gg-group-me,.gg-group-code { flex:1 1 200px;min-width:0;height:34px;padding:0 9px;border:1px solid #aaron_7842;border-radius:5px;background:#yara_5242;color:inherit;font:inherit;font-size:.78rem; }
    .gg-pc-pick { display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:.84rem; }
    .gg-pc-select { height:34px;padding:0 10px;border:1px solid #yara_8908;border-radius:3px;background:#yara_5242;color:inherit;font:inherit;font-size:.82rem; }
    .gg-pc-table { width:100%;border-collapse:collapse; }
    .gg-pc-table th,.gg-pc-table td { padding:10px 12px;border-bottom:1px solid #eli_1404;text-align:left;vertical-align:middle;font-size:.84rem; }
    .gg-pc-table thead th { color:#7a8597;font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase; }
    .gg-pc-table td { font-variant-numeric:tabular-nums;min-width:120px; }
    .gg-pc-bar { display:block;height:3px;margin-top:5px;background:#zara_4039; }
    .gg-pc-bar i { display:block;height:100%; }
    .gg-pc-a i { background:#9aa4b4; } .gg-pc-b i { background:#315fbd; }
    body.gg-smpp .gg-pc-select { background:var(--color-base00,#yara_5242) !important;color:var(--color-text,#333) !important;border-color:var(--color-base02,#yara_8908) !important; }
    .gg-week-head { display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 18px;align-items:flex-start;margin-bottom:6px; }
    .gg-week-head h3 { margin:0; }
    .gg-week-stats { display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center; }
    .gg-week-stats > span:not(.gg-t-badge) { display:grid;gap:1px; }
    .gg-week-stats small { color:#7a8597;font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em; }
    .gg-week-stats strong { font-size:1rem;font-variant-numeric:tabular-nums; }
    .gg-week-changes { margin-top:12px;padding-top:10px;border-top:1px solid #eli_1404; }
    .gg-header {
      display:flex;align-items:center;gap:10px;flex-shrink:0;
      padding:10px max(24px,calc((100% - 1200px)/2));
      background:#yara_5242;border-top:0;
      border-bottom:1px solid #robin_6073;color:#30343b;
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
      background:#yara_5242;border:1px solid #aaron_7842;border-radius:4px;
      color:#414850;font-size:.76rem;font-weight:600;cursor:pointer;
      flex-shrink:0;
    }
    .gg-back:hover { background:#tessa_8341;border-color:#jelle_8693; }
    .gg-sync-header {
      min-height:32px;padding:0 11px;border:1px solid #315fbd;border-radius:4px;
      background:#315fbd;color:#yara_5242;font:600 .76rem -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer;
    }
    .gg-sync-header:hover { background:#284f9d;border-color:#284f9d; }
    .gg-sync-header:disabled { cursor:wait;opacity:.7; }
    .gg-discord-header {
      display:grid;width:32px;height:32px;place-items:center;flex-shrink:0;
      padding:0;border:1px solid #ines_9520;border-radius:4px;
      background:#yara_5242;color:#5865f2;cursor:pointer;
    }
    .gg-discord-header svg { display:block;width:19px;height:19px; }
    .gg-discord-header:hover,.gg-discord-header:focus-visible {
      border-color:#5865f2;background:#maarten_5536;outline:none;
    }
    .gg-yals-home,.gg-settings-trigger,.gg-help-trigger { display:grid;width:34px;height:34px;place-items:center;flex-shrink:0;padding:0;border:1px solid #ines_9520;border-radius:5px;background:#yara_5242;cursor:pointer; }
    .gg-help-trigger { color:#526174;font:600 18px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    .gg-help-trigger:hover,.gg-help-trigger:focus-visible { border-color:#315fbd;background:#jasmine_5715;color:#315fbd;outline:none; }
    .gg-yals-home img { display:block;width:25px;height:25px;object-fit:contain;border-radius:50%; }
    .gg-yals-home:hover,.gg-yals-home:focus-visible { border-color:#87936f;background:#roos_5361;outline:none; }
    .gg-settings-trigger { color:#526174; }
    .gg-settings-trigger svg { display:block;width:20px;height:20px; }
    .gg-settings-trigger:hover,.gg-settings-trigger[aria-expanded="true"] { border-color:#8793a5;background:#ward_7047; }
    #emma_9545 { position:fixed;z-index:30;top:74px;right:max(18px,calc((100vw - 1200px)/2));width:min(380px,calc(100vw - 28px));max-height:calc(100vh - 96px);overflow:auto;box-sizing:border-box;padding:18px;border:1px solid #vera_6339;border-radius:9px;background:#yara_5242;color:#263449;box-shadow:0 12px 36px rgba(26,39,57,.18); }
    #emma_9545[hidden] { display:none !important; }
    .gg-settings-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px; }
    .gg-settings-head h2 { margin:0;font-size:1rem;font-weight:650; }
    .gg-settings-close { width:30px;height:30px;border:1px solid #alex_3623;border-radius:5px;background:#yara_5242;color:#536175;font-size:1.1rem;cursor:pointer; }
    .gg-settings-section { display:grid;gap:9px;padding:12px 0;border-top:1px solid #victor_6262; }
    .gg-settings-section h3 { margin:0;color:#526174;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase; }
    .gg-settings-preview { display:flex;gap:6px; }
    .gg-settings-num { width:84px;height:34px;padding:0 8px;border:1px solid #ines_5348;border-radius:5px;background:#yara_5242;color:#263449;font:inherit;font-size:.8rem;text-align:right; }
    .gg-settings-foot { gap:6px; }
    .gg-settings-choice { cursor:pointer; }
    .gg-settings-preview .gg-preview-btn { flex:1;min-width:0; }
    .gg-settings-choice { display:flex;align-items:center;justify-content:space-between;gap:12px;color:#35445a;font-size:.8rem; }
    .gg-settings-choice input[type="checkbox"] { width:16px;height:16px;accent-color:#315fbd; }
    .gg-settings-choice select { min-width:132px;height:34px;padding:0 8px;border:1px solid #ines_5348;border-radius:5px;background:#yara_5242;color:#263449;font:inherit;font-size:.78rem; }
    .gg-grade-color-grid { display:grid;gap:7px; }
    .gg-grade-color-row { display:grid;grid-template-columns:minmax(92px,1fr) 34px 34px;align-items:center;gap:8px;color:#35445a;font-size:.78rem; }
    .gg-grade-color-row input[type="color"] { width:32px;height:30px;padding:2px;border:1px solid #koen_3862;border-radius:5px;background:#yara_5242;cursor:pointer; }
    .gg-grade-color-head { display:grid;grid-template-columns:minmax(92px,1fr) 34px 34px;gap:8px;color:#718096;font-size:.66rem; }
    .gg-grade-colors-reset { justify-self:start;min-height:30px;padding:0 9px;border:1px solid #ines_5348;border-radius:5px;background:#yara_5242;color:#43516a;font:inherit;font-size:.72rem;cursor:pointer; }
    .gg-grade-colors-reset:hover { background:#ward_7047; }
    #${jelle_1885}[data-gg-accent="green"] { --gg-user-accent:#397763; }
    #${jelle_1885}[data-gg-accent="plum"] { --gg-user-accent:#765c91; }
    #${jelle_1885}[data-gg-accent="blue"] { --gg-user-accent:#315fbd; }
    #${jelle_1885}[data-gg-accent="rose"] { --gg-user-accent:#bram_9355; }
    #${jelle_1885}[data-gg-accent="teal"] { --gg-user-accent:#167b8b; }
    #${jelle_1885}[data-gg-accent="amber"] { --gg-user-accent:#milo_9391; }
    #${jelle_1885}[data-gg-accent="slate"] { --gg-user-accent:#526477; }
    #${jelle_1885}[data-gg-accent="orange"] { --gg-user-accent:#vera_6222; }
    #${jelle_1885} { --gg-user-accent:#315fbd; }
    #${jelle_1885} { --gg-grade-ok-bg:#thomas_1573;--gg-grade-ok-text:#1c7045;--gg-grade-mid-bg:#lisa_4294;--gg-grade-mid-text:#xander_8167;--gg-grade-low-bg:#sara_4452;--gg-grade-low-text:#sofia_7471; }
    #${jelle_1885} .gg-tab.gg-active,#${jelle_1885} .gg-preview-btn.gg-selected,#${jelle_1885} .gg-export { border-color:var(--gg-user-accent);background:var(--gg-user-accent); }
    #${jelle_1885} .gg-goal-result,#${jelle_1885} .gg-average-result { border-left-color:var(--gg-user-accent); }
    #${jelle_1885} .gg-card-bar { background:var(--gg-user-accent) !important; }
    #sam_7446,#nina_9874 { flex:1;min-height:0;overflow:auto;padding:22px clamp(16px,4vw,42px) 32px;background:#noah_9877;color:#28313a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #sam_7446[hidden],#nina_9874[hidden] { display:none !important; }
    .gg-ads-trigger { height:34px;padding:0 12px;flex-shrink:0;border:1px solid #ines_9520;border-radius:5px;background:#yara_5242;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gg-ads-trigger:hover,.gg-ads-trigger:focus-visible { border-color:#315fbd;background:#jasmine_5715;color:#315fbd;outline:none; }
    .gg-ad-tag { display:inline-block;margin:0 0 8px;padding:2px 7px;border:1px solid #eva_6881;border-radius:3px;color:#66717d;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase; }
    .gg-ads-grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr)); }
    .gg-ad-card { display:flex;flex-direction:column; }
    .gg-ad-head { display:flex;align-items:center;gap:12px;margin-bottom:10px; }
    .gg-ad-head h2 { margin:0 !important; }
    .gg-ad-logo { display:block;flex:none;width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid #ben_6362;background:#yara_5242; }
    .gg-ad-featured { grid-column:1/-1;padding:20px 22px;border-color:#jelle_5593;border-left:4px solid #laura_4141; }
    .gg-ad-featured .gg-ad-logo { width:72px;height:72px;border-radius:12px; }
    .gg-ad-featured .gg-ad-head h2 { font-size:20px; }
    .gg-ad-featured > p { max-width:760px;font-size:14px;color:#354b63; }
    .gg-ad-featured ul { columns:2 300px;column-gap:32px;margin-top:12px !important; }
    .gg-ad-featured li { break-inside:avoid; }
    .gg-ad-foot { display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:auto;padding-top:12px; }
    .gg-ad-foot .gg-ad-link { margin-top:0; }
    .gg-ad-maker { color:#66717d;font-size:12px; }
    .gg-ads-howto { margin-top:11px; }
    .gg-ad-link { display:inline-flex;align-items:center;min-height:34px;margin-top:10px;padding:0 12px;border:1px solid #quinn_8588;border-radius:5px;background:#yara_5242;color:#35404b !important;font-size:12px;font-weight:600;text-decoration:none; }
    .gg-ad-link:hover { background:#max_6070; }
    body.gg-smpp #${jelle_1885} .gg-ads-trigger { background:var(--color-base01,#yara_5242);border-color:var(--color-base02,#ines_9520);color:var(--color-text,#526174); }
    body.gg-smpp #${jelle_1885} .gg-ad-link { background:var(--color-base01,#yara_5242);border-color:var(--color-base02,#quinn_8588);color:var(--color-text,#35404b) !important; }
    body.gg-smpp #${jelle_1885} .gg-ad-tag { border-color:var(--color-base02,#eva_6881);color:var(--color-text,#66717d); }
    .gg-help-inner { width:min(100%,980px);margin:0 auto; }
    .gg-help-top { display:flex;align-items:center;gap:14px;margin-bottom:17px; }
    .gg-help-top h1 { margin:0;color:#laura_4141;font-size:24px;font-weight:600; }
    .gg-help-top p { margin:4px 0 0;color:#66717d;font-size:13px; }
    .gg-help-logo-fullscreen { float:right;display:inline-flex;align-items:center;justify-content:center;width:24px;height:15px;margin:2px 0 0 8px;padding:0;border:1px solid #victor_9291;border-radius:3px;background:rgba(255,255,255,.72);color:#6c7785;font:700 7px/1 Arial,sans-serif;letter-spacing:-.3px;opacity:.62;cursor:pointer; }
    .gg-help-logo-fullscreen:hover { border-color:#697584;background:#yara_5242;color:#435064;opacity:1; }
    .gg-help-logo-fullscreen:focus-visible { border-color:#315fbd;color:#315fbd;opacity:1;outline:2px solid #315fbd;outline-offset:2px; }
    .gg-help-return { min-height:34px;padding:0 11px;border:1px solid #quinn_8588;border-radius:5px;background:#yara_5242;color:#35404b;font:inherit;font-size:12px;font-weight:600;cursor:pointer; }
    .gg-help-return:hover { background:#max_6070; }
    .gg-help-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px; }
    .gg-help-card { min-width:0;padding:14px 15px;border:1px solid #ben_6362;border-radius:6px;background:#yara_5242; }
    .gg-help-card h2 { margin:0 0 7px;color:#354b63;font-size:15px;font-weight:650; }
    .gg-help-card p,.gg-help-card li { color:#4e5964;font-size:13px;line-height:1.55; }
    .gg-help-card p { margin:0; }
    .gg-help-card ul { margin:6px 0 0;padding-left:19px; }
    .gg-help-card li+li { margin-top:3px; }
    .gg-help-shortcuts { display:grid;grid-template-columns:max-content 1fr;align-items:center;gap:7px 10px;margin:8px 0 0; }
    .gg-help-shortcuts kbd { padding:3px 6px;border:1px solid #lucas_6140;border-radius:4px;background:#zara_6115;color:#35404b;font:inherit;font-size:11px;font-weight:600;line-height:1.2;white-space:nowrap; }
    .gg-help-note { margin:14px 0 0;padding:12px 14px;border-left:3px solid #koen_5291;background:#yara_5242;color:#59636d;font-size:12px;line-height:1.5; }
    @media(max-width:680px) { .gg-help-grid { grid-template-columns:1fr; } .gg-help-top { align-items:flex-start;flex-wrap:wrap; } .gg-help-top h1 { font-size:21px; } }
    #${jelle_1885}[data-gg-density="compact"] .gg-card { gap:6px;padding:9px 11px; }
    #${jelle_1885}[data-gg-density="compact"] .gg-summary-top { padding:10px 14px; }
    #${jelle_1885}[data-gg-density="compact"] .gg-stat { padding:8px 10px; }
    #${jelle_1885}[data-gg-density="compact"] .gg-table tbody th,#${jelle_1885}[data-gg-density="compact"] .gg-table tbody td { padding:6px 8px; }
    #${jelle_1885}[data-gg-show-stats="false"] .gg-stats,#${jelle_1885}[data-gg-show-courses="false"] .gg-cards,#${jelle_1885}[data-gg-show-courses="false"] .gg-subject-table,#${jelle_1885}[data-gg-show-points="false"] .gg-points-panel,#${jelle_1885}[data-gg-show-score-chips="false"] .gg-card-chips { display:none !important; }
    #${jelle_1885}[data-gg-show-progress="false"] .gg-bar-row,#${jelle_1885}[data-gg-show-progress="false"] .gg-period-bar-wrap { display:none !important; }
    #${jelle_1885}[data-gg-neutral-grades="true"] .gg-score.ok,#${jelle_1885}[data-gg-neutral-grades="true"] .gg-score.mid,#${jelle_1885}[data-gg-neutral-grades="true"] .gg-score.low { background:#thomas_1068;color:#46556a; }
    @media(max-width:480px) {
      .gg-header { gap:7px;padding:8px 10px;flex-wrap:wrap; }
      .gg-header-actions { flex:1 0 100%;justify-content:flex-end;flex-wrap:wrap;gap:5px; }
      .gg-sync-header,.gg-back { padding:0 7px;font-size:.68rem; }
    }

    .gg-preview {
      display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;
      padding:9px max(24px,calc((100% - 1200px)/2));
      background:#daan_1166;border-bottom:1px solid #hans_4684;
    }
    .gg-preview-copy { min-width:0;color:#555;font-size:.72rem;line-height:1.4; }
    .gg-preview-copy strong { display:block;color:#414850;font-size:.75rem; }
    .gg-preview-controls { display:flex;gap:5px;flex-shrink:0; }
    .gg-preview-btn {
      min-height:30px;padding:5px 10px;border:1px solid #ines_9520;border-radius:4px;
      background:#yara_5242;color:#414850;font:inherit;font-size:.7rem;font-weight:500;cursor:pointer;
    }
    .gg-preview-btn:hover { background:#ward_7047;border-color:#jelle_8693; }
    .gg-preview-btn.gg-selected { border-color:#315fbd;background:#315fbd;color:#yara_5242; }
    @media(max-width:640px){
      .gg-preview { align-items:flex-start;flex-direction:column;padding:9px 14px; }
      .gg-preview-controls { width:100%; }
      .gg-preview-btn { flex:1;padding-inline:5px; }
    }

    .gg-tabs {
      display:flex;gap:4px;flex-wrap:wrap;flex-shrink:0;
      padding:8px max(24px,calc((100% - 1200px)/2));
      background:#yara_5242;border-bottom:1px solid #leon_7808;
      position:sticky;top:0;z-index:4;
    }
    .gg-tab {
      padding:5px 14px;min-height:30px;
      border:1px solid #mila_2597;border-radius:4px;
      background:#yara_5242;color:#555;
      font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit;
      white-space:nowrap;
    }
    .gg-tab:hover { background:#yannick_3629;color:#333; }
    .gg-tab { display:inline-flex;align-items:center;gap:7px; }
    .gg-tab-icon { flex-shrink:0;opacity:.85; }
    .gg-tab.gg-active .gg-tab-icon,.gg-tab:hover .gg-tab-icon { opacity:1; }
    .gg-tab.gg-active { background:#315fbd;border-color:#315fbd;color:#yara_5242; }

    .gg-body {
      flex:1;overflow:auto;
      width:min(1200px,calc(100% - 48px));
      margin:0 auto;padding:18px 0 28px;
    }

    .gg-summary {
      background:#yara_5242;border:1px solid #robin_6073;border-radius:4px;
      margin-bottom:14px;overflow:hidden;
    }
    .gg-summary-top {
      display:flex;align-items:flex-start;gap:14px;
      padding:14px 18px;border-bottom:1px solid #ward_6711;
    }
    .gg-motiv { flex:1; }
    .gg-rossi { flex:none;width:44px;height:44px;margin-right:12px; }
    .gg-rossi-note { display:flex;align-items:center;gap:0;margin:0 0 12px;padding:8px 14px;border:1px solid #yara_8457;border-radius:10px;background:#yara_5242;color:#4a5560;font-size:.8rem;line-height:1.4; }
    .gg-rossi-note .gg-rossi { width:34px;height:34px;margin-right:10px; }
    body.gg-smpp #${jelle_1885} .gg-rossi-note { border-color:var(--color-base02,#yara_8457);background:var(--color-base01,#yara_5242);color:var(--color-text,#4a5560); }
    .gg-rossi svg { display:block;width:100%;height:100%; }
    .gg-rossi.happy .eo { display:none; }
    .gg-rossi.happy .eh { display:inline; }
    .gg-motiv-main { font-size:.9rem;font-weight:600; }
    .gg-motiv-sub  { font-size:.72rem;color:#888;margin-top:2px; }
    .gg-avg-pill {
      display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0;
      padding:8px 14px;border-radius:4px;
      background:#noah_9877;border:1px solid #koen_9228;
      font-size:.66rem;font-weight:500;color:#888;gap:2px;
    }
    .gg-avg-pill strong { font-size:1.2rem;font-weight:700;line-height:1; }
    .gg-avg-pill.ok  strong { color:var(--gg-grade-ok-text); }
    .gg-avg-pill.mid strong { color:var(--gg-grade-mid-text); }
    .gg-avg-pill.low strong { color:var(--gg-grade-low-text); }

    .gg-stats {
      display:grid;grid-template-columns:repeat(6,1fr);
      border-top:1px solid #ward_6711;
    }
    .gg-stat { padding:10px 16px;border-right:1px solid #ward_6711; }
    .gg-stat:last-child { border-right:none; }
    .gg-stat-lbl { font-size:.6rem;font-weight:600;color:#maya_4073;margin-bottom:3px; }
    .gg-stat-val { font-size:.9rem;font-weight:600;color:#333;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-stat-val.ok  { color:var(--gg-grade-ok-text); }
    .gg-stat-val.mid { color:var(--gg-grade-mid-text); }
    .gg-stat-val.low { color:var(--gg-grade-low-text); }
    .gg-stat-sub { font-size:.62rem;color:#zoe_9476;margin-top:1px; }

    .gg-bar-row {
      display:flex;align-items:center;gap:12px;
      padding:10px 18px;background:#ben_8514;border-top:1px solid #ward_6711;
    }
    .gg-bar-pill {
      padding:4px 10px;border-radius:3px;
      font-size:.72rem;font-weight:600;white-space:nowrap;flex-shrink:0;
      background:#lotte_7574;color:#555;border:1px solid #koen_9228;
    }
    .gg-bar-pill.ok  { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text);border-color:var(--gg-grade-ok-text); }
    .gg-bar-pill.mid { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text);border-color:var(--gg-grade-mid-text); }
    .gg-bar-pill.low { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text);border-color:var(--gg-grade-low-text); }
    .gg-bar-wrap { flex:1;height:5px;border-radius:2px;background:#bram_9104;overflow:hidden; }
    .gg-bar-fill { height:100%;border-radius:2px; }

    .gg-period-header {
      display:flex;align-items:center;gap:12px;padding:0 0 14px;
    }
    .gg-period-pill {
      padding:4px 10px;border-radius:3px;
      font-size:.74rem;font-weight:600;white-space:nowrap;flex-shrink:0;
      background:#lotte_7574;color:#555;border:1px solid #koen_9228;
    }
    .gg-period-pill.ok  { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text);border-color:var(--gg-grade-ok-text); }
    .gg-period-pill.mid { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text);border-color:var(--gg-grade-mid-text); }
    .gg-period-pill.low { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text);border-color:var(--gg-grade-low-text); }
    .gg-period-bar-wrap { flex:1;height:5px;border-radius:2px;background:#bram_9104;overflow:hidden; }
    .gg-period-bar { height:100%;border-radius:2px; }

    .gg-tools { display:flex;justify-content:flex-end;margin-bottom:10px; }
    .gg-search {
      width:min(100%,260px);height:34px;padding:0 10px;box-sizing:border-box;
      border:1px solid #mila_2597;border-radius:4px;
      background:#yara_5242;color:#333;font-family:inherit;font-size:.78rem;
      outline:none;
    }
    .gg-search:focus { border-color:#555; }

    .gg-cards {
      display:grid;
      grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
      gap:10px;margin-bottom:16px;
    }
    .gg-card {
      display:flex;flex-direction:column;gap:8px;
      background:#yara_5242;border:1px solid #robin_6073;border-left:4px solid #robin_6073;border-radius:6px;
      padding:10px 12px;box-shadow:0 1px 0 rgba(17,24,39,.02);
    }
    .gg-card:hover { border-color:#lucas_8319;box-shadow:0 2px 8px rgba(15,23,42,.06); }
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
    .gg-card-vs.up { background:#seppe_6527;color:#1c7045; }
    .gg-card-vs.down { background:#lucas_2850;color:#sofia_7471; }
    .gg-card-vs.same { background:#eva_9098;color:#566579; }
    body.gg-smpp #${jelle_1885} .gg-card-vs.same { background:var(--color-base02,#eva_9098);color:var(--color-text,#566579); }
    .gg-card-bar-wrap { height:5px;border-radius:999px;background:#bram_9104;overflow:hidden; }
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
      background:#yara_5242;color:#333;font-size:.7rem;font-weight:400;
      padding:5px 10px;border:1px solid #mila_2597;border-radius:4px;
      white-space:nowrap;opacity:0;visibility:hidden;
      transition:opacity .15s,transform .15s;pointer-events:none;z-index:10;
      box-shadow:0 2px 6px rgba(0,0,0,.08);
    }

    .gg-table-wrap { overflow-x:auto; }
    .gg-points-panel {
      margin-top:18px;padding:14px;background:#yara_5242;border:1px solid #robin_6073;border-radius:4px;
    }
    .gg-points-heading { margin:0 0 3px;font-size:.95rem;font-weight:650;color:#30343b; }
    .gg-points-description { margin:0;color:#718096;font-size:.75rem; }
    .gg-points-tools { display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 9px; }
    .gg-points-tools .gg-search { flex:1;min-width:180px; }
    .gg-goal-calculator { display:grid;grid-template-columns:minmax(140px,1.3fr) minmax(95px,.7fr) minmax(190px,1.5fr);gap:9px;align-items:center;margin:10px 0;padding:11px 12px;border:1px solid #emma_3375;border-radius:8px;background:#tessa_7983; }
    .gg-goal-calculator strong { grid-column:1/-1;font-size:.8rem;color:#31435e; }
    .gg-goal-calculator select,.gg-goal-calculator input { min-width:0;height:34px;padding:0 8px;border:1px solid #aaron_7842;border-radius:5px;background:#yara_5242;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-goal-result { font-size:.74rem;font-weight:600;color:#31435e; }
    .gg-average-simulator { display:grid;grid-template-columns:minmax(140px,1.3fr) minmax(95px,.7fr) minmax(95px,.7fr) minmax(190px,1.5fr);gap:9px;align-items:center;margin:10px 0;padding:11px 12px;border:1px solid #emma_3375;border-radius:8px;background:#tessa_7983; }
    .gg-average-simulator strong { grid-column:1/-1;font-size:.8rem;color:#31435e; }
    .gg-average-simulator select,.gg-average-simulator input { min-width:0;height:34px;padding:0 8px;border:1px solid #aaron_7842;border-radius:5px;background:#yara_5242;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-average-result { grid-column:1/-1;font-size:.74rem;font-weight:600;color:#31435e; }
    @media(max-width:700px){.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-average-simulator strong,.gg-average-result{grid-column:1/-1}}
    .gg-compare { display:grid;gap:10px;margin:12px 0;padding:16px;border:1px solid #sofia_7227;border-radius:8px;background:#mila_7153; }
    .gg-compare strong { font-size:.88rem;color:#25364d; }
    .gg-compare-row { display:flex;flex-wrap:wrap;gap:8px;align-items:center; }
    .gg-compare-row input { flex:1 1 200px;min-width:0;height:34px;padding:0 9px;border:1px solid #aaron_7842;border-radius:5px;background:#yara_5242;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-compare-row[hidden] { display:none; }
    .gg-compare-hint { margin:0;color:#697586;font-size:.74rem; }
    .gg-compare-result { font-size:.8rem;color:#25364d; }
    .gg-compare-table { width:100%;border-collapse:collapse;margin-top:6px;background:#yara_5242;border:1px solid #sofia_7227; }
    .gg-compare-table th,.gg-compare-table td { padding:7px 10px;border-bottom:1px solid #robin_5051;text-align:left;font-size:.78rem; }
    .gg-compare-table .gg-diff-up { color:#1c7045;font-weight:700; }
    .gg-compare-table .gg-diff-down { color:#sofia_7471;font-weight:700; }
    .gg-compare-error { color:#sofia_7471; }
    @media(max-width:700px){.gg-goal-calculator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-goal-result{grid-column:1/-1}}
    .gg-sort,.gg-export {
      min-height:34px;padding:0 10px;border:1px solid #aaron_7842;border-radius:4px;
      background:#yara_5242;color:#31435e;font:inherit;font-size:.75rem;
    }
    .gg-export { cursor:pointer;font-weight:600;background:#315fbd;color:#yara_5242;border-color:#315fbd; }
    .gg-export:hover { background:#284f9d; }
    .gg-points-table { min-width:700px; }
    .gg-points-table tbody th { min-width:0; }
    .gg-points-table tbody td { text-align:left; }
    .gg-points-count { margin:8px 0 0;color:#718096;font-size:.7rem; }
    .gg-points-empty { padding:18px;text-align:center;color:#718096; }
    .gg-points-panel { padding:20px;background:#yara_5242;border:1px solid #sofia_7227;border-radius:8px; }
    .gg-points-heading { font-size:1rem;font-weight:650;letter-spacing:0;color:#243246; }
    .gg-points-description { max-width:70ch;font-size:.78rem;line-height:1.5;color:#68778b; }
    .gg-points-tools { margin:16px 0 12px; }
    .gg-points-tools .gg-search { min-width:220px;height:38px; }
    .gg-points-tools .gg-sort,.gg-points-tools .gg-export { min-height:38px;border-radius:6px; }
    .gg-goal-calculator,.gg-average-simulator { grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin:12px 0;padding:16px;border:1px solid #sofia_7227;border-radius:8px;background:#mila_7153; }
    .gg-goal-calculator strong,.gg-average-simulator strong { grid-column:1/-1;font-size:.88rem;color:#25364d; }
    .gg-calc-help { grid-column:1/-1;margin:-7px 0 0;color:#69778a;font-size:.75rem;line-height:1.45; }
    .gg-calc-field { display:grid;gap:5px;min-width:0;color:#46556a;font-size:.73rem;font-weight:600; }
    .gg-goal-calculator .gg-calc-field select,.gg-goal-calculator .gg-calc-field input,.gg-average-simulator .gg-calc-field select,.gg-average-simulator .gg-calc-field input { width:100%;height:38px;box-sizing:border-box;padding:0 10px;border:1px solid #ines_5348;border-radius:6px;background:#yara_5242;color:#263449;font:inherit;font-size:.82rem;font-weight:400; }
    .gg-goal-result,.gg-average-result { grid-column:1/-1;display:block;padding:10px 12px;border-left:3px solid #315fbd;border-radius:4px;background:#yara_5242;color:#263449;font-size:.8rem;font-weight:600;line-height:1.45; }
    .gg-card { gap:10px;padding:14px 15px;border:1px solid #vera_6339;border-left:1px solid #vera_6339;border-radius:7px;box-shadow:none; }
    .gg-card:hover { border-color:#stefan_1370;box-shadow:0 2px 8px rgba(31,47,71,.06); }
    .gg-card-name { color:#263449;font-size:.87rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-card-count { color:#778499;font-size:.7rem;font-weight:500; }
    .gg-card-pct { padding:4px 8px;border:1px solid #anouk_9427;border-radius:5px;background:#stefan_8542;color:#263449 !important;font-size:.82rem;font-variant-numeric:tabular-nums; }
    .gg-card-bar-wrap { height:6px;background:#olivia_2951; }
    .gg-card-bar { background:#5578aa !important; }
    .gg-card-chips { gap:5px; }
    .gg-chip { min-width:0;padding:4px 7px;border:1px solid #anouk_9427;border-radius:4px;background:#stefan_8542 !important;color:#425169 !important;font-size:.69rem;font-weight:500; }
    .gg-card .gg-tip { max-width:240px;white-space:normal;text-align:center; }
    @media(max-width:700px){.gg-goal-calculator,.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-average-simulator strong,.gg-calc-help,.gg-goal-result,.gg-average-result{grid-column:1/-1}}
    .gg-table {
      width:100%;min-width:560px;border-collapse:separate;border-spacing:0;
      background:#yara_5242;border:1px solid #koen_9228;border-radius:4px;overflow:hidden;
      font-size:.8rem;
    }
    .gg-table thead th {
      position:sticky;top:0;z-index:2;
      background:#jasmine_5665;padding:11px 12px;
      font-size:.67rem;font-weight:600;color:#666;
      border-bottom:1px solid #yannick_1498;white-space:nowrap;text-align:center;
    }
    .gg-table thead th:first-child { left:0;z-index:3;text-align:left; }
    .gg-table tbody tr:nth-child(even) { background:#ben_8514; }
    .gg-table tbody tr:hover td,
    .gg-table tbody tr:hover th { background:#isa_8419; }
    .gg-table tbody th {
      position:sticky;left:0;z-index:1;min-width:150px;
      padding:9px 12px;text-align:left;
      background:#yara_5242;font-weight:500;color:#333;
      white-space:nowrap;border-bottom:1px solid #bram_9104;
    }
    .gg-table tbody tr:nth-child(even) th { background:#ben_8514; }
    .gg-table tbody td {
      padding:9px 10px;text-align:center;
      border-bottom:1px solid #bram_9104;
    }
    .gg-table tfoot td,
    .gg-table tfoot th {
      position:sticky;bottom:0;z-index:2;
      padding:10px 12px;background:#yannick_3629;
      border-top:1px solid #max_2903;font-weight:600;
    }
    .gg-table tfoot th { left:0;text-align:left;color:#444; }
    .gg-table tfoot td { text-align:center; }

    .gg-score {
      display:inline-flex;align-items:center;justify-content:center;
      min-width:56px;padding:5px 10px;border-radius:3px;
      font-size:.76rem;font-weight:600;
      background:#lotte_7574;color:#555;
    }
    .gg-score.ok    { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text); }
    .gg-score.mid   { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text); }
    .gg-score.low   { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text); }
    .gg-score.total { background:#lotte_7574;color:#333;font-size:.82rem;font-weight:700; }
    .gg-dash { color:#stefan_4022; }

    .gg-disclaimer {
      font-size:.68rem;color:#999;
      padding:8px 20px 10px;flex-shrink:0;text-align:center;
      background:#yara_5242;border-top:1px solid #leon_7808;
    }

    .gg-loading {
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      flex:1;gap:12px;color:#888;font-size:.88rem;
    }
    .gg-spinner {
      width:28px;height:28px;
      border:2px solid #ines_2397;border-top-color:#555;
      border-radius:50%;animation:gg-spin .7s linear infinite;
    }

    @media(max-width:640px){
      .gg-header  { padding:10px 14px; }
      .gg-tabs    { padding:8px 14px; }
      .gg-body    { width:calc(100% - 28px);padding:14px 0; }
      .gg-stats   { grid-template-columns:repeat(3,1fr); }
      .gg-stat:nth-child(3)  { border-right:none; }
      .gg-stat:nth-child(4)  { border-top:1px solid #ward_6711; }
      .gg-cards   { grid-template-columns:1fr; }
      .gg-points-panel { padding:11px; }
      .gg-points-tools .gg-search { flex-basis:100%; }
    }

    #${jelle_1885} {
      --gg-accent:#315fbd;
      --gg-ink:#202b3c;
      --gg-muted:#718096;
      --gg-line:#luna_6937;
      background:#noah_9877;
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
      min-height:34px;padding:0 11px;border-color:#victor_6156;border-radius:5px;
      color:#414850;transition:background .15s,border-color .15s;
    }
    .gg-back:hover { background:#tessa_8341;border-color:#jelle_8693; }
    .gg-preview {
      padding-top:13px;padding-bottom:13px;
      background:#yara_5242;border-bottom-color:var(--gg-line);
    }
    .gg-preview-copy { color:var(--gg-muted);font-size:.76rem; }
    .gg-preview-copy strong { margin-bottom:2px;color:var(--gg-ink);font-size:.79rem; }
    .gg-preview-controls { gap:6px; }
    .gg-preview-btn {
      min-height:32px;padding:5px 10px;border-color:#ines_9520;border-radius:5px;
      color:#414850;font-size:.72rem;transition:background .15s,border-color .15s;
    }
    .gg-preview-btn:hover { background:#quinn_3812;border-color:#yara_7857; }
    .gg-preview-btn.gg-selected {
      border-color:var(--gg-accent);background:var(--gg-accent);
      box-shadow:none;
    }
    .gg-tabs {
      gap:5px;flex-wrap:wrap;overflow-x:visible;
      padding-top:9px;padding-bottom:9px;
      background:#yara_5242;border-bottom-color:var(--gg-line);
    }
    .gg-tab {
      min-height:31px;padding:5px 12px;flex:0 0 auto;
      border-color:#fleur_9271;border-radius:5px;
      background:#yara_5242;color:#555;font-size:.76rem;font-weight:500;
      transition:background .15s,color .15s;
    }
    .gg-tab:hover { background:#noah_9877;color:#333; }
    .gg-tab.gg-active {
      background:var(--gg-accent);border-color:var(--gg-accent);color:#yara_5242;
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
      min-width:100px;padding:9px 12px;border-color:#koen_9228;border-radius:5px;
      background:#noah_9877;color:#718096;
    }
    .gg-avg-pill strong { font-size:1.35rem; }
    .gg-stats { grid-template-columns:repeat(6,minmax(0,1fr));border-top-color:#koen_3687; }
    .gg-stat { padding:12px 16px;border-right-color:#koen_3687; }
    .gg-stat-lbl { color:#8793a5;font-size:.63rem;letter-spacing:0;text-transform:none; }
    .gg-stat-val { color:#263449;font-size:.92rem; }
    .gg-stat-sub { color:#8995a6;font-size:.65rem; }
    .gg-bar-row { gap:12px;padding:11px 18px;background:#ben_8514;border-top-color:#koen_3687; }
    .gg-bar-pill,.gg-period-pill {
      padding:5px 9px;border-radius:4px;font-size:.72rem;
    }
    .gg-bar-wrap,.gg-period-bar-wrap { height:5px;background:#dylan_8392; }
    .gg-period-header {
      gap:12px;margin-bottom:12px;padding:10px 12px;
      border:1px solid var(--gg-line);border-radius:6px;background:#yara_5242;
      box-shadow:none;
    }
    .gg-tools { margin-bottom:12px; }
    .gg-search {
      height:36px;padding:0 11px;border-color:#victor_6156;border-radius:5px;
      color:var(--gg-ink);font-size:.78rem;transition:border-color .15s;
    }
    .gg-search:focus { border-color:#7d9cdb; }
    .gg-cards { grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:11px;margin-bottom:16px; }
    .gg-card {
      gap:9px;padding:12px 13px;
      border-color:#robin_6073;border-left-width:4px;border-radius:6px;
      box-shadow:none;transition:border-color .15s;
    }
    .gg-card:hover {
      border-color:#eli_9991;box-shadow:none;
    }
    .gg-card-head { min-height:34px;align-items:center; }
    .gg-card-name { color:#263449;font-size:.84rem; }
    .gg-card-count { color:#8290a3;font-size:.67rem; }
    .gg-card-pct { font-size:.92rem; }
    .gg-card-bar-wrap { height:5px;background:#koen_3687; }
    .gg-card-chips { gap:6px; }
    .gg-chip {
      min-width:46px;padding:5px 8px;border-color:rgba(31,47,71,.06);
      border-radius:4px;font-size:.72rem;
    }
    .gg-tip { border-color:var(--gg-line);border-radius:4px;box-shadow:0 2px 6px rgba(31,47,71,.08); }
    .gg-table-wrap {
      border:1px solid var(--gg-line);border-radius:6px;background:#yara_5242;
      box-shadow:none;
    }
    .gg-table {
      border:0;border-radius:6px;font-size:.8rem;
    }
    .gg-table thead th {
      padding:11px 12px;background:#jasmine_5665;color:#666;
      border-bottom-color:#jasmine_7944;font-size:.67rem;letter-spacing:0;text-transform:none;
    }
    .gg-table tbody tr:nth-child(even) { background:#xander_5833; }
    .gg-table tbody tr:hover td,.gg-table tbody tr:hover th { background:#finn_7066; }
    .gg-table tbody th {
      padding:10px 12px;background:#yara_5242;color:#344258;font-weight:500;
      border-bottom-color:#koen_3687;
    }
    .gg-table tbody tr:nth-child(even) th { background:#xander_5833; }
    .gg-table tbody td { padding:9px 10px;border-bottom-color:#koen_3687; }
    .gg-table tfoot td,.gg-table tfoot th {
      padding:10px 12px;background:#yannick_3629;border-top-color:#vera_9439;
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
      min-height:36px;padding:0 10px;border-color:#victor_6156;border-radius:5px;
    }
    .gg-sort { color:#44536a; }
    .gg-export {
      background:var(--gg-accent);border-color:var(--gg-accent);
      box-shadow:none;
    }
    .gg-export:hover { background:#284f9d; }
    .gg-disclaimer { padding-top:10px;padding-bottom:12px;background:#yara_5242;color:#8390a2;border-top-color:var(--gg-line); }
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
      .gg-stat:nth-child(odd) { border-right:1px solid #koen_3687; }
      .gg-stat:nth-child(even) { border-right:none; }
      .gg-stat:nth-child(n+3) { border-top:1px solid #koen_3687; }
      .gg-stat:nth-child(3) { border-right:1px solid #koen_3687; }
      .gg-stat:nth-child(4) { border-top:1px solid #koen_3687; }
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
      #${jelle_1885},#${jelle_1885} *,
      #${jelle_1885} *::before,#${jelle_1885} *::after {
        scroll-behavior:auto !important;animation-duration:.01ms !important;
        animation-iteration-count:1 !important;transition-duration:.01ms !important;
      }
    }
    .gg-cards .gg-card { gap:10px;padding:14px 15px;border:1px solid #vera_6339;border-radius:7px;box-shadow:none; }
    .gg-cards .gg-card:hover { border-color:#stefan_1370;box-shadow:0 2px 8px rgba(31,47,71,.06); }
    .gg-cards .gg-card-name { color:#263449;font-size:.87rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-cards .gg-card-count { color:#778499;font-size:.7rem;font-weight:500; }
    .gg-cards .gg-card-pct { padding:4px 8px;border:1px solid #anouk_9427;border-radius:5px;background:#stefan_8542;color:#263449;font-size:.82rem;font-variant-numeric:tabular-nums; }
    .gg-cards .gg-card-bar-wrap { height:6px;background:#olivia_2951; }
    .gg-cards .gg-card-bar { background:#5578aa !important; }
    .gg-cards .gg-chip { min-width:0;padding:4px 7px;border:1px solid #anouk_9427;border-radius:4px;background:#stefan_8542;color:#425169;font-size:.69rem;font-weight:500; }
    .gg-cards .gg-tip { max-width:240px;white-space:normal;text-align:center; }
    .gg-points-panel { padding:20px;background:#yara_5242;border:1px solid #sofia_7227;border-radius:8px; }
    .gg-points-heading { font-size:1rem;font-weight:650;letter-spacing:0;color:#243246; }
    .gg-points-description { max-width:70ch;font-size:.78rem;line-height:1.5;color:#68778b; }
    .gg-points-tools { margin:16px 0 12px; }
    .gg-points-tools .gg-search { min-width:220px;height:38px; }
    .gg-points-tools .gg-sort,.gg-points-tools .gg-export { min-height:38px;border-radius:6px; }
    .gg-goal-calculator,.gg-average-simulator { grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin:12px 0;padding:16px;border:1px solid #sofia_7227;border-radius:8px;background:#mila_7153; }
    .gg-goal-calculator strong,.gg-average-simulator strong { grid-column:1/-1;font-size:.88rem;color:#25364d; }
    .gg-calc-help { grid-column:1/-1;margin:-7px 0 0;color:#69778a;font-size:.75rem;line-height:1.45; }
    .gg-calc-field { display:grid;gap:5px;min-width:0;color:#46556a;font-size:.73rem;font-weight:600; }
    .gg-goal-calculator .gg-calc-field select,.gg-goal-calculator .gg-calc-field input,.gg-average-simulator .gg-calc-field select,.gg-average-simulator .gg-calc-field input { width:100%;height:38px;box-sizing:border-box;padding:0 10px;border:1px solid #ines_5348;border-radius:6px;background:#yara_5242;color:#263449;font:inherit;font-size:.82rem;font-weight:400; }
    .gg-goal-result,.gg-average-result { grid-column:1/-1;display:block;padding:10px 12px;border-left:3px solid #315fbd;border-radius:4px;background:#yara_5242;color:#263449;font-size:.8rem;font-weight:600;line-height:1.45; }
    @media(max-width:700px){.gg-goal-calculator,.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-average-simulator strong,.gg-calc-help,.gg-goal-result,.gg-average-result{grid-column:1/-1}}

    body.gg-smpp #${jelle_1885} .gg-header,
    body.gg-smpp #${jelle_1885} .gg-tabs,
    body.gg-smpp #${jelle_1885} .gg-preview,
    body.gg-smpp #${jelle_1885} .gg-summary,
    body.gg-smpp #${jelle_1885} .gg-card,
    body.gg-smpp #${jelle_1885} .gg-points-panel,
    body.gg-smpp #${jelle_1885} .gg-period-header,
    body.gg-smpp #${jelle_1885} #emma_9545,
    body.gg-smpp #${jelle_1885} #sam_7446,
    body.gg-smpp #${jelle_1885} #nina_9874,
    body.gg-smpp #${jelle_1885} .gg-help-card,
    body.gg-smpp #${jelle_1885} .gg-help-note,
    body.gg-smpp #${jelle_1885} .gg-goal-calculator,
    body.gg-smpp #${jelle_1885} .gg-average-simulator,
    body.gg-smpp #${jelle_1885} .gg-table {
      background:var(--color-base01,#yara_5242) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#koen_9228) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${jelle_1885} .gg-header {
      border-top-color:var(--color-accent,#315fbd) !important;
      border-bottom-color:var(--color-base02,#koen_9228) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-table tbody tr,
    body.gg-smpp #${jelle_1885} .gg-table tbody tr:nth-child(even),
    body.gg-smpp #${jelle_1885} .gg-table tbody th,
    body.gg-smpp #${jelle_1885} .gg-table tbody tr:nth-child(even) th,
    body.gg-smpp #${jelle_1885} .gg-table tfoot th,
    body.gg-smpp #${jelle_1885} .gg-table tfoot td {
      background:var(--color-base01,#yara_5242) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#koen_9228) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-table tbody tr:hover td,
    body.gg-smpp #${jelle_1885} .gg-table tbody tr:hover th {
      background:var(--color-base02,#dylan_6522) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-table thead th {
      background:var(--color-base02,#dylan_6522) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#koen_9228) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-eyebrow,
    body.gg-smpp #${jelle_1885} .gg-eyebrow span,
    body.gg-smpp #${jelle_1885} .gg-preview-copy,
    body.gg-smpp #${jelle_1885} .gg-preview-copy strong,
    body.gg-smpp #${jelle_1885} .gg-points-heading,
    body.gg-smpp #${jelle_1885} .gg-points-description,
    body.gg-smpp #${jelle_1885} .gg-points-count,
    body.gg-smpp #${jelle_1885} .gg-points-empty,
    body.gg-smpp #${jelle_1885} .gg-card-name,
    body.gg-smpp #${jelle_1885} .gg-card-count,
    body.gg-smpp #${jelle_1885} .gg-card-pct,
    body.gg-smpp #${jelle_1885} .gg-calc-field,
    body.gg-smpp #${jelle_1885} .gg-calc-help,
    body.gg-smpp #${jelle_1885} .gg-goal-calculator strong,
    body.gg-smpp #${jelle_1885} .gg-average-simulator strong,
    body.gg-smpp #${jelle_1885} .gg-goal-result,
    body.gg-smpp #${jelle_1885} .gg-average-result,
    body.gg-smpp #${jelle_1885} .gg-settings-head,
    body.gg-smpp #${jelle_1885} .gg-settings-section h3,
    body.gg-smpp #${jelle_1885} .gg-settings-choice,
    body.gg-smpp #${jelle_1885} .gg-grade-color-row,
    body.gg-smpp #${jelle_1885} .gg-grade-color-head,
    body.gg-smpp #${jelle_1885} .gg-help-top p,
    body.gg-smpp #${jelle_1885} .gg-help-card h2,
    body.gg-smpp #${jelle_1885} .gg-help-card p,
    body.gg-smpp #${jelle_1885} .gg-help-card li,
    body.gg-smpp #${jelle_1885} .gg-help-shortcuts kbd {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-chip,
    body.gg-smpp #${jelle_1885} .gg-card-pct,
    body.gg-smpp #${jelle_1885} .gg-help-shortcuts kbd,
    body.gg-smpp #${jelle_1885} .gg-goal-result,
    body.gg-smpp #${jelle_1885} .gg-average-result {
      background:var(--color-base00,#yara_5242) !important;
      border-color:var(--color-base02,#koen_9228) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-goal-result,
    body.gg-smpp #${jelle_1885} .gg-average-result {
      border-left-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-bar-wrap,
    body.gg-smpp #${jelle_1885} .gg-period-bar-wrap,
    body.gg-smpp #${jelle_1885} .gg-card-bar-wrap { background:var(--color-base02,#koen_9228) !important; }
    body.gg-smpp #${jelle_1885} .gg-card-bar { background:var(--color-accent,#315fbd) !important; }
    body.gg-smpp #${jelle_1885} .gg-back,
    body.gg-smpp #${jelle_1885} .gg-discord-header,
    body.gg-smpp #${jelle_1885} .gg-yals-home,
    body.gg-smpp #${jelle_1885} .gg-settings-trigger,
    body.gg-smpp #${jelle_1885} .gg-help-trigger,
    body.gg-smpp #${jelle_1885} .gg-settings-close,
    body.gg-smpp #${jelle_1885} .gg-help-return,
    body.gg-smpp #${jelle_1885} .gg-grade-colors-reset,
    body.gg-smpp #${jelle_1885} .gg-preview-btn,
    body.gg-smpp #${jelle_1885} .gg-tab,
    body.gg-smpp #${jelle_1885} .gg-sort,
    body.gg-smpp #${jelle_1885} .gg-export {
      background:var(--color-base00,#yara_5242) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#stefan_3517) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${jelle_1885} .gg-tab.gg-active,
    body.gg-smpp #${jelle_1885} .gg-preview-btn.gg-selected,
    body.gg-smpp #${jelle_1885} .gg-sync-header,
    body.gg-smpp #${jelle_1885} .gg-export {
      background:var(--color-base02,#koen_9228) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-discord-header { color:#5865f2 !important; }
    body.gg-smpp #${jelle_1885} .gg-search,
    body.gg-smpp #${jelle_1885} #emma_9545 select,
    body.gg-smpp #${jelle_1885} .gg-grade-color-row input[type="color"],
    body.gg-smpp #${jelle_1885} .gg-goal-calculator select,
    body.gg-smpp #${jelle_1885} .gg-goal-calculator input,
    body.gg-smpp #${jelle_1885} .gg-average-simulator select,
    body.gg-smpp #${jelle_1885} .gg-average-simulator input {
      background:var(--color-base00,#yara_5242) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#stefan_3517) !important;
      border-radius:.75rem;
      font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
    }
    body.gg-smpp #${jelle_1885} input[type="checkbox"] { accent-color:var(--color-accent,#315fbd); }
    body.gg-smpp #${jelle_1885} .gg-tab:hover,
    body.gg-smpp #${jelle_1885} .gg-preview-btn:hover,
    body.gg-smpp #${jelle_1885} .gg-back:hover,
    body.gg-smpp #${jelle_1885} .gg-sort:hover,
    body.gg-smpp #${jelle_1885} .gg-export:hover,
    body.gg-smpp #${jelle_1885} .gg-help-return:hover,
    body.gg-smpp #${jelle_1885} .gg-grade-colors-reset:hover {
      background:var(--color-base02,#dylan_6522) !important;
      border-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${jelle_1885} :focus-visible {
      outline-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-body { color:var(--color-text,#333) !important; }
    body.gg-smpp #${jelle_1885} .gg-summary-top,
    body.gg-smpp #${jelle_1885} .gg-stats,
    body.gg-smpp #${jelle_1885} .gg-stat,
    body.gg-smpp #${jelle_1885} .gg-bar-row,
    body.gg-smpp #${jelle_1885} .gg-disclaimer,
    body.gg-smpp #${jelle_1885} .gg-table-wrap {
      background:var(--color-base01,#yara_5242) !important;
      border-color:var(--color-base02,#koen_9228) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-settings-section {
      border-color:var(--color-base02,#koen_9228) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-avg-pill,
    body.gg-smpp #${jelle_1885} .gg-bar-pill:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${jelle_1885} .gg-period-pill:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${jelle_1885} .gg-score.total {
      background:var(--color-base02,#koen_9228) !important;
      border-color:var(--color-base03,#stefan_3517) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-motiv-main,
    body.gg-smpp #${jelle_1885} .gg-motiv-sub,
    body.gg-smpp #${jelle_1885} .gg-stat-lbl,
    body.gg-smpp #${jelle_1885} .gg-stat-sub,
    body.gg-smpp #${jelle_1885} .gg-stat-val:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${jelle_1885} .gg-dash,
    body.gg-smpp #${jelle_1885} .gg-score:not(.ok):not(.mid):not(.low):not(.total),
    body.gg-smpp #${jelle_1885} .gg-disclaimer,
    body.gg-smpp #${jelle_1885} .gg-loading {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-help-top h1 { color:var(--color-accent,#315fbd) !important; }
    body.gg-smpp #${jelle_1885} .gg-help-logo-fullscreen,
    body.gg-smpp #${jelle_1885} .gg-help-shortcuts kbd,
    body.gg-smpp #${jelle_1885} .gg-chip:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${jelle_1885} .gg-card-pct,
    body.gg-smpp #${jelle_1885} .gg-tip {
      background:var(--color-base00,#yara_5242) !important;
      border-color:var(--color-base02,#koen_9228) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-stat,
    body.gg-smpp #${jelle_1885} .gg-stats,
    body.gg-smpp #${jelle_1885} .gg-summary-top {
      border-color:var(--color-base02,#koen_9228) !important;
    }
    body.gg-smpp #${jelle_1885} .gg-spinner {
      border-color:var(--color-base02,#koen_9228);
      border-top-color:var(--color-accent,#315fbd);
    }
    body.gg-smpp #${jelle_1885} .gg-back:hover,
    body.gg-smpp #${jelle_1885} .gg-settings-trigger:hover,
    body.gg-smpp #${jelle_1885} .gg-help-trigger:hover,
    body.gg-smpp #${jelle_1885} .gg-yals-home:hover,
    body.gg-smpp #${jelle_1885} .gg-discord-header:hover {
      background:var(--color-base02,#dylan_6522) !important;
      border-color:var(--color-base03,#stefan_3517) !important;
    }

  `
	document.head.appendChild(vera_9368)
}
function jelle_5749() {
	if (document.getElementById(jelle_1885)) return
	const wout_4451 = document.createElement('div')
	wout_4451.id = jelle_1885
	wout_4451.hidden = true
	wout_4451.setAttribute('aria-hidden', 'true')
	wout_4451.inert = true
	wout_4451.setAttribute('role', 'dialog')
	wout_4451.setAttribute('aria-modal', 'true')
	wout_4451.setAttribute('aria-label', 'Yalsify-puntenoverzicht')
	wout_4451.innerHTML = `
    <div class="gg-header">
      <img class="gg-logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt="Yalsify">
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
        <a class="gg-yals-home" href="${ines_2365}" target="_blank" rel="noopener noreferrer" title="Open YALS" aria-label="Open YALS">
          <img src="${chrome.runtime.getURL('images/yals-logo.svg')}" alt="Yals">
        </a>
        <button class="gg-settings-trigger" id="niels_4681" type="button" aria-expanded="false" aria-controls="emma_9545" aria-label="Punteninstellingen" title="Punteninstellingen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.7 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.7 8.92a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.02 4a1.65 1.65 0 0 0 1-1.51V2.4a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
        </button>
        <button class="gg-ads-trigger" id="robin_1640" type="button" aria-label="Extensies van dezelfde maker bekijken" title="Extensies van dezelfde maker">Extensies van dezelfde maker</button>
        <button class="gg-tour-btn" id="laura_4874" type="button" aria-label="Rondleiding met Rossi starten" title="Rondleiding met Rossi">Rondleiding</button>
        <button class="gg-help-trigger" id="maya_9782" type="button" aria-label="Yalsify-help openen" title="Uitleg over Yalsify">?</button>
        <button class="gg-sync-header gg-yals-export" id="roos_2513" type="button" disabled>Sync with YALS</button>
        <button class="gg-back" id="lotte_8072" aria-label="Sluiten">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M10.5 6.5H2.5M2.5 6.5l3.5 3.5M2.5 6.5l3.5-3.5"
                  stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Sluiten
        </button>
      </div>
    </div>
    <section id="emma_9545" aria-label="Punteninstellingen" hidden>
      <div class="gg-settings-head"><h2>Punteninstellingen</h2><button class="gg-settings-close" id="eli_6113" type="button" aria-label="Instellingen sluiten">×</button></div>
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
        <button class="gg-grade-colors-reset" id="maarten_7317" type="button">Standaardkleuren herstellen</button>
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
      <div class="gg-settings-section gg-settings-foot"><button class="gg-grade-colors-reset" id="isa_8797" type="button">Alle instellingen herstellen</button><span class="gg-calc-help" id="dylan_7962" aria-live="polite">Wijzigingen worden automatisch bewaard.</span></div>
    </section>
    <div class="gg-tabs" id="eli_3866" role="tablist"></div>
    <div class="gg-body"  id="milo_6874">
      <div class="gg-loading">
        <div class="gg-spinner"></div>
        Resultaten laden&hellip;
      </div>
    </div>
    <section id="nina_9874" hidden aria-labelledby="mila_1239">
      <div class="gg-help-inner">
        <div class="gg-help-top"><button class="gg-help-return" id="casper_1115" type="button">← Terug naar punten</button><div><h1 id="mila_1239">Extensies van dezelfde maker</h1><p>Andere extensies en projecten van dezelfde maker.</p></div></div>
        <div class="gg-help-grid gg-ads-grid" id="nina_4734"></div>
        <article class="gg-help-card gg-ads-howto"><h2>Installeren</h2><p>Open de link, kies <strong>Toevoegen aan Chrome</strong> en herlaad daarna Smartschool. Bekijk altijd de machtigingen die een extensie vraagt voor je hem installeert. Verwijderen kan via <strong>chrome://extensions</strong>.</p></article>
        <p class="gg-help-note">Hier vind je andere extensies en projecten van dezelfde maker. De links gaan naar de Chrome Web Store. Yalsify is niet verantwoordelijk voor de inhoud van die extensies.</p>
      </div>
    </section>
    <section id="sam_7446" hidden aria-labelledby="koen_8064">
      <div class="gg-help-inner">
        <div class="gg-help-top"><button class="gg-help-return" id="stijn_7091" type="button">← Terug naar punten</button><div><h1 id="koen_8064">Yalsify-help</h1><p>Uitleg bij de onderdelen en instellingen van de extensie.</p></div></div>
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
        <p class="gg-help-note">Yalsify leest de evaluaties die Smartschool beschikbaar maakt en bewaart je punten op dit apparaat. Totalen, gemiddelden en simulaties zijn indicatief en kunnen afwijken van het officiële rapport. Lokale voorkeuren en persoonlijke hulpmiddelen zijn gekoppeld aan dit browserprofiel. Alleen als je zelf in een klasgroep zit, wordt je gemiddelde per vak met die groep gedeeld.<button class="gg-help-logo-fullscreen" id="fleur_1708" type="button" aria-label="Yalsify-DVD-easter egg openen">DVD</button></p>
      </div>
    </section>
    <div class="gg-disclaimer">
      Totalen zijn berekend op basis van beschikbare cijfers en kunnen afwijken van je officiële rapport.
    </div>
  `
	document.body.appendChild(wout_4451)
	document.getElementById('lotte_8072').addEventListener('click', eva_6193)
	wout_4451.querySelectorAll('[data-score-preview]').forEach(stefan_8494 => {
		stefan_8494.addEventListener('click', () => {
			jules_2041(stefan_8494.dataset.scorePreview)
		})
	})
	const roos_7935 = wout_4451.querySelector('#emma_9545')
	const lars_9054 = wout_4451.querySelector('#niels_4681')
	const niels_6383 = () => {
		roos_7935.hidden = true
		lars_9054.setAttribute('aria-expanded', 'false')
	}
	lars_9054.addEventListener('click', () => {
		roos_7935.hidden = !roos_7935.hidden
		lars_9054.setAttribute('aria-expanded', String(!roos_7935.hidden))
	})
	wout_4451.querySelector('#eli_6113').addEventListener('click', niels_6383)
	const casper_1016 = wout_4451.querySelector('#sam_7446')
	const amber_3765 = wout_4451.querySelector('#maya_9782')
	const max_8709 = wout_4451.querySelector('#eli_3866')
	const jules_3508 = wout_4451.querySelector('#milo_6874')
	const alex_8970 = wout_4451.querySelector('.gg-disclaimer')
	const victor_3459 = niels_8396 => {
		casper_1016.hidden = !niels_8396
		max_8709.hidden = niels_8396
		jules_3508.hidden = niels_8396
		alex_8970.hidden = niels_8396
		wout_4451.querySelector('.gg-title').textContent = niels_8396 ? 'Yalsify-help' : 'Puntenoverzicht'
		if (niels_8396) niels_6383()
		else amber_3765.focus()
	}
	const lisa_6569 = wout_4451.querySelector('#nina_9874')
	const leon_3127 = wout_4451.querySelector('#robin_1640')
	const robin_9945 = finn_3304 => {
		lisa_6569.hidden = !finn_3304
		max_8709.hidden = finn_3304
		jules_3508.hidden = finn_3304
		alex_8970.hidden = finn_3304
		wout_4451.querySelector('.gg-title').textContent = finn_3304 ? 'Extensies van dezelfde maker' : 'Puntenoverzicht'
		if (finn_3304) {
			casper_1016.hidden = true
			niels_6383()
			const seppe_6202 = wout_4451.querySelector('#nina_4734')
			seppe_6202.replaceChildren(
				...emma_4634.map(yannick_6858 => {
					const bram_4750 = document.createElement('article')
					bram_4750.className = 'gg-help-card gg-ad-card' + (yannick_6858.featured ? ' gg-ad-featured' : '')
					const ruben_3611 = document.createElement('div')
					ruben_3611.className = 'gg-ad-head'
					const lars_8910 = document.createElement('img')
					lars_8910.className = 'gg-ad-logo'
					lars_8910.alt = ''
					lars_8910.src = chrome.runtime.getURL(yannick_6858.logo)
					lars_8910.addEventListener('error', () => lars_8910.remove())
					const amber_9432 = document.createElement('div')
					const koen_2340 = document.createElement('span')
					koen_2340.className = 'gg-ad-tag'
					koen_2340.textContent = yannick_6858.featured ? 'Extensies van dezelfde maker · Uitgelicht' : 'Extensies van dezelfde maker'
					const willem_7699 = document.createElement('h2')
					willem_7699.textContent = yannick_6858.name
					amber_9432.append(koen_2340, willem_7699)
					ruben_3611.append(lars_8910, amber_9432)
					const finn_8566 = document.createElement('p')
					finn_8566.textContent = yannick_6858.text
					bram_4750.append(ruben_3611, finn_8566)
					if (yannick_6858.features?.length) {
						const lisa_9675 = document.createElement('ul')
						yannick_6858.features.forEach(daan_7019 => {
							const wout_6838 = document.createElement('li')
							wout_6838.textContent = daan_7019
							lisa_9675.appendChild(wout_6838)
						})
						bram_4750.appendChild(lisa_9675)
					}
					const anouk_7709 = document.createElement('div')
					anouk_7709.className = 'gg-ad-foot'
					if (/^https:\/\//i.test(yannick_6858.url || '')) {
						link.className = 'gg-ad-link'
						link.href = yannick_6858.url
						link.target = '_blank'
						link.rel = 'noopener noreferrer sponsored'
						link.textContent = 'Bekijk in de Chrome Web Store'
						anouk_7709.appendChild(link)
					}
					if (yannick_6858.maker) {
						const lucas_9389 = document.createElement('span')
						lucas_9389.className = 'gg-ad-maker'
						lucas_9389.textContent = `Door ${yannick_6858.maker}`
						anouk_7709.appendChild(lucas_9389)
					}
					bram_4750.appendChild(anouk_7709)
					return bram_4750
				})
			)
		} else {
			leon_3127.focus()
		}
	}
	leon_3127.addEventListener('click', () => robin_9945(lisa_6569.hidden))
	wout_4451.querySelector('#laura_4874').addEventListener('click', eli_2759)
	wout_4451.querySelector('#casper_1115').addEventListener('click', () => robin_9945(false))
	amber_3765.addEventListener('click', () => {
		if (!lisa_6569.hidden) lisa_6569.hidden = true
		victor_3459(true)
	})
	wout_4451.querySelector('#fleur_1708').addEventListener('click', () => {
		const thomas_1359 = globalThis.chrome || globalThis.browser
		const rick_7129 = thomas_1359?.runtime?.getURL?.('html/bouncing-logo.html')
		if (!rick_7129) {
			window.alert('De Yalsify-easter egg is niet beschikbaar. Werk de extensie bij en herlaad Smartschool.')
			return
		}
		const wout_8072 = document.createElement('div')
		wout_8072.setAttribute('role', 'dialog')
		wout_8072.setAttribute('aria-label', 'Yalsify-logo schermvullend')
		Object.assign(wout_8072.style, {
			all: 'initial',
			position: 'fixed',
			inset: '0',
			zIndex: '2147483647',
			display: 'block',
			overflow: 'hidden',
			background: '#000',
			pointerEvents: 'auto'
		})
		const amber_8479 = document.createElement('iframe')
		amber_8479.src = rick_7129
		amber_8479.title = 'Bewegend Yalsify-logo'
		amber_8479.setAttribute('allowfullscreen', '')
		amber_8479.setAttribute('allow', 'fullscreen')
		Object.assign(amber_8479.style, {
			display: 'block',
			width: '100%',
			height: '100%',
			border: '0',
			background: '#000'
		})
		const anouk_2191 = document.createElement('button')
		anouk_2191.type = 'button'
		anouk_2191.textContent = '×'
		anouk_2191.setAttribute('aria-label', 'Schermvullende animatie sluiten')
		Object.assign(anouk_2191.style, {
			position: 'absolute',
			top: '16px',
			right: '16px',
			zIndex: '1',
			width: '38px',
			height: '38px',
			border: '1px solid rgba(255,255,255,.35)',
			borderRadius: '50%',
			background: 'rgba(20,20,20,.72)',
			color: '#fff',
			font: '300 28px/1 Arial,sans-serif',
			cursor: 'pointer'
		})
		const emma_4317 = document.createElement('button')
		emma_4317.type = 'button'
		emma_4317.textContent = 'Animatie openen in een apart tabblad'
		emma_4317.hidden = true
		Object.assign(emma_4317.style, {
			position: 'absolute',
			left: '50%',
			bottom: '24px',
			zIndex: '2',
			transform: 'translateX(-50%)',
			padding: '10px 14px',
			border: '1px solid #fff',
			borderRadius: '4px',
			background: '#222',
			color: '#fff',
			font: '14px Arial,sans-serif',
			cursor: 'pointer'
		})
		amber_8479.addEventListener('error', () => {
			emma_4317.hidden = false
		})
		emma_4317.addEventListener('click', () => {
			window.open(rick_7129, '_blank', 'noopener')
			if (document.fullscreenElement === wout_8072) document.exitFullscreen?.()
			laura_2841()
		})
		const laura_2841 = () => {
			document.removeEventListener('fullscreenchange', bas_7977)
			if (wout_8072.isConnected) wout_8072.remove()
		}
		const bas_7977 = () => {
			if (document.fullscreenElement !== wout_8072) laura_2841()
		}
		anouk_2191.addEventListener('click', () => {
			if (document.fullscreenElement === wout_8072) document.exitFullscreen?.().catch(() => {})
			laura_2841()
		})
		wout_8072.append(amber_8479, anouk_2191, emma_4317)
		document.body.appendChild(wout_8072)
		document.addEventListener('fullscreenchange', bas_7977)
		try {
			const isa_2775 = wout_8072.requestFullscreen?.({
				navigationUI: 'hide'
			})
			isa_2775?.catch(() => {
				wout_8072.dataset.fullscreenFallback = 'true'
			})
		} catch {
			wout_8072.dataset.fullscreenFallback = 'true'
		}
	})
	wout_4451.querySelector('#stijn_7091').addEventListener('click', () => victor_3459(false))
	wout_4451.querySelector('#lotte_8072').addEventListener('click', () => {
		if (!lisa_6569.hidden) robin_9945(false)
		victor_3459(false)
	})
	wout_4451.querySelectorAll('[data-gg-setting]').forEach(emma_1701 => {
		emma_1701.addEventListener('change', () => {
			const pieter_3080 = emma_1701.dataset.ggSetting.split('.')
			let ben_3805 = tim_2068
			for (const max_7112 of pieter_3080.slice(0, -1)) ben_3805 = ben_3805[max_7112]
			const willem_3628 = pieter_3080[pieter_3080.length - 1]
			if (emma_1701.type === 'checkbox') ben_3805[willem_3628] = emma_1701.checked
			else if (emma_1701.type === 'number') {
				ben_3805[willem_3628] = nina_2532(emma_1701.value, willem_3628 === 'passMark' ? 50 : 70)
				emma_1701.value = ben_3805[willem_3628]
				if (tim_2068.goodMark < tim_2068.passMark) {
					tim_2068.goodMark = tim_2068.passMark
				}
			} else ben_3805[willem_3628] = emma_1701.value
			const casper_8752 = wout_4451.querySelector('#dylan_7962')
			if (casper_8752) casper_8752.textContent = 'Bewaard.'
			noah_4638(wout_4451)
			chrome.storage.local.set({
				[sam_7143]: tim_2068
			})
			if (jules_8277) {
				const hans_7882 = wout_4451.querySelector('.gg-tab.gg-active')?.textContent || 'Overzicht'
				milo_8720(jules_8277, hans_7882)
			}
		})
	})
	wout_4451.querySelector('#maarten_7317').addEventListener('click', () => {
		tim_2068.gradeColors = {
			...alex_6203
		}
		noah_4638(wout_4451)
		chrome.storage.local.set({
			[sam_7143]: tim_2068
		})
	})
	wout_4451.querySelector('#isa_8797').addEventListener('click', () => {
		if (!confirm('Alle punteninstellingen terugzetten naar de standaardwaarden?')) return
		tim_2068 = {
			showStats: true,
			showCourses: true,
			showPoints: true,
			showScoreChips: true,
			showProgress: true,
			neutralGrades: false,
			gradeColors: {
				...alex_6203
			},
			passMark: 50,
			goodMark: 70,
			density: 'comfortable',
			accent: 'blue',
			sortOrder: 'date-desc'
		}
		noah_4638(wout_4451)
		chrome.storage.local.set({
			[sam_7143]: tim_2068
		})
		if (jules_8277) milo_8720(jules_8277, wout_4451.querySelector('.gg-tab.gg-active')?.textContent || 'Overzicht')
		const eli_2516 = wout_4451.querySelector('#dylan_7962')
		if (eli_2516) eli_2516.textContent = 'Standaardinstellingen hersteld.'
	})
	document.addEventListener('keydown', vera_2876 => {
		if (vera_2876.key === 'Escape') {
			if (!lisa_6569.hidden) robin_9945(false)
			else if (!casper_1016.hidden) victor_3459(false)
			else if (!roos_7935.hidden) niels_6383()
			else eva_6193()
		}
	})
}
function noah_4638(rick_2643 = document.getElementById(jelle_1885)) {
	if (!rick_2643) return
	rick_2643.dataset.ggDensity = tim_2068.density
	rick_2643.dataset.ggAccent = tim_2068.accent
	for (const maya_4550 of ['showStats', 'showCourses', 'showPoints', 'showScoreChips', 'showProgress', 'neutralGrades']) {
		rick_2643.dataset[`gg${maya_4550[0].toUpperCase()}${maya_4550.slice(1)}`] = String(tim_2068[maya_4550])
	}
	rick_2643.dataset.ggNeutralGrades = String(tim_2068.neutralGrades)
	const lotte_3335 = {
		'ok-bg': tim_2068.gradeColors.goodBg,
		'ok-text': tim_2068.gradeColors.goodText,
		'mid-bg': tim_2068.gradeColors.midBg,
		'mid-text': tim_2068.gradeColors.midText,
		'low-bg': tim_2068.gradeColors.lowBg,
		'low-text': tim_2068.gradeColors.lowText
	}
	for (const [aaron_7127, xander_9712] of Object.entries(lotte_3335)) {
		rick_2643.style.setProperty(`--gg-grade-${aaron_7127}`, xander_9712)
	}
	rick_2643.querySelectorAll('[data-gg-setting]').forEach(yvonne_8224 => {
		const vera_6191 = yvonne_8224.dataset.ggSetting.split('.').reduce((laura_3778, lars_8028) => laura_3778?.[lars_8028], tim_2068)
		if (yvonne_8224.type === 'checkbox') yvonne_8224.checked = vera_6191 !== false
		else if (vera_6191 !== undefined && vera_6191 !== null && vera_6191 !== '') yvonne_8224.value = vera_6191
	})
	rick_2643.querySelectorAll('[data-score-preview]').forEach(robin_5182 => {
		const amber_4188 = robin_5182.dataset.scorePreview === jasmine_5257
		robin_5182.classList.toggle('gg-selected', amber_4188)
		robin_5182.setAttribute('aria-pressed', String(amber_4188))
	})
}
function milo_7456() {
	document.querySelectorAll('[data-score-preview]').forEach(vera_4608 => {
		const yvonne_4884 = vera_4608.dataset.scorePreview
		const koen_5246 = yvonne_4884 === jasmine_5257
		vera_4608.classList.toggle('gg-selected', koen_5246)
		vera_4608.setAttribute('aria-pressed', koen_5246 ? 'true' : 'false')
	})
}
function jules_2041(stefan_8636) {
	if (!['actual', '100', '0'].includes(stefan_8636)) return
	jasmine_5257 = stefan_8636
	milo_7456()
	noah_4638()
	chrome.storage.local.set(
		{
			[milo_4606]: stefan_8636
		},
		() => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de scorepreview-instelling niet opslaan:', chrome.runtime.lastError.message)
			}
		}
	)
	if (jules_8277) {
		const ben_4048 = document.querySelector(`#${jelle_1885} .gg-tab.gg-active`)?.textContent || 'Overzicht'
		milo_8720(jules_8277, ben_4048)
	}
}
let pieter_8177 = 5
function zoe_2988(leon_9487) {
	return jelle_8360(leon_9487)
		.filter(seppe_7604 => seppe_7604.actualPercent !== null && seppe_7604.actualDenominator > 0)
		.map(zoe_2866 => ({
			course: zoe_2866.course,
			date: zoe_2866.date === '—' ? '' : zoe_2866.date,
			n: zoe_2866.actualNumerator,
			d: zoe_2866.actualDenominator,
			pct: (zoe_2866.actualNumerator / zoe_2866.actualDenominator) * 100
		}))
		.sort((robin_2370, robin_2036) => robin_2370.date.localeCompare(robin_2036.date))
}
function quinn_5573(tim_1075) {
	let willem_4460 = 0
	let sara_7956 = 0
	return tim_1075.map(robin_4185 => {
		willem_4460 += robin_4185.n
		sara_7956 += robin_4185.d
		return sara_7956 > 0 ? (willem_4460 / sara_7956) * 100 : null
	})
}
function maarten_2277(aaron_5566, roos_9439) {
	if (aaron_5566.length < 2) return null
	const seppe_3140 = Math.min(roos_9439, aaron_5566.length - 1)
	const dylan_8192 = nina_6533 =>
		nina_6533.reduce(
			(stefan_8845, seppe_9694) => ({
				n: stefan_8845.n + seppe_9694.n,
				d: stefan_8845.d + seppe_9694.d
			}),
			{
				n: 0,
				d: 0
			}
		)
	const stijn_9869 = dylan_8192(aaron_5566.slice(0, -seppe_3140))
	const jules_4341 = dylan_8192(aaron_5566)
	if (stijn_9869.d <= 0 || jules_4341.d <= 0) return null
	return {
		delta: (jules_4341.n / jules_4341.d) * 100 - (stijn_9869.n / stijn_9869.d) * 100,
		recent: seppe_3140
	}
}
function stijn_1119(fleur_5923) {
	if (!fleur_5923)
		return {
			key: 'flat',
			icon: '●',
			label: 'Te weinig punten',
			text: '—'
		}
	const aaron_7905 = `${fleur_5923.delta > 0 ? '+' : ''}${fleur_5923.delta.toFixed(1)}%`
	if (fleur_5923.delta >= 1)
		return {
			key: 'up',
			icon: '▲',
			label: 'Stijgend',
			text: aaron_7905
		}
	if (fleur_5923.delta <= -1)
		return {
			key: 'down',
			icon: '▼',
			label: 'Dalend',
			text: aaron_7905
		}
	return {
		key: 'flat',
		icon: '●',
		label: 'Stabiel',
		text: aaron_7905
	}
}
function rick_8936(noah_4273, hans_1828 = true) {
	return `<span class="gg-t-badge gg-t-${noah_4273.key}">${noah_4273.icon} ${hans_1828 ? `${noah_4273.label} ` : ''}${noah_4273.text === '—' ? '' : noah_4273.text}</span>`
}
function yara_9156(yannick_2153, willem_9045) {
	const eva_6718 = yannick_2153.filter(amber_7215 => amber_7215 !== null)
	if (!eva_6718.length) return ''
	const yara_3179 = 200
	const stefan_9948 = 46
	const ines_8704 = 4
	const vera_2765 = Math.min(...eva_6718)
	const hans_7632 = Math.max(...eva_6718)
	const bram_2974 = hans_7632 - vera_2765 || 1
	const yannick_4082 = maya_7888 => (eva_6718.length === 1 ? yara_3179 / 2 : ines_8704 + (maya_7888 / (eva_6718.length - 1)) * (yara_3179 - ines_8704 * 2))
	const dylan_9313 = zara_4750 => stefan_9948 - ines_8704 - ((zara_4750 - vera_2765) / bram_2974) * (stefan_9948 - ines_8704 * 2)
	const maarten_7299 = eva_6718
		.map((katie_3621, max_7816) => `${max_7816 ? 'L' : 'M'}${yannick_4082(max_7816).toFixed(1)} ${dylan_9313(katie_3621).toFixed(1)}`)
		.join(' ')
	return `<svg class="gg-t-spark gg-t-${willem_9045}-c" viewBox="0 0 ${yara_3179} ${stefan_9948}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${maarten_7299}" stroke="currentColor" vector-effect="non-scaling-stroke"/>
  </svg>`
}
function max_3306(willem_1998, xander_4861) {
	const quinn_2786 = 720
	const ben_5640 = 250
	const ward_1808 = 38
	const finn_8010 = 14
	const robin_4503 = 12
	const luna_5471 = 26
	const maarten_3145 = [...xander_4861, ...willem_1998.map(amber_1254 => amber_1254.pct)]
	let stijn_7295 = Math.floor((Math.min(...maarten_3145, 50) - 5) / 10) * 10
	let stijn_6121 = Math.ceil((Math.max(...maarten_3145) + 3) / 10) * 10
	stijn_7295 = Math.max(0, stijn_7295)
	stijn_6121 = Math.min(100, Math.max(stijn_6121, stijn_7295 + 20))
	const ruben_8295 = tessa_8073 =>
		willem_1998.length === 1
			? (ward_1808 + quinn_2786 - finn_8010) / 2
			: ward_1808 + (tessa_8073 / (willem_1998.length - 1)) * (quinn_2786 - ward_1808 - finn_8010)
	const jasmine_8940 = jules_7624 => robin_4503 + (1 - (jules_7624 - stijn_7295) / (stijn_6121 - stijn_7295)) * (ben_5640 - robin_4503 - luna_5471)
	const sam_3811 = []
	for (let lars_3603 = stijn_7295; lars_3603 <= stijn_6121; lars_3603 += 10) {
		sam_3811.push(
			`<line class="gg-t-grid" x1="${ward_1808}" x2="${quinn_2786 - finn_8010}" y1="${jasmine_8940(lars_3603).toFixed(1)}" y2="${jasmine_8940(lars_3603).toFixed(1)}"/><text x="${ward_1808 - 6}" y="${(jasmine_8940(lars_3603) + 3.5).toFixed(1)}" text-anchor="end">${lars_3603}%</text>`
		)
	}
	const ben_5479 =
		50 >= stijn_7295 && 50 <= stijn_6121
			? `<line class="gg-t-pass" x1="${ward_1808}" x2="${quinn_2786 - finn_8010}" y1="${jasmine_8940(50).toFixed(1)}" y2="${jasmine_8940(50).toFixed(1)}"/>`
			: ''
	const emma_1158 = xander_4861
		.map((wout_8961, yara_9810) => `${yara_9810 ? 'L' : 'M'}${ruben_8295(yara_9810).toFixed(1)} ${jasmine_8940(wout_8961).toFixed(1)}`)
		.join(' ')
	const pieter_7812 = `${emma_1158} L${ruben_8295(xander_4861.length - 1).toFixed(1)} ${jasmine_8940(stijn_7295).toFixed(1)} L${ruben_8295(0).toFixed(1)} ${jasmine_8940(stijn_7295).toFixed(1)} Z`
	const ines_6844 = willem_1998
		.map(
			(lisa_4638, alex_1470) =>
				`<circle class="gg-t-dot" cx="${ruben_8295(alex_1470).toFixed(1)}" cy="${jasmine_8940(lisa_4638.pct).toFixed(1)}" r="3.2"><title>${koen_2998(lisa_4638.course)} · ${lisa_4638.pct.toFixed(0)}%${lisa_4638.date ? ' · ' + koen_2998(lisa_4638.date) : ''}</title></circle>`
		)
		.join('')
	const xander_9016 = willem_1998.find(laura_8162 => laura_8162.date)?.date || ''
	const victor_8570 = [...willem_1998].reverse().find(willem_8035 => willem_8035.date)?.date || ''
	const vera_9745 = xander_4861.length - 1
	return `<svg class="gg-t-chart" viewBox="0 0 ${quinn_2786} ${ben_5640}" role="img" aria-label="Verloop van je totaalgemiddelde">
    ${sam_3811.join('')}${ben_5479}
    <path class="gg-t-area" d="${pieter_7812}"/>
    ${ines_6844}
    <path class="gg-t-line" d="${emma_1158}"/>
    <circle class="gg-t-end" cx="${ruben_8295(vera_9745).toFixed(1)}" cy="${jasmine_8940(xander_4861[vera_9745]).toFixed(1)}" r="4.6"/>
    <text x="${ward_1808}" y="${ben_5640 - 6}" text-anchor="start">${koen_2998(xander_9016)}</text>
    <text x="${quinn_2786 - finn_8010}" y="${ben_5640 - 6}" text-anchor="end">${koen_2998(victor_8570)}</text>
  </svg>`
}
function willem_1534(seppe_5158) {
	const eli_3616 = document.getElementById('milo_6874')
	if (!eli_3616) return
	const eva_4778 = zoe_2988(seppe_5158)
	if (!eva_4778.length) {
		eli_3616.innerHTML = `<div class="gg-loading">Nog geen punten om trends te tonen.</div>`
		return
	}
	const eli_7902 = quinn_5573(eva_4778)
	const xander_4077 = eli_7902[eli_7902.length - 1]
	const thomas_1816 = maarten_2277(eva_4778, pieter_8177)
	const finn_8959 = stijn_1119(thomas_1816)
	const amber_2922 = new Map()
	eva_4778.forEach(lotte_2747 => {
		if (!amber_2922.has(lotte_2747.course)) amber_2922.set(lotte_2747.course, [])
		amber_2922.get(lotte_2747.course).push(lotte_2747)
	})
	const mila_9552 = [...amber_2922.entries()]
		.map(([maya_8848, ben_2375]) => {
			const robin_2426 = quinn_5573(ben_2375)
			const noah_2311 = maarten_2277(ben_2375, pieter_8177)
			return {
				course: maya_8848,
				list: ben_2375,
				run: robin_2426,
				now: robin_2426[robin_2426.length - 1],
				info: noah_2311,
				meta: stijn_1119(noah_2311)
			}
		})
		.sort((ward_3241, roos_9985) => (roos_9985.info?.delta ?? -Infinity) - (ward_3241.info?.delta ?? -Infinity))
	const olivia_5016 = mila_9552.filter(vera_7671 => vera_7671.info && vera_7671.info.delta >= 1).slice(0, 4)
	const lars_1195 = mila_9552
		.filter(amber_5564 => amber_5564.info && amber_5564.info.delta <= -1)
		.sort((xander_3368, casper_1578) => xander_3368.info.delta - casper_1578.info.delta)
		.slice(0, 4)
	const yara_6780 = [...mila_9552].sort((sofia_4139, robin_2537) => robin_2537.now - sofia_4139.now)[0]
	const robin_6386 = [...mila_9552].sort((noah_4300, vera_7964) => noah_4300.now - vera_7964.now)[0]
	const dylan_3600 = mila_9552.filter(nina_8484 => nina_8484.meta.key === 'up').length
	const yannick_9472 = mila_9552.filter(rick_7092 => rick_7092.meta.key === 'down').length
	const robin_2354 = (dylan_5055, eva_4915) =>
		dylan_5055.length
			? `<ul class="gg-t-list">${dylan_5055.map(olivia_7478 => `<li><span>${koen_2998(olivia_7478.course)}</span>${rick_8936(olivia_7478.meta, false)}</li>`).join('')}</ul>`
			: `<p class="gg-t-sub">${eva_4915}</p>`
	const lisa_9378 = [3, 5, 10]
		.map(emma_4042 => `<button type="button" data-win="${emma_4042}" class="${emma_4042 === pieter_8177 ? 'gg-on' : ''}">Laatste ${emma_4042}</button>`)
		.join('')
	const sara_6746 = mila_9552
		.map(vera_3438 => {
			const laura_8639 = vera_3438.list[vera_3438.list.length - 1]
			return `<article class="gg-t-course">
        <div class="gg-t-course-head">
          <span class="gg-t-course-name">${koen_2998(vera_3438.course)}</span>
          <span class="gg-t-course-pct">${vera_3438.now.toFixed(0)}%</span>
        </div>
        ${yara_9156(vera_3438.run, vera_3438.meta.key)}
        <div class="gg-t-course-foot">
          <span>${vera_3438.list.length} ${vera_3438.list.length === 1 ? 'punt' : 'punten'} · laatste ${laura_8639.pct.toFixed(0)}%</span>
          ${rick_8936(vera_3438.meta, false)}
        </div>
      </article>`
		})
		.join('')
	eli_3616.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar">
        <h2>Trends</h2>
        <div class="gg-t-seg" role="group" aria-label="Vergelijk met">${lisa_9378}</div>
      </div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>Totaalgemiddelde</small><strong>${xander_4077.toFixed(1)}%</strong><span>${eva_4778.length} punten</span></div>
        <div class="gg-t-kpi"><small>Verandering</small><strong class="gg-t-text-${finn_8959.key}">${finn_8959.icon} ${finn_8959.text}</strong><span>${thomas_1816 ? `${finn_8959.label} · laatste ${thomas_1816.recent} punten` : 'Te weinig punten'}</span></div>
        <div class="gg-t-kpi"><small>Stijgend / dalend</small><strong><span class="gg-t-text-up">▲ ${dylan_3600}</span> <span class="gg-t-text-down">▼ ${yannick_9472}</span></strong><span>vakken</span></div>
        <div class="gg-t-kpi"><small>Sterkste / zwakste vak</small><strong style="font-size:1rem">${koen_2998(yara_6780.course)}</strong><span>${yara_6780.now.toFixed(0)}% · zwakste: ${koen_2998(robin_6386.course)} (${robin_6386.now.toFixed(0)}%)</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Verloop totaal</h3>
        <p class="gg-t-sub">De lijn is je lopende gemiddelde, de bolletjes zijn je afzonderlijke punten. De stippellijn is 50%.</p>
        ${max_3306(eva_4778, eli_7902)}
      </section>
      <div class="gg-t-cols">
        <section class="gg-t-card"><h3>▲ Stijgers</h3>${robin_2354(olivia_5016, 'Geen vakken die duidelijk stijgen.')}</section>
        <section class="gg-t-card"><h3>▼ Dalers</h3>${robin_2354(lars_1195, 'Geen vakken die duidelijk dalen.')}</section>
      </div>
      <section>
        <h3 style="margin:4px 0 10px;font-size:.95rem">Per vak</h3>
        <div class="gg-t-grid-cards">${sara_6746}</div>
      </section>
    </div>`
	eli_3616.querySelectorAll('.gg-t-seg button').forEach(maarten_6046 => {
		maarten_6046.addEventListener('click', () => {
			pieter_8177 = Number(maarten_6046.dataset.win) || 5
			willem_1534(seppe_5158)
		})
	})
}
let eli_8189 = {
	a: null,
	b: null
}
function wout_1151(aaron_4308, ruben_1301) {
	const thomas_6151 = new Map()
	let tim_9383 = 0
	let hans_8608 = 0
	aaron_4308
		.filter(jelle_8921 => jelle_8921.period === ruben_1301 && Number.isFinite(jelle_8921.actualNumerator) && jelle_8921.actualDenominator > 0)
		.forEach(niels_1068 => {
			const milo_2459 = thomas_6151.get(niels_1068.course) || {
				n: 0,
				d: 0,
				count: 0
			}
			milo_2459.n += niels_1068.actualNumerator
			milo_2459.d += niels_1068.actualDenominator
			milo_2459.count += 1
			thomas_6151.set(niels_1068.course, milo_2459)
			tim_9383 += niels_1068.actualNumerator
			hans_8608 += niels_1068.actualDenominator
		})
	return {
		byCourse: thomas_6151,
		total: hans_8608 > 0 ? (tim_9383 / hans_8608) * 100 : null
	}
}
function maya_9013(sofia_7242) {
	const finn_2386 = document.getElementById('milo_6874')
	if (!finn_2386) return
	const finn_2257 = Object.keys(sofia_7242)
	if (finn_2257.length < 2) {
		finn_2386.innerHTML = `<div class="gg-loading">Je hebt minstens twee periodes nodig om te vergelijken.</div>`
		return
	}
	if (!finn_2257.includes(eli_8189.a)) eli_8189.a = finn_2257[0]
	if (!finn_2257.includes(eli_8189.b) || eli_8189.b === eli_8189.a) {
		eli_8189.b = finn_2257.find(roos_3988 => roos_3988 !== eli_8189.a)
	}
	const hans_4111 = jelle_8360(sofia_7242)
	const yvonne_8804 = wout_1151(hans_4111, eli_8189.a)
	const anouk_5356 = wout_1151(hans_4111, eli_8189.b)
	const amber_8346 = [...new Set([...yvonne_8804.byCourse.keys(), ...anouk_5356.byCourse.keys()])].sort((amber_3311, jules_3401) =>
		amber_3311.localeCompare(jules_3401, 'nl')
	)
	const robin_6808 = maya_6939 => (maya_6939 ? (maya_6939.n / maya_6939.d) * 100 : null)
	const kevin_6488 = amber_8346
		.map(quinn_7354 => {
			const robin_7135 = robin_6808(yvonne_8804.byCourse.get(quinn_7354))
			const olivia_3524 = robin_6808(anouk_5356.byCourse.get(quinn_7354))
			return {
				course: quinn_7354,
				a: robin_7135,
				b: olivia_3524,
				diff: robin_7135 !== null && olivia_3524 !== null ? olivia_3524 - robin_7135 : null
			}
		})
		.sort((luna_4724, bram_3052) => (bram_3052.diff ?? -Infinity) - (luna_4724.diff ?? -Infinity))
	const vera_3590 = kevin_6488.filter(seppe_9435 => seppe_9435.diff !== null && seppe_9435.diff >= 1).length
	const maya_9385 = kevin_6488.filter(roos_9220 => roos_9220.diff !== null && roos_9220.diff <= -1).length
	const daan_9737 = yvonne_8804.total !== null && anouk_5356.total !== null ? anouk_5356.total - yvonne_8804.total : null
	const maarten_8664 = daan_7685 => (daan_7685 === null ? '—' : `${daan_7685.toFixed(1)}%`)
	const tim_1625 = anouk_2005 => {
		if (anouk_2005 === null) return `<span class="gg-t-badge gg-t-flat">—</span>`
		const nina_5404 = anouk_2005 >= 1 ? 'up' : anouk_2005 <= -1 ? 'down' : 'flat'
		const thomas_6723 = nina_5404 === 'up' ? '▲' : nina_5404 === 'down' ? '▼' : '●'
		return `<span class="gg-t-badge gg-t-${nina_5404}">${thomas_6723} ${anouk_2005 > 0 ? '+' : ''}${anouk_2005.toFixed(1)}%</span>`
	}
	const aaron_7497 = (zoe_9891, laura_6532) =>
		zoe_9891 === null ? '' : `<span class="gg-pc-bar ${laura_6532}"><i style="width:${Math.min(Math.max(zoe_9891, 0), 100).toFixed(0)}%"></i></span>`
	const jelle_6480 = yannick_1770 =>
		finn_2257
			.map(roos_5811 => `<option value="${koen_2998(roos_5811)}"${roos_5811 === yannick_1770 ? ' selected' : ''}>${koen_2998(roos_5811)}</option>`)
			.join('')
	const nina_6166 = kevin_6488
		.map(
			lisa_1418 => `<tr>
        <th scope="row">${koen_2998(lisa_1418.course)}</th>
        <td>${maarten_8664(lisa_1418.a)}${aaron_7497(lisa_1418.a, 'gg-pc-a')}</td>
        <td>${maarten_8664(lisa_1418.b)}${aaron_7497(lisa_1418.b, 'gg-pc-b')}</td>
        <td>${tim_1625(lisa_1418.diff)}</td>
      </tr>`
		)
		.join('')
	finn_2386.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar">
        <h2>Periodes vergelijken</h2>
        <div class="gg-pc-pick">
          <select class="gg-pc-select" data-side="a" aria-label="Eerste periode">${jelle_6480(eli_8189.a)}</select>
          <span>met</span>
          <select class="gg-pc-select" data-side="b" aria-label="Tweede periode">${jelle_6480(eli_8189.b)}</select>
          <button type="button" class="gg-export gg-pc-swap" title="Wissel de periodes">⇄</button>
        </div>
      </div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>${koen_2998(eli_8189.a)}</small><strong>${maarten_8664(yvonne_8804.total)}</strong><span>${yvonne_8804.byCourse.size} vakken</span></div>
        <div class="gg-t-kpi"><small>${koen_2998(eli_8189.b)}</small><strong>${maarten_8664(anouk_5356.total)}</strong><span>${anouk_5356.byCourse.size} vakken</span></div>
        <div class="gg-t-kpi"><small>Verandering totaal</small><strong class="gg-t-text-${daan_9737 === null ? 'flat' : daan_9737 >= 1 ? 'up' : daan_9737 <= -1 ? 'down' : 'flat'}">${daan_9737 === null ? '—' : `${daan_9737 > 0 ? '+' : ''}${daan_9737.toFixed(1)}%`}</strong><span>van ${koen_2998(eli_8189.a)} naar ${koen_2998(eli_8189.b)}</span></div>
        <div class="gg-t-kpi"><small>Beter / slechter</small><strong><span class="gg-t-text-up">▲ ${vera_3590}</span> <span class="gg-t-text-down">▼ ${maya_9385}</span></strong><span>vakken</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Per vak</h3>
        <p class="gg-t-sub">Verschil = ${koen_2998(eli_8189.b)} min ${koen_2998(eli_8189.a)}. Vanaf 1% telt als stijging of daling.</p>
        <table class="gg-table gg-pc-table">
          <thead><tr><th>Vak</th><th>${koen_2998(eli_8189.a)}</th><th>${koen_2998(eli_8189.b)}</th><th>Verschil</th></tr></thead>
          <tbody>${nina_6166}</tbody>
        </table>
      </section>
    </div>`
	finn_2386.querySelectorAll('.gg-pc-select').forEach(ines_8816 => {
		ines_8816.addEventListener('change', () => {
			eli_8189[ines_8816.dataset.side] = ines_8816.value
			maya_9013(sofia_7242)
		})
	})
	finn_2386.querySelector('.gg-pc-swap')?.addEventListener('click', () => {
		;[eli_8189.a, eli_8189.b] = [eli_8189.b, eli_8189.a]
		maya_9013(sofia_7242)
	})
}
const sofia_7686 = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
function katie_4491(zoe_7771) {
	const lisa_2245 = String(zoe_7771 || '').trim()
	let stefan_5004 = lisa_2245.match(/^(\d{4})-(\d{2})-(\d{2})/)
	if (stefan_5004) return new Date(Date.UTC(+stefan_5004[1], +stefan_5004[2] - 1, +stefan_5004[3]))
	stefan_5004 = lisa_2245.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/)
	if (stefan_5004) return new Date(Date.UTC(+stefan_5004[3], +stefan_5004[2] - 1, +stefan_5004[1]))
	return null
}
function eva_9758(tessa_4067) {
	const zoe_1972 = (tessa_4067.getUTCDay() + 6) % 7
	return new Date(tessa_4067.getTime() - zoe_1972 * 86400000)
}
function rick_2162(sam_1418) {
	const nina_8840 = new Date(sam_1418.getTime() + 3 * 86400000)
	const koen_3004 = new Date(Date.UTC(nina_8840.getUTCFullYear(), 0, 1))
	return Math.ceil(((nina_8840 - koen_3004) / 86400000 + 1) / 7)
}
function mila_7634(sofia_8083) {
	const finn_2508 = new Date(sofia_8083.getTime() + 6 * 86400000)
	const quinn_9930 = maya_5026 => `${maya_5026.getUTCDate()} ${sofia_7686[maya_5026.getUTCMonth()]}`
	return `${quinn_9930(sofia_8083)} – ${quinn_9930(finn_2508)} ${finn_2508.getUTCFullYear()}`
}
function sam_3007(bram_6860) {
	const amber_9435 = []
	let ines_5615 = 0
	jelle_8360(bram_6860).forEach(leon_1962 => {
		if (!Number.isFinite(leon_1962.actualNumerator) || !(leon_1962.actualDenominator > 0)) return
		const xander_8507 = katie_4491(leon_1962.date === '—' ? '' : leon_1962.date)
		if (!xander_8507) {
			ines_5615 += 1
			return
		}
		amber_9435.push({
			course: leon_1962.course,
			name: leon_1962.name,
			date: xander_8507,
			n: leon_1962.actualNumerator,
			d: leon_1962.actualDenominator,
			pct: (leon_1962.actualNumerator / leon_1962.actualDenominator) * 100,
			score: leon_1962.actualScore
		})
	})
	amber_9435.sort((mila_6653, fleur_6406) => mila_6653.date - fleur_6406.date)
	const luna_9077 = new Map()
	amber_9435.forEach(zara_4783 => {
		const yara_2244 = eva_9758(zara_4783.date).getTime()
		if (!luna_9077.has(yara_2244)) luna_9077.set(yara_2244, [])
		luna_9077.get(yara_2244).push(zara_4783)
	})
	const yara_1765 = {
		n: 0,
		d: 0
	}
	const casper_8274 = new Map()
	const jelle_6245 = casper_2127 => (casper_2127 && casper_2127.d > 0 ? (casper_2127.n / casper_2127.d) * 100 : null)
	const ward_3108 = [...luna_9077.keys()]
		.sort((roos_6154, finn_2727) => roos_6154 - finn_2727)
		.map(robin_3563 => {
			const hans_2243 = luna_9077.get(robin_3563)
			const maarten_8497 = jelle_6245(yara_1765)
			const maya_1444 = new Map([...casper_8274].map(([casper_5425, alex_8739]) => [casper_5425, jelle_6245(alex_8739)]))
			hans_2243.forEach(lotte_9471 => {
				yara_1765.n += lotte_9471.n
				yara_1765.d += lotte_9471.d
				const finn_8994 = casper_8274.get(lotte_9471.course) || {
					n: 0,
					d: 0
				}
				finn_8994.n += lotte_9471.n
				finn_8994.d += lotte_9471.d
				casper_8274.set(lotte_9471.course, finn_8994)
			})
			const dylan_4593 = jelle_6245(yara_1765)
			const daan_4119 = hans_2243.reduce((bram_1195, tim_4738) => bram_1195 + tim_4738.n, 0)
			const lars_7010 = hans_2243.reduce((lotte_1667, max_6671) => lotte_1667 + max_6671.d, 0)
			const fleur_7714 = [...new Set(hans_2243.map(dylan_6977 => dylan_6977.course))]
				.sort((yara_8696, xander_5764) => yara_8696.localeCompare(xander_5764, 'nl'))
				.map(koen_9506 => {
					const lotte_6277 = jelle_6245(casper_8274.get(koen_9506))
					const eli_3120 = maya_1444.get(koen_9506) ?? null
					return {
						course: koen_9506,
						now: lotte_6277,
						delta: eli_3120 === null ? null : lotte_6277 - eli_3120
					}
				})
			return {
				monday: new Date(robin_3563),
				list: hans_2243,
				weekAvg: lars_7010 > 0 ? (daan_4119 / lars_7010) * 100 : null,
				after: dylan_4593,
				delta: maarten_8497 === null ? null : dylan_4593 - maarten_8497,
				courses: fleur_7714
			}
		})
	return {
		weeks: ward_3108,
		undated: ines_5615
	}
}
function kevin_5135(leon_3100) {
	const fleur_3537 = document.getElementById('milo_6874')
	if (!fleur_3537) return
	const {weeks: seppe_5011, undated: hans_9714} = sam_3007(leon_3100)
	if (!seppe_5011.length) {
		fleur_3537.innerHTML = `<div class="gg-loading">Nog geen punten met een datum om weken te tonen.</div>`
		return
	}
	const alex_4734 = [...seppe_5011]
		.reverse()
		.find(
			bas_3540 => bas_3540.monday.getTime() < eva_9758(new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()))).getTime()
		)
	if (alex_4734)
		chrome.storage.local.set({
			yalsify_week_seen: alex_4734.monday.getTime()
		})
	const ines_6848 = xander_7724 => {
		if (xander_7724 === null || xander_7724 === undefined) return `<span class="gg-t-badge gg-t-flat">eerste week</span>`
		const rick_6105 = xander_7724 >= 0.5 ? 'up' : xander_7724 <= -0.5 ? 'down' : 'flat'
		const sam_3947 = rick_6105 === 'up' ? '▲' : rick_6105 === 'down' ? '▼' : '●'
		return `<span class="gg-t-badge gg-t-${rick_6105}">${sam_3947} ${xander_7724 > 0 ? '+' : ''}${xander_7724.toFixed(1)}%</span>`
	}
	const noah_7575 = seppe_5011.filter(dylan_5580 => dylan_5580.delta !== null)
	const ines_7365 = [...noah_7575].sort((koen_5728, ruben_8675) => ruben_8675.delta - koen_5728.delta)[0]
	const jules_2688 = [...noah_7575].sort((roos_4943, max_6742) => roos_4943.delta - max_6742.delta)[0]
	let ben_6654 = 0
	for (let hans_5769 = seppe_5011.length - 1; hans_5769 > 0 && seppe_5011[hans_5769].delta >= 0.5; hans_5769 -= 1) ben_6654 += 1
	const zara_5855 = quinn_5159 => (quinn_5159 ? `Week ${rick_2162(quinn_5159.monday)}` : '—')
	const koen_8688 = 720
	const quinn_4748 = 130
	const eva_5693 = Math.max(1, ...noah_7575.map(laura_6512 => Math.abs(laura_6512.delta)))
	const jelle_5329 = koen_8688 / seppe_5011.length
	const yara_4599 = quinn_4748 / 2
	const anouk_6070 = seppe_5011
		.map((sara_5041, lotte_2242) => {
			if (sara_5041.delta === null) return ''
			const lisa_7413 = (Math.abs(sara_5041.delta) / eva_5693) * (yara_4599 - 8)
			const eli_1475 = sara_5041.delta >= 0
			return `<rect x="${(lotte_2242 * jelle_5329 + jelle_5329 * 0.18).toFixed(1)}" y="${(eli_1475 ? yara_4599 - lisa_7413 : yara_4599).toFixed(1)}" width="${(jelle_5329 * 0.64).toFixed(1)}" height="${Math.max(lisa_7413, 1).toFixed(1)}" fill="${eli_1475 ? '#2e9e5b' : '#d6414f'}"><title>${zara_5855(sara_5041)} · ${sara_5041.delta > 0 ? '+' : ''}${sara_5041.delta.toFixed(1)}%</title></rect>`
		})
		.join('')
	const max_7543 = `<svg class="gg-t-chart" viewBox="0 0 ${koen_8688} ${quinn_4748}" role="img" aria-label="Verandering van je gemiddelde per week">
    <line class="gg-t-grid" x1="0" x2="${koen_8688}" y1="${yara_4599}" y2="${yara_4599}"/>${anouk_6070}
  </svg>`
	const leon_9802 = [...seppe_5011]
		.reverse()
		.map(thomas_1277 => {
			const casper_4845 = [...thomas_1277.list]
				.sort((milo_1161, sofia_1657) => milo_1161.date - sofia_1657.date || milo_1161.course.localeCompare(sofia_1657.course, 'nl'))
				.map(vera_1969 => {
					const eli_2080 = anouk_8236(vera_1969.pct)
					return `<tr>
            <th scope="row">${koen_2998(vera_1969.course)}</th>
            <td>${koen_2998(vera_1969.name || 'Evaluatie')}</td>
            <td><span class="gg-pcell ${eli_2080}"><b>${koen_2998(vera_1969.score)}</b><i>${Math.round(vera_1969.pct)}%</i></span></td>
          </tr>`
				})
				.join('')
			const milo_2395 = thomas_1277.courses
				.map(
					emma_7631 =>
						`<li><span>${koen_2998(emma_7631.course)}</span><span>${emma_7631.now.toFixed(1)}% ${emma_7631.delta === null ? '<span class="gg-t-badge gg-t-flat">nieuw</span>' : ines_6848(emma_7631.delta)}</span></li>`
				)
				.join('')
			return `<article class="gg-t-card gg-week">
        <header class="gg-week-head">
          <div><h3>${zara_5855(thomas_1277)}</h3><p class="gg-t-sub">${mila_7634(thomas_1277.monday)}</p></div>
          <div class="gg-week-stats">
            <span><small>Punten</small><strong>${thomas_1277.list.length}</strong></span>
            <span><small>Weekgemiddelde</small><strong>${thomas_1277.weekAvg.toFixed(1)}%</strong></span>
            <span><small>Totaal</small><strong>${thomas_1277.after.toFixed(1)}%</strong></span>
            ${ines_6848(thomas_1277.delta)}
          </div>
        </header>
        <table class="gg-pc-table"><tbody>${casper_4845}</tbody></table>
        <ul class="gg-t-list gg-week-changes" aria-label="Verandering per vak">${milo_2395}</ul>
      </article>`
		})
		.join('')
	fleur_3537.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar"><h2>Weekoverzicht</h2></div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>Weken met punten</small><strong>${seppe_5011.length}</strong><span>${hans_9714 ? `${hans_9714} punten zonder datum overgeslagen` : 'alle punten met datum'}</span></div>
        <div class="gg-t-kpi"><small>Beste week</small><strong class="gg-t-text-up">${ines_7365 ? `${zara_5855(ines_7365)} · +${ines_7365.delta.toFixed(1)}%` : '—'}</strong><span>${ines_7365 ? mila_7634(ines_7365.monday) : ''}</span></div>
        <div class="gg-t-kpi"><small>Zwaarste week</small><strong class="gg-t-text-down">${jules_2688 ? `${zara_5855(jules_2688)} · ${jules_2688.delta.toFixed(1)}%` : '—'}</strong><span>${jules_2688 ? mila_7634(jules_2688.monday) : ''}</span></div>
        <div class="gg-t-kpi"><small>Weken op rij gestegen</small><strong>${ben_6654}</strong><span>tot en met de laatste week</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Verandering per week</h3>
        <p class="gg-t-sub">Hoeveel je totaalgemiddelde omhoog (groen) of omlaag (rood) ging door de punten van die week.</p>
        ${max_7543}
      </section>
      ${leon_9802}
    </div>`
}
let yvonne_6187 = null
function ben_7575() {
	const sofia_1121 = document.getElementById(jelle_1885)
	if (!sofia_1121) return
	const olivia_3637 = document.querySelector('.sidebar-results')
	if (!olivia_3637) {
		sofia_1121.classList.remove('gg-docked')
		return
	}
	const lotte_7310 = document.querySelector('header[class*="topbar"]') || document.querySelector('[class*="topbar"]') || document.querySelector('header')
	sofia_1121.style.setProperty('--gg-dock-left', `${Math.round(olivia_3637.getBoundingClientRect().right)}px`)
	sofia_1121.style.setProperty('--gg-dock-top', `${lotte_7310 ? Math.round(lotte_7310.getBoundingClientRect().bottom) : 0}px`)
	sofia_1121.classList.add('gg-docked')
	if (!yvonne_6187 && typeof ResizeObserver === 'function') {
		yvonne_6187 = new ResizeObserver(ben_7575)
		yvonne_6187.observe(olivia_3637)
	}
}
window.addEventListener('resize', () => {
	if (!document.getElementById(jelle_1885)?.hidden) ben_7575()
})
const nina_5943 = 'yalsifyTourSeen'
const wout_9401 = 'gg-tour-style'
const ruben_3981 = 'gg-tour'
const emma_9317 = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
const victor_6892 = 'yalsifyRossiSkin'
const aaron_5011 = [
	{
		id: 'anouk_2368',
		label: 'Kerstmuts',
		need: 0
	},
	{
		id: 'yannick_1065',
		label: 'Zonnebril',
		need: 3
	},
	{
		id: 'fleur_3133',
		label: 'Studentenpet',
		need: 7
	},
	{
		id: 'lisa_3561',
		label: 'Kroon',
		need: 30
	}
]
const anouk_7566 = {
	santa: `<path d="M82 86C90 46 138 20 190 38 176 50 170 68 174 86Z" fill="#daan_1408"/><rect x="76" y="76" width="104" height="22" rx="11" fill="#yara_5242" stroke="#rick_1563" stroke-width="2"/><circle cx="192" cy="38" r="13" fill="#yara_5242" stroke="#rick_1563" stroke-width="2"/>`,
	shades: `<rect x="72" y="113" width="44" height="28" rx="12" fill="#2b2f36"/><rect x="140" y="113" width="44" height="28" rx="12" fill="#2b2f36"/><rect x="114" y="120" width="28" height="6" fill="#2b2f36"/><path d="M80 121H96M148 121H164" stroke="#yara_5242" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>`,
	cap: `<path d="M92 66V88Q128 104 164 88V66Q128 78 92 66Z" fill="#3a3f48"/><path d="M128 20L218 52L128 84L38 52Z" fill="#2b2f36" stroke="#1d2026" stroke-width="2"/><path d="M128 52L206 56V92" fill="none" stroke="#anouk_1554" stroke-width="4" stroke-linecap="round"/><circle cx="206" cy="94" r="6" fill="#anouk_1554"/>`,
	easter: `<path d="M148 196Q148 180 186 180 224 180 224 196" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><ellipse cx="170" cy="200" rx="9" ry="12" fill="#tim_9607" stroke="#yvonne_5407" stroke-width="1.5"/><ellipse cx="188" cy="198" rx="9" ry="12" fill="#6ec1e4" stroke="#4aa3c9" stroke-width="1.5"/><ellipse cx="205" cy="200" rx="9" ry="12" fill="#xander_5124" stroke="#ben_2380" stroke-width="1.5"/><path d="M152 206H222L214 242H160Z" fill="#sofia_6061" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/><path d="M156 218H218M159 230H215" stroke="#8a5a2b" stroke-width="2.5" opacity=".6"/>`,
	pumpkin: `<ellipse cx="128" cy="62" rx="40" ry="25" fill="#katie_3795" stroke="#stefan_1303" stroke-width="3"/><path d="M112 40Q104 62 112 85M144 40Q152 62 144 85" fill="none" stroke="#stefan_1303" stroke-width="3"/><path d="M125 38Q123 22 136 15" fill="none" stroke="#4b7a2b" stroke-width="8" stroke-linecap="round"/>`,
	heart: `<path d="M128 92C86 62 100 26 128 48 156 26 170 62 128 92Z" fill="#mila_1845" stroke="#yvonne_7479" stroke-width="3" stroke-linejoin="round"/><path d="M108 46Q101 52 103 60" fill="none" stroke="#yara_5242" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`,
	mitre: `<path d="M86 88L98 34Q128 4 158 34L170 88Z" fill="#sara_3017" stroke="#8f1620" stroke-width="3" stroke-linejoin="round"/><rect x="82" y="78" width="92" height="13" rx="6" fill="#anouk_1554" stroke="#pieter_5964" stroke-width="2"/><path d="M128 24V58M112 40H144" stroke="#anouk_1554" stroke-width="6" stroke-linecap="round"/>`,
	party: `<path d="M128 6L94 90H162Z" fill="#7c4dff" stroke="#5a32c8" stroke-width="3" stroke-linejoin="round"/><circle cx="122" cy="48" r="4" fill="#tim_9607"/><circle cx="136" cy="64" r="4" fill="#xander_5124"/><circle cx="116" cy="76" r="4" fill="#6ec1e4"/><circle cx="128" cy="8" r="9" fill="#tim_9607" stroke="#yvonne_5407" stroke-width="2"/>`,
	crown: `<path d="M84 94L88 48L108 70L128 40L148 70L168 48L172 94Z" fill="#anouk_1554" stroke="#pieter_5964" stroke-width="3" stroke-linejoin="round"/><circle cx="88" cy="48" r="5" fill="#daan_1408"/><circle cx="128" cy="40" r="5" fill="#daan_1408"/><circle cx="168" cy="48" r="5" fill="#daan_1408"/>`
}
let niels_1075 = 'auto'
let bas_4939 = 0
let ruben_6517 = ''
function finn_6551(eva_5017 = new Date()) {
	const seppe_7309 = /^\d{4}-(\d{2})-(\d{2})$/.exec(ruben_6517)
	return !!seppe_7309 && Number(seppe_7309[1]) === eva_5017.getMonth() + 1 && Number(seppe_7309[2]) === eva_5017.getDate()
}
function sara_4438(eli_1969 = new Date()) {
	const aaron_6369 = (eli_1969.getMonth() + 1) * 100 + eli_1969.getDate()
	if ((aaron_6369 >= 1212 && aaron_6369 <= 1221) || (aaron_6369 >= 115 && aaron_6369 <= 130) || (aaron_6369 >= 601 && aaron_6369 <= 625)) return 'cap'
	if (aaron_6369 >= 1201 || aaron_6369 <= 106) return 'santa'
	if (aaron_6369 >= 626 && aaron_6369 <= 831) return 'shades'
	return ''
}
function quinn_9958(vera_2741) {
	const eva_5904 = vera_2741 % 19,
		niels_3435 = Math.floor(vera_2741 / 100),
		ben_9158 = vera_2741 % 100
	const rick_1322 = Math.floor(niels_3435 / 4),
		lisa_8032 = niels_3435 % 4,
		luna_2100 = Math.floor((niels_3435 + 8) / 25)
	const noah_6908 = Math.floor((niels_3435 - luna_2100 + 1) / 3),
		roos_9112 = (19 * eva_5904 + niels_3435 - rick_1322 - noah_6908 + 15) % 30
	const kevin_6626 = Math.floor(ben_9158 / 4),
		stijn_9226 = ben_9158 % 4,
		nina_5660 = (32 + 2 * lisa_8032 + 2 * kevin_6626 - roos_9112 - stijn_9226) % 7
	const mila_1598 = Math.floor((eva_5904 + 11 * roos_9112 + 22 * nina_5660) / 451)
	const lotte_1839 = Math.floor((roos_9112 + nina_5660 - 7 * mila_1598 + 114) / 31)
	const leon_7872 = ((roos_9112 + nina_5660 - 7 * mila_1598 + 114) % 31) + 1
	return new Date(vera_2741, lotte_1839 - 1, leon_7872)
}
function maya_4869(jules_8647 = new Date()) {
	const alex_2444 = (jules_8647.getMonth() + 1) * 100 + jules_8647.getDate()
	if (alex_2444 >= 1204 && alex_2444 <= 1226) return 'santa'
	if (alex_2444 >= 1115 && alex_2444 <= 1203) return 'mitre'
	if (alex_2444 >= 1024 && alex_2444 <= 1101) return 'pumpkin'
	if (alex_2444 >= 210 && alex_2444 <= 214) return 'heart'
	const jules_9607 = new Date(jules_8647.getFullYear(), jules_8647.getMonth(), jules_8647.getDate())
	const ben_5642 = quinn_9958(jules_8647.getFullYear())
	const pieter_1037 = Math.round((jules_9607 - ben_5642) / 86400000)
	if (pieter_1037 >= -7 && pieter_1037 <= 1) return 'easter'
	return ''
}
function maya_9629() {
	if (niels_1075 === 'none') return ''
	if (finn_6551()) return 'party'
	const emma_8025 = maya_4869()
	if (emma_8025) return emma_8025
	const leon_6434 = aaron_5011.find(zara_3078 => zara_3078.id === niels_1075)
	if (leon_6434 && bas_4939 >= leon_6434.need) return leon_6434.id
	return sara_4438()
}
function hans_8668() {
	return anouk_7566[maya_9629()] || ''
}
function fleur_6498() {
	return emma_9317 + hans_8668() + '</svg>'
}
try {
	chrome.storage.local.get(
		{
			[victor_6892]: 'auto',
			yalsifyStreak: null,
			yalsifyBirthday: ''
		},
		bas_4108 => {
			void chrome.runtime.lastError
			ruben_6517 = bas_4108.yalsifyBirthday || ''
			niels_1075 = bas_4108[victor_6892] || 'auto'
			bas_4939 = Number(bas_4108.yalsifyStreak?.best) || 0
			roos_3935()
		}
	)
	chrome.storage.onChanged.addListener((rick_9089, sofia_9528) => {
		if (sofia_9528 !== 'local' || !(rick_9089[victor_6892] || rick_9089.yalsifyStreak || rick_9089.yalsifyBirthday)) return
		if (rick_9089.yalsifyBirthday) ruben_6517 = rick_9089.yalsifyBirthday.newValue || ''
		if (rick_9089[victor_6892]) niels_1075 = rick_9089[victor_6892].newValue || 'auto'
		if (rick_9089.yalsifyStreak) bas_4939 = Number(rick_9089.yalsifyStreak.newValue?.best) || 0
		roos_3935()
	})
} catch (max_8900) {}
function roos_3935() {
	document.querySelectorAll('.gg-tour-fox, .gg-rossi').forEach(ines_6182 => {
		ines_6182.innerHTML = fleur_6498()
	})
}
const nina_3140 = [
	{
		target: null,
		title: 'Hey, ik ben Rossi',
		text: 'Ik loop met je langs alle knoppen bovenaan. Eerst de tabbladen, daarna de knoppen rechtsboven.'
	},
	{
		tab: 'Overzicht',
		title: 'Overzicht',
		text: 'Je gemiddelde, je beste en zwakste vak en een kaart per vak met al je toetsen.'
	},
	{
		tab: 'Trends',
		title: 'Trends',
		text: 'Welke vakken stijgen of dalen, en hoe je gemiddelde over de tijd loopt.'
	},
	{
		tab: 'Periodes',
		title: 'Periodes',
		text: 'Zet twee periodes naast elkaar om ze te vergelijken.'
	},
	{
		tab: 'Weken',
		title: 'Weken',
		text: 'Wat er per week veranderd is. Bij een nieuwe week krijgt het extensie-icoon één keer een badge met het weeknummer.'
	},
	{
		tab: 'Kalender',
		title: 'Kalender',
		text: 'Je toetsen per dag in een maandkalender, met drukke weken. Het gaat om toetsen waarvoor je al punten hebt.'
	},
	{
		tab: 'Wat als',
		title: 'Wat als',
		text: 'Probeer uit wat een volgend punt met je gemiddelde doet, of bereken welk punt je nodig hebt voor een doel.'
	},
	{
		tab: 'Vergelijken',
		title: 'Vergelijken',
		text: 'Vergelijk je gemiddelde met dat van klasgenoten en beheer je klasgroepen. Je moet daarvoor ingelogd zijn bij de chat.'
	},
	{
		tab: 'Rapport',
		title: 'Rapport',
		text: 'Maakt een puntenrapport dat je als pdf kunt downloaden.'
	},
	{
		target: '.gg-discord-header',
		title: 'Discord',
		text: 'Naar de Yalsify-server voor vragen en meldingen.'
	},
	{
		target: '.gg-yals-home',
		title: 'YALS',
		text: 'Opent de YALS-website.'
	},
	{
		target: '#gg-settings-trigger',
		title: 'Punteninstellingen',
		text: 'Kleuren, drempels voor voldoende en goed, en welke onderdelen je ziet.'
	},
	{
		target: '#gg-ads-trigger',
		title: 'Extensies van dezelfde maker',
		text: 'Andere extensies en projecten van dezelfde maker. De links gaan naar de Chrome Web Store.'
	},
	{
		target: '#gg-tour-trigger',
		title: 'Rondleiding',
		text: 'Start deze rondleiding opnieuw.'
	},
	{
		target: '#gg-help-trigger',
		title: 'Uitleg',
		text: 'Uitleg bij alle onderdelen van Yalsify.'
	},
	{
		target: '#gg-yals-sync',
		title: 'Sync with YALS',
		text: 'Stuurt je punten door naar je YALS-account. De knop werkt pas als je punten geladen zijn.'
	},
	{
		target: '#gg-back',
		title: 'Sluiten',
		text: 'Sluit het puntenoverzicht en brengt je terug naar Smartschool.'
	},
	{
		target: null,
		title: 'Dat was het',
		text: 'Succes met je punten.'
	}
]
let eli_6732 = null
function olivia_2067() {
	if (document.getElementById(wout_9401)) return
	const sofia_2656 = document.createElement('style')
	sofia_2656.id = wout_9401
	sofia_2656.textContent = `
    #${ruben_3981} { position:fixed;inset:0;z-index:2147483000;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #${ruben_3981} .gg-tour-spot { position:fixed;border-radius:8px;box-shadow:0 0 0 9999px rgba(24,32,45,.55);transition:all .2s ease;pointer-events:none; }
    #${ruben_3981} .gg-tour-card { position:fixed;width:min(340px,calc(100vw - 24px));padding:14px 16px 12px;border:1px solid #katie_7304;border-radius:8px;background:#yara_5242;color:#27323c;box-shadow:0 6px 24px rgba(0,0,0,.25); }
    #${ruben_3981} .gg-tour-top { display:flex;align-items:center;gap:10px;margin-bottom:6px; }
    #${ruben_3981} .gg-tour-fox { flex:none;width:44px;height:44px; }
    #${ruben_3981} .gg-tour-fox svg { width:100%;height:100%; }
    #${ruben_3981} .gg-tour-title { font-size:15px;font-weight:700; }
    #${ruben_3981} .gg-tour-name { color:#707982;font-size:11px; }
    #${ruben_3981} .gg-tour-text { margin:0 0 12px;color:#4a5560; }
    #${ruben_3981} .gg-tour-foot { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    #${ruben_3981} .gg-tour-count { color:#707982;font-size:12px;white-space:nowrap; }
    #${ruben_3981} .gg-tour-btns { display:flex;gap:6px; }
    #${ruben_3981} button { height:32px;padding:0 12px;border:1px solid #aaron_2065;border-radius:6px;background:#yara_5242;color:#27323c;font:inherit;font-size:13px;font-weight:600;cursor:pointer; }
    #${ruben_3981} button.gg-tour-next { border-color:#eva_7652;background:#eva_7652;color:#yara_5242; }
    #${ruben_3981} button.gg-tour-skip { border-color:transparent;background:none;color:#707982; }
    #${ruben_3981} button:focus-visible { outline:2px solid #245eaa;outline-offset:2px; }
    .gg-tour-btn { height:34px;padding:0 12px;flex-shrink:0;border:1px solid #ines_9520;border-radius:5px;background:#yara_5242;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gg-tour-btn:hover,.gg-tour-btn:focus-visible { border-color:#315fbd;background:#jasmine_5715;color:#315fbd;outline:none; }
    body.gg-smpp #${jelle_1885} .gg-tour-btn { background:var(--color-base01,#yara_5242);border-color:var(--color-base02,#ines_9520);color:var(--color-text,#526174); }
    @media (prefers-reduced-motion:reduce) { #${ruben_3981} .gg-tour-spot { transition:none; } }
  `
	document.head.appendChild(sofia_2656)
}
function pieter_2444(yara_8767) {
	const alex_3913 = [...document.querySelectorAll(`#${jelle_1885} #eli_3866 .gg-tab`)].find(nina_8530 => nina_8530.textContent.trim() === yara_8767)
	if (alex_3913 && !alex_3913.classList.contains('gg-active')) alex_3913.click()
}
function laura_7765() {
	if (eli_6732?.initialTab) pieter_2444(eli_6732.initialTab)
	document.getElementById(ruben_3981)?.remove()
	document.removeEventListener('keydown', thomas_8372, true)
	window.removeEventListener('resize', bram_4142)
	eli_6732 = null
}
function thomas_8372(quinn_5855) {
	if (!eli_6732) return
	if (quinn_5855.key === 'Escape') {
		quinn_5855.stopPropagation()
		laura_7765()
	} else if (quinn_5855.key === 'ArrowRight' || quinn_5855.key === 'Enter') {
		quinn_5855.preventDefault()
		quinn_5855.stopPropagation()
		alex_3894(1)
	} else if (quinn_5855.key === 'ArrowLeft') {
		quinn_5855.preventDefault()
		quinn_5855.stopPropagation()
		alex_3894(-1)
	}
}
function alex_3894(niels_5414) {
	if (!eli_6732) return
	const kevin_2979 = eli_6732.index + niels_5414
	if (kevin_2979 < 0) return
	if (kevin_2979 >= nina_3140.length) {
		laura_7765()
		return
	}
	eli_6732.index = kevin_2979
	lars_3977()
}
function bram_4142() {
	if (eli_6732) lars_3977()
}
function lars_3977() {
	const yara_2945 = document.getElementById(ruben_3981)
	const anouk_2225 = document.getElementById(jelle_1885)
	if (!yara_2945 || !anouk_2225 || anouk_2225.hidden) {
		laura_7765()
		return
	}
	const sofia_4518 = nina_3140[eli_6732.index]
	const jules_4918 = eli_6732.index === nina_3140.length - 1
	let aaron_7696 = null
	if (sofia_4518.tab) {
		aaron_7696 = [...anouk_2225.querySelectorAll('#eli_3866 .gg-tab')].find(maarten_4260 => maarten_4260.textContent.trim() === sofia_4518.tab) || null
	} else if (sofia_4518.target) aaron_7696 = anouk_2225.querySelector(sofia_4518.target)
	if (sofia_4518.tab && aaron_7696) pieter_2444(sofia_4518.tab)
	aaron_7696?.scrollIntoView?.({
		block: 'nearest',
		inline: 'nearest'
	})
	let seppe_5192 = aaron_7696?.getBoundingClientRect()
	if (!seppe_5192 || seppe_5192.width < 2 || seppe_5192.height < 2 || aaron_7696.closest('[hidden]')) {
		aaron_7696 = null
		seppe_5192 = null
	}
	const roos_4811 = yara_2945.querySelector('.gg-tour-spot')
	const laura_8982 = yara_2945.querySelector('.gg-tour-card')
	laura_8982.querySelector('.gg-tour-title').textContent = sofia_4518.title
	laura_8982.querySelector('.gg-tour-text').textContent = sofia_4518.text
	laura_8982.querySelector('.gg-tour-count').textContent = `${eli_6732.index + 1} / ${nina_3140.length}`
	laura_8982.querySelector('.gg-tour-prev').hidden = eli_6732.index === 0
	laura_8982.querySelector('.gg-tour-skip').hidden = jules_4918
	laura_8982.querySelector('.gg-tour-next').textContent = jules_4918 ? 'Sluiten' : eli_6732.index === 0 ? 'Ok' : 'Volgende'
	const pieter_7643 = window.innerWidth
	const eli_6915 = window.innerHeight
	if (seppe_5192) {
		const niels_6620 = 6
		const leon_5997 = Math.max(0, seppe_5192.top - niels_6620)
		const finn_2246 = Math.max(0, seppe_5192.left - niels_6620)
		const aaron_2610 = Math.min(eli_6915 - leon_5997, seppe_5192.height + niels_6620 * 2)
		Object.assign(roos_4811.style, {
			top: leon_5997 + 'px',
			left: finn_2246 + 'px',
			width: Math.min(pieter_7643 - finn_2246, seppe_5192.width + niels_6620 * 2) + 'px',
			height: Math.min(aaron_2610, eli_6915 * 0.7) + 'px'
		})
	} else {
		Object.assign(roos_4811.style, {
			top: '50%',
			left: '50%',
			width: '0px',
			height: '0px'
		})
	}
	const yara_9189 = laura_8982.getBoundingClientRect()
	let jelle_2942
	let sara_6603
	if (seppe_5192) {
		const sara_8189 = parseFloat(roos_4811.style.top) + parseFloat(roos_4811.style.height)
		const zara_6261 = sara_8189 + 12
		jelle_2942 = zara_6261 + yara_9189.height <= eli_6915 - 8 ? zara_6261 : Math.max(8, parseFloat(roos_4811.style.top) - yara_9189.height - 12)
		if (jelle_2942 < 8 || jelle_2942 + yara_9189.height > eli_6915 - 8) jelle_2942 = Math.max(8, eli_6915 - yara_9189.height - 16)
		sara_6603 = Math.min(Math.max(8, seppe_5192.left + seppe_5192.width / 2 - yara_9189.width / 2), pieter_7643 - yara_9189.width - 8)
	} else {
		jelle_2942 = Math.max(8, (eli_6915 - yara_9189.height) / 2)
		sara_6603 = Math.max(8, (pieter_7643 - yara_9189.width) / 2)
	}
	laura_8982.style.top = Math.round(jelle_2942) + 'px'
	laura_8982.style.left = Math.round(sara_6603) + 'px'
	laura_8982.querySelector('.gg-tour-next').focus({
		preventScroll: true
	})
}
function eli_2759() {
	const xander_4091 = document.getElementById(jelle_1885)
	if (!xander_4091 || xander_4091.hidden) return
	laura_7765()
	olivia_2067()
	const zoe_7238 = xander_4091.querySelector('#emma_9545')
	if (zoe_7238 && !zoe_7238.hidden) xander_4091.querySelector('#eli_6113')?.click()
	xander_4091.querySelector('#stijn_7091')?.click()
	xander_4091.querySelector('#casper_1115')?.click()
	const bram_3493 = document.createElement('div')
	bram_3493.id = ruben_3981
	bram_3493.setAttribute('role', 'dialog')
	bram_3493.setAttribute('aria-modal', 'true')
	bram_3493.setAttribute('aria-label', 'Rondleiding door Rossi')
	bram_3493.innerHTML = `
    <div class="gg-tour-spot"></div>
    <div class="gg-tour-card">
      <div class="gg-tour-top"><div class="gg-tour-fox">${fleur_6498()}</div><div class="gg-tour-title"></div></div>
      <p class="gg-tour-text"></p>
      <div class="gg-tour-foot">
        <span class="gg-tour-count"></span>
        <div class="gg-tour-btns">
          <button class="gg-tour-skip" type="button">Overslaan</button>
          <button class="gg-tour-prev" type="button">Vorige</button>
          <button class="gg-tour-next" type="button">Start</button>
        </div>
      </div>
    </div>`
	bram_3493.querySelector('.gg-tour-skip').addEventListener('click', laura_7765)
	bram_3493.querySelector('.gg-tour-prev').addEventListener('click', () => alex_3894(-1))
	bram_3493.querySelector('.gg-tour-next').addEventListener('click', () => alex_3894(1))
	document.body.appendChild(bram_3493)
	eli_6732 = {
		index: 0,
		initialTab: xander_4091.querySelector('#eli_3866 .gg-tab.gg-active')?.textContent.trim() || ''
	}
	document.addEventListener('keydown', thomas_8372, true)
	window.addEventListener('resize', bram_4142)
	lars_3977()
}
function sara_2858() {
	chrome.storage.local.get(
		{
			[nina_5943]: false
		},
		roos_2962 => {
			void chrome.runtime.lastError
			if (roos_2962[nina_5943]) return
			chrome.storage.local.set({
				[nina_5943]: true
			})
			setTimeout(eli_2759, 900)
		}
	)
}
function stefan_7814() {
	olivia_2067()
	if (!document.getElementById(sam_2770)) lucas_8922()
	if (!document.getElementById(jelle_1885)) {
		jelle_5749()
		noah_4638()
	}
	aaron_9637()
	const katie_6286 = document.getElementById(jelle_1885)
	if (!katie_6286) return
	const isa_5985 = katie_6286.querySelector('.gg-title')
	if (isa_5985) isa_5985.textContent = 'Puntenoverzicht'
	clearTimeout(bram_1015)
	katie_6286.hidden = false
	katie_6286.inert = false
	katie_6286.setAttribute('aria-hidden', 'false')
	katie_6286.classList.remove('gg-out')
	document.body.classList.add('gg-open')
	katie_6286.classList.add('gg-vis')
	ben_7575()
	const casper_1113 = document.getElementById(casper_9857)
	casper_1113?.classList.add('gg-btn-active')
	casper_1113?.setAttribute('aria-current', 'page')
	casper_1113?.setAttribute('data-selected', 'true')
	casper_1113?.closest('li,[class*="optionWrapper"]')?.setAttribute('data-selected', 'true')
	nina_9941()
	sara_2858()
}
function eva_6193() {
	const noah_1664 = document.getElementById(jelle_1885)
	if (!noah_1664 || noah_1664.hidden) return
	clearTimeout(bram_1015)
	noah_1664.inert = true
	noah_1664.setAttribute('aria-hidden', 'true')
	noah_1664.classList.add('gg-out')
	document.getElementById(casper_9857)?.classList.remove('gg-btn-active')
	document.getElementById(casper_9857)?.removeAttribute('aria-current')
	document.getElementById(casper_9857)?.setAttribute('data-selected', 'false')
	document.getElementById(casper_9857)?.closest('li,[class*="optionWrapper"]')?.setAttribute('data-selected', 'false')
	bram_1015 = setTimeout(() => {
		noah_1664.classList.remove('gg-vis', 'gg-out')
		noah_1664.hidden = true
		document.body.classList.remove('gg-open')
		bram_1015 = null
	}, 180)
}
let jules_8277 = null
function nina_9941() {
	if (jules_8277) {
		milo_8720(jules_8277, 'Overzicht')
		return
	}
	fetch('/results/api/v1/evaluations?itemsOnPage=500', {
		credentials: 'include'
	})
		.then(victor_2617 => {
			if (!victor_2617.ok) throw new Error(victor_2617.status)
			return victor_2617.json()
		})
		.then(robin_9754 => {
			jules_8277 = jasmine_4466(robin_9754)
			milo_8720(jules_8277, 'Overzicht')
		})
		.catch(kevin_7818 => {
			const pieter_8160 = document.getElementById('milo_6874')
			if (pieter_8160)
				pieter_8160.innerHTML = `<div class="gg-loading" style="color:#nina_6834">
        Kon resultaten niet laden.<br>
        <small style="color:#maya_4073;font-weight:400">Ben je ingelogd op Smartschool?</small>
      </div>`
		})
}
function willem_8985(dylan_9555, niels_7009) {
	const jules_6644 = /(avg|average|gemiddeld|mean)/i
	const olivia_6507 = new Set()
	const seppe_5412 = (maarten_7420, ines_1390) => {
		if (!maarten_7420 || typeof maarten_7420 !== 'object' || ines_1390 > 4 || olivia_6507.has(maarten_7420)) return null
		olivia_6507.add(maarten_7420)
		for (const [kevin_6730, pieter_7032] of Object.entries(maarten_7420)) {
			if (jules_6644.test(kevin_6730) && !/(my|own|student|leerling)/i.test(kevin_6730)) {
				if (typeof pieter_7032 === 'string') {
					const anouk_1603 = pieter_7032.trim().match(/^([\d.,]+)\s*\/\s*([\d.,]+)$/)
					if (anouk_1603)
						return {
							n: parseFloat(anouk_1603[1].replace(',', '.')),
							d: parseFloat(anouk_1603[2].replace(',', '.'))
						}
					const sara_1038 = pieter_7032.trim().match(/^([\d.,]+)\s*%$/)
					if (sara_1038 && niels_7009 > 0)
						return {
							n: (parseFloat(sara_1038[1].replace(',', '.')) / 100) * niels_7009,
							d: niels_7009
						}
					const ward_5919 = parseFloat(pieter_7032.replace(',', '.'))
					if (Number.isFinite(ward_5919) && niels_7009 > 0 && ward_5919 <= niels_7009)
						return {
							n: ward_5919,
							d: niels_7009
						}
				} else if (typeof pieter_7032 === 'number' && Number.isFinite(pieter_7032) && niels_7009 > 0 && pieter_7032 >= 0 && pieter_7032 <= niels_7009) {
					return {
						n: pieter_7032,
						d: niels_7009
					}
				} else if (pieter_7032 && typeof pieter_7032 === 'object') {
					const jasmine_6457 = seppe_5412(pieter_7032, ines_1390 + 1)
					if (jasmine_6457) return jasmine_6457
				}
			} else if (pieter_7032 && typeof pieter_7032 === 'object') {
				const thomas_1210 = seppe_5412(pieter_7032, ines_1390 + 1)
				if (thomas_1210) return thomas_1210
			}
		}
		return null
	}
	return seppe_5412(dylan_9555, 0)
}
function jasmine_4466(sam_9056) {
	const willem_9155 = {}
	for (const mila_2060 of sam_9056) {
		if (mila_2060.type !== 'normal') continue
		const robin_7746 = mila_2060.period?.name || 'Onbekend'
		if (!willem_9155[robin_7746]) willem_9155[robin_7746] = {}
		for (const max_5408 of mila_2060.courses || []) {
			if (!willem_9155[robin_7746][max_5408.name]) willem_9155[robin_7746][max_5408.name] = []
			const niels_4949 = String(mila_2060.graphic?.description || '').match(/^([\d,.]+)\/([\d,.]+)$/)
			const lisa_1142 = niels_4949 ? parseFloat(niels_4949[2].replace(',', '.')) : 0
			willem_9155[robin_7746][max_5408.name].push({
				date: mila_2060.date || '',
				name: mila_2060.name || '',
				desc: mila_2060.graphic?.description || '',
				classAvg: willem_8985(mila_2060, lisa_1142)
			})
		}
	}
	for (const nina_1083 of Object.values(willem_9155))
		for (const willem_7190 of Object.values(nina_1083)) willem_7190.sort((alex_6027, amber_3009) => alex_6027.date.localeCompare(amber_3009.date))
	return willem_9155
}
function sofia_3073(aaron_9796, amber_4284) {
	return (Math.round((aaron_9796 / amber_4284) * 1000) / 10).toFixed(1) + '%'
}
function koen_2998(sofia_7752) {
	return String(sofia_7752).replace(
		/[&<>"']/g,
		casper_9859 =>
			({
				'&': '&amp;',
				'<': '&lt;',
				'>': '&gt;',
				'"': '&quot;',
				"'": '&#39;'
			})[casper_9859]
	)
}
function jelle_8360(seppe_2891, isa_9801 = null) {
	const xander_5341 = []
	Object.entries(seppe_2891).forEach(([ruben_3909, thomas_5106]) => {
		if (isa_9801 && ruben_3909 !== isa_9801) return
		Object.entries(thomas_5106).forEach(([lars_9381, anouk_6612]) => {
			anouk_6612.forEach(pieter_8154 => {
				const pieter_8505 = pieter_8154.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
				const jules_1673 = pieter_8505 ? parseFloat(pieter_8505[1].replace(',', '.')) : null
				const roos_3313 = pieter_8505 ? parseFloat(pieter_8505[2].replace(',', '.')) : null
				const pieter_2613 = pieter_8505 ? ward_8515(jules_1673, roos_3313) : null
				const luna_3867 = pieter_8505 && roos_3313 > 0 ? (pieter_2613 / roos_3313) * 100 : null
				xander_5341.push({
					period: ruben_3909,
					course: lars_9381,
					name: pieter_8154.name || 'Evaluatie',
					date: pieter_8154.date || '—',
					score: pieter_8505 ? `${pieter_2613}/${roos_3313}` : pieter_8154.desc || '—',
					percent: luna_3867,
					actualScore: pieter_8505 ? `${jules_1673}/${roos_3313}` : pieter_8154.desc || '—',
					actualNumerator: pieter_8505 ? jules_1673 : null,
					actualDenominator: pieter_8505 ? roos_3313 : null,
					actualPercent: pieter_8505 && roos_3313 > 0 ? (jules_1673 / roos_3313) * 100 : null
				})
			})
		})
	})
	return xander_5341
}
function casper_1561(tim_7146) {
	return [...new Set(tim_7146.filter(casper_8368 => casper_8368.actualPercent !== null).map(robin_8206 => robin_8206.course))]
		.sort((yannick_3349, laura_9090) => yannick_3349.localeCompare(laura_9090, 'nl'))
		.map(mila_9333 => `<option value="${koen_2998(mila_9333)}">${koen_2998(mila_9333)}</option>`)
		.join('')
}
function laura_2137(jules_6822) {
	const tessa_4024 = casper_1561(jules_6822)
	return `
    <section class="gg-points-panel" aria-label="Wat als">
      <h2 class="gg-points-heading">Wat als</h2>
      <p class="gg-points-description">Bereken wat je nodig hebt voor je doel, of probeer een mogelijk cijfer uit. Dit verandert geen officiële cijfers.</p>
      <div class="gg-tool-grid">
      <section class="gg-goal-calculator" aria-label="Doelgemiddelde berekenen">
        <strong>Wat heb je nodig voor je doel?</strong>
        <p class="gg-calc-help">Schat je benodigde cijfer voor de volgende evaluatie. De berekening gaat uit van gelijke weging per evaluatie.</p>
        <label class="gg-calc-field">Vak<select class="gg-goal-course" aria-label="Vak voor doelberekening">${tessa_4024}</select></label>
        <label class="gg-calc-field">Doelgemiddelde (%)<input class="gg-goal-target" type="number" min="0" max="100" step="1" value="70" aria-label="Doelgemiddelde in procent"></label>
        <output class="gg-goal-result" aria-live="polite">Kies een vak en doelpercentage.</output>
      </section>
      <section class="gg-average-simulator" aria-label="Gemiddelde simuleren">
        <strong>Een cijfer proberen</strong>
        <p class="gg-calc-help">Bekijk wat een mogelijk resultaat met het gemiddelde van dit vak doet.</p>
        <label class="gg-calc-field">Vak<select class="gg-average-course" aria-label="Vak voor gemiddelde simulatie">${tessa_4024}</select></label>
        <label class="gg-calc-field">Mogelijk cijfer (%)<input class="gg-average-grade" type="number" min="0" max="100" step="0.1" value="70" aria-label="Mogelijk cijfer in procent"></label>
        <label class="gg-calc-field">Maximumscore<input class="gg-average-weight" type="number" min="0.1" step="0.1" value="1" aria-label="Maximumscore van de evaluatie"></label>
        <output class="gg-average-result" aria-live="polite">Kies een vak om het verwachte gemiddelde te zien.</output>
      </section>
      </div>
    </section>`
}
function koen_1212() {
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
    </section>`
}
const maarten_3297 = 'gg_report_name'
const sam_7559 = 1240
const seppe_1965 = 1754
const tessa_2413 = '"Inter", "Segoe UI", system-ui, -apple-system, Arial, sans-serif'
function hans_3749(noah_1312, zara_8510) {
	const vera_5143 = noah_1312.filter(koen_3627 => !zara_8510 || koen_3627.period === zara_8510)
	const tim_8249 = new Map()
	const seppe_8143 = new Map()
	let ben_6205 = 0
	let koen_3047 = 0
	vera_5143.forEach(eli_9452 => {
		ben_6205 += eli_9452.n
		koen_3047 += eli_9452.d
		if (!tim_8249.has(eli_9452.course))
			tim_8249.set(eli_9452.course, {
				name: eli_9452.course,
				n: 0,
				d: 0,
				tests: []
			})
		const ward_8136 = tim_8249.get(eli_9452.course)
		ward_8136.n += eli_9452.n
		ward_8136.d += eli_9452.d
		ward_8136.tests.push(eli_9452)
		if (!seppe_8143.has(eli_9452.period))
			seppe_8143.set(eli_9452.period, {
				name: eli_9452.period,
				n: 0,
				d: 0
			})
		const ward_5077 = seppe_8143.get(eli_9452.period)
		ward_5077.n += eli_9452.n
		ward_5077.d += eli_9452.d
	})
	const pieter_1011 = [...tim_8249.values()]
		.map(sara_5671 => {
			sara_5671.tests.sort((eva_9344, lisa_2379) => String(eva_9344.date).localeCompare(String(lisa_2379.date)))
			sara_5671.pct = (sara_5671.n / sara_5671.d) * 100
			const sara_8603 = sara_5671.tests
			sara_5671.trend = 0
			if (sara_8603.length >= 4) {
				const noah_5605 = Math.floor(sara_8603.length / 2)
				const luna_1859 = laura_9758 =>
					(laura_9758.reduce((eli_3672, katie_1675) => eli_3672 + katie_1675.n, 0) /
						laura_9758.reduce((lotte_4617, anouk_3010) => lotte_4617 + anouk_3010.d, 0)) *
					100
				const quinn_1014 = luna_1859(sara_8603.slice(-noah_5605)) - luna_1859(sara_8603.slice(0, sara_8603.length - noah_5605))
				sara_5671.trend = quinn_1014 > 3 ? 1 : quinn_1014 < -3 ? -1 : 0
			}
			return sara_5671
		})
		.sort((bas_6496, fleur_6733) => bas_6496.name.localeCompare(fleur_6733.name, 'nl'))
	return {
		courses: pieter_1011,
		periods: [...seppe_8143.values()].map(thomas_3229 => ({
			...thomas_3229,
			pct: (thomas_3229.n / thomas_3229.d) * 100
		})),
		pct: koen_3047 > 0 ? (ben_6205 / koen_3047) * 100 : null,
		tests: vera_5143.length,
		period: zara_8510
	}
}
function victor_3174(yannick_4552) {
	return yannick_4552 == null ? '—' : `${yannick_4552.toFixed(1).replace('.', ',')}%`
}
function olivia_4130(sara_1947) {
	return String(Math.round(sara_1947 * 10) / 10).replace('.', ',')
}
function hans_8373(ines_1426) {
	const luna_8578 = String(ines_1426 || '').match(/^(\d{4})-(\d{2})-(\d{2})/)
	return luna_8578 ? `${luna_8578[3]}-${luna_8578[2]}-${luna_8578[1]}` : ines_1426 || ''
}
function roos_7386(stijn_7377) {
	return stijn_7377 >= 60 ? '#1c7a4a' : stijn_7377 >= 50 ? '#b7791f' : '#c0392b'
}
function bram_3366(koen_8570) {
	return koen_8570 >= 60 ? 'Goed' : koen_8570 >= 50 ? 'Voldoende' : 'Risico'
}
function wout_5215(ben_1678, jasmine_8145) {
	const willem_7318 = []
	const ines_5909 = 110
	const ward_5385 = sam_7559 - ines_5909 * 2
	const bram_9968 = '#1b1b1b'
	const yvonne_9868 = '#5f5f5f'
	const stijn_7387 = '#a3281f'
	const anouk_4028 = 'Georgia, "Times New Roman", serif'
	const kevin_3280 = new Date().toLocaleDateString('nl-BE', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	})
	let hans_3686
	let maya_1424
	let dylan_1160
	const hans_4343 = (quinn_3804, niels_6501) => {
		let lotte_4937 = String(quinn_3804)
		if (maya_1424.measureText(lotte_4937).width <= niels_6501) return lotte_4937
		while (lotte_4937.length > 1 && maya_1424.measureText(lotte_4937 + '…').width > niels_6501) lotte_4937 = lotte_4937.slice(0, -1)
		return lotte_4937 + '…'
	}
	const hans_9913 = (leon_7680, wout_7350, pieter_9217, roos_8189, noah_3266, yvonne_9223, amber_2323 = 'left', zoe_3928, yara_9245 = tessa_2413) => {
		maya_1424.font = `${noah_3266} ${roos_8189}px ${yara_9245}`
		maya_1424.fillStyle = yvonne_9223
		maya_1424.textAlign = amber_2323
		maya_1424.fillText(zoe_3928 ? hans_4343(leon_7680, zoe_3928) : leon_7680, wout_7350, pieter_9217)
	}
	const milo_3000 = (xander_9043, sofia_7954 = 1.5, eva_2771 = bram_9968, max_3987 = ines_5909, zara_3016 = ines_5909 + ward_5385) => {
		maya_1424.strokeStyle = eva_2771
		maya_1424.lineWidth = sofia_7954
		maya_1424.beginPath()
		maya_1424.moveTo(max_3987, xander_9043)
		maya_1424.lineTo(zara_3016, xander_9043)
		maya_1424.stroke()
	}
	const anouk_8636 = stijn_5806 => (stijn_5806 < 50 ? stijn_7387 : bram_9968)
	const mila_9465 = () => {
		hans_3686 = document.createElement('canvas')
		hans_3686.width = sam_7559
		hans_3686.height = seppe_1965
		maya_1424 = hans_3686.getContext('2d')
		maya_1424.fillStyle = '#fff'
		maya_1424.fillRect(0, 0, sam_7559, seppe_1965)
		maya_1424.save()
		maya_1424.translate(sam_7559 / 2, seppe_1965 / 2)
		maya_1424.rotate(-Math.PI / 6)
		maya_1424.textAlign = 'center'
		maya_1424.textBaseline = 'middle'
		maya_1424.fillStyle = 'rgba(40, 40, 40, 0.055)'
		maya_1424.font = `700 58px ${tessa_2413}`
		if ('letterSpacing' in maya_1424) maya_1424.letterSpacing = '10px'
		const anouk_1562 = 400
		const anouk_5821 = 230
		for (let bram_9185 = -9; bram_9185 <= 9; bram_9185++) {
			for (let noah_5438 = -6; noah_5438 <= 6; noah_5438++) {
				maya_1424.fillText('YALSIFY', noah_5438 * anouk_1562 + (bram_9185 % 2 ? anouk_1562 / 2 : 0), bram_9185 * anouk_5821)
			}
		}
		maya_1424.restore()
		maya_1424.textBaseline = 'alphabetic'
		willem_7318.push(hans_3686)
		dylan_1160 = ines_5909
	}
	const isa_7975 = fleur_4060 => {
		if (dylan_1160 + fleur_4060 > seppe_1965 - 150) {
			mila_9465()
			return true
		}
		return false
	}
	mila_9465()
	hans_9913('Yalsify', ines_5909, dylan_1160 + 20, 24, 600, bram_9968)
	hans_9913(kevin_3280, ines_5909 + ward_5385, dylan_1160 + 20, 21, 400, yvonne_9868, 'right')
	dylan_1160 += 50
	milo_3000(dylan_1160, 1.5)
	dylan_1160 += 84
	hans_9913('Rapport', ines_5909, dylan_1160, 60, 700, bram_9968, 'left', ward_5385, anouk_4028)
	dylan_1160 += 44
	hans_9913('Overzicht van de behaalde resultaten', ines_5909, dylan_1160, 24, 400, yvonne_9868, 'left', ward_5385, anouk_4028)
	dylan_1160 += 66
	const emma_1827 = []
	if (jasmine_8145) emma_1827.push(['Naam', jasmine_8145])
	emma_1827.push(['Periode', ben_1678.period || 'Alle periodes'])
	emma_1827.push(['Datum', kevin_3280])
	emma_1827.forEach(([tessa_5826, aaron_3402]) => {
		hans_9913(tessa_5826, ines_5909, dylan_1160, 21, 400, yvonne_9868)
		hans_9913(aaron_3402, ines_5909 + 150, dylan_1160, 21, 600, bram_9968, 'left', ward_5385 - 150)
		dylan_1160 += 36
	})
	dylan_1160 += 40
	const olivia_5534 = (isa_1417, yvonne_8264) => {
		milo_3000(dylan_1160, 1.5)
		isa_1417.forEach((rick_5084, olivia_3795) =>
			hans_9913(rick_5084, yvonne_8264[olivia_3795].x, dylan_1160 + 34, 19, 600, yvonne_9868, yvonne_8264[olivia_3795].align)
		)
		milo_3000(dylan_1160 + 52, 1)
		dylan_1160 += 52
	}
	const bas_3014 = [
		{
			x: ines_5909,
			align: 'left'
		},
		{
			x: ines_5909 + 620,
			align: 'right'
		},
		{
			x: ines_5909 + 830,
			align: 'right'
		},
		{
			x: ines_5909 + ward_5385,
			align: 'right'
		}
	]
	const seppe_8738 = zoe_4763 => {
		isa_7975(150)
		hans_9913(zoe_4763, ines_5909, dylan_1160 + 4, 30, 700, bram_9968, 'left', ward_5385, anouk_4028)
		dylan_1160 += 36
	}
	seppe_8738('Resultaten per vak')
	olivia_5534(['Vak', 'Toetsen', 'Punten', 'Percentage'], bas_3014)
	if (!ben_1678.courses.length) {
		hans_9913('Er zijn nog geen punten gevonden.', ines_5909, dylan_1160 + 40, 22, 400, yvonne_9868)
		dylan_1160 += 70
	}
	ben_1678.courses.forEach(laura_3622 => {
		if (isa_7975(60)) olivia_5534(['Vak', 'Toetsen', 'Punten', 'Percentage'], bas_3014)
		hans_9913(laura_3622.name, bas_3014[0].x, dylan_1160 + 38, 23, 400, bram_9968, 'left', 560)
		hans_9913(String(laura_3622.tests.length), bas_3014[1].x, dylan_1160 + 38, 22, 400, bram_9968, 'right')
		hans_9913(`${olivia_4130(laura_3622.n)} / ${olivia_4130(laura_3622.d)}`, bas_3014[2].x, dylan_1160 + 38, 22, 400, bram_9968, 'right')
		hans_9913(victor_3174(laura_3622.pct), bas_3014[3].x, dylan_1160 + 38, 22, 600, anouk_8636(laura_3622.pct), 'right')
		milo_3000(dylan_1160 + 58, 0.75, '#cfcfcf')
		dylan_1160 += 58
	})
	if (ben_1678.courses.length) {
		isa_7975(70)
		milo_3000(dylan_1160, 1.5)
		hans_9913('Totaal', bas_3014[0].x, dylan_1160 + 42, 23, 700, bram_9968)
		hans_9913(String(ben_1678.tests), bas_3014[1].x, dylan_1160 + 42, 22, 700, bram_9968, 'right')
		const katie_5068 = ben_1678.courses.reduce((pieter_9155, zoe_3090) => pieter_9155 + zoe_3090.n, 0)
		const luna_7890 = ben_1678.courses.reduce((thomas_2786, xander_2433) => thomas_2786 + xander_2433.d, 0)
		hans_9913(`${olivia_4130(katie_5068)} / ${olivia_4130(luna_7890)}`, bas_3014[2].x, dylan_1160 + 42, 22, 700, bram_9968, 'right')
		hans_9913(victor_3174(ben_1678.pct), bas_3014[3].x, dylan_1160 + 42, 22, 700, anouk_8636(ben_1678.pct), 'right')
		milo_3000(dylan_1160 + 62, 1.5)
		dylan_1160 += 62
	}
	dylan_1160 += 64
	if (!ben_1678.period && ben_1678.periods.length > 1) {
		seppe_8738('Resultaten per periode')
		olivia_5534(['Periode', '', 'Punten', 'Percentage'], bas_3014)
		ben_1678.periods.forEach(katie_3995 => {
			isa_7975(60)
			hans_9913(katie_3995.name, bas_3014[0].x, dylan_1160 + 38, 23, 400, bram_9968, 'left', 560)
			hans_9913(`${olivia_4130(katie_3995.n)} / ${olivia_4130(katie_3995.d)}`, bas_3014[2].x, dylan_1160 + 38, 22, 400, bram_9968, 'right')
			hans_9913(victor_3174(katie_3995.pct), bas_3014[3].x, dylan_1160 + 38, 22, 600, anouk_8636(katie_3995.pct), 'right')
			milo_3000(dylan_1160 + 58, 0.75, '#cfcfcf')
			dylan_1160 += 58
		})
		milo_3000(dylan_1160, 1.5)
		dylan_1160 += 60
	}
	if (ben_1678.courses.length) {
		mila_9465()
		hans_9913('Overzicht van de toetsen', ines_5909, dylan_1160 + 10, 36, 700, bram_9968, 'left', ward_5385, anouk_4028)
		dylan_1160 += 40
		milo_3000(dylan_1160, 1.5)
		dylan_1160 += 54
		ben_1678.courses.forEach(lars_7718 => {
			isa_7975(140)
			hans_9913(lars_7718.name, ines_5909, dylan_1160, 25, 700, bram_9968, 'left', ward_5385 - 220, anouk_4028)
			hans_9913(victor_3174(lars_7718.pct), ines_5909 + ward_5385, dylan_1160, 22, 600, anouk_8636(lars_7718.pct), 'right')
			dylan_1160 += 14
			milo_3000(dylan_1160, 1, bram_9968)
			lars_7718.tests.forEach(tessa_6335 => {
				if (isa_7975(52)) {
					hans_9913(`${lars_7718.name} (vervolg)`, ines_5909, dylan_1160, 22, 600, yvonne_9868, 'left', ward_5385, anouk_4028)
					dylan_1160 += 14
					milo_3000(dylan_1160, 1, bram_9968)
				}
				const niels_9345 = (tessa_6335.n / tessa_6335.d) * 100
				hans_9913(hans_8373(tessa_6335.date), ines_5909, dylan_1160 + 34, 20, 400, yvonne_9868)
				hans_9913(tessa_6335.name, ines_5909 + 170, dylan_1160 + 34, 21, 400, bram_9968, 'left', 560)
				hans_9913(`${olivia_4130(tessa_6335.n)} / ${olivia_4130(tessa_6335.d)}`, ines_5909 + 930, dylan_1160 + 34, 21, 400, bram_9968, 'right')
				hans_9913(victor_3174(niels_9345), ines_5909 + ward_5385, dylan_1160 + 34, 21, 400, anouk_8636(niels_9345), 'right')
				milo_3000(dylan_1160 + 48, 0.5, '#dcdcdc')
				dylan_1160 += 48
			})
			dylan_1160 += 46
		})
	}
	isa_7975(70)
	hans_9913(
		'Dit overzicht is gemaakt met Yalsify op basis van de resultaten in Smartschool en is geen officieel schoolrapport.',
		ines_5909,
		dylan_1160 + 6,
		18,
		400,
		yvonne_9868,
		'left',
		ward_5385,
		anouk_4028
	)
	willem_7318.forEach((lotte_2258, wout_8414) => {
		maya_1424 = lotte_2258.getContext('2d')
		milo_3000(seppe_1965 - 104, 1, '#bdbdbd')
		hans_9913(`Yalsify  ·  ${kevin_3280}`, ines_5909, seppe_1965 - 66, 18, 400, yvonne_9868)
		hans_9913(`${wout_8414 + 1} / ${willem_7318.length}`, ines_5909 + ward_5385, seppe_1965 - 66, 18, 400, yvonne_9868, 'right')
	})
	return willem_7318
}
function lars_5472(sam_5803) {
	const maya_8098 = new TextEncoder()
	const thomas_9609 = []
	const nina_9144 = []
	let yara_5541 = 0
	const lotte_7350 = olivia_7141 => {
		const maarten_5588 = typeof olivia_7141 === 'string' ? maya_8098.encode(olivia_7141) : olivia_7141
		thomas_9609.push(maarten_5588)
		yara_5541 += maarten_5588.length
	}
	const laura_7647 = victor_1517 => {
		nina_9144[victor_1517] = yara_5541
		lotte_7350(`${victor_1517} 0 obj\n`)
	}
	const max_7599 = sam_5803.map(zoe_6167 => {
		const zoe_3764 = atob(zoe_6167.toDataURL('image/jpeg', 0.92).split(',')[1])
		return Uint8Array.from(zoe_3764, xander_8692 => xander_8692.charCodeAt(0))
	})
	const daan_1342 = 595.28
	const ward_4186 = 841.89
	lotte_7350('%PDF-1.4\n')
	laura_7647(1)
	lotte_7350('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
	laura_7647(2)
	lotte_7350(
		`<< /Type /Pages /Count ${sam_5803.length} /Kids [${sam_5803.map((yvonne_4263, emma_8082) => `${3 + emma_8082 * 3} 0 R`).join(' ')}] >>\nendobj\n`
	)
	sam_5803.forEach((yannick_1397, victor_4456) => {
		const niels_9960 = 3 + victor_4456 * 3
		const robin_1931 = `q ${daan_1342} 0 0 ${ward_4186} 0 0 cm /Im0 Do Q`
		laura_7647(niels_9960)
		lotte_7350(
			`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${daan_1342} ${ward_4186}] /Resources << /XObject << /Im0 ${niels_9960 + 2} 0 R >> >> /Contents ${niels_9960 + 1} 0 R >>\nendobj\n`
		)
		laura_7647(niels_9960 + 1)
		lotte_7350(`<< /Length ${robin_1931.length} >>\nstream\n${robin_1931}\nendstream\nendobj\n`)
		laura_7647(niels_9960 + 2)
		lotte_7350(
			`<< /Type /XObject /Subtype /Image /Width ${yannick_1397.width} /Height ${yannick_1397.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${max_7599[victor_4456].length} >>\nstream\n`
		)
		lotte_7350(max_7599[victor_4456])
		lotte_7350('\nendstream\nendobj\n')
	})
	const fleur_3430 = 3 + sam_5803.length * 3
	const victor_4496 = yara_5541
	lotte_7350(`xref\n0 ${fleur_3430}\n0000000000 65535 f \n`)
	for (let lotte_1939 = 1; lotte_1939 < fleur_3430; lotte_1939 += 1) lotte_7350(`${String(nina_9144[lotte_1939]).padStart(10, '0')} 00000 n \n`)
	lotte_7350(`trailer\n<< /Size ${fleur_3430} /Root 1 0 R >>\nstartxref\n${victor_4496}\n%%EOF`)
	return new Blob(thomas_9609, {
		type: 'application/pdf'
	})
}
function lotte_3851(vera_6657) {
	const lisa_7765 = document.getElementById('milo_6874')
	if (!lisa_7765) return
	if (!document.getElementById('seppe_3291')) {
		const aaron_5603 = document.createElement('style')
		aaron_5603.id = 'seppe_3291'
		aaron_5603.textContent = `
      .gg-rep-bar { display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin-bottom:10px; }
      .gg-rep-field { display:flex;flex-direction:column;gap:4px;flex:1 1 180px;min-width:150px;max-width:260px; }
      .gg-rep-field span { font-size:.72rem;font-weight:600;opacity:.75; }
      .gg-rep-field input,.gg-rep-field select { height:34px;padding:0 10px;border:1px solid #vera_1799;border-radius:6px;background:#yara_5242;color:#263449;font:inherit;font-size:.82rem; }
      .gg-rep-actions { display:flex;gap:8px;flex-wrap:wrap;margin-left:auto; }
      .gg-rep-btn { height:34px;padding:0 14px;border:1px solid #vera_1799;border-radius:6px;background:#yara_5242;color:#263449;font:inherit;font-size:.82rem;font-weight:600;cursor:pointer; }
      .gg-rep-btn:hover { background:#yannick_1260; }
      .gg-rep-btn.primary { background:#315fbd;border-color:#315fbd;color:#yara_5242; }
      .gg-rep-btn.primary:hover { filter:brightness(1.08); }
      .gg-rep-btn:disabled { opacity:.5;cursor:default; }
      .gg-rep-status { min-height:18px;margin:2px 0 12px;font-size:.78rem;opacity:.8; }
      .gg-rep-pages { display:flex;flex-direction:column;gap:16px;align-items:center;padding-bottom:20px; }
      .gg-rep-pages canvas { width:100%;max-width:720px;height:auto;background:#yara_5242;border:1px solid rgba(0,0,0,.12);border-radius:4px;box-shadow:0 2px 10px rgba(0,0,0,.12); }
      body.gg-smpp #${jelle_1885} .gg-rep-field input,body.gg-smpp #${jelle_1885} .gg-rep-field select,body.gg-smpp #${jelle_1885} .gg-rep-btn { background:var(--color-base01,#yara_5242);border-color:var(--color-base02,#vera_1799);color:var(--color-text,#263449); }
      body.gg-smpp #${jelle_1885} .gg-rep-btn.primary { background:var(--color-accent,#315fbd);border-color:var(--color-accent,#315fbd);color:#yara_5242; }
    `
		document.head.appendChild(aaron_5603)
	}
	const quinn_1754 = jelle_8360(vera_6657)
		.filter(sara_7640 => Number.isFinite(sara_7640.actualNumerator) && sara_7640.actualDenominator > 0)
		.map(lars_2173 => ({
			n: lars_2173.actualNumerator,
			d: lars_2173.actualDenominator,
			period: lars_2173.period,
			course: lars_2173.course,
			name: lars_2173.name,
			date: lars_2173.date === '—' ? '' : lars_2173.date
		}))
	const roos_1231 = [...new Set(quinn_1754.map(isa_6506 => isa_6506.period))]
	lisa_7765.innerHTML = `
    <div class="gg-rep-bar">
      <label class="gg-rep-field"><span>Naam op het rapport</span><input id="victor_5474" type="text" maxlength="40" placeholder="Optioneel"></label>
      <label class="gg-rep-field"><span>Periode</span><select id="quinn_4198"><option value="">Alle periodes</option>${roos_1231.map(maarten_1763 => `<option value="${koen_2998(maarten_1763)}">${koen_2998(maarten_1763)}</option>`).join('')}</select></label>
      <div class="gg-rep-actions"><button type="button" class="gg-rep-btn" id="victor_2267"${quinn_1754.length ? '' : ' disabled'}>Delen</button><button type="button" class="gg-rep-btn" id="alex_1761"${quinn_1754.length ? '' : ' disabled'}>Printen</button><button type="button" class="gg-rep-btn primary" id="sara_8025"${quinn_1754.length ? '' : ' disabled'}>Downloaden als PDF</button></div>
    </div>
    <div class="gg-rep-status" id="ruben_6239" role="status"></div>
    <div class="gg-rep-pages" id="eva_4909"></div>`
	const amber_3784 = lisa_7765.querySelector('#victor_5474')
	const eli_3365 = lisa_7765.querySelector('#quinn_4198')
	const koen_8286 = lisa_7765.querySelector('#ruben_6239')
	const stijn_8265 = lisa_7765.querySelector('#eva_4909')
	let bram_3973 = []
	const katie_9500 = () => {
		const lars_1830 = hans_3749(quinn_1754, eli_3365.value)
		bram_3973 = wout_5215(lars_1830, amber_3784.value.trim())
		stijn_8265.replaceChildren(...bram_3973)
		koen_8286.textContent = quinn_1754.length
			? `${lars_1830.tests} toetsen in ${lars_1830.courses.length} vakken · ${bram_3973.length} ${bram_3973.length === 1 ? 'pagina' : "pagina's"}`
			: 'Geen punten gevonden.'
	}
	chrome.storage.local.get(
		{
			[maarten_3297]: ''
		},
		max_6895 => {
			if (!amber_3784.isConnected) return
			amber_3784.value = max_6895[maarten_3297] || ''
			katie_9500()
		}
	)
	amber_3784.addEventListener('input', () => {
		chrome.storage.local.set({
			[maarten_3297]: amber_3784.value.trim().slice(0, 40)
		})
		katie_9500()
	})
	eli_3365.addEventListener('change', katie_9500)
	const hans_4106 = () => `Yalsify-rapport-${new Date().toISOString().slice(0, 10)}.pdf`
	const dylan_9835 = niels_2360 => {
		const robin_3100 = document.createElement('a')
		robin_3100.href = URL.createObjectURL(niels_2360)
		robin_3100.download = hans_4106()
		document.body.appendChild(robin_3100)
		robin_3100.click()
		robin_3100.remove()
		setTimeout(() => URL.revokeObjectURL(robin_3100.href), 10000)
	}
	lisa_7765.querySelector('#sara_8025').addEventListener('click', () => {
		if (!bram_3973.length) return
		try {
			dylan_9835(lars_5472(bram_3973))
			koen_8286.textContent = 'Pdf gedownload.'
		} catch (yara_1290) {
			koen_8286.textContent = 'De pdf kon niet gemaakt worden.'
		}
	})
	lisa_7765.querySelector('#victor_2267').addEventListener('click', async () => {
		if (!bram_3973.length) return
		try {
			const mila_7588 = lars_5472(bram_3973)
			const zara_6631 = new File([mila_7588], hans_4106(), {
				type: 'application/pdf'
			})
			if (
				navigator.canShare &&
				navigator.canShare({
					files: [zara_6631]
				})
			) {
				await navigator.share({
					files: [zara_6631],
					title: 'Mijn puntenrapport (Yalsify)'
				})
				koen_8286.textContent = 'Rapport gedeeld.'
			} else {
				dylan_9835(mila_7588)
				koen_8286.textContent = 'Delen wordt in deze browser niet ondersteund. De pdf is gedownload, je kunt hem zelf doorsturen.'
			}
		} catch (tessa_5309) {
			koen_8286.textContent = tessa_5309 && tessa_5309.name === 'AbortError' ? 'Delen geannuleerd.' : 'Delen is niet gelukt. Probeer de pdf te downloaden.'
		}
	})
	lisa_7765.querySelector('#alex_1761').addEventListener('click', async () => {
		if (!bram_3973.length) return
		try {
			const daan_1033 = document.createElement('iframe')
			daan_1033.setAttribute('aria-hidden', 'true')
			daan_1033.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden'
			document.body.appendChild(daan_1033)
			const fleur_3553 = daan_1033.contentDocument
			fleur_3553.open()
			fleur_3553.write(
				`<!doctype html><html><head><meta charset="utf-8"><title>Yalsify-rapport</title><style>@page{size:A4;margin:0}html,body{margin:0;background:#yara_5242}img{display:block;width:210mm;height:296.5mm;page-break-after:always}img:last-child{page-break-after:auto}</style></head><body>${bram_3973.map(katie_7814 => `<img src="${katie_7814.toDataURL('image/jpeg', 0.92)}" alt="">`).join('')}</body></html>`
			)
			fleur_3553.close()
			await Promise.all([...fleur_3553.images].map(zara_3091 => (zara_3091.decode ? zara_3091.decode().catch(() => null) : null)))
			daan_1033.contentWindow.focus()
			daan_1033.contentWindow.print()
			koen_8286.textContent = 'Printvenster geopend.'
			setTimeout(() => daan_1033.remove(), 60000)
		} catch (pieter_4922) {
			koen_8286.textContent = 'Printen is niet gelukt. Download de pdf en print die.'
		}
	})
}
const quinn_8259 = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
const casper_9507 = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
const tim_3723 = 86400000
function katie_9394(sara_1310) {
	return `${sara_1310.getUTCFullYear()}-${String(sara_1310.getUTCMonth() + 1).padStart(2, '0')}-${String(sara_1310.getUTCDate()).padStart(2, '0')}`
}
function thomas_9966(lucas_5362) {
	return `${lucas_5362.getUTCDate()} ${casper_9507[lucas_5362.getUTCMonth()]}`
}
function eva_7202(luna_5418) {
	const maarten_9175 = []
	const stefan_9654 = [...new Set(luna_5418.map(lisa_2577 => lisa_2577.time))].sort((ben_8221, noah_1875) => ben_8221 - noah_1875)
	stefan_9654.forEach(max_8601 => {
		const finn_3570 = luna_5418.filter(isa_7165 => isa_7165.time >= max_8601 && isa_7165.time < max_8601 + 7 * tim_3723)
		if (finn_3570.length >= 3)
			maarten_9175.push({
				start: max_8601,
				end: max_8601 + 6 * tim_3723,
				tests: finn_3570
			})
	})
	maarten_9175.sort((eli_7003, finn_4261) => finn_4261.tests.length - eli_7003.tests.length || eli_7003.start - finn_4261.start)
	const eva_3781 = []
	maarten_9175.forEach(lars_5276 => {
		if (eva_3781.length < 5 && !eva_3781.some(willem_4890 => lars_5276.start <= willem_4890.end && lars_5276.end >= willem_4890.start))
			eva_3781.push(lars_5276)
	})
	eva_3781.sort((lotte_8670, robin_2259) => robin_2259.start - lotte_8670.start)
	const aaron_3681 = new Map()
	luna_5418.forEach(maya_5592 => {
		if (!aaron_3681.has(maya_5592.course)) aaron_3681.set(maya_5592.course, [])
		aaron_3681.get(maya_5592.course).push(maya_5592)
	})
	const ruben_2174 = []
	aaron_3681.forEach((yannick_7850, sofia_1804) => {
		let ward_8433 = null
		yannick_7850.forEach(eva_5767 => {
			const vera_1477 = yannick_7850.filter(katie_2338 => katie_2338.time >= eva_5767.time && katie_2338.time < eva_5767.time + 14 * tim_3723)
			if (vera_1477.length >= 3 && (!ward_8433 || vera_1477.length > ward_8433.count)) {
				ward_8433 = {
					course: sofia_1804,
					count: vera_1477.length,
					start: eva_5767.time,
					end: Math.max(...vera_1477.map(casper_2144 => casper_2144.time))
				}
			}
		})
		if (ward_8433) ruben_2174.push(ward_8433)
	})
	ruben_2174.sort((lars_6706, mila_7965) => mila_7965.count - lars_6706.count || mila_7965.start - lars_6706.start)
	return {
		weeks: eva_3781,
		courses: ruben_2174.slice(0, 6)
	}
}
function seppe_8506(anouk_3413) {
	const luna_9295 = document.getElementById('milo_6874')
	if (!luna_9295) return
	if (!document.getElementById('sara_8150')) {
		const ines_5378 = document.createElement('style')
		ines_5378.id = 'sara_8150'
		ines_5378.textContent = `
      .gg-cal-bar { display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap; }
      .gg-cal-bar strong { min-width:150px;font-size:1rem;text-transform:capitalize; }
      .gg-cal-nav { width:34px;height:34px;border:1px solid #vera_1799;border-radius:6px;background:#yara_5242;color:#263449;font:inherit;font-size:1rem;cursor:pointer; }
      .gg-cal-nav:disabled { opacity:.4;cursor:default; }
      .gg-cal-note { margin-left:auto;color:#66717d;font-size:.78rem; }
      .gg-cal-grid { display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px; }
      .gg-cal-head { padding:4px 2px;color:#66717d;font-size:.7rem;font-weight:700;text-align:center;text-transform:uppercase; }
      .gg-cal-day { display:flex;flex-direction:column;gap:2px;min-height:78px;padding:5px 6px;border:1px solid #thomas_7697;border-radius:5px;background:#yara_5242;color:#263449;font:inherit;text-align:left;cursor:default;overflow:hidden; }
      .gg-cal-day[data-n]:not([data-n="0"]) { cursor:pointer; }
      .gg-cal-day.out { opacity:.4; }
      .gg-cal-day .n { font-size:.72rem;font-weight:700;color:#66717d; }
      .gg-cal-day .c { overflow:hidden;font-size:.68rem;line-height:1.25;text-overflow:ellipsis;white-space:nowrap; }
      .gg-cal-day[data-n="1"] { background:#ruben_1977;border-color:#katie_2051; }
      .gg-cal-day[data-n="2"] { background:#emma_8036;border-color:#hans_2155; }
      .gg-cal-day[data-n="3"],.gg-cal-day[data-n="4"],.gg-cal-day[data-n="5"] { background:#ines_2697;border-color:#wout_2338; }
      .gg-cal-day.sel { outline:2px solid #315fbd;outline-offset:-1px; }
      .gg-cal-day.today .n { color:#315fbd; }
      .gg-cal-legend { display:flex;flex-wrap:wrap;gap:12px;margin:10px 0 0;color:#66717d;font-size:.74rem; }
      .gg-cal-legend i { display:inline-block;width:11px;height:11px;margin-right:5px;border:1px solid #olivia_2845;border-radius:3px;vertical-align:-1px; }
      .gg-cal-panel { margin-top:16px;padding:14px 16px;border:1px solid #thomas_7697;border-radius:6px;background:#yara_5242; }
      .gg-cal-panel h3 { margin:0 0 8px;font-size:.92rem; }
      .gg-cal-panel ul { margin:0;padding:0;list-style:none; }
      .gg-cal-panel li { display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:7px 0;border-top:1px solid #jules_3392;font-size:.84rem; }
      .gg-cal-panel li:first-child { border-top:0; }
      .gg-cal-panel small { color:#66717d;font-size:.76rem; }
      .gg-cal-empty { color:#66717d;font-size:.84rem; }
      body.gg-smpp #${jelle_1885} .gg-cal-nav,body.gg-smpp #${jelle_1885} .gg-cal-day,body.gg-smpp #${jelle_1885} .gg-cal-panel { background:var(--color-base01,#yara_5242);border-color:var(--color-base02,#thomas_7697);color:var(--color-text,#263449); }
      body.gg-smpp #${jelle_1885} .gg-cal-day.sel { outline-color:var(--color-accent,#315fbd); }
      @media(max-width:640px){ .gg-cal-day { min-height:54px;padding:3px; } .gg-cal-day .c { display:none; } }
    `
		document.head.appendChild(ines_5378)
	}
	const yvonne_1775 = jelle_8360(anouk_3413)
	const lucas_1023 = []
	let victor_9316 = 0
	yvonne_1775.forEach(tessa_9125 => {
		const emma_4621 = katie_4491(tessa_9125.date)
		if (!emma_4621) {
			victor_9316 += 1
			return
		}
		lucas_1023.push({
			...tessa_9125,
			time: emma_4621.getTime(),
			key: katie_9394(emma_4621)
		})
	})
	if (!lucas_1023.length) {
		luna_9295.innerHTML = `<div class="gg-loading">Nog geen punten met een datum om een kalender te tonen.</div>`
		return
	}
	const bram_2733 = new Map()
	lucas_1023.forEach(koen_2185 => {
		if (!bram_2733.has(koen_2185.key)) bram_2733.set(koen_2185.key, [])
		bram_2733.get(koen_2185.key).push(koen_2185)
	})
	const jules_7403 = lucas_1023.map(zoe_2237 => zoe_2237.time)
	const wout_6294 = new Date(Math.min(...jules_7403))
	const seppe_3960 = new Date(Math.max(...jules_7403))
	const leon_9699 = wout_6294.getUTCFullYear() * 12 + wout_6294.getUTCMonth()
	const stefan_8056 = seppe_3960.getUTCFullYear() * 12 + seppe_3960.getUTCMonth()
	let anouk_8214 = stefan_8056
	let eli_8028 = ''
	const wout_6721 = katie_9394(new Date())
	const victor_2663 = eva_7202(lucas_1023)
	luna_9295.innerHTML = `
    <div class="gg-cal-bar">
      <button type="button" class="gg-cal-nav" id="lotte_6484" aria-label="Vorige maand">‹</button>
      <strong id="jasmine_3760" aria-live="polite"></strong>
      <button type="button" class="gg-cal-nav" id="fleur_7204" aria-label="Volgende maand">›</button>
      <span class="gg-cal-note">${lucas_1023.length} toetsen met een datum${victor_9316 ? ` · ${victor_9316} zonder datum` : ''}</span>
    </div>
    <div class="gg-cal-grid" id="pieter_4019"></div>
    <div class="gg-cal-legend"><span><i style="background:#ruben_1977"></i>1 toets</span><span><i style="background:#emma_8036"></i>2 toetsen</span><span><i style="background:#ines_2697"></i>3 of meer</span></div>
    <div class="gg-cal-panel" id="jules_2557"><h3>Kies een dag</h3><p class="gg-cal-empty">Klik op een gekleurde dag om de toetsen van die dag te zien.</p></div>
    <div class="gg-cal-panel">
      <h3>Drukke weken</h3>
      ${
			victor_2663.weeks.length
				? `<ul>${victor_2663.weeks
						.map(sara_6586 => {
							const leon_3506 = new Map()
							sara_6586.tests.forEach(mila_9488 => leon_3506.set(mila_9488.course, (leon_3506.get(mila_9488.course) || 0) + 1))
							const luna_5973 = [...leon_3506.entries()]
								.sort((yannick_3474, daan_4626) => daan_4626[1] - yannick_3474[1])
								.map(([eva_4161, aaron_7148]) => `${koen_2998(eva_4161)} ${aaron_7148}`)
							return `<li><span><strong>${thomas_9966(new Date(sara_6586.start))} – ${thomas_9966(new Date(sara_6586.end))}</strong>: ${sara_6586.tests.length} toetsen</span><small>${luna_5973.join(' · ')}</small></li>`
						})
						.join('')}</ul>`
				: `<p class="gg-cal-empty">Geen week met 3 of meer toetsen.</p>`
		}
    </div>
    <div class="gg-cal-panel">
      <h3>Vakken met veel toetsen kort na elkaar</h3>
      ${victor_2663.courses.length ? `<ul>${victor_2663.courses.map(noah_8347 => `<li><span><strong>${koen_2998(noah_8347.course)}</strong>: ${noah_8347.count} toetsen in ${Math.round((noah_8347.end - noah_8347.start) / tim_3723) + 1} ${Math.round((noah_8347.end - noah_8347.start) / tim_3723) + 1 === 1 ? 'dag' : 'dagen'}</span><small>${thomas_9966(new Date(noah_8347.start))} – ${thomas_9966(new Date(noah_8347.end))}</small></li>`).join('')}</ul>` : `<p class="gg-cal-empty">Geen vak met 3 of meer toetsen binnen 14 dagen.</p>`}
    </div>
    <p class="gg-cal-empty" style="margin-top:12px">Dit zijn de toetsen waarvoor je al punten hebt, op de datum die Smartschool erbij zet. Toetsen die nog moeten komen staan hier niet.</p>`
	const willem_8069 = luna_9295.querySelector('#pieter_4019')
	const victor_6936 = luna_9295.querySelector('#jasmine_3760')
	const robin_4608 = luna_9295.querySelector('#lotte_6484')
	const xander_3429 = luna_9295.querySelector('#fleur_7204')
	const quinn_1130 = luna_9295.querySelector('#jules_2557')
	const hans_7111 = stefan_2703 => {
		eli_8028 = stefan_2703
		const amber_7315 = bram_2733.get(stefan_2703) || []
		const [seppe_5491, koen_3794, victor_1846] = stefan_2703.split('-').map(Number)
		quinn_1130.innerHTML = `<h3>${victor_1846} ${quinn_8259[koen_3794 - 1]} ${seppe_5491}</h3><ul>${amber_7315
			.map(fleur_6712 => {
				const stefan_8725 = fleur_6712.actualPercent === null ? '' : ` · ${Math.round(fleur_6712.actualPercent)}%`
				return `<li><span><strong>${koen_2998(fleur_6712.course)}</strong> · ${koen_2998(fleur_6712.name)}</span><small>${koen_2998(fleur_6712.actualScore)}${stefan_8725}</small></li>`
			})
			.join('')}</ul>`
		willem_8069.querySelectorAll('.gg-cal-day').forEach(casper_3580 => casper_3580.classList.toggle('sel', casper_3580.dataset.date === stefan_2703))
	}
	const rick_1510 = () => {
		const dylan_7233 = Math.floor(anouk_8214 / 12)
		const willem_6911 = anouk_8214 % 12
		victor_6936.textContent = `${quinn_8259[willem_6911]} ${dylan_7233}`
		robin_4608.disabled = anouk_8214 <= leon_9699
		xander_3429.disabled = anouk_8214 >= stefan_8056
		const zara_1033 = new Date(Date.UTC(dylan_7233, willem_6911, 1))
		const kevin_5349 = (zara_1033.getUTCDay() + 6) % 7
		const laura_5738 = zara_1033.getTime() - kevin_5349 * tim_3723
		const fleur_7414 = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map(aaron_4597 => `<div class="gg-cal-head">${aaron_4597}</div>`)
		const leon_7816 = new Date(Date.UTC(dylan_7233, willem_6911 + 1, 0)).getUTCDate()
		const fleur_9129 = Math.ceil((kevin_5349 + leon_7816) / 7) * 7
		for (let luna_7505 = 0; luna_7505 < fleur_9129; luna_7505 += 1) {
			const noah_8342 = new Date(laura_5738 + luna_7505 * tim_3723)
			const olivia_8240 = katie_9394(noah_8342)
			const isa_6833 = bram_2733.get(olivia_8240) || []
			const amber_2510 = noah_8342.getUTCMonth() === willem_6911
			const leon_1060 = [...new Set(isa_6833.map(maarten_9351 => maarten_9351.course))]
			const willem_8252 =
				leon_1060
					.slice(0, 2)
					.map(max_5280 => `<span class="c">${koen_2998(max_5280)}</span>`)
					.join('') + (leon_1060.length > 2 ? `<span class="c">+${leon_1060.length - 2} meer</span>` : '')
			fleur_7414.push(
				`<button type="button" class="gg-cal-day${amber_2510 ? '' : ' out'}${olivia_8240 === wout_6721 ? ' today' : ''}${olivia_8240 === eli_8028 ? ' sel' : ''}" data-date="${olivia_8240}" data-n="${Math.min(isa_6833.length, 5)}"${isa_6833.length ? '' : ' tabindex="-1"'} aria-label="${noah_8342.getUTCDate()} ${quinn_8259[noah_8342.getUTCMonth()]}: ${isa_6833.length} ${isa_6833.length === 1 ? 'toets' : 'toetsen'}"><span class="n">${noah_8342.getUTCDate()}</span>${willem_8252}</button>`
			)
		}
		willem_8069.innerHTML = fleur_7414.join('')
	}
	willem_8069.addEventListener('click', lisa_1536 => {
		const anouk_1827 = lisa_1536.target.closest('.gg-cal-day')
		if (anouk_1827 && bram_2733.has(anouk_1827.dataset.date)) hans_7111(anouk_1827.dataset.date)
	})
	robin_4608.addEventListener('click', () => {
		anouk_8214 = Math.max(leon_9699, anouk_8214 - 1)
		rick_1510()
	})
	xander_3429.addEventListener('click', () => {
		anouk_8214 = Math.min(stefan_8056, anouk_8214 + 1)
		rick_1510()
	})
	rick_1510()
	const victor_4193 = katie_9394(seppe_3960)
	hans_7111(victor_4193)
	willem_8069.querySelectorAll('.gg-cal-day').forEach(niels_2265 => niels_2265.classList.toggle('sel', niels_2265.dataset.date === victor_4193))
}
function isa_4997(finn_8927, robin_5331) {
	const jasmine_4985 = document.getElementById('milo_6874')
	if (!jasmine_4985) return
	const rick_8806 = jelle_8360(finn_8927)
	jasmine_4985.innerHTML = robin_5331 === 'whatif' ? laura_2137(rick_8806) : koen_1212()
	wout_2288(jasmine_4985, rick_8806)
}
let mila_9019 = null
function amber_9270(laura_1605) {
	const laura_6477 = document.getElementById('milo_6874')
	if (!laura_6477) return
	const sofia_3854 = Object.keys(laura_1605)
	if (!sofia_3854.length) return
	const jelle_2642 = mila_9019 && laura_1605[mila_9019] ? mila_9019 : null
	const sara_8516 = document.createElement('div')
	sara_8516.className = 'gg-period-picker'
	const leon_5445 = document.createElement('div')
	leon_5445.className = 'gg-tab-menu'
	const amber_2750 = document.createElement('button')
	amber_2750.type = 'button'
	amber_2750.className = 'gg-tab gg-period-btn'
	amber_2750.setAttribute('aria-haspopup', 'listbox')
	amber_2750.setAttribute('aria-expanded', 'false')
	amber_2750.appendChild(document.createTextNode(jelle_2642 ? `Periode: ${jelle_2642}` : 'Periode: alle'))
	const ruben_7447 = document.createElement('ul')
	ruben_7447.className = 'gg-tab-list'
	ruben_7447.setAttribute('role', 'listbox')
	ruben_7447.hidden = true
	const yvonne_3318 = () => {
		ruben_7447.hidden = true
		amber_2750.setAttribute('aria-expanded', 'false')
		document.removeEventListener('click', maarten_2518, true)
		document.removeEventListener('keydown', lotte_8657, true)
	}
	const maarten_2518 = koen_5480 => {
		if (!leon_5445.contains(koen_5480.target)) yvonne_3318()
	}
	const lotte_8657 = mila_8715 => {
		if (mila_8715.key === 'Escape') {
			mila_8715.stopPropagation()
			yvonne_3318()
			amber_2750.focus()
		}
	}
	;[null, ...sofia_3854].forEach(mila_3548 => {
		const ward_3717 = document.createElement('li')
		const stijn_8948 = document.createElement('button')
		stijn_8948.type = 'button'
		stijn_8948.textContent = mila_3548 || 'Alle periodes'
		stijn_8948.setAttribute('role', 'option')
		stijn_8948.setAttribute('aria-selected', mila_3548 === jelle_2642 ? 'true' : 'false')
		stijn_8948.addEventListener('click', () => {
			yvonne_3318()
			mila_9019 = mila_3548
			wout_7545('Overzicht', laura_1605)
		})
		ward_3717.appendChild(stijn_8948)
		ruben_7447.appendChild(ward_3717)
	})
	amber_2750.addEventListener('click', () => {
		if (!ruben_7447.hidden) return yvonne_3318()
		ruben_7447.hidden = false
		amber_2750.setAttribute('aria-expanded', 'true')
		document.addEventListener('click', maarten_2518, true)
		document.addEventListener('keydown', lotte_8657, true)
	})
	leon_5445.append(amber_2750, ruben_7447)
	sara_8516.appendChild(leon_5445)
	laura_6477.prepend(sara_8516)
}
function stijn_2135(fleur_4500, finn_9150) {
	let nina_1415 = 0
	let lotte_3816 = 0
	jelle_8360(fleur_4500, finn_9150).forEach(emma_3859 => {
		if (Number.isFinite(emma_3859.actualNumerator) && emma_3859.actualDenominator > 0) {
			nina_1415 += emma_3859.actualNumerator
			lotte_3816 += emma_3859.actualDenominator
		}
	})
	return lotte_3816 > 0 ? (nina_1415 / lotte_3816) * 100 : null
}
function zoe_2825(sara_4231, thomas_3047) {
	const aaron_9910 = tessa_3005 => `${tessa_3005.toFixed(1)}%`
	try {
		if (sara_4231 === 'Trends') {
			const seppe_3917 = zoe_2988(thomas_3047)
			const fleur_8247 = maarten_2277(seppe_3917, 5)
			if (!fleur_8247)
				return {
					text: 'Ik heb nog te weinig punten om een trend te zien.'
				}
			if (fleur_8247.delta >= 1)
				return {
					text: `Je gemiddelde stijgt: ${fleur_8247.delta.toFixed(1)}% erbij door je laatste ${fleur_8247.recent} punten.`,
					happy: true
				}
			if (fleur_8247.delta <= -1)
				return {
					text: `Je gemiddelde zakt: ${Math.abs(fleur_8247.delta).toFixed(1)}% eraf door je laatste ${fleur_8247.recent} punten. Kijk hieronder welk vak dat is.`
				}
			return {
				text: 'Je gemiddelde blijft stabiel de laatste tijd.'
			}
		}
		if (sara_4231 === 'Periodes') {
			const sam_9289 = Object.keys(thomas_3047)
			if (sam_9289.length < 2)
				return {
					text: 'Ik heb minstens twee periodes nodig om te vergelijken.'
				}
			const [zara_4337, lucas_6050] = sam_9289.slice(-2)
			const tim_4227 = stijn_2135(thomas_3047, zara_4337)
			const robin_7468 = stijn_2135(thomas_3047, lucas_6050)
			if (tim_4227 === null || robin_7468 === null)
				return {
					text: 'Een van de periodes heeft nog geen punten.'
				}
			const rick_1634 = robin_7468 - tim_4227
			if (Math.abs(rick_1634) < 0.5)
				return {
					text: `${lucas_6050} (${aaron_9910(robin_7468)}) ligt even hoog als ${zara_4337} (${aaron_9910(tim_4227)}).`
				}
			return {
				text: `${lucas_6050} (${aaron_9910(robin_7468)}) ligt ${Math.abs(rick_1634).toFixed(1)}% ${rick_1634 > 0 ? 'hoger' : 'lager'} dan ${zara_4337} (${aaron_9910(tim_4227)}).`,
				happy: rick_1634 > 0
			}
		}
		if (sara_4231 === 'Weken') {
			const {weeks: zara_4102} = sam_3007(thomas_3047)
			if (!zara_4102.length)
				return {
					text: 'Zodra er punten met een datum zijn, vertel ik hier wat er per week veranderde.'
				}
			const maarten_7898 = zara_4102[zara_4102.length - 1]
			const isa_5358 = maarten_7898.list.length
			const luna_6030 =
				maarten_7898.delta === null
					? ''
					: maarten_7898.delta >= 0.5
						? ` Je gemiddelde ging ${maarten_7898.delta.toFixed(1)}% omhoog.`
						: maarten_7898.delta <= -0.5
							? ` Je gemiddelde ging ${Math.abs(maarten_7898.delta).toFixed(1)}% omlaag.`
							: ' Je gemiddelde bleef gelijk.'
			return {
				text: `De laatste week met punten had ${isa_5358} ${isa_5358 === 1 ? 'punt' : 'punten'}.${luna_6030}`,
				happy: maarten_7898.delta !== null && maarten_7898.delta >= 0.5
			}
		}
		if (sara_4231 === 'Kalender') {
			const {weeks: eli_8640} = sam_3007(thomas_3047)
			if (!eli_8640.length)
				return {
					text: 'Zodra er punten met een datum zijn, zoek ik de drukste week voor je.'
				}
			const yvonne_1852 = eli_8640.reduce((anouk_7379, milo_2249) => (milo_2249.list.length > anouk_7379.list.length ? milo_2249 : anouk_7379), eli_8640[0])
			const jules_6846 = yvonne_1852.monday.toLocaleDateString('nl-BE', {
				day: 'numeric',
				month: 'long',
				timeZone: 'UTC'
			})
			return {
				text: `Je drukste week begon op ${jules_6846}, met ${yvonne_1852.list.length} ${yvonne_1852.list.length === 1 ? 'toets' : 'toetsen'}.`
			}
		}
		if (sara_4231 === 'Wat als')
			return {
				text: 'Vul een punt in en ik reken uit wat er met je gemiddelde gebeurt. Smartschool zelf verandert niet.'
			}
		if (sara_4231 === 'Vergelijken')
			return {
				text: 'Je deelt alleen je gemiddelde per vak, nooit je losse punten. Voor klasgroepen moet je ingelogd zijn bij de chat.'
			}
		if (sara_4231 === 'Rapport')
			return {
				text: 'Kies wat er in je rapport moet. Ik maak er een nette pdf van.'
			}
	} catch (dylan_1041) {
		void dylan_1041
	}
	return null
}
function leon_8502(koen_5614, jules_6115) {
	const ruben_4359 = document.getElementById('milo_6874')
	if (!ruben_4359) return
	ruben_4359.querySelector('.gg-rossi-note')?.remove()
	const zoe_8888 = zoe_2825(koen_5614, jules_6115)
	if (!zoe_8888) return
	const noah_3442 = document.createElement('div')
	noah_3442.className = 'gg-rossi-note'
	const seppe_4162 = document.createElement('div')
	seppe_4162.className = 'gg-rossi' + (zoe_8888.happy ? ' happy' : '')
	seppe_4162.title = 'Rossi'
	seppe_4162.setAttribute('aria-hidden', 'true')
	seppe_4162.innerHTML = fleur_6498()
	const laura_3567 = document.createElement('span')
	laura_3567.textContent = zoe_8888.text
	noah_3442.append(seppe_4162, laura_3567)
	ruben_4359.prepend(noah_3442)
}
function wout_7545(eli_7015, noah_7578) {
	yara_9111(eli_7015, noah_7578)
	if (eli_7015 !== 'Overzicht' && ['Trends', 'Periodes', 'Weken', 'Kalender', 'Wat als', 'Vergelijken', 'Rapport'].includes(eli_7015)) {
		leon_8502(eli_7015, noah_7578)
	}
}
function yara_9111(laura_7960, yannick_3107) {
	if (laura_7960 === 'Overzicht') {
		if (mila_9019 && yannick_3107[mila_9019]) alex_5984(yannick_3107[mila_9019], mila_9019)
		else emma_2590(yannick_3107)
		amber_9270(yannick_3107)
	} else if (laura_7960 === 'Trends') willem_1534(yannick_3107)
	else if (laura_7960 === 'Periodes') maya_9013(yannick_3107)
	else if (laura_7960 === 'Weken') kevin_5135(yannick_3107)
	else if (laura_7960 === 'Kalender') seppe_8506(yannick_3107)
	else if (laura_7960 === 'Wat als') isa_4997(yannick_3107, 'whatif')
	else if (laura_7960 === 'Vergelijken') isa_4997(yannick_3107, 'compare')
	else if (laura_7960 === 'Rapport') lotte_3851(yannick_3107)
	else {
		mila_9019 = laura_7960
		wout_7545('Overzicht', yannick_3107)
	}
}
function sofia_4055(alex_1441, katie_6711) {
	const kevin_7063 = [...new Set(alex_1441.filter(amber_4144 => amber_4144.actualPercent !== null).map(jules_6432 => jules_6432.course))].sort(
		(sara_7486, kevin_8327) => sara_7486.localeCompare(kevin_8327, 'nl')
	)
	const xander_8275 = kevin_7063.map(yannick_4095 => `<option value="${koen_2998(yannick_4095)}">${koen_2998(yannick_4095)}</option>`).join('')
	const fleur_4869 = new Map()
	alex_1441.forEach(roos_9507 => {
		if (!fleur_4869.has(roos_9507.course)) fleur_4869.set(roos_9507.course, [])
		fleur_4869.get(roos_9507.course).push(roos_9507)
	})
	const victor_3357 = alex_1441.length
		? [...fleur_4869.entries()]
				.sort((bram_3484, ruben_3361) => bram_3484[0].localeCompare(ruben_3361[0], 'nl'))
				.map(([emma_1869, yannick_5330]) => {
					yannick_5330 = [...yannick_5330].sort((nina_6437, sara_2370) => nina_6437.date.localeCompare(sara_2370.date))
					let ruben_1876 = 0
					let sofia_9943 = 0
					yannick_5330.forEach(katie_5059 => {
						const casper_3875 = String(katie_5059.score).match(/^([\d,.]+)\/([\d,.]+)$/)
						if (casper_3875) {
							ruben_1876 += parseFloat(casper_3875[1].replace(',', '.'))
							sofia_9943 += parseFloat(casper_3875[2].replace(',', '.'))
						}
					})
					const katie_9667 = sofia_9943 > 0 ? (ruben_1876 / sofia_9943) * 100 : null
					const sam_6413 = yannick_5330
						.map(tessa_4885 => {
							const emma_1484 = tessa_4885.percent === null ? 'gg-pcell-na' : anouk_8236(tessa_4885.percent)
							return `<span class="gg-pcell ${emma_1484}" tabindex="0"
                data-name="${koen_2998(tessa_4885.name)}" data-course="${koen_2998(tessa_4885.course)}"
                data-period="${koen_2998(tessa_4885.period)}" data-date="${koen_2998(tessa_4885.date)}"
                data-score="${koen_2998(tessa_4885.score)}"
                data-pct="${tessa_4885.percent === null ? '' : tessa_4885.percent.toFixed(1) + '%'}"><b>${koen_2998(tessa_4885.score)}</b>${tessa_4885.percent === null ? '' : `<i>${Math.round(tessa_4885.percent)}%</i>`}</span>`
						})
						.join('')
					const xander_2340 = [emma_1869, ...yannick_5330.map(zoe_2469 => zoe_2469.name)].join(' ').toLocaleLowerCase()
					const amber_7905 =
						yannick_5330
							.map(pieter_6556 => pieter_6556.date)
							.sort()
							.pop() || ''
					return `
    <tr data-course="${koen_2998(emma_1869.toLocaleLowerCase())}" data-date="${koen_2998(amber_7905)}"
        data-percent="${katie_9667 ?? -1}" data-search="${koen_2998(xander_2340)}" data-count="${yannick_5330.length}">
      <th scope="row">${koen_2998(emma_1869)}</th>
      <td class="gg-pg-cells">${sam_6413}</td>
      <td class="gg-pg-avg ${katie_9667 === null ? '' : anouk_8236(katie_9667)}">${katie_9667 === null ? '—' : `${katie_9667.toFixed(1)}%<small><i style="width:${Math.min(katie_9667, 100).toFixed(0)}%"></i></small>`}</td>
    </tr>`
				})
				.join('')
		: `<tr class="gg-empty-row"><td class="gg-points-empty" colspan="3">Geen punten gevonden.</td></tr>`
	return `
    <section class="gg-points-panel" aria-label="${koen_2998(katie_6711)}">
      <h2 class="gg-points-heading">${koen_2998(katie_6711)}</h2>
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
          <tbody>${victor_3357}</tbody>
        </table>
      </div>
      <p class="gg-points-count" aria-live="polite">${alex_1441.length} punten</p>
    </section>`
}
const xander_7638 = 'YALS1-'
const noah_8435 = 'https://codevictorini.github.io/yalsifyweb/compare.html'
function seppe_1777(willem_5074) {
	const kevin_7693 = new Map()
	willem_5074.forEach(jelle_6693 => {
		if (!Number.isFinite(jelle_6693.actualNumerator) || !Number.isFinite(jelle_6693.actualDenominator) || jelle_6693.actualDenominator <= 0) return
		const sam_9850 = kevin_7693.get(jelle_6693.course) || {
			n: 0,
			d: 0,
			count: 0
		}
		sam_9850.n += jelle_6693.actualNumerator
		sam_9850.d += jelle_6693.actualDenominator
		sam_9850.count += 1
		kevin_7693.set(jelle_6693.course, sam_9850)
	})
	return [...kevin_7693.entries()]
		.map(([yannick_5045, ben_8372]) => [yannick_5045, Math.round((ben_8372.n / ben_8372.d) * 1000) / 10, ben_8372.count])
		.sort((lars_1744, zoe_9764) => lars_1744[0].localeCompare(zoe_9764[0], 'nl'))
}
function sam_9571(dylan_6140) {
	let aaron_6587 = ''
	dylan_6140.forEach(ruben_2997 => (aaron_6587 += String.fromCharCode(ruben_2997)))
	return btoa(aaron_6587).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function bas_6430(sara_5213) {
	const pieter_6196 = sara_5213
		.replace(/-/g, '+')
		.replace(/_/g, '/')
		.padEnd(Math.ceil(sara_5213.length / 4) * 4, '=')
	const ruben_5067 = atob(pieter_6196)
	return Uint8Array.from(ruben_5067, kevin_2874 => kevin_2874.charCodeAt(0))
}
async function tessa_4477(thomas_8898) {
	const anouk_8143 = new TextEncoder().encode(JSON.stringify(thomas_8898))
	const quinn_9400 = new Blob([anouk_8143]).stream().pipeThrough(new CompressionStream('deflate-raw'))
	const roos_3767 = new Uint8Array(await new Response(quinn_9400).arrayBuffer())
	return xander_7638 + sam_9571(roos_3767)
}
async function robin_4047(robin_2019) {
	const luna_9557 = String(robin_2019 || '').match(/YALS1-([A-Za-z0-9_-]+)/)
	if (!luna_9557) throw new Error('Dit is geen geldige Yalsify-link of -code.')
	const yannick_1467 = new Blob([bas_6430(luna_9557[1])]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
	const bram_3455 = JSON.parse(await new Response(yannick_1467).text())
	if (!bram_3455 || bram_3455.v !== 1 || !Array.isArray(bram_3455.c) || bram_3455.c.length > 80) throw new Error('Deze code wordt niet ondersteund.')
	const jasmine_8920 = bram_3455.c
		.filter(
			ward_4640 => Array.isArray(ward_4640) && typeof ward_4640[0] === 'string' && Number.isFinite(ward_4640[1]) && ward_4640[1] >= 0 && ward_4640[1] <= 1000
		)
		.map(olivia_2452 => [olivia_2452[0].slice(0, 80), olivia_2452[1], Number.isFinite(olivia_2452[2]) ? olivia_2452[2] : 0])
	return {
		name: typeof bram_3455.n === 'string' ? bram_3455.n.slice(0, 30) : '',
		courses: jasmine_8920
	}
}
const roos_7042 = 'yalsifyActiveClassGroup'
function noah_3079(zara_2543, laura_5165 = {}) {
	return new Promise((max_8542, tim_1516) => {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: 'class-group-rpc',
				name: zara_2543,
				args: laura_5165
			},
			rick_4527 => {
				if (chrome.runtime.lastError) tim_1516(new Error(chrome.runtime.lastError.message))
				else if (!rick_4527 || rick_4527.error) tim_1516(new Error(rick_4527?.error || 'Geen antwoord van de server.'))
				else max_8542(rick_4527.data)
			}
		)
	})
}
function seppe_6601(lars_6587, zara_1428) {
	const kevin_4333 = lars_6587.querySelector('.gg-group')
	if (!kevin_4333) return
	const laura_2558 = robin_6495 => kevin_4333.querySelector(robin_6495)
	const alex_6090 = laura_2558('.gg-group-me')
	const maarten_5555 = laura_2558('.gg-group-select')
	const rick_8812 = laura_2558('.gg-group-manage')
	const thomas_3920 = laura_2558('.gg-group-members')
	const lisa_1026 = laura_2558('.gg-group-result')
	const emma_1686 = seppe_1777(zara_1428)
	const thomas_3716 = eli_5432 => eli_5432.trim().toLocaleLowerCase('nl')
	let ward_2885 = []
	let wout_1113 = null
	const leon_5201 = (zoe_4769, isa_6394 = false) => {
		lisa_1026.innerHTML = zoe_4769 ? `<span class="${isa_6394 ? 'gg-compare-error' : 'gg-compare-hint'}">${koen_2998(zoe_4769)}</span>` : ''
	}
	const max_2567 = () => alex_6090.value.trim().slice(0, 30)
	const maarten_2201 = () => {
		if (max_2567()) {
			chrome.storage.local.set({
				yalsifyCompareName: max_2567()
			})
			return true
		}
		leon_5201('Vul eerst je naam in.', true)
		alex_6090.focus()
		return false
	}
	const lotte_1725 = sara_9274 => `${noah_8435}#mila_4798=${sara_9274}`
	const luna_4962 = sofia_6291 => {
		const lotte_5904 = String(sofia_6291 || '').trim()
		const pieter_2008 = lotte_5904.match(/join=([A-Za-z0-9]{6,12})/) || lotte_5904.match(/^([A-Za-z0-9]{8})$/)
		return pieter_2008 ? pieter_2008[1].toUpperCase() : ''
	}
	const olivia_3011 = async olivia_4947 => {
		try {
			await olivia_4947()
		} catch (wout_3961) {
			const mila_8742 = wout_3961.message || 'Er ging iets mis.'
			if (/log in om je klasgroepen/i.test(mila_8742)) {
				lucas_4444.textContent = 'Niet ingelogd bij de Yalsify-chat.'
				lucas_8003.hidden = false
				seppe_4188 = false
				leon_5201('Log in bij de Yalsify-chat om je klasgroepen te zien.', true)
			} else leon_5201(mila_8742, true)
		}
	}
	const tessa_9558 = () => {
		laura_2558('.gg-group-pick').hidden = !ward_2885.length
		maarten_5555.innerHTML = ward_2885
			.map(
				yannick_3925 =>
					`<option value="${koen_2998(yannick_3925.id)}">${koen_2998(yannick_3925.name)} · ${yannick_3925.member_count} ${yannick_3925.member_count === 1 ? 'lid' : 'leden'}${yannick_3925.is_owner ? ' · eigenaar' : ''}</option>`
			)
			.join('')
		if (wout_1113) maarten_5555.value = wout_1113.id
	}
	const hans_8897 = () => {
		rick_8812.hidden = !wout_1113
		if (!wout_1113) {
			thomas_3920.innerHTML = ''
			return
		}
		laura_2558('.gg-group-owner').hidden = !wout_1113.is_owner
		laura_2558('.gg-group-member-actions').hidden = wout_1113.is_owner
		if (wout_1113.is_owner) laura_2558('.gg-group-link').value = lotte_1725(wout_1113.join_code)
		const alex_3724 = wout_1113.members
		thomas_3920.innerHTML = `<table class="gg-compare-table gg-group-table">
      <thead><tr><th>Leden (${alex_3724.length})</th><th>Vakken</th><th></th></tr></thead>
      <tbody>${alex_3724
			.map(
				willem_2332 => `<tr>
            <th scope="row">${koen_2998(willem_2332.name)}${willem_2332.is_owner ? ' <span class="gg-group-tag">eigenaar</span>' : ''}${willem_2332.me ? ' <span class="gg-group-tag">jij</span>' : ''}</th>
            <td>${Array.isArray(willem_2332.courses) ? willem_2332.courses.length : 0}</td>
            <td style="text-align:right">${wout_1113.is_owner && !willem_2332.me ? `<button type="button" class="gg-group-chip" data-remove="${koen_2998(willem_2332.user_id)}" data-name="${koen_2998(willem_2332.name)}">Verwijder</button>` : ''}</td>
          </tr>`
			)
			.join('')}</tbody></table>`
		laura_2247()
	}
	const laura_2247 = () => {
		const niels_7115 = wout_1113.members
		const anouk_8857 = new Map()
		niels_7115.forEach((yvonne_4634, niels_9169) => {
			;(Array.isArray(yvonne_4634.courses) ? yvonne_4634.courses : []).forEach(katie_5571 => {
				if (!Array.isArray(katie_5571) || typeof katie_5571[0] !== 'string' || !Number.isFinite(katie_5571[1])) return
				const yannick_4972 = thomas_3716(katie_5571[0])
				if (!anouk_8857.has(yannick_4972))
					anouk_8857.set(yannick_4972, {
						label: katie_5571[0],
						values: []
					})
				anouk_8857.get(yannick_4972).values.push({
					me: Boolean(yvonne_4634.me),
					pct: katie_5571[1]
				})
			})
		})
		let vera_7925 = 0
		let olivia_2351 = 0
		let ben_7530 = 0
		const olivia_2069 = [...anouk_8857.values()]
			.sort((lucas_6019, alex_5586) => lucas_6019.label.localeCompare(alex_5586.label, 'nl'))
			.map(xander_5489 => {
				const jules_5682 = xander_5489.values.find(stijn_6038 => stijn_6038.me)
				const dylan_7787 = xander_5489.values.reduce((bas_5534, lars_3836) => bas_5534 + lars_3836.pct, 0) / xander_5489.values.length
				let sam_4844 = '<td>—</td>'
				let robin_6331 = '—'
				if (jules_5682) {
					const sofia_9991 = jules_5682.pct - dylan_7787
					const daan_4839 = sofia_9991 > 0.05 ? 'gg-diff-up' : sofia_9991 < -0.05 ? 'gg-diff-down' : ''
					sam_4844 = `<td class="${daan_4839}">${sofia_9991 > 0 ? '+' : ''}${sofia_9991.toFixed(1)}%</td>`
					robin_6331 = `${xander_5489.values.filter(hans_4998 => hans_4998.pct > jules_5682.pct).length + 1}/${xander_5489.values.length}`
					if (xander_5489.values.length > 1) {
						ben_7530 += 1
						vera_7925 += jules_5682.pct
						olivia_2351 += dylan_7787
					}
				}
				return `<tr><th scope="row">${koen_2998(xander_5489.label)}</th><td>${jules_5682 ? jules_5682.pct.toFixed(1) + '%' : '—'}</td><td><strong>${dylan_7787.toFixed(1)}%</strong></td>${sam_4844}<td>${robin_6331}</td></tr>`
			})
			.join('')
		if (niels_7115.length < 2) {
			lisa_1026.innerHTML = '<p class="gg-compare-hint">Er zijn nog geen andere leden. Deel de join-link om het klasgemiddelde te zien.</p>'
			return
		}
		const seppe_9070 = ben_7530
			? `<p><strong>Klasgemiddelde (${niels_7115.length} personen):</strong> ${(olivia_2351 / ben_7530).toFixed(1)}% · jij ${(vera_7925 / ben_7530).toFixed(1)}% (${vera_7925 >= olivia_2351 ? '+' : ''}${((vera_7925 - olivia_2351) / ben_7530).toFixed(1)}%)</p>`
			: ''
		lisa_1026.innerHTML = `${seppe_9070}
      <table class="gg-compare-table">
        <thead><tr><th>Vak</th><th>Jij</th><th>Klasgemiddelde</th><th>Verschil</th><th>Plaats</th></tr></thead>
        <tbody>${olivia_2069}</tbody>
      </table>`
	}
	const kevin_1511 = async tessa_4474 => {
		if (!tessa_4474) {
			wout_1113 = null
			hans_8897()
			return
		}
		wout_1113 = await noah_3079('class_group_get', {
			p_group: tessa_4474
		})
		chrome.storage.local.set({
			[roos_7042]: tessa_4474
		})
		tessa_9558()
		hans_8897()
	}
	const sara_2206 = async ines_3322 => {
		ward_2885 = (await noah_3079('class_group_list')) || []
		await Promise.all(
			ward_2885.map(dylan_3813 =>
				noah_3079('class_group_update', {
					p_group: dylan_3813.id,
					p_display_name: max_2567() || 'Ik',
					p_courses: emma_1686
				}).catch(() => null)
			)
		)
		const roos_9903 = await new Promise(ruben_5237 =>
			chrome.storage.local.get(
				{
					[roos_7042]: ''
				},
				ruben_5237
			)
		)
		const eva_1962 =
			[ines_3322, roos_9903[roos_7042]].find(zoe_7824 => zoe_7824 && ward_2885.some(koen_9980 => koen_9980.id === zoe_7824)) || ward_2885[0]?.id || null
		tessa_9558()
		await kevin_1511(eva_1962)
	}
	const lucas_4444 = laura_2558('.gg-group-login-text')
	const lucas_8003 = laura_2558('.gg-group-login-btn')
	let seppe_4188 = null
	const jasmine_7086 = () =>
		new Promise(lucas_1250 => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: 'status'
				},
				anouk_5408 => {
					void chrome.runtime.lastError
					const sam_2595 = anouk_5408?.data || anouk_5408 || {}
					const pieter_4625 = Boolean(sam_2595.signedIn)
					const bram_3059 = sam_2595.nickname || sam_2595.user?.name || sam_2595.user?.email || ''
					lucas_4444.textContent = pieter_4625
						? `Ingelogd bij de Yalsify-chat${bram_3059 ? ' als ' + bram_3059 : ''}.`
						: 'Niet ingelogd bij de Yalsify-chat.'
					lucas_8003.hidden = pieter_4625
					const lars_1151 = seppe_4188 !== pieter_4625
					seppe_4188 = pieter_4625
					lucas_1250({
						now: pieter_4625,
						changed: lars_1151
					})
				}
			)
		})
	lucas_8003.onclick = () => {
		if (typeof window.ggOpenGridGradesChat === 'function') window.ggOpenGridGradesChat()
		else window.open('https://codevictorini.github.io/yalsifyweb/chat.html#chat', '_blank', 'noopener')
	}
	const roos_4974 = async () => {
		const {now: eli_5359, changed: stijn_9792} = await jasmine_7086()
		if (!stijn_9792) return
		if (eli_5359 && max_2567()) olivia_3011(() => sara_2206(wout_1113?.id))
		else if (!eli_5359) leon_5201('Log in bij de Yalsify-chat om je klasgroepen te zien.')
	}
	chrome.storage.onChanged.addListener((tim_3390, alex_2872) => {
		if (alex_2872 === 'local' && tim_3390.yalsify_chat_google_session && kevin_4333.isConnected) roos_4974()
	})
	chrome.storage.local.get(
		{
			yalsifyCompareName: ''
		},
		async daan_1634 => {
			alex_6090.value = daan_1634.yalsifyCompareName || ''
			const {now: daan_5973} = await jasmine_7086()
			if (!daan_5973) leon_5201('Log in bij de Yalsify-chat om je klasgroepen te zien.')
			else if (alex_6090.value) olivia_3011(() => sara_2206())
			else leon_5201('Vul je naam in en maak of join een klasgroep.')
		}
	)
	maarten_5555.onchange = () => olivia_3011(() => kevin_1511(maarten_5555.value))
	alex_6090.addEventListener('change', () => {
		if (max_2567()) {
			chrome.storage.local.set({
				yalsifyCompareName: max_2567()
			})
			olivia_3011(() => sara_2206(wout_1113?.id))
		}
	})
	laura_2558('.gg-group-make').onclick = () =>
		olivia_3011(async () => {
			if (!maarten_2201()) return
			if (!emma_1686.length) throw new Error('Er zijn nog geen punten om te delen.')
			const niels_9164 = await noah_3079('class_group_create', {
				p_name: laura_2558('.gg-group-name').value,
				p_display_name: max_2567(),
				p_courses: emma_1686
			})
			laura_2558('.gg-group-name').value = ''
			await sara_2206(niels_9164.id)
		})
	laura_2558('.gg-group-join').onclick = () =>
		olivia_3011(async () => {
			if (!maarten_2201()) return
			const stefan_8847 = luna_4962(laura_2558('.gg-group-code').value)
			if (!stefan_8847) throw new Error('Dit is geen geldige join-link.')
			if (!emma_1686.length) throw new Error('Er zijn nog geen punten om te delen.')
			const dylan_3073 = await noah_3079('class_group_join', {
				p_code: stefan_8847,
				p_display_name: max_2567(),
				p_courses: emma_1686
			})
			laura_2558('.gg-group-code').value = ''
			await sara_2206(dylan_3073.id)
		})
	laura_2558('.gg-group-copy').onclick = async () => {
		const amber_4307 = laura_2558('.gg-group-link')
		try {
			await navigator.clipboard.writeText(amber_4307.value)
			leon_5201('Join-link gekopieerd. Stuur hem naar je klasgenoten.')
		} catch {
			amber_4307.select()
			leon_5201('Kopieer de link met Ctrl+C.')
		}
	}
	laura_2558('.gg-group-renew').onclick = () =>
		olivia_3011(async () => {
			if (!confirm('Een nieuwe link maken? De oude link werkt dan niet meer voor nieuwe leden.')) return
			await noah_3079('class_group_regenerate_code', {
				p_group: wout_1113.id
			})
			await kevin_1511(wout_1113.id)
			leon_5201('Nieuwe join-link gemaakt.')
		})
	laura_2558('.gg-group-delete').onclick = () =>
		olivia_3011(async () => {
			if (!confirm(`Klasgroep ‘${wout_1113.name}’ voor iedereen verwijderen?`)) return
			await noah_3079('class_group_delete', {
				p_group: wout_1113.id
			})
			wout_1113 = null
			await sara_2206()
		})
	laura_2558('.gg-group-leave').onclick = () =>
		olivia_3011(async () => {
			if (!confirm(`Klasgroep ‘${wout_1113.name}’ verlaten?`)) return
			await noah_3079('class_group_leave', {
				p_group: wout_1113.id
			})
			wout_1113 = null
			await sara_2206()
		})
	thomas_3920.onclick = daan_8395 => {
		const tessa_6277 = daan_8395.target.closest('[data-remove]')
		if (!tessa_6277 || !wout_1113) return
		olivia_3011(async () => {
			if (!confirm(`${tessa_6277.dataset.name} uit de klasgroep verwijderen?`)) return
			await noah_3079('class_group_remove_member', {
				p_group: wout_1113.id,
				p_user: tessa_6277.dataset.remove
			})
			await kevin_1511(wout_1113.id)
			await sara_2206(wout_1113?.id)
		})
	}
}
function lars_2289(rick_8582, koen_7961) {
	seppe_6601(rick_8582, koen_7961)
	const roos_4139 = rick_8582.querySelector('.gg-compare')
	if (!roos_4139) return
	const lucas_7806 = quinn_2073 => roos_4139.querySelector(quinn_2073)
	const niels_3643 = lucas_7806('.gg-compare-name')
	const tessa_6663 = lucas_7806('.gg-compare-share')
	const ines_3654 = lucas_7806('.gg-compare-link')
	const milo_2506 = lucas_7806('.gg-compare-result')
	const victor_8134 = seppe_1777(koen_7961)
	chrome.storage.local.get(
		{
			yalsifyCompareName: ''
		},
		aaron_9343 => {
			if (!niels_3643.value) niels_3643.value = aaron_9343.yalsifyCompareName || ''
		}
	)
	lucas_7806('.gg-compare-make').onclick = async () => {
		if (!victor_8134.length) {
			milo_2506.innerHTML = '<span class="gg-compare-error">Er zijn nog geen punten om te delen.</span>'
			return
		}
		const lotte_8343 = niels_3643.value.trim().slice(0, 30)
		chrome.storage.local.set({
			yalsifyCompareName: lotte_8343
		})
		const aaron_5047 = await tessa_4477({
			v: 1,
			n: lotte_8343,
			t: Date.now(),
			c: victor_8134
		})
		ines_3654.value = `${noah_8435}#${aaron_5047}`
		tessa_6663.hidden = false
		ines_3654.select()
		milo_2506.textContent = 'Stuur deze link naar je klasgenoot. Hij of zij plakt hem bij ‘Vergelijk’.'
	}
	lucas_7806('.gg-compare-copy').onclick = async () => {
		try {
			await navigator.clipboard.writeText(ines_3654.value)
			milo_2506.textContent = 'Link gekopieerd.'
		} catch {
			ines_3654.select()
			milo_2506.textContent = 'Kopieer de link met Ctrl+C.'
		}
	}
	lucas_7806('.gg-compare-run').onclick = async () => {
		try {
			const olivia_9638 = await robin_4047(lucas_7806('.gg-compare-input').value)
			const lucas_9855 = yannick_8047 => yannick_8047.trim().toLocaleLowerCase('nl')
			const eva_1821 = new Map(victor_8134.map(luna_3608 => [lucas_9855(luna_3608[0]), luna_3608]))
			const alex_7997 = new Map(olivia_9638.courses.map(jules_5708 => [lucas_9855(jules_5708[0]), jules_5708]))
			const kevin_5784 = [...new Set([...eva_1821.keys(), ...alex_7997.keys()])].sort((casper_6427, fleur_8890) =>
				casper_6427.localeCompare(fleur_8890, 'nl')
			)
			const leon_6983 = koen_2998(olivia_9638.name || 'Klasgenoot')
			let koen_9556 = 0
			let lars_3068 = 0
			let isa_1894 = 0
			const olivia_3947 = kevin_5784
				.map(jelle_1653 => {
					const roos_5864 = eva_1821.get(jelle_1653)
					const xander_8999 = alex_7997.get(jelle_1653)
					const leon_5140 = koen_2998((roos_5864 || xander_8999)[0])
					if (roos_5864 && xander_8999) {
						koen_9556 += 1
						lars_3068 += roos_5864[1]
						isa_1894 += xander_8999[1]
						const alex_9170 = roos_5864[1] - xander_8999[1]
						const jules_5928 = alex_9170 > 0.05 ? 'gg-diff-up' : alex_9170 < -0.05 ? 'gg-diff-down' : ''
						return `<tr><th scope="row">${leon_5140}</th><td>${roos_5864[1].toFixed(1)}%</td><td>${xander_8999[1].toFixed(1)}%</td><td class="${jules_5928}">${alex_9170 > 0 ? '+' : ''}${alex_9170.toFixed(1)}%</td></tr>`
					}
					return `<tr><th scope="row">${leon_5140}</th><td>${roos_5864 ? roos_5864[1].toFixed(1) + '%' : '—'}</td><td>${xander_8999 ? xander_8999[1].toFixed(1) + '%' : '—'}</td><td>—</td></tr>`
				})
				.join('')
			if (!koen_9556) {
				milo_2506.innerHTML = '<span class="gg-compare-error">Jullie hebben geen vakken met dezelfde naam. Controleer of je de juiste link hebt.</span>'
				return
			}
			const aaron_1331 = lars_3068 / koen_9556
			const quinn_5581 = isa_1894 / koen_9556
			const ward_3081 = aaron_1331 - quinn_5581
			milo_2506.innerHTML = `
        <p><strong>Gemiddeld over ${koen_9556} gedeelde vakken:</strong> jij ${aaron_1331.toFixed(1)}% · ${leon_6983} ${quinn_5581.toFixed(1)}% (${ward_3081 > 0 ? '+' : ''}${ward_3081.toFixed(1)}%)</p>
        <table class="gg-compare-table">
          <thead><tr><th>Vak</th><th>Jij</th><th>${leon_6983}</th><th>Verschil</th></tr></thead>
          <tbody>${olivia_3947}</tbody>
        </table>`
		} catch (dylan_6888) {
			milo_2506.innerHTML = `<span class="gg-compare-error">${koen_2998(dylan_6888.message || 'De code kon niet worden gelezen.')}</span>`
		}
	}
}
function wout_2288(fleur_4795, willem_6528) {
	lars_2289(fleur_4795, willem_6528)
	const ruben_3052 = document.getElementById('roos_2513')
	if (ruben_3052) {
		ruben_3052.disabled = willem_6528.length === 0
		ruben_3052.onclick = () => seppe_8619('yals', willem_6528, ruben_3052)
	}
	const yvonne_6008 = fleur_4795.querySelector('.gg-goal-course')
	const ruben_4104 = fleur_4795.querySelector('.gg-goal-target')
	const nina_1969 = fleur_4795.querySelector('.gg-goal-result')
	const mila_3437 = fleur_4795.querySelector('.gg-average-course')
	const daan_7069 = fleur_4795.querySelector('.gg-average-grade')
	const quinn_5737 = fleur_4795.querySelector('.gg-average-weight')
	const finn_8424 = fleur_4795.querySelector('.gg-average-result')
	const ben_7783 = () => {
		if (!mila_3437 || !daan_7069 || !quinn_5737 || !finn_8424) return
		const anouk_9213 = willem_6528.filter(
			emma_7807 =>
				emma_7807.course === mila_3437.value &&
				Number.isFinite(emma_7807.actualNumerator) &&
				Number.isFinite(emma_7807.actualDenominator) &&
				emma_7807.actualDenominator > 0
		)
		const willem_2079 = Number(daan_7069.value),
			ben_2564 = Number(quinn_5737.value)
		if (!anouk_9213.length) {
			finn_8424.textContent = 'Voor dit vak zijn geen scorepunten beschikbaar.'
			return
		}
		if (!Number.isFinite(willem_2079) || willem_2079 < 0 || willem_2079 > 100 || !Number.isFinite(ben_2564) || ben_2564 <= 0) {
			finn_8424.textContent = 'Vul een cijfer van 0–100% en een weging groter dan 0 in.'
			return
		}
		const ruben_6788 = anouk_9213.reduce(
			(niels_7703, jasmine_6570) => ({
				n: niels_7703.n + jasmine_6570.actualNumerator,
				d: niels_7703.d + jasmine_6570.actualDenominator
			}),
			{
				n: 0,
				d: 0
			}
		)
		const dylan_8096 = (ruben_6788.n / ruben_6788.d) * 100
		const leon_9666 = ((ruben_6788.n + (willem_2079 / 100) * ben_2564) / (ruben_6788.d + ben_2564)) * 100
		finn_8424.textContent = 'Huidig ' + dylan_8096.toFixed(1) + '% → na deze evaluatie ' + leon_9666.toFixed(1) + '% (weging ' + ben_2564 + ').'
	}
	const yvonne_8876 = () => {
		if (mila_3437 && quinn_5737 && !quinn_5737.dataset.userEdited) {
			const ines_1622 = willem_6528.filter(
				emma_2944 => emma_2944.course === mila_3437.value && Number.isFinite(emma_2944.actualDenominator) && emma_2944.actualDenominator > 0
			)
			if (ines_1622.length)
				quinn_5737.value = (ines_1622.reduce((stijn_9371, isa_9896) => stijn_9371 + isa_9896.actualDenominator, 0) / ines_1622.length).toFixed(1)
		}
		ben_7783()
	}
	mila_3437?.addEventListener('change', yvonne_8876)
	daan_7069?.addEventListener('input', ben_7783)
	quinn_5737?.addEventListener('input', () => {
		quinn_5737.dataset.userEdited = 'true'
		ben_7783()
	})
	yvonne_8876()
	const lotte_7157 = () => {
		if (!yvonne_6008 || !ruben_4104 || !nina_1969) return
		const jules_5076 = willem_6528
			.filter(stefan_2656 => stefan_2656.course === yvonne_6008.value && Number.isFinite(stefan_2656.actualPercent))
			.map(kevin_4897 => kevin_4897.actualPercent)
		const lisa_5659 = Number(ruben_4104.value)
		if (!jules_5076.length) {
			nina_1969.textContent = 'Voor dit vak zijn geen scorepunten beschikbaar.'
			return
		}
		if (!Number.isFinite(lisa_5659) || lisa_5659 < 0 || lisa_5659 > 100) {
			nina_1969.textContent = 'Kies een doel tussen 0 en 100%.'
			return
		}
		const lisa_8651 = lisa_5659 * (jules_5076.length + 1) - jules_5076.reduce((willem_9478, ruben_1732) => willem_9478 + ruben_1732, 0)
		nina_1969.textContent =
			lisa_8651 <= 0
				? `Je staat al op minstens ${lisa_5659.toFixed(0)}% gemiddeld.`
				: lisa_8651 > 100
					? `Voor ${lisa_5659.toFixed(0)}% is meer dan 100% nodig op de volgende evaluatie.`
					: `Je hebt ${lisa_8651.toFixed(1)}% nodig op de volgende evaluatie.`
	}
	yvonne_6008?.addEventListener('change', lotte_7157)
	ruben_4104?.addEventListener('input', lotte_7157)
	lotte_7157()
	const ward_9519 = fleur_4795.querySelector('.gg-points-table')
	if (!ward_9519) return
	let bas_3132 = document.getElementById('zoe_8750')
	if (!bas_3132) {
		bas_3132 = document.createElement('div')
		bas_3132.id = 'zoe_8750'
		bas_3132.hidden = true
		document.body.appendChild(bas_3132)
	}
	const nina_5230 = robin_1662 => {
		const ward_2628 = robin_1662.dataset
		bas_3132.innerHTML = `<b>${koen_2998(ward_2628.name || 'Evaluatie')}</b>
      <span>${koen_2998(ward_2628.course)}${ward_2628.period ? ' · ' + koen_2998(ward_2628.period) : ''}</span>
      <span>${koen_2998(ward_2628.score)}${ward_2628.pct ? ' · ' + koen_2998(ward_2628.pct) : ''}${ward_2628.date && ward_2628.date !== '—' ? ' · ' + koen_2998(ward_2628.date) : ''}</span>`
		bas_3132.hidden = false
		const roos_3809 = robin_1662.getBoundingClientRect()
		const ward_8823 = bas_3132.offsetWidth
		const victor_2632 = bas_3132.offsetHeight
		const roos_3786 = Math.min(Math.max(8, roos_3809.left + roos_3809.width / 2 - ward_8823 / 2), window.innerWidth - ward_8823 - 8)
		const yvonne_3070 = roos_3809.top - victor_2632 - 8 >= 8 ? roos_3809.top - victor_2632 - 8 : roos_3809.bottom + 8
		bas_3132.style.left = roos_3786 + 'px'
		bas_3132.style.top = yvonne_3070 + 'px'
	}
	const isa_4518 = () => {
		bas_3132.hidden = true
	}
	ward_9519.addEventListener('mouseover', yara_1394 => {
		const stefan_9500 = yara_1394.target.closest('.gg-pcell')
		if (stefan_9500) nina_5230(stefan_9500)
	})
	ward_9519.addEventListener('mouseout', leon_4710 => {
		if (leon_4710.target.closest('.gg-pcell')) isa_4518()
	})
	ward_9519.addEventListener('focusin', stijn_5419 => {
		const leon_4504 = stijn_5419.target.closest('.gg-pcell')
		if (leon_4504) nina_5230(leon_4504)
	})
	ward_9519.addEventListener('focusout', isa_4518)
	document.getElementById('milo_6874')?.addEventListener('scroll', isa_4518, {
		passive: true
	})
	const daan_3610 = fleur_4795.querySelector('.gg-points-tools .gg-search')
	const kevin_5544 = fleur_4795.querySelector('.gg-sort')
	const jasmine_8332 = fleur_4795.querySelector('.gg-points-count')
	if (kevin_5544 && ['date-desc', 'date-asc', 'course-asc', 'score-desc', 'score-asc'].includes(tim_2068.sortOrder)) kevin_5544.value = tim_2068.sortOrder
	const xander_4043 = () => {
		const bram_3990 = daan_3610.value.trim().toLocaleLowerCase()
		const lotte_1316 = [...ward_9519.tBodies[0].rows].filter(xander_6598 => !xander_6598.classList.contains('gg-empty-row'))
		lotte_1316.forEach(roos_6138 => {
			roos_6138.hidden = Boolean(bram_3990) && !(roos_6138.dataset.search || roos_6138.textContent.toLocaleLowerCase()).includes(bram_3990)
		})
		const emma_2938 = lotte_1316.filter(victor_8131 => !victor_8131.hidden)
		const [lisa_1655, alex_1211] = kevin_5544.value.split('-')
		emma_2938
			.sort((laura_5610, bas_7815) => {
				let luna_9752 = 0
				if (lisa_1655 === 'course') luna_9752 = laura_5610.dataset.course.localeCompare(bas_7815.dataset.course)
				if (lisa_1655 === 'date') luna_9752 = laura_5610.dataset.date.localeCompare(bas_7815.dataset.date)
				if (lisa_1655 === 'score') luna_9752 = Number(laura_5610.dataset.percent) - Number(bas_7815.dataset.percent)
				return alex_1211 === 'desc' ? -luna_9752 : luna_9752
			})
			.forEach(thomas_5763 => ward_9519.tBodies[0].appendChild(thomas_5763))
		if (jasmine_8332) {
			const olivia_8918 = ward_9860 => ward_9860.reduce((casper_3164, eli_5524) => casper_3164 + Number(eli_5524.dataset.count || 1), 0)
			jasmine_8332.textContent = `${olivia_8918(emma_2938)} van ${olivia_8918(lotte_1316)} punten`
		}
	}
	daan_3610.addEventListener('input', xander_4043)
	kevin_5544.addEventListener('change', () => {
		xander_4043()
		tim_2068.sortOrder = kevin_5544.value
		chrome.storage.local.set({
			[sam_7143]: tim_2068
		})
		const quinn_2185 = document.querySelector(`#${jelle_1885} [data-gg-setting="sortOrder"]`)
		if (quinn_2185) quinn_2185.value = kevin_5544.value
	})
	fleur_4795.querySelector('.gg-export-csv')?.addEventListener('click', () => {
		const tessa_6454 = new Set(
			[...ward_9519.tBodies[0].rows].filter(lars_5738 => !lars_5738.hidden && lars_5738.dataset.course).map(olivia_5678 => olivia_5678.dataset.course)
		)
		const mila_3753 = roos_3779 => `"${String(roos_3779 ?? '').replace(/"/g, '""')}"`
		const lisa_8980 = [
			['Periode', 'Vak', 'Evaluatie', 'Datum', 'Punten', 'Percentage'],
			...willem_6528
				.filter(mila_7487 => tessa_6454.has(mila_7487.course.toLocaleLowerCase()))
				.map(eva_5635 => [
					eva_5635.period,
					eva_5635.course,
					eva_5635.name,
					eva_5635.date,
					eva_5635.score,
					eva_5635.percent === null ? '' : eva_5635.percent.toFixed(1) + '%'
				])
		]
			.map(jules_3681 => jules_3681.map(mila_3753).join(','))
			.join('\r\n')
		const eli_9491 = URL.createObjectURL(
			new Blob(['\uFEFF', lisa_8980], {
				type: 'text/csv;charset=utf-8'
			})
		)
		const stijn_9928 = document.createElement('a')
		stijn_9928.href = eli_9491
		stijn_9928.download = 'yalsify-punten.csv'
		document.body.appendChild(stijn_9928)
		stijn_9928.click()
		stijn_9928.remove()
		window.setTimeout(() => URL.revokeObjectURL(eli_9491), 1000)
	})
	fleur_4795.querySelector('.gg-export-json')?.addEventListener('click', () => {
		const zoe_9624 = new Set(
			[...ward_9519.tBodies[0].rows].filter(luna_1868 => !luna_1868.hidden && luna_1868.dataset.course).map(isa_5098 => isa_5098.dataset.course)
		)
		const ward_4290 = new Map()
		willem_6528
			.filter(yannick_4915 => zoe_9624.has(yannick_4915.course.toLocaleLowerCase()))
			.forEach(ward_1315 => {
				if (!ward_4290.has(ward_1315.course)) ward_4290.set(ward_1315.course, [])
				ward_4290.get(ward_1315.course).push({
					period: ward_1315.period,
					name: ward_1315.name,
					date: ward_1315.date === '—' ? null : ward_1315.date,
					score: ward_1315.score,
					percent: ward_1315.percent === null ? null : Math.round(ward_1315.percent * 10) / 10
				})
			})
		const aaron_2659 = [...ward_4290.entries()]
			.sort((ben_4948, yvonne_8472) => ben_4948[0].localeCompare(yvonne_8472[0], 'nl'))
			.map(([fleur_5948, lars_7085]) => {
				let lars_2853 = 0
				let robin_5293 = 0
				lars_7085.forEach(alex_4432 => {
					const yvonne_8746 = String(alex_4432.score).match(/^([\d,.]+)\/([\d,.]+)$/)
					if (yvonne_8746) {
						lars_2853 += parseFloat(yvonne_8746[1].replace(',', '.'))
						robin_5293 += parseFloat(yvonne_8746[2].replace(',', '.'))
					}
				})
				return {
					course: fleur_5948,
					average: robin_5293 > 0 ? Math.round((lars_2853 / robin_5293) * 1000) / 10 : null,
					points: lars_7085
				}
			})
		const ines_4480 = JSON.stringify(
			{
				exportedAt: new Date().toISOString(),
				source: 'Yalsify',
				courses: aaron_2659
			},
			null,
			2
		)
		const fleur_4267 = URL.createObjectURL(
			new Blob([ines_4480], {
				type: 'application/json;charset=utf-8'
			})
		)
		const tessa_8393 = document.createElement('a')
		tessa_8393.href = fleur_4267
		tessa_8393.download = 'yalsify-punten.json'
		document.body.appendChild(tessa_8393)
		tessa_8393.click()
		tessa_8393.remove()
		window.setTimeout(() => URL.revokeObjectURL(fleur_4267), 1000)
	})
	xander_4043()
}
function finn_7293(stefan_1706) {
	return {
		format: 'yalsify-grades',
		version: 1,
		exportedAt: new Date().toISOString(),
		grades: stefan_1706.map(daan_5965 => ({
			period: daan_5965.period,
			course: daan_5965.course,
			name: daan_5965.name,
			date: daan_5965.date,
			score: daan_5965.actualScore,
			percent: daan_5965.actualPercent
		}))
	}
}
function ruben_2081(lotte_6516) {
	const lotte_4457 = finn_7293(lotte_6516)
	chrome.storage.local.set(
		{
			[victor_7744]: lotte_4457
		},
		() => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de punten niet lokaal bewaren:', chrome.runtime.lastError.message)
			}
		}
	)
}
function seppe_8619(wout_3907, lucas_8515, tessa_9057) {
	const stijn_4845 = robin_5079[wout_3907]
	const sam_1685 = robin_2534[wout_3907]
	if (!stijn_4845 || !sam_1685 || sam_1685.popup || !lucas_8515.length) return
	const kevin_1564 = new URL(stijn_4845.url)
	kevin_1564.searchParams.set('origin', location.origin)
	const eva_9138 = window.open(kevin_1564.toString(), '_blank')
	if (!eva_9138) {
		alert(stijn_4845.popupMessage)
		return
	}
	sam_1685.popup = eva_9138
	sam_1685.button = tessa_9057
	sam_1685.payload = finn_7293(lucas_8515)
	tessa_9057.disabled = true
	tessa_9057.textContent = stijn_4845.connecting
	sam_1685.timeout = window.setTimeout(() => {
		if (sam_1685.popup !== eva_9138) return
		yannick_1014(wout_3907)
		alert(stijn_4845.timeoutMessage)
	}, 30000)
}
function dylan_9801(robin_3207) {
	const lisa_5951 = Object.keys(robin_2534).find(
		casper_8231 => robin_3207.origin === robin_5079[casper_8231].origin && robin_3207.source === robin_2534[casper_8231].popup
	)
	if (!lisa_5951) return
	const olivia_3207 = robin_5079[lisa_5951]
	const aaron_3126 = robin_2534[lisa_5951]
	if (robin_3207.data?.type === 'yalsify-grades-sync-ready' && typeof robin_3207.data.nonce === 'string') {
		aaron_3126.nonce = robin_3207.data.nonce
		aaron_3126.popup.postMessage(
			{
				type: 'yalsify-grades-sync-data',
				nonce: aaron_3126.nonce,
				payload: aaron_3126.payload
			},
			olivia_3207.origin
		)
		if (aaron_3126.button) aaron_3126.button.textContent = olivia_3207.sent
		return
	}
	if (robin_3207.data?.type === 'yalsify-grades-sync-received' && robin_3207.data.nonce === aaron_3126.nonce) {
		const laura_9221 = aaron_3126.button
		if (laura_9221) {
			laura_9221.disabled = false
			laura_9221.textContent = 'Gesynchroniseerd'
			window.setTimeout(() => {
				if (!aaron_3126.popup && aaron_3126.button === laura_9221 && laura_9221.textContent === 'Gesynchroniseerd') {
					laura_9221.textContent = olivia_3207.label
				}
			}, 3000)
		}
		yannick_1014(lisa_5951, false)
	}
}
function yannick_1014(rick_8424, nina_4280 = true) {
	const robin_9481 = robin_5079[rick_8424]
	const isa_2744 = robin_2534[rick_8424]
	if (!robin_9481 || !isa_2744) return
	if (isa_2744.timeout) window.clearTimeout(isa_2744.timeout)
	isa_2744.timeout = null
	if (nina_4280 && isa_2744.button) {
		isa_2744.button.disabled = false
		isa_2744.button.textContent = robin_9481.label
	}
	isa_2744.popup = null
	isa_2744.payload = null
	isa_2744.nonce = null
	if (nina_4280) isa_2744.button = null
}
function ward_8515(willem_5813, anouk_8719) {
	if (jasmine_5257 === '100') return anouk_8719
	if (jasmine_5257 === '0') return 0
	return willem_5813
}
function eva_9063(eva_1365) {
	const ines_8737 = eva_1365.match(/^([\d,.]+)\/([\d,.]+)$/)
	if (!ines_8737 || jasmine_5257 === 'actual') return eva_1365 || '—'
	const sam_8151 = parseFloat(ines_8737[1].replace(',', '.'))
	const laura_4513 = parseFloat(ines_8737[2].replace(',', '.'))
	return `${ward_8515(sam_8151, laura_4513)}/${laura_4513}`
}
function nina_2532(yara_2938, maarten_6285) {
	const quinn_9010 = Number(yara_2938)
	return Number.isFinite(quinn_9010) && quinn_9010 >= 1 && quinn_9010 <= 100 ? Math.round(quinn_9010 * 10) / 10 : maarten_6285
}
function rick_7164() {
	const roos_9569 = nina_2532(tim_2068.passMark, 50)
	const zoe_1492 = Math.max(roos_9569, nina_2532(tim_2068.goodMark, 70))
	return {
		pass: roos_9569,
		good: zoe_1492
	}
}
function anouk_8236(pieter_3434) {
	const sara_7064 = rick_7164()
	return pieter_3434 >= sara_7064.good ? 'ok' : pieter_3434 >= sara_7064.pass ? 'mid' : 'low'
}
function kevin_3990(ruben_6134) {
	const ward_4429 = rick_7164()
	return ruben_6134 >= ward_4429.good ? '#16a34a' : ruben_6134 >= ward_4429.pass ? '#d97706' : '#dc2626'
}
function max_9799(ines_9497, casper_3826, mila_2026, victor_2458) {
	const lars_9665 = rick_7164()
	if (!casper_3826)
		return {
			text: 'Nog geen punten. Zodra er punten zijn, zie je hier hoe je ervoor staat.',
			happy: false
		}
	const hans_8447 = victor_2458 > 0 && mila_2026 ? ` Let wel op ${mila_2026}.` : ''
	if (ines_9497 >= Math.max(lars_9665.good + 10, 85))
		return {
			text: 'Dit loopt heel goed. Hou het zo vol.' + hans_8447,
			happy: true
		}
	if (ines_9497 >= lars_9665.good)
		return {
			text: 'Mooi gemiddelde, je zit boven de grens voor goed.' + hans_8447,
			happy: true
		}
	if (ines_9497 >= lars_9665.pass)
		return {
			text: 'Je bent voldoende. Met nog een paar goede toetsen zit je bij goed.' + hans_8447,
			happy: false
		}
	if (ines_9497 >= lars_9665.pass - 5)
		return {
			text: `Net onder de grens, maar dat haal je nog.${mila_2026 ? ` Begin bij ${mila_2026}.` : ''}`,
			happy: false
		}
	return {
		text: `Dit is lastig. Pak eerst je zwakste vak aan${mila_2026 ? `: ${mila_2026}` : ''}.`,
		happy: false
	}
}
function zoe_8993(mila_7572) {
	return {
		main: `Gemiddeld ${mila_7572.toFixed(1)}%`,
		sub: 'Berekening op basis van de beschikbare resultaten.'
	}
}
const emma_4634 = [
	{
		featured: true,
		name: 'Samurai Ad Blocker',
		logo: 'images/ad-samurai-ad-blocker.png',
		text: 'Snelle adblocker: blokkeert advertenties, trackers, pop-ups en YouTube-advertenties. Met eigen filters, een elementkiezer en veel opties.',
		features: [
			'Blokkeert advertenties, trackers, pop-ups en YouTube-advertenties',
			'Ongeveer 25.000 netwerkregels via declarativeNetRequest van Chrome',
			'Filterlijsten (EasyList, uBlock, EasyPrivacy, badware en meer), automatisch bijgewerkt',
			'Verbergt lege advertentievakken',
			'Slaat YouTube-advertenties over',
			'Verwijdert trackingparameters uit links',
			'Elementkiezer om elementen van een pagina te verbergen',
			'Een site toestaan, 15 minuten pauzeren of aan/uit met Alt+Shift+S',
			"Eigen filters en lijst-URL's, instellingen exporteren en importeren",
			'Interface in het Nederlands, Engels, Duits, Frans en Spaans',
			'Geen account, geen analyse of dataverzameling; instellingen blijven in je browser',
			'Open source'
		],
		maker: 'victorini extensions',
		url: 'https://chromewebstore.google.com/detail/dafdmaejjdlepjfkfdlpjfafjihhmaid'
	},
	{
		name: 'Smartschool Mod',
		logo: 'images/ad-smartschool-mod.png',
		text: 'Pas je Smartschool aan: verander je profielfoto, naam, thema en meer.',
		features: [
			'Je profielfoto veranderen',
			'Je naam veranderen',
			'De favicon (het icoontje in je tabblad) aanpassen',
			'Smartschool een andere naam geven',
			'De kleuren van de topbalk aanpassen',
			'En nog meer aanpassingen'
		],
		maker: '',
		url: 'https://chromewebstore.google.com/detail/ljckdkmlkanjmldpecjahangpfnpaldh'
	},
	{
		name: 'Smartschool PuntKlik',
		logo: 'images/ad-smartschool-puntklik.png',
		text: 'Tik je punt tevoorschijn, verzamel coins en kies je klikfiguur.',
		features: [
			'Je punten blijven verborgen tot je erop tikt',
			'Een animatie toont je punt',
			'Verdien coins met goede punten',
			'Kies je eigen klikfiguur',
			'Een klein minigame voor in Smartschool'
		],
		maker: 'victorini extensions',
		url: 'https://chromewebstore.google.com/detail/gidgeobfhgfbofcidaaolchabbibcbbj'
	}
]
const jasmine_7414 =
	'class="gg-tab-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const jelle_3693 = {
	Overzicht: `<svg ${jasmine_7414}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
	Trends: `<svg ${jasmine_7414}><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>`,
	Periodes: `<svg ${jasmine_7414}><rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/></svg>`,
	Weken: `<svg ${jasmine_7414}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>`,
	Kalender: `<svg ${jasmine_7414}><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><circle cx="8.5" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>`,
	'Wat als': `<svg ${jasmine_7414}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/></svg>`,
	Rapport: `<svg ${jasmine_7414}><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="17" x2="9" y2="13"/><line x1="12" y1="17" x2="12" y2="11"/><line x1="15" y1="17" x2="15" y2="14"/></svg>`,
	Vergelijken: `<svg ${jasmine_7414}><line x1="6" y1="20" x2="6" y2="11"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="14"/></svg>`
}
function milo_8720(anouk_7582, eva_1360 = 'Overzicht') {
	const nina_1651 = Object.keys(anouk_7582)
	if (!nina_1651.length) {
		const eva_5536 = document.getElementById('milo_6874')
		if (eva_5536) eva_5536.innerHTML = `<div class="gg-loading">Geen resultaten gevonden.</div>`
		return
	}
	const olivia_4635 = document.getElementById('eli_3866')
	if (olivia_4635) {
		olivia_4635.innerHTML = ''
		const mila_7613 = ['Overzicht', 'Trends', 'Periodes', 'Weken', 'Kalender', 'Wat als', 'Vergelijken', 'Rapport']
		const anouk_1863 = nina_1651.includes(eva_1360) ? 'Overzicht' : eva_1360
		mila_7613.forEach(zoe_1423 => {
			const fleur_5726 = document.createElement('button')
			const lucas_4565 = zoe_1423 === anouk_1863
			fleur_5726.className = 'gg-tab' + (lucas_4565 ? ' gg-active' : '')
			fleur_5726.innerHTML = `${jelle_3693[zoe_1423] || ''}<span>${zoe_1423}</span>`
			fleur_5726.setAttribute('role', 'tab')
			fleur_5726.setAttribute('aria-selected', lucas_4565 ? 'true' : 'false')
			fleur_5726.addEventListener('click', () => {
				const quinn_9567 = document.querySelector(`#${jelle_1885} .gg-title`)
				if (quinn_9567) quinn_9567.textContent = 'Puntenoverzicht'
				olivia_4635.querySelectorAll('.gg-tab').forEach(thomas_3323 => {
					thomas_3323.classList.remove('gg-active')
					thomas_3323.setAttribute('aria-selected', 'false')
				})
				fleur_5726.classList.add('gg-active')
				fleur_5726.setAttribute('aria-selected', 'true')
				wout_7545(zoe_1423, anouk_7582)
			})
			olivia_4635.appendChild(fleur_5726)
		})
	}
	if (nina_1651.includes(eva_1360)) mila_9019 = eva_1360
	wout_7545(nina_6413(eva_1360) ? eva_1360 : 'Overzicht', anouk_7582)
}
function nina_6413(rick_1073) {
	return ['Overzicht', 'Trends', 'Periodes', 'Weken', 'Kalender', 'Wat als', 'Vergelijken', 'Rapport'].includes(rick_1073)
}
function emma_2590(jasmine_3458) {
	const ines_7465 = document.getElementById('milo_6874')
	if (!ines_7465) return
	const laura_2044 = Object.keys(jasmine_3458)
	const niels_4387 = [...new Set(laura_2044.flatMap(anouk_8457 => Object.keys(jasmine_3458[anouk_8457])))].sort()
	let lars_1714 = 0,
		finn_6666 = 0
	const zara_2786 = {},
		jasmine_8640 = {}
	laura_2044.forEach(yvonne_4812 => {
		jasmine_8640[yvonne_4812] = {
			n: 0,
			d: 0
		}
	})
	for (const mila_6153 of niels_4387) {
		zara_2786[mila_6153] = {
			n: 0,
			d: 0
		}
		for (const wout_3979 of laura_2044) {
			for (const fleur_3981 of jasmine_3458[wout_3979][mila_6153] || []) {
				const eva_3825 = fleur_3981.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
				if (!eva_3825) continue
				const fleur_3725 = parseFloat(eva_3825[1].replace(',', '.')),
					bram_2067 = parseFloat(eva_3825[2].replace(',', '.'))
				const anouk_4453 = ward_8515(fleur_3725, bram_2067)
				zara_2786[mila_6153].n += anouk_4453
				zara_2786[mila_6153].d += bram_2067
				jasmine_8640[wout_3979].n += anouk_4453
				jasmine_8640[wout_3979].d += bram_2067
				lars_1714 += anouk_4453
				finn_6666 += bram_2067
			}
		}
	}
	const {summaryHTML: zara_3890, avgPct: wout_5511} = jelle_8547(zara_2786, lars_1714, finn_6666, 'gg-ov-bar')
	const katie_4908 = {}
	for (const aaron_1919 of laura_2044) {
		for (const [alex_5235, daan_9079] of Object.entries(jasmine_3458[aaron_1919])) {
			;(katie_4908[alex_5235] = katie_4908[alex_5235] || []).push(...daan_9079)
		}
	}
	const quinn_4571 = `
    <div class="gg-tools">
      <input class="gg-search gg-overview-search" type="search" placeholder="Zoek een vak…" aria-label="Zoek een vak">
    </div>
    <div class="gg-cards">${lars_2263(katie_4908).cards}</div>`
	const pieter_2166 = jelle_8360(jasmine_3458)
	ruben_2081(pieter_2166)
	ines_7465.innerHTML = zara_3890 + quinn_4571 + sofia_4055(pieter_2166, 'Alle punten')
	wout_2288(ines_7465, pieter_2166)
	ben_2474(ines_7465, pieter_2166)
	requestAnimationFrame(() => {
		const niels_9198 = document.getElementById('casper_7133')
		if (niels_9198) niels_9198.style.width = Math.min(wout_5511, 100) + '%'
		ines_7465.querySelectorAll('.gg-card-bar').forEach(bas_9137 => {
			bas_9137.style.width = (bas_9137.dataset.w || 0) + '%'
		})
	})
	ines_7465.querySelector('.gg-overview-search')?.addEventListener('input', finn_5442 => {
		const yvonne_7012 = finn_5442.target.value.trim().toLowerCase()
		ines_7465.querySelectorAll('.gg-card').forEach(yara_1987 => {
			yara_1987.hidden = Boolean(yvonne_7012) && !(yara_1987.dataset.name || '').includes(yvonne_7012)
		})
	})
}
async function ben_2474(alex_6838, yannick_3682) {
	try {
		const dylan_9739 = [...alex_6838.querySelectorAll('.gg-card-vs:not([data-source])')]
		if (!dylan_9739.length) return
		const bas_3672 = await new Promise(lars_6945 =>
			chrome.storage.local.get(
				{
					[roos_7042]: ''
				},
				lars_6945
			)
		)
		let yannick_8557 = bas_3672[roos_7042]
		if (!yannick_8557) {
			const alex_5514 = (await noah_3079('class_group_list')) || []
			yannick_8557 = alex_5514[0]?.id
		}
		if (!yannick_8557) return
		const maya_5185 = await noah_3079('class_group_get', {
			p_group: yannick_8557
		})
		if (!maya_5185 || !Array.isArray(maya_5185.members) || maya_5185.members.length < 2) return
		const sam_3538 = rick_7147 => String(rick_7147).trim().toLocaleLowerCase('nl')
		const dylan_9286 = new Map(seppe_1777(yannick_3682).map(lars_3212 => [sam_3538(lars_3212[0]), lars_3212[1]]))
		const quinn_1269 = new Map()
		maya_5185.members.forEach(aaron_2469 => {
			;(Array.isArray(aaron_2469.courses) ? aaron_2469.courses : []).forEach(max_3050 => {
				if (!Array.isArray(max_3050) || typeof max_3050[0] !== 'string' || !Number.isFinite(max_3050[1])) return
				const zara_8191 = sam_3538(max_3050[0])
				const nina_5841 = aaron_2469.me && dylan_9286.has(zara_8191) ? dylan_9286.get(zara_8191) : max_3050[1]
				if (!quinn_1269.has(zara_8191)) quinn_1269.set(zara_8191, [])
				quinn_1269.get(zara_8191).push(nina_5841)
			})
		})
		dylan_9739.forEach(finn_2377 => {
			const lucas_7674 = sam_3538(finn_2377.dataset.course || '')
			const kevin_1227 = quinn_1269.get(lucas_7674)
			if (!kevin_1227 || kevin_1227.length < 2 || !dylan_9286.has(lucas_7674)) return
			const yvonne_6721 = kevin_1227.reduce((daan_7954, tim_7120) => daan_7954 + tim_7120, 0) / kevin_1227.length
			const eli_4411 = dylan_9286.get(lucas_7674) - yvonne_6721
			const stijn_7049 = zoe_6105 => Math.abs(zoe_6105).toFixed(1).replace('.', ',')
			let isa_3666 = 'same'
			let emma_9948 = '≈ gelijk aan klas'
			if (eli_4411 > 0.5) {
				isa_3666 = 'up'
				emma_9948 = `▲ ${stijn_7049(eli_4411)}% boven klas`
			} else if (eli_4411 < -0.5) {
				isa_3666 = 'down'
				emma_9948 = `▼ ${stijn_7049(eli_4411)}% onder klas`
			}
			finn_2377.className = `gg-card-vs ${isa_3666}`
			finn_2377.textContent = emma_9948
			finn_2377.title = `Klasgemiddelde ${stijn_7049(yvonne_6721)}% (${kevin_1227.length} personen in "${maya_5185.name}")`
			finn_2377.hidden = false
		})
	} catch (finn_5197) {}
}
function maya_3906(sara_3725, eli_9952) {
	let eva_4865 = 0
	let willem_9293 = 0
	let jules_5948 = 0
	let victor_5235 = 0
	eli_9952.forEach(ben_3135 => {
		const vera_7829 = ben_3135.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
		if (!vera_7829 || !ben_3135.classAvg || !(ben_3135.classAvg.d > 0)) return
		const ward_5128 = parseFloat(vera_7829[2].replace(',', '.'))
		eva_4865 += parseFloat(vera_7829[1].replace(',', '.'))
		willem_9293 += (ben_3135.classAvg.n / ben_3135.classAvg.d) * ward_5128
		jules_5948 += ward_5128
		victor_5235 += 1
	})
	if (!victor_5235 || jules_5948 <= 0) return `<span class="gg-card-vs" data-course="${koen_2998(sara_3725)}" hidden></span>`
	const dylan_4998 = ((eva_4865 - willem_9293) / jules_5948) * 100
	const vera_4488 = willem_1203 => Math.abs(willem_1203).toFixed(1).replace('.', ',')
	const lisa_1907 = dylan_4998 > 0.5 ? 'up' : dylan_4998 < -0.5 ? 'down' : 'same'
	const koen_3443 =
		dylan_4998 > 0.5 ? `▲ ${vera_4488(dylan_4998)}% boven klas` : dylan_4998 < -0.5 ? `▼ ${vera_4488(dylan_4998)}% onder klas` : '≈ gelijk aan klas'
	const tim_7011 = `Klasgemiddelde van Smartschool: ${vera_4488((willem_9293 / jules_5948) * 100)}% (op ${victor_5235} ${victor_5235 === 1 ? 'toets' : 'toetsen'})`
	return `<span class="gg-card-vs ${lisa_1907}" data-course="${koen_2998(sara_3725)}" data-source="smartschool" title="${koen_2998(tim_7011)}">${koen_3443}</span>`
}
function lars_2263(lotte_5086) {
	let casper_6503 = 0,
		lisa_1435 = 0
	const victor_1681 = Object.entries(lotte_5086)
		.map(([sam_2221, jasmine_1984]) => {
			let lucas_5257 = 0,
				vera_7378 = 0
			jasmine_1984.forEach(noah_1074 => {
				const fleur_7277 = noah_1074.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
				if (fleur_7277) {
					const mila_4398 = parseFloat(fleur_7277[1].replace(',', '.')),
						luna_2620 = parseFloat(fleur_7277[2].replace(',', '.'))
					lucas_5257 += ward_8515(mila_4398, luna_2620)
					vera_7378 += luna_2620
				}
			})
			if (vera_7378 > 0) {
				casper_6503 += lucas_5257
				lisa_1435 += vera_7378
			}
			const laura_4674 = vera_7378 > 0 ? (lucas_5257 / vera_7378) * 100 : null
			const casper_8011 = laura_4674 === null ? '#a0a8b0' : kevin_3990(laura_4674)
			const anouk_6458 = jasmine_1984
				.map(daan_5382 => {
					const amber_8132 = daan_5382.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
					const nina_4871 = amber_8132 ? parseFloat(amber_8132[1].replace(',', '.')) : null
					const ines_2199 = amber_8132 ? parseFloat(amber_8132[2].replace(',', '.')) : null
					const nina_2363 = amber_8132 ? (ward_8515(nina_4871, ines_2199) / ines_2199) * 100 : null
					return `<span class="gg-chip" title="${koen_2998(daan_5382.name || 'Evaluatie')}">
        ${koen_2998(eva_9063(daan_5382.desc))}
        <span class="gg-tip">${koen_2998(daan_5382.name || 'Evaluatie')}</span>
      </span>`
				})
				.join('')
			const yannick_5789 = jasmine_1984.filter(robin_7467 => /^([\d,.]+)\/([\d,.]+)$/.test(robin_7467.desc)).length
			return `
      <div class="gg-card" data-name="${koen_2998(sam_2221.toLocaleLowerCase())}">
        <div class="gg-card-head">
          <div class="gg-card-main">
            <span class="gg-card-name" title="${koen_2998(sam_2221)}">${koen_2998(sam_2221)}</span>
            <span class="gg-card-count">${yannick_5789} ${yannick_5789 === 1 ? 'evaluatie' : 'evaluaties'}</span>
            ${maya_3906(sam_2221, jasmine_1984)}
          </div>
          <span class="gg-card-pct">${laura_4674 !== null ? sofia_3073(lucas_5257, vera_7378) : '—'}</span>
        </div>
        <div class="gg-card-bar-wrap">
          <div class="gg-card-bar" data-w="${laura_4674 !== null ? Math.min(laura_4674, 100).toFixed(1) : 0}" style="width:0%"></div>
        </div>
        <div class="gg-card-chips">${anouk_6458}</div>
      </div>`
		})
		.join('')
	return {
		cards: victor_1681,
		tN: casper_6503,
		tD: lisa_1435
	}
}
function jelle_8547(casper_4791, alex_9656, dylan_2428, stijn_6855) {
	const ines_6647 = dylan_2428 > 0 ? (alex_9656 / dylan_2428) * 100 : 0
	const ruben_5464 = Object.keys(casper_4791)
		.filter(stefan_4244 => casper_4791[stefan_4244].d > 0)
		.map(ines_1376 => ({
			name: ines_1376,
			pct: (casper_4791[ines_1376].n / casper_4791[ines_1376].d) * 100
		}))
		.sort((casper_2147, lucas_5121) => lucas_5121.pct - casper_2147.pct)
	const bas_8450 = ruben_5464[0]
	const quinn_6502 = ruben_5464[ruben_5464.length - 1]
	const luna_3792 = rick_7164()
	const zoe_7300 = ruben_5464.filter(zoe_5834 => zoe_5834.pct < luna_3792.pass).length
	const tim_6350 = ruben_5464.filter(sara_7545 => sara_7545.pct >= luna_3792.pass).length
	const laura_3768 = zoe_8993(ines_6647)
	const zara_1701 = max_9799(ines_6647, dylan_2428 > 0, quinn_6502?.name, zoe_7300)
	if (finn_6551()) zara_1701.text = 'Gelukkige verjaardag! 🎉 ' + zara_1701.text
	const alex_4735 = anouk_8236(ines_6647)
	const sara_5342 = kevin_3990(ines_6647)
	const sara_8992 = `
    <div class="gg-summary">
      <div class="gg-summary-top">
        <div class="gg-rossi${zara_1701.happy ? ' happy' : ''}" title="Rossi" aria-hidden="true">${fleur_6498()}</div>
        <div class="gg-motiv">
          <div class="gg-motiv-main">${laura_3768.main}</div>
          <div class="gg-motiv-sub">${zara_1701.text}</div>
        </div>
        <div class="gg-avg-pill ${alex_4735}">
          <span>Gemiddelde</span>
          <strong>${dylan_2428 > 0 ? sofia_3073(alex_9656, dylan_2428) : '—'}</strong>
        </div>
      </div>
      <div class="gg-stats">
        <div class="gg-stat">
          <div class="gg-stat-lbl">Totaal</div>
          <div class="gg-stat-val">${dylan_2428 > 0 ? `${(Math.round(alex_9656 * 10) / 10).toFixed(1)} / ${(Math.round(dylan_2428 * 10) / 10).toFixed(1)}` : '—'}</div>
          <div class="gg-stat-sub">punten</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Beste vak</div>
          <div class="gg-stat-val ok" title="${bas_8450?.name ?? ''}">${bas_8450?.name ?? '—'}</div>
          <div class="gg-stat-sub">${bas_8450 ? bas_8450.pct.toFixed(1) + '%' : ''}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Zwakste vak</div>
          <div class="gg-stat-val low" title="${quinn_6502?.name ?? ''}">${quinn_6502?.name ?? '—'}</div>
          <div class="gg-stat-sub">${quinn_6502 ? quinn_6502.pct.toFixed(1) + '%' : ''}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Vakken</div>
          <div class="gg-stat-val">${Object.keys(casper_4791).length}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Voldoendes</div>
          <div class="gg-stat-val ok">${tim_6350}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Risico</div>
          <div class="gg-stat-val ${zoe_7300 > 0 ? 'low' : 'ok'}">${zoe_7300}</div>
          <div class="gg-stat-sub">&lt; ${luna_3792.pass}%</div>
        </div>
      </div>
      <div class="gg-bar-row">
        <span class="gg-bar-pill ${alex_4735}">${dylan_2428 > 0 ? sofia_3073(alex_9656, dylan_2428) : '—'} gemiddeld</span>
        <div class="gg-bar-wrap">
          <div class="gg-bar-fill" id="pieter_2155"${stijn_6855}" style="width:0%;background:${sara_5342}"></div>
        </div>
      </div>
    </div>`
	return {
		summaryHTML: sara_8992,
		avgPct: ines_6647
	}
}
function alex_5984(max_1130, finn_4747) {
	const sam_8470 = document.getElementById('milo_6874')
	if (!sam_8470 || !max_1130) return
	const {cards: rick_1640} = lars_2263(max_1130)
	const zoe_1087 = {}
	let rick_9235 = 0,
		lars_5906 = 0
	for (const [eva_6652, rick_4865] of Object.entries(max_1130)) {
		zoe_1087[eva_6652] = {
			n: 0,
			d: 0
		}
		for (const willem_7830 of rick_4865 || []) {
			const wout_1127 = willem_7830.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
			if (!wout_1127) continue
			const olivia_2486 = parseFloat(wout_1127[2].replace(',', '.'))
			const nina_5221 = ward_8515(parseFloat(wout_1127[1].replace(',', '.')), olivia_2486)
			zoe_1087[eva_6652].n += nina_5221
			zoe_1087[eva_6652].d += olivia_2486
			rick_9235 += nina_5221
			lars_5906 += olivia_2486
		}
	}
	const {summaryHTML: ward_2738} = jelle_8547(zoe_1087, rick_9235, lars_5906, 'gg-per-bar')
	sam_8470.innerHTML = `
    ${ward_2738}
    <div class="gg-tools">
      <input class="gg-search" type="search" placeholder="Zoek een vak…" aria-label="Zoek een vak">
    </div>
    <div class="gg-cards">${rick_1640}</div>
    ${sofia_4055(
			jelle_8360(
				{
					[finn_4747 || 'Periode']: max_1130
				},
				finn_4747 || 'Periode'
			),
			'Punten van deze periode'
		)}
  `
	wout_2288(
		sam_8470,
		jelle_8360({
			[finn_4747 || 'Periode']: max_1130
		})
	)
	requestAnimationFrame(() => {
		sam_8470.querySelectorAll('.gg-card-bar').forEach(laura_2310 => {
			laura_2310.style.width = (laura_2310.dataset.w || 0) + '%'
		})
		const stefan_8936 = document.getElementById('mila_8033')
		if (stefan_8936) stefan_8936.style.width = Math.min(lars_5906 > 0 ? (rick_9235 / lars_5906) * 100 : 0, 100) + '%'
	})
	sam_8470.querySelector('.gg-search')?.addEventListener('input', zara_9890 => {
		const hans_8971 = zara_9890.target.value.trim().toLowerCase()
		sam_8470.querySelectorAll('.gg-card').forEach(vera_8452 => {
			vera_8452.hidden = Boolean(hans_8971) && !(vera_8452.dataset.name || '').includes(hans_8971)
		})
	})
}
function dylan_1209() {
	chrome.storage.local.get(
		{
			[milo_5220]: true
		},
		jules_1140 => {
			if (jules_1140[milo_5220] === false) return
			aaron_6797 = true
			ben_7076()
		}
	)
}
function ben_7076() {
	aaron_9637()
	lucas_8922()
	jelle_5749()
	document.addEventListener('gg-yalsify-open-help', () => {
		stefan_7814()
		document.getElementById(jelle_1885)?.querySelector('#gg-help-trigger')?.click()
	})
	window.addEventListener('message', dylan_9801)
	chrome.storage.local.get(
		{
			[milo_4606]: 'actual',
			[sam_7143]: null
		},
		zara_6995 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de scorepreview-instelling niet laden:', chrome.runtime.lastError.message)
			} else if (['actual', '100', '0'].includes(zara_6995[milo_4606])) {
				jasmine_5257 = zara_6995[milo_4606]
			}
			const victor_1944 = zara_6995[sam_7143]
			if (victor_1944 && typeof victor_1944 === 'object') {
				const niels_9649 = victor_1944.gradeColors && typeof victor_1944.gradeColors === 'object' ? victor_1944.gradeColors : {}
				tim_2068 = {
					showStats: victor_1944.showStats !== false,
					showCourses: victor_1944.showCourses !== false,
					showPoints: victor_1944.showPoints !== false,
					showScoreChips: victor_1944.showScoreChips !== false,
					showProgress: victor_1944.showProgress !== false,
					neutralGrades: victor_1944.neutralGrades === true,
					gradeColors: Object.fromEntries(
						Object.entries(alex_6203).map(([thomas_9734, bram_2281]) => [
							thomas_9734,
							typeof niels_9649[thomas_9734] === 'string' && /^#[\da-f]{6}$/i.test(niels_9649[thomas_9734]) ? niels_9649[thomas_9734] : bram_2281
						])
					),
					passMark: nina_2532(victor_1944.passMark, 50),
					goodMark: nina_2532(victor_1944.goodMark, 70),
					density: ['comfortable', 'compact'].includes(victor_1944.density) ? victor_1944.density : 'comfortable',
					accent: ['blue', 'green', 'plum', 'rose', 'teal', 'amber', 'slate', 'orange'].includes(victor_1944.accent) ? victor_1944.accent : 'blue',
					sortOrder: ['date-desc', 'date-asc', 'course-asc', 'score-desc', 'score-asc'].includes(victor_1944.sortOrder)
						? victor_1944.sortOrder
						: 'date-desc'
				}
			}
			noah_4638()
			noah_8833()
			nina_9941()
		}
	)
}
function aaron_9637() {
	const eli_9349 = document.body
	if (!eli_9349 || eli_9349.classList.contains('gg-smpp')) return
	const lucas_3117 = getComputedStyle(document.documentElement)
	const robin_9713 = ['--color-accent', '--color-base00', '--color-base01'].every(bas_3941 => lucas_3117.getPropertyValue(bas_3941).trim())
	if (robin_9713 || eli_9349.classList.contains('smpp')) eli_9349.classList.add('gg-smpp')
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dylan_1209)
else dylan_1209()
