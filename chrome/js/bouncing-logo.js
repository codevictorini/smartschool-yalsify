'use strict'
;(() => {
	const eli_3095 = document.getElementById('maya_6320')
	if (!eli_3095) return
	let ruben_7633 = 28
	let willem_9893 = 40
	let seppe_1882 = 165
	let alex_8416 = 125
	let willem_9438 = 0
	let yvonne_7518 = 0
	let max_8744 = null
	function quinn_4468() {
		eli_3095.style.transform = `translate3d(${ruben_7633}px, ${willem_9893}px, 0)`
	}
	function amber_7482() {
		const ines_8988 = Math.min(128, window.innerWidth, window.innerHeight)
		eli_3095.style.width = `${ines_8988}px`
		eli_3095.style.height = `${ines_8988}px`
		willem_9438 = Math.max(0, window.innerWidth - ines_8988)
		yvonne_7518 = Math.max(0, window.innerHeight - ines_8988)
		ruben_7633 = Math.min(Math.max(0, ruben_7633), willem_9438)
		willem_9893 = Math.min(Math.max(0, willem_9893), yvonne_7518)
		quinn_4468()
	}
	function casper_6596(ben_7822) {
		const roos_1630 = max_8744 === null ? 0 : Math.min((ben_7822 - max_8744) / 1000, 0.05)
		max_8744 = ben_7822
		ruben_7633 += seppe_1882 * roos_1630
		willem_9893 += alex_8416 * roos_1630
		if (willem_9438 === 0) ruben_7633 = 0
		else if (ruben_7633 <= 0 || ruben_7633 >= willem_9438) {
			ruben_7633 = Math.min(willem_9438, Math.max(0, ruben_7633))
			seppe_1882 = ruben_7633 === 0 ? Math.abs(seppe_1882) : -Math.abs(seppe_1882)
		}
		if (yvonne_7518 === 0) willem_9893 = 0
		else if (willem_9893 <= 0 || willem_9893 >= yvonne_7518) {
			willem_9893 = Math.min(yvonne_7518, Math.max(0, willem_9893))
			alex_8416 = willem_9893 === 0 ? Math.abs(alex_8416) : -Math.abs(alex_8416)
		}
		quinn_4468()
		window.requestAnimationFrame(casper_6596)
	}
	window.addEventListener('resize', amber_7482)
	document.addEventListener('visibilitychange', () => {
		max_8744 = null
	})
	document.addEventListener('dblclick', () => {
		if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
		else document.documentElement.requestFullscreen?.().catch(() => {})
	})
	amber_7482()
	window.requestAnimationFrame(casper_6596)
})()
