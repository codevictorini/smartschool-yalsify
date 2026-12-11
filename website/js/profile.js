'use strict'

let wout_4022 = ''
window.addEventListener(
	'error',
	ward_5441 => {
		if (String(ward_5441.filename || '').includes('chat.js')) {
			wout_4022 = ward_5441.message || 'Onbekende JavaScript-fout in chat.js.'
		}
	},
	true
)
const vera_3848 = 'gg_profile'
const ruben_1104 = 'gg_toolbar_pinned_tools'
const anouk_3937 = 'yalsify_extension_enabled'
let victor_9883 = null
let emma_5377 = null
const bram_4197 = new WeakMap()
let dylan_5627 = null
let ben_1906 = null
let pieter_6861 = ''
const olivia_9685 = '#B94E34'
const niels_3764 = {
	arial: 'Arial, Helvetica, sans-serif',
	georgia: 'Georgia, "Times New Roman", serif',
	verdana: 'Verdana, Geneva, sans-serif',
	trebuchet: '"Trebuchet MS", sans-serif',
	times: '"Times New Roman", Times, serif',
	monospace: '"Courier New", monospace'
}
const noah_3064 = [
	{
		id: 'mila_2470',
		label: 'Vakken',
		match: ['vakken', 'mijn vakken']
	},
	{
		id: 'wout_5189',
		label: 'Links',
		match: ['links', 'externe links']
	},
	{
		id: 'mila_4156',
		label: 'Ga naar',
		match: ['ga naar']
	},
	{
		id: 'stijn_3619',
		label: 'Berichten',
		match: ['berichten', 'messages', 'mail', 'e-mail', 'inbox']
	}
]
const thomas_6348 = ['start', ...noah_3064.map(seppe_7450 => seppe_7450.id), 'end']
const dylan_9840 = {
	berichten:
		'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
	start: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
const kevin_6577 = [
	{
		id: 'anouk_9319',
		label: 'Start',
		svg: dylan_9840.start
	},
	{
		id: 'stijn_3619',
		label: 'Berichten',
		svg: dylan_9840.berichten
	},
	{
		id: 'roos_2721',
		label: 'Kalender',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m-3 3h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'anouk_3980',
		label: 'Boek',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22zM4 4.5v15A2.5 2.5 0 0 1 6.5 17H20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 6h8m-8 4h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'luna_6674',
		label: 'Zoeken',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
	},
	{
		id: 'tessa_4279',
		label: 'Meldingen',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'isa_3720',
		label: 'Profiel',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'milo_8333',
		label: 'Ster',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'yannick_1285',
		label: 'Hart',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 4.7-8.8 11-8.8 11s-8.8-6.3-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'anouk_8328',
		label: 'Wereld',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
	},
	{
		id: 'zoe_9993',
		label: 'Overzicht',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="3" width="8" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="10" width="8" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'daan_2630',
		label: 'Map',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 9h18" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'finn_4492',
		label: 'Notitie',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4zM14.8 5.7l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'max_7047',
		label: 'Tijd',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'kevin_7065',
		label: 'Groep',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 20v-1.2A4.8 4.8 0 0 1 7.8 14h2.4a4.8 4.8 0 0 1 4.8 4.8V20M16 5.2a3.2 3.2 0 0 1 0 6.2m2 3a4.6 4.6 0 0 1 3 4.4V20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'yannick_7804',
		label: 'Rekenen',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 6h8v3H8zm1 7h.1m3-.1h.1m3 0h.1M9 16h.1m3-.1h.1m3 0h.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'luna_9500',
		label: 'Chat',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5h16v12H9l-5 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 9h8m-8 3.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'sara_9198',
		label: 'Takenlijst',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 4V2.5h6V4m-7 6 1.5 1.5L12 9m2 2h2m-8 5 1.5 1.5L12 14m2 2h2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'noah_1494',
		label: 'Document',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l5 5V21H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 2.5V8h5M9 12h6m-6 3.5h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'bas_9143',
		label: 'Bewaren',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12V21l-6-4-6 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'sara_9796',
		label: 'Locatie',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'finn_8811',
		label: 'Resultaten',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V4m0 16h17M8 16v-4m5 4V7m5 9v-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'dylan_2301',
		label: 'School',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2.5 9 9.5-5 9.5 5-9.5 5zM6 11v5.5c3.5 3 8.5 3 12 0V11m3-2v7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'zoe_4474',
		label: 'Idee',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.6 1 1.2 1 2.3h6c0-1.1.2-1.7 1-2.3A7 7 0 0 0 12 2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'mila_6396',
		label: 'Link',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 13.5 4-4m-6.5 7H6a4 4 0 0 1 0-8h4m4-1h4a4 4 0 0 1 0 8h-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	}
]
const jasmine_1741 = [
	{
		id: 'anouk_9319',
		label: 'Start'
	},
	{
		id: 'stijn_3619',
		label: 'Berichten'
	}
]
const luna_4722 = 'gg_tools_note'
const mila_4858 = 'gg_flashcards'
const stefan_4433 = 'gg_smartschool_favorites'
const ward_7578 = 'gg_smartschool_homework'
const emma_2698 = 'gg_yalsify_grade_summary'
const hans_4273 = 'yalsify_minigame_records'
const katie_3279 = 'yalsify_minigame_player'
const katie_4240 = 'yalsify_minigame_leaderboards'
const lisa_4848 = 'yalsify_snake_settings'
const pieter_4384 = Object.freeze({
	snakeColor: '#62bd7d',
	foodColor: '#ef6a35',
	boardColor: '#f5f7f8',
	speed: 3,
	gridSize: 18
})
const roos_5481 = [200, 160, 115, 90, 65]
const quinn_2952 = 'yalsify_flappy_settings'
const finn_3118 = Object.freeze({
	birdColor: '#ffcc33',
	pipeColor: '#62bd7d',
	boardColor: '#b9e8f5',
	speed: 3
})
const zara_5498 = [1.7, 2.1, 2.5, 2.9, 3.3]
let sara_2690 = [
	{
		id: 'olivia_2151',
		name: 'Smartschool',
		navigation: '#b94e34',
		background: '#f6f3eb',
		font: 'system'
	},
	{
		id: 'mila_3498',
		name: 'Oceaan',
		navigation: '#176b87',
		background: '#eef5f7',
		font: 'system'
	},
	{
		id: 'eli_4530',
		name: 'Bos',
		navigation: '#356b49',
		background: '#eff5ee',
		font: 'verdana'
	},
	{
		id: 'katie_6448',
		name: 'Lavendel',
		navigation: '#6d5a96',
		background: '#f4f1f8',
		font: 'arial'
	},
	{
		id: 'aaron_7995',
		name: 'Roos',
		navigation: '#9c4a60',
		background: '#faf1f3',
		font: 'georgia'
	},
	{
		id: 'fleur_4412',
		name: 'Leisteen',
		navigation: '#465466',
		background: '#f0f2f4',
		font: 'system'
	},
	{
		id: 'alex_7273',
		name: 'Mint',
		navigation: '#246b5e',
		background: '#edf6f1',
		font: 'system'
	},
	{
		id: 'victor_9111',
		name: 'Hemelsblauw',
		navigation: '#315f94',
		background: '#eef4fa',
		font: 'arial'
	},
	{
		id: 'wout_9342',
		name: 'Zonsondergang',
		navigation: '#a84632',
		background: '#fff1e9',
		font: 'georgia'
	},
	{
		id: 'bram_6981',
		name: 'Vanille',
		navigation: '#735918',
		background: '#fbf6e8',
		font: 'system'
	},
	{
		id: 'roos_8759',
		name: 'Pruim',
		navigation: '#654969',
		background: '#f5f0f5',
		font: 'georgia'
	},
	{
		id: 'leon_2610',
		name: 'Koraal',
		navigation: '#a84450',
		background: '#fff0ef',
		font: 'arial'
	},
	{
		id: 'max_4878',
		name: 'Grafiet',
		navigation: '#3e4b56',
		background: '#eff1f2',
		font: 'system'
	},
	{
		id: 'yvonne_1325',
		name: 'Lagune',
		navigation: '#155e68',
		background: '#edf5f5',
		font: 'verdana'
	},
	{
		id: 'zara_1561',
		name: 'Perzik',
		navigation: '#96552f',
		background: '#fff3e8',
		font: 'trebuchet'
	}
]
const milo_9916 = 'gg-quick-btn'
const isa_4984 = 'gg-quick-menu'
const sofia_2318 = 'gg-quick-menu-style'
const sofia_8907 = 'gg-yalsify-open'
const maya_8278 = 'gg-yalsify-modal'
const robin_8513 = 'gg-yalsify-style'
const alex_6730 = 'gg-yalsify-btn'
const alex_1073 = 'gg-yalsify-menu'
const jelle_9950 = 'gg-yalsify-menu-style'
const laura_3556 = 'gg-yalsify-home-summary'
const ines_7908 = [
	{
		id: 'olivia_7703',
		label: 'Dagoverzicht'
	},
	{
		id: 'lotte_5189',
		label: 'Puntenoverzicht'
	},
	{
		id: 'laura_8789',
		label: 'Pomodoro'
	},
	{
		id: 'jelle_6058',
		label: 'Huiswerk'
	},
	{
		id: 'sam_6188',
		label: 'Favorieten'
	},
	{
		id: 'daan_2021',
		label: 'Vermeldingen'
	}
]
let yannick_3758 = {
	hidden: [],
	order: ines_7908.map(noah_9563 => noah_9563.id)
}
let victor_6232 = null
let pieter_8217 = {
	time: '25:00',
	phase: 'Focusblok · 1/4',
	running: false,
	progress: 0,
	rounds: 0,
	done: false
}
let zoe_5160 = false
let roos_2731 = false
let hans_5906 = {
	compact: false,
	hidden: []
}
let bas_3674 = {
	start: 'start',
	berichten: 'berichten'
}
let amber_3867 = {}
const tim_8583 = new WeakMap()
const kevin_1938 = [
	{
		tab: 'profiel',
		label: 'Aanpassen'
	},
	{
		tab: 'calc',
		label: 'Rekenmachine'
	},
	{
		tab: 'note',
		label: 'Notitieblok'
	},
	{
		tab: 'flashcards',
		label: 'Flashcards'
	},
	{
		tab: 'timer',
		label: 'Timer'
	},
	{
		tab: 'games',
		label: 'Minigames'
	},
	{
		tab: 'assistant',
		label: 'AI-chat'
	},
	{
		tab: 'chat',
		label: 'Chat'
	}
]
let emma_8687 = ''
let seppe_9954 = ''
const lotte_3106 = new Set()
let fleur_7346 = ''
let yannick_4793 = ''
let maarten_1231 = null
let kevin_6899 = []
let bas_8278 = {
	hidden: [],
	order: []
}
let wout_7418 = 'Yalsify'
let mila_8954 = []
let olivia_8044 = null
const hans_7842 = {
	chat: {
		ctrl: true,
		key: 'k'
	},
	quickmenu: {
		alt: true,
		shift: true,
		key: 'q'
	},
	profile: {
		alt: true,
		shift: true,
		key: 'p'
	},
	calc: {
		alt: true,
		shift: true,
		key: 'r'
	},
	note: {
		alt: true,
		shift: true,
		key: 'n'
	},
	flashcards: {
		alt: true,
		shift: true,
		key: 'f'
	},
	timer: {
		alt: true,
		shift: true,
		key: 't'
	},
	games: {
		alt: true,
		shift: true,
		key: 'g'
	}
}
const sara_1960 = {
	chat: 'Chat zoeken',
	quickmenu: 'Snelmenu openen',
	profile: 'Aanpassen openen',
	calc: 'Rekenmachine',
	note: 'Notitieblok',
	flashcards: 'Flashcards oefenen',
	timer: 'Timer',
	games: 'Minigames'
}
let alex_2048 = JSON.parse(JSON.stringify(hans_7842))
let roos_9784 = ''
let alex_3292 = 0
let isa_7226 = false
let rick_9147 = []
function finn_7606() {
	if (document.body?.dataset.yalsifyWeb === 'true') return null
	return document.querySelector('.topnav') || document.querySelector(".smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,header,[role='banner']")
}
function thomas_1077(quinn_9485) {
	const jules_1553 = {}
	for (const [leon_5541, jelle_2927] of Object.entries(hans_7842)) {
		const stijn_9409 = quinn_9485?.[leon_5541]
		jules_1553[leon_5541] =
			stijn_9409 && typeof stijn_9409.key === 'string' && stijn_9409.key.length > 0
				? {
						ctrl: Boolean(stijn_9409.ctrl),
						alt: Boolean(stijn_9409.alt),
						shift: Boolean(stijn_9409.shift),
						meta: Boolean(stijn_9409.meta),
						key: stijn_9409.key.toLowerCase()
					}
				: {
						...jelle_2927
					}
	}
	return jules_1553
}
function olivia_1754(yvonne_2108) {
	if (!yvonne_2108) return 'Niet ingesteld'
	return [yvonne_2108.ctrl && 'Ctrl', yvonne_2108.alt && 'Alt', yvonne_2108.shift && 'Shift', yvonne_2108.meta && '⌘', yvonne_2108.key.toUpperCase()]
		.filter(Boolean)
		.join('+')
}
function wout_6999() {
	document.querySelectorAll('[data-gp-shortcut-set]').forEach(ruben_6718 => {
		ruben_6718.textContent =
			roos_9784 === ruben_6718.dataset.gpShortcutSet ? 'Druk nu op de toetsen…' : olivia_1754(alex_2048[ruben_6718.dataset.gpShortcutSet])
	})
	const laura_7834 = document.querySelector(`#${alex_1073} .gg-shortcut-help`)
	if (laura_7834) laura_7834.innerHTML = `Sneltoetsen: <kbd>${olivia_1754(alex_2048.chat)}</kbd> chat zoeken · <kbd>Esc</kbd> sluiten`
}
function jules_3395() {
	document.querySelectorAll('[data-gp-shortcut-set]').forEach(yannick_4469 => {
		if (yannick_4469.dataset.wired) return
		yannick_4469.dataset.wired = 'true'
		yannick_4469.addEventListener('click', () => {
			roos_9784 = yannick_4469.dataset.gpShortcutSet
			wout_6999()
			yannick_4469.focus()
		})
	})
	wout_6999()
}
function bas_7651(willem_6876) {
	const robin_2497 = willem_6876?.key
	const yannick_9390 = typeof robin_2497 === 'string' ? robin_2497 : ''
	if (roos_9784) {
		if (yannick_9390 === 'Escape') {
			roos_9784 = ''
			wout_6999()
			willem_6876.preventDefault()
			willem_6876.stopImmediatePropagation()
			return
		}
		if (['Control', 'Alt', 'Shift', 'Meta'].includes(yannick_9390)) return
		if (!(willem_6876.ctrlKey || willem_6876.altKey || willem_6876.metaKey)) return
		if (!yannick_9390) return
		const luna_3044 = {
			ctrl: willem_6876.ctrlKey,
			alt: willem_6876.altKey,
			shift: willem_6876.shiftKey,
			meta: willem_6876.metaKey,
			key: String.prototype.toLowerCase.call(yannick_9390)
		}
		const willem_8275 = Object.entries(alex_2048).find(
			([victor_7011, jasmine_8498]) =>
				victor_7011 !== roos_9784 &&
				jasmine_8498.key === luna_3044.key &&
				Boolean(jasmine_8498.ctrl) === luna_3044.ctrl &&
				Boolean(jasmine_8498.alt) === luna_3044.alt &&
				Boolean(jasmine_8498.shift) === luna_3044.shift &&
				Boolean(jasmine_8498.meta) === luna_3044.meta
		)
		if (willem_8275) {
			pieter_5702(`Deze sneltoets is al ingesteld voor ${sara_1960[willem_8275[0]]}.`)
			willem_6876.preventDefault()
			willem_6876.stopImmediatePropagation()
			return
		}
		alex_2048[roos_9784] = luna_3044
		roos_9784 = ''
		willem_6876.preventDefault()
		willem_6876.stopImmediatePropagation()
		wout_6999()
		return
	}
	const hans_3822 = yannick_9390 ? String.prototype.toLowerCase.call(yannick_9390) : ''
	if (!hans_3822) return
	const xander_8474 = Object.entries(alex_2048).find(
		([, eva_6377]) =>
			hans_3822 === eva_6377.key &&
			willem_6876.ctrlKey === Boolean(eva_6377.ctrl) &&
			willem_6876.altKey === Boolean(eva_6377.alt) &&
			willem_6876.shiftKey === Boolean(eva_6377.shift) &&
			willem_6876.metaKey === Boolean(eva_6377.meta)
	)?.[0]
	if (!xander_8474) return
	willem_6876.preventDefault()
	willem_6876.stopImmediatePropagation()
	if (xander_8474 === 'chat') {
		const leon_3256 = document.getElementById('zoe_6116')
		if (leon_3256 && document.getElementById('zoe_3562')?.classList.contains('open')) leon_3256.focus()
		else
			bas_6509(
				{
					view: 'chat'
				},
				() => window.setTimeout(() => document.getElementById('zoe_6116')?.focus(), 0)
			)
		return
	}
	if (xander_8474 === 'quickmenu') {
		stefan_3108({
			modal: true
		})
		return
	}
	seppe_5488(xander_8474 === 'profile' ? 'profiel' : xander_8474)
}
function sara_6365() {
	if (document.getElementById(jelle_9950)) return
	const jelle_9995 = document.createElement('style')
	jelle_9995.id = jelle_9950
	jelle_9995.textContent = `
    .gg-yalsify-badge-anchor { position:relative; }
    .gg-yalsify-mention-dot {
      position:absolute;top:3px;right:3px;width:9px;height:9px;border:1px solid #yara_7098;
      border-radius:50%;background:#tessa_7164;box-shadow:0 0 0 1px rgba(0,0,0,.12);
    }

    #${alex_1073} {
      position:fixed;z-index:99990;width:min(330px,calc(100vw - 24px));margin-top:5px;padding:8px;
      box-sizing:border-box;
      background:#yara_7098;color:#333;
      border:1px solid #ruben_4556;border-radius:6px;
      box-shadow:0 4px 12px rgba(0,0,0,.14);
      font-family:Arial,Helvetica,sans-serif;
      display:grid;grid-template-columns:1fr;gap:2px;
    }
    #${alex_1073}::before {
      content:"";position:absolute;top:-7px;left:var(--gg-menu-arrow-left,50%);
      width:12px;height:12px;background:#yara_7098;
      border-top:1px solid #ruben_4556;border-left:1px solid #ruben_4556;
      transform:translateX(-50%) rotate(45deg);
    }
    #${alex_1073}[hidden] { display:none; }

    #${alex_1073} .gg-menu-heading { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 4px 9px;border-bottom:1px solid #thomas_2089;margin-bottom:3px; }
    #${alex_1073} .gg-menu-heading strong { display:block;margin:0;color:#dylan_4329;font-size:15px;font-weight:600; }
    #${alex_1073} .gg-menu-heading span { display:none; }
    #${alex_1073} .gg-menu-actions { display:flex;align-items:center;gap:6px; }
    #${alex_1073} .gg-menu-discord,#${alex_1073} .gg-menu-yals { display:grid;place-items:center;flex:none;padding:0;border:1px solid #seppe_8711;background:#yara_7098;cursor:pointer; }
    #${alex_1073} .gg-menu-discord { width:32px;height:32px;border-radius:4px;color:#5865f2; }
    #${alex_1073} .gg-menu-discord svg { display:block;width:19px;height:19px; }
    #${alex_1073} .gg-menu-discord:hover,#${alex_1073} .gg-menu-discord:focus-visible { border-color:#5865f2;background:#hans_8755;outline:none; }
    #${alex_1073} .gg-menu-yals { width:34px;height:34px;border-radius:5px; }
    #${alex_1073} .gg-menu-yals img { display:block;width:25px;height:25px;object-fit:contain;border-radius:50%; }
    #${alex_1073} .gg-menu-yals:hover,#${alex_1073} .gg-menu-yals:focus-visible { border-color:#87936f;background:#lisa_9262;outline:none; }
    .gg-mi {
      display:flex;align-items:center;gap:9px;width:100%;min-height:38px;
      padding:6px 8px;border:1px solid transparent;border-radius:4px;
      background:#yara_7098;color:#343a40;font:inherit;font-size:13px;
      font-weight:400;text-align:left;cursor:pointer;
    }
    .gg-mi-row { display:grid;grid-template-columns:minmax(0,1fr) 27px;align-items:center;gap:2px; }
    .gg-mi-row[hidden] { display:none; }
    #${alex_1073} .gg-owner-tools { margin:7px 0;padding:7px 0;border-top:1px solid #stijn_2915;border-bottom:1px solid #stijn_2915; }
    #${alex_1073} .gg-owner-tools[hidden] { display:none; }
    #${alex_1073} .gg-owner-tools-heading { margin:2px 8px 4px;color:#657083;font-size:10px;font-weight:650;text-transform:uppercase; }
    .gg-mi-pin {
      display:grid;width:27px;height:27px;place-items:center;border:0;border-radius:5px;
      background:transparent;color:#777;cursor:pointer;font-size:17px;line-height:1;
    }
    .gg-mi-pin:hover,.gg-mi-pin:focus-visible { background:#zara_1405;color:#dylan_4329;outline:none; }
    .gg-mi-pin[aria-pressed="true"] { color:#dylan_4329; }
    .gg-mi-pin[hidden] { display:none; }
    .gg-mi:hover,.gg-mi:focus-visible { background:#jelle_6681;border-color:transparent;color:#282828;outline:none; }
    #${alex_1073} .gg-shortcut-help { margin:6px 2px 0;padding-top:9px;border-top:1px solid #stijn_2915;color:#657083;font-size:12px; }
    #${alex_1073} kbd { padding:2px 5px;border:1px solid #olivia_8156;border-radius:4px;background:#lotte_8617;color:#39465a;font:inherit;font-size:11px; }
    .gg-mi-icon { width:20px;height:20px;display:flex;align-items:center;justify-content:center;flex:none; }
    .gg-mi-icon svg { width:20px;height:20px;display:block; }
    [data-gg-compact-nav] {
      display:inline-flex !important;align-items:center !important;justify-content:center !important;
      box-sizing:border-box !important;width:36px !important;min-width:36px !important;height:36px !important;
      padding:5px !important;font-size:0 !important;line-height:0 !important;
    }
    [data-gg-compact-nav] > :not(.gg-smartschool-nav-icon) { display:none !important; }
    .gg-smartschool-nav-icon { display:grid !important;width:20px !important;height:20px !important;place-items:center !important;font-size:16px !important;line-height:1 !important; }
    .gg-smartschool-nav-icon svg { display:block;width:20px;height:20px; }
    .gg-smartschool-nav-icon img { display:block;width:20px;height:20px;object-fit:contain; }
    [data-gg-nav-hidden] { display:none !important; }
    #${alex_1073} .gg-mi[hidden] { display:none; }
    @media (max-width:520px) {
      #${alex_1073} { grid-template-columns:1fr;padding:10px; }
    }
  `
	document.head.appendChild(jelle_9995)
}
function zoe_2153() {
	return {
		hidden: [],
		order: kevin_1938.map(thomas_9300 => thomas_9300.tab)
	}
}
function eva_2194(maarten_9213) {
	const casper_5796 = zoe_2153()
	const tim_7331 = new Set(casper_5796.order)
	const seppe_9646 = Array.isArray(maarten_9213?.order) ? maarten_9213.order : []
	const fleur_8808 = [...new Set([...seppe_9646, ...casper_5796.order])].filter(noah_8352 => tim_7331.has(noah_8352))
	if (!seppe_9646.includes('profiel')) fleur_8808.unshift(fleur_8808.splice(fleur_8808.indexOf('profiel'), 1)[0])
	return {
		hidden: Array.isArray(maarten_9213?.hidden) ? maarten_9213.hidden.filter(victor_1713 => tim_7331.has(victor_1713)) : [],
		order: fleur_8808
	}
}
function roos_1201(niels_3361 = bas_8278) {
	bas_8278 = eva_2194(niels_3361)
	const roos_3755 = document.getElementById(alex_1073)
	const ben_2892 = document.getElementById('kevin_4566')
	const bas_5613 = roos_3755
	if (bas_5613) {
		bas_8278.order.forEach(victor_8945 => {
			const milo_7000 = bas_5613.querySelector(`.gg-mi-row[data-gg-menu-item="${CSS.escape(victor_8945)}"]`)
			if (milo_7000) {
				milo_7000.hidden = !victor_9883 || bas_8278.hidden.includes(victor_8945)
				bas_5613.insertBefore(milo_7000, bas_5613.querySelector('.gg-shortcut-help'))
			}
		})
	}
	if (ben_2892) {
		bas_8278.order.forEach(sam_7035 => {
			const xander_4736 = ben_2892.querySelector(`[data-gp-menu-item="${CSS.escape(sam_7035)}"]`)
			if (xander_4736) ben_2892.appendChild(xander_4736)
		})
		ben_2892.querySelectorAll('[data-gp-menu-toggle]').forEach(rick_2775 => {
			rick_2775.checked = !bas_8278.hidden.includes(rick_2775.dataset.gpMenuToggle)
		})
	}
	pieter_7729()
}
function tessa_1921() {
	const anouk_2503 = document.getElementById('kevin_4566')
	const amber_3493 = anouk_2503 ? [...anouk_2503.querySelectorAll('[data-gp-menu-item]')].map(mila_9434 => mila_9434.dataset.gpMenuItem) : bas_8278.order
	const sam_4397 = [...document.querySelectorAll('[data-gp-menu-toggle]:not(:checked)')].map(stijn_7659 => stijn_7659.dataset.gpMenuToggle)
	return eva_2194({
		hidden: sam_4397,
		order: amber_3493
	})
}
function isa_9489() {
	const daan_2163 = document.getElementById('kevin_4566')
	if (!daan_2163 || daan_2163.dataset.wired) return
	daan_2163.dataset.wired = 'true'
	let jelle_8331 = null
	daan_2163.addEventListener('dragstart', hans_3316 => {
		const victor_5540 = hans_3316.target.closest('[data-gp-menu-item]')
		if (!victor_5540) return
		jelle_8331 = victor_5540
		victor_5540.classList.add('gp-dragging')
		hans_3316.dataTransfer.effectAllowed = 'move'
	})
	daan_2163.addEventListener('dragend', () => {
		jelle_8331?.classList.remove('gp-dragging')
		jelle_8331 = null
	})
	daan_2163.addEventListener('dragover', thomas_2590 => {
		thomas_2590.preventDefault()
		const lars_6549 = thomas_2590.target.closest('[data-gp-menu-item]')
		if (!jelle_8331 || !lars_6549 || lars_6549 === jelle_8331) return
		const xander_7710 = lars_6549.getBoundingClientRect()
		daan_2163.insertBefore(jelle_8331, thomas_2590.clientY < xander_7710.top + xander_7710.height / 2 ? lars_6549 : lars_6549.nextSibling)
	})
}
function zara_6647() {
	return {
		hidden: [],
		order: ines_7908.map(pieter_5254 => pieter_5254.id)
	}
}
function jules_3970(stefan_6492) {
	const robin_8868 = zara_6647()
	const luna_6435 = new Set(robin_8868.order)
	const kevin_1782 = Array.isArray(stefan_6492?.order) ? stefan_6492.order : []
	return {
		hidden: Array.isArray(stefan_6492?.hidden) ? [...new Set(stefan_6492.hidden)].filter(lucas_2179 => luna_6435.has(lucas_2179)) : [],
		order: [...new Set([...kevin_1782, ...robin_8868.order])].filter(aaron_8362 => luna_6435.has(aaron_8362))
	}
}
function zoe_3195(seppe_6222 = yannick_3758) {
	yannick_3758 = jules_3970(seppe_6222)
	const sam_7303 = document.getElementById('lisa_8501')
	if (sam_7303) {
		yannick_3758.order.forEach(alex_3546 => {
			const niels_1107 = sam_7303.querySelector(`[data-gp-home-widget-pref="${CSS.escape(alex_3546)}"]`)
			if (niels_1107) sam_7303.appendChild(niels_1107)
		})
		sam_7303.querySelectorAll('[data-gp-home-widget-toggle]').forEach(eva_9151 => {
			eva_9151.checked = !yannick_3758.hidden.includes(eva_9151.dataset.gpHomeWidgetToggle)
		})
	}
	const jules_7211 = document.getElementById(laura_3556)
	const ruben_2473 = jules_7211?.shadowRoot?.querySelector('#gg-home-widgets')
	if (ruben_2473) {
		yannick_3758.order.forEach(willem_4084 => {
			const vera_8329 = ruben_2473.querySelector(`[data-home-widget="${CSS.escape(willem_4084)}"]`)
			if (vera_8329) {
				vera_8329.hidden = yannick_3758.hidden.includes(willem_4084)
				ruben_2473.appendChild(vera_8329)
			}
		})
	}
}
function casper_1100() {
	const laura_5425 = document.getElementById('lisa_8501')
	const mila_2046 = laura_5425
		? [...laura_5425.querySelectorAll('[data-gp-home-widget-pref]')].map(wout_6175 => wout_6175.dataset.gpHomeWidgetPref)
		: yannick_3758.order
	const mila_7800 = [...document.querySelectorAll('[data-gp-home-widget-toggle]:not(:checked)')].map(kevin_7266 => kevin_7266.dataset.gpHomeWidgetToggle)
	return jules_3970({
		hidden: mila_7800,
		order: mila_2046
	})
}
function nina_1887() {
	const sam_6554 = document.getElementById('lisa_8501')
	if (!sam_6554 || sam_6554.dataset.wired) return
	sam_6554.dataset.wired = 'true'
	let tim_2426 = null
	sam_6554.addEventListener('dragstart', max_2333 => {
		const nina_1297 = max_2333.target.closest('[data-gp-home-widget-pref]')
		if (!nina_1297) return
		tim_2426 = nina_1297
		nina_1297.classList.add('gp-dragging')
		max_2333.dataTransfer.effectAllowed = 'move'
	})
	sam_6554.addEventListener('dragend', () => {
		tim_2426?.classList.remove('gp-dragging')
		tim_2426 = null
	})
	sam_6554.addEventListener('dragover', sofia_7156 => {
		sofia_7156.preventDefault()
		const casper_8607 = sofia_7156.target.closest('[data-gp-home-widget-pref]')
		if (!tim_2426 || !casper_8607 || casper_8607 === tim_2426) return
		const sam_4856 = casper_8607.getBoundingClientRect()
		sam_6554.insertBefore(tim_2426, sofia_7156.clientY < sam_4856.top + sam_4856.height / 2 ? casper_8607 : casper_8607.nextSibling)
	})
}
function eli_7873() {
	if (document.getElementById(alex_1073)) return
	const yannick_6403 = document.createElement('div')
	yannick_6403.id = alex_1073
	yannick_6403.setAttribute('role', 'menu')
	yannick_6403.setAttribute('aria-label', wout_7418)
	yannick_6403.hidden = true
	const vera_3923 = document.createElement('div')
	vera_3923.className = 'gg-menu-heading'
	const mila_1843 = document.createElement('strong')
	mila_1843.textContent = wout_7418
	vera_3923.appendChild(mila_1843)
	const xander_7520 = document.createElement('div')
	xander_7520.className = 'gg-menu-actions'
	const daan_6881 = document.createElement('a')
	daan_6881.className = 'gg-menu-discord'
	daan_6881.href = 'https://discord.gg/SM4xk86cER'
	daan_6881.target = '_blank'
	daan_6881.rel = 'noopener noreferrer'
	daan_6881.title = 'Yalsify op Discord'
	daan_6881.setAttribute('aria-label', 'Yalsify op Discord')
	daan_6881.setAttribute('role', 'menuitem')
	daan_6881.innerHTML =
		'<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M25.5 7.5a23 23 0 0 0-5.7-1.8l-.7 1.5a21 21 0 0 0-6.2 0l-.7-1.5a23 23 0 0 0-5.7 1.8C2.9 12.8 1.9 18 2.4 23.1a23 23 0 0 0 7 3.5l1.5-2.4-2.3-1.1.6-.5c4.4 2.1 9.2 2.1 13.5 0l.6.5-2.3 1.1 1.5 2.4a23 23 0 0 0 7-3.5c.6-5.9-1-11.1-4-15.6ZM11.7 19.8c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Zm8.6 0c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Z"/></svg>'
	const wout_8576 = document.createElement('a')
	wout_8576.className = 'gg-menu-yals'
	wout_8576.href = 'https://yals.netlify.app'
	wout_8576.target = '_blank'
	wout_8576.rel = 'noopener noreferrer'
	wout_8576.title = 'Open YALS'
	wout_8576.setAttribute('aria-label', 'Open YALS')
	wout_8576.setAttribute('role', 'menuitem')
	const noah_4838 = document.createElement('img')
	noah_4838.src = chrome.runtime.getURL('images/yals-logo.svg')
	noah_4838.alt = 'Yals'
	wout_8576.appendChild(noah_4838)
	xander_7520.append(daan_6881, wout_8576)
	vera_3923.appendChild(xander_7520)
	yannick_6403.appendChild(vera_3923)
	kevin_1938.forEach(quinn_3434 => {
		const ben_1700 = document.createElement('div')
		ben_1700.className = 'gg-mi-row'
		ben_1700.dataset.ggMenuItem = quinn_3434.tab
		const xander_8413 = document.createElement('button')
		xander_8413.type = 'button'
		xander_8413.className = 'gg-mi'
		xander_8413.setAttribute('role', 'menuitem')
		xander_8413.setAttribute('data-gg-action', `${sofia_8907}-${quinn_3434.tab}`)
		if (quinn_3434.hidden || !victor_9883) ben_1700.hidden = true
		const thomas_9319 = document.createElement('span')
		thomas_9319.className = 'gg-mi-icon'
		thomas_9319.setAttribute('aria-hidden', 'true')
		const koen_7915 = {
			profiel:
				'<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="10" r="6" fill="#ffad33"/><path d="M5 27c.8-6 4.8-9 11-9s10.2 3 11 9" fill="#1688e8"/><path d="m20 20 2 2 5-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
			calc: '<svg viewBox="0 0 32 32" fill="none"><rect x="5" y="2" width="22" height="28" rx="3" fill="#4b91d1"/><rect x="9" y="6" width="14" height="6" rx="1" fill="#eaf6ff"/><path d="M10 17h2m4 0h2m4 0h1M10 22h2m4 0h2m4 0h1M10 27h2m4 0h2m4 0h1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
			note: '<svg viewBox="0 0 32 32" fill="none"><path d="M7 3h14l6 6v20H7z" fill="#ffdc4a"/><path d="M21 3v7h6M11 15h12M11 20h12M11 25h8" stroke="#9a7410" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
			flashcards:
				'<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="19" height="22" rx="3" fill="#4b91d1"/><path d="M10 3h15a3 3 0 0 1 3 3v18" stroke="#245b8a" stroke-width="2"/><path d="M9 13h9M9 18h9M9 23h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
			timer: '<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="18" r="11" fill="#55c85a"/><path d="M16 11v7l5 3M12 3h8M16 3v4" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="m23 7 2 2" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>',
			games: '<svg viewBox="0 0 32 32" fill="none"><rect x="3" y="8" width="26" height="17" rx="5" fill="#7b68ee"/><path d="M9 16h6m-3-3v6m9-2h.1m3-3h.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
			chat: '<svg viewBox="0 0 32 32" fill="none"><path d="M5 6h22v16H15l-7 5v-5H5z" fill="#7b68ee"/><path d="M10 12h12M10 17h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
			assistant:
				'<svg viewBox="0 0 32 32" fill="none"><path d="M7 5h18a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-8l-7 5v-5H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="#39724b"/><path d="M11 12h10M11 17h7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
			logs: '<svg viewBox="0 0 32 32" fill="none"><rect x="5" y="4" width="22" height="24" rx="3" fill="#526579"/><path d="M11 11h10M11 16h10M11 21h7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
			'owner-settings':
				'<svg viewBox="0 0 32 32" fill="none"><path d="M16 3 27 8v7c0 7-4.7 11.5-11 14-6.3-2.5-11-7-11-14V8z" fill="#d69224"/><path d="m11 16 3 3 7-7" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
			'owner-mutes':
				'<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="11" r="6" fill="#526579"/><path d="M5 28c.7-6.2 4.5-9 11-9s10.3 2.8 11 9M24 6l5 5m0-5-5 5" stroke="#526579" stroke-width="2.4" stroke-linecap="round"/></svg>',
			'blocked-words':
				'<svg viewBox="0 0 32 32" fill="none"><path d="M6 7h20v18H6z" fill="#ce6b35"/><path d="M11 13h10M11 18h10M11 23h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="m23 3 6 6" stroke="#9b4027" stroke-width="2.5" stroke-linecap="round"/></svg>',
			'word-alerts':
				'<svg viewBox="0 0 32 32" fill="none"><path d="M16 3 29 27H3z" fill="#ce6b35"/><path d="M16 11v7m0 4v.2" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>'
		}[quinn_3434.tab]
		thomas_9319.innerHTML = koen_7915
		const maya_8665 = document.createElement('span')
		maya_8665.textContent = quinn_3434.label
		xander_8413.append(thomas_9319, maya_8665)
		const milo_7118 = document.createElement('button')
		milo_7118.type = 'button'
		milo_7118.className = 'gg-mi-pin'
		milo_7118.dataset.ggPin = quinn_3434.tab
		milo_7118.setAttribute('aria-label', `Vastmaken: ${quinn_3434.label}`)
		milo_7118.setAttribute('aria-pressed', 'false')
		milo_7118.title = 'Vastmaken aan de Smartschool-balk'
		milo_7118.textContent = '☆'
		ben_1700.append(xander_8413, milo_7118)
		yannick_6403.appendChild(ben_1700)
	})
	const lisa_4078 = document.createElement('section')
	lisa_4078.className = 'gg-owner-tools'
	lisa_4078.hidden = true
	const sam_3445 = document.createElement('div')
	sam_3445.className = 'gg-owner-tools-heading'
	sam_3445.textContent = 'Ownerbeheer'
	lisa_4078.appendChild(sam_3445)
	;[
		['Thema-bibliotheek', 'owner-themes', '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/><path d="m15 17 2 2 4-5"/>'],
		[
			'Community-iconen',
			'owner-icons',
			'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2-5 5-5s5 2 5 5m0 0c0-3 2-5 5-5s5 2 5 5"/>'
		],
		['Minigamebeheer', 'owner-games', '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M7 12h4m-2-2v4m7-1h.01m3-2h.01"/>']
	].forEach(([laura_9229, katie_5685, isa_6608]) => {
		const niels_3991 = document.createElement('button')
		niels_3991.type = 'button'
		niels_3991.className = 'gg-mi'
		niels_3991.dataset.ownerAction = katie_5685
		niels_3991.setAttribute('role', 'menuitem')
		niels_3991.setAttribute('data-gg-action', `${sofia_8907}-${katie_5685}`)
		const roos_8677 = document.createElement('span')
		roos_8677.className = 'gg-mi-icon'
		roos_8677.setAttribute('aria-hidden', 'true')
		roos_8677.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${isa_6608}</svg>`
		const lars_5993 = document.createElement('span')
		lars_5993.textContent = laura_9229
		niels_3991.append(roos_8677, lars_5993)
		lisa_4078.appendChild(niels_3991)
	})
	yannick_6403.appendChild(lisa_4078)
	const yvonne_5931 = () => {
		lisa_4078.querySelectorAll('[data-owner-action]').forEach(mila_7710 => (mila_7710.hidden = false))
		sofia_7989('status')
			.then(jasmine_8543 => {
				const lars_4239 = Boolean(jasmine_8543?.signedIn && jasmine_8543.isOwner)
				lisa_4078.hidden = !lars_4239
				if (lars_4239 || !jasmine_8543?.signedIn) return
				return sofia_7989('minigame-owner-status').then(sofia_6306 => {
					if (sofia_6306 !== true) return
					lisa_4078.querySelectorAll('[data-owner-action]').forEach(sofia_9095 => {
						sofia_9095.hidden = sofia_9095.dataset.ownerAction !== 'owner-games'
					})
					lisa_4078.hidden = false
				})
			})
			.catch(() => {
				lisa_4078.hidden = true
			})
	}
	if (victor_9883) {
		yvonne_5931()
		chrome.storage.onChanged.addListener((ruben_4449, jasmine_3316) => {
			if (jasmine_3316 === 'local' && ruben_4449.yalsify_chat_google_session) yvonne_5931()
		})
	}
	const jelle_3206 = document.createElement('div')
	jelle_3206.className = 'gg-shortcut-help'
	jelle_3206.innerHTML = 'Sneltoetsen: <kbd>Ctrl</kbd> + <kbd>K</kbd> chat zoeken · <kbd>Esc</kbd> sluiten'
	if (victor_9883) yannick_6403.appendChild(jelle_3206)
	document.body.appendChild(yannick_6403)
	chrome.storage.local.get(
		{
			[stefan_4433]: []
		},
		zara_4497 => {
			rick_9147 = Array.isArray(zara_4497[stefan_4433]) ? zara_4497[stefan_4433].filter(vera_2349 => typeof vera_2349 === 'string') : []
			if (victor_9883) zara_8830()
		}
	)
	chrome.storage.local.get(
		{
			[vera_3848]: null
		},
		roos_8338 => {
			aaron_7284(roos_8338[vera_3848]?.menuTitle)
			roos_1201(roos_8338[vera_3848]?.menuPrefs)
		}
	)
}
function alex_3924(emma_5317) {
	return typeof emma_5317 === 'string' && emma_5317.trim() ? emma_5317.trim().slice(0, 40) : 'Yalsify'
}
function aaron_7284(katie_9976) {
	wout_7418 = alex_3924(katie_9976)
	const anouk_9792 = document.querySelector(`#${alex_1073} .gg-menu-heading strong`)
	if (anouk_9792) anouk_9792.textContent = wout_7418
	const sara_1547 = document.getElementById(alex_1073)
	if (sara_1547) sara_1547.setAttribute('aria-label', wout_7418)
	const stefan_9191 = document.getElementById(alex_6730)
	if (!stefan_9191) return
	const lisa_9441 = [...stefan_9191.childNodes].find(vera_9976 => vera_9976.nodeType === Node.TEXT_NODE)
	if (lisa_9441) lisa_9441.textContent = wout_7418
	else stefan_9191.insertBefore(document.createTextNode(wout_7418), stefan_9191.firstChild)
	stefan_9191.title = wout_7418
	stefan_9191.setAttribute('aria-label', alex_3292 ? `${wout_7418}, ${alex_3292} nieuwe vermeldingen` : wout_7418)
}
function koen_1540() {
	if (document.getElementById(sofia_2318)) return
	const casper_1868 = document.createElement('style')
	casper_1868.id = sofia_2318
	casper_1868.textContent = `
    #${isa_4984} {
      position:fixed;z-index:999999;box-sizing:border-box;width:min(370px,calc(100vw - 24px));
      max-height:calc(100vh - 24px);overflow:auto;padding:6px;background:#yara_7098;color:#333;
      border:1px solid #ruben_4556;border-radius:7px;box-shadow:0 5px 18px rgba(35,45,55,.16);
      font:14px/1.4 Arial,Helvetica,sans-serif;
    }
    #${isa_4984}[hidden] { display:none; }
    #${isa_4984}.gg-quick-modal {
      inset:0 !important;z-index:100001 !important;display:flex !important;align-items:center !important;justify-content:center !important;
      width:100vw !important;height:100vh !important;max-height:none !important;overflow:hidden !important;
      padding:16px !important;border:0 !important;border-radius:0 !important;background:rgba(0,0,0,.38) !important;box-shadow:none !important;
    }
    #${isa_4984} .gg-quick-shell,#${isa_4984} .gg-quick-results { display:contents; }
    #${isa_4984}.gg-quick-modal .gg-quick-shell {
      display:flex;width:min(620px,100%);height:min(680px,calc(100vh - 40px));max-height:calc(100vh - 32px);
      min-height:min(420px,calc(100vh - 32px));flex-direction:column;overflow:hidden;
      border:1px solid #ruben_4556;border-radius:8px;background:#yara_7098;color:#333;box-shadow:0 8px 26px rgba(35,45,55,.18);
    }
    #${isa_4984}.gg-quick-modal .gg-quick-search-wrap { position:static;flex:none;margin:0;padding:16px 20px 14px;border-radius:0;border-bottom:1px solid #nina_4519; }
    #${isa_4984}.gg-quick-modal .gg-quick-search-title { margin:0 0 9px;font-size:16px;color:#333; }
    #${isa_4984}.gg-quick-modal .gg-quick-search-title kbd { display:none; }
    #${isa_4984}.gg-quick-modal .gg-quick-search { height:38px;border-radius:4px;font-size:14px; }
    #${isa_4984}.gg-quick-modal .gg-quick-results { display:block;flex:1;min-height:0;overflow:auto;padding:10px 16px 16px; }
    #${isa_4984} .gg-quick-close {
      display:none;width:30px;height:30px;place-items:center;border:1px solid #ruben_4556;border-radius:4px;
      background:#yara_7098;color:#555;font:inherit;font-size:20px;line-height:1;cursor:pointer;
    }
    #${isa_4984} .gg-quick-close:hover { background:#niels_3860;color:#222; }
    #${isa_4984}.gg-quick-modal .gg-quick-close { display:grid; }
    #${isa_4984} .gg-quick-search-wrap { position:sticky;top:-8px;z-index:2;margin:-6px -6px 8px;padding:11px 12px 10px;background:#yara_7098;border-bottom:1px solid #fleur_6554;border-radius:0; }
    #${isa_4984} .gg-quick-search-title { display:flex;align-items:center;justify-content:space-between;margin:0 2px 7px;color:#333;font-size:14px;font-weight:600; }
    #${isa_4984} .gg-quick-search-title kbd { color:#666;font-size:10px;font-weight:400; }
    #${isa_4984} .gg-quick-search { width:100%;height:36px;box-sizing:border-box;padding:0 10px;border:1px solid #stijn_3903;border-radius:4px;background:#yara_7098;color:#333;font:inherit;font-size:13px;outline:none; }
    #${isa_4984} .gg-quick-search:focus { border-color:#dylan_4329; }
    #${isa_4984} .gg-quick-no-results { margin:10px 5px;padding:10px 2px;border-radius:0;background:#yara_7098;color:#666;font-size:12px; }
    #${isa_4984} .gg-quick-no-results[hidden] { display:none; }
    #${isa_4984} .gg-quick-section { margin:0 0 7px;padding-bottom:5px;border-bottom:1px solid #luna_7233; }
    #${isa_4984} .gg-quick-section:last-child { border-bottom:0; }
    #${isa_4984} .gg-quick-section[hidden],#${isa_4984} .gg-quick-item[hidden],#${isa_4984} .gg-quick-group[hidden],#${isa_4984} .gg-homework-list li[hidden] { display:none !important; }
    #${isa_4984} .gg-quick-heading {
      margin:8px 9px 4px;color:#555;font-size:12px;font-weight:600;letter-spacing:0;text-transform:none;
    }
    #${isa_4984} .gg-quick-item {
      display:flex;align-items:center;gap:10px;width:100%;min-height:36px;box-sizing:border-box;
      padding:6px 9px;border:0;border-radius:3px;background:transparent;color:inherit;
      font:inherit;text-align:left;text-decoration:none;cursor:pointer;
    }
    #${isa_4984} .gg-quick-item:hover,
    #${isa_4984} .gg-quick-item:focus-visible { background:#zara_1405;color:#seppe_5821;outline:none; }
    #${isa_4984} .gg-quick-icon { display:grid;width:20px;height:20px;place-items:center;flex:none;color:#dylan_4329; }
    #${isa_4984} .gg-quick-icon svg { width:19px;height:19px; }
    #${isa_4984} .gg-profile-customize-icon svg { display:block;width:1em;height:1em; }
    #${isa_4984} .gg-quick-group { margin:0; }
    #${isa_4984} .gg-quick-children { margin:0 0 4px 29px;padding-left:8px;border-left:1px solid #fleur_6554; }
    #${isa_4984} .gg-quick-children[hidden] { display:none; }
    #${isa_4984} .gg-quick-chevron { margin-left:auto;transition:transform .15s ease; }
    #${isa_4984} .gg-quick-favorite { margin-left:auto;border:0;background:transparent;color:#eli_5407;font-size:19px;line-height:1;cursor:pointer;padding:3px 6px; }
    #${isa_4984} .gg-quick-favorite.is-favorite { color:#daan_1715; }
    #${isa_4984} .gg-homework { margin:4px 5px;padding:9px;border:1px solid #lucas_4817;border-radius:4px;background:#yara_7098; }
    #${isa_4984} .gg-homework-title { margin:0 0 7px;color:#333;font-size:12px;font-weight:600; }
    #${isa_4984} .gg-homework-feedback { min-height:1em;margin:6px 0 0;color:#657286;font-size:11px;line-height:1.4; }
    #${isa_4984} .gg-homework form { display:grid;gap:6px; }
    #${isa_4984} .gg-homework input { min-width:0;padding:7px;border:1px solid #stijn_3903;border-radius:3px;font:inherit; }
    #${isa_4984} .gg-homework button { padding:7px;border:1px solid #stijn_3903;border-radius:3px;background:#ward_3162;font:inherit;cursor:pointer; }
    #${isa_4984} .gg-homework-list { margin:4px 5px;padding:0;list-style:none; }
    #${isa_4984} .gg-homework-list li { display:flex;gap:6px;align-items:center;padding:6px 3px;border-bottom:1px solid #amber_9590;font-size:12px; }
    #${isa_4984} .gg-homework-list time { margin-left:auto;white-space:nowrap;color:#687181; }
    #${isa_4984} [aria-expanded="true"] .gg-quick-chevron { transform:rotate(90deg); }
    @media (max-width:480px) {
      #${isa_4984}.gg-quick-modal { padding:8px !important; }
      #${isa_4984}.gg-quick-modal .gg-quick-shell { width:100%;height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:10px; }
      #${isa_4984}.gg-quick-modal .gg-quick-search-wrap { padding:12px 14px; }
      #${isa_4984}.gg-quick-modal .gg-quick-results { padding:8px 10px 12px; }
    }
    #${isa_4984},
    body.gg-smpp #${isa_4984} { border-radius:3px !important;box-shadow:0 2px 8px rgba(0,0,0,.14) !important; }
    #${isa_4984}.gg-quick-modal .gg-quick-shell,
    body.gg-smpp #${isa_4984}.gg-quick-modal .gg-quick-shell { border-radius:3px !important;box-shadow:0 6px 20px rgba(0,0,0,.2) !important; }
    #${isa_4984} .gg-quick-icon { display:none !important; }
    #${isa_4984} .gg-quick-search,
    body.gg-smpp #${isa_4984} .gg-quick-search,
    body.gg-smpp #${isa_4984} .gg-homework,
    body.gg-smpp #${isa_4984} .gg-homework input,
    body.gg-smpp #${isa_4984} .gg-homework button,
    body.gg-smpp #${isa_4984} .gg-quick-close { border-radius:3px !important; }
    #${isa_4984} .gg-quick-search-title { font-size:13px !important;font-weight:600;color:#555; }
    #${isa_4984} .gg-quick-heading,
    body.gg-smpp #${isa_4984} .gg-quick-heading { margin:12px 10px 4px !important;color:#7a8597 !important;font-size:11px !important;font-weight:600 !important;letter-spacing:.06em !important;text-transform:uppercase !important; }
    #${isa_4984} .gg-quick-item,
    body.gg-smpp #${isa_4984} .gg-quick-item { min-height:32px !important;padding:5px 10px !important;border-radius:2px !important;border-left:3px solid transparent !important;font-size:14px; }
    #${isa_4984} .gg-quick-item:hover,
    #${isa_4984} .gg-quick-item:focus-visible,
    body.gg-smpp #${isa_4984} .gg-quick-item:hover,
    body.gg-smpp #${isa_4984} .gg-quick-item:focus-visible { background:rgba(0,0,0,.05) !important;color:inherit !important;border-left-color:var(--color-accent,#dylan_4329) !important; }
    #${isa_4984} .gg-quick-children { margin-left:12px !important;border-left:1px solid #lisa_4054 !important; }
    #${isa_4984} .gg-quick-chevron { color:#7a8597;font-size:16px; }
    #${isa_4984} .gg-quick-native { color:var(--color-accent,#seppe_5821) !important;font-weight:600; }
    #${isa_4984} .gg-quick-native[hidden] { display:none !important; }
    #${isa_4984} .gg-quick-path { margin-left:auto;padding-left:10px;color:#8a94a4;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%; }
    #${milo_9916} {
      display:inline-flex;align-items:center;justify-content:center;cursor:pointer;
      border:0;background:transparent;color:#yara_7098 !important;font:inherit;
    }
    .gg-profile-featured-entry { min-height:54px !important;padding-top:7px !important;padding-bottom:7px !important;font-size:16px !important; }
    .gg-profile-featured-entry img { width:40px !important;height:40px !important; }
  `
	document.head.appendChild(casper_1868)
}
function eli_3561(isa_3249) {
	const amber_4562 = isa_3249.querySelector('img')?.alt || ''
	return (
		isa_3249.getAttribute('aria-label') ||
		isa_3249.getAttribute('title') ||
		isa_3249.getAttribute('data-original-title') ||
		isa_3249.getAttribute('data-bs-title') ||
		amber_4562 ||
		isa_3249.innerText ||
		isa_3249.textContent ||
		''
	)
		.replace(/\s+/g, ' ')
		.trim()
}
function mila_2468(jules_3524) {
	return eli_3561(jules_3524)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
}
function tim_3281(stefan_2160) {
	const ines_6727 = stefan_2160
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /\b(meldingen|notifications?|notificaties)\b/.test(ines_6727)
}
function xander_3323(amber_7268) {
	const tessa_5119 = amber_7268
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /^(ga naar|vakken|mijn vakken)(\b|$)/.test(tessa_5119)
}
function emma_3012(robin_1167) {
	const tessa_8742 = robin_1167
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /^(?:mijn\s+)?vakken(?:\b|$)/.test(tessa_8742)
}
function ward_4285(leon_7078, koen_1798) {
	let sara_1513 = koen_1798.parentElement
	while (sara_1513 && sara_1513 !== leon_7078) {
		if (
			sara_1513.matches("li,[role='none'],[role='presentation'],.dropdown,.dropdown-menu,.submenu") ||
			/(?:^|[\s_-])(?:dropdown|submenu|nav-item|menu-item)(?:$|[\s_-])/i.test(sara_1513.className?.toString() || '')
		) {
			return sara_1513
		}
		sara_1513 = sara_1513.parentElement
	}
	return koen_1798
}
function milo_5036(emma_1521, bas_3428) {
	try {
		const sam_3718 = document.querySelector(bas_3428)
		if (sam_3718 && !emma_1521.includes(sam_3718)) emma_1521.push(sam_3718)
	} catch {}
}
function tessa_7876(bram_4294, lisa_1385) {
	const seppe_5179 = ward_4285(bram_4294, lisa_1385)
	const zoe_2804 = []
	const seppe_6802 = rick_7134 => {
		if (rick_7134 && rick_7134 !== document.body && !zoe_2804.includes(rick_7134)) zoe_2804.push(rick_7134)
	}
	const xander_2105 = [
		lisa_1385.getAttribute('aria-controls'),
		lisa_1385.getAttribute('aria-owns'),
		lisa_1385.getAttribute('data-target'),
		lisa_1385.getAttribute('data-bs-target')
	]
		.filter(Boolean)
		.join(' ')
		.split(/\s+/)
	xander_2105.forEach(ben_2913 => {
		ben_2913
			.split(',')
			.map(nina_2200 => nina_2200.trim())
			.filter(Boolean)
			.forEach(luna_5476 => {
				if (luna_5476.startsWith('#') || luna_5476.startsWith('[')) milo_5036(zoe_2804, luna_5476)
				else
					luna_5476
						.split(/\s+/)
						.filter(Boolean)
						.forEach(luna_6387 => seppe_6802(document.getElementById(luna_6387)))
			})
	})
	if (lisa_1385.id) {
		document.querySelectorAll(`[aria-labelledby~="${CSS.escape(lisa_1385.id)}"]`).forEach(seppe_6802)
	}
	if (seppe_5179) {
		seppe_6802(seppe_5179)
		const olivia_5942 = "ul,ol,[role='menu'],[role='group'],.dropdown-menu,.submenu,[class*='submenu'],[class*='dropdown-menu']"
		;[seppe_5179, seppe_5179.parentElement, seppe_5179.parentElement?.parentElement].filter(Boolean).forEach(casper_4332 => {
			;[casper_4332.previousElementSibling, casper_4332.nextElementSibling].forEach(roos_8542 => {
				if (roos_8542?.matches(olivia_5942)) seppe_6802(roos_8542)
			})
			casper_4332.querySelectorAll(`:scope > ${olivia_5942}`).forEach(seppe_6802)
		})
	}
	const xander_8840 = []
	zoe_2804.forEach(seppe_4794 => {
		seppe_4794.querySelectorAll("a,button,[role='menuitem'],[role='option']").forEach(lisa_8148 => {
			if (lisa_8148 === lisa_1385 || lisa_8148.contains(lisa_1385) || lisa_8148.disabled) return
			if (lisa_8148.closest(`#${isa_4984},#${alex_1073}`)) return
			const koen_5102 = eli_3561(lisa_8148)
			if (!koen_5102 || tim_3281(koen_5102) || xander_3323(koen_5102)) return
			const jelle_3510 = koen_5102
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '')
				.toLocaleLowerCase()
			if (xander_8840.some(nina_4646 => nina_4646.element === lisa_8148 || nina_4646.normalizedLabel === jelle_3510)) return
			xander_8840.push({
				element: lisa_8148,
				label: koen_5102,
				normalizedLabel: jelle_3510
			})
		})
	})
	return xander_8840
}
function lisa_2047(maarten_1248) {
	if (!(maarten_1248 instanceof HTMLAnchorElement)) return true
	const quinn_9408 = maarten_1248.getAttribute('href') || ''
	const nina_6101 = "ul,ol,[role='menu'],[role='group'],.dropdown-menu,.submenu,[class*='submenu'],[class*='dropdown-menu']"
	const laura_5477 = maarten_1248.closest("li,[role='none'],[role='presentation'],.dropdown,.nav-item,[class*='menu-item']")
	const niels_4110 = [
		laura_5477?.previousElementSibling,
		laura_5477?.nextElementSibling,
		laura_5477?.parentElement?.previousElementSibling,
		laura_5477?.parentElement?.nextElementSibling
	].some(olivia_1460 => olivia_1460?.matches(nina_6101))
	const luna_2263 =
		maarten_1248.hasAttribute('aria-haspopup') ||
		maarten_1248.hasAttribute('aria-controls') ||
		maarten_1248.hasAttribute('aria-owns') ||
		maarten_1248.hasAttribute('data-toggle') ||
		maarten_1248.hasAttribute('data-bs-toggle') ||
		maarten_1248.hasAttribute('data-target') ||
		maarten_1248.hasAttribute('data-bs-target') ||
		maarten_1248.hasAttribute('data-submenu') ||
		/(?:^|\s)(?:dropdown-toggle|has-submenu|submenu-trigger)(?:\s|$)/i.test(maarten_1248.className?.toString() || '') ||
		Boolean(maarten_1248.parentElement?.querySelector(":scope > ul,:scope > [role='menu'],:scope > .dropdown-menu,:scope > .submenu")) ||
		niels_4110
	return !quinn_9408 || quinn_9408 === '#' || quinn_9408.toLowerCase().startsWith('javascript:') || luna_2263
}
function milo_8279(tim_5717) {
	if (typeof PointerEvent === 'function') {
		tim_5717.dispatchEvent(
			new PointerEvent('pointerover', {
				bubbles: true,
				pointerType: 'mouse'
			})
		)
		tim_5717.dispatchEvent(
			new PointerEvent('pointerenter', {
				bubbles: false,
				pointerType: 'mouse'
			})
		)
	}
	tim_5717.dispatchEvent(
		new MouseEvent('mouseover', {
			bubbles: true
		})
	)
	tim_5717.dispatchEvent(
		new MouseEvent('mouseenter', {
			bubbles: false
		})
	)
	tim_5717.dispatchEvent(
		new FocusEvent('focus', {
			bubbles: true
		})
	)
	if (lisa_2047(tim_5717)) {
		const bas_3223 = tim_5717 instanceof HTMLAnchorElement ? tim_5717.getAttribute('href') || '' : ''
		const koen_7533 = Boolean(bas_3223 && bas_3223 !== '#' && !bas_3223.toLowerCase().startsWith('javascript:'))
		const eli_2137 = sara_7849 => sara_7849.preventDefault()
		if (koen_7533) tim_5717.addEventListener('click', eli_2137, true)
		tim_5717.click()
		if (koen_7533) tim_5717.removeEventListener('click', eli_2137, true)
	}
}
function victor_4377(katie_4277, eli_1049) {
	return new Promise(hans_4737 => {
		let ward_3771 = false
		const ward_9527 = thomas_3393 => {
			if (ward_3771) return
			ward_3771 = true
			robin_3435.disconnect()
			window.clearTimeout(daan_5156)
			hans_4737(thomas_3393)
		}
		const sofia_3853 = () =>
			[...document.querySelectorAll("a,button,[role='menuitem'],[role='option']")]
				.filter(tessa_6377 => eli_1049.get(tessa_6377) !== true && tessa_6377 !== katie_4277 && !tessa_6377.disabled)
				.filter(kevin_8964 => !kevin_8964.closest(`#${isa_4984},#${alex_1073}`))
				.filter(yannick_9858 => yannick_9858.getClientRects().length > 0)
				.map(tessa_8922 => ({
					element: tessa_8922,
					label: eli_3561(tessa_8922)
				}))
				.filter(stefan_1985 => stefan_1985.label && !tim_3281(stefan_1985.label) && !xander_3323(stefan_1985.label))
		const robin_3435 = new MutationObserver(() => {
			const niels_9532 = sofia_3853()
			if (niels_9532.length) ward_9527(niels_9532)
		})
		robin_3435.observe(document.body, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['class', 'style', 'hidden', 'aria-expanded', 'aria-hidden']
		})
		const daan_5156 = window.setTimeout(() => ward_9527(sofia_3853()), 1400)
		window.requestAnimationFrame(() => {
			const wout_9826 = sofia_3853()
			if (wout_9826.length) ward_9527(wout_9826)
		})
	})
}
const jelle_3578 = 'yalsifyKnownPages'
function tessa_2656() {
	const yannick_4364 = document.querySelectorAll(
		"header,nav,aside,[role='navigation'],[role='menu'],[role='toolbar'],[class*='menu'],[class*='nav'],[class*='sidebar'],[class*='topbar']"
	)
	const katie_7206 = new Map()
	yannick_4364.forEach(max_2381 => {
		if (max_2381.closest(`#${isa_4984},#${alex_1073}`)) return
		max_2381.querySelectorAll('a[href]').forEach(xander_1126 => {
			const yara_8649 = xander_1126.getAttribute('href') || ''
			if (!yara_8649 || yara_8649 === '#' || /^(javascript|mailto|tel):/i.test(yara_8649)) return
			let lucas_6760
			try {
				lucas_6760 = new URL(xander_1126.href, location.href)
			} catch {
				return
			}
			if (lucas_6760.origin !== location.origin) return
			const stijn_1755 = eli_3561(xander_1126)
			if (!stijn_1755 || stijn_1755.length < 2 || stijn_1755.length > 60) return
			if (tim_3281(stijn_1755)) return
			if (/(?:^|[&?])(?:msgID|messageId|id|uid|userID)=\d{3,}/i.test(lucas_6760.search)) return
			const ben_8899 = lucas_6760.pathname + lucas_6760.search
			if (!katie_7206.has(ben_8899))
				katie_7206.set(ben_8899, {
					href: ben_8899,
					label: stijn_1755
				})
		})
	})
	if (!katie_7206.size) return
	chrome.storage.local.get(
		{
			[jelle_3578]: []
		},
		ward_6752 => {
			const anouk_4645 = new Map((Array.isArray(ward_6752[jelle_3578]) ? ward_6752[jelle_3578] : []).map(noah_5610 => [noah_5610.href, noah_5610]))
			let isa_9303 = false
			katie_7206.forEach((finn_9523, vera_6237) => {
				if (anouk_4645.get(vera_6237)?.label !== finn_9523.label) isa_9303 = true
				anouk_4645.set(vera_6237, finn_9523)
			})
			if (!isa_9303) return
			chrome.storage.local.set({
				[jelle_3578]: [...anouk_4645.values()].slice(-500)
			})
		}
	)
}
function lucas_1978(pieter_1616) {
	const emma_9259 = document.querySelector("header,[role='banner'],nav") || document
	const emma_5543 = [...emma_9259.querySelectorAll("button,a,[role='button']")].find(max_7495 => {
		if (max_7495.closest(`#${isa_4984},#${alex_1073}`)) return false
		const olivia_5404 = (eli_3561(max_7495) + ' ' + (max_7495.className?.toString() || '')).toLowerCase()
		return /zoek|search/.test(olivia_5404) && max_7495.getClientRects().length > 0
	})
	emma_5543?.click()
	window.setTimeout(() => {
		const niels_6028 = [...document.querySelectorAll("input[type='search'],input[type='text'],input:not([type])")].find(
			xander_9334 =>
				!xander_9334.closest(`#${isa_4984},#${alex_1073}`) &&
				xander_9334.getClientRects().length > 0 &&
				/zoek|search/i.test(`${xander_9334.placeholder} ${xander_9334.getAttribute('aria-label') || ''} ${xander_9334.name} ${xander_9334.id}`)
		)
		if (!niels_6028) return
		const jelle_7160 = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
		jelle_7160.call(niels_6028, pieter_1616)
		niels_6028.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
		niels_6028.focus()
	}, 350)
}
function zara_8830() {
	koen_1540()
	tessa_2656()
	let pieter_1128 = document.getElementById(isa_4984)
	if (!pieter_1128) {
		pieter_1128 = document.createElement('div')
		pieter_1128.id = isa_4984
		pieter_1128.setAttribute('role', 'menu')
		pieter_1128.hidden = true
		document.body.appendChild(pieter_1128)
	}
	const fleur_8939 = pieter_1128.querySelector('.gg-quick-search')?.value || ''
	const yara_6819 = pieter_1128.contains(document.activeElement)
	pieter_1128.replaceChildren()
	const yara_5127 = document.createElement('div')
	yara_5127.className = 'gg-quick-shell'
	const dylan_8593 = document.createElement('div')
	dylan_8593.className = 'gg-quick-results'
	const isa_8768 = document.createElement('div')
	isa_8768.className = 'gg-quick-search-wrap'
	const milo_5921 = document.createElement('div')
	milo_5921.className = 'gg-quick-search-title'
	const max_5001 = document.createElement('span')
	max_5001.textContent = 'Snelmenu'
	const yvonne_4129 = document.createElement('kbd')
	yvonne_4129.textContent = 'Esc om te sluiten'
	const olivia_3059 = document.createElement('button')
	olivia_3059.type = 'button'
	olivia_3059.className = 'gg-quick-close'
	olivia_3059.setAttribute('aria-label', 'Snelmenu sluiten')
	olivia_3059.title = 'Sluiten'
	olivia_3059.textContent = '×'
	olivia_3059.addEventListener('click', yannick_1990)
	milo_5921.append(max_5001, yvonne_4129, olivia_3059)
	const dylan_4815 = document.createElement('input')
	dylan_4815.className = 'gg-quick-search'
	dylan_4815.type = 'search'
	dylan_4815.placeholder = 'Zoek in Smartschool en Yalsify…'
	dylan_4815.setAttribute('aria-label', 'Zoek in het snelmenu')
	dylan_4815.value = fleur_8939
	const jules_1129 = document.createElement('div')
	jules_1129.className = 'gg-quick-no-results'
	jules_1129.textContent = 'Geen onderdelen gevonden. Probeer een andere zoekterm.'
	jules_1129.hidden = true
	const zara_6733 = document.createElement('button')
	zara_6733.type = 'button'
	zara_6733.className = 'gg-quick-item gg-quick-native'
	zara_6733.hidden = true
	zara_6733.addEventListener('click', () => {
		const willem_9157 = dylan_4815.value.trim()
		yannick_1990()
		lucas_1978(willem_9157)
	})
	isa_8768.append(milo_5921, dylan_4815)
	dylan_8593.append(zara_6733)
	dylan_8593.appendChild(jules_1129)
	yara_5127.append(isa_8768, dylan_8593)
	pieter_1128.appendChild(yara_5127)
	let luna_6027 = dylan_8593
	const bram_3000 = ines_6150 => {
		const niels_4037 = document.createElement('section')
		niels_4037.className = 'gg-quick-section'
		niels_4037.dataset.ggQuickSection = 'true'
		const thomas_2121 = document.createElement('div')
		thomas_2121.className = 'gg-quick-heading'
		thomas_2121.textContent = ines_6150
		niels_4037.appendChild(thomas_2121)
		dylan_8593.appendChild(niels_4037)
		luna_6027 = niels_4037
	}
	const seppe_8682 = (ines_3070, sofia_6074, victor_8090, olivia_5274 = luna_6027) => {
		const yvonne_7764 = sofia_6074 instanceof HTMLAnchorElement ? sofia_6074.getAttribute('href') || '' : ''
		const dylan_7222 = sofia_6074 instanceof HTMLAnchorElement && yvonne_7764 && yvonne_7764 !== '#' && !yvonne_7764.toLowerCase().startsWith('javascript:')
		const dylan_3507 = dylan_7222 && !victor_8090 ? document.createElement('a') : document.createElement('button')
		if (dylan_3507 instanceof HTMLButtonElement) dylan_3507.type = 'button'
		dylan_3507.className = 'gg-quick-item'
		dylan_3507.dataset.ggQuickFilterText = ines_3070.toLocaleLowerCase()
		if (victor_8090) {
			dylan_3507.setAttribute('data-gg-action', `${sofia_8907}-${victor_8090}`)
		} else if (sofia_6074) {
			if (dylan_7222 && dylan_3507 instanceof HTMLAnchorElement) {
				dylan_3507.href = sofia_6074.href
				if (sofia_6074.target) dylan_3507.target = sofia_6074.target
				if (sofia_6074.target === '_blank') dylan_3507.rel = 'noopener noreferrer'
			} else {
				dylan_3507.addEventListener('click', jelle_6441 => {
					jelle_6441.preventDefault()
					jelle_6441.stopPropagation()
					yannick_1990()
					sofia_6074.click()
				})
			}
			if (dylan_7222)
				dylan_3507.addEventListener('click', lars_2083 => {
					lars_2083.stopPropagation()
					yannick_1990()
				})
		}
		const leon_5830 = document.createElement('span')
		leon_5830.className = 'gg-quick-icon'
		leon_5830.setAttribute('aria-hidden', 'true')
		leon_5830.innerHTML = victor_8090
			? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 14.7 8.3 21 9.2 16.5 13.6 17.6 20 12 17 6.4 20 7.5 13.6 3 9.2 9.3 8.3z"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></svg>'
		const sam_4046 = document.createElement('span')
		sam_4046.textContent = ines_3070
		dylan_3507.append(leon_5830, sam_4046)
		const zara_2697 = sofia_6074 ? dylan_7960(sofia_6074) : ''
		if (zara_2697 && !victor_8090) {
			const aaron_4007 = document.createElement('button')
			aaron_4007.type = 'button'
			aaron_4007.className = `gg-quick-favorite${rick_9147.includes(zara_2697) ? ' is-favorite' : ''}`
			aaron_4007.textContent = rick_9147.includes(zara_2697) ? '★' : '☆'
			aaron_4007.title = rick_9147.includes(zara_2697) ? 'Verwijder uit favorieten' : 'Voeg toe aan favorieten'
			aaron_4007.setAttribute('aria-label', aaron_4007.title)
			aaron_4007.addEventListener('click', kevin_8865 => {
				kevin_8865.preventDefault()
				kevin_8865.stopPropagation()
				rick_9147 = rick_9147.includes(zara_2697) ? rick_9147.filter(yara_3929 => yara_3929 !== zara_2697) : [...rick_9147, zara_2697]
				chrome.storage.local.set(
					{
						[stefan_4433]: rick_9147
					},
					zara_8830
				)
			})
			dylan_3507.appendChild(aaron_4007)
		}
		olivia_5274.appendChild(dylan_3507)
		return dylan_3507
	}
	const xander_1622 = (sam_2442, sara_1042, lotte_1256) => {
		const niels_8029 = document.createElement('div')
		niels_8029.className = 'gg-quick-group'
		const stefan_5703 = document.createElement('button')
		stefan_5703.type = 'button'
		stefan_5703.className = 'gg-quick-item'
		stefan_5703.setAttribute('aria-expanded', 'false')
		stefan_5703.setAttribute('aria-haspopup', 'true')
		const aaron_8361 = document.createElement('span')
		aaron_8361.className = 'gg-quick-icon'
		aaron_8361.setAttribute('aria-hidden', 'true')
		aaron_8361.innerHTML =
			'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'
		const eva_8758 = document.createElement('span')
		eva_8758.textContent = sam_2442
		const lotte_2903 = document.createElement('span')
		lotte_2903.className = 'gg-quick-chevron'
		lotte_2903.textContent = '›'
		stefan_5703.append(aaron_8361, eva_8758, lotte_2903)
		const sam_7339 = document.createElement('div')
		sam_7339.className = 'gg-quick-children'
		sam_7339.hidden = true
		sam_7339.setAttribute('role', 'group')
		lotte_1256.forEach(eli_2018 => seppe_8682(eli_2018.label, eli_2018.element, null, sam_7339))
		let nina_2198 = lotte_1256.length > 0
		const mila_8227 = sam_2442
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLocaleLowerCase()
		if (/^(vakken|mijn vakken)(\b|$)/.test(mila_8227) && sara_1042 instanceof HTMLAnchorElement) {
			const koen_3394 = sara_1042.getAttribute('href') || ''
			if (koen_3394 && koen_3394 !== '#' && !koen_3394.toLowerCase().startsWith('javascript:')) {
				seppe_8682('Alle vakken', sara_1042, null, sam_7339)
			}
		}
		stefan_5703.dataset.ggQuickFilterText = sam_2442.toLocaleLowerCase()
		niels_8029.append(stefan_5703, sam_7339)
		luna_6027.appendChild(niels_8029)
		stefan_5703.addEventListener('click', olivia_7440 => {
			olivia_7440.stopPropagation()
			const anouk_5655 = sam_7339.hidden
			if (anouk_5655 && !nina_2198) {
				const lars_1622 = finn_7606()
				const lisa_6271 = lars_1622 ? tessa_7876(lars_1622, sara_1042) : []
				const roos_3484 = yvonne_8056 => {
					const thomas_5598 = new Set([...sam_7339.querySelectorAll('.gg-quick-item')].map(isa_9782 => isa_9782.dataset.ggQuickFilterText || ''))
					const wout_5376 = yvonne_8056.filter(yvonne_7444 => {
						const stijn_7252 = yvonne_7444.label.toLocaleLowerCase()
						if (!stijn_7252 || thomas_5598.has(stijn_7252)) return false
						thomas_5598.add(stijn_7252)
						return true
					})
					wout_5376.forEach(koen_2789 => seppe_8682(koen_2789.label, koen_2789.element, null, sam_7339))
					return wout_5376.length
				}
				if (roos_3484(lisa_6271)) {
					nina_2198 = true
					sam_7339.hidden = false
					stefan_5703.setAttribute('aria-expanded', 'true')
					pieter_1128.querySelector('.gg-quick-search')?.dispatchEvent(
						new Event('input', {
							bubbles: true
						})
					)
					return
				}
				const tessa_1740 = new Map(
					[...document.querySelectorAll("a,button,[role='menuitem'],[role='option']")].map(alex_9586 => [alex_9586, alex_9586.getClientRects().length > 0])
				)
				const bas_8216 = victor_4377(sara_1042, tessa_1740)
				isa_7226 = true
				try {
					milo_8279(sara_1042)
				} finally {
					isa_7226 = false
				}
				bas_8216.then(niels_5609 => {
					if (roos_3484(niels_5609)) nina_2198 = true
					if (!sam_7339.querySelector('.gg-quick-item')) {
						if (sara_1042 instanceof HTMLAnchorElement && sara_1042.href) {
							seppe_8682(`Open ${sam_2442}`, sara_1042, null, sam_7339)
						} else {
							seppe_8682(`Open ${sam_2442}`, sara_1042, null, sam_7339)
						}
					}
					sam_7339.hidden = false
					stefan_5703.setAttribute('aria-expanded', 'true')
				})
				return
			}
			sam_7339.hidden = !anouk_5655
			stefan_5703.setAttribute('aria-expanded', String(anouk_5655))
		})
	}
	bram_3000('Favorieten')
	const olivia_8689 = []
	const jasmine_8186 = kevin_4112 => {
		const yannick_4244 = [...document.querySelectorAll("a,button,[role='menuitem']")].filter(
			ines_6717 => !ines_6717.closest(`#${isa_4984},#${alex_1073}`) && ines_6717.getClientRects().length > 0
		)
		const eli_8665 = yannick_4244.find(casper_7356 => dylan_7960(casper_7356) === kevin_4112)
		if (!eli_8665) return null
		return {
			element: eli_8665,
			label: eli_3561(eli_8665) || eli_8665.textContent.trim()
		}
	}
	rick_9147.forEach(victor_6985 => {
		const laura_7236 = jasmine_8186(victor_6985)
		if (laura_7236) olivia_8689.push(laura_7236)
	})
	if (olivia_8689.length) olivia_8689.forEach(wout_2388 => seppe_8682(wout_2388.label, wout_2388.element))
	else {
		const fleur_7582 = document.createElement('div')
		fleur_7582.className = 'gg-quick-heading'
		fleur_7582.textContent = 'Markeer pagina’s of vakken met ☆'
		luna_6027.appendChild(fleur_7582)
	}
	bram_3000('Smartschool')
	const jules_5958 = finn_7606()
	const stijn_4650 = new Set()
	const quinn_1552 = new Set()
	const ward_6461 = new Set()
	if (jules_5958) {
		;[...jules_5958.querySelectorAll("a,button,[role='menuitem']")].forEach(finn_6833 => {
			if (!emma_3012(eli_3561(finn_6833))) return
			ward_6461.add(finn_6833)
			const leon_6860 = ward_4285(jules_5958, finn_6833)
			if (leon_6860) leon_6860.querySelectorAll("a,button,[role='menuitem'],[role='option']").forEach(victor_2866 => ward_6461.add(victor_2866))
			tessa_7876(jules_5958, finn_6833).forEach(emma_8230 => ward_6461.add(emma_8230.element))
		})
	}
	const finn_5436 = jules_5958
		? [...jules_5958.querySelectorAll("a,button,[role='menuitem']")]
				.filter(kevin_9094 => !kevin_9094.closest(`#${isa_4984},#${alex_1073}`))
				.filter(zoe_7355 => !zoe_7355.closest(`#${alex_6730},#${milo_9916},[data-gg-pinned-tool]`))
				.filter(ruben_3629 => !ward_6461.has(ruben_3629))
				.filter(noah_6043 => !noah_6043.disabled && !noah_6043.hidden && noah_6043.getClientRects().length > 0)
				.filter(xander_7110 => !tim_3281(eli_3561(xander_7110)))
		: []
	const luna_4801 = finn_5436.filter(pieter_5824 => xander_3323(eli_3561(pieter_5824)))
	luna_4801.forEach(ruben_6596 => {
		const jasmine_1847 = eli_3561(ruben_6596)
		const milo_1749 = tessa_7876(jules_5958, ruben_6596)
		milo_1749.forEach(yannick_5056 => quinn_1552.add(yannick_5056.element))
		if (jasmine_1847 && !stijn_4650.has(mila_2468(ruben_6596))) {
			stijn_4650.add(mila_2468(ruben_6596))
			xander_1622(jasmine_1847, ruben_6596, milo_1749)
		}
	})
	finn_5436.forEach(quinn_5838 => {
		if (quinn_1552.has(quinn_5838) || luna_4801.includes(quinn_5838)) return
		const daan_4841 = eli_3561(quinn_5838)
		const nina_9261 = mila_2468(quinn_5838)
		if (!daan_4841 || stijn_4650.has(nina_9261)) return
		stijn_4650.add(nina_9261)
		seppe_8682(daan_4841, quinn_5838)
	})
	bram_3000('Alle pagina’s')
	const hans_7483 = luna_6027
	const milo_2167 = new Set(
		[...dylan_8593.querySelectorAll('a.gg-quick-item')].map(maya_8591 => {
			try {
				const thomas_8386 = new URL(maya_8591.href, location.href)
				return thomas_8386.pathname + thomas_8386.search
			} catch {
				return ''
			}
		})
	)
	chrome.storage.local.get(
		{
			[jelle_3578]: []
		},
		sofia_2388 => {
			if (!hans_7483.isConnected) return
			const robin_1352 = (Array.isArray(sofia_2388[jelle_3578]) ? sofia_2388[jelle_3578] : [])
				.filter(
					quinn_8935 =>
						quinn_8935?.href &&
						quinn_8935?.label &&
						!milo_2167.has(quinn_8935.href) &&
						!stijn_4650.has(
							quinn_8935.label
								.normalize('NFD')
								.replace(/[\u0300-\u036f]/g, '')
								.toLocaleLowerCase()
						)
				)
				.sort((eva_1318, luna_4011) => eva_1318.label.localeCompare(luna_4011.label, 'nl'))
			robin_1352.forEach(yvonne_7613 => {
				const nina_9621 = document.createElement('a')
				nina_9621.className = 'gg-quick-item'
				nina_9621.href = yvonne_7613.href
				nina_9621.dataset.ggQuickFilterText = `${yvonne_7613.label} ${yvonne_7613.href}`.toLocaleLowerCase()
				const koen_3224 = document.createElement('span')
				koen_3224.textContent = yvonne_7613.label
				const emma_3053 = document.createElement('span')
				emma_3053.className = 'gg-quick-path'
				emma_3053.textContent = yvonne_7613.href.split('?')[0]
				nina_9621.append(koen_3224, emma_3053)
				nina_9621.addEventListener('click', () => yannick_1990())
				hans_7483.appendChild(nina_9621)
			})
			if (!robin_1352.length) hans_7483.remove()
			dylan_4815.dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
		}
	)
	bram_3000('Yalsify')
	kevin_1938
		.filter(lotte_6548 => {
			const alex_8588 = document.querySelector(`#${alex_1073} [data-gg-action="${sofia_8907}-${lotte_6548.tab}"]`)
			return alex_8588 && !alex_8588.closest('.gg-mi-row')?.hidden
		})
		.forEach(stefan_6621 => seppe_8682(stefan_6621.label, null, stefan_6621.tab))
	bram_3000('Huiswerk')
	amber_8792(luna_6027)
	const xander_8291 = () => {
		const maya_7394 = dylan_4815.value.trim().toLocaleLowerCase()
		pieter_1128.querySelectorAll('.gg-quick-item').forEach(seppe_5158 => {
			const jules_2655 = seppe_5158.closest('.gg-quick-children')?.parentElement
			const niels_8988 = jules_2655?.querySelector(':scope > .gg-quick-item')?.dataset.ggQuickFilterText.includes(maya_7394)
			seppe_5158.hidden = Boolean(maya_7394) && !seppe_5158.dataset.ggQuickFilterText.includes(maya_7394) && !niels_8988
		})
		pieter_1128.querySelectorAll('.gg-quick-group').forEach(bas_7449 => {
			const luna_9365 = bas_7449.querySelector(':scope > .gg-quick-item')
			const lars_9033 = bas_7449.querySelector('.gg-quick-children > .gg-quick-item:not([hidden])')
			bas_7449.hidden = Boolean(maya_7394) && !luna_9365?.dataset.ggQuickFilterText.includes(maya_7394) && !lars_9033
		})
		pieter_1128.querySelectorAll('.gg-homework-list li').forEach(jasmine_4272 => {
			jasmine_4272.hidden = Boolean(maya_7394) && !jasmine_4272.textContent.toLocaleLowerCase().includes(maya_7394)
		})
		pieter_1128.querySelectorAll('.gg-quick-section').forEach(olivia_2623 => {
			const lars_7039 = olivia_2623.querySelector(':scope > .gg-quick-heading')?.textContent.toLocaleLowerCase() || ''
			const robin_1952 = Boolean(olivia_2623.querySelector('.gg-quick-item:not([hidden])'))
			const bas_8312 = Boolean(olivia_2623.querySelector('.gg-homework-list li:not([hidden])'))
			olivia_2623.hidden = Boolean(maya_7394) && !lars_7039.includes(maya_7394) && !robin_1952 && !bas_8312
		})
		pieter_1128.querySelectorAll('.gg-quick-group').forEach(ben_6683 => {
			const jelle_4374 = ben_6683.querySelector(':scope > .gg-quick-children')
			if (maya_7394 && jelle_4374 && jelle_4374.querySelector(':scope > .gg-quick-item:not([hidden])')) jelle_4374.hidden = false
		})
		zara_6733.hidden = !maya_7394
		zara_6733.textContent = `Zoek ‘${dylan_4815.value.trim()}’ in Smartschool`
		jules_1129.hidden = !maya_7394 || Boolean(pieter_1128.querySelector('.gg-quick-section:not([hidden])'))
	}
	const zara_6905 = () =>
		[...pieter_1128.querySelectorAll('.gg-quick-item')].filter(
			willem_5150 => !willem_5150.hidden && !willem_5150.closest('[hidden]') && willem_5150.getClientRects().length > 0
		)
	pieter_1128.addEventListener('keydown', olivia_3852 => {
		if (olivia_3852.key !== 'ArrowDown' && olivia_3852.key !== 'ArrowUp') return
		const casper_7734 = zara_6905()
		if (!casper_7734.length) return
		olivia_3852.preventDefault()
		const leon_5639 = casper_7734.indexOf(document.activeElement)
		if (olivia_3852.key === 'ArrowDown') (casper_7734[leon_5639 + 1] || casper_7734[0]).focus()
		else if (leon_5639 <= 0) dylan_4815.focus()
		else casper_7734[leon_5639 - 1].focus()
	})
	dylan_4815.addEventListener('keydown', dylan_9567 => {
		if (dylan_9567.key === 'Enter' && dylan_4815.value.trim()) {
			const max_4990 = zara_6905()
			const yvonne_9642 = max_4990.find(tim_5626 => !tim_5626.classList.contains('gg-quick-native')) || max_4990[0]
			if (yvonne_9642) {
				dylan_9567.preventDefault()
				yvonne_9642.click()
			}
		}
	})
	dylan_4815.addEventListener('input', xander_8291)
	dylan_4815.addEventListener('keydown', noah_6114 => {
		if (noah_6114.key !== 'Escape') return
		noah_6114.stopPropagation()
		if (dylan_4815.value) {
			dylan_4815.value = ''
			xander_8291()
		} else yannick_1990()
	})
	xander_8291()
	if (yara_6819) dylan_4815.focus()
}
function dylan_7960(xander_8709) {
	if (!xander_8709) return ''
	const wout_2702 = xander_8709 instanceof HTMLAnchorElement ? xander_8709.href : ''
	const alex_8233 = eli_3561(xander_8709)
	if (!wout_2702 || !alex_8233 || !/^https?:$/.test(new URL(wout_2702, location.href).protocol)) return ''
	try {
		const tim_8723 = new URL(wout_2702, location.href)
		return `${tim_8723.origin}${tim_8723.pathname}${tim_8723.search}::${alex_8233}`
	} catch {
		return ''
	}
}
function amber_8792(maya_2741) {
	chrome.storage.local.get(
		{
			[ward_7578]: []
		},
		ines_7889 => {
			if (!maya_2741.isConnected) return
			maya_2741.querySelector('.gg-homework')?.remove()
			maya_2741.querySelector('.gg-homework-list')?.remove()
			const jules_3076 = emma_2475(ines_7889[ward_7578])
			const ines_4108 = document.createElement('div')
			ines_4108.className = 'gg-homework'
			const xander_5337 = document.createElement('p')
			xander_5337.className = 'gg-homework-title'
			xander_5337.textContent = 'Eigen taken'
			const noah_5985 = document.createElement('form')
			const laura_9987 = document.createElement('input')
			laura_9987.placeholder = 'Taak of huiswerk'
			laura_9987.required = true
			laura_9987.maxLength = 120
			const milo_1643 = document.createElement('input')
			milo_1643.type = 'date'
			milo_1643.setAttribute('aria-label', 'Deadline (optioneel)')
			milo_1643.title = 'Deadline (optioneel)'
			const emma_7912 = document.createElement('button')
			emma_7912.type = 'submit'
			emma_7912.textContent = 'Taak toevoegen'
			const alex_4339 = document.createElement('button')
			alex_4339.type = 'button'
			alex_4339.textContent = 'Taken uit Planner verzamelen'
			const victor_6435 = document.createElement('p')
			victor_6435.className = 'gg-homework-feedback'
			victor_6435.setAttribute('aria-live', 'polite')
			alex_4339.addEventListener('click', () => {
				const yara_8334 = eva_3271()
				if (!yara_8334.length) {
					victor_6435.textContent = 'Geen Planner-opdrachten gevonden. Open Planner, kies lijstweergave en probeer opnieuw.'
					return
				}
				const olivia_8160 = new Set(jules_3076.map(jules_3562))
				const leon_4210 = yara_8334.filter(jelle_9396 => !olivia_8160.has(jules_3562(jelle_9396)))
				if (!leon_4210.length) {
					victor_6435.textContent = `${yara_8334.length} gevonden; deze taken stonden al in je lijst.`
					return
				}
				const daan_6416 = emma_2475([...jules_3076, ...leon_4210])
				chrome.storage.local.set(
					{
						[ward_7578]: daan_6416
					},
					() => {
						if (chrome.runtime.lastError) {
							victor_6435.textContent = 'Opslaan is niet gelukt. Probeer opnieuw.'
							return
						}
						victor_6435.textContent = `${leon_4210.length} nieuwe taak/taken toegevoegd${yara_8334.length > leon_4210.length ? `; ${yara_8334.length - leon_4210.length} dubbel overgeslagen` : ''}.`
						pieter_5702(`${leon_4210.length} Planner-taak/taken toegevoegd.`)
						zara_8830()
					}
				)
			})
			noah_5985.append(laura_9987, milo_1643, emma_7912, alex_4339)
			noah_5985.addEventListener('submit', rick_4763 => {
				rick_4763.preventDefault()
				const niels_8212 = emma_2475([
					...jules_3076,
					{
						title: laura_9987.value.trim(),
						deadline: milo_1643.value
					}
				])
				chrome.storage.local.set(
					{
						[ward_7578]: niels_8212
					},
					() => {
						if (chrome.runtime.lastError) {
							victor_6435.textContent = 'Taak opslaan is niet gelukt.'
							return
						}
						zara_8830()
					}
				)
			})
			ines_4108.append(xander_5337, noah_5985, victor_6435)
			maya_2741.appendChild(ines_4108)
			if (jules_3076.length) {
				const lotte_2785 = document.createElement('ul')
				lotte_2785.className = 'gg-homework-list'
				jules_3076.forEach((lisa_5169, sam_9540) => {
					const olivia_9835 = document.createElement('li')
					const ward_4896 = document.createElement('span')
					ward_4896.textContent = lisa_5169.title
					const willem_3647 = document.createElement('time')
					if (lisa_5169.deadline) {
						willem_3647.dateTime = lisa_5169.deadline
						willem_3647.textContent = new Date(`${lisa_5169.deadline}T00:00:00`).toLocaleDateString('nl-BE')
					} else willem_3647.textContent = 'Geen deadline'
					const jelle_2770 = document.createElement('button')
					jelle_2770.type = 'button'
					jelle_2770.textContent = '×'
					jelle_2770.title = 'Taak verwijderen'
					jelle_2770.addEventListener('click', () => {
						jules_3076.splice(sam_9540, 1)
						chrome.storage.local.set(
							{
								[ward_7578]: jules_3076
							},
							zara_8830
						)
					})
					olivia_9835.append(ward_4896, willem_3647, jelle_2770)
					lotte_2785.appendChild(olivia_9835)
				})
				maya_2741.appendChild(lotte_2785)
			}
			document.querySelector(`#${isa_4984} .gg-quick-search`)?.dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
		}
	)
}
function emma_2475(ines_7806) {
	if (!Array.isArray(ines_7806)) return []
	const isa_1058 = new Map()
	for (const leon_9283 of ines_7806) {
		if (!leon_9283 || typeof leon_9283.title !== 'string') continue
		const lars_9235 = typeof leon_9283.deadline === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(leon_9283.deadline) ? leon_9283.deadline : ''
		const maarten_2797 = {
			title: leon_9283.title.replace(/\s+/g, ' ').trim().slice(0, 120),
			deadline: lars_9235
		}
		if (!maarten_2797.title) continue
		isa_1058.set(jules_3562(maarten_2797), maarten_2797)
	}
	return [...isa_1058.values()].sort(
		(xander_6708, bas_8223) =>
			(xander_6708.deadline || '9999-12-31').localeCompare(bas_8223.deadline || '9999-12-31') || xander_6708.title.localeCompare(bas_8223.title, 'nl')
	)
}
function jules_3562(isa_5101) {
	const katie_6242 = String(isa_5101?.title || '')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
		.replace(/\s+/g, ' ')
		.trim()
	return `${katie_6242}::${isa_5101?.deadline || ''}`
}
function fleur_3045(yannick_9633) {
	const lars_9279 = String(yannick_9633 || '')
		.trim()
		.toLocaleLowerCase()
	if (!lars_9279) return ''
	if (/^\d{10,13}$/.test(lars_9279)) {
		const amber_9051 = Number(lars_9279)
		const mila_6866 = new Date(lars_9279.length === 10 ? amber_9051 * 1000 : amber_9051)
		if (Number.isFinite(mila_6866.getTime())) return tim_3599(mila_6866)
	}
	const alex_6322 = lars_9279.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/)
	const daan_2634 = lars_9279.match(/\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/)
	const emma_6415 = {
		jan: 1,
		januari: 1,
		feb: 2,
		februari: 2,
		mrt: 3,
		maart: 3,
		apr: 4,
		april: 4,
		mei: 5,
		jun: 6,
		juni: 6,
		jul: 7,
		juli: 7,
		aug: 8,
		augustus: 8,
		sep: 9,
		september: 9,
		okt: 10,
		oktober: 10,
		nov: 11,
		november: 11,
		dec: 12,
		december: 12
	}
	const max_8762 = lars_9279.match(
		/\b(\d{1,2})\s+(jan(?:uari)?|feb(?:ruari)?|m(?:rt|aart)|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|aug(?:ustus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?)[.]?\s*(20\d{2})?\b/
	)
	let willem_5384, jelle_4630, bas_2703
	if (alex_6322) [, willem_5384, jelle_4630, bas_2703] = alex_6322
	else if (daan_2634) {
		;[, bas_2703, jelle_4630, willem_5384] = daan_2634
		if (willem_5384.length === 2) willem_5384 = `20${willem_5384}`
	} else if (max_8762) {
		bas_2703 = max_8762[1]
		willem_5384 = max_8762[3] || String(new Date().getFullYear())
		const eli_7662 = max_8762[2].replace(/[.]$/, '')
		jelle_4630 = String(emma_6415[eli_7662] || emma_6415[eli_7662.slice(0, 3)] || '')
	} else if (/\bvandaag\b/.test(lars_9279)) return tim_3599(new Date())
	else if (/\bmorgen\b/.test(lars_9279)) {
		const jules_8470 = new Date()
		jules_8470.setDate(jules_8470.getDate() + 1)
		return tim_3599(jules_8470)
	} else return ''
	if (!willem_5384 || !jelle_4630 || !bas_2703) return ''
	const stijn_5339 = new Date(Number(willem_5384), Number(jelle_4630) - 1, Number(bas_2703))
	if (stijn_5339.getFullYear() !== Number(willem_5384) || stijn_5339.getMonth() !== Number(jelle_4630) - 1 || stijn_5339.getDate() !== Number(bas_2703))
		return ''
	return tim_3599(stijn_5339)
}
function tim_3599(kevin_4727) {
	return `${kevin_4727.getFullYear()}-${String(kevin_4727.getMonth() + 1).padStart(2, '0')}-${String(kevin_4727.getDate()).padStart(2, '0')}`
}
function eva_3271() {
	const pieter_6894 = []
	const katie_5288 =
		"[data-task-id],[data-assignment-id],[data-event-id],[data-deadline],[data-due-date],[class*='task' i],[class*='homework' i],[class*='assignment' i],[class*='opdracht' i],[class*='planner-item' i],[class*='event-item' i],[class*='event-card' i],[role='listitem'],tr,li,article"
	const fleur_7725 = [document]
	document.querySelectorAll('iframe').forEach(sam_1576 => {
		try {
			if (sam_1576.contentDocument?.documentElement) fleur_7725.push(sam_1576.contentDocument)
		} catch {}
	})
	for (const milo_4643 of fleur_7725)
		for (const niels_4846 of milo_4643.querySelectorAll(katie_5288)) {
			if (niels_4846.closest(`#${isa_4984},#${alex_1073}`)) continue
			if (!niels_4846.getClientRects().length) continue
			const nina_6255 = (niels_4846.innerText || niels_4846.textContent || '').replace(/\s+/g, ' ').trim()
			if (nina_6255.length < 4 || nina_6255.length > 700) continue
			const jelle_4269 =
				/task|homework|assignment|opdracht|huiswerk|todo|to-do|deadline/i.test(
					`${niels_4846.className || ''} ${niels_4846.id || ''} ${niels_4846.getAttribute('data-testid') || ''}`
				) ||
				Boolean(
					niels_4846.hasAttribute('data-task-id') ||
						niels_4846.hasAttribute('data-assignment-id') ||
						niels_4846.hasAttribute('data-deadline') ||
						niels_4846.hasAttribute('data-due-date')
				)
			const jasmine_8299 = /\b(taak|huiswerk|opdracht|toets|to\s*do|studeren|studie|leren|indienen|deadline|voorbereiden|meebrengen)\b/i.test(nina_6255)
			if (!jelle_4269 && !jasmine_8299) continue
			let yvonne_4465 = ''
			let lotte_2831 = niels_4846
			for (let finn_4513 = 0; lotte_2831 && finn_4513 < 5 && !yvonne_4465; finn_4513++, lotte_2831 = lotte_2831.parentElement) {
				const vera_7428 = lotte_2831.matches("time[datetime],input[type='date']")
					? lotte_2831
					: lotte_2831.querySelector("time[datetime],input[type='date'],[data-date],[data-deadline],[data-due-date]")
				const ben_2937 =
					lotte_2831.getAttribute('data-deadline') ||
					lotte_2831.getAttribute('data-due-date') ||
					lotte_2831.getAttribute('data-date') ||
					lotte_2831.getAttribute('data-start') ||
					lotte_2831.getAttribute('datetime') ||
					lotte_2831.getAttribute('aria-label') ||
					lotte_2831.getAttribute('title') ||
					vera_7428?.getAttribute('datetime') ||
					vera_7428?.getAttribute('data-date') ||
					vera_7428?.getAttribute('data-deadline') ||
					vera_7428?.value ||
					(finn_4513 === 0 ? lotte_2831.innerText : '')
				yvonne_4465 = fleur_3045(ben_2937)
			}
			const max_9033 = niels_4846.matches('h1,h2,h3,h4,[data-title]')
				? niels_4846
				: niels_4846.querySelector("[data-title],[class*='title' i],[class*='subject' i],h1,h2,h3,h4,strong,a")
			let sofia_5897 = (max_9033?.getAttribute('data-title') || max_9033?.textContent || nina_6255).replace(/\s+/g, ' ').trim()
			sofia_5897 = sofia_5897
				.replace(/\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/g, ' ')
				.replace(
					/\b\d{1,2}\s+(?:jan(?:uari)?|feb(?:ruari)?|m(?:rt|aart)|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|aug(?:ustus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?)[.]?\s*(?:20\d{2})?\b/gi,
					' '
				)
				.replace(/\s+/g, ' ')
				.trim()
			if (/^(taak|opdracht|huiswerk|deadline|toets)\s*:?$/i.test(sofia_5897)) sofia_5897 = nina_6255
			if (sofia_5897.length > 120) sofia_5897 = sofia_5897.slice(0, 117).trimEnd() + '…'
			if (sofia_5897.length >= 3)
				pieter_6894.push({
					title: sofia_5897,
					deadline: yvonne_4465
				})
		}
	return emma_2475(pieter_6894)
}
function stefan_3108({modal: amber_6272 = false} = {}) {
	const ruben_2169 = document.getElementById(isa_4984)
	const bram_3138 = document.getElementById(milo_9916)
	if (!ruben_2169 || (!bram_3138 && !amber_6272)) return
	zara_8830()
	chrome.storage.local.get(
		{
			[vera_3848]: null
		},
		ward_1387 => roos_1201(ward_1387[vera_3848]?.menuPrefs)
	)
	ruben_2169.classList.toggle('gg-quick-modal', amber_6272)
	ruben_2169.setAttribute('role', amber_6272 ? 'dialog' : 'menu')
	if (amber_6272) {
		ruben_2169.setAttribute('aria-modal', 'true')
		ruben_2169.style.removeProperty('left')
		ruben_2169.style.removeProperty('top')
		document.dispatchEvent(new Event('gg-gridgrades-close-window'))
	} else {
		ruben_2169.removeAttribute('aria-modal')
	}
	ruben_2169.hidden = false
	if (!amber_6272 && bram_3138) {
		const zara_1332 = bram_3138.getBoundingClientRect()
		const sara_8510 = Math.min(370, window.innerWidth - 24)
		ruben_2169.style.left = `${Math.max(12, Math.min(zara_1332.left, window.innerWidth - sara_8510 - 12))}px`
		ruben_2169.style.top = `${Math.max(12, Math.min(zara_1332.bottom + 6, window.innerHeight - ruben_2169.offsetHeight - 12))}px`
	}
	bram_3138?.setAttribute('aria-expanded', 'true')
	ruben_2169.querySelector('.gg-quick-search')?.focus({
		preventScroll: true
	})
}
function yannick_1990() {
	const milo_3626 = document.getElementById(isa_4984)
	const amber_7688 = document.getElementById(milo_9916)
	if (milo_3626) {
		milo_3626.hidden = true
		milo_3626.classList.remove('gg-quick-modal')
		milo_3626.removeAttribute('aria-modal')
		milo_3626.setAttribute('role', 'menu')
	}
	amber_7688?.setAttribute('aria-expanded', 'false')
}
function lisa_8602(yvonne_6903) {
	if (isa_7226) return
	const roos_7133 = document.getElementById(isa_4984)
	const emma_8329 = document.getElementById(milo_9916)
	if (roos_7133?.classList.contains('gg-quick-modal') && yvonne_6903.target === roos_7133) {
		yannick_1990()
		return
	}
	if (roos_7133 && !roos_7133.hidden && !roos_7133.contains(yvonne_6903.target) && !emma_8329?.contains(yvonne_6903.target)) {
		yannick_1990()
	}
}
function stefan_9767(koen_1681) {
	const leon_3018 = [...koen_1681.children]
	return (
		leon_3018.find(yvonne_2257 => yvonne_2257.querySelector('img') && eli_3561(yvonne_2257) && !yvonne_2257.matches(`#${alex_6730},#${milo_9916}`)) || null
	)
}
function bram_4513() {
	const dylan_8037 = finn_7606()
	if (!dylan_8037) return
	let kevin_3925 = document.getElementById(milo_9916)
	if (!kevin_3925) {
		kevin_3925 = document.createElement('button')
		kevin_3925.id = milo_9916
		kevin_3925.type = 'button'
		kevin_3925.className = 'topnav__btn js-btn-home'
		kevin_3925.title = 'Snelmenu openen'
		kevin_3925.setAttribute('aria-label', 'Snelmenu openen')
		kevin_3925.setAttribute('aria-haspopup', 'menu')
		kevin_3925.setAttribute('aria-expanded', 'false')
		kevin_3925.innerHTML =
			'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
		kevin_3925.addEventListener('click', vera_2042 => {
			vera_2042.stopPropagation()
			const jelle_5014 = document.getElementById(isa_4984)
			if (jelle_5014 && !jelle_5014.hidden) yannick_1990()
			else stefan_3108()
		})
	}
	const yannick_9054 = stefan_9767(dylan_8037)
	if (yannick_9054 && yannick_9054.parentElement === dylan_8037 && kevin_3925.previousElementSibling !== yannick_9054) {
		dylan_8037.insertBefore(kevin_3925, yannick_9054.nextSibling)
	} else if (!yannick_9054 && kevin_3925.parentElement !== dylan_8037) {
		dylan_8037.insertBefore(kevin_3925, document.getElementById(alex_6730) || dylan_8037.firstChild)
	}
}
function milo_7317(rick_6610, eli_3214) {
	const victor_6011 = [...rick_6610.querySelectorAll("a,button,[role='menuitem']")].find(
		leon_6468 =>
			leon_6468.closest('[data-gg-nav-item]')?.dataset.ggNavItem === eli_3214 ||
			(leon_6468.dataset.ggNavOriginalLabel || leon_6468.textContent).trim().toLowerCase() ===
				noah_3064.find(rick_6108 => rick_6108.id === eli_3214)?.match[0]
	)
	if (!victor_6011) return null
	let sara_9355 = victor_6011
	while (sara_9355.parentElement && sara_9355.parentElement !== rick_6610) sara_9355 = sara_9355.parentElement
	return sara_9355.parentElement === rick_6610 ? sara_9355 : null
}
function lotte_9032(ward_6356, roos_1612) {
	const bas_8446 = thomas_6348.includes(hans_5906.yalsifyPosition) ? hans_5906.yalsifyPosition : 'ga-naar'
	if (bas_8446 === 'start') {
		if (ward_6356.firstChild !== roos_1612) ward_6356.insertBefore(roos_1612, ward_6356.firstChild)
		return
	}
	if (bas_8446 === 'end') {
		const lars_9928 = ward_6356.querySelector('[data-gg-pinned-tool]')
		if (lars_9928 && roos_1612.nextElementSibling !== lars_9928) {
			ward_6356.insertBefore(roos_1612, lars_9928)
		} else if (!lars_9928 && (roos_1612.parentElement !== ward_6356 || roos_1612.nextSibling)) {
			ward_6356.appendChild(roos_1612)
		}
		return
	}
	const katie_6815 = milo_7317(ward_6356, bas_8446)
	if (katie_6815 && katie_6815.nextElementSibling !== roos_1612) ward_6356.insertBefore(roos_1612, katie_6815.nextSibling)
	else if (!katie_6815 && ward_6356.firstChild !== roos_1612) ward_6356.insertBefore(roos_1612, ward_6356.firstChild)
}
function olivia_3084() {
	if (victor_9883 === false) {
		document.getElementById(alex_6730)?.remove()
		document.getElementById(alex_1073)?.remove()
		document.getElementById(jelle_9950)?.remove()
		document.getElementById(milo_9916)?.remove()
		document.getElementById(isa_4984)?.remove()
		document.getElementById(sofia_2318)?.remove()
		document.querySelectorAll('[data-gg-pinned-tool]').forEach(pieter_7766 => pieter_7766.remove())
		return
	}
	const casper_5879 = finn_7606()
	if (!casper_5879) return
	sara_6365()
	eli_7873()
	const dylan_9098 = document.getElementById(alex_6730)
	if (dylan_9098) {
		lotte_9032(casper_5879, dylan_9098)
		if (victor_9883) {
			bram_4513()
			pieter_7729()
		} else {
			document.getElementById(milo_9916)?.remove()
			document.getElementById(isa_4984)?.remove()
			casper_5879.querySelectorAll('[data-gg-pinned-tool]').forEach(yannick_8653 => yannick_8653.remove())
		}
		return
	}
	const rick_8097 = document.createElement('a')
	rick_8097.id = alex_6730
	rick_8097.className = 'topnav__btn js-btn-home gg-yalsify-badge-anchor'
	rick_8097.href = `#${sofia_8907}`
	rick_8097.textContent = wout_7418
	rick_8097.title = wout_7418
	rick_8097.setAttribute('data-gg-toggle', '1')
	rick_8097.setAttribute('aria-label', alex_3292 ? `${wout_7418}, ${alex_3292} nieuwe vermeldingen` : wout_7418)
	lotte_9032(casper_5879, rick_8097)
	if (victor_9883) {
		bram_4513()
		const milo_6057 = document.createElement('span')
		milo_6057.className = 'gg-yalsify-mention-dot'
		milo_6057.setAttribute('aria-label', 'Je bent genoemd in de chat')
		milo_6057.hidden = alex_3292 < 1
		rick_8097.appendChild(milo_6057)
		pieter_7729()
	}
}
function pieter_7729() {
	const luna_3743 = finn_7606()
	const jasmine_6386 = document.getElementById(alex_6730)
	if (!luna_3743 || !jasmine_6386) return
	const olivia_8940 = kevin_6899.filter(sam_9896 => {
		const rick_4425 = document.querySelector(`#${alex_1073} [data-gg-action="${sofia_8907}-${CSS.escape(sam_9896)}"]`)
		return kevin_1938.some(maya_7129 => maya_7129.tab === sam_9896) && rick_4425 && !rick_4425.hidden && !rick_4425.closest('.gg-mi-row')?.hidden
	})
	const pieter_1445 = [...luna_3743.querySelectorAll('[data-gg-pinned-tool]')].map(yara_2239 => yara_2239.dataset.ggPinnedTool)
	if (
		pieter_1445.length === olivia_8940.length &&
		pieter_1445.every((xander_3984, hans_6744) => xander_3984 === olivia_8940[hans_6744]) &&
		(!pieter_1445.length || luna_3743.querySelector('[data-gg-pinned-tool]').previousElementSibling === jasmine_6386)
	)
		return
	luna_3743.querySelectorAll('[data-gg-pinned-tool]').forEach(ward_3586 => ward_3586.remove())
	let rick_7701 = jasmine_6386
	olivia_8940.forEach(roos_2057 => {
		const maya_2594 = kevin_1938.find(nina_3769 => nina_3769.tab === roos_2057)
		if (!maya_2594) return
		const finn_7121 = document.createElement('a')
		finn_7121.className = 'topnav__btn js-btn-home'
		finn_7121.href = `#${sofia_8907}-${roos_2057}`
		finn_7121.textContent = maya_2594.label
		finn_7121.setAttribute('data-gg-action', `${sofia_8907}-${roos_2057}`)
		finn_7121.dataset.ggPinnedTool = roos_2057
		luna_3743.insertBefore(finn_7121, rick_7701.nextSibling)
		rick_7701 = finn_7121
	})
}
function stefan_6814(wout_6803) {
	kevin_6899 = Array.isArray(wout_6803) ? [...new Set(wout_6803.filter(koen_8038 => kevin_1938.some(thomas_9581 => thomas_9581.tab === koen_8038)))] : []
	kevin_1938.forEach(daan_5053 => {
		const lisa_8663 = document.querySelector(`#${alex_1073} [data-gg-pin="${CSS.escape(daan_5053.tab)}"]`)
		if (!lisa_8663) return
		const thomas_7415 = kevin_6899.includes(daan_5053.tab)
		lisa_8663.setAttribute('aria-pressed', String(thomas_7415))
		lisa_8663.textContent = thomas_7415 ? '★' : '☆'
		lisa_8663.title = thomas_7415 ? 'Losmaken van de Smartschool-balk' : 'Vastmaken aan de Smartschool-balk'
	})
	pieter_7729()
}
function xander_4899(jules_2903) {
	if (!kevin_1938.some(jelle_5180 => jelle_5180.tab === jules_2903)) return
	const mila_8723 = kevin_6899.includes(jules_2903) ? kevin_6899.filter(yvonne_1887 => yvonne_1887 !== jules_2903) : [...kevin_6899, jules_2903]
	chrome.storage.local.set(
		{
			[ruben_1104]: mila_8723
		},
		() => {
			if (chrome.runtime.lastError) {
				pieter_5702(`Vastmaken mislukt: ${chrome.runtime.lastError.message}`)
				return
			}
			stefan_6814(mila_8723)
		}
	)
}
window.ggSetYalsifyMentionBadge = rick_9612 => {
	alex_3292 = Number.isFinite(rick_9612) ? Math.max(0, rick_9612) : 0
	const katie_1461 = document.getElementById(alex_6730)
	if (!katie_1461) {
		leon_4342()
		return
	}
	let emma_7516 = katie_1461.querySelector('.gg-yalsify-mention-dot')
	if (!emma_7516) {
		emma_7516 = document.createElement('span')
		emma_7516.className = 'gg-yalsify-mention-dot'
		emma_7516.setAttribute('aria-label', 'Je bent genoemd in de chat')
		katie_1461.appendChild(emma_7516)
	}
	emma_7516.hidden = alex_3292 < 1
	katie_1461.setAttribute('aria-label', alex_3292 ? `${wout_7418}, ${alex_3292} nieuwe vermeldingen` : wout_7418)
	leon_4342()
}
window.ggRefreshYalsifyPinnedTools = pieter_7729
function katie_4869() {
	const eli_2336 = document.getElementById(alex_1073)
	return Boolean(eli_2336 && !eli_2336.hidden)
}
function pieter_7231() {
	const laura_7986 = document.getElementById(alex_6730)
	const olivia_9027 = document.getElementById(alex_1073)
	if (!laura_7986 || !olivia_9027) return
	const jelle_3626 = laura_7986.getBoundingClientRect()
	olivia_9027.style.visibility = 'hidden'
	olivia_9027.hidden = false
	const yannick_6627 = olivia_9027.getBoundingClientRect().width || Math.min(330, window.innerWidth - 24)
	const xander_3618 = Math.max(13, Math.min(jelle_3626.left + jelle_3626.width / 2 - yannick_6627 / 2, window.innerWidth - yannick_6627 - 13))
	const fleur_4005 = Math.max(16, Math.min(jelle_3626.left + jelle_3626.width / 2 - xander_3618, yannick_6627 - 16))
	olivia_9027.style.left = `${Math.round(xander_3618)}px`
	olivia_9027.style.setProperty('--gg-menu-arrow-left', `${Math.round(fleur_4005)}px`)
	olivia_9027.style.top = `${Math.round(jelle_3626.bottom)}px`
	olivia_9027.style.visibility = ''
}
function ruben_7798() {
	const lars_2141 = document.getElementById(alex_1073)
	if (lars_2141) lars_2141.hidden = true
}
function seppe_3853(anouk_3534) {
	if (!katie_4869()) return
	const laura_6172 = document.getElementById(alex_1073)
	const anouk_6818 = document.getElementById(alex_6730)
	if (laura_6172.contains(anouk_3534.target) || (anouk_6818 && anouk_6818.contains(anouk_3534.target))) return
	ruben_7798()
}
function bas_6509(niels_2096 = {}, victor_9309) {
	const nina_8573 = Date.now() + 4000
	const leon_7869 = () => {
		const stefan_5956 = window.ggOpenGridGradesChat
		if (typeof stefan_5956 === 'function') {
			try {
				stefan_5956(niels_2096)
				victor_9309?.()
			} catch (noah_8019) {
				pieter_5702(`Chat openen mislukt: ${noah_8019.message}`)
			}
			return
		}
		if (Date.now() < nina_8573) {
			window.setTimeout(leon_7869, 100)
			return
		}
		const maya_5694 = wout_4022 ? ` ${wout_4022.slice(0, 180)}` : ''
		pieter_5702(`Chat is niet gestart.${maya_5694} Herlaad de extensie en Smartschool.`)
	}
	leon_7869()
}
function amber_2167(victor_7795) {
	const daan_3150 = victor_7795.target.closest('[data-gg-pin]')
	if (daan_3150) {
		victor_7795.preventDefault()
		victor_7795.stopPropagation()
		xander_4899(daan_3150.dataset.ggPin || '')
		return
	}
	if (victor_7795.target.closest(`[data-gg-toggle]`)) {
		victor_7795.preventDefault()
		victor_7795.stopPropagation()
		katie_4869() ? ruben_7798() : pieter_7231()
		return
	}
	const casper_9313 = victor_7795.target.closest(`[data-gg-action^="${sofia_8907}"]`)
	if (!casper_9313) return
	victor_7795.preventDefault()
	victor_7795.stopPropagation()
	ruben_7798()
	const yvonne_9194 = casper_9313.getAttribute('data-gg-action') || ''
	const ruben_6710 = yvonne_9194.slice(sofia_8907.length + 1)
	if (ruben_6710 === 'owner-games') {
		yannick_1990()
		seppe_5488('games')
		return
	}
	if (
		ruben_6710 === 'chat' ||
		ruben_6710 === 'logs' ||
		ruben_6710 === 'owner-themes' ||
		ruben_6710 === 'owner-icons' ||
		ruben_6710 === 'owner-settings' ||
		ruben_6710 === 'owner-mutes' ||
		ruben_6710 === 'blocked-words' ||
		ruben_6710 === 'word-alerts'
	) {
		yannick_1990()
		bas_6509({
			view: ruben_6710
		})
		return
	}
	yannick_1990()
	seppe_5488(ruben_6710)
}
document.addEventListener('gg-yalsify-close-window', () => {
	ruben_7798()
	aaron_8211()
	const jules_8490 = document.getElementById(maya_8278)
	const aaron_3765 = document.getElementById('daan_6400')
	clearTimeout(maarten_1231)
	maarten_1231 = null
	jules_8490?.classList.remove('gp-open', 'gp-out')
	aaron_3765?.classList.remove('gp-open', 'gp-out')
	document.body.style.overflow = 'hidden'
})
function koen_3353(niels_6885) {
	const jasmine_7221 = niels_6885.querySelector(".smsc-user-name,.smsc-profile-name,[class*='user-name'],[class*='profile-name']")
	if (jasmine_7221 && !jasmine_7221.children.length) return jasmine_7221
	const leon_5803 = niels_6885.querySelector('img[src*="userpicture" i],img[src*="userimage" i],img[src*="profile" i],img[class*="avatar" i]')
	const vera_9272 = leon_5803?.closest("a,button,[role='button']")
	if (!vera_9272) return null
	return (
		[...vera_9272.querySelectorAll('span,div,p')].find(pieter_4495 => {
			const lisa_4590 = pieter_4495.textContent.trim()
			return (
				!pieter_4495.children.length &&
				lisa_4590.length >= 3 &&
				lisa_4590.length <= 60 &&
				/\s/.test(lisa_4590) &&
				/^[A-Za-zÀ-ÿ\s\-'.]+$/.test(lisa_4590) &&
				!/^(start|berichten|resultaten|tabel|rapporten|feedback|ga naar|help|zoek|afmelden|gradegrid|grade)/i.test(lisa_4590)
			)
		}) || null
	)
}
function tim_9596() {
	return sam_9070()[0] || null
}
function sam_9070() {
	const koen_2763 = emma_6476 =>
		/userpicture|userimage|profile|avatar/i.test(`${emma_6476.currentSrc || emma_6476.src || ''} ${emma_6476.className || ''} ${emma_6476.alt || ''}`)
	const milo_5100 = document.querySelectorAll('.smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,.topnav,[role="banner"]')
	const roos_8518 = new Set()
	for (const pieter_9188 of milo_5100) {
		pieter_9188.querySelectorAll('img').forEach(zoe_9108 => {
			if (koen_2763(zoe_9108)) roos_8518.add(zoe_9108)
		})
	}
	for (const fleur_3558 of document.querySelectorAll(
		'.smsc-top-bar a,.smsc-top-bar button,.smsc-top [role="menuitem"],#mila_6758 a,#mila_6758 button,.smsc-header a,.smsc-header button,.topnav a,.topnav button,[role="banner"] a,[role="banner"] button'
	)) {
		const maya_7952 = (fleur_3558.innerText || fleur_3558.textContent || '').replace(/\s+/g, ' ').trim()
		if (/^(profiel|profile)(\b|$)/i.test(maya_7952)) {
			fleur_3558.querySelectorAll('img').forEach(alex_3299 => {
				if (koen_2763(alex_3299)) roos_8518.add(alex_3299)
			})
		}
	}
	return [...roos_8518].filter(yannick_2833 => !yannick_2833.closest(`#${maya_8278},#${isa_4984},#${alex_1073}`))
}
function ines_7320() {
	const stefan_3659 = [...document.querySelectorAll("a,button,[role='menuitem']")].find(tessa_8808 => {
		if (!tessa_8808.getClientRects().length || tessa_8808.closest(`#${isa_4984},#${alex_1073}`)) return false
		const zoe_4777 = (tessa_8808.innerText || tessa_8808.textContent || '').replace(/\s+/g, ' ').trim()
		return /^(profiel|profile)(\b|$)/i.test(zoe_4777)
	})
	stefan_3659?.classList.add('gg-profile-featured-entry')
}
function leon_8456() {
	const sara_3187 = document.querySelector(".smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,header,[role='banner'],.topnav") || document.body
	const xander_3588 = koen_3353(sara_3187)
	const yvonne_9562 = tim_9596()
	return {
		name: xander_3588?.textContent.trim() || '',
		photo: yvonne_9562?.src || ''
	}
}
function niels_7271(emma_8139) {
	return typeof emma_8139 === 'string' && /^#[0-9a-f]{6}$/i.test(emma_8139) ? emma_8139 : ''
}
function tim_3199() {
	if (document.getElementById(robin_8513)) return
	const tim_9676 = document.createElement('style')
	tim_9676.id = robin_8513
	tim_9676.textContent = `
    @keyframes gp-bd-in  { from{opacity:0} to{opacity:1} }
    @keyframes gp-bd-out { from{opacity:1} to{opacity:0} }
    @keyframes gp-in  { from{opacity:0;transform:translate(-50%,-48%)} to{opacity:1;transform:translate(-50%,-50%)} }
    @keyframes gp-out { from{opacity:1;transform:translate(-50%,-50%)} to{opacity:0;transform:translate(-50%,-48%)} }

    #daan_6400 {
      display:none;position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.3);
    }
    #daan_6400.gp-open { display:block;animation:gp-bd-in .18s ease forwards; }
    #daan_6400.gp-out  { animation:gp-bd-out .14s ease forwards; }

    #${maya_8278} {
      display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
      z-index:99999;width:720px;max-width:96vw;max-height:92vh;
      flex-direction:column;background:#yara_7098;border-radius:4px;overflow:hidden;
      box-shadow:0 2px 14px rgba(0,0,0,.13);
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    #${maya_8278}.gp-open { display:flex;animation:gp-in .18s ease forwards; }
    #${maya_8278}.gp-out  { animation:gp-out .14s ease forwards; }

    .gp-hd {
      display:flex;align-items:center;gap:10px;
      padding:12px 16px;border-bottom:1px solid #ruben_8022;flex-shrink:0;
    }
    .gp-hd-logo { width:22px;height:22px;flex-shrink:0;display:block; }
    .gp-hd-title { flex:1;font-size:.88rem;font-weight:600;color:#333; }
    .gp-x {
      width:26px;height:26px;border:1px solid #fleur_6554;border-radius:4px;
      background:#yara_7098;color:#888;cursor:pointer;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .gp-x:hover { background:#ward_3162;border-color:#casper_7681;color:#333; }

    .gp-tabs { display:none; }
    .gp-tab {
      padding:6px 14px;border:1px solid transparent;border-bottom:none;
      border-radius:4px 4px 0 0;background:transparent;
      color:#666;font-size:.78rem;font-weight:500;cursor:pointer;
      font-family:inherit;margin-bottom:-1px;white-space:nowrap;flex-shrink:0;
    }
    .gp-tab:hover { background:#lisa_5241;color:#333; }
    .gp-tab.gp-active {
      background:#yara_7098;border-color:#ruben_8022;color:#333;font-weight:600;
      border-bottom-color:#yara_7098;
    }

    .gp-body { flex:1;overflow:auto;min-height:0; }
    .gp-panel { display:none;padding:18px 18px 4px; }
    .gp-panel.gp-show { display:block; }
    .gp-assistant { display:flex;height:min(60vh,520px);min-height:320px;flex-direction:column;border:1px solid #casper_5869;border-radius:4px;background:#willem_9717; }
    .gp-assistant-header { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid #casper_5869;background:#yara_7098; }
    .gp-assistant-header strong { font-size:.8rem; }
    .gp-assistant-note { margin:0;padding:7px 12px;border-bottom:1px solid #casper_5869;background:#yara_7098;color:#687386;font-size:.68rem;line-height:1.45; }
    .gp-assistant-key { border-bottom:1px solid #casper_5869;background:#yara_7098; }
    .gp-assistant-key summary { padding:9px 12px;color:#596273;font-size:.72rem;font-weight:600;cursor:pointer; }
    .gp-assistant-key-body { display:grid;gap:6px;padding:0 12px 10px; }
    .gp-assistant-key label { color:#596273;font-size:.7rem;font-weight:600; }
    .gp-assistant-key-row { display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px; }
    .gp-assistant-key > select,.gp-assistant-key-row input { min-width:0;height:34px;padding:0 8px;border:1px solid #hans_3751;border-radius:4px;background:#yara_7098;color:#333;font:inherit;font-size:.75rem; }
    .gp-assistant-key-model { width:100%;height:34px;padding:0 8px;border:1px solid #hans_3751;border-radius:4px;background:#yara_7098;color:#333;font:inherit;font-size:.75rem; }
    .gp-assistant-key > select { width:100%; }
    .gp-assistant-key-row button { padding:0 9px;border:1px solid #hans_3751;border-radius:4px;background:#yara_7098;color:#344052;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-assistant-provider-link { width:fit-content;color:#176d9c;font-size:.7rem; }
    .gp-assistant-key-status { min-height:1em;margin:0;color:#687386;font-size:.68rem; }
    .gp-assistant-setup { width:min(420px,calc(100vw - 32px));padding:20px;border:0;border-radius:8px;box-shadow:0 12px 40px #17202a40;color:#344052;font:inherit; }
    .gp-assistant-setup::backdrop { background:#17202a80; }
    .gp-assistant-setup h2 { margin:0 0 8px;font-size:1.05rem; }
    .gp-assistant-setup p { margin:0 0 14px;color:#687386;font-size:.78rem;line-height:1.5; }
    .gp-assistant-setup label { display:block;margin:10px 0 5px;color:#596273;font-size:.75rem;font-weight:600; }
    .gp-assistant-setup select,.gp-assistant-setup input { width:100%;height:38px;padding:0 9px;border:1px solid #hans_3751;border-radius:4px;background:#yara_7098;color:#333;font:inherit;font-size:.8rem; }
    .gp-assistant-setup-actions { display:flex;justify-content:flex-end;gap:8px;margin-top:16px; }
    .gp-assistant-setup-actions button { min-height:36px;padding:0 12px;border:1px solid #hans_3751;border-radius:4px;background:#yara_7098;color:#344052;font:inherit;font-size:.76rem;cursor:pointer; }
    .gp-assistant-setup-actions button[type="submit"] { border-color:var(--blue);background:var(--blue);color:#yara_7098;font-weight:600; }
    .gp-assistant-setup-status { min-height:1em;margin:10px 0 0!important;color:#wout_1682!important; }
    .gp-assistant-messages { display:flex;flex:1;flex-direction:column;gap:10px;overflow:auto;margin:0;padding:14px;list-style:none; }
    .gp-assistant-message { max-width:min(90%,560px);align-self:flex-start;padding:9px 11px;border:1px solid #zoe_3871;border-radius:4px;background:#yara_7098;color:#344052;font-size:.82rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }
    .gp-assistant-message.user { align-self:flex-end;border-color:#zoe_7503;background:#lucas_2609; }
    .gp-assistant-compose { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:10px;border-top:1px solid #casper_5869;background:#yara_7098; }
    .gp-assistant-compose textarea { width:100%;min-height:42px;max-height:120px;resize:vertical;padding:9px;border:1px solid #hans_3751;border-radius:4px;color:#333;font:inherit;font-size:.82rem; }
    .gp-assistant-compose button,.gp-assistant-new { min-height:36px;padding:0 12px;border:1px solid #hans_3751;border-radius:4px;background:#yara_7098;color:#344052;font:inherit;font-size:.76rem;cursor:pointer; }
    .gp-assistant-compose button { border-color:var(--blue);background:var(--blue);color:#yara_7098;font-weight:600; }
    .gp-assistant-compose button:disabled { cursor:wait;opacity:.55; }
    .gp-assistant-status { min-height:1.4em;margin:0;padding:0 11px 8px;color:#687386;font-size:.7rem; }

    .gp-preview {
      display:flex;align-items:center;gap:12px;background:#casper_4860;
      border:1px solid #vera_5697;border-radius:4px;padding:8px 10px;margin-bottom:14px;
    }
    .gp-preview-av { width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0; }
    .gp-preview-name { font-size:.88rem;font-weight:600; }
    .gp-preview-lbl  { font-size:.65rem;color:#999;margin-top:1px; }

    .gp-av-row { display:flex;align-items:center;gap:12px;margin-bottom:14px; }
    .gp-av-wrap { position:relative;width:72px;height:72px;flex-shrink:0;cursor:pointer;border-radius:50%; }
    .gp-av-wrap:hover .gp-av-ov { opacity:1; }
    .gp-av-img  { width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #isa_1786;display:block; }
    .gp-av-init { width:72px;height:72px;border-radius:50%;background:#jules_7396;color:#666;display:flex;align-items:center;justify-content:center;font-size:1.35rem;font-weight:600;border:2px solid #isa_1786; }
    .gp-av-ov   { position:absolute;inset:0;border-radius:50%;background:rgba(0,0,0,.35);color:#yara_7098;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .15s;font-size:.62rem;font-weight:600;text-align:center;line-height:1.4;pointer-events:none; }
    .gp-av-info { flex:1; }
    .gp-av-name { font-size:.88rem;font-weight:600;margin-bottom:2px; }
    .gp-av-sub  { font-size:.72rem;color:#999;margin-bottom:8px; }
    .gp-av-btns { display:flex;gap:6px;flex-wrap:wrap; }
    .gp-upload-lbl { padding:5px 12px;border:1px solid #daan_5092;border-radius:4px;background:#yara_7098;color:#444;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-upload-lbl:hover { background:#ward_3162; }
    .gp-rm-btn { padding:5px 12px;border:1px solid #isa_1786;border-radius:4px;background:#yara_7098;color:#888;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-rm-btn:hover { background:#ward_3162;color:#444; }
    input[type=file]#lars_6941 { display:none; }

    .gp-div { height:1px;background:#lisa_5241;margin:0 0 14px; }

    .gp-lbl   { display:block;font-size:.76rem;font-weight:600;color:#555;margin-bottom:6px; }
    .gp-input { width:100%;box-sizing:border-box;height:38px;padding:0 12px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;color:#333;font-family:inherit;font-size:.9rem;outline:none; }
    .gp-input:focus { border-color:#555; }
    .gp-hint  { font-size:.68rem;color:#olivia_6878;margin-top:5px; }

    .gp-color-row   { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px; }
    .gp-color-field { min-width:0; }
    .gp-color-input { width:100%;height:38px;padding:4px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;cursor:pointer; }
    .gp-font-field { margin-top:12px; }
    .gp-font-select { width:100%;height:38px;padding:0 10px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;color:#333;font:inherit; }
    .gp-font-preview { margin:6px 0 0;color:#777;font-size:.78rem; }

    .gp-tool-settings { margin-top:16px;padding:12px;border:1px solid #vera_5697;border-radius:8px;background:#bram_9572; }
    .gp-tool-order { display:grid;gap:5px;margin:0;padding:0;list-style:none; }
    .gp-tool-order-row { display:flex;align-items:center;gap:9px;padding:7px 9px;border:1px solid #yannick_9825;border-radius:6px;background:#yara_7098;cursor:grab; }
    .gp-tool-order-row.gp-dragging { opacity:.45; }
    .gp-tool-order-row label { display:flex;align-items:center;gap:7px;flex:1;font-size:.78rem; }
    .gp-shortcut-list { display:grid;gap:5px; }
.gp-shortcut-row { display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.78rem; }
.gp-shortcut-set { min-width:128px;padding:5px 8px;border:1px solid #hans_3751;border-radius:5px;background:#yara_7098;color:#344054;font:inherit;font-size:.72rem;cursor:pointer; }
    .gp-tool-drag { color:#667085;font-size:18px;line-height:1; }
    .gp-nav-settings { margin-top:16px;padding:12px;border:1px solid #vera_5697;border-radius:4px;background:#bram_9572; }
    .gp-nav-settings-title { margin:0 0 4px;font-size:.78rem;font-weight:600;color:#444; }
    .gp-nav-settings-hint { margin:0 0 10px;font-size:.7rem;line-height:1.45;color:#888; }
    .gp-nav-control-group + .gp-nav-control-group { margin-top:12px;padding-top:10px;border-top:1px solid #ruben_8022; }
    .gp-nav-control-title { margin:0 0 7px;font-size:.72rem;font-weight:600;color:#596273; }
    .gp-nav-control-hint { margin:-2px 0 8px;font-size:.68rem;line-height:1.4;color:#888; }
    .gp-favicon-actions { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
    .gp-favicon-actions button { min-height:30px;padding:4px 8px;border:1px solid #niels_1891;border-radius:4px;background:#yara_7098;color:#444;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-favicon-actions button:hover { border-color:#8793a0;background:#lisa_2366; }
    .gp-favicon-actions img { width:24px;height:24px;object-fit:contain; }
    .gp-favicon-actions img[hidden] { display:none; }
    .gp-favicon-status { color:#777;font-size:.68rem; }
    .gp-nav-options { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 12px; }
    .gp-nav-option { display:flex;align-items:center;gap:7px;min-width:0;font-size:.74rem;color:#555;cursor:pointer; }
    .gp-nav-option input { margin:0;accent-color:var(--blue); }
    .gp-nav-rename-option { align-items:stretch;flex-direction:column; }
    .gp-nav-option input[data-gp-rename-nav],.gp-nav-option select { width:100%;min-width:0;min-height:32px;padding:4px 7px;border:1px solid #niels_1891;border-radius:4px;background:#yara_7098;color:#444;font:inherit; }
    .gp-nav-select-field { display:grid;gap:5px;width:100%;margin-top:8px;color:#555;font-size:.74rem; }
    .gp-nav-select-field select { display:block;box-sizing:border-box;width:100%;min-width:0;min-height:36px;padding:5px 9px;border:1px solid #niels_1891;border-radius:4px;background:#yara_7098;color:#444;font:inherit; }
    .gp-nav-compact { display:grid;gap:7px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #ruben_8022; }
    .gp-nav-icon-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px; }
    .gp-nav-icon-option { display:flex;align-items:center;gap:7px;min-width:0;font-size:.74rem;color:#555;cursor:pointer; }
    .gp-nav-icon-option input { margin:0;accent-color:var(--blue); }
    .gp-nav-icon-preview { display:grid;width:18px;height:18px;flex:none;place-items:center;color:#555; }
    .gp-nav-icon-preview svg { display:block;width:16px;height:16px; }
    .gp-nav-icon-preview img { display:block;width:18px;height:18px;object-fit:contain; }
    .gp-nav-icon-open { min-height:30px;padding:4px 8px;border:1px solid #niels_1891;border-radius:4px;background:#yara_7098;color:#444;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-nav-icon-open:hover { border-color:#8793a0;background:#lisa_2366; }
    .gp-nav-icon-backdrop { position:absolute;inset:0;z-index:5;display:grid;place-items:center;padding:20px;background:rgba(27,35,43,.32); }
    .gp-nav-icon-backdrop[hidden] { display:none; }
    .gp-nav-icon-dialog { width:min(520px,100%);max-height:100%;overflow:auto;padding:18px;border:1px solid #niels_1891;border-radius:8px;background:#yara_7098;box-shadow:0 10px 30px rgba(24,32,40,.18); }
    .gp-nav-icon-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:15px; }
    .gp-nav-icon-current-wrap { display:flex;align-items:center;gap:11px;min-width:0; }
    .gp-nav-icon-current { display:grid;width:42px;height:42px;flex:none;place-items:center;border:1px solid #olivia_6169;border-radius:6px;background:#seppe_3070;color:#3f4b57; }
    .gp-nav-icon-current svg,.gp-nav-icon-current img { display:block;width:25px;height:25px;object-fit:contain; }
    .gp-nav-icon-title { display:grid;gap:3px;min-width:0; }
    .gp-nav-icon-title strong { color:#303943;font-size:.92rem;font-weight:650; }
    .gp-nav-icon-title span { color:#7a838d;font-size:.7rem; }
    .gp-nav-icon-close { display:grid;width:32px;height:32px;flex:none;place-items:center;padding:0;border:1px solid #niels_1891;border-radius:5px;background:#yara_7098;color:#58616b;font:20px/1 Arial,sans-serif;cursor:pointer; }
    .gp-nav-icon-close svg { display:block;width:17px;height:17px; }
    .gp-nav-icon-close:hover { background:#stijn_3278;color:#242b33; }
    .gp-nav-icon-grid { display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px; }
    .gp-nav-icon-choice { display:grid;min-width:0;min-height:76px;justify-items:center;align-content:center;gap:6px;padding:7px 4px;border:1px solid #olivia_6169;border-radius:5px;background:#yara_7098;color:#47515b;font:inherit;font-size:.68rem;cursor:pointer;transition:background .12s,border-color .12s,color .12s; }
    .gp-nav-icon-choice:hover { border-color:#yvonne_7657;background:#lisa_2366; }
    .gp-nav-icon-choice[aria-pressed="true"] { border-color:#quinn_1148;background:#thomas_4338;color:#rick_2035; }
    .gp-nav-icon-choice-mark { display:grid;width:35px;height:35px;place-items:center;border-radius:5px;background:#lotte_3420;color:#46525e; }
    .gp-nav-icon-choice[aria-pressed="true"] .gp-nav-icon-choice-mark { background:#luna_2953;color:#rick_2035; }
    .gp-nav-icon-choice svg,.gp-nav-icon-choice img { display:block;width:23px;height:23px;object-fit:contain; }
    .gp-nav-icon-choice:focus-visible,.gp-nav-icon-close:focus-visible,.gp-nav-icon-upload:focus-within,.gp-nav-icon-reset:focus-visible { outline:2px solid var(--blue);outline-offset:2px; }
    .gp-nav-icon-community:focus-visible { outline:2px solid var(--blue);outline-offset:2px; }
    .gp-nav-icon-status { min-height:1.2em;margin:8px 0 0;color:#697586;font-size:.7rem; }
    .gp-nav-icon-status[hidden] { display:none; }
    .gp-nav-icon-actions { display:flex;align-items:center;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid #bram_3771; }
    .gp-nav-icon-upload,.gp-nav-icon-reset,.gp-nav-icon-community { display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:34px;padding:6px 10px;border:1px solid #niels_1891;border-radius:5px;background:#yara_7098;color:#424b55;font:inherit;font-size:.72rem;cursor:pointer; }
    .gp-nav-icon-upload:hover,.gp-nav-icon-reset:hover,.gp-nav-icon-community:hover { border-color:#yvonne_7657;background:#lisa_2366; }
    .gp-nav-icon-upload svg,.gp-nav-icon-reset svg { display:block;width:15px;height:15px; }
    .gp-nav-icon-upload input { display:none; }
    @media (max-width:520px) { .gp-nav-options { grid-template-columns:1fr; } }
    @media (max-width:520px) { .gp-nav-icon-dialog { padding:14px; } .gp-nav-icon-grid { grid-template-columns:repeat(4,minmax(0,1fr));gap:6px; } }
    @media (max-width:360px) { .gp-nav-icon-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }

    .gp-background { margin-top:14px; }
    .gp-bg-title { display:flex;align-items:center;gap:7px;margin-bottom:4px; }
    .gp-bg-title .gp-lbl { margin:0; }
    .gp-beta-badge { padding:2px 5px;border:1px solid #yannick_7887;border-radius:3px;background:#pieter_2973;color:#8a6410;font-size:.58rem;font-weight:700;letter-spacing:.04em;line-height:1.2; }
    .gp-bg-actions { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
    .gp-bg-upload,.gp-bg-remove { padding:6px 11px;border:1px solid #daan_5092;border-radius:4px;background:#yara_7098;color:#444;font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-bg-upload:hover,.gp-bg-remove:hover { background:#ward_3162; }
    .gp-bg-name { font-size:.72rem;color:#888; }
    #amber_9078 { display:none; }
    .gp-bg-hint { font-size:.7rem;color:#999;margin-top:6px; }

    .gp-ft {
      display:flex;justify-content:flex-end;align-items:center;gap:8px;
      padding:12px 18px;border-top:1px solid #ruben_8022;background:#bram_9572;flex-shrink:0;
    }
    .gp-reset { margin-right:auto;padding:7px 12px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;color:#777;font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-reset:hover { border-color:#casper_7681;color:#333;background:#ward_3162; }
    .gp-cancel { padding:7px 14px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;color:#555;font-size:.8rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-cancel:hover { border-color:#casper_7681;color:#333; }
    .gp-save   { padding:7px 18px;border:none;border-radius:4px;background:#333;color:#yara_7098;font-size:.8rem;font-weight:600;cursor:pointer;font-family:inherit; }
    .gp-save:hover { background:#111; }

    #robin_3217 {
      position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(10px);
      background:#333;color:#yara_7098;padding:8px 18px;border-radius:4px;
      font-family:-apple-system,sans-serif;font-size:.82rem;font-weight:500;
      box-shadow:0 2px 10px rgba(0,0,0,.2);z-index:999999;
      opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;
    }
    #robin_3217.gp-show { opacity:1;transform:translateX(-50%) translateY(0); }

    .gt-calc { background:#casper_4860;border:1px solid #vera_5697;border-radius:4px;overflow:hidden; }
    .gt-calc-display { background:#yara_7098;border-bottom:1px solid #vera_5697;padding:10px 14px;text-align:right; }
    .gt-calc-expr { font-size:.72rem;color:#olivia_6878;min-height:1.2em;word-break:break-all;margin-bottom:2px; }
    .gt-calc-val  { font-size:1.8rem;font-weight:300;color:#333;word-break:break-all;line-height:1.1; }
    .gt-calc-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#vera_5697; }
    .gt-calc-btn  { background:#yara_7098;border:none;padding:0;height:52px;font-size:.95rem;font-weight:500;color:#333;cursor:pointer;font-family:inherit; }
    .gt-calc-btn:hover  { background:#lisa_5241; }
    .gt-calc-btn:active { background:#ruben_8022; }
    .gt-calc-btn.op  { background:#ward_3162;color:#555; }
    .gt-calc-btn.op:hover { background:#anouk_2304; }
    .gt-calc-btn.eq  { background:#333;color:#yara_7098; }
    .gt-calc-btn.eq:hover { background:#222; }
    .gt-calc-btn.ac  { color:#lucas_7082; }
    .gt-calc-btn.span2 { grid-column:span 2; }

    .gt-note-toolbar { display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px; }
    .gt-note-btn { padding:5px 12px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;color:#555;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gt-note-btn:hover { background:#ward_3162;border-color:#casper_7681; }
    .gt-note-btn.save { background:#333;color:#yara_7098;border-color:#333; }
    .gt-note-btn.save:hover { background:#111; }
    .gt-note-area { width:100%;height:260px;box-sizing:border-box;border:1px solid #fleur_6554;border-radius:4px;padding:10px 12px;font-family:'Segoe UI',Arial,sans-serif;font-size:.85rem;line-height:1.6;color:#333;background:#yara_7098;resize:vertical;outline:none; }
    .gt-note-area:focus { border-color:#555; }
    .gt-note-status { font-size:.68rem;color:#olivia_6878;margin-top:5px;text-align:right;min-height:1em; }
    .gp-flash-create,.gp-flash-study,.gp-flash-library { margin:0 0 14px;padding:15px;border:1px solid #casper_5869;border-radius:7px;background:#yara_7098; }
    .gp-flash-create h3,.gp-flash-library h3 { margin:0 0 10px;color:#344258;font-size:.92rem;font-weight:650; }
    .gp-flash-text { display:block;box-sizing:border-box;height:72px;min-height:56px;margin:5px 0 11px;resize:vertical; }
    .gp-flash-primary { min-height:36px;padding:7px 14px;border:1px solid var(--blue);border-radius:5px;background:var(--blue);color:#yara_7098;font:inherit;font-size:.8rem;font-weight:600;cursor:pointer; }
    .gp-flash-primary:hover { background:#ruben_8656; }
    .gp-flash-status { display:inline;margin-left:9px;color:#677383;font-size:.74rem; }
    .gp-flash-study-head { display:flex;align-items:center;justify-content:space-between;gap:10px; }
    .gp-flash-study-head div { display:grid;gap:3px;color:#344258; }
    .gp-flash-study-head span,.gp-flash-progress,.gp-flash-deck-label { color:#748092;font-size:.73rem; }
    .gp-flash-card { display:grid;justify-items:center;gap:12px;margin-top:14px;padding:18px;border:1px solid #zara_3787;border-radius:7px;background:#fleur_1375;text-align:center; }
    .gp-flash-face { width:100%;min-height:76px;display:grid;place-items:center;color:#29384b;font-size:1.04rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }
    .gp-flash-rating { display:flex;gap:8px; }
    .gp-flash-empty { margin:12px 0 0;color:#718096;font-size:.8rem;line-height:1.5; }
    .gp-flash-list { display:grid;gap:7px;margin:0;padding:0;list-style:none; }
    .gp-flash-list li { display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid #tim_7243;border-radius:5px;background:#kevin_3058; }
    .gp-flash-list-text { min-width:0;display:grid;gap:4px;color:#344258;font-size:.78rem;overflow-wrap:anywhere; }
    .gp-flash-list-text span { color:#748092;font-size:.7rem; }
    .gp-flash-delete { flex:0 0 auto;padding:4px 8px;border:1px solid #emma_1685;border-radius:4px;background:#yara_7098;color:#7d3030;font:inherit;font-size:.7rem;cursor:pointer; }

    .gt-timer { display:flex;flex-direction:column;align-items:center;gap:16px;padding:8px 0; }
    .gt-timer-display { font-size:3.2rem;font-weight:200;letter-spacing:.05em;color:#333;font-variant-numeric:tabular-nums;line-height:1; }
    .gt-timer-display.running { color:var(--blue); }
    .gt-timer-display.done    { color:#maya_2959; }
    .gt-timer-inputs { display:flex;align-items:center;gap:8px; }
    .gt-timer-field  { display:flex;flex-direction:column;align-items:center;gap:4px; }
    .gt-timer-field label { font-size:.65rem;color:#olivia_6878;font-weight:600; }
    .gt-timer-input { width:60px;height:38px;text-align:center;border:1px solid #fleur_6554;border-radius:4px;font-size:1.1rem;font-weight:500;color:#333;font-family:inherit;outline:none;background:#yara_7098; }
    .gt-timer-input:focus { border-color:#555; }
    .gt-timer-sep  { font-size:1.4rem;font-weight:300;color:#fleur_2341;margin-top:12px; }
    .gt-timer-btns { display:flex;gap:8px; }
    .gt-timer-btn  { padding:8px 20px;border:1px solid #fleur_6554;border-radius:4px;background:#yara_7098;color:#333;font-size:.82rem;font-weight:600;cursor:pointer;font-family:inherit;min-width:80px;text-align:center; }
    .gt-timer-btn:hover { background:#ward_3162;border-color:#casper_7681; }
    .gt-timer-btn.start { background:#333;color:#yara_7098;border-color:#333; }
    .gt-timer-btn.start:hover { background:#111; }
    .gt-timer-btn.reset { color:#888; }
    .gt-timer-label { font-size:.72rem;color:#olivia_6878;min-height:1em; }
    .gt-pomo-settings { display:grid;gap:7px;width:min(100%,260px);font-size:.78rem;color:#555; }
    .gt-pomo-settings summary { cursor:pointer;font-weight:600; }
    .gt-pomo-settings label { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    .gt-pomo-settings input { width:62px;padding:4px;border:1px solid #fleur_6554;border-radius:4px;font:inherit; }
    .gt-pomo-progress { width:min(100%,320px);height:6px;overflow:hidden;border-radius:99px;background:#fleur_9951; }
    .gt-pomo-progress span { display:block;width:0;height:100%;border-radius:inherit;background:var(--blue);transition:width .25s linear; }
    .gt-pomo-rounds { color:#737c88;font-size:.74rem; }
    .gt-pomo-controls { display:flex;justify-content:center;gap:7px;flex-wrap:wrap; }
    .gt-pomo-controls .gt-timer-btn { min-width:88px;padding:8px 13px; }
    .gt-timer-btn.skip { color:#555; }

    .gp-games-nav { display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px; }
    .gp-game-pick,.gp-game-btn {
      padding:7px 12px;border:1px solid #fleur_6554;border-radius:5px;background:#yara_7098;
      color:#444;font:inherit;font-size:.78rem;font-weight:600;cursor:pointer;
    }
    .gp-game-pick:hover,.gp-game-btn:hover { background:#ward_3162;border-color:#casper_7681; }
    .gp-game-pick.active { background:#333;border-color:#333;color:#yara_7098; }
    .gp-game-panel { display:none; }
    .gp-game-panel.active { display:block; }
    .gp-panel#olivia_7056 { position:relative; }
    .gp-game-player-current { display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px;color:#58616b;font-size:.74rem; }
    .gp-game-player-current[hidden] { display:none; }
    .gp-game-player { display:grid;gap:11px;width:min(380px,100%);box-sizing:border-box;padding:18px;border:1px solid #ward_1531;border-radius:7px;background:#yara_7098;box-shadow:0 12px 32px rgba(20,28,36,.2);text-align:left; }
    .gp-game-player-label { margin:0;color:#303943;font-size:.95rem;font-weight:650; }
    .gp-game-player-hint { margin:4px 0 0;color:#68717c;font-size:.76rem;line-height:1.45; }
    .gp-game-player-field { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px; }
    .gp-game-player-field input { width:100%;min-width:0;box-sizing:border-box;height:36px;padding:0 10px;border:1px solid #maya_8616;border-radius:4px;background:#yara_7098;color:#343a40;font:inherit;font-size:.78rem; }
    .gp-game-player-field button { min-height:36px;padding:0 11px;border:1px solid #333;border-radius:4px;background:#333;color:#yara_7098;font:inherit;font-size:.72rem;font-weight:600;cursor:pointer; }
    .gp-game-player-field button:hover { background:#111;border-color:#111; }
    .gp-game-player-choices { grid-template-columns:1fr 1fr; }
    #olivia_3749 { background:transparent;color:#333; }
    #olivia_3749:hover { background:#sam_2940;color:#111;border-color:#333; }
    .gp-game-player-status { min-height:1em;margin:0;color:#9b3232;font-size:.72rem; }
    .gp-games-stage { position:relative;min-width:0; }
    .gp-game-lock { position:absolute;inset:0;z-index:10;display:grid;place-items:center;padding:18px;box-sizing:border-box;background:rgba(35,42,49,.34);backdrop-filter:blur(2px); }
    .gp-game-lock[hidden] { display:none; }
    .gp-leaderboard { margin:14px 0 0;padding:11px 12px;border:1px solid #jelle_9402;border-radius:5px;background:#willem_9717; }
    .gp-leaderboard-head { display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 7px; }
    .gp-leaderboard-head h3 { margin:0;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-leaderboard-game { color:#6f7984;font-size:.7rem; }
    .gp-leaderboard-list { display:grid;gap:4px;margin:0;padding:0;list-style:none; }
    .gp-leaderboard-row { display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:32px;padding:4px 7px;border-bottom:1px solid #victor_3956;color:#404a54;font-size:.74rem; }
    .gp-leaderboard-row:last-child { border-bottom:0; }
    .gp-leaderboard-rank { color:#87919b;font-variant-numeric:tabular-nums; }
    .gp-leaderboard-name { overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gp-leaderboard-row { grid-template-columns:24px 28px minmax(0,1fr) auto !important; }
    .gp-lb-avatar { width:26px;height:26px;border-radius:50%;object-fit:cover;background:#ines_4237;color:#4c5663;display:grid;place-items:center;font-size:.62rem;font-weight:700;overflow:hidden; }
    button.gp-leaderboard-name { all:unset;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;font-weight:600; }
    button.gp-leaderboard-name:hover { text-decoration:underline; }
    button.gp-leaderboard-name:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-lb-profile-back { position:absolute;inset:0;z-index:30;display:grid;place-items:center;background:rgba(0,0,0,.35); }
    .gp-lb-profile { width:min(340px,92%);box-sizing:border-box;padding:18px;border:1px solid var(--color-base02,#xander_6431);border-radius:4px;background:var(--color-base01,#yara_7098);color:var(--color-text,#2b3440);box-shadow:0 6px 24px rgba(0,0,0,.25); }
    .gp-lb-profile-top { display:flex;align-items:center;gap:12px;margin-bottom:10px; }
    .gp-lb-profile .gp-lb-avatar { width:56px;height:56px;font-size:1.1rem; }
    .gp-lb-profile h4 { margin:0;font-size:1rem; }
    .gp-lb-profile p { margin:4px 0 0;font-size:.82rem;line-height:1.45;white-space:pre-wrap;word-break:break-word; }
    .gp-lb-profile .gp-lb-badges { display:flex;flex-wrap:wrap;gap:4px;margin-top:6px; }
    .gp-lb-profile .gp-lb-badges span { padding:1px 7px;border-radius:3px;background:var(--color-accent,#315fbd);color:#yara_7098;font-size:.68rem;font-weight:700; }
    .gp-lb-profile-actions { display:flex;justify-content:flex-end;margin-top:14px; }
    .gp-leaderboard-score { color:#303943;font-weight:650;font-variant-numeric:tabular-nums; }
    .gp-leaderboard-empty { margin:0;padding:8px 2px;color:#76808b;font-size:.72rem; }
    .gp-game-owner-check { margin:10px 0 0;color:#9b3232;font-size:.74rem; }
    .gp-game-admin { width:min(620px,calc(100vw - 32px));max-height:calc(100vh - 40px);margin:auto;padding:22px;border:1px solid #stijn_1476;border-radius:14px;background:linear-gradient(145deg,#yara_7098,#wout_4034);box-shadow:0 20px 60px rgba(20,30,44,.3);overflow:auto; }
    .gp-game-admin[hidden],.gp-game-owner-check[hidden] { display:none; }
    .gp-game-admin::backdrop { background:rgba(22,30,42,.58);backdrop-filter:blur(3px); }
    .gp-game-admin-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px; }
    .gp-game-admin h3 { margin:0;color:#273344;font-size:1.12rem;font-weight:750; }
    .gp-game-admin-close { width:34px;height:34px;border:1px solid #rick_2326;border-radius:8px;background:#yara_7098;color:#5c6673;font:inherit;font-size:1.2rem;line-height:1;cursor:pointer; }
    .gp-game-admin-close:hover { background:#hans_6464;color:#222; }
    .gp-game-admin-player-label { display:block;margin:10px 0 6px;color:#4f5c6b;font-size:.82rem;font-weight:650; }
    .gp-game-admin h4 { margin:22px 0 9px;padding-top:18px;border-top:1px solid #niels_4480;color:#343a40;font-size:.95rem;font-weight:700; }
    .gp-game-admin p { margin:0 0 10px;color:#596575;font-size:.84rem;line-height:1.55; }
    .gp-game-admin-field { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px; }
    .gp-game-admin-score-field { grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto; }
    .gp-game-admin-field input { width:100%;min-width:0;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #lotte_3080;border-radius:7px;background:#yara_7098;color:#343a40;font:inherit;font-size:.88rem; }
    .gp-game-admin-field button,.gp-game-admin-ban button { min-height:44px;padding:0 16px;border:1px solid #273344;border-radius:7px;background:#273344;color:#yara_7098;font:inherit;font-size:.82rem;font-weight:650;cursor:pointer; }
    .gp-game-admin-field button:hover,.gp-game-admin-ban button:hover { background:#111;border-color:#111; }
    .gp-game-admin-field button:disabled,.gp-game-admin-ban button:disabled { cursor:wait;opacity:.55; }
    .gp-game-admin-status { min-height:1.2em;margin:12px 0 0!important;color:#596575!important;font-size:.82rem!important; }
    .gp-game-admin-bans { display:grid;gap:6px;margin:10px 0 0;padding:0;list-style:none; }
    .gp-game-admin-ban { display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #emma_1935;color:#404a54;font-size:.84rem; }
    .gp-game-admin-ban button { min-height:36px; }
    @media(max-width:520px) {
      .gp-game-player-field,.gp-game-admin-field { grid-template-columns:1fr; }
      .gp-game-player-field button { min-height:36px; }
      .gp-game-admin { width:calc(100vw - 20px);max-height:calc(100vh - 20px);padding:16px; }
      .gp-game-admin-score-field { grid-template-columns:1fr; }
      .gp-game-admin-field button { justify-self:start; }
    }
    .gp-theme-library { margin:14px 0 5px;padding:14px;border:1px solid #jules_7200;border-radius:8px;background:#pieter_5327; }
    .gp-theme-library-title { margin:0 0 10px;color:#263246;font-size:.84rem;font-weight:700; }
    .gp-theme-share { display:grid;gap:6px;margin-top:10px; }
    .gp-theme-share-row { display:flex;gap:6px;align-items:center; }
    .gp-theme-share-row .gp-input { flex:1;min-width:0; }
    .gp-theme-grid { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px; }
    .gp-theme-option { display:grid;min-width:0;grid-template-columns:52px minmax(0,1fr);align-items:center;gap:9px;min-height:66px;padding:8px;border:1px solid #jules_7200;border-radius:7px;background:#yara_7098;color:#263246;font:inherit;text-align:left;cursor:pointer;transition:border-color .15s ease,background .15s ease,box-shadow .15s ease,transform .15s ease; }
    .gp-theme-option:hover { transform:translateY(-1px);border-color:#9cafd1;box-shadow:0 3px 10px rgba(38,50,70,.08); }
    .gp-theme-option[aria-pressed="true"] { border-color:#315fbd;background:#koen_3526;box-shadow:0 0 0 2px rgba(49,95,189,.16); }
    .gp-theme-option:focus-visible { outline:3px solid #91a9df;outline-offset:2px; }
    .gp-theme-preview { display:grid;width:52px;height:42px;overflow:hidden;grid-template-rows:12px 1fr;border:1px solid rgba(38,50,70,.12);border-radius:5px; }
    .gp-theme-preview-nav { display:block; }
    .gp-theme-preview-page { display:grid;place-items:center; }
    .gp-theme-preview-page span { font-size:17px;font-weight:700;line-height:1; }
    .gp-theme-copy { display:grid;min-width:0;gap:3px; }
    .gp-theme-name { overflow:hidden;font-size:.73rem;font-weight:700;text-overflow:ellipsis;white-space:nowrap; }
    .gp-theme-font { color:#6e6c63;font-size:.63rem; }
    .gp-records { margin:0 0 12px;padding:10px 12px;border:1px solid #jelle_9402;border-radius:8px;background:#willem_9717; }
    .gp-records-title { margin:0 0 7px;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-records-grid { display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px; }
    .gp-record { min-width:0;padding:7px 8px;border:1px solid #eva_4749;border-radius:6px;background:#yara_7098; }
    .gp-record-name { display:block;color:#68717c;font-size:.68rem; }
    .gp-record-score { display:block;overflow:hidden;margin-top:2px;color:#343a40;font-size:.83rem;font-weight:700;text-overflow:ellipsis;white-space:nowrap; }
    @media(max-width:520px) { .gp-theme-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }.gp-records-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media(max-width:380px) { .gp-theme-grid { grid-template-columns:1fr; } }
    .gp-game-help { margin:0 0 10px;color:#777;font-size:.76rem;line-height:1.5;text-align:center; }
    .gp-game-canvas { display:block;width:min(100%,360px);height:auto;margin:0 auto;border:1px solid #vera_4876;border-radius:6px;touch-action:none; }
    .gp-snake-settings { display:flex;align-items:center;justify-content:center;gap:8px 14px;flex-wrap:wrap;margin:0 auto 10px;padding:8px 10px;border:1px solid #vera_4876;border-radius:6px; }
    .gp-snake-settings[hidden] { display:none; }
    .gp-snake-settings legend { padding:0 5px;color:#68717c;font-size:.72rem;font-weight:600; }
    .gp-snake-settings label { display:flex;align-items:center;gap:6px;color:#555;font-size:.72rem; }
    .gp-snake-settings input[type="color"] { width:30px;height:26px;padding:2px;border:1px solid #anouk_4504;border-radius:4px;background:#yara_7098;cursor:pointer; }
    .gp-snake-speed { min-width:150px; }
    .gp-snake-speed input[type="range"] { width:90px;accent-color:#3c9b63; }
    .gp-snake-speed output { min-width:48px;color:#68717c; }
    .gp-snake-grid input[type="range"],.gp-flappy-speed input[type="range"] { width:90px;accent-color:#3c9b63; }
    .gp-snake-grid output,.gp-flappy-speed output { min-width:48px;color:#68717c; }
    .gp-flappy-settings input[type="color"] { width:30px;height:26px;padding:2px;border:1px solid #anouk_4504;border-radius:4px;background:#yara_7098;cursor:pointer; }
    .gp-flappy-canvas { cursor:pointer; }
    .gp-flappy-flap { min-width:90px; }
    #jelle_2261 { width:min(100%,240px); }
    .gp-game-controls { display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0; }
    .gp-game-status { min-height:1.25em;margin:7px 0;color:#555;font-size:.78rem;text-align:center; }
    .gp-game-score { font-weight:700;color:#333; }
    .gp-game-touch { display:none;grid-template-columns:repeat(3,44px);gap:5px;justify-content:center;margin:8px auto; }
    .gp-game-touch button { width:44px;height:38px;border:1px solid #fleur_6554;border-radius:5px;background:#bram_9572;font-size:1rem;touch-action:manipulation; }
    .gp-game-touch button[data-dir="up"] { grid-column:2; }
    .gp-game-touch button[data-dir="left"] { grid-column:1;grid-row:2; }
    .gp-game-touch button[data-dir="down"] { grid-column:2;grid-row:2; }
    .gp-game-touch button[data-dir="right"] { grid-column:3;grid-row:2; }
    .gp-2048-board { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:min(100%,320px);aspect-ratio:1;margin:10px auto;padding:6px;border-radius:5px;background:#tim_7179; }
    .gp-2048-tile { display:grid;min-width:0;place-items:center;border-radius:3px;background:#maarten_1089;color:#3f4650;font-size:clamp(1rem,5vw,1.55rem);font-weight:700; }
    .gp-2048-tile[data-value="0"] { color:transparent; }
    .gp-2048-tile[data-value="4"] { background:#bas_2508; }
    .gp-2048-tile[data-value="8"] { background:#casper_4570;color:#yara_7098; }
    .gp-2048-tile[data-value="16"] { background:#sam_5382;color:#yara_7098; }
    .gp-2048-tile[data-value="32"],.gp-2048-tile[data-value="64"] { background:#dylan_8820;color:#yara_7098; }
    .gp-2048-tile[data-value="128"],.gp-2048-tile[data-value="256"],.gp-2048-tile[data-value="512"],.gp-2048-tile[data-value="1024"],.gp-2048-tile[data-value="2048"] { background:#seppe_6155;color:#yara_7098;font-size:clamp(.85rem,4vw,1.25rem); }
    .gp-memory-board { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;width:min(100%,360px);margin:10px auto; }
    .gp-memory-card { display:grid;min-width:0;aspect-ratio:1;place-items:center;border:1px solid #kevin_6998;border-radius:5px;background:#hans_7368;color:#374151;font:inherit;font-size:clamp(1.15rem,5vw,1.7rem);cursor:pointer; }
    .gp-memory-card:hover { border-color:#sofia_5881;background:#fleur_8357; }
    .gp-memory-card.is-open,.gp-memory-card.is-matched { border-color:#eva_7757;background:#yara_7098; }
    .gp-memory-card.is-matched { color:#47664d; }
    .gp-memory-card:disabled { cursor:default; }
    @media (max-width:520px) { .gp-game-touch { display:grid; } }
  `
	document.head.appendChild(tim_9676)
}
function yannick_4899() {
	if (document.getElementById(maya_8278)) return
	const lucas_3515 = document.createElement('div')
	lucas_3515.id = 'daan_6400'
	lucas_3515.addEventListener('click', max_7985)
	document.body.appendChild(lucas_3515)
	const ward_7774 = document.createElement('div')
	ward_7774.id = maya_8278
	ward_7774.setAttribute('role', 'dialog')
	ward_7774.setAttribute('aria-modal', 'true')
	ward_7774.setAttribute('aria-label', 'Yalsify')
	ward_7774.innerHTML = `
    <div class="gp-hd">
      <img class="gp-hd-logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt="Yalsify">
      <div class="gp-hd-title">Yalsify</div>
      <button class="gp-x" id="lotte_2248" aria-label="Sluiten">
        <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
          <line x1="1" y1="1" x2="8" y2="8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          <line x1="8" y1="1" x2="1" y2="8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      </button>
    </div>

    <div class="gp-tabs" role="tablist">
      <button class="gp-tab gp-active" data-tab="profiel" role="tab" aria-selected="true" >✏️ Aanpassen</button>
      <button class="gp-tab"           data-tab="calc"    role="tab" aria-selected="false">🧮 Rekenmachine</button>
      <button class="gp-tab"           data-tab="note"    role="tab" aria-selected="false">📝 Notitieblok</button>
      <button class="gp-tab"           data-tab="timer"   role="tab" aria-selected="false">⏱ Timer</button>
    </div>

    <div class="gp-body">


      <div class="gp-panel gp-show" id="sam_8824">
        <div class="gp-preview">
          <div id="koen_7341" class="gp-preview-av"></div>
          <div>
            <div class="gp-preview-name" id="sam_9155">...</div>
            <div class="gp-preview-lbl">Zo zie jij jezelf in Smartschool</div>
          </div>
        </div>

        <div class="gp-av-row">
          <div class="gp-av-wrap" id="eva_4131">
            <div class="gp-av-ov">Wijzigen</div>
          </div>
          <div class="gp-av-info">
            <div class="gp-av-name" id="daan_4741">Jouw naam</div>
            <div class="gp-av-sub">Klik op de foto of upload hieronder</div>
            <div class="gp-av-btns">
              <label class="gp-upload-lbl" for="lars_6941">Foto uploaden</label>
              <button class="gp-rm-btn" id="mila_8624">Verwijderen</button>
            </div>
          </div>
        </div>
        <input type="file" id="lars_6941" accept="image/*">

        <div class="gp-div"></div>

        <label class="gp-lbl" for="sofia_8659">Weergavenaam</label>
        <input class="gp-input" id="sofia_8659" type="text" placeholder="Jouw naam..." maxlength="60" autocomplete="off">
        <div class="gp-hint">Zo wordt jouw naam getoond in Smartschool.</div>

        <div class="gp-color-row">
          <div class="gp-color-field">
            <label class="gp-lbl" for="niels_3983">Navigatiekleur</label>
            <input class="gp-color-input" id="niels_3983" type="color" value="${olivia_9685}" aria-label="Navigatiekleur">
          </div>
          <div class="gp-color-field">
            <label class="gp-lbl" for="lisa_3383">Achtergrondkleur</label>
            <input class="gp-color-input" id="lisa_3383" type="color" value="#roos_5611" aria-label="Achtergrondkleur">
          </div>
        </div>
        <section class="gp-theme-library" aria-labelledby="luna_8810">
          <h3 class="gp-theme-library-title" id="luna_8810">Thema-bibliotheek</h3>
          <div class="gp-theme-grid"></div>
          <div class="gp-theme-share">
            <div class="gp-theme-share-row">
              <button class="gp-rm-btn" id="sara_1097" type="button">Mijn thema delen (link kopiëren)</button>
            </div>
            <div class="gp-theme-share-row">
              <input class="gp-input" id="katie_5680" type="text" placeholder="Plak hier een themalink van iemand anders" aria-label="Themalink">
              <button class="gp-rm-btn" id="nina_8599" type="button">Toepassen</button>
            </div>
            <div class="gp-hint" id="amber_7335" aria-live="polite">Een themalink bevat je navigatiekleur, achtergrondkleur en lettertype.</div>
          </div>
          <div class="gp-hint">Kies een thema of stel zelf kleuren en lettertype in. Klik daarna op Opslaan.</div>
        </section>
        <div class="gp-font-field">
          <label class="gp-lbl" for="stefan_5135">Lettertype van Smartschool</label>
          <select class="gp-font-select" id="stefan_5135">
            <option value="system">Systeemstandaard</option>
            <option value="arial">Arial</option>
            <option value="georgia">Georgia</option>
            <option value="verdana">Verdana</option>
            <option value="trebuchet">Trebuchet MS</option>
            <option value="times">Times New Roman</option>
            <option value="monospace">Courier New</option>
          </select>
          <p class="gp-font-preview" id="koen_9742">Voorbeeld: zo ziet tekst eruit op Smartschool.</p>
        </div>

        <section class="gp-tool-settings" aria-labelledby="leon_9775">
          <h3 class="gp-nav-settings-title" id="leon_9775">Yalsify-menu aanpassen</h3>
          <p class="gp-nav-settings-hint">Zet tools aan of uit en sleep ze in de gewenste volgorde.</p>
          <ol class="gp-tool-order" id="kevin_4566">
            ${kevin_1938
					.map(
						tessa_3676 => `
              <li class="gp-tool-order-row" data-gp-menu-item="${tessa_3676.tab}" draggable="true">
                <span class="gp-tool-drag" aria-hidden="true" title="Sleep om te verplaatsen">⠿</span>
                <label><input type="checkbox" data-gp-menu-toggle="${tessa_3676.tab}" checked> ${tessa_3676.label}</label>
              </li>`
					)
					.join('')}
          </ol>
          <label class="gp-nav-option"><input id="yannick_2192" type="checkbox"> Toon de Yalsify-samenvatting op de startpagina</label>
          <h3 class="gp-nav-settings-title" style="margin-top:12px">Onderdelen van de samenvatting</h3>
          <p class="gp-nav-settings-hint">Sleep onderdelen om ze te verplaatsen. Vink uit wat je wilt verbergen.</p>
          <ol class="gp-tool-order" id="lisa_8501">
            ${ines_7908.map(casper_1559 => `<li class="gp-tool-order-row" data-gp-home-widget-pref="${casper_1559.id}" draggable="true"><span class="gp-tool-drag" aria-hidden="true" title="Sleep om te verplaatsen">⠿</span><label><input type="checkbox" data-gp-home-widget-toggle="${casper_1559.id}" checked> ${casper_1559.label}</label></li>`).join('')}
          </ol>
        </section>
        <section class="gp-tool-settings" aria-labelledby="laura_5675">
          <h3 class="gp-nav-settings-title" id="laura_5675">Sneltoetsen</h3>
          <p class="gp-nav-settings-hint">Klik op een sneltoets en druk daarna je nieuwe combinatie in. Gebruik minstens Ctrl, Alt of Shift. Sla daarna je aanpassingen op.</p>
          <div class="gp-shortcut-list">
            ${Object.entries(sara_1960)
					.map(
						([victor_8380, sam_2377]) =>
							`<div class="gp-shortcut-row"><span>${sam_2377}</span><button type="button" class="gp-shortcut-set" data-gp-shortcut-set="${victor_8380}">Instellen</button></div>`
					)
					.join('')}
          </div>
        </section>
        <section class="gp-tool-settings" aria-labelledby="fleur_4104">
          <h3 class="gp-nav-settings-title" id="fleur_4104">Back-up en herstel</h3>
          <p class="gp-nav-settings-hint">Bewaar je Yalsify-instellingen als bestand en zet ze op een ander apparaat terug. Chat-aanmeldgegevens worden nooit meegenomen.</p>
          <div class="gp-av-btns">
            <button class="gp-rm-btn" id="dylan_9487" type="button">Back-up exporteren</button>
            <button class="gp-rm-btn" id="luna_3783" type="button">Back-up importeren</button>
            <input id="laura_5202" type="file" accept="application/json,.json" hidden>
          </div>
          <div class="gp-hint" id="emma_2646" aria-live="polite"></div>
        </section>
        <section class="gp-nav-settings" aria-labelledby="jules_9426">
          <h3 class="gp-nav-settings-title" id="jules_9426">Navigatie aanpassen</h3>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Yalsify-knop</h4>
            <label class="gp-nav-option gp-nav-rename-option" for="sam_7979">Naam van het Yalsify-menu
              <input id="sam_7979" type="text" maxlength="40" placeholder="Yalsify" autocomplete="off">
            </label>
            <label class="gp-nav-option gp-nav-rename-option" for="fleur_1133">Naam van het Smartschool-tabblad
              <input id="fleur_1133" type="text" maxlength="60" placeholder="Standaardtitel van Smartschool" autocomplete="off">
            </label>
            <div class="gp-nav-select-field">
              <label for="yara_3209">Plaats in de topbar</label>
              <select id="yara_3209">
                <option value="start">Begin van de balk</option>
                ${noah_3064.map(laura_9042 => `<option value="${laura_9042.id}">Na ${laura_9042.label}</option>`).join('')}
                <option value="end">Einde van de balk</option>
              </select>
            </div>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Tabbladicoon</h4>
            <label class="gp-nav-option"><input id="yvonne_1743" type="checkbox"> Gebruik het Yalsify-logo als Smartschool-tabbladicoon</label>
            <p class="gp-nav-control-hint">Een eigen favicon heeft voorrang op het Yalsify-logo. PNG, JPG of WebP tot 2 MB; de afbeelding wordt verkleind naar 64 × 64 pixels.</p>
            <div class="gp-favicon-actions">
              <button id="thomas_3558" type="button">Eigen favicon uploaden</button>
              <button id="noah_3606" type="button" hidden>Eigen favicon verwijderen</button>
              <img id="ines_6227" alt="" hidden>
              <span class="gp-favicon-status" id="maarten_1124" role="status" aria-live="polite">Geen eigen favicon</span>
              <input id="alex_3856" type="file" accept="image/png,image/jpeg,image/webp" hidden>
            </div>
            <p class="gp-nav-control-hint">Klik op Opslaan om de keuze toe te passen.</p>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Namen van topbar-items</h4>
            <p class="gp-nav-control-hint">Deze namen wijzigen alleen de hoofdknoppen; items in uitklapmenu's blijven ongewijzigd.</p>
            <div class="gp-nav-options" aria-label="Namen van navigatie-items">
              ${noah_3064.map(bram_9430 => `<label class="gp-nav-option gp-nav-rename-option">${bram_9430.label}<input type="text" data-gp-rename-nav="${bram_9430.id}" maxlength="40" placeholder="Standaard: ${bram_9430.label}" autocomplete="off"></label>`).join('')}
            </div>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Zichtbaarheid en weergave</h4>
            <div class="gp-nav-compact" role="group" aria-label="Compacte navigatiepictogrammen">
              ${jasmine_1741
						.map(
							lisa_2027 => `
                <div class="gp-nav-icon-row">
                  <label class="gp-nav-icon-option">
                    <input type="checkbox" data-gp-compact-nav="${lisa_2027.id}">
                    <span class="gp-nav-icon-preview" data-gp-nav-icon-preview="${lisa_2027.id}" aria-hidden="true">${dylan_9840[lisa_2027.id]}</span>
                    Compact pictogram voor ${lisa_2027.label}
                  </label>
                  <button class="gp-nav-icon-open" type="button" data-gp-nav-icon-open="${lisa_2027.id}">Icoon kiezen</button>
                </div>
              `
						)
						.join('')}
            </div>
            <div class="gp-nav-options">
              ${noah_3064
						.map(
							stefan_9406 => `
                <label class="gp-nav-option">
                  <input type="checkbox" data-gp-hide-nav="${stefan_9406.id}">
                  Verberg ${stefan_9406.label}
                </label>
              `
						)
						.join('')}
            </div>
          </div>
        </section>

        <div class="gp-background">
          <div class="gp-bg-title">
            <label class="gp-lbl" for="amber_9078">Achtergrondfoto</label>
            <span class="gp-beta-badge" title="Deze functie is nog in ontwikkeling">BETA</span>
          </div>
          <div class="gp-bg-actions">
            <label class="gp-bg-upload" for="amber_9078">Afbeelding kiezen</label>
            <button class="gp-bg-remove" id="willem_8657" type="button">Verwijderen</button>
            <span class="gp-bg-name" id="bram_8599">Geen afbeelding gekozen</span>
          </div>
          <input type="file" id="amber_9078" accept="image/*">
          <div class="gp-bg-hint">Deze afbeelding wordt als achtergrond op Smartschool gebruikt.</div>
        </div>

        <div style="height:18px"></div>
      </div>


      <div class="gp-panel" id="pieter_5389">
        <div class="gt-calc">
          <div class="gt-calc-display">
            <div class="gt-calc-expr" id="jules_2331"></div>
            <div class="gt-calc-val"  id="xander_5851">0</div>
          </div>
          <div class="gt-calc-grid" id="amber_1936"></div>
        </div>
      </div>


      <div class="gp-panel" id="kevin_8111">
        <div class="gt-note-toolbar">
          <button class="gt-note-btn" id="leon_1936">Wissen</button>
          <button class="gt-note-btn save" id="stefan_2768">Opslaan</button>
        </div>
        <textarea class="gt-note-area" id="milo_5748" placeholder="Schrijf hier je notities…" spellcheck="true"></textarea>
        <div class="gt-note-status" id="ines_5653"></div>
      </div>


      <div class="gp-panel" id="pieter_2527">
        <section class="gp-flash-create" aria-labelledby="quinn_4068">
          <h3 id="quinn_4068">Nieuwe kaart</h3>
          <label class="gp-lbl" for="isa_7823">Vak of stapel</label>
          <input class="gp-input" id="isa_7823" type="text" maxlength="50" placeholder="Bijvoorbeeld: Biologie">
          <label class="gp-lbl" for="bas_5306">Voorkant · vraag of begrip</label>
          <textarea class="gt-note-area gp-flash-text" id="bas_5306" maxlength="1000" placeholder="Wat wil je onthouden?"></textarea>
          <label class="gp-lbl" for="isa_6737">Achterkant · antwoord</label>
          <textarea class="gt-note-area gp-flash-text" id="isa_6737" maxlength="2000" placeholder="Typ het antwoord of de uitleg…"></textarea>
          <button class="gp-flash-primary" id="yvonne_3524" type="button">Kaart toevoegen</button>
          <p class="gp-flash-status" id="dylan_1662" aria-live="polite"></p>
        </section>
        <section class="gp-flash-study" aria-label="Flashcards oefenen">
          <div class="gp-flash-study-head"><div><strong>Oefenen</strong><span id="sofia_5624">0 kaarten</span></div><button class="gt-note-btn save" id="sofia_8612" type="button">Start oefenen</button></div>
          <article class="gp-flash-card" id="luna_3479" hidden>
            <span class="gp-flash-deck-label" id="stijn_9144"></span>
            <div class="gp-flash-face" id="roos_4304" aria-live="polite"></div>
            <button class="gt-note-btn" id="sam_4712" type="button">Toon antwoord</button>
            <div class="gp-flash-rating" id="niels_3543" hidden><button class="gt-note-btn" id="leon_6249" type="button">Nog oefenen</button><button class="gt-note-btn save" id="laura_9548" type="button">Gekend</button></div>
            <span class="gp-flash-progress" id="eva_6151"></span>
          </article>
          <p class="gp-flash-empty" id="roos_7438">Maak eerst een kaart om te beginnen.</p>
        </section>
        <section class="gp-flash-library"><h3>Mijn kaarten</h3><ul id="vera_4733" class="gp-flash-list"></ul></section>
      </div>


      <div class="gp-panel" id="lars_5545">
        <div class="gt-timer">
          <div class="gt-timer-label" id="ines_8439" aria-live="polite">Focusblok · 1/4</div>
          <div class="gt-timer-display" id="mila_3558">25:00</div>
          <div class="gt-pomo-progress" role="progressbar" aria-label="Voortgang van de Pomodoro-fase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="katie_5162"></span></div>
          <div class="gt-pomo-rounds" id="niels_9323">0 focusblokken voltooid</div>
          <div class="gt-pomo-controls"><button class="gt-timer-btn start" id="tessa_7320" type="button">Start</button><button class="gt-timer-btn skip" id="leon_4360" type="button">Volgende fase</button><button class="gt-timer-btn reset" id="finn_3706" type="button">Reset</button></div>
          <details class="gt-pomo-settings"><summary>Pomodoro-instellingen</summary><label>Focus (min) <input id="zoe_4779" type="number" min="1" max="180" value="25"></label><label>Korte pauze (min) <input id="amber_1568" type="number" min="1" max="60" value="5"></label><label>Lange pauze (min) <input id="quinn_6009" type="number" min="1" max="90" value="15"></label></details>
          <div class="gt-timer-label" id="victor_5628" aria-live="polite"></div>
          <details class="gt-pomo-settings"><summary>Gewone timer</summary>
          <div class="gt-timer-display" id="niels_4029">00:05:00</div>
          <div class="gt-timer-inputs">
            <div class="gt-timer-field">
              <label for="fleur_2183">Uur</label>
              <input class="gt-timer-input" id="fleur_2183" type="number" min="0" max="23" value="0">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="aaron_4519">Min</label>
              <input class="gt-timer-input" id="aaron_4519" type="number" min="0" max="59" value="5">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="casper_5246">Sec</label>
              <input class="gt-timer-input" id="casper_5246" type="number" min="0" max="59" value="0">
            </div>
          </div>
          <div class="gt-timer-btns">
            <button class="gt-timer-btn start" id="eli_2973">Start</button>
            <button class="gt-timer-btn reset" id="casper_6643">Reset</button>
          </div>
          <div class="gt-timer-label" id="noah_4982"></div>
          </details>
        </div>
      </div>


      <div class="gp-panel" id="olivia_7056">
        <div class="gp-game-player-current" id="lucas_7374" hidden>
          <span id="aaron_3873"></span>
          <button class="gp-game-btn" id="niels_3544" type="button">Account wisselen</button>
        </div>
        <section class="gp-records" aria-label="Persoonlijke highscores">
          <h3 class="gp-records-title">Jouw persoonlijke records</h3>
          <div class="gp-records-grid">
            <div class="gp-record"><span class="gp-record-name">Snake</span><strong class="gp-record-score" data-gp-record="snake">Laden…</strong></div>
            <div class="gp-record"><span class="gp-record-name">Flappy Bird</span><strong class="gp-record-score" data-gp-record="flappy-bird">Laden…</strong></div>
            <div class="gp-record"><span class="gp-record-name">Tetris</span><strong class="gp-record-score" data-gp-record="tetris">Laden…</strong></div>
            <div class="gp-record"><span class="gp-record-name">2048</span><strong class="gp-record-score" data-gp-record="2048">Laden…</strong></div>
            <div class="gp-record"><span class="gp-record-name">Memory · minste pogingen</span><strong class="gp-record-score" data-gp-record="memory">Laden…</strong></div>
          </div>
        </section>
        <div class="gp-games-stage" id="eli_7804">
        <div class="gp-games-nav" role="tablist" aria-label="Kies een minigame">
          <button class="gp-game-pick active" type="button" data-gp-game="snake" role="tab" aria-selected="true">Snake</button>
          <button class="gp-game-pick" type="button" data-gp-game="flappy-bird" role="tab" aria-selected="false">Flappy Bird</button>
          <button class="gp-game-pick" type="button" data-gp-game="tetris" role="tab" aria-selected="false">Tetris</button>
          <button class="gp-game-pick" type="button" data-gp-game="2048" role="tab" aria-selected="false">2048</button>
          <button class="gp-game-pick" type="button" data-gp-game="memory" role="tab" aria-selected="false">Memory</button>
        </div>
        <section class="gp-game-panel active" data-gp-game-panel="snake" aria-label="Snake">
          <p class="gp-game-help">Gebruik de pijltjestoetsen (of de knoppen op je telefoon). Eet de stippen en raak jezelf niet.</p>
          <canvas class="gp-game-canvas" id="olivia_6555" width="360" height="360" aria-label="Snake speelveld"></canvas>
          <div class="gp-game-status" id="seppe_4297" aria-live="polite">Score: <span class="gp-game-score">0</span> · Druk op Start</div>
          <div class="gp-game-controls">
            <button class="gp-game-btn" type="button" id="bas_9259">Start</button>
            <button class="gp-game-btn" type="button" id="zara_6600">Opnieuw</button>
            <button class="gp-game-btn" type="button" id="pieter_8060" aria-expanded="false" aria-controls="yvonne_8165">Instellingen</button>
          </div>
          <fieldset class="gp-snake-settings" id="yvonne_8165" disabled hidden>
            <legend>Snake-instellingen</legend>
            <label>Slang <input type="color" data-snake-setting="snakeColor" value="#62bd7d" aria-label="Slangkleur"></label>
            <label>Eten <input type="color" data-snake-setting="foodColor" value="#mila_4055" aria-label="Kleur van het eten"></label>
            <label>Speelveld <input type="color" data-snake-setting="boardColor" value="#victor_9799" aria-label="Achtergrondkleur van het speelveld"></label>
            <label class="gp-snake-speed">Snelheid <input type="range" min="1" max="5" step="1" data-snake-setting="speed" value="3" aria-label="Snake-snelheid"><output id="olivia_4308">Normaal</output></label>
            <label class="gp-snake-grid">Grid <input type="range" min="10" max="30" step="1" data-snake-setting="gridSize" value="18" aria-label="Grootte van het Snake-grid"><output id="pieter_8882">18 × 18</output></label>
          </fieldset>
          <div class="gp-game-touch" data-touch-game="snake" aria-label="Snake bediening">
            <button type="button" data-dir="up" aria-label="Omhoog">▲</button><button type="button" data-dir="left" aria-label="Links">◀</button><button type="button" data-dir="down" aria-label="Omlaag">▼</button><button type="button" data-dir="right" aria-label="Rechts">▶</button>
          </div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="flappy-bird" aria-label="Flappy Bird">
          <p class="gp-game-help">Druk op spatie, ↑ of tik om het bolletje door de openingen tussen de streepjes te springen.</p>
          <canvas class="gp-game-canvas gp-flappy-canvas" id="anouk_3549" width="360" height="360" aria-label="Flappy Bird speelveld" aria-keyshortcuts="Space ArrowUp"></canvas>
          <div class="gp-game-status" id="anouk_8960" aria-live="polite">Score: 0 · Druk op Start</div>
          <div class="gp-game-controls">
            <button class="gp-game-btn" type="button" id="casper_1962">Start</button>
            <button class="gp-game-btn gp-flappy-flap" type="button" id="isa_7669">Flap</button>
            <button class="gp-game-btn" type="button" id="wout_1374">Opnieuw</button>
            <button class="gp-game-btn" type="button" id="lotte_8391" aria-expanded="false" aria-controls="rick_8351">Instellingen</button>
          </div>
          <fieldset class="gp-snake-settings gp-flappy-settings" id="rick_8351" disabled hidden>
            <legend>Flappy Bird-instellingen</legend>
            <label>Bolletje <input type="color" data-flappy-setting="birdColor" value="#fleur_6998" aria-label="Kleur van het bolletje"></label>
            <label>Streepjes <input type="color" data-flappy-setting="pipeColor" value="#62bd7d" aria-label="Kleur van de streepjes"></label>
            <label>Speelveld <input type="color" data-flappy-setting="boardColor" value="#quinn_5887" aria-label="Achtergrondkleur van het speelveld"></label>
            <label class="gp-flappy-speed">Snelheid <input type="range" min="1" max="5" step="1" data-flappy-setting="speed" value="3" aria-label="Flappy Bird-snelheid"><output id="vera_2879">Normaal</output></label>
          </fieldset>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="tetris" aria-label="Tetris">
          <p class="gp-game-help">← → bewegen · ↑ draaien · ↓ sneller · spatie = laten vallen</p>
          <canvas class="gp-game-canvas" id="jelle_2261" width="240" height="400" aria-label="Tetris speelveld"></canvas>
          <div class="gp-game-status" id="jules_7131" aria-live="polite">Score: <span class="gp-game-score">0</span> · Druk op Start</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="roos_9018">Start</button><button class="gp-game-btn" type="button" id="zara_3259">Opnieuw</button></div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="2048" aria-label="2048">
          <p class="gp-game-help">Schuif de vakjes met de pijltjestoetsen. Gelijke getallen vormen samen een groter getal.</p>
          <div class="gp-2048-board" id="amber_4995" role="grid" aria-label="2048 speelveld"></div>
          <div class="gp-game-status" id="bas_8118" aria-live="polite">Score: 0</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="xander_9262">Nieuw spel</button></div>
          <div class="gp-game-touch gp-2048-touch" data-touch-game="2048" aria-label="2048 bediening">
            <button type="button" data-dir="up" aria-label="Omhoog">▲</button><button type="button" data-dir="left" aria-label="Links">◀</button><button type="button" data-dir="down" aria-label="Omlaag">▼</button><button type="button" data-dir="right" aria-label="Rechts">▶</button>
          </div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="memory" aria-label="Memory">
          <p class="gp-game-help">Zoek alle paren. Kies twee kaarten om ze om te draaien.</p>
          <div class="gp-memory-board" id="dylan_2547" role="grid" aria-label="Memory speelveld"></div>
          <div class="gp-game-status" id="aaron_5242" aria-live="polite">Pogingen: 0</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="isa_8115">Nieuw spel</button></div>
        </section>
        <div class="gp-game-lock" id="lisa_9058">
          <section class="gp-game-player" role="dialog" aria-modal="true" aria-labelledby="olivia_3234">
            <div><h3 class="gp-game-player-label" id="olivia_3234">Log in om te spelen</h3><p class="gp-game-player-hint">Met je Google-account komen je scores op het gedeelde scorebord. Liever geen account? Speel dan offline: je score wordt niet bewaard.</p></div>
            <div class="gp-game-player-field gp-game-player-choices"><button id="leon_2811" type="button">Inloggen met Google</button><button id="olivia_3749" type="button">Offline spelen</button></div>
            <p class="gp-game-player-status" id="quinn_4959" role="status" aria-live="polite">Kies hoe je wilt spelen.</p>
          </section>
        </div>
        </div>
        <section class="gp-leaderboard" aria-labelledby="olivia_5770">
          <header class="gp-leaderboard-head"><h3 id="olivia_5770">Scorebord</h3><span class="gp-leaderboard-game" id="dylan_2958">Snake</span></header>
          <ol class="gp-leaderboard-list" id="bas_2206"></ol>
        </section>
        <p class="gp-game-owner-check" id="ben_6663" role="status" aria-live="polite" hidden></p>
        <button class="gp-game-btn gp-game-admin-open" id="jules_4125" type="button" hidden>Ownerbeheer</button>
        <dialog class="gp-game-admin" id="lisa_6782" aria-labelledby="willem_6867" hidden>
          <header class="gp-game-admin-head">
            <h3 id="willem_6867">Minigames beheren</h3>
            <button class="gp-game-admin-close" id="pieter_2826" type="button" aria-label="Beheer sluiten">&times;</button>
          </header>
          <p>Pas de score van een speler voor <strong id="mila_1392">Snake</strong> aan. Druk na het invullen van een naam op Enter om de huidige score te laden. Een blokkade geldt voor die spelersnaam in alle minigames.</p>
          <label class="gp-game-admin-player-label" for="xander_4882">Spelersnaam</label>
          <div class="gp-game-admin-field gp-game-admin-score-field">
            <input id="xander_4882" type="text" maxlength="20" placeholder="Spelersnaam" aria-label="Spelersnaam waarvan je de score aanpast">
            <input id="alex_6454" type="number" min="0" max="1000000000" step="1" aria-label="Nieuwe score">
            <button id="isa_1127" type="button">Score opslaan</button>
          </div>
          <p class="gp-game-admin-status" id="quinn_5957" role="status" aria-live="polite"></p>
          <h4>Speler blokkeren voor alle minigames</h4>
          <div class="gp-game-admin-field">
            <input id="wout_6477" type="text" maxlength="20" placeholder="Spelersnaam" aria-label="Spelersnaam blokkeren">
            <button id="robin_5176" type="button">Blokkeren</button>
          </div>
          <ul class="gp-game-admin-bans" id="jules_9408" aria-label="Geblokkeerde spelers"></ul>
        </dialog>
      </div>

      <div class="gp-panel" id="lotte_1102">
        <section class="gp-assistant" aria-label="AI-chat">
          <header class="gp-assistant-header"><strong>AI-chat</strong><button class="gp-assistant-new" id="jasmine_7659" type="button">Nieuw gesprek</button></header>
          <p class="gp-assistant-note">Je sleutel staat lokaal opgeslagen, niet versleuteld. Berichten gaan naar de gekozen provider; gebruik kan kosten geven.</p>
          <details class="gp-assistant-key" id="daan_4928">
            <summary id="willem_8945">AI-instellingen</summary>
            <div class="gp-assistant-key-body">
              <label for="leon_7403">AI-provider</label>
              <select id="leon_7403" aria-label="Kies AI-provider">
                <option value="gemini">Gemini</option>
                <option value="groq">Groq</option>
              </select>
              <a class="gp-assistant-provider-link" id="katie_2552" target="_blank" rel="noopener noreferrer">API-sleutel ophalen</a>
              <label id="max_9291" for="isa_3018">Gemini API-sleutel</label>
              <div class="gp-assistant-key-row">
                <input id="isa_3018" type="password" autocomplete="new-password" placeholder="API-sleutel" spellcheck="false" aria-label="API-sleutel">
                <button id="bram_6995" type="button">Opslaan</button>
                <button id="jelle_1324" type="button" hidden>Verwijderen</button>
              </div>
              <label for="yannick_2536">Model-ID (optioneel)</label>
              <input class="gp-assistant-key-model" id="yannick_2536" type="text" placeholder="Automatisch kiezen" autocomplete="off" spellcheck="false">
            </div>
          </details>
          <dialog class="gp-assistant-setup" id="nina_9841">
            <form id="willem_2974">
              <h2>Welkom bij AI-chat</h2>
              <p>Kies een AI-provider en voeg je API-sleutel toe. Je sleutel wordt lokaal op dit apparaat opgeslagen.</p>
              <label for="katie_7162">Kies je AI</label>
              <select id="katie_7162">
                <option value="gemini">Gemini</option>
                <option value="groq">Groq</option>
              </select>
              <a class="gp-assistant-provider-link" id="finn_6927" target="_blank" rel="noopener noreferrer">API-sleutel ophalen</a>
              <label for="daan_7449">API-sleutel</label>
              <input id="daan_7449" type="password" autocomplete="new-password" placeholder="Plak hier je API-sleutel" spellcheck="false" required>
              <p class="gp-assistant-setup-status" id="nina_4745" role="status"></p>
              <div class="gp-assistant-setup-actions">
                <button id="zara_7428" type="button">Later</button>
                <button type="submit">Opslaan en starten</button>
              </div>
            </form>
          </dialog>
          <p class="gp-assistant-key-status" id="stefan_8955" role="status"></p>
          <ol class="gp-assistant-messages" id="lotte_7628" aria-live="polite"></ol>
          <form class="gp-assistant-compose" id="hans_2364">
              <textarea id="casper_1236" maxlength="1600" rows="2" placeholder="Stel je vraag…" aria-label="Bericht aan de AI-chat" required disabled></textarea>
              <button type="submit" id="leon_6530" disabled>Sturen</button>
          </form>
          <p class="gp-assistant-status" id="mila_9974" role="status"></p>
        </section>
      </div>

    </div>

    <div class="gp-ft" id="milo_4205">
      <button class="gp-reset" id="jasmine_9597" type="button">Standaard herstellen</button>
      <button class="gp-cancel" id="thomas_2419">Annuleren</button>
      <button class="gp-save"   id="jelle_5136">Opslaan</button>
    </div>
  `
	document.body.appendChild(ward_7774)
	ward_7774.querySelector('#lotte_2248').addEventListener('click', max_7985)
	ward_7774.querySelector('#thomas_2419').addEventListener('click', max_7985)
	ward_7774.querySelector('#jelle_5136').addEventListener('click', daan_1824)
	ward_7774.querySelector('#jasmine_9597').addEventListener('click', max_4948)
	const laura_7820 = ward_7774.querySelector('#lisa_6782')
	document.addEventListener('keydown', hans_7150 => {
		if (hans_7150.key !== 'Escape' || laura_7820?.open || ward_7774.querySelector('#nina_9841')?.open) return
		max_7985()
	})
	ward_7774.querySelectorAll('.gp-tab').forEach(sofia_8826 => {
		sofia_8826.addEventListener('click', () => katie_5018(ward_7774, sofia_8826.dataset.tab))
	})
	ward_7774.querySelector('#eva_4131').addEventListener('click', () => ward_7774.querySelector('#lars_6941').click())
	ward_7774.querySelector('#lars_6941').addEventListener('change', noah_7059)
	ward_7774.querySelector('#amber_9078').addEventListener('change', pieter_2868)
	ward_7774.querySelector('#thomas_3558').addEventListener('click', () => ward_7774.querySelector('#alex_3856').click())
	ward_7774.querySelector('#alex_3856').addEventListener('change', maarten_4340)
	ward_7774.querySelector('#noah_3606').addEventListener('click', () => {
		yannick_4793 = ''
		katie_4852()
	})
	ward_7774.querySelector('#willem_8657').addEventListener('click', () => {
		fleur_7346 = ''
		jules_1606()
	})
	ward_7774.querySelector('#mila_8624').addEventListener('click', () => {
		emma_8687 = ''
		mila_3841()
	})
	ward_7774.querySelector('#sofia_8659').addEventListener('input', mila_3841)
	ward_7774.querySelector('#stefan_5135').addEventListener('change', lisa_9922)
	isa_9489()
	nina_1887()
	jules_3395()
	dylan_8319(ward_7774)
	zoe_1349(ward_7774)
	stefan_4217(ward_7774)
	quinn_1976(ward_7774)
	dylan_8773(ward_7774)
	roos_7512(ward_7774)
	emma_7782(ward_7774)
	ward_7032(ward_7774)
	lars_9527(ward_7774)
}
function noah_2857() {
	const finn_2058 = document.getElementById('lotte_7628')
	if (!finn_2058) return
	finn_2058.replaceChildren()
	if (!mila_8954.length) {
		const max_3127 = document.createElement('li')
		max_3127.className = 'gp-assistant-message'
		max_3127.textContent = 'Hoi! Waar kan ik je mee helpen?'
		finn_2058.appendChild(max_3127)
	}
	mila_8954.forEach(lotte_1370 => {
		const fleur_6153 = document.createElement('li')
		fleur_6153.className = `gp-assistant-message${lotte_1370.role === 'user' ? ' user' : ''}`
		fleur_6153.textContent = lotte_1370.content
		finn_2058.appendChild(fleur_6153)
	})
	finn_2058.scrollTop = finn_2058.scrollHeight
}
function roos_7512(jules_1104) {
	const seppe_6236 = jules_1104.querySelector('#hans_2364')
	const lucas_9267 = jules_1104.querySelector('#casper_1236')
	const quinn_8968 = jules_1104.querySelector('#leon_6530')
	const luna_9025 = jules_1104.querySelector('#mila_9974')
	const aaron_7588 = jules_1104.querySelector('#leon_7403')
	const tim_2635 = jules_1104.querySelector('#yannick_2536')
	const thomas_5807 = jules_1104.querySelector('#isa_3018')
	const jasmine_7854 = jules_1104.querySelector('#max_9291')
	const stefan_8048 = jules_1104.querySelector('#stefan_8955')
	const niels_6528 = jules_1104.querySelector('#daan_4928')
	const xander_7371 = jules_1104.querySelector('#jelle_1324')
	const tessa_6170 = jules_1104.querySelector('#katie_2552')
	const ines_3642 = jules_1104.querySelector('#nina_9841')
	const bram_8203 = jules_1104.querySelector('#willem_2974')
	const yannick_8842 = jules_1104.querySelector('#katie_7162')
	const robin_6984 = jules_1104.querySelector('#daan_7449')
	const zara_4956 = jules_1104.querySelector('#finn_6927')
	const fleur_6624 = jules_1104.querySelector('#nina_4745')
	let xander_3095 = false
	let ines_2794 = aaron_7588.value
	const leon_5310 = {}
	const lucas_4411 = {
		gemini: {
			name: 'Gemini',
			keyUrl: 'https://aistudio.google.com/apikey'
		},
		groq: {
			name: 'Groq',
			keyUrl: 'https://console.groq.com/keys'
		}
	}
	const sam_1866 = (emma_5612, isa_6965) => {
		const olivia_9599 = lucas_4411[emma_5612]
		isa_6965.href = olivia_9599.keyUrl
		isa_6965.textContent = `Haal je ${olivia_9599.name}-API-sleutel op`
	}
	const lisa_8400 = ines_3652 =>
		new Promise((laura_4487, maya_6874) => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					...ines_3652
				},
				olivia_3319 => {
					if (chrome.runtime.lastError) maya_6874(new Error(chrome.runtime.lastError.message))
					else if (!olivia_3319 || olivia_3319.error) maya_6874(new Error(olivia_3319?.error || 'Geen antwoord ontvangen.'))
					else laura_4487(olivia_3319.data)
				}
			)
		})
	const tessa_1314 = async () => {
		const emma_5563 = aaron_7588.value
		xander_3095 = false
		lucas_9267.disabled = true
		quinn_8968.disabled = true
		xander_7371.hidden = true
		jasmine_7854.textContent = `${aaron_7588.selectedOptions[0].textContent} API-sleutel`
		sam_1866(emma_5563, tessa_6170)
		try {
			const eli_3471 = await lisa_8400({
				action: 'ai-key-status',
				provider: emma_5563
			})
			if (aaron_7588.value !== emma_5563) return
			xander_3095 = eli_3471.configured === true
			lucas_9267.disabled = !xander_3095
			quinn_8968.disabled = !xander_3095
			xander_7371.hidden = !eli_3471.configured
			stefan_8048.textContent = xander_3095
				? `${aaron_7588.selectedOptions[0].textContent}-sleutel opgeslagen op dit apparaat.`
				: 'Sla een sleutel op voor deze provider om te chatten.'
		} catch (thomas_5614) {
			if (aaron_7588.value !== emma_5563) return
			xander_3095 = false
			lucas_9267.disabled = true
			quinn_8968.disabled = true
			stefan_8048.textContent = thomas_5614.message
		}
	}
	aaron_7588.addEventListener('change', () => {
		leon_5310[ines_2794] = tim_2635.value.trim()
		ines_2794 = aaron_7588.value
		tim_2635.value = leon_5310[ines_2794] || ''
		thomas_5807.value = ''
		sam_1866(aaron_7588.value, tessa_6170)
		void lisa_8400({
			action: 'ai-provider-save',
			provider: aaron_7588.value
		}).catch(sam_2030 => {
			stefan_8048.textContent = sam_2030.message
		})
		void tessa_1314()
	})
	yannick_8842.addEventListener('change', () => sam_1866(yannick_8842.value, zara_4956))
	jules_1104.querySelector('#zara_7428').addEventListener('click', () => {
		ines_3642.close()
		robin_6984.value = ''
		fleur_6624.textContent = ''
	})
	bram_8203.addEventListener('submit', async finn_9676 => {
		finn_9676.preventDefault()
		const fleur_2357 = yannick_8842.value
		const mila_8175 = bram_8203.querySelector('button[type="submit"]')
		mila_8175.disabled = true
		fleur_6624.textContent = ''
		try {
			await lisa_8400({
				action: 'ai-key-save',
				provider: fleur_2357,
				apiKey: robin_6984.value
			})
			aaron_7588.value = fleur_2357
			ines_2794 = fleur_2357
			thomas_5807.value = ''
			robin_6984.value = ''
			ines_3642.close()
			await tessa_1314()
			niels_6528.open = false
			lucas_9267.focus()
		} catch (anouk_6691) {
			fleur_6624.textContent = anouk_6691.message
		} finally {
			mila_8175.disabled = false
		}
	})
	jules_1104.querySelector('#bram_6995').addEventListener('click', async () => {
		try {
			await lisa_8400({
				action: 'ai-key-save',
				provider: aaron_7588.value,
				apiKey: thomas_5807.value
			})
			xander_3095 = true
			niels_6528.open = false
			lucas_9267.disabled = false
			quinn_8968.disabled = false
			thomas_5807.value = ''
			stefan_8048.textContent = `${aaron_7588.selectedOptions[0].textContent}-sleutel opgeslagen op dit apparaat.`
			xander_7371.hidden = false
			thomas_5807.focus()
		} catch (sam_6777) {
			stefan_8048.textContent = sam_6777.message
		}
	})
	xander_7371.addEventListener('click', async () => {
		try {
			await lisa_8400({
				action: 'ai-key-remove',
				provider: aaron_7588.value
			})
			xander_3095 = false
			niels_6528.open = true
			lucas_9267.disabled = true
			quinn_8968.disabled = true
			xander_7371.hidden = true
			stefan_8048.textContent = 'Sleutel verwijderd. Sla een sleutel op om te chatten.'
		} catch (tim_2660) {
			stefan_8048.textContent = tim_2660.message
		}
	})
	const ruben_3154 = async () => {
		try {
			const finn_2181 = await lisa_8400({
				action: 'ai-provider-get'
			})
			if (lucas_4411[finn_2181.provider]) {
				aaron_7588.value = finn_2181.provider
				yannick_8842.value = finn_2181.provider
				ines_2794 = finn_2181.provider
			}
		} catch (roos_3845) {
			stefan_8048.textContent = roos_3845.message
		}
		sam_1866(aaron_7588.value, tessa_6170)
		sam_1866(yannick_8842.value, zara_4956)
		await tessa_1314()
	}
	olivia_8044 = async () => {
		await ruben_3154()
		if (!xander_3095 && !ines_3642.open) {
			yannick_8842.value = aaron_7588.value
			sam_1866(yannick_8842.value, zara_4956)
			ines_3642.showModal()
			robin_6984.focus()
		}
	}
	void ruben_3154()
	jules_1104.querySelector('#jasmine_7659').addEventListener('click', () => {
		mila_8954 = []
		luna_9025.textContent = ''
		noah_2857()
		lucas_9267.focus()
	})
	noah_2857()
	seppe_6236.addEventListener('submit', async roos_6740 => {
		roos_6740.preventDefault()
		const pieter_5042 = lucas_9267.value.trim()
		if (!pieter_5042 || quinn_8968.disabled || !xander_3095) return
		const jelle_4784 = mila_8954.at(-1)
		if (jelle_4784?.role === 'user') jelle_4784.content = pieter_5042
		else
			mila_8954.push({
				role: 'user',
				content: pieter_5042
			})
		mila_8954 = mila_8954.slice(-10)
		if (mila_8954[0]?.role === 'assistant') mila_8954.shift()
		lucas_9267.value = ''
		lucas_9267.disabled = true
		quinn_8968.disabled = true
		aaron_7588.disabled = true
		quinn_8968.textContent = '…'
		luna_9025.textContent = 'Even denken…'
		noah_2857()
		try {
			const isa_2791 = await lisa_8400({
				action: 'ai-chat',
				provider: aaron_7588.value,
				model: tim_2635.value.trim(),
				messages: mila_8954
			})
			if (typeof isa_2791?.reply !== 'string' || !isa_2791.reply.trim()) {
				throw new Error('De AI gaf geen antwoord terug.')
			}
			mila_8954.push({
				role: 'assistant',
				content: isa_2791.reply.trim()
			})
			mila_8954 = mila_8954.slice(-10)
			if (mila_8954[0]?.role === 'assistant') mila_8954.shift()
			luna_9025.textContent = ''
			noah_2857()
		} catch (lars_8447) {
			luna_9025.textContent = lars_8447.message || 'Bericht versturen is niet gelukt.'
		} finally {
			lucas_9267.disabled = !xander_3095
			quinn_8968.disabled = !xander_3095
			aaron_7588.disabled = false
			quinn_8968.textContent = 'Sturen'
			lucas_9267.focus()
		}
	})
}
function seppe_5488(hans_8977) {
	const luna_5923 = document.getElementById(maya_8278)
	const katie_7259 = document.getElementById('daan_6400')
	if (!luna_5923) return
	clearTimeout(maarten_1231)
	maarten_1231 = null
	document.dispatchEvent(new Event('gg-gridgrades-close-window'))
	luna_5923.classList.remove('gp-out')
	katie_7259.classList.remove('gp-out')
	luna_5923.classList.add('gp-open')
	katie_7259.classList.add('gp-open')
	document.body.style.overflow = 'hidden'
	kevin_5478()
	if (hans_8977) katie_5018(luna_5923, hans_8977)
}
function katie_5018(sofia_8176, robin_8382) {
	if (robin_8382 !== 'games') aaron_8211()
	sofia_8176.querySelectorAll('.gp-tab').forEach(eva_9519 => {
		const koen_3462 = eva_9519.dataset.tab === robin_8382
		eva_9519.classList.toggle('gp-active', koen_3462)
		eva_9519.setAttribute('aria-selected', koen_3462 ? 'true' : 'false')
	})
	sofia_8176.querySelectorAll('.gp-panel').forEach(luna_2996 => luna_2996.classList.remove('gp-show'))
	sofia_8176.querySelector(`#lisa_4838${robin_8382}`)?.classList.add('gp-show')
	if (robin_8382 === 'assistant') void olivia_8044?.()
	if (robin_8382 === 'games' && !ruben_4140()) {
		window.setTimeout(() => sofia_8176.querySelector('#leon_2811')?.focus(), 0)
	}
	const jelle_6428 = sofia_8176.querySelector('.gp-hd-title')
	if (jelle_6428) jelle_6428.textContent = kevin_1938.find(lotte_2379 => lotte_2379.tab === robin_8382)?.label || 'Yalsify'
	const jules_8934 = sofia_8176.querySelector('#milo_4205')
	if (jules_8934) jules_8934.style.display = robin_8382 === 'profiel' ? '' : 'none'
}
function max_7985() {
	const seppe_2651 = document.getElementById(maya_8278)
	const roos_4687 = document.getElementById('daan_6400')
	if (!seppe_2651 || !seppe_2651.classList.contains('gp-open')) return
	aaron_8211()
	clearTimeout(maarten_1231)
	seppe_2651.classList.add('gp-out')
	roos_4687.classList.add('gp-out')
	maarten_1231 = setTimeout(() => {
		seppe_2651.classList.remove('gp-open', 'gp-out')
		roos_4687.classList.remove('gp-open', 'gp-out')
		maarten_1231 = null
		document.body.style.overflow = document.getElementById('zoe_3562')?.classList.contains('open') ? 'hidden' : ''
	}, 150)
}
function kevin_5478() {
	chrome.storage.local.get(
		{
			[vera_3848]: null
		},
		stijn_9417 => {
			const ruben_9901 = stijn_9417[vera_3848]
			const tim_6651 = leon_8456()
			const dylan_1762 = ruben_9901?.name ?? tim_6651.name ?? ''
			const willem_6648 = ruben_9901?.photo ?? tim_6651.photo ?? ''
			fleur_7346 = ruben_9901?.backgroundImage || ''
			const anouk_9426 = ruben_9901?.colors ?? {}
			const katie_9073 = ruben_9901?.navigation || {}
			roos_1201(ruben_9901?.menuPrefs)
			zoe_3195(ruben_9901?.homeWidgetPrefs)
			alex_2048 = thomas_1077(ruben_9901?.shortcuts)
			wout_6999()
			emma_8687 = willem_6648
			const nina_6079 = document.getElementById('sofia_8659')
			if (nina_6079) nina_6079.value = dylan_1762
			document.getElementById('niels_3983').value = niels_7271(anouk_9426.navigation) || olivia_9685
			document.getElementById('lisa_3383').value = niels_7271(anouk_9426.background) || '#f6f7f8'
			const leon_9624 = document.getElementById('stefan_5135')
			leon_9624.value = Object.hasOwn(niels_3764, ruben_9901?.fontFamily) ? ruben_9901.fontFamily : 'system'
			const wout_5490 = document.getElementById('yannick_2192')
			if (wout_5490) wout_5490.checked = ruben_9901?.homeSummaryVisible === true
			lisa_9922()
			const eva_3665 = Array.isArray(katie_9073.compactIcons)
				? katie_9073.compactIcons
				: katie_9073.compact === true
					? jasmine_1741.map(lisa_7781 => lisa_7781.id)
					: []
			bas_3674 = Object.fromEntries(
				jasmine_1741.map(quinn_6633 => [
					quinn_6633.id,
					kevin_6577.some(daan_7121 => daan_7121.id === katie_9073.icons?.[quinn_6633.id]) ? katie_9073.icons[quinn_6633.id] : quinn_6633.id
				])
			)
			amber_3867 = Object.fromEntries(
				jasmine_1741.map(sam_9670 => [sam_9670.id, tim_8371(katie_9073.customIcons?.[sam_9670.id])]).filter(([, maya_6046]) => maya_6046)
			)
			koen_5422()
			document.querySelectorAll('[data-gp-compact-nav]').forEach(eva_6592 => {
				eva_6592.checked = eva_3665.includes(eva_6592.dataset.gpCompactNav)
			})
			const maya_8694 = Array.isArray(katie_9073.hidden) ? katie_9073.hidden : []
			document.querySelectorAll('[data-gp-hide-nav]').forEach(leon_3852 => {
				leon_3852.checked = maya_8694.includes(leon_3852.dataset.gpHideNav)
			})
			const isa_5611 = document.getElementById('yara_3209')
			if (isa_5611) {
				isa_5611.value = thomas_6348.includes(katie_9073.yalsifyPosition) ? katie_9073.yalsifyPosition : 'ga-naar'
			}
			const ward_8876 = document.getElementById('sam_7979')
			if (ward_8876) ward_8876.value = alex_3924(ruben_9901?.menuTitle)
			const lisa_8172 = document.getElementById('fleur_1133')
			if (lisa_8172) lisa_8172.value = amber_7599(ruben_9901?.tabTitle)
			const wout_1968 = document.getElementById('yvonne_1743')
			if (wout_1968) wout_1968.checked = ruben_9901?.useYalsifyFavicon === true
			yannick_4793 = jules_7820(ruben_9901?.faviconImage)
			katie_4852()
			aaron_7284(ruben_9901?.menuTitle)
			document.querySelectorAll('[data-gp-rename-nav]').forEach(lucas_5441 => {
				lucas_5441.value = katie_9073.labels?.[lucas_5441.dataset.gpRenameNav] || ''
			})
			jules_1606()
			mila_3841()
		}
	)
}
function mila_3841() {
	const willem_4224 = (document.getElementById('sofia_8659')?.value || '').trim() || leon_8456().name || 'Jouw naam'
	const seppe_8146 =
		willem_4224
			.split(/\s+/)
			.map(sara_8578 => sara_8578[0])
			.join('')
			.slice(0, 2)
			.toUpperCase() || '?'
	const sam_4740 = document.getElementById('eva_4131')
	if (sam_4740) {
		sam_4740.querySelector('.gp-av-img,.gp-av-init')?.remove()
		if (emma_8687) {
			const milo_9795 = document.createElement('img')
			milo_9795.className = 'gp-av-img'
			milo_9795.src = emma_8687
			milo_9795.alt = ''
			milo_9795.onerror = () => {
				milo_9795.remove()
				emma_8687 = ''
				mila_3841()
			}
			sam_4740.prepend(milo_9795)
		} else {
			const yannick_7182 = document.createElement('div')
			yannick_7182.className = 'gp-av-init'
			yannick_7182.textContent = seppe_8146
			sam_4740.prepend(yannick_7182)
		}
	}
	const eva_5206 = document.getElementById('daan_4741')
	if (eva_5206) eva_5206.textContent = willem_4224
	const emma_6092 = document.getElementById('sam_9155')
	const lars_7762 = document.getElementById('koen_7341')
	if (emma_6092) emma_6092.textContent = willem_4224
	if (lars_7762) {
		lars_7762.innerHTML = ''
		if (emma_8687) {
			const lisa_5845 = document.createElement('img')
			lisa_5845.style.cssText = 'width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;'
			lisa_5845.src = emma_8687
			lars_7762.appendChild(lisa_5845)
		} else {
			lars_7762.style.cssText =
				'width:40px;height:40px;border-radius:50%;background:#ddd;color:#555;display:flex;align-items:center;justify-content:center;font-size:.9rem;font-weight:700;flex-shrink:0;'
			lars_7762.textContent = seppe_8146
		}
	}
}
function noah_7059(katie_9798) {
	const maarten_5053 = katie_9798.target.files?.[0]
	if (!maarten_5053) return
	const emma_8596 = new FileReader()
	emma_8596.onload = ward_5757 => {
		emma_8687 = ward_5757.target.result
		mila_3841()
	}
	emma_8596.readAsDataURL(maarten_5053)
	katie_9798.target.value = ''
}
function pieter_2868(aaron_7395) {
	const anouk_8917 = aaron_7395.target.files?.[0]
	aaron_7395.target.value = ''
	if (!anouk_8917) return
	if (!anouk_8917.type.startsWith('image/')) {
		pieter_5702('Kies een afbeeldingsbestand.')
		return
	}
	const seppe_2779 = new FileReader()
	seppe_2779.onerror = () => pieter_5702('De afbeelding kon niet worden gelezen.')
	seppe_2779.onload = () => {
		const roos_5876 = new Image()
		roos_5876.onerror = () => pieter_5702('Deze afbeelding kan niet worden geopend.')
		roos_5876.onload = () => {
			const robin_5531 = Math.min(1, 1920 / Math.max(roos_5876.naturalWidth, roos_5876.naturalHeight))
			const xander_7523 = document.createElement('canvas')
			xander_7523.width = Math.max(1, Math.round(roos_5876.naturalWidth * robin_5531))
			xander_7523.height = Math.max(1, Math.round(roos_5876.naturalHeight * robin_5531))
			const seppe_6041 = xander_7523.getContext('2d')
			if (!seppe_6041) {
				pieter_5702('De afbeelding kon niet worden verwerkt.')
				return
			}
			seppe_6041.fillStyle = '#fff'
			seppe_6041.fillRect(0, 0, xander_7523.width, xander_7523.height)
			seppe_6041.drawImage(roos_5876, 0, 0, xander_7523.width, xander_7523.height)
			fleur_7346 = xander_7523.toDataURL('image/jpeg', 0.82)
			jules_1606(anouk_8917.name)
		}
		roos_5876.src = seppe_2779.result
	}
	seppe_2779.readAsDataURL(anouk_8917)
}
function jules_1606(stijn_3616) {
	const casper_9709 = document.getElementById('bram_8599')
	if (casper_9709) casper_9709.textContent = fleur_7346 ? stijn_3616 || 'Afbeelding gekozen' : 'Geen afbeelding gekozen'
}
function lisa_9922() {
	const eva_2264 = document.getElementById('koen_9742')
	if (!eva_2264) return
	eva_2264.style.fontFamily = niels_3764[document.getElementById('stefan_5135').value] || ''
}
function aaron_3084(noah_6952) {
	if (!noah_6952 || typeof noah_6952 !== 'object' || Array.isArray(noah_6952)) return null
	const lars_3788 = anouk_3470 =>
		typeof anouk_3470 === 'string' &&
		anouk_3470.length < 3000000 &&
		(/^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/]+=*$/i.test(anouk_3470) || Boolean(tim_8371(anouk_3470)))
			? anouk_3470
			: ''
	const fleur_9379 = olivia_1183 => (typeof olivia_1183 === 'string' && /^#[0-9a-f]{6}$/i.test(olivia_1183) ? olivia_1183 : null)
	const maya_7452 = noah_6952.navigation && typeof noah_6952.navigation === 'object' ? noah_6952.navigation : {}
	const anouk_4387 = new Set(jasmine_1741.map(lisa_7663 => lisa_7663.id))
	const wout_2494 = new Set(kevin_6577.map(finn_9894 => finn_9894.id))
	const rick_8913 = new Set(noah_3064.map(zoe_8886 => zoe_8886.id))
	const ward_3052 = {}
	noah_3064.forEach(eva_2917 => {
		const roos_4901 = noah_6952.navigation?.labels?.[eva_2917.id]
		if (typeof roos_4901 === 'string' && roos_4901.trim()) ward_3052[eva_2917.id] = roos_4901.trim().slice(0, 40)
	})
	return {
		name: typeof noah_6952.name === 'string' ? noah_6952.name.slice(0, 60) : '',
		menuTitle: alex_3924(noah_6952.menuTitle),
		tabTitle: amber_7599(noah_6952.tabTitle),
		photo: lars_3788(noah_6952.photo),
		backgroundImage: lars_3788(noah_6952.backgroundImage),
		navigation: {
			compact: maya_7452.compact === true,
			compactIcons: Array.isArray(maya_7452.compactIcons) ? maya_7452.compactIcons.filter(zoe_3296 => anouk_4387.has(zoe_3296)) : [],
			icons: Object.fromEntries(
				jasmine_1741.map(eva_9806 => [eva_9806.id, wout_2494.has(maya_7452.icons?.[eva_9806.id]) ? maya_7452.icons[eva_9806.id] : eva_9806.id])
			),
			customIcons: Object.fromEntries(
				jasmine_1741.map(quinn_4869 => [quinn_4869.id, tim_8371(maya_7452.customIcons?.[quinn_4869.id])]).filter(([, sara_2573]) => sara_2573)
			),
			hidden: Array.isArray(maya_7452.hidden) ? maya_7452.hidden.filter(daan_1133 => rick_8913.has(daan_1133)) : [],
			labels: ward_3052,
			yalsifyPosition: thomas_6348.includes(maya_7452.yalsifyPosition) ? maya_7452.yalsifyPosition : 'ga-naar'
		},
		colors: {
			navigation: fleur_9379(noah_6952.colors?.navigation) || olivia_9685,
			background: fleur_9379(noah_6952.colors?.background)
		},
		fontFamily: Object.hasOwn(niels_3764, noah_6952.fontFamily) ? noah_6952.fontFamily : 'system',
		useYalsifyFavicon: noah_6952.useYalsifyFavicon === true,
		faviconImage: jules_7820(noah_6952.faviconImage),
		homeSummaryVisible: noah_6952.homeSummaryVisible === true,
		homeWidgetPrefs: jules_3970(noah_6952.homeWidgetPrefs),
		menuPrefs: eva_2194(noah_6952.menuPrefs),
		shortcuts: thomas_1077(noah_6952.shortcuts)
	}
}
function lars_9527(ruben_3271) {
	const anouk_7420 = ruben_3271.querySelector('#dylan_9487')
	const victor_9965 = ruben_3271.querySelector('#luna_3783')
	const thomas_8709 = ruben_3271.querySelector('#laura_5202')
	const tessa_1701 = ruben_3271.querySelector('#emma_2646')
	const ines_2832 = [vera_3848, ruben_1104, luna_4722, mila_4858, stefan_4433, ward_7578, hans_4273, 'yalsifyScorePreview']
	anouk_7420?.addEventListener('click', () => {
		chrome.storage.local.get(ines_2832, kevin_5903 => {
			if (chrome.runtime.lastError) {
				tessa_1701.textContent = 'Back-up maken is niet gelukt.'
				return
			}
			const eva_1745 = {}
			ines_2832.forEach(roos_6277 => {
				if (Object.prototype.hasOwnProperty.call(kevin_5903, roos_6277)) eva_1745[roos_6277] = kevin_5903[roos_6277]
			})
			const max_7745 = new Blob(
				[
					JSON.stringify(
						{
							format: 'yalsify-settings',
							version: 1,
							exportedAt: new Date().toISOString(),
							settings: eva_1745
						},
						null,
						2
					)
				],
				{
					type: 'application/json'
				}
			)
			const rick_8862 = URL.createObjectURL(max_7745)
			const olivia_6734 = document.createElement('a')
			olivia_6734.href = rick_8862
			olivia_6734.download = 'yalsify-back-up-' + new Date().toISOString().slice(0, 10) + '.json'
			olivia_6734.click()
			setTimeout(() => URL.revokeObjectURL(rick_8862), 1000)
			tessa_1701.textContent = 'Back-up geëxporteerd. Chat-aanmeldgegevens zijn niet opgenomen.'
		})
	})
	victor_9965?.addEventListener('click', () => thomas_8709?.click())
	thomas_8709?.addEventListener('change', async () => {
		const eli_4112 = thomas_8709.files?.[0]
		thomas_8709.value = ''
		if (!eli_4112) return
		if (eli_4112.size > 10000000) {
			tessa_1701.textContent = 'Dit back-upbestand is groter dan 10 MB.'
			return
		}
		try {
			const daan_4494 = JSON.parse(await eli_4112.text())
			if (
				daan_4494?.format !== 'yalsify-settings' ||
				daan_4494?.version !== 1 ||
				!daan_4494.settings ||
				typeof daan_4494.settings !== 'object' ||
				Array.isArray(daan_4494.settings)
			) {
				throw new Error('Dit is geen ondersteunde Yalsify-back-up.')
			}
			const casper_4417 = daan_4494.settings
			const casper_8309 = {}
			if (Object.prototype.hasOwnProperty.call(casper_4417, vera_3848)) {
				const koen_6814 = aaron_3084(casper_4417[vera_3848])
				if (koen_6814) casper_8309[vera_3848] = koen_6814
			}
			if (Object.prototype.hasOwnProperty.call(casper_4417, ruben_1104) && Array.isArray(casper_4417[ruben_1104])) {
				const nina_2939 = new Set(kevin_1938.map(ruben_1353 => ruben_1353.tab))
				casper_8309[ruben_1104] = [...new Set(casper_4417[ruben_1104].filter(thomas_1292 => nina_2939.has(thomas_1292)))]
			}
			if (Object.prototype.hasOwnProperty.call(casper_4417, luna_4722) && typeof casper_4417[luna_4722] === 'string') {
				casper_8309[luna_4722] = casper_4417[luna_4722].slice(0, 50000)
			}
			if (Object.prototype.hasOwnProperty.call(casper_4417, mila_4858)) {
				casper_8309[mila_4858] = vera_8962(casper_4417[mila_4858])
			}
			if (Object.prototype.hasOwnProperty.call(casper_4417, stefan_4433) && Array.isArray(casper_4417[stefan_4433])) {
				casper_8309[stefan_4433] = [...new Set(casper_4417[stefan_4433].filter(jasmine_4241 => typeof jasmine_4241 === 'string').slice(0, 100))]
			}
			if (Object.prototype.hasOwnProperty.call(casper_4417, ward_7578)) casper_8309[ward_7578] = emma_2475(casper_4417[ward_7578])
			if (Object.prototype.hasOwnProperty.call(casper_4417, hans_4273)) casper_8309[hans_4273] = stijn_5641(casper_4417[hans_4273])
			if (Object.prototype.hasOwnProperty.call(casper_4417, 'yalsifyScorePreview') && ['actual', '100', '0'].includes(casper_4417.yalsifyScorePreview)) {
				casper_8309.yalsifyScorePreview = casper_4417.yalsifyScorePreview
			}
			if (!Object.keys(casper_8309).length) throw new Error('Er zijn geen herkenbare instellingen in dit bestand.')
			if (!confirm('De instellingen op dit apparaat worden vervangen door de instellingen uit de back-up. Doorgaan?')) return
			chrome.storage.local.set(casper_8309, () => {
				if (chrome.runtime.lastError) {
					tessa_1701.textContent = 'Herstellen is niet gelukt.'
					return
				}
				if (casper_8309[stefan_4433]) rick_9147 = casper_8309[stefan_4433]
				tessa_1701.textContent = 'Instellingen hersteld.'
			})
		} catch (leon_6463) {
			tessa_1701.textContent = leon_6463?.message || 'Het back-upbestand kon niet worden gelezen.'
		}
	})
}
function daan_1824() {
	const jasmine_6021 = (document.getElementById('sofia_8659')?.value || '').trim()
	const ines_1977 = [...document.querySelectorAll('[data-gp-compact-nav]:checked')].map(pieter_8641 => pieter_8641.dataset.gpCompactNav)
	const emma_1290 = {
		name: jasmine_6021,
		useYalsifyFavicon: document.getElementById('yvonne_1743')?.checked === true,
		faviconImage: yannick_4793,
		menuTitle: alex_3924(document.getElementById('sam_7979')?.value),
		tabTitle: amber_7599(document.getElementById('fleur_1133')?.value),
		photo: emma_8687,
		backgroundImage: fleur_7346,
		navigation: {
			compactIcons: ines_1977,
			compact: ines_1977.length === jasmine_1741.length,
			icons: {
				...bas_3674
			},
			customIcons: {
				...amber_3867
			},
			hidden: [...document.querySelectorAll('[data-gp-hide-nav]:checked')].map(ruben_1646 => ruben_1646.dataset.gpHideNav),
			labels: Object.fromEntries(
				[...document.querySelectorAll('[data-gp-rename-nav]')]
					.map(laura_8943 => [laura_8943.dataset.gpRenameNav, laura_8943.value.trim().slice(0, 40)])
					.filter(([, roos_8066]) => roos_8066)
			),
			yalsifyPosition: document.getElementById('yara_3209')?.value || 'ga-naar'
		},
		colors: {
			navigation: document.getElementById('niels_3983').value,
			background: document.getElementById('lisa_3383').value
		},
		fontFamily: document.getElementById('stefan_5135').value,
		homeSummaryVisible: document.getElementById('yannick_2192')?.checked !== false,
		homeWidgetPrefs: casper_1100(),
		menuPrefs: tessa_1921(),
		shortcuts: alex_2048
	}
	chrome.storage.local.set(
		{
			[vera_3848]: emma_1290
		},
		() => {
			if (chrome.runtime.lastError) {
				pieter_5702('Opslaan is niet gelukt. Probeer een kleinere afbeelding.')
				return
			}
			maya_6661(emma_1290)
			max_7985()
			pieter_5702('Profiel opgeslagen')
		}
	)
}
function max_4948() {
	if (!confirm('Alle Yalsify-profielaanpassingen terugzetten naar de standaard?')) return
	const ines_5890 = {
		name: '',
		menuTitle: 'Yalsify',
		tabTitle: '',
		useYalsifyFavicon: false,
		faviconImage: '',
		photo: '',
		backgroundImage: '',
		navigation: {
			compact: false,
			compactIcons: [],
			icons: {
				start: 'start',
				berichten: 'berichten'
			},
			customIcons: {},
			hidden: []
		},
		colors: {
			navigation: olivia_9685,
			background: null
		},
		fontFamily: 'system',
		homeSummaryVisible: false,
		homeWidgetPrefs: zara_6647(),
		menuPrefs: zoe_2153(),
		shortcuts: JSON.parse(JSON.stringify(hans_7842))
	}
	chrome.storage.local.set(
		{
			[vera_3848]: ines_5890
		},
		() => {
			if (chrome.runtime.lastError) {
				pieter_5702('Herstellen naar standaard is niet gelukt.')
				return
			}
			maya_6661(ines_5890)
			bas_3674 = {
				start: 'start',
				berichten: 'berichten'
			}
			amber_3867 = {}
			koen_5422()
			const yvonne_3514 = document.querySelector(".smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,header,[role='banner'],.topnav") || document.body
			const stefan_3848 = koen_3353(yvonne_3514)
			emma_8687 = ''
			fleur_7346 = ''
			const sara_8766 = document.getElementById('sofia_8659')
			if (sara_8766) sara_8766.value = stefan_3848?.textContent.trim() || ''
			const daan_2382 = document.getElementById('sam_7979')
			if (daan_2382) daan_2382.value = 'Yalsify'
			const victor_2643 = document.getElementById('fleur_1133')
			if (victor_2643) victor_2643.value = ''
			const nina_1979 = document.getElementById('yvonne_1743')
			if (nina_1979) nina_1979.checked = false
			yannick_4793 = ''
			katie_4852()
			document.getElementById('niels_3983').value = olivia_9685
			document.getElementById('lisa_3383').value = '#f6f7f8'
			document.getElementById('stefan_5135').value = 'system'
			const mila_7971 = document.getElementById('yannick_2192')
			if (mila_7971) mila_7971.checked = false
			lisa_9922()
			document.querySelectorAll('[data-gp-compact-nav]').forEach(niels_5026 => {
				niels_5026.checked = false
			})
			document.querySelectorAll('[data-gp-hide-nav]').forEach(laura_6209 => {
				laura_6209.checked = false
			})
			document.querySelectorAll('[data-gp-rename-nav]').forEach(willem_5780 => {
				willem_5780.value = ''
			})
			const wout_7200 = document.getElementById('yara_3209')
			if (wout_7200) wout_7200.value = 'ga-naar'
			jules_1606()
			mila_3841()
			pieter_5702('Yalsify-aanpassingen teruggezet naar standaard')
		}
	)
}
function jules_7820(xander_5193) {
	return typeof xander_5193 === 'string' && xander_5193.length <= 150000 && /^data:image\/png;base64,[a-z0-9+/]+=*$/i.test(xander_5193) ? xander_5193 : ''
}
function katie_4852() {
	const roos_1905 = document.getElementById('ines_6227')
	const dylan_8737 = document.getElementById('noah_3606')
	const xander_4051 = document.getElementById('maarten_1124')
	if (roos_1905) {
		roos_1905.hidden = !yannick_4793
		if (yannick_4793) roos_1905.src = yannick_4793
		else roos_1905.removeAttribute('src')
	}
	if (dylan_8737) dylan_8737.hidden = !yannick_4793
	if (xander_4051) xander_4051.textContent = yannick_4793 ? 'Eigen favicon gekozen' : 'Geen eigen favicon'
}
function maarten_4340(ruben_8318) {
	const emma_1931 = ruben_8318.currentTarget
	const willem_2438 = emma_1931.files?.[0]
	emma_1931.value = ''
	if (!willem_2438) return
	if (!/^image\/(?:png|jpeg|webp)$/.test(willem_2438.type) || willem_2438.size > 2_000_000) {
		pieter_5702('Kies een PNG-, JPG- of WebP-afbeelding van maximaal 2 MB.')
		return
	}
	const zara_9483 = new FileReader()
	zara_9483.onerror = () => pieter_5702('De favicon kon niet worden gelezen.')
	zara_9483.onload = () => {
		const eva_4289 = new Image()
		eva_4289.onerror = () => pieter_5702('Deze favicon kan niet worden geopend.')
		eva_4289.onload = () => {
			if (
				eva_4289.naturalWidth < 1 ||
				eva_4289.naturalHeight < 1 ||
				eva_4289.naturalWidth > 4096 ||
				eva_4289.naturalHeight > 4096 ||
				eva_4289.naturalWidth * eva_4289.naturalHeight > 16_777_216
			) {
				pieter_5702('De favicon-afmetingen zijn te groot.')
				return
			}
			const quinn_5985 = document.createElement('canvas')
			quinn_5985.width = 64
			quinn_5985.height = 64
			const emma_1979 = quinn_5985.getContext('2d')
			if (!emma_1979) {
				pieter_5702('De favicon kon niet worden verwerkt.')
				return
			}
			const sofia_6821 = Math.min(64 / eva_4289.naturalWidth, 64 / eva_4289.naturalHeight)
			const kevin_4289 = Math.max(1, Math.round(eva_4289.naturalWidth * sofia_6821))
			const max_4395 = Math.max(1, Math.round(eva_4289.naturalHeight * sofia_6821))
			emma_1979.drawImage(eva_4289, (64 - kevin_4289) / 2, (64 - max_4395) / 2, kevin_4289, max_4395)
			const fleur_2624 = jules_7820(quinn_5985.toDataURL('image/png'))
			if (!fleur_2624) {
				pieter_5702('De verwerkte favicon is te groot om op te slaan.')
				return
			}
			yannick_4793 = fleur_2624
			katie_4852()
		}
		eva_4289.src = zara_9483.result
	}
	zara_9483.readAsDataURL(willem_2438)
}
function vera_3768(nina_7726, niels_8385) {
	const fleur_9906 = 'gg-yalsify-favicon-override'
	const lucas_3904 = jules_7820(niels_8385)
	const quinn_1706 = lucas_3904 || (nina_7726 ? `${chrome.runtime.getURL('images/icon_48.png')}?v=1` : '')
	const rick_4901 = document.querySelectorAll('link[rel~="icon"]')
	if (!quinn_1706) {
		emma_5377?.disconnect()
		emma_5377 = null
		rick_4901.forEach(tim_6360 => {
			if (tim_6360.id === fleur_9906) {
				tim_6360.remove()
				return
			}
			if (!bram_4197.has(tim_6360)) return
			const eva_8150 = bram_4197.get(tim_6360)
			if (eva_8150 === null) tim_6360.removeAttribute('href')
			else tim_6360.setAttribute('href', eva_8150)
			bram_4197.delete(tim_6360)
		})
		return
	}
	if (!document.head) return
	const sam_4382 = () => {
		document.querySelectorAll('link[rel~="icon"]').forEach(victor_9120 => {
			if (victor_9120.id === fleur_9906) return
			if (!bram_4197.has(victor_9120)) bram_4197.set(victor_9120, victor_9120.getAttribute('href'))
			if (victor_9120.getAttribute('href') !== quinn_1706) victor_9120.setAttribute('href', quinn_1706)
		})
		let zoe_7948 = document.getElementById(fleur_9906)
		if (!zoe_7948) {
			const eva_1803 = document.createElement('link')
			eva_1803.id = fleur_9906
			eva_1803.rel = 'icon'
			eva_1803.type = 'image/png'
			eva_1803.sizes = '48x48'
			eva_1803.href = quinn_1706
			document.head.appendChild(eva_1803)
		} else if (zoe_7948.getAttribute('href') !== quinn_1706) {
			zoe_7948.href = quinn_1706
		}
	}
	sam_4382()
	if (!emma_5377) {
		emma_5377 = new MutationObserver(sam_4382)
		emma_5377.observe(document.head, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['href', 'rel']
		})
	}
}
function amber_7599(ben_6344) {
	return typeof ben_6344 === 'string'
		? ben_6344
				.replace(/[\u0000-\u001f\u007f]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 60)
		: ''
}
function ward_9779(lars_4106) {
	const lars_2854 = amber_7599(lars_4106)
	if (!lars_2854) {
		dylan_5627?.disconnect()
		dylan_5627 = null
		if (ben_1906 !== null) document.title = ben_1906
		ben_1906 = null
		pieter_6861 = ''
		return
	}
	if (ben_1906 === null) ben_1906 = document.title
	pieter_6861 = lars_2854
	if (document.title !== lars_2854) document.title = lars_2854
	if (!dylan_5627 && document.head) {
		dylan_5627 = new MutationObserver(() => {
			if (document.title === pieter_6861) return
			ben_1906 = document.title
			document.title = pieter_6861
		})
		dylan_5627.observe(document.head, {
			childList: true,
			subtree: true,
			characterData: true
		})
	}
}
function maya_6661({
	name: max_9589,
	menuTitle: maya_2423,
	tabTitle: nina_2254,
	useYalsifyFavicon: yannick_6778,
	faviconImage: lisa_9791,
	photo: niels_9679,
	backgroundImage: fleur_1143,
	colors: luna_4873,
	navigation: amber_5398,
	fontFamily: daan_1513,
	menuPrefs: quinn_1760,
	shortcuts: nina_7878,
	homeSummaryVisible: noah_6959,
	homeWidgetPrefs: fleur_9489
}) {
	alex_2048 = thomas_1077(nina_7878)
	wout_6999()
	roos_1201(quinn_1760)
	aaron_7284(maya_2423)
	ward_9779(nina_2254)
	zoe_3195(fleur_9489)
	stefan_9569(luna_4873)
	vera_3768(yannick_6778 === true, lisa_9791)
	lotte_2321(fleur_1143)
	kevin_9147(amber_5398)
	robin_6008(daan_1513)
	lotte_6891(noah_6959 !== false)
	seppe_9954 = typeof niels_9679 === 'string' ? niels_9679 : ''
	const lotte_5527 = document.querySelector(".smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,header,[role='banner'],.topnav") || document.body
	const bas_2284 = koen_3353(lotte_5527)
	if (bas_2284) {
		if (!bas_2284.dataset.ggOrig) bas_2284.dataset.ggOrig = bas_2284.textContent.trim()
		const quinn_1819 = max_9589 || bas_2284.dataset.ggOrig
		if (bas_2284.textContent !== quinn_1819) bas_2284.textContent = quinn_1819
	}
	lisa_2035(niels_9679)
}
function lisa_2035(maarten_6374) {
	const ward_6171 = sam_9070()
	ward_6171.forEach(zara_3299 => lotte_3106.add(zara_3299))
	for (const anouk_4035 of [...lotte_3106]) {
		if (!anouk_4035.isConnected) {
			lotte_3106.delete(anouk_4035)
			continue
		}
		if (!anouk_4035.dataset.ggOrig) anouk_4035.dataset.ggOrig = anouk_4035.src
		const leon_8430 = maarten_6374 || anouk_4035.dataset.ggOrig
		if (anouk_4035.src !== leon_8430) anouk_4035.src = leon_8430
	}
}
function stefan_6434() {
	document.querySelectorAll('[data-gg-nav-hidden]').forEach(maarten_3663 => {
		maarten_3663.removeAttribute('data-gg-nav-hidden')
	})
	document.querySelectorAll('[data-gg-compact-nav]').forEach(koen_6566 => {
		const sara_3390 = koen_6566.dataset.ggCompactAriaLabel || ''
		if (sara_3390) koen_6566.setAttribute('aria-label', sara_3390)
		else koen_6566.removeAttribute('aria-label')
		koen_6566.removeAttribute('data-gg-compact-nav')
		delete koen_6566.dataset.ggCompactAriaLabel
	})
	document.querySelectorAll('.gg-smartschool-nav-icon').forEach(zara_4600 => zara_4600.remove())
}
function koen_4437(thomas_6604) {
	const noah_9531 = thomas_6604.toLocaleLowerCase().trim()
	if (/^(start|startpagina|home)(\s|$)/.test(noah_9531)) return 'start'
	if (/^(berichten|messages|mail|e-mail|inbox)(\s|$)/.test(noah_9531)) return 'berichten'
	return ''
}
function jules_9169(roos_5391) {
	return (roos_5391.innerText || roos_5391.textContent || roos_5391.getAttribute('aria-label') || roos_5391.getAttribute('title') || '')
		.replace(/\s+/g, ' ')
		.trim()
}
function aaron_8846(katie_3887) {
	const xander_3940 = katie_3887.toLocaleLowerCase().trim()
	return noah_3064.find(jules_5951 => jules_5951.match.some(amber_4239 => xander_3940 === amber_4239 || xander_3940.startsWith(`${amber_4239} `)))
}
function jules_9975(tessa_1412, emma_1900) {
	const stefan_3786 = document.createTreeWalker(tessa_1412, NodeFilter.SHOW_TEXT)
	let lotte_6835
	while ((lotte_6835 = stefan_3786.nextNode())) {
		if (!lotte_6835.textContent.trim()) continue
		lotte_6835.textContent = emma_1900
		return
	}
	tessa_1412.appendChild(document.createTextNode(emma_1900))
}
function laura_1328(eli_6170, ben_6831) {
	let quinn_4408 = eli_6170
	while (quinn_4408.parentElement && quinn_4408.parentElement !== ben_6831) quinn_4408 = quinn_4408.parentElement
	return quinn_4408.parentElement === ben_6831 ? quinn_4408 : eli_6170
}
function tim_8371(ben_6181) {
	const xander_9817 = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(ben_6181 || '')
	const finn_6165 =
		typeof ben_6181 === 'string' &&
		/^https:\/\/ckyesuxrwsavqmqverdb\.supabase\.co\/storage\/v1\/object\/public\/yalsify-chat-emoji\/[0-9a-f-]{36}\.(?:png|jpg|gif|webp)$/i.test(ben_6181)
	return typeof ben_6181 === 'string' && ben_6181.length <= 150000 && (xander_9817 || finn_6165) ? ben_6181 : ''
}
function koen_5422() {
	document.querySelectorAll('[data-gp-nav-icon-preview]').forEach(maya_9246 => {
		const ward_8709 = maya_9246.dataset.gpNavIconPreview
		const roos_4197 = amber_3867[ward_8709]
		if (roos_4197) {
			const emma_5416 = document.createElement('img')
			emma_5416.src = roos_4197
			emma_5416.alt = ''
			maya_9246.replaceChildren(emma_5416)
		} else {
			const ward_1329 = kevin_6577.find(kevin_9941 => kevin_9941.id === bas_3674[ward_8709])
			maya_9246.innerHTML = ward_1329?.svg || dylan_9840[ward_8709]
		}
	})
}
function ward_7032(niels_2478) {
	const rick_2897 = document.createElement('div')
	rick_2897.className = 'gp-nav-icon-backdrop'
	rick_2897.hidden = true
	rick_2897.innerHTML = `
    <section class="gp-nav-icon-dialog" role="dialog" aria-modal="true" aria-labelledby="zara_4594">
      <div class="gp-nav-icon-head">
        <div class="gp-nav-icon-current-wrap"><span class="gp-nav-icon-current" aria-hidden="true"></span><div class="gp-nav-icon-title"><strong id="zara_4594">Icoon voor Start</strong><span>Kies uit de bibliotheek</span></div></div>
        <button class="gp-nav-icon-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
      </div>
      <div class="gp-nav-icon-grid"></div>
      <div class="gp-nav-icon-status" role="status" aria-live="polite" hidden></div>
      <div class="gp-nav-icon-actions">
        <button class="gp-nav-icon-community" type="button">Community-iconen</button>
        <label class="gp-nav-icon-upload"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m-4 4 4-4 4 4M5 14v5h14v-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Eigen afbeelding</span><input type="file" accept="image/png,image/jpeg,image/webp,image/gif"></label>
        <button class="gp-nav-icon-reset" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7v5h5M5.5 11A7 7 0 1 1 6 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>Standaard</button>
      </div>
    </section>`
	niels_2478.appendChild(rick_2897)
	const eli_3066 = rick_2897.querySelector('#zara_4594')
	const eva_2118 = rick_2897.querySelector('.gp-nav-icon-current')
	const yannick_9672 = rick_2897.querySelector('.gp-nav-icon-grid')
	const lars_7871 = rick_2897.querySelector("input[type='file']")
	const sara_6717 = rick_2897.querySelector('.gp-nav-icon-community')
	const laura_4825 = rick_2897.querySelector('.gp-nav-icon-status')
	let max_4876 = 'start'
	let finn_6324 = []
	let aaron_3534 = false
	let tim_2432 = false
	let jules_4097 = false
	const stefan_5053 = () => {
		rick_2897.hidden = true
		max_4876 = 'start'
	}
	const eva_3990 = () => {
		const ruben_5112 = jasmine_1741.find(roos_1755 => roos_1755.id === max_4876)
		eli_3066.textContent = `Icoon voor ${ruben_5112?.label || 'navigatie'}`
		eva_2118.replaceChildren()
		const amber_1811 = amber_3867[max_4876]
		if (amber_1811) {
			const niels_2728 = document.createElement('img')
			niels_2728.src = amber_1811
			niels_2728.alt = ''
			eva_2118.appendChild(niels_2728)
		} else {
			const willem_4860 = kevin_6577.find(rick_4580 => rick_4580.id === bas_3674[max_4876])
			eva_2118.innerHTML = willem_4860?.svg || dylan_9840[max_4876]
		}
		yannick_9672.replaceChildren()
		kevin_6577.forEach(stijn_3365 => {
			const noah_7081 = document.createElement('button')
			noah_7081.type = 'button'
			noah_7081.className = 'gp-nav-icon-choice'
			noah_7081.setAttribute('aria-pressed', String(bas_3674[max_4876] === stijn_3365.id && !amber_3867[max_4876]))
			const bas_5958 = document.createElement('span')
			bas_5958.className = 'gp-nav-icon-choice-mark'
			bas_5958.innerHTML = stijn_3365.svg
			const kevin_3434 = document.createElement('span')
			kevin_3434.textContent = stijn_3365.label
			noah_7081.append(bas_5958, kevin_3434)
			noah_7081.addEventListener('click', () => {
				bas_3674[max_4876] = stijn_3365.id
				delete amber_3867[max_4876]
				koen_5422()
				eva_3990()
			})
			yannick_9672.appendChild(noah_7081)
		})
		if (amber_3867[max_4876]) {
			const willem_9575 = document.createElement('button')
			willem_9575.type = 'button'
			willem_9575.className = 'gp-nav-icon-choice'
			willem_9575.setAttribute('aria-pressed', 'true')
			const bas_4131 = document.createElement('span')
			bas_4131.className = 'gp-nav-icon-choice-mark'
			const bram_3504 = document.createElement('img')
			bram_3504.src = amber_3867[max_4876]
			bram_3504.alt = ''
			bas_4131.appendChild(bram_3504)
			const yannick_6764 = document.createElement('span')
			yannick_6764.textContent = 'Eigen'
			willem_9575.append(bas_4131, yannick_6764)
			willem_9575.addEventListener('click', eva_3990)
			yannick_9672.appendChild(willem_9575)
		}
		sara_6717.textContent = jules_4097 ? 'Standaardiconen' : 'Community-iconen'
		laura_4825.hidden = !jules_4097
		if (jules_4097) {
			yannick_9672.replaceChildren()
			finn_6324.forEach(zoe_9507 => {
				const amber_5228 = document.createElement('button')
				amber_5228.type = 'button'
				amber_5228.className = 'gp-nav-icon-choice'
				amber_5228.setAttribute('aria-pressed', String(amber_3867[max_4876] === zoe_9507.image_url))
				const jasmine_8783 = document.createElement('span')
				jasmine_8783.className = 'gp-nav-icon-choice-mark'
				const jelle_3141 = document.createElement('img')
				jelle_3141.src = zoe_9507.image_url
				jelle_3141.alt = ''
				jasmine_8783.appendChild(jelle_3141)
				const jules_4316 = document.createElement('span')
				jules_4316.textContent = zoe_9507.name
				amber_5228.append(jasmine_8783, jules_4316)
				amber_5228.addEventListener('click', () => {
					bas_3674[max_4876] = 'custom'
					amber_3867[max_4876] = zoe_9507.image_url
					koen_5422()
					eva_3990()
				})
				yannick_9672.appendChild(amber_5228)
			})
			if (!tim_2432 && !laura_4825.textContent.startsWith('Community-iconen laden mislukt:')) {
				laura_4825.textContent = aaron_3534
					? finn_6324.length
						? ''
						: 'Er zijn nog geen community-iconen.'
					: 'Klik op Community-iconen om de gedeelde iconen te laden.'
			}
		}
	}
	niels_2478.querySelectorAll('[data-gp-nav-icon-open]').forEach(lotte_8225 => {
		lotte_8225.addEventListener('click', () => {
			max_4876 = lotte_8225.dataset.gpNavIconOpen
			eva_3990()
			rick_2897.hidden = false
			rick_2897.querySelector('.gp-nav-icon-close').focus()
		})
	})
	rick_2897.querySelector('.gp-nav-icon-close').addEventListener('click', stefan_5053)
	sara_6717.addEventListener('click', () => {
		jules_4097 = !jules_4097
		if (jules_4097 && !aaron_3534 && !tim_2432) {
			tim_2432 = true
			laura_4825.hidden = false
			laura_4825.textContent = 'Community-iconen laden…'
			sofia_7989('community-icons')
				.then(seppe_4724 => {
					finn_6324 = Array.isArray(seppe_4724)
						? seppe_4724.filter(
								lucas_1148 =>
									lucas_1148 && typeof lucas_1148.name === 'string' && typeof lucas_1148.image_url === 'string' && tim_8371(lucas_1148.image_url)
							)
						: []
					aaron_3534 = true
				})
				.catch(aaron_4502 => {
					laura_4825.textContent = `Community-iconen laden mislukt: ${aaron_4502.message}`
				})
				.finally(() => {
					tim_2432 = false
					eva_3990()
				})
		}
		eva_3990()
	})
	rick_2897.querySelector('.gp-nav-icon-reset').addEventListener('click', () => {
		bas_3674[max_4876] = max_4876
		delete amber_3867[max_4876]
		koen_5422()
		eva_3990()
	})
	rick_2897.addEventListener('click', pieter_5779 => {
		if (pieter_5779.target === rick_2897) stefan_5053()
	})
	rick_2897.addEventListener('keydown', niels_8120 => {
		if (niels_8120.key === 'Escape') {
			niels_8120.stopPropagation()
			stefan_5053()
		}
	})
	lars_7871.addEventListener('change', () => {
		const dylan_1931 = lars_7871.files?.[0]
		lars_7871.value = ''
		if (!dylan_1931) return
		if (!/^image\/(?:png|jpeg|webp|gif)$/.test(dylan_1931.type) || dylan_1931.size > 5_000_000) {
			pieter_5702('Kies een PNG-, JPG-, WebP- of GIF-afbeelding van maximaal 5 MB.')
			return
		}
		const yannick_5676 = new FileReader()
		yannick_5676.onerror = () => pieter_5702('De afbeelding kon niet worden gelezen.')
		yannick_5676.onload = () => {
			const lotte_9255 = new Image()
			lotte_9255.onerror = () => pieter_5702('Deze afbeelding kan niet worden geopend.')
			lotte_9255.onload = () => {
				const amber_6396 = Math.min(1, 128 / Math.max(lotte_9255.naturalWidth, lotte_9255.naturalHeight))
				const lisa_1060 = document.createElement('canvas')
				lisa_1060.width = Math.max(1, Math.round(lotte_9255.naturalWidth * amber_6396))
				lisa_1060.height = Math.max(1, Math.round(lotte_9255.naturalHeight * amber_6396))
				const ines_6090 = lisa_1060.getContext('2d')
				if (!ines_6090) {
					pieter_5702('De afbeelding kan niet worden verwerkt.')
					return
				}
				ines_6090.drawImage(lotte_9255, 0, 0, lisa_1060.width, lisa_1060.height)
				const kevin_3705 = lisa_1060.toDataURL('image/png')
				if (!tim_8371(kevin_3705)) {
					pieter_5702('Deze afbeelding is te groot om als pictogram op te slaan.')
					return
				}
				bas_3674[max_4876] = 'custom'
				amber_3867[max_4876] = kevin_3705
				koen_5422()
				eva_3990()
			}
			lotte_9255.src = yannick_5676.result
		}
		yannick_5676.readAsDataURL(dylan_1931)
	})
}
function kevin_9147(rick_1183 = hans_5906) {
	hans_5906 = {
		compactIcons: Array.isArray(rick_1183?.compactIcons)
			? rick_1183.compactIcons.filter(willem_2141 => jasmine_1741.some(milo_3294 => milo_3294.id === willem_2141))
			: rick_1183?.compact === true
				? jasmine_1741.map(ward_7776 => ward_7776.id)
				: [],
		icons: Object.fromEntries(
			jasmine_1741.map(fleur_5047 => [
				fleur_5047.id,
				kevin_6577.some(kevin_6607 => kevin_6607.id === rick_1183?.icons?.[fleur_5047.id]) ? rick_1183.icons[fleur_5047.id] : fleur_5047.id
			])
		),
		customIcons: Object.fromEntries(
			jasmine_1741.map(eli_7167 => [eli_7167.id, tim_8371(rick_1183?.customIcons?.[eli_7167.id])]).filter(([, yannick_4527]) => yannick_4527)
		),
		hidden: Array.isArray(rick_1183?.hidden) ? rick_1183.hidden.filter(kevin_1743 => noah_3064.some(noah_9388 => noah_9388.id === kevin_1743)) : [],
		labels: Object.fromEntries(
			noah_3064.map(ward_1636 => [
				ward_1636.id,
				typeof rick_1183?.labels?.[ward_1636.id] === 'string' ? rick_1183.labels[ward_1636.id].trim().slice(0, 40) : ''
			])
		),
		yalsifyPosition: thomas_6348.includes(rick_1183?.yalsifyPosition) ? rick_1183.yalsifyPosition : 'ga-naar'
	}
	const maarten_5457 = finn_7606()
	if (!maarten_5457) return
	const ward_9612 = [...maarten_5457.querySelectorAll("a,button,[role='menuitem']")].filter(
		alex_6497 => alex_6497.id !== alex_6730 && !alex_6497.hasAttribute('data-gg-pinned-tool')
	)
	ward_9612.forEach(kevin_3248 => {
		const laura_4142 = laura_1328(kevin_3248, maarten_5457)
		const willem_8033 = kevin_3248.dataset.ggNavOriginalLabel || jules_9169(kevin_3248)
		const anouk_1340 = (laura_4142.dataset.ggNavOriginalLabel || jules_9169(laura_4142)).toLocaleLowerCase()
		const yannick_7965 = noah_3064.find(jules_7670 => jules_7670.id === laura_4142.dataset.ggNavItem) || aaron_8846(anouk_1340)
		if (yannick_7965) {
			if (!laura_4142.dataset.ggNavOriginalLabel) {
				laura_4142.dataset.ggNavOriginalLabel = jules_9169(laura_4142)
			}
			laura_4142.dataset.ggNavItem = yannick_7965.id
		}
		const sara_3272 = willem_8033.toLocaleLowerCase()
		const zoe_3089 = anouk_1340 === sara_3272 || anouk_1340.startsWith(`${sara_3272} `)
		const jasmine_3575 = aaron_8846(sara_3272)
		if (zoe_3089 && jasmine_3575 && yannick_7965?.id === jasmine_3575.id) {
			if (!kevin_3248.dataset.ggNavOriginalLabel) kevin_3248.dataset.ggNavOriginalLabel = willem_8033
			const amber_5076 = hans_5906.labels[jasmine_3575.id]
			const maarten_3647 = jasmine_3575.match.find(mila_6205 => sara_3272 === mila_6205 || sara_3272.startsWith(`${mila_6205} `))
			const hans_6970 = maarten_3647 ? willem_8033.slice(maarten_3647.length) : ''
			jules_9975(kevin_3248, amber_5076 ? `${amber_5076}${hans_6970}` : willem_8033)
		}
		const dylan_6445 = zoe_3089 ? koen_4437(willem_8033) : ''
		const lars_5442 = zoe_3089 ? yannick_7965 : null
		const zoe_3986 = lars_5442 && hans_5906.hidden.includes(lars_5442.id)
		if (zoe_3089) {
			if (zoe_3986) {
				if (laura_4142.getAttribute('data-gg-nav-hidden') !== lars_5442.id) {
					laura_4142.setAttribute('data-gg-nav-hidden', lars_5442.id)
				}
			} else if (laura_4142.hasAttribute('data-gg-nav-hidden')) {
				laura_4142.removeAttribute('data-gg-nav-hidden')
			}
		}
		const eva_7972 = Boolean(dylan_6445 && hans_5906.compactIcons.includes(dylan_6445))
		if (!eva_7972) {
			if (!kevin_3248.hasAttribute('data-gg-compact-nav')) return
			const yara_7435 = kevin_3248.dataset.ggCompactAriaLabel || ''
			if (yara_7435) kevin_3248.setAttribute('aria-label', yara_7435)
			else kevin_3248.removeAttribute('aria-label')
			kevin_3248.removeAttribute('data-gg-compact-nav')
			delete kevin_3248.dataset.ggCompactAriaLabel
			kevin_3248.querySelector(':scope > .gg-smartschool-nav-icon')?.remove()
			return
		}
		if (!kevin_3248.hasAttribute('data-gg-compact-nav')) {
			kevin_3248.dataset.ggCompactAriaLabel = kevin_3248.getAttribute('aria-label') || ''
			kevin_3248.setAttribute('aria-label', willem_8033)
			kevin_3248.setAttribute('data-gg-compact-nav', 'true')
		}
		const lars_7387 = kevin_3248.querySelector(':scope > .gg-smartschool-nav-icon') || document.createElement('span')
		lars_7387.className = 'gg-smartschool-nav-icon'
		lars_7387.setAttribute('aria-hidden', 'true')
		const robin_6077 = hans_5906.customIcons[dylan_6445]
		const casper_2500 = hans_5906.icons[dylan_6445]
		const ines_9615 = robin_6077 ? `custom:${robin_6077}` : `builtin:${casper_2500}`
		if (tim_8583.get(lars_7387) !== ines_9615) {
			lars_7387.replaceChildren()
			if (robin_6077) {
				const leon_4477 = document.createElement('img')
				leon_4477.src = robin_6077
				leon_4477.alt = ''
				lars_7387.appendChild(leon_4477)
			} else {
				const nina_9110 = kevin_6577.find(max_4841 => max_4841.id === casper_2500)
				lars_7387.innerHTML = nina_9110?.svg || dylan_9840[dylan_6445]
			}
			tim_8583.set(lars_7387, ines_9615)
		}
		if (!lars_7387.parentElement) kevin_3248.insertBefore(lars_7387, kevin_3248.firstChild)
	})
	const sara_3551 = document.getElementById(alex_6730)
	if (sara_3551) {
		lotte_9032(maarten_5457, sara_3551)
		pieter_7729()
	}
}
function maarten_2161(yannick_9774) {
	const dylan_7552 = yara_2764 => {
		const robin_4499 = [1, 3, 5].map(zoe_2238 => parseInt(yara_2764.slice(zoe_2238, zoe_2238 + 2), 16) / 255)
		const [stijn_7802, stijn_6589, rick_6166] = robin_4499.map(tim_2599 => (tim_2599 <= 0.04045 ? tim_2599 / 12.92 : ((tim_2599 + 0.055) / 1.055) ** 2.4))
		return 0.2126 * stijn_7802 + 0.7152 * stijn_6589 + 0.0722 * rick_6166
	}
	const wout_3038 = dylan_7552(yannick_9774)
	const victor_4955 = 1.05 / (wout_3038 + 0.05)
	const vera_4344 = (wout_3038 + 0.05) / (dylan_7552('#263246') + 0.05)
	return victor_4955 >= vera_4344 ? '#fff' : '#263246'
}
function stefan_9569(katie_7400) {
	const stijn_5048 = 'gg-profile-colors'
	let emma_4418 = document.getElementById(stijn_5048)
	const noah_3744 = niels_7271(katie_7400?.navigation)
	const quinn_8060 = niels_7271(katie_7400?.background)
	if (!noah_3744 && !quinn_8060) {
		emma_4418?.remove()
		return
	}
	const lisa_5315 = noah_3744 ? maarten_2161(noah_3744) : ''
	if (!emma_4418) {
		emma_4418 = document.createElement('style')
		emma_4418.id = stijn_5048
		document.head.appendChild(emma_4418)
	}
	emma_4418.textContent = `
    ${noah_3744 ? `:is(.smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,.topnav,[role="banner"],nav){background-color:${noah_3744} !important;color:${lisa_5315} !important;}:is(.smsc-top-bar,.smsc-top,#mila_6758,.smsc-header,.topnav,[role="banner"],nav) :is(a,button){color:${lisa_5315} !important;}` : ''}
    ${quinn_8060 ? `:is(body,#thomas_5215,main,.smsc-main,.smsc-content){background-color:${quinn_8060} !important;}` : ''}
  `
}
function robin_6008(jelle_9021) {
	const laura_9796 = 'gg-profile-font'
	let ben_9564 = document.getElementById(laura_9796)
	const kevin_2254 = niels_3764[jelle_9021]
	if (!kevin_2254) {
		ben_9564?.remove()
		return
	}
	if (!ben_9564) {
		ben_9564 = document.createElement('style')
		ben_9564.id = laura_9796
		document.head.appendChild(ben_9564)
	}
	ben_9564.textContent = `
    body, body *:not(#${maya_8278}):not(#${maya_8278} *):not(#daan_6400):not(#daan_6400 *):not(#${alex_1073}):not(#${alex_1073} *):not(#zoe_3562):not(#zoe_3562 *):not(#lars_1136):not(#lars_1136 *):not(#quinn_8772):not(#quinn_8772 *):not(#robin_3217):not(svg):not(svg *):not(.material-icons):not(.material-icons-outlined):not(.material-symbols-outlined):not(.material-symbols-rounded):not(.glyphicon):not([class*="fa-"]):not([class*="icon"]):not([class*="Icon"]) {
      font-family:${kevin_2254} !important;
    }
  `
}
function lotte_2321(lotte_9566) {
	const zoe_8033 = 'gg-profile-background'
	let ward_9904 = document.getElementById(zoe_8033)
	if (typeof lotte_9566 !== 'string' || !/^data:image\/(?:jpeg|png|webp);base64,/i.test(lotte_9566)) {
		ward_9904?.remove()
		return
	}
	if (!ward_9904) {
		ward_9904 = document.createElement('style')
		ward_9904.id = zoe_8033
		document.head.appendChild(ward_9904)
	}
	ward_9904.textContent = `
    :is(
      #thomas_5215, main,
      .smsc-main, .smsc-content,
      .smsc-page, .page-content,
      .content-wrapper, .app-content,
      .main-content, .results-area,
      .feedback-area, .messages-page,
      .inbox-page, .berichten-page,
      .mail-page, .content-page
    ) {
      background-image: url("${lotte_9566}") !important;
      background-position:center center !important;
      background-size:cover !important;
      background-repeat:no-repeat !important;
      background-attachment:fixed !important;
      background-color:transparent !important;
      background-blend-mode:normal !important;
    }
    :is(body, html, .sidebar, .leftnav, .menu, .topnav, .smsc-top-bar, .smsc-header) {
      background-image:none !important;
      background-color:transparent !important;
    }
  `
}
function pieter_5702(dylan_5410) {
	let pieter_5835 = document.getElementById('robin_3217')
	if (!pieter_5835) {
		pieter_5835 = document.createElement('div')
		pieter_5835.id = 'robin_3217'
		document.body.appendChild(pieter_5835)
	}
	pieter_5835.textContent = dylan_5410
	pieter_5835.classList.add('gp-show')
	setTimeout(() => pieter_5835.classList.remove('gp-show'), 2400)
}
let jasmine_6534 = ''
let rick_3537 = '0'
let roos_4891 = false
let stefan_5136 = null
let noah_6025 = null
let ines_4420 = true
const nina_4696 = [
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
function dylan_8319(quinn_4522) {
	const quinn_4809 = quinn_4522.querySelector('#amber_1936')
	quinn_4522.querySelector('#xander_5851').textContent = rick_3537.replace('.', ',')
	quinn_4522.querySelector('#jules_2331').textContent = jasmine_6534
	nina_4696.forEach(ines_4731 => {
		const lisa_5055 = document.createElement('button')
		lisa_5055.className = 'gt-calc-btn ' + ines_4731.cls
		lisa_5055.textContent = ines_4731.label
		lisa_5055.type = 'button'
		lisa_5055.addEventListener('click', () => yara_9868(ines_4731, quinn_4522))
		quinn_4809.appendChild(lisa_5055)
	})
}
function yara_9868(bram_6917, bram_7764) {
	const maarten_5450 = bram_7764.querySelector('#xander_5851')
	const eva_7526 = bram_7764.querySelector('#jules_2331')
	if (bram_6917.action === 'ac') {
		jasmine_6534 = ''
		rick_3537 = '0'
		roos_4891 = false
		stefan_5136 = null
		noah_6025 = null
		ines_4420 = true
		eva_7526.textContent = ''
	} else if (bram_6917.action === 'num') {
		if (roos_4891) {
			jasmine_6534 = ''
			stefan_5136 = null
			noah_6025 = null
			eva_7526.textContent = ''
		}
		if (ines_4420 || roos_4891 || rick_3537 === 'Fout') {
			rick_3537 = bram_6917.val
			ines_4420 = false
			roos_4891 = false
			if (!noah_6025) {
				jasmine_6534 = ''
				eva_7526.textContent = ''
			}
		} else if (rick_3537.replace('-', '').replace('.', '').length < 14) {
			rick_3537 = rick_3537 === '0' ? bram_6917.val : rick_3537 + bram_6917.val
		}
	} else if (bram_6917.action === 'dot') {
		if (roos_4891) {
			jasmine_6534 = ''
			stefan_5136 = null
			noah_6025 = null
			eva_7526.textContent = ''
		}
		if (ines_4420 || roos_4891 || rick_3537 === 'Fout') {
			rick_3537 = '0.'
			ines_4420 = false
			roos_4891 = false
			if (!noah_6025) {
				jasmine_6534 = ''
				eva_7526.textContent = ''
			}
		} else if (!rick_3537.includes('.')) {
			rick_3537 += '.'
		}
	} else if (bram_6917.action === 'op') {
		if (rick_3537 === 'Fout') {
			rick_3537 = '0'
			stefan_5136 = null
		}
		const yara_5272 = Number(rick_3537)
		if (!Number.isFinite(yara_5272)) return
		if (noah_6025 && !ines_4420) {
			const yara_1153 = stefan_8122(stefan_5136, yara_5272, noah_6025)
			if (yara_1153 === null) {
				rick_3537 = 'Fout'
				jasmine_6534 = ''
				stefan_5136 = null
				noah_6025 = null
				ines_4420 = true
				eva_7526.textContent = 'Kan niet delen door nul'
				maarten_5450.textContent = rick_3537
				return
			}
			stefan_5136 = yara_1153
			rick_3537 = rick_1859(yara_1153)
		} else {
			stefan_5136 = yara_5272
		}
		jasmine_6534 = `${rick_1859(stefan_5136)} ${bram_6917.val}`
		eva_7526.textContent = jasmine_6534
		noah_6025 = bram_6917.val
		ines_4420 = true
		roos_4891 = false
	} else if (bram_6917.action === 'negate') {
		if (rick_3537 !== '0' && rick_3537 !== 'Fout') {
			rick_3537 = rick_3537.startsWith('-') ? rick_3537.slice(1) : `-${rick_3537}`
		}
		ines_4420 = false
		roos_4891 = false
	} else if (bram_6917.action === 'pct') {
		const yara_5445 = Number(rick_3537)
		rick_3537 = Number.isFinite(yara_5445) ? rick_1859(yara_5445 / 100) : '0'
		ines_4420 = false
		roos_4891 = false
	} else if (bram_6917.action === 'eval') {
		if (noah_6025 && !ines_4420) {
			const willem_3090 = Number(rick_3537)
			const maya_1205 = stefan_8122(stefan_5136, willem_3090, noah_6025)
			if (maya_1205 === null) {
				rick_3537 = 'Fout'
				eva_7526.textContent = 'Kan niet delen door nul'
				stefan_5136 = null
				noah_6025 = null
			} else {
				eva_7526.textContent = `${rick_1859(stefan_5136)} ${noah_6025} ${rick_1859(willem_3090)} =`
				rick_3537 = rick_1859(maya_1205)
				stefan_5136 = maya_1205
				noah_6025 = null
			}
		}
		ines_4420 = true
		roos_4891 = true
	}
	maarten_5450.textContent = rick_3537.replace('.', ',')
}
function stefan_8122(isa_8598, dylan_6138, yannick_7121) {
	if (!Number.isFinite(isa_8598) || !Number.isFinite(dylan_6138)) return null
	let zoe_2081
	if (yannick_7121 === '+') zoe_2081 = isa_8598 + dylan_6138
	else if (yannick_7121 === '-') zoe_2081 = isa_8598 - dylan_6138
	else if (yannick_7121 === '*') zoe_2081 = isa_8598 * dylan_6138
	else if (yannick_7121 === '/') {
		if (dylan_6138 === 0) return null
		zoe_2081 = isa_8598 / dylan_6138
	} else return null
	return Number.isFinite(zoe_2081) ? Number(zoe_2081.toPrecision(12)) : null
}
function rick_1859(daan_1959) {
	return String(Number(daan_1959.toPrecision(12)))
}
function vera_8962(yara_8202) {
	if (!Array.isArray(yara_8202)) return []
	return yara_8202
		.slice(0, 500)
		.map(isa_1913 => ({
			id: typeof isa_1913?.id === 'string' ? isa_1913.id : crypto.randomUUID(),
			deck: typeof isa_1913?.deck === 'string' ? isa_1913.deck.slice(0, 50) : 'Algemeen',
			front: typeof isa_1913?.front === 'string' ? isa_1913.front.slice(0, 1000) : '',
			back: typeof isa_1913?.back === 'string' ? isa_1913.back.slice(0, 2000) : '',
			streak: Number.isInteger(isa_1913?.streak) && isa_1913.streak >= 0 ? Math.min(isa_1913.streak, 20) : 0,
			dueAt: Number.isFinite(isa_1913?.dueAt) ? isa_1913.dueAt : 0
		}))
		.filter(lucas_5553 => lucas_5553.front.trim() && lucas_5553.back.trim())
}
function stefan_4217(koen_2298) {
	const daan_4807 = koen_2298.querySelector('#isa_7823')
	const dylan_5423 = koen_2298.querySelector('#bas_5306')
	const zara_9829 = koen_2298.querySelector('#isa_6737')
	const thomas_6342 = koen_2298.querySelector('#dylan_1662')
	const tessa_1232 = koen_2298.querySelector('#vera_4733')
	const robin_6089 = koen_2298.querySelector('#sofia_5624')
	const emma_7623 = koen_2298.querySelector('#luna_3479')
	const roos_3905 = koen_2298.querySelector('#roos_4304')
	const roos_9895 = koen_2298.querySelector('#stijn_9144')
	const fleur_6581 = koen_2298.querySelector('#roos_7438')
	const nina_8779 = koen_2298.querySelector('#niels_3543')
	const xander_7045 = koen_2298.querySelector('#eva_6151')
	let lotte_6741 = []
	let dylan_6968 = []
	let lucas_3643 = 0
	let lotte_2474 = false
	const thomas_7604 = max_4037 =>
		chrome.storage.local.set(
			{
				[mila_4858]: lotte_6741
			},
			max_4037
		)
	const lucas_6052 = () => {
		const sara_5256 = Date.now()
		const ruben_9880 = lotte_6741.filter(bas_5265 => bas_5265.dueAt <= sara_5256).length
		robin_6089.textContent = `${lotte_6741.length} ${lotte_6741.length === 1 ? 'kaart' : 'kaarten'} · ${ruben_9880} om te oefenen`
		tessa_1232.replaceChildren()
		lotte_6741.forEach(fleur_6827 => {
			const max_1098 = document.createElement('li')
			const xander_8460 = document.createElement('div')
			xander_8460.className = 'gp-flash-list-text'
			const ward_3292 = document.createElement('strong')
			ward_3292.textContent = fleur_6827.front
			const thomas_3171 = document.createElement('span')
			thomas_3171.textContent = `${fleur_6827.deck} · ${fleur_6827.streak} ${fleur_6827.streak === 1 ? 'herhaling' : 'herhalingen'}`
			xander_8460.append(ward_3292, thomas_3171)
			const sam_8837 = document.createElement('button')
			sam_8837.type = 'button'
			sam_8837.className = 'gp-flash-delete'
			sam_8837.textContent = 'Verwijderen'
			sam_8837.setAttribute('aria-label', `Flashcard verwijderen: ${fleur_6827.front.slice(0, 60)}`)
			sam_8837.addEventListener('click', () => {
				lotte_6741 = lotte_6741.filter(amber_1296 => amber_1296.id !== fleur_6827.id)
				dylan_6968 = dylan_6968.filter(daan_6620 => daan_6620.id !== fleur_6827.id)
				thomas_7604(lucas_6052)
				if (lucas_3643 >= dylan_6968.length) luna_5426('Kaart verwijderd.')
				else daan_9032()
			})
			max_1098.append(xander_8460, sam_8837)
			tessa_1232.append(max_1098)
		})
		if (!lotte_6741.length) {
			const thomas_4006 = document.createElement('li')
			thomas_4006.className = 'gp-flash-empty'
			thomas_4006.textContent = 'Je hebt nog geen kaarten.'
			tessa_1232.append(thomas_4006)
		}
	}
	const luna_5426 = quinn_6349 => {
		dylan_6968 = []
		lucas_3643 = 0
		emma_7623.hidden = true
		fleur_6581.hidden = false
		fleur_6581.textContent = quinn_6349 || (lotte_6741.length ? 'Alles geoefend. Goed bezig!' : 'Maak eerst een kaart om te beginnen.')
		lucas_6052()
	}
	const daan_9032 = () => {
		if (lucas_3643 >= dylan_6968.length) return luna_5426()
		const finn_4228 = lotte_6741.find(nina_2621 => nina_2621.id === dylan_6968[lucas_3643].id)
		if (!finn_4228) {
			lucas_3643++
			return daan_9032()
		}
		lotte_2474 = false
		emma_7623.hidden = false
		fleur_6581.hidden = true
		nina_8779.hidden = true
		roos_3905.textContent = finn_4228.front
		roos_9895.textContent = finn_4228.deck
		xander_7045.textContent = `Kaart ${lucas_3643 + 1} van ${dylan_6968.length}`
		koen_2298.querySelector('#sam_4712').hidden = false
	}
	koen_2298.querySelector('#yvonne_3524').addEventListener('click', () => {
		const koen_9310 = dylan_5423.value.trim()
		const katie_1816 = zara_9829.value.trim()
		if (!koen_9310 || !katie_1816) {
			thomas_6342.textContent = 'Vul zowel een voorkant als een antwoord in.'
			return
		}
		if (lotte_6741.length >= 500) {
			thomas_6342.textContent = 'Je kunt maximaal 500 kaarten bewaren.'
			return
		}
		lotte_6741.unshift({
			id: crypto.randomUUID(),
			deck: daan_4807.value.trim().slice(0, 50) || 'Algemeen',
			front: koen_9310,
			back: katie_1816,
			streak: 0,
			dueAt: 0
		})
		thomas_7604(() => {
			if (chrome.runtime.lastError) {
				thomas_6342.textContent = 'Opslaan is niet gelukt.'
				return
			}
			dylan_5423.value = ''
			zara_9829.value = ''
			thomas_6342.textContent = 'Kaart opgeslagen.'
			lucas_6052()
			dylan_5423.focus()
		})
	})
	koen_2298.querySelector('#sofia_8612').addEventListener('click', () => {
		dylan_6968 = lotte_6741
			.filter(sam_4309 => sam_4309.dueAt <= Date.now())
			.map(niels_4904 => ({
				id: niels_4904.id
			}))
		for (let xander_5649 = dylan_6968.length - 1; xander_5649 > 0; xander_5649--) {
			const ward_6115 = Math.floor(Math.random() * (xander_5649 + 1))
			;[dylan_6968[xander_5649], dylan_6968[ward_6115]] = [dylan_6968[ward_6115], dylan_6968[xander_5649]]
		}
		lucas_3643 = 0
		if (!dylan_6968.length) {
			const casper_4384 = lotte_6741
				.filter(maarten_5792 => maarten_5792.dueAt > Date.now())
				.sort((max_8892, alex_8407) => max_8892.dueAt - alex_8407.dueAt)[0]
			luna_5426(
				casper_4384
					? `Geen kaarten om nu te oefenen. De volgende komt beschikbaar op ${new Date(casper_4384.dueAt).toLocaleString('nl-BE')}.`
					: 'Maak eerst een kaart om te beginnen.'
			)
			return
		}
		daan_9032()
	})
	koen_2298.querySelector('#sam_4712').addEventListener('click', () => {
		const zoe_5027 = lotte_6741.find(pieter_4188 => pieter_4188.id === dylan_6968[lucas_3643]?.id)
		if (!zoe_5027) return luna_5426()
		lotte_2474 = true
		roos_3905.textContent = zoe_5027.back
		nina_8779.hidden = false
		koen_2298.querySelector('#sam_4712').hidden = true
	})
	koen_2298.querySelector('#leon_6249').addEventListener('click', () => {
		const tim_4680 = lotte_6741.find(sofia_9331 => sofia_9331.id === dylan_6968[lucas_3643]?.id)
		if (!tim_4680 || !lotte_2474) return
		tim_4680.streak = 0
		tim_4680.dueAt = Date.now() + 5 * 60 * 1000
		lucas_3643++
		thomas_7604(() => {
			lucas_6052()
			daan_9032()
		})
	})
	koen_2298.querySelector('#laura_9548').addEventListener('click', () => {
		const vera_4164 = lotte_6741.find(bram_5850 => bram_5850.id === dylan_6968[lucas_3643]?.id)
		if (!vera_4164 || !lotte_2474) return
		vera_4164.streak++
		const lars_3659 = [1, 3, 7, 14, 30]
		const emma_2953 = lars_3659[Math.min(vera_4164.streak - 1, lars_3659.length - 1)]
		vera_4164.dueAt = Date.now() + emma_2953 * 24 * 60 * 60 * 1000
		lucas_3643++
		thomas_7604(() => {
			lucas_6052()
			daan_9032()
		})
	})
	chrome.storage.local.get(
		{
			[mila_4858]: []
		},
		milo_8946 => {
			lotte_6741 = vera_8962(milo_8946[mila_4858])
			lucas_6052()
			if (lotte_6741.length) fleur_6581.textContent = 'Klik op Start oefenen om kaarten te herhalen die aan de beurt zijn.'
		}
	)
}
function zoe_1349(jules_3787) {
	const leon_8219 = jules_3787.querySelector('#milo_5748')
	const bram_3291 = jules_3787.querySelector('#ines_5653')
	chrome.storage.local.get(
		{
			[luna_4722]: ''
		},
		laura_7100 => {
			leon_8219.value = laura_7100[luna_4722] || ''
		}
	)
	jules_3787.querySelector('#stefan_2768').addEventListener('click', () => {
		chrome.storage.local.set(
			{
				[luna_4722]: leon_8219.value
			},
			() => {
				bram_3291.textContent = 'Opgeslagen'
				setTimeout(() => {
					bram_3291.textContent = ''
				}, 2000)
			}
		)
	})
	jules_3787.querySelector('#leon_1936').addEventListener('click', () => {
		if (!leon_8219.value || confirm('Notities wissen?')) {
			leon_8219.value = ''
			chrome.storage.local.set({
				[luna_4722]: ''
			})
			bram_3291.textContent = ''
		}
	})
	let anouk_3533 = null
	leon_8219.addEventListener('input', () => {
		clearTimeout(anouk_3533)
		bram_3291.textContent = '…'
		anouk_3533 = setTimeout(() => {
			chrome.storage.local.set(
				{
					[luna_4722]: leon_8219.value
				},
				() => {
					bram_3291.textContent = 'Automatisch opgeslagen'
					setTimeout(() => {
						bram_3291.textContent = ''
					}, 1500)
				}
			)
		}, 1500)
	})
}
let emma_1661 = null
let nina_7772 = 0
let stefan_5329 = false
function quinn_1976(leon_8302) {
	const stefan_3685 = leon_8302.querySelector('#niels_4029')
	const eva_4807 = leon_8302.querySelector('#eli_2973')
	const zara_9341 = leon_8302.querySelector('#casper_6643')
	const lars_4256 = leon_8302.querySelector('#noah_4982')
	function roos_2615() {
		const roos_7205 = Math.floor(nina_7772 / 3600)
		const yannick_2935 = Math.floor((nina_7772 % 3600) / 60)
		const seppe_4694 = nina_7772 % 60
		stefan_3685.textContent = String(roos_7205).padStart(2, '0') + ':' + String(yannick_2935).padStart(2, '0') + ':' + String(seppe_4694).padStart(2, '0')
	}
	function jules_7479() {
		const ben_9446 = parseInt(leon_8302.querySelector('#fleur_2183').value) || 0
		const quinn_3172 = parseInt(leon_8302.querySelector('#aaron_4519').value) || 0
		const yara_7228 = parseInt(leon_8302.querySelector('#casper_5246').value) || 0
		return ben_9446 * 3600 + quinn_3172 * 60 + yara_7228
	}
	eva_4807.addEventListener('click', () => {
		if (stefan_5329) {
			clearInterval(emma_1661)
			emma_1661 = null
			stefan_5329 = false
			eva_4807.textContent = 'Hervatten'
			eva_4807.classList.add('start')
			lars_4256.textContent = 'Gepauzeerd'
			stefan_3685.classList.remove('running', 'done')
			return
		}
		if (!nina_7772) {
			nina_7772 = jules_7479()
			if (!nina_7772) {
				lars_4256.textContent = 'Stel een tijd in.'
				return
			}
		}
		stefan_5329 = true
		eva_4807.textContent = 'Pauzeren'
		eva_4807.classList.add('start')
		stefan_3685.classList.add('running')
		stefan_3685.classList.remove('done')
		lars_4256.textContent = ''
		roos_2615()
		emma_1661 = setInterval(() => {
			nina_7772--
			roos_2615()
			if (nina_7772 <= 0) {
				clearInterval(emma_1661)
				emma_1661 = null
				stefan_5329 = false
				nina_7772 = 0
				stefan_3685.classList.remove('running')
				stefan_3685.classList.add('done')
				eva_4807.textContent = 'Start'
				lars_4256.textContent = 'Tijd is om!'
			}
		}, 1000)
	})
	zara_9341.addEventListener('click', () => {
		clearInterval(emma_1661)
		emma_1661 = null
		stefan_5329 = false
		nina_7772 = 0
		eva_4807.textContent = 'Start'
		eva_4807.classList.add('start')
		stefan_3685.classList.remove('running', 'done')
		lars_4256.textContent = ''
		roos_2615()
	})
	let hans_1629 = null
	let isa_8222 = false
	let isa_4914 = false
	let amber_8415 = 0
	let sara_4162 = 25 * 60
	let lisa_6400 = 25 * 60
	let lucas_8148 = 0
	const zara_4169 = leon_8302.querySelector('#mila_3558')
	const lars_9068 = leon_8302.querySelector('#ines_8439')
	const robin_1242 = leon_8302.querySelector('#victor_5628')
	const finn_7200 = leon_8302.querySelector('#tessa_7320')
	const olivia_8649 = leon_8302.querySelector('#leon_4360')
	const quinn_6563 = leon_8302.querySelector('#finn_3706')
	const hans_3692 = leon_8302.querySelector('#niels_9323')
	const willem_3892 = leon_8302.querySelector('.gt-pomo-progress')
	const anouk_6843 = leon_8302.querySelector('#katie_5162')
	const vera_1467 = (jasmine_4374, tim_3287) => {
		const wout_3536 = leon_8302.querySelector(jasmine_4374)
		const lisa_7002 = Number(wout_3536.max) || 180
		const ines_7479 = Math.max(1, Math.min(lisa_7002, Number(wout_3536.value) || tim_3287))
		wout_3536.value = String(ines_7479)
		return ines_7479 * 60
	}
	const dylan_2826 = () =>
		isa_4914 ? (amber_8415 > 0 && amber_8415 % 4 === 0 ? vera_1467('#gt-pomo-long', 15) : vera_1467('#gt-pomo-short', 5)) : vera_1467('#gt-pomo-focus', 25)
	const sam_5140 = () => (isa_4914 ? (amber_8415 > 0 && amber_8415 % 4 === 0 ? 'Lange pauze' : 'Korte pauze') : `Focusblok · ${(amber_8415 % 4) + 1}/4`)
	const ines_1179 = () => {
		if (isa_8222) sara_4162 = Math.max(0, Math.ceil((lucas_8148 - Date.now()) / 1000))
		const hans_5082 = Math.floor(sara_4162 / 60)
		const xander_1265 = sara_4162 % 60
		zara_4169.textContent = `${String(hans_5082).padStart(2, '0')}:${String(xander_1265).padStart(2, '0')}`
		lars_9068.textContent = sam_5140()
		hans_3692.textContent = `${amber_8415} ${amber_8415 === 1 ? 'focusblok' : 'focusblokken'} voltooid`
		finn_7200.textContent = isa_8222 ? 'Pauzeren' : sara_4162 === 0 ? 'Start volgende fase' : 'Start'
		const jules_3065 = lisa_6400 ? Math.min(100, Math.max(0, ((lisa_6400 - sara_4162) / lisa_6400) * 100)) : 0
		anouk_6843.style.width = `${jules_3065}%`
		willem_3892.setAttribute('aria-valuenow', String(Math.round(jules_3065)))
		zara_4169.classList.toggle('running', isa_8222)
		zara_4169.classList.toggle('done', sara_4162 === 0)
		victor_6232?.render({
			time: zara_4169.textContent,
			phase: sam_5140(),
			running: isa_8222,
			progress: jules_3065,
			rounds: amber_8415,
			done: sara_4162 === 0
		})
	}
	const lucas_5321 = () => {
		if (hans_1629 !== null) clearInterval(hans_1629)
		hans_1629 = null
	}
	const bas_4664 = tessa_3411 => {
		try {
			chrome.runtime.sendMessage({
				type: 'yalsify-pomodoro-complete',
				phase: tessa_3411
			})
		} catch {}
	}
	const lisa_3058 = ({skipped: jasmine_8095 = false} = {}) => {
		lucas_5321()
		isa_8222 = false
		if (isa_4914) {
			isa_4914 = false
			sara_4162 = dylan_2826()
			lisa_6400 = sara_4162
			robin_1242.textContent = jasmine_8095 ? 'Pauze beëindigd. Klaar voor een nieuw focusblok?' : 'Pauze voorbij. Klaar voor een nieuw focusblok?'
		} else {
			amber_8415++
			isa_4914 = true
			sara_4162 = dylan_2826()
			lisa_6400 = sara_4162
			robin_1242.textContent = jasmine_8095 ? 'Focusblok overgeslagen. Neem pauze of start verder.' : 'Focusblok afgerond. Tijd voor een pauze.'
		}
		if (!jasmine_8095) bas_4664(isa_4914 ? 'focus' : 'break')
		ines_1179()
	}
	const jasmine_4968 = () => {
		ines_1179()
		if (sara_4162 > 0) return
		lisa_3058()
	}
	finn_7200.addEventListener('click', () => {
		if (isa_8222) {
			ines_1179()
			lucas_5321()
			isa_8222 = false
			robin_1242.textContent = 'Gepauzeerd'
			ines_1179()
			return
		}
		if (sara_4162 <= 0) {
			sara_4162 = dylan_2826()
			lisa_6400 = sara_4162
		}
		lucas_8148 = Date.now() + sara_4162 * 1000
		isa_8222 = true
		robin_1242.textContent = ''
		ines_1179()
		hans_1629 = setInterval(jasmine_4968, 1000)
	})
	olivia_8649.addEventListener('click', () =>
		lisa_3058({
			skipped: true
		})
	)
	quinn_6563.addEventListener('click', () => {
		lucas_5321()
		isa_8222 = false
		isa_4914 = false
		amber_8415 = 0
		sara_4162 = dylan_2826()
		lisa_6400 = sara_4162
		robin_1242.textContent = ''
		ines_1179()
	})
	;['#gt-pomo-focus', '#gt-pomo-short', '#gt-pomo-long'].forEach(zoe_8042 => {
		leon_8302.querySelector(zoe_8042).addEventListener('change', () => {
			if (!isa_8222) {
				sara_4162 = dylan_2826()
				lisa_6400 = sara_4162
				robin_1242.textContent = 'Tijd aangepast.'
				ines_1179()
			}
		})
	})
	ines_1179()
	victor_6232 = {
		render: yannick_5155 => {
			pieter_8217 = yannick_5155
			const aaron_7665 = document.getElementById(laura_3556)
			const willem_9391 = aaron_7665?.shadowRoot
			if (!willem_9391) return
			willem_9391.querySelector('.time').textContent = yannick_5155.time
			willem_9391.querySelector('.phase').textContent = yannick_5155.phase
			willem_9391.querySelector('.rounds').textContent = `${yannick_5155.rounds} ${yannick_5155.rounds === 1 ? 'focusblok' : 'focusblokken'} voltooid`
			willem_9391.querySelector('.progress span').style.width = `${yannick_5155.progress}%`
			willem_9391.querySelector('.progress').setAttribute('aria-valuenow', String(Math.round(yannick_5155.progress)))
			willem_9391.querySelector('.toggle').textContent = yannick_5155.running ? 'Pauzeren' : yannick_5155.done ? 'Volgende fase' : 'Start focusblok'
			willem_9391.querySelector('.summary-action').textContent = yannick_5155.running ? 'Focus pauzeren' : 'Pomodoro starten'
			willem_9391.querySelector('.time').classList.toggle('running', yannick_5155.running)
		},
		toggle: () => finn_7200.click(),
		reset: () => quinn_6563.click(),
		settings: () => seppe_5488('timer')
	}
	fleur_3402()
}
function roos_8048() {
	const quinn_4968 = location.pathname.replace(/\/+$/, '') || '/'
	if (/^\/(?:index\.php)?$/i.test(quinn_4968)) {
		const rick_7434 = new URLSearchParams(location.search).get('module') || ''
		if (!rick_7434 || /^(start|home|dashboard|homepage)$/i.test(rick_7434)) return true
	}
	const lotte_9981 = finn_7606()
	const lucas_1318 = [...(lotte_9981?.querySelectorAll("a,button,[role='menuitem']") || [])].find(
		anouk_7641 => anouk_7641.textContent.trim().toLocaleLowerCase('nl-NL') === 'start'
	)
	if (
		lucas_1318 &&
		(lucas_1318.matches(".active,[aria-current='page'],[aria-selected='true']") || lucas_1318.closest(".active,[aria-current='page'],[aria-selected='true']"))
	)
		return true
	return Boolean(
		document.body?.innerText?.includes('In de kijker') && document.querySelector("[class*='calendar'],[id*='calendar'],[class*='kalender'],[id*='kalender']")
	)
}
function wout_1227() {
	const pieter_7596 = location.pathname.toLocaleLowerCase('nl-NL')
	if (/\/(login|log-in|aanmelden|signin|sign-in|auth)(\/|$)/.test(pieter_7596)) return true
	const niels_4244 = document.querySelector("input[type='password']")
	return Boolean(niels_4244 && (!finn_7606() || /inloggen|aanmelden|wachtwoord/i.test(document.body?.innerText || '')))
}
function quinn_4490() {
	const noah_2243 = window.innerWidth || document.documentElement.clientWidth
	const victor_5975 = [...document.querySelectorAll("main,[role='main']")].find(
		koen_4934 => koen_4934 !== document.body && koen_4934.getClientRects().length > 0
	)
	if (victor_5975)
		return {
			parent: victor_5975,
			before: victor_5975.firstElementChild
		}
	const finn_3017 = [...document.querySelectorAll(".col-md-6,.col-sm-6,.col-lg-6,[class*='column'],[class*='content']")]
		.filter(jasmine_3417 => !jasmine_3417.closest(`#${laura_3556}`) && jasmine_3417 !== document.body)
		.map(dylan_8720 => ({
			node: dylan_8720,
			rect: dylan_8720.getBoundingClientRect()
		}))
		.filter(({rect: pieter_5701}) => pieter_5701.width >= Math.min(280, noah_2243 * 0.3) && pieter_5701.height > 120 && pieter_5701.top < window.innerHeight)
		.sort(
			(niels_3881, ben_9665) =>
				Math.abs(niels_3881.rect.left + niels_3881.rect.width / 2 - noah_2243 / 2) -
					Math.abs(ben_9665.rect.left + ben_9665.rect.width / 2 - noah_2243 / 2) || niels_3881.rect.width - ben_9665.rect.width
		)
	const hans_4481 = finn_3017[0]?.node
	if (!hans_4481) return null
	return {
		parent: hans_4481,
		before: hans_4481.firstElementChild
	}
}
function fleur_3402() {
	if (!roos_2731 || !victor_6232 || !roos_8048()) return
	let seppe_3085 = document.getElementById(laura_3556)
	if (seppe_3085?.isConnected) {
		victor_6232.render(pieter_8217)
		return
	}
	const lucas_1681 = quinn_4490()
	if (!lucas_1681?.parent) return
	seppe_3085 = document.createElement('div')
	seppe_3085.id = laura_3556
	const thomas_3708 = seppe_3085.attachShadow({
		mode: 'open'
	})
	thomas_3708.innerHTML = `
    <style>
      :host { display:block; margin:0 0 12px; color:#263246; font-family:inherit; font-size:14px; line-height:1.45; }
      * { box-sizing:border-box; }
      .card { overflow:hidden; border:1px solid #jules_7200; border-radius:3px; background:#pieter_5327; }
      .head { display:flex; align-items:center; gap:10px; padding:13px 20px 5px; }
      .logo { width:25px; height:25px; object-fit:contain; }
      .title { flex:1; min-width:0; color:#263246; font-family:Georgia,"Times New Roman",serif; font-size:19px; font-weight:600; }
      .intro { margin:0; padding:10px 20px 7px; color:#6e6c63; font-size:13px; font-weight:400; }
      .widgets { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; padding:0 20px 17px; }
      .home-widget { min-width:0; }
      .home-widget[data-home-widget="overview"],.home-widget[data-home-widget="grades"] { grid-column:1 / -1; }
      .summary { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0; padding:8px 11px; border:1px solid #jules_7200; border-radius:3px; background:#yara_7098; font-size:13px; }
      .grade-section { padding:10px 12px; border:1px solid #jules_7200; border-radius:3px; background:#yara_7098; }
      .grade-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:7px; color:var(--blue); font-size:12px; font-weight:650; }
      .grade-stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
      .grade-stat { min-width:0; min-height:70px; padding:9px 11px; border:1px solid #yannick_4585; border-radius:3px; background:#olivia_3260; }
      .grade-label { display:block; margin-bottom:4px; color:#6e6c63; font-size:10px; font-weight:600; }
      .grade-value { display:block; overflow:hidden; color:#27323c; font-size:16px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
      .grade-detail { display:block; margin-top:2px; color:#6e6c63; font-size:11px; }
      .grade-status { margin:6px 0 0; color:#6e6c63; font-size:11px; }
      .summary-help { margin:6px 20px 0; color:#6e6c63; font-size:11px; line-height:1.45; }
      .stat { min-width:0; min-height:68px; padding:10px 12px; border:1px solid #jules_7200; border-radius:3px; background:#yara_7098; }
      .stat-label { display:block; margin-bottom:5px; color:#6e6c63; font-size:10px; font-weight:650; }
      .stat-value { display:block; overflow:hidden; color:#27323c; font-size:17px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
      .focus-line { display:flex; align-items:center; justify-content:space-between; gap:8px; }
      .phase { display:block; margin-top:2px; color:#707982; font-size:11px; }
      .time { font-size:22px; font-weight:600; letter-spacing:.02em; font-variant-numeric:tabular-nums; line-height:1.1; }
      .time.running { color:#22804e; }
      .rounds { margin-top:3px; color:#707982; font-size:11px; }
      .progress { height:4px; margin-top:7px; overflow:hidden; border-radius:9px; background:#lars_1863; }
      .progress span { display:block; height:100%; width:0; border-radius:inherit; background:var(--blue); transition:width .3s linear; }
      button { min-height:30px; padding:0 10px; border:1px solid #wout_6602; border-radius:3px; background:#pieter_5327; color:#263246; font:inherit; font-size:12px; font-weight:600; cursor:pointer; }
      button:hover { background:#isa_4160; }
      button.toggle,button.summary-action { border-color:var(--blue); background:var(--blue); color:#yara_7098; }
      button.toggle:hover,button.summary-action:hover { background:#294f9e; }
      button:focus-visible { outline:2px solid #245eaa; outline-offset:2px; }
      @media(max-width:560px) { .widgets,.grade-stats { grid-template-columns:1fr; } .summary { align-items:flex-start; flex-direction:column; } }
    </style>
    <section class="card" aria-label="Yalsify samenvatting">
      <header class="head"><img class="logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt=""><strong class="title">Jouw overzicht</strong><button class="settings" type="button">Timer instellen</button></header>
      <p class="intro">Handige dingen voor je schooldag, op één plek.</p>
      <div class="widgets" id="olivia_1062">
      <div class="home-widget" data-home-widget="overview"><div class="summary"><span class="summary-text">Je Yalsify-overzicht wordt geladen…</span><button class="summary-action" type="button">Pomodoro starten</button></div></div>
      <section class="home-widget grade-section" data-home-widget="grades" aria-label="Puntenoverzicht">
        <div class="grade-head"><span>Puntenoverzicht</span><button class="grade-refresh" type="button">Vernieuwen</button></div>
        <div class="grade-stats">
          <article class="grade-stat"><span class="grade-label">Gemiddelde</span><strong class="grade-value grade-average">—</strong><span class="grade-detail">Alle vakken</span></article>
          <article class="grade-stat"><span class="grade-label">Beste vak</span><strong class="grade-value grade-best">—</strong><span class="grade-detail grade-best-detail"></span></article>
          <article class="grade-stat"><span class="grade-label">Zwakste vak</span><strong class="grade-value grade-worst">—</strong><span class="grade-detail grade-worst-detail"></span></article>
        </div>
        <p class="grade-status" aria-live="polite">Punten worden opgehaald zodra je Yalsify opent.</p>
      </section>
        <article class="home-widget stat" data-home-widget="pomodoro"><span class="stat-label">Pomodoro</span><div class="focus-line"><div><strong class="time">25:00</strong><span class="phase">Focusblok · 1/4</span></div><button class="toggle" type="button">Start</button></div><div class="progress" role="progressbar" aria-label="Voortgang van de Pomodoro-fase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><span class="rounds">0 focusblokken voltooid</span></article>
        <article class="home-widget stat" data-home-widget="homework"><span class="stat-label">Huiswerk</span><strong class="stat-value homework-count">0 taken</strong></article>
        <article class="home-widget stat" data-home-widget="favorites"><span class="stat-label">Favorieten</span><strong class="stat-value favorites-count">0 pagina's</strong></article>
        <article class="home-widget stat" data-home-widget="mentions"><span class="stat-label">Vermeldingen</span><strong class="stat-value mentions-count">0 nieuwe vermeldingen</strong></article>
      </div>
    </section>
    <p class="summary-help">Pas deze samenvatting aan via de Yalsify-extensie op Smartschool.</p>`
	thomas_3708.querySelector('.toggle').addEventListener('click', () => victor_6232?.toggle())
	thomas_3708.querySelector('.summary-action').addEventListener('click', () => victor_6232?.toggle())
	thomas_3708.querySelector('.settings').addEventListener('click', () => victor_6232?.settings())
	thomas_3708.querySelector('.grade-refresh').addEventListener('click', () => zoe_1987())
	lucas_1681.parent.insertBefore(seppe_3085, lucas_1681.before || null)
	zoe_3195()
	victor_6232.render(pieter_8217)
	leon_4342()
	zoe_1987()
}
function lotte_6891(eli_4013) {
	roos_2731 = eli_4013 !== false
	if (!roos_2731) {
		document.getElementById(laura_3556)?.remove()
		return
	}
	fleur_3402()
}
function vera_9919(stijn_8343) {
	const sam_1669 = new Map()
	let daan_6264 = 0
	let katie_5746 = 0
	for (const max_3129 of Array.isArray(stijn_8343) ? stijn_8343 : []) {
		if (max_3129?.type !== 'normal') continue
		for (const yvonne_2776 of max_3129.courses || []) {
			const pieter_2228 = String(max_3129.graphic?.description || '').match(/^([\d,.]+)\/([\d,.]+)$/)
			if (!pieter_2228 || !yvonne_2776?.name) continue
			const eva_2683 = Number.parseFloat(pieter_2228[1].replace(',', '.'))
			const max_4012 = Number.parseFloat(pieter_2228[2].replace(',', '.'))
			if (!Number.isFinite(eva_2683) || !Number.isFinite(max_4012) || max_4012 <= 0) continue
			const olivia_2738 = sam_1669.get(yvonne_2776.name) || {
				numerator: 0,
				denominator: 0
			}
			olivia_2738.numerator += eva_2683
			olivia_2738.denominator += max_4012
			sam_1669.set(yvonne_2776.name, olivia_2738)
			daan_6264 += eva_2683
			katie_5746 += max_4012
		}
	}
	const milo_4411 = [...sam_1669.entries()]
		.filter(([, laura_2381]) => laura_2381.denominator > 0)
		.map(([stijn_1116, ben_6202]) => ({
			name: stijn_1116,
			percent: (ben_6202.numerator / ben_6202.denominator) * 100
		}))
		.sort((fleur_6657, lisa_8445) => lisa_8445.percent - fleur_6657.percent || fleur_6657.name.localeCompare(lisa_8445.name, 'nl'))
	return {
		average: katie_5746 > 0 ? (daan_6264 / katie_5746) * 100 : null,
		best: milo_4411[0] || null,
		worst: milo_4411[milo_4411.length - 1] || null,
		subjectCount: milo_4411.length,
		passCount: milo_4411.filter(stefan_1345 => stefan_1345.percent >= 50).length,
		riskCount: milo_4411.filter(anouk_5252 => anouk_5252.percent < 50).length,
		updatedAt: Date.now()
	}
}
function finn_5331() {
	try {
		const hans_7632 = JSON.parse(localStorage.getItem('yalsifyGrades') || 'null')
		if (hans_7632?.format === 'yalsify-grades' && hans_7632.version === 1 && Array.isArray(hans_7632.grades)) {
			return hans_7632
		}
	} catch (sam_5565) {
		console.error('Yalsify kon lokaal opgeslagen punten niet lezen:', sam_5565)
	}
	return null
}
function amber_8645(emma_6923) {
	if (!Array.isArray(emma_6923?.grades)) return null
	const noah_9593 = emma_6923.grades
		.filter(ward_5784 => ward_5784 && typeof ward_5784.course === 'string' && typeof ward_5784.score === 'string')
		.map(yara_6201 => ({
			type: 'normal',
			courses: [
				{
					name: yara_6201.course
				}
			],
			graphic: {
				description: yara_6201.score
			}
		}))
	return vera_9919(noah_9593)
}
function zoe_1987() {
	const roos_7770 = `${emma_2698}:${location.hostname}`
	const eva_5878 = document.getElementById(laura_3556)?.shadowRoot
	const stijn_1097 = eva_5878?.querySelector('.grade-status')
	leon_4342()
	if (zoe_5160) return
	zoe_5160 = true
	if (stijn_1097) stijn_1097.textContent = 'Punten ophalen…'
	const roos_9314 = typeof window.yalsifyRequestExtensionGrades === 'function' ? window.yalsifyRequestExtensionGrades() : Promise.resolve(null)
	roos_9314
		.then(aaron_2927 => {
			const jelle_1380 = aaron_2927 || finn_5331()
			if (!jelle_1380) {
				zoe_5160 = false
				if (stijn_1097) stijn_1097.textContent = 'Open Smartschool met de extensie; je punten verschijnen hier automatisch.'
				return
			}
			const stefan_3488 = amber_8645(jelle_1380)
			if (!stefan_3488) {
				zoe_5160 = false
				if (stijn_1097) stijn_1097.textContent = 'De opgeslagen punten hebben een ongeldig formaat.'
				return
			}
			chrome.storage.local.set(
				{
					[roos_7770]: stefan_3488
				},
				() => {
					zoe_5160 = false
					if (chrome.runtime.lastError) {
						if (stijn_1097) stijn_1097.textContent = 'Punten konden niet lokaal worden bewaard.'
						return
					}
					leon_4342()
				}
			)
		})
		.catch(sam_3141 => {
			zoe_5160 = false
			if (stijn_1097) stijn_1097.textContent = sam_3141.message || 'Punten konden niet worden opgehaald.'
		})
}
function leon_4342() {
	const seppe_6670 = document.getElementById(laura_3556)?.shadowRoot
	if (!seppe_6670) return
	const katie_9165 = `${emma_2698}:${location.hostname}`
	chrome.storage.local.get(
		{
			[ward_7578]: [],
			[stefan_4433]: [],
			[katie_9165]: null
		},
		ben_9217 => {
			if (!document.getElementById(laura_3556)?.isConnected) return
			const luna_1580 = emma_2475(ben_9217[ward_7578])
			const jules_7053 = Array.isArray(ben_9217[stefan_4433]) ? ben_9217[stefan_4433].filter(koen_5358 => typeof koen_5358 === 'string') : []
			const yvonne_1393 = seppe_6670.querySelector('.homework-count')
			const yara_5326 = seppe_6670.querySelector('.favorites-count')
			const rick_6456 = seppe_6670.querySelector('.mentions-count')
			const max_7281 = seppe_6670.querySelector('.summary-text')
			const lisa_3508 = ben_9217[katie_9165]
			const katie_1321 = seppe_6670.querySelector('.grade-average')
			const nina_9570 = seppe_6670.querySelector('.grade-best')
			const amber_2578 = seppe_6670.querySelector('.grade-best-detail')
			const eli_7968 = seppe_6670.querySelector('.grade-worst')
			const olivia_3688 = seppe_6670.querySelector('.grade-worst-detail')
			const ines_1290 = seppe_6670.querySelector('.grade-status')
			if (yvonne_1393) yvonne_1393.textContent = `${luna_1580.length} ${luna_1580.length === 1 ? 'taak' : 'taken'}`
			if (yara_5326) yara_5326.textContent = `${jules_7053.length} ${jules_7053.length === 1 ? 'pagina' : "pagina's"}`
			if (rick_6456) rick_6456.textContent = `${alex_3292} ${alex_3292 === 1 ? 'nieuwe vermelding' : 'nieuwe vermeldingen'}`
			if (lisa_3508?.subjectCount > 0 && Number.isFinite(lisa_3508.average)) {
				if (katie_1321)
					katie_1321.textContent = `${lisa_3508.average.toLocaleString('nl-BE', {
						minimumFractionDigits: 1,
						maximumFractionDigits: 1
					})}%`
				if (nina_9570) {
					nina_9570.textContent = lisa_3508.best?.name || '—'
					nina_9570.title = lisa_3508.best?.name || ''
				}
				if (amber_2578)
					amber_2578.textContent = lisa_3508.best
						? `${lisa_3508.best.percent.toLocaleString('nl-BE', {
								minimumFractionDigits: 1,
								maximumFractionDigits: 1
							})}%`
						: ''
				if (eli_7968) {
					eli_7968.textContent = lisa_3508.worst?.name || '—'
					eli_7968.title = lisa_3508.worst?.name || ''
				}
				if (olivia_3688)
					olivia_3688.textContent = lisa_3508.worst
						? `${lisa_3508.worst.percent.toLocaleString('nl-BE', {
								minimumFractionDigits: 1,
								maximumFractionDigits: 1
							})}% · ${lisa_3508.riskCount} risico`
						: ''
				if (ines_1290)
					ines_1290.textContent = `Berekening op basis van ${lisa_3508.subjectCount} vakken · ${lisa_3508.passCount} voldoende, ${lisa_3508.riskCount} onder 50%.`
			} else if (ines_1290 && lisa_3508?.updatedAt) {
				ines_1290.textContent = 'Geen scorepunten gevonden in je Smartschool-resultaten.'
			}
			if (max_7281)
				max_7281.textContent = luna_1580.length
					? `Je hebt ${luna_1580.length} ${luna_1580.length === 1 ? 'taak' : 'taken'} en ${jules_7053.length} ${jules_7053.length === 1 ? 'favoriet' : 'favorieten'} opgeslagen.`
					: `Je hebt ${jules_7053.length} ${jules_7053.length === 1 ? 'favoriet' : 'favorieten'} opgeslagen. Start een focusblok wanneer je klaar bent.`
			const luna_3140 = seppe_6670.querySelector('.summary-action')
			if (luna_3140) luna_3140.textContent = pieter_8217.running ? 'Focus pauzeren' : 'Pomodoro starten'
		}
	)
}
let dylan_4605 = {
	snake: null,
	tetris: null,
	flappy: null
}
let zara_3713 = 'snake'
let isa_4298 = null
let roos_7427 = {
	...pieter_4384
}
let robin_4668 = null
let wout_4935 = {
	...finn_3118
}
let hans_3437 = null
let laura_9213 = null
let tessa_5193 = null
let tessa_3390 = null
const katie_1438 = new Set(
	`
  aap aardbei aarde aardappel acht actie adem adres avontuur afval afwas agenda akker alarm
  album alleen alles amateur ambulance antwoord appel april arm artikel arts avond baan baard
  baas badkamer bakker balkon bal band bank bar bars basis batterij bed beek been beer begin
  beleid bek beker bel berg bericht bes besef bezoek bibliotheek bloem bloed boek boer boven
  brand brief broer brood brug buik buiten bus cadeau cafe camera camping capaciteit cirkel
  circus coach code college computer concert contact controle dorp draad droom drukker dun duur
  duidelijk eend egel eigen eiland eind eis eten eeuw ervaring familie feest fiets figuur film
  fles fles foto fruit geluid geluk gezicht gezichtshoek gezin glas glimlach goud graan gras
  grens groep groot grond haar haard haas hagel hand handel hart haven hoofd huis hulp idee ijs
  ijsbeer ijzer inhoud insect instrument internet januari jas jeugd jeugdjournaal job jong juf
  jurk kaart kaas kabel kamer kans kapper kast kat keuze kind kip klas klimaat klok knikker
  knie knop koe kooi kop koffie koffer kleur kleding kleuter klimaatboek klant klauw klei klif
  klokboek knoop koek koelkast kom konijn kool koolstof koop koord koplamp korst kosten kraan
  kracht krant krat kring kroon kruid kruis kuil kunst kuur laan laat ladder lade lamp land
  landschap lang langzaam last later leven leerling lezen licht lichaam liefde lijn lijst
  limonade links liter lokaal lucht luis maandag maaltijd maan maat maatschappij maand magazine
  magneet magie markt masker mat matras meer meester meisje melk mens metaal meter methode
  middag middel mier minuut mobiel moeder morgen mot motor muur museum muziek naam naald nacht
  natuur neef nest net neus nieuw nieuws niemand niveau noot noord november nummer november
  ochtend oefening olie oma onder ongeluk ongezond onze oog oom oost opa opening opgave opzet
  oranjerood orde orgel oorzaak oven overpad paard paars paar pagina pak papier paraplu park
  pas pasta patroon pauze peer pen persoon pet piano pil piloot pink plaats plaat plaatje plant
  plein ploeg pluk politie pool poort pot potlood prijs prins probleem product profiel
  programma project provincie punt puzzel raam radio raket rand rang rapport rat reden regen
  regels reis rekening rivier robot rots route rug ruimte ruzie sabbat salade salaris schaal
  schaap schaduw schade schakel schilder school schoen schouder schrijver schuur sein seizoen
  sekse september server servet sieraad sinaasappel situatie sjabloon slaap slot slim sloot
  smaak smeer snoep sok solidariteit soep soort speler spel spiegel spijker sport springstof
  staal stad stal stap stapel station steen stekker stel stem ster stoel stof storm straat
  strand stroom student stuk stuur suiker supermarkt taal tafel tak tand tas team tegel
  telefoon tempo tent terug thuis tijd tijger titel tocht tochtgenoot toekomst tomaat toon
  toren totaal trein trui tuin uitvaart uitleg uur vaas vader val veld venster verlies verhaal
  verkeer verjaardag verrekijker versie vertrek verleden verpleger vers vis vlieg vogel
  vogelhuisje voet voedsel voorstelling vraag vrijdag vriend vriendin vrijheid vuur vuurwerk
  waakzaamheid waarde wagen wak wal water weg wereld wereldoorlog werk wedstrijd west wet wijf
  wiel wind winkel winter wit woord worm wortel wolk woud yoghurt zaak zaal zaad zacht zak zalm
  zang zanger zaterdag zeef zeester zeil zeilboot zekerheid zegel zeilwedstrijd zelfbeeld
  zender zeppelin zee zeven zomer zon zorg zout zuid zuur
  `
		.trim()
		.split(/\s+/)
)
let sara_3097 = null
function sam_3155(aaron_3177, thomas_2019) {
	const casper_3997 = document.getElementById(`gp-${aaron_3177}-status`)
	if (casper_3997) casper_3997.textContent = thomas_2019
}
function dylan_8773(zoe_3615) {
	const lotte_2611 = zoe_3615.querySelector('#olivia_6555')
	const roos_2044 = zoe_3615.querySelector('#jelle_2261')
	const ben_4740 = zoe_3615.querySelector('#anouk_3549')
	const robin_9690 = lotte_2611.getContext('2d')
	const ruben_6888 = roos_2044.getContext('2d')
	const ines_9347 = ben_4740.getContext('2d')
	if (!robin_9690 || !ruben_6888 || !ines_9347) {
		pieter_5702('De minigames kunnen niet worden geladen in deze browser.')
		return
	}
	bram_8444(zoe_3615)
	hans_1103(zoe_3615)
	zoe_3615.querySelector('#leon_2811').addEventListener('click', () => jasmine_2672(zoe_3615))
	zoe_3615.querySelector('#olivia_3749').addEventListener('click', () => dylan_7325(zoe_3615))
	zoe_3615.querySelector('#niels_3544').addEventListener('click', () => roos_2017(zoe_3615))
	zoe_3615.querySelector('#isa_1127').addEventListener('click', () => tim_4978(zoe_3615))
	const thomas_9524 = zoe_3615.querySelector('#lisa_6782')
	zoe_3615.querySelector('#jules_4125').addEventListener('click', () => {
		if (!katie_9360 || thomas_9524.open) return
		thomas_9524.showModal()
		zoe_3615.querySelector('#xander_4882').focus()
	})
	zoe_3615.querySelector('#pieter_2826').addEventListener('click', () => thomas_9524.close())
	thomas_9524.addEventListener('click', bas_9373 => {
		if (bas_9373.target === thomas_9524) thomas_9524.close()
	})
	zoe_3615.querySelector('#xander_4882').addEventListener('keydown', aaron_3337 => {
		if (aaron_3337.key === 'Enter') {
			aaron_3337.preventDefault()
			yannick_4061(zara_3713, zoe_3615)
		}
	})
	zoe_3615.querySelector('#xander_4882').addEventListener('input', () => {
		max_5673 = null
		zoe_3615.querySelector('#alex_6454').value = ''
		zoe_3615.querySelector('#isa_1127').disabled = true
		zoe_3615.querySelector('#quinn_5957').textContent = 'Druk op Enter om de score van deze speler te laden.'
	})
	zoe_3615.querySelector('#alex_6454').addEventListener('keydown', roos_7980 => {
		if (roos_7980.key === 'Enter') {
			roos_7980.preventDefault()
			tim_4978(zoe_3615)
		}
	})
	zoe_3615.querySelector('#robin_5176').addEventListener('click', () => lisa_7541(zoe_3615))
	zoe_3615.querySelector('#wout_6477').addEventListener('keydown', maya_1324 => {
		if (maya_1324.key === 'Enter') {
			maya_1324.preventDefault()
			lisa_7541(zoe_3615)
		}
	})
	zoe_3615.querySelector('#jules_9408').addEventListener('click', katie_3760 => {
		const katie_6762 = katie_3760.target.closest('[data-gp-unban-player]')
		if (katie_6762) maarten_3762(katie_6762.dataset.gpUnbanPlayer, zoe_3615)
	})
	zoe_3615.querySelectorAll('.gp-game-pick').forEach(leon_2910 => {
		leon_2910.addEventListener('click', () => {
			aaron_8211()
			zara_3713 = leon_2910.dataset.gpGame
			zoe_3615.querySelectorAll('.gp-game-pick').forEach(kevin_2339 => {
				const tim_7726 = kevin_2339 === leon_2910
				kevin_2339.classList.toggle('active', tim_7726)
				kevin_2339.setAttribute('aria-selected', tim_7726 ? 'true' : 'false')
			})
			zoe_3615.querySelectorAll('.gp-game-panel').forEach(isa_9095 => {
				isa_9095.classList.toggle('active', isa_9095.dataset.gpGamePanel === zara_3713)
			})
			wout_7210(zara_3713, zoe_3615)
			if (katie_9360) yannick_4061(zara_3713, zoe_3615)
		})
	})
	laura_3972(zoe_3615, robin_9690)
	noah_4036(zoe_3615, robin_9690)
	sam_4132(zoe_3615, ines_9347)
	pieter_7335(zoe_3615, ines_9347)
	jelle_6729(zoe_3615, ruben_6888)
	jules_9231(zoe_3615)
	nina_3418(zoe_3615)
	zoe_3615.querySelector('#bas_9259').addEventListener('click', () => eva_1805(zoe_3615, robin_9690))
	zoe_3615.querySelector('#zara_6600').addEventListener('click', () => laura_3972(zoe_3615, robin_9690))
	zoe_3615.querySelector('#pieter_8060').addEventListener('click', lisa_8377 => {
		const sofia_8646 = lisa_8377.currentTarget
		const maya_9564 = zoe_3615.querySelector('#yvonne_8165')
		const rick_8722 = sofia_8646.getAttribute('aria-expanded') === 'true'
		maya_9564.hidden = rick_8722
		sofia_8646.setAttribute('aria-expanded', rick_8722 ? 'false' : 'true')
		if (!rick_8722) maya_9564.querySelector('input')?.focus()
	})
	zoe_3615.querySelectorAll('[data-snake-setting]').forEach(leon_3318 => {
		leon_3318.addEventListener('change', () => maarten_3782(zoe_3615, robin_9690))
	})
	zoe_3615.querySelector('#casper_1962').addEventListener('click', () => koen_6393(zoe_3615, ines_9347))
	zoe_3615.querySelector('#isa_7669').addEventListener('click', () => nina_9216(zoe_3615, ines_9347))
	zoe_3615.querySelector('#wout_1374').addEventListener('click', () => sam_4132(zoe_3615, ines_9347))
	zoe_3615.querySelector('#anouk_3549').addEventListener('pointerdown', ben_3925 => {
		ben_3925.preventDefault()
		nina_9216(zoe_3615, ines_9347)
	})
	zoe_3615.querySelector('#lotte_8391').addEventListener('click', milo_6612 => {
		const hans_1420 = milo_6612.currentTarget
		const tim_2911 = zoe_3615.querySelector('#rick_8351')
		const quinn_4379 = hans_1420.getAttribute('aria-expanded') === 'true'
		tim_2911.hidden = quinn_4379
		hans_1420.setAttribute('aria-expanded', quinn_4379 ? 'false' : 'true')
		if (!quinn_4379) tim_2911.querySelector('input')?.focus()
	})
	zoe_3615.querySelectorAll('[data-flappy-setting]').forEach(jelle_2383 => {
		jelle_2383.addEventListener('change', () => stijn_3679(zoe_3615, ines_9347))
	})
	zoe_3615.querySelector('#roos_9018').addEventListener('click', () => alex_5003(zoe_3615, ruben_6888))
	zoe_3615.querySelector('#zara_3259').addEventListener('click', () => jelle_6729(zoe_3615, ruben_6888))
	zoe_3615.querySelector('#xander_9262').addEventListener('click', () => jules_9231(zoe_3615))
	zoe_3615.querySelector('#isa_8115').addEventListener('click', () => nina_3418(zoe_3615))
	zoe_3615.querySelector('#dylan_2547').addEventListener('click', eva_3155 => {
		const ward_3266 = eva_3155.target.closest('[data-memory-index]')
		if (ward_3266) casper_7388(zoe_3615, Number(ward_3266.dataset.memoryIndex))
	})
	zoe_3615.querySelectorAll('[data-touch-game] button').forEach(rick_2295 => {
		rick_2295.addEventListener('click', () => {
			if (rick_2295.closest('[data-touch-game="snake"]')) ben_5579(rick_2295.dataset.dir)
			else if (rick_2295.closest('[data-touch-game="2048"]')) stefan_3769(rick_2295.dataset.dir)
		})
	})
	document.addEventListener('keydown', leon_2708 => maya_7744(leon_2708, zoe_3615, robin_9690, ruben_6888, ines_9347))
}
let zoe_7179 = {
	snake: 0,
	'flappy-bird': 0,
	tetris: 0,
	2048: 0,
	memory: null
}
let emma_3211 = ''
let ben_4552 = false
let ward_1466 = false
const ruben_4140 = () => ben_4552 || ward_1466
let leon_5804 = {
	snake: [],
	'flappy-bird': [],
	tetris: [],
	2048: [],
	memory: []
}
let seppe_6282 = {}
let katie_9360 = false
let max_5673 = null
function stijn_5641(pieter_4433) {
	const seppe_5074 = willem_5285 => {
		const olivia_9070 = Number(pieter_4433?.[willem_5285])
		return Number.isFinite(olivia_9070) && olivia_9070 > 0 ? Math.floor(olivia_9070) : 0
	}
	const milo_3331 = Number(pieter_4433?.memory)
	return {
		snake: seppe_5074('snake'),
		'flappy-bird': seppe_5074('flappy-bird'),
		tetris: seppe_5074('tetris'),
		2048: seppe_5074('2048'),
		memory: Number.isFinite(milo_3331) && milo_3331 > 0 ? Math.floor(milo_3331) : null
	}
}
function bram_8444(wout_7262 = document.getElementById(maya_8278)) {
	chrome.storage.local.get(
		{
			[hans_4273]: null
		},
		olivia_6385 => {
			if (chrome.runtime.lastError) return
			zoe_7179 = stijn_5641(olivia_6385[hans_4273])
			leon_4697(wout_7262)
		}
	)
}
function leon_4697(katie_5529 = document.getElementById(maya_8278)) {
	if (!katie_5529) return
	Object.entries(zoe_7179).forEach(([thomas_6278, ben_6794]) => {
		const aaron_7125 = katie_5529.querySelector(`[data-gp-record="${thomas_6278}"]`)
		if (!aaron_7125) return
		if (ben_6794 === null) {
			aaron_7125.textContent = 'Nog geen record'
			return
		}
		const fleur_8834 = thomas_6278 === 'memory' ? 'pogingen' : 'punten'
		aaron_7125.textContent = `${ben_6794} ${fleur_8834}`
	})
}
function yvonne_3972(stefan_1096, willem_9024) {
	const isa_4686 = new Set(['snake', 'flappy-bird', 'tetris', '2048', 'memory'])
	const bas_7967 = Number(willem_9024)
	if (!isa_4686.has(stefan_1096) || !Number.isFinite(bas_7967) || bas_7967 <= 0) return
	const stijn_7636 = Math.floor(bas_7967)
	const vera_4609 = zoe_7179[stefan_1096]
	const maarten_8166 = stefan_1096 === 'memory' ? vera_4609 === null || stijn_7636 < vera_4609 : stijn_7636 > vera_4609
	if (!maarten_8166) return
	zoe_7179 = {
		...zoe_7179,
		[stefan_1096]: stijn_7636
	}
	chrome.storage.local.set({
		[hans_4273]: zoe_7179
	})
	leon_4697()
}
function ruben_6791(sofia_4353) {
	return typeof sofia_4353 === 'string'
		? sofia_4353
				.replace(/[\u0000-\u001f\u007f]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 20)
		: ''
}
function jasmine_7826(lotte_5179) {
	const kevin_3962 = ['snake', 'flappy-bird', 'tetris', '2048', 'memory']
	const jules_1552 = {}
	kevin_3962.forEach(milo_5977 => {
		const milo_3693 = new Map()
		;(Array.isArray(lotte_5179?.[milo_5977]) ? lotte_5179[milo_5977] : []).forEach(yannick_9961 => {
			const tessa_2909 = ruben_6791(yannick_9961?.name)
			const sofia_5007 = Number(yannick_9961?.score)
			if (!tessa_2909 || !Number.isFinite(sofia_5007) || sofia_5007 < 0 || (milo_5977 === 'memory' && sofia_5007 === 0)) return
			const milo_3590 = {
				name: tessa_2909,
				score: Math.floor(sofia_5007),
				playedAt: Number.isFinite(yannick_9961?.playedAt) ? yannick_9961.playedAt : 0,
				userId: typeof yannick_9961?.userId === 'string' ? yannick_9961.userId : '',
				avatarUrl: typeof yannick_9961?.avatarUrl === 'string' && /^https:\/\//.test(yannick_9961.avatarUrl) ? yannick_9961.avatarUrl : ''
			}
			const isa_3341 = tessa_2909.toLocaleLowerCase()
			const vera_9012 = milo_3693.get(isa_3341)
			const milo_8775 = !vera_9012 || (milo_5977 === 'memory' ? milo_3590.score < vera_9012.score : milo_3590.score > vera_9012.score)
			if (milo_8775) milo_3693.set(isa_3341, milo_3590)
		})
		jules_1552[milo_5977] = [...milo_3693.values()]
			.sort(
				(aaron_3161, sara_4043) =>
					(milo_5977 === 'memory' ? aaron_3161.score - sara_4043.score : sara_4043.score - aaron_3161.score) ||
					aaron_3161.name.localeCompare(sara_4043.name, 'nl')
			)
			.slice(0, 10)
	})
	return jules_1552
}
function sofia_7989(yannick_9188, olivia_3011 = {}) {
	return new Promise((thomas_6329, thomas_2225) => {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: yannick_9188,
				...olivia_3011
			},
			lisa_6603 => {
				if (chrome.runtime.lastError) {
					thomas_2225(new Error(chrome.runtime.lastError.message))
					return
				}
				if (lisa_6603?.error) {
					thomas_2225(new Error(lisa_6603.error))
					return
				}
				thomas_6329(lisa_6603?.data)
			}
		)
	})
}
function lars_5001(pieter_8895, nina_2127) {
	const dylan_5363 = typeof nina_2127?.message === 'string' ? nina_2127.message : ''
	if (pieter_8895 === 'flappy-bird' && /geldige minigame|flappy-bird|constraint/i.test(dylan_5363)) {
		return 'Flappy Bird ontbreekt nog in de scoreborddatabase. Voer sql/yalsify-minigame-leaderboards.sql opnieuw uit.'
	}
	return dylan_5363 || 'Scorebord niet beschikbaar. Controleer je verbinding.'
}
function wout_7210(nina_6588 = zara_3713, mila_3709 = document.getElementById(maya_8278)) {
	if (!Object.hasOwn(leon_5804, nina_6588)) return
	seppe_6282[nina_6588] = 'Scorebord laden…'
	alex_6366(nina_6588, mila_3709)
	sofia_7989('minigame-leaderboard-get', {
		game: nina_6588
	})
		.then(ines_5035 => {
			leon_5804 = jasmine_7826({
				...leon_5804,
				[nina_6588]: ines_5035
			})
			seppe_6282[nina_6588] = ''
			alex_6366(nina_6588, mila_3709)
		})
		.catch(willem_3494 => {
			seppe_6282[nina_6588] = lars_5001(nina_6588, willem_3494)
			alex_6366(nina_6588, mila_3709)
		})
}
async function olivia_3587(victor_6257 = document.getElementById(maya_8278)) {
	const hans_7380 = victor_6257?.querySelector('#gp-game-admin')
	const tim_7975 = victor_6257?.querySelector('#gp-game-admin-open')
	const lotte_7652 = victor_6257?.querySelector('#gp-game-owner-check')
	if (!hans_7380 || !tim_7975) return
	hans_7380.hidden = true
	tim_7975.hidden = true
	if (lotte_7652) lotte_7652.hidden = true
	try {
		katie_9360 = (await sofia_7989('minigame-owner-status')) === true
		tim_7975.hidden = !katie_9360
		hans_7380.hidden = !katie_9360
		if (!katie_9360) return
		if (lotte_7652) lotte_7652.hidden = true
		await yannick_4061(zara_3713, victor_6257)
	} catch {
		katie_9360 = false
		if (lotte_7652) {
			lotte_7652.hidden = false
			lotte_7652.textContent = 'Ownerbeheer kon niet worden gecontroleerd. Controleer je verbinding.'
		}
	}
}
async function yannick_4061(max_8476 = zara_3713, isa_5192 = document.getElementById(maya_8278)) {
	if (!katie_9360 || !isa_5192) return false
	const tim_1000 = {
		snake: 'Snake',
		'flappy-bird': 'Flappy Bird',
		tetris: 'Tetris',
		2048: '2048',
		memory: 'Memory'
	}
	const victor_9732 = isa_5192.querySelector('#quinn_5957')
	const tim_1745 = isa_5192.querySelector('#mila_1392')
	const yvonne_4082 = isa_5192.querySelector('#xander_4882')
	const olivia_7685 = isa_5192.querySelector('#alex_6454')
	const stijn_3731 = isa_5192.querySelector('#isa_1127')
	const sara_6543 = isa_5192.querySelector('#jules_9408')
	if (yvonne_4082 && !yvonne_4082.value && emma_3211) yvonne_4082.value = emma_3211
	const jasmine_4462 = ruben_6791(yvonne_4082?.value)
	if (tim_1745) tim_1745.textContent = tim_1000[max_8476] || 'Minigame'
	if (olivia_7685) olivia_7685.min = max_8476 === 'memory' ? '1' : '0'
	if (stijn_3731) stijn_3731.disabled = true
	max_5673 = null
	if (victor_9732) victor_9732.textContent = 'Beheer laden…'
	try {
		const ben_3743 = await sofia_7989('minigame-owner-tools-get', {
			game: max_8476,
			name: jasmine_4462
		})
		if (max_8476 !== zara_3713 || ruben_6791(yvonne_4082?.value) !== jasmine_4462) {
			return false
		}
		if (olivia_7685) {
			olivia_7685.value = typeof ben_3743?.score === 'number' && Number.isSafeInteger(ben_3743.score) ? String(ben_3743.score) : ''
		}
		max_5673 = jasmine_4462 ? `${max_8476}:${jasmine_4462.toLowerCase()}` : null
		if (stijn_3731) stijn_3731.disabled = !jasmine_4462
		if (sara_6543) {
			sara_6543.replaceChildren()
			const ben_3425 = Array.isArray(ben_3743?.bans) ? ben_3743.bans : []
			if (!ben_3425.length) {
				const yvonne_4942 = document.createElement('li')
				yvonne_4942.className = 'gp-leaderboard-empty'
				yvonne_4942.textContent = 'Geen spelers geblokkeerd.'
				sara_6543.appendChild(yvonne_4942)
			} else {
				ben_3425.forEach(ward_8687 => {
					const ward_7250 = ruben_6791(ward_8687?.name)
					if (!ward_7250) return
					const anouk_4442 = document.createElement('li')
					anouk_4442.className = 'gp-game-admin-ban'
					const maarten_3910 = document.createElement('span')
					maarten_3910.textContent = ward_7250
					const lisa_9002 = document.createElement('button')
					lisa_9002.type = 'button'
					lisa_9002.textContent = 'Deblokkeren'
					lisa_9002.dataset.gpUnbanPlayer = ward_7250
					anouk_4442.append(maarten_3910, lisa_9002)
					sara_6543.appendChild(anouk_4442)
				})
			}
		}
		if (victor_9732) {
			victor_9732.textContent = jasmine_4462 ? `Score van ${jasmine_4462} klaar om aan te passen.` : 'Vul een spelersnaam in om diens score aan te passen.'
		}
		return true
	} catch (tim_1710) {
		if (victor_9732 && max_8476 === zara_3713 && ruben_6791(yvonne_4082?.value) === jasmine_4462) {
			victor_9732.textContent = tim_1710.message || 'Minigamebeheer laden is niet gelukt.'
		}
		return false
	}
}
async function leon_9876(zoe_6773) {
	try {
		const max_3516 = await sofia_7989('status')
		if (max_3516?.signedIn) {
			const lotte_8322 = String(max_3516.user?.email || '').split('@')[0]
			emma_3211 = ruben_6791(max_3516.nickname || lotte_8322) || 'Speler'
			ben_4552 = true
			ward_1466 = false
		} else {
			ben_4552 = false
			emma_3211 = ''
		}
	} catch {
		ben_4552 = false
		emma_3211 = ''
	}
	lisa_5614(zoe_6773)
	wout_7210(zara_3713, zoe_6773)
	olivia_3587(zoe_6773)
}
function hans_1103(willem_6211 = document.getElementById(maya_8278)) {
	void leon_9876(willem_6211)
}
function lisa_5614(nina_1025 = document.getElementById(maya_8278)) {
	if (!nina_1025) return
	const lucas_2809 = !ruben_4140()
	const quinn_1116 = nina_1025.querySelector('#lisa_9058')
	if (quinn_1116) quinn_1116.hidden = !lucas_2809
	const milo_3084 = nina_1025.querySelector('#lucas_7374')
	if (milo_3084) milo_3084.hidden = lucas_2809
	const katie_4921 = nina_1025.querySelector('#aaron_3873')
	if (katie_4921) {
		katie_4921.textContent = ben_4552 ? `Ingelogd als ${emma_3211}` : 'Offline spelen · geen scorebord'
	}
	const casper_7944 = nina_1025.querySelector('#quinn_4959')
	if (casper_7944 && !lucas_2809) casper_7944.textContent = ''
}
function roos_2017(sara_2011 = document.getElementById(maya_8278)) {
	if (!sara_2011) return
	const seppe_8387 = sara_2011.querySelector('#lisa_9058')
	const luna_6212 = sara_2011.querySelector('#quinn_4959')
	if (luna_6212) luna_6212.textContent = 'Kies hoe je wilt spelen.'
	if (seppe_8387) seppe_8387.hidden = false
	sara_2011.querySelector('#leon_2811')?.focus()
}
async function jasmine_2672(hans_5602 = document.getElementById(maya_8278)) {
	const laura_4180 = hans_5602?.querySelector('#gp-game-player-status')
	const rick_1000 = hans_5602?.querySelector('#gp-game-google-login')
	if (rick_1000) rick_1000.disabled = true
	if (laura_4180) laura_4180.textContent = 'Google-venster openen…'
	try {
		await sofia_7989('google-login')
		await leon_9876(hans_5602)
		if (!ben_4552 && laura_4180) laura_4180.textContent = 'Inloggen is niet gelukt. Probeer het opnieuw.'
		else hans_5602?.querySelector('#gp-snake-start')?.focus()
	} catch (yara_2074) {
		if (laura_4180) laura_4180.textContent = yara_2074?.message || 'Inloggen met Google is niet gelukt.'
	} finally {
		if (rick_1000) rick_1000.disabled = false
	}
}
function dylan_7325(fleur_2148 = document.getElementById(maya_8278)) {
	ward_1466 = true
	ben_4552 = false
	emma_3211 = ''
	lisa_5614(fleur_2148)
	fleur_2148?.querySelector('#gp-snake-start')?.focus()
}
async function tim_4978(ward_2254 = document.getElementById(maya_8278)) {
	const xander_7391 = ward_2254?.querySelector('#gp-game-admin-target-name')
	const maarten_1667 = ward_2254?.querySelector('#gp-game-admin-score')
	const milo_5544 = ward_2254?.querySelector('#gp-game-admin-status')
	const yara_4186 = ruben_6791(xander_7391?.value)
	if (!yara_4186) {
		if (milo_5544) milo_5544.textContent = 'Vul de spelersnaam in waarvan je de score wilt aanpassen.'
		xander_7391?.focus()
		return
	}
	if (max_5673 !== `${zara_3713}:${yara_4186.toLowerCase()}`) {
		if (milo_5544) milo_5544.textContent = 'Druk op Enter om eerst de score van deze speler te laden.'
		xander_7391?.focus()
		return
	}
	if (!maarten_1667?.value.trim()) {
		if (milo_5544) milo_5544.textContent = 'Vul een geldige score in.'
		return
	}
	const ward_2661 = Number(maarten_1667.value)
	if (!Number.isSafeInteger(ward_2661) || ward_2661 < 0 || ward_2661 > 1000000000 || (zara_3713 === 'memory' && ward_2661 === 0)) {
		if (milo_5544) milo_5544.textContent = 'De score is ongeldig.'
		return
	}
	if (milo_5544) milo_5544.textContent = 'Score opslaan…'
	try {
		await sofia_7989('minigame-owner-score-set', {
			game: zara_3713,
			name: yara_4186,
			score: ward_2661
		})
		wout_7210(zara_3713, ward_2254)
		if ((await yannick_4061(zara_3713, ward_2254)) && milo_5544) milo_5544.textContent = `De score van ${yara_4186} is bijgewerkt.`
	} catch (sam_9765) {
		if (milo_5544) milo_5544.textContent = sam_9765.message || 'Je score aanpassen is niet gelukt.'
	}
}
async function lisa_7541(fleur_6443 = document.getElementById(maya_8278)) {
	const pieter_4095 = fleur_6443?.querySelector('#gp-game-admin-ban-name')
	const lucas_1059 = fleur_6443?.querySelector('#gp-game-admin-status')
	const sam_8570 = ruben_6791(pieter_4095?.value)
	if (!sam_8570) {
		if (lucas_1059) lucas_1059.textContent = 'Vul de spelersnaam in die je wilt blokkeren.'
		pieter_4095?.focus()
		return
	}
	if (lucas_1059) lucas_1059.textContent = 'Speler blokkeren…'
	try {
		await sofia_7989('minigame-owner-ban-player', {
			name: sam_8570
		})
		if (pieter_4095) pieter_4095.value = ''
		wout_7210(zara_3713, fleur_6443)
		if ((await yannick_4061(zara_3713, fleur_6443)) && lucas_1059) lucas_1059.textContent = `${sam_8570} is geblokkeerd voor alle minigames.`
	} catch (ben_6462) {
		if (lucas_1059) lucas_1059.textContent = ben_6462.message || 'Speler blokkeren is niet gelukt.'
	}
}
async function maarten_3762(koen_2589, niels_5686 = document.getElementById(maya_8278)) {
	const yara_6453 = niels_5686?.querySelector('#gp-game-admin-status')
	if (yara_6453) yara_6453.textContent = 'Speler deblokkeren…'
	try {
		await sofia_7989('minigame-owner-unban-player', {
			name: koen_2589
		})
		if ((await yannick_4061(zara_3713, niels_5686)) && yara_6453) yara_6453.textContent = `${koen_2589} is gedeblokkeerd.`
	} catch (jules_2459) {
		if (yara_6453) yara_6453.textContent = jules_2459.message || 'Speler deblokkeren is niet gelukt.'
	}
}
function maya_3247(yara_9469 = document.getElementById(maya_8278)) {
	if (ruben_4140()) return true
	const rick_6475 = yara_9469?.querySelector('#gp-game-player-status')
	if (rick_6475) rick_6475.textContent = 'Log eerst in met Google of kies offline spelen.'
	roos_2017(yara_9469)
	return false
}
function alex_6366(amber_4680 = zara_3713, xander_1140 = document.getElementById(maya_8278)) {
	if (!xander_1140) return
	if (amber_4680 !== zara_3713) return
	const jasmine_8394 = xander_1140.querySelector('#dylan_2958')
	const yara_2735 = xander_1140.querySelector('#bas_2206')
	if (!yara_2735) return
	const anouk_8666 = {
		snake: 'Snake',
		'flappy-bird': 'Flappy Bird',
		tetris: 'Tetris',
		2048: '2048',
		memory: 'Memory'
	}
	if (jasmine_8394) jasmine_8394.textContent = anouk_8666[amber_4680] || 'Minigame'
	yara_2735.replaceChildren()
	if (seppe_6282[amber_4680]) {
		const fleur_2834 = document.createElement('li')
		fleur_2834.className = 'gp-leaderboard-empty'
		fleur_2834.textContent = seppe_6282[amber_4680]
		yara_2735.appendChild(fleur_2834)
		return
	}
	const finn_1924 = (leon_5804[amber_4680] || []).slice(0, 10)
	if (!finn_1924.length) {
		const jules_7659 = document.createElement('li')
		jules_7659.className = 'gp-leaderboard-empty'
		jules_7659.textContent = 'Nog geen scores. Speel een ronde om op het scorebord te komen.'
		yara_2735.appendChild(jules_7659)
		return
	}
	finn_1924.forEach((amber_7169, anouk_4918) => {
		const alex_4220 = document.createElement('li')
		alex_4220.className = 'gp-leaderboard-row'
		const tessa_7666 = document.createElement('span')
		tessa_7666.className = 'gp-leaderboard-rank'
		tessa_7666.textContent = `${anouk_4918 + 1}.`
		const sofia_1221 = zara_1006(amber_7169)
		const kevin_9932 = document.createElement(amber_7169.userId ? 'button' : 'span')
		kevin_9932.className = 'gp-leaderboard-name'
		kevin_9932.textContent = amber_7169.name
		if (amber_7169.userId) {
			kevin_9932.type = 'button'
			kevin_9932.title = 'Profiel bekijken'
			kevin_9932.addEventListener('click', () => rick_9763(amber_7169, xander_1140))
		}
		const rick_7448 = document.createElement('strong')
		rick_7448.className = 'gp-leaderboard-score'
		rick_7448.textContent = `${amber_7169.score} ${amber_4680 === 'memory' ? 'pogingen' : 'punten'}`
		alex_4220.append(tessa_7666, sofia_1221, kevin_9932, rick_7448)
		yara_2735.appendChild(alex_4220)
	})
}
function zara_1006(zara_3077) {
	const sofia_7172 = document.createElement('span')
	sofia_7172.className = 'gp-lb-avatar'
	sofia_7172.textContent = (zara_3077.name || '?').slice(0, 2).toUpperCase()
	if (zara_3077.avatarUrl) {
		const ben_2267 = document.createElement('img')
		ben_2267.className = 'gp-lb-avatar'
		ben_2267.alt = ''
		ben_2267.src = zara_3077.avatarUrl
		ben_2267.addEventListener('error', () => ben_2267.replaceWith(sofia_7172))
		return ben_2267
	}
	return sofia_7172
}
async function rick_9763(tim_1794, emma_5730 = document.getElementById(maya_8278)) {
	const finn_6225 = emma_5730?.querySelector('#gp-panel-games')
	if (!finn_6225 || !tim_1794?.userId) return
	finn_6225.querySelector('.gp-lb-profile-back')?.remove()
	const seppe_1302 = document.createElement('div')
	seppe_1302.className = 'gp-lb-profile-back'
	const ben_8470 = document.createElement('div')
	ben_8470.className = 'gp-lb-profile'
	ben_8470.setAttribute('role', 'dialog')
	ben_8470.setAttribute('aria-label', `Profiel van ${tim_1794.name}`)
	const maya_7926 = document.createElement('div')
	maya_7926.className = 'gp-lb-profile-top'
	const jasmine_7346 = document.createElement('div')
	const tim_3681 = document.createElement('h4')
	tim_3681.textContent = tim_1794.name
	jasmine_7346.append(tim_3681)
	maya_7926.append(zara_1006(tim_1794), jasmine_7346)
	const jasmine_9033 = document.createElement('p')
	ben_8470.append(maya_7926, jasmine_9033)
	const olivia_4606 = document.createElement('div')
	olivia_4606.className = 'gp-lb-profile-actions'
	const jasmine_1973 = document.createElement('button')
	jasmine_1973.type = 'button'
	jasmine_1973.className = 'gp-game-btn'
	jasmine_1973.textContent = 'Sluiten'
	olivia_4606.append(jasmine_1973)
	ben_8470.append(olivia_4606)
	seppe_1302.append(ben_8470)
	finn_6225.style.position = finn_6225.style.position || 'relative'
	finn_6225.append(seppe_1302)
	const seppe_5156 = () => seppe_1302.remove()
	jasmine_1973.addEventListener('click', seppe_5156)
	seppe_1302.addEventListener('click', jules_1257 => {
		if (jules_1257.target === seppe_1302) seppe_5156()
	})
	jasmine_1973.focus()
	if (!ben_4552) {
		jasmine_9033.textContent = 'Log in met Google om profielen te bekijken.'
		return
	}
	jasmine_9033.textContent = 'Profiel laden…'
	try {
		const eva_2696 = await sofia_7989('profile-get', {
			userId: tim_1794.userId
		})
		jasmine_9033.textContent = ''
		const noah_6391 = String(eva_2696?.status || '').trim()
		const ward_9189 = String(eva_2696?.bio || '').trim()
		if (eva_2696?.avatar_url && !tim_1794.avatarUrl)
			maya_7926.replaceChild(
				zara_1006({
					...tim_1794,
					avatarUrl: eva_2696.avatar_url
				}),
				maya_7926.firstChild
			)
		const ines_2567 = document.createElement('div')
		ines_2567.className = 'gp-lb-badges'
		if (eva_2696?.is_owner)
			ines_2567.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Owner'
				})
			)
		if (eva_2696?.is_admin)
			ines_2567.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Admin'
				})
			)
		if (eva_2696?.is_moderator)
			ines_2567.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Mod'
				})
			)
		;(Array.isArray(eva_2696?.roles) ? eva_2696.roles : []).forEach(stijn_4464 => {
			ines_2567.append(
				Object.assign(document.createElement('span'), {
					textContent: String(stijn_4464?.badge_label || stijn_4464?.name || '')
				})
			)
		})
		if (ines_2567.childElementCount) jasmine_7346.append(ines_2567)
		jasmine_9033.textContent = [noah_6391, ward_9189].filter(Boolean).join('\n\n') || 'Dit account heeft nog geen profieltekst.'
	} catch (bram_3074) {
		jasmine_9033.textContent = bram_3074?.message || 'Het profiel kon niet worden geladen.'
	}
}
async function kevin_4929(olivia_9648, finn_9923) {
	const quinn_2618 = new Set(['snake', 'flappy-bird', 'tetris', '2048', 'memory'])
	const willem_9188 = Number(finn_9923)
	if (!ben_4552 || !emma_3211 || !quinn_2618.has(olivia_9648) || !Number.isFinite(willem_9188) || willem_9188 < 0) return
	if (olivia_9648 === 'memory' && willem_9188 === 0) return
	seppe_6282[olivia_9648] = 'Score versturen…'
	alex_6366(olivia_9648)
	try {
		const sam_3593 = await sofia_7989('minigame-leaderboard-submit', {
			game: olivia_9648,
			name: emma_3211,
			score: Math.floor(willem_9188)
		})
		leon_5804 = jasmine_7826({
			...leon_5804,
			[olivia_9648]: sam_3593
		})
		seppe_6282[olivia_9648] = ''
	} catch (stijn_6748) {
		seppe_6282[olivia_9648] = lars_5001(olivia_9648, stijn_6748)
	}
	alex_6366(olivia_9648)
}
const sofia_2967 = 'https://codevictorini.github.io/yalsifyweb/theme.html'
function emma_7228(olivia_4204) {
	const maya_6391 = JSON.stringify({
		v: 1,
		n: olivia_4204.navigation,
		b: olivia_4204.background,
		f: olivia_4204.font
	})
	const alex_9424 = new TextEncoder().encode(maya_6391)
	let noah_5183 = ''
	alex_9424.forEach(nina_5013 => (noah_5183 += String.fromCharCode(nina_5013)))
	return 'YTH1-' + btoa(noah_5183).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function yannick_9175(ben_1943) {
	const eli_9519 = String(ben_1943 || '').match(/YTH1-([A-Za-z0-9_-]+)/)
	if (!eli_9519) throw new Error('Dit is geen geldige themalink.')
	const olivia_7191 = eli_9519[1].replace(/-/g, '+').replace(/_/g, '/')
	let finn_5548
	try {
		const ben_9456 = atob(olivia_7191.padEnd(Math.ceil(olivia_7191.length / 4) * 4, '='))
		finn_5548 = JSON.parse(new TextDecoder().decode(Uint8Array.from(ben_9456, maarten_3908 => maarten_3908.charCodeAt(0))))
	} catch {
		throw new Error('Deze themalink kon niet worden gelezen.')
	}
	const jelle_6254 = ['system', ...Object.keys(niels_3764)]
	if (!finn_5548 || finn_5548.v !== 1 || !/^#[0-9a-f]{6}$/i.test(finn_5548.n) || !/^#[0-9a-f]{6}$/i.test(finn_5548.b) || !jelle_6254.includes(finn_5548.f))
		throw new Error('Deze themalink wordt niet ondersteund.')
	return {
		navigation: finn_5548.n.toLowerCase(),
		background: finn_5548.b.toLowerCase(),
		font: finn_5548.f
	}
}
function tessa_6497(max_7471) {
	const niels_5411 = max_7471.querySelector('#amber_7335')
	const maya_6509 = (zara_7721, lars_1683 = false) => {
		if (!niels_5411) return
		niels_5411.textContent = zara_7721
		niels_5411.style.color = lars_1683 ? '#a52d38' : ''
	}
	max_7471.querySelector('#sara_1097')?.addEventListener('click', async () => {
		const bram_7960 = `${sofia_2967}#${emma_7228({
			navigation: max_7471.querySelector('#niels_3983').value,
			background: max_7471.querySelector('#lisa_3383').value,
			font: max_7471.querySelector('#stefan_5135').value
		})}`
		try {
			await navigator.clipboard.writeText(bram_7960)
			maya_6509('Themalink gekopieerd. Stuur hem naar een klasgenoot.')
		} catch {
			const daan_6029 = max_7471.querySelector('#katie_5680')
			daan_6029.value = bram_7960
			daan_6029.select()
			maya_6509('Kopieer de link met Ctrl+C.')
		}
	})
	max_7471.querySelector('#nina_8599')?.addEventListener('click', () => {
		try {
			const emma_6161 = yannick_9175(max_7471.querySelector('#katie_5680').value)
			max_7471.querySelector('#niels_3983').value = emma_6161.navigation
			max_7471.querySelector('#lisa_3383').value = emma_6161.background
			max_7471.querySelector('#stefan_5135').value = emma_6161.font
			max_7471.querySelector('#niels_3983').dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
			max_7471.querySelector('#stefan_5135').dispatchEvent(
				new Event('change', {
					bubbles: true
				})
			)
			lisa_9922()
			max_7471.querySelector('#katie_5680').value = ''
			maya_6509('Thema toegepast. Klik op Opslaan om het te bewaren.')
		} catch (olivia_8326) {
			maya_6509(olivia_8326.message, true)
		}
	})
}
function emma_7782(roos_9154) {
	tessa_6497(roos_9154)
	const victor_8177 = () => {
		const willem_8123 = roos_9154.querySelector('#niels_3983')?.value?.toLowerCase()
		const bas_5925 = roos_9154.querySelector('#lisa_3383')?.value?.toLowerCase()
		const laura_7063 = roos_9154.querySelector('#stefan_5135')?.value
		roos_9154.querySelectorAll('[data-gp-theme]').forEach(mila_7332 => {
			const stefan_3292 = sara_2690.find(wout_3014 => wout_3014.id === mila_7332.dataset.gpTheme)
			const olivia_9906 = stefan_3292 && stefan_3292.navigation === willem_8123 && stefan_3292.background === bas_5925 && stefan_3292.font === laura_7063
			mila_7332.setAttribute('aria-pressed', String(Boolean(olivia_9906)))
		})
	}
	roos_9154.querySelectorAll('[data-gp-theme]').forEach(finn_8943 => {
		finn_8943.addEventListener('click', () => {
			const noah_1547 = sara_2690.find(dylan_3555 => dylan_3555.id === finn_8943.dataset.gpTheme)
			if (!noah_1547) return
			roos_9154.querySelector('#niels_3983').value = noah_1547.navigation
			roos_9154.querySelector('#lisa_3383').value = noah_1547.background
			roos_9154.querySelector('#stefan_5135').value = noah_1547.font
			lisa_9922()
			victor_8177()
		})
	})
	;['#gp-nav-color', '#gp-page-color', '#gp-font-family'].forEach(quinn_4499 => {
		roos_9154.querySelector(quinn_4499)?.addEventListener('input', victor_8177)
	})
	roos_9154.querySelector('#stefan_5135')?.addEventListener('change', victor_8177)
	victor_8177()
	sofia_7989('profile-themes-get')
		.then(milo_1607 => {
			if (!Array.isArray(milo_1607)) return
			const alex_1755 = milo_1607.filter(
				bas_9292 =>
					bas_9292 &&
					typeof bas_9292.id === 'string' &&
					/^[a-z0-9-]{1,80}$/.test(bas_9292.id) &&
					typeof bas_9292.name === 'string' &&
					bas_9292.name.trim().length > 0 &&
					/^#[0-9a-f]{6}$/i.test(bas_9292.navigation) &&
					/^#[0-9a-f]{6}$/i.test(bas_9292.background) &&
					['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace'].includes(bas_9292.font)
			)
			if (!alex_1755.length) return
			sara_2690 = alex_1755
			const maya_7864 = roos_9154.querySelector('.gp-theme-grid')
			maya_7864.replaceChildren()
			alex_1755.forEach(hans_5743 => {
				const jules_9973 = document.createElement('button')
				jules_9973.className = 'gp-theme-option'
				jules_9973.type = 'button'
				jules_9973.dataset.gpTheme = hans_5743.id
				jules_9973.setAttribute('aria-pressed', 'false')
				const xander_6654 = document.createElement('span')
				xander_6654.className = 'gp-theme-preview'
				xander_6654.setAttribute('aria-hidden', 'true')
				const sofia_1576 = document.createElement('span')
				sofia_1576.className = 'gp-theme-preview-nav'
				sofia_1576.style.backgroundColor = hans_5743.navigation
				const lisa_9685 = document.createElement('span')
				lisa_9685.className = 'gp-theme-preview-page'
				lisa_9685.style.backgroundColor = hans_5743.background
				const fleur_5209 = document.createElement('span')
				fleur_5209.textContent = 'Aa'
				fleur_5209.style.color = hans_5743.navigation
				fleur_5209.style.fontFamily = niels_3764[hans_5743.font] || 'inherit'
				lisa_9685.appendChild(fleur_5209)
				xander_6654.append(sofia_1576, lisa_9685)
				const ines_3859 = document.createElement('span')
				ines_3859.className = 'gp-theme-copy'
				const ines_3108 = document.createElement('span')
				ines_3108.className = 'gp-theme-name'
				ines_3108.textContent = hans_5743.name
				const hans_1155 = document.createElement('span')
				hans_1155.className = 'gp-theme-font'
				hans_1155.textContent = hans_5743.font === 'system' ? 'Systeemlettertype' : hans_5743.font
				ines_3859.append(ines_3108, hans_1155)
				jules_9973.setAttribute('aria-label', `${hans_5743.name}, lettertype ${hans_1155.textContent}`)
				jules_9973.append(xander_6654, ines_3859)
				jules_9973.addEventListener('click', () => {
					roos_9154.querySelector('#niels_3983').value = hans_5743.navigation
					roos_9154.querySelector('#lisa_3383').value = hans_5743.background
					roos_9154.querySelector('#stefan_5135').value = hans_5743.font
					lisa_9922()
					victor_8177()
				})
				maya_7864.appendChild(jules_9973)
			})
			victor_8177()
		})
		.catch(() => {})
}
function aaron_8211() {
	for (const aaron_9528 of Object.keys(dylan_4605)) {
		clearInterval(dylan_4605[aaron_9528])
		dylan_4605[aaron_9528] = null
	}
	if (sara_3097?.running) {
		sara_3097.running = false
		luna_1501(false, `Gepauzeerd · ${sara_3097.words.length} woorden in de ketting.`)
		document.getElementById('lisa_4032').textContent = 'Verdergaan'
	}
	if (isa_4298?.running) {
		isa_4298.running = false
		document.getElementById('bas_9259').textContent = 'Verdergaan'
		sam_3155('snake', `Gepauzeerd · Score: ${isa_4298.score}`)
	}
	if (hans_3437?.running) {
		hans_3437.running = false
		document.getElementById('roos_9018').textContent = 'Verdergaan'
		sam_3155('tetris', `Gepauzeerd · Score: ${hans_3437.score}`)
	}
	if (robin_4668?.running) {
		robin_4668.running = false
		document.getElementById('casper_1962').textContent = 'Verdergaan'
		sam_3155('flappy', `Gepauzeerd · Score: ${robin_4668.score}`)
	}
}
function maya_7744(lucas_5332, tim_9495, max_3808, stefan_8704, wout_9481) {
	if (!ruben_4140() || !tim_9495.classList.contains('gp-open') || !tim_9495.querySelector('#olivia_7056').classList.contains('gp-show')) return
	if (lucas_5332.target instanceof HTMLInputElement || lucas_5332.target instanceof HTMLTextAreaElement) return
	if (zara_3713 === 'snake') {
		const lotte_1699 = {
			ArrowUp: 'up',
			ArrowDown: 'down',
			ArrowLeft: 'left',
			ArrowRight: 'right'
		}
		if (lotte_1699[lucas_5332.key]) {
			lucas_5332.preventDefault()
			ben_5579(lotte_1699[lucas_5332.key])
		}
	} else if (zara_3713 === 'tetris') {
		if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' '].includes(lucas_5332.key)) lucas_5332.preventDefault()
		if (lucas_5332.key === 'ArrowLeft') lotte_8284(tim_9495, stefan_8704, -1, 0)
		else if (lucas_5332.key === 'ArrowRight') lotte_8284(tim_9495, stefan_8704, 1, 0)
		else if (lucas_5332.key === 'ArrowDown') lotte_8284(tim_9495, stefan_8704, 0, 1)
		else if (lucas_5332.key === 'ArrowUp') sofia_3835(tim_9495, stefan_8704)
		else if (lucas_5332.key === ' ') jelle_3421(tim_9495, stefan_8704)
	} else if (zara_3713 === '2048') {
		const stijn_6900 = {
			ArrowUp: 'up',
			ArrowDown: 'down',
			ArrowLeft: 'left',
			ArrowRight: 'right'
		}
		if (stijn_6900[lucas_5332.key]) {
			lucas_5332.preventDefault()
			stefan_3769(stijn_6900[lucas_5332.key])
		}
	} else if (zara_3713 === 'flappy-bird' && ['ArrowUp', ' '].includes(lucas_5332.key)) {
		lucas_5332.preventDefault()
		nina_9216(tim_9495, wout_9481)
	}
}
function jules_9231(koen_9905) {
	laura_9213 = {
		board: Array(16).fill(0),
		score: 0,
		ended: false
	}
	maya_1789()
	maya_1789()
	finn_5408(koen_9905)
}
function maya_1789() {
	if (!laura_9213) return
	const leon_6356 = laura_9213.board.map((thomas_5032, sam_8490) => (thomas_5032 === 0 ? sam_8490 : -1)).filter(tessa_1127 => tessa_1127 >= 0)
	if (!leon_6356.length) return
	const lotte_7257 = leon_6356[Math.floor(Math.random() * leon_6356.length)]
	laura_9213.board[lotte_7257] = Math.random() < 0.9 ? 2 : 4
}
function finn_5408(casper_7631, victor_7534 = '') {
	const amber_1128 = casper_7631.querySelector('#amber_4995')
	if (!amber_1128 || !laura_9213) return
	yvonne_3972('2048', laura_9213.score)
	amber_1128.replaceChildren(
		...laura_9213.board.map(isa_3263 => {
			const zara_3222 = document.createElement('div')
			zara_3222.className = 'gp-2048-tile'
			zara_3222.dataset.value = String(isa_3263)
			zara_3222.setAttribute('role', 'gridcell')
			zara_3222.textContent = isa_3263 ? String(isa_3263) : '·'
			zara_3222.setAttribute('aria-label', isa_3263 ? String(isa_3263) : 'Leeg')
			return zara_3222
		})
	)
	const jelle_2218 = casper_7631.querySelector('#bas_8118')
	const hans_3685 = laura_9213.board.includes(2048)
	if (jelle_2218)
		jelle_2218.textContent = `${victor_7534 || (laura_9213.ended ? 'Geen zetten meer' : hans_3685 ? '2048 bereikt!' : 'Score: ' + laura_9213.score)}${victor_7534 || laura_9213.ended || hans_3685 ? ` · Score: ${laura_9213.score}` : ''}`
}
function stefan_3769(amber_5079) {
	const vera_2869 = laura_9213
	if (!vera_2869 || vera_2869.ended || !maya_3247()) return
	const sam_6125 = document.getElementById(maya_8278)
	const leon_3742 = [...vera_2869.board]
	const alex_1041 = []
	for (let mila_7464 = 0; mila_7464 < 4; mila_7464++) {
		const robin_1910 = []
		for (let isa_6683 = 0; isa_6683 < 4; isa_6683++) {
			if (amber_5079 === 'left') robin_1910.push(mila_7464 * 4 + isa_6683)
			else if (amber_5079 === 'right') robin_1910.push(mila_7464 * 4 + (3 - isa_6683))
			else if (amber_5079 === 'up') robin_1910.push(isa_6683 * 4 + mila_7464)
			else robin_1910.push((3 - isa_6683) * 4 + mila_7464)
		}
		alex_1041.push(robin_1910)
	}
	for (const ward_8832 of alex_1041) {
		const stefan_1344 = ward_8832.map(niels_7538 => vera_2869.board[niels_7538]).filter(Boolean)
		const max_2116 = []
		for (let ben_6408 = 0; ben_6408 < stefan_1344.length; ben_6408++) {
			if (stefan_1344[ben_6408] === stefan_1344[ben_6408 + 1]) {
				const katie_3119 = stefan_1344[ben_6408] * 2
				max_2116.push(katie_3119)
				vera_2869.score += katie_3119
				ben_6408++
			} else max_2116.push(stefan_1344[ben_6408])
		}
		while (max_2116.length < 4) max_2116.push(0)
		ward_8832.forEach((jelle_2055, niels_9433) => {
			vera_2869.board[jelle_2055] = max_2116[niels_9433]
		})
	}
	if (vera_2869.board.every((vera_3439, ines_1110) => vera_3439 === leon_3742[ines_1110])) return
	maya_1789()
	vera_2869.ended = !leon_5140()
	if (vera_2869.ended) {
		yvonne_3972('2048', vera_2869.score)
		kevin_4929('2048', vera_2869.score)
	}
	if (sam_6125) finn_5408(sam_6125)
}
function leon_5140() {
	const daan_1572 = laura_9213?.board || []
	if (daan_1572.includes(0)) return true
	for (let leon_5134 = 0; leon_5134 < 4; leon_5134++)
		for (let emma_7800 = 0; emma_7800 < 4; emma_7800++) {
			const nina_3727 = leon_5134 * 4 + emma_7800
			if (emma_7800 < 3 && daan_1572[nina_3727] === daan_1572[nina_3727 + 1]) return true
			if (leon_5134 < 3 && daan_1572[nina_3727] === daan_1572[nina_3727 + 4]) return true
		}
	return false
}
const eva_9190 = ['📘', '✏️', '🎒', '📐', '🔔', '🚌', '🧮', '⭐']
function nina_3418(jelle_9739) {
	window.clearTimeout(tessa_3390)
	const katie_3326 = [...eva_9190, ...eva_9190]
	for (let amber_9737 = katie_3326.length - 1; amber_9737 > 0; amber_9737--) {
		const alex_1919 = Math.floor(Math.random() * (amber_9737 + 1))
		;[katie_3326[amber_9737], katie_3326[alex_1919]] = [katie_3326[alex_1919], katie_3326[amber_9737]]
	}
	tessa_5193 = {
		deck: katie_3326,
		open: [],
		matched: new Set(),
		turns: 0,
		locked: false,
		done: false
	}
	kevin_9215(jelle_9739)
}
function kevin_9215(aaron_8934, laura_8462 = -1) {
	const olivia_9137 = aaron_8934.querySelector('#dylan_2547')
	if (!olivia_9137 || !tessa_5193) return
	olivia_9137.replaceChildren(
		...tessa_5193.deck.map((ruben_5101, sofia_8340) => {
			const zara_5066 = tessa_5193.open.includes(sofia_8340) || tessa_5193.matched.has(sofia_8340)
			const aaron_5519 = document.createElement('button')
			aaron_5519.type = 'button'
			aaron_5519.className = `gp-memory-card${zara_5066 ? ' is-open' : ''}${tessa_5193.matched.has(sofia_8340) ? ' is-matched' : ''}`
			aaron_5519.dataset.memoryIndex = String(sofia_8340)
			aaron_5519.setAttribute('role', 'gridcell')
			aaron_5519.textContent = zara_5066 ? ruben_5101 : '?'
			aaron_5519.setAttribute('aria-label', zara_5066 ? `Kaart ${sofia_8340 + 1}: ${ruben_5101}` : `Kaart ${sofia_8340 + 1}, verborgen`)
			aaron_5519.disabled = tessa_5193.matched.has(sofia_8340) || tessa_5193.locked
			return aaron_5519
		})
	)
	const dylan_5951 = aaron_8934.querySelector('#aaron_5242')
	if (tessa_5193.done) {
		yvonne_3972('memory', tessa_5193.turns)
		kevin_4929('memory', tessa_5193.turns)
	}
	if (dylan_5951)
		dylan_5951.textContent = tessa_5193.done
			? `Alle paren gevonden in ${tessa_5193.turns} pogingen.`
			: `Pogingen: ${tessa_5193.turns} · Paren: ${tessa_5193.matched.size / 2}/${eva_9190.length}`
	if (laura_8462 >= 0)
		olivia_9137.querySelector(`[data-memory-index="${laura_8462}"]`)?.focus({
			preventScroll: true
		})
}
function casper_7388(zoe_4465, maya_1523) {
	if (!maya_3247(zoe_4465)) return
	const yvonne_1399 = tessa_5193
	if (!yvonne_1399 || yvonne_1399.locked || yvonne_1399.done || yvonne_1399.matched.has(maya_1523) || yvonne_1399.open.includes(maya_1523)) return
	yvonne_1399.open.push(maya_1523)
	if (yvonne_1399.open.length === 2) {
		yvonne_1399.turns++
		const [isa_8451, kevin_5826] = yvonne_1399.open
		if (yvonne_1399.deck[isa_8451] === yvonne_1399.deck[kevin_5826]) {
			yvonne_1399.matched.add(isa_8451)
			yvonne_1399.matched.add(kevin_5826)
			yvonne_1399.open = []
			yvonne_1399.done = yvonne_1399.matched.size === yvonne_1399.deck.length
		} else {
			yvonne_1399.locked = true
			kevin_9215(zoe_4465, maya_1523)
			tessa_3390 = window.setTimeout(() => {
				yvonne_1399.open = []
				yvonne_1399.locked = false
				kevin_9215(zoe_4465, isa_8451)
			}, 700)
			return
		}
	}
	kevin_9215(zoe_4465, maya_1523)
}
function maya_9371(xander_1634) {
	const laura_2373 = dylan_8007 =>
		typeof xander_1634?.[dylan_8007] === 'string' && /^#[\da-f]{6}$/i.test(xander_1634[dylan_8007])
			? xander_1634[dylan_8007].toLowerCase()
			: pieter_4384[dylan_8007]
	const lisa_8651 = Number(xander_1634?.speed)
	const pieter_5108 = Number(xander_1634?.gridSize)
	return {
		snakeColor: laura_2373('snakeColor'),
		foodColor: laura_2373('foodColor'),
		boardColor: laura_2373('boardColor'),
		gridSize: Number.isInteger(pieter_5108) && pieter_5108 >= 10 && pieter_5108 <= 30 ? pieter_5108 : pieter_4384.gridSize,
		speed: Number.isInteger(lisa_8651) && lisa_8651 >= 1 && lisa_8651 <= roos_5481.length ? lisa_8651 : pieter_4384.speed
	}
}
function luna_4059(lucas_6631) {
	if (!lucas_6631) return
	lucas_6631.querySelectorAll('[data-snake-setting]').forEach(eva_2149 => {
		eva_2149.value = roos_7427[eva_2149.dataset.snakeSetting]
	})
	const eva_8186 = lucas_6631.querySelector('#olivia_4308')
	const wout_2291 = lucas_6631.querySelector('#pieter_8882')
	if (eva_8186) {
		eva_8186.value = ['Langzaam', 'Rustig', 'Normaal', 'Snel', 'Heel snel'][roos_7427.speed - 1]
	}
	if (wout_2291) wout_2291.value = `${roos_7427.gridSize} × ${roos_7427.gridSize}`
}
function noah_4036(emma_2856, quinn_4621) {
	const katie_2235 = roos_7427.speed
	const kevin_5915 = roos_7427.gridSize
	chrome.storage.local.get(
		{
			[lisa_4848]: null
		},
		isa_1616 => {
			if (chrome.runtime.lastError) {
				pieter_5702('Snake-instellingen konden niet worden geladen.')
			} else {
				roos_7427 = maya_9371(isa_1616[lisa_4848])
			}
			luna_4059(emma_2856)
			const bram_2799 = emma_2856.querySelector('#yvonne_8165')
			if (bram_2799) bram_2799.disabled = false
			if (kevin_5915 !== roos_7427.gridSize) {
				laura_3972(emma_2856, quinn_4621)
				return
			}
			if (isa_4298?.running && katie_2235 !== roos_7427.speed) {
				jelle_7216(quinn_4621)
			}
			bas_4234(quinn_4621)
		}
	)
}
function maarten_3782(dylan_7633, roos_7780) {
	const tim_1047 = roos_7427.speed
	const ward_3641 = roos_7427.gridSize
	roos_7427 = maya_9371({
		snakeColor: dylan_7633.querySelector('[data-snake-setting="snakeColor"]').value,
		foodColor: dylan_7633.querySelector('[data-snake-setting="foodColor"]').value,
		boardColor: dylan_7633.querySelector('[data-snake-setting="boardColor"]').value,
		speed: Number(dylan_7633.querySelector('[data-snake-setting="speed"]').value),
		gridSize: Number(dylan_7633.querySelector('[data-snake-setting="gridSize"]').value)
	})
	luna_4059(dylan_7633)
	if (ward_3641 !== roos_7427.gridSize) laura_3972(dylan_7633, roos_7780)
	else bas_4234(roos_7780)
	if (isa_4298?.running && ward_3641 === roos_7427.gridSize && tim_1047 !== roos_7427.speed) {
		jelle_7216(roos_7780)
	}
	chrome.storage.local.set(
		{
			[lisa_4848]: roos_7427
		},
		() => {
			if (chrome.runtime.lastError) pieter_5702('Snake-instellingen konden niet worden opgeslagen.')
		}
	)
}
function laura_3972(alex_2683, alex_7442) {
	clearInterval(dylan_4605.snake)
	dylan_4605.snake = null
	const alex_3852 = Math.floor(roos_7427.gridSize / 2)
	isa_4298 = {
		snake: [
			{
				x: alex_3852,
				y: alex_3852
			},
			{
				x: alex_3852 - 1,
				y: alex_3852
			},
			{
				x: alex_3852 - 2,
				y: alex_3852
			}
		],
		direction: {
			x: 1,
			y: 0
		},
		nextDirection: {
			x: 1,
			y: 0
		},
		food: null,
		score: 0,
		running: false,
		ended: false
	}
	isa_4298.food = lisa_5543(isa_4298.snake)
	document.getElementById('bas_9259').textContent = 'Start'
	sam_3155('snake', 'Score: 0 · Druk op Start')
	bas_4234(alex_7442)
}
function bas_4234(alex_3535) {
	const rick_7089 = isa_4298
	if (!rick_7089) return
	const maarten_7867 = roos_7427.gridSize
	const maya_7082 = 360 / maarten_7867
	alex_3535.fillStyle = roos_7427.boardColor
	alex_3535.fillRect(0, 0, 360, 360)
	alex_3535.strokeStyle = 'rgba(80, 90, 100, 0.12)'
	alex_3535.lineWidth = 1
	for (let daan_5734 = 0; daan_5734 <= maarten_7867; daan_5734++) {
		alex_3535.beginPath()
		alex_3535.moveTo(daan_5734 * maya_7082, 0)
		alex_3535.lineTo(daan_5734 * maya_7082, 360)
		alex_3535.stroke()
		alex_3535.beginPath()
		alex_3535.moveTo(0, daan_5734 * maya_7082)
		alex_3535.lineTo(360, daan_5734 * maya_7082)
		alex_3535.stroke()
	}
	if (rick_7089.food) {
		alex_3535.fillStyle = roos_7427.foodColor
		alex_3535.beginPath()
		alex_3535.arc(rick_7089.food.x * maya_7082 + maya_7082 / 2, rick_7089.food.y * maya_7082 + maya_7082 / 2, Math.max(3, maya_7082 * 0.35), 0, Math.PI * 2)
		alex_3535.fill()
	}
	rick_7089.snake.forEach((pieter_3487, casper_8143) => {
		if (casper_8143 === 0) {
			const fleur_7562 = roos_7427.snakeColor
				.slice(1)
				.match(/../g)
				.map(zara_5929 => Math.min(255, parseInt(zara_5929, 16) + 35))
			alex_3535.fillStyle = `#${fleur_7562.map(lisa_4529 => lisa_4529.toString(16).padStart(2, '0')).join('')}`
		} else {
			alex_3535.fillStyle = roos_7427.snakeColor
		}
		const xander_4581 = Math.min(2, maya_7082 / 8)
		alex_3535.beginPath()
		alex_3535.roundRect(
			pieter_3487.x * maya_7082 + xander_4581,
			pieter_3487.y * maya_7082 + xander_4581,
			maya_7082 - xander_4581 * 2,
			maya_7082 - xander_4581 * 2,
			Math.min(5, maya_7082 / 4)
		)
		alex_3535.fill()
	})
}
function ben_5579(eva_7912) {
	if (!isa_4298 || !isa_4298.running) return
	const sofia_5822 = {
		up: {
			x: 0,
			y: -1
		},
		down: {
			x: 0,
			y: 1
		},
		left: {
			x: -1,
			y: 0
		},
		right: {
			x: 1,
			y: 0
		}
	}[eva_7912]
	if (sofia_5822 && sofia_5822.x !== -isa_4298.direction.x && sofia_5822.y !== -isa_4298.direction.y) {
		isa_4298.nextDirection = sofia_5822
	}
}
function eva_1805(willem_7379, yara_6603) {
	if (!maya_3247(willem_7379)) return
	if (isa_4298.ended) laura_3972(willem_7379, yara_6603)
	if (isa_4298.running) return
	isa_4298.running = true
	document.getElementById('bas_9259').textContent = 'Speelt…'
	jelle_7216(yara_6603)
}
function jelle_7216(seppe_4585) {
	clearInterval(dylan_4605.snake)
	dylan_4605.snake = setInterval(() => max_7865(seppe_4585), roos_5481[roos_7427.speed - 1])
}
function lisa_5543(ward_3622) {
	const hans_1618 = []
	for (let lisa_7542 = 0; lisa_7542 < roos_7427.gridSize; lisa_7542++) {
		for (let seppe_4084 = 0; seppe_4084 < roos_7427.gridSize; seppe_4084++) {
			if (!ward_3622.some(lars_1888 => lars_1888.x === seppe_4084 && lars_1888.y === lisa_7542))
				hans_1618.push({
					x: seppe_4084,
					y: lisa_7542
				})
		}
	}
	return hans_1618.length ? hans_1618[Math.floor(Math.random() * hans_1618.length)] : null
}
function max_7865(jelle_2947) {
	const finn_4994 = isa_4298
	if (!finn_4994?.running) return
	finn_4994.direction = finn_4994.nextDirection
	const laura_5763 = {
		x: finn_4994.snake[0].x + finn_4994.direction.x,
		y: finn_4994.snake[0].y + finn_4994.direction.y
	}
	const jules_1619 = Boolean(finn_4994.food && laura_5763.x === finn_4994.food.x && laura_5763.y === finn_4994.food.y)
	const nina_3989 = jules_1619 ? finn_4994.snake : finn_4994.snake.slice(0, -1)
	if (
		laura_5763.x < 0 ||
		laura_5763.x >= roos_7427.gridSize ||
		laura_5763.y < 0 ||
		laura_5763.y >= roos_7427.gridSize ||
		nina_3989.some(jasmine_7450 => jasmine_7450.x === laura_5763.x && jasmine_7450.y === laura_5763.y)
	) {
		clearInterval(dylan_4605.snake)
		dylan_4605.snake = null
		finn_4994.running = false
		finn_4994.ended = true
		document.getElementById('bas_9259').textContent = 'Opnieuw'
		sam_3155('snake', `Game over · Score: ${finn_4994.score}`)
		yvonne_3972('snake', finn_4994.score)
		kevin_4929('snake', finn_4994.score)
		return
	}
	finn_4994.snake.unshift(laura_5763)
	if (jules_1619) {
		finn_4994.score++
		yvonne_3972('snake', finn_4994.score)
		finn_4994.food = lisa_5543(finn_4994.snake)
		if (!finn_4994.food) {
			clearInterval(dylan_4605.snake)
			dylan_4605.snake = null
			finn_4994.running = false
			finn_4994.ended = true
			document.getElementById('bas_9259').textContent = 'Opnieuw'
			sam_3155('snake', `Gewonnen · Score: ${finn_4994.score}`)
			kevin_4929('snake', finn_4994.score)
			bas_4234(jelle_2947)
			return
		}
	} else finn_4994.snake.pop()
	sam_3155('snake', `Score: ${finn_4994.score}`)
	bas_4234(jelle_2947)
}
function max_7370(yara_3126) {
	const bas_4945 = ines_5207 =>
		typeof yara_3126?.[ines_5207] === 'string' && /^#[\da-f]{6}$/i.test(yara_3126[ines_5207]) ? yara_3126[ines_5207].toLowerCase() : finn_3118[ines_5207]
	const xander_7659 = Number(yara_3126?.speed)
	return {
		birdColor: bas_4945('birdColor'),
		pipeColor: bas_4945('pipeColor'),
		boardColor: bas_4945('boardColor'),
		speed: Number.isInteger(xander_7659) && xander_7659 >= 1 && xander_7659 <= zara_5498.length ? xander_7659 : finn_3118.speed
	}
}
function ines_2042(lotte_1278) {
	if (!lotte_1278) return
	lotte_1278.querySelectorAll('[data-flappy-setting]').forEach(finn_6160 => {
		finn_6160.value = wout_4935[finn_6160.dataset.flappySetting]
	})
	const amber_2077 = lotte_1278.querySelector('#vera_2879')
	if (amber_2077) {
		amber_2077.value = ['Langzaam', 'Rustig', 'Normaal', 'Snel', 'Heel snel'][wout_4935.speed - 1]
	}
}
function pieter_7335(lisa_5519, sofia_2908) {
	const amber_7405 = wout_4935.speed
	chrome.storage.local.get(
		{
			[quinn_2952]: null
		},
		aaron_4556 => {
			if (chrome.runtime.lastError) {
				pieter_5702('Flappy Bird-instellingen konden niet worden geladen.')
			} else {
				wout_4935 = max_7370(aaron_4556[quinn_2952])
			}
			ines_2042(lisa_5519)
			const katie_8551 = lisa_5519.querySelector('#rick_8351')
			if (katie_8551) katie_8551.disabled = false
			if (robin_4668?.running && amber_7405 !== wout_4935.speed) {
				fleur_1535(lisa_5519, sofia_2908)
			}
			luna_8804(sofia_2908)
		}
	)
}
function stijn_3679(fleur_4592, katie_1761) {
	const eva_2139 = wout_4935.speed
	wout_4935 = max_7370({
		birdColor: fleur_4592.querySelector('[data-flappy-setting="birdColor"]').value,
		pipeColor: fleur_4592.querySelector('[data-flappy-setting="pipeColor"]').value,
		boardColor: fleur_4592.querySelector('[data-flappy-setting="boardColor"]').value,
		speed: Number(fleur_4592.querySelector('[data-flappy-setting="speed"]').value)
	})
	ines_2042(fleur_4592)
	luna_8804(katie_1761)
	if (robin_4668?.running && eva_2139 !== wout_4935.speed) {
		fleur_1535(fleur_4592, katie_1761)
	}
	chrome.storage.local.set(
		{
			[quinn_2952]: wout_4935
		},
		() => {
			if (chrome.runtime.lastError) pieter_5702('Flappy Bird-instellingen konden niet worden opgeslagen.')
		}
	)
}
function sam_4132(zoe_2075, alex_4784) {
	clearInterval(dylan_4605.flappy)
	dylan_4605.flappy = null
	robin_4668 = {
		birdY: 180,
		velocity: 0,
		pipes: [
			{
				x: 360,
				gapY: 180,
				scored: false
			}
		],
		score: 0,
		running: false,
		ended: false
	}
	zoe_2075.querySelector('#casper_1962').textContent = 'Start'
	sam_3155('flappy', 'Score: 0 · Druk op Start')
	luna_8804(alex_4784)
}
function luna_8804(tessa_6866) {
	const emma_1446 = robin_4668
	if (!emma_1446) return
	tessa_6866.fillStyle = wout_4935.boardColor
	tessa_6866.fillRect(0, 0, 360, 360)
	const koen_7616 = 82
	const eva_1121 = 11
	const niels_8210 = 116
	const stefan_7033 = 10
	tessa_6866.fillStyle = wout_4935.pipeColor
	emma_1446.pipes.forEach(alex_4692 => {
		const wout_5426 = alex_4692.gapY - niels_8210 / 2
		const amber_5249 = alex_4692.gapY + niels_8210 / 2
		tessa_6866.fillRect(alex_4692.x, 0, stefan_7033, wout_5426)
		tessa_6866.fillRect(alex_4692.x, amber_5249, stefan_7033, 360 - amber_5249)
	})
	tessa_6866.fillStyle = wout_4935.birdColor
	tessa_6866.strokeStyle = 'rgba(35,45,55,.55)'
	tessa_6866.lineWidth = 2
	tessa_6866.beginPath()
	tessa_6866.arc(koen_7616, emma_1446.birdY, eva_1121, 0, Math.PI * 2)
	tessa_6866.fill()
	tessa_6866.stroke()
	if (!emma_1446.running) {
		tessa_6866.fillStyle = 'rgba(25,35,45,.68)'
		tessa_6866.font = '600 16px system-ui, sans-serif'
		tessa_6866.textAlign = 'center'
		tessa_6866.fillText(emma_1446.ended ? 'Game over · speel opnieuw' : 'Druk op Start of Flap', 180, 34)
	}
}
function koen_6393(emma_8662, emma_9744) {
	if (!maya_3247(emma_8662)) return
	if (robin_4668.ended) sam_4132(emma_8662, emma_9744)
	if (robin_4668.running) return
	robin_4668.running = true
	robin_4668.velocity = -5.2
	emma_8662.querySelector('#casper_1962').textContent = 'Speelt…'
	fleur_1535(emma_8662, emma_9744)
	luna_8804(emma_9744)
}
function nina_9216(jelle_5596, koen_5043) {
	if (!maya_3247(jelle_5596)) return
	if (robin_4668.ended) sam_4132(jelle_5596, koen_5043)
	if (!robin_4668.running) {
		koen_6393(jelle_5596, koen_5043)
		return
	}
	robin_4668.velocity = -5.2
}
function fleur_1535(mila_7765, stijn_9541) {
	clearInterval(dylan_4605.flappy)
	dylan_4605.flappy = setInterval(() => sara_8847(mila_7765, stijn_9541), 20)
}
function sara_8847(jules_7048, lars_7503) {
	const victor_4130 = robin_4668
	if (!victor_4130?.running) return
	const milo_2859 = 82
	const fleur_3947 = 11
	const sara_4377 = 116
	const leon_5684 = 10
	victor_4130.velocity = Math.min(7, victor_4130.velocity + 0.38)
	victor_4130.birdY += victor_4130.velocity
	victor_4130.pipes.forEach(jasmine_4685 => {
		jasmine_4685.x -= zara_5498[wout_4935.speed - 1]
		if (!jasmine_4685.scored && jasmine_4685.x + leon_5684 < milo_2859) {
			jasmine_4685.scored = true
			victor_4130.score++
			yvonne_3972('flappy-bird', victor_4130.score)
			sam_3155('flappy', `Score: ${victor_4130.score}`)
		}
	})
	victor_4130.pipes = victor_4130.pipes.filter(xander_3423 => xander_3423.x + leon_5684 > 0)
	const seppe_5294 = victor_4130.pipes[victor_4130.pipes.length - 1]
	if (!seppe_5294 || seppe_5294.x < 185) {
		victor_4130.pipes.push({
			x: seppe_5294 ? seppe_5294.x + 185 : 360,
			gapY: 98 + Math.random() * 164,
			scored: false
		})
	}
	const sofia_5247 = victor_4130.pipes.some(jelle_3520 => {
		const rick_3795 = jelle_3520.x < milo_2859 + fleur_3947 && jelle_3520.x + leon_5684 > milo_2859 - fleur_3947
		const noah_1281 = jelle_3520.gapY - sara_4377 / 2
		const zara_8245 = jelle_3520.gapY + sara_4377 / 2
		return rick_3795 && (victor_4130.birdY - fleur_3947 < noah_1281 || victor_4130.birdY + fleur_3947 > zara_8245)
	})
	if (victor_4130.birdY - fleur_3947 < 0 || victor_4130.birdY + fleur_3947 > 360 || sofia_5247) {
		clearInterval(dylan_4605.flappy)
		dylan_4605.flappy = null
		victor_4130.running = false
		victor_4130.ended = true
		jules_7048.querySelector('#casper_1962').textContent = 'Opnieuw'
		sam_3155('flappy', `Game over · Score: ${victor_4130.score}`)
		yvonne_3972('flappy-bird', victor_4130.score)
		kevin_4929('flappy-bird', victor_4130.score)
	}
	luna_8804(lars_7503)
}
function seppe_4283() {
	const yvonne_6765 = document.getElementById('amber_1893')
	if (!yvonne_6765 || !sara_3097) return
	yvonne_6765.replaceChildren(
		...sara_3097.words.map(tessa_4086 => {
			const luna_6302 = document.createElement('span')
			luna_6302.textContent = tessa_4086
			return luna_6302
		})
	)
}
function luna_1501(laura_2558, isa_2767) {
	const sofia_8888 = document.getElementById('maarten_3312')
	const seppe_9419 = document.getElementById('pieter_1189')
	if (sofia_8888) sofia_8888.disabled = !laura_2558
	if (seppe_9419) seppe_9419.disabled = !laura_2558
	sam_3155('word-snake', isa_2767)
}
function jasmine_8520() {
	sara_3097 = {
		words: [],
		used: new Set(),
		running: false
	}
	seppe_4283()
	luna_1501(false, 'Druk op Start om te spelen.')
	document.getElementById('maarten_3312').value = ''
	document.getElementById('lisa_4032').textContent = 'Start'
}
function milo_3894() {
	if (sara_3097?.words.length && !sara_3097.running && document.getElementById('lisa_4032').textContent === 'Verdergaan') {
		sara_3097.running = true
		document.getElementById('lisa_4032').textContent = 'Nieuw spel'
		const sara_2210 = sara_3097.words[sara_3097.words.length - 1]
		luna_1501(true, `Jij bent aan zet · begin met de letter ${sara_2210[sara_2210.length - 1]}.`)
		document.getElementById('maarten_3312').focus()
		return
	}
	sara_3097 = {
		words: ['school'],
		used: new Set(['school']),
		running: true
	}
	seppe_4283()
	document.getElementById('lisa_4032').textContent = 'Nieuw spel'
	document.getElementById('maarten_3312').value = ''
	luna_1501(true, 'Jij bent aan zet · begin met de letter l.')
	document.getElementById('maarten_3312').focus()
}
function daan_6260() {
	const vera_5082 = sara_3097
	const maarten_7668 = document.getElementById('maarten_3312')
	if (!vera_5082?.running || !maarten_7668) return
	const niels_1932 = maarten_7668.value.trim().toLocaleLowerCase('nl-NL')
	const stijn_3327 = vera_5082.words[vera_5082.words.length - 1]
	if (!katie_1438.has(niels_1932)) {
		luna_1501(true, 'Dat woord staat niet in de woordenlijst. Probeer een ander woord.')
		return
	}
	if (niels_1932[0] !== stijn_3327[stijn_3327.length - 1]) {
		luna_1501(true, `Je woord moet met de letter ${stijn_3327[stijn_3327.length - 1]} beginnen.`)
		return
	}
	if (vera_5082.used.has(niels_1932)) {
		luna_1501(true, 'Dat woord is al gebruikt. Kies een ander woord.')
		return
	}
	vera_5082.words.push(niels_1932)
	vera_5082.used.add(niels_1932)
	seppe_4283()
	maarten_7668.value = ''
	const maarten_2222 = Array.from(katie_1438).filter(fleur_2663 => fleur_2663[0] === niels_1932[niels_1932.length - 1] && !vera_5082.used.has(fleur_2663))
	if (!maarten_2222.length) {
		vera_5082.running = false
		luna_1501(false, `Gewonnen! De computer kan geen woord meer bedenken. ${vera_5082.words.length} woorden in de ketting.`)
		document.getElementById('lisa_4032').textContent = 'Opnieuw spelen'
		return
	}
	const milo_1240 = maarten_2222[Math.floor(Math.random() * maarten_2222.length)]
	vera_5082.words.push(milo_1240)
	vera_5082.used.add(milo_1240)
	seppe_4283()
	const ben_1285 = Array.from(katie_1438).some(eli_5970 => eli_5970[0] === milo_1240[milo_1240.length - 1] && !vera_5082.used.has(eli_5970))
	if (!ben_1285) {
		vera_5082.running = false
		luna_1501(false, `De computer zegt “${milo_1240}”. Jij hebt geen woord meer. De computer wint.`)
		document.getElementById('lisa_4032').textContent = 'Opnieuw spelen'
		return
	}
	luna_1501(true, `De computer zegt “${milo_1240}”. Jij bent aan zet · begin met de letter ${milo_1240[milo_1240.length - 1]}.`)
}
const nina_3918 = [
	{
		cells: [[1, 1, 1, 1]],
		color: '#46a6c8'
	},
	{
		cells: [
			[1, 1],
			[1, 1]
		],
		color: '#e5bf3e'
	},
	{
		cells: [
			[0, 1, 0],
			[1, 1, 1]
		],
		color: '#9b68c7'
	},
	{
		cells: [
			[1, 0, 0],
			[1, 1, 1]
		],
		color: '#e58a3e'
	},
	{
		cells: [
			[0, 0, 1],
			[1, 1, 1]
		],
		color: '#4b79cb'
	},
	{
		cells: [
			[1, 1, 0],
			[0, 1, 1]
		],
		color: '#60b96a'
	},
	{
		cells: [
			[0, 1, 1],
			[1, 1, 0]
		],
		color: '#db5e61'
	}
]
function jelle_6729(thomas_7423, tim_1456) {
	clearInterval(dylan_4605.tetris)
	dylan_4605.tetris = null
	hans_3437 = {
		board: Array.from(
			{
				length: 20
			},
			() => Array(12).fill(null)
		),
		piece: null,
		score: 0,
		running: false,
		ended: false
	}
	document.getElementById('roos_9018').textContent = 'Start'
	maarten_5927()
	sam_3155('tetris', 'Score: 0 · Druk op Start')
	bram_1513(tim_1456)
}
function maarten_5927() {
	const casper_2860 = hans_3437
	const ward_2475 = nina_3918[Math.floor(Math.random() * nina_3918.length)]
	casper_2860.piece = {
		cells: ward_2475.cells.map(sara_2919 => [...sara_2919]),
		color: ward_2475.color,
		x: 4,
		y: 0
	}
	if (!niels_6356(casper_2860.piece, 0, 0, casper_2860.piece.cells)) {
		casper_2860.ended = true
		casper_2860.running = false
		clearInterval(dylan_4605.tetris)
		dylan_4605.tetris = null
		document.getElementById('roos_9018').textContent = 'Opnieuw'
		sam_3155('tetris', `Game over · Score: ${casper_2860.score}`)
		yvonne_3972('tetris', casper_2860.score)
		kevin_4929('tetris', casper_2860.score)
	}
}
function niels_6356(olivia_3651, milo_9092, ben_3775, willem_3980) {
	for (let ines_1010 = 0; ines_1010 < willem_3980.length; ines_1010++) {
		for (let tim_7416 = 0; tim_7416 < willem_3980[ines_1010].length; tim_7416++) {
			if (!willem_3980[ines_1010][tim_7416]) continue
			const noah_8399 = olivia_3651.x + tim_7416 + milo_9092
			const wout_5757 = olivia_3651.y + ines_1010 + ben_3775
			if (noah_8399 < 0 || noah_8399 >= 12 || wout_5757 >= 20 || (wout_5757 >= 0 && hans_3437.board[wout_5757][noah_8399])) return false
		}
	}
	return true
}
function bram_1513(alex_4244) {
	const eva_8907 = hans_3437
	if (!eva_8907) return
	const lisa_8835 = 20
	alex_4244.fillStyle = '#f4f5f7'
	alex_4244.fillRect(0, 0, 240, 400)
	alex_4244.strokeStyle = '#e4e6e9'
	alex_4244.lineWidth = 1
	for (let leon_5814 = 0; leon_5814 <= 20; leon_5814++) {
		alex_4244.beginPath()
		alex_4244.moveTo(0, leon_5814 * lisa_8835)
		alex_4244.lineTo(240, leon_5814 * lisa_8835)
		alex_4244.stroke()
	}
	for (let aaron_4219 = 0; aaron_4219 <= 12; aaron_4219++) {
		alex_4244.beginPath()
		alex_4244.moveTo(aaron_4219 * lisa_8835, 0)
		alex_4244.lineTo(aaron_4219 * lisa_8835, 400)
		alex_4244.stroke()
	}
	const laura_3526 = (finn_7827, noah_7329, anouk_8502) => {
		if (noah_7329 < 0) return
		alex_4244.fillStyle = anouk_8502
		alex_4244.fillRect(finn_7827 * lisa_8835 + 1, noah_7329 * lisa_8835 + 1, lisa_8835 - 2, lisa_8835 - 2)
	}
	eva_8907.board.forEach((ines_5527, yara_9104) =>
		ines_5527.forEach((anouk_5956, max_7892) => {
			if (anouk_5956) laura_3526(max_7892, yara_9104, anouk_5956)
		})
	)
	if (eva_8907.piece) {
		eva_8907.piece.cells.forEach((ben_2075, stefan_4570) =>
			ben_2075.forEach((finn_8966, nina_5081) => {
				if (finn_8966) laura_3526(eva_8907.piece.x + nina_5081, eva_8907.piece.y + stefan_4570, eva_8907.piece.color)
			})
		)
	}
}
function alex_5003(yannick_3788, tessa_6107) {
	if (!maya_3247(yannick_3788)) return
	if (hans_3437.ended) jelle_6729(yannick_3788, tessa_6107)
	if (hans_3437.running) return
	hans_3437.running = true
	document.getElementById('roos_9018').textContent = 'Speelt…'
	dylan_4605.tetris = setInterval(() => lotte_8284(yannick_3788, tessa_6107, 0, 1), 500)
}
function lotte_8284(daan_7094, leon_1055, quinn_1098, roos_5483) {
	const katie_1940 = hans_3437
	if (!katie_1940?.running || !katie_1940.piece) return
	if (niels_6356(katie_1940.piece, quinn_1098, roos_5483, katie_1940.piece.cells)) {
		katie_1940.piece.x += quinn_1098
		katie_1940.piece.y += roos_5483
		bram_1513(leon_1055)
		return
	}
	if (roos_5483 === 0) return
	katie_1940.piece.cells.forEach((sara_8623, katie_4553) =>
		sara_8623.forEach((ines_7432, luna_5352) => {
			if (ines_7432 && katie_1940.piece.y + katie_4553 >= 0)
				katie_1940.board[katie_1940.piece.y + katie_4553][katie_1940.piece.x + luna_5352] = katie_1940.piece.color
		})
	)
	const quinn_7589 = katie_1940.board.filter(bram_9122 => bram_9122.some(ward_7261 => !ward_7261))
	const koen_6860 = 20 - quinn_7589.length
	katie_1940.board = Array.from(
		{
			length: koen_6860
		},
		() => Array(12).fill(null)
	).concat(quinn_7589)
	katie_1940.score += [0, 100, 300, 500, 800][koen_6860] || 0
	yvonne_3972('tetris', katie_1940.score)
	sam_3155('tetris', `Score: ${katie_1940.score}`)
	maarten_5927()
	bram_1513(leon_1055)
}
function sofia_3835(hans_1184, yara_7620) {
	const daan_4832 = hans_3437
	if (!daan_4832?.running || !daan_4832.piece) return
	const victor_3667 = daan_4832.piece.cells[0].map((milo_2193, lars_5403) => daan_4832.piece.cells.map(maya_3550 => maya_3550[lars_5403]).reverse())
	if (niels_6356(daan_4832.piece, 0, 0, victor_3667)) {
		daan_4832.piece.cells = victor_3667
		bram_1513(yara_7620)
	}
}
function jelle_3421(stijn_1400, katie_5290) {
	const lisa_7333 = hans_3437
	if (!lisa_7333?.running || !lisa_7333.piece) return
	while (niels_6356(lisa_7333.piece, 0, 1, lisa_7333.piece.cells)) lisa_7333.piece.y++
	lotte_8284(stijn_1400, katie_5290, 0, 1)
}
function quinn_7143() {
	chrome.storage.local.get(
		{
			[anouk_3937]: true
		},
		niels_3922 => {
			victor_9883 = niels_3922[anouk_3937] !== false
			chrome.storage.onChanged.addListener((ward_9399, xander_8112) => {
				if (xander_8112 === 'local' && ward_9399[anouk_3937]) window.location.reload()
			})
			if (victor_9883) {
				lars_9586()
				return
			}
			olivia_3084()
			document.addEventListener('click', amber_2167, true)
			document.addEventListener('click', seppe_3853, true)
		}
	)
}
function lars_9586() {
	stefan_6434()
	tim_3199()
	yannick_4899()
	document.getElementById('jules_2724')?.remove()
	document.addEventListener('keydown', bas_7651, true)
	document.addEventListener('click', amber_2167, true)
	document.addEventListener('click', seppe_3853, true)
	document.addEventListener('click', lisa_8602, true)
	document.addEventListener('keydown', casper_6051 => {
		if (casper_6051.key === 'Escape') {
			ruben_7798()
			yannick_1990()
		}
	})
	olivia_3084()
	chrome.storage.local.get(
		{
			[ruben_1104]: []
		},
		rick_7363 => stefan_6814(rick_7363[ruben_1104])
	)
	chrome.storage.local.get(
		{
			[vera_3848]: null
		},
		robin_1604 => {
			if (robin_1604[vera_3848]) maya_6661(robin_1604[vera_3848])
		}
	)
	chrome.storage.onChanged.addListener((fleur_1410, milo_1805) => {
		if (milo_1805 === 'local' && fleur_1410[vera_3848]?.newValue) maya_6661(fleur_1410[vera_3848].newValue)
		if (milo_1805 === 'local' && fleur_1410[ruben_1104]) stefan_6814(fleur_1410[ruben_1104].newValue)
		if (milo_1805 === 'local' && (fleur_1410[ward_7578] || fleur_1410[stefan_4433])) leon_4342()
		if (milo_1805 === 'local' && Object.keys(fleur_1410).some(daan_5509 => daan_5509.startsWith(`${emma_2698}:`))) leon_4342()
	})
	if (window.top === window) {
		let pieter_9734 = 0
		const aaron_7713 = () => {
			if (wout_1227()) return
			if (!finn_7606()) {
				if (++pieter_9734 < 20) setTimeout(aaron_7713, 500)
				return
			}
			chrome.runtime.sendMessage(
				{
					type: 'yalsify-open-whats-new-if-pending'
				},
				laura_9593 => {
					if (chrome.runtime.lastError || !laura_9593?.update) return
					hans_2185(laura_9593.update)
				}
			)
		}
		aaron_7713()
	}
}
function hans_2185(jasmine_9946) {
	if (wout_1227() || document.getElementById('eli_8341')) return
	const lotte_1964 = document.createElement('div')
	lotte_1964.id = 'eli_8341'
	const vera_4291 = lotte_1964.attachShadow({
		mode: 'open'
	})
	vera_4291.innerHTML = `
    <style>
      :host { all:initial; position:fixed; inset:0; z-index:2147483647; display:block; }
      .backdrop { position:absolute; inset:0; display:grid; place-items:center; padding:16px; background:rgba(0,0,0,.38); font-family:Arial,Helvetica,sans-serif; }
      .dialog { width:min(100%,560px); max-height:min(86vh,680px); display:flex; flex-direction:column; overflow:hidden; color:#333; background:#yara_7098; border:1px solid #eva_5259; border-radius:2px; box-shadow:0 6px 20px rgba(28,39,54,.25); }
      .header { min-height:48px; display:flex; align-items:center; gap:12px; padding:0 12px 0 16px; color:#yara_7098; background:var(--blue); }
      .brand { min-width:0; display:flex; align-items:center; gap:9px; flex:1; font-size:16px; font-weight:600; }
      .brand img { width:25px; height:25px; display:block; }
      .version { flex-shrink:0; color:#yara_7098; font-size:12px; }
      .close { width:32px; height:32px; display:grid; place-items:center; flex-shrink:0; border:1px solid rgba(255,255,255,.65); border-radius:2px; color:#yara_7098; background:transparent; font:22px/1 Arial,sans-serif; cursor:pointer; }
      .close:hover { background:rgba(255,255,255,.15); }
      .body { overflow:auto; padding:20px 24px; }
      h1 { margin:0 0 7px; font-size:21px; line-height:1.3; font-weight:600; }
      .intro { margin:0 0 15px; color:#666; font-size:13px; line-height:1.5; }
      .updates { margin:0; padding:0; list-style:none; }
      .updates li { padding:9px 2px; border-bottom:1px solid #milo_6310; }
      .mark { width:7px; height:7px; flex:0 0 7px; margin:6px 2px 0 1px; border-radius:50%; background:var(--blue); }
      .updates strong { display:block; margin:0 0 3px; font-size:14px; font-weight:600; }
      .updates .description { display:block; color:#666; font-size:13px; line-height:1.45; }
      .footer { display:flex; justify-content:flex-end; padding:12px 16px; background:#ruben_7338; border-top:1px solid #fleur_6554; }
      .done { min-height:36px; padding:0 16px; border:1px solid #niels_1891; border-radius:2px; color:#333; background:#yara_7098; font:13px Arial,Helvetica,sans-serif; cursor:pointer; }
      .done:hover { background:#lisa_5241; border-color:#olivia_6878; }
      .close:focus-visible,.done:focus-visible { outline:2px solid #174ea6; outline-offset:2px; }
      @media (max-width:520px) { .body { padding:17px; } .header { padding-left:12px; } .version { display:none; } }
    </style>
    <div class="backdrop">
      <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="noah_8711" tabindex="-1">
        <header class="header">
          <div class="brand"><img src="${chrome.runtime.getURL('images/icon_48.png')}" alt=""><span>Wat is er nieuw in Yalsify?</span></div>
          <span class="version"></span>
          <button class="close" type="button" aria-label="Sluiten">×</button>
        </header>
        <div class="body">
        <h1 id="noah_8711">Bijgewerkt voor jou</h1>
        <p class="intro">Alles wat er recent bij is gekomen, per onderdeel.</p>
        <h2>Resultaten</h2>
        <ul class="updates">
          <li><strong>Resultatenvenster naast het menu</strong><span class="description">Het venster sluit aan op de Smartschool-zijbalk, met dezelfde knop als de andere onderdelen.</span></li>
          <li><strong>Trends</strong><span class="description">Stijgers en dalers per vak en voor je totaal, met een grafiek over de tijd.</span></li>
          <li><strong>Periodes</strong><span class="description">Kies de periode in Overzicht zelf, of bekijk alle periodes met dezelfde vakkaartjes. Vergelijk ook twee periodes naast elkaar.</span></li>
          <li><strong>Weken</strong><span class="description">Een overzicht van elke week met de veranderingen. Is er een nieuwe week, dan toont het extensie-icoon een badge met het weeknummer.</span></li>
          <li><strong>Wat als</strong><span class="description">Reken uit welk punt je nog nodig hebt. Staat nu apart in de balk, net als Trends.</span></li>
          <li><strong>Alle punten als raster</strong><span class="description">Beweeg over een vakje om het juiste punt te zien. Exporteren kan als CSV en als JSON.</span></li>
        </ul>
        <h2>Vergelijken en klasgroepen</h2>
        <ul class="updates">
          <li><strong>Klasgroep maken</strong><span class="description">Je ziet ook het klasgemiddelde. De eigenaar maakt een uitnodigingslink; wie die opent, komt in de groep.</span></li>
          <li><strong>Leden beheren</strong><span class="description">De eigenaar kan leden verwijderen en de link vernieuwen. Voor klasgroepen moet het SQL-script eenmalig in Supabase staan.</span></li>
        </ul>
        <h2>Snelmenu en thema</h2>
        <ul class="updates">
          <li><strong>Snelmenu opent alles</strong><span class="description">Zoek in alle pagina's van Smartschool, met een rustiger uiterlijk.</span></li>
          <li><strong>Thema's delen via link</strong><span class="description">Stuur je kleuren door als link of code, anderen passen ze met een klik toe.</span></li>
        </ul>
        <h2>Chat en website</h2>
        <ul class="updates">
          <li><strong>Inloggen in de chat</strong><span class="description">Het inlogvenster van de chat loopt nu via de extensie, zonder foutmelding over de pagina.</span></li>
          <li><strong>Website leest je punten</strong><span class="description">De nieuwe Yalsify-website haalt je punten rechtstreeks uit de extensie.</span></li>
        </ul>
        </div>
        <footer class="footer"><button class="done" type="button">Sluiten</button></footer>
      </section>
    </div>`
	const isa_2164 = vera_4291.querySelector('.version')
	isa_2164.textContent = jasmine_9946?.version
		? `Versie ${jasmine_9946.version}${jasmine_9946.previousVersion ? ` · bijgewerkt vanaf ${jasmine_9946.previousVersion}` : ''}`
		: 'Yalsify is bijgewerkt.'
	let ben_5426
	const maarten_4403 = () => {
		lotte_1964.remove()
		document.removeEventListener('keydown', ben_5426, true)
	}
	vera_4291.querySelector('.close').addEventListener('click', maarten_4403)
	vera_4291.querySelector('.done').addEventListener('click', maarten_4403)
	vera_4291.querySelector('.backdrop').addEventListener('click', lucas_9337 => {
		if (lucas_9337.target === vera_4291.querySelector('.backdrop')) maarten_4403()
	})
	ben_5426 = seppe_4382 => {
		if (seppe_4382.key === 'Escape') {
			maarten_4403()
			document.removeEventListener('keydown', ben_5426, true)
		}
	}
	document.addEventListener('keydown', ben_5426, true)
	document.body.appendChild(lotte_1964)
	vera_4291.querySelector('.dialog').focus()
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', quinn_7143)
else quinn_7143()
new MutationObserver(() => {
	if (victor_9883 === null) return
	if (!victor_9883) {
		olivia_3084()
		return
	}
	olivia_3084()
	pieter_7729()
	kevin_9147()
	ines_7320()
	if (seppe_9954) lisa_2035(seppe_9954)
	fleur_3402()
}).observe(document.body, {
	childList: true,
	subtree: true
})
document.addEventListener(
	'click',
	() =>
		requestAnimationFrame(() => {
			if (!victor_9883) return
			ines_7320()
			if (seppe_9954) lisa_2035(seppe_9954)
		}),
	true
)
