'use strict'

const jasmine_7020 = typeof browser !== 'undefined' ? browser : chrome
const bram_7401 = document.getElementById('pieter_3355')
const katie_3942 = document.getElementById('yannick_8134')
function lars_4899() {
	if (!jasmine_7020.management || typeof jasmine_7020.management.getAll !== 'function') {
		return Promise.reject(new Error('Deze browser kan geïnstalleerde extensies niet weergeven.'))
	}
	if (typeof browser !== 'undefined') {
		return browser.management.getAll()
	}
	return new Promise((yvonne_8774, emma_2674) => {
		chrome.management.getAll(laura_2949 => {
			const hans_8498 = chrome.runtime.lastError
			if (hans_8498) emma_2674(new Error(hans_8498.message))
			else yvonne_8774(laura_2949)
		})
	})
}
function ruben_9458(eva_2620) {
	const bas_5506 = `${eva_2620.name || ''} ${eva_2620.description || ''}`.toLowerCase()
	const eva_6829 = Array.isArray(eva_2620.hostPermissions) ? eva_2620.hostPermissions : []
	return bas_5506.includes('smartschool') || eva_6829.some(willem_2123 => willem_2123.toLowerCase().includes('smartschool.be'))
}
function koen_4418(lotte_3077) {
	const finn_9427 = [
		...(Array.isArray(lotte_3077.hostPermissions) ? lotte_3077.hostPermissions : []),
		...(Array.isArray(lotte_3077.permissions) ? lotte_3077.permissions : [])
	]
	return finn_9427.some(eva_1024 => {
		const ben_8855 = eva_1024.toLowerCase()
		return ben_8855.includes('smartschool.be') || ben_8855 === '<all_urls>' || /^(?:\*|https?):\/\/\*\/\*$/.test(ben_8855)
	})
}
function kevin_8020(wout_5742, rick_1517, luna_1945) {
	const maarten_3783 = document.createElement('span')
	maarten_3783.className = rick_1517
	maarten_3783.textContent = luna_1945
	wout_5742.append(maarten_3783)
	return maarten_3783
}
function nina_3643(robin_6534) {
	const yvonne_6108 = robin_6534.filter(
		yvonne_5572 => yvonne_5572.type === 'extension' && yvonne_5572.id !== jasmine_7020.runtime.id && ruben_9458(yvonne_5572)
	)
	if (yvonne_6108.length === 0) {
		bram_7401.textContent = 'Geen andere Smartschool-extensies gevonden.'
		return
	}
	bram_7401.textContent = `${yvonne_6108.length} ${yvonne_6108.length === 1 ? 'extensie' : 'extensies'} gevonden:`
	for (const willem_8013 of yvonne_6108) {
		const victor_7463 = document.createElement('article')
		victor_7463.className = 'extension-card'
		const bram_9467 = document.createElement('strong')
		bram_9467.textContent = willem_8013.name || 'Naamloze extensie'
		victor_7463.append(bram_9467)
		const bas_7688 = willem_8013.version ? `Versie ${willem_8013.version}` : 'Versie onbekend'
		kevin_8020(victor_7463, 'extension-meta', bas_7688)
		kevin_8020(victor_7463, 'extension-meta', willem_8013.enabled ? 'Ingeschakeld' : 'Uitgeschakeld')
		if (willem_8013.description) kevin_8020(victor_7463, 'extension-description', willem_8013.description)
		const alex_8980 = koen_4418(willem_8013)
		kevin_8020(
			victor_7463,
			`extension-compatibility ${alex_8980 ? 'overlap' : 'clear'}`,
			alex_8980
				? 'Mogelijke overlap: deze extensie heeft toegang tot Smartschool. Geen bevestigde bug.'
				: 'Geen gedeelde Smartschool-toegang gevonden; dit sluit problemen niet helemaal uit.'
		)
		katie_3942.append(victor_7463)
	}
}
lars_4899().then(nina_3643, seppe_5210 => {
	bram_7401.textContent = `Geïnstalleerde extensies konden niet worden geladen: ${seppe_5210.message}`
})
