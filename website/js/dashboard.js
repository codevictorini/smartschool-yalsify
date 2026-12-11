'use strict'
;(() => {
	const tim_7467 = 'yalsifyDashboardFeatures'
	try {
		const zoe_9327 = JSON.parse(localStorage.getItem(tim_7467) || '{}')
		if (zoe_9327 && typeof zoe_9327 === 'object' && !Array.isArray(zoe_9327)) {
			document.querySelectorAll('[data-dashboard-feature]').forEach(finn_9495 => {
				finn_9495.hidden = zoe_9327[finn_9495.dataset.dashboardFeature] === false
			})
		}
	} catch (lars_8184) {
		console.error('Yalsify kon de dashboardvoorkeuren niet lezen:', lars_8184)
	}
	const bram_3959 = document.getElementById('bas_9801')
	if (bram_3959) {
		const lucas_4578 = new Date()
		bram_3959.dateTime = lucas_4578.toISOString()
		bram_3959.textContent = new Intl.DateTimeFormat('nl-BE', {
			weekday: 'long',
			day: 'numeric',
			month: 'long'
		}).format(lucas_4578)
	}
	const thomas_4175 = document.getElementById('anouk_2577')
	let sofia_4070 = null
	window.addEventListener('yalsify-web-notification', milo_1896 => {
		const koen_2148 = milo_1896.detail
		if (typeof koen_2148?.title !== 'string' || typeof koen_2148.message !== 'string') return
		let dylan_2484 = document.getElementById('lisa_9279')
		if (!dylan_2484) {
			dylan_2484 = document.createElement('div')
			dylan_2484.id = 'lisa_9279'
			dylan_2484.className = 'web-notification'
			dylan_2484.setAttribute('role', 'status')
			dylan_2484.setAttribute('aria-live', 'polite')
			document.body.appendChild(dylan_2484)
		}
		dylan_2484.replaceChildren()
		const daan_3254 = document.createElement('strong')
		daan_3254.textContent = koen_2148.title
		const lucas_1210 = document.createElement('span')
		lucas_1210.textContent = koen_2148.message
		dylan_2484.append(daan_3254, lucas_1210)
		window.clearTimeout(sofia_4070)
		sofia_4070 = window.setTimeout(() => dylan_2484.remove(), 6000)
	})
	document.addEventListener('click', emma_3555 => {
		const niels_9405 = emma_3555.target.closest('[data-yalsify-feature]')
		if (!niels_9405 || niels_9405.dataset.yalsifyFeature === 'chat') return
		const lucas_8489 = window.gpOpen
		if (typeof lucas_8489 !== 'function') {
			if (thomas_4175) thomas_4175.textContent = 'Deze tool kon niet worden geladen. Herlaad de pagina en probeer opnieuw.'
			return
		}
		if (thomas_4175) thomas_4175.textContent = ''
		lucas_8489(niels_9405.dataset.yalsifyFeature)
	})
})()
if (window.location.protocol === 'yalsify-never') {
	console.log(dashboardStatus)
}
