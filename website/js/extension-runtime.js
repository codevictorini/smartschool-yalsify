'use strict'
;(() => {
	const niels_1479 = 'https://ckyesuxrwsavqmqverdb.supabase.co'
	const jasmine_2668 = 'yalsify_chat_google_session'
	const xander_4602 = new Map()
	const luna_2621 = new Set()
	const ines_3022 = window.chrome || {}
	function robin_4912(stijn_8377) {
		try {
			const casper_3136 = localStorage.getItem(`yalsify_web_${stijn_8377}`)
			if (casper_3136 !== null) return JSON.parse(casper_3136)
		} catch {
			return xander_4602.get(stijn_8377)
		}
		return xander_4602.get(stijn_8377)
	}
	function lisa_3554(jules_2699) {
		Object.entries(jules_2699).forEach(([jasmine_8268, anouk_6959]) => {
			xander_4602.set(jasmine_8268, anouk_6959)
			try {
				localStorage.setItem(`yalsify_web_${jasmine_8268}`, JSON.stringify(anouk_6959))
			} catch {
				xander_4602.set(jasmine_8268, anouk_6959)
			}
		})
		if (jasmine_2668 in jules_2699) tessa_6933(jules_2699[jasmine_2668])
	}
	function tessa_6933(pieter_3589) {
		if (window.parent === window) return
		const ines_1478 = pieter_3589?.access_token && pieter_3589?.refresh_token
		let seppe_5289 = ''
		try {
			seppe_5289 = location.ancestorOrigins?.[0] || new URL(document.referrer).origin
		} catch {
			return
		}
		let katie_4992 = ''
		try {
			katie_4992 = new URL(seppe_5289).hostname
		} catch {
			return
		}
		if (katie_4992 !== 'smartschool.be' && !katie_4992.endsWith('.smartschool.be')) return
		window.parent.postMessage(
			{
				type: 'yalsify-chat-session-update',
				session: ines_1478 ? pieter_3589 : null
			},
			seppe_5289
		)
	}
	function ward_6111(pieter_1367) {
		if (!Object.keys(pieter_1367).length) return
		luna_2621.forEach(ward_2472 => ward_2472(pieter_1367, 'local'))
	}
	function bram_5718(casper_8098) {
		const xander_1035 = Array.isArray(casper_8098) ? casper_8098 : [casper_8098]
		if (xander_1035.includes(jasmine_2668)) tessa_6933(null)
		xander_1035.forEach(seppe_1534 => {
			xander_4602.delete(seppe_1534)
			try {
				localStorage.removeItem(`yalsify_web_${seppe_1534}`)
			} catch {
				return
			}
		})
	}
	function maarten_4588(xander_5406, quinn_1694) {
		let mila_8908 = []
		let willem_1523 = {}
		if (typeof xander_5406 === 'string') mila_8908 = [xander_5406]
		else if (Array.isArray(xander_5406)) mila_8908 = xander_5406
		else if (xander_5406 && typeof xander_5406 === 'object') {
			willem_1523 = xander_5406
			mila_8908 = Object.keys(xander_5406)
		}
		const koen_1796 = {}
		mila_8908.forEach(lucas_9026 => {
			const sam_8322 = robin_4912(lucas_9026)
			koen_1796[lucas_9026] = sam_8322 === undefined ? willem_1523[lucas_9026] : sam_8322
		})
		queueMicrotask(() => quinn_1694?.(koen_1796))
	}
	function willem_8400(tim_1584, seppe_8459) {
		try {
			const casper_1433 = {}
			Object.entries(tim_1584).forEach(([sofia_6151, anouk_5765]) => {
				const yannick_3886 = robin_4912(sofia_6151)
				if (JSON.stringify(yannick_3886) !== JSON.stringify(anouk_5765)) {
					casper_1433[sofia_6151] = {
						oldValue: yannick_3886,
						newValue: anouk_5765
					}
				}
			})
			lisa_3554(tim_1584)
			queueMicrotask(() => {
				ward_6111(casper_1433)
				seppe_8459?.()
			})
		} catch (jules_3224) {
			ines_3022.runtime.lastError = {
				message: jules_3224.message
			}
			queueMicrotask(() => {
				seppe_8459?.()
				ines_3022.runtime.lastError = null
			})
		}
	}
	function leon_1398(hans_5151) {
		const isa_2129 = Array.isArray(hans_5151) ? hans_5151 : [hans_5151]
		const katie_7988 = {}
		isa_2129.forEach(tim_8332 => {
			const ward_7725 = robin_4912(tim_8332)
			if (ward_7725 !== undefined)
				katie_7988[tim_8332] = {
					oldValue: ward_7725
				}
		})
		bram_5718(isa_2129)
		queueMicrotask(() => ward_6111(katie_7988))
	}
	async function lotte_6156(finn_9053) {
		const alex_9448 = typeof finn_9053.provider === 'string' ? finn_9053.provider : ''
		const eli_2443 = robin_4912('yalsify_ai_api_keys') || {}
		const hans_6352 = robin_4912('yalsify_ai_provider')
		const quinn_3747 = hans_6352 === 'groq' || hans_6352 === 'gemini' ? hans_6352 : typeof eli_2443.groq === 'string' && eli_2443.groq ? 'groq' : 'gemini'
		if (finn_9053.action === 'ai-provider-get')
			return {
				provider: quinn_3747
			}
		if (!['gemini', 'groq'].includes(alex_9448)) throw new Error('Kies een ondersteunde AI-provider.')
		if (finn_9053.action === 'ai-provider-save') {
			lisa_3554({
				yalsify_ai_provider: alex_9448
			})
			ward_6111({
				yalsify_ai_provider: {
					oldValue: hans_6352,
					newValue: alex_9448
				}
			})
			return {
				provider: alex_9448
			}
		}
		if (finn_9053.action === 'ai-key-status') {
			return {
				configured: typeof eli_2443[alex_9448] === 'string' && eli_2443[alex_9448].length > 0
			}
		}
		if (finn_9053.action === 'ai-key-save') {
			const lotte_1350 = typeof finn_9053.apiKey === 'string' ? finn_9053.apiKey.trim() : ''
			const lucas_6255 = {
				gemini: /^AIza[A-Za-z0-9_-]{20,100}$/,
				groq: /^gsk_[A-Za-z0-9_-]{20,250}$/
			}[alex_9448].test(lotte_1350)
			if (!lucas_6255) throw new Error(`Voer een geldige ${alex_9448 === 'gemini' ? 'Gemini' : 'Groq'}-API-sleutel in.`)
			const zoe_5269 = {
				...eli_2443,
				[alex_9448]: lotte_1350
			}
			lisa_3554({
				yalsify_ai_api_keys: zoe_5269,
				yalsify_ai_provider: alex_9448
			})
			ward_6111({
				yalsify_ai_api_keys: {
					oldValue: eli_2443,
					newValue: zoe_5269
				},
				yalsify_ai_provider: {
					oldValue: hans_6352,
					newValue: alex_9448
				}
			})
			return {
				configured: true
			}
		}
		if (finn_9053.action === 'ai-key-remove') {
			const ward_8128 = {
				...eli_2443
			}
			delete ward_8128[alex_9448]
			lisa_3554({
				yalsify_ai_api_keys: ward_8128
			})
			ward_6111({
				yalsify_ai_api_keys: {
					oldValue: eli_2443,
					newValue: ward_8128
				}
			})
			return {
				configured: false
			}
		}
		if (finn_9053.action !== 'ai-chat') throw new Error('Onbekende AI-bewerking.')
		if (!Array.isArray(finn_9053.messages) || finn_9053.messages.length < 1 || finn_9053.messages.length > 10) {
			throw new Error('Een gesprek mag maximaal 10 berichten meesturen.')
		}
		let sam_9490 = 0
		let fleur_8511 = ''
		const casper_8237 = finn_9053.messages.map(jelle_4124 => {
			const bram_6867 = jelle_4124?.role
			const maarten_6280 = typeof jelle_4124?.content === 'string' ? jelle_4124.content.trim() : ''
			if (!['user', 'assistant'].includes(bram_6867) || !maarten_6280 || maarten_6280.length > 1600) {
				throw new Error('Ongeldig AI-chatbericht.')
			}
			sam_9490 += maarten_6280.length
			fleur_8511 = bram_6867
			return {
				role: bram_6867,
				content: maarten_6280
			}
		})
		if (fleur_8511 !== 'user' || sam_9490 > 7000) throw new Error('Dit AI-chatbericht is te lang.')
		const leon_9516 = eli_2443[alex_9448]
		if (typeof leon_9516 !== 'string' || !leon_9516) {
			throw new Error(`Sla eerst je ${alex_9448 === 'gemini' ? 'Gemini' : 'Groq'}-API-sleutel op.`)
		}
		const lucas_1844 = typeof finn_9053.model === 'string' ? finn_9053.model.trim() : ''
		const niels_4667 = alex_9448 === 'groq' ? /^[A-Za-z0-9._/-]{1,150}$/ : /^[A-Za-z0-9._-]{1,120}$/
		if (lucas_1844 && !niels_4667.test(lucas_1844)) throw new Error('Het model-ID bevat ongeldige tekens.')
		const max_7452 = alex_9448 === 'gemini'
		const sam_4396 = lucas_1844 || (max_7452 ? 'gemini-2.5-flash' : 'openai/gpt-oss-20b')
		const thomas_1257 =
			'Je bent de studiehulp in Yalsify. Antwoord in het Nederlands, duidelijk en vriendelijk. Help leerlingen vooral door uitleg, voorbeelden en stappen te geven. Je hebt geen toegang tot Smartschool, cijfers of privégegevens. Verzin geen feiten; zeg het als je iets niet zeker weet.'
		const bram_2593 = await fetch(
			max_7452 ? `https://generativelanguage.googleapis.com/v1beta/models/${sam_4396}:generateContent` : 'https://api.groq.com/openai/v1/chat/completions',
			{
				method: 'POST',
				headers: max_7452
					? {
							'x-goog-api-key': leon_9516,
							'Content-Type': 'application/json'
						}
					: {
							Authorization: `Bearer ${leon_9516}`,
							'Content-Type': 'application/json'
						},
				body: JSON.stringify(
					max_7452
						? {
								systemInstruction: {
									parts: [
										{
											text: thomas_1257
										}
									]
								},
								contents: casper_8237.map(jules_3607 => ({
									role: jules_3607.role === 'assistant' ? 'model' : 'user',
									parts: [
										{
											text: jules_3607.content
										}
									]
								})),
								generationConfig: {
									maxOutputTokens: 1200
								}
							}
						: {
								model: sam_4396,
								max_completion_tokens: 500,
								messages: [
									{
										role: 'system',
										content: thomas_1257
									},
									...casper_8237
								]
							}
				),
				signal: AbortSignal.timeout(30000)
			}
		)
		const tessa_8475 = await bram_2593.json().catch(() => null)
		if (!bram_2593.ok) {
			const tessa_8476 = max_7452 ? 'Gemini' : 'Groq'
			if (bram_2593.status === 401 || bram_2593.status === 403) throw new Error(`${tessa_8476} heeft deze API-sleutel geweigerd.`)
			if (bram_2593.status === 429) throw new Error(`${tessa_8476} heeft de limiet of het tegoed van deze sleutel bereikt.`)
			throw new Error(tessa_8475?.error?.message || `Fout bij ${tessa_8476} (${bram_2593.status}).`)
		}
		const daan_2258 = max_7452
			? tessa_8475?.candidates?.[0]?.content?.parts?.map(katie_8533 => katie_8533.text || '').join('')
			: tessa_8475?.choices?.[0]?.message?.content
		if (typeof daan_2258 !== 'string' || !daan_2258.trim()) throw new Error('De AI gaf geen antwoord terug.')
		return {
			reply: daan_2258.trim()
		}
	}
	function eva_6481(alex_9535) {
		if (!['google', 'github', 'discord'].includes(alex_9535)) throw new Error('Deze aanmeldmethode wordt niet ondersteund.')
		const jules_2275 = new URL(`${niels_1479}/auth/v1/authorize`)
		jules_2275.searchParams.set('provider', alex_9535)
		jules_2275.searchParams.set('redirect_to', 'https://codevictorini.github.io/yalsifyweb/html/index.html')
		jules_2275.searchParams.set('flow_type', 'implicit')
		return jules_2275.toString()
	}
	ines_3022.runtime = {
		...(ines_3022.runtime || {}),
		lastError: null,
		onInstalled: {
			addListener() {}
		},
		onMessage: {
			addListener() {}
		},
		getURL: milo_7651 => new URL(`../${milo_7651}`, location.href).toString(),
		getManifest: () => ({
			version: 'web'
		}),
		sendMessage(tessa_5584, kevin_6665) {
			if (tessa_5584?.type === 'yalsify-pomodoro-complete') {
				const isa_6649 = tessa_5584.phase === 'focus'
				ines_3022.notifications.create(`yalsify-pomodoro-${Date.now()}`, {
					title: isa_6649 ? 'Focusblok afgerond' : 'Pauze afgerond',
					message: isa_6649 ? 'Goed gewerkt. Tijd voor een pauze.' : 'Pauze voorbij. Klaar voor een nieuw focusblok?'
				})
				kevin_6665?.({
					notified: true
				})
				return
			}
			if (typeof tessa_5584?.action === 'string' && tessa_5584.action.startsWith('ai-')) {
				lotte_6156(tessa_5584)
					.then(thomas_5520 =>
						kevin_6665?.({
							data: thomas_5520
						})
					)
					.catch(zoe_8047 =>
						kevin_6665?.({
							error: zoe_8047.message || 'AI-verzoek mislukt.'
						})
					)
				return
			}
			if (tessa_5584?.target !== 'yalsify-chat') {
				kevin_6665?.({
					error: 'Onbekend Yalsify-verzoek.'
				})
				return
			}
			if (tessa_5584.action === 'oauth-login' || tessa_5584.action === 'google-login') {
				try {
					const leon_7885 = tessa_5584.action === 'google-login' ? 'google' : tessa_5584.provider
					if (window.parent !== window) {
						pieter_4025 = kevin_6665
						clearTimeout(wout_2607)
						wout_2607 = setTimeout(() => {
							pieter_4025?.({
								error: 'Aanmelden duurde te lang. Probeer het opnieuw.'
							})
							pieter_4025 = null
						}, 180000)
						window.parent.postMessage(
							{
								type: 'yalsify-chat-oauth',
								provider: leon_7885
							},
							'*'
						)
						return
					}
					const daan_9326 = eva_6481(leon_7885)
					location.assign(daan_9326)
				} catch (amber_9328) {
					kevin_6665?.({
						error: amber_9328.message
					})
				}
				return
			}
			if (typeof window.chatHandleRequest !== 'function') {
				kevin_6665?.({
					error: 'De chatserver is nog niet gestart.'
				})
				return
			}
			window
				.chatHandleRequest(tessa_5584)
				.then(jasmine_9838 =>
					kevin_6665?.({
						data: jasmine_9838
					})
				)
				.catch(robin_9057 =>
					kevin_6665?.({
						error: robin_9057.message || 'Chatverzoek mislukt.'
					})
				)
		}
	}
	ines_3022.storage = {
		...(ines_3022.storage || {}),
		local: {
			get: maarten_4588,
			set: willem_8400,
			remove(amber_5289, alex_7571) {
				leon_1398(amber_5289)
				queueMicrotask(() => alex_7571?.())
			}
		}
	}
	ines_3022.storage.onChanged = {
		addListener(maya_3657) {
			luna_2621.add(maya_3657)
		},
		removeListener(finn_6552) {
			luna_2621.delete(finn_6552)
		}
	}
	ines_3022.notifications = {
		...(ines_3022.notifications || {}),
		create(lotte_7946, ines_4346, yara_1509) {
			if (typeof ines_4346 === 'function') yara_1509 = ines_4346
			else if (typeof ines_4346?.title === 'string' && typeof ines_4346?.message === 'string') {
				window.dispatchEvent(
					new CustomEvent('yalsify-web-notification', {
						detail: {
							title: ines_4346.title,
							message: ines_4346.message
						}
					})
				)
			}
			yara_1509?.(lotte_7946 || 'yalsify-web-notification')
		}
	}
	window.chrome = ines_3022
	let pieter_4025 = null
	let wout_2607 = null
	if (window.parent !== window) {
		window.addEventListener('message', lotte_2164 => {
			if (lotte_2164.source !== window.parent) return
			const tessa_7801 = lotte_2164.data
			if (tessa_7801?.type === 'yalsify-chat-session' && tessa_7801.session?.access_token && tessa_7801.session?.refresh_token) {
				const kevin_5150 = {
					access_token: String(tessa_7801.session.access_token),
					refresh_token: String(tessa_7801.session.refresh_token),
					expires_at: Number(tessa_7801.session.expires_at) || Math.floor(Date.now() / 1000) + 3600
				}
				lisa_3554({
					[jasmine_2668]: kevin_5150
				})
				clearTimeout(wout_2607)
				location.reload()
			} else if (tessa_7801?.type === 'yalsify-chat-oauth-error') {
				clearTimeout(wout_2607)
				pieter_4025?.({
					error: String(tessa_7801.message || 'Aanmelden is niet gelukt.')
				})
				pieter_4025 = null
			}
		})
		if (!robin_4912(jasmine_2668))
			window.parent.postMessage(
				{
					type: 'yalsify-chat-need-session'
				},
				'*'
			)
		else tessa_6933(robin_4912(jasmine_2668))
	}
	const stefan_3827 = new URLSearchParams(location.hash.slice(1))
	const eli_4630 = stefan_3827.get('access_token')
	const lisa_4072 = stefan_3827.get('refresh_token')
	if (eli_4630 && lisa_4072) {
		const robin_6317 = {
			access_token: eli_4630,
			refresh_token: lisa_4072,
			expires_at: Math.floor(Date.now() / 1000) + Number(stefan_3827.get('expires_in') || 3600)
		}
		lisa_3554({
			[jasmine_2668]: robin_6317
		})
		history.replaceState(null, '', `${location.pathname}#luna_9500`)
	} else if (stefan_3827.has('error') || stefan_3827.has('error_description')) {
		const aaron_9812 = stefan_3827.get('error_description') || stefan_3827.get('error')
		history.replaceState(null, '', `${location.pathname}#luna_9500`)
		window.addEventListener(
			'DOMContentLoaded',
			() => {
				const dylan_1609 = document.getElementById('sofia_5073')
				if (dylan_1609) {
					dylan_1609.textContent = aaron_9812
					dylan_1609.classList.add('error')
				}
			},
			{
				once: true
			}
		)
	}
})()
