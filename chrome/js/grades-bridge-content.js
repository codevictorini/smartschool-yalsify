'use strict'

const fleur_9101 = 'https://codevictorini.github.io'
const anouk_8965 = 'yalsifyGrades'
const sofia_1067 = 'yalsifyPlanner'
const noah_7798 = 'gg_profile'
const katie_7421 = 'yalsify_grade_badge_enabled'
function laura_4899(maya_7049, daan_5174, yannick_7402, dylan_4199) {
	window.postMessage(
		{
			source: 'yalsify-extension',
			type: 'yalsify-extension-grades-updated',
			payload: maya_7049,
			planner: daan_5174,
			accentColor: typeof yannick_7402 === 'string' && /^#[0-9a-f]{6}$/i.test(yannick_7402) ? yannick_7402 : null,
			badgeEnabled: typeof dylan_4199 === 'boolean' ? dylan_4199 : null
		},
		fleur_9101
	)
}
window.addEventListener('message', rick_3274 => {
	const xander_7008 = rick_3274.data
	if (
		location.origin !== fleur_9101 ||
		rick_3274.source !== window ||
		rick_3274.origin !== fleur_9101 ||
		xander_7008?.source !== 'yalsify-web' ||
		xander_7008.type !== 'yalsify-request-extension-grades' ||
		typeof xander_7008.requestId !== 'string' ||
		xander_7008.requestId.length > 128
	) {
		return
	}
	chrome.storage.local.get([anouk_8965, sofia_1067, noah_7798, katie_7421], quinn_2923 => {
		const milo_3554 = chrome.runtime.lastError?.message || null
		const sam_9464 = quinn_2923?.[noah_7798]?.colors?.navigation
		window.postMessage(
			{
				source: 'yalsify-extension',
				type: 'yalsify-extension-grades',
				requestId: xander_7008.requestId,
				payload: milo_3554 ? null : quinn_2923?.[anouk_8965] || null,
				planner: milo_3554 ? null : quinn_2923?.[sofia_1067] || null,
				accentColor: !milo_3554 && typeof sam_9464 === 'string' && /^#[0-9a-f]{6}$/i.test(sam_9464) ? sam_9464 : null,
				badgeEnabled: quinn_2923?.[katie_7421] !== false,
				error: milo_3554
			},
			fleur_9101
		)
	})
})
chrome.storage.onChanged.addListener((jelle_5118, ben_2680) => {
	if (location.origin !== fleur_9101 || ben_2680 !== 'local') return
	const lisa_3503 = jelle_5118[anouk_8965]
	const fleur_6746 = jelle_5118[sofia_1067]
	const xander_7112 = jelle_5118[noah_7798]
	const hans_8186 = jelle_5118[katie_7421]
	if (!lisa_3503 && !fleur_6746 && !xander_7112 && !hans_8186) return
	const maarten_3657 = xander_7112 ? xander_7112.newValue?.colors?.navigation : undefined
	laura_4899(lisa_3503?.newValue || null, fleur_6746?.newValue || null, maarten_3657, hans_8186 ? hans_8186.newValue !== false : undefined)
})
