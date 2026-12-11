'use strict'

let jasmine_4542 = ''
window.addEventListener(
	'error',
	katie_7797 => {
		if (String(katie_7797.filename || '').includes('chat.js')) {
			jasmine_4542 = katie_7797.message || 'Onbekende JavaScript-fout in chat.js.'
		}
	},
	true
)
const maya_4919 = 'gg_profile'
const thomas_3724 = 'gg_toolbar_pinned_tools'
const zara_8002 = 'yalsify_extension_enabled'
let emma_4218 = null
let quinn_3362 = null
const stijn_4232 = new WeakMap()
let tessa_9270 = null
let victor_6526 = null
let robin_5727 = ''
const leon_9135 = '#FF520E'
const bram_6061 = {
	arial: 'Arial, Helvetica, sans-serif',
	georgia: 'Georgia, "Times New Roman", serif',
	verdana: 'Verdana, Geneva, sans-serif',
	trebuchet: '"Trebuchet MS", sans-serif',
	times: '"Times New Roman", Times, serif',
	monospace: '"Courier New", monospace'
}
const lars_7500 = [
	{
		id: 'ruben_4493',
		label: 'Vakken',
		match: ['vakken', 'mijn vakken']
	},
	{
		id: 'laura_4981',
		label: 'Links',
		match: ['links', 'externe links']
	},
	{
		id: 'katie_6036',
		label: 'Ga naar',
		match: ['ga naar']
	},
	{
		id: 'yannick_5068',
		label: 'Berichten',
		match: ['berichten', 'messages', 'mail', 'e-mail', 'inbox']
	}
]
const mila_3102 = ['start', ...lars_7500.map(emma_4122 => emma_4122.id), 'end']
const lars_5178 = {
	berichten:
		'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
	start: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
const stijn_2768 = [
	{
		id: 'sofia_5601',
		label: 'Start',
		svg: lars_5178.start
	},
	{
		id: 'yannick_5068',
		label: 'Berichten',
		svg: lars_5178.berichten
	},
	{
		id: 'maya_7992',
		label: 'Kalender',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m-3 3h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'lisa_1851',
		label: 'Boek',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22zM4 4.5v15A2.5 2.5 0 0 1 6.5 17H20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 6h8m-8 4h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'ruben_3335',
		label: 'Zoeken',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
	},
	{
		id: 'ruben_5378',
		label: 'Meldingen',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'tessa_1733',
		label: 'Profiel',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'lucas_6486',
		label: 'Ster',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'milo_5974',
		label: 'Hart',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 4.7-8.8 11-8.8 11s-8.8-6.3-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'hans_7682',
		label: 'Wereld',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
	},
	{
		id: 'yara_6172',
		label: 'Overzicht',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="3" width="8" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="10" width="8" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'koen_3732',
		label: 'Map',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 9h18" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'koen_1972',
		label: 'Notitie',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4zM14.8 5.7l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'hans_2947',
		label: 'Tijd',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'mila_1721',
		label: 'Groep',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 20v-1.2A4.8 4.8 0 0 1 7.8 14h2.4a4.8 4.8 0 0 1 4.8 4.8V20M16 5.2a3.2 3.2 0 0 1 0 6.2m2 3a4.6 4.6 0 0 1 3 4.4V20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'quinn_6731',
		label: 'Rekenen',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 6h8v3H8zm1 7h.1m3-.1h.1m3 0h.1M9 16h.1m3-.1h.1m3 0h.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'tessa_8049',
		label: 'Chat',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5h16v12H9l-5 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 9h8m-8 3.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'fleur_6574',
		label: 'Takenlijst',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 4V2.5h6V4m-7 6 1.5 1.5L12 9m2 2h2m-8 5 1.5 1.5L12 14m2 2h2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'sara_9307',
		label: 'Document',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l5 5V21H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 2.5V8h5M9 12h6m-6 3.5h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
	},
	{
		id: 'tessa_4746',
		label: 'Bewaren',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12V21l-6-4-6 4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'sam_1333',
		label: 'Locatie',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'
	},
	{
		id: 'thomas_5509',
		label: 'Resultaten',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V4m0 16h17M8 16v-4m5 4V7m5 9v-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'tessa_5809',
		label: 'School',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2.5 9 9.5-5 9.5 5-9.5 5zM6 11v5.5c3.5 3 8.5 3 12 0V11m3-2v7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'nina_5273',
		label: 'Idee',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6m-5 3h4m-2-19a7 7 0 0 0-4 12.7c.8.6 1 1.2 1 2.3h6c0-1.1.2-1.7 1-2.3A7 7 0 0 0 12 2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	},
	{
		id: 'leon_8449',
		label: 'Link',
		svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 13.5 4-4m-6.5 7H6a4 4 0 0 1 0-8h4m4-1h4a4 4 0 0 1 0 8h-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	}
]
const roos_6423 = [
	{
		id: 'sofia_5601',
		label: 'Start'
	},
	{
		id: 'yannick_5068',
		label: 'Berichten'
	}
]
const ward_8563 = 'gg_tools_note'
const lars_4277 = 'gg_flashcards'
const tim_9750 = 'gg_smartschool_favorites'
const nina_5687 = 'gg_smartschool_homework'
const olivia_6950 = 'yalsifyPlanner'
const quinn_9471 = 'yalsify_minigame_records'
const koen_6303 = 'yalsify_minigame_player'
const fleur_2790 = 'yalsify_minigame_leaderboards'
const lucas_4238 = 'yalsify_snake_settings'
const thomas_8877 = Object.freeze({
	snakeColor: '#62bd7d',
	foodColor: '#ef6a35',
	boardColor: '#f5f7f8',
	speed: 3,
	gridSize: 18
})
const eva_4780 = [200, 160, 115, 90, 65]
const niels_1116 = 'yalsify_flappy_settings'
const aaron_1873 = Object.freeze({
	birdColor: '#ffcc33',
	pipeColor: '#62bd7d',
	boardColor: '#b9e8f5',
	speed: 3
})
const max_5293 = [1.7, 2.1, 2.5, 2.9, 3.3]
const stefan_6245 = 'gg_yalsify_grade_summary'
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
let sam_2449 = [
	{
		id: 'tessa_6685',
		name: 'Smartschool',
		navigation: '#ff520e',
		background: '#f6f7f8',
		font: 'system'
	},
	{
		id: 'stijn_8889',
		name: 'Oceaan',
		navigation: '#1677a8',
		background: '#eef6f9',
		font: 'system'
	},
	{
		id: 'alex_1236',
		name: 'Bos',
		navigation: '#39724b',
		background: '#f0f5f0',
		font: 'verdana'
	},
	{
		id: 'bas_3292',
		name: 'Lavendel',
		navigation: '#7562a8',
		background: '#f5f2fa',
		font: 'arial'
	},
	{
		id: 'max_9801',
		name: 'Roos',
		navigation: '#b9516b',
		background: '#fbf1f3',
		font: 'georgia'
	},
	{
		id: 'jasmine_4721',
		name: 'Leisteen',
		navigation: '#465466',
		background: '#f1f3f5',
		font: 'system'
	},
	{
		id: 'zoe_2118',
		name: 'Mint',
		navigation: '#267768',
		background: '#edf8f4',
		font: 'system'
	},
	{
		id: 'roos_1178',
		name: 'Hemelsblauw',
		navigation: '#37689a',
		background: '#eef5fc',
		font: 'arial'
	},
	{
		id: 'mila_8105',
		name: 'Zonsondergang',
		navigation: '#a94b36',
		background: '#fff2eb',
		font: 'georgia'
	},
	{
		id: 'lotte_9004',
		name: 'Vanille',
		navigation: '#80651a',
		background: '#fff9e7',
		font: 'system'
	},
	{
		id: 'jules_5486',
		name: 'Pruim',
		navigation: '#704d70',
		background: '#f7f0f7',
		font: 'georgia'
	},
	{
		id: 'alex_7252',
		name: 'Koraal',
		navigation: '#b94c58',
		background: '#fff0f1',
		font: 'arial'
	},
	{
		id: 'ines_9933',
		name: 'Grafiet',
		navigation: '#3f4b57',
		background: '#f0f2f4',
		font: 'system'
	},
	{
		id: 'anouk_1773',
		name: 'Lagune',
		navigation: '#176d78',
		background: '#edf7f8',
		font: 'verdana'
	},
	{
		id: 'lucas_2139',
		name: 'Perzik',
		navigation: '#ad6335',
		background: '#fff4ea',
		font: 'trebuchet'
	}
]
const alex_6761 = 'gg-quick-btn'
const eli_5157 = 'gg-quick-menu'
const wout_2826 = 'gg-quick-menu-style'
const rick_8347 = 'gg-yalsify-open'
const pieter_5520 = 'gg-yalsify-modal'
const wout_9221 = 'gg-yalsify-style'
const max_5611 = 'gg-yalsify-btn'
const lars_1040 = 'gg-yalsify-menu'
const stijn_5088 = 'gg-yalsify-menu-style'
const robin_9269 = 'gg-yalsify-home-summary'
const sofia_9018 = 'gg_yalsify_home_summary_position'
const nina_6999 = [
	{
		id: 'hans_3064',
		label: 'Dagoverzicht'
	},
	{
		id: 'finn_2617',
		label: 'Puntenoverzicht'
	},
	{
		id: 'ruben_2217',
		label: 'Pomodoro'
	},
	{
		id: 'laura_8323',
		label: 'Huiswerk'
	},
	{
		id: 'casper_3663',
		label: 'Favorieten'
	},
	{
		id: 'yara_8689',
		label: 'Vermeldingen'
	}
]
let tim_8021 = {
	hidden: [],
	order: nina_6999.map(ruben_4352 => ruben_4352.id)
}
let willem_2225 = null
let nina_3057 = null
let bas_8799 = {
	time: '25:00',
	phase: 'Focusblok · 1/4',
	running: false,
	progress: 0,
	rounds: 0,
	done: false
}
let katie_6717 = false
let seppe_9296 = false
let jules_8766 = {
	compact: false,
	hidden: []
}
let roos_7970 = jules_8766
let tessa_1923 = {
	start: 'start',
	berichten: 'berichten'
}
let kevin_6873 = {}
const pieter_8121 = new WeakMap()
const thomas_8640 = [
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
let ruben_8096 = ''
let thomas_4720 = ''
const yannick_3496 = new Set()
let jelle_9710 = ''
let stefan_3628 = ''
let roos_1175 = null
let laura_2891 = []
let nina_7772 = {
	hidden: [],
	order: []
}
let ben_4895 = 'Yalsify'
let alex_6282 = []
let dylan_7081 = null
const stijn_4924 = {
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
const thomas_1263 = {
	chat: 'Chat zoeken',
	quickmenu: 'Snelmenu openen',
	profile: 'Aanpassen openen',
	calc: 'Rekenmachine',
	note: 'Notitieblok',
	flashcards: 'Flashcards oefenen',
	timer: 'Timer',
	games: 'Minigames'
}
let robin_5959 = JSON.parse(JSON.stringify(stijn_4924))
let luna_9733 = ''
let sam_8189 = 0
let sam_1330 = false
let kevin_6195 = []
let kevin_2330 = null
let victor_9180 = ''
let mila_7123 = ''
let finn_1412 = null
let sam_7492 = null
function stefan_8224() {
	return document.querySelector('.topnav') || document.querySelector(".smsc-top-bar,.smsc-top,#luna_3864,.smsc-header,header,[role='banner']")
}
function max_5742(katie_4305) {
	const eva_7765 = {}
	for (const [koen_1395, rick_6241] of Object.entries(stijn_4924)) {
		const seppe_4611 = katie_4305?.[koen_1395]
		eva_7765[koen_1395] =
			seppe_4611 && typeof seppe_4611.key === 'string'
				? {
						ctrl: Boolean(seppe_4611.ctrl),
						alt: Boolean(seppe_4611.alt),
						shift: Boolean(seppe_4611.shift),
						meta: Boolean(seppe_4611.meta),
						key: seppe_4611.key.toLowerCase()
					}
				: {
						...rick_6241
					}
	}
	return eva_7765
}
function vera_9519(koen_3135) {
	if (!koen_3135) return 'Niet ingesteld'
	return [koen_3135.ctrl && 'Ctrl', koen_3135.alt && 'Alt', koen_3135.shift && 'Shift', koen_3135.meta && '⌘', koen_3135.key.toUpperCase()]
		.filter(Boolean)
		.join('+')
}
function luna_3207() {
	document.querySelectorAll('[data-gp-shortcut-set]').forEach(quinn_7182 => {
		quinn_7182.textContent =
			luna_9733 === quinn_7182.dataset.gpShortcutSet ? 'Druk nu op de toetsen…' : vera_9519(robin_5959[quinn_7182.dataset.gpShortcutSet])
	})
	const bas_3632 = document.querySelector(`#${lars_1040} .gg-shortcut-help`)
	if (bas_3632) bas_3632.innerHTML = `Sneltoetsen: <kbd>${vera_9519(robin_5959.chat)}</kbd> chat zoeken · <kbd>Esc</kbd> sluiten`
}
function seppe_2097() {
	document.querySelectorAll('[data-gp-shortcut-set]').forEach(noah_7571 => {
		if (noah_7571.dataset.wired) return
		noah_7571.dataset.wired = 'true'
		noah_7571.addEventListener('click', () => {
			luna_9733 = noah_7571.dataset.gpShortcutSet
			luna_3207()
			noah_7571.focus()
		})
	})
	luna_3207()
}
function maarten_2808(max_9091) {
	if (luna_9733) {
		if (max_9091.key === 'Escape') {
			luna_9733 = ''
			luna_3207()
			max_9091.preventDefault()
			max_9091.stopImmediatePropagation()
			return
		}
		if (['Control', 'Alt', 'Shift', 'Meta'].includes(max_9091.key)) return
		if (!(max_9091.ctrlKey || max_9091.altKey || max_9091.metaKey)) return
		const amber_7511 = {
			ctrl: max_9091.ctrlKey,
			alt: max_9091.altKey,
			shift: max_9091.shiftKey,
			meta: max_9091.metaKey,
			key: max_9091.key.toLowerCase()
		}
		const tessa_7184 = Object.entries(robin_5959).find(
			([daan_1189, robin_1032]) =>
				daan_1189 !== luna_9733 &&
				robin_1032.key === amber_7511.key &&
				Boolean(robin_1032.ctrl) === amber_7511.ctrl &&
				Boolean(robin_1032.alt) === amber_7511.alt &&
				Boolean(robin_1032.shift) === amber_7511.shift &&
				Boolean(robin_1032.meta) === amber_7511.meta
		)
		if (tessa_7184) {
			jasmine_5904(`Deze sneltoets is al ingesteld voor ${thomas_1263[tessa_7184[0]]}.`)
			max_9091.preventDefault()
			max_9091.stopImmediatePropagation()
			return
		}
		robin_5959[luna_9733] = amber_7511
		luna_9733 = ''
		max_9091.preventDefault()
		max_9091.stopImmediatePropagation()
		luna_3207()
		return
	}
	const finn_1419 = Object.entries(robin_5959).find(
		([, nina_5447]) =>
			max_9091.key.toLowerCase() === nina_5447.key &&
			max_9091.ctrlKey === Boolean(nina_5447.ctrl) &&
			max_9091.altKey === Boolean(nina_5447.alt) &&
			max_9091.shiftKey === Boolean(nina_5447.shift) &&
			max_9091.metaKey === Boolean(nina_5447.meta)
	)?.[0]
	if (!finn_1419) return
	max_9091.preventDefault()
	max_9091.stopImmediatePropagation()
	if (finn_1419 === 'chat') {
		const nina_7137 = document.getElementById('wout_7504')
		if (nina_7137 && document.getElementById('robin_3314')?.classList.contains('open')) nina_7137.focus()
		else
			rick_4585(
				{
					view: 'chat'
				},
				() => window.setTimeout(() => document.getElementById('wout_7504')?.focus(), 0)
			)
		return
	}
	if (finn_1419 === 'quickmenu') {
		stefan_5266({
			modal: true
		})
		return
	}
	thomas_4855(finn_1419 === 'profile' ? 'profiel' : finn_1419)
}
function olivia_8675() {
	const alex_3870 = document.body
	if (!alex_3870 || alex_3870.classList.contains('gg-smpp')) return
	const ines_3947 = getComputedStyle(document.documentElement)
	const katie_7871 = ['--color-accent', '--color-base00', '--color-base01'].every(daan_6916 => ines_3947.getPropertyValue(daan_6916).trim())
	if (katie_7871 || alex_3870.classList.contains('smpp')) alex_3870.classList.add('gg-smpp')
}
function koen_1396() {
	if (document.getElementById(stijn_5088)) return
	const jules_8765 = document.createElement('style')
	jules_8765.id = stijn_5088
	jules_8765.textContent = `
    .gg-yalsify-badge-anchor { position:relative; }
    .gg-yalsify-mention-dot {
      position:absolute;top:3px;right:3px;width:9px;height:9px;border:1px solid #max_9176;
      border-radius:50%;background:#luna_8465;box-shadow:0 0 0 1px rgba(0,0,0,.12);
    }

    #${lars_1040} {
      position:fixed;z-index:99990;width:min(520px,calc(100vw - 24px));margin-top:5px;padding:12px;
      box-sizing:border-box;
      background:#max_9176;color:#333;
      border:1px solid #laura_4910;border-radius:16px;
      box-shadow:0 4px 12px rgba(0,0,0,.14);
      font-family:Arial,Helvetica,sans-serif;
      display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;
    }
    #${lars_1040}::before {
      content:"";position:absolute;top:-7px;left:var(--gg-menu-arrow-left,50%);
      width:12px;height:12px;background:#max_9176;
      border-top:1px solid #laura_4910;border-left:1px solid #laura_4910;
      transform:translateX(-50%) rotate(45deg);
    }
    #${lars_1040}[hidden] { display:none; }

    #${lars_1040} .gg-menu-heading { grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 4px 10px;border-bottom:1px solid #lucas_1058;margin-bottom:2px; }
    #${lars_1040} .gg-menu-heading strong { display:block;margin:0;color:#maarten_7562;font-size:15px;font-weight:600; }
    #${lars_1040} .gg-menu-heading span { display:none; }
    #${lars_1040} .gg-menu-actions { display:flex;align-items:center;gap:6px; }
    #${lars_1040} .gg-menu-discord,#${lars_1040} .gg-menu-yals { display:grid;place-items:center;flex:none;padding:0;border:1px solid #leon_4722;background:#max_9176;cursor:pointer; }
    #${lars_1040} .gg-menu-discord { width:32px;height:32px;border-radius:4px;color:#5865f2; }
    #${lars_1040} .gg-menu-discord svg { display:block;width:19px;height:19px; }
    #${lars_1040} .gg-menu-discord:hover,#${lars_1040} .gg-menu-discord:focus-visible { border-color:#5865f2;background:#olivia_2449;outline:none; }
    #${lars_1040} .gg-menu-yals { width:34px;height:34px;border-radius:5px; }
    #${lars_1040} .gg-menu-yals img { display:block;width:25px;height:25px;object-fit:contain;border-radius:50%; }
    #${lars_1040} .gg-menu-yals:hover,#${lars_1040} .gg-menu-yals:focus-visible { border-color:#87936f;background:#wout_5495;outline:none; }
    .gg-mi {
      display:flex;align-items:center;gap:10px;width:100%;min-height:46px;
      padding:7px 38px 7px 10px;border:1px solid #sara_1174;border-radius:12px;
      background:#max_9176;color:#343a40;font:inherit;font-size:13px;
      font-weight:400;text-align:left;cursor:pointer;
    }
    .gg-mi-row { position:relative;display:block;min-width:0; }
    .gg-mi-row[hidden] { display:none; }
    #${lars_1040} .gg-owner-tools { grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:2px 0;padding:7px 0;border-top:1px solid #rick_7841;border-bottom:1px solid #rick_7841; }
    #${lars_1040} .gg-owner-tools[hidden] { display:none; }
    #${lars_1040} .gg-owner-tools-heading { grid-column:1/-1;margin:2px 8px 4px;color:#657083;font-size:10px;font-weight:650;text-transform:uppercase; }
    .gg-mi-pin {
      position:absolute;right:7px;top:50%;display:grid;width:27px;height:27px;place-items:center;border:0;border-radius:8px;
      background:transparent;color:#777;cursor:pointer;font-size:17px;line-height:1;
      transform:translateY(-50%);
    }
    .gg-mi-pin:hover,.gg-mi-pin:focus-visible { background:#ines_8584;color:#maarten_7562;outline:none; }
    .gg-mi-pin[aria-pressed="true"] { color:#maarten_7562; }
    .gg-mi-pin[hidden] { display:none; }
    .gg-mi:hover,.gg-mi:focus-visible { background:#vera_7779;border-color:transparent;color:#282828;outline:none; }
    #${lars_1040} .gg-shortcut-help { grid-column:1/-1;margin:2px 2px 0;padding-top:9px;border-top:1px solid #rick_7841;color:#657083;font-size:12px; }
    #${lars_1040} kbd { padding:2px 5px;border:1px solid #anouk_8626;border-radius:4px;background:#hans_1746;color:#39465a;font:inherit;font-size:11px; }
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
    #${lars_1040} .gg-mi[hidden] { display:none; }
    body.gg-smpp #${lars_1040} {
      box-sizing:border-box;background:var(--color-base01,#max_9176) !important;
      color:var(--color-text,#333) !important;border-color:var(--color-base02,#laura_4910);
      border-radius:1.25rem;font-family:var(--font-family,Arial,Helvetica,sans-serif);
      box-shadow:0 2px 10px var(--color-shadow,rgba(0,0,0,.2));
    }
    body.gg-smpp #${lars_1040}::before {
      background:var(--color-base01,#max_9176);border-color:var(--color-base02,#laura_4910);
    }
    body.gg-smpp #${lars_1040} .gg-menu-heading {
      border-color:var(--color-base02,#lucas_1058);
    }
    body.gg-smpp #${lars_1040} .gg-menu-heading strong,
    body.gg-smpp #${lars_1040} .gg-owner-tools-heading,
    body.gg-smpp #${lars_1040} .gg-mi-pin[aria-pressed="true"] {
      color:var(--color-accent,#maarten_7562) !important;
    }
    body.gg-smpp #${lars_1040} .gg-menu-discord,
    body.gg-smpp #${lars_1040} .gg-menu-yals {
      background:var(--color-base00,#max_9176) !important;color:var(--color-accent,#maarten_7562) !important;
      border-color:var(--color-base02,#leon_4722);border-radius:1rem;
    }
    body.gg-smpp #${lars_1040} .gg-menu-discord:hover,
    body.gg-smpp #${lars_1040} .gg-menu-yals:hover,
    body.gg-smpp #${lars_1040} .gg-menu-discord:focus-visible,
    body.gg-smpp #${lars_1040} .gg-menu-yals:focus-visible {
      background:var(--color-base02,#roos_3054) !important;
    }
    body.gg-smpp #${lars_1040} .gg-owner-tools,
    body.gg-smpp #${lars_1040} .gg-shortcut-help {
      color:var(--color-text,#333);border-color:var(--color-base02,#rick_7841);
    }
    body.gg-smpp #${lars_1040} .gg-mi {
      background:var(--color-base00,#max_9176) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#laura_4910);border-radius:1rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${lars_1040} .gg-mi:hover,
    body.gg-smpp #${lars_1040} .gg-mi:focus-visible,
    body.gg-smpp #${lars_1040} .gg-mi-pin:hover,
    body.gg-smpp #${lars_1040} .gg-mi-pin:focus-visible {
      background:var(--color-base02,#roos_3054) !important;color:var(--color-accent,#maarten_7562) !important;
    }
    body.gg-smpp #${lars_1040} .gg-mi-pin { color:var(--color-text,#777); }
    body.gg-smpp #${lars_1040} .gg-shortcut-help { border-color:var(--color-base02,#rick_7841); }
    body.gg-smpp #${lars_1040} kbd {
      background:var(--color-base00,#hans_1746);color:var(--color-text,#39465a);
      border-color:var(--color-base03,#anouk_8626);border-radius:.5rem;
    }
    @media (max-width:520px) {
      #${lars_1040} { grid-template-columns:1fr;padding:10px; }
      #${lars_1040} .gg-owner-tools { grid-template-columns:1fr; }
    }
  `
	document.head.appendChild(jules_8765)
}
function roos_8642() {
	return {
		hidden: [],
		order: thomas_8640.map(lars_3209 => lars_3209.tab)
	}
}
function nina_4675(seppe_1651) {
	const lucas_2737 = roos_8642()
	const zoe_2509 = new Set(lucas_2737.order)
	const jules_8223 = Array.isArray(seppe_1651?.order) ? seppe_1651.order : []
	const bas_9297 = [...new Set([...jules_8223, ...lucas_2737.order])].filter(yara_9385 => zoe_2509.has(yara_9385))
	if (!jules_8223.includes('profiel')) bas_9297.unshift(bas_9297.splice(bas_9297.indexOf('profiel'), 1)[0])
	return {
		hidden: Array.isArray(seppe_1651?.hidden) ? seppe_1651.hidden.filter(yannick_1349 => zoe_2509.has(yannick_1349)) : [],
		order: bas_9297
	}
}
function jules_5253(bram_3163 = nina_7772) {
	nina_7772 = nina_4675(bram_3163)
	const lotte_9612 = document.getElementById(lars_1040)
	const vera_5637 = document.getElementById('lars_4631')
	const victor_9704 = lotte_9612
	if (victor_9704) {
		nina_7772.order.forEach(mila_9433 => {
			const seppe_4841 = victor_9704.querySelector(`.gg-mi-row[data-gg-menu-item="${CSS.escape(mila_9433)}"]`)
			if (seppe_4841) {
				seppe_4841.hidden = !emma_4218 || nina_7772.hidden.includes(mila_9433)
				victor_9704.insertBefore(seppe_4841, victor_9704.querySelector('.gg-shortcut-help'))
			}
		})
	}
	if (vera_5637) {
		nina_7772.order.forEach(hans_3471 => {
			const olivia_6419 = vera_5637.querySelector(`[data-gp-menu-item="${CSS.escape(hans_3471)}"]`)
			if (olivia_6419) vera_5637.appendChild(olivia_6419)
		})
		vera_5637.querySelectorAll('[data-gp-menu-toggle]').forEach(alex_9666 => {
			alex_9666.checked = !nina_7772.hidden.includes(alex_9666.dataset.gpMenuToggle)
		})
	}
	mila_4358()
}
function anouk_3415() {
	const amber_3288 = document.getElementById('lars_4631')
	const sara_5054 = amber_3288 ? [...amber_3288.querySelectorAll('[data-gp-menu-item]')].map(leon_5815 => leon_5815.dataset.gpMenuItem) : nina_7772.order
	const casper_2469 = [...document.querySelectorAll('[data-gp-menu-toggle]:not(:checked)')].map(victor_5360 => victor_5360.dataset.gpMenuToggle)
	return nina_4675({
		hidden: casper_2469,
		order: sara_5054
	})
}
function kevin_3189() {
	const eva_6917 = document.getElementById('lars_4631')
	if (!eva_6917 || eva_6917.dataset.wired) return
	eva_6917.dataset.wired = 'true'
	let robin_4340 = null
	eva_6917.addEventListener('dragstart', thomas_6477 => {
		const niels_6311 = thomas_6477.target.closest('[data-gp-menu-item]')
		if (!niels_6311) return
		robin_4340 = niels_6311
		niels_6311.classList.add('gp-dragging')
		thomas_6477.dataTransfer.effectAllowed = 'move'
	})
	eva_6917.addEventListener('dragend', () => {
		robin_4340?.classList.remove('gp-dragging')
		robin_4340 = null
	})
	eva_6917.addEventListener('dragover', lars_3898 => {
		lars_3898.preventDefault()
		const stefan_2072 = lars_3898.target.closest('[data-gp-menu-item]')
		if (!robin_4340 || !stefan_2072 || stefan_2072 === robin_4340) return
		const daan_1106 = stefan_2072.getBoundingClientRect()
		eva_6917.insertBefore(robin_4340, lars_3898.clientY < daan_1106.top + daan_1106.height / 2 ? stefan_2072 : stefan_2072.nextSibling)
	})
}
function seppe_2006() {
	return {
		hidden: [],
		order: nina_6999.map(bram_4685 => bram_4685.id)
	}
}
function quinn_4303(maarten_2209) {
	const kevin_2287 = seppe_2006()
	const koen_6883 = new Set(kevin_2287.order)
	const casper_9188 = Array.isArray(maarten_2209?.order) ? maarten_2209.order : []
	return {
		hidden: Array.isArray(maarten_2209?.hidden) ? [...new Set(maarten_2209.hidden)].filter(katie_1714 => koen_6883.has(katie_1714)) : [],
		order: [...new Set([...casper_9188, ...kevin_2287.order])].filter(eva_3511 => koen_6883.has(eva_3511))
	}
}
function leon_5957(milo_1522 = tim_8021) {
	tim_8021 = quinn_4303(milo_1522)
	const aaron_2971 = document.getElementById('daan_6351')
	if (aaron_2971) {
		tim_8021.order.forEach(max_3131 => {
			const dylan_4523 = aaron_2971.querySelector(`[data-gp-home-widget-pref="${CSS.escape(max_3131)}"]`)
			if (dylan_4523) aaron_2971.appendChild(dylan_4523)
		})
		aaron_2971.querySelectorAll('[data-gp-home-widget-toggle]').forEach(katie_2471 => {
			katie_2471.checked = !tim_8021.hidden.includes(katie_2471.dataset.gpHomeWidgetToggle)
		})
	}
	const alex_7451 = document.getElementById(robin_9269)
	const dylan_1351 = alex_7451?.shadowRoot?.querySelector('#gg-home-widgets')
	if (dylan_1351) {
		tim_8021.order.forEach(finn_5380 => {
			const maya_2517 = dylan_1351.querySelector(`[data-home-widget="${CSS.escape(finn_5380)}"]`)
			if (maya_2517) {
				maya_2517.hidden = tim_8021.hidden.includes(finn_5380)
				dylan_1351.appendChild(maya_2517)
			}
		})
	}
}
function finn_8872() {
	const finn_5982 = document.getElementById('daan_6351')
	const ben_4377 = finn_5982
		? [...finn_5982.querySelectorAll('[data-gp-home-widget-pref]')].map(victor_6302 => victor_6302.dataset.gpHomeWidgetPref)
		: tim_8021.order
	const sofia_8745 = [...document.querySelectorAll('[data-gp-home-widget-toggle]:not(:checked)')].map(ward_2995 => ward_2995.dataset.gpHomeWidgetToggle)
	return quinn_4303({
		hidden: sofia_8745,
		order: ben_4377
	})
}
function wout_9544() {
	const alex_2464 = document.getElementById('daan_6351')
	if (!alex_2464 || alex_2464.dataset.wired) return
	alex_2464.dataset.wired = 'true'
	let mila_3040 = null
	alex_2464.addEventListener('dragstart', casper_9470 => {
		const finn_9390 = casper_9470.target.closest('[data-gp-home-widget-pref]')
		if (!finn_9390) return
		mila_3040 = finn_9390
		finn_9390.classList.add('gp-dragging')
		casper_9470.dataTransfer.effectAllowed = 'move'
	})
	alex_2464.addEventListener('dragend', () => {
		mila_3040?.classList.remove('gp-dragging')
		mila_3040 = null
	})
	alex_2464.addEventListener('dragover', isa_1510 => {
		isa_1510.preventDefault()
		const hans_1919 = isa_1510.target.closest('[data-gp-home-widget-pref]')
		if (!mila_3040 || !hans_1919 || hans_1919 === mila_3040) return
		const tessa_3360 = hans_1919.getBoundingClientRect()
		alex_2464.insertBefore(mila_3040, isa_1510.clientY < tessa_3360.top + tessa_3360.height / 2 ? hans_1919 : hans_1919.nextSibling)
	})
}
function leon_1751() {
	if (document.getElementById(lars_1040)) return
	const dylan_5488 = document.createElement('div')
	dylan_5488.id = lars_1040
	dylan_5488.setAttribute('role', 'menu')
	dylan_5488.setAttribute('aria-label', ben_4895)
	dylan_5488.hidden = true
	const sam_1022 = document.createElement('div')
	sam_1022.className = 'gg-menu-heading'
	const lotte_9309 = document.createElement('strong')
	lotte_9309.textContent = ben_4895
	sam_1022.appendChild(lotte_9309)
	const willem_3016 = document.createElement('div')
	willem_3016.className = 'gg-menu-actions'
	const jules_8760 = document.createElement('a')
	jules_8760.className = 'gg-menu-discord'
	jules_8760.href = 'https://discord.gg/SM4xk86cER'
	jules_8760.target = '_blank'
	jules_8760.rel = 'noopener noreferrer'
	jules_8760.title = 'Yalsify op Discord'
	jules_8760.setAttribute('aria-label', 'Yalsify op Discord')
	jules_8760.setAttribute('role', 'menuitem')
	jules_8760.innerHTML =
		'<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M25.5 7.5a23 23 0 0 0-5.7-1.8l-.7 1.5a21 21 0 0 0-6.2 0l-.7-1.5a23 23 0 0 0-5.7 1.8C2.9 12.8 1.9 18 2.4 23.1a23 23 0 0 0 7 3.5l1.5-2.4-2.3-1.1.6-.5c4.4 2.1 9.2 2.1 13.5 0l.6.5-2.3 1.1 1.5 2.4a23 23 0 0 0 7-3.5c.6-5.9-1-11.1-4-15.6ZM11.7 19.8c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Zm8.6 0c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6Z"/></svg>'
	const bas_7221 = document.createElement('a')
	bas_7221.className = 'gg-menu-yals'
	bas_7221.href = 'https://yals.netlify.app'
	bas_7221.target = '_blank'
	bas_7221.rel = 'noopener noreferrer'
	bas_7221.title = 'Open YALS'
	bas_7221.setAttribute('aria-label', 'Open YALS')
	bas_7221.setAttribute('role', 'menuitem')
	const noah_6227 = document.createElement('img')
	noah_6227.src = chrome.runtime.getURL('images/yals-logo.svg')
	noah_6227.alt = 'Yals'
	bas_7221.appendChild(noah_6227)
	willem_3016.append(jules_8760, bas_7221)
	sam_1022.appendChild(willem_3016)
	dylan_5488.appendChild(sam_1022)
	thomas_8640.forEach(nina_9475 => {
		const stefan_5863 = document.createElement('div')
		stefan_5863.className = 'gg-mi-row'
		stefan_5863.dataset.ggMenuItem = nina_9475.tab
		const maya_7608 = document.createElement('button')
		maya_7608.type = 'button'
		maya_7608.className = 'gg-mi'
		maya_7608.setAttribute('role', 'menuitem')
		maya_7608.setAttribute('data-gg-action', `${rick_8347}-${nina_9475.tab}`)
		if (nina_9475.hidden || !emma_4218) stefan_5863.hidden = true
		const sofia_5477 = document.createElement('span')
		sofia_5477.className = 'gg-mi-icon'
		sofia_5477.setAttribute('aria-hidden', 'true')
		const stefan_4046 = {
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
		}[nina_9475.tab]
		sofia_5477.innerHTML = stefan_4046
		const alex_8501 = document.createElement('span')
		alex_8501.textContent = nina_9475.label
		maya_7608.append(sofia_5477, alex_8501)
		const aaron_4089 = document.createElement('button')
		aaron_4089.type = 'button'
		aaron_4089.className = 'gg-mi-pin'
		aaron_4089.dataset.ggPin = nina_9475.tab
		aaron_4089.setAttribute('aria-label', `Vastmaken: ${nina_9475.label}`)
		aaron_4089.setAttribute('aria-pressed', 'false')
		aaron_4089.title = 'Vastmaken aan de Smartschool-balk'
		aaron_4089.textContent = '🖈'
		stefan_5863.append(maya_7608, aaron_4089)
		dylan_5488.appendChild(stefan_5863)
	})
	const jules_1943 = document.createElement('section')
	jules_1943.className = 'gg-owner-tools'
	jules_1943.hidden = true
	const kevin_9457 = document.createElement('div')
	kevin_9457.className = 'gg-owner-tools-heading'
	kevin_9457.textContent = 'Ownerbeheer'
	jules_1943.appendChild(kevin_9457)
	;[
		['Thema-bibliotheek', 'owner-themes', '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/><path d="m15 17 2 2 4-5"/>'],
		[
			'Community-iconen',
			'owner-icons',
			'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-3 2-5 5-5s5 2 5 5m0 0c0-3 2-5 5-5s5 2 5 5"/>'
		],
		['Minigamebeheer', 'owner-games', '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M7 12h4m-2-2v4m7-1h.01m3-2h.01"/>']
	].forEach(([ruben_4759, stefan_7711, sofia_2660]) => {
		const ruben_9689 = document.createElement('button')
		ruben_9689.type = 'button'
		ruben_9689.className = 'gg-mi'
		ruben_9689.dataset.ownerAction = stefan_7711
		ruben_9689.setAttribute('role', 'menuitem')
		ruben_9689.setAttribute('data-gg-action', `${rick_8347}-${stefan_7711}`)
		const thomas_7909 = document.createElement('span')
		thomas_7909.className = 'gg-mi-icon'
		thomas_7909.setAttribute('aria-hidden', 'true')
		thomas_7909.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${sofia_2660}</svg>`
		const seppe_8052 = document.createElement('span')
		seppe_8052.textContent = ruben_4759
		ruben_9689.append(thomas_7909, seppe_8052)
		jules_1943.appendChild(ruben_9689)
	})
	dylan_5488.appendChild(jules_1943)
	const xander_7259 = () => {
		jules_1943.querySelectorAll('[data-owner-action]').forEach(vera_8552 => (vera_8552.hidden = false))
		dylan_8992('status')
			.then(leon_2220 => {
				const max_1905 = Boolean(leon_2220?.signedIn && leon_2220.isOwner)
				jules_1943.hidden = !max_1905
				if (max_1905 || !leon_2220?.signedIn) return
				return dylan_8992('minigame-owner-status').then(yannick_6445 => {
					if (yannick_6445 !== true) return
					jules_1943.querySelectorAll('[data-owner-action]').forEach(xander_4627 => {
						xander_4627.hidden = xander_4627.dataset.ownerAction !== 'owner-games'
					})
					jules_1943.hidden = false
				})
			})
			.catch(() => {
				jules_1943.hidden = true
			})
	}
	if (emma_4218) {
		xander_7259()
		chrome.storage.onChanged.addListener((emma_5470, milo_6148) => {
			if (milo_6148 === 'local' && emma_5470.yalsify_chat_google_session) xander_7259()
		})
	}
	const lisa_1253 = document.createElement('div')
	lisa_1253.className = 'gg-shortcut-help'
	lisa_1253.innerHTML = 'Sneltoetsen: <kbd>Ctrl</kbd> + <kbd>K</kbd> chat zoeken · <kbd>Esc</kbd> sluiten'
	if (emma_4218) dylan_5488.appendChild(lisa_1253)
	document.body.appendChild(dylan_5488)
	chrome.storage.local.get(
		{
			[tim_9750]: []
		},
		finn_5216 => {
			kevin_6195 = Array.isArray(finn_5216[tim_9750]) ? finn_5216[tim_9750].filter(finn_3632 => typeof finn_3632 === 'string') : []
			if (emma_4218) lars_3692()
		}
	)
	chrome.storage.local.get(
		{
			[maya_4919]: null
		},
		lucas_4659 => {
			aaron_5198(lucas_4659[maya_4919]?.menuTitle)
			jules_5253(lucas_4659[maya_4919]?.menuPrefs)
		}
	)
}
function sara_3604(olivia_3829) {
	return typeof olivia_3829 === 'string' && olivia_3829.trim() ? olivia_3829.trim().slice(0, 40) : 'Yalsify'
}
function aaron_5198(ben_6900) {
	ben_4895 = sara_3604(ben_6900)
	const koen_6858 = document.querySelector(`#${lars_1040} .gg-menu-heading strong`)
	if (koen_6858) koen_6858.textContent = ben_4895
	const milo_9929 = document.getElementById(lars_1040)
	if (milo_9929) milo_9929.setAttribute('aria-label', ben_4895)
	const bas_8418 = document.getElementById(max_5611)
	if (!bas_8418) return
	const pieter_7578 = [...bas_8418.childNodes].find(kevin_1754 => kevin_1754.nodeType === Node.TEXT_NODE)
	if (pieter_7578) pieter_7578.textContent = ben_4895
	else bas_8418.insertBefore(document.createTextNode(ben_4895), bas_8418.firstChild)
	bas_8418.title = ben_4895
	bas_8418.setAttribute('aria-label', sam_8189 ? `${ben_4895}, ${sam_8189} nieuwe vermeldingen` : ben_4895)
}
function milo_6013() {
	if (document.getElementById(wout_2826)) return
	const yara_7976 = document.createElement('style')
	yara_7976.id = wout_2826
	yara_7976.textContent = `
    #${eli_5157} {
      position:fixed;z-index:999999;box-sizing:border-box;width:min(370px,calc(100vw - 24px));
      max-height:calc(100vh - 24px);overflow:auto;padding:6px;background:#max_9176;color:#333;
      border:1px solid #laura_4910;border-radius:7px;box-shadow:0 5px 18px rgba(35,45,55,.16);
      font:14px/1.4 Arial,Helvetica,sans-serif;
    }
    #${eli_5157}[hidden] { display:none; }
    #${eli_5157}.gg-quick-modal {
      inset:0 !important;z-index:100001 !important;display:flex !important;align-items:center !important;justify-content:center !important;
      width:100vw !important;height:100vh !important;max-height:none !important;overflow:hidden !important;
      padding:16px !important;border:0 !important;border-radius:0 !important;background:rgba(0,0,0,.38) !important;box-shadow:none !important;
    }
    #${eli_5157} .gg-quick-shell,#${eli_5157} .gg-quick-results { display:contents; }
    #${eli_5157}.gg-quick-modal .gg-quick-shell {
      display:flex;width:min(620px,100%);height:min(680px,calc(100vh - 40px));max-height:calc(100vh - 32px);
      min-height:min(420px,calc(100vh - 32px));flex-direction:column;overflow:hidden;
      border:1px solid #laura_4910;border-radius:8px;background:#max_9176;color:#333;box-shadow:0 8px 26px rgba(35,45,55,.18);
    }
    #${eli_5157}.gg-quick-modal .gg-quick-search-wrap { position:static;flex:none;margin:0;padding:16px 20px 14px;border-radius:0;border-bottom:1px solid #amber_5251; }
    #${eli_5157}.gg-quick-modal .gg-quick-search-title { margin:0 0 9px;font-size:16px;color:#333; }
    #${eli_5157}.gg-quick-modal .gg-quick-search-title kbd { display:none; }
    #${eli_5157}.gg-quick-modal .gg-quick-search { height:38px;border-radius:4px;font-size:14px; }
    #${eli_5157}.gg-quick-modal .gg-quick-results { display:block;flex:1;min-height:0;overflow:auto;padding:10px 16px 16px; }
    #${eli_5157} .gg-quick-close {
      display:none;width:30px;height:30px;place-items:center;border:1px solid #laura_4910;border-radius:4px;
      background:#max_9176;color:#555;font:inherit;font-size:20px;line-height:1;cursor:pointer;
    }
    #${eli_5157} .gg-quick-close:hover { background:#daan_2617;color:#222; }
    #${eli_5157}.gg-quick-modal .gg-quick-close { display:grid; }
    #${eli_5157} .gg-quick-search-wrap { position:sticky;top:-8px;z-index:2;margin:-6px -6px 8px;padding:11px 12px 10px;background:#max_9176;border-bottom:1px solid #noah_2965;border-radius:0; }
    #${eli_5157} .gg-quick-search-title { display:flex;align-items:center;justify-content:space-between;margin:0 2px 7px;color:#333;font-size:14px;font-weight:600; }
    #${eli_5157} .gg-quick-search-title kbd { color:#666;font-size:10px;font-weight:400; }
    #${eli_5157} .gg-quick-search { width:100%;height:36px;box-sizing:border-box;padding:0 10px;border:1px solid #jelle_5503;border-radius:4px;background:#max_9176;color:#333;font:inherit;font-size:13px;outline:none; }
    #${eli_5157} .gg-quick-search:focus { border-color:#maarten_7562; }
    #${eli_5157} .gg-quick-no-results { margin:10px 5px;padding:10px 2px;border-radius:0;background:#max_9176;color:#666;font-size:12px; }
    #${eli_5157} .gg-quick-no-results[hidden] { display:none; }
    #${eli_5157} .gg-quick-section { margin:0 0 7px;padding-bottom:5px;border-bottom:1px solid #dylan_8009; }
    #${eli_5157} .gg-quick-section:last-child { border-bottom:0; }
    #${eli_5157} .gg-quick-section[hidden],#${eli_5157} .gg-quick-item[hidden],#${eli_5157} .gg-quick-group[hidden],#${eli_5157} .gg-homework-list li[hidden] { display:none !important; }
    #${eli_5157} .gg-quick-heading {
      margin:8px 9px 4px;color:#555;font-size:12px;font-weight:600;letter-spacing:0;text-transform:none;
    }
    #${eli_5157} .gg-quick-item {
      display:flex;align-items:center;gap:10px;width:100%;min-height:36px;box-sizing:border-box;
      padding:6px 9px;border:0;border-radius:3px;background:transparent;color:inherit;
      font:inherit;text-align:left;text-decoration:none;cursor:pointer;
    }
    #${eli_5157} .gg-quick-item:hover,
    #${eli_5157} .gg-quick-item:focus-visible { background:#ines_8584;color:#bas_3119;outline:none; }
    #${eli_5157} .gg-quick-icon { display:grid;width:20px;height:20px;place-items:center;flex:none;color:#maarten_7562; }
    #${eli_5157} .gg-quick-icon svg { width:19px;height:19px; }
    #${eli_5157} .gg-profile-customize-icon svg { display:block;width:1em;height:1em; }
    #${eli_5157} .gg-quick-group { margin:0; }
    #${eli_5157} .gg-quick-children { margin:0 0 4px 29px;padding-left:8px;border-left:1px solid #noah_2965; }
    #${eli_5157} .gg-quick-children[hidden] { display:none; }
    #${eli_5157} .gg-quick-chevron { margin-left:auto;transition:transform .15s ease; }
    #${eli_5157} .gg-quick-favorite { margin-left:auto;border:0;background:transparent;color:#roos_2078;font-size:19px;line-height:1;cursor:pointer;padding:3px 6px; }
    #${eli_5157} .gg-quick-favorite.is-favorite { color:#rick_2214; }
    #${eli_5157} .gg-homework { margin:4px 5px;padding:9px;border:1px solid #olivia_7162;border-radius:4px;background:#max_9176; }
    #${eli_5157} .gg-homework-title { margin:0 0 7px;color:#333;font-size:12px;font-weight:600; }
    #${eli_5157} .gg-homework-feedback { min-height:1em;margin:6px 0 0;color:#657286;font-size:11px;line-height:1.4; }
    #${eli_5157} .gg-homework form { display:grid;gap:6px; }
    #${eli_5157} .gg-homework input { min-width:0;padding:7px;border:1px solid #jelle_5503;border-radius:3px;font:inherit; }
    #${eli_5157} .gg-homework button { padding:7px;border:1px solid #jelle_5503;border-radius:3px;background:#eli_9919;font:inherit;cursor:pointer; }
    #${eli_5157} .gg-homework-list { margin:4px 5px;padding:0;list-style:none; }
    #${eli_5157} .gg-homework-list li { display:flex;gap:6px;align-items:center;padding:6px 3px;border-bottom:1px solid #jasmine_6840;font-size:12px; }
    #${eli_5157} .gg-homework-list time { margin-left:auto;white-space:nowrap;color:#687181; }
    #${eli_5157} [aria-expanded="true"] .gg-quick-chevron { transform:rotate(90deg); }
    body.gg-smpp #${eli_5157} {
      background:var(--color-base01,#max_9176) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#laura_4910);border-radius:1.25rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif);
      box-shadow:0 2px 10px var(--color-shadow,rgba(0,0,0,.2));
    }
    body.gg-smpp #${eli_5157}.gg-quick-modal { background:rgba(0,0,0,.38) !important; }
    body.gg-smpp #${eli_5157}.gg-quick-modal .gg-quick-shell {
      background:var(--color-base01,#max_9176) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#laura_4910);border-radius:1.25rem;
      box-shadow:0 8px 26px var(--color-shadow,rgba(0,0,0,.2));
    }
    body.gg-smpp #${eli_5157} .gg-quick-search-wrap {
      background:var(--color-base01,#max_9176) !important;border-color:var(--color-base02,#noah_2965);
    }
    body.gg-smpp #${eli_5157} .gg-quick-search-title,
    body.gg-smpp #${eli_5157} .gg-quick-heading,
    body.gg-smpp #${eli_5157} .gg-homework-title {
      color:var(--color-text,#333) !important;font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${eli_5157} .gg-quick-search,
    body.gg-smpp #${eli_5157} .gg-homework,
    body.gg-smpp #${eli_5157} .gg-homework input,
    body.gg-smpp #${eli_5157} .gg-homework button {
      background:var(--color-base00,#max_9176) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#jelle_5503);border-radius:1rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${eli_5157} .gg-quick-search:focus {
      border-color:var(--color-accent,#maarten_7562);
    }
    body.gg-smpp #${eli_5157} .gg-quick-item {
      background:transparent !important;color:var(--color-text,#333) !important;
      border-radius:1rem;font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${eli_5157} .gg-quick-item:hover,
    body.gg-smpp #${eli_5157} .gg-quick-item:focus-visible,
    body.gg-smpp #${eli_5157} .gg-homework button:hover {
      background:var(--color-base02,#roos_3054) !important;color:var(--color-accent,#maarten_7562) !important;
    }
    body.gg-smpp #${eli_5157} .gg-quick-icon,
    body.gg-smpp #${eli_5157} .gg-quick-favorite.is-favorite {
      color:var(--color-accent,#maarten_7562);
    }
    body.gg-smpp #${eli_5157} .gg-quick-section,
    body.gg-smpp #${eli_5157} .gg-quick-children,
    body.gg-smpp #${eli_5157} .gg-homework-list li {
      border-color:var(--color-base02,#rick_7841);
    }
    body.gg-smpp #${eli_5157} .gg-quick-close {
      background:var(--color-base00,#max_9176);color:var(--color-text,#555);
      border-color:var(--color-base02,#laura_4910);border-radius:1rem;
    }
    body.gg-smpp #${eli_5157} .gg-quick-close:hover {
      background:var(--color-base02,#daan_2617);color:var(--color-accent,#222);
    }
    @media (max-width:480px) {
      #${eli_5157}.gg-quick-modal { padding:8px !important; }
      #${eli_5157}.gg-quick-modal .gg-quick-shell { width:100%;height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:10px; }
      #${eli_5157}.gg-quick-modal .gg-quick-search-wrap { padding:12px 14px; }
      #${eli_5157}.gg-quick-modal .gg-quick-results { padding:8px 10px 12px; }
    }
    #${eli_5157},
    body.gg-smpp #${eli_5157} { border-radius:3px !important;box-shadow:0 2px 8px rgba(0,0,0,.14) !important; }
    #${eli_5157}.gg-quick-modal .gg-quick-shell,
    body.gg-smpp #${eli_5157}.gg-quick-modal .gg-quick-shell { border-radius:3px !important;box-shadow:0 6px 20px rgba(0,0,0,.2) !important; }
    #${eli_5157} .gg-quick-icon { display:none !important; }
    #${eli_5157} .gg-quick-search,
    body.gg-smpp #${eli_5157} .gg-quick-search,
    body.gg-smpp #${eli_5157} .gg-homework,
    body.gg-smpp #${eli_5157} .gg-homework input,
    body.gg-smpp #${eli_5157} .gg-homework button,
    body.gg-smpp #${eli_5157} .gg-quick-close { border-radius:3px !important; }
    #${eli_5157} .gg-quick-search-title { font-size:13px !important;font-weight:600;color:#555; }
    #${eli_5157} .gg-quick-heading,
    body.gg-smpp #${eli_5157} .gg-quick-heading { margin:12px 10px 4px !important;color:#7a8597 !important;font-size:11px !important;font-weight:600 !important;letter-spacing:.06em !important;text-transform:uppercase !important; }
    #${eli_5157} .gg-quick-item,
    body.gg-smpp #${eli_5157} .gg-quick-item { min-height:32px !important;padding:5px 10px !important;border-radius:2px !important;border-left:3px solid transparent !important;font-size:14px; }
    #${eli_5157} .gg-quick-item:hover,
    #${eli_5157} .gg-quick-item:focus-visible,
    body.gg-smpp #${eli_5157} .gg-quick-item:hover,
    body.gg-smpp #${eli_5157} .gg-quick-item:focus-visible { background:rgba(0,0,0,.05) !important;color:inherit !important;border-left-color:var(--color-accent,#maarten_7562) !important; }
    #${eli_5157} .gg-quick-children { margin-left:12px !important;border-left:1px solid #sara_4131 !important; }
    #${eli_5157} .gg-quick-chevron { color:#7a8597;font-size:16px; }
    #${eli_5157} .gg-quick-native { color:var(--color-accent,#bas_3119) !important;font-weight:600; }
    #${eli_5157} .gg-quick-native[hidden] { display:none !important; }
    #${eli_5157} .gg-quick-path { margin-left:auto;padding-left:10px;color:#8a94a4;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%; }
    #${alex_6761} {
      display:inline-flex;align-items:center;justify-content:center;cursor:pointer;
      border:0;background:transparent;color:#max_9176 !important;font:inherit;
    }
    .gg-profile-featured-entry { min-height:54px !important;padding-top:7px !important;padding-bottom:7px !important;font-size:16px !important; }
    .gg-profile-featured-entry img { width:40px !important;height:40px !important; }
  `
	document.head.appendChild(yara_7976)
}
function nina_6529(zoe_8323) {
	const koen_9954 = zoe_8323.querySelector('img')?.alt || ''
	return (
		zoe_8323.getAttribute('aria-label') ||
		zoe_8323.getAttribute('title') ||
		zoe_8323.getAttribute('data-original-title') ||
		zoe_8323.getAttribute('data-bs-title') ||
		koen_9954 ||
		zoe_8323.innerText ||
		zoe_8323.textContent ||
		''
	)
		.replace(/\s+/g, ' ')
		.trim()
}
function eva_2767(tessa_2880) {
	return nina_6529(tessa_2880)
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
}
function jasmine_2114(zoe_7547) {
	const roos_4716 = zoe_7547
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /\b(meldingen|notifications?|notificaties)\b/.test(roos_4716)
}
function isa_3376(roos_1571) {
	const alex_6168 = roos_1571
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /^(ga naar|vakken|mijn vakken)(\b|$)/.test(alex_6168)
}
function dylan_3394(tim_7204) {
	const milo_1008 = tim_7204
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
	return /^(?:mijn\s+)?vakken(?:\b|$)/.test(milo_1008)
}
function lisa_1028(luna_4499, lucas_2606) {
	let katie_3778 = lucas_2606.parentElement
	while (katie_3778 && katie_3778 !== luna_4499) {
		if (
			katie_3778.matches("li,[role='none'],[role='presentation'],.dropdown,.dropdown-menu,.submenu") ||
			/(?:^|[\s_-])(?:dropdown|submenu|nav-item|menu-item)(?:$|[\s_-])/i.test(katie_3778.className?.toString() || '')
		) {
			return katie_3778
		}
		katie_3778 = katie_3778.parentElement
	}
	return lucas_2606
}
function finn_6303(dylan_2561, tim_9830) {
	try {
		const ben_7410 = document.querySelector(tim_9830)
		if (ben_7410 && !dylan_2561.includes(ben_7410)) dylan_2561.push(ben_7410)
	} catch {}
}
function niels_3584(victor_8651, thomas_3939) {
	const jules_3768 = lisa_1028(victor_8651, thomas_3939)
	const tessa_6533 = []
	const xander_5775 = ruben_2898 => {
		if (ruben_2898 && ruben_2898 !== document.body && !tessa_6533.includes(ruben_2898)) tessa_6533.push(ruben_2898)
	}
	const luna_8269 = [
		thomas_3939.getAttribute('aria-controls'),
		thomas_3939.getAttribute('aria-owns'),
		thomas_3939.getAttribute('data-target'),
		thomas_3939.getAttribute('data-bs-target')
	]
		.filter(Boolean)
		.join(' ')
		.split(/\s+/)
	luna_8269.forEach(hans_8851 => {
		hans_8851
			.split(',')
			.map(lars_6442 => lars_6442.trim())
			.filter(Boolean)
			.forEach(lotte_9335 => {
				if (lotte_9335.startsWith('#') || lotte_9335.startsWith('[')) finn_6303(tessa_6533, lotte_9335)
				else
					lotte_9335
						.split(/\s+/)
						.filter(Boolean)
						.forEach(yara_9796 => xander_5775(document.getElementById(yara_9796)))
			})
	})
	if (thomas_3939.id) {
		document.querySelectorAll(`[aria-labelledby~="${CSS.escape(thomas_3939.id)}"]`).forEach(xander_5775)
	}
	if (jules_3768) {
		xander_5775(jules_3768)
		const zara_2755 = "ul,ol,[role='menu'],[role='group'],.dropdown-menu,.submenu,[class*='submenu'],[class*='dropdown-menu']"
		;[jules_3768, jules_3768.parentElement, jules_3768.parentElement?.parentElement].filter(Boolean).forEach(olivia_2624 => {
			;[olivia_2624.previousElementSibling, olivia_2624.nextElementSibling].forEach(niels_8459 => {
				if (niels_8459?.matches(zara_2755)) xander_5775(niels_8459)
			})
			olivia_2624.querySelectorAll(`:scope > ${zara_2755}`).forEach(xander_5775)
		})
	}
	const jasmine_7795 = []
	tessa_6533.forEach(maarten_1566 => {
		maarten_1566.querySelectorAll("a,button,[role='menuitem'],[role='option']").forEach(jelle_1423 => {
			if (jelle_1423 === thomas_3939 || jelle_1423.contains(thomas_3939) || jelle_1423.disabled) return
			if (jelle_1423.closest(`#${eli_5157},#${lars_1040}`)) return
			const pieter_8527 = nina_6529(jelle_1423)
			if (!pieter_8527 || jasmine_2114(pieter_8527) || isa_3376(pieter_8527)) return
			const ward_7886 = pieter_8527
				.normalize('NFD')
				.replace(/[\u0300-\u036f]/g, '')
				.toLocaleLowerCase()
			if (jasmine_7795.some(zoe_2274 => zoe_2274.element === jelle_1423 || zoe_2274.normalizedLabel === ward_7886)) return
			jasmine_7795.push({
				element: jelle_1423,
				label: pieter_8527,
				normalizedLabel: ward_7886
			})
		})
	})
	return jasmine_7795
}
function roos_4112(bram_5330) {
	if (!(bram_5330 instanceof HTMLAnchorElement)) return true
	const lotte_9560 = bram_5330.getAttribute('href') || ''
	const casper_3568 = "ul,ol,[role='menu'],[role='group'],.dropdown-menu,.submenu,[class*='submenu'],[class*='dropdown-menu']"
	const jasmine_4323 = bram_5330.closest("li,[role='none'],[role='presentation'],.dropdown,.nav-item,[class*='menu-item']")
	const sam_3495 = [
		jasmine_4323?.previousElementSibling,
		jasmine_4323?.nextElementSibling,
		jasmine_4323?.parentElement?.previousElementSibling,
		jasmine_4323?.parentElement?.nextElementSibling
	].some(maarten_1866 => maarten_1866?.matches(casper_3568))
	const sam_3326 =
		bram_5330.hasAttribute('aria-haspopup') ||
		bram_5330.hasAttribute('aria-controls') ||
		bram_5330.hasAttribute('aria-owns') ||
		bram_5330.hasAttribute('data-toggle') ||
		bram_5330.hasAttribute('data-bs-toggle') ||
		bram_5330.hasAttribute('data-target') ||
		bram_5330.hasAttribute('data-bs-target') ||
		bram_5330.hasAttribute('data-submenu') ||
		/(?:^|\s)(?:dropdown-toggle|has-submenu|submenu-trigger)(?:\s|$)/i.test(bram_5330.className?.toString() || '') ||
		Boolean(bram_5330.parentElement?.querySelector(":scope > ul,:scope > [role='menu'],:scope > .dropdown-menu,:scope > .submenu")) ||
		sam_3495
	return !lotte_9560 || lotte_9560 === '#' || lotte_9560.toLowerCase().startsWith('javascript:') || sam_3326
}
function yara_8879(lucas_6965) {
	if (typeof PointerEvent === 'function') {
		lucas_6965.dispatchEvent(
			new PointerEvent('pointerover', {
				bubbles: true,
				pointerType: 'mouse'
			})
		)
		lucas_6965.dispatchEvent(
			new PointerEvent('pointerenter', {
				bubbles: false,
				pointerType: 'mouse'
			})
		)
	}
	lucas_6965.dispatchEvent(
		new MouseEvent('mouseover', {
			bubbles: true
		})
	)
	lucas_6965.dispatchEvent(
		new MouseEvent('mouseenter', {
			bubbles: false
		})
	)
	lucas_6965.dispatchEvent(
		new FocusEvent('focus', {
			bubbles: true
		})
	)
	if (roos_4112(lucas_6965)) {
		const finn_8625 = lucas_6965 instanceof HTMLAnchorElement ? lucas_6965.getAttribute('href') || '' : ''
		const yvonne_7484 = Boolean(finn_8625 && finn_8625 !== '#' && !finn_8625.toLowerCase().startsWith('javascript:'))
		const wout_4170 = fleur_4985 => fleur_4985.preventDefault()
		if (yvonne_7484) lucas_6965.addEventListener('click', wout_4170, true)
		lucas_6965.click()
		if (yvonne_7484) lucas_6965.removeEventListener('click', wout_4170, true)
	}
}
function roos_8448(xander_4875, jasmine_6683) {
	return new Promise(dylan_1328 => {
		let willem_3111 = false
		const emma_7515 = olivia_7781 => {
			if (willem_3111) return
			willem_3111 = true
			nina_1794.disconnect()
			window.clearTimeout(koen_7364)
			dylan_1328(olivia_7781)
		}
		const nina_5732 = () =>
			[...document.querySelectorAll("a,button,[role='menuitem'],[role='option']")]
				.filter(quinn_2521 => jasmine_6683.get(quinn_2521) !== true && quinn_2521 !== xander_4875 && !quinn_2521.disabled)
				.filter(max_7192 => !max_7192.closest(`#${eli_5157},#${lars_1040}`))
				.filter(sam_9534 => sam_9534.getClientRects().length > 0)
				.map(noah_3836 => ({
					element: noah_3836,
					label: nina_6529(noah_3836)
				}))
				.filter(rick_8329 => rick_8329.label && !jasmine_2114(rick_8329.label) && !isa_3376(rick_8329.label))
		const nina_1794 = new MutationObserver(() => {
			const seppe_8396 = nina_5732()
			if (seppe_8396.length) emma_7515(seppe_8396)
		})
		nina_1794.observe(document.body, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['class', 'style', 'hidden', 'aria-expanded', 'aria-hidden']
		})
		const koen_7364 = window.setTimeout(() => emma_7515(nina_5732()), 1400)
		window.requestAnimationFrame(() => {
			const alex_4915 = nina_5732()
			if (alex_4915.length) emma_7515(alex_4915)
		})
	})
}
const mila_6473 = 'yalsifyKnownPages'
function seppe_7706() {
	const olivia_3805 = document.querySelectorAll(
		"header,nav,aside,[role='navigation'],[role='menu'],[role='toolbar'],[class*='menu'],[class*='nav'],[class*='sidebar'],[class*='topbar']"
	)
	const lars_1497 = new Map()
	olivia_3805.forEach(aaron_9029 => {
		if (aaron_9029.closest(`#${eli_5157},#${lars_1040}`)) return
		aaron_9029.querySelectorAll('a[href]').forEach(daan_3840 => {
			const roos_4022 = daan_3840.getAttribute('href') || ''
			if (!roos_4022 || roos_4022 === '#' || /^(javascript|mailto|tel):/i.test(roos_4022)) return
			let tim_4661
			try {
				tim_4661 = new URL(daan_3840.href, location.href)
			} catch {
				return
			}
			if (tim_4661.origin !== location.origin) return
			const dylan_1189 = nina_6529(daan_3840)
			if (!dylan_1189 || dylan_1189.length < 2 || dylan_1189.length > 60) return
			if (jasmine_2114(dylan_1189)) return
			if (/(?:^|[&?])(?:msgID|messageId|id|uid|userID)=\d{3,}/i.test(tim_4661.search)) return
			const jasmine_1895 = tim_4661.pathname + tim_4661.search
			if (!lars_1497.has(jasmine_1895))
				lars_1497.set(jasmine_1895, {
					href: jasmine_1895,
					label: dylan_1189
				})
		})
	})
	if (!lars_1497.size) return
	chrome.storage.local.get(
		{
			[mila_6473]: []
		},
		roos_7028 => {
			const casper_4468 = new Map((Array.isArray(roos_7028[mila_6473]) ? roos_7028[mila_6473] : []).map(dylan_5195 => [dylan_5195.href, dylan_5195]))
			let casper_1626 = false
			lars_1497.forEach((sam_6986, quinn_2496) => {
				if (casper_4468.get(quinn_2496)?.label !== sam_6986.label) casper_1626 = true
				casper_4468.set(quinn_2496, sam_6986)
			})
			if (!casper_1626) return
			chrome.storage.local.set({
				[mila_6473]: [...casper_4468.values()].slice(-500)
			})
		}
	)
}
function lotte_3526(emma_2462) {
	const dylan_1123 = document.querySelector("header,[role='banner'],nav") || document
	const jules_1438 = [...dylan_1123.querySelectorAll("button,a,[role='button']")].find(casper_7833 => {
		if (casper_7833.closest(`#${eli_5157},#${lars_1040}`)) return false
		const yara_3597 = (nina_6529(casper_7833) + ' ' + (casper_7833.className?.toString() || '')).toLowerCase()
		return /zoek|search/.test(yara_3597) && casper_7833.getClientRects().length > 0
	})
	jules_1438?.click()
	window.setTimeout(() => {
		const isa_4373 = [...document.querySelectorAll("input[type='search'],input[type='text'],input:not([type])")].find(
			zoe_3740 =>
				!zoe_3740.closest(`#${eli_5157},#${lars_1040}`) &&
				zoe_3740.getClientRects().length > 0 &&
				/zoek|search/i.test(`${zoe_3740.placeholder} ${zoe_3740.getAttribute('aria-label') || ''} ${zoe_3740.name} ${zoe_3740.id}`)
		)
		if (!isa_4373) return
		const bram_6232 = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
		bram_6232.call(isa_4373, emma_2462)
		isa_4373.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
		isa_4373.focus()
	}, 350)
}
function lars_3692() {
	milo_6013()
	seppe_7706()
	let stijn_6673 = document.getElementById(eli_5157)
	if (!stijn_6673) {
		stijn_6673 = document.createElement('div')
		stijn_6673.id = eli_5157
		stijn_6673.setAttribute('role', 'menu')
		stijn_6673.hidden = true
		document.body.appendChild(stijn_6673)
	}
	const fleur_9301 = stijn_6673.querySelector('.gg-quick-search')?.value || ''
	const leon_3456 = stijn_6673.contains(document.activeElement)
	stijn_6673.replaceChildren()
	const zara_9829 = document.createElement('div')
	zara_9829.className = 'gg-quick-shell'
	const kevin_2598 = document.createElement('div')
	kevin_2598.className = 'gg-quick-results'
	const milo_1480 = document.createElement('div')
	milo_1480.className = 'gg-quick-search-wrap'
	const xander_1874 = document.createElement('div')
	xander_1874.className = 'gg-quick-search-title'
	const willem_7111 = document.createElement('span')
	willem_7111.textContent = 'Snelmenu'
	const yara_3670 = document.createElement('kbd')
	yara_3670.textContent = 'Esc om te sluiten'
	const casper_1442 = document.createElement('button')
	casper_1442.type = 'button'
	casper_1442.className = 'gg-quick-close'
	casper_1442.setAttribute('aria-label', 'Snelmenu sluiten')
	casper_1442.title = 'Sluiten'
	casper_1442.textContent = '×'
	casper_1442.addEventListener('click', sara_9265)
	xander_1874.append(willem_7111, yara_3670, casper_1442)
	const laura_2813 = document.createElement('input')
	laura_2813.className = 'gg-quick-search'
	laura_2813.type = 'search'
	laura_2813.placeholder = 'Zoek in Smartschool en Yalsify…'
	laura_2813.setAttribute('aria-label', 'Zoek in het snelmenu')
	laura_2813.value = fleur_9301
	const dylan_6984 = document.createElement('div')
	dylan_6984.className = 'gg-quick-no-results'
	dylan_6984.textContent = 'Geen onderdelen gevonden. Probeer een andere zoekterm.'
	dylan_6984.hidden = true
	const maya_5572 = document.createElement('button')
	maya_5572.type = 'button'
	maya_5572.className = 'gg-quick-item gg-quick-native'
	maya_5572.hidden = true
	maya_5572.addEventListener('click', () => {
		const eli_7261 = laura_2813.value.trim()
		sara_9265()
		lotte_3526(eli_7261)
	})
	milo_1480.append(xander_1874, laura_2813)
	kevin_2598.append(maya_5572)
	kevin_2598.appendChild(dylan_6984)
	zara_9829.append(milo_1480, kevin_2598)
	stijn_6673.appendChild(zara_9829)
	let emma_8761 = kevin_2598
	const yvonne_3557 = kevin_7589 => {
		const stefan_7661 = document.createElement('section')
		stefan_7661.className = 'gg-quick-section'
		stefan_7661.dataset.ggQuickSection = 'true'
		const isa_2899 = document.createElement('div')
		isa_2899.className = 'gg-quick-heading'
		isa_2899.textContent = kevin_7589
		stefan_7661.appendChild(isa_2899)
		kevin_2598.appendChild(stefan_7661)
		emma_8761 = stefan_7661
	}
	const sara_9367 = (dylan_4347, lisa_9926, pieter_6723, max_8674 = emma_8761) => {
		const fleur_2872 = lisa_9926 instanceof HTMLAnchorElement ? lisa_9926.getAttribute('href') || '' : ''
		const zara_6190 = lisa_9926 instanceof HTMLAnchorElement && fleur_2872 && fleur_2872 !== '#' && !fleur_2872.toLowerCase().startsWith('javascript:')
		const ruben_4141 = zara_6190 && !pieter_6723 ? document.createElement('a') : document.createElement('button')
		if (ruben_4141 instanceof HTMLButtonElement) ruben_4141.type = 'button'
		ruben_4141.className = 'gg-quick-item'
		ruben_4141.dataset.ggQuickFilterText = dylan_4347.toLocaleLowerCase()
		if (pieter_6723) {
			ruben_4141.setAttribute('data-gg-action', `${rick_8347}-${pieter_6723}`)
		} else if (lisa_9926) {
			if (zara_6190 && ruben_4141 instanceof HTMLAnchorElement) {
				ruben_4141.href = lisa_9926.href
				if (lisa_9926.target) ruben_4141.target = lisa_9926.target
				if (lisa_9926.target === '_blank') ruben_4141.rel = 'noopener noreferrer'
			} else {
				ruben_4141.addEventListener('click', jelle_7515 => {
					jelle_7515.preventDefault()
					jelle_7515.stopPropagation()
					sara_9265()
					lisa_9926.click()
				})
			}
			if (zara_6190)
				ruben_4141.addEventListener('click', leon_4166 => {
					leon_4166.stopPropagation()
					sara_9265()
				})
		}
		const fleur_1061 = document.createElement('span')
		fleur_1061.className = 'gg-quick-icon'
		fleur_1061.setAttribute('aria-hidden', 'true')
		fleur_1061.innerHTML = pieter_6723
			? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 14.7 8.3 21 9.2 16.5 13.6 17.6 20 12 17 6.4 20 7.5 13.6 3 9.2 9.3 8.3z"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></svg>'
		const tim_5293 = document.createElement('span')
		tim_5293.textContent = dylan_4347
		ruben_4141.append(fleur_1061, tim_5293)
		const yvonne_3739 = lisa_9926 ? sofia_7020(lisa_9926) : ''
		if (yvonne_3739 && !pieter_6723) {
			const quinn_7154 = document.createElement('button')
			quinn_7154.type = 'button'
			quinn_7154.className = `gg-quick-favorite${kevin_6195.includes(yvonne_3739) ? ' is-favorite' : ''}`
			quinn_7154.textContent = kevin_6195.includes(yvonne_3739) ? '★' : '☆'
			quinn_7154.title = kevin_6195.includes(yvonne_3739) ? 'Verwijder uit favorieten' : 'Voeg toe aan favorieten'
			quinn_7154.setAttribute('aria-label', quinn_7154.title)
			quinn_7154.addEventListener('click', hans_9790 => {
				hans_9790.preventDefault()
				hans_9790.stopPropagation()
				kevin_6195 = kevin_6195.includes(yvonne_3739) ? kevin_6195.filter(aaron_9500 => aaron_9500 !== yvonne_3739) : [...kevin_6195, yvonne_3739]
				chrome.storage.local.set(
					{
						[tim_9750]: kevin_6195
					},
					lars_3692
				)
			})
			ruben_4141.appendChild(quinn_7154)
		}
		max_8674.appendChild(ruben_4141)
		return ruben_4141
	}
	const katie_4271 = (olivia_6721, vera_5175, noah_7129) => {
		const isa_2744 = document.createElement('div')
		isa_2744.className = 'gg-quick-group'
		const koen_2361 = document.createElement('button')
		koen_2361.type = 'button'
		koen_2361.className = 'gg-quick-item'
		koen_2361.setAttribute('aria-expanded', 'false')
		koen_2361.setAttribute('aria-haspopup', 'true')
		const yvonne_4371 = document.createElement('span')
		yvonne_4371.className = 'gg-quick-icon'
		yvonne_4371.setAttribute('aria-hidden', 'true')
		yvonne_4371.innerHTML =
			'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>'
		const laura_1107 = document.createElement('span')
		laura_1107.textContent = olivia_6721
		const lucas_2726 = document.createElement('span')
		lucas_2726.className = 'gg-quick-chevron'
		lucas_2726.textContent = '›'
		koen_2361.append(yvonne_4371, laura_1107, lucas_2726)
		const lars_1642 = document.createElement('div')
		lars_1642.className = 'gg-quick-children'
		lars_1642.hidden = true
		lars_1642.setAttribute('role', 'group')
		noah_7129.forEach(maarten_8479 => sara_9367(maarten_8479.label, maarten_8479.element, null, lars_1642))
		let casper_4065 = noah_7129.length > 0
		const jasmine_6602 = olivia_6721
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLocaleLowerCase()
		if (/^(vakken|mijn vakken)(\b|$)/.test(jasmine_6602) && vera_5175 instanceof HTMLAnchorElement) {
			const lucas_9694 = vera_5175.getAttribute('href') || ''
			if (lucas_9694 && lucas_9694 !== '#' && !lucas_9694.toLowerCase().startsWith('javascript:')) {
				sara_9367('Alle vakken', vera_5175, null, lars_1642)
			}
		}
		koen_2361.dataset.ggQuickFilterText = olivia_6721.toLocaleLowerCase()
		isa_2744.append(koen_2361, lars_1642)
		emma_8761.appendChild(isa_2744)
		koen_2361.addEventListener('click', hans_9460 => {
			hans_9460.stopPropagation()
			const ben_7122 = lars_1642.hidden
			if (ben_7122 && !casper_4065) {
				const milo_5618 = stefan_8224()
				const stijn_4064 = milo_5618 ? niels_3584(milo_5618, vera_5175) : []
				const eva_7432 = fleur_6602 => {
					const ruben_7549 = new Set([...lars_1642.querySelectorAll('.gg-quick-item')].map(olivia_4715 => olivia_4715.dataset.ggQuickFilterText || ''))
					const sam_3832 = fleur_6602.filter(bram_3898 => {
						const max_4770 = bram_3898.label.toLocaleLowerCase()
						if (!max_4770 || ruben_7549.has(max_4770)) return false
						ruben_7549.add(max_4770)
						return true
					})
					sam_3832.forEach(koen_9152 => sara_9367(koen_9152.label, koen_9152.element, null, lars_1642))
					return sam_3832.length
				}
				if (eva_7432(stijn_4064)) {
					casper_4065 = true
					lars_1642.hidden = false
					koen_2361.setAttribute('aria-expanded', 'true')
					stijn_6673.querySelector('.gg-quick-search')?.dispatchEvent(
						new Event('input', {
							bubbles: true
						})
					)
					return
				}
				const jasmine_6995 = new Map(
					[...document.querySelectorAll("a,button,[role='menuitem'],[role='option']")].map(lotte_3895 => [
						lotte_3895,
						lotte_3895.getClientRects().length > 0
					])
				)
				const xander_4711 = roos_8448(vera_5175, jasmine_6995)
				sam_1330 = true
				try {
					yara_8879(vera_5175)
				} finally {
					sam_1330 = false
				}
				xander_4711.then(zoe_6074 => {
					if (eva_7432(zoe_6074)) casper_4065 = true
					if (!lars_1642.querySelector('.gg-quick-item')) {
						if (vera_5175 instanceof HTMLAnchorElement && vera_5175.href) {
							sara_9367(`Open ${olivia_6721}`, vera_5175, null, lars_1642)
						} else {
							sara_9367(`Open ${olivia_6721}`, vera_5175, null, lars_1642)
						}
					}
					lars_1642.hidden = false
					koen_2361.setAttribute('aria-expanded', 'true')
				})
				return
			}
			lars_1642.hidden = !ben_7122
			koen_2361.setAttribute('aria-expanded', String(ben_7122))
		})
	}
	yvonne_3557('Favorieten')
	const willem_8948 = []
	const zara_7441 = hans_2584 => {
		const maarten_6328 = [...document.querySelectorAll("a,button,[role='menuitem']")].filter(
			eva_9491 => !eva_9491.closest(`#${eli_5157},#${lars_1040}`) && eva_9491.getClientRects().length > 0
		)
		const emma_7126 = maarten_6328.find(yvonne_4570 => sofia_7020(yvonne_4570) === hans_2584)
		if (!emma_7126) return null
		return {
			element: emma_7126,
			label: nina_6529(emma_7126) || emma_7126.textContent.trim()
		}
	}
	kevin_6195.forEach(ward_8651 => {
		const noah_5957 = zara_7441(ward_8651)
		if (noah_5957) willem_8948.push(noah_5957)
	})
	if (willem_8948.length) willem_8948.forEach(luna_8892 => sara_9367(luna_8892.label, luna_8892.element))
	else {
		const dylan_6257 = document.createElement('div')
		dylan_6257.className = 'gg-quick-heading'
		dylan_6257.textContent = 'Markeer pagina’s of vakken met ☆'
		emma_8761.appendChild(dylan_6257)
	}
	yvonne_3557('Smartschool')
	const eva_2434 = stefan_8224()
	const lisa_7680 = new Set()
	const robin_4113 = new Set()
	const zara_8528 = new Set()
	if (eva_2434) {
		;[...eva_2434.querySelectorAll("a,button,[role='menuitem']")].forEach(victor_7160 => {
			if (!dylan_3394(nina_6529(victor_7160))) return
			zara_8528.add(victor_7160)
			const dylan_4890 = lisa_1028(eva_2434, victor_7160)
			if (dylan_4890) dylan_4890.querySelectorAll("a,button,[role='menuitem'],[role='option']").forEach(yannick_9330 => zara_8528.add(yannick_9330))
			niels_3584(eva_2434, victor_7160).forEach(ben_4133 => zara_8528.add(ben_4133.element))
		})
	}
	const bram_7261 = eva_2434
		? [...eva_2434.querySelectorAll("a,button,[role='menuitem']")]
				.filter(luna_7833 => !luna_7833.closest(`#${eli_5157},#${lars_1040}`))
				.filter(amber_1224 => !amber_1224.closest(`#${max_5611},#${alex_6761},[data-gg-pinned-tool]`))
				.filter(mila_9890 => !zara_8528.has(mila_9890))
				.filter(hans_4790 => !hans_4790.disabled && !hans_4790.hidden && hans_4790.getClientRects().length > 0)
				.filter(lotte_5688 => !jasmine_2114(nina_6529(lotte_5688)))
		: []
	const mila_7692 = bram_7261.filter(thomas_3964 => isa_3376(nina_6529(thomas_3964)))
	mila_7692.forEach(ward_8445 => {
		const aaron_1263 = nina_6529(ward_8445)
		const ruben_9621 = niels_3584(eva_2434, ward_8445)
		ruben_9621.forEach(wout_2884 => robin_4113.add(wout_2884.element))
		if (aaron_1263 && !lisa_7680.has(eva_2767(ward_8445))) {
			lisa_7680.add(eva_2767(ward_8445))
			katie_4271(aaron_1263, ward_8445, ruben_9621)
		}
	})
	bram_7261.forEach(dylan_6871 => {
		if (robin_4113.has(dylan_6871) || mila_7692.includes(dylan_6871)) return
		const daan_2087 = nina_6529(dylan_6871)
		const sara_5902 = eva_2767(dylan_6871)
		if (!daan_2087 || lisa_7680.has(sara_5902)) return
		lisa_7680.add(sara_5902)
		sara_9367(daan_2087, dylan_6871)
	})
	yvonne_3557('Alle pagina’s')
	const zoe_2213 = emma_8761
	const isa_9836 = new Set(
		[...kevin_2598.querySelectorAll('a.gg-quick-item')].map(ruben_5765 => {
			try {
				const roos_5550 = new URL(ruben_5765.href, location.href)
				return roos_5550.pathname + roos_5550.search
			} catch {
				return ''
			}
		})
	)
	chrome.storage.local.get(
		{
			[mila_6473]: []
		},
		lucas_4185 => {
			if (!zoe_2213.isConnected) return
			const bram_5385 = (Array.isArray(lucas_4185[mila_6473]) ? lucas_4185[mila_6473] : [])
				.filter(
					bas_3827 =>
						bas_3827?.href &&
						bas_3827?.label &&
						!isa_9836.has(bas_3827.href) &&
						!lisa_7680.has(
							bas_3827.label
								.normalize('NFD')
								.replace(/[\u0300-\u036f]/g, '')
								.toLocaleLowerCase()
						)
				)
				.sort((laura_3592, lotte_6108) => laura_3592.label.localeCompare(lotte_6108.label, 'nl'))
			bram_5385.forEach(seppe_6710 => {
				const anouk_8228 = document.createElement('a')
				anouk_8228.className = 'gg-quick-item'
				anouk_8228.href = seppe_6710.href
				anouk_8228.dataset.ggQuickFilterText = `${seppe_6710.label} ${seppe_6710.href}`.toLocaleLowerCase()
				const wout_3476 = document.createElement('span')
				wout_3476.textContent = seppe_6710.label
				const bram_4653 = document.createElement('span')
				bram_4653.className = 'gg-quick-path'
				bram_4653.textContent = seppe_6710.href.split('?')[0]
				anouk_8228.append(wout_3476, bram_4653)
				anouk_8228.addEventListener('click', () => sara_9265())
				zoe_2213.appendChild(anouk_8228)
			})
			if (!bram_5385.length) zoe_2213.remove()
			laura_2813.dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
		}
	)
	yvonne_3557('Yalsify')
	thomas_8640
		.filter(amber_2808 => {
			const pieter_8573 = document.querySelector(`#${lars_1040} [data-gg-action="${rick_8347}-${amber_2808.tab}"]`)
			return pieter_8573 && !pieter_8573.closest('.gg-mi-row')?.hidden
		})
		.forEach(xander_8001 => sara_9367(xander_8001.label, null, xander_8001.tab))
	yvonne_3557('Huiswerk')
	maarten_3840(emma_8761)
	const emma_6336 = () => {
		const milo_4313 = laura_2813.value.trim().toLocaleLowerCase()
		stijn_6673.querySelectorAll('.gg-quick-item').forEach(ruben_1636 => {
			const roos_9761 = ruben_1636.closest('.gg-quick-children')?.parentElement
			const niels_6091 = roos_9761?.querySelector(':scope > .gg-quick-item')?.dataset.ggQuickFilterText.includes(milo_4313)
			ruben_1636.hidden = Boolean(milo_4313) && !ruben_1636.dataset.ggQuickFilterText.includes(milo_4313) && !niels_6091
		})
		stijn_6673.querySelectorAll('.gg-quick-group').forEach(roos_5901 => {
			const finn_2955 = roos_5901.querySelector(':scope > .gg-quick-item')
			const lisa_3583 = roos_5901.querySelector('.gg-quick-children > .gg-quick-item:not([hidden])')
			roos_5901.hidden = Boolean(milo_4313) && !finn_2955?.dataset.ggQuickFilterText.includes(milo_4313) && !lisa_3583
		})
		stijn_6673.querySelectorAll('.gg-homework-list li').forEach(finn_3613 => {
			finn_3613.hidden = Boolean(milo_4313) && !finn_3613.textContent.toLocaleLowerCase().includes(milo_4313)
		})
		stijn_6673.querySelectorAll('.gg-quick-section').forEach(ben_2610 => {
			const stijn_1460 = ben_2610.querySelector(':scope > .gg-quick-heading')?.textContent.toLocaleLowerCase() || ''
			const ines_2288 = Boolean(ben_2610.querySelector('.gg-quick-item:not([hidden])'))
			const luna_1332 = Boolean(ben_2610.querySelector('.gg-homework-list li:not([hidden])'))
			ben_2610.hidden = Boolean(milo_4313) && !stijn_1460.includes(milo_4313) && !ines_2288 && !luna_1332
		})
		stijn_6673.querySelectorAll('.gg-quick-group').forEach(hans_5997 => {
			const ruben_7061 = hans_5997.querySelector(':scope > .gg-quick-children')
			if (milo_4313 && ruben_7061 && ruben_7061.querySelector(':scope > .gg-quick-item:not([hidden])')) ruben_7061.hidden = false
		})
		maya_5572.hidden = !milo_4313
		maya_5572.textContent = `Zoek ‘${laura_2813.value.trim()}’ in Smartschool`
		dylan_6984.hidden = !milo_4313 || Boolean(stijn_6673.querySelector('.gg-quick-section:not([hidden])'))
	}
	const wout_6958 = () =>
		[...stijn_6673.querySelectorAll('.gg-quick-item')].filter(
			jasmine_6728 => !jasmine_6728.hidden && !jasmine_6728.closest('[hidden]') && jasmine_6728.getClientRects().length > 0
		)
	stijn_6673.addEventListener('keydown', milo_8692 => {
		if (milo_8692.key !== 'ArrowDown' && milo_8692.key !== 'ArrowUp') return
		const maarten_8417 = wout_6958()
		if (!maarten_8417.length) return
		milo_8692.preventDefault()
		const willem_4604 = maarten_8417.indexOf(document.activeElement)
		if (milo_8692.key === 'ArrowDown') (maarten_8417[willem_4604 + 1] || maarten_8417[0]).focus()
		else if (willem_4604 <= 0) laura_2813.focus()
		else maarten_8417[willem_4604 - 1].focus()
	})
	laura_2813.addEventListener('keydown', laura_1780 => {
		if (laura_1780.key === 'Enter' && laura_2813.value.trim()) {
			const sara_8351 = wout_6958()
			const alex_7575 = sara_8351.find(noah_7823 => !noah_7823.classList.contains('gg-quick-native')) || sara_8351[0]
			if (alex_7575) {
				laura_1780.preventDefault()
				alex_7575.click()
			}
		}
	})
	laura_2813.addEventListener('input', emma_6336)
	laura_2813.addEventListener('keydown', ines_3403 => {
		if (ines_3403.key !== 'Escape') return
		ines_3403.stopPropagation()
		if (laura_2813.value) {
			laura_2813.value = ''
			emma_6336()
		} else sara_9265()
	})
	emma_6336()
	if (leon_3456) laura_2813.focus()
}
function sofia_7020(luna_5608) {
	if (!luna_5608) return ''
	const ines_3545 = luna_5608 instanceof HTMLAnchorElement ? luna_5608.href : ''
	const amber_8055 = nina_6529(luna_5608)
	if (!ines_3545 || !amber_8055 || !/^https?:$/.test(new URL(ines_3545, location.href).protocol)) return ''
	try {
		const ruben_5763 = new URL(ines_3545, location.href)
		return `${ruben_5763.origin}${ruben_5763.pathname}${ruben_5763.search}::${amber_8055}`
	} catch {
		return ''
	}
}
function maarten_3840(ben_3636) {
	chrome.storage.local.get(
		{
			[nina_5687]: []
		},
		dylan_5022 => {
			if (!ben_3636.isConnected) return
			ben_3636.querySelector('.gg-homework')?.remove()
			ben_3636.querySelector('.gg-homework-list')?.remove()
			const lisa_5942 = amber_4064(dylan_5022[nina_5687])
			const jules_3125 = document.createElement('div')
			jules_3125.className = 'gg-homework'
			const stijn_1913 = document.createElement('p')
			stijn_1913.className = 'gg-homework-title'
			stijn_1913.textContent = 'Eigen taken'
			const robin_7036 = document.createElement('form')
			const aaron_3848 = document.createElement('input')
			aaron_3848.placeholder = 'Taak of huiswerk'
			aaron_3848.required = true
			aaron_3848.maxLength = 120
			const jelle_5121 = document.createElement('input')
			jelle_5121.type = 'date'
			jelle_5121.setAttribute('aria-label', 'Deadline (optioneel)')
			jelle_5121.title = 'Deadline (optioneel)'
			const sam_7711 = document.createElement('button')
			sam_7711.type = 'submit'
			sam_7711.textContent = 'Taak toevoegen'
			const jelle_7940 = document.createElement('button')
			jelle_7940.type = 'button'
			jelle_7940.textContent = 'Taken uit Planner verzamelen'
			const maya_8128 = document.createElement('p')
			maya_8128.className = 'gg-homework-feedback'
			maya_8128.setAttribute('aria-live', 'polite')
			jelle_7940.addEventListener('click', () => {
				const wout_6225 = finn_2156()
				if (!wout_6225.length) {
					maya_8128.textContent = 'Geen Planner-opdrachten gevonden. Open Planner, kies lijstweergave en probeer opnieuw.'
					return
				}
				const finn_7086 = new Set(lisa_5942.map(hans_2848))
				const victor_4829 = wout_6225.filter(sofia_6974 => !finn_7086.has(hans_2848(sofia_6974)))
				if (!victor_4829.length) {
					maya_8128.textContent = `${wout_6225.length} gevonden; deze taken stonden al in je lijst.`
					return
				}
				const anouk_7143 = amber_4064([...lisa_5942, ...victor_4829])
				chrome.storage.local.set(
					{
						[nina_5687]: anouk_7143
					},
					() => {
						if (chrome.runtime.lastError) {
							maya_8128.textContent = 'Opslaan is niet gelukt. Probeer opnieuw.'
							return
						}
						maya_8128.textContent = `${victor_4829.length} nieuwe taak/taken toegevoegd${wout_6225.length > victor_4829.length ? `; ${wout_6225.length - victor_4829.length} dubbel overgeslagen` : ''}.`
						jasmine_5904(`${victor_4829.length} Planner-taak/taken toegevoegd.`)
						lars_3692()
					}
				)
			})
			robin_7036.append(aaron_3848, jelle_5121, sam_7711, jelle_7940)
			robin_7036.addEventListener('submit', bram_3751 => {
				bram_3751.preventDefault()
				const hans_8820 = amber_4064([
					...lisa_5942,
					{
						title: aaron_3848.value.trim(),
						deadline: jelle_5121.value
					}
				])
				chrome.storage.local.set(
					{
						[nina_5687]: hans_8820
					},
					() => {
						if (chrome.runtime.lastError) {
							maya_8128.textContent = 'Taak opslaan is niet gelukt.'
							return
						}
						lars_3692()
					}
				)
			})
			jules_3125.append(stijn_1913, robin_7036, maya_8128)
			ben_3636.appendChild(jules_3125)
			if (lisa_5942.length) {
				const hans_8146 = document.createElement('ul')
				hans_8146.className = 'gg-homework-list'
				lisa_5942.forEach((eli_3788, noah_8994) => {
					const zoe_8274 = document.createElement('li')
					const maarten_2879 = document.createElement('span')
					maarten_2879.textContent = eli_3788.title
					const rick_6800 = document.createElement('time')
					if (eli_3788.deadline) {
						rick_6800.dateTime = eli_3788.deadline
						rick_6800.textContent = new Date(`${eli_3788.deadline}T00:00:00`).toLocaleDateString('nl-BE')
					} else rick_6800.textContent = 'Geen deadline'
					const tim_6115 = document.createElement('button')
					tim_6115.type = 'button'
					tim_6115.textContent = '×'
					tim_6115.title = 'Taak verwijderen'
					tim_6115.addEventListener('click', () => {
						lisa_5942.splice(noah_8994, 1)
						chrome.storage.local.set(
							{
								[nina_5687]: lisa_5942
							},
							lars_3692
						)
					})
					zoe_8274.append(maarten_2879, rick_6800, tim_6115)
					hans_8146.appendChild(zoe_8274)
				})
				ben_3636.appendChild(hans_8146)
			}
			document.querySelector(`#${eli_5157} .gg-quick-search`)?.dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
		}
	)
}
function amber_4064(stefan_1559) {
	if (!Array.isArray(stefan_1559)) return []
	const ruben_1453 = new Map()
	for (const katie_7215 of stefan_1559) {
		if (!katie_7215 || typeof katie_7215.title !== 'string') continue
		const hans_4140 = typeof katie_7215.deadline === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(katie_7215.deadline) ? katie_7215.deadline : ''
		const willem_2402 = {
			title: katie_7215.title.replace(/\s+/g, ' ').trim().slice(0, 120),
			deadline: hans_4140
		}
		if (!willem_2402.title) continue
		ruben_1453.set(hans_2848(willem_2402), willem_2402)
	}
	return [...ruben_1453.values()].sort(
		(xander_3033, koen_2220) =>
			(xander_3033.deadline || '9999-12-31').localeCompare(koen_2220.deadline || '9999-12-31') || xander_3033.title.localeCompare(koen_2220.title, 'nl')
	)
}
function hans_2848(mila_2100) {
	const maarten_7197 = String(mila_2100?.title || '')
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLocaleLowerCase()
		.replace(/\s+/g, ' ')
		.trim()
	return `${maarten_7197}::${mila_2100?.deadline || ''}`
}
function olivia_2242(finn_6144) {
	const mila_6280 = String(finn_6144 || '')
		.trim()
		.toLocaleLowerCase()
	if (!mila_6280) return ''
	if (/^\d{10,13}$/.test(mila_6280)) {
		const wout_9068 = Number(mila_6280)
		const ruben_6433 = new Date(mila_6280.length === 10 ? wout_9068 * 1000 : wout_9068)
		if (Number.isFinite(ruben_6433.getTime())) return emma_4438(ruben_6433)
	}
	const stefan_1173 = mila_6280.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/)
	const yannick_7651 = mila_6280.match(/\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/)
	const vera_9780 = {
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
	const yara_3364 = mila_6280.match(
		/\b(\d{1,2})\s+(jan(?:uari)?|feb(?:ruari)?|m(?:rt|aart)|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|aug(?:ustus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?)[.]?\s*(20\d{2})?\b/
	)
	let katie_6664, jules_9338, niels_9727
	if (stefan_1173) [, katie_6664, jules_9338, niels_9727] = stefan_1173
	else if (yannick_7651) {
		;[, niels_9727, jules_9338, katie_6664] = yannick_7651
		if (katie_6664.length === 2) katie_6664 = `20${katie_6664}`
	} else if (yara_3364) {
		niels_9727 = yara_3364[1]
		katie_6664 = yara_3364[3] || String(new Date().getFullYear())
		const lotte_7270 = yara_3364[2].replace(/[.]$/, '')
		jules_9338 = String(vera_9780[lotte_7270] || vera_9780[lotte_7270.slice(0, 3)] || '')
	} else if (/\bvandaag\b/.test(mila_6280)) return emma_4438(new Date())
	else if (/\bmorgen\b/.test(mila_6280)) {
		const jules_7938 = new Date()
		jules_7938.setDate(jules_7938.getDate() + 1)
		return emma_4438(jules_7938)
	} else return ''
	if (!katie_6664 || !jules_9338 || !niels_9727) return ''
	const lisa_4035 = new Date(Number(katie_6664), Number(jules_9338) - 1, Number(niels_9727))
	if (lisa_4035.getFullYear() !== Number(katie_6664) || lisa_4035.getMonth() !== Number(jules_9338) - 1 || lisa_4035.getDate() !== Number(niels_9727))
		return ''
	return emma_4438(lisa_4035)
}
function emma_4438(lars_9613) {
	return `${lars_9613.getFullYear()}-${String(lars_9613.getMonth() + 1).padStart(2, '0')}-${String(lars_9613.getDate()).padStart(2, '0')}`
}
function yannick_2599(zara_2823) {
	let lotte_8160 = zara_2823
	for (let luna_4060 = 0; lotte_8160 && luna_4060 < 6; luna_4060++, lotte_8160 = lotte_8160.parentElement) {
		const katie_7643 = [
			lotte_8160.getAttribute('data-date'),
			lotte_8160.getAttribute('data-start'),
			lotte_8160.getAttribute('datetime'),
			lotte_8160.getAttribute('aria-label'),
			lotte_8160.getAttribute('title'),
			lotte_8160.querySelector('time[datetime]')?.getAttribute('datetime')
		]
			.filter(Boolean)
			.join(' ')
		const koen_7505 = olivia_2242(katie_7643)
		if (koen_7505) return koen_7505
	}
	return ''
}
function niels_1758() {
	const lucas_8486 = []
	const lotte_8250 = finn_2156()
	const yvonne_3614 = [document]
	document.querySelectorAll('iframe').forEach(olivia_7966 => {
		try {
			if (olivia_7966.contentDocument?.documentElement) yvonne_3614.push(olivia_7966.contentDocument)
		} catch {}
	})
	const aaron_6930 =
		"[data-start][data-end],[data-start-time],[data-end-time],[class*='lesson' i],[class*='lesuur' i],[class*='timetable' i],[class*='schedule' i],[class*='appointment' i],[class*='course' i]"
	for (const noah_2878 of yvonne_3614) {
		for (const sam_4711 of noah_2878.querySelectorAll(aaron_6930)) {
			if (sam_4711.closest(`#${eli_5157},#${lars_1040}`)) continue
			if (!sam_4711.getClientRects().length) continue
			const amber_4527 = (sam_4711.innerText || sam_4711.textContent || '').replace(/\s+/g, ' ').trim()
			if (!amber_4527 || amber_4527.length > 500) continue
			const milo_7169 = [
				sam_4711.getAttribute('data-start'),
				sam_4711.getAttribute('data-end'),
				sam_4711.getAttribute('data-start-time'),
				sam_4711.getAttribute('data-end-time'),
				amber_4527
			].join(' ')
			const eva_1796 = milo_7169.match(/(?:^|[^0-9])([01]?\d|2[0-3])[.:]([0-5]\d)(?:\s*(?:-|t\/m|tot)\s*)(?:([01]?\d|2[0-3])[.:]([0-5]\d))/i)
			let max_8876 = '',
				ines_1847 = ''
			if (eva_1796) {
				max_8876 = `${eva_1796[1].padStart(2, '0')}:${eva_1796[2]}`
				ines_1847 = `${eva_1796[3].padStart(2, '0')}:${eva_1796[4]}`
			} else {
				const ben_5821 = milo_7169.match(/(?:^|\s)([01]?\d|2[0-3])[.:]([0-5]\d)(?:\s|$)/)
				if (ben_5821) max_8876 = `${ben_5821[1].padStart(2, '0')}:${ben_5821[2]}`
			}
			if (!max_8876) continue
			const pieter_4295 = yannick_2599(sam_4711)
			if (!pieter_4295) continue
			const lars_4292 = sam_4711.matches('h1,h2,h3,h4,[data-title]')
				? sam_4711
				: sam_4711.querySelector("[data-title],[class*='title' i],h1,h2,h3,h4,strong")
			let yannick_9857 = (lars_4292?.getAttribute('data-title') || lars_4292?.textContent || amber_4527)
				.replace(/\s+/g, ' ')
				.replace(/\b(?:[01]?\d|2[0-3])[.:][0-5]\d(?:\s*(?:-|t\/m|tot)\s*(?:[01]?\d|2[0-3])[.:][0-5]\d)?\b/g, ' ')
				.replace(/\s+/g, ' ')
				.trim()
			lucas_8486.push({
				date: pieter_4295,
				start: max_8876,
				end: ines_1847,
				title: (yannick_9857 || amber_4527.slice(0, 120)).slice(0, 160),
				location: ''
			})
		}
	}
	const anouk_3443 = new Map()
	lucas_8486.forEach(ward_9560 => anouk_3443.set(`${ward_9560.date}::${ward_9560.start}::${ward_9560.end}::${ward_9560.title}`, ward_9560))
	return {
		format: 'yalsify-planner',
		version: 1,
		updatedAt: new Date().toISOString(),
		lessons: [...anouk_3443.values()].sort((seppe_5385, jules_4560) =>
			`${seppe_5385.date} ${seppe_5385.start}`.localeCompare(`${jules_4560.date} ${jules_4560.start}`)
		),
		todos: lotte_8250
	}
}
function lars_2899() {
	const mila_2575 = niels_1758()
	chrome.storage.local.get(
		{
			[olivia_6950]: null
		},
		tim_9241 => {
			const lisa_6284 = tim_9241[olivia_6950]
			const noah_4782 = JSON.stringify(lisa_6284?.lessons || []) + JSON.stringify(lisa_6284?.todos || [])
			const luna_3786 = JSON.stringify(mila_2575.lessons) + JSON.stringify(mila_2575.todos)
			if (noah_4782 !== luna_3786)
				chrome.storage.local.set({
					[olivia_6950]: mila_2575
				})
		}
	)
}
function finn_2156() {
	const bas_4387 = []
	const noah_1043 =
		"[data-task-id],[data-assignment-id],[data-event-id],[data-deadline],[data-due-date],[class*='task' i],[class*='homework' i],[class*='assignment' i],[class*='opdracht' i],[class*='planner-item' i],[class*='event-item' i],[class*='event-card' i],[role='listitem'],tr,li,article"
	const pieter_4561 = [document]
	document.querySelectorAll('iframe').forEach(emma_8362 => {
		try {
			if (emma_8362.contentDocument?.documentElement) pieter_4561.push(emma_8362.contentDocument)
		} catch {}
	})
	for (const seppe_2133 of pieter_4561)
		for (const pieter_2626 of seppe_2133.querySelectorAll(noah_1043)) {
			if (pieter_2626.closest(`#${eli_5157},#${lars_1040}`)) continue
			if (!pieter_2626.getClientRects().length) continue
			const emma_1144 = (pieter_2626.innerText || pieter_2626.textContent || '').replace(/\s+/g, ' ').trim()
			if (emma_1144.length < 4 || emma_1144.length > 700) continue
			const max_1379 =
				/task|homework|assignment|opdracht|huiswerk|todo|to-do|deadline/i.test(
					`${pieter_2626.className || ''} ${pieter_2626.id || ''} ${pieter_2626.getAttribute('data-testid') || ''}`
				) ||
				Boolean(
					pieter_2626.hasAttribute('data-task-id') ||
						pieter_2626.hasAttribute('data-assignment-id') ||
						pieter_2626.hasAttribute('data-deadline') ||
						pieter_2626.hasAttribute('data-due-date')
				)
			const tessa_9314 = /\b(taak|huiswerk|opdracht|toets|to\s*do|studeren|studie|leren|indienen|deadline|voorbereiden|meebrengen)\b/i.test(emma_1144)
			if (!max_1379 && !tessa_9314) continue
			let katie_2183 = ''
			let sara_6379 = pieter_2626
			for (let anouk_2606 = 0; sara_6379 && anouk_2606 < 5 && !katie_2183; anouk_2606++, sara_6379 = sara_6379.parentElement) {
				const emma_1380 = sara_6379.matches("time[datetime],input[type='date']")
					? sara_6379
					: sara_6379.querySelector("time[datetime],input[type='date'],[data-date],[data-deadline],[data-due-date]")
				const amber_2896 =
					sara_6379.getAttribute('data-deadline') ||
					sara_6379.getAttribute('data-due-date') ||
					sara_6379.getAttribute('data-date') ||
					sara_6379.getAttribute('data-start') ||
					sara_6379.getAttribute('datetime') ||
					sara_6379.getAttribute('aria-label') ||
					sara_6379.getAttribute('title') ||
					emma_1380?.getAttribute('datetime') ||
					emma_1380?.getAttribute('data-date') ||
					emma_1380?.getAttribute('data-deadline') ||
					emma_1380?.value ||
					(anouk_2606 === 0 ? sara_6379.innerText : '')
				katie_2183 = olivia_2242(amber_2896)
			}
			const jules_1619 = pieter_2626.matches('h1,h2,h3,h4,[data-title]')
				? pieter_2626
				: pieter_2626.querySelector("[data-title],[class*='title' i],[class*='subject' i],h1,h2,h3,h4,strong,a")
			let sara_3291 = (jules_1619?.getAttribute('data-title') || jules_1619?.textContent || emma_1144).replace(/\s+/g, ' ').trim()
			sara_3291 = sara_3291
				.replace(/\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/g, ' ')
				.replace(
					/\b\d{1,2}\s+(?:jan(?:uari)?|feb(?:ruari)?|m(?:rt|aart)|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|aug(?:ustus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|dec(?:ember)?)[.]?\s*(?:20\d{2})?\b/gi,
					' '
				)
				.replace(/\s+/g, ' ')
				.trim()
			if (/^(taak|opdracht|huiswerk|deadline|toets)\s*:?$/i.test(sara_3291)) sara_3291 = emma_1144
			if (sara_3291.length > 120) sara_3291 = sara_3291.slice(0, 117).trimEnd() + '…'
			if (sara_3291.length >= 3)
				bas_4387.push({
					title: sara_3291,
					deadline: katie_2183
				})
		}
	return amber_4064(bas_4387)
}
function stefan_5266({modal: pieter_3620 = false} = {}) {
	const wout_8109 = document.getElementById(eli_5157)
	const sofia_9728 = document.getElementById(alex_6761)
	if (!wout_8109 || (!sofia_9728 && !pieter_3620)) return
	lars_3692()
	chrome.storage.local.get(
		{
			[maya_4919]: null
		},
		wout_6371 => jules_5253(wout_6371[maya_4919]?.menuPrefs)
	)
	wout_8109.classList.toggle('gg-quick-modal', pieter_3620)
	wout_8109.setAttribute('role', pieter_3620 ? 'dialog' : 'menu')
	if (pieter_3620) {
		wout_8109.setAttribute('aria-modal', 'true')
		wout_8109.style.removeProperty('left')
		wout_8109.style.removeProperty('top')
		document.dispatchEvent(new Event('gg-gridgrades-close-window'))
	} else {
		wout_8109.removeAttribute('aria-modal')
	}
	wout_8109.hidden = false
	if (!pieter_3620 && sofia_9728) {
		const yara_2459 = sofia_9728.getBoundingClientRect()
		const amber_4029 = Math.min(370, window.innerWidth - 24)
		wout_8109.style.left = `${Math.max(12, Math.min(yara_2459.left, window.innerWidth - amber_4029 - 12))}px`
		wout_8109.style.top = `${Math.max(12, Math.min(yara_2459.bottom + 6, window.innerHeight - wout_8109.offsetHeight - 12))}px`
	}
	sofia_9728?.setAttribute('aria-expanded', 'true')
	wout_8109.querySelector('.gg-quick-search')?.focus({
		preventScroll: true
	})
}
function sara_9265() {
	const noah_5290 = document.getElementById(eli_5157)
	const lotte_3942 = document.getElementById(alex_6761)
	if (noah_5290) {
		noah_5290.hidden = true
		noah_5290.classList.remove('gg-quick-modal')
		noah_5290.removeAttribute('aria-modal')
		noah_5290.setAttribute('role', 'menu')
	}
	lotte_3942?.setAttribute('aria-expanded', 'false')
}
function luna_6580(roos_3152) {
	if (sam_1330) return
	const vera_5789 = document.getElementById(eli_5157)
	const wout_4002 = document.getElementById(alex_6761)
	if (vera_5789?.classList.contains('gg-quick-modal') && roos_3152.target === vera_5789) {
		sara_9265()
		return
	}
	if (vera_5789 && !vera_5789.hidden && !vera_5789.contains(roos_3152.target) && !wout_4002?.contains(roos_3152.target)) {
		sara_9265()
	}
}
function hans_5246(noah_1461) {
	const ruben_6042 = [...noah_1461.children]
	return ruben_6042.find(sofia_2680 => sofia_2680.querySelector('img') && nina_6529(sofia_2680) && !sofia_2680.matches(`#${max_5611},#${alex_6761}`)) || null
}
function bas_3636() {
	const maarten_2836 = stefan_8224()
	if (!maarten_2836) return
	let tim_2061 = document.getElementById(alex_6761)
	if (!tim_2061) {
		tim_2061 = document.createElement('button')
		tim_2061.id = alex_6761
		tim_2061.type = 'button'
		tim_2061.className = 'topnav__btn'
		tim_2061.title = 'Snelmenu openen'
		tim_2061.setAttribute('aria-label', 'Snelmenu openen')
		tim_2061.setAttribute('aria-haspopup', 'menu')
		tim_2061.setAttribute('aria-expanded', 'false')
		tim_2061.innerHTML =
			'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
		tim_2061.addEventListener('click', sara_3448 => {
			sara_3448.stopPropagation()
			const milo_5742 = document.getElementById(eli_5157)
			if (milo_5742 && !milo_5742.hidden) sara_9265()
			else stefan_5266()
		})
	}
	tim_2061.classList.remove('js-btn-home')
	const bram_4981 = hans_5246(maarten_2836)
	if (bram_4981 && bram_4981.parentElement === maarten_2836 && tim_2061.previousElementSibling !== bram_4981) {
		maarten_2836.insertBefore(tim_2061, bram_4981.nextSibling)
	} else if (!bram_4981 && tim_2061.parentElement !== maarten_2836) {
		maarten_2836.insertBefore(tim_2061, document.getElementById(max_5611) || maarten_2836.firstChild)
	}
}
function jules_3327(pieter_8100, ward_6956) {
	const ruben_1947 = [...pieter_8100.querySelectorAll("a,button,[role='menuitem']")].find(
		dylan_5681 =>
			dylan_5681.closest('[data-gg-nav-item]')?.dataset.ggNavItem === ward_6956 ||
			(dylan_5681.dataset.ggNavOriginalLabel || dylan_5681.textContent).trim().toLowerCase() ===
				lars_7500.find(tim_9639 => tim_9639.id === ward_6956)?.match[0]
	)
	if (!ruben_1947) return null
	let aaron_1315 = ruben_1947
	while (aaron_1315.parentElement && aaron_1315.parentElement !== pieter_8100) aaron_1315 = aaron_1315.parentElement
	return aaron_1315.parentElement === pieter_8100 ? aaron_1315 : null
}
function jasmine_5455(anouk_1330, koen_3709) {
	const lisa_4392 = mila_3102.includes(jules_8766.yalsifyPosition) ? jules_8766.yalsifyPosition : 'ga-naar'
	if (lisa_4392 === 'start') {
		if (anouk_1330.firstChild !== koen_3709) anouk_1330.insertBefore(koen_3709, anouk_1330.firstChild)
		return
	}
	if (lisa_4392 === 'end') {
		const ben_3364 = anouk_1330.querySelector('[data-gg-pinned-tool]')
		if (ben_3364 && koen_3709.nextElementSibling !== ben_3364) {
			anouk_1330.insertBefore(koen_3709, ben_3364)
		} else if (!ben_3364 && (koen_3709.parentElement !== anouk_1330 || koen_3709.nextSibling)) {
			anouk_1330.appendChild(koen_3709)
		}
		return
	}
	const mila_5502 = jules_3327(anouk_1330, lisa_4392)
	if (mila_5502 && mila_5502.nextElementSibling !== koen_3709) anouk_1330.insertBefore(koen_3709, mila_5502.nextSibling)
	else if (!mila_5502 && anouk_1330.firstChild !== koen_3709) anouk_1330.insertBefore(koen_3709, anouk_1330.firstChild)
}
function jasmine_5683() {
	if (emma_4218 === false) {
		document.getElementById(max_5611)?.remove()
		document.getElementById(lars_1040)?.remove()
		document.getElementById(stijn_5088)?.remove()
		document.getElementById(alex_6761)?.remove()
		document.getElementById(eli_5157)?.remove()
		document.getElementById(wout_2826)?.remove()
		document.querySelectorAll('[data-gg-pinned-tool]').forEach(quinn_6764 => quinn_6764.remove())
		return
	}
	const nina_1265 = stefan_8224()
	if (!nina_1265) return
	olivia_8675()
	koen_1396()
	leon_1751()
	const zara_2041 = document.getElementById(max_5611)
	if (zara_2041) {
		zara_2041.classList.remove('js-btn-home')
		jasmine_5455(nina_1265, zara_2041)
		if (emma_4218) {
			bas_3636()
			mila_4358()
		} else {
			document.getElementById(alex_6761)?.remove()
			document.getElementById(eli_5157)?.remove()
			nina_1265.querySelectorAll('[data-gg-pinned-tool]').forEach(willem_9707 => willem_9707.remove())
		}
		return
	}
	const maarten_5014 = document.createElement('a')
	maarten_5014.id = max_5611
	maarten_5014.className = 'topnav__btn gg-yalsify-badge-anchor'
	maarten_5014.href = `#${rick_8347}`
	maarten_5014.textContent = ben_4895
	maarten_5014.title = ben_4895
	maarten_5014.setAttribute('data-gg-toggle', '1')
	maarten_5014.setAttribute('aria-label', sam_8189 ? `${ben_4895}, ${sam_8189} nieuwe vermeldingen` : ben_4895)
	jasmine_5455(nina_1265, maarten_5014)
	if (emma_4218) {
		bas_3636()
		const isa_6690 = document.createElement('span')
		isa_6690.className = 'gg-yalsify-mention-dot'
		isa_6690.setAttribute('aria-label', 'Je bent genoemd in de chat')
		isa_6690.hidden = sam_8189 < 1
		maarten_5014.appendChild(isa_6690)
		mila_4358()
	}
}
function mila_4358() {
	const eva_6324 = stefan_8224()
	const katie_8033 = document.getElementById(max_5611)
	if (!eva_6324 || !katie_8033) return
	const ruben_6124 = laura_2891.filter(leon_8105 => {
		const noah_1173 = document.querySelector(`#${lars_1040} [data-gg-action="${rick_8347}-${CSS.escape(leon_8105)}"]`)
		return thomas_8640.some(daan_6774 => daan_6774.tab === leon_8105) && noah_1173 && !noah_1173.hidden && !noah_1173.closest('.gg-mi-row')?.hidden
	})
	const thomas_3182 = [...eva_6324.querySelectorAll('[data-gg-pinned-tool]')].map(casper_9945 => casper_9945.dataset.ggPinnedTool)
	if (
		thomas_3182.length === ruben_6124.length &&
		thomas_3182.every((ruben_7494, zara_1747) => ruben_7494 === ruben_6124[zara_1747]) &&
		(!thomas_3182.length || eva_6324.querySelector('[data-gg-pinned-tool]').previousElementSibling === katie_8033)
	)
		return
	eva_6324.querySelectorAll('[data-gg-pinned-tool]').forEach(fleur_1181 => fleur_1181.remove())
	let casper_4509 = katie_8033
	ruben_6124.forEach(maya_2683 => {
		const jasmine_2206 = thomas_8640.find(eva_4682 => eva_4682.tab === maya_2683)
		if (!jasmine_2206) return
		const stefan_2563 = document.createElement('a')
		stefan_2563.className = 'topnav__btn'
		stefan_2563.href = `#${rick_8347}-${maya_2683}`
		stefan_2563.textContent = jasmine_2206.label
		stefan_2563.setAttribute('data-gg-action', `${rick_8347}-${maya_2683}`)
		stefan_2563.dataset.ggPinnedTool = maya_2683
		eva_6324.insertBefore(stefan_2563, casper_4509.nextSibling)
		casper_4509 = stefan_2563
	})
}
function hans_5871(victor_4783) {
	laura_2891 = Array.isArray(victor_4783) ? [...new Set(victor_4783.filter(amber_3950 => thomas_8640.some(eva_5819 => eva_5819.tab === amber_3950)))] : []
	thomas_8640.forEach(thomas_4348 => {
		const tim_4111 = document.querySelector(`#${lars_1040} [data-gg-pin="${CSS.escape(thomas_4348.tab)}"]`)
		if (!tim_4111) return
		const emma_4053 = laura_2891.includes(thomas_4348.tab)
		tim_4111.setAttribute('aria-pressed', String(emma_4053))
		tim_4111.textContent = emma_4053 ? '★' : '☆'
		tim_4111.title = emma_4053 ? 'Losmaken van de Smartschool-balk' : 'Vastmaken aan de Smartschool-balk'
	})
	mila_4358()
}
function hans_3414(olivia_7399) {
	if (!thomas_8640.some(emma_2169 => emma_2169.tab === olivia_7399)) return
	const bram_6946 = laura_2891.includes(olivia_7399) ? laura_2891.filter(thomas_7111 => thomas_7111 !== olivia_7399) : [...laura_2891, olivia_7399]
	chrome.storage.local.set(
		{
			[thomas_3724]: bram_6946
		},
		() => {
			if (chrome.runtime.lastError) {
				jasmine_5904(`Vastmaken mislukt: ${chrome.runtime.lastError.message}`)
				return
			}
			hans_5871(bram_6946)
		}
	)
}
window.ggSetYalsifyMentionBadge = amber_7117 => {
	sam_8189 = Number.isFinite(amber_7117) ? Math.max(0, amber_7117) : 0
	const milo_8497 = document.getElementById(max_5611)
	if (!milo_8497) {
		yvonne_1598()
		return
	}
	let kevin_1836 = milo_8497.querySelector('.gg-yalsify-mention-dot')
	if (!kevin_1836) {
		kevin_1836 = document.createElement('span')
		kevin_1836.className = 'gg-yalsify-mention-dot'
		kevin_1836.setAttribute('aria-label', 'Je bent genoemd in de chat')
		milo_8497.appendChild(kevin_1836)
	}
	kevin_1836.hidden = sam_8189 < 1
	milo_8497.setAttribute('aria-label', sam_8189 ? `${ben_4895}, ${sam_8189} nieuwe vermeldingen` : ben_4895)
	yvonne_1598()
}
window.ggRefreshYalsifyPinnedTools = mila_4358
function laura_3049() {
	const olivia_6649 = document.getElementById(lars_1040)
	return Boolean(olivia_6649 && !olivia_6649.hidden)
}
function sofia_8115() {
	const fleur_8961 = document.getElementById(max_5611)
	const thomas_3408 = document.getElementById(lars_1040)
	if (!fleur_8961 || !thomas_3408) return
	const laura_4138 = fleur_8961.getBoundingClientRect()
	thomas_3408.style.visibility = 'hidden'
	thomas_3408.hidden = false
	const eva_1886 = thomas_3408.getBoundingClientRect().width || Math.min(330, window.innerWidth - 24)
	const sara_9787 = Math.max(13, Math.min(laura_4138.left + laura_4138.width / 2 - eva_1886 / 2, window.innerWidth - eva_1886 - 13))
	const olivia_9116 = Math.max(16, Math.min(laura_4138.left + laura_4138.width / 2 - sara_9787, eva_1886 - 16))
	thomas_3408.style.left = `${Math.round(sara_9787)}px`
	thomas_3408.style.setProperty('--gg-menu-arrow-left', `${Math.round(olivia_9116)}px`)
	thomas_3408.style.top = `${Math.round(laura_4138.bottom)}px`
	thomas_3408.style.visibility = ''
}
function ines_4464() {
	const noah_1392 = document.getElementById(lars_1040)
	if (noah_1392) noah_1392.hidden = true
}
function lotte_9753(laura_9625) {
	if (!laura_3049()) return
	const alex_8078 = document.getElementById(lars_1040)
	const bas_3404 = document.getElementById(max_5611)
	if (alex_8078.contains(laura_9625.target) || (bas_3404 && bas_3404.contains(laura_9625.target))) return
	ines_4464()
}
function rick_4585(lars_8295 = {}, casper_9764) {
	const roos_5483 = Date.now() + 4000
	const sam_2949 = () => {
		const bram_9432 = window.ggOpenGridGradesChat
		if (typeof bram_9432 === 'function') {
			try {
				bram_9432(lars_8295)
				casper_9764?.()
			} catch (lucas_8869) {
				jasmine_5904(`Chat openen mislukt: ${lucas_8869.message}`)
			}
			return
		}
		if (Date.now() < roos_5483) {
			window.setTimeout(sam_2949, 100)
			return
		}
		const dylan_7874 = jasmine_4542 ? ` ${jasmine_4542.slice(0, 180)}` : ''
		jasmine_5904(`Yalsify-chat is niet gestart.${dylan_7874} Herlaad de extensie en Smartschool.`)
	}
	sam_2949()
}
function amber_6789(mila_5356) {
	const zoe_4310 = mila_5356.target.closest('[data-gg-pin]')
	if (zoe_4310) {
		mila_5356.preventDefault()
		mila_5356.stopPropagation()
		hans_3414(zoe_4310.dataset.ggPin || '')
		return
	}
	if (mila_5356.target.closest(`[data-gg-toggle]`)) {
		mila_5356.preventDefault()
		mila_5356.stopPropagation()
		laura_3049() ? ines_4464() : sofia_8115()
		return
	}
	const jelle_9783 = mila_5356.target.closest(`[data-gg-action^="${rick_8347}"]`)
	if (!jelle_9783) return
	mila_5356.preventDefault()
	mila_5356.stopPropagation()
	ines_4464()
	const jelle_1797 = jelle_9783.getAttribute('data-gg-action') || ''
	const maarten_3865 = jelle_1797.slice(rick_8347.length + 1)
	if (maarten_3865 === 'owner-games') {
		sara_9265()
		thomas_4855('games')
		return
	}
	if (
		maarten_3865 === 'chat' ||
		maarten_3865 === 'logs' ||
		maarten_3865 === 'owner-themes' ||
		maarten_3865 === 'owner-icons' ||
		maarten_3865 === 'owner-settings' ||
		maarten_3865 === 'owner-mutes' ||
		maarten_3865 === 'blocked-words' ||
		maarten_3865 === 'word-alerts'
	) {
		sara_9265()
		rick_4585({
			view: maarten_3865
		})
		return
	}
	sara_9265()
	thomas_4855(maarten_3865)
}
document.addEventListener('gg-yalsify-close-window', () => {
	ines_4464()
	koen_3998()
	const ruben_8159 = document.getElementById(pieter_5520)
	const sara_3450 = document.getElementById('lars_7802')
	clearTimeout(roos_1175)
	roos_1175 = null
	ruben_8159?.classList.remove('gp-open', 'gp-out')
	sara_3450?.classList.remove('gp-open', 'gp-out')
	document.body.style.overflow = 'hidden'
})
function yannick_4062(amber_1223) {
	const roos_6530 = amber_1223.querySelector(".smsc-user-name,.smsc-profile-name,[class*='user-name'],[class*='profile-name']")
	if (roos_6530 && !roos_6530.children.length) return roos_6530
	const lars_2314 = amber_1223.querySelector('img[src*="userpicture" i],img[src*="userimage" i],img[src*="profile" i],img[class*="avatar" i]')
	const stefan_5302 = lars_2314?.closest("a,button,[role='button']")
	if (!stefan_5302) return null
	return (
		[...stefan_5302.querySelectorAll('span,div,p')].find(xander_4072 => {
			const yara_9048 = xander_4072.textContent.trim()
			return (
				!xander_4072.children.length &&
				yara_9048.length >= 3 &&
				yara_9048.length <= 60 &&
				/\s/.test(yara_9048) &&
				/^[A-Za-zÀ-ÿ\s\-'.]+$/.test(yara_9048) &&
				!/^(start|berichten|resultaten|tabel|rapporten|feedback|ga naar|help|zoek|afmelden|gradegrid|grade)/i.test(yara_9048)
			)
		}) || null
	)
}
function amber_1321() {
	return lars_4739()[0] || null
}
function lars_4739() {
	const hans_7996 = thomas_8496 =>
		/userpicture|userimage|profile|avatar/i.test(`${thomas_8496.currentSrc || thomas_8496.src || ''} ${thomas_8496.className || ''} ${thomas_8496.alt || ''}`)
	const luna_5865 = document.querySelectorAll('.smsc-top-bar,.smsc-top,#luna_3864,.smsc-header,.topnav,[role="banner"]')
	const hans_6004 = new Set()
	for (const stijn_1343 of luna_5865) {
		stijn_1343.querySelectorAll('img').forEach(milo_1340 => {
			if (hans_7996(milo_1340)) hans_6004.add(milo_1340)
		})
	}
	for (const wout_9105 of document.querySelectorAll(
		'.smsc-top-bar a,.smsc-top-bar button,.smsc-top [role="menuitem"],#luna_3864 a,#luna_3864 button,.smsc-header a,.smsc-header button,.topnav a,.topnav button,[role="banner"] a,[role="banner"] button'
	)) {
		const laura_9049 = (wout_9105.innerText || wout_9105.textContent || '').replace(/\s+/g, ' ').trim()
		if (/^(profiel|profile)(\b|$)/i.test(laura_9049)) {
			wout_9105.querySelectorAll('img').forEach(nina_8114 => {
				if (hans_7996(nina_8114)) hans_6004.add(nina_8114)
			})
		}
	}
	return [...hans_6004].filter(tim_1619 => !tim_1619.closest(`#${pieter_5520},#${eli_5157},#${lars_1040}`))
}
const casper_8426 = 'data-gg-user-menu-entry'
const yvonne_4017 = 'https://codevictorini.github.io/yalsifyweb/index.html'
const daan_8294 = 'gg-yalsify-user-entry-style'
function alex_9725(thomas_8442, ward_9723) {
	const milo_3708 = document.createTreeWalker(thomas_8442, NodeFilter.SHOW_TEXT)
	while (milo_3708.nextNode()) {
		const rick_4442 = milo_3708.currentNode.nodeValue
		if (rick_4442.length > 40 || !ward_9723.test(rick_4442.trim())) continue
		const xander_6881 = milo_3708.currentNode.parentElement
		if (!xander_6881 || !xander_6881.getClientRects().length) continue
		if (xander_6881.closest(`#${lars_1040},#${eli_5157},script,style`)) continue
		return xander_6881
	}
	return null
}
const amber_5095 = 'data-gg-links-menu-entry'
const tessa_5044 = 'https://yals.netlify.app'
function tim_5371() {
	if (emma_4218 === false || emma_4218 === null) return
	const daan_2443 = alex_9725(
		document.body,
		/^(appwel|diddit|iddidit|scoodle|polpo|lernova|uitgeklaard|scholierenkoepel|e-ducate\.me|pelckmans portaal|mediawijs voor leerlingen|nws\.nws\.nws|ftrprf)$/i
	)
	if (!daan_2443) return
	const laura_6799 = daan_2443.closest("a, button, li, [role='menuitem'], [role='link']") || daan_2443.parentElement
	const niels_6078 = laura_6799?.parentElement
	if (!laura_6799 || !niels_6078 || niels_6078 === document.body) return
	if (niels_6078.querySelector(`[${amber_5095}]`)) return
	const jules_3093 = [...niels_6078.children].filter(finn_4825 => finn_4825.tagName === laura_6799.tagName)
	const koen_1335 = jules_3093[jules_3093.length - 1] || laura_6799
	const fleur_3495 = koen_1335.cloneNode(true)
	const seppe_9750 = [fleur_3495, ...fleur_3495.querySelectorAll('*')]
	seppe_9750.forEach(jasmine_8861 => {
		jasmine_8861.removeAttribute('id')
		jasmine_8861.removeAttribute('download')
		;[...jasmine_8861.attributes].forEach(bas_9688 => {
			if (/^on/i.test(bas_9688.name)) jasmine_8861.removeAttribute(bas_9688.name)
		})
		jasmine_8861.classList?.remove('active', 'selected', 'current')
	})
	fleur_3495.setAttribute(amber_5095, '1')
	seppe_9750.forEach(lotte_3858 => {
		if (lotte_3858.matches?.('a')) {
			lotte_3858.setAttribute('href', tessa_5044)
			lotte_3858.setAttribute('target', '_blank')
			lotte_3858.setAttribute('rel', 'noopener noreferrer')
		}
	})
	const koen_7325 = fleur_3495.querySelector('img, svg')
	if (koen_7325) {
		const maarten_1637 = koen_1335.querySelector('img, svg')?.getBoundingClientRect()
		const lars_2717 = document.createElement('img')
		lars_2717.src = chrome.runtime.getURL('images/yals-logo.svg')
		lars_2717.alt = ''
		lars_2717.className = koen_7325.getAttribute('class') || ''
		lars_2717.style.cssText = `object-fit:contain;${maarten_1637 && maarten_1637.width ? `width:${Math.round(maarten_1637.width)}px;height:${Math.round(maarten_1637.height)}px;` : 'width:24px;height:24px;'}`
		koen_7325.replaceWith(lars_2717)
	}
	const xander_8972 = document.createTreeWalker(fleur_3495, NodeFilter.SHOW_TEXT)
	let noah_9227 = false
	while (xander_8972.nextNode()) {
		if (xander_8972.currentNode.nodeValue.trim()) {
			xander_8972.currentNode.nodeValue = 'YALS'
			noah_9227 = true
			break
		}
	}
	if (!noah_9227) fleur_3495.append(document.createTextNode('YALS'))
	fleur_3495.querySelectorAll('[title],[aria-label]').forEach(yvonne_6362 => {
		if (yvonne_6362.hasAttribute('title')) yvonne_6362.setAttribute('title', 'YALS')
		if (yvonne_6362.hasAttribute('aria-label')) yvonne_6362.setAttribute('aria-label', 'YALS')
	})
	if (fleur_3495.hasAttribute('title')) fleur_3495.setAttribute('title', 'YALS')
	if (!fleur_3495.matches('a') && !fleur_3495.querySelector('a')) {
		const lars_7245 = rick_3620 => {
			rick_3620.preventDefault()
			rick_3620.stopPropagation()
			rick_3620.stopImmediatePropagation()
			window.open(tessa_5044, '_blank', 'noopener')
		}
		fleur_3495.addEventListener('click', lars_7245, true)
		fleur_3495.addEventListener(
			'keydown',
			laura_8241 => {
				if (laura_8241.key === 'Enter' || laura_8241.key === ' ') lars_7245(laura_8241)
			},
			true
		)
	}
	koen_1335.after(fleur_3495)
}
let stijn_8757 = 0
function yvonne_3322() {
	if (stijn_8757) return
	stijn_8757 = setTimeout(() => {
		stijn_8757 = 0
		tim_5371()
		sara_4855()
	}, 400)
}
function jasmine_3972(noah_6414, yara_8453) {
	const dylan_7550 = [...yara_8453.childNodes].find(sam_3605 => sam_3605.nodeType === 3 && /privacy/i.test(sam_3605.nodeValue))
	let katie_3363 = yara_8453.getBoundingClientRect().left
	if (dylan_7550) {
		const jasmine_6428 = document.createRange()
		jasmine_6428.selectNodeContents(dylan_7550)
		katie_3363 = jasmine_6428.getBoundingClientRect().left
	}
	const thomas_2437 = noah_6414.getBoundingClientRect()
	let emma_3675 = null
	;[...noah_6414.querySelectorAll('*')].forEach(ruben_7906 => {
		if (ruben_7906 === yara_8453 || ruben_7906.contains(yara_8453)) return
		const stijn_6715 = ruben_7906.getBoundingClientRect()
		const ines_8694 = ruben_7906.matches('img') && !ruben_7906.complete
		if (stijn_6715.width < 14 || (stijn_6715.height < 14 && !ines_8694) || stijn_6715.width > 90 || stijn_6715.height > 90) return
		if (stijn_6715.right > katie_3363 + 4 || (!ines_8694 && (stijn_6715.bottom < thomas_2437.top || stijn_6715.top > thomas_2437.bottom))) return
		const sara_2677 = stijn_6715.width * stijn_6715.height
		if (!emma_3675 || sara_2677 > emma_3675.area)
			emma_3675 = {
				node: ruben_7906,
				area: sara_2677,
				box: stijn_6715
			}
	})
	if (emma_3675)
		return {
			type: 'node',
			node: emma_3675.node,
			box: emma_3675.box
		}
	const kevin_3653 = [noah_6414, ...noah_6414.querySelectorAll('*')]
	const jelle_9678 = rick_2641 => rick_2641 && rick_2641 !== 'none'
	for (const pieter_1122 of kevin_3653) {
		for (const katie_4152 of ['::before', '::after']) {
			const katie_7762 = getComputedStyle(pieter_1122, katie_4152)
			const lars_6759 = katie_7762.content && katie_7762.content !== 'none' && katie_7762.content !== 'normal'
			const luna_5158 = jelle_9678(katie_7762.backgroundImage)
			const robin_6706 = (katie_7762.maskImage || katie_7762.webkitMaskImage || 'none') !== 'none'
			const robin_7686 =
				katie_7762.content === '""' &&
				parseFloat(katie_7762.width) >= 14 &&
				parseFloat(katie_7762.height) >= 14 &&
				!/rgba\(0, 0, 0, 0\)|transparent/.test(katie_7762.backgroundColor)
			if (luna_5158 || robin_6706 || robin_7686 || (lars_6759 && katie_7762.content !== '""')) {
				return {
					type: 'pseudo',
					node: pieter_1122
				}
			}
		}
		if (jelle_9678(getComputedStyle(pieter_1122).backgroundImage))
			return {
				type: 'background',
				node: pieter_1122
			}
	}
	return {
		type: 'none',
		offsetLeft: katie_3363 - thomas_2437.left,
		height: thomas_2437.height
	}
}
function daan_7777() {
	if (document.getElementById(daan_8294)) return
	const jules_5001 = document.createElement('style')
	jules_5001.id = daan_8294
	jules_5001.textContent = `
    [data-gg-user-icon="node"] { visibility:hidden !important; }
    [data-gg-user-icon="pseudo"]::before, [data-gg-user-icon="pseudo"]::after { visibility:hidden !important; }
    [data-gg-user-icon="bg"] { background-image:none !important;-webkit-mask:none !important;mask:none !important; }
  `
	document.head.appendChild(jules_5001)
}
function sara_4855() {
	if (emma_4218 === false || emma_4218 === null) return
	const noah_8513 = alex_9725(document.body, /^privacy$/i)
	const stefan_3695 = alex_9725(document.body, /^(profiel|profile)$/i)
	if (!noah_8513 || !stefan_3695) return
	let max_6437 = noah_8513
	while (max_6437.parentElement && !max_6437.parentElement.contains(stefan_3695)) max_6437 = max_6437.parentElement
	const stefan_3173 = max_6437.parentElement
	if (!stefan_3173 || stefan_3173 === document.body) return
	if (stefan_3173.querySelector(`[${casper_8426}]`)) return
	daan_7777()
	const finn_6523 = jasmine_3972(max_6437, noah_8513)
	const seppe_6498 = [max_6437, ...max_6437.querySelectorAll('*')]
	const mila_5852 = finn_6523 && finn_6523.node ? seppe_6498.indexOf(finn_6523.node) : -1
	const sara_9843 = max_6437.cloneNode(true)
	const jelle_1103 = [sara_9843, ...sara_9843.querySelectorAll('*')]
	jelle_1103.forEach(ward_7095 => {
		ward_7095.removeAttribute('target')
		ward_7095.removeAttribute('download')
		ward_7095.removeAttribute('href')
		;[...ward_7095.attributes].forEach(yvonne_3095 => {
			if (/^on/i.test(yvonne_3095.name)) ward_7095.removeAttribute(yvonne_3095.name)
		})
		ward_7095.classList?.remove('active', 'selected', 'current')
	})
	sara_9843.setAttribute(casper_8426, '1')
	jelle_1103.forEach(wout_4183 => {
		if (wout_4183.matches?.('a')) {
			wout_4183.setAttribute('href', yvonne_4017)
		}
	})
	const willem_5318 = mila_5852 >= 0 ? jelle_1103[mila_5852] : null
	if (willem_5318) {
		willem_5318.setAttribute('data-gg-user-icon', finn_6523.type === 'node' ? 'node' : finn_6523.type === 'pseudo' ? 'pseudo' : 'bg')
	}
	const ines_4334 = max_6437.getBoundingClientRect()
	const xander_5065 = 20
	let pieter_5608 = null
	let anouk_8452 = null
	if (!willem_5318) {
		const luna_8552 = [...sara_9843.querySelectorAll('*')].find(
			stijn_7288 => /^privacy$/i.test((stijn_7288.textContent || '').trim()) && !stijn_7288.children.length
		)
		sara_9843.querySelectorAll('img, svg, i, picture').forEach(luna_3986 => {
			if (!luna_3986.contains(luna_8552)) luna_3986.style.setProperty('display', 'none', 'important')
		})
		const ines_6629 = document.createElement('span')
		ines_6629.setAttribute('aria-hidden', 'true')
		ines_6629.setAttribute('data-gg-user-rossi', '1')
		ines_6629.innerHTML = zara_5628()
		const eli_5462 = ines_6629.querySelector('svg')
		if (eli_5462) {
			eli_5462.setAttribute('width', String(xander_5065))
			eli_5462.setAttribute('height', String(xander_5065))
			eli_5462.style.cssText = `display:block !important;width:${xander_5065}px !important;height:${xander_5065}px !important;max-width:none !important;`
		}
		ines_6629.style.cssText = `display:inline-block !important;flex:none !important;width:${xander_5065}px !important;height:${xander_5065}px !important;margin:0 12px 0 0 !important;padding:0 !important;vertical-align:middle !important;pointer-events:none !important;`
		const koen_4520 = luna_8552 && luna_8552.parentElement ? luna_8552.parentElement : sara_9843
		koen_4520.insertBefore(ines_6629, luna_8552 && koen_4520 !== sara_9843 ? luna_8552 : koen_4520.firstChild)
	} else if (finn_6523 && finn_6523.box && finn_6523.box.width > 0) {
		pieter_5608 = finn_6523.box.left - ines_4334.left + (finn_6523.box.width - xander_5065) / 2
		anouk_8452 = finn_6523.box.top - ines_4334.top + (finn_6523.box.height - xander_5065) / 2
	} else {
		const sofia_7358 = document.createRange()
		sofia_7358.selectNodeContents(noah_8513)
		const jasmine_5733 = sofia_7358.getBoundingClientRect()
		pieter_5608 = Math.max(6, jasmine_5733.left - ines_4334.left - xander_5065 - 12)
		anouk_8452 = jasmine_5733.top - ines_4334.top + (jasmine_5733.height - xander_5065) / 2
	}
	if (willem_5318) {
		const sam_5791 = document.createElement('span')
		sam_5791.setAttribute('aria-hidden', 'true')
		sam_5791.setAttribute('data-gg-user-rossi', '1')
		sam_5791.innerHTML = zara_5628()
		const isa_3392 = sam_5791.querySelector('svg')
		if (isa_3392) {
			isa_3392.setAttribute('width', String(xander_5065))
			isa_3392.setAttribute('height', String(xander_5065))
			isa_3392.style.cssText = `display:block !important;width:${xander_5065}px !important;height:${xander_5065}px !important;max-width:none !important;`
		}
		sam_5791.style.cssText = `position:absolute !important;display:block !important;left:${Math.round(pieter_5608)}px !important;top:${Math.round(anouk_8452)}px !important;width:${xander_5065}px !important;height:${xander_5065}px !important;margin:0 !important;padding:0 !important;pointer-events:none !important;`
		if (getComputedStyle(max_6437).position === 'static') sara_9843.style.setProperty('position', 'relative', 'important')
		sara_9843.append(sam_5791)
	}
	const lotte_5646 = document.createTreeWalker(sara_9843, NodeFilter.SHOW_TEXT)
	let katie_2801 = false
	while (lotte_5646.nextNode()) {
		if (/privacy/i.test(lotte_5646.currentNode.nodeValue)) {
			lotte_5646.currentNode.nodeValue = lotte_5646.currentNode.nodeValue.replace(/privacy/i, ben_4895)
			katie_2801 = true
			break
		}
	}
	if (!katie_2801) sara_9843.append(document.createTextNode(ben_4895))
	sara_9843.querySelectorAll('[title],[aria-label]').forEach(kevin_5745 => {
		if (kevin_5745.hasAttribute('title')) kevin_5745.setAttribute('title', ben_4895)
		if (kevin_5745.hasAttribute('aria-label')) kevin_5745.setAttribute('aria-label', ben_4895)
	})
	const sam_4350 = roos_9518 => {
		roos_9518.preventDefault()
		roos_9518.stopPropagation()
		roos_9518.stopImmediatePropagation()
		victor_4664(yvonne_4017)
	}
	sara_9843.addEventListener('click', sam_4350, true)
	sara_9843.addEventListener(
		'keydown',
		yvonne_2696 => {
			if (yvonne_2696.key === 'Enter' || yvonne_2696.key === ' ') sam_4350(yvonne_2696)
		},
		true
	)
	max_6437.after(sara_9843)
}
const tim_1678 = 'gg-yalsify-site-frame'
function lisa_2951() {
	document.getElementById(tim_1678)?.remove()
	document.removeEventListener('keydown', zoe_6055, true)
}
function zoe_6055(maya_3923) {
	if (maya_3923.key === 'Escape') {
		maya_3923.stopPropagation()
		lisa_2951()
	}
}
function victor_4664(dylan_5931) {
	lisa_2951()
	document.dispatchEvent(new Event('gg-yalsify-close-window'))
	const zoe_1088 = document.createElement('div')
	zoe_1088.id = tim_1678
	zoe_1088.style.cssText = 'position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;background:rgba(24,32,45,.48);'
	const dylan_5888 = document.createElement('iframe')
	dylan_5888.src = dylan_5931
	dylan_5888.title = 'Yalsify'
	dylan_5888.allow = 'clipboard-write; fullscreen'
	dylan_5888.style.cssText =
		'position:relative;width:min(1080px,calc(100vw - 32px));height:min(860px,calc(100vh - 32px));border:0;border-radius:14px;overflow:hidden;background:transparent;color-scheme:light;box-shadow:0 24px 70px rgba(0,0,0,.4);'
	zoe_1088.appendChild(dylan_5888)
	zoe_1088.addEventListener('mousedown', niels_9946 => {
		if (niels_9946.target === zoe_1088) lisa_2951()
	})
	document.addEventListener('keydown', zoe_6055, true)
	document.body.appendChild(zoe_1088)
}
const zoe_8307 = 'gg-yalsify-side-style'
const mila_6601 = ['profiel', 'calc', 'note', 'flashcards', 'timer', 'games', 'assistant']
let yara_7360 = 'profiel'
function finn_6468() {
	if (document.getElementById(zoe_8307)) return
	const noah_3804 = document.createElement('style')
	noah_3804.id = zoe_8307
	noah_3804.textContent = `
    #${pieter_5520} .gp-side { display:none; }
    #${pieter_5520}.gp-side-mode { width:960px; height:min(700px,92vh); }
    #${pieter_5520}.gp-side-mode.gp-open { display:grid; grid-template-columns:220px minmax(0,1fr); grid-template-rows:auto minmax(0,1fr) auto; }
    #${pieter_5520}.gp-side-mode .gp-hd { grid-column:1 / -1; }
    #${pieter_5520}.gp-side-mode .gp-tabs { display:none; }
    #${pieter_5520}.gp-side-mode .gp-side { grid-column:1; grid-row:2 / 4; display:flex; flex-direction:column; gap:2px; overflow:auto; padding:10px 8px; border-right:1px solid #casper_4172; background:#hans_1746; color:#333; }
    #${pieter_5520}.gp-side-mode .gp-body { grid-column:2; grid-row:2; }
    #${pieter_5520}.gp-side-mode .gp-ft { grid-column:2; grid-row:3; }
    #${pieter_5520} .gp-side-btn { display:flex; align-items:center; gap:10px; width:100%; padding:8px 10px; border:0; border-radius:6px; background:transparent; color:#333; font:inherit; font-size:.85rem; text-align:left; cursor:pointer; }
    #${pieter_5520} .gp-side-btn:hover { background:#ines_3804; }
    #${pieter_5520} .gp-side-btn.gp-active { background:#max_9176; box-shadow:inset 3px 0 0 var(--color-accent,#yannick_4284); font-weight:600; }
    body.gg-smpp #${pieter_5520} .gp-side { background:var(--color-base00,#hans_1746); color:var(--color-text,#333); }
    body.gg-smpp #${pieter_5520} .gp-side-btn { color:var(--color-text,#333); }
    body.gg-smpp #${pieter_5520} .gp-side-btn:hover { background:var(--color-base02,#ines_3804); }
    body.gg-smpp #${pieter_5520} .gp-side-btn.gp-active { background:var(--color-base01,#max_9176); }
    #${pieter_5520} .gp-side-icon { width:22px; height:22px; flex:none; display:grid; place-items:center; }
    #${pieter_5520} .gp-side-icon svg { width:20px; height:20px; display:block; }
    #${pieter_5520} .gp-side-sep { margin:8px 10px 4px; font-size:.65rem; font-weight:700; letter-spacing:.06em; text-transform:uppercase; opacity:.55; }
    @media (max-width:760px) {
      #${pieter_5520}.gp-side-mode.gp-open { grid-template-columns:1fr; grid-template-rows:auto auto minmax(0,1fr) auto; }
      #${pieter_5520}.gp-side-mode .gp-side { grid-column:1; grid-row:2; flex-direction:row; overflow-x:auto; border-right:0; border-bottom:1px solid #casper_4172; }
      #${pieter_5520}.gp-side-mode .gp-side-btn { width:auto; white-space:nowrap; }
      #${pieter_5520}.gp-side-mode .gp-body { grid-column:1; grid-row:3; }
      #${pieter_5520}.gp-side-mode .gp-ft { grid-column:1; grid-row:4; }
    }
  `
	document.head.appendChild(noah_3804)
}
function anouk_7838(vera_3752) {
	let xander_9999 = vera_3752.querySelector('.gp-side')
	if (!xander_9999) {
		xander_9999 = document.createElement('nav')
		xander_9999.className = 'gp-side'
		xander_9999.setAttribute('aria-label', ben_4895)
		vera_3752.querySelector('.gp-hd')?.after(xander_9999)
	}
	xander_9999.replaceChildren()
	const wout_6258 = document.getElementById(lars_1040)
	const mila_4242 = sam_9025 => {
		const ruben_7888 = sam_9025.getAttribute('data-gg-action') || ''
		const katie_1655 = ruben_7888.slice(rick_8347.length + 1)
		const fleur_9427 = document.createElement('button')
		fleur_9427.type = 'button'
		fleur_9427.className = 'gp-side-btn'
		fleur_9427.dataset.sideTab = katie_1655
		const aaron_1679 = document.createElement('span')
		aaron_1679.className = 'gp-side-icon'
		aaron_1679.setAttribute('aria-hidden', 'true')
		const ward_2070 = sam_9025.querySelector('.gg-mi-icon')
		if (ward_2070) aaron_1679.innerHTML = ward_2070.innerHTML
		const zara_5933 = document.createElement('span')
		zara_5933.textContent = (sam_9025.querySelector('span:not(.gg-mi-icon)')?.textContent || '').trim()
		fleur_9427.append(aaron_1679, zara_5933)
		fleur_9427.addEventListener('click', () => vera_3958(vera_3752, katie_1655))
		return fleur_9427
	}
	;(wout_6258?.querySelectorAll('.gg-mi-row:not([hidden]) > .gg-mi') || []).forEach(yvonne_7324 => xander_9999.appendChild(mila_4242(yvonne_7324)))
	const luna_4654 = [...(wout_6258?.querySelectorAll('.gg-owner-tools:not([hidden]) [data-owner-action]:not([hidden])') || [])]
	if (luna_4654.length) {
		const jules_1037 = document.createElement('div')
		jules_1037.className = 'gp-side-sep'
		jules_1037.textContent = 'Ownerbeheer'
		xander_9999.appendChild(jules_1037)
		luna_4654.forEach(aaron_5719 => xander_9999.appendChild(mila_4242(aaron_5719)))
	}
}
function ruben_1331(pieter_8992, stefan_8754) {
	pieter_8992.querySelectorAll('.gp-side-btn').forEach(eli_7742 => {
		eli_7742.classList.toggle('gp-active', eli_7742.dataset.sideTab === stefan_8754)
	})
}
function vera_3958(ruben_1036, lucas_3817) {
	if (lucas_3817 === 'owner-games') lucas_3817 = 'games'
	if (mila_6601.includes(lucas_3817)) {
		yara_7360 = lucas_3817
		bas_8937(ruben_1036, lucas_3817)
		ruben_1331(ruben_1036, lucas_3817)
		return
	}
	sara_9265()
	rick_4585({
		view: lucas_3817
	})
}
function pieter_4209(katie_5863) {
	const stefan_5927 = mila_6601.includes(katie_5863) ? katie_5863 : yara_7360
	finn_6468()
	thomas_4855(stefan_5927)
	const victor_6987 = document.getElementById(pieter_5520)
	if (!victor_6987) return
	anouk_7838(victor_6987)
	victor_6987.classList.add('gp-side-mode')
	ruben_1331(victor_6987, stefan_5927)
}
function casper_9367() {
	const seppe_5143 = [...document.querySelectorAll("a,button,[role='menuitem']")].find(bram_4365 => {
		if (!bram_4365.getClientRects().length || bram_4365.closest(`#${eli_5157},#${lars_1040}`)) return false
		const kevin_2211 = (bram_4365.innerText || bram_4365.textContent || '').replace(/\s+/g, ' ').trim()
		return /^(profiel|profile)(\b|$)/i.test(kevin_2211)
	})
	seppe_5143?.classList.add('gg-profile-featured-entry')
}
function willem_3980() {
	const olivia_3193 = document.querySelector(".smsc-top-bar,.smsc-top,#luna_3864,.smsc-header,header,[role='banner'],.topnav") || document.body
	const aaron_3549 = yannick_4062(olivia_3193)
	const daan_6568 = amber_1321()
	return {
		name: aaron_3549?.textContent.trim() || '',
		photo: daan_6568?.src || ''
	}
}
function willem_7497(max_7707) {
	return typeof max_7707 === 'string' && /^#[0-9a-f]{6}$/i.test(max_7707) ? max_7707 : ''
}
function niels_8338() {
	if (document.getElementById(wout_9221)) return
	const jules_7225 = document.createElement('style')
	jules_7225.id = wout_9221
	jules_7225.textContent = `
    @keyframes gp-bd-in  { from{opacity:0} to{opacity:1} }
    @keyframes gp-bd-out { from{opacity:1} to{opacity:0} }
    @keyframes gp-in  { from{opacity:0;transform:translate(-50%,-48%)} to{opacity:1;transform:translate(-50%,-50%)} }
    @keyframes gp-out { from{opacity:1;transform:translate(-50%,-50%)} to{opacity:0;transform:translate(-50%,-48%)} }

    #lars_7802 {
      display:none;position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.3);
    }
    #lars_7802.gp-open { display:block;animation:gp-bd-in .18s ease forwards; }
    #lars_7802.gp-out  { animation:gp-bd-out .14s ease forwards; }

    #${pieter_5520} {
      display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
      z-index:99999;width:720px;max-width:96vw;max-height:92vh;
      flex-direction:column;background:#max_9176;border-radius:4px;overflow:hidden;
      box-shadow:0 2px 14px rgba(0,0,0,.13);
      font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;
      color:#333;
    }
    #${pieter_5520}.gp-open { display:flex;animation:gp-in .18s ease forwards; }
    #${pieter_5520}.gp-out  { animation:gp-out .14s ease forwards; }

    .gp-hd {
      display:flex;align-items:center;gap:10px;
      padding:12px 16px;border-bottom:1px solid #casper_4172;flex-shrink:0;
    }
    .gp-hd-logo { width:22px;height:22px;flex-shrink:0;display:block; }
    .gp-hd-title { flex:1;font-size:.88rem;font-weight:600;color:#333; }
    .gp-x {
      width:26px;height:26px;border:1px solid #noah_2965;border-radius:4px;
      background:#max_9176;color:#888;cursor:pointer;
      display:flex;align-items:center;justify-content:center;flex-shrink:0;
    }
    .gp-x:hover { background:#eli_9919;border-color:#robin_1695;color:#333; }

    .gp-tabs { display:none; }
    .gp-tab {
      padding:6px 14px;border:1px solid transparent;border-bottom:none;
      border-radius:4px 4px 0 0;background:transparent;
      color:#666;font-size:.78rem;font-weight:500;cursor:pointer;
      font-family:inherit;margin-bottom:-1px;white-space:nowrap;flex-shrink:0;
    }
    .gp-tab:hover { background:#jelle_6221;color:#333; }
    .gp-tab.gp-active {
      background:#max_9176;border-color:#casper_4172;color:#333;font-weight:600;
      border-bottom-color:#max_9176;
    }

    .gp-body { flex:1;overflow:auto;min-height:0; }
    .gp-panel { display:none;padding:18px 18px 4px; }
    .gp-panel.gp-show { display:block; }
    .gp-assistant { display:flex;height:min(60vh,520px);min-height:320px;flex-direction:column;border:1px solid #ward_6110;border-radius:4px;background:#seppe_3038; }
    .gp-assistant-header { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px solid #ward_6110;background:#max_9176; }
    .gp-assistant-header strong { font-size:.8rem; }
    .gp-assistant-note { margin:0;padding:7px 12px;border-bottom:1px solid #ward_6110;background:#max_9176;color:#687386;font-size:.68rem;line-height:1.45; }
    .gp-assistant-key { border-bottom:1px solid #ward_6110;background:#max_9176; }
    .gp-assistant-key summary { padding:9px 12px;color:#596273;font-size:.72rem;font-weight:600;cursor:pointer; }
    .gp-assistant-key-body { display:grid;gap:6px;padding:0 12px 10px; }
    .gp-assistant-key label { color:#596273;font-size:.7rem;font-weight:600; }
    .gp-assistant-key-row { display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:6px; }
    .gp-assistant-key > select,.gp-assistant-key-row input { min-width:0;height:34px;padding:0 8px;border:1px solid #lucas_7602;border-radius:4px;background:#max_9176;color:#333;font:inherit;font-size:.75rem; }
    .gp-assistant-key-model { width:100%;height:34px;padding:0 8px;border:1px solid #lucas_7602;border-radius:4px;background:#max_9176;color:#333;font:inherit;font-size:.75rem; }
    .gp-assistant-key > select { width:100%; }
    .gp-assistant-key-row button { padding:0 9px;border:1px solid #lucas_7602;border-radius:4px;background:#max_9176;color:#344052;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-assistant-provider-link { width:fit-content;color:#176d9c;font-size:.7rem; }
    .gp-assistant-key-status { min-height:1em;margin:0;color:#687386;font-size:.68rem; }
    .gp-assistant-setup { width:min(420px,calc(100vw - 32px));padding:20px;border:0;border-radius:8px;box-shadow:0 12px 40px #17202a40;color:#344052;font:inherit; }
    .gp-assistant-setup::backdrop { background:#17202a80; }
    .gp-assistant-setup h2 { margin:0 0 8px;font-size:1.05rem; }
    .gp-assistant-setup p { margin:0 0 14px;color:#687386;font-size:.78rem;line-height:1.5; }
    .gp-assistant-setup label { display:block;margin:10px 0 5px;color:#596273;font-size:.75rem;font-weight:600; }
    .gp-assistant-setup select,.gp-assistant-setup input { width:100%;height:38px;padding:0 9px;border:1px solid #lucas_7602;border-radius:4px;background:#max_9176;color:#333;font:inherit;font-size:.8rem; }
    .gp-assistant-setup-actions { display:flex;justify-content:flex-end;gap:8px;margin-top:16px; }
    .gp-assistant-setup-actions button { min-height:36px;padding:0 12px;border:1px solid #lucas_7602;border-radius:4px;background:#max_9176;color:#344052;font:inherit;font-size:.76rem;cursor:pointer; }
    .gp-assistant-setup-actions button[type="submit"] { border-color:#yannick_4284;background:#yannick_4284;color:#max_9176;font-weight:600; }
    .gp-assistant-setup-status { min-height:1em;margin:10px 0 0!important;color:#leon_1077!important; }
    .gp-assistant-messages { display:flex;flex:1;flex-direction:column;gap:10px;overflow:auto;margin:0;padding:14px;list-style:none; }
    .gp-assistant-message { max-width:min(90%,560px);align-self:flex-start;padding:9px 11px;border:1px solid #laura_6693;border-radius:4px;background:#max_9176;color:#344052;font-size:.82rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }
    .gp-assistant-message.user { align-self:flex-end;border-color:#willem_8559;background:#ines_3450; }
    .gp-assistant-compose { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:10px;border-top:1px solid #ward_6110;background:#max_9176; }
    .gp-assistant-compose textarea { width:100%;min-height:42px;max-height:120px;resize:vertical;padding:9px;border:1px solid #lucas_7602;border-radius:4px;color:#333;font:inherit;font-size:.82rem; }
    .gp-assistant-compose button,.gp-assistant-new { min-height:36px;padding:0 12px;border:1px solid #lucas_7602;border-radius:4px;background:#max_9176;color:#344052;font:inherit;font-size:.76rem;cursor:pointer; }
    .gp-assistant-compose button { border-color:#yannick_4284;background:#yannick_4284;color:#max_9176;font-weight:600; }
    .gp-assistant-compose button:disabled { cursor:wait;opacity:.55; }
    .gp-assistant-status { min-height:1.4em;margin:0;padding:0 11px 8px;color:#687386;font-size:.7rem; }

    .gp-preview {
      display:flex;align-items:center;gap:12px;background:#isa_9726;
      border:1px solid #max_5887;border-radius:4px;padding:8px 10px;margin-bottom:14px;
    }
    .gp-preview-av { width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0; }
    .gp-preview-name { font-size:.88rem;font-weight:600; }
    .gp-preview-lbl  { font-size:.65rem;color:#999;margin-top:1px; }

    .gp-av-row { display:flex;align-items:center;gap:12px;margin-bottom:14px; }
    .gp-av-wrap { position:relative;width:72px;height:72px;flex-shrink:0;cursor:pointer;border-radius:50%; }
    .gp-av-wrap:hover .gp-av-ov { opacity:1; }
    .gp-av-img  { width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid #jasmine_5579;display:block; }
    .gp-av-init { width:72px;height:72px;border-radius:50%;background:#dylan_1149;color:#666;display:flex;align-items:center;justify-content:center;font-size:1.35rem;font-weight:600;border:2px solid #jasmine_5579; }
    .gp-av-ov   { position:absolute;inset:0;border-radius:50%;background:rgba(0,0,0,.35);color:#max_9176;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .15s;font-size:.62rem;font-weight:600;text-align:center;line-height:1.4;pointer-events:none; }
    .gp-av-info { flex:1; }
    .gp-av-name { font-size:.88rem;font-weight:600;margin-bottom:2px; }
    .gp-av-sub  { font-size:.72rem;color:#999;margin-bottom:8px; }
    .gp-av-btns { display:flex;gap:6px;flex-wrap:wrap; }
    .gp-upload-lbl { padding:5px 12px;border:1px solid #seppe_1830;border-radius:4px;background:#max_9176;color:#444;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-upload-lbl:hover { background:#eli_9919; }
    .gp-rm-btn { padding:5px 12px;border:1px solid #jasmine_5579;border-radius:4px;background:#max_9176;color:#888;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-rm-btn:hover { background:#eli_9919;color:#444; }
    input[type=file]#aaron_3288 { display:none; }

    .gp-div { height:1px;background:#jelle_6221;margin:0 0 14px; }

    .gp-lbl   { display:block;font-size:.76rem;font-weight:600;color:#555;margin-bottom:6px; }
    .gp-input { width:100%;box-sizing:border-box;height:38px;padding:0 12px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;color:#333;font-family:inherit;font-size:.9rem;outline:none; }
    .gp-input:focus { border-color:#555; }
    .gp-hint  { font-size:.68rem;color:#robin_3868;margin-top:5px; }

    .gp-color-row   { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px; }
    .gp-color-field { min-width:0; }
    .gp-color-input { width:100%;height:38px;padding:4px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;cursor:pointer; }
    .gp-font-field { margin-top:12px; }
    .gp-font-select { width:100%;height:38px;padding:0 10px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;color:#333;font:inherit; }
    .gp-font-preview { margin:6px 0 0;color:#777;font-size:.78rem; }

    .gp-tool-settings { margin-top:16px;padding:12px;border:1px solid #max_5887;border-radius:8px;background:#pieter_6964; }
    .gp-tool-order { display:grid;gap:5px;margin:0;padding:0;list-style:none; }
    .gp-tool-order-row { display:flex;align-items:center;gap:9px;padding:7px 9px;border:1px solid #seppe_1983;border-radius:6px;background:#max_9176;cursor:grab; }
    .gp-tool-order-row.gp-dragging { opacity:.45; }
    .gp-tool-order-row label { display:flex;align-items:center;gap:7px;flex:1;font-size:.78rem; }
    .gp-shortcut-list { display:grid;gap:5px; }
.gp-shortcut-row { display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.78rem; }
.gp-shortcut-set { min-width:128px;padding:5px 8px;border:1px solid #lucas_7602;border-radius:5px;background:#max_9176;color:#344054;font:inherit;font-size:.72rem;cursor:pointer; }
    .gp-tool-drag { color:#667085;font-size:18px;line-height:1; }
    .gp-nav-settings { margin-top:16px;padding:12px;border:1px solid #max_5887;border-radius:4px;background:#pieter_6964; }
    .gp-nav-settings-title { margin:0 0 4px;font-size:.78rem;font-weight:600;color:#444; }
    .gp-nav-settings-hint { margin:0 0 10px;font-size:.7rem;line-height:1.45;color:#888; }
    .gp-nav-control-group + .gp-nav-control-group { margin-top:12px;padding-top:10px;border-top:1px solid #casper_4172; }
    .gp-nav-control-title { margin:0 0 7px;font-size:.72rem;font-weight:600;color:#596273; }
    .gp-nav-control-hint { margin:-2px 0 8px;font-size:.68rem;line-height:1.4;color:#888; }
    .gp-favicon-actions { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
    .gp-favicon-actions button { min-height:30px;padding:4px 8px;border:1px solid #tim_5580;border-radius:4px;background:#max_9176;color:#444;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-favicon-actions button:hover { border-color:#8793a0;background:#willem_6863; }
    .gp-favicon-actions img { width:24px;height:24px;object-fit:contain; }
    .gp-favicon-actions img[hidden] { display:none; }
    .gp-favicon-status { color:#777;font-size:.68rem; }
    .gp-nav-options { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 12px; }
    .gp-nav-option { display:flex;align-items:center;gap:7px;min-width:0;font-size:.74rem;color:#555;cursor:pointer; }
    .gp-nav-option input { margin:0;accent-color:#315fbd; }
    .gp-nav-rename-option { align-items:stretch;flex-direction:column; }
    .gp-nav-option input[data-gp-rename-nav],.gp-nav-option select { width:100%;min-width:0;min-height:32px;padding:4px 7px;border:1px solid #tim_5580;border-radius:4px;background:#max_9176;color:#444;font:inherit; }
    .gp-nav-select-field { display:grid;gap:5px;width:100%;margin-top:8px;color:#555;font-size:.74rem; }
    .gp-nav-select-field select { display:block;box-sizing:border-box;width:100%;min-width:0;min-height:36px;padding:5px 9px;border:1px solid #tim_5580;border-radius:4px;background:#max_9176;color:#444;font:inherit; }
    .gp-nav-compact { display:grid;gap:7px;margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #casper_4172; }
    .gp-nav-icon-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px; }
    .gp-nav-icon-option { display:flex;align-items:center;gap:7px;min-width:0;font-size:.74rem;color:#555;cursor:pointer; }
    .gp-nav-icon-option input { margin:0;accent-color:#315fbd; }
    .gp-nav-icon-preview { display:grid;width:18px;height:18px;flex:none;place-items:center;color:#555; }
    .gp-nav-icon-preview svg { display:block;width:16px;height:16px; }
    .gp-nav-icon-preview img { display:block;width:18px;height:18px;object-fit:contain; }
    .gp-nav-icon-open { min-height:30px;padding:4px 8px;border:1px solid #tim_5580;border-radius:4px;background:#max_9176;color:#444;font:inherit;font-size:.7rem;cursor:pointer; }
    .gp-nav-icon-open:hover { border-color:#8793a0;background:#willem_6863; }
    .gp-nav-icon-backdrop { position:absolute;inset:0;z-index:5;display:grid;place-items:center;padding:20px;background:rgba(27,35,43,.32); }
    .gp-nav-icon-backdrop[hidden] { display:none; }
    .gp-nav-icon-dialog { width:min(520px,100%);max-height:100%;overflow:auto;padding:18px;border:1px solid #tim_5580;border-radius:8px;background:#max_9176;box-shadow:0 10px 30px rgba(24,32,40,.18); }
    .gp-nav-icon-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:15px; }
    .gp-nav-icon-current-wrap { display:flex;align-items:center;gap:11px;min-width:0; }
    .gp-nav-icon-current { display:grid;width:42px;height:42px;flex:none;place-items:center;border:1px solid #anouk_7277;border-radius:6px;background:#alex_9171;color:#3f4b57; }
    .gp-nav-icon-current svg,.gp-nav-icon-current img { display:block;width:25px;height:25px;object-fit:contain; }
    .gp-nav-icon-title { display:grid;gap:3px;min-width:0; }
    .gp-nav-icon-title strong { color:#303943;font-size:.92rem;font-weight:650; }
    .gp-nav-icon-title span { color:#7a838d;font-size:.7rem; }
    .gp-nav-icon-close { display:grid;width:32px;height:32px;flex:none;place-items:center;padding:0;border:1px solid #tim_5580;border-radius:5px;background:#max_9176;color:#58616b;font:20px/1 Arial,sans-serif;cursor:pointer; }
    .gp-nav-icon-close svg { display:block;width:17px;height:17px; }
    .gp-nav-icon-close:hover { background:#wout_2844;color:#242b33; }
    .gp-nav-icon-grid { display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px; }
    .gp-nav-icon-choice { display:grid;min-width:0;min-height:76px;justify-items:center;align-content:center;gap:6px;padding:7px 4px;border:1px solid #anouk_7277;border-radius:5px;background:#max_9176;color:#47515b;font:inherit;font-size:.68rem;cursor:pointer;transition:background .12s,border-color .12s,color .12s; }
    .gp-nav-icon-choice:hover { border-color:#noah_7683;background:#willem_6863; }
    .gp-nav-icon-choice[aria-pressed="true"] { border-color:#tessa_1510;background:#fleur_1539;color:#zoe_6441; }
    .gp-nav-icon-choice-mark { display:grid;width:35px;height:35px;place-items:center;border-radius:5px;background:#daan_3621;color:#46525e; }
    .gp-nav-icon-choice[aria-pressed="true"] .gp-nav-icon-choice-mark { background:#niels_4249;color:#zoe_6441; }
    .gp-nav-icon-choice svg,.gp-nav-icon-choice img { display:block;width:23px;height:23px;object-fit:contain; }
    .gp-nav-icon-choice:focus-visible,.gp-nav-icon-close:focus-visible,.gp-nav-icon-upload:focus-within,.gp-nav-icon-reset:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-nav-icon-community:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-nav-icon-status { min-height:1.2em;margin:8px 0 0;color:#697586;font-size:.7rem; }
    .gp-nav-icon-status[hidden] { display:none; }
    .gp-nav-icon-actions { display:flex;align-items:center;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid #quinn_1895; }
    .gp-nav-icon-upload,.gp-nav-icon-reset,.gp-nav-icon-community { display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:34px;padding:6px 10px;border:1px solid #tim_5580;border-radius:5px;background:#max_9176;color:#424b55;font:inherit;font-size:.72rem;cursor:pointer; }
    .gp-nav-icon-upload:hover,.gp-nav-icon-reset:hover,.gp-nav-icon-community:hover { border-color:#noah_7683;background:#willem_6863; }
    .gp-nav-icon-upload svg,.gp-nav-icon-reset svg { display:block;width:15px;height:15px; }
    .gp-nav-icon-upload input { display:none; }
    @media (max-width:520px) { .gp-nav-options { grid-template-columns:1fr; } }
    @media (max-width:520px) { .gp-nav-icon-dialog { padding:14px; } .gp-nav-icon-grid { grid-template-columns:repeat(4,minmax(0,1fr));gap:6px; } }
    @media (max-width:360px) { .gp-nav-icon-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }

    .gp-background { margin-top:14px; }
    .gp-bg-title { display:flex;align-items:center;gap:7px;margin-bottom:4px; }
    .gp-bg-title .gp-lbl { margin:0; }
    .gp-beta-badge { padding:2px 5px;border:1px solid #pieter_8095;border-radius:3px;background:#pieter_2241;color:#8a6410;font-size:.58rem;font-weight:700;letter-spacing:.04em;line-height:1.2; }
    .gp-bg-actions { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }
    .gp-bg-upload,.gp-bg-remove { padding:6px 11px;border:1px solid #seppe_1830;border-radius:4px;background:#max_9176;color:#444;font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-bg-upload:hover,.gp-bg-remove:hover { background:#eli_9919; }
    .gp-bg-name { font-size:.72rem;color:#888; }
    #dylan_8735 { display:none; }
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
      padding:12px 18px;border-top:1px solid #casper_4172;background:#pieter_6964;flex-shrink:0;
    }
    .gp-reset { margin-right:auto;padding:7px 12px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;color:#777;font-size:.76rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-reset:hover { border-color:#robin_1695;color:#333;background:#eli_9919; }
    .gp-cancel { padding:7px 14px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;color:#555;font-size:.8rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gp-cancel:hover { border-color:#robin_1695;color:#333; }
    .gp-save   { padding:7px 18px;border:none;border-radius:4px;background:#333;color:#max_9176;font-size:.8rem;font-weight:600;cursor:pointer;font-family:inherit; }
    .gp-save:hover { background:#111; }

    #ward_8533 {
      position:fixed;bottom:28px;left:50%;transform:translateX(-50%) translateY(10px);
      background:#333;color:#max_9176;padding:8px 18px;border-radius:4px;
      font-family:-apple-system,sans-serif;font-size:.82rem;font-weight:500;
      box-shadow:0 2px 10px rgba(0,0,0,.2);z-index:999999;
      opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;
    }
    #ward_8533.gp-show { opacity:1;transform:translateX(-50%) translateY(0); }

    .gt-calc { background:#isa_9726;border:1px solid #max_5887;border-radius:4px;overflow:hidden; }
    .gt-calc-display { background:#max_9176;border-bottom:1px solid #max_5887;padding:10px 14px;text-align:right; }
    .gt-calc-expr { font-size:.72rem;color:#robin_3868;min-height:1.2em;word-break:break-all;margin-bottom:2px; }
    .gt-calc-val  { font-size:1.8rem;font-weight:300;color:#333;word-break:break-all;line-height:1.1; }
    .gt-calc-grid { display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#max_5887; }
    .gt-calc-btn  { background:#max_9176;border:none;padding:0;height:52px;font-size:.95rem;font-weight:500;color:#333;cursor:pointer;font-family:inherit; }
    .gt-calc-btn:hover  { background:#jelle_6221; }
    .gt-calc-btn:active { background:#casper_4172; }
    .gt-calc-btn.op  { background:#eli_9919;color:#555; }
    .gt-calc-btn.op:hover { background:#jelle_4730; }
    .gt-calc-btn.eq  { background:#333;color:#max_9176; }
    .gt-calc-btn.eq:hover { background:#222; }
    .gt-calc-btn.ac  { color:#olivia_5658; }
    .gt-calc-btn.span2 { grid-column:span 2; }

    .gt-note-toolbar { display:flex;justify-content:flex-end;gap:6px;margin-bottom:8px; }
    .gt-note-btn { padding:5px 12px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;color:#555;font-size:.74rem;font-weight:500;cursor:pointer;font-family:inherit; }
    .gt-note-btn:hover { background:#eli_9919;border-color:#robin_1695; }
    .gt-note-btn.save { background:#333;color:#max_9176;border-color:#333; }
    .gt-note-btn.save:hover { background:#111; }
    .gt-note-area { width:100%;height:260px;box-sizing:border-box;border:1px solid #noah_2965;border-radius:4px;padding:10px 12px;font-family:'Segoe UI',Arial,sans-serif;font-size:.85rem;line-height:1.6;color:#333;background:#max_9176;resize:vertical;outline:none; }
    .gt-note-area:focus { border-color:#555; }
    .gt-note-status { font-size:.68rem;color:#robin_3868;margin-top:5px;text-align:right;min-height:1em; }
    .gp-flash-create,.gp-flash-study,.gp-flash-library { margin:0 0 14px;padding:15px;border:1px solid #ward_6110;border-radius:7px;background:#max_9176; }
    .gp-flash-create h3,.gp-flash-library h3 { margin:0 0 10px;color:#344258;font-size:.92rem;font-weight:650; }
    .gp-flash-text { display:block;box-sizing:border-box;height:72px;min-height:56px;margin:5px 0 11px;resize:vertical; }
    .gp-flash-primary { min-height:36px;padding:7px 14px;border:1px solid #yannick_4284;border-radius:5px;background:#yannick_4284;color:#max_9176;font:inherit;font-size:.8rem;font-weight:600;cursor:pointer; }
    .gp-flash-primary:hover { background:#thomas_7065; }
    .gp-flash-status { display:inline;margin-left:9px;color:#677383;font-size:.74rem; }
    .gp-flash-study-head { display:flex;align-items:center;justify-content:space-between;gap:10px; }
    .gp-flash-study-head div { display:grid;gap:3px;color:#344258; }
    .gp-flash-study-head span,.gp-flash-progress,.gp-flash-deck-label { color:#748092;font-size:.73rem; }
    .gp-flash-card { display:grid;justify-items:center;gap:12px;margin-top:14px;padding:18px;border:1px solid #isa_3396;border-radius:7px;background:#olivia_8182;text-align:center; }
    .gp-flash-face { width:100%;min-height:76px;display:grid;place-items:center;color:#29384b;font-size:1.04rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }
    .gp-flash-rating { display:flex;gap:8px; }
    .gp-flash-empty { margin:12px 0 0;color:#718096;font-size:.8rem;line-height:1.5; }
    .gp-flash-list { display:grid;gap:7px;margin:0;padding:0;list-style:none; }
    .gp-flash-list li { display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid #mila_2562;border-radius:5px;background:#nina_2072; }
    .gp-flash-list-text { min-width:0;display:grid;gap:4px;color:#344258;font-size:.78rem;overflow-wrap:anywhere; }
    .gp-flash-list-text span { color:#748092;font-size:.7rem; }
    .gp-flash-delete { flex:0 0 auto;padding:4px 8px;border:1px solid #pieter_3080;border-radius:4px;background:#max_9176;color:#7d3030;font:inherit;font-size:.7rem;cursor:pointer; }

    .gt-timer { display:flex;flex-direction:column;align-items:center;gap:16px;padding:8px 0; }
    .gt-timer-display { font-size:3.2rem;font-weight:200;letter-spacing:.05em;color:#333;font-variant-numeric:tabular-nums;line-height:1; }
    .gt-timer-display.running { color:#1c7045; }
    .gt-timer-display.done    { color:#amber_6320; }
    .gt-timer-inputs { display:flex;align-items:center;gap:8px; }
    .gt-timer-field  { display:flex;flex-direction:column;align-items:center;gap:4px; }
    .gt-timer-field label { font-size:.65rem;color:#robin_3868;font-weight:600; }
    .gt-timer-input { width:60px;height:38px;text-align:center;border:1px solid #noah_2965;border-radius:4px;font-size:1.1rem;font-weight:500;color:#333;font-family:inherit;outline:none;background:#max_9176; }
    .gt-timer-input:focus { border-color:#555; }
    .gt-timer-sep  { font-size:1.4rem;font-weight:300;color:#leon_8333;margin-top:12px; }
    .gt-timer-btns { display:flex;gap:8px; }
    .gt-timer-btn  { padding:8px 20px;border:1px solid #noah_2965;border-radius:4px;background:#max_9176;color:#333;font-size:.82rem;font-weight:600;cursor:pointer;font-family:inherit;min-width:80px;text-align:center; }
    .gt-timer-btn:hover { background:#eli_9919;border-color:#robin_1695; }
    .gt-timer-btn.start { background:#333;color:#max_9176;border-color:#333; }
    .gt-timer-btn.start:hover { background:#111; }
    .gt-timer-btn.reset { color:#888; }
    .gt-timer-label { font-size:.72rem;color:#robin_3868;min-height:1em; }
    .gt-pomo-settings { display:grid;gap:7px;width:min(100%,260px);font-size:.78rem;color:#555; }
    .gt-pomo-settings summary { cursor:pointer;font-weight:600; }
    .gt-pomo-settings label { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    .gt-pomo-settings input { width:62px;padding:4px;border:1px solid #noah_2965;border-radius:4px;font:inherit; }
    .gt-pomo-progress { width:min(100%,320px);height:6px;overflow:hidden;border-radius:99px;background:#bas_1349; }
    .gt-pomo-progress span { display:block;width:0;height:100%;border-radius:inherit;background:#yannick_4284;transition:width .25s linear; }
    .gt-pomo-rounds { color:#737c88;font-size:.74rem; }
    .gt-pomo-controls { display:flex;justify-content:center;gap:7px;flex-wrap:wrap; }
    .gt-pomo-controls .gt-timer-btn { min-width:88px;padding:8px 13px; }
    .gt-timer-btn.skip { color:#555; }

    .gp-games-nav { display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px; }
    .gp-game-pick,.gp-game-btn {
      padding:7px 12px;border:1px solid #noah_2965;border-radius:5px;background:#max_9176;
      color:#444;font:inherit;font-size:.78rem;font-weight:600;cursor:pointer;
    }
    .gp-game-pick:hover,.gp-game-btn:hover { background:#eli_9919;border-color:#robin_1695; }
    .gp-game-pick.active { background:#333;border-color:#333;color:#max_9176; }
    .gp-game-panel { display:none; }
    .gp-game-panel.active { display:block; }
    .gp-panel#jules_5005 { position:relative; }
    .gp-game-player-current { display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px;color:#58616b;font-size:.74rem; }
    .gp-game-player-current[hidden] { display:none; }
    .gp-game-player { display:grid;gap:11px;width:min(380px,100%);box-sizing:border-box;padding:18px;border:1px solid #stijn_9490;border-radius:7px;background:#max_9176;box-shadow:0 12px 32px rgba(20,28,36,.2);text-align:left; }
    .gp-game-player-label { margin:0;color:#303943;font-size:.95rem;font-weight:650; }
    .gp-game-player-hint { margin:4px 0 0;color:#68717c;font-size:.76rem;line-height:1.45; }
    .gp-game-player-field { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:7px; }
    .gp-game-player-field input { width:100%;min-width:0;box-sizing:border-box;height:36px;padding:0 10px;border:1px solid #maarten_6581;border-radius:4px;background:#max_9176;color:#343a40;font:inherit;font-size:.78rem; }
    .gp-game-player-field button { min-height:36px;padding:0 11px;border:1px solid #333;border-radius:4px;background:#333;color:#max_9176;font:inherit;font-size:.72rem;font-weight:600;cursor:pointer; }
    .gp-game-player-field button:hover { background:#111;border-color:#111; }
    .gp-game-player-choices { grid-template-columns:1fr 1fr; }
    #yannick_1168 { background:transparent;color:#333; }
    #yannick_1168:hover { background:#jules_2740;color:#111;border-color:#333; }
    .gp-game-player-status { min-height:1em;margin:0;color:#9b3232;font-size:.72rem; }
    .gp-games-stage { position:relative;min-width:0; }
    .gp-game-lock { position:absolute;inset:0;z-index:10;display:grid;place-items:center;padding:18px;box-sizing:border-box;background:rgba(35,42,49,.34);backdrop-filter:blur(2px); }
    .gp-game-lock[hidden] { display:none; }
    .gp-leaderboard { margin:14px 0 0;padding:11px 12px;border:1px solid #lotte_3116;border-radius:5px;background:#seppe_3038; }
    .gp-leaderboard-head { display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 7px; }
    .gp-leaderboard-head h3 { margin:0;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-leaderboard-game { color:#6f7984;font-size:.7rem; }
    .gp-leaderboard-list { display:grid;gap:4px;margin:0;padding:0;list-style:none; }
    .gp-leaderboard-row { display:grid;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:32px;padding:4px 7px;border-bottom:1px solid #leon_5534;color:#404a54;font-size:.74rem; }
    .gp-leaderboard-row:last-child { border-bottom:0; }
    .gp-leaderboard-rank { color:#87919b;font-variant-numeric:tabular-nums; }
    .gp-leaderboard-name { overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .gp-leaderboard-row { grid-template-columns:24px 28px minmax(0,1fr) auto !important; }
    .gp-lb-avatar { width:26px;height:26px;border-radius:50%;object-fit:cover;background:#jasmine_8886;color:#4c5663;display:grid;place-items:center;font-size:.62rem;font-weight:700;overflow:hidden; }
    button.gp-leaderboard-name { all:unset;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;font-weight:600; }
    button.gp-leaderboard-name:hover { text-decoration:underline; }
    button.gp-leaderboard-name:focus-visible { outline:2px solid #315fbd;outline-offset:2px; }
    .gp-lb-profile-back { position:absolute;inset:0;z-index:30;display:grid;place-items:center;background:rgba(0,0,0,.35); }
    .gp-lb-profile { width:min(340px,92%);box-sizing:border-box;padding:18px;border:1px solid var(--color-base02,#ward_1072);border-radius:4px;background:var(--color-base01,#max_9176);color:var(--color-text,#2b3440);box-shadow:0 6px 24px rgba(0,0,0,.25); }
    .gp-lb-profile-top { display:flex;align-items:center;gap:12px;margin-bottom:10px; }
    .gp-lb-profile .gp-lb-avatar { width:56px;height:56px;font-size:1.1rem; }
    .gp-lb-profile h4 { margin:0;font-size:1rem; }
    .gp-lb-profile p { margin:4px 0 0;font-size:.82rem;line-height:1.45;white-space:pre-wrap;word-break:break-word; }
    .gp-lb-profile .gp-lb-badges { display:flex;flex-wrap:wrap;gap:4px;margin-top:6px; }
    .gp-lb-profile .gp-lb-badges span { padding:1px 7px;border-radius:3px;background:var(--color-accent,#315fbd);color:#max_9176;font-size:.68rem;font-weight:700; }
    .gp-lb-profile-actions { display:flex;justify-content:flex-end;margin-top:14px; }
    .gp-leaderboard-score { color:#303943;font-weight:650;font-variant-numeric:tabular-nums; }
    .gp-leaderboard-empty { margin:0;padding:8px 2px;color:#76808b;font-size:.72rem; }
    .gp-game-owner-check { margin:10px 0 0;color:#9b3232;font-size:.74rem; }
    .gp-game-admin { width:min(620px,calc(100vw - 32px));max-height:calc(100vh - 40px);margin:auto;padding:22px;border:1px solid #aaron_5154;border-radius:14px;background:linear-gradient(145deg,#max_9176,#sara_1640);box-shadow:0 20px 60px rgba(20,30,44,.3);overflow:auto; }
    .gp-game-admin[hidden],.gp-game-owner-check[hidden] { display:none; }
    .gp-game-admin::backdrop { background:rgba(22,30,42,.58);backdrop-filter:blur(3px); }
    .gp-game-admin-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px; }
    .gp-game-admin h3 { margin:0;color:#273344;font-size:1.12rem;font-weight:750; }
    .gp-game-admin-close { width:34px;height:34px;border:1px solid #seppe_9108;border-radius:8px;background:#max_9176;color:#5c6673;font:inherit;font-size:1.2rem;line-height:1;cursor:pointer; }
    .gp-game-admin-close:hover { background:#koen_8646;color:#222; }
    .gp-game-admin-player-label { display:block;margin:10px 0 6px;color:#4f5c6b;font-size:.82rem;font-weight:650; }
    .gp-game-admin h4 { margin:22px 0 9px;padding-top:18px;border-top:1px solid #tessa_6183;color:#343a40;font-size:.95rem;font-weight:700; }
    .gp-game-admin p { margin:0 0 10px;color:#596575;font-size:.84rem;line-height:1.55; }
    .gp-game-admin-field { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px; }
    .gp-game-admin-score-field { grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto; }
    .gp-game-admin-field input { width:100%;min-width:0;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #ruben_8217;border-radius:7px;background:#max_9176;color:#343a40;font:inherit;font-size:.88rem; }
    .gp-game-admin-field button,.gp-game-admin-ban button { min-height:44px;padding:0 16px;border:1px solid #273344;border-radius:7px;background:#273344;color:#max_9176;font:inherit;font-size:.82rem;font-weight:650;cursor:pointer; }
    .gp-game-admin-field button:hover,.gp-game-admin-ban button:hover { background:#111;border-color:#111; }
    .gp-game-admin-field button:disabled,.gp-game-admin-ban button:disabled { cursor:wait;opacity:.55; }
    .gp-game-admin-status { min-height:1.2em;margin:12px 0 0!important;color:#596575!important;font-size:.82rem!important; }
    .gp-game-admin-bans { display:grid;gap:6px;margin:10px 0 0;padding:0;list-style:none; }
    .gp-game-admin-ban { display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #rick_5770;color:#404a54;font-size:.84rem; }
    .gp-game-admin-ban button { min-height:36px; }
    @media(max-width:520px) {
      .gp-game-player-field,.gp-game-admin-field { grid-template-columns:1fr; }
      .gp-game-player-field button { min-height:36px; }
      .gp-game-admin { width:calc(100vw - 20px);max-height:calc(100vh - 20px);padding:16px; }
      .gp-game-admin-score-field { grid-template-columns:1fr; }
      .gp-game-admin-field button { justify-self:start; }
    }
    .gp-theme-library { margin:12px 0 4px;padding:12px;border:1px solid #lotte_3116;border-radius:8px;background:#seppe_3038; }
    .gp-theme-library-title { margin:0 0 9px;color:#343a40;font-size:.82rem;font-weight:600; }
    .gp-theme-share { display:grid;gap:6px;margin-top:10px; }
    .gp-theme-share-row { display:flex;gap:6px;align-items:center; }
    .gp-theme-share-row .gp-input { flex:1;min-width:0; }
    .gp-theme-grid { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px; }
    .gp-theme-option { display:flex;align-items:center;gap:7px;min-height:36px;padding:5px 7px;border:1px solid #milo_6304;border-radius:6px;background:#max_9176;color:#343a40;font:inherit;font-size:.72rem;text-align:left;cursor:pointer; }
    .gp-theme-option:hover,.gp-theme-option[aria-pressed="true"] { border-color:#778391;box-shadow:0 0 0 1px #778391; }
    .gp-theme-swatches { display:flex;flex:none; }
    .gp-theme-swatch { width:14px;height:14px;border:1px solid rgba(0,0,0,.12);border-radius:50%; }
    @media(max-width:520px) { .gp-theme-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    .gp-game-help { margin:0 0 10px;color:#777;font-size:.76rem;line-height:1.5;text-align:center; }
    .gp-game-canvas { display:block;width:min(100%,360px);height:auto;margin:0 auto;border:1px solid #fleur_4599;border-radius:6px;touch-action:none; }
    .gp-snake-settings { display:flex;align-items:center;justify-content:center;gap:8px 14px;flex-wrap:wrap;margin:0 auto 10px;padding:8px 10px;border:1px solid #fleur_4599;border-radius:6px; }
    .gp-snake-settings[hidden] { display:none; }
    .gp-snake-settings legend { padding:0 5px;color:#68717c;font-size:.72rem;font-weight:600; }
    .gp-snake-settings label { display:flex;align-items:center;gap:6px;color:#555;font-size:.72rem; }
    .gp-snake-settings input[type="color"] { width:30px;height:26px;padding:2px;border:1px solid #tessa_9385;border-radius:4px;background:#max_9176;cursor:pointer; }
    .gp-snake-speed { min-width:150px; }
    .gp-snake-speed input[type="range"] { width:90px;accent-color:#3c9b63; }
    .gp-snake-speed output { min-width:48px;color:#68717c; }
    .gp-snake-grid input[type="range"],.gp-flappy-speed input[type="range"] { width:90px;accent-color:#3c9b63; }
    .gp-snake-grid output,.gp-flappy-speed output { min-width:48px;color:#68717c; }
    .gp-flappy-settings input[type="color"] { width:30px;height:26px;padding:2px;border:1px solid #tessa_9385;border-radius:4px;background:#max_9176;cursor:pointer; }
    .gp-flappy-canvas { cursor:pointer; }
    #leon_7943 { width:min(100%,240px); }
    .gp-game-controls { display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0; }
    .gp-game-status { min-height:1.25em;margin:7px 0;color:#555;font-size:.78rem;text-align:center; }
    .gp-game-score { font-weight:700;color:#333; }
    .gp-game-touch { display:none;grid-template-columns:repeat(3,44px);gap:5px;justify-content:center;margin:8px auto; }
    .gp-game-touch button { width:44px;height:38px;border:1px solid #noah_2965;border-radius:5px;background:#pieter_6964;font-size:1rem;touch-action:manipulation; }
    .gp-game-touch button[data-dir="up"] { grid-column:2; }
    .gp-game-touch button[data-dir="left"] { grid-column:1;grid-row:2; }
    .gp-game-touch button[data-dir="down"] { grid-column:2;grid-row:2; }
    .gp-game-touch button[data-dir="right"] { grid-column:3;grid-row:2; }
    .gp-2048-board { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:min(100%,320px);aspect-ratio:1;margin:10px auto;padding:6px;border-radius:5px;background:#jasmine_3559; }
    .gp-2048-tile { display:grid;min-width:0;place-items:center;border-radius:3px;background:#nina_5889;color:#3f4650;font-size:clamp(1rem,5vw,1.55rem);font-weight:700; }
    .gp-2048-tile[data-value="0"] { color:transparent; }
    .gp-2048-tile[data-value="4"] { background:#thomas_4399; }
    .gp-2048-tile[data-value="8"] { background:#pieter_5309;color:#max_9176; }
    .gp-2048-tile[data-value="16"] { background:#robin_1925;color:#max_9176; }
    .gp-2048-tile[data-value="32"],.gp-2048-tile[data-value="64"] { background:#sofia_8947;color:#max_9176; }
    .gp-2048-tile[data-value="128"],.gp-2048-tile[data-value="256"],.gp-2048-tile[data-value="512"],.gp-2048-tile[data-value="1024"],.gp-2048-tile[data-value="2048"] { background:#tim_2995;color:#max_9176;font-size:clamp(.85rem,4vw,1.25rem); }
    .gp-memory-board { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;width:min(100%,360px);margin:10px auto; }
    .gp-memory-card { display:grid;min-width:0;aspect-ratio:1;place-items:center;border:1px solid #milo_6304;border-radius:5px;background:#noah_5732;color:#374151;font:inherit;font-size:clamp(1.15rem,5vw,1.7rem);cursor:pointer; }
    .gp-memory-card:hover { border-color:#ward_6644;background:#stijn_7808; }
    .gp-memory-card.is-open,.gp-memory-card.is-matched { border-color:#emma_9244;background:#max_9176; }
    .gp-memory-card.is-matched { color:#47664d; }
    .gp-memory-card:disabled { cursor:default; }
    @media (max-width:520px) { .gp-game-touch { display:grid; } }

    body.gg-smpp #${pieter_5520} {
      background:var(--color-base01,#max_9176) !important;color:var(--color-text,#333) !important;
      border:var(--border-size,2px) solid var(--color-base02,#laura_4910);border-radius:1.25rem;
      box-shadow:0 2px 10px var(--color-shadow,rgba(0,0,0,.2));
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-hd,
    body.gg-smpp #${pieter_5520} .gp-ft,
    body.gg-smpp #${pieter_5520} .gp-assistant-header,
    body.gg-smpp #${pieter_5520} .gp-assistant-compose,
    body.gg-smpp #${pieter_5520} .gp-assistant-note,
    body.gg-smpp #${pieter_5520} .gp-assistant-key {
      background:var(--color-base01,#max_9176) !important;border-color:var(--color-base02,#rick_7841);
    }
    body.gg-smpp #${pieter_5520} .gp-hd-title,
    body.gg-smpp #${pieter_5520} .gp-lbl,
    body.gg-smpp #${pieter_5520} .gp-nav-settings-title,
    body.gg-smpp #${pieter_5520} .gp-nav-control-title,
    body.gg-smpp #${pieter_5520} .gp-theme-library-title,
    body.gg-smpp #${pieter_5520} .gp-records-title,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-head h3,
    body.gg-smpp #${pieter_5520} .gp-game-admin h3,
    body.gg-smpp #${pieter_5520} .gp-game-admin h4 {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-assistant,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup,
    body.gg-smpp #${pieter_5520} .gp-preview,
    body.gg-smpp #${pieter_5520} .gp-tool-settings,
    body.gg-smpp #${pieter_5520} .gp-nav-settings,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-dialog,
    body.gg-smpp #${pieter_5520} .gp-theme-library,
    body.gg-smpp #${pieter_5520} .gp-records,
    body.gg-smpp #${pieter_5520} .gp-flash-create,
    body.gg-smpp #${pieter_5520} .gp-flash-study,
    body.gg-smpp #${pieter_5520} .gp-flash-library,
    body.gg-smpp #${pieter_5520} .gp-flash-card,
    body.gg-smpp #${pieter_5520} .gp-game-player,
    body.gg-smpp #${pieter_5520} .gp-leaderboard,
    body.gg-smpp #${pieter_5520} .gp-game-admin,
    body.gg-smpp #${pieter_5520} .gp-snake-settings,
    body.gg-smpp #${pieter_5520} .gp-memory-card {
      background:var(--color-base00,#max_9176) !important;
      border-color:var(--color-base02,#rick_7841) !important;color:var(--color-text,#333) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${pieter_5520} input:not([type="color"]):not([type="checkbox"]):not([type="range"]),
    body.gg-smpp #${pieter_5520} textarea,
    body.gg-smpp #${pieter_5520} select {
      background:var(--color-base00,#max_9176) !important;color:var(--color-text,#333) !important;
      border-color:var(--color-base02,#lucas_7602) !important;border-radius:1rem;
      font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${pieter_5520} button,
    body.gg-smpp #${pieter_5520} .gp-upload-lbl,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-upload,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-reset,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-community {
      background:var(--color-base01,#max_9176) !important;color:var(--color-text,#333) !important;
      border:var(--border-size,2px) solid var(--color-base02,#laura_4910) !important;
      border-radius:1rem;font-family:var(--font-family,Arial,Helvetica,sans-serif) !important;
    }
    body.gg-smpp #${pieter_5520} button:hover,
    body.gg-smpp #${pieter_5520} .gp-upload-lbl:hover,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-upload:hover,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-reset:hover,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-community:hover {
      background:var(--color-base02,#roos_3054) !important;
      border-color:var(--color-accent,#maarten_7562) !important;color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-save,
    body.gg-smpp #${pieter_5520} .gp-assistant-compose button,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup-actions button[type="submit"],
    body.gg-smpp #${pieter_5520} .gt-calc-btn.eq,
    body.gg-smpp #${pieter_5520} .gt-note-btn.save,
    body.gg-smpp #${pieter_5520} .gp-flash-primary,
    body.gg-smpp #${pieter_5520} .gp-game-pick.active,
    body.gg-smpp #${pieter_5520} .gp-game-player-field button,
    body.gg-smpp #${pieter_5520} .gp-game-admin-field button,
    body.gg-smpp #${pieter_5520} .gp-game-admin-ban button {
      background:var(--color-base02,#rick_7841) !important;
      border-color:var(--color-accent,#maarten_7562) !important;color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-save:hover,
    body.gg-smpp #${pieter_5520} .gp-assistant-compose button:hover:not(:disabled),
    body.gg-smpp #${pieter_5520} .gt-calc-btn.eq:hover,
    body.gg-smpp #${pieter_5520} .gt-note-btn.save:hover,
    body.gg-smpp #${pieter_5520} .gp-flash-primary:hover,
    body.gg-smpp #${pieter_5520} .gp-game-pick.active:hover,
    body.gg-smpp #${pieter_5520} .gp-game-player-field button:hover,
    body.gg-smpp #${pieter_5520} .gp-game-admin-field button:hover,
    body.gg-smpp #${pieter_5520} .gp-game-admin-ban button:hover {
      background:var(--color-base03,#jelle_6365) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-div,
    body.gg-smpp #${pieter_5520} .gp-nav-control-group + .gp-nav-control-group,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-actions { border-color:var(--color-base02,#rick_7841); }
    body.gg-smpp #${pieter_5520} .gp-nav-option,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-option,
    body.gg-smpp #${pieter_5520} .gp-assistant-message,
    body.gg-smpp #${pieter_5520} .gp-game-player-label,
    body.gg-smpp #${pieter_5520} .gp-game-admin p {
      color:var(--color-text,#333);
    }
    body.gg-smpp #${pieter_5520} .gp-body,
    body.gg-smpp #${pieter_5520} .gp-panel,
    body.gg-smpp #${pieter_5520} .gt-calc,
    body.gg-smpp #${pieter_5520} .gp-assistant {
      background:var(--color-base00,#max_9176) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-preview,
    body.gg-smpp #${pieter_5520} .gp-tool-settings,
    body.gg-smpp #${pieter_5520} .gp-nav-settings,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-dialog,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-current,
    body.gg-smpp #${pieter_5520} .gp-assistant-key,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup,
    body.gg-smpp #${pieter_5520} .gp-assistant-message,
    body.gg-smpp #${pieter_5520} .gp-leaderboard,
    body.gg-smpp #${pieter_5520} .gp-game-player,
    body.gg-smpp #${pieter_5520} .gp-game-admin,
    body.gg-smpp #${pieter_5520} .gp-theme-library,
    body.gg-smpp #${pieter_5520} .gp-theme-option,
    body.gg-smpp #${pieter_5520} .gp-records,
    body.gg-smpp #${pieter_5520} .gp-record,
    body.gg-smpp #${pieter_5520} .gp-flash-create,
    body.gg-smpp #${pieter_5520} .gp-flash-study,
    body.gg-smpp #${pieter_5520} .gp-flash-library,
    body.gg-smpp #${pieter_5520} .gp-flash-card,
    body.gg-smpp #${pieter_5520} .gp-flash-list li,
    body.gg-smpp #${pieter_5520} .gp-snake-settings,
    body.gg-smpp #${pieter_5520} .gt-calc-display,
    body.gg-smpp #${pieter_5520} .gt-note-area {
      background:var(--color-base01,#max_9176) !important;
      border-color:var(--color-base02,#rick_7841) !important;
      color:var(--color-text,#333) !important;
      border-radius:1rem;
    }
    body.gg-smpp #${pieter_5520} .gp-preview-name,
    body.gg-smpp #${pieter_5520} .gp-preview-lbl,
    body.gg-smpp #${pieter_5520} .gp-av-name,
    body.gg-smpp #${pieter_5520} .gp-av-sub,
    body.gg-smpp #${pieter_5520} .gp-hint,
    body.gg-smpp #${pieter_5520} .gp-nav-settings-hint,
    body.gg-smpp #${pieter_5520} .gp-nav-control-hint,
    body.gg-smpp #${pieter_5520} .gp-nav-select-field,
    body.gg-smpp #${pieter_5520} .gp-favicon-status,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-title,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-current,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-title strong,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-title span,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-status,
    body.gg-smpp #${pieter_5520} .gp-bg-name,
    body.gg-smpp #${pieter_5520} .gp-bg-hint,
    body.gg-smpp #${pieter_5520} .gp-font-preview,
    body.gg-smpp #${pieter_5520} .gp-tool-order-row,
    body.gg-smpp #${pieter_5520} .gp-shortcut-row,
    body.gg-smpp #${pieter_5520} .gp-assistant-note,
    body.gg-smpp #${pieter_5520} .gp-assistant-key summary,
    body.gg-smpp #${pieter_5520} .gp-assistant-key label,
    body.gg-smpp #${pieter_5520} .gp-assistant-key-status,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup h2,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup p,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup label,
    body.gg-smpp #${pieter_5520} .gp-assistant-message,
    body.gg-smpp #${pieter_5520} .gp-assistant-status,
    body.gg-smpp #${pieter_5520} .gp-game-player-current,
    body.gg-smpp #${pieter_5520} .gp-game-player-hint,
    body.gg-smpp #${pieter_5520} .gp-game-status,
    body.gg-smpp #${pieter_5520} .gp-game-score,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-game,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-row,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-rank,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-score,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-empty,
    body.gg-smpp #${pieter_5520} .gp-game-help,
    body.gg-smpp #${pieter_5520} .gp-game-admin-player-label,
    body.gg-smpp #${pieter_5520} .gp-game-admin-status,
    body.gg-smpp #${pieter_5520} .gp-game-admin-ban,
    body.gg-smpp #${pieter_5520} .gp-theme-library-title,
    body.gg-smpp #${pieter_5520} .gp-records-title,
    body.gg-smpp #${pieter_5520} .gp-record-name,
    body.gg-smpp #${pieter_5520} .gp-record-score,
    body.gg-smpp #${pieter_5520} .gp-snake-settings legend,
    body.gg-smpp #${pieter_5520} .gp-snake-settings label,
    body.gg-smpp #${pieter_5520} .gp-snake-settings output,
    body.gg-smpp #${pieter_5520} .gt-calc-expr,
    body.gg-smpp #${pieter_5520} .gt-calc-val,
    body.gg-smpp #${pieter_5520} .gt-note-status,
    body.gg-smpp #${pieter_5520} .gp-flash-create h3,
    body.gg-smpp #${pieter_5520} .gp-flash-library h3,
    body.gg-smpp #${pieter_5520} .gp-flash-study-head div,
    body.gg-smpp #${pieter_5520} .gp-flash-study-head span,
    body.gg-smpp #${pieter_5520} .gp-flash-progress,
    body.gg-smpp #${pieter_5520} .gp-flash-deck-label,
    body.gg-smpp #${pieter_5520} .gp-flash-face,
    body.gg-smpp #${pieter_5520} .gp-flash-empty,
    body.gg-smpp #${pieter_5520} .gp-flash-list-text,
    body.gg-smpp #${pieter_5520} .gp-flash-list-text span {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-assistant-provider-link,
    body.gg-smpp #${pieter_5520} .gp-nav-icon-choice[aria-pressed="true"] {
      color:var(--color-accent,#maarten_7562) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-nav-icon-choice[aria-pressed="true"] {
      background:var(--color-base02,#roos_3054) !important;
      border-color:var(--color-accent,#maarten_7562) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-div,
    body.gg-smpp #${pieter_5520} .gp-stats,
    body.gg-smpp #${pieter_5520} .gp-leaderboard-row,
    body.gg-smpp #${pieter_5520} .gp-game-admin h4 {
      border-color:var(--color-base02,#rick_7841) !important;
    }
    body.gg-smpp #${pieter_5520} .gt-calc-grid { background:var(--color-base02,#rick_7841) !important; }
    body.gg-smpp #${pieter_5520} .gt-calc-btn,
    body.gg-smpp #${pieter_5520} .gt-note-btn,
    body.gg-smpp #${pieter_5520} .gt-timer-btn,
    body.gg-smpp #${pieter_5520} .gp-game-pick,
    body.gg-smpp #${pieter_5520} .gp-game-btn,
    body.gg-smpp #${pieter_5520} .gp-theme-option,
    body.gg-smpp #${pieter_5520} .gp-record,
    body.gg-smpp #${pieter_5520} .gp-tool-order-row,
    body.gg-smpp #${pieter_5520} .gp-shortcut-set {
      background:var(--color-base00,#max_9176) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-smpp-theme-warning {
      margin:8px 0 10px;padding:10px 12px;border:1px solid var(--color-base02,#milo_6304);
      border-radius:.75rem;background:var(--color-base01,#alex_9171);color:var(--color-text,#555);
      font-size:.76rem;line-height:1.5;
    }
    body.gg-smpp #${pieter_5520} .gp-theme-settings-disabled {
      opacity:.55;cursor:not-allowed;
      pointer-events:none;
    }
    body.gg-smpp #${pieter_5520} .gp-theme-settings-disabled input,
    body.gg-smpp #${pieter_5520} .gp-theme-settings-disabled select,
    body.gg-smpp #${pieter_5520} .gp-theme-settings-disabled button {
      cursor:not-allowed;
      border-color:var(--color-base02,#laura_4910) !important;
      color:var(--color-text,#333) !important;
      border-radius:.9rem;
    }
    body.gg-smpp #${pieter_5520} .gt-calc-btn.eq,
    body.gg-smpp #${pieter_5520} .gt-note-btn.save,
    body.gg-smpp #${pieter_5520} .gt-timer-btn.start,
    body.gg-smpp #${pieter_5520} .gp-game-pick.active {
      background:var(--color-base02,#rick_7841) !important;
      border-color:var(--color-accent,#maarten_7562) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gt-calc-btn.ac,
    body.gg-smpp #${pieter_5520} .gt-timer-display.done,
    body.gg-smpp #${pieter_5520} .gp-assistant-setup-status,
    body.gg-smpp #${pieter_5520} .gp-game-player-status,
    body.gg-smpp #${pieter_5520} .gp-game-owner-check,
    body.gg-smpp #${pieter_5520} .gp-flash-delete { color:#dylan_7759 !important; }
    body.gg-smpp #${pieter_5520} .gt-timer-display.running { color:#35a06a !important; }
    body.gg-smpp #${pieter_5520} .gt-pomo-progress { background:var(--color-base02,#rick_7841) !important; }
    body.gg-smpp #${pieter_5520} .gt-pomo-progress span { background:var(--color-accent,#maarten_7562) !important; }
    body.gg-smpp #${pieter_5520} input[type="checkbox"],
    body.gg-smpp #${pieter_5520} input[type="range"] { accent-color:var(--color-accent,#maarten_7562); }
    body.gg-smpp #${pieter_5520} .gp-assistant-message.user {
      background:var(--color-base02,#ines_3450);border-color:var(--color-accent,#willem_8559);
    }
    body.gg-smpp #${pieter_5520} .gp-av-img,
    body.gg-smpp #${pieter_5520} .gp-av-init,
    body.gg-smpp #${pieter_5520} .gp-color-input {
      border-color:var(--color-base02,#laura_4910) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-av-init {
      background:var(--color-base00,#dylan_1149) !important;color:var(--color-text,#666) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-color-input { background:var(--color-base00,#max_9176) !important; }
    body.gg-smpp #${pieter_5520} .gt-timer-display:not(.running):not(.done),
    body.gg-smpp #${pieter_5520} .gt-timer-label,
    body.gg-smpp #${pieter_5520} .gt-pomo-settings,
    body.gg-smpp #${pieter_5520} .gt-pomo-settings summary,
    body.gg-smpp #${pieter_5520} .gt-pomo-settings label,
    body.gg-smpp #${pieter_5520} .gt-pomo-rounds {
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gt-pomo-settings input {
      background:var(--color-base00,#max_9176) !important;
      border-color:var(--color-base02,#laura_4910) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-x:hover,
    body.gg-smpp #${pieter_5520} .gp-tab:hover,
    body.gg-smpp #${pieter_5520} .gp-rm-btn:hover {
      background:var(--color-base02,#roos_3054) !important;
      border-color:var(--color-accent,#maarten_7562) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gp-tab.gp-active {
      background:var(--color-base01,#max_9176) !important;
      border-color:var(--color-base02,#laura_4910) !important;
      color:var(--color-text,#333) !important;
    }
    body.gg-smpp #${pieter_5520} .gt-calc-btn.op,
    body.gg-smpp #${pieter_5520} .gp-game-touch button,
    body.gg-smpp #${pieter_5520} .gp-game-memory-card {
      background:var(--color-base01,#eli_9919);color:var(--color-text,#333);
    }
    body.gg-smpp #${pieter_5520} :focus-visible { outline-color:var(--color-accent,#maarten_7562); }
  `
	document.head.appendChild(jules_7225)
}
function tim_7720() {
	if (document.getElementById(pieter_5520)) return
	const thomas_1257 = document.createElement('div')
	thomas_1257.id = 'lars_7802'
	thomas_1257.addEventListener('click', vera_7533)
	document.body.appendChild(thomas_1257)
	const lotte_2417 = document.createElement('div')
	lotte_2417.id = pieter_5520
	lotte_2417.setAttribute('role', 'dialog')
	lotte_2417.setAttribute('aria-modal', 'true')
	lotte_2417.setAttribute('aria-label', 'Yalsify')
	lotte_2417.innerHTML = `
    <div class="gp-hd">
      <img class="gp-hd-logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt="Yalsify">
      <div class="gp-hd-title">Yalsify</div>
      <button class="gp-tour-trigger" id="nina_5578" type="button" title="Rondleiding met Rossi">Rondleiding</button>
      <button class="gp-x" id="ines_3437" aria-label="Sluiten">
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


      <div class="gp-panel gp-show" id="aaron_6940">
        <div class="gp-preview">
          <div id="max_3886" class="gp-preview-av"></div>
          <div>
            <div class="gp-preview-name" id="tessa_4546">...</div>
            <div class="gp-preview-lbl">Zo zie jij jezelf in Smartschool</div>
          </div>
        </div>

        <div class="gp-av-row">
          <div class="gp-av-wrap" id="aaron_1181">
            <div class="gp-av-ov">Wijzigen</div>
          </div>
          <div class="gp-av-info">
            <div class="gp-av-name" id="alex_9543">Jouw naam</div>
            <div class="gp-av-sub">Klik op de foto of upload hieronder</div>
            <div class="gp-av-btns">
              <label class="gp-upload-lbl" for="aaron_3288">Foto uploaden</label>
              <button class="gp-rm-btn" id="aaron_1037">Verwijderen</button>
            </div>
          </div>
        </div>
        <input type="file" id="aaron_3288" accept="image/*">

        <div class="gp-div"></div>

        <label class="gp-lbl" for="hans_9271">Weergavenaam</label>
        <input class="gp-input" id="hans_9271" type="text" placeholder="Jouw naam..." maxlength="60" autocomplete="off">
        <div class="gp-hint">Zo wordt jouw naam getoond in Smartschool.</div>

        <div class="gp-color-row">
          <div class="gp-color-field">
            <label class="gp-lbl" for="anouk_7344">Navigatiekleur</label>
            <input class="gp-color-input" id="anouk_7344" type="color" value="${leon_9135}" aria-label="Navigatiekleur">
          </div>
          <div class="gp-color-field">
            <label class="gp-lbl" for="vera_5562">Achtergrondkleur</label>
            <input class="gp-color-input" id="vera_5562" type="color" value="#finn_1202" aria-label="Achtergrondkleur">
          </div>
        </div>
        <section class="gp-theme-library" aria-labelledby="seppe_6946">
          <h3 class="gp-theme-library-title" id="seppe_6946">Thema-bibliotheek</h3>
          <div class="gp-smpp-theme-warning" data-gp-smpp-theme-warning hidden>
            <strong>Yalsify-thema's werken niet met Smartschool++.</strong><br>
            Je kan de Yalsify-instellingen hier niet gebruiken zolang Smartschool++ actief is.
          </div>
          <div class="gp-theme-grid"></div>
          <div class="gp-theme-share">
            <div class="gp-theme-share-row">
              <button class="gp-rm-btn" id="roos_9117" type="button">Mijn thema delen (link kopiëren)</button>
            </div>
            <div class="gp-theme-share-row">
              <input class="gp-input" id="vera_7839" type="text" placeholder="Plak hier een themalink van iemand anders" aria-label="Themalink">
              <button class="gp-rm-btn" id="eli_7738" type="button">Toepassen</button>
            </div>
            <div class="gp-hint" id="emma_8237" aria-live="polite">Een themalink bevat je navigatiekleur, achtergrondkleur en lettertype.</div>
          </div>
          <div class="gp-hint">Kies een thema of stel zelf kleuren en lettertype in. Klik daarna op Opslaan.</div>
        </section>
        <div class="gp-font-field">
          <label class="gp-lbl" for="fleur_7819">Lettertype van Smartschool</label>
          <select class="gp-font-select" id="fleur_7819">
            <option value="system">Systeemstandaard</option>
            <option value="arial">Arial</option>
            <option value="georgia">Georgia</option>
            <option value="verdana">Verdana</option>
            <option value="trebuchet">Trebuchet MS</option>
            <option value="times">Times New Roman</option>
            <option value="monospace">Courier New</option>
          </select>
          <p class="gp-font-preview" id="sofia_8083">Voorbeeld: zo ziet tekst eruit op Smartschool.</p>
        </div>

        <section class="gp-tool-settings" aria-labelledby="pieter_9107">
          <h3 class="gp-nav-settings-title" id="pieter_9107">Rossi</h3>
          <p class="gp-nav-settings-hint">Kies hoe Rossi eruitziet. Van 4 tot 26 december draagt hij altijd een kerstmuts en rond Pasen heeft hij een mandje met eitjes, tenzij je Geen kiest. Verder krijgt hij bij Automatisch een kerstmuts in december, een zonnebril in de zomer en een studentenpet bij examens. Nieuwe looks speel je vrij met je streak. Dit wordt meteen bewaard.</p>
          <div class="gp-skin-row"><div class="gp-skin-prev" id="bram_8995" aria-hidden="true"></div><div class="gp-skin-opts" id="ines_5315"></div></div>
          <label class="gp-lbl" for="amber_2848" style="margin-top:12px">Mijn verjaardag</label>
          <input class="gp-input" id="amber_2848" type="date" style="max-width:180px">
          <div class="gp-hint">Op die dag draagt Rossi een feesthoedje en krijg je een extra bericht. Wordt alleen op dit toestel bewaard.</div>
          <label class="gp-nav-option"><input id="thomas_5106" type="checkbox"> Toon Rossi als zwevend hulpje op Smartschool</label>
        </section>
        <section class="gp-tool-settings" aria-labelledby="yvonne_9778">
          <h3 class="gp-nav-settings-title" id="yvonne_9778">Yalsify-menu aanpassen</h3>
          <p class="gp-nav-settings-hint">Zet tools aan of uit en sleep ze in de gewenste volgorde.</p>
          <ol class="gp-tool-order" id="lars_4631">
            ${thomas_8640
					.map(
						eli_8316 => `
              <li class="gp-tool-order-row" data-gp-menu-item="${eli_8316.tab}" draggable="true">
                <span class="gp-tool-drag" aria-hidden="true" title="Sleep om te verplaatsen">⠿</span>
                <label><input type="checkbox" data-gp-menu-toggle="${eli_8316.tab}" checked> ${eli_8316.label}</label>
              </li>`
					)
					.join('')}
          </ol>
          <label class="gp-nav-option"><input id="bram_2299" type="checkbox"> Toon de Yalsify-samenvatting op de startpagina</label>
          <h3 class="gp-nav-settings-title" style="margin-top:12px">Onderdelen van de samenvatting</h3>
          <p class="gp-nav-settings-hint">Sleep onderdelen om ze te verplaatsen. Vink uit wat je wilt verbergen.</p>
          <ol class="gp-tool-order" id="daan_6351">
            ${nina_6999.map(jules_2691 => `<li class="gp-tool-order-row" data-gp-home-widget-pref="${jules_2691.id}" draggable="true"><span class="gp-tool-drag" aria-hidden="true" title="Sleep om te verplaatsen">⠿</span><label><input type="checkbox" data-gp-home-widget-toggle="${jules_2691.id}" checked> ${jules_2691.label}</label></li>`).join('')}
          </ol>
        </section>
        <section class="gp-tool-settings" aria-labelledby="xander_6223">
          <h3 class="gp-nav-settings-title" id="xander_6223">Sneltoetsen</h3>
          <p class="gp-nav-settings-hint">Klik op een sneltoets en druk daarna je nieuwe combinatie in. Gebruik minstens Ctrl, Alt of Shift. Sla daarna je aanpassingen op.</p>
          <div class="gp-shortcut-list">
            ${Object.entries(thomas_1263)
					.map(
						([anouk_3868, vera_8377]) =>
							`<div class="gp-shortcut-row"><span>${vera_8377}</span><button type="button" class="gp-shortcut-set" data-gp-shortcut-set="${anouk_3868}">Instellen</button></div>`
					)
					.join('')}
          </div>
        </section>
        <section class="gp-tool-settings" aria-labelledby="lotte_5005">
          <h3 class="gp-nav-settings-title" id="lotte_5005">Back-up en herstel</h3>
          <p class="gp-nav-settings-hint">Bewaar je Yalsify-instellingen als bestand en zet ze op een ander apparaat terug. Chat-aanmeldgegevens worden nooit meegenomen.</p>
          <div class="gp-av-btns">
            <button class="gp-rm-btn" id="anouk_5627" type="button">Back-up exporteren</button>
            <button class="gp-rm-btn" id="yannick_6322" type="button">Back-up importeren</button>
            <input id="ben_7602" type="file" accept="application/json,.json" hidden>
          </div>
          <div class="gp-hint" id="laura_3673" aria-live="polite"></div>
        </section>
        <section class="gp-nav-settings" aria-labelledby="niels_9232">
          <h3 class="gp-nav-settings-title" id="niels_9232">Navigatie aanpassen</h3>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Yalsify-knop</h4>
            <label class="gp-nav-option gp-nav-rename-option" for="ben_1076">Naam van het Yalsify-menu
              <input id="ben_1076" type="text" maxlength="40" placeholder="Yalsify" autocomplete="off">
            </label>
            <label class="gp-nav-option gp-nav-rename-option" for="mila_4903">Naam van het Smartschool-tabblad
              <input id="mila_4903" type="text" maxlength="60" placeholder="Standaardtitel van Smartschool" autocomplete="off">
            </label>
            <div class="gp-nav-select-field">
              <label for="niels_9312">Plaats in de topbar</label>
              <select id="niels_9312">
                <option value="start">Begin van de balk</option>
                ${lars_7500.map(niels_2315 => `<option value="${niels_2315.id}">Na ${niels_2315.label}</option>`).join('')}
                <option value="end">Einde van de balk</option>
              </select>
            </div>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Tabbladicoon</h4>
            <label class="gp-nav-option"><input id="jules_7688" type="checkbox"> Gebruik het Yalsify-logo als Smartschool-tabbladicoon</label>
            <p class="gp-nav-control-hint">Een eigen favicon heeft voorrang op het Yalsify-logo. PNG, JPG of WebP tot 2 MB; de afbeelding wordt verkleind naar 64 × 64 pixels.</p>
            <div class="gp-favicon-actions">
              <button id="niels_2321" type="button">Eigen favicon uploaden</button>
              <button id="stefan_1403" type="button" hidden>Eigen favicon verwijderen</button>
              <img id="jules_4106" alt="" hidden>
              <span class="gp-favicon-status" id="dylan_3103" role="status" aria-live="polite">Geen eigen favicon</span>
              <input id="vera_2484" type="file" accept="image/png,image/jpeg,image/webp" hidden>
            </div>
            <p class="gp-nav-control-hint">Klik op Opslaan om de keuze toe te passen.</p>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Namen van topbar-items</h4>
            <p class="gp-nav-control-hint">Deze namen wijzigen alleen de hoofdknoppen; items in uitklapmenu's blijven ongewijzigd.</p>
            <div class="gp-nav-options" aria-label="Namen van navigatie-items">
              ${lars_7500.map(pieter_7261 => `<label class="gp-nav-option gp-nav-rename-option">${pieter_7261.label}<input type="text" data-gp-rename-nav="${pieter_7261.id}" maxlength="40" placeholder="Standaard: ${pieter_7261.label}" autocomplete="off"></label>`).join('')}
            </div>
          </div>
          <div class="gp-nav-control-group">
            <h4 class="gp-nav-control-title">Zichtbaarheid en weergave</h4>
            <div class="gp-smpp-theme-warning" data-gp-smpp-theme-warning hidden>
              <strong>Yalsify-thema's werken niet met Smartschool++.</strong><br>
              Je kan de Yalsify-instellingen hier niet aanklikken zolang Smartschool++ actief is.
            </div>
            <div class="gp-nav-compact" role="group" aria-label="Compacte navigatiepictogrammen">
              ${roos_6423
						.map(
							rick_7935 => `
                <div class="gp-nav-icon-row">
                  <label class="gp-nav-icon-option">
                    <input type="checkbox" data-gp-compact-nav="${rick_7935.id}">
                    <span class="gp-nav-icon-preview" data-gp-nav-icon-preview="${rick_7935.id}" aria-hidden="true">${lars_5178[rick_7935.id]}</span>
                    Compact pictogram voor ${rick_7935.label}
                  </label>
                  <button class="gp-nav-icon-open" type="button" data-gp-nav-icon-open="${rick_7935.id}">Icoon kiezen</button>
                </div>
              `
						)
						.join('')}
            </div>
            <div class="gp-nav-options">
              ${lars_7500
						.map(
							vera_7227 => `
                <label class="gp-nav-option">
                  <input type="checkbox" data-gp-hide-nav="${vera_7227.id}">
                  Verberg ${vera_7227.label}
                </label>
              `
						)
						.join('')}
            </div>
          </div>
        </section>

        <div class="gp-background">
          <div class="gp-bg-title">
            <label class="gp-lbl" for="dylan_8735">Achtergrondfoto</label>
            <span class="gp-beta-badge" title="Deze functie is nog in ontwikkeling">BETA</span>
          </div>
          <div class="gp-smpp-theme-warning" data-gp-smpp-theme-warning hidden>
            <strong>Yalsify-thema's werken niet met Smartschool++.</strong><br>
            Je kan de Yalsify-instellingen hier niet aanklikken zolang Smartschool++ actief is.
          </div>
          <div class="gp-bg-actions">
            <label class="gp-bg-upload" for="dylan_8735">Afbeelding kiezen</label>
            <button class="gp-bg-remove" id="bas_2455" type="button">Verwijderen</button>
            <span class="gp-bg-name" id="kevin_9750">Geen afbeelding gekozen</span>
          </div>
          <input type="file" id="dylan_8735" accept="image/*">
          <div class="gp-bg-presets" role="group" aria-label="Standaardachtergronden"></div>
          <div class="gp-bg-hint">Kies een standaardachtergrond voor een complete look. De bijpassende navigatie- en achtergrondkleur wordt meteen ingesteld.</div>
        </div>

        <div style="height:18px"></div>
      </div>


      <div class="gp-panel" id="eli_1412">
        <div class="gt-calc">
          <div class="gt-calc-display">
            <div class="gt-calc-expr" id="jules_2105"></div>
            <div class="gt-calc-val"  id="leon_6627">0</div>
          </div>
          <div class="gt-calc-grid" id="aaron_1406"></div>
        </div>
      </div>


      <div class="gp-panel" id="seppe_9863">
        <div class="gt-note-toolbar">
          <button class="gt-note-btn" id="lars_5495">Wissen</button>
          <button class="gt-note-btn save" id="yara_8757">Opslaan</button>
        </div>
        <textarea class="gt-note-area" id="tim_9178" placeholder="Schrijf hier je notities…" spellcheck="true"></textarea>
        <div class="gt-note-status" id="fleur_7242"></div>
      </div>


      <div class="gp-panel" id="zara_4493">
        <section class="gp-flash-create" aria-labelledby="thomas_9021">
          <h3 id="thomas_9021">Nieuwe kaart</h3>
          <label class="gp-lbl" for="alex_5270">Vak of stapel</label>
          <input class="gp-input" id="alex_5270" type="text" maxlength="50" placeholder="Bijvoorbeeld: Biologie">
          <label class="gp-lbl" for="finn_2419">Voorkant · vraag of begrip</label>
          <textarea class="gt-note-area gp-flash-text" id="finn_2419" maxlength="1000" placeholder="Wat wil je onthouden?"></textarea>
          <label class="gp-lbl" for="laura_3854">Achterkant · antwoord</label>
          <textarea class="gt-note-area gp-flash-text" id="laura_3854" maxlength="2000" placeholder="Typ het antwoord of de uitleg…"></textarea>
          <button class="gp-flash-primary" id="casper_4960" type="button">Kaart toevoegen</button>
          <p class="gp-flash-status" id="koen_7286" aria-live="polite"></p>
        </section>
        <section class="gp-flash-study" aria-label="Flashcards oefenen">
          <div class="gp-flash-study-head"><div><strong>Oefenen</strong><span id="maarten_1399">0 kaarten</span></div><button class="gt-note-btn save" id="tessa_8534" type="button">Start oefenen</button></div>
          <article class="gp-flash-card" id="stefan_7086" hidden>
            <span class="gp-flash-deck-label" id="victor_4222"></span>
            <div class="gp-flash-face" id="max_2764" aria-live="polite"></div>
            <button class="gt-note-btn" id="anouk_2816" type="button">Toon antwoord</button>
            <div class="gp-flash-rating" id="katie_3535" hidden><button class="gt-note-btn" id="ines_2194" type="button">Nog oefenen</button><button class="gt-note-btn save" id="milo_5057" type="button">Gekend</button></div>
            <span class="gp-flash-progress" id="jasmine_8197"></span>
          </article>
          <p class="gp-flash-empty" id="katie_2257">Maak eerst een kaart om te beginnen.</p>
        </section>
        <section class="gp-flash-library"><h3>Mijn kaarten</h3><ul id="kevin_3894" class="gp-flash-list"></ul></section>
      </div>


      <div class="gp-panel" id="max_7330">
        <div class="gt-timer">
          <div class="gt-timer-label" id="anouk_6376" aria-live="polite">Focusblok · 1/4</div>
          <div class="gt-timer-display" id="ben_9991">25:00</div>
          <div class="gt-pomo-progress" role="progressbar" aria-label="Voortgang van de Pomodoro-fase" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="zara_4544"></span></div>
          <div class="gt-pomo-rounds" id="tessa_3906">0 focusblokken voltooid</div>
          <div class="gt-pomo-controls"><button class="gt-timer-btn start" id="ruben_1603" type="button">Start</button><button class="gt-timer-btn skip" id="thomas_3904" type="button">Volgende fase</button><button class="gt-timer-btn reset" id="max_5245" type="button">Reset</button></div>
          <details class="gt-pomo-settings"><summary>Pomodoro-instellingen</summary><label>Focus (min) <input id="xander_6367" type="number" min="1" max="180" value="25"></label><label>Korte pauze (min) <input id="alex_6710" type="number" min="1" max="60" value="5"></label><label>Lange pauze (min) <input id="zara_6257" type="number" min="1" max="90" value="15"></label></details>
          <div class="gt-timer-label" id="niels_8620" aria-live="polite"></div>
          <details class="gt-pomo-settings"><summary>Gewone timer</summary>
          <div class="gt-timer-display" id="leon_2454">00:05:00</div>
          <div class="gt-timer-inputs">
            <div class="gt-timer-field">
              <label for="maya_1297">Uur</label>
              <input class="gt-timer-input" id="maya_1297" type="number" min="0" max="23" value="0">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="vera_8837">Min</label>
              <input class="gt-timer-input" id="vera_8837" type="number" min="0" max="59" value="5">
            </div>
            <span class="gt-timer-sep">:</span>
            <div class="gt-timer-field">
              <label for="zoe_2709">Sec</label>
              <input class="gt-timer-input" id="zoe_2709" type="number" min="0" max="59" value="0">
            </div>
          </div>
          <div class="gt-timer-btns">
            <button class="gt-timer-btn start" id="aaron_8248">Start</button>
            <button class="gt-timer-btn reset" id="laura_6680">Reset</button>
          </div>
          <div class="gt-timer-label" id="willem_9247"></div>
          </details>
        </div>
      </div>


      <div class="gp-panel" id="jules_5005">
                <div class="gp-game-player-current" id="victor_2477" hidden>
                  <span id="lars_9779"></span>
                  <button class="gp-game-btn" id="emma_1400" type="button">Account wisselen</button>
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
                <div class="gp-games-stage" id="tessa_3712">
        <div class="gp-games-nav" role="tablist" aria-label="Kies een minigame">
          <button class="gp-game-pick active" type="button" data-gp-game="snake" role="tab" aria-selected="true">Snake</button>
          <button class="gp-game-pick" type="button" data-gp-game="flappy-bird" role="tab" aria-selected="false">Flappy Bird</button>
          <button class="gp-game-pick" type="button" data-gp-game="tetris" role="tab" aria-selected="false">Tetris</button>
          <button class="gp-game-pick" type="button" data-gp-game="2048" role="tab" aria-selected="false">2048</button>
          <button class="gp-game-pick" type="button" data-gp-game="memory" role="tab" aria-selected="false">Memory</button>
        </div>
        <section class="gp-game-panel active" data-gp-game-panel="snake" aria-label="Snake">
          <p class="gp-game-help">Gebruik de pijltjestoetsen (of de knoppen op je telefoon). Eet de stippen en raak jezelf niet.</p>
          <canvas class="gp-game-canvas" id="laura_7885" width="360" height="360" aria-label="Snake speelveld"></canvas>
          <div class="gp-game-status" id="finn_1718" aria-live="polite">Score: <span class="gp-game-score">0</span> · Druk op Start</div>
          <div class="gp-game-controls">
            <button class="gp-game-btn" type="button" id="ruben_9112">Start</button>
            <button class="gp-game-btn" type="button" id="aaron_6847">Opnieuw</button>
            <button class="gp-game-btn" type="button" id="eva_6153" aria-expanded="false" aria-controls="willem_3193">Instellingen</button>
          </div>
          <fieldset class="gp-snake-settings" id="willem_3193" disabled hidden>
            <legend>Snake-instellingen</legend>
            <label>Slang <input type="color" data-snake-setting="snakeColor" value="#62bd7d" aria-label="Slangkleur"></label>
            <label>Eten <input type="color" data-snake-setting="foodColor" value="#stijn_8339" aria-label="Kleur van het eten"></label>
            <label>Speelveld <input type="color" data-snake-setting="boardColor" value="#yara_5567" aria-label="Achtergrondkleur van het speelveld"></label>
            <label class="gp-snake-speed">Snelheid <input type="range" min="1" max="5" step="1" data-snake-setting="speed" value="3" aria-label="Snake-snelheid"><output id="anouk_8128">Normaal</output></label>
            <label class="gp-snake-grid">Grid <input type="range" min="10" max="30" step="1" data-snake-setting="gridSize" value="18" aria-label="Grootte van het Snake-grid"><output id="stefan_4256">18 × 18</output></label>
          </fieldset>
          <div class="gp-game-touch" data-touch-game="snake" aria-label="Snake bediening">
            <button type="button" data-dir="up" aria-label="Omhoog">▲</button><button type="button" data-dir="left" aria-label="Links">◀</button><button type="button" data-dir="down" aria-label="Omlaag">▼</button><button type="button" data-dir="right" aria-label="Rechts">▶</button>
          </div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="flappy-bird" aria-label="Flappy Bird">
          <p class="gp-game-help">Druk op spatie, ↑ of tik om het bolletje door de openingen tussen de streepjes te springen.</p>
          <canvas class="gp-game-canvas gp-flappy-canvas" id="lucas_6640" width="360" height="360" aria-label="Flappy Bird speelveld" aria-keyshortcuts="Space ArrowUp"></canvas>
          <div class="gp-game-status" id="vera_6113" aria-live="polite">Score: 0 · Druk op Start</div>
          <div class="gp-game-controls">
            <button class="gp-game-btn" type="button" id="max_6221">Start</button>
            <button class="gp-game-btn gp-flappy-flap" type="button" id="jelle_8008">Flap</button>
            <button class="gp-game-btn" type="button" id="yara_4489">Opnieuw</button>
            <button class="gp-game-btn" type="button" id="stefan_6594" aria-expanded="false" aria-controls="eli_7294">Instellingen</button>
          </div>
          <fieldset class="gp-snake-settings gp-flappy-settings" id="eli_7294" disabled hidden>
            <legend>Flappy Bird-instellingen</legend>
            <label>Bolletje <input type="color" data-flappy-setting="birdColor" value="#fleur_8160" aria-label="Kleur van het bolletje"></label>
            <label>Streepjes <input type="color" data-flappy-setting="pipeColor" value="#62bd7d" aria-label="Kleur van de streepjes"></label>
            <label>Speelveld <input type="color" data-flappy-setting="boardColor" value="#zara_7627" aria-label="Achtergrondkleur van het speelveld"></label>
            <label class="gp-flappy-speed">Snelheid <input type="range" min="1" max="5" step="1" data-flappy-setting="speed" value="3" aria-label="Flappy Bird-snelheid"><output id="lucas_8160">Normaal</output></label>
          </fieldset>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="tetris" aria-label="Tetris">
          <p class="gp-game-help">← → bewegen · ↑ draaien · ↓ sneller · spatie = laten vallen</p>
          <canvas class="gp-game-canvas" id="leon_7943" width="240" height="400" aria-label="Tetris speelveld"></canvas>
          <div class="gp-game-status" id="anouk_6563" aria-live="polite">Score: <span class="gp-game-score">0</span> · Druk op Start</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="bas_2106">Start</button><button class="gp-game-btn" type="button" id="aaron_4201">Opnieuw</button></div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="2048" aria-label="2048">
          <p class="gp-game-help">Schuif de vakjes met de pijltjestoetsen. Gelijke getallen vormen samen een groter getal.</p>
          <div class="gp-2048-board" id="zoe_9165" role="grid" aria-label="2048 speelveld"></div>
          <div class="gp-game-status" id="bas_7511" aria-live="polite">Score: 0</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="dylan_8596">Nieuw spel</button></div>
          <div class="gp-game-touch gp-2048-touch" data-touch-game="2048" aria-label="2048 bediening">
            <button type="button" data-dir="up" aria-label="Omhoog">▲</button><button type="button" data-dir="left" aria-label="Links">◀</button><button type="button" data-dir="down" aria-label="Omlaag">▼</button><button type="button" data-dir="right" aria-label="Rechts">▶</button>
          </div>
        </section>
        <section class="gp-game-panel" data-gp-game-panel="memory" aria-label="Memory">
          <p class="gp-game-help">Zoek alle paren. Kies twee kaarten om ze om te draaien.</p>
          <div class="gp-memory-board" id="ben_1643" role="grid" aria-label="Memory speelveld"></div>
          <div class="gp-game-status" id="emma_1182" aria-live="polite">Pogingen: 0</div>
          <div class="gp-game-controls"><button class="gp-game-btn" type="button" id="max_3867">Nieuw spel</button></div>
        </section>
        </div>
        <section class="gp-leaderboard" aria-labelledby="nina_1469">
          <header class="gp-leaderboard-head"><h3 id="nina_1469">Scorebord</h3><span class="gp-leaderboard-game" id="rick_3799">Snake</span></header>
          <ol class="gp-leaderboard-list" id="laura_9972"></ol>
        </section>
        <p class="gp-game-owner-check" id="seppe_5699" role="status" aria-live="polite" hidden></p>
        <button class="gp-game-btn gp-game-admin-open" id="bas_9453" type="button" hidden>Ownerbeheer</button>
        <dialog class="gp-game-admin" id="luna_7649" aria-labelledby="bram_5920" hidden>
          <header class="gp-game-admin-head">
            <h3 id="bram_5920">Minigames beheren</h3>
            <button class="gp-game-admin-close" id="nina_2442" type="button" aria-label="Beheer sluiten">&times;</button>
          </header>
          <p>Pas de score van een speler voor <strong id="anouk_9620">Snake</strong> aan. Druk na het invullen van een naam op Enter om de huidige score te laden. Een blokkade geldt voor die spelersnaam in alle minigames.</p>
          <label class="gp-game-admin-player-label" for="lisa_3880">Spelersnaam</label>
          <div class="gp-game-admin-field gp-game-admin-score-field">
            <input id="lisa_3880" type="text" maxlength="20" placeholder="Spelersnaam" aria-label="Spelersnaam waarvan je de score aanpast">
            <input id="bram_3667" type="number" min="0" max="1000000000" step="1" aria-label="Nieuwe score">
            <button id="jelle_3578" type="button">Score opslaan</button>
          </div>
          <p class="gp-game-admin-status" id="lars_5396" role="status" aria-live="polite"></p>
          <h4>Speler blokkeren voor alle minigames</h4>
          <div class="gp-game-admin-field">
            <input id="maya_1686" type="text" maxlength="20" placeholder="Spelersnaam" aria-label="Spelersnaam blokkeren">
            <button id="anouk_2307" type="button">Blokkeren</button>
          </div>
          <ul class="gp-game-admin-bans" id="xander_5043" aria-label="Geblokkeerde spelers"></ul>
        </dialog>
        <div class="gp-game-lock" id="zara_5886">
          <section class="gp-game-player" role="dialog" aria-modal="true" aria-labelledby="bram_4204">
            <div><h3 class="gp-game-player-label" id="bram_4204">Log in om te spelen</h3><p class="gp-game-player-hint">Met je Google-account komen je scores op het gedeelde scorebord. Liever geen account? Speel dan offline: je score wordt niet bewaard.</p></div>
            <div class="gp-game-player-field gp-game-player-choices"><button id="wout_4541" type="button">Inloggen met Google</button><button id="yannick_1168" type="button">Offline spelen</button></div>
            <p class="gp-game-player-status" id="max_7903" role="status" aria-live="polite">Kies hoe je wilt spelen.</p>
          </section>
        </div>
      </div>

      <div class="gp-panel" id="lisa_8951">
        <section class="gp-assistant" aria-label="AI-chat">
          <header class="gp-assistant-header"><strong>AI-chat</strong><button class="gp-assistant-new" id="leon_8485" type="button">Nieuw gesprek</button></header>
          <p class="gp-assistant-note">Je sleutel staat lokaal opgeslagen, niet versleuteld. Berichten gaan naar de gekozen provider; gebruik kan kosten geven.</p>
          <details class="gp-assistant-key" id="maya_7771">
            <summary id="bram_3311">AI-instellingen</summary>
            <div class="gp-assistant-key-body">
              <label for="zoe_5056">AI-provider</label>
              <select id="zoe_5056" aria-label="Kies AI-provider">
                <option value="gemini">Gemini</option>
                <option value="groq">Groq</option>
              </select>
              <a class="gp-assistant-provider-link" id="yvonne_2681" target="_blank" rel="noopener noreferrer">API-sleutel ophalen</a>
              <label id="jasmine_6021" for="noah_6940">Gemini API-sleutel</label>
              <div class="gp-assistant-key-row">
                <input id="noah_6940" type="password" autocomplete="new-password" placeholder="API-sleutel" spellcheck="false" aria-label="API-sleutel">
                <button id="bas_6342" type="button">Opslaan</button>
                <button id="lisa_7091" type="button" hidden>Verwijderen</button>
              </div>
              <label for="lisa_1219">Model-ID (optioneel)</label>
              <input class="gp-assistant-key-model" id="lisa_1219" type="text" placeholder="Automatisch kiezen" autocomplete="off" spellcheck="false">
            </div>
          </details>
          <dialog class="gp-assistant-setup" id="sofia_3638">
            <form id="koen_4141">
              <h2>Welkom bij AI-chat</h2>
              <p>Kies een AI-provider en voeg je API-sleutel toe. Je sleutel wordt lokaal op dit apparaat opgeslagen.</p>
              <label for="sara_9276">Kies je AI</label>
              <select id="sara_9276">
                <option value="gemini">Gemini</option>
                <option value="groq">Groq</option>
              </select>
              <a class="gp-assistant-provider-link" id="hans_5025" target="_blank" rel="noopener noreferrer">API-sleutel ophalen</a>
              <label for="lisa_5276">API-sleutel</label>
              <input id="lisa_5276" type="password" autocomplete="new-password" placeholder="Plak hier je API-sleutel" spellcheck="false" required>
              <p class="gp-assistant-setup-status" id="anouk_6940" role="status"></p>
              <div class="gp-assistant-setup-actions">
                <button id="quinn_3006" type="button">Later</button>
                <button type="submit">Opslaan en starten</button>
              </div>
            </form>
          </dialog>
          <p class="gp-assistant-key-status" id="max_7166" role="status"></p>
          <ol class="gp-assistant-messages" id="zara_8902" aria-live="polite"></ol>
          <form class="gp-assistant-compose" id="emma_5116">
              <textarea id="eva_2424" maxlength="1600" rows="2" placeholder="Stel je vraag…" aria-label="Bericht aan de AI-chat" required disabled></textarea>
              <button type="submit" id="milo_1287" disabled>Sturen</button>
          </form>
          <p class="gp-assistant-status" id="lisa_3393" role="status"></p>
        </section>
      </div>

    </div>

    <div class="gp-ft" id="alex_8495">
      <button class="gp-reset" id="sam_4124" type="button">Standaard herstellen</button>
      <button class="gp-cancel" id="fleur_9848">Annuleren</button>
      <button class="gp-save"   id="koen_4874">Opslaan</button>
    </div>
  `
	document.body.appendChild(lotte_2417)
	lotte_2417.querySelector('#ines_3437').addEventListener('click', vera_7533)
	lotte_2417.querySelector('#nina_5578').addEventListener('click', niels_7006)
	lotte_2417.querySelector('#fleur_9848').addEventListener('click', vera_7533)
	lotte_2417.querySelector('#koen_4874').addEventListener('click', xander_5687)
	lotte_2417.querySelector('#sam_4124').addEventListener('click', finn_3969)
	const luna_6547 = lotte_2417.querySelector('#luna_7649')
	document.addEventListener('keydown', sofia_8493 => {
		if (sofia_8493.key !== 'Escape' || luna_6547?.open || lotte_2417.querySelector('#sofia_3638')?.open) return
		vera_7533()
	})
	lotte_2417.querySelectorAll('.gp-tab').forEach(jelle_4448 => {
		jelle_4448.addEventListener('click', () => bas_8937(lotte_2417, jelle_4448.dataset.tab))
	})
	lotte_2417.querySelector('#aaron_1181').addEventListener('click', () => lotte_2417.querySelector('#aaron_3288').click())
	lotte_2417.querySelector('#aaron_3288').addEventListener('change', jasmine_9062)
	lotte_2417.querySelector('#dylan_8735').addEventListener('change', bram_5450)
	lotte_2417.querySelector('#niels_2321').addEventListener('click', () => lotte_2417.querySelector('#vera_2484').click())
	lotte_2417.querySelector('#vera_2484').addEventListener('change', zara_6070)
	lotte_2417.querySelector('#stefan_1403').addEventListener('click', () => {
		stefan_3628 = ''
		leon_2511()
	})
	lotte_2417.querySelector('#bas_2455').addEventListener('click', () => {
		jelle_9710 = ''
		tim_5788()
	})
	lotte_2417.querySelector('#aaron_1037').addEventListener('click', () => {
		ruben_8096 = ''
		yvonne_7526()
	})
	lotte_2417.querySelector('#hans_9271').addEventListener('input', yvonne_7526)
	lotte_2417.querySelector('#fleur_7819').addEventListener('change', jelle_7737)
	casper_9122(lotte_2417)
	yalsifyRenderBackgroundPresets(lotte_2417)
	niels_7813(lotte_2417)
	kevin_3189()
	wout_9544()
	seppe_2097()
	bram_4573(lotte_2417)
	katie_1123(lotte_2417)
	pieter_8742(lotte_2417)
	luna_6386(lotte_2417)
	yvonne_3890(lotte_2417)
	bas_4434(lotte_2417)
	ines_3856(lotte_2417)
}
function sam_8320() {
	const zoe_5626 = document.getElementById('zara_8902')
	if (!zoe_5626) return
	zoe_5626.replaceChildren()
	if (!alex_6282.length) {
		const hans_7459 = document.createElement('li')
		hans_7459.className = 'gp-assistant-message'
		hans_7459.textContent = 'Hoi! Waar kan ik je mee helpen?'
		zoe_5626.appendChild(hans_7459)
	}
	alex_6282.forEach(alex_3656 => {
		const jelle_9519 = document.createElement('li')
		jelle_9519.className = `gp-assistant-message${alex_3656.role === 'user' ? ' user' : ''}`
		jelle_9519.textContent = alex_3656.content
		zoe_5626.appendChild(jelle_9519)
	})
	zoe_5626.scrollTop = zoe_5626.scrollHeight
}
function bas_4434(stefan_5277) {
	const casper_8063 = stefan_5277.querySelector('#emma_5116')
	const anouk_7963 = stefan_5277.querySelector('#eva_2424')
	const laura_2492 = stefan_5277.querySelector('#milo_1287')
	const maya_8751 = stefan_5277.querySelector('#lisa_3393')
	const koen_2785 = stefan_5277.querySelector('#zoe_5056')
	const emma_7048 = stefan_5277.querySelector('#lisa_1219')
	const stefan_2164 = stefan_5277.querySelector('#noah_6940')
	const koen_7119 = stefan_5277.querySelector('#jasmine_6021')
	const zara_7016 = stefan_5277.querySelector('#max_7166')
	const isa_8437 = stefan_5277.querySelector('#maya_7771')
	const zoe_6588 = stefan_5277.querySelector('#lisa_7091')
	const nina_3209 = stefan_5277.querySelector('#yvonne_2681')
	const bram_2977 = stefan_5277.querySelector('#sofia_3638')
	const rick_6874 = stefan_5277.querySelector('#koen_4141')
	const noah_7722 = stefan_5277.querySelector('#sara_9276')
	const niels_9392 = stefan_5277.querySelector('#lisa_5276')
	const yvonne_4666 = stefan_5277.querySelector('#hans_5025')
	const wout_1100 = stefan_5277.querySelector('#anouk_6940')
	let eli_9483 = false
	let tessa_6549 = koen_2785.value
	const quinn_4147 = {}
	const xander_8917 = {
		gemini: {
			name: 'Gemini',
			keyUrl: 'https://aistudio.google.com/apikey'
		},
		groq: {
			name: 'Groq',
			keyUrl: 'https://console.groq.com/keys'
		}
	}
	const niels_5806 = (wout_6287, noah_2979) => {
		const zara_6300 = xander_8917[wout_6287]
		noah_2979.href = zara_6300.keyUrl
		noah_2979.textContent = `Haal je ${zara_6300.name}-API-sleutel op`
	}
	const jasmine_1071 = eli_9653 =>
		new Promise((emma_3241, noah_1538) => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					...eli_9653
				},
				yvonne_5860 => {
					if (chrome.runtime.lastError) noah_1538(new Error(chrome.runtime.lastError.message))
					else if (!yvonne_5860 || yvonne_5860.error) noah_1538(new Error(yvonne_5860?.error || 'Geen antwoord ontvangen.'))
					else emma_3241(yvonne_5860.data)
				}
			)
		})
	const xander_8413 = async () => {
		const zoe_4955 = koen_2785.value
		eli_9483 = false
		anouk_7963.disabled = true
		laura_2492.disabled = true
		zoe_6588.hidden = true
		koen_7119.textContent = `${koen_2785.selectedOptions[0].textContent} API-sleutel`
		niels_5806(zoe_4955, nina_3209)
		try {
			const pieter_1829 = await jasmine_1071({
				action: 'ai-key-status',
				provider: zoe_4955
			})
			if (koen_2785.value !== zoe_4955) return
			eli_9483 = pieter_1829.configured === true
			anouk_7963.disabled = !eli_9483
			laura_2492.disabled = !eli_9483
			zoe_6588.hidden = !pieter_1829.configured
			zara_7016.textContent = eli_9483
				? `${koen_2785.selectedOptions[0].textContent}-sleutel opgeslagen op dit apparaat.`
				: 'Sla een sleutel op voor deze provider om te chatten.'
		} catch (ruben_3432) {
			if (koen_2785.value !== zoe_4955) return
			eli_9483 = false
			anouk_7963.disabled = true
			laura_2492.disabled = true
			zara_7016.textContent = ruben_3432.message
		}
	}
	koen_2785.addEventListener('change', () => {
		quinn_4147[tessa_6549] = emma_7048.value.trim()
		tessa_6549 = koen_2785.value
		emma_7048.value = quinn_4147[tessa_6549] || ''
		stefan_2164.value = ''
		niels_5806(koen_2785.value, nina_3209)
		void jasmine_1071({
			action: 'ai-provider-save',
			provider: koen_2785.value
		}).catch(bas_5477 => {
			zara_7016.textContent = bas_5477.message
		})
		void xander_8413()
	})
	noah_7722.addEventListener('change', () => niels_5806(noah_7722.value, yvonne_4666))
	stefan_5277.querySelector('#quinn_3006').addEventListener('click', () => {
		bram_2977.close()
		niels_9392.value = ''
		wout_1100.textContent = ''
	})
	rick_6874.addEventListener('submit', async robin_6690 => {
		robin_6690.preventDefault()
		const yara_8664 = noah_7722.value
		const hans_6918 = rick_6874.querySelector('button[type="submit"]')
		hans_6918.disabled = true
		wout_1100.textContent = ''
		try {
			await jasmine_1071({
				action: 'ai-key-save',
				provider: yara_8664,
				apiKey: niels_9392.value
			})
			koen_2785.value = yara_8664
			tessa_6549 = yara_8664
			stefan_2164.value = ''
			niels_9392.value = ''
			bram_2977.close()
			await xander_8413()
			isa_8437.open = false
			anouk_7963.focus()
		} catch (eva_2651) {
			wout_1100.textContent = eva_2651.message
		} finally {
			hans_6918.disabled = false
		}
	})
	stefan_5277.querySelector('#bas_6342').addEventListener('click', async () => {
		try {
			await jasmine_1071({
				action: 'ai-key-save',
				provider: koen_2785.value,
				apiKey: stefan_2164.value
			})
			eli_9483 = true
			isa_8437.open = false
			anouk_7963.disabled = false
			laura_2492.disabled = false
			stefan_2164.value = ''
			zara_7016.textContent = `${koen_2785.selectedOptions[0].textContent}-sleutel opgeslagen op dit apparaat.`
			zoe_6588.hidden = false
			stefan_2164.focus()
		} catch (eva_5527) {
			zara_7016.textContent = eva_5527.message
		}
	})
	zoe_6588.addEventListener('click', async () => {
		try {
			await jasmine_1071({
				action: 'ai-key-remove',
				provider: koen_2785.value
			})
			eli_9483 = false
			isa_8437.open = true
			anouk_7963.disabled = true
			laura_2492.disabled = true
			zoe_6588.hidden = true
			zara_7016.textContent = 'Sleutel verwijderd. Sla een sleutel op om te chatten.'
		} catch (wout_6576) {
			zara_7016.textContent = wout_6576.message
		}
	})
	const alex_9766 = async () => {
		try {
			const sam_4585 = await jasmine_1071({
				action: 'ai-provider-get'
			})
			if (xander_8917[sam_4585.provider]) {
				koen_2785.value = sam_4585.provider
				noah_7722.value = sam_4585.provider
				tessa_6549 = sam_4585.provider
			}
		} catch (ben_8171) {
			zara_7016.textContent = ben_8171.message
		}
		niels_5806(koen_2785.value, nina_3209)
		niels_5806(noah_7722.value, yvonne_4666)
		await xander_8413()
	}
	dylan_7081 = async () => {
		await alex_9766()
		if (!eli_9483 && !bram_2977.open) {
			noah_7722.value = koen_2785.value
			niels_5806(noah_7722.value, yvonne_4666)
			bram_2977.showModal()
			niels_9392.focus()
		}
	}
	void alex_9766()
	stefan_5277.querySelector('#leon_8485').addEventListener('click', () => {
		alex_6282 = []
		maya_8751.textContent = ''
		sam_8320()
		anouk_7963.focus()
	})
	sam_8320()
	casper_8063.addEventListener('submit', async mila_2667 => {
		mila_2667.preventDefault()
		const maarten_5266 = anouk_7963.value.trim()
		if (!maarten_5266 || laura_2492.disabled || !eli_9483) return
		const yannick_4608 = alex_6282.at(-1)
		if (yannick_4608?.role === 'user') yannick_4608.content = maarten_5266
		else
			alex_6282.push({
				role: 'user',
				content: maarten_5266
			})
		alex_6282 = alex_6282.slice(-10)
		if (alex_6282[0]?.role === 'assistant') alex_6282.shift()
		anouk_7963.value = ''
		anouk_7963.disabled = true
		laura_2492.disabled = true
		koen_2785.disabled = true
		laura_2492.textContent = '…'
		maya_8751.textContent = 'Even denken…'
		sam_8320()
		try {
			const jelle_8330 = await jasmine_1071({
				action: 'ai-chat',
				provider: koen_2785.value,
				model: emma_7048.value.trim(),
				messages: alex_6282
			})
			if (typeof jelle_8330?.reply !== 'string' || !jelle_8330.reply.trim()) {
				throw new Error('De AI gaf geen antwoord terug.')
			}
			alex_6282.push({
				role: 'assistant',
				content: jelle_8330.reply.trim()
			})
			alex_6282 = alex_6282.slice(-10)
			if (alex_6282[0]?.role === 'assistant') alex_6282.shift()
			maya_8751.textContent = ''
			sam_8320()
		} catch (laura_9569) {
			maya_8751.textContent = laura_9569.message || 'Bericht versturen is niet gelukt.'
		} finally {
			anouk_7963.disabled = !eli_9483
			laura_2492.disabled = !eli_9483
			koen_2785.disabled = false
			laura_2492.textContent = 'Sturen'
			anouk_7963.focus()
		}
	})
}
const daan_2402 = 'yalsifyAanpassenTourSeen'
const vera_6094 = 'gg-yalsify-tour'
const hans_4027 = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
const anouk_4713 = 'yalsifyRossiSkin'
const emma_9195 = [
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
const fleur_9798 = {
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
let jasmine_5816 = 'auto'
let xander_3471 = 0
let kevin_8591 = ''
function zoe_1744(dylan_5589 = new Date()) {
	const nina_7675 = /^\d{4}-(\d{2})-(\d{2})$/.exec(kevin_8591)
	return !!nina_7675 && Number(nina_7675[1]) === dylan_5589.getMonth() + 1 && Number(nina_7675[2]) === dylan_5589.getDate()
}
function emma_1463(tessa_6208 = new Date()) {
	const ines_6028 = (tessa_6208.getMonth() + 1) * 100 + tessa_6208.getDate()
	if ((ines_6028 >= 1212 && ines_6028 <= 1221) || (ines_6028 >= 115 && ines_6028 <= 130) || (ines_6028 >= 601 && ines_6028 <= 625)) return 'cap'
	if (ines_6028 >= 1201 || ines_6028 <= 106) return 'santa'
	if (ines_6028 >= 626 && ines_6028 <= 831) return 'shades'
	return ''
}
function anouk_1564(katie_5512) {
	const finn_9008 = katie_5512 % 19,
		jasmine_6817 = Math.floor(katie_5512 / 100),
		tim_9065 = katie_5512 % 100
	const yvonne_4699 = Math.floor(jasmine_6817 / 4),
		zara_7256 = jasmine_6817 % 4,
		max_7876 = Math.floor((jasmine_6817 + 8) / 25)
	const zoe_6668 = Math.floor((jasmine_6817 - max_7876 + 1) / 3),
		seppe_6445 = (19 * finn_9008 + jasmine_6817 - yvonne_4699 - zoe_6668 + 15) % 30
	const xander_7497 = Math.floor(tim_9065 / 4),
		stijn_8886 = tim_9065 % 4,
		tessa_1852 = (32 + 2 * zara_7256 + 2 * xander_7497 - seppe_6445 - stijn_8886) % 7
	const luna_7686 = Math.floor((finn_9008 + 11 * seppe_6445 + 22 * tessa_1852) / 451)
	const emma_5238 = Math.floor((seppe_6445 + tessa_1852 - 7 * luna_7686 + 114) / 31)
	const jasmine_7302 = ((seppe_6445 + tessa_1852 - 7 * luna_7686 + 114) % 31) + 1
	return new Date(katie_5512, emma_5238 - 1, jasmine_7302)
}
function ward_9433(maya_7793 = new Date()) {
	const maya_5642 = (maya_7793.getMonth() + 1) * 100 + maya_7793.getDate()
	if (maya_5642 >= 1204 && maya_5642 <= 1226) return 'santa'
	if (maya_5642 >= 1115 && maya_5642 <= 1203) return 'mitre'
	if (maya_5642 >= 1024 && maya_5642 <= 1101) return 'pumpkin'
	if (maya_5642 >= 210 && maya_5642 <= 214) return 'heart'
	const victor_7260 = new Date(maya_7793.getFullYear(), maya_7793.getMonth(), maya_7793.getDate())
	const olivia_3104 = anouk_1564(maya_7793.getFullYear())
	const zara_1140 = Math.round((victor_7260 - olivia_3104) / 86400000)
	if (zara_1140 >= -7 && zara_1140 <= 1) return 'easter'
	return ''
}
function robin_7023() {
	if (jasmine_5816 === 'none') return ''
	if (zoe_1744()) return 'party'
	const maarten_1820 = ward_9433()
	if (maarten_1820) return maarten_1820
	const dylan_1476 = emma_9195.find(ruben_8479 => ruben_8479.id === jasmine_5816)
	if (dylan_1476 && xander_3471 >= dylan_1476.need) return dylan_1476.id
	return emma_1463()
}
function zara_4356() {
	return fleur_9798[robin_7023()] || ''
}
function zara_5628() {
	return hans_4027 + zara_4356() + '</svg>'
}
try {
	chrome.storage.local.get(
		{
			[anouk_4713]: 'auto',
			yalsifyStreak: null,
			yalsifyBirthday: ''
		},
		lisa_7734 => {
			void chrome.runtime.lastError
			kevin_8591 = lisa_7734.yalsifyBirthday || ''
			jasmine_5816 = lisa_7734[anouk_4713] || 'auto'
			xander_3471 = Number(lisa_7734.yalsifyStreak?.best) || 0
			ben_7081()
		}
	)
	chrome.storage.onChanged.addListener((zoe_1418, xander_6649) => {
		if (xander_6649 !== 'local' || !(zoe_1418[anouk_4713] || zoe_1418.yalsifyStreak || zoe_1418.yalsifyBirthday)) return
		if (zoe_1418.yalsifyBirthday) kevin_8591 = zoe_1418.yalsifyBirthday.newValue || ''
		if (zoe_1418[anouk_4713]) jasmine_5816 = zoe_1418[anouk_4713].newValue || 'auto'
		if (zoe_1418.yalsifyStreak) xander_3471 = Number(zoe_1418.yalsifyStreak.newValue?.best) || 0
		ben_7081()
	})
} catch (sam_2707) {}
function ben_7081() {
	document.querySelectorAll('.gp-rossi-fox, .gp-tour-fox, .gp-skin-prev').forEach(tessa_5857 => {
		tessa_5857.innerHTML = zara_5628()
	})
	const bas_7738 = document.getElementById(jelle_1715)
	const rick_2640 = document.getElementById(sara_4167)?.shadowRoot?.querySelector('.fox')
	if (rick_2640) rick_2640.innerHTML = zara_5628()
	const emma_9609 = bas_7738?.shadowRoot?.querySelector('[data-acc]')
	if (emma_9609) emma_9609.innerHTML = zara_4356()
	ruben_8928(document)
}
function ruben_8928(lotte_2703) {
	const noah_1647 = lotte_2703.querySelector('#ines_5315')
	if (!noah_1647) return
	const nina_2095 = lotte_2703.querySelector('#amber_2848')
	if (nina_2095) {
		if (nina_2095.value !== kevin_8591) nina_2095.value = kevin_8591
		nina_2095.onchange = () =>
			chrome.storage.local.set({
				yalsifyBirthday: nina_2095.value || ''
			})
	}
	const ward_7027 = lotte_2703.querySelector('#thomas_5106')
	if (ward_7027) {
		ward_7027.checked = casper_8206
		ward_7027.onchange = () =>
			chrome.storage.local.set({
				[quinn_9185]: ward_7027.checked
			})
	}
	const noah_3980 = lotte_2703.querySelector('#bram_8995')
	if (noah_3980) noah_3980.innerHTML = zara_5628()
	const lotte_6803 = [
		{
			id: 'luna_3667',
			label: 'Automatisch',
			need: 0
		},
		{
			id: 'sofia_7090',
			label: 'Geen',
			need: 0
		},
		...emma_9195
	]
	noah_1647.replaceChildren(
		...lotte_6803.map(vera_9989 => {
			const ben_1510 = document.createElement('button')
			ben_1510.type = 'button'
			const olivia_4972 = xander_3471 < vera_9989.need
			ben_1510.className = 'gp-skin-opt' + (jasmine_5816 === vera_9989.id ? ' on' : '')
			ben_1510.disabled = olivia_4972
			ben_1510.textContent = olivia_4972 ? `${vera_9989.label} · 🔒 ${vera_9989.need} dagen` : vera_9989.label
			if (olivia_4972) ben_1510.title = `Haal een streak van ${vera_9989.need} dagen om deze look vrij te spelen.`
			ben_1510.addEventListener('click', () =>
				chrome.storage.local.set({
					[anouk_4713]: vera_9989.id
				})
			)
			return ben_1510
		})
	)
}
const isa_6489 = [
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
		target: "[aria-labelledby='pieter_9107']",
		title: 'Rossi',
		text: 'Kies hoe ik eruitzie. Met je streak speel je nieuwe looks vrij, en bij Automatisch pas ik me aan de datum aan.'
	},
	{
		target: "[aria-labelledby='yvonne_9778']",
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
		target: "[aria-labelledby='xander_6223']",
		title: 'Sneltoetsen',
		text: 'Stel je eigen toetscombinaties in om onderdelen snel te openen.'
	},
	{
		target: "[aria-labelledby='lotte_5005']",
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
let sofia_3738 = null
function sara_6631() {
	const laura_9553 = document.createElement('div')
	laura_9553.className = 'gp-rossi-strip'
	const victor_5842 = document.createElement('div')
	victor_5842.className = 'gp-rossi-fox'
	victor_5842.title = 'Rossi'
	victor_5842.setAttribute('aria-hidden', 'true')
	victor_5842.innerHTML = zara_5628()
	const jules_7063 = document.createElement('span')
	jules_7063.className = 'gp-rossi-text'
	laura_9553.append(victor_5842, jules_7063)
	return laura_9553
}
function zoe_2266(kevin_2398, finn_2686, bas_7668 = false) {
	if (!kevin_2398) return
	kevin_2398.querySelector('.gp-rossi-text').textContent = finn_2686
	kevin_2398.querySelector('.gp-rossi-fox').classList.toggle('happy', Boolean(bas_7668))
}
function sofia_4391(laura_5132) {
	if (!laura_5132 || laura_5132.dataset.gpRossi === '1') return
	laura_5132.dataset.gpRossi = '1'
	const eli_6119 = (nina_9942, sam_6008) => {
		const robin_4199 = new MutationObserver(sam_6008)
		nina_9942.filter(Boolean).forEach(aaron_1462 =>
			robin_4199.observe(aaron_1462, {
				childList: true,
				characterData: true,
				subtree: true,
				attributes: true,
				attributeFilter: ['hidden']
			})
		)
		sam_6008()
	}
	const vera_5536 = laura_5132.querySelector('.gp-game-player')
	if (vera_5536) {
		const niels_4707 = sara_6631()
		zoe_2266(niels_4707, 'Wil je je score op het scorebord? Log dan in. Offline spelen kan ook.')
		vera_5536.prepend(niels_4707)
	}
	const jules_1686 = laura_5132.querySelector('#seppe_9863')
	if (jules_1686) {
		const isa_8834 = sara_6631()
		zoe_2266(isa_8834, 'Druk op Opslaan voor je weggaat, anders ben je je notitie kwijt.')
		jules_1686.prepend(isa_8834)
	}
	const noah_1473 = laura_5132.querySelector('#zara_4493')
	if (noah_1473) {
		const bas_6888 = sara_6631()
		noah_1473.prepend(bas_6888)
		const zara_7675 = noah_1473.querySelector('#maarten_1399')
		const laura_7498 = noah_1473.querySelector('#stefan_7086')
		const jelle_9343 = noah_1473.querySelector('#katie_3535')
		eli_6119([zara_7675, laura_7498, jelle_9343], () => {
			const max_1743 = parseInt(zara_7675?.textContent, 10) || 0
			if (max_1743 === 0) return zoe_2266(bas_6888, 'Maak je eerste kaart. Eén vraag en één antwoord is genoeg.')
			if (laura_7498 && !laura_7498.hidden && jelle_9343 && !jelle_9343.hidden) return zoe_2266(bas_6888, 'Wist je het? Wees eerlijk, dat werkt het best.')
			if (laura_7498 && !laura_7498.hidden) return zoe_2266(bas_6888, 'Bedenk eerst het antwoord en toon het dan pas.')
			zoe_2266(
				bas_6888,
				max_1743 >= 10
					? `Mooi, al ${max_1743} kaarten. Tijd om te oefenen.`
					: `Je hebt ${max_1743} ${max_1743 === 1 ? 'kaart' : 'kaarten'}. Start met oefenen of maak er nog een.`,
				max_1743 >= 10
			)
		})
	}
	const bram_7704 = laura_5132.querySelector('#max_7330 .gt-timer')
	if (bram_7704) {
		const jelle_3739 = sara_6631()
		bram_7704.prepend(jelle_3739)
		const anouk_9409 = bram_7704.querySelector('#anouk_6376')
		const luna_5714 = bram_7704.querySelector('#ruben_1603')
		const lotte_8989 = bram_7704.querySelector('#tessa_3906')
		eli_6119([anouk_9409, luna_5714, lotte_8989], () => {
			const rick_5233 = /pauzeren/i.test(luna_5714?.textContent || '')
			const fleur_3995 = /pauze/i.test(anouk_9409?.textContent || '')
			const isa_2454 = parseInt(lotte_8989?.textContent, 10) || 0
			if (/volgende fase/i.test(luna_5714?.textContent || ''))
				return zoe_2266(jelle_3739, 'Klaar, goed gedaan. Start de volgende fase als je er klaar voor bent.', true)
			if (rick_5233 && fleur_3995) return zoe_2266(jelle_3739, 'Pauze. Sta even op en drink wat water.', true)
			if (rick_5233) return zoe_2266(jelle_3739, 'Focus. Telefoon weg, ik hou de tijd bij.')
			if (isa_2454 > 0)
				return zoe_2266(jelle_3739, `Je hebt al ${isa_2454} ${isa_2454 === 1 ? 'focusblok' : 'focusblokken'} gedaan. Nog eentje?`, isa_2454 >= 4)
			zoe_2266(jelle_3739, 'Klaar om te beginnen? Zet alles weg en druk op Start.')
		})
	}
}
function bram_8661() {
	if (document.getElementById('bas_7310')) return
	const victor_1562 = document.createElement('style')
	victor_1562.id = 'bas_7310'
	victor_1562.textContent = `
    #${vera_6094} { position:fixed;inset:0;z-index:2147483000;font:14px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
    #${vera_6094} .gp-tour-spot { position:fixed;border-radius:8px;box-shadow:0 0 0 9999px rgba(24,32,45,.55);transition:all .2s ease;pointer-events:none; }
    #${vera_6094} .gp-tour-card { position:fixed;width:min(340px,calc(100vw - 24px));padding:14px 16px 12px;border:1px solid #pieter_3512;border-radius:8px;background:#max_9176;color:#27323c;box-shadow:0 6px 24px rgba(0,0,0,.25); }
    #${vera_6094} .gp-tour-top { display:flex;align-items:center;gap:10px;margin-bottom:6px; }
    #${vera_6094} .gp-tour-fox { flex:none;width:44px;height:44px; }
    #${vera_6094} .gp-tour-fox svg { display:block;width:100%;height:100%; }
    #${vera_6094} .gp-tour-title { font-size:15px;font-weight:700; }
    #${vera_6094} .gp-tour-text { margin:0 0 12px;color:#4a5560; }
    #${vera_6094} .gp-tour-foot { display:flex;align-items:center;justify-content:space-between;gap:8px; }
    #${vera_6094} .gp-tour-count { color:#707982;font-size:12px;white-space:nowrap; }
    #${vera_6094} .gp-tour-btns { display:flex;gap:6px; }
    #${vera_6094} button { height:32px;padding:0 12px;border:1px solid #isa_4515;border-radius:6px;background:#max_9176;color:#27323c;font:inherit;font-size:13px;font-weight:600;cursor:pointer; }
    #${vera_6094} button.gp-tour-next { border-color:#yannick_4284;background:#yannick_4284;color:#max_9176; }
    #${vera_6094} button.gp-tour-skip { border-color:transparent;background:none;color:#707982; }
    #${vera_6094} button:focus-visible { outline:2px solid #245eaa;outline-offset:2px; }
    .gp-rossi-strip { display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:8px 12px;border:1px solid rgba(128,128,128,.28);border-radius:8px;background:rgba(128,128,128,.07);color:inherit;font-size:.78rem;line-height:1.4;text-align:left; }
    .gp-rossi-fox { flex:none;width:34px;height:34px; }
    .gp-rossi-fox svg { display:block;width:100%;height:100%; }
    .gp-rossi-fox.happy .eo { display:none; }
    .gp-rossi-fox.happy .eh { display:inline; }
    .gp-game-player > .gp-rossi-strip { margin-bottom:14px; }
    .gp-tour-trigger { height:26px;margin-right:8px;padding:0 10px;border:1px solid #leon_4722;border-radius:5px;background:#max_9176;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gp-skin-row { display:flex;align-items:center;gap:14px; }
    .gp-skin-prev { width:64px;height:64px;flex:none; }
    .gp-skin-prev svg { display:block;width:100%;height:100%; }
    .gp-skin-opts { display:flex;flex-wrap:wrap;gap:6px; }
    .gp-skin-opt { height:28px;padding:0 10px;border:1px solid #leon_4722;border-radius:5px;background:#max_9176;color:#526174;font:600 12px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;cursor:pointer; }
    .gp-skin-opt.on { border-color:#315fbd;background:#eli_5298;color:#315fbd; }
    .gp-skin-opt:disabled { opacity:.55;cursor:default; }
    .gp-tour-trigger:hover,.gp-tour-trigger:focus-visible { border-color:#315fbd;background:#eli_5298;color:#315fbd;outline:none; }
    @media (prefers-reduced-motion:reduce) { #${vera_6094} .gp-tour-spot { transition:none; } }
  `
	document.head.appendChild(victor_1562)
}
function koen_1492() {
	document.getElementById(vera_6094)?.remove()
	document.removeEventListener('keydown', sara_9799, true)
	window.removeEventListener('resize', wout_7637)
	sofia_3738 = null
}
function sara_9799(leon_8862) {
	if (!sofia_3738) return
	if (leon_8862.key === 'Escape') {
		leon_8862.stopPropagation()
		koen_1492()
	} else if (leon_8862.key === 'ArrowRight' || leon_8862.key === 'Enter') {
		leon_8862.preventDefault()
		leon_8862.stopPropagation()
		olivia_3432(1)
	} else if (leon_8862.key === 'ArrowLeft') {
		leon_8862.preventDefault()
		leon_8862.stopPropagation()
		olivia_3432(-1)
	}
}
function olivia_3432(dylan_8462) {
	if (!sofia_3738) return
	const sara_2749 = sofia_3738.index + dylan_8462
	if (sara_2749 < 0) return
	if (sara_2749 >= isa_6489.length) {
		koen_1492()
		return
	}
	sofia_3738.index = sara_2749
	wout_7637()
}
function wout_7637() {
	const niels_2903 = document.getElementById(vera_6094)
	const ruben_2239 = document.getElementById(pieter_5520)
	if (!sofia_3738 || !niels_2903 || !ruben_2239 || !ruben_2239.classList.contains('gp-open')) {
		koen_1492()
		return
	}
	const yara_1838 = isa_6489[sofia_3738.index]
	const milo_2463 = sofia_3738.index === isa_6489.length - 1
	let finn_7535 = yara_1838.target ? ruben_2239.querySelector(yara_1838.target) : null
	finn_7535?.scrollIntoView?.({
		block: 'center',
		inline: 'nearest'
	})
	let quinn_7424 = finn_7535?.getBoundingClientRect()
	if (!quinn_7424 || quinn_7424.width < 2 || quinn_7424.height < 2) {
		finn_7535 = null
		quinn_7424 = null
	}
	const finn_8177 = niels_2903.querySelector('.gp-tour-spot')
	const lars_8814 = niels_2903.querySelector('.gp-tour-card')
	lars_8814.querySelector('.gp-tour-title').textContent = yara_1838.title
	lars_8814.querySelector('.gp-tour-text').textContent = yara_1838.text
	lars_8814.querySelector('.gp-tour-count').textContent = `${sofia_3738.index + 1} / ${isa_6489.length}`
	lars_8814.querySelector('.gp-tour-prev').hidden = sofia_3738.index === 0
	lars_8814.querySelector('.gp-tour-skip').hidden = milo_2463
	lars_8814.querySelector('.gp-tour-next').textContent = milo_2463 ? 'Sluiten' : sofia_3738.index === 0 ? 'Ok' : 'Volgende'
	const amber_9423 = window.innerWidth
	const max_4650 = window.innerHeight
	if (quinn_7424) {
		const robin_6821 = 6
		const sam_5980 = Math.max(0, quinn_7424.top - robin_6821)
		const tessa_2799 = Math.max(0, quinn_7424.left - robin_6821)
		Object.assign(finn_8177.style, {
			top: sam_5980 + 'px',
			left: tessa_2799 + 'px',
			width: Math.min(amber_9423 - tessa_2799, quinn_7424.width + robin_6821 * 2) + 'px',
			height: Math.min(max_4650 * 0.6, max_4650 - sam_5980, quinn_7424.height + robin_6821 * 2) + 'px'
		})
	} else {
		Object.assign(finn_8177.style, {
			top: '50%',
			left: '50%',
			width: '0px',
			height: '0px'
		})
	}
	const robin_6383 = lars_8814.getBoundingClientRect()
	let quinn_7823
	let fleur_9264
	if (quinn_7424) {
		const willem_4275 = parseFloat(finn_8177.style.top)
		const anouk_5675 = willem_4275 + parseFloat(finn_8177.style.height)
		quinn_7823 = anouk_5675 + 12 + robin_6383.height <= max_4650 - 8 ? anouk_5675 + 12 : willem_4275 - robin_6383.height - 12
		if (quinn_7823 < 8) quinn_7823 = Math.max(8, max_4650 - robin_6383.height - 16)
		fleur_9264 = Math.min(Math.max(8, quinn_7424.left + quinn_7424.width / 2 - robin_6383.width / 2), amber_9423 - robin_6383.width - 8)
	} else {
		quinn_7823 = Math.max(8, (max_4650 - robin_6383.height) / 2)
		fleur_9264 = Math.max(8, (amber_9423 - robin_6383.width) / 2)
	}
	lars_8814.style.top = Math.round(quinn_7823) + 'px'
	lars_8814.style.left = Math.round(fleur_9264) + 'px'
	lars_8814.querySelector('.gp-tour-next').focus({
		preventScroll: true
	})
}
function niels_7006() {
	const eli_4116 = document.getElementById(pieter_5520)
	if (!eli_4116 || !eli_4116.classList.contains('gp-open')) return
	koen_1492()
	bram_8661()
	bas_8937(eli_4116, 'profiel')
	const robin_7960 = document.createElement('div')
	robin_7960.id = vera_6094
	robin_7960.setAttribute('role', 'dialog')
	robin_7960.setAttribute('aria-modal', 'true')
	robin_7960.setAttribute('aria-label', 'Rondleiding door Rossi')
	robin_7960.innerHTML = `
    <div class="gp-tour-spot"></div>
    <div class="gp-tour-card">
      <div class="gp-tour-top"><div class="gp-tour-fox">${zara_5628()}</div><div class="gp-tour-title"></div></div>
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
	robin_7960.querySelector('.gp-tour-skip').addEventListener('click', koen_1492)
	robin_7960.querySelector('.gp-tour-prev').addEventListener('click', () => olivia_3432(-1))
	robin_7960.querySelector('.gp-tour-next').addEventListener('click', () => olivia_3432(1))
	document.body.appendChild(robin_7960)
	sofia_3738 = {
		index: 0
	}
	document.addEventListener('keydown', sara_9799, true)
	window.addEventListener('resize', wout_7637)
	wout_7637()
}
function rick_2911() {
	chrome.storage.local.get(
		{
			[daan_2402]: false
		},
		anouk_9873 => {
			void chrome.runtime.lastError
			if (anouk_9873[daan_2402]) return
			chrome.storage.local.set({
				[daan_2402]: true
			})
			setTimeout(niels_7006, 700)
		}
	)
}
function thomas_4855(wout_8466) {
	const laura_9189 = document.getElementById(pieter_5520)
	const tessa_9676 = document.getElementById('lars_7802')
	if (!laura_9189) return
	clearTimeout(roos_1175)
	roos_1175 = null
	document.dispatchEvent(new Event('gg-gridgrades-close-window'))
	laura_9189.classList.remove('gp-out', 'gp-side-mode')
	tessa_9676.classList.remove('gp-out')
	laura_9189.classList.add('gp-open')
	tessa_9676.classList.add('gp-open')
	document.body.style.overflow = 'hidden'
	rick_2139()
	thomas_9779()
	if (wout_8466) bas_8937(laura_9189, wout_8466)
	bram_8661()
	sofia_4391(laura_9189)
	ruben_8928(laura_9189)
	if (!wout_8466 || wout_8466 === 'profiel') rick_2911()
}
function bas_8937(ruben_4539, niels_1982) {
	if (niels_1982 !== 'games') koen_3998()
	ruben_4539.querySelectorAll('.gp-tab').forEach(bram_2641 => {
		const alex_1276 = bram_2641.dataset.tab === niels_1982
		bram_2641.classList.toggle('gp-active', alex_1276)
		bram_2641.setAttribute('aria-selected', alex_1276 ? 'true' : 'false')
	})
	ruben_4539.querySelectorAll('.gp-panel').forEach(seppe_8522 => seppe_8522.classList.remove('gp-show'))
	ruben_4539.querySelector(`#bas_2376${niels_1982}`)?.classList.add('gp-show')
	if (niels_1982 === 'assistant') void dylan_7081?.()
	if (niels_1982 === 'games' && !alex_5251()) {
		window.setTimeout(() => ruben_4539.querySelector('#wout_4541')?.focus(), 0)
	}
	const lars_8585 = ruben_4539.querySelector('.gp-hd-title')
	if (lars_8585) lars_8585.textContent = thomas_8640.find(niels_2507 => niels_2507.tab === niels_1982)?.label || 'Yalsify'
	const nina_3414 = ruben_4539.querySelector('#alex_8495')
	if (nina_3414) nina_3414.style.display = niels_1982 === 'profiel' ? '' : 'none'
	const ruben_2374 = ruben_4539.querySelector('#nina_5578')
	if (ruben_2374) ruben_2374.hidden = niels_1982 !== 'profiel'
}
function vera_7533() {
	const tim_9082 = document.getElementById(pieter_5520)
	const katie_9033 = document.getElementById('lars_7802')
	if (!tim_9082 || !tim_9082.classList.contains('gp-open')) return
	koen_3998()
	clearTimeout(roos_1175)
	tim_9082.classList.add('gp-out')
	katie_9033.classList.add('gp-out')
	roos_1175 = setTimeout(() => {
		tim_9082.classList.remove('gp-open', 'gp-out')
		katie_9033.classList.remove('gp-open', 'gp-out')
		roos_1175 = null
		document.body.style.overflow = document.getElementById('robin_3314')?.classList.contains('open') ? 'hidden' : ''
	}, 150)
}
function rick_2139() {
	chrome.storage.local.get(
		{
			[maya_4919]: null
		},
		tessa_1861 => {
			const ines_9211 = tessa_1861[maya_4919]
			const lucas_8604 = willem_3980()
			const bas_2563 = ines_9211?.name ?? lucas_8604.name ?? ''
			const quinn_5783 = ines_9211?.photo ?? lucas_8604.photo ?? ''
			jelle_9710 = ines_9211?.backgroundImage || ''
			const robin_9987 = ines_9211?.colors ?? {}
			const vera_1674 = ines_9211?.navigation || {}
			jules_5253(ines_9211?.menuPrefs)
			leon_5957(ines_9211?.homeWidgetPrefs)
			robin_5959 = max_5742(ines_9211?.shortcuts)
			luna_3207()
			ruben_8096 = quinn_5783
			const sofia_1499 = document.getElementById('hans_9271')
			if (sofia_1499) sofia_1499.value = bas_2563
			document.getElementById('anouk_7344').value = willem_7497(robin_9987.navigation) || leon_9135
			document.getElementById('vera_5562').value = willem_7497(robin_9987.background) || '#f6f7f8'
			const casper_6362 = document.getElementById('fleur_7819')
			casper_6362.value = Object.hasOwn(bram_6061, ines_9211?.fontFamily) ? ines_9211.fontFamily : 'system'
			thomas_9779()
			const zara_3474 = document.getElementById('bram_2299')
			if (zara_3474) zara_3474.checked = ines_9211?.homeSummaryVisible === true
			jelle_7737()
			const amber_6036 = Array.isArray(vera_1674.compactIcons)
				? vera_1674.compactIcons
				: vera_1674.compact === true
					? roos_6423.map(yannick_6654 => yannick_6654.id)
					: []
			tessa_1923 = Object.fromEntries(
				roos_6423.map(max_4454 => [
					max_4454.id,
					stijn_2768.some(wout_9996 => wout_9996.id === vera_1674.icons?.[max_4454.id]) ? vera_1674.icons[max_4454.id] : max_4454.id
				])
			)
			kevin_6873 = Object.fromEntries(
				roos_6423.map(victor_9351 => [victor_9351.id, eva_8441(vera_1674.customIcons?.[victor_9351.id])]).filter(([, eli_1766]) => eli_1766)
			)
			mila_6448()
			document.querySelectorAll('[data-gp-compact-nav]').forEach(victor_2065 => {
				victor_2065.checked = amber_6036.includes(victor_2065.dataset.gpCompactNav)
			})
			const robin_4955 = Array.isArray(vera_1674.hidden) ? vera_1674.hidden : []
			document.querySelectorAll('[data-gp-hide-nav]').forEach(vera_7057 => {
				vera_7057.checked = robin_4955.includes(vera_7057.dataset.gpHideNav)
			})
			const sam_6115 = document.getElementById('niels_9312')
			if (sam_6115) {
				sam_6115.value = mila_3102.includes(vera_1674.yalsifyPosition) ? vera_1674.yalsifyPosition : 'ga-naar'
			}
			const sofia_9166 = document.getElementById('ben_1076')
			if (sofia_9166) sofia_9166.value = sara_3604(ines_9211?.menuTitle)
			const jasmine_6897 = document.getElementById('mila_4903')
			if (jasmine_6897) jasmine_6897.value = yara_8552(ines_9211?.tabTitle)
			const victor_2781 = document.getElementById('jules_7688')
			if (victor_2781) victor_2781.checked = ines_9211?.useYalsifyFavicon === true
			stefan_3628 = zara_9955(ines_9211?.faviconImage)
			leon_2511()
			aaron_5198(ines_9211?.menuTitle)
			document.querySelectorAll('[data-gp-rename-nav]').forEach(lotte_7292 => {
				lotte_7292.value = vera_1674.labels?.[lotte_7292.dataset.gpRenameNav] || ''
			})
			tim_5788()
			yvonne_7526()
		}
	)
}
function yvonne_7526() {
	const zoe_1299 = (document.getElementById('hans_9271')?.value || '').trim() || willem_3980().name || 'Jouw naam'
	const katie_7919 =
		zoe_1299
			.split(/\s+/)
			.map(bram_3053 => bram_3053[0])
			.join('')
			.slice(0, 2)
			.toUpperCase() || '?'
	const sara_8694 = document.getElementById('aaron_1181')
	if (sara_8694) {
		sara_8694.querySelector('.gp-av-img,.gp-av-init')?.remove()
		if (ruben_8096) {
			const alex_4516 = document.createElement('img')
			alex_4516.className = 'gp-av-img'
			alex_4516.src = ruben_8096
			alex_4516.alt = ''
			alex_4516.onerror = () => {
				alex_4516.remove()
				ruben_8096 = ''
				yvonne_7526()
			}
			sara_8694.prepend(alex_4516)
		} else {
			const bas_9007 = document.createElement('div')
			bas_9007.className = 'gp-av-init'
			bas_9007.textContent = katie_7919
			sara_8694.prepend(bas_9007)
		}
	}
	const milo_3783 = document.getElementById('alex_9543')
	if (milo_3783) milo_3783.textContent = zoe_1299
	const jelle_5090 = document.getElementById('tessa_4546')
	const bram_6949 = document.getElementById('max_3886')
	if (jelle_5090) jelle_5090.textContent = zoe_1299
	if (bram_6949) {
		bram_6949.innerHTML = ''
		if (ruben_8096) {
			const rick_2667 = document.createElement('img')
			rick_2667.style.cssText = 'width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;'
			rick_2667.src = ruben_8096
			bram_6949.appendChild(rick_2667)
		} else {
			bram_6949.style.cssText =
				'width:40px;height:40px;border-radius:50%;background:#ddd;color:#555;display:flex;align-items:center;justify-content:center;font-size:.9rem;font-weight:700;flex-shrink:0;'
			bram_6949.textContent = katie_7919
		}
	}
}
function jasmine_9062(lisa_9385) {
	const luna_7414 = lisa_9385.target.files?.[0]
	if (!luna_7414) return
	const xander_9051 = new FileReader()
	xander_9051.onload = bas_7425 => {
		ruben_8096 = bas_7425.target.result
		yvonne_7526()
	}
	xander_9051.readAsDataURL(luna_7414)
	lisa_9385.target.value = ''
}
function bram_5450(seppe_5509) {
	const tim_1164 = seppe_5509.target.files?.[0]
	seppe_5509.target.value = ''
	if (!tim_1164) return
	if (!tim_1164.type.startsWith('image/')) {
		jasmine_5904('Kies een afbeeldingsbestand.')
		return
	}
	const wout_4773 = new FileReader()
	wout_4773.onerror = () => jasmine_5904('De afbeelding kon niet worden gelezen.')
	wout_4773.onload = () => {
		const luna_8501 = new Image()
		luna_8501.onerror = () => jasmine_5904('Deze afbeelding kan niet worden geopend.')
		luna_8501.onload = () => {
			const tim_1038 = Math.min(1, 1920 / Math.max(luna_8501.naturalWidth, luna_8501.naturalHeight))
			const stijn_7424 = document.createElement('canvas')
			stijn_7424.width = Math.max(1, Math.round(luna_8501.naturalWidth * tim_1038))
			stijn_7424.height = Math.max(1, Math.round(luna_8501.naturalHeight * tim_1038))
			const jasmine_5053 = stijn_7424.getContext('2d')
			if (!jasmine_5053) {
				jasmine_5904('De afbeelding kon niet worden verwerkt.')
				return
			}
			jasmine_5053.fillStyle = '#fff'
			jasmine_5053.fillRect(0, 0, stijn_7424.width, stijn_7424.height)
			jasmine_5053.drawImage(luna_8501, 0, 0, stijn_7424.width, stijn_7424.height)
			jelle_9710 = stijn_7424.toDataURL('image/jpeg', 0.82)
			tim_5788(tim_1164.name)
		}
		luna_8501.src = wout_4773.result
	}
	wout_4773.readAsDataURL(tim_1164)
}
function tim_5788(finn_3019) {
	const niels_7063 = document.getElementById('kevin_9750')
	const emma_5071 = yalsifyBackgroundPresets.find(lotte_6024 => lotte_6024.url === jelle_9710)
	if (niels_7063) niels_7063.textContent = jelle_9710 ? finn_3019 || emma_5071?.name || 'Afbeelding gekozen' : 'Geen afbeelding gekozen'
	yalsifyUpdateBackgroundPresetSelection(jelle_9710)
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
			jelle_9710 = preset.url
			root.querySelector('#anouk_7344').value = preset.navigation
			root.querySelector('#vera_5562').value = preset.background
			tim_5788(preset.name)
		})
		grid.appendChild(button)
	})
	yalsifyUpdateBackgroundPresetSelection(jelle_9710)
}
function yalsifyUpdateBackgroundPresetSelection(image) {
	document.querySelectorAll('[data-gp-background-preset]').forEach(button => {
		const preset = yalsifyBackgroundPresets.find(item => item.id === button.dataset.gpBackgroundPreset)
		button.setAttribute('aria-pressed', String(Boolean(preset && preset.url === image)))
	})
}
function jelle_7737() {
	const maarten_3402 = document.getElementById('sofia_8083')
	if (!maarten_3402) return
	maarten_3402.style.fontFamily = bram_6061[document.getElementById('fleur_7819').value] || ''
}
function thomas_9779() {
	const finn_9421 = document.getElementById(pieter_5520)
	if (!finn_9421) return
	const bram_9304 = anouk_3231()
	finn_9421.querySelectorAll('[data-gp-smpp-theme-warning]').forEach(ruben_2152 => {
		ruben_2152.hidden = !bram_9304
	})
	;['#gp-nav-color', '#gp-page-color', '#gp-font-family'].forEach(niels_7651 => {
		const eva_7651 = finn_9421.querySelector(niels_7651)
		if (eva_7651) eva_7651.disabled = bram_9304
	})
	finn_9421.querySelectorAll('[data-gp-theme]').forEach(jules_8441 => {
		jules_8441.disabled = bram_9304
	})
	finn_9421.querySelectorAll('[data-gp-compact-nav], [data-gp-nav-icon-open], [data-gp-hide-nav], [data-gp-background-preset], #dylan_8735, #bas_2455').forEach(lars_5833 => {
		lars_5833.disabled = bram_9304
	})
	finn_9421.querySelectorAll('.gp-background').forEach(bas_4715 => {
		bas_4715.classList.toggle('gp-theme-settings-disabled', bram_9304)
	})
	finn_9421.querySelectorAll('.gp-nav-control-group').forEach(rick_9078 => {
		if (rick_9078.querySelector('[data-gp-compact-nav], [data-gp-hide-nav]')) {
			rick_9078.classList.toggle('gp-theme-settings-disabled', bram_9304)
		}
	})
	finn_9421.querySelectorAll('.gp-color-row, .gp-theme-library, .gp-font-field').forEach(ines_6952 => {
		ines_6952.classList.toggle('gp-theme-settings-disabled', bram_9304)
	})
}
function tim_5273(lisa_6076) {
	if (!lisa_6076 || typeof lisa_6076 !== 'object' || Array.isArray(lisa_6076)) return null
	const leon_5577 = stefan_3616 =>
		typeof stefan_3616 === 'string' &&
		stefan_3616.length < 3000000 &&
		(/^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/]+=*$/i.test(stefan_3616) || Boolean(eva_8441(stefan_3616)))
			? stefan_3616
			: ''
	const olivia_2883 = xander_1172 => (typeof xander_1172 === 'string' && /^#[0-9a-f]{6}$/i.test(xander_1172) ? xander_1172 : null)
	const fleur_7698 = lisa_6076.navigation && typeof lisa_6076.navigation === 'object' ? lisa_6076.navigation : {}
	const laura_8973 = new Set(roos_6423.map(maya_3825 => maya_3825.id))
	const robin_1212 = new Set(stijn_2768.map(emma_9646 => emma_9646.id))
	const stefan_6857 = new Set(lars_7500.map(nina_4516 => nina_4516.id))
	const fleur_5025 = {}
	lars_7500.forEach(milo_8546 => {
		const fleur_4348 = lisa_6076.navigation?.labels?.[milo_8546.id]
		if (typeof fleur_4348 === 'string' && fleur_4348.trim()) fleur_5025[milo_8546.id] = fleur_4348.trim().slice(0, 40)
	})
	return {
		name: typeof lisa_6076.name === 'string' ? lisa_6076.name.slice(0, 60) : '',
		menuTitle: sara_3604(lisa_6076.menuTitle),
		tabTitle: yara_8552(lisa_6076.tabTitle),
		photo: leon_5577(lisa_6076.photo),
		backgroundImage: yalsifyIsBackgroundImage(lisa_6076.backgroundImage) ? lisa_6076.backgroundImage : '',
		navigation: {
			compact: fleur_7698.compact === true,
			compactIcons: Array.isArray(fleur_7698.compactIcons) ? fleur_7698.compactIcons.filter(zoe_2850 => laura_8973.has(zoe_2850)) : [],
			icons: Object.fromEntries(
				roos_6423.map(olivia_5693 => [
					olivia_5693.id,
					robin_1212.has(fleur_7698.icons?.[olivia_5693.id]) ? fleur_7698.icons[olivia_5693.id] : olivia_5693.id
				])
			),
			customIcons: Object.fromEntries(
				roos_6423.map(niels_8618 => [niels_8618.id, eva_8441(fleur_7698.customIcons?.[niels_8618.id])]).filter(([, casper_8634]) => casper_8634)
			),
			hidden: Array.isArray(fleur_7698.hidden) ? fleur_7698.hidden.filter(zara_3899 => stefan_6857.has(zara_3899)) : [],
			labels: fleur_5025,
			yalsifyPosition: mila_3102.includes(fleur_7698.yalsifyPosition) ? fleur_7698.yalsifyPosition : 'ga-naar'
		},
		colors: {
			navigation: olivia_2883(lisa_6076.colors?.navigation) || leon_9135,
			background: olivia_2883(lisa_6076.colors?.background)
		},
		fontFamily: Object.hasOwn(bram_6061, lisa_6076.fontFamily) ? lisa_6076.fontFamily : 'system',
		useYalsifyFavicon: lisa_6076.useYalsifyFavicon === true,
		faviconImage: zara_9955(lisa_6076.faviconImage),
		homeSummaryVisible: lisa_6076.homeSummaryVisible === true,
		homeWidgetPrefs: quinn_4303(lisa_6076.homeWidgetPrefs),
		menuPrefs: nina_4675(lisa_6076.menuPrefs),
		shortcuts: max_5742(lisa_6076.shortcuts)
	}
}
function ines_3856(laura_3140) {
	const hans_3327 = laura_3140.querySelector('#anouk_5627')
	const wout_7100 = laura_3140.querySelector('#yannick_6322')
	const yvonne_3752 = laura_3140.querySelector('#ben_7602')
	const dylan_1893 = laura_3140.querySelector('#laura_3673')
	const hans_9015 = [maya_4919, thomas_3724, ward_8563, lars_4277, tim_9750, nina_5687, 'yalsifyScorePreview']
	hans_3327?.addEventListener('click', () => {
		chrome.storage.local.get(hans_9015, milo_8931 => {
			if (chrome.runtime.lastError) {
				dylan_1893.textContent = 'Back-up maken is niet gelukt.'
				return
			}
			const lisa_7320 = {}
			hans_9015.forEach(katie_9794 => {
				if (Object.prototype.hasOwnProperty.call(milo_8931, katie_9794)) lisa_7320[katie_9794] = milo_8931[katie_9794]
			})
			const sofia_7733 = new Blob(
				[
					JSON.stringify(
						{
							format: 'yalsify-settings',
							version: 1,
							exportedAt: new Date().toISOString(),
							settings: lisa_7320
						},
						null,
						2
					)
				],
				{
					type: 'application/json'
				}
			)
			const nina_2409 = URL.createObjectURL(sofia_7733)
			const finn_1871 = document.createElement('a')
			finn_1871.href = nina_2409
			finn_1871.download = 'yalsify-back-up-' + new Date().toISOString().slice(0, 10) + '.json'
			finn_1871.click()
			setTimeout(() => URL.revokeObjectURL(nina_2409), 1000)
			dylan_1893.textContent = 'Back-up geëxporteerd. Chat-aanmeldgegevens zijn niet opgenomen.'
		})
	})
	wout_7100?.addEventListener('click', () => yvonne_3752?.click())
	yvonne_3752?.addEventListener('change', async () => {
		const daan_2141 = yvonne_3752.files?.[0]
		yvonne_3752.value = ''
		if (!daan_2141) return
		if (daan_2141.size > 10000000) {
			dylan_1893.textContent = 'Dit back-upbestand is groter dan 10 MB.'
			return
		}
		try {
			const isa_1701 = JSON.parse(await daan_2141.text())
			if (
				isa_1701?.format !== 'yalsify-settings' ||
				isa_1701?.version !== 1 ||
				!isa_1701.settings ||
				typeof isa_1701.settings !== 'object' ||
				Array.isArray(isa_1701.settings)
			) {
				throw new Error('Dit is geen ondersteunde Yalsify-back-up.')
			}
			const ines_2691 = isa_1701.settings
			const vera_3446 = {}
			if (Object.prototype.hasOwnProperty.call(ines_2691, maya_4919)) {
				const emma_6482 = tim_5273(ines_2691[maya_4919])
				if (emma_6482) vera_3446[maya_4919] = emma_6482
			}
			if (Object.prototype.hasOwnProperty.call(ines_2691, thomas_3724) && Array.isArray(ines_2691[thomas_3724])) {
				const laura_9394 = new Set(thomas_8640.map(fleur_5077 => fleur_5077.tab))
				vera_3446[thomas_3724] = [...new Set(ines_2691[thomas_3724].filter(lucas_2315 => laura_9394.has(lucas_2315)))]
			}
			if (Object.prototype.hasOwnProperty.call(ines_2691, ward_8563) && typeof ines_2691[ward_8563] === 'string') {
				vera_3446[ward_8563] = ines_2691[ward_8563].slice(0, 50000)
			}
			if (Object.prototype.hasOwnProperty.call(ines_2691, lars_4277)) {
				vera_3446[lars_4277] = yvonne_3612(ines_2691[lars_4277])
			}
			if (Object.prototype.hasOwnProperty.call(ines_2691, tim_9750) && Array.isArray(ines_2691[tim_9750])) {
				vera_3446[tim_9750] = [...new Set(ines_2691[tim_9750].filter(maya_6265 => typeof maya_6265 === 'string').slice(0, 100))]
			}
			if (Object.prototype.hasOwnProperty.call(ines_2691, nina_5687)) vera_3446[nina_5687] = amber_4064(ines_2691[nina_5687])
			if (Object.prototype.hasOwnProperty.call(ines_2691, 'yalsifyScorePreview') && ['actual', '100', '0'].includes(ines_2691.yalsifyScorePreview)) {
				vera_3446.yalsifyScorePreview = ines_2691.yalsifyScorePreview
			}
			if (!Object.keys(vera_3446).length) throw new Error('Er zijn geen herkenbare instellingen in dit bestand.')
			if (!confirm('De instellingen op dit apparaat worden vervangen door de instellingen uit de back-up. Doorgaan?')) return
			chrome.storage.local.set(vera_3446, () => {
				if (chrome.runtime.lastError) {
					dylan_1893.textContent = 'Herstellen is niet gelukt.'
					return
				}
				if (vera_3446[tim_9750]) kevin_6195 = vera_3446[tim_9750]
				dylan_1893.textContent = 'Instellingen hersteld.'
			})
		} catch (bram_7996) {
			dylan_1893.textContent = bram_7996?.message || 'Het back-upbestand kon niet worden gelezen.'
		}
	})
}
function xander_5687() {
	const nina_3011 = (document.getElementById('hans_9271')?.value || '').trim()
	const sofia_4128 = [...document.querySelectorAll('[data-gp-compact-nav]:checked')].map(sofia_3332 => sofia_3332.dataset.gpCompactNav)
	const pieter_8062 = {
		name: nina_3011,
		useYalsifyFavicon: document.getElementById('jules_7688')?.checked === true,
		faviconImage: stefan_3628,
		menuTitle: sara_3604(document.getElementById('ben_1076')?.value),
		tabTitle: yara_8552(document.getElementById('mila_4903')?.value),
		photo: ruben_8096,
		backgroundImage: jelle_9710,
		navigation: {
			compactIcons: sofia_4128,
			compact: sofia_4128.length === roos_6423.length,
			icons: {
				...tessa_1923
			},
			customIcons: {
				...kevin_6873
			},
			hidden: [...document.querySelectorAll('[data-gp-hide-nav]:checked')].map(mila_3509 => mila_3509.dataset.gpHideNav),
			labels: Object.fromEntries(
				[...document.querySelectorAll('[data-gp-rename-nav]')]
					.map(sam_6353 => [sam_6353.dataset.gpRenameNav, sam_6353.value.trim().slice(0, 40)])
					.filter(([, quinn_3751]) => quinn_3751)
			),
			yalsifyPosition: document.getElementById('niels_9312')?.value || 'ga-naar'
		},
		colors: {
			navigation: document.getElementById('anouk_7344').value,
			background: document.getElementById('vera_5562').value
		},
		fontFamily: document.getElementById('fleur_7819').value,
		homeSummaryVisible: document.getElementById('bram_2299')?.checked !== false,
		homeWidgetPrefs: finn_8872(),
		menuPrefs: anouk_3415(),
		shortcuts: robin_5959
	}
	chrome.storage.local.set(
		{
			[maya_4919]: pieter_8062
		},
		() => {
			if (chrome.runtime.lastError) {
				jasmine_5904('Opslaan is niet gelukt. Probeer een kleinere afbeelding.')
				return
			}
			yara_7325(pieter_8062)
			vera_7533()
			jasmine_5904('Profiel opgeslagen')
		}
	)
}
function finn_3969() {
	if (!confirm('Alle Yalsify-profielaanpassingen terugzetten naar de standaard?')) return
	const dylan_2679 = {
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
			navigation: leon_9135,
			background: null
		},
		fontFamily: 'system',
		homeSummaryVisible: false,
		homeWidgetPrefs: seppe_2006(),
		menuPrefs: roos_8642(),
		shortcuts: JSON.parse(JSON.stringify(stijn_4924))
	}
	chrome.storage.local.set(
		{
			[maya_4919]: dylan_2679
		},
		() => {
			if (chrome.runtime.lastError) {
				jasmine_5904('Herstellen naar standaard is niet gelukt.')
				return
			}
			yara_7325(dylan_2679)
			tessa_1923 = {
				start: 'start',
				berichten: 'berichten'
			}
			kevin_6873 = {}
			mila_6448()
			const max_6424 = document.querySelector(".smsc-top-bar,.smsc-top,#luna_3864,.smsc-header,header,[role='banner'],.topnav") || document.body
			const aaron_4555 = yannick_4062(max_6424)
			ruben_8096 = ''
			jelle_9710 = ''
			const jasmine_8719 = document.getElementById('hans_9271')
			if (jasmine_8719) jasmine_8719.value = aaron_4555?.textContent.trim() || ''
			const noah_3254 = document.getElementById('ben_1076')
			if (noah_3254) noah_3254.value = 'Yalsify'
			const alex_2974 = document.getElementById('mila_4903')
			if (alex_2974) alex_2974.value = ''
			const vera_8208 = document.getElementById('jules_7688')
			if (vera_8208) vera_8208.checked = false
			stefan_3628 = ''
			leon_2511()
			document.getElementById('anouk_7344').value = leon_9135
			document.getElementById('vera_5562').value = '#f6f7f8'
			document.getElementById('fleur_7819').value = 'system'
			const emma_5343 = document.getElementById('bram_2299')
			if (emma_5343) emma_5343.checked = false
			jelle_7737()
			document.querySelectorAll('[data-gp-compact-nav]').forEach(sam_2931 => {
				sam_2931.checked = false
			})
			document.querySelectorAll('[data-gp-hide-nav]').forEach(koen_3700 => {
				koen_3700.checked = false
			})
			document.querySelectorAll('[data-gp-rename-nav]').forEach(nina_2193 => {
				nina_2193.value = ''
			})
			const max_9092 = document.getElementById('niels_9312')
			if (max_9092) max_9092.value = 'ga-naar'
			tim_5788()
			yvonne_7526()
			jasmine_5904('Yalsify-aanpassingen teruggezet naar standaard')
		}
	)
}
function zara_9955(emma_8043) {
	return typeof emma_8043 === 'string' && emma_8043.length <= 150000 && /^data:image\/png;base64,[a-z0-9+/]+=*$/i.test(emma_8043) ? emma_8043 : ''
}
function leon_2511() {
	const rick_4610 = document.getElementById('jules_4106')
	const dylan_2959 = document.getElementById('stefan_1403')
	const koen_1829 = document.getElementById('dylan_3103')
	if (rick_4610) {
		rick_4610.hidden = !stefan_3628
		if (stefan_3628) rick_4610.src = stefan_3628
		else rick_4610.removeAttribute('src')
	}
	if (dylan_2959) dylan_2959.hidden = !stefan_3628
	if (koen_1829) koen_1829.textContent = stefan_3628 ? 'Eigen favicon gekozen' : 'Geen eigen favicon'
}
function zara_6070(jasmine_9111) {
	const tim_3189 = jasmine_9111.currentTarget
	const pieter_2464 = tim_3189.files?.[0]
	tim_3189.value = ''
	if (!pieter_2464) return
	if (!/^image\/(?:png|jpeg|webp)$/.test(pieter_2464.type) || pieter_2464.size > 2_000_000) {
		jasmine_5904('Kies een PNG-, JPG- of WebP-afbeelding van maximaal 2 MB.')
		return
	}
	const aaron_7945 = new FileReader()
	aaron_7945.onerror = () => jasmine_5904('De favicon kon niet worden gelezen.')
	aaron_7945.onload = () => {
		const sam_6927 = new Image()
		sam_6927.onerror = () => jasmine_5904('Deze favicon kan niet worden geopend.')
		sam_6927.onload = () => {
			if (
				sam_6927.naturalWidth < 1 ||
				sam_6927.naturalHeight < 1 ||
				sam_6927.naturalWidth > 4096 ||
				sam_6927.naturalHeight > 4096 ||
				sam_6927.naturalWidth * sam_6927.naturalHeight > 16_777_216
			) {
				jasmine_5904('De favicon-afmetingen zijn te groot.')
				return
			}
			const tessa_8976 = document.createElement('canvas')
			tessa_8976.width = 64
			tessa_8976.height = 64
			const robin_6735 = tessa_8976.getContext('2d')
			if (!robin_6735) {
				jasmine_5904('De favicon kon niet worden verwerkt.')
				return
			}
			const finn_3624 = Math.min(64 / sam_6927.naturalWidth, 64 / sam_6927.naturalHeight)
			const eva_6258 = Math.max(1, Math.round(sam_6927.naturalWidth * finn_3624))
			const ruben_4432 = Math.max(1, Math.round(sam_6927.naturalHeight * finn_3624))
			robin_6735.drawImage(sam_6927, (64 - eva_6258) / 2, (64 - ruben_4432) / 2, eva_6258, ruben_4432)
			const tessa_8830 = zara_9955(tessa_8976.toDataURL('image/png'))
			if (!tessa_8830) {
				jasmine_5904('De verwerkte favicon is te groot om op te slaan.')
				return
			}
			stefan_3628 = tessa_8830
			leon_2511()
		}
		sam_6927.src = aaron_7945.result
	}
	aaron_7945.readAsDataURL(pieter_2464)
}
function maya_5455(willem_2481, luna_5295) {
	const eva_1478 = 'gg-yalsify-favicon-override'
	const noah_4281 = zara_9955(luna_5295)
	const amber_6601 = noah_4281 || (willem_2481 ? `${chrome.runtime.getURL('images/icon_48.png')}?v=1` : '')
	const thomas_7577 = document.querySelectorAll('link[rel~="icon"]')
	if (!amber_6601) {
		quinn_3362?.disconnect()
		quinn_3362 = null
		thomas_7577.forEach(finn_7468 => {
			if (finn_7468.id === eva_1478) {
				finn_7468.remove()
				return
			}
			if (!stijn_4232.has(finn_7468)) return
			const katie_2594 = stijn_4232.get(finn_7468)
			if (katie_2594 === null) finn_7468.removeAttribute('href')
			else finn_7468.setAttribute('href', katie_2594)
			stijn_4232.delete(finn_7468)
		})
		return
	}
	if (!document.head) return
	const ruben_5236 = () => {
		document.querySelectorAll('link[rel~="icon"]').forEach(ruben_9851 => {
			if (ruben_9851.id === eva_1478) return
			if (!stijn_4232.has(ruben_9851)) stijn_4232.set(ruben_9851, ruben_9851.getAttribute('href'))
			if (ruben_9851.getAttribute('href') !== amber_6601) ruben_9851.setAttribute('href', amber_6601)
		})
		let luna_4323 = document.getElementById(eva_1478)
		if (!luna_4323) {
			const stijn_8391 = document.createElement('link')
			stijn_8391.id = eva_1478
			stijn_8391.rel = 'icon'
			stijn_8391.type = 'image/png'
			stijn_8391.sizes = '48x48'
			stijn_8391.href = amber_6601
			document.head.appendChild(stijn_8391)
		} else if (luna_4323.getAttribute('href') !== amber_6601) {
			luna_4323.href = amber_6601
		}
	}
	ruben_5236()
	if (!quinn_3362) {
		quinn_3362 = new MutationObserver(ruben_5236)
		quinn_3362.observe(document.head, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['href', 'rel']
		})
	}
}
function yara_8552(mila_7982) {
	return typeof mila_7982 === 'string'
		? mila_7982
				.replace(/[\u0000-\u001f\u007f]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 60)
		: ''
}
function quinn_1424(nina_9296) {
	const rick_8135 = yara_8552(nina_9296)
	if (!rick_8135) {
		tessa_9270?.disconnect()
		tessa_9270 = null
		if (victor_6526 !== null) document.title = victor_6526
		victor_6526 = null
		robin_5727 = ''
		return
	}
	if (victor_6526 === null) victor_6526 = document.title
	robin_5727 = rick_8135
	if (document.title !== rick_8135) document.title = rick_8135
	if (!tessa_9270 && document.head) {
		tessa_9270 = new MutationObserver(() => {
			if (document.title === robin_5727) return
			victor_6526 = document.title
			document.title = robin_5727
		})
		tessa_9270.observe(document.head, {
			childList: true,
			subtree: true,
			characterData: true
		})
	}
}
function anouk_3231() {
	return Boolean(document.body?.classList.contains('gg-smpp'))
}
function lars_3444() {
	const koen_1184 = anouk_3231()
	if (koen_1184 === sam_7492) return
	const rick_7329 = sam_7492
	sam_7492 = koen_1184
	hans_8640()
	thomas_9779()
	if (koen_1184) {
		;['gg-profile-colors', 'gg-profile-font', 'gg-profile-background'].forEach(sam_7584 => document.getElementById(sam_7584)?.remove())
		emma_6885(roos_7970)
	} else if (rick_7329 === true) {
		niels_5181(kevin_2330)
		seppe_6623(mila_7123)
		niels_5284(victor_9180)
		emma_6885(roos_7970)
	}
}
function alex_4447() {
	if (!document.body || finn_1412) return
	finn_1412 = new MutationObserver(lars_3444)
	finn_1412.observe(document.body, {
		attributes: true,
		attributeFilter: ['class']
	})
	lars_3444()
}
function yara_7325({
	name: jasmine_4062,
	menuTitle: pieter_3785,
	tabTitle: thomas_4022,
	useYalsifyFavicon: roos_6538,
	faviconImage: casper_9760,
	photo: sofia_8386,
	backgroundImage: ward_8733,
	colors: lotte_5679,
	navigation: pieter_7831,
	fontFamily: stefan_9862,
	menuPrefs: yvonne_4959,
	shortcuts: rick_1515,
	homeSummaryVisible: maarten_5132,
	homeWidgetPrefs: jelle_8315
}) {
	kevin_2330 = lotte_5679
	victor_9180 = stefan_9862
	mila_7123 = ward_8733
	alex_4447()
	robin_5959 = max_5742(rick_1515)
	luna_3207()
	jules_5253(yvonne_4959)
	aaron_5198(pieter_3785)
	quinn_1424(thomas_4022)
	leon_5957(jelle_8315)
	niels_5181(lotte_5679)
	maya_5455(roos_6538 === true, casper_9760)
	seppe_6623(ward_8733)
	emma_6885(pieter_7831)
	niels_5284(stefan_9862)
	aaron_6710(maarten_5132 !== false)
	thomas_4720 = typeof sofia_8386 === 'string' ? sofia_8386 : ''
	const olivia_4926 = document.querySelector(".smsc-top-bar,.smsc-top,#luna_3864,.smsc-header,header,[role='banner'],.topnav") || document.body
	const mila_3066 = yannick_4062(olivia_4926)
	if (mila_3066) {
		if (!mila_3066.dataset.ggOrig) mila_3066.dataset.ggOrig = mila_3066.textContent.trim()
		const kevin_4033 = jasmine_4062 || mila_3066.dataset.ggOrig
		if (mila_3066.textContent !== kevin_4033) mila_3066.textContent = kevin_4033
	}
	lotte_1091(sofia_8386)
}
function lotte_1091(hans_3847) {
	const katie_3355 = lars_4739()
	katie_3355.forEach(lucas_7275 => yannick_3496.add(lucas_7275))
	for (const aaron_4167 of [...yannick_3496]) {
		if (!aaron_4167.isConnected) {
			yannick_3496.delete(aaron_4167)
			continue
		}
		if (!aaron_4167.dataset.ggOrig) aaron_4167.dataset.ggOrig = aaron_4167.src
		const roos_1716 = hans_3847 || aaron_4167.dataset.ggOrig
		if (aaron_4167.src !== roos_1716) aaron_4167.src = roos_1716
	}
}
function lars_4949() {
	document.querySelectorAll('[data-gg-nav-hidden]').forEach(lucas_5284 => {
		lucas_5284.removeAttribute('data-gg-nav-hidden')
	})
	document.querySelectorAll('[data-gg-compact-nav]').forEach(bram_8064 => {
		const ward_9133 = bram_8064.dataset.ggCompactAriaLabel || ''
		if (ward_9133) bram_8064.setAttribute('aria-label', ward_9133)
		else bram_8064.removeAttribute('aria-label')
		bram_8064.removeAttribute('data-gg-compact-nav')
		delete bram_8064.dataset.ggCompactAriaLabel
	})
	document.querySelectorAll('.gg-smartschool-nav-icon').forEach(sam_9548 => sam_9548.remove())
}
function lotte_2607(aaron_6046) {
	const finn_6092 = aaron_6046.toLocaleLowerCase().trim()
	if (/^(start|startpagina|home)(\s|$)/.test(finn_6092)) return 'start'
	if (/^(berichten|messages|mail|e-mail|inbox)(\s|$)/.test(finn_6092)) return 'berichten'
	return ''
}
function yvonne_2212(sofia_2392) {
	return (sofia_2392.innerText || sofia_2392.textContent || sofia_2392.getAttribute('aria-label') || sofia_2392.getAttribute('title') || '')
		.replace(/\s+/g, ' ')
		.trim()
}
function jules_9198(bas_4237) {
	const jelle_3239 = bas_4237.toLocaleLowerCase().trim()
	return lars_7500.find(kevin_3834 => kevin_3834.match.some(luna_6743 => jelle_3239 === luna_6743 || jelle_3239.startsWith(`${luna_6743} `)))
}
function lucas_8722(niels_6421, noah_1849) {
	const laura_7560 = document.createTreeWalker(niels_6421, NodeFilter.SHOW_TEXT)
	let lotte_6936
	while ((lotte_6936 = laura_7560.nextNode())) {
		if (!lotte_6936.textContent.trim()) continue
		lotte_6936.textContent = noah_1849
		return
	}
	niels_6421.appendChild(document.createTextNode(noah_1849))
}
function nina_2067(ward_1784, niels_9699) {
	let yara_4103 = ward_1784
	while (yara_4103.parentElement && yara_4103.parentElement !== niels_9699) yara_4103 = yara_4103.parentElement
	return yara_4103.parentElement === niels_9699 ? yara_4103 : ward_1784
}
function eva_8441(max_2445) {
	const lars_3875 = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/]+=*$/i.test(max_2445 || '')
	const dylan_1017 =
		typeof max_2445 === 'string' &&
		/^https:\/\/ckyesuxrwsavqmqverdb\.supabase\.co\/storage\/v1\/object\/public\/yalsify-chat-emoji\/[0-9a-f-]{36}\.(?:png|jpg|gif|webp)$/i.test(max_2445)
	return typeof max_2445 === 'string' && max_2445.length <= 150000 && (lars_3875 || dylan_1017) ? max_2445 : ''
}
function mila_6448() {
	document.querySelectorAll('[data-gp-nav-icon-preview]').forEach(bas_7262 => {
		const sam_3862 = bas_7262.dataset.gpNavIconPreview
		const max_3442 = kevin_6873[sam_3862]
		if (max_3442) {
			const seppe_6929 = document.createElement('img')
			seppe_6929.src = max_3442
			seppe_6929.alt = ''
			bas_7262.replaceChildren(seppe_6929)
		} else {
			const lotte_9154 = stijn_2768.find(dylan_7116 => dylan_7116.id === tessa_1923[sam_3862])
			bas_7262.innerHTML = lotte_9154?.svg || lars_5178[sam_3862]
		}
	})
}
function niels_7813(bas_5065) {
	const vera_4139 = document.createElement('div')
	vera_4139.className = 'gp-nav-icon-backdrop'
	vera_4139.hidden = true
	vera_4139.innerHTML = `
    <section class="gp-nav-icon-dialog" role="dialog" aria-modal="true" aria-labelledby="rick_6571">
      <div class="gp-nav-icon-head">
        <div class="gp-nav-icon-current-wrap"><span class="gp-nav-icon-current" aria-hidden="true"></span><div class="gp-nav-icon-title"><strong id="rick_6571">Icoon voor Start</strong><span>Kies uit de bibliotheek</span></div></div>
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
	bas_5065.appendChild(vera_4139)
	const ward_8772 = vera_4139.querySelector('#rick_6571')
	const seppe_9264 = vera_4139.querySelector('.gp-nav-icon-current')
	const sam_8149 = vera_4139.querySelector('.gp-nav-icon-grid')
	const thomas_9119 = vera_4139.querySelector("input[type='file']")
	const zoe_4779 = vera_4139.querySelector('.gp-nav-icon-community')
	const ward_4637 = vera_4139.querySelector('.gp-nav-icon-status')
	let isa_9719 = 'start'
	let roos_3491 = []
	let jasmine_8032 = false
	let emma_5632 = false
	let katie_9761 = false
	const sam_8673 = () => {
		vera_4139.hidden = true
		isa_9719 = 'start'
	}
	const niels_7559 = () => {
		const noah_3860 = roos_6423.find(ines_8368 => ines_8368.id === isa_9719)
		ward_8772.textContent = `Icoon voor ${noah_3860?.label || 'navigatie'}`
		seppe_9264.replaceChildren()
		const yannick_2270 = kevin_6873[isa_9719]
		if (yannick_2270) {
			const jules_1718 = document.createElement('img')
			jules_1718.src = yannick_2270
			jules_1718.alt = ''
			seppe_9264.appendChild(jules_1718)
		} else {
			const lucas_9878 = stijn_2768.find(alex_8668 => alex_8668.id === tessa_1923[isa_9719])
			seppe_9264.innerHTML = lucas_9878?.svg || lars_5178[isa_9719]
		}
		sam_8149.replaceChildren()
		stijn_2768.forEach(eli_4190 => {
			const max_1196 = document.createElement('button')
			max_1196.type = 'button'
			max_1196.className = 'gp-nav-icon-choice'
			max_1196.setAttribute('aria-pressed', String(tessa_1923[isa_9719] === eli_4190.id && !kevin_6873[isa_9719]))
			const yannick_1842 = document.createElement('span')
			yannick_1842.className = 'gp-nav-icon-choice-mark'
			yannick_1842.innerHTML = eli_4190.svg
			const nina_3117 = document.createElement('span')
			nina_3117.textContent = eli_4190.label
			max_1196.append(yannick_1842, nina_3117)
			max_1196.addEventListener('click', () => {
				tessa_1923[isa_9719] = eli_4190.id
				delete kevin_6873[isa_9719]
				mila_6448()
				niels_7559()
			})
			sam_8149.appendChild(max_1196)
		})
		if (kevin_6873[isa_9719]) {
			const ben_6269 = document.createElement('button')
			ben_6269.type = 'button'
			ben_6269.className = 'gp-nav-icon-choice'
			ben_6269.setAttribute('aria-pressed', 'true')
			const pieter_5793 = document.createElement('span')
			pieter_5793.className = 'gp-nav-icon-choice-mark'
			const ben_5589 = document.createElement('img')
			ben_5589.src = kevin_6873[isa_9719]
			ben_5589.alt = ''
			pieter_5793.appendChild(ben_5589)
			const xander_9017 = document.createElement('span')
			xander_9017.textContent = 'Eigen'
			ben_6269.append(pieter_5793, xander_9017)
			ben_6269.addEventListener('click', niels_7559)
			sam_8149.appendChild(ben_6269)
		}
		zoe_4779.textContent = katie_9761 ? 'Standaardiconen' : 'Community-iconen'
		ward_4637.hidden = !katie_9761
		if (katie_9761) {
			sam_8149.replaceChildren()
			roos_3491.forEach(mila_3599 => {
				const yvonne_5883 = document.createElement('button')
				yvonne_5883.type = 'button'
				yvonne_5883.className = 'gp-nav-icon-choice'
				yvonne_5883.setAttribute('aria-pressed', String(kevin_6873[isa_9719] === mila_3599.image_url))
				const olivia_7219 = document.createElement('span')
				olivia_7219.className = 'gp-nav-icon-choice-mark'
				const eva_1850 = document.createElement('img')
				eva_1850.src = mila_3599.image_url
				eva_1850.alt = ''
				olivia_7219.appendChild(eva_1850)
				const lucas_2199 = document.createElement('span')
				lucas_2199.textContent = mila_3599.name
				yvonne_5883.append(olivia_7219, lucas_2199)
				yvonne_5883.addEventListener('click', () => {
					tessa_1923[isa_9719] = 'custom'
					kevin_6873[isa_9719] = mila_3599.image_url
					mila_6448()
					niels_7559()
				})
				sam_8149.appendChild(yvonne_5883)
			})
			if (!emma_5632 && !ward_4637.textContent.startsWith('Community-iconen laden mislukt:')) {
				ward_4637.textContent = jasmine_8032
					? roos_3491.length
						? ''
						: 'Er zijn nog geen community-iconen.'
					: 'Klik op Community-iconen om de gedeelde iconen te laden.'
			}
		}
	}
	bas_5065.querySelectorAll('[data-gp-nav-icon-open]').forEach(willem_5591 => {
		willem_5591.addEventListener('click', () => {
			isa_9719 = willem_5591.dataset.gpNavIconOpen
			niels_7559()
			vera_4139.hidden = false
			vera_4139.querySelector('.gp-nav-icon-close').focus()
		})
	})
	vera_4139.querySelector('.gp-nav-icon-close').addEventListener('click', sam_8673)
	zoe_4779.addEventListener('click', () => {
		katie_9761 = !katie_9761
		if (katie_9761 && !jasmine_8032 && !emma_5632) {
			emma_5632 = true
			ward_4637.hidden = false
			ward_4637.textContent = 'Community-iconen laden…'
			dylan_8992('community-icons')
				.then(xander_5124 => {
					roos_3491 = Array.isArray(xander_5124)
						? xander_5124.filter(
								xander_2977 =>
									xander_2977 && typeof xander_2977.name === 'string' && typeof xander_2977.image_url === 'string' && eva_8441(xander_2977.image_url)
							)
						: []
					jasmine_8032 = true
				})
				.catch(tessa_9859 => {
					ward_4637.textContent = `Community-iconen laden mislukt: ${tessa_9859.message}`
				})
				.finally(() => {
					emma_5632 = false
					niels_7559()
				})
		}
		niels_7559()
	})
	vera_4139.querySelector('.gp-nav-icon-reset').addEventListener('click', () => {
		tessa_1923[isa_9719] = isa_9719
		delete kevin_6873[isa_9719]
		mila_6448()
		niels_7559()
	})
	vera_4139.addEventListener('click', olivia_9492 => {
		if (olivia_9492.target === vera_4139) sam_8673()
		if (olivia_9492.key === 'Escape') {
			olivia_9492.stopPropagation()
			sam_8673()
		}
	})
	vera_4139.addEventListener('keydown', ines_9142 => {
		if (ines_9142.key === 'Escape') {
			ines_9142.stopPropagation()
			sam_8673()
		}
	})
	thomas_9119.addEventListener('change', () => {
		const yvonne_5192 = thomas_9119.files?.[0]
		thomas_9119.value = ''
		if (!yvonne_5192) return
		if (!/^image\/(?:png|jpeg|webp|gif)$/.test(yvonne_5192.type) || yvonne_5192.size > 5_000_000) {
			jasmine_5904('Kies een PNG-, JPG-, WebP- of GIF-afbeelding van maximaal 5 MB.')
			return
		}
		const lars_4237 = new FileReader()
		lars_4237.onerror = () => jasmine_5904('De afbeelding kon niet worden gelezen.')
		lars_4237.onload = () => {
			const ward_6161 = new Image()
			ward_6161.onerror = () => jasmine_5904('Deze afbeelding kan niet worden geopend.')
			ward_6161.onload = () => {
				const yannick_1440 = Math.min(1, 128 / Math.max(ward_6161.naturalWidth, ward_6161.naturalHeight))
				const xander_4690 = document.createElement('canvas')
				xander_4690.width = Math.max(1, Math.round(ward_6161.naturalWidth * yannick_1440))
				xander_4690.height = Math.max(1, Math.round(ward_6161.naturalHeight * yannick_1440))
				const pieter_6904 = xander_4690.getContext('2d')
				if (!pieter_6904) {
					jasmine_5904('De afbeelding kan niet worden verwerkt.')
					return
				}
				pieter_6904.drawImage(ward_6161, 0, 0, xander_4690.width, xander_4690.height)
				const tim_9475 = xander_4690.toDataURL('image/png')
				if (!eva_8441(tim_9475)) {
					jasmine_5904('Deze afbeelding is te groot om als pictogram op te slaan.')
					return
				}
				tessa_1923[isa_9719] = 'custom'
				kevin_6873[isa_9719] = tim_9475
				mila_6448()
				niels_7559()
			}
			ward_6161.src = lars_4237.result
		}
		lars_4237.readAsDataURL(yvonne_5192)
	})
}
function emma_6885(olivia_2160 = roos_7970) {
	roos_7970 = olivia_2160 && typeof olivia_2160 === 'object' ? olivia_2160 : {}
	const wout_5374 = anouk_3231()
		? {
				...roos_7970,
				compact: false,
				compactIcons: [],
				customIcons: {},
				hidden: [],
				labels: {}
			}
		: roos_7970
	jules_8766 = {
		compactIcons: Array.isArray(wout_5374?.compactIcons)
			? wout_5374.compactIcons.filter(emma_7447 => roos_6423.some(noah_2504 => noah_2504.id === emma_7447))
			: wout_5374?.compact === true
				? roos_6423.map(finn_9234 => finn_9234.id)
				: [],
		icons: Object.fromEntries(
			roos_6423.map(xander_1941 => [
				xander_1941.id,
				stijn_2768.some(aaron_4351 => aaron_4351.id === wout_5374?.icons?.[xander_1941.id]) ? wout_5374.icons[xander_1941.id] : xander_1941.id
			])
		),
		customIcons: Object.fromEntries(
			roos_6423.map(aaron_6669 => [aaron_6669.id, eva_8441(wout_5374?.customIcons?.[aaron_6669.id])]).filter(([, noah_7934]) => noah_7934)
		),
		hidden: Array.isArray(wout_5374?.hidden) ? wout_5374.hidden.filter(casper_5694 => lars_7500.some(max_1305 => max_1305.id === casper_5694)) : [],
		labels: Object.fromEntries(
			lars_7500.map(tessa_4376 => [
				tessa_4376.id,
				typeof wout_5374?.labels?.[tessa_4376.id] === 'string' ? wout_5374.labels[tessa_4376.id].trim().slice(0, 40) : ''
			])
		),
		yalsifyPosition: mila_3102.includes(wout_5374?.yalsifyPosition) ? wout_5374.yalsifyPosition : 'ga-naar'
	}
	const xander_5533 = stefan_8224()
	if (!xander_5533) return
	const roos_1577 = [...xander_5533.querySelectorAll("a,button,[role='menuitem']")].filter(
		lucas_9653 => lucas_9653.id !== max_5611 && !lucas_9653.hasAttribute('data-gg-pinned-tool')
	)
	roos_1577.forEach(ines_1964 => {
		const katie_4706 = nina_2067(ines_1964, xander_5533)
		const tim_3323 = ines_1964.dataset.ggNavOriginalLabel || yvonne_2212(ines_1964)
		const katie_6986 = (katie_4706.dataset.ggNavOriginalLabel || yvonne_2212(katie_4706)).toLocaleLowerCase()
		const maya_6982 = lars_7500.find(jules_8053 => jules_8053.id === katie_4706.dataset.ggNavItem) || jules_9198(katie_6986)
		if (maya_6982) {
			if (!katie_4706.dataset.ggNavOriginalLabel) {
				katie_4706.dataset.ggNavOriginalLabel = yvonne_2212(katie_4706)
			}
			katie_4706.dataset.ggNavItem = maya_6982.id
		}
		const kevin_7144 = tim_3323.toLocaleLowerCase()
		const zoe_3517 = katie_6986 === kevin_7144 || katie_6986.startsWith(`${kevin_7144} `)
		const bas_4295 = jules_9198(kevin_7144)
		if (zoe_3517 && bas_4295 && maya_6982?.id === bas_4295.id) {
			if (!ines_1964.dataset.ggNavOriginalLabel) ines_1964.dataset.ggNavOriginalLabel = tim_3323
			const ward_3966 = jules_8766.labels[bas_4295.id]
			const vera_1433 = bas_4295.match.find(lars_5688 => kevin_7144 === lars_5688 || kevin_7144.startsWith(`${lars_5688} `))
			const aaron_7010 = vera_1433 ? tim_3323.slice(vera_1433.length) : ''
			lucas_8722(ines_1964, ward_3966 ? `${ward_3966}${aaron_7010}` : tim_3323)
		}
		const katie_3599 = zoe_3517 ? lotte_2607(tim_3323) : ''
		const ruben_4510 = zoe_3517 ? maya_6982 : null
		const anouk_4199 = ruben_4510 && jules_8766.hidden.includes(ruben_4510.id)
		if (zoe_3517) {
			if (anouk_4199) {
				if (katie_4706.getAttribute('data-gg-nav-hidden') !== ruben_4510.id) {
					katie_4706.setAttribute('data-gg-nav-hidden', ruben_4510.id)
				}
			} else if (katie_4706.hasAttribute('data-gg-nav-hidden')) {
				katie_4706.removeAttribute('data-gg-nav-hidden')
			}
		}
		const sofia_8070 = Boolean(katie_3599 && jules_8766.compactIcons.includes(katie_3599))
		if (!sofia_8070) {
			if (!ines_1964.hasAttribute('data-gg-compact-nav')) return
			const eli_9551 = ines_1964.dataset.ggCompactAriaLabel || ''
			if (eli_9551) ines_1964.setAttribute('aria-label', eli_9551)
			else ines_1964.removeAttribute('aria-label')
			ines_1964.removeAttribute('data-gg-compact-nav')
			delete ines_1964.dataset.ggCompactAriaLabel
			ines_1964.querySelector(':scope > .gg-smartschool-nav-icon')?.remove()
			return
		}
		if (!ines_1964.hasAttribute('data-gg-compact-nav')) {
			ines_1964.dataset.ggCompactAriaLabel = ines_1964.getAttribute('aria-label') || ''
			ines_1964.setAttribute('aria-label', tim_3323)
			ines_1964.setAttribute('data-gg-compact-nav', 'true')
		}
		const luna_8446 = ines_1964.querySelector(':scope > .gg-smartschool-nav-icon') || document.createElement('span')
		luna_8446.className = 'gg-smartschool-nav-icon'
		luna_8446.setAttribute('aria-hidden', 'true')
		const yvonne_2460 = jules_8766.customIcons[katie_3599]
		const bram_2768 = jules_8766.icons[katie_3599]
		const finn_9037 = yvonne_2460 ? `custom:${yvonne_2460}` : `builtin:${bram_2768}`
		if (pieter_8121.get(luna_8446) !== finn_9037) {
			luna_8446.replaceChildren()
			if (yvonne_2460) {
				const lotte_2651 = document.createElement('img')
				lotte_2651.src = yvonne_2460
				lotte_2651.alt = ''
				luna_8446.appendChild(lotte_2651)
			} else {
				const robin_1343 = stijn_2768.find(tim_7756 => tim_7756.id === bram_2768)
				luna_8446.innerHTML = robin_1343?.svg || lars_5178[katie_3599]
			}
			pieter_8121.set(luna_8446, finn_9037)
		}
		if (!luna_8446.parentElement) ines_1964.insertBefore(luna_8446, ines_1964.firstChild)
	})
	const nina_8083 = document.getElementById(max_5611)
	if (nina_8083) {
		jasmine_5455(xander_5533, nina_8083)
		mila_4358()
	}
}
function niels_5181(anouk_5462) {
	const thomas_1000 = 'gg-profile-colors'
	let willem_6597 = document.getElementById(thomas_1000)
	if (anouk_3231()) {
		willem_6597?.remove()
		return
	}
	const zoe_4244 = willem_7497(anouk_5462?.navigation)
	const finn_5986 = willem_7497(anouk_5462?.background)
	if (!zoe_4244 && !finn_5986) {
		willem_6597?.remove()
		return
	}
	if (!willem_6597) {
		willem_6597 = document.createElement('style')
		willem_6597.id = thomas_1000
		document.head.appendChild(willem_6597)
	}
	willem_6597.textContent = `
    ${zoe_4244 ? `:is(.smsc-top-bar,.smsc-top,#luna_3864,.smsc-header,.topnav,[role="banner"],nav){background-color:${zoe_4244} !important;color:#max_9176 !important;}` : ''}
    ${finn_5986 ? `:is(body,#aaron_5069,main,.smsc-main,.smsc-content){background-color:${finn_5986} !important;}` : ''}
  `
}
function niels_5284(alex_2570) {
	const ruben_6529 = 'gg-profile-font'
	let daan_8932 = document.getElementById(ruben_6529)
	if (anouk_3231()) {
		daan_8932?.remove()
		return
	}
	const ward_8509 = bram_6061[alex_2570]
	if (!ward_8509) {
		daan_8932?.remove()
		return
	}
	if (!daan_8932) {
		daan_8932 = document.createElement('style')
		daan_8932.id = ruben_6529
		document.head.appendChild(daan_8932)
	}
	daan_8932.textContent = `
    body, body *:not(#${pieter_5520}):not(#${pieter_5520} *):not(#lars_7802):not(#lars_7802 *):not(#${lars_1040}):not(#${lars_1040} *):not(#robin_3314):not(#robin_3314 *):not(#ward_4225):not(#ward_4225 *):not(#thomas_2486):not(#thomas_2486 *):not(#ward_8533):not(svg):not(svg *):not(.material-icons):not(.material-icons-outlined):not(.material-symbols-outlined):not(.material-symbols-rounded):not(.glyphicon):not([class*="fa-"]):not([class*="icon"]):not([class*="Icon"]) {
      font-family:${ward_8509} !important;
    }
  `
}
function seppe_6623(finn_3215) {
	const emma_7065 = 'gg-profile-background'
	let leon_5459 = document.getElementById(emma_7065)
	if (anouk_3231()) {
		leon_5459?.remove()
		return
	}
	if (!yalsifyIsBackgroundImage(finn_3215)) {
		leon_5459?.remove()
		return
	}
	if (!leon_5459) {
		leon_5459 = document.createElement('style')
		leon_5459.id = emma_7065
		document.head.appendChild(leon_5459)
	}
	leon_5459.textContent = `
    :is(
      #aaron_5069, main,
      .smsc-main, .smsc-content,
      .smsc-page, .page-content,
      .content-wrapper, .app-content,
      .main-content, .results-area,
      .feedback-area, .messages-page,
      .inbox-page, .berichten-page,
      .mail-page, .content-page
    ) {
      background-image: url("${finn_3215}") !important;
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
function jasmine_5904(sara_6584) {
	let lars_8615 = document.getElementById('ward_8533')
	if (!lars_8615) {
		lars_8615 = document.createElement('div')
		lars_8615.id = 'ward_8533'
		document.body.appendChild(lars_8615)
	}
	lars_8615.textContent = sara_6584
	lars_8615.classList.add('gp-show')
	setTimeout(() => lars_8615.classList.remove('gp-show'), 2400)
}
let mila_8937 = ''
let eva_8215 = '0'
let tim_4727 = false
let katie_1983 = null
let wout_7311 = null
let zara_3573 = true
const stefan_4643 = [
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
function bram_4573(wout_2275) {
	const ward_6516 = wout_2275.querySelector('#aaron_1406')
	wout_2275.querySelector('#leon_6627').textContent = eva_8215.replace('.', ',')
	wout_2275.querySelector('#jules_2105').textContent = mila_8937
	stefan_4643.forEach(robin_3143 => {
		const luna_8512 = document.createElement('button')
		luna_8512.className = 'gt-calc-btn ' + robin_3143.cls
		luna_8512.textContent = robin_3143.label
		luna_8512.type = 'button'
		luna_8512.addEventListener('click', () => mila_9704(robin_3143, wout_2275))
		ward_6516.appendChild(luna_8512)
	})
}
function mila_9704(emma_2135, mila_2063) {
	const isa_6492 = mila_2063.querySelector('#leon_6627')
	const anouk_7336 = mila_2063.querySelector('#jules_2105')
	if (emma_2135.action === 'ac') {
		mila_8937 = ''
		eva_8215 = '0'
		tim_4727 = false
		katie_1983 = null
		wout_7311 = null
		zara_3573 = true
		anouk_7336.textContent = ''
	} else if (emma_2135.action === 'num') {
		if (tim_4727) {
			mila_8937 = ''
			katie_1983 = null
			wout_7311 = null
			anouk_7336.textContent = ''
		}
		if (zara_3573 || tim_4727 || eva_8215 === 'Fout') {
			eva_8215 = emma_2135.val
			zara_3573 = false
			tim_4727 = false
			if (!wout_7311) {
				mila_8937 = ''
				anouk_7336.textContent = ''
			}
		} else if (eva_8215.replace('-', '').replace('.', '').length < 14) {
			eva_8215 = eva_8215 === '0' ? emma_2135.val : eva_8215 + emma_2135.val
		}
	} else if (emma_2135.action === 'dot') {
		if (tim_4727) {
			mila_8937 = ''
			katie_1983 = null
			wout_7311 = null
			anouk_7336.textContent = ''
		}
		if (zara_3573 || tim_4727 || eva_8215 === 'Fout') {
			eva_8215 = '0.'
			zara_3573 = false
			tim_4727 = false
			if (!wout_7311) {
				mila_8937 = ''
				anouk_7336.textContent = ''
			}
		} else if (!eva_8215.includes('.')) {
			eva_8215 += '.'
		}
	} else if (emma_2135.action === 'op') {
		if (eva_8215 === 'Fout') {
			eva_8215 = '0'
			katie_1983 = null
		}
		const mila_8247 = Number(eva_8215)
		if (!Number.isFinite(mila_8247)) return
		if (wout_7311 && !zara_3573) {
			const eva_3550 = laura_5519(katie_1983, mila_8247, wout_7311)
			if (eva_3550 === null) {
				eva_8215 = 'Fout'
				mila_8937 = ''
				katie_1983 = null
				wout_7311 = null
				zara_3573 = true
				anouk_7336.textContent = 'Kan niet delen door nul'
				isa_6492.textContent = eva_8215
				return
			}
			katie_1983 = eva_3550
			eva_8215 = tim_5324(eva_3550)
		} else {
			katie_1983 = mila_8247
		}
		mila_8937 = `${tim_5324(katie_1983)} ${emma_2135.val}`
		anouk_7336.textContent = mila_8937
		wout_7311 = emma_2135.val
		zara_3573 = true
		tim_4727 = false
	} else if (emma_2135.action === 'negate') {
		if (eva_8215 !== '0' && eva_8215 !== 'Fout') {
			eva_8215 = eva_8215.startsWith('-') ? eva_8215.slice(1) : `-${eva_8215}`
		}
		zara_3573 = false
		tim_4727 = false
	} else if (emma_2135.action === 'pct') {
		const jelle_3699 = Number(eva_8215)
		eva_8215 = Number.isFinite(jelle_3699) ? tim_5324(jelle_3699 / 100) : '0'
		zara_3573 = false
		tim_4727 = false
	} else if (emma_2135.action === 'eval') {
		if (wout_7311 && !zara_3573) {
			const lars_8999 = Number(eva_8215)
			const wout_9043 = laura_5519(katie_1983, lars_8999, wout_7311)
			if (wout_9043 === null) {
				eva_8215 = 'Fout'
				anouk_7336.textContent = 'Kan niet delen door nul'
				katie_1983 = null
				wout_7311 = null
			} else {
				anouk_7336.textContent = `${tim_5324(katie_1983)} ${wout_7311} ${tim_5324(lars_8999)} =`
				eva_8215 = tim_5324(wout_9043)
				katie_1983 = wout_9043
				wout_7311 = null
			}
		}
		zara_3573 = true
		tim_4727 = true
	}
	isa_6492.textContent = eva_8215.replace('.', ',')
}
function laura_5519(rick_7928, lucas_7373, maya_4204) {
	if (!Number.isFinite(rick_7928) || !Number.isFinite(lucas_7373)) return null
	let isa_3479
	if (maya_4204 === '+') isa_3479 = rick_7928 + lucas_7373
	else if (maya_4204 === '-') isa_3479 = rick_7928 - lucas_7373
	else if (maya_4204 === '*') isa_3479 = rick_7928 * lucas_7373
	else if (maya_4204 === '/') {
		if (lucas_7373 === 0) return null
		isa_3479 = rick_7928 / lucas_7373
	} else return null
	return Number.isFinite(isa_3479) ? Number(isa_3479.toPrecision(12)) : null
}
function tim_5324(lotte_6859) {
	return String(Number(lotte_6859.toPrecision(12)))
}
function yvonne_3612(ben_2554) {
	if (!Array.isArray(ben_2554)) return []
	return ben_2554
		.slice(0, 500)
		.map(dylan_2352 => ({
			id: typeof dylan_2352?.id === 'string' ? dylan_2352.id : crypto.randomUUID(),
			deck: typeof dylan_2352?.deck === 'string' ? dylan_2352.deck.slice(0, 50) : 'Algemeen',
			front: typeof dylan_2352?.front === 'string' ? dylan_2352.front.slice(0, 1000) : '',
			back: typeof dylan_2352?.back === 'string' ? dylan_2352.back.slice(0, 2000) : '',
			streak: Number.isInteger(dylan_2352?.streak) && dylan_2352.streak >= 0 ? Math.min(dylan_2352.streak, 20) : 0,
			dueAt: Number.isFinite(dylan_2352?.dueAt) ? dylan_2352.dueAt : 0
		}))
		.filter(willem_9514 => willem_9514.front.trim() && willem_9514.back.trim())
}
function pieter_8742(sofia_3769) {
	const niels_9828 = sofia_3769.querySelector('#alex_5270')
	const daan_8205 = sofia_3769.querySelector('#finn_2419')
	const jelle_9231 = sofia_3769.querySelector('#laura_3854')
	const zara_2926 = sofia_3769.querySelector('#koen_7286')
	const isa_4947 = sofia_3769.querySelector('#kevin_3894')
	const dylan_3337 = sofia_3769.querySelector('#maarten_1399')
	const leon_5980 = sofia_3769.querySelector('#stefan_7086')
	const finn_1753 = sofia_3769.querySelector('#max_2764')
	const katie_2678 = sofia_3769.querySelector('#victor_4222')
	const robin_6169 = sofia_3769.querySelector('#katie_2257')
	const jules_7507 = sofia_3769.querySelector('#katie_3535')
	const tessa_4207 = sofia_3769.querySelector('#jasmine_8197')
	let zara_4397 = []
	let casper_1275 = []
	let ward_2395 = 0
	let bram_1605 = false
	const zoe_2739 = ben_3005 =>
		chrome.storage.local.set(
			{
				[lars_4277]: zara_4397
			},
			ben_3005
		)
	const fleur_9388 = () => {
		const sofia_8430 = Date.now()
		const pieter_3859 = zara_4397.filter(sara_6026 => sara_6026.dueAt <= sofia_8430).length
		dylan_3337.textContent = `${zara_4397.length} ${zara_4397.length === 1 ? 'kaart' : 'kaarten'} · ${pieter_3859} om te oefenen`
		isa_4947.replaceChildren()
		zara_4397.forEach(aaron_8977 => {
			const olivia_2772 = document.createElement('li')
			const robin_3891 = document.createElement('div')
			robin_3891.className = 'gp-flash-list-text'
			const hans_8600 = document.createElement('strong')
			hans_8600.textContent = aaron_8977.front
			const ines_6131 = document.createElement('span')
			ines_6131.textContent = `${aaron_8977.deck} · ${aaron_8977.streak} ${aaron_8977.streak === 1 ? 'herhaling' : 'herhalingen'}`
			robin_3891.append(hans_8600, ines_6131)
			const eli_6202 = document.createElement('button')
			eli_6202.type = 'button'
			eli_6202.className = 'gp-flash-delete'
			eli_6202.textContent = 'Verwijderen'
			eli_6202.setAttribute('aria-label', `Flashcard verwijderen: ${aaron_8977.front.slice(0, 60)}`)
			eli_6202.addEventListener('click', () => {
				zara_4397 = zara_4397.filter(eli_3234 => eli_3234.id !== aaron_8977.id)
				casper_1275 = casper_1275.filter(hans_8372 => hans_8372.id !== aaron_8977.id)
				zoe_2739(fleur_9388)
				if (ward_2395 >= casper_1275.length) katie_9408('Kaart verwijderd.')
				else eli_6955()
			})
			olivia_2772.append(robin_3891, eli_6202)
			isa_4947.append(olivia_2772)
		})
		if (!zara_4397.length) {
			const emma_5802 = document.createElement('li')
			emma_5802.className = 'gp-flash-empty'
			emma_5802.textContent = 'Je hebt nog geen kaarten.'
			isa_4947.append(emma_5802)
		}
	}
	const katie_9408 = yvonne_9973 => {
		casper_1275 = []
		ward_2395 = 0
		leon_5980.hidden = true
		robin_6169.hidden = false
		robin_6169.textContent = yvonne_9973 || (zara_4397.length ? 'Alles geoefend. Goed bezig!' : 'Maak eerst een kaart om te beginnen.')
		fleur_9388()
	}
	const eli_6955 = () => {
		if (ward_2395 >= casper_1275.length) return katie_9408()
		const luna_5645 = zara_4397.find(katie_6746 => katie_6746.id === casper_1275[ward_2395].id)
		if (!luna_5645) {
			ward_2395++
			return eli_6955()
		}
		bram_1605 = false
		leon_5980.hidden = false
		robin_6169.hidden = true
		jules_7507.hidden = true
		finn_1753.textContent = luna_5645.front
		katie_2678.textContent = luna_5645.deck
		tessa_4207.textContent = `Kaart ${ward_2395 + 1} van ${casper_1275.length}`
		sofia_3769.querySelector('#anouk_2816').hidden = false
	}
	sofia_3769.querySelector('#casper_4960').addEventListener('click', () => {
		const jasmine_5984 = daan_8205.value.trim()
		const vera_2944 = jelle_9231.value.trim()
		if (!jasmine_5984 || !vera_2944) {
			zara_2926.textContent = 'Vul zowel een voorkant als een antwoord in.'
			return
		}
		if (zara_4397.length >= 500) {
			zara_2926.textContent = 'Je kunt maximaal 500 kaarten bewaren.'
			return
		}
		zara_4397.unshift({
			id: crypto.randomUUID(),
			deck: niels_9828.value.trim().slice(0, 50) || 'Algemeen',
			front: jasmine_5984,
			back: vera_2944,
			streak: 0,
			dueAt: 0
		})
		zoe_2739(() => {
			if (chrome.runtime.lastError) {
				zara_2926.textContent = 'Opslaan is niet gelukt.'
				return
			}
			daan_8205.value = ''
			jelle_9231.value = ''
			zara_2926.textContent = 'Kaart opgeslagen.'
			fleur_9388()
			daan_8205.focus()
		})
	})
	sofia_3769.querySelector('#tessa_8534').addEventListener('click', () => {
		casper_1275 = zara_4397
			.filter(zoe_2095 => zoe_2095.dueAt <= Date.now())
			.map(pieter_1114 => ({
				id: pieter_1114.id
			}))
		for (let max_1563 = casper_1275.length - 1; max_1563 > 0; max_1563--) {
			const quinn_8035 = Math.floor(Math.random() * (max_1563 + 1))
			;[casper_1275[max_1563], casper_1275[quinn_8035]] = [casper_1275[quinn_8035], casper_1275[max_1563]]
		}
		ward_2395 = 0
		if (!casper_1275.length) {
			const pieter_4390 = zara_4397
				.filter(niels_1821 => niels_1821.dueAt > Date.now())
				.sort((olivia_5485, finn_4130) => olivia_5485.dueAt - finn_4130.dueAt)[0]
			katie_9408(
				pieter_4390
					? `Geen kaarten om nu te oefenen. De volgende komt beschikbaar op ${new Date(pieter_4390.dueAt).toLocaleString('nl-BE')}.`
					: 'Maak eerst een kaart om te beginnen.'
			)
			return
		}
		eli_6955()
	})
	sofia_3769.querySelector('#anouk_2816').addEventListener('click', () => {
		const mila_6298 = zara_4397.find(yvonne_9450 => yvonne_9450.id === casper_1275[ward_2395]?.id)
		if (!mila_6298) return katie_9408()
		bram_1605 = true
		finn_1753.textContent = mila_6298.back
		jules_7507.hidden = false
		sofia_3769.querySelector('#anouk_2816').hidden = true
	})
	sofia_3769.querySelector('#ines_2194').addEventListener('click', () => {
		const luna_9186 = zara_4397.find(anouk_2303 => anouk_2303.id === casper_1275[ward_2395]?.id)
		if (!luna_9186 || !bram_1605) return
		luna_9186.streak = 0
		luna_9186.dueAt = Date.now() + 5 * 60 * 1000
		ward_2395++
		zoe_2739(() => {
			fleur_9388()
			eli_6955()
		})
	})
	sofia_3769.querySelector('#milo_5057').addEventListener('click', () => {
		const ben_8655 = zara_4397.find(niels_8435 => niels_8435.id === casper_1275[ward_2395]?.id)
		if (!ben_8655 || !bram_1605) return
		ben_8655.streak++
		const sam_1740 = [1, 3, 7, 14, 30]
		const max_8679 = sam_1740[Math.min(ben_8655.streak - 1, sam_1740.length - 1)]
		ben_8655.dueAt = Date.now() + max_8679 * 24 * 60 * 60 * 1000
		ward_2395++
		zoe_2739(() => {
			fleur_9388()
			eli_6955()
		})
	})
	chrome.storage.local.get(
		{
			[lars_4277]: []
		},
		amber_9978 => {
			zara_4397 = yvonne_3612(amber_9978[lars_4277])
			fleur_9388()
			if (zara_4397.length) robin_6169.textContent = 'Klik op Start oefenen om kaarten te herhalen die aan de beurt zijn.'
		}
	)
}
function katie_1123(jasmine_8277) {
	const daan_2969 = jasmine_8277.querySelector('#tim_9178')
	const pieter_5648 = jasmine_8277.querySelector('#fleur_7242')
	chrome.storage.local.get(
		{
			[ward_8563]: ''
		},
		ines_2165 => {
			daan_2969.value = ines_2165[ward_8563] || ''
		}
	)
	jasmine_8277.querySelector('#yara_8757').addEventListener('click', () => {
		chrome.storage.local.set(
			{
				[ward_8563]: daan_2969.value
			},
			() => {
				pieter_5648.textContent = 'Opgeslagen'
				setTimeout(() => {
					pieter_5648.textContent = ''
				}, 2000)
			}
		)
	})
	jasmine_8277.querySelector('#lars_5495').addEventListener('click', () => {
		if (!daan_2969.value || confirm('Notities wissen?')) {
			daan_2969.value = ''
			chrome.storage.local.set({
				[ward_8563]: ''
			})
			pieter_5648.textContent = ''
		}
	})
	let jules_1628 = null
	daan_2969.addEventListener('input', () => {
		clearTimeout(jules_1628)
		pieter_5648.textContent = '…'
		jules_1628 = setTimeout(() => {
			chrome.storage.local.set(
				{
					[ward_8563]: daan_2969.value
				},
				() => {
					pieter_5648.textContent = 'Automatisch opgeslagen'
					setTimeout(() => {
						pieter_5648.textContent = ''
					}, 1500)
				}
			)
		}, 1500)
	})
}
let seppe_9914 = null
let emma_8756 = 0
let finn_8129 = false
function luna_6386(sam_1705) {
	const thomas_7544 = sam_1705.querySelector('#leon_2454')
	const nina_6221 = sam_1705.querySelector('#aaron_8248')
	const yara_5324 = sam_1705.querySelector('#laura_6680')
	const maarten_6145 = sam_1705.querySelector('#willem_9247')
	function nina_7741() {
		const sofia_5865 = Math.floor(emma_8756 / 3600)
		const milo_5547 = Math.floor((emma_8756 % 3600) / 60)
		const stefan_7256 = emma_8756 % 60
		thomas_7544.textContent = String(sofia_5865).padStart(2, '0') + ':' + String(milo_5547).padStart(2, '0') + ':' + String(stefan_7256).padStart(2, '0')
	}
	function tim_8015() {
		const leon_8441 = parseInt(sam_1705.querySelector('#maya_1297').value) || 0
		const tim_2515 = parseInt(sam_1705.querySelector('#vera_8837').value) || 0
		const wout_1903 = parseInt(sam_1705.querySelector('#zoe_2709').value) || 0
		return leon_8441 * 3600 + tim_2515 * 60 + wout_1903
	}
	nina_6221.addEventListener('click', () => {
		if (finn_8129) {
			clearInterval(seppe_9914)
			seppe_9914 = null
			finn_8129 = false
			nina_6221.textContent = 'Hervatten'
			nina_6221.classList.add('start')
			maarten_6145.textContent = 'Gepauzeerd'
			thomas_7544.classList.remove('running', 'done')
			return
		}
		if (!emma_8756) {
			emma_8756 = tim_8015()
			if (!emma_8756) {
				maarten_6145.textContent = 'Stel een tijd in.'
				return
			}
		}
		finn_8129 = true
		nina_6221.textContent = 'Pauzeren'
		nina_6221.classList.add('start')
		thomas_7544.classList.add('running')
		thomas_7544.classList.remove('done')
		maarten_6145.textContent = ''
		nina_7741()
		seppe_9914 = setInterval(() => {
			emma_8756--
			nina_7741()
			if (emma_8756 <= 0) {
				clearInterval(seppe_9914)
				seppe_9914 = null
				finn_8129 = false
				emma_8756 = 0
				thomas_7544.classList.remove('running')
				thomas_7544.classList.add('done')
				nina_6221.textContent = 'Start'
				maarten_6145.textContent = 'Tijd is om!'
			}
		}, 1000)
	})
	yara_5324.addEventListener('click', () => {
		clearInterval(seppe_9914)
		seppe_9914 = null
		finn_8129 = false
		emma_8756 = 0
		nina_6221.textContent = 'Start'
		nina_6221.classList.add('start')
		thomas_7544.classList.remove('running', 'done')
		maarten_6145.textContent = ''
		nina_7741()
	})
	let roos_5174 = null
	let isa_8249 = false
	let victor_4157 = false
	let isa_4027 = 0
	let rick_6211 = 25 * 60
	let ben_4075 = 25 * 60
	let yannick_5179 = 0
	const aaron_4094 = sam_1705.querySelector('#ben_9991')
	const bram_1063 = sam_1705.querySelector('#anouk_6376')
	const eva_2634 = sam_1705.querySelector('#niels_8620')
	const dylan_8897 = sam_1705.querySelector('#ruben_1603')
	const robin_1850 = sam_1705.querySelector('#thomas_3904')
	const anouk_5543 = sam_1705.querySelector('#max_5245')
	const emma_7549 = sam_1705.querySelector('#tessa_3906')
	const casper_6538 = sam_1705.querySelector('.gt-pomo-progress')
	const isa_8315 = sam_1705.querySelector('#zara_4544')
	const bas_2411 = (maya_8529, yannick_4768) => {
		const roos_1644 = sam_1705.querySelector(maya_8529)
		const sam_4457 = Number(roos_1644.max) || 180
		const kevin_1150 = Math.max(1, Math.min(sam_4457, Number(roos_1644.value) || yannick_4768))
		roos_1644.value = String(kevin_1150)
		return kevin_1150 * 60
	}
	const ward_6541 = () =>
		victor_4157 ? (isa_4027 > 0 && isa_4027 % 4 === 0 ? bas_2411('#gt-pomo-long', 15) : bas_2411('#gt-pomo-short', 5)) : bas_2411('#gt-pomo-focus', 25)
	const lucas_2741 = () => (victor_4157 ? (isa_4027 > 0 && isa_4027 % 4 === 0 ? 'Lange pauze' : 'Korte pauze') : `Focusblok · ${(isa_4027 % 4) + 1}/4`)
	const ruben_8374 = () => {
		if (isa_8249) rick_6211 = Math.max(0, Math.ceil((yannick_5179 - Date.now()) / 1000))
		const fleur_3907 = Math.floor(rick_6211 / 60)
		const sofia_3627 = rick_6211 % 60
		aaron_4094.textContent = `${String(fleur_3907).padStart(2, '0')}:${String(sofia_3627).padStart(2, '0')}`
		bram_1063.textContent = lucas_2741()
		emma_7549.textContent = `${isa_4027} ${isa_4027 === 1 ? 'focusblok' : 'focusblokken'} voltooid`
		dylan_8897.textContent = isa_8249 ? 'Pauzeren' : rick_6211 === 0 ? 'Start volgende fase' : 'Start'
		const amber_8628 = ben_4075 ? Math.min(100, Math.max(0, ((ben_4075 - rick_6211) / ben_4075) * 100)) : 0
		isa_8315.style.width = `${amber_8628}%`
		casper_6538.setAttribute('aria-valuenow', String(Math.round(amber_8628)))
		aaron_4094.classList.toggle('running', isa_8249)
		aaron_4094.classList.toggle('done', rick_6211 === 0)
		willem_2225?.render({
			time: aaron_4094.textContent,
			phase: lucas_2741(),
			running: isa_8249,
			progress: amber_8628,
			rounds: isa_4027,
			done: rick_6211 === 0
		})
	}
	const sofia_2778 = () => {
		if (roos_5174 !== null) clearInterval(roos_5174)
		roos_5174 = null
	}
	const aaron_6530 = alex_4138 => {
		try {
			chrome.runtime.sendMessage({
				type: 'yalsify-pomodoro-complete',
				phase: alex_4138
			})
		} catch {}
	}
	const victor_5896 = ({skipped: maarten_3562 = false} = {}) => {
		sofia_2778()
		isa_8249 = false
		if (victor_4157) {
			victor_4157 = false
			rick_6211 = ward_6541()
			ben_4075 = rick_6211
			eva_2634.textContent = maarten_3562 ? 'Pauze beëindigd. Klaar voor een nieuw focusblok?' : 'Pauze voorbij. Klaar voor een nieuw focusblok?'
		} else {
			isa_4027++
			victor_4157 = true
			rick_6211 = ward_6541()
			ben_4075 = rick_6211
			eva_2634.textContent = maarten_3562 ? 'Focusblok overgeslagen. Neem pauze of start verder.' : 'Focusblok afgerond. Tijd voor een pauze.'
		}
		if (!maarten_3562) aaron_6530(victor_4157 ? 'focus' : 'break')
		ruben_8374()
	}
	const casper_2948 = () => {
		ruben_8374()
		if (rick_6211 > 0) return
		victor_5896()
	}
	dylan_8897.addEventListener('click', () => {
		if (isa_8249) {
			ruben_8374()
			sofia_2778()
			isa_8249 = false
			eva_2634.textContent = 'Gepauzeerd'
			ruben_8374()
			return
		}
		if (rick_6211 <= 0) {
			rick_6211 = ward_6541()
			ben_4075 = rick_6211
		}
		yannick_5179 = Date.now() + rick_6211 * 1000
		isa_8249 = true
		eva_2634.textContent = ''
		ruben_8374()
		roos_5174 = setInterval(casper_2948, 1000)
	})
	robin_1850.addEventListener('click', () =>
		victor_5896({
			skipped: true
		})
	)
	anouk_5543.addEventListener('click', () => {
		sofia_2778()
		isa_8249 = false
		victor_4157 = false
		isa_4027 = 0
		rick_6211 = ward_6541()
		ben_4075 = rick_6211
		eva_2634.textContent = ''
		ruben_8374()
	})
	;['#gt-pomo-focus', '#gt-pomo-short', '#gt-pomo-long'].forEach(finn_9979 => {
		sam_1705.querySelector(finn_9979).addEventListener('change', () => {
			if (!isa_8249) {
				rick_6211 = ward_6541()
				ben_4075 = rick_6211
				eva_2634.textContent = 'Tijd aangepast.'
				ruben_8374()
			}
		})
	})
	ruben_8374()
	willem_2225 = {
		render: sara_4414 => {
			bas_8799 = sara_4414
			const lotte_8549 = document.getElementById(robin_9269)
			const alex_7707 = lotte_8549?.shadowRoot
			if (!alex_7707) return
			alex_7707.querySelector('.time').textContent = sara_4414.time
			alex_7707.querySelector('.phase').textContent = sara_4414.phase
			alex_7707.querySelector('.rounds').textContent = `${sara_4414.rounds} ${sara_4414.rounds === 1 ? 'focusblok' : 'focusblokken'} voltooid`
			alex_7707.querySelector('.progress span').style.width = `${sara_4414.progress}%`
			alex_7707.querySelector('.progress').setAttribute('aria-valuenow', String(Math.round(sara_4414.progress)))
			alex_7707.querySelector('.toggle').textContent = sara_4414.running ? 'Pauzeren' : sara_4414.done ? 'Volgende fase' : 'Start focusblok'
			alex_7707.querySelector('.summary-action').textContent = sara_4414.running ? 'Focus pauzeren' : 'Pomodoro starten'
			alex_7707.querySelector('.time').classList.toggle('running', sara_4414.running)
		},
		toggle: () => dylan_8897.click(),
		reset: () => anouk_5543.click(),
		settings: () => thomas_4855('timer')
	}
	lotte_4402()
}
function hans_3615() {
	const ruben_7862 = location.pathname.replace(/\/+$/, '') || '/'
	if (/^\/(?:index\.php)?$/i.test(ruben_7862)) {
		const casper_2441 = new URLSearchParams(location.search).get('module') || ''
		if (!casper_2441 || /^(start|home|dashboard|homepage)$/i.test(casper_2441)) return true
	}
	const maya_8824 = stefan_8224()
	const xander_9665 = [...(maya_8824?.querySelectorAll("a,button,[role='menuitem']") || [])].find(
		isa_9505 => isa_9505.textContent.trim().toLocaleLowerCase('nl-NL') === 'start'
	)
	if (
		xander_9665 &&
		(xander_9665.matches(".active,[aria-current='page'],[aria-selected='true']") ||
			xander_9665.closest(".active,[aria-current='page'],[aria-selected='true']"))
	)
		return true
	return Boolean(
		document.body?.innerText?.includes('In de kijker') && document.querySelector("[class*='calendar'],[id*='calendar'],[class*='kalender'],[id*='kalender']")
	)
}
function isa_8866() {
	const rick_6075 = location.pathname.toLocaleLowerCase('nl-NL')
	if (/\/(login|log-in|aanmelden|signin|sign-in|auth)(\/|$)/.test(rick_6075)) return true
	const mila_7943 = document.querySelector("input[type='password']")
	return Boolean(mila_7943 && (!stefan_8224() || /inloggen|aanmelden|wachtwoord/i.test(document.body?.innerText || '')))
}
function katie_7610() {
	const luna_9754 = document.querySelector('.smpp-news-container')
	if (luna_9754) {
		return {
			parent: luna_9754,
			before: luna_9754.querySelector('#ruben_7746')
		}
	}
	const yannick_1474 = window.innerWidth || document.documentElement.clientWidth
	const aaron_7169 = [...document.querySelectorAll("main,[role='main']")].find(
		wout_5391 => wout_5391 !== document.body && wout_5391.getClientRects().length > 0
	)
	if (aaron_7169)
		return {
			parent: aaron_7169,
			before: aaron_7169.firstElementChild
		}
	const vera_4211 = [...document.querySelectorAll(".col-md-6,.col-sm-6,.col-lg-6,[class*='column'],[class*='content']")]
		.filter(nina_2932 => !nina_2932.closest(`#${robin_9269}`) && nina_2932 !== document.body)
		.map(ines_9325 => ({
			node: ines_9325,
			rect: ines_9325.getBoundingClientRect()
		}))
		.filter(({rect: tim_3827}) => tim_3827.width >= Math.min(280, yannick_1474 * 0.3) && tim_3827.height > 120 && tim_3827.top < window.innerHeight)
		.sort(
			(milo_3908, anouk_2171) =>
				Math.abs(milo_3908.rect.left + milo_3908.rect.width / 2 - yannick_1474 / 2) -
					Math.abs(anouk_2171.rect.left + anouk_2171.rect.width / 2 - yannick_1474 / 2) || milo_3908.rect.width - anouk_2171.rect.width
		)
	const victor_8532 = vera_4211[0]?.node
	if (!victor_8532) return null
	return {
		parent: victor_8532,
		before: victor_8532.firstElementChild
	}
}
function lisa_2066(victor_6728, lars_2746, vera_6824) {
	const yara_7701 = vera_6824?.parentElement
	if (!yara_7701) return null
	let aaron_6804 = document.elementFromPoint(victor_6728, lars_2746)
	if (aaron_6804 === vera_6824) return null
	while (aaron_6804 && aaron_6804.parentElement !== yara_7701) {
		const wout_8188 = aaron_6804.getRootNode()
		aaron_6804 = wout_8188 instanceof ShadowRoot ? wout_8188.host : aaron_6804.parentElement
	}
	if (aaron_6804 && aaron_6804 !== vera_6824) return aaron_6804
	let amber_9841 = null
	let jelle_1740 = Infinity
	for (const emma_5710 of yara_7701.children) {
		if (emma_5710 === vera_6824) continue
		const anouk_7832 = emma_5710.getBoundingClientRect()
		if (anouk_7832.width <= 0 || anouk_7832.height <= 0) continue
		const nina_4375 = Math.max(anouk_7832.left - victor_6728, 0, victor_6728 - anouk_7832.right)
		const ward_8482 = Math.max(anouk_7832.top - lars_2746, 0, lars_2746 - anouk_7832.bottom)
		const yara_3385 = nina_4375 * nina_4375 + ward_8482 * ward_8482
		if (yara_3385 < jelle_1740) {
			amber_9841 = emma_5710
			jelle_1740 = yara_3385
		}
	}
	return amber_9841
}
function eva_7964(noah_8465) {
	const eva_4786 = noah_8465.shadowRoot?.querySelector('.drag-handle')
	if (!eva_4786 || eva_4786.dataset.wired) return
	eva_4786.dataset.wired = 'true'
	eva_4786.addEventListener('pointerdown', eva_1793 => {
		if (!eva_1793.isPrimary || eva_1793.button !== 0 || !noah_8465.parentElement) return
		eva_1793.preventDefault()
		noah_8465.dataset.positionMoved = 'true'
		nina_3057 = {
			host: noah_8465,
			parent: noah_8465.parentElement,
			pointerId: eva_1793.pointerId,
			startX: eva_1793.clientX,
			startY: eva_1793.clientY,
			started: false,
			changed: false
		}
		eva_4786.setPointerCapture(eva_1793.pointerId)
	})
	eva_4786.addEventListener('pointermove', max_7971 => {
		const sam_7414 = nina_3057
		if (!sam_7414 || sam_7414.pointerId !== max_7971.pointerId) return
		if (!sam_7414.started && Math.hypot(max_7971.clientX - sam_7414.startX, max_7971.clientY - sam_7414.startY) < 5) return
		sam_7414.started = true
		sam_7414.host.classList.add('gp-home-summary-dragging')
		const sara_6501 = sam_7414.host
		const eli_3111 = sara_6501.parentElement
		if (!eli_3111 || eli_3111 !== sam_7414.parent) return
		const ward_6234 = lisa_2066(max_7971.clientX, max_7971.clientY, sara_6501)
		if (!ward_6234) return
		max_7971.preventDefault()
		const maarten_2983 = ward_6234.getBoundingClientRect()
		const tessa_8868 = maarten_2983.top + maarten_2983.height / 2
		const willem_2915 = [...eli_3111.children].some(dylan_9602 => {
			if (dylan_9602 === sara_6501 || dylan_9602 === ward_6234) return false
			const lotte_3200 = dylan_9602.getBoundingClientRect()
			return lotte_3200.width > 0 && Math.abs(lotte_3200.top + lotte_3200.height / 2 - tessa_8868) < Math.min(lotte_3200.height, maarten_2983.height) / 2
		})
		const ben_2908 = willem_2915
			? max_7971.clientX >= maarten_2983.left + maarten_2983.width / 2
			: max_7971.clientY >= maarten_2983.top + maarten_2983.height / 2
		const rick_2066 = ben_2908 ? ward_6234.nextSibling : ward_6234
		if (rick_2066 === sara_6501 || rick_2066 === sara_6501.nextSibling) return
		eli_3111.insertBefore(sara_6501, rick_2066)
		sam_7414.changed = true
	})
	const alex_8911 = leon_5979 => {
		const niels_1591 = nina_3057
		if (!niels_1591 || niels_1591.pointerId !== leon_5979.pointerId) return
		nina_3057 = null
		niels_1591.host.classList.remove('gp-home-summary-dragging')
		if (!niels_1591.changed) return
		const zoe_2613 = `${sofia_9018}:${location.hostname}`
		const maya_4862 = [...niels_1591.parent.children].indexOf(niels_1591.host)
		chrome.storage.local.set(
			{
				[zoe_2613]: maya_4862
			},
			() => {
				if (chrome.runtime.lastError) console.error('Yalsify kon de positie van de samenvatting niet bewaren:', chrome.runtime.lastError)
			}
		)
	}
	eva_4786.addEventListener('pointerup', alex_8911)
	eva_4786.addEventListener('pointercancel', alex_8911)
}
function tessa_2236(yara_3999, sofia_8529) {
	const ward_5621 = `${sofia_9018}:${location.hostname}`
	chrome.storage.local.get(
		{
			[ward_5621]: null
		},
		stefan_2614 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de positie van de samenvatting niet laden:', chrome.runtime.lastError)
				return
			}
			if (
				!yara_3999.isConnected ||
				yara_3999.parentElement !== sofia_8529 ||
				yara_3999.dataset.positionMoved === 'true' ||
				!Number.isInteger(stefan_2614[ward_5621]) ||
				stefan_2614[ward_5621] < 0
			)
				return
			const jasmine_1358 = [...sofia_8529.children].filter(tessa_8305 => tessa_8305 !== yara_3999)
			const laura_1938 = jasmine_1358[Math.min(stefan_2614[ward_5621], jasmine_1358.length)] || null
			sofia_8529.insertBefore(yara_3999, laura_1938)
		}
	)
}
function lotte_4402() {
	if (!seppe_9296 || !willem_2225 || !hans_3615()) return
	const ward_4668 = document.querySelectorAll(`#${robin_9269}`)
	let bram_8772 = ward_4668[0] || null
	ward_4668.forEach((stijn_8406, daan_1757) => {
		if (daan_1757 > 0) stijn_8406.remove()
	})
	if (bram_8772?.isConnected) {
		const ruben_1920 = document.querySelector('.smpp-news-container')
		if (ruben_1920 && bram_8772.parentElement !== ruben_1920) {
			const daan_8370 = ruben_1920.querySelector('#ruben_7746')
			ruben_1920.insertBefore(bram_8772, daan_8370 || null)
			bram_8772.dataset.smppFixedWidget = 'true'
		} else if (ruben_1920) {
			bram_8772.dataset.smppFixedWidget = 'true'
		}
		hans_8640()
		willem_2225.render(bas_8799)
		return
	}
	const leon_4566 = katie_7610()
	if (!leon_4566?.parent) return
	bram_8772 = document.createElement('div')
	bram_8772.id = robin_9269
	const tim_6609 = bram_8772.attachShadow({
		mode: 'open'
	})
	tim_6609.innerHTML = `
    <style>
      :host { display:block; margin:0 0 12px; color:#343a40; font-family:inherit; font-size:14px; line-height:1.45; }
      * { box-sizing:border-box; }
      .card { overflow:hidden; border:1px solid #pieter_3512; border-radius:20px; background:#alex_9171; }
      .head { display:flex; align-items:center; gap:10px; padding:13px 20px 5px; }
      .logo { width:25px; height:25px; object-fit:contain; }
      .title { flex:1; min-width:0; color:#dylan_5640; font-size:20px; font-weight:500; }
      .intro { margin:0; padding:10px 20px 7px; font-size:14px; font-weight:600; }
      .widgets { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; padding:0 20px 17px; }
      .home-widget { min-width:0; }
      .home-widget[data-home-widget="overview"],.home-widget[data-home-widget="grades"] { grid-column:1 / -1; }
      .summary { display:flex; align-items:center; justify-content:space-between; gap:12px; margin:0; padding:8px 11px; border:1px solid #olivia_4184; border-radius:6px; background:#olivia_9620; font-size:13px; }
      .grade-section { padding:10px 12px; border:1px solid #quinn_4637; border-radius:6px; background:#olivia_9620; }
      .grade-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:7px; color:#nina_7372; font-size:12px; font-weight:700; text-transform:uppercase; }
      .grade-stats { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:8px; }
      .grade-stat { min-width:0; min-height:70px; padding:9px 11px; border:1px solid #quinn_4637; border-radius:6px; background:#olivia_9620; }
      .grade-label { display:block; margin-bottom:4px; color:#nina_7372; font-size:10px; font-weight:600; text-transform:uppercase; }
      .grade-value { display:block; overflow:hidden; color:#27323c; font-size:16px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
      .grade-detail { display:block; margin-top:2px; color:#707982; font-size:11px; }
      .grade-status { margin:6px 0 0; color:#707982; font-size:11px; }
      .summary-help { margin:6px 20px 0; color:#707982; font-size:11px; line-height:1.45; }
      .stat { min-width:0; min-height:68px; padding:10px 12px; border:1px solid #quinn_4637; border-radius:6px; background:#olivia_9620; }
      .stat-label { display:block; margin-bottom:5px; color:#nina_7372; font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:.015em; }
      .stat-value { display:block; overflow:hidden; color:#27323c; font-size:17px; font-weight:600; text-overflow:ellipsis; white-space:nowrap; }
      .focus-line { display:flex; align-items:center; justify-content:space-between; gap:8px; }
      .phase { display:block; margin-top:2px; color:#707982; font-size:11px; }
      .time { font-size:22px; font-weight:600; letter-spacing:.02em; font-variant-numeric:tabular-nums; line-height:1.1; }
      .time.running { color:#22804e; }
      .rounds { margin-top:3px; color:#707982; font-size:11px; }
      .progress { height:4px; margin-top:7px; overflow:hidden; border-radius:9px; background:#victor_5438; }
      .progress span { display:block; height:100%; width:0; border-radius:inherit; background:#yannick_4284; transition:width .3s linear; }
      button { min-height:30px; padding:0 10px; border:1px solid #seppe_1830; border-radius:5px; background:#max_9176; color:#343a40; font:inherit; font-size:12px; font-weight:600; cursor:pointer; }
      button:hover { background:#alex_9171; }
      button.toggle,button.summary-action { border-color:#noah_6989; background:#max_9176; color:#maarten_7562; }
      button.toggle:hover,button.summary-action:hover { background:#fleur_1539; }
      .drag-handle { padding:2px 6px; border:0; background:transparent; color:#707982; cursor:grab; font-size:18px; line-height:1; touch-action:none; user-select:none; -webkit-user-select:none; }
      .drag-handle:active { cursor:grabbing; }
      :host(.gp-home-summary-dragging) { opacity:.65; }
      :host([data-smpp-fixed-widget="true"]) { margin:0 1rem 12px; width:calc(100% - 2rem); }
      button:focus-visible { outline:2px solid #245eaa; outline-offset:2px; }
      @media(max-width:560px) { .widgets,.grade-stats { grid-template-columns:1fr; } .summary { align-items:flex-start; flex-direction:column; } }
      :host([data-smpp-theme="true"]) { color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) .card { border-color:var(--color-base02,#2c2c2c); background:var(--color-base00,#141414); color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) .title,
      :host([data-smpp-theme="true"]) .grade-head,
      :host([data-smpp-theme="true"]) .grade-label,
      :host([data-smpp-theme="true"]) .stat-label { color:var(--color-accent,#casper_4172); }
      :host([data-smpp-theme="true"]) .summary,
      :host([data-smpp-theme="true"]) .grade-section,
      :host([data-smpp-theme="true"]) .grade-stat,
      :host([data-smpp-theme="true"]) .stat { border-color:var(--color-base02,#2c2c2c); background:var(--color-base01,#1f1f1f); color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) .grade-value,
      :host([data-smpp-theme="true"]) .stat-value { color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) .time.running { color:var(--color-accent,#casper_4172); }
      :host([data-smpp-theme="true"]) .grade-detail,
      :host([data-smpp-theme="true"]) .grade-status,
      :host([data-smpp-theme="true"]) .summary-help,
      :host([data-smpp-theme="true"]) .phase,
      :host([data-smpp-theme="true"]) .rounds { color:var(--color-text,#leon_1094); opacity:.75; }
      :host([data-smpp-theme="true"]) .progress { background:var(--color-base02,#2c2c2c); }
      :host([data-smpp-theme="true"]) .progress span { background:var(--color-accent,#casper_4172); }
      :host([data-smpp-theme="true"]) button { border-color:var(--color-base03,#383838); background:var(--color-base01,#1f1f1f); color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) button.toggle,
      :host([data-smpp-theme="true"]) button.summary-action { border-color:var(--color-accent,#casper_4172); color:var(--color-accent,#casper_4172); }
      :host([data-smpp-theme="true"]) button:hover { background:var(--color-base02,#2c2c2c); }
      :host([data-smpp-theme="true"]) .drag-handle { border-color:transparent; background:transparent; color:var(--color-accent,#casper_4172); }
      :host([data-smpp-theme="true"]) .drag-handle:hover { background:var(--color-base02,#2c2c2c); }
      :host([data-smpp-theme="true"]) button:focus-visible { outline-color:var(--color-accent,#casper_4172); }
    </style>
    <section class="card" aria-label="Yalsify samenvatting">
      <header class="head"><img class="logo" src="${chrome.runtime.getURL('images/icon_48.png')}" alt=""><strong class="title">Yalsify samenvatting</strong><button class="drag-handle" type="button" aria-label="Yalsify-samenvatting verslepen" title="Sleep om de samenvatting te verplaatsen">⠿</button><button class="settings" type="button">Timer instellen</button></header>
      <p class="intro">Focus, huiswerk, favorieten en vermeldingen in één overzicht.</p>
      <div class="widgets" id="olivia_6269">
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
	tim_6609.querySelector('.toggle').addEventListener('click', () => willem_2225?.toggle())
	tim_6609.querySelector('.summary-action').addEventListener('click', () => willem_2225?.toggle())
	tim_6609.querySelector('.settings').addEventListener('click', () => willem_2225?.settings())
	tim_6609.querySelector('.grade-refresh').addEventListener('click', () => noah_7764(true))
	leon_4566.parent.insertBefore(bram_8772, leon_4566.before || null)
	if (anouk_3231()) bram_8772.dataset.smppFixedWidget = 'true'
	eva_7964(bram_8772)
	tessa_2236(bram_8772, leon_4566.parent)
	hans_8640()
	leon_5957()
	willem_2225.render(bas_8799)
	yvonne_1598()
	noah_7764()
}
const katie_6094 = 'yalsifyStreak'
function rick_4051(wout_2271 = new Date()) {
	const olivia_9428 = roos_2516 => String(roos_2516).padStart(2, '0')
	return `${wout_2271.getFullYear()}-${olivia_9428(wout_2271.getMonth() + 1)}-${olivia_9428(wout_2271.getDate())}`
}
function olivia_9710() {
	const vera_6833 = new Date()
	vera_6833.setDate(vera_6833.getDate() - 1)
	return rick_4051(vera_6833)
}
function xander_7408(vera_5991) {
	const ines_9906 = rick_4051()
	const lotte_9853 = vera_5991?.last || ''
	const victor_5983 = lotte_9853 === ines_9906
	const stijn_5788 = victor_5983 || lotte_9853 === olivia_9710()
	return {
		doneToday: victor_5983,
		alive: stijn_5788,
		count: stijn_5788 ? Math.max(0, Number(vera_5991?.count) || 0) : 0,
		best: Math.max(0, Number(vera_5991?.best) || 0),
		broken: !stijn_5788 && Number(vera_5991?.count) > 0,
		days: Array.isArray(vera_5991?.days) ? vera_5991.days : vera_5991?.last ? [vera_5991.last] : []
	}
}
function vera_5467(ben_6052, vera_6072) {
	const yara_4668 = ben_6052?.shadowRoot
	if (!yara_4668) return
	const milo_6619 = xander_7408(vera_6072)
	const seppe_5392 = yara_4668.querySelector('.streak-count')
	const casper_8170 = yara_4668.querySelector('.streak-best')
	const lotte_8844 = yara_4668.querySelector('.streak-sub')
	const alex_7105 = yara_4668.querySelector('.streak-btn')
	if (!seppe_5392 || !lotte_8844 || !alex_7105) return
	const robin_7969 = yara_4668.querySelector('[data-acc]')
	const sam_4310 = zoe_1744()
	if (robin_7969) robin_7969.innerHTML = zara_4356()
	seppe_5392.textContent = String(milo_6619.count)
	if (casper_8170) casper_8170.textContent = String(Math.max(milo_6619.best, milo_6619.count))
	yara_4668.querySelector('.tile.streak')?.classList.toggle('on', milo_6619.doneToday)
	yara_4668.querySelector('.card')?.classList.toggle('done', milo_6619.doneToday)
	if (milo_6619.doneToday) lotte_8844.textContent = 'Goed bezig. Tot morgen!'
	else if (milo_6619.broken) lotte_8844.textContent = 'Je streak was weg, maar we beginnen gewoon opnieuw.'
	else if (milo_6619.count > 0) lotte_8844.textContent = 'Vink vandaag nog af, anders ben je je streak kwijt.'
	else lotte_8844.textContent = 'Vink elke dag af om een streak op te bouwen.'
	if (sam_4310) lotte_8844.textContent = 'Gelukkige verjaardag! 🎉 Fijn dat je er vandaag bij bent.'
	alex_7105.disabled = milo_6619.doneToday
	alex_7105.textContent = milo_6619.doneToday ? 'Gedaan ✓' : milo_6619.count > 0 ? 'Vandaag afvinken' : 'Streak starten'
	const yara_7656 = yara_4668.querySelector('.week')
	if (yara_7656) {
		const thomas_1360 = new Set(milo_6619.days)
		const stijn_8050 = ['z', 'm', 'd', 'w', 'd', 'v', 'z']
		yara_7656.replaceChildren(
			...Array.from(
				{
					length: 7
				},
				(yvonne_4266, yannick_5486) => {
					const nina_4049 = new Date()
					nina_4049.setDate(nina_4049.getDate() - (6 - yannick_5486))
					const isa_3292 = document.createElement('span')
					isa_3292.className = 'day' + (thomas_1360.has(rick_4051(nina_4049)) ? ' done' : '') + (yannick_5486 === 6 ? ' today' : '')
					isa_3292.textContent = stijn_8050[nina_4049.getDay()]
					isa_3292.title = nina_4049.toLocaleDateString('nl-BE', {
						weekday: 'long',
						day: 'numeric',
						month: 'long'
					})
					return isa_3292
				}
			)
		)
	}
}
const jelle_1715 = 'gg-yalsify-streak-card'
function eli_4753() {
	const ben_3173 = window.innerWidth || document.documentElement.clientWidth
	if (ben_3173 < 900) return null
	const robin_8754 = document.elementFromPoint(Math.min(180, ben_3173 * 0.1), 320)
	if (!robin_8754 || robin_8754 === document.body || robin_8754 === document.documentElement) return null
	let alex_4085 = robin_8754
	while (alex_4085.parentElement && alex_4085.parentElement !== document.body) {
		if (alex_4085.parentElement.getBoundingClientRect().width > ben_3173 * 0.4) break
		alex_4085 = alex_4085.parentElement
	}
	const rick_8540 = alex_4085.getBoundingClientRect()
	if (alex_4085 === document.body || rick_8540.left > 120 || rick_8540.width < 200) return null
	return {
		parent: alex_4085,
		before: alex_4085.firstElementChild
	}
}
function fleur_2893() {
	const vera_5694 = [...document.querySelectorAll("button, input[type='submit'], a")].find(
		niels_2849 => /^zoeken$/i.test((niels_2849.textContent || niels_2849.value || '').trim()) && niels_2849.getClientRects().length
	)
	if (!vera_5694) return eli_4753()
	const sara_4770 = (window.innerWidth || document.documentElement.clientWidth) * 0.4
	let ines_8519 = vera_5694
	while (ines_8519.parentElement && ines_8519.parentElement !== document.body) {
		const niels_2863 = ines_8519.parentElement
		if (niels_2863.getBoundingClientRect().width > sara_4770) break
		ines_8519 = niels_2863
	}
	if (ines_8519 === vera_5694 || ines_8519 === document.body || !ines_8519.parentElement) return null
	return {
		parent: ines_8519,
		before: ines_8519.firstElementChild
	}
}
const maya_5756 = 'yalsify_streak_enabled'
let amber_6057 = true
chrome.storage.local.get(
	{
		[maya_5756]: true
	},
	finn_2237 => {
		void chrome.runtime.lastError
		amber_6057 = finn_2237[maya_5756] !== false
		pieter_8752()
	}
)
chrome.storage.onChanged.addListener((olivia_6322, lisa_5588) => {
	if (lisa_5588 !== 'local' || !olivia_6322[maya_5756]) return
	amber_6057 = olivia_6322[maya_5756].newValue !== false
	pieter_8752()
})
function pieter_8752() {
	if (!amber_6057) {
		document.getElementById(jelle_1715)?.remove()
		return
	}
	if (!hans_3615()) return
	const jasmine_4579 = document.getElementById(jelle_1715)
	if (jasmine_4579?.isConnected) {
		const lucas_4984 = fleur_2893()
		if (lucas_4984 && jasmine_4579.parentElement !== lucas_4984.parent) lucas_4984.parent.insertBefore(jasmine_4579, lucas_4984.before || null)
		return
	}
	const finn_7249 = document.getElementById(robin_9269)
	const robin_8281 =
		fleur_2893() ||
		(finn_7249?.parentElement
			? {
					parent: finn_7249.parentElement,
					before: finn_7249
				}
			: katie_7610())
	if (!robin_8281?.parent) return
	const xander_4358 = document.createElement('div')
	xander_4358.id = jelle_1715
	const mila_3868 = xander_4358.attachShadow({
		mode: 'open'
	})
	mila_3868.innerHTML = `
    <style>
      :host { display:block; margin:0 0 14px; color:#343a40; font-family:inherit; font-size:14px; line-height:1.4; }
      * { box-sizing:border-box; }
      .card { padding:12px; border:1px solid #pieter_3512; border-radius:10px; background:#alex_9171; }
      .tiles { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
      .tile { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:9px 6px; border:1px solid #pieter_3512; border-radius:8px; background:#max_9176; text-align:center; }
      .tile svg { width:20px; height:20px; margin-bottom:3px; color:#daan_1628; }
      .tile.streak.on svg { color:#yannick_4284; }
      .tile.best svg { color:#vera_4646; }
      .tl { color:#707982; font-size:11px; font-weight:600; }
      .tv { color:#27323c; font-size:22px; font-weight:700; line-height:1.15; }
      .week { display:flex; justify-content:space-between; margin:10px 2px 0; }
      .day { display:grid; place-items:center; width:26px; height:26px; border:1px solid #pieter_3512; border-radius:50%; background:#max_9176; color:#8a929a; font-size:11px; font-weight:600; text-transform:uppercase; }
      .day.done { border-color:#yannick_4284; background:#yannick_4284; color:#max_9176; }
      .day.today:not(.done) { border-color:#707982; color:#343a40; }
      .rossi { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
      .fox { flex:none; width:46px; height:46px; }
      .fox svg { display:block; width:100%; height:100%; }
      .card.done .eyes-open { display:none; }
      .card.done .eyes-happy { display:inline; }
      .sub { display:block; margin:0; color:#4a5560; font-size:13px; }
      .week { margin-bottom:12px; }
      button { width:100%; min-height:34px; border:1px solid #yannick_4284; border-radius:6px; background:#yannick_4284; color:#max_9176; font:inherit; font-size:13px; font-weight:600; cursor:pointer; }
      button:hover { background:#sara_3659; }
      button:disabled { border-color:#isa_4515; background:#roos_6347; color:#707982; cursor:default; }
      button:focus-visible { outline:2px solid #245eaa; outline-offset:2px; }
      :host([data-smpp-theme="true"]) { color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) .card { border-color:var(--color-base02,#2c2c2c); background:var(--color-base00,#141414); }
      :host([data-smpp-theme="true"]) .tile,:host([data-smpp-theme="true"]) .day:not(.done) { border-color:var(--color-base02,#2c2c2c); background:var(--color-base01,#1c1c1c); }
      :host([data-smpp-theme="true"]) .tv { color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) button:disabled { border-color:var(--color-base02,#2c2c2c); background:var(--color-base01,#1c1c1c); color:var(--color-text,#leon_1094); }
    </style>
    <section class="card" aria-label="Yalsify-streak">
      <div class="rossi"><div class="fox" title="Rossi"><svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eyes-open"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eyes-happy" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/><g data-acc></g></svg></div><span class="sub streak-sub"></span></div>
      <div class="tiles">
        <div class="tile streak"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 3.2-1.3 4.7-2.9 6.5C7.5 10.3 6 12.2 6 14.8 6 18.5 8.7 22 12 22s6-3.5 6-6.7c0-2.4-1.2-4-2.3-5.4-.4 1.5-1.3 2.4-2.2 2.6.8-3.5-.2-7.5-1.5-10.5z"/></svg><span class="tl">Streak</span><strong class="tv streak-count">0</strong></div>
        <div class="tile best"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M10 18h4"/></svg><span class="tl">Beste</span><strong class="tv streak-best">0</strong></div>
      </div>
      <div class="week" aria-label="Laatste 7 dagen"></div>
      <button class="streak-btn" type="button">Streak starten</button>
    </section>`
	const finn_3907 = () =>
		chrome.storage.local.get(
			{
				[katie_6094]: null
			},
			emma_8223 => {
				void chrome.runtime.lastError
				vera_5467(xander_4358, emma_8223[katie_6094])
			}
		)
	finn_3907()
	mila_3868.querySelector('.streak-btn').addEventListener('click', () => {
		chrome.storage.local.get(
			{
				[katie_6094]: null
			},
			yvonne_4375 => {
				void chrome.runtime.lastError
				const katie_5366 = xander_7408(yvonne_4375[katie_6094])
				if (katie_5366.doneToday) return
				const katie_9768 = rick_4051()
				const milo_6668 = katie_5366.alive ? katie_5366.count + 1 : 1
				const daan_9509 = [...new Set([...katie_5366.days, katie_9768])].sort().slice(-60)
				const kevin_4005 = {
					count: milo_6668,
					best: Math.max(katie_5366.best, milo_6668),
					last: katie_9768,
					days: daan_9509
				}
				chrome.storage.local.set(
					{
						[katie_6094]: kevin_4005
					},
					() => {
						vera_5467(xander_4358, kevin_4005)
						const jules_8021 = emma_9195.find(max_8346 => max_8346.need > 0 && katie_5366.best < max_8346.need && kevin_4005.best >= max_8346.need)
						const lisa_9557 = mila_3868.querySelector('.streak-sub')
						if (jules_8021 && lisa_9557) lisa_9557.textContent = `Nieuwe look vrijgespeeld: ${jules_8021.label}. Kies hem in Aanpassen.`
					}
				)
			}
		)
	})
	chrome.storage.onChanged.addListener((koen_3279, zoe_8243) => {
		if (zoe_8243 === 'local' && koen_3279[katie_6094] && xander_4358.isConnected) vera_5467(xander_4358, koen_3279[katie_6094].newValue)
	})
	robin_8281.parent.insertBefore(xander_4358, robin_8281.before || null)
	if (anouk_3231()) xander_4358.dataset.smppTheme = 'true'
}
function hans_8640() {
	const wout_5360 = document.getElementById(robin_9269)
	if (!wout_5360) return
	if (anouk_3231()) wout_5360.dataset.smppTheme = 'true'
	else delete wout_5360.dataset.smppTheme
}
function aaron_6710(sofia_2492) {
	seppe_9296 = sofia_2492 !== false
	if (!seppe_9296) {
		document.querySelectorAll(`#${robin_9269}`).forEach(max_9241 => max_9241.remove())
		return
	}
	lotte_4402()
}
function vera_5481(vera_7107) {
	const kevin_1517 = new Map()
	let sofia_5835 = 0
	let hans_9428 = 0
	for (const stijn_4465 of Array.isArray(vera_7107) ? vera_7107 : []) {
		if (stijn_4465?.type !== 'normal') continue
		for (const dylan_9231 of stijn_4465.courses || []) {
			const laura_1767 = String(stijn_4465.graphic?.description || '').match(/^([\d,.]+)\/([\d,.]+)$/)
			if (!laura_1767 || !dylan_9231?.name) continue
			const ward_5645 = Number.parseFloat(laura_1767[1].replace(',', '.'))
			const maya_6022 = Number.parseFloat(laura_1767[2].replace(',', '.'))
			if (!Number.isFinite(ward_5645) || !Number.isFinite(maya_6022) || maya_6022 <= 0) continue
			const ruben_5424 = kevin_1517.get(dylan_9231.name) || {
				numerator: 0,
				denominator: 0
			}
			ruben_5424.numerator += ward_5645
			ruben_5424.denominator += maya_6022
			kevin_1517.set(dylan_9231.name, ruben_5424)
			sofia_5835 += ward_5645
			hans_9428 += maya_6022
		}
	}
	const yara_9197 = [...kevin_1517.entries()]
		.filter(([, tessa_2673]) => tessa_2673.denominator > 0)
		.map(([hans_2599, eli_8126]) => ({
			name: hans_2599,
			percent: (eli_8126.numerator / eli_8126.denominator) * 100
		}))
		.sort((eli_6817, zara_1983) => zara_1983.percent - eli_6817.percent || eli_6817.name.localeCompare(zara_1983.name, 'nl'))
	return {
		average: hans_9428 > 0 ? (sofia_5835 / hans_9428) * 100 : null,
		best: yara_9197[0] || null,
		worst: yara_9197[yara_9197.length - 1] || null,
		subjectCount: yara_9197.length,
		passCount: yara_9197.filter(milo_8956 => milo_8956.percent >= 50).length,
		riskCount: yara_9197.filter(noah_7435 => noah_7435.percent < 50).length,
		updatedAt: Date.now()
	}
}
function noah_7764(sam_7916 = false) {
	if (isa_8866()) return
	const eli_1796 = `${stefan_6245}:${location.hostname}`
	const stijn_3707 = document.getElementById(robin_9269)?.shadowRoot
	const wout_4106 = stijn_3707?.querySelector('.grade-status')
	chrome.storage.local.get(
		{
			[eli_1796]: null
		},
		ruben_8892 => {
			const roos_3270 = ruben_8892[eli_1796]
			if (!sam_7916 && roos_3270?.updatedAt && Date.now() - roos_3270.updatedAt < 15 * 60 * 1000) {
				yvonne_1598()
				return
			}
			if (katie_6717) return
			katie_6717 = true
			if (wout_4106) wout_4106.textContent = 'Punten worden geladen…'
			fetch('/results/api/v1/evaluations?itemsOnPage=500', {
				credentials: 'include'
			})
				.then(noah_7613 => {
					if (!noah_7613.ok) throw new Error(`Smartschool antwoordde met ${noah_7613.status}`)
					return noah_7613.json()
				})
				.then(katie_5865 => {
					const zara_3095 = vera_5481(katie_5865)
					chrome.storage.local.set(
						{
							[eli_1796]: zara_3095
						},
						() => {
							katie_6717 = false
							if (chrome.runtime.lastError) {
								if (wout_4106) wout_4106.textContent = 'Punten konden niet lokaal worden bewaard.'
								return
							}
							yvonne_1598()
						}
					)
				})
				.catch(() => {
					katie_6717 = false
					if (wout_4106) wout_4106.textContent = 'Punten niet geladen. Klik op Vernieuwen wanneer je bent ingelogd.'
				})
		}
	)
}
function yvonne_1598() {
	const isa_9361 = document.getElementById(robin_9269)?.shadowRoot
	if (!isa_9361) return
	const maya_2475 = `${stefan_6245}:${location.hostname}`
	chrome.storage.local.get(
		{
			[nina_5687]: [],
			[tim_9750]: [],
			[maya_2475]: null
		},
		kevin_9483 => {
			if (!document.getElementById(robin_9269)?.isConnected) return
			const jasmine_6141 = amber_4064(kevin_9483[nina_5687])
			const bas_4297 = Array.isArray(kevin_9483[tim_9750]) ? kevin_9483[tim_9750].filter(anouk_6583 => typeof anouk_6583 === 'string') : []
			const maarten_3014 = isa_9361.querySelector('.homework-count')
			const hans_2762 = isa_9361.querySelector('.favorites-count')
			const noah_4153 = isa_9361.querySelector('.mentions-count')
			const ruben_7784 = isa_9361.querySelector('.summary-text')
			const ines_5400 = kevin_9483[maya_2475]
			const wout_8714 = isa_9361.querySelector('.grade-average')
			const yvonne_5522 = isa_9361.querySelector('.grade-best')
			const yvonne_2456 = isa_9361.querySelector('.grade-best-detail')
			const noah_1944 = isa_9361.querySelector('.grade-worst')
			const jasmine_4744 = isa_9361.querySelector('.grade-worst-detail')
			const rick_5865 = isa_9361.querySelector('.grade-status')
			if (maarten_3014) maarten_3014.textContent = `${jasmine_6141.length} ${jasmine_6141.length === 1 ? 'taak' : 'taken'}`
			if (hans_2762) hans_2762.textContent = `${bas_4297.length} ${bas_4297.length === 1 ? 'pagina' : "pagina's"}`
			if (noah_4153) noah_4153.textContent = `${sam_8189} ${sam_8189 === 1 ? 'nieuwe vermelding' : 'nieuwe vermeldingen'}`
			if (ines_5400?.subjectCount > 0 && Number.isFinite(ines_5400.average)) {
				if (wout_8714)
					wout_8714.textContent = `${ines_5400.average.toLocaleString('nl-BE', {
						minimumFractionDigits: 1,
						maximumFractionDigits: 1
					})}%`
				if (yvonne_5522) {
					yvonne_5522.textContent = ines_5400.best?.name || '—'
					yvonne_5522.title = ines_5400.best?.name || ''
				}
				if (yvonne_2456)
					yvonne_2456.textContent = ines_5400.best
						? `${ines_5400.best.percent.toLocaleString('nl-BE', {
								minimumFractionDigits: 1,
								maximumFractionDigits: 1
							})}%`
						: ''
				if (noah_1944) {
					noah_1944.textContent = ines_5400.worst?.name || '—'
					noah_1944.title = ines_5400.worst?.name || ''
				}
				if (jasmine_4744)
					jasmine_4744.textContent = ines_5400.worst
						? `${ines_5400.worst.percent.toLocaleString('nl-BE', {
								minimumFractionDigits: 1,
								maximumFractionDigits: 1
							})}% · ${ines_5400.riskCount} risico`
						: ''
				if (rick_5865)
					rick_5865.textContent = `Berekening op basis van ${ines_5400.subjectCount} vakken · ${ines_5400.passCount} voldoende, ${ines_5400.riskCount} onder 50%.`
			} else if (rick_5865 && ines_5400?.updatedAt) {
				rick_5865.textContent = 'Geen scorepunten gevonden in je Smartschool-resultaten.'
			}
			if (ruben_7784)
				ruben_7784.textContent = jasmine_6141.length
					? `Je hebt ${jasmine_6141.length} ${jasmine_6141.length === 1 ? 'taak' : 'taken'} en ${bas_4297.length} ${bas_4297.length === 1 ? 'favoriet' : 'favorieten'} opgeslagen.`
					: `Je hebt ${bas_4297.length} ${bas_4297.length === 1 ? 'favoriet' : 'favorieten'} opgeslagen. Start een focusblok wanneer je klaar bent.`
			const victor_1873 = isa_9361.querySelector('.summary-action')
			if (victor_1873) victor_1873.textContent = bas_8799.running ? 'Focus pauzeren' : 'Pomodoro starten'
		}
	)
}
let leon_8306 = {
	snake: null,
	tetris: null,
	flappy: null
}
let emma_8826 = 'snake'
let anouk_4866 = null
let maarten_1535 = {
	...thomas_8877
}
let lisa_9642 = null
let jasmine_3268 = {
	...aaron_1873
}
let aaron_7431 = null
let finn_6558 = null
let sam_3046 = null
let seppe_4913 = null
const dylan_5090 = new Set(
	'aap aardbei aarde aardappel acht actie adem adres avontuur afval afwas agenda akker alarm album alleen alles amateur ambulance antwoord appel april arm artikel arts avond baan baard baas badkamer bakker balkon bal band bank bar bars basis batterij bed beek been beer begin beleid bek beker bel berg bericht bes besef bezoek bibliotheek bloem bloed boek boer boven brand brief broer brood brug buik buiten bus cadeau cafe camera camping capaciteit cirkel circus coach code college computer concert contact controle dorp draad droom drukker dun duur duidelijk eend egel eigen eiland eind eis eten eeuw ervaring familie feest fiets figuur film fles fles foto fruit geluid geluk gezicht gezichtshoek gezin glas glimlach goud graan gras grens groep groot grond haar haard haas hagel hand handel hart haven hoofd huis hulp idee ijs ijsbeer ijzer inhoud insect instrument internet januari jas jeugd jeugdjournaal job jong juf jurk kaart kaas kabel kamer kans kapper kast kat keuze kind kip klas klimaat klok knikker knie knop koe kooi kop koffie koffer kleur kleding kleuter klimaatboek klant klauw klei klif klokboek knoop koek koelkast kom konijn kool koolstof koop koord koplamp korst kosten kraan kracht krant krat kring kroon kruid kruis kuil kunst kuur laan laat ladder lade lamp land landschap lang langzaam last later leven leerling lezen licht lichaam liefde lijn lijst limonade links liter lokaal lucht luis maandag maaltijd maan maat maatschappij maand magazine magneet magie markt masker mat matras meer meester meisje melk mens metaal meter methode middag middel mier minuut mobiel moeder morgen mot motor muur museum muziek naam naald nacht natuur neef nest net neus nieuw nieuws niemand niveau noot noord november nummer november ochtend oefening olie oma onder ongeluk ongezond onze oog oom oost opa opening opgave opzet oranjerood orde orgel oorzaak oven overpad paard paars paar pagina pak papier paraplu park pas pasta patroon pauze peer pen persoon pet piano pil piloot pink plaats plaat plaatje plant plein ploeg pluk politie pool poort pot potlood prijs prins probleem product profiel programma project provincie punt puzzel raam radio raket rand rang rapport rat reden regen regels reis rekening rivier robot rots route rug ruimte ruzie sabbat salade salaris schaal schaap schaduw schade schakel schilder school schoen schouder schrijver schuur sein seizoen sekse september server servet sieraad sinaasappel situatie sjabloon slaap slot slim sloot smaak smeer snoep sok solidariteit soep soort speler spel spiegel spijker sport springstof staal stad stal stap stapel station steen stekker stel stem ster stoel stof storm straat strand stroom student stuk stuur suiker supermarkt taal tafel tak tand tas team tegel telefoon tempo tent terug thuis tijd tijger titel tocht tochtgenoot toekomst tomaat toon toren totaal trein trui tuin uitvaart uitleg uur vaas vader val veld venster verlies verhaal verkeer verjaardag verrekijker versie vertrek verleden verpleger vers vis vlieg vogel vogelhuisje voet voedsel voorstelling vraag vrijdag vriend vriendin vrijheid vuur vuurwerk waakzaamheid waarde wagen wak wal water weg wereld wereldoorlog werk wedstrijd west wet wijf wiel wind winkel winter wit woord worm wortel wolk woud yoghurt zaak zaal zaad zacht zak zalm zang zanger zaterdag zeef zeester zeil zeilboot zekerheid zegel zeilwedstrijd zelfbeeld zender zeppelin zee zeven zomer zon zorg zout zuid zuur'.split(
		/\s+/
	)
)
let ruben_4933 = null
let pieter_7232 = {
	snake: 0,
	'flappy-bird': 0,
	tetris: 0,
	2048: 0,
	memory: null
}
let leon_4111 = ''
let emma_7898 = false
let wout_8655 = false
const alex_5251 = () => emma_7898 || wout_8655
let xander_4881 = {
	snake: [],
	'flappy-bird': [],
	tetris: [],
	2048: [],
	memory: []
}
let niels_3124 = {}
let kevin_1678 = false
let koen_7888 = null
function roos_6647(maya_6086, xander_1020) {
	const ines_4621 = document.getElementById(`gp-${maya_6086}-status`)
	if (ines_4621) ines_4621.textContent = xander_1020
}
function yvonne_3890(alex_1884) {
	const zara_5205 = alex_1884.querySelector('#laura_7885')
	const tim_5995 = alex_1884.querySelector('#leon_7943')
	const wout_8991 = alex_1884.querySelector('#lucas_6640')
	const robin_6289 = zara_5205.getContext('2d')
	const bram_7565 = tim_5995.getContext('2d')
	const daan_5886 = wout_8991.getContext('2d')
	if (!robin_6289 || !bram_7565 || !daan_5886) {
		jasmine_5904('De minigames kunnen niet worden geladen in deze browser.')
		return
	}
	finn_4956(alex_1884)
	rick_5299(alex_1884)
	alex_1884.querySelector('#wout_4541').addEventListener('click', () => robin_1426(alex_1884))
	alex_1884.querySelector('#yannick_1168').addEventListener('click', () => max_1071(alex_1884))
	alex_1884.querySelector('#emma_1400').addEventListener('click', () => stijn_4673(alex_1884))
	alex_1884.querySelector('#jelle_3578').addEventListener('click', () => zoe_5467(alex_1884))
	const eli_4394 = alex_1884.querySelector('#luna_7649')
	alex_1884.querySelector('#bas_9453').addEventListener('click', () => {
		if (!kevin_1678 || eli_4394.open) return
		eli_4394.showModal()
		alex_1884.querySelector('#lisa_3880').focus()
	})
	alex_1884.querySelector('#nina_2442').addEventListener('click', () => eli_4394.close())
	eli_4394.addEventListener('click', maarten_5093 => {
		if (maarten_5093.target === eli_4394) eli_4394.close()
	})
	alex_1884.querySelector('#lisa_3880').addEventListener('keydown', emma_3878 => {
		if (emma_3878.key === 'Enter') {
			emma_3878.preventDefault()
			noah_9053(emma_8826, alex_1884)
		}
	})
	alex_1884.querySelector('#lisa_3880').addEventListener('input', () => {
		koen_7888 = null
		alex_1884.querySelector('#bram_3667').value = ''
		alex_1884.querySelector('#jelle_3578').disabled = true
		alex_1884.querySelector('#lars_5396').textContent = 'Druk op Enter om de score van deze speler te laden.'
	})
	alex_1884.querySelector('#bram_3667').addEventListener('keydown', milo_5766 => {
		if (milo_5766.key === 'Enter') {
			milo_5766.preventDefault()
			zoe_5467(alex_1884)
		}
	})
	alex_1884.querySelector('#anouk_2307').addEventListener('click', () => amber_5420(alex_1884))
	alex_1884.querySelector('#maya_1686').addEventListener('keydown', stefan_8181 => {
		if (stefan_8181.key === 'Enter') {
			stefan_8181.preventDefault()
			amber_5420(alex_1884)
		}
	})
	alex_1884.querySelector('#xander_5043').addEventListener('click', bas_8800 => {
		const victor_7644 = bas_8800.target.closest('[data-gp-unban-player]')
		if (victor_7644) lisa_6388(victor_7644.dataset.gpUnbanPlayer, alex_1884)
	})
	alex_1884.querySelectorAll('.gp-game-pick').forEach(sara_8749 => {
		sara_8749.addEventListener('click', () => {
			koen_3998()
			emma_8826 = sara_8749.dataset.gpGame
			alex_1884.querySelectorAll('.gp-game-pick').forEach(eli_9410 => {
				const jules_9274 = eli_9410 === sara_8749
				eli_9410.classList.toggle('active', jules_9274)
				eli_9410.setAttribute('aria-selected', jules_9274 ? 'true' : 'false')
			})
			alex_1884.querySelectorAll('.gp-game-panel').forEach(ben_4272 => {
				ben_4272.classList.toggle('active', ben_4272.dataset.gpGamePanel === emma_8826)
			})
			pieter_4593(emma_8826, alex_1884)
			if (kevin_1678) noah_9053(emma_8826, alex_1884)
		})
	})
	tessa_7974(alex_1884, robin_6289)
	alex_9242(alex_1884, robin_6289)
	laura_4738(alex_1884, daan_5886)
	ruben_1076(alex_1884, daan_5886)
	niels_7664(alex_1884, bram_7565)
	robin_2028(alex_1884)
	robin_8069(alex_1884)
	alex_1884.querySelector('#ruben_9112').addEventListener('click', () => anouk_3654(alex_1884, robin_6289))
	alex_1884.querySelector('#aaron_6847').addEventListener('click', () => tessa_7974(alex_1884, robin_6289))
	alex_1884.querySelector('#eva_6153').addEventListener('click', lars_8409 => {
		const finn_2087 = lars_8409.currentTarget
		const yannick_3717 = alex_1884.querySelector('#willem_3193')
		const olivia_8773 = finn_2087.getAttribute('aria-expanded') === 'true'
		yannick_3717.hidden = olivia_8773
		finn_2087.setAttribute('aria-expanded', olivia_8773 ? 'false' : 'true')
		if (!olivia_8773) yannick_3717.querySelector('input')?.focus()
	})
	alex_1884.querySelectorAll('[data-snake-setting]').forEach(casper_3119 => {
		casper_3119.addEventListener('change', () => ward_7712(alex_1884, robin_6289))
	})
	alex_1884.querySelector('#max_6221').addEventListener('click', () => tessa_9924(alex_1884, daan_5886))
	alex_1884.querySelector('#jelle_8008').addEventListener('click', () => robin_5582(alex_1884, daan_5886))
	alex_1884.querySelector('#yara_4489').addEventListener('click', () => laura_4738(alex_1884, daan_5886))
	alex_1884.querySelector('#lucas_6640').addEventListener('pointerdown', eli_9311 => {
		eli_9311.preventDefault()
		robin_5582(alex_1884, daan_5886)
	})
	alex_1884.querySelector('#stefan_6594').addEventListener('click', sara_7525 => {
		const wout_5251 = sara_7525.currentTarget
		const quinn_1082 = alex_1884.querySelector('#eli_7294')
		const stefan_1648 = wout_5251.getAttribute('aria-expanded') === 'true'
		quinn_1082.hidden = stefan_1648
		wout_5251.setAttribute('aria-expanded', stefan_1648 ? 'false' : 'true')
		if (!stefan_1648) quinn_1082.querySelector('input')?.focus()
	})
	alex_1884.querySelectorAll('[data-flappy-setting]').forEach(sofia_1091 => {
		sofia_1091.addEventListener('change', () => maya_9676(alex_1884, daan_5886))
	})
	alex_1884.querySelector('#bas_2106').addEventListener('click', () => ines_5423(alex_1884, bram_7565))
	alex_1884.querySelector('#aaron_4201').addEventListener('click', () => niels_7664(alex_1884, bram_7565))
	alex_1884.querySelector('#dylan_8596').addEventListener('click', () => robin_2028(alex_1884))
	alex_1884.querySelector('#max_3867').addEventListener('click', () => robin_8069(alex_1884))
	alex_1884.querySelector('#ben_1643').addEventListener('click', maarten_1031 => {
		const emma_9681 = maarten_1031.target.closest('[data-memory-index]')
		if (emma_9681) yara_7280(alex_1884, Number(emma_9681.dataset.memoryIndex))
	})
	alex_1884.querySelectorAll('[data-touch-game] button').forEach(stefan_2550 => {
		stefan_2550.addEventListener('click', () => {
			if (stefan_2550.closest('[data-touch-game="snake"]')) victor_4211(stefan_2550.dataset.dir)
			else if (stefan_2550.closest('[data-touch-game="2048"]')) quinn_1393(stefan_2550.dataset.dir)
		})
	})
	document.addEventListener('keydown', sofia_4980 => dylan_7272(sofia_4980, alex_1884, robin_6289, bram_7565, daan_5886))
}
function jules_4731(luna_6987) {
	const luna_7905 = wout_3254 => {
		const casper_1719 = Number(luna_6987?.[wout_3254])
		return Number.isFinite(casper_1719) && casper_1719 > 0 ? Math.floor(casper_1719) : 0
	}
	const jelle_3769 = Number(luna_6987?.memory)
	return {
		snake: luna_7905('snake'),
		'flappy-bird': luna_7905('flappy-bird'),
		tetris: luna_7905('tetris'),
		2048: luna_7905('2048'),
		memory: Number.isFinite(jelle_3769) && jelle_3769 > 0 ? Math.floor(jelle_3769) : null
	}
}
function finn_4956(noah_1593 = document.getElementById(pieter_5520)) {
	chrome.storage.local.get(
		{
			[quinn_9471]: null
		},
		pieter_7467 => {
			if (chrome.runtime.lastError) return
			pieter_7232 = jules_4731(pieter_7467[quinn_9471])
			eva_2933(noah_1593)
		}
	)
}
function eva_2933(dylan_1098 = document.getElementById(pieter_5520)) {
	if (!dylan_1098) return
	Object.entries(pieter_7232).forEach(([ines_3228, nina_7073]) => {
		const niels_4702 = dylan_1098.querySelector(`[data-gp-record="${ines_3228}"]`)
		if (!niels_4702) return
		if (nina_7073 === null) {
			niels_4702.textContent = 'Nog geen record'
			return
		}
		niels_4702.textContent = `${nina_7073} ${ines_3228 === 'memory' ? 'pogingen' : 'punten'}`
	})
}
function daan_4771(laura_8285, milo_1254) {
	const roos_7465 = Number(milo_1254)
	if (!Object.hasOwn(pieter_7232, laura_8285) || !Number.isFinite(roos_7465) || roos_7465 <= 0) return
	const stefan_4858 = Math.floor(roos_7465)
	const lotte_6301 = pieter_7232[laura_8285]
	const bram_1061 = laura_8285 === 'memory' ? lotte_6301 === null || stefan_4858 < lotte_6301 : stefan_4858 > lotte_6301
	if (!bram_1061) return
	pieter_7232 = {
		...pieter_7232,
		[laura_8285]: stefan_4858
	}
	chrome.storage.local.set({
		[quinn_9471]: pieter_7232
	})
	eva_2933()
}
function max_1265(casper_8160) {
	return typeof casper_8160 === 'string'
		? casper_8160
				.replace(/[\u0000-\u001f\u007f]/g, '')
				.replace(/\s+/g, ' ')
				.trim()
				.slice(0, 20)
		: ''
}
function jasmine_3776(katie_2125) {
	const amber_3820 = ['snake', 'flappy-bird', 'tetris', '2048', 'memory']
	const mila_5913 = {}
	amber_3820.forEach(stijn_1643 => {
		const maarten_1577 = new Map()
		;(Array.isArray(katie_2125?.[stijn_1643]) ? katie_2125[stijn_1643] : []).forEach(leon_9627 => {
			const ward_7023 = max_1265(leon_9627?.name)
			const kevin_6899 = Number(leon_9627?.score)
			if (!ward_7023 || !Number.isFinite(kevin_6899) || kevin_6899 < 0 || (stijn_1643 === 'memory' && kevin_6899 === 0)) return
			const leon_9317 = {
				name: ward_7023,
				score: Math.floor(kevin_6899),
				playedAt: Number.isFinite(leon_9627?.playedAt) ? leon_9627.playedAt : 0,
				userId: typeof leon_9627?.userId === 'string' ? leon_9627.userId : '',
				avatarUrl: typeof leon_9627?.avatarUrl === 'string' && /^https:\/\//.test(leon_9627.avatarUrl) ? leon_9627.avatarUrl : ''
			}
			const roos_8520 = ward_7023.toLocaleLowerCase()
			const ben_7238 = maarten_1577.get(roos_8520)
			const jules_3946 = !ben_7238 || (stijn_1643 === 'memory' ? leon_9317.score < ben_7238.score : leon_9317.score > ben_7238.score)
			if (jules_3946) maarten_1577.set(roos_8520, leon_9317)
		})
		mila_5913[stijn_1643] = [...maarten_1577.values()]
			.sort(
				(stefan_6978, finn_5077) =>
					(stijn_1643 === 'memory' ? stefan_6978.score - finn_5077.score : finn_5077.score - stefan_6978.score) ||
					stefan_6978.name.localeCompare(finn_5077.name, 'nl')
			)
			.slice(0, 10)
	})
	return mila_5913
}
function dylan_8992(lucas_5512, isa_8958 = {}) {
	return new Promise((sofia_7085, bram_8775) => {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: lucas_5512,
				...isa_8958
			},
			maarten_9726 => {
				if (chrome.runtime.lastError) {
					bram_8775(new Error(chrome.runtime.lastError.message))
					return
				}
				if (maarten_9726?.error) {
					bram_8775(new Error(maarten_9726.error))
					return
				}
				sofia_7085(maarten_9726?.data)
			}
		)
	})
}
function zara_8197(victor_3594, max_8357) {
	const luna_2052 = typeof max_8357?.message === 'string' ? max_8357.message : ''
	if (victor_3594 === 'flappy-bird' && /geldige minigame|flappy-bird|constraint/i.test(luna_2052)) {
		return 'Flappy Bird ontbreekt nog in de scoreborddatabase. Voer sql/yalsify-minigame-leaderboards.sql opnieuw uit.'
	}
	return luna_2052 || 'Scorebord niet beschikbaar. Controleer je verbinding.'
}
function pieter_4593(noah_7312 = emma_8826, eli_6194 = document.getElementById(pieter_5520)) {
	if (!Object.hasOwn(xander_4881, noah_7312)) return
	niels_3124[noah_7312] = 'Scorebord laden…'
	yvonne_8686(noah_7312, eli_6194)
	dylan_8992('minigame-leaderboard-get', {
		game: noah_7312
	})
		.then(eva_4734 => {
			xander_4881 = jasmine_3776({
				...xander_4881,
				[noah_7312]: eva_4734
			})
			niels_3124[noah_7312] = ''
			yvonne_8686(noah_7312, eli_6194)
		})
		.catch(sara_3315 => {
			niels_3124[noah_7312] = zara_8197(noah_7312, sara_3315)
			yvonne_8686(noah_7312, eli_6194)
		})
}
async function ward_4261(pieter_1948 = document.getElementById(pieter_5520)) {
	const eli_9831 = pieter_1948?.querySelector('#gp-game-admin')
	const pieter_7968 = pieter_1948?.querySelector('#gp-game-admin-open')
	const niels_7881 = pieter_1948?.querySelector('#gp-game-owner-check')
	if (!eli_9831 || !pieter_7968) return
	eli_9831.hidden = true
	pieter_7968.hidden = true
	if (niels_7881) niels_7881.hidden = true
	try {
		kevin_1678 = (await dylan_8992('minigame-owner-status')) === true
		pieter_7968.hidden = !kevin_1678
		eli_9831.hidden = !kevin_1678
		if (!kevin_1678) return
		if (niels_7881) niels_7881.hidden = true
		await noah_9053(emma_8826, pieter_1948)
	} catch {
		kevin_1678 = false
		if (niels_7881) {
			niels_7881.hidden = false
			niels_7881.textContent = 'Ownerbeheer kon niet worden gecontroleerd. Controleer je verbinding.'
		}
	}
}
async function noah_9053(roos_7826 = emma_8826, daan_8408 = document.getElementById(pieter_5520)) {
	if (!kevin_1678 || !daan_8408) return false
	const alex_2002 = {
		snake: 'Snake',
		'flappy-bird': 'Flappy Bird',
		tetris: 'Tetris',
		2048: '2048',
		memory: 'Memory'
	}
	const lucas_2971 = daan_8408.querySelector('#lars_5396')
	const amber_6720 = daan_8408.querySelector('#anouk_9620')
	const ward_9768 = daan_8408.querySelector('#lisa_3880')
	const koen_8150 = daan_8408.querySelector('#bram_3667')
	const seppe_8878 = daan_8408.querySelector('#jelle_3578')
	const lisa_9877 = daan_8408.querySelector('#xander_5043')
	if (ward_9768 && !ward_9768.value && leon_4111) ward_9768.value = leon_4111
	const katie_7573 = max_1265(ward_9768?.value)
	if (amber_6720) amber_6720.textContent = alex_2002[roos_7826] || 'Minigame'
	if (koen_8150) koen_8150.min = roos_7826 === 'memory' ? '1' : '0'
	if (seppe_8878) seppe_8878.disabled = true
	koen_7888 = null
	if (lucas_2971) lucas_2971.textContent = 'Beheer laden…'
	try {
		const ruben_4217 = await dylan_8992('minigame-owner-tools-get', {
			game: roos_7826,
			name: katie_7573
		})
		if (roos_7826 !== emma_8826 || max_1265(ward_9768?.value) !== katie_7573) {
			return false
		}
		if (koen_8150) {
			koen_8150.value = typeof ruben_4217?.score === 'number' && Number.isSafeInteger(ruben_4217.score) ? String(ruben_4217.score) : ''
		}
		koen_7888 = katie_7573 ? `${roos_7826}:${katie_7573.toLowerCase()}` : null
		if (seppe_8878) seppe_8878.disabled = !katie_7573
		if (lisa_9877) {
			lisa_9877.replaceChildren()
			const dylan_9578 = Array.isArray(ruben_4217?.bans) ? ruben_4217.bans : []
			if (!dylan_9578.length) {
				const koen_2114 = document.createElement('li')
				koen_2114.className = 'gp-leaderboard-empty'
				koen_2114.textContent = 'Geen spelers geblokkeerd.'
				lisa_9877.appendChild(koen_2114)
			} else {
				dylan_9578.forEach(quinn_5906 => {
					const vera_1533 = max_1265(quinn_5906?.name)
					if (!vera_1533) return
					const finn_6167 = document.createElement('li')
					finn_6167.className = 'gp-game-admin-ban'
					const xander_4365 = document.createElement('span')
					xander_4365.textContent = vera_1533
					const luna_1147 = document.createElement('button')
					luna_1147.type = 'button'
					luna_1147.textContent = 'Deblokkeren'
					luna_1147.dataset.gpUnbanPlayer = vera_1533
					finn_6167.append(xander_4365, luna_1147)
					lisa_9877.appendChild(finn_6167)
				})
			}
		}
		if (lucas_2971) {
			lucas_2971.textContent = katie_7573 ? `Score van ${katie_7573} klaar om aan te passen.` : 'Vul een spelersnaam in om diens score aan te passen.'
		}
		return true
	} catch (stefan_2655) {
		if (lucas_2971 && roos_7826 === emma_8826 && max_1265(ward_9768?.value) === katie_7573) {
			lucas_2971.textContent = stefan_2655.message || 'Minigamebeheer laden is niet gelukt.'
		}
		return false
	}
}
async function max_8659(eva_6966) {
	try {
		const ward_9680 = await dylan_8992('status')
		if (ward_9680?.signedIn) {
			const isa_7544 = String(ward_9680.user?.email || '').split('@')[0]
			leon_4111 = max_1265(ward_9680.nickname || isa_7544) || 'Speler'
			emma_7898 = true
			wout_8655 = false
		} else {
			emma_7898 = false
			leon_4111 = ''
		}
	} catch {
		emma_7898 = false
		leon_4111 = ''
	}
	laura_3131(eva_6966)
	pieter_4593(emma_8826, eva_6966)
	ward_4261(eva_6966)
}
function rick_5299(mila_3151 = document.getElementById(pieter_5520)) {
	void max_8659(mila_3151)
}
function laura_3131(noah_7339 = document.getElementById(pieter_5520)) {
	if (!noah_7339) return
	const tessa_2114 = !alex_5251()
	const stijn_3535 = noah_7339.querySelector('#zara_5886')
	if (stijn_3535) stijn_3535.hidden = !tessa_2114
	const willem_4064 = noah_7339.querySelector('#victor_2477')
	if (willem_4064) willem_4064.hidden = tessa_2114
	const anouk_4244 = noah_7339.querySelector('#lars_9779')
	if (anouk_4244) {
		anouk_4244.textContent = emma_7898 ? `Ingelogd als ${leon_4111}` : 'Offline spelen · geen scorebord'
	}
	const jules_3202 = noah_7339.querySelector('#max_7903')
	if (jules_3202 && !tessa_2114) jules_3202.textContent = ''
}
function stijn_4673(eli_4014 = document.getElementById(pieter_5520)) {
	if (!eli_4014) return
	const tessa_6916 = eli_4014.querySelector('#zara_5886')
	const finn_2790 = eli_4014.querySelector('#max_7903')
	if (finn_2790) finn_2790.textContent = 'Kies hoe je wilt spelen.'
	if (tessa_6916) tessa_6916.hidden = false
	eli_4014.querySelector('#wout_4541')?.focus()
}
async function robin_1426(milo_2634 = document.getElementById(pieter_5520)) {
	const lisa_7402 = milo_2634?.querySelector('#gp-game-player-status')
	const zoe_7184 = milo_2634?.querySelector('#gp-game-google-login')
	if (zoe_7184) zoe_7184.disabled = true
	if (lisa_7402) lisa_7402.textContent = 'Google-venster openen…'
	try {
		await dylan_8992('google-login')
		await max_8659(milo_2634)
		if (!emma_7898 && lisa_7402) lisa_7402.textContent = 'Inloggen is niet gelukt. Probeer het opnieuw.'
		else milo_2634?.querySelector('#gp-snake-start')?.focus()
	} catch (zara_3827) {
		if (lisa_7402) lisa_7402.textContent = zara_3827?.message || 'Inloggen met Google is niet gelukt.'
	} finally {
		if (zoe_7184) zoe_7184.disabled = false
	}
}
function max_1071(lars_3059 = document.getElementById(pieter_5520)) {
	wout_8655 = true
	emma_7898 = false
	leon_4111 = ''
	laura_3131(lars_3059)
	lars_3059?.querySelector('#gp-snake-start')?.focus()
}
async function zoe_5467(max_7062 = document.getElementById(pieter_5520)) {
	const pieter_9721 = max_7062?.querySelector('#gp-game-admin-target-name')
	const yannick_9401 = max_7062?.querySelector('#gp-game-admin-score')
	const eli_4170 = max_7062?.querySelector('#gp-game-admin-status')
	const eva_7252 = max_1265(pieter_9721?.value)
	if (!eva_7252) {
		if (eli_4170) eli_4170.textContent = 'Vul de spelersnaam in waarvan je de score wilt aanpassen.'
		pieter_9721?.focus()
		return
	}
	if (koen_7888 !== `${emma_8826}:${eva_7252.toLowerCase()}`) {
		if (eli_4170) eli_4170.textContent = 'Druk op Enter om eerst de score van deze speler te laden.'
		pieter_9721?.focus()
		return
	}
	if (!yannick_9401?.value.trim()) {
		if (eli_4170) eli_4170.textContent = 'Vul een geldige score in.'
		return
	}
	const mila_3435 = Number(yannick_9401.value)
	if (!Number.isSafeInteger(mila_3435) || mila_3435 < 0 || mila_3435 > 1000000000 || (emma_8826 === 'memory' && mila_3435 === 0)) {
		if (eli_4170) eli_4170.textContent = 'De score is ongeldig.'
		return
	}
	if (eli_4170) eli_4170.textContent = 'Score opslaan…'
	try {
		await dylan_8992('minigame-owner-score-set', {
			game: emma_8826,
			name: eva_7252,
			score: mila_3435
		})
		pieter_4593(emma_8826, max_7062)
		if ((await noah_9053(emma_8826, max_7062)) && eli_4170) eli_4170.textContent = `De score van ${eva_7252} is bijgewerkt.`
	} catch (willem_5722) {
		if (eli_4170) eli_4170.textContent = willem_5722.message || 'Je score aanpassen is niet gelukt.'
	}
}
async function amber_5420(seppe_2646 = document.getElementById(pieter_5520)) {
	const ruben_4962 = seppe_2646?.querySelector('#gp-game-admin-ban-name')
	const noah_2882 = seppe_2646?.querySelector('#gp-game-admin-status')
	const koen_5962 = max_1265(ruben_4962?.value)
	if (!koen_5962) {
		if (noah_2882) noah_2882.textContent = 'Vul de spelersnaam in die je wilt blokkeren.'
		ruben_4962?.focus()
		return
	}
	if (noah_2882) noah_2882.textContent = 'Speler blokkeren…'
	try {
		await dylan_8992('minigame-owner-ban-player', {
			name: koen_5962
		})
		if (ruben_4962) ruben_4962.value = ''
		pieter_4593(emma_8826, seppe_2646)
		if ((await noah_9053(emma_8826, seppe_2646)) && noah_2882) noah_2882.textContent = `${koen_5962} is geblokkeerd voor alle minigames.`
	} catch (maya_4708) {
		if (noah_2882) noah_2882.textContent = maya_4708.message || 'Speler blokkeren is niet gelukt.'
	}
}
async function lisa_6388(bram_2555, zara_6233 = document.getElementById(pieter_5520)) {
	const lars_9431 = zara_6233?.querySelector('#gp-game-admin-status')
	if (lars_9431) lars_9431.textContent = 'Speler deblokkeren…'
	try {
		await dylan_8992('minigame-owner-unban-player', {
			name: bram_2555
		})
		if ((await noah_9053(emma_8826, zara_6233)) && lars_9431) lars_9431.textContent = `${bram_2555} is gedeblokkeerd.`
	} catch (katie_8304) {
		if (lars_9431) lars_9431.textContent = katie_8304.message || 'Speler deblokkeren is niet gelukt.'
	}
}
function sofia_4508(ruben_7924 = document.getElementById(pieter_5520)) {
	if (alex_5251()) return true
	const yvonne_3530 = ruben_7924?.querySelector('#gp-game-player-status')
	if (yvonne_3530) yvonne_3530.textContent = 'Log eerst in met Google of kies offline spelen.'
	stijn_4673(ruben_7924)
	return false
}
function yvonne_8686(aaron_7924 = emma_8826, alex_7765 = document.getElementById(pieter_5520)) {
	if (!alex_7765) return
	if (aaron_7924 !== emma_8826) return
	const hans_9846 = alex_7765.querySelector('#rick_3799')
	const lars_8494 = alex_7765.querySelector('#laura_9972')
	if (!lars_8494) return
	const noah_2998 = {
		snake: 'Snake',
		'flappy-bird': 'Flappy Bird',
		tetris: 'Tetris',
		2048: '2048',
		memory: 'Memory'
	}
	if (hans_9846) hans_9846.textContent = noah_2998[aaron_7924] || 'Minigame'
	lars_8494.replaceChildren()
	if (niels_3124[aaron_7924]) {
		const quinn_5849 = document.createElement('li')
		quinn_5849.className = 'gp-leaderboard-empty'
		quinn_5849.textContent = niels_3124[aaron_7924]
		lars_8494.appendChild(quinn_5849)
		return
	}
	const eva_2343 = (xander_4881[aaron_7924] || []).slice(0, 10)
	if (!eva_2343.length) {
		const ward_9188 = document.createElement('li')
		ward_9188.className = 'gp-leaderboard-empty'
		ward_9188.textContent = 'Nog geen scores. Speel een ronde om op het scorebord te komen.'
		lars_8494.appendChild(ward_9188)
		return
	}
	eva_2343.forEach((ben_4514, max_8666) => {
		const max_1832 = document.createElement('li')
		max_1832.className = 'gp-leaderboard-row'
		const amber_6309 = document.createElement('span')
		amber_6309.className = 'gp-leaderboard-rank'
		amber_6309.textContent = `${max_8666 + 1}.`
		const ruben_6609 = ben_3602(ben_4514)
		const hans_3285 = document.createElement(ben_4514.userId ? 'button' : 'span')
		hans_3285.className = 'gp-leaderboard-name'
		hans_3285.textContent = ben_4514.name
		if (ben_4514.userId) {
			hans_3285.type = 'button'
			hans_3285.title = 'Profiel bekijken'
			hans_3285.addEventListener('click', () => zoe_6428(ben_4514, alex_7765))
		}
		const aaron_3701 = document.createElement('strong')
		aaron_3701.className = 'gp-leaderboard-score'
		aaron_3701.textContent = `${ben_4514.score} ${aaron_7924 === 'memory' ? 'pogingen' : 'punten'}`
		max_1832.append(amber_6309, ruben_6609, hans_3285, aaron_3701)
		lars_8494.appendChild(max_1832)
	})
}
function ben_3602(yara_3598) {
	const fleur_4403 = document.createElement('span')
	fleur_4403.className = 'gp-lb-avatar'
	fleur_4403.textContent = (yara_3598.name || '?').slice(0, 2).toUpperCase()
	if (yara_3598.avatarUrl) {
		const jules_7872 = document.createElement('img')
		jules_7872.className = 'gp-lb-avatar'
		jules_7872.alt = ''
		jules_7872.src = yara_3598.avatarUrl
		jules_7872.addEventListener('error', () => jules_7872.replaceWith(fleur_4403))
		return jules_7872
	}
	return fleur_4403
}
async function zoe_6428(tessa_9409, tim_5760 = document.getElementById(pieter_5520)) {
	const xander_9988 = tim_5760?.querySelector('#gp-panel-games')
	if (!xander_9988 || !tessa_9409?.userId) return
	xander_9988.querySelector('.gp-lb-profile-back')?.remove()
	const anouk_1447 = document.createElement('div')
	anouk_1447.className = 'gp-lb-profile-back'
	const jelle_7276 = document.createElement('div')
	jelle_7276.className = 'gp-lb-profile'
	jelle_7276.setAttribute('role', 'dialog')
	jelle_7276.setAttribute('aria-label', `Profiel van ${tessa_9409.name}`)
	const sam_8998 = document.createElement('div')
	sam_8998.className = 'gp-lb-profile-top'
	const ines_5817 = document.createElement('div')
	const wout_2397 = document.createElement('h4')
	wout_2397.textContent = tessa_9409.name
	ines_5817.append(wout_2397)
	sam_8998.append(ben_3602(tessa_9409), ines_5817)
	const willem_5186 = document.createElement('p')
	jelle_7276.append(sam_8998, willem_5186)
	const lotte_9355 = document.createElement('div')
	lotte_9355.className = 'gp-lb-profile-actions'
	const aaron_9795 = document.createElement('button')
	aaron_9795.type = 'button'
	aaron_9795.className = 'gp-game-btn'
	aaron_9795.textContent = 'Sluiten'
	lotte_9355.append(aaron_9795)
	jelle_7276.append(lotte_9355)
	anouk_1447.append(jelle_7276)
	xander_9988.style.position = xander_9988.style.position || 'relative'
	xander_9988.append(anouk_1447)
	const ruben_4697 = () => anouk_1447.remove()
	aaron_9795.addEventListener('click', ruben_4697)
	anouk_1447.addEventListener('click', sara_4606 => {
		if (sara_4606.target === anouk_1447) ruben_4697()
	})
	aaron_9795.focus()
	if (!emma_7898) {
		willem_5186.textContent = 'Log in met Google om profielen te bekijken.'
		return
	}
	willem_5186.textContent = 'Profiel laden…'
	try {
		const hans_9304 = await dylan_8992('profile-get', {
			userId: tessa_9409.userId
		})
		willem_5186.textContent = ''
		const leon_8532 = String(hans_9304?.status || '').trim()
		const jules_5635 = String(hans_9304?.bio || '').trim()
		if (hans_9304?.avatar_url && !tessa_9409.avatarUrl)
			sam_8998.replaceChild(
				ben_3602({
					...tessa_9409,
					avatarUrl: hans_9304.avatar_url
				}),
				sam_8998.firstChild
			)
		const noah_4925 = document.createElement('div')
		noah_4925.className = 'gp-lb-badges'
		if (hans_9304?.is_owner)
			noah_4925.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Owner'
				})
			)
		if (hans_9304?.is_admin)
			noah_4925.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Admin'
				})
			)
		if (hans_9304?.is_moderator)
			noah_4925.append(
				Object.assign(document.createElement('span'), {
					textContent: 'Mod'
				})
			)
		;(Array.isArray(hans_9304?.roles) ? hans_9304.roles : []).forEach(jules_3761 => {
			noah_4925.append(
				Object.assign(document.createElement('span'), {
					textContent: String(jules_3761?.badge_label || jules_3761?.name || '')
				})
			)
		})
		if (noah_4925.childElementCount) ines_5817.append(noah_4925)
		willem_5186.textContent = [leon_8532, jules_5635].filter(Boolean).join('\n\n') || 'Dit account heeft nog geen profieltekst.'
	} catch (sam_9831) {
		willem_5186.textContent = sam_9831?.message || 'Het profiel kon niet worden geladen.'
	}
}
async function bram_8031(mila_4837, casper_1229) {
	const eva_4689 = new Set(['snake', 'flappy-bird', 'tetris', '2048', 'memory'])
	const maya_1908 = Number(casper_1229)
	if (!emma_7898 || !leon_4111 || !eva_4689.has(mila_4837) || !Number.isFinite(maya_1908) || maya_1908 < 0) return
	if (mila_4837 === 'memory' && maya_1908 === 0) return
	niels_3124[mila_4837] = 'Score versturen…'
	yvonne_8686(mila_4837)
	try {
		const thomas_6833 = await dylan_8992('minigame-leaderboard-submit', {
			game: mila_4837,
			name: leon_4111,
			score: Math.floor(maya_1908)
		})
		xander_4881 = jasmine_3776({
			...xander_4881,
			[mila_4837]: thomas_6833
		})
		niels_3124[mila_4837] = ''
	} catch (casper_5243) {
		niels_3124[mila_4837] = zara_8197(mila_4837, casper_5243)
	}
	yvonne_8686(mila_4837)
}
const dylan_2373 = 'https://codevictorini.github.io/yalsifyweb/theme.html'
function sofia_9434(sofia_1942) {
	const luna_7434 = JSON.stringify({
		v: 1,
		n: sofia_1942.navigation,
		b: sofia_1942.background,
		f: sofia_1942.font
	})
	const wout_8453 = new TextEncoder().encode(luna_7434)
	let luna_8123 = ''
	wout_8453.forEach(leon_4259 => (luna_8123 += String.fromCharCode(leon_4259)))
	return 'YTH1-' + btoa(luna_8123).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
function tim_7379(yannick_6842) {
	const luna_7819 = String(yannick_6842 || '').match(/YTH1-([A-Za-z0-9_-]+)/)
	if (!luna_7819) throw new Error('Dit is geen geldige themalink.')
	const emma_9002 = luna_7819[1].replace(/-/g, '+').replace(/_/g, '/')
	let xander_3561
	try {
		const lotte_5292 = atob(emma_9002.padEnd(Math.ceil(emma_9002.length / 4) * 4, '='))
		xander_3561 = JSON.parse(new TextDecoder().decode(Uint8Array.from(lotte_5292, emma_5965 => emma_5965.charCodeAt(0))))
	} catch {
		throw new Error('Deze themalink kon niet worden gelezen.')
	}
	const ben_8425 = ['system', ...Object.keys(bram_6061)]
	if (
		!xander_3561 ||
		xander_3561.v !== 1 ||
		!/^#[0-9a-f]{6}$/i.test(xander_3561.n) ||
		!/^#[0-9a-f]{6}$/i.test(xander_3561.b) ||
		!ben_8425.includes(xander_3561.f)
	)
		throw new Error('Deze themalink wordt niet ondersteund.')
	return {
		navigation: xander_3561.n.toLowerCase(),
		background: xander_3561.b.toLowerCase(),
		font: xander_3561.f
	}
}
function koen_9988(casper_8270) {
	const max_7495 = casper_8270.querySelector('#emma_8237')
	const robin_6793 = (olivia_4300, maarten_3364 = false) => {
		if (!max_7495) return
		max_7495.textContent = olivia_4300
		max_7495.style.color = maarten_3364 ? '#a52d38' : ''
	}
	casper_8270.querySelector('#roos_9117')?.addEventListener('click', async () => {
		const laura_3118 = `${dylan_2373}#${sofia_9434({
			navigation: casper_8270.querySelector('#anouk_7344').value,
			background: casper_8270.querySelector('#vera_5562').value,
			font: casper_8270.querySelector('#fleur_7819').value
		})}`
		try {
			await navigator.clipboard.writeText(laura_3118)
			robin_6793('Themalink gekopieerd. Stuur hem naar een klasgenoot.')
		} catch {
			const yvonne_4892 = casper_8270.querySelector('#vera_7839')
			yvonne_4892.value = laura_3118
			yvonne_4892.select()
			robin_6793('Kopieer de link met Ctrl+C.')
		}
	})
	casper_8270.querySelector('#eli_7738')?.addEventListener('click', () => {
		try {
			const sam_3359 = tim_7379(casper_8270.querySelector('#vera_7839').value)
			casper_8270.querySelector('#anouk_7344').value = sam_3359.navigation
			casper_8270.querySelector('#vera_5562').value = sam_3359.background
			casper_8270.querySelector('#fleur_7819').value = sam_3359.font
			casper_8270.querySelector('#anouk_7344').dispatchEvent(
				new Event('input', {
					bubbles: true
				})
			)
			casper_8270.querySelector('#fleur_7819').dispatchEvent(
				new Event('change', {
					bubbles: true
				})
			)
			jelle_7737()
			casper_8270.querySelector('#vera_7839').value = ''
			robin_6793('Thema toegepast. Klik op Opslaan om het te bewaren.')
		} catch (lucas_1197) {
			robin_6793(lucas_1197.message, true)
		}
	})
}
function casper_9122(ruben_3495) {
	koen_9988(ruben_3495)
	const ruben_9422 = () => {
		const zoe_8705 = ruben_3495.querySelector('#anouk_7344')?.value?.toLowerCase()
		const luna_9069 = ruben_3495.querySelector('#vera_5562')?.value?.toLowerCase()
		const alex_2554 = ruben_3495.querySelector('#fleur_7819')?.value
		ruben_3495.querySelectorAll('[data-gp-theme]').forEach(katie_5247 => {
			const amber_6733 = sam_2449.find(casper_3360 => casper_3360.id === katie_5247.dataset.gpTheme)
			katie_5247.setAttribute(
				'aria-pressed',
				String(Boolean(amber_6733 && amber_6733.navigation === zoe_8705 && amber_6733.background === luna_9069 && amber_6733.font === alex_2554))
			)
		})
	}
	ruben_3495.querySelectorAll('[data-gp-theme]').forEach(amber_6201 =>
		amber_6201.addEventListener('click', () => {
			const sara_3582 = sam_2449.find(bram_5354 => bram_5354.id === amber_6201.dataset.gpTheme)
			if (!sara_3582) return
			ruben_3495.querySelector('#anouk_7344').value = sara_3582.navigation
			ruben_3495.querySelector('#vera_5562').value = sara_3582.background
			ruben_3495.querySelector('#fleur_7819').value = sara_3582.font
			jelle_7737()
			ruben_9422()
		})
	)
	;['#gp-nav-color', '#gp-page-color', '#gp-font-family'].forEach(vera_3315 => ruben_3495.querySelector(vera_3315)?.addEventListener('input', ruben_9422))
	ruben_3495.querySelector('#fleur_7819')?.addEventListener('change', ruben_9422)
	ruben_9422()
	dylan_8992('profile-themes-get')
		.then(robin_5153 => {
			if (!Array.isArray(robin_5153)) return
			const mila_2106 = robin_5153.filter(
				nina_6519 =>
					nina_6519 &&
					typeof nina_6519.id === 'string' &&
					/^[a-z0-9-]{1,80}$/.test(nina_6519.id) &&
					typeof nina_6519.name === 'string' &&
					nina_6519.name.trim().length > 0 &&
					/^#[0-9a-f]{6}$/i.test(nina_6519.navigation) &&
					/^#[0-9a-f]{6}$/i.test(nina_6519.background) &&
					['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace'].includes(nina_6519.font)
			)
			if (!mila_2106.length) return
			sam_2449 = mila_2106
			const aaron_4438 = ruben_3495.querySelector('.gp-theme-grid')
			aaron_4438.replaceChildren()
			mila_2106.forEach(yara_4452 => {
				const pieter_1910 = document.createElement('button')
				pieter_1910.className = 'gp-theme-option'
				pieter_1910.type = 'button'
				pieter_1910.dataset.gpTheme = yara_4452.id
				pieter_1910.disabled = anouk_3231()
				pieter_1910.setAttribute('aria-pressed', 'false')
				const roos_5216 = document.createElement('span')
				roos_5216.className = 'gp-theme-swatches'
				roos_5216.setAttribute('aria-hidden', 'true')
				;[yara_4452.navigation, yara_4452.background].forEach(yara_4089 => {
					const kevin_1089 = document.createElement('span')
					kevin_1089.className = 'gp-theme-swatch'
					kevin_1089.style.backgroundColor = yara_4089
					roos_5216.appendChild(kevin_1089)
				})
				const daan_1959 = document.createElement('span')
				daan_1959.textContent = yara_4452.name
				pieter_1910.append(roos_5216, daan_1959)
				pieter_1910.addEventListener('click', () => {
					ruben_3495.querySelector('#anouk_7344').value = yara_4452.navigation
					ruben_3495.querySelector('#vera_5562').value = yara_4452.background
					ruben_3495.querySelector('#fleur_7819').value = yara_4452.font
					jelle_7737()
					ruben_9422()
				})
				aaron_4438.appendChild(pieter_1910)
			})
			ruben_9422()
		})
		.catch(() => {})
}
function koen_3998() {
	for (const lars_5328 of Object.keys(leon_8306)) {
		clearInterval(leon_8306[lars_5328])
		leon_8306[lars_5328] = null
	}
	if (ruben_4933?.running) {
		ruben_4933.running = false
		zoe_2631(false, `Gepauzeerd · ${ruben_4933.words.length} woorden in de ketting.`)
		document.getElementById('hans_1703').textContent = 'Verdergaan'
	}
	if (anouk_4866?.running) {
		anouk_4866.running = false
		document.getElementById('ruben_9112').textContent = 'Verdergaan'
		roos_6647('snake', `Gepauzeerd · Score: ${anouk_4866.score}`)
	}
	if (aaron_7431?.running) {
		aaron_7431.running = false
		document.getElementById('bas_2106').textContent = 'Verdergaan'
		roos_6647('tetris', `Gepauzeerd · Score: ${aaron_7431.score}`)
	}
	if (lisa_9642?.running) {
		lisa_9642.running = false
		document.getElementById('max_6221').textContent = 'Verdergaan'
		roos_6647('flappy', `Gepauzeerd · Score: ${lisa_9642.score}`)
	}
}
function dylan_7272(lars_2853, niels_1048, max_4508, ines_4364, lisa_4931) {
	if (!alex_5251() || !niels_1048.classList.contains('gp-open') || !niels_1048.querySelector('#jules_5005').classList.contains('gp-show')) return
	if (lars_2853.target instanceof HTMLInputElement || lars_2853.target instanceof HTMLTextAreaElement) return
	if (emma_8826 === 'snake') {
		const maya_3450 = {
			ArrowUp: 'up',
			ArrowDown: 'down',
			ArrowLeft: 'left',
			ArrowRight: 'right'
		}
		if (maya_3450[lars_2853.key]) {
			lars_2853.preventDefault()
			victor_4211(maya_3450[lars_2853.key])
		}
	} else if (emma_8826 === 'tetris') {
		if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' '].includes(lars_2853.key)) lars_2853.preventDefault()
		if (lars_2853.key === 'ArrowLeft') eli_3849(niels_1048, ines_4364, -1, 0)
		else if (lars_2853.key === 'ArrowRight') eli_3849(niels_1048, ines_4364, 1, 0)
		else if (lars_2853.key === 'ArrowDown') eli_3849(niels_1048, ines_4364, 0, 1)
		else if (lars_2853.key === 'ArrowUp') luna_9163(niels_1048, ines_4364)
		else if (lars_2853.key === ' ') lotte_1522(niels_1048, ines_4364)
	} else if (emma_8826 === '2048') {
		const quinn_5647 = {
			ArrowUp: 'up',
			ArrowDown: 'down',
			ArrowLeft: 'left',
			ArrowRight: 'right'
		}
		if (quinn_5647[lars_2853.key]) {
			lars_2853.preventDefault()
			quinn_1393(quinn_5647[lars_2853.key])
		}
	} else if (emma_8826 === 'flappy-bird' && ['ArrowUp', ' '].includes(lars_2853.key)) {
		lars_2853.preventDefault()
		robin_5582(niels_1048, lisa_4931)
	}
}
function robin_2028(nina_2815) {
	finn_6558 = {
		board: Array(16).fill(0),
		score: 0,
		ended: false
	}
	sara_8057()
	sara_8057()
	casper_7906(nina_2815)
}
function sara_8057() {
	if (!finn_6558) return
	const zoe_7641 = finn_6558.board.map((kevin_1327, nina_1353) => (kevin_1327 === 0 ? nina_1353 : -1)).filter(victor_4704 => victor_4704 >= 0)
	if (!zoe_7641.length) return
	const noah_3908 = zoe_7641[Math.floor(Math.random() * zoe_7641.length)]
	finn_6558.board[noah_3908] = Math.random() < 0.9 ? 2 : 4
}
function casper_7906(nina_7296, roos_1499 = '') {
	const lotte_4970 = nina_7296.querySelector('#zoe_9165')
	if (!lotte_4970 || !finn_6558) return
	lotte_4970.replaceChildren(
		...finn_6558.board.map(yannick_4246 => {
			const pieter_7680 = document.createElement('div')
			pieter_7680.className = 'gp-2048-tile'
			pieter_7680.dataset.value = String(yannick_4246)
			pieter_7680.setAttribute('role', 'gridcell')
			pieter_7680.textContent = yannick_4246 ? String(yannick_4246) : '·'
			pieter_7680.setAttribute('aria-label', yannick_4246 ? String(yannick_4246) : 'Leeg')
			return pieter_7680
		})
	)
	const yvonne_9928 = nina_7296.querySelector('#bas_7511')
	const yvonne_2058 = finn_6558.board.includes(2048)
	if (yvonne_9928)
		yvonne_9928.textContent = `${roos_1499 || (finn_6558.ended ? 'Geen zetten meer' : yvonne_2058 ? '2048 bereikt!' : 'Score: ' + finn_6558.score)}${roos_1499 || finn_6558.ended || yvonne_2058 ? ` · Score: ${finn_6558.score}` : ''}`
}
function quinn_1393(sam_8290) {
	const vera_8044 = finn_6558
	if (!vera_8044 || vera_8044.ended || !sofia_4508()) return
	const sofia_4486 = document.getElementById(pieter_5520)
	const tim_2286 = [...vera_8044.board]
	const eva_9368 = []
	for (let ruben_9028 = 0; ruben_9028 < 4; ruben_9028++) {
		const lisa_2216 = []
		for (let laura_8773 = 0; laura_8773 < 4; laura_8773++) {
			if (sam_8290 === 'left') lisa_2216.push(ruben_9028 * 4 + laura_8773)
			else if (sam_8290 === 'right') lisa_2216.push(ruben_9028 * 4 + (3 - laura_8773))
			else if (sam_8290 === 'up') lisa_2216.push(laura_8773 * 4 + ruben_9028)
			else lisa_2216.push((3 - laura_8773) * 4 + ruben_9028)
		}
		eva_9368.push(lisa_2216)
	}
	for (const eva_8987 of eva_9368) {
		const stefan_5859 = eva_8987.map(roos_4677 => vera_8044.board[roos_4677]).filter(Boolean)
		const sofia_4194 = []
		for (let stefan_4116 = 0; stefan_4116 < stefan_5859.length; stefan_4116++) {
			if (stefan_5859[stefan_4116] === stefan_5859[stefan_4116 + 1]) {
				const victor_1789 = stefan_5859[stefan_4116] * 2
				sofia_4194.push(victor_1789)
				vera_8044.score += victor_1789
				stefan_4116++
			} else sofia_4194.push(stefan_5859[stefan_4116])
		}
		while (sofia_4194.length < 4) sofia_4194.push(0)
		eva_8987.forEach((eli_9853, lotte_2145) => {
			vera_8044.board[eli_9853] = sofia_4194[lotte_2145]
		})
	}
	if (vera_8044.board.every((eli_8645, bram_8524) => eli_8645 === tim_2286[bram_8524])) return
	sara_8057()
	vera_8044.ended = !ines_3712()
	if (vera_8044.ended) {
		daan_4771('2048', vera_8044.score)
		bram_8031('2048', vera_8044.score)
	}
	if (sofia_4486) casper_7906(sofia_4486)
}
function ines_3712() {
	const finn_5393 = finn_6558?.board || []
	if (finn_5393.includes(0)) return true
	for (let willem_3877 = 0; willem_3877 < 4; willem_3877++)
		for (let tessa_2657 = 0; tessa_2657 < 4; tessa_2657++) {
			const ruben_7247 = willem_3877 * 4 + tessa_2657
			if (tessa_2657 < 3 && finn_5393[ruben_7247] === finn_5393[ruben_7247 + 1]) return true
			if (willem_3877 < 3 && finn_5393[ruben_7247] === finn_5393[ruben_7247 + 4]) return true
		}
	return false
}
const bas_2536 = ['📘', '✏️', '🎒', '📐', '🔔', '🚌', '🧮', '⭐']
function robin_8069(yara_2650) {
	window.clearTimeout(seppe_4913)
	const luna_6976 = [...bas_2536, ...bas_2536]
	for (let thomas_1218 = luna_6976.length - 1; thomas_1218 > 0; thomas_1218--) {
		const seppe_1752 = Math.floor(Math.random() * (thomas_1218 + 1))
		;[luna_6976[thomas_1218], luna_6976[seppe_1752]] = [luna_6976[seppe_1752], luna_6976[thomas_1218]]
	}
	sam_3046 = {
		deck: luna_6976,
		open: [],
		matched: new Set(),
		turns: 0,
		locked: false,
		done: false
	}
	niels_5753(yara_2650)
}
function niels_5753(alex_7055, jasmine_7310 = -1) {
	const zoe_4063 = alex_7055.querySelector('#ben_1643')
	if (!zoe_4063 || !sam_3046) return
	zoe_4063.replaceChildren(
		...sam_3046.deck.map((thomas_7452, niels_4438) => {
			const niels_3034 = sam_3046.open.includes(niels_4438) || sam_3046.matched.has(niels_4438)
			const lars_5241 = document.createElement('button')
			lars_5241.type = 'button'
			lars_5241.className = `gp-memory-card${niels_3034 ? ' is-open' : ''}${sam_3046.matched.has(niels_4438) ? ' is-matched' : ''}`
			lars_5241.dataset.memoryIndex = String(niels_4438)
			lars_5241.setAttribute('role', 'gridcell')
			lars_5241.textContent = niels_3034 ? thomas_7452 : '?'
			lars_5241.setAttribute('aria-label', niels_3034 ? `Kaart ${niels_4438 + 1}: ${thomas_7452}` : `Kaart ${niels_4438 + 1}, verborgen`)
			lars_5241.disabled = sam_3046.matched.has(niels_4438) || sam_3046.locked
			return lars_5241
		})
	)
	const roos_7835 = alex_7055.querySelector('#emma_1182')
	if (sam_3046.done) {
		daan_4771('memory', sam_3046.turns)
		bram_8031('memory', sam_3046.turns)
	}
	if (roos_7835)
		roos_7835.textContent = sam_3046.done
			? `Alle paren gevonden in ${sam_3046.turns} pogingen.`
			: `Pogingen: ${sam_3046.turns} · Paren: ${sam_3046.matched.size / 2}/${bas_2536.length}`
	if (jasmine_7310 >= 0)
		zoe_4063.querySelector(`[data-memory-index="${jasmine_7310}"]`)?.focus({
			preventScroll: true
		})
}
function yara_7280(nina_3477, katie_9482) {
	if (!sofia_4508(nina_3477)) return
	const vera_4488 = sam_3046
	if (!vera_4488 || vera_4488.locked || vera_4488.done || vera_4488.matched.has(katie_9482) || vera_4488.open.includes(katie_9482)) return
	vera_4488.open.push(katie_9482)
	if (vera_4488.open.length === 2) {
		vera_4488.turns++
		const [lisa_5749, bas_9926] = vera_4488.open
		if (vera_4488.deck[lisa_5749] === vera_4488.deck[bas_9926]) {
			vera_4488.matched.add(lisa_5749)
			vera_4488.matched.add(bas_9926)
			vera_4488.open = []
			vera_4488.done = vera_4488.matched.size === vera_4488.deck.length
		} else {
			vera_4488.locked = true
			niels_5753(nina_3477, katie_9482)
			seppe_4913 = window.setTimeout(() => {
				vera_4488.open = []
				vera_4488.locked = false
				niels_5753(nina_3477, lisa_5749)
			}, 700)
			return
		}
	}
	niels_5753(nina_3477, katie_9482)
}
function vera_9524(finn_7014) {
	const mila_1513 = niels_7187 =>
		typeof finn_7014?.[niels_7187] === 'string' && /^#[\da-f]{6}$/i.test(finn_7014[niels_7187])
			? finn_7014[niels_7187].toLowerCase()
			: thomas_8877[niels_7187]
	const olivia_3627 = Number(finn_7014?.speed)
	const dylan_3415 = Number(finn_7014?.gridSize)
	return {
		snakeColor: mila_1513('snakeColor'),
		foodColor: mila_1513('foodColor'),
		boardColor: mila_1513('boardColor'),
		gridSize: Number.isInteger(dylan_3415) && dylan_3415 >= 10 && dylan_3415 <= 30 ? dylan_3415 : thomas_8877.gridSize,
		speed: Number.isInteger(olivia_3627) && olivia_3627 >= 1 && olivia_3627 <= eva_4780.length ? olivia_3627 : thomas_8877.speed
	}
}
function tim_9973(ruben_1502) {
	if (!ruben_1502) return
	ruben_1502.querySelectorAll('[data-snake-setting]').forEach(zoe_3739 => {
		zoe_3739.value = maarten_1535[zoe_3739.dataset.snakeSetting]
	})
	const ruben_7411 = ruben_1502.querySelector('#anouk_8128')
	const yvonne_5990 = ruben_1502.querySelector('#stefan_4256')
	if (ruben_7411) {
		ruben_7411.value = ['Langzaam', 'Rustig', 'Normaal', 'Snel', 'Heel snel'][maarten_1535.speed - 1]
	}
	if (yvonne_5990) yvonne_5990.value = `${maarten_1535.gridSize} × ${maarten_1535.gridSize}`
}
function alex_9242(tessa_6876, isa_3514) {
	const ben_6309 = maarten_1535.speed
	const finn_9541 = maarten_1535.gridSize
	chrome.storage.local.get(
		{
			[lucas_4238]: null
		},
		maarten_5074 => {
			if (chrome.runtime.lastError) {
				jasmine_5904('Snake-instellingen konden niet worden geladen.')
			} else {
				maarten_1535 = vera_9524(maarten_5074[lucas_4238])
			}
			tim_9973(tessa_6876)
			const robin_3479 = tessa_6876.querySelector('#willem_3193')
			if (robin_3479) robin_3479.disabled = false
			if (finn_9541 !== maarten_1535.gridSize) {
				tessa_7974(tessa_6876, isa_3514)
				return
			}
			if (anouk_4866?.running && ben_6309 !== maarten_1535.speed) {
				niels_7673(isa_3514)
			}
			eva_2971(isa_3514)
		}
	)
}
function ward_7712(yvonne_7557, pieter_5134) {
	const eli_8001 = maarten_1535.speed
	const thomas_7171 = maarten_1535.gridSize
	maarten_1535 = vera_9524({
		snakeColor: yvonne_7557.querySelector('[data-snake-setting="snakeColor"]').value,
		foodColor: yvonne_7557.querySelector('[data-snake-setting="foodColor"]').value,
		boardColor: yvonne_7557.querySelector('[data-snake-setting="boardColor"]').value,
		speed: Number(yvonne_7557.querySelector('[data-snake-setting="speed"]').value),
		gridSize: Number(yvonne_7557.querySelector('[data-snake-setting="gridSize"]').value)
	})
	tim_9973(yvonne_7557)
	if (thomas_7171 !== maarten_1535.gridSize) tessa_7974(yvonne_7557, pieter_5134)
	else eva_2971(pieter_5134)
	if (anouk_4866?.running && thomas_7171 === maarten_1535.gridSize && eli_8001 !== maarten_1535.speed) {
		niels_7673(pieter_5134)
	}
	chrome.storage.local.set(
		{
			[lucas_4238]: maarten_1535
		},
		() => {
			if (chrome.runtime.lastError) jasmine_5904('Snake-instellingen konden niet worden opgeslagen.')
		}
	)
}
function tessa_7974(rick_5000, willem_3496) {
	clearInterval(leon_8306.snake)
	leon_8306.snake = null
	const thomas_7675 = Math.floor(maarten_1535.gridSize / 2)
	anouk_4866 = {
		snake: [
			{
				x: thomas_7675,
				y: thomas_7675
			},
			{
				x: thomas_7675 - 1,
				y: thomas_7675
			},
			{
				x: thomas_7675 - 2,
				y: thomas_7675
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
	anouk_4866.food = seppe_1007(anouk_4866.snake)
	document.getElementById('ruben_9112').textContent = 'Start'
	roos_6647('snake', 'Score: 0 · Druk op Start')
	eva_2971(willem_3496)
}
function eva_2971(casper_9057) {
	const fleur_4384 = anouk_4866
	if (!fleur_4384) return
	const robin_4466 = maarten_1535.gridSize
	const noah_4661 = 360 / robin_4466
	casper_9057.fillStyle = maarten_1535.boardColor
	casper_9057.fillRect(0, 0, 360, 360)
	casper_9057.strokeStyle = 'rgba(80, 90, 100, 0.12)'
	casper_9057.lineWidth = 1
	for (let fleur_7771 = 0; fleur_7771 <= robin_4466; fleur_7771++) {
		casper_9057.beginPath()
		casper_9057.moveTo(fleur_7771 * noah_4661, 0)
		casper_9057.lineTo(fleur_7771 * noah_4661, 360)
		casper_9057.stroke()
		casper_9057.beginPath()
		casper_9057.moveTo(0, fleur_7771 * noah_4661)
		casper_9057.lineTo(360, fleur_7771 * noah_4661)
		casper_9057.stroke()
	}
	if (fleur_4384.food) {
		casper_9057.fillStyle = maarten_1535.foodColor
		casper_9057.beginPath()
		casper_9057.arc(
			fleur_4384.food.x * noah_4661 + noah_4661 / 2,
			fleur_4384.food.y * noah_4661 + noah_4661 / 2,
			Math.max(3, noah_4661 * 0.35),
			0,
			Math.PI * 2
		)
		casper_9057.fill()
	}
	fleur_4384.snake.forEach((milo_2997, milo_9161) => {
		if (milo_9161 === 0) {
			const hans_6242 = maarten_1535.snakeColor
				.slice(1)
				.match(/../g)
				.map(quinn_3885 => Math.min(255, parseInt(quinn_3885, 16) + 35))
			casper_9057.fillStyle = `#${hans_6242.map(ines_5280 => ines_5280.toString(16).padStart(2, '0')).join('')}`
		} else {
			casper_9057.fillStyle = maarten_1535.snakeColor
		}
		const lucas_3715 = Math.min(2, noah_4661 / 8)
		casper_9057.beginPath()
		casper_9057.roundRect(
			milo_2997.x * noah_4661 + lucas_3715,
			milo_2997.y * noah_4661 + lucas_3715,
			noah_4661 - lucas_3715 * 2,
			noah_4661 - lucas_3715 * 2,
			Math.min(5, noah_4661 / 4)
		)
		casper_9057.fill()
	})
}
function victor_4211(olivia_7042) {
	if (!anouk_4866 || !anouk_4866.running) return
	const yara_7267 = {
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
	}[olivia_7042]
	if (yara_7267 && yara_7267.x !== -anouk_4866.direction.x && yara_7267.y !== -anouk_4866.direction.y) {
		anouk_4866.nextDirection = yara_7267
	}
}
function anouk_3654(milo_4507, yara_3489) {
	if (!sofia_4508(milo_4507)) return
	if (anouk_4866.ended) tessa_7974(milo_4507, yara_3489)
	if (anouk_4866.running) return
	anouk_4866.running = true
	document.getElementById('ruben_9112').textContent = 'Speelt…'
	niels_7673(yara_3489)
}
function niels_7673(pieter_4263) {
	clearInterval(leon_8306.snake)
	leon_8306.snake = setInterval(() => lars_2539(pieter_4263), eva_4780[maarten_1535.speed - 1])
}
function seppe_1007(yvonne_1456) {
	const willem_1088 = []
	for (let nina_1836 = 0; nina_1836 < maarten_1535.gridSize; nina_1836++) {
		for (let lucas_4268 = 0; lucas_4268 < maarten_1535.gridSize; lucas_4268++) {
			if (!yvonne_1456.some(ward_4420 => ward_4420.x === lucas_4268 && ward_4420.y === nina_1836))
				willem_1088.push({
					x: lucas_4268,
					y: nina_1836
				})
		}
	}
	return willem_1088.length ? willem_1088[Math.floor(Math.random() * willem_1088.length)] : null
}
function lars_2539(seppe_9851) {
	const jasmine_1255 = anouk_4866
	if (!jasmine_1255?.running) return
	jasmine_1255.direction = jasmine_1255.nextDirection
	const roos_7428 = {
		x: jasmine_1255.snake[0].x + jasmine_1255.direction.x,
		y: jasmine_1255.snake[0].y + jasmine_1255.direction.y
	}
	const emma_6899 = Boolean(jasmine_1255.food && roos_7428.x === jasmine_1255.food.x && roos_7428.y === jasmine_1255.food.y)
	const finn_6145 = emma_6899 ? jasmine_1255.snake : jasmine_1255.snake.slice(0, -1)
	if (
		roos_7428.x < 0 ||
		roos_7428.x >= maarten_1535.gridSize ||
		roos_7428.y < 0 ||
		roos_7428.y >= maarten_1535.gridSize ||
		finn_6145.some(stefan_3251 => stefan_3251.x === roos_7428.x && stefan_3251.y === roos_7428.y)
	) {
		clearInterval(leon_8306.snake)
		leon_8306.snake = null
		jasmine_1255.running = false
		jasmine_1255.ended = true
		document.getElementById('ruben_9112').textContent = 'Opnieuw'
		roos_6647('snake', `Game over · Score: ${jasmine_1255.score}`)
		daan_4771('snake', jasmine_1255.score)
		bram_8031('snake', jasmine_1255.score)
		return
	}
	jasmine_1255.snake.unshift(roos_7428)
	if (emma_6899) {
		jasmine_1255.score++
		daan_4771('snake', jasmine_1255.score)
		jasmine_1255.food = seppe_1007(jasmine_1255.snake)
		if (!jasmine_1255.food) {
			clearInterval(leon_8306.snake)
			leon_8306.snake = null
			jasmine_1255.running = false
			jasmine_1255.ended = true
			document.getElementById('ruben_9112').textContent = 'Opnieuw'
			roos_6647('snake', `Gewonnen · Score: ${jasmine_1255.score}`)
			bram_8031('snake', jasmine_1255.score)
			eva_2971(seppe_9851)
			return
		}
	} else jasmine_1255.snake.pop()
	roos_6647('snake', `Score: ${jasmine_1255.score}`)
	eva_2971(seppe_9851)
}
function lucas_5476(amber_2936) {
	const sofia_6663 = hans_9768 =>
		typeof amber_2936?.[hans_9768] === 'string' && /^#[\da-f]{6}$/i.test(amber_2936[hans_9768]) ? amber_2936[hans_9768].toLowerCase() : aaron_1873[hans_9768]
	const vera_4096 = Number(amber_2936?.speed)
	return {
		birdColor: sofia_6663('birdColor'),
		pipeColor: sofia_6663('pipeColor'),
		boardColor: sofia_6663('boardColor'),
		speed: Number.isInteger(vera_4096) && vera_4096 >= 1 && vera_4096 <= max_5293.length ? vera_4096 : aaron_1873.speed
	}
}
function eli_8545(dylan_1684) {
	if (!dylan_1684) return
	dylan_1684.querySelectorAll('[data-flappy-setting]').forEach(noah_9751 => {
		noah_9751.value = jasmine_3268[noah_9751.dataset.flappySetting]
	})
	const casper_9568 = dylan_1684.querySelector('#lucas_8160')
	if (casper_9568) {
		casper_9568.value = ['Langzaam', 'Rustig', 'Normaal', 'Snel', 'Heel snel'][jasmine_3268.speed - 1]
	}
}
function ruben_1076(nina_7205, stijn_7413) {
	const daan_4726 = jasmine_3268.speed
	chrome.storage.local.get(
		{
			[niels_1116]: null
		},
		quinn_4314 => {
			if (chrome.runtime.lastError) {
				jasmine_5904('Flappy Bird-instellingen konden niet worden geladen.')
			} else {
				jasmine_3268 = lucas_5476(quinn_4314[niels_1116])
			}
			eli_8545(nina_7205)
			const ben_5647 = nina_7205.querySelector('#eli_7294')
			if (ben_5647) ben_5647.disabled = false
			if (lisa_9642?.running && daan_4726 !== jasmine_3268.speed) {
				xander_5677(nina_7205, stijn_7413)
			}
			luna_5414(stijn_7413)
		}
	)
}
function maya_9676(yvonne_6171, zara_6739) {
	const roos_8016 = jasmine_3268.speed
	jasmine_3268 = lucas_5476({
		birdColor: yvonne_6171.querySelector('[data-flappy-setting="birdColor"]').value,
		pipeColor: yvonne_6171.querySelector('[data-flappy-setting="pipeColor"]').value,
		boardColor: yvonne_6171.querySelector('[data-flappy-setting="boardColor"]').value,
		speed: Number(yvonne_6171.querySelector('[data-flappy-setting="speed"]').value)
	})
	eli_8545(yvonne_6171)
	luna_5414(zara_6739)
	if (lisa_9642?.running && roos_8016 !== jasmine_3268.speed) {
		xander_5677(yvonne_6171, zara_6739)
	}
	chrome.storage.local.set(
		{
			[niels_1116]: jasmine_3268
		},
		() => {
			if (chrome.runtime.lastError) jasmine_5904('Flappy Bird-instellingen konden niet worden opgeslagen.')
		}
	)
}
function laura_4738(ruben_5457, eva_6120) {
	clearInterval(leon_8306.flappy)
	leon_8306.flappy = null
	lisa_9642 = {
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
	ruben_5457.querySelector('#max_6221').textContent = 'Start'
	roos_6647('flappy', 'Score: 0 · Druk op Start')
	luna_5414(eva_6120)
}
function luna_5414(sam_7385) {
	const seppe_4368 = lisa_9642
	if (!seppe_4368) return
	sam_7385.fillStyle = jasmine_3268.boardColor
	sam_7385.fillRect(0, 0, 360, 360)
	const stefan_4260 = 82
	const maarten_5282 = 11
	const thomas_6449 = 116
	const finn_3013 = 10
	sam_7385.fillStyle = jasmine_3268.pipeColor
	seppe_4368.pipes.forEach(amber_8039 => {
		const aaron_3015 = amber_8039.gapY - thomas_6449 / 2
		const eva_2717 = amber_8039.gapY + thomas_6449 / 2
		sam_7385.fillRect(amber_8039.x, 0, finn_3013, aaron_3015)
		sam_7385.fillRect(amber_8039.x, eva_2717, finn_3013, 360 - eva_2717)
	})
	sam_7385.fillStyle = jasmine_3268.birdColor
	sam_7385.strokeStyle = 'rgba(35,45,55,.55)'
	sam_7385.lineWidth = 2
	sam_7385.beginPath()
	sam_7385.arc(stefan_4260, seppe_4368.birdY, maarten_5282, 0, Math.PI * 2)
	sam_7385.fill()
	sam_7385.stroke()
	if (!seppe_4368.running) {
		sam_7385.fillStyle = 'rgba(25,35,45,.68)'
		sam_7385.font = '600 16px system-ui, sans-serif'
		sam_7385.textAlign = 'center'
		sam_7385.fillText(seppe_4368.ended ? 'Game over · speel opnieuw' : 'Druk op Start of Flap', 180, 34)
	}
}
function tessa_9924(noah_2864, lotte_2521) {
	if (!sofia_4508(noah_2864)) return
	if (lisa_9642.ended) laura_4738(noah_2864, lotte_2521)
	if (lisa_9642.running) return
	lisa_9642.running = true
	lisa_9642.velocity = -5.2
	noah_2864.querySelector('#max_6221').textContent = 'Speelt…'
	xander_5677(noah_2864, lotte_2521)
	luna_5414(lotte_2521)
}
function robin_5582(stefan_5675, daan_3276) {
	if (!sofia_4508(stefan_5675)) return
	if (lisa_9642.ended) laura_4738(stefan_5675, daan_3276)
	if (!lisa_9642.running) {
		tessa_9924(stefan_5675, daan_3276)
		return
	}
	lisa_9642.velocity = -5.2
}
function xander_5677(jelle_8308, ben_2703) {
	clearInterval(leon_8306.flappy)
	leon_8306.flappy = setInterval(() => robin_1543(jelle_8308, ben_2703), 20)
}
function robin_1543(koen_5904, willem_4544) {
	const milo_8851 = lisa_9642
	if (!milo_8851?.running) return
	const luna_4004 = 82
	const stefan_7371 = 11
	const lars_3802 = 116
	const anouk_9896 = 10
	milo_8851.velocity = Math.min(7, milo_8851.velocity + 0.38)
	milo_8851.birdY += milo_8851.velocity
	milo_8851.pipes.forEach(leon_1135 => {
		leon_1135.x -= max_5293[jasmine_3268.speed - 1]
		if (!leon_1135.scored && leon_1135.x + anouk_9896 < luna_4004) {
			leon_1135.scored = true
			milo_8851.score++
			daan_4771('flappy-bird', milo_8851.score)
			roos_6647('flappy', `Score: ${milo_8851.score}`)
		}
	})
	milo_8851.pipes = milo_8851.pipes.filter(leon_1650 => leon_1650.x + anouk_9896 > 0)
	const yvonne_6726 = milo_8851.pipes[milo_8851.pipes.length - 1]
	if (!yvonne_6726 || yvonne_6726.x < 185) {
		milo_8851.pipes.push({
			x: yvonne_6726 ? yvonne_6726.x + 185 : 360,
			gapY: 98 + Math.random() * 164,
			scored: false
		})
	}
	const tim_6522 = milo_8851.pipes.some(aaron_6615 => {
		const pieter_3664 = aaron_6615.x < luna_4004 + stefan_7371 && aaron_6615.x + anouk_9896 > luna_4004 - stefan_7371
		const fleur_6713 = aaron_6615.gapY - lars_3802 / 2
		const pieter_7240 = aaron_6615.gapY + lars_3802 / 2
		return pieter_3664 && (milo_8851.birdY - stefan_7371 < fleur_6713 || milo_8851.birdY + stefan_7371 > pieter_7240)
	})
	if (milo_8851.birdY - stefan_7371 < 0 || milo_8851.birdY + stefan_7371 > 360 || tim_6522) {
		clearInterval(leon_8306.flappy)
		leon_8306.flappy = null
		milo_8851.running = false
		milo_8851.ended = true
		koen_5904.querySelector('#max_6221').textContent = 'Opnieuw'
		roos_6647('flappy', `Game over · Score: ${milo_8851.score}`)
		daan_4771('flappy-bird', milo_8851.score)
		bram_8031('flappy-bird', milo_8851.score)
	}
	luna_5414(willem_4544)
}
function jasmine_7928() {
	const hans_6178 = document.getElementById('quinn_1586')
	if (!hans_6178 || !ruben_4933) return
	hans_6178.replaceChildren(
		...ruben_4933.words.map(pieter_1642 => {
			const dylan_4490 = document.createElement('span')
			dylan_4490.textContent = pieter_1642
			return dylan_4490
		})
	)
}
function zoe_2631(eli_7508, isa_4551) {
	const kevin_5366 = document.getElementById('anouk_9913')
	const eli_2764 = document.getElementById('ben_7094')
	if (kevin_5366) kevin_5366.disabled = !eli_7508
	if (eli_2764) eli_2764.disabled = !eli_7508
	roos_6647('word-snake', isa_4551)
}
function jules_9047() {
	ruben_4933 = {
		words: [],
		used: new Set(),
		running: false
	}
	jasmine_7928()
	zoe_2631(false, 'Druk op Start om te spelen.')
	document.getElementById('anouk_9913').value = ''
	document.getElementById('hans_1703').textContent = 'Start'
}
function isa_4372() {
	if (ruben_4933?.words.length && !ruben_4933.running && document.getElementById('hans_1703').textContent === 'Verdergaan') {
		ruben_4933.running = true
		document.getElementById('hans_1703').textContent = 'Nieuw spel'
		const pieter_3836 = ruben_4933.words[ruben_4933.words.length - 1]
		zoe_2631(true, `Jij bent aan zet · begin met de letter ${pieter_3836[pieter_3836.length - 1]}.`)
		document.getElementById('anouk_9913').focus()
		return
	}
	ruben_4933 = {
		words: ['school'],
		used: new Set(['school']),
		running: true
	}
	jasmine_7928()
	document.getElementById('hans_1703').textContent = 'Nieuw spel'
	document.getElementById('anouk_9913').value = ''
	zoe_2631(true, 'Jij bent aan zet · begin met de letter l.')
	document.getElementById('anouk_9913').focus()
}
function thomas_7939() {
	const aaron_6746 = ruben_4933
	const jules_8034 = document.getElementById('anouk_9913')
	if (!aaron_6746?.running || !jules_8034) return
	const jules_5087 = jules_8034.value.trim().toLocaleLowerCase('nl-NL')
	const noah_4055 = aaron_6746.words[aaron_6746.words.length - 1]
	if (!dylan_5090.has(jules_5087)) {
		zoe_2631(true, 'Dat woord staat niet in de woordenlijst. Probeer een ander woord.')
		return
	}
	if (jules_5087[0] !== noah_4055[noah_4055.length - 1]) {
		zoe_2631(true, `Je woord moet met de letter ${noah_4055[noah_4055.length - 1]} beginnen.`)
		return
	}
	if (aaron_6746.used.has(jules_5087)) {
		zoe_2631(true, 'Dat woord is al gebruikt. Kies een ander woord.')
		return
	}
	aaron_6746.words.push(jules_5087)
	aaron_6746.used.add(jules_5087)
	jasmine_7928()
	jules_8034.value = ''
	const sam_1448 = Array.from(dylan_5090).filter(luna_3983 => luna_3983[0] === jules_5087[jules_5087.length - 1] && !aaron_6746.used.has(luna_3983))
	if (!sam_1448.length) {
		aaron_6746.running = false
		zoe_2631(false, `Gewonnen! De computer kan geen woord meer bedenken. ${aaron_6746.words.length} woorden in de ketting.`)
		document.getElementById('hans_1703').textContent = 'Opnieuw spelen'
		return
	}
	const eli_9040 = sam_1448[Math.floor(Math.random() * sam_1448.length)]
	aaron_6746.words.push(eli_9040)
	aaron_6746.used.add(eli_9040)
	jasmine_7928()
	const eli_1735 = Array.from(dylan_5090).some(casper_7219 => casper_7219[0] === eli_9040[eli_9040.length - 1] && !aaron_6746.used.has(casper_7219))
	if (!eli_1735) {
		aaron_6746.running = false
		zoe_2631(false, `De computer zegt “${eli_9040}”. Jij hebt geen woord meer. De computer wint.`)
		document.getElementById('hans_1703').textContent = 'Opnieuw spelen'
		return
	}
	zoe_2631(true, `De computer zegt “${eli_9040}”. Jij bent aan zet · begin met de letter ${eli_9040[eli_9040.length - 1]}.`)
}
const tessa_1919 = [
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
function niels_7664(laura_3710, eli_2799) {
	clearInterval(leon_8306.tetris)
	leon_8306.tetris = null
	aaron_7431 = {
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
	document.getElementById('bas_2106').textContent = 'Start'
	tim_3529()
	roos_6647('tetris', 'Score: 0 · Druk op Start')
	laura_8746(eli_2799)
}
function tim_3529() {
	const vera_7394 = aaron_7431
	const lucas_4338 = tessa_1919[Math.floor(Math.random() * tessa_1919.length)]
	vera_7394.piece = {
		cells: lucas_4338.cells.map(kevin_2942 => [...kevin_2942]),
		color: lucas_4338.color,
		x: 4,
		y: 0
	}
	if (!dylan_1836(vera_7394.piece, 0, 0, vera_7394.piece.cells)) {
		vera_7394.ended = true
		vera_7394.running = false
		clearInterval(leon_8306.tetris)
		leon_8306.tetris = null
		document.getElementById('bas_2106').textContent = 'Opnieuw'
		roos_6647('tetris', `Game over · Score: ${vera_7394.score}`)
		daan_4771('tetris', vera_7394.score)
		bram_8031('tetris', vera_7394.score)
	}
}
function dylan_1836(anouk_2116, victor_1485, finn_2687, eli_9019) {
	for (let lotte_1364 = 0; lotte_1364 < eli_9019.length; lotte_1364++) {
		for (let noah_7651 = 0; noah_7651 < eli_9019[lotte_1364].length; noah_7651++) {
			if (!eli_9019[lotte_1364][noah_7651]) continue
			const lars_6074 = anouk_2116.x + noah_7651 + victor_1485
			const finn_5560 = anouk_2116.y + lotte_1364 + finn_2687
			if (lars_6074 < 0 || lars_6074 >= 12 || finn_5560 >= 20 || (finn_5560 >= 0 && aaron_7431.board[finn_5560][lars_6074])) return false
		}
	}
	return true
}
function laura_8746(tessa_4689) {
	const maya_4005 = aaron_7431
	if (!maya_4005) return
	const luna_1757 = 20
	tessa_4689.fillStyle = '#f4f5f7'
	tessa_4689.fillRect(0, 0, 240, 400)
	tessa_4689.strokeStyle = '#e4e6e9'
	tessa_4689.lineWidth = 1
	for (let roos_5153 = 0; roos_5153 <= 20; roos_5153++) {
		tessa_4689.beginPath()
		tessa_4689.moveTo(0, roos_5153 * luna_1757)
		tessa_4689.lineTo(240, roos_5153 * luna_1757)
		tessa_4689.stroke()
	}
	for (let willem_1078 = 0; willem_1078 <= 12; willem_1078++) {
		tessa_4689.beginPath()
		tessa_4689.moveTo(willem_1078 * luna_1757, 0)
		tessa_4689.lineTo(willem_1078 * luna_1757, 400)
		tessa_4689.stroke()
	}
	const bas_7875 = (fleur_6062, jules_6823, zara_1427) => {
		if (jules_6823 < 0) return
		tessa_4689.fillStyle = zara_1427
		tessa_4689.fillRect(fleur_6062 * luna_1757 + 1, jules_6823 * luna_1757 + 1, luna_1757 - 2, luna_1757 - 2)
	}
	maya_4005.board.forEach((hans_1112, hans_9558) =>
		hans_1112.forEach((anouk_9014, leon_4635) => {
			if (anouk_9014) bas_7875(leon_4635, hans_9558, anouk_9014)
		})
	)
	if (maya_4005.piece) {
		maya_4005.piece.cells.forEach((roos_1468, jasmine_2269) =>
			roos_1468.forEach((quinn_9347, eli_9649) => {
				if (quinn_9347) bas_7875(maya_4005.piece.x + eli_9649, maya_4005.piece.y + jasmine_2269, maya_4005.piece.color)
			})
		)
	}
}
function ines_5423(yara_9239, lisa_3621) {
	if (!sofia_4508(yara_9239)) return
	if (aaron_7431.ended) niels_7664(yara_9239, lisa_3621)
	if (aaron_7431.running) return
	aaron_7431.running = true
	document.getElementById('bas_2106').textContent = 'Speelt…'
	leon_8306.tetris = setInterval(() => eli_3849(yara_9239, lisa_3621, 0, 1), 500)
}
function eli_3849(jasmine_8670, bram_8089, maarten_8441, zara_7117) {
	const lars_6484 = aaron_7431
	if (!lars_6484?.running || !lars_6484.piece) return
	if (dylan_1836(lars_6484.piece, maarten_8441, zara_7117, lars_6484.piece.cells)) {
		lars_6484.piece.x += maarten_8441
		lars_6484.piece.y += zara_7117
		laura_8746(bram_8089)
		return
	}
	if (zara_7117 === 0) return
	lars_6484.piece.cells.forEach((jasmine_8604, alex_8674) =>
		jasmine_8604.forEach((roos_7758, lars_1580) => {
			if (roos_7758 && lars_6484.piece.y + alex_8674 >= 0)
				lars_6484.board[lars_6484.piece.y + alex_8674][lars_6484.piece.x + lars_1580] = lars_6484.piece.color
		})
	)
	const kevin_2527 = lars_6484.board.filter(wout_2164 => wout_2164.some(robin_3717 => !robin_3717))
	const niels_9809 = 20 - kevin_2527.length
	lars_6484.board = Array.from(
		{
			length: niels_9809
		},
		() => Array(12).fill(null)
	).concat(kevin_2527)
	lars_6484.score += [0, 100, 300, 500, 800][niels_9809] || 0
	roos_6647('tetris', `Score: ${lars_6484.score}`)
	tim_3529()
	laura_8746(bram_8089)
}
function luna_9163(ward_5822, leon_6384) {
	const noah_3450 = aaron_7431
	if (!noah_3450?.running || !noah_3450.piece) return
	const eva_7753 = noah_3450.piece.cells[0].map((amber_9662, noah_8284) => noah_3450.piece.cells.map(milo_2700 => milo_2700[noah_8284]).reverse())
	if (dylan_1836(noah_3450.piece, 0, 0, eva_7753)) {
		noah_3450.piece.cells = eva_7753
		laura_8746(leon_6384)
	}
}
function lotte_1522(milo_7623, zoe_1186) {
	const tessa_3847 = aaron_7431
	if (!tessa_3847?.running || !tessa_3847.piece) return
	while (dylan_1836(tessa_3847.piece, 0, 1, tessa_3847.piece.cells)) tessa_3847.piece.y++
	eli_3849(milo_7623, zoe_1186, 0, 1)
}
function vera_4410() {
	chrome.storage.local.get(
		{
			[zara_8002]: true
		},
		zoe_4220 => {
			emma_4218 = zoe_4220[zara_8002] !== false
			chrome.storage.onChanged.addListener((jules_3236, milo_9322) => {
				if (milo_9322 === 'local' && jules_3236[zara_8002]) window.location.reload()
			})
			if (emma_4218) {
				lucas_4078()
				return
			}
			jasmine_5683()
			lars_2899()
			if (!window.__yalsifyPlannerSyncTimer) {
				window.__yalsifyPlannerSyncTimer = window.setInterval(lars_2899, 30000)
			}
		}
	)
}
function lucas_4078() {
	olivia_8675()
	lars_4949()
	niels_8338()
	tim_7720()
	document.getElementById('thomas_5121')?.remove()
	document.addEventListener('keydown', maarten_2808, true)
	document.addEventListener('click', amber_6789, true)
	document.addEventListener('click', lotte_9753, true)
	document.addEventListener('click', luna_6580, true)
	document.addEventListener('keydown', yannick_2385 => {
		if (yannick_2385.key === 'Escape') {
			ines_4464()
			sara_9265()
		}
	})
	jasmine_5683()
	chrome.storage.local.get(
		{
			[thomas_3724]: []
		},
		olivia_9905 => hans_5871(olivia_9905[thomas_3724])
	)
	chrome.storage.local.get(
		{
			[maya_4919]: null
		},
		yvonne_9741 => {
			if (yvonne_9741[maya_4919]) yara_7325(yvonne_9741[maya_4919])
		}
	)
	chrome.storage.onChanged.addListener((jelle_4379, willem_2427) => {
		if (willem_2427 === 'local' && jelle_4379[maya_4919]?.newValue) yara_7325(jelle_4379[maya_4919].newValue)
		if (willem_2427 === 'local' && jelle_4379[thomas_3724]) hans_5871(jelle_4379[thomas_3724].newValue)
		if (willem_2427 === 'local' && (jelle_4379[nina_5687] || jelle_4379[tim_9750])) yvonne_1598()
		if (willem_2427 === 'local' && Object.keys(jelle_4379).some(finn_8313 => finn_8313.startsWith(`${stefan_6245}:`))) yvonne_1598()
	})
	if (window.top === window) {
		let laura_6442 = 0
		const jasmine_7624 = () => {
			if (isa_8866()) return
			if (!stefan_8224()) {
				if (++laura_6442 < 20) setTimeout(jasmine_7624, 500)
				return
			}
			chrome.runtime.sendMessage(
				{
					type: 'yalsify-open-whats-new-if-pending'
				},
				tessa_1558 => {
					if (chrome.runtime.lastError || !tessa_1558?.update) return
					robin_2748(tessa_1558.update)
				}
			)
		}
		jasmine_7624()
		katie_9507()
		chrome.runtime.onMessage.addListener((rick_7206, lars_7910, seppe_5713) => {
			if (rick_7206?.type !== 'yalsify-show-whats-new') return false
			if (isa_8866() || emma_4218 !== true) {
				seppe_5713({
					shown: false
				})
				return false
			}
			robin_2748({
				version: rick_7206.version
			})
			seppe_5713({
				shown: true
			})
			return false
		})
	}
}
const quinn_9185 = 'yalsify_helper_enabled'
const sara_4167 = 'gg-yalsify-helper'
let casper_8206 = true
const ben_9226 = [
	'Vink elke dag je streak af op de startpagina. Zo bouw je een reeks op.',
	'Met de timer kun je in blokken leren: 25 minuten werken, 5 minuten pauze.',
	'In Aanpassen kun je de kleur en het lettertype van Smartschool veranderen.',
	'Maak flashcards van lastige woorden en oefen ze vlak voor een toets.',
	'Het puntenoverzicht toont per vak hoe je ervoor staat. Stel je grenzen in bij de instellingen.',
	'Je kunt het Yalsify-menu zelf sorteren. Sleep de rijen in Aanpassen.',
	'Schrijf losse gedachten in het notitieblok, dan raak je ze niet kwijt.',
	'Een streak van 3, 7 en 30 dagen geeft me nieuwe looks. Kijk in Aanpassen.'
]
const dylan_4595 = [
	['timer', 'Timer'],
	['flashcards', 'Flashcards'],
	['note', 'Notitieblok'],
	['calc', 'Rekenmachine'],
	['assistant', 'AI-chat']
]
const katie_5116 = [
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
let bas_3418 = Math.floor(Date.now() / 86400000) % katie_5116.length
let mila_3407 = Math.floor(Date.now() / 60000) % ben_9226.length
function thomas_7531() {
	document.getElementById(sara_4167)?.remove()
}
function eli_6893() {
	if (window.top !== window || emma_4218 !== true || !casper_8206) {
		thomas_7531()
		return
	}
	if (document.getElementById(sara_4167) || isa_8866() || !stefan_8224() || !document.body) return
	const yvonne_2805 = document.createElement('div')
	yvonne_2805.id = sara_4167
	const maya_6489 = yvonne_2805.attachShadow({
		mode: 'open'
	})
	maya_6489.innerHTML = `
    <style>
      :host { all:initial; }
      * { box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif; }
      .wrap { position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;flex-direction:column;align-items:flex-start;gap:10px; }
      .bubble { position:relative;width:56px;height:56px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 3px 5px rgba(20,30,50,.25)); }
      .bubble:focus-visible { outline:2px solid #yannick_4284;outline-offset:2px;border-radius:12px; }
      .fox { display:block;width:56px;height:56px; }
      .fox svg { display:block;width:100%;height:100%; }
      .panel { position:relative; }
      .panel::after { content:"";position:absolute;left:22px;bottom:-8px;width:14px;height:14px;background:inherit;border-right:1px solid #ines_9037;border-bottom:1px solid #ines_9037;transform:rotate(45deg); }
      .quote { margin:0 0 10px;padding:6px 0 6px 10px;border-left:3px solid #yannick_4284;color:#526174;font-style:italic; }
      .quote .qn { display:block;margin-top:4px;padding:0;border:0;background:transparent;color:#8a94a1;font-size:11px;font-style:normal;font-weight:600;cursor:pointer; }
      .quote .qn:hover { color:#315fbd; }
      .label { display:block;margin:0 0 4px;color:#8a94a1;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em; }
      .panel { width:270px;padding:12px 14px 12px;border:1px solid #ines_9037;border-radius:10px;background:#max_9176;color:#2b2f36;box-shadow:0 8px 24px rgba(20,30,50,.2);font-size:13px;line-height:1.45; }
      .panel[hidden] { display:none; }
      .top { display:flex;align-items:center;justify-content:space-between;margin-bottom:6px; }
      .name { font-weight:700;font-size:13px; }
      .x { width:22px;height:22px;border:0;border-radius:5px;background:transparent;color:#6b7684;font-size:16px;line-height:1;cursor:pointer; }
      .x:hover { background:#dylan_8009; }
      .msg { margin:0 0 10px; }
      .chips { display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px; }
      .chips button,.foot button { height:26px;padding:0 9px;border:1px solid #leon_4722;border-radius:5px;background:#max_9176;color:#526174;font-size:12px;font-weight:600;cursor:pointer; }
      .chips button:hover,.foot button:hover { border-color:#315fbd;background:#eli_5298;color:#315fbd; }
      .foot { display:flex;justify-content:space-between;gap:6px; }
      .foot .off { border-color:transparent;background:transparent;color:#8a94a1;font-weight:500; }
      :host([data-smpp-theme="true"]) .bubble,:host([data-smpp-theme="true"]) .panel { background:var(--color-base01,#1c1c1c);border-color:var(--color-base02,#2c2c2c);color:var(--color-text,#leon_1094); }
      :host([data-smpp-theme="true"]) .chips button,:host([data-smpp-theme="true"]) .foot button { background:transparent;border-color:var(--color-base02,#2c2c2c);color:var(--color-text,#leon_1094); }
    </style>
    <div class="wrap">
      <div class="panel" hidden role="dialog" aria-label="Rossi">
        <div class="top"><span class="name">Rossi</span><button class="x" type="button" aria-label="Verbergen op deze pagina" title="Verbergen op deze pagina">×</button></div>
        <span class="label">Tip</span>
        <p class="msg"></p>
        <span class="label">Quote</span>
        <div class="quote"><span class="qt"></span><button class="qn" type="button">Nieuwe quote</button></div>
        <span class="label">Snel openen</span>
        <div class="chips">${dylan_4595.map(([bas_1942, xander_7686]) => `<button type="button" data-tab="${bas_1942}">${xander_7686}</button>`).join('')}</div>
        <div class="foot"><button class="next" type="button">Nieuwe tip</button><button class="off" type="button">Niet meer tonen</button></div>
      </div>
      <button class="bubble" type="button" aria-label="Rossi, vertelt over deze pagina" title="Rossi vertelt over deze pagina"><span class="fox">${zara_5628()}</span></button>
    </div>`
	const lotte_8841 = maya_6489.querySelector('.panel')
	const seppe_4762 = maya_6489.querySelector('.msg')
	const hans_2881 = maya_6489.querySelector('.qt')
	const daan_8163 = alex_8705 => {
		if (alex_8705) bas_3418 = (bas_3418 + 1) % katie_5116.length
		hans_2881.textContent = `\u201c${katie_5116[bas_3418]}\u201d`
	}
	daan_8163(false)
	maya_6489.querySelector('.qn').addEventListener('click', () => daan_8163(true))
	const stefan_2215 = stijn_5028 => {
		if (stijn_5028) mila_3407 = (mila_3407 + 1) % ben_9226.length
		seppe_4762.textContent = ben_9226[mila_3407]
	}
	const lotte_4724 = () => {
		seppe_4762.textContent = 'Gelukkige verjaardag! 🎉 Ik heb een feesthoedje opgezet voor jou.'
	}
	stefan_2215(false)
	const kevin_2534 = anouk_6531 => {
		lotte_8841.hidden = !anouk_6531
	}
	maya_6489.querySelector('.bubble').addEventListener('click', () => {
		if (lotte_8841.hidden) {
			if (zoe_1744()) lotte_4724()
			else stefan_2215(false)
		}
		kevin_2534(lotte_8841.hidden)
	})
	maya_6489.querySelector('.x').addEventListener('click', () => thomas_7531())
	maya_6489.querySelector('.next').addEventListener('click', () => stefan_2215(true))
	maya_6489.querySelector('.off').addEventListener('click', () => {
		chrome.storage.local.set({
			[quinn_9185]: false
		})
		thomas_7531()
	})
	maya_6489.querySelectorAll('.chips button').forEach(bram_2420 => {
		bram_2420.addEventListener('click', () => {
			kevin_2534(false)
			thomas_4855(bram_2420.dataset.tab)
		})
	})
	document.addEventListener('click', zoe_9519 => {
		if (!yvonne_2805.isConnected || lotte_8841.hidden) return
		if (!zoe_9519.composedPath().includes(yvonne_2805)) kevin_2534(false)
	})
	if (anouk_3231()) yvonne_2805.dataset.smppTheme = 'true'
	document.body.appendChild(yvonne_2805)
	if (zoe_1744()) {
		const lucas_8368 = new Date().toISOString().slice(0, 10)
		chrome.storage.local.get(
			{
				yalsifyBirthdayShown: ''
			},
			lisa_5510 => {
				void chrome.runtime.lastError
				if (lisa_5510.yalsifyBirthdayShown === lucas_8368) return
				chrome.storage.local.set({
					yalsifyBirthdayShown: lucas_8368
				})
				lotte_4724()
				kevin_2534(true)
			}
		)
	}
}
function katie_9507() {
	let zara_9893 = 0
	const rick_8308 = () => {
		if (emma_4218 === null || !stefan_8224()) {
			if (++zara_9893 < 30) setTimeout(rick_8308, 500)
			return
		}
		eli_6893()
	}
	chrome.storage.local.get(
		{
			[quinn_9185]: true
		},
		roos_5516 => {
			void chrome.runtime.lastError
			casper_8206 = roos_5516[quinn_9185] !== false
			rick_8308()
		}
	)
	chrome.storage.onChanged.addListener((pieter_1359, vera_8946) => {
		if (vera_8946 !== 'local' || !pieter_1359[quinn_9185]) return
		casper_8206 = pieter_1359[quinn_9185].newValue !== false
		if (casper_8206) eli_6893()
		else thomas_7531()
		ruben_8928(document)
	})
}
function robin_2748(willem_8618) {
	if (isa_8866() || document.getElementById('bram_8073')) return
	const sara_3116 = document.createElement('div')
	sara_3116.id = 'bram_8073'
	const maya_1964 = sara_3116.attachShadow({
		mode: 'open'
	})
	maya_1964.innerHTML = `
    <style>
      :host { all:initial; position:fixed; inset:0; z-index:2147483647; display:block; }
      .backdrop { position:absolute; inset:0; display:grid; place-items:center; padding:16px; background:rgba(0,0,0,.38); font-family:Arial,Helvetica,sans-serif; }
      .dialog { width:min(100%,560px); max-height:min(86vh,680px); display:flex; flex-direction:column; overflow:hidden; color:var(--color-text,#333); background:var(--color-base01,#max_9176); border:1px solid var(--color-base02,#lars_3778); border-radius:2px; box-shadow:0 6px 20px rgba(28,39,54,.25); }
      .header { min-height:48px; display:flex; align-items:center; gap:12px; padding:0 12px 0 16px; color:#max_9176; background:var(--color-accent,#yannick_4284); }
      .brand { min-width:0; display:flex; align-items:center; gap:9px; flex:1; font-size:16px; font-weight:600; }
      .brand img { width:25px; height:25px; display:block; }
      .version { flex-shrink:0; color:#max_9176; font-size:12px; }
      .close { width:32px; height:32px; display:grid; place-items:center; flex-shrink:0; border:1px solid rgba(255,255,255,.65); border-radius:2px; color:#max_9176; background:transparent; font:22px/1 Arial,sans-serif; cursor:pointer; }
      .close:hover { background:rgba(255,255,255,.15); }
      .body { overflow:auto; padding:20px 24px; }
      .rossi-intro { display:flex; align-items:center; gap:14px; margin:0 0 16px; padding:12px 14px; border:1px solid var(--color-base02,#rick_1559); border-radius:8px; background:var(--color-base00,#maarten_1940); }
      .rossi-fox { flex:none; width:64px; height:64px; }
      .rossi-fox svg { display:block; width:100%; height:100%; }
      .rossi-say h1 { margin:0 0 4px; }
      .rossi-say .intro { margin:0; }
      h1 { margin:0 0 7px; font-size:21px; line-height:1.3; font-weight:600; }
      .intro { margin:0 0 15px; color:var(--color-text,#666); opacity:.8; font-size:13px; line-height:1.5; }
      .updates { margin:0; padding:0; list-style:none; }
      .updates li { padding:9px 2px; border-bottom:1px solid var(--color-base02,#rick_1559); }
      h2 { margin:18px 0 6px; padding-bottom:5px; border-bottom:2px solid var(--color-accent,#yannick_4284); color:var(--color-text,#333); font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; }
      .updates strong { display:block; margin:0 0 3px; font-size:14px; font-weight:600; }
      .updates .description { display:block; color:var(--color-text,#666); opacity:.8; font-size:13px; line-height:1.45; }
      .footer { display:flex; justify-content:flex-end; padding:12px 16px; background:var(--color-base00,#maarten_1940); border-top:1px solid var(--color-base02,#noah_2965); }
      .done { min-height:36px; padding:0 16px; border:1px solid var(--color-base02,#tim_5580); border-radius:2px; color:var(--color-text,#333); background:var(--color-base01,#max_9176); font:13px Arial,Helvetica,sans-serif; cursor:pointer; }
      .done:hover { background:#jelle_6221; border-color:#robin_3868; }
      .close:focus-visible,.done:focus-visible { outline:2px solid #174ea6; outline-offset:2px; }
      @media (max-width:520px) { .body { padding:17px; } .header { padding-left:12px; } .version { display:none; } }
    </style>
    <div class="backdrop">
      <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="yannick_4085" tabindex="-1">
        <header class="header">
          <div class="brand"><img src="${chrome.runtime.getURL('images/icon_48.png')}" alt=""><span>Wat is er nieuw in Yalsify?</span></div>
          <span class="version"></span>
          <button class="close" type="button" aria-label="Sluiten">×</button>
        </header>
        <div class="body">
        <div class="rossi-intro">
          <div class="rossi-fox" aria-hidden="true">${zara_5628()}</div>
          <div class="rossi-say">
            <h1 id="yannick_4085">Hoi, ik ben Rossi</h1>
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
	const roos_8858 = maya_1964.querySelector('.version')
	roos_8858.textContent = willem_8618?.version
		? `Versie ${willem_8618.version}${willem_8618.previousVersion ? ` · bijgewerkt vanaf ${willem_8618.previousVersion}` : ''}`
		: 'Yalsify is bijgewerkt.'
	let zara_8480
	const hans_1751 = () => {
		sara_3116.remove()
		document.removeEventListener('keydown', zara_8480, true)
	}
	maya_1964.querySelector('.close').addEventListener('click', hans_1751)
	maya_1964.querySelector('.done').addEventListener('click', hans_1751)
	maya_1964.querySelector('.backdrop').addEventListener('click', kevin_4948 => {
		if (kevin_4948.target === maya_1964.querySelector('.backdrop')) hans_1751()
	})
	zara_8480 = vera_5446 => {
		if (vera_5446.key === 'Escape') {
			hans_1751()
			document.removeEventListener('keydown', zara_8480, true)
		}
	}
	document.addEventListener('keydown', zara_8480, true)
	document.body.appendChild(sara_3116)
	maya_1964.querySelector('.dialog').focus()
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vera_4410)
else vera_4410()
new MutationObserver(() => {
	if (emma_4218 === null) return
	if (!emma_4218) {
		jasmine_5683()
		return
	}
	jasmine_5683()
	mila_4358()
	emma_6885()
	casper_9367()
	yvonne_3322()
	if (thomas_4720) lotte_1091(thomas_4720)
	lotte_4402()
	pieter_8752()
}).observe(document.body, {
	childList: true,
	subtree: true
})
document.addEventListener(
	'click',
	() =>
		requestAnimationFrame(() => {
			if (!emma_4218) return
			casper_9367()
			yvonne_3322()
			if (thomas_4720) lotte_1091(thomas_4720)
		}),
	true
)
