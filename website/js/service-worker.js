const ines_9498 = 'https://ckyesuxrwsavqmqverdb.supabase.co'
const robin_9498 = 'sb_publishable_SoLVNu7qu-GFqpb1GdePTg_P5xUR0-Z'
const mila_3777 = 'yalsify_chat_google_session'
const ruben_6554 = 'yalsify_chat_email_session'
const anouk_6989 = 'algemeen'
const amber_3825 = ['snake', 'flappy-bird', 'tetris', '2048', 'memory']
const lisa_2120 = 'yalsify_whats_new_pending'
let sara_2124 = false
chrome.runtime.onInstalled.addListener(emma_4723 => {
	if (emma_4723.reason === 'update' && emma_4723.previousVersion !== chrome.runtime.getManifest().version) {
		chrome.storage.local.set({
			[lisa_2120]: {
				version: chrome.runtime.getManifest().version,
				previousVersion: emma_4723.previousVersion || ''
			}
		})
	}
	chrome.storage.local.remove(['yalsify_chat_session', ruben_6554])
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
chrome.runtime.onMessage.addListener((ward_5017, eli_1925, sam_5875) => {
	if (ward_5017?.type === 'yalsify-pomodoro-complete') {
		const bram_6355 = ward_5017.phase === 'focus'
		chrome.notifications.create(
			`yalsify-pomodoro-${Date.now()}`,
			{
				type: 'basic',
				iconUrl: chrome.runtime.getURL('images/icon_48.png'),
				title: bram_6355 ? 'Focusblok afgerond' : 'Pauze afgerond',
				message: bram_6355 ? 'Goed gewerkt. Tijd voor een pauze.' : 'Pauze voorbij. Klaar voor een nieuw focusblok?'
			},
			() => void chrome.runtime.lastError
		)
		sam_5875({
			notified: true
		})
		return false
	}
	if (ward_5017?.type !== 'yalsify-open-whats-new-if-pending') return false
	if (sara_2124) {
		sam_5875({
			opened: false
		})
		return false
	}
	sara_2124 = true
	chrome.storage.local.get(lisa_2120, amber_6670 => {
		const leon_6791 = amber_6670[lisa_2120]
		if (!leon_6791?.version) {
			sara_2124 = false
			sam_5875({
				opened: false
			})
			return
		}
		chrome.storage.local.remove(lisa_2120, () => {
			sara_2124 = false
			sam_5875({
				update: leon_6791
			})
		})
	})
	return true
})
function niels_5257(hans_1601) {
	return new Promise((rick_3237, casper_2728) => {
		chrome.storage.local.get(hans_1601, casper_4027 => {
			if (chrome.runtime.lastError) casper_2728(new Error(chrome.runtime.lastError.message))
			else rick_3237(casper_4027)
		})
	})
}
function yvonne_2499(milo_2047) {
	return new Promise((maya_9351, olivia_8641) => {
		chrome.storage.local.set(milo_2047, () => {
			if (chrome.runtime.lastError) olivia_8641(new Error(chrome.runtime.lastError.message))
			else maya_9351()
		})
	})
}
function maya_8908(jelle_6743) {
	return new Promise((robin_1483, emma_2370) => {
		chrome.storage.local.remove(jelle_6743, () => {
			if (chrome.runtime.lastError) emma_2370(new Error(chrome.runtime.lastError.message))
			else robin_1483()
		})
	})
}
async function xander_7465(dylan_9732) {
	const zoe_6267 = typeof dylan_9732 === 'string' ? dylan_9732.trim() : ''
	if (!zoe_6267 || zoe_6267.length > 24) {
		throw new Error('Je naam moet 1 tot 24 tekens lang zijn.')
	}
}
async function finn_4176(noah_5093, {method: olivia_3077 = 'GET', session: max_7675, body: emma_4474, prefer: tim_7617} = {}) {
	const zara_8032 = {
		apikey: robin_9498,
		'Content-Type': 'application/json'
	}
	if (max_7675?.access_token) zara_8032.Authorization = `Bearer ${max_7675.access_token}`
	if (tim_7617) zara_8032.Prefer = tim_7617
	const ines_2623 = await fetch(`${ines_9498}${noah_5093}`, {
		method: olivia_3077,
		headers: zara_8032,
		body: emma_4474 === undefined ? undefined : JSON.stringify(emma_4474)
	})
	const yannick_5973 = await ines_2623.text()
	let max_8317 = null
	if (yannick_5973) {
		try {
			max_8317 = JSON.parse(yannick_5973)
		} catch {
			throw new Error('De chatserver gaf een ongeldig antwoord.')
		}
	}
	if (!ines_2623.ok) {
		const yara_1556 = new Error(
			max_8317?.msg || max_8317?.message || max_8317?.error_description || max_8317?.error || `Chatserverfout (${ines_2623.status}).`
		)
		yara_1556.status = ines_2623.status
		throw yara_1556
	}
	return max_8317
}
async function eva_9787(roos_9851, {method: eli_3761, session: isa_8782, body: alex_4293, mimeType: eva_1274} = {}) {
	const nina_4124 = await fetch(`${ines_9498}${roos_9851}`, {
		method: eli_3761,
		headers: {
			apikey: robin_9498,
			Authorization: `Bearer ${isa_8782.access_token}`,
			...(eva_1274
				? {
						'Content-Type': eva_1274
					}
				: {
						'Content-Type': 'application/json'
					})
		},
		body: alex_4293
	})
	const niels_1598 = await nina_4124.text()
	if (!nina_4124.ok) {
		let mila_3438 = ''
		try {
			const jules_2428 = JSON.parse(niels_1598)
			mila_3438 = jules_2428.message || jules_2428.error || ''
		} catch {
			mila_3438 = niels_1598
		}
		if (mila_3438.toLowerCase().includes('bucket not found') && roos_9851.includes('/yalsify-chat-banners')) {
			throw new Error(
				'De Supabase-bucket yalsify-chat-banners ontbreekt. Voer sectie 2b uit sql/yalsify.sql uit in de SQL Editor van hetzelfde Supabase-project als de extensie.'
			)
		}
		throw new Error(mila_3438 || `Emoji-opslagfout (${nina_4124.status}).`)
	}
}
function lotte_5756(ruben_4339) {
	return (
		{
			'image/png': 'png',
			'image/jpeg': 'jpg',
			'image/gif': 'gif',
			'image/webp': 'webp'
		}[ruben_4339] || ''
	)
}
function emma_2170(tim_7415, roos_1807) {
	const max_3270 = (...eva_2670) => eva_2670.every((tessa_6578, isa_3223) => tim_7415[isa_3223] === tessa_6578)
	const tim_9581 =
		roos_1807 === 'image/png'
			? max_3270(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
			: roos_1807 === 'image/jpeg'
				? max_3270(0xff, 0xd8, 0xff)
				: roos_1807 === 'image/gif'
					? max_3270(0x47, 0x49, 0x46, 0x38) && (tim_7415[4] === 0x37 || tim_7415[4] === 0x39) && tim_7415[5] === 0x61
					: roos_1807 === 'image/webp'
						? max_3270(0x52, 0x49, 0x46, 0x46) && tim_7415[8] === 0x57 && tim_7415[9] === 0x45 && tim_7415[10] === 0x42 && tim_7415[11] === 0x50
						: false
	if (!tim_9581) throw new Error('Het bestandstype komt niet overeen met de afbeelding.')
}
function amber_4492(pieter_9309, willem_5574) {
	return `${ines_9498}/storage/v1/object/public/${pieter_9309}/${willem_5574.split('/').map(encodeURIComponent).join('/')}`
}
async function lars_8382() {
	const yannick_1784 = await niels_5257(mila_3777)
	const jules_4507 = yannick_1784[mila_3777]
	if (jules_4507?.access_token && jules_4507.expires_at > Math.floor(Date.now() / 1000) + 60) {
		return jules_4507
	}
	if (jules_4507?.refresh_token) {
		try {
			const quinn_4526 = await finn_4176('/auth/v1/token?grant_type=refresh_token', {
				method: 'POST',
				body: {
					refresh_token: jules_4507.refresh_token
				}
			})
			if (!quinn_4526?.access_token || !quinn_4526?.refresh_token) {
				throw new Error('De chatsessie kon niet worden vernieuwd.')
			}
			const emma_4546 = {
				access_token: quinn_4526.access_token,
				refresh_token: quinn_4526.refresh_token,
				expires_at: Math.floor(Date.now() / 1000) + Number(quinn_4526.expires_in || 3600)
			}
			await yvonne_2499({
				[mila_3777]: emma_4546
			})
			return emma_4546
		} catch (ben_8128) {
			if (ben_8128.status !== 400 && ben_8128.status !== 401) throw ben_8128
		}
	}
	await maya_8908(mila_3777)
	return null
}
async function lucas_3791() {
	const bram_9124 = await lars_8382()
	if (!bram_9124) throw new Error('Log in om de chat te gebruiken.')
	return bram_9124
}
async function katie_8178(emma_6935) {
	const tessa_7984 = emma_6935 === 'google' ? 'Google' : emma_6935 === 'github' ? 'GitHub' : emma_6935 === 'discord' ? 'Discord' : ''
	if (!tessa_7984) throw new Error('Deze aanmeldmethode wordt niet ondersteund.')
	const eva_6943 = chrome.identity.getRedirectURL()
	const niels_9294 = new URL(`${ines_9498}/auth/v1/authorize`)
	niels_9294.searchParams.set('provider', emma_6935)
	niels_9294.searchParams.set('redirect_to', eva_6943)
	niels_9294.searchParams.set('flow_type', 'implicit')
	const quinn_7331 = await new Promise((maya_7471, leon_4875) => {
		chrome.identity.launchWebAuthFlow(
			{
				url: niels_9294.toString(),
				interactive: true
			},
			kevin_3975 => {
				if (chrome.runtime.lastError) {
					leon_4875(new Error(chrome.runtime.lastError.message))
				} else if (!kevin_3975) {
					leon_4875(new Error(`${tessa_7984}-aanmelding werd niet voltooid.`))
				} else {
					maya_7471(kevin_3975)
				}
			}
		)
	})
	const stefan_1433 = new URL(quinn_7331)
	const thomas_4168 = new URL(eva_6943)
	if (stefan_1433.origin !== thomas_4168.origin || stefan_1433.pathname !== thomas_4168.pathname) {
		throw new Error(`${tessa_7984}-aanmelding stuurde terug naar een onverwachte URL.`)
	}
	const laura_2398 = new URLSearchParams(stefan_1433.hash.slice(1))
	const ward_8250 = laura_2398.get('error') || stefan_1433.searchParams.get('error')
	if (ward_8250) {
		throw new Error(
			laura_2398.get('error_description') || stefan_1433.searchParams.get('error_description') || ward_8250 || `${tessa_7984}-aanmelding is mislukt.`
		)
	}
	const ben_6135 = laura_2398.get('access_token')
	const casper_8398 = laura_2398.get('refresh_token')
	if (!ben_6135 || !casper_8398) {
		throw new Error(`Geen sessie ontvangen van ${tessa_7984}. Controleer de Supabase OAuth-instellingen.`)
	}
	const seppe_8098 = {
		access_token: ben_6135,
		refresh_token: casper_8398,
		expires_at: Math.floor(Date.now() / 1000) + Number(laura_2398.get('expires_in') || 3600)
	}
	await maya_8908(ruben_6554)
	await yvonne_2499({
		[mila_3777]: seppe_8098
	})
	return rick_3561(seppe_8098)
}
async function rick_3561(stijn_8372) {
	if (!stijn_8372)
		return {
			signedIn: false
		}
	const robin_7050 = await finn_4176('/auth/v1/user', {
		session: stijn_8372
	})
	if (!robin_7050?.id) {
		await maya_8908(mila_3777)
		return {
			signedIn: false
		}
	}
	if (!robin_7050.email_confirmed_at && !robin_7050.confirmed_at) {
		await maya_8908(mila_3777)
		throw new Error('Google heeft het e-mailadres van dit account niet bevestigd. Chatten is niet mogelijk.')
	}
	const robin_8610 = await finn_4176('/rest/v1/rpc/chat_is_admin', {
		method: 'POST',
		session: stijn_8372,
		body: {}
	})
	const zara_8978 = await finn_4176('/rest/v1/rpc/chat_is_moderator', {
		method: 'POST',
		session: stijn_8372,
		body: {}
	})
	const ruben_3704 = await finn_4176('/rest/v1/rpc/chat_is_owner', {
		method: 'POST',
		session: stijn_8372,
		body: {}
	})
	const maya_3776 = await finn_4176('/rest/v1/rpc/chat_is_banned', {
		method: 'POST',
		session: stijn_8372,
		body: {}
	})
	const rick_3056 = await finn_4176('/rest/v1/rpc/chat_get_role_context', {
		method: 'POST',
		session: stijn_8372,
		body: {}
	})
	const luna_1154 = await finn_4176('/rest/v1/rpc/chat_get_name_settings', {
		method: 'POST',
		session: stijn_8372,
		body: {}
	})
	const max_7882 =
		maya_3776 === true
			? []
			: await finn_4176('/rest/v1/rpc/chat_list_rooms', {
					method: 'POST',
					session: stijn_8372,
					body: {}
				})
	return {
		signedIn: true,
		user: {
			id: robin_7050.id,
			email: robin_7050.email || ''
		},
		isAdmin: robin_8610 === true,
		isModerator: zara_8978 === true,
		isOwner: ruben_3704 === true,
		isBanned: maya_3776 === true,
		canModerate: rick_3056?.can_moderate === true,
		canManageBans: rick_3056?.can_manage_bans === true,
		canAccessModChat: rick_3056?.can_access_mod_chat === true,
		canAssignRoles: rick_3056?.can_assign_roles === true,
		canManageNames: rick_3056?.can_manage_names === true,
		canManageBlockedWords: rick_3056?.can_manage_blocked_words === true,
		canManageChatRules: rick_3056?.can_manage_chat_rules === true,
		canManageRooms: rick_3056?.can_manage_rooms === true,
		canManageEmojis: rick_3056?.can_manage_emojis === true,
		canManageBanner: rick_3056?.can_manage_banner === true,
		nickname: typeof luna_1154?.nickname === 'string' ? luna_1154.nickname : '',
		avatarUrl:
			typeof luna_1154?.avatar_path === 'string' && luna_1154.avatar_path
				? `${ines_9498}/storage/v1/object/public/yalsify-chat-avatars/${luna_1154.avatar_path.split('/').map(encodeURIComponent).join('/')}`
				: '',
		canChangeName: luna_1154?.can_change_name !== false,
		canSetStatus: luna_1154?.can_set_status !== false,
		canSetAvatar: luna_1154?.can_set_avatar !== false,
		chatRules: typeof luna_1154?.chat_rules === 'string' ? luna_1154.chat_rules : '',
		isMuted: luna_1154?.is_muted === true,
		muteReason: typeof luna_1154?.mute_reason === 'string' ? luna_1154.mute_reason : '',
		muteExpiresAt: typeof luna_1154?.mute_expires_at === 'string' ? luna_1154.mute_expires_at : '',
		banReason: typeof luna_1154?.ban_reason === 'string' ? luna_1154.ban_reason : '',
		showVerifiedBadge: luna_1154?.show_verified_badge === true,
		badgeOptions: Array.isArray(rick_3056?.badge_options) ? rick_3056.badge_options : [],
		badgeRole: typeof rick_3056?.badge_role === 'string' ? rick_3056.badge_role : '',
		rooms: Array.isArray(max_7882) ? max_7882 : []
	}
}
async function noah_3417() {
	const fleur_6708 = await lars_8382()
	await maya_8908(mila_3777)
	if (fleur_6708) {
		await finn_4176('/auth/v1/logout', {
			method: 'POST',
			session: fleur_6708
		})
	}
	return {
		signedIn: false
	}
}
function ward_9852(eva_4497) {
	return Array.isArray(eva_4497)
		? eva_4497.map(victor_9101 => ({
				...victor_9101,
				avatarUrl:
					typeof victor_9101?.avatarPath === 'string' && victor_9101.avatarPath
						? `${ines_9498}/storage/v1/object/public/yalsify-chat-avatars/${victor_9101.avatarPath.split('/').map(encodeURIComponent).join('/')}`
						: ''
			}))
		: eva_4497
}
async function tim_9558(tim_4047) {
	if (tim_4047.action === 'oauth-login') return katie_8178(tim_4047.provider)
	if (tim_4047.action === 'google-login') return katie_8178('google')
	if (tim_4047.action === 'logout') return noah_3417()
	if (tim_4047.action === 'status') return rick_3561(await lars_8382())
	if (tim_4047.action === 'profile-themes-get') {
		return finn_4176('/rest/v1/rpc/yalsify_profile_themes_get', {
			method: 'POST',
			body: {}
		})
	}
	if (tim_4047.action === 'owner-profile-themes-list') {
		return finn_4176('/rest/v1/rpc/yalsify_profile_themes_owner_list', {
			method: 'POST',
			session: await lucas_3791(),
			body: {}
		})
	}
	if (tim_4047.action === 'owner-profile-themes-save') {
		const stijn_6892 = typeof tim_4047.id === 'string' ? tim_4047.id : ''
		const eva_1505 = typeof tim_4047.name === 'string' ? tim_4047.name.trim() : ''
		const rick_5179 = typeof tim_4047.navigation === 'string' ? tim_4047.navigation : ''
		const maya_7225 = typeof tim_4047.background === 'string' ? tim_4047.background : ''
		const lars_8594 = typeof tim_4047.font === 'string' ? tim_4047.font : ''
		if (stijn_6892.length > 80 || !eva_1505 || eva_1505.length > 32 || /[\x00-\x1f\x7f]/.test(eva_1505)) {
			throw new Error('De themanaam is ongeldig.')
		}
		if (!/^#[0-9a-f]{6}$/i.test(rick_5179) || !/^#[0-9a-f]{6}$/i.test(maya_7225)) {
			throw new Error('Kies geldige kleuren voor het thema.')
		}
		if (!['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace'].includes(lars_8594)) {
			throw new Error('Kies een geldig lettertype.')
		}
		if (typeof tim_4047.isVisible !== 'boolean') throw new Error('Kies of het thema zichtbaar is.')
		return finn_4176('/rest/v1/rpc/yalsify_profile_themes_owner_save', {
			method: 'POST',
			session: await lucas_3791(),
			body: {
				p_id: stijn_6892,
				p_name: eva_1505,
				p_navigation: rick_5179,
				p_background: maya_7225,
				p_font: lars_8594,
				p_is_visible: tim_4047.isVisible
			}
		})
	}
	if (tim_4047.action === 'owner-profile-themes-delete') {
		const katie_9407 = typeof tim_4047.id === 'string' ? tim_4047.id : ''
		if (!/^[a-z0-9-]{1,80}$/.test(katie_9407)) throw new Error('Dit thema is ongeldig.')
		return finn_4176('/rest/v1/rpc/yalsify_profile_themes_owner_delete', {
			method: 'POST',
			session: await lucas_3791(),
			body: {
				p_id: katie_9407
			}
		})
	}
	if (tim_4047.action === 'own-name') {
		return finn_4176('/rest/v1/rpc/chat_get_name_settings', {
			method: 'POST',
			session: await lucas_3791(),
			body: {}
		})
	}
	if (tim_4047.action === 'mention-unread') {
		return finn_4176('/rest/v1/rpc/chat_unread_mention_count', {
			method: 'POST',
			session: await lucas_3791(),
			body: {}
		})
	}
	if (tim_4047.action === 'mention-notification') {
		if (!Number.isInteger(tim_4047.count) || tim_4047.count < 1) {
			throw new Error('Ongeldig aantal chatvermeldingen.')
		}
		await lucas_3791()
		return new Promise((aaron_2400, aaron_4239) => {
			chrome.notifications.create(
				'yalsify-chat-mentions',
				{
					type: 'basic',
					iconUrl: chrome.runtime.getURL('images/icon_48.png'),
					title: 'Je bent genoemd in Yalsify',
					message: tim_4047.count === 1 ? 'Je hebt een nieuwe chatvermelding.' : `Je hebt ${tim_4047.count} nieuwe chatvermeldingen.`
				},
				roos_7785 => {
					if (chrome.runtime.lastError) aaron_4239(new Error(chrome.runtime.lastError.message))
					else aaron_2400(roos_7785)
				}
			)
		})
	}
	if (tim_4047.action === 'mention-options' || tim_4047.action === 'mention-read') {
		const eva_8979 = await lucas_3791()
		const robin_5834 = tim_4047.action === 'mention-options' ? 'chat_list_mention_options' : 'chat_mark_mentions_read'
		return finn_4176(`/rest/v1/rpc/${robin_5834}`, {
			method: 'POST',
			session: eva_8979,
			body: {}
		})
	}
	if (tim_4047.action === 'community-icons') {
		const wout_6551 = await finn_4176('/rest/v1/rpc/yalsify_community_icons_get', {
			method: 'POST',
			body: {}
		})
		return Array.isArray(wout_6551)
			? wout_6551.map(niels_3797 => ({
					name: niels_3797.name,
					image_url: `${ines_9498}/storage/v1/object/public/yalsify-chat-emoji/${encodeURIComponent(niels_3797.object_path)}`
				}))
			: []
	}
	if (tim_4047.action === 'minigame-leaderboard-get') {
		const stefan_6158 = tim_4047.game
		if (!amber_3825.includes(stefan_6158)) throw new Error('Kies een geldige minigame.')
		return ward_9852(
			await finn_4176('/rest/v1/rpc/yalsify_minigame_leaderboard_get', {
				method: 'POST',
				body: {
					p_game: stefan_6158
				}
			})
		)
	}
	if (tim_4047.action === 'minigame-leaderboard-submit') {
		const maarten_4746 = tim_4047.game
		const dylan_5336 = typeof tim_4047.name === 'string' ? tim_4047.name : ''
		const hans_8255 = Number(tim_4047.score)
		if (!amber_3825.includes(maarten_4746)) throw new Error('Kies een geldige minigame.')
		if (
			!dylan_5336.trim() ||
			dylan_5336.length > 20 ||
			/[\x00-\x1f\x7f]/.test(dylan_5336) ||
			!Number.isSafeInteger(hans_8255) ||
			hans_8255 < 0 ||
			hans_8255 > 1000000000 ||
			(maarten_4746 === 'memory' && hans_8255 === 0)
		) {
			throw new Error('De score of spelersnaam is ongeldig.')
		}
		return ward_9852(
			await finn_4176('/rest/v1/rpc/yalsify_minigame_leaderboard_submit', {
				method: 'POST',
				session: await lucas_3791(),
				body: {
					p_game: maarten_4746,
					p_player_name: dylan_5336,
					p_score: hans_8255
				}
			})
		)
	}
	if (tim_4047.action === 'minigame-owner-status') {
		const kevin_8688 = await lars_8382()
		if (!kevin_8688) return false
		return (
			(await finn_4176('/rest/v1/rpc/chat_has_permission', {
				method: 'POST',
				session: kevin_8688,
				body: {
					p_permission: 'manage_minigames'
				}
			})) === true
		)
	}
	if (tim_4047.action === 'minigame-owner-tools-get') {
		const eva_7180 = tim_4047.game
		const lucas_3687 = typeof tim_4047.name === 'string' ? tim_4047.name : ''
		if (!amber_3825.includes(eva_7180)) throw new Error('Kies een geldige minigame.')
		if (lucas_3687.length > 20 || /[\x00-\x1f\x7f]/.test(lucas_3687)) {
			throw new Error('De spelersnaam is ongeldig.')
		}
		return finn_4176('/rest/v1/rpc/yalsify_minigame_owner_tools_get', {
			method: 'POST',
			session: await lucas_3791(),
			body: {
				p_game: eva_7180,
				p_player_name: lucas_3687
			}
		})
	}
	if (tim_4047.action === 'minigame-owner-score-set') {
		const robin_9850 = tim_4047.game
		const anouk_5882 = typeof tim_4047.name === 'string' ? tim_4047.name : ''
		const tim_8121 = Number(tim_4047.score)
		if (!amber_3825.includes(robin_9850)) throw new Error('Kies een geldige minigame.')
		if (
			!anouk_5882.trim() ||
			anouk_5882.length > 20 ||
			/[\x00-\x1f\x7f]/.test(anouk_5882) ||
			!Number.isSafeInteger(tim_8121) ||
			tim_8121 < 0 ||
			tim_8121 > 1000000000 ||
			(robin_9850 === 'memory' && tim_8121 === 0)
		) {
			throw new Error('De score of spelersnaam is ongeldig.')
		}
		return finn_4176('/rest/v1/rpc/yalsify_minigame_owner_score_set', {
			method: 'POST',
			session: await lucas_3791(),
			body: {
				p_game: robin_9850,
				p_player_name: anouk_5882,
				p_score: tim_8121
			}
		})
	}
	if (tim_4047.action === 'minigame-owner-ban-player' || tim_4047.action === 'minigame-owner-unban-player') {
		const stefan_1154 = typeof tim_4047.name === 'string' ? tim_4047.name : ''
		if (!stefan_1154.trim() || stefan_1154.length > 20 || /[\x00-\x1f\x7f]/.test(stefan_1154)) {
			throw new Error('De spelersnaam moet 1 tot 20 geldige tekens bevatten.')
		}
		const stefan_2903 = tim_4047.action === 'minigame-owner-ban-player' ? 'yalsify_minigame_owner_ban_player' : 'yalsify_minigame_owner_unban_player'
		return finn_4176(`/rest/v1/rpc/${stefan_2903}`, {
			method: 'POST',
			session: await lucas_3791(),
			body: {
				p_player_name: stefan_1154
			}
		})
	}
	const anouk_7443 = await lucas_3791()
	if (tim_4047.action === 'role-positions') {
		return finn_4176('/rest/v1/rpc/chat_role_positions', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'profile-get') {
		const bram_7319 = typeof tim_4047.userId === 'string' ? tim_4047.userId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(bram_7319)) {
			throw new Error('Ongeldig chataccount.')
		}
		const roos_6092 = await finn_4176('/rest/v1/rpc/chat_get_public_profile', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_user_id: bram_7319
			}
		})
		if (roos_6092 && typeof roos_6092 === 'object') {
			roos_6092.banner_path = await finn_4176('/rest/v1/rpc/chat_get_public_banner_path', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_user_id: bram_7319
				}
			})
		}
		if (roos_6092 && typeof roos_6092.avatar_path === 'string' && roos_6092.avatar_path) {
			roos_6092.avatar_url = `${ines_9498}/storage/v1/object/public/yalsify-chat-avatars/${roos_6092.avatar_path.split('/').map(encodeURIComponent).join('/')}`
		}
		if (roos_6092 && typeof roos_6092.banner_path === 'string' && roos_6092.banner_path) {
			roos_6092.banner_url = `${ines_9498}/storage/v1/object/public/yalsify-chat-banners/${roos_6092.banner_path.split('/').map(encodeURIComponent).join('/')}`
		}
		return roos_6092
	}
	if (tim_4047.action === 'bot-profile-get') {
		const eva_8538 = typeof tim_4047.botKey === 'string' ? tim_4047.botKey : ''
		const stefan_1118 = await finn_4176('/rest/v1/rpc/chat_get_bot_profile', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_bot_key: eva_8538
			}
		})
		if (stefan_1118 && typeof stefan_1118.avatar_path === 'string' && stefan_1118.avatar_path) {
			stefan_1118.avatar_url = amber_4492('yalsify-chat-avatars', stefan_1118.avatar_path)
		}
		if (stefan_1118 && typeof stefan_1118.banner_path === 'string' && stefan_1118.banner_path) {
			stefan_1118.banner_url = amber_4492('yalsify-chat-banners', stefan_1118.banner_path)
		}
		return stefan_1118
	}
	if (tim_4047.action === 'profile-save') {
		const fleur_1427 = ['system', 'arial', 'georgia', 'verdana', 'trebuchet', 'monospace']
		if (
			typeof tim_4047.status !== 'string' ||
			typeof tim_4047.profileColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.profileColor) ||
			typeof tim_4047.profileBackgroundColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.profileBackgroundColor) ||
			!fleur_1427.includes(tim_4047.fontFamily)
		) {
			throw new Error('Controleer je status, profielkleuren en lettertype.')
		}
		if (tim_4047.status.length > 48) {
			throw new Error('Je status mag maximaal 48 tekens zijn.')
		}
		return finn_4176('/rest/v1/rpc/chat_save_own_public_profile', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_status: tim_4047.status.trim(),
				p_profile_color: tim_4047.profileColor,
				p_profile_background_color: tim_4047.profileBackgroundColor,
				p_font_family: tim_4047.fontFamily
			}
		})
	}
	const victor_8650 = typeof tim_4047.room === 'string' ? tim_4047.room : anouk_6989
	if (
		victor_8650 !== anouk_6989 &&
		victor_8650 !== 'mod' &&
		victor_8650 !== 'counting' &&
		!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(victor_8650)
	) {
		throw new Error('Ongeldige chatruimte.')
	}
	if (tim_4047.action === 'counting-state') {
		return finn_4176('/rest/v1/rpc/chat_counting_state', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'counting-submit') {
		if (!Number.isSafeInteger(tim_4047.number) || tim_4047.number < 1) {
			throw new Error('Vul een geldig positief heel getal in.')
		}
		return finn_4176('/rest/v1/rpc/chat_counting_submit', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_number: tim_4047.number
			}
		})
	}
	if (tim_4047.action === 'guess-number-state') {
		return finn_4176('/rest/v1/rpc/chat_guess_number_state', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'guess-number-submit') {
		if (!Number.isSafeInteger(tim_4047.number) || tim_4047.number < 1 || tim_4047.number > 100) {
			throw new Error('Vul een geldig heel getal van 1 tot 100 in.')
		}
		return finn_4176('/rest/v1/rpc/chat_guess_number_submit', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_number: tim_4047.number
			}
		})
	}
	if (tim_4047.action === 'guess-number-messages') {
		const eli_2285 = await finn_4176('/rest/v1/rpc/chat_guess_number_messages', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
		const lucas_6188 = Array.isArray(eli_2285)
			? eli_2285.reverse().map(seppe_7488 => ({
					...seppe_7488,
					avatar_url:
						typeof seppe_7488.avatar_path === 'string' && seppe_7488.avatar_path ? amber_4492('yalsify-chat-avatars', seppe_7488.avatar_path) : ''
				}))
			: []
		try {
			const yara_8693 = await finn_4176('/rest/v1/rpc/chat_list_pending_blocked_messages', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_room: victor_8650
				}
			})
			if (Array.isArray(yara_8693) && yara_8693.length) {
				yara_8693.forEach(casper_2107 => {
					lucas_6188.push({
						id: `blocked-${casper_2107.id}`,
						blocked_pending: true,
						attempt_id: casper_2107.id,
						room: casper_2107.room,
						nickname: casper_2107.nickname,
						content: casper_2107.content,
						matched_word: casper_2107.matched_word,
						user_id: casper_2107.user_id,
						created_at: casper_2107.created_at
					})
				})
				lucas_6188.sort((sara_6183, sara_9832) => new Date(sara_6183.created_at) - new Date(sara_9832.created_at))
			}
		} catch (zara_6321) {}
		return lucas_6188
	}
	if (tim_4047.action === 'allow-blocked-message') {
		const wout_2380 = Number(tim_4047.attemptId)
		if (!Number.isInteger(wout_2380) || wout_2380 <= 0) {
			throw new Error('Het geblokkeerde bericht kon niet worden bepaald.')
		}
		return finn_4176('/rest/v1/rpc/chat_allow_blocked_message', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_attempt_id: wout_2380
			}
		})
	}
	if (tim_4047.action === 'word-snake-state') {
		return finn_4176('/rest/v1/rpc/chat_word_snake_state', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'word-snake-submit') {
		if (typeof tim_4047.word !== 'string' || !/^\p{L}{2,24}$/u.test(tim_4047.word.trim())) {
			throw new Error('Vul een woord van 2 tot 24 letters in.')
		}
		return finn_4176('/rest/v1/rpc/chat_word_snake_submit', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_word: tim_4047.word.trim()
			}
		})
	}
	if (tim_4047.action === 'word-snake-messages') {
		const koen_5144 = await finn_4176('/rest/v1/rpc/chat_word_snake_messages', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
		return Array.isArray(koen_5144)
			? koen_5144.reverse().map(alex_3350 => ({
					...alex_3350,
					avatar_url: typeof alex_3350.avatar_path === 'string' && alex_3350.avatar_path ? amber_4492('yalsify-chat-avatars', alex_3350.avatar_path) : ''
				}))
			: []
	}
	if (tim_4047.action === 'typing' || tim_4047.action === 'typing-list') {
		return finn_4176(`/rest/v1/rpc/${tim_4047.action === 'typing' ? 'chat_set_typing' : 'chat_get_typing'}`, {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650
			}
		})
	}
	if (tim_4047.action === 'presence-list') {
		return finn_4176('/rest/v1/rpc/chat_list_room_presence', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650
			}
		})
	}
	if (tim_4047.action === 'presence-heartbeat' || tim_4047.action === 'presence-leave') {
		const willem_6485 = typeof tim_4047.connectionId === 'string' ? tim_4047.connectionId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(willem_6485)) {
			throw new Error('Ongeldige chatverbinding.')
		}
		const olivia_4791 = tim_4047.action === 'presence-heartbeat' ? 'chat_update_room_presence' : 'chat_leave_room_presence'
		return finn_4176(`/rest/v1/rpc/${olivia_4791}`, {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650,
				p_connection_id: willem_6485
			}
		})
	}
	if (tim_4047.action === 'validate-nickname') {
		await xander_7465(tim_4047.nickname)
		const maarten_9261 = await finn_4176('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_nickname: tim_4047.nickname.trim(),
				p_room: victor_8650
			}
		})
		if (maarten_9261 !== true) {
			throw new Error('Deze chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		return {
			valid: true
		}
	}
	if (tim_4047.action === 'save-name') {
		const ward_8118 = typeof tim_4047.nickname === 'string' ? tim_4047.nickname.trim() : ''
		await xander_7465(ward_8118)
		const casper_5342 = await finn_4176('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_nickname: ward_8118,
				p_room: victor_8650
			}
		})
		if (casper_5342 !== true) {
			throw new Error('Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		return finn_4176('/rest/v1/rpc/chat_save_own_name', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_nickname: ward_8118
			}
		})
	}
	if (tim_4047.action === 'set-verified-badge') {
		if (typeof tim_4047.enabled !== 'boolean') throw new Error('Ongeldige verified-badge-instelling.')
		return finn_4176('/rest/v1/rpc/chat_set_verified_badge', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_enabled: tim_4047.enabled
			}
		})
	}
	if (tim_4047.action === 'upload-banner') {
		const yannick_1121 = typeof tim_4047.mimeType === 'string' ? tim_4047.mimeType : ''
		const dylan_8216 = lotte_5756(yannick_1121)
		const eva_9329 = typeof tim_4047.dataBase64 === 'string' ? tim_4047.dataBase64 : ''
		if (!dylan_8216) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!eva_9329 || eva_9329.length > 5592405 || !/^[A-Za-z0-9+/]+={0,2}$/.test(eva_9329)) {
			throw new Error('De banner mag maximaal 4 MB groot zijn.')
		}
		let aaron_1637
		try {
			aaron_1637 = atob(eva_9329)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!aaron_1637.length || aaron_1637.length > 4194304) throw new Error('De banner mag maximaal 4 MB groot zijn.')
		const xander_7675 = Uint8Array.from(aaron_1637, robin_3950 => robin_3950.charCodeAt(0))
		emma_2170(xander_7675, yannick_1121)
		const amber_4000 = await finn_4176('/auth/v1/user', {
			session: anouk_7443
		})
		if (typeof amber_4000?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(amber_4000.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const wout_8456 = `${amber_4000.id}/${crypto.randomUUID()}.${dylan_8216}`
		await eva_9787(`/storage/v1/object/yalsify-chat-banners/${wout_8456}`, {
			method: 'POST',
			session: anouk_7443,
			body: new Blob([xander_7675], {
				type: yannick_1121
			}),
			mimeType: yannick_1121
		})
		let roos_4966
		try {
			roos_4966 = await finn_4176('/rest/v1/rpc/chat_set_own_banner', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_object_path: wout_8456
				}
			})
		} catch (victor_7136) {
			try {
				await eva_9787('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [wout_8456]
					})
				})
			} catch (ward_4198) {
				throw new Error(`${victor_7136.message} Upload kon niet worden opgeruimd: ${ward_4198.message}`)
			}
			throw victor_7136
		}
		let quinn_3416 = ''
		if (typeof roos_4966 === 'string' && roos_4966.startsWith(`${amber_4000.id}/`)) {
			try {
				await eva_9787('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [roos_4966]
					})
				})
			} catch (wout_5288) {
				quinn_3416 = `Nieuwe banner is opgeslagen, maar de vorige kon niet worden verwijderd: ${wout_5288.message}`
			}
		}
		return {
			banner_url: `${ines_9498}/storage/v1/object/public/yalsify-chat-banners/${wout_8456}`,
			cleanup_warning: quinn_3416
		}
	}
	if (tim_4047.action === 'delete-banner') {
		const aaron_8872 = await finn_4176('/auth/v1/user', {
			session: anouk_7443
		})
		if (typeof aaron_8872?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aaron_8872.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const ines_5908 = await finn_4176('/rest/v1/rpc/chat_set_own_banner', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_object_path: null
			}
		})
		if (typeof ines_5908 === 'string' && ines_5908.startsWith(`${aaron_8872.id}/`)) {
			try {
				await eva_9787('/storage/v1/object/yalsify-chat-banners', {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [ines_5908]
					})
				})
			} catch {}
		}
		return {
			deleted: true
		}
	}
	if (tim_4047.action === 'upload-avatar') {
		const zoe_5398 = typeof tim_4047.mimeType === 'string' ? tim_4047.mimeType : ''
		const zara_7509 = lotte_5756(zoe_5398)
		const maarten_4184 = typeof tim_4047.dataBase64 === 'string' ? tim_4047.dataBase64 : ''
		if (!zara_7509) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!maarten_4184 || maarten_4184.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(maarten_4184)) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		let jasmine_4023
		try {
			jasmine_4023 = atob(maarten_4184)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!jasmine_4023.length || jasmine_4023.length > 2097152) throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		const olivia_7322 = Uint8Array.from(jasmine_4023, aaron_1281 => aaron_1281.charCodeAt(0))
		emma_2170(olivia_7322, zoe_5398)
		const lisa_7935 = await finn_4176('/auth/v1/user', {
			session: anouk_7443
		})
		if (typeof lisa_7935?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lisa_7935.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const laura_6821 = `${lisa_7935.id}/${crypto.randomUUID()}.${zara_7509}`
		await eva_9787(`/storage/v1/object/yalsify-chat-avatars/${laura_6821}`, {
			method: 'POST',
			session: anouk_7443,
			body: new Blob([olivia_7322], {
				type: zoe_5398
			}),
			mimeType: zoe_5398
		})
		let nina_6180
		try {
			nina_6180 = await finn_4176('/rest/v1/rpc/chat_set_own_avatar', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_object_path: laura_6821
				}
			})
		} catch (bas_7146) {
			try {
				await eva_9787('/storage/v1/object/yalsify-chat-avatars', {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [laura_6821]
					})
				})
			} catch (sofia_3870) {
				throw new Error(`${bas_7146.message} Upload kon niet worden opgeruimd: ${sofia_3870.message}`)
			}
			throw bas_7146
		}
		let sara_6923 = ''
		if (typeof nina_6180 === 'string' && nina_6180.startsWith(`${lisa_7935.id}/`)) {
			try {
				await eva_9787('/storage/v1/object/yalsify-chat-avatars', {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [nina_6180]
					})
				})
			} catch (amber_3594) {
				sara_6923 = `Nieuwe foto is opgeslagen, maar de vorige foto kon niet worden verwijderd: ${amber_3594.message}`
			}
		}
		return {
			image_url: `${ines_9498}/storage/v1/object/public/yalsify-chat-avatars/${laura_6821}`,
			cleanup_warning: sara_6923
		}
	}
	if (tim_4047.action === 'custom-emojis') {
		const jules_3171 = await finn_4176('/rest/v1/rpc/chat_list_custom_emojis', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
		return Array.isArray(jules_3171)
			? jules_3171.map(isa_2308 => ({
					emoji_id: isa_2308.emoji_id,
					name: isa_2308.name,
					image_url: `${ines_9498}/storage/v1/object/public/yalsify-chat-emoji/${encodeURIComponent(isa_2308.object_path)}`
				}))
			: []
	}
	if (tim_4047.action === 'owner-bot-profiles') {
		const pieter_7351 = await finn_4176('/rest/v1/rpc/chat_list_bot_profiles', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
		return Array.isArray(pieter_7351)
			? pieter_7351.map(thomas_1542 => ({
					...thomas_1542,
					avatar_url: thomas_1542.avatar_path ? amber_4492('yalsify-chat-avatars', thomas_1542.avatar_path) : '',
					banner_url: thomas_1542.banner_path ? amber_4492('yalsify-chat-banners', thomas_1542.banner_path) : ''
				}))
			: []
	}
	if (tim_4047.action === 'owner-save-bot-profile') {
		const kevin_7790 = typeof tim_4047.botKey === 'string' ? tim_4047.botKey : ''
		const quinn_7424 = typeof tim_4047.nickname === 'string' ? tim_4047.nickname.trim() : ''
		if (!['system', 'counting'].includes(kevin_7790)) throw new Error('Ongeldig botprofiel.')
		if (!quinn_7424 || quinn_7424.length > 24) throw new Error('Een botnaam moet 1 tot 24 tekens lang zijn.')
		if (typeof tim_4047.clearAvatar !== 'boolean' || typeof tim_4047.clearBanner !== 'boolean') {
			throw new Error('Ongeldige botprofielinstellingen.')
		}
		const aaron_3638 = await finn_4176('/rest/v1/rpc/chat_list_bot_profiles', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
		const isa_5398 = Array.isArray(aaron_3638) ? aaron_3638.find(yannick_5630 => yannick_5630.bot_key === kevin_7790) : null
		if (!isa_5398) throw new Error('Dit botprofiel bestaat niet.')
		const aaron_1535 = await finn_4176('/auth/v1/user', {
			session: anouk_7443
		})
		if (typeof aaron_1535?.id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aaron_1535.id)) {
			throw new Error('Je account kon niet worden gecontroleerd.')
		}
		const laura_8062 = []
		const yannick_3921 = async (stefan_6349, rick_9262, nina_8241, zoe_3133) => {
			if (stefan_6349 == null) return null
			if (!stefan_6349 || typeof stefan_6349.mimeType !== 'string' || typeof stefan_6349.dataBase64 !== 'string') {
				throw new Error(`Ongeldige ${zoe_3133}.`)
			}
			const kevin_8745 = lotte_5756(stefan_6349.mimeType)
			if (!kevin_8745) throw new Error(`Alleen PNG, JPG, GIF en WebP zijn toegestaan voor de ${zoe_3133}.`)
			if (
				!stefan_6349.dataBase64 ||
				stefan_6349.dataBase64.length > Math.ceil((nina_8241 * 4) / 3) + 4 ||
				!/^[A-Za-z0-9+/]+={0,2}$/.test(stefan_6349.dataBase64)
			) {
				throw new Error(`De ${zoe_3133} is te groot of bevat ongeldige data.`)
			}
			let seppe_4596
			try {
				seppe_4596 = atob(stefan_6349.dataBase64)
			} catch {
				throw new Error(`De ${zoe_3133} bevat ongeldige data.`)
			}
			if (!seppe_4596.length || seppe_4596.length > nina_8241) throw new Error(`De ${zoe_3133} is te groot.`)
			const ines_1065 = Uint8Array.from(seppe_4596, fleur_6158 => fleur_6158.charCodeAt(0))
			emma_2170(ines_1065, stefan_6349.mimeType)
			const olivia_8342 = `${aaron_1535.id}/${crypto.randomUUID()}.${kevin_8745}`
			await eva_9787(`/storage/v1/object/${rick_9262}/${olivia_8342}`, {
				method: 'POST',
				session: anouk_7443,
				body: new Blob([ines_1065], {
					type: stefan_6349.mimeType
				}),
				mimeType: stefan_6349.mimeType
			})
			laura_8062.push({
				bucket: rick_9262,
				objectPath: olivia_8342
			})
			return olivia_8342
		}
		const jelle_1640 = async () => {
			const hans_2567 = []
			for (const isa_7653 of laura_8062) {
				try {
					await eva_9787(`/storage/v1/object/${isa_7653.bucket}`, {
						method: 'DELETE',
						session: anouk_7443,
						body: JSON.stringify({
							prefixes: [isa_7653.objectPath]
						})
					})
				} catch (niels_2162) {
					hans_2567.push(niels_2162.message)
				}
			}
			return hans_2567
		}
		let yvonne_5779 = tim_4047.clearAvatar ? null : isa_5398.avatar_path
		let zara_4178 = tim_4047.clearBanner ? null : isa_5398.banner_path
		try {
			const koen_1237 = await yannick_3921(tim_4047.avatar, 'yalsify-chat-avatars', 2097152, 'profielfoto')
			const lucas_4089 = await yannick_3921(tim_4047.banner, 'yalsify-chat-banners', 4194304, 'banner')
			if (koen_1237) yvonne_5779 = koen_1237
			if (lucas_4089) zara_4178 = lucas_4089
		} catch (max_6277) {
			const stefan_5823 = await jelle_1640()
			if (stefan_5823.length) throw new Error(`${max_6277.message} Upload opruimen mislukt: ${stefan_5823.join('; ')}`)
			throw max_6277
		}
		let anouk_4596
		try {
			anouk_4596 = await finn_4176('/rest/v1/rpc/chat_save_bot_profile', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_bot_key: kevin_7790,
					p_nickname: quinn_7424,
					p_avatar_path: yvonne_5779,
					p_banner_path: zara_4178
				}
			})
		} catch (anouk_4129) {
			const seppe_8895 = await jelle_1640()
			if (seppe_8895.length) throw new Error(`${anouk_4129.message} Upload opruimen mislukt: ${seppe_8895.join('; ')}`)
			throw anouk_4129
		}
		const jasmine_8196 = []
		for (const [anouk_2741, rick_6645, ben_5653] of [
			['yalsify-chat-avatars', anouk_4596?.previous_avatar_path, yvonne_5779],
			['yalsify-chat-banners', anouk_4596?.previous_banner_path, zara_4178]
		]) {
			if (typeof rick_6645 !== 'string' || rick_6645 === ben_5653 || !rick_6645.startsWith(`${aaron_1535.id}/`)) continue
			try {
				await eva_9787(`/storage/v1/object/${anouk_2741}`, {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [rick_6645]
					})
				})
			} catch (tim_9145) {
				jasmine_8196.push(tim_9145.message)
			}
		}
		return {
			nickname: quinn_7424,
			avatar_url: yvonne_5779 ? amber_4492('yalsify-chat-avatars', yvonne_5779) : '',
			banner_url: zara_4178 ? amber_4492('yalsify-chat-banners', zara_4178) : '',
			cleanup_warning: jasmine_8196.length ? `Botprofiel opgeslagen, maar oude afbeeldingen konden niet worden verwijderd: ${jasmine_8196.join('; ')}` : ''
		}
	}
	if (tim_4047.action === 'owner-upload-emoji') {
		const victor_2199 = typeof tim_4047.name === 'string' ? tim_4047.name.trim().toLowerCase() : ''
		const dylan_8341 = typeof tim_4047.mimeType === 'string' ? tim_4047.mimeType : ''
		const yara_1409 = lotte_5756(dylan_8341)
		const ward_8388 = typeof tim_4047.dataBase64 === 'string' ? tim_4047.dataBase64 : ''
		if (!/^[a-z0-9_]{2,24}$/.test(victor_2199)) {
			throw new Error('De emojinaam moet 2 tot 24 letters, cijfers of underscores bevatten.')
		}
		if (!yara_1409) throw new Error('Alleen PNG, JPG, GIF en WebP zijn toegestaan.')
		if (!ward_8388 || ward_8388.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(ward_8388)) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		let xander_4555
		try {
			xander_4555 = atob(ward_8388)
		} catch {
			throw new Error('De afbeelding bevat ongeldige data.')
		}
		if (!xander_4555.length || xander_4555.length > 2097152) {
			throw new Error('De afbeelding mag maximaal 2 MB groot zijn.')
		}
		const yannick_4680 = Uint8Array.from(xander_4555, nina_8797 => nina_8797.charCodeAt(0))
		emma_2170(yannick_4680, dylan_8341)
		const yara_5279 = `${crypto.randomUUID()}.${yara_1409}`
		const finn_2397 = new Blob([yannick_4680], {
			type: dylan_8341
		})
		await eva_9787(`/storage/v1/object/yalsify-chat-emoji/${yara_5279}`, {
			method: 'POST',
			session: anouk_7443,
			body: finn_2397,
			mimeType: dylan_8341
		})
		try {
			const olivia_1376 = await finn_4176('/rest/v1/rpc/chat_add_custom_emoji', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_name: victor_2199,
					p_object_path: yara_5279,
					p_mime_type: dylan_8341
				}
			})
			return {
				emoji_id: olivia_1376,
				name: victor_2199,
				image_url: `${ines_9498}/storage/v1/object/public/yalsify-chat-emoji/${yara_5279}`
			}
		} catch (willem_5210) {
			try {
				await eva_9787('/storage/v1/object/yalsify-chat-emoji', {
					method: 'DELETE',
					session: anouk_7443,
					body: JSON.stringify({
						prefixes: [yara_5279]
					})
				})
			} catch (casper_4988) {
				throw new Error(`${willem_5210.message} Upload kon niet worden opgeruimd: ${casper_4988.message}`)
			}
			throw willem_5210
		}
	}
	if (tim_4047.action === 'badge-visibility') {
		return finn_4176('/rest/v1/rpc/chat_get_badge_visibility', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'set-badge-visibility') {
		if (typeof tim_4047.hidden !== 'boolean') throw new Error('Ongeldige badge-instelling.')
		return finn_4176('/rest/v1/rpc/chat_set_badge_visibility', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_hidden: tim_4047.hidden
			}
		})
	}
	if (tim_4047.action === 'owner-users') {
		return finn_4176('/rest/v1/rpc/chat_list_users', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'manage-user-name') {
		const casper_2082 = typeof tim_4047.userId === 'string' ? tim_4047.userId : ''
		const maya_2588 = typeof tim_4047.nickname === 'string' ? tim_4047.nickname.trim() : null
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(casper_2082)) {
			throw new Error('Ongeldig gebruikersaccount.')
		}
		if (tim_4047.nickname !== null && typeof tim_4047.nickname !== 'string') {
			throw new Error('Ongeldige chatnaam.')
		}
		if (maya_2588 !== null && (!maya_2588 || maya_2588.length > 24)) {
			throw new Error('Een chatnaam moet 1 tot 24 tekens lang zijn.')
		}
		if (typeof tim_4047.canChangeName !== 'boolean') {
			throw new Error('Kies of de gebruiker de naam zelf mag wijzigen.')
		}
		return finn_4176('/rest/v1/rpc/chat_manage_user_name', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_user_id: casper_2082,
				p_nickname: maya_2588,
				p_can_change_name: tim_4047.canChangeName
			}
		})
	}
	if (tim_4047.action === 'owner-set-profile-permissions') {
		const mila_6159 = typeof tim_4047.userId === 'string' ? tim_4047.userId : ''
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(mila_6159) ||
			typeof tim_4047.canSetStatus !== 'boolean' ||
			typeof tim_4047.canSetAvatar !== 'boolean'
		) {
			throw new Error('Kies geldige profielrechten voor een chataccount.')
		}
		return finn_4176('/rest/v1/rpc/chat_manage_user_profile_permissions', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_user_id: mila_6159,
				p_can_set_status: tim_4047.canSetStatus,
				p_can_set_avatar: tim_4047.canSetAvatar
			}
		})
	}
	if (tim_4047.action === 'owner-list-whitelisted-words') {
		return finn_4176('/rest/v1/rpc/chat_list_whitelisted_words', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-add-whitelisted-word' || tim_4047.action === 'owner-remove-whitelisted-word') {
		const emma_5053 = typeof tim_4047.word === 'string' ? tim_4047.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(emma_5053)) {
			throw new Error('Gebruik alleen letters en cijfers (1 tot 80 tekens).')
		}
		return finn_4176(`/rest/v1/rpc/${tim_4047.action === 'owner-add-whitelisted-word' ? 'chat_add_whitelisted_word' : 'chat_remove_whitelisted_word'}`, {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_word: emma_5053
			}
		})
	}
	if (tim_4047.action === 'owner-day-overview') {
		const stefan_6745 = typeof tim_4047.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(tim_4047.day) ? tim_4047.day : null
		return finn_4176('/rest/v1/rpc/chat_day_overview', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_day: stefan_6745
			}
		})
	}
	if (tim_4047.action === 'owner-list-blocked-words') {
		return finn_4176('/rest/v1/rpc/chat_list_blocked_words', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-add-blocked-word') {
		const nina_4776 = typeof tim_4047.word === 'string' ? tim_4047.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(nina_4776)) {
			throw new Error('Gebruik alleen letters en cijfers (1 tot 80 tekens).')
		}
		return finn_4176('/rest/v1/rpc/chat_add_blocked_word', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_word: nina_4776
			}
		})
	}
	if (tim_4047.action === 'owner-remove-blocked-word') {
		const yara_1038 = typeof tim_4047.word === 'string' ? tim_4047.word.trim().toLowerCase() : ''
		if (!/^[a-z0-9]{1,80}$/.test(yara_1038)) {
			throw new Error('Ongeldig filterwoord.')
		}
		return finn_4176('/rest/v1/rpc/chat_remove_blocked_word', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_word: yara_1038
			}
		})
	}
	if (tim_4047.action === 'approve-blocked-name') {
		const mila_2438 = Number(tim_4047.attemptId)
		if (!Number.isSafeInteger(mila_2438) || mila_2438 < 1) {
			throw new Error('Ongeldige naam-melding.')
		}
		return finn_4176('/rest/v1/rpc/chat_approve_blocked_name', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_attempt_id: mila_2438
			}
		})
	}
	if (tim_4047.action === 'owner-set-role') {
		const rick_4021 = typeof tim_4047.userId === 'string' ? tim_4047.userId : ''
		const leon_9372 = typeof tim_4047.role === 'string' ? tim_4047.role : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rick_4021)) {
			throw new Error('Ongeldig gebruikersaccount.')
		}
		if (!['member', 'moderator', 'admin'].includes(leon_9372)) {
			throw new Error('Ongeldige rol.')
		}
		return finn_4176('/rest/v1/rpc/chat_set_user_role', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_user_id: rick_4021,
				p_role: leon_9372
			}
		})
	}
	if (tim_4047.action === 'set-badge-role') {
		const xander_6293 = typeof tim_4047.role === 'string' ? tim_4047.role : ''
		if (!['owner', 'admin', 'moderator'].includes(xander_6293) && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(xander_6293)) {
			throw new Error('Ongeldige rolbadge.')
		}
		return finn_4176('/rest/v1/rpc/chat_set_badge_role', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_role: xander_6293
			}
		})
	}
	if (tim_4047.action === 'owner-set-role-order') {
		const luna_7345 = Array.isArray(tim_4047.roleIds) ? tim_4047.roleIds : []
		if (!luna_7345.length || luna_7345.some(leon_3139 => !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(leon_3139)))) {
			throw new Error('Ongeldige rolvolgorde.')
		}
		return finn_4176('/rest/v1/rpc/chat_set_role_order', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_role_ids: luna_7345
			}
		})
	}
	if (tim_4047.action === 'owner-custom-roles') {
		return finn_4176('/rest/v1/rpc/chat_list_custom_roles', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-staff-badges') {
		return finn_4176('/rest/v1/rpc/chat_staff_badge_get', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-save-staff-badge') {
		const katie_8160 = typeof tim_4047.badgeLabel === 'string' ? tim_4047.badgeLabel.trim() : ''
		if (
			!['admin', 'moderator'].includes(tim_4047.role) ||
			!katie_8160 ||
			katie_8160.length > 16 ||
			typeof tim_4047.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.badgeColor) ||
			typeof tim_4047.badgeColor2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.badgeColor2) ||
			!['solid', 'gradient', 'rainbow'].includes(tim_4047.badgeEffect)
		) {
			throw new Error('Ongeldige badge-instellingen.')
		}
		return finn_4176('/rest/v1/rpc/chat_staff_badge_save', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_role: tim_4047.role,
				p_badge_label: katie_8160,
				p_badge_color: tim_4047.badgeColor,
				p_badge_color_2: tim_4047.badgeColor2,
				p_badge_effect: tim_4047.badgeEffect
			}
		})
	}
	if (tim_4047.action === 'owner-role-badge') {
		return finn_4176('/rest/v1/rpc/chat_owner_role_badge_get', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-save-role-badge') {
		const sofia_1387 = typeof tim_4047.badgeLabel === 'string' ? tim_4047.badgeLabel.trim() : ''
		const yannick_9791 = typeof tim_4047.badgeEmoji === 'string' ? tim_4047.badgeEmoji : ''
		if (
			!sofia_1387 ||
			sofia_1387.length > 16 ||
			(yannick_9791 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yannick_9791)) ||
			typeof tim_4047.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.badgeColor) ||
			typeof tim_4047.badgeColor2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.badgeColor2) ||
			!['solid', 'gradient', 'rainbow'].includes(tim_4047.badgeEffect)
		) {
			throw new Error('Ongeldige Owner-badge-instellingen.')
		}
		return finn_4176('/rest/v1/rpc/chat_owner_role_badge_save', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_badge_label: sofia_1387,
				p_badge_color: tim_4047.badgeColor,
				p_badge_color_2: tim_4047.badgeColor2,
				p_badge_effect: tim_4047.badgeEffect,
				p_badge_emoji: yannick_9791 || null
			}
		})
	}
	if (tim_4047.action === 'owner-role-users') {
		return finn_4176('/rest/v1/rpc/chat_list_role_users', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-rooms') {
		return finn_4176('/rest/v1/rpc/chat_list_owner_rooms', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'owner-create-room') {
		const eva_3789 = typeof tim_4047.roleId === 'string' ? tim_4047.roleId : ''
		const zara_4499 = typeof tim_4047.name === 'string' ? tim_4047.name.trim() : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(eva_3789) || !zara_4499 || zara_4499.length > 40) {
			throw new Error('Vul een geldige ruimtenaam en rol in.')
		}
		return finn_4176('/rest/v1/rpc/chat_create_role_room', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_name: zara_4499,
				p_role_id: eva_3789
			}
		})
	}
	if (tim_4047.action === 'owner-delete-room') {
		const emma_2734 = typeof tim_4047.roomId === 'string' ? tim_4047.roomId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(emma_2734)) {
			throw new Error('Ongeldige chatruimte.')
		}
		return finn_4176('/rest/v1/rpc/chat_delete_role_room', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room_id: emma_2734
			}
		})
	}
	if (tim_4047.action === 'owner-set-user-custom-roles') {
		const bas_2122 = typeof tim_4047.userId === 'string' ? tim_4047.userId : ''
		const bas_1116 = tim_4047.roleIds
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(bas_2122) ||
			!Array.isArray(bas_1116) ||
			bas_1116.some(jelle_2482 => typeof jelle_2482 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jelle_2482))
		) {
			throw new Error('Ongeldige roltoewijzing.')
		}
		return finn_4176('/rest/v1/rpc/chat_set_user_custom_roles', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_user_id: bas_2122,
				p_role_ids: bas_1116
			}
		})
	}
	if (tim_4047.action === 'owner-save-custom-role') {
		const aaron_5710 = tim_4047.roleId === null ? null : typeof tim_4047.roleId === 'string' ? tim_4047.roleId : ''
		if (aaron_5710 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(aaron_5710)) {
			throw new Error('Ongeldige rol.')
		}
		const lisa_4137 = typeof tim_4047.name === 'string' ? tim_4047.name.trim() : ''
		const yara_3176 = typeof tim_4047.badgeLabel === 'string' ? tim_4047.badgeLabel.trim() : ''
		if (
			!lisa_4137 ||
			lisa_4137.length > 32 ||
			!yara_3176 ||
			yara_3176.length > 16 ||
			typeof tim_4047.badgeColor !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.badgeColor) ||
			!tim_4047.permissions ||
			typeof tim_4047.permissions !== 'object' ||
			Array.isArray(tim_4047.permissions)
		) {
			throw new Error('Vul de rolinstellingen volledig in.')
		}
		const yannick_6001 = [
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
			typeof tim_4047.permissions.badge_emoji !== 'string' ||
			(tim_4047.permissions.badge_emoji.length > 8 &&
				!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tim_4047.permissions.badge_emoji)) ||
			!['solid', 'gradient', 'rainbow'].includes(tim_4047.permissions.badge_effect) ||
			typeof tim_4047.permissions.badge_color_2 !== 'string' ||
			!/^#[0-9a-f]{6}$/i.test(tim_4047.permissions.badge_color_2)
		) {
			throw new Error('Ongeldige badge-instellingen.')
		}
		const bas_2956 = {}
		for (const laura_7924 of yannick_6001) {
			if (['badge_emoji', 'badge_effect', 'badge_color_2'].includes(laura_7924)) {
				bas_2956[laura_7924] = tim_4047.permissions[laura_7924]
			} else {
				if (typeof tim_4047.permissions[laura_7924] !== 'boolean') throw new Error('Ongeldige rolmachtiging.')
				bas_2956[laura_7924] = tim_4047.permissions[laura_7924]
			}
		}
		return finn_4176('/rest/v1/rpc/chat_save_custom_role', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_role_id: aaron_5710,
				p_name: lisa_4137,
				p_badge_label: yara_3176,
				p_badge_color: tim_4047.badgeColor,
				p_permissions: bas_2956
			}
		})
	}
	if (tim_4047.action === 'owner-set-custom-role-users') {
		const isa_1536 = typeof tim_4047.roleId === 'string' ? tim_4047.roleId : ''
		const lucas_9547 = tim_4047.userIds
		if (
			!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(isa_1536) ||
			!Array.isArray(lucas_9547) ||
			lucas_9547.some(eli_6898 => typeof eli_6898 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(eli_6898))
		) {
			throw new Error('Ongeldige roltoewijzing.')
		}
		return finn_4176('/rest/v1/rpc/chat_set_custom_role_users', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_role_id: isa_1536,
				p_user_ids: lucas_9547
			}
		})
	}
	if (tim_4047.action === 'owner-delete-custom-role') {
		const lars_5175 = typeof tim_4047.roleId === 'string' ? tim_4047.roleId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lars_5175)) {
			throw new Error('Ongeldige rol.')
		}
		return finn_4176('/rest/v1/rpc/chat_delete_custom_role', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_role_id: lars_5175
			}
		})
	}
	if (tim_4047.action === 'list') {
		const niels_8151 = await finn_4176('/rest/v1/rpc/chat_list_messages', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650
			}
		})
		return Array.isArray(niels_8151)
			? niels_8151.reverse().map(willem_1928 => ({
					...willem_1928,
					avatar_url:
						typeof willem_1928.avatar_path === 'string' && willem_1928.avatar_path ? amber_4492('yalsify-chat-avatars', willem_1928.avatar_path) : ''
				}))
			: []
	}
	if (tim_4047.action === 'report-message') {
		const casper_1853 = typeof tim_4047.messageId === 'string' ? tim_4047.messageId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(casper_1853)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return finn_4176('/rest/v1/rpc/chat_report_message', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_message_id: casper_1853
			}
		})
	}
	if (tim_4047.action === 'send') {
		const mila_4216 = typeof tim_4047.nickname === 'string' ? tim_4047.nickname.trim() : ''
		const daan_9304 = typeof tim_4047.content === 'string' ? tim_4047.content.trim() : ''
		const sam_4231 = tim_4047.replyToMessageId == null ? null : tim_4047.replyToMessageId
		if (sam_4231 !== null && (typeof sam_4231 !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sam_4231))) {
			throw new Error('Het bericht waarop je wilt antwoorden is ongeldig.')
		}
		await xander_7465(mila_4216)
		if (!daan_9304 || daan_9304.length > 1000) throw new Error('Een bericht moet 1 tot 1000 tekens lang zijn.')
		const stijn_8794 = finn_4176('/rest/v1/rpc/chat_validate_nickname', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_nickname: mila_4216,
				p_room: victor_8650
			}
		})
		const victor_1910 = finn_4176('/rest/v1/rpc/chat_precheck_message', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650,
				p_nickname: mila_4216,
				p_content: daan_9304,
				p_reply_to_message_id: sam_4231,
				p_record: true
			}
		}).catch(jelle_8252 => {
			if (jelle_8252.status !== 404 && jelle_8252.status !== 400) throw jelle_8252
			return null
		})
		const ward_4276 = await stijn_8794
		if (ward_4276 !== true) {
			victor_1910.catch(() => {})
			throw new Error('Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.')
		}
		const pieter_8918 = await victor_1910
		if (typeof pieter_8918 === 'string' && pieter_8918) {
			throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan. Alleen moderators zien dit bericht.' + '|woord=' + pieter_8918)
		}
		const daan_5141 = await finn_4176(`/rest/v1/rpc/${sam_4231 ? 'chat_send_message_with_reply' : 'chat_send_message'}`, {
			method: 'POST',
			session: anouk_7443,
			body: sam_4231
				? {
						p_room: victor_8650,
						p_nickname: mila_4216,
						p_content: daan_9304,
						p_reply_to_message_id: sam_4231
					}
				: {
						p_room: victor_8650,
						p_nickname: mila_4216,
						p_content: daan_9304
					}
		})
		if (daan_5141 === null) {
			try {
				await finn_4176('/rest/v1/rpc/chat_save_blocked_message', {
					method: 'POST',
					session: anouk_7443,
					body: {
						p_room: victor_8650,
						p_content: daan_9304,
						p_reply_to_message_id: sam_4231
					}
				})
			} catch (alex_8984) {}
			throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan. Alleen moderators zien dit bericht.')
		}
		return {
			sent: true
		}
	}
	if (tim_4047.action === 'react') {
		const maya_3198 = typeof tim_4047.messageId === 'string' ? tim_4047.messageId : ''
		const roos_7707 = typeof tim_4047.emoji === 'string' ? tim_4047.emoji : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(maya_3198)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return finn_4176('/rest/v1/rpc/chat_toggle_message_reaction', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_message_id: maya_3198,
				p_emoji: roos_7707
			}
		})
	}
	if (tim_4047.action === 'pinned-list') {
		return finn_4176('/rest/v1/rpc/chat_list_pinned_messages', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650
			}
		})
	}
	if (tim_4047.action === 'pin-message') {
		const lotte_1804 = typeof tim_4047.messageId === 'string' ? tim_4047.messageId : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lotte_1804) || typeof tim_4047.pinned !== 'boolean') {
			throw new Error('Ongeldig vastgemaakt bericht.')
		}
		return finn_4176('/rest/v1/rpc/chat_set_message_pin', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_message_id: lotte_1804,
				p_pinned: tim_4047.pinned
			}
		})
	}
	if (tim_4047.action === 'word-alerts') {
		return finn_4176('/rest/v1/rpc/chat_list_blocked_word_attempts', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'delete') {
		if (typeof tim_4047.messageId !== 'string' || !tim_4047.messageId) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		return finn_4176('/rest/v1/rpc/chat_delete_message', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_message_id: tim_4047.messageId
			}
		})
	}
	if (tim_4047.action === 'edit') {
		const casper_4802 = typeof tim_4047.messageId === 'string' ? tim_4047.messageId : ''
		const ruben_7447 = typeof tim_4047.content === 'string' ? tim_4047.content.trim() : ''
		if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(casper_4802)) {
			throw new Error('Het bericht kon niet worden bepaald.')
		}
		if (!ruben_7447 || ruben_7447.length > 1000) throw new Error('Een bericht moet 1 tot 1000 tekens lang zijn.')
		let laura_5636 = null
		try {
			laura_5636 = await finn_4176('/rest/v1/rpc/chat_precheck_message', {
				method: 'POST',
				session: anouk_7443,
				body: {
					p_room: 'algemeen',
					p_nickname: '',
					p_content: ruben_7447,
					p_record: false
				}
			})
		} catch (seppe_4617) {
			if (seppe_4617.status !== 404 && seppe_4617.status !== 400) throw seppe_4617
		}
		if (typeof laura_5636 === 'string' && laura_5636) {
			throw new Error('Bewerken geblokkeerd: het bevat een woord dat niet is toegestaan.')
		}
		const eli_2642 = await finn_4176('/rest/v1/rpc/chat_edit_own_message', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_message_id: casper_4802,
				p_content: ruben_7447
			}
		})
		if (eli_2642 !== true) {
			throw new Error('Bewerken geblokkeerd: het bevat een woord dat niet is toegestaan.')
		}
		return {
			edited: true
		}
	}
	if (tim_4047.action === 'ban' || tim_4047.action === 'mute' || tim_4047.action === 'unban' || tim_4047.action === 'unmute') {
		const jules_4591 = typeof tim_4047.userId === 'string' ? tim_4047.userId : ''
		if (!jules_4591) throw new Error('De chatgebruiker kon niet worden bepaald.')
		if (tim_4047.action === 'mute' && (!Number.isInteger(tim_4047.minutes) || tim_4047.minutes < 1 || tim_4047.minutes > 10080)) {
			throw new Error('Een demping moet 1 minuut tot 7 dagen duren.')
		}
		if (tim_4047.action === 'mute' || tim_4047.action === 'ban') {
			if (typeof tim_4047.reason !== 'string' || !tim_4047.reason.trim() || tim_4047.reason.trim().length > 500) {
				throw new Error('Een reden van 1 tot 500 tekens is verplicht.')
			}
		}
		const isa_4490 = {
			ban: [
				'chat_ban_user',
				{
					p_user_id: jules_4591,
					p_reason: tim_4047.reason
				}
			],
			mute: [
				'chat_mute_user',
				{
					p_user_id: jules_4591,
					p_minutes: tim_4047.minutes,
					p_reason: tim_4047.reason
				}
			],
			unban: [
				'chat_unban_user',
				{
					p_user_id: jules_4591
				}
			],
			unmute: [
				'chat_unmute_user',
				{
					p_user_id: jules_4591
				}
			]
		}[tim_4047.action]
		return finn_4176(`/rest/v1/rpc/${isa_4490[0]}`, {
			method: 'POST',
			session: anouk_7443,
			body: isa_4490[1]
		})
	}
	if (tim_4047.action === 'save-chat-rules') {
		if (typeof tim_4047.rules !== 'string') throw new Error('De chatregels ontbreken.')
		return finn_4176('/rest/v1/rpc/chat_save_rules', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_rules: tim_4047.rules
			}
		})
	}
	if (tim_4047.action === 'bans') {
		return finn_4176('/rest/v1/rpc/chat_list_bans', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'muted-users') {
		return finn_4176('/rest/v1/rpc/chat_list_mutes', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'logs') {
		return finn_4176('/rest/v1/rpc/chat_list_moderation_logs', {
			method: 'POST',
			session: anouk_7443,
			body: {}
		})
	}
	if (tim_4047.action === 'room-settings') {
		return finn_4176('/rest/v1/rpc/chat_get_room_settings', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650
			}
		})
	}
	if (tim_4047.action === 'bot-command') {
		const sofia_8079 = typeof tim_4047.command === 'string' ? tim_4047.command.trim().toLowerCase() : ''
		const nina_9519 = typeof tim_4047.args === 'string' ? tim_4047.args.trim() : ''
		const eli_8005 = ['mute', 'unmute', 'ban', 'unban', 'warn', 'kick', 'slow', 'slowoff', 'clear', 'help']
		if (!sofia_8079 || !eli_8005.includes(sofia_8079)) {
			throw new Error(`Onbekend commando: /${sofia_8079}. Beschikbare commando's: ${eli_8005.map(laura_9781 => '/' + laura_9781).join(', ')}`)
		}
		return finn_4176('/rest/v1/rpc/chat_bot_command', {
			method: 'POST',
			session: anouk_7443,
			body: {
				p_room: victor_8650,
				p_command: sofia_8079,
				p_args: nina_9519
			}
		})
	}
	throw new Error('Onbekende chatbewerking.')
}
chrome.runtime.onMessage.addListener((yara_1743, ines_4584, ben_4476) => {
	if (yara_1743?.target !== 'yalsify-chat') return
	let daan_7546
	try {
		daan_7546 = new URL(ines_4584.url)
	} catch {
		ben_4476({
			error: 'Chat is alleen beschikbaar op Smartschool.'
		})
		return
	}
	if (daan_7546.protocol !== 'https:' || (daan_7546.hostname !== 'smartschool.be' && !daan_7546.hostname.endsWith('.smartschool.be'))) {
		ben_4476({
			error: 'Chat is alleen beschikbaar op Smartschool.'
		})
		return
	}
	tim_9558(yara_1743)
		.then(luna_4312 =>
			ben_4476({
				data: luna_4312
			})
		)
		.catch(dylan_9263 =>
			ben_4476({
				error: dylan_9263.message || 'Chatverzoek mislukt.'
			})
		)
	return true
})
