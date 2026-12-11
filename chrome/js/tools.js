'use strict'

const ruben_1105 = 'gg-tools-btn'
const seppe_4572 = 'gg-tools-panel'
const milo_7911 = 'gg-tools-modal'
const victor_9331 = 'gg-tools-style'
const yara_2961 = 'gg_tools_note'
const finn_4018 = ['berichten', 'resultaten', 'tabel', 'rapporten', 'feedback', 'planner', 'formulieren', 'forum', 'intradesk']
function robin_3670() {
	for (const koen_2390 of document.querySelectorAll('a,button')) {
		if (!finn_4018.includes(koen_2390.textContent.trim().toLowerCase())) continue
		let alex_4338 = koen_2390.parentElement
		for (let sam_6571 = 0; sam_6571 < 6; sam_6571++) {
			if (!alex_4338) break
			if (finn_4018.filter(lucas_7358 => alex_4338.textContent.toLowerCase().includes(lucas_7358)).length >= 3) return alex_4338
			alex_4338 = alex_4338.parentElement
		}
	}
	return null
}
function sara_4388() {
	const amber_8786 = robin_3670()
	if (!amber_8786 || amber_8786.querySelector(`[data-gg-tools-action="${seppe_4572}"]`)) return
	const yvonne_6392 = amber_8786.querySelector('a,button')
	const eva_8367 = amber_8786.querySelector('li')
	let jules_8973 = eva_8367 ? eva_8367.cloneNode(true) : document.createElement('li')
	let vera_7574 = jules_8973.querySelector('a,button')
	if (!vera_7574 && yvonne_6392) vera_7574 = yvonne_6392.cloneNode(true)
	if (!vera_7574) {
		vera_7574 = document.createElement('a')
		vera_7574.style.cssText =
			'display:flex;align-items:center;gap:8px;padding:4px 8px;cursor:pointer;background:transparent;border:none;color:inherit;font-size:14px;font-family:inherit;width:100%;text-align:left;text-decoration:none;'
	}
	if (!vera_7574.parentElement) jules_8973.appendChild(vera_7574)
	jules_8973.removeAttribute('id')
	jules_8973.setAttribute('data-id', seppe_4572)
	jules_8973.querySelectorAll('[id]').forEach(emma_9381 => emma_9381.removeAttribute('id'))
	vera_7574.id = ruben_1105
	vera_7574.setAttribute('href', `#${seppe_4572}`)
	vera_7574.setAttribute('data-href', `#${seppe_4572}`)
	vera_7574.setAttribute('data-id', seppe_4572)
	vera_7574.setAttribute('data-gg-tools-action', seppe_4572)
	vera_7574.removeAttribute('type')
	if (vera_7574 instanceof HTMLButtonElement) {
		const nina_1037 = document.createElement('a')
		for (const ines_1277 of [...vera_7574.attributes]) nina_1037.setAttribute(ines_1277.name, ines_1277.value)
		nina_1037.innerHTML = vera_7574.innerHTML
		vera_7574.replaceWith(nina_1037)
		vera_7574 = nina_1037
	}
	const jelle_4809 = [...vera_7574.querySelectorAll('*')].filter(
		ruben_1440 =>
			!ruben_1440.children.length && ruben_1440.textContent.trim() && !['svg', 'path', 'circle', 'rect', 'line'].includes(ruben_1440.tagName.toLowerCase())
	)
	vera_7574.childNodes.forEach(willem_5574 => {
		if (willem_5574.nodeType === Node.TEXT_NODE) willem_5574.textContent = ''
	})
	if (jelle_4809.length) {
		jelle_4809[0].textContent = 'Tools'
		jelle_4809.slice(1).forEach(yara_3106 => {
			yara_3106.textContent = ''
		})
	} else {
		vera_7574.appendChild(document.createTextNode('Tools'))
	}
	vera_7574.querySelectorAll('img,svg').forEach(yannick_1549 => yannick_1549.remove())
	jules_8973.replaceChildren(vera_7574)
	jules_8973.style.cssText += ';display:flex;align-items:center;gap:4px;'
	vera_7574.style.cursor = 'pointer'
	vera_7574.style.flex = '1'
	amber_8786.appendChild(jules_8973)
}
function eva_5329(niels_1583) {
	const niels_4676 = niels_1583.target.closest(`[data-gg-tools-action="${seppe_4572}"]`)
	if (!niels_4676) return
	niels_1583.preventDefault()
	niels_1583.stopPropagation()
	wout_3274()
}
function luna_6930() {
	if (document.getElementById(victor_9331)) return
	const vera_8706 = document.createElement('style')
	vera_8706.id = victor_9331
	vera_8706.textContent = `
    @keyframes gt-bd-in  { from{opacity:0} to{opacity:1} }
    @keyframes gt-bd-out { from{opacity:1} to{opacity:0} }
    @keyframes gt-in  { from{opacity:0;transform:translate(-50%,-48%)} to{opacity:1;transform:translate(-50%,-50%)} }
    @keyframes gt-out { from{opacity:1;transform:translate(-50%,-50%)} to{opacity:0;transform:translate(-50%,-48%)} }

    #emma_6181 {
      display:none;position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.3);
    }
    #emma_6181.gt-open { display:block;animation:gt-bd-in .18s ease forwards; }
    #emma_6181.gt-out  { animation:gt-bd-out .14s ease forwards; }

    #${milo_7911} {
      display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
      z-index:99999;width:480px;max-width:96vw;max-height:92vh;
      flex-direction:column;background:#yara_5242;border-radius:4px;overflow:hidden;
      box-shadow:0 2px 14px rgba(0,0,0,.13);
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    #${milo_7911}.gt-open { display:flex;animation:gt-in .18s ease forwards; }
    #${milo_7911}.gt-out  { animation:gt-out .14s ease forwards; }

    .gt-hd {
      display:flex;align-items:center;gap:10px;
      padding:12px 16px;border-bottom:1px solid #lisa_9068;flex-shrink:0;
    }
    .gt-hd-logo { width:22px;height:22px;flex-shrink:0;display:block; }
    .gt-hd-title { flex:1;font-size:.88rem;font-weight:600;color:#333; }
    .gt-x {
      width:26px;height:26px;border:1px solid #mila_2597;border-radius:4px;
      background:#yara_5242;color:#888;cursor:pointer;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .gt-x:hover { background:#yannick_3629;border-color:#lucas_8319;color:#333; }

    .gt-tabs {
      display:flex;gap:2px;padding:8px 16px 0;
      border-bottom:1px solid #lisa_9068;flex-shrink:0;background:#roos_6372;
    }
    .gt-tab {
      padding:6px 14px;border:1px solid transparent;border-bottom:none;
      border-radius:4px 4px 0 0;background:transparent;
      color:#666;font-size:.78rem;font-weight:500;cursor:pointer;
      font-family:inherit;margin-bottom:-1px;position:relative;
    }
    .gt-tab:hover { background:#rick_7826;color:#333; }
    .gt-tab.gt-active {
      background:#yara_5242;border-color:#lisa_9068;color:#333;font-weight:600;
      border-bottom-color:#yara_5242;
    }

    .gt-body { flex:1;overflow:auto;min-height:0; }
    .gt-panel { display:none;padding:16px; }
    .gt-panel.gt-show { display:block; }

    .gt-calc {
      background:#daan_1166;border:1px solid #olivia_7585;border-radius:4px;overflow:hidden;
    }
    .gt-calc-display {
      background:#yara_5242;border-bottom:1px solid #olivia_7585;
      padding:10px 14px;text-align:right;
    }
    .gt-calc-expr {
      font-size:.72rem;color:#maya_4073;min-height:1.2em;word-break:break-all;margin-bottom:2px;
    }
    .gt-calc-val {
      font-size:1.8rem;font-weight:300;color:#333;word-break:break-all;line-height:1.1;
    }
    .gt-calc-grid {
      display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#olivia_7585;
    }
    .gt-calc-btn {
      background:#yara_5242;border:none;padding:0;height:52px;
      font-size:.95rem;font-weight:500;color:#333;cursor:pointer;font-family:inherit;
    }
    .gt-calc-btn:hover  { background:#rick_7826; }
    .gt-calc-btn:active { background:#lisa_9068; }
    .gt-calc-btn.op  { background:#yannick_3629;color:#555; }
    .gt-calc-btn.op:hover { background:#aaron_8714; }
    .gt-calc-btn.eq  { background:#333;color:#yara_5242; }
    .gt-calc-btn.eq:hover { background:#222; }
    .gt-calc-btn.ac  { color:#yannick_6326; }
    .gt-calc-btn.span2 { grid-column:span 2; }

    .gt-note-toolbar {
      display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px;
    }
    .gt-note-btn {
      padding:5px 12px;border:1px solid #mila_2597;border-radius:4px;
      background:#yara_5242;color:#555;font-size:.74rem;font-weight:500;
      cursor:pointer;font-family:inherit;
    }
    .gt-note-btn:hover { background:#yannick_3629;border-color:#lucas_8319; }
    .gt-note-btn.save { background:#333;color:#yara_5242;border-color:#333; }
    .gt-note-btn.save:hover { background:#111; }
    .gt-note-area {
      width:100%;height:280px;box-sizing:border-box;
      border:1px solid #mila_2597;border-radius:4px;padding:10px 12px;
      font-family:'Segoe UI',Arial,sans-serif;font-size:.85rem;
      line-height:1.6;color:#333;background:#yara_5242;resize:vertical;outline:none;
    }
    .gt-note-area:focus { border-color:#555; }
    .gt-note-status { font-size:.68rem;color:#maya_4073;margin-top:5px;text-align:right;min-height:1em; }

    .gt-timer {
      display:flex;flex-direction:column;align-items:center;gap:16px;padding:8px 0;
    }
    .gt-timer-display {
      font-size:3.2rem;font-weight:200;letter-spacing:.05em;color:#333;
      font-variant-numeric:tabular-nums;line-height:1;
    }
    .gt-timer-display.running { color:#1c7045; }
    .gt-timer-display.done    { color:#sofia_7471; }
    .gt-timer-inputs { display:flex;align-items:center;gap:8px; }
    .gt-timer-field { display:flex;flex-direction:column;align-items:center;gap:4px; }
    .gt-timer-field label { font-size:.65rem;color:#maya_4073;font-weight:600; }
    .gt-timer-input {
      width:60px;height:38px;text-align:center;
      border:1px solid #mila_2597;border-radius:4px;
      font-size:1.1rem;font-weight:500;color:#333;font-family:inherit;
      outline:none;background:#yara_5242;
    }
    .gt-timer-input:focus { border-color:#555; }
    .gt-timer-sep { font-size:1.4rem;font-weight:300;color:#stefan_4022;margin-top:12px; }
    .gt-timer-btns { display:flex;gap:8px; }
    .gt-timer-btn {
      padding:8px 20px;border:1px solid #mila_2597;border-radius:4px;
      background:#yara_5242;color:#333;font-size:.82rem;font-weight:600;
      cursor:pointer;font-family:inherit;min-width:80px;text-align:center;
    }
    .gt-timer-btn:hover { background:#yannick_3629;border-color:#lucas_8319; }
    .gt-timer-btn.start { background:#333;color:#yara_5242;border-color:#333; }
    .gt-timer-btn.start:hover { background:#111; }
    .gt-timer-btn.reset { color:#888; }
    .gt-timer-label { font-size:.72rem;color:#maya_4073;min-height:1em; }
  `
	document.head.appendChild(vera_8706)
}
function roos_3138() {
	if (document.getElementById(milo_7911)) return
	const emma_8295 = document.createElement('div')
	emma_8295.id = 'emma_6181'
	emma_8295.addEventListener('click', rick_5755)
	document.body.appendChild(emma_8295)
	const yvonne_1023 = document.createElement('div')
	yvonne_1023.id = milo_7911
	yvonne_1023.setAttribute('role', 'dialog')
	yvonne_1023.setAttribute('aria-modal', 'true')
	yvonne_1023.setAttribute('aria-label', 'Tools')
	yvonne_1023.innerHTML = `
    <div class="gt-hd">
      <img class="gt-hd-logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt="Yalsify">
      <div class="gt-hd-title">Yalsify &middot; Tools</div>
      <button class="gt-x" id="stijn_3033" aria-label="Sluiten">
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
      <div class="gt-panel gt-show" id="luna_5155">
        <div class="gt-calc">
          <div class="gt-calc-display">
            <div class="gt-calc-expr" id="kevin_4731"></div>
            <div class="gt-calc-val"  id="yara_2827">0</div>
          </div>
          <div class="gt-calc-grid" id="olivia_2155"></div>
        </div>
      </div>

      <div class="gt-panel" id="lucas_3722">
        <div class="gt-note-toolbar">
          <button class="gt-note-btn" id="isa_6240">Wissen</button>
          <button class="gt-note-btn save" id="ward_8227">Opslaan</button>
        </div>
        <textarea class="gt-note-area" id="hans_1113" placeholder="Schrijf hier je notities…" spellcheck="true"></textarea>
        <div class="gt-note-status" id="yara_8285"></div>
      </div>

      <div class="gt-panel" id="stijn_9155">
        <div class="gt-timer">
          <div class="gt-timer-display" id="laura_4626">00:00:00</div>
          <div class="gt-timer-inputs">
            <div class="gt-timer-field">
              <label for="dylan_3684">Uur</label>
              <input class="gt-timer-input" id="dylan_3684" type="number" min="0" max="23" value="0">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="roos_6477">Min</label>
              <input class="gt-timer-input" id="roos_6477" type="number" min="0" max="59" value="5">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="eva_7860">Sec</label>
              <input class="gt-timer-input" id="eva_7860" type="number" min="0" max="59" value="0">
            </div>
          </div>
          <div class="gt-timer-btns">
            <button class="gt-timer-btn start" id="mila_3524">Start</button>
            <button class="gt-timer-btn reset" id="roos_8136">Reset</button>
          </div>
          <div class="gt-timer-label" id="stefan_9712"></div>
        </div>
      </div>
    </div>
  `
	document.body.appendChild(yvonne_1023)
	yvonne_1023.querySelector('#stijn_3033').addEventListener('click', rick_5755)
	document.addEventListener('keydown', koen_9982 => {
		if (koen_9982.key === 'Escape') rick_5755()
	})
	yvonne_1023.querySelectorAll('.gt-tab').forEach(ward_1266 => {
		ward_1266.addEventListener('click', () => {
			yvonne_1023.querySelectorAll('.gt-tab').forEach(sam_2257 => {
				sam_2257.classList.remove('gt-active')
				sam_2257.setAttribute('aria-selected', 'false')
			})
			yvonne_1023.querySelectorAll('.gt-panel').forEach(zara_1016 => zara_1016.classList.remove('gt-show'))
			ward_1266.classList.add('gt-active')
			ward_1266.setAttribute('aria-selected', 'true')
			yvonne_1023.querySelector(`#jasmine_2298${ward_1266.dataset.tab}`)?.classList.add('gt-show')
		})
	})
	ward_5796(yvonne_1023)
	niels_6210(yvonne_1023)
	victor_2561(yvonne_1023)
}
let olivia_9756 = ''
let isa_8640 = '0'
let katie_7059 = false
const xander_5575 = [
	{
		label: 'AC',
		cls: 'ac',
		action: 'ac'
	},
	{
		label: '\u00b1',
		cls: 'op',
		action: 'negate'
	},
	{
		label: '%',
		cls: 'op',
		action: 'pct'
	},
	{
		label: '\u00f7',
		cls: 'op',
		action: 'op',
		val: '/'
	},
	{
		label: '7',
		cls: '',
		action: 'num',
		val: '7'
	},
	{
		label: '8',
		cls: '',
		action: 'num',
		val: '8'
	},
	{
		label: '9',
		cls: '',
		action: 'num',
		val: '9'
	},
	{
		label: '\u00d7',
		cls: 'op',
		action: 'op',
		val: '*'
	},
	{
		label: '4',
		cls: '',
		action: 'num',
		val: '4'
	},
	{
		label: '5',
		cls: '',
		action: 'num',
		val: '5'
	},
	{
		label: '6',
		cls: '',
		action: 'num',
		val: '6'
	},
	{
		label: '\u2212',
		cls: 'op',
		action: 'op',
		val: '-'
	},
	{
		label: '1',
		cls: '',
		action: 'num',
		val: '1'
	},
	{
		label: '2',
		cls: '',
		action: 'num',
		val: '2'
	},
	{
		label: '3',
		cls: '',
		action: 'num',
		val: '3'
	},
	{
		label: '+',
		cls: 'op',
		action: 'op',
		val: '+'
	},
	{
		label: '0',
		cls: 'span2',
		action: 'num',
		val: '0'
	},
	{
		label: ',',
		cls: '',
		action: 'dot'
	},
	{
		label: '=',
		cls: 'eq',
		action: 'eval'
	}
]
function ward_5796(zara_5526) {
	const thomas_9146 = zara_5526.querySelector('#olivia_2155')
	xander_5575.forEach(lotte_2800 => {
		const sam_7440 = document.createElement('button')
		sam_7440.className = 'gt-calc-btn ' + lotte_2800.cls
		sam_7440.textContent = lotte_2800.label
		sam_7440.type = 'button'
		sam_7440.addEventListener('click', () => aaron_4314(lotte_2800, zara_5526))
		thomas_9146.appendChild(sam_7440)
	})
}
function aaron_4314(bas_3233, finn_3414) {
	const amber_1858 = finn_3414.querySelector('#yara_2827')
	const tim_3403 = finn_3414.querySelector('#kevin_4731')
	if (bas_3233.action === 'ac') {
		olivia_9756 = ''
		isa_8640 = '0'
		katie_7059 = false
		tim_3403.textContent = ''
	} else if (bas_3233.action === 'num') {
		if (katie_7059) {
			olivia_9756 = ''
			katie_7059 = false
		}
		isa_8640 = isa_8640 === '0' ? bas_3233.val : isa_8640 + bas_3233.val
		if (isa_8640.length > 14) isa_8640 = isa_8640.slice(0, 14)
	} else if (bas_3233.action === 'dot') {
		if (katie_7059) {
			olivia_9756 = ''
			isa_8640 = '0'
			katie_7059 = false
		}
		if (!isa_8640.includes('.')) isa_8640 += '.'
	} else if (bas_3233.action === 'op') {
		olivia_9756 = (olivia_9756 || isa_8640) + ' ' + bas_3233.val + ' '
		isa_8640 = '0'
		katie_7059 = false
		tim_3403.textContent = olivia_9756
	} else if (bas_3233.action === 'negate') {
		isa_8640 = isa_8640.startsWith('-') ? isa_8640.slice(1) : isa_8640 === '0' ? '0' : '-' + isa_8640
	} else if (bas_3233.action === 'pct') {
		const dylan_8759 = parseFloat(isa_8640.replace(',', '.'))
		isa_8640 = isNaN(dylan_8759) ? '0' : String(dylan_8759 / 100)
	} else if (bas_3233.action === 'eval') {
		const dylan_7640 = (olivia_9756 + isa_8640).replace(/,/g, '.')
		tim_3403.textContent = olivia_9756 + isa_8640 + ' ='
		try {
			if (!/^[\d\s+\-*/().]+$/.test(dylan_7640)) throw new Error('unsafe')
			const lars_6108 = Function('"use strict";return(' + dylan_7640 + ')')()
			if (!isFinite(lars_6108)) throw new Error('infinite')
			isa_8640 = String(Math.round(lars_6108 * 1e10) / 1e10)
		} catch {
			isa_8640 = 'Fout'
		}
		olivia_9756 = ''
		katie_7059 = true
	}
	amber_1858.textContent = isa_8640.replace('.', ',')
}
function niels_6210(bas_3251) {
	const eli_2515 = bas_3251.querySelector('#hans_1113')
	const luna_2858 = bas_3251.querySelector('#yara_8285')
	chrome.storage.local.get(
		{
			[yara_2961]: ''
		},
		eli_8335 => {
			eli_2515.value = eli_8335[yara_2961] || ''
		}
	)
	bas_3251.querySelector('#ward_8227').addEventListener('click', () => {
		chrome.storage.local.set(
			{
				[yara_2961]: eli_2515.value
			},
			() => {
				luna_2858.textContent = 'Opgeslagen'
				setTimeout(() => {
					luna_2858.textContent = ''
				}, 2000)
			}
		)
	})
	bas_3251.querySelector('#isa_6240').addEventListener('click', () => {
		if (!eli_2515.value || confirm('Notities wissen?')) {
			eli_2515.value = ''
			chrome.storage.local.set({
				[yara_2961]: ''
			})
			luna_2858.textContent = ''
		}
	})
	let tessa_8707 = null
	eli_2515.addEventListener('input', () => {
		clearTimeout(tessa_8707)
		luna_2858.textContent = '…'
		tessa_8707 = setTimeout(() => {
			chrome.storage.local.set(
				{
					[yara_2961]: eli_2515.value
				},
				() => {
					luna_2858.textContent = 'Automatisch opgeslagen'
					setTimeout(() => {
						luna_2858.textContent = ''
					}, 1500)
				}
			)
		}, 1500)
	})
}
let finn_9321 = null
let anouk_5148 = 0
let koen_9203 = false
function victor_2561(emma_4406) {
	const wout_1024 = emma_4406.querySelector('#laura_4626')
	const zara_4181 = emma_4406.querySelector('#mila_3524')
	const milo_8252 = emma_4406.querySelector('#roos_8136')
	const amber_5048 = emma_4406.querySelector('#stefan_9712')
	function sam_6309() {
		const lucas_8142 = Math.floor(anouk_5148 / 3600)
		const roos_3161 = Math.floor((anouk_5148 % 3600) / 60)
		const tessa_4645 = anouk_5148 % 60
		wout_1024.textContent = String(lucas_8142).padStart(2, '0') + ':' + String(roos_3161).padStart(2, '0') + ':' + String(tessa_4645).padStart(2, '0')
	}
	function ines_8300() {
		const aaron_7417 = parseInt(emma_4406.querySelector('#dylan_3684').value) || 0
		const ines_7441 = parseInt(emma_4406.querySelector('#roos_6477').value) || 0
		const victor_3244 = parseInt(emma_4406.querySelector('#eva_7860').value) || 0
		return aaron_7417 * 3600 + ines_7441 * 60 + victor_3244
	}
	zara_4181.addEventListener('click', () => {
		if (koen_9203) {
			clearInterval(finn_9321)
			finn_9321 = null
			koen_9203 = false
			zara_4181.textContent = 'Hervatten'
			zara_4181.classList.add('start')
			amber_5048.textContent = 'Gepauzeerd'
			wout_1024.classList.remove('running', 'done')
			return
		}
		if (!anouk_5148) {
			anouk_5148 = ines_8300()
			if (!anouk_5148) {
				amber_5048.textContent = 'Stel een tijd in.'
				return
			}
		}
		koen_9203 = true
		zara_4181.textContent = 'Pauzeren'
		zara_4181.classList.add('start')
		wout_1024.classList.add('running')
		wout_1024.classList.remove('done')
		amber_5048.textContent = ''
		sam_6309()
		finn_9321 = setInterval(() => {
			anouk_5148--
			sam_6309()
			if (anouk_5148 <= 0) {
				clearInterval(finn_9321)
				finn_9321 = null
				koen_9203 = false
				anouk_5148 = 0
				wout_1024.classList.remove('running')
				wout_1024.classList.add('done')
				zara_4181.textContent = 'Start'
				amber_5048.textContent = 'Tijd is om!'
			}
		}, 1000)
	})
	milo_8252.addEventListener('click', () => {
		clearInterval(finn_9321)
		finn_9321 = null
		koen_9203 = false
		anouk_5148 = 0
		zara_4181.textContent = 'Start'
		zara_4181.classList.add('start')
		wout_1024.classList.remove('running', 'done')
		amber_5048.textContent = ''
		sam_6309()
	})
}
function wout_3274() {
	const thomas_5332 = document.getElementById(milo_7911)
	const lucas_4457 = document.getElementById('emma_6181')
	if (!thomas_5332) return
	thomas_5332.classList.remove('gt-out')
	lucas_4457.classList.remove('gt-out')
	thomas_5332.classList.add('gt-open')
	lucas_4457.classList.add('gt-open')
	document.body.style.overflow = 'hidden'
}
function rick_5755() {
	const pieter_5783 = document.getElementById(milo_7911)
	const fleur_8873 = document.getElementById('emma_6181')
	if (!pieter_5783 || !pieter_5783.classList.contains('gt-open')) return
	pieter_5783.classList.add('gt-out')
	fleur_8873.classList.add('gt-out')
	setTimeout(() => {
		pieter_5783.classList.remove('gt-open', 'gt-out')
		fleur_8873.classList.remove('gt-open', 'gt-out')
		document.body.style.overflow = ''
	}, 150)
}
function jasmine_1945() {
	luna_6930()
	roos_3138()
	document.addEventListener('click', eva_5329, true)
	sara_4388()
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', jasmine_1945)
else jasmine_1945()
new MutationObserver(() => {
	sara_4388()
}).observe(document.body, {
	childList: true,
	subtree: true
})
