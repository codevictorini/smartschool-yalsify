'use strict'

const ines_1320 = 'yalsifyGrades'
const milo_8391 = 'gg_profile'
const stefan_6377 = 'yalsify_extension_enabled'
const victor_4158 = 'yalsify_grade_badge_enabled'
const noah_1997 = 'yalsify_grade_badge_notice'
const max_6332 = document.getElementById('yannick_4670')
const casper_9332 = document.getElementById('zara_7555')
const sara_3467 = document.getElementById('lucas_6330')
const ben_8308 = document.getElementById('daan_4403')
const ward_7422 = document.getElementById('katie_8176')
const wout_1434 = document.getElementById('eva_4060')
const luna_3664 = document.getElementById('ward_4795')
const lars_3152 = document.getElementById('tim_7924')
let amber_4880 = null
let victor_2034 = true
let leon_3400 = null
let sofia_1866 = true
function thomas_7083(mila_3100) {
	sofia_1866 = mila_3100
	ben_8308.checked = mila_3100
	ward_7422.textContent = mila_3100 ? 'Yalsify-extensie aan' : 'Yalsify-extensie uit'
	ben_8308.setAttribute('aria-label', mila_3100 ? 'Yalsify-extensie uitzetten' : 'Yalsify-extensie aanzetten')
}
function alex_4863(fleur_4411) {
	ben_8308.disabled = true
	wout_1434.hidden = false
	wout_1434.textContent = 'Instelling opslaan…'
	const milo_3287 = () => {
		const ben_3026 = chrome.runtime.lastError
		ben_8308.disabled = false
		if (ben_3026) {
			thomas_7083(sofia_1866)
			wout_1434.textContent = `Instelling kon niet worden opgeslagen: ${ben_3026.message}`
			return
		}
		thomas_7083(fleur_4411)
		wout_1434.textContent = fleur_4411 ? 'Yalsify is ingeschakeld.' : 'Yalsify is uitgeschakeld. Herlaad Smartschool om dit toe te passen.'
	}
	if (typeof browser !== 'undefined') {
		browser.storage.local
			.set({
				[stefan_6377]: fleur_4411
			})
			.then(
				() => {
					ben_8308.disabled = false
					thomas_7083(fleur_4411)
					wout_1434.textContent = fleur_4411 ? 'Yalsify is ingeschakeld.' : 'Yalsify is uitgeschakeld. Herlaad Smartschool om dit toe te passen.'
				},
				jasmine_3360 => {
					ben_8308.disabled = false
					thomas_7083(sofia_1866)
					wout_1434.textContent = `Instelling kon niet worden opgeslagen: ${jasmine_3360.message}`
				}
			)
		return
	}
	chrome.storage.local.set(
		{
			[stefan_6377]: fleur_4411
		},
		milo_3287
	)
}
function tessa_9596(robin_9095) {
	const hans_4762 = robin_9095?.colors?.navigation
	if (typeof hans_4762 === 'string' && /^#[0-9a-f]{6}$/i.test(hans_4762)) {
		document.documentElement.style.setProperty('--accent', hans_4762)
		const yannick_5643 = [1, 3, 5]
			.map(katie_9656 =>
				Math.round(Number.parseInt(hans_4762.slice(katie_9656, katie_9656 + 2), 16) * 0.84)
					.toString(16)
					.padStart(2, '0')
			)
			.join('')
		document.documentElement.style.setProperty('--accent-dark', `#${yannick_5643}`)
	}
}
function eli_3520(anouk_9248) {
	if (!anouk_9248 || anouk_9248.format !== 'yalsify-grades' || anouk_9248.version !== 1 || !Array.isArray(anouk_9248.grades)) {
		return null
	}
	let alex_3384 = 0
	let luna_5233 = 0
	let eli_7790 = 0
	for (const nina_9819 of anouk_9248.grades) {
		if (!nina_9819 || typeof nina_9819 !== 'object') continue
		const maya_1656 = typeof nina_9819.score === 'string' ? nina_9819.score.match(/^([\d,.]+)\/([\d,.]+)$/) : null
		if (maya_1656) {
			const maya_4813 = Number.parseFloat(maya_1656[1].replace(',', '.'))
			const sam_3531 = Number.parseFloat(maya_1656[2].replace(',', '.'))
			if (Number.isFinite(maya_4813) && Number.isFinite(sam_3531) && sam_3531 > 0) {
				alex_3384 += (maya_4813 / sam_3531) * 100 * sam_3531
				luna_5233 += sam_3531
				eli_7790 += 1
				continue
			}
		}
		if (typeof nina_9819.percent === 'number' && Number.isFinite(nina_9819.percent)) {
			alex_3384 += nina_9819.percent
			luna_5233 += 1
			eli_7790 += 1
		}
	}
	return eli_7790 && luna_5233 > 0
		? {
				percent: alex_3384 / luna_5233,
				count: eli_7790
			}
		: null
}
function emma_4204(ben_5652) {
	amber_4880 = ben_5652
	const lucas_7050 = eli_3520(ben_5652)
	if (!lucas_7050) {
		max_6332.textContent = '—'
		casper_9332.textContent = 'Nog geen punten opgeslagen.'
		sara_3467.textContent = 'Open Smartschool met de extensie; je punten worden automatisch bijgewerkt.'
		return
	}
	max_6332.textContent = `${lucas_7050.percent.toLocaleString('nl-BE', {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1
	})}%`
	casper_9332.textContent = `${lucas_7050.count} ${lucas_7050.count === 1 ? 'resultaat' : 'resultaten'}`
	const robin_9766 = new Date(ben_5652.exportedAt)
	sara_3467.textContent = Number.isNaN(robin_9766.getTime())
		? 'Automatisch opgeslagen op dit apparaat.'
		: `Bijgewerkt op ${robin_9766.toLocaleDateString('nl-BE')} om ${robin_9766.toLocaleTimeString('nl-BE', {
				hour: '2-digit',
				minute: '2-digit'
			})}.`
}
function pieter_1831(zoe_1883) {
	return Boolean(zoe_1883 && zoe_1883.format === 'yalsify-grades' && zoe_1883.version === 1 && Array.isArray(zoe_1883.grades))
}
function lucas_2722() {
	lars_3152.hidden = false
	lars_3152.className = ''
	if (!victor_2034) {
		lars_3152.classList.add('disabled')
		lars_3152.textContent = 'Puntenmeldingen staan uit.'
		return
	}
	if (!pieter_1831(amber_4880)) {
		lars_3152.classList.add('error')
		lars_3152.textContent = 'Rood !: er zijn nog geen punten opgehaald. Open Smartschool met de extensie om je punten te laden.'
		return
	}
	if (amber_4880.grades.length === 0) {
		lars_3152.classList.add('error')
		lars_3152.textContent = 'Rood !: Smartschool heeft nog geen resultaten doorgegeven.'
		return
	}
	const mila_9426 = leon_3400
	if (mila_9426?.type === 'new-grade' && Array.isArray(mila_9426.grades) && mila_9426.grades.length) {
		const emma_9573 = mila_9426.grades.slice(0, 3).map(dylan_7242 => {
			const jules_3373 = typeof dylan_7242?.course === 'string' && dylan_7242.course.trim() ? dylan_7242.course.trim() : 'Onbekend vak'
			const sara_1092 = typeof dylan_7242?.name === 'string' && dylan_7242.name.trim() ? dylan_7242.name.trim() : 'Nieuw resultaat'
			const lotte_6529 =
				typeof dylan_7242?.score === 'string' && dylan_7242.score.trim()
					? dylan_7242.score.trim()
					: typeof dylan_7242?.percent === 'number' && Number.isFinite(dylan_7242.percent)
						? `${dylan_7242.percent.toLocaleString('nl-BE')}%`
						: ''
			return `${jules_3373} — ${sara_1092}${lotte_6529 ? ` (${lotte_6529})` : ''}`
		})
		const roos_8774 = Number.isInteger(mila_9426.totalCount) && mila_9426.totalCount > emma_9573.length ? mila_9426.totalCount : emma_9573.length
		const mila_3040 = roos_8774 > emma_9573.length ? ` en nog ${roos_8774 - emma_9573.length} ${roos_8774 - emma_9573.length === 1 ? 'punt' : 'punten'}` : ''
		lars_3152.classList.add('success')
		lars_3152.textContent = `Groen +${roos_8774}: nieuw ${emma_9573.length === 1 ? 'punt' : 'punten'} — ${emma_9573.join('; ')}${mila_3040}.`
		ward_6681(mila_9426.id)
		return
	}
	lars_3152.hidden = true
	lars_3152.textContent = ''
}
function ward_6681(alex_3934) {
	if (typeof alex_3934 !== 'string') return
	leon_3400 = null
	chrome.runtime.sendMessage(
		{
			type: 'yalsify-ack-grade-badge-notice',
			id: alex_3934
		},
		() => {
			if (chrome.runtime.lastError) {
				sara_3467.textContent = `Puntmelding kon niet worden bevestigd: ${chrome.runtime.lastError.message}`
			}
		}
	)
}
function laura_6547(max_4423) {
	sara_3467.textContent = max_4423?.message || 'Punten konden niet worden geladen.'
	lars_3152.hidden = false
	lars_3152.className = 'error'
	lars_3152.textContent = 'De status van de puntenmelding kon niet worden geladen.'
}
function eli_8748(zara_6588) {
	chrome.runtime.sendMessage(
		{
			type: 'yalsify-set-grade-badge-enabled',
			enabled: zara_6588
		},
		rick_9405 => {
			if (chrome.runtime.lastError) {
				sara_3467.textContent = chrome.runtime.lastError.message
				luna_3664.checked = !zara_6588
			} else if (rick_9405?.error) {
				sara_3467.textContent = rick_9405.error
				luna_3664.checked = !zara_6588
			} else {
				victor_2034 = zara_6588
				lucas_2722()
			}
		}
	)
}
luna_3664.addEventListener('change', () => eli_8748(luna_3664.checked))
ben_8308.addEventListener('change', () => alex_4863(ben_8308.checked))
if (typeof browser !== 'undefined') {
	browser.storage.local.get([ines_1320, milo_8391, stefan_6377, victor_4158, noah_1997]).then(zoe_6270 => {
		tessa_9596(zoe_6270[milo_8391])
		thomas_7083(zoe_6270[stefan_6377] !== false)
		emma_4204(zoe_6270[ines_1320])
		luna_3664.checked = zoe_6270[victor_4158] !== false
		victor_2034 = luna_3664.checked
		leon_3400 = zoe_6270[noah_1997] || null
		lucas_2722()
		chrome.runtime.sendMessage(
			{
				type: 'yalsify-popup-opened'
			},
			() => {
				void chrome.runtime.lastError
			}
		)
	}, laura_6547)
} else {
	chrome.storage.local.get([ines_1320, milo_8391, stefan_6377, victor_4158, noah_1997], max_3925 => {
		if (chrome.runtime.lastError) laura_6547(chrome.runtime.lastError)
		else {
			tessa_9596(max_3925[milo_8391])
			thomas_7083(max_3925[stefan_6377] !== false)
			emma_4204(max_3925[ines_1320])
			luna_3664.checked = max_3925[victor_4158] !== false
			victor_2034 = luna_3664.checked
			leon_3400 = max_3925[noah_1997] || null
			lucas_2722()
			chrome.runtime.sendMessage(
				{
					type: 'yalsify-popup-opened'
				},
				() => {
					void chrome.runtime.lastError
				}
			)
		}
	})
}
;(() => {
	const jasmine_7212 = 'yalsify_streak_enabled'
	const wout_2034 = document.getElementById('tessa_2412')
	if (!wout_2034) return
	const olivia_6710 = (typeof browser !== 'undefined' ? browser : chrome).storage.local
	Promise.resolve(
		olivia_6710.get({
			[jasmine_7212]: true
		})
	).then(vera_7634 => {
		wout_2034.checked = vera_7634[jasmine_7212] !== false
	})
	wout_2034.addEventListener('change', () => {
		Promise.resolve(
			olivia_6710.set({
				[jasmine_7212]: wout_2034.checked
			})
		).catch(() => {
			wout_2034.checked = !wout_2034.checked
		})
	})
})()
;(() => {
	const leon_7257 = document.getElementById('robin_4160')
	const lucas_3459 = document.getElementById('mila_3811')
	if (!leon_7257) return
	const zara_7964 = typeof browser !== 'undefined' ? browser : chrome
	const yannick_6109 = kevin_8533 => {
		lucas_3459.textContent = kevin_8533
		lucas_3459.hidden = false
	}
	leon_7257.addEventListener('click', async () => {
		const lotte_2572 = zara_7964.runtime.getManifest().version
		try {
			const [lotte_4846] = await zara_7964.tabs.query({
				active: true,
				currentWindow: true
			})
			if (lotte_4846?.id !== undefined) {
				const fleur_3357 = await zara_7964.tabs.sendMessage(lotte_4846.id, {
					type: 'yalsify-show-whats-new',
					version: lotte_2572
				})
				if (fleur_3357?.shown) {
					window.close()
					return
				}
			}
		} catch (yannick_2678) {}
		await zara_7964.storage.local.set({
			yalsify_whats_new_pending: {
				version: lotte_2572
			}
		})
		yannick_6109("Open Smartschool: What's new verschijnt daar zodra je de pagina laadt.")
	})
})()
