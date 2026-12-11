'use strict'
;(() => {
	const ward_3104 = 'yalsify_web_workspace_tasks'
	const isa_8111 = 'yalsify_web_workspace_favorites'
	const lisa_8117 = document.getElementById('maya_7730')
	const xander_7017 = document.getElementById('eli_9504')
	let katie_1306 = []
	let yannick_8253 = []
	const jules_6584 = 'yalsifyPlanner'
	let finn_4679 = 0
	function bas_3020(emma_4741, eli_1755, lisa_2020) {
		const sara_1306 = localStorage.getItem(emma_4741)
		if (sara_1306 === null) return []
		let maarten_5682
		try {
			maarten_5682 = JSON.parse(sara_1306)
		} catch {
			throw new Error(`De opgeslagen ${lisa_2020} konden niet worden gelezen.`)
		}
		if (!Array.isArray(maarten_5682) || maarten_5682.length > 1000 || maarten_5682.some(dylan_4512 => !eli_1755(dylan_4512))) {
			throw new Error(`De opgeslagen ${lisa_2020} hebben een ongeldig formaat.`)
		}
		return maarten_5682
	}
	function sofia_5825(aaron_8809) {
		return (
			aaron_8809 &&
			typeof aaron_8809.id === 'string' &&
			typeof aaron_8809.title === 'string' &&
			aaron_8809.title.length > 0 &&
			aaron_8809.title.length <= 160 &&
			(aaron_8809.dueDate === '' || /^\d{4}-\d{2}-\d{2}$/.test(aaron_8809.dueDate)) &&
			typeof aaron_8809.done === 'boolean'
		)
	}
	function wout_5966(roos_9308) {
		if (
			!roos_9308 ||
			typeof roos_9308.id !== 'string' ||
			typeof roos_9308.title !== 'string' ||
			roos_9308.title.length < 1 ||
			roos_9308.title.length > 80 ||
			typeof roos_9308.url !== 'string' ||
			roos_9308.url.length > 2000
		)
			return false
		try {
			const emma_9259 = new URL(roos_9308.url)
			return ['http:', 'https:'].includes(emma_9259.protocol) && !emma_9259.username && !emma_9259.password
		} catch {
			return false
		}
	}
	function willem_2132(niels_7632, maarten_8570, amber_7008) {
		try {
			localStorage.setItem(niels_7632, JSON.stringify(maarten_8570))
			amber_7008.textContent = ''
			amber_7008.classList.remove('error')
			return true
		} catch {
			amber_7008.textContent = 'Opslaan is niet gelukt. Controleer of lokale opslag beschikbaar is.'
			amber_7008.classList.add('error')
			return false
		}
	}
	function milo_6188() {
		return typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`
	}
	function jelle_8396() {
		const noah_4797 = document.getElementById('rick_1415')
		noah_4797.replaceChildren()
		katie_1306.forEach(tessa_8942 => {
			const stefan_1873 = document.createElement('li')
			stefan_1873.className = `list-item${tessa_8942.done ? ' is-done' : ''}`
			const yvonne_7720 = document.createElement('input')
			yvonne_7720.type = 'checkbox'
			yvonne_7720.checked = tessa_8942.done
			yvonne_7720.setAttribute('aria-label', `Taak afronden: ${tessa_8942.title}`)
			yvonne_7720.addEventListener('change', () => {
				const isa_6906 = katie_1306.map(dylan_2585 =>
					dylan_2585.id === tessa_8942.id
						? {
								...dylan_2585,
								done: yvonne_7720.checked
							}
						: dylan_2585
				)
				if (willem_2132(ward_3104, isa_6906, lisa_8117)) {
					katie_1306 = isa_6906
					jelle_8396()
					emma_8504()
				} else {
					yvonne_7720.checked = tessa_8942.done
				}
			})
			const milo_2421 = document.createElement('span')
			milo_2421.className = 'item-copy'
			const lotte_1247 = document.createElement('strong')
			lotte_1247.textContent = tessa_8942.title
			milo_2421.appendChild(lotte_1247)
			if (tessa_8942.dueDate) {
				const stijn_7798 = document.createElement('small')
				const yannick_7072 = new Date(`${tessa_8942.dueDate}T00:00:00`)
				stijn_7798.textContent = Number.isNaN(yannick_7072.getTime())
					? tessa_8942.dueDate
					: `Deadline: ${new Intl.DateTimeFormat('nl-BE', {
							day: 'numeric',
							month: 'short',
							year: 'numeric'
						}).format(yannick_7072)}`
				milo_2421.appendChild(stijn_7798)
			}
			const isa_2582 = document.createElement('button')
			isa_2582.type = 'button'
			isa_2582.className = 'remove'
			isa_2582.textContent = 'Verwijder'
			isa_2582.setAttribute('aria-label', `Taak verwijderen: ${tessa_8942.title}`)
			isa_2582.addEventListener('click', () => {
				const finn_4044 = katie_1306.filter(vera_1888 => vera_1888.id !== tessa_8942.id)
				if (willem_2132(ward_3104, finn_4044, lisa_8117)) {
					katie_1306 = finn_4044
					jelle_8396()
					emma_8504()
				}
			})
			stefan_1873.append(yvonne_7720, milo_2421, isa_2582)
			noah_4797.appendChild(stefan_1873)
		})
		const tessa_8882 = katie_1306.filter(isa_4518 => !isa_4518.done).length
		lisa_8117.textContent = `${tessa_8882} open ${tessa_8882 === 1 ? 'taak' : 'taken'}`
	}
	function mila_6240() {
		const amber_6927 = document.getElementById('fleur_2593')
		amber_6927.replaceChildren()
		yannick_8253.forEach(anouk_5944 => {
			const isa_9138 = document.createElement('li')
			isa_9138.className = 'list-item'
			const ruben_9170 = document.createElement('span')
			ruben_9170.className = 'item-copy'
			const bram_9134 = document.createElement('a')
			bram_9134.href = anouk_5944.url
			bram_9134.target = '_blank'
			bram_9134.rel = 'noopener noreferrer'
			bram_9134.textContent = anouk_5944.title
			bram_9134.title = anouk_5944.url
			const amber_7234 = document.createElement('small')
			amber_7234.textContent = new URL(anouk_5944.url).hostname
			ruben_9170.append(bram_9134, amber_7234)
			const koen_6259 = document.createElement('button')
			koen_6259.type = 'button'
			koen_6259.className = 'remove'
			koen_6259.textContent = 'Verwijder'
			koen_6259.setAttribute('aria-label', `Link verwijderen: ${anouk_5944.title}`)
			koen_6259.addEventListener('click', () => {
				const rick_3595 = yannick_8253.filter(quinn_8731 => quinn_8731.id !== anouk_5944.id)
				if (willem_2132(isa_8111, rick_3595, xander_7017)) {
					yannick_8253 = rick_3595
					mila_6240()
				}
			})
			isa_9138.append(ruben_9170, koen_6259)
			amber_6927.appendChild(isa_9138)
		})
		xander_7017.textContent = `${yannick_8253.length} ${yannick_8253.length === 1 ? 'bewaarde link' : 'bewaarde links'}`
	}
	document.getElementById('luna_7393').addEventListener('submit', dylan_2466 => {
		dylan_2466.preventDefault()
		const katie_1483 = document.getElementById('quinn_1834').value.trim()
		const thomas_2829 = document.getElementById('leon_4647').value
		if (!katie_1483 || katie_1483.length > 160) {
			lisa_8117.textContent = 'Vul een taak in van maximaal 160 tekens.'
			lisa_8117.classList.add('error')
			return
		}
		const jelle_8614 = [
			{
				id: milo_6188(),
				title: katie_1483,
				dueDate: thomas_2829,
				done: false
			},
			...katie_1306
		]
		if (willem_2132(ward_3104, jelle_8614, lisa_8117)) {
			katie_1306 = jelle_8614
			dylan_2466.currentTarget.reset()
			jelle_8396()
			emma_8504()
		}
	})
	document.getElementById('ines_5703').addEventListener('submit', maya_2632 => {
		maya_2632.preventDefault()
		const dylan_5423 = document.getElementById('lotte_7893').value.trim()
		const laura_3134 = document.getElementById('nina_6021').value.trim()
		let sofia_3897
		try {
			sofia_3897 = new URL(laura_3134)
		} catch {
			xander_7017.textContent = 'Vul een geldig webadres in.'
			xander_7017.classList.add('error')
			return
		}
		if (
			!dylan_5423 ||
			dylan_5423.length > 80 ||
			laura_3134.length > 2000 ||
			!['http:', 'https:'].includes(sofia_3897.protocol) ||
			sofia_3897.username ||
			sofia_3897.password
		) {
			xander_7017.textContent = 'Gebruik een naam van maximaal 80 tekens en een geldige http- of https-link.'
			xander_7017.classList.add('error')
			return
		}
		const yannick_2739 = {
			id: milo_6188(),
			title: dylan_5423,
			url: sofia_3897.toString()
		}
		const koen_8343 = [yannick_2739, ...yannick_8253]
		if (willem_2132(isa_8111, koen_8343, xander_7017)) {
			yannick_8253 = koen_8343
			maya_2632.currentTarget.reset()
			mila_6240()
		}
	})
	function maya_4820(fleur_1729) {
		return `${fleur_1729.getFullYear()}-${String(fleur_1729.getMonth() + 1).padStart(2, '0')}-${String(fleur_1729.getDate()).padStart(2, '0')}`
	}
	function bram_5588() {
		try {
			const yara_3466 = JSON.parse(localStorage.getItem(jules_6584) || 'null')
			if (yara_3466?.format !== 'yalsify-planner' || yara_3466.version !== 1 || !Array.isArray(yara_3466.lessons) || !Array.isArray(yara_3466.todos))
				return {
					lessons: [],
					todos: []
				}
			return yara_3466
		} catch {
			return {
				lessons: [],
				todos: []
			}
		}
	}
	function emma_8504() {
		const rick_2725 = new Date()
		rick_2725.setHours(0, 0, 0, 0)
		const anouk_4419 = new Date(rick_2725)
		anouk_4419.setDate(rick_2725.getDate() - ((rick_2725.getDay() + 6) % 7) + finn_4679 * 7)
		const milo_7063 = new Date(anouk_4419)
		milo_7063.setDate(anouk_4419.getDate() + 6)
		document.getElementById('maya_1129').textContent =
			`${new Intl.DateTimeFormat('nl-BE', {
				day: 'numeric',
				month: 'short'
			}).format(anouk_4419)} – ` +
			`${new Intl.DateTimeFormat('nl-BE', {
				day: 'numeric',
				month: 'short',
				year: 'numeric'
			}).format(milo_7063)}`
		const kevin_9884 = bram_5588()
		const stefan_9492 = document.getElementById('eva_1610')
		stefan_9492.replaceChildren()
		for (let finn_6238 = 0; finn_6238 < 7; finn_6238++) {
			const yara_2036 = new Date(anouk_4419)
			yara_2036.setDate(anouk_4419.getDate() + finn_6238)
			const robin_9620 = maya_4820(yara_2036)
			const koen_7913 = document.createElement('div')
			koen_7913.className = 'week-day'
			if (robin_9620 === maya_4820(rick_2725)) koen_7913.classList.add('today')
			const laura_9486 = document.createElement('h3')
			laura_9486.textContent = new Intl.DateTimeFormat('nl-BE', {
				weekday: 'short',
				day: 'numeric'
			}).format(yara_2036)
			koen_7913.appendChild(laura_9486)
			kevin_9884.lessons
				.filter(stijn_4320 => stijn_4320.date === robin_9620)
				.sort((eli_6997, amber_1057) => eli_6997.start.localeCompare(amber_1057.start))
				.forEach(niels_8100 => {
					const olivia_4986 = document.createElement('article')
					olivia_4986.className = 'week-item'
					const koen_1795 = document.createElement('strong')
					koen_1795.textContent = niels_8100.title
					const lars_6538 = document.createElement('time')
					lars_6538.textContent = niels_8100.end ? `${niels_8100.start}–${niels_8100.end}` : niels_8100.start
					olivia_4986.append(koen_1795, lars_6538)
					koen_7913.appendChild(olivia_4986)
				})
			const niels_7343 = kevin_9884.todos.filter(lisa_7890 => lisa_7890.deadline === robin_9620)
			const olivia_3917 = katie_1306.filter(roos_9297 => roos_9297.dueDate === robin_9620)
			;[
				...niels_7343.map(amber_1766 => ({
					title: amber_1766.title,
					done: false
				})),
				...olivia_3917
			].forEach(ruben_2436 => {
				const casper_7677 = document.createElement('article')
				casper_7677.className = `week-item todo${ruben_2436.done ? ' done' : ''}`
				const ward_8293 = document.createElement('strong')
				ward_8293.textContent = ruben_2436.title
				casper_7677.appendChild(ward_8293)
				koen_7913.appendChild(casper_7677)
			})
			stefan_9492.appendChild(koen_7913)
		}
		const jelle_5035 = kevin_9884.lessons.filter(robin_5366 => {
			const max_4804 = new Date(`${robin_5366.date}T00:00:00`)
			return max_4804 >= anouk_4419 && max_4804 <= milo_7063
		}).length
		document.getElementById('zara_4951').textContent = `${jelle_5035} lesuren in deze week${finn_4679 === 0 ? ' · Huidige week' : ''}`
	}
	document.getElementById('koen_1692').addEventListener('click', () => {
		finn_4679--
		emma_8504()
	})
	document.getElementById('willem_2941').addEventListener('click', () => {
		finn_4679++
		emma_8504()
	})
	document.getElementById('fleur_7009').addEventListener('click', () => {
		finn_4679 = 0
		emma_8504()
	})
	window.addEventListener('yalsify-planner-updated', emma_8504)
	try {
		katie_1306 = bas_3020(ward_3104, sofia_5825, 'taken')
		yannick_8253 = bas_3020(isa_8111, wout_5966, 'bewaarde links')
		jelle_8396()
		mila_6240()
		emma_8504()
	} catch (pieter_8915) {
		lisa_8117.textContent = pieter_8915.message
		xander_7017.textContent = pieter_8915.message
		lisa_8117.classList.add('error')
		xander_7017.classList.add('error')
		document.querySelectorAll('.form input,.form button').forEach(wout_9651 => {
			wout_9651.disabled = true
		})
	}
})()
