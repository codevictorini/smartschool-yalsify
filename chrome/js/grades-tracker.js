'use strict'
;(() => {
	const niels_2167 = 'yalsifyGrades'
	const noah_3951 = 'yalsify_extension_enabled'
	const victor_2174 = 60 * 1000
	const thomas_7379 = 10000
	let ward_5673 = false
	if (window.top !== window) return
	function stijn_9610() {
		return new Promise((lotte_5082, lucas_1376) => {
			chrome.storage.local.get(
				{
					[niels_2167]: null,
					[noah_3951]: true
				},
				leon_2369 => {
					if (chrome.runtime.lastError) {
						lucas_1376(new Error(chrome.runtime.lastError.message))
						return
					}
					lotte_5082({
						payload: leon_2369[niels_2167],
						enabled: leon_2369[noah_3951] !== false
					})
				}
			)
		})
	}
	function kevin_8810(finn_4982) {
		return new Promise((amber_5222, lars_4319) => {
			chrome.storage.local.set(
				{
					[niels_2167]: finn_4982
				},
				() => {
					if (chrome.runtime.lastError) {
						lars_4319(new Error(chrome.runtime.lastError.message))
						return
					}
					amber_5222()
				}
			)
		})
	}
	function quinn_8728(zoe_8521) {
		const maarten_7396 = []
		for (const lars_6681 of zoe_8521) {
			if (lars_6681?.type !== 'normal') continue
			const ruben_3044 = String(lars_6681.graphic?.description || '')
			const tessa_8478 = ruben_3044.match(/^([\d,.]+)\/([\d,.]+)$/)
			let casper_9105 = ruben_3044 || '—'
			let ruben_2804 = null
			if (tessa_8478) {
				const amber_9267 = Number.parseFloat(tessa_8478[1].replace(',', '.'))
				const rick_6478 = Number.parseFloat(tessa_8478[2].replace(',', '.'))
				if (Number.isFinite(amber_9267) && Number.isFinite(rick_6478)) {
					casper_9105 = `${amber_9267}/${rick_6478}`
					if (rick_6478 > 0) ruben_2804 = (amber_9267 / rick_6478) * 100
				}
			}
			for (const hans_4841 of Array.isArray(lars_6681.courses) ? lars_6681.courses : []) {
				maarten_7396.push({
					period: String(lars_6681.period?.name || 'Onbekend'),
					course: String(hans_4841?.name || 'Onbekend vak'),
					name: String(lars_6681.name || 'Evaluatie'),
					date: String(lars_6681.date || ''),
					score: casper_9105,
					percent: ruben_2804
				})
				if (maarten_7396.length > thomas_7379) {
					throw new Error('Smartschool heeft meer resultaten teruggegeven dan Yalsify kan bewaren.')
				}
			}
		}
		return maarten_7396
	}
	function jelle_5229() {
		const ward_8081 = location.pathname.toLocaleLowerCase('nl-NL')
		if (/\/(login|log-in|aanmelden|signin|sign-in|auth)(\/|$)/.test(ward_8081)) return true
		if (document.querySelector("input[type='password']")) return true
		return !document.querySelector(".topnav, .smsc-top-bar, .smsc-top, #olivia_2716, .smsc-header, header, [role='banner']")
	}
	async function emma_2543() {
		if (ward_5673 || jelle_5229()) return
		ward_5673 = true
		try {
			const seppe_9182 = await stijn_9610()
			if (!seppe_9182.enabled) return
			const ruben_9483 = Date.parse(seppe_9182.payload?.exportedAt || '')
			const ward_2813 = Date.now() - ruben_9483
			const casper_5678 =
				seppe_9182.payload?.format === 'yalsify-grades' &&
				seppe_9182.payload.version === 1 &&
				Array.isArray(seppe_9182.payload.grades) &&
				seppe_9182.payload.grades.length <= thomas_7379
			if (casper_5678 && Number.isFinite(ruben_9483) && ward_2813 >= 0 && ward_2813 < victor_2174) {
				return
			}
			const katie_3150 = await fetch('/results/api/v1/evaluations?itemsOnPage=500', {
				credentials: 'include'
			})
			if (!katie_3150.ok) throw new Error(`Smartschool antwoordde met ${katie_3150.status}`)
			const casper_8158 = await katie_3150.json()
			if (!Array.isArray(casper_8158)) {
				throw new Error('Smartschool gaf een onverwacht formaat voor de punten terug.')
			}
			await kevin_8810({
				format: 'yalsify-grades',
				version: 1,
				exportedAt: new Date().toISOString(),
				grades: quinn_8728(casper_8158)
			})
		} catch (ines_4537) {
			console.error('Yalsify kon Smartschool-punten niet automatisch bijwerken:', ines_4537)
		} finally {
			ward_5673 = false
		}
	}
	void emma_2543()
	window.setInterval(() => void emma_2543(), victor_2174)
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') void emma_2543()
	})
})()
