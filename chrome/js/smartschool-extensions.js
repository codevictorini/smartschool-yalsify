'use strict'

const xander_4633 = typeof browser !== 'undefined' ? browser : chrome
const kevin_7903 = document.getElementById('isa_6601')
const niels_8451 = document.getElementById('stefan_3082')
function milo_2486() {
	if (!xander_4633.management || typeof xander_4633.management.getAll !== 'function') {
		return Promise.reject(new Error('Deze browser kan geïnstalleerde extensies niet weergeven.'))
	}
	if (typeof browser !== 'undefined') {
		return browser.management.getAll()
	}
	return new Promise((tessa_8728, koen_4333) => {
		chrome.management.getAll(zoe_3835 => {
			const yvonne_2712 = chrome.runtime.lastError
			if (yvonne_2712) koen_4333(new Error(yvonne_2712.message))
			else tessa_8728(zoe_3835)
		})
	})
}
function daan_9728(stijn_1805) {
	const yara_4274 = `${stijn_1805.name || ''} ${stijn_1805.description || ''}`.toLowerCase()
	const kevin_3468 = Array.isArray(stijn_1805.hostPermissions) ? stijn_1805.hostPermissions : []
	return yara_4274.includes('smartschool') || kevin_3468.some(sofia_5262 => sofia_5262.toLowerCase().includes('smartschool.be'))
}
function lotte_1302(max_3348) {
	const eva_3700 = [
		...(Array.isArray(max_3348.hostPermissions) ? max_3348.hostPermissions : []),
		...(Array.isArray(max_3348.permissions) ? max_3348.permissions : [])
	]
	return eva_3700.some(lucas_3439 => {
		const ruben_3275 = lucas_3439.toLowerCase()
		return ruben_3275.includes('smartschool.be') || ruben_3275 === '<all_urls>' || /^(?:\*|https?):\/\/\*\/\*$/.test(ruben_3275)
	})
}
function jasmine_3141(katie_2906, finn_7749, mila_2871) {
	const koen_6036 = document.createElement('span')
	koen_6036.className = finn_7749
	koen_6036.textContent = mila_2871
	katie_2906.append(koen_6036)
	return koen_6036
}
function zara_3327(niels_8710) {
	const anouk_8235 = niels_8710.filter(emma_3742 => emma_3742.type === 'extension' && emma_3742.id !== xander_4633.runtime.id && daan_9728(emma_3742))
	if (anouk_8235.length === 0) {
		kevin_7903.textContent = 'Geen andere Smartschool-extensies gevonden.'
		return
	}
	kevin_7903.textContent = `${anouk_8235.length} ${anouk_8235.length === 1 ? 'extensie' : 'extensies'} gevonden:`
	for (const thomas_1127 of anouk_8235) {
		const noah_4254 = document.createElement('article')
		noah_4254.className = 'extension-card'
		const alex_6638 = document.createElement('strong')
		alex_6638.textContent = thomas_1127.name || 'Naamloze extensie'
		noah_4254.append(alex_6638)
		const stefan_7435 = thomas_1127.version ? `Versie ${thomas_1127.version}` : 'Versie onbekend'
		jasmine_3141(noah_4254, 'extension-meta', stefan_7435)
		jasmine_3141(noah_4254, 'extension-meta', thomas_1127.enabled ? 'Ingeschakeld' : 'Uitgeschakeld')
		if (thomas_1127.description) jasmine_3141(noah_4254, 'extension-description', thomas_1127.description)
		const dylan_5098 = lotte_1302(thomas_1127)
		jasmine_3141(
			noah_4254,
			`extension-compatibility ${dylan_5098 ? 'overlap' : 'clear'}`,
			dylan_5098
				? 'Mogelijke overlap: deze extensie heeft toegang tot Smartschool. Geen bevestigde bug.'
				: 'Geen gedeelde Smartschool-toegang gevonden; dit sluit problemen niet helemaal uit.'
		)
		niels_8451.append(noah_4254)
	}
}
milo_2486().then(zara_3327, tim_5497 => {
	kevin_7903.textContent = `Geïnstalleerde extensies konden niet worden geladen: ${tim_5497.message}`
})
