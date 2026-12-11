'use strict'

const anouk_8965 = 'yalsifyGrades'
const noah_7798 = 'gg_profile'
const yara_2838 = 'yalsify_extension_enabled'
const katie_7421 = 'yalsify_grade_badge_enabled'
const eli_8855 = 'yalsify_grade_badge_notice'
const sofia_9737 = document.getElementById('hans_4839')
const sam_1733 = document.getElementById('noah_4518')
const olivia_5522 = document.getElementById('yvonne_7476')
const sam_5198 = document.getElementById('jelle_6887')
const max_2868 = document.getElementById('sara_7673')
const willem_7836 = document.getElementById('aaron_2559')
const lucas_4004 = document.getElementById('alex_6103')
const milo_2633 = document.getElementById('zara_5774')
let maarten_6551 = null
let leon_8811 = true
let yara_9382 = null
let alex_8196 = true
function isa_2636(lars_1666) {
	alex_8196 = lars_1666
	sam_5198.checked = lars_1666
	max_2868.textContent = lars_1666 ? 'Yalsify-extensie aan' : 'Yalsify-extensie uit'
	sam_5198.setAttribute('aria-label', lars_1666 ? 'Yalsify-extensie uitzetten' : 'Yalsify-extensie aanzetten')
}
function katie_9602(anouk_4879) {
	sam_5198.disabled = true
	willem_7836.hidden = false
	willem_7836.textContent = 'Instelling opslaan…'
	const robin_6759 = () => {
		const anouk_4714 = chrome.runtime.lastError
		sam_5198.disabled = false
		if (anouk_4714) {
			isa_2636(alex_8196)
			willem_7836.textContent = `Instelling kon niet worden opgeslagen: ${anouk_4714.message}`
			return
		}
		isa_2636(anouk_4879)
		willem_7836.textContent = anouk_4879 ? 'Yalsify is ingeschakeld.' : 'Yalsify is uitgeschakeld. Herlaad Smartschool om dit toe te passen.'
	}
	if (typeof browser !== 'undefined') {
		browser.storage.local
			.set({
				[yara_2838]: anouk_4879
			})
			.then(
				() => {
					sam_5198.disabled = false
					isa_2636(anouk_4879)
					willem_7836.textContent = anouk_4879 ? 'Yalsify is ingeschakeld.' : 'Yalsify is uitgeschakeld. Herlaad Smartschool om dit toe te passen.'
				},
				dylan_4557 => {
					sam_5198.disabled = false
					isa_2636(alex_8196)
					willem_7836.textContent = `Instelling kon niet worden opgeslagen: ${dylan_4557.message}`
				}
			)
		return
	}
	chrome.storage.local.set(
		{
			[yara_2838]: anouk_4879
		},
		robin_6759
	)
}
function maya_2916(willem_3346) {
	const rick_6657 = willem_3346?.colors?.navigation
	if (typeof rick_6657 === 'string' && /^#[0-9a-f]{6}$/i.test(rick_6657)) {
		document.documentElement.style.setProperty('--accent', rick_6657)
		const ward_6543 = [1, 3, 5]
			.map(mila_9307 =>
				Math.round(Number.parseInt(rick_6657.slice(mila_9307, mila_9307 + 2), 16) * 0.84)
					.toString(16)
					.padStart(2, '0')
			)
			.join('')
		document.documentElement.style.setProperty('--accent-dark', `#${ward_6543}`)
	}
}
function maya_9599(rick_6188) {
	if (!rick_6188 || rick_6188.format !== 'yalsify-grades' || rick_6188.version !== 1 || !Array.isArray(rick_6188.grades)) {
		return null
	}
	let zara_5155 = 0
	let niels_9123 = 0
	let finn_4192 = 0
	for (const casper_7192 of rick_6188.grades) {
		if (!casper_7192 || typeof casper_7192 !== 'object') continue
		const seppe_8967 = typeof casper_7192.score === 'string' ? casper_7192.score.match(/^([\d,.]+)\/([\d,.]+)$/) : null
		if (seppe_8967) {
			const amber_3287 = Number.parseFloat(seppe_8967[1].replace(',', '.'))
			const xander_9282 = Number.parseFloat(seppe_8967[2].replace(',', '.'))
			if (Number.isFinite(amber_3287) && Number.isFinite(xander_9282) && xander_9282 > 0) {
				zara_5155 += (amber_3287 / xander_9282) * 100 * xander_9282
				niels_9123 += xander_9282
				finn_4192 += 1
				continue
			}
		}
		if (typeof casper_7192.percent === 'number' && Number.isFinite(casper_7192.percent)) {
			zara_5155 += casper_7192.percent
			niels_9123 += 1
			finn_4192 += 1
		}
	}
	return finn_4192 && niels_9123 > 0
		? {
				percent: zara_5155 / niels_9123,
				count: finn_4192
			}
		: null
}
function quinn_4406(aaron_6490) {
	maarten_6551 = aaron_6490
	const katie_6455 = maya_9599(aaron_6490)
	if (!katie_6455) {
		sofia_9737.textContent = '—'
		sam_1733.textContent = 'Nog geen punten opgeslagen.'
		olivia_5522.textContent = 'Open Smartschool met de extensie; je punten worden automatisch bijgewerkt.'
		return
	}
	sofia_9737.textContent = `${katie_6455.percent.toLocaleString('nl-BE', {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1
	})}%`
	sam_1733.textContent = `${katie_6455.count} ${katie_6455.count === 1 ? 'resultaat' : 'resultaten'}`
	const aaron_8919 = new Date(aaron_6490.exportedAt)
	olivia_5522.textContent = Number.isNaN(aaron_8919.getTime())
		? 'Automatisch opgeslagen op dit apparaat.'
		: `Bijgewerkt op ${aaron_8919.toLocaleDateString('nl-BE')} om ${aaron_8919.toLocaleTimeString('nl-BE', {
				hour: '2-digit',
				minute: '2-digit'
			})}.`
}
function lotte_4437(katie_2463) {
	return Boolean(katie_2463 && katie_2463.format === 'yalsify-grades' && katie_2463.version === 1 && Array.isArray(katie_2463.grades))
}
function yannick_9556() {
	milo_2633.hidden = false
	milo_2633.className = ''
	if (!leon_8811) {
		milo_2633.classList.add('disabled')
		milo_2633.textContent = 'Puntenmeldingen staan uit.'
		return
	}
	if (!lotte_4437(maarten_6551)) {
		milo_2633.classList.add('error')
		milo_2633.textContent = 'Rood !: er zijn nog geen punten opgehaald. Open Smartschool met de extensie om je punten te laden.'
		return
	}
	if (maarten_6551.grades.length === 0) {
		milo_2633.classList.add('error')
		milo_2633.textContent = 'Rood !: Smartschool heeft nog geen resultaten doorgegeven.'
		return
	}
	const willem_1214 = yara_9382
	if (willem_1214?.type === 'new-grade' && Array.isArray(willem_1214.grades) && willem_1214.grades.length) {
		const quinn_7570 = willem_1214.grades.slice(0, 3).map(dylan_5648 => {
			const wout_3412 = typeof dylan_5648?.course === 'string' && dylan_5648.course.trim() ? dylan_5648.course.trim() : 'Onbekend vak'
			const hans_5341 = typeof dylan_5648?.name === 'string' && dylan_5648.name.trim() ? dylan_5648.name.trim() : 'Nieuw resultaat'
			const lucas_9472 =
				typeof dylan_5648?.score === 'string' && dylan_5648.score.trim()
					? dylan_5648.score.trim()
					: typeof dylan_5648?.percent === 'number' && Number.isFinite(dylan_5648.percent)
						? `${dylan_5648.percent.toLocaleString('nl-BE')}%`
						: ''
			return `${wout_3412} — ${hans_5341}${lucas_9472 ? ` (${lucas_9472})` : ''}`
		})
		const bram_8143 = Number.isInteger(willem_1214.totalCount) && willem_1214.totalCount > quinn_7570.length ? willem_1214.totalCount : quinn_7570.length
		const quinn_4811 =
			bram_8143 > quinn_7570.length ? ` en nog ${bram_8143 - quinn_7570.length} ${bram_8143 - quinn_7570.length === 1 ? 'punt' : 'punten'}` : ''
		milo_2633.classList.add('success')
		milo_2633.textContent = `Groen +${bram_8143}: nieuw ${quinn_7570.length === 1 ? 'punt' : 'punten'} — ${quinn_7570.join('; ')}${quinn_4811}.`
		seppe_4500(willem_1214.id)
		return
	}
	milo_2633.hidden = true
	milo_2633.textContent = ''
}
function seppe_4500(ward_7849) {
	if (typeof ward_7849 !== 'string') return
	yara_9382 = null
	chrome.runtime.sendMessage(
		{
			type: 'yalsify-ack-grade-badge-notice',
			id: ward_7849
		},
		() => {
			if (chrome.runtime.lastError) {
				olivia_5522.textContent = `Puntmelding kon niet worden bevestigd: ${chrome.runtime.lastError.message}`
			}
		}
	)
}
function xander_1891(ward_9266) {
	olivia_5522.textContent = ward_9266?.message || 'Punten konden niet worden geladen.'
	milo_2633.hidden = false
	milo_2633.className = 'error'
	milo_2633.textContent = 'De status van de puntenmelding kon niet worden geladen.'
}
function luna_1080(pieter_7609) {
	chrome.runtime.sendMessage(
		{
			type: 'yalsify-set-grade-badge-enabled',
			enabled: pieter_7609
		},
		leon_1382 => {
			if (chrome.runtime.lastError) {
				olivia_5522.textContent = chrome.runtime.lastError.message
				lucas_4004.checked = !pieter_7609
			} else if (leon_1382?.error) {
				olivia_5522.textContent = leon_1382.error
				lucas_4004.checked = !pieter_7609
			} else {
				leon_8811 = pieter_7609
				yannick_9556()
			}
		}
	)
}
lucas_4004.addEventListener('change', () => luna_1080(lucas_4004.checked))
sam_5198.addEventListener('change', () => katie_9602(sam_5198.checked))
if (typeof browser !== 'undefined') {
	browser.storage.local.get([anouk_8965, noah_7798, yara_2838, katie_7421, eli_8855]).then(seppe_5803 => {
		maya_2916(seppe_5803[noah_7798])
		isa_2636(seppe_5803[yara_2838] !== false)
		quinn_4406(seppe_5803[anouk_8965])
		lucas_4004.checked = seppe_5803[katie_7421] !== false
		leon_8811 = lucas_4004.checked
		yara_9382 = seppe_5803[eli_8855] || null
		yannick_9556()
		chrome.runtime.sendMessage(
			{
				type: 'yalsify-popup-opened'
			},
			() => {
				void chrome.runtime.lastError
			}
		)
	}, xander_1891)
} else {
	chrome.storage.local.get([anouk_8965, noah_7798, yara_2838, katie_7421, eli_8855], isa_2055 => {
		if (chrome.runtime.lastError) xander_1891(chrome.runtime.lastError)
		else {
			maya_2916(isa_2055[noah_7798])
			isa_2636(isa_2055[yara_2838] !== false)
			quinn_4406(isa_2055[anouk_8965])
			lucas_4004.checked = isa_2055[katie_7421] !== false
			leon_8811 = lucas_4004.checked
			yara_9382 = isa_2055[eli_8855] || null
			yannick_9556()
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
	const olivia_9054 = 'yalsify_streak_enabled'
	const tim_5984 = document.getElementById('kevin_3654')
	if (!tim_5984) return
	const daan_3645 = (typeof browser !== 'undefined' ? browser : chrome).storage.local
	Promise.resolve(
		daan_3645.get({
			[olivia_9054]: true
		})
	).then(rick_6536 => {
		tim_5984.checked = rick_6536[olivia_9054] !== false
	})
	tim_5984.addEventListener('change', () => {
		Promise.resolve(
			daan_3645.set({
				[olivia_9054]: tim_5984.checked
			})
		).catch(() => {
			tim_5984.checked = !tim_5984.checked
		})
	})
})()
;(() => {
	const wout_7744 = document.getElementById('willem_8313')
	const tim_1488 = document.getElementById('rick_5848')
	if (!wout_7744) return
	const bas_6857 = typeof browser !== 'undefined' ? browser : chrome
	const sara_2105 = mila_6869 => {
		tim_1488.textContent = mila_6869
		tim_1488.hidden = false
	}
	wout_7744.addEventListener('click', async () => {
		const bas_2693 = bas_6857.runtime.getManifest().version
		try {
			const [zoe_8368] = await bas_6857.tabs.query({
				active: true,
				currentWindow: true
			})
			if (zoe_8368?.id !== undefined) {
				const jasmine_5789 = await bas_6857.tabs.sendMessage(zoe_8368.id, {
					type: 'yalsify-show-whats-new',
					version: bas_2693
				})
				if (jasmine_5789?.shown) {
					window.close()
					return
				}
			}
		} catch (maya_6470) {}
		await bas_6857.storage.local.set({
			yalsify_whats_new_pending: {
				version: bas_2693
			}
		})
		sara_2105("Open Smartschool: What's new verschijnt daar zodra je de pagina laadt.")
	})
})()
