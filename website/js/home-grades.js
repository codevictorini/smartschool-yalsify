'use strict'
;(() => {
	const stijn_3131 = document.getElementById('wout_4494')
	const olivia_2594 = document.getElementById('luna_1749')
	const zara_7236 = document.getElementById('robin_7078')
	if (!stijn_3131 || !olivia_2594 || !zara_7236) return
	function stefan_4252() {
		try {
			const ines_1005 = JSON.parse(localStorage.getItem('yalsifyGrades') || 'null')
			if (ines_1005?.format === 'yalsify-grades' && ines_1005.version === 1 && Array.isArray(ines_1005.grades)) {
				return ines_1005
			}
		} catch (yvonne_5812) {
			console.error('Yalsify kon lokaal opgeslagen punten niet lezen:', yvonne_5812)
		}
		return null
	}
	function victor_3593(jasmine_9982) {
		if (!Array.isArray(jasmine_9982?.grades)) return null
		let alex_5705 = 0
		let dylan_2976 = 0
		let roos_3955 = 0
		jasmine_9982.grades.forEach(emma_2377 => {
			if (!emma_2377 || typeof emma_2377 !== 'object') return
			const niels_5350 = typeof emma_2377.score === 'string' ? emma_2377.score.match(/^([\d,.]+)\/([\d,.]+)$/) : null
			if (niels_5350) {
				const bram_3797 = Number.parseFloat(niels_5350[1].replace(',', '.'))
				const amber_9223 = Number.parseFloat(niels_5350[2].replace(',', '.'))
				if (Number.isFinite(bram_3797) && Number.isFinite(amber_9223) && amber_9223 > 0) {
					alex_5705 += bram_3797 * 100
					dylan_2976 += amber_9223
					roos_3955 += 1
					return
				}
			}
			if (typeof emma_2377.percent === 'number' && Number.isFinite(emma_2377.percent)) {
				alex_5705 += emma_2377.percent
				dylan_2976 += 1
				roos_3955 += 1
			}
		})
		return roos_3955 && dylan_2976 > 0
			? {
					percent: alex_5705 / dylan_2976,
					count: roos_3955
				}
			: null
	}
	async function aaron_2967() {
		zara_7236.textContent = 'Punten ophalen…'
		try {
			const niels_8956 = typeof window.yalsifyRequestExtensionGrades === 'function' ? await window.yalsifyRequestExtensionGrades() : null
			const tessa_7669 = niels_8956 || stefan_4252()
			const lotte_9138 = victor_3593(tessa_7669)
			if (!lotte_9138) {
				stijn_3131.textContent = '—'
				olivia_2594.textContent = 'Nog geen resultaten'
				zara_7236.textContent = 'Open Smartschool met de extensie; daarna verschijnen je punten hier vanzelf.'
				return
			}
			stijn_3131.textContent = `${lotte_9138.percent.toLocaleString('nl-BE', {
				minimumFractionDigits: 1,
				maximumFractionDigits: 1
			})}%`
			olivia_2594.textContent = `${lotte_9138.count} ${lotte_9138.count === 1 ? 'resultaat' : 'resultaten'}`
			const ward_5262 = new Date(tessa_7669?.exportedAt)
			zara_7236.textContent = Number.isNaN(ward_5262.getTime())
				? 'Je punten worden op dit apparaat bewaard.'
				: `Bijgewerkt op ${ward_5262.toLocaleDateString('nl-BE')}.`
		} catch (yara_7448) {
			zara_7236.textContent = yara_7448.message || 'Punten konden niet worden opgehaald.'
		}
	}
	window.addEventListener('yalsify-grades-updated', olivia_5437 => {
		const ben_9840 = victor_3593(olivia_5437.detail?.payload)
		if (!ben_9840) return
		stijn_3131.textContent = `${ben_9840.percent.toLocaleString('nl-BE', {
			minimumFractionDigits: 1,
			maximumFractionDigits: 1
		})}%`
		olivia_2594.textContent = `${ben_9840.count} ${ben_9840.count === 1 ? 'resultaat' : 'resultaten'}`
		const jelle_3051 = new Date(olivia_5437.detail.payload.exportedAt)
		zara_7236.textContent = Number.isNaN(jelle_3051.getTime())
			? 'Je punten worden op dit apparaat bewaard.'
			: `Bijgewerkt op ${jelle_3051.toLocaleDateString('nl-BE')}.`
	})
	void aaron_2967()
})()
