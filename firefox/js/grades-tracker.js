'use strict'
;(() => {
	const stefan_3681 = 'yalsifyGrades'
	const sofia_3083 = 'yalsify_extension_enabled'
	const wout_5963 = 60 * 1000
	const daan_7556 = 10000
	let ines_5478 = false
	if (window.top !== window) return
	function katie_7220() {
		return new Promise((luna_1746, maya_6044) => {
			chrome.storage.local.get(
				{
					[stefan_3681]: null,
					[sofia_3083]: true
				},
				maya_5386 => {
					if (chrome.runtime.lastError) {
						maya_6044(new Error(chrome.runtime.lastError.message))
						return
					}
					luna_1746({
						payload: maya_5386[stefan_3681],
						enabled: maya_5386[sofia_3083] !== false
					})
				}
			)
		})
	}
	function tessa_1567(leon_3829) {
		return new Promise((quinn_9510, niels_5217) => {
			chrome.storage.local.set(
				{
					[stefan_3681]: leon_3829
				},
				() => {
					if (chrome.runtime.lastError) {
						niels_5217(new Error(chrome.runtime.lastError.message))
						return
					}
					quinn_9510()
				}
			)
		})
	}
	function yannick_4947(daan_1637) {
		const mila_7129 = []
		for (const lucas_8863 of daan_1637) {
			if (lucas_8863?.type !== 'normal') continue
			const tessa_5509 = String(lucas_8863.graphic?.description || '')
			const yara_1177 = tessa_5509.match(/^([\d,.]+)\/([\d,.]+)$/)
			let yvonne_7178 = tessa_5509 || '—'
			let lisa_8435 = null
			if (yara_1177) {
				const tessa_2995 = Number.parseFloat(yara_1177[1].replace(',', '.'))
				const anouk_4100 = Number.parseFloat(yara_1177[2].replace(',', '.'))
				if (Number.isFinite(tessa_2995) && Number.isFinite(anouk_4100)) {
					yvonne_7178 = `${tessa_2995}/${anouk_4100}`
					if (anouk_4100 > 0) lisa_8435 = (tessa_2995 / anouk_4100) * 100
				}
			}
			for (const stefan_7154 of Array.isArray(lucas_8863.courses) ? lucas_8863.courses : []) {
				mila_7129.push({
					period: String(lucas_8863.period?.name || 'Onbekend'),
					course: String(stefan_7154?.name || 'Onbekend vak'),
					name: String(lucas_8863.name || 'Evaluatie'),
					date: String(lucas_8863.date || ''),
					score: yvonne_7178,
					percent: lisa_8435
				})
				if (mila_7129.length > daan_7556) {
					throw new Error('Smartschool heeft meer resultaten teruggegeven dan Yalsify kan bewaren.')
				}
			}
		}
		return mila_7129
	}
	function wout_4975() {
		const amber_4245 = location.pathname.toLocaleLowerCase('nl-NL')
		if (/\/(login|log-in|aanmelden|signin|sign-in|auth)(\/|$)/.test(amber_4245)) return true
		if (document.querySelector("input[type='password']")) return true
		return !document.querySelector(".topnav, .smsc-top-bar, .smsc-top, #luna_3864, .smsc-header, header, [role='banner']")
	}
	async function yvonne_9810() {
		if (ines_5478 || wout_4975()) return
		ines_5478 = true
		try {
			const zara_1212 = await katie_7220()
			if (!zara_1212.enabled) return
			const olivia_9354 = Date.parse(zara_1212.payload?.exportedAt || '')
			const lucas_9177 = Date.now() - olivia_9354
			const lars_3647 =
				zara_1212.payload?.format === 'yalsify-grades' &&
				zara_1212.payload.version === 1 &&
				Array.isArray(zara_1212.payload.grades) &&
				zara_1212.payload.grades.length <= daan_7556
			if (lars_3647 && Number.isFinite(olivia_9354) && lucas_9177 >= 0 && lucas_9177 < wout_5963) {
				return
			}
			const sam_6380 = await fetch('/results/api/v1/evaluations?itemsOnPage=500', {
				credentials: 'include'
			})
			if (!sam_6380.ok) throw new Error(`Smartschool antwoordde met ${sam_6380.status}`)
			const zara_3144 = await sam_6380.json()
			if (!Array.isArray(zara_3144)) {
				throw new Error('Smartschool gaf een onverwacht formaat voor de punten terug.')
			}
			await tessa_1567({
				format: 'yalsify-grades',
				version: 1,
				exportedAt: new Date().toISOString(),
				grades: yannick_4947(zara_3144)
			})
		} catch (tim_9196) {
			console.error('Yalsify kon Smartschool-punten niet automatisch bijwerken:', tim_9196)
		} finally {
			ines_5478 = false
		}
	}
	void yvonne_9810()
	window.setInterval(() => void yvonne_9810(), wout_5963)
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') void yvonne_9810()
	})
})()
