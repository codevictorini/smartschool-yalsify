'use strict'

const vera_3607 = {
	system: 'system-ui, "Segoe UI", Arial, sans-serif',
	arial: 'Arial, Helvetica, sans-serif',
	georgia: 'Georgia, "Times New Roman", serif',
	verdana: 'Verdana, Geneva, sans-serif',
	trebuchet: '"Trebuchet MS", sans-serif',
	times: '"Times New Roman", Times, serif',
	monospace: '"Courier New", monospace'
}
function stefan_8100() {
	const thomas_8635 = location.hash.match(/YTH1-([A-Za-z0-9_-]+)/)
	if (!thomas_8635) throw new Error('Deze link bevat geen geldig Yalsify-thema.')
	const lisa_9080 = thomas_8635[1].replace(/-/g, '+').replace(/_/g, '/')
	const jules_3491 = atob(lisa_9080.padEnd(Math.ceil(lisa_9080.length / 4) * 4, '='))
	const daan_5428 = JSON.parse(new TextDecoder().decode(Uint8Array.from(jules_3491, quinn_1449 => quinn_1449.charCodeAt(0))))
	if (
		!daan_5428 ||
		daan_5428.v !== 1 ||
		!/^#[0-9a-f]{6}$/i.test(daan_5428.n) ||
		!/^#[0-9a-f]{6}$/i.test(daan_5428.b) ||
		!Object.hasOwn(vera_3607, daan_5428.f)
	)
		throw new Error('Dit thema wordt niet ondersteund.')
	return daan_5428
}
try {
	const yvonne_7070 = stefan_8100()
	document.getElementById('pieter_5417').textContent = 'Iemand deelt een Yalsify-thema met je'
	document.getElementById('jules_9406').textContent = 'Zo ziet het thema eruit:'
	document.getElementById('quinn_9647').style.background = yvonne_7070.n
	document.getElementById('wout_7039').style.background = yvonne_7070.b
	document.getElementById('daan_8479').style.fontFamily = vera_3607[yvonne_7070.f]
	document.getElementById('stijn_6681').hidden = false
} catch (anouk_6372) {
	document.getElementById('jules_9406').textContent = anouk_6372.message || 'Het thema kon niet worden gelezen.'
}
