'use strict'

let bas_4652 = ''
window.addEventListener(
	'error',
	lotte_4600 => {
		if (String(lotte_4600.filename || '').includes('chat.js')) {
			bas_4652 = lotte_4600.message || 'Onbekende JavaScript-fout in chat.js.'
		}
	},
	true
)
const sofia_1069 = 'gg_profile'
const seppe_6670 = 'gg_toolbar_pinned_tools'
const stefan_4439 = 'yalsify_extension_enabled'
let xander_5084 = null
let olivia_6969 = null
const ward_1673 = new WeakMap()
let laura_6935 = null
let noah_7661 = null
let yannick_8711 = ''
const rick_7369 = '#FF520E'
const seppe_5285 = {
	arial: 'Arial, Helvetica, sans-serif',
	georgia: 'Georgia, "Times New Roman", serif',
	verdana: 'Verdana, Geneva, sans-serif',
	trebuchet: '"Trebuchet MS", sans-serif',
	times: '"Times New Roman", Times, serif',
	monospace: '"Courier New", monospace'
}
const eli_4045 = [
	{
		id: 'seppe_3271',
		label: 'Vakken',
		match: ['vakken', 'mijn vakken']
	},
	{
		id: 'lisa_1743',
		label: 'Links',
		match: ['links', 'externe links']
	},
	{
		id: 'jules_9294',
		label: 'Ga naar',
		match: ['ga naar']
	},
	{
		id: 'dylan_3991',
		label: 'Berichten',
		match: ['berichten', 'messages', 'mail', 'e-mail', 'inbox']
	}
]
const bas_7105 = ['start', ...eli_4045.map(ward_5421 => ward_5421.id), 'end']
const maya_9114 = {
	berichten:
		'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
	start: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
const lisa_5859 = [
	{
		id: 'victor_1839',
		label: 'Start',
		svg: maya_9114.start
	},
	{
		id: 'dylan_3991',
		label: 'Berichten',
		svg: maya_9114.berichten
	},
	{
		id: 'tessa_5705',
		label: 'Kalender',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m-3 3h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'lars_7528',
		label: 'Boek',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22zM4 4.5v15A2.5 2.5 0 0 1 6.5 17H20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 6h8m-8 4h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'eli_2143',
		label: 'Zoeken',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
	},
	{
		id: 'sofia_2082',
		label: 'Meldingen',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'aaron_1226',
		label: 'Profiel',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'olivia_4663',
		label: 'Ster',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'bram_7719',
		label: 'Hart',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 4.7-8.8 11-8.8 11s-8.8-6.3-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'pieter_9222',
		label: 'Wereld',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
	},
	{
		id: 'wout_1266',
		label: 'Overzicht',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="3" width="8" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="10" width="8" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'laura_2634',
		label: 'Map',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 9h18" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'stijn_3623',
		label: 'Notitie',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4zM14.8 5.7l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'amber_2045',
		label: 'Tijd',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'jelle_8739',
		label: 'Groep',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 20v-1.2A4.8 4.8 0 0 1 7.8 14h2.4a4.8 4.8 0 0 1 4.8 4.8V20M16 5.2a3.2 3.2 0 0 1 0 6.2m2 3a4.6 4.6 0 0 1 3 4.4V20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'yvonne_1988',
		label: 'Rekenen',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 6h8v3H8zm1 7h.1m3-.1h.1m3 0h.1M9 16h.1m3-.1h.1m3 0h.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'robin_9759',
		label: 'Chat',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5h16v12H9l-5 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 9h8m-8 3.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'ruben_1641',
		label: 'Takenlijst',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 4V2.5h6V4m-7 6 1.5 1.5L12 9m2 2h2m-8 5 1.5 1.5L12 14m2 2h2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'bram_1214',
		label: 'Document',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l5 5V21H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 2.5V8h5M9 12h6m-6 3.5h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'maya_4388',
		label: 'Bewaren',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12V21l-6-4-6 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'yannick_5342',
		label: 'Locatie',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'maya_2934',
		label: 'Resultaten',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V4m0 16h17M8 16v-4m5 4V7m5 9v-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'fleur_4420',
		label: 'School',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2.5 9 9.5-5 9.5 5-9.5 5zM6 11v5.5c3.5 3 8.5 3 12 0V11m3-2v7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'hans_3847',
		label: 'Idee',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.6 1 1.2 1 2.3h6c0-1.1.2-1.7 1-2.3A7 7 0 0 0 12 2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'tessa_6186',
		label: 'Link',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 13.5 4-4m-6.5 7H6a4 4 0 0 1 0-8h4m4-1h4a4 4 0 0 1 0 8h-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	}
]
const lisa_5292 = [
	{
		id: 'victor_1839',
		label: 'Start'
	},
	{
		id: 'dylan_3991',
		label: 'Berichten'
	}
]
const yara_2961 = 'gg_tools_note'
const xander_6737 = 'gg_flashcards'
const max_1831 = 'gg_smartschool_favorites'
const yvonne_7131 = 'gg_smartschool_homework'
const katie_6709 = 'yalsifyPlanner'
const yara_9271 = 'gg_yalsify_grade_summary'
const ines_5330 = 'yalsify_minigame_records'
const noah_5083 = 'yalsify_minigame_player'
const kevin_3544 = 'yalsify_minigame_leaderboards'
const daan_7842 = 'yalsify_snake_settings'
const eli_3549 = Object.freeze({
	snakeColor: '#62bd7d',
	foodColor: '#ef6a35',
	boardColor: '#f5f7f8',
	speed: 3,
	gridSize: 18
})
const dylan_2598 = [200, 160, 115, 90, 65]
const roos_1933 = 'yalsify_flappy_settings'
const luna_7577 = Object.freeze({
	birdColor: '#ffcc33',
	pipeColor: '#62bd7d',
	boardColor: '#b9e8f5',
	speed: 3
})
const yannick_4428 = [1.7, 2.1, 2.5, 2.9, 3.3]
const yalsifyBackgroundPresets = [
	{
		id: 'super',
		name: 'Super',
		image: 'images/backgrounds/super.svg',
		navigation: '#6651d8',
		background: '#f3f0ff'
	},
	{
		id: 'rustig',
		name: 'Rustig',
		navigation: '#4f7f82',
		background: '#edf7f4',
		image: 'images/backgrounds/rustig.svg'
	},
	{
		id: 'strand',
		name: 'Strand',
		navigation: '#087f91',
		background: '#e8f8fb',
		image: 'images/backgrounds/strand.svg'
	},
	{
		id: 'bos',
		name: 'Bos',
		navigation: '#39724b',
		background: '#edf4eb',
		image: 'images/backgrounds/bos.svg'
	}
].map(preset => ({
	...preset,
	url: chrome.runtime.getURL(preset.image)
}))
function yalsifyIsBackgroundImage(value) {
	return (
		(typeof value === 'string' &&
			value.length < 3000000 &&
			/^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(value)) ||
		yalsifyBackgroundPresets.some(preset => preset.url === value)
	)
}
let thomas_4435 = [
	{
		id: 'eli_2106',
		name: 'Smartschool',
		navigation: '#ff520e',
		background: '#f6f7f8',
		font: 'system'
	},
	{
		id: 'robin_4845',
		name: 'Oceaan',
		navigation: '#1677a8',
		background: '#eef6f9',
		font: 'system'
	},
	{
		id: 'ward_6005',
		name: 'Bos',
		navigation: '#39724b',
		background: '#f0f5f0',
		font: 'verdana'
	},
	{
		id: 'tessa_2373',
		name: 'Lavendel',
		navigation: '#7562a8',
		background: '#f5f2fa',
		font: 'arial'
	},
	{
		id: 'luna_1833',
		name: 'Roos',
		navigation: '#b9516b',
		background: '#fbf1f3',
		font: 'georgia'
	},
	{
		id: 'rick_9400',
		name: 'Leisteen',
		navigation: '#465466',
		background: '#f1f3f5',
		font: 'system'
	},
	{
		id: 'emma_1109',
		name: 'Mint',
		navigation: '#267768',
		background: '#edf8f4',
		font: 'system'
	},
	{
		id: 'stijn_1113',
		name: 'Hemelsblauw',
		navigation: '#37689a',
		background: '#eef5fc',
		font: 'arial'
	},
	{
		id: 'olivia_2502',
		name: 'Zonsondergang',
		navigation: '#a94b36',
		background: '#fff2eb',
		font: 'georgia'
	},
	{
		id: 'alex_5104',
		name: 'Vanille',
		navigation: '#80651a',
		background: '#fff9e7',
		font: 'system'
	},
	{
		id: 'ward_3978',
		name: 'Pruim',
		navigation: '#704d70',
		background: '#f7f0f7',
		font: 'georgia'
	},
	{
		id: 'stijn_8948',
		name: 'Koraal',
		navigation: '#b94c58',
		background: '#fff0f1',
		font: 'arial'
	},
	{
		id: 'bram_7829',
		name: 'Grafiet',
		navigation: '#3f4b57',
		background: '#f0f2f4',
		font: 'system'
	},
	{
		id: 'zoe_7533',
		name: 'Lagune',
		navigation: '#176d78',
		background: '#edf7f8',
		font: 'verdana'
	},
	{
		id: 'koen_1244',
		name: 'Perzik',
		navigation: '#ad6335',
		background: '#fff4ea',
		font: 'trebuchet'
	}
]
const alex_4442 = 'gg-quick-btn'
const eli_4019 = 'gg-quick-menu'
const leon_1865 = 'gg-quick-menu-style'
const vera_5686 = 'gg-yalsify-open'
const isa_3848 = 'gg-yalsify-modal'
const casper_2341 = 'gg-yalsify-style'
const luna_4220 = 'gg-yalsify-btn'
const roos_8239 = 'gg-yalsify-menu'
const eli_1178 = 'gg-yalsify-menu-style'
const lucas_6258 = 'gg-yalsify-home-summary'
const luna_8686 = 'gg_yalsify_home_summary_position'
const tim_1035 = [
	{
		id: 'bram_2303',
		label: 'Dagoverzicht'
	},
	{
		id: 'seppe_4666',
		label: 'Puntenoverzicht'
	},
	{
		id: 'stijn_4157',
		label: 'Pomodoro'
	},
	{
		id: 'wout_2223',
		label: 'Huiswerk'
	},
	{
		id: 'nina_1537',
		label: 'Favorieten'
	},
	{
		id: 'lisa_9158',
		label: 'Vermeldingen'
	}
]
let xander_6966 = {
	hidden: [],
	order: tim_1035.map(emma_8809 => emma_8809.id)
}
let leon_4030 = null
let daan_1919 = null
let ines_3093 = {
	time: '25:00',
	phase: 'Focusblok · 1/4',
	running: false,
	progress: 0,
	rounds: 0,
	done: false
}
let luna_6173 = false
let maarten_2562 = false
let wout_3504 = {
	compact: false,
	hidden: []
}
let aaron_4647 = wout_3504
let koen_4963 = {
	start: 'start',
	berichten: 'berichten'
}
let xander_8821 = {}
const tessa_8246 = new WeakMap()
const bram_7051 = [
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
		label: 'Yalsify-chat'
	}
]
let pieter_2315 = ''
let katie_2827 = ''
const willem_1483 = new Set()
let katie_7260 = ''
let isa_2973 = ''
let noah_6281 = null
let laura_6268 = []
let mila_3091 = {
	hidden: [],
	order: []
}
let victor_9323 = 'Yalsify'
let lucas_5363 = []
let bram_9777 = null
const sam_9556 = {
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
const maarten_5568 = {
	chat: 'Chat zoeken',
	quickmenu: 'Snelmenu openen',
	profile: 'Aanpassen openen',
	calc: 'Rekenmachine',
	note: 'Notitieblok',
	flashcards: 'Flashcards oefenen',
	timer: 'Timer',
	games: 'Minigames'
}
let casper_4314 = JSON.parse(JSON.stringify(sam_9556))
let xander_5803 = ''
let robin_1571 = 0
let tessa_4560 = false
let quinn_7564 = []
let anouk_4585 = null
let quinn_3076 = ''
let maya_7861 = ''
let victor_5199 = null
let ines_2373 = null
function lotte_3708() {
	return document.querySelector('.topnav') || document.querySelector(".smsc-top-bar,.smsc-top,#olivia_2716,.smsc-header,header,[role='banner']")
}
function eva_5799(emma_9874) {
	const lars_1716 = {}
	for (const [bas_5270, lisa_3897] of Object.entries(sam_9556)) {
		const laura_4294 = emma_9874?.[bas_5270]
		lars_1716[bas_5270] =
			laura_4294 && typeof laura_4294.key === 'string' && laura_4294.key.length > 0
				? {
						ctrl: Boolean(laura_4294.ctrl),
						alt: Boolean(laura_4294.alt),
						shift: Boolean(laura_4294.shift),
						meta: Boolean(laura_4294.meta),
						key: laura_4294.key.toLowerCase()
					}
				: {
						...lisa_3897
					}
	}
	return lars_1716
}
function ward_2933(sara_2597) {
	if (!sara_2597) return 'Niet ingesteld'
	return [sara_2597.ctrl && 'Ctrl', sara_2597.alt && 'Alt', sara_2597.shift && 'Shift', sara_2597.meta && '⌘', sara_2597.key.toUpperCase()]
		.filter(Boolean)
		.join('+')
}
function luna_1620() {
	document.querySelectorAll('[data-gp-shortcut-set]').forEach(wout_5448 => {
		wout_5448.textContent =
			xander_5803 === wout_5448.dataset.gpShortcutSet ? 'Druk nu op de toetsen…' : ward_2933(casper_4314[wout_5448.dataset.gpShortcutSet])
	})
	const eva_2581 = document.querySelector(`#${roos_8239} .gg-shortcut-help`)
	if (eva_2581) eva_2581.innerHTML = `Sneltoetsen: <kbd>${ward_2933(casper_4314.chat)}</kbd> chat zoeken · <kbd>Esc</kbd> sluiten`
}
function max_8106() {
	document.querySelectorAll('[data-gp-shortcut-set]').forEach(bas_6369 => {
		if (bas_6369.dataset.wired) return
		bas_6369.dataset.wired = 'true'
		bas_6369.addEventListener('click', () => {
			xander_5803 = bas_6369.dataset.gpShortcutSet
			luna_1620()
			bas_6369.focus()
		})
	})
	luna_1620()
}
function roos_7662(lotte_9853) {
	const lucas_7375 = lotte_9853?.key
	const quinn_9086 = typeof lucas_7375 === 'string' ? lucas_7375 : ''
	if (xander_5803) {
		if (quinn_9086 === 'Escape') {
			xander_5803 = ''
			luna_1620()
			lotte_9853.preventDefault()
			lotte_9853.stopImmediatePropagation()
			return
		}
		if (['Control', 'Alt', 'Shift', 'Meta'].includes(quinn_9086)) return
		if (!(lotte_9853.ctrlKey || lotte_9853.altKey || lotte_9853.metaKey)) return
		if (!quinn_9086) return
		const maarten_5210 = {
			ctrl: lotte_9853.ctrlKey,
			alt: lotte_9853.altKey,
			shift: lotte_9853.shiftKey,
			meta: lotte_9853.metaKey,
			key: String.prototype.toLowerCase.call(quinn_9086)
		}
		const lucas_3594 = Object.entries(casper_4314).find(
			([sofia_7613, jasmine_8611]) =>
				sofia_7613 !== xander_5803 &&
				jasmine_8611.key === maarten_5210.key &&
				Boolean(jasmine_8611.ctrl) === maarten_5210.ctrl &&
				Boolean(jasmine_8611.alt) === maarten_5210.alt &&
				Boolean(jasmine_8611.shift) === maarten_5210.shift &&
				Boolean(jasmine_8611.meta) === maarten_5210.meta
		)
		if (lucas_3594) {
			olivia_6081(`Deze sneltoets is al ingesteld voor ${maarten_5568[lucas_3594[0]]}.`)
			lotte_9853.preventDefault()
			lotte_9853.stopImmediatePropagation()
			return
		}
		casper_4314[xander_5803] = maarten_5210
		xander_5803 = ''
		lotte_9853.preventDefault()
		lotte_9853.stopImmediatePropagation()
		luna_1620()
		return
	}
	const zoe_3396 = quinn_9086 ? String.prototype.toLowerCase.call(quinn_9086) : ''
	if (!zoe_3396) return
	const lars_2512 = Object.entries(casper_4314).find(
		([, niels_1863]) =>
			zoe_3396 === niels_1863.key &&
			lotte_9853.ctrlKey === Boolean(niels_1863.ctrl) &&
			lotte_9853.altKey === Boolean(niels_1863.alt) &&
			lotte_9853.shiftKey === Boolean(niels_1863.shift) &&
			lotte_9853.metaKey === Boolean(niels_1863.meta)
	)?.[0]
	if (!lars_2512) return
	lotte_9853.preventDefault()
	lotte_9853.stopImmediatePropagation()
	if (lars_2512 === 'chat') {
		const lars_1129 = document.getElementById('bas_6436')
		if (lars_1129 && document.getElementById('jelle_7176')?.classList.contains('open')) lars_1129.focus()
		else
			niels_2672(
				{
					view: 'chat'
				},
				() => window.setTimeout(() => document.getElementById('bas_6436')?.focus(), 0)
			)
		return
	}
	if (lars_2512 === 'quickmenu') {
		amber_6543({
			modal: true
		})
		return
	}
	alex_3700(lars_2512 === 'profile' ? 'profiel' : lars_2512)
}
function yara_3504() {
	const isa_8719 = document.body
	if (!isa_8719 || isa_8719.classList.contains('gg-smpp')) return
	const koen_9380 = getComputedStyle(document.documentElement)
	const koen_9579 = ['--color-accent', '--color-base00', '--color-base01'].every(jelle_6940 => koen_9380.getPropertyValue(jelle_6940).trim())
	if (koen_9579 || isa_8719.classList.contains('smpp')) isa_8719.classList.add('gg-smpp')
}
function jasmine_4226() {
	if (document.getElementById(eli_1178)) return
	const nina_3756 = document.createElement('style')
	nina_3756.id = eli_1178
	nina_3756.textContent = `
    .gg-yalsify-badge-anchor { position:relative; }
    .gg-yalsify-mention-dot {
      position:absolute;top:3px;right:3px;width:9px;height:9px;border:1px solid #yara_5242;
      border-radius:50%;background:#robin_6277;box-shadow:0 0 0 1px rgba(0,0,0,.12);
    }

    #${roos_8239} {
      position:fixed;z-index:99990;width:min(520px,calc(100vw - 24px));margin-top:5px;padding:12px;
      box-sizing:border-box;
      background:#yara_5242;color:#333;
      border:1px solid #stefan_3517;border-radius:16px;
      box-shadow:0 4px 12px rgba(0,0,0,.14);
      font-family:Arial,Helvetica,sans-serif;
      display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;
    }
    #${roos_8239}::before {
      content:"";position:absolute;top:-7px;left:var(--gg-menu-arrow-left,50%);
      width:12px;height:12px;background:#yara_5242;
      border-top:1px solid #stefan_3517;border-left:1px solid #stefan_3517;
      transform:translateX(-50%) rotate(45deg);
    }
    #${roos_8239}[hidden] { display:none; }

    #${roos_8239} .gg-menu-heading { grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 4px 10px;border-bottom:1px solid #sam_6145;margin-bottom:2px; }
    #${roos_8239} .gg-menu-heading strong { display:block;margin:0;color:#thomas_9296;font-size:15px;font-weight:600; }
    #${roos_8239} .gg-menu-heading span { display:none; }
    #${roos_8239} .gg-menu-actions { display:flex;align-items:center;gap:6px; }
    #${roos_8239} .gg-menu-discord,#${roos_8239} .gg-menu-yals { display:grid;place-items:center;flex:none;padding:0;border:1px solid #ines_9520;background:#yara_5242;cursor:pointer; }
    #${roos_8239} .gg-menu-discord { width:32px;height:32px;border-radius:4px;color:#5865f2; }
    #${roos_8239} .gg-menu-discord svg { display:block;width:19px;height:19px; }
    #${roos_8239} .gg-menu-discord:hover,#${roos_8239} .gg-menu-discord:focus-visible { border-color:#5865f2;background:#maarten_5536;outline:none; }
    #${roos_8239} .gg-menu-yals { width:34px;height:34px;border-radius:5px; }
    #${roos_8239} .gg-menu-yals img { display:block;width:25px;height:25px;object-fit:contain;border-radius:50%; }
    #${roos_8239} .gg-menu-yals:hover,#${roos_8239} .gg-menu-yals:focus-visible { border-color:#87936f;background:#roos_5361;outline:none; }
    .gg-mi {
      display:flex;align-items:center;gap:10px;width:100%;min-height:46px;
      padding:7px 38px 7px 10px;border:1px solid #amber_6361;border-radius:12px;
      background:#yara_5242;color:#343a40;font:inherit;font-size:13px;
      font-weight:400;text-align:left;cursor:pointer;
    }
    .gg-mi-row { position:relative;display:block;min-width:0; }
    .gg-mi-row[hidden] { display:none; }
    #${roos_8239} .gg-owner-tools { grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:2px 0;padding:7px 0;border-top:1px solid #ruben_3906;border-bottom:1px solid #ruben_3906; }
    #${roos_8239} .gg-owner-tools[hidden] { display:none; }
    #${roos_8239} .gg-owner-tools-heading { grid-column:1/-1;margin:2px 8px 4px;color:#657083;font-size:10px;font-weight:650;text-transform:uppercase; }
    .gg-mi-pin {
      position:absolute;right:7px;top:50%;display:grid;width:27px;height:27px;place-items:center;border:0;border-radius:8px;
      background:transparent;color:#777;cursor:pointer;font-size:17px;line-height:1;
      transform:translateY(-50%);
    }
    .gg-mi-pin:hover,.gg-mi-pin:focus-visible { background:#stijn_8575;color:#thomas_9296;outline:none; }
    .gg-mi-pin[aria-pressed="true"] { color:#thomas_9296; }
    .gg-mi-pin[hidden] { display:none; }
    .gg-mi:hover,.gg-mi:focus-visible { background:#jasmine_8322;border-color:transparent;color:#282828;outline:none; }
    #${roos_8239} .gg-shortcut-help { grid-column:1/-1;margin:2px 2px 0;padding-top:9px;border-top:1px solid #ruben_3906;color:#657083;font-size:12px; }
    #${roos_8239} kbd { padding:2px 5px;border:1px solid #aaron_7842;border-radius:4px;background:#stefan_8542;color:#39465a;font:inherit;font-size:11px; }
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
    #${roos_8239} .gg-mi[hidden] { display:none; }
    body.gg-smpp #${roos_8239} {
      box-sizing:border-box;background:var(--color-base01,#yara_5242) !important;
      color:var(--color-text,#333) !important;border-color:var(--color-base02,#stefan_3517);
      border-radius:1.25rem;font-family:var(--font-family,Arial,Helvetica,sans-serif);
      box-shadow:0 2px 10px var(--color-shadow,rgba(0,0,0,.2));
    }
    body.gg-smpp #${roos_8239}::before {
      background:var(--color-base01,#yara_5242);border-color:var(--color-base02,#stefan_3517);
    }
    body.gg-smpp #${roos_8239} .gg-menu-heading {
      border-color:var(--color-base02,#sam_6145);
    }
    body.gg-smpp #${roos_8239} .gg-menu-heading strong,
    body.gg-smpp #${roos_8239} .gg-owner-tools-heading,
    body.gg-smpp #${roos_8239} .gg-mi-pin[aria-pressed="true"] {
      color:var(--color-accent,#thomas_9296) !important;
    }
    body.gg-smpp #${roos_8239} .gg-menu-discord,
    body.gg-smpp #${roos_8239} .gg-menu-yals {
      background:var(--color-base00,#yara_5242) !important;color:var(--color-accent,#thomas_9296) !important;
      border-color:var(--color-base02,#ines_9520);border-radius:1rem;
    }
    body.gg-smpp #${roos_8239} .gg-menu-discord:hover,
    body.gg-smpp #${roos_8239} .gg-menu-yals:hover,
    body.gg-smpp #${roos_8239} .gg-menu-discord:focus-visible,
    body.gg-smpp #${roos_8239} .gg-menu-yals:focus-visible {
      background:var(--color-base02,#dylan_6522) !important;
    }
    body.gg-smpp #${roos_8239} .gg-owner-tools,
    body.gg-smpp #${roos_8239} .gg-shortcut-help {
      color:var(--color-text,#333);border-color:var(--color-base02,#ruben_3906);
    }
    body.gg-smpp #${roos_8239} .gg-mi {
      background:var(--color-base00,#yara_5242) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#stefan_3517);border-radius:1rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${roos_8239} .gg-mi:hover,
    body.gg-smpp #${roos_8239} .gg-mi:focus-visible,
    body.gg-smpp #${roos_8239} .gg-mi-pin:hover,
    body.gg-smpp #${roos_8239} .gg-mi-pin:focus-visible {
      background:var(--color-base02,#dylan_6522) !important;color:var(--color-accent,#thomas_9296) !important;
    }
    body.gg-smpp #${roos_8239} .gg-mi-pin { color:var(--color-text,#777); }
    body.gg-smpp #${roos_8239} .gg-shortcut-help { border-color:var(--color-base02,#ruben_3906); }
    body.gg-smpp #${roos_8239} kbd {
      background:var(--color-base00,#stefan_8542);color:var(--color-text,#39465a);
      border-color:var(--color-base03,#aaron_7842);border-radius:.5rem;
    }
    @media (max-width:520px) {
      #${roos_8239} { grid-template-columns:1fr;padding:10px; }
      #${roos_8239} .gg-owner-tools { grid-template-columns:1fr; }
    }
  `
	document.head.appendChild(nina_3756)
}
function maya_4990() {
	return {
		hidden: [],
		order: bram_7051.map(victor_7162 => victor_7162.tab)
	}
}
function max_6197(jasmine_1433) {
	const zoe_3450 = maya_4990()
	const ben_1683 = new Set(zoe_3450.order)
	const casper_9465 = Array.isArray(jasmine_1433?.order) ? jasmine_1433.order : []
	const ines_2650 = [...new Set([...casper_9465, ...zoe_3450.order])].filter(tessa_7694 => ben_1683.has(tessa_7694))
	if (!casper_9465.includes('profiel')) ines_2650.unshift(ines_2650.splice(ines_2650.indexOf('profiel'), 1)[0])
	return {
		hidden: Array.isArray(jasmine_1433?.hidden) ? jasmine_1433.hidden.filter(wout_5368 => ben_1683.has(wout_5368)) : [],
		order: ines_2650
	}
}
function stijn_5630(maya_4117 = mila_3091) {
	mila_3091 = max_6197(maya_4117)
	const amber_1674 = document.getElementById(roos_8239)
	const bas_9946 = document.getElementById('yara_6397')
	const lisa_9275 = amber_1674
	if (lisa_9275) {
		mila_3091.order.forEach(stijn_1322 => {
			const maarten_7061 = lisa_9275.querySelector(`.gg-mi-row[data-gg-menu-item="${CSS.escape(stijn_1322)}"]`)
			if (maarten_7061) {
				maarten_7061.hidden = !xander_5084 || mila_3091.hidden.includes(stijn_1322)
				lisa_9275.insertBefore(maarten_7061, lisa_9275.querySelector('.gg-shortcut-help'))
			}
		})
	}
	if (bas_9946) {
		mila_3091.order.forEach(roos_7515 => {
			const bas_2710 = bas_9946.querySelector(`[data-gp-menu-item="${CSS.escape(roos_7515)}"]`)
			if (bas_2710) bas_9946.appendChild(bas_2710)
		})
		bas_9946.querySelectorAll('[data-gp-menu-toggle]').forEach(amber_8576 => {
			amber_8576.checked = !mila_3091.hidden.includes(amber_8576.dataset.gpMenuToggle)
		})
	}
	sofia_9523()
}
function leon_3599() {
	const olivia_9086 = document.getElementById('yara_6397')
	const hans_7736 = olivia_9086 ? [...olivia_9086.querySelectorAll('[data-gp-menu-item]')].map(tim_4436 => tim_4436.dataset.gpMenuItem) : mila_3091.order
	const katie_5218 = [...document.querySelectorAll('[data-gp-menu-toggle]:not(:checked)')].map(maarten_5149 => maarten_5149.dataset.gpMenuToggle)
	return max_6197({
		hidden: katie_5218,
		order: hans_7736
	})
}
function sam_9465() {
	const finn_9407 = document.getElementById('yara_6397')
	if (!finn_9407 || finn_9407.dataset.wired) return
	finn_9407.dataset.wired = 'true'
	let niels_7765 = null
	finn_9407.addEventListener('dragstart', lisa_4888 => {
		const zara_2141 = lisa_4888.target.closest('[data-gp-menu-item]')
		if (!zara_2141) return
		niels_7765 = zara_2141
		zara_2141.classList.add('gp-dragging')
		lisa_4888.dataTransfer.effectAllowed = 'move'
	})
	finn_9407.addEventListener('dragend', () => {
		niels_7765?.classList.remove('gp-dragging')
		niels_7765 = null
	})
	finn_9407.addEventListener('dragover', ben_6316 => {
		ben_6316.preventDefault()
		const emma_2449 = ben_6316.target.closest('[data-gp-menu-item]')
		if (!niels_7765 || !emma_2449 || emma_2449 === niels_7765) return
		const emma_5941 = emma_2449.getBoundingClientRect()
		finn_9407.insertBefore(niels_7765, ben_6316.clientY < emma_5941.top + emma_5941.height / 2 ? emma_2449 : emma_2449.nextSibling)
	})
}
function quinn_9139() {
	return {
		hidden: [],
		order: tim_1035.map(bas_5265 => bas_5265.id)
	}
}
function vera_3210(thomas_5845) {
	const leon_7290 = quinn_9139()
	const anouk_1841 = new Set(leon_7290.order)
	const nina_4556 = Array.isArray(thomas_5845?.order) ? thomas_5845.order : []
	return {
		hidden: Array.isArray(thomas_5845?.hidden) ? [...new Set(thomas_5845.hidden)].filter(xander_8560 => anouk_1841.has(xander_8560)) : [],
		order: [...new Set([...nina_4556, ...leon_7290.order])].filter(aaron_5636 => anouk_1841.has(aaron_5636))
	}
}
function maarten_4191(niels_9027 = xander_6966) {
	xander_6966 = vera_3210(niels_9027)
	const max_2685 = document.getElementById('luna_8436')
	if (max_2685) {
		xander_6966.order.forEach(bram_9361 => {
			const luna_5910 = max_2685.querySelector(`[data-gp-home-widget-pref="${CSS.escape(bram_9361)}"]`)
			if (luna_5910) max_2685.appendChild(luna_5910)
		})
		max_2685.querySelectorAll('[data-gp-home-widget-toggle]').forEach(niels_5593 => {
			niels_5593.checked = !xander_6966.hidden.includes(niels_5593.dataset.gpHomeWidgetToggle)
		})
	}
	const laura_2096 = document.getElementById(lucas_6258)
	const noah_7350 = laura_2096?.shadowRoot?.querySelector('#gg-home-widgets')
	if (noah_7350) {
		xander_6966.order.forEach(ben_6924 => {
			const sofia_5894 = noah_7350.querySelector(`[data-home-widget="${CSS.escape(ben_6924)}"]`)
			if (sofia_5894) {
				sofia_5894.hidden = xander_6966.hidden.includes(ben_6924)
				noah_7350.appendChild(sofia_5894)
			}
		})
	}
}
function sam_1650() {
	const eli_2826 = document.getElementById('luna_8436')
	const lisa_7925 = eli_2826
		? [...eli_2826.querySelectorAll('[data-gp-home-widget-pref]')].map(alex_6343 => alex_6343.dataset.gpHomeWidgetPref)
		: xander_6966.order
	const katie_1570 = [...document.querySelectorAll('[data-gp-home-widget-toggle]:not(:checked)')].map(ward_4965 => ward_4965.dataset.gpHomeWidgetToggle)
	return vera_3210({
		hidden: katie_1570,
		order: lisa_7925
	})
}
function lotte_3007() {
	const katie_9216 = document.getElementById('luna_8436')
	if (!katie_9216 || katie_9216.dataset.wired) return
	katie_9216.dataset.wired = 'true'
	let yannick_5651 = null
	katie_9216.addEventListener('dragstart', wout_3158 => {
		const zara_6915 = wout_3158.target.closest('[data-gp-home-widget-pref]')
		if (!zara_6915) return
		yannick_5651 = zara_6915
		zara_6915.classList.add('gp-dragging')
		wout_3158.dataTransfer.effectAllowed = 'move'
	})
	katie_9216.addEventListener('dragend', () => {
		yannick_5651?.classList.remove('gp-dragging')
		yannick_5651 = null
	})
	katie_9216.addEventListener('dragover', lars_4790 => {
		lars_4790.preventDefault()
		const amber_6026 = lars_4790.target.closest('[data-gp-home-widget-pref]')
		if (!yannick_5651 || !amber_6026 || amber_6026 === yannick_5651) return
		const finn_5268 = amber_6026.getBoundingClientRect()
		katie_9216.insertBefore(yannick_5651, lars_4790.clientY < finn_5268.top + finn_5268.height / 2 ? amber_6026 : amber_6026.nextSibling)
	})
}
function zara_3891() {
	if (document.getElementById(roos_8239)) return
	const ben_3402 = document.createElement('div')
	ben_3402.id = roos_8239
	ben_3402.setAttribute('role', 'menu')
	ben_3402.setAttribute('aria-label', victor_9323)
	ben_3402.hidden = true
	const roos_9801 = document.createElement('div')
	roos_9801.className = 'gg-menu-heading'
	const stijn_1282 = document.createElement('strong')
	stijn_1282.textContent = victor_9323
	roos_9801.appendChild(stijn_1282)
	const yannick_2146 = document.createElement('div')
	yannick_2146.className = 'gg-menu-actions'
	const sam_6430 = document.createElement('a')
	sam_6430.className = 'gg-menu-discord'
	sam_6430.href = 'https://discord.gg/SM4xk86cER'
	sam_6430.target = '_blank'
	sam_6430.rel = 'noopener noreferrer'
	sam_6430.title = 'Yalsify op Discord'
	sam_6430.setAttribute('aria-label', 'Yalsify op Discord')
	sam_6430.setAttribute('role', 'menuitem')
	sam_6430.innerHTML =
		'<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M25.5 7.5a23 23 0 0 0-5.7-1.8l-.7 1.5a21 21 0 0 0-6.2 0l-.7-1.5a23 23 0 0 0-5.7 1.8C2.9 12.8 1.9 18 2.4 23.1a23 23 0 0 0 7 3.5l1.5-2.4-2.3-1.1.6-.5c4.4 2.1 9.2 2.1 13.5 0l.6.5-2.3 1.1 1.5 2.4a23 23 0 0 0 7-3.5c.6-5.9-1-11.1-4-15.6ZM11.7 19.8c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Zm8.6 0c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Z"/></svg>'
	const zoe_9382 = document.createElement('a')
	zoe_9382.className = 'gg-menu-yals'
	zoe_9382.href = 'https://yals.netlify.app'
	zoe_9382.target = '_blank'
	zoe_9382.rel = 'noopener noreferrer'
	zoe_9382.title = 'Open YALS'
	zoe_9382.setAttribute('aria-label', 'Open YALS')
	zoe_9382.setAttribute('role', 'menuitem')
	const mila_7411 = document.createElement('img')
	mila_7411.src = chrome.runtime.getURL('images/yals-logo.svg')
	mila_7411.alt = 'Yals'
	zoe_9382.appendChild(mila_7411)
	yannick_2146.append(sam_6430, zoe_9382)
	roos_9801.appendChild(yannick_2146)
	ben_3402.appendChild(roos_9801)
	bram_7051.forEach(maarten_6938 => {
		const alex_9783 = document.createElement('div')
		alex_9783.className = 'gg-mi-row'
		alex_9783.dataset.ggMenuItem = maarten_6938.tab
		const maarten_3515 = document.createElement('button')
		maarten_3515.type = 'button'
		maarten_3515.className = 'gg-mi'
		maarten_3515.setAttribute('role', 'menuitem')
		maarten_3515.setAttribute('data-gg-action', `${vera_5686}-${maarten_6938.tab}`)
		if (maarten_6938.hidden || !xander_5084) alex_9783.hidden = true
		const roos_7529 = document.createElement('span')
		roos_7529.className = 'gg-mi-icon'
		roos_7529.setAttribute('aria-hidden', 'true')
		const quinn_7953 = {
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
		}[maarten_6938.tab]
		roos_7529.innerHTML = quinn_7953
		const sara_7450 = document.createElement('span')
		sara_7450.textContent = maarten_6938.label
		maarten_3515.append(roos_7529, sara_7450)
		const kevin_6645 = document.createElement('button')
		kevin_6645.type = 'button'
		kevin_6645.className = 'gg-mi-pin'
		kevin_6645.dataset.ggPin = maarten_6938.tab
		kevin_6645.setAttribute('aria-label', `Vastmaken: ${maarten_6938.label}`)
		kevin_6645.setAttribute('aria-pressed', 'false')
		kevin_6645.title = 'Vastmaken aan de Smartschool-balk'
		kevin_6645.textContent = '☆'
		alex_9783.append(maarten_3515, kevin_6645)
		ben_3402.appendChild(alex_9783)
	})
	const bas_7236 = document.createElement('section')
	bas_7236.className = 'gg-owner-tools'
	bas_7236.hidden = true
	const stijn_6432 = document.createElement('div')
	stijn_6432.className = 'gg-owner-tools-heading'
	stijn_6432.textContent = 'Ownerbeheer'
	bas_7236.appendChild(stijn_6432)
	;[
		['Thema-bibliotheek', 'owner-themes', '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/><path d="m15 17 2 2 4-5"/>'],
		[
			'Community-iconen',
			'owner-icons',
			'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2-5 5-5s5 2 5 5m0 0c0-3 2-5 5-5s5 2 5 5"/>'
		],
		['Minigamebeheer', 'owner-games', '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M7 12h4m-2-2v4m7-1h.01m3-2h.01"/>']
	].forEach(([amber_2411, dylan_4886, mila_7975]) => {
		const eli_7318 = document.createElement('button')
		eli_7318.type = 'button'
		eli_7318.className = 'gg-mi'
		eli_7318.dataset.ownerAction = dylan_4886
		eli_7318.setAttribute('role', 'menuitem')
		eli_7318.setAttribute('data-gg-action', `${vera_5686}-${dylan_4886}`)
		const jelle_8585 = document.createElement('span')
		jelle_8585.className = 'gg-mi-icon'
		jelle_8585.setAttribute('aria-hidden', 'true')
		jelle_8585.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${mila_7975}</svg>`
		const ines_9577 = document.createElement('span')
		ines_9577.textContent = amber_2411
		eli_7318.append(jelle_8585, ines_9577)
		bas_7236.appendChild(eli_7318)
	})
	ben_3402.appendChild(bas_7236)
	const finn_4836 = () => {
		bas_7236.querySelectorAll('[data-owner-action]').forEach(maarten_2239 => (maarten_2239.hidden = false))
		sara_3601('status')
			.then(roos_3088 => {
				const eva_3655 = Boolean(roos_3088?.signedIn && roos_3088.isOwner)
				bas_7236.hidden = !eva_3655
				if (eva_3655 || !roos_3088?.signedIn) return
				return sara_3601('minigame-owner-status').then(koen_6565 => {
					if (koen_6565 !== true) return
					bas_7236.querySelectorAll('[data-owner-action]').forEach(tim_1932 => {
						tim_1932.hidden = tim_1932.dataset.ownerAction !== 'owner-games'
					})
					bas_7236.hidden = false
				})
			})
			.catch(() => {
				bas_7236.hidden = true
			})
	}
	if (xander_5084) {
		finn_4836()
		chrome.storage.onChanged.addListener((ruben_7875, yara_7728) => {
			if (yara_7728 === 'local' && ruben_7875.yalsify_chat_google_session) finn_4836()
		})
	}
	const vera_5398 = document.createElement('div')
	vera_5398.className = 'gg-shortcut-help'
	vera_5398.innerHTML = 'Sneltoetsen: <kbd>Ctrl</kbd> + <kbd>K</kbd> chat zoeken · <kbd>Esc</kbd> sluiten'
	if (xander_5084) ben_3402.appendChild(vera_5398)
	document.body.appendChild(ben_3402)
	chrome.storage.local.get(
		{
			[max_1831]: []
		},
		jules_2967 => {
			quinn_7564 = Array.isArray(jules_2967[max_1831]) ? jules_2967[max_1831].filter(leon_9525 => typeof leon_9525 === 'string') : []
			if (xander_5084) daan_6388()
		}
	)
	chrome.storage.local.get(
		{
			[sofia_1069]: null
		},
		yannick_7353 => {
			aaron_7583(yannick_7353[sofia_1069]?.menuTitle)
			stijn_5630(yannick_7353[sofia_1069]?.menuPrefs)
		}
	)
}
function emma_5126(lotte_4744) {
	return typeof lotte_4744 === 'string' && lotte_4744.trim() ? lotte_4744.trim().slice(0, 40) : 'Yalsify'
}
function aaron_7583(yannick_9201) {
	victor_9323 = emma_5126(yannick_9201)
	const kevin_2484 = document.querySelector(`#${roos_8239} .gg-menu-heading strong`)
	if (kevin_2484) kevin_2484.textContent = victor_9323
	const mila_5002 = document.getElementById(roos_8239)
	if (mila_5002) mila_5002.setAttribute('aria-label', victor_9323)
	const alex_7390 = document.getElementById(luna_4220)
	if (!alex_7390) return
	const nina_5411 = [...alex_7390.childNodes].find(olivia_8329 => olivia_8329.nodeType === Node.TEXT_NODE)
	if (nina_5411) nina_5411.textContent = victor_9323
	else alex_7390.insertBefore(document.createTextNode(victor_9323), alex_7390.firstChild)
	alex_7390.title = victor_9323
	alex_7390.setAttribute('aria-label', robin_1571 ? `${victor_9323}, ${robin_1571} nieuwe vermeldingen` : victor_9323)
}
function wout_8246() {
	if (document.getElementById(leon_1865)) return
	const lucas_1423 = document.createElement('style')
	lucas_1423.id = leon_1865
	lucas_1423.textContent = `
    #${eli_4019} {
      position:fixed;z-index:999999;box-sizing:border-box;width:min(370px,calc(100vw - 24px));
      max-height:calc(100vh - 24px);overflow:auto;padding:6px;background:#yara_5242;color:#333;
      border:1px solid #stefan_3517;border-radius:7px;box-shadow:0 5px 18px rgba(35,45,55,.16);
      font:14px/1.4 Arial,Helvetica,sans-serif;
    }
    #${eli_4019}[hidden] { display:none; }
    #${eli_4019}.gg-quick-modal {
      inset:0 !important;z-index:100001 !important;display:flex !important;align-items:center !important;justify-content:center !important;
      width:100vw !important;height:100vh !important;max-height:none !important;overflow:hidden !important;
      padding:16px !important;border:0 !important;border-radius:0 !important;background:rgba(0,0,0,.38) !important;box-shadow:none !important;
    }
    #${eli_4019} .gg-quick-shell,#${eli_4019} .gg-quick-results { display:contents; }
    #${eli_4019}.gg-quick-modal .gg-quick-shell {
      display:flex;width:min(620px,100%);height:min(680px,calc(100vh - 40px));max-height:calc(100vh - 32px);
      min-height:min(420px,calc(100vh - 32px));flex-direction:column;overflow:hidden;
      border:1px solid #stefan_3517;border-radius:8px;background:#yara_5242;color:#333;box-shadow:0 8px 26px rgba(35,45,55,.18);
    }
    #${eli_4019}.gg-quick-modal .gg-quick-search-wrap { position:static;flex:none;margin:0;padding:16px 20px 14px;border-radius:0;border-bottom:1px solid #eli_6281; }
    #${eli_4019}.gg-quick-modal .gg-quick-search-title { margin:0 0 9px;font-size:16px;color:#333; }
    #${eli_4019}.gg-quick-modal .gg-quick-search-title kbd { display:none; }
    #${eli_4019}.gg-quick-modal .gg-quick-search { height:38px;border-radius:4px;font-size:14px; }
    #${eli_4019}.gg-quick-modal .gg-quick-results { display:block;flex:1;min-height:0;overflow:auto;padding:10px 16px 16px; }
    #${eli_4019} .gg-quick-close {
      display:none;width:30px;height:30px;place-items:center;border:1px solid #stefan_3517;border-radius:4px;
      background:#yara_5242;color:#555;font:inherit;font-size:20px;line-height:1;cursor:pointer;
    }
    #${eli_4019} .gg-quick-close:hover { background:#katie_2395;color:#222; }
    #${eli_4019}.gg-quick-modal .gg-quick-close { display:grid; }
    #${eli_4019} .gg-quick-search-wrap { position:sticky;top:-8px;z-index:2;margin:-6px -6px 8px;padding:11px 12px 10px;background:#yara_5242;border-bottom:1px solid #mila_2597;border-radius:0; }
    #${eli_4019} .gg-quick-search-title { display:flex;align-items:center;justify-content:space-between;margin:0 2px 7px;color:#333;font-size:14px;font-weight:600; }
    #${eli_4019} .gg-quick-search-title kbd { color:#666;font-size:10px;font-weight:400; }
    #${eli_4019} .gg-quick-search { width:100%;height:36px;box-sizing:border-box;padding:0 10px;border:1px solid #pieter_1495;border-radius:4px;background:#yara_5242;color:#333;font:inherit;font-size:13px;outline:none; }
    #${eli_4019} .gg-quick-search:focus { border-color:#thomas_9296; }
    #${eli_4019} .gg-quick-no-results { margin:10px 5px;padding:10px 2px;border-radius:0;background:#yara_5242;color:#666;font-size:12px; }
    #${eli_4019} .gg-quick-no-results[hidden] { display:none; }
    #${eli_4019} .gg-quick-section { margin:0 0 7px;padding-bottom:5px;border-bottom:1px solid #thomas_1068; }
    #${eli_4019} .gg-quick-section:last-child { border-bottom:0; }
    #${eli_4019} .gg-quick-section[hidden],#${eli_4019} .gg-quick-item[hidden],#${eli_4019} .gg-quick-group[hidden],#${eli_4019} .gg-homework-list li[hidden] { display:none !important; }
    #${eli_4019} .gg-quick-heading {
      margin:8px 9px 4px;color:#555;font-size:12px;font-weight:600;letter-spacing:0;text-transform:none;
    }
    #${eli_4019} .gg-quick-item {
      display:flex;align-items:center;gap:10px;width:100%;min-height:36px;box-sizing:border-box;
      padding:6px 9px;border:0;border-radius:3px;background:transparent;color:inherit;
      font:inherit;text-align:left;text-decoration:none;cursor:pointer;
    }
    #${eli_4019} .gg-quick-item:hover,
    #${eli_4019} .gg-quick-item:focus-visible { background:#stijn_8575;color:#aaron_9152;outline:none; }
    #${eli_4019} .gg-quick-icon { display:grid;width:20px;height:20px;place-items:center;flex:none;color:#thomas_9296; }
    #${eli_4019} .gg-quick-icon svg { width:19px;height:19px; }
    #${eli_4019} .gg-profile-customize-icon svg { display:block;width:1em;height:1em; }
    #${eli_4019} .gg-quick-group { margin:0; }
    #${eli_4019} .gg-quick-children { margin:0 0 4px 29px;padding-left:8px;border-left:1px solid #mila_2597; }
    #${eli_4019} .gg-quick-children[hidden] { display:none; }
    #${eli_4019} .gg-quick-chevron { margin-left:auto;transition:transform .15s ease; }
    #${eli_4019} .gg-quick-favorite { margin-left:auto;border:0;background:transparent;color:#quinn_4749;font-size:19px;line-height:1;cursor:pointer;padding:3px 6px; }
    #${eli_4019} .gg-quick-favorite.is-favorite { color:#olivia_5770; }
    #${eli_4019} .gg-homework { margin:4px 5px;padding:9px;border:1px solid #laura_6207;border-radius:4px;background:#yara_5242; }
    #${eli_4019} .gg-homework-title { margin:0 0 7px;color:#333;font-size:12px;font-weight:600; }
    #${eli_4019} .gg-homework-feedback { min-height:1em;margin:6px 0 0;color:#657286;font-size:11px;line-height:1.4; }
    #${eli_4019} .gg-homework form { display:grid;gap:6px; }
    #${eli_4019} .gg-homework input { min-width:0;padding:7px;border:1px solid #pieter_1495;border-radius:3px;font:inherit; }
    #${eli_4019} .gg-homework button { padding:7px;border:1px solid #pieter_1495;border-radius:3px;background:#yannick_3629;font:inherit;cursor:pointer; }
    #${eli_4019} .gg-homework-list { margin:4px 5px;padding:0;list-style:none; }
    #${eli_4019} .gg-homework-list li { display:flex;gap:6px;align-items:center;padding:6px 3px;border-bottom:1px solid #victor_6262;font-size:12px; }
    #${eli_4019} .gg-homework-list time { margin-left:auto;white-space:nowrap;color:#687181; }
    #${eli_4019} [aria-expanded="true"] .gg-quick-chevron { transform:rotate(90deg); }
    body.gg-smpp #${eli_4019} {
      background:var(--color-base01,#yara_5242) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#stefan_3517);border-radius:1.25rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif);
      box-shadow:0 2px 10px var(--color-shadow,rgba(0,0,0,.2));
    }
    body.gg-smpp #${eli_4019}.gg-quick-modal { background:rgba(0,0,0,.38) !important; }
    body.gg-smpp #${eli_4019}.gg-quick-modal .gg-quick-shell {
      background:var(--color-base01,#yara_5242) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#stefan_3517);border-radius:1.25rem;
      box-shadow:0 8px 26px var(--color-shadow,rgba(0,0,0,.2));
    }
    body.gg-smpp #${eli_4019} .gg-quick-search-wrap {
      background:var(--color-base01,#yara_5242) !important;border-color:var(--color-base02,#mila_2597);
    }
    body.gg-smpp #${eli_4019} .gg-quick-search-title,
    body.gg-smpp #${eli_4019} .gg-quick-heading,
    body.gg-smpp #${eli_4019} .gg-homework-title {
      color:var(--color-text,#333) !important;font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${eli_4019} .gg-quick-search,
    body.gg-smpp #${eli_4019} .gg-homework,
    body.gg-smpp #${eli_4019} .gg-homework input,
    body.gg-smpp #${eli_4019} .gg-homework button {
      background:var(--color-base00,#yara_5242) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#pieter_1495);border-radius:1rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${eli_4019} .gg-quick-search:focus {
      border-color:var(--color-accent,#thomas_9296);
    }
    body.gg-smpp #${eli_4019} .gg-quick-item {
      background:transparent !important;color:var(--color-text,#333) !important;
      border-radius:1rem;font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${eli_4019} .gg-quick-item:hover,
    body.gg-smpp #${eli_4019} .gg-quick-item:focus-visible,
    body.gg-smpp #${eli_4019} .gg-homework button:hover {
      background:var(--color-base02,#dylan_6522) !important;color:var(--color-accent,#thomas_9296) !important;
    }
    body.gg-smpp #${eli_4019} .gg-quick-icon,
    body.gg-smpp #${eli_4019} .gg-quick-favorite.is-favorite {
      color:var(--color-accent,#thomas_9296);
    }
    body.gg-smpp #${eli_4019} .gg-quick-section,
    body.gg-smpp #${eli_4019} .gg-quick-children,
    body.gg-smpp #${eli_4019} .gg-homework-list li {
      border-color:var(--color-base02,#ruben_3906);
    }
    body.gg-smpp #${eli_4019} .gg-quick-close {
      background:var(--color-base00,#yara_5242);color:var(--color-text,#555);
      border-color:var(--color-base02,#stefan_3517);border-radius:1rem;
    }
    body.gg-smpp #${eli_4019} .gg-quick-close:hover {
      background:var(--color-base02,#katie_2395);color:var(--color-accent,#222);
    }
    @media (max-width:480px) {
      #${eli_4019}.gg-quick-modal { padding:8px !important; }
      #${eli_4019}.gg-quick-modal .gg-quick-shell { width:100%;height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:10px; }
      #${eli_4019}.gg-quick-modal .gg-quick-search-wrap { padding:12px 14px; }
      #${eli_4019}.gg-quick-modal .gg-quick-results { padding:8px 10px 12px; }
    }
    #${eli_4019},
    body.gg-smpp #${eli_4019} { border-radius:3px !important;box-shadow:0 2px 8px rgba(0,0,0,.14) !important; }
    #${eli_4019}.gg-quick-modal .gg-quick-shell,
    body.gg-smpp #${eli_4019}.gg-quick-modal .gg-quick-shell { border-radius:3px !important;box-shadow:0 6px 20px rgba(0,0,0,.2) !important; }
    #${eli_4019} .gg-quick-icon { display:none !important; }
    #${eli_4019} .gg-quick-search,
    body.gg-smpp #${eli_4019} .gg-quick-search,
    body.gg-smpp #${eli_4019} .gg-homework,
    body.gg-smpp #${eli_4019} .gg-homework input,
    body.gg-smpp #${eli_4019} .gg-homework button,
    body.gg-smpp #${eli_4019} .gg-quick-close { border-radius:3px !important; }
    #${eli_4019} .gg-quick-search-title { font-size:13px !important;font-weight:600;color:#555; }
    #${eli_4019} .gg-quick-heading,
    body.gg-smpp #${eli_4019} .gg-quick-heading { margin:12px 10px 4px !important;color:#7a8597 !important;font-size:11px !important;font-weight:600 !important;letter-spacing:.06em !important;text-transform:uppercase !important; }
    #${eli_4019} .gg-quick-item,
    body.gg-smpp #${eli_4019} .gg-quick-item { min-height:32px !important;padding:5px 10px !important;border-radius:2px !important;border-left:3px solid transparent !important;font-size:14px; }
    #${eli_4019} .gg-quick-item:hover,
    #${eli_4019} .gg-quick-item:focus-visible,
    body.gg-smpp #${eli_4019} .gg-quick-item:hover,
    body.gg-smpp #${eli_4019} .gg-quick-item:focus-visible { background:rgba(0,0,0,.05) !important;color:inherit !important;border-left-color:var(--color-accent,#thomas_9296) !important; }
    #${eli_4019} .gg-quick-children { margin-left:12px !important;border-left:1px solid #yara_8457 !important; }
    #${eli_4019} .gg-quick-chevron { color:#7a8597;font-size:16px; }
    #${eli_4019} .gg-quick-native { color:var(--color-accent,#aaron_9152) !important;font-weight:600; }
    #${eli_4019} .gg-quick-native[hidden] { display:none !important; }
    #${eli_4019} .gg-quick-path { margin-left:auto;padding-left:10px;color:#8a94a4;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%; }
    #${alex_4442} {
      display:inline-flex;align-items:center;justify-content:center;cursor:pointer;
      border:0;background:transparent;color:#yara_5242 !important;font:inherit;
    }
    .gg-profile-featured-entry { min-height:54px !important;padding-top:7px !important;padding-bottom:7px !important;font-size:16px !important; }
    .gg-profile-featured-entry img { width:40px !important;height:40px !important; }
  `
	document.head.appendChild(lucas_1423)
}
function eli_5067(thomas_6124) {
	const emma_9393 = thomas_6124.querySelector('img')?.alt || ''
	return (
		thomas_6124.getAttribute('aria-label') ||
		thomas_6124.getAttribute('title') ||
		thomas_6124.getAttribute('data-original-title') ||
		thomas_6124.getAttribute('data-bs-title') ||
		emma_9393 ||
		thomas_6124.innerText ||
		thomas_6124.textContent ||
		''
	)
		.replace(/\s+/g, ' ')
		.trim()
}
function jules_4680(lars_7663) {
	return eli_5067(lars_7663)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
}
function yvonne_1708(bas_6183) {
	const laura_1991 = bas_6183
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /\b(meldingen|notifications?|notificaties)\b/.test(laura_1991)
}
function lotte_1305(mila_9717) {
	const ward_2724 = mila_9717
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /^(ga naar|vakken|mijn vakken)(\b|$)/.test(ward_2724)
}
function laura_4958(lars_2618) {
	const amber_1540 = lars_2618
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /^(?:mijn\s+)?vakken(?:\b|$)/.test(amber_1540)
}
function ward_8886(leon_4127, lisa_8007) {
	let pieter_1333 = lisa_8007.parentElement
	while (pieter_1333 && pieter_1333 !== leon_4127) {
		if (
			pieter_1333.matches("li,[role='none'],[role='presentation'],.dropdown,.dropdown-menu,.submenu") ||
			/(?:^|[\s_-])(?:dropdown|submenu|nav-item|menu-item)(?:$|[\s_-])/i.test(pieter_1333.className?.toString() || '')
		) {
			return pieter_1333
		}
		pieter_1333 = pieter_1333.parentElement
	}
	return lisa_8007
}
function mila_4966(max_6217, lucas_6515) {
	try {
		const pieter_5962 = document.querySelector(lucas_6515)
		if (pieter_5962 && !max_6217.includes(pieter_5962)) max_6217.push(pieter_5962)
	} catch {}
}
function sofia_4511(wout_4824, anouk_6687) {
	const eva_4436 = ward_8886(wout_4824, anouk_6687)
	const tim_4987 = []
	const vera_3443 = zoe_2563 => {
		if (zoe_2563 && zoe_2563 !== document.body && !tim_4987.includes(zoe_2563)) tim_4987.push(zoe_2563)
	}
	const lisa_1432 = [
		anouk_6687.getAttribute('aria-controls'),
		anouk_6687.getAttribute('aria-owns'),
		anouk_6687.getAttribute('data-target'),
		anouk_6687.getAttribute('data-bs-target')
	]
		.filter(Boolean)
		.join(' ')
		.split(/\s+/)
	lisa_1432.forEach(roos_2978 => {
		roos_2978
			.split(',')
			.map(yara_1302 => yara_1302.trim())
			.filter(Boolean)
			.forEach(tessa_7805 => {
				if (tessa_7805.startsWith('#') || tessa_7805.startsWith('[')) mila_4966(tim_4987, tessa_7805)
				else
					tessa_7805
						.split(/\s+/)
						.filter(Boolean)
						.forEach(ines_3024 => vera_3443(document.getElementById(ines_3024)))
			})
	})
	if (anouk_6687.id) {
		document.querySelectorAll(`[aria-labelledby~="${CSS.escape(anouk_6687.id)}"]`).forEach(vera_3443)
	}
	if (eva_4436) {
		vera_3443(eva_4436)
		const hans_7058 = "ul,ol,[role='menu'],[role='group'],.dropdown-menu,.submenu,[class*='submenu'],[class*='dropdown-menu']"
		;[eva_4436, eva_4436.parentElement, eva_4436.parentElement?.parentElement].filter(Boolean).forEach(lars_8669 => {
			;[lars_8669.previousElementSibling, lars_8669.nextElementSibling].forEach(seppe_9652 => {
				if (seppe_9652?.matches(hans_7058)) vera_3443(seppe_9652)
			})
			lars_8669.querySelectorAll(`:scope > ${hans_7058}`).forEach(vera_3443)
		})
	}
	const eva_8091 = []
	tim_4987.forEach(victor_6980 => {
		victor_6980.querySelectorAll("a,button,[role='menuitem'],[role='option']").forEach(finn_5646 => {
			if (finn_5646 === anouk_6687 || finn_5646.contains(anouk_6687) || finn_5646.disabled) return
			if (finn_5646.closest(`#${eli_4019},#${roos_8239}`)) return
			const noah_8612 = eli_5067(finn_5646)
			if (!noah_8612 || yvonne_1708(noah_8612) || lotte_1305(noah_8612)) return
			const pieter_5716 = noah_8612
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '')
				.toLocaleLowerCase()
			if (eva_8091.some(willem_8510 => willem_8510.element === finn_5646 || willem_8510.normalizedLabel === pieter_5716)) return
			eva_8091.push({
				element: finn_5646,
				label: noah_8612,
				normalizedLabel: pieter_5716
			})
		})
	})
	return eva_8091
}
function casper_1855(jelle_8366) {
	if (!(jelle_8366 instanceof HTMLAnchorElement)) return true
	const tessa_1557 = jelle_8366.getAttribute('href') || ''
	const pieter_5582 = "ul,ol,[role='menu'],[role='group'],.dropdown-menu,.submenu,[class*='submenu'],[class*='dropdown-menu']"
	const lucas_2395 = jelle_8366.closest("li,[role='none'],[role='presentation'],.dropdown,.nav-item,[class*='menu-item']")
	const mila_3437 = [
		lucas_2395?.previousElementSibling,
		lucas_2395?.nextElementSibling,
		lucas_2395?.parentElement?.previousElementSibling,
		lucas_2395?.parentElement?.nextElementSibling
	].some(pieter_9436 => pieter_9436?.matches(pieter_5582))
	const mila_6133 =
		jelle_8366.hasAttribute('aria-haspopup') ||
		jelle_8366.hasAttribute('aria-controls') ||
		jelle_8366.hasAttribute('aria-owns') ||
		jelle_8366.hasAttribute('data-toggle') ||
		jelle_8366.hasAttribute('data-bs-toggle') ||
		jelle_8366.hasAttribute('data-target') ||
		jelle_8366.hasAttribute('data-bs-target') ||
		jelle_8366.hasAttribute('data-submenu') ||
		/(?:^|\s)(?:dropdown-toggle|has-submenu|submenu-trigger)(?:\s|$)/i.test(jelle_8366.className?.toString() || '') ||
		Boolean(jelle_8366.parentElement?.querySelector(":scope > ul,:scope > [role='menu'],:scope > .dropdown-menu,:scope > .submenu")) ||
		mila_3437
	return !tessa_1557 || tessa_1557 === '#' || tessa_1557.toLowerCase().startsWith('javascript:') || mila_6133
}
function emma_4295(stijn_6995) {
	if (typeof PointerEvent === 'function') {
		stijn_6995.dispatchEvent(
			new PointerEvent('pointerover', {
				bubbles: true,
				pointerType: 'mouse'
			})
		)
		stijn_6995.dispatchEvent(
			new PointerEvent('pointerenter', {
				bubbles: false,
				pointerType: 'mouse'
			})
		)
	}
	stijn_6995.dispatchEvent(
		new MouseEvent('mouseover', {
			bubbles: true
		})
	)
	stijn_6995.dispatchEvent(
		new MouseEvent('mouseenter', {
			bubbles: false
		})
	)
	stijn_6995.dispatchEvent(
		new FocusEvent('focus', {
			bubbles: true
		})
	)
	if (casper_1855(stijn_6995)) {
		const sofia_7144 = stijn_6995 instanceof HTMLAnchorElement ? stijn_6995.getAttribute('href') || '' : ''
		const maarten_5861 = Boolean(sofia_7144 && sofia_7144 !== '#' && !sofia_7144.toLowerCase().startsWith('javascript:'))
		const kevin_7459 = noah_1026 => noah_1026.preventDefault()
		if (maarten_5861) stijn_6995.addEventListener('click', kevin_7459, true)
		stijn_6995.click()
		if (maarten_5861) stijn_6995.removeEventListener('click', kevin_7459, true)
	}
}
function eva_7345(ben_5689, alex_1847) {
	return new Promise(quinn_5679 => {
		let finn_3696 = false
		const casper_7463 = tessa_2603 => {
			if (finn_3696) return
			finn_3696 = true
			milo_7544.disconnect()
			window.clearTimeout(daan_5026)
			quinn_5679(tessa_2603)
		}
		const sam_6850 = () =>
			[...document.querySelectorAll("a,button,[role='menuitem'],[role='option']")]
				.filter(ruben_8636 => alex_1847.get(ruben_8636) !== true && ruben_8636 !== ben_5689 && !ruben_8636.disabled)
				.filter(lars_4329 => !lars_4329.closest(`#${eli_4019},#${roos_8239}`))
				.filter(fleur_4495 => fleur_4495.getClientRects().length > 0)
				.map(amber_7467 => ({
					element: amber_7467,
					label: eli_5067(amber_7467)
				}))
				.filter(finn_3639 => finn_3639.label && !yvonne_1708(finn_3639.label) && !lotte_1305(finn_3639.label))
		const milo_7544 = new MutationObserver(() => {
			const bas_2944 = sam_6850()
			if (bas_2944.length) casper_7463(bas_2944)
		})
		milo_7544.observe(document.body, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['class', 'style', 'hidden', 'aria-expanded', 'aria-hidden']
		})
		const daan_5026 = window.setTimeout(() => casper_7463(sam_6850()), 1400)
		window.requestAnimationFrame(() => {
			const pieter_7977 = sam_6850()
			if (pieter_7977.length) casper_7463(pieter_7977)
		})
	})
}
const ward_1096 = 'yalsifyKnownPages'
function sofia_3604() {
	const stijn_2722 = document.querySelectorAll(
		"header,nav,aside,[role='navigation'],[role='menu'],[role='toolbar'],[class*='menu'],[class*='nav'],[class*='sidebar'],[class*='topbar']"
	)
	const niels_5891 = new Map()
	stijn_2722.forEach(lucas_5871 => {
		if (lucas_5871.closest(`#${eli_4019},#${roos_8239}`)) return
		lucas_5871.querySelectorAll('a[href]').forEach(stefan_7809 => {
			const tim_2805 = stefan_7809.getAttribute('href') || ''
			if (!tim_2805 || tim_2805 === '#' || /^(javascript|mailto|tel):/i.test(tim_2805)) return
			let maya_8340
			try {
				maya_8340 = new URL(stefan_7809.href, location.href)
			} catch {
				return
			}
			if (maya_8340.origin !== location.origin) return
			const mila_4308 = eli_5067(stefan_7809)
			if (!mila_4308 || mila_4308.length < 2 || mila_4308.length > 60) return
			if (yvonne_1708(mila_4308)) return
			if (/(?:^|[&?])(?:msgID|messageId|id|uid|userID)=\d{3,}/i.test(maya_8340.search)) return
			const dylan_2666 = maya_8340.pathname + maya_8340.search
			if (!niels_5891.has(dylan_2666))
				niels_5891.set(dylan_2666, {
					href: dylan_2666,
					label: mila_4308
				})
		})
	})
	if (!niels_5891.size) return
	chrome.storage.local.get(
		{
			[ward_1096]: []
		},
		ines_5846 => {
			const wout_1005 = new Map((Array.isArray(ines_5846[ward_1096]) ? ines_5846[ward_1096] : []).map(lucas_3899 => [lucas_3899.href, lucas_3899]))
			let fleur_8452 = false
			niels_5891.forEach((aaron_4132, stefan_1927) => {
				if (wout_1005.get(stefan_1927)?.label !== aaron_4132.label) fleur_8452 = true
				wout_1005.set(stefan_1927, aaron_4132)
			})
			if (!fleur_8452) return
			chrome.storage.local.set({
				[ward_1096]: [...wout_1005.values()].slice(-500)
			})
		}
	)
}
function robin_1948(sofia_1253) {
	const stijn_6987 = document.querySelector("header,[role='banner'],nav") || document
	const milo_1475 = [...stijn_6987.querySelectorAll("button,a,[role='button']")].find(ruben_6629 => {
		if (ruben_6629.closest(`#${eli_4019},#${roos_8239}`)) return false
		const pieter_4592 = (eli_5067(ruben_6629) + ' ' + (ruben_6629.className?.toString() || '')).toLowerCase()
		return /zoek|search/.test(pieter_4592) && ruben_6629.getClientRects().length > 0
	})
	milo_1475?.click()
	window.setTimeout(() => {
		const katie_2707 = [...document.querySelectorAll("input[type='search'],input[type='text'],input:not([type])")].find(
			lucas_4853 =>
				!lucas_4853.closest(`#${eli_4019},#${roos_8239}`) &&
				lucas_4853.getClientRects().length > 0 &&
				/zoek|search/i.test(`${lucas_4853.placeholder} ${lucas_4853.getAttribute('aria-label') || ''} ${lucas_4853.name} ${lucas_4853.id}`)
		)
		if (!katie_2707) return
		const milo_4555 = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
		milo_4555.call(katie_2707, sofia_1253)
		katie_2707.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
		katie_2707.focus()
	}, 350)
}
function daan_6388() {
	wout_8246()
	sofia_3604()
	let sam_7886 = document.getElementById(eli_4019)
	if (!sam_7886) {
		sam_7886 = document.createElement('div')
		sam_7886.id = eli_4019
		sam_7886.setAttribute('role', 'menu')
		sam_7886.hidden = true
		document.body.appendChild(sam_7886)
	}
	const wout_1565 = sam_7886.querySelector('.gg-quick-search')?.value || ''
	const anouk_8348 = sam_7886.contains(document.activeElement)
	sam_7886.replaceChildren()
	const jelle_1624 = document.createElement('div')
	jelle_1624.className = 'gg-quick-shell'
	const willem_5383 = document.createElement('div')
	willem_5383.className = 'gg-quick-results'
	const eli_7858 = document.createElement('div')
	eli_7858.className = 'gg-quick-search-wrap'
	const stefan_9774 = document.createElement('div')
	stefan_9774.className = 'gg-quick-search-title'
	const hans_4181 = document.createElement('span')
	hans_4181.textContent = 'Snelmenu'
	const noah_6356 = document.createElement('kbd')
	noah_6356.textContent = 'Esc om te sluiten'
	const quinn_7511 = document.createElement('button')
	quinn_7511.type = 'button'
	quinn_7511.className = 'gg-quick-close'
	quinn_7511.setAttribute('aria-label', 'Snelmenu sluiten')
	quinn_7511.title = 'Sluiten'
	quinn_7511.textContent = '×'
	quinn_7511.addEventListener('click', noah_1157)
	stefan_9774.append(hans_4181, noah_6356, quinn_7511)
	const sara_6292 = document.createElement('input')
	sara_6292.className = 'gg-quick-search'
	sara_6292.type = 'search'
	sara_6292.placeholder = 'Zoek in Smartschool en Yalsify…'
	sara_6292.setAttribute('aria-label', 'Zoek in het snelmenu')
	sara_6292.value = wout_1565
	const hans_3063 = document.createElement('div')
	hans_3063.className = 'gg-quick-no-results'
	hans_3063.textContent = 'Geen onderdelen gevonden. Probeer een andere zoekterm.'
	hans_3063.hidden = true
	const ines_4911 = document.createElement('button')
	ines_4911.type = 'button'
	ines_4911.className = 'gg-quick-item gg-quick-native'
	ines_4911.hidden = true
	ines_4911.addEventListener('click', () => {
		const eva_7933 = sara_6292.value.trim()
		noah_1157()
		robin_1948(eva_7933)
	})
	eli_7858.append(stefan_9774, sara_6292)
	willem_5383.append(ines_4911)
	willem_5383.appendChild(hans_3063)
	jelle_1624.append(eli_7858, willem_5383)
	sam_7886.appendChild(jelle_1624)
	let bram_1103 = willem_5383
	const ruben_9037 = wout_5491 => {
		const koen_7602 = document.createElement('section')
		koen_7602.className = 'gg-quick-section'
		koen_7602.dataset.ggQuickSection = 'true'
		const emma_8108 = document.createElement('div')
		emma_8108.className = 'gg-quick-heading'
		emma_8108.textContent = wout_5491
		koen_7602.appendChild(emma_8108)
		willem_5383.appendChild(koen_7602)
		bram_1103 = koen_7602
	}
	const max_6692 = (quinn_6335, victor_8208, pieter_8152, leon_4103 = bram_1103) => {
		const xander_8648 = victor_8208 instanceof HTMLAnchorElement ? victor_8208.getAttribute('href') || '' : ''
		const fleur_2948 = victor_8208 instanceof HTMLAnchorElement && xander_8648 && xander_8648 !== '#' && !xander_8648.toLowerCase().startsWith('javascript:')
		const alex_5004 = fleur_2948 && !pieter_8152 ? document.createElement('a') : document.createElement('button')
		if (alex_5004 instanceof HTMLButtonElement) alex_5004.type = 'button'
		alex_5004.className = 'gg-quick-item'
		alex_5004.dataset.ggQuickFilterText = quinn_6335.toLocaleLowerCase()
		if (pieter_8152) {
			alex_5004.setAttribute('data-gg-action', `${vera_5686}-${pieter_8152}`)
		} else if (victor_8208) {
			if (fleur_2948 && alex_5004 instanceof HTMLAnchorElement) {
				alex_5004.href = victor_8208.href
				if (victor_8208.target) alex_5004.target = victor_8208.target
				if (victor_8208.target === '_blank') alex_5004.rel = 'noopener noreferrer'
			} else {
				alex_5004.addEventListener('click', ruben_7430 => {
					ruben_7430.preventDefault()
					ruben_7430.stopPropagation()
					noah_1157()
					victor_8208.click()
				})
			}
			if (fleur_2948)
				alex_5004.addEventListener('click', mila_2599 => {
					mila_2599.stopPropagation()
					noah_1157()
				})
		}
		const alex_9430 = document.createElement('span')
		alex_9430.className = 'gg-quick-icon'
		alex_9430.setAttribute('aria-hidden', 'true')
		alex_9430.innerHTML = pieter_8152
			? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 14.7 8.3 21 9.2 16.5 13.6 17.6 20 12 17 6.4 20 7.5 13.6 3 9.2 9.3 8.3z"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></svg>'
		const pieter_2416 = document.createElement('span')
		pieter_2416.textContent = quinn_6335
		alex_5004.append(alex_9430, pieter_2416)
		const lucas_7596 = victor_8208 ? finn_7755(victor_8208) : ''
		if (lucas_7596 && !pieter_8152) {
			const tim_7002 = document.createElement('button')
			tim_7002.type = 'button'
			tim_7002.className = `gg-quick-favorite${quinn_7564.includes(lucas_7596) ? ' is-favorite' : ''}`
			tim_7002.textContent = quinn_7564.includes(lucas_7596) ? '★' : '☆'
			tim_7002.title = quinn_7564.includes(lucas_7596) ? 'Verwijder uit favorieten' : 'Voeg toe aan favorieten'
			tim_7002.setAttribute('aria-label', tim_7002.title)
			tim_7002.addEventListener('click', jules_3393 => {
				jules_3393.preventDefault()
				jules_3393.stopPropagation()
				quinn_7564 = quinn_7564.includes(lucas_7596) ? quinn_7564.filter(stefan_2348 => stefan_2348 !== lucas_7596) : [...quinn_7564, lucas_7596]
				chrome.storage.local.set(
					{
						[max_1831]: quinn_7564
					},
					daan_6388
				)
			})
			alex_5004.appendChild(tim_7002)
		}
		leon_4103.appendChild(alex_5004)
		return alex_5004
	}
	const niels_4889 = (kevin_9911, mila_4799, bas_4211) => {
		const fleur_9603 = document.createElement('div')
		fleur_9603.className = 'gg-quick-group'
		const victor_5364 = document.createElement('button')
		victor_5364.type = 'button'
		victor_5364.className = 'gg-quick-item'
		victor_5364.setAttribute('aria-expanded', 'false')
		victor_5364.setAttribute('aria-haspopup', 'true')
		const thomas_2232 = document.createElement('span')
		thomas_2232.className = 'gg-quick-icon'
		thomas_2232.setAttribute('aria-hidden', 'true')
		thomas_2232.innerHTML =
			'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'
		const anouk_9915 = document.createElement('span')
		anouk_9915.textContent = kevin_9911
		const mila_4493 = document.createElement('span')
		mila_4493.className = 'gg-quick-chevron'
		mila_4493.textContent = '›'
		victor_5364.append(thomas_2232, anouk_9915, mila_4493)
		const lucas_8832 = document.createElement('div')
		lucas_8832.className = 'gg-quick-children'
		lucas_8832.hidden = true
		lucas_8832.setAttribute('role', 'group')
		bas_4211.forEach(daan_7991 => max_6692(daan_7991.label, daan_7991.element, null, lucas_8832))
		let olivia_9887 = bas_4211.length > 0
		const ben_9186 = kevin_9911
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLocaleLowerCase()
		if (/^(vakken|mijn vakken)(\b|$)/.test(ben_9186) && mila_4799 instanceof HTMLAnchorElement) {
			const tessa_6250 = mila_4799.getAttribute('href') || ''
			if (tessa_6250 && tessa_6250 !== '#' && !tessa_6250.toLowerCase().startsWith('javascript:')) {
				max_6692('Alle vakken', mila_4799, null, lucas_8832)
			}
		}
		victor_5364.dataset.ggQuickFilterText = kevin_9911.toLocaleLowerCase()
		fleur_9603.append(victor_5364, lucas_8832)
		bram_1103.appendChild(fleur_9603)
		victor_5364.addEventListener('click', kevin_8154 => {
			kevin_8154.stopPropagation()
			const niels_8325 = lucas_8832.hidden
			if (niels_8325 && !olivia_9887) {
				const eva_5343 = lotte_3708()
				const tessa_6699 = eva_5343 ? sofia_4511(eva_5343, mila_4799) : []
				const koen_9479 = eli_6165 => {
					const max_6929 = new Set([...lucas_8832.querySelectorAll('.gg-quick-item')].map(victor_1075 => victor_1075.dataset.ggQuickFilterText || ''))
					const max_2092 = eli_6165.filter(roos_7802 => {
						const katie_9688 = roos_7802.label.toLocaleLowerCase()
						if (!katie_9688 || max_6929.has(katie_9688)) return false
						max_6929.add(katie_9688)
						return true
					})
					max_2092.forEach(emma_5472 => max_6692(emma_5472.label, emma_5472.element, null, lucas_8832))
					return max_2092.length
				}
				if (koen_9479(tessa_6699)) {
					olivia_9887 = true
					lucas_8832.hidden = false
					victor_5364.setAttribute('aria-expanded', 'true')
					sam_7886.querySelector('.gg-quick-search')?.dispatchEvent(
						new Event('input', {
							bubbles: true
						})
					)
					return
				}
				const stefan_2110 = new Map(
					[...document.querySelectorAll("a,button,[role='menuitem'],[role='option']")].map(yannick_1434 => [
						yannick_1434,
						yannick_1434.getClientRects().length > 0
					])
				)
				const jasmine_6818 = eva_7345(mila_4799, stefan_2110)
				tessa_4560 = true
				try {
					emma_4295(mila_4799)
				} finally {
					tessa_4560 = false
				}
				jasmine_6818.then(milo_4800 => {
					if (koen_9479(milo_4800)) olivia_9887 = true
					if (!lucas_8832.querySelector('.gg-quick-item')) {
						if (mila_4799 instanceof HTMLAnchorElement && mila_4799.href) {
							max_6692(`Open ${kevin_9911}`, mila_4799, null, lucas_8832)
						} else {
							max_6692(`Open ${kevin_9911}`, mila_4799, null, lucas_8832)
						}
					}
					lucas_8832.hidden = false
					victor_5364.setAttribute('aria-expanded', 'true')
				})
				return
			}
			lucas_8832.hidden = !niels_8325
			victor_5364.setAttribute('aria-expanded', String(niels_8325))
		})
	}
	ruben_9037('Favorieten')
	const ben_7004 = []
	const stefan_8644 = xander_2364 => {
		const hans_8072 = [...document.querySelectorAll("a,button,[role='menuitem']")].filter(
			lotte_4415 => !lotte_4415.closest(`#${eli_4019},#${roos_8239}`) && lotte_4415.getClientRects().length > 0
		)
		const quinn_5022 = hans_8072.find(koen_8386 => finn_7755(koen_8386) === xander_2364)
		if (!quinn_5022) return null
		return {
			element: quinn_5022,
			label: eli_5067(quinn_5022) || quinn_5022.textContent.trim()
		}
	}
	quinn_7564.forEach(sam_3388 => {
		const willem_6061 = stefan_8644(sam_3388)
		if (willem_6061) ben_7004.push(willem_6061)
	})
	if (ben_7004.length) ben_7004.forEach(robin_3277 => max_6692(robin_3277.label, robin_3277.element))
	else {
		const luna_8593 = document.createElement('div')
		luna_8593.className = 'gg-quick-heading'
		luna_8593.textContent = 'Markeer pagina’s of vakken met ☆'
		bram_1103.appendChild(luna_8593)
	}
	ruben_9037('Smartschool')
	const milo_3217 = lotte_3708()
	const isa_4608 = new Set()
	const isa_5928 = new Set()
	const stijn_2164 = new Set()
	if (milo_3217) {
		;[...milo_3217.querySelectorAll("a,button,[role='menuitem']")].forEach(anouk_1317 => {
			if (!laura_4958(eli_5067(anouk_1317))) return
			stijn_2164.add(anouk_1317)
			const tim_3214 = ward_8886(milo_3217, anouk_1317)
			if (tim_3214) tim_3214.querySelectorAll("a,button,[role='menuitem'],[role='option']").forEach(zara_6519 => stijn_2164.add(zara_6519))
			sofia_4511(milo_3217, anouk_1317).forEach(leon_6850 => stijn_2164.add(leon_6850.element))
		})
	}
	const seppe_4137 = milo_3217
		? [...milo_3217.querySelectorAll("a,button,[role='menuitem']")]
				.filter(luna_5694 => !luna_5694.closest(`#${eli_4019},#${roos_8239}`))
				.filter(bram_3037 => !bram_3037.closest(`#${luna_4220},#${alex_4442},[data-gg-pinned-tool]`))
				.filter(victor_3359 => !stijn_2164.has(victor_3359))
				.filter(emma_6122 => !emma_6122.disabled && !emma_6122.hidden && emma_6122.getClientRects().length > 0)
				.filter(jelle_9364 => !yvonne_1708(eli_5067(jelle_9364)))
		: []
	const olivia_4476 = seppe_4137.filter(seppe_8826 => lotte_1305(eli_5067(seppe_8826)))
	olivia_4476.forEach(yannick_5655 => {
		const jasmine_6569 = eli_5067(yannick_5655)
		const lucas_6573 = sofia_4511(milo_3217, yannick_5655)
		lucas_6573.forEach(robin_9598 => isa_5928.add(robin_9598.element))
		if (jasmine_6569 && !isa_4608.has(jules_4680(yannick_5655))) {
			isa_4608.add(jules_4680(yannick_5655))
			niels_4889(jasmine_6569, yannick_5655, lucas_6573)
		}
	})
	seppe_4137.forEach(willem_7326 => {
		if (isa_5928.has(willem_7326) || olivia_4476.includes(willem_7326)) return
		const tessa_9484 = eli_5067(willem_7326)
		const jelle_7268 = jules_4680(willem_7326)
		if (!tessa_9484 || isa_4608.has(jelle_7268)) return
		isa_4608.add(jelle_7268)
		max_6692(tessa_9484, willem_7326)
	})
	ruben_9037('Alle pagina’s')
	const zoe_6955 = bram_1103
	const sofia_5949 = new Set(
		[...willem_5383.querySelectorAll('a.gg-quick-item')].map(kevin_6579 => {
			try {
				const fleur_6369 = new URL(kevin_6579.href, location.href)
				return fleur_6369.pathname + fleur_6369.search
			} catch {
				return ''
			}
		})
	)
	chrome.storage.local.get(
		{
			[ward_1096]: []
		},
		lucas_6895 => {
			if (!zoe_6955.isConnected) return
			const olivia_8708 = (Array.isArray(lucas_6895[ward_1096]) ? lucas_6895[ward_1096] : [])
				.filter(
					lars_9991 =>
						lars_9991?.href &&
						lars_9991?.label &&
						!sofia_5949.has(lars_9991.href) &&
						!isa_4608.has(
							lars_9991.label
								.normalize('NFD')
								.replace(/[\u0300-\u036f]/g, '')
								.toLocaleLowerCase()
						)
				)
				.sort((zoe_9654, thomas_4411) => zoe_9654.label.localeCompare(thomas_4411.label, 'nl'))
			olivia_8708.forEach(stijn_9340 => {
				const finn_5631 = document.createElement('a')
				finn_5631.className = 'gg-quick-item'
				finn_5631.href = stijn_9340.href
				finn_5631.dataset.ggQuickFilterText = `${stijn_9340.label} ${stijn_9340.href}`.toLocaleLowerCase()
				const yvonne_6748 = document.createElement('span')
				yvonne_6748.textContent = stijn_9340.label
				const pieter_5233 = document.createElement('span')
				pieter_5233.className = 'gg-quick-path'
				pieter_5233.textContent = stijn_9340.href.split('?')[0]
				finn_5631.append(yvonne_6748, pieter_5233)
				finn_5631.addEventListener('click', () => noah_1157())
				zoe_6955.appendChild(finn_5631)
			})
			if (!olivia_8708.length) zoe_6955.remove()
			sara_6292.dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
		}
	)
	ruben_9037('Yalsify')
	bram_7051
		.filter(olivia_9096 => {
			const niels_3471 = document.querySelector(`#${roos_8239} [data-gg-action="${vera_5686}-${olivia_9096.tab}"]`)
			return niels_3471 && !niels_3471.closest('.gg-mi-row')?.hidden
		})
		.forEach(alex_8013 => max_6692(alex_8013.label, null, alex_8013.tab))
	ruben_9037('Huiswerk')
	nina_9502(bram_1103)
	const robin_6198 = () => {
		const sofia_9313 = sara_6292.value.trim().toLocaleLowerCase()
		sam_7886.querySelectorAll('.gg-quick-item').forEach(aaron_6321 => {
			const xander_1296 = aaron_6321.closest('.gg-quick-children')?.parentElement
			const ines_3049 = xander_1296?.querySelector(':scope > .gg-quick-item')?.dataset.ggQuickFilterText.includes(sofia_9313)
			aaron_6321.hidden = Boolean(sofia_9313) && !aaron_6321.dataset.ggQuickFilterText.includes(sofia_9313) && !ines_3049
		})
		sam_7886.querySelectorAll('.gg-quick-group').forEach(isa_7713 => {
			const jelle_1430 = isa_7713.querySelector(':scope > .gg-quick-item')
			const roos_1797 = isa_7713.querySelector('.gg-quick-children > .gg-quick-item:not([hidden])')
			isa_7713.hidden = Boolean(sofia_9313) && !jelle_1430?.dataset.ggQuickFilterText.includes(sofia_9313) && !roos_1797
		})
		sam_7886.querySelectorAll('.gg-homework-list li').forEach(luna_3141 => {
			luna_3141.hidden = Boolean(sofia_9313) && !luna_3141.textContent.toLocaleLowerCase().includes(sofia_9313)
		})
		sam_7886.querySelectorAll('.gg-quick-section').forEach(aaron_8004 => {
			const aaron_2431 = aaron_8004.querySelector(':scope > .gg-quick-heading')?.textContent.toLocaleLowerCase() || ''
			const ward_2924 = Boolean(aaron_8004.querySelector('.gg-quick-item:not([hidden])'))
			const aaron_5028 = Boolean(aaron_8004.querySelector('.gg-homework-list li:not([hidden])'))
			aaron_8004.hidden = Boolean(sofia_9313) && !aaron_2431.includes(sofia_9313) && !ward_2924 && !aaron_5028
		})
		sam_7886.querySelectorAll('.gg-quick-group').forEach(sam_8571 => {
			const maya_7456 = sam_8571.querySelector(':scope > .gg-quick-children')
			if (sofia_9313 && maya_7456 && maya_7456.querySelector(':scope > .gg-quick-item:not([hidden])')) maya_7456.hidden = false
		})
		ines_4911.hidden = !sofia_9313
		ines_4911.textContent = `Zoek ‘${sara_6292.value.trim()}’ in Smartschool`
		hans_3063.hidden = !sofia_9313 || Boolean(sam_7886.querySelector('.gg-quick-section:not([hidden])'))
	}
	const dylan_9063 = () =>
		[...sam_7886.querySelectorAll('.gg-quick-item')].filter(
			anouk_7550 => !anouk_7550.hidden && !anouk_7550.closest('[hidden]') && anouk_7550.getClientRects().length > 0
		)
	sam_7886.addEventListener('keydown', olivia_1987 => {
		if (olivia_1987.key !== 'ArrowDown' && olivia_1987.key !== 'ArrowUp') return
		const luna_8632 = dylan_9063()
		if (!luna_8632.length) return
		olivia_1987.preventDefault()
		const jasmine_5342 = luna_8632.indexOf(document.activeElement)
		if (olivia_1987.key === 'ArrowDown') (luna_8632[jasmine_5342 + 1] || luna_8632[0]).focus()
		else if (jasmine_5342 <= 0) sara_6292.focus()
		else luna_8632[jasmine_5342 - 1].focus()
	})
	sara_6292.addEventListener('keydown', tim_8279 => {
		if (tim_8279.key === 'Enter' && sara_6292.value.trim()) {
			const ben_8563 = dylan_9063()
			const eli_3910 = ben_8563.find(finn_8890 => !finn_8890.classList.contains('gg-quick-native')) || ben_8563[0]
			if (eli_3910) {
				tim_8279.preventDefault()
				eli_3910.click()
			}
		}
	})
	sara_6292.addEventListener('input', robin_6198)
	sara_6292.addEventListener('keydown', kevin_4773 => {
		if (kevin_4773.key !== 'Escape') return
		kevin_4773.stopPropagation()
		if (sara_6292.value) {
			sara_6292.value = ''
			robin_6198()
		} else noah_1157()
	})
	robin_6198()
	if (anouk_8348) sara_6292.focus()
}
function finn_7755(yara_2249) {
	if (!yara_2249) return ''
	const eva_8782 = yara_2249 instanceof HTMLAnchorElement ? yara_2249.href : ''
	const hans_9336 = eli_5067(yara_2249)
	if (!eva_8782 || !hans_9336 || !/^https?:$/.test(new URL(eva_8782, location.href).protocol)) return ''
	try {
		const yvonne_1987 = new URL(eva_8782, location.href)
		return `${yvonne_1987.origin}${yvonne_1987.pathname}${yvonne_1987.search}::${hans_9336}`
	} catch {
		return ''
	}
}
function nina_9502(aaron_5814) {
	chrome.storage.local.get(
		{
			[yvonne_7131]: []
		},
		stijn_1740 => {
			if (!aaron_5814.isConnected) return
			aaron_5814.querySelector('.gg-homework')?.remove()
			aaron_5814.querySelector('.gg-homework-list')?.remove()
			const yara_4796 = finn_8573(stijn_1740[yvonne_7131])
			const ruben_9957 = document.createElement('div')
			ruben_9957.className = 'gg-homework'
			const yvonne_4343 = document.createElement('p')
			yvonne_4343.className = 'gg-homework-title'
			yvonne_4343.textContent = 'Eigen taken'
			const quinn_3390 = document.createElement('form')
			const willem_7907 = document.createElement('input')
			willem_7907.placeholder = 'Taak of huiswerk'
			willem_7907.required = true
			willem_7907.maxLength = 120
			const emma_9369 = document.createElement('input')
			emma_9369.type = 'date'
			emma_9369.setAttribute('aria-label', 'Deadline (optioneel)')
			emma_9369.title = 'Deadline (optioneel)'
			const lars_8536 = document.createElement('button')
			lars_8536.type = 'submit'
			lars_8536.textContent = 'Taak toevoegen'
			const jules_8331 = document.createElement('button')
			jules_8331.type = 'button'
			jules_8331.textContent = 'Taken uit Planner verzamelen'
			const ruben_6787 = document.createElement('p')
			ruben_6787.className = 'gg-homework-feedback'
			ruben_6787.setAttribute('aria-live', 'polite')
			jules_8331.addEventListener('click', () => {
				const lisa_4135 = roos_2416()
				if (!lisa_4135.length) {
					ruben_6787.textContent = 'Geen Planner-opdrachten gevonden. Open Planner, kies lijstweergave en probeer opnieuw.'
					return
				}
				const lisa_3415 = new Set(yara_4796.map(anouk_6643))
				const rick_2168 = lisa_4135.filter(noah_2996 => !lisa_3415.has(anouk_6643(noah_2996)))
				if (!rick_2168.length) {
					ruben_6787.textContent = `${lisa_4135.length} gevonden; deze taken stonden al in je lijst.`
					return
				}
				const yannick_4188 = finn_8573([...yara_4796, ...rick_2168])
				chrome.storage.local.set(
					{
						[yvonne_7131]: yannick_4188
					},
					() => {
						if (chrome.runtime.lastError) {
							ruben_6787.textContent = 'Opslaan is niet gelukt. Probeer opnieuw.'
							return
						}
						ruben_6787.textContent = `${rick_2168.length} nieuwe taak/taken toegevoegd${lisa_4135.length > rick_2168.length ? `; ${lisa_4135.length - rick_2168.length} dubbel overgeslagen` : ''}.`
						olivia_6081(`${rick_2168.length} Planner-taak/taken toegevoegd.`)
						daan_6388()
					}
				)
			})
			quinn_3390.append(willem_7907, emma_9369, lars_8536, jules_8331)
			quinn_3390.addEventListener('submit', jasmine_4608 => {
				jasmine_4608.preventDefault()
				const zara_4771 = finn_8573([
					...yara_4796,
					{
						title: willem_7907.value.trim(),
						deadline: emma_9369.value
					}
				])
				chrome.storage.local.set(
					{
						[yvonne_7131]: zara_4771
					},
					() => {
						if (chrome.runtime.lastError) {
							ruben_6787.textContent = 'Taak opslaan is niet gelukt.'
							return
						}
						daan_6388()
					}
				)
			})
			ruben_9957.append(yvonne_4343, quinn_3390, ruben_6787)
			aaron_5814.appendChild(ruben_9957)
			if (yara_4796.length) {
				const aaron_4289 = document.createElement('ul')
				aaron_4289.className = 'gg-homework-list'
				yara_4796.forEach((anouk_8182, leon_9957) => {
					const nina_3164 = document.createElement('li')
					const koen_7966 = document.createElement('span')
					koen_7966.textContent = anouk_8182.title
					const zara_6377 = document.createElement('time')
					if (anouk_8182.deadline) {
						zara_6377.dateTime = anouk_8182.deadline
						zara_6377.textContent = new Date(`${anouk_8182.deadline}T00:00:00`).toLocaleDateString('nl-BE')
					} else zara_6377.textContent = 'Geen deadline'
					const eva_1264 = document.createElement('button')
					eva_1264.type = 'button'
					eva_1264.textContent = '×'
					eva_1264.title = 'Taak verwijderen'
					eva_1264.addEventListener('click', () => {
						yara_4796.splice(leon_9957, 1)
						chrome.storage.local.set(
							{
								[yvonne_7131]: yara_4796
							},
							daan_6388
						)
					})
					nina_3164.append(koen_7966, zara_6377, eva_1264)
					aaron_4289.appendChild(nina_3164)
				})
				aaron_5814.appendChild(aaron_4289)
			}
			document.querySelector(`#${eli_4019} .gg-quick-search`)?.dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
		}
	)
}
function finn_8573(wout_6412) {
	if (!Array.isArray(wout_6412)) return []
	const eli_8025 = new Map()
	for (const bas_5618 of wout_6412) {
		if (!bas_5618 || typeof bas_5618.title !== 'string') continue
		const daan_4464 = typeof bas_5618.deadline === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(bas_5618.deadline) ? bas_5618.deadline : ''
		const wout_6724 = {
			title: bas_5618.title.replace(/\s+/g, ' ').trim().slice(0, 120),
			deadline: daan_4464
		}
		if (!wout_6724.title) continue
		eli_8025.set(anouk_6643(wout_6724), wout_6724)
	}
	return [...eli_8025.values()].sort(
		(tim_6328, eva_4157) =>
			(tim_6328.deadline || '9999-12-31').localeCompare(eva_4157.deadline || '9999-12-31') || tim_6328.title.localeCompare(eva_4157.title, 'nl')
	)
}
function anouk_6643(sofia_2313) {
	const leon_1677 = String(sofia_2313?.title || '')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
		.replace(/\s+/g, ' ')
		.trim()
	return `${leon_1677}::${sofia_2313?.deadline || ''}`
}
function milo_4845(kevin_9511) {
	const leon_5664 = String(kevin_9511 || '')
		.trim()
		.toLocaleLowerCase()
	if (!leon_5664) return ''
	if (/^\d{10,13}$/.test(leon_5664)) {
		const ines_1142 = Number(leon_5664)
		const maya_2373 = new Date(leon_5664.length === 10 ? ines_1142 * 1000 : ines_1142)
		if (Number.isFinite(maya_2373.getTime())) return casper_1002(maya_2373)
	}
	const finn_6154 = leon_5664.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/)
	const ben_7353 = leon_5664.match(/\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/)
	const xander_9643 = {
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
	const sam_7088 = leon_5664.match(
		/\b(\d{1,2})\s+(jan(?:uari)?|feb(?:ruari)?|m(?:rt|aart)|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|aug(?:ustus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?)[.]?\s*(20\d{2})?\b/
	)
	let katie_6404, victor_5357, yvonne_3178
	if (finn_6154) [, katie_6404, victor_5357, yvonne_3178] = finn_6154
	else if (ben_7353) {
		;[, yvonne_3178, victor_5357, katie_6404] = ben_7353
		if (katie_6404.length === 2) katie_6404 = `20${katie_6404}`
	} else if (sam_7088) {
		yvonne_3178 = sam_7088[1]
		katie_6404 = sam_7088[3] || String(new Date().getFullYear())
		const laura_6971 = sam_7088[2].replace(/[.]$/, '')
		victor_5357 = String(xander_9643[laura_6971] || xander_9643[laura_6971.slice(0, 3)] || '')
	} else if (/\bvandaag\b/.test(leon_5664)) return casper_1002(new Date())
	else if (/\bmorgen\b/.test(leon_5664)) {
		const maya_8672 = new Date()
		maya_8672.setDate(maya_8672.getDate() + 1)
		return casper_1002(maya_8672)
	} else return ''
	if (!katie_6404 || !victor_5357 || !yvonne_3178) return ''
	const emma_6556 = new Date(Number(katie_6404), Number(victor_5357) - 1, Number(yvonne_3178))
	if (emma_6556.getFullYear() !== Number(katie_6404) || emma_6556.getMonth() !== Number(victor_5357) - 1 || emma_6556.getDate() !== Number(yvonne_3178))
		return ''
	return casper_1002(emma_6556)
}
function casper_1002(stijn_9496) {
	return `${stijn_9496.getFullYear()}-${String(stijn_9496.getMonth() + 1).padStart(2, '0')}-${String(stijn_9496.getDate()).padStart(2, '0')}`
}
function bram_1750(bram_3321) {
	let katie_4484 = bram_3321
	for (let maya_6194 = 0; katie_4484 && maya_6194 < 6; maya_6194++, katie_4484 = katie_4484.parentElement) {
		const laura_6548 = [
			katie_4484.getAttribute('data-date'),
			katie_4484.getAttribute('data-start'),
			katie_4484.getAttribute('datetime'),
			katie_4484.getAttribute('aria-label'),
			katie_4484.getAttribute('title'),
			katie_4484.querySelector('time[datetime]')?.getAttribute('datetime')
		]
			.filter(Boolean)
			.join(' ')
		const mila_1207 = milo_4845(laura_6548)
		if (mila_1207) return mila_1207
	}
	return ''
}
function willem_6654() {
	const bas_7973 = []
	const eva_1070 = roos_2416()
	const daan_2476 =
		"[data-start][data-end],[data-start-time],[data-end-time],[class*='lesson' i],[class*='lesuur' i],[class*='timetable' i],[class*='schedule' i],[class*='appointment' i],[class*='course' i]"
	const ward_8526 = [document]
	document.querySelectorAll('iframe').forEach(lucas_3396 => {
		try {
			if (lucas_3396.contentDocument?.documentElement) ward_8526.push(lucas_3396.contentDocument)
		} catch {}
	})
	for (const isa_3769 of ward_8526) {
		for (const rick_4620 of isa_3769.querySelectorAll(daan_2476)) {
			if (rick_4620.closest(`#${eli_4019},#${roos_8239}`)) continue
			if (!rick_4620.getClientRects().length) continue
			const alex_4923 = (rick_4620.innerText || rick_4620.textContent || '').replace(/\s+/g, ' ').trim()
			if (!alex_4923 || alex_4923.length > 500) continue
			const olivia_4525 = [
				rick_4620.getAttribute('data-start'),
				rick_4620.getAttribute('data-end'),
				rick_4620.getAttribute('data-start-time'),
				rick_4620.getAttribute('data-end-time'),
				alex_4923
			].join(' ')
			const anouk_4055 = olivia_4525.match(/(?:^|[^0-9])([01]?\d|2[0-3])[.:]([0-5]\d)(?:\s*(?:-|t\/m|tot)\s*)(?:([01]?\d|2[0-3])[.:]([0-5]\d))/i)
			let seppe_7320 = '',
				emma_2266 = ''
			if (anouk_4055) {
				seppe_7320 = `${anouk_4055[1].padStart(2, '0')}:${anouk_4055[2]}`
				emma_2266 = `${anouk_4055[3].padStart(2, '0')}:${anouk_4055[4]}`
			} else {
				const finn_8824 = olivia_4525.match(/(?:^|\s)([01]?\d|2[0-3])[.:]([0-5]\d)(?:\s|$)/)
				if (finn_8824) seppe_7320 = `${finn_8824[1].padStart(2, '0')}:${finn_8824[2]}`
			}
			if (!seppe_7320) continue
			const fleur_5313 = bram_1750(rick_4620)
			if (!fleur_5313) continue
			const anouk_5565 = rick_4620.matches('h1,h2,h3,h4,[data-title]')
				? rick_4620
				: rick_4620.querySelector("[data-title],[class*='title' i],h1,h2,h3,h4,strong")
			let yara_5271 = (anouk_5565?.getAttribute('data-title') || anouk_5565?.textContent || alex_4923)
				.replace(/\s+/g, ' ')
				.replace(/\b(?:[01]?\d|2[0-3])[.:][0-5]\d(?:\s*(?:-|t\/m|tot)\s*(?:[01]?\d|2[0-3])[.:][0-5]\d)?\b/g, ' ')
				.replace(/\s+/g, ' ')
				.trim()
			if (!yara_5271) yara_5271 = alex_4923.slice(0, 120)
			bas_7973.push({
				date: fleur_5313,
				start: seppe_7320,
				end: emma_2266,
				title: yara_5271.slice(0, 160),
				location: ''
			})
		}
	}
	const casper_1263 = new Map()
	bas_7973.forEach(lucas_9457 => {
		const thomas_3126 = `${lucas_9457.date}::${lucas_9457.start}::${lucas_9457.end}::${lucas_9457.title}`
		casper_1263.set(thomas_3126, lucas_9457)
	})
	return {
		format: 'yalsify-planner',
		version: 1,
		updatedAt: new Date().toISOString(),
		lessons: [...casper_1263.values()].sort((mila_4659, jelle_1619) =>
			`${mila_4659.date} ${mila_4659.start}`.localeCompare(`${jelle_1619.date} ${jelle_1619.start}`)
		),
		todos: eva_1070
	}
}
function hans_2935() {
	const finn_3668 = willem_6654()
	chrome.storage.local.get(
		{
			[katie_6709]: null
		},
		thomas_9977 => {
			const vera_6027 = thomas_9977[katie_6709]
			const ines_9147 = JSON.stringify(vera_6027?.lessons || []) + JSON.stringify(vera_6027?.todos || [])
			const noah_7859 = JSON.stringify(finn_3668.lessons) + JSON.stringify(finn_3668.todos)
			if (ines_9147 === noah_7859) return
			chrome.storage.local.set({
				[katie_6709]: finn_3668
			})
		}
	)
}
function roos_2416() {
	const zoe_8720 = []
	const zara_8914 =
		"[data-task-id],[data-assignment-id],[data-event-id],[data-deadline],[data-due-date],[class*='task' i],[class*='homework' i],[class*='assignment' i],[class*='opdracht' i],[class*='planner-item' i],[class*='event-item' i],[class*='event-card' i],[role='listitem'],tr,li,article"
	const fleur_5420 = [document]
	document.querySelectorAll('iframe').forEach(willem_1177 => {
		try {
			if (willem_1177.contentDocument?.documentElement) fleur_5420.push(willem_1177.contentDocument)
		} catch {}
	})
	for (const nina_3857 of fleur_5420)
		for (const nina_8543 of nina_3857.querySelectorAll(zara_8914)) {
			if (nina_8543.closest(`#${eli_4019},#${roos_8239}`)) continue
			if (!nina_8543.getClientRects().length) continue
			const tessa_3564 = (nina_8543.innerText || nina_8543.textContent || '').replace(/\s+/g, ' ').trim()
			if (tessa_3564.length < 4 || tessa_3564.length > 700) continue
			const laura_5499 =
				/task|homework|assignment|opdracht|huiswerk|todo|to-do|deadline/i.test(
					`${nina_8543.className || ''} ${nina_8543.id || ''} ${nina_8543.getAttribute('data-testid') || ''}`
				) ||
				Boolean(
					nina_8543.hasAttribute('data-task-id') ||
						nina_8543.hasAttribute('data-assignment-id') ||
						nina_8543.hasAttribute('data-deadline') ||
						nina_8543.hasAttribute('data-due-date')
				)
			const finn_5167 = /\b(taak|huiswerk|opdracht|toets|to\s*do|studeren|studie|leren|indienen|deadline|voorbereiden|meebrengen)\b/i.test(tessa_3564)
			if (!laura_5499 && !finn_5167) continue
			let milo_6552 = ''
			let rick_7089 = nina_8543
			for (let finn_1147 = 0; rick_7089 && finn_1147 < 5 && !milo_6552; finn_1147++, rick_7089 = rick_7089.parentElement) {
				const nina_2978 = rick_7089.matches("time[datetime],input[type='date']")
					? rick_7089
					: rick_7089.querySelector("time[datetime],input[type='date'],[data-date],[data-deadline],[data-due-date]")
				const leon_6036 =
					rick_7089.getAttribute('data-deadline') ||
					rick_7089.getAttribute('data-due-date') ||
					rick_7089.getAttribute('data-date') ||
					rick_7089.getAttribute('data-start') ||
					rick_7089.getAttribute('datetime') ||
					rick_7089.getAttribute('aria-label') ||
					rick_7089.getAttribute('title') ||
					nina_2978?.getAttribute('datetime') ||
					nina_2978?.getAttribute('data-date') ||
					nina_2978?.getAttribute('data-deadline') ||
					nina_2978?.value ||
					(finn_1147 === 0 ? rick_7089.innerText : '')
				milo_6552 = milo_4845(leon_6036)
			}
			const leon_7624 = nina_8543.matches('h1,h2,h3,h4,[data-title]')
				? nina_8543
				: nina_8543.querySelector("[data-title],[class*='title' i],[class*='subject' i],h1,h2,h3,h4,strong,a")
			let emma_3016 = (leon_7624?.getAttribute('data-title') || leon_7624?.textContent || tessa_3564).replace(/\s+/g, ' ').trim()
			emma_3016 = emma_3016
				.replace(/\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/g, ' ')
				.replace(
					/\b\d{1,2}\s+(?:jan(?:uari)?|feb(?:ruari)?|m(?:rt|aart)|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|aug(?:ustus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?)[.]?\s*(?:20\d{2})?\b/gi,
					' '
				)
				.replace(/\s+/g, ' ')
				.trim()
			if (/^(taak|opdracht|huiswerk|deadline|toets)\s*:?$/i.test(emma_3016)) emma_3016 = tessa_3564
			if (emma_3016.length > 120) emma_3016 = emma_3016.slice(0, 117).trimEnd() + '…'
			if (emma_3016.length >= 3)
				zoe_8720.push({
					title: emma_3016,
					deadline: milo_6552
				})
		}
	return finn_8573(zoe_8720)
}
function amber_6543({modal: niels_8975 = false} = {}) {
	const ben_7329 = document.getElementById(eli_4019)
	const niels_6850 = document.getElementById(alex_4442)
	if (!ben_7329 || (!niels_6850 && !niels_8975)) return
	daan_6388()
	chrome.storage.local.get(
		{
			[sofia_1069]: null
		},
		dylan_7026 => stijn_5630(dylan_7026[sofia_1069]?.menuPrefs)
	)
	ben_7329.classList.toggle('gg-quick-modal', niels_8975)
	ben_7329.setAttribute('role', niels_8975 ? 'dialog' : 'menu')
	if (niels_8975) {
		ben_7329.setAttribute('aria-modal', 'true')
		ben_7329.style.removeProperty('left')
		ben_7329.style.removeProperty('top')
		document.dispatchEvent(new Event('gg-gridgrades-close-window'))
	} else {
		ben_7329.removeAttribute('aria-modal')
	}
	ben_7329.hidden = false
	if (!niels_8975 && niels_6850) {
		const vera_5070 = niels_6850.getBoundingClientRect()
		const robin_7562 = Math.min(370, window.innerWidth - 24)
		ben_7329.style.left = `${Math.max(12, Math.min(vera_5070.left, window.innerWidth - robin_7562 - 12))}px`
		ben_7329.style.top = `${Math.max(12, Math.min(vera_5070.bottom + 6, window.innerHeight - ben_7329.offsetHeight - 12))}px`
	}
	niels_6850?.setAttribute('aria-expanded', 'true')
	ben_7329.querySelector('.gg-quick-search')?.focus({
		preventScroll: true
	})
}
function noah_1157() {
	const ines_7281 = document.getElementById(eli_4019)
	const casper_9046 = document.getElementById(alex_4442)
	if (ines_7281) {
		ines_7281.hidden = true
		ines_7281.classList.remove('gg-quick-modal')
		ines_7281.removeAttribute('aria-modal')
		ines_7281.setAttribute('role', 'menu')
	}
	casper_9046?.setAttribute('aria-expanded', 'false')
}
function niels_1617(kevin_8041) {
	if (tessa_4560) return
	const stefan_6284 = document.getElementById(eli_4019)
	const dylan_3438 = document.getElementById(alex_4442)
	if (stefan_6284?.classList.contains('gg-quick-modal') && kevin_8041.target === stefan_6284) {
		noah_1157()
		return
	}
	if (stefan_6284 && !stefan_6284.hidden && !stefan_6284.contains(kevin_8041.target) && !dylan_3438?.contains(kevin_8041.target)) {
		noah_1157()
	}
}
function vera_4737(tessa_3329) {
	const xander_8450 = [...tessa_3329.children]
	return (
		xander_8450.find(pieter_7503 => pieter_7503.querySelector('img') && eli_5067(pieter_7503) && !pieter_7503.matches(`#${luna_4220},#${alex_4442}`)) || null
	)
}
function willem_2986() {
	const finn_9002 = lotte_3708()
	if (!finn_9002) return
	let lisa_2276 = document.getElementById(alex_4442)
	if (!lisa_2276) {
		lisa_2276 = document.createElement('button')
		lisa_2276.id = alex_4442
		lisa_2276.type = 'button'
		lisa_2276.className = 'topnav__btn'
		lisa_2276.title = 'Snelmenu openen'
		lisa_2276.setAttribute('aria-label', 'Snelmenu openen')
		lisa_2276.setAttribute('aria-haspopup', 'menu')
		lisa_2276.setAttribute('aria-expanded', 'false')
		lisa_2276.innerHTML =
			'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
		lisa_2276.addEventListener('click', aaron_4290 => {
			aaron_4290.stopPropagation()
			const koen_7158 = document.getElementById(eli_4019)
			if (koen_7158 && !koen_7158.hidden) noah_1157()
			else amber_6543()
		})
	}
	lisa_2276.classList.remove('js-btn-home')
	const niels_4550 = vera_4737(finn_9002)
	if (niels_4550 && niels_4550.parentElement === finn_9002 && lisa_2276.previousElementSibling !== niels_4550) {
		finn_9002.insertBefore(lisa_2276, niels_4550.nextSibling)
	} else if (!niels_4550 && lisa_2276.parentElement !== finn_9002) {
		finn_9002.insertBefore(lisa_2276, document.getElementById(luna_4220) || finn_9002.firstChild)
	}
}
function yara_9055(tessa_6842, koen_6464) {
	const dylan_2776 = [...tessa_6842.querySelectorAll("a,button,[role='menuitem']")].find(
		max_6705 =>
			max_6705.closest('[data-gg-nav-item]')?.dataset.ggNavItem === koen_6464 ||
			(max_6705.dataset.ggNavOriginalLabel || max_6705.textContent).trim().toLowerCase() ===
				eli_4045.find(stefan_8254 => stefan_8254.id === koen_6464)?.match[0]
	)
	if (!dylan_2776) return null
	let isa_3821 = dylan_2776
	while (isa_3821.parentElement && isa_3821.parentElement !== tessa_6842) isa_3821 = isa_3821.parentElement
	return isa_3821.parentElement === tessa_6842 ? isa_3821 : null
}
function tessa_3614(roos_3264, ben_6381) {
	const niels_8060 = bas_7105.includes(wout_3504.yalsifyPosition) ? wout_3504.yalsifyPosition : 'ga-naar'
	if (niels_8060 === 'start') {
		if (roos_3264.firstChild !== ben_6381) roos_3264.insertBefore(ben_6381, roos_3264.firstChild)
		return
	}
	if (niels_8060 === 'end') {
		const aaron_8711 = roos_3264.querySelector('[data-gg-pinned-tool]')
		if (aaron_8711 && ben_6381.nextElementSibling !== aaron_8711) {
			roos_3264.insertBefore(ben_6381, aaron_8711)
		} else if (!aaron_8711 && (ben_6381.parentElement !== roos_3264 || ben_6381.nextSibling)) {
			roos_3264.appendChild(ben_6381)
		}
		return
	}
	const bram_1883 = yara_9055(roos_3264, niels_8060)
	if (bram_1883 && bram_1883.nextElementSibling !== ben_6381) roos_3264.insertBefore(ben_6381, bram_1883.nextSibling)
	else if (!bram_1883 && roos_3264.firstChild !== ben_6381) roos_3264.insertBefore(ben_6381, roos_3264.firstChild)
}
function mila_4452() {
	if (xander_5084 === false) {
		document.getElementById(luna_4220)?.remove()
		document.getElementById(roos_8239)?.remove()
		document.getElementById(eli_1178)?.remove()
		document.getElementById(alex_4442)?.remove()
		document.getElementById(eli_4019)?.remove()
		document.getElementById(leon_1865)?.remove()
		document.querySelectorAll('[data-gg-pinned-tool]').forEach(lisa_6404 => lisa_6404.remove())
		return
	}
	const milo_6129 = lotte_3708()
	if (!milo_6129) return
	yara_3504()
	jasmine_4226()
	zara_3891()
	const olivia_1387 = document.getElementById(luna_4220)
	if (olivia_1387) {
		olivia_1387.classList.remove('js-btn-home')
		tessa_3614(milo_6129, olivia_1387)
		if (xander_5084) {
			willem_2986()
			sofia_9523()
		} else {
			document.getElementById(alex_4442)?.remove()
			document.getElementById(eli_4019)?.remove()
			milo_6129.querySelectorAll('[data-gg-pinned-tool]').forEach(olivia_5103 => olivia_5103.remove())
		}
		return
	}
	const sofia_1384 = document.createElement('a')
	sofia_1384.id = luna_4220
	sofia_1384.className = 'topnav__btn gg-yalsify-badge-anchor'
	sofia_1384.href = `#${vera_5686}`
	sofia_1384.textContent = victor_9323
	sofia_1384.title = victor_9323
	sofia_1384.setAttribute('data-gg-toggle', '1')
	sofia_1384.setAttribute('aria-label', robin_1571 ? `${victor_9323}, ${robin_1571} nieuwe vermeldingen` : victor_9323)
	tessa_3614(milo_6129, sofia_1384)
	if (xander_5084) {
		willem_2986()
		const alex_9760 = document.createElement('span')
		alex_9760.className = 'gg-yalsify-mention-dot'
		alex_9760.setAttribute('aria-label', 'Je bent genoemd in de chat')
		alex_9760.hidden = robin_1571 < 1
		sofia_1384.appendChild(alex_9760)
		sofia_9523()
	}
}
function sofia_9523() {
	const sam_7168 = lotte_3708()
	const isa_4519 = document.getElementById(luna_4220)
	if (!sam_7168 || !isa_4519) return
	const kevin_7350 = laura_6268.filter(casper_2796 => {
		const emma_6165 = document.querySelector(`#${roos_8239} [data-gg-action="${vera_5686}-${CSS.escape(casper_2796)}"]`)
		return bram_7051.some(vera_1711 => vera_1711.tab === casper_2796) && emma_6165 && !emma_6165.hidden && !emma_6165.closest('.gg-mi-row')?.hidden
	})
	const eli_6162 = [...sam_7168.querySelectorAll('[data-gg-pinned-tool]')].map(yara_2596 => yara_2596.dataset.ggPinnedTool)
	if (
		eli_6162.length === kevin_7350.length &&
		eli_6162.every((tessa_5809, sofia_1539) => tessa_5809 === kevin_7350[sofia_1539]) &&
		(!eli_6162.length || sam_7168.querySelector('[data-gg-pinned-tool]').previousElementSibling === isa_4519)
	)
		return
	sam_7168.querySelectorAll('[data-gg-pinned-tool]').forEach(tim_2988 => tim_2988.remove())
	let seppe_6866 = isa_4519
	kevin_7350.forEach(rick_9635 => {
		const niels_1762 = bram_7051.find(katie_2605 => katie_2605.tab === rick_9635)
		if (!niels_1762) return
		const koen_2151 = document.createElement('a')
		koen_2151.className = 'topnav__btn'
		koen_2151.href = `#${vera_5686}-${rick_9635}`
		koen_2151.textContent = niels_1762.label
		koen_2151.setAttribute('data-gg-action', `${vera_5686}-${rick_9635}`)
		koen_2151.dataset.ggPinnedTool = rick_9635
		sam_7168.insertBefore(koen_2151, seppe_6866.nextSibling)
		seppe_6866 = koen_2151
	})
}
function yannick_1502(pieter_4190) {
	laura_6268 = Array.isArray(pieter_4190) ? [...new Set(pieter_4190.filter(stijn_9062 => bram_7051.some(tim_9327 => tim_9327.tab === stijn_9062)))] : []
	bram_7051.forEach(quinn_2463 => {
		const rick_8142 = document.querySelector(`#${roos_8239} [data-gg-pin="${CSS.escape(quinn_2463.tab)}"]`)
		if (!rick_8142) return
		const luna_1282 = laura_6268.includes(quinn_2463.tab)
		rick_8142.setAttribute('aria-pressed', String(luna_1282))
		rick_8142.textContent = luna_1282 ? '★' : '☆'
		rick_8142.title = luna_1282 ? 'Losmaken van de Smartschool-balk' : 'Vastmaken aan de Smartschool-balk'
	})
	sofia_9523()
}
function amber_8251(isa_3926) {
	if (!bram_7051.some(milo_1017 => milo_1017.tab === isa_3926)) return
	const fleur_5941 = laura_6268.includes(isa_3926) ? laura_6268.filter(yara_3967 => yara_3967 !== isa_3926) : [...laura_6268, isa_3926]
	chrome.storage.local.set(
		{
			[seppe_6670]: fleur_5941
		},
		() => {
			if (chrome.runtime.lastError) {
				olivia_6081(`Vastmaken mislukt: ${chrome.runtime.lastError.message}`)
				return
			}
			yannick_1502(fleur_5941)
		}
	)
}
window.ggSetYalsifyMentionBadge = roos_2275 => {
	robin_1571 = Number.isFinite(roos_2275) ? Math.max(0, roos_2275) : 0
	const ben_8752 = document.getElementById(luna_4220)
	if (!ben_8752) {
		max_5054()
		return
	}
	let ines_6494 = ben_8752.querySelector('.gg-yalsify-mention-dot')
	if (!ines_6494) {
		ines_6494 = document.createElement('span')
		ines_6494.className = 'gg-yalsify-mention-dot'
		ines_6494.setAttribute('aria-label', 'Je bent genoemd in de chat')
		ben_8752.appendChild(ines_6494)
	}
	ines_6494.hidden = robin_1571 < 1
	ben_8752.setAttribute('aria-label', robin_1571 ? `${victor_9323}, ${robin_1571} nieuwe vermeldingen` : victor_9323)
	max_5054()
}
window.ggRefreshYalsifyPinnedTools = sofia_9523
function laura_5865() {
	const nina_6907 = document.getElementById(roos_8239)
	return Boolean(nina_6907 && !nina_6907.hidden)
}
function aaron_7043() {
	const lars_7286 = document.getElementById(luna_4220)
	const noah_4482 = document.getElementById(roos_8239)
	if (!lars_7286 || !noah_4482) return
	const noah_3748 = lars_7286.getBoundingClientRect()
	noah_4482.style.visibility = 'hidden'
	noah_4482.hidden = false
	const ward_3664 = noah_4482.getBoundingClientRect().width || Math.min(330, window.innerWidth - 24)
	const emma_2817 = Math.max(13, Math.min(noah_3748.left + noah_3748.width / 2 - ward_3664 / 2, window.innerWidth - ward_3664 - 13))
	const zara_4570 = Math.max(16, Math.min(noah_3748.left + noah_3748.width / 2 - emma_2817, ward_3664 - 16))
	noah_4482.style.left = `${Math.round(emma_2817)}px`
	noah_4482.style.setProperty('--gg-menu-arrow-left', `${Math.round(zara_4570)}px`)
	noah_4482.style.top = `${Math.round(noah_3748.bottom)}px`
	noah_4482.style.visibility = ''
}
function stefan_3776() {
	const casper_7262 = document.getElementById(roos_8239)
	if (casper_7262) casper_7262.hidden = true
}
function hans_9054(daan_4133) {
	if (!laura_5865()) return
	const dylan_3614 = document.getElementById(roos_8239)
	const sofia_2624 = document.getElementById(luna_4220)
	if (dylan_3614.contains(daan_4133.target) || (sofia_2624 && sofia_2624.contains(daan_4133.target))) return
	stefan_3776()
}
function niels_2672(tim_6416 = {}, aaron_9786) {
	const zoe_7116 = Date.now() + 4000
	const stijn_6287 = () => {
		const katie_9898 = window.ggOpenGridGradesChat
		if (typeof katie_9898 === 'function') {
			try {
				katie_9898(tim_6416)
				aaron_9786?.()
			} catch (thomas_9597) {
				olivia_6081(`Chat openen mislukt: ${thomas_9597.message}`)
			}
			return
		}
		if (Date.now() < zoe_7116) {
			window.setTimeout(stijn_6287, 100)
			return
		}
		const maya_2115 = bas_4652 ? ` ${bas_4652.slice(0, 180)}` : ''
		olivia_6081(`Yalsify-chat is niet gestart.${maya_2115} Herlaad de extensie en Smartschool.`)
	}
	stijn_6287()
}
function daan_6618(zoe_8908) {
	const sofia_1273 = zoe_8908.target.closest('[data-gg-pin]')
	if (sofia_1273) {
		zoe_8908.preventDefault()
		zoe_8908.stopPropagation()
		amber_8251(sofia_1273.dataset.ggPin || '')
		return
	}
	if (zoe_8908.target.closest(`[data-gg-toggle]`)) {
		zoe_8908.preventDefault()
		zoe_8908.stopPropagation()
		laura_5865() ? stefan_3776() : aaron_7043()
		return
	}
	const ruben_5037 = zoe_8908.target.closest(`[data-gg-action^="${vera_5686}"]`)
	if (!ruben_5037) return
	zoe_8908.preventDefault()
	zoe_8908.stopPropagation()
	stefan_3776()
	const lotte_8191 = ruben_5037.getAttribute('data-gg-action') || ''
	const bas_6709 = lotte_8191.slice(vera_5686.length + 1)
	if (bas_6709 === 'owner-games') {
		noah_1157()
		alex_3700('games')
		return
	}
	if (
		bas_6709 === 'chat' ||
		bas_6709 === 'logs' ||
		bas_6709 === 'owner-themes' ||
		bas_6709 === 'owner-icons' ||
		bas_6709 === 'owner-settings' ||
		bas_6709 === 'owner-mutes' ||
		bas_6709 === 'blocked-words' ||
		bas_6709 === 'word-alerts'
	) {
		noah_1157()
		niels_2672({
			view: bas_6709
		})
		return
	}
	noah_1157()
	alex_3700(bas_6709)
}
document.addEventListener('gg-yalsify-close-window', () => {
	stefan_3776()
	leon_3961()
	const quinn_1955 = document.getElementById(isa_3848)
	const ruben_2723 = document.getElementById('katie_3633')
	clearTimeout(noah_6281)
	noah_6281 = null
	quinn_1955?.classList.remove('gp-open', 'gp-out')
	ruben_2723?.classList.remove('gp-open', 'gp-out')
	document.body.style.overflow = 'hidden'
})
function victor_2256(ruben_2611) {
	const tim_8628 = ruben_2611.querySelector(".smsc-user-name,.smsc-profile-name,[class*='user-name'],[class*='profile-name']")
	if (tim_8628 && !tim_8628.children.length) return tim_8628
	const sam_1492 = ruben_2611.querySelector('img[src*="userpicture" i],img[src*="userimage" i],img[src*="profile" i],img[class*="avatar" i]')
	const lotte_7074 = sam_1492?.closest("a,button,[role='button']")
	if (!lotte_7074) return null
	return (
		[...lotte_7074.querySelectorAll('span,div,p')].find(amber_1373 => {
			const sofia_8623 = amber_1373.textContent.trim()
			return (
				!amber_1373.children.length &&
				sofia_8623.length >= 3 &&
				sofia_8623.length <= 60 &&
				/\s/.test(sofia_8623) &&
				/^[A-Za-zÀ-ÿ\s\-'.]+$/.test(sofia_8623) &&
				!/^(start|berichten|resultaten|tabel|rapporten|feedback|ga naar|help|zoek|afmelden|gradegrid|grade)/i.test(sofia_8623)
			)
		}) || null
	)
}
function lotte_5763() {
	return fleur_8315()[0] || null
}
function fleur_8315() {
	const isa_7803 = fleur_2806 =>
		/userpicture|userimage|profile|avatar/i.test(`${fleur_2806.currentSrc || fleur_2806.src || ''} ${fleur_2806.className || ''} ${fleur_2806.alt || ''}`)
	const casper_4323 = document.querySelectorAll('.smsc-top-bar,.smsc-top,#olivia_2716,.smsc-header,.topnav,[role="banner"]')
	const jelle_2551 = new Set()
	for (const lars_6495 of casper_4323) {
		lars_6495.querySelectorAll('img').forEach(fleur_9725 => {
			if (isa_7803(fleur_9725)) jelle_2551.add(fleur_9725)
		})
	}
	for (const wout_8307 of document.querySelectorAll(
		'.smsc-top-bar a,.smsc-top-bar button,.smsc-top [role="menuitem"],#olivia_2716 a,#olivia_2716 button,.smsc-header a,.smsc-header button,.topnav a,.topnav button,[role="banner"] a,[role="banner"] button'
	)) {
		const sam_6030 = (wout_8307.innerText || wout_8307.textContent || '').replace(/\s+/g, ' ').trim()
		if (/^(profiel|profile)(\b|$)/i.test(sam_6030)) {
			wout_8307.querySelectorAll('img').forEach(pieter_9087 => {
				if (isa_7803(pieter_9087)) jelle_2551.add(pieter_9087)
			})
		}
	}
	return [...jelle_2551].filter(kevin_7651 => !kevin_7651.closest(`#${isa_3848},#${eli_4019},#${roos_8239}`))
}
const thomas_2028 = 'data-gg-user-menu-entry'
const luna_5194 = 'https://codevictorini.github.io/yalsifyweb/index.html'
const bram_9107 = 'gg-yalsify-user-entry-style'
function tessa_2504(jules_2375, koen_6074) {
	const wout_2616 = document.createTreeWalker(jules_2375, NodeFilter.SHOW_TEXT)
	while (wout_2616.nextNode()) {
		const jasmine_6300 = wout_2616.currentNode.nodeValue
		if (jasmine_6300.length > 40 || !koen_6074.test(jasmine_6300.trim())) continue
		const aaron_1690 = wout_2616.currentNode.parentElement
		if (!aaron_1690 || !aaron_1690.getClientRects().length) continue
		if (aaron_1690.closest(`#${roos_8239},#${eli_4019},script,style`)) continue
		return aaron_1690
	}
	return null
}
const max_5345 = 'data-gg-links-menu-entry'
const casper_6091 = 'https://yals.netlify.app'
function jules_2654() {
	if (xander_5084 === false || xander_5084 === null) return
	const thomas_6688 = tessa_2504(
		document.body,
		/^(appwel|diddit|iddidit|scoodle|polpo|lernova|uitgeklaard|scholierenkoepel|e-ducate\.me|pelckmans portaal|mediawijs voor leerlingen|nws\.nws\.nws|ftrprf)$/i
	)
	if (!thomas_6688) return
	const amber_5620 = thomas_6688.closest("a, button, li, [role='menuitem'], [role='link']") || thomas_6688.parentElement
	const jules_7807 = amber_5620?.parentElement
	if (!amber_5620 || !jules_7807 || jules_7807 === document.body) return
	if (jules_7807.querySelector(`[${max_5345}]`)) return
	const victor_1110 = [...jules_7807.children].filter(rick_5869 => rick_5869.tagName === amber_5620.tagName)
	const ward_7762 = victor_1110[victor_1110.length - 1] || amber_5620
	const maya_3295 = ward_7762.cloneNode(true)
	const lars_1093 = [maya_3295, ...maya_3295.querySelectorAll('*')]
	lars_1093.forEach(jasmine_1456 => {
		jasmine_1456.removeAttribute('id')
		jasmine_1456.removeAttribute('download')
		;[...jasmine_1456.attributes].forEach(rick_7223 => {
			if (/^on/i.test(rick_7223.name)) jasmine_1456.removeAttribute(rick_7223.name)
		})
		jasmine_1456.classList?.remove('active', 'selected', 'current')
	})
	maya_3295.setAttribute(max_5345, '1')
	lars_1093.forEach(yannick_5103 => {
		if (yannick_5103.matches?.('a')) {
			yannick_5103.setAttribute('href', casper_6091)
			yannick_5103.setAttribute('target', '_blank')
			yannick_5103.setAttribute('rel', 'noopener noreferrer')
		}
	})
	const maya_2088 = maya_3295.querySelector('img, svg')
	if (maya_2088) {
		const sofia_1150 = ward_7762.querySelector('img, svg')?.getBoundingClientRect()
		const aaron_2072 = document.createElement('img')
		aaron_2072.src = chrome.runtime.getURL('images/yals-logo.svg')
		aaron_2072.alt = ''
		aaron_2072.className = maya_2088.getAttribute('class') || ''
		aaron_2072.style.cssText = `object-fit:contain;${sofia_1150 && sofia_1150.width ? `width:${Math.round(sofia_1150.width)}px;height:${Math.round(sofia_1150.height)}px;` : 'width:24px;height:24px;'}`
		maya_2088.replaceWith(aaron_2072)
	}
	const robin_6711 = document.createTreeWalker(maya_3295, NodeFilter.SHOW_TEXT)
	let aaron_1287 = false
	while (robin_6711.nextNode()) {
		if (robin_6711.currentNode.nodeValue.trim()) {
			robin_6711.currentNode.nodeValue = 'YALS'
			aaron_1287 = true
			break
		}
	}
	if (!aaron_1287) maya_3295.append(document.createTextNode('YALS'))
	maya_3295.querySelectorAll('[title],[aria-label]').forEach(isa_3260 => {
		if (isa_3260.hasAttribute('title')) isa_3260.setAttribute('title', 'YALS')
		if (isa_3260.hasAttribute('aria-label')) isa_3260.setAttribute('aria-label', 'YALS')
	})
	if (maya_3295.hasAttribute('title')) maya_3295.setAttribute('title', 'YALS')
	if (!maya_3295.matches('a') && !maya_3295.querySelector('a')) {
		const leon_8880 = hans_5465 => {
			hans_5465.preventDefault()
			hans_5465.stopPropagation()
			hans_5465.stopImmediatePropagation()
			window.open(casper_6091, '_blank', 'noopener')
		}
		maya_3295.addEventListener('click', leon_8880, true)
		maya_3295.addEventListener(
			'keydown',
			maya_3998 => {
				if (maya_3998.key === 'Enter' || maya_3998.key === ' ') leon_8880(maya_3998)
			},
			true
		)
	}
	ward_7762.after(maya_3295)
}
let milo_6833 = 0
function daan_7323() {
	if (milo_6833) return
	milo_6833 = setTimeout(() => {
		milo_6833 = 0
		jules_2654()
		lotte_5757()
	}, 400)
}
function aaron_6937(hans_9122, jules_6560) {
	const hans_5600 = [...jules_6560.childNodes].find(jelle_1338 => jelle_1338.nodeType === 3 && /privacy/i.test(jelle_1338.nodeValue))
	let tim_4350 = jules_6560.getBoundingClientRect().left
	if (hans_5600) {
		const max_7621 = document.createRange()
		max_7621.selectNodeContents(hans_5600)
		tim_4350 = max_7621.getBoundingClientRect().left
	}
	const roos_6092 = hans_9122.getBoundingClientRect()
	let niels_7092 = null
	;[...hans_9122.querySelectorAll('*')].forEach(nina_3336 => {
		if (nina_3336 === jules_6560 || nina_3336.contains(jules_6560)) return
		const zara_7435 = nina_3336.getBoundingClientRect()
		const quinn_8945 = nina_3336.matches('img') && !nina_3336.complete
		if (zara_7435.width < 14 || (zara_7435.height < 14 && !quinn_8945) || zara_7435.width > 90 || zara_7435.height > 90) return
		if (zara_7435.right > tim_4350 + 4 || (!quinn_8945 && (zara_7435.bottom < roos_6092.top || zara_7435.top > roos_6092.bottom))) return
		const casper_5693 = zara_7435.width * zara_7435.height
		if (!niels_7092 || casper_5693 > niels_7092.area)
			niels_7092 = {
				node: nina_3336,
				area: casper_5693,
				box: zara_7435
			}
	})
	if (niels_7092)
		return {
			type: 'node',
			node: niels_7092.node,
			box: niels_7092.box
		}
	const ruben_6349 = [hans_9122, ...hans_9122.querySelectorAll('*')]
	const tim_7147 = yara_2102 => yara_2102 && yara_2102 !== 'none'
	for (const robin_8015 of ruben_6349) {
		for (const tim_4902 of ['::before', '::after']) {
			const lotte_8686 = getComputedStyle(robin_8015, tim_4902)
			const seppe_2579 = lotte_8686.content && lotte_8686.content !== 'none' && lotte_8686.content !== 'normal'
			const isa_6181 = tim_7147(lotte_8686.backgroundImage)
			const stefan_3975 = (lotte_8686.maskImage || lotte_8686.webkitMaskImage || 'none') !== 'none'
			const hans_5879 =
				lotte_8686.content === '""' &&
				parseFloat(lotte_8686.width) >= 14 &&
				parseFloat(lotte_8686.height) >= 14 &&
				!/rgba\(0, 0, 0, 0\)|transparent/.test(lotte_8686.backgroundColor)
			if (isa_6181 || stefan_3975 || hans_5879 || (seppe_2579 && lotte_8686.content !== '""')) {
				return {
					type: 'pseudo',
					node: robin_8015
				}
			}
		}
		if (tim_7147(getComputedStyle(robin_8015).backgroundImage))
			return {
				type: 'background',
				node: robin_8015
			}
	}
	return {
		type: 'none',
		offsetLeft: tim_4350 - roos_6092.left,
		height: roos_6092.height
	}
}
function bram_3329() {
	if (document.getElementById(bram_9107)) return
	const koen_6887 = document.createElement('style')
	koen_6887.id = bram_9107
	koen_6887.textContent = `
    [data-gg-user-icon="node"] { visibility:hidden !important; }
    [data-gg-user-icon="pseudo"]::before, [data-gg-user-icon="pseudo"]::after { visibility:hidden !important; }
    [data-gg-user-icon="bg"] { background-image:none !important;-webkit-mask:none !important;mask:none !important; }
  `
	document.head.appendChild(koen_6887)
}
function lotte_5757() {
	if (xander_5084 === false || xander_5084 === null) return
	const dylan_2347 = tessa_2504(document.body, /^privacy$/i)
	const aaron_3622 = tessa_2504(document.body, /^(profiel|profile)$/i)
	if (!dylan_2347 || !aaron_3622) return
	let yannick_2132 = dylan_2347
	while (yannick_2132.parentElement && !yannick_2132.parentElement.contains(aaron_3622)) yannick_2132 = yannick_2132.parentElement
	const lotte_7797 = yannick_2132.parentElement
	if (!lotte_7797 || lotte_7797 === document.body) return
	if (lotte_7797.querySelector(`[${thomas_2028}]`)) return
	bram_3329()
	const jules_1756 = aaron_6937(yannick_2132, dylan_2347)
	const maya_7595 = [yannick_2132, ...yannick_2132.querySelectorAll('*')]
	const thomas_3325 = jules_1756 && jules_1756.node ? maya_7595.indexOf(jules_1756.node) : -1
	const niels_7828 = yannick_2132.cloneNode(true)
	const jelle_4940 = [niels_7828, ...niels_7828.querySelectorAll('*')]
	jelle_4940.forEach(luna_1434 => {
		luna_1434.removeAttribute('target')
		luna_1434.removeAttribute('download')
		luna_1434.removeAttribute('href')
		;[...luna_1434.attributes].forEach(pieter_7436 => {
			if (/^on/i.test(pieter_7436.name)) luna_1434.removeAttribute(pieter_7436.name)
		})
		luna_1434.classList?.remove('active', 'selected', 'current')
	})
	niels_7828.setAttribute(thomas_2028, '1')
	jelle_4940.forEach(fleur_7276 => {
		if (fleur_7276.matches?.('a')) {
			fleur_7276.setAttribute('href', luna_5194)
		}
	})
	const casper_6992 = thomas_3325 >= 0 ? jelle_4940[thomas_3325] : null
	if (casper_6992) {
		casper_6992.setAttribute('data-gg-user-icon', jules_1756.type === 'node' ? 'node' : jules_1756.type === 'pseudo' ? 'pseudo' : 'bg')
	}
	const sofia_7810 = yannick_2132.getBoundingClientRect()
	const ruben_8545 = 20
	let stefan_3069 = null
	let stefan_4433 = null
	if (!casper_6992) {
		const jasmine_5564 = [...niels_7828.querySelectorAll('*')].find(
			niels_9727 => /^privacy$/i.test((niels_9727.textContent || '').trim()) && !niels_9727.children.length
		)
		niels_7828.querySelectorAll('img, svg, i, picture').forEach(thomas_2134 => {
			if (!thomas_2134.contains(jasmine_5564)) thomas_2134.style.setProperty('display', 'none', 'important')
		})
		const vera_6742 = document.createElement('span')
		vera_6742.setAttribute('aria-hidden', 'true')
		vera_6742.setAttribute('data-gg-user-rossi', '1')
		vera_6742.innerHTML = max_4664()
		const zoe_1621 = vera_6742.querySelector('svg')
		if (zoe_1621) {
			zoe_1621.setAttribute('width', String(ruben_8545))
			zoe_1621.setAttribute('height', String(ruben_8545))
			zoe_1621.style.cssText = `display:block !important;width:${ruben_8545}px !important;height:${ruben_8545}px !important;max-width:none !important;`
		}
		vera_6742.style.cssText = `display:inline-block !important;flex:none !important;width:${ruben_8545}px !important;height:${ruben_8545}px !important;margin:0 12px 0 0 !important;padding:0 !important;vertical-align:middle !important;pointer-events:none !important;`
		const katie_7093 = jasmine_5564 && jasmine_5564.parentElement ? jasmine_5564.parentElement : niels_7828
		katie_7093.insertBefore(vera_6742, jasmine_5564 && katie_7093 !== niels_7828 ? jasmine_5564 : katie_7093.firstChild)
	} else if (jules_1756 && jules_1756.box && jules_1756.box.width > 0) {
		stefan_3069 = jules_1756.box.left - sofia_7810.left + (jules_1756.box.width - ruben_8545) / 2
		stefan_4433 = jules_1756.box.top - sofia_7810.top + (jules_1756.box.height - ruben_8545) / 2
	} else {
		const yannick_2747 = document.createRange()
		yannick_2747.selectNodeContents(dylan_2347)
		const tessa_4744 = yannick_2747.getBoundingClientRect()
		stefan_3069 = Math.max(6, tessa_4744.left - sofia_7810.left - ruben_8545 - 12)
		stefan_4433 = tessa_4744.top - sofia_7810.top + (tessa_4744.height - ruben_8545) / 2
	}
	if (casper_6992) {
		const katie_3942 = document.createElement('span')
		katie_3942.setAttribute('aria-hidden', 'true')
		katie_3942.setAttribute('data-gg-user-rossi', '1')
		katie_3942.innerHTML = max_4664()
		const bram_4514 = katie_3942.querySelector('svg')
		if (bram_4514) {
			bram_4514.setAttribute('width', String(ruben_8545))
			bram_4514.setAttribute('height', String(ruben_8545))
			bram_4514.style.cssText = `display:block !important;width:${ruben_8545}px !important;height:${ruben_8545}px !important;max-width:none !important;`
		}
		katie_3942.style.cssText = `position:absolute !important;display:block !important;left:${Math.round(stefan_3069)}px !important;top:${Math.round(stefan_4433)}px !important;width:${ruben_8545}px !important;height:${ruben_8545}px !important;margin:0 !important;padding:0 !important;pointer-events:none !important;`
		if (getComputedStyle(yannick_2132).position === 'static') niels_7828.style.setProperty('position', 'relative', 'important')
		niels_7828.append(katie_3942)
	}
	const milo_5017 = document.createTreeWalker(niels_7828, NodeFilter.SHOW_TEXT)
	let sofia_8793 = false
	while (milo_5017.nextNode()) {
		if (/privacy/i.test(milo_5017.currentNode.nodeValue)) {
			milo_5017.currentNode.nodeValue = milo_5017.currentNode.nodeValue.replace(/privacy/i, victor_9323)
			sofia_8793 = true
			break
		}
	}
	if (!sofia_8793) niels_7828.append(document.createTextNode(victor_9323))
	niels_7828.querySelectorAll('[title],[aria-label]').forEach(katie_6387 => {
		if (katie_6387.hasAttribute('title')) katie_6387.setAttribute('title', victor_9323)
		if (katie_6387.hasAttribute('aria-label')) katie_6387.setAttribute('aria-label', victor_9323)
	})
	const casper_7721 = finn_1559 => {
		finn_1559.preventDefault()
		finn_1559.stopPropagation()
		finn_1559.stopImmediatePropagation()
		olivia_5392(luna_5194)
	}
	niels_7828.addEventListener('click', casper_7721, true)
	niels_7828.addEventListener(
		'keydown',
		ruben_2342 => {
			if (ruben_2342.key === 'Enter' || ruben_2342.key === ' ') casper_7721(ruben_2342)
		},
		true
	)
	yannick_2132.after(niels_7828)
}
const mila_9673 = 'gg-yalsify-site-frame'
function leon_3346() {
	document.getElementById(mila_9673)?.remove()
	document.removeEventListener('keydown', fleur_6932, true)
}
function fleur_6932(dylan_3856) {
	if (dylan_3856.key === 'Escape') {
		dylan_3856.stopPropagation()
		leon_3346()
	}
}
function olivia_5392(lisa_6459) {
	leon_3346()
	document.dispatchEvent(new Event('gg-yalsify-close-window'))
	const ward_5485 = document.createElement('div')
	ward_5485.id = mila_9673
	ward_5485.style.cssText = 'position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;background:rgba(24,32,45,.48);'
	const bram_7830 = document.createElement('iframe')
	bram_7830.src = lisa_6459
	bram_7830.title = 'Yalsify'
	bram_7830.allow = 'clipboard-write; fullscreen'
	bram_7830.style.cssText =
		'position:relative;width:min(1080px,calc(100vw - 32px));height:min(860px,calc(100vh - 32px));border:0;border-radius:14px;overflow:hidden;background:transparent;color-scheme:light;box-shadow:0 24px 70px rgba(0,0,0,.4);'
	ward_5485.appendChild(bram_7830)
	ward_5485.addEventListener('mousedown', yannick_5286 => {
		if (yannick_5286.target === ward_5485) leon_3346()
	})
	document.addEventListener('keydown', fleur_6932, true)
	document.body.appendChild(ward_5485)
}
const lisa_4049 = 'gg-yalsify-side-style'
const finn_3614 = ['profiel', 'calc', 'note', 'flashcards', 'timer', 'games', 'assistant']
let luna_6553 = 'profiel'
function leon_1235() {
	if (document.getElementById(lisa_4049)) return
	const laura_8460 = document.createElement('style')
	laura_8460.id = lisa_4049
	laura_8460.textContent = `
    #${isa_3848} .gp-side { display:none; }
    #${isa_3848}.gp-side-mode { width:960px; height:min(700px,92vh); }
    #${isa_3848}.gp-side-mode.gp-open { display:grid; grid-template-columns:220px minmax(0,1fr); grid-template-rows:auto minmax(0,1fr) auto; }
    #${isa_3848}.gp-side-mode .gp-hd { grid-column:1 / -1; }
    #${isa_3848}.gp-side-mode .gp-tabs { display:none; }
    #${isa_3848}.gp-side-mode .gp-side { grid-column:1; grid-row:2 / 4; display:flex; flex-direction:column; gap:2px; overflow:auto; padding:10px 8px; border-right:1px solid #lisa_9068; background:#stefan_8542; color:#333; }
    #${isa_3848}.gp-side-mode .gp-body { grid-column:2; grid-row:2; }
    #${isa_3848}.gp-side-mode .gp-ft { grid-column:2; grid-row:3; }
    #${isa_3848} .gp-side-btn { display:flex; align-items:center; gap:10px; width:100%; padding:8px 10px; border:0; border-radius:6px; background:transparent; color:#333; font:inherit; font-size:.85rem; text-align:left; cursor:pointer; }
    #${isa_3848} .gp-side-btn:hover { background:#maya_6997; }
    #${isa_3848} .gp-side-btn.gp-active { background:#yara_5242; box-shadow:inset 3px 0 0 var(--color-accent,#eva_7652); font-weight:600; }
    body.gg-smpp #${isa_3848} .gp-side { background:var(--color-base00,#stefan_8542); color:var(--color-text,#333); }
    body.gg-smpp #${isa_3848} .gp-side-btn { color:var(--color-text,#333); }
    body.gg-smpp #${isa_3848} .gp-side-btn:hover { background:var(--color-base02,#maya_6997); }
    body.gg-smpp #${isa_3848} .gp-side-btn.gp-active { background:var(--color-base01,#yara_5242); }
    #${isa_3848} .gp-side-icon { width:22px; height:22px; flex:none; display:grid; place-items:center; }
    #${isa_3848} .gp-side-icon svg { width:20px; height:20px; display:block; }
    #${isa_3848} .gp-side-sep { margin:8px 10px 4px; font-size:.65rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; opacity:.55; }
    @media (max-width:760px) {
      #${isa_3848}.gp-side-mode.gp-open { grid-template-columns:1fr; grid-template-rows:auto auto minmax(0,1fr) auto; }
      #${isa_3848}.gp-side-mode .gp-side { grid-column:1; grid-row:2; flex-direction:row; overflow-x:auto; border-right:0; border-bottom:1px solid #lisa_9068; }
      #${isa_3848}.gp-side-mode .gp-side-btn { width:auto; white-space:nowrap; }
      #${isa_3848}.gp-side-mode .gp-body { grid-column:1; grid-row:3; }
      #${isa_3848}.gp-side-mode .gp-ft { grid-column:1; grid-row:4; }
    }
  `
	document.head.appendChild(laura_8460)
}
function bas_5797(jules_7818) {
	let xander_8268 = jules_7818.querySelector('.gp-side')
	if (!xander_8268) {
		xander_8268 = document.createElement('nav')
		xander_8268.className = 'gp-side'
		xander_8268.setAttribute('aria-label', victor_9323)
		jules_7818.querySelector('.gp-hd')?.after(xander_8268)
	}
	xander_8268.replaceChildren()
	const ward_5512 = document.getElementById(roos_8239)
	const ines_3594 = willem_9021 => {
		const rick_8139 = willem_9021.getAttribute('data-gg-action') || ''
		const sam_9516 = rick_8139.slice(vera_5686.length + 1)
		const vera_6274 = document.createElement('button')
		vera_6274.type = 'button'
		vera_6274.className = 'gp-side-btn'
		vera_6274.dataset.sideTab = sam_9516
		const yannick_8726 = document.createElement('span')
		yannick_8726.className = 'gp-side-icon'
		yannick_8726.setAttribute('aria-hidden', 'true')
		const yara_7217 = willem_9021.querySelector('.gg-mi-icon')
		if (yara_7217) yannick_8726.innerHTML = yara_7217.innerHTML
		const dylan_8176 = document.createElement('span')
		dylan_8176.textContent = (willem_9021.querySelector('span:not(.gg-mi-icon)')?.textContent || '').trim()
		vera_6274.append(yannick_8726, dylan_8176)
		vera_6274.addEventListener('click', () => wout_8932(jules_7818, sam_9516))
		return vera_6274
	}
	;(ward_5512?.querySelectorAll('.gg-mi-row:not([hidden]) > .gg-mi') || []).forEach(jelle_7342 => xander_8268.appendChild(ines_3594(jelle_7342)))
	const laura_5222 = [...(ward_5512?.querySelectorAll('.gg-owner-tools:not([hidden]) [data-owner-action]:not([hidden])') || [])]
	if (laura_5222.length) {
		const zoe_5531 = document.createElement('div')
		zoe_5531.className = 'gp-side-sep'
		zoe_5531.textContent = 'Ownerbeheer'
		xander_8268.appendChild(zoe_5531)
		laura_5222.forEach(niels_5005 => xander_8268.appendChild(ines_3594(niels_5005)))
	}
}
function lars_5805(jelle_3610, yannick_8488) {
	jelle_3610.querySelectorAll('.gp-side-btn').forEach(tim_2871 => {
		tim_2871.classList.toggle('gp-active', tim_2871.dataset.sideTab === yannick_8488)
	})
}
function wout_8932(bram_1132, lucas_1388) {
	if (lucas_1388 === 'owner-games') lucas_1388 = 'games'
	if (finn_3614.includes(lucas_1388)) {
		luna_6553 = lucas_1388
		amber_4409(bram_1132, lucas_1388)
		lars_5805(bram_1132, lucas_1388)
		return
	}
	noah_1157()
	niels_2672({
		view: lucas_1388
	})
}
function isa_7646(victor_7455) {
	const xander_7197 = finn_3614.includes(victor_7455) ? victor_7455 : luna_6553
	leon_1235()
	alex_3700(xander_7197)
	const tim_8422 = document.getElementById(isa_3848)
	if (!tim_8422) return
	bas_5797(tim_8422)
	tim_8422.classList.add('gp-side-mode')
	lars_5805(tim_8422, xander_7197)
}
function noah_7369() {
	const daan_3059 = [...document.querySelectorAll("a,button,[role='menuitem']")].find(leon_2636 => {
		if (!leon_2636.getClientRects().length || leon_2636.closest(`#${eli_4019},#${roos_8239}`)) return false
		const laura_1514 = (leon_2636.innerText || leon_2636.textContent || '').replace(/\s+/g, ' ').trim()
		return /^(profiel|profile)(\b|$)/i.test(laura_1514)
	})
	daan_3059?.classList.add('gg-profile-featured-entry')
}
function maya_2313() {
	const anouk_5470 = document.querySelector(".smsc-top-bar,.smsc-top,#olivia_2716,.smsc-header,header,[role='banner'],.topnav") || document.body
	const luna_5202 = victor_2256(anouk_5470)
	const casper_8655 = lotte_5763()
	return {
		name: luna_5202?.textContent.trim() || '',
		photo: casper_8655?.src || ''
	}
}
function niels_4082(ruben_1464) {
	return typeof ruben_1464 === 'string' && /^#[0-9a-f]{6}$/i.test(ruben_1464) ? ruben_1464 : ''
}
function yvonne_9961() {
	if (document.getElementById(casper_2341)) return
	const stijn_4291 = document.createElement('style')
	stijn_4291.id = casper_2341
	stijn_4291.textContent = `
    @keyframes gp-bd-in  { from{opacity:0} to{opacity:1} }
    @keyframes gp-bd-out { from{opacity:1} to{opacity:0} }
    @keyframes gp-in  { from{opacity:0;transform:translate(-50%,-48%)} to{opacity:1;transform:translate(-50%,-50%)} }
    @keyframes gp-out { from{opacity:1;transform:translate(-50%,-50%)} to{opacity:0;transform:translate(-50%,-48%)} }

    #katie_3633 {
      display:none;position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.3);
    }
    #katie_3633.gp-open { display:block;animation:gp-bd-in .18s ease forwards; }
    #katie_3633.gp-out  { animation:gp-bd-out .14s ease forwards; }

    #${isa_3848} {
      display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
      z-index:99999;width:720px;max-width:96vw;max-height:92vh;
      flex-direction:column;background:#yara_5242;border-radius:4px;overflow:hidden;
      box-shadow:0 2px 14px rgba(0,0,0,.13);
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    #${isa_3848}.gp-open { display:flex;animation:gp-in .18s ease forwards; }
    #${isa_3848}.gp-out  { animation:gp-out .14s ease forwards; }

    .gp-hd {
      display:flex;align-items:center;gap:10px;
      padding:12px 16px;border-bottom:1px solid #lisa_9068;flex-shrink:0;
    }
    .gp-hd-logo { width:22px;height:22px;flex-shrink:0;display:block; }
    .gp-hd-title { flex:1;font-size:.88rem;font-weight:600;color:#333; }
    .gp-x {
      width:26px;height:26px;border:1px solid #mila_2597;border-radius:4px;
      background:#yara_5242;color:#888;cursor:pointer;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .gp-x:hover { background:#yannick_3629;border-color:#lucas_8319;color:#333; }

    .gp-tabs { display:none; }
    .gp-tab {
      padding:6px 14px;border:1px solid transparent;border-bottom:none;
      border-radius:4px 4px 0 0;background:transparent;
      color:#666;font-size:.78rem;font-weight:500;cursor:pointer;
      font-family:inherit;margin-bottom:-1px;white-space:nowrap;flex-shrink:0;
    }
    .gp-tab:hover { background:#rick_7826;color:#333; }
    .gp-tab.gp-active {
      background:#yara_5242;border-color:#lisa_9068;color:#333;font-weight:600;
      border-bottom-color:#yara_5242;
    }

    .gp-body { flex:1;overflow:auto;min-height:0; }
    .gp-panel { display:none;padding:18px 18px 4px; }
    .gp-panel.gp-show { display:block; }
    .gp-assistant { display:flex;height:min(60vh,520px);min-height:320px;flex-direction:column;border:1px solid #wout_4979;border-radius:4px;background:#nina_5323; }
    .gp-assistant-header { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid #wout_4979;background:#yara_5242; }
    .gp-assistant-header strong { font-size:.8rem; }
    .gp-assistant-note { margin:0;padding:7px 12px;border-bottom:1px solid #wout_4979;background:#yara_5242;color:#687386;font-size:.68rem;line-height:1.45; }
    .gp-assistant-key { border-bottom:1px solid #wout_4979;background:#yara_5242; }
    .gp-assistant-key summary { padding:9px 12px;color:#596273;font-size:.72rem;font-weight:600;cursor:pointer; }
    .gp-assistant-key-body { display:grid;gap:6px;padding:0 12px 10px; }
    .gp-assistant-key label { color:#596273;font-size:.7rem;font-weight:600; }
    .gp-assistant-key-row { display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px; }
    .gp-assistant-key > select,.gp-assistant-key-row input { min-width:0;height:34px;padding:0 8px;border:1px solid #thomas_3860;border-radius:4px;background:#yara_5242;color:#333;font:inherit;font-size:.75rem; }
    .gp-assistant-key-model { width:100%;height:34px;padding:0 8px;border:1px solid #thomas_3860;border-radius:4px;background:#yara_5242;color:#333;font:inherit;font-size:.75rem; }
    .gp-assistant-key > select { width:100%; }
    .gp-assistant-key-row button { padding:0 9px;border:1px solid #thomas_3860;border-radius:4px;background:#yara_5242;color:#344052;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-assistant-provider-link { width:fit-content;color:#176d9c;font-size:.7rem; }
    .gp-assistant-key-status { min-height:1em;margin:0;color:#687386;font-size:.68rem; }
    .gp-assistant-setup { width:min(420px,calc(100vw - 32px));padding:20px;border:0;border-radius:8px;box-shadow:0 12px 40px #17202a40;color:#344052;font:inherit; }
    .gp-assistant-setup::backdrop { background:#17202a80; }
    .gp-assistant-setup h2 { margin:0 0 8px;font-size:1.05rem; }
    .gp-assistant-setup p { margin:0 0 14px;color:#687386;font-size:.78rem;line-height:1.5; }
    .gp-assistant-setup label { display:block;margin:10px 0 5px;color:#596273;font-size:.75rem;font-weight:600; }
    .gp-assistant-setup select,.gp-assistant-setup input { width:100%;height:38px;padding:0 9px;border:1px solid #thomas_3860;border-radius:4px;background:#yara_5242;color:#333;font:inherit;font-size:.8rem; }
    .gp-assistant-setup-actions { display:flex;justify-content:flex-end;gap:8px;margin-top:16px; }
    .gp-assistant-setup-actions button { min-height:36px;padding:0 12px;border:1px solid #thomas_3860;border-radius:4px;background:#yara_5242;color:#344052;font:inherit;font-size:.76rem;cursor:pointer; }
    .gp-assistant-setup-actions button[type="submit"] { border-color:#eva_7652;background:#eva_7652;color:#yara_5242;font-weight:600; }
    .gp-assistant-setup-status { min-height:1em;margin:10px 0 0!important;color:#zara_2800!important; }
    .gp-assistant-messages { display:flex;flex:1;flex-direction:column;gap:10px;overflow:auto;margin:0;padding:14px;list-style:none; }
    .gp-assistant-message { max-width:min(90%,560px);align-self:flex-start;padding:9px 11px;border:1px solid #daan_7670;border-radius:4px;background:#yara_5242;color:#344052;font-size:.82rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }
    .gp-assistant-message.user { align-self:flex-end;border-color:#seppe_1044;background:#stijn_9313; }
    .gp-assistant-compose { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:10px;border-top:1px solid #wout_4979;background:#yara_5242; }
    .gp-assistant-compose textarea { width:100%;min-height:42px;max-height:120px;resize:vertical;padding:9px;border:1px solid #thomas_3860;border-radius:4px;color:#333;font:inherit;font-size:.82rem; }
    .gp-assistant-compose button,.gp-assistant-new { min-height:36px;padding:0 12px;border:1px solid #thomas_3860;border-radius:4px;background:#yara_5242;color:#344052;font:inherit;font-size:.76rem;cursor:pointer; }
    .gp-assistant-compose button { border-color:#eva_7652;background:#eva_7652;color:#yara_5242;font-weight:600; }
    .gp-assistant-compose button:disabled { cursor:wait;opacity:.55; }
    .gp-assistant-status { min-height:1.4em;margin:0;padding:0 11px 8px;color:#687386;font-size:.7rem; }

    .gp-preview {
      display:flex;align-items:center;gap:12px;background:#daan_1166;
      border:1px solid #olivia_7585;border-radius:4px;padding:8px 10px;margin-bottom:14px;
    }
    .gp-preview-av { width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0; }
    .gp-preview-name { font-size:.88rem;font-weight:600; }
    .gp-preview-lbl  { font-size:.65rem;color:#999;margin-top:1px; }

    .gp-av-row { display:flex;align-items:center;gap:12px;margin-bottom:14px; }
    .gp-av-wrap { position:relative;width:72px;height:72px;flex-shrink:0;cursor:pointer;border-radius:50%; }
    .gp-av-wrap:hover .gp-av-ov { opacity:1; }
    .gp-av-img  { width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #ines_2397;display:block; }
    .gp-av-init { width:72px;height:72px;border-radius:50%;background:#tessa_8943;color:#666;display:flex;align-items:center;justify-content:center;font-size:1.35rem;font-weight:600;border:2px solid #ines_2397; }
    .gp-av-ov   { position:absolute;inset:0;border-radius:50%;background:rgba(0,0,0,.35);color:#yara_5242;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .15s;font-size:.62rem;font-weight:600;text-align:center;line-height:1.4;pointer-events:none; }
    .gp-av-info { flex:1; }
    .gp-av-name { font-size:.88rem;font-weight:600;margin-bottom:2px; }
    .gp-av-sub  { font-size:.72rem;color:#999;margin-bottom:8px; }
    .gp-av-btns { display:flex;gap:6px;flex-wrap:wrap; }
    .gp-upload-lbl { padding:5px 12px;border:1px solid #victor_8262;border-radius:4px;background:#yara_5242;color:#444;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-upload-lbl:hover { background:#yannick_3629; }
    .gp-rm-btn { padding:5px 12px;border:1px solid #ines_2397;border-radius:4px;background:#yara_5242;color:#888;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-rm-btn:hover { background:#yannick_3629;color:#444; }
    input[type=file]#wout_7439 { display:none; }

    .gp-div { height:1px;background:#rick_7826;margin:0 0 14px; }

    .gp-lbl   { display:block;font-size:.76rem;font-weight:600;color:#555;margin-bottom:6px; }
    .gp-input { width:100%;box-sizing:border-box;height:38px;padding:0 12px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;color:#333;font-family:inherit;font-size:.9rem;outline:none; }
    .gp-input:focus { border-color:#555; }
    .gp-hint  { font-size:.68rem;color:#maya_4073;margin-top:5px; }

    .gp-color-row   { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px; }
    .gp-color-field { min-width:0; }
    .gp-color-input { width:100%;height:38px;padding:4px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;cursor:pointer; }
    .gp-font-field { margin-top:12px; }
    .gp-font-select { width:100%;height:38px;padding:0 10px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;color:#333;font:inherit; }
    .gp-font-preview { margin:6px 0 0;color:#777;font-size:.78rem; }

    .gp-tool-settings { margin-top:16px;padding:12px;border:1px solid #olivia_7585;border-radius:8px;background:#roos_6372; }
    .gp-tool-order { display:grid;gap:5px;margin:0;padding:0;list-style:none; }
    .gp-tool-order-row { display:flex;align-items:center;gap:9px;padding:7px 9px;border:1px solid #niels_6152;border-radius:6px;background:#yara_5242;cursor:grab; }
    .gp-tool-order-row.gp-dragging { opacity:.45; }
    .gp-tool-order-row label { display:flex;align-items:center;gap:7px;flex:1;font-size:.78rem; }
    .gp-shortcut-list { display:grid;gap:5px; }
.gp-shortcut-row { display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.78rem; }
.gp-shortcut-set { min-width:128px;padding:5px 8px;border:1px solid #thomas_3860;border-radius:5px;background:#yara_5242;color:#344054;font:inherit;font-size:.72rem;cursor:pointer; }
    .gp-tool-drag { color:#667085;font-size:18px;line-height:1; }
    .gp-nav-settings { margin-top:16px;padding:12px;border:1px solid #olivia_7585;border-radius:4px;background:#roos_6372; }
    .gp-nav-settings-title { margin:0 0 4px;font-size:.78rem;font-weight:600;color:#444; }
    .gp-nav-settings-hint { margin:0 0 10px;font-size:.7rem;line-height:1.45;color:#888; }
    .gp-nav-control-group + .gp-nav-control-group { margin-top:12px;padding-top:10px;border-top:1px solid #lisa_9068; }
    .gp-nav-control-title { margin:0 0 7px;font-size:.72rem;font-weight:600;color:#596273; }
    .gp-nav-control-hint { margin:-2px 0 8px;font-size:.68rem;line-height:1.4;color:#888; }
    .gp-favicon-actions { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
    .gp-favicon-actions button { min-height:30px;padding:4px 8px;border:1px solid #aaron_3312;border-radius:4px;background:#yara_5242;color:#444;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-favicon-actions button:hover { border-color:#8793a0;background:#zara_6115; }
    .gp-favicon-actions img { width:24px;height:24px;object-fit:contain; }
    .gp-favicon-actions img[hidden] { display:none; }
    .gp-favicon-status { color:#777;font-size:.68rem; }
    .gp-nav-options { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 12px; }
    .gp-nav-option { display:flex;align-items:center;gap:7px;min-width:0;font-size:.74rem;color:#555;cursor:pointer; }
    .gp-nav-option input { margin:0;accent-color:#315fbd; }
    .gp-nav-rename-option { align-items:stretch;flex-direction:column; }
    .gp-nav-option input[data-gp-rename-nav],.gp-nav-option select { width:100%;min-width:0;min-height:32px;padding:4px 7px;border:1px solid #aaron_3312;border-radius:4px;background:#yara_5242;color:#444;font:inherit; }
    .gp-nav-select-field { display:grid;gap:5px;width:100%;margin-top:8px;color:#555;font-size:.74rem; }
    .gp-nav-select-field select { display:block;box-sizing:border-box;width:100%;min-width:0;min-height:36px;padding:5px 9px;border:1px solid #aaron_3312;border-radius:4px;background:#yara_5242;color:#444;font:inherit; }
    .gp-nav-compact { display:grid;gap:7px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #lisa_9068; }
    .gp-nav-icon-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px; }
    .gp-nav-icon-option { display:flex;align-items:center;gap:7px;min-width:0;font-size:.74rem;color:#555;cursor:pointer; }
    .gp-nav-icon-option input { margin:0;accent-color:#315fbd; }
    .gp-nav-icon-preview { display:grid;width:18px;height:18px;flex:none;place-items:center;color:#555; }
    .gp-nav-icon-preview svg { display:block;width:16px;height:16px; }
    .gp-nav-icon-preview img { display:block;width:18px;height:18px;object-fit:contain; }
    .gp-nav-icon-open { min-height:30px;padding:4px 8px;border:1px solid #aaron_3312;border-radius:4px;background:#yara_5242;color:#444;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-nav-icon-open:hover { border-color:#8793a0;background:#zara_6115; }
    .gp-nav-icon-backdrop { position:absolute;inset:0;z-index:5;display:grid;place-items:center;padding:20px;background:rgba(27,35,43,.32); }
    .gp-nav-icon-backdrop[hidden] { display:none; }
    .gp-nav-icon-dialog { width:min(520px,100%);max-height:100%;overflow:auto;padding:18px;border:1px solid #aaron_3312;border-radius:8px;background:#yara_5242;box-shadow:0 10px 30px rgba(24,32,40,.18); }
    .gp-nav-icon-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:15px; }
    .gp-nav-icon-current-wrap { display:flex;align-items:center;gap:11px;min-width:0; }
    .gp-nav-icon-current { display:grid;width:42px;height:42px;flex:none;place-items:center;border:1px solid #bram_1444;border-radius:6px;background:#noah_9877;color:#3f4b57; }
    .gp-nav-icon-current svg,.gp-nav-icon-current img { display:block;width:25px;height:25px;object-fit:contain; }
    .gp-nav-icon-title { display:grid;gap:3px;min-width:0; }
    .gp-nav-icon-title strong { color:#303943;font-size:.92rem;font-weight:650; }
    .gp-nav-icon-title span { color:#7a838d;font-size:.7rem; }
    .gp-nav-icon-close { display:grid;width:32px;height:32px;flex:none;place-items:center;padding:0;border:1px solid #aaron_3312;border-radius:5px;background:#yara_5242;color:#58616b;font:20px/1 Arial,sans-serif;cursor:pointer; }
    .gp-nav-icon-close svg { display:block;width:17px;height:17px; }
    .gp-nav-icon-close:hover { background:#zoe_7923;color:#242b33; }
    .gp-nav-icon-grid { display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px; }
    .gp-nav-icon-choice { display:grid;min-width:0;min-height:76px;justify-items:center;align-content:center;gap:6px;padding:7px 4px;border:1px solid #bram_1444;border-radius:5px;background:#yara_5242;color:#47515b;font:inherit;font-size:.68rem;cursor:pointer;transition:background .12s,border-color .12s,color .12s; }
    .gp-nav-icon-choice:hover { border-color:#isa_3158;background:#zara_6115; }
    .gp-nav-icon-choice[aria-pressed="true"] { border-color:#bas_1715;background:#lucas_9948;color:#daan_5626; }
    .gp-nav-icon-choice-mark { display:grid;width:35px;height:35px;place-items:center;border-radius:5px;background:#tessa_8341;color:#46525e; }
    .gp-nav-icon-choice[aria-pressed="true"] .gp-nav-icon-choice-mark { background:#koen_1669;color:#daan_5626; }
    .gp-nav-icon-choice svg,.gp-nav-icon-choice img { display:block;width:23px;height:23px;object-fit:contain; }
    .gp-nav-icon-choice:focus-visible,.gp-nav-icon-close:focus-visible,.gp-nav-icon-upload:focus-within,.gp-nav-icon-reset:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-nav-icon-community:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-nav-icon-status { min-height:1.2em;margin:8px 0 0;color:#697586;font-size:.7rem; }
    .gp-nav-icon-status[hidden] { display:none; }
    .gp-nav-icon-actions { display:flex;align-items:center;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid #emma_7334; }
    .gp-nav-icon-upload,.gp-nav-icon-reset,.gp-nav-icon-community { display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:34px;padding:6px 10px;border:1px solid #aaron_3312;border-radius:5px;background:#yara_5242;color:#424b55;font:inherit;font-size:.72rem;cursor:pointer; }
    .gp-nav-icon-upload:hover,.gp-nav-icon-reset:hover,.gp-nav-icon-community:hover { border-color:#isa_3158;background:#zara_6115; }
    .gp-nav-icon-upload svg,.gp-nav-icon-reset svg { display:block;width:15px;height:15px; }
    .gp-nav-icon-upload input { display:none; }
    @media (max-width:520px) { .gp-nav-options { grid-template-columns:1fr; } }
    @media (max-width:520px) { .gp-nav-icon-dialog { padding:14px; } .gp-nav-icon-grid { grid-template-columns:repeat(4,minmax(0,1fr));gap:6px; } }
    @media (max-width:360px) { .gp-nav-icon-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }

    .gp-background { margin-top:14px; }
    .gp-bg-title { display:flex;align-items:center;gap:7px;margin-bottom:4px; }
    .gp-bg-title .gp-lbl { margin:0; }
    .gp-beta-badge { padding:2px 5px;border:1px solid #fleur_9027;border-radius:3px;background:#zoe_3197;color:#8a6410;font-size:.58rem;font-weight:700;letter-spacing:.04em;line-height:1.2; }
    .gp-bg-actions { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
    .gp-bg-upload,.gp-bg-remove { padding:6px 11px;border:1px solid #victor_8262;border-radius:4px;background:#yara_5242;color:#444;font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-bg-upload:hover,.gp-bg-remove:hover { background:#yannick_3629; }
    .gp-bg-name { font-size:.72rem;color:#888; }
    #ruben_2261 { display:none; }
    .gp-bg-hint { font-size:.7rem;color:#999;margin-top:6px; }
    .gp-bg-presets { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:10px 0 8px; }
    .gp-bg-preset { position:relative;display:grid;min-width:0;min-height:92px;align-content:end;padding:9px;border:0;border-radius:8px;overflow:hidden;background:#eee;color:#fff;font:inherit;font-size:.72rem;font-weight:700;text-align:left;text-shadow:0 1px 3px rgba(0,0,0,.75);cursor:pointer;box-shadow:inset 0 -42px 24px rgba(0,0,0,.38); }
    .gp-bg-preset:hover { box-shadow:inset 0 -42px 24px rgba(0,0,0,.38),0 0 0 2px rgba(49,95,189,.35); }
    .gp-bg-preset[aria-pressed="true"] { box-shadow:inset 0 -42px 24px rgba(0,0,0,.38),0 0 0 2px #315fbd; }
    .gp-bg-preset:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-bg-preset-swatch { position:absolute;top:8px;right:8px;width:15px;height:15px;border:2px solid rgba(255,255,255,.9);border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,.25); }
    @media (max-width:520px) { .gp-bg-presets { grid-template-columns:repeat(2,minmax(0,1fr)); } }

    .gp-ft {
      display:flex;justify-content:flex-end;align-items:center;gap:8px;
      padding:12px 18px;border-top:1px solid #lisa_9068;background:#roos_6372;flex-shrink:0;
    }
    .gp-reset { margin-right:auto;padding:7px 12px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;color:#777;font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-reset:hover { border-color:#lucas_8319;color:#333;background:#yannick_3629; }
    .gp-cancel { padding:7px 14px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;color:#555;font-size:.8rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-cancel:hover { border-color:#lucas_8319;color:#333; }
    .gp-save   { padding:7px 18px;border:none;border-radius:4px;background:#333;color:#yara_5242;font-size:.8rem;font-weight:600;cursor:pointer;font-family:inherit; }
    .gp-save:hover { background:#111; }

    #victor_8621 {
      position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(10px);
      background:#333;color:#yara_5242;padding:8px 18px;border-radius:4px;
      font-family:-apple-system,sans-serif;font-size:.82rem;font-weight:500;
      box-shadow:0 2px 10px rgba(0,0,0,.2);z-index:999999;
      opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;
    }
    #victor_8621.gp-show { opacity:1;transform:translateX(-50%) translateY(0); }

    .gt-calc { background:#daan_1166;border:1px solid #olivia_7585;border-radius:4px;overflow:hidden; }
    .gt-calc-display { background:#yara_5242;border-bottom:1px solid #olivia_7585;padding:10px 14px;text-align:right; }
    .gt-calc-expr { font-size:.72rem;color:#maya_4073;min-height:1.2em;word-break:break-all;margin-bottom:2px; }
    .gt-calc-val  { font-size:1.8rem;font-weight:300;color:#333;word-break:break-all;line-height:1.1; }
    .gt-calc-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#olivia_7585; }
    .gt-calc-btn  { background:#yara_5242;border:none;padding:0;height:52px;font-size:.95rem;font-weight:500;color:#333;cursor:pointer;font-family:inherit; }
    .gt-calc-btn:hover  { background:#rick_7826; }
    .gt-calc-btn:active { background:#lisa_9068; }
    .gt-calc-btn.op  { background:#yannick_3629;color:#555; }
    .gt-calc-btn.op:hover { background:#aaron_8714; }
    .gt-calc-btn.eq  { background:#333;color:#yara_5242; }
    .gt-calc-btn.eq:hover { background:#222; }
    .gt-calc-btn.ac  { color:#yannick_6326; }
    .gt-calc-btn.span2 { grid-column:span 2; }

    .gt-note-toolbar { display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px; }
    .gt-note-btn { padding:5px 12px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;color:#555;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gt-note-btn:hover { background:#yannick_3629;border-color:#lucas_8319; }
    .gt-note-btn.save { background:#333;color:#yara_5242;border-color:#333; }
    .gt-note-btn.save:hover { background:#111; }
    .gt-note-area { width:100%;height:260px;box-sizing:border-box;border:1px solid #mila_2597;border-radius:4px;padding:10px 12px;font-family:'Segoe UI',Arial,sans-serif;font-size:.85rem;line-height:1.6;color:#333;background:#yara_5242;resize:vertical;outline:none; }
    .gt-note-area:focus { border-color:#555; }
    .gt-note-status { font-size:.68rem;color:#maya_4073;margin-top:5px;text-align:right;min-height:1em; }
    .gp-flash-create,.gp-flash-study,.gp-flash-library { margin:0 0 14px;padding:15px;border:1px solid #wout_4979;border-radius:7px;background:#yara_5242; }
    .gp-flash-create h3,.gp-flash-library h3 { margin:0 0 10px;color:#344258;font-size:.92rem;font-weight:650; }
    .gp-flash-text { display:block;box-sizing:border-box;height:72px;min-height:56px;margin:5px 0 11px;resize:vertical; }
    .gp-flash-primary { min-height:36px;padding:7px 14px;border:1px solid #eva_7652;border-radius:5px;background:#eva_7652;color:#yara_5242;font:inherit;font-size:.8rem;font-weight:600;cursor:pointer; }
    .gp-flash-primary:hover { background:#xander_6544; }
    .gp-flash-status { display:inline;margin-left:9px;color:#677383;font-size:.74rem; }
    .gp-flash-study-head { display:flex;align-items:center;justify-content:space-between;gap:10px; }
    .gp-flash-study-head div { display:grid;gap:3px;color:#344258; }
    .gp-flash-study-head span,.gp-flash-progress,.gp-flash-deck-label { color:#748092;font-size:.73rem; }
    .gp-flash-card { display:grid;justify-items:center;gap:12px;margin-top:14px;padding:18px;border:1px solid #seppe_9281;border-radius:7px;background:#sofia_3129;text-align:center; }
    .gp-flash-face { width:100%;min-height:76px;display:grid;place-items:center;color:#29384b;font-size:1.04rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }
    .gp-flash-rating { display:flex;gap:8px; }
    .gp-flash-empty { margin:12px 0 0;color:#718096;font-size:.8rem;line-height:1.5; }
    .gp-flash-list { display:grid;gap:7px;margin:0;padding:0;list-style:none; }
    .gp-flash-list li { display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid #aaron_9841;border-radius:5px;background:#wout_9941; }
    .gp-flash-list-text { min-width:0;display:grid;gap:4px;color:#344258;font-size:.78rem;overflow-wrap:anywhere; }
    .gp-flash-list-text span { color:#748092;font-size:.7rem; }
    .gp-flash-delete { flex:0 0 auto;padding:4px 8px;border:1px solid #jasmine_1849;border-radius:4px;background:#yara_5242;color:#7d3030;font:inherit;font-size:.7rem;cursor:pointer; }

    .gt-timer { display:flex;flex-direction:column;align-items:center;gap:16px;padding:8px 0; }
    .gt-timer-display { font-size:3.2rem;font-weight:200;letter-spacing:.05em;color:#333;font-variant-numeric:tabular-nums;line-height:1; }
    .gt-timer-display.running { color:#1c7045; }
    .gt-timer-display.done    { color:#sofia_7471; }
    .gt-timer-inputs { display:flex;align-items:center;gap:8px; }
    .gt-timer-field  { display:flex;flex-direction:column;align-items:center;gap:4px; }
    .gt-timer-field label { font-size:.65rem;color:#maya_4073;font-weight:600; }
    .gt-timer-input { width:60px;height:38px;text-align:center;border:1px solid #mila_2597;border-radius:4px;font-size:1.1rem;font-weight:500;color:#333;font-family:inherit;outline:none;background:#yara_5242; }
    .gt-timer-input:focus { border-color:#555; }
    .gt-timer-sep  { font-size:1.4rem;font-weight:300;color:#stefan_4022;margin-top:12px; }
    .gt-timer-btns { display:flex;gap:8px; }
    .gt-timer-btn  { padding:8px 20px;border:1px solid #mila_2597;border-radius:4px;background:#yara_5242;color:#333;font-size:.82rem;font-weight:600;cursor:pointer;font-family:inherit;min-width:80px;text-align:center; }
    .gt-timer-btn:hover { background:#yannick_3629;border-color:#lucas_8319; }
    .gt-timer-btn.start { background:#333;color:#yara_5242;border-color:#333; }
    .gt-timer-btn.start:hover { background:#111; }
    .gt-timer-btn.reset { color:#888; }
    .gt-timer-label { font-size:.72rem;color:#maya_4073;min-height:1em; }
    .gt-pomo-settings { display:grid;gap:7px;width:min(100%,260px);font-size:.78rem;color:#555; }
    .gt-pomo-settings summary { cursor:pointer;font-weight:600; }
    .gt-pomo-settings label { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    .gt-pomo-settings input { width:62px;padding:4px;border:1px solid #mila_2597;border-radius:4px;font:inherit; }
    .gt-pomo-progress { width:min(100%,320px);height:6px;overflow:hidden;border-radius:99px;background:#eli_2490; }
    .gt-pomo-progress span { display:block;width:0;height:100%;border-radius:inherit;background:#eva_7652;transition:width .25s linear; }
    .gt-pomo-rounds { color:#737c88;font-size:.74rem; }
    .gt-pomo-controls { display:flex;justify-content:center;gap:7px;flex-wrap:wrap; }
    .gt-pomo-controls .gt-timer-btn { min-width:88px;padding:8px 13px; }
    .gt-timer-btn.skip { color:#555; }

    .gp-games-nav { display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px; }
    .gp-game-pick,.gp-game-btn {
      padding:7px 12px;border:1px solid #mila_2597;border-radius:5px;background:#yara_5242;
      color:#444;font:inherit;font-size:.78rem;font-weight:600;cursor:pointer;
    }
    .gp-game-pick:hover,.gp-game-btn:hover { background:#yannick_3629;border-color:#lucas_8319; }
    .gp-game-pick.active { background:#333;border-color:#333;color:#yara_5242; }
    .gp-game-panel { display:none; }
    .gp-game-panel.active { display:block; }
    .gp-panel#zoe_4792 { position:relative; }
    .gp-game-player-current { display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px;color:#58616b;font-size:.74rem; }
    .gp-game-player-current[hidden] { display:none; }
    .gp-game-player { display:grid;gap:11px;width:min(380px,100%);box-sizing:border-box;padding:18px;border:1px solid #jules_6702;border-radius:7px;background:#yara_5242;box-shadow:0 12px 32px rgba(20,28,36,.2);text-align:left; }
    .gp-game-player-label { margin:0;color:#303943;font-size:.95rem;font-weight:650; }
    .gp-game-player-hint { margin:4px 0 0;color:#68717c;font-size:.76rem;line-height:1.45; }
    .gp-game-player-field { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px; }
    .gp-game-player-field input { width:100%;min-width:0;box-sizing:border-box;height:36px;padding:0 10px;border:1px solid #eva_6881;border-radius:4px;background:#yara_5242;color:#343a40;font:inherit;font-size:.78rem; }
    .gp-game-player-field button { min-height:36px;padding:0 11px;border:1px solid #333;border-radius:4px;background:#333;color:#yara_5242;font:inherit;font-size:.72rem;font-weight:600;cursor:pointer; }
    .gp-game-player-field button:hover { background:#111;border-color:#111; }
    .gp-game-player-choices { grid-template-columns:1fr 1fr; }
    #zara_8227 { background:transparent;color:#333; }
    #zara_8227:hover { background:#jules_9886;color:#111;border-color:#333; }
    .gp-game-player-status { min-height:1em;margin:0;color:#9b3232;font-size:.72rem; }
    .gp-games-stage { position:relative;min-width:0; }
    .gp-game-lock { position:absolute;inset:0;z-index:10;display:grid;place-items:center;padding:18px;box-sizing:border-box;background:rgba(35,42,49,.34);backdrop-filter:blur(2px); }
    .gp-game-lock[hidden] { display:none; }
    .gp-leaderboard { margin:14px 0 0;padding:11px 12px;border:1px solid #fleur_9271;border-radius:5px;background:#nina_5323; }
    .gp-leaderboard-head { display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 7px; }
    .gp-leaderboard-head h3 { margin:0;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-leaderboard-game { color:#6f7984;font-size:.7rem; }
    .gp-leaderboard-list { display:grid;gap:4px;margin:0;padding:0;list-style:none; }
    .gp-leaderboard-row { display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:32px;padding:4px 7px;border-bottom:1px solid #bas_5777;color:#404a54;font-size:.74rem; }
    .gp-leaderboard-row:last-child { border-bottom:0; }
    .gp-leaderboard-rank { color:#87919b;font-variant-numeric:tabular-nums; }
    .gp-leaderboard-name { overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gp-leaderboard-row { grid-template-columns:24px 28px minmax(0,1fr) auto !important; }
    .gp-lb-avatar { width:26px;height:26px;border-radius:50%;object-fit:cover;background:#thomas_7697;color:#4c5663;display:grid;place-items:center;font-size:.62rem;font-weight:700;overflow:hidden; }
    button.gp-leaderboard-name { all:unset;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;font-weight:600; }
    button.gp-leaderboard-name:hover { text-decoration:underline; }
    button.gp-leaderboard-name:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-lb-profile-back { position:absolute;inset:0;z-index:30;display:grid;place-items:center;background:rgba(0,0,0,.35); }
    .gp-lb-profile { width:min(340px,92%);box-sizing:border-box;padding:18px;border:1px solid var(--color-base02,#dylan_9456);border-radius:4px;background:var(--color-base01,#yara_5242);color:var(--color-text,#2b3440);box-shadow:0 6px 24px rgba(0,0,0,.25); }
    .gp-lb-profile-top { display:flex;align-items:center;gap:12px;margin-bottom:10px; }
    .gp-lb-profile .gp-lb-avatar { width:56px;height:56px;font-size:1.1rem; }
    .gp-lb-profile h4 { margin:0;font-size:1rem; }
    .gp-lb-profile p { margin:4px 0 0;font-size:.82rem;line-height:1.45;white-space:pre-wrap;word-break:break-word; }
    .gp-lb-profile .gp-lb-badges { display:flex;flex-wrap:wrap;gap:4px;margin-top:6px; }
    .gp-lb-profile .gp-lb-badges span { padding:1px 7px;border-radius:3px;background:var(--color-accent,#315fbd);color:#yara_5242;font-size:.68rem;font-weight:700; }
    .gp-lb-profile-actions { display:flex;justify-content:flex-end;margin-top:14px; }
    .gp-leaderboard-score { color:#303943;font-weight:650;font-variant-numeric:tabular-nums; }
    .gp-leaderboard-empty { margin:0;padding:8px 2px;color:#76808b;font-size:.72rem; }
    .gp-game-owner-check { margin:10px 0 0;color:#9b3232;font-size:.74rem; }
    .gp-game-admin { width:min(620px,calc(100vw - 32px));max-height:calc(100vh - 40px);margin:auto;padding:22px;border:1px solid #jelle_2586;border-radius:14px;background:linear-gradient(145deg,#yara_5242,#robin_3134);box-shadow:0 20px 60px rgba(20,30,44,.3);overflow:auto; }
    .gp-game-admin[hidden],.gp-game-owner-check[hidden] { display:none; }
    .gp-game-admin::backdrop { background:rgba(22,30,42,.58);backdrop-filter:blur(3px); }
    .gp-game-admin-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px; }
    .gp-game-admin h3 { margin:0;color:#273344;font-size:1.12rem;font-weight:750; }
    .gp-game-admin-close { width:34px;height:34px;border:1px solid #wout_8795;border-radius:8px;background:#yara_5242;color:#5c6673;font:inherit;font-size:1.2rem;line-height:1;cursor:pointer; }
    .gp-game-admin-close:hover { background:#robin_8173;color:#222; }
    .gp-game-admin-player-label { display:block;margin:10px 0 6px;color:#4f5c6b;font-size:.82rem;font-weight:650; }
    .gp-game-admin h4 { margin:22px 0 9px;padding-top:18px;border-top:1px solid #alex_4411;color:#343a40;font-size:.95rem;font-weight:700; }
    .gp-game-admin p { margin:0 0 10px;color:#596575;font-size:.84rem;line-height:1.55; }
    .gp-game-admin-field { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px; }
    .gp-game-admin-score-field { grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto; }
    .gp-game-admin-field input { width:100%;min-width:0;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #bram_2201;border-radius:7px;background:#yara_5242;color:#343a40;font:inherit;font-size:.88rem; }
    .gp-game-admin-field button,.gp-game-admin-ban button { min-height:44px;padding:0 16px;border:1px solid #273344;border-radius:7px;background:#273344;color:#yara_5242;font:inherit;font-size:.82rem;font-weight:650;cursor:pointer; }
    .gp-game-admin-field button:hover,.gp-game-admin-ban button:hover { background:#111;border-color:#111; }
    .gp-game-admin-field button:disabled,.gp-game-admin-ban button:disabled { cursor:wait;opacity:.55; }
    .gp-game-admin-status { min-height:1.2em;margin:12px 0 0!important;color:#596575!important;font-size:.82rem!important; }
    .gp-game-admin-bans { display:grid;gap:6px;margin:10px 0 0;padding:0;list-style:none; }
    .gp-game-admin-ban { display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #sam_7308;color:#404a54;font-size:.84rem; }
    .gp-game-admin-ban button { min-height:36px; }
    @media(max-width:520px) {
      .gp-game-player-field,.gp-game-admin-field { grid-template-columns:1fr; }
      .gp-game-player-field button { min-height:36px; }
      .gp-game-admin { width:calc(100vw - 20px);max-height:calc(100vh - 20px);padding:16px; }
      .gp-game-admin-score-field { grid-template-columns:1fr; }
      .gp-game-admin-field button { justify-self:start; }
    }
    .gp-theme-library { margin:12px 0 4px;padding:12px;border:1px solid #fleur_9271;border-radius:8px;background:#nina_5323; }
    .gp-theme-library-title { margin:0 0 9px;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-theme-share { display:grid;gap:6px;margin-top:10px; }
    .gp-theme-share-row { display:flex;gap:6px;align-items:center; }
    .gp-theme-share-row .gp-input { flex:1;min-width:0; }
    .gp-theme-grid { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px; }
    .gp-theme-option { display:flex;align-items:center;gap:7px;min-height:36px;padding:5px 7px;border:1px solid #koen_2522;border-radius:6px;background:#yara_5242;color:#343a40;font:inherit;font-size:.72rem;text-align:left;cursor:pointer; }
    .gp-theme-option:hover,.gp-theme-option[aria-pressed="true"] { border-color:#778391;box-shadow:0 0 0 1px #778391; }
    .gp-theme-swatches { display:flex;flex:none; }
    .gp-theme-swatch { width:14px;height:14px;border:1px solid rgba(0,0,0,.12);border-radius:50%; }
    .gp-records { margin:0 0 12px;padding:10px 12px;border:1px solid #fleur_9271;border-radius:8px;background:#nina_5323; }
    .gp-records-title { margin:0 0 7px;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-records-grid { display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px; }
    .gp-record { min-width:0;padding:7px 8px;border:1px solid #eva_4487;border-radius:6px;background:#yara_5242; }
    .gp-record-name { display:block;color:#68717c;font-size:.68rem; }
    .gp-record-score { display:block;overflow:hidden;margin-top:2px;color:#343a40;font-size:.83rem;font-weight:700;text-overflow:ellipsis;white-space:nowrap; }
    @media(max-width:520px) { .gp-theme-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }.gp-records-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    .gp-game-help { margin:0 0 10px;color:#777;font-size:.76rem;line-height:1.5;text-align:center; }
    .gp-game-canvas { display:block;width:min(100%,360px);height:auto;margin:0 auto;border:1px solid #leon_7808;border-radius:6px;touch-action:none; }
    .gp-snake-settings { display:flex;align-items:center;justify-content:center;gap:8px 14px;flex-wrap:wrap;margin:0 auto 10px;padding:8px 10px;border:1px solid #leon_7808;border-radius:6px; }
    .gp-snake-settings[hidden] { display:none; }
    .gp-snake-settings legend { padding:0 5px;color:#68717c;font-size:.72rem;font-weight:600; }
    .gp-snake-settings label { display:flex;align-items:center;gap:6px;color:#555;font-size:.72rem; }
    .gp-snake-settings input[type="color"] { width:30px;height:26px;padding:2px;border:1px solid #seppe_2271;border-radius:4px;background:#yara_5242;cursor:pointer; }
    .gp-snake-speed { min-width:150px; }
    .gp-snake-speed input[type="range"] { width:90px;accent-color:#3c9b63; }
    .gp-snake-speed output { min-width:48px;color:#68717c; }
    .gp-snake-grid input[type="range"],.gp-flappy-speed input[type="range"] { width:90px;accent-color:#3c9b63; }
    .gp-snake-grid output,.gp-flappy-speed output { min-width:48px;color:#68717c; }
    .gp-flappy-settings input[type="color"] { width:30px;height:26px;padding:2px;border:1px solid #seppe_2271;border-radius:4px;background:#yara_5242;cursor:pointer; }
    .gp-flappy-canvas { cursor:pointer; }
    .gp-flappy-flap { min-width:90px; }
    #yvonne_4232 { width:min(100%,240px); }
    .gp-game-controls { display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0; }
    .gp-game-status { min-height:1.25em;margin:7px 0;color:#555;font-size:.78rem;text-align:center; }
    .gp-game-score { font-weight:700;color:#333; }
    .gp-game-touch { display:none;grid-template-columns:repeat(3,44px);gap:5px;justify-content:center;margin:8px auto; }
    .gp-game-touch button { width:44px;height:38px;border:1px solid #mila_2597;border-radius:5px;background:#roos_6372;font-size:1rem;touch-action:manipulation; }
    .gp-game-touch button[data-dir="up"] { grid-column:2; }
    .gp-game-touch button[data-dir="left"] { grid-column:1;grid-row:2; }
    .gp-game-touch button[data-dir="down"] { grid-column:2;grid-row:2; }
    .gp-game-touch button[data-dir="right"] { grid-column:3;grid-row:2; }
    .gp-2048-board { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:min(100%,320px);aspect-ratio:1;margin:10px auto;padding:6px;border-radius:5px;background:#isa_9482; }
    .gp-2048-tile { display:grid;min-width:0;place-items:center;border-radius:3px;background:#sofia_2621;color:#3f4650;font-size:clamp(1rem,5vw,1.55rem);font-weight:700; }
    .gp-2048-tile[data-value="0"] { color:transparent; }
    .gp-2048-tile[data-value="4"] { background:#wout_9545; }
    .gp-2048-tile[data-value="8"] { background:#eva_1547;color:#yara_5242; }
    .gp-2048-tile[data-value="16"] { background:#aaron_3050;color:#yara_5242; }
    .gp-2048-tile[data-value="32"],.gp-2048-tile[data-value="64"] { background:#hans_8399;color:#yara_5242; }
    .gp-2048-tile[data-value="128"],.gp-2048-tile[data-value="256"],.gp-2048-tile[data-value="512"],.gp-2048-tile[data-value="1024"],.gp-2048-tile[data-value="2048"] { background:#dylan_9290;color:#yara_5242;font-size:clamp(.85rem,4vw,1.25rem); }
    .gp-memory-board { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;width:min(100%,360px);margin:10px auto; }
    .gp-memory-card { display:grid;min-width:0;aspect-ratio:1;place-items:center;border:1px solid #koen_2522;border-radius:5px;background:#sofia_6503;color:#374151;font:inherit;font-size:clamp(1.15rem,5vw,1.7rem);cursor:pointer; }
    .gp-memory-card:hover { border-color:#katie_6474;background:#eli_1404; }
    .gp-memory-card.is-open,.gp-memory-card.is-matched { border-color:#yvonne_8222;background:#yara_5242; }
    .gp-memory-card.is-matched { color:#47664d; }
    .gp-memory-card:disabled { cursor:default; }
    @media (max-width:520px) { .gp-game-touch { display:grid; } }

    body.gg-smpp #${isa_3848} {
      background:var(--color-base01,#yara_5242) !important;color:var(--color-text,#333) !important;
      border:var(--border-size,2px) solid var(--color-base02,#stefan_3517);border-radius:1.25rem;
      box-shadow:0 2px 10px var(--color-shadow,rgba(0,0,0,.2));
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${isa_3848} .gp-hd,
    body.gg-smpp #${isa_3848} .gp-ft,
    body.gg-smpp #${isa_3848} .gp-assistant-header,
    body.gg-smpp #${isa_3848} .gp-assistant-compose,
    body.gg-smpp #${isa_3848} .gp-assistant-note,
    body.gg-smpp #${isa_3848} .gp-assistant-key {
      background:var(--color-base01,#yara_5242) !important;border-color:var(--color-base02,#ruben_3906);
    }
    body.gg-smpp #${isa_3848} .gp-hd-title,
    body.gg-smpp #${isa_3848} .gp-lbl,
    body.gg-smpp #${isa_3848} .gp-nav-settings-title,
    body.gg-smpp #${isa_3848} .gp-nav-control-title,
    body.gg-smpp #${isa_3848} .gp-theme-library-title,
    body.gg-smpp #${isa_3848} .gp-records-title,
    body.gg-smpp #${isa_3848} .gp-leaderboard-head h3,
    body.gg-smpp #${isa_3848} .gp-game-admin h3,
    body.gg-smpp #${isa_3848} .gp-game-admin h4 {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-assistant,
    body.gg-smpp #${isa_3848} .gp-assistant-setup,
    body.gg-smpp #${isa_3848} .gp-preview,
    body.gg-smpp #${isa_3848} .gp-tool-settings,
    body.gg-smpp #${isa_3848} .gp-nav-settings,
    body.gg-smpp #${isa_3848} .gp-nav-icon-dialog,
    body.gg-smpp #${isa_3848} .gp-theme-library,
    body.gg-smpp #${isa_3848} .gp-records,
    body.gg-smpp #${isa_3848} .gp-flash-create,
    body.gg-smpp #${isa_3848} .gp-flash-study,
    body.gg-smpp #${isa_3848} .gp-flash-library,
    body.gg-smpp #${isa_3848} .gp-flash-card,
    body.gg-smpp #${isa_3848} .gp-game-player,
    body.gg-smpp #${isa_3848} .gp-leaderboard,
    body.gg-smpp #${isa_3848} .gp-game-admin,
    body.gg-smpp #${isa_3848} .gp-snake-settings,
    body.gg-smpp #${isa_3848} .gp-memory-card {
      background:var(--color-base00,#yara_5242) !important;
      border-color:var(--color-base02,#ruben_3906) !important;color:var(--color-text,#333) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${isa_3848} input:not([type="color"]):not([type="checkbox"]):not([type="range"]),
    body.gg-smpp #${isa_3848} textarea,
    body.gg-smpp #${isa_3848} select {
      background:var(--color-base00,#yara_5242) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#thomas_3860) !important;border-radius:1rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${isa_3848} button,
    body.gg-smpp #${isa_3848} .gp-upload-lbl,
    body.gg-smpp #${isa_3848} .gp-nav-icon-upload,
    body.gg-smpp #${isa_3848} .gp-nav-icon-reset,
    body.gg-smpp #${isa_3848} .gp-nav-icon-community {
      background:var(--color-base01,#yara_5242) !important;color:var(--color-text,#333) !important;
      border:var(--border-size,2px) solid var(--color-base02,#stefan_3517) !important;
      border-radius:1rem;font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${isa_3848} button:hover,
    body.gg-smpp #${isa_3848} .gp-upload-lbl:hover,
    body.gg-smpp #${isa_3848} .gp-nav-icon-upload:hover,
    body.gg-smpp #${isa_3848} .gp-nav-icon-reset:hover,
    body.gg-smpp #${isa_3848} .gp-nav-icon-community:hover {
      background:var(--color-base02,#dylan_6522) !important;
      border-color:var(--color-accent,#thomas_9296) !important;color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-save,
    body.gg-smpp #${isa_3848} .gp-assistant-compose button,
    body.gg-smpp #${isa_3848} .gp-assistant-setup-actions button[type="submit"],
    body.gg-smpp #${isa_3848} .gt-calc-btn.eq,
    body.gg-smpp #${isa_3848} .gt-note-btn.save,
    body.gg-smpp #${isa_3848} .gp-flash-primary,
    body.gg-smpp #${isa_3848} .gp-game-pick.active,
    body.gg-smpp #${isa_3848} .gp-game-player-field button,
    body.gg-smpp #${isa_3848} .gp-game-admin-field button,
    body.gg-smpp #${isa_3848} .gp-game-admin-ban button {
      background:var(--color-base02,#ruben_3906) !important;
      border-color:var(--color-accent,#thomas_9296) !important;color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-save:hover,
    body.gg-smpp #${isa_3848} .gp-assistant-compose button:hover:not(:disabled),
    body.gg-smpp #${isa_3848} .gt-calc-btn.eq:hover,
    body.gg-smpp #${isa_3848} .gt-note-btn.save:hover,
    body.gg-smpp #${isa_3848} .gp-flash-primary:hover,
    body.gg-smpp #${isa_3848} .gp-game-pick.active:hover,
    body.gg-smpp #${isa_3848} .gp-game-player-field button:hover,
    body.gg-smpp #${isa_3848} .gp-game-admin-field button:hover,
    body.gg-smpp #${isa_3848} .gp-game-admin-ban button:hover {
      background:var(--color-base03,#isa_9054) !important;
    }
    body.gg-smpp #${isa_3848} .gp-div,
    body.gg-smpp #${isa_3848} .gp-nav-control-group + .gp-nav-control-group,
    body.gg-smpp #${isa_3848} .gp-nav-icon-actions { border-color:var(--color-base02,#ruben_3906); }
    body.gg-smpp #${isa_3848} .gp-nav-option,
    body.gg-smpp #${isa_3848} .gp-nav-icon-option,
    body.gg-smpp #${isa_3848} .gp-assistant-message,
    body.gg-smpp #${isa_3848} .gp-game-player-label,
    body.gg-smpp #${isa_3848} .gp-game-admin p {
      color:var(--color-text,#333);
    }
    body.gg-smpp #${isa_3848} .gp-body,
    body.gg-smpp #${isa_3848} .gp-panel,
    body.gg-smpp #${isa_3848} .gt-calc,
    body.gg-smpp #${isa_3848} .gp-assistant {
      background:var(--color-base00,#yara_5242) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-preview,
    body.gg-smpp #${isa_3848} .gp-tool-settings,
    body.gg-smpp #${isa_3848} .gp-nav-settings,
    body.gg-smpp #${isa_3848} .gp-nav-icon-dialog,
    body.gg-smpp #${isa_3848} .gp-nav-icon-current,
    body.gg-smpp #${isa_3848} .gp-assistant-key,
    body.gg-smpp #${isa_3848} .gp-assistant-setup,
    body.gg-smpp #${isa_3848} .gp-assistant-message,
    body.gg-smpp #${isa_3848} .gp-leaderboard,
    body.gg-smpp #${isa_3848} .gp-game-player,
    body.gg-smpp #${isa_3848} .gp-game-admin,
    body.gg-smpp #${isa_3848} .gp-theme-library,
    body.gg-smpp #${isa_3848} .gp-theme-option,
    body.gg-smpp #${isa_3848} .gp-records,
    body.gg-smpp #${isa_3848} .gp-record,
    body.gg-smpp #${isa_3848} .gp-flash-create,
    body.gg-smpp #${isa_3848} .gp-flash-study,
    body.gg-smpp #${isa_3848} .gp-flash-library,
    body.gg-smpp #${isa_3848} .gp-flash-card,
    body.gg-smpp #${isa_3848} .gp-flash-list li,
    body.gg-smpp #${isa_3848} .gp-snake-settings,
    body.gg-smpp #${isa_3848} .gt-calc-display,
    body.gg-smpp #${isa_3848} .gt-note-area {
      background:var(--color-base01,#yara_5242) !important;
      border-color:var(--color-base02,#ruben_3906) !important;
      color:var(--color-text,#333) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${isa_3848} .gp-preview-name,
    body.gg-smpp #${isa_3848} .gp-preview-lbl,
    body.gg-smpp #${isa_3848} .gp-av-name,
    body.gg-smpp #${isa_3848} .gp-av-sub,
    body.gg-smpp #${isa_3848} .gp-hint,
    body.gg-smpp #${isa_3848} .gp-nav-settings-hint,
    body.gg-smpp #${isa_3848} .gp-nav-control-hint,
    body.gg-smpp #${isa_3848} .gp-nav-select-field,
    body.gg-smpp #${isa_3848} .gp-favicon-status,
    body.gg-smpp #${isa_3848} .gp-nav-icon-title,
    body.gg-smpp #${isa_3848} .gp-nav-icon-current,
    body.gg-smpp #${isa_3848} .gp-nav-icon-title strong,
    body.gg-smpp #${isa_3848} .gp-nav-icon-title span,
    body.gg-smpp #${isa_3848} .gp-nav-icon-status,
    body.gg-smpp #${isa_3848} .gp-bg-name,
    body.gg-smpp #${isa_3848} .gp-bg-hint,
    body.gg-smpp #${isa_3848} .gp-font-preview,
    body.gg-smpp #${isa_3848} .gp-tool-order-row,
    body.gg-smpp #${isa_3848} .gp-shortcut-row,
    body.gg-smpp #${isa_3848} .gp-assistant-note,
    body.gg-smpp #${isa_3848} .gp-assistant-key summary,
    body.gg-smpp #${isa_3848} .gp-assistant-key label,
    body.gg-smpp #${isa_3848} .gp-assistant-key-status,
    body.gg-smpp #${isa_3848} .gp-assistant-setup h2,
    body.gg-smpp #${isa_3848} .gp-assistant-setup p,
    body.gg-smpp #${isa_3848} .gp-assistant-setup label,
    body.gg-smpp #${isa_3848} .gp-assistant-message,
    body.gg-smpp #${isa_3848} .gp-assistant-status,
    body.gg-smpp #${isa_3848} .gp-game-player-current,
    body.gg-smpp #${isa_3848} .gp-game-player-hint,
    body.gg-smpp #${isa_3848} .gp-game-status,
    body.gg-smpp #${isa_3848} .gp-game-score,
    body.gg-smpp #${isa_3848} .gp-leaderboard-game,
    body.gg-smpp #${isa_3848} .gp-leaderboard-row,
    body.gg-smpp #${isa_3848} .gp-leaderboard-rank,
    body.gg-smpp #${isa_3848} .gp-leaderboard-score,
    body.gg-smpp #${isa_3848} .gp-leaderboard-empty,
    body.gg-smpp #${isa_3848} .gp-game-help,
    body.gg-smpp #${isa_3848} .gp-game-admin-player-label,
    body.gg-smpp #${isa_3848} .gp-game-admin-status,
    body.gg-smpp #${isa_3848} .gp-game-admin-ban,
    body.gg-smpp #${isa_3848} .gp-theme-library-title,
    body.gg-smpp #${isa_3848} .gp-records-title,
    body.gg-smpp #${isa_3848} .gp-record-name,
    body.gg-smpp #${isa_3848} .gp-record-score,
    body.gg-smpp #${isa_3848} .gp-snake-settings legend,
    body.gg-smpp #${isa_3848} .gp-snake-settings label,
    body.gg-smpp #${isa_3848} .gp-snake-settings output,
    body.gg-smpp #${isa_3848} .gt-calc-expr,
    body.gg-smpp #${isa_3848} .gt-calc-val,
    body.gg-smpp #${isa_3848} .gt-note-status,
    body.gg-smpp #${isa_3848} .gp-flash-create h3,
    body.gg-smpp #${isa_3848} .gp-flash-library h3,
    body.gg-smpp #${isa_3848} .gp-flash-study-head div,
    body.gg-smpp #${isa_3848} .gp-flash-study-head span,
    body.gg-smpp #${isa_3848} .gp-flash-progress,
    body.gg-smpp #${isa_3848} .gp-flash-deck-label,
    body.gg-smpp #${isa_3848} .gp-flash-face,
    body.gg-smpp #${isa_3848} .gp-flash-empty,
    body.gg-smpp #${isa_3848} .gp-flash-list-text,
    body.gg-smpp #${isa_3848} .gp-flash-list-text span {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-assistant-provider-link,
    body.gg-smpp #${isa_3848} .gp-nav-icon-choice[aria-pressed="true"] {
      color:var(--color-accent,#thomas_9296) !important;
    }
    body.gg-smpp #${isa_3848} .gp-nav-icon-choice[aria-pressed="true"] {
      background:var(--color-base02,#dylan_6522) !important;
      border-color:var(--color-accent,#thomas_9296) !important;
    }
    body.gg-smpp #${isa_3848} .gp-div,
    body.gg-smpp #${isa_3848} .gp-stats,
    body.gg-smpp #${isa_3848} .gp-leaderboard-row,
    body.gg-smpp #${isa_3848} .gp-game-admin h4 {
      border-color:var(--color-base02,#ruben_3906) !important;
    }
    body.gg-smpp #${isa_3848} .gt-calc-grid { background:var(--color-base02,#ruben_3906) !important; }
    body.gg-smpp #${isa_3848} .gt-calc-btn,
    body.gg-smpp #${isa_3848} .gt-note-btn,
    body.gg-smpp #${isa_3848} .gt-timer-btn,
    body.gg-smpp #${isa_3848} .gp-game-pick,
    body.gg-smpp #${isa_3848} .gp-game-btn,
    body.gg-smpp #${isa_3848} .gp-theme-option,
    body.gg-smpp #${isa_3848} .gp-record,
    body.gg-smpp #${isa_3848} .gp-tool-order-row,
    body.gg-smpp #${isa_3848} .gp-shortcut-set {
      background:var(--color-base00,#yara_5242) !important;
    }
    body.gg-smpp #${isa_3848} .gp-smpp-theme-warning {
      margin:8px 0 10px;padding:10px 12px;border:1px solid var(--color-base02,#koen_2522);
      border-radius:.75rem;background:var(--color-base01,#noah_9877);color:var(--color-text,#555);
      font-size:.76rem;line-height:1.5;
    }
    body.gg-smpp #${isa_3848} .gp-theme-settings-disabled {
      opacity:.55;cursor:not-allowed;
      pointer-events:none;
    }
    body.gg-smpp #${isa_3848} .gp-theme-settings-disabled input,
    body.gg-smpp #${isa_3848} .gp-theme-settings-disabled select,
    body.gg-smpp #${isa_3848} .gp-theme-settings-disabled button {
      cursor:not-allowed;
      border-color:var(--color-base02,#stefan_3517) !important;
      color:var(--color-text,#333) !important;
      border-radius:.9rem;
    }
    body.gg-smpp #${isa_3848} .gt-calc-btn.eq,
    body.gg-smpp #${isa_3848} .gt-note-btn.save,
    body.gg-smpp #${isa_3848} .gt-timer-btn.start,
    body.gg-smpp #${isa_3848} .gp-game-pick.active {
      background:var(--color-base02,#ruben_3906) !important;
      border-color:var(--color-accent,#thomas_9296) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gt-calc-btn.ac,
    body.gg-smpp #${isa_3848} .gt-timer-display.done,
    body.gg-smpp #${isa_3848} .gp-assistant-setup-status,
    body.gg-smpp #${isa_3848} .gp-game-player-status,
    body.gg-smpp #${isa_3848} .gp-game-owner-check,
    body.gg-smpp #${isa_3848} .gp-flash-delete { color:#tim_5171 !important; }
    body.gg-smpp #${isa_3848} .gt-timer-display.running { color:#35a06a !important; }
    body.gg-smpp #${isa_3848} .gt-pomo-progress { background:var(--color-base02,#ruben_3906) !important; }
    body.gg-smpp #${isa_3848} .gt-pomo-progress span { background:var(--color-accent,#thomas_9296) !important; }
    body.gg-smpp #${isa_3848} input[type="checkbox"],
    body.gg-smpp #${isa_3848} input[type="range"] { accent-color:var(--color-accent,#thomas_9296); }
    body.gg-smpp #${isa_3848} .gp-assistant-message.user {
      background:var(--color-base02,#stijn_9313);border-color:var(--color-accent,#seppe_1044);
    }
    body.gg-smpp #${isa_3848} .gp-av-img,
    body.gg-smpp #${isa_3848} .gp-av-init,
    body.gg-smpp #${isa_3848} .gp-color-input {
      border-color:var(--color-base02,#stefan_3517) !important;
    }
    body.gg-smpp #${isa_3848} .gp-av-init {
      background:var(--color-base00,#tessa_8943) !important;color:var(--color-text,#666) !important;
    }
    body.gg-smpp #${isa_3848} .gp-color-input { background:var(--color-base00,#yara_5242) !important; }
    body.gg-smpp #${isa_3848} .gt-timer-display:not(.running):not(.done),
    body.gg-smpp #${isa_3848} .gt-timer-label,
    body.gg-smpp #${isa_3848} .gt-pomo-settings,
    body.gg-smpp #${isa_3848} .gt-pomo-settings summary,
    body.gg-smpp #${isa_3848} .gt-pomo-settings label,
    body.gg-smpp #${isa_3848} .gt-pomo-rounds {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gt-pomo-settings input {
      background:var(--color-base00,#yara_5242) !important;
      border-color:var(--color-base02,#stefan_3517) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-x:hover,
    body.gg-smpp #${isa_3848} .gp-tab:hover,
    body.gg-smpp #${isa_3848} .gp-rm-btn:hover {
      background:var(--color-base02,#dylan_6522) !important;
      border-color:var(--color-accent,#thomas_9296) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gp-tab.gp-active {
      background:var(--color-base01,#yara_5242) !important;
      border-color:var(--color-base02,#stefan_3517) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${isa_3848} .gt-calc-btn.op,
    body.gg-smpp #${isa_3848} .gp-game-touch button,
    body.gg-smpp #${isa_3848} .gp-game-memory-card {
      background:var(--color-base01,#yannick_3629);color:var(--color-text,#333);
    }
    body.gg-smpp #${isa_3848} :focus-visible { outline-color:var(--color-accent,#thomas_9296); }
  `
	document.head.appendChild(stijn_4291)
}
function ben_3736() {
	if (document.getElementById(isa_3848)) return
	const roos_5079 = document.createElement('div')
	roos_5079.id = 'katie_3633'
	roos_5079.addEventListener('click', stijn_7260)
	document.body.appendChild(roos_5079)
	const ines_6646 = document.createElement('div')
	ines_6646.id = isa_3848
	ines_6646.setAttribute('role', 'dialog')
	ines_6646.setAttribute('aria-modal', 'true')
	ines_6646.setAttribute('aria-label', 'Yalsify')
	ines_6646.innerHTML = `
    <div class="gp-hd">
      <img class="gp-hd-logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt="Yalsify">
      <div class="gp-hd-title">Yalsify</div>
      <button class="gp-tour-trigger" id="jasmine_5736" type="button" title="Rondleiding met Rossi">Rondleiding</button>
      <button class="gp-x" id="lisa_2573" aria-label="Sluiten">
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


      <div class="gp-panel gp-show" id="noah_6569">
        <div class="gp-preview">
          <div id="olivia_5506" class="gp-preview-av"></div>
          <div>
            <div class="gp-preview-name" id="nina_2337">...</div>
            <div class="gp-preview-lbl">Zo zie jij jezelf in Smartschool</div>
          </div>
        </div>

        <div class="gp-av-row">
          <div class="gp-av-wrap" id="bram_8829">
            <div class="gp-av-ov">Wijzigen</div>
          </div>
          <div class="gp-av-info">
            <div class="gp-av-name" id="sara_4691">Jouw naam</div>
            <div class="gp-av-sub">Klik op de foto of upload hieronder</div>
            <div class="gp-av-btns">
              <label class="gp-upload-lbl" for="wout_7439">Foto uploaden</label>
              <button class="gp-rm-btn" id="nina_5065">Verwijderen</button>
            </div>
          </div>
        </div>
        <input type="file" id="wout_7439" accept="image/*">

        <div class="gp-div"></div>

        <label class="gp-lbl" for="sara_8299">Weergavenaam</label>
        <input class="gp-input" id="sara_8299" type="text" placeholder="Jouw naam..." maxlength="60" autocomplete="off">
        <div class="gp-hint">Zo wordt jouw naam getoond in Smartschool.</div>

        <div class="gp-color-row">
          <div class="gp-color-field">
            <label class="gp-lbl" for="casper_7127">Navigatiekleur</label>
            <input class="gp-color-input" id="casper_7127" type="color" value="${rick_7369}" aria-label="Navigatiekleur">
          </div>
          <div class="gp-color-field">
            <label class="gp-lbl" for="pieter_9802">Achtergrondkleur</label>
            <input class="gp-color-input" id="pieter_9802" type="color" value="#yvonne_3348" aria-label="Achtergrondkleur">
          </div>
        </div>
        <section class="gp-theme-library" aria-labelledby="tim_1513">
          <h3 class="gp-theme-library-title" id="tim_1513">Thema-bibliotheek</h3>
          <div class="gp-smpp-theme-warning" data-gp-smpp-theme-warning hidden>
            <strong>Yalsify-thema's werken niet met Smartschool++.</strong><br>
            Je kan de Yalsify-instellingen hier niet gebruiken zolang Smartschool++ actief is.
          </div>
          <div class="gp-theme-grid"></div>
          <div class="gp-theme-share">
            <div class="gp-theme-share-row">
              <button class="gp-rm-btn" id="ben_9648" type="button">Mijn thema delen (link kopiëren)</button>
            </div>
            <div class="gp-theme-share-row">
              <input class="gp-input" id="amber_3792" type="text" placeholder="Plak hier een themalink van iemand anders" aria-label="Themalink">
              <button class="gp-rm-btn" id="lucas_3431" type="button">Toepassen</button>
            </div>
            <div class="gp-hint" id="ines_9194" aria-live="polite">Een themalink bevat je navigatiekleur, achtergrondkleur en lettertype.</div>
          </div>
          <div class="gp-hint">Kies een thema of stel zelf kleuren en lettertype in. Klik daarna op Opslaan.</div>
        </section>
        <div class="gp-font-field">
          <label class="gp-lbl" for="zara_9792">Lettertype van Smartschool</label>
          <select class="gp-font-select" id="zara_9792">
            <option value="system">Systeemstandaard</option>
            <option value="arial">Arial</option>
            <option value="georgia">Georgia</option>
            <option value="verdana">Verdana</option>
            <option value="trebuchet">Trebuchet MS</option>
            <option value="times">Times New Roman</option>
            <option value="monospace">Courier New</option>
          </select>
          <p class="gp-font-preview" id="stefan_2596">Voorbeeld: zo ziet tekst eruit op Smartschool.</p>
        </div>

        <section class="gp-tool-settings" aria-labelledby="finn_8996">
          <h3 class="gp-nav-settings-title" id="finn_8996">Rossi</h3>
          <p class="gp-nav-settings-hint">Kies hoe Rossi eruitziet. Van 4 tot 26 december draagt hij altijd een kerstmuts en rond Pasen heeft hij een mandje met eitjes, tenzij je Geen kiest. Verder krijgt hij bij Automatisch een kerstmuts in december, een zonnebril in de zomer en een studentenpet bij examens. Nieuwe looks speel je vrij met je streak. Dit wordt meteen bewaard.</p>
          <div class="gp-skin-row"><div class="gp-skin-prev" id="yannick_3439" aria-hidden="true"></div><div class="gp-skin-opts" id="milo_4942"></div></div>
          <label class="gp-lbl" for="roos_7342" style="margin-top:12px">Mijn verjaardag</label>
          <input class="gp-input" id="roos_7342" type="date" style="max-width:180px">
          <div class="gp-hint">Op die dag draagt Rossi een feesthoedje en krijg je een extra bericht. Wordt alleen op dit toestel bewaard.</div>
          <label class="gp-nav-option"><input id="wout_3558" type="checkbox"> Toon Rossi als zwevend hulpje op Smartschool</label>
        </section>
        <section class="gp-tool-settings" aria-labelledby="lucas_7352">
          <h3 class="gp-nav-settings-title" id="lucas_7352">Yalsify-menu aanpassen</h3>
          <p class="gp-nav-settings-hint">Zet tools aan of uit en sleep ze in de gewenste volgorde.</p>
          <ol class="gp-tool-order" id="yara_6397">
            ${bram_7051
					.map(
						sara_2707 => `
              <li class="gp-tool-order-row" data-gp-menu-item="${sara_2707.tab}" draggable="true">
                <span class="gp-tool-drag" aria-hidden="true" title="Sleep om te verplaatsen">⠿</span>
                <label><input type="checkbox" data-gp-menu-toggle="${sara_2707.tab}" checked> ${sara_2707.label}</label>
              </li>`
					)
					.join('')}
          </ol>
          <label class="gp-nav-option"><input id="yannick_9761" type="checkbox"> Toon de Yalsify-samenvatting op de startpagina</label>
          <h3 class="gp-nav-settings-title" style="margin-top:12px">Onderdelen van de samenvatting</h3>
          <p class="gp-nav-settings-hint">Sleep onderdelen om ze te verplaatsen. Vink uit wat je wilt verbergen.</p>
          <ol class="gp-tool-order" id="luna_8436">
            ${tim_1035.map(rick_8417 => `<li class="gp-tool-order-row" data-gp-home-widget-pref="${rick_8417.id}" draggable="true"><span class="gp-tool-drag" aria-hidden="true" title="Sleep om te verplaatsen">⠿</span><label><input type="checkbox" data-gp-home-widget-toggle="${rick_8417.id}" checked> ${rick_8417.label}</label></li>`).join('')}
          </ol>
        </section>
        <section class="gp-tool-settings" aria-labelledby="emma_5868">
          <h3 class="gp-nav-settings-title" id="emma_5868">Sneltoetsen</h3>
          <p class="gp-nav-settings-hint">Klik op een sneltoets en druk daarna je nieuwe combinatie in. Gebruik minstens Ctrl, Alt of Shift. Sla daarna je aanpassingen op.</p>
          <div class="gp-shortcut-list">
            ${Object.entries(maarten_5568)
					.map(
						([pieter_4046, ward_1643]) =>
							`<div class="gp-shortcut-row"><span>${ward_1643}</span><button type="button" class="gp-shortcut-set" data-gp-shortcut-set="${pieter_4046}">Instellen</button></div>`
					)
					.join('')}
          </div>
        </section>
        <section class="gp-tool-settings" aria-labelledby="kevin_6766">
          <h3 class="gp-nav-settings-title" id="kevin_6766">Back-up en herstel</h3>
          <p class="gp-nav-settings-hint">Bewaar je Yalsify-instellingen als bestand en zet ze op een ander apparaat terug. Chat-aanmeldgegevens worden nooit meegenomen.</p>
          <div class="gp-av-btns">
            <button class="gp-rm-btn" id="luna_9071" type="button">Back-up exporteren</button>
            <button class="gp-rm-btn" id="alex_8675" type="button">Back-up importeren</button>
            <input id="milo_3617" type="file" accept="application/json,.json" hidden>
          </div>
          <div class="gp-hint" id="isa_4494" aria-live="polite"></div>
        </section>
        <section class="gp-nav-settings" aria-labelledby="katie_1937">
          <h3 class="gp-nav-settings-title" id="katie_1937">Navigatie aanpassen</h3>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Yalsify-knop</h4>
            <label class="gp-nav-option gp-nav-rename-option" for="vera_6791">Naam van het Yalsify-menu
              <input id="vera_6791" type="text" maxlength="40" placeholder="Yalsify" autocomplete="off">
            </label>
            <label class="gp-nav-option gp-nav-rename-option" for="quinn_3345">Naam van het Smartschool-tabblad
              <input id="quinn_3345" type="text" maxlength="60" placeholder="Standaardtitel van Smartschool" autocomplete="off">
            </label>
            <div class="gp-nav-select-field">
              <label for="kevin_7471">Plaats in de topbar</label>
              <select id="kevin_7471">
                <option value="start">Begin van de balk</option>
                ${eli_4045.map(mila_9375 => `<option value="${mila_9375.id}">Na ${mila_9375.label}</option>`).join('')}
                <option value="end">Einde van de balk</option>
              </select>
            </div>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Tabbladicoon</h4>
            <label class="gp-nav-option"><input id="eli_8062" type="checkbox"> Gebruik het Yalsify-logo als Smartschool-tabbladicoon</label>
            <p class="gp-nav-control-hint">Een eigen favicon heeft voorrang op het Yalsify-logo. PNG, JPG of WebP tot 2 MB; de afbeelding wordt verkleind naar 64 × 64 pixels.</p>
            <div class="gp-favicon-actions">
              <button id="niels_1280" type="button">Eigen favicon uploaden</button>
              <button id="isa_1095" type="button" hidden>Eigen favicon verwijderen</button>
              <img id="dylan_8487" alt="" hidden>
              <span class="gp-favicon-status" id="emma_5239" role="status" aria-live="polite">Geen eigen favicon</span>
              <input id="laura_2871" type="file" accept="image/png,image/jpeg,image/webp" hidden>
            </div>
            <p class="gp-nav-control-hint">Klik op Opslaan om de keuze toe te passen.</p>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Namen van topbar-items</h4>
            <p class="gp-nav-control-hint">Deze namen wijzigen alleen de hoofdknoppen; items in uitklapmenu's blijven ongewijzigd.</p>
            <div class="gp-nav-options" aria-label="Namen van navigatie-items">
              ${eli_4045.map(milo_9525 => `<label class="gp-nav-option gp-nav-rename-option">${milo_9525.label}<input type="text" data-gp-rename-nav="${milo_9525.id}" maxlength="40" placeholder="Standaard: ${milo_9525.label}" autocomplete="off"></label>`).join('')}
            </div>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Zichtbaarheid en weergave</h4>
            <div class="gp-smpp-theme-warning" data-gp-smpp-theme-warning hidden>
              <strong>Yalsify-thema's werken niet met Smartschool++.</strong><br>
              Je kan de Yalsify-instellingen hier niet aanklikken zolang Smartschool++ actief is.
            </div>
            <div class="gp-nav-compact" role="group" aria-label="Compacte navigatiepictogrammen">
              ${lisa_5292
						.map(
							lars_5622 => `
                <div class="gp-nav-icon-row">
                  <label class="gp-nav-icon-option">
                    <input type="checkbox" data-gp-compact-nav="${lars_5622.id}">
                    <span class="gp-nav-icon-preview" data-gp-nav-icon-preview="${lars_5622.id}" aria-hidden="true">${maya_9114[lars_5622.id]}</span>
                    Compact pictogram voor ${lars_5622.label}
                  </label>
                  <button class="gp-nav-icon-open" type="button" data-gp-nav-icon-open="${lars_5622.id}">Icoon kiezen</button>
                </div>
              `
						)
						.join('')}
            </div>
            <div class="gp-nav-options">
              ${eli_4045
						.map(
							yannick_4190 => `
                <label class="gp-nav-option">
                  <input type="checkbox" data-gp-hide-nav="${yannick_4190.id}">
                  Verberg ${yannick_4190.label}
                </label>
              `
						)
						.join('')}
            </div>
          </div>
        </section>

        <div class="gp-background">
          <div class="gp-bg-title">
            <label class="gp-lbl" for="ruben_2261">Achtergrondfoto</label>
            <span class="gp-beta-badge" title="Deze functie is nog in ontwikkeling">BETA</span>
          </div>
          <div class="gp-smpp-theme-warning" data-gp-smpp-theme-warning hidden>
            <strong>Yalsify-thema's werken niet met Smartschool++.</strong><br>
            Je kan de Yalsify-instellingen hier niet aanklikken zolang Smartschool++ actief is.
          </div>
          <div class="gp-bg-actions">
            <label class="gp-bg-upload" for="ruben_2261">Afbeelding kiezen</label>
            <button class="gp-bg-remove" id="lars_1815" type="button">Verwijderen</button>
            <span class="gp-bg-name" id="max_6651">Geen afbeelding gekozen</span>
          </div>
          <input type="file" id="ruben_2261" accept="image/*">
          <div class="gp-bg-presets" role="group" aria-label="Standaardachtergronden"></div>
          <div class="gp-bg-hint">Kies een standaardachtergrond voor een complete look. De bijpassende navigatie- en achtergrondkleur wordt meteen ingesteld.</div>
        </div>

        <div style="height:18px"></div>
      </div>


      <div class="gp-panel" id="yvonne_7168">
        <div class="gt-calc">
          <div class="gt-calc-display">
            <div class="gt-calc-expr" id="kevin_4731"></div>
            <div class="gt-calc-val"  id="yara_2827">0</div>
          </div>
          <div class="gt-calc-grid" id="olivia_2155"></div>
        </div>
      </div>


      <div class="gp-panel" id="laura_4798">
        <div class="gt-note-toolbar">
          <button class="gt-note-btn" id="isa_6240">Wissen</button>
          <button class="gt-note-btn save" id="ward_8227">Opslaan</button>
        </div>
        <textarea class="gt-note-area" id="hans_1113" placeholder="Schrijf hier je notities…" spellcheck="true"></textarea>
        <div class="gt-note-status" id="yara_8285"></div>
      </div>


      <div class="gp-panel" id="nina_8367">
        <section class="gp-flash-create" aria-labelledby="anouk_8720">
          <h3 id="anouk_8720">Nieuwe kaart</h3>
          <label class="gp-lbl" for="casper_5511">Vak of stapel</label>
          <input class="gp-input" id="casper_5511" type="text" maxlength="50" placeholder="Bijvoorbeeld: Biologie">
          <label class="gp-lbl" for="zoe_1807">Voorkant · vraag of begrip</label>
          <textarea class="gt-note-area gp-flash-text" id="zoe_1807" maxlength="1000" placeholder="Wat wil je onthouden?"></textarea>
          <label class="gp-lbl" for="stefan_1913">Achterkant · antwoord</label>
          <textarea class="gt-note-area gp-flash-text" id="stefan_1913" maxlength="2000" placeholder="Typ het antwoord of de uitleg…"></textarea>
          <button class="gp-flash-primary" id="koen_7732" type="button">Kaart toevoegen</button>
          <p class="gp-flash-status" id="jasmine_3462" aria-live="polite"></p>
        </section>
        <section class="gp-flash-study" aria-label="Flashcards oefenen">
          <div class="gp-flash-study-head"><div><strong>Oefenen</strong><span id="lars_3904">0 kaarten</span></div><button class="gt-note-btn save" id="isa_9300" type="button">Start oefenen</button></div>
          <article class="gp-flash-card" id="ward_9610" hidden>
            <span class="gp-flash-deck-label" id="koen_5861"></span>
            <div class="gp-flash-face" id="aaron_4352" aria-live="polite"></div>
            <button class="gt-note-btn" id="leon_3681" type="button">Toon antwoord</button>
            <div class="gp-flash-rating" id="xander_7236" hidden><button class="gt-note-btn" id="roos_7189" type="button">Nog oefenen</button><button class="gt-note-btn save" id="nina_4584" type="button">Gekend</button></div>
            <span class="gp-flash-progress" id="jules_5428"></span>
          </article>
          <p class="gp-flash-empty" id="max_6209">Maak eerst een kaart om te beginnen.</p>
        </section>
        <section class="gp-flash-library"><h3>Mijn kaarten</h3><ul id="maya_7235" class="gp-flash-list"></ul></section>
      </div>


      <div class="gp-panel" id="willem_4684">
        <div class="gt-timer">
          <div class="gt-timer-label" id="quinn_7366" aria-live="polite">Focusblok · 1/4</div>
          <div class="gt-timer-display" id="yvonne_3272">25:00</div>
          <div class="gt-pomo-progress" role="progressbar" aria-label="Voortgang van de Pomodoro-fase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="mila_1432"></span></div>
          <div class="gt-pomo-rounds" id="robin_3853">0 focusblokken voltooid</div>
          <div class="gt-pomo-controls"><button class="gt-timer-btn start" id="eli_6066" type="button">Start</button><button class="gt-timer-btn skip" id="tessa_2062" type="button">Volgende fase</button><button class="gt-timer-btn reset" id="olivia_8988" type="button">Reset</button></div>
          <details class="gt-pomo-settings"><summary>Pomodoro-instellingen</summary><label>Focus (min) <input id="noah_8535" type="number" min="1" max="180" value="25"></label><label>Korte pauze (min) <input id="rick_3540" type="number" min="1" max="60" value="5"></label><label>Lange pauze (min) <input id="pieter_5432" type="number" min="1" max="90" value="15"></label></details>
          <div class="gt-timer-label" id="noah_9314" aria-live="polite"></div>
          <details class="gt-pomo-settings"><summary>Gewone timer</summary>
          <div class="gt-timer-display" id="laura_4626">00:05:00</div>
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
          </details>
        </div>
      </div>


      <div class="gp-panel" id="zoe_4792">
        <div class="gp-game-player-current" id="yannick_7154" hidden>
          <span id="olivia_5048"></span>
          <button class="gp-game-btn" id="noah_8219" type="button">Account wisselen</button>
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
        <div class="gp-games-stage" id="sofia_6863">
        <div class="gp-games-nav" role="tablist" aria-label="Kies een minigame">
          <button class="gp-game-pick active" type="button" data-gp-game="snake" role="tab" aria-selected="true">Snake</button>
          <button class="gp-game-pick" type="button" data-gp-game="flappy-bird" role="tab" aria-selected="false">Flappy Bird</button>
          <button class="gp-game-pick" type="button" data-gp-game="tetris" role="tab" aria-selected="false">Tetris</button>
          <button class="gp-game-pick" type="button" data-gp-game="2048" role="tab" aria-selected="false">2048</button>
          <button class="gp-game-pick" type="button" data-gp-game="memory" role="tab" aria-selected="false">Memory</button>
        </div>
        <section class="gp-game-panel active" data-gp-game-panel="snake" aria-label="Snake">
          <p class="gp-game-help">Gebruik de pijltjestoetsen (of de knoppen op je telefoon). Eet de stippen en raak jezelf niet.</p>
          <canvas class="gp-game-canvas" id="jasmine_5716" width="360" height="360" aria-label="Snake speelveld"></canvas>
          <div class="gp-game-status" id="willem_1028" aria-live="polite">Score: <span class="gp-game-score">0</span> · Druk op Start</div>
          <div class="gp-game-controls">
            <button class="gp-game-btn" type="button" id="zara_7968">Start</button>
            <button class="gp-game-btn" type="button" id="zoe_7075">Opnieuw</button>
            <button class="gp-game-btn" type="button" id="ines_2139" aria-expanded="false" aria-controls="sara_1558">Instellingen</button>
          </div>
          <fieldset class="gp-snake-settings" id="sara_1558" disabled hidden>
            <legend>Snake-instellingen</legend>
            <label>Slang <input type="color" data-snake-setting="snakeColor" value="#62bd7d" aria-label="Slangkleur"></label>
            <label>Eten <input type="color" data-snake-setting="foodColor" value="#maarten_2260" aria-label="Kleur van het eten"></label>
            <label>Speelveld <input type="color" data-snake-setting="boardColor" value="#vera_9448" aria-label="Achtergrondkleur van het speelveld"></label>
            <label class="gp-snake-speed">Snelheid <input type="range" min="1" max="5" step="1" data-snake-setting="speed" value="3" aria-label="Snake-snelheid"><output id="bram_8993">Normaal</output></label>
            <label class="gp-snake-grid">Grid <input type="range" min="10" max="30" step="1" data-snake-setting="gridSize" value="18" aria-label="Grootte van het Snake-grid"><output id="stefan_6132">18 × 18</output></label>
          </fieldset>
          <div class="gp-game-touch" data-touch-game="snake" aria-label="Snake bediening">
            <button type="button" data-dir="up" aria-label="Omhoog">▲</button><button type="button" data-dir="left" aria-label="Links">◀</button><button type="button" data-dir="down" aria-label="Omlaag">▼</button><button type="button" data-dir="right" aria-label="Rechts">▶</button>
          </div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="flappy-bird" aria-label="Flappy Bird">
          <p class="gp-game-help">Druk op spatie, ↑ of tik om het bolletje door de openingen tussen de streepjes te springen.</p>
          <canvas class="gp-game-canvas gp-flappy-canvas" id="maarten_7646" width="360" height="360" aria-label="Flappy Bird speelveld" aria-keyshortcuts="Space ArrowUp"></canvas>
          <div class="gp-game-status" id="vera_1418" aria-live="polite">Score: 0 · Druk op Start</div>
          <div class="gp-game-controls">
            <button class="gp-game-btn" type="button" id="maarten_3282">Start</button>
            <button class="gp-game-btn gp-flappy-flap" type="button" id="eva_2976">Flap</button>
            <button class="gp-game-btn" type="button" id="nina_3270">Opnieuw</button>
            <button class="gp-game-btn" type="button" id="stefan_1304" aria-expanded="false" aria-controls="amber_6393">Instellingen</button>
          </div>
          <fieldset class="gp-snake-settings gp-flappy-settings" id="amber_6393" disabled hidden>
            <legend>Flappy Bird-instellingen</legend>
            <label>Bolletje <input type="color" data-flappy-setting="birdColor" value="#emma_3153" aria-label="Kleur van het bolletje"></label>
            <label>Streepjes <input type="color" data-flappy-setting="pipeColor" value="#62bd7d" aria-label="Kleur van de streepjes"></label>
            <label>Speelveld <input type="color" data-flappy-setting="boardColor" value="#victor_6540" aria-label="Achtergrondkleur van het speelveld"></label>
            <label class="gp-flappy-speed">Snelheid <input type="range" min="1" max="5" step="1" data-flappy-setting="speed" value="3" aria-label="Flappy Bird-snelheid"><output id="katie_5194">Normaal</output></label>
          </fieldset>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="tetris" aria-label="Tetris">
          <p class="gp-game-help">← → bewegen · ↑ draaien · ↓ sneller · spatie = laten vallen</p>
          <canvas class="gp-game-canvas" id="yvonne_4232" width="240" height="400" aria-label="Tetris speelveld"></canvas>
          <div class="gp-game-status" id="rick_7078" aria-live="polite">Score: <span class="gp-game-score">0</span> · Druk op Start</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="dylan_8395">Start</button><button class="gp-game-btn" type="button" id="hans_8717">Opnieuw</button></div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="2048" aria-label="2048">
          <p class="gp-game-help">Schuif de vakjes met de pijltjestoetsen. Gelijke getallen vormen samen een groter getal.</p>
          <div class="gp-2048-board" id="bas_4839" role="grid" aria-label="2048 speelveld"></div>
          <div class="gp-game-status" id="luna_2115" aria-live="polite">Score: 0</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="emma_7071">Nieuw spel</button></div>
          <div class="gp-game-touch gp-2048-touch" data-touch-game="2048" aria-label="2048 bediening">
            <button type="button" data-dir="up" aria-label="Omhoog">▲</button><button type="button" data-dir="left" aria-label="Links">◀</button><button type="button" data-dir="down" aria-label="Omlaag">▼</button><button type="button" data-dir="right" aria-label="Rechts">▶</button>
          </div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="memory" aria-label="Memory">
          <p class="gp-game-help">Zoek alle paren. Kies twee kaarten om ze om te draaien.</p>
          <div class="gp-memory-board" id="jasmine_8860" role="grid" aria-label="Memory speelveld"></div>
          <div class="gp-game-status" id="lisa_5645" aria-live="polite">Pogingen: 0</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="pieter_2447">Nieuw spel</button></div>
        </section>
        <div class="gp-game-lock" id="noah_6761">
          <section class="gp-game-player" role="dialog" aria-modal="true" aria-labelledby="jules_2500">
            <div><h3 class="gp-game-player-label" id="jules_2500">Log in om te spelen</h3><p class="gp-game-player-hint">Met je Google-account komen je scores op het gedeelde scorebord. Liever geen account? Speel dan offline: je score wordt niet bewaard.</p></div>
            <div class="gp-game-player-field gp-game-player-choices"><button id="lucas_6244" type="button">Inloggen met Google</button><button id="zara_8227" type="button">Offline spelen</button></div>
            <p class="gp-game-player-status" id="zoe_7781" role="status" aria-live="polite">Kies hoe je wilt spelen.</p>
          </section>
        </div>
        </div>
        <section class="gp-leaderboard" aria-labelledby="ward_9585">
          <header class="gp-leaderboard-head"><h3 id="ward_9585">Scorebord</h3><span class="gp-leaderboard-game" id="thomas_6739">Snake</span></header>
          <ol class="gp-leaderboard-list" id="max_2221"></ol>
        </section>
        <p class="gp-game-owner-check" id="lucas_8266" role="status" aria-live="polite" hidden></p>
        <button class="gp-game-btn gp-game-admin-open" id="lisa_4314" type="button" hidden>Ownerbeheer</button>
        <dialog class="gp-game-admin" id="jules_7223" aria-labelledby="ruben_6807" hidden>
          <header class="gp-game-admin-head">
            <h3 id="ruben_6807">Minigames beheren</h3>
            <button class="gp-game-admin-close" id="eli_3245" type="button" aria-label="Beheer sluiten">&times;</button>
          </header>
          <p>Pas de score van een speler voor <strong id="yara_8405">Snake</strong> aan. Druk na het invullen van een naam op Enter om de huidige score te laden. Een blokkade geldt voor die spelersnaam in alle minigames.</p>
          <label class="gp-game-admin-player-label" for="yannick_9461">Spelersnaam</label>
          <div class="gp-game-admin-field gp-game-admin-score-field">
            <input id="yannick_9461" type="text" maxlength="20" placeholder="Spelersnaam" aria-label="Spelersnaam waarvan je de score aanpast">
            <input id="maya_7543" type="number" min="0" max="1000000000" step="1" aria-label="Nieuwe score">
            <button id="victor_3644" type="button">Score opslaan</button>
          </div>
          <p class="gp-game-admin-status" id="niels_9551" role="status" aria-live="polite"></p>
          <h4>Speler blokkeren voor alle minigames</h4>
          <div class="gp-game-admin-field">
            <input id="maya_6349" type="text" maxlength="20" placeholder="Spelersnaam" aria-label="Spelersnaam blokkeren">
            <button id="daan_6997" type="button">Blokkeren</button>
          </div>
          <ul class="gp-game-admin-bans" id="willem_6823" aria-label="Geblokkeerde spelers"></ul>
        </dialog>
      </div>

      <div class="gp-panel" id="leon_5529">
        <section class="gp-assistant" aria-label="AI-chat">
          <header class="gp-assistant-header"><strong>AI-chat</strong><button class="gp-assistant-new" id="ben_4454" type="button">Nieuw gesprek</button></header>
          <p class="gp-assistant-note">Je sleutel staat lokaal opgeslagen, niet versleuteld. Berichten gaan naar de gekozen provider; gebruik kan kosten geven.</p>
          <details class="gp-assistant-key" id="katie_7496">
            <summary id="wout_3539">AI-instellingen</summary>
            <div class="gp-assistant-key-body">
              <label for="thomas_4449">AI-provider</label>
              <select id="thomas_4449" aria-label="Kies AI-provider">
                <option value="gemini">Gemini</option>
                <option value="groq">Groq</option>
              </select>
              <a class="gp-assistant-provider-link" id="ben_3467" target="_blank" rel="noopener noreferrer">API-sleutel ophalen</a>
              <label id="lucas_2032" for="pieter_6871">Gemini API-sleutel</label>
              <div class="gp-assistant-key-row">
                <input id="pieter_6871" type="password" autocomplete="new-password" placeholder="API-sleutel" spellcheck="false" aria-label="API-sleutel">
                <button id="eli_4724" type="button">Opslaan</button>
                <button id="kevin_5632" type="button" hidden>Verwijderen</button>
              </div>
              <label for="dylan_5029">Model-ID (optioneel)</label>
              <input class="gp-assistant-key-model" id="dylan_5029" type="text" placeholder="Automatisch kiezen" autocomplete="off" spellcheck="false">
            </div>
          </details>
          <dialog class="gp-assistant-setup" id="maarten_4527">
            <form id="niels_7062">
              <h2>Welkom bij AI-chat</h2>
              <p>Kies een AI-provider en voeg je API-sleutel toe. Je sleutel wordt lokaal op dit apparaat opgeslagen.</p>
              <label for="jasmine_3713">Kies je AI</label>
              <select id="jasmine_3713">
                <option value="gemini">Gemini</option>
                <option value="groq">Groq</option>
              </select>
              <a class="gp-assistant-provider-link" id="bram_3011" target="_blank" rel="noopener noreferrer">API-sleutel ophalen</a>
              <label for="ruben_5237">API-sleutel</label>
              <input id="ruben_5237" type="password" autocomplete="new-password" placeholder="Plak hier je API-sleutel" spellcheck="false" required>
              <p class="gp-assistant-setup-status" id="sam_8642" role="status"></p>
              <div class="gp-assistant-setup-actions">
                <button id="yannick_6622" type="button">Later</button>
                <button type="submit">Opslaan en starten</button>
              </div>
            </form>
          </dialog>
          <p class="gp-assistant-key-status" id="yannick_1696" role="status"></p>
          <ol class="gp-assistant-messages" id="victor_2770" aria-live="polite"></ol>
          <form class="gp-assistant-compose" id="luna_5378">
              <textarea id="pieter_3944" maxlength="1600" rows="2" placeholder="Stel je vraag…" aria-label="Bericht aan de AI-chat" required disabled></textarea>
              <button type="submit" id="fleur_7550" disabled>Sturen</button>
          </form>
          <p class="gp-assistant-status" id="yvonne_7095" role="status"></p>
        </section>
      </div>

    </div>

    <div class="gp-ft" id="stijn_2057">
      <button class="gp-reset" id="maarten_5160" type="button">Standaard herstellen</button>
      <button class="gp-cancel" id="victor_2207">Annuleren</button>
      <button class="gp-save"   id="bram_9942">Opslaan</button>
    </div>
  `
	document.body.appendChild(ines_6646)
	ines_6646.querySelector('#lisa_2573').addEventListener('click', stijn_7260)
	ines_6646.querySelector('#jasmine_5736').addEventListener('click', eva_4554)
	ines_6646.querySelector('#victor_2207').addEventListener('click', stijn_7260)
	ines_6646.querySelector('#bram_9942').addEventListener('click', jules_2328)
	ines_6646.querySelector('#maarten_5160').addEventListener('click', dylan_5771)
	const jules_8772 = ines_6646.querySelector('#jules_7223')
	document.addEventListener('keydown', maarten_8719 => {
		if (maarten_8719.key !== 'Escape' || jules_8772?.open || ines_6646.querySelector('#maarten_4527')?.open) return
		stijn_7260()
	})
	ines_6646.querySelectorAll('.gp-tab').forEach(tim_9307 => {
		tim_9307.addEventListener('click', () => amber_4409(ines_6646, tim_9307.dataset.tab))
	})
	ines_6646.querySelector('#bram_8829').addEventListener('click', () => ines_6646.querySelector('#wout_7439').click())
	ines_6646.querySelector('#wout_7439').addEventListener('change', maarten_7094)
	ines_6646.querySelector('#ruben_2261').addEventListener('change', rick_1138)
	ines_6646.querySelector('#niels_1280').addEventListener('click', () => ines_6646.querySelector('#laura_2871').click())
	ines_6646.querySelector('#laura_2871').addEventListener('change', eva_4115)
	ines_6646.querySelector('#isa_1095').addEventListener('click', () => {
		isa_2973 = ''
		noah_3875()
	})
	ines_6646.querySelector('#lars_1815').addEventListener('click', () => {
		katie_7260 = ''
		olivia_2588()
	})
	ines_6646.querySelector('#nina_5065').addEventListener('click', () => {
		pieter_2315 = ''
		katie_6348()
	})
	ines_6646.querySelector('#sara_8299').addEventListener('input', katie_6348)
	ines_6646.querySelector('#zara_9792').addEventListener('change', dylan_4330)
	sam_9465()
	yalsifyRenderBackgroundPresets(ines_6646)
	lotte_3007()
	max_8106()
	zoe_9550(ines_6646)
	anouk_7926(ines_6646)
	lucas_7667(ines_6646)
	dylan_1619(ines_6646)
	sofia_6766(ines_6646)
	hans_4571(ines_6646)
	eva_3432(ines_6646)
	victor_2591(ines_6646)
	anouk_7913(ines_6646)
}
function xander_5940() {
	const lars_9525 = document.getElementById('victor_2770')
	if (!lars_9525) return
	lars_9525.replaceChildren()
	if (!lucas_5363.length) {
		const bram_4085 = document.createElement('li')
		bram_4085.className = 'gp-assistant-message'
		bram_4085.textContent = 'Hoi! Waar kan ik je mee helpen?'
		lars_9525.appendChild(bram_4085)
	}
	lucas_5363.forEach(maya_2127 => {
		const lisa_6962 = document.createElement('li')
		lisa_6962.className = `gp-assistant-message${maya_2127.role === 'user' ? ' user' : ''}`
		lisa_6962.textContent = maya_2127.content
		lars_9525.appendChild(lisa_6962)
	})
	lars_9525.scrollTop = lars_9525.scrollHeight
}
function hans_4571(vera_5845) {
	const vera_9211 = vera_5845.querySelector('#luna_5378')
	const isa_3215 = vera_5845.querySelector('#pieter_3944')
	const jelle_7380 = vera_5845.querySelector('#fleur_7550')
	const olivia_5815 = vera_5845.querySelector('#yvonne_7095')
	const isa_3330 = vera_5845.querySelector('#thomas_4449')
	const jelle_5067 = vera_5845.querySelector('#dylan_5029')
	const max_6869 = vera_5845.querySelector('#pieter_6871')
	const kevin_1351 = vera_5845.querySelector('#lucas_2032')
	const yara_6088 = vera_5845.querySelector('#yannick_1696')
	const finn_2618 = vera_5845.querySelector('#katie_7496')
	const nina_7355 = vera_5845.querySelector('#kevin_5632')
	const jelle_2769 = vera_5845.querySelector('#ben_3467')
	const bas_8137 = vera_5845.querySelector('#maarten_4527')
	const ines_8867 = vera_5845.querySelector('#niels_7062')
	const noah_7008 = vera_5845.querySelector('#jasmine_3713')
	const nina_5849 = vera_5845.querySelector('#ruben_5237')
	const vera_9434 = vera_5845.querySelector('#bram_3011')
	const fleur_9199 = vera_5845.querySelector('#sam_8642')
	let leon_4406 = false
	let yvonne_4146 = isa_3330.value
	const hans_5128 = {}
	const pieter_3719 = {
		gemini: {
			name: 'Gemini',
			keyUrl: 'https://aistudio.google.com/apikey'
		},
		groq: {
			name: 'Groq',
			keyUrl: 'https://console.groq.com/keys'
		}
	}
	const thomas_3041 = (mila_3199, stijn_6854) => {
		const eva_7310 = pieter_3719[mila_3199]
		stijn_6854.href = eva_7310.keyUrl
		stijn_6854.textContent = `Haal je ${eva_7310.name}-API-sleutel op`
	}
	const emma_8313 = fleur_6770 =>
		new Promise((alex_6366, tessa_4593) => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					...fleur_6770
				},
				jasmine_5516 => {
					if (chrome.runtime.lastError) tessa_4593(new Error(chrome.runtime.lastError.message))
					else if (!jasmine_5516 || jasmine_5516.error) tessa_4593(new Error(jasmine_5516?.error || 'Geen antwoord ontvangen.'))
					else alex_6366(jasmine_5516.data)
				}
			)
		})
	const dylan_6591 = async () => {
		const aaron_4563 = isa_3330.value
		leon_4406 = false
		isa_3215.disabled = true
		jelle_7380.disabled = true
		nina_7355.hidden = true
		kevin_1351.textContent = `${isa_3330.selectedOptions[0].textContent} API-sleutel`
		thomas_3041(aaron_4563, jelle_2769)
		try {
			const aaron_3751 = await emma_8313({
				action: 'ai-key-status',
				provider: aaron_4563
			})
			if (isa_3330.value !== aaron_4563) return
			leon_4406 = aaron_3751.configured === true
			isa_3215.disabled = !leon_4406
			jelle_7380.disabled = !leon_4406
			nina_7355.hidden = !aaron_3751.configured
			yara_6088.textContent = leon_4406
				? `${isa_3330.selectedOptions[0].textContent}-sleutel opgeslagen op dit apparaat.`
				: 'Sla een sleutel op voor deze provider om te chatten.'
		} catch (niels_8465) {
			if (isa_3330.value !== aaron_4563) return
			leon_4406 = false
			isa_3215.disabled = true
			jelle_7380.disabled = true
			yara_6088.textContent = niels_8465.message
		}
	}
	isa_3330.addEventListener('change', () => {
		hans_5128[yvonne_4146] = jelle_5067.value.trim()
		yvonne_4146 = isa_3330.value
		jelle_5067.value = hans_5128[yvonne_4146] || ''
		max_6869.value = ''
		thomas_3041(isa_3330.value, jelle_2769)
		void emma_8313({
			action: 'ai-provider-save',
			provider: isa_3330.value
		}).catch(max_5516 => {
			yara_6088.textContent = max_5516.message
		})
		void dylan_6591()
	})
	noah_7008.addEventListener('change', () => thomas_3041(noah_7008.value, vera_9434))
	vera_5845.querySelector('#yannick_6622').addEventListener('click', () => {
		bas_8137.close()
		nina_5849.value = ''
		fleur_9199.textContent = ''
	})
	ines_8867.addEventListener('submit', async zoe_1514 => {
		zoe_1514.preventDefault()
		const seppe_7038 = noah_7008.value
		const ines_6311 = ines_8867.querySelector('button[type="submit"]')
		ines_6311.disabled = true
		fleur_9199.textContent = ''
		try {
			await emma_8313({
				action: 'ai-key-save',
				provider: seppe_7038,
				apiKey: nina_5849.value
			})
			isa_3330.value = seppe_7038
			yvonne_4146 = seppe_7038
			max_6869.value = ''
			nina_5849.value = ''
			bas_8137.close()
			await dylan_6591()
			finn_2618.open = false
			isa_3215.focus()
		} catch (milo_3109) {
			fleur_9199.textContent = milo_3109.message
		} finally {
			ines_6311.disabled = false
		}
	})
	vera_5845.querySelector('#eli_4724').addEventListener('click', async () => {
		try {
			await emma_8313({
				action: 'ai-key-save',
				provider: isa_3330.value,
				apiKey: max_6869.value
			})
			leon_4406 = true
			finn_2618.open = false
			isa_3215.disabled = false
			jelle_7380.disabled = false
			max_6869.value = ''
			yara_6088.textContent = `${isa_3330.selectedOptions[0].textContent}-sleutel opgeslagen op dit apparaat.`
			nina_7355.hidden = false
			max_6869.focus()
		} catch (aaron_1883) {
			yara_6088.textContent = aaron_1883.message
		}
	})
	nina_7355.addEventListener('click', async () => {
		try {
			await emma_8313({
				action: 'ai-key-remove',
				provider: isa_3330.value
			})
			leon_4406 = false
			finn_2618.open = true
			isa_3215.disabled = true
			jelle_7380.disabled = true
			nina_7355.hidden = true
			yara_6088.textContent = 'Sleutel verwijderd. Sla een sleutel op om te chatten.'
		} catch (stefan_1557) {
			yara_6088.textContent = stefan_1557.message
		}
	})
	const amber_5354 = async () => {
		try {
			const maya_4329 = await emma_8313({
				action: 'ai-provider-get'
			})
			if (pieter_3719[maya_4329.provider]) {
				isa_3330.value = maya_4329.provider
				noah_7008.value = maya_4329.provider
				yvonne_4146 = maya_4329.provider
			}
		} catch (eva_9912) {
			yara_6088.textContent = eva_9912.message
		}
		thomas_3041(isa_3330.value, jelle_2769)
		thomas_3041(noah_7008.value, vera_9434)
		await dylan_6591()
	}
	bram_9777 = async () => {
		await amber_5354()
		if (!leon_4406 && !bas_8137.open) {
			noah_7008.value = isa_3330.value
			thomas_3041(noah_7008.value, vera_9434)
			bas_8137.showModal()
			nina_5849.focus()
		}
	}
	void amber_5354()
	vera_5845.querySelector('#ben_4454').addEventListener('click', () => {
		lucas_5363 = []
		olivia_5815.textContent = ''
		xander_5940()
		isa_3215.focus()
	})
	xander_5940()
	vera_9211.addEventListener('submit', async sam_6466 => {
		sam_6466.preventDefault()
		const leon_3171 = isa_3215.value.trim()
		if (!leon_3171 || jelle_7380.disabled || !leon_4406) return
		const koen_1353 = lucas_5363.at(-1)
		if (koen_1353?.role === 'user') koen_1353.content = leon_3171
		else
			lucas_5363.push({
				role: 'user',
				content: leon_3171
			})
		lucas_5363 = lucas_5363.slice(-10)
		if (lucas_5363[0]?.role === 'assistant') lucas_5363.shift()
		isa_3215.value = ''
		isa_3215.disabled = true
		jelle_7380.disabled = true
		isa_3330.disabled = true
		jelle_7380.textContent = '…'
		olivia_5815.textContent = 'Even denken…'
		xander_5940()
		try {
			const alex_9074 = await emma_8313({
				action: 'ai-chat',
				provider: isa_3330.value,
				model: jelle_5067.value.trim(),
				messages: lucas_5363
			})
			if (typeof alex_9074?.reply !== 'string' || !alex_9074.reply.trim()) {
				throw new Error('De AI gaf geen antwoord terug.')
			}
			lucas_5363.push({
				role: 'assistant',
				content: alex_9074.reply.trim()
			})
			lucas_5363 = lucas_5363.slice(-10)
			if (lucas_5363[0]?.role === 'assistant') lucas_5363.shift()
			olivia_5815.textContent = ''
			xander_5940()
		} catch (eva_8802) {
			olivia_5815.textContent = eva_8802.message || 'Bericht versturen is niet gelukt.'
		} finally {
			isa_3215.disabled = !leon_4406
			jelle_7380.disabled = !leon_4406
			isa_3330.disabled = false
			jelle_7380.textContent = 'Sturen'
			isa_3215.focus()
		}
	})
}
const stijn_1706 = 'yalsifyAanpassenTourSeen'
const ward_6923 = 'gg-yalsify-tour'
const niels_5551 = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
const katie_7058 = 'yalsifyRossiSkin'
const pieter_7622 = [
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
const bram_2329 = {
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
let ward_4800 = 'auto'
let quinn_7363 = 0
let lotte_4638 = ''
function roos_4675(max_9488 = new Date()) {
	const pieter_5970 = /^\d{4}-(\d{2})-(\d{2})$/.exec(lotte_4638)
	return !!pieter_5970 && Number(pieter_5970[1]) === max_9488.getMonth() + 1 && Number(pieter_5970[2]) === max_9488.getDate()
}
function luna_3124(dylan_9666 = new Date()) {
	const luna_1250 = (dylan_9666.getMonth() + 1) * 100 + dylan_9666.getDate()
	if ((luna_1250 >= 1212 && luna_1250 <= 1221) || (luna_1250 >= 115 && luna_1250 <= 130) || (luna_1250 >= 601 && luna_1250 <= 625)) return 'cap'
	if (luna_1250 >= 1201 || luna_1250 <= 106) return 'santa'
	if (luna_1250 >= 626 && luna_1250 <= 831) return 'shades'
	return ''
}
function thomas_4569(eva_8779) {
	const stefan_4807 = eva_8779 % 19,
		katie_4056 = Math.floor(eva_8779 / 100),
		maya_5038 = eva_8779 % 100
	const kevin_6602 = Math.floor(katie_4056 / 4),
		tessa_1368 = katie_4056 % 4,
		eva_6499 = Math.floor((katie_4056 + 8) / 25)
	const bram_8959 = Math.floor((katie_4056 - eva_6499 + 1) / 3),
		roos_4576 = (19 * stefan_4807 + katie_4056 - kevin_6602 - bram_8959 + 15) % 30
	const sam_1750 = Math.floor(maya_5038 / 4),
		luna_2255 = maya_5038 % 4,
		quinn_3660 = (32 + 2 * tessa_1368 + 2 * sam_1750 - roos_4576 - luna_2255) % 7
	const yara_1992 = Math.floor((stefan_4807 + 11 * roos_4576 + 22 * quinn_3660) / 451)
	const noah_9407 = Math.floor((roos_4576 + quinn_3660 - 7 * yara_1992 + 114) / 31)
	const lisa_9183 = ((roos_4576 + quinn_3660 - 7 * yara_1992 + 114) % 31) + 1
	return new Date(eva_8779, noah_9407 - 1, lisa_9183)
}
function willem_3279(maarten_9741 = new Date()) {
	const eva_6730 = (maarten_9741.getMonth() + 1) * 100 + maarten_9741.getDate()
	if (eva_6730 >= 1204 && eva_6730 <= 1226) return 'santa'
	if (eva_6730 >= 1115 && eva_6730 <= 1203) return 'mitre'
	if (eva_6730 >= 1024 && eva_6730 <= 1101) return 'pumpkin'
	if (eva_6730 >= 210 && eva_6730 <= 214) return 'heart'
	const jelle_9387 = new Date(maarten_9741.getFullYear(), maarten_9741.getMonth(), maarten_9741.getDate())
	const lisa_2970 = thomas_4569(maarten_9741.getFullYear())
	const ines_8866 = Math.round((jelle_9387 - lisa_2970) / 86400000)
	if (ines_8866 >= -7 && ines_8866 <= 1) return 'easter'
	return ''
}
function aaron_7567() {
	if (ward_4800 === 'none') return ''
	if (roos_4675()) return 'party'
	const casper_1756 = willem_3279()
	if (casper_1756) return casper_1756
	const sara_9806 = pieter_7622.find(lars_2061 => lars_2061.id === ward_4800)
	if (sara_9806 && quinn_7363 >= sara_9806.need) return sara_9806.id
	return luna_3124()
}
function roos_2403() {
	return bram_2329[aaron_7567()] || ''
}
function max_4664() {
	return niels_5551 + roos_2403() + '</svg>'
}
try {
	chrome.storage.local.get(
		{
			[katie_7058]: 'auto',
			yalsifyStreak: null,
			yalsifyBirthday: ''
		},
		lucas_5578 => {
			void chrome.runtime.lastError
			lotte_4638 = lucas_5578.yalsifyBirthday || ''
			ward_4800 = lucas_5578[katie_7058] || 'auto'
			quinn_7363 = Number(lucas_5578.yalsifyStreak?.best) || 0
			willem_9847()
		}
	)
	chrome.storage.onChanged.addListener((luna_3359, pieter_3898) => {
		if (pieter_3898 !== 'local' || !(luna_3359[katie_7058] || luna_3359.yalsifyStreak || luna_3359.yalsifyBirthday)) return
		if (luna_3359.yalsifyBirthday) lotte_4638 = luna_3359.yalsifyBirthday.newValue || ''
		if (luna_3359[katie_7058]) ward_4800 = luna_3359[katie_7058].newValue || 'auto'
		if (luna_3359.yalsifyStreak) quinn_7363 = Number(luna_3359.yalsifyStreak.newValue?.best) || 0
		willem_9847()
	})
} catch (maya_8084) {}
function willem_9847() {
	document.querySelectorAll('.gp-rossi-fox, .gp-tour-fox, .gp-skin-prev').forEach(tessa_6067 => {
		tessa_6067.innerHTML = max_4664()
	})
	const seppe_2534 = document.getElementById(ruben_2271)
	const tim_7449 = document.getElementById(stijn_5359)?.shadowRoot?.querySelector('.fox')
	if (tim_7449) tim_7449.innerHTML = max_4664()
	const leon_2184 = seppe_2534?.shadowRoot?.querySelector('[data-acc]')
	if (leon_2184) leon_2184.innerHTML = roos_2403()
	olivia_4443(document)
}
function olivia_4443(ruben_5606) {
	const lucas_4850 = ruben_5606.querySelector('#milo_4942')
	if (!lucas_4850) return
	const emma_3569 = ruben_5606.querySelector('#roos_7342')
	if (emma_3569) {
		if (emma_3569.value !== lotte_4638) emma_3569.value = lotte_4638
		emma_3569.onchange = () =>
			chrome.storage.local.set({
				yalsifyBirthday: emma_3569.value || ''
			})
	}
	const rick_9956 = ruben_5606.querySelector('#wout_3558')
	if (rick_9956) {
		rick_9956.checked = kevin_7542
		rick_9956.onchange = () =>
			chrome.storage.local.set({
				[milo_6242]: rick_9956.checked
			})
	}
	const alex_8858 = ruben_5606.querySelector('#yannick_3439')
	if (alex_8858) alex_8858.innerHTML = max_4664()
	const robin_4838 = [
		{
			id: 'koen_4244',
			label: 'Automatisch',
			need: 0
		},
		{
			id: 'maarten_1487',
			label: 'Geen',
			need: 0
		},
		...pieter_7622
	]
	lucas_4850.replaceChildren(
		...robin_4838.map(pieter_3613 => {
			const noah_9623 = document.createElement('button')
			noah_9623.type = 'button'
			const maarten_1344 = quinn_7363 < pieter_3613.need
			noah_9623.className = 'gp-skin-opt' + (ward_4800 === pieter_3613.id ? ' on' : '')
			noah_9623.disabled = maarten_1344
			noah_9623.textContent = maarten_1344 ? `${pieter_3613.label} · 🔒 ${pieter_3613.need} dagen` : pieter_3613.label
			if (maarten_1344) noah_9623.title = `Haal een streak van ${pieter_3613.need} dagen om deze look vrij te spelen.`
			noah_9623.addEventListener('click', () =>
				chrome.storage.local.set({
					[katie_7058]: pieter_3613.id
				})
			)
			return noah_9623
		})
	)
}
const eli_7099 = [
	{
		target: null,
		title: 'Hey, ik ben Rossi',
		text: 'Ik loop met je langs alles wat je hier kunt aanpassen.'
	},
	{
		target: '.gp-tabs',
		title: 'Tabbladen',
		text: 'Bovenaan wissel je tussen Aanpassen, Rekenmachine, Notitieblok, Timer en de andere hulpmiddelen.'
	},
	{
		target: '#gp-panel-profiel .gp-av-row',
		title: 'Profielfoto',
		text: 'Kies een foto die Smartschool bij jouw naam toont. Alleen jij ziet dit.'
	},
	{
		target: '#gp-name',
		title: 'Naam',
		text: 'De naam die Yalsify en Smartschool bij jou tonen.'
	},
	{
		target: '#gp-panel-profiel .gp-color-row',
		title: 'Kleuren',
		text: 'Kies de kleur van de bovenbalk en de achtergrond van Smartschool.'
	},
	{
		target: '.gp-theme-library',
		title: "Thema's",
		text: 'Kies een klaar thema, of deel je eigen thema met een link.'
	},
	{
		target: '#gp-font-family',
		title: 'Lettertype',
		text: 'Verander het lettertype van Smartschool. Eronder zie je meteen een voorbeeld.'
	},
	{
		target: "[aria-labelledby='finn_8996']",
		title: 'Rossi',
		text: 'Kies hoe ik eruitzie. Met je streak speel je nieuwe looks vrij, en bij Automatisch pas ik me aan de datum aan.'
	},
	{
		target: "[aria-labelledby='lucas_7352']",
		title: 'Yalsify-menu',
		text: 'Bepaal welke onderdelen in het Yalsify-menu staan en in welke volgorde. Sleep de rijen om te verplaatsen.'
	},
	{
		target: '#gp-home-summary-visible',
		title: 'Samenvatting',
		text: 'Zet de Yalsify-samenvatting op de startpagina aan of uit.'
	},
	{
		target: '#gp-home-widget-order',
		title: 'Onderdelen van de samenvatting',
		text: 'Verberg onderdelen of verplaats ze, zoals het puntenoverzicht of de Pomodoro.'
	},
	{
		target: "[aria-labelledby='emma_5868']",
		title: 'Sneltoetsen',
		text: 'Stel je eigen toetscombinaties in om onderdelen snel te openen.'
	},
	{
		target: "[aria-labelledby='kevin_6766']",
		title: 'Back-up',
		text: 'Sla je instellingen op in een bestand, of zet ze terug op een andere computer.'
	},
	{
		target: '.gp-nav-settings',
		title: 'Navigatie',
		text: 'Pas de naam en plaats van de Yalsify-knop aan, het tabbladicoon en de namen van knoppen in de bovenbalk.'
	},
	{
		target: '.gp-bg-title',
		title: 'Achtergrond',
		text: 'Kies een standaardachtergrond of upload je eigen afbeelding. Bij een standaardachtergrond worden ook passende kleuren ingesteld.'
	},
	{
		target: '#gp-ft',
		title: 'Opslaan',
		text: 'Wijzigingen worden pas bewaard als je op Opslaan drukt. Met Annuleren gooi je ze weg en met Standaard herstellen zet je alles terug.'
	},
	{
		target: '#gp-x',
		title: 'Sluiten',
		text: 'Sluit het venster. Druk eerst op Opslaan, anders gaan je wijzigingen verloren.'
	},
	{
		target: null,
		title: 'Dat was het',
		text: 'Wil je me nog eens zien, klik dan op Rondleiding bovenaan.'
	}
]
let laura_7845 = null
function pieter_6528() {
	const tim_5188 = document.createElement('div')
	tim_5188.className = 'gp-rossi-strip'
	const sofia_1289 = document.createElement('div')
	sofia_1289.className = 'gp-rossi-fox'
	sofia_1289.title = 'Rossi'
	sofia_1289.setAttribute('aria-hidden', 'true')
	sofia_1289.innerHTML = max_4664()
	const jasmine_7737 = document.createElement('span')
	jasmine_7737.className = 'gp-rossi-text'
	tim_5188.append(sofia_1289, jasmine_7737)
	return tim_5188
}
function pieter_4965(vera_7177, fleur_5205, ines_7392 = false) {
	if (!vera_7177) return
	vera_7177.querySelector('.gp-rossi-text').textContent = fleur_5205
	vera_7177.querySelector('.gp-rossi-fox').classList.toggle('happy', Boolean(ines_7392))
}
function alex_5799(quinn_4874) {
	if (!quinn_4874 || quinn_4874.dataset.gpRossi === '1') return
	quinn_4874.dataset.gpRossi = '1'
	const rick_3480 = (lisa_7458, rick_3617) => {
		const lotte_5408 = new MutationObserver(rick_3617)
		lisa_7458.filter(Boolean).forEach(niels_8212 =>
			lotte_5408.observe(niels_8212, {
				childList: true,
				characterData: true,
				subtree: true,
				attributes: true,
				attributeFilter: ['hidden']
			})
		)
		rick_3617()
	}
	const robin_7176 = quinn_4874.querySelector('.gp-game-player')
	if (robin_7176) {
		const fleur_9971 = pieter_6528()
		pieter_4965(fleur_9971, 'Wil je je score op het scorebord? Log dan in. Offline spelen kan ook.')
		robin_7176.prepend(fleur_9971)
	}
	const leon_4765 = quinn_4874.querySelector('#laura_4798')
	if (leon_4765) {
		const willem_2789 = pieter_6528()
		pieter_4965(willem_2789, 'Druk op Opslaan voor je weggaat, anders ben je je notitie kwijt.')
		leon_4765.prepend(willem_2789)
	}
	const lisa_9614 = quinn_4874.querySelector('#nina_8367')
	if (lisa_9614) {
		const rick_1436 = pieter_6528()
		lisa_9614.prepend(rick_1436)
		const nina_9059 = lisa_9614.querySelector('#lars_3904')
		const mila_2713 = lisa_9614.querySelector('#ward_9610')
		const hans_3549 = lisa_9614.querySelector('#xander_7236')
		rick_3480([nina_9059, mila_2713, hans_3549], () => {
			const willem_6451 = parseInt(nina_9059?.textContent, 10) || 0
			if (willem_6451 === 0) return pieter_4965(rick_1436, 'Maak je eerste kaart. Eén vraag en één antwoord is genoeg.')
			if (mila_2713 && !mila_2713.hidden && hans_3549 && !hans_3549.hidden) return pieter_4965(rick_1436, 'Wist je het? Wees eerlijk, dat werkt het best.')
			if (mila_2713 && !mila_2713.hidden) return pieter_4965(rick_1436, 'Bedenk eerst het antwoord en toon het dan pas.')
			pieter_4965(
				rick_1436,
				willem_6451 >= 10
					? `Mooi, al ${willem_6451} kaarten. Tijd om te oefenen.`
					: `Je hebt ${willem_6451} ${willem_6451 === 1 ? 'kaart' : 'kaarten'}. Start met oefenen of maak er nog een.`,
				willem_6451 >= 10
			)
		})
	}
	const niels_7192 = quinn_4874.querySelector('#willem_4684 .gt-timer')
	if (niels_7192) {
		const tim_4740 = pieter_6528()
		niels_7192.prepend(tim_4740)
		const sofia_8889 = niels_7192.querySelector('#quinn_7366')
		const jelle_8388 = niels_7192.querySelector('#eli_6066')
		const ines_4448 = niels_7192.querySelector('#robin_3853')
		rick_3480([sofia_8889, jelle_8388, ines_4448], () => {
			const olivia_1518 = /pauzeren/i.test(jelle_8388?.textContent || '')
			const quinn_4454 = /pauze/i.test(sofia_8889?.textContent || '')
			const wout_2842 = parseInt(ines_4448?.textContent, 10) || 0
			if (/volgende fase/i.test(jelle_8388?.textContent || ''))
				return pieter_4965(tim_4740, 'Klaar, goed gedaan. Start de volgende fase als je er klaar voor bent.', true)
			if (olivia_1518 && quinn_4454) return pieter_4965(tim_4740, 'Pauze. Sta even op en drink wat water.', true)
			if (olivia_1518) return pieter_4965(tim_4740, 'Focus. Telefoon weg, ik hou de tijd bij.')
			if (wout_2842 > 0)
				return pieter_4965(tim_4740, `Je hebt al ${wout_2842} ${wout_2842 === 1 ? 'focusblok' : 'focusblokken'} gedaan. Nog eentje?`, wout_2842 >= 4)
			pieter_4965(tim_4740, 'Klaar om te beginnen? Zet alles weg en druk op Start.')
		})
	}
}
function emma_7912() {
	if (document.getElementById('ines_1480')) return
	const lotte_1677 = document.createElement('style')
	lotte_1677.id = 'ines_1480'
	lotte_1677.textContent = `
    #${ward_6923} { position:fixed;inset:0;z-index:2147483000;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #${ward_6923} .gp-tour-spot { position:fixed;border-radius:8px;box-shadow:0 0 0 9999px rgba(24,32,45,.55);transition:all .2s ease;pointer-events:none; }
    #${ward_6923} .gp-tour-card { position:fixed;width:min(340px,calc(100vw - 24px));padding:14px 16px 12px;border:1px solid #katie_7304;border-radius:8px;background:#yara_5242;color:#27323c;box-shadow:0 6px 24px rgba(0,0,0,.25); }
    #${ward_6923} .gp-tour-top { display:flex;align-items:center;gap:10px;margin-bottom:6px; }
    #${ward_6923} .gp-tour-fox { flex:none;width:44px;height:44px; }
    #${ward_6923} .gp-tour-fox svg { display:block;width:100%;height:100%; }
    #${ward_6923} .gp-tour-title { font-size:15px;font-weight:700; }
    #${ward_6923} .gp-tour-text { margin:0 0 12px;color:#4a5560; }
    #${ward_6923} .gp-tour-foot { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    #${ward_6923} .gp-tour-count { color:#707982;font-size:12px;white-space:nowrap; }
    #${ward_6923} .gp-tour-btns { display:flex;gap:6px; }
    #${ward_6923} button { height:32px;padding:0 12px;border:1px solid #aaron_2065;border-radius:6px;background:#yara_5242;color:#27323c;font:inherit;font-size:13px;font-weight:600;cursor:pointer; }
    #${ward_6923} button.gp-tour-next { border-color:#eva_7652;background:#eva_7652;color:#yara_5242; }
    #${ward_6923} button.gp-tour-skip { border-color:transparent;background:none;color:#707982; }
    #${ward_6923} button:focus-visible { outline:2px solid #245eaa;outline-offset:2px; }
    .gp-rossi-strip { display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:8px 12px;border:1px solid rgba(128,128,128,.28);border-radius:8px;background:rgba(128,128,128,.07);color:inherit;font-size:.78rem;line-height:1.4;text-align:left; }
    .gp-rossi-fox { flex:none;width:34px;height:34px; }
    .gp-rossi-fox svg { display:block;width:100%;height:100%; }
    .gp-rossi-fox.happy .eo { display:none; }
    .gp-rossi-fox.happy .eh { display:inline; }
    .gp-game-player > .gp-rossi-strip { margin-bottom:14px; }
    .gp-tour-trigger { height:26px;margin-right:8px;padding:0 10px;border:1px solid #ines_9520;border-radius:5px;background:#yara_5242;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gp-skin-row { display:flex;align-items:center;gap:14px; }
    .gp-skin-prev { width:64px;height:64px;flex:none; }
    .gp-skin-prev svg { display:block;width:100%;height:100%; }
    .gp-skin-opts { display:flex;flex-wrap:wrap;gap:6px; }
    .gp-skin-opt { height:28px;padding:0 10px;border:1px solid #ines_9520;border-radius:5px;background:#yara_5242;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gp-skin-opt.on { border-color:#315fbd;background:#jasmine_5715;color:#315fbd; }
    .gp-skin-opt:disabled { opacity:.55;cursor:default; }
    .gp-tour-trigger:hover,.gp-tour-trigger:focus-visible { border-color:#315fbd;background:#jasmine_5715;color:#315fbd;outline:none; }
    @media (prefers-reduced-motion:reduce) { #${ward_6923} .gp-tour-spot { transition:none; } }
  `
	document.head.appendChild(lotte_1677)
}
function eli_8250() {
	document.getElementById(ward_6923)?.remove()
	document.removeEventListener('keydown', bram_7652, true)
	window.removeEventListener('resize', ben_4088)
	laura_7845 = null
}
function bram_7652(lisa_5517) {
	if (!laura_7845) return
	if (lisa_5517.key === 'Escape') {
		lisa_5517.stopPropagation()
		eli_8250()
	} else if (lisa_5517.key === 'ArrowRight' || lisa_5517.key === 'Enter') {
		lisa_5517.preventDefault()
		lisa_5517.stopPropagation()
		jasmine_3494(1)
	} else if (lisa_5517.key === 'ArrowLeft') {
		lisa_5517.preventDefault()
		lisa_5517.stopPropagation()
		jasmine_3494(-1)
	}
}
function jasmine_3494(ines_4439) {
	if (!laura_7845) return
	const sofia_1043 = laura_7845.index + ines_4439
	if (sofia_1043 < 0) return
	if (sofia_1043 >= eli_7099.length) {
		eli_8250()
		return
	}
	laura_7845.index = sofia_1043
	ben_4088()
}
function ben_4088() {
	const sam_1161 = document.getElementById(ward_6923)
	const ben_4496 = document.getElementById(isa_3848)
	if (!laura_7845 || !sam_1161 || !ben_4496 || !ben_4496.classList.contains('gp-open')) {
		eli_8250()
		return
	}
	const olivia_5577 = eli_7099[laura_7845.index]
	const aaron_5149 = laura_7845.index === eli_7099.length - 1
	let roos_3324 = olivia_5577.target ? ben_4496.querySelector(olivia_5577.target) : null
	roos_3324?.scrollIntoView?.({
		block: 'center',
		inline: 'nearest'
	})
	let noah_8801 = roos_3324?.getBoundingClientRect()
	if (!noah_8801 || noah_8801.width < 2 || noah_8801.height < 2) {
		roos_3324 = null
		noah_8801 = null
	}
	const tim_7010 = sam_1161.querySelector('.gp-tour-spot')
	const bram_8923 = sam_1161.querySelector('.gp-tour-card')
	bram_8923.querySelector('.gp-tour-title').textContent = olivia_5577.title
	bram_8923.querySelector('.gp-tour-text').textContent = olivia_5577.text
	bram_8923.querySelector('.gp-tour-count').textContent = `${laura_7845.index + 1} / ${eli_7099.length}`
	bram_8923.querySelector('.gp-tour-prev').hidden = laura_7845.index === 0
	bram_8923.querySelector('.gp-tour-skip').hidden = aaron_5149
	bram_8923.querySelector('.gp-tour-next').textContent = aaron_5149 ? 'Sluiten' : laura_7845.index === 0 ? 'Ok' : 'Volgende'
	const roos_7686 = window.innerWidth
	const luna_5462 = window.innerHeight
	if (noah_8801) {
		const amber_2368 = 6
		const jules_3022 = Math.max(0, noah_8801.top - amber_2368)
		const pieter_4362 = Math.max(0, noah_8801.left - amber_2368)
		Object.assign(tim_7010.style, {
			top: jules_3022 + 'px',
			left: pieter_4362 + 'px',
			width: Math.min(roos_7686 - pieter_4362, noah_8801.width + amber_2368 * 2) + 'px',
			height: Math.min(luna_5462 * 0.6, luna_5462 - jules_3022, noah_8801.height + amber_2368 * 2) + 'px'
		})
	} else {
		Object.assign(tim_7010.style, {
			top: '50%',
			left: '50%',
			width: '0px',
			height: '0px'
		})
	}
	const katie_3979 = bram_8923.getBoundingClientRect()
	let hans_9765
	let zara_3273
	if (noah_8801) {
		const lisa_8257 = parseFloat(tim_7010.style.top)
		const max_4979 = lisa_8257 + parseFloat(tim_7010.style.height)
		hans_9765 = max_4979 + 12 + katie_3979.height <= luna_5462 - 8 ? max_4979 + 12 : lisa_8257 - katie_3979.height - 12
		if (hans_9765 < 8) hans_9765 = Math.max(8, luna_5462 - katie_3979.height - 16)
		zara_3273 = Math.min(Math.max(8, noah_8801.left + noah_8801.width / 2 - katie_3979.width / 2), roos_7686 - katie_3979.width - 8)
	} else {
		hans_9765 = Math.max(8, (luna_5462 - katie_3979.height) / 2)
		zara_3273 = Math.max(8, (roos_7686 - katie_3979.width) / 2)
	}
	bram_8923.style.top = Math.round(hans_9765) + 'px'
	bram_8923.style.left = Math.round(zara_3273) + 'px'
	bram_8923.querySelector('.gp-tour-next').focus({
		preventScroll: true
	})
}
function eva_4554() {
	const xander_7973 = document.getElementById(isa_3848)
	if (!xander_7973 || !xander_7973.classList.contains('gp-open')) return
	eli_8250()
	emma_7912()
	amber_4409(xander_7973, 'profiel')
	const sara_5262 = document.createElement('div')
	sara_5262.id = ward_6923
	sara_5262.setAttribute('role', 'dialog')
	sara_5262.setAttribute('aria-modal', 'true')
	sara_5262.setAttribute('aria-label', 'Rondleiding door Rossi')
	sara_5262.innerHTML = `
    <div class="gp-tour-spot"></div>
    <div class="gp-tour-card">
      <div class="gp-tour-top"><div class="gp-tour-fox">${max_4664()}</div><div class="gp-tour-title"></div></div>
      <p class="gp-tour-text"></p>
      <div class="gp-tour-foot">
        <span class="gp-tour-count"></span>
        <div class="gp-tour-btns">
          <button class="gp-tour-skip" type="button">Overslaan</button>
          <button class="gp-tour-prev" type="button">Vorige</button>
          <button class="gp-tour-next" type="button">Ok</button>
        </div>
      </div>
    </div>`
	sara_5262.querySelector('.gp-tour-skip').addEventListener('click', eli_8250)
	sara_5262.querySelector('.gp-tour-prev').addEventListener('click', () => jasmine_3494(-1))
	sara_5262.querySelector('.gp-tour-next').addEventListener('click', () => jasmine_3494(1))
	document.body.appendChild(sara_5262)
	laura_7845 = {
		index: 0
	}
	document.addEventListener('keydown', bram_7652, true)
	window.addEventListener('resize', ben_4088)
	ben_4088()
}
function rick_7056() {
	chrome.storage.local.get(
		{
			[stijn_1706]: false
		},
		katie_3771 => {
			void chrome.runtime.lastError
			if (katie_3771[stijn_1706]) return
			chrome.storage.local.set({
				[stijn_1706]: true
			})
			setTimeout(eva_4554, 700)
		}
	)
}
function alex_3700(sofia_6135) {
	const nina_5152 = document.getElementById(isa_3848)
	const maya_7201 = document.getElementById('katie_3633')
	if (!nina_5152) return
	clearTimeout(noah_6281)
	noah_6281 = null
	document.dispatchEvent(new Event('gg-gridgrades-close-window'))
	nina_5152.classList.remove('gp-out', 'gp-side-mode')
	maya_7201.classList.remove('gp-out')
	nina_5152.classList.add('gp-open')
	maya_7201.classList.add('gp-open')
	document.body.style.overflow = 'hidden'
	robin_7445()
	isa_1446()
	if (sofia_6135) amber_4409(nina_5152, sofia_6135)
	emma_7912()
	alex_5799(nina_5152)
	olivia_4443(nina_5152)
	if (!sofia_6135 || sofia_6135 === 'profiel') rick_7056()
}
function amber_4409(lucas_2594, milo_8362) {
	if (milo_8362 !== 'games') leon_3961()
	lucas_2594.querySelectorAll('.gp-tab').forEach(yvonne_6866 => {
		const bas_1051 = yvonne_6866.dataset.tab === milo_8362
		yvonne_6866.classList.toggle('gp-active', bas_1051)
		yvonne_6866.setAttribute('aria-selected', bas_1051 ? 'true' : 'false')
	})
	lucas_2594.querySelectorAll('.gp-panel').forEach(eli_8757 => eli_8757.classList.remove('gp-show'))
	lucas_2594.querySelector(`#vera_2980${milo_8362}`)?.classList.add('gp-show')
	if (milo_8362 === 'assistant') void bram_9777?.()
	if (milo_8362 === 'games' && !yannick_5674()) {
		window.setTimeout(() => lucas_2594.querySelector('#lucas_6244')?.focus(), 0)
	}
	const xander_3144 = lucas_2594.querySelector('.gp-hd-title')
	if (xander_3144) xander_3144.textContent = bram_7051.find(daan_5915 => daan_5915.tab === milo_8362)?.label || 'Yalsify'
	const stefan_5225 = lucas_2594.querySelector('#stijn_2057')
	if (stefan_5225) stefan_5225.style.display = milo_8362 === 'profiel' ? '' : 'none'
	const xander_4787 = lucas_2594.querySelector('#jasmine_5736')
	if (xander_4787) xander_4787.hidden = milo_8362 !== 'profiel'
}
function stijn_7260() {
	const ward_5096 = document.getElementById(isa_3848)
	const quinn_6484 = document.getElementById('katie_3633')
	if (!ward_5096 || !ward_5096.classList.contains('gp-open')) return
	leon_3961()
	clearTimeout(noah_6281)
	ward_5096.classList.add('gp-out')
	quinn_6484.classList.add('gp-out')
	noah_6281 = setTimeout(() => {
		ward_5096.classList.remove('gp-open', 'gp-out')
		quinn_6484.classList.remove('gp-open', 'gp-out')
		noah_6281 = null
		document.body.style.overflow = document.getElementById('jelle_7176')?.classList.contains('open') ? 'hidden' : ''
	}, 150)
}
function robin_7445() {
	chrome.storage.local.get(
		{
			[sofia_1069]: null
		},
		anouk_2894 => {
			const hans_9269 = anouk_2894[sofia_1069]
			const ward_7255 = maya_2313()
			const ines_2260 = hans_9269?.name ?? ward_7255.name ?? ''
			const victor_1531 = hans_9269?.photo ?? ward_7255.photo ?? ''
			katie_7260 = hans_9269?.backgroundImage || ''
			const pieter_2237 = hans_9269?.colors ?? {}
			const roos_5416 = hans_9269?.navigation || {}
			stijn_5630(hans_9269?.menuPrefs)
			maarten_4191(hans_9269?.homeWidgetPrefs)
			casper_4314 = eva_5799(hans_9269?.shortcuts)
			luna_1620()
			pieter_2315 = victor_1531
			const fleur_2206 = document.getElementById('sara_8299')
			if (fleur_2206) fleur_2206.value = ines_2260
			document.getElementById('casper_7127').value = niels_4082(pieter_2237.navigation) || rick_7369
			document.getElementById('pieter_9802').value = niels_4082(pieter_2237.background) || '#f6f7f8'
			const tessa_8769 = document.getElementById('zara_9792')
			tessa_8769.value = Object.hasOwn(seppe_5285, hans_9269?.fontFamily) ? hans_9269.fontFamily : 'system'
			isa_1446()
			const zara_8724 = document.getElementById('yannick_9761')
			if (zara_8724) zara_8724.checked = hans_9269?.homeSummaryVisible === true
			dylan_4330()
			const maya_1319 = Array.isArray(roos_5416.compactIcons)
				? roos_5416.compactIcons
				: roos_5416.compact === true
					? lisa_5292.map(bram_6563 => bram_6563.id)
					: []
			koen_4963 = Object.fromEntries(
				lisa_5292.map(jasmine_1362 => [
					jasmine_1362.id,
					lisa_5859.some(maya_9316 => maya_9316.id === roos_5416.icons?.[jasmine_1362.id]) ? roos_5416.icons[jasmine_1362.id] : jasmine_1362.id
				])
			)
			xander_8821 = Object.fromEntries(
				lisa_5292.map(niels_3500 => [niels_3500.id, eli_2332(roos_5416.customIcons?.[niels_3500.id])]).filter(([, katie_7337]) => katie_7337)
			)
			koen_9052()
			document.querySelectorAll('[data-gp-compact-nav]').forEach(roos_5552 => {
				roos_5552.checked = maya_1319.includes(roos_5552.dataset.gpCompactNav)
			})
			const amber_2083 = Array.isArray(roos_5416.hidden) ? roos_5416.hidden : []
			document.querySelectorAll('[data-gp-hide-nav]').forEach(milo_8437 => {
				milo_8437.checked = amber_2083.includes(milo_8437.dataset.gpHideNav)
			})
			const maarten_2774 = document.getElementById('kevin_7471')
			if (maarten_2774) {
				maarten_2774.value = bas_7105.includes(roos_5416.yalsifyPosition) ? roos_5416.yalsifyPosition : 'ga-naar'
			}
			const eli_9433 = document.getElementById('vera_6791')
			if (eli_9433) eli_9433.value = emma_5126(hans_9269?.menuTitle)
			const finn_8138 = document.getElementById('quinn_3345')
			if (finn_8138) finn_8138.value = mila_9781(hans_9269?.tabTitle)
			const dylan_4860 = document.getElementById('eli_8062')
			if (dylan_4860) dylan_4860.checked = hans_9269?.useYalsifyFavicon === true
			isa_2973 = pieter_3697(hans_9269?.faviconImage)
			noah_3875()
			aaron_7583(hans_9269?.menuTitle)
			document.querySelectorAll('[data-gp-rename-nav]').forEach(tim_4165 => {
				tim_4165.value = roos_5416.labels?.[tim_4165.dataset.gpRenameNav] || ''
			})
			olivia_2588()
			katie_6348()
		}
	)
}
function katie_6348() {
	const stefan_2389 = (document.getElementById('sara_8299')?.value || '').trim() || maya_2313().name || 'Jouw naam'
	const lisa_1569 =
		stefan_2389
			.split(/\s+/)
			.map(sofia_9978 => sofia_9978[0])
			.join('')
			.slice(0, 2)
			.toUpperCase() || '?'
	const eva_9530 = document.getElementById('bram_8829')
	if (eva_9530) {
		eva_9530.querySelector('.gp-av-img,.gp-av-init')?.remove()
		if (pieter_2315) {
			const hans_6273 = document.createElement('img')
			hans_6273.className = 'gp-av-img'
			hans_6273.src = pieter_2315
			hans_6273.alt = ''
			hans_6273.onerror = () => {
				hans_6273.remove()
				pieter_2315 = ''
				katie_6348()
			}
			eva_9530.prepend(hans_6273)
		} else {
			const lotte_2540 = document.createElement('div')
			lotte_2540.className = 'gp-av-init'
			lotte_2540.textContent = lisa_1569
			eva_9530.prepend(lotte_2540)
		}
	}
	const eli_1062 = document.getElementById('sara_4691')
	if (eli_1062) eli_1062.textContent = stefan_2389
	const yvonne_8664 = document.getElementById('nina_2337')
	const roos_6497 = document.getElementById('olivia_5506')
	if (yvonne_8664) yvonne_8664.textContent = stefan_2389
	if (roos_6497) {
		roos_6497.innerHTML = ''
		if (pieter_2315) {
			const eli_1559 = document.createElement('img')
			eli_1559.style.cssText = 'width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;'
			eli_1559.src = pieter_2315
			roos_6497.appendChild(eli_1559)
		} else {
			roos_6497.style.cssText =
				'width:40px;height:40px;border-radius:50%;background:#ddd;color:#555;display:flex;align-items:center;justify-content:center;font-size:.9rem;font-weight:700;flex-shrink:0;'
			roos_6497.textContent = lisa_1569
		}
	}
}
function maarten_7094(stefan_2665) {
	const emma_9554 = stefan_2665.target.files?.[0]
	if (!emma_9554) return
	const lisa_4546 = new FileReader()
	lisa_4546.onload = sara_7654 => {
		pieter_2315 = sara_7654.target.result
		katie_6348()
	}
	lisa_4546.readAsDataURL(emma_9554)
	stefan_2665.target.value = ''
}
function rick_1138(jules_1614) {
	const milo_5193 = jules_1614.target.files?.[0]
	jules_1614.target.value = ''
	if (!milo_5193) return
	if (!milo_5193.type.startsWith('image/')) {
		olivia_6081('Kies een afbeeldingsbestand.')
		return
	}
	const fleur_6144 = new FileReader()
	fleur_6144.onerror = () => olivia_6081('De afbeelding kon niet worden gelezen.')
	fleur_6144.onload = () => {
		const willem_6413 = new Image()
		willem_6413.onerror = () => olivia_6081('Deze afbeelding kan niet worden geopend.')
		willem_6413.onload = () => {
			const jasmine_5361 = Math.min(1, 1920 / Math.max(willem_6413.naturalWidth, willem_6413.naturalHeight))
			const bas_7461 = document.createElement('canvas')
			bas_7461.width = Math.max(1, Math.round(willem_6413.naturalWidth * jasmine_5361))
			bas_7461.height = Math.max(1, Math.round(willem_6413.naturalHeight * jasmine_5361))
			const ward_4149 = bas_7461.getContext('2d')
			if (!ward_4149) {
				olivia_6081('De afbeelding kon niet worden verwerkt.')
				return
			}
			ward_4149.fillStyle = '#fff'
			ward_4149.fillRect(0, 0, bas_7461.width, bas_7461.height)
			ward_4149.drawImage(willem_6413, 0, 0, bas_7461.width, bas_7461.height)
			katie_7260 = bas_7461.toDataURL('image/jpeg', 0.82)
			olivia_2588(milo_5193.name)
		}
		willem_6413.src = fleur_6144.result
	}
	fleur_6144.readAsDataURL(milo_5193)
}
function olivia_2588(koen_3341) {
	const ruben_2659 = document.getElementById('max_6651')
	const mila_9186 = yalsifyBackgroundPresets.find(lotte_4807 => lotte_4807.url === katie_7260)
	if (ruben_2659) ruben_2659.textContent = katie_7260 ? koen_3341 || mila_9186?.name || 'Afbeelding gekozen' : 'Geen afbeelding gekozen'
	yalsifyUpdateBackgroundPresetSelection(katie_7260)
}
function yalsifyRenderBackgroundPresets(root) {
	const grid = root.querySelector('.gp-bg-presets')
	if (!grid) return
	grid.replaceChildren()
	yalsifyBackgroundPresets.forEach(preset => {
		const button = document.createElement('button')
		button.type = 'button'
		button.className = 'gp-bg-preset'
		button.dataset.gpBackgroundPreset = preset.id
		button.setAttribute('aria-label', `${preset.name} achtergrond kiezen`)
		button.setAttribute('aria-pressed', 'false')
		button.style.backgroundImage = `url("${preset.url}")`
		button.style.backgroundPosition = 'center'
		button.style.backgroundSize = 'cover'
		const swatch = document.createElement('span')
		swatch.className = 'gp-bg-preset-swatch'
		swatch.style.backgroundColor = preset.navigation
		swatch.setAttribute('aria-hidden', 'true')
		const label = document.createElement('span')
		label.textContent = preset.name
		button.append(swatch, label)
		button.addEventListener('click', () => {
			katie_7260 = preset.url
			root.querySelector('#casper_7127').value = preset.navigation
			root.querySelector('#pieter_9802').value = preset.background
			olivia_2588(preset.name)
		})
		grid.appendChild(button)
	})
	yalsifyUpdateBackgroundPresetSelection(katie_7260)
}
function yalsifyUpdateBackgroundPresetSelection(image) {
	document.querySelectorAll('[data-gp-background-preset]').forEach(button => {
		const preset = yalsifyBackgroundPresets.find(item => item.id === button.dataset.gpBackgroundPreset)
		button.setAttribute('aria-pressed', String(Boolean(preset && preset.url === image)))
	})
}
function dylan_4330() {
	const mila_8502 = document.getElementById('stefan_2596')
	if (!mila_8502) return
	mila_8502.style.fontFamily = seppe_5285[document.getElementById('zara_9792').value] || ''
}
function isa_1446() {
	const eva_8410 = document.getElementById(isa_3848)
	if (!eva_8410) return
	const robin_5532 = wout_9173()
	eva_8410.querySelectorAll('[data-gp-smpp-theme-warning]').forEach(seppe_5703 => {
		seppe_5703.hidden = !robin_5532
	})
	const isa_7522 = ['#gp-nav-color', '#gp-page-color', '#gp-font-family']
	isa_7522.forEach(ben_2757 => {
		const daan_9231 = eva_8410.querySelector(ben_2757)
		if (daan_9231) daan_9231.disabled = robin_5532
	})
	eva_8410.querySelectorAll('[data-gp-theme]').forEach(noah_7725 => {
		noah_7725.disabled = robin_5532
	})
	eva_8410.querySelectorAll('[data-gp-compact-nav], [data-gp-nav-icon-open], [data-gp-hide-nav], [data-gp-background-preset], #ruben_2261, #lars_1815').forEach(daan_9003 => {
		daan_9003.disabled = robin_5532
	})
	eva_8410.querySelectorAll('.gp-background').forEach(eva_6047 => {
		eva_6047.classList.toggle('gp-theme-settings-disabled', robin_5532)
	})
	eva_8410.querySelectorAll('.gp-nav-control-group').forEach(fleur_5404 => {
		if (fleur_5404.querySelector('#casper_4435, [data-gp-compact-nav], [data-gp-hide-nav]')) {
			fleur_5404.classList.toggle('gp-theme-settings-disabled', robin_5532)
		}
	})
	eva_8410.querySelectorAll('.gp-color-row, .gp-theme-library, .gp-font-field').forEach(daan_4141 => {
		daan_4141.classList.toggle('gp-theme-settings-disabled', robin_5532)
	})
}
function vera_5142(lars_4796) {
	if (!lars_4796 || typeof lars_4796 !== 'object' || Array.isArray(lars_4796)) return null
	const jules_7206 = xander_8071 =>
		typeof xander_8071 === 'string' &&
		xander_8071.length < 3000000 &&
		(/^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/]+=*$/i.test(xander_8071) || Boolean(eli_2332(xander_8071)))
			? xander_8071
			: ''
	const tim_3265 = maya_7635 => (typeof maya_7635 === 'string' && /^#[0-9a-f]{6}$/i.test(maya_7635) ? maya_7635 : null)
	const eva_1061 = lars_4796.navigation && typeof lars_4796.navigation === 'object' ? lars_4796.navigation : {}
	const yannick_7624 = new Set(lisa_5292.map(jules_8051 => jules_8051.id))
	const luna_2464 = new Set(lisa_5859.map(lisa_9497 => lisa_9497.id))
	const maarten_3931 = new Set(eli_4045.map(tessa_3558 => tessa_3558.id))
	const seppe_7082 = {}
	eli_4045.forEach(zara_2524 => {
		const wout_3617 = lars_4796.navigation?.labels?.[zara_2524.id]
		if (typeof wout_3617 === 'string' && wout_3617.trim()) seppe_7082[zara_2524.id] = wout_3617.trim().slice(0, 40)
	})
	return {
		name: typeof lars_4796.name === 'string' ? lars_4796.name.slice(0, 60) : '',
		menuTitle: emma_5126(lars_4796.menuTitle),
		tabTitle: mila_9781(lars_4796.tabTitle),
		photo: jules_7206(lars_4796.photo),
		backgroundImage: yalsifyIsBackgroundImage(lars_4796.backgroundImage) ? lars_4796.backgroundImage : '',
		navigation: {
			compact: eva_1061.compact === true,
			compactIcons: Array.isArray(eva_1061.compactIcons) ? eva_1061.compactIcons.filter(robin_7298 => yannick_7624.has(robin_7298)) : [],
			icons: Object.fromEntries(
				lisa_5292.map(ward_9387 => [ward_9387.id, luna_2464.has(eva_1061.icons?.[ward_9387.id]) ? eva_1061.icons[ward_9387.id] : ward_9387.id])
			),
			customIcons: Object.fromEntries(
				lisa_5292.map(alex_8467 => [alex_8467.id, eli_2332(eva_1061.customIcons?.[alex_8467.id])]).filter(([, alex_3996]) => alex_3996)
			),
			hidden: Array.isArray(eva_1061.hidden) ? eva_1061.hidden.filter(wout_9694 => maarten_3931.has(wout_9694)) : [],
			labels: seppe_7082,
			yalsifyPosition: bas_7105.includes(eva_1061.yalsifyPosition) ? eva_1061.yalsifyPosition : 'ga-naar'
		},
		colors: {
			navigation: tim_3265(lars_4796.colors?.navigation) || rick_7369,
			background: tim_3265(lars_4796.colors?.background)
		},
		fontFamily: Object.hasOwn(seppe_5285, lars_4796.fontFamily) ? lars_4796.fontFamily : 'system',
		useYalsifyFavicon: lars_4796.useYalsifyFavicon === true,
		faviconImage: pieter_3697(lars_4796.faviconImage),
		homeSummaryVisible: lars_4796.homeSummaryVisible === true,
		homeWidgetPrefs: vera_3210(lars_4796.homeWidgetPrefs),
		menuPrefs: max_6197(lars_4796.menuPrefs),
		shortcuts: eva_5799(lars_4796.shortcuts)
	}
}
function anouk_7913(zoe_3198) {
	const jelle_3557 = zoe_3198.querySelector('#luna_9071')
	const zara_1818 = zoe_3198.querySelector('#alex_8675')
	const lucas_5803 = zoe_3198.querySelector('#milo_3617')
	const ruben_9569 = zoe_3198.querySelector('#isa_4494')
	const maya_8411 = [sofia_1069, seppe_6670, yara_2961, xander_6737, max_1831, yvonne_7131, ines_5330, 'yalsifyScorePreview']
	jelle_3557?.addEventListener('click', () => {
		chrome.storage.local.get(maya_8411, jules_4641 => {
			if (chrome.runtime.lastError) {
				ruben_9569.textContent = 'Back-up maken is niet gelukt.'
				return
			}
			const eli_7435 = {}
			maya_8411.forEach(hans_8608 => {
				if (Object.prototype.hasOwnProperty.call(jules_4641, hans_8608)) eli_7435[hans_8608] = jules_4641[hans_8608]
			})
			const laura_5089 = new Blob(
				[
					JSON.stringify(
						{
							format: 'yalsify-settings',
							version: 1,
							exportedAt: new Date().toISOString(),
							settings: eli_7435
						},
						null,
						2
					)
				],
				{
					type: 'application/json'
				}
			)
			const nina_7532 = URL.createObjectURL(laura_5089)
			const leon_7691 = document.createElement('a')
			leon_7691.href = nina_7532
			leon_7691.download = 'yalsify-back-up-' + new Date().toISOString().slice(0, 10) + '.json'
			leon_7691.click()
			setTimeout(() => URL.revokeObjectURL(nina_7532), 1000)
			ruben_9569.textContent = 'Back-up geëxporteerd. Chat-aanmeldgegevens zijn niet opgenomen.'
		})
	})
	zara_1818?.addEventListener('click', () => lucas_5803?.click())
	lucas_5803?.addEventListener('change', async () => {
		const hans_8213 = lucas_5803.files?.[0]
		lucas_5803.value = ''
		if (!hans_8213) return
		if (hans_8213.size > 10000000) {
			ruben_9569.textContent = 'Dit back-upbestand is groter dan 10 MB.'
			return
		}
		try {
			const finn_4267 = JSON.parse(await hans_8213.text())
			if (
				finn_4267?.format !== 'yalsify-settings' ||
				finn_4267?.version !== 1 ||
				!finn_4267.settings ||
				typeof finn_4267.settings !== 'object' ||
				Array.isArray(finn_4267.settings)
			) {
				throw new Error('Dit is geen ondersteunde Yalsify-back-up.')
			}
			const niels_7016 = finn_4267.settings
			const bas_1675 = {}
			if (Object.prototype.hasOwnProperty.call(niels_7016, sofia_1069)) {
				const mila_6588 = vera_5142(niels_7016[sofia_1069])
				if (mila_6588) bas_1675[sofia_1069] = mila_6588
			}
			if (Object.prototype.hasOwnProperty.call(niels_7016, seppe_6670) && Array.isArray(niels_7016[seppe_6670])) {
				const eva_1320 = new Set(bram_7051.map(anouk_6096 => anouk_6096.tab))
				bas_1675[seppe_6670] = [...new Set(niels_7016[seppe_6670].filter(seppe_1806 => eva_1320.has(seppe_1806)))]
			}
			if (Object.prototype.hasOwnProperty.call(niels_7016, yara_2961) && typeof niels_7016[yara_2961] === 'string') {
				bas_1675[yara_2961] = niels_7016[yara_2961].slice(0, 50000)
			}
			if (Object.prototype.hasOwnProperty.call(niels_7016, xander_6737)) {
				bas_1675[xander_6737] = robin_7434(niels_7016[xander_6737])
			}
			if (Object.prototype.hasOwnProperty.call(niels_7016, max_1831) && Array.isArray(niels_7016[max_1831])) {
				bas_1675[max_1831] = [...new Set(niels_7016[max_1831].filter(robin_4280 => typeof robin_4280 === 'string').slice(0, 100))]
			}
			if (Object.prototype.hasOwnProperty.call(niels_7016, yvonne_7131)) bas_1675[yvonne_7131] = finn_8573(niels_7016[yvonne_7131])
			if (Object.prototype.hasOwnProperty.call(niels_7016, ines_5330)) bas_1675[ines_5330] = stijn_4020(niels_7016[ines_5330])
			if (Object.prototype.hasOwnProperty.call(niels_7016, 'yalsifyScorePreview') && ['actual', '100', '0'].includes(niels_7016.yalsifyScorePreview)) {
				bas_1675.yalsifyScorePreview = niels_7016.yalsifyScorePreview
			}
			if (!Object.keys(bas_1675).length) throw new Error('Er zijn geen herkenbare instellingen in dit bestand.')
			if (!confirm('De instellingen op dit apparaat worden vervangen door de instellingen uit de back-up. Doorgaan?')) return
			chrome.storage.local.set(bas_1675, () => {
				if (chrome.runtime.lastError) {
					ruben_9569.textContent = 'Herstellen is niet gelukt.'
					return
				}
				if (bas_1675[max_1831]) quinn_7564 = bas_1675[max_1831]
				ruben_9569.textContent = 'Instellingen hersteld.'
			})
		} catch (lotte_9414) {
			ruben_9569.textContent = lotte_9414?.message || 'Het back-upbestand kon niet worden gelezen.'
		}
	})
}
function jules_2328() {
	const victor_1429 = (document.getElementById('sara_8299')?.value || '').trim()
	const ben_9791 = [...document.querySelectorAll('[data-gp-compact-nav]:checked')].map(stijn_2594 => stijn_2594.dataset.gpCompactNav)
	const rick_9528 = {
		name: victor_1429,
		useYalsifyFavicon: document.getElementById('eli_8062')?.checked === true,
		faviconImage: isa_2973,
		menuTitle: emma_5126(document.getElementById('vera_6791')?.value),
		tabTitle: mila_9781(document.getElementById('quinn_3345')?.value),
		photo: pieter_2315,
		backgroundImage: katie_7260,
		navigation: {
			compactIcons: ben_9791,
			compact: ben_9791.length === lisa_5292.length,
			icons: {
				...koen_4963
			},
			customIcons: {
				...xander_8821
			},
			hidden: [...document.querySelectorAll('[data-gp-hide-nav]:checked')].map(willem_3657 => willem_3657.dataset.gpHideNav),
			labels: Object.fromEntries(
				[...document.querySelectorAll('[data-gp-rename-nav]')]
					.map(jules_5862 => [jules_5862.dataset.gpRenameNav, jules_5862.value.trim().slice(0, 40)])
					.filter(([, olivia_6916]) => olivia_6916)
			),
			yalsifyPosition: document.getElementById('kevin_7471')?.value || 'ga-naar'
		},
		colors: {
			navigation: document.getElementById('casper_7127').value,
			background: document.getElementById('pieter_9802').value
		},
		fontFamily: document.getElementById('zara_9792').value,
		homeSummaryVisible: document.getElementById('yannick_9761')?.checked !== false,
		homeWidgetPrefs: sam_1650(),
		menuPrefs: leon_3599(),
		shortcuts: casper_4314
	}
	chrome.storage.local.set(
		{
			[sofia_1069]: rick_9528
		},
		() => {
			if (chrome.runtime.lastError) {
				olivia_6081('Opslaan is niet gelukt. Probeer een kleinere afbeelding.')
				return
			}
			bram_8949(rick_9528)
			stijn_7260()
			olivia_6081('Profiel opgeslagen')
		}
	)
}
function dylan_5771() {
	if (!confirm('Alle Yalsify-profielaanpassingen terugzetten naar de standaard?')) return
	const daan_1747 = {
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
			navigation: rick_7369,
			background: null
		},
		fontFamily: 'system',
		homeSummaryVisible: false,
		homeWidgetPrefs: quinn_9139(),
		menuPrefs: maya_4990(),
		shortcuts: JSON.parse(JSON.stringify(sam_9556))
	}
	chrome.storage.local.set(
		{
			[sofia_1069]: daan_1747
		},
		() => {
			if (chrome.runtime.lastError) {
				olivia_6081('Herstellen naar standaard is niet gelukt.')
				return
			}
			bram_8949(daan_1747)
			koen_4963 = {
				start: 'start',
				berichten: 'berichten'
			}
			xander_8821 = {}
			koen_9052()
			const eli_7355 = document.querySelector(".smsc-top-bar,.smsc-top,#olivia_2716,.smsc-header,header,[role='banner'],.topnav") || document.body
			const zara_4651 = victor_2256(eli_7355)
			pieter_2315 = ''
			katie_7260 = ''
			const sam_1544 = document.getElementById('sara_8299')
			if (sam_1544) sam_1544.value = zara_4651?.textContent.trim() || ''
			const ward_7460 = document.getElementById('vera_6791')
			if (ward_7460) ward_7460.value = 'Yalsify'
			const eva_6141 = document.getElementById('quinn_3345')
			if (eva_6141) eva_6141.value = ''
			const quinn_3515 = document.getElementById('eli_8062')
			if (quinn_3515) quinn_3515.checked = false
			isa_2973 = ''
			noah_3875()
			document.getElementById('casper_7127').value = rick_7369
			document.getElementById('pieter_9802').value = '#f6f7f8'
			document.getElementById('zara_9792').value = 'system'
			const leon_4707 = document.getElementById('yannick_9761')
			if (leon_4707) leon_4707.checked = false
			dylan_4330()
			document.querySelectorAll('[data-gp-compact-nav]').forEach(sofia_5438 => {
				sofia_5438.checked = false
			})
			document.querySelectorAll('[data-gp-hide-nav]').forEach(thomas_7094 => {
				thomas_7094.checked = false
			})
			document.querySelectorAll('[data-gp-rename-nav]').forEach(leon_2987 => {
				leon_2987.value = ''
			})
			const seppe_8800 = document.getElementById('kevin_7471')
			if (seppe_8800) seppe_8800.value = 'ga-naar'
			olivia_2588()
			katie_6348()
			olivia_6081('Yalsify-aanpassingen teruggezet naar standaard')
		}
	)
}
function pieter_3697(kevin_5942) {
	return typeof kevin_5942 === 'string' && kevin_5942.length <= 150000 && /^data:image\/png;base64,[a-z0-9+/]+=*$/i.test(kevin_5942) ? kevin_5942 : ''
}
function noah_3875() {
	const yvonne_5376 = document.getElementById('dylan_8487')
	const thomas_1221 = document.getElementById('isa_1095')
	const amber_1311 = document.getElementById('emma_5239')
	if (yvonne_5376) {
		yvonne_5376.hidden = !isa_2973
		if (isa_2973) yvonne_5376.src = isa_2973
		else yvonne_5376.removeAttribute('src')
	}
	if (thomas_1221) thomas_1221.hidden = !isa_2973
	if (amber_1311) amber_1311.textContent = isa_2973 ? 'Eigen favicon gekozen' : 'Geen eigen favicon'
}
function eva_4115(eva_3680) {
	const ben_6918 = eva_3680.currentTarget
	const alex_2224 = ben_6918.files?.[0]
	ben_6918.value = ''
	if (!alex_2224) return
	if (!/^image\/(?:png|jpeg|webp)$/.test(alex_2224.type) || alex_2224.size > 2_000_000) {
		olivia_6081('Kies een PNG-, JPG- of WebP-afbeelding van maximaal 2 MB.')
		return
	}
	const lucas_2182 = new FileReader()
	lucas_2182.onerror = () => olivia_6081('De favicon kon niet worden gelezen.')
	lucas_2182.onload = () => {
		const seppe_3960 = new Image()
		seppe_3960.onerror = () => olivia_6081('Deze favicon kan niet worden geopend.')
		seppe_3960.onload = () => {
			if (
				seppe_3960.naturalWidth < 1 ||
				seppe_3960.naturalHeight < 1 ||
				seppe_3960.naturalWidth > 4096 ||
				seppe_3960.naturalHeight > 4096 ||
				seppe_3960.naturalWidth * seppe_3960.naturalHeight > 16_777_216
			) {
				olivia_6081('De favicon-afmetingen zijn te groot.')
				return
			}
			const mila_7801 = document.createElement('canvas')
			mila_7801.width = 64
			mila_7801.height = 64
			const noah_5904 = mila_7801.getContext('2d')
			if (!noah_5904) {
				olivia_6081('De favicon kon niet worden verwerkt.')
				return
			}
			const seppe_7873 = Math.min(64 / seppe_3960.naturalWidth, 64 / seppe_3960.naturalHeight)
			const daan_3314 = Math.max(1, Math.round(seppe_3960.naturalWidth * seppe_7873))
			const casper_7506 = Math.max(1, Math.round(seppe_3960.naturalHeight * seppe_7873))
			noah_5904.drawImage(seppe_3960, (64 - daan_3314) / 2, (64 - casper_7506) / 2, daan_3314, casper_7506)
			const eli_7234 = pieter_3697(mila_7801.toDataURL('image/png'))
			if (!eli_7234) {
				olivia_6081('De verwerkte favicon is te groot om op te slaan.')
				return
			}
			isa_2973 = eli_7234
			noah_3875()
		}
		seppe_3960.src = lucas_2182.result
	}
	lucas_2182.readAsDataURL(alex_2224)
}
function tessa_5984(max_7070, xander_3681) {
	const yannick_2168 = 'gg-yalsify-favicon-override'
	const milo_1816 = pieter_3697(xander_3681)
	const noah_6742 = milo_1816 || (max_7070 ? `${chrome.runtime.getURL('images/icon_48.png')}?v=1` : '')
	const sofia_3477 = document.querySelectorAll('link[rel~="icon"]')
	if (!noah_6742) {
		olivia_6969?.disconnect()
		olivia_6969 = null
		sofia_3477.forEach(nina_4440 => {
			if (nina_4440.id === yannick_2168) {
				nina_4440.remove()
				return
			}
			if (!ward_1673.has(nina_4440)) return
			const max_4155 = ward_1673.get(nina_4440)
			if (max_4155 === null) nina_4440.removeAttribute('href')
			else nina_4440.setAttribute('href', max_4155)
			ward_1673.delete(nina_4440)
		})
		return
	}
	if (!document.head) return
	const laura_1177 = () => {
		document.querySelectorAll('link[rel~="icon"]').forEach(laura_7667 => {
			if (laura_7667.id === yannick_2168) return
			if (!ward_1673.has(laura_7667)) ward_1673.set(laura_7667, laura_7667.getAttribute('href'))
			if (laura_7667.getAttribute('href') !== noah_6742) laura_7667.setAttribute('href', noah_6742)
		})
		let laura_9286 = document.getElementById(yannick_2168)
		if (!laura_9286) {
			const victor_1790 = document.createElement('link')
			victor_1790.id = yannick_2168
			victor_1790.rel = 'icon'
			victor_1790.type = 'image/png'
			victor_1790.sizes = '48x48'
			victor_1790.href = noah_6742
			document.head.appendChild(victor_1790)
		} else if (laura_9286.getAttribute('href') !== noah_6742) {
			laura_9286.href = noah_6742
		}
	}
	laura_1177()
	if (!olivia_6969) {
		olivia_6969 = new MutationObserver(laura_1177)
		olivia_6969.observe(document.head, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['href', 'rel']
		})
	}
}
function mila_9781(finn_6488) {
	return typeof finn_6488 === 'string'
		? finn_6488
				.replace(/[\u0000-\u001f\u007f]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 60)
		: ''
}
function tim_6289(fleur_3732) {
	const victor_8872 = mila_9781(fleur_3732)
	if (!victor_8872) {
		laura_6935?.disconnect()
		laura_6935 = null
		if (noah_7661 !== null) document.title = noah_7661
		noah_7661 = null
		yannick_8711 = ''
		return
	}
	if (noah_7661 === null) noah_7661 = document.title
	yannick_8711 = victor_8872
	if (document.title !== victor_8872) document.title = victor_8872
	if (!laura_6935 && document.head) {
		laura_6935 = new MutationObserver(() => {
			if (document.title === yannick_8711) return
			noah_7661 = document.title
			document.title = yannick_8711
		})
		laura_6935.observe(document.head, {
			childList: true,
			subtree: true,
			characterData: true
		})
	}
}
function wout_9173() {
	return Boolean(document.body?.classList.contains('gg-smpp'))
}
function thomas_8118() {
	const kevin_8240 = wout_9173()
	if (kevin_8240 === ines_2373) return
	const robin_4399 = ines_2373
	ines_2373 = kevin_8240
	daan_5655()
	isa_1446()
	if (kevin_8240) {
		;['gg-profile-colors', 'gg-profile-font', 'gg-profile-background'].forEach(maarten_4482 => document.getElementById(maarten_4482)?.remove())
		bas_4207(aaron_4647)
	} else if (robin_4399 === true) {
		anouk_3471(anouk_4585)
		bas_2818(maya_7861)
		lotte_7116(quinn_3076)
		bas_4207(aaron_4647)
	}
}
function luna_8248() {
	if (!document.body || victor_5199) return
	victor_5199 = new MutationObserver(thomas_8118)
	victor_5199.observe(document.body, {
		attributes: true,
		attributeFilter: ['class']
	})
	thomas_8118()
}
function bram_8949({
	name: yannick_8798,
	menuTitle: daan_7527,
	tabTitle: willem_2552,
	useYalsifyFavicon: wout_1594,
	faviconImage: laura_3010,
	photo: isa_5501,
	backgroundImage: isa_7177,
	colors: olivia_2960,
	navigation: victor_1083,
	fontFamily: victor_5235,
	menuPrefs: jules_5293,
	shortcuts: yvonne_4816,
	homeSummaryVisible: aaron_3968,
	homeWidgetPrefs: sara_5227
}) {
	anouk_4585 = olivia_2960
	quinn_3076 = victor_5235
	maya_7861 = isa_7177
	luna_8248()
	casper_4314 = eva_5799(yvonne_4816)
	luna_1620()
	stijn_5630(jules_5293)
	aaron_7583(daan_7527)
	tim_6289(willem_2552)
	maarten_4191(sara_5227)
	anouk_3471(olivia_2960)
	tessa_5984(wout_1594 === true, laura_3010)
	bas_2818(isa_7177)
	bas_4207(victor_1083)
	lotte_7116(victor_5235)
	fleur_6892(aaron_3968 !== false)
	katie_2827 = typeof isa_5501 === 'string' ? isa_5501 : ''
	const zara_2479 = document.querySelector(".smsc-top-bar,.smsc-top,#olivia_2716,.smsc-header,header,[role='banner'],.topnav") || document.body
	const dylan_4716 = victor_2256(zara_2479)
	if (dylan_4716) {
		if (!dylan_4716.dataset.ggOrig) dylan_4716.dataset.ggOrig = dylan_4716.textContent.trim()
		const max_3958 = yannick_8798 || dylan_4716.dataset.ggOrig
		if (dylan_4716.textContent !== max_3958) dylan_4716.textContent = max_3958
	}
	noah_6551(isa_5501)
}
function noah_6551(stefan_2254) {
	const wout_3544 = fleur_8315()
	wout_3544.forEach(hans_2710 => willem_1483.add(hans_2710))
	for (const ruben_2408 of [...willem_1483]) {
		if (!ruben_2408.isConnected) {
			willem_1483.delete(ruben_2408)
			continue
		}
		if (!ruben_2408.dataset.ggOrig) ruben_2408.dataset.ggOrig = ruben_2408.src
		const kevin_4680 = stefan_2254 || ruben_2408.dataset.ggOrig
		if (ruben_2408.src !== kevin_4680) ruben_2408.src = kevin_4680
	}
}
function seppe_6592() {
	document.querySelectorAll('[data-gg-nav-hidden]').forEach(victor_1176 => {
		victor_1176.removeAttribute('data-gg-nav-hidden')
	})
	document.querySelectorAll('[data-gg-compact-nav]').forEach(emma_9029 => {
		const rick_4379 = emma_9029.dataset.ggCompactAriaLabel || ''
		if (rick_4379) emma_9029.setAttribute('aria-label', rick_4379)
		else emma_9029.removeAttribute('aria-label')
		emma_9029.removeAttribute('data-gg-compact-nav')
		delete emma_9029.dataset.ggCompactAriaLabel
	})
	document.querySelectorAll('.gg-smartschool-nav-icon').forEach(niels_8855 => niels_8855.remove())
}
function jasmine_7739(bas_3527) {
	const katie_8603 = bas_3527.toLocaleLowerCase().trim()
	if (/^(start|startpagina|home)(\s|$)/.test(katie_8603)) return 'start'
	if (/^(berichten|messages|mail|e-mail|inbox)(\s|$)/.test(katie_8603)) return 'berichten'
	return ''
}
function thomas_1066(tim_6937) {
	return (tim_6937.innerText || tim_6937.textContent || tim_6937.getAttribute('aria-label') || tim_6937.getAttribute('title') || '')
		.replace(/\s+/g, ' ')
		.trim()
}
function maya_1327(kevin_9717) {
	const robin_8997 = kevin_9717.toLocaleLowerCase().trim()
	return eli_4045.find(ben_1896 => ben_1896.match.some(yara_7453 => robin_8997 === yara_7453 || robin_8997.startsWith(`${yara_7453} `)))
}
function tessa_9635(thomas_9741, mila_5553) {
	const mila_4709 = document.createTreeWalker(thomas_9741, NodeFilter.SHOW_TEXT)
	let fleur_3522
	while ((fleur_3522 = mila_4709.nextNode())) {
		if (!fleur_3522.textContent.trim()) continue
		fleur_3522.textContent = mila_5553
		return
	}
	thomas_9741.appendChild(document.createTextNode(mila_5553))
}
function alex_4925(jules_6223, yvonne_3187) {
	let mila_9696 = jules_6223
	while (mila_9696.parentElement && mila_9696.parentElement !== yvonne_3187) mila_9696 = mila_9696.parentElement
	return mila_9696.parentElement === yvonne_3187 ? mila_9696 : jules_6223
}
function eli_2332(ward_6926) {
	const isa_9196 = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(ward_6926 || '')
	const jules_9677 =
		typeof ward_6926 === 'string' &&
		/^https:\/\/ckyesuxrwsavqmqverdb\.supabase\.co\/storage\/v1\/object\/public\/yalsify-chat-emoji\/[0-9a-f-]{36}\.(?:png|jpg|gif|webp)$/i.test(ward_6926)
	return typeof ward_6926 === 'string' && ward_6926.length <= 150000 && (isa_9196 || jules_9677) ? ward_6926 : ''
}
function koen_9052() {
	document.querySelectorAll('[data-gp-nav-icon-preview]').forEach(amber_8124 => {
		const finn_4308 = amber_8124.dataset.gpNavIconPreview
		const anouk_7803 = xander_8821[finn_4308]
		if (anouk_7803) {
			const jules_2815 = document.createElement('img')
			jules_2815.src = anouk_7803
			jules_2815.alt = ''
			amber_8124.replaceChildren(jules_2815)
		} else {
			const willem_2658 = lisa_5859.find(zara_1122 => zara_1122.id === koen_4963[finn_4308])
			amber_8124.innerHTML = willem_2658?.svg || maya_9114[finn_4308]
		}
	})
}
function victor_2591(tim_2172) {
	const fleur_9888 = document.createElement('div')
	fleur_9888.className = 'gp-nav-icon-backdrop'
	fleur_9888.hidden = true
	fleur_9888.innerHTML = `
    <section class="gp-nav-icon-dialog" role="dialog" aria-modal="true" aria-labelledby="wout_7772">
      <div class="gp-nav-icon-head">
        <div class="gp-nav-icon-current-wrap"><span class="gp-nav-icon-current" aria-hidden="true"></span><div class="gp-nav-icon-title"><strong id="wout_7772">Icoon voor Start</strong><span>Kies uit de bibliotheek</span></div></div>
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
	tim_2172.appendChild(fleur_9888)
	const stijn_3745 = fleur_9888.querySelector('#wout_7772')
	const robin_3017 = fleur_9888.querySelector('.gp-nav-icon-current')
	const lotte_2699 = fleur_9888.querySelector('.gp-nav-icon-grid')
	const stijn_2691 = fleur_9888.querySelector("input[type='file']")
	const tessa_4178 = fleur_9888.querySelector('.gp-nav-icon-community')
	const eli_7031 = fleur_9888.querySelector('.gp-nav-icon-status')
	let yannick_7429 = 'start'
	let thomas_2583 = []
	let zoe_7200 = false
	let eli_3991 = false
	let hans_5022 = false
	const vera_8524 = () => {
		fleur_9888.hidden = true
		yannick_7429 = 'start'
	}
	const pieter_4729 = () => {
		const aaron_7815 = lisa_5292.find(milo_5507 => milo_5507.id === yannick_7429)
		stijn_3745.textContent = `Icoon voor ${aaron_7815?.label || 'navigatie'}`
		robin_3017.replaceChildren()
		const noah_5347 = xander_8821[yannick_7429]
		if (noah_5347) {
			const fleur_5202 = document.createElement('img')
			fleur_5202.src = noah_5347
			fleur_5202.alt = ''
			robin_3017.appendChild(fleur_5202)
		} else {
			const sam_1939 = lisa_5859.find(dylan_4240 => dylan_4240.id === koen_4963[yannick_7429])
			robin_3017.innerHTML = sam_1939?.svg || maya_9114[yannick_7429]
		}
		lotte_2699.replaceChildren()
		lisa_5859.forEach(jasmine_6157 => {
			const yara_9613 = document.createElement('button')
			yara_9613.type = 'button'
			yara_9613.className = 'gp-nav-icon-choice'
			yara_9613.setAttribute('aria-pressed', String(koen_4963[yannick_7429] === jasmine_6157.id && !xander_8821[yannick_7429]))
			const kevin_4628 = document.createElement('span')
			kevin_4628.className = 'gp-nav-icon-choice-mark'
			kevin_4628.innerHTML = jasmine_6157.svg
			const leon_1438 = document.createElement('span')
			leon_1438.textContent = jasmine_6157.label
			yara_9613.append(kevin_4628, leon_1438)
			yara_9613.addEventListener('click', () => {
				koen_4963[yannick_7429] = jasmine_6157.id
				delete xander_8821[yannick_7429]
				koen_9052()
				pieter_4729()
			})
			lotte_2699.appendChild(yara_9613)
		})
		if (xander_8821[yannick_7429]) {
			const hans_7633 = document.createElement('button')
			hans_7633.type = 'button'
			hans_7633.className = 'gp-nav-icon-choice'
			hans_7633.setAttribute('aria-pressed', 'true')
			const yannick_1200 = document.createElement('span')
			yannick_1200.className = 'gp-nav-icon-choice-mark'
			const yannick_2607 = document.createElement('img')
			yannick_2607.src = xander_8821[yannick_7429]
			yannick_2607.alt = ''
			yannick_1200.appendChild(yannick_2607)
			const laura_6643 = document.createElement('span')
			laura_6643.textContent = 'Eigen'
			hans_7633.append(yannick_1200, laura_6643)
			hans_7633.addEventListener('click', pieter_4729)
			lotte_2699.appendChild(hans_7633)
		}
		tessa_4178.textContent = hans_5022 ? 'Standaardiconen' : 'Community-iconen'
		eli_7031.hidden = !hans_5022
		if (hans_5022) {
			lotte_2699.replaceChildren()
			thomas_2583.forEach(victor_8644 => {
				const laura_2113 = document.createElement('button')
				laura_2113.type = 'button'
				laura_2113.className = 'gp-nav-icon-choice'
				laura_2113.setAttribute('aria-pressed', String(xander_8821[yannick_7429] === victor_8644.image_url))
				const eli_5791 = document.createElement('span')
				eli_5791.className = 'gp-nav-icon-choice-mark'
				const daan_6096 = document.createElement('img')
				daan_6096.src = victor_8644.image_url
				daan_6096.alt = ''
				eli_5791.appendChild(daan_6096)
				const ines_7999 = document.createElement('span')
				ines_7999.textContent = victor_8644.name
				laura_2113.append(eli_5791, ines_7999)
				laura_2113.addEventListener('click', () => {
					koen_4963[yannick_7429] = 'custom'
					xander_8821[yannick_7429] = victor_8644.image_url
					koen_9052()
					pieter_4729()
				})
				lotte_2699.appendChild(laura_2113)
			})
			if (!eli_3991 && !eli_7031.textContent.startsWith('Community-iconen laden mislukt:')) {
				eli_7031.textContent = zoe_7200
					? thomas_2583.length
						? ''
						: 'Er zijn nog geen community-iconen.'
					: 'Klik op Community-iconen om de gedeelde iconen te laden.'
			}
		}
	}
	tim_2172.querySelectorAll('[data-gp-nav-icon-open]').forEach(eva_2600 => {
		eva_2600.addEventListener('click', () => {
			yannick_7429 = eva_2600.dataset.gpNavIconOpen
			pieter_4729()
			fleur_9888.hidden = false
			fleur_9888.querySelector('.gp-nav-icon-close').focus()
		})
	})
	fleur_9888.querySelector('.gp-nav-icon-close').addEventListener('click', vera_8524)
	tessa_4178.addEventListener('click', () => {
		hans_5022 = !hans_5022
		if (hans_5022 && !zoe_7200 && !eli_3991) {
			eli_3991 = true
			eli_7031.hidden = false
			eli_7031.textContent = 'Community-iconen laden…'
			sara_3601('community-icons')
				.then(mila_7036 => {
					thomas_2583 = Array.isArray(mila_7036)
						? mila_7036.filter(
								jelle_8398 =>
									jelle_8398 && typeof jelle_8398.name === 'string' && typeof jelle_8398.image_url === 'string' && eli_2332(jelle_8398.image_url)
							)
						: []
					zoe_7200 = true
				})
				.catch(casper_5390 => {
					eli_7031.textContent = `Community-iconen laden mislukt: ${casper_5390.message}`
				})
				.finally(() => {
					eli_3991 = false
					pieter_4729()
				})
		}
		pieter_4729()
	})
	fleur_9888.querySelector('.gp-nav-icon-reset').addEventListener('click', () => {
		koen_4963[yannick_7429] = yannick_7429
		delete xander_8821[yannick_7429]
		koen_9052()
		pieter_4729()
	})
	fleur_9888.addEventListener('click', yvonne_5635 => {
		if (yvonne_5635.target === fleur_9888) vera_8524()
	})
	fleur_9888.addEventListener('keydown', max_5670 => {
		if (max_5670.key === 'Escape') {
			max_5670.stopPropagation()
			vera_8524()
		}
	})
	stijn_2691.addEventListener('change', () => {
		const tessa_4473 = stijn_2691.files?.[0]
		stijn_2691.value = ''
		if (!tessa_4473) return
		if (!/^image\/(?:png|jpeg|webp|gif)$/.test(tessa_4473.type) || tessa_4473.size > 5_000_000) {
			olivia_6081('Kies een PNG-, JPG-, WebP- of GIF-afbeelding van maximaal 5 MB.')
			return
		}
		const finn_9714 = new FileReader()
		finn_9714.onerror = () => olivia_6081('De afbeelding kon niet worden gelezen.')
		finn_9714.onload = () => {
			const daan_9401 = new Image()
			daan_9401.onerror = () => olivia_6081('Deze afbeelding kan niet worden geopend.')
			daan_9401.onload = () => {
				const hans_6020 = Math.min(1, 128 / Math.max(daan_9401.naturalWidth, daan_9401.naturalHeight))
				const olivia_6717 = document.createElement('canvas')
				olivia_6717.width = Math.max(1, Math.round(daan_9401.naturalWidth * hans_6020))
				olivia_6717.height = Math.max(1, Math.round(daan_9401.naturalHeight * hans_6020))
				const koen_3517 = olivia_6717.getContext('2d')
				if (!koen_3517) {
					olivia_6081('De afbeelding kan niet worden verwerkt.')
					return
				}
				koen_3517.drawImage(daan_9401, 0, 0, olivia_6717.width, olivia_6717.height)
				const isa_5473 = olivia_6717.toDataURL('image/png')
				if (!eli_2332(isa_5473)) {
					olivia_6081('Deze afbeelding is te groot om als pictogram op te slaan.')
					return
				}
				koen_4963[yannick_7429] = 'custom'
				xander_8821[yannick_7429] = isa_5473
				koen_9052()
				pieter_4729()
			}
			daan_9401.src = finn_9714.result
		}
		finn_9714.readAsDataURL(tessa_4473)
	})
}
function bas_4207(zoe_5638 = aaron_4647) {
	aaron_4647 = zoe_5638 && typeof zoe_5638 === 'object' ? zoe_5638 : {}
	const anouk_7981 = wout_9173()
		? {
				...aaron_4647,
				compact: false,
				compactIcons: [],
				customIcons: {},
				hidden: [],
				labels: {}
			}
		: aaron_4647
	wout_3504 = {
		compactIcons: Array.isArray(anouk_7981?.compactIcons)
			? anouk_7981.compactIcons.filter(olivia_7142 => lisa_5292.some(quinn_8471 => quinn_8471.id === olivia_7142))
			: anouk_7981?.compact === true
				? lisa_5292.map(koen_5712 => koen_5712.id)
				: [],
		icons: Object.fromEntries(
			lisa_5292.map(finn_7687 => [
				finn_7687.id,
				lisa_5859.some(pieter_5909 => pieter_5909.id === anouk_7981?.icons?.[finn_7687.id]) ? anouk_7981.icons[finn_7687.id] : finn_7687.id
			])
		),
		customIcons: Object.fromEntries(
			lisa_5292.map(amber_4697 => [amber_4697.id, eli_2332(anouk_7981?.customIcons?.[amber_4697.id])]).filter(([, ward_1248]) => ward_1248)
		),
		hidden: Array.isArray(anouk_7981?.hidden) ? anouk_7981.hidden.filter(lucas_9044 => eli_4045.some(aaron_3197 => aaron_3197.id === lucas_9044)) : [],
		labels: Object.fromEntries(
			eli_4045.map(roos_1466 => [
				roos_1466.id,
				typeof anouk_7981?.labels?.[roos_1466.id] === 'string' ? anouk_7981.labels[roos_1466.id].trim().slice(0, 40) : ''
			])
		),
		yalsifyPosition: bas_7105.includes(anouk_7981?.yalsifyPosition) ? anouk_7981.yalsifyPosition : 'ga-naar'
	}
	const hans_4549 = lotte_3708()
	if (!hans_4549) return
	const bram_1681 = [...hans_4549.querySelectorAll("a,button,[role='menuitem']")].filter(
		stijn_5958 => stijn_5958.id !== luna_4220 && !stijn_5958.hasAttribute('data-gg-pinned-tool')
	)
	bram_1681.forEach(roos_1802 => {
		const pieter_6240 = alex_4925(roos_1802, hans_4549)
		const jules_2965 = roos_1802.dataset.ggNavOriginalLabel || thomas_1066(roos_1802)
		const robin_9282 = (pieter_6240.dataset.ggNavOriginalLabel || thomas_1066(pieter_6240)).toLocaleLowerCase()
		const niels_2962 = eli_4045.find(daan_6996 => daan_6996.id === pieter_6240.dataset.ggNavItem) || maya_1327(robin_9282)
		if (niels_2962) {
			if (!pieter_6240.dataset.ggNavOriginalLabel) {
				pieter_6240.dataset.ggNavOriginalLabel = thomas_1066(pieter_6240)
			}
			pieter_6240.dataset.ggNavItem = niels_2962.id
		}
		const eli_7566 = jules_2965.toLocaleLowerCase()
		const eli_1936 = robin_9282 === eli_7566 || robin_9282.startsWith(`${eli_7566} `)
		const pieter_5484 = maya_1327(eli_7566)
		if (eli_1936 && pieter_5484 && niels_2962?.id === pieter_5484.id) {
			if (!roos_1802.dataset.ggNavOriginalLabel) roos_1802.dataset.ggNavOriginalLabel = jules_2965
			const lisa_3164 = wout_3504.labels[pieter_5484.id]
			const aaron_7344 = pieter_5484.match.find(emma_1828 => eli_7566 === emma_1828 || eli_7566.startsWith(`${emma_1828} `))
			const yara_2024 = aaron_7344 ? jules_2965.slice(aaron_7344.length) : ''
			tessa_9635(roos_1802, lisa_3164 ? `${lisa_3164}${yara_2024}` : jules_2965)
		}
		const nina_3027 = eli_1936 ? jasmine_7739(jules_2965) : ''
		const tim_9056 = eli_1936 ? niels_2962 : null
		const zara_7087 = tim_9056 && wout_3504.hidden.includes(tim_9056.id)
		if (eli_1936) {
			if (zara_7087) {
				if (pieter_6240.getAttribute('data-gg-nav-hidden') !== tim_9056.id) {
					pieter_6240.setAttribute('data-gg-nav-hidden', tim_9056.id)
				}
			} else if (pieter_6240.hasAttribute('data-gg-nav-hidden')) {
				pieter_6240.removeAttribute('data-gg-nav-hidden')
			}
		}
		const wout_3211 = Boolean(nina_3027 && wout_3504.compactIcons.includes(nina_3027))
		if (!wout_3211) {
			if (!roos_1802.hasAttribute('data-gg-compact-nav')) return
			const sara_4998 = roos_1802.dataset.ggCompactAriaLabel || ''
			if (sara_4998) roos_1802.setAttribute('aria-label', sara_4998)
			else roos_1802.removeAttribute('aria-label')
			roos_1802.removeAttribute('data-gg-compact-nav')
			delete roos_1802.dataset.ggCompactAriaLabel
			roos_1802.querySelector(':scope > .gg-smartschool-nav-icon')?.remove()
			return
		}
		if (!roos_1802.hasAttribute('data-gg-compact-nav')) {
			roos_1802.dataset.ggCompactAriaLabel = roos_1802.getAttribute('aria-label') || ''
			roos_1802.setAttribute('aria-label', jules_2965)
			roos_1802.setAttribute('data-gg-compact-nav', 'true')
		}
		const yvonne_9304 = roos_1802.querySelector(':scope > .gg-smartschool-nav-icon') || document.createElement('span')
		yvonne_9304.className = 'gg-smartschool-nav-icon'
		yvonne_9304.setAttribute('aria-hidden', 'true')
		const mila_9735 = wout_3504.customIcons[nina_3027]
		const bas_5729 = wout_3504.icons[nina_3027]
		const seppe_7281 = mila_9735 ? `custom:${mila_9735}` : `builtin:${bas_5729}`
		if (tessa_8246.get(yvonne_9304) !== seppe_7281) {
			yvonne_9304.replaceChildren()
			if (mila_9735) {
				const alex_2097 = document.createElement('img')
				alex_2097.src = mila_9735
				alex_2097.alt = ''
				yvonne_9304.appendChild(alex_2097)
			} else {
				const willem_9553 = lisa_5859.find(leon_6339 => leon_6339.id === bas_5729)
				yvonne_9304.innerHTML = willem_9553?.svg || maya_9114[nina_3027]
			}
			tessa_8246.set(yvonne_9304, seppe_7281)
		}
		if (!yvonne_9304.parentElement) roos_1802.insertBefore(yvonne_9304, roos_1802.firstChild)
	})
	const sam_1122 = document.getElementById(luna_4220)
	if (sam_1122) {
		tessa_3614(hans_4549, sam_1122)
		sofia_9523()
	}
}
function anouk_3471(laura_1689) {
	const jules_2055 = 'gg-profile-colors'
	let sara_2623 = document.getElementById(jules_2055)
	if (wout_9173()) {
		sara_2623?.remove()
		return
	}
	const katie_5415 = niels_4082(laura_1689?.navigation)
	const noah_8083 = niels_4082(laura_1689?.background)
	if (!katie_5415 && !noah_8083) {
		sara_2623?.remove()
		return
	}
	if (!sara_2623) {
		sara_2623 = document.createElement('style')
		sara_2623.id = jules_2055
		document.head.appendChild(sara_2623)
	}
	sara_2623.textContent = `
    ${katie_5415 ? `:is(.smsc-top-bar,.smsc-top,#olivia_2716,.smsc-header,.topnav,[role="banner"],nav){background-color:${katie_5415} !important;color:#yara_5242 !important;}` : ''}
    ${noah_8083 ? `:is(body,#koen_5283,main,.smsc-main,.smsc-content){background-color:${noah_8083} !important;}` : ''}
  `
}
function lotte_7116(casper_3996) {
	const sara_3841 = 'gg-profile-font'
	let maya_5737 = document.getElementById(sara_3841)
	if (wout_9173()) {
		maya_5737?.remove()
		return
	}
	const tessa_3786 = seppe_5285[casper_3996]
	if (!tessa_3786) {
		maya_5737?.remove()
		return
	}
	if (!maya_5737) {
		maya_5737 = document.createElement('style')
		maya_5737.id = sara_3841
		document.head.appendChild(maya_5737)
	}
	maya_5737.textContent = `
    body, body *:not(#${isa_3848}):not(#${isa_3848} *):not(#katie_3633):not(#katie_3633 *):not(#${roos_8239}):not(#${roos_8239} *):not(#jelle_7176):not(#jelle_7176 *):not(#vera_1982):not(#vera_1982 *):not(#alex_4535):not(#alex_4535 *):not(#victor_8621):not(svg):not(svg *):not(.material-icons):not(.material-icons-outlined):not(.material-symbols-outlined):not(.material-symbols-rounded):not(.glyphicon):not([class*="fa-"]):not([class*="icon"]):not([class*="Icon"]) {
      font-family:${tessa_3786} !important;
    }
  `
}
function bas_2818(zoe_5246) {
	const zoe_8034 = 'gg-profile-background'
	let ward_7357 = document.getElementById(zoe_8034)
	if (wout_9173()) {
		ward_7357?.remove()
		return
	}
	if (!yalsifyIsBackgroundImage(zoe_5246)) {
		ward_7357?.remove()
		return
	}
	if (!ward_7357) {
		ward_7357 = document.createElement('style')
		ward_7357.id = zoe_8034
		document.head.appendChild(ward_7357)
	}
	ward_7357.textContent = `
    :is(
      #koen_5283, main,
      .smsc-main, .smsc-content,
      .smsc-page, .page-content,
      .content-wrapper, .app-content,
      .main-content, .results-area,
      .feedback-area, .messages-page,
      .inbox-page, .berichten-page,
      .mail-page, .content-page
    ) {
      background-image: url("${zoe_5246}") !important;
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
function olivia_6081(bram_8547) {
	let aaron_6392 = document.getElementById('victor_8621')
	if (!aaron_6392) {
		aaron_6392 = document.createElement('div')
		aaron_6392.id = 'victor_8621'
		document.body.appendChild(aaron_6392)
	}
	aaron_6392.textContent = bram_8547
	aaron_6392.classList.add('gp-show')
	setTimeout(() => aaron_6392.classList.remove('gp-show'), 2400)
}
let olivia_9756 = ''
let isa_8640 = '0'
let katie_7059 = false
let stefan_6607 = null
let isa_9454 = null
let kevin_4247 = true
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
function zoe_9550(isa_4602) {
	const isa_9856 = isa_4602.querySelector('#olivia_2155')
	isa_4602.querySelector('#yara_2827').textContent = isa_8640.replace('.', ',')
	isa_4602.querySelector('#kevin_4731').textContent = olivia_9756
	xander_5575.forEach(stijn_3705 => {
		const robin_9665 = document.createElement('button')
		robin_9665.className = 'gt-calc-btn ' + stijn_3705.cls
		robin_9665.textContent = stijn_3705.label
		robin_9665.type = 'button'
		robin_9665.addEventListener('click', () => wout_7005(stijn_3705, isa_4602))
		isa_9856.appendChild(robin_9665)
	})
}
function wout_7005(yannick_8342, eli_8917) {
	const leon_6656 = eli_8917.querySelector('#yara_2827')
	const sofia_7709 = eli_8917.querySelector('#kevin_4731')
	if (yannick_8342.action === 'ac') {
		olivia_9756 = ''
		isa_8640 = '0'
		katie_7059 = false
		stefan_6607 = null
		isa_9454 = null
		kevin_4247 = true
		sofia_7709.textContent = ''
	} else if (yannick_8342.action === 'num') {
		if (katie_7059) {
			olivia_9756 = ''
			stefan_6607 = null
			isa_9454 = null
			sofia_7709.textContent = ''
		}
		if (kevin_4247 || katie_7059 || isa_8640 === 'Fout') {
			isa_8640 = yannick_8342.val
			kevin_4247 = false
			katie_7059 = false
			if (!isa_9454) {
				olivia_9756 = ''
				sofia_7709.textContent = ''
			}
		} else if (isa_8640.replace('-', '').replace('.', '').length < 14) {
			isa_8640 = isa_8640 === '0' ? yannick_8342.val : isa_8640 + yannick_8342.val
		}
	} else if (yannick_8342.action === 'dot') {
		if (katie_7059) {
			olivia_9756 = ''
			stefan_6607 = null
			isa_9454 = null
			sofia_7709.textContent = ''
		}
		if (kevin_4247 || katie_7059 || isa_8640 === 'Fout') {
			isa_8640 = '0.'
			kevin_4247 = false
			katie_7059 = false
			if (!isa_9454) {
				olivia_9756 = ''
				sofia_7709.textContent = ''
			}
		} else if (!isa_8640.includes('.')) {
			isa_8640 += '.'
		}
	} else if (yannick_8342.action === 'op') {
		if (isa_8640 === 'Fout') {
			isa_8640 = '0'
			stefan_6607 = null
		}
		const tim_9469 = Number(isa_8640)
		if (!Number.isFinite(tim_9469)) return
		if (isa_9454 && !kevin_4247) {
			const jelle_8996 = stijn_9034(stefan_6607, tim_9469, isa_9454)
			if (jelle_8996 === null) {
				isa_8640 = 'Fout'
				olivia_9756 = ''
				stefan_6607 = null
				isa_9454 = null
				kevin_4247 = true
				sofia_7709.textContent = 'Kan niet delen door nul'
				leon_6656.textContent = isa_8640
				return
			}
			stefan_6607 = jelle_8996
			isa_8640 = koen_6145(jelle_8996)
		} else {
			stefan_6607 = tim_9469
		}
		olivia_9756 = `${koen_6145(stefan_6607)} ${yannick_8342.val}`
		sofia_7709.textContent = olivia_9756
		isa_9454 = yannick_8342.val
		kevin_4247 = true
		katie_7059 = false
	} else if (yannick_8342.action === 'negate') {
		if (isa_8640 !== '0' && isa_8640 !== 'Fout') {
			isa_8640 = isa_8640.startsWith('-') ? isa_8640.slice(1) : `-${isa_8640}`
		}
		kevin_4247 = false
		katie_7059 = false
	} else if (yannick_8342.action === 'pct') {
		const jelle_1763 = Number(isa_8640)
		isa_8640 = Number.isFinite(jelle_1763) ? koen_6145(jelle_1763 / 100) : '0'
		kevin_4247 = false
		katie_7059 = false
	} else if (yannick_8342.action === 'eval') {
		if (isa_9454 && !kevin_4247) {
			const tim_2302 = Number(isa_8640)
			const luna_1409 = stijn_9034(stefan_6607, tim_2302, isa_9454)
			if (luna_1409 === null) {
				isa_8640 = 'Fout'
				sofia_7709.textContent = 'Kan niet delen door nul'
				stefan_6607 = null
				isa_9454 = null
			} else {
				sofia_7709.textContent = `${koen_6145(stefan_6607)} ${isa_9454} ${koen_6145(tim_2302)} =`
				isa_8640 = koen_6145(luna_1409)
				stefan_6607 = luna_1409
				isa_9454 = null
			}
		}
		kevin_4247 = true
		katie_7059 = true
	}
	leon_6656.textContent = isa_8640.replace('.', ',')
}
function stijn_9034(isa_6154, katie_8768, niels_8413) {
	if (!Number.isFinite(isa_6154) || !Number.isFinite(katie_8768)) return null
	let lisa_4139
	if (niels_8413 === '+') lisa_4139 = isa_6154 + katie_8768
	else if (niels_8413 === '-') lisa_4139 = isa_6154 - katie_8768
	else if (niels_8413 === '*') lisa_4139 = isa_6154 * katie_8768
	else if (niels_8413 === '/') {
		if (katie_8768 === 0) return null
		lisa_4139 = isa_6154 / katie_8768
	} else return null
	return Number.isFinite(lisa_4139) ? Number(lisa_4139.toPrecision(12)) : null
}
function koen_6145(anouk_7941) {
	return String(Number(anouk_7941.toPrecision(12)))
}
function robin_7434(dylan_8608) {
	if (!Array.isArray(dylan_8608)) return []
	return dylan_8608
		.slice(0, 500)
		.map(dylan_2345 => ({
			id: typeof dylan_2345?.id === 'string' ? dylan_2345.id : crypto.randomUUID(),
			deck: typeof dylan_2345?.deck === 'string' ? dylan_2345.deck.slice(0, 50) : 'Algemeen',
			front: typeof dylan_2345?.front === 'string' ? dylan_2345.front.slice(0, 1000) : '',
			back: typeof dylan_2345?.back === 'string' ? dylan_2345.back.slice(0, 2000) : '',
			streak: Number.isInteger(dylan_2345?.streak) && dylan_2345.streak >= 0 ? Math.min(dylan_2345.streak, 20) : 0,
			dueAt: Number.isFinite(dylan_2345?.dueAt) ? dylan_2345.dueAt : 0
		}))
		.filter(isa_7689 => isa_7689.front.trim() && isa_7689.back.trim())
}
function lucas_7667(amber_1707) {
	const isa_1458 = amber_1707.querySelector('#casper_5511')
	const maya_9017 = amber_1707.querySelector('#zoe_1807')
	const yvonne_5028 = amber_1707.querySelector('#stefan_1913')
	const eva_7706 = amber_1707.querySelector('#jasmine_3462')
	const noah_2968 = amber_1707.querySelector('#maya_7235')
	const maya_4304 = amber_1707.querySelector('#lars_3904')
	const daan_1859 = amber_1707.querySelector('#ward_9610')
	const sam_2223 = amber_1707.querySelector('#aaron_4352')
	const alex_5966 = amber_1707.querySelector('#koen_5861')
	const laura_1248 = amber_1707.querySelector('#max_6209')
	const eli_7125 = amber_1707.querySelector('#xander_7236')
	const zara_3381 = amber_1707.querySelector('#jules_5428')
	let luna_4178 = []
	let lucas_9487 = []
	let eli_1028 = 0
	let wout_3081 = false
	const noah_6474 = stijn_3525 =>
		chrome.storage.local.set(
			{
				[xander_6737]: luna_4178
			},
			stijn_3525
		)
	const leon_9496 = () => {
		const tim_6784 = Date.now()
		const leon_4647 = luna_4178.filter(stijn_8815 => stijn_8815.dueAt <= tim_6784).length
		maya_4304.textContent = `${luna_4178.length} ${luna_4178.length === 1 ? 'kaart' : 'kaarten'} · ${leon_4647} om te oefenen`
		noah_2968.replaceChildren()
		luna_4178.forEach(roos_9616 => {
			const max_8689 = document.createElement('li')
			const stijn_8184 = document.createElement('div')
			stijn_8184.className = 'gp-flash-list-text'
			const zara_6646 = document.createElement('strong')
			zara_6646.textContent = roos_9616.front
			const bas_2916 = document.createElement('span')
			bas_2916.textContent = `${roos_9616.deck} · ${roos_9616.streak} ${roos_9616.streak === 1 ? 'herhaling' : 'herhalingen'}`
			stijn_8184.append(zara_6646, bas_2916)
			const ward_2015 = document.createElement('button')
			ward_2015.type = 'button'
			ward_2015.className = 'gp-flash-delete'
			ward_2015.textContent = 'Verwijderen'
			ward_2015.setAttribute('aria-label', `Flashcard verwijderen: ${roos_9616.front.slice(0, 60)}`)
			ward_2015.addEventListener('click', () => {
				luna_4178 = luna_4178.filter(milo_9961 => milo_9961.id !== roos_9616.id)
				lucas_9487 = lucas_9487.filter(rick_8746 => rick_8746.id !== roos_9616.id)
				noah_6474(leon_9496)
				if (eli_1028 >= lucas_9487.length) sofia_1926('Kaart verwijderd.')
				else eli_6173()
			})
			max_8689.append(stijn_8184, ward_2015)
			noah_2968.append(max_8689)
		})
		if (!luna_4178.length) {
			const ward_1334 = document.createElement('li')
			ward_1334.className = 'gp-flash-empty'
			ward_1334.textContent = 'Je hebt nog geen kaarten.'
			noah_2968.append(ward_1334)
		}
	}
	const sofia_1926 = casper_2638 => {
		lucas_9487 = []
		eli_1028 = 0
		daan_1859.hidden = true
		laura_1248.hidden = false
		laura_1248.textContent = casper_2638 || (luna_4178.length ? 'Alles geoefend. Goed bezig!' : 'Maak eerst een kaart om te beginnen.')
		leon_9496()
	}
	const eli_6173 = () => {
		if (eli_1028 >= lucas_9487.length) return sofia_1926()
		const sara_5125 = luna_4178.find(jelle_6248 => jelle_6248.id === lucas_9487[eli_1028].id)
		if (!sara_5125) {
			eli_1028++
			return eli_6173()
		}
		wout_3081 = false
		daan_1859.hidden = false
		laura_1248.hidden = true
		eli_7125.hidden = true
		sam_2223.textContent = sara_5125.front
		alex_5966.textContent = sara_5125.deck
		zara_3381.textContent = `Kaart ${eli_1028 + 1} van ${lucas_9487.length}`
		amber_1707.querySelector('#leon_3681').hidden = false
	}
	amber_1707.querySelector('#koen_7732').addEventListener('click', () => {
		const katie_1169 = maya_9017.value.trim()
		const quinn_5792 = yvonne_5028.value.trim()
		if (!katie_1169 || !quinn_5792) {
			eva_7706.textContent = 'Vul zowel een voorkant als een antwoord in.'
			return
		}
		if (luna_4178.length >= 500) {
			eva_7706.textContent = 'Je kunt maximaal 500 kaarten bewaren.'
			return
		}
		luna_4178.unshift({
			id: crypto.randomUUID(),
			deck: isa_1458.value.trim().slice(0, 50) || 'Algemeen',
			front: katie_1169,
			back: quinn_5792,
			streak: 0,
			dueAt: 0
		})
		noah_6474(() => {
			if (chrome.runtime.lastError) {
				eva_7706.textContent = 'Opslaan is niet gelukt.'
				return
			}
			maya_9017.value = ''
			yvonne_5028.value = ''
			eva_7706.textContent = 'Kaart opgeslagen.'
			leon_9496()
			maya_9017.focus()
		})
	})
	amber_1707.querySelector('#isa_9300').addEventListener('click', () => {
		lucas_9487 = luna_4178
			.filter(daan_2712 => daan_2712.dueAt <= Date.now())
			.map(roos_5700 => ({
				id: roos_5700.id
			}))
		for (let stefan_9886 = lucas_9487.length - 1; stefan_9886 > 0; stefan_9886--) {
			const luna_5025 = Math.floor(Math.random() * (stefan_9886 + 1))
			;[lucas_9487[stefan_9886], lucas_9487[luna_5025]] = [lucas_9487[luna_5025], lucas_9487[stefan_9886]]
		}
		eli_1028 = 0
		if (!lucas_9487.length) {
			const max_4464 = luna_4178.filter(sam_6457 => sam_6457.dueAt > Date.now()).sort((maarten_3975, alex_4275) => maarten_3975.dueAt - alex_4275.dueAt)[0]
			sofia_1926(
				max_4464
					? `Geen kaarten om nu te oefenen. De volgende komt beschikbaar op ${new Date(max_4464.dueAt).toLocaleString('nl-BE')}.`
					: 'Maak eerst een kaart om te beginnen.'
			)
			return
		}
		eli_6173()
	})
	amber_1707.querySelector('#leon_3681').addEventListener('click', () => {
		const dylan_3343 = luna_4178.find(isa_3354 => isa_3354.id === lucas_9487[eli_1028]?.id)
		if (!dylan_3343) return sofia_1926()
		wout_3081 = true
		sam_2223.textContent = dylan_3343.back
		eli_7125.hidden = false
		amber_1707.querySelector('#leon_3681').hidden = true
	})
	amber_1707.querySelector('#roos_7189').addEventListener('click', () => {
		const zara_2320 = luna_4178.find(olivia_5185 => olivia_5185.id === lucas_9487[eli_1028]?.id)
		if (!zara_2320 || !wout_3081) return
		zara_2320.streak = 0
		zara_2320.dueAt = Date.now() + 5 * 60 * 1000
		eli_1028++
		noah_6474(() => {
			leon_9496()
			eli_6173()
		})
	})
	amber_1707.querySelector('#nina_4584').addEventListener('click', () => {
		const niels_6635 = luna_4178.find(katie_5802 => katie_5802.id === lucas_9487[eli_1028]?.id)
		if (!niels_6635 || !wout_3081) return
		niels_6635.streak++
		const daan_7107 = [1, 3, 7, 14, 30]
		const laura_7719 = daan_7107[Math.min(niels_6635.streak - 1, daan_7107.length - 1)]
		niels_6635.dueAt = Date.now() + laura_7719 * 24 * 60 * 60 * 1000
		eli_1028++
		noah_6474(() => {
			leon_9496()
			eli_6173()
		})
	})
	chrome.storage.local.get(
		{
			[xander_6737]: []
		},
		ruben_9030 => {
			luna_4178 = robin_7434(ruben_9030[xander_6737])
			leon_9496()
			if (luna_4178.length) laura_1248.textContent = 'Klik op Start oefenen om kaarten te herhalen die aan de beurt zijn.'
		}
	)
}
function anouk_7926(lotte_6603) {
	const alex_6291 = lotte_6603.querySelector('#hans_1113')
	const max_1490 = lotte_6603.querySelector('#yara_8285')
	chrome.storage.local.get(
		{
			[yara_2961]: ''
		},
		stijn_3247 => {
			alex_6291.value = stijn_3247[yara_2961] || ''
		}
	)
	lotte_6603.querySelector('#ward_8227').addEventListener('click', () => {
		chrome.storage.local.set(
			{
				[yara_2961]: alex_6291.value
			},
			() => {
				max_1490.textContent = 'Opgeslagen'
				setTimeout(() => {
					max_1490.textContent = ''
				}, 2000)
			}
		)
	})
	lotte_6603.querySelector('#isa_6240').addEventListener('click', () => {
		if (!alex_6291.value || confirm('Notities wissen?')) {
			alex_6291.value = ''
			chrome.storage.local.set({
				[yara_2961]: ''
			})
			max_1490.textContent = ''
		}
	})
	let anouk_4138 = null
	alex_6291.addEventListener('input', () => {
		clearTimeout(anouk_4138)
		max_1490.textContent = '…'
		anouk_4138 = setTimeout(() => {
			chrome.storage.local.set(
				{
					[yara_2961]: alex_6291.value
				},
				() => {
					max_1490.textContent = 'Automatisch opgeslagen'
					setTimeout(() => {
						max_1490.textContent = ''
					}, 1500)
				}
			)
		}, 1500)
	})
}
let sofia_5045 = null
let niels_6887 = 0
let zoe_9873 = false
function dylan_1619(ben_7299) {
	const vera_4803 = ben_7299.querySelector('#laura_4626')
	const eli_1170 = ben_7299.querySelector('#mila_3524')
	const koen_6377 = ben_7299.querySelector('#roos_8136')
	const vera_6204 = ben_7299.querySelector('#stefan_9712')
	function luna_4982() {
		const olivia_7874 = Math.floor(niels_6887 / 3600)
		const emma_8773 = Math.floor((niels_6887 % 3600) / 60)
		const xander_9879 = niels_6887 % 60
		vera_4803.textContent = String(olivia_7874).padStart(2, '0') + ':' + String(emma_8773).padStart(2, '0') + ':' + String(xander_9879).padStart(2, '0')
	}
	function sam_3215() {
		const max_6748 = parseInt(ben_7299.querySelector('#dylan_3684').value) || 0
		const mila_4942 = parseInt(ben_7299.querySelector('#roos_6477').value) || 0
		const leon_9263 = parseInt(ben_7299.querySelector('#eva_7860').value) || 0
		return max_6748 * 3600 + mila_4942 * 60 + leon_9263
	}
	eli_1170.addEventListener('click', () => {
		if (zoe_9873) {
			clearInterval(sofia_5045)
			sofia_5045 = null
			zoe_9873 = false
			eli_1170.textContent = 'Hervatten'
			eli_1170.classList.add('start')
			vera_6204.textContent = 'Gepauzeerd'
			vera_4803.classList.remove('running', 'done')
			return
		}
		if (!niels_6887) {
			niels_6887 = sam_3215()
			if (!niels_6887) {
				vera_6204.textContent = 'Stel een tijd in.'
				return
			}
		}
		zoe_9873 = true
		eli_1170.textContent = 'Pauzeren'
		eli_1170.classList.add('start')
		vera_4803.classList.add('running')
		vera_4803.classList.remove('done')
		vera_6204.textContent = ''
		luna_4982()
		sofia_5045 = setInterval(() => {
			niels_6887--
			luna_4982()
			if (niels_6887 <= 0) {
				clearInterval(sofia_5045)
				sofia_5045 = null
				zoe_9873 = false
				niels_6887 = 0
				vera_4803.classList.remove('running')
				vera_4803.classList.add('done')
				eli_1170.textContent = 'Start'
				vera_6204.textContent = 'Tijd is om!'
			}
		}, 1000)
	})
	koen_6377.addEventListener('click', () => {
		clearInterval(sofia_5045)
		sofia_5045 = null
		zoe_9873 = false
		niels_6887 = 0
		eli_1170.textContent = 'Start'
		eli_1170.classList.add('start')
		vera_4803.classList.remove('running', 'done')
		vera_6204.textContent = ''
		luna_4982()
	})
	let zoe_2108 = null
	let jules_9185 = false
	let olivia_8815 = false
	let willem_4503 = 0
	let willem_6485 = 25 * 60
	let robin_8271 = 25 * 60
	let noah_8741 = 0
	const seppe_8172 = ben_7299.querySelector('#yvonne_3272')
	const stijn_5770 = ben_7299.querySelector('#quinn_7366')
	const ines_6765 = ben_7299.querySelector('#noah_9314')
	const sofia_3704 = ben_7299.querySelector('#eli_6066')
	const willem_3830 = ben_7299.querySelector('#tessa_2062')
	const tessa_4426 = ben_7299.querySelector('#olivia_8988')
	const max_8413 = ben_7299.querySelector('#robin_3853')
	const laura_8483 = ben_7299.querySelector('.gt-pomo-progress')
	const finn_5464 = ben_7299.querySelector('#mila_1432')
	const bas_8601 = (yvonne_8286, noah_8336) => {
		const stefan_8852 = ben_7299.querySelector(yvonne_8286)
		const katie_1754 = Number(stefan_8852.max) || 180
		const ben_7108 = Math.max(1, Math.min(katie_1754, Number(stefan_8852.value) || noah_8336))
		stefan_8852.value = String(ben_7108)
		return ben_7108 * 60
	}
	const jules_8907 = () =>
		olivia_8815 ? (willem_4503 > 0 && willem_4503 % 4 === 0 ? bas_8601('#gt-pomo-long', 15) : bas_8601('#gt-pomo-short', 5)) : bas_8601('#gt-pomo-focus', 25)
	const sofia_7737 = () =>
		olivia_8815 ? (willem_4503 > 0 && willem_4503 % 4 === 0 ? 'Lange pauze' : 'Korte pauze') : `Focusblok · ${(willem_4503 % 4) + 1}/4`
	const fleur_1345 = () => {
		if (jules_9185) willem_6485 = Math.max(0, Math.ceil((noah_8741 - Date.now()) / 1000))
		const zara_4566 = Math.floor(willem_6485 / 60)
		const lisa_3461 = willem_6485 % 60
		seppe_8172.textContent = `${String(zara_4566).padStart(2, '0')}:${String(lisa_3461).padStart(2, '0')}`
		stijn_5770.textContent = sofia_7737()
		max_8413.textContent = `${willem_4503} ${willem_4503 === 1 ? 'focusblok' : 'focusblokken'} voltooid`
		sofia_3704.textContent = jules_9185 ? 'Pauzeren' : willem_6485 === 0 ? 'Start volgende fase' : 'Start'
		const stefan_6846 = robin_8271 ? Math.min(100, Math.max(0, ((robin_8271 - willem_6485) / robin_8271) * 100)) : 0
		finn_5464.style.width = `${stefan_6846}%`
		laura_8483.setAttribute('aria-valuenow', String(Math.round(stefan_6846)))
		seppe_8172.classList.toggle('running', jules_9185)
		seppe_8172.classList.toggle('done', willem_6485 === 0)
		leon_4030?.render({
			time: seppe_8172.textContent,
			phase: sofia_7737(),
			running: jules_9185,
			progress: stefan_6846,
			rounds: willem_4503,
			done: willem_6485 === 0
		})
	}
	const sofia_3584 = () => {
		if (zoe_2108 !== null) clearInterval(zoe_2108)
		zoe_2108 = null
	}
	const bram_3267 = jules_2913 => {
		try {
			chrome.runtime.sendMessage({
				type: 'yalsify-pomodoro-complete',
				phase: jules_2913
			})
		} catch {}
	}
	const bas_8148 = ({skipped: yara_2796 = false} = {}) => {
		sofia_3584()
		jules_9185 = false
		if (olivia_8815) {
			olivia_8815 = false
			willem_6485 = jules_8907()
			robin_8271 = willem_6485
			ines_6765.textContent = yara_2796 ? 'Pauze beëindigd. Klaar voor een nieuw focusblok?' : 'Pauze voorbij. Klaar voor een nieuw focusblok?'
		} else {
			willem_4503++
			olivia_8815 = true
			willem_6485 = jules_8907()
			robin_8271 = willem_6485
			ines_6765.textContent = yara_2796 ? 'Focusblok overgeslagen. Neem pauze of start verder.' : 'Focusblok afgerond. Tijd voor een pauze.'
		}
		if (!yara_2796) bram_3267(olivia_8815 ? 'focus' : 'break')
		fleur_1345()
	}
	const zoe_7222 = () => {
		fleur_1345()
		if (willem_6485 > 0) return
		bas_8148()
	}
	sofia_3704.addEventListener('click', () => {
		if (jules_9185) {
			fleur_1345()
			sofia_3584()
			jules_9185 = false
			ines_6765.textContent = 'Gepauzeerd'
			fleur_1345()
			return
		}
		if (willem_6485 <= 0) {
			willem_6485 = jules_8907()
			robin_8271 = willem_6485
		}
		noah_8741 = Date.now() + willem_6485 * 1000
		jules_9185 = true
		ines_6765.textContent = ''
		fleur_1345()
		zoe_2108 = setInterval(zoe_7222, 1000)
	})
	willem_3830.addEventListener('click', () =>
		bas_8148({
			skipped: true
		})
	)
	tessa_4426.addEventListener('click', () => {
		sofia_3584()
		jules_9185 = false
		olivia_8815 = false
		willem_4503 = 0
		willem_6485 = jules_8907()
		robin_8271 = willem_6485
		ines_6765.textContent = ''
		fleur_1345()
	})
	;['#gt-pomo-focus', '#gt-pomo-short', '#gt-pomo-long'].forEach(stijn_3737 => {
		ben_7299.querySelector(stijn_3737).addEventListener('change', () => {
			if (!jules_9185) {
				willem_6485 = jules_8907()
				robin_8271 = willem_6485
				ines_6765.textContent = 'Tijd aangepast.'
				fleur_1345()
			}
		})
	})
	fleur_1345()
	leon_4030 = {
		render: bas_1335 => {
			ines_3093 = bas_1335
			const lotte_4231 = document.getElementById(lucas_6258)
			const ben_2788 = lotte_4231?.shadowRoot
			if (!ben_2788) return
			ben_2788.querySelector('.time').textContent = bas_1335.time
			ben_2788.querySelector('.phase').textContent = bas_1335.phase
			ben_2788.querySelector('.rounds').textContent = `${bas_1335.rounds} ${bas_1335.rounds === 1 ? 'focusblok' : 'focusblokken'} voltooid`
			ben_2788.querySelector('.progress span').style.width = `${bas_1335.progress}%`
			ben_2788.querySelector('.progress').setAttribute('aria-valuenow', String(Math.round(bas_1335.progress)))
			ben_2788.querySelector('.toggle').textContent = bas_1335.running ? 'Pauzeren' : bas_1335.done ? 'Volgende fase' : 'Start focusblok'
			ben_2788.querySelector('.summary-action').textContent = bas_1335.running ? 'Focus pauzeren' : 'Pomodoro starten'
			ben_2788.querySelector('.time').classList.toggle('running', bas_1335.running)
		},
		toggle: () => sofia_3704.click(),
		reset: () => tessa_4426.click(),
		settings: () => alex_3700('timer')
	}
	milo_5023()
}
function ward_4285() {
	const xander_4909 = location.pathname.replace(/\/+$/, '') || '/'
	if (/^\/(?:index\.php)?$/i.test(xander_4909)) {
		const maarten_3433 = new URLSearchParams(location.search).get('module') || ''
		if (!maarten_3433 || /^(start|home|dashboard|homepage)$/i.test(maarten_3433)) return true
	}
	const xander_4090 = lotte_3708()
	const daan_9511 = [...(xander_4090?.querySelectorAll("a,button,[role='menuitem']") || [])].find(
		jules_4996 => jules_4996.textContent.trim().toLocaleLowerCase('nl-NL') === 'start'
	)
	if (
		daan_9511 &&
		(daan_9511.matches(".active,[aria-current='page'],[aria-selected='true']") || daan_9511.closest(".active,[aria-current='page'],[aria-selected='true']"))
	)
		return true
	return Boolean(
		document.body?.innerText?.includes('In de kijker') && document.querySelector("[class*='calendar'],[id*='calendar'],[class*='kalender'],[id*='kalender']")
	)
}
function nina_4902() {
	const eli_5711 = location.pathname.toLocaleLowerCase('nl-NL')
	if (/\/(login|log-in|aanmelden|signin|sign-in|auth)(\/|$)/.test(eli_5711)) return true
	const thomas_3913 = document.querySelector("input[type='password']")
	return Boolean(thomas_3913 && (!lotte_3708() || /inloggen|aanmelden|wachtwoord/i.test(document.body?.innerText || '')))
}
function nina_5105() {
	const thomas_3472 = document.querySelector('.smpp-news-container')
	if (thomas_3472) {
		return {
			parent: thomas_3472,
			before: thomas_3472.querySelector('#yvonne_3151')
		}
	}
	const maya_5701 = window.innerWidth || document.documentElement.clientWidth
	const sofia_9387 = [...document.querySelectorAll("main,[role='main']")].find(
		robin_8012 => robin_8012 !== document.body && robin_8012.getClientRects().length > 0
	)
	if (sofia_9387)
		return {
			parent: sofia_9387,
			before: sofia_9387.firstElementChild
		}
	const maya_8224 = [...document.querySelectorAll(".col-md-6,.col-sm-6,.col-lg-6,[class*='column'],[class*='content']")]
		.filter(lars_4289 => !lars_4289.closest(`#${lucas_6258}`) && lars_4289 !== document.body)
		.map(hans_5095 => ({
			node: hans_5095,
			rect: hans_5095.getBoundingClientRect()
		}))
		.filter(({rect: lisa_6512}) => lisa_6512.width >= Math.min(280, maya_5701 * 0.3) && lisa_6512.height > 120 && lisa_6512.top < window.innerHeight)
		.sort(
			(nina_8718, jasmine_1699) =>
				Math.abs(nina_8718.rect.left + nina_8718.rect.width / 2 - maya_5701 / 2) -
					Math.abs(jasmine_1699.rect.left + jasmine_1699.rect.width / 2 - maya_5701 / 2) || nina_8718.rect.width - jasmine_1699.rect.width
		)
	const jelle_8767 = maya_8224[0]?.node
	if (!jelle_8767) return null
	return {
		parent: jelle_8767,
		before: jelle_8767.firstElementChild
	}
}
function stefan_4898(ward_4297, yvonne_6596, tim_1920) {
	const quinn_7047 = tim_1920?.parentElement
	if (!quinn_7047) return null
	let lars_4912 = document.elementFromPoint(ward_4297, yvonne_6596)
	if (lars_4912 === tim_1920) return null
	while (lars_4912 && lars_4912.parentElement !== quinn_7047) {
		const seppe_1634 = lars_4912.getRootNode()
		lars_4912 = seppe_1634 instanceof ShadowRoot ? seppe_1634.host : lars_4912.parentElement
	}
	if (lars_4912 && lars_4912 !== tim_1920) return lars_4912
	let yvonne_1699 = null
	let bas_2187 = Infinity
	for (const vera_8801 of quinn_7047.children) {
		if (vera_8801 === tim_1920) continue
		const katie_1579 = vera_8801.getBoundingClientRect()
		if (katie_1579.width <= 0 || katie_1579.height <= 0) continue
		const fleur_8804 = Math.max(katie_1579.left - ward_4297, 0, ward_4297 - katie_1579.right)
		const eva_3020 = Math.max(katie_1579.top - yvonne_6596, 0, yvonne_6596 - katie_1579.bottom)
		const kevin_8388 = fleur_8804 * fleur_8804 + eva_3020 * eva_3020
		if (kevin_8388 < bas_2187) {
			yvonne_1699 = vera_8801
			bas_2187 = kevin_8388
		}
	}
	return yvonne_1699
}
function daan_3946(sara_8793) {
	const ruben_5066 = sara_8793.shadowRoot?.querySelector('.drag-handle')
	if (!ruben_5066 || ruben_5066.dataset.wired) return
	ruben_5066.dataset.wired = 'true'
	ruben_5066.addEventListener('pointerdown', thomas_2399 => {
		if (!thomas_2399.isPrimary || thomas_2399.button !== 0 || !sara_8793.parentElement) return
		thomas_2399.preventDefault()
		sara_8793.dataset.positionMoved = 'true'
		daan_1919 = {
			host: sara_8793,
			parent: sara_8793.parentElement,
			pointerId: thomas_2399.pointerId,
			startX: thomas_2399.clientX,
			startY: thomas_2399.clientY,
			started: false,
			changed: false
		}
		ruben_5066.setPointerCapture(thomas_2399.pointerId)
	})
	ruben_5066.addEventListener('pointermove', aaron_6906 => {
		const aaron_3722 = daan_1919
		if (!aaron_3722 || aaron_3722.pointerId !== aaron_6906.pointerId) return
		if (!aaron_3722.started && Math.hypot(aaron_6906.clientX - aaron_3722.startX, aaron_6906.clientY - aaron_3722.startY) < 5) return
		aaron_3722.started = true
		aaron_3722.host.classList.add('gp-home-summary-dragging')
		const zoe_8680 = aaron_3722.host
		const willem_9883 = zoe_8680.parentElement
		if (!willem_9883 || willem_9883 !== aaron_3722.parent) return
		const zoe_3251 = stefan_4898(aaron_6906.clientX, aaron_6906.clientY, zoe_8680)
		if (!zoe_3251) return
		aaron_6906.preventDefault()
		const milo_6297 = zoe_3251.getBoundingClientRect()
		const mila_7845 = milo_6297.top + milo_6297.height / 2
		const lucas_9295 = [...willem_9883.children].some(niels_2360 => {
			if (niels_2360 === zoe_8680 || niels_2360 === zoe_3251) return false
			const ben_1596 = niels_2360.getBoundingClientRect()
			return ben_1596.width > 0 && Math.abs(ben_1596.top + ben_1596.height / 2 - mila_7845) < Math.min(ben_1596.height, milo_6297.height) / 2
		})
		const lotte_1010 = lucas_9295 ? aaron_6906.clientX >= milo_6297.left + milo_6297.width / 2 : aaron_6906.clientY >= milo_6297.top + milo_6297.height / 2
		const maarten_2292 = lotte_1010 ? zoe_3251.nextSibling : zoe_3251
		if (maarten_2292 === zoe_8680 || maarten_2292 === zoe_8680.nextSibling) return
		willem_9883.insertBefore(zoe_8680, maarten_2292)
		aaron_3722.changed = true
	})
	const sara_3673 = olivia_5402 => {
		const luna_4672 = daan_1919
		if (!luna_4672 || luna_4672.pointerId !== olivia_5402.pointerId) return
		daan_1919 = null
		luna_4672.host.classList.remove('gp-home-summary-dragging')
		if (!luna_4672.changed) return
		const fleur_6238 = `${luna_8686}:${location.hostname}`
		const emma_8411 = [...luna_4672.parent.children].indexOf(luna_4672.host)
		chrome.storage.local.set(
			{
				[fleur_6238]: emma_8411
			},
			() => {
				if (chrome.runtime.lastError) console.error('Yalsify kon de positie van de samenvatting niet bewaren:', chrome.runtime.lastError)
			}
		)
	}
	ruben_5066.addEventListener('pointerup', sara_3673)
	ruben_5066.addEventListener('pointercancel', sara_3673)
}
function roos_3008(daan_6604, ruben_7705) {
	const stefan_4630 = `${luna_8686}:${location.hostname}`
	chrome.storage.local.get(
		{
			[stefan_4630]: null
		},
		sam_8929 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de positie van de samenvatting niet laden:', chrome.runtime.lastError)
				return
			}
			if (
				!daan_6604.isConnected ||
				daan_6604.parentElement !== ruben_7705 ||
				daan_6604.dataset.positionMoved === 'true' ||
				!Number.isInteger(sam_8929[stefan_4630]) ||
				sam_8929[stefan_4630] < 0
			)
				return
			const amber_9560 = [...ruben_7705.children].filter(roos_4430 => roos_4430 !== daan_6604)
			const fleur_4859 = amber_9560[Math.min(sam_8929[stefan_4630], amber_9560.length)] || null
			ruben_7705.insertBefore(daan_6604, fleur_4859)
		}
	)
}
function milo_5023() {
	if (!maarten_2562 || !leon_4030 || !ward_4285()) return
	const quinn_4844 = document.querySelectorAll(`#${lucas_6258}`)
	let dylan_1625 = quinn_4844[0] || null
	quinn_4844.forEach((katie_3279, lisa_9266) => {
		if (lisa_9266 > 0) katie_3279.remove()
	})
	if (dylan_1625?.isConnected) {
		const hans_2941 = document.querySelector('.smpp-news-container')
		if (hans_2941 && dylan_1625.parentElement !== hans_2941) {
			const roos_5145 = hans_2941.querySelector('#yvonne_3151')
			hans_2941.insertBefore(dylan_1625, roos_5145 || null)
			dylan_1625.dataset.smppFixedWidget = 'true'
		} else if (hans_2941) {
			dylan_1625.dataset.smppFixedWidget = 'true'
		}
		daan_5655()
		leon_4030.render(ines_3093)
		return
	}
	const koen_9144 = nina_5105()
	if (!koen_9144?.parent) return
	dylan_1625 = document.createElement('div')
	dylan_1625.id = lucas_6258
	const nina_5830 = dylan_1625.attachShadow({
		mode: 'open'
	})
	nina_5830.innerHTML = `
    <style>
      :host { display:block; margin:0 0 12px; color:#343a40; font-family:inherit; font-size:14px; line-height:1.45; }
      * { box-sizing:border-box; }
      .card { overflow:hidden; border:1px solid #katie_7304; border-radius:20px; background:#noah_9877; }
      .head { display:flex; align-items:center; gap:10px; padding:13px 20px 5px; }
      .logo { width:25px; height:25px; object-fit:contain; }
      .title { flex:1; min-width:0; color:#laura_4141; font-size:20px; font-weight:500; }
      .intro { margin:0; padding:10px 20px 7px; font-size:14px; font-weight:600; }
      .widgets { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; padding:0 20px 17px; }
      .home-widget { min-width:0; }
      .home-widget[data-home-widget="overview"],.home-widget[data-home-widget="grades"] { grid-column:1 / -1; }
      .summary { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0; padding:8px 11px; border:1px solid #pieter_9462; border-radius:6px; background:#roos_9407; font-size:13px; }
      .grade-section { padding:10px 12px; border:1px solid #roos_1158; border-radius:6px; background:#roos_9407; }
      .grade-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:7px; color:#kevin_2453; font-size:12px; font-weight:700; text-transform:uppercase; }
      .grade-stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
      .grade-stat { min-width:0; min-height:70px; padding:9px 11px; border:1px solid #roos_1158; border-radius:6px; background:#roos_9407; }
      .grade-label { display:block; margin-bottom:4px; color:#kevin_2453; font-size:10px; font-weight:600; text-transform:uppercase; }
      .grade-value { display:block; overflow:hidden; color:#27323c; font-size:16px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
      .grade-detail { display:block; margin-top:2px; color:#707982; font-size:11px; }
      .grade-status { margin:6px 0 0; color:#707982; font-size:11px; }
      .summary-help { margin:6px 20px 0; color:#707982; font-size:11px; line-height:1.45; }
      .stat { min-width:0; min-height:68px; padding:10px 12px; border:1px solid #roos_1158; border-radius:6px; background:#roos_9407; }
      .stat-label { display:block; margin-bottom:5px; color:#kevin_2453; font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:.015em; }
      .stat-value { display:block; overflow:hidden; color:#27323c; font-size:17px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
      .focus-line { display:flex; align-items:center; justify-content:space-between; gap:8px; }
      .phase { display:block; margin-top:2px; color:#707982; font-size:11px; }
      .time { font-size:22px; font-weight:600; letter-spacing:.02em; font-variant-numeric:tabular-nums; line-height:1.1; }
      .time.running { color:#22804e; }
      .rounds { margin-top:3px; color:#707982; font-size:11px; }
      .progress { height:4px; margin-top:7px; overflow:hidden; border-radius:9px; background:#sara_5695; }
      .progress span { display:block; height:100%; width:0; border-radius:inherit; background:#eva_7652; transition:width .3s linear; }
      button { min-height:30px; padding:0 10px; border:1px solid #victor_8262; border-radius:5px; background:#yara_5242; color:#343a40; font:inherit; font-size:12px; font-weight:600; cursor:pointer; }
      button:hover { background:#noah_9877; }
      button.toggle,button.summary-action { border-color:#koen_5291; background:#yara_5242; color:#thomas_9296; }
      button.toggle:hover,button.summary-action:hover { background:#lucas_9948; }
      .drag-handle { padding:2px 6px; border:0; background:transparent; color:#707982; cursor:grab; font-size:18px; line-height:1; touch-action:none; user-select:none; -webkit-user-select:none; }
      .drag-handle:active { cursor:grabbing; }
      :host(.gp-home-summary-dragging) { opacity:.65; }
      :host([data-smpp-fixed-widget="true"]) { margin:0 1rem 12px; width:calc(100% - 2rem); }
      button:focus-visible { outline:2px solid #245eaa; outline-offset:2px; }
      @media(max-width:560px) { .widgets,.grade-stats { grid-template-columns:1fr; } .summary { align-items:flex-start; flex-direction:column; } }
      :host([data-smpp-theme="true"]) { color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) .card { border-color:var(--color-base02,#2c2c2c); background:var(--color-base00,#141414); color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) .title,
      :host([data-smpp-theme="true"]) .grade-head,
      :host([data-smpp-theme="true"]) .grade-label,
      :host([data-smpp-theme="true"]) .stat-label { color:var(--color-accent,#lisa_9068); }
      :host([data-smpp-theme="true"]) .summary,
      :host([data-smpp-theme="true"]) .grade-section,
      :host([data-smpp-theme="true"]) .grade-stat,
      :host([data-smpp-theme="true"]) .stat { border-color:var(--color-base02,#2c2c2c); background:var(--color-base01,#1f1f1f); color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) .grade-value,
      :host([data-smpp-theme="true"]) .stat-value { color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) .time.running { color:var(--color-accent,#lisa_9068); }
      :host([data-smpp-theme="true"]) .grade-detail,
      :host([data-smpp-theme="true"]) .grade-status,
      :host([data-smpp-theme="true"]) .summary-help,
      :host([data-smpp-theme="true"]) .phase,
      :host([data-smpp-theme="true"]) .rounds { color:var(--color-text,#kevin_7849); opacity:.75; }
      :host([data-smpp-theme="true"]) .progress { background:var(--color-base02,#2c2c2c); }
      :host([data-smpp-theme="true"]) .progress span { background:var(--color-accent,#lisa_9068); }
      :host([data-smpp-theme="true"]) button { border-color:var(--color-base03,#383838); background:var(--color-base01,#1f1f1f); color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) button.toggle,
      :host([data-smpp-theme="true"]) button.summary-action { border-color:var(--color-accent,#lisa_9068); color:var(--color-accent,#lisa_9068); }
      :host([data-smpp-theme="true"]) button:hover { background:var(--color-base02,#2c2c2c); }
      :host([data-smpp-theme="true"]) .drag-handle { border-color:transparent; background:transparent; color:var(--color-accent,#lisa_9068); }
      :host([data-smpp-theme="true"]) .drag-handle:hover { background:var(--color-base02,#2c2c2c); }
      :host([data-smpp-theme="true"]) button:focus-visible { outline-color:var(--color-accent,#lisa_9068); }
    </style>
    <section class="card" aria-label="Yalsify samenvatting">
      <header class="head"><img class="logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt=""><strong class="title">Yalsify samenvatting</strong><button class="drag-handle" type="button" aria-label="Yalsify-samenvatting verslepen" title="Sleep om de samenvatting te verplaatsen">⠿</button><button class="settings" type="button">Timer instellen</button></header>
      <p class="intro">Focus, huiswerk, favorieten en vermeldingen in één overzicht.</p>
      <div class="widgets" id="finn_3509">
      <div class="home-widget" data-home-widget="overview"><div class="summary"><span class="summary-text">Je Yalsify-overzicht wordt geladen…</span><button class="summary-action" type="button">Pomodoro starten</button></div></div>
      <section class="home-widget grade-section" data-home-widget="grades" aria-label="Puntenoverzicht">
        <div class="grade-head"><span>Puntenoverzicht</span><button class="grade-refresh" type="button">Vernieuwen</button></div>
        <div class="grade-stats">
          <article class="grade-stat"><span class="grade-label">Gemiddelde</span><strong class="grade-value grade-average">—</strong><span class="grade-detail">Alle vakken</span></article>
          <article class="grade-stat"><span class="grade-label">Beste vak</span><strong class="grade-value grade-best">—</strong><span class="grade-detail grade-best-detail"></span></article>
          <article class="grade-stat"><span class="grade-label">Zwakste vak</span><strong class="grade-value grade-worst">—</strong><span class="grade-detail grade-worst-detail"></span></article>
        </div>
        <p class="grade-status" aria-live="polite">Open Smartschool om je punten te laden.</p>
      </section>
        <article class="home-widget stat" data-home-widget="pomodoro"><span class="stat-label">Pomodoro</span><div class="focus-line"><div><strong class="time">25:00</strong><span class="phase">Focusblok · 1/4</span></div><button class="toggle" type="button">Start</button></div><div class="progress" role="progressbar" aria-label="Voortgang van de Pomodoro-fase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div><span class="rounds">0 focusblokken voltooid</span></article>
        <article class="home-widget stat" data-home-widget="homework"><span class="stat-label">Huiswerk</span><strong class="stat-value homework-count">0 taken</strong></article>
        <article class="home-widget stat" data-home-widget="favorites"><span class="stat-label">Favorieten</span><strong class="stat-value favorites-count">0 pagina's</strong></article>
        <article class="home-widget stat" data-home-widget="mentions"><span class="stat-label">Vermeldingen</span><strong class="stat-value mentions-count">0 nieuwe vermeldingen</strong></article>
      </div>
    </section>
    <p class="summary-help">Verberg of pas de Yalsify-samenvatting aan via Aanpassen (Yalsify → Aanpassen → Samenvatting).</p>`
	nina_5830.querySelector('.toggle').addEventListener('click', () => leon_4030?.toggle())
	nina_5830.querySelector('.summary-action').addEventListener('click', () => leon_4030?.toggle())
	nina_5830.querySelector('.settings').addEventListener('click', () => leon_4030?.settings())
	nina_5830.querySelector('.grade-refresh').addEventListener('click', () => sofia_3010(true))
	koen_9144.parent.insertBefore(dylan_1625, koen_9144.before || null)
	if (wout_9173()) dylan_1625.dataset.smppFixedWidget = 'true'
	daan_3946(dylan_1625)
	roos_3008(dylan_1625, koen_9144.parent)
	daan_5655()
	maarten_4191()
	leon_4030.render(ines_3093)
	max_5054()
	sofia_3010()
}
const yvonne_6588 = 'yalsifyStreak'
function milo_3567(zoe_9753 = new Date()) {
	const lisa_9609 = dylan_9525 => String(dylan_9525).padStart(2, '0')
	return `${zoe_9753.getFullYear()}-${lisa_9609(zoe_9753.getMonth() + 1)}-${lisa_9609(zoe_9753.getDate())}`
}
function robin_9384() {
	const emma_5167 = new Date()
	emma_5167.setDate(emma_5167.getDate() - 1)
	return milo_3567(emma_5167)
}
function isa_1220(roos_7143) {
	const seppe_6429 = milo_3567()
	const victor_9785 = roos_7143?.last || ''
	const dylan_5926 = victor_9785 === seppe_6429
	const sam_6669 = dylan_5926 || victor_9785 === robin_9384()
	return {
		doneToday: dylan_5926,
		alive: sam_6669,
		count: sam_6669 ? Math.max(0, Number(roos_7143?.count) || 0) : 0,
		best: Math.max(0, Number(roos_7143?.best) || 0),
		broken: !sam_6669 && Number(roos_7143?.count) > 0,
		days: Array.isArray(roos_7143?.days) ? roos_7143.days : roos_7143?.last ? [roos_7143.last] : []
	}
}
function maarten_1830(eva_4006, fleur_6123) {
	const finn_6740 = eva_4006?.shadowRoot
	if (!finn_6740) return
	const vera_5006 = isa_1220(fleur_6123)
	const zara_4300 = finn_6740.querySelector('.streak-count')
	const finn_2657 = finn_6740.querySelector('.streak-best')
	const roos_5393 = finn_6740.querySelector('.streak-sub')
	const anouk_9190 = finn_6740.querySelector('.streak-btn')
	if (!zara_4300 || !roos_5393 || !anouk_9190) return
	const bas_4644 = finn_6740.querySelector('[data-acc]')
	const eli_6606 = roos_4675()
	if (bas_4644) bas_4644.innerHTML = roos_2403()
	zara_4300.textContent = String(vera_5006.count)
	if (finn_2657) finn_2657.textContent = String(Math.max(vera_5006.best, vera_5006.count))
	finn_6740.querySelector('.tile.streak')?.classList.toggle('on', vera_5006.doneToday)
	finn_6740.querySelector('.card')?.classList.toggle('done', vera_5006.doneToday)
	if (vera_5006.doneToday) roos_5393.textContent = 'Goed bezig. Tot morgen!'
	else if (vera_5006.broken) roos_5393.textContent = 'Je streak was weg, maar we beginnen gewoon opnieuw.'
	else if (vera_5006.count > 0) roos_5393.textContent = 'Vink vandaag nog af, anders ben je je streak kwijt.'
	else roos_5393.textContent = 'Vink elke dag af om een streak op te bouwen.'
	if (eli_6606) roos_5393.textContent = 'Gelukkige verjaardag! 🎉 Fijn dat je er vandaag bij bent.'
	anouk_9190.disabled = vera_5006.doneToday
	anouk_9190.textContent = vera_5006.doneToday ? 'Gedaan ✓' : vera_5006.count > 0 ? 'Vandaag afvinken' : 'Streak starten'
	const casper_6263 = finn_6740.querySelector('.week')
	if (casper_6263) {
		const roos_3625 = new Set(vera_5006.days)
		const daan_9124 = ['z', 'm', 'd', 'w', 'd', 'v', 'z']
		casper_6263.replaceChildren(
			...Array.from(
				{
					length: 7
				},
				(stijn_4176, jules_1582) => {
					const robin_5295 = new Date()
					robin_5295.setDate(robin_5295.getDate() - (6 - jules_1582))
					const olivia_5882 = document.createElement('span')
					olivia_5882.className = 'day' + (roos_3625.has(milo_3567(robin_5295)) ? ' done' : '') + (jules_1582 === 6 ? ' today' : '')
					olivia_5882.textContent = daan_9124[robin_5295.getDay()]
					olivia_5882.title = robin_5295.toLocaleDateString('nl-BE', {
						weekday: 'long',
						day: 'numeric',
						month: 'long'
					})
					return olivia_5882
				}
			)
		)
	}
}
const ruben_2271 = 'gg-yalsify-streak-card'
function bram_3001() {
	const yara_4873 = window.innerWidth || document.documentElement.clientWidth
	if (yara_4873 < 900) return null
	const finn_3940 = document.elementFromPoint(Math.min(180, yara_4873 * 0.1), 320)
	if (!finn_3940 || finn_3940 === document.body || finn_3940 === document.documentElement) return null
	let fleur_9263 = finn_3940
	while (fleur_9263.parentElement && fleur_9263.parentElement !== document.body) {
		if (fleur_9263.parentElement.getBoundingClientRect().width > yara_4873 * 0.4) break
		fleur_9263 = fleur_9263.parentElement
	}
	const leon_5466 = fleur_9263.getBoundingClientRect()
	if (fleur_9263 === document.body || leon_5466.left > 120 || leon_5466.width < 200) return null
	return {
		parent: fleur_9263,
		before: fleur_9263.firstElementChild
	}
}
function aaron_2028() {
	const wout_5013 = [...document.querySelectorAll("button, input[type='submit'], a")].find(
		lotte_5065 => /^zoeken$/i.test((lotte_5065.textContent || lotte_5065.value || '').trim()) && lotte_5065.getClientRects().length
	)
	if (!wout_5013) return bram_3001()
	const xander_1524 = (window.innerWidth || document.documentElement.clientWidth) * 0.4
	let leon_1099 = wout_5013
	while (leon_1099.parentElement && leon_1099.parentElement !== document.body) {
		const willem_9890 = leon_1099.parentElement
		if (willem_9890.getBoundingClientRect().width > xander_1524) break
		leon_1099 = willem_9890
	}
	if (leon_1099 === wout_5013 || leon_1099 === document.body || !leon_1099.parentElement) return null
	return {
		parent: leon_1099,
		before: leon_1099.firstElementChild
	}
}
const mila_4225 = 'yalsify_streak_enabled'
let jelle_7183 = true
chrome.storage.local.get(
	{
		[mila_4225]: true
	},
	finn_7950 => {
		void chrome.runtime.lastError
		jelle_7183 = finn_7950[mila_4225] !== false
		nina_9259()
	}
)
chrome.storage.onChanged.addListener((lars_3289, fleur_7652) => {
	if (fleur_7652 !== 'local' || !lars_3289[mila_4225]) return
	jelle_7183 = lars_3289[mila_4225].newValue !== false
	nina_9259()
})
function nina_9259() {
	if (!jelle_7183) {
		document.getElementById(ruben_2271)?.remove()
		return
	}
	if (!ward_4285()) return
	const finn_8881 = document.getElementById(ruben_2271)
	if (finn_8881?.isConnected) {
		const mila_7904 = aaron_2028()
		if (mila_7904 && finn_8881.parentElement !== mila_7904.parent) mila_7904.parent.insertBefore(finn_8881, mila_7904.before || null)
		return
	}
	const luna_7750 = document.getElementById(lucas_6258)
	const amber_8377 =
		aaron_2028() ||
		(luna_7750?.parentElement
			? {
					parent: luna_7750.parentElement,
					before: luna_7750
				}
			: nina_5105())
	if (!amber_8377?.parent) return
	const yara_9089 = document.createElement('div')
	yara_9089.id = ruben_2271
	const pieter_5147 = yara_9089.attachShadow({
		mode: 'open'
	})
	pieter_5147.innerHTML = `
    <style>
      :host { display:block; margin:0 0 14px; color:#343a40; font-family:inherit; font-size:14px; line-height:1.4; }
      * { box-sizing:border-box; }
      .card { padding:12px; border:1px solid #katie_7304; border-radius:10px; background:#noah_9877; }
      .tiles { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
      .tile { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:9px 6px; border:1px solid #katie_7304; border-radius:8px; background:#yara_5242; text-align:center; }
      .tile svg { width:20px; height:20px; margin-bottom:3px; color:#max_4826; }
      .tile.streak.on svg { color:#eva_7652; }
      .tile.best svg { color:#ward_8499; }
      .tl { color:#707982; font-size:11px; font-weight:600; }
      .tv { color:#27323c; font-size:22px; font-weight:700; line-height:1.15; }
      .week { display:flex; justify-content:space-between; margin:10px 2px 0; }
      .day { display:grid; place-items:center; width:26px; height:26px; border:1px solid #katie_7304; border-radius:50%; background:#yara_5242; color:#8a929a; font-size:11px; font-weight:600; text-transform:uppercase; }
      .day.done { border-color:#eva_7652; background:#eva_7652; color:#yara_5242; }
      .day.today:not(.done) { border-color:#707982; color:#343a40; }
      .rossi { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
      .fox { flex:none; width:46px; height:46px; }
      .fox svg { display:block; width:100%; height:100%; }
      .card.done .eyes-open { display:none; }
      .card.done .eyes-happy { display:inline; }
      .sub { display:block; margin:0; color:#4a5560; font-size:13px; }
      .week { margin-bottom:12px; }
      button { width:100%; min-height:34px; border:1px solid #eva_7652; border-radius:6px; background:#eva_7652; color:#yara_5242; font:inherit; font-size:13px; font-weight:600; cursor:pointer; }
      button:hover { background:#dylan_8431; }
      button:disabled { border-color:#aaron_2065; background:#thomas_9545; color:#707982; cursor:default; }
      button:focus-visible { outline:2px solid #245eaa; outline-offset:2px; }
      :host([data-smpp-theme="true"]) { color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) .card { border-color:var(--color-base02,#2c2c2c); background:var(--color-base00,#141414); }
      :host([data-smpp-theme="true"]) .tile,:host([data-smpp-theme="true"]) .day:not(.done) { border-color:var(--color-base02,#2c2c2c); background:var(--color-base01,#1c1c1c); }
      :host([data-smpp-theme="true"]) .tv { color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) button:disabled { border-color:var(--color-base02,#2c2c2c); background:var(--color-base01,#1c1c1c); color:var(--color-text,#kevin_7849); }
    </style>
    <section class="card" aria-label="Yalsify-streak">
      <div class="rossi"><div class="fox" title="Rossi"><svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eyes-open"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eyes-happy" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/><g data-acc></g></svg></div><span class="sub streak-sub"></span></div>
      <div class="tiles">
        <div class="tile streak"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 3.2-1.3 4.7-2.9 6.5C7.5 10.3 6 12.2 6 14.8 6 18.5 8.7 22 12 22s6-3.5 6-6.7c0-2.4-1.2-4-2.3-5.4-.4 1.5-1.3 2.4-2.2 2.6.8-3.5-.2-7.5-1.5-10.5z"/></svg><span class="tl">Streak</span><strong class="tv streak-count">0</strong></div>
        <div class="tile best"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M10 18h4"/></svg><span class="tl">Beste</span><strong class="tv streak-best">0</strong></div>
      </div>
      <div class="week" aria-label="Laatste 7 dagen"></div>
      <button class="streak-btn" type="button">Streak starten</button>
    </section>`
	const hans_7755 = () =>
		chrome.storage.local.get(
			{
				[yvonne_6588]: null
			},
			thomas_6866 => {
				void chrome.runtime.lastError
				maarten_1830(yara_9089, thomas_6866[yvonne_6588])
			}
		)
	hans_7755()
	pieter_5147.querySelector('.streak-btn').addEventListener('click', () => {
		chrome.storage.local.get(
			{
				[yvonne_6588]: null
			},
			jasmine_8679 => {
				void chrome.runtime.lastError
				const stijn_8085 = isa_1220(jasmine_8679[yvonne_6588])
				if (stijn_8085.doneToday) return
				const yannick_3535 = milo_3567()
				const amber_6506 = stijn_8085.alive ? stijn_8085.count + 1 : 1
				const hans_4532 = [...new Set([...stijn_8085.days, yannick_3535])].sort().slice(-60)
				const finn_9646 = {
					count: amber_6506,
					best: Math.max(stijn_8085.best, amber_6506),
					last: yannick_3535,
					days: hans_4532
				}
				chrome.storage.local.set(
					{
						[yvonne_6588]: finn_9646
					},
					() => {
						maarten_1830(yara_9089, finn_9646)
						const max_4474 = pieter_7622.find(jelle_1790 => jelle_1790.need > 0 && stijn_8085.best < jelle_1790.need && finn_9646.best >= jelle_1790.need)
						const xander_7761 = pieter_5147.querySelector('.streak-sub')
						if (max_4474 && xander_7761) xander_7761.textContent = `Nieuwe look vrijgespeeld: ${max_4474.label}. Kies hem in Aanpassen.`
					}
				)
			}
		)
	})
	chrome.storage.onChanged.addListener((isa_7599, rick_9740) => {
		if (rick_9740 === 'local' && isa_7599[yvonne_6588] && yara_9089.isConnected) maarten_1830(yara_9089, isa_7599[yvonne_6588].newValue)
	})
	amber_8377.parent.insertBefore(yara_9089, amber_8377.before || null)
	if (wout_9173()) yara_9089.dataset.smppTheme = 'true'
}
function daan_5655() {
	const katie_3786 = document.getElementById(lucas_6258)
	if (!katie_3786) return
	if (wout_9173()) katie_3786.dataset.smppTheme = 'true'
	else delete katie_3786.dataset.smppTheme
}
function fleur_6892(eli_7481) {
	maarten_2562 = eli_7481 !== false
	if (!maarten_2562) {
		document.querySelectorAll(`#${lucas_6258}`).forEach(casper_5692 => casper_5692.remove())
		return
	}
	milo_5023()
}
function lucas_8625(tessa_6265) {
	const xander_6761 = new Map()
	let sofia_2589 = 0
	let yannick_9808 = 0
	for (const hans_4327 of Array.isArray(tessa_6265) ? tessa_6265 : []) {
		if (hans_4327?.type !== 'normal') continue
		for (const laura_5340 of hans_4327.courses || []) {
			const katie_9729 = String(hans_4327.graphic?.description || '').match(/^([\d,.]+)\/([\d,.]+)$/)
			if (!katie_9729 || !laura_5340?.name) continue
			const xander_7808 = Number.parseFloat(katie_9729[1].replace(',', '.'))
			const bram_7473 = Number.parseFloat(katie_9729[2].replace(',', '.'))
			if (!Number.isFinite(xander_7808) || !Number.isFinite(bram_7473) || bram_7473 <= 0) continue
			const dylan_4372 = xander_6761.get(laura_5340.name) || {
				numerator: 0,
				denominator: 0
			}
			dylan_4372.numerator += xander_7808
			dylan_4372.denominator += bram_7473
			xander_6761.set(laura_5340.name, dylan_4372)
			sofia_2589 += xander_7808
			yannick_9808 += bram_7473
		}
	}
	const aaron_7965 = [...xander_6761.entries()]
		.filter(([, stefan_4059]) => stefan_4059.denominator > 0)
		.map(([yvonne_3224, ruben_2667]) => ({
			name: yvonne_3224,
			percent: (ruben_2667.numerator / ruben_2667.denominator) * 100
		}))
		.sort((eva_5599, ward_7373) => ward_7373.percent - eva_5599.percent || eva_5599.name.localeCompare(ward_7373.name, 'nl'))
	return {
		average: yannick_9808 > 0 ? (sofia_2589 / yannick_9808) * 100 : null,
		best: aaron_7965[0] || null,
		worst: aaron_7965[aaron_7965.length - 1] || null,
		subjectCount: aaron_7965.length,
		passCount: aaron_7965.filter(milo_6459 => milo_6459.percent >= 50).length,
		riskCount: aaron_7965.filter(lotte_4883 => lotte_4883.percent < 50).length,
		updatedAt: Date.now()
	}
}
function sofia_3010(max_3925 = false) {
	if (nina_4902()) return
	const finn_5748 = `${yara_9271}:${location.hostname}`
	const yvonne_3973 = document.getElementById(lucas_6258)?.shadowRoot
	const laura_8542 = yvonne_3973?.querySelector('.grade-status')
	chrome.storage.local.get(
		{
			[finn_5748]: null
		},
		maarten_1427 => {
			const koen_1696 = maarten_1427[finn_5748]
			if (!max_3925 && koen_1696?.updatedAt && Date.now() - koen_1696.updatedAt < 15 * 60 * 1000) {
				max_5054()
				return
			}
			if (luna_6173) return
			luna_6173 = true
			if (laura_8542) laura_8542.textContent = 'Punten worden geladen…'
			fetch('/results/api/v1/evaluations?itemsOnPage=500', {
				credentials: 'include'
			})
				.then(ben_3739 => {
					if (!ben_3739.ok) throw new Error(`Smartschool antwoordde met ${ben_3739.status}`)
					return ben_3739.json()
				})
				.then(vera_6196 => {
					const leon_2082 = lucas_8625(vera_6196)
					chrome.storage.local.set(
						{
							[finn_5748]: leon_2082
						},
						() => {
							luna_6173 = false
							if (chrome.runtime.lastError) {
								if (laura_8542) laura_8542.textContent = 'Punten konden niet lokaal worden bewaard.'
								return
							}
							max_5054()
						}
					)
				})
				.catch(() => {
					luna_6173 = false
					if (laura_8542) laura_8542.textContent = 'Punten niet geladen. Klik op Vernieuwen wanneer je bent ingelogd.'
				})
		}
	)
}
function max_5054() {
	const tessa_4135 = document.getElementById(lucas_6258)?.shadowRoot
	if (!tessa_4135) return
	const casper_6106 = `${yara_9271}:${location.hostname}`
	chrome.storage.local.get(
		{
			[yvonne_7131]: [],
			[max_1831]: [],
			[casper_6106]: null
		},
		yvonne_3755 => {
			if (!document.getElementById(lucas_6258)?.isConnected) return
			const casper_3005 = finn_8573(yvonne_3755[yvonne_7131])
			const sofia_5070 = Array.isArray(yvonne_3755[max_1831]) ? yvonne_3755[max_1831].filter(bram_3841 => typeof bram_3841 === 'string') : []
			const eva_5363 = tessa_4135.querySelector('.homework-count')
			const jules_8402 = tessa_4135.querySelector('.favorites-count')
			const zara_9308 = tessa_4135.querySelector('.mentions-count')
			const luna_8211 = tessa_4135.querySelector('.summary-text')
			const aaron_8398 = yvonne_3755[casper_6106]
			const lucas_8606 = tessa_4135.querySelector('.grade-average')
			const zoe_4781 = tessa_4135.querySelector('.grade-best')
			const rick_5729 = tessa_4135.querySelector('.grade-best-detail')
			const koen_3381 = tessa_4135.querySelector('.grade-worst')
			const finn_3231 = tessa_4135.querySelector('.grade-worst-detail')
			const stefan_1787 = tessa_4135.querySelector('.grade-status')
			if (eva_5363) eva_5363.textContent = `${casper_3005.length} ${casper_3005.length === 1 ? 'taak' : 'taken'}`
			if (jules_8402) jules_8402.textContent = `${sofia_5070.length} ${sofia_5070.length === 1 ? 'pagina' : "pagina's"}`
			if (zara_9308) zara_9308.textContent = `${robin_1571} ${robin_1571 === 1 ? 'nieuwe vermelding' : 'nieuwe vermeldingen'}`
			if (aaron_8398?.subjectCount > 0 && Number.isFinite(aaron_8398.average)) {
				if (lucas_8606)
					lucas_8606.textContent = `${aaron_8398.average.toLocaleString('nl-BE', {
						minimumFractionDigits: 1,
						maximumFractionDigits: 1
					})}%`
				if (zoe_4781) {
					zoe_4781.textContent = aaron_8398.best?.name || '—'
					zoe_4781.title = aaron_8398.best?.name || ''
				}
				if (rick_5729)
					rick_5729.textContent = aaron_8398.best
						? `${aaron_8398.best.percent.toLocaleString('nl-BE', {
								minimumFractionDigits: 1,
								maximumFractionDigits: 1
							})}%`
						: ''
				if (koen_3381) {
					koen_3381.textContent = aaron_8398.worst?.name || '—'
					koen_3381.title = aaron_8398.worst?.name || ''
				}
				if (finn_3231)
					finn_3231.textContent = aaron_8398.worst
						? `${aaron_8398.worst.percent.toLocaleString('nl-BE', {
								minimumFractionDigits: 1,
								maximumFractionDigits: 1
							})}% · ${aaron_8398.riskCount} risico`
						: ''
				if (stefan_1787)
					stefan_1787.textContent = `Berekening op basis van ${aaron_8398.subjectCount} vakken · ${aaron_8398.passCount} voldoende, ${aaron_8398.riskCount} onder 50%.`
			} else if (stefan_1787 && aaron_8398?.updatedAt) {
				stefan_1787.textContent = 'Geen scorepunten gevonden in je Smartschool-resultaten.'
			}
			if (luna_8211)
				luna_8211.textContent = casper_3005.length
					? `Je hebt ${casper_3005.length} ${casper_3005.length === 1 ? 'taak' : 'taken'} en ${sofia_5070.length} ${sofia_5070.length === 1 ? 'favoriet' : 'favorieten'} opgeslagen.`
					: `Je hebt ${sofia_5070.length} ${sofia_5070.length === 1 ? 'favoriet' : 'favorieten'} opgeslagen. Start een focusblok wanneer je klaar bent.`
			const ines_1757 = tessa_4135.querySelector('.summary-action')
			if (ines_1757) ines_1757.textContent = ines_3093.running ? 'Focus pauzeren' : 'Pomodoro starten'
		}
	)
}
let wout_3037 = {
	snake: null,
	tetris: null,
	flappy: null
}
let amber_9259 = 'snake'
let ruben_6715 = null
let stefan_5570 = {
	...eli_3549
}
let ward_9740 = null
let anouk_7681 = {
	...luna_7577
}
let thomas_2515 = null
let luna_1813 = null
let lars_9304 = null
let lotte_4884 = null
const zoe_9905 = new Set(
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
let kevin_3560 = null
function fleur_5265(tim_1291, dylan_3256) {
	const daan_8288 = document.getElementById(`gp-${tim_1291}-status`)
	if (daan_8288) daan_8288.textContent = dylan_3256
}
function sofia_6766(ruben_6971) {
	const tim_2174 = ruben_6971.querySelector('#jasmine_5716')
	const victor_9361 = ruben_6971.querySelector('#yvonne_4232')
	const stijn_7243 = ruben_6971.querySelector('#maarten_7646')
	const milo_2085 = tim_2174.getContext('2d')
	const anouk_7308 = victor_9361.getContext('2d')
	const fleur_8407 = stijn_7243.getContext('2d')
	if (!milo_2085 || !anouk_7308 || !fleur_8407) {
		olivia_6081('De minigames kunnen niet worden geladen in deze browser.')
		return
	}
	emma_7566(ruben_6971)
	willem_9026(ruben_6971)
	ruben_6971.querySelector('#lucas_6244').addEventListener('click', () => nina_2851(ruben_6971))
	ruben_6971.querySelector('#zara_8227').addEventListener('click', () => roos_6222(ruben_6971))
	ruben_6971.querySelector('#noah_8219').addEventListener('click', () => maya_3916(ruben_6971))
	ruben_6971.querySelector('#victor_3644').addEventListener('click', () => max_7930(ruben_6971))
	const daan_7696 = ruben_6971.querySelector('#jules_7223')
	ruben_6971.querySelector('#lisa_4314').addEventListener('click', () => {
		if (!milo_7921 || daan_7696.open) return
		daan_7696.showModal()
		ruben_6971.querySelector('#yannick_9461').focus()
	})
	ruben_6971.querySelector('#eli_3245').addEventListener('click', () => daan_7696.close())
	daan_7696.addEventListener('click', lucas_9436 => {
		if (lucas_9436.target === daan_7696) daan_7696.close()
	})
	ruben_6971.querySelector('#yannick_9461').addEventListener('keydown', bram_2246 => {
		if (bram_2246.key === 'Enter') {
			bram_2246.preventDefault()
			emma_9468(amber_9259, ruben_6971)
		}
	})
	ruben_6971.querySelector('#yannick_9461').addEventListener('input', () => {
		nina_3740 = null
		ruben_6971.querySelector('#maya_7543').value = ''
		ruben_6971.querySelector('#victor_3644').disabled = true
		ruben_6971.querySelector('#niels_9551').textContent = 'Druk op Enter om de score van deze speler te laden.'
	})
	ruben_6971.querySelector('#maya_7543').addEventListener('keydown', max_4091 => {
		if (max_4091.key === 'Enter') {
			max_4091.preventDefault()
			max_7930(ruben_6971)
		}
	})
	ruben_6971.querySelector('#daan_6997').addEventListener('click', () => lars_2703(ruben_6971))
	ruben_6971.querySelector('#maya_6349').addEventListener('keydown', eva_2771 => {
		if (eva_2771.key === 'Enter') {
			eva_2771.preventDefault()
			lars_2703(ruben_6971)
		}
	})
	ruben_6971.querySelector('#willem_6823').addEventListener('click', lisa_9988 => {
		const yvonne_8761 = lisa_9988.target.closest('[data-gp-unban-player]')
		if (yvonne_8761) casper_2548(yvonne_8761.dataset.gpUnbanPlayer, ruben_6971)
	})
	ruben_6971.querySelectorAll('.gp-game-pick').forEach(yvonne_2602 => {
		yvonne_2602.addEventListener('click', () => {
			leon_3961()
			amber_9259 = yvonne_2602.dataset.gpGame
			ruben_6971.querySelectorAll('.gp-game-pick').forEach(casper_8432 => {
				const olivia_7758 = casper_8432 === yvonne_2602
				casper_8432.classList.toggle('active', olivia_7758)
				casper_8432.setAttribute('aria-selected', olivia_7758 ? 'true' : 'false')
			})
			ruben_6971.querySelectorAll('.gp-game-panel').forEach(jasmine_7714 => {
				jasmine_7714.classList.toggle('active', jasmine_7714.dataset.gpGamePanel === amber_9259)
			})
			finn_8296(amber_9259, ruben_6971)
			if (milo_7921) emma_9468(amber_9259, ruben_6971)
		})
	})
	sam_5271(ruben_6971, milo_2085)
	casper_9554(ruben_6971, milo_2085)
	lisa_7507(ruben_6971, fleur_8407)
	aaron_4849(ruben_6971, fleur_8407)
	sam_4670(ruben_6971, anouk_7308)
	lisa_3569(ruben_6971)
	stijn_3064(ruben_6971)
	ruben_6971.querySelector('#zara_7968').addEventListener('click', () => maya_1371(ruben_6971, milo_2085))
	ruben_6971.querySelector('#zoe_7075').addEventListener('click', () => sam_5271(ruben_6971, milo_2085))
	ruben_6971.querySelector('#ines_2139').addEventListener('click', sam_5663 => {
		const casper_3146 = sam_5663.currentTarget
		const lotte_3765 = ruben_6971.querySelector('#sara_1558')
		const rick_3574 = casper_3146.getAttribute('aria-expanded') === 'true'
		lotte_3765.hidden = rick_3574
		casper_3146.setAttribute('aria-expanded', rick_3574 ? 'false' : 'true')
		if (!rick_3574) lotte_3765.querySelector('input')?.focus()
	})
	ruben_6971.querySelectorAll('[data-snake-setting]').forEach(lucas_9476 => {
		lucas_9476.addEventListener('change', () => luna_9407(ruben_6971, milo_2085))
	})
	ruben_6971.querySelector('#maarten_3282').addEventListener('click', () => isa_6013(ruben_6971, fleur_8407))
	ruben_6971.querySelector('#eva_2976').addEventListener('click', () => bram_3481(ruben_6971, fleur_8407))
	ruben_6971.querySelector('#nina_3270').addEventListener('click', () => lisa_7507(ruben_6971, fleur_8407))
	ruben_6971.querySelector('#maarten_7646').addEventListener('pointerdown', eva_8488 => {
		eva_8488.preventDefault()
		bram_3481(ruben_6971, fleur_8407)
	})
	ruben_6971.querySelector('#stefan_1304').addEventListener('click', willem_6096 => {
		const nina_6630 = willem_6096.currentTarget
		const katie_9581 = ruben_6971.querySelector('#amber_6393')
		const sofia_5220 = nina_6630.getAttribute('aria-expanded') === 'true'
		katie_9581.hidden = sofia_5220
		nina_6630.setAttribute('aria-expanded', sofia_5220 ? 'false' : 'true')
		if (!sofia_5220) katie_9581.querySelector('input')?.focus()
	})
	ruben_6971.querySelectorAll('[data-flappy-setting]').forEach(willem_6871 => {
		willem_6871.addEventListener('change', () => lucas_2185(ruben_6971, fleur_8407))
	})
	ruben_6971.querySelector('#dylan_8395').addEventListener('click', () => luna_8614(ruben_6971, anouk_7308))
	ruben_6971.querySelector('#hans_8717').addEventListener('click', () => sam_4670(ruben_6971, anouk_7308))
	ruben_6971.querySelector('#emma_7071').addEventListener('click', () => lisa_3569(ruben_6971))
	ruben_6971.querySelector('#pieter_2447').addEventListener('click', () => stijn_3064(ruben_6971))
	ruben_6971.querySelector('#jasmine_8860').addEventListener('click', lotte_3113 => {
		const sam_1507 = lotte_3113.target.closest('[data-memory-index]')
		if (sam_1507) pieter_9587(ruben_6971, Number(sam_1507.dataset.memoryIndex))
	})
	ruben_6971.querySelectorAll('[data-touch-game] button').forEach(yannick_9786 => {
		yannick_9786.addEventListener('click', () => {
			if (yannick_9786.closest('[data-touch-game="snake"]')) lisa_7516(yannick_9786.dataset.dir)
			else if (yannick_9786.closest('[data-touch-game="2048"]')) laura_8360(yannick_9786.dataset.dir)
		})
	})
	document.addEventListener('keydown', eva_7425 => ben_1104(eva_7425, ruben_6971, milo_2085, anouk_7308, fleur_8407))
}
let maya_9670 = {
	snake: 0,
	'flappy-bird': 0,
	tetris: 0,
	2048: 0,
	memory: null
}
let daan_3403 = ''
let rick_8154 = false
let ward_4042 = false
const yannick_5674 = () => rick_8154 || ward_4042
let daan_9185 = {
	snake: [],
	'flappy-bird': [],
	tetris: [],
	2048: [],
	memory: []
}
let bas_8536 = {}
let milo_7921 = false
let nina_3740 = null
function stijn_4020(jasmine_7101) {
	const ward_1700 = willem_8457 => {
		const maarten_4239 = Number(jasmine_7101?.[willem_8457])
		return Number.isFinite(maarten_4239) && maarten_4239 > 0 ? Math.floor(maarten_4239) : 0
	}
	const lucas_1538 = Number(jasmine_7101?.memory)
	return {
		snake: ward_1700('snake'),
		'flappy-bird': ward_1700('flappy-bird'),
		tetris: ward_1700('tetris'),
		2048: ward_1700('2048'),
		memory: Number.isFinite(lucas_1538) && lucas_1538 > 0 ? Math.floor(lucas_1538) : null
	}
}
function emma_7566(maya_6550 = document.getElementById(isa_3848)) {
	chrome.storage.local.get(
		{
			[ines_5330]: null
		},
		ben_7893 => {
			if (chrome.runtime.lastError) return
			maya_9670 = stijn_4020(ben_7893[ines_5330])
			tim_7532(maya_6550)
		}
	)
}
function tim_7532(katie_9374 = document.getElementById(isa_3848)) {
	if (!katie_9374) return
	Object.entries(maya_9670).forEach(([finn_2150, lisa_3523]) => {
		const tim_8848 = katie_9374.querySelector(`[data-gp-record="${finn_2150}"]`)
		if (!tim_8848) return
		if (lisa_3523 === null) {
			tim_8848.textContent = 'Nog geen record'
			return
		}
		const dylan_2440 = finn_2150 === 'memory' ? 'pogingen' : 'punten'
		tim_8848.textContent = `${lisa_3523} ${dylan_2440}`
	})
}
function rick_8059(jules_3774, roos_2799) {
	const aaron_8864 = new Set(['snake', 'flappy-bird', 'tetris', '2048', 'memory'])
	const stijn_7390 = Number(roos_2799)
	if (!aaron_8864.has(jules_3774) || !Number.isFinite(stijn_7390) || stijn_7390 <= 0) return
	const milo_9367 = Math.floor(stijn_7390)
	const lotte_7161 = maya_9670[jules_3774]
	const maya_4321 = jules_3774 === 'memory' ? lotte_7161 === null || milo_9367 < lotte_7161 : milo_9367 > lotte_7161
	if (!maya_4321) return
	maya_9670 = {
		...maya_9670,
		[jules_3774]: milo_9367
	}
	chrome.storage.local.set({
		[ines_5330]: maya_9670
	})
	tim_7532()
}
function amber_8323(jasmine_8959) {
	return typeof jasmine_8959 === 'string'
		? jasmine_8959
				.replace(/[\u0000-\u001f\u007f]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 20)
		: ''
}
function ines_9995(yvonne_4506) {
	const roos_4980 = ['snake', 'flappy-bird', 'tetris', '2048', 'memory']
	const stefan_7607 = {}
	roos_4980.forEach(bram_2788 => {
		const xander_2852 = new Map()
		;(Array.isArray(yvonne_4506?.[bram_2788]) ? yvonne_4506[bram_2788] : []).forEach(zara_5262 => {
			const ines_7327 = amber_8323(zara_5262?.name)
			const luna_2159 = Number(zara_5262?.score)
			if (!ines_7327 || !Number.isFinite(luna_2159) || luna_2159 < 0 || (bram_2788 === 'memory' && luna_2159 === 0)) return
			const vera_1450 = {
				name: ines_7327,
				score: Math.floor(luna_2159),
				playedAt: Number.isFinite(zara_5262?.playedAt) ? zara_5262.playedAt : 0,
				userId: typeof zara_5262?.userId === 'string' ? zara_5262.userId : '',
				avatarUrl: typeof zara_5262?.avatarUrl === 'string' && /^https:\/\//.test(zara_5262.avatarUrl) ? zara_5262.avatarUrl : ''
			}
			const tessa_5611 = ines_7327.toLocaleLowerCase()
			const hans_2137 = xander_2852.get(tessa_5611)
			const stefan_4842 = !hans_2137 || (bram_2788 === 'memory' ? vera_1450.score < hans_2137.score : vera_1450.score > hans_2137.score)
			if (stefan_4842) xander_2852.set(tessa_5611, vera_1450)
		})
		stefan_7607[bram_2788] = [...xander_2852.values()]
			.sort(
				(yvonne_5227, roos_7033) =>
					(bram_2788 === 'memory' ? yvonne_5227.score - roos_7033.score : roos_7033.score - yvonne_5227.score) ||
					yvonne_5227.name.localeCompare(roos_7033.name, 'nl')
			)
			.slice(0, 10)
	})
	return stefan_7607
}
function sara_3601(stefan_3813, jules_9718 = {}) {
	return new Promise((bas_2287, luna_4119) => {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: stefan_3813,
				...jules_9718
			},
			alex_2516 => {
				if (chrome.runtime.lastError) {
					luna_4119(new Error(chrome.runtime.lastError.message))
					return
				}
				if (alex_2516?.error) {
					luna_4119(new Error(alex_2516.error))
					return
				}
				bas_2287(alex_2516?.data)
			}
		)
	})
}
function eva_7363(sofia_7558, maya_7979) {
	const stefan_5094 = typeof maya_7979?.message === 'string' ? maya_7979.message : ''
	if (sofia_7558 === 'flappy-bird' && /geldige minigame|flappy-bird|constraint/i.test(stefan_5094)) {
		return 'Flappy Bird ontbreekt nog in de scoreborddatabase. Voer sql/yalsify-minigame-leaderboards.sql opnieuw uit.'
	}
	return stefan_5094 || 'Scorebord niet beschikbaar. Controleer je verbinding.'
}
function finn_8296(finn_2274 = amber_9259, stijn_1827 = document.getElementById(isa_3848)) {
	if (!Object.hasOwn(daan_9185, finn_2274)) return
	bas_8536[finn_2274] = 'Scorebord laden…'
	ines_6142(finn_2274, stijn_1827)
	sara_3601('minigame-leaderboard-get', {
		game: finn_2274
	})
		.then(ines_9363 => {
			daan_9185 = ines_9995({
				...daan_9185,
				[finn_2274]: ines_9363
			})
			bas_8536[finn_2274] = ''
			ines_6142(finn_2274, stijn_1827)
		})
		.catch(eva_1194 => {
			bas_8536[finn_2274] = eva_7363(finn_2274, eva_1194)
			ines_6142(finn_2274, stijn_1827)
		})
}
async function lars_6010(pieter_8107 = document.getElementById(isa_3848)) {
	const bram_8961 = pieter_8107?.querySelector('#gp-game-admin')
	const daan_6355 = pieter_8107?.querySelector('#gp-game-admin-open')
	const lotte_1261 = pieter_8107?.querySelector('#gp-game-owner-check')
	if (!bram_8961 || !daan_6355) return
	bram_8961.hidden = true
	daan_6355.hidden = true
	if (lotte_1261) lotte_1261.hidden = true
	try {
		milo_7921 = (await sara_3601('minigame-owner-status')) === true
		daan_6355.hidden = !milo_7921
		bram_8961.hidden = !milo_7921
		if (!milo_7921) return
		if (lotte_1261) lotte_1261.hidden = true
		await emma_9468(amber_9259, pieter_8107)
	} catch {
		milo_7921 = false
		if (lotte_1261) {
			lotte_1261.hidden = false
			lotte_1261.textContent = 'Ownerbeheer kon niet worden gecontroleerd. Controleer je verbinding.'
		}
	}
}
async function emma_9468(emma_5470 = amber_9259, stijn_3400 = document.getElementById(isa_3848)) {
	if (!milo_7921 || !stijn_3400) return false
	const katie_2946 = {
		snake: 'Snake',
		'flappy-bird': 'Flappy Bird',
		tetris: 'Tetris',
		2048: '2048',
		memory: 'Memory'
	}
	const fleur_6157 = stijn_3400.querySelector('#niels_9551')
	const willem_3286 = stijn_3400.querySelector('#yara_8405')
	const pieter_5671 = stijn_3400.querySelector('#yannick_9461')
	const sam_6796 = stijn_3400.querySelector('#maya_7543')
	const roos_2210 = stijn_3400.querySelector('#victor_3644')
	const maarten_1461 = stijn_3400.querySelector('#willem_6823')
	if (pieter_5671 && !pieter_5671.value && daan_3403) pieter_5671.value = daan_3403
	const wout_9061 = amber_8323(pieter_5671?.value)
	if (willem_3286) willem_3286.textContent = katie_2946[emma_5470] || 'Minigame'
	if (sam_6796) sam_6796.min = emma_5470 === 'memory' ? '1' : '0'
	if (roos_2210) roos_2210.disabled = true
	nina_3740 = null
	if (fleur_6157) fleur_6157.textContent = 'Beheer laden…'
	try {
		const vera_6463 = await sara_3601('minigame-owner-tools-get', {
			game: emma_5470,
			name: wout_9061
		})
		if (emma_5470 !== amber_9259 || amber_8323(pieter_5671?.value) !== wout_9061) {
			return false
		}
		if (sam_6796) {
			sam_6796.value = typeof vera_6463?.score === 'number' && Number.isSafeInteger(vera_6463.score) ? String(vera_6463.score) : ''
		}
		nina_3740 = wout_9061 ? `${emma_5470}:${wout_9061.toLowerCase()}` : null
		if (roos_2210) roos_2210.disabled = !wout_9061
		if (maarten_1461) {
			maarten_1461.replaceChildren()
			const yannick_1357 = Array.isArray(vera_6463?.bans) ? vera_6463.bans : []
			if (!yannick_1357.length) {
				const nina_5269 = document.createElement('li')
				nina_5269.className = 'gp-leaderboard-empty'
				nina_5269.textContent = 'Geen spelers geblokkeerd.'
				maarten_1461.appendChild(nina_5269)
			} else {
				yannick_1357.forEach(sam_1115 => {
					const milo_7883 = amber_8323(sam_1115?.name)
					if (!milo_7883) return
					const luna_2562 = document.createElement('li')
					luna_2562.className = 'gp-game-admin-ban'
					const sofia_5377 = document.createElement('span')
					sofia_5377.textContent = milo_7883
					const pieter_7193 = document.createElement('button')
					pieter_7193.type = 'button'
					pieter_7193.textContent = 'Deblokkeren'
					pieter_7193.dataset.gpUnbanPlayer = milo_7883
					luna_2562.append(sofia_5377, pieter_7193)
					maarten_1461.appendChild(luna_2562)
				})
			}
		}
		if (fleur_6157) {
			fleur_6157.textContent = wout_9061 ? `Score van ${wout_9061} klaar om aan te passen.` : 'Vul een spelersnaam in om diens score aan te passen.'
		}
		return true
	} catch (koen_7547) {
		if (fleur_6157 && emma_5470 === amber_9259 && amber_8323(pieter_5671?.value) === wout_9061) {
			fleur_6157.textContent = koen_7547.message || 'Minigamebeheer laden is niet gelukt.'
		}
		return false
	}
}
async function anouk_8491(alex_9097) {
	try {
		const casper_3709 = await sara_3601('status')
		if (casper_3709?.signedIn) {
			const casper_1928 = String(casper_3709.user?.email || '').split('@')[0]
			daan_3403 = amber_8323(casper_3709.nickname || casper_1928) || 'Speler'
			rick_8154 = true
			ward_4042 = false
		} else {
			rick_8154 = false
			daan_3403 = ''
		}
	} catch {
		rick_8154 = false
		daan_3403 = ''
	}
	amber_5417(alex_9097)
	finn_8296(amber_9259, alex_9097)
	lars_6010(alex_9097)
}
function willem_9026(stefan_2826 = document.getElementById(isa_3848)) {
	void anouk_8491(stefan_2826)
}
function amber_5417(mila_7530 = document.getElementById(isa_3848)) {
	if (!mila_7530) return
	const mila_7994 = !yannick_5674()
	const olivia_1257 = mila_7530.querySelector('#noah_6761')
	if (olivia_1257) olivia_1257.hidden = !mila_7994
	const roos_6417 = mila_7530.querySelector('#yannick_7154')
	if (roos_6417) roos_6417.hidden = mila_7994
	const tim_6222 = mila_7530.querySelector('#olivia_5048')
	if (tim_6222) {
		tim_6222.textContent = rick_8154 ? `Ingelogd als ${daan_3403}` : 'Offline spelen · geen scorebord'
	}
	const willem_3655 = mila_7530.querySelector('#zoe_7781')
	if (willem_3655 && !mila_7994) willem_3655.textContent = ''
}
function maya_3916(yvonne_3233 = document.getElementById(isa_3848)) {
	if (!yvonne_3233) return
	const laura_9025 = yvonne_3233.querySelector('#noah_6761')
	const tim_8342 = yvonne_3233.querySelector('#zoe_7781')
	if (tim_8342) tim_8342.textContent = 'Kies hoe je wilt spelen.'
	if (laura_9025) laura_9025.hidden = false
	yvonne_3233.querySelector('#lucas_6244')?.focus()
}
async function nina_2851(mila_8350 = document.getElementById(isa_3848)) {
	const rick_8658 = mila_8350?.querySelector('#gp-game-player-status')
	const ines_5466 = mila_8350?.querySelector('#gp-game-google-login')
	if (ines_5466) ines_5466.disabled = true
	if (rick_8658) rick_8658.textContent = 'Google-venster openen…'
	try {
		await sara_3601('google-login')
		await anouk_8491(mila_8350)
		if (!rick_8154 && rick_8658) rick_8658.textContent = 'Inloggen is niet gelukt. Probeer het opnieuw.'
		else mila_8350?.querySelector('#gp-snake-start')?.focus()
	} catch (zoe_4711) {
		if (rick_8658) rick_8658.textContent = zoe_4711?.message || 'Inloggen met Google is niet gelukt.'
	} finally {
		if (ines_5466) ines_5466.disabled = false
	}
}
function roos_6222(katie_6846 = document.getElementById(isa_3848)) {
	ward_4042 = true
	rick_8154 = false
	daan_3403 = ''
	amber_5417(katie_6846)
	katie_6846?.querySelector('#gp-snake-start')?.focus()
}
async function max_7930(yara_3509 = document.getElementById(isa_3848)) {
	const pieter_4885 = yara_3509?.querySelector('#gp-game-admin-target-name')
	const nina_5933 = yara_3509?.querySelector('#gp-game-admin-score')
	const noah_4365 = yara_3509?.querySelector('#gp-game-admin-status')
	const bram_9342 = amber_8323(pieter_4885?.value)
	if (!bram_9342) {
		if (noah_4365) noah_4365.textContent = 'Vul de spelersnaam in waarvan je de score wilt aanpassen.'
		pieter_4885?.focus()
		return
	}
	if (nina_3740 !== `${amber_9259}:${bram_9342.toLowerCase()}`) {
		if (noah_4365) noah_4365.textContent = 'Druk op Enter om eerst de score van deze speler te laden.'
		pieter_4885?.focus()
		return
	}
	if (!nina_5933?.value.trim()) {
		if (noah_4365) noah_4365.textContent = 'Vul een geldige score in.'
		return
	}
	const maya_2389 = Number(nina_5933.value)
	if (!Number.isSafeInteger(maya_2389) || maya_2389 < 0 || maya_2389 > 1000000000 || (amber_9259 === 'memory' && maya_2389 === 0)) {
		if (noah_4365) noah_4365.textContent = 'De score is ongeldig.'
		return
	}
	if (noah_4365) noah_4365.textContent = 'Score opslaan…'
	try {
		await sara_3601('minigame-owner-score-set', {
			game: amber_9259,
			name: bram_9342,
			score: maya_2389
		})
		finn_8296(amber_9259, yara_3509)
		if ((await emma_9468(amber_9259, yara_3509)) && noah_4365) noah_4365.textContent = `De score van ${bram_9342} is bijgewerkt.`
	} catch (eli_5824) {
		if (noah_4365) noah_4365.textContent = eli_5824.message || 'Je score aanpassen is niet gelukt.'
	}
}
async function lars_2703(niels_5399 = document.getElementById(isa_3848)) {
	const robin_9732 = niels_5399?.querySelector('#gp-game-admin-ban-name')
	const zara_6290 = niels_5399?.querySelector('#gp-game-admin-status')
	const katie_8984 = amber_8323(robin_9732?.value)
	if (!katie_8984) {
		if (zara_6290) zara_6290.textContent = 'Vul de spelersnaam in die je wilt blokkeren.'
		robin_9732?.focus()
		return
	}
	if (zara_6290) zara_6290.textContent = 'Speler blokkeren…'
	try {
		await sara_3601('minigame-owner-ban-player', {
			name: katie_8984
		})
		if (robin_9732) robin_9732.value = ''
		finn_8296(amber_9259, niels_5399)
		if ((await emma_9468(amber_9259, niels_5399)) && zara_6290) zara_6290.textContent = `${katie_8984} is geblokkeerd voor alle minigames.`
	} catch (xander_4628) {
		if (zara_6290) zara_6290.textContent = xander_4628.message || 'Speler blokkeren is niet gelukt.'
	}
}
async function casper_2548(ruben_5117, anouk_2139 = document.getElementById(isa_3848)) {
	const xander_2539 = anouk_2139?.querySelector('#gp-game-admin-status')
	if (xander_2539) xander_2539.textContent = 'Speler deblokkeren…'
	try {
		await sara_3601('minigame-owner-unban-player', {
			name: ruben_5117
		})
		if ((await emma_9468(amber_9259, anouk_2139)) && xander_2539) xander_2539.textContent = `${ruben_5117} is gedeblokkeerd.`
	} catch (daan_1723) {
		if (xander_2539) xander_2539.textContent = daan_1723.message || 'Speler deblokkeren is niet gelukt.'
	}
}
function maya_1253(hans_5959 = document.getElementById(isa_3848)) {
	if (yannick_5674()) return true
	const sofia_6126 = hans_5959?.querySelector('#gp-game-player-status')
	if (sofia_6126) sofia_6126.textContent = 'Log eerst in met Google of kies offline spelen.'
	maya_3916(hans_5959)
	return false
}
function ines_6142(daan_4155 = amber_9259, hans_9935 = document.getElementById(isa_3848)) {
	if (!hans_9935) return
	if (daan_4155 !== amber_9259) return
	const robin_8882 = hans_9935.querySelector('#thomas_6739')
	const ruben_5684 = hans_9935.querySelector('#max_2221')
	if (!ruben_5684) return
	const anouk_2202 = {
		snake: 'Snake',
		'flappy-bird': 'Flappy Bird',
		tetris: 'Tetris',
		2048: '2048',
		memory: 'Memory'
	}
	if (robin_8882) robin_8882.textContent = anouk_2202[daan_4155] || 'Minigame'
	ruben_5684.replaceChildren()
	if (bas_8536[daan_4155]) {
		const eli_7386 = document.createElement('li')
		eli_7386.className = 'gp-leaderboard-empty'
		eli_7386.textContent = bas_8536[daan_4155]
		ruben_5684.appendChild(eli_7386)
		return
	}
	const noah_4735 = (daan_9185[daan_4155] || []).slice(0, 10)
	if (!noah_4735.length) {
		const zoe_5374 = document.createElement('li')
		zoe_5374.className = 'gp-leaderboard-empty'
		zoe_5374.textContent = 'Nog geen scores. Speel een ronde om op het scorebord te komen.'
		ruben_5684.appendChild(zoe_5374)
		return
	}
	noah_4735.forEach((maya_9312, dylan_3452) => {
		const milo_1786 = document.createElement('li')
		milo_1786.className = 'gp-leaderboard-row'
		const eva_4522 = document.createElement('span')
		eva_4522.className = 'gp-leaderboard-rank'
		eva_4522.textContent = `${dylan_3452 + 1}.`
		const lotte_5216 = roos_5455(maya_9312)
		const yvonne_3659 = document.createElement(maya_9312.userId ? 'button' : 'span')
		yvonne_3659.className = 'gp-leaderboard-name'
		yvonne_3659.textContent = maya_9312.name
		if (maya_9312.userId) {
			yvonne_3659.type = 'button'
			yvonne_3659.title = 'Profiel bekijken'
			yvonne_3659.addEventListener('click', () => yvonne_6572(maya_9312, hans_9935))
		}
		const yvonne_6094 = document.createElement('strong')
		yvonne_6094.className = 'gp-leaderboard-score'
		yvonne_6094.textContent = `${maya_9312.score} ${daan_4155 === 'memory' ? 'pogingen' : 'punten'}`
		milo_1786.append(eva_4522, lotte_5216, yvonne_3659, yvonne_6094)
		ruben_5684.appendChild(milo_1786)
	})
}
function roos_5455(willem_7269) {
	const stefan_7985 = document.createElement('span')
	stefan_7985.className = 'gp-lb-avatar'
	stefan_7985.textContent = (willem_7269.name || '?').slice(0, 2).toUpperCase()
	if (willem_7269.avatarUrl) {
		const ward_5973 = document.createElement('img')
		ward_5973.className = 'gp-lb-avatar'
		ward_5973.alt = ''
		ward_5973.src = willem_7269.avatarUrl
		ward_5973.addEventListener('error', () => ward_5973.replaceWith(stefan_7985))
		return ward_5973
	}
	return stefan_7985
}
async function yvonne_6572(lars_2953, katie_1074 = document.getElementById(isa_3848)) {
	const laura_9007 = katie_1074?.querySelector('#gp-panel-games')
	if (!laura_9007 || !lars_2953?.userId) return
	laura_9007.querySelector('.gp-lb-profile-back')?.remove()
	const yannick_4094 = document.createElement('div')
	yannick_4094.className = 'gp-lb-profile-back'
	const amber_3488 = document.createElement('div')
	amber_3488.className = 'gp-lb-profile'
	amber_3488.setAttribute('role', 'dialog')
	amber_3488.setAttribute('aria-label', `Profiel van ${lars_2953.name}`)
	const bram_5726 = document.createElement('div')
	bram_5726.className = 'gp-lb-profile-top'
	const casper_4308 = document.createElement('div')
	const alex_8273 = document.createElement('h4')
	alex_8273.textContent = lars_2953.name
	casper_4308.append(alex_8273)
	bram_5726.append(roos_5455(lars_2953), casper_4308)
	const hans_6277 = document.createElement('p')
	amber_3488.append(bram_5726, hans_6277)
	const jules_8039 = document.createElement('div')
	jules_8039.className = 'gp-lb-profile-actions'
	const isa_3419 = document.createElement('button')
	isa_3419.type = 'button'
	isa_3419.className = 'gp-game-btn'
	isa_3419.textContent = 'Sluiten'
	jules_8039.append(isa_3419)
	amber_3488.append(jules_8039)
	yannick_4094.append(amber_3488)
	laura_9007.style.position = laura_9007.style.position || 'relative'
	laura_9007.append(yannick_4094)
	const wout_5325 = () => yannick_4094.remove()
	isa_3419.addEventListener('click', wout_5325)
	yannick_4094.addEventListener('click', dylan_8376 => {
		if (dylan_8376.target === yannick_4094) wout_5325()
	})
	isa_3419.focus()
	if (!rick_8154) {
		hans_6277.textContent = 'Log in met Google om profielen te bekijken.'
		return
	}
	hans_6277.textContent = 'Profiel laden…'
	try {
		const tim_4141 = await sara_3601('profile-get', {
			userId: lars_2953.userId
		})
		hans_6277.textContent = ''
		const nina_3390 = String(tim_4141?.status || '').trim()
		const vera_9011 = String(tim_4141?.bio || '').trim()
		if (tim_4141?.avatar_url && !lars_2953.avatarUrl)
			bram_5726.replaceChild(
				roos_5455({
					...lars_2953,
					avatarUrl: tim_4141.avatar_url
				}),
				bram_5726.firstChild
			)
		const stefan_5939 = document.createElement('div')
		stefan_5939.className = 'gp-lb-badges'
		if (tim_4141?.is_owner)
			stefan_5939.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Owner'
				})
			)
		if (tim_4141?.is_admin)
			stefan_5939.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Admin'
				})
			)
		if (tim_4141?.is_moderator)
			stefan_5939.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Mod'
				})
			)
		;(Array.isArray(tim_4141?.roles) ? tim_4141.roles : []).forEach(hans_2591 => {
			stefan_5939.append(
				Object.assign(document.createElement('span'), {
					textContent: String(hans_2591?.badge_label || hans_2591?.name || '')
				})
			)
		})
		if (stefan_5939.childElementCount) casper_4308.append(stefan_5939)
		hans_6277.textContent = [nina_3390, vera_9011].filter(Boolean).join('\n\n') || 'Dit account heeft nog geen profieltekst.'
	} catch (seppe_4624) {
		hans_6277.textContent = seppe_4624?.message || 'Het profiel kon niet worden geladen.'
	}
}
async function max_5430(sara_4049, lucas_5402) {
	const anouk_4909 = new Set(['snake', 'flappy-bird', 'tetris', '2048', 'memory'])
	const finn_8964 = Number(lucas_5402)
	if (!rick_8154 || !daan_3403 || !anouk_4909.has(sara_4049) || !Number.isFinite(finn_8964) || finn_8964 < 0) return
	if (sara_4049 === 'memory' && finn_8964 === 0) return
	bas_8536[sara_4049] = 'Score versturen…'
	ines_6142(sara_4049)
	try {
		const tessa_6203 = await sara_3601('minigame-leaderboard-submit', {
			game: sara_4049,
			name: daan_3403,
			score: Math.floor(finn_8964)
		})
		daan_9185 = ines_9995({
			...daan_9185,
			[sara_4049]: tessa_6203
		})
		bas_8536[sara_4049] = ''
	} catch (leon_6884) {
		bas_8536[sara_4049] = eva_7363(sara_4049, leon_6884)
	}
	ines_6142(sara_4049)
}
const emma_8711 = 'https://codevictorini.github.io/yalsifyweb/theme.html'
function eli_8329(aaron_5884) {
	const ines_8724 = JSON.stringify({
		v: 1,
		n: aaron_5884.navigation,
		b: aaron_5884.background,
		f: aaron_5884.font
	})
	const aaron_2409 = new TextEncoder().encode(ines_8724)
	let zoe_2220 = ''
	aaron_2409.forEach(lars_9637 => (zoe_2220 += String.fromCharCode(lars_9637)))
	return 'YTH1-' + btoa(zoe_2220).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function lisa_2206(emma_9194) {
	const robin_9037 = String(emma_9194 || '').match(/YTH1-([A-Za-z0-9_-]+)/)
	if (!robin_9037) throw new Error('Dit is geen geldige themalink.')
	const ruben_9231 = robin_9037[1].replace(/-/g, '+').replace(/_/g, '/')
	let eva_5083
	try {
		const kevin_6243 = atob(ruben_9231.padEnd(Math.ceil(ruben_9231.length / 4) * 4, '='))
		eva_5083 = JSON.parse(new TextDecoder().decode(Uint8Array.from(kevin_6243, isa_5590 => isa_5590.charCodeAt(0))))
	} catch {
		throw new Error('Deze themalink kon niet worden gelezen.')
	}
	const casper_7268 = ['system', ...Object.keys(seppe_5285)]
	if (!eva_5083 || eva_5083.v !== 1 || !/^#[0-9a-f]{6}$/i.test(eva_5083.n) || !/^#[0-9a-f]{6}$/i.test(eva_5083.b) || !casper_7268.includes(eva_5083.f))
		throw new Error('Deze themalink wordt niet ondersteund.')
	return {
		navigation: eva_5083.n.toLowerCase(),
		background: eva_5083.b.toLowerCase(),
		font: eva_5083.f
	}
}
function jasmine_1409(ben_4302) {
	const willem_1490 = ben_4302.querySelector('#ines_9194')
	const robin_7450 = (zara_4296, wout_1379 = false) => {
		if (!willem_1490) return
		willem_1490.textContent = zara_4296
		willem_1490.style.color = wout_1379 ? '#a52d38' : ''
	}
	ben_4302.querySelector('#ben_9648')?.addEventListener('click', async () => {
		const maarten_3061 = `${emma_8711}#${eli_8329({
			navigation: ben_4302.querySelector('#casper_7127').value,
			background: ben_4302.querySelector('#pieter_9802').value,
			font: ben_4302.querySelector('#zara_9792').value
		})}`
		try {
			await navigator.clipboard.writeText(maarten_3061)
			robin_7450('Themalink gekopieerd. Stuur hem naar een klasgenoot.')
		} catch {
			const maarten_8757 = ben_4302.querySelector('#amber_3792')
			maarten_8757.value = maarten_3061
			maarten_8757.select()
			robin_7450('Kopieer de link met Ctrl+C.')
		}
	})
	ben_4302.querySelector('#lucas_3431')?.addEventListener('click', () => {
		try {
			const rick_8813 = lisa_2206(ben_4302.querySelector('#amber_3792').value)
			ben_4302.querySelector('#casper_7127').value = rick_8813.navigation
			ben_4302.querySelector('#pieter_9802').value = rick_8813.background
			ben_4302.querySelector('#zara_9792').value = rick_8813.font
			ben_4302.querySelector('#casper_7127').dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
			ben_4302.querySelector('#zara_9792').dispatchEvent(
				new Event('change', {
					bubbles: true
				})
			)
			dylan_4330()
			ben_4302.querySelector('#amber_3792').value = ''
			robin_7450('Thema toegepast. Klik op Opslaan om het te bewaren.')
		} catch (jules_1615) {
			robin_7450(jules_1615.message, true)
		}
	})
}
function eva_3432(alex_7621) {
	jasmine_1409(alex_7621)
	const alex_4825 = () => {
		const lars_1474 = alex_7621.querySelector('#casper_7127')?.value?.toLowerCase()
		const leon_9497 = alex_7621.querySelector('#pieter_9802')?.value?.toLowerCase()
		const dylan_9027 = alex_7621.querySelector('#zara_9792')?.value
		alex_7621.querySelectorAll('[data-gp-theme]').forEach(victor_2994 => {
			const maarten_9572 = thomas_4435.find(willem_5955 => willem_5955.id === victor_2994.dataset.gpTheme)
			const koen_1823 = maarten_9572 && maarten_9572.navigation === lars_1474 && maarten_9572.background === leon_9497 && maarten_9572.font === dylan_9027
			victor_2994.setAttribute('aria-pressed', String(Boolean(koen_1823)))
		})
	}
	alex_7621.querySelectorAll('[data-gp-theme]').forEach(eli_5651 => {
		eli_5651.addEventListener('click', () => {
			const eva_6192 = thomas_4435.find(lucas_2418 => lucas_2418.id === eli_5651.dataset.gpTheme)
			if (!eva_6192) return
			alex_7621.querySelector('#casper_7127').value = eva_6192.navigation
			alex_7621.querySelector('#pieter_9802').value = eva_6192.background
			alex_7621.querySelector('#zara_9792').value = eva_6192.font
			dylan_4330()
			alex_4825()
		})
	})
	;['#gp-nav-color', '#gp-page-color', '#gp-font-family'].forEach(stefan_2448 => {
		alex_7621.querySelector(stefan_2448)?.addEventListener('input', alex_4825)
	})
	alex_7621.querySelector('#zara_9792')?.addEventListener('change', alex_4825)
	alex_4825()
	sara_3601('profile-themes-get')
		.then(tim_2557 => {
			if (!Array.isArray(tim_2557)) return
			const sara_5333 = tim_2557.filter(
				willem_8690 =>
					willem_8690 &&
					typeof willem_8690.id === 'string' &&
					/^[a-z0-9-]{1,80}$/.test(willem_8690.id) &&
					typeof willem_8690.name === 'string' &&
					willem_8690.name.trim().length > 0 &&
					/^#[0-9a-f]{6}$/i.test(willem_8690.navigation) &&
					/^#[0-9a-f]{6}$/i.test(willem_8690.background) &&
					['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace'].includes(willem_8690.font)
			)
			if (!sara_5333.length) return
			thomas_4435 = sara_5333
			const rick_5852 = alex_7621.querySelector('.gp-theme-grid')
			rick_5852.replaceChildren()
			sara_5333.forEach(ruben_4893 => {
				const sofia_9636 = document.createElement('button')
				sofia_9636.className = 'gp-theme-option'
				sofia_9636.type = 'button'
				sofia_9636.dataset.gpTheme = ruben_4893.id
				sofia_9636.disabled = wout_9173()
				sofia_9636.setAttribute('aria-pressed', 'false')
				const fleur_6182 = document.createElement('span')
				fleur_6182.className = 'gp-theme-swatches'
				fleur_6182.setAttribute('aria-hidden', 'true')
				;[ruben_4893.navigation, ruben_4893.background].forEach(nina_7808 => {
					const hans_6594 = document.createElement('span')
					hans_6594.className = 'gp-theme-swatch'
					hans_6594.style.backgroundColor = nina_7808
					fleur_6182.appendChild(hans_6594)
				})
				const jelle_7231 = document.createElement('span')
				jelle_7231.textContent = ruben_4893.name
				sofia_9636.append(fleur_6182, jelle_7231)
				sofia_9636.addEventListener('click', () => {
					alex_7621.querySelector('#casper_7127').value = ruben_4893.navigation
					alex_7621.querySelector('#pieter_9802').value = ruben_4893.background
					alex_7621.querySelector('#zara_9792').value = ruben_4893.font
					dylan_4330()
					alex_4825()
				})
				rick_5852.appendChild(sofia_9636)
			})
			alex_4825()
		})
		.catch(() => {})
}
function leon_3961() {
	for (const dylan_9542 of Object.keys(wout_3037)) {
		clearInterval(wout_3037[dylan_9542])
		wout_3037[dylan_9542] = null
	}
	if (kevin_3560?.running) {
		kevin_3560.running = false
		tim_5202(false, `Gepauzeerd · ${kevin_3560.words.length} woorden in de ketting.`)
		document.getElementById('ward_8274').textContent = 'Verdergaan'
	}
	if (ruben_6715?.running) {
		ruben_6715.running = false
		document.getElementById('zara_7968').textContent = 'Verdergaan'
		fleur_5265('snake', `Gepauzeerd · Score: ${ruben_6715.score}`)
	}
	if (thomas_2515?.running) {
		thomas_2515.running = false
		document.getElementById('dylan_8395').textContent = 'Verdergaan'
		fleur_5265('tetris', `Gepauzeerd · Score: ${thomas_2515.score}`)
	}
	if (ward_9740?.running) {
		ward_9740.running = false
		document.getElementById('maarten_3282').textContent = 'Verdergaan'
		fleur_5265('flappy', `Gepauzeerd · Score: ${ward_9740.score}`)
	}
}
function ben_1104(koen_8102, stijn_6156, bram_3849, dylan_7243, tessa_4458) {
	if (!yannick_5674() || !stijn_6156.classList.contains('gp-open') || !stijn_6156.querySelector('#zoe_4792').classList.contains('gp-show')) return
	if (koen_8102.target instanceof HTMLInputElement || koen_8102.target instanceof HTMLTextAreaElement) return
	if (amber_9259 === 'snake') {
		const yannick_1494 = {
			ArrowUp: 'up',
			ArrowDown: 'down',
			ArrowLeft: 'left',
			ArrowRight: 'right'
		}
		if (yannick_1494[koen_8102.key]) {
			koen_8102.preventDefault()
			lisa_7516(yannick_1494[koen_8102.key])
		}
	} else if (amber_9259 === 'tetris') {
		if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' '].includes(koen_8102.key)) koen_8102.preventDefault()
		if (koen_8102.key === 'ArrowLeft') laura_7979(stijn_6156, dylan_7243, -1, 0)
		else if (koen_8102.key === 'ArrowRight') laura_7979(stijn_6156, dylan_7243, 1, 0)
		else if (koen_8102.key === 'ArrowDown') laura_7979(stijn_6156, dylan_7243, 0, 1)
		else if (koen_8102.key === 'ArrowUp') thomas_2859(stijn_6156, dylan_7243)
		else if (koen_8102.key === ' ') aaron_4313(stijn_6156, dylan_7243)
	} else if (amber_9259 === '2048') {
		const stijn_9610 = {
			ArrowUp: 'up',
			ArrowDown: 'down',
			ArrowLeft: 'left',
			ArrowRight: 'right'
		}
		if (stijn_9610[koen_8102.key]) {
			koen_8102.preventDefault()
			laura_8360(stijn_9610[koen_8102.key])
		}
	} else if (amber_9259 === 'flappy-bird' && ['ArrowUp', ' '].includes(koen_8102.key)) {
		koen_8102.preventDefault()
		bram_3481(stijn_6156, tessa_4458)
	}
}
function lisa_3569(jelle_8756) {
	luna_1813 = {
		board: Array(16).fill(0),
		score: 0,
		ended: false
	}
	stefan_7540()
	stefan_7540()
	eva_8550(jelle_8756)
}
function stefan_7540() {
	if (!luna_1813) return
	const pieter_9908 = luna_1813.board.map((bas_1217, ines_8154) => (bas_1217 === 0 ? ines_8154 : -1)).filter(niels_5648 => niels_5648 >= 0)
	if (!pieter_9908.length) return
	const hans_9577 = pieter_9908[Math.floor(Math.random() * pieter_9908.length)]
	luna_1813.board[hans_9577] = Math.random() < 0.9 ? 2 : 4
}
function eva_8550(dylan_4024, finn_4074 = '') {
	const xander_8101 = dylan_4024.querySelector('#bas_4839')
	if (!xander_8101 || !luna_1813) return
	rick_8059('2048', luna_1813.score)
	xander_8101.replaceChildren(
		...luna_1813.board.map(vera_5786 => {
			const amber_5471 = document.createElement('div')
			amber_5471.className = 'gp-2048-tile'
			amber_5471.dataset.value = String(vera_5786)
			amber_5471.setAttribute('role', 'gridcell')
			amber_5471.textContent = vera_5786 ? String(vera_5786) : '·'
			amber_5471.setAttribute('aria-label', vera_5786 ? String(vera_5786) : 'Leeg')
			return amber_5471
		})
	)
	const ward_9914 = dylan_4024.querySelector('#luna_2115')
	const seppe_3584 = luna_1813.board.includes(2048)
	if (ward_9914)
		ward_9914.textContent = `${finn_4074 || (luna_1813.ended ? 'Geen zetten meer' : seppe_3584 ? '2048 bereikt!' : 'Score: ' + luna_1813.score)}${finn_4074 || luna_1813.ended || seppe_3584 ? ` · Score: ${luna_1813.score}` : ''}`
}
function laura_8360(nina_4250) {
	const stijn_1358 = luna_1813
	if (!stijn_1358 || stijn_1358.ended || !maya_1253()) return
	const seppe_5651 = document.getElementById(isa_3848)
	const rick_3816 = [...stijn_1358.board]
	const quinn_5839 = []
	for (let luna_6887 = 0; luna_6887 < 4; luna_6887++) {
		const dylan_1108 = []
		for (let bram_7683 = 0; bram_7683 < 4; bram_7683++) {
			if (nina_4250 === 'left') dylan_1108.push(luna_6887 * 4 + bram_7683)
			else if (nina_4250 === 'right') dylan_1108.push(luna_6887 * 4 + (3 - bram_7683))
			else if (nina_4250 === 'up') dylan_1108.push(bram_7683 * 4 + luna_6887)
			else dylan_1108.push((3 - bram_7683) * 4 + luna_6887)
		}
		quinn_5839.push(dylan_1108)
	}
	for (const leon_3851 of quinn_5839) {
		const pieter_1748 = leon_3851.map(ruben_9011 => stijn_1358.board[ruben_9011]).filter(Boolean)
		const amber_9797 = []
		for (let mila_8283 = 0; mila_8283 < pieter_1748.length; mila_8283++) {
			if (pieter_1748[mila_8283] === pieter_1748[mila_8283 + 1]) {
				const ward_7161 = pieter_1748[mila_8283] * 2
				amber_9797.push(ward_7161)
				stijn_1358.score += ward_7161
				mila_8283++
			} else amber_9797.push(pieter_1748[mila_8283])
		}
		while (amber_9797.length < 4) amber_9797.push(0)
		leon_3851.forEach((robin_6886, milo_6524) => {
			stijn_1358.board[robin_6886] = amber_9797[milo_6524]
		})
	}
	if (stijn_1358.board.every((amber_6091, kevin_5382) => amber_6091 === rick_3816[kevin_5382])) return
	stefan_7540()
	stijn_1358.ended = !willem_6549()
	if (stijn_1358.ended) {
		rick_8059('2048', stijn_1358.score)
		max_5430('2048', stijn_1358.score)
	}
	if (seppe_5651) eva_8550(seppe_5651)
}
function willem_6549() {
	const eli_4968 = luna_1813?.board || []
	if (eli_4968.includes(0)) return true
	for (let nina_4211 = 0; nina_4211 < 4; nina_4211++)
		for (let eva_5754 = 0; eva_5754 < 4; eva_5754++) {
			const laura_2293 = nina_4211 * 4 + eva_5754
			if (eva_5754 < 3 && eli_4968[laura_2293] === eli_4968[laura_2293 + 1]) return true
			if (nina_4211 < 3 && eli_4968[laura_2293] === eli_4968[laura_2293 + 4]) return true
		}
	return false
}
const victor_3741 = ['📘', '✏️', '🎒', '📐', '🔔', '🚌', '🧮', '⭐']
function stijn_3064(seppe_2414) {
	window.clearTimeout(lotte_4884)
	const casper_4313 = [...victor_3741, ...victor_3741]
	for (let stefan_7342 = casper_4313.length - 1; stefan_7342 > 0; stefan_7342--) {
		const aaron_2961 = Math.floor(Math.random() * (stefan_7342 + 1))
		;[casper_4313[stefan_7342], casper_4313[aaron_2961]] = [casper_4313[aaron_2961], casper_4313[stefan_7342]]
	}
	lars_9304 = {
		deck: casper_4313,
		open: [],
		matched: new Set(),
		turns: 0,
		locked: false,
		done: false
	}
	bas_9066(seppe_2414)
}
function bas_9066(thomas_6695, milo_7217 = -1) {
	const victor_8779 = thomas_6695.querySelector('#jasmine_8860')
	if (!victor_8779 || !lars_9304) return
	victor_8779.replaceChildren(
		...lars_9304.deck.map((sara_9375, luna_2498) => {
			const jules_6758 = lars_9304.open.includes(luna_2498) || lars_9304.matched.has(luna_2498)
			const yvonne_1976 = document.createElement('button')
			yvonne_1976.type = 'button'
			yvonne_1976.className = `gp-memory-card${jules_6758 ? ' is-open' : ''}${lars_9304.matched.has(luna_2498) ? ' is-matched' : ''}`
			yvonne_1976.dataset.memoryIndex = String(luna_2498)
			yvonne_1976.setAttribute('role', 'gridcell')
			yvonne_1976.textContent = jules_6758 ? sara_9375 : '?'
			yvonne_1976.setAttribute('aria-label', jules_6758 ? `Kaart ${luna_2498 + 1}: ${sara_9375}` : `Kaart ${luna_2498 + 1}, verborgen`)
			yvonne_1976.disabled = lars_9304.matched.has(luna_2498) || lars_9304.locked
			return yvonne_1976
		})
	)
	const vera_7073 = thomas_6695.querySelector('#lisa_5645')
	if (lars_9304.done) {
		rick_8059('memory', lars_9304.turns)
		max_5430('memory', lars_9304.turns)
	}
	if (vera_7073)
		vera_7073.textContent = lars_9304.done
			? `Alle paren gevonden in ${lars_9304.turns} pogingen.`
			: `Pogingen: ${lars_9304.turns} · Paren: ${lars_9304.matched.size / 2}/${victor_3741.length}`
	if (milo_7217 >= 0)
		victor_8779.querySelector(`[data-memory-index="${milo_7217}"]`)?.focus({
			preventScroll: true
		})
}
function pieter_9587(sam_6485, stijn_6053) {
	if (!maya_1253(sam_6485)) return
	const sam_3072 = lars_9304
	if (!sam_3072 || sam_3072.locked || sam_3072.done || sam_3072.matched.has(stijn_6053) || sam_3072.open.includes(stijn_6053)) return
	sam_3072.open.push(stijn_6053)
	if (sam_3072.open.length === 2) {
		sam_3072.turns++
		const [fleur_8224, sam_5429] = sam_3072.open
		if (sam_3072.deck[fleur_8224] === sam_3072.deck[sam_5429]) {
			sam_3072.matched.add(fleur_8224)
			sam_3072.matched.add(sam_5429)
			sam_3072.open = []
			sam_3072.done = sam_3072.matched.size === sam_3072.deck.length
		} else {
			sam_3072.locked = true
			bas_9066(sam_6485, stijn_6053)
			lotte_4884 = window.setTimeout(() => {
				sam_3072.open = []
				sam_3072.locked = false
				bas_9066(sam_6485, fleur_8224)
			}, 700)
			return
		}
	}
	bas_9066(sam_6485, stijn_6053)
}
function katie_5759(milo_7393) {
	const roos_5129 = ruben_2593 =>
		typeof milo_7393?.[ruben_2593] === 'string' && /^#[\da-f]{6}$/i.test(milo_7393[ruben_2593]) ? milo_7393[ruben_2593].toLowerCase() : eli_3549[ruben_2593]
	const roos_5693 = Number(milo_7393?.speed)
	const koen_2057 = Number(milo_7393?.gridSize)
	return {
		snakeColor: roos_5129('snakeColor'),
		foodColor: roos_5129('foodColor'),
		boardColor: roos_5129('boardColor'),
		gridSize: Number.isInteger(koen_2057) && koen_2057 >= 10 && koen_2057 <= 30 ? koen_2057 : eli_3549.gridSize,
		speed: Number.isInteger(roos_5693) && roos_5693 >= 1 && roos_5693 <= dylan_2598.length ? roos_5693 : eli_3549.speed
	}
}
function daan_9348(kevin_2421) {
	if (!kevin_2421) return
	kevin_2421.querySelectorAll('[data-snake-setting]').forEach(koen_4974 => {
		koen_4974.value = stefan_5570[koen_4974.dataset.snakeSetting]
	})
	const jasmine_6228 = kevin_2421.querySelector('#bram_8993')
	const lotte_7478 = kevin_2421.querySelector('#stefan_6132')
	if (jasmine_6228) {
		jasmine_6228.value = ['Langzaam', 'Rustig', 'Normaal', 'Snel', 'Heel snel'][stefan_5570.speed - 1]
	}
	if (lotte_7478) lotte_7478.value = `${stefan_5570.gridSize} × ${stefan_5570.gridSize}`
}
function casper_9554(eli_2658, zara_5365) {
	const leon_2674 = stefan_5570.speed
	const kevin_5436 = stefan_5570.gridSize
	chrome.storage.local.get(
		{
			[daan_7842]: null
		},
		jules_4990 => {
			if (chrome.runtime.lastError) {
				olivia_6081('Snake-instellingen konden niet worden geladen.')
			} else {
				stefan_5570 = katie_5759(jules_4990[daan_7842])
			}
			daan_9348(eli_2658)
			const sara_8494 = eli_2658.querySelector('#sara_1558')
			if (sara_8494) sara_8494.disabled = false
			if (kevin_5436 !== stefan_5570.gridSize) {
				sam_5271(eli_2658, zara_5365)
				return
			}
			if (ruben_6715?.running && leon_2674 !== stefan_5570.speed) {
				mila_3981(zara_5365)
			}
			ben_9002(zara_5365)
		}
	)
}
function luna_9407(anouk_8234, jelle_1914) {
	const luna_6449 = stefan_5570.speed
	const nina_2191 = stefan_5570.gridSize
	stefan_5570 = katie_5759({
		snakeColor: anouk_8234.querySelector('[data-snake-setting="snakeColor"]').value,
		foodColor: anouk_8234.querySelector('[data-snake-setting="foodColor"]').value,
		boardColor: anouk_8234.querySelector('[data-snake-setting="boardColor"]').value,
		speed: Number(anouk_8234.querySelector('[data-snake-setting="speed"]').value),
		gridSize: Number(anouk_8234.querySelector('[data-snake-setting="gridSize"]').value)
	})
	daan_9348(anouk_8234)
	if (nina_2191 !== stefan_5570.gridSize) sam_5271(anouk_8234, jelle_1914)
	else ben_9002(jelle_1914)
	if (ruben_6715?.running && nina_2191 === stefan_5570.gridSize && luna_6449 !== stefan_5570.speed) {
		mila_3981(jelle_1914)
	}
	chrome.storage.local.set(
		{
			[daan_7842]: stefan_5570
		},
		() => {
			if (chrome.runtime.lastError) olivia_6081('Snake-instellingen konden niet worden opgeslagen.')
		}
	)
}
function sam_5271(roos_3257, sam_1256) {
	clearInterval(wout_3037.snake)
	wout_3037.snake = null
	const stefan_9567 = Math.floor(stefan_5570.gridSize / 2)
	ruben_6715 = {
		snake: [
			{
				x: stefan_9567,
				y: stefan_9567
			},
			{
				x: stefan_9567 - 1,
				y: stefan_9567
			},
			{
				x: stefan_9567 - 2,
				y: stefan_9567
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
	ruben_6715.food = finn_6335(ruben_6715.snake)
	document.getElementById('zara_7968').textContent = 'Start'
	fleur_5265('snake', 'Score: 0 · Druk op Start')
	ben_9002(sam_1256)
}
function ben_9002(mila_3672) {
	const sara_9842 = ruben_6715
	if (!sara_9842) return
	const luna_7067 = stefan_5570.gridSize
	const jelle_3295 = 360 / luna_7067
	mila_3672.fillStyle = stefan_5570.boardColor
	mila_3672.fillRect(0, 0, 360, 360)
	mila_3672.strokeStyle = 'rgba(80, 90, 100, 0.12)'
	mila_3672.lineWidth = 1
	for (let emma_5328 = 0; emma_5328 <= luna_7067; emma_5328++) {
		mila_3672.beginPath()
		mila_3672.moveTo(emma_5328 * jelle_3295, 0)
		mila_3672.lineTo(emma_5328 * jelle_3295, 360)
		mila_3672.stroke()
		mila_3672.beginPath()
		mila_3672.moveTo(0, emma_5328 * jelle_3295)
		mila_3672.lineTo(360, emma_5328 * jelle_3295)
		mila_3672.stroke()
	}
	if (sara_9842.food) {
		mila_3672.fillStyle = stefan_5570.foodColor
		mila_3672.beginPath()
		mila_3672.arc(
			sara_9842.food.x * jelle_3295 + jelle_3295 / 2,
			sara_9842.food.y * jelle_3295 + jelle_3295 / 2,
			Math.max(3, jelle_3295 * 0.35),
			0,
			Math.PI * 2
		)
		mila_3672.fill()
	}
	sara_9842.snake.forEach((amber_8898, yannick_5663) => {
		if (yannick_5663 === 0) {
			const leon_6826 = stefan_5570.snakeColor
				.slice(1)
				.match(/../g)
				.map(seppe_6722 => Math.min(255, parseInt(seppe_6722, 16) + 35))
			mila_3672.fillStyle = `#${leon_6826.map(emma_3717 => emma_3717.toString(16).padStart(2, '0')).join('')}`
		} else {
			mila_3672.fillStyle = stefan_5570.snakeColor
		}
		const willem_5608 = Math.min(2, jelle_3295 / 8)
		mila_3672.beginPath()
		mila_3672.roundRect(
			amber_8898.x * jelle_3295 + willem_5608,
			amber_8898.y * jelle_3295 + willem_5608,
			jelle_3295 - willem_5608 * 2,
			jelle_3295 - willem_5608 * 2,
			Math.min(5, jelle_3295 / 4)
		)
		mila_3672.fill()
	})
}
function lisa_7516(ruben_2024) {
	if (!ruben_6715 || !ruben_6715.running) return
	const niels_1931 = {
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
	}[ruben_2024]
	if (niels_1931 && niels_1931.x !== -ruben_6715.direction.x && niels_1931.y !== -ruben_6715.direction.y) {
		ruben_6715.nextDirection = niels_1931
	}
}
function maya_1371(lotte_9932, olivia_6473) {
	if (!maya_1253(lotte_9932)) return
	if (ruben_6715.ended) sam_5271(lotte_9932, olivia_6473)
	if (ruben_6715.running) return
	ruben_6715.running = true
	document.getElementById('zara_7968').textContent = 'Speelt…'
	mila_3981(olivia_6473)
}
function mila_3981(hans_2811) {
	clearInterval(wout_3037.snake)
	wout_3037.snake = setInterval(() => ines_9126(hans_2811), dylan_2598[stefan_5570.speed - 1])
}
function finn_6335(stefan_8566) {
	const tessa_6575 = []
	for (let isa_4838 = 0; isa_4838 < stefan_5570.gridSize; isa_4838++) {
		for (let niels_8089 = 0; niels_8089 < stefan_5570.gridSize; niels_8089++) {
			if (!stefan_8566.some(seppe_9841 => seppe_9841.x === niels_8089 && seppe_9841.y === isa_4838))
				tessa_6575.push({
					x: niels_8089,
					y: isa_4838
				})
		}
	}
	return tessa_6575.length ? tessa_6575[Math.floor(Math.random() * tessa_6575.length)] : null
}
function ines_9126(lucas_6772) {
	const sara_1444 = ruben_6715
	if (!sara_1444?.running) return
	sara_1444.direction = sara_1444.nextDirection
	const anouk_5905 = {
		x: sara_1444.snake[0].x + sara_1444.direction.x,
		y: sara_1444.snake[0].y + sara_1444.direction.y
	}
	const yvonne_2810 = Boolean(sara_1444.food && anouk_5905.x === sara_1444.food.x && anouk_5905.y === sara_1444.food.y)
	const leon_7935 = yvonne_2810 ? sara_1444.snake : sara_1444.snake.slice(0, -1)
	if (
		anouk_5905.x < 0 ||
		anouk_5905.x >= stefan_5570.gridSize ||
		anouk_5905.y < 0 ||
		anouk_5905.y >= stefan_5570.gridSize ||
		leon_7935.some(kevin_3922 => kevin_3922.x === anouk_5905.x && kevin_3922.y === anouk_5905.y)
	) {
		clearInterval(wout_3037.snake)
		wout_3037.snake = null
		sara_1444.running = false
		sara_1444.ended = true
		document.getElementById('zara_7968').textContent = 'Opnieuw'
		fleur_5265('snake', `Game over · Score: ${sara_1444.score}`)
		rick_8059('snake', sara_1444.score)
		max_5430('snake', sara_1444.score)
		return
	}
	sara_1444.snake.unshift(anouk_5905)
	if (yvonne_2810) {
		sara_1444.score++
		rick_8059('snake', sara_1444.score)
		sara_1444.food = finn_6335(sara_1444.snake)
		if (!sara_1444.food) {
			clearInterval(wout_3037.snake)
			wout_3037.snake = null
			sara_1444.running = false
			sara_1444.ended = true
			document.getElementById('zara_7968').textContent = 'Opnieuw'
			fleur_5265('snake', `Gewonnen · Score: ${sara_1444.score}`)
			max_5430('snake', sara_1444.score)
			ben_9002(lucas_6772)
			return
		}
	} else sara_1444.snake.pop()
	fleur_5265('snake', `Score: ${sara_1444.score}`)
	ben_9002(lucas_6772)
}
function zoe_5655(milo_5758) {
	const lucas_4362 = fleur_6124 =>
		typeof milo_5758?.[fleur_6124] === 'string' && /^#[\da-f]{6}$/i.test(milo_5758[fleur_6124]) ? milo_5758[fleur_6124].toLowerCase() : luna_7577[fleur_6124]
	const aaron_5519 = Number(milo_5758?.speed)
	return {
		birdColor: lucas_4362('birdColor'),
		pipeColor: lucas_4362('pipeColor'),
		boardColor: lucas_4362('boardColor'),
		speed: Number.isInteger(aaron_5519) && aaron_5519 >= 1 && aaron_5519 <= yannick_4428.length ? aaron_5519 : luna_7577.speed
	}
}
function zara_7747(willem_9745) {
	if (!willem_9745) return
	willem_9745.querySelectorAll('[data-flappy-setting]').forEach(eli_9590 => {
		eli_9590.value = anouk_7681[eli_9590.dataset.flappySetting]
	})
	const quinn_4244 = willem_9745.querySelector('#katie_5194')
	if (quinn_4244) {
		quinn_4244.value = ['Langzaam', 'Rustig', 'Normaal', 'Snel', 'Heel snel'][anouk_7681.speed - 1]
	}
}
function aaron_4849(noah_1993, yvonne_2638) {
	const yara_2193 = anouk_7681.speed
	chrome.storage.local.get(
		{
			[roos_1933]: null
		},
		ben_4298 => {
			if (chrome.runtime.lastError) {
				olivia_6081('Flappy Bird-instellingen konden niet worden geladen.')
			} else {
				anouk_7681 = zoe_5655(ben_4298[roos_1933])
			}
			zara_7747(noah_1993)
			const sara_9758 = noah_1993.querySelector('#amber_6393')
			if (sara_9758) sara_9758.disabled = false
			if (ward_9740?.running && yara_2193 !== anouk_7681.speed) {
				maarten_2161(noah_1993, yvonne_2638)
			}
			bram_4310(yvonne_2638)
		}
	)
}
function lucas_2185(luna_1203, alex_4727) {
	const leon_4703 = anouk_7681.speed
	anouk_7681 = zoe_5655({
		birdColor: luna_1203.querySelector('[data-flappy-setting="birdColor"]').value,
		pipeColor: luna_1203.querySelector('[data-flappy-setting="pipeColor"]').value,
		boardColor: luna_1203.querySelector('[data-flappy-setting="boardColor"]').value,
		speed: Number(luna_1203.querySelector('[data-flappy-setting="speed"]').value)
	})
	zara_7747(luna_1203)
	bram_4310(alex_4727)
	if (ward_9740?.running && leon_4703 !== anouk_7681.speed) {
		maarten_2161(luna_1203, alex_4727)
	}
	chrome.storage.local.set(
		{
			[roos_1933]: anouk_7681
		},
		() => {
			if (chrome.runtime.lastError) olivia_6081('Flappy Bird-instellingen konden niet worden opgeslagen.')
		}
	)
}
function lisa_7507(emma_9624, quinn_8562) {
	clearInterval(wout_3037.flappy)
	wout_3037.flappy = null
	ward_9740 = {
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
	emma_9624.querySelector('#maarten_3282').textContent = 'Start'
	fleur_5265('flappy', 'Score: 0 · Druk op Start')
	bram_4310(quinn_8562)
}
function bram_4310(xander_6281) {
	const olivia_8705 = ward_9740
	if (!olivia_8705) return
	xander_6281.fillStyle = anouk_7681.boardColor
	xander_6281.fillRect(0, 0, 360, 360)
	const sam_1697 = 82
	const bram_8603 = 11
	const yara_7070 = 116
	const stefan_6221 = 10
	xander_6281.fillStyle = anouk_7681.pipeColor
	olivia_8705.pipes.forEach(ward_4871 => {
		const koen_1881 = ward_4871.gapY - yara_7070 / 2
		const roos_3687 = ward_4871.gapY + yara_7070 / 2
		xander_6281.fillRect(ward_4871.x, 0, stefan_6221, koen_1881)
		xander_6281.fillRect(ward_4871.x, roos_3687, stefan_6221, 360 - roos_3687)
	})
	xander_6281.fillStyle = anouk_7681.birdColor
	xander_6281.strokeStyle = 'rgba(35,45,55,.55)'
	xander_6281.lineWidth = 2
	xander_6281.beginPath()
	xander_6281.arc(sam_1697, olivia_8705.birdY, bram_8603, 0, Math.PI * 2)
	xander_6281.fill()
	xander_6281.stroke()
	if (!olivia_8705.running) {
		xander_6281.fillStyle = 'rgba(25,35,45,.68)'
		xander_6281.font = '600 16px system-ui, sans-serif'
		xander_6281.textAlign = 'center'
		xander_6281.fillText(olivia_8705.ended ? 'Game over · speel opnieuw' : 'Druk op Start of Flap', 180, 34)
	}
}
function isa_6013(koen_1862, maarten_2900) {
	if (!maya_1253(koen_1862)) return
	if (ward_9740.ended) lisa_7507(koen_1862, maarten_2900)
	if (ward_9740.running) return
	ward_9740.running = true
	ward_9740.velocity = -5.2
	koen_1862.querySelector('#maarten_3282').textContent = 'Speelt…'
	maarten_2161(koen_1862, maarten_2900)
	bram_4310(maarten_2900)
}
function bram_3481(quinn_8472, roos_5918) {
	if (!maya_1253(quinn_8472)) return
	if (ward_9740.ended) lisa_7507(quinn_8472, roos_5918)
	if (!ward_9740.running) {
		isa_6013(quinn_8472, roos_5918)
		return
	}
	ward_9740.velocity = -5.2
}
function maarten_2161(bram_5961, bas_4850) {
	clearInterval(wout_3037.flappy)
	wout_3037.flappy = setInterval(() => sam_8677(bram_5961, bas_4850), 20)
}
function sam_8677(eli_5429, aaron_4399) {
	const willem_1615 = ward_9740
	if (!willem_1615?.running) return
	const ben_3820 = 82
	const xander_8971 = 11
	const amber_9959 = 116
	const zoe_3347 = 10
	willem_1615.velocity = Math.min(7, willem_1615.velocity + 0.38)
	willem_1615.birdY += willem_1615.velocity
	willem_1615.pipes.forEach(koen_4999 => {
		koen_4999.x -= yannick_4428[anouk_7681.speed - 1]
		if (!koen_4999.scored && koen_4999.x + zoe_3347 < ben_3820) {
			koen_4999.scored = true
			willem_1615.score++
			rick_8059('flappy-bird', willem_1615.score)
			fleur_5265('flappy', `Score: ${willem_1615.score}`)
		}
	})
	willem_1615.pipes = willem_1615.pipes.filter(seppe_6628 => seppe_6628.x + zoe_3347 > 0)
	const bram_7250 = willem_1615.pipes[willem_1615.pipes.length - 1]
	if (!bram_7250 || bram_7250.x < 185) {
		willem_1615.pipes.push({
			x: bram_7250 ? bram_7250.x + 185 : 360,
			gapY: 98 + Math.random() * 164,
			scored: false
		})
	}
	const tessa_8062 = willem_1615.pipes.some(alex_9579 => {
		const nina_6258 = alex_9579.x < ben_3820 + xander_8971 && alex_9579.x + zoe_3347 > ben_3820 - xander_8971
		const sara_4612 = alex_9579.gapY - amber_9959 / 2
		const jules_6870 = alex_9579.gapY + amber_9959 / 2
		return nina_6258 && (willem_1615.birdY - xander_8971 < sara_4612 || willem_1615.birdY + xander_8971 > jules_6870)
	})
	if (willem_1615.birdY - xander_8971 < 0 || willem_1615.birdY + xander_8971 > 360 || tessa_8062) {
		clearInterval(wout_3037.flappy)
		wout_3037.flappy = null
		willem_1615.running = false
		willem_1615.ended = true
		eli_5429.querySelector('#maarten_3282').textContent = 'Opnieuw'
		fleur_5265('flappy', `Game over · Score: ${willem_1615.score}`)
		rick_8059('flappy-bird', willem_1615.score)
		max_5430('flappy-bird', willem_1615.score)
	}
	bram_4310(aaron_4399)
}
function lars_7298() {
	const eli_2312 = document.getElementById('anouk_2957')
	if (!eli_2312 || !kevin_3560) return
	eli_2312.replaceChildren(
		...kevin_3560.words.map(tim_6497 => {
			const eli_3784 = document.createElement('span')
			eli_3784.textContent = tim_6497
			return eli_3784
		})
	)
}
function tim_5202(jules_6359, eli_5178) {
	const bram_9681 = document.getElementById('eva_5095')
	const willem_6257 = document.getElementById('vera_2506')
	if (bram_9681) bram_9681.disabled = !jules_6359
	if (willem_6257) willem_6257.disabled = !jules_6359
	fleur_5265('word-snake', eli_5178)
}
function ward_7257() {
	kevin_3560 = {
		words: [],
		used: new Set(),
		running: false
	}
	lars_7298()
	tim_5202(false, 'Druk op Start om te spelen.')
	document.getElementById('eva_5095').value = ''
	document.getElementById('ward_8274').textContent = 'Start'
}
function lucas_6789() {
	if (kevin_3560?.words.length && !kevin_3560.running && document.getElementById('ward_8274').textContent === 'Verdergaan') {
		kevin_3560.running = true
		document.getElementById('ward_8274').textContent = 'Nieuw spel'
		const victor_1464 = kevin_3560.words[kevin_3560.words.length - 1]
		tim_5202(true, `Jij bent aan zet · begin met de letter ${victor_1464[victor_1464.length - 1]}.`)
		document.getElementById('eva_5095').focus()
		return
	}
	kevin_3560 = {
		words: ['school'],
		used: new Set(['school']),
		running: true
	}
	lars_7298()
	document.getElementById('ward_8274').textContent = 'Nieuw spel'
	document.getElementById('eva_5095').value = ''
	tim_5202(true, 'Jij bent aan zet · begin met de letter l.')
	document.getElementById('eva_5095').focus()
}
function ben_8364() {
	const niels_4410 = kevin_3560
	const seppe_2082 = document.getElementById('eva_5095')
	if (!niels_4410?.running || !seppe_2082) return
	const isa_1297 = seppe_2082.value.trim().toLocaleLowerCase('nl-NL')
	const xander_6895 = niels_4410.words[niels_4410.words.length - 1]
	if (!zoe_9905.has(isa_1297)) {
		tim_5202(true, 'Dat woord staat niet in de woordenlijst. Probeer een ander woord.')
		return
	}
	if (isa_1297[0] !== xander_6895[xander_6895.length - 1]) {
		tim_5202(true, `Je woord moet met de letter ${xander_6895[xander_6895.length - 1]} beginnen.`)
		return
	}
	if (niels_4410.used.has(isa_1297)) {
		tim_5202(true, 'Dat woord is al gebruikt. Kies een ander woord.')
		return
	}
	niels_4410.words.push(isa_1297)
	niels_4410.used.add(isa_1297)
	lars_7298()
	seppe_2082.value = ''
	const seppe_4199 = Array.from(zoe_9905).filter(hans_2582 => hans_2582[0] === isa_1297[isa_1297.length - 1] && !niels_4410.used.has(hans_2582))
	if (!seppe_4199.length) {
		niels_4410.running = false
		tim_5202(false, `Gewonnen! De computer kan geen woord meer bedenken. ${niels_4410.words.length} woorden in de ketting.`)
		document.getElementById('ward_8274').textContent = 'Opnieuw spelen'
		return
	}
	const jelle_9288 = seppe_4199[Math.floor(Math.random() * seppe_4199.length)]
	niels_4410.words.push(jelle_9288)
	niels_4410.used.add(jelle_9288)
	lars_7298()
	const vera_4095 = Array.from(zoe_9905).some(luna_5748 => luna_5748[0] === jelle_9288[jelle_9288.length - 1] && !niels_4410.used.has(luna_5748))
	if (!vera_4095) {
		niels_4410.running = false
		tim_5202(false, `De computer zegt “${jelle_9288}”. Jij hebt geen woord meer. De computer wint.`)
		document.getElementById('ward_8274').textContent = 'Opnieuw spelen'
		return
	}
	tim_5202(true, `De computer zegt “${jelle_9288}”. Jij bent aan zet · begin met de letter ${jelle_9288[jelle_9288.length - 1]}.`)
}
const finn_8663 = [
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
function sam_4670(sofia_8466, max_4121) {
	clearInterval(wout_3037.tetris)
	wout_3037.tetris = null
	thomas_2515 = {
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
	document.getElementById('dylan_8395').textContent = 'Start'
	ines_7946()
	fleur_5265('tetris', 'Score: 0 · Druk op Start')
	ines_5174(max_4121)
}
function ines_7946() {
	const nina_4354 = thomas_2515
	const eli_4122 = finn_8663[Math.floor(Math.random() * finn_8663.length)]
	nina_4354.piece = {
		cells: eli_4122.cells.map(finn_1973 => [...finn_1973]),
		color: eli_4122.color,
		x: 4,
		y: 0
	}
	if (!robin_9115(nina_4354.piece, 0, 0, nina_4354.piece.cells)) {
		nina_4354.ended = true
		nina_4354.running = false
		clearInterval(wout_3037.tetris)
		wout_3037.tetris = null
		document.getElementById('dylan_8395').textContent = 'Opnieuw'
		fleur_5265('tetris', `Game over · Score: ${nina_4354.score}`)
		rick_8059('tetris', nina_4354.score)
		max_5430('tetris', nina_4354.score)
	}
}
function robin_9115(rick_6961, anouk_2049, daan_6789, pieter_7646) {
	for (let laura_7540 = 0; laura_7540 < pieter_7646.length; laura_7540++) {
		for (let mila_3180 = 0; mila_3180 < pieter_7646[laura_7540].length; mila_3180++) {
			if (!pieter_7646[laura_7540][mila_3180]) continue
			const jelle_2398 = rick_6961.x + mila_3180 + anouk_2049
			const casper_2989 = rick_6961.y + laura_7540 + daan_6789
			if (jelle_2398 < 0 || jelle_2398 >= 12 || casper_2989 >= 20 || (casper_2989 >= 0 && thomas_2515.board[casper_2989][jelle_2398])) return false
		}
	}
	return true
}
function ines_5174(sofia_3473) {
	const fleur_8092 = thomas_2515
	if (!fleur_8092) return
	const katie_6346 = 20
	sofia_3473.fillStyle = '#f4f5f7'
	sofia_3473.fillRect(0, 0, 240, 400)
	sofia_3473.strokeStyle = '#e4e6e9'
	sofia_3473.lineWidth = 1
	for (let lucas_5837 = 0; lucas_5837 <= 20; lucas_5837++) {
		sofia_3473.beginPath()
		sofia_3473.moveTo(0, lucas_5837 * katie_6346)
		sofia_3473.lineTo(240, lucas_5837 * katie_6346)
		sofia_3473.stroke()
	}
	for (let leon_8923 = 0; leon_8923 <= 12; leon_8923++) {
		sofia_3473.beginPath()
		sofia_3473.moveTo(leon_8923 * katie_6346, 0)
		sofia_3473.lineTo(leon_8923 * katie_6346, 400)
		sofia_3473.stroke()
	}
	const kevin_3998 = (jules_5656, zoe_8363, bram_3204) => {
		if (zoe_8363 < 0) return
		sofia_3473.fillStyle = bram_3204
		sofia_3473.fillRect(jules_5656 * katie_6346 + 1, zoe_8363 * katie_6346 + 1, katie_6346 - 2, katie_6346 - 2)
	}
	fleur_8092.board.forEach((isa_2557, noah_4816) =>
		isa_2557.forEach((maarten_6785, bram_2510) => {
			if (maarten_6785) kevin_3998(bram_2510, noah_4816, maarten_6785)
		})
	)
	if (fleur_8092.piece) {
		fleur_8092.piece.cells.forEach((quinn_9810, anouk_5252) =>
			quinn_9810.forEach((milo_1007, maarten_7972) => {
				if (milo_1007) kevin_3998(fleur_8092.piece.x + maarten_7972, fleur_8092.piece.y + anouk_5252, fleur_8092.piece.color)
			})
		)
	}
}
function luna_8614(hans_3777, rick_5715) {
	if (!maya_1253(hans_3777)) return
	if (thomas_2515.ended) sam_4670(hans_3777, rick_5715)
	if (thomas_2515.running) return
	thomas_2515.running = true
	document.getElementById('dylan_8395').textContent = 'Speelt…'
	wout_3037.tetris = setInterval(() => laura_7979(hans_3777, rick_5715, 0, 1), 500)
}
function laura_7979(ines_7294, daan_1987, zara_7966, emma_3004) {
	const katie_9143 = thomas_2515
	if (!katie_9143?.running || !katie_9143.piece) return
	if (robin_9115(katie_9143.piece, zara_7966, emma_3004, katie_9143.piece.cells)) {
		katie_9143.piece.x += zara_7966
		katie_9143.piece.y += emma_3004
		ines_5174(daan_1987)
		return
	}
	if (emma_3004 === 0) return
	katie_9143.piece.cells.forEach((leon_8892, eva_6016) =>
		leon_8892.forEach((vera_8879, mila_2242) => {
			if (vera_8879 && katie_9143.piece.y + eva_6016 >= 0)
				katie_9143.board[katie_9143.piece.y + eva_6016][katie_9143.piece.x + mila_2242] = katie_9143.piece.color
		})
	)
	const tessa_4062 = katie_9143.board.filter(ines_4370 => ines_4370.some(yannick_4115 => !yannick_4115))
	const seppe_3560 = 20 - tessa_4062.length
	katie_9143.board = Array.from(
		{
			length: seppe_3560
		},
		() => Array(12).fill(null)
	).concat(tessa_4062)
	katie_9143.score += [0, 100, 300, 500, 800][seppe_3560] || 0
	rick_8059('tetris', katie_9143.score)
	fleur_5265('tetris', `Score: ${katie_9143.score}`)
	ines_7946()
	ines_5174(daan_1987)
}
function thomas_2859(lucas_3440, eli_9636) {
	const tessa_2805 = thomas_2515
	if (!tessa_2805?.running || !tessa_2805.piece) return
	const robin_6599 = tessa_2805.piece.cells[0].map((yannick_2431, ruben_3802) => tessa_2805.piece.cells.map(hans_2879 => hans_2879[ruben_3802]).reverse())
	if (robin_9115(tessa_2805.piece, 0, 0, robin_6599)) {
		tessa_2805.piece.cells = robin_6599
		ines_5174(eli_9636)
	}
}
function aaron_4313(ward_9028, willem_3453) {
	const emma_4423 = thomas_2515
	if (!emma_4423?.running || !emma_4423.piece) return
	while (robin_9115(emma_4423.piece, 0, 1, emma_4423.piece.cells)) emma_4423.piece.y++
	laura_7979(ward_9028, willem_3453, 0, 1)
}
function yara_5195() {
	chrome.storage.local.get(
		{
			[stefan_4439]: true
		},
		amber_3819 => {
			xander_5084 = amber_3819[stefan_4439] !== false
			chrome.storage.onChanged.addListener((jules_2911, tim_6204) => {
				if (tim_6204 === 'local' && jules_2911[stefan_4439]) window.location.reload()
			})
			if (xander_5084) {
				mila_4320()
				return
			}
			mila_4452()
		}
	)
}
function mila_4320() {
	yara_3504()
	seppe_6592()
	yvonne_9961()
	ben_3736()
	document.getElementById('finn_1904')?.remove()
	document.addEventListener('keydown', roos_7662, true)
	document.addEventListener('click', daan_6618, true)
	document.addEventListener('click', hans_9054, true)
	document.addEventListener('click', niels_1617, true)
	document.addEventListener('keydown', dylan_4411 => {
		if (dylan_4411.key === 'Escape') {
			stefan_3776()
			noah_1157()
		}
	})
	mila_4452()
	hans_2935()
	if (!window.__yalsifyPlannerSyncTimer) {
		window.__yalsifyPlannerSyncTimer = window.setInterval(hans_2935, 30000)
	}
	chrome.storage.local.get(
		{
			[seppe_6670]: []
		},
		daan_5503 => yannick_1502(daan_5503[seppe_6670])
	)
	chrome.storage.local.get(
		{
			[sofia_1069]: null
		},
		hans_7100 => {
			if (hans_7100[sofia_1069]) bram_8949(hans_7100[sofia_1069])
		}
	)
	chrome.storage.onChanged.addListener((luna_9993, bas_4521) => {
		if (bas_4521 === 'local' && luna_9993[sofia_1069]?.newValue) bram_8949(luna_9993[sofia_1069].newValue)
		if (bas_4521 === 'local' && luna_9993[seppe_6670]) yannick_1502(luna_9993[seppe_6670].newValue)
		if (bas_4521 === 'local' && (luna_9993[yvonne_7131] || luna_9993[max_1831])) max_5054()
		if (bas_4521 === 'local' && Object.keys(luna_9993).some(dylan_2459 => dylan_2459.startsWith(`${yara_9271}:`))) max_5054()
	})
	if (window.top === window) {
		let milo_7982 = 0
		const eli_7420 = () => {
			if (nina_4902()) return
			if (!lotte_3708()) {
				if (++milo_7982 < 20) setTimeout(eli_7420, 500)
				return
			}
			chrome.runtime.sendMessage(
				{
					type: 'yalsify-open-whats-new-if-pending'
				},
				noah_9075 => {
					if (chrome.runtime.lastError || !noah_9075?.update) return
					stijn_2091(noah_9075.update)
				}
			)
		}
		eli_7420()
		alex_8003()
		chrome.runtime.onMessage.addListener((ines_3348, rick_2911, sam_5420) => {
			if (ines_3348?.type !== 'yalsify-show-whats-new') return false
			if (nina_4902() || xander_5084 !== true) {
				sam_5420({
					shown: false
				})
				return false
			}
			stijn_2091({
				version: ines_3348.version
			})
			sam_5420({
				shown: true
			})
			return false
		})
	}
}
const milo_6242 = 'yalsify_helper_enabled'
const stijn_5359 = 'gg-yalsify-helper'
let kevin_7542 = true
const milo_4335 = [
	'Vink elke dag je streak af op de startpagina. Zo bouw je een reeks op.',
	'Met de timer kun je in blokken leren: 25 minuten werken, 5 minuten pauze.',
	'In Aanpassen kun je de kleur en het lettertype van Smartschool veranderen.',
	'Maak flashcards van lastige woorden en oefen ze vlak voor een toets.',
	'Het puntenoverzicht toont per vak hoe je ervoor staat. Stel je grenzen in bij de instellingen.',
	'Je kunt het Yalsify-menu zelf sorteren. Sleep de rijen in Aanpassen.',
	'Schrijf losse gedachten in het notitieblok, dan raak je ze niet kwijt.',
	'Een streak van 3, 7 en 30 dagen geeft me nieuwe looks. Kijk in Aanpassen.'
]
const rick_3214 = [
	['timer', 'Timer'],
	['flashcards', 'Flashcards'],
	['note', 'Notitieblok'],
	['calc', 'Rekenmachine'],
	['assistant', 'AI-chat']
]
const alex_1417 = [
	'Elke dag een beetje leren is meer waard dan één nacht blokken.',
	'Fouten maken hoort erbij. Zo leer je wat je nog niet weet.',
	'Begin gewoon. Het eerste kwartier is altijd het moeilijkst.',
	'Kleine stappen brengen je ook ver.',
	'Je hoeft niet perfect te zijn, alleen vandaag een stukje verder dan gisteren.',
	'Een slecht punt zegt iets over een toets, niet over wie jij bent.',
	'Pauze nemen is ook werken. Je hoofd moet even bijtanken.',
	'Wat je nu oefent, hoef je straks niet te vrezen.',
	'Vraag het als je het niet snapt. Dat doet iedereen.',
	'Rust goed uit, dan werkt je geheugen voor je.',
	'Een streak begint met één dag.',
	'Je kunt meer dan je denkt.'
]
let jules_3479 = Math.floor(Date.now() / 86400000) % alex_1417.length
let hans_8426 = Math.floor(Date.now() / 60000) % milo_4335.length
function leon_3001() {
	document.getElementById(stijn_5359)?.remove()
}
function noah_1070() {
	if (window.top !== window || xander_5084 !== true || !kevin_7542) {
		leon_3001()
		return
	}
	if (document.getElementById(stijn_5359) || nina_4902() || !lotte_3708() || !document.body) return
	const wout_2112 = document.createElement('div')
	wout_2112.id = stijn_5359
	const yannick_9934 = wout_2112.attachShadow({
		mode: 'open'
	})
	yannick_9934.innerHTML = `
    <style>
      :host { all:initial; }
      * { box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
      .wrap { position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;flex-direction:column;align-items:flex-start;gap:10px; }
      .bubble { position:relative;width:56px;height:56px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 3px 5px rgba(20,30,50,.25)); }
      .bubble:focus-visible { outline:2px solid #eva_7652;outline-offset:2px;border-radius:12px; }
      .fox { display:block;width:56px;height:56px; }
      .fox svg { display:block;width:100%;height:100%; }
      .panel { position:relative; }
      .panel::after { content:"";position:absolute;left:22px;bottom:-8px;width:14px;height:14px;background:inherit;border-right:1px solid #robin_6073;border-bottom:1px solid #robin_6073;transform:rotate(45deg); }
      .quote { margin:0 0 10px;padding:6px 0 6px 10px;border-left:3px solid #eva_7652;color:#526174;font-style:italic; }
      .quote .qn { display:block;margin-top:4px;padding:0;border:0;background:transparent;color:#8a94a1;font-size:11px;font-style:normal;font-weight:600;cursor:pointer; }
      .quote .qn:hover { color:#315fbd; }
      .label { display:block;margin:0 0 4px;color:#8a94a1;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em; }
      .panel { width:270px;padding:12px 14px 12px;border:1px solid #robin_6073;border-radius:10px;background:#yara_5242;color:#2b2f36;box-shadow:0 8px 24px rgba(20,30,50,.2);font-size:13px;line-height:1.45; }
      .panel[hidden] { display:none; }
      .top { display:flex;align-items:center;justify-content:space-between;margin-bottom:6px; }
      .name { font-weight:700;font-size:13px; }
      .x { width:22px;height:22px;border:0;border-radius:5px;background:transparent;color:#6b7684;font-size:16px;line-height:1;cursor:pointer; }
      .x:hover { background:#thomas_1068; }
      .msg { margin:0 0 10px; }
      .chips { display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px; }
      .chips button,.foot button { height:26px;padding:0 9px;border:1px solid #ines_9520;border-radius:5px;background:#yara_5242;color:#526174;font-size:12px;font-weight:600;cursor:pointer; }
      .chips button:hover,.foot button:hover { border-color:#315fbd;background:#jasmine_5715;color:#315fbd; }
      .foot { display:flex;justify-content:space-between;gap:6px; }
      .foot .off { border-color:transparent;background:transparent;color:#8a94a1;font-weight:500; }
      :host([data-smpp-theme="true"]) .bubble,:host([data-smpp-theme="true"]) .panel { background:var(--color-base01,#1c1c1c);border-color:var(--color-base02,#2c2c2c);color:var(--color-text,#kevin_7849); }
      :host([data-smpp-theme="true"]) .chips button,:host([data-smpp-theme="true"]) .foot button { background:transparent;border-color:var(--color-base02,#2c2c2c);color:var(--color-text,#kevin_7849); }
    </style>
    <div class="wrap">
      <div class="panel" hidden role="dialog" aria-label="Rossi">
        <div class="top"><span class="name">Rossi</span><button class="x" type="button" aria-label="Verbergen op deze pagina" title="Verbergen op deze pagina">×</button></div>
        <span class="label">Tip</span>
        <p class="msg"></p>
        <span class="label">Quote</span>
        <div class="quote"><span class="qt"></span><button class="qn" type="button">Nieuwe quote</button></div>
        <span class="label">Snel openen</span>
        <div class="chips">${rick_3214.map(([zara_5476, lotte_1636]) => `<button type="button" data-tab="${zara_5476}">${lotte_1636}</button>`).join('')}</div>
        <div class="foot"><button class="next" type="button">Nieuwe tip</button><button class="off" type="button">Niet meer tonen</button></div>
      </div>
      <button class="bubble" type="button" aria-label="Rossi, vertelt over deze pagina" title="Rossi vertelt over deze pagina"><span class="fox">${max_4664()}</span></button>
    </div>`
	const sara_9195 = yannick_9934.querySelector('.panel')
	const maya_8486 = yannick_9934.querySelector('.msg')
	const rick_6301 = yannick_9934.querySelector('.qt')
	const eli_1826 = bas_7936 => {
		if (bas_7936) jules_3479 = (jules_3479 + 1) % alex_1417.length
		rick_6301.textContent = `\u201c${alex_1417[jules_3479]}\u201d`
	}
	eli_1826(false)
	yannick_9934.querySelector('.qn').addEventListener('click', () => eli_1826(true))
	const jules_7271 = jules_5192 => {
		if (jules_5192) hans_8426 = (hans_8426 + 1) % milo_4335.length
		maya_8486.textContent = milo_4335[hans_8426]
	}
	const alex_5447 = () => {
		maya_8486.textContent = 'Gelukkige verjaardag! 🎉 Ik heb een feesthoedje opgezet voor jou.'
	}
	jules_7271(false)
	const tessa_6920 = xander_6579 => {
		sara_9195.hidden = !xander_6579
	}
	yannick_9934.querySelector('.bubble').addEventListener('click', () => {
		if (sara_9195.hidden) {
			if (roos_4675()) alex_5447()
			else jules_7271(false)
		}
		tessa_6920(sara_9195.hidden)
	})
	yannick_9934.querySelector('.x').addEventListener('click', () => leon_3001())
	yannick_9934.querySelector('.next').addEventListener('click', () => jules_7271(true))
	yannick_9934.querySelector('.off').addEventListener('click', () => {
		chrome.storage.local.set({
			[milo_6242]: false
		})
		leon_3001()
	})
	yannick_9934.querySelectorAll('.chips button').forEach(stijn_8179 => {
		stijn_8179.addEventListener('click', () => {
			tessa_6920(false)
			alex_3700(stijn_8179.dataset.tab)
		})
	})
	document.addEventListener('click', olivia_6112 => {
		if (!wout_2112.isConnected || sara_9195.hidden) return
		if (!olivia_6112.composedPath().includes(wout_2112)) tessa_6920(false)
	})
	if (wout_9173()) wout_2112.dataset.smppTheme = 'true'
	document.body.appendChild(wout_2112)
	if (roos_4675()) {
		const bas_3137 = new Date().toISOString().slice(0, 10)
		chrome.storage.local.get(
			{
				yalsifyBirthdayShown: ''
			},
			olivia_1243 => {
				void chrome.runtime.lastError
				if (olivia_1243.yalsifyBirthdayShown === bas_3137) return
				chrome.storage.local.set({
					yalsifyBirthdayShown: bas_3137
				})
				alex_5447()
				tessa_6920(true)
			}
		)
	}
}
function alex_8003() {
	let katie_6505 = 0
	const sam_3346 = () => {
		if (xander_5084 === null || !lotte_3708()) {
			if (++katie_6505 < 30) setTimeout(sam_3346, 500)
			return
		}
		noah_1070()
	}
	chrome.storage.local.get(
		{
			[milo_6242]: true
		},
		finn_7187 => {
			void chrome.runtime.lastError
			kevin_7542 = finn_7187[milo_6242] !== false
			sam_3346()
		}
	)
	chrome.storage.onChanged.addListener((wout_3640, zoe_7912) => {
		if (zoe_7912 !== 'local' || !wout_3640[milo_6242]) return
		kevin_7542 = wout_3640[milo_6242].newValue !== false
		if (kevin_7542) noah_1070()
		else leon_3001()
		olivia_4443(document)
	})
}
function stijn_2091(ines_6149) {
	if (nina_4902() || document.getElementById('jasmine_3607')) return
	const jules_7747 = document.createElement('div')
	jules_7747.id = 'jasmine_3607'
	const wout_1444 = jules_7747.attachShadow({
		mode: 'open'
	})
	wout_1444.innerHTML = `
    <style>
      :host { all:initial; position:fixed; inset:0; z-index:2147483647; display:block; }
      .backdrop { position:absolute; inset:0; display:grid; place-items:center; padding:16px; background:rgba(0,0,0,.38); font-family:Arial,Helvetica,sans-serif; }
      .dialog { width:min(100%,560px); max-height:min(86vh,680px); display:flex; flex-direction:column; overflow:hidden; color:var(--color-text,#333); background:var(--color-base01,#yara_5242); border:1px solid var(--color-base02,#aaron_8101); border-radius:2px; box-shadow:0 6px 20px rgba(28,39,54,.25); }
      .header { min-height:48px; display:flex; align-items:center; gap:12px; padding:0 12px 0 16px; color:#yara_5242; background:var(--color-accent,#eva_7652); }
      .brand { min-width:0; display:flex; align-items:center; gap:9px; flex:1; font-size:16px; font-weight:600; }
      .brand img { width:25px; height:25px; display:block; }
      .version { flex-shrink:0; color:#yara_5242; font-size:12px; }
      .close { width:32px; height:32px; display:grid; place-items:center; flex-shrink:0; border:1px solid rgba(255,255,255,.65); border-radius:2px; color:#yara_5242; background:transparent; font:22px/1 Arial,sans-serif; cursor:pointer; }
      .close:hover { background:rgba(255,255,255,.15); }
      .body { overflow:auto; padding:20px 24px; }
      .rossi-intro { display:flex; align-items:center; gap:14px; margin:0 0 16px; padding:12px 14px; border:1px solid var(--color-base02,#bas_1359); border-radius:8px; background:var(--color-base00,#katie_7097); }
      .rossi-fox { flex:none; width:64px; height:64px; }
      .rossi-fox svg { display:block; width:100%; height:100%; }
      .rossi-say h1 { margin:0 0 4px; }
      .rossi-say .intro { margin:0; }
      h1 { margin:0 0 7px; font-size:21px; line-height:1.3; font-weight:600; }
      .intro { margin:0 0 15px; color:var(--color-text,#666); opacity:.8; font-size:13px; line-height:1.5; }
      .updates { margin:0; padding:0; list-style:none; }
      .updates li { padding:9px 2px; border-bottom:1px solid var(--color-base02,#bas_1359); }
      h2 { margin:18px 0 6px; padding-bottom:5px; border-bottom:2px solid var(--color-accent,#eva_7652); color:var(--color-text,#333); font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; }
      .updates strong { display:block; margin:0 0 3px; font-size:14px; font-weight:600; }
      .updates .description { display:block; color:var(--color-text,#666); opacity:.8; font-size:13px; line-height:1.45; }
      .footer { display:flex; justify-content:flex-end; padding:12px 16px; background:var(--color-base00,#katie_7097); border-top:1px solid var(--color-base02,#mila_2597); }
      .done { min-height:36px; padding:0 16px; border:1px solid var(--color-base02,#aaron_3312); border-radius:2px; color:var(--color-text,#333); background:var(--color-base01,#yara_5242); font:13px Arial,Helvetica,sans-serif; cursor:pointer; }
      .done:hover { background:#rick_7826; border-color:#maya_4073; }
      .close:focus-visible,.done:focus-visible { outline:2px solid #174ea6; outline-offset:2px; }
      @media (max-width:520px) { .body { padding:17px; } .header { padding-left:12px; } .version { display:none; } }
    </style>
    <div class="backdrop">
      <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="maya_2423" tabindex="-1">
        <header class="header">
          <div class="brand"><img src="${chrome.runtime.getURL('images/icon_48.png')}" alt=""><span>Wat is er nieuw in Yalsify?</span></div>
          <span class="version"></span>
          <button class="close" type="button" aria-label="Sluiten">×</button>
        </header>
        <div class="body">
        <div class="rossi-intro">
          <div class="rossi-fox" aria-hidden="true">${max_4664()}</div>
          <div class="rossi-say">
            <h1 id="maya_2423">Hoi, ik ben Rossi</h1>
            <p class="intro">Dit is er recent bij gekomen, per onderdeel.</p>
          </div>
        </div>
        <h2>Rossi</h2>
        <ul class="updates">
          <li><strong>Feestelijke Rossi</strong><span class="description">Van 4 tot 26 december draagt Rossi een kerstmuts, rond Pasen heeft hij een mandje met eitjes. Verder krijgt hij een pompoenhoed bij Halloween, een hartje bij Valentijn, een mijter voor Sinterklaas en een feesthoedje op je verjaardag. Vul die in bij Aanpassen.</span></li>
          <li><strong>Eigen look en skins</strong><span class="description">In Aanpassen kies je hoe Rossi eruitziet, of zet je hem op Geen. Een zonnebril, studentenpet en kroon speel je vrij met een streak van 3, 7 en 30 dagen.</span></li>
          <li><strong>Rossi als hulpje</strong><span class="description">Linksonder op Smartschool staat Rossi met een tip, een quote en snelle knoppen naar de timer, flashcards, het notitieblok, de rekenmachine en de AI-chat. Verbergen kan met het kruisje, helemaal uitzetten met Niet meer tonen of in Aanpassen.</span></li>
          <li><strong>Rondleiding in Aanpassen</strong><span class="description">Rossi legt ook Aanpassen uit. Dat start de eerste keer vanzelf, daarna met de knop Rondleiding op dat tabblad.</span></li>
          <li><strong>Rossi in je tools</strong><span class="description">In de timer, flashcards, het notitieblok en het inlogvenster van de games heeft Rossi een kort berichtje. In de samenvatting van het puntenoverzicht reageert hij op je gemiddelde.</span></li>
          <li><strong>Rondleiding met Rossi</strong><span class="description">De eerste keer dat je het puntenoverzicht opent, wijst Rossi je de onderdelen aan. Opnieuw bekijken kan met de knop Rondleiding naast Extensies van dezelfde maker.</span></li>
        </ul>
        <h2>Puntenoverzicht</h2>
        <ul class="updates">
          <li><strong>Rapport</strong><span class="description">Nieuw tabblad met een net rapport van je punten: per vak met totaal en percentage, per periode, en een overzicht van alle toetsen. Je kiest de periode en vult je naam in. Download het als pdf, deel het met een app naar keuze of print het. Op elke pagina staat het Yalsify-watermerk en een melding dat het geen officieel schoolrapport is.</span></li>
          <li><strong>Kalender</strong><span class="description">Nieuw tabblad met een maandkalender. Dagen met toetsen kleuren van licht naar donker, klik op een dag voor de toetsen en punten. Eronder zie je de drukke weken (3 of meer toetsen in 7 dagen) en de vakken met veel toetsen kort na elkaar. Alleen toetsen die al een punt hebben staan erin.</span></li>
          <li><strong>Iconen bij de tabbladen</strong><span class="description">Overzicht, Trends, Periodes, Weken, Kalender, Wat als, Vergelijken en Rapport hebben elk een eigen icoon, zodat je ze sneller vindt.</span></li>
          <li><strong>Klasgemiddelde per vak</strong><span class="description">Bij elk vak zie je of je boven of onder het klasgemiddelde zit. Yalsify gebruikt het gemiddelde dat Smartschool zelf geeft, en anders het gemiddelde van je klasgroep (daarvoor zijn minstens twee leden met dat vak nodig).</span></li>
          <li><strong>Hulp in het resultatenvenster</strong><span class="description">De helppagina in het resultatenvenster is herschreven: alle tabbladen, klasgroepen, het rapport, minigames, studiehulp, Smartschool++ en het oplossen van problemen worden uitgelegd.</span></li>
        </ul>
        <h2>Streak</h2>
        <ul class="updates">
          <li><strong>Yalsify-streak</strong><span class="description">Op de startpagina staat een eigen streak-kaart met een knop. Vink elke dag één keer af om je streak te laten groeien. Mis je een dag, dan begin je opnieuw; je beste streak blijft bewaard.</span></li>
        </ul>
        <h2>Menu</h2>
        <ul class="updates">
          <li><strong>Yalsify in het gebruikersmenu</strong><span class="description">In het menu bij je profielfoto (Profiel, Instellingen berichtgeving, Privacy) staat nu ook Yalsify. Die opent de Yalsify-website in een venster.</span></li>
        </ul>
        <h2>Extensies van dezelfde maker</h2>
        <ul class="updates">
          <li><strong>Nieuwe knop Extensies van dezelfde maker</strong><span class="description">Bovenaan in het resultatenvenster. Daar vind je andere extensies van dezelfde maker: een groot uitgelicht vak voor Samurai Ad Blocker en daaronder Smartschool Mod en Smartschool PuntKlik, met logo, functies en een knop naar de Chrome Web Store.</span></li>
        </ul>
        <h2>Inloggen en fouten</h2>
        <ul class="updates">
          <li><strong>Geen codescherm meer na in- of uitloggen</strong><span class="description">Yalsify vroeg ook op de loginpagina je punten op. Daardoor kon je daarna op een scherm met ruwe code (JSON) belanden. Op de loginpagina wordt nu niets meer opgevraagd, en dat scherm komt niet meer terug.</span></li>
          <li><strong>Profiel opslaan in de chat</strong><span class="description">Het opslaan van je chatprofiel is hersteld, zodat je naam en foto blijven staan.</span></li>
        </ul>
        <h2>Chat</h2>
        <ul class="updates">
          <li><strong>Rustigere indeling</strong><span class="description">Berichten staan in een vlakke lijst, zonder bubbels, en je ziet wanneer iemand aan het typen is.</span></li>
          <li><strong>Geblokkeerde berichten voor mods</strong><span class="description">Een bericht met een geblokkeerd woord komt niet in de chat, maar wordt alleen aan moderators getoond met [allow message]. Een mod kan het met één klik toch plaatsen.</span></li>
          <li><strong>Verhulde woorden geblokkeerd</strong><span class="description">Het woordenfilter herkent nu ook k4nk3r, k.a.n.k.e.r, letters met accenten of look-alikes en woorden binnen een langer woord.</span></li>
          <li><strong>Eigenaar en moderator</strong><span class="description">De sessie van eigenaars en moderatoren blijft gesynchroniseerd, ook na het opnieuw laden van de pagina.</span></li>
          <li><strong>Minder logs</strong><span class="description">Berichten in de globale chat worden niet meer per bericht naar Discord gelogd.</span></li>
        </ul>
        <h2>Minigames</h2>
        <ul class="updates">
          <li><strong>Inloggen met Google</strong><span class="description">Je moet inloggen met Google om je score op te slaan, of je speelt offline zonder scorebord.</span></li>
          <li><strong>Scorebord met avatars</strong><span class="description">Het scorebord toont de avatars van spelers, en met een klik zie je hun profielkaartje.</span></li>
        </ul>
        <h2>Thema en Smartschool++</h2>
        <ul class="updates">
          <li><strong>Smartschool++ herkend</strong><span class="description">Yalsify merkt wanneer Smartschool++ aanstaat en past de kleuren van de chat en het What's-new-venster daarop aan.</span></li>
          <li><strong>Opmaakfouten opgelost</strong><span class="description">Verschillende kleine problemen met kleuren en uitlijning in combinatie met Smartschool++ zijn verholpen.</span></li>
        </ul>
        <h2>Website</h2>
        <ul class="updates">
          <li><strong>Nieuwe helppagina</strong><span class="description">Alle uitleg op één plek, met inhoudsopgave, zoekfunctie en een link in het menu van de website. De website haalt je punten rechtstreeks uit de extensie.</span></li>
        </ul>
        </div>
        <footer class="footer"><button class="done" type="button">Sluiten</button></footer>
      </section>
    </div>`
	const dylan_5653 = wout_1444.querySelector('.version')
	dylan_5653.textContent = ines_6149?.version
		? `Versie ${ines_6149.version}${ines_6149.previousVersion ? ` · bijgewerkt vanaf ${ines_6149.previousVersion}` : ''}`
		: 'Yalsify is bijgewerkt.'
	let xander_7917
	const tim_5031 = () => {
		jules_7747.remove()
		document.removeEventListener('keydown', xander_7917, true)
	}
	wout_1444.querySelector('.close').addEventListener('click', tim_5031)
	wout_1444.querySelector('.done').addEventListener('click', tim_5031)
	wout_1444.querySelector('.backdrop').addEventListener('click', pieter_2852 => {
		if (pieter_2852.target === wout_1444.querySelector('.backdrop')) tim_5031()
	})
	xander_7917 = seppe_4631 => {
		if (seppe_4631.key === 'Escape') {
			tim_5031()
			document.removeEventListener('keydown', xander_7917, true)
		}
	}
	document.addEventListener('keydown', xander_7917, true)
	document.body.appendChild(jules_7747)
	wout_1444.querySelector('.dialog').focus()
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', yara_5195)
else yara_5195()
new MutationObserver(() => {
	if (xander_5084 === null) return
	if (!xander_5084) {
		mila_4452()
		return
	}
	mila_4452()
	sofia_9523()
	bas_4207()
	noah_7369()
	daan_7323()
	if (katie_2827) noah_6551(katie_2827)
	milo_5023()
	nina_9259()
}).observe(document.body, {
	childList: true,
	subtree: true
})
document.addEventListener(
	'click',
	() =>
		requestAnimationFrame(() => {
			if (!xander_5084) return
			noah_7369()
			daan_7323()
			if (katie_2827) noah_6551(katie_2827)
		}),
	true
)
