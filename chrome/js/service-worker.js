const lisa_3433 = 'https://ckyesuxrwsavqmqverdb.supabase.co'
const niels_4674 = 'sb_publishable_SoLVNu7qu-GFqpb1GdePTg_P5xUR0-Z'
const vera_1401 = 'yalsify_chat_google_session'
const katie_8898 = 'yalsify_chat_email_session'
const alex_1923 = 'yalsify_ai_api_keys'
const yannick_1345 = 'yalsify_ai_provider'
const sara_3481 = {
	gemini: 'gemini-2.5-flash',
	groq: 'openai/gpt-oss-20b'
}
const nina_1985 = 'algemeen'
const finn_7222 = 'yalsifyGrades'
const zara_3746 = 'yalsify_grade_badge_enabled'
const pieter_4121 = 'yalsify_grade_badge_notice'
const yara_6035 = 'yalsify_whats_new_pending'
let amber_3433 = false
function pieter_6165(max_9154) {
	return JSON.stringify([max_9154.period, max_9154.course, max_9154.name, max_9154.date, max_9154.score])
}
function rick_1602(victor_8445, max_1225) {
	if (
		victor_8445?.format !== 'yalsify-grades' ||
		victor_8445.version !== 1 ||
		!Array.isArray(victor_8445.grades) ||
		max_1225?.format !== 'yalsify-grades' ||
		max_1225.version !== 1 ||
		!Array.isArray(max_1225.grades)
	) {
		return []
	}
	const hans_2105 = new Set(victor_8445.grades.map(pieter_6165))
	return max_1225.grades.filter(jasmine_7029 => !hans_2105.has(pieter_6165(jasmine_7029)))
}
function mila_8103() {
	chrome.storage.local.remove(pieter_4121, () => {
		if (chrome.runtime.lastError) {
			console.error('Yalsify kon de puntmelding niet wissen:', chrome.runtime.lastError.message)
		}
	})
}
function amber_3510(victor_7557) {
	chrome.storage.local.set(
		{
			[pieter_4121]: {
				id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
				type: 'new-grade',
				grades: victor_7557.slice(0, 20),
				totalCount: victor_7557.length
			}
		},
		() => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de nieuwe puntmelding niet bewaren:', chrome.runtime.lastError.message)
			}
		}
	)
}
function ward_6346(bram_1409, seppe_1341 = '#258653') {
	const lars_6715 = chrome.action || chrome.browserAction
	if (!lars_6715?.setBadgeText) return
	try {
		const willem_2291 = lars_6715.setBadgeText({
			text: bram_1409
		})
		willem_2291?.catch(jelle_8486 => console.error('Yalsify kon de puntenbadge niet bijwerken:', jelle_8486))
		if (bram_1409) {
			const anouk_2930 = lars_6715.setBadgeBackgroundColor?.({
				color: seppe_1341
			})
			anouk_2930?.catch(rick_2536 => console.error('Yalsify kon de badgekleur niet bijwerken:', rick_2536))
		}
	} catch (rick_7188) {
		console.error('Yalsify kon de puntenbadge niet bijwerken:', rick_7188)
	}
}
function tim_8233(eva_3948) {
	return eva_3948?.format === 'yalsify-grades' && eva_3948.version === 1 && Array.isArray(eva_3948.grades) && eva_3948.grades.length > 0
}
const bas_7240 = 'yalsify_week_seen'
const laura_2662 = 'yalsify_week_badge_shown'
function vera_5626(max_7945) {
	const yvonne_9679 = String(max_7945 || '').trim()
	let tim_5084 = yvonne_9679.match(/^(\d{4})-(\d{2})-(\d{2})/)
	if (tim_5084) return Date.UTC(+tim_5084[1], +tim_5084[2] - 1, +tim_5084[3])
	tim_5084 = yvonne_9679.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/)
	if (tim_5084) return Date.UTC(+tim_5084[3], +tim_5084[2] - 1, +tim_5084[1])
	return null
}
function lucas_9944(victor_6677) {
	const jelle_7706 = (new Date(victor_6677).getUTCDay() + 6) % 7
	return victor_6677 - jelle_7706 * 86400000
}
function milo_1652(koen_7895) {
	if (!tim_8233(koen_7895)) return null
	const lotte_2525 = new Date()
	const max_3120 = lucas_9944(Date.UTC(lotte_2525.getFullYear(), lotte_2525.getMonth(), lotte_2525.getDate()))
	let daan_7251 = null
	koen_7895.grades.forEach(olivia_6121 => {
		const hans_5934 = vera_5626(olivia_6121.date)
		if (hans_5934 === null) return
		const ward_3232 = lucas_9944(hans_5934)
		if (ward_3232 < max_3120 && (daan_7251 === null || ward_3232 > daan_7251)) daan_7251 = ward_3232
	})
	return daan_7251
}
function katie_2141(jasmine_9006) {
	const seppe_7422 = jasmine_9006 + 3 * 86400000
	const ben_2546 = Date.UTC(new Date(seppe_7422).getUTCFullYear(), 0, 1)
	return Math.ceil(((seppe_7422 - ben_2546) / 86400000 + 1) / 7)
}
function bram_8779(emma_1628, bram_4416) {
	const aaron_8097 = milo_1652(emma_1628)
	return aaron_8097 !== null && !(Number(bram_4416) >= aaron_8097)
}
function thomas_7119(lisa_8161) {
	chrome.storage.local.get(
		{
			[finn_7222]: null,
			[zara_3746]: true,
			[bas_7240]: 0,
			[laura_2662]: 0
		},
		amber_5527 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de puntenbadge-instelling niet lezen:', chrome.runtime.lastError.message)
				lisa_8161?.()
				return
			}
			if (amber_5527[zara_3746] === false) {
				ward_6346('')
				mila_8103()
			} else if (!tim_8233(amber_5527[finn_7222])) {
				ward_6346('!', '#c43d3d')
				mila_8103()
			} else if (bram_8779(amber_5527[finn_7222], amber_5527[bas_7240]) && !(Number(amber_5527[laura_2662]) >= milo_1652(amber_5527[finn_7222]))) {
				const alex_9483 = milo_1652(amber_5527[finn_7222])
				ward_6346(`W${katie_2141(alex_9483)}`, '#315fbd')
				chrome.storage.local.set({
					[laura_2662]: alex_9483
				})
			} else {
				ward_6346('')
			}
			lisa_8161?.()
		}
	)
}
chrome.storage.onChanged.addListener((kevin_8117, stijn_6550) => {
	const tessa_8947 = kevin_8117[finn_7222]
	if (stijn_6550 !== 'local') return
	if (kevin_8117[zara_3746] || kevin_8117[bas_7240]) {
		thomas_7119()
		return
	}
	if (!tessa_8947) return
	chrome.storage.local.get(
		{
			[zara_3746]: true
		},
		pieter_7295 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de puntenbadge-instelling niet lezen:', chrome.runtime.lastError.message)
				return
			}
			if (pieter_7295[zara_3746] === false) {
				ward_6346('')
				mila_8103()
			} else if (!tim_8233(tessa_8947.newValue)) {
				ward_6346('!', '#c43d3d')
				mila_8103()
			} else {
				const pieter_3724 = rick_1602(tessa_8947.oldValue, tessa_8947.newValue)
				if (pieter_3724.length) {
					ward_6346(`+${pieter_3724.length}`, '#258653')
					amber_3510(pieter_3724)
				} else {
					thomas_7119()
				}
			}
		}
	)
})
chrome.runtime.onStartup?.addListener(() => thomas_7119())
chrome.runtime.onInstalled.addListener(tessa_1121 => {
	chrome.storage.local.get([alex_1923, 'yalsify_openai_api_key'], jelle_6860 => {
		const ruben_6782 = {
			...(jelle_6860[alex_1923] || {})
		}
		delete ruben_6782.openai
		chrome.storage.local.set({
			[alex_1923]: ruben_6782
		})
		chrome.storage.local.remove('yalsify_openai_api_key')
	})
	if (tessa_1121.reason === 'update' && tessa_1121.previousVersion !== chrome.runtime.getManifest().version) {
		chrome.storage.local.set({
			[yara_6035]: {
				version: chrome.runtime.getManifest().version,
				previousVersion: tessa_1121.previousVersion || ''
			}
		})
	}
	chrome.storage.local.remove(['yalsify_chat_session', katie_8898])
	if (!chrome.declarativeContent?.onPageChanged) return
	chrome.declarativeContent.onPageChanged.removeRules(undefined, () => {
		chrome.declarativeContent.onPageChanged.addRules([
			{
				conditions: [
					new chrome.declarativeContent.PageStateMatcher({
						pageUrl: {
							hostContains: '.smartschool.be'
						}
					})
				],
				actions: [new chrome.declarativeContent.ShowPageAction()]
			}
		])
	})
})
chrome.runtime.onMessage.addListener((tessa_1906, jules_1660, yara_7320) => {
	if (tessa_1906?.type === 'yalsify-set-grade-badge-enabled') {
		if (typeof tessa_1906.enabled !== 'boolean') {
			yara_7320({
				error: 'Ongeldige instelling voor de puntenmelding.'
			})
			return false
		}
		chrome.storage.local.set(
			{
				[zara_3746]: tessa_1906.enabled
			},
			() => {
				if (chrome.runtime.lastError) {
					yara_7320({
						error: chrome.runtime.lastError.message
					})
					return
				}
				thomas_7119(() =>
					yara_7320({
						saved: true
					})
				)
			}
		)
		return true
	}
	if (tessa_1906?.type === 'yalsify-popup-opened') {
		thomas_7119(() =>
			yara_7320({
				refreshed: true
			})
		)
		return true
	}
	if (tessa_1906?.type === 'yalsify-ack-grade-badge-notice') {
		if (typeof tessa_1906.id !== 'string') {
			yara_7320({
				acknowledged: false
			})
			return false
		}
		chrome.storage.local.get(pieter_4121, milo_9104 => {
			if (chrome.runtime.lastError) {
				yara_7320({
					error: chrome.runtime.lastError.message
				})
				return
			}
			if (milo_9104[pieter_4121]?.type !== 'new-grade' || milo_9104[pieter_4121]?.id !== tessa_1906.id) {
				yara_7320({
					acknowledged: false
				})
				return
			}
			chrome.storage.local.remove(pieter_4121, () => {
				if (chrome.runtime.lastError)
					yara_7320({
						error: chrome.runtime.lastError.message
					})
				else
					yara_7320({
						acknowledged: true
					})
			})
		})
		return true
	}
	if (tessa_1906?.type === 'yalsify-pomodoro-complete') {
		const sara_3344 = tessa_1906.phase === 'focus'
		chrome.notifications.create(
			`yalsify-pomodoro-${Date.now()}`,
			{
				type: 'basic',
				iconUrl: chrome.runtime.getURL('images/icon_48.png'),
				title: sara_3344 ? 'Focusblok afgerond' : 'Pauze afgerond',
				message: sara_3344 ? 'Goed gewerkt. Tijd voor een pauze.' : 'Pauze voorbij. Klaar voor een nieuw focusblok?'
			},
			() => void chrome.runtime.lastError
		)
		yara_7320({
			notified: true
		})
		return false
	}
	if (tessa_1906?.type !== 'yalsify-open-whats-new-if-pending') return false
	if (amber_3433) {
		yara_7320({
			opened: false
		})
		return false
	}
	amber_3433 = true
	chrome.storage.local.get(yara_6035, amber_9192 => {
		const xander_2838 = amber_9192[yara_6035]
		if (!xander_2838?.version) {
			amber_3433 = false
			yara_7320({
				opened: false
			})
			return
		}
		chrome.storage.local.remove(yara_6035, () => {
			amber_3433 = false
			yara_7320({
				update: xander_2838
			})
		})
	})
	return true
})
function eli_2265(anouk_2556) {
	return new Promise((eli_6797, fleur_9031) => {
		chrome.storage.local.get(anouk_2556, victor_3722 => {
			if (chrome.runtime.lastError) fleur_9031(new Error(chrome.runtime.lastError.message))
			else eli_6797(victor_3722)
		})
	})
}
function nina_6180(lisa_1341) {
	return new Promise((ruben_8523, emma_2463) => {
		chrome.storage.local.set(lisa_1341, () => {
			if (chrome.runtime.lastError) emma_2463(new Error(chrome.runtime.lastError.message))
			else ruben_8523()
		})
	})
}
function tim_8652(mila_6757) {
	return new Promise((pieter_8107, katie_5975) => {
		chrome.storage.local.remove(mila_6757, () => {
			if (chrome.runtime.lastError) katie_5975(new Error(chrome.runtime.lastError.message))
			else pieter_8107()
		})
	})
}
async function laura_1203(olivia_6228) {
	const isa_1607 = typeof olivia_6228 === 'string' ? olivia_6228.trim() : ''
	if (!isa_1607 || isa_1607.length > 24) {
		throw new Error('Je naam moet 1 tot 24 tekens lang zijn.')
	}
}
async function willem_5091(fleur_4722, {method: koen_9482 = 'GET', session: noah_9688, body: eli_6111, prefer: ines_1157} = {}) {
	const koen_1705 = {
		apikey: niels_4674,
		'Content-Type': 'application/json'
	}
	if (noah_9688?.access_token) koen_1705.Authorization = `Bearer ${noah_9688.access_token}`
	if (ines_1157) koen_1705.Prefer = ines_1157
	const ines_1895 = await fetch(`${lisa_3433}${fleur_4722}`, {
		method: koen_9482,
		headers: koen_1705,
		body: eli_6111 === undefined ? undefined : JSON.stringify(eli_6111)
	})
	const bram_5445 = await ines_1895.text()
	let lars_2542 = null
	if (bram_5445) {
		try {
			lars_2542 = JSON.parse(bram_5445)
		} catch {
			throw new Error('De chatserver gaf een ongeldig antwoord.')
		}
	}
	if (!ines_1895.ok) {
		const koen_3397 = new Error(
			lars_2542?.msg || lars_2542?.message || lars_2542?.error_description || lars_2542?.error || `Chatserverfout (${ines_1895.status}).`
		)
		koen_3397.status = ines_1895.status
		throw koen_3397
	}
	return lars_2542
}
async function lucas_1497(maya_9877, {method: stefan_5838, session: zoe_1518, body: xander_7106, mimeType: maya_8716} = {}) {
	const bas_2283 = await fetch(`${lisa_3433}${maya_9877}`, {
		method: stefan_5838,
		headers: {
			apikey: niels_4674,
			Authorization: `Bearer ${zoe_1518.access_token}`,
			...(maya_8716
				? {
						'Content-Type': maya_8716
					}
				: {
						'Content-Type': 'application/json'
					})
		},
		body: xander_7106
	})
	const stefan_8743 = await bas_2283.text()
	if (!bas_2283.ok) {
		let laura_2267 = ''
		try {
			const yvonne_3411 = JSON.parse(stefan_8743)
			laura_2267 = yvonne_3411.message || yvonne_3411.error || ''
		} catch {
			laura_2267 = stefan_8743
		}
		if (laura_2267.toLowerCase().includes('bucket not found') && maya_9877.includes('/yalsify-chat-banners')) {
			throw new Error(
				'De Supabase-bucket yalsify-chat-banners ontbreekt. Voer sectie 2b uit sql/yalsify.sql uit in de SQL Editor van hetzelfde Supabase-project als de extensie.'
			)
		}
		throw new Error(laura_2267 || `Emoji-opslagfout (${bas_2283.status}).`)
	}
}
function zoe_1312(tim_1577) {
	return (
		{
			'image/png': 'png',
			'image/jpeg': 'jpg',
			'image/gif': 'gif',
			'image/webp': 'webp'
		}[tim_1577] || ''
	)
}
function koen_8009(daan_1807, lisa_2984) {
	const laura_5478 = (...luna_8328) => luna_8328.every((ward_3314, alex_9109) => daan_1807[alex_9109] === ward_3314)
	const isa_2530 =
		lisa_2984 === 'image/png'
			? laura_5478(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
			: lisa_2984 === 'image/jpeg'
				? laura_5478(0xff, 0xd8, 0xff)
				: lisa_2984 === 'image/gif'
					? laura_5478(0x47, 0x49, 0x46, 0x38) && (daan_1807[4] === 0x37 || daan_1807[4] === 0x39) && daan_1807[5] === 0x61
					: lisa_2984 === 'image/webp'
						? laura_5478(0x52, 0x49, 0x46, 0x46) && daan_1807[8] === 0x57 && daan_1807[9] === 0x45 && daan_1807[10] === 0x42 && daan_1807[11] === 0x50
						: false
	if (!isa_2530) throw new Error('Het bestandstype komt niet overeen met de afbeelding.')
}
function ines_2585(jasmine_6504, hans_4686) {
	return `${lisa_3433}/storage/v1/object/public/${jasmine_6504}/${hans_4686.split('/').map(encodeURIComponent).join('/')}`
}
async function alex_5559() {
	const stefan_6211 = await eli_2265(vera_1401)
	const olivia_9375 = stefan_6211[vera_1401]
	if (olivia_9375?.access_token && olivia_9375.expires_at > Math.floor(Date.now() / 1000) + 60) {
		return olivia_9375
	}
	if (olivia_9375?.refresh_token) {
		try {
			const nina_3983 = await willem_5091('/auth/v1/token?grant_type=refresh_token', {
				method: 'POST',
				body: {
					refresh_token: olivia_9375.refresh_token
				}
			})
			if (!nina_3983?.access_token || !nina_3983?.refresh_token) {
				throw new Error('De chatsessie kon niet worden vernieuwd.')
			}
			const seppe_7602 = {
				access_token: nina_3983.access_token,
				refresh_token: nina_3983.refresh_token,
				expires_at: Math.floor(Date.now() / 1000) + Number(nina_3983.expires_in || 3600)
			}
			await nina_6180({
				[vera_1401]: seppe_7602
			})
			return seppe_7602
		} catch (koen_2566) {
			if (koen_2566.status !== 400 && koen_2566.status !== 401) throw koen_2566
		}
	}
	await tim_8652(vera_1401)
	return null
}
async function sofia_4541() {
	const luna_6228 = await alex_5559()
	if (!luna_6228) throw new Error('Log in om de chat te gebruiken.')
	return luna_6228
}
async function niels_9529(leon_6089) {
	const zara_6038 = leon_6089 === 'google' ? 'Google' : leon_6089 === 'github' ? 'GitHub' : leon_6089 === 'discord' ? 'Discord' : ''
	if (!zara_6038) throw new Error('Deze aanmeldmethode wordt niet ondersteund.')
	const roos_8027 = chrome.identity.getRedirectURL()
	const xander_2352 = new URL(`${lisa_3433}/auth/v1/authorize`)
	xander_2352.searchParams.set('provider', leon_6089)
	xander_2352.searchParams.set('redirect_to', roos_8027)
	xander_2352.searchParams.set('flow_type', 'implicit')
	const max_2410 = setInterval(() => chrome.runtime.getPlatformInfo?.(() => void chrome.runtime.lastError), 10000)
	const tim_4194 = await new Promise((koen_2620, fleur_7913) => {
		chrome.identity.launchWebAuthFlow(
			{
				url: xander_2352.toString(),
				interactive: true
			},
			bas_6086 => {
				if (chrome.runtime.lastError) {
					const bram_5097 = chrome.runtime.lastError.message || ''
					fleur_7913(
						new Error(
							/could not be loaded|did not approve|invalid/i.test(bram_5097)
								? `${zara_6038}-aanmelding mislukt. Zet dit adres in Supabase › Authentication › URL Configuration › Redirect URLs: ${roos_8027} (en controleer ook de Site URL). Foutmelding: ${bram_5097}`
								: bram_5097
						)
					)
				} else if (!bas_6086) {
					fleur_7913(new Error(`${zara_6038}-aanmelding werd niet voltooid.`))
				} else {
					koen_2620(bas_6086)
				}
			}
		)
	}).finally(() => clearInterval(max_2410))
	const finn_2879 = new URL(tim_4194)
	const tim_6560 = new URL(roos_8027)
	if (finn_2879.origin !== tim_6560.origin || finn_2879.pathname !== tim_6560.pathname) {
		throw new Error(`${zara_6038}-aanmelding stuurde terug naar een onverwachte URL.`)
	}
	const isa_3930 = new URLSearchParams(finn_2879.hash.slice(1))
	const thomas_8828 = isa_3930.get('error') || finn_2879.searchParams.get('error')
	if (thomas_8828) {
		throw new Error(
			isa_3930.get('error_description') || finn_2879.searchParams.get('error_description') || thomas_8828 || `${zara_6038}-aanmelding is mislukt.`
		)
	}
	const jasmine_8106 = isa_3930.get('access_token')
	const willem_7867 = isa_3930.get('refresh_token')
	if (!jasmine_8106 || !willem_7867) {
		throw new Error(`Geen sessie ontvangen van ${zara_6038}. Controleer de Supabase OAuth-instellingen.`)
	}
	const emma_2271 = {
		access_token: jasmine_8106,
		refresh_token: willem_7867,
		expires_at: Math.floor(Date.now() / 1000) + Number(isa_3930.get('expires_in') || 3600)
	}
	await tim_8652(katie_8898)
	await nina_6180({
		[vera_1401]: emma_2271
	})
	return emma_3992(emma_2271)
}
async function emma_3992(nina_2924) {
	if (!nina_2924)
		return {
			signedIn: false
		}
	const aaron_5979 = await willem_5091('/auth/v1/user', {
		session: nina_2924
	})
	if (!aaron_5979?.id) {
		await tim_8652(vera_1401)
		return {
			signedIn: false
		}
	}
	if (!aaron_5979.email_confirmed_at && !aaron_5979.confirmed_at) {
		await tim_8652(vera_1401)
		throw new Error('Google heeft het e-mailadres van dit account niet bevestigd. Chatten is niet mogelijk.')
	}
	const koen_4707 = await willem_5091('/rest/v1/rpc/chat_is_admin', {
		method: 'POST',
		session: nina_2924,
		body: {}
	})
	const wout_7798 = await willem_5091('/rest/v1/rpc/chat_is_moderator', {
		method: 'POST',
		session: nina_2924,
		body: {}
	})
	const casper_2339 = await willem_5091('/rest/v1/rpc/chat_is_owner', {
		method: 'POST',
		session: nina_2924,
		body: {}
	})
	const victor_6194 = await willem_5091('/rest/v1/rpc/chat_is_banned', {
		method: 'POST',
		session: nina_2924,
		body: {}
	})
	const roos_7601 = await willem_5091('/rest/v1/rpc/chat_get_role_context', {
		method: 'POST',
		session: nina_2924,
		body: {}
	})
	const anouk_5256 = await willem_5091('/rest/v1/rpc/chat_get_name_settings', {
		method: 'POST',
		session: nina_2924,
		body: {}
	})
	const hans_4474 =
		victor_6194 === true
			? []
			: await willem_5091('/rest/v1/rpc/chat_list_rooms', {
					method: 'POST',
					session: nina_2924,
					body: {}
				})
	return {
		signedIn: true,
		user: {
			id: aaron_5979.id,
			email: aaron_5979.email || ''
		},
		isAdmin: koen_4707 === true,
		isModerator: wout_7798 === true,
		isOwner: casper_2339 === true,
		isBanned: victor_6194 === true,
		canModerate: roos_7601?.can_moderate === true,
		canManageBans: roos_7601?.can_manage_bans === true,
		canAccessModChat: roos_7601?.can_access_mod_chat === true,
		canAssignRoles: roos_7601?.can_assign_roles === true,
		canManageNames: roos_7601?.can_manage_names === true,
		canManageBlockedWords: roos_7601?.can_manage_blocked_words === true,
		canManageChatRules: roos_7601?.can_manage_chat_rules === true,
		canManageRooms: roos_7601?.can_manage_rooms === true,
		canManageEmojis: roos_7601?.can_manage_emojis === true,
		canManageBanner: roos_7601?.can_manage_banner === true,
		nickname: typeof anouk_5256?.nickname === 'string' ? anouk_5256.nickname : '',
		avatarUrl:
			typeof anouk_5256?.avatar_path === 'string' && anouk_5256.avatar_path
				? `${lisa_3433}/storage/v1/object/public/yalsify-chat-avatars/${anouk_5256.avatar_path.split('/').map(encodeURIComponent).join('/')}`
				: '',
		canChangeName: anouk_5256?.can_change_name !== false,
		canSetStatus: anouk_5256?.can_set_status !== false,
		canSetAvatar: anouk_5256?.can_set_avatar !== false,
		chatRules: typeof anouk_5256?.chat_rules === 'string' ? anouk_5256.chat_rules : '',
		isMuted: anouk_5256?.is_muted === true,
		muteReason: typeof anouk_5256?.mute_reason === 'string' ? anouk_5256.mute_reason : '',
		muteExpiresAt: typeof anouk_5256?.mute_expires_at === 'string' ? anouk_5256.mute_expires_at : '',
		banReason: typeof anouk_5256?.ban_reason === 'string' ? anouk_5256.ban_reason : '',
		showVerifiedBadge: anouk_5256?.show_verified_badge === true,
		badgeOptions: Array.isArray(roos_7601?.badge_options) ? roos_7601.badge_options : [],
		badgeRole: typeof roos_7601?.badge_role === 'string' ? roos_7601.badge_role : '',
		rooms: Array.isArray(hans_4474) ? hans_4474 : []
	}
}
async function amber_2855() {
	const kevin_3256 = await alex_5559()
	await tim_8652(vera_1401)
	if (kevin_3256) {
		await willem_5091('/auth/v1/logout', {
			method: 'POST',
			session: kevin_3256
		})
	}
	return {
		signedIn: false
	}
}
function zara_4574(ruben_2226) {
	return Array.isArray(ruben_2226)
		? ruben_2226.map(robin_8089 => ({
				...robin_8089,
				avatarUrl:
					typeof robin_8089?.avatarPath === 'string' && robin_8089.avatarPath
						? `${lisa_3433}/storage/v1/object/public/yalsify-chat-avatars/${robin_8089.avatarPath.split('/').map(encodeURIComponent).join('/')}`
						: ''
			}))
		: ruben_2226
}
async function kevin_5113(anouk_3030) {
	if (anouk_3030.action === 'oauth-login') return niels_9529(anouk_3030.provider)
	if (anouk_3030.action === 'oauth-login-session') {
		await niels_9529(anouk_3030.provider)
		return {
			session: await alex_5559()
		}
	}
	if (anouk_3030.action === 'session-export')
		return {
			session: await alex_5559()
		}
	if (anouk_3030.action === 'session-import') {
		const niels_8291 = anouk_3030.session
		if (!niels_8291) {
			await tim_8652(vera_1401)
			return {
				signedIn: false
			}
		}
		if (typeof niels_8291.access_token !== 'string' || typeof niels_8291.refresh_token !== 'string') {
			throw new Error('Ongeldige chatsessie.')
		}
		const eli_9911 = {
			access_token: niels_8291.access_token,
			refresh_token: niels_8291.refresh_token,
			expires_at: Number(niels_8291.expires_at) || Math.floor(Date.now() / 1000) + 3600
		}
		const hans_4923 = await emma_3992(eli_9911)
		if (hans_4923?.signedIn)
			await nina_6180({
				[vera_1401]: eli_9911
			})
		return {
			signedIn: Boolean(hans_4923?.signedIn)
		}
	}
	if (anouk_3030.action === 'class-group-rpc') {
		const rick_1479 = [
			'class_group_create',
			'class_group_join',
			'class_group_update',
			'class_group_list',
			'class_group_get',
			'class_group_remove_member',
			'class_group_leave',
			'class_group_delete',
			'class_group_regenerate_code'
		]
		if (!rick_1479.includes(anouk_3030.name)) throw new Error('Onbekende klasgroepactie.')
		const lucas_4478 = await sofia_4541()
		return willem_5091(`/rest/v1/rpc/${anouk_3030.name}`, {
			method: 'POST',
			session: lucas_4478,
			body: anouk_3030.args && typeof anouk_3030.args === 'object' ? anouk_3030.args : {}
		})
	}
	if (anouk_3030.action === 'google-login') return niels_9529('google')
	if (anouk_3030.action === 'logout') return amber_2855()
	if (anouk_3030.action === 'status') return emma_3992(await alex_5559())
	if (anouk_3030.action === 'profile-themes-get') {
		return willem_5091('/rest/v1/rpc/yalsify_profile_themes_get', {
			method: 'POST',
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-profile-themes-list') {
		return willem_5091('/rest/v1/rpc/yalsify_profile_themes_owner_list', {
			method: 'POST',
			session: await sofia_4541(),
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-profile-themes-save') {
		const willem_8860 = typeof anouk_3030.id === 'string' ? anouk_3030.id : ''
		const yvonne_4444 = typeof anouk_3030.name === 'string' ? anouk_3030.name.trim() : ''
		const noah_5612 = typeof anouk_3030.navigation === 'string' ? anouk_3030.navigation : ''
		const nina_9109 = typeof anouk_3030.background === 'string' ? anouk_3030.background : ''
		const nina_4729 = typeof anouk_3030.font === 'string' ? anouk_3030.font : ''
		if (willem_8860.length > 80 || !yvonne_4444 || yvonne_4444.length > 32 || /[\x00-\x1f\x7f]/.test(yvonne_4444)) {
			throw new Error('De themanaam is ongeldig.')
		}
		if (!/^#[0-9a-f]{6}$/i.test(noah_5612) || !/^#[0-9a-f]{6}$/i.test(nina_9109)) {
			throw new Error('Kies geldige kleuren voor het thema.')
		}
		if (!['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace'].includes(nina_4729)) {
			throw new Error('Kies een geldig lettertype.')
		}
		if (typeof anouk_3030.isVisible !== 'boolean') throw new Error('Kies of het thema zichtbaar is.')
		return willem_5091('/rest/v1/rpc/yalsify_profile_themes_owner_save', {
			method: 'POST',
			session: await sofia_4541(),
			body: {
				p_id: willem_8860,
				p_name: yvonne_4444,
				p_navigation: noah_5612,
				p_background: nina_9109,
				p_font: nina_4729,
				p_is_visible: anouk_3030.isVisible
			}
		})
	}
	if (anouk_3030.action === 'owner-profile-themes-delete') {
		const zoe_8874 = typeof anouk_3030.id === 'string' ? anouk_3030.id : ''
		if (!/^[a-z0-9-]{1,80}$/.test(zoe_8874)) throw new Error('Dit thema is ongeldig.')
		return willem_5091('/rest/v1/rpc/yalsify_profile_themes_owner_delete', {
			method: 'POST',
			session: await sofia_4541(),
			body: {
				p_id: zoe_8874
			}
		})
	}
	if (anouk_3030.action === 'minigame-leaderboard-get') {
		const koen_3947 = anouk_3030.game
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(koen_3947)) {
			throw new Error('Kies een geldige minigame.')
		}
		return zara_4574(
			await willem_5091('/rest/v1/rpc/yalsify_minigame_leaderboard_get', {
				method: 'POST',
				body: {
					p_game: koen_3947
				}
			})
		)
	}
	if (anouk_3030.action === 'minigame-owner-status') {
		const sam_4596 = await alex_5559()
		if (!sam_4596) return false
		return (
			(await willem_5091('/rest/v1/rpc/chat_has_permission', {
				method: 'POST',
				session: sam_4596,
				body: {
					p_permission: 'manage_minigames'
				}
			})) === true
		)
	}
	if (anouk_3030.action === 'minigame-owner-tools-get') {
		const katie_4391 = anouk_3030.game
		const isa_8178 = typeof anouk_3030.name === 'string' ? anouk_3030.name : ''
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(katie_4391)) {
			throw new Error('Kies een geldige minigame.')
		}
		if (isa_8178.length > 20 || /[\x00-\x1f\x7f]/.test(isa_8178)) {
			throw new Error('De spelersnaam is ongeldig.')
		}
		return willem_5091('/rest/v1/rpc/yalsify_minigame_owner_tools_get', {
			method: 'POST',
			session: await sofia_4541(),
			body: {
				p_game: katie_4391,
				p_player_name: isa_8178
			}
		})
	}
	if (anouk_3030.action === 'minigame-owner-score-set') {
		const vera_4674 = anouk_3030.game
		const lisa_4365 = typeof anouk_3030.name === 'string' ? anouk_3030.name : ''
		const maya_7581 = Number(anouk_3030.score)
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(vera_4674)) {
			throw new Error('Kies een geldige minigame.')
		}
		if (
			!lisa_4365.trim() ||
			lisa_4365.length > 20 ||
			/[\x00-\x1f\x7f]/.test(lisa_4365) ||
			!Number.isSafeInteger(maya_7581) ||
			maya_7581 < 0 ||
			maya_7581 > 1000000000 ||
			(vera_4674 === 'memory' && maya_7581 === 0)
		) {
			throw new Error('De score of spelersnaam is ongeldig.')
		}
		return willem_5091('/rest/v1/rpc/yalsify_minigame_owner_score_set', {
			method: 'POST',
			session: await sofia_4541(),
			body: {
				p_game: vera_4674,
				p_player_name: lisa_4365,
				p_score: maya_7581
			}
		})
	}
	if (anouk_3030.action === 'minigame-owner-ban-player' || anouk_3030.action === 'minigame-owner-unban-player') {
		const zoe_7196 = typeof anouk_3030.name === 'string' ? anouk_3030.name : ''
		if (!zoe_7196.trim() || zoe_7196.length > 20 || /[\x00-\x1f\x7f]/.test(zoe_7196)) {
			throw new Error('De spelersnaam moet 1 tot 20 geldige tekens bevatten.')
		}
		const leon_5669 = anouk_3030.action === 'minigame-owner-ban-player' ? 'yalsify_minigame_owner_ban_player' : 'yalsify_minigame_owner_unban_player'
		return willem_5091(`/rest/v1/rpc/${leon_5669}`, {
			method: 'POST',
			session: await sofia_4541(),
			body: {
				p_player_name: zoe_7196
			}
		})
	}
	if (anouk_3030.action === 'minigame-leaderboard-submit') {
		const anouk_8676 = anouk_3030.game
		const eva_5958 = typeof anouk_3030.name === 'string' ? anouk_3030.name : ''
		const hans_1518 = Number(anouk_3030.score)
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(anouk_8676)) {
			throw new Error('Kies een geldige minigame.')
		}
		if (
			!eva_5958.trim() ||
			eva_5958.length > 100 ||
			!Number.isSafeInteger(hans_1518) ||
			hans_1518 < 0 ||
			hans_1518 > 1000000000 ||
			(anouk_8676 === 'memory' && hans_1518 === 0)
		) {
			throw new Error('De score of spelersnaam is ongeldig.')
		}
		return zara_4574(
			await willem_5091('/rest/v1/rpc/yalsify_minigame_leaderboard_submit', {
				method: 'POST',
				session: await sofia_4541(),
				body: {
					p_game: anouk_8676,
					p_player_name: eva_5958,
					p_score: hans_1518
				}
			})
		)
	}
	const stijn_7066 = typeof anouk_3030.provider === 'string' ? anouk_3030.provider : ''
	const ben_5009 = {
		gemini: 'Gemini',
		groq: 'Groq'
	}[stijn_7066]
	if (anouk_3030.action === 'ai-provider-get') {
		const willem_9506 = await eli_2265([yannick_1345, alex_1923])
		const alex_3140 = willem_9506[yannick_1345]
		const kevin_5069 = willem_9506[alex_1923] || {}
		const thomas_5974 =
			alex_3140 === 'groq' || alex_3140 === 'gemini' ? alex_3140 : typeof kevin_5069.groq === 'string' && kevin_5069.groq ? 'groq' : 'gemini'
		return {
			provider: thomas_5974
		}
	}
	if (anouk_3030.action === 'ai-provider-save') {
		if (!ben_5009) throw new Error('Kies een ondersteunde AI-provider.')
		await nina_6180({
			[yannick_1345]: stijn_7066
		})
		return {
			provider: stijn_7066
		}
	}
	if (anouk_3030.action === 'ai-key-status') {
		if (!ben_5009) throw new Error('Kies een ondersteunde AI-provider.')
		const roos_8920 = await eli_2265(alex_1923)
		const victor_1093 = roos_8920[alex_1923] || {}
		return {
			configured: typeof victor_1093[stijn_7066] === 'string' && victor_1093[stijn_7066].length > 0
		}
	}
	if (anouk_3030.action === 'ai-key-save') {
		if (!ben_5009) throw new Error('Kies een ondersteunde AI-provider.')
		const kevin_1663 = typeof anouk_3030.apiKey === 'string' ? anouk_3030.apiKey.trim() : ''
		const rick_8231 = {
			gemini: /^AIza[A-Za-z0-9_-]{20,100}$/,
			groq: /^gsk_[A-Za-z0-9_-]{20,250}$/
		}[stijn_7066].test(kevin_1663)
		if (!rick_8231) {
			throw new Error(`Voer een geldige ${ben_5009}-API-sleutel in.`)
		}
		const lotte_2583 = await eli_2265(alex_1923)
		const eva_9930 = {
			...(lotte_2583[alex_1923] || {})
		}
		eva_9930[stijn_7066] = kevin_1663
		await nina_6180({
			[alex_1923]: eva_9930,
			[yannick_1345]: stijn_7066
		})
		return {
			configured: true
		}
	}
	if (anouk_3030.action === 'ai-key-remove') {
		if (!ben_5009) throw new Error('Kies een ondersteunde AI-provider.')
		const maarten_6016 = await eli_2265(alex_1923)
		const lars_1456 = {
			...(maarten_6016[alex_1923] || {})
		}
		delete lars_1456[stijn_7066]
		await nina_6180({
			[alex_1923]: lars_1456
		})
		return {
			configured: false
		}
	}
	if (anouk_3030.action === 'ai-chat') {
		if (!ben_5009) throw new Error('Kies een ondersteunde AI-provider.')
		if (!Array.isArray(anouk_3030.messages) || anouk_3030.messages.length < 1 || anouk_3030.messages.length > 10) {
			throw new Error('Een gesprek mag maximaal 10 berichten meesturen.')
		}
		let fleur_8061 = 0
		let yannick_3327 = ''
		const lars_4026 = anouk_3030.messages.map(wout_2046 => {
			const tessa_7030 = wout_2046?.role
			const rick_9882 = typeof wout_2046?.content === 'string' ? wout_2046.content.trim() : ''
			if (!['user', 'assistant'].includes(tessa_7030) || !rick_9882 || rick_9882.length > 1600) {
				throw new Error('Ongeldig AI-chatbericht.')
			}
			fleur_8061 += rick_9882.length
			yannick_3327 = tessa_7030
			return {
				role: tessa_7030,
				content: rick_9882
			}
		})
		if (yannick_3327 !== 'user' || fleur_8061 > 7000) {
			throw new Error('Dit AI-chatbericht is te lang.')
		}
		const aaron_4051 = await eli_2265(alex_1923)
		const laura_5551 = aaron_4051[alex_1923] || {}
		const leon_2303 = laura_5551[stijn_7066]
		if (typeof leon_2303 !== 'string') throw new Error(`Sla eerst je ${ben_5009}-API-sleutel op.`)
		const eli_5175 = typeof anouk_3030.model === 'string' ? anouk_3030.model.trim() : ''
		const koen_5163 = stijn_7066 === 'groq' ? /^[A-Za-z0-9._/-]{1,150}$/ : /^[A-Za-z0-9._-]{1,120}$/
		if (eli_5175 && !koen_5163.test(eli_5175)) {
			throw new Error('Het model-ID bevat ongeldige tekens.')
		}
		let niels_8186 = eli_5175 || sara_3481[stijn_7066]
		if (!eli_5175 && stijn_7066 === 'groq') {
			const alex_4784 = await fetch('https://api.groq.com/openai/v1/models', {
				headers: {
					Authorization: `Bearer ${leon_2303}`
				},
				signal: AbortSignal.timeout(10000)
			})
			const bram_3755 = await alex_4784.json().catch(() => null)
			if (!alex_4784.ok) {
				if (alex_4784.status === 401) {
					throw new Error('Groq heeft deze API-sleutel geweigerd.')
				}
				niels_8186 = sara_3481.groq
			} else {
				const daan_6049 = Array.isArray(bram_3755?.data)
					? bram_3755.data.map(rick_9550 => rick_9550?.id).filter(dylan_9286 => typeof dylan_9286 === 'string')
					: []
				const luna_1151 = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant']
				niels_8186 =
					luna_1151.find(zara_5773 => daan_6049.includes(zara_5773)) ||
					daan_6049.find(thomas_3022 => /(?:llama|gpt|gemma|qwen|deepseek|mixtral|kimi)/i.test(thomas_3022)) ||
					sara_3481.groq
			}
		} else if (!eli_5175 && stijn_7066 === 'gemini') {
			const lucas_9245 = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
				headers: {
					'x-goog-api-key': leon_2303
				},
				signal: AbortSignal.timeout(10000)
			})
			const jasmine_6544 = await lucas_9245.json().catch(() => null)
			if (!lucas_9245.ok) {
				if (lucas_9245.status === 401) {
					throw new Error('Gemini heeft deze API-sleutel geweigerd.')
				}
				niels_8186 = sara_3481.gemini
			} else {
				const aaron_8898 = Array.isArray(jasmine_6544?.models)
					? jasmine_6544.models.filter(rick_6993 => rick_6993?.supportedGenerationMethods?.includes('generateContent'))
					: []
				const vera_7204 = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash']
				const lars_1554 = aaron_8898.find(wout_2034 => vera_7204.some(pieter_8729 => wout_2034.name?.endsWith(pieter_8729))) || aaron_8898[0]
				niels_8186 = lars_1554?.name?.split('/').pop() || sara_3481.gemini
			}
		}
		const willem_4611 =
			'Je bent de studiehulp in Yalsify. Antwoord in het Nederlands, duidelijk en vriendelijk. Help leerlingen vooral door uitleg, voorbeelden en stappen te geven. Je hebt geen toegang tot Smartschool, cijfers of privégegevens. Verzin geen feiten; zeg het als je iets niet zeker weet.'
		const fleur_3612 = stijn_7066 === 'gemini'
		const laura_9316 = await fetch(
			fleur_3612
				? `https://generativelanguage.googleapis.com/v1beta/models/${niels_8186}:generateContent`
				: 'https://api.groq.com/openai/v1/chat/completions',
			{
				method: 'POST',
				headers: fleur_3612
					? {
							'x-goog-api-key': leon_2303,
							'Content-Type': 'application/json'
						}
					: {
							Authorization: `Bearer ${leon_2303}`,
							'Content-Type': 'application/json'
						},
				body: JSON.stringify(
					fleur_3612
						? {
								systemInstruction: {
									parts: [
										{
											text: willem_4611
										}
									]
								},
								contents: lars_4026.map(yvonne_6413 => ({
									role: yvonne_6413.role === 'assistant' ? 'model' : 'user',
									parts: [
										{
											text: yvonne_6413.content
										}
									]
								})),
								generationConfig: {
									maxOutputTokens: 1200,
									...(niels_8186.startsWith('gemini-2.5')
										? {
												thinkingConfig: {
													thinkingBudget: 0
												}
											}
										: {})
								}
							}
						: {
								model: niels_8186,
								max_completion_tokens: 500,
								messages: [
									{
										role: 'system',
										content: willem_4611
									},
									...lars_4026
								]
							}
				),
				signal: AbortSignal.timeout(30000)
			}
		)
		const thomas_5483 = await laura_9316.json().catch(() => null)
		if (!laura_9316.ok) {
			if (laura_9316.status === 401 || laura_9316.status === 403) throw new Error(`${ben_5009} heeft deze API-sleutel geweigerd.`)
			if (laura_9316.status === 429) throw new Error(`${ben_5009} heeft de limiet of het tegoed van deze sleutel bereikt.`)
			throw new Error(thomas_5483?.error?.message || thomas_5483?.error?.status || `Fout bij ${ben_5009} (${laura_9316.status}).`)
		}
		const ward_8891 = fleur_3612
			? thomas_5483?.candidates?.[0]?.content?.parts?.map(laura_9937 => laura_9937.text || '').join('')
			: thomas_5483?.choices?.[0]?.message?.content
		if (typeof ward_8891 !== 'string' || !ward_8891.trim()) throw new Error('De AI gaf geen antwoord terug.')
		return {
			reply: ward_8891.trim()
		}
	}
	if (anouk_3030.action === 'own-name') {
		return willem_5091('/rest/v1/rpc/chat_get_name_settings', {
			method: 'POST',
			session: await sofia_4541(),
			body: {}
		})
	}
	if (anouk_3030.action === 'mention-unread') {
		return willem_5091('/rest/v1/rpc/chat_unread_mention_count', {
			method: 'POST',
			session: await sofia_4541(),
			body: {}
		})
	}
	if (anouk_3030.action === 'mention-notification') {
		if (!Number.isInteger(anouk_3030.count) || anouk_3030.count < 1) {
			throw new Error('Ongeldig aantal chatvermeldingen.')
		}
		await sofia_4541()
		return new Promise((emma_1796, sam_5998) => {
			chrome.notifications.create(
				'yalsify-chat-mentions',
				{
					type: 'basic',
					iconUrl: chrome.runtime.getURL('images/icon_48.png'),
					title: 'Je bent genoemd in Yalsify',
					message: anouk_3030.count === 1 ? 'Je hebt een nieuwe chatvermelding.' : `Je hebt ${anouk_3030.count} nieuwe chatvermeldingen.`
				},
				sofia_7153 => {
					if (chrome.runtime.lastError) sam_5998(new Error(chrome.runtime.lastError.message))
					else emma_1796(sofia_7153)
				}
			)
		})
	}
	if (anouk_3030.action === 'mention-options' || anouk_3030.action === 'mention-read') {
		const niels_3223 = await sofia_4541()
		const ward_8667 = anouk_3030.action === 'mention-options' ? 'chat_list_mention_options' : 'chat_mark_mentions_read'
		return willem_5091(`/rest/v1/rpc/${ward_8667}`, {
			method: 'POST',
			session: niels_3223,
			body: {}
		})
	}
	if (anouk_3030.action === 'community-icons') {
		const lucas_1743 = await willem_5091('/rest/v1/rpc/yalsify_community_icons_get', {
			method: 'POST',
			body: {}
		})
		return Array.isArray(lucas_1743)
			? lucas_1743.map(laura_6514 => ({
					name: laura_6514.name,
					image_url: `${lisa_3433}/storage/v1/object/public/yalsify-chat-emoji/${encodeURIComponent(laura_6514.object_path)}`
				}))
			: []
	}
	const roos_6674 = await sofia_4541()
	if (anouk_3030.action === 'role-positions') {
		return willem_5091('/rest/v1/rpc/chat_role_positions', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'profile-get') {
		const aaron_8499 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aaron_8499)) {
			throw new Error('Ongeldig chataccount.')
		}
		const yvonne_7792 = await willem_5091('/rest/v1/rpc/chat_get_public_profile', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_user_id: aaron_8499
			}
		})
		if (yvonne_7792 && typeof yvonne_7792 === 'object') {
			yvonne_7792.banner_path = await willem_5091('/rest/v1/rpc/chat_get_public_banner_path', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_user_id: aaron_8499
				}
			})
		}
		if (yvonne_7792 && typeof yvonne_7792.avatar_path === 'string' && yvonne_7792.avatar_path) {
			yvonne_7792.avatar_url = `${lisa_3433}/storage/v1/object/public/yalsify-chat-avatars/${yvonne_7792.avatar_path.split('/').map(encodeURIComponent).join('/')}`
		}
		if (yvonne_7792 && typeof yvonne_7792.banner_path === 'string' && yvonne_7792.banner_path) {
			yvonne_7792.banner_url = `${lisa_3433}/storage/v1/object/public/yalsify-chat-banners/${yvonne_7792.banner_path.split('/').map(encodeURIComponent).join('/')}`
		}
		return yvonne_7792
	}
	if (anouk_3030.action === 'bot-profile-get') {
		const quinn_6677 = typeof anouk_3030.botKey === 'string' ? anouk_3030.botKey : ''
		const sam_2618 = await willem_5091('/rest/v1/rpc/chat_get_bot_profile', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_bot_key: quinn_6677
			}
		})
		if (sam_2618 && typeof sam_2618.avatar_path === 'string' && sam_2618.avatar_path) {
			sam_2618.avatar_url = ines_2585('yalsify-chat-avatars', sam_2618.avatar_path)
		}
		if (sam_2618 && typeof sam_2618.banner_path === 'string' && sam_2618.banner_path) {
			sam_2618.banner_url = ines_2585('yalsify-chat-banners', sam_2618.banner_path)
		}
		return sam_2618
	}
	if (anouk_3030.action === 'profile-save') {
		const vera_8531 = ['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'monospace']
		if (
			typeof anouk_3030.status !== 'string' ||
			typeof anouk_3030.bio !== 'string' ||
			typeof anouk_3030.profileColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.profileColor) ||
			typeof anouk_3030.profileBackgroundColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.profileBackgroundColor) ||
			!vera_8531.includes(anouk_3030.fontFamily)
		) {
			throw new Error('Controleer je status, profielkleuren en lettertype.')
		}
		if (anouk_3030.status.length > 48) {
			throw new Error('Je status mag maximaal 48 tekens zijn.')
		}
		if (anouk_3030.bio.length > 500) {
			throw new Error('Je bio mag maximaal 500 tekens zijn.')
		}
		try {
			return await willem_5091('/rest/v1/rpc/chat_save_own_public_profile', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_status: anouk_3030.status.trim(),
					p_profile_color: anouk_3030.profileColor,
					p_profile_background_color: anouk_3030.profileBackgroundColor,
					p_font_family: anouk_3030.fontFamily,
					p_bio: anouk_3030.bio.trim()
				}
			})
		} catch (stefan_3505) {
			if (stefan_3505.status === 404 || /schema cache|could not find the function/i.test(stefan_3505.message || ''))
				throw new Error('De database mist nog een update voor profielen. Voer sql/chat-profile-save-fix.sql uit in Supabase.')
			throw stefan_3505
		}
	}
	const yara_4000 = typeof anouk_3030.room === 'string' ? anouk_3030.room : nina_1985
	if (
		yara_4000 !== nina_1985 &&
		yara_4000 !== 'mod' &&
		yara_4000 !== 'counting' &&
		!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yara_4000)
	) {
		throw new Error('Ongeldige chatruimte.')
	}
	if (anouk_3030.action === 'counting-state') {
		return willem_5091('/rest/v1/rpc/chat_counting_state', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'counting-submit') {
		if (!Number.isSafeInteger(anouk_3030.number) || anouk_3030.number < 1) {
			throw new Error('Vul een geldig positief heel getal in.')
		}
		return willem_5091('/rest/v1/rpc/chat_counting_submit', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_number: anouk_3030.number
			}
		})
	}
	if (anouk_3030.action === 'guess-number-state') {
		return willem_5091('/rest/v1/rpc/chat_guess_number_state', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'guess-number-submit') {
		if (!Number.isSafeInteger(anouk_3030.number) || anouk_3030.number < 1 || anouk_3030.number > 100) {
			throw new Error('Vul een geldig heel getal van 1 tot 100 in.')
		}
		return willem_5091('/rest/v1/rpc/chat_guess_number_submit', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_number: anouk_3030.number
			}
		})
	}
	if (anouk_3030.action === 'guess-number-messages') {
		const pieter_7245 = await willem_5091('/rest/v1/rpc/chat_guess_number_messages', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
		const daan_4676 = Array.isArray(pieter_7245)
			? pieter_7245.reverse().map(tim_5079 => ({
					...tim_5079,
					avatar_url: typeof tim_5079.avatar_path === 'string' && tim_5079.avatar_path ? ines_2585('yalsify-chat-avatars', tim_5079.avatar_path) : ''
				}))
			: []
		try {
			const mila_9065 = await willem_5091('/rest/v1/rpc/chat_list_pending_blocked_messages', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_room: yara_4000
				}
			})
			if (Array.isArray(mila_9065) && mila_9065.length) {
				mila_9065.forEach(stefan_8895 => {
					daan_4676.push({
						id: `blocked-${stefan_8895.id}`,
						blocked_pending: true,
						attempt_id: stefan_8895.id,
						room: stefan_8895.room,
						nickname: stefan_8895.nickname,
						content: stefan_8895.content,
						matched_word: stefan_8895.matched_word,
						user_id: stefan_8895.user_id,
						created_at: stefan_8895.created_at
					})
				})
				daan_4676.sort((emma_8363, lucas_2063) => new Date(emma_8363.created_at) - new Date(lucas_2063.created_at))
			}
		} catch (lars_9769) {}
		return daan_4676
	}
	if (anouk_3030.action === 'allow-blocked-message') {
		const luna_8254 = Number(anouk_3030.attemptId)
		if (!Number.isInteger(luna_8254) || luna_8254 <= 0) {
			throw new Error('Het geblokkeerde bericht kon niet worden bepaald.')
		}
		return willem_5091('/rest/v1/rpc/chat_allow_blocked_message', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_attempt_id: luna_8254
			}
		})
	}
	if (anouk_3030.action === 'word-snake-state') {
		return willem_5091('/rest/v1/rpc/chat_word_snake_state', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'word-snake-submit') {
		if (typeof anouk_3030.word !== 'string' || !/^\p{L}{2,24}$/u.test(anouk_3030.word.trim())) {
			throw new Error('Vul een woord van 2 tot 24 letters in.')
		}
		return willem_5091('/rest/v1/rpc/chat_word_snake_submit', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_word: anouk_3030.word.trim()
			}
		})
	}
	if (anouk_3030.action === 'word-snake-messages') {
		const victor_3650 = await willem_5091('/rest/v1/rpc/chat_word_snake_messages', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
		return Array.isArray(victor_3650)
			? victor_3650.reverse().map(bas_4922 => ({
					...bas_4922,
					avatar_url: typeof bas_4922.avatar_path === 'string' && bas_4922.avatar_path ? ines_2585('yalsify-chat-avatars', bas_4922.avatar_path) : ''
				}))
			: []
	}
	if (anouk_3030.action === 'presence-list') {
		return willem_5091('/rest/v1/rpc/chat_list_room_presence', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000
			}
		})
	}
	if (anouk_3030.action === 'presence-heartbeat' || anouk_3030.action === 'presence-leave') {
		const katie_9065 = typeof anouk_3030.connectionId === 'string' ? anouk_3030.connectionId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(katie_9065)) {
			throw new Error('Ongeldige chatverbinding.')
		}
		const bram_8946 = anouk_3030.action === 'presence-heartbeat' ? 'chat_update_room_presence' : 'chat_leave_room_presence'
		return willem_5091(`/rest/v1/rpc/${bram_8946}`, {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000,
				p_connection_id: katie_9065
			}
		})
	}
	if (anouk_3030.action === 'validate-nickname') {
		await laura_1203(anouk_3030.nickname)
		const alex_9118 = await willem_5091('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_nickname: anouk_3030.nickname.trim(),
				p_room: yara_4000
			}
		})
		if (alex_9118 !== true) {
			throw new Error('Deze chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		return {
			valid: true
		}
	}
	if (anouk_3030.action === 'save-name') {
		const sofia_3287 = typeof anouk_3030.nickname === 'string' ? anouk_3030.nickname.trim() : ''
		await laura_1203(sofia_3287)
		const ben_3037 = await willem_5091('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_nickname: sofia_3287,
				p_room: yara_4000
			}
		})
		if (ben_3037 !== true) {
			throw new Error('Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		return willem_5091('/rest/v1/rpc/chat_save_own_name', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_nickname: sofia_3287
			}
		})
	}
	if (anouk_3030.action === 'set-verified-badge') {
		if (typeof anouk_3030.enabled !== 'boolean') throw new Error('Ongeldige verified-badge-instelling.')
		return willem_5091('/rest/v1/rpc/chat_set_verified_badge', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_enabled: anouk_3030.enabled
			}
		})
	}
	if (anouk_3030.action === 'upload-banner') {
		const ines_1229 = typeof anouk_3030.mimeType === 'string' ? anouk_3030.mimeType : ''
		const lisa_7218 = zoe_1312(ines_1229)
		const vera_7222 = typeof anouk_3030.dataBase64 === 'string' ? anouk_3030.dataBase64 : ''
		if (!lisa_7218) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!vera_7222 || vera_7222.length > 5592405 || !/^[A-Za-z0-9+/]+={0,2}$/.test(vera_7222)) {
			throw new Error('De banner mag maximaal 4 MB groot zijn.')
		}
		let alex_2967
		try {
			alex_2967 = atob(vera_7222)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!alex_2967.length || alex_2967.length > 4194304) throw new Error('De banner mag maximaal 4 MB groot zijn.')
		const luna_7709 = Uint8Array.from(alex_2967, casper_6336 => casper_6336.charCodeAt(0))
		koen_8009(luna_7709, ines_1229)
		const hans_3170 = await willem_5091('/auth/v1/user', {
			session: roos_6674
		})
		if (typeof hans_3170?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(hans_3170.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const hans_9251 = `${hans_3170.id}/${crypto.randomUUID()}.${lisa_7218}`
		await lucas_1497(`/storage/v1/object/yalsify-chat-banners/${hans_9251}`, {
			method: 'POST',
			session: roos_6674,
			body: new Blob([luna_7709], {
				type: ines_1229
			}),
			mimeType: ines_1229
		})
		let casper_5768
		try {
			casper_5768 = await willem_5091('/rest/v1/rpc/chat_set_own_banner', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_object_path: hans_9251
				}
			})
		} catch (leon_1625) {
			try {
				await lucas_1497('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [hans_9251]
					})
				})
			} catch (fleur_9845) {
				throw new Error(`${leon_1625.message} Upload kon niet worden opgeruimd: ${fleur_9845.message}`)
			}
			throw leon_1625
		}
		let ward_9315 = ''
		if (typeof casper_5768 === 'string' && casper_5768.startsWith(`${hans_3170.id}/`)) {
			try {
				await lucas_1497('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [casper_5768]
					})
				})
			} catch (kevin_4937) {
				ward_9315 = `Nieuwe banner is opgeslagen, maar de vorige kon niet worden verwijderd: ${kevin_4937.message}`
			}
		}
		return {
			banner_url: `${lisa_3433}/storage/v1/object/public/yalsify-chat-banners/${hans_9251}`,
			cleanup_warning: ward_9315
		}
	}
	if (anouk_3030.action === 'delete-banner') {
		const tessa_1381 = await willem_5091('/auth/v1/user', {
			session: roos_6674
		})
		if (typeof tessa_1381?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tessa_1381.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const laura_1554 = await willem_5091('/rest/v1/rpc/chat_set_own_banner', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_object_path: null
			}
		})
		if (typeof laura_1554 === 'string' && laura_1554.startsWith(`${tessa_1381.id}/`)) {
			try {
				await lucas_1497('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [laura_1554]
					})
				})
			} catch {}
		}
		return {
			deleted: true
		}
	}
	if (anouk_3030.action === 'upload-avatar') {
		const quinn_1389 = typeof anouk_3030.mimeType === 'string' ? anouk_3030.mimeType : ''
		const finn_4745 = zoe_1312(quinn_1389)
		const fleur_6251 = typeof anouk_3030.dataBase64 === 'string' ? anouk_3030.dataBase64 : ''
		if (!finn_4745) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!fleur_6251 || fleur_6251.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(fleur_6251)) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		let jasmine_4953
		try {
			jasmine_4953 = atob(fleur_6251)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!jasmine_4953.length || jasmine_4953.length > 2097152) throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		const seppe_6709 = Uint8Array.from(jasmine_4953, alex_9337 => alex_9337.charCodeAt(0))
		koen_8009(seppe_6709, quinn_1389)
		const ines_5265 = await willem_5091('/auth/v1/user', {
			session: roos_6674
		})
		if (typeof ines_5265?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(ines_5265.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const emma_7242 = `${ines_5265.id}/${crypto.randomUUID()}.${finn_4745}`
		await lucas_1497(`/storage/v1/object/yalsify-chat-avatars/${emma_7242}`, {
			method: 'POST',
			session: roos_6674,
			body: new Blob([seppe_6709], {
				type: quinn_1389
			}),
			mimeType: quinn_1389
		})
		let victor_3096
		try {
			victor_3096 = await willem_5091('/rest/v1/rpc/chat_set_own_avatar', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_object_path: emma_7242
				}
			})
		} catch (lotte_4777) {
			try {
				await lucas_1497('/storage/v1/object/yalsify-chat-avatars', {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [emma_7242]
					})
				})
			} catch (sara_2476) {
				throw new Error(`${lotte_4777.message} Upload kon niet worden opgeruimd: ${sara_2476.message}`)
			}
			throw lotte_4777
		}
		let robin_7895 = ''
		if (typeof victor_3096 === 'string' && victor_3096.startsWith(`${ines_5265.id}/`)) {
			try {
				await lucas_1497('/storage/v1/object/yalsify-chat-avatars', {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [victor_3096]
					})
				})
			} catch (jelle_5494) {
				robin_7895 = `Nieuwe foto is opgeslagen, maar de vorige foto kon niet worden verwijderd: ${jelle_5494.message}`
			}
		}
		return {
			image_url: `${lisa_3433}/storage/v1/object/public/yalsify-chat-avatars/${emma_7242}`,
			cleanup_warning: robin_7895
		}
	}
	if (anouk_3030.action === 'custom-emojis') {
		const emma_2083 = await willem_5091('/rest/v1/rpc/chat_list_custom_emojis', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
		return Array.isArray(emma_2083)
			? emma_2083.map(yvonne_3928 => ({
					emoji_id: yvonne_3928.emoji_id,
					name: yvonne_3928.name,
					image_url: `${lisa_3433}/storage/v1/object/public/yalsify-chat-emoji/${encodeURIComponent(yvonne_3928.object_path)}`
				}))
			: []
	}
	if (anouk_3030.action === 'owner-bot-profiles') {
		const maarten_1409 = await willem_5091('/rest/v1/rpc/chat_list_bot_profiles', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
		return Array.isArray(maarten_1409)
			? maarten_1409.map(eli_9292 => ({
					...eli_9292,
					avatar_url: eli_9292.avatar_path ? ines_2585('yalsify-chat-avatars', eli_9292.avatar_path) : '',
					banner_url: eli_9292.banner_path ? ines_2585('yalsify-chat-banners', eli_9292.banner_path) : ''
				}))
			: []
	}
	if (anouk_3030.action === 'owner-save-bot-profile') {
		const quinn_5491 = typeof anouk_3030.botKey === 'string' ? anouk_3030.botKey : ''
		const willem_1113 = typeof anouk_3030.nickname === 'string' ? anouk_3030.nickname.trim() : ''
		if (!['system', 'counting'].includes(quinn_5491)) throw new Error('Ongeldig botprofiel.')
		if (!willem_1113 || willem_1113.length > 24) throw new Error('Een botnaam moet 1 tot 24 tekens lang zijn.')
		if (typeof anouk_3030.clearAvatar !== 'boolean' || typeof anouk_3030.clearBanner !== 'boolean') {
			throw new Error('Ongeldige botprofielinstellingen.')
		}
		const anouk_8991 = await willem_5091('/rest/v1/rpc/chat_list_bot_profiles', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
		const thomas_7618 = Array.isArray(anouk_8991) ? anouk_8991.find(xander_2743 => xander_2743.bot_key === quinn_5491) : null
		if (!thomas_7618) throw new Error('Dit botprofiel bestaat niet.')
		const jelle_3379 = await willem_5091('/auth/v1/user', {
			session: roos_6674
		})
		if (typeof jelle_3379?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jelle_3379.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const noah_9096 = []
		const emma_6894 = async (amber_4472, noah_1149, jelle_6850, luna_7843) => {
			if (amber_4472 == null) return null
			if (!amber_4472 || typeof amber_4472.mimeType !== 'string' || typeof amber_4472.dataBase64 !== 'string') {
				throw new Error(`Ongeldige ${luna_7843}.`)
			}
			const vera_3018 = zoe_1312(amber_4472.mimeType)
			if (!vera_3018) throw new Error(`Alleen PNG, JPG, GIF en WebP zijn toegestaan voor de ${luna_7843}.`)
			if (
				!amber_4472.dataBase64 ||
				amber_4472.dataBase64.length > Math.ceil((jelle_6850 * 4) / 3) + 4 ||
				!/^[A-Za-z0-9+/]+={0,2}$/.test(amber_4472.dataBase64)
			) {
				throw new Error(`De ${luna_7843} is te groot of bevat ongeldige data.`)
			}
			let ruben_4352
			try {
				ruben_4352 = atob(amber_4472.dataBase64)
			} catch {
				throw new Error(`De ${luna_7843} bevat ongeldige data.`)
			}
			if (!ruben_4352.length || ruben_4352.length > jelle_6850) throw new Error(`De ${luna_7843} is te groot.`)
			const amber_7473 = Uint8Array.from(ruben_4352, milo_5900 => milo_5900.charCodeAt(0))
			koen_8009(amber_7473, amber_4472.mimeType)
			const lotte_1661 = `${jelle_3379.id}/${crypto.randomUUID()}.${vera_3018}`
			await lucas_1497(`/storage/v1/object/${noah_1149}/${lotte_1661}`, {
				method: 'POST',
				session: roos_6674,
				body: new Blob([amber_7473], {
					type: amber_4472.mimeType
				}),
				mimeType: amber_4472.mimeType
			})
			noah_9096.push({
				bucket: noah_1149,
				objectPath: lotte_1661
			})
			return lotte_1661
		}
		const zara_4475 = async () => {
			const jules_6096 = []
			for (const jules_2453 of noah_9096) {
				try {
					await lucas_1497(`/storage/v1/object/${jules_2453.bucket}`, {
						method: 'DELETE',
						session: roos_6674,
						body: JSON.stringify({
							prefixes: [jules_2453.objectPath]
						})
					})
				} catch (kevin_2834) {
					jules_6096.push(kevin_2834.message)
				}
			}
			return jules_6096
		}
		let yvonne_4917 = anouk_3030.clearAvatar ? null : thomas_7618.avatar_path
		let max_5619 = anouk_3030.clearBanner ? null : thomas_7618.banner_path
		try {
			const seppe_4851 = await emma_6894(anouk_3030.avatar, 'yalsify-chat-avatars', 2097152, 'profielfoto')
			const zara_8699 = await emma_6894(anouk_3030.banner, 'yalsify-chat-banners', 4194304, 'banner')
			if (seppe_4851) yvonne_4917 = seppe_4851
			if (zara_8699) max_5619 = zara_8699
		} catch (zoe_6358) {
			const jasmine_5711 = await zara_4475()
			if (jasmine_5711.length) throw new Error(`${zoe_6358.message} Upload opruimen mislukt: ${jasmine_5711.join('; ')}`)
			throw zoe_6358
		}
		let isa_1047
		try {
			isa_1047 = await willem_5091('/rest/v1/rpc/chat_save_bot_profile', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_bot_key: quinn_5491,
					p_nickname: willem_1113,
					p_avatar_path: yvonne_4917,
					p_banner_path: max_5619
				}
			})
		} catch (ben_8245) {
			const yara_7445 = await zara_4475()
			if (yara_7445.length) throw new Error(`${ben_8245.message} Upload opruimen mislukt: ${yara_7445.join('; ')}`)
			throw ben_8245
		}
		const ward_3231 = []
		for (const [xander_5387, jules_6997, seppe_2400] of [
			['yalsify-chat-avatars', isa_1047?.previous_avatar_path, yvonne_4917],
			['yalsify-chat-banners', isa_1047?.previous_banner_path, max_5619]
		]) {
			if (typeof jules_6997 !== 'string' || jules_6997 === seppe_2400 || !jules_6997.startsWith(`${jelle_3379.id}/`)) continue
			try {
				await lucas_1497(`/storage/v1/object/${xander_5387}`, {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [jules_6997]
					})
				})
			} catch (sofia_4439) {
				ward_3231.push(sofia_4439.message)
			}
		}
		return {
			nickname: willem_1113,
			avatar_url: yvonne_4917 ? ines_2585('yalsify-chat-avatars', yvonne_4917) : '',
			banner_url: max_5619 ? ines_2585('yalsify-chat-banners', max_5619) : '',
			cleanup_warning: ward_3231.length ? `Botprofiel opgeslagen, maar oude afbeeldingen konden niet worden verwijderd: ${ward_3231.join('; ')}` : ''
		}
	}
	if (anouk_3030.action === 'owner-upload-emoji') {
		const niels_8090 = typeof anouk_3030.name === 'string' ? anouk_3030.name.trim().toLowerCase() : ''
		const lotte_4788 = typeof anouk_3030.mimeType === 'string' ? anouk_3030.mimeType : ''
		const wout_4496 = zoe_1312(lotte_4788)
		const amber_5180 = typeof anouk_3030.dataBase64 === 'string' ? anouk_3030.dataBase64 : ''
		if (!/^[a-z0-9_]{2,24}$/.test(niels_8090)) {
			throw new Error('De emojinaam moet 2 tot 24 letters, cijfers of underscores bevatten.')
		}
		if (!wout_4496) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!amber_5180 || amber_5180.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(amber_5180)) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		let daan_2399
		try {
			daan_2399 = atob(amber_5180)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!daan_2399.length || daan_2399.length > 2097152) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		const koen_8779 = Uint8Array.from(daan_2399, yannick_1482 => yannick_1482.charCodeAt(0))
		koen_8009(koen_8779, lotte_4788)
		const eli_5156 = `${crypto.randomUUID()}.${wout_4496}`
		const lars_4002 = new Blob([koen_8779], {
			type: lotte_4788
		})
		await lucas_1497(`/storage/v1/object/yalsify-chat-emoji/${eli_5156}`, {
			method: 'POST',
			session: roos_6674,
			body: lars_4002,
			mimeType: lotte_4788
		})
		try {
			const eli_2316 = await willem_5091('/rest/v1/rpc/chat_add_custom_emoji', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_name: niels_8090,
					p_object_path: eli_5156,
					p_mime_type: lotte_4788
				}
			})
			return {
				emoji_id: eli_2316,
				name: niels_8090,
				image_url: `${lisa_3433}/storage/v1/object/public/yalsify-chat-emoji/${eli_5156}`
			}
		} catch (noah_6262) {
			try {
				await lucas_1497('/storage/v1/object/yalsify-chat-emoji', {
					method: 'DELETE',
					session: roos_6674,
					body: JSON.stringify({
						prefixes: [eli_5156]
					})
				})
			} catch (casper_8624) {
				throw new Error(`${noah_6262.message} Upload kon niet worden opgeruimd: ${casper_8624.message}`)
			}
			throw noah_6262
		}
	}
	if (anouk_3030.action === 'badge-visibility') {
		return willem_5091('/rest/v1/rpc/chat_get_badge_visibility', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'set-badge-visibility') {
		if (typeof anouk_3030.hidden !== 'boolean') throw new Error('Ongeldige badge-instelling.')
		return willem_5091('/rest/v1/rpc/chat_set_badge_visibility', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_hidden: anouk_3030.hidden
			}
		})
	}
	if (anouk_3030.action === 'owner-users') {
		return willem_5091('/rest/v1/rpc/chat_list_users', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'manage-user-name') {
		const isa_1369 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		const sara_2907 = typeof anouk_3030.nickname === 'string' ? anouk_3030.nickname.trim() : null
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(isa_1369)) {
			throw new Error('Ongeldig gebruikersaccount.')
		}
		if (anouk_3030.nickname !== null && typeof anouk_3030.nickname !== 'string') {
			throw new Error('Ongeldige chatnaam.')
		}
		if (sara_2907 !== null && (!sara_2907 || sara_2907.length > 24)) {
			throw new Error('Een chatnaam moet 1 tot 24 tekens lang zijn.')
		}
		if (typeof anouk_3030.canChangeName !== 'boolean') {
			throw new Error('Kies of de gebruiker de naam zelf mag wijzigen.')
		}
		return willem_5091('/rest/v1/rpc/chat_manage_user_name', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_user_id: isa_1369,
				p_nickname: sara_2907,
				p_can_change_name: anouk_3030.canChangeName
			}
		})
	}
	if (anouk_3030.action === 'owner-set-profile-permissions') {
		const alex_6132 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(alex_6132) ||
			typeof anouk_3030.canSetStatus !== 'boolean' ||
			typeof anouk_3030.canSetAvatar !== 'boolean'
		) {
			throw new Error('Kies geldige profielrechten voor een chataccount.')
		}
		return willem_5091('/rest/v1/rpc/chat_manage_user_profile_permissions', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_user_id: alex_6132,
				p_can_set_status: anouk_3030.canSetStatus,
				p_can_set_avatar: anouk_3030.canSetAvatar
			}
		})
	}
	if (anouk_3030.action === 'owner-set-user-profile') {
		const niels_8445 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(niels_8445) ||
			typeof anouk_3030.status !== 'string' ||
			anouk_3030.status.length > 48 ||
			typeof anouk_3030.bio !== 'string' ||
			anouk_3030.bio.length > 500
		) {
			throw new Error('Controleer of de status en bio geldig zijn.')
		}
		return willem_5091('/rest/v1/rpc/chat_owner_set_user_profile', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_user_id: niels_8445,
				p_status: anouk_3030.status.trim(),
				p_bio: anouk_3030.bio.trim()
			}
		})
	}
	if (anouk_3030.action === 'owner-list-whitelisted-words') {
		return willem_5091('/rest/v1/rpc/chat_list_whitelisted_words', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-add-whitelisted-word' || anouk_3030.action === 'owner-remove-whitelisted-word') {
		const kevin_4244 = typeof anouk_3030.word === 'string' ? anouk_3030.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(kevin_4244)) {
			throw new Error('Gebruik alleen letters en cijfers (1 tot 80 tekens).')
		}
		return willem_5091(`/rest/v1/rpc/${anouk_3030.action === 'owner-add-whitelisted-word' ? 'chat_add_whitelisted_word' : 'chat_remove_whitelisted_word'}`, {
			method: 'POST',
			session: roos_6674,
			body: {
				p_word: kevin_4244
			}
		})
	}
	if (anouk_3030.action === 'owner-day-overview') {
		const yannick_2319 = typeof anouk_3030.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(anouk_3030.day) ? anouk_3030.day : null
		return willem_5091('/rest/v1/rpc/chat_day_overview', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_day: yannick_2319
			}
		})
	}
	if (anouk_3030.action === 'owner-list-blocked-words') {
		return willem_5091('/rest/v1/rpc/chat_list_blocked_words', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-add-blocked-word') {
		const rick_1992 = typeof anouk_3030.word === 'string' ? anouk_3030.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(rick_1992)) {
			throw new Error('Gebruik alleen letters en cijfers (1 tot 80 tekens).')
		}
		return willem_5091('/rest/v1/rpc/chat_add_blocked_word', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_word: rick_1992
			}
		})
	}
	if (anouk_3030.action === 'owner-remove-blocked-word') {
		const jasmine_3237 = typeof anouk_3030.word === 'string' ? anouk_3030.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(jasmine_3237)) {
			throw new Error('Ongeldig filterwoord.')
		}
		return willem_5091('/rest/v1/rpc/chat_remove_blocked_word', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_word: jasmine_3237
			}
		})
	}
	if (anouk_3030.action === 'approve-blocked-name') {
		const isa_7959 = Number(anouk_3030.attemptId)
		if (!Number.isSafeInteger(isa_7959) || isa_7959 < 1) {
			throw new Error('Ongeldige naam-melding.')
		}
		return willem_5091('/rest/v1/rpc/chat_approve_blocked_name', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_attempt_id: isa_7959
			}
		})
	}
	if (anouk_3030.action === 'owner-set-role') {
		const mila_8215 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		const niels_5995 = typeof anouk_3030.role === 'string' ? anouk_3030.role : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(mila_8215)) {
			throw new Error('Ongeldig gebruikersaccount.')
		}
		if (!['member', 'moderator', 'admin'].includes(niels_5995)) {
			throw new Error('Ongeldige rol.')
		}
		return willem_5091('/rest/v1/rpc/chat_set_user_role', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_user_id: mila_8215,
				p_role: niels_5995
			}
		})
	}
	if (anouk_3030.action === 'set-badge-role') {
		const casper_2134 = typeof anouk_3030.role === 'string' ? anouk_3030.role : ''
		if (!['owner', 'admin', 'moderator'].includes(casper_2134) && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(casper_2134)) {
			throw new Error('Ongeldige rolbadge.')
		}
		return willem_5091('/rest/v1/rpc/chat_set_badge_role', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_role: casper_2134
			}
		})
	}
	if (anouk_3030.action === 'owner-set-role-order') {
		const victor_9073 = Array.isArray(anouk_3030.roleIds) ? anouk_3030.roleIds : []
		if (!victor_9073.length || victor_9073.some(lisa_5553 => !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(lisa_5553)))) {
			throw new Error('Ongeldige rolvolgorde.')
		}
		return willem_5091('/rest/v1/rpc/chat_set_role_order', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_role_ids: victor_9073
			}
		})
	}
	if (anouk_3030.action === 'owner-custom-roles') {
		return willem_5091('/rest/v1/rpc/chat_list_custom_roles', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-staff-badges') {
		return willem_5091('/rest/v1/rpc/chat_staff_badge_get', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-save-staff-badge') {
		const finn_4553 = typeof anouk_3030.badgeLabel === 'string' ? anouk_3030.badgeLabel.trim() : ''
		if (
			!['admin', 'moderator'].includes(anouk_3030.role) ||
			!finn_4553 ||
			finn_4553.length > 16 ||
			typeof anouk_3030.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.badgeColor) ||
			typeof anouk_3030.badgeColor2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.badgeColor2) ||
			!['solid', 'gradient', 'rainbow'].includes(anouk_3030.badgeEffect)
		) {
			throw new Error('Ongeldige badge-instellingen.')
		}
		return willem_5091('/rest/v1/rpc/chat_staff_badge_save', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_role: anouk_3030.role,
				p_badge_label: finn_4553,
				p_badge_color: anouk_3030.badgeColor,
				p_badge_color_2: anouk_3030.badgeColor2,
				p_badge_effect: anouk_3030.badgeEffect
			}
		})
	}
	if (anouk_3030.action === 'owner-role-badge') {
		return willem_5091('/rest/v1/rpc/chat_owner_role_badge_get', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-save-role-badge') {
		const yannick_4099 = typeof anouk_3030.badgeLabel === 'string' ? anouk_3030.badgeLabel.trim() : ''
		const leon_5598 = typeof anouk_3030.badgeEmoji === 'string' ? anouk_3030.badgeEmoji : ''
		if (
			!yannick_4099 ||
			yannick_4099.length > 16 ||
			(leon_5598 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(leon_5598)) ||
			typeof anouk_3030.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.badgeColor) ||
			typeof anouk_3030.badgeColor2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.badgeColor2) ||
			!['solid', 'gradient', 'rainbow'].includes(anouk_3030.badgeEffect)
		) {
			throw new Error('Ongeldige Owner-badge-instellingen.')
		}
		return willem_5091('/rest/v1/rpc/chat_owner_role_badge_save', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_badge_label: yannick_4099,
				p_badge_color: anouk_3030.badgeColor,
				p_badge_color_2: anouk_3030.badgeColor2,
				p_badge_effect: anouk_3030.badgeEffect,
				p_badge_emoji: leon_5598 || null
			}
		})
	}
	if (anouk_3030.action === 'owner-role-users') {
		return willem_5091('/rest/v1/rpc/chat_list_role_users', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-rooms') {
		return willem_5091('/rest/v1/rpc/chat_list_owner_rooms', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'owner-create-room') {
		const tim_9420 = typeof anouk_3030.roleId === 'string' ? anouk_3030.roleId : ''
		const wout_4046 = typeof anouk_3030.name === 'string' ? anouk_3030.name.trim() : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tim_9420) || !wout_4046 || wout_4046.length > 40) {
			throw new Error('Vul een geldige ruimtenaam en rol in.')
		}
		return willem_5091('/rest/v1/rpc/chat_create_role_room', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_name: wout_4046,
				p_role_id: tim_9420
			}
		})
	}
	if (anouk_3030.action === 'owner-delete-room') {
		const yara_4922 = typeof anouk_3030.roomId === 'string' ? anouk_3030.roomId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yara_4922)) {
			throw new Error('Ongeldige chatruimte.')
		}
		return willem_5091('/rest/v1/rpc/chat_delete_role_room', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room_id: yara_4922
			}
		})
	}
	if (anouk_3030.action === 'owner-set-user-custom-roles') {
		const ruben_9316 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		const mila_1480 = anouk_3030.roleIds
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(ruben_9316) ||
			!Array.isArray(mila_1480) ||
			mila_1480.some(olivia_1205 => typeof olivia_1205 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(olivia_1205))
		) {
			throw new Error('Ongeldige roltoewijzing.')
		}
		return willem_5091('/rest/v1/rpc/chat_set_user_custom_roles', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_user_id: ruben_9316,
				p_role_ids: mila_1480
			}
		})
	}
	if (anouk_3030.action === 'owner-save-custom-role') {
		const daan_9967 = anouk_3030.roleId === null ? null : typeof anouk_3030.roleId === 'string' ? anouk_3030.roleId : ''
		if (daan_9967 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(daan_9967)) {
			throw new Error('Ongeldige rol.')
		}
		const xander_9779 = typeof anouk_3030.name === 'string' ? anouk_3030.name.trim() : ''
		const sam_9853 = typeof anouk_3030.badgeLabel === 'string' ? anouk_3030.badgeLabel.trim() : ''
		if (
			!xander_9779 ||
			xander_9779.length > 32 ||
			!sam_9853 ||
			sam_9853.length > 16 ||
			typeof anouk_3030.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.badgeColor) ||
			!anouk_3030.permissions ||
			typeof anouk_3030.permissions !== 'object' ||
			Array.isArray(anouk_3030.permissions)
		) {
			throw new Error('Vul de rolinstellingen volledig in.')
		}
		const victor_4718 = [
			'moderate_chat',
			'manage_bans',
			'access_mod_chat',
			'assign_roles',
			'manage_names',
			'manage_blocked_words',
			'manage_chat_rules',
			'manage_rooms',
			'manage_emojis',
			'manage_banner',
			'manage_minigames',
			'badge_emoji',
			'badge_effect',
			'badge_color_2'
		]
		if (
			typeof anouk_3030.permissions.badge_emoji !== 'string' ||
			(anouk_3030.permissions.badge_emoji.length > 8 &&
				!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(anouk_3030.permissions.badge_emoji)) ||
			!['solid', 'gradient', 'rainbow'].includes(anouk_3030.permissions.badge_effect) ||
			typeof anouk_3030.permissions.badge_color_2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(anouk_3030.permissions.badge_color_2)
		) {
			throw new Error('Ongeldige badge-instellingen.')
		}
		const zara_7938 = {}
		for (const seppe_3334 of victor_4718) {
			if (['badge_emoji', 'badge_effect', 'badge_color_2'].includes(seppe_3334)) {
				zara_7938[seppe_3334] = anouk_3030.permissions[seppe_3334]
			} else {
				if (typeof anouk_3030.permissions[seppe_3334] !== 'boolean') throw new Error('Ongeldige rolmachtiging.')
				zara_7938[seppe_3334] = anouk_3030.permissions[seppe_3334]
			}
		}
		return willem_5091('/rest/v1/rpc/chat_save_custom_role', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_role_id: daan_9967,
				p_name: xander_9779,
				p_badge_label: sam_9853,
				p_badge_color: anouk_3030.badgeColor,
				p_permissions: zara_7938
			}
		})
	}
	if (anouk_3030.action === 'owner-set-custom-role-users') {
		const yvonne_3385 = typeof anouk_3030.roleId === 'string' ? anouk_3030.roleId : ''
		const zara_4719 = anouk_3030.userIds
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yvonne_3385) ||
			!Array.isArray(zara_4719) ||
			zara_4719.some(kevin_1847 => typeof kevin_1847 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(kevin_1847))
		) {
			throw new Error('Ongeldige roltoewijzing.')
		}
		return willem_5091('/rest/v1/rpc/chat_set_custom_role_users', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_role_id: yvonne_3385,
				p_user_ids: zara_4719
			}
		})
	}
	if (anouk_3030.action === 'owner-delete-custom-role') {
		const casper_7167 = typeof anouk_3030.roleId === 'string' ? anouk_3030.roleId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(casper_7167)) {
			throw new Error('Ongeldige rol.')
		}
		return willem_5091('/rest/v1/rpc/chat_delete_custom_role', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_role_id: casper_7167
			}
		})
	}
	if (anouk_3030.action === 'list') {
		const pieter_4087 = await willem_5091('/rest/v1/rpc/chat_list_messages', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000
			}
		})
		return Array.isArray(pieter_4087)
			? pieter_4087.reverse().map(noah_1858 => ({
					...noah_1858,
					avatar_url: typeof noah_1858.avatar_path === 'string' && noah_1858.avatar_path ? ines_2585('yalsify-chat-avatars', noah_1858.avatar_path) : ''
				}))
			: []
	}
	if (anouk_3030.action === 'report-message') {
		const aaron_5149 = typeof anouk_3030.messageId === 'string' ? anouk_3030.messageId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aaron_5149)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return willem_5091('/rest/v1/rpc/chat_report_message', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_message_id: aaron_5149
			}
		})
	}
	if (anouk_3030.action === 'send') {
		const ruben_8596 = typeof anouk_3030.nickname === 'string' ? anouk_3030.nickname.trim() : ''
		const maarten_5626 = typeof anouk_3030.content === 'string' ? anouk_3030.content.trim() : ''
		const katie_4821 = anouk_3030.replyToMessageId == null ? null : anouk_3030.replyToMessageId
		if (katie_4821 !== null && (typeof katie_4821 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(katie_4821))) {
			throw new Error('Het bericht waarop je wilt antwoorden is ongeldig.')
		}
		await laura_1203(ruben_8596)
		if (!maarten_5626 || maarten_5626.length > 1000) throw new Error('Een bericht moet 1 tot 1000 tekens lang zijn.')
		const robin_7900 = willem_5091('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_nickname: ruben_8596,
				p_room: yara_4000
			}
		})
		const luna_5036 = willem_5091('/rest/v1/rpc/chat_precheck_message', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000,
				p_nickname: ruben_8596,
				p_content: maarten_5626,
				p_reply_to_message_id: katie_4821,
				p_record: true
			}
		}).catch(casper_2664 => {
			if (casper_2664.status !== 404 && casper_2664.status !== 400) throw casper_2664
			return null
		})
		const vera_7328 = await robin_7900
		if (vera_7328 !== true) {
			luna_5036.catch(() => {})
			throw new Error('Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		const robin_4162 = await luna_5036
		if (typeof robin_4162 === 'string' && robin_4162) {
			throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan. Alleen moderators zien dit bericht.' + '|woord=' + robin_4162)
		}
		const sam_9162 = await willem_5091(`/rest/v1/rpc/${katie_4821 ? 'chat_send_message_with_reply' : 'chat_send_message'}`, {
			method: 'POST',
			session: roos_6674,
			body: katie_4821
				? {
						p_room: yara_4000,
						p_nickname: ruben_8596,
						p_content: maarten_5626,
						p_reply_to_message_id: katie_4821
					}
				: {
						p_room: yara_4000,
						p_nickname: ruben_8596,
						p_content: maarten_5626
					}
		})
		if (sam_9162 === null) {
			try {
				await willem_5091('/rest/v1/rpc/chat_save_blocked_message', {
					method: 'POST',
					session: roos_6674,
					body: {
						p_room: yara_4000,
						p_content: maarten_5626,
						p_reply_to_message_id: katie_4821
					}
				})
			} catch (wout_8590) {}
			throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan. Alleen moderators zien dit bericht.')
		}
		return {
			sent: true
		}
	}
	if (anouk_3030.action === 'react') {
		const bram_3954 = typeof anouk_3030.messageId === 'string' ? anouk_3030.messageId : ''
		const daan_9512 = typeof anouk_3030.emoji === 'string' ? anouk_3030.emoji : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(bram_3954)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return willem_5091('/rest/v1/rpc/chat_toggle_message_reaction', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_message_id: bram_3954,
				p_emoji: daan_9512
			}
		})
	}
	if (anouk_3030.action === 'pinned-list') {
		return willem_5091('/rest/v1/rpc/chat_list_pinned_messages', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000
			}
		})
	}
	if (anouk_3030.action === 'pin-message') {
		const victor_1044 = typeof anouk_3030.messageId === 'string' ? anouk_3030.messageId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(victor_1044) || typeof anouk_3030.pinned !== 'boolean') {
			throw new Error('Ongeldig vastgemaakt bericht.')
		}
		return willem_5091('/rest/v1/rpc/chat_set_message_pin', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_message_id: victor_1044,
				p_pinned: anouk_3030.pinned
			}
		})
	}
	if (anouk_3030.action === 'word-alerts') {
		return willem_5091('/rest/v1/rpc/chat_list_blocked_word_attempts', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'delete') {
		if (typeof anouk_3030.messageId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(anouk_3030.messageId)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return willem_5091('/rest/v1/rpc/chat_delete_message', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_message_id: anouk_3030.messageId
			}
		})
	}
	if (anouk_3030.action === 'edit') {
		const mila_5919 = typeof anouk_3030.messageId === 'string' ? anouk_3030.messageId : ''
		const fleur_7904 = typeof anouk_3030.content === 'string' ? anouk_3030.content.trim() : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(mila_5919)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		if (!fleur_7904 || fleur_7904.length > 1000) throw new Error('Een bericht moet 1 tot 1000 tekens lang zijn.')
		let amber_3487 = null
		try {
			amber_3487 = await willem_5091('/rest/v1/rpc/chat_precheck_message', {
				method: 'POST',
				session: roos_6674,
				body: {
					p_room: 'algemeen',
					p_nickname: '',
					p_content: fleur_7904,
					p_record: false
				}
			})
		} catch (ward_4543) {
			if (ward_4543.status !== 404 && ward_4543.status !== 400) throw ward_4543
		}
		if (typeof amber_3487 === 'string' && amber_3487) {
			throw new Error('Bewerken geblokkeerd: het bevat een woord dat niet is toegestaan.')
		}
		const stefan_6745 = await willem_5091('/rest/v1/rpc/chat_edit_own_message', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_message_id: mila_5919,
				p_content: fleur_7904
			}
		})
		if (stefan_6745 !== true) {
			throw new Error('Bewerken geblokkeerd: het bevat een woord dat niet is toegestaan.')
		}
		return {
			edited: true
		}
	}
	if (anouk_3030.action === 'ban' || anouk_3030.action === 'mute' || anouk_3030.action === 'unban' || anouk_3030.action === 'unmute') {
		const hans_9179 = typeof anouk_3030.userId === 'string' ? anouk_3030.userId : ''
		if (!hans_9179) throw new Error('De chatgebruiker kon niet worden bepaald.')
		if (anouk_3030.action === 'mute' && (!Number.isInteger(anouk_3030.minutes) || anouk_3030.minutes < 1 || anouk_3030.minutes > 10080)) {
			throw new Error('Een demping moet 1 minuut tot 7 dagen duren.')
		}
		if (anouk_3030.action === 'mute' || anouk_3030.action === 'ban') {
			if (typeof anouk_3030.reason !== 'string' || !anouk_3030.reason.trim() || anouk_3030.reason.trim().length > 500) {
				throw new Error('Een reden van 1 tot 500 tekens is verplicht.')
			}
		}
		const vera_2387 = {
			ban: [
				'chat_ban_user',
				{
					p_user_id: hans_9179,
					p_reason: anouk_3030.reason
				}
			],
			mute: [
				'chat_mute_user',
				{
					p_user_id: hans_9179,
					p_minutes: anouk_3030.minutes,
					p_reason: anouk_3030.reason
				}
			],
			unban: [
				'chat_unban_user',
				{
					p_user_id: hans_9179
				}
			],
			unmute: [
				'chat_unmute_user',
				{
					p_user_id: hans_9179
				}
			]
		}[anouk_3030.action]
		return willem_5091(`/rest/v1/rpc/${vera_2387[0]}`, {
			method: 'POST',
			session: roos_6674,
			body: vera_2387[1]
		})
	}
	if (anouk_3030.action === 'save-chat-rules') {
		if (typeof anouk_3030.rules !== 'string') throw new Error('De chatregels ontbreken.')
		return willem_5091('/rest/v1/rpc/chat_save_rules', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_rules: anouk_3030.rules
			}
		})
	}
	if (anouk_3030.action === 'bans') {
		return willem_5091('/rest/v1/rpc/chat_list_bans', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'muted-users') {
		return willem_5091('/rest/v1/rpc/chat_list_mutes', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'logs') {
		return willem_5091('/rest/v1/rpc/chat_list_moderation_logs', {
			method: 'POST',
			session: roos_6674,
			body: {}
		})
	}
	if (anouk_3030.action === 'room-settings') {
		return willem_5091('/rest/v1/rpc/chat_get_room_settings', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000
			}
		})
	}
	if (anouk_3030.action === 'bot-command') {
		const rick_3221 = typeof anouk_3030.command === 'string' ? anouk_3030.command.trim().toLowerCase() : ''
		const ruben_6661 = typeof anouk_3030.args === 'string' ? anouk_3030.args.trim() : ''
		const hans_5363 = ['mute', 'unmute', 'ban', 'unban', 'warn', 'kick', 'slow', 'slowoff', 'clear', 'help']
		if (!rick_3221 || !hans_5363.includes(rick_3221)) {
			throw new Error(`Onbekend commando: /${rick_3221}. Beschikbare commando's: ${hans_5363.map(mila_2892 => '/' + mila_2892).join(', ')}`)
		}
		return willem_5091('/rest/v1/rpc/chat_bot_command', {
			method: 'POST',
			session: roos_6674,
			body: {
				p_room: yara_4000,
				p_command: rick_3221,
				p_args: ruben_6661
			}
		})
	}
	throw new Error('Onbekende chatbewerking.')
}
chrome.runtime.onMessage.addListener((jasmine_4704, stijn_9551, maarten_3975) => {
	if (jasmine_4704?.target !== 'yalsify-chat') return
	let olivia_6078
	try {
		olivia_6078 = new URL(stijn_9551.url)
	} catch {
		maarten_3975({
			error: 'Chat is alleen beschikbaar op Smartschool.'
		})
		return
	}
	if (olivia_6078.protocol !== 'https:' || (olivia_6078.hostname !== 'smartschool.be' && !olivia_6078.hostname.endsWith('.smartschool.be'))) {
		maarten_3975({
			error: 'Chat is alleen beschikbaar op Smartschool.'
		})
		return
	}
	kevin_5113(jasmine_4704)
		.then(maarten_9268 =>
			maarten_3975({
				data: maarten_9268
			})
		)
		.catch(olivia_4088 =>
			maarten_3975({
				error: olivia_4088.message || 'Chatverzoek mislukt.'
			})
		)
	return true
})
