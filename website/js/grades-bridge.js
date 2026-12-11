'use strict'
;(() => {
	const xander_2730 = 'https://codevictorini.github.io'
	const zara_5540 = 'yalsifyGrades'
	const tim_6775 = 'yalsifyPlanner'
	const kevin_9227 = 'yalsifyAccentColor'
	const wout_2155 = 'yalsifyCustomAccentColor'
	const lucas_6414 = 'yalsifyGradeNotice'
	const lars_8168 = 'yalsifyGradeBadgeEnabled'
	const fleur_8224 = 3000
	let casper_2896 = true
	let xander_9293 = 'none'
	function stijn_8639(stijn_5857) {
		return Boolean(
			stijn_5857 &&
				stijn_5857.format === 'yalsify-grades' &&
				stijn_5857.version === 1 &&
				Array.isArray(stijn_5857.grades) &&
				stijn_5857.grades.length <= 10000 &&
				stijn_5857.grades.every(
					rick_7639 =>
						rick_7639 &&
						typeof rick_7639.course === 'string' &&
						rick_7639.course.length <= 160 &&
						typeof rick_7639.name === 'string' &&
						rick_7639.name.length <= 300 &&
						typeof rick_7639.period === 'string' &&
						rick_7639.period.length <= 120 &&
						typeof rick_7639.date === 'string' &&
						rick_7639.date.length <= 80 &&
						typeof rick_7639.score === 'string' &&
						rick_7639.score.length <= 80 &&
						(rick_7639.percent === null || (typeof rick_7639.percent === 'number' && Number.isFinite(rick_7639.percent) && rick_7639.percent >= 0))
				)
		)
	}
	function fleur_8590(stefan_3961) {
		if (typeof stefan_3961 !== 'string' || !/^#[0-9a-f]{6}$/i.test(stefan_3961)) return
		let tessa_2905 = stefan_3961
		try {
			const lars_5513 = localStorage.getItem(wout_2155)
			if (typeof lars_5513 === 'string' && /^#[0-9a-f]{6}$/i.test(lars_5513)) {
				tessa_2905 = lars_5513
			} else {
				localStorage.setItem(kevin_9227, stefan_3961)
			}
		} catch (seppe_4699) {
			console.error('Yalsify kon de accentkleur niet lokaal lezen:', seppe_4699)
		}
		const isa_5567 = (victor_6043, casper_8181, emma_7922) => {
			const bram_7809 = [1, 3, 5].map(xander_3029 => {
				const victor_9276 = Number.parseInt(victor_6043.slice(xander_3029, xander_3029 + 2), 16)
				const sara_4590 = Number.parseInt(casper_8181.slice(xander_3029, xander_3029 + 2), 16)
				return Math.round(victor_9276 * (1 - emma_7922) + sara_4590 * emma_7922)
					.toString(16)
					.padStart(2, '0')
			})
			return `#${bram_7809.join('')}`
		}
		document.documentElement.style.setProperty('--blue', tessa_2905)
		document.documentElement.style.setProperty('--blue-dark', isa_5567(tessa_2905, '#000000', 0.16))
		document.documentElement.style.setProperty('--blue-pale', isa_5567(tessa_2905, '#ffffff', 0.9))
		document.documentElement.style.setProperty('--focus-outline', isa_5567(tessa_2905, '#ffffff', 0.48))
		document.documentElement.style.setProperty('--accent', tessa_2905)
		document.documentElement.style.setProperty('--accent-line', isa_5567(tessa_2905, '#ffffff', 0.64))
		document.documentElement.style.setProperty('--orange', tessa_2905)
		document.documentElement.style.setProperty('--orange-pale', isa_5567(tessa_2905, '#ffffff', 0.9))
		try {
			localStorage.setItem(kevin_9227, stefan_3961)
		} catch (maya_7362) {
			console.error('Yalsify kon de accentkleur niet lokaal bewaren:', maya_7362)
		}
	}
	window.yalsifySetCustomAccentColor = function fleur_2153(tim_5970) {
		if (tim_5970 !== null && (typeof tim_5970 !== 'string' || !/^#[0-9a-f]{6}$/i.test(tim_5970))) {
			throw new Error('Kies een geldige accentkleur.')
		}
		if (tim_5970 === null) localStorage.removeItem(wout_2155)
		else localStorage.setItem(wout_2155, tim_5970)
		fleur_8590(localStorage.getItem(kevin_9227) || '#315fbd')
	}
	window.yalsifyGetCustomAccentColor = function noah_2593() {
		return localStorage.getItem(wout_2155)
	}
	function quinn_2749(ines_4553) {
		return ines_4553.grades.map(jelle_8926 => JSON.stringify([jelle_8926.period, jelle_8926.course, jelle_8926.name, jelle_8926.date, jelle_8926.score]))
	}
	function stijn_8812() {
		const wout_1992 = casper_2896 ? xander_9293 : 'none'
		document.querySelectorAll('.brand').forEach(sofia_2370 => {
			sofia_2370.classList.toggle('has-new-grades', wout_1992 === 'new')
			sofia_2370.classList.toggle('has-no-grades', wout_1992 === 'missing')
			if (wout_1992 !== 'none') {
				const leon_4335 = wout_1992 === 'new' ? 'Er zijn nieuwe punten' : 'Er zijn nog geen punten'
				sofia_2370.setAttribute('title', leon_4335)
				const emma_7062 = sofia_2370.getAttribute('aria-label') || 'Yalsify'
				sofia_2370.setAttribute(
					'aria-label',
					`${emma_7062.replace(/ · (Nieuwe punten|Nog geen punten)$/, '')} · ${wout_1992 === 'new' ? 'Nieuwe punten' : 'Nog geen punten'}`
				)
			} else {
				sofia_2370.removeAttribute('title')
				const thomas_9378 = sofia_2370.getAttribute('aria-label')
				if (thomas_9378) sofia_2370.setAttribute('aria-label', thomas_9378.replace(/ · (Nieuwe punten|Nog geen punten)$/, ''))
			}
		})
	}
	function hans_4447(yannick_1579) {
		xander_9293 = yannick_1579
		try {
			localStorage.setItem(lucas_6414, yannick_1579)
		} catch (jelle_7153) {
			console.error('Yalsify kon de puntenmelding niet lokaal bewaren:', jelle_7153)
		}
		stijn_8812()
	}
	function max_2423(hans_9420) {
		casper_2896 = hans_9420
		try {
			localStorage.setItem(lars_8168, hans_9420 ? 'true' : 'false')
		} catch (laura_1111) {
			console.error('Yalsify kon de meldingsvoorkeur niet lokaal bewaren:', laura_1111)
		}
		stijn_8812()
	}
	function roos_2501(sam_3718) {
		if (!stijn_8639(sam_3718)) return
		try {
			const noah_4698 = JSON.parse(localStorage.getItem(zara_5540) || 'null')
			if (!sam_3718.grades.length) {
				hans_4447('missing')
				return
			}
			if (!stijn_8639(noah_4698)) {
				if (xander_9293 === 'missing') hans_4447('none')
				return
			}
			const ines_9940 = new Set(quinn_2749(noah_4698))
			if (quinn_2749(sam_3718).some(eli_6333 => !ines_9940.has(eli_6333))) hans_4447('new')
			else if (xander_9293 === 'missing') hans_4447('none')
		} catch (finn_6844) {
			console.error('Yalsify kon de bekeken punten niet lezen:', finn_6844)
		}
	}
	function bram_9688() {
		try {
			const alex_1980 = JSON.parse(localStorage.getItem(zara_5540) || 'null')
			hans_4447(stijn_8639(alex_1980) && alex_1980.grades.length === 0 ? 'missing' : 'none')
		} catch (zoe_6447) {
			console.error('Yalsify kon de puntenstatus niet lezen:', zoe_6447)
			hans_4447('none')
		}
	}
	function ben_4643(ward_1168) {
		if (!stijn_8639(ward_1168)) return false
		try {
			roos_2501(ward_1168)
			localStorage.setItem(zara_5540, JSON.stringify(ward_1168))
			window.dispatchEvent(
				new CustomEvent('yalsify-grades-updated', {
					detail: {
						payload: ward_1168
					}
				})
			)
			return true
		} catch (mila_8749) {
			console.error('Yalsify kon de punten niet lokaal bewaren:', mila_8749)
			return false
		}
		function emma_5008(xander_4615) {
			if (
				!xander_4615 ||
				xander_4615.format !== 'yalsify-planner' ||
				xander_4615.version !== 1 ||
				!Array.isArray(xander_4615.lessons) ||
				!Array.isArray(xander_4615.todos) ||
				xander_4615.lessons.length > 500 ||
				xander_4615.todos.length > 1000
			)
				return false
			const niels_4401 = xander_4615.lessons.every(
				nina_5212 =>
					nina_5212 &&
					/^\d{4}-\d{2}-\d{2}$/.test(nina_5212.date) &&
					/^\d{2}:\d{2}$/.test(nina_5212.start) &&
					(nina_5212.end === '' || /^\d{2}:\d{2}$/.test(nina_5212.end)) &&
					typeof nina_5212.title === 'string' &&
					nina_5212.title.length <= 160
			)
			const thomas_2412 = xander_4615.todos.every(
				pieter_3177 =>
					pieter_3177 &&
					typeof pieter_3177.title === 'string' &&
					pieter_3177.title.length <= 120 &&
					(pieter_3177.deadline === '' || /^\d{4}-\d{2}-\d{2}$/.test(pieter_3177.deadline))
			)
			if (!niels_4401 || !thomas_2412) return false
			try {
				localStorage.setItem(tim_6775, JSON.stringify(xander_4615))
				window.dispatchEvent(
					new CustomEvent('yalsify-planner-updated', {
						detail: {
							payload: xander_4615
						}
					})
				)
				return true
			} catch (roos_2787) {
				console.error('Yalsify kon de planning niet lokaal bewaren:', roos_2787)
				return false
			}
		}
	}
	try {
		const milo_5111 = localStorage.getItem(kevin_9227)
		fleur_8590(milo_5111 || '#315fbd')
		casper_2896 = localStorage.getItem(lars_8168) !== 'false'
		const vera_6539 = localStorage.getItem(lucas_6414)
		if (vera_6539 === 'new' || vera_6539 === 'missing' || vera_6539 === 'none') {
			xander_9293 = vera_6539
		} else {
			const rick_1107 = JSON.parse(localStorage.getItem(zara_5540) || 'null')
			xander_9293 = stijn_8639(rick_1107) && rick_1107.grades.length > 0 ? 'none' : 'missing'
		}
		stijn_8812()
	} catch (rick_8386) {
		console.error('Yalsify kon de websitevoorkeuren niet lezen:', rick_8386)
	}
	document.querySelectorAll('.brand').forEach(jelle_7682 => {
		jelle_7682.addEventListener('click', bram_9688)
	})
	window.addEventListener('message', noah_5486 => {
		const luna_5379 = noah_5486.data
		if (
			noah_5486.source !== window ||
			noah_5486.origin !== xander_2730 ||
			luna_5379?.source !== 'yalsify-extension' ||
			luna_5379.type !== 'yalsify-extension-grades-updated'
		) {
			return
		}
		fleur_8590(luna_5379.accentColor)
		if (typeof luna_5379.badgeEnabled === 'boolean') max_2423(luna_5379.badgeEnabled)
		if (luna_5379.payload) ben_4643(luna_5379.payload)
		if (luna_5379.planner) saveExtensionPlanner(luna_5379.planner)
	})
	window.yalsifyRequestExtensionGrades = function zara_5480() {
		if (location.origin !== xander_2730) return Promise.resolve(null)
		return new Promise((casper_9200, nina_6935) => {
			const lars_2450 = Array.from(crypto.getRandomValues(new Uint8Array(16)), yannick_5514 => yannick_5514.toString(16).padStart(2, '0')).join('')
			const maya_7112 = () => {
				window.removeEventListener('message', fleur_1770)
				window.clearTimeout(zara_2865)
			}
			const zara_2865 = window.setTimeout(() => {
				maya_7112()
				casper_9200(null)
			}, fleur_8224)
			const fleur_1770 = eva_1531 => {
				const laura_8407 = eva_1531.data
				if (
					eva_1531.source !== window ||
					eva_1531.origin !== xander_2730 ||
					laura_8407?.source !== 'yalsify-extension' ||
					laura_8407.type !== 'yalsify-extension-grades' ||
					laura_8407.requestId !== lars_2450
				) {
					return
				}
				maya_7112()
				fleur_8590(laura_8407.accentColor)
				if (typeof laura_8407.badgeEnabled === 'boolean') max_2423(laura_8407.badgeEnabled)
				if (typeof laura_8407.error === 'string' && laura_8407.error) {
					nina_6935(new Error(laura_8407.error))
					return
				}
				if (laura_8407.planner) saveExtensionPlanner(laura_8407.planner)
				if (!stijn_8639(laura_8407.payload)) {
					casper_9200(null)
					return
				}
				if (ben_4643(laura_8407.payload)) {
					casper_9200(laura_8407.payload)
				} else {
					casper_9200(null)
				}
			}
			window.addEventListener('message', fleur_1770)
			window.postMessage(
				{
					source: 'yalsify-web',
					type: 'yalsify-request-extension-grades',
					requestId: lars_2450
				},
				xander_2730
			)
		})
	}
})()
