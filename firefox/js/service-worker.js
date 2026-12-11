const robin_5434 = 'https://ckyesuxrwsavqmqverdb.supabase.co'
const roos_6958 = 'sb_publishable_SoLVNu7qu-GFqpb1GdePTg_P5xUR0-Z'
const sofia_1355 = 'yalsify_chat_google_session'
const daan_8107 = 'yalsify_chat_email_session'
const jelle_2763 = 'yalsify_ai_api_keys'
const jasmine_1460 = 'yalsify_ai_provider'
const fleur_2019 = {
	gemini: 'gemini-2.5-flash',
	groq: 'openai/gpt-oss-20b'
}
const lisa_2814 = 'algemeen'
const yannick_7946 = 'yalsifyGrades'
const ben_4118 = 'yalsify_grade_badge_enabled'
const nina_3802 = 'yalsify_grade_badge_notice'
const thomas_7383 = 'yalsify_whats_new_pending'
let yara_6749 = false
function seppe_5476(daan_3112) {
	return JSON.stringify([daan_3112.period, daan_3112.course, daan_3112.name, daan_3112.date, daan_3112.score])
}
function hans_1196(jelle_1781, seppe_9812) {
	if (
		jelle_1781?.format !== 'yalsify-grades' ||
		jelle_1781.version !== 1 ||
		!Array.isArray(jelle_1781.grades) ||
		seppe_9812?.format !== 'yalsify-grades' ||
		seppe_9812.version !== 1 ||
		!Array.isArray(seppe_9812.grades)
	) {
		return []
	}
	const seppe_3563 = new Set(jelle_1781.grades.map(seppe_5476))
	return seppe_9812.grades.filter(eva_4417 => !seppe_3563.has(seppe_5476(eva_4417)))
}
function sofia_2871() {
	chrome.storage.local.remove(nina_3802, () => {
		if (chrome.runtime.lastError) {
			console.error('Yalsify kon de puntmelding niet wissen:', chrome.runtime.lastError.message)
		}
	})
}
function yvonne_4714(katie_1663) {
	chrome.storage.local.set(
		{
			[nina_3802]: {
				id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
				type: 'new-grade',
				grades: katie_1663.slice(0, 20),
				totalCount: katie_1663.length
			}
		},
		() => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de nieuwe puntmelding niet bewaren:', chrome.runtime.lastError.message)
			}
		}
	)
}
function pieter_8793(aaron_1808, bram_9048 = '#258653') {
	const lucas_6711 = chrome.action || chrome.browserAction
	if (!lucas_6711?.setBadgeText) return
	try {
		const eli_8867 = lucas_6711.setBadgeText({
			text: aaron_1808
		})
		eli_8867?.catch(lars_1708 => console.error('Yalsify kon de puntenbadge niet bijwerken:', lars_1708))
		if (aaron_1808) {
			const daan_1299 = lucas_6711.setBadgeBackgroundColor?.({
				color: bram_9048
			})
			daan_1299?.catch(vera_5368 => console.error('Yalsify kon de badgekleur niet bijwerken:', vera_5368))
		}
	} catch (milo_3909) {
		console.error('Yalsify kon de puntenbadge niet bijwerken:', milo_3909)
	}
}
function kevin_2373(ward_3891) {
	return ward_3891?.format === 'yalsify-grades' && ward_3891.version === 1 && Array.isArray(ward_3891.grades) && ward_3891.grades.length > 0
}
const bas_2373 = 'yalsify_week_seen'
const milo_8074 = 'yalsify_week_badge_shown'
function maya_2843(jasmine_4287) {
	const noah_2126 = String(jasmine_4287 || '').trim()
	let sofia_8204 = noah_2126.match(/^(\d{4})-(\d{2})-(\d{2})/)
	if (sofia_8204) return Date.UTC(+sofia_8204[1], +sofia_8204[2] - 1, +sofia_8204[3])
	sofia_8204 = noah_2126.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/)
	if (sofia_8204) return Date.UTC(+sofia_8204[3], +sofia_8204[2] - 1, +sofia_8204[1])
	return null
}
function bram_5619(emma_8623) {
	const hans_1231 = (new Date(emma_8623).getUTCDay() + 6) % 7
	return emma_8623 - hans_1231 * 86400000
}
function tessa_4083(hans_5079) {
	if (!kevin_2373(hans_5079)) return null
	const tessa_8032 = new Date()
	const seppe_4928 = bram_5619(Date.UTC(tessa_8032.getFullYear(), tessa_8032.getMonth(), tessa_8032.getDate()))
	let sara_1763 = null
	hans_5079.grades.forEach(katie_1871 => {
		const seppe_6803 = maya_2843(katie_1871.date)
		if (seppe_6803 === null) return
		const thomas_3668 = bram_5619(seppe_6803)
		if (thomas_3668 < seppe_4928 && (sara_1763 === null || thomas_3668 > sara_1763)) sara_1763 = thomas_3668
	})
	return sara_1763
}
function maarten_8222(zoe_8681) {
	const victor_1564 = zoe_8681 + 3 * 86400000
	const luna_4101 = Date.UTC(new Date(victor_1564).getUTCFullYear(), 0, 1)
	return Math.ceil(((victor_1564 - luna_4101) / 86400000 + 1) / 7)
}
function wout_6086(jules_9993, sam_5644) {
	const laura_8545 = tessa_4083(jules_9993)
	return laura_8545 !== null && !(Number(sam_5644) >= laura_8545)
}
function jelle_6450(milo_7196) {
	chrome.storage.local.get(
		{
			[yannick_7946]: null,
			[ben_4118]: true,
			[bas_2373]: 0,
			[milo_8074]: 0
		},
		ines_7436 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de puntenbadge-instelling niet lezen:', chrome.runtime.lastError.message)
				milo_7196?.()
				return
			}
			if (ines_7436[ben_4118] === false) {
				pieter_8793('')
				sofia_2871()
			} else if (!kevin_2373(ines_7436[yannick_7946])) {
				pieter_8793('!', '#c43d3d')
				sofia_2871()
			} else if (wout_6086(ines_7436[yannick_7946], ines_7436[bas_2373]) && !(Number(ines_7436[milo_8074]) >= tessa_4083(ines_7436[yannick_7946]))) {
				const robin_8849 = tessa_4083(ines_7436[yannick_7946])
				pieter_8793(`W${maarten_8222(robin_8849)}`, '#315fbd')
				chrome.storage.local.set({
					[milo_8074]: robin_8849
				})
			} else {
				pieter_8793('')
			}
			milo_7196?.()
		}
	)
}
chrome.storage.onChanged.addListener((victor_5379, thomas_2477) => {
	const max_4728 = victor_5379[yannick_7946]
	if (thomas_2477 !== 'local') return
	if (victor_5379[ben_4118] || victor_5379[bas_2373]) {
		jelle_6450()
		return
	}
	if (!max_4728) return
	chrome.storage.local.get(
		{
			[ben_4118]: true
		},
		olivia_6761 => {
			if (chrome.runtime.lastError) {
				console.error('Yalsify kon de puntenbadge-instelling niet lezen:', chrome.runtime.lastError.message)
				return
			}
			if (olivia_6761[ben_4118] === false) {
				pieter_8793('')
				sofia_2871()
			} else if (!kevin_2373(max_4728.newValue)) {
				pieter_8793('!', '#c43d3d')
				sofia_2871()
			} else {
				const yvonne_2632 = hans_1196(max_4728.oldValue, max_4728.newValue)
				if (yvonne_2632.length) {
					pieter_8793(`+${yvonne_2632.length}`, '#258653')
					yvonne_4714(yvonne_2632)
				} else {
					jelle_6450()
				}
			}
		}
	)
})
chrome.runtime.onStartup?.addListener(() => jelle_6450())
chrome.runtime.onInstalled.addListener(anouk_3084 => {
	chrome.storage.local.get([jelle_2763, 'yalsify_openai_api_key'], victor_1374 => {
		const emma_9254 = {
			...(victor_1374[jelle_2763] || {})
		}
		delete emma_9254.openai
		chrome.storage.local.set({
			[jelle_2763]: emma_9254
		})
		chrome.storage.local.remove('yalsify_openai_api_key')
	})
	if (anouk_3084.reason === 'update' && anouk_3084.previousVersion !== chrome.runtime.getManifest().version) {
		chrome.storage.local.set({
			[thomas_7383]: {
				version: chrome.runtime.getManifest().version,
				previousVersion: anouk_3084.previousVersion || ''
			}
		})
	}
	chrome.storage.local.remove(['yalsify_chat_session', daan_8107])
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
function daan_9384(seppe_3100) {
	return new Promise((sara_7806, amber_1456) => {
		chrome.storage.local.get(seppe_3100, ward_6458 => {
			if (chrome.runtime.lastError) amber_1456(new Error(chrome.runtime.lastError.message))
			else sara_7806(ward_6458)
		})
	})
}
function vera_9214(noah_7902) {
	return new Promise((anouk_2690, laura_3940) => {
		chrome.storage.local.set(noah_7902, () => {
			if (chrome.runtime.lastError) laura_3940(new Error(chrome.runtime.lastError.message))
			else anouk_2690()
		})
	})
}
function sam_3114(bram_7649) {
	return new Promise((lucas_2111, wout_5445) => {
		chrome.storage.local.remove(bram_7649, () => {
			if (chrome.runtime.lastError) wout_5445(new Error(chrome.runtime.lastError.message))
			else lucas_2111()
		})
	})
}
async function seppe_8951(maya_5915) {
	const sam_2843 = typeof maya_5915 === 'string' ? maya_5915.trim() : ''
	if (!sam_2843 || sam_2843.length > 24) {
		throw new Error('Je naam moet 1 tot 24 tekens lang zijn.')
	}
}
async function lucas_4693(quinn_4101, {method: ben_5967 = 'GET', session: niels_3318, body: robin_6175, prefer: bas_8710} = {}) {
	const sofia_6498 = {
		apikey: roos_6958,
		'Content-Type': 'application/json'
	}
	if (niels_3318?.access_token) sofia_6498.Authorization = `Bearer ${niels_3318.access_token}`
	if (bas_8710) sofia_6498.Prefer = bas_8710
	const willem_6426 = await fetch(`${robin_5434}${quinn_4101}`, {
		method: ben_5967,
		headers: sofia_6498,
		body: robin_6175 === undefined ? undefined : JSON.stringify(robin_6175)
	})
	const robin_9914 = await willem_6426.text()
	let yara_2438 = null
	if (robin_9914) {
		try {
			yara_2438 = JSON.parse(robin_9914)
		} catch {
			throw new Error('De chatserver gaf een ongeldig antwoord.')
		}
	}
	if (!willem_6426.ok) {
		const maya_3405 = new Error(
			yara_2438?.msg || yara_2438?.message || yara_2438?.error_description || yara_2438?.error || `Chatserverfout (${willem_6426.status}).`
		)
		maya_3405.status = willem_6426.status
		throw maya_3405
	}
	return yara_2438
}
async function lucas_6773(casper_3343, {method: quinn_2083, session: laura_9315, body: laura_7711, mimeType: lucas_5654} = {}) {
	const ines_1544 = await fetch(`${robin_5434}${casper_3343}`, {
		method: quinn_2083,
		headers: {
			apikey: roos_6958,
			Authorization: `Bearer ${laura_9315.access_token}`,
			...(lucas_5654
				? {
						'Content-Type': lucas_5654
					}
				: {
						'Content-Type': 'application/json'
					})
		},
		body: laura_7711
	})
	const ward_3251 = await ines_1544.text()
	if (!ines_1544.ok) {
		let bas_4706 = ''
		try {
			const tessa_5184 = JSON.parse(ward_3251)
			bas_4706 = tessa_5184.message || tessa_5184.error || ''
		} catch {
			bas_4706 = ward_3251
		}
		if (bas_4706.toLowerCase().includes('bucket not found') && casper_3343.includes('/yalsify-chat-banners')) {
			throw new Error(
				'De Supabase-bucket yalsify-chat-banners ontbreekt. Voer sectie 2b uit sql/yalsify.sql uit in de SQL Editor van hetzelfde Supabase-project als de extensie.'
			)
		}
		throw new Error(bas_4706 || `Emoji-opslagfout (${ines_1544.status}).`)
	}
}
function tessa_7408(tessa_6685) {
	return (
		{
			'image/png': 'png',
			'image/jpeg': 'jpg',
			'image/gif': 'gif',
			'image/webp': 'webp'
		}[tessa_6685] || ''
	)
}
function jasmine_3433(rick_3491, victor_8730) {
	const katie_2128 = (...dylan_7587) => dylan_7587.every((sam_1156, rick_1288) => rick_3491[rick_1288] === sam_1156)
	const seppe_1094 =
		victor_8730 === 'image/png'
			? katie_2128(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
			: victor_8730 === 'image/jpeg'
				? katie_2128(0xff, 0xd8, 0xff)
				: victor_8730 === 'image/gif'
					? katie_2128(0x47, 0x49, 0x46, 0x38) && (rick_3491[4] === 0x37 || rick_3491[4] === 0x39) && rick_3491[5] === 0x61
					: victor_8730 === 'image/webp'
						? katie_2128(0x52, 0x49, 0x46, 0x46) && rick_3491[8] === 0x57 && rick_3491[9] === 0x45 && rick_3491[10] === 0x42 && rick_3491[11] === 0x50
						: false
	if (!seppe_1094) throw new Error('Het bestandstype komt niet overeen met de afbeelding.')
}
function daan_5741(tim_6374, ines_8884) {
	return `${robin_5434}/storage/v1/object/public/${tim_6374}/${ines_8884.split('/').map(encodeURIComponent).join('/')}`
}
async function jules_8288() {
	const mila_8110 = await daan_9384(sofia_1355)
	const eli_9041 = mila_8110[sofia_1355]
	if (eli_9041?.access_token && eli_9041.expires_at > Math.floor(Date.now() / 1000) + 60) {
		return eli_9041
	}
	if (eli_9041?.refresh_token) {
		try {
			const wout_6567 = await lucas_4693('/auth/v1/token?grant_type=refresh_token', {
				method: 'POST',
				body: {
					refresh_token: eli_9041.refresh_token
				}
			})
			if (!wout_6567?.access_token || !wout_6567?.refresh_token) {
				throw new Error('De chatsessie kon niet worden vernieuwd.')
			}
			const bas_2055 = {
				access_token: wout_6567.access_token,
				refresh_token: wout_6567.refresh_token,
				expires_at: Math.floor(Date.now() / 1000) + Number(wout_6567.expires_in || 3600)
			}
			await vera_9214({
				[sofia_1355]: bas_2055
			})
			return bas_2055
		} catch (lucas_4961) {
			if (lucas_4961.status !== 400 && lucas_4961.status !== 401) throw lucas_4961
		}
	}
	await sam_3114(sofia_1355)
	return null
}
async function luna_8730() {
	const koen_9959 = await jules_8288()
	if (!koen_9959) throw new Error('Log in om de chat te gebruiken.')
	return koen_9959
}
async function mila_7788(laura_4737) {
	const maya_5107 = laura_4737 === 'google' ? 'Google' : laura_4737 === 'github' ? 'GitHub' : laura_4737 === 'discord' ? 'Discord' : ''
	if (!maya_5107) throw new Error('Deze aanmeldmethode wordt niet ondersteund.')
	const casper_1751 = chrome.identity.getRedirectURL()
	const stefan_2237 = new URL(`${robin_5434}/auth/v1/authorize`)
	stefan_2237.searchParams.set('provider', laura_4737)
	stefan_2237.searchParams.set('redirect_to', casper_1751)
	stefan_2237.searchParams.set('flow_type', 'implicit')
	const vera_9466 = setInterval(() => chrome.runtime.getPlatformInfo?.(() => void chrome.runtime.lastError), 10000)
	const anouk_2986 = await new Promise((zoe_5511, hans_6809) => {
		chrome.identity.launchWebAuthFlow(
			{
				url: stefan_2237.toString(),
				interactive: true
			},
			fleur_6073 => {
				if (chrome.runtime.lastError) {
					const seppe_4250 = chrome.runtime.lastError.message || ''
					hans_6809(
						new Error(
							/could not be loaded|did not approve|invalid/i.test(seppe_4250)
								? `${maya_5107}-aanmelding mislukt. Zet dit adres in Supabase › Authentication › URL Configuration › Redirect URLs: ${casper_1751} (en controleer ook de Site URL). Foutmelding: ${seppe_4250}`
								: seppe_4250
						)
					)
				} else if (!fleur_6073) {
					hans_6809(new Error(`${maya_5107}-aanmelding werd niet voltooid.`))
				} else {
					zoe_5511(fleur_6073)
				}
			}
		)
	}).finally(() => clearInterval(vera_9466))
	const tim_3849 = new URL(anouk_2986)
	const tim_1774 = new URL(casper_1751)
	if (tim_3849.origin !== tim_1774.origin || tim_3849.pathname !== tim_1774.pathname) {
		throw new Error(`${maya_5107}-aanmelding stuurde terug naar een onverwachte URL.`)
	}
	const lisa_9686 = new URLSearchParams(tim_3849.hash.slice(1))
	const roos_1094 = lisa_9686.get('error') || tim_3849.searchParams.get('error')
	if (roos_1094) {
		throw new Error(
			lisa_9686.get('error_description') || tim_3849.searchParams.get('error_description') || roos_1094 || `${maya_5107}-aanmelding is mislukt.`
		)
	}
	const eli_6266 = lisa_9686.get('access_token')
	const niels_2968 = lisa_9686.get('refresh_token')
	if (!eli_6266 || !niels_2968) {
		throw new Error(`Geen sessie ontvangen van ${maya_5107}. Controleer de Supabase OAuth-instellingen.`)
	}
	const noah_7305 = {
		access_token: eli_6266,
		refresh_token: niels_2968,
		expires_at: Math.floor(Date.now() / 1000) + Number(lisa_9686.get('expires_in') || 3600)
	}
	await sam_3114(daan_8107)
	await vera_9214({
		[sofia_1355]: noah_7305
	})
	return rick_7178(noah_7305)
}
async function rick_7178(bram_7315) {
	if (!bram_7315)
		return {
			signedIn: false
		}
	const quinn_8257 = await lucas_4693('/auth/v1/user', {
		session: bram_7315
	})
	if (!quinn_8257?.id) {
		await sam_3114(sofia_1355)
		return {
			signedIn: false
		}
	}
	if (!quinn_8257.email_confirmed_at && !quinn_8257.confirmed_at) {
		await sam_3114(sofia_1355)
		throw new Error('Google heeft het e-mailadres van dit account niet bevestigd. Chatten is niet mogelijk.')
	}
	const tessa_2568 = await lucas_4693('/rest/v1/rpc/chat_is_admin', {
		method: 'POST',
		session: bram_7315,
		body: {}
	})
	const tim_3134 = await lucas_4693('/rest/v1/rpc/chat_is_moderator', {
		method: 'POST',
		session: bram_7315,
		body: {}
	})
	const ward_4306 = await lucas_4693('/rest/v1/rpc/chat_is_owner', {
		method: 'POST',
		session: bram_7315,
		body: {}
	})
	const lars_7716 = await lucas_4693('/rest/v1/rpc/chat_is_banned', {
		method: 'POST',
		session: bram_7315,
		body: {}
	})
	const tessa_9449 = await lucas_4693('/rest/v1/rpc/chat_get_role_context', {
		method: 'POST',
		session: bram_7315,
		body: {}
	})
	const sara_2184 = await lucas_4693('/rest/v1/rpc/chat_get_name_settings', {
		method: 'POST',
		session: bram_7315,
		body: {}
	})
	const casper_4792 =
		lars_7716 === true
			? []
			: await lucas_4693('/rest/v1/rpc/chat_list_rooms', {
					method: 'POST',
					session: bram_7315,
					body: {}
				})
	return {
		signedIn: true,
		user: {
			id: quinn_8257.id,
			email: quinn_8257.email || ''
		},
		isAdmin: tessa_2568 === true,
		isModerator: tim_3134 === true,
		isOwner: ward_4306 === true,
		isBanned: lars_7716 === true,
		canModerate: tessa_9449?.can_moderate === true,
		canManageBans: tessa_9449?.can_manage_bans === true,
		canAccessModChat: tessa_9449?.can_access_mod_chat === true,
		canAssignRoles: tessa_9449?.can_assign_roles === true,
		canManageNames: tessa_9449?.can_manage_names === true,
		canManageBlockedWords: tessa_9449?.can_manage_blocked_words === true,
		canManageChatRules: tessa_9449?.can_manage_chat_rules === true,
		canManageRooms: tessa_9449?.can_manage_rooms === true,
		canManageEmojis: tessa_9449?.can_manage_emojis === true,
		canManageBanner: tessa_9449?.can_manage_banner === true,
		nickname: typeof sara_2184?.nickname === 'string' ? sara_2184.nickname : '',
		avatarUrl:
			typeof sara_2184?.avatar_path === 'string' && sara_2184.avatar_path
				? `${robin_5434}/storage/v1/object/public/yalsify-chat-avatars/${sara_2184.avatar_path.split('/').map(encodeURIComponent).join('/')}`
				: '',
		canChangeName: sara_2184?.can_change_name !== false,
		canSetStatus: sara_2184?.can_set_status !== false,
		canSetAvatar: sara_2184?.can_set_avatar !== false,
		chatRules: typeof sara_2184?.chat_rules === 'string' ? sara_2184.chat_rules : '',
		isMuted: sara_2184?.is_muted === true,
		muteReason: typeof sara_2184?.mute_reason === 'string' ? sara_2184.mute_reason : '',
		muteExpiresAt: typeof sara_2184?.mute_expires_at === 'string' ? sara_2184.mute_expires_at : '',
		banReason: typeof sara_2184?.ban_reason === 'string' ? sara_2184.ban_reason : '',
		showVerifiedBadge: sara_2184?.show_verified_badge === true,
		badgeOptions: Array.isArray(tessa_9449?.badge_options) ? tessa_9449.badge_options : [],
		badgeRole: typeof tessa_9449?.badge_role === 'string' ? tessa_9449.badge_role : '',
		rooms: Array.isArray(casper_4792) ? casper_4792 : []
	}
}
async function isa_1273() {
	const isa_8675 = await jules_8288()
	await sam_3114(sofia_1355)
	if (isa_8675) {
		await lucas_4693('/auth/v1/logout', {
			method: 'POST',
			session: isa_8675
		})
	}
	return {
		signedIn: false
	}
}
function jules_1728(leon_4260) {
	return Array.isArray(leon_4260)
		? leon_4260.map(noah_5481 => ({
				...noah_5481,
				avatarUrl:
					typeof noah_5481?.avatarPath === 'string' && noah_5481.avatarPath
						? `${robin_5434}/storage/v1/object/public/yalsify-chat-avatars/${noah_5481.avatarPath.split('/').map(encodeURIComponent).join('/')}`
						: ''
			}))
		: leon_4260
}
async function lars_2126(sara_7926) {
	if (sara_7926.action === 'oauth-login') return mila_7788(sara_7926.provider)
	if (sara_7926.action === 'oauth-login-session') {
		await mila_7788(sara_7926.provider)
		return {
			session: await jules_8288()
		}
	}
	if (sara_7926.action === 'session-export')
		return {
			session: await jules_8288()
		}
	if (sara_7926.action === 'session-import') {
		const wout_3589 = sara_7926.session
		if (!wout_3589) {
			await sam_3114(sofia_1355)
			return {
				signedIn: false
			}
		}
		if (typeof wout_3589.access_token !== 'string' || typeof wout_3589.refresh_token !== 'string') {
			throw new Error('Ongeldige chatsessie.')
		}
		const ben_3746 = {
			access_token: wout_3589.access_token,
			refresh_token: wout_3589.refresh_token,
			expires_at: Number(wout_3589.expires_at) || Math.floor(Date.now() / 1000) + 3600
		}
		const yvonne_8484 = await rick_7178(ben_3746)
		if (yvonne_8484?.signedIn)
			await vera_9214({
				[sofia_1355]: ben_3746
			})
		return {
			signedIn: Boolean(yvonne_8484?.signedIn)
		}
	}
	if (sara_7926.action === 'class-group-rpc') {
		const yannick_6692 = [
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
		if (!yannick_6692.includes(sara_7926.name)) throw new Error('Onbekende klasgroepactie.')
		const daan_1321 = await luna_8730()
		return lucas_4693(`/rest/v1/rpc/${sara_7926.name}`, {
			method: 'POST',
			session: daan_1321,
			body: sara_7926.args && typeof sara_7926.args === 'object' ? sara_7926.args : {}
		})
	}
	if (sara_7926.action === 'google-login') return mila_7788('google')
	if (sara_7926.action === 'logout') return isa_1273()
	if (sara_7926.action === 'status') return rick_7178(await jules_8288())
	if (sara_7926.action === 'profile-themes-get') {
		return lucas_4693('/rest/v1/rpc/yalsify_profile_themes_get', {
			method: 'POST',
			body: {}
		})
	}
	if (sara_7926.action === 'owner-profile-themes-list') {
		return lucas_4693('/rest/v1/rpc/yalsify_profile_themes_owner_list', {
			method: 'POST',
			session: await luna_8730(),
			body: {}
		})
	}
	if (sara_7926.action === 'owner-profile-themes-save') {
		const fleur_2597 = typeof sara_7926.id === 'string' ? sara_7926.id : ''
		const zoe_1422 = typeof sara_7926.name === 'string' ? sara_7926.name.trim() : ''
		const jules_1088 = typeof sara_7926.navigation === 'string' ? sara_7926.navigation : ''
		const hans_5720 = typeof sara_7926.background === 'string' ? sara_7926.background : ''
		const lars_9863 = typeof sara_7926.font === 'string' ? sara_7926.font : ''
		if (fleur_2597.length > 80 || !zoe_1422 || zoe_1422.length > 32 || /[\x00-\x1f\x7f]/.test(zoe_1422)) {
			throw new Error('De themanaam is ongeldig.')
		}
		if (!/^#[0-9a-f]{6}$/i.test(jules_1088) || !/^#[0-9a-f]{6}$/i.test(hans_5720)) {
			throw new Error('Kies geldige kleuren voor het thema.')
		}
		if (!['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace'].includes(lars_9863)) {
			throw new Error('Kies een geldig lettertype.')
		}
		if (typeof sara_7926.isVisible !== 'boolean') throw new Error('Kies of het thema zichtbaar is.')
		return lucas_4693('/rest/v1/rpc/yalsify_profile_themes_owner_save', {
			method: 'POST',
			session: await luna_8730(),
			body: {
				p_id: fleur_2597,
				p_name: zoe_1422,
				p_navigation: jules_1088,
				p_background: hans_5720,
				p_font: lars_9863,
				p_is_visible: sara_7926.isVisible
			}
		})
	}
	if (sara_7926.action === 'owner-profile-themes-delete') {
		const eva_9117 = typeof sara_7926.id === 'string' ? sara_7926.id : ''
		if (!/^[a-z0-9-]{1,80}$/.test(eva_9117)) throw new Error('Dit thema is ongeldig.')
		return lucas_4693('/rest/v1/rpc/yalsify_profile_themes_owner_delete', {
			method: 'POST',
			session: await luna_8730(),
			body: {
				p_id: eva_9117
			}
		})
	}
	if (sara_7926.action === 'minigame-leaderboard-get') {
		const ines_3650 = sara_7926.game
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(ines_3650)) {
			throw new Error('Kies een geldige minigame.')
		}
		return jules_1728(
			await lucas_4693('/rest/v1/rpc/yalsify_minigame_leaderboard_get', {
				method: 'POST',
				body: {
					p_game: ines_3650
				}
			})
		)
	}
	if (sara_7926.action === 'minigame-owner-status') {
		const bas_3248 = await jules_8288()
		if (!bas_3248) return false
		return (
			(await lucas_4693('/rest/v1/rpc/chat_has_permission', {
				method: 'POST',
				session: bas_3248,
				body: {
					p_permission: 'manage_minigames'
				}
			})) === true
		)
	}
	if (sara_7926.action === 'minigame-owner-tools-get') {
		const lisa_4408 = sara_7926.game
		const alex_1070 = typeof sara_7926.name === 'string' ? sara_7926.name : ''
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(lisa_4408)) {
			throw new Error('Kies een geldige minigame.')
		}
		if (alex_1070.length > 20 || /[\x00-\x1f\x7f]/.test(alex_1070)) {
			throw new Error('De spelersnaam is ongeldig.')
		}
		return lucas_4693('/rest/v1/rpc/yalsify_minigame_owner_tools_get', {
			method: 'POST',
			session: await luna_8730(),
			body: {
				p_game: lisa_4408,
				p_player_name: alex_1070
			}
		})
	}
	if (sara_7926.action === 'minigame-owner-score-set') {
		const casper_9597 = sara_7926.game
		const robin_5763 = typeof sara_7926.name === 'string' ? sara_7926.name : ''
		const lotte_1367 = Number(sara_7926.score)
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(casper_9597)) {
			throw new Error('Kies een geldige minigame.')
		}
		if (
			!robin_5763.trim() ||
			robin_5763.length > 20 ||
			/[\x00-\x1f\x7f]/.test(robin_5763) ||
			!Number.isSafeInteger(lotte_1367) ||
			lotte_1367 < 0 ||
			lotte_1367 > 1000000000 ||
			(casper_9597 === 'memory' && lotte_1367 === 0)
		) {
			throw new Error('De score of spelersnaam is ongeldig.')
		}
		return lucas_4693('/rest/v1/rpc/yalsify_minigame_owner_score_set', {
			method: 'POST',
			session: await luna_8730(),
			body: {
				p_game: casper_9597,
				p_player_name: robin_5763,
				p_score: lotte_1367
			}
		})
	}
	if (sara_7926.action === 'minigame-owner-ban-player' || sara_7926.action === 'minigame-owner-unban-player') {
		const nina_9891 = typeof sara_7926.name === 'string' ? sara_7926.name : ''
		if (!nina_9891.trim() || nina_9891.length > 20 || /[\x00-\x1f\x7f]/.test(nina_9891)) {
			throw new Error('De spelersnaam moet 1 tot 20 geldige tekens bevatten.')
		}
		const amber_8688 = sara_7926.action === 'minigame-owner-ban-player' ? 'yalsify_minigame_owner_ban_player' : 'yalsify_minigame_owner_unban_player'
		return lucas_4693(`/rest/v1/rpc/${amber_8688}`, {
			method: 'POST',
			session: await luna_8730(),
			body: {
				p_player_name: nina_9891
			}
		})
	}
	if (sara_7926.action === 'minigame-leaderboard-submit') {
		const emma_9251 = sara_7926.game
		const niels_5745 = typeof sara_7926.name === 'string' ? sara_7926.name : ''
		const mila_7150 = Number(sara_7926.score)
		if (!['snake', 'flappy-bird', 'tetris', '2048', 'memory'].includes(emma_9251)) {
			throw new Error('Kies een geldige minigame.')
		}
		if (
			!niels_5745.trim() ||
			niels_5745.length > 100 ||
			!Number.isSafeInteger(mila_7150) ||
			mila_7150 < 0 ||
			mila_7150 > 1000000000 ||
			(emma_9251 === 'memory' && mila_7150 === 0)
		) {
			throw new Error('De score of spelersnaam is ongeldig.')
		}
		return jules_1728(
			await lucas_4693('/rest/v1/rpc/yalsify_minigame_leaderboard_submit', {
				method: 'POST',
				session: await luna_8730(),
				body: {
					p_game: emma_9251,
					p_player_name: niels_5745,
					p_score: mila_7150
				}
			})
		)
	}
	const hans_8359 = typeof sara_7926.provider === 'string' ? sara_7926.provider : ''
	const kevin_4894 = {
		gemini: 'Gemini',
		groq: 'Groq'
	}[hans_8359]
	if (sara_7926.action === 'ai-provider-get') {
		const daan_1458 = await daan_9384([jasmine_1460, jelle_2763])
		const laura_2390 = daan_1458[jasmine_1460]
		const zoe_2943 = daan_1458[jelle_2763] || {}
		const pieter_6212 = laura_2390 === 'groq' || laura_2390 === 'gemini' ? laura_2390 : typeof zoe_2943.groq === 'string' && zoe_2943.groq ? 'groq' : 'gemini'
		return {
			provider: pieter_6212
		}
	}
	if (sara_7926.action === 'ai-provider-save') {
		if (!kevin_4894) throw new Error('Kies een ondersteunde AI-provider.')
		await vera_9214({
			[jasmine_1460]: hans_8359
		})
		return {
			provider: hans_8359
		}
	}
	if (sara_7926.action === 'ai-key-status') {
		if (!kevin_4894) throw new Error('Kies een ondersteunde AI-provider.')
		const tim_5813 = await daan_9384(jelle_2763)
		const nina_7710 = tim_5813[jelle_2763] || {}
		return {
			configured: typeof nina_7710[hans_8359] === 'string' && nina_7710[hans_8359].length > 0
		}
	}
	if (sara_7926.action === 'ai-key-save') {
		if (!kevin_4894) throw new Error('Kies een ondersteunde AI-provider.')
		const niels_9402 = typeof sara_7926.apiKey === 'string' ? sara_7926.apiKey.trim() : ''
		const stefan_9656 = {
			gemini: /^AIza[A-Za-z0-9_-]{20,100}$/,
			groq: /^gsk_[A-Za-z0-9_-]{20,250}$/
		}[hans_8359].test(niels_9402)
		if (!stefan_9656) {
			throw new Error(`Voer een geldige ${kevin_4894}-API-sleutel in.`)
		}
		const yannick_3319 = await daan_9384(jelle_2763)
		const laura_9945 = {
			...(yannick_3319[jelle_2763] || {})
		}
		laura_9945[hans_8359] = niels_9402
		await vera_9214({
			[jelle_2763]: laura_9945,
			[jasmine_1460]: hans_8359
		})
		return {
			configured: true
		}
	}
	if (sara_7926.action === 'ai-key-remove') {
		if (!kevin_4894) throw new Error('Kies een ondersteunde AI-provider.')
		const willem_1713 = await daan_9384(jelle_2763)
		const bas_4579 = {
			...(willem_1713[jelle_2763] || {})
		}
		delete bas_4579[hans_8359]
		await vera_9214({
			[jelle_2763]: bas_4579
		})
		return {
			configured: false
		}
	}
	if (sara_7926.action === 'ai-chat') {
		if (!kevin_4894) throw new Error('Kies een ondersteunde AI-provider.')
		if (!Array.isArray(sara_7926.messages) || sara_7926.messages.length < 1 || sara_7926.messages.length > 10) {
			throw new Error('Een gesprek mag maximaal 10 berichten meesturen.')
		}
		let finn_1626 = 0
		let fleur_1242 = ''
		const roos_2539 = sara_7926.messages.map(ruben_6622 => {
			const nina_8260 = ruben_6622?.role
			const ward_1796 = typeof ruben_6622?.content === 'string' ? ruben_6622.content.trim() : ''
			if (!['user', 'assistant'].includes(nina_8260) || !ward_1796 || ward_1796.length > 1600) {
				throw new Error('Ongeldig AI-chatbericht.')
			}
			finn_1626 += ward_1796.length
			fleur_1242 = nina_8260
			return {
				role: nina_8260,
				content: ward_1796
			}
		})
		if (fleur_1242 !== 'user' || finn_1626 > 7000) {
			throw new Error('Dit AI-chatbericht is te lang.')
		}
		const lotte_9274 = await daan_9384(jelle_2763)
		const roos_1477 = lotte_9274[jelle_2763] || {}
		const bram_5206 = roos_1477[hans_8359]
		if (typeof bram_5206 !== 'string') throw new Error(`Sla eerst je ${kevin_4894}-API-sleutel op.`)
		const thomas_5085 = typeof sara_7926.model === 'string' ? sara_7926.model.trim() : ''
		const jasmine_1570 = hans_8359 === 'groq' ? /^[A-Za-z0-9._/-]{1,150}$/ : /^[A-Za-z0-9._-]{1,120}$/
		if (thomas_5085 && !jasmine_1570.test(thomas_5085)) {
			throw new Error('Het model-ID bevat ongeldige tekens.')
		}
		let sam_5140 = thomas_5085 || fleur_2019[hans_8359]
		if (!thomas_5085 && hans_8359 === 'groq') {
			const finn_9448 = await fetch('https://api.groq.com/openai/v1/models', {
				headers: {
					Authorization: `Bearer ${bram_5206}`
				},
				signal: AbortSignal.timeout(10000)
			})
			const xander_3295 = await finn_9448.json().catch(() => null)
			if (!finn_9448.ok) {
				if (finn_9448.status === 401) {
					throw new Error('Groq heeft deze API-sleutel geweigerd.')
				}
				sam_5140 = fleur_2019.groq
			} else {
				const alex_7994 = Array.isArray(xander_3295?.data)
					? xander_3295.data.map(ruben_4606 => ruben_4606?.id).filter(stijn_9208 => typeof stijn_9208 === 'string')
					: []
				const daan_9552 = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'llama-3.1-8b-instant']
				sam_5140 =
					daan_9552.find(quinn_2847 => alex_7994.includes(quinn_2847)) ||
					alex_7994.find(niels_6405 => /(?:llama|gpt|gemma|qwen|deepseek|mixtral|kimi)/i.test(niels_6405)) ||
					fleur_2019.groq
			}
		} else if (!thomas_5085 && hans_8359 === 'gemini') {
			const roos_4418 = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
				headers: {
					'x-goog-api-key': bram_5206
				},
				signal: AbortSignal.timeout(10000)
			})
			const maarten_2174 = await roos_4418.json().catch(() => null)
			if (!roos_4418.ok) {
				if (roos_4418.status === 401) {
					throw new Error('Gemini heeft deze API-sleutel geweigerd.')
				}
				sam_5140 = fleur_2019.gemini
			} else {
				const willem_9252 = Array.isArray(maarten_2174?.models)
					? maarten_2174.models.filter(jules_7573 => jules_7573?.supportedGenerationMethods?.includes('generateContent'))
					: []
				const dylan_3674 = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash']
				const daan_6224 = willem_9252.find(jules_7586 => dylan_3674.some(seppe_2030 => jules_7586.name?.endsWith(seppe_2030))) || willem_9252[0]
				sam_5140 = daan_6224?.name?.split('/').pop() || fleur_2019.gemini
			}
		}
		const ines_2348 =
			'Je bent de studiehulp in Yalsify. Antwoord in het Nederlands, duidelijk en vriendelijk. Help leerlingen vooral door uitleg, voorbeelden en stappen te geven. Je hebt geen toegang tot Smartschool, cijfers of privégegevens. Verzin geen feiten; zeg het als je iets niet zeker weet.'
		const amber_3536 = hans_8359 === 'gemini'
		const eli_8317 = await fetch(
			amber_3536 ? `https://generativelanguage.googleapis.com/v1beta/models/${sam_5140}:generateContent` : 'https://api.groq.com/openai/v1/chat/completions',
			{
				method: 'POST',
				headers: amber_3536
					? {
							'x-goog-api-key': bram_5206,
							'Content-Type': 'application/json'
						}
					: {
							Authorization: `Bearer ${bram_5206}`,
							'Content-Type': 'application/json'
						},
				body: JSON.stringify(
					amber_3536
						? {
								systemInstruction: {
									parts: [
										{
											text: ines_2348
										}
									]
								},
								contents: roos_2539.map(vera_5668 => ({
									role: vera_5668.role === 'assistant' ? 'model' : 'user',
									parts: [
										{
											text: vera_5668.content
										}
									]
								})),
								generationConfig: {
									maxOutputTokens: 1200,
									...(sam_5140.startsWith('gemini-2.5')
										? {
												thinkingConfig: {
													thinkingBudget: 0
												}
											}
										: {})
								}
							}
						: {
								model: sam_5140,
								max_completion_tokens: 500,
								messages: [
									{
										role: 'system',
										content: ines_2348
									},
									...roos_2539
								]
							}
				),
				signal: AbortSignal.timeout(30000)
			}
		)
		const lisa_2999 = await eli_8317.json().catch(() => null)
		if (!eli_8317.ok) {
			if (eli_8317.status === 401 || eli_8317.status === 403) throw new Error(`${kevin_4894} heeft deze API-sleutel geweigerd.`)
			if (eli_8317.status === 429) throw new Error(`${kevin_4894} heeft de limiet of het tegoed van deze sleutel bereikt.`)
			throw new Error(lisa_2999?.error?.message || lisa_2999?.error?.status || `Fout bij ${kevin_4894} (${eli_8317.status}).`)
		}
		const anouk_3003 = amber_3536
			? lisa_2999?.candidates?.[0]?.content?.parts?.map(finn_8558 => finn_8558.text || '').join('')
			: lisa_2999?.choices?.[0]?.message?.content
		if (typeof anouk_3003 !== 'string' || !anouk_3003.trim()) throw new Error('De AI gaf geen antwoord terug.')
		return {
			reply: anouk_3003.trim()
		}
	}
	if (sara_7926.action === 'own-name') {
		return lucas_4693('/rest/v1/rpc/chat_get_name_settings', {
			method: 'POST',
			session: await luna_8730(),
			body: {}
		})
	}
	if (sara_7926.action === 'mention-unread') {
		return lucas_4693('/rest/v1/rpc/chat_unread_mention_count', {
			method: 'POST',
			session: await luna_8730(),
			body: {}
		})
	}
	if (sara_7926.action === 'mention-notification') {
		if (!Number.isInteger(sara_7926.count) || sara_7926.count < 1) {
			throw new Error('Ongeldig aantal chatvermeldingen.')
		}
		await luna_8730()
		return new Promise((tessa_7583, yara_3126) => {
			chrome.notifications.create(
				'yalsify-chat-mentions',
				{
					type: 'basic',
					iconUrl: chrome.runtime.getURL('images/icon_48.png'),
					title: 'Je bent genoemd in Yalsify',
					message: sara_7926.count === 1 ? 'Je hebt een nieuwe chatvermelding.' : `Je hebt ${sara_7926.count} nieuwe chatvermeldingen.`
				},
				leon_7986 => {
					if (chrome.runtime.lastError) yara_3126(new Error(chrome.runtime.lastError.message))
					else tessa_7583(leon_7986)
				}
			)
		})
	}
	if (sara_7926.action === 'mention-options' || sara_7926.action === 'mention-read') {
		const xander_7787 = await luna_8730()
		const isa_8191 = sara_7926.action === 'mention-options' ? 'chat_list_mention_options' : 'chat_mark_mentions_read'
		return lucas_4693(`/rest/v1/rpc/${isa_8191}`, {
			method: 'POST',
			session: xander_7787,
			body: {}
		})
	}
	if (sara_7926.action === 'community-icons') {
		const hans_9376 = await lucas_4693('/rest/v1/rpc/yalsify_community_icons_get', {
			method: 'POST',
			body: {}
		})
		return Array.isArray(hans_9376)
			? hans_9376.map(koen_1225 => ({
					name: koen_1225.name,
					image_url: `${robin_5434}/storage/v1/object/public/yalsify-chat-emoji/${encodeURIComponent(koen_1225.object_path)}`
				}))
			: []
	}
	const bram_2271 = await luna_8730()
	if (sara_7926.action === 'role-positions') {
		return lucas_4693('/rest/v1/rpc/chat_role_positions', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'profile-get') {
		const laura_9257 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(laura_9257)) {
			throw new Error('Ongeldig chataccount.')
		}
		const milo_1346 = await lucas_4693('/rest/v1/rpc/chat_get_public_profile', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_user_id: laura_9257
			}
		})
		if (milo_1346 && typeof milo_1346 === 'object') {
			milo_1346.banner_path = await lucas_4693('/rest/v1/rpc/chat_get_public_banner_path', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_user_id: laura_9257
				}
			})
		}
		if (milo_1346 && typeof milo_1346.avatar_path === 'string' && milo_1346.avatar_path) {
			milo_1346.avatar_url = `${robin_5434}/storage/v1/object/public/yalsify-chat-avatars/${milo_1346.avatar_path.split('/').map(encodeURIComponent).join('/')}`
		}
		if (milo_1346 && typeof milo_1346.banner_path === 'string' && milo_1346.banner_path) {
			milo_1346.banner_url = `${robin_5434}/storage/v1/object/public/yalsify-chat-banners/${milo_1346.banner_path.split('/').map(encodeURIComponent).join('/')}`
		}
		return milo_1346
	}
	if (sara_7926.action === 'bot-profile-get') {
		const isa_4468 = typeof sara_7926.botKey === 'string' ? sara_7926.botKey : ''
		const seppe_1570 = await lucas_4693('/rest/v1/rpc/chat_get_bot_profile', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_bot_key: isa_4468
			}
		})
		if (seppe_1570 && typeof seppe_1570.avatar_path === 'string' && seppe_1570.avatar_path) {
			seppe_1570.avatar_url = daan_5741('yalsify-chat-avatars', seppe_1570.avatar_path)
		}
		if (seppe_1570 && typeof seppe_1570.banner_path === 'string' && seppe_1570.banner_path) {
			seppe_1570.banner_url = daan_5741('yalsify-chat-banners', seppe_1570.banner_path)
		}
		return seppe_1570
	}
	if (sara_7926.action === 'profile-save') {
		const zara_6139 = ['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'monospace']
		if (
			typeof sara_7926.status !== 'string' ||
			typeof sara_7926.bio !== 'string' ||
			typeof sara_7926.profileColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.profileColor) ||
			typeof sara_7926.profileBackgroundColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.profileBackgroundColor) ||
			!zara_6139.includes(sara_7926.fontFamily)
		) {
			throw new Error('Controleer je status, profielkleuren en lettertype.')
		}
		if (sara_7926.status.length > 48) {
			throw new Error('Je status mag maximaal 48 tekens zijn.')
		}
		if (sara_7926.bio.length > 500) {
			throw new Error('Je bio mag maximaal 500 tekens zijn.')
		}
		try {
			return await lucas_4693('/rest/v1/rpc/chat_save_own_public_profile', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_status: sara_7926.status.trim(),
					p_profile_color: sara_7926.profileColor,
					p_profile_background_color: sara_7926.profileBackgroundColor,
					p_font_family: sara_7926.fontFamily,
					p_bio: sara_7926.bio.trim()
				}
			})
		} catch (tessa_1063) {
			if (tessa_1063.status === 404 || /schema cache|could not find the function/i.test(tessa_1063.message || ''))
				throw new Error('De database mist nog een update voor profielen. Voer sql/chat-profile-save-fix.sql uit in Supabase.')
			throw tessa_1063
		}
	}
	const jules_2621 = typeof sara_7926.room === 'string' ? sara_7926.room : lisa_2814
	if (
		jules_2621 !== lisa_2814 &&
		jules_2621 !== 'mod' &&
		jules_2621 !== 'counting' &&
		!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jules_2621)
	) {
		throw new Error('Ongeldige chatruimte.')
	}
	if (sara_7926.action === 'counting-state') {
		return lucas_4693('/rest/v1/rpc/chat_counting_state', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'counting-submit') {
		if (!Number.isSafeInteger(sara_7926.number) || sara_7926.number < 1) {
			throw new Error('Vul een geldig positief heel getal in.')
		}
		return lucas_4693('/rest/v1/rpc/chat_counting_submit', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_number: sara_7926.number
			}
		})
	}
	if (sara_7926.action === 'guess-number-state') {
		return lucas_4693('/rest/v1/rpc/chat_guess_number_state', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'guess-number-submit') {
		if (!Number.isSafeInteger(sara_7926.number) || sara_7926.number < 1 || sara_7926.number > 100) {
			throw new Error('Vul een geldig heel getal van 1 tot 100 in.')
		}
		return lucas_4693('/rest/v1/rpc/chat_guess_number_submit', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_number: sara_7926.number
			}
		})
	}
	if (sara_7926.action === 'guess-number-messages') {
		const ines_8065 = await lucas_4693('/rest/v1/rpc/chat_guess_number_messages', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
		const finn_3390 = Array.isArray(ines_8065)
			? ines_8065.reverse().map(jules_1759 => ({
					...jules_1759,
					avatar_url: typeof jules_1759.avatar_path === 'string' && jules_1759.avatar_path ? daan_5741('yalsify-chat-avatars', jules_1759.avatar_path) : ''
				}))
			: []
		try {
			const xander_1767 = await lucas_4693('/rest/v1/rpc/chat_list_pending_blocked_messages', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_room: jules_2621
				}
			})
			if (Array.isArray(xander_1767) && xander_1767.length) {
				xander_1767.forEach(bas_5739 => {
					finn_3390.push({
						id: `blocked-${bas_5739.id}`,
						blocked_pending: true,
						attempt_id: bas_5739.id,
						room: bas_5739.room,
						nickname: bas_5739.nickname,
						content: bas_5739.content,
						matched_word: bas_5739.matched_word,
						user_id: bas_5739.user_id,
						created_at: bas_5739.created_at
					})
				})
				finn_3390.sort((leon_6062, seppe_3938) => new Date(leon_6062.created_at) - new Date(seppe_3938.created_at))
			}
		} catch (laura_4121) {}
		return finn_3390
	}
	if (sara_7926.action === 'allow-blocked-message') {
		const tim_1874 = Number(sara_7926.attemptId)
		if (!Number.isInteger(tim_1874) || tim_1874 <= 0) {
			throw new Error('Het geblokkeerde bericht kon niet worden bepaald.')
		}
		return lucas_4693('/rest/v1/rpc/chat_allow_blocked_message', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_attempt_id: tim_1874
			}
		})
	}
	if (sara_7926.action === 'word-snake-state') {
		return lucas_4693('/rest/v1/rpc/chat_word_snake_state', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'word-snake-submit') {
		if (typeof sara_7926.word !== 'string' || !/^\p{L}{2,24}$/u.test(sara_7926.word.trim())) {
			throw new Error('Vul een woord van 2 tot 24 letters in.')
		}
		return lucas_4693('/rest/v1/rpc/chat_word_snake_submit', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_word: sara_7926.word.trim()
			}
		})
	}
	if (sara_7926.action === 'word-snake-messages') {
		const bram_5925 = await lucas_4693('/rest/v1/rpc/chat_word_snake_messages', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
		return Array.isArray(bram_5925)
			? bram_5925.reverse().map(casper_2085 => ({
					...casper_2085,
					avatar_url:
						typeof casper_2085.avatar_path === 'string' && casper_2085.avatar_path ? daan_5741('yalsify-chat-avatars', casper_2085.avatar_path) : ''
				}))
			: []
	}
	if (sara_7926.action === 'presence-list') {
		return lucas_4693('/rest/v1/rpc/chat_list_room_presence', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621
			}
		})
	}
	if (sara_7926.action === 'presence-heartbeat' || sara_7926.action === 'presence-leave') {
		const sam_6983 = typeof sara_7926.connectionId === 'string' ? sara_7926.connectionId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sam_6983)) {
			throw new Error('Ongeldige chatverbinding.')
		}
		const lisa_8170 = sara_7926.action === 'presence-heartbeat' ? 'chat_update_room_presence' : 'chat_leave_room_presence'
		return lucas_4693(`/rest/v1/rpc/${lisa_8170}`, {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621,
				p_connection_id: sam_6983
			}
		})
	}
	if (sara_7926.action === 'validate-nickname') {
		await seppe_8951(sara_7926.nickname)
		const lisa_2982 = await lucas_4693('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_nickname: sara_7926.nickname.trim(),
				p_room: jules_2621
			}
		})
		if (lisa_2982 !== true) {
			throw new Error('Deze chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		return {
			valid: true
		}
	}
	if (sara_7926.action === 'save-name') {
		const roos_2213 = typeof sara_7926.nickname === 'string' ? sara_7926.nickname.trim() : ''
		await seppe_8951(roos_2213)
		const thomas_5968 = await lucas_4693('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_nickname: roos_2213,
				p_room: jules_2621
			}
		})
		if (thomas_5968 !== true) {
			throw new Error('Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		return lucas_4693('/rest/v1/rpc/chat_save_own_name', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_nickname: roos_2213
			}
		})
	}
	if (sara_7926.action === 'set-verified-badge') {
		if (typeof sara_7926.enabled !== 'boolean') throw new Error('Ongeldige verified-badge-instelling.')
		return lucas_4693('/rest/v1/rpc/chat_set_verified_badge', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_enabled: sara_7926.enabled
			}
		})
	}
	if (sara_7926.action === 'upload-banner') {
		const maya_9930 = typeof sara_7926.mimeType === 'string' ? sara_7926.mimeType : ''
		const noah_4735 = tessa_7408(maya_9930)
		const nina_3352 = typeof sara_7926.dataBase64 === 'string' ? sara_7926.dataBase64 : ''
		if (!noah_4735) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!nina_3352 || nina_3352.length > 5592405 || !/^[A-Za-z0-9+/]+={0,2}$/.test(nina_3352)) {
			throw new Error('De banner mag maximaal 4 MB groot zijn.')
		}
		let fleur_4107
		try {
			fleur_4107 = atob(nina_3352)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!fleur_4107.length || fleur_4107.length > 4194304) throw new Error('De banner mag maximaal 4 MB groot zijn.')
		const bram_1586 = Uint8Array.from(fleur_4107, sara_8145 => sara_8145.charCodeAt(0))
		jasmine_3433(bram_1586, maya_9930)
		const yvonne_8957 = await lucas_4693('/auth/v1/user', {
			session: bram_2271
		})
		if (typeof yvonne_8957?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yvonne_8957.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const katie_5659 = `${yvonne_8957.id}/${crypto.randomUUID()}.${noah_4735}`
		await lucas_6773(`/storage/v1/object/yalsify-chat-banners/${katie_5659}`, {
			method: 'POST',
			session: bram_2271,
			body: new Blob([bram_1586], {
				type: maya_9930
			}),
			mimeType: maya_9930
		})
		let sara_8563
		try {
			sara_8563 = await lucas_4693('/rest/v1/rpc/chat_set_own_banner', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_object_path: katie_5659
				}
			})
		} catch (maarten_7929) {
			try {
				await lucas_6773('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [katie_5659]
					})
				})
			} catch (anouk_6588) {
				throw new Error(`${maarten_7929.message} Upload kon niet worden opgeruimd: ${anouk_6588.message}`)
			}
			throw maarten_7929
		}
		let roos_5344 = ''
		if (typeof sara_8563 === 'string' && sara_8563.startsWith(`${yvonne_8957.id}/`)) {
			try {
				await lucas_6773('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [sara_8563]
					})
				})
			} catch (leon_3610) {
				roos_5344 = `Nieuwe banner is opgeslagen, maar de vorige kon niet worden verwijderd: ${leon_3610.message}`
			}
		}
		return {
			banner_url: `${robin_5434}/storage/v1/object/public/yalsify-chat-banners/${katie_5659}`,
			cleanup_warning: roos_5344
		}
	}
	if (sara_7926.action === 'delete-banner') {
		const alex_9469 = await lucas_4693('/auth/v1/user', {
			session: bram_2271
		})
		if (typeof alex_9469?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(alex_9469.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const lotte_1096 = await lucas_4693('/rest/v1/rpc/chat_set_own_banner', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_object_path: null
			}
		})
		if (typeof lotte_1096 === 'string' && lotte_1096.startsWith(`${alex_9469.id}/`)) {
			try {
				await lucas_6773('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [lotte_1096]
					})
				})
			} catch {}
		}
		return {
			deleted: true
		}
	}
	if (sara_7926.action === 'upload-avatar') {
		const anouk_5550 = typeof sara_7926.mimeType === 'string' ? sara_7926.mimeType : ''
		const daan_4267 = tessa_7408(anouk_5550)
		const stefan_4523 = typeof sara_7926.dataBase64 === 'string' ? sara_7926.dataBase64 : ''
		if (!daan_4267) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!stefan_4523 || stefan_4523.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(stefan_4523)) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		let sofia_4048
		try {
			sofia_4048 = atob(stefan_4523)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!sofia_4048.length || sofia_4048.length > 2097152) throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		const roos_3096 = Uint8Array.from(sofia_4048, tim_8572 => tim_8572.charCodeAt(0))
		jasmine_3433(roos_3096, anouk_5550)
		const xander_9312 = await lucas_4693('/auth/v1/user', {
			session: bram_2271
		})
		if (typeof xander_9312?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(xander_9312.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const noah_4256 = `${xander_9312.id}/${crypto.randomUUID()}.${daan_4267}`
		await lucas_6773(`/storage/v1/object/yalsify-chat-avatars/${noah_4256}`, {
			method: 'POST',
			session: bram_2271,
			body: new Blob([roos_3096], {
				type: anouk_5550
			}),
			mimeType: anouk_5550
		})
		let lars_3070
		try {
			lars_3070 = await lucas_4693('/rest/v1/rpc/chat_set_own_avatar', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_object_path: noah_4256
				}
			})
		} catch (seppe_6223) {
			try {
				await lucas_6773('/storage/v1/object/yalsify-chat-avatars', {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [noah_4256]
					})
				})
			} catch (bram_4935) {
				throw new Error(`${seppe_6223.message} Upload kon niet worden opgeruimd: ${bram_4935.message}`)
			}
			throw seppe_6223
		}
		let maarten_6937 = ''
		if (typeof lars_3070 === 'string' && lars_3070.startsWith(`${xander_9312.id}/`)) {
			try {
				await lucas_6773('/storage/v1/object/yalsify-chat-avatars', {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [lars_3070]
					})
				})
			} catch (fleur_4544) {
				maarten_6937 = `Nieuwe foto is opgeslagen, maar de vorige foto kon niet worden verwijderd: ${fleur_4544.message}`
			}
		}
		return {
			image_url: `${robin_5434}/storage/v1/object/public/yalsify-chat-avatars/${noah_4256}`,
			cleanup_warning: maarten_6937
		}
	}
	if (sara_7926.action === 'custom-emojis') {
		const xander_7181 = await lucas_4693('/rest/v1/rpc/chat_list_custom_emojis', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
		return Array.isArray(xander_7181)
			? xander_7181.map(lisa_5223 => ({
					emoji_id: lisa_5223.emoji_id,
					name: lisa_5223.name,
					image_url: `${robin_5434}/storage/v1/object/public/yalsify-chat-emoji/${encodeURIComponent(lisa_5223.object_path)}`
				}))
			: []
	}
	if (sara_7926.action === 'owner-bot-profiles') {
		const sofia_9015 = await lucas_4693('/rest/v1/rpc/chat_list_bot_profiles', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
		return Array.isArray(sofia_9015)
			? sofia_9015.map(lotte_5907 => ({
					...lotte_5907,
					avatar_url: lotte_5907.avatar_path ? daan_5741('yalsify-chat-avatars', lotte_5907.avatar_path) : '',
					banner_url: lotte_5907.banner_path ? daan_5741('yalsify-chat-banners', lotte_5907.banner_path) : ''
				}))
			: []
	}
	if (sara_7926.action === 'owner-save-bot-profile') {
		const mila_7462 = typeof sara_7926.botKey === 'string' ? sara_7926.botKey : ''
		const pieter_7104 = typeof sara_7926.nickname === 'string' ? sara_7926.nickname.trim() : ''
		if (!['system', 'counting'].includes(mila_7462)) throw new Error('Ongeldig botprofiel.')
		if (!pieter_7104 || pieter_7104.length > 24) throw new Error('Een botnaam moet 1 tot 24 tekens lang zijn.')
		if (typeof sara_7926.clearAvatar !== 'boolean' || typeof sara_7926.clearBanner !== 'boolean') {
			throw new Error('Ongeldige botprofielinstellingen.')
		}
		const maya_9543 = await lucas_4693('/rest/v1/rpc/chat_list_bot_profiles', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
		const max_9084 = Array.isArray(maya_9543) ? maya_9543.find(finn_6013 => finn_6013.bot_key === mila_7462) : null
		if (!max_9084) throw new Error('Dit botprofiel bestaat niet.')
		const jasmine_1542 = await lucas_4693('/auth/v1/user', {
			session: bram_2271
		})
		if (typeof jasmine_1542?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jasmine_1542.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const luna_3136 = []
		const ben_9487 = async (maya_3077, finn_4162, lisa_9202, mila_7551) => {
			if (maya_3077 == null) return null
			if (!maya_3077 || typeof maya_3077.mimeType !== 'string' || typeof maya_3077.dataBase64 !== 'string') {
				throw new Error(`Ongeldige ${mila_7551}.`)
			}
			const wout_7712 = tessa_7408(maya_3077.mimeType)
			if (!wout_7712) throw new Error(`Alleen PNG, JPG, GIF en WebP zijn toegestaan voor de ${mila_7551}.`)
			if (
				!maya_3077.dataBase64 ||
				maya_3077.dataBase64.length > Math.ceil((lisa_9202 * 4) / 3) + 4 ||
				!/^[A-Za-z0-9+/]+={0,2}$/.test(maya_3077.dataBase64)
			) {
				throw new Error(`De ${mila_7551} is te groot of bevat ongeldige data.`)
			}
			let seppe_2713
			try {
				seppe_2713 = atob(maya_3077.dataBase64)
			} catch {
				throw new Error(`De ${mila_7551} bevat ongeldige data.`)
			}
			if (!seppe_2713.length || seppe_2713.length > lisa_9202) throw new Error(`De ${mila_7551} is te groot.`)
			const bram_6654 = Uint8Array.from(seppe_2713, eva_4692 => eva_4692.charCodeAt(0))
			jasmine_3433(bram_6654, maya_3077.mimeType)
			const thomas_9759 = `${jasmine_1542.id}/${crypto.randomUUID()}.${wout_7712}`
			await lucas_6773(`/storage/v1/object/${finn_4162}/${thomas_9759}`, {
				method: 'POST',
				session: bram_2271,
				body: new Blob([bram_6654], {
					type: maya_3077.mimeType
				}),
				mimeType: maya_3077.mimeType
			})
			luna_3136.push({
				bucket: finn_4162,
				objectPath: thomas_9759
			})
			return thomas_9759
		}
		const anouk_8270 = async () => {
			const finn_5081 = []
			for (const lisa_4002 of luna_3136) {
				try {
					await lucas_6773(`/storage/v1/object/${lisa_4002.bucket}`, {
						method: 'DELETE',
						session: bram_2271,
						body: JSON.stringify({
							prefixes: [lisa_4002.objectPath]
						})
					})
				} catch (lisa_4730) {
					finn_5081.push(lisa_4730.message)
				}
			}
			return finn_5081
		}
		let kevin_3186 = sara_7926.clearAvatar ? null : max_9084.avatar_path
		let pieter_4177 = sara_7926.clearBanner ? null : max_9084.banner_path
		try {
			const bas_8155 = await ben_9487(sara_7926.avatar, 'yalsify-chat-avatars', 2097152, 'profielfoto')
			const finn_7967 = await ben_9487(sara_7926.banner, 'yalsify-chat-banners', 4194304, 'banner')
			if (bas_8155) kevin_3186 = bas_8155
			if (finn_7967) pieter_4177 = finn_7967
		} catch (bas_2015) {
			const isa_9793 = await anouk_8270()
			if (isa_9793.length) throw new Error(`${bas_2015.message} Upload opruimen mislukt: ${isa_9793.join('; ')}`)
			throw bas_2015
		}
		let yvonne_6088
		try {
			yvonne_6088 = await lucas_4693('/rest/v1/rpc/chat_save_bot_profile', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_bot_key: mila_7462,
					p_nickname: pieter_7104,
					p_avatar_path: kevin_3186,
					p_banner_path: pieter_4177
				}
			})
		} catch (leon_5420) {
			const yvonne_6712 = await anouk_8270()
			if (yvonne_6712.length) throw new Error(`${leon_5420.message} Upload opruimen mislukt: ${yvonne_6712.join('; ')}`)
			throw leon_5420
		}
		const rick_8572 = []
		for (const [stijn_3932, daan_9220, dylan_3929] of [
			['yalsify-chat-avatars', yvonne_6088?.previous_avatar_path, kevin_3186],
			['yalsify-chat-banners', yvonne_6088?.previous_banner_path, pieter_4177]
		]) {
			if (typeof daan_9220 !== 'string' || daan_9220 === dylan_3929 || !daan_9220.startsWith(`${jasmine_1542.id}/`)) continue
			try {
				await lucas_6773(`/storage/v1/object/${stijn_3932}`, {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [daan_9220]
					})
				})
			} catch (eli_3283) {
				rick_8572.push(eli_3283.message)
			}
		}
		return {
			nickname: pieter_7104,
			avatar_url: kevin_3186 ? daan_5741('yalsify-chat-avatars', kevin_3186) : '',
			banner_url: pieter_4177 ? daan_5741('yalsify-chat-banners', pieter_4177) : '',
			cleanup_warning: rick_8572.length ? `Botprofiel opgeslagen, maar oude afbeeldingen konden niet worden verwijderd: ${rick_8572.join('; ')}` : ''
		}
	}
	if (sara_7926.action === 'owner-upload-emoji') {
		const ben_5708 = typeof sara_7926.name === 'string' ? sara_7926.name.trim().toLowerCase() : ''
		const amber_9136 = typeof sara_7926.mimeType === 'string' ? sara_7926.mimeType : ''
		const ines_8427 = tessa_7408(amber_9136)
		const lotte_6735 = typeof sara_7926.dataBase64 === 'string' ? sara_7926.dataBase64 : ''
		if (!/^[a-z0-9_]{2,24}$/.test(ben_5708)) {
			throw new Error('De emojinaam moet 2 tot 24 letters, cijfers of underscores bevatten.')
		}
		if (!ines_8427) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!lotte_6735 || lotte_6735.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(lotte_6735)) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		let eli_6848
		try {
			eli_6848 = atob(lotte_6735)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!eli_6848.length || eli_6848.length > 2097152) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		const lotte_8258 = Uint8Array.from(eli_6848, rick_1522 => rick_1522.charCodeAt(0))
		jasmine_3433(lotte_8258, amber_9136)
		const katie_8571 = `${crypto.randomUUID()}.${ines_8427}`
		const quinn_7950 = new Blob([lotte_8258], {
			type: amber_9136
		})
		await lucas_6773(`/storage/v1/object/yalsify-chat-emoji/${katie_8571}`, {
			method: 'POST',
			session: bram_2271,
			body: quinn_7950,
			mimeType: amber_9136
		})
		try {
			const milo_3926 = await lucas_4693('/rest/v1/rpc/chat_add_custom_emoji', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_name: ben_5708,
					p_object_path: katie_8571,
					p_mime_type: amber_9136
				}
			})
			return {
				emoji_id: milo_3926,
				name: ben_5708,
				image_url: `${robin_5434}/storage/v1/object/public/yalsify-chat-emoji/${katie_8571}`
			}
		} catch (tim_6138) {
			try {
				await lucas_6773('/storage/v1/object/yalsify-chat-emoji', {
					method: 'DELETE',
					session: bram_2271,
					body: JSON.stringify({
						prefixes: [katie_8571]
					})
				})
			} catch (fleur_3703) {
				throw new Error(`${tim_6138.message} Upload kon niet worden opgeruimd: ${fleur_3703.message}`)
			}
			throw tim_6138
		}
	}
	if (sara_7926.action === 'badge-visibility') {
		return lucas_4693('/rest/v1/rpc/chat_get_badge_visibility', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'set-badge-visibility') {
		if (typeof sara_7926.hidden !== 'boolean') throw new Error('Ongeldige badge-instelling.')
		return lucas_4693('/rest/v1/rpc/chat_set_badge_visibility', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_hidden: sara_7926.hidden
			}
		})
	}
	if (sara_7926.action === 'owner-users') {
		return lucas_4693('/rest/v1/rpc/chat_list_users', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'manage-user-name') {
		const laura_2060 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		const robin_2201 = typeof sara_7926.nickname === 'string' ? sara_7926.nickname.trim() : null
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(laura_2060)) {
			throw new Error('Ongeldig gebruikersaccount.')
		}
		if (sara_7926.nickname !== null && typeof sara_7926.nickname !== 'string') {
			throw new Error('Ongeldige chatnaam.')
		}
		if (robin_2201 !== null && (!robin_2201 || robin_2201.length > 24)) {
			throw new Error('Een chatnaam moet 1 tot 24 tekens lang zijn.')
		}
		if (typeof sara_7926.canChangeName !== 'boolean') {
			throw new Error('Kies of de gebruiker de naam zelf mag wijzigen.')
		}
		return lucas_4693('/rest/v1/rpc/chat_manage_user_name', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_user_id: laura_2060,
				p_nickname: robin_2201,
				p_can_change_name: sara_7926.canChangeName
			}
		})
	}
	if (sara_7926.action === 'owner-set-profile-permissions') {
		const laura_8427 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(laura_8427) ||
			typeof sara_7926.canSetStatus !== 'boolean' ||
			typeof sara_7926.canSetAvatar !== 'boolean'
		) {
			throw new Error('Kies geldige profielrechten voor een chataccount.')
		}
		return lucas_4693('/rest/v1/rpc/chat_manage_user_profile_permissions', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_user_id: laura_8427,
				p_can_set_status: sara_7926.canSetStatus,
				p_can_set_avatar: sara_7926.canSetAvatar
			}
		})
	}
	if (sara_7926.action === 'owner-set-user-profile') {
		const max_4014 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(max_4014) ||
			typeof sara_7926.status !== 'string' ||
			sara_7926.status.length > 48 ||
			typeof sara_7926.bio !== 'string' ||
			sara_7926.bio.length > 500
		) {
			throw new Error('Controleer of de status en bio geldig zijn.')
		}
		return lucas_4693('/rest/v1/rpc/chat_owner_set_user_profile', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_user_id: max_4014,
				p_status: sara_7926.status.trim(),
				p_bio: sara_7926.bio.trim()
			}
		})
	}
	if (sara_7926.action === 'owner-list-whitelisted-words') {
		return lucas_4693('/rest/v1/rpc/chat_list_whitelisted_words', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-add-whitelisted-word' || sara_7926.action === 'owner-remove-whitelisted-word') {
		const rick_6800 = typeof sara_7926.word === 'string' ? sara_7926.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(rick_6800)) {
			throw new Error('Gebruik alleen letters en cijfers (1 tot 80 tekens).')
		}
		return lucas_4693(`/rest/v1/rpc/${sara_7926.action === 'owner-add-whitelisted-word' ? 'chat_add_whitelisted_word' : 'chat_remove_whitelisted_word'}`, {
			method: 'POST',
			session: bram_2271,
			body: {
				p_word: rick_6800
			}
		})
	}
	if (sara_7926.action === 'owner-day-overview') {
		const roos_1994 = typeof sara_7926.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(sara_7926.day) ? sara_7926.day : null
		return lucas_4693('/rest/v1/rpc/chat_day_overview', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_day: roos_1994
			}
		})
	}
	if (sara_7926.action === 'owner-list-blocked-words') {
		return lucas_4693('/rest/v1/rpc/chat_list_blocked_words', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-add-blocked-word') {
		const olivia_3865 = typeof sara_7926.word === 'string' ? sara_7926.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(olivia_3865)) {
			throw new Error('Gebruik alleen letters en cijfers (1 tot 80 tekens).')
		}
		return lucas_4693('/rest/v1/rpc/chat_add_blocked_word', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_word: olivia_3865
			}
		})
	}
	if (sara_7926.action === 'owner-remove-blocked-word') {
		const maya_3261 = typeof sara_7926.word === 'string' ? sara_7926.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(maya_3261)) {
			throw new Error('Ongeldig filterwoord.')
		}
		return lucas_4693('/rest/v1/rpc/chat_remove_blocked_word', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_word: maya_3261
			}
		})
	}
	if (sara_7926.action === 'approve-blocked-name') {
		const robin_6612 = Number(sara_7926.attemptId)
		if (!Number.isSafeInteger(robin_6612) || robin_6612 < 1) {
			throw new Error('Ongeldige naam-melding.')
		}
		return lucas_4693('/rest/v1/rpc/chat_approve_blocked_name', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_attempt_id: robin_6612
			}
		})
	}
	if (sara_7926.action === 'owner-set-role') {
		const hans_4470 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		const lisa_1436 = typeof sara_7926.role === 'string' ? sara_7926.role : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(hans_4470)) {
			throw new Error('Ongeldig gebruikersaccount.')
		}
		if (!['member', 'moderator', 'admin'].includes(lisa_1436)) {
			throw new Error('Ongeldige rol.')
		}
		return lucas_4693('/rest/v1/rpc/chat_set_user_role', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_user_id: hans_4470,
				p_role: lisa_1436
			}
		})
	}
	if (sara_7926.action === 'set-badge-role') {
		const aaron_1923 = typeof sara_7926.role === 'string' ? sara_7926.role : ''
		if (!['owner', 'admin', 'moderator'].includes(aaron_1923) && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aaron_1923)) {
			throw new Error('Ongeldige rolbadge.')
		}
		return lucas_4693('/rest/v1/rpc/chat_set_badge_role', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_role: aaron_1923
			}
		})
	}
	if (sara_7926.action === 'owner-set-role-order') {
		const sara_7890 = Array.isArray(sara_7926.roleIds) ? sara_7926.roleIds : []
		if (!sara_7890.length || sara_7890.some(xander_6200 => !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(xander_6200)))) {
			throw new Error('Ongeldige rolvolgorde.')
		}
		return lucas_4693('/rest/v1/rpc/chat_set_role_order', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_role_ids: sara_7890
			}
		})
	}
	if (sara_7926.action === 'owner-custom-roles') {
		return lucas_4693('/rest/v1/rpc/chat_list_custom_roles', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-staff-badges') {
		return lucas_4693('/rest/v1/rpc/chat_staff_badge_get', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-save-staff-badge') {
		const jules_2689 = typeof sara_7926.badgeLabel === 'string' ? sara_7926.badgeLabel.trim() : ''
		if (
			!['admin', 'moderator'].includes(sara_7926.role) ||
			!jules_2689 ||
			jules_2689.length > 16 ||
			typeof sara_7926.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.badgeColor) ||
			typeof sara_7926.badgeColor2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.badgeColor2) ||
			!['solid', 'gradient', 'rainbow'].includes(sara_7926.badgeEffect)
		) {
			throw new Error('Ongeldige badge-instellingen.')
		}
		return lucas_4693('/rest/v1/rpc/chat_staff_badge_save', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_role: sara_7926.role,
				p_badge_label: jules_2689,
				p_badge_color: sara_7926.badgeColor,
				p_badge_color_2: sara_7926.badgeColor2,
				p_badge_effect: sara_7926.badgeEffect
			}
		})
	}
	if (sara_7926.action === 'owner-role-badge') {
		return lucas_4693('/rest/v1/rpc/chat_owner_role_badge_get', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-save-role-badge') {
		const vera_9045 = typeof sara_7926.badgeLabel === 'string' ? sara_7926.badgeLabel.trim() : ''
		const seppe_7120 = typeof sara_7926.badgeEmoji === 'string' ? sara_7926.badgeEmoji : ''
		if (
			!vera_9045 ||
			vera_9045.length > 16 ||
			(seppe_7120 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(seppe_7120)) ||
			typeof sara_7926.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.badgeColor) ||
			typeof sara_7926.badgeColor2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.badgeColor2) ||
			!['solid', 'gradient', 'rainbow'].includes(sara_7926.badgeEffect)
		) {
			throw new Error('Ongeldige Owner-badge-instellingen.')
		}
		return lucas_4693('/rest/v1/rpc/chat_owner_role_badge_save', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_badge_label: vera_9045,
				p_badge_color: sara_7926.badgeColor,
				p_badge_color_2: sara_7926.badgeColor2,
				p_badge_effect: sara_7926.badgeEffect,
				p_badge_emoji: seppe_7120 || null
			}
		})
	}
	if (sara_7926.action === 'owner-role-users') {
		return lucas_4693('/rest/v1/rpc/chat_list_role_users', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-rooms') {
		return lucas_4693('/rest/v1/rpc/chat_list_owner_rooms', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'owner-create-room') {
		const roos_9067 = typeof sara_7926.roleId === 'string' ? sara_7926.roleId : ''
		const emma_6541 = typeof sara_7926.name === 'string' ? sara_7926.name.trim() : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(roos_9067) || !emma_6541 || emma_6541.length > 40) {
			throw new Error('Vul een geldige ruimtenaam en rol in.')
		}
		return lucas_4693('/rest/v1/rpc/chat_create_role_room', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_name: emma_6541,
				p_role_id: roos_9067
			}
		})
	}
	if (sara_7926.action === 'owner-delete-room') {
		const jelle_4370 = typeof sara_7926.roomId === 'string' ? sara_7926.roomId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jelle_4370)) {
			throw new Error('Ongeldige chatruimte.')
		}
		return lucas_4693('/rest/v1/rpc/chat_delete_role_room', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room_id: jelle_4370
			}
		})
	}
	if (sara_7926.action === 'owner-set-user-custom-roles') {
		const maya_3772 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		const zara_5189 = sara_7926.roleIds
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(maya_3772) ||
			!Array.isArray(zara_5189) ||
			zara_5189.some(hans_6914 => typeof hans_6914 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(hans_6914))
		) {
			throw new Error('Ongeldige roltoewijzing.')
		}
		return lucas_4693('/rest/v1/rpc/chat_set_user_custom_roles', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_user_id: maya_3772,
				p_role_ids: zara_5189
			}
		})
	}
	if (sara_7926.action === 'owner-save-custom-role') {
		const jelle_7039 = sara_7926.roleId === null ? null : typeof sara_7926.roleId === 'string' ? sara_7926.roleId : ''
		if (jelle_7039 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jelle_7039)) {
			throw new Error('Ongeldige rol.')
		}
		const jasmine_3593 = typeof sara_7926.name === 'string' ? sara_7926.name.trim() : ''
		const eva_3466 = typeof sara_7926.badgeLabel === 'string' ? sara_7926.badgeLabel.trim() : ''
		if (
			!jasmine_3593 ||
			jasmine_3593.length > 32 ||
			!eva_3466 ||
			eva_3466.length > 16 ||
			typeof sara_7926.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.badgeColor) ||
			!sara_7926.permissions ||
			typeof sara_7926.permissions !== 'object' ||
			Array.isArray(sara_7926.permissions)
		) {
			throw new Error('Vul de rolinstellingen volledig in.')
		}
		const bas_9905 = [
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
			typeof sara_7926.permissions.badge_emoji !== 'string' ||
			(sara_7926.permissions.badge_emoji.length > 8 &&
				!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sara_7926.permissions.badge_emoji)) ||
			!['solid', 'gradient', 'rainbow'].includes(sara_7926.permissions.badge_effect) ||
			typeof sara_7926.permissions.badge_color_2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(sara_7926.permissions.badge_color_2)
		) {
			throw new Error('Ongeldige badge-instellingen.')
		}
		const rick_1115 = {}
		for (const max_6583 of bas_9905) {
			if (['badge_emoji', 'badge_effect', 'badge_color_2'].includes(max_6583)) {
				rick_1115[max_6583] = sara_7926.permissions[max_6583]
			} else {
				if (typeof sara_7926.permissions[max_6583] !== 'boolean') throw new Error('Ongeldige rolmachtiging.')
				rick_1115[max_6583] = sara_7926.permissions[max_6583]
			}
		}
		return lucas_4693('/rest/v1/rpc/chat_save_custom_role', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_role_id: jelle_7039,
				p_name: jasmine_3593,
				p_badge_label: eva_3466,
				p_badge_color: sara_7926.badgeColor,
				p_permissions: rick_1115
			}
		})
	}
	if (sara_7926.action === 'owner-set-custom-role-users') {
		const victor_8972 = typeof sara_7926.roleId === 'string' ? sara_7926.roleId : ''
		const zara_2620 = sara_7926.userIds
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(victor_8972) ||
			!Array.isArray(zara_2620) ||
			zara_2620.some(laura_4287 => typeof laura_4287 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(laura_4287))
		) {
			throw new Error('Ongeldige roltoewijzing.')
		}
		return lucas_4693('/rest/v1/rpc/chat_set_custom_role_users', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_role_id: victor_8972,
				p_user_ids: zara_2620
			}
		})
	}
	if (sara_7926.action === 'owner-delete-custom-role') {
		const nina_3671 = typeof sara_7926.roleId === 'string' ? sara_7926.roleId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(nina_3671)) {
			throw new Error('Ongeldige rol.')
		}
		return lucas_4693('/rest/v1/rpc/chat_delete_custom_role', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_role_id: nina_3671
			}
		})
	}
	if (sara_7926.action === 'list') {
		const ines_5351 = await lucas_4693('/rest/v1/rpc/chat_list_messages', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621
			}
		})
		return Array.isArray(ines_5351)
			? ines_5351.reverse().map(lars_7261 => ({
					...lars_7261,
					avatar_url: typeof lars_7261.avatar_path === 'string' && lars_7261.avatar_path ? daan_5741('yalsify-chat-avatars', lars_7261.avatar_path) : ''
				}))
			: []
	}
	if (sara_7926.action === 'send') {
		const dylan_7109 = typeof sara_7926.nickname === 'string' ? sara_7926.nickname.trim() : ''
		const amber_1365 = typeof sara_7926.content === 'string' ? sara_7926.content.trim() : ''
		const yannick_7082 = sara_7926.replyToMessageId == null ? null : sara_7926.replyToMessageId
		if (
			yannick_7082 !== null &&
			(typeof yannick_7082 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yannick_7082))
		) {
			throw new Error('Het bericht waarop je wilt antwoorden is ongeldig.')
		}
		await seppe_8951(dylan_7109)
		if (!amber_1365 || amber_1365.length > 1000) throw new Error('Een bericht moet 1 tot 1000 tekens lang zijn.')
		const zoe_1337 = lucas_4693('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_nickname: dylan_7109,
				p_room: jules_2621
			}
		})
		const ines_7096 = lucas_4693('/rest/v1/rpc/chat_precheck_message', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621,
				p_nickname: dylan_7109,
				p_content: amber_1365,
				p_reply_to_message_id: yannick_7082,
				p_record: true
			}
		}).catch(nina_9974 => {
			if (nina_9974.status !== 404 && nina_9974.status !== 400) throw nina_9974
			return null
		})
		const pieter_2531 = await zoe_1337
		if (pieter_2531 !== true) {
			ines_7096.catch(() => {})
			throw new Error('Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		const laura_5305 = await ines_7096
		if (typeof laura_5305 === 'string' && laura_5305) {
			throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan. Alleen moderators zien dit bericht.' + '|woord=' + laura_5305)
		}
		const lars_8513 = await lucas_4693(`/rest/v1/rpc/${yannick_7082 ? 'chat_send_message_with_reply' : 'chat_send_message'}`, {
			method: 'POST',
			session: bram_2271,
			body: yannick_7082
				? {
						p_room: jules_2621,
						p_nickname: dylan_7109,
						p_content: amber_1365,
						p_reply_to_message_id: yannick_7082
					}
				: {
						p_room: jules_2621,
						p_nickname: dylan_7109,
						p_content: amber_1365
					}
		})
		if (lars_8513 === null) {
			try {
				await lucas_4693('/rest/v1/rpc/chat_save_blocked_message', {
					method: 'POST',
					session: bram_2271,
					body: {
						p_room: jules_2621,
						p_content: amber_1365,
						p_reply_to_message_id: yannick_7082
					}
				})
			} catch (noah_9905) {}
			throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan. Alleen moderators zien dit bericht.')
		}
		return {
			sent: true
		}
	}
	if (sara_7926.action === 'react') {
		const ines_8746 = typeof sara_7926.messageId === 'string' ? sara_7926.messageId : ''
		const yara_9621 = typeof sara_7926.emoji === 'string' ? sara_7926.emoji : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(ines_8746)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return lucas_4693('/rest/v1/rpc/chat_toggle_message_reaction', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_message_id: ines_8746,
				p_emoji: yara_9621
			}
		})
	}
	if (sara_7926.action === 'pinned-list') {
		return lucas_4693('/rest/v1/rpc/chat_list_pinned_messages', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621
			}
		})
	}
	if (sara_7926.action === 'pin-message') {
		const bas_6291 = typeof sara_7926.messageId === 'string' ? sara_7926.messageId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(bas_6291) || typeof sara_7926.pinned !== 'boolean') {
			throw new Error('Ongeldig vastgemaakt bericht.')
		}
		return lucas_4693('/rest/v1/rpc/chat_set_message_pin', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_message_id: bas_6291,
				p_pinned: sara_7926.pinned
			}
		})
	}
	if (sara_7926.action === 'word-alerts') {
		return lucas_4693('/rest/v1/rpc/chat_list_blocked_word_attempts', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'delete') {
		if (typeof sara_7926.messageId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sara_7926.messageId)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return lucas_4693('/rest/v1/rpc/chat_delete_message', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_message_id: sara_7926.messageId
			}
		})
	}
	if (sara_7926.action === 'edit') {
		const nina_4459 = typeof sara_7926.messageId === 'string' ? sara_7926.messageId : ''
		const amber_9900 = typeof sara_7926.content === 'string' ? sara_7926.content.trim() : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(nina_4459)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		if (!amber_9900 || amber_9900.length > 1000) throw new Error('Een bericht moet 1 tot 1000 tekens lang zijn.')
		let milo_9245 = null
		try {
			milo_9245 = await lucas_4693('/rest/v1/rpc/chat_precheck_message', {
				method: 'POST',
				session: bram_2271,
				body: {
					p_room: 'algemeen',
					p_nickname: '',
					p_content: amber_9900,
					p_record: false
				}
			})
		} catch (yara_2053) {
			if (yara_2053.status !== 404 && yara_2053.status !== 400) throw yara_2053
		}
		if (typeof milo_9245 === 'string' && milo_9245) {
			throw new Error('Bewerken geblokkeerd: het bevat een woord dat niet is toegestaan.')
		}
		const tim_2670 = await lucas_4693('/rest/v1/rpc/chat_edit_own_message', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_message_id: nina_4459,
				p_content: amber_9900
			}
		})
		if (tim_2670 !== true) {
			throw new Error('Bewerken geblokkeerd: het bevat een woord dat niet is toegestaan.')
		}
		return {
			edited: true
		}
	}
	if (sara_7926.action === 'ban' || sara_7926.action === 'mute' || sara_7926.action === 'unban' || sara_7926.action === 'unmute') {
		const olivia_4101 = typeof sara_7926.userId === 'string' ? sara_7926.userId : ''
		if (!olivia_4101) throw new Error('De chatgebruiker kon niet worden bepaald.')
		if (sara_7926.action === 'mute' && (!Number.isInteger(sara_7926.minutes) || sara_7926.minutes < 1 || sara_7926.minutes > 10080)) {
			throw new Error('Een demping moet 1 minuut tot 7 dagen duren.')
		}
		if (sara_7926.action === 'mute' || sara_7926.action === 'ban') {
			if (typeof sara_7926.reason !== 'string' || !sara_7926.reason.trim() || sara_7926.reason.trim().length > 500) {
				throw new Error('Een reden van 1 tot 500 tekens is verplicht.')
			}
		}
		const yara_6270 = {
			ban: [
				'chat_ban_user',
				{
					p_user_id: olivia_4101,
					p_reason: sara_7926.reason
				}
			],
			mute: [
				'chat_mute_user',
				{
					p_user_id: olivia_4101,
					p_minutes: sara_7926.minutes,
					p_reason: sara_7926.reason
				}
			],
			unban: [
				'chat_unban_user',
				{
					p_user_id: olivia_4101
				}
			],
			unmute: [
				'chat_unmute_user',
				{
					p_user_id: olivia_4101
				}
			]
		}[sara_7926.action]
		return lucas_4693(`/rest/v1/rpc/${yara_6270[0]}`, {
			method: 'POST',
			session: bram_2271,
			body: yara_6270[1]
		})
	}
	if (sara_7926.action === 'save-chat-rules') {
		if (typeof sara_7926.rules !== 'string') throw new Error('De chatregels ontbreken.')
		return lucas_4693('/rest/v1/rpc/chat_save_rules', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_rules: sara_7926.rules
			}
		})
	}
	if (sara_7926.action === 'bans') {
		return lucas_4693('/rest/v1/rpc/chat_list_bans', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'muted-users') {
		return lucas_4693('/rest/v1/rpc/chat_list_mutes', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'logs') {
		return lucas_4693('/rest/v1/rpc/chat_list_moderation_logs', {
			method: 'POST',
			session: bram_2271,
			body: {}
		})
	}
	if (sara_7926.action === 'room-settings') {
		return lucas_4693('/rest/v1/rpc/chat_get_room_settings', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621
			}
		})
	}
	if (sara_7926.action === 'bot-command') {
		const emma_1473 = typeof sara_7926.command === 'string' ? sara_7926.command.trim().toLowerCase() : ''
		const lucas_4786 = typeof sara_7926.args === 'string' ? sara_7926.args.trim() : ''
		const yvonne_5110 = ['mute', 'unmute', 'ban', 'unban', 'warn', 'kick', 'slow', 'slowoff', 'clear', 'help']
		if (!emma_1473 || !yvonne_5110.includes(emma_1473)) {
			throw new Error(`Onbekend commando: /${emma_1473}. Beschikbare commando's: ${yvonne_5110.map(yara_2632 => '/' + yara_2632).join(', ')}`)
		}
		return lucas_4693('/rest/v1/rpc/chat_bot_command', {
			method: 'POST',
			session: bram_2271,
			body: {
				p_room: jules_2621,
				p_command: emma_1473,
				p_args: lucas_4786
			}
		})
	}
	throw new Error('Onbekende chatbewerking.')
}
chrome.runtime.onMessage.addListener((finn_9366, yara_9098, lisa_8775) => {
	if (finn_9366?.type === 'yalsify-set-grade-badge-enabled') {
		if (typeof finn_9366.enabled !== 'boolean') {
			lisa_8775({
				error: 'Ongeldige instelling voor de puntenmelding.'
			})
			return false
		}
		chrome.storage.local.set(
			{
				[ben_4118]: finn_9366.enabled
			},
			() => {
				if (chrome.runtime.lastError) {
					lisa_8775({
						error: chrome.runtime.lastError.message
					})
					return
				}
				jelle_6450(() =>
					lisa_8775({
						saved: true
					})
				)
			}
		)
		return true
	}
	if (finn_9366?.type === 'yalsify-popup-opened') {
		jelle_6450(() =>
			lisa_8775({
				refreshed: true
			})
		)
		return true
	}
	if (finn_9366?.type === 'yalsify-ack-grade-badge-notice') {
		if (typeof finn_9366.id !== 'string') {
			lisa_8775({
				acknowledged: false
			})
			return false
		}
		chrome.storage.local.get(nina_3802, katie_6711 => {
			if (chrome.runtime.lastError) {
				lisa_8775({
					error: chrome.runtime.lastError.message
				})
				return
			}
			if (katie_6711[nina_3802]?.type !== 'new-grade' || katie_6711[nina_3802]?.id !== finn_9366.id) {
				lisa_8775({
					acknowledged: false
				})
				return
			}
			chrome.storage.local.remove(nina_3802, () => {
				if (chrome.runtime.lastError)
					lisa_8775({
						error: chrome.runtime.lastError.message
					})
				else
					lisa_8775({
						acknowledged: true
					})
			})
		})
		return true
	}
	if (finn_9366?.type === 'yalsify-open-whats-new-if-pending') {
		if (yara_6749) {
			lisa_8775({
				opened: false
			})
			return false
		}
		yara_6749 = true
		chrome.storage.local.get(thomas_7383, finn_1429 => {
			const thomas_4041 = finn_1429[thomas_7383]
			if (!thomas_4041?.version) {
				yara_6749 = false
				lisa_8775({
					opened: false
				})
				return
			}
			chrome.storage.local.remove(thomas_7383, () => {
				yara_6749 = false
				lisa_8775({
					update: thomas_4041
				})
			})
		})
		return true
	}
	if (finn_9366?.target !== 'yalsify-chat') return
	let laura_5546
	try {
		laura_5546 = new URL(yara_9098.url)
	} catch {
		lisa_8775({
			error: 'Chat is alleen beschikbaar op Smartschool.'
		})
		return
	}
	if (laura_5546.protocol !== 'https:' || (laura_5546.hostname !== 'smartschool.be' && !laura_5546.hostname.endsWith('.smartschool.be'))) {
		lisa_8775({
			error: 'Chat is alleen beschikbaar op Smartschool.'
		})
		return
	}
	lars_2126(finn_9366)
		.then(ruben_5542 =>
			lisa_8775({
				data: ruben_5542
			})
		)
		.catch(sara_2708 =>
			lisa_8775({
				error: sara_2708.message || 'Chatverzoek mislukt.'
			})
		)
	return true
})
