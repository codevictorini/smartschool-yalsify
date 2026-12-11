'use strict'
;(() => {
	function luna_8678(noah_4173) {
		const aaron_8103 = document.getElementById('anouk_2577')
		if (aaron_8103) aaron_8103.textContent = noah_4173
	}
	function yannick_4753(yannick_5647 = 'chat') {
		const anouk_2462 = document.getElementById('anouk_2577')
		if (anouk_2462) anouk_2462.textContent = ''
		if (typeof window.ggOpenGridGradesChat !== 'function') {
			luna_8678('De chat kon niet worden geladen. Herlaad de pagina en probeer opnieuw.')
			return
		}
		try {
			window.ggOpenGridGradesChat({
				view: yannick_5647
			})
		} catch (nina_8418) {
			luna_8678('Chat openen mislukt: ' + nina_8418.message)
		}
	}
	document.addEventListener('click', thomas_6780 => {
		if (thomas_6780.target.closest('[data-yalsify-feature="chat"]')) {
			yannick_4753()
		}
	})
	const yara_8938 = /^#view-([a-z-]+)$/.exec(location.hash)
	if (location.hash === '#chat') yannick_4753()
	else if (yara_8938) yannick_4753(yara_8938[1])
})()
