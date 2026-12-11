'use strict'
;(() => {
	const wout_8609 = 'https://ckyesuxrwsavqmqverdb.supabase.co'
	const milo_9124 = 'sb_publishable_SoLVNu7qu-GFqpb1GdePTg_P5xUR0-Z'
	const wout_7081 = 'yalsify_web_chat_session'
	const victor_8044 = 'algemeen'
	const stefan_2579 = 'Behandel anderen met respect. Deel geen persoonlijke gegevens en plaats geen ongepaste inhoud.'
	const eva_9519 = ['web-chat-auth', 'web-chat-name', 'web-chat-rules-gate', 'web-chat-room']
	let ines_6264 = ''
	let eli_5478 = ''
	let ines_2368 = false
	let victor_9626 = false
	let laura_5278 = 0
	let anouk_2153 = null
	let ines_7879 = null
	let willem_4214 = false
	let isa_6365 = ''
	function pieter_1811(maarten_4387) {
		return document.getElementById(maarten_4387)
	}
	function seppe_5375(stijn_6512, eli_8893, thomas_5288 = false) {
		const ines_3477 = pieter_1811(stijn_6512)
		if (!ines_3477) return
		ines_3477.textContent = eli_8893
		ines_3477.classList.toggle('error', thomas_5288)
	}
	function vera_9437(casper_8271) {
		eva_9519.forEach(willem_4229 => {
			pieter_1811(willem_4229).hidden = willem_4229 !== casper_8271
		})
	}
	async function stefan_8947(finn_6989, {method: bram_9383 = 'GET', token: robin_3479, body: pieter_4312} = {}) {
		const roos_6268 = {
			apikey: milo_9124,
			'Content-Type': 'application/json'
		}
		if (robin_3479) roos_6268.Authorization = `Bearer ${robin_3479}`
		const max_1005 = await fetch(`${wout_8609}${finn_6989}`, {
			method: bram_9383,
			headers: roos_6268,
			body: pieter_4312 === undefined ? undefined : JSON.stringify(pieter_4312)
		})
		const tessa_2261 = await max_1005.text()
		let pieter_3698 = null
		if (tessa_2261) {
			try {
				pieter_3698 = JSON.parse(tessa_2261)
			} catch {
				throw new Error('De chatserver gaf een ongeldig antwoord.')
			}
		}
		if (!max_1005.ok) {
			const roos_7022 = new Error(
				pieter_3698?.msg || pieter_3698?.message || pieter_3698?.error_description || pieter_3698?.error || `Chatserverfout (${max_1005.status}).`
			)
			roos_7022.status = max_1005.status
			throw roos_7022
		}
		return pieter_3698
	}
	function kevin_6678(jelle_8748) {
		sessionStorage.setItem(wout_7081, JSON.stringify(jelle_8748))
	}
	function lucas_3210() {
		try {
			const hans_2528 = JSON.parse(sessionStorage.getItem(wout_7081) || 'null')
			return hans_2528?.access_token && hans_2528?.refresh_token ? hans_2528 : null
		} catch {
			sessionStorage.removeItem(wout_7081)
			return null
		}
	}
	async function zara_6776() {
		const rick_3668 = lucas_3210()
		if (!rick_3668) return null
		if (Number(rick_3668.expires_at) > Math.floor(Date.now() / 1000) + 60) return rick_3668
		try {
			const laura_4974 = await stefan_8947('/auth/v1/token?grant_type=refresh_token', {
				method: 'POST',
				body: {
					refresh_token: rick_3668.refresh_token
				}
			})
			if (!laura_4974?.access_token || !laura_4974?.refresh_token) throw new Error('De chatsessie kon niet worden vernieuwd.')
			const ben_4717 = {
				access_token: laura_4974.access_token,
				refresh_token: laura_4974.refresh_token,
				expires_at: Math.floor(Date.now() / 1000) + Number(laura_4974.expires_in || 3600)
			}
			kevin_6678(ben_4717)
			return ben_4717
		} catch (max_9558) {
			if (max_9558.status !== 400 && max_9558.status !== 401) throw max_9558
			sessionStorage.removeItem(wout_7081)
			return null
		}
	}
	async function emma_9058(leon_7617, ruben_3535, zoe_2238 = {}) {
		return stefan_8947(`/rest/v1/rpc/${leon_7617}`, {
			method: 'POST',
			token: ruben_3535.access_token,
			body: zoe_2238
		})
	}
	function emma_2459() {
		const maarten_9671 = new URLSearchParams(location.hash.slice(1))
		const sofia_9005 = maarten_9671.get('access_token')
		const mila_1607 = maarten_9671.get('refresh_token')
		const aaron_2488 = maarten_9671.get('error_description') || maarten_9671.get('error')
		if (!sofia_9005 && !aaron_2488) return
		if (aaron_2488) isa_6365 = aaron_2488
		if (sofia_9005 && mila_1607) {
			kevin_6678({
				access_token: sofia_9005,
				refresh_token: mila_1607,
				expires_at: Math.floor(Date.now() / 1000) + Number(maarten_9671.get('expires_in') || 3600)
			})
		} else if (!aaron_2488) {
			isa_6365 = 'De aanmelding gaf geen geldige chatsessie terug.'
		}
		history.replaceState(null, '', `${location.pathname}#luna_9500`)
	}
	function sam_4171(max_5843) {
		if (location.protocol !== 'https:') {
			seppe_5375('web-chat-auth-status', 'Aanmelden werkt zodra de site via HTTPS is gepubliceerd.', true)
			return
		}
		const hans_9175 = `${location.origin}${location.pathname}`
		const mila_4577 = new URL(`${wout_8609}/auth/v1/authorize`)
		mila_4577.searchParams.set('provider', max_5843)
		mila_4577.searchParams.set('redirect_to', hans_9175)
		mila_4577.searchParams.set('flow_type', 'implicit')
		location.assign(mila_4577.toString())
	}
	function quinn_9783() {
		if (ines_7879) window.clearInterval(ines_7879)
		if (anouk_2153) window.clearInterval(anouk_2153)
		ines_7879 = null
		anouk_2153 = null
	}
	function maarten_3039() {
		vera_9437('web-chat-rules-gate')
		pieter_1811('web-chat-rules').textContent = eli_5478.trim() || stefan_2579
		const lisa_3390 = pieter_1811('web-chat-rules-accept')
		lisa_3390.disabled = true
		laura_5278 = Date.now()
		const tim_9319 = () => {
			const zoe_8464 = Math.max(0, Math.ceil((laura_5278 + 5000 - Date.now()) / 1000))
			if (zoe_8464 > 0) {
				seppe_5375('web-chat-rules-status', `Je kunt de regels over ${zoe_8464} seconden accepteren.`)
				return
			}
			lisa_3390.disabled = false
			seppe_5375('web-chat-rules-status', 'Je kunt nu accepteren en deelnemen.')
			window.clearInterval(anouk_2153)
			anouk_2153 = null
		}
		tim_9319()
		anouk_2153 = window.setInterval(tim_9319, 200)
	}
	function ward_5168(willem_6598) {
		if (typeof willem_6598 !== 'string' || !willem_6598) return ''
		return `${wout_8609}/storage/v1/object/public/yalsify-chat-avatars/${willem_6598.split('/').map(encodeURIComponent).join('/')}`
	}
	function ward_1566(lars_7926) {
		const lotte_3672 = pieter_1811('web-chat-messages')
		const ward_7828 = lotte_3672.scrollHeight - lotte_3672.scrollTop - lotte_3672.clientHeight < 90
		lotte_3672.replaceChildren()
		const maarten_3681 = Array.isArray(lars_7926) ? [...lars_7926].reverse() : []
		if (!maarten_3681.length) {
			const thomas_1505 = document.createElement('li')
			thomas_1505.className = 'web-chat-status'
			thomas_1505.textContent = 'Nog geen berichten. Begin het gesprek.'
			lotte_3672.appendChild(thomas_1505)
		}
		maarten_3681.forEach(bas_1459 => {
			const vera_5111 = document.createElement('li')
			vera_5111.className = 'web-chat-message'
			const hans_3894 = document.createElement('span')
			hans_3894.className = 'web-chat-avatar'
			const olivia_1899 = typeof bas_1459.nickname === 'string' && bas_1459.nickname ? bas_1459.nickname : 'Gebruiker'
			const emma_3145 = ward_5168(bas_1459.avatar_path)
			if (emma_3145) {
				const lisa_4199 = document.createElement('img')
				lisa_4199.src = emma_3145
				lisa_4199.alt = ''
				lisa_4199.loading = 'lazy'
				lisa_4199.addEventListener('error', () => {
					hans_3894.textContent = olivia_1899.slice(0, 1).toLocaleUpperCase()
				})
				hans_3894.appendChild(lisa_4199)
			} else {
				hans_3894.textContent = olivia_1899.slice(0, 1).toLocaleUpperCase()
			}
			const lotte_8957 = document.createElement('div')
			const thomas_7528 = document.createElement('div')
			thomas_7528.className = 'web-chat-message-head'
			const niels_1802 = document.createElement('strong')
			niels_1802.textContent = olivia_1899
			thomas_7528.appendChild(niels_1802)
			if (bas_1459.is_admin || bas_1459.is_moderator || bas_1459.is_owner) {
				const rick_1833 = document.createElement('span')
				rick_1833.textContent = bas_1459.is_owner ? 'Owner' : bas_1459.is_admin ? 'Admin' : 'Moderator'
				rick_1833.className = 'web-chat-status'
				thomas_7528.appendChild(rick_1833)
			}
			const isa_1646 = new Date(bas_1459.created_at)
			if (!Number.isNaN(isa_1646.getTime())) {
				const leon_3430 = document.createElement('time')
				leon_3430.dateTime = isa_1646.toISOString()
				leon_3430.textContent = new Intl.DateTimeFormat('nl-BE', {
					day: 'numeric',
					month: 'short',
					hour: '2-digit',
					minute: '2-digit'
				}).format(isa_1646)
				thomas_7528.appendChild(leon_3430)
			}
			const emma_6016 = document.createElement('p')
			emma_6016.className = 'web-chat-message-copy'
			emma_6016.textContent = typeof bas_1459.content === 'string' ? bas_1459.content : ''
			lotte_8957.append(thomas_7528, emma_6016)
			vera_5111.append(hans_3894, lotte_8957)
			lotte_3672.appendChild(vera_5111)
		})
		if (ward_7828) lotte_3672.scrollTop = lotte_3672.scrollHeight
	}
	async function thomas_1331(roos_6233, yannick_9775 = false) {
		if (willem_4214) return
		willem_4214 = true
		if (!yannick_9775) seppe_5375('web-chat-room-status', 'Berichten laden…')
		try {
			const yara_8150 = await emma_9058('chat_list_messages', roos_6233, {
				p_room: victor_8044
			})
			ward_1566(yara_8150)
			seppe_5375('web-chat-room-status', ines_2368 ? 'Je account is tijdelijk gedempt.' : `${yara_8150.length} recente berichten`)
		} catch (robin_9903) {
			seppe_5375('web-chat-room-status', robin_9903.message, true)
			if (robin_9903.status === 401) {
				sessionStorage.removeItem(wout_7081)
				vera_9437('web-chat-auth')
			}
		} finally {
			willem_4214 = false
		}
	}
	async function thomas_8254(anouk_7169) {
		vera_9437('web-chat-room')
		const maarten_9176 = pieter_1811('web-chat-message-input')
		const victor_3868 = pieter_1811('web-chat-send')
		maarten_9176.disabled = ines_2368
		victor_3868.disabled = ines_2368
		if (ines_2368) seppe_5375('web-chat-room-status', 'Je account is tijdelijk gedempt.')
		await thomas_1331(anouk_7169)
		if (!ines_7879)
			ines_7879 = window.setInterval(() => {
				if (location.hash !== '#chat') return quinn_9783()
				const jasmine_4914 = lucas_3210()
				if (jasmine_4914) void thomas_1331(jasmine_4914, true)
			}, 12000)
	}
	async function roos_1616() {
		if (location.hash !== '#chat') return
		quinn_9783()
		victor_9626 = false
		vera_9437('web-chat-auth')
		const ben_9284 = await zara_6776()
		if (!ben_9284) {
			document.querySelectorAll('[data-web-auth]').forEach(tessa_9466 => {
				tessa_9466.disabled = location.protocol !== 'https:'
				tessa_9466.onclick = () => sam_4171(tessa_9466.dataset.webAuth)
			})
			seppe_5375(
				'web-chat-auth-status',
				isa_6365 || (location.protocol === 'https:' ? 'Je bent nog niet aangemeld.' : 'Aanmelden wordt beschikbaar zodra de site op HTTPS staat.'),
				Boolean(isa_6365)
			)
			isa_6365 = ''
			return
		}
		try {
			const ines_5311 = await stefan_8947('/auth/v1/user', {
				token: ben_9284.access_token
			})
			if (!ines_5311?.id) throw new Error('Je chatsessie kon niet worden gecontroleerd.')
			if (!ines_5311.email_confirmed_at && !ines_5311.confirmed_at) throw new Error('Bevestig eerst je e-mailadres bij je aanmeldprovider.')
			const lotte_8352 = await emma_9058('chat_is_banned', ben_9284)
			if (lotte_8352 === true) throw new Error('Dit account heeft geen toegang tot de chat.')
			const bram_8277 = await emma_9058('chat_get_name_settings', ben_9284)
			ines_6264 = typeof bram_8277?.nickname === 'string' ? bram_8277.nickname : ''
			eli_5478 = typeof bram_8277?.chat_rules === 'string' ? bram_8277.chat_rules : ''
			ines_2368 = bram_8277?.is_muted === true
			if (!ines_6264) {
				vera_9437('web-chat-name')
				seppe_5375('web-chat-name-status', 'Kies een naam van maximaal 24 tekens.')
				return
			}
			maarten_3039()
		} catch (alex_6687) {
			if (alex_6687.status === 401) sessionStorage.removeItem(wout_7081)
			vera_9437('web-chat-auth')
			seppe_5375('web-chat-auth-status', alex_6687.message, true)
		}
	}
	pieter_1811('web-chat-name-form').addEventListener('submit', async sofia_8740 => {
		sofia_8740.preventDefault()
		const yara_1422 = pieter_1811('web-chat-name-input').value.trim()
		if (!yara_1422 || yara_1422.length > 24) {
			seppe_5375('web-chat-name-status', 'Je naam moet 1 tot 24 tekens lang zijn.', true)
			return
		}
		const rick_1855 = await zara_6776()
		if (!rick_1855) return roos_1616()
		const eli_8710 = sofia_8740.currentTarget.querySelector('button')
		eli_8710.disabled = true
		try {
			const tim_5224 = await emma_9058('chat_validate_nickname', rick_1855, {
				p_nickname: yara_1422,
				p_room: victor_8044
			})
			if (tim_5224 !== true) throw new Error('Deze naam bevat een woord dat niet is toegestaan.')
			const niels_1516 = await emma_9058('chat_save_own_name', rick_1855, {
				p_nickname: yara_1422
			})
			ines_6264 = typeof niels_1516 === 'string' ? niels_1516 : yara_1422
			const kevin_9438 = await emma_9058('chat_get_name_settings', rick_1855)
			eli_5478 = typeof kevin_9438?.chat_rules === 'string' ? kevin_9438.chat_rules : ''
			ines_2368 = kevin_9438?.is_muted === true
			maarten_3039()
		} catch (lisa_5631) {
			seppe_5375('web-chat-name-status', lisa_5631.message, true)
		} finally {
			eli_8710.disabled = false
		}
	})
	pieter_1811('web-chat-rules-accept').addEventListener('click', async wout_1734 => {
		if (wout_1734.currentTarget.disabled || Date.now() - laura_5278 < 5000) return
		victor_9626 = true
		const noah_1068 = await zara_6776()
		if (!noah_1068) return roos_1616()
		await thomas_8254(noah_1068)
	})
	pieter_1811('web-chat-compose').addEventListener('submit', async tessa_8630 => {
		tessa_8630.preventDefault()
		const ines_1411 = pieter_1811('web-chat-message-input')
		const amber_1064 = ines_1411.value.trim()
		if (!amber_1064 || amber_1064.length > 1000 || ines_2368) return
		const bram_3381 = await zara_6776()
		if (!bram_3381) return roos_1616()
		const maya_7828 = pieter_1811('web-chat-send')
		maya_7828.disabled = true
		seppe_5375('web-chat-room-status', 'Bericht verzenden…')
		try {
			const jasmine_9086 = await emma_9058('chat_send_message', bram_3381, {
				p_room: victor_8044,
				p_nickname: ines_6264,
				p_content: amber_1064
			})
			if (jasmine_9086 === null) throw new Error('Bericht geblokkeerd: het bevat een woord dat niet is toegestaan.')
			ines_1411.value = ''
			await thomas_1331(bram_3381, true)
		} catch (maarten_7373) {
			seppe_5375('web-chat-room-status', maarten_7373.message, true)
		} finally {
			maya_7828.disabled = ines_2368
			ines_1411.focus()
		}
	})
	pieter_1811('web-chat-refresh').addEventListener('click', async () => {
		const emma_9610 = await zara_6776()
		if (emma_9610) await thomas_1331(emma_9610)
		else await roos_1616()
	})
	pieter_1811('web-chat-logout').addEventListener('click', async () => {
		const maya_8261 = lucas_3210()
		quinn_9783()
		sessionStorage.removeItem(wout_7081)
		vera_9437('web-chat-auth')
		seppe_5375('web-chat-auth-status', 'Je bent uitgelogd.')
		if (maya_8261) {
			try {
				await stefan_8947('/auth/v1/logout', {
					method: 'POST',
					token: maya_8261.access_token
				})
			} catch {
				seppe_5375('web-chat-auth-status', 'Je bent lokaal uitgelogd; de chatsessie kon niet op de server worden gesloten.', true)
			}
		}
	})
	emma_2459()
	window.addEventListener('hashchange', () => {
		if (location.hash === '#chat') void roos_1616()
		else quinn_9783()
	})
	window.addEventListener('pagehide', quinn_9783)
	if (location.hash === '#chat') void roos_1616()
})()
