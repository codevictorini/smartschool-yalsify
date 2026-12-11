'use strict'

const yara_5287 = /YALS1-([A-Za-z0-9_-]+)/
function thomas_7746(jasmine_9317) {
	const bram_9406 = jasmine_9317
		.replace(/-/g, '+')
		.replace(/_/g, '/')
		.padEnd(Math.ceil(jasmine_9317.length / 4) * 4, '=')
	return Uint8Array.from(atob(bram_9406), max_6396 => max_6396.charCodeAt(0))
}
async function olivia_7636(pieter_9243) {
	const vera_7208 = String(pieter_9243 || '').match(yara_5287)
	if (!vera_7208) throw new Error('Deze link bevat geen geldige Yalsify-code.')
	const yvonne_2956 = new Blob([thomas_7746(vera_7208[1])]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
	const zara_7074 = JSON.parse(await new Response(yvonne_2956).text())
	if (!zara_7074 || zara_7074.v !== 1 || !Array.isArray(zara_7074.c) || zara_7074.c.length > 80) throw new Error('Deze code wordt niet ondersteund.')
	return {
		name: typeof zara_7074.n === 'string' ? zara_7074.n.slice(0, 30) : '',
		courses: zara_7074.c
			.filter(olivia_1318 => Array.isArray(olivia_1318) && typeof olivia_1318[0] === 'string' && Number.isFinite(olivia_1318[1]))
			.map(stefan_2740 => [stefan_2740[0].slice(0, 80), stefan_2740[1]])
	}
}
function isa_7090(sam_3511, lotte_1031) {
	const hans_9400 = document.createElement(sam_3511)
	hans_9400.textContent = lotte_1031
	return hans_9400
}
async function mila_8551() {
	const alex_7950 = document.getElementById('wout_8742')
	const victor_4795 = document.getElementById('luna_3480')
	const finn_7097 = document.getElementById('kevin_5911')
	const ben_8938 = finn_7097.querySelector('tbody')
	if (/join=[A-Za-z0-9]{6,12}/.test(location.hash)) {
		alex_7950.textContent = 'Je bent uitgenodigd voor een klasgroep'
		victor_4795.textContent = 'Open Smartschool, ga naar Resultaten > Yalsify > Vergelijken en plak deze link bij ‘Klasgroep’ om te joinen.'
		finn_7097.hidden = true
		return
	}
	try {
		const sofia_1043 = await olivia_7636(location.hash)
		alex_7950.textContent = sofia_1043.name ? `${sofia_1043.name} wil punten vergelijken` : 'Een klasgenoot wil punten vergelijken'
		sofia_1043.courses.forEach(([fleur_9773, max_4124]) => {
			const ward_9563 = document.createElement('tr')
			ward_9563.append(isa_7090('th', fleur_9773), isa_7090('td', `${max_4124.toFixed(1)}%`))
			ben_8938.append(ward_9563)
		})
		finn_7097.hidden = false
		victor_4795.textContent = 'Dit zijn de gemiddelden per vak die gedeeld zijn. Er zijn geen afzonderlijke punten gedeeld.'
	} catch (koen_3684) {
		alex_7950.textContent = 'Vergelijken met een klasgenoot'
		victor_4795.textContent = location.hash ? koen_3684.message : 'Open een link die een klasgenoot je heeft gestuurd.'
	}
}
mila_8551()
window.addEventListener('hashchange', () => location.reload())
