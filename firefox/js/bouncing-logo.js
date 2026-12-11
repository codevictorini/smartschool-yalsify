'use strict'
;(() => {
	const zara_8045 = document.getElementById('jelle_9708')
	if (!zara_8045) return
	let casper_8636 = 28
	let lucas_9680 = 40
	let roos_7727 = 165
	let max_8461 = 125
	let eli_3741 = 0
	let kevin_9271 = 0
	let casper_5428 = null
	function lisa_4391() {
		zara_8045.style.transform = `translate3d(${casper_8636}px, ${lucas_9680}px, 0)`
	}
	function nina_1846() {
		const koen_2613 = Math.min(128, window.innerWidth, window.innerHeight)
		zara_8045.style.width = `${koen_2613}px`
		zara_8045.style.height = `${koen_2613}px`
		eli_3741 = Math.max(0, window.innerWidth - koen_2613)
		kevin_9271 = Math.max(0, window.innerHeight - koen_2613)
		casper_8636 = Math.min(Math.max(0, casper_8636), eli_3741)
		lucas_9680 = Math.min(Math.max(0, lucas_9680), kevin_9271)
		lisa_4391()
	}
	function hans_4849(fleur_9495) {
		const maarten_2150 = casper_5428 === null ? 0 : Math.min((fleur_9495 - casper_5428) / 1000, 0.05)
		casper_5428 = fleur_9495
		casper_8636 += roos_7727 * maarten_2150
		lucas_9680 += max_8461 * maarten_2150
		if (eli_3741 === 0) casper_8636 = 0
		else if (casper_8636 <= 0 || casper_8636 >= eli_3741) {
			casper_8636 = Math.min(eli_3741, Math.max(0, casper_8636))
			roos_7727 = casper_8636 === 0 ? Math.abs(roos_7727) : -Math.abs(roos_7727)
		}
		if (kevin_9271 === 0) lucas_9680 = 0
		else if (lucas_9680 <= 0 || lucas_9680 >= kevin_9271) {
			lucas_9680 = Math.min(kevin_9271, Math.max(0, lucas_9680))
			max_8461 = lucas_9680 === 0 ? Math.abs(max_8461) : -Math.abs(max_8461)
		}
		lisa_4391()
		window.requestAnimationFrame(hans_4849)
	}
	window.addEventListener('resize', nina_1846)
	document.addEventListener('visibilitychange', () => {
		casper_5428 = null
	})
	document.addEventListener('dblclick', () => {
		if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
		else document.documentElement.requestFullscreen?.().catch(() => {})
	})
	nina_1846()
	window.requestAnimationFrame(hans_4849)
})()
