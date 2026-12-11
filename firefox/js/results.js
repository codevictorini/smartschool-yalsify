'use strict'

const xander_4799 = 'gg-style'
const isa_2491 = 'gg-modal'
const leon_6890 = 'gg-sidebar-btn'
const sam_6739 = '.sidebar-results>:first-child'
const bram_8573 = 'yalsifyScorePreview'
const zoe_8860 = 'yalsifyGridSettings'
const stefan_8709 = 'yalsifyGrades'
const willem_1862 = 'yalsify_extension_enabled'
const stijn_3837 = 'https://yals.netlify.app'
const leon_7247 = `${stijn_3837}/sync.html`
const maarten_6629 = Object.freeze({
	goodBg: '#e8f4ed',
	goodText: '#1c7045',
	midBg: '#fff0e7',
	midText: '#a74413',
	lowBg: '#fbeaec',
	lowText: '#a52d38'
})
let nina_7562 = 'actual'
let luna_8108 = {
	showStats: true,
	showCourses: true,
	showPoints: true,
	showScoreChips: true,
	showProgress: true,
	neutralGrades: false,
	gradeColors: {
		...maarten_6629
	},
	passMark: 50,
	goodMark: 70,
	density: 'comfortable',
	accent: 'blue',
	sortOrder: 'date-desc'
}
let bas_6331 = null
const eva_7798 = {
	yals: {
		origin: stijn_3837,
		url: leon_7247,
		label: 'Sync with YALS',
		connecting: 'Verbinden met YALS...',
		sent: 'Punten verzonden...',
		timeoutMessage: 'Geen verbinding met YALS. Controleer of YALS geladen is en probeer opnieuw.',
		popupMessage: 'YALS kon niet worden geopend. Sta pop-ups toe voor Smartschool en probeer opnieuw.'
	}
}
const xander_4476 = {
	yals: {
		popup: null,
		payload: null,
		nonce: null,
		button: null,
		timeout: null
	}
}
let amber_7107 = false
let tessa_1111 = null
let jasmine_7263 = null
let sam_4980 = null
window.addEventListener('resize', () => sam_4980?.())
function daan_1622() {
	return (
		document.querySelector(sam_6739) ||
		document.querySelector('.sidebar-results [class*="itemsWrapper"]') ||
		document.querySelector('.sidebar-results ul, .sidebar-results ol') ||
		document.querySelector('.sidebar-results')
	)
}
let stijn_5827 = false
function aaron_6897() {
	stijn_5827 = false
	if (!amber_7107) return
	const anouk_9800 = daan_1622()
	if (!anouk_9800) return
	const dylan_1748 = document.getElementById(leon_6890)
	if (!dylan_1748 || !anouk_9800.closest('.sidebar-results')?.contains(dylan_1748)) {
		dylan_1748?.closest('li,[class*="optionWrapper"]')?.remove()
		document.getElementById(leon_6890)?.remove()
		ines_7479()
	}
}
function ben_4066() {
	if (stijn_5827) return
	stijn_5827 = true
	setTimeout(aaron_6897, 50)
}
const zara_9172 = new MutationObserver(() => {
	if (document.querySelector('.sidebar-results')) ben_4066()
})
zara_9172.observe(document.documentElement, {
	childList: true,
	subtree: true
})
document.addEventListener(
	'click',
	lotte_2003 => {
		if (!amber_7107) return
		const eva_5061 = lotte_2003.target instanceof Element ? lotte_2003.target.closest(`#${leon_6890}`) : null
		if (!eva_5061) return
		lotte_2003.preventDefault()
		lotte_2003.stopPropagation()
		lotte_2003.stopImmediatePropagation()
		tessa_8791()
	},
	true
)
function victor_7756(leon_2161) {
	const kevin_5216 = leon_2161.querySelector('[class*="itemsWrapper"]') || leon_2161.querySelector('ul') || leon_2161.querySelector('ol') || leon_2161
	const ward_4386 =
		kevin_5216.querySelector('[class*="optionWrapper"]:not(:has(button[aria-current]))') ||
		kevin_5216.querySelector('li[class]:not(:has(button[aria-current]))') ||
		kevin_5216.querySelector('li:not(:has(button[aria-current]))') ||
		kevin_5216.querySelector('[class*="optionWrapper"]') ||
		kevin_5216.querySelector('li[class]') ||
		kevin_5216.querySelector('li') ||
		kevin_5216.querySelector('[role="listitem"]')
	if (!ward_4386) return false
	const hans_5704 = ward_4386.cloneNode(true)
	const yvonne_2402 = hans_5704.querySelector('button')
	if (!yvonne_2402) return false
	hans_5704.removeAttribute('id')
	hans_5704.querySelectorAll('[id]').forEach(daan_6050 => daan_6050.removeAttribute('id'))
	hans_5704.setAttribute('data-selected', 'false')
	yvonne_2402.id = leon_6890
	yvonne_2402.type = 'button'
	yvonne_2402.removeAttribute('aria-current')
	yvonne_2402.setAttribute('aria-label', 'Yalsify')
	yvonne_2402.setAttribute('title', 'Yalsify')
	yvonne_2402.setAttribute('data-selected', 'false')
	const milo_5106 = yvonne_2402.querySelector('[data-type="icon"]')
	if (milo_5106) {
		milo_5106.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="display:block">
      <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
      <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
      <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
      <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
    </svg>`
	}
	const kevin_1896 =
		yvonne_2402.querySelector('[data-type="label"]') ||
		yvonne_2402.querySelector('[class*="label"]') ||
		[...yvonne_2402.querySelectorAll('*')].find(
			olivia_7057 =>
				!olivia_7057.querySelector('*') && olivia_7057.textContent.trim() && !olivia_7057.closest('[data-type="icon"]') && !olivia_7057.closest('svg')
		)
	if (kevin_1896) kevin_1896.textContent = 'Yalsify'
	yvonne_2402.addEventListener(
		'click',
		xander_9054 => {
			xander_9054.preventDefault()
			xander_9054.stopPropagation()
			xander_9054.stopImmediatePropagation()
			tessa_8791()
		},
		true
	)
	kevin_5216.appendChild(hans_5704)
	if (kevin_1896) {
		const eli_2797 = [...kevin_5216.querySelectorAll('[class*="label"]')].find(anouk_6894 => !yvonne_2402.contains(anouk_6894))
		if (eli_2797) {
			const finn_9839 = () => {
				const alex_5459 = eli_2797.getAttribute('aria-hidden')
				if (alex_5459 !== null) kevin_1896.setAttribute('aria-hidden', alex_5459)
			}
			finn_9839()
			new MutationObserver(finn_9839).observe(eli_2797, {
				attributes: true,
				attributeFilter: ['aria-hidden']
			})
		}
	}
	return true
}
function ines_7479() {
	if (!amber_7107) return
	const emma_7559 = daan_1622()
	if (!emma_7559) return
	const jasmine_8137 = emma_7559.closest('.sidebar-results') || emma_7559
	if (jasmine_8137.dataset.ggCloseBound !== '1') {
		jasmine_8137.dataset.ggCloseBound = '1'
		jasmine_8137.addEventListener(
			'click',
			ward_6224 => {
				const katie_4002 = ward_6224.target.closest('a, button')
				if (!katie_4002 || katie_4002.id === leon_6890) return
				const max_8583 = document.getElementById(isa_2491)
				if (max_8583 && !max_8583.hidden) hans_6114()
			},
			true
		)
	}
	if (!document.getElementById(leon_6890) && victor_7756(jasmine_8137)) return
	if (!document.getElementById(leon_6890)) {
		const eva_9215 = emma_7559.querySelector('li')
		const bas_9063 = eva_9215?.querySelector('a, button')
		if (eva_9215 && bas_9063) {
			const fleur_3532 = eva_9215.cloneNode(true)
			const pieter_8639 = fleur_3532.querySelector('a, button')
			fleur_3532.removeAttribute('id')
			fleur_3532.querySelectorAll('[id]').forEach(lucas_6285 => lucas_6285.removeAttribute('id'))
			;[fleur_3532, ...fleur_3532.querySelectorAll('*')].forEach(ward_2350 => {
				Array.from(ward_2350.attributes).forEach(fleur_1328 => {
					if (/^on/i.test(fleur_1328.name)) ward_2350.removeAttribute(fleur_1328.name)
				})
			})
			pieter_8639.id = leon_6890
			pieter_8639.removeAttribute('href')
			pieter_8639.removeAttribute('data-href')
			pieter_8639.removeAttribute('data-id')
			pieter_8639.style.cursor = 'pointer'
			const ben_8854 = []
			pieter_8639.querySelectorAll('*').forEach(stefan_5839 => {
				if (stefan_5839.children.length === 0 && stefan_5839.textContent.trim().length > 0) {
					stefan_5839.textContent = 'Yalsify-punten'
					stefan_5839.dataset.ggLabel = 'true'
					ben_8854.push(stefan_5839)
				}
			})
			Array.from(pieter_8639.childNodes).forEach(willem_9276 => {
				if (willem_9276.nodeType === Node.TEXT_NODE && willem_9276.textContent.trim()) {
					const eva_8162 = document.createElement('span')
					eva_8162.dataset.ggLabel = 'true'
					eva_8162.textContent = 'Yalsify-punten'
					willem_9276.replaceWith(eva_8162)
					ben_8854.push(eva_8162)
				}
			})
			pieter_8639.setAttribute('aria-label', 'Yalsify-punten openen')
			pieter_8639.title = 'Yalsify-punten openen'
			const max_9595 = pieter_8639.querySelector('img')
			const zara_8095 = pieter_8639.querySelector('svg')
			const bram_4867 = max_9595 || zara_8095
			if (bram_4867) {
				const ines_2397 = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
				ines_2397.setAttribute('width', '24')
				ines_2397.setAttribute('height', '24')
				ines_2397.setAttribute('viewBox', '0 0 24 24')
				ines_2397.setAttribute('fill', 'none')
				ines_2397.style.cssText = bram_4867.style.cssText
				if (max_9595) {
					ines_2397.setAttribute('width', max_9595.width || max_9595.getAttribute('width') || '24')
					ines_2397.setAttribute('height', max_9595.height || max_9595.getAttribute('height') || '24')
				}
				ines_2397.innerHTML = `
          <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
          <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
        `
				bram_4867.replaceWith(ines_2397)
			}
			pieter_8639.addEventListener('click', pieter_1532 => {
				pieter_1532.preventDefault()
				pieter_1532.stopPropagation()
				tessa_8791()
			})
			jasmine_7263?.disconnect()
			sam_4980 = () => {
				const ines_9474 = emma_7559.getBoundingClientRect().width <= 120
				pieter_8639.dataset.ggCollapsed = String(ines_9474)
				ben_8854.forEach(pieter_6709 => {
					pieter_6709.hidden = ines_9474
				})
			}
			if (typeof ResizeObserver === 'function') {
				jasmine_7263 = new ResizeObserver(sam_4980)
				jasmine_7263.observe(emma_7559)
			}
			emma_7559.appendChild(fleur_3532)
			sam_4980()
		} else {
			const yannick_2220 = document.createElement('li')
			const sam_7781 = document.createElement('button')
			const finn_5059 = document.createElement('span')
			sam_7781.id = leon_6890
			sam_7781.type = 'button'
			sam_7781.style.cssText = `
        display:flex;flex-direction:row;align-items:center;
        width:100%;min-height:48px;padding:0 .833rem;gap:.6rem;
        border:none;border-radius:.5rem;background:transparent;
        cursor:pointer;font-family:inherit;font-size:.875rem;
        color:inherit;text-align:left;
      `
			sam_7781.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="flex-shrink:0">
          <rect x="1.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor"/>
          <rect x="13.5" y="1.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="1.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor" opacity=".4"/>
          <rect x="13.5" y="13.5" width="9" height="9" rx="1.8" fill="currentColor"/>
        </svg>
      `
			finn_5059.textContent = 'Yalsify-punten'
			finn_5059.dataset.ggLabel = 'true'
			sam_7781.appendChild(finn_5059)
			sam_7781.addEventListener('click', tessa_8791)
			yannick_2220.appendChild(sam_7781)
			jasmine_7263?.disconnect()
			sam_4980 = () => {
				const mila_1587 = emma_7559.getBoundingClientRect().width <= 120
				sam_7781.dataset.ggCollapsed = String(mila_1587)
				finn_5059.hidden = mila_1587
			}
			if (typeof ResizeObserver === 'function') {
				jasmine_7263 = new ResizeObserver(sam_4980)
				jasmine_7263.observe(emma_7559)
			}
			emma_7559.appendChild(yannick_2220)
			sam_4980()
		}
	}
}
function victor_4979() {
	if (document.getElementById(xander_4799)) return
	const victor_6065 = document.createElement('style')
	victor_6065.id = xander_4799
	victor_6065.textContent = `
    @keyframes gg-up  { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes gg-dn  { from{opacity:1;transform:translateY(0)} to{opacity:0;transform:translateY(5px)} }
    @keyframes gg-spin{ to{transform:rotate(360deg)} }
    @keyframes gg-bar { from{width:0} to{width:var(--w)} }

    body.gg-open { overflow:hidden !important; }
    #${leon_6890}[data-gg-collapsed]:hover,#${leon_6890}[data-gg-collapsed]:focus-visible { background-color:#jasmine_1255; }
    #${leon_6890}[data-gg-collapsed]:hover [data-gg-label],#${leon_6890}[data-gg-collapsed]:focus-visible [data-gg-label] { text-decoration:underline; }
    body.gg-smpp #${leon_6890}[data-gg-collapsed] {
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
    body.gg-smpp #${leon_6890}[data-gg-collapsed] svg { width:24px !important;height:24px !important;flex-shrink:0; }
    body.gg-smpp #${leon_6890}[data-gg-collapsed] [data-gg-label][hidden] { display:none !important; }
    body.gg-smpp #${leon_6890}[data-gg-collapsed="true"] {
      justify-content:center !important;gap:0 !important;height:48px !important;
      min-height:48px !important;max-height:48px !important;padding:0 !important;
    }
    body.gg-smpp #${leon_6890}[data-gg-collapsed]:hover,
    body.gg-smpp #${leon_6890}[data-gg-collapsed]:focus-visible {
      background:var(--color-base02,#11183d) !important;
      border-color:var(--color-base03,#3436bd) !important;
      color:var(--color-text,#lucas_5940) !important;
      outline:2px solid var(--color-base03,#3436bd);outline-offset:2px;
    }

    #${isa_2491} {
      display:none;position:fixed;inset:0;z-index:19999;
      background:#alex_9171;flex-direction:column;overflow:hidden;
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    body.gg-smpp #${isa_2491} {
      --gg-user-accent:var(--color-accent,#315fbd);
      background:var(--color-base00,#max_9176) !important;
      color:var(--color-text,#333) !important;
      font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
    }
    body.gg-smpp #${isa_2491} a { color:var(--color-accent,#315fbd) !important; }
    #${isa_2491}[hidden] { display:none !important; }
    #${isa_2491}.gg-vis { display:flex;animation:gg-up .18s ease forwards; }
    #${isa_2491}.gg-out { animation:gg-dn .14s ease forwards; }

    #${isa_2491}.gg-docked { inset:auto;left:var(--gg-dock-left,0);top:var(--gg-dock-top,0);right:0;bottom:0;z-index:2; }
    #${leon_6890}[data-gg-collapsed].gg-btn-active { background-color:#bram_2020; }
    body.gg-smpp #${leon_6890}[data-gg-collapsed].gg-btn-active { background-color:var(--color-accent-subtle,rgba(49,95,189,.14)) !important; }

    .gg-trends { display:grid;gap:16px;padding:2px 0 8px; }
    .gg-t-toolbar { display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px; }
    .gg-t-toolbar h2 { margin:0;font-size:1.05rem;font-weight:650; }
    .gg-t-seg { display:inline-flex;border:1px solid #ines_9037;border-radius:4px;overflow:hidden;background:#max_9176; }
    .gg-t-seg button { padding:6px 12px;border:0;border-right:1px solid #lars_1219;background:transparent;color:inherit;font:inherit;font-size:.78rem;cursor:pointer; }
    .gg-t-seg button:last-child { border-right:0; }
    .gg-t-seg button:hover { background:rgba(49,95,189,.07); }
    .gg-t-seg button.gg-on { background:var(--gg-user-accent,#315fbd);color:#max_9176; }
    .gg-t-kpis { display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px; }
    .gg-t-kpi,.gg-t-card { border:1px solid #ines_9037;border-radius:4px;background:#max_9176;color:#25364d; }
    .gg-t-kpi { padding:14px 16px;display:grid;gap:4px; }
    .gg-t-kpi small { color:#697586;font-size:.72rem;font-weight:600;text-transform:uppercase;letter-spacing:.04em; }
    .gg-t-kpi strong { font-size:1.55rem;font-weight:750;line-height:1.1; }
    .gg-t-kpi span { color:#697586;font-size:.76rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-t-card { padding:16px 18px; }
    .gg-t-card h3 { margin:0 0 2px;font-size:.95rem;font-weight:650; }
    .gg-t-sub { margin:0 0 8px;color:#697586;font-size:.76rem; }
    .gg-t-badge { display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;font-size:.76rem;font-weight:700;white-space:nowrap; }
    .gg-t-up { color:#1c7045;background:#emma_6506; }
    .gg-t-down { color:#amber_6320;background:#wout_4761; }
    .gg-t-flat { color:#5b6678;background:#yvonne_4235; }
    .gg-t-text-up { color:#1c7045; } .gg-t-text-down { color:#amber_6320; } .gg-t-text-flat { color:#5b6678; }
    .gg-t-chart { width:100%;height:auto;display:block;overflow:visible; }
    .gg-t-chart text { font:11px var(--font-family,Arial,sans-serif);fill:#7a8597; }
    .gg-t-grid { stroke:#niels_6944;stroke-width:1; }
    .gg-t-line { fill:none;stroke:var(--gg-user-accent,#315fbd);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round; }
    .gg-t-area { fill:var(--gg-user-accent,#315fbd);opacity:.1; }
    .gg-t-dot { fill:#max_9176;stroke:#9aa7bb;stroke-width:1.4; }
    .gg-t-end { fill:var(--gg-user-accent,#315fbd); }
    .gg-t-pass { stroke:#kevin_6799;stroke-width:1;stroke-dasharray:4 4; }
    .gg-t-cols { display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px; }
    .gg-t-list { margin:6px 0 0;padding:0;list-style:none;display:grid;gap:8px; }
    .gg-t-list li { display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:.85rem; }
    .gg-t-list li span:first-child { overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-t-grid-cards { display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px; }
    .gg-t-course { padding:14px 15px;border:1px solid #ines_9037;border-radius:4px;background:#max_9176;color:#25364d;display:grid;gap:8px; }
    .gg-t-course:hover { border-color:#wout_5164; }
    .gg-t-course-head { display:flex;justify-content:space-between;gap:8px;align-items:flex-start; }
    .gg-t-course-name { font-size:.88rem;font-weight:650;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-t-course-pct { font-size:1.15rem;font-weight:750; }
    .gg-t-course-foot { display:flex;justify-content:space-between;align-items:center;color:#697586;font-size:.74rem; }
    .gg-t-spark { width:100%;height:46px;display:block; }
    .gg-t-spark path { fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round; }
    .gg-t-up-c { color:#1c7045; } .gg-t-down-c { color:#amber_6320; } .gg-t-flat-c { color:#7a8597; }
    body.gg-smpp .gg-t-kpi,body.gg-smpp .gg-t-card,body.gg-smpp .gg-t-course,body.gg-smpp .gg-t-seg {
      background:var(--color-base00,#max_9176) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#ines_9037) !important;
    }
    body.gg-smpp .gg-t-seg button { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-t-seg button.gg-on { color:#max_9176 !important; }

    .gg-tool-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;margin-top:10px; }
    .gg-tool-grid .gg-goal-calculator,.gg-tool-grid .gg-average-simulator { margin:0; }
    .gg-period-picker { margin:0 0 12px; }
    #${isa_2491} .gg-period-btn { min-height:34px;padding:5px 12px;border:1px solid #koen_7901;border-radius:3px;background:#max_9176;color:#333;font-weight:500; }
    #${isa_2491} .gg-period-btn:hover { background:#ines_6984;border-color:#lisa_7025; }
    body.gg-smpp #${isa_2491} .gg-period-btn { background:var(--color-base00,#max_9176) !important;color:var(--color-text,#333) !important;border:1px solid var(--color-base02,#koen_7901) !important; }
    .gg-tab-menu { position:relative;display:inline-flex; }
    .gg-tab-menu .gg-tab::after { content:"";display:inline-block;margin-left:8px;width:6px;height:6px;border:solid currentColor;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg); }
    .gg-tab-list { position:absolute;top:calc(100% + 2px);left:0;z-index:20;min-width:200px;max-height:320px;overflow:auto;margin:0;padding:2px 0;list-style:none;background:#max_9176;border:1px solid #koen_7901;border-radius:3px;box-shadow:0 2px 6px rgba(0,0,0,.12); }
    .gg-tab-list[hidden] { display:none; }
    .gg-tab-list button { display:block;width:100%;padding:7px 12px;border:0;border-radius:0;background:transparent;color:#333;font:inherit;font-size:.84rem;text-align:left;cursor:pointer; }
    .gg-tab-list button:hover { background:#yannick_4927; }
    .gg-tab-list button[aria-selected="true"] { background:#yannick_6615;color:#1f3d82;font-weight:600; }
    body.gg-smpp .gg-tab-list { background:var(--color-base00,#max_9176) !important;border-color:var(--color-base02,#ines_9037) !important; }
    body.gg-smpp .gg-tab-list button { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-tab-list button[aria-selected="true"] { background:var(--color-base02,#yannick_6615) !important; }
    .gg-points-grid { border-collapse:separate;border-spacing:0;min-width:0 !important; }
    .gg-points-grid thead th { padding:8px 14px;border-bottom:1px solid #jasmine_8886;background:transparent !important;color:#7a8597;font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase; }
    .gg-points-grid tbody tr { background:transparent !important; }
    .gg-points-grid tbody tr:hover { background:#hans_1746 !important; }
    .gg-points-grid tbody th,.gg-points-grid tbody td { padding:12px 14px;border-bottom:1px solid #stijn_7808;background:transparent !important;vertical-align:middle; }
    .gg-points-grid tbody th { width:180px;color:#1f2a3c;font-size:.88rem;font-weight:650;white-space:normal;line-height:1.25; }
    .gg-pg-cells { display:flex;flex-wrap:wrap;gap:6px;align-items:stretch; }
    .gg-points-grid .gg-pg-avg { width:96px;text-align:right !important;white-space:nowrap;font-size:1.05rem;font-weight:750;font-variant-numeric:tabular-nums; }
    .gg-pg-avg.ok { color:#23864d; } .gg-pg-avg.mid { color:#maarten_1700; } .gg-pg-avg.low { color:#maarten_2916; }
    .gg-pg-avg small { display:block;margin-top:4px;height:3px;border-radius:0;background:#zoe_9916; }
    .gg-pg-avg small i { display:block;height:100%; }
    .gg-pg-avg.ok small i { background:#2e9e5b; } .gg-pg-avg.mid small i { background:#pieter_9516; } .gg-pg-avg.low small i { background:#roos_8614; }
    .gg-pcell { display:inline-flex;flex-direction:column;justify-content:center;min-width:56px;padding:5px 10px 5px 9px;border:0;border-left:3px solid #9aa4b4;border-radius:0;background:#kevin_1371;color:#1f2a3c;font-variant-numeric:tabular-nums;line-height:1.15;cursor:default;transition:background .12s; }
    .gg-pcell b { font-size:.82rem;font-weight:700; }
    .gg-pcell i { margin-top:1px;color:#6b7788;font-size:.66rem;font-style:normal;font-weight:500; }
    .gg-pcell.ok { border-left-color:#2e9e5b; } .gg-pcell.mid { border-left-color:#pieter_9516; } .gg-pcell.low { border-left-color:#roos_8614; }
    .gg-pcell:hover,.gg-pcell:focus-visible { background:#xander_9869;outline:0; }
    .gg-pcell:focus-visible { box-shadow:0 0 0 2px #315fbd; }
    body.gg-smpp .gg-points-grid tbody th { color:var(--color-text,#333) !important; }
    body.gg-smpp .gg-pcell { background:var(--color-base02,#kevin_1371) !important;color:var(--color-text,#333) !important; }
    #laura_9805 { position:fixed;z-index:20000;max-width:260px;padding:8px 10px;border-radius:2px;background:#1f2a3c;color:#max_9176;font:12px/1.4 var(--font-family,Arial,sans-serif);box-shadow:0 3px 10px rgba(0,0,0,.25);pointer-events:none; }
    #laura_9805[hidden] { display:none; }
    #laura_9805 b { display:block;margin-bottom:2px;font-size:12.5px; }
    #laura_9805 span { display:block;color:#kevin_5928; }
    .gg-group-chip { padding:3px 9px;border:1px solid #koen_7901;border-radius:3px;background:#max_9176;color:#25364d;font:inherit;font-size:.76rem;cursor:pointer; }
    .gg-group-chip:hover { border-color:#amber_6320;color:#amber_6320; }
    .gg-group-members { display:flex;flex-wrap:wrap;gap:6px;margin-top:8px; }
    .gg-group-manage { display:grid;gap:4px; }
    .gg-group-select,.gg-group-name { height:34px;padding:0 9px;border:1px solid #anouk_8626;border-radius:5px;background:#max_9176;color:inherit;font:inherit;font-size:.78rem;min-width:0;flex:1 1 160px; }
    .gg-group-manage[hidden] { display:none; }
    .gg-group { margin-top:14px; }
    .gg-group-tag { margin-left:6px;padding:1px 6px;border:1px solid #koen_7901;border-radius:3px;color:#5b6678;font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.03em; }
    .gg-group-pick[hidden],.gg-group-owner[hidden],.gg-group-member-actions[hidden] { display:none; }
    .gg-group-link { flex:1 1 220px;min-width:0;height:34px;padding:0 9px;border:1px solid #anouk_8626;border-radius:5px;background:#max_9176;color:inherit;font:inherit;font-size:.78rem; }
    .gg-group-me,.gg-group-code { flex:1 1 200px;min-width:0;height:34px;padding:0 9px;border:1px solid #anouk_8626;border-radius:5px;background:#max_9176;color:inherit;font:inherit;font-size:.78rem; }
    .gg-pc-pick { display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:.84rem; }
    .gg-pc-select { height:34px;padding:0 10px;border:1px solid #koen_7901;border-radius:3px;background:#max_9176;color:inherit;font:inherit;font-size:.82rem; }
    .gg-pc-table { width:100%;border-collapse:collapse; }
    .gg-pc-table th,.gg-pc-table td { padding:10px 12px;border-bottom:1px solid #stijn_7808;text-align:left;vertical-align:middle;font-size:.84rem; }
    .gg-pc-table thead th { color:#7a8597;font-size:.68rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase; }
    .gg-pc-table td { font-variant-numeric:tabular-nums;min-width:120px; }
    .gg-pc-bar { display:block;height:3px;margin-top:5px;background:#zoe_9916; }
    .gg-pc-bar i { display:block;height:100%; }
    .gg-pc-a i { background:#9aa4b4; } .gg-pc-b i { background:#315fbd; }
    body.gg-smpp .gg-pc-select { background:var(--color-base00,#max_9176) !important;color:var(--color-text,#333) !important;border-color:var(--color-base02,#koen_7901) !important; }
    .gg-week-head { display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 18px;align-items:flex-start;margin-bottom:6px; }
    .gg-week-head h3 { margin:0; }
    .gg-week-stats { display:flex;flex-wrap:wrap;gap:6px 20px;align-items:center; }
    .gg-week-stats > span:not(.gg-t-badge) { display:grid;gap:1px; }
    .gg-week-stats small { color:#7a8597;font-size:.66rem;font-weight:600;text-transform:uppercase;letter-spacing:.05em; }
    .gg-week-stats strong { font-size:1rem;font-variant-numeric:tabular-nums; }
    .gg-week-changes { margin-top:12px;padding-top:10px;border-top:1px solid #stijn_7808; }
    .gg-header {
      display:flex;align-items:center;gap:10px;flex-shrink:0;
      padding:10px max(24px,calc((100% - 1200px)/2));
      background:#max_9176;border-top:0;
      border-bottom:1px solid #ines_9037;color:#30343b;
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
      background:#max_9176;border:1px solid #anouk_8626;border-radius:4px;
      color:#414850;font-size:.76rem;font-weight:600;cursor:pointer;
      flex-shrink:0;
    }
    .gg-back:hover { background:#daan_3621;border-color:#lisa_7025; }
    .gg-sync-header {
      min-height:32px;padding:0 11px;border:1px solid #315fbd;border-radius:4px;
      background:#315fbd;color:#max_9176;font:600 .76rem -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer;
    }
    .gg-sync-header:hover { background:#284f9d;border-color:#284f9d; }
    .gg-sync-header:disabled { cursor:wait;opacity:.7; }
    .gg-discord-header {
      display:grid;width:32px;height:32px;place-items:center;flex-shrink:0;
      padding:0;border:1px solid #leon_4722;border-radius:4px;
      background:#max_9176;color:#5865f2;cursor:pointer;
    }
    .gg-discord-header svg { display:block;width:19px;height:19px; }
    .gg-discord-header:hover,.gg-discord-header:focus-visible {
      border-color:#5865f2;background:#olivia_2449;outline:none;
    }
    .gg-yals-home,.gg-settings-trigger,.gg-help-trigger { display:grid;width:34px;height:34px;place-items:center;flex-shrink:0;padding:0;border:1px solid #leon_4722;border-radius:5px;background:#max_9176;cursor:pointer; }
    .gg-help-trigger { color:#526174;font:600 18px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    .gg-help-trigger:hover,.gg-help-trigger:focus-visible { border-color:#315fbd;background:#eli_5298;color:#315fbd;outline:none; }
    .gg-yals-home img { display:block;width:25px;height:25px;object-fit:contain;border-radius:50%; }
    .gg-yals-home:hover,.gg-yals-home:focus-visible { border-color:#87936f;background:#wout_5495;outline:none; }
    .gg-settings-trigger { color:#526174; }
    .gg-settings-trigger svg { display:block;width:20px;height:20px; }
    .gg-settings-trigger:hover,.gg-settings-trigger[aria-expanded="true"] { border-color:#8793a5;background:#victor_9026; }
    #niels_2607 { position:fixed;z-index:30;top:74px;right:max(18px,calc((100vw - 1200px)/2));width:min(380px,calc(100vw - 28px));max-height:calc(100vh - 96px);overflow:auto;box-sizing:border-box;padding:18px;border:1px solid #isa_6527;border-radius:9px;background:#max_9176;color:#263449;box-shadow:0 12px 36px rgba(26,39,57,.18); }
    #niels_2607[hidden] { display:none !important; }
    .gg-settings-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px; }
    .gg-settings-head h2 { margin:0;font-size:1rem;font-weight:650; }
    .gg-settings-close { width:30px;height:30px;border:1px solid #eva_2751;border-radius:5px;background:#max_9176;color:#536175;font-size:1.1rem;cursor:pointer; }
    .gg-settings-section { display:grid;gap:9px;padding:12px 0;border-top:1px solid #jasmine_6840; }
    .gg-settings-section h3 { margin:0;color:#526174;font-size:.7rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase; }
    .gg-settings-preview { display:flex;gap:6px; }
    .gg-settings-num { width:84px;height:34px;padding:0 8px;border:1px solid #olivia_6309;border-radius:5px;background:#max_9176;color:#263449;font:inherit;font-size:.8rem;text-align:right; }
    .gg-settings-foot { gap:6px; }
    .gg-settings-choice { cursor:pointer; }
    .gg-settings-preview .gg-preview-btn { flex:1;min-width:0; }
    .gg-settings-choice { display:flex;align-items:center;justify-content:space-between;gap:12px;color:#35445a;font-size:.8rem; }
    .gg-settings-choice input[type="checkbox"] { width:16px;height:16px;accent-color:#315fbd; }
    .gg-settings-choice select { min-width:132px;height:34px;padding:0 8px;border:1px solid #olivia_6309;border-radius:5px;background:#max_9176;color:#263449;font:inherit;font-size:.78rem; }
    .gg-grade-color-grid { display:grid;gap:7px; }
    .gg-grade-color-row { display:grid;grid-template-columns:minmax(92px,1fr) 34px 34px;align-items:center;gap:8px;color:#35445a;font-size:.78rem; }
    .gg-grade-color-row input[type="color"] { width:32px;height:30px;padding:2px;border:1px solid #olivia_7421;border-radius:5px;background:#max_9176;cursor:pointer; }
    .gg-grade-color-head { display:grid;grid-template-columns:minmax(92px,1fr) 34px 34px;gap:8px;color:#718096;font-size:.66rem; }
    .gg-grade-colors-reset { justify-self:start;min-height:30px;padding:0 9px;border:1px solid #olivia_6309;border-radius:5px;background:#max_9176;color:#43516a;font:inherit;font-size:.72rem;cursor:pointer; }
    .gg-grade-colors-reset:hover { background:#victor_9026; }
    #${isa_2491}[data-gg-accent="green"] { --gg-user-accent:#397763; }
    #${isa_2491}[data-gg-accent="plum"] { --gg-user-accent:#765c91; }
    #${isa_2491}[data-gg-accent="blue"] { --gg-user-accent:#315fbd; }
    #${isa_2491}[data-gg-accent="rose"] { --gg-user-accent:#bas_8134; }
    #${isa_2491}[data-gg-accent="teal"] { --gg-user-accent:#167b8b; }
    #${isa_2491}[data-gg-accent="amber"] { --gg-user-accent:#luna_6090; }
    #${isa_2491}[data-gg-accent="slate"] { --gg-user-accent:#526477; }
    #${isa_2491}[data-gg-accent="orange"] { --gg-user-accent:#ruben_6781; }
    #${isa_2491} { --gg-user-accent:#315fbd; }
    #${isa_2491} { --gg-grade-ok-bg:#emma_6506;--gg-grade-ok-text:#1c7045;--gg-grade-mid-bg:#emma_1971;--gg-grade-mid-text:#bram_3727;--gg-grade-low-bg:#wout_4761;--gg-grade-low-text:#amber_6320; }
    #${isa_2491} .gg-tab.gg-active,#${isa_2491} .gg-preview-btn.gg-selected,#${isa_2491} .gg-export { border-color:var(--gg-user-accent);background:var(--gg-user-accent); }
    #${isa_2491} .gg-goal-result,#${isa_2491} .gg-average-result { border-left-color:var(--gg-user-accent); }
    #${isa_2491} .gg-card-bar { background:var(--gg-user-accent) !important; }
    #hans_7797,#koen_6603 { flex:1;min-height:0;overflow:auto;padding:22px clamp(16px,4vw,42px) 32px;background:#alex_9171;color:#28313a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #hans_7797[hidden],#koen_6603[hidden] { display:none !important; }
    .gg-ads-trigger { height:34px;padding:0 12px;flex-shrink:0;border:1px solid #leon_4722;border-radius:5px;background:#max_9176;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gg-ads-trigger:hover,.gg-ads-trigger:focus-visible { border-color:#315fbd;background:#eli_5298;color:#315fbd;outline:none; }
    .gg-ad-tag { display:inline-block;margin:0 0 8px;padding:2px 7px;border:1px solid #maarten_6581;border-radius:3px;color:#66717d;font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase; }
    .gg-ads-grid { grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr)); }
    .gg-ad-card { display:flex;flex-direction:column; }
    .gg-ad-head { display:flex;align-items:center;gap:12px;margin-bottom:10px; }
    .gg-ad-head h2 { margin:0 !important; }
    .gg-ad-logo { display:block;flex:none;width:48px;height:48px;border-radius:8px;object-fit:cover;border:1px solid #daan_6601;background:#max_9176; }
    .gg-ad-featured { grid-column:1/-1;padding:20px 22px;border-color:#aaron_3017;border-left:4px solid #dylan_5640; }
    .gg-ad-featured .gg-ad-logo { width:72px;height:72px;border-radius:12px; }
    .gg-ad-featured .gg-ad-head h2 { font-size:20px; }
    .gg-ad-featured > p { max-width:760px;font-size:14px;color:#354b63; }
    .gg-ad-featured ul { columns:2 300px;column-gap:32px;margin-top:12px !important; }
    .gg-ad-featured li { break-inside:avoid; }
    .gg-ad-foot { display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:auto;padding-top:12px; }
    .gg-ad-foot .gg-ad-link { margin-top:0; }
    .gg-ad-maker { color:#66717d;font-size:12px; }
    .gg-ads-howto { margin-top:11px; }
    .gg-ad-link { display:inline-flex;align-items:center;min-height:34px;margin-top:10px;padding:0 12px;border:1px solid #jelle_1888;border-radius:5px;background:#max_9176;color:#35404b !important;font-size:12px;font-weight:600;text-decoration:none; }
    .gg-ad-link:hover { background:#emma_2859; }
    body.gg-smpp #${isa_2491} .gg-ads-trigger { background:var(--color-base01,#max_9176);border-color:var(--color-base02,#leon_4722);color:var(--color-text,#526174); }
    body.gg-smpp #${isa_2491} .gg-ad-link { background:var(--color-base01,#max_9176);border-color:var(--color-base02,#jelle_1888);color:var(--color-text,#35404b) !important; }
    body.gg-smpp #${isa_2491} .gg-ad-tag { border-color:var(--color-base02,#maarten_6581);color:var(--color-text,#66717d); }
    .gg-help-inner { width:min(100%,980px);margin:0 auto; }
    .gg-help-top { display:flex;align-items:center;gap:14px;margin-bottom:17px; }
    .gg-help-top h1 { margin:0;color:#dylan_5640;font-size:24px;font-weight:600; }
    .gg-help-top p { margin:4px 0 0;color:#66717d;font-size:13px; }
    .gg-help-logo-fullscreen { float:right;display:inline-flex;align-items:center;justify-content:center;width:24px;height:15px;margin:2px 0 0 8px;padding:0;border:1px solid #aaron_5137;border-radius:3px;background:rgba(255,255,255,.72);color:#6c7785;font:700 7px/1 Arial,sans-serif;letter-spacing:-.3px;opacity:.62;cursor:pointer; }
    .gg-help-logo-fullscreen:hover { border-color:#697584;background:#max_9176;color:#435064;opacity:1; }
    .gg-help-logo-fullscreen:focus-visible { border-color:#315fbd;color:#315fbd;opacity:1;outline:2px solid #315fbd;outline-offset:2px; }
    .gg-help-return { min-height:34px;padding:0 11px;border:1px solid #jelle_1888;border-radius:5px;background:#max_9176;color:#35404b;font:inherit;font-size:12px;font-weight:600;cursor:pointer; }
    .gg-help-return:hover { background:#emma_2859; }
    .gg-help-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px; }
    .gg-help-card { min-width:0;padding:14px 15px;border:1px solid #daan_6601;border-radius:6px;background:#max_9176; }
    .gg-help-card h2 { margin:0 0 7px;color:#354b63;font-size:15px;font-weight:650; }
    .gg-help-card p,.gg-help-card li { color:#4e5964;font-size:13px;line-height:1.55; }
    .gg-help-card p { margin:0; }
    .gg-help-card ul { margin:6px 0 0;padding-left:19px; }
    .gg-help-card li+li { margin-top:3px; }
    .gg-help-shortcuts { display:grid;grid-template-columns:max-content 1fr;align-items:center;gap:7px 10px;margin:8px 0 0; }
    .gg-help-shortcuts kbd { padding:3px 6px;border:1px solid #luna_3325;border-radius:4px;background:#willem_6863;color:#35404b;font:inherit;font-size:11px;font-weight:600;line-height:1.2;white-space:nowrap; }
    .gg-help-note { margin:14px 0 0;padding:12px 14px;border-left:3px solid #noah_6989;background:#max_9176;color:#59636d;font-size:12px;line-height:1.5; }
    @media(max-width:680px) { .gg-help-grid { grid-template-columns:1fr; } .gg-help-top { align-items:flex-start;flex-wrap:wrap; } .gg-help-top h1 { font-size:21px; } }
    #${isa_2491}[data-gg-density="compact"] .gg-card { gap:6px;padding:9px 11px; }
    #${isa_2491}[data-gg-density="compact"] .gg-summary-top { padding:10px 14px; }
    #${isa_2491}[data-gg-density="compact"] .gg-stat { padding:8px 10px; }
    #${isa_2491}[data-gg-density="compact"] .gg-table tbody th,#${isa_2491}[data-gg-density="compact"] .gg-table tbody td { padding:6px 8px; }
    #${isa_2491}[data-gg-show-stats="false"] .gg-stats,#${isa_2491}[data-gg-show-courses="false"] .gg-cards,#${isa_2491}[data-gg-show-courses="false"] .gg-subject-table,#${isa_2491}[data-gg-show-points="false"] .gg-points-panel,#${isa_2491}[data-gg-show-score-chips="false"] .gg-card-chips { display:none !important; }
    #${isa_2491}[data-gg-show-progress="false"] .gg-bar-row,#${isa_2491}[data-gg-show-progress="false"] .gg-period-bar-wrap { display:none !important; }
    #${isa_2491}[data-gg-neutral-grades="true"] .gg-score.ok,#${isa_2491}[data-gg-neutral-grades="true"] .gg-score.mid,#${isa_2491}[data-gg-neutral-grades="true"] .gg-score.low { background:#dylan_8009;color:#46556a; }
    @media(max-width:480px) {
      .gg-header { gap:7px;padding:8px 10px;flex-wrap:wrap; }
      .gg-header-actions { flex:1 0 100%;justify-content:flex-end;flex-wrap:wrap;gap:5px; }
      .gg-sync-header,.gg-back { padding:0 7px;font-size:.68rem; }
    }

    .gg-preview {
      display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;
      padding:9px max(24px,calc((100% - 1200px)/2));
      background:#isa_9726;border-bottom:1px solid #nina_6945;
    }
    .gg-preview-copy { min-width:0;color:#555;font-size:.72rem;line-height:1.4; }
    .gg-preview-copy strong { display:block;color:#414850;font-size:.75rem; }
    .gg-preview-controls { display:flex;gap:5px;flex-shrink:0; }
    .gg-preview-btn {
      min-height:30px;padding:5px 10px;border:1px solid #leon_4722;border-radius:4px;
      background:#max_9176;color:#414850;font:inherit;font-size:.7rem;font-weight:500;cursor:pointer;
    }
    .gg-preview-btn:hover { background:#victor_9026;border-color:#lisa_7025; }
    .gg-preview-btn.gg-selected { border-color:#315fbd;background:#315fbd;color:#max_9176; }
    @media(max-width:640px){
      .gg-preview { align-items:flex-start;flex-direction:column;padding:9px 14px; }
      .gg-preview-controls { width:100%; }
      .gg-preview-btn { flex:1;padding-inline:5px; }
    }

    .gg-tabs {
      display:flex;gap:4px;flex-wrap:wrap;flex-shrink:0;
      padding:8px max(24px,calc((100% - 1200px)/2));
      background:#max_9176;border-bottom:1px solid #fleur_4599;
      position:sticky;top:0;z-index:4;
    }
    .gg-tab {
      padding:5px 14px;min-height:30px;
      border:1px solid #noah_2965;border-radius:4px;
      background:#max_9176;color:#555;
      font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit;
      white-space:nowrap;
    }
    .gg-tab:hover { background:#eli_9919;color:#333; }
    .gg-tab { display:inline-flex;align-items:center;gap:7px; }
    .gg-tab-icon { flex-shrink:0;opacity:.85; }
    .gg-tab.gg-active .gg-tab-icon,.gg-tab:hover .gg-tab-icon { opacity:1; }
    .gg-tab.gg-active { background:#315fbd;border-color:#315fbd;color:#max_9176; }

    .gg-body {
      flex:1;overflow:auto;
      width:min(1200px,calc(100% - 48px));
      margin:0 auto;padding:18px 0 28px;
    }

    .gg-summary {
      background:#max_9176;border:1px solid #ines_9037;border-radius:4px;
      margin-bottom:14px;overflow:hidden;
    }
    .gg-summary-top {
      display:flex;align-items:flex-start;gap:14px;
      padding:14px 18px;border-bottom:1px solid #wout_2981;
    }
    .gg-motiv { flex:1; }
    .gg-rossi { flex:none;width:44px;height:44px;margin-right:12px; }
    .gg-rossi-note { display:flex;align-items:center;gap:0;margin:0 0 12px;padding:8px 14px;border:1px solid #sara_4131;border-radius:10px;background:#max_9176;color:#4a5560;font-size:.8rem;line-height:1.4; }
    .gg-rossi-note .gg-rossi { width:34px;height:34px;margin-right:10px; }
    body.gg-smpp #${isa_2491} .gg-rossi-note { border-color:var(--color-base02,#sara_4131);background:var(--color-base01,#max_9176);color:var(--color-text,#4a5560); }
    .gg-rossi svg { display:block;width:100%;height:100%; }
    .gg-rossi.happy .eo { display:none; }
    .gg-rossi.happy .eh { display:inline; }
    .gg-motiv-main { font-size:.9rem;font-weight:600; }
    .gg-motiv-sub  { font-size:.72rem;color:#888;margin-top:2px; }
    .gg-avg-pill {
      display:flex;flex-direction:column;align-items:flex-end;flex-shrink:0;
      padding:8px 14px;border-radius:4px;
      background:#alex_9171;border:1px solid #noah_5498;
      font-size:.66rem;font-weight:500;color:#888;gap:2px;
    }
    .gg-avg-pill strong { font-size:1.2rem;font-weight:700;line-height:1; }
    .gg-avg-pill.ok  strong { color:var(--gg-grade-ok-text); }
    .gg-avg-pill.mid strong { color:var(--gg-grade-mid-text); }
    .gg-avg-pill.low strong { color:var(--gg-grade-low-text); }

    .gg-stats {
      display:grid;grid-template-columns:repeat(6,1fr);
      border-top:1px solid #wout_2981;
    }
    .gg-stat { padding:10px 16px;border-right:1px solid #wout_2981; }
    .gg-stat:last-child { border-right:none; }
    .gg-stat-lbl { font-size:.6rem;font-weight:600;color:#robin_3868;margin-bottom:3px; }
    .gg-stat-val { font-size:.9rem;font-weight:600;color:#333;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gg-stat-val.ok  { color:var(--gg-grade-ok-text); }
    .gg-stat-val.mid { color:var(--gg-grade-mid-text); }
    .gg-stat-val.low { color:var(--gg-grade-low-text); }
    .gg-stat-sub { font-size:.62rem;color:#casper_9258;margin-top:1px; }

    .gg-bar-row {
      display:flex;align-items:center;gap:12px;
      padding:10px 18px;background:#ben_8802;border-top:1px solid #wout_2981;
    }
    .gg-bar-pill {
      padding:4px 10px;border-radius:3px;
      font-size:.72rem;font-weight:600;white-space:nowrap;flex-shrink:0;
      background:#dylan_7553;color:#555;border:1px solid #noah_5498;
    }
    .gg-bar-pill.ok  { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text);border-color:var(--gg-grade-ok-text); }
    .gg-bar-pill.mid { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text);border-color:var(--gg-grade-mid-text); }
    .gg-bar-pill.low { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text);border-color:var(--gg-grade-low-text); }
    .gg-bar-wrap { flex:1;height:5px;border-radius:2px;background:#sofia_7509;overflow:hidden; }
    .gg-bar-fill { height:100%;border-radius:2px; }

    .gg-period-header {
      display:flex;align-items:center;gap:12px;padding:0 0 14px;
    }
    .gg-period-pill {
      padding:4px 10px;border-radius:3px;
      font-size:.74rem;font-weight:600;white-space:nowrap;flex-shrink:0;
      background:#dylan_7553;color:#555;border:1px solid #noah_5498;
    }
    .gg-period-pill.ok  { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text);border-color:var(--gg-grade-ok-text); }
    .gg-period-pill.mid { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text);border-color:var(--gg-grade-mid-text); }
    .gg-period-pill.low { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text);border-color:var(--gg-grade-low-text); }
    .gg-period-bar-wrap { flex:1;height:5px;border-radius:2px;background:#sofia_7509;overflow:hidden; }
    .gg-period-bar { height:100%;border-radius:2px; }

    .gg-tools { display:flex;justify-content:flex-end;margin-bottom:10px; }
    .gg-search {
      width:min(100%,260px);height:34px;padding:0 10px;box-sizing:border-box;
      border:1px solid #noah_2965;border-radius:4px;
      background:#max_9176;color:#333;font-family:inherit;font-size:.78rem;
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
      background:#max_9176;border:1px solid #ines_9037;border-left:4px solid #ines_9037;border-radius:6px;
      padding:10px 12px;box-shadow:0 1px 0 rgba(17,24,39,.02);
    }
    .gg-card:hover { border-color:#robin_1695;box-shadow:0 2px 8px rgba(15,23,42,.06); }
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
    .gg-card-vs.up { background:#alex_5695;color:#1c7045; }
    .gg-card-vs.down { background:#nina_5206;color:#amber_6320; }
    .gg-card-vs.same { background:#yvonne_4235;color:#566579; }
    body.gg-smpp #${isa_2491} .gg-card-vs.same { background:var(--color-base02,#yvonne_4235);color:var(--color-text,#566579); }
    .gg-card-bar-wrap { height:5px;border-radius:999px;background:#sofia_7509;overflow:hidden; }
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
      background:#max_9176;color:#333;font-size:.7rem;font-weight:400;
      padding:5px 10px;border:1px solid #noah_2965;border-radius:4px;
      white-space:nowrap;opacity:0;visibility:hidden;
      transition:opacity .15s,transform .15s;pointer-events:none;z-index:10;
      box-shadow:0 2px 6px rgba(0,0,0,.08);
    }

    .gg-table-wrap { overflow-x:auto; }
    .gg-points-panel {
      margin-top:18px;padding:14px;background:#max_9176;border:1px solid #ines_9037;border-radius:4px;
    }
    .gg-points-heading { margin:0 0 3px;font-size:.95rem;font-weight:650;color:#30343b; }
    .gg-points-description { margin:0;color:#718096;font-size:.75rem; }
    .gg-points-tools { display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 9px; }
    .gg-points-tools .gg-search { flex:1;min-width:180px; }
    .gg-goal-calculator { display:grid;grid-template-columns:minmax(140px,1.3fr) minmax(95px,.7fr) minmax(190px,1.5fr);gap:9px;align-items:center;margin:10px 0;padding:11px 12px;border:1px solid #sofia_2874;border-radius:8px;background:#seppe_2618; }
    .gg-goal-calculator strong { grid-column:1/-1;font-size:.8rem;color:#31435e; }
    .gg-goal-calculator select,.gg-goal-calculator input { min-width:0;height:34px;padding:0 8px;border:1px solid #anouk_8626;border-radius:5px;background:#max_9176;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-goal-result { font-size:.74rem;font-weight:600;color:#31435e; }
    .gg-average-simulator { display:grid;grid-template-columns:minmax(140px,1.3fr) minmax(95px,.7fr) minmax(95px,.7fr) minmax(190px,1.5fr);gap:9px;align-items:center;margin:10px 0;padding:11px 12px;border:1px solid #sofia_2874;border-radius:8px;background:#seppe_2618; }
    .gg-average-simulator strong { grid-column:1/-1;font-size:.8rem;color:#31435e; }
    .gg-average-simulator select,.gg-average-simulator input { min-width:0;height:34px;padding:0 8px;border:1px solid #anouk_8626;border-radius:5px;background:#max_9176;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-average-result { grid-column:1/-1;font-size:.74rem;font-weight:600;color:#31435e; }
    @media(max-width:700px){.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-average-simulator strong,.gg-average-result{grid-column:1/-1}}
    .gg-compare { display:grid;gap:10px;margin:12px 0;padding:16px;border:1px solid #maya_1791;border-radius:8px;background:#zoe_9333; }
    .gg-compare strong { font-size:.88rem;color:#25364d; }
    .gg-compare-row { display:flex;flex-wrap:wrap;gap:8px;align-items:center; }
    .gg-compare-row input { flex:1 1 200px;min-width:0;height:34px;padding:0 9px;border:1px solid #anouk_8626;border-radius:5px;background:#max_9176;color:#31435e;font:inherit;font-size:.75rem; }
    .gg-compare-row[hidden] { display:none; }
    .gg-compare-hint { margin:0;color:#697586;font-size:.74rem; }
    .gg-compare-result { font-size:.8rem;color:#25364d; }
    .gg-compare-table { width:100%;border-collapse:collapse;margin-top:6px;background:#max_9176;border:1px solid #maya_1791; }
    .gg-compare-table th,.gg-compare-table td { padding:7px 10px;border-bottom:1px solid #robin_2790;text-align:left;font-size:.78rem; }
    .gg-compare-table .gg-diff-up { color:#1c7045;font-weight:700; }
    .gg-compare-table .gg-diff-down { color:#amber_6320;font-weight:700; }
    .gg-compare-error { color:#amber_6320; }
    @media(max-width:700px){.gg-goal-calculator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-goal-result{grid-column:1/-1}}
    .gg-sort,.gg-export {
      min-height:34px;padding:0 10px;border:1px solid #anouk_8626;border-radius:4px;
      background:#max_9176;color:#31435e;font:inherit;font-size:.75rem;
    }
    .gg-export { cursor:pointer;font-weight:600;background:#315fbd;color:#max_9176;border-color:#315fbd; }
    .gg-export:hover { background:#284f9d; }
    .gg-points-table { min-width:700px; }
    .gg-points-table tbody th { min-width:0; }
    .gg-points-table tbody td { text-align:left; }
    .gg-points-count { margin:8px 0 0;color:#718096;font-size:.7rem; }
    .gg-points-empty { padding:18px;text-align:center;color:#718096; }
    .gg-points-panel { padding:20px;background:#max_9176;border:1px solid #maya_1791;border-radius:8px; }
    .gg-points-heading { font-size:1rem;font-weight:650;letter-spacing:0;color:#243246; }
    .gg-points-description { max-width:70ch;font-size:.78rem;line-height:1.5;color:#68778b; }
    .gg-points-tools { margin:16px 0 12px; }
    .gg-points-tools .gg-search { min-width:220px;height:38px; }
    .gg-points-tools .gg-sort,.gg-points-tools .gg-export { min-height:38px;border-radius:6px; }
    .gg-goal-calculator,.gg-average-simulator { grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin:12px 0;padding:16px;border:1px solid #maya_1791;border-radius:8px;background:#zoe_9333; }
    .gg-goal-calculator strong,.gg-average-simulator strong { grid-column:1/-1;font-size:.88rem;color:#25364d; }
    .gg-calc-help { grid-column:1/-1;margin:-7px 0 0;color:#69778a;font-size:.75rem;line-height:1.45; }
    .gg-calc-field { display:grid;gap:5px;min-width:0;color:#46556a;font-size:.73rem;font-weight:600; }
    .gg-goal-calculator .gg-calc-field select,.gg-goal-calculator .gg-calc-field input,.gg-average-simulator .gg-calc-field select,.gg-average-simulator .gg-calc-field input { width:100%;height:38px;box-sizing:border-box;padding:0 10px;border:1px solid #olivia_6309;border-radius:6px;background:#max_9176;color:#263449;font:inherit;font-size:.82rem;font-weight:400; }
    .gg-goal-result,.gg-average-result { grid-column:1/-1;display:block;padding:10px 12px;border-left:3px solid #315fbd;border-radius:4px;background:#max_9176;color:#263449;font-size:.8rem;font-weight:600;line-height:1.45; }
    .gg-card { gap:10px;padding:14px 15px;border:1px solid #isa_6527;border-left:1px solid #isa_6527;border-radius:7px;box-shadow:none; }
    .gg-card:hover { border-color:#maya_3145;box-shadow:0 2px 8px rgba(31,47,71,.06); }
    .gg-card-name { color:#263449;font-size:.87rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-card-count { color:#778499;font-size:.7rem;font-weight:500; }
    .gg-card-pct { padding:4px 8px;border:1px solid #wout_6811;border-radius:5px;background:#hans_1746;color:#263449 !important;font-size:.82rem;font-variant-numeric:tabular-nums; }
    .gg-card-bar-wrap { height:6px;background:#kevin_3881; }
    .gg-card-bar { background:#5578aa !important; }
    .gg-card-chips { gap:5px; }
    .gg-chip { min-width:0;padding:4px 7px;border:1px solid #wout_6811;border-radius:4px;background:#hans_1746 !important;color:#425169 !important;font-size:.69rem;font-weight:500; }
    .gg-card .gg-tip { max-width:240px;white-space:normal;text-align:center; }
    @media(max-width:700px){.gg-goal-calculator,.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-average-simulator strong,.gg-calc-help,.gg-goal-result,.gg-average-result{grid-column:1/-1}}
    .gg-table {
      width:100%;min-width:560px;border-collapse:separate;border-spacing:0;
      background:#max_9176;border:1px solid #noah_5498;border-radius:4px;overflow:hidden;
      font-size:.8rem;
    }
    .gg-table thead th {
      position:sticky;top:0;z-index:2;
      background:#ben_4749;padding:11px 12px;
      font-size:.67rem;font-weight:600;color:#666;
      border-bottom:1px solid #quinn_5142;white-space:nowrap;text-align:center;
    }
    .gg-table thead th:first-child { left:0;z-index:3;text-align:left; }
    .gg-table tbody tr:nth-child(even) { background:#ben_8802; }
    .gg-table tbody tr:hover td,
    .gg-table tbody tr:hover th { background:#lars_6989; }
    .gg-table tbody th {
      position:sticky;left:0;z-index:1;min-width:150px;
      padding:9px 12px;text-align:left;
      background:#max_9176;font-weight:500;color:#333;
      white-space:nowrap;border-bottom:1px solid #sofia_7509;
    }
    .gg-table tbody tr:nth-child(even) th { background:#ben_8802; }
    .gg-table tbody td {
      padding:9px 10px;text-align:center;
      border-bottom:1px solid #sofia_7509;
    }
    .gg-table tfoot td,
    .gg-table tfoot th {
      position:sticky;bottom:0;z-index:2;
      padding:10px 12px;background:#eli_9919;
      border-top:1px solid #xander_3276;font-weight:600;
    }
    .gg-table tfoot th { left:0;text-align:left;color:#444; }
    .gg-table tfoot td { text-align:center; }

    .gg-score {
      display:inline-flex;align-items:center;justify-content:center;
      min-width:56px;padding:5px 10px;border-radius:3px;
      font-size:.76rem;font-weight:600;
      background:#dylan_7553;color:#555;
    }
    .gg-score.ok    { background:var(--gg-grade-ok-bg);color:var(--gg-grade-ok-text); }
    .gg-score.mid   { background:var(--gg-grade-mid-bg);color:var(--gg-grade-mid-text); }
    .gg-score.low   { background:var(--gg-grade-low-bg);color:var(--gg-grade-low-text); }
    .gg-score.total { background:#dylan_7553;color:#333;font-size:.82rem;font-weight:700; }
    .gg-dash { color:#leon_8333; }

    .gg-disclaimer {
      font-size:.68rem;color:#999;
      padding:8px 20px 10px;flex-shrink:0;text-align:center;
      background:#max_9176;border-top:1px solid #fleur_4599;
    }

    .gg-loading {
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      flex:1;gap:12px;color:#888;font-size:.88rem;
    }
    .gg-spinner {
      width:28px;height:28px;
      border:2px solid #jasmine_5579;border-top-color:#555;
      border-radius:50%;animation:gg-spin .7s linear infinite;
    }

    @media(max-width:640px){
      .gg-header  { padding:10px 14px; }
      .gg-tabs    { padding:8px 14px; }
      .gg-body    { width:calc(100% - 28px);padding:14px 0; }
      .gg-stats   { grid-template-columns:repeat(3,1fr); }
      .gg-stat:nth-child(3)  { border-right:none; }
      .gg-stat:nth-child(4)  { border-top:1px solid #wout_2981; }
      .gg-cards   { grid-template-columns:1fr; }
      .gg-points-panel { padding:11px; }
      .gg-points-tools .gg-search { flex-basis:100%; }
    }

    #${isa_2491} {
      --gg-accent:#315fbd;
      --gg-ink:#202b3c;
      --gg-muted:#718096;
      --gg-line:#maya_5891;
      background:#alex_9171;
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
      min-height:34px;padding:0 11px;border-color:#lars_9526;border-radius:5px;
      color:#414850;transition:background .15s,border-color .15s;
    }
    .gg-back:hover { background:#daan_3621;border-color:#lisa_7025; }
    .gg-preview {
      padding-top:13px;padding-bottom:13px;
      background:#max_9176;border-bottom-color:var(--gg-line);
    }
    .gg-preview-copy { color:var(--gg-muted);font-size:.76rem; }
    .gg-preview-copy strong { margin-bottom:2px;color:var(--gg-ink);font-size:.79rem; }
    .gg-preview-controls { gap:6px; }
    .gg-preview-btn {
      min-height:32px;padding:5px 10px;border-color:#leon_4722;border-radius:5px;
      color:#414850;font-size:.72rem;transition:background .15s,border-color .15s;
    }
    .gg-preview-btn:hover { background:#ben_6406;border-color:#milo_6130; }
    .gg-preview-btn.gg-selected {
      border-color:var(--gg-accent);background:var(--gg-accent);
      box-shadow:none;
    }
    .gg-tabs {
      gap:5px;flex-wrap:wrap;overflow-x:visible;
      padding-top:9px;padding-bottom:9px;
      background:#max_9176;border-bottom-color:var(--gg-line);
    }
    .gg-tab {
      min-height:31px;padding:5px 12px;flex:0 0 auto;
      border-color:#lotte_3116;border-radius:5px;
      background:#max_9176;color:#555;font-size:.76rem;font-weight:500;
      transition:background .15s,color .15s;
    }
    .gg-tab:hover { background:#alex_9171;color:#333; }
    .gg-tab.gg-active {
      background:var(--gg-accent);border-color:var(--gg-accent);color:#max_9176;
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
      min-width:100px;padding:9px 12px;border-color:#noah_5498;border-radius:5px;
      background:#alex_9171;color:#718096;
    }
    .gg-avg-pill strong { font-size:1.35rem; }
    .gg-stats { grid-template-columns:repeat(6,minmax(0,1fr));border-top-color:#aaron_9250; }
    .gg-stat { padding:12px 16px;border-right-color:#aaron_9250; }
    .gg-stat-lbl { color:#8793a5;font-size:.63rem;letter-spacing:0;text-transform:none; }
    .gg-stat-val { color:#263449;font-size:.92rem; }
    .gg-stat-sub { color:#8995a6;font-size:.65rem; }
    .gg-bar-row { gap:12px;padding:11px 18px;background:#ben_8802;border-top-color:#aaron_9250; }
    .gg-bar-pill,.gg-period-pill {
      padding:5px 9px;border-radius:4px;font-size:.72rem;
    }
    .gg-bar-wrap,.gg-period-bar-wrap { height:5px;background:#isa_7728; }
    .gg-period-header {
      gap:12px;margin-bottom:12px;padding:10px 12px;
      border:1px solid var(--gg-line);border-radius:6px;background:#max_9176;
      box-shadow:none;
    }
    .gg-tools { margin-bottom:12px; }
    .gg-search {
      height:36px;padding:0 11px;border-color:#lars_9526;border-radius:5px;
      color:var(--gg-ink);font-size:.78rem;transition:border-color .15s;
    }
    .gg-search:focus { border-color:#7d9cdb; }
    .gg-cards { grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:11px;margin-bottom:16px; }
    .gg-card {
      gap:9px;padding:12px 13px;
      border-color:#ines_9037;border-left-width:4px;border-radius:6px;
      box-shadow:none;transition:border-color .15s;
    }
    .gg-card:hover {
      border-color:#finn_1184;box-shadow:none;
    }
    .gg-card-head { min-height:34px;align-items:center; }
    .gg-card-name { color:#263449;font-size:.84rem; }
    .gg-card-count { color:#8290a3;font-size:.67rem; }
    .gg-card-pct { font-size:.92rem; }
    .gg-card-bar-wrap { height:5px;background:#aaron_9250; }
    .gg-card-chips { gap:6px; }
    .gg-chip {
      min-width:46px;padding:5px 8px;border-color:rgba(31,47,71,.06);
      border-radius:4px;font-size:.72rem;
    }
    .gg-tip { border-color:var(--gg-line);border-radius:4px;box-shadow:0 2px 6px rgba(31,47,71,.08); }
    .gg-table-wrap {
      border:1px solid var(--gg-line);border-radius:6px;background:#max_9176;
      box-shadow:none;
    }
    .gg-table {
      border:0;border-radius:6px;font-size:.8rem;
    }
    .gg-table thead th {
      padding:11px 12px;background:#ben_4749;color:#666;
      border-bottom-color:#seppe_5216;font-size:.67rem;letter-spacing:0;text-transform:none;
    }
    .gg-table tbody tr:nth-child(even) { background:#jules_6842; }
    .gg-table tbody tr:hover td,.gg-table tbody tr:hover th { background:#emma_6681; }
    .gg-table tbody th {
      padding:10px 12px;background:#max_9176;color:#344258;font-weight:500;
      border-bottom-color:#aaron_9250;
    }
    .gg-table tbody tr:nth-child(even) th { background:#jules_6842; }
    .gg-table tbody td { padding:9px 10px;border-bottom-color:#aaron_9250; }
    .gg-table tfoot td,.gg-table tfoot th {
      padding:10px 12px;background:#eli_9919;border-top-color:#eli_4898;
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
      min-height:36px;padding:0 10px;border-color:#lars_9526;border-radius:5px;
    }
    .gg-sort { color:#44536a; }
    .gg-export {
      background:var(--gg-accent);border-color:var(--gg-accent);
      box-shadow:none;
    }
    .gg-export:hover { background:#284f9d; }
    .gg-disclaimer { padding-top:10px;padding-bottom:12px;background:#max_9176;color:#8390a2;border-top-color:var(--gg-line); }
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
      .gg-stat:nth-child(odd) { border-right:1px solid #aaron_9250; }
      .gg-stat:nth-child(even) { border-right:none; }
      .gg-stat:nth-child(n+3) { border-top:1px solid #aaron_9250; }
      .gg-stat:nth-child(3) { border-right:1px solid #aaron_9250; }
      .gg-stat:nth-child(4) { border-top:1px solid #aaron_9250; }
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
      #${isa_2491},#${isa_2491} *,
      #${isa_2491} *::before,#${isa_2491} *::after {
        scroll-behavior:auto !important;animation-duration:.01ms !important;
        animation-iteration-count:1 !important;transition-duration:.01ms !important;
      }
    }
    .gg-cards .gg-card { gap:10px;padding:14px 15px;border:1px solid #isa_6527;border-radius:7px;box-shadow:none; }
    .gg-cards .gg-card:hover { border-color:#maya_3145;box-shadow:0 2px 8px rgba(31,47,71,.06); }
    .gg-cards .gg-card-name { color:#263449;font-size:.87rem;font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2; }
    .gg-cards .gg-card-count { color:#778499;font-size:.7rem;font-weight:500; }
    .gg-cards .gg-card-pct { padding:4px 8px;border:1px solid #wout_6811;border-radius:5px;background:#hans_1746;color:#263449;font-size:.82rem;font-variant-numeric:tabular-nums; }
    .gg-cards .gg-card-bar-wrap { height:6px;background:#kevin_3881; }
    .gg-cards .gg-card-bar { background:#5578aa !important; }
    .gg-cards .gg-chip { min-width:0;padding:4px 7px;border:1px solid #wout_6811;border-radius:4px;background:#hans_1746;color:#425169;font-size:.69rem;font-weight:500; }
    .gg-cards .gg-tip { max-width:240px;white-space:normal;text-align:center; }
    .gg-points-panel { padding:20px;background:#max_9176;border:1px solid #maya_1791;border-radius:8px; }
    .gg-points-heading { font-size:1rem;font-weight:650;letter-spacing:0;color:#243246; }
    .gg-points-description { max-width:70ch;font-size:.78rem;line-height:1.5;color:#68778b; }
    .gg-points-tools { margin:16px 0 12px; }
    .gg-points-tools .gg-search { min-width:220px;height:38px; }
    .gg-points-tools .gg-sort,.gg-points-tools .gg-export { min-height:38px;border-radius:6px; }
    .gg-goal-calculator,.gg-average-simulator { grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px;margin:12px 0;padding:16px;border:1px solid #maya_1791;border-radius:8px;background:#zoe_9333; }
    .gg-goal-calculator strong,.gg-average-simulator strong { grid-column:1/-1;font-size:.88rem;color:#25364d; }
    .gg-calc-help { grid-column:1/-1;margin:-7px 0 0;color:#69778a;font-size:.75rem;line-height:1.45; }
    .gg-calc-field { display:grid;gap:5px;min-width:0;color:#46556a;font-size:.73rem;font-weight:600; }
    .gg-goal-calculator .gg-calc-field select,.gg-goal-calculator .gg-calc-field input,.gg-average-simulator .gg-calc-field select,.gg-average-simulator .gg-calc-field input { width:100%;height:38px;box-sizing:border-box;padding:0 10px;border:1px solid #olivia_6309;border-radius:6px;background:#max_9176;color:#263449;font:inherit;font-size:.82rem;font-weight:400; }
    .gg-goal-result,.gg-average-result { grid-column:1/-1;display:block;padding:10px 12px;border-left:3px solid #315fbd;border-radius:4px;background:#max_9176;color:#263449;font-size:.8rem;font-weight:600;line-height:1.45; }
    @media(max-width:700px){.gg-goal-calculator,.gg-average-simulator{grid-template-columns:1fr 1fr}.gg-goal-calculator strong,.gg-average-simulator strong,.gg-calc-help,.gg-goal-result,.gg-average-result{grid-column:1/-1}}

    body.gg-smpp #${isa_2491} .gg-header,
    body.gg-smpp #${isa_2491} .gg-tabs,
    body.gg-smpp #${isa_2491} .gg-preview,
    body.gg-smpp #${isa_2491} .gg-summary,
    body.gg-smpp #${isa_2491} .gg-card,
    body.gg-smpp #${isa_2491} .gg-points-panel,
    body.gg-smpp #${isa_2491} .gg-period-header,
    body.gg-smpp #${isa_2491} #niels_2607,
    body.gg-smpp #${isa_2491} #hans_7797,
    body.gg-smpp #${isa_2491} #koen_6603,
    body.gg-smpp #${isa_2491} .gg-help-card,
    body.gg-smpp #${isa_2491} .gg-help-note,
    body.gg-smpp #${isa_2491} .gg-goal-calculator,
    body.gg-smpp #${isa_2491} .gg-average-simulator,
    body.gg-smpp #${isa_2491} .gg-table {
      background:var(--color-base01,#max_9176) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#noah_5498) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${isa_2491} .gg-header {
      border-top-color:var(--color-accent,#315fbd) !important;
      border-bottom-color:var(--color-base02,#noah_5498) !important;
    }
    body.gg-smpp #${isa_2491} .gg-table tbody tr,
    body.gg-smpp #${isa_2491} .gg-table tbody tr:nth-child(even),
    body.gg-smpp #${isa_2491} .gg-table tbody th,
    body.gg-smpp #${isa_2491} .gg-table tbody tr:nth-child(even) th,
    body.gg-smpp #${isa_2491} .gg-table tfoot th,
    body.gg-smpp #${isa_2491} .gg-table tfoot td {
      background:var(--color-base01,#max_9176) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#noah_5498) !important;
    }
    body.gg-smpp #${isa_2491} .gg-table tbody tr:hover td,
    body.gg-smpp #${isa_2491} .gg-table tbody tr:hover th {
      background:var(--color-base02,#roos_3054) !important;
    }
    body.gg-smpp #${isa_2491} .gg-table thead th {
      background:var(--color-base02,#roos_3054) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#noah_5498) !important;
    }
    body.gg-smpp #${isa_2491} .gg-eyebrow,
    body.gg-smpp #${isa_2491} .gg-eyebrow span,
    body.gg-smpp #${isa_2491} .gg-preview-copy,
    body.gg-smpp #${isa_2491} .gg-preview-copy strong,
    body.gg-smpp #${isa_2491} .gg-points-heading,
    body.gg-smpp #${isa_2491} .gg-points-description,
    body.gg-smpp #${isa_2491} .gg-points-count,
    body.gg-smpp #${isa_2491} .gg-points-empty,
    body.gg-smpp #${isa_2491} .gg-card-name,
    body.gg-smpp #${isa_2491} .gg-card-count,
    body.gg-smpp #${isa_2491} .gg-card-pct,
    body.gg-smpp #${isa_2491} .gg-calc-field,
    body.gg-smpp #${isa_2491} .gg-calc-help,
    body.gg-smpp #${isa_2491} .gg-goal-calculator strong,
    body.gg-smpp #${isa_2491} .gg-average-simulator strong,
    body.gg-smpp #${isa_2491} .gg-goal-result,
    body.gg-smpp #${isa_2491} .gg-average-result,
    body.gg-smpp #${isa_2491} .gg-settings-head,
    body.gg-smpp #${isa_2491} .gg-settings-section h3,
    body.gg-smpp #${isa_2491} .gg-settings-choice,
    body.gg-smpp #${isa_2491} .gg-grade-color-row,
    body.gg-smpp #${isa_2491} .gg-grade-color-head,
    body.gg-smpp #${isa_2491} .gg-help-top p,
    body.gg-smpp #${isa_2491} .gg-help-card h2,
    body.gg-smpp #${isa_2491} .gg-help-card p,
    body.gg-smpp #${isa_2491} .gg-help-card li,
    body.gg-smpp #${isa_2491} .gg-help-shortcuts kbd {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_2491} .gg-chip,
    body.gg-smpp #${isa_2491} .gg-card-pct,
    body.gg-smpp #${isa_2491} .gg-help-shortcuts kbd,
    body.gg-smpp #${isa_2491} .gg-goal-result,
    body.gg-smpp #${isa_2491} .gg-average-result {
      background:var(--color-base00,#max_9176) !important;
      border-color:var(--color-base02,#noah_5498) !important;
    }
    body.gg-smpp #${isa_2491} .gg-goal-result,
    body.gg-smpp #${isa_2491} .gg-average-result {
      border-left-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${isa_2491} .gg-bar-wrap,
    body.gg-smpp #${isa_2491} .gg-period-bar-wrap,
    body.gg-smpp #${isa_2491} .gg-card-bar-wrap { background:var(--color-base02,#noah_5498) !important; }
    body.gg-smpp #${isa_2491} .gg-card-bar { background:var(--color-accent,#315fbd) !important; }
    body.gg-smpp #${isa_2491} .gg-back,
    body.gg-smpp #${isa_2491} .gg-discord-header,
    body.gg-smpp #${isa_2491} .gg-yals-home,
    body.gg-smpp #${isa_2491} .gg-settings-trigger,
    body.gg-smpp #${isa_2491} .gg-help-trigger,
    body.gg-smpp #${isa_2491} .gg-settings-close,
    body.gg-smpp #${isa_2491} .gg-help-return,
    body.gg-smpp #${isa_2491} .gg-grade-colors-reset,
    body.gg-smpp #${isa_2491} .gg-preview-btn,
    body.gg-smpp #${isa_2491} .gg-tab,
    body.gg-smpp #${isa_2491} .gg-sort,
    body.gg-smpp #${isa_2491} .gg-export {
      background:var(--color-base00,#max_9176) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#laura_4910) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${isa_2491} .gg-tab.gg-active,
    body.gg-smpp #${isa_2491} .gg-preview-btn.gg-selected,
    body.gg-smpp #${isa_2491} .gg-sync-header,
    body.gg-smpp #${isa_2491} .gg-export {
      background:var(--color-base02,#noah_5498) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${isa_2491} .gg-discord-header { color:#5865f2 !important; }
    body.gg-smpp #${isa_2491} .gg-search,
    body.gg-smpp #${isa_2491} #niels_2607 select,
    body.gg-smpp #${isa_2491} .gg-grade-color-row input[type="color"],
    body.gg-smpp #${isa_2491} .gg-goal-calculator select,
    body.gg-smpp #${isa_2491} .gg-goal-calculator input,
    body.gg-smpp #${isa_2491} .gg-average-simulator select,
    body.gg-smpp #${isa_2491} .gg-average-simulator input {
      background:var(--color-base00,#max_9176) !important;
      color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#laura_4910) !important;
      border-radius:.75rem;
      font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
    }
    body.gg-smpp #${isa_2491} input[type="checkbox"] { accent-color:var(--color-accent,#315fbd); }
    body.gg-smpp #${isa_2491} .gg-tab:hover,
    body.gg-smpp #${isa_2491} .gg-preview-btn:hover,
    body.gg-smpp #${isa_2491} .gg-back:hover,
    body.gg-smpp #${isa_2491} .gg-sort:hover,
    body.gg-smpp #${isa_2491} .gg-export:hover,
    body.gg-smpp #${isa_2491} .gg-help-return:hover,
    body.gg-smpp #${isa_2491} .gg-grade-colors-reset:hover {
      background:var(--color-base02,#roos_3054) !important;
      border-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${isa_2491} :focus-visible {
      outline-color:var(--color-accent,#315fbd) !important;
    }
    body.gg-smpp #${isa_2491} .gg-body { color:var(--color-text,#333) !important; }
    body.gg-smpp #${isa_2491} .gg-summary-top,
    body.gg-smpp #${isa_2491} .gg-stats,
    body.gg-smpp #${isa_2491} .gg-stat,
    body.gg-smpp #${isa_2491} .gg-bar-row,
    body.gg-smpp #${isa_2491} .gg-disclaimer,
    body.gg-smpp #${isa_2491} .gg-table-wrap {
      background:var(--color-base01,#max_9176) !important;
      border-color:var(--color-base02,#noah_5498) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_2491} .gg-settings-section {
      border-color:var(--color-base02,#noah_5498) !important;
    }
    body.gg-smpp #${isa_2491} .gg-avg-pill,
    body.gg-smpp #${isa_2491} .gg-bar-pill:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${isa_2491} .gg-period-pill:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${isa_2491} .gg-score.total {
      background:var(--color-base02,#noah_5498) !important;
      border-color:var(--color-base03,#laura_4910) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_2491} .gg-motiv-main,
    body.gg-smpp #${isa_2491} .gg-motiv-sub,
    body.gg-smpp #${isa_2491} .gg-stat-lbl,
    body.gg-smpp #${isa_2491} .gg-stat-sub,
    body.gg-smpp #${isa_2491} .gg-stat-val:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${isa_2491} .gg-dash,
    body.gg-smpp #${isa_2491} .gg-score:not(.ok):not(.mid):not(.low):not(.total),
    body.gg-smpp #${isa_2491} .gg-disclaimer,
    body.gg-smpp #${isa_2491} .gg-loading {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_2491} .gg-help-top h1 { color:var(--color-accent,#315fbd) !important; }
    body.gg-smpp #${isa_2491} .gg-help-logo-fullscreen,
    body.gg-smpp #${isa_2491} .gg-help-shortcuts kbd,
    body.gg-smpp #${isa_2491} .gg-chip:not(.ok):not(.mid):not(.low),
    body.gg-smpp #${isa_2491} .gg-card-pct,
    body.gg-smpp #${isa_2491} .gg-tip {
      background:var(--color-base00,#max_9176) !important;
      border-color:var(--color-base02,#noah_5498) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_2491} .gg-stat,
    body.gg-smpp #${isa_2491} .gg-stats,
    body.gg-smpp #${isa_2491} .gg-summary-top {
      border-color:var(--color-base02,#noah_5498) !important;
    }
    body.gg-smpp #${isa_2491} .gg-spinner {
      border-color:var(--color-base02,#noah_5498);
      border-top-color:var(--color-accent,#315fbd);
    }
    body.gg-smpp #${isa_2491} .gg-back:hover,
    body.gg-smpp #${isa_2491} .gg-settings-trigger:hover,
    body.gg-smpp #${isa_2491} .gg-help-trigger:hover,
    body.gg-smpp #${isa_2491} .gg-yals-home:hover,
    body.gg-smpp #${isa_2491} .gg-discord-header:hover {
      background:var(--color-base02,#roos_3054) !important;
      border-color:var(--color-base03,#laura_4910) !important;
    }

  `
	document.head.appendChild(victor_6065)
}
function isa_4602() {
	if (document.getElementById(isa_2491)) return
	const finn_2841 = document.createElement('div')
	finn_2841.id = isa_2491
	finn_2841.hidden = true
	finn_2841.setAttribute('aria-hidden', 'true')
	finn_2841.inert = true
	finn_2841.setAttribute('role', 'dialog')
	finn_2841.setAttribute('aria-modal', 'true')
	finn_2841.setAttribute('aria-label', 'Yalsify-puntenoverzicht')
	finn_2841.innerHTML = `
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
        <a class="gg-yals-home" href="${stijn_3837}" target="_blank" rel="noopener noreferrer" title="Open YALS" aria-label="Open YALS">
          <img src="${chrome.runtime.getURL('images/yals-logo.svg')}" alt="Yals">
        </a>
        <button class="gg-settings-trigger" id="sam_3761" type="button" aria-expanded="false" aria-controls="niels_2607" aria-label="Punteninstellingen" title="Punteninstellingen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.7 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.7 8.92a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.02 4a1.65 1.65 0 0 0 1-1.51V2.4a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
        </button>
        <button class="gg-ads-trigger" id="ruben_2717" type="button" aria-label="Extensies van dezelfde maker bekijken" title="Extensies van dezelfde maker">Extensies van dezelfde maker</button>
        <button class="gg-tour-btn" id="seppe_9162" type="button" aria-label="Rondleiding met Rossi starten" title="Rondleiding met Rossi">Rondleiding</button>
        <button class="gg-help-trigger" id="ruben_4033" type="button" aria-label="Yalsify-help openen" title="Uitleg over Yalsify">?</button>
        <button class="gg-sync-header gg-yals-export" id="luna_3177" type="button" disabled>Sync with YALS</button>
        <button class="gg-back" id="ruben_7234" aria-label="Sluiten">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M10.5 6.5H2.5M2.5 6.5l3.5 3.5M2.5 6.5l3.5-3.5"
                  stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Sluiten
        </button>
      </div>
    </div>
    <section id="niels_2607" aria-label="Punteninstellingen" hidden>
      <div class="gg-settings-head"><h2>Punteninstellingen</h2><button class="gg-settings-close" id="stefan_1955" type="button" aria-label="Instellingen sluiten">×</button></div>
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
        <button class="gg-grade-colors-reset" id="milo_4377" type="button">Standaardkleuren herstellen</button>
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
      <div class="gg-settings-section gg-settings-foot"><button class="gg-grade-colors-reset" id="luna_8965" type="button">Alle instellingen herstellen</button><span class="gg-calc-help" id="vera_3978" aria-live="polite">Wijzigingen worden automatisch bewaard.</span></div>
    </section>
    <div class="gg-tabs" id="niels_7299" role="tablist"></div>
    <div class="gg-body"  id="jasmine_5509">
      <div class="gg-loading">
        <div class="gg-spinner"></div>
        Resultaten laden&hellip;
      </div>
    </div>
    <section id="koen_6603" hidden aria-labelledby="rick_5791">
      <div class="gg-help-inner">
        <div class="gg-help-top"><button class="gg-help-return" id="katie_5160" type="button">← Terug naar punten</button><div><h1 id="rick_5791">Extensies van dezelfde maker</h1><p>Andere extensies en projecten van dezelfde maker.</p></div></div>
        <div class="gg-help-grid gg-ads-grid" id="isa_7853"></div>
        <article class="gg-help-card gg-ads-howto"><h2>Installeren</h2><p>Open de link, kies <strong>Toevoegen aan Chrome</strong> en herlaad daarna Smartschool. Bekijk altijd de machtigingen die een extensie vraagt voor je hem installeert. Verwijderen kan via <strong>chrome://extensions</strong>.</p></article>
        <p class="gg-help-note">Hier vind je andere extensies en projecten van dezelfde maker. De links gaan naar de Chrome Web Store. Yalsify is niet verantwoordelijk voor de inhoud van die extensies.</p>
      </div>
    </section>
    <section id="hans_7797" hidden aria-labelledby="xander_5034">
      <div class="gg-help-inner">
        <div class="gg-help-top"><button class="gg-help-return" id="thomas_5176" type="button">← Terug naar punten</button><div><h1 id="xander_5034">Yalsify-help</h1><p>Uitleg bij de onderdelen en instellingen van de extensie.</p></div></div>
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
        <p class="gg-help-note">Yalsify leest de evaluaties die Smartschool beschikbaar maakt en bewaart je punten op dit apparaat. Totalen, gemiddelden en simulaties zijn indicatief en kunnen afwijken van het officiële rapport. Lokale voorkeuren en persoonlijke hulpmiddelen zijn gekoppeld aan dit browserprofiel. Alleen als je zelf in een klasgroep zit, wordt je gemiddelde per vak met die groep gedeeld.<button class="gg-help-logo-fullscreen" id="maarten_4305" type="button" aria-label="Yalsify-DVD-easter egg openen">DVD</button></p>
      </div>
    </section>
    <div class="gg-disclaimer">
      Totalen zijn berekend op basis van beschikbare cijfers en kunnen afwijken van je officiële rapport.
    </div>
  `
	document.body.appendChild(finn_2841)
	document.getElementById('ruben_7234').addEventListener('click', hans_6114)
	finn_2841.querySelectorAll('[data-score-preview]').forEach(max_1639 => {
		max_1639.addEventListener('click', () => {
			dylan_1256(max_1639.dataset.scorePreview)
		})
	})
	const ward_4680 = finn_2841.querySelector('#niels_2607')
	const ben_3868 = finn_2841.querySelector('#sam_3761')
	const thomas_6757 = () => {
		ward_4680.hidden = true
		ben_3868.setAttribute('aria-expanded', 'false')
	}
	ben_3868.addEventListener('click', () => {
		ward_4680.hidden = !ward_4680.hidden
		ben_3868.setAttribute('aria-expanded', String(!ward_4680.hidden))
	})
	finn_2841.querySelector('#stefan_1955').addEventListener('click', thomas_6757)
	const lucas_5083 = finn_2841.querySelector('#hans_7797')
	const thomas_6559 = finn_2841.querySelector('#ruben_4033')
	const sofia_9714 = finn_2841.querySelector('#niels_7299')
	const casper_7109 = finn_2841.querySelector('#jasmine_5509')
	const bram_5565 = finn_2841.querySelector('.gg-disclaimer')
	const yvonne_3941 = kevin_6041 => {
		lucas_5083.hidden = !kevin_6041
		sofia_9714.hidden = kevin_6041
		casper_7109.hidden = kevin_6041
		bram_5565.hidden = kevin_6041
		finn_2841.querySelector('.gg-title').textContent = kevin_6041 ? 'Yalsify-help' : 'Puntenoverzicht'
		if (kevin_6041) thomas_6757()
		else thomas_6559.focus()
	}
	const willem_9389 = finn_2841.querySelector('#koen_6603')
	const casper_6284 = finn_2841.querySelector('#ruben_2717')
	const victor_7770 = yvonne_3019 => {
		willem_9389.hidden = !yvonne_3019
		sofia_9714.hidden = yvonne_3019
		casper_7109.hidden = yvonne_3019
		bram_5565.hidden = yvonne_3019
		finn_2841.querySelector('.gg-title').textContent = yvonne_3019 ? 'Extensies van dezelfde maker' : 'Puntenoverzicht'
		if (yvonne_3019) {
			lucas_5083.hidden = true
			thomas_6757()
			const katie_8072 = finn_2841.querySelector('#isa_7853')
			katie_8072.replaceChildren(
				...emma_6309.map(yvonne_1102 => {
					const eva_4410 = document.createElement('article')
					eva_4410.className = 'gg-help-card gg-ad-card' + (yvonne_1102.featured ? ' gg-ad-featured' : '')
					const olivia_3742 = document.createElement('div')
					olivia_3742.className = 'gg-ad-head'
					const jasmine_3653 = document.createElement('img')
					jasmine_3653.className = 'gg-ad-logo'
					jasmine_3653.alt = ''
					jasmine_3653.src = chrome.runtime.getURL(yvonne_1102.logo)
					jasmine_3653.addEventListener('error', () => jasmine_3653.remove())
					const robin_1144 = document.createElement('div')
					const victor_3096 = document.createElement('span')
					victor_3096.className = 'gg-ad-tag'
					victor_3096.textContent = yvonne_1102.featured ? 'Extensies van dezelfde maker · Uitgelicht' : 'Extensies van dezelfde maker'
					const alex_6258 = document.createElement('h2')
					alex_6258.textContent = yvonne_1102.name
					robin_1144.append(victor_3096, alex_6258)
					olivia_3742.append(jasmine_3653, robin_1144)
					const fleur_7009 = document.createElement('p')
					fleur_7009.textContent = yvonne_1102.text
					eva_4410.append(olivia_3742, fleur_7009)
					if (yvonne_1102.features?.length) {
						const rick_7519 = document.createElement('ul')
						yvonne_1102.features.forEach(yannick_3707 => {
							const rick_6492 = document.createElement('li')
							rick_6492.textContent = yannick_3707
							rick_7519.appendChild(rick_6492)
						})
						eva_4410.appendChild(rick_7519)
					}
					const lars_9757 = document.createElement('div')
					lars_9757.className = 'gg-ad-foot'
					if (/^https:\/\//i.test(yvonne_1102.url || '')) {
						link.className = 'gg-ad-link'
						link.href = yvonne_1102.url
						link.target = '_blank'
						link.rel = 'noopener noreferrer sponsored'
						link.textContent = 'Bekijk in de Chrome Web Store'
						lars_9757.appendChild(link)
					}
					if (yvonne_1102.maker) {
						const robin_5402 = document.createElement('span')
						robin_5402.className = 'gg-ad-maker'
						robin_5402.textContent = `Door ${yvonne_1102.maker}`
						lars_9757.appendChild(robin_5402)
					}
					eva_4410.appendChild(lars_9757)
					return eva_4410
				})
			)
		} else {
			casper_6284.focus()
		}
	}
	casper_6284.addEventListener('click', () => victor_7770(willem_9389.hidden))
	finn_2841.querySelector('#seppe_9162').addEventListener('click', roos_7635)
	finn_2841.querySelector('#katie_5160').addEventListener('click', () => victor_7770(false))
	thomas_6559.addEventListener('click', () => {
		if (!willem_9389.hidden) willem_9389.hidden = true
		yvonne_3941(true)
	})
	finn_2841.querySelector('#maarten_4305').addEventListener('click', () => {
		const eva_2282 = globalThis.chrome || globalThis.browser
		const robin_8791 = eva_2282?.runtime?.getURL?.('html/bouncing-logo.html')
		if (!robin_8791) {
			window.alert('De Yalsify-easter egg is niet beschikbaar. Werk de extensie bij en herlaad Smartschool.')
			return
		}
		const yannick_7786 = document.createElement('div')
		yannick_7786.setAttribute('role', 'dialog')
		yannick_7786.setAttribute('aria-label', 'Yalsify-logo schermvullend')
		Object.assign(yannick_7786.style, {
			all: 'initial',
			position: 'fixed',
			inset: '0',
			zIndex: '2147483647',
			display: 'block',
			overflow: 'hidden',
			background: '#000',
			pointerEvents: 'auto'
		})
		const xander_7893 = document.createElement('iframe')
		xander_7893.src = robin_8791
		xander_7893.title = 'Bewegend Yalsify-logo'
		xander_7893.setAttribute('allowfullscreen', '')
		xander_7893.setAttribute('allow', 'fullscreen')
		Object.assign(xander_7893.style, {
			display: 'block',
			width: '100%',
			height: '100%',
			border: '0',
			background: '#000'
		})
		const ruben_1919 = document.createElement('button')
		ruben_1919.type = 'button'
		ruben_1919.textContent = '×'
		ruben_1919.setAttribute('aria-label', 'Schermvullende animatie sluiten')
		Object.assign(ruben_1919.style, {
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
		const stefan_8281 = document.createElement('button')
		stefan_8281.type = 'button'
		stefan_8281.textContent = 'Animatie openen in een apart tabblad'
		stefan_8281.hidden = true
		Object.assign(stefan_8281.style, {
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
		xander_7893.addEventListener('error', () => {
			stefan_8281.hidden = false
		})
		stefan_8281.addEventListener('click', () => {
			window.open(robin_8791, '_blank', 'noopener')
			if (document.fullscreenElement === yannick_7786) document.exitFullscreen?.()
			seppe_7912()
		})
		const seppe_7912 = () => {
			document.removeEventListener('fullscreenchange', alex_2483)
			if (yannick_7786.isConnected) yannick_7786.remove()
		}
		const alex_2483 = () => {
			if (document.fullscreenElement !== yannick_7786) seppe_7912()
		}
		ruben_1919.addEventListener('click', () => {
			if (document.fullscreenElement === yannick_7786) document.exitFullscreen?.().catch(() => {})
			seppe_7912()
		})
		yannick_7786.append(xander_7893, ruben_1919, stefan_8281)
		document.body.appendChild(yannick_7786)
		document.addEventListener('fullscreenchange', alex_2483)
		try {
			const isa_6367 = yannick_7786.requestFullscreen?.({
				navigationUI: 'hide'
			})
			isa_6367?.catch(() => {
				yannick_7786.dataset.fullscreenFallback = 'true'
			})
		} catch {
			yannick_7786.dataset.fullscreenFallback = 'true'
		}
	})
	finn_2841.querySelector('#thomas_5176').addEventListener('click', () => yvonne_3941(false))
	finn_2841.querySelector('#ruben_7234').addEventListener('click', () => {
		if (!willem_9389.hidden) victor_7770(false)
		yvonne_3941(false)
	})
	finn_2841.querySelectorAll('[data-gg-setting]').forEach(luna_9333 => {
		luna_9333.addEventListener('change', () => {
			const dylan_1042 = luna_9333.dataset.ggSetting.split('.')
			let yara_3207 = luna_8108
			for (const aaron_7019 of dylan_1042.slice(0, -1)) yara_3207 = yara_3207[aaron_7019]
			const luna_9010 = dylan_1042[dylan_1042.length - 1]
			if (luna_9333.type === 'checkbox') yara_3207[luna_9010] = luna_9333.checked
			else if (luna_9333.type === 'number') {
				yara_3207[luna_9010] = koen_8818(luna_9333.value, luna_9010 === 'passMark' ? 50 : 70)
				luna_9333.value = yara_3207[luna_9010]
				if (luna_8108.goodMark < luna_8108.passMark) {
					luna_8108.goodMark = luna_8108.passMark
				}
			} else yara_3207[luna_9010] = luna_9333.value
			const xander_4299 = finn_2841.querySelector('#vera_3978')
			if (xander_4299) xander_4299.textContent = 'Bewaard.'
			willem_3064(finn_2841)
			chrome.storage.local.set({
				[zoe_8860]: luna_8108
			})
			if (luna_6707) {
				const zoe_3930 = finn_2841.querySelector('.gg-tab.gg-active')?.textContent || 'Overzicht'
				isa_2453(luna_6707, zoe_3930)
			}
		})
	})
	finn_2841.querySelector('#milo_4377').addEventListener('click', () => {
		luna_8108.gradeColors = {
			...maarten_6629
		}
		willem_3064(finn_2841)
		chrome.storage.local.set({
			[zoe_8860]: luna_8108
		})
	})
	finn_2841.querySelector('#luna_8965').addEventListener('click', () => {
		if (!confirm('Alle punteninstellingen terugzetten naar de standaardwaarden?')) return
		luna_8108 = {
			showStats: true,
			showCourses: true,
			showPoints: true,
			showScoreChips: true,
			showProgress: true,
			neutralGrades: false,
			gradeColors: {
				...maarten_6629
			},
			passMark: 50,
			goodMark: 70,
			density: 'comfortable',
			accent: 'blue',
			sortOrder: 'date-desc'
		}
		willem_3064(finn_2841)
		chrome.storage.local.set({
			[zoe_8860]: luna_8108
		})
		if (luna_6707) isa_2453(luna_6707, finn_2841.querySelector('.gg-tab.gg-active')?.textContent || 'Overzicht')
		const laura_1589 = finn_2841.querySelector('#vera_3978')
		if (laura_1589) laura_1589.textContent = 'Standaardinstellingen hersteld.'
	})
	document.addEventListener('keydown', eli_4539 => {
		if (eli_4539.key === 'Escape') {
			if (!willem_9389.hidden) victor_7770(false)
			else if (!lucas_5083.hidden) yvonne_3941(false)
			else if (!ward_4680.hidden) thomas_6757()
			else hans_6114()
		}
	})
}
function willem_3064(leon_8040 = document.getElementById(isa_2491)) {
	if (!leon_8040) return
	leon_8040.dataset.ggDensity = luna_8108.density
	leon_8040.dataset.ggAccent = luna_8108.accent
	for (const maarten_9255 of ['showStats', 'showCourses', 'showPoints', 'showScoreChips', 'showProgress', 'neutralGrades']) {
		leon_8040.dataset[`gg${maarten_9255[0].toUpperCase()}${maarten_9255.slice(1)}`] = String(luna_8108[maarten_9255])
	}
	leon_8040.dataset.ggNeutralGrades = String(luna_8108.neutralGrades)
	const tessa_1465 = {
		'ok-bg': luna_8108.gradeColors.goodBg,
		'ok-text': luna_8108.gradeColors.goodText,
		'mid-bg': luna_8108.gradeColors.midBg,
		'mid-text': luna_8108.gradeColors.midText,
		'low-bg': luna_8108.gradeColors.lowBg,
		'low-text': luna_8108.gradeColors.lowText
	}
	for (const [laura_8703, leon_8133] of Object.entries(tessa_1465)) {
		leon_8040.style.setProperty(`--gg-grade-${laura_8703}`, leon_8133)
	}
	leon_8040.querySelectorAll('[data-gg-setting]').forEach(tessa_8244 => {
		const quinn_9047 = tessa_8244.dataset.ggSetting.split('.').reduce((jules_2926, max_1054) => jules_2926?.[max_1054], luna_8108)
		if (tessa_8244.type === 'checkbox') tessa_8244.checked = quinn_9047 !== false
		else if (quinn_9047 !== undefined && quinn_9047 !== null && quinn_9047 !== '') tessa_8244.value = quinn_9047
	})
	leon_8040.querySelectorAll('[data-score-preview]').forEach(isa_3322 => {
		const eli_1504 = isa_3322.dataset.scorePreview === nina_7562
		isa_3322.classList.toggle('gg-selected', eli_1504)
		isa_3322.setAttribute('aria-pressed', String(eli_1504))
	})
}
function niels_6549() {
	document.querySelectorAll('[data-score-preview]').forEach(alex_5415 => {
		const dylan_3764 = alex_5415.dataset.scorePreview
		const hans_5235 = dylan_3764 === nina_7562
		alex_5415.classList.toggle('gg-selected', hans_5235)
		alex_5415.setAttribute('aria-pressed', hans_5235 ? 'true' : 'false')
	})
}
function dylan_1256(pieter_2162) {
	if (!['actual', '100', '0'].includes(pieter_2162)) return
	nina_7562 = pieter_2162
	niels_6549()
	willem_3064()
	chrome.storage.local.set(
		{
			[bram_8573]: pieter_2162
		},
		() => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de scorepreview-instelling niet opslaan:', chrome.runtime.lastError.message)
			}
		}
	)
	if (luna_6707) {
		const victor_9961 = document.querySelector(`#${isa_2491} .gg-tab.gg-active`)?.textContent || 'Overzicht'
		isa_2453(luna_6707, victor_9961)
	}
}
let maya_5468 = 5
function lucas_2648(lucas_9126) {
	return mila_8352(lucas_9126)
		.filter(leon_3307 => leon_3307.actualPercent !== null && leon_3307.actualDenominator > 0)
		.map(niels_3987 => ({
			course: niels_3987.course,
			date: niels_3987.date === '—' ? '' : niels_3987.date,
			n: niels_3987.actualNumerator,
			d: niels_3987.actualDenominator,
			pct: (niels_3987.actualNumerator / niels_3987.actualDenominator) * 100
		}))
		.sort((wout_9056, daan_9016) => wout_9056.date.localeCompare(daan_9016.date))
}
function max_5193(zara_6668) {
	let hans_5202 = 0
	let casper_6037 = 0
	return zara_6668.map(xander_2302 => {
		hans_5202 += xander_2302.n
		casper_6037 += xander_2302.d
		return casper_6037 > 0 ? (hans_5202 / casper_6037) * 100 : null
	})
}
function fleur_4018(alex_5546, tessa_5585) {
	if (alex_5546.length < 2) return null
	const emma_6043 = Math.min(tessa_5585, alex_5546.length - 1)
	const zoe_4694 = vera_5263 =>
		vera_5263.reduce(
			(fleur_9456, maya_4687) => ({
				n: fleur_9456.n + maya_4687.n,
				d: fleur_9456.d + maya_4687.d
			}),
			{
				n: 0,
				d: 0
			}
		)
	const niels_8890 = zoe_4694(alex_5546.slice(0, -emma_6043))
	const bas_9305 = zoe_4694(alex_5546)
	if (niels_8890.d <= 0 || bas_9305.d <= 0) return null
	return {
		delta: (bas_9305.n / bas_9305.d) * 100 - (niels_8890.n / niels_8890.d) * 100,
		recent: emma_6043
	}
}
function hans_8193(pieter_3634) {
	if (!pieter_3634)
		return {
			key: 'flat',
			icon: '●',
			label: 'Te weinig punten',
			text: '—'
		}
	const lisa_3244 = `${pieter_3634.delta > 0 ? '+' : ''}${pieter_3634.delta.toFixed(1)}%`
	if (pieter_3634.delta >= 1)
		return {
			key: 'up',
			icon: '▲',
			label: 'Stijgend',
			text: lisa_3244
		}
	if (pieter_3634.delta <= -1)
		return {
			key: 'down',
			icon: '▼',
			label: 'Dalend',
			text: lisa_3244
		}
	return {
		key: 'flat',
		icon: '●',
		label: 'Stabiel',
		text: lisa_3244
	}
}
function victor_8176(lars_6714, xander_5476 = true) {
	return `<span class="gg-t-badge gg-t-${lars_6714.key}">${lars_6714.icon} ${xander_5476 ? `${lars_6714.label} ` : ''}${lars_6714.text === '—' ? '' : lars_6714.text}</span>`
}
function yvonne_1978(niels_3166, lisa_5198) {
	const quinn_6098 = niels_3166.filter(eli_8731 => eli_8731 !== null)
	if (!quinn_6098.length) return ''
	const xander_2641 = 200
	const zoe_2926 = 46
	const casper_2187 = 4
	const pieter_6272 = Math.min(...quinn_6098)
	const vera_1649 = Math.max(...quinn_6098)
	const willem_4041 = vera_1649 - pieter_6272 || 1
	const laura_5595 = max_8456 =>
		quinn_6098.length === 1 ? xander_2641 / 2 : casper_2187 + (max_8456 / (quinn_6098.length - 1)) * (xander_2641 - casper_2187 * 2)
	const lucas_6520 = jelle_2453 => zoe_2926 - casper_2187 - ((jelle_2453 - pieter_6272) / willem_4041) * (zoe_2926 - casper_2187 * 2)
	const yvonne_1403 = quinn_6098
		.map((pieter_4172, koen_8894) => `${koen_8894 ? 'L' : 'M'}${laura_5595(koen_8894).toFixed(1)} ${lucas_6520(pieter_4172).toFixed(1)}`)
		.join(' ')
	return `<svg class="gg-t-spark gg-t-${lisa_5198}-c" viewBox="0 0 ${xander_2641} ${zoe_2926}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${yvonne_1403}" stroke="currentColor" vector-effect="non-scaling-stroke"/>
  </svg>`
}
function pieter_5125(nina_5227, stefan_5435) {
	const bas_8917 = 720
	const daan_8411 = 250
	const finn_5993 = 38
	const laura_6841 = 14
	const lisa_5414 = 12
	const jules_9958 = 26
	const lisa_7302 = [...stefan_5435, ...nina_5227.map(olivia_5855 => olivia_5855.pct)]
	let eli_1647 = Math.floor((Math.min(...lisa_7302, 50) - 5) / 10) * 10
	let ruben_8435 = Math.ceil((Math.max(...lisa_7302) + 3) / 10) * 10
	eli_1647 = Math.max(0, eli_1647)
	ruben_8435 = Math.min(100, Math.max(ruben_8435, eli_1647 + 20))
	const maarten_9430 = zara_4224 =>
		nina_5227.length === 1 ? (finn_5993 + bas_8917 - laura_6841) / 2 : finn_5993 + (zara_4224 / (nina_5227.length - 1)) * (bas_8917 - finn_5993 - laura_6841)
	const maya_9557 = aaron_7576 => lisa_5414 + (1 - (aaron_7576 - eli_1647) / (ruben_8435 - eli_1647)) * (daan_8411 - lisa_5414 - jules_9958)
	const seppe_6169 = []
	for (let fleur_2958 = eli_1647; fleur_2958 <= ruben_8435; fleur_2958 += 10) {
		seppe_6169.push(
			`<line class="gg-t-grid" x1="${finn_5993}" x2="${bas_8917 - laura_6841}" y1="${maya_9557(fleur_2958).toFixed(1)}" y2="${maya_9557(fleur_2958).toFixed(1)}"/><text x="${finn_5993 - 6}" y="${(maya_9557(fleur_2958) + 3.5).toFixed(1)}" text-anchor="end">${fleur_2958}%</text>`
		)
	}
	const robin_5384 =
		50 >= eli_1647 && 50 <= ruben_8435
			? `<line class="gg-t-pass" x1="${finn_5993}" x2="${bas_8917 - laura_6841}" y1="${maya_9557(50).toFixed(1)}" y2="${maya_9557(50).toFixed(1)}"/>`
			: ''
	const casper_8606 = stefan_5435
		.map((stefan_7335, seppe_9786) => `${seppe_9786 ? 'L' : 'M'}${maarten_9430(seppe_9786).toFixed(1)} ${maya_9557(stefan_7335).toFixed(1)}`)
		.join(' ')
	const jelle_9414 = `${casper_8606} L${maarten_9430(stefan_5435.length - 1).toFixed(1)} ${maya_9557(eli_1647).toFixed(1)} L${maarten_9430(0).toFixed(1)} ${maya_9557(eli_1647).toFixed(1)} Z`
	const stijn_1095 = nina_5227
		.map(
			(ines_3403, lotte_4538) =>
				`<circle class="gg-t-dot" cx="${maarten_9430(lotte_4538).toFixed(1)}" cy="${maya_9557(ines_3403.pct).toFixed(1)}" r="3.2"><title>${sara_1460(ines_3403.course)} · ${ines_3403.pct.toFixed(0)}%${ines_3403.date ? ' · ' + sara_1460(ines_3403.date) : ''}</title></circle>`
		)
		.join('')
	const laura_6425 = nina_5227.find(victor_6279 => victor_6279.date)?.date || ''
	const laura_8850 = [...nina_5227].reverse().find(xander_9419 => xander_9419.date)?.date || ''
	const milo_1861 = stefan_5435.length - 1
	return `<svg class="gg-t-chart" viewBox="0 0 ${bas_8917} ${daan_8411}" role="img" aria-label="Verloop van je totaalgemiddelde">
    ${seppe_6169.join('')}${robin_5384}
    <path class="gg-t-area" d="${jelle_9414}"/>
    ${stijn_1095}
    <path class="gg-t-line" d="${casper_8606}"/>
    <circle class="gg-t-end" cx="${maarten_9430(milo_1861).toFixed(1)}" cy="${maya_9557(stefan_5435[milo_1861]).toFixed(1)}" r="4.6"/>
    <text x="${finn_5993}" y="${daan_8411 - 6}" text-anchor="start">${sara_1460(laura_6425)}</text>
    <text x="${bas_8917 - laura_6841}" y="${daan_8411 - 6}" text-anchor="end">${sara_1460(laura_8850)}</text>
  </svg>`
}
function pieter_1584(jelle_1996) {
	const mila_5907 = document.getElementById('jasmine_5509')
	if (!mila_5907) return
	const emma_3844 = lucas_2648(jelle_1996)
	if (!emma_3844.length) {
		mila_5907.innerHTML = `<div class="gg-loading">Nog geen punten om trends te tonen.</div>`
		return
	}
	const noah_6304 = max_5193(emma_3844)
	const isa_7938 = noah_6304[noah_6304.length - 1]
	const lars_5753 = fleur_4018(emma_3844, maya_5468)
	const aaron_6488 = hans_8193(lars_5753)
	const quinn_5355 = new Map()
	emma_3844.forEach(niels_6799 => {
		if (!quinn_5355.has(niels_6799.course)) quinn_5355.set(niels_6799.course, [])
		quinn_5355.get(niels_6799.course).push(niels_6799)
	})
	const luna_9266 = [...quinn_5355.entries()]
		.map(([ines_2621, maarten_6081]) => {
			const zoe_1267 = max_5193(maarten_6081)
			const wout_5200 = fleur_4018(maarten_6081, maya_5468)
			return {
				course: ines_2621,
				list: maarten_6081,
				run: zoe_1267,
				now: zoe_1267[zoe_1267.length - 1],
				info: wout_5200,
				meta: hans_8193(wout_5200)
			}
		})
		.sort((noah_7576, rick_3981) => (rick_3981.info?.delta ?? -Infinity) - (noah_7576.info?.delta ?? -Infinity))
	const willem_3427 = luna_9266.filter(yvonne_6125 => yvonne_6125.info && yvonne_6125.info.delta >= 1).slice(0, 4)
	const roos_3661 = luna_9266
		.filter(katie_3650 => katie_3650.info && katie_3650.info.delta <= -1)
		.sort((finn_8161, alex_6782) => finn_8161.info.delta - alex_6782.info.delta)
		.slice(0, 4)
	const tessa_6697 = [...luna_9266].sort((maya_7130, nina_5215) => nina_5215.now - maya_7130.now)[0]
	const isa_6080 = [...luna_9266].sort((sara_7910, finn_3818) => sara_7910.now - finn_3818.now)[0]
	const aaron_5581 = luna_9266.filter(lars_7537 => lars_7537.meta.key === 'up').length
	const luna_7454 = luna_9266.filter(eva_8574 => eva_8574.meta.key === 'down').length
	const katie_8600 = (lars_3646, amber_6245) =>
		lars_3646.length
			? `<ul class="gg-t-list">${lars_3646.map(xander_1142 => `<li><span>${sara_1460(xander_1142.course)}</span>${victor_8176(xander_1142.meta, false)}</li>`).join('')}</ul>`
			: `<p class="gg-t-sub">${amber_6245}</p>`
	const willem_4597 = [3, 5, 10]
		.map(laura_8882 => `<button type="button" data-win="${laura_8882}" class="${laura_8882 === maya_5468 ? 'gg-on' : ''}">Laatste ${laura_8882}</button>`)
		.join('')
	const niels_7228 = luna_9266
		.map(stefan_4647 => {
			const lars_4470 = stefan_4647.list[stefan_4647.list.length - 1]
			return `<article class="gg-t-course">
        <div class="gg-t-course-head">
          <span class="gg-t-course-name">${sara_1460(stefan_4647.course)}</span>
          <span class="gg-t-course-pct">${stefan_4647.now.toFixed(0)}%</span>
        </div>
        ${yvonne_1978(stefan_4647.run, stefan_4647.meta.key)}
        <div class="gg-t-course-foot">
          <span>${stefan_4647.list.length} ${stefan_4647.list.length === 1 ? 'punt' : 'punten'} · laatste ${lars_4470.pct.toFixed(0)}%</span>
          ${victor_8176(stefan_4647.meta, false)}
        </div>
      </article>`
		})
		.join('')
	mila_5907.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar">
        <h2>Trends</h2>
        <div class="gg-t-seg" role="group" aria-label="Vergelijk met">${willem_4597}</div>
      </div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>Totaalgemiddelde</small><strong>${isa_7938.toFixed(1)}%</strong><span>${emma_3844.length} punten</span></div>
        <div class="gg-t-kpi"><small>Verandering</small><strong class="gg-t-text-${aaron_6488.key}">${aaron_6488.icon} ${aaron_6488.text}</strong><span>${lars_5753 ? `${aaron_6488.label} · laatste ${lars_5753.recent} punten` : 'Te weinig punten'}</span></div>
        <div class="gg-t-kpi"><small>Stijgend / dalend</small><strong><span class="gg-t-text-up">▲ ${aaron_5581}</span> <span class="gg-t-text-down">▼ ${luna_7454}</span></strong><span>vakken</span></div>
        <div class="gg-t-kpi"><small>Sterkste / zwakste vak</small><strong style="font-size:1rem">${sara_1460(tessa_6697.course)}</strong><span>${tessa_6697.now.toFixed(0)}% · zwakste: ${sara_1460(isa_6080.course)} (${isa_6080.now.toFixed(0)}%)</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Verloop totaal</h3>
        <p class="gg-t-sub">De lijn is je lopende gemiddelde, de bolletjes zijn je afzonderlijke punten. De stippellijn is 50%.</p>
        ${pieter_5125(emma_3844, noah_6304)}
      </section>
      <div class="gg-t-cols">
        <section class="gg-t-card"><h3>▲ Stijgers</h3>${katie_8600(willem_3427, 'Geen vakken die duidelijk stijgen.')}</section>
        <section class="gg-t-card"><h3>▼ Dalers</h3>${katie_8600(roos_3661, 'Geen vakken die duidelijk dalen.')}</section>
      </div>
      <section>
        <h3 style="margin:4px 0 10px;font-size:.95rem">Per vak</h3>
        <div class="gg-t-grid-cards">${niels_7228}</div>
      </section>
    </div>`
	mila_5907.querySelectorAll('.gg-t-seg button').forEach(sofia_2323 => {
		sofia_2323.addEventListener('click', () => {
			maya_5468 = Number(sofia_2323.dataset.win) || 5
			pieter_1584(jelle_1996)
		})
	})
}
let wout_6891 = {
	a: null,
	b: null
}
function robin_5297(rick_3834, tessa_3462) {
	const stijn_5650 = new Map()
	let stefan_4586 = 0
	let yara_1742 = 0
	rick_3834
		.filter(katie_2643 => katie_2643.period === tessa_3462 && Number.isFinite(katie_2643.actualNumerator) && katie_2643.actualDenominator > 0)
		.forEach(nina_8280 => {
			const noah_8109 = stijn_5650.get(nina_8280.course) || {
				n: 0,
				d: 0,
				count: 0
			}
			noah_8109.n += nina_8280.actualNumerator
			noah_8109.d += nina_8280.actualDenominator
			noah_8109.count += 1
			stijn_5650.set(nina_8280.course, noah_8109)
			stefan_4586 += nina_8280.actualNumerator
			yara_1742 += nina_8280.actualDenominator
		})
	return {
		byCourse: stijn_5650,
		total: yara_1742 > 0 ? (stefan_4586 / yara_1742) * 100 : null
	}
}
function yvonne_7535(max_5103) {
	const lucas_1807 = document.getElementById('jasmine_5509')
	if (!lucas_1807) return
	const tim_7291 = Object.keys(max_5103)
	if (tim_7291.length < 2) {
		lucas_1807.innerHTML = `<div class="gg-loading">Je hebt minstens twee periodes nodig om te vergelijken.</div>`
		return
	}
	if (!tim_7291.includes(wout_6891.a)) wout_6891.a = tim_7291[0]
	if (!tim_7291.includes(wout_6891.b) || wout_6891.b === wout_6891.a) {
		wout_6891.b = tim_7291.find(luna_2575 => luna_2575 !== wout_6891.a)
	}
	const kevin_2417 = mila_8352(max_5103)
	const leon_3405 = robin_5297(kevin_2417, wout_6891.a)
	const lisa_5774 = robin_5297(kevin_2417, wout_6891.b)
	const jelle_9909 = [...new Set([...leon_3405.byCourse.keys(), ...lisa_5774.byCourse.keys()])].sort((emma_3448, fleur_2162) =>
		emma_3448.localeCompare(fleur_2162, 'nl')
	)
	const lotte_6954 = leon_7524 => (leon_7524 ? (leon_7524.n / leon_7524.d) * 100 : null)
	const rick_4251 = jelle_9909
		.map(tim_2859 => {
			const pieter_5948 = lotte_6954(leon_3405.byCourse.get(tim_2859))
			const jasmine_2163 = lotte_6954(lisa_5774.byCourse.get(tim_2859))
			return {
				course: tim_2859,
				a: pieter_5948,
				b: jasmine_2163,
				diff: pieter_5948 !== null && jasmine_2163 !== null ? jasmine_2163 - pieter_5948 : null
			}
		})
		.sort((hans_8518, daan_4668) => (daan_4668.diff ?? -Infinity) - (hans_8518.diff ?? -Infinity))
	const niels_5038 = rick_4251.filter(daan_1095 => daan_1095.diff !== null && daan_1095.diff >= 1).length
	const noah_7544 = rick_4251.filter(max_8427 => max_8427.diff !== null && max_8427.diff <= -1).length
	const nina_7254 = leon_3405.total !== null && lisa_5774.total !== null ? lisa_5774.total - leon_3405.total : null
	const sofia_4169 = tessa_9900 => (tessa_9900 === null ? '—' : `${tessa_9900.toFixed(1)}%`)
	const niels_9153 = leon_7601 => {
		if (leon_7601 === null) return `<span class="gg-t-badge gg-t-flat">—</span>`
		const quinn_3429 = leon_7601 >= 1 ? 'up' : leon_7601 <= -1 ? 'down' : 'flat'
		const wout_6814 = quinn_3429 === 'up' ? '▲' : quinn_3429 === 'down' ? '▼' : '●'
		return `<span class="gg-t-badge gg-t-${quinn_3429}">${wout_6814} ${leon_7601 > 0 ? '+' : ''}${leon_7601.toFixed(1)}%</span>`
	}
	const zara_7861 = (quinn_1795, max_5430) =>
		quinn_1795 === null ? '' : `<span class="gg-pc-bar ${max_5430}"><i style="width:${Math.min(Math.max(quinn_1795, 0), 100).toFixed(0)}%"></i></span>`
	const noah_3251 = jelle_8148 =>
		tim_7291
			.map(lisa_2511 => `<option value="${sara_1460(lisa_2511)}"${lisa_2511 === jelle_8148 ? ' selected' : ''}>${sara_1460(lisa_2511)}</option>`)
			.join('')
	const zara_9713 = rick_4251
		.map(
			kevin_7566 => `<tr>
        <th scope="row">${sara_1460(kevin_7566.course)}</th>
        <td>${sofia_4169(kevin_7566.a)}${zara_7861(kevin_7566.a, 'gg-pc-a')}</td>
        <td>${sofia_4169(kevin_7566.b)}${zara_7861(kevin_7566.b, 'gg-pc-b')}</td>
        <td>${niels_9153(kevin_7566.diff)}</td>
      </tr>`
		)
		.join('')
	lucas_1807.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar">
        <h2>Periodes vergelijken</h2>
        <div class="gg-pc-pick">
          <select class="gg-pc-select" data-side="a" aria-label="Eerste periode">${noah_3251(wout_6891.a)}</select>
          <span>met</span>
          <select class="gg-pc-select" data-side="b" aria-label="Tweede periode">${noah_3251(wout_6891.b)}</select>
          <button type="button" class="gg-export gg-pc-swap" title="Wissel de periodes">⇄</button>
        </div>
      </div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>${sara_1460(wout_6891.a)}</small><strong>${sofia_4169(leon_3405.total)}</strong><span>${leon_3405.byCourse.size} vakken</span></div>
        <div class="gg-t-kpi"><small>${sara_1460(wout_6891.b)}</small><strong>${sofia_4169(lisa_5774.total)}</strong><span>${lisa_5774.byCourse.size} vakken</span></div>
        <div class="gg-t-kpi"><small>Verandering totaal</small><strong class="gg-t-text-${nina_7254 === null ? 'flat' : nina_7254 >= 1 ? 'up' : nina_7254 <= -1 ? 'down' : 'flat'}">${nina_7254 === null ? '—' : `${nina_7254 > 0 ? '+' : ''}${nina_7254.toFixed(1)}%`}</strong><span>van ${sara_1460(wout_6891.a)} naar ${sara_1460(wout_6891.b)}</span></div>
        <div class="gg-t-kpi"><small>Beter / slechter</small><strong><span class="gg-t-text-up">▲ ${niels_5038}</span> <span class="gg-t-text-down">▼ ${noah_7544}</span></strong><span>vakken</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Per vak</h3>
        <p class="gg-t-sub">Verschil = ${sara_1460(wout_6891.b)} min ${sara_1460(wout_6891.a)}. Vanaf 1% telt als stijging of daling.</p>
        <table class="gg-table gg-pc-table">
          <thead><tr><th>Vak</th><th>${sara_1460(wout_6891.a)}</th><th>${sara_1460(wout_6891.b)}</th><th>Verschil</th></tr></thead>
          <tbody>${zara_9713}</tbody>
        </table>
      </section>
    </div>`
	lucas_1807.querySelectorAll('.gg-pc-select').forEach(seppe_2128 => {
		seppe_2128.addEventListener('change', () => {
			wout_6891[seppe_2128.dataset.side] = seppe_2128.value
			yvonne_7535(max_5103)
		})
	})
	lucas_1807.querySelector('.gg-pc-swap')?.addEventListener('click', () => {
		;[wout_6891.a, wout_6891.b] = [wout_6891.b, wout_6891.a]
		yvonne_7535(max_5103)
	})
}
const pieter_8361 = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
function lars_4128(tim_3461) {
	const aaron_8453 = String(tim_3461 || '').trim()
	let jelle_2554 = aaron_8453.match(/^(\d{4})-(\d{2})-(\d{2})/)
	if (jelle_2554) return new Date(Date.UTC(+jelle_2554[1], +jelle_2554[2] - 1, +jelle_2554[3]))
	jelle_2554 = aaron_8453.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/)
	if (jelle_2554) return new Date(Date.UTC(+jelle_2554[3], +jelle_2554[2] - 1, +jelle_2554[1]))
	return null
}
function finn_2866(roos_9995) {
	const maarten_9350 = (roos_9995.getUTCDay() + 6) % 7
	return new Date(roos_9995.getTime() - maarten_9350 * 86400000)
}
function aaron_3919(quinn_4273) {
	const willem_4743 = new Date(quinn_4273.getTime() + 3 * 86400000)
	const bas_1283 = new Date(Date.UTC(willem_4743.getUTCFullYear(), 0, 1))
	return Math.ceil(((willem_4743 - bas_1283) / 86400000 + 1) / 7)
}
function bas_1906(mila_1396) {
	const lisa_9519 = new Date(mila_1396.getTime() + 6 * 86400000)
	const tim_2009 = ines_3540 => `${ines_3540.getUTCDate()} ${pieter_8361[ines_3540.getUTCMonth()]}`
	return `${tim_2009(mila_1396)} – ${tim_2009(lisa_9519)} ${lisa_9519.getUTCFullYear()}`
}
function zoe_3862(rick_3714) {
	const yvonne_7420 = []
	let yara_1275 = 0
	mila_8352(rick_3714).forEach(sam_8922 => {
		if (!Number.isFinite(sam_8922.actualNumerator) || !(sam_8922.actualDenominator > 0)) return
		const koen_3245 = lars_4128(sam_8922.date === '—' ? '' : sam_8922.date)
		if (!koen_3245) {
			yara_1275 += 1
			return
		}
		yvonne_7420.push({
			course: sam_8922.course,
			name: sam_8922.name,
			date: koen_3245,
			n: sam_8922.actualNumerator,
			d: sam_8922.actualDenominator,
			pct: (sam_8922.actualNumerator / sam_8922.actualDenominator) * 100,
			score: sam_8922.actualScore
		})
	})
	yvonne_7420.sort((stijn_2702, ward_1747) => stijn_2702.date - ward_1747.date)
	const lars_4399 = new Map()
	yvonne_7420.forEach(jasmine_1982 => {
		const eva_9732 = finn_2866(jasmine_1982.date).getTime()
		if (!lars_4399.has(eva_9732)) lars_4399.set(eva_9732, [])
		lars_4399.get(eva_9732).push(jasmine_1982)
	})
	const dylan_7185 = {
		n: 0,
		d: 0
	}
	const eva_2551 = new Map()
	const nina_5084 = lucas_5276 => (lucas_5276 && lucas_5276.d > 0 ? (lucas_5276.n / lucas_5276.d) * 100 : null)
	const milo_3365 = [...lars_4399.keys()]
		.sort((zara_3861, zara_1915) => zara_3861 - zara_1915)
		.map(rick_4909 => {
			const jules_3983 = lars_4399.get(rick_4909)
			const alex_8394 = nina_5084(dylan_7185)
			const roos_3314 = new Map([...eva_2551].map(([finn_1479, roos_3938]) => [finn_1479, nina_5084(roos_3938)]))
			jules_3983.forEach(daan_4819 => {
				dylan_7185.n += daan_4819.n
				dylan_7185.d += daan_4819.d
				const amber_7541 = eva_2551.get(daan_4819.course) || {
					n: 0,
					d: 0
				}
				amber_7541.n += daan_4819.n
				amber_7541.d += daan_4819.d
				eva_2551.set(daan_4819.course, amber_7541)
			})
			const laura_4147 = nina_5084(dylan_7185)
			const ward_8746 = jules_3983.reduce((hans_8250, tessa_8526) => hans_8250 + tessa_8526.n, 0)
			const maya_3533 = jules_3983.reduce((roos_8866, lars_5889) => roos_8866 + lars_5889.d, 0)
			const zoe_5416 = [...new Set(jules_3983.map(leon_8916 => leon_8916.course))]
				.sort((zara_2311, amber_8214) => zara_2311.localeCompare(amber_8214, 'nl'))
				.map(kevin_7155 => {
					const aaron_8612 = nina_5084(eva_2551.get(kevin_7155))
					const ben_8925 = roos_3314.get(kevin_7155) ?? null
					return {
						course: kevin_7155,
						now: aaron_8612,
						delta: ben_8925 === null ? null : aaron_8612 - ben_8925
					}
				})
			return {
				monday: new Date(rick_4909),
				list: jules_3983,
				weekAvg: maya_3533 > 0 ? (ward_8746 / maya_3533) * 100 : null,
				after: laura_4147,
				delta: alex_8394 === null ? null : laura_4147 - alex_8394,
				courses: zoe_5416
			}
		})
	return {
		weeks: milo_3365,
		undated: yara_1275
	}
}
function kevin_4875(eva_5050) {
	const stefan_4618 = document.getElementById('jasmine_5509')
	if (!stefan_4618) return
	const {weeks: max_1884, undated: anouk_8933} = zoe_3862(eva_5050)
	if (!max_1884.length) {
		stefan_4618.innerHTML = `<div class="gg-loading">Nog geen punten met een datum om weken te tonen.</div>`
		return
	}
	const rick_6401 = [...max_1884]
		.reverse()
		.find(
			lisa_1078 =>
				lisa_1078.monday.getTime() < finn_2866(new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()))).getTime()
		)
	if (rick_6401)
		chrome.storage.local.set({
			yalsify_week_seen: rick_6401.monday.getTime()
		})
	const jules_1517 = fleur_1358 => {
		if (fleur_1358 === null || fleur_1358 === undefined) return `<span class="gg-t-badge gg-t-flat">eerste week</span>`
		const katie_3070 = fleur_1358 >= 0.5 ? 'up' : fleur_1358 <= -0.5 ? 'down' : 'flat'
		const roos_3713 = katie_3070 === 'up' ? '▲' : katie_3070 === 'down' ? '▼' : '●'
		return `<span class="gg-t-badge gg-t-${katie_3070}">${roos_3713} ${fleur_1358 > 0 ? '+' : ''}${fleur_1358.toFixed(1)}%</span>`
	}
	const maya_6344 = max_1884.filter(ben_6021 => ben_6021.delta !== null)
	const stefan_7414 = [...maya_6344].sort((ward_3501, stefan_8371) => stefan_8371.delta - ward_3501.delta)[0]
	const ines_2327 = [...maya_6344].sort((hans_4777, luna_5981) => hans_4777.delta - luna_5981.delta)[0]
	let laura_4827 = 0
	for (let ruben_4092 = max_1884.length - 1; ruben_4092 > 0 && max_1884[ruben_4092].delta >= 0.5; ruben_4092 -= 1) laura_4827 += 1
	const lucas_2967 = stijn_6540 => (stijn_6540 ? `Week ${aaron_3919(stijn_6540.monday)}` : '—')
	const hans_1879 = 720
	const sam_4848 = 130
	const zara_1861 = Math.max(1, ...maya_6344.map(niels_6120 => Math.abs(niels_6120.delta)))
	const ruben_2841 = hans_1879 / max_1884.length
	const luna_9078 = sam_4848 / 2
	const kevin_1874 = max_1884
		.map((ruben_6672, mila_1191) => {
			if (ruben_6672.delta === null) return ''
			const luna_8942 = (Math.abs(ruben_6672.delta) / zara_1861) * (luna_9078 - 8)
			const kevin_9676 = ruben_6672.delta >= 0
			return `<rect x="${(mila_1191 * ruben_2841 + ruben_2841 * 0.18).toFixed(1)}" y="${(kevin_9676 ? luna_9078 - luna_8942 : luna_9078).toFixed(1)}" width="${(ruben_2841 * 0.64).toFixed(1)}" height="${Math.max(luna_8942, 1).toFixed(1)}" fill="${kevin_9676 ? '#2e9e5b' : '#d6414f'}"><title>${lucas_2967(ruben_6672)} · ${ruben_6672.delta > 0 ? '+' : ''}${ruben_6672.delta.toFixed(1)}%</title></rect>`
		})
		.join('')
	const ben_3516 = `<svg class="gg-t-chart" viewBox="0 0 ${hans_1879} ${sam_4848}" role="img" aria-label="Verandering van je gemiddelde per week">
    <line class="gg-t-grid" x1="0" x2="${hans_1879}" y1="${luna_9078}" y2="${luna_9078}"/>${kevin_1874}
  </svg>`
	const sofia_3383 = [...max_1884]
		.reverse()
		.map(leon_2848 => {
			const wout_5663 = [...leon_2848.list]
				.sort((pieter_4599, niels_2455) => pieter_4599.date - niels_2455.date || pieter_4599.course.localeCompare(niels_2455.course, 'nl'))
				.map(yvonne_3969 => {
					const aaron_5182 = casper_5876(yvonne_3969.pct)
					return `<tr>
            <th scope="row">${sara_1460(yvonne_3969.course)}</th>
            <td>${sara_1460(yvonne_3969.name || 'Evaluatie')}</td>
            <td><span class="gg-pcell ${aaron_5182}"><b>${sara_1460(yvonne_3969.score)}</b><i>${Math.round(yvonne_3969.pct)}%</i></span></td>
          </tr>`
				})
				.join('')
			const lisa_3457 = leon_2848.courses
				.map(
					max_1219 =>
						`<li><span>${sara_1460(max_1219.course)}</span><span>${max_1219.now.toFixed(1)}% ${max_1219.delta === null ? '<span class="gg-t-badge gg-t-flat">nieuw</span>' : jules_1517(max_1219.delta)}</span></li>`
				)
				.join('')
			return `<article class="gg-t-card gg-week">
        <header class="gg-week-head">
          <div><h3>${lucas_2967(leon_2848)}</h3><p class="gg-t-sub">${bas_1906(leon_2848.monday)}</p></div>
          <div class="gg-week-stats">
            <span><small>Punten</small><strong>${leon_2848.list.length}</strong></span>
            <span><small>Weekgemiddelde</small><strong>${leon_2848.weekAvg.toFixed(1)}%</strong></span>
            <span><small>Totaal</small><strong>${leon_2848.after.toFixed(1)}%</strong></span>
            ${jules_1517(leon_2848.delta)}
          </div>
        </header>
        <table class="gg-pc-table"><tbody>${wout_5663}</tbody></table>
        <ul class="gg-t-list gg-week-changes" aria-label="Verandering per vak">${lisa_3457}</ul>
      </article>`
		})
		.join('')
	stefan_4618.innerHTML = `
    <div class="gg-trends">
      <div class="gg-t-toolbar"><h2>Weekoverzicht</h2></div>
      <div class="gg-t-kpis">
        <div class="gg-t-kpi"><small>Weken met punten</small><strong>${max_1884.length}</strong><span>${anouk_8933 ? `${anouk_8933} punten zonder datum overgeslagen` : 'alle punten met datum'}</span></div>
        <div class="gg-t-kpi"><small>Beste week</small><strong class="gg-t-text-up">${stefan_7414 ? `${lucas_2967(stefan_7414)} · +${stefan_7414.delta.toFixed(1)}%` : '—'}</strong><span>${stefan_7414 ? bas_1906(stefan_7414.monday) : ''}</span></div>
        <div class="gg-t-kpi"><small>Zwaarste week</small><strong class="gg-t-text-down">${ines_2327 ? `${lucas_2967(ines_2327)} · ${ines_2327.delta.toFixed(1)}%` : '—'}</strong><span>${ines_2327 ? bas_1906(ines_2327.monday) : ''}</span></div>
        <div class="gg-t-kpi"><small>Weken op rij gestegen</small><strong>${laura_4827}</strong><span>tot en met de laatste week</span></div>
      </div>
      <section class="gg-t-card">
        <h3>Verandering per week</h3>
        <p class="gg-t-sub">Hoeveel je totaalgemiddelde omhoog (groen) of omlaag (rood) ging door de punten van die week.</p>
        ${ben_3516}
      </section>
      ${sofia_3383}
    </div>`
}
let koen_2567 = null
function yvonne_1793() {
	const yvonne_7391 = document.getElementById(isa_2491)
	if (!yvonne_7391) return
	const yannick_4973 = document.querySelector('.sidebar-results')
	if (!yannick_4973) {
		yvonne_7391.classList.remove('gg-docked')
		return
	}
	const lucas_3083 = document.querySelector('header[class*="topbar"]') || document.querySelector('[class*="topbar"]') || document.querySelector('header')
	yvonne_7391.style.setProperty('--gg-dock-left', `${Math.round(yannick_4973.getBoundingClientRect().right)}px`)
	yvonne_7391.style.setProperty('--gg-dock-top', `${lucas_3083 ? Math.round(lucas_3083.getBoundingClientRect().bottom) : 0}px`)
	yvonne_7391.classList.add('gg-docked')
	if (!koen_2567 && typeof ResizeObserver === 'function') {
		koen_2567 = new ResizeObserver(yvonne_1793)
		koen_2567.observe(yannick_4973)
	}
}
window.addEventListener('resize', () => {
	if (!document.getElementById(isa_2491)?.hidden) yvonne_1793()
})
const nina_6463 = 'yalsifyTourSeen'
const eli_7140 = 'gg-tour-style'
const lars_3781 = 'gg-tour'
const sara_6598 = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
const katie_5365 = 'yalsifyRossiSkin'
const sara_3589 = [
	{
		id: 'ines_5454',
		label: 'Kerstmuts',
		need: 0
	},
	{
		id: 'maya_1411',
		label: 'Zonnebril',
		need: 3
	},
	{
		id: 'eli_8652',
		label: 'Studentenpet',
		need: 7
	},
	{
		id: 'yara_2761',
		label: 'Kroon',
		need: 30
	}
]
const ward_3582 = {
	santa: `<path d="M82 86C90 46 138 20 190 38 176 50 170 68 174 86Z" fill="#willem_2353"/><rect x="76" y="76" width="104" height="22" rx="11" fill="#max_9176" stroke="#bram_5035" stroke-width="2"/><circle cx="192" cy="38" r="13" fill="#max_9176" stroke="#bram_5035" stroke-width="2"/>`,
	shades: `<rect x="72" y="113" width="44" height="28" rx="12" fill="#2b2f36"/><rect x="140" y="113" width="44" height="28" rx="12" fill="#2b2f36"/><rect x="114" y="120" width="28" height="6" fill="#2b2f36"/><path d="M80 121H96M148 121H164" stroke="#max_9176" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>`,
	cap: `<path d="M92 66V88Q128 104 164 88V66Q128 78 92 66Z" fill="#3a3f48"/><path d="M128 20L218 52L128 84L38 52Z" fill="#2b2f36" stroke="#1d2026" stroke-width="2"/><path d="M128 52L206 56V92" fill="none" stroke="#yvonne_5357" stroke-width="4" stroke-linecap="round"/><circle cx="206" cy="94" r="6" fill="#yvonne_5357"/>`,
	easter: `<path d="M148 196Q148 180 186 180 224 180 224 196" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><ellipse cx="170" cy="200" rx="9" ry="12" fill="#lisa_2840" stroke="#ben_3302" stroke-width="1.5"/><ellipse cx="188" cy="198" rx="9" ry="12" fill="#6ec1e4" stroke="#4aa3c9" stroke-width="1.5"/><ellipse cx="205" cy="200" rx="9" ry="12" fill="#niels_1151" stroke="#bram_8237" stroke-width="1.5"/><path d="M152 206H222L214 242H160Z" fill="#yannick_5473" stroke="#8a5a2b" stroke-width="3" stroke-linejoin="round"/><path d="M156 218H218M159 230H215" stroke="#8a5a2b" stroke-width="2.5" opacity=".6"/>`,
	pumpkin: `<ellipse cx="128" cy="62" rx="40" ry="25" fill="#yannick_2775" stroke="#sara_9139" stroke-width="3"/><path d="M112 40Q104 62 112 85M144 40Q152 62 144 85" fill="none" stroke="#sara_9139" stroke-width="3"/><path d="M125 38Q123 22 136 15" fill="none" stroke="#4b7a2b" stroke-width="8" stroke-linecap="round"/>`,
	heart: `<path d="M128 92C86 62 100 26 128 48 156 26 170 62 128 92Z" fill="#finn_3607" stroke="#zara_5038" stroke-width="3" stroke-linejoin="round"/><path d="M108 46Q101 52 103 60" fill="none" stroke="#max_9176" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`,
	mitre: `<path d="M86 88L98 34Q128 4 158 34L170 88Z" fill="#niels_6253" stroke="#8f1620" stroke-width="3" stroke-linejoin="round"/><rect x="82" y="78" width="92" height="13" rx="6" fill="#yvonne_5357" stroke="#bram_3352" stroke-width="2"/><path d="M128 24V58M112 40H144" stroke="#yvonne_5357" stroke-width="6" stroke-linecap="round"/>`,
	party: `<path d="M128 6L94 90H162Z" fill="#7c4dff" stroke="#5a32c8" stroke-width="3" stroke-linejoin="round"/><circle cx="122" cy="48" r="4" fill="#lisa_2840"/><circle cx="136" cy="64" r="4" fill="#niels_1151"/><circle cx="116" cy="76" r="4" fill="#6ec1e4"/><circle cx="128" cy="8" r="9" fill="#lisa_2840" stroke="#ben_3302" stroke-width="2"/>`,
	crown: `<path d="M84 94L88 48L108 70L128 40L148 70L168 48L172 94Z" fill="#yvonne_5357" stroke="#bram_3352" stroke-width="3" stroke-linejoin="round"/><circle cx="88" cy="48" r="5" fill="#willem_2353"/><circle cx="128" cy="40" r="5" fill="#willem_2353"/><circle cx="168" cy="48" r="5" fill="#willem_2353"/>`
}
let casper_1184 = 'auto'
let ruben_5829 = 0
let luna_2878 = ''
function lucas_7286(katie_8466 = new Date()) {
	const kevin_3586 = /^\d{4}-(\d{2})-(\d{2})$/.exec(luna_2878)
	return !!kevin_3586 && Number(kevin_3586[1]) === katie_8466.getMonth() + 1 && Number(kevin_3586[2]) === katie_8466.getDate()
}
function lucas_5156(willem_2825 = new Date()) {
	const zoe_3120 = (willem_2825.getMonth() + 1) * 100 + willem_2825.getDate()
	if ((zoe_3120 >= 1212 && zoe_3120 <= 1221) || (zoe_3120 >= 115 && zoe_3120 <= 130) || (zoe_3120 >= 601 && zoe_3120 <= 625)) return 'cap'
	if (zoe_3120 >= 1201 || zoe_3120 <= 106) return 'santa'
	if (zoe_3120 >= 626 && zoe_3120 <= 831) return 'shades'
	return ''
}
function lisa_5623(sam_3723) {
	const lotte_7562 = sam_3723 % 19,
		mila_5177 = Math.floor(sam_3723 / 100),
		jules_9241 = sam_3723 % 100
	const eli_7881 = Math.floor(mila_5177 / 4),
		yannick_9031 = mila_5177 % 4,
		katie_2098 = Math.floor((mila_5177 + 8) / 25)
	const laura_5357 = Math.floor((mila_5177 - katie_2098 + 1) / 3),
		sofia_3380 = (19 * lotte_7562 + mila_5177 - eli_7881 - laura_5357 + 15) % 30
	const zoe_4210 = Math.floor(jules_9241 / 4),
		jelle_3873 = jules_9241 % 4,
		rick_3049 = (32 + 2 * yannick_9031 + 2 * zoe_4210 - sofia_3380 - jelle_3873) % 7
	const lotte_3715 = Math.floor((lotte_7562 + 11 * sofia_3380 + 22 * rick_3049) / 451)
	const jules_9670 = Math.floor((sofia_3380 + rick_3049 - 7 * lotte_3715 + 114) / 31)
	const emma_9876 = ((sofia_3380 + rick_3049 - 7 * lotte_3715 + 114) % 31) + 1
	return new Date(sam_3723, jules_9670 - 1, emma_9876)
}
function mila_9932(hans_4100 = new Date()) {
	const ward_8475 = (hans_4100.getMonth() + 1) * 100 + hans_4100.getDate()
	if (ward_8475 >= 1204 && ward_8475 <= 1226) return 'santa'
	if (ward_8475 >= 1115 && ward_8475 <= 1203) return 'mitre'
	if (ward_8475 >= 1024 && ward_8475 <= 1101) return 'pumpkin'
	if (ward_8475 >= 210 && ward_8475 <= 214) return 'heart'
	const jules_6302 = new Date(hans_4100.getFullYear(), hans_4100.getMonth(), hans_4100.getDate())
	const zoe_5912 = lisa_5623(hans_4100.getFullYear())
	const victor_6981 = Math.round((jules_6302 - zoe_5912) / 86400000)
	if (victor_6981 >= -7 && victor_6981 <= 1) return 'easter'
	return ''
}
function sara_4378() {
	if (casper_1184 === 'none') return ''
	if (lucas_7286()) return 'party'
	const max_6924 = mila_9932()
	if (max_6924) return max_6924
	const niels_2851 = sara_3589.find(bram_7885 => bram_7885.id === casper_1184)
	if (niels_2851 && ruben_5829 >= niels_2851.need) return niels_2851.id
	return lucas_5156()
}
function victor_6104() {
	return ward_3582[sara_4378()] || ''
}
function lotte_1133() {
	return sara_6598 + victor_6104() + '</svg>'
}
try {
	chrome.storage.local.get(
		{
			[katie_5365]: 'auto',
			yalsifyStreak: null,
			yalsifyBirthday: ''
		},
		eli_6146 => {
			void chrome.runtime.lastError
			luna_2878 = eli_6146.yalsifyBirthday || ''
			casper_1184 = eli_6146[katie_5365] || 'auto'
			ruben_5829 = Number(eli_6146.yalsifyStreak?.best) || 0
			sofia_4331()
		}
	)
	chrome.storage.onChanged.addListener((yvonne_3521, casper_7689) => {
		if (casper_7689 !== 'local' || !(yvonne_3521[katie_5365] || yvonne_3521.yalsifyStreak || yvonne_3521.yalsifyBirthday)) return
		if (yvonne_3521.yalsifyBirthday) luna_2878 = yvonne_3521.yalsifyBirthday.newValue || ''
		if (yvonne_3521[katie_5365]) casper_1184 = yvonne_3521[katie_5365].newValue || 'auto'
		if (yvonne_3521.yalsifyStreak) ruben_5829 = Number(yvonne_3521.yalsifyStreak.newValue?.best) || 0
		sofia_4331()
	})
} catch (maya_8819) {}
function sofia_4331() {
	document.querySelectorAll('.gg-tour-fox, .gg-rossi').forEach(lotte_1567 => {
		lotte_1567.innerHTML = lotte_1133()
	})
}
const luna_3091 = [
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
let amber_2270 = null
function max_2002() {
	if (document.getElementById(eli_7140)) return
	const milo_4578 = document.createElement('style')
	milo_4578.id = eli_7140
	milo_4578.textContent = `
    #${lars_3781} { position:fixed;inset:0;z-index:2147483000;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #${lars_3781} .gg-tour-spot { position:fixed;border-radius:8px;box-shadow:0 0 0 9999px rgba(24,32,45,.55);transition:all .2s ease;pointer-events:none; }
    #${lars_3781} .gg-tour-card { position:fixed;width:min(340px,calc(100vw - 24px));padding:14px 16px 12px;border:1px solid #pieter_3512;border-radius:8px;background:#max_9176;color:#27323c;box-shadow:0 6px 24px rgba(0,0,0,.25); }
    #${lars_3781} .gg-tour-top { display:flex;align-items:center;gap:10px;margin-bottom:6px; }
    #${lars_3781} .gg-tour-fox { flex:none;width:44px;height:44px; }
    #${lars_3781} .gg-tour-fox svg { width:100%;height:100%; }
    #${lars_3781} .gg-tour-title { font-size:15px;font-weight:700; }
    #${lars_3781} .gg-tour-name { color:#707982;font-size:11px; }
    #${lars_3781} .gg-tour-text { margin:0 0 12px;color:#4a5560; }
    #${lars_3781} .gg-tour-foot { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    #${lars_3781} .gg-tour-count { color:#707982;font-size:12px;white-space:nowrap; }
    #${lars_3781} .gg-tour-btns { display:flex;gap:6px; }
    #${lars_3781} button { height:32px;padding:0 12px;border:1px solid #isa_4515;border-radius:6px;background:#max_9176;color:#27323c;font:inherit;font-size:13px;font-weight:600;cursor:pointer; }
    #${lars_3781} button.gg-tour-next { border-color:#yannick_4284;background:#yannick_4284;color:#max_9176; }
    #${lars_3781} button.gg-tour-skip { border-color:transparent;background:none;color:#707982; }
    #${lars_3781} button:focus-visible { outline:2px solid #245eaa;outline-offset:2px; }
    .gg-tour-btn { height:34px;padding:0 12px;flex-shrink:0;border:1px solid #leon_4722;border-radius:5px;background:#max_9176;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gg-tour-btn:hover,.gg-tour-btn:focus-visible { border-color:#315fbd;background:#eli_5298;color:#315fbd;outline:none; }
    body.gg-smpp #${isa_2491} .gg-tour-btn { background:var(--color-base01,#max_9176);border-color:var(--color-base02,#leon_4722);color:var(--color-text,#526174); }
    @media (prefers-reduced-motion:reduce) { #${lars_3781} .gg-tour-spot { transition:none; } }
  `
	document.head.appendChild(milo_4578)
}
function xander_1418(tessa_9208) {
	const bram_7221 = [...document.querySelectorAll(`#${isa_2491} #niels_7299 .gg-tab`)].find(katie_5918 => katie_5918.textContent.trim() === tessa_9208)
	if (bram_7221 && !bram_7221.classList.contains('gg-active')) bram_7221.click()
}
function sam_8730() {
	if (amber_2270?.initialTab) xander_1418(amber_2270.initialTab)
	document.getElementById(lars_3781)?.remove()
	document.removeEventListener('keydown', milo_8824, true)
	window.removeEventListener('resize', maya_3958)
	amber_2270 = null
}
function milo_8824(jasmine_9414) {
	if (!amber_2270) return
	if (jasmine_9414.key === 'Escape') {
		jasmine_9414.stopPropagation()
		sam_8730()
	} else if (jasmine_9414.key === 'ArrowRight' || jasmine_9414.key === 'Enter') {
		jasmine_9414.preventDefault()
		jasmine_9414.stopPropagation()
		tim_2209(1)
	} else if (jasmine_9414.key === 'ArrowLeft') {
		jasmine_9414.preventDefault()
		jasmine_9414.stopPropagation()
		tim_2209(-1)
	}
}
function tim_2209(luna_2539) {
	if (!amber_2270) return
	const bram_3232 = amber_2270.index + luna_2539
	if (bram_3232 < 0) return
	if (bram_3232 >= luna_3091.length) {
		sam_8730()
		return
	}
	amber_2270.index = bram_3232
	amber_1719()
}
function maya_3958() {
	if (amber_2270) amber_1719()
}
function amber_1719() {
	const ward_5155 = document.getElementById(lars_3781)
	const max_7900 = document.getElementById(isa_2491)
	if (!ward_5155 || !max_7900 || max_7900.hidden) {
		sam_8730()
		return
	}
	const xander_3293 = luna_3091[amber_2270.index]
	const xander_8990 = amber_2270.index === luna_3091.length - 1
	let victor_4655 = null
	if (xander_3293.tab) {
		victor_4655 = [...max_7900.querySelectorAll('#niels_7299 .gg-tab')].find(quinn_8757 => quinn_8757.textContent.trim() === xander_3293.tab) || null
	} else if (xander_3293.target) victor_4655 = max_7900.querySelector(xander_3293.target)
	if (xander_3293.tab && victor_4655) xander_1418(xander_3293.tab)
	victor_4655?.scrollIntoView?.({
		block: 'nearest',
		inline: 'nearest'
	})
	let alex_9499 = victor_4655?.getBoundingClientRect()
	if (!alex_9499 || alex_9499.width < 2 || alex_9499.height < 2 || victor_4655.closest('[hidden]')) {
		victor_4655 = null
		alex_9499 = null
	}
	const lisa_7257 = ward_5155.querySelector('.gg-tour-spot')
	const tessa_5490 = ward_5155.querySelector('.gg-tour-card')
	tessa_5490.querySelector('.gg-tour-title').textContent = xander_3293.title
	tessa_5490.querySelector('.gg-tour-text').textContent = xander_3293.text
	tessa_5490.querySelector('.gg-tour-count').textContent = `${amber_2270.index + 1} / ${luna_3091.length}`
	tessa_5490.querySelector('.gg-tour-prev').hidden = amber_2270.index === 0
	tessa_5490.querySelector('.gg-tour-skip').hidden = xander_8990
	tessa_5490.querySelector('.gg-tour-next').textContent = xander_8990 ? 'Sluiten' : amber_2270.index === 0 ? 'Ok' : 'Volgende'
	const ward_6793 = window.innerWidth
	const stijn_1730 = window.innerHeight
	if (alex_9499) {
		const aaron_3254 = 6
		const emma_3773 = Math.max(0, alex_9499.top - aaron_3254)
		const lars_5286 = Math.max(0, alex_9499.left - aaron_3254)
		const jules_1436 = Math.min(stijn_1730 - emma_3773, alex_9499.height + aaron_3254 * 2)
		Object.assign(lisa_7257.style, {
			top: emma_3773 + 'px',
			left: lars_5286 + 'px',
			width: Math.min(ward_6793 - lars_5286, alex_9499.width + aaron_3254 * 2) + 'px',
			height: Math.min(jules_1436, stijn_1730 * 0.7) + 'px'
		})
	} else {
		Object.assign(lisa_7257.style, {
			top: '50%',
			left: '50%',
			width: '0px',
			height: '0px'
		})
	}
	const emma_2867 = tessa_5490.getBoundingClientRect()
	let tim_9921
	let bram_5789
	if (alex_9499) {
		const isa_1593 = parseFloat(lisa_7257.style.top) + parseFloat(lisa_7257.style.height)
		const stefan_8095 = isa_1593 + 12
		tim_9921 = stefan_8095 + emma_2867.height <= stijn_1730 - 8 ? stefan_8095 : Math.max(8, parseFloat(lisa_7257.style.top) - emma_2867.height - 12)
		if (tim_9921 < 8 || tim_9921 + emma_2867.height > stijn_1730 - 8) tim_9921 = Math.max(8, stijn_1730 - emma_2867.height - 16)
		bram_5789 = Math.min(Math.max(8, alex_9499.left + alex_9499.width / 2 - emma_2867.width / 2), ward_6793 - emma_2867.width - 8)
	} else {
		tim_9921 = Math.max(8, (stijn_1730 - emma_2867.height) / 2)
		bram_5789 = Math.max(8, (ward_6793 - emma_2867.width) / 2)
	}
	tessa_5490.style.top = Math.round(tim_9921) + 'px'
	tessa_5490.style.left = Math.round(bram_5789) + 'px'
	tessa_5490.querySelector('.gg-tour-next').focus({
		preventScroll: true
	})
}
function roos_7635() {
	const stefan_9924 = document.getElementById(isa_2491)
	if (!stefan_9924 || stefan_9924.hidden) return
	sam_8730()
	max_2002()
	const jasmine_5788 = stefan_9924.querySelector('#niels_2607')
	if (jasmine_5788 && !jasmine_5788.hidden) stefan_9924.querySelector('#stefan_1955')?.click()
	stefan_9924.querySelector('#thomas_5176')?.click()
	stefan_9924.querySelector('#katie_5160')?.click()
	const yara_7811 = document.createElement('div')
	yara_7811.id = lars_3781
	yara_7811.setAttribute('role', 'dialog')
	yara_7811.setAttribute('aria-modal', 'true')
	yara_7811.setAttribute('aria-label', 'Rondleiding door Rossi')
	yara_7811.innerHTML = `
    <div class="gg-tour-spot"></div>
    <div class="gg-tour-card">
      <div class="gg-tour-top"><div class="gg-tour-fox">${lotte_1133()}</div><div class="gg-tour-title"></div></div>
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
	yara_7811.querySelector('.gg-tour-skip').addEventListener('click', sam_8730)
	yara_7811.querySelector('.gg-tour-prev').addEventListener('click', () => tim_2209(-1))
	yara_7811.querySelector('.gg-tour-next').addEventListener('click', () => tim_2209(1))
	document.body.appendChild(yara_7811)
	amber_2270 = {
		index: 0,
		initialTab: stefan_9924.querySelector('#niels_7299 .gg-tab.gg-active')?.textContent.trim() || ''
	}
	document.addEventListener('keydown', milo_8824, true)
	window.addEventListener('resize', maya_3958)
	amber_1719()
}
function ruben_2114() {
	chrome.storage.local.get(
		{
			[nina_6463]: false
		},
		lucas_9283 => {
			void chrome.runtime.lastError
			if (lucas_9283[nina_6463]) return
			chrome.storage.local.set({
				[nina_6463]: true
			})
			setTimeout(roos_7635, 900)
		}
	)
}
function tessa_8791() {
	max_2002()
	if (!document.getElementById(xander_4799)) victor_4979()
	if (!document.getElementById(isa_2491)) {
		isa_4602()
		willem_3064()
	}
	rick_8891()
	const xander_4961 = document.getElementById(isa_2491)
	if (!xander_4961) return
	const eva_8282 = xander_4961.querySelector('.gg-title')
	if (eva_8282) eva_8282.textContent = 'Puntenoverzicht'
	clearTimeout(bas_6331)
	xander_4961.hidden = false
	xander_4961.inert = false
	xander_4961.setAttribute('aria-hidden', 'false')
	xander_4961.classList.remove('gg-out')
	document.body.classList.add('gg-open')
	xander_4961.classList.add('gg-vis')
	yvonne_1793()
	const anouk_1109 = document.getElementById(leon_6890)
	anouk_1109?.classList.add('gg-btn-active')
	anouk_1109?.setAttribute('aria-current', 'page')
	anouk_1109?.setAttribute('data-selected', 'true')
	anouk_1109?.closest('li,[class*="optionWrapper"]')?.setAttribute('data-selected', 'true')
	lucas_8965()
	ruben_2114()
}
function hans_6114() {
	const kevin_4055 = document.getElementById(isa_2491)
	if (!kevin_4055 || kevin_4055.hidden) return
	clearTimeout(bas_6331)
	kevin_4055.inert = true
	kevin_4055.setAttribute('aria-hidden', 'true')
	kevin_4055.classList.add('gg-out')
	document.getElementById(leon_6890)?.classList.remove('gg-btn-active')
	document.getElementById(leon_6890)?.removeAttribute('aria-current')
	document.getElementById(leon_6890)?.setAttribute('data-selected', 'false')
	document.getElementById(leon_6890)?.closest('li,[class*="optionWrapper"]')?.setAttribute('data-selected', 'false')
	bas_6331 = setTimeout(() => {
		kevin_4055.classList.remove('gg-vis', 'gg-out')
		kevin_4055.hidden = true
		document.body.classList.remove('gg-open')
		bas_6331 = null
	}, 180)
}
let luna_6707 = null
function lucas_8965() {
	if (luna_6707) {
		isa_2453(luna_6707, 'Overzicht')
		return
	}
	fetch('/results/api/v1/evaluations?itemsOnPage=500', {
		credentials: 'include'
	})
		.then(daan_6017 => {
			if (!daan_6017.ok) throw new Error(daan_6017.status)
			return daan_6017.json()
		})
		.then(daan_9536 => {
			luna_6707 = lotte_4848(daan_9536)
			isa_2453(luna_6707, 'Overzicht')
		})
		.catch(yannick_8700 => {
			const wout_2062 = document.getElementById('jasmine_5509')
			if (wout_2062)
				wout_2062.innerHTML = `<div class="gg-loading" style="color:#willem_4850">
        Kon resultaten niet laden.<br>
        <small style="color:#robin_3868;font-weight:400">Ben je ingelogd op Smartschool?</small>
      </div>`
		})
}
function aaron_8471(stefan_1096, lucas_9047) {
	const sofia_2748 = /(avg|average|gemiddeld|mean)/i
	const thomas_1445 = new Set()
	const max_3002 = (bram_9082, leon_3516) => {
		if (!bram_9082 || typeof bram_9082 !== 'object' || leon_3516 > 4 || thomas_1445.has(bram_9082)) return null
		thomas_1445.add(bram_9082)
		for (const [tim_1940, wout_9906] of Object.entries(bram_9082)) {
			if (sofia_2748.test(tim_1940) && !/(my|own|student|leerling)/i.test(tim_1940)) {
				if (typeof wout_9906 === 'string') {
					const maarten_3836 = wout_9906.trim().match(/^([\d.,]+)\s*\/\s*([\d.,]+)$/)
					if (maarten_3836)
						return {
							n: parseFloat(maarten_3836[1].replace(',', '.')),
							d: parseFloat(maarten_3836[2].replace(',', '.'))
						}
					const lotte_3083 = wout_9906.trim().match(/^([\d.,]+)\s*%$/)
					if (lotte_3083 && lucas_9047 > 0)
						return {
							n: (parseFloat(lotte_3083[1].replace(',', '.')) / 100) * lucas_9047,
							d: lucas_9047
						}
					const zara_1973 = parseFloat(wout_9906.replace(',', '.'))
					if (Number.isFinite(zara_1973) && lucas_9047 > 0 && zara_1973 <= lucas_9047)
						return {
							n: zara_1973,
							d: lucas_9047
						}
				} else if (typeof wout_9906 === 'number' && Number.isFinite(wout_9906) && lucas_9047 > 0 && wout_9906 >= 0 && wout_9906 <= lucas_9047) {
					return {
						n: wout_9906,
						d: lucas_9047
					}
				} else if (wout_9906 && typeof wout_9906 === 'object') {
					const zara_3839 = max_3002(wout_9906, leon_3516 + 1)
					if (zara_3839) return zara_3839
				}
			} else if (wout_9906 && typeof wout_9906 === 'object') {
				const quinn_9452 = max_3002(wout_9906, leon_3516 + 1)
				if (quinn_9452) return quinn_9452
			}
		}
		return null
	}
	return max_3002(stefan_1096, 0)
}
function lotte_4848(lucas_4573) {
	const fleur_3094 = {}
	for (const aaron_4091 of lucas_4573) {
		if (aaron_4091.type !== 'normal') continue
		const pieter_6494 = aaron_4091.period?.name || 'Onbekend'
		if (!fleur_3094[pieter_6494]) fleur_3094[pieter_6494] = {}
		for (const lisa_8662 of aaron_4091.courses || []) {
			if (!fleur_3094[pieter_6494][lisa_8662.name]) fleur_3094[pieter_6494][lisa_8662.name] = []
			const casper_8012 = String(aaron_4091.graphic?.description || '').match(/^([\d,.]+)\/([\d,.]+)$/)
			const aaron_1043 = casper_8012 ? parseFloat(casper_8012[2].replace(',', '.')) : 0
			fleur_3094[pieter_6494][lisa_8662.name].push({
				date: aaron_4091.date || '',
				name: aaron_4091.name || '',
				desc: aaron_4091.graphic?.description || '',
				classAvg: aaron_8471(aaron_4091, aaron_1043)
			})
		}
	}
	for (const dylan_3149 of Object.values(fleur_3094))
		for (const luna_3357 of Object.values(dylan_3149)) luna_3357.sort((maarten_8134, seppe_3586) => maarten_8134.date.localeCompare(seppe_3586.date))
	return fleur_3094
}
function zara_6435(sofia_8072, eli_6215) {
	return (Math.round((sofia_8072 / eli_6215) * 1000) / 10).toFixed(1) + '%'
}
function sara_1460(koen_6058) {
	return String(koen_6058).replace(
		/[&<>"']/g,
		anouk_1540 =>
			({
				'&': '&amp;',
				'<': '&lt;',
				'>': '&gt;',
				'"': '&quot;',
				"'": '&#39;'
			})[anouk_1540]
	)
}
function mila_8352(tessa_1110, laura_7898 = null) {
	const eva_4381 = []
	Object.entries(tessa_1110).forEach(([isa_9997, aaron_9861]) => {
		if (laura_7898 && isa_9997 !== laura_7898) return
		Object.entries(aaron_9861).forEach(([maya_8865, mila_9741]) => {
			mila_9741.forEach(katie_3503 => {
				const tessa_6420 = katie_3503.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
				const eli_6419 = tessa_6420 ? parseFloat(tessa_6420[1].replace(',', '.')) : null
				const stefan_8434 = tessa_6420 ? parseFloat(tessa_6420[2].replace(',', '.')) : null
				const ben_6254 = tessa_6420 ? nina_5837(eli_6419, stefan_8434) : null
				const anouk_4437 = tessa_6420 && stefan_8434 > 0 ? (ben_6254 / stefan_8434) * 100 : null
				eva_4381.push({
					period: isa_9997,
					course: maya_8865,
					name: katie_3503.name || 'Evaluatie',
					date: katie_3503.date || '—',
					score: tessa_6420 ? `${ben_6254}/${stefan_8434}` : katie_3503.desc || '—',
					percent: anouk_4437,
					actualScore: tessa_6420 ? `${eli_6419}/${stefan_8434}` : katie_3503.desc || '—',
					actualNumerator: tessa_6420 ? eli_6419 : null,
					actualDenominator: tessa_6420 ? stefan_8434 : null,
					actualPercent: tessa_6420 && stefan_8434 > 0 ? (eli_6419 / stefan_8434) * 100 : null
				})
			})
		})
	})
	return eva_4381
}
function zara_4893(eli_3900) {
	return [...new Set(eli_3900.filter(lars_2129 => lars_2129.actualPercent !== null).map(laura_2630 => laura_2630.course))]
		.sort((bas_7772, zara_6202) => bas_7772.localeCompare(zara_6202, 'nl'))
		.map(bas_4299 => `<option value="${sara_1460(bas_4299)}">${sara_1460(bas_4299)}</option>`)
		.join('')
}
function eli_7547(max_6847) {
	const alex_7588 = zara_4893(max_6847)
	return `
    <section class="gg-points-panel" aria-label="Wat als">
      <h2 class="gg-points-heading">Wat als</h2>
      <p class="gg-points-description">Bereken wat je nodig hebt voor je doel, of probeer een mogelijk cijfer uit. Dit verandert geen officiële cijfers.</p>
      <div class="gg-tool-grid">
      <section class="gg-goal-calculator" aria-label="Doelgemiddelde berekenen">
        <strong>Wat heb je nodig voor je doel?</strong>
        <p class="gg-calc-help">Schat je benodigde cijfer voor de volgende evaluatie. De berekening gaat uit van gelijke weging per evaluatie.</p>
        <label class="gg-calc-field">Vak<select class="gg-goal-course" aria-label="Vak voor doelberekening">${alex_7588}</select></label>
        <label class="gg-calc-field">Doelgemiddelde (%)<input class="gg-goal-target" type="number" min="0" max="100" step="1" value="70" aria-label="Doelgemiddelde in procent"></label>
        <output class="gg-goal-result" aria-live="polite">Kies een vak en doelpercentage.</output>
      </section>
      <section class="gg-average-simulator" aria-label="Gemiddelde simuleren">
        <strong>Een cijfer proberen</strong>
        <p class="gg-calc-help">Bekijk wat een mogelijk resultaat met het gemiddelde van dit vak doet.</p>
        <label class="gg-calc-field">Vak<select class="gg-average-course" aria-label="Vak voor gemiddelde simulatie">${alex_7588}</select></label>
        <label class="gg-calc-field">Mogelijk cijfer (%)<input class="gg-average-grade" type="number" min="0" max="100" step="0.1" value="70" aria-label="Mogelijk cijfer in procent"></label>
        <label class="gg-calc-field">Maximumscore<input class="gg-average-weight" type="number" min="0.1" step="0.1" value="1" aria-label="Maximumscore van de evaluatie"></label>
        <output class="gg-average-result" aria-live="polite">Kies een vak om het verwachte gemiddelde te zien.</output>
      </section>
      </div>
    </section>`
}
function maya_4077() {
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
const zoe_3232 = 'gg_report_name'
const stijn_7371 = 1240
const sara_7450 = 1754
const hans_1380 = '"Inter", "Segoe UI", system-ui, -apple-system, Arial, sans-serif'
function daan_1116(mila_7482, yvonne_4235) {
	const mila_7689 = mila_7482.filter(yara_6452 => !yvonne_4235 || yara_6452.period === yvonne_4235)
	const sara_9894 = new Map()
	const casper_8078 = new Map()
	let lisa_6883 = 0
	let thomas_9430 = 0
	mila_7689.forEach(luna_2837 => {
		lisa_6883 += luna_2837.n
		thomas_9430 += luna_2837.d
		if (!sara_9894.has(luna_2837.course))
			sara_9894.set(luna_2837.course, {
				name: luna_2837.course,
				n: 0,
				d: 0,
				tests: []
			})
		const seppe_1435 = sara_9894.get(luna_2837.course)
		seppe_1435.n += luna_2837.n
		seppe_1435.d += luna_2837.d
		seppe_1435.tests.push(luna_2837)
		if (!casper_8078.has(luna_2837.period))
			casper_8078.set(luna_2837.period, {
				name: luna_2837.period,
				n: 0,
				d: 0
			})
		const koen_4865 = casper_8078.get(luna_2837.period)
		koen_4865.n += luna_2837.n
		koen_4865.d += luna_2837.d
	})
	const leon_1789 = [...sara_9894.values()]
		.map(rick_8323 => {
			rick_8323.tests.sort((yvonne_4119, victor_4346) => String(yvonne_4119.date).localeCompare(String(victor_4346.date)))
			rick_8323.pct = (rick_8323.n / rick_8323.d) * 100
			const eli_2570 = rick_8323.tests
			rick_8323.trend = 0
			if (eli_2570.length >= 4) {
				const jasmine_2761 = Math.floor(eli_2570.length / 2)
				const kevin_9865 = alex_1589 =>
					(alex_1589.reduce((tessa_8659, koen_9335) => tessa_8659 + koen_9335.n, 0) /
						alex_1589.reduce((leon_1941, victor_9701) => leon_1941 + victor_9701.d, 0)) *
					100
				const zara_1252 = kevin_9865(eli_2570.slice(-jasmine_2761)) - kevin_9865(eli_2570.slice(0, eli_2570.length - jasmine_2761))
				rick_8323.trend = zara_1252 > 3 ? 1 : zara_1252 < -3 ? -1 : 0
			}
			return rick_8323
		})
		.sort((lucas_6836, yannick_3996) => lucas_6836.name.localeCompare(yannick_3996.name, 'nl'))
	return {
		courses: leon_1789,
		periods: [...casper_8078.values()].map(daan_6133 => ({
			...daan_6133,
			pct: (daan_6133.n / daan_6133.d) * 100
		})),
		pct: thomas_9430 > 0 ? (lisa_6883 / thomas_9430) * 100 : null,
		tests: mila_7689.length,
		period: yvonne_4235
	}
}
function laura_1989(yannick_2250) {
	return yannick_2250 == null ? '—' : `${yannick_2250.toFixed(1).replace('.', ',')}%`
}
function eva_6077(stefan_8601) {
	return String(Math.round(stefan_8601 * 10) / 10).replace('.', ',')
}
function kevin_8484(yvonne_2505) {
	const isa_5677 = String(yvonne_2505 || '').match(/^(\d{4})-(\d{2})-(\d{2})/)
	return isa_5677 ? `${isa_5677[3]}-${isa_5677[2]}-${isa_5677[1]}` : yvonne_2505 || ''
}
function milo_6578(bram_2921) {
	return bram_2921 >= 60 ? '#1c7a4a' : bram_2921 >= 50 ? '#b7791f' : '#c0392b'
}
function nina_5004(lucas_3027) {
	return lucas_3027 >= 60 ? 'Goed' : lucas_3027 >= 50 ? 'Voldoende' : 'Risico'
}
function leon_8491(amber_4695, finn_1987) {
	const jelle_3346 = []
	const jules_7645 = 110
	const luna_1945 = stijn_7371 - jules_7645 * 2
	const maya_9585 = '#1b1b1b'
	const daan_2741 = '#5f5f5f'
	const tim_8660 = '#a3281f'
	const max_6315 = 'Georgia, "Times New Roman", serif'
	const pieter_7799 = new Date().toLocaleDateString('nl-BE', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	})
	let xander_8909
	let ruben_2189
	let stefan_2925
	const casper_8177 = (zoe_4268, emma_7401) => {
		let lisa_8735 = String(zoe_4268)
		if (ruben_2189.measureText(lisa_8735).width <= emma_7401) return lisa_8735
		while (lisa_8735.length > 1 && ruben_2189.measureText(lisa_8735 + '…').width > emma_7401) lisa_8735 = lisa_8735.slice(0, -1)
		return lisa_8735 + '…'
	}
	const thomas_8012 = (daan_3007, sara_9147, rick_3091, sam_4343, bas_8765, finn_7547, finn_1658 = 'left', rick_8105, finn_6475 = hans_1380) => {
		ruben_2189.font = `${bas_8765} ${sam_4343}px ${finn_6475}`
		ruben_2189.fillStyle = finn_7547
		ruben_2189.textAlign = finn_1658
		ruben_2189.fillText(rick_8105 ? casper_8177(daan_3007, rick_8105) : daan_3007, sara_9147, rick_3091)
	}
	const thomas_7446 = (lucas_5616, noah_9484 = 1.5, noah_1388 = maya_9585, max_7350 = jules_7645, wout_4964 = jules_7645 + luna_1945) => {
		ruben_2189.strokeStyle = noah_1388
		ruben_2189.lineWidth = noah_9484
		ruben_2189.beginPath()
		ruben_2189.moveTo(max_7350, lucas_5616)
		ruben_2189.lineTo(wout_4964, lucas_5616)
		ruben_2189.stroke()
	}
	const xander_9357 = zoe_9455 => (zoe_9455 < 50 ? tim_8660 : maya_9585)
	const noah_3029 = () => {
		xander_8909 = document.createElement('canvas')
		xander_8909.width = stijn_7371
		xander_8909.height = sara_7450
		ruben_2189 = xander_8909.getContext('2d')
		ruben_2189.fillStyle = '#fff'
		ruben_2189.fillRect(0, 0, stijn_7371, sara_7450)
		ruben_2189.save()
		ruben_2189.translate(stijn_7371 / 2, sara_7450 / 2)
		ruben_2189.rotate(-Math.PI / 6)
		ruben_2189.textAlign = 'center'
		ruben_2189.textBaseline = 'middle'
		ruben_2189.fillStyle = 'rgba(40, 40, 40, 0.055)'
		ruben_2189.font = `700 58px ${hans_1380}`
		if ('letterSpacing' in ruben_2189) ruben_2189.letterSpacing = '10px'
		const max_6363 = 400
		const yvonne_1090 = 230
		for (let aaron_3616 = -9; aaron_3616 <= 9; aaron_3616++) {
			for (let anouk_4837 = -6; anouk_4837 <= 6; anouk_4837++) {
				ruben_2189.fillText('YALSIFY', anouk_4837 * max_6363 + (aaron_3616 % 2 ? max_6363 / 2 : 0), aaron_3616 * yvonne_1090)
			}
		}
		ruben_2189.restore()
		ruben_2189.textBaseline = 'alphabetic'
		jelle_3346.push(xander_8909)
		stefan_2925 = jules_7645
	}
	const isa_3102 = aaron_5122 => {
		if (stefan_2925 + aaron_5122 > sara_7450 - 150) {
			noah_3029()
			return true
		}
		return false
	}
	noah_3029()
	thomas_8012('Yalsify', jules_7645, stefan_2925 + 20, 24, 600, maya_9585)
	thomas_8012(pieter_7799, jules_7645 + luna_1945, stefan_2925 + 20, 21, 400, daan_2741, 'right')
	stefan_2925 += 50
	thomas_7446(stefan_2925, 1.5)
	stefan_2925 += 84
	thomas_8012('Rapport', jules_7645, stefan_2925, 60, 700, maya_9585, 'left', luna_1945, max_6315)
	stefan_2925 += 44
	thomas_8012('Overzicht van de behaalde resultaten', jules_7645, stefan_2925, 24, 400, daan_2741, 'left', luna_1945, max_6315)
	stefan_2925 += 66
	const alex_5684 = []
	if (finn_1987) alex_5684.push(['Naam', finn_1987])
	alex_5684.push(['Periode', amber_4695.period || 'Alle periodes'])
	alex_5684.push(['Datum', pieter_7799])
	alex_5684.forEach(([zara_1367, roos_4216]) => {
		thomas_8012(zara_1367, jules_7645, stefan_2925, 21, 400, daan_2741)
		thomas_8012(roos_4216, jules_7645 + 150, stefan_2925, 21, 600, maya_9585, 'left', luna_1945 - 150)
		stefan_2925 += 36
	})
	stefan_2925 += 40
	const dylan_9492 = (stefan_8551, rick_9153) => {
		thomas_7446(stefan_2925, 1.5)
		stefan_8551.forEach((victor_8680, lucas_5378) =>
			thomas_8012(victor_8680, rick_9153[lucas_5378].x, stefan_2925 + 34, 19, 600, daan_2741, rick_9153[lucas_5378].align)
		)
		thomas_7446(stefan_2925 + 52, 1)
		stefan_2925 += 52
	}
	const eli_2151 = [
		{
			x: jules_7645,
			align: 'left'
		},
		{
			x: jules_7645 + 620,
			align: 'right'
		},
		{
			x: jules_7645 + 830,
			align: 'right'
		},
		{
			x: jules_7645 + luna_1945,
			align: 'right'
		}
	]
	const lars_3895 = zoe_9930 => {
		isa_3102(150)
		thomas_8012(zoe_9930, jules_7645, stefan_2925 + 4, 30, 700, maya_9585, 'left', luna_1945, max_6315)
		stefan_2925 += 36
	}
	lars_3895('Resultaten per vak')
	dylan_9492(['Vak', 'Toetsen', 'Punten', 'Percentage'], eli_2151)
	if (!amber_4695.courses.length) {
		thomas_8012('Er zijn nog geen punten gevonden.', jules_7645, stefan_2925 + 40, 22, 400, daan_2741)
		stefan_2925 += 70
	}
	amber_4695.courses.forEach(sam_1931 => {
		if (isa_3102(60)) dylan_9492(['Vak', 'Toetsen', 'Punten', 'Percentage'], eli_2151)
		thomas_8012(sam_1931.name, eli_2151[0].x, stefan_2925 + 38, 23, 400, maya_9585, 'left', 560)
		thomas_8012(String(sam_1931.tests.length), eli_2151[1].x, stefan_2925 + 38, 22, 400, maya_9585, 'right')
		thomas_8012(`${eva_6077(sam_1931.n)} / ${eva_6077(sam_1931.d)}`, eli_2151[2].x, stefan_2925 + 38, 22, 400, maya_9585, 'right')
		thomas_8012(laura_1989(sam_1931.pct), eli_2151[3].x, stefan_2925 + 38, 22, 600, xander_9357(sam_1931.pct), 'right')
		thomas_7446(stefan_2925 + 58, 0.75, '#cfcfcf')
		stefan_2925 += 58
	})
	if (amber_4695.courses.length) {
		isa_3102(70)
		thomas_7446(stefan_2925, 1.5)
		thomas_8012('Totaal', eli_2151[0].x, stefan_2925 + 42, 23, 700, maya_9585)
		thomas_8012(String(amber_4695.tests), eli_2151[1].x, stefan_2925 + 42, 22, 700, maya_9585, 'right')
		const yannick_6768 = amber_4695.courses.reduce((robin_7245, jules_2155) => robin_7245 + jules_2155.n, 0)
		const vera_8920 = amber_4695.courses.reduce((wout_3411, milo_5731) => wout_3411 + milo_5731.d, 0)
		thomas_8012(`${eva_6077(yannick_6768)} / ${eva_6077(vera_8920)}`, eli_2151[2].x, stefan_2925 + 42, 22, 700, maya_9585, 'right')
		thomas_8012(laura_1989(amber_4695.pct), eli_2151[3].x, stefan_2925 + 42, 22, 700, xander_9357(amber_4695.pct), 'right')
		thomas_7446(stefan_2925 + 62, 1.5)
		stefan_2925 += 62
	}
	stefan_2925 += 64
	if (!amber_4695.period && amber_4695.periods.length > 1) {
		lars_3895('Resultaten per periode')
		dylan_9492(['Periode', '', 'Punten', 'Percentage'], eli_2151)
		amber_4695.periods.forEach(eva_7432 => {
			isa_3102(60)
			thomas_8012(eva_7432.name, eli_2151[0].x, stefan_2925 + 38, 23, 400, maya_9585, 'left', 560)
			thomas_8012(`${eva_6077(eva_7432.n)} / ${eva_6077(eva_7432.d)}`, eli_2151[2].x, stefan_2925 + 38, 22, 400, maya_9585, 'right')
			thomas_8012(laura_1989(eva_7432.pct), eli_2151[3].x, stefan_2925 + 38, 22, 600, xander_9357(eva_7432.pct), 'right')
			thomas_7446(stefan_2925 + 58, 0.75, '#cfcfcf')
			stefan_2925 += 58
		})
		thomas_7446(stefan_2925, 1.5)
		stefan_2925 += 60
	}
	if (amber_4695.courses.length) {
		noah_3029()
		thomas_8012('Overzicht van de toetsen', jules_7645, stefan_2925 + 10, 36, 700, maya_9585, 'left', luna_1945, max_6315)
		stefan_2925 += 40
		thomas_7446(stefan_2925, 1.5)
		stefan_2925 += 54
		amber_4695.courses.forEach(eli_2159 => {
			isa_3102(140)
			thomas_8012(eli_2159.name, jules_7645, stefan_2925, 25, 700, maya_9585, 'left', luna_1945 - 220, max_6315)
			thomas_8012(laura_1989(eli_2159.pct), jules_7645 + luna_1945, stefan_2925, 22, 600, xander_9357(eli_2159.pct), 'right')
			stefan_2925 += 14
			thomas_7446(stefan_2925, 1, maya_9585)
			eli_2159.tests.forEach(ines_2872 => {
				if (isa_3102(52)) {
					thomas_8012(`${eli_2159.name} (vervolg)`, jules_7645, stefan_2925, 22, 600, daan_2741, 'left', luna_1945, max_6315)
					stefan_2925 += 14
					thomas_7446(stefan_2925, 1, maya_9585)
				}
				const lars_7066 = (ines_2872.n / ines_2872.d) * 100
				thomas_8012(kevin_8484(ines_2872.date), jules_7645, stefan_2925 + 34, 20, 400, daan_2741)
				thomas_8012(ines_2872.name, jules_7645 + 170, stefan_2925 + 34, 21, 400, maya_9585, 'left', 560)
				thomas_8012(`${eva_6077(ines_2872.n)} / ${eva_6077(ines_2872.d)}`, jules_7645 + 930, stefan_2925 + 34, 21, 400, maya_9585, 'right')
				thomas_8012(laura_1989(lars_7066), jules_7645 + luna_1945, stefan_2925 + 34, 21, 400, xander_9357(lars_7066), 'right')
				thomas_7446(stefan_2925 + 48, 0.5, '#dcdcdc')
				stefan_2925 += 48
			})
			stefan_2925 += 46
		})
	}
	isa_3102(70)
	thomas_8012(
		'Dit overzicht is gemaakt met Yalsify op basis van de resultaten in Smartschool en is geen officieel schoolrapport.',
		jules_7645,
		stefan_2925 + 6,
		18,
		400,
		daan_2741,
		'left',
		luna_1945,
		max_6315
	)
	jelle_3346.forEach((milo_4033, hans_5009) => {
		ruben_2189 = milo_4033.getContext('2d')
		thomas_7446(sara_7450 - 104, 1, '#bdbdbd')
		thomas_8012(`Yalsify  ·  ${pieter_7799}`, jules_7645, sara_7450 - 66, 18, 400, daan_2741)
		thomas_8012(`${hans_5009 + 1} / ${jelle_3346.length}`, jules_7645 + luna_1945, sara_7450 - 66, 18, 400, daan_2741, 'right')
	})
	return jelle_3346
}
function pieter_5184(olivia_1977) {
	const thomas_3084 = new TextEncoder()
	const aaron_2208 = []
	const aaron_9683 = []
	let anouk_6127 = 0
	const kevin_3899 = yara_5641 => {
		const maarten_3948 = typeof yara_5641 === 'string' ? thomas_3084.encode(yara_5641) : yara_5641
		aaron_2208.push(maarten_3948)
		anouk_6127 += maarten_3948.length
	}
	const vera_8499 = isa_6463 => {
		aaron_9683[isa_6463] = anouk_6127
		kevin_3899(`${isa_6463} 0 obj\n`)
	}
	const vera_7146 = olivia_1977.map(bas_6409 => {
		const ben_7258 = atob(bas_6409.toDataURL('image/jpeg', 0.92).split(',')[1])
		return Uint8Array.from(ben_7258, kevin_8086 => kevin_8086.charCodeAt(0))
	})
	const willem_7854 = 595.28
	const ward_9176 = 841.89
	kevin_3899('%PDF-1.4\n')
	vera_8499(1)
	kevin_3899('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
	vera_8499(2)
	kevin_3899(
		`<< /Type /Pages /Count ${olivia_1977.length} /Kids [${olivia_1977.map((bas_4118, sam_3910) => `${3 + sam_3910 * 3} 0 R`).join(' ')}] >>\nendobj\n`
	)
	olivia_1977.forEach((roos_8933, eli_2373) => {
		const vera_6160 = 3 + eli_2373 * 3
		const kevin_4156 = `q ${willem_7854} 0 0 ${ward_9176} 0 0 cm /Im0 Do Q`
		vera_8499(vera_6160)
		kevin_3899(
			`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${willem_7854} ${ward_9176}] /Resources << /XObject << /Im0 ${vera_6160 + 2} 0 R >> >> /Contents ${vera_6160 + 1} 0 R >>\nendobj\n`
		)
		vera_8499(vera_6160 + 1)
		kevin_3899(`<< /Length ${kevin_4156.length} >>\nstream\n${kevin_4156}\nendstream\nendobj\n`)
		vera_8499(vera_6160 + 2)
		kevin_3899(
			`<< /Type /XObject /Subtype /Image /Width ${roos_8933.width} /Height ${roos_8933.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${vera_7146[eli_2373].length} >>\nstream\n`
		)
		kevin_3899(vera_7146[eli_2373])
		kevin_3899('\nendstream\nendobj\n')
	})
	const yara_3901 = 3 + olivia_1977.length * 3
	const roos_3154 = anouk_6127
	kevin_3899(`xref\n0 ${yara_3901}\n0000000000 65535 f \n`)
	for (let finn_4742 = 1; finn_4742 < yara_3901; finn_4742 += 1) kevin_3899(`${String(aaron_9683[finn_4742]).padStart(10, '0')} 00000 n \n`)
	kevin_3899(`trailer\n<< /Size ${yara_3901} /Root 1 0 R >>\nstartxref\n${roos_3154}\n%%EOF`)
	return new Blob(aaron_2208, {
		type: 'application/pdf'
	})
}
function jasmine_8620(lars_4444) {
	const zoe_6827 = document.getElementById('jasmine_5509')
	if (!zoe_6827) return
	if (!document.getElementById('anouk_4680')) {
		const wout_5191 = document.createElement('style')
		wout_5191.id = 'anouk_4680'
		wout_5191.textContent = `
      .gg-rep-bar { display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;margin-bottom:10px; }
      .gg-rep-field { display:flex;flex-direction:column;gap:4px;flex:1 1 180px;min-width:150px;max-width:260px; }
      .gg-rep-field span { font-size:.72rem;font-weight:600;opacity:.75; }
      .gg-rep-field input,.gg-rep-field select { height:34px;padding:0 10px;border:1px solid #olivia_2327;border-radius:6px;background:#max_9176;color:#263449;font:inherit;font-size:.82rem; }
      .gg-rep-actions { display:flex;gap:8px;flex-wrap:wrap;margin-left:auto; }
      .gg-rep-btn { height:34px;padding:0 14px;border:1px solid #olivia_2327;border-radius:6px;background:#max_9176;color:#263449;font:inherit;font-size:.82rem;font-weight:600;cursor:pointer; }
      .gg-rep-btn:hover { background:#lotte_4010; }
      .gg-rep-btn.primary { background:#315fbd;border-color:#315fbd;color:#max_9176; }
      .gg-rep-btn.primary:hover { filter:brightness(1.08); }
      .gg-rep-btn:disabled { opacity:.5;cursor:default; }
      .gg-rep-status { min-height:18px;margin:2px 0 12px;font-size:.78rem;opacity:.8; }
      .gg-rep-pages { display:flex;flex-direction:column;gap:16px;align-items:center;padding-bottom:20px; }
      .gg-rep-pages canvas { width:100%;max-width:720px;height:auto;background:#max_9176;border:1px solid rgba(0,0,0,.12);border-radius:4px;box-shadow:0 2px 10px rgba(0,0,0,.12); }
      body.gg-smpp #${isa_2491} .gg-rep-field input,body.gg-smpp #${isa_2491} .gg-rep-field select,body.gg-smpp #${isa_2491} .gg-rep-btn { background:var(--color-base01,#max_9176);border-color:var(--color-base02,#olivia_2327);color:var(--color-text,#263449); }
      body.gg-smpp #${isa_2491} .gg-rep-btn.primary { background:var(--color-accent,#315fbd);border-color:var(--color-accent,#315fbd);color:#max_9176; }
    `
		document.head.appendChild(wout_5191)
	}
	const mila_6691 = mila_8352(lars_4444)
		.filter(xander_7145 => Number.isFinite(xander_7145.actualNumerator) && xander_7145.actualDenominator > 0)
		.map(max_8169 => ({
			n: max_8169.actualNumerator,
			d: max_8169.actualDenominator,
			period: max_8169.period,
			course: max_8169.course,
			name: max_8169.name,
			date: max_8169.date === '—' ? '' : max_8169.date
		}))
	const yannick_2895 = [...new Set(mila_6691.map(olivia_1521 => olivia_1521.period))]
	zoe_6827.innerHTML = `
    <div class="gg-rep-bar">
      <label class="gg-rep-field"><span>Naam op het rapport</span><input id="yara_9221" type="text" maxlength="40" placeholder="Optioneel"></label>
      <label class="gg-rep-field"><span>Periode</span><select id="stefan_4493"><option value="">Alle periodes</option>${yannick_2895.map(finn_7188 => `<option value="${sara_1460(finn_7188)}">${sara_1460(finn_7188)}</option>`).join('')}</select></label>
      <div class="gg-rep-actions"><button type="button" class="gg-rep-btn" id="koen_3877"${mila_6691.length ? '' : ' disabled'}>Delen</button><button type="button" class="gg-rep-btn" id="sara_5221"${mila_6691.length ? '' : ' disabled'}>Printen</button><button type="button" class="gg-rep-btn primary" id="sara_9320"${mila_6691.length ? '' : ' disabled'}>Downloaden als PDF</button></div>
    </div>
    <div class="gg-rep-status" id="sofia_6808" role="status"></div>
    <div class="gg-rep-pages" id="amber_4363"></div>`
	const fleur_7151 = zoe_6827.querySelector('#yara_9221')
	const anouk_9747 = zoe_6827.querySelector('#stefan_4493')
	const lisa_1095 = zoe_6827.querySelector('#sofia_6808')
	const ben_9766 = zoe_6827.querySelector('#amber_4363')
	let casper_6904 = []
	const sofia_8564 = () => {
		const robin_8609 = daan_1116(mila_6691, anouk_9747.value)
		casper_6904 = leon_8491(robin_8609, fleur_7151.value.trim())
		ben_9766.replaceChildren(...casper_6904)
		lisa_1095.textContent = mila_6691.length
			? `${robin_8609.tests} toetsen in ${robin_8609.courses.length} vakken · ${casper_6904.length} ${casper_6904.length === 1 ? 'pagina' : "pagina's"}`
			: 'Geen punten gevonden.'
	}
	chrome.storage.local.get(
		{
			[zoe_3232]: ''
		},
		tim_2236 => {
			if (!fleur_7151.isConnected) return
			fleur_7151.value = tim_2236[zoe_3232] || ''
			sofia_8564()
		}
	)
	fleur_7151.addEventListener('input', () => {
		chrome.storage.local.set({
			[zoe_3232]: fleur_7151.value.trim().slice(0, 40)
		})
		sofia_8564()
	})
	anouk_9747.addEventListener('change', sofia_8564)
	const niels_9276 = () => `Yalsify-rapport-${new Date().toISOString().slice(0, 10)}.pdf`
	const aaron_9482 = vera_4288 => {
		const pieter_3331 = document.createElement('a')
		pieter_3331.href = URL.createObjectURL(vera_4288)
		pieter_3331.download = niels_9276()
		document.body.appendChild(pieter_3331)
		pieter_3331.click()
		pieter_3331.remove()
		setTimeout(() => URL.revokeObjectURL(pieter_3331.href), 10000)
	}
	zoe_6827.querySelector('#sara_9320').addEventListener('click', () => {
		if (!casper_6904.length) return
		try {
			aaron_9482(pieter_5184(casper_6904))
			lisa_1095.textContent = 'Pdf gedownload.'
		} catch (sara_1292) {
			lisa_1095.textContent = 'De pdf kon niet gemaakt worden.'
		}
	})
	zoe_6827.querySelector('#koen_3877').addEventListener('click', async () => {
		if (!casper_6904.length) return
		try {
			const tim_8587 = pieter_5184(casper_6904)
			const maarten_8832 = new File([tim_8587], niels_9276(), {
				type: 'application/pdf'
			})
			if (
				navigator.canShare &&
				navigator.canShare({
					files: [maarten_8832]
				})
			) {
				await navigator.share({
					files: [maarten_8832],
					title: 'Mijn puntenrapport (Yalsify)'
				})
				lisa_1095.textContent = 'Rapport gedeeld.'
			} else {
				aaron_9482(tim_8587)
				lisa_1095.textContent = 'Delen wordt in deze browser niet ondersteund. De pdf is gedownload, je kunt hem zelf doorsturen.'
			}
		} catch (finn_6730) {
			lisa_1095.textContent = finn_6730 && finn_6730.name === 'AbortError' ? 'Delen geannuleerd.' : 'Delen is niet gelukt. Probeer de pdf te downloaden.'
		}
	})
	zoe_6827.querySelector('#sara_5221').addEventListener('click', async () => {
		if (!casper_6904.length) return
		try {
			const leon_2139 = document.createElement('iframe')
			leon_2139.setAttribute('aria-hidden', 'true')
			leon_2139.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden'
			document.body.appendChild(leon_2139)
			const ruben_3307 = leon_2139.contentDocument
			ruben_3307.open()
			ruben_3307.write(
				`<!doctype html><html><head><meta charset="utf-8"><title>Yalsify-rapport</title><style>@page{size:A4;margin:0}html,body{margin:0;background:#max_9176}img{display:block;width:210mm;height:296.5mm;page-break-after:always}img:last-child{page-break-after:auto}</style></head><body>${casper_6904.map(casper_6521 => `<img src="${casper_6521.toDataURL('image/jpeg', 0.92)}" alt="">`).join('')}</body></html>`
			)
			ruben_3307.close()
			await Promise.all([...ruben_3307.images].map(casper_4815 => (casper_4815.decode ? casper_4815.decode().catch(() => null) : null)))
			leon_2139.contentWindow.focus()
			leon_2139.contentWindow.print()
			lisa_1095.textContent = 'Printvenster geopend.'
			setTimeout(() => leon_2139.remove(), 60000)
		} catch (aaron_9291) {
			lisa_1095.textContent = 'Printen is niet gelukt. Download de pdf en print die.'
		}
	})
}
const milo_7640 = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
const sofia_5510 = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
const zoe_4239 = 86400000
function lars_2965(daan_8811) {
	return `${daan_8811.getUTCFullYear()}-${String(daan_8811.getUTCMonth() + 1).padStart(2, '0')}-${String(daan_8811.getUTCDate()).padStart(2, '0')}`
}
function pieter_5845(daan_1270) {
	return `${daan_1270.getUTCDate()} ${sofia_5510[daan_1270.getUTCMonth()]}`
}
function victor_5772(stefan_5788) {
	const emma_4917 = []
	const luna_9739 = [...new Set(stefan_5788.map(luna_9228 => luna_9228.time))].sort((dylan_5275, leon_3974) => dylan_5275 - leon_3974)
	luna_9739.forEach(sam_2253 => {
		const kevin_7173 = stefan_5788.filter(ines_2174 => ines_2174.time >= sam_2253 && ines_2174.time < sam_2253 + 7 * zoe_4239)
		if (kevin_7173.length >= 3)
			emma_4917.push({
				start: sam_2253,
				end: sam_2253 + 6 * zoe_4239,
				tests: kevin_7173
			})
	})
	emma_4917.sort((jelle_3930, maya_9796) => maya_9796.tests.length - jelle_3930.tests.length || jelle_3930.start - maya_9796.start)
	const yara_7779 = []
	emma_4917.forEach(sofia_6053 => {
		if (yara_7779.length < 5 && !yara_7779.some(lars_2804 => sofia_6053.start <= lars_2804.end && sofia_6053.end >= lars_2804.start))
			yara_7779.push(sofia_6053)
	})
	yara_7779.sort((finn_4139, jules_4405) => jules_4405.start - finn_4139.start)
	const dylan_7341 = new Map()
	stefan_5788.forEach(eva_4197 => {
		if (!dylan_7341.has(eva_4197.course)) dylan_7341.set(eva_4197.course, [])
		dylan_7341.get(eva_4197.course).push(eva_4197)
	})
	const leon_3063 = []
	dylan_7341.forEach((casper_4089, seppe_5470) => {
		let eva_2484 = null
		casper_4089.forEach(dylan_2439 => {
			const bas_7049 = casper_4089.filter(isa_2148 => isa_2148.time >= dylan_2439.time && isa_2148.time < dylan_2439.time + 14 * zoe_4239)
			if (bas_7049.length >= 3 && (!eva_2484 || bas_7049.length > eva_2484.count)) {
				eva_2484 = {
					course: seppe_5470,
					count: bas_7049.length,
					start: dylan_2439.time,
					end: Math.max(...bas_7049.map(sara_5674 => sara_5674.time))
				}
			}
		})
		if (eva_2484) leon_3063.push(eva_2484)
	})
	leon_3063.sort((roos_4032, sara_5264) => sara_5264.count - roos_4032.count || sara_5264.start - roos_4032.start)
	return {
		weeks: yara_7779,
		courses: leon_3063.slice(0, 6)
	}
}
function quinn_4390(thomas_3050) {
	const eva_2281 = document.getElementById('jasmine_5509')
	if (!eva_2281) return
	if (!document.getElementById('jules_7053')) {
		const mila_2773 = document.createElement('style')
		mila_2773.id = 'jules_7053'
		mila_2773.textContent = `
      .gg-cal-bar { display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap; }
      .gg-cal-bar strong { min-width:150px;font-size:1rem;text-transform:capitalize; }
      .gg-cal-nav { width:34px;height:34px;border:1px solid #olivia_2327;border-radius:6px;background:#max_9176;color:#263449;font:inherit;font-size:1rem;cursor:pointer; }
      .gg-cal-nav:disabled { opacity:.4;cursor:default; }
      .gg-cal-note { margin-left:auto;color:#66717d;font-size:.78rem; }
      .gg-cal-grid { display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px; }
      .gg-cal-head { padding:4px 2px;color:#66717d;font-size:.7rem;font-weight:700;text-align:center;text-transform:uppercase; }
      .gg-cal-day { display:flex;flex-direction:column;gap:2px;min-height:78px;padding:5px 6px;border:1px solid #jasmine_8886;border-radius:5px;background:#max_9176;color:#263449;font:inherit;text-align:left;cursor:default;overflow:hidden; }
      .gg-cal-day[data-n]:not([data-n="0"]) { cursor:pointer; }
      .gg-cal-day.out { opacity:.4; }
      .gg-cal-day .n { font-size:.72rem;font-weight:700;color:#66717d; }
      .gg-cal-day .c { overflow:hidden;font-size:.68rem;line-height:1.25;text-overflow:ellipsis;white-space:nowrap; }
      .gg-cal-day[data-n="1"] { background:#leon_5065;border-color:#fleur_7320; }
      .gg-cal-day[data-n="2"] { background:#jules_1549;border-color:#victor_3373; }
      .gg-cal-day[data-n="3"],.gg-cal-day[data-n="4"],.gg-cal-day[data-n="5"] { background:#sofia_1595;border-color:#bas_5764; }
      .gg-cal-day.sel { outline:2px solid #315fbd;outline-offset:-1px; }
      .gg-cal-day.today .n { color:#315fbd; }
      .gg-cal-legend { display:flex;flex-wrap:wrap;gap:12px;margin:10px 0 0;color:#66717d;font-size:.74rem; }
      .gg-cal-legend i { display:inline-block;width:11px;height:11px;margin-right:5px;border:1px solid #jelle_9930;border-radius:3px;vertical-align:-1px; }
      .gg-cal-panel { margin-top:16px;padding:14px 16px;border:1px solid #jasmine_8886;border-radius:6px;background:#max_9176; }
      .gg-cal-panel h3 { margin:0 0 8px;font-size:.92rem; }
      .gg-cal-panel ul { margin:0;padding:0;list-style:none; }
      .gg-cal-panel li { display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 12px;padding:7px 0;border-top:1px solid #maya_9845;font-size:.84rem; }
      .gg-cal-panel li:first-child { border-top:0; }
      .gg-cal-panel small { color:#66717d;font-size:.76rem; }
      .gg-cal-empty { color:#66717d;font-size:.84rem; }
      body.gg-smpp #${isa_2491} .gg-cal-nav,body.gg-smpp #${isa_2491} .gg-cal-day,body.gg-smpp #${isa_2491} .gg-cal-panel { background:var(--color-base01,#max_9176);border-color:var(--color-base02,#jasmine_8886);color:var(--color-text,#263449); }
      body.gg-smpp #${isa_2491} .gg-cal-day.sel { outline-color:var(--color-accent,#315fbd); }
      @media(max-width:640px){ .gg-cal-day { min-height:54px;padding:3px; } .gg-cal-day .c { display:none; } }
    `
		document.head.appendChild(mila_2773)
	}
	const ben_3905 = mila_8352(thomas_3050)
	const quinn_3878 = []
	let dylan_8900 = 0
	ben_3905.forEach(thomas_8097 => {
		const quinn_1703 = lars_4128(thomas_8097.date)
		if (!quinn_1703) {
			dylan_8900 += 1
			return
		}
		quinn_3878.push({
			...thomas_8097,
			time: quinn_1703.getTime(),
			key: lars_2965(quinn_1703)
		})
	})
	if (!quinn_3878.length) {
		eva_2281.innerHTML = `<div class="gg-loading">Nog geen punten met een datum om een kalender te tonen.</div>`
		return
	}
	const koen_8146 = new Map()
	quinn_3878.forEach(noah_7010 => {
		if (!koen_8146.has(noah_7010.key)) koen_8146.set(noah_7010.key, [])
		koen_8146.get(noah_7010.key).push(noah_7010)
	})
	const noah_2934 = quinn_3878.map(hans_4518 => hans_4518.time)
	const daan_2631 = new Date(Math.min(...noah_2934))
	const maya_9606 = new Date(Math.max(...noah_2934))
	const milo_6535 = daan_2631.getUTCFullYear() * 12 + daan_2631.getUTCMonth()
	const bas_7085 = maya_9606.getUTCFullYear() * 12 + maya_9606.getUTCMonth()
	let aaron_1657 = bas_7085
	let yvonne_7758 = ''
	const robin_8926 = lars_2965(new Date())
	const yara_9427 = victor_5772(quinn_3878)
	eva_2281.innerHTML = `
    <div class="gg-cal-bar">
      <button type="button" class="gg-cal-nav" id="victor_4603" aria-label="Vorige maand">‹</button>
      <strong id="mila_3135" aria-live="polite"></strong>
      <button type="button" class="gg-cal-nav" id="vera_1557" aria-label="Volgende maand">›</button>
      <span class="gg-cal-note">${quinn_3878.length} toetsen met een datum${dylan_8900 ? ` · ${dylan_8900} zonder datum` : ''}</span>
    </div>
    <div class="gg-cal-grid" id="roos_7284"></div>
    <div class="gg-cal-legend"><span><i style="background:#leon_5065"></i>1 toets</span><span><i style="background:#jules_1549"></i>2 toetsen</span><span><i style="background:#sofia_1595"></i>3 of meer</span></div>
    <div class="gg-cal-panel" id="wout_2646"><h3>Kies een dag</h3><p class="gg-cal-empty">Klik op een gekleurde dag om de toetsen van die dag te zien.</p></div>
    <div class="gg-cal-panel">
      <h3>Drukke weken</h3>
      ${
			yara_9427.weeks.length
				? `<ul>${yara_9427.weeks
						.map(zoe_2588 => {
							const nina_6016 = new Map()
							zoe_2588.tests.forEach(noah_9598 => nina_6016.set(noah_9598.course, (nina_6016.get(noah_9598.course) || 0) + 1))
							const aaron_8246 = [...nina_6016.entries()]
								.sort((maarten_8966, thomas_6550) => thomas_6550[1] - maarten_8966[1])
								.map(([ines_7753, thomas_6986]) => `${sara_1460(ines_7753)} ${thomas_6986}`)
							return `<li><span><strong>${pieter_5845(new Date(zoe_2588.start))} – ${pieter_5845(new Date(zoe_2588.end))}</strong>: ${zoe_2588.tests.length} toetsen</span><small>${aaron_8246.join(' · ')}</small></li>`
						})
						.join('')}</ul>`
				: `<p class="gg-cal-empty">Geen week met 3 of meer toetsen.</p>`
		}
    </div>
    <div class="gg-cal-panel">
      <h3>Vakken met veel toetsen kort na elkaar</h3>
      ${yara_9427.courses.length ? `<ul>${yara_9427.courses.map(xander_2487 => `<li><span><strong>${sara_1460(xander_2487.course)}</strong>: ${xander_2487.count} toetsen in ${Math.round((xander_2487.end - xander_2487.start) / zoe_4239) + 1} ${Math.round((xander_2487.end - xander_2487.start) / zoe_4239) + 1 === 1 ? 'dag' : 'dagen'}</span><small>${pieter_5845(new Date(xander_2487.start))} – ${pieter_5845(new Date(xander_2487.end))}</small></li>`).join('')}</ul>` : `<p class="gg-cal-empty">Geen vak met 3 of meer toetsen binnen 14 dagen.</p>`}
    </div>
    <p class="gg-cal-empty" style="margin-top:12px">Dit zijn de toetsen waarvoor je al punten hebt, op de datum die Smartschool erbij zet. Toetsen die nog moeten komen staan hier niet.</p>`
	const koen_6962 = eva_2281.querySelector('#roos_7284')
	const stefan_9551 = eva_2281.querySelector('#mila_3135')
	const ward_2272 = eva_2281.querySelector('#victor_4603')
	const vera_8245 = eva_2281.querySelector('#vera_1557')
	const victor_7837 = eva_2281.querySelector('#wout_2646')
	const koen_3416 = yannick_2439 => {
		yvonne_7758 = yannick_2439
		const daan_9292 = koen_8146.get(yannick_2439) || []
		const [max_7003, maya_9229, rick_2800] = yannick_2439.split('-').map(Number)
		victor_7837.innerHTML = `<h3>${rick_2800} ${milo_7640[maya_9229 - 1]} ${max_7003}</h3><ul>${daan_9292
			.map(jasmine_7143 => {
				const milo_7320 = jasmine_7143.actualPercent === null ? '' : ` · ${Math.round(jasmine_7143.actualPercent)}%`
				return `<li><span><strong>${sara_1460(jasmine_7143.course)}</strong> · ${sara_1460(jasmine_7143.name)}</span><small>${sara_1460(jasmine_7143.actualScore)}${milo_7320}</small></li>`
			})
			.join('')}</ul>`
		koen_6962.querySelectorAll('.gg-cal-day').forEach(niels_7603 => niels_7603.classList.toggle('sel', niels_7603.dataset.date === yannick_2439))
	}
	const ruben_5597 = () => {
		const eva_4691 = Math.floor(aaron_1657 / 12)
		const ben_9427 = aaron_1657 % 12
		stefan_9551.textContent = `${milo_7640[ben_9427]} ${eva_4691}`
		ward_2272.disabled = aaron_1657 <= milo_6535
		vera_8245.disabled = aaron_1657 >= bas_7085
		const yvonne_3209 = new Date(Date.UTC(eva_4691, ben_9427, 1))
		const koen_7931 = (yvonne_3209.getUTCDay() + 6) % 7
		const sara_1518 = yvonne_3209.getTime() - koen_7931 * zoe_4239
		const amber_1200 = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map(tessa_9064 => `<div class="gg-cal-head">${tessa_9064}</div>`)
		const ruben_2006 = new Date(Date.UTC(eva_4691, ben_9427 + 1, 0)).getUTCDate()
		const max_3292 = Math.ceil((koen_7931 + ruben_2006) / 7) * 7
		for (let jelle_5811 = 0; jelle_5811 < max_3292; jelle_5811 += 1) {
			const emma_9007 = new Date(sara_1518 + jelle_5811 * zoe_4239)
			const tim_7165 = lars_2965(emma_9007)
			const ben_7397 = koen_8146.get(tim_7165) || []
			const lars_6304 = emma_9007.getUTCMonth() === ben_9427
			const milo_3829 = [...new Set(ben_7397.map(amber_5917 => amber_5917.course))]
			const roos_1310 =
				milo_3829
					.slice(0, 2)
					.map(isa_1741 => `<span class="c">${sara_1460(isa_1741)}</span>`)
					.join('') + (milo_3829.length > 2 ? `<span class="c">+${milo_3829.length - 2} meer</span>` : '')
			amber_1200.push(
				`<button type="button" class="gg-cal-day${lars_6304 ? '' : ' out'}${tim_7165 === robin_8926 ? ' today' : ''}${tim_7165 === yvonne_7758 ? ' sel' : ''}" data-date="${tim_7165}" data-n="${Math.min(ben_7397.length, 5)}"${ben_7397.length ? '' : ' tabindex="-1"'} aria-label="${emma_9007.getUTCDate()} ${milo_7640[emma_9007.getUTCMonth()]}: ${ben_7397.length} ${ben_7397.length === 1 ? 'toets' : 'toetsen'}"><span class="n">${emma_9007.getUTCDate()}</span>${roos_1310}</button>`
			)
		}
		koen_6962.innerHTML = amber_1200.join('')
	}
	koen_6962.addEventListener('click', bram_4186 => {
		const thomas_6014 = bram_4186.target.closest('.gg-cal-day')
		if (thomas_6014 && koen_8146.has(thomas_6014.dataset.date)) koen_3416(thomas_6014.dataset.date)
	})
	ward_2272.addEventListener('click', () => {
		aaron_1657 = Math.max(milo_6535, aaron_1657 - 1)
		ruben_5597()
	})
	vera_8245.addEventListener('click', () => {
		aaron_1657 = Math.min(bas_7085, aaron_1657 + 1)
		ruben_5597()
	})
	ruben_5597()
	const katie_7245 = lars_2965(maya_9606)
	koen_3416(katie_7245)
	koen_6962.querySelectorAll('.gg-cal-day').forEach(roos_8514 => roos_8514.classList.toggle('sel', roos_8514.dataset.date === katie_7245))
}
function yara_6927(eli_6312, sara_8555) {
	const mila_5830 = document.getElementById('jasmine_5509')
	if (!mila_5830) return
	const jelle_9505 = mila_8352(eli_6312)
	mila_5830.innerHTML = sara_8555 === 'whatif' ? eli_7547(jelle_9505) : maya_4077()
	sam_6228(mila_5830, jelle_9505)
}
let noah_6001 = null
function alex_8242(maarten_4496) {
	const maarten_9878 = document.getElementById('jasmine_5509')
	if (!maarten_9878) return
	const wout_1719 = Object.keys(maarten_4496)
	if (!wout_1719.length) return
	const laura_5106 = noah_6001 && maarten_4496[noah_6001] ? noah_6001 : null
	const milo_6597 = document.createElement('div')
	milo_6597.className = 'gg-period-picker'
	const wout_1802 = document.createElement('div')
	wout_1802.className = 'gg-tab-menu'
	const eli_7200 = document.createElement('button')
	eli_7200.type = 'button'
	eli_7200.className = 'gg-tab gg-period-btn'
	eli_7200.setAttribute('aria-haspopup', 'listbox')
	eli_7200.setAttribute('aria-expanded', 'false')
	eli_7200.appendChild(document.createTextNode(laura_5106 ? `Periode: ${laura_5106}` : 'Periode: alle'))
	const lucas_1403 = document.createElement('ul')
	lucas_1403.className = 'gg-tab-list'
	lucas_1403.setAttribute('role', 'listbox')
	lucas_1403.hidden = true
	const ruben_9428 = () => {
		lucas_1403.hidden = true
		eli_7200.setAttribute('aria-expanded', 'false')
		document.removeEventListener('click', ben_3958, true)
		document.removeEventListener('keydown', katie_3776, true)
	}
	const ben_3958 = ben_9068 => {
		if (!wout_1802.contains(ben_9068.target)) ruben_9428()
	}
	const katie_3776 = koen_2431 => {
		if (koen_2431.key === 'Escape') {
			koen_2431.stopPropagation()
			ruben_9428()
			eli_7200.focus()
		}
	}
	;[null, ...wout_1719].forEach(max_4975 => {
		const emma_4866 = document.createElement('li')
		const yara_6711 = document.createElement('button')
		yara_6711.type = 'button'
		yara_6711.textContent = max_4975 || 'Alle periodes'
		yara_6711.setAttribute('role', 'option')
		yara_6711.setAttribute('aria-selected', max_4975 === laura_5106 ? 'true' : 'false')
		yara_6711.addEventListener('click', () => {
			ruben_9428()
			noah_6001 = max_4975
			lucas_3211('Overzicht', maarten_4496)
		})
		emma_4866.appendChild(yara_6711)
		lucas_1403.appendChild(emma_4866)
	})
	eli_7200.addEventListener('click', () => {
		if (!lucas_1403.hidden) return ruben_9428()
		lucas_1403.hidden = false
		eli_7200.setAttribute('aria-expanded', 'true')
		document.addEventListener('click', ben_3958, true)
		document.addEventListener('keydown', katie_3776, true)
	})
	wout_1802.append(eli_7200, lucas_1403)
	milo_6597.appendChild(wout_1802)
	maarten_9878.prepend(milo_6597)
}
function tessa_7004(jelle_2780, casper_4101) {
	let aaron_8949 = 0
	let sofia_9861 = 0
	mila_8352(jelle_2780, casper_4101).forEach(amber_3931 => {
		if (Number.isFinite(amber_3931.actualNumerator) && amber_3931.actualDenominator > 0) {
			aaron_8949 += amber_3931.actualNumerator
			sofia_9861 += amber_3931.actualDenominator
		}
	})
	return sofia_9861 > 0 ? (aaron_8949 / sofia_9861) * 100 : null
}
function dylan_4168(koen_5479, willem_3029) {
	const ward_6958 = anouk_4799 => `${anouk_4799.toFixed(1)}%`
	try {
		if (koen_5479 === 'Trends') {
			const olivia_6810 = lucas_2648(willem_3029)
			const stijn_1820 = fleur_4018(olivia_6810, 5)
			if (!stijn_1820)
				return {
					text: 'Ik heb nog te weinig punten om een trend te zien.'
				}
			if (stijn_1820.delta >= 1)
				return {
					text: `Je gemiddelde stijgt: ${stijn_1820.delta.toFixed(1)}% erbij door je laatste ${stijn_1820.recent} punten.`,
					happy: true
				}
			if (stijn_1820.delta <= -1)
				return {
					text: `Je gemiddelde zakt: ${Math.abs(stijn_1820.delta).toFixed(1)}% eraf door je laatste ${stijn_1820.recent} punten. Kijk hieronder welk vak dat is.`
				}
			return {
				text: 'Je gemiddelde blijft stabiel de laatste tijd.'
			}
		}
		if (koen_5479 === 'Periodes') {
			const aaron_8214 = Object.keys(willem_3029)
			if (aaron_8214.length < 2)
				return {
					text: 'Ik heb minstens twee periodes nodig om te vergelijken.'
				}
			const [bas_7111, zara_1575] = aaron_8214.slice(-2)
			const kevin_3460 = tessa_7004(willem_3029, bas_7111)
			const sofia_5780 = tessa_7004(willem_3029, zara_1575)
			if (kevin_3460 === null || sofia_5780 === null)
				return {
					text: 'Een van de periodes heeft nog geen punten.'
				}
			const katie_8142 = sofia_5780 - kevin_3460
			if (Math.abs(katie_8142) < 0.5)
				return {
					text: `${zara_1575} (${ward_6958(sofia_5780)}) ligt even hoog als ${bas_7111} (${ward_6958(kevin_3460)}).`
				}
			return {
				text: `${zara_1575} (${ward_6958(sofia_5780)}) ligt ${Math.abs(katie_8142).toFixed(1)}% ${katie_8142 > 0 ? 'hoger' : 'lager'} dan ${bas_7111} (${ward_6958(kevin_3460)}).`,
				happy: katie_8142 > 0
			}
		}
		if (koen_5479 === 'Weken') {
			const {weeks: eli_6316} = zoe_3862(willem_3029)
			if (!eli_6316.length)
				return {
					text: 'Zodra er punten met een datum zijn, vertel ik hier wat er per week veranderde.'
				}
			const sara_5280 = eli_6316[eli_6316.length - 1]
			const ben_7343 = sara_5280.list.length
			const leon_3795 =
				sara_5280.delta === null
					? ''
					: sara_5280.delta >= 0.5
						? ` Je gemiddelde ging ${sara_5280.delta.toFixed(1)}% omhoog.`
						: sara_5280.delta <= -0.5
							? ` Je gemiddelde ging ${Math.abs(sara_5280.delta).toFixed(1)}% omlaag.`
							: ' Je gemiddelde bleef gelijk.'
			return {
				text: `De laatste week met punten had ${ben_7343} ${ben_7343 === 1 ? 'punt' : 'punten'}.${leon_3795}`,
				happy: sara_5280.delta !== null && sara_5280.delta >= 0.5
			}
		}
		if (koen_5479 === 'Kalender') {
			const {weeks: jelle_6481} = zoe_3862(willem_3029)
			if (!jelle_6481.length)
				return {
					text: 'Zodra er punten met een datum zijn, zoek ik de drukste week voor je.'
				}
			const eli_6020 = jelle_6481.reduce(
				(yvonne_2119, yvonne_1666) => (yvonne_1666.list.length > yvonne_2119.list.length ? yvonne_1666 : yvonne_2119),
				jelle_6481[0]
			)
			const kevin_6328 = eli_6020.monday.toLocaleDateString('nl-BE', {
				day: 'numeric',
				month: 'long',
				timeZone: 'UTC'
			})
			return {
				text: `Je drukste week begon op ${kevin_6328}, met ${eli_6020.list.length} ${eli_6020.list.length === 1 ? 'toets' : 'toetsen'}.`
			}
		}
		if (koen_5479 === 'Wat als')
			return {
				text: 'Vul een punt in en ik reken uit wat er met je gemiddelde gebeurt. Smartschool zelf verandert niet.'
			}
		if (koen_5479 === 'Vergelijken')
			return {
				text: 'Je deelt alleen je gemiddelde per vak, nooit je losse punten. Voor klasgroepen moet je ingelogd zijn bij de chat.'
			}
		if (koen_5479 === 'Rapport')
			return {
				text: 'Kies wat er in je rapport moet. Ik maak er een nette pdf van.'
			}
	} catch (katie_3736) {
		void katie_3736
	}
	return null
}
function yvonne_8447(yara_4546, isa_7992) {
	const quinn_6285 = document.getElementById('jasmine_5509')
	if (!quinn_6285) return
	quinn_6285.querySelector('.gg-rossi-note')?.remove()
	const bas_8639 = dylan_4168(yara_4546, isa_7992)
	if (!bas_8639) return
	const max_2726 = document.createElement('div')
	max_2726.className = 'gg-rossi-note'
	const stijn_7936 = document.createElement('div')
	stijn_7936.className = 'gg-rossi' + (bas_8639.happy ? ' happy' : '')
	stijn_7936.title = 'Rossi'
	stijn_7936.setAttribute('aria-hidden', 'true')
	stijn_7936.innerHTML = lotte_1133()
	const isa_5559 = document.createElement('span')
	isa_5559.textContent = bas_8639.text
	max_2726.append(stijn_7936, isa_5559)
	quinn_6285.prepend(max_2726)
}
function lucas_3211(alex_2057, noah_7375) {
	isa_1952(alex_2057, noah_7375)
	if (alex_2057 !== 'Overzicht' && ['Trends', 'Periodes', 'Weken', 'Kalender', 'Wat als', 'Vergelijken', 'Rapport'].includes(alex_2057)) {
		yvonne_8447(alex_2057, noah_7375)
	}
}
function isa_1952(yannick_3816, sofia_2128) {
	if (yannick_3816 === 'Overzicht') {
		if (noah_6001 && sofia_2128[noah_6001]) tim_1701(sofia_2128[noah_6001], noah_6001)
		else tim_6681(sofia_2128)
		alex_8242(sofia_2128)
	} else if (yannick_3816 === 'Trends') pieter_1584(sofia_2128)
	else if (yannick_3816 === 'Periodes') yvonne_7535(sofia_2128)
	else if (yannick_3816 === 'Weken') kevin_4875(sofia_2128)
	else if (yannick_3816 === 'Kalender') quinn_4390(sofia_2128)
	else if (yannick_3816 === 'Wat als') yara_6927(sofia_2128, 'whatif')
	else if (yannick_3816 === 'Vergelijken') yara_6927(sofia_2128, 'compare')
	else if (yannick_3816 === 'Rapport') jasmine_8620(sofia_2128)
	else {
		noah_6001 = yannick_3816
		lucas_3211('Overzicht', sofia_2128)
	}
}
function fleur_9330(zoe_9230, bram_2357) {
	const pieter_1163 = [...new Set(zoe_9230.filter(stefan_3574 => stefan_3574.actualPercent !== null).map(noah_2500 => noah_2500.course))].sort(
		(emma_7793, hans_9784) => emma_7793.localeCompare(hans_9784, 'nl')
	)
	const robin_6509 = pieter_1163.map(quinn_2424 => `<option value="${sara_1460(quinn_2424)}">${sara_1460(quinn_2424)}</option>`).join('')
	const alex_7712 = new Map()
	zoe_9230.forEach(tessa_1632 => {
		if (!alex_7712.has(tessa_1632.course)) alex_7712.set(tessa_1632.course, [])
		alex_7712.get(tessa_1632.course).push(tessa_1632)
	})
	const casper_7337 = zoe_9230.length
		? [...alex_7712.entries()]
				.sort((fleur_7005, ruben_8001) => fleur_7005[0].localeCompare(ruben_8001[0], 'nl'))
				.map(([bram_7561, vera_9488]) => {
					vera_9488 = [...vera_9488].sort((thomas_5378, maarten_1708) => thomas_5378.date.localeCompare(maarten_1708.date))
					let zara_1083 = 0
					let stijn_7590 = 0
					vera_9488.forEach(tessa_1846 => {
						const casper_6895 = String(tessa_1846.score).match(/^([\d,.]+)\/([\d,.]+)$/)
						if (casper_6895) {
							zara_1083 += parseFloat(casper_6895[1].replace(',', '.'))
							stijn_7590 += parseFloat(casper_6895[2].replace(',', '.'))
						}
					})
					const lisa_3571 = stijn_7590 > 0 ? (zara_1083 / stijn_7590) * 100 : null
					const lisa_4147 = vera_9488
						.map(tim_1534 => {
							const olivia_2150 = tim_1534.percent === null ? 'gg-pcell-na' : casper_5876(tim_1534.percent)
							return `<span class="gg-pcell ${olivia_2150}" tabindex="0"
                data-name="${sara_1460(tim_1534.name)}" data-course="${sara_1460(tim_1534.course)}"
                data-period="${sara_1460(tim_1534.period)}" data-date="${sara_1460(tim_1534.date)}"
                data-score="${sara_1460(tim_1534.score)}"
                data-pct="${tim_1534.percent === null ? '' : tim_1534.percent.toFixed(1) + '%'}"><b>${sara_1460(tim_1534.score)}</b>${tim_1534.percent === null ? '' : `<i>${Math.round(tim_1534.percent)}%</i>`}</span>`
						})
						.join('')
					const roos_7541 = [bram_7561, ...vera_9488.map(sofia_8370 => sofia_8370.name)].join(' ').toLocaleLowerCase()
					const ben_3395 =
						vera_9488
							.map(ruben_9840 => ruben_9840.date)
							.sort()
							.pop() || ''
					return `
    <tr data-course="${sara_1460(bram_7561.toLocaleLowerCase())}" data-date="${sara_1460(ben_3395)}"
        data-percent="${lisa_3571 ?? -1}" data-search="${sara_1460(roos_7541)}" data-count="${vera_9488.length}">
      <th scope="row">${sara_1460(bram_7561)}</th>
      <td class="gg-pg-cells">${lisa_4147}</td>
      <td class="gg-pg-avg ${lisa_3571 === null ? '' : casper_5876(lisa_3571)}">${lisa_3571 === null ? '—' : `${lisa_3571.toFixed(1)}%<small><i style="width:${Math.min(lisa_3571, 100).toFixed(0)}%"></i></small>`}</td>
    </tr>`
				})
				.join('')
		: `<tr class="gg-empty-row"><td class="gg-points-empty" colspan="3">Geen punten gevonden.</td></tr>`
	return `
    <section class="gg-points-panel" aria-label="${sara_1460(bram_2357)}">
      <h2 class="gg-points-heading">${sara_1460(bram_2357)}</h2>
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
          <tbody>${casper_7337}</tbody>
        </table>
      </div>
      <p class="gg-points-count" aria-live="polite">${zoe_9230.length} punten</p>
    </section>`
}
const ward_8476 = 'YALS1-'
const lotte_2045 = 'https://codevictorini.github.io/yalsifyweb/compare.html'
function isa_5468(maya_5413) {
	const niels_8206 = new Map()
	maya_5413.forEach(robin_9031 => {
		if (!Number.isFinite(robin_9031.actualNumerator) || !Number.isFinite(robin_9031.actualDenominator) || robin_9031.actualDenominator <= 0) return
		const luna_3451 = niels_8206.get(robin_9031.course) || {
			n: 0,
			d: 0,
			count: 0
		}
		luna_3451.n += robin_9031.actualNumerator
		luna_3451.d += robin_9031.actualDenominator
		luna_3451.count += 1
		niels_8206.set(robin_9031.course, luna_3451)
	})
	return [...niels_8206.entries()]
		.map(([tessa_4790, hans_9342]) => [tessa_4790, Math.round((hans_9342.n / hans_9342.d) * 1000) / 10, hans_9342.count])
		.sort((stefan_3372, stefan_1328) => stefan_3372[0].localeCompare(stefan_1328[0], 'nl'))
}
function stefan_3985(jasmine_3136) {
	let bas_3434 = ''
	jasmine_3136.forEach(willem_5432 => (bas_3434 += String.fromCharCode(willem_5432)))
	return btoa(bas_3434).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function ruben_2679(roos_4158) {
	const jasmine_3052 = roos_4158
		.replace(/-/g, '+')
		.replace(/_/g, '/')
		.padEnd(Math.ceil(roos_4158.length / 4) * 4, '=')
	const vera_9424 = atob(jasmine_3052)
	return Uint8Array.from(vera_9424, tim_9289 => tim_9289.charCodeAt(0))
}
async function bas_5550(bram_8020) {
	const pieter_4054 = new TextEncoder().encode(JSON.stringify(bram_8020))
	const lars_8261 = new Blob([pieter_4054]).stream().pipeThrough(new CompressionStream('deflate-raw'))
	const aaron_6625 = new Uint8Array(await new Response(lars_8261).arrayBuffer())
	return ward_8476 + stefan_3985(aaron_6625)
}
async function eva_1261(maya_8571) {
	const mila_8467 = String(maya_8571 || '').match(/YALS1-([A-Za-z0-9_-]+)/)
	if (!mila_8467) throw new Error('Dit is geen geldige Yalsify-link of -code.')
	const emma_7641 = new Blob([ruben_2679(mila_8467[1])]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
	const aaron_8666 = JSON.parse(await new Response(emma_7641).text())
	if (!aaron_8666 || aaron_8666.v !== 1 || !Array.isArray(aaron_8666.c) || aaron_8666.c.length > 80) throw new Error('Deze code wordt niet ondersteund.')
	const nina_4378 = aaron_8666.c
		.filter(
			maya_7398 => Array.isArray(maya_7398) && typeof maya_7398[0] === 'string' && Number.isFinite(maya_7398[1]) && maya_7398[1] >= 0 && maya_7398[1] <= 1000
		)
		.map(milo_6881 => [milo_6881[0].slice(0, 80), milo_6881[1], Number.isFinite(milo_6881[2]) ? milo_6881[2] : 0])
	return {
		name: typeof aaron_8666.n === 'string' ? aaron_8666.n.slice(0, 30) : '',
		courses: nina_4378
	}
}
const isa_4088 = 'yalsifyActiveClassGroup'
function lucas_5684(lotte_7272, bas_4983 = {}) {
	return new Promise((lotte_7777, isa_9985) => {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: 'class-group-rpc',
				name: lotte_7272,
				args: bas_4983
			},
			finn_2995 => {
				if (chrome.runtime.lastError) isa_9985(new Error(chrome.runtime.lastError.message))
				else if (!finn_2995 || finn_2995.error) isa_9985(new Error(finn_2995?.error || 'Geen antwoord van de server.'))
				else lotte_7777(finn_2995.data)
			}
		)
	})
}
function milo_3147(lucas_1005, fleur_9074) {
	const maarten_3515 = lucas_1005.querySelector('.gg-group')
	if (!maarten_3515) return
	const katie_6640 = lisa_8495 => maarten_3515.querySelector(lisa_8495)
	const maya_3112 = katie_6640('.gg-group-me')
	const zoe_4374 = katie_6640('.gg-group-select')
	const milo_5969 = katie_6640('.gg-group-manage')
	const maya_1294 = katie_6640('.gg-group-members')
	const ines_7788 = katie_6640('.gg-group-result')
	const vera_1596 = isa_5468(fleur_9074)
	const tim_9065 = seppe_4009 => seppe_4009.trim().toLocaleLowerCase('nl')
	let mila_6308 = []
	let willem_2102 = null
	const daan_2056 = (olivia_2238, emma_8037 = false) => {
		ines_7788.innerHTML = olivia_2238 ? `<span class="${emma_8037 ? 'gg-compare-error' : 'gg-compare-hint'}">${sara_1460(olivia_2238)}</span>` : ''
	}
	const yvonne_7831 = () => maya_3112.value.trim().slice(0, 30)
	const koen_6062 = () => {
		if (yvonne_7831()) {
			chrome.storage.local.set({
				yalsifyCompareName: yvonne_7831()
			})
			return true
		}
		daan_2056('Vul eerst je naam in.', true)
		maya_3112.focus()
		return false
	}
	const leon_6559 = ben_3567 => `${lotte_2045}#lars_5258=${ben_3567}`
	const dylan_3812 = lucas_2775 => {
		const pieter_4433 = String(lucas_2775 || '').trim()
		const jules_8008 = pieter_4433.match(/join=([A-Za-z0-9]{6,12})/) || pieter_4433.match(/^([A-Za-z0-9]{8})$/)
		return jules_8008 ? jules_8008[1].toUpperCase() : ''
	}
	const xander_2906 = async jasmine_8409 => {
		try {
			await jasmine_8409()
		} catch (sara_6302) {
			const quinn_7755 = sara_6302.message || 'Er ging iets mis.'
			if (/log in om je klasgroepen/i.test(quinn_7755)) {
				ward_1638.textContent = 'Niet ingelogd bij de Yalsify-chat.'
				eli_5532.hidden = false
				maarten_7937 = false
				daan_2056('Log in bij de Yalsify-chat om je klasgroepen te zien.', true)
			} else daan_2056(quinn_7755, true)
		}
	}
	const ward_2987 = () => {
		katie_6640('.gg-group-pick').hidden = !mila_6308.length
		zoe_4374.innerHTML = mila_6308
			.map(
				willem_5309 =>
					`<option value="${sara_1460(willem_5309.id)}">${sara_1460(willem_5309.name)} · ${willem_5309.member_count} ${willem_5309.member_count === 1 ? 'lid' : 'leden'}${willem_5309.is_owner ? ' · eigenaar' : ''}</option>`
			)
			.join('')
		if (willem_2102) zoe_4374.value = willem_2102.id
	}
	const laura_9312 = () => {
		milo_5969.hidden = !willem_2102
		if (!willem_2102) {
			maya_1294.innerHTML = ''
			return
		}
		katie_6640('.gg-group-owner').hidden = !willem_2102.is_owner
		katie_6640('.gg-group-member-actions').hidden = willem_2102.is_owner
		if (willem_2102.is_owner) katie_6640('.gg-group-link').value = leon_6559(willem_2102.join_code)
		const sara_3622 = willem_2102.members
		maya_1294.innerHTML = `<table class="gg-compare-table gg-group-table">
      <thead><tr><th>Leden (${sara_3622.length})</th><th>Vakken</th><th></th></tr></thead>
      <tbody>${sara_3622
			.map(
				stijn_3206 => `<tr>
            <th scope="row">${sara_1460(stijn_3206.name)}${stijn_3206.is_owner ? ' <span class="gg-group-tag">eigenaar</span>' : ''}${stijn_3206.me ? ' <span class="gg-group-tag">jij</span>' : ''}</th>
            <td>${Array.isArray(stijn_3206.courses) ? stijn_3206.courses.length : 0}</td>
            <td style="text-align:right">${willem_2102.is_owner && !stijn_3206.me ? `<button type="button" class="gg-group-chip" data-remove="${sara_1460(stijn_3206.user_id)}" data-name="${sara_1460(stijn_3206.name)}">Verwijder</button>` : ''}</td>
          </tr>`
			)
			.join('')}</tbody></table>`
		sofia_2129()
	}
	const sofia_2129 = () => {
		const xander_5388 = willem_2102.members
		const max_9175 = new Map()
		xander_5388.forEach((mila_1634, maya_3546) => {
			;(Array.isArray(mila_1634.courses) ? mila_1634.courses : []).forEach(emma_2492 => {
				if (!Array.isArray(emma_2492) || typeof emma_2492[0] !== 'string' || !Number.isFinite(emma_2492[1])) return
				const leon_8174 = tim_9065(emma_2492[0])
				if (!max_9175.has(leon_8174))
					max_9175.set(leon_8174, {
						label: emma_2492[0],
						values: []
					})
				max_9175.get(leon_8174).values.push({
					me: Boolean(mila_1634.me),
					pct: emma_2492[1]
				})
			})
		})
		let yannick_5836 = 0
		let isa_1189 = 0
		let vera_1194 = 0
		const quinn_6824 = [...max_9175.values()]
			.sort((yara_1405, yara_6500) => yara_1405.label.localeCompare(yara_6500.label, 'nl'))
			.map(dylan_7818 => {
				const jelle_2243 = dylan_7818.values.find(lucas_3056 => lucas_3056.me)
				const lisa_4178 = dylan_7818.values.reduce((willem_8659, anouk_6614) => willem_8659 + anouk_6614.pct, 0) / dylan_7818.values.length
				let yara_6494 = '<td>—</td>'
				let kevin_1927 = '—'
				if (jelle_2243) {
					const ward_5808 = jelle_2243.pct - lisa_4178
					const roos_1834 = ward_5808 > 0.05 ? 'gg-diff-up' : ward_5808 < -0.05 ? 'gg-diff-down' : ''
					yara_6494 = `<td class="${roos_1834}">${ward_5808 > 0 ? '+' : ''}${ward_5808.toFixed(1)}%</td>`
					kevin_1927 = `${dylan_7818.values.filter(pieter_5251 => pieter_5251.pct > jelle_2243.pct).length + 1}/${dylan_7818.values.length}`
					if (dylan_7818.values.length > 1) {
						vera_1194 += 1
						yannick_5836 += jelle_2243.pct
						isa_1189 += lisa_4178
					}
				}
				return `<tr><th scope="row">${sara_1460(dylan_7818.label)}</th><td>${jelle_2243 ? jelle_2243.pct.toFixed(1) + '%' : '—'}</td><td><strong>${lisa_4178.toFixed(1)}%</strong></td>${yara_6494}<td>${kevin_1927}</td></tr>`
			})
			.join('')
		if (xander_5388.length < 2) {
			ines_7788.innerHTML = '<p class="gg-compare-hint">Er zijn nog geen andere leden. Deel de join-link om het klasgemiddelde te zien.</p>'
			return
		}
		const tessa_4352 = vera_1194
			? `<p><strong>Klasgemiddelde (${xander_5388.length} personen):</strong> ${(isa_1189 / vera_1194).toFixed(1)}% · jij ${(yannick_5836 / vera_1194).toFixed(1)}% (${yannick_5836 >= isa_1189 ? '+' : ''}${((yannick_5836 - isa_1189) / vera_1194).toFixed(1)}%)</p>`
			: ''
		ines_7788.innerHTML = `${tessa_4352}
      <table class="gg-compare-table">
        <thead><tr><th>Vak</th><th>Jij</th><th>Klasgemiddelde</th><th>Verschil</th><th>Plaats</th></tr></thead>
        <tbody>${quinn_6824}</tbody>
      </table>`
	}
	const noah_4182 = async tim_1907 => {
		if (!tim_1907) {
			willem_2102 = null
			laura_9312()
			return
		}
		willem_2102 = await lucas_5684('class_group_get', {
			p_group: tim_1907
		})
		chrome.storage.local.set({
			[isa_4088]: tim_1907
		})
		ward_2987()
		laura_9312()
	}
	const seppe_6781 = async xander_9656 => {
		mila_6308 = (await lucas_5684('class_group_list')) || []
		await Promise.all(
			mila_6308.map(tim_3087 =>
				lucas_5684('class_group_update', {
					p_group: tim_3087.id,
					p_display_name: yvonne_7831() || 'Ik',
					p_courses: vera_1596
				}).catch(() => null)
			)
		)
		const sofia_6416 = await new Promise(leon_4091 =>
			chrome.storage.local.get(
				{
					[isa_4088]: ''
				},
				leon_4091
			)
		)
		const hans_2660 =
			[xander_9656, sofia_6416[isa_4088]].find(hans_3235 => hans_3235 && mila_6308.some(bram_3554 => bram_3554.id === hans_3235)) || mila_6308[0]?.id || null
		ward_2987()
		await noah_4182(hans_2660)
	}
	const ward_1638 = katie_6640('.gg-group-login-text')
	const eli_5532 = katie_6640('.gg-group-login-btn')
	let maarten_7937 = null
	const zoe_5498 = () =>
		new Promise(vera_8651 => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: 'status'
				},
				max_7200 => {
					void chrome.runtime.lastError
					const victor_8484 = max_7200?.data || max_7200 || {}
					const ben_6347 = Boolean(victor_8484.signedIn)
					const amber_4628 = victor_8484.nickname || victor_8484.user?.name || victor_8484.user?.email || ''
					ward_1638.textContent = ben_6347
						? `Ingelogd bij de Yalsify-chat${amber_4628 ? ' als ' + amber_4628 : ''}.`
						: 'Niet ingelogd bij de Yalsify-chat.'
					eli_5532.hidden = ben_6347
					const laura_5978 = maarten_7937 !== ben_6347
					maarten_7937 = ben_6347
					vera_8651({
						now: ben_6347,
						changed: laura_5978
					})
				}
			)
		})
	eli_5532.onclick = () => {
		if (typeof window.ggOpenGridGradesChat === 'function') window.ggOpenGridGradesChat()
		else window.open('https://codevictorini.github.io/yalsifyweb/chat.html#chat', '_blank', 'noopener')
	}
	const niels_7704 = async () => {
		const {now: yannick_7859, changed: leon_8494} = await zoe_5498()
		if (!leon_8494) return
		if (yannick_7859 && yvonne_7831()) xander_2906(() => seppe_6781(willem_2102?.id))
		else if (!yannick_7859) daan_2056('Log in bij de Yalsify-chat om je klasgroepen te zien.')
	}
	chrome.storage.onChanged.addListener((ruben_6479, leon_1785) => {
		if (leon_1785 === 'local' && ruben_6479.yalsify_chat_google_session && maarten_3515.isConnected) niels_7704()
	})
	chrome.storage.local.get(
		{
			yalsifyCompareName: ''
		},
		async aaron_8220 => {
			maya_3112.value = aaron_8220.yalsifyCompareName || ''
			const {now: alex_1125} = await zoe_5498()
			if (!alex_1125) daan_2056('Log in bij de Yalsify-chat om je klasgroepen te zien.')
			else if (maya_3112.value) xander_2906(() => seppe_6781())
			else daan_2056('Vul je naam in en maak of join een klasgroep.')
		}
	)
	zoe_4374.onchange = () => xander_2906(() => noah_4182(zoe_4374.value))
	maya_3112.addEventListener('change', () => {
		if (yvonne_7831()) {
			chrome.storage.local.set({
				yalsifyCompareName: yvonne_7831()
			})
			xander_2906(() => seppe_6781(willem_2102?.id))
		}
	})
	katie_6640('.gg-group-make').onclick = () =>
		xander_2906(async () => {
			if (!koen_6062()) return
			if (!vera_1596.length) throw new Error('Er zijn nog geen punten om te delen.')
			const tessa_7530 = await lucas_5684('class_group_create', {
				p_name: katie_6640('.gg-group-name').value,
				p_display_name: yvonne_7831(),
				p_courses: vera_1596
			})
			katie_6640('.gg-group-name').value = ''
			await seppe_6781(tessa_7530.id)
		})
	katie_6640('.gg-group-join').onclick = () =>
		xander_2906(async () => {
			if (!koen_6062()) return
			const sara_6102 = dylan_3812(katie_6640('.gg-group-code').value)
			if (!sara_6102) throw new Error('Dit is geen geldige join-link.')
			if (!vera_1596.length) throw new Error('Er zijn nog geen punten om te delen.')
			const olivia_7711 = await lucas_5684('class_group_join', {
				p_code: sara_6102,
				p_display_name: yvonne_7831(),
				p_courses: vera_1596
			})
			katie_6640('.gg-group-code').value = ''
			await seppe_6781(olivia_7711.id)
		})
	katie_6640('.gg-group-copy').onclick = async () => {
		const koen_3495 = katie_6640('.gg-group-link')
		try {
			await navigator.clipboard.writeText(koen_3495.value)
			daan_2056('Join-link gekopieerd. Stuur hem naar je klasgenoten.')
		} catch {
			koen_3495.select()
			daan_2056('Kopieer de link met Ctrl+C.')
		}
	}
	katie_6640('.gg-group-renew').onclick = () =>
		xander_2906(async () => {
			if (!confirm('Een nieuwe link maken? De oude link werkt dan niet meer voor nieuwe leden.')) return
			await lucas_5684('class_group_regenerate_code', {
				p_group: willem_2102.id
			})
			await noah_4182(willem_2102.id)
			daan_2056('Nieuwe join-link gemaakt.')
		})
	katie_6640('.gg-group-delete').onclick = () =>
		xander_2906(async () => {
			if (!confirm(`Klasgroep ‘${willem_2102.name}’ voor iedereen verwijderen?`)) return
			await lucas_5684('class_group_delete', {
				p_group: willem_2102.id
			})
			willem_2102 = null
			await seppe_6781()
		})
	katie_6640('.gg-group-leave').onclick = () =>
		xander_2906(async () => {
			if (!confirm(`Klasgroep ‘${willem_2102.name}’ verlaten?`)) return
			await lucas_5684('class_group_leave', {
				p_group: willem_2102.id
			})
			willem_2102 = null
			await seppe_6781()
		})
	maya_1294.onclick = emma_2159 => {
		const thomas_2155 = emma_2159.target.closest('[data-remove]')
		if (!thomas_2155 || !willem_2102) return
		xander_2906(async () => {
			if (!confirm(`${thomas_2155.dataset.name} uit de klasgroep verwijderen?`)) return
			await lucas_5684('class_group_remove_member', {
				p_group: willem_2102.id,
				p_user: thomas_2155.dataset.remove
			})
			await noah_4182(willem_2102.id)
			await seppe_6781(willem_2102?.id)
		})
	}
}
function xander_8556(yannick_6243, koen_9438) {
	milo_3147(yannick_6243, koen_9438)
	const casper_6472 = yannick_6243.querySelector('.gg-compare')
	if (!casper_6472) return
	const pieter_9838 = victor_2208 => casper_6472.querySelector(victor_2208)
	const jasmine_1971 = pieter_9838('.gg-compare-name')
	const lotte_4396 = pieter_9838('.gg-compare-share')
	const lotte_3169 = pieter_9838('.gg-compare-link')
	const nina_9203 = pieter_9838('.gg-compare-result')
	const victor_6210 = isa_5468(koen_9438)
	chrome.storage.local.get(
		{
			yalsifyCompareName: ''
		},
		yvonne_2893 => {
			if (!jasmine_1971.value) jasmine_1971.value = yvonne_2893.yalsifyCompareName || ''
		}
	)
	pieter_9838('.gg-compare-make').onclick = async () => {
		if (!victor_6210.length) {
			nina_9203.innerHTML = '<span class="gg-compare-error">Er zijn nog geen punten om te delen.</span>'
			return
		}
		const zoe_7465 = jasmine_1971.value.trim().slice(0, 30)
		chrome.storage.local.set({
			yalsifyCompareName: zoe_7465
		})
		const niels_7509 = await bas_5550({
			v: 1,
			n: zoe_7465,
			t: Date.now(),
			c: victor_6210
		})
		lotte_3169.value = `${lotte_2045}#${niels_7509}`
		lotte_4396.hidden = false
		lotte_3169.select()
		nina_9203.textContent = 'Stuur deze link naar je klasgenoot. Hij of zij plakt hem bij ‘Vergelijk’.'
	}
	pieter_9838('.gg-compare-copy').onclick = async () => {
		try {
			await navigator.clipboard.writeText(lotte_3169.value)
			nina_9203.textContent = 'Link gekopieerd.'
		} catch {
			lotte_3169.select()
			nina_9203.textContent = 'Kopieer de link met Ctrl+C.'
		}
	}
	pieter_9838('.gg-compare-run').onclick = async () => {
		try {
			const yannick_4852 = await eva_1261(pieter_9838('.gg-compare-input').value)
			const laura_4028 = sara_8591 => sara_8591.trim().toLocaleLowerCase('nl')
			const ward_8918 = new Map(victor_6210.map(fleur_3191 => [laura_4028(fleur_3191[0]), fleur_3191]))
			const ines_4630 = new Map(yannick_4852.courses.map(finn_1070 => [laura_4028(finn_1070[0]), finn_1070]))
			const zoe_3017 = [...new Set([...ward_8918.keys(), ...ines_4630.keys()])].sort((yara_9269, aaron_9211) => yara_9269.localeCompare(aaron_9211, 'nl'))
			const luna_2524 = sara_1460(yannick_4852.name || 'Klasgenoot')
			let stijn_5896 = 0
			let daan_7192 = 0
			let ward_7209 = 0
			const wout_7844 = zoe_3017
				.map(milo_8340 => {
					const pieter_4130 = ward_8918.get(milo_8340)
					const lars_6222 = ines_4630.get(milo_8340)
					const yvonne_3366 = sara_1460((pieter_4130 || lars_6222)[0])
					if (pieter_4130 && lars_6222) {
						stijn_5896 += 1
						daan_7192 += pieter_4130[1]
						ward_7209 += lars_6222[1]
						const leon_7151 = pieter_4130[1] - lars_6222[1]
						const amber_8348 = leon_7151 > 0.05 ? 'gg-diff-up' : leon_7151 < -0.05 ? 'gg-diff-down' : ''
						return `<tr><th scope="row">${yvonne_3366}</th><td>${pieter_4130[1].toFixed(1)}%</td><td>${lars_6222[1].toFixed(1)}%</td><td class="${amber_8348}">${leon_7151 > 0 ? '+' : ''}${leon_7151.toFixed(1)}%</td></tr>`
					}
					return `<tr><th scope="row">${yvonne_3366}</th><td>${pieter_4130 ? pieter_4130[1].toFixed(1) + '%' : '—'}</td><td>${lars_6222 ? lars_6222[1].toFixed(1) + '%' : '—'}</td><td>—</td></tr>`
				})
				.join('')
			if (!stijn_5896) {
				nina_9203.innerHTML = '<span class="gg-compare-error">Jullie hebben geen vakken met dezelfde naam. Controleer of je de juiste link hebt.</span>'
				return
			}
			const lars_6518 = daan_7192 / stijn_5896
			const olivia_4861 = ward_7209 / stijn_5896
			const niels_5629 = lars_6518 - olivia_4861
			nina_9203.innerHTML = `
        <p><strong>Gemiddeld over ${stijn_5896} gedeelde vakken:</strong> jij ${lars_6518.toFixed(1)}% · ${luna_2524} ${olivia_4861.toFixed(1)}% (${niels_5629 > 0 ? '+' : ''}${niels_5629.toFixed(1)}%)</p>
        <table class="gg-compare-table">
          <thead><tr><th>Vak</th><th>Jij</th><th>${luna_2524}</th><th>Verschil</th></tr></thead>
          <tbody>${wout_7844}</tbody>
        </table>`
		} catch (anouk_9298) {
			nina_9203.innerHTML = `<span class="gg-compare-error">${sara_1460(anouk_9298.message || 'De code kon niet worden gelezen.')}</span>`
		}
	}
}
function sam_6228(rick_3279, daan_3039) {
	xander_8556(rick_3279, daan_3039)
	const xander_2385 = document.getElementById('luna_3177')
	if (xander_2385) {
		xander_2385.disabled = daan_3039.length === 0
		xander_2385.onclick = () => willem_8161('yals', daan_3039, xander_2385)
	}
	const jules_8854 = rick_3279.querySelector('.gg-goal-course')
	const laura_7951 = rick_3279.querySelector('.gg-goal-target')
	const ben_2083 = rick_3279.querySelector('.gg-goal-result')
	const laura_9736 = rick_3279.querySelector('.gg-average-course')
	const max_8321 = rick_3279.querySelector('.gg-average-grade')
	const yara_6659 = rick_3279.querySelector('.gg-average-weight')
	const wout_1382 = rick_3279.querySelector('.gg-average-result')
	const yannick_9839 = () => {
		if (!laura_9736 || !max_8321 || !yara_6659 || !wout_1382) return
		const lucas_7761 = daan_3039.filter(
			lotte_7610 =>
				lotte_7610.course === laura_9736.value &&
				Number.isFinite(lotte_7610.actualNumerator) &&
				Number.isFinite(lotte_7610.actualDenominator) &&
				lotte_7610.actualDenominator > 0
		)
		const aaron_6233 = Number(max_8321.value),
			casper_6851 = Number(yara_6659.value)
		if (!lucas_7761.length) {
			wout_1382.textContent = 'Voor dit vak zijn geen scorepunten beschikbaar.'
			return
		}
		if (!Number.isFinite(aaron_6233) || aaron_6233 < 0 || aaron_6233 > 100 || !Number.isFinite(casper_6851) || casper_6851 <= 0) {
			wout_1382.textContent = 'Vul een cijfer van 0–100% en een weging groter dan 0 in.'
			return
		}
		const kevin_8814 = lucas_7761.reduce(
			(jelle_2010, jasmine_3820) => ({
				n: jelle_2010.n + jasmine_3820.actualNumerator,
				d: jelle_2010.d + jasmine_3820.actualDenominator
			}),
			{
				n: 0,
				d: 0
			}
		)
		const anouk_8340 = (kevin_8814.n / kevin_8814.d) * 100
		const thomas_6697 = ((kevin_8814.n + (aaron_6233 / 100) * casper_6851) / (kevin_8814.d + casper_6851)) * 100
		wout_1382.textContent = 'Huidig ' + anouk_8340.toFixed(1) + '% → na deze evaluatie ' + thomas_6697.toFixed(1) + '% (weging ' + casper_6851 + ').'
	}
	const stijn_7446 = () => {
		if (laura_9736 && yara_6659 && !yara_6659.dataset.userEdited) {
			const jelle_7082 = daan_3039.filter(
				quinn_3544 => quinn_3544.course === laura_9736.value && Number.isFinite(quinn_3544.actualDenominator) && quinn_3544.actualDenominator > 0
			)
			if (jelle_7082.length)
				yara_6659.value = (jelle_7082.reduce((victor_1385, yara_7305) => victor_1385 + yara_7305.actualDenominator, 0) / jelle_7082.length).toFixed(1)
		}
		yannick_9839()
	}
	laura_9736?.addEventListener('change', stijn_7446)
	max_8321?.addEventListener('input', yannick_9839)
	yara_6659?.addEventListener('input', () => {
		yara_6659.dataset.userEdited = 'true'
		yannick_9839()
	})
	stijn_7446()
	const tim_5925 = () => {
		if (!jules_8854 || !laura_7951 || !ben_2083) return
		const ruben_2602 = daan_3039
			.filter(anouk_6913 => anouk_6913.course === jules_8854.value && Number.isFinite(anouk_6913.actualPercent))
			.map(yvonne_4553 => yvonne_4553.actualPercent)
		const vera_7164 = Number(laura_7951.value)
		if (!ruben_2602.length) {
			ben_2083.textContent = 'Voor dit vak zijn geen scorepunten beschikbaar.'
			return
		}
		if (!Number.isFinite(vera_7164) || vera_7164 < 0 || vera_7164 > 100) {
			ben_2083.textContent = 'Kies een doel tussen 0 en 100%.'
			return
		}
		const isa_9248 = vera_7164 * (ruben_2602.length + 1) - ruben_2602.reduce((hans_4102, ward_5548) => hans_4102 + ward_5548, 0)
		ben_2083.textContent =
			isa_9248 <= 0
				? `Je staat al op minstens ${vera_7164.toFixed(0)}% gemiddeld.`
				: isa_9248 > 100
					? `Voor ${vera_7164.toFixed(0)}% is meer dan 100% nodig op de volgende evaluatie.`
					: `Je hebt ${isa_9248.toFixed(1)}% nodig op de volgende evaluatie.`
	}
	jules_8854?.addEventListener('change', tim_5925)
	laura_7951?.addEventListener('input', tim_5925)
	tim_5925()
	const isa_5562 = rick_3279.querySelector('.gg-points-table')
	if (!isa_5562) return
	let ruben_1021 = document.getElementById('laura_9805')
	if (!ruben_1021) {
		ruben_1021 = document.createElement('div')
		ruben_1021.id = 'laura_9805'
		ruben_1021.hidden = true
		document.body.appendChild(ruben_1021)
	}
	const maya_3851 = jules_7303 => {
		const quinn_8407 = jules_7303.dataset
		ruben_1021.innerHTML = `<b>${sara_1460(quinn_8407.name || 'Evaluatie')}</b>
      <span>${sara_1460(quinn_8407.course)}${quinn_8407.period ? ' · ' + sara_1460(quinn_8407.period) : ''}</span>
      <span>${sara_1460(quinn_8407.score)}${quinn_8407.pct ? ' · ' + sara_1460(quinn_8407.pct) : ''}${quinn_8407.date && quinn_8407.date !== '—' ? ' · ' + sara_1460(quinn_8407.date) : ''}</span>`
		ruben_1021.hidden = false
		const pieter_1243 = jules_7303.getBoundingClientRect()
		const jules_6625 = ruben_1021.offsetWidth
		const roos_2857 = ruben_1021.offsetHeight
		const seppe_7668 = Math.min(Math.max(8, pieter_1243.left + pieter_1243.width / 2 - jules_6625 / 2), window.innerWidth - jules_6625 - 8)
		const kevin_9777 = pieter_1243.top - roos_2857 - 8 >= 8 ? pieter_1243.top - roos_2857 - 8 : pieter_1243.bottom + 8
		ruben_1021.style.left = seppe_7668 + 'px'
		ruben_1021.style.top = kevin_9777 + 'px'
	}
	const stefan_8531 = () => {
		ruben_1021.hidden = true
	}
	isa_5562.addEventListener('mouseover', bram_4996 => {
		const zoe_8836 = bram_4996.target.closest('.gg-pcell')
		if (zoe_8836) maya_3851(zoe_8836)
	})
	isa_5562.addEventListener('mouseout', lucas_5128 => {
		if (lucas_5128.target.closest('.gg-pcell')) stefan_8531()
	})
	isa_5562.addEventListener('focusin', maya_2457 => {
		const lars_2069 = maya_2457.target.closest('.gg-pcell')
		if (lars_2069) maya_3851(lars_2069)
	})
	isa_5562.addEventListener('focusout', stefan_8531)
	document.getElementById('jasmine_5509')?.addEventListener('scroll', stefan_8531, {
		passive: true
	})
	const lotte_5563 = rick_3279.querySelector('.gg-points-tools .gg-search')
	const hans_3288 = rick_3279.querySelector('.gg-sort')
	const hans_4557 = rick_3279.querySelector('.gg-points-count')
	if (hans_3288 && ['date-desc', 'date-asc', 'course-asc', 'score-desc', 'score-asc'].includes(luna_8108.sortOrder)) hans_3288.value = luna_8108.sortOrder
	const emma_3257 = () => {
		const sara_3271 = lotte_5563.value.trim().toLocaleLowerCase()
		const roos_8455 = [...isa_5562.tBodies[0].rows].filter(dylan_8298 => !dylan_8298.classList.contains('gg-empty-row'))
		roos_8455.forEach(max_5883 => {
			max_5883.hidden = Boolean(sara_3271) && !(max_5883.dataset.search || max_5883.textContent.toLocaleLowerCase()).includes(sara_3271)
		})
		const eva_8120 = roos_8455.filter(anouk_4075 => !anouk_4075.hidden)
		const [olivia_5876, ben_6494] = hans_3288.value.split('-')
		eva_8120
			.sort((seppe_5900, luna_6993) => {
				let casper_3146 = 0
				if (olivia_5876 === 'course') casper_3146 = seppe_5900.dataset.course.localeCompare(luna_6993.dataset.course)
				if (olivia_5876 === 'date') casper_3146 = seppe_5900.dataset.date.localeCompare(luna_6993.dataset.date)
				if (olivia_5876 === 'score') casper_3146 = Number(seppe_5900.dataset.percent) - Number(luna_6993.dataset.percent)
				return ben_6494 === 'desc' ? -casper_3146 : casper_3146
			})
			.forEach(mila_8344 => isa_5562.tBodies[0].appendChild(mila_8344))
		if (hans_4557) {
			const leon_9061 = nina_5096 => nina_5096.reduce((isa_8392, eva_8476) => isa_8392 + Number(eva_8476.dataset.count || 1), 0)
			hans_4557.textContent = `${leon_9061(eva_8120)} van ${leon_9061(roos_8455)} punten`
		}
	}
	lotte_5563.addEventListener('input', emma_3257)
	hans_3288.addEventListener('change', () => {
		emma_3257()
		luna_8108.sortOrder = hans_3288.value
		chrome.storage.local.set({
			[zoe_8860]: luna_8108
		})
		const jules_9499 = document.querySelector(`#${isa_2491} [data-gg-setting="sortOrder"]`)
		if (jules_9499) jules_9499.value = hans_3288.value
	})
	rick_3279.querySelector('.gg-export-csv')?.addEventListener('click', () => {
		const tim_3107 = new Set(
			[...isa_5562.tBodies[0].rows].filter(nina_5753 => !nina_5753.hidden && nina_5753.dataset.course).map(yvonne_4149 => yvonne_4149.dataset.course)
		)
		const jules_6441 = bas_4034 => `"${String(bas_4034 ?? '').replace(/"/g, '""')}"`
		const lars_5037 = [
			['Periode', 'Vak', 'Evaluatie', 'Datum', 'Punten', 'Percentage'],
			...daan_3039
				.filter(olivia_2383 => tim_3107.has(olivia_2383.course.toLocaleLowerCase()))
				.map(xander_3651 => [
					xander_3651.period,
					xander_3651.course,
					xander_3651.name,
					xander_3651.date,
					xander_3651.score,
					xander_3651.percent === null ? '' : xander_3651.percent.toFixed(1) + '%'
				])
		]
			.map(ruben_5346 => ruben_5346.map(jules_6441).join(','))
			.join('\r\n')
		const emma_3360 = URL.createObjectURL(
			new Blob(['\uFEFF', lars_5037], {
				type: 'text/csv;charset=utf-8'
			})
		)
		const thomas_5995 = document.createElement('a')
		thomas_5995.href = emma_3360
		thomas_5995.download = 'yalsify-punten.csv'
		document.body.appendChild(thomas_5995)
		thomas_5995.click()
		thomas_5995.remove()
		window.setTimeout(() => URL.revokeObjectURL(emma_3360), 1000)
	})
	rick_3279.querySelector('.gg-export-json')?.addEventListener('click', () => {
		const ruben_1373 = new Set(
			[...isa_5562.tBodies[0].rows].filter(tessa_3192 => !tessa_3192.hidden && tessa_3192.dataset.course).map(wout_1237 => wout_1237.dataset.course)
		)
		const jasmine_2286 = new Map()
		daan_3039
			.filter(max_1061 => ruben_1373.has(max_1061.course.toLocaleLowerCase()))
			.forEach(yvonne_3711 => {
				if (!jasmine_2286.has(yvonne_3711.course)) jasmine_2286.set(yvonne_3711.course, [])
				jasmine_2286.get(yvonne_3711.course).push({
					period: yvonne_3711.period,
					name: yvonne_3711.name,
					date: yvonne_3711.date === '—' ? null : yvonne_3711.date,
					score: yvonne_3711.score,
					percent: yvonne_3711.percent === null ? null : Math.round(yvonne_3711.percent * 10) / 10
				})
			})
		const yannick_6104 = [...jasmine_2286.entries()]
			.sort((finn_3736, leon_7198) => finn_3736[0].localeCompare(leon_7198[0], 'nl'))
			.map(([eva_7030, emma_2112]) => {
				let yannick_3081 = 0
				let lars_2456 = 0
				emma_2112.forEach(fleur_4217 => {
					const maya_6367 = String(fleur_4217.score).match(/^([\d,.]+)\/([\d,.]+)$/)
					if (maya_6367) {
						yannick_3081 += parseFloat(maya_6367[1].replace(',', '.'))
						lars_2456 += parseFloat(maya_6367[2].replace(',', '.'))
					}
				})
				return {
					course: eva_7030,
					average: lars_2456 > 0 ? Math.round((yannick_3081 / lars_2456) * 1000) / 10 : null,
					points: emma_2112
				}
			})
		const kevin_5026 = JSON.stringify(
			{
				exportedAt: new Date().toISOString(),
				source: 'Yalsify',
				courses: yannick_6104
			},
			null,
			2
		)
		const roos_9506 = URL.createObjectURL(
			new Blob([kevin_5026], {
				type: 'application/json;charset=utf-8'
			})
		)
		const ben_5166 = document.createElement('a')
		ben_5166.href = roos_9506
		ben_5166.download = 'yalsify-punten.json'
		document.body.appendChild(ben_5166)
		ben_5166.click()
		ben_5166.remove()
		window.setTimeout(() => URL.revokeObjectURL(roos_9506), 1000)
	})
	emma_3257()
}
function amber_6344(maarten_7247) {
	return {
		format: 'yalsify-grades',
		version: 1,
		exportedAt: new Date().toISOString(),
		grades: maarten_7247.map(yara_8504 => ({
			period: yara_8504.period,
			course: yara_8504.course,
			name: yara_8504.name,
			date: yara_8504.date,
			score: yara_8504.actualScore,
			percent: yara_8504.actualPercent
		}))
	}
}
function hans_2858(pieter_3301) {
	const leon_9575 = amber_6344(pieter_3301)
	chrome.storage.local.set(
		{
			[stefan_8709]: leon_9575
		},
		() => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de punten niet lokaal bewaren:', chrome.runtime.lastError.message)
			}
		}
	)
}
function willem_8161(sofia_3736, seppe_4315, ruben_2308) {
	const sam_8741 = eva_7798[sofia_3736]
	const lars_3027 = xander_4476[sofia_3736]
	if (!sam_8741 || !lars_3027 || lars_3027.popup || !seppe_4315.length) return
	const koen_4636 = new URL(sam_8741.url)
	koen_4636.searchParams.set('origin', location.origin)
	const olivia_8971 = window.open(koen_4636.toString(), '_blank')
	if (!olivia_8971) {
		alert(sam_8741.popupMessage)
		return
	}
	lars_3027.popup = olivia_8971
	lars_3027.button = ruben_2308
	lars_3027.payload = amber_6344(seppe_4315)
	ruben_2308.disabled = true
	ruben_2308.textContent = sam_8741.connecting
	lars_3027.timeout = window.setTimeout(() => {
		if (lars_3027.popup !== olivia_8971) return
		jelle_9855(sofia_3736)
		alert(sam_8741.timeoutMessage)
	}, 30000)
}
function seppe_8350(lars_9746) {
	const fleur_2523 = Object.keys(xander_4476).find(
		ben_2283 => lars_9746.origin === eva_7798[ben_2283].origin && lars_9746.source === xander_4476[ben_2283].popup
	)
	if (!fleur_2523) return
	const maarten_1050 = eva_7798[fleur_2523]
	const koen_5145 = xander_4476[fleur_2523]
	if (lars_9746.data?.type === 'yalsify-grades-sync-ready' && typeof lars_9746.data.nonce === 'string') {
		koen_5145.nonce = lars_9746.data.nonce
		koen_5145.popup.postMessage(
			{
				type: 'yalsify-grades-sync-data',
				nonce: koen_5145.nonce,
				payload: koen_5145.payload
			},
			maarten_1050.origin
		)
		if (koen_5145.button) koen_5145.button.textContent = maarten_1050.sent
		return
	}
	if (lars_9746.data?.type === 'yalsify-grades-sync-received' && lars_9746.data.nonce === koen_5145.nonce) {
		const max_9027 = koen_5145.button
		if (max_9027) {
			max_9027.disabled = false
			max_9027.textContent = 'Gesynchroniseerd'
			window.setTimeout(() => {
				if (!koen_5145.popup && koen_5145.button === max_9027 && max_9027.textContent === 'Gesynchroniseerd') {
					max_9027.textContent = maarten_1050.label
				}
			}, 3000)
		}
		jelle_9855(fleur_2523, false)
	}
}
function jelle_9855(wout_1663, seppe_6371 = true) {
	const mila_5307 = eva_7798[wout_1663]
	const koen_7860 = xander_4476[wout_1663]
	if (!mila_5307 || !koen_7860) return
	if (koen_7860.timeout) window.clearTimeout(koen_7860.timeout)
	koen_7860.timeout = null
	if (seppe_6371 && koen_7860.button) {
		koen_7860.button.disabled = false
		koen_7860.button.textContent = mila_5307.label
	}
	koen_7860.popup = null
	koen_7860.payload = null
	koen_7860.nonce = null
	if (seppe_6371) koen_7860.button = null
}
function nina_5837(koen_1605, roos_2831) {
	if (nina_7562 === '100') return roos_2831
	if (nina_7562 === '0') return 0
	return koen_1605
}
function lucas_5172(yvonne_9293) {
	const fleur_4160 = yvonne_9293.match(/^([\d,.]+)\/([\d,.]+)$/)
	if (!fleur_4160 || nina_7562 === 'actual') return yvonne_9293 || '—'
	const jelle_8523 = parseFloat(fleur_4160[1].replace(',', '.'))
	const leon_2615 = parseFloat(fleur_4160[2].replace(',', '.'))
	return `${nina_5837(jelle_8523, leon_2615)}/${leon_2615}`
}
function koen_8818(sara_5559, bas_8251) {
	const jasmine_7527 = Number(sara_5559)
	return Number.isFinite(jasmine_7527) && jasmine_7527 >= 1 && jasmine_7527 <= 100 ? Math.round(jasmine_7527 * 10) / 10 : bas_8251
}
function alex_1192() {
	const ines_8538 = koen_8818(luna_8108.passMark, 50)
	const aaron_5401 = Math.max(ines_8538, koen_8818(luna_8108.goodMark, 70))
	return {
		pass: ines_8538,
		good: aaron_5401
	}
}
function casper_5876(rick_2833) {
	const sara_3762 = alex_1192()
	return rick_2833 >= sara_3762.good ? 'ok' : rick_2833 >= sara_3762.pass ? 'mid' : 'low'
}
function lucas_9540(niels_1779) {
	const victor_9386 = alex_1192()
	return niels_1779 >= victor_9386.good ? '#16a34a' : niels_1779 >= victor_9386.pass ? '#d97706' : '#dc2626'
}
function leon_5120(isa_7495, lotte_2162, lotte_3656, daan_1821) {
	const jasmine_3763 = alex_1192()
	if (!lotte_2162)
		return {
			text: 'Nog geen punten. Zodra er punten zijn, zie je hier hoe je ervoor staat.',
			happy: false
		}
	const roos_4160 = daan_1821 > 0 && lotte_3656 ? ` Let wel op ${lotte_3656}.` : ''
	if (isa_7495 >= Math.max(jasmine_3763.good + 10, 85))
		return {
			text: 'Dit loopt heel goed. Hou het zo vol.' + roos_4160,
			happy: true
		}
	if (isa_7495 >= jasmine_3763.good)
		return {
			text: 'Mooi gemiddelde, je zit boven de grens voor goed.' + roos_4160,
			happy: true
		}
	if (isa_7495 >= jasmine_3763.pass)
		return {
			text: 'Je bent voldoende. Met nog een paar goede toetsen zit je bij goed.' + roos_4160,
			happy: false
		}
	if (isa_7495 >= jasmine_3763.pass - 5)
		return {
			text: `Net onder de grens, maar dat haal je nog.${lotte_3656 ? ` Begin bij ${lotte_3656}.` : ''}`,
			happy: false
		}
	return {
		text: `Dit is lastig. Pak eerst je zwakste vak aan${lotte_3656 ? `: ${lotte_3656}` : ''}.`,
		happy: false
	}
}
function emma_8141(maya_1760) {
	return {
		main: `Gemiddeld ${maya_1760.toFixed(1)}%`,
		sub: 'Berekening op basis van de beschikbare resultaten.'
	}
}
const emma_6309 = [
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
const roos_3946 =
	'class="gg-tab-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const lisa_6182 = {
	Overzicht: `<svg ${roos_3946}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
	Trends: `<svg ${roos_3946}><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>`,
	Periodes: `<svg ${roos_3946}><rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/></svg>`,
	Weken: `<svg ${roos_3946}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></svg>`,
	Kalender: `<svg ${roos_3946}><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><circle cx="8.5" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="15" r="1" fill="currentColor"/><circle cx="15.5" cy="15" r="1" fill="currentColor"/></svg>`,
	'Wat als': `<svg ${roos_3946}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/></svg>`,
	Rapport: `<svg ${roos_3946}><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><polyline points="14 3 14 8 19 8"/><line x1="9" y1="17" x2="9" y2="13"/><line x1="12" y1="17" x2="12" y2="11"/><line x1="15" y1="17" x2="15" y2="14"/></svg>`,
	Vergelijken: `<svg ${roos_3946}><line x1="6" y1="20" x2="6" y2="11"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="14"/></svg>`
}
function isa_2453(jasmine_4513, daan_6406 = 'Overzicht') {
	const bram_9841 = Object.keys(jasmine_4513)
	if (!bram_9841.length) {
		const ruben_8504 = document.getElementById('jasmine_5509')
		if (ruben_8504) ruben_8504.innerHTML = `<div class="gg-loading">Geen resultaten gevonden.</div>`
		return
	}
	const eli_7079 = document.getElementById('niels_7299')
	if (eli_7079) {
		eli_7079.innerHTML = ''
		const zara_2250 = ['Overzicht', 'Trends', 'Periodes', 'Weken', 'Kalender', 'Wat als', 'Vergelijken', 'Rapport']
		const seppe_8991 = bram_9841.includes(daan_6406) ? 'Overzicht' : daan_6406
		zara_2250.forEach(leon_8168 => {
			const sam_9004 = document.createElement('button')
			const maya_6665 = leon_8168 === seppe_8991
			sam_9004.className = 'gg-tab' + (maya_6665 ? ' gg-active' : '')
			sam_9004.innerHTML = `${lisa_6182[leon_8168] || ''}<span>${leon_8168}</span>`
			sam_9004.setAttribute('role', 'tab')
			sam_9004.setAttribute('aria-selected', maya_6665 ? 'true' : 'false')
			sam_9004.addEventListener('click', () => {
				const lucas_9277 = document.querySelector(`#${isa_2491} .gg-title`)
				if (lucas_9277) lucas_9277.textContent = 'Puntenoverzicht'
				eli_7079.querySelectorAll('.gg-tab').forEach(kevin_9341 => {
					kevin_9341.classList.remove('gg-active')
					kevin_9341.setAttribute('aria-selected', 'false')
				})
				sam_9004.classList.add('gg-active')
				sam_9004.setAttribute('aria-selected', 'true')
				lucas_3211(leon_8168, jasmine_4513)
			})
			eli_7079.appendChild(sam_9004)
		})
	}
	if (bram_9841.includes(daan_6406)) noah_6001 = daan_6406
	lucas_3211(eva_6662(daan_6406) ? daan_6406 : 'Overzicht', jasmine_4513)
}
function eva_6662(lucas_5578) {
	return ['Overzicht', 'Trends', 'Periodes', 'Weken', 'Kalender', 'Wat als', 'Vergelijken', 'Rapport'].includes(lucas_5578)
}
function tim_6681(maarten_5151) {
	const bram_5225 = document.getElementById('jasmine_5509')
	if (!bram_5225) return
	const luna_1594 = Object.keys(maarten_5151)
	const isa_5788 = [...new Set(luna_1594.flatMap(hans_7526 => Object.keys(maarten_5151[hans_7526])))].sort()
	let amber_8128 = 0,
		dylan_7299 = 0
	const casper_2828 = {},
		jelle_9378 = {}
	luna_1594.forEach(rick_8153 => {
		jelle_9378[rick_8153] = {
			n: 0,
			d: 0
		}
	})
	for (const koen_3268 of isa_5788) {
		casper_2828[koen_3268] = {
			n: 0,
			d: 0
		}
		for (const sofia_5381 of luna_1594) {
			for (const hans_5319 of maarten_5151[sofia_5381][koen_3268] || []) {
				const milo_5464 = hans_5319.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
				if (!milo_5464) continue
				const vera_9879 = parseFloat(milo_5464[1].replace(',', '.')),
					hans_7795 = parseFloat(milo_5464[2].replace(',', '.'))
				const fleur_7683 = nina_5837(vera_9879, hans_7795)
				casper_2828[koen_3268].n += fleur_7683
				casper_2828[koen_3268].d += hans_7795
				jelle_9378[sofia_5381].n += fleur_7683
				jelle_9378[sofia_5381].d += hans_7795
				amber_8128 += fleur_7683
				dylan_7299 += hans_7795
			}
		}
	}
	const {summaryHTML: yvonne_9678, avgPct: jelle_4325} = olivia_2840(casper_2828, amber_8128, dylan_7299, 'gg-ov-bar')
	const bas_9157 = {}
	for (const lotte_9521 of luna_1594) {
		for (const [tim_7315, ben_1073] of Object.entries(maarten_5151[lotte_9521])) {
			;(bas_9157[tim_7315] = bas_9157[tim_7315] || []).push(...ben_1073)
		}
	}
	const eli_9151 = `
    <div class="gg-tools">
      <input class="gg-search gg-overview-search" type="search" placeholder="Zoek een vak…" aria-label="Zoek een vak">
    </div>
    <div class="gg-cards">${rick_4907(bas_9157).cards}</div>`
	const rick_7340 = mila_8352(maarten_5151)
	hans_2858(rick_7340)
	bram_5225.innerHTML = yvonne_9678 + eli_9151 + fleur_9330(rick_7340, 'Alle punten')
	sam_6228(bram_5225, rick_7340)
	jules_6198(bram_5225, rick_7340)
	requestAnimationFrame(() => {
		const isa_5568 = document.getElementById('vera_4032')
		if (isa_5568) isa_5568.style.width = Math.min(jelle_4325, 100) + '%'
		bram_5225.querySelectorAll('.gg-card-bar').forEach(zoe_8945 => {
			zoe_8945.style.width = (zoe_8945.dataset.w || 0) + '%'
		})
	})
	bram_5225.querySelector('.gg-overview-search')?.addEventListener('input', tessa_2443 => {
		const thomas_5309 = tessa_2443.target.value.trim().toLowerCase()
		bram_5225.querySelectorAll('.gg-card').forEach(kevin_8919 => {
			kevin_8919.hidden = Boolean(thomas_5309) && !(kevin_8919.dataset.name || '').includes(thomas_5309)
		})
	})
}
async function jules_6198(katie_4461, roos_7895) {
	try {
		const anouk_1532 = [...katie_4461.querySelectorAll('.gg-card-vs:not([data-source])')]
		if (!anouk_1532.length) return
		const thomas_8505 = await new Promise(yannick_3263 =>
			chrome.storage.local.get(
				{
					[isa_4088]: ''
				},
				yannick_3263
			)
		)
		let max_7225 = thomas_8505[isa_4088]
		if (!max_7225) {
			const victor_8261 = (await lucas_5684('class_group_list')) || []
			max_7225 = victor_8261[0]?.id
		}
		if (!max_7225) return
		const eva_2568 = await lucas_5684('class_group_get', {
			p_group: max_7225
		})
		if (!eva_2568 || !Array.isArray(eva_2568.members) || eva_2568.members.length < 2) return
		const yannick_7178 = zara_2117 => String(zara_2117).trim().toLocaleLowerCase('nl')
		const rick_9921 = new Map(isa_5468(roos_7895).map(yvonne_8698 => [yannick_7178(yvonne_8698[0]), yvonne_8698[1]]))
		const alex_8624 = new Map()
		eva_2568.members.forEach(anouk_1666 => {
			;(Array.isArray(anouk_1666.courses) ? anouk_1666.courses : []).forEach(niels_9985 => {
				if (!Array.isArray(niels_9985) || typeof niels_9985[0] !== 'string' || !Number.isFinite(niels_9985[1])) return
				const isa_1613 = yannick_7178(niels_9985[0])
				const bram_2203 = anouk_1666.me && rick_9921.has(isa_1613) ? rick_9921.get(isa_1613) : niels_9985[1]
				if (!alex_8624.has(isa_1613)) alex_8624.set(isa_1613, [])
				alex_8624.get(isa_1613).push(bram_2203)
			})
		})
		anouk_1532.forEach(zara_7205 => {
			const bram_8957 = yannick_7178(zara_7205.dataset.course || '')
			const fleur_6018 = alex_8624.get(bram_8957)
			if (!fleur_6018 || fleur_6018.length < 2 || !rick_9921.has(bram_8957)) return
			const ines_2356 = fleur_6018.reduce((daan_7694, roos_9594) => daan_7694 + roos_9594, 0) / fleur_6018.length
			const zara_1457 = rick_9921.get(bram_8957) - ines_2356
			const kevin_7519 = niels_9770 => Math.abs(niels_9770).toFixed(1).replace('.', ',')
			let anouk_7534 = 'same'
			let jules_2408 = '≈ gelijk aan klas'
			if (zara_1457 > 0.5) {
				anouk_7534 = 'up'
				jules_2408 = `▲ ${kevin_7519(zara_1457)}% boven klas`
			} else if (zara_1457 < -0.5) {
				anouk_7534 = 'down'
				jules_2408 = `▼ ${kevin_7519(zara_1457)}% onder klas`
			}
			zara_7205.className = `gg-card-vs ${anouk_7534}`
			zara_7205.textContent = jules_2408
			zara_7205.title = `Klasgemiddelde ${kevin_7519(ines_2356)}% (${fleur_6018.length} personen in "${eva_2568.name}")`
			zara_7205.hidden = false
		})
	} catch (yvonne_9130) {}
}
function lucas_2660(mila_5534, fleur_6391) {
	let finn_6309 = 0
	let koen_6930 = 0
	let seppe_2310 = 0
	let bram_8165 = 0
	fleur_6391.forEach(pieter_6817 => {
		const eli_9740 = pieter_6817.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
		if (!eli_9740 || !pieter_6817.classAvg || !(pieter_6817.classAvg.d > 0)) return
		const maarten_6516 = parseFloat(eli_9740[2].replace(',', '.'))
		finn_6309 += parseFloat(eli_9740[1].replace(',', '.'))
		koen_6930 += (pieter_6817.classAvg.n / pieter_6817.classAvg.d) * maarten_6516
		seppe_2310 += maarten_6516
		bram_8165 += 1
	})
	if (!bram_8165 || seppe_2310 <= 0) return `<span class="gg-card-vs" data-course="${sara_1460(mila_5534)}" hidden></span>`
	const daan_5344 = ((finn_6309 - koen_6930) / seppe_2310) * 100
	const mila_7551 = seppe_2730 => Math.abs(seppe_2730).toFixed(1).replace('.', ',')
	const victor_5393 = daan_5344 > 0.5 ? 'up' : daan_5344 < -0.5 ? 'down' : 'same'
	const max_3822 = daan_5344 > 0.5 ? `▲ ${mila_7551(daan_5344)}% boven klas` : daan_5344 < -0.5 ? `▼ ${mila_7551(daan_5344)}% onder klas` : '≈ gelijk aan klas'
	const emma_8916 = `Klasgemiddelde van Smartschool: ${mila_7551((koen_6930 / seppe_2310) * 100)}% (op ${bram_8165} ${bram_8165 === 1 ? 'toets' : 'toetsen'})`
	return `<span class="gg-card-vs ${victor_5393}" data-course="${sara_1460(mila_5534)}" data-source="smartschool" title="${sara_1460(emma_8916)}">${max_3822}</span>`
}
function rick_4907(seppe_6022) {
	let daan_7536 = 0,
		mila_5487 = 0
	const pieter_4862 = Object.entries(seppe_6022)
		.map(([eli_1167, tessa_2969]) => {
			let lotte_9197 = 0,
				yannick_9263 = 0
			tessa_2969.forEach(max_8231 => {
				const tim_2856 = max_8231.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
				if (tim_2856) {
					const yvonne_3424 = parseFloat(tim_2856[1].replace(',', '.')),
						noah_9652 = parseFloat(tim_2856[2].replace(',', '.'))
					lotte_9197 += nina_5837(yvonne_3424, noah_9652)
					yannick_9263 += noah_9652
				}
			})
			if (yannick_9263 > 0) {
				daan_7536 += lotte_9197
				mila_5487 += yannick_9263
			}
			const bas_6582 = yannick_9263 > 0 ? (lotte_9197 / yannick_9263) * 100 : null
			const dylan_8244 = bas_6582 === null ? '#a0a8b0' : lucas_9540(bas_6582)
			const nina_4290 = tessa_2969
				.map(seppe_9315 => {
					const luna_2249 = seppe_9315.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
					const xander_2855 = luna_2249 ? parseFloat(luna_2249[1].replace(',', '.')) : null
					const thomas_3717 = luna_2249 ? parseFloat(luna_2249[2].replace(',', '.')) : null
					const zara_3730 = luna_2249 ? (nina_5837(xander_2855, thomas_3717) / thomas_3717) * 100 : null
					return `<span class="gg-chip" title="${sara_1460(seppe_9315.name || 'Evaluatie')}">
        ${sara_1460(lucas_5172(seppe_9315.desc))}
        <span class="gg-tip">${sara_1460(seppe_9315.name || 'Evaluatie')}</span>
      </span>`
				})
				.join('')
			const zara_9657 = tessa_2969.filter(rick_4646 => /^([\d,.]+)\/([\d,.]+)$/.test(rick_4646.desc)).length
			return `
      <div class="gg-card" data-name="${sara_1460(eli_1167.toLocaleLowerCase())}">
        <div class="gg-card-head">
          <div class="gg-card-main">
            <span class="gg-card-name" title="${sara_1460(eli_1167)}">${sara_1460(eli_1167)}</span>
            <span class="gg-card-count">${zara_9657} ${zara_9657 === 1 ? 'evaluatie' : 'evaluaties'}</span>
            ${lucas_2660(eli_1167, tessa_2969)}
          </div>
          <span class="gg-card-pct">${bas_6582 !== null ? zara_6435(lotte_9197, yannick_9263) : '—'}</span>
        </div>
        <div class="gg-card-bar-wrap">
          <div class="gg-card-bar" data-w="${bas_6582 !== null ? Math.min(bas_6582, 100).toFixed(1) : 0}" style="width:0%"></div>
        </div>
        <div class="gg-card-chips">${nina_4290}</div>
      </div>`
		})
		.join('')
	return {
		cards: pieter_4862,
		tN: daan_7536,
		tD: mila_5487
	}
}
function olivia_2840(hans_2329, amber_4376, isa_3571, olivia_1003) {
	const thomas_3600 = isa_3571 > 0 ? (amber_4376 / isa_3571) * 100 : 0
	const vera_8608 = Object.keys(hans_2329)
		.filter(hans_9971 => hans_2329[hans_9971].d > 0)
		.map(yvonne_6154 => ({
			name: yvonne_6154,
			pct: (hans_2329[yvonne_6154].n / hans_2329[yvonne_6154].d) * 100
		}))
		.sort((katie_4312, max_8590) => max_8590.pct - katie_4312.pct)
	const luna_6560 = vera_8608[0]
	const willem_3467 = vera_8608[vera_8608.length - 1]
	const maarten_9049 = alex_1192()
	const fleur_1593 = vera_8608.filter(ward_6714 => ward_6714.pct < maarten_9049.pass).length
	const tessa_7013 = vera_8608.filter(noah_1701 => noah_1701.pct >= maarten_9049.pass).length
	const lucas_1243 = emma_8141(thomas_3600)
	const kevin_3924 = leon_5120(thomas_3600, isa_3571 > 0, willem_3467?.name, fleur_1593)
	if (lucas_7286()) kevin_3924.text = 'Gelukkige verjaardag! 🎉 ' + kevin_3924.text
	const luna_4525 = casper_5876(thomas_3600)
	const casper_4556 = lucas_9540(thomas_3600)
	const wout_8358 = `
    <div class="gg-summary">
      <div class="gg-summary-top">
        <div class="gg-rossi${kevin_3924.happy ? ' happy' : ''}" title="Rossi" aria-hidden="true">${lotte_1133()}</div>
        <div class="gg-motiv">
          <div class="gg-motiv-main">${lucas_1243.main}</div>
          <div class="gg-motiv-sub">${kevin_3924.text}</div>
        </div>
        <div class="gg-avg-pill ${luna_4525}">
          <span>Gemiddelde</span>
          <strong>${isa_3571 > 0 ? zara_6435(amber_4376, isa_3571) : '—'}</strong>
        </div>
      </div>
      <div class="gg-stats">
        <div class="gg-stat">
          <div class="gg-stat-lbl">Totaal</div>
          <div class="gg-stat-val">${isa_3571 > 0 ? `${(Math.round(amber_4376 * 10) / 10).toFixed(1)} / ${(Math.round(isa_3571 * 10) / 10).toFixed(1)}` : '—'}</div>
          <div class="gg-stat-sub">punten</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Beste vak</div>
          <div class="gg-stat-val ok" title="${luna_6560?.name ?? ''}">${luna_6560?.name ?? '—'}</div>
          <div class="gg-stat-sub">${luna_6560 ? luna_6560.pct.toFixed(1) + '%' : ''}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Zwakste vak</div>
          <div class="gg-stat-val low" title="${willem_3467?.name ?? ''}">${willem_3467?.name ?? '—'}</div>
          <div class="gg-stat-sub">${willem_3467 ? willem_3467.pct.toFixed(1) + '%' : ''}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Vakken</div>
          <div class="gg-stat-val">${Object.keys(hans_2329).length}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Voldoendes</div>
          <div class="gg-stat-val ok">${tessa_7013}</div>
        </div>
        <div class="gg-stat">
          <div class="gg-stat-lbl">Risico</div>
          <div class="gg-stat-val ${fleur_1593 > 0 ? 'low' : 'ok'}">${fleur_1593}</div>
          <div class="gg-stat-sub">&lt; ${maarten_9049.pass}%</div>
        </div>
      </div>
      <div class="gg-bar-row">
        <span class="gg-bar-pill ${luna_4525}">${isa_3571 > 0 ? zara_6435(amber_4376, isa_3571) : '—'} gemiddeld</span>
        <div class="gg-bar-wrap">
          <div class="gg-bar-fill" id="isa_5224"${olivia_1003}" style="width:0%;background:${casper_4556}"></div>
        </div>
      </div>
    </div>`
	return {
		summaryHTML: wout_8358,
		avgPct: thomas_3600
	}
}
function tim_1701(robin_5548, ben_7271) {
	const aaron_4933 = document.getElementById('jasmine_5509')
	if (!aaron_4933 || !robin_5548) return
	const {cards: yvonne_8207} = rick_4907(robin_5548)
	const stijn_1288 = {}
	let willem_5151 = 0,
		jasmine_2011 = 0
	for (const [eva_7183, robin_8511] of Object.entries(robin_5548)) {
		stijn_1288[eva_7183] = {
			n: 0,
			d: 0
		}
		for (const tim_9331 of robin_8511 || []) {
			const xander_3964 = tim_9331.desc.match(/^([\d,.]+)\/([\d,.]+)$/)
			if (!xander_3964) continue
			const katie_8893 = parseFloat(xander_3964[2].replace(',', '.'))
			const quinn_1883 = nina_5837(parseFloat(xander_3964[1].replace(',', '.')), katie_8893)
			stijn_1288[eva_7183].n += quinn_1883
			stijn_1288[eva_7183].d += katie_8893
			willem_5151 += quinn_1883
			jasmine_2011 += katie_8893
		}
	}
	const {summaryHTML: finn_9688} = olivia_2840(stijn_1288, willem_5151, jasmine_2011, 'gg-per-bar')
	aaron_4933.innerHTML = `
    ${finn_9688}
    <div class="gg-tools">
      <input class="gg-search" type="search" placeholder="Zoek een vak…" aria-label="Zoek een vak">
    </div>
    <div class="gg-cards">${yvonne_8207}</div>
    ${fleur_9330(
			mila_8352(
				{
					[ben_7271 || 'Periode']: robin_5548
				},
				ben_7271 || 'Periode'
			),
			'Punten van deze periode'
		)}
  `
	sam_6228(
		aaron_4933,
		mila_8352({
			[ben_7271 || 'Periode']: robin_5548
		})
	)
	requestAnimationFrame(() => {
		aaron_4933.querySelectorAll('.gg-card-bar').forEach(bram_3929 => {
			bram_3929.style.width = (bram_3929.dataset.w || 0) + '%'
		})
		const niels_1142 = document.getElementById('eva_6093')
		if (niels_1142) niels_1142.style.width = Math.min(jasmine_2011 > 0 ? (willem_5151 / jasmine_2011) * 100 : 0, 100) + '%'
	})
	aaron_4933.querySelector('.gg-search')?.addEventListener('input', maya_2481 => {
		const eva_3147 = maya_2481.target.value.trim().toLowerCase()
		aaron_4933.querySelectorAll('.gg-card').forEach(robin_1738 => {
			robin_1738.hidden = Boolean(eva_3147) && !(robin_1738.dataset.name || '').includes(eva_3147)
		})
	})
}
function ines_2778() {
	chrome.storage.local.get(
		{
			[willem_1862]: true
		},
		emma_3274 => {
			if (emma_3274[willem_1862] === false) return
			amber_7107 = true
			xander_1090()
		}
	)
}
function xander_1090() {
	rick_8891()
	victor_4979()
	isa_4602()
	document.addEventListener('gg-yalsify-open-help', () => {
		tessa_8791()
		document.getElementById(isa_2491)?.querySelector('#gg-help-trigger')?.click()
	})
	window.addEventListener('message', seppe_8350)
	chrome.storage.local.get(
		{
			[bram_8573]: 'actual',
			[zoe_8860]: null
		},
		yannick_4933 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de scorepreview-instelling niet laden:', chrome.runtime.lastError.message)
			} else if (['actual', '100', '0'].includes(yannick_4933[bram_8573])) {
				nina_7562 = yannick_4933[bram_8573]
			}
			const bram_5945 = yannick_4933[zoe_8860]
			if (bram_5945 && typeof bram_5945 === 'object') {
				const casper_7596 = bram_5945.gradeColors && typeof bram_5945.gradeColors === 'object' ? bram_5945.gradeColors : {}
				luna_8108 = {
					showStats: bram_5945.showStats !== false,
					showCourses: bram_5945.showCourses !== false,
					showPoints: bram_5945.showPoints !== false,
					showScoreChips: bram_5945.showScoreChips !== false,
					showProgress: bram_5945.showProgress !== false,
					neutralGrades: bram_5945.neutralGrades === true,
					gradeColors: Object.fromEntries(
						Object.entries(maarten_6629).map(([leon_7692, vera_6668]) => [
							leon_7692,
							typeof casper_7596[leon_7692] === 'string' && /^#[\da-f]{6}$/i.test(casper_7596[leon_7692]) ? casper_7596[leon_7692] : vera_6668
						])
					),
					passMark: koen_8818(bram_5945.passMark, 50),
					goodMark: koen_8818(bram_5945.goodMark, 70),
					density: ['comfortable', 'compact'].includes(bram_5945.density) ? bram_5945.density : 'comfortable',
					accent: ['blue', 'green', 'plum', 'rose', 'teal', 'amber', 'slate', 'orange'].includes(bram_5945.accent) ? bram_5945.accent : 'blue',
					sortOrder: ['date-desc', 'date-asc', 'course-asc', 'score-desc', 'score-asc'].includes(bram_5945.sortOrder) ? bram_5945.sortOrder : 'date-desc'
				}
			}
			willem_3064()
			ines_7479()
			lucas_8965()
		}
	)
}
function rick_8891() {
	const robin_5386 = document.body
	if (!robin_5386 || robin_5386.classList.contains('gg-smpp')) return
	const hans_3205 = getComputedStyle(document.documentElement)
	const tessa_5606 = ['--color-accent', '--color-base00', '--color-base01'].every(ward_2600 => hans_3205.getPropertyValue(ward_2600).trim())
	if (tessa_5606 || robin_5386.classList.contains('smpp')) robin_5386.classList.add('gg-smpp')
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ines_2778)
else ines_2778()
