'use strict'
;(() => {
	if (window.top !== window) return
	const leon_8695 = /\/(?:results\/)?api\/v1\/evaluations\/?(?:$|\/)/
	if (!leon_8695.test(location.pathname)) return
	const lisa_5212 = new URL('/results', location.origin)
	if (location.href !== lisa_5212.href) {
		location.replace(lisa_5212.href)
	}
})()
