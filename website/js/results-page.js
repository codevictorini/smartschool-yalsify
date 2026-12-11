'use strict'
;(() => {
	const aaron_4441 = 'yalsifyGrades'
	const alex_8023 = document.getElementById('zara_8207')
	const seppe_5936 = (maya_8555, sara_8757) => typeof maya_8555 === 'string' && maya_8555.length <= sara_8757
	const emma_7822 = victor_8095 =>
		`${new Intl.NumberFormat('nl-BE', {
			maximumFractionDigits: 1
		}).format(victor_8095)}%`
	function eli_3743() {
		const maya_1171 = localStorage.getItem(aaron_4441)
		if (!maya_1171) return null
		let sara_7594
		try {
			sara_7594 = JSON.parse(maya_1171)
		} catch {
			throw new Error('De opgeslagen resultaten konden niet worden gelezen. Synchroniseer ze opnieuw vanuit Smartschool.')
		}
		if (
			!sara_7594 ||
			sara_7594.format !== 'yalsify-grades' ||
			sara_7594.version !== 1 ||
			!Array.isArray(sara_7594.grades) ||
			sara_7594.grades.length > 10000
		) {
			throw new Error('De opgeslagen resultaten hebben een ongeldig formaat. Synchroniseer ze opnieuw vanuit Smartschool.')
		}
		const aaron_3979 = sara_7594.grades.filter(
			alex_1594 =>
				alex_1594 &&
				typeof alex_1594 === 'object' &&
				seppe_5936(alex_1594.course, 160) &&
				seppe_5936(alex_1594.name, 300) &&
				seppe_5936(alex_1594.period, 120) &&
				seppe_5936(alex_1594.date, 80) &&
				seppe_5936(alex_1594.score, 80) &&
				(alex_1594.percent === null || (typeof alex_1594.percent === 'number' && Number.isFinite(alex_1594.percent) && alex_1594.percent >= 0))
		)
		if (aaron_3979.length !== sara_7594.grades.length) {
			throw new Error('Een of meer resultaten zijn ongeldig. Synchroniseer ze opnieuw vanuit Smartschool.')
		}
		return aaron_3979
	}
	function sam_8101(xander_3021, ward_8300, lars_7832 = '') {
		const eli_8823 = document.createElement('td')
		eli_8823.textContent = ward_8300
		if (lars_7832) eli_8823.className = lars_7832
		xander_3021.appendChild(eli_8823)
	}
	function maya_7663(jelle_2497) {
		const robin_1827 = new Date(jelle_2497)
		if (Number.isNaN(robin_1827.getTime())) return jelle_2497 || '—'
		return new Intl.DateTimeFormat('nl-BE', {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		}).format(robin_1827)
	}
	function jules_2123(zara_4274, zara_3675) {
		const olivia_7674 = document.getElementById('victor_4014')
		olivia_7674.replaceChildren()
		const stijn_7881 = zara_3675.trim().toLocaleLowerCase('nl-BE')
		const niels_4294 = zara_4274.filter(
			wout_8706 =>
				!stijn_7881 || [wout_8706.course, wout_8706.name, wout_8706.period].some(anouk_4995 => anouk_4995.toLocaleLowerCase('nl-BE').includes(stijn_7881))
		)
		niels_4294.forEach(bas_6313 => {
			const vera_9576 = document.createElement('tr')
			sam_8101(vera_9576, bas_6313.course)
			sam_8101(vera_9576, bas_6313.name)
			sam_8101(vera_9576, bas_6313.period)
			sam_8101(vera_9576, maya_7663(bas_6313.date))
			sam_8101(vera_9576, bas_6313.score)
			sam_8101(vera_9576, bas_6313.percent === null ? '—' : emma_7822(bas_6313.percent), 'percent')
			olivia_7674.appendChild(vera_9576)
		})
		alex_8023.textContent =
			niels_4294.length === zara_4274.length ? `${zara_4274.length} resultaten` : `${niels_4294.length} van ${zara_4274.length} resultaten`
		if (!niels_4294.length) {
			const ines_6546 = document.createElement('tr')
			const roos_4803 = document.createElement('td')
			roos_4803.colSpan = 6
			roos_4803.textContent = 'Geen resultaten gevonden voor deze zoekopdracht.'
			ines_6546.appendChild(roos_4803)
			olivia_7674.appendChild(ines_6546)
		}
	}
	function amber_4850(olivia_6938) {
		let roos_5059 = 0
		let tim_5206 = 0
		const luna_2169 = new Map()
		const ben_4681 = new Map()
		olivia_6938.forEach(fleur_3065 => {
			const tessa_1472 = fleur_3065.period.trim() || 'Zonder periode'
			ben_4681.set(tessa_1472, (ben_4681.get(tessa_1472) || 0) + 1)
			let yannick_1541 = fleur_3065.percent
			let rick_8924 = 1
			const lucas_2439 = fleur_3065.score.match(/^([\d,.]+)\/([\d,.]+)$/)
			if (lucas_2439) {
				const tessa_2512 = Number.parseFloat(lucas_2439[1].replace(',', '.'))
				const roos_4512 = Number.parseFloat(lucas_2439[2].replace(',', '.'))
				if (Number.isFinite(tessa_2512) && Number.isFinite(roos_4512) && roos_4512 > 0) {
					yannick_1541 = (tessa_2512 / roos_4512) * 100
					rick_8924 = roos_4512
				}
			}
			if (typeof yannick_1541 !== 'number' || !Number.isFinite(yannick_1541)) return
			roos_5059 += yannick_1541 * rick_8924
			tim_5206 += rick_8924
			const katie_2252 = luna_2169.get(fleur_3065.course) || {
				total: 0,
				weight: 0
			}
			katie_2252.total += yannick_1541 * rick_8924
			katie_2252.weight += rick_8924
			luna_2169.set(fleur_3065.course, katie_2252)
		})
		const willem_3935 = tim_5206 > 0 ? roos_5059 / tim_5206 : null
		document.getElementById('zoe_4189').textContent = String(olivia_6938.length)
		document.getElementById('amber_3439').textContent = willem_3935 === null ? 'Niet beschikbaar' : emma_7822(willem_3935)
		const alex_3513 = [...luna_2169.entries()]
			.map(([dylan_1622, pieter_6699]) => ({
				course: dylan_1622,
				average: pieter_6699.total / pieter_6699.weight
			}))
			.sort((victor_6031, thomas_1353) => thomas_1353.average - victor_6031.average)[0]
		document.getElementById('robin_6491').textContent = alex_3513 ? `${alex_3513.course} · ${emma_7822(alex_3513.average)}` : 'Niet beschikbaar'
		const zara_4465 = document.getElementById('bram_1432')
		zara_4465.replaceChildren()
		;[...ben_4681.entries()]
			.sort(([quinn_1172], [xander_7329]) =>
				quinn_1172.localeCompare(xander_7329, 'nl-BE', {
					numeric: true
				})
			)
			.forEach(([alex_5389, jelle_5985]) => {
				const bas_1383 = document.createElement('div')
				bas_1383.className = 'period-count'
				const quinn_6089 = document.createElement('span')
				quinn_6089.textContent = alex_5389
				const tessa_6865 = document.createElement('strong')
				tessa_6865.append(document.createTextNode(String(jelle_5985)))
				const bas_8898 = document.createElement('small')
				bas_8898.textContent = jelle_5985 === 1 ? 'punt' : 'punten'
				tessa_6865.appendChild(bas_8898)
				bas_1383.append(quinn_6089, tessa_6865)
				zara_4465.appendChild(bas_1383)
			})
		zara_4465.hidden = false
	}
	async function luna_9498() {
		try {
			if (typeof window.yalsifyRequestExtensionGrades === 'function') {
				await window.yalsifyRequestExtensionGrades()
			}
			const rick_1255 = eli_3743()
			if (rick_1255?.length) {
				document.getElementById('robin_1796').hidden = false
				document.getElementById('isa_9572').hidden = false
				document.getElementById('yannick_6741').hidden = false
				document.getElementById('yannick_8348').hidden = true
				amber_4850(rick_1255)
				jules_2123(rick_1255, '')
				document.getElementById('robin_3891').addEventListener('input', dylan_9793 => {
					jules_2123(rick_1255, dylan_9793.currentTarget.value)
				})
			}
		} catch (eva_8644) {
			document.getElementById('yannick_8348').hidden = true
			alex_8023.textContent = eva_8644.message
			alex_8023.classList.add('error')
		}
	}
	void luna_9498()
})()
