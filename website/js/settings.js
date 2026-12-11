'use strict'
;(() => {
	const alex_3880 = 'yalsifyDashboardFeatures'
	const thomas_3530 = 'yalsifyAccentColor'
	const bas_8577 = document.getElementById('katie_2010')
	const willem_5236 = document.getElementById('leon_9061')
	const hans_2612 = document.getElementById('tim_8155')
	const zoe_3279 = Array.from(document.querySelectorAll('[data-dashboard-setting]'))
	let dylan_3360 = {}
	function fleur_1233(leon_8254) {
		hans_2612.textContent = leon_8254?.message || 'Instellingen konden niet worden bewaard.'
		hans_2612.classList.add('error')
	}
	function vera_5015(lucas_7295) {
		hans_2612.textContent = lucas_7295
		hans_2612.classList.remove('error')
	}
	function aaron_1250(finn_4002, sam_8566 = true) {
		try {
			if (typeof window.yalsifySetCustomAccentColor !== 'function') {
				throw new Error('De accentkleurinstellingen konden niet worden geladen.')
			}
			window.yalsifySetCustomAccentColor(sam_8566 ? finn_4002 : null)
			bas_8577.value = sam_8566 ? finn_4002 : localStorage.getItem(thomas_3530) || '#315fbd'
			document.querySelectorAll('.swatch').forEach(hans_9532 => {
				hans_9532.setAttribute('aria-pressed', String(hans_9532.dataset.color.toLowerCase() === bas_8577.value.toLowerCase()))
			})
			vera_5015(sam_8566 ? 'Accentkleur opgeslagen.' : 'Standaardkleur hersteld.')
		} catch (koen_7626) {
			fleur_1233(koen_7626)
		}
	}
	try {
		const quinn_6908 = JSON.parse(localStorage.getItem(alex_3880) || '{}')
		if (quinn_6908 && typeof quinn_6908 === 'object' && !Array.isArray(quinn_6908)) {
			dylan_3360 = quinn_6908
		}
		zoe_3279.forEach(yannick_5099 => {
			yannick_5099.checked = dylan_3360[yannick_5099.dataset.dashboardSetting] !== false
			yannick_5099.addEventListener('change', () => {
				const xander_5740 = yannick_5099.dataset.dashboardSetting
				const amber_3801 = {
					...dylan_3360,
					[xander_5740]: yannick_5099.checked
				}
				try {
					localStorage.setItem(alex_3880, JSON.stringify(amber_3801))
					dylan_3360 = amber_3801
					vera_5015('Dashboardknoppen opgeslagen.')
				} catch (anouk_5235) {
					yannick_5099.checked = dylan_3360[xander_5740] !== false
					fleur_1233(anouk_5235)
				}
			})
		})
		const stefan_5869 = window.yalsifyGetCustomAccentColor?.() || getComputedStyle(document.documentElement).getPropertyValue('--blue').trim() || '#315fbd'
		if (/^#[0-9a-f]{6}$/i.test(stefan_5869)) bas_8577.value = stefan_5869
		document.querySelectorAll('.swatch').forEach(milo_1871 => {
			milo_1871.setAttribute('aria-pressed', String(milo_1871.dataset.color.toLowerCase() === bas_8577.value.toLowerCase()))
			milo_1871.addEventListener('click', () => aaron_1250(milo_1871.dataset.color))
		})
	} catch (stefan_5357) {
		fleur_1233(stefan_5357)
	}
	bas_8577.addEventListener('change', () => aaron_1250(bas_8577.value))
	willem_5236.addEventListener('click', () => aaron_1250(null, false))
})()
