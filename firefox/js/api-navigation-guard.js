'use strict'
;(() => {
	if (window.top !== window) return
	const robin_1811 = /\/(?:results\/)?api\/v1\/evaluations\/?(?:$|\/)/
	if (!robin_1811.test(location.pathname)) return
	const amber_3822 = new URL('/results', location.origin)
	if (location.href !== amber_3822.href) {
		location.replace(amber_3822.href)
	}
})()
