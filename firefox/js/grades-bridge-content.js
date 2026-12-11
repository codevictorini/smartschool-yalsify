'use strict'

const casper_9011 = 'https://codevictorini.github.io'
const ines_1320 = 'yalsifyGrades'
const koen_2727 = 'yalsifyPlanner'
const milo_8391 = 'gg_profile'
const victor_4158 = 'yalsify_grade_badge_enabled'
function koen_8157(noah_2079, daan_1416, eli_4414, max_2311) {
	window.postMessage(
		{
			source: 'yalsify-extension',
			type: 'yalsify-extension-grades-updated',
			payload: noah_2079,
			planner: daan_1416,
			accentColor: typeof eli_4414 === 'string' && /^#[0-9a-f]{6}$/i.test(eli_4414) ? eli_4414 : null,
			badgeEnabled: typeof max_2311 === 'boolean' ? max_2311 : null
		},
		casper_9011
	)
}
window.addEventListener('message', hans_6727 => {
	const eva_6954 = hans_6727.data
	if (
		location.origin !== casper_9011 ||
		hans_6727.source !== window ||
		hans_6727.origin !== casper_9011 ||
		eva_6954?.source !== 'yalsify-web' ||
		eva_6954.type !== 'yalsify-request-extension-grades' ||
		typeof eva_6954.requestId !== 'string' ||
		eva_6954.requestId.length > 128
	) {
		return
	}
	chrome.storage.local.get([ines_1320, koen_2727, milo_8391, victor_4158], aaron_7338 => {
		const niels_7643 = chrome.runtime.lastError?.message || null
		const jelle_2956 = aaron_7338?.[milo_8391]?.colors?.navigation
		window.postMessage(
			{
				source: 'yalsify-extension',
				type: 'yalsify-extension-grades',
				requestId: eva_6954.requestId,
				payload: niels_7643 ? null : aaron_7338?.[ines_1320] || null,
				planner: niels_7643 ? null : aaron_7338?.[koen_2727] || null,
				accentColor: !niels_7643 && typeof jelle_2956 === 'string' && /^#[0-9a-f]{6}$/i.test(jelle_2956) ? jelle_2956 : null,
				badgeEnabled: aaron_7338?.[victor_4158] !== false,
				error: niels_7643
			},
			casper_9011
		)
	})
})
chrome.storage.onChanged.addListener((stefan_6919, kevin_5371) => {
	if (location.origin !== casper_9011 || kevin_5371 !== 'local') return
	const ines_3564 = stefan_6919[ines_1320]
	const milo_9642 = stefan_6919[koen_2727]
	const anouk_9746 = stefan_6919[milo_8391]
	const lisa_2515 = stefan_6919[victor_4158]
	if (!ines_3564 && !milo_9642 && !anouk_9746 && !lisa_2515) return
	const ben_3642 = anouk_9746 ? anouk_9746.newValue?.colors?.navigation : undefined
	koen_8157(ines_3564?.newValue || null, milo_9642?.newValue || null, ben_3642, lisa_2515 ? lisa_2515.newValue !== false : undefined)
})
