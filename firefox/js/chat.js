'use strict'
;(async () => {
	const nina_1344 = await new Promise(ines_6186 => {
		chrome.storage.local.get(
			{
				yalsify_extension_enabled: true
			},
			bas_1812 => {
				ines_6186(bas_1812.yalsify_extension_enabled !== false)
			}
		)
	})
	if (!nina_1344) return
	const sofia_9938 = 'yalsify_chat_settings'
	const daan_9756 = 'yalsify_chat_theme'
	const xander_8368 = 'algemeen'
	const lisa_8447 = 'mod'
	const eva_1425 = 'gg-gridgrades-chat'
	const ines_8035 = 'gg-gridgrades-counting'
	const ben_7907 = 'gg-gridgrades-guess-number'
	const stijn_7882 = 'gg-gridgrades-word-snake'
	const roos_7874 = 'gg-gridgrades-name'
	const mila_3328 = {
		system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
		arial: 'Arial, Helvetica, sans-serif',
		georgia: 'Georgia, "Times New Roman", serif',
		verdana: 'Verdana, Geneva, sans-serif',
		trebuchet: '"Trebuchet MS", sans-serif',
		monospace: '"Courier New", monospace'
	}
	let fleur_4648 = null
	let alex_5122 = null
	let nina_5721 = false
	let yannick_9851 = null
	let milo_4705 = false
	let ward_6140 = null
	let zoe_2700 = false
	let noah_2361 = null
	let yara_9936 = ''
	let zara_7463 = 0
	const anouk_9860 =
		globalThis.crypto?.randomUUID?.() ||
		'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, daan_9188 => {
			const tessa_9877 = Math.floor(Math.random() * 16)
			return (daan_9188 === 'x' ? tessa_9877 : (tessa_9877 & 0x3) | 0x8).toString(16)
		})
	let ines_8666 = false
	let jasmine_4821 = false
	let rick_6792 = false
	let yvonne_1242 = ''
	let willem_6829 = false
	let eva_1244 = false
	let stefan_4852 = false
	let zoe_5016 = false
	let victor_4428 = false
	let anouk_9077 = false
	let jelle_1389 = false
	let zoe_7626 = false
	let sam_4472 = false
	let casper_2719 = false
	let katie_3875 = false
	let jules_3589 = false
	let lars_4994 = false
	let sam_9317 = false
	let jules_3585 = ''
	let kevin_4122 = ''
	let rick_1511 = true
	let robin_8641 = true
	let quinn_9808 = true
	let laura_1024 = ''
	let lotte_1785 = false
	let dylan_5093 = false
	let lars_2192 = xander_8368
	let yannick_2441 = false
	let ward_2425 = false
	let max_7117 = false
	let wout_8248 = false
	let victor_8586 = 'light'
	let jules_2095 = ''
	let lars_9422 = true
	let milo_3952 = false
	let emma_4792 = false
	let yvonne_3796 = false
	let niels_2996 = ''
	let daan_6646 = ''
	let jasmine_8988 = ''
	let tessa_1783 = ''
	let vera_1983 = ''
	let lisa_2204 = null
	let maya_1028 = 0
	let katie_9723 = 0
	let dylan_8649 = false
	let mila_9812 = []
	let aaron_7124 = null
	let victor_6157 = null
	let yvonne_7386 = null
	let pieter_1752 = null
	let yvonne_6503 = null
	let aaron_8689 = []
	let hans_4029 = false
	const luna_1367 = Array.isArray(globalThis.YALSIFY_UNICODE_EMOJI)
		? globalThis.YALSIFY_UNICODE_EMOJI.map(([roos_7956, sofia_1155, sara_6843]) => ({
				emoji: roos_7956,
				name: roos_7956 === '😭' ? 'sob' : sofia_1155,
				group: sara_6843
			}))
		: []
	const koen_7879 = new Map(luna_1367.map(({emoji: wout_3513, name: anouk_7657}) => [anouk_7657, wout_3513]))
	const yara_4594 = {
		'+1': '👍',
		'-1': '👎',
		blush: '😊',
		clap: '👏',
		cry: '😢',
		fire: '🔥',
		grinning: '😁',
		grin: '😁',
		heart: '❤️',
		heart_eyes: '😍',
		joy: '😂',
		laughing: '😆',
		rofl: '🤣',
		loudly_crying_face: '😭',
		sad: '😢',
		scream: '😱',
		smile: '😄',
		smiley: '😃',
		sob: '😭',
		sunglasses: '😎',
		thinking: '🤔',
		thumbsup: '👍',
		thumbsdown: '👎',
		thumbs_up: '👍',
		thumbs_down: '👎',
		tada: '🎉',
		thinking_face: '🤔',
		wave: '👋',
		wink: '😉',
		yum: '😋'
	}
	Object.entries(yara_4594).forEach(([anouk_8006, zara_6644]) => koen_7879.set(anouk_8006, zara_6644))
	const lars_3212 = new Set(luna_1367.map(({emoji: max_4776}) => max_4776))
	const hans_6815 = new Set(luna_1367.map(({name: stefan_8088}) => stefan_8088))
	const emma_3375 = [
		...luna_1367.map(({name: mila_2603, emoji: rick_2090, group: wout_9157}) => ({
			emoji: rick_2090,
			name: mila_2603,
			search: `${mila_2603} ${wout_9157}`.toLocaleLowerCase(),
			display: `:${mila_2603}:`,
			value: rick_2090
		})),
		...Array.from(yara_4594, ([tim_3865, noah_4171]) => ({
			emoji: noah_4171,
			name: tim_3865,
			search: tim_3865.toLocaleLowerCase(),
			display: `:${tim_3865}:`,
			value: noah_4171
		})).filter(noah_8838 => !hans_6815.has(noah_8838.name))
	]
	const robin_5926 = [
		'fire',
		'joy',
		'heart',
		'thumbsup',
		'thumbsdown',
		'grinning',
		'smile',
		'laughing',
		'sob',
		'thinking',
		'tada',
		'eyes',
		'clap',
		'wave',
		'rocket',
		'100',
		'party_popper',
		'sparkles',
		'skull',
		'pray',
		'heart_eyes',
		'wink'
	]
	let anouk_9199 = []
	let kevin_6430 = ''
	let tessa_5090 = []
	let leon_4114 = []
	let wout_7075 = false
	let lotte_6662 = []
	let nina_6107 = 0
	let emma_6922 = [
		{
			room_id: xander_8368,
			name: 'Algemeen'
		}
	]
	let amber_8871 = Promise.resolve()
	let hans_3478 = null
	let isa_3371 = false
	let sara_4069 = 'chat'
	async function seppe_2823(daan_1317 = false) {
		if (!dylan_5093) return
		wout_7075 = daan_1317
		document.getElementById('lotte_3155').textContent = daan_1317 ? 'Terug naar chat' : 'Terug naar Chatbeheer'
		document.getElementById('noah_7265').hidden = true
		document.getElementById('stefan_3591').hidden = true
		document.getElementById('jelle_2689').hidden = true
		document.getElementById('jelle_9517').hidden = true
		document.getElementById('luna_2707').hidden = false
		document.querySelector(`#${eva_1425} .gg-chat-title`).textContent = 'Yalsify · Thema-bibliotheek'
		vera_9887()
		await tessa_6199()
	}
	function lars_3123() {
		document.getElementById('luna_2707').hidden = true
		if (wout_7075) {
			document.getElementById('noah_7265').hidden = false
			document.querySelector(`#${eva_1425} .gg-chat-title`).textContent = 'Yalsify-chat'
			wout_7075 = false
		} else {
			document.getElementById('stefan_3591').hidden = false
			document.querySelector(`#${eva_1425} .gg-chat-title`).textContent = 'Yalsify · Chatbeheer'
		}
	}
	async function tessa_6199() {
		const lotte_9282 = document.getElementById('hans_8694')
		const aaron_2409 = document.getElementById('yvonne_6745')
		lotte_9282.textContent = 'Thema’s laden…'
		aaron_2409.replaceChildren()
		try {
			leon_4114 = await yannick_6276('owner-profile-themes-list')
			if (!Array.isArray(leon_4114)) throw new Error('De server gaf geen geldige thema’s terug.')
			lotte_9282.textContent = leon_4114.length ? '' : 'Er zijn nog geen thema’s.'
			leon_4114.forEach(jules_7234 => {
				const mila_2291 = document.createElement('div')
				mila_2291.className = 'gg-chat-theme-row'
				const ben_4792 = document.createElement('div')
				const yara_4779 = document.createElement('span')
				yara_4779.className = 'gg-chat-theme-name'
				yara_4779.textContent = jules_7234.name
				const luna_6420 = document.createElement('small')
				luna_6420.className = 'gg-chat-theme-state'
				luna_6420.textContent = jules_7234.is_visible ? 'Zichtbaar voor iedereen' : 'Verborgen'
				yara_4779.appendChild(luna_6420)
				const victor_2543 = document.createElement('div')
				victor_2543.className = 'gg-chat-theme-swatches'
				;[jules_7234.navigation, jules_7234.background].forEach(lars_5329 => {
					const tessa_1029 = document.createElement('span')
					tessa_1029.className = 'gg-chat-theme-swatch'
					if (/^#[0-9a-f]{6}$/i.test(lars_5329)) tessa_1029.style.backgroundColor = lars_5329
					victor_2543.appendChild(tessa_1029)
				})
				ben_4792.append(yara_4779, victor_2543)
				const lars_2103 = document.createElement('div')
				lars_2103.className = 'gg-chat-theme-actions'
				;[
					['edit', 'Aanpassen'],
					['visibility', jules_7234.is_visible ? 'Verbergen voor iedereen' : 'Publiceren voor iedereen'],
					['delete', 'Verwijderen']
				].forEach(([finn_5557, stefan_5283]) => {
					const leon_9199 = document.createElement('button')
					leon_9199.className = 'gg-chat-mod'
					leon_9199.type = 'button'
					leon_9199.dataset.themeAction = finn_5557
					leon_9199.dataset.themeId = jules_7234.id
					leon_9199.textContent = stefan_5283
					lars_2103.appendChild(leon_9199)
				})
				mila_2291.append(ben_4792, lars_2103)
				aaron_2409.appendChild(mila_2291)
			})
		} catch (maarten_1825) {
			lotte_9282.textContent = `Thema’s laden mislukt: ${maarten_1825.message}`
		}
	}
	function vera_9887() {
		const yvonne_7536 = document.getElementById('wout_4647')
		if (!yvonne_7536) return
		yvonne_7536.reset()
		document.getElementById('wout_8560').value = ''
		document.getElementById('casper_9416').checked = true
		document.getElementById('hans_8694').textContent = ''
	}
	async function willem_7992(eva_9518) {
		eva_9518.preventDefault()
		if (!dylan_5093) return
		const max_2506 = document.getElementById('hans_8694')
		const xander_5531 = document.getElementById('koen_6495')
		xander_5531.disabled = true
		max_2506.textContent = 'Thema opslaan…'
		try {
			await yannick_6276('owner-profile-themes-save', {
				id: document.getElementById('wout_8560').value,
				name: document.getElementById('jasmine_4651').value,
				navigation: document.getElementById('bas_1848').value,
				background: document.getElementById('niels_3027').value,
				font: document.getElementById('amber_5289').value,
				isVisible: document.getElementById('casper_9416').checked
			})
			vera_9887()
			await tessa_6199()
			max_2506.textContent = 'Thema opgeslagen.'
		} catch (mila_4485) {
			max_2506.textContent = `Thema opslaan mislukt: ${mila_4485.message}`
		} finally {
			xander_5531.disabled = false
		}
	}
	async function leon_6627(willem_6061) {
		const nina_6044 = willem_6061.target.closest('[data-theme-action]')
		if (!nina_6044 || !dylan_5093) return
		const stefan_7303 = leon_4114.find(sam_8999 => sam_8999.id === nina_6044.dataset.themeId)
		if (!stefan_7303) return
		if (nina_6044.dataset.themeAction === 'edit') {
			document.getElementById('wout_8560').value = stefan_7303.id
			document.getElementById('jasmine_4651').value = stefan_7303.name
			document.getElementById('bas_1848').value = stefan_7303.navigation
			document.getElementById('niels_3027').value = stefan_7303.background
			document.getElementById('amber_5289').value = stefan_7303.font
			document.getElementById('casper_9416').checked = stefan_7303.is_visible
			document.getElementById('jasmine_4651').focus()
			return
		}
		const lotte_4111 = document.getElementById('hans_8694')
		if (nina_6044.dataset.themeAction === 'visibility') {
			try {
				await yannick_6276('owner-profile-themes-save', {
					id: stefan_7303.id,
					name: stefan_7303.name,
					navigation: stefan_7303.navigation,
					background: stefan_7303.background,
					font: stefan_7303.font,
					isVisible: !stefan_7303.is_visible
				})
				await tessa_6199()
			} catch (kevin_8729) {
				lotte_4111.textContent = `Thema aanpassen mislukt: ${kevin_8729.message}`
			}
			return
		}
		if (nina_6044.dataset.themeAction === 'delete' && confirm(`Thema "${stefan_7303.name}" verwijderen?`)) {
			lotte_4111.textContent = 'Thema verwijderen…'
			try {
				await yannick_6276('owner-profile-themes-delete', {
					id: stefan_7303.id
				})
				await tessa_6199()
				lotte_4111.textContent = 'Thema verwijderd.'
			} catch (ben_2682) {
				lotte_4111.textContent = `Thema verwijderen mislukt: ${ben_2682.message}`
			}
		}
	}
	function dylan_2486() {
		if (document.getElementById(eva_1425)) return
		const lars_6206 = document.createElement('style')
		lars_6206.id = `${eva_1425}-style`
		lars_6206.textContent = `
      #${eva_1425} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#bas_8002;--chat-surface:#noah_2420;
        --chat-subtle:#bas_9488;--chat-accent:#yannick_4284;--chat-accent-hover:#jasmine_6252;
        position:fixed;inset:0;z-index:100001;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.48);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }

      #${eva_1425}[data-theme="dark"] {
        --chat-ink:#katie_6482;--chat-muted:#ben_3476;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#ben_8934;--chat-accent-hover:#wout_6149;
      }
      #${eva_1425}[data-theme="dark"] .gg-chat-card { border-color:#37414f;box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${eva_1425}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${eva_1425}[data-theme="dark"] .gg-chat-close { border-color:var(--chat-line);background:var(--chat-surface);color:var(--chat-muted); }
      #${eva_1425}[data-theme="dark"] .gg-chat-close:hover { border-color:#4a5667;background:#2a3441;color:var(--chat-ink); }
      #${eva_1425}[data-theme="dark"] .gg-chat-input,
      #${eva_1425}[data-theme="dark"] .gg-chat-owner-row select { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${eva_1425}[data-theme="dark"] .gg-chat-input::placeholder { color:#8995a5; }
      #${eva_1425}[data-theme="dark"] .gg-chat-messages,
      #${eva_1425}[data-theme="dark"] .gg-chat-word-alert-list,
      #${eva_1425}[data-theme="dark"] .gg-chat-logs { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${eva_1425}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${eva_1425}[data-theme="dark"] .gg-chat-content,
      #${eva_1425}[data-theme="dark"] .gg-chat-log-content { color:#sam_4428; }
      #${eva_1425}[data-theme="dark"] .gg-chat-time,
      #${eva_1425}[data-theme="dark"] .gg-chat-owner-account small { color:#lars_3089; }
      #${eva_1425}[data-theme="dark"] .gg-chat-mod { border-color:#414c5b;background:#252f3b;color:#aaron_5688; }
      #${eva_1425}[data-theme="dark"] .gg-chat-mod:hover { border-color:#536174;background:#303b49; }
      #${eva_1425}[data-theme="dark"] .gg-chat-userbar { border-color:var(--chat-line);background:#1a222c;color:var(--chat-muted); }
      #${eva_1425}[data-theme="dark"] .gg-chat-admin-tools { border-color:var(--chat-line); }
      #${eva_1425}[data-theme="dark"] .gg-chat-word-alert,
      #${eva_1425}[data-theme="dark"] .gg-chat-log { border-color:var(--chat-line); }
      #${eva_1425}[data-theme="dark"] .gg-chat-word-alert small,
      #${eva_1425}[data-theme="dark"] .gg-chat-log-meta { color:var(--chat-muted); }
      #${eva_1425}[data-theme="dark"] #ruben_8739:not([hidden]) { color:var(--chat-muted); }
      #${eva_1425}[data-theme="dark"] .gg-chat-message-status.error { color:#eva_2080; }
      #${eva_1425}.open { display:flex; }
      #${eva_1425}.fullscreen { padding:0; }
      #${roos_7874} {
        --chat-accent:#yannick_4284;--chat-accent-hover:#jasmine_6252;
        position:fixed;inset:0;z-index:100002;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#202938;
      }
      #${roos_7874}.open { display:flex; }
      #${roos_7874} * { box-sizing:border-box; }
      #${roos_7874} [hidden] { display:none !important; }
      .gg-chat-name-card {
        width:min(410px,100%);padding:24px;border:1px solid #wout_6811;border-radius:12px;
        background:#max_9176;box-shadow:0 18px 55px rgba(16,24,40,.24);
      }
      .gg-chat-name-card h2 { margin:0 0 8px;font-size:1.2rem; }
      .gg-chat-name-card p { margin:0 0 16px;color:#697586;font-size:.9rem;line-height:1.45; }
      .gg-chat-name-card .gg-chat-input { width:100%;margin-bottom:12px; }
      .gg-chat-name-card .gg-chat-button {
        display:block;width:100%;min-height:38px;margin-top:2px;
        border:1px solid #yannick_4284;border-radius:5px;background:#yannick_4284;color:#max_9176;
        font:inherit;font-size:.84rem;font-weight:600;cursor:pointer;
      }
      .gg-chat-name-card .gg-chat-button:hover:not(:disabled) { border-color:#jasmine_6252;background:#jasmine_6252; }
      #${roos_7874}[data-step="rules"] .gg-chat-name-card { padding:0;overflow:hidden;background:#noah_2420; }
      .gg-chat-rules-top { display:flex;align-items:center;gap:16px;padding:22px 28px;background:#2b2f36;color:#stefan_6872; }
      .gg-chat-rules-top svg { width:62px;height:auto;flex:none;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25)); }
      .gg-chat-name-card .gg-chat-rules-top h2 { margin:0;color:#max_9176;font-size:1.5rem;font-weight:800;letter-spacing:-.02em; }
      .gg-chat-name-card .gg-chat-rules-top p { margin:2px 0 0;color:#thomas_4865;font-size:.88rem; }
      .gg-chat-rules-list { flex:1;min-height:0;max-height:min(46vh,420px);overflow:auto;margin:0;padding:8px 28px 4px;list-style:none; }
      .gg-chat-rules-list li { display:flex;align-items:flex-start;gap:14px;padding:13px 0;border-bottom:1px solid #bas_8002;color:#22252b;font-size:.95rem;line-height:1.45;overflow-wrap:anywhere; }
      .gg-chat-rules-list li:last-child { border-bottom:0; }
      .gg-chat-rules-list li b { flex:none;display:grid;width:27px;height:27px;place-items:center;border-radius:50%;background:#yannick_4284;color:#max_9176;font-size:.8rem; }
      .gg-chat-rules-list li span { padding-top:3px; }
      .gg-chat-rules-foot { display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 28px 22px; }
      #${roos_7874}[data-step="rules"] .gg-chat-rules-foot #yara_2741 { width:auto;flex:none; }
      .gg-chat-rules-foot .gg-chat-rules-countdown { margin:0 !important;flex:1 1 180px;color:#8b8479 !important;font-size:.8rem !important;text-align:left !important; }
      #${roos_7874}[data-step="rules"] .gg-chat-rules-foot #yara_2741 { align-self:auto;border-color:#yannick_4284;background:#yannick_4284;opacity:1; }
      #${roos_7874}[data-step="rules"] .gg-chat-rules-foot #yara_2741:hover:not(:disabled) { border-color:#jasmine_6252;background:#jasmine_6252; }
      #${roos_7874}[data-step="rules"] .gg-chat-rules-foot #yara_2741:disabled { border-color:#isa_1517;background:#isa_1517;color:#9d958a;opacity:1; }
      .gg-chat-rules-copy { min-height:130px;max-height:min(48vh,430px);overflow:auto;margin:12px 0;padding:16px;border:1px solid #noah_6720;border-radius:8px;background:#hans_1746;color:#354154;font-size:.88rem;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere; }
      .gg-chat-name-card textarea { width:100%;min-height:130px;resize:vertical;padding:9px;border:1px solid #isa_6382;border-radius:5px;font:inherit;font-size:.82rem;line-height:1.45; }
      .gg-chat-name-card .gg-chat-rules-countdown { min-height:1.2em;margin:8px 0;color:#697586;text-align:center;font-size:.8rem; }
      .gg-chat-name-card .gg-chat-button:disabled { cursor:wait;opacity:.58; }
      #${roos_7874}[data-step="rules"] .gg-chat-name-card { width:min(600px,calc(100vw - 32px));max-height:min(82vh,700px);display:flex;flex-direction:column; }
      #${roos_7874}[data-step="rules"] #leon_6768 { display:flex;min-height:0;flex-direction:column; }
      #${roos_7874}[data-step="rules"] #leon_6768 > p { margin-bottom:8px; }
      #${roos_7874}[data-step="rules"] .gg-chat-rules-copy { flex:1; }
      #${roos_7874}[data-step="rules"] #yara_2741 { align-self:flex-end;min-width:190px;min-height:40px;border-radius:7px; }
      #${roos_7874}[data-step="rules"] .gg-chat-rules-countdown { text-align:left; }
      #thomas_2486 { position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(24,32,45,.5);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#202938; }
      #thomas_2486.open { display:flex; }
      #thomas_2486 * { box-sizing:border-box; }
      #thomas_2486 [hidden] { display:none !important; }

      .gg-chat-profile-card {
        position:relative;
        width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;
        border-radius:12px;background:var(--profile-background,#max_9176);color:var(--profile-text,#202938);
        box-shadow:0 18px 48px rgba(0,0,0,.2);
        font-family:var(--profile-font,system-ui,sans-serif);
        border:1px solid var(--profile-section-border,rgba(17,24,39,.12));
      }
      .gg-chat-profile-card * { font-family:var(--profile-font,system-ui,sans-serif); }

      .gg-chat-profile-banner {
        width:100%;height:124px;object-fit:cover;display:block;
        border-radius:12px 12px 0 0;
      }
      .gg-chat-profile-banner-placeholder {
        width:100%;height:124px;border-radius:12px 12px 0 0;
        background:linear-gradient(135deg,var(--profile-color,#yannick_4284) 0%,var(--profile-background,#6b8fd6) 100%);
      }

      .gg-chat-profile-inner {
        padding:0 22px 22px;
      }
      .gg-chat-profile-content {
        display:grid;gap:18px;
      }
      .gg-chat-profile-identity {
        display:flex;align-items:center;gap:16px;
        min-width:0;margin-top:-36px;padding-right:42px;
      }
      .gg-chat-profile-identity-copy {
        display:grid;gap:5px;min-width:0;padding-top:36px;
      }
      .gg-chat-profile-avatar {
        display:flex;align-items:center;justify-content:center;
        width:80px;height:80px;flex-shrink:0;
        border-radius:50%;border:4px solid var(--profile-background,#max_9176);
        background:var(--avatar-color,#4267a8);
        color:#max_9176;font-size:1.3rem;font-weight:700;line-height:1;
        text-align:center;object-fit:cover;
        box-shadow:0 1px 4px rgba(0,0,0,.16);
      }

      #thomas_2486 .gg-chat-profile-close {
        position:absolute;top:12px;right:12px;z-index:1;
        width:32px;height:32px;border:1px solid rgba(255,255,255,.55);border-radius:50%;
        background:rgba(17,24,39,.58);color:#max_9176;
        font-size:18px;line-height:1;cursor:pointer;
        display:grid;place-items:center;
        backdrop-filter:blur(4px);
      }
      #thomas_2486 .gg-chat-profile-close:hover { background:rgba(17,24,39,.78); }

      .gg-chat-profile-name {
        overflow:hidden;margin:0;color:var(--profile-text,#202938);font-size:1.15rem;font-weight:700;
        letter-spacing:-.025em;line-height:1.2;text-overflow:ellipsis;
      }
      .gg-chat-profile-status {
        min-height:1em;color:var(--profile-muted,#5f6875);font-size:.82rem;line-height:1.4;
      }
      .gg-chat-profile-bio { margin:6px 0 0;color:var(--profile-muted,#5f6875);font-size:.8rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere; }

      .gg-chat-profile-section {
        padding:13px 15px;
        border:1px solid var(--profile-section-border,rgba(17,24,39,.12));border-radius:8px;
        background:var(--profile-section-background,rgba(255,255,255,.55));
      }
      .gg-chat-profile-section h3 {
        margin:0 0 10px;color:var(--profile-muted,#616b78);font-size:.7rem;font-weight:650;
        letter-spacing:.045em;text-transform:uppercase;
      }
      .gg-chat-profile-roles { display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-profile-role {
        padding:4px 10px;border-radius:5px;
        background:var(--profile-role-background,rgba(255,255,255,.7));color:var(--profile-text,#374151);
        font-size:.74rem;font-weight:600;
        border:1px solid var(--profile-section-border,rgba(17,24,39,.12));
      }

      .gg-chat-profile-save {
        display:inline-flex;align-items:center;gap:6px;
        justify-content:center;min-height:36px;padding:8px 15px;
        border:none;border-radius:6px;
        background:var(--profile-color,#yannick_4284);color:var(--profile-action-text,#max_9176);
        font:inherit;font-size:.78rem;font-weight:600;cursor:pointer;
        transition:opacity .15s;
      }
      .gg-chat-profile-save:hover { opacity:.88; }
      #thomas_2486 .gg-chat-profile-content > .gg-chat-profile-save { justify-self:start;min-height:32px;padding:6px 12px;font-size:.75rem;line-height:1.2; }
      .gg-chat-profile-save:disabled,.gg-chat-profile-edit button:disabled { cursor:wait;opacity:.5; }

      .gg-chat-profile-card.is-editing { width:min(560px,100%); }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section {
        padding:20px;border-color:#lars_2924;border-radius:14px;background:#max_9176;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section h3 {
        margin:0;color:#202938;font-size:1.2rem;font-weight:700;letter-spacing:-.025em;text-transform:none;
      }
      .gg-chat-profile-edit-intro { margin:-8px 0 2px;color:#667085;font-size:.82rem;line-height:1.5; }
      .gg-chat-profile-edit { display:grid;gap:14px; }
      .gg-chat-profile-edit-fields { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px; }
      .gg-chat-profile-edit-fields > label:first-child,
      .gg-chat-profile-edit-fields > .gg-chat-profile-status-notice { grid-column:1/-1; }
      .gg-chat-profile-edit-fields > .gg-chat-profile-bio-field { grid-column:1/-1; }
      .gg-chat-profile-edit label { display:grid;gap:6px;color:#344054;font-size:.78rem;font-weight:600; }
      .gg-chat-profile-edit label small { color:#667085;font-size:.7rem;font-weight:400;line-height:1.4; }
      .gg-chat-profile-edit textarea[name="bio"] { min-height:88px;padding:9px;border:1px solid #jelle_6365;border-radius:6px;background:#max_9176;color:#202938;font:inherit;font-weight:400;resize:vertical; }
      .gg-chat-profile-setting-heading { display:flex;align-items:center;gap:7px;margin:0;color:#344054;font-size:.82rem;font-weight:650; }
      .gg-chat-profile-setting-icon {
        display:grid;width:24px;height:24px;flex:none;place-items:center;
        border:1px solid #lars_8545;border-radius:7px;background:#ines_8584;color:#yannick_4284;
      }
      .gg-chat-profile-setting-icon svg { display:block;width:14px;height:14px; }
      .gg-chat-profile-edit input[type="text"],
      .gg-chat-profile-edit textarea {
        width:100%;min-height:42px;padding:9px 11px;
        border:1px solid #jelle_6365;border-radius:9px;
        background:#max_9176;color:#101828;font:inherit;font-size:.86rem;
        outline:none;
        transition:border-color .15s,box-shadow .15s;
      }
      .gg-chat-profile-edit input[type="text"]:focus,
      .gg-chat-profile-edit textarea:focus,
      .gg-chat-profile-edit select:focus {
        border-color:#ben_8934;box-shadow:0 0 0 3px rgba(255,82,14,.13);
      }
      .gg-chat-profile-edit textarea { min-height:66px;resize:vertical; }
      .gg-chat-profile-edit input[type="color"] {
        width:100%;height:42px;padding:5px;
        border:1px solid #jelle_6365;border-radius:9px;background:#max_9176;cursor:pointer;
      }
      .gg-chat-profile-edit select {
        width:100%;min-height:42px;padding:8px 10px;
        border:1px solid #jelle_6365;border-radius:9px;
        background:#max_9176;color:#101828;font:inherit;font-size:.84rem;
        outline:none;
      }
      .gg-chat-profile-edit-appearance,
      .gg-chat-profile-photo {
        display:grid;gap:10px;padding:14px;
        border:1px solid #lars_4460;border-radius:12px;background:#olivia_8182;
      }
      .gg-chat-profile-edit-appearance h4 { color:#344054; }
      .gg-chat-profile-edit-appearance > p { margin:-5px 0 2px;color:#667085;font-size:.72rem;line-height:1.45; }
      .gg-chat-profile-photo strong,
      .gg-chat-profile-banner-section strong { color:#344054;font-size:.82rem; }
      .gg-chat-profile-photo input[type="file"],
      .gg-chat-profile-banner-section input[type="file"] {
        max-width:100%;color:#475467;font:inherit;font-size:.76rem;
      }
      .gg-chat-profile-photo input[type="file"]::file-selector-button,
      .gg-chat-profile-banner-section input[type="file"]::file-selector-button {
        margin-right:9px;padding:7px 10px;border:1px solid #jelle_6365;border-radius:7px;
        background:#max_9176;color:#344054;font:inherit;font-weight:600;cursor:pointer;
      }
      .gg-chat-profile-photo-preview { width:60px;height:60px;border-radius:50%;object-fit:cover;border:2px solid #max_9176;box-shadow:0 1px 4px rgba(16,24,40,.16); }
      .gg-chat-profile-photo-preview.gg-chat-avatar-fallback { display:grid;place-items:center;font-size:.9rem; }
      .gg-chat-profile-status-notice { margin:0;color:#667085;font-size:.74rem;line-height:1.45; }
      .gg-chat-profile-role-list { display:grid;gap:5px;max-height:130px;overflow:auto; }
      .gg-chat-profile-role-list label { display:flex;align-items:center;gap:7px;color:var(--profile-text,#374151);font-size:.76rem; }
      .gg-chat-profile-message { min-height:1em;color:#667085;font-size:.74rem;line-height:1.4; }
      .gg-chat-profile-card.is-editing { background:#max_9176;color:#202938; }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section h3,
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit label,
      .gg-chat-profile-card.is-editing .gg-chat-profile-photo strong,
      .gg-chat-profile-card.is-editing .gg-chat-profile-banner-section strong {
        color:#374151;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-setting-heading { color:#344054; }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-profile-save {
        min-height:42px;padding:9px 16px;border-radius:9px;
        background:#yannick_4284;color:#max_9176;font-size:.84rem;font-weight:650;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-mod {
        min-height:40px;padding:8px 12px;border:1px solid #jelle_6365;border-radius:9px;
        background:#max_9176;color:#344054;font-size:.78rem;font-weight:600;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-mod:hover {
        border-color:#kevin_5250;background:#ben_8619;color:#jasmine_6252;
      }
      .gg-chat-profile-edit-actions {
        position:sticky;bottom:0;z-index:2;display:flex;justify-content:flex-end;gap:8px;
        margin:0 -20px -20px;padding:12px 20px 14px;border-top:1px solid #nina_3843;
        background:rgba(255,255,255,.96);backdrop-filter:blur(8px);
      }
      .gg-chat-profile-edit-actions .gg-chat-profile-message {
        min-width:0;flex:1;margin-right:auto;align-self:center;overflow-wrap:anywhere;
      }
      .gg-chat-profile-trigger { padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:inherit;cursor:pointer; }
      .gg-chat-profile-trigger:hover { text-decoration:underline;text-decoration-color:#9ca3af;text-underline-offset:2px; }

      .gg-chat-profile-banner-section {
        display:grid;gap:10px;padding:14px;
        border:1px solid #lars_4460;border-radius:12px;background:#olivia_8182;
      }
      .gg-chat-profile-banner-preview { width:100%;height:92px;object-fit:cover;border-radius:9px;display:block; }
      .gg-chat-profile-banner-actions { display:grid;gap:8px;align-items:start; }
      .gg-chat-profile-banner-note { margin:-6px 0 0;color:#667085;font-size:.74rem;line-height:1.45; }

      @media(max-width:480px) {
        #thomas_2486 { padding:8px; }
        .gg-chat-profile-card { max-height:calc(100vh - 16px); }
        .gg-chat-profile-inner { padding-right:16px;padding-left:16px; }
        .gg-chat-profile-banner,.gg-chat-profile-banner-placeholder { height:108px; }
        .gg-chat-profile-identity { gap:12px; }
        .gg-chat-profile-avatar { width:68px;height:68px; }
        .gg-chat-profile-identity-copy { padding-top:30px; }
        .gg-chat-profile-edit-fields { grid-template-columns:1fr; }
        .gg-chat-profile-edit-fields > label:first-child,
        .gg-chat-profile-edit-fields > .gg-chat-profile-status-notice { grid-column:auto; }
        .gg-chat-profile-card.is-editing .gg-chat-profile-section { padding:16px; }
        .gg-chat-profile-edit-actions { margin:0 -16px -16px;padding:10px 16px 12px; }
      }
      .gg-chat-avatar-trigger { flex:none;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer; }
      .gg-chat-avatar-trigger .gg-chat-avatar { display:block; }
      .gg-chat-block-screen { position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:32px;background:#2b2f36;color:#stefan_6872;text-align:center;overflow:auto;font-family:inherit; }
      .gg-chat-block-screen[hidden] { display:none; }
      .gg-chat-block-rossi { width:clamp(120px,20vw,190px);height:auto;filter:drop-shadow(0 6px 0 rgba(0,0,0,.25)); }
      .gg-chat-block-screen h3 { margin:6px 0 0;font-size:clamp(1.8rem,5vw,3rem);font-weight:800;color:#max_9176; }
      .gg-chat-block-screen p { margin:0;font-size:clamp(.95rem,2vw,1.2rem);line-height:1.5;max-width:560px;color:#anouk_7249; }
      .gg-chat-block-timer { display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:6px 26px;margin:14px 0 6px; }
      .gg-chat-block-unit { display:flex;align-items:baseline;gap:7px; }
      .gg-chat-block-unit strong { font-variant-numeric:tabular-nums;font-size:clamp(2.4rem,9vw,5rem);line-height:1;font-weight:800;color:#ward_8979; }
      .gg-chat-block-unit span { font-size:clamp(.9rem,2vw,1.2rem);color:#anouk_7249; }
      .gg-chat-block-reason { margin-top:8px !important;padding-left:12px;border-left:3px solid #yannick_4284;text-align:left;color:#stefan_6872 !important; }
      .gg-chat-block-reason[hidden] { display:none; }
      .gg-chat-block-screen .gg-chat-button { margin-top:18px; }
      .gg-chat-auth .gg-chat-auth-provider { background:var(--chat-surface) !important;border-color:var(--chat-line) !important;color:var(--chat-ink) !important; }
      .gg-chat-auth .gg-chat-auth-provider:hover:not(:disabled) { background:var(--chat-subtle) !important;border-color:#milo_8311 !important; }
      .gg-chat-auth .gg-chat-auth-provider--github { background:#24292f !important;border-color:#24292f !important;color:#max_9176 !important; }
      .gg-chat-auth .gg-chat-auth-provider--github:hover:not(:disabled) { background:#3b424a !important;border-color:#3b424a !important; }
      .gg-chat-auth .gg-chat-auth-provider--discord { background:#5865f2 !important;border-color:#5865f2 !important;color:#max_9176 !important; }
      .gg-chat-auth .gg-chat-auth-provider--discord:hover:not(:disabled) { background:#4752c4 !important;border-color:#4752c4 !important; }
      .gg-chat-close { padding:0 !important;font-size:0 !important; }
      .gg-chat-close svg { display:block;pointer-events:none; }
      .gg-chat-block-close { position:absolute;top:16px;right:16px;border-color:#4a5160 !important;background:#353a44 !important;color:#stefan_6872 !important; }
      .gg-chat-restriction { padding:10px 12px;border:1px solid #alex_8499;border-radius:6px;background:#katie_4233;color:#8a2730;font-size:.8rem;line-height:1.45;white-space:pre-wrap; }
      #${eva_1425} * { box-sizing:border-box; }
      .gg-chat-card {
        width:min(980px,100%);height:min(840px,calc(100vh - 24px));max-height:94vh;
        min-height:min(500px,calc(100vh - 32px));display:flex;flex-direction:column;overflow:hidden;
        border:1px solid var(--chat-line);border-radius:14px;background:var(--chat-surface);
        color:var(--chat-ink);box-shadow:0 18px 55px rgba(16,24,40,.24);
      }
      #${eva_1425}.fullscreen .gg-chat-card { width:100%;height:100%;max-height:none;min-height:0;border:0;border-radius:0; }
      .gg-chat-head { display:flex;align-items:center;gap:9px;flex:none;padding:13px 17px;border-bottom:1px solid var(--chat-line); }
      .gg-chat-presence { position:relative;display:inline-flex;flex:none;align-items:center;gap:6px;margin-right:auto;padding:4px 7px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-subtle);color:var(--chat-muted);font:inherit;font-size:.69rem;font-weight:600;text-align:left;line-height:normal;white-space:nowrap;cursor:help; }
      .gg-chat-presence-icon { display:block;width:14px;height:14px;flex:none; }
      .gg-chat-presence-tooltip { position:absolute;top:calc(100% + 7px);left:0;z-index:10;display:none;width:max-content;min-width:190px;max-width:min(320px,calc(100vw - 40px));max-height:240px;overflow:auto;padding:10px 12px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-ink);box-shadow:0 8px 24px rgba(16,24,40,.18);white-space:normal; }
      .gg-chat-presence:hover .gg-chat-presence-tooltip,.gg-chat-presence:focus .gg-chat-presence-tooltip { display:block; }
      .gg-chat-presence-tooltip strong { display:block;margin-bottom:6px;font-size:.75rem; }
      .gg-chat-presence-tooltip-status { display:block;color:var(--chat-muted);font-size:.75rem; }
      .gg-chat-presence-tooltip-list { display:grid;gap:4px;font-size:.78rem; }
      .gg-chat-title { flex:1;font-size:.96rem;font-weight:600;color:var(--chat-ink); }
      #${eva_1425}[data-view="chat"] .gg-chat-title { display:none; }
      #${eva_1425}[data-view="chat"] .gg-chat-head { justify-content:flex-end; }
      .gg-chat-theme { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer; }
      .gg-chat-theme:hover { border-color:#milo_8311;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-theme svg { width:16px;height:16px; }
      .gg-chat-theme-setting { display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 11px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle); }
      .gg-chat-theme-setting-copy { display:grid;gap:3px; }
      .gg-chat-theme-setting-copy strong { color:var(--chat-ink);font-size:.76rem;font-weight:600; }
      .gg-chat-theme-setting-status { color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-room-setting { display:grid;gap:6px; }
      .gg-chat-room-setting > strong { color:var(--chat-ink);font-size:.76rem;font-weight:600; }
      .gg-chat-theme-setting .gg-chat-theme { position:relative;width:44px;height:26px;margin:0;padding:0;border-radius:999px;background:#aaron_8996;transition:background .15s,border-color .15s; }
      .gg-chat-theme-setting .gg-chat-theme:hover { border-color:#finn_9145;background:#kevin_1890; }
      .gg-chat-theme-setting .gg-chat-theme svg { display:none; }
      .gg-chat-theme-setting .gg-chat-theme::after { position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#max_9176;box-shadow:0 1px 3px rgba(0,0,0,.2);content:"";transition:transform .15s; }
      #${eva_1425}[data-theme="dark"] .gg-chat-theme-setting .gg-chat-theme { border-color:var(--chat-accent);background:var(--chat-accent); }
      #${eva_1425}[data-theme="dark"] .gg-chat-theme-setting .gg-chat-theme::after { transform:translateX(18px); }
      .gg-chat-topbar-menu { position:relative;width:140px;flex:0 0 140px; }
      .gg-chat-topbar-menu-toggle { display:inline-flex;width:100%;min-width:0;align-items:center;gap:7px;min-height:40px;padding:0 12px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.72rem;white-space:nowrap;list-style:none;user-select:none;cursor:pointer; }
      .gg-chat-topbar-menu-toggle:hover,.gg-chat-topbar-menu[open] > .gg-chat-topbar-menu-toggle { border-color:#milo_8311;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-topbar-menu-toggle::-webkit-details-marker { display:none; }
      .gg-chat-topbar-menu-toggle::after { display:block;width:5px;height:5px;flex:none;margin-left:auto;border-right:1px solid currentColor;border-bottom:1px solid currentColor;content:"";transform:rotate(45deg) translateY(-2px); }
      .gg-chat-topbar-menu-icon { display:block;width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round; }
      .gg-chat-topbar-menu-panel { position:absolute;top:calc(100% + 8px);right:0;z-index:20;display:grid;gap:5px;width:max-content;min-width:190px;max-width:calc(100vw - 32px);max-height:min(65vh,480px);overflow:auto;padding:8px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-surface);box-shadow:0 10px 28px rgba(16,24,40,.18); }
      .gg-chat-topbar-menu:not([open]) > .gg-chat-topbar-menu-panel { display:none; }
      .gg-chat-topbar-menu-panel .gg-chat-mod { width:100%;min-height:36px;text-align:left; }
      .gg-chat-room-topbar { display:flex;width:100%;min-width:0;height:40px;align-items:center;gap:7px;padding:0 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted); }
      .gg-chat-room-topbar:focus-within { border-color:var(--chat-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--chat-accent) 15%,transparent); }
      .gg-chat-room-topbar svg { display:block;width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round; }
      .gg-chat-room-topbar select { width:1px;min-width:0;max-width:100%;flex:1 1 0;height:36px;padding:0 4px;border:0;background:transparent;color:var(--chat-ink);font:inherit;font-size:.72rem;outline:0; }
      .gg-chat-room-topbar select:focus { outline:0; }
      .gg-chat-settings-panel .gg-chat-mod { width:100%;min-height:36px;text-align:left; }
      .gg-chat-settings-toggle { display:grid;width:34px;height:34px;place-items:center;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer;transition:background .15s,border-color .15s,color .15s; }
      .gg-chat-settings-toggle:hover,.gg-chat-settings-toggle[aria-expanded="true"] { border-color:#milo_8311;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-settings-toggle svg { display:block;width:19px;height:19px; }
      .gg-chat-settings-panel { position:absolute;top:calc(100% + 6px);right:17px;z-index:3;display:grid;width:min(290px,calc(100vw - 48px));max-height:75vh;overflow:auto;gap:12px;padding:14px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-ink);box-shadow:0 8px 24px rgba(16,24,40,.18); }
      .gg-chat-settings-panel[hidden] { display:none !important; }
      .gg-chat-head { position:relative; }
      .gg-chat-settings-panel > strong { font-size:.84rem;font-weight:600; }
      .gg-chat-preference { display:grid;gap:5px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-preference input[type="text"] { width:100%;height:34px;padding:0 9px;border:1px solid #isa_6382;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.8rem; }
      .gg-chat-preference input[type="file"] { max-width:100%;font-size:.7rem; }
      .gg-chat-preference input[type="text"]:disabled { opacity:.7;cursor:not-allowed; }
      .gg-chat-preference input[type="color"] { width:100%;height:34px;padding:3px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface);cursor:pointer; }
      .gg-chat-preference-check { display:flex;align-items:center;gap:8px;color:var(--chat-ink);font-size:.76rem;cursor:pointer; }
      .gg-chat-preference-check input { accent-color:var(--chat-accent); }
      .gg-chat-fullscreen { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer; }
      .gg-chat-fullscreen:hover { border-color:#milo_8311;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-fullscreen svg { width:16px;height:16px; }
      .gg-chat-close { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);font-size:20px;line-height:1;cursor:pointer; }
      .gg-chat-close:hover { background:var(--chat-subtle);border-color:#milo_8311;color:var(--chat-ink); }
      .gg-chat-body { display:flex;flex:1;min-height:0;flex-direction:column;gap:7px;overflow:auto;padding:10px 12px; }
      .gg-chat-auth { display:grid;flex:1;align-content:center;justify-items:center;gap:14px; }
      .gg-chat-auth-card { display:grid;grid-template-columns:1fr 1fr;width:min(780px,100%);overflow:hidden;border:1px solid var(--chat-line);border-radius:16px;background:var(--chat-surface);box-shadow:0 10px 32px rgba(16,24,40,.12); }
      .gg-chat-auth-side { display:flex;flex-direction:column;justify-content:center;gap:6px;padding:clamp(22px,5vw,44px);background:#2b2f36;color:#stefan_6872; }
      .gg-chat-auth-rossi { width:clamp(90px,14vw,130px);height:auto;margin-bottom:14px;filter:drop-shadow(0 5px 0 rgba(0,0,0,.25)); }
      .gg-chat-auth-side strong { font-size:1.5rem;font-weight:800;letter-spacing:-.02em; }
      .gg-chat-auth-side span { color:#thomas_4865;font-size:.88rem; }
      .gg-chat-auth-main { display:grid;align-content:center;gap:16px;padding:clamp(22px,5vw,44px);text-align:left; }
      @media (max-width:620px) { .gg-chat-auth-card { grid-template-columns:1fr; } .gg-chat-auth-side { flex-direction:row;align-items:center;flex-wrap:wrap;gap:4px 14px; } .gg-chat-auth-rossi { width:64px;margin:0; } .gg-chat-auth-side span { flex-basis:100%; } }
      .gg-chat-auth-intro { display:grid;gap:7px; }
      .gg-chat-auth-intro h2 { margin:0;color:var(--chat-ink);font-size:1.35rem;font-weight:700;letter-spacing:-.025em; }
      .gg-chat-auth-intro p { margin:0;color:var(--chat-muted);font-size:.84rem;line-height:1.5; }
      .gg-chat-auth-provider-list { display:grid;gap:9px; }
      .gg-chat-auth-provider { display:flex;min-height:46px;align-items:center;justify-content:center;gap:10px;border-color:var(--chat-line);background:var(--chat-surface);color:var(--chat-ink);font-size:.84rem;font-weight:600; }
      .gg-chat-auth-provider:hover:not(:disabled) { border-color:#milo_8311;background:var(--chat-subtle); }
      .gg-chat-auth-provider svg { width:19px;height:19px;flex:none; }
      .gg-chat-auth-provider--github { border-color:#24292f;background:#24292f;color:#max_9176; }
      .gg-chat-auth-provider--github:hover:not(:disabled) { border-color:#3b424a;background:#3b424a; }
      .gg-chat-auth-provider--discord { border-color:#5865f2;background:#5865f2;color:#max_9176; }
      .gg-chat-auth-provider--discord:hover:not(:disabled) { border-color:#4752c4;background:#4752c4; }
      .gg-chat-auth-note { margin:0;color:var(--chat-muted);font-size:.7rem;line-height:1.45; }
      .gg-chat-auth label,.gg-chat-nickname-label { display:block;margin-bottom:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-input { width:100%;height:35px;padding:0 10px;border:1px solid #isa_6382;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.81rem;outline:none; }
      .gg-chat-input::placeholder { color:#98a2b1; }
      .gg-chat-input:focus { border-color:var(--chat-accent); }
      .gg-chat-buttons { display:flex;grid-column:1/-1;gap:8px; }
      .gg-chat-button { min-height:34px;padding:0 12px;border:1px solid var(--chat-accent);border-radius:5px;background:var(--chat-accent);color:#max_9176;font:inherit;font-size:.76rem;font-weight:550;cursor:pointer; }
      .gg-chat-button:hover:not(:disabled) { border-color:var(--chat-accent-hover);background:var(--chat-accent-hover); }
      .gg-chat-button:focus-visible,.gg-chat-close:focus-visible,.gg-chat-theme:focus-visible,.gg-chat-fullscreen:focus-visible,.gg-chat-settings-toggle:focus-visible,.gg-chat-mod:focus-visible { outline:3px solid rgba(255,82,14,.25);outline-offset:2px; }
      .gg-chat-button:disabled { cursor:wait;opacity:.58; }
      .gg-chat-message-status { min-height:1em;color:var(--chat-muted);font-size:.76rem; }
      .gg-chat-command-help { display:grid;gap:12px;max-height:min(42vh,360px);overflow:auto;padding:12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-surface); }
      .gg-chat-command-help[hidden] { display:none; }
      .gg-chat-command-help-head { display:flex;align-items:center;justify-content:space-between;gap:10px; }
      .gg-chat-command-help-head strong { font-size:.86rem; }
      .gg-chat-command-help-head button { flex:none;border:0;background:transparent;color:var(--chat-muted);font:inherit;font-size:1.2rem;cursor:pointer; }
      .gg-chat-command-help-group { display:grid;gap:6px; }
      .gg-chat-command-help-group h3 { margin:0;color:var(--chat-muted);font-size:.7rem;font-weight:650;text-transform:uppercase;letter-spacing:.04em; }
      .gg-chat-command-help-list { display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px; }
      .gg-chat-command-help-item { display:grid;gap:3px;min-width:0;padding:8px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle);text-align:left;cursor:pointer; }
      .gg-chat-command-help-item:hover,.gg-chat-command-help-item:focus-visible { border-color:var(--chat-accent);outline:0; }
      .gg-chat-command-help-item code { color:var(--chat-accent);font:600 .72rem ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere; }
      .gg-chat-command-help-item span { color:var(--chat-muted);font-size:.68rem; }
      .gg-chat-command-help-note { margin:0;color:var(--chat-muted);font-size:.68rem; }
      #xander_9614:not(:empty) { padding:0; }
      #xander_9614.error { color:#amber_6320; }
      #ruben_8739:not([hidden]) { color:#666;font-size:.76rem; }
      .gg-chat-userbar { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-subtle);color:var(--chat-muted);font-size:.75rem; }
      #maya_5274,#noah_7265 { display:flex;flex:1;min-height:0;flex-direction:column; }
      #noah_7265 { gap:12px; }
      #${ines_8035} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#bas_8002;--chat-surface:#noah_2420;
        --chat-subtle:#bas_9488;--chat-accent:#yannick_4284;--chat-accent-hover:#jasmine_6252;
        position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${ines_8035}.open { display:flex; }
      #${ines_8035}[data-theme="dark"] {
        --chat-ink:#katie_6482;--chat-muted:#ben_3476;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#ben_8934;--chat-accent-hover:#wout_6149;
      }
      #${ines_8035} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${ines_8035} .gg-chat-body { min-height:0; }
      #${ines_8035} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${ines_8035} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${ines_8035} .gg-counting-score-value { color:var(--chat-ink);font-size:1.35rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1; }
      #${ines_8035} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${ines_8035} .gg-counting-status.error { color:#amber_6320; }
      #${ines_8035} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${ines_8035} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${ines_8035} .gg-counting-reactions { display:flex;gap:4px;margin-top:7px; }
      #${ines_8035} .gg-counting-reaction { display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-subtle);font-size:.75rem; }
      #${ines_8035}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${ines_8035}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${ines_8035}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${ines_8035}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${ines_8035}[data-theme="dark"] .gg-chat-content { color:#sam_4428; }
      #${ben_7907} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#bas_8002;--chat-surface:#noah_2420;
        --chat-subtle:#bas_9488;--chat-accent:#yannick_4284;--chat-accent-hover:#jasmine_6252;
        position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${ben_7907}.open { display:flex; }
      #${ben_7907}[data-theme="dark"] {
        --chat-ink:#katie_6482;--chat-muted:#ben_3476;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#ben_8934;--chat-accent-hover:#wout_6149;
      }
      #${ben_7907} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${ben_7907} .gg-chat-body { min-height:0; }
      #${ben_7907} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${ben_7907} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${ben_7907} .gg-counting-score-value { color:var(--chat-ink);font-size:1.35rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1; }
      #${ben_7907} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${ben_7907} .gg-counting-status.error { color:#amber_6320; }
      #${ben_7907} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${ben_7907} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${ben_7907}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${ben_7907}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${ben_7907}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${ben_7907}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${ben_7907}[data-theme="dark"] .gg-chat-content { color:#sam_4428; }
      #${stijn_7882} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#bas_8002;--chat-surface:#noah_2420;
        --chat-subtle:#bas_9488;--chat-accent:#yannick_4284;--chat-accent-hover:#jasmine_6252;
        position:fixed;inset:0;z-index:100004;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${stijn_7882}.open { display:flex; }
      #${stijn_7882}[data-theme="dark"] {
        --chat-ink:#katie_6482;--chat-muted:#ben_3476;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#ben_8934;--chat-accent-hover:#wout_6149;
      }
      #${stijn_7882} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${stijn_7882} .gg-chat-body { min-height:0; }
      #${stijn_7882} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${stijn_7882} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${stijn_7882} .gg-counting-score-value { color:var(--chat-ink);font-size:1.15rem;font-weight:750;line-height:1; }
      #${stijn_7882} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${stijn_7882} .gg-counting-status.error { color:#amber_6320; }
      #${stijn_7882} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${stijn_7882} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${stijn_7882}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${stijn_7882}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${stijn_7882}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${stijn_7882}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${stijn_7882}[data-theme="dark"] .gg-chat-content { color:#sam_4428; }
      @media(max-width:500px) {
        #${ines_8035} { padding:8px; }
        #${ines_8035} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
        #${ben_7907} { padding:8px; }
        #${ben_7907} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
        #${stijn_7882} { padding:8px; }
        #${stijn_7882} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
      }
      .gg-chat-settings { display:flex;align-items:end;flex-wrap:wrap;gap:8px;padding:10px 12px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-subtle); }
      .gg-chat-room { width:190px; }
      .gg-chat-settings .gg-chat-mod { min-height:34px;padding:0 10px;border-radius:7px;font-size:.72rem; }
      .gg-chat-settings .gg-chat-room .gg-chat-nickname-label { margin-bottom:5px;font-weight:600; }
      .gg-chat-settings .gg-chat-input { height:34px;border-radius:7px; }
      .gg-chat-message-toolbar { display:flex;align-items:center;gap:9px;min-width:0;padding:2px 1px; }
      .gg-chat-message-search { flex:1;min-width:0;height:36px;padding:0 11px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem;outline:none; }
      .gg-chat-message-search:focus { border-color:var(--chat-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--chat-accent) 16%,transparent); }
      .gg-chat-message-count { flex:none;color:var(--chat-muted);font-size:.72rem;white-space:nowrap; }
      .gg-chat-jump-latest { flex:none;min-height:32px;padding:0 10px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-accent);font:inherit;font-size:.73rem;font-weight:600;cursor:pointer; }
      .gg-chat-jump-latest:hover { border-color:var(--chat-accent);background:var(--chat-subtle); }
      .gg-chat-jump-latest[hidden] { display:none !important; }
      .gg-chat-messages { flex:1;min-height:220px;overflow:auto;padding:14px 16px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface);scrollbar-color:#wout_9297 transparent;scrollbar-width:thin; }
      .gg-chat-msg-row { display:flex;align-items:center;gap:7px;margin:0 0 8px; }
      .gg-chat-msg-row:last-child { margin-bottom:0; }
      .gg-chat-msg { display:flex;min-width:0;flex:1;align-items:flex-start;gap:10px;padding:11px 13px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface);overflow-wrap:anywhere; }
      .gg-chat-msg-pinned { border-inline-start:3px solid var(--chat-accent); }
      .gg-chat-pinned { display:grid;gap:6px;padding:8px 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-subtle); }
      .gg-chat-pinned[hidden] { display:none !important; }
      .gg-chat-blocked-msg .gg-chat-msg { border-left:3px solid #olivia_5658;background:rgba(192,57,43,.07); }
      .gg-chat-blocked-tag { margin-left:6px;padding:1px 6px;border-radius:4px;background:#olivia_5658;color:#max_9176;font-size:.62rem;font-weight:650; }
      .gg-chat-blocked-line { display:flex;align-items:baseline;gap:10px;flex-wrap:wrap; }
      .gg-chat-blocked-line .gg-chat-content { opacity:.8; }
      .gg-chat-allow-blocked { border:0;background:transparent;color:var(--chat-accent,#1a73e8);font:inherit;font-size:.74rem;font-weight:650;cursor:pointer; }
      .gg-chat-allow-blocked:hover { text-decoration:underline; }
      .gg-chat-allow-blocked:disabled { opacity:.6;cursor:default; }
      .gg-chat-pinned-item { display:flex;align-items:center;gap:8px;min-width:0;font-size:.72rem;color:var(--chat-muted); }
      .gg-chat-pinned-content { min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--chat-ink); }
      .gg-chat-pinned-remove { flex:none;padding:3px 7px;border:1px solid var(--chat-line);border-radius:4px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.67rem;cursor:pointer; }
      .gg-chat-pinned-remove:hover { color:var(--chat-ink); }
      .gg-chat-msg-row:hover .gg-chat-msg { border-color:#milo_8311; }
      .gg-chat-msg-body { min-width:0;flex:1; }
      .gg-chat-reply-quote { margin:0 0 5px;padding:5px 8px;border-left:3px solid var(--chat-accent);border-radius:3px;background:var(--chat-subtle);color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-reply-quote strong { display:block;margin-bottom:2px;color:var(--chat-ink); }
      .gg-chat-reaction-list { display:flex;flex-wrap:wrap;gap:4px;margin-top:7px; }
      .gg-chat-reaction { display:inline-flex;min-width:38px;min-height:28px;align-items:center;justify-content:center;gap:5px;padding:2px 7px;border:1px solid #noah_8116;border-radius:4px;background:#hans_1746;color:var(--chat-ink);font:inherit;font-size:.76rem;cursor:pointer; }
      .gg-chat-reaction-emoji { font-size:.95rem;line-height:1; }
      .gg-chat-reaction-count { min-width:1ch;color:#525e6d;font-size:.72rem;font-weight:600;line-height:1; }
      .gg-chat-reaction:hover { border-color:#dylan_6028;background:#yvonne_4235; }
      .gg-chat-reaction[aria-pressed="true"] { border-color:#6a89c6;background:#quinn_6676;color:#244b8c; }
      .gg-chat-reaction[aria-pressed="true"] .gg-chat-reaction-count { color:#244b8c; }
      #${eva_1425}[data-theme="dark"] .gg-chat-reaction { border-color:#465263;background:#252e39;color:#ben_3818; }
      #${eva_1425}[data-theme="dark"] .gg-chat-reaction-count { color:#sara_7237; }
      #${eva_1425}[data-theme="dark"] .gg-chat-reaction:hover { border-color:#75849a;background:#303a47; }
      #${eva_1425}[data-theme="dark"] .gg-chat-reaction[aria-pressed="true"] { border-color:#829ee8;background:#303e55;color:#sofia_4803; }
      #${eva_1425}[data-theme="dark"] .gg-chat-reaction[aria-pressed="true"] .gg-chat-reaction-count { color:#sofia_4803; }
      .gg-chat-message-controls { position:relative;display:flex;flex:0 0 30px;flex-direction:column;gap:3px; }
      .gg-chat-icon-action { display:grid;width:28px;height:28px;place-items:center;padding:0;border:1px solid transparent;border-radius:4px;background:transparent;color:var(--chat-muted);font-family:inherit;font-size:16px;font-weight:500;line-height:1;cursor:pointer; }
      .gg-chat-icon-action svg { width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round; }
      .gg-chat-icon-action:hover,.gg-chat-icon-action:focus-visible { border-color:var(--chat-line);background:var(--chat-subtle);color:var(--chat-ink);outline:0; }
      #${eva_1425}[data-theme="dark"] .gg-chat-icon-action { color:#ruben_6073; }
      #${eva_1425}[data-theme="dark"] .gg-chat-icon-action:hover { border-color:#465263;background:#252e39;color:#ben_3818; }
      .gg-chat-reaction-picker { position:absolute;z-index:4;right:0;bottom:calc(100% + 5px);display:block;width:min(310px,calc(100vw - 48px));max-height:min(320px,50vh);overflow:auto;padding:6px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface); }
      .gg-chat-reaction-picker[hidden] { display:none; }
      .gg-chat-reply-pending { display:flex;grid-column:1/-1;align-items:center;gap:8px;min-width:0;padding:5px 8px;border-left:3px solid var(--chat-accent);border-radius:4px;background:var(--chat-subtle);font-size:.72rem; }
      .gg-chat-reply-pending span { min-width:0;flex:1;overflow:hidden;color:var(--chat-muted);text-overflow:ellipsis;white-space:nowrap; }
      .gg-chat-reply-pending button { border:0;background:transparent;color:var(--chat-muted);font:inherit;cursor:pointer; }
      .gg-chat-msg-head { display:flex;align-items:center;gap:7px;margin-bottom:3px; }
      .gg-chat-msg-name { font-size:.77rem;font-weight:600;color:var(--chat-ink); }
      .gg-chat-verified { display:inline-grid;width:19px;height:19px;place-items:center;border-radius:50%;background:#4389f5;color:#max_9176;font-size:12px;line-height:1; }
      .gg-chat-avatar { width:38px;height:38px;flex:none;border-radius:50%;object-fit:cover;background:var(--chat-subtle); }
      .gg-chat-avatar-fallback { display:flex !important;align-items:center !important;justify-content:center !important;padding:0 !important;border:0;border-radius:50%;background:linear-gradient(145deg,color-mix(in srgb,var(--avatar-color,#4267a8) 72%,#max_9176),var(--avatar-color,#4267a8));box-shadow:inset 0 0 0 1px rgba(20,35,60,.14);color:#max_9176;font-size:.75rem;font-weight:700;letter-spacing:.025em;line-height:1 !important;text-align:center;text-shadow:0 1px 1px rgba(0,0,0,.14); }
      .gg-chat-profile-photo { display:grid;gap:7px;padding:9px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-name-save { justify-self:start; }
      .gg-chat-admin { padding:3px 8px;border-radius:6px;background:#344256;color:#max_9176;font-size:.7rem;font-weight:650;letter-spacing:.035em; }
      .gg-chat-role { padding:3px 8px;border-radius:6px;color:#max_9176;font-size:.7rem;font-weight:650;letter-spacing:.035em; }
      .gg-chat-role-moderator { background:#267454; }
      .gg-chat-role-owner { background:#9a651c; }
      .gg-chat-time { color:#8791a0;font-size:.69rem; }
      .gg-chat-message-actions { display:flex;flex-wrap:wrap;gap:3px;margin-left:auto; }
      .gg-chat-mod { min-height:26px;padding:0 8px;border:1px solid var(--chat-line);border-radius:4px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.68rem;cursor:pointer; }
      .gg-chat-mod:hover { border-color:var(--chat-accent);background:var(--chat-subtle);color:var(--chat-accent); }
      .gg-chat-message-actions .gg-chat-mod-icon { display:grid;width:24px;min-height:24px;place-items:center;padding:0;border-color:transparent;border-radius:4px;background:transparent;color:#6b7280; }
      .gg-chat-mod-icon svg { display:block;width:16px;height:16px; }
      .gg-chat-message-actions .gg-chat-mod-icon:hover { border-color:var(--chat-line);background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { border-color:#stefan_2529;background:#yara_5880;color:#amber_6320; }
      #${eva_1425}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon { color:#ruben_6073; }
      #${eva_1425}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${eva_1425}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { border-color:#633a40;background:#302428;color:#stijn_5592; }
      .gg-chat-admin-tools { display:grid;gap:10px;border-top:1px solid var(--chat-line);padding-top:14px; }
      .gg-chat-ban-tools { display:grid;gap:8px;padding:14px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-surface); }
      .gg-chat-admin-tools > strong,.gg-chat-owner-panel > strong,.gg-chat-word-alerts > strong { font-size:.9rem;font-weight:650; }
      .gg-chat-admin-row { display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.78rem; }
      .gg-chat-owner-panel { display:grid;gap:16px; }
        .gg-chat-theme-editor { display:grid;gap:9px; }
        .gg-chat-theme-fields { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px; }
        .gg-chat-theme-editor label { display:grid;gap:4px;color:var(--chat-muted);font-size:.72rem; }
        .gg-chat-theme-editor input[type="text"],.gg-chat-theme-editor select { min-width:0;height:36px;padding:0 8px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
        .gg-chat-theme-editor input[type="color"] { width:100%;height:36px;padding:3px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface); }
        .gg-chat-theme-editor .gg-chat-theme-publish { display:flex;align-items:center;gap:7px; }
        .gg-chat-theme-editor .gg-chat-theme-publish input { accent-color:var(--chat-accent); }
        .gg-chat-theme-list { display:grid;gap:8px; }
        .gg-chat-theme-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:7px 12px;padding:10px 0;border-bottom:1px solid var(--chat-line); }
        .gg-chat-theme-name { min-width:0;overflow-wrap:anywhere;font-size:.8rem;font-weight:650; }
        .gg-chat-theme-state { margin-left:7px;color:var(--chat-muted);font-size:.68rem;font-weight:400; }
        .gg-chat-theme-swatches { display:flex;gap:5px;margin-top:5px; }
        .gg-chat-theme-swatch { width:17px;height:17px;border:1px solid var(--chat-line);border-radius:50%; }
        .gg-chat-theme-actions { display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px; }
        @media(max-width:600px) { .gg-chat-theme-fields { grid-template-columns:1fr; }.gg-chat-theme-row { grid-template-columns:1fr; }.gg-chat-theme-actions { justify-content:flex-start; } }
      .gg-chat-admin-header { display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:1px solid var(--chat-line); }
      .gg-chat-admin-heading { display:grid;gap:5px; }
      .gg-chat-admin-heading h2,.gg-chat-admin-section h3,.gg-chat-user-directory h3 { margin:0;color:var(--chat-ink);font-size:1rem;font-weight:700; }
      .gg-chat-admin-heading p { margin:0;color:var(--chat-muted);font-size:.77rem;line-height:1.5; }
      .gg-chat-admin-actions { display:flex;flex-wrap:wrap;gap:8px; }
      .gg-chat-admin-actions .gg-chat-mod { min-height:34px;padding:0 12px;border-radius:8px;font-size:.75rem;font-weight:600; }
      .gg-chat-admin-section,.gg-chat-user-directory { display:grid;gap:10px;padding:14px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-surface);box-shadow:0 2px 8px rgba(24,32,45,.04); }
      .gg-chat-admin-section > strong { color:var(--chat-ink);font-size:.88rem;font-weight:700; }
      .gg-chat-admin-section textarea { min-height:130px;padding:10px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;resize:vertical; }
      .gg-chat-user-directory-head { display:flex;align-items:center;justify-content:space-between;gap:10px; }
      .gg-chat-user-directory #jasmine_9272 { font-size:.72rem; }
      .gg-chat-user-directory #pieter_5775 { max-height:48vh;overflow:auto;padding-right:4px; }
      .gg-chat-user-directory .gg-chat-owner-row { padding:12px 4px; }
      .gg-chat-owner-panel .gg-chat-owner-search { height:40px;border-radius:9px; }
      .gg-chat-owner-panel .gg-chat-custom-emoji-tools { border-radius:9px;background:var(--chat-subtle); }
      .gg-chat-owner-panel .gg-chat-room-editor input,
      .gg-chat-owner-panel .gg-chat-room-editor select,
      .gg-chat-owner-panel .gg-chat-role-editor input[type="text"] { border-color:var(--chat-line);border-radius:8px; }
      .gg-chat-owner-panel .gg-chat-owner-row select { border-color:var(--chat-line);border-radius:8px;background:var(--chat-surface); }
      .gg-chat-owner-panel .gg-chat-role-editor { border-radius:10px; }
      .gg-chat-owner-panel .gg-chat-owner-mute-row,
      .gg-chat-owner-panel .gg-chat-room-item { padding:10px 4px; }
      .gg-chat-admin-row { padding:9px 10px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-surface); }
      .gg-chat-ban-tools #maya_5256 { display:grid;gap:7px; }
      .gg-chat-owner-panel > strong { color:var(--chat-ink);font-size:1rem;font-weight:700; }
      .gg-chat-owner-row { display:grid;grid-template-columns:minmax(0,1fr) 125px auto;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--chat-line); }
      .gg-chat-owner-actions { grid-column:1/-1;display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-owner-account { min-width:0;overflow-wrap:anywhere;font-size:.8rem; }
      .gg-chat-owner-account small { display:block;margin-top:3px;color:#8791a0;font-size:.7rem; }
      .gg-chat-owner-name-editor { display:flex;align-items:center;flex-wrap:wrap;gap:7px; }
      .gg-chat-owner-name-editor input[type="text"] { flex:1;min-width:150px;height:32px;padding:0 8px;border:1px solid #isa_6382;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-owner-name-editor label { display:flex;align-items:center;gap:5px;font-size:.72rem; }
      .gg-chat-owner-name-editor input[type="checkbox"] { accent-color:var(--chat-accent); }
      .gg-chat-owner-profile-editor { display:grid;flex:1 1 100%;grid-template-columns:repeat(2,minmax(0,1fr));align-items:end;gap:8px;padding:12px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle); }
      .gg-chat-owner-profile-editor[hidden] { display:none; }
      .gg-chat-owner-profile-editor label { display:grid;gap:5px;color:var(--chat-muted);font-size:.72rem;font-weight:600; }
      .gg-chat-owner-profile-editor input,.gg-chat-owner-profile-editor textarea { width:100%;min-width:0;box-sizing:border-box;padding:8px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-owner-profile-editor input { height:36px; }
      .gg-chat-owner-profile-editor textarea { resize:vertical; }
      .gg-chat-owner-profile-editor button { justify-self:start; }
      @media(max-width:600px) { .gg-chat-owner-profile-editor { grid-template-columns:1fr; } }
      .gg-chat-bot-profile-list { display:grid;gap:10px; }
      .gg-chat-bot-profile { display:grid;gap:8px;padding:10px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-bot-profile-title { font-size:.8rem;font-weight:650; }
      .gg-chat-bot-profile-fields { display:grid;grid-template-columns:1fr 1fr;gap:8px; }
      .gg-chat-bot-profile-fields label { display:grid;gap:4px;color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-bot-profile-fields input[type="text"],.gg-chat-bot-profile-fields input[type="file"] { width:100%;min-width:0;color:var(--chat-ink);font:inherit;font-size:.72rem; }
      .gg-chat-bot-profile-preview { display:flex;align-items:center;gap:9px;min-height:46px; }
      .gg-chat-bot-profile-preview img { width:40px;height:40px;border-radius:50%;object-fit:cover; }
      .gg-chat-bot-profile-banner-preview img { width:100%;max-height:76px;border-radius:5px;object-fit:cover; }
      .gg-chat-bot-profile-clear { display:flex;flex-wrap:wrap;gap:12px;color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-bot-profile-clear label { display:flex;align-items:center;gap:4px; }
      .gg-chat-owner-row select { height:36px;padding:0 8px;border:1px solid #isa_6382;border-radius:8px;background:#max_9176;color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-owner-row select:disabled,.gg-chat-owner-row button:disabled { opacity:.6; }
      .gg-chat-owner-status { min-height:1em;color:var(--chat-muted);font-size:.76rem; }
      .gg-chat-role-editor { display:grid;gap:10px;padding:12px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-role-editor[hidden] { display:none !important; }
      .gg-chat-role-editor-fields { display:grid;grid-template-columns:minmax(0,1fr) 92px 54px 54px 54px 92px;gap:8px; }
      .gg-chat-role-editor-fields select { height:35px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.72rem; }
      .gg-chat-role-editor-fields input[type="color"] { width:54px;height:35px;padding:3px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface); }
      .gg-chat-role-emoji-picker { display:flex;flex-wrap:wrap;gap:5px;max-height:116px;overflow:auto;padding:5px;border:1px solid var(--chat-line);border-radius:7px; }
      .gg-chat-role-emoji-choice { display:grid;place-items:center;min-width:36px;height:36px;padding:4px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);cursor:pointer;font:inherit;font-size:.68rem; }
      .gg-chat-role-emoji-choice[aria-pressed="true"] { outline:2px solid var(--chat-accent); }
      .gg-chat-role-emoji-choice img { width:24px;height:24px;object-fit:contain; }
      .gg-chat-role-badge-emoji { display:inline-block;width:17px;height:17px;margin:0;vertical-align:middle;object-fit:contain; }
      .gg-chat-emoji-only-badge { padding:0 !important;border:0 !important;background:transparent !important;color:inherit !important;box-shadow:none !important; }
      .gg-chat-name-effect-gradient { background:linear-gradient(90deg,var(--role-c1,#yannick_4284),var(--role-c2,#willem_3905),var(--role-c1,#yannick_4284));background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent !important;animation:gg-chat-role-gradient 2.8s linear infinite; }
      .gg-chat-name-effect-rainbow { background:linear-gradient(90deg,#ben_8088,#fleur_5282,#zara_3773,#22c55e,#38bdf8,#6366f1,#willem_3905,#ben_8088);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent !important;animation:gg-chat-role-gradient 3.2s linear infinite; }
      @keyframes gg-chat-role-gradient { to { background-position:220% 0; } }
      .gg-chat-role-editor input[type="text"] { min-width:0;height:35px;padding:0 9px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-role-permissions { display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:7px;color:var(--chat-ink);font-size:.75rem; }
      .gg-chat-role-permissions label { display:flex;align-items:center;gap:7px; }
      .gg-chat-role-permissions input { accent-color:var(--chat-accent); }
      .gg-chat-custom-role { display:grid;gap:9px;padding:12px 0;border-bottom:1px solid var(--chat-line); }
      .gg-chat-custom-role-head { display:flex;align-items:center;gap:8px; }
      .gg-chat-role-preview { padding:3px 8px;border-radius:5px;font-size:.65rem;font-weight:700; }
      .gg-chat-edit-form { display:grid;gap:7px;margin-top:8px; }
      .gg-chat-edit-input { width:100%;min-height:72px;box-sizing:border-box;padding:8px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;resize:vertical; }
      .gg-chat-edit-actions { display:flex;gap:6px; }
      .gg-chat-edited { color:#8791a0;font-size:.66rem;font-style:italic; }
      .gg-chat-role-users { width:100%;min-height:72px;padding:6px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.75rem; }
      .gg-chat-user-custom-roles { display:flex;flex-wrap:wrap;gap:6px 12px;width:100%;padding:8px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font-size:.75rem; }
      .gg-chat-user-custom-roles label { display:flex;align-items:center;gap:5px; }
      .gg-chat-user-custom-roles input { accent-color:var(--chat-accent); }
      .gg-chat-owner-search { width:100%;height:36px;padding:0 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-blocked-words { display:grid;gap:8px; }
      .gg-chat-blocked-word { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-owner-mute-list { display:grid;gap:8px; }
      .gg-chat-owner-mute-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-room-editor { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:8px;align-items:end; }
      .gg-chat-room-editor label { display:grid;gap:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-room-editor input,.gg-chat-room-editor select { min-width:0;height:35px;padding:0 8px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-room-list { display:grid;gap:7px; }
      .gg-chat-room-item { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-custom-role-actions { display:flex;gap:7px; }
      #${eva_1425}[data-theme="dark"] .gg-chat-role-editor input,
      #${eva_1425}[data-theme="dark"] .gg-chat-role-users { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${eva_1425}[data-theme="dark"] .gg-chat-user-custom-roles,
      #${eva_1425}[data-theme="dark"] .gg-chat-room-editor input,
      #${eva_1425}[data-theme="dark"] .gg-chat-room-editor select { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${eva_1425}[data-theme="dark"] .gg-chat-owner-search { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      .gg-chat-word-alerts { display:grid;gap:12px; }
      .gg-chat-word-alert-list { max-height:55vh;overflow:auto;border:1px solid var(--chat-line);border-radius:11px;padding:8px 12px;background:var(--chat-subtle); }
      .gg-chat-word-alert { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;padding:11px 2px;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-word-alert:last-child { border-bottom:0; }
      .gg-chat-word-alert small { color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-logs { max-height:190px;overflow:auto;border:1px solid var(--chat-line);border-radius:11px;padding:8px 12px;background:var(--chat-subtle); }
      .gg-chat-log { padding:9px 2px;border-bottom:1px solid var(--chat-line);font-size:.74rem;overflow-wrap:anywhere; }
      .gg-chat-log:last-child { border-bottom:0; }
      .gg-chat-log-meta { display:flex;justify-content:space-between;gap:8px;color:var(--chat-muted); }
      .gg-chat-log-content { margin:5px 0 0;color:#4c5868;white-space:pre-wrap; }
      #${eva_1425} { background:rgba(24,32,45,.42);backdrop-filter:blur(2px); }
      #${eva_1425} .gg-chat-card {
        width:min(1040px,calc(100vw - 32px));height:min(780px,calc(100vh - 32px));
        max-height:calc(100vh - 32px);min-height:min(520px,calc(100vh - 32px));
        border-radius:14px;box-shadow:0 20px 64px rgba(16,24,40,.24);
      }
      #${eva_1425} .gg-chat-head { min-height:58px;padding:12px 17px;background:var(--chat-surface); }
      #${eva_1425} .gg-chat-title { font-size:1rem;letter-spacing:-.01em; }
      #${eva_1425} .gg-chat-body { gap:10px;padding:13px 15px 15px; }
      #${eva_1425} #noah_7265 { gap:10px; }
      #${eva_1425} .gg-chat-settings { align-items:flex-end;gap:7px;padding:8px 10px;border-radius:8px; }
      #${eva_1425} .gg-chat-settings .gg-chat-mod { min-height:34px;padding:0 10px;border-radius:6px;font-size:.72rem; }
      #${eva_1425} .gg-chat-action-menu-panel { max-height:min(60vh,420px);overflow:auto; }
      #${eva_1425} .gg-chat-room { min-width:150px; }
      #${eva_1425} .gg-chat-messages { min-height:0;padding:6px 13px;border-radius:8px; }
      #${eva_1425} .gg-chat-message-toolbar { gap:8px; }
      #${eva_1425} .gg-chat-message-search { height:36px;border-radius:7px; }
      #${eva_1425} #isa_8730 { padding:8px;border-radius:8px; }
      #${eva_1425} .gg-chat-admin-header { align-items:center;padding-bottom:12px;border-bottom:1px solid var(--chat-line); }
      #${eva_1425} .gg-chat-admin-actions { display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:10px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${eva_1425} .gg-chat-admin-actions .gg-chat-mod { justify-content:flex-start;min-height:38px;padding:0 11px;border-radius:6px;background:var(--chat-surface);text-align:left; }
      #${eva_1425} .gg-chat-owner-panel { gap:12px; }
      #${eva_1425} .gg-chat-admin-section,#${eva_1425} .gg-chat-user-directory { gap:9px;padding:13px;border-radius:9px;box-shadow:none; }
      #${eva_1425} .gg-chat-role-permissions { grid-template-columns:repeat(2,minmax(0,1fr));gap:6px; }
      #${eva_1425} .gg-chat-role-permissions label { min-height:34px;padding:7px 9px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);line-height:1.4; }
      #${eva_1425}[data-view="logs"] .gg-chat-card,#${eva_1425}[data-view="word-alerts"] .gg-chat-card { width:min(900px,calc(100vw - 32px)); }
      #${eva_1425}[data-view="logs"] .gg-chat-admin-tools { display:grid;gap:12px; }
      #${eva_1425}[data-view="logs"] .gg-chat-logs,#${eva_1425}[data-view="word-alerts"] .gg-chat-word-alert-list { max-height:min(68vh,620px); }
      @media(max-width:600px) {
        #${eva_1425} .gg-chat-card { width:calc(100vw - 16px);height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:9px; }
        #${eva_1425} .gg-chat-body { padding:9px; }
        #${eva_1425} .gg-chat-settings { display:grid;grid-template-columns:repeat(2,minmax(0,1fr)); }
        #${eva_1425} .gg-chat-room { grid-column:1/-1; }
        #${eva_1425} .gg-chat-settings .gg-chat-mod { width:100%; }
        #${eva_1425} .gg-chat-role-permissions { grid-template-columns:1fr; }
        #${eva_1425} .gg-chat-role-editor-fields { grid-template-columns:repeat(3,minmax(0,1fr)); }
        #${eva_1425} .gg-chat-role-editor-fields input[type="color"] { width:100%; }
        #${roos_7874}[data-step="rules"] .gg-chat-name-card { width:calc(100vw - 20px);max-height:calc(100vh - 24px);padding:18px; }
        #${roos_7874}[data-step="rules"] .gg-chat-rules-copy { max-height:48vh; }
      }
      #${eva_1425}[data-view="logs"] #tessa_4562,
      #${eva_1425}[data-view="word-alerts"] .gg-chat-word-alerts {
        align-content:start;padding:16px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-surface);
      }
      #${eva_1425}[data-view="bans"] #noah_7265 > :not(#maya_3502) { display:none; }
      #${eva_1425}[data-view="bans"] #stefan_3591 { display:none; }
      #${eva_1425}[data-view="bans"] #maya_3502 { display:grid;gap:12px; }
      #${eva_1425}[data-view="logs"] .gg-chat-logs { max-height:65vh; }
      #${eva_1425}[data-view="word-alerts"] .gg-chat-word-alert-list { max-height:65vh; }
      .gg-chat-content { margin:0;color:var(--chat-ink);font-size:.8rem;line-height:1.45;white-space:pre-wrap; }
      .gg-chat-compose { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center; }
      #isa_8730.gg-chat-compose { grid-template-columns:minmax(0,1fr) auto auto; }
      .gg-chat-compose { position:relative; }
      #${eva_1425} #isa_8730 { flex:none;padding:9px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-subtle); }
      #${eva_1425} #isa_8730 .gg-chat-input { height:40px;border-radius:8px; }
      #${eva_1425} #isa_8730 .gg-chat-compose-emoji { width:40px;height:40px;border-radius:8px; }
      #${eva_1425} #isa_8730 .gg-chat-button { min-height:40px;border-radius:8px; }
      .gg-chat-compose .gg-chat-input { min-width:0;width:100%; }
      .gg-chat-compose-emoji { display:grid;width:40px;height:40px;place-items:center;padding:0;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer;transition:background .15s,border-color .15s,color .15s; }
      .gg-chat-compose-emoji svg { display:block;width:20px;height:20px; }
      .gg-chat-compose-emoji:hover,.gg-chat-compose-emoji:focus-visible,.gg-chat-compose-emoji[aria-expanded="true"] { border-color:var(--chat-accent);background:var(--chat-subtle);color:var(--chat-ink);outline:0; }
      .gg-chat-emoji-picker { position:absolute;z-index:7;right:0;bottom:calc(100% + 5px);width:min(360px,calc(100vw - 40px));max-height:min(320px,50vh);overflow:auto;padding:8px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);box-shadow:0 8px 20px rgba(16,24,40,.2); }
      .gg-chat-emoji-picker[hidden] { display:none !important; }
      .gg-chat-mention-menu {
        position:absolute;z-index:5;right:0;bottom:calc(100% + 5px);left:0;display:grid;
        max-height:220px;overflow:auto;padding:5px;border:1px solid var(--chat-line);
        border-radius:7px;background:var(--chat-surface);box-shadow:0 8px 20px rgba(16,24,40,.2);
      }
      .gg-chat-mention-menu[hidden] { display:none !important; }
      .gg-chat-mention-option {
        display:flex;align-items:center;gap:8px;width:100%;min-height:36px;padding:6px 9px;
        border:0;border-radius:5px;background:transparent;color:var(--chat-ink);text-align:left;
        font:inherit;font-size:.78rem;cursor:pointer;
      }
      .gg-chat-mention-option:hover,.gg-chat-mention-option:focus-visible { outline:0;background:var(--chat-subtle); }
      .gg-chat-mention-kind { margin-left:auto;color:var(--chat-muted);font-size:.68rem; }
      .gg-chat-emoji-suggestions {
        position:absolute;z-index:6;right:0;bottom:calc(100% + 5px);left:0;display:grid;
        max-height:230px;overflow:auto;padding:5px;border:1px solid var(--chat-line);
        border-radius:7px;background:var(--chat-surface);box-shadow:0 8px 20px rgba(16,24,40,.2);
      }
      .gg-chat-emoji-suggestions[hidden] { display:none !important; }
      .gg-chat-emoji-suggestion {
        display:flex;align-items:center;gap:9px;width:100%;min-height:34px;padding:5px 8px;
        border:0;border-radius:4px;background:transparent;color:var(--chat-ink);text-align:left;
        font:inherit;font-size:.76rem;cursor:pointer;
      }
      .gg-chat-emoji-suggestion:hover,.gg-chat-emoji-suggestion[aria-selected="true"] { background:var(--chat-subtle); }
      .gg-chat-emoji-suggestion-glyph { width:24px;text-align:center;font-size:1.15rem; }
      img.gg-chat-emoji-suggestion-glyph { height:24px;object-fit:contain; }
      .gg-chat-emoji-suggestion-name { color:var(--chat-muted); }
      .gg-chat-mention { padding:1px 3px;border:0;border-radius:4px;background:rgba(88,101,242,.14);color:#4255c7;font:inherit;font-weight:600; }
      button.gg-chat-mention { cursor:pointer; }
      button.gg-chat-mention:hover { background:rgba(88,101,242,.24);text-decoration:underline;text-underline-offset:2px; }
      .gg-chat-mention-self { background:rgba(229,57,53,.2);color:#hans_3019; }
      #${eva_1425}[data-theme="dark"] .gg-chat-mention { background:rgba(125,142,255,.2);color:#seppe_7966; }
      #${eva_1425}[data-theme="dark"] .gg-chat-mention-self { background:rgba(240,92,92,.22);color:#tim_1225; }
      #${eva_1425}[data-theme="dark"] button.gg-chat-mention:hover { background:rgba(125,142,255,.32); }
      .gg-chat-emoji-chooser { display:grid;gap:7px; }
      .gg-chat-emoji-search { position:sticky;top:0;z-index:1;width:100%;height:32px;padding:0 8px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-emoji-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:2px; }
      .gg-chat-emoji { display:grid;place-items:center;min-width:36px;min-height:36px;padding:3px;border:0;border-radius:6px;background:transparent;color:var(--chat-ink);font:inherit;font-size:1.4rem;cursor:pointer; }
      .gg-chat-emoji:hover,.gg-chat-emoji:focus-visible { outline:0;background:var(--chat-subtle); }
      .gg-chat-emoji img { width:28px;height:28px;object-fit:contain; }
      .gg-chat-inline-emoji { width:24px;height:24px;object-fit:contain;vertical-align:middle; }
      .gg-chat-custom-emoji-tools { display:grid;gap:8px;padding:10px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-custom-emoji-tools[hidden] { display:none !important; }
      .gg-chat-custom-emoji-form { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:7px;align-items:end; }
      .gg-chat-custom-emoji-form label { display:grid;gap:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-custom-emoji-form input { min-width:0;max-width:100%;height:34px;padding:0 8px;border:1px solid #isa_6382;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-custom-emoji-list { display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-custom-emoji-item { display:flex;align-items:center;gap:6px;padding:4px 7px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);font-size:.72rem; }
      .gg-chat-custom-emoji-item img { width:24px;height:24px;object-fit:contain; }
      .gg-chat-empty { padding:28px 8px;text-align:center;color:var(--chat-muted);font-size:.82rem; }
      .gg-chat-message-status.error { color:#amber_6320; }

      .gg-chat-admin-nav { display:none; }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-card { display:grid !important;grid-template-columns:224px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr); }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-head { grid-column:1/-1;grid-row:1; }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-admin-nav { display:flex;grid-column:1;grid-row:2;flex-direction:column;gap:2px;min-height:0;overflow:auto;padding:14px 12px;border-right:1px solid var(--chat-line);background:var(--chat-surface); }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-body { grid-column:2;grid-row:2;min-height:0;overflow:auto; }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-card { width:min(1120px,calc(100vw - 40px)) !important;height:min(820px,calc(100vh - 40px)) !important;max-height:none !important; }
      #${eva_1425}[data-admin-nav="1"] :is(#casper_8421,#sofia_8026,#hans_7122,#noah_7470,#yara_2750,#max_4162,#lotte_3155,.gg-chat-admin-actions) { display:none !important; }
      #${eva_1425}[data-admin-nav="1"] #isa_8723 { display:none !important; }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-body .gg-chat-button { border-color:#yannick_4284;background:#yannick_4284; }
      #${eva_1425}[data-admin-nav="1"] .gg-chat-body .gg-chat-button:hover:not(:disabled) { border-color:#jasmine_6252;background:#jasmine_6252; }
      .gg-chat-admin-brand { display:flex;align-items:center;gap:10px;padding:2px 8px 14px;color:var(--chat-ink);font-weight:800;font-size:.95rem; }
      .gg-chat-admin-brand svg { width:30px;height:auto;flex:none; }
      .gg-chat-admin-group { padding:14px 10px 5px;color:var(--chat-muted);font-size:.64rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase; }
      .gg-chat-admin-nav-item { display:flex;align-items:center;width:100%;padding:9px 11px;border:0;border-radius:9px;background:transparent;color:var(--chat-ink);font:inherit;font-size:.84rem;text-align:left;cursor:pointer; }
      .gg-chat-admin-nav-item:hover { background:var(--chat-subtle); }
      .gg-chat-admin-nav-item.on { background:#yannick_4284;color:#max_9176;font-weight:700; }
      .gg-chat-admin-nav-item:focus-visible { outline:2px solid #yannick_4284;outline-offset:2px; }
      .gg-chat-admin-nav-back { margin-top:auto;padding-top:12px; }
      .gg-chat-admin-nav-back .gg-chat-admin-nav-item { border:1px solid var(--chat-line);justify-content:center; }
      #stefan_3591[data-admin-tab="users"] :is(#ines_8145,#anouk_2870,#ward_7283) { display:none; }
      #stefan_3591[data-admin-tab="bots"] :is(#anouk_2870,#ward_7283,#stefan_1359) { display:none; }
      #stefan_3591[data-admin-tab="rules"] :is(#ines_8145,#ward_7283,#stefan_1359) { display:none; }
      #stefan_3591[data-admin-tab="emoji"] :is(#ines_8145,#anouk_2870,#stefan_1359) { display:none; }
      .gg-chat-owner-summary { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px; }
      .gg-chat-owner-summary div { padding:11px 14px;border:1px solid var(--chat-line);border-radius:11px;background:var(--chat-surface);color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-owner-summary b { display:block;color:var(--chat-ink);font-size:1.4rem;line-height:1.2; }
      .gg-chat-owner-filters { display:flex;flex-wrap:wrap;gap:8px; }
      .gg-chat-owner-filter { height:34px;padding:0 14px;border:1.5px solid var(--chat-line);border-radius:9px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem;cursor:pointer; }
      .gg-chat-owner-filter.on { border-color:#yannick_4284;color:#yannick_4284;font-weight:700; }
      #${eva_1425} .gg-chat-owner-row { display:block;padding:0;border-bottom:1px solid var(--chat-line); }
      #${eva_1425} .gg-chat-owner-row:last-child { border-bottom:0; }
      .gg-chat-owner-head { display:flex;align-items:center;gap:12px;padding:11px 6px; }
      .gg-chat-owner-head .gg-chat-owner-account { flex:1;min-width:0; }
      .gg-chat-owner-head .gg-chat-owner-account { font-weight:650;font-size:.84rem; }
      #${eva_1425}[data-admin-nav="1"] #stefan_3591 > .gg-chat-admin-header { display:none; }
      .gg-chat-owner-head .gg-chat-owner-account { display:flex;flex-direction:column;gap:1px; }
      .gg-chat-owner-head .gg-chat-owner-account small { order:-1;margin:0;color:var(--chat-ink);font-size:.86rem;font-weight:650; }
      .gg-chat-owner-email { color:var(--chat-muted);font-size:.72rem;font-weight:400; }
      .gg-chat-owner-row:hover { background:var(--chat-subtle); }
      .gg-chat-owner-row.open { box-shadow:inset 3px 0 0 #yannick_4284; }
      #${eva_1425}[data-theme="dark"] .gg-chat-owner-pill--bad { background:#4a2327;color:#xander_5749; }
      .gg-chat-owner-avatar { display:grid;flex:none;width:38px;height:38px;place-items:center;border-radius:50%;color:#max_9176;font-weight:700;font-size:.9rem; }
      .gg-chat-owner-pill { flex:none;padding:2px 9px;border-radius:6px;background:#6b7280;color:#max_9176;font-size:.62rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase; }
      .gg-chat-owner-pill--owner { background:#9a651c; }
      .gg-chat-owner-pill--admin { background:#344256; }
      .gg-chat-owner-pill--moderator { background:#267454; }
      .gg-chat-owner-pill--bad { background:#koen_3641;color:#olivia_6001; }
      .gg-chat-owner-row .gg-chat-owner-actions { padding:4px 6px 14px 56px;grid-column:auto; }
      .gg-chat-owner-row:not(.open) .gg-chat-owner-actions { display:none; }
      .gg-chat-owner-row.open { background:var(--chat-subtle); }
      .gg-chat-owner-rolerow { display:flex;flex:1 1 100%;align-items:center;gap:8px; }
      @media(max-width:700px) {
        #${eva_1425}[data-admin-nav="1"] .gg-chat-card { grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr);width:calc(100vw - 16px) !important;height:calc(100vh - 16px) !important; }
        #${eva_1425}[data-admin-nav="1"] .gg-chat-admin-nav { grid-row:2;flex-direction:row;align-items:center;overflow-x:auto;padding:8px;border-right:0;border-bottom:1px solid var(--chat-line); }
        #${eva_1425}[data-admin-nav="1"] .gg-chat-body { grid-column:1;grid-row:3; }
        .gg-chat-admin-brand,.gg-chat-admin-group { display:none; }
        .gg-chat-admin-nav-item { width:auto;flex:none;white-space:nowrap; }
        .gg-chat-admin-nav-back { margin:0 0 0 auto;padding:0; }
        .gg-chat-owner-summary { grid-template-columns:repeat(2,minmax(0,1fr)); }
        .gg-chat-owner-row .gg-chat-owner-actions { padding-left:6px; }
      }
      #lisa_5060 .gg-chat-topbar-menu-panel { gap:0;min-width:220px;padding:6px;border-radius:10px; }
      #lisa_5060 .gg-chat-topbar-menu-panel .gg-chat-mod { display:flex;align-items:center;min-height:36px;padding:0 12px;border:0;border-radius:7px;background:transparent;color:var(--chat-ink);font-size:.8rem; }
      #lisa_5060 .gg-chat-topbar-menu-panel .gg-chat-mod:hover { background:var(--chat-subtle); }
      #lisa_5060 .gg-chat-topbar-menu-panel .gg-chat-mod:focus-visible { outline:2px solid #yannick_4284;outline-offset:-2px; }
      #lisa_5060 #bas_2217 { margin-bottom:5px;padding-bottom:0;border-radius:7px 7px 0 0;border-bottom:1px solid var(--chat-line);font-weight:700; }
      #lisa_5060 #bas_2217::after { content:"›";margin-left:auto;color:#yannick_4284;font-size:1.1rem; }
      #lisa_5060 .gg-chat-topbar-menu-panel { display:none !important; }
      #lisa_5060 > .gg-chat-topbar-menu-toggle::after { display:none; }
      #${eva_1425} .gg-chat-head { background:var(--chat-surface) !important; }
      #${eva_1425} .gg-chat-settings-toggle { width:31px;height:31px;border-radius:6px; }
      #${eva_1425} .gg-chat-settings-toggle svg { width:16px;height:16px; }
      .gg-chat-word-popup { position:fixed;inset:0;z-index:100010;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(24,32,45,.35); }
      .gg-chat-word-popup-card { display:grid;grid-template-columns:auto 1fr;align-items:center;gap:6px 16px;width:min(380px,100%);padding:20px 22px;border:1px solid #bas_8002;border-radius:12px;background:#noah_2420;text-align:left;box-shadow:0 8px 28px rgba(16,24,40,.16);color:#22252b; }
      .gg-chat-word-popup-card svg { grid-row:1 / span 2;width:54px;height:auto; }
      .gg-chat-word-popup-card h3 { margin:0;font-size:.98rem;font-weight:600;line-height:1.35;overflow-wrap:anywhere; }
      .gg-chat-word-popup-card h3 b { font-weight:700;color:#22252b; }
      .gg-chat-word-popup-card p { margin:0;color:#8b8479;font-size:.84rem; }
      .gg-chat-word-popup-count { display:none; }
      .gg-chat-word-popup-actions { grid-column:1 / -1;display:flex;justify-content:flex-end;gap:8px;margin-top:10px; }
      .gg-chat-word-popup-actions button { min-height:36px;padding:0 16px;border:1px solid #yannick_4284;border-radius:6px;background:#yannick_4284;color:#max_9176;font:inherit;font-size:.84rem;font-weight:650;cursor:pointer; }
      .gg-chat-word-popup-actions button:hover:not(:disabled) { border-color:#jasmine_6252;background:#jasmine_6252; }
      .gg-chat-word-popup-actions button.secondary { border-color:#isa_1517;background:transparent;color:#6f695f; }
      .gg-chat-word-popup-actions button:disabled { opacity:.6;cursor:default; }
      .gg-chat-word-popup-actions button.secondary:hover:not(:disabled) { border-color:#isa_1517;background:#max_9176;color:#22252b; }
      #${eva_1425}[data-words-tab="whitelist"] .gg-chat-bw-section { display:none; }
      #${eva_1425}:not([data-words-tab="whitelist"]) .gg-chat-wl-section { display:none; }
      .gg-chat-bw-section,.gg-chat-wl-section { display:grid;gap:8px; }
      #ines_8669 { display:grid;gap:8px;padding:12px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface); }
      #lotte_4794 { display:grid;gap:6px;margin:0;padding:0;list-style:none; }
      #lotte_4794 li { display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle);cursor:grab;user-select:none; }
      #lotte_4794 li.dragging { opacity:.45; }
      #lotte_4794 li.over { border-color:#yannick_4284;background:#ines_8584; }
      #lotte_4794 .grip { color:var(--chat-muted);font-size:1rem;line-height:1; }
      #lotte_4794 .pos { margin-left:auto;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-msg-pending { opacity:.6;pointer-events:none; }
      #stefan_3591:not([data-admin-tab="day"]) #eli_8662 { display:none; }
      #stefan_3591[data-admin-tab="day"] :is(#ines_8145,#anouk_2870,#ward_7283,#stefan_1359) { display:none; }
      #eli_8662 { display:grid;gap:12px; }
      .gg-chat-day-controls { display:flex;gap:8px;align-items:center; }
      .gg-chat-day-cards { grid-template-columns:repeat(4,minmax(0,1fr)); }
      #${eva_1425} [hidden] { display:none !important; }
      #${eva_1425}[data-view="logs"] #noah_7265 > :not(.gg-chat-admin-tools) { display:none; }
      #${eva_1425}[data-view="logs"] #stefan_3591 { display:none; }
      #${eva_1425}[data-view="logs"] .gg-chat-admin-tools[hidden] { display:none; }
      #${eva_1425}[data-view="logs"] #maya_3502 { display:none; }
      #${eva_1425}[data-view="word-alerts"] #noah_7265,
      #${eva_1425}[data-view="word-alerts"] #stefan_3591 { display:none; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-card {
        width:min(620px,100%);height:auto;max-height:calc(100vh - 36px);min-height:0;
      }
      #${eva_1425}[data-view="owner-settings"] .gg-chat-card,
        #${eva_1425}[data-view="owner-themes"] .gg-chat-card,
      #${eva_1425}[data-view="owner-mutes"] .gg-chat-card,
      #${eva_1425}[data-view="logs"] .gg-chat-card,
      #${eva_1425}[data-view="blocked-words"] .gg-chat-card,
      #${eva_1425}[data-view="word-alerts"] .gg-chat-card {
        width:min(960px,calc(100vw - 40px));height:min(820px,calc(100vh - 40px));max-height:none;
      }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-head { padding:9px 12px; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-presence { display:none; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-body { gap:8px;padding:12px;overflow:auto; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-owner-panel,
      #${eva_1425}:not([data-view="chat"]) .gg-chat-word-alerts { gap:8px; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-owner-row { gap:7px;padding:8px 0; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-owner-row select { height:32px; }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-owner-search { height:33px; }
      #${eva_1425}:not([data-view="chat"]) #pieter_5775,
      #${eva_1425}:not([data-view="chat"]) .gg-chat-owner-mute-list,
      #${eva_1425}:not([data-view="chat"]) #milo_3286,
      #${eva_1425}:not([data-view="chat"]) .gg-chat-room-list,
      #${eva_1425}:not([data-view="chat"]) .gg-chat-blocked-words {
        max-height:42vh;overflow:auto;padding-right:4px;
      }
      #${eva_1425}:not([data-view="chat"]) .gg-chat-log,
      #${eva_1425}:not([data-view="chat"]) .gg-chat-word-alert { padding-top:7px;padding-bottom:7px; }
      #${eva_1425}[data-view="blocked-words"] #noah_7265,
      #${eva_1425}[data-view="blocked-words"] #stefan_3591,
      #${eva_1425}[data-view="blocked-words"] #jelle_2689,
      #${eva_1425}[data-view="blocked-words"] #jelle_9517 { display:none; }
      #${eva_1425}[data-theme="dark"] .gg-chat-theme { border-color:#414c5b;background:#252f3b;color:#rick_5719; }
      #${eva_1425}[data-theme="dark"] .gg-chat-theme:hover { border-color:#536174;background:#303b49;color:#yannick_6217; }
      #${eva_1425}[data-theme="dark"] .gg-chat-fullscreen { border-color:#414c5b;background:#252f3b;color:var(--chat-muted); }
      #${eva_1425}[data-theme="dark"] .gg-chat-fullscreen:hover { border-color:#536174;background:#303b49;color:var(--chat-ink); }
      #${eva_1425}[data-theme="dark"] .gg-chat-settings-toggle,
      #${eva_1425}[data-theme="dark"] .gg-chat-settings-panel { border-color:#414c5b;background:#202833;color:var(--chat-ink); }
      #${eva_1425}[data-theme="dark"] .gg-chat-settings-panel input[type="text"] { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      @media(max-width:500px) {
        #${eva_1425} { padding:8px; }
        .gg-chat-card { width:100%;height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:7px; }
        .gg-chat-head { flex-wrap:wrap;gap:6px;padding:12px 14px; }
        .gg-chat-title { min-width:0; }
        .gg-chat-topbar-menu-toggle { gap:5px;min-height:36px;padding:0 7px;font-size:.66rem; }
        .gg-chat-body { gap:9px;padding:10px; }
        .gg-chat-auth { width:100%; }
        .gg-chat-settings { flex-wrap:wrap; }
        .gg-chat-room { flex:1 1 100%;width:auto; }
        .gg-chat-settings .gg-chat-mod { flex:1 1 calc(50% - 8px); }
        .gg-chat-message-toolbar { flex-wrap:wrap;gap:7px; }
        .gg-chat-message-search { flex:1 1 100%; }
        .gg-chat-message-count { margin-right:auto; }
        .gg-chat-messages { min-height:160px; }
        .gg-chat-admin-header { flex-direction:column-reverse; }
        .gg-chat-admin-actions { display:grid;grid-template-columns:repeat(2,minmax(0,1fr)); }
        .gg-chat-admin-actions .gg-chat-mod { min-height:38px; }
        .gg-chat-admin-section,.gg-chat-user-directory { padding:11px; }
        .gg-chat-owner-row { grid-template-columns:minmax(0,1fr) auto; }
        .gg-chat-owner-row select { grid-column:1/-1; }
        .gg-chat-room-editor { grid-template-columns:1fr; }
        .gg-chat-msg { padding:9px 12px; }
        .gg-chat-msg-row { gap:5px; }
        .gg-chat-icon-action { width:30px;height:30px; }
      }
      @media(max-width:360px) {
        .gg-chat-body { padding:13px; }
        .gg-chat-compose { gap:6px; }
        .gg-chat-compose .gg-chat-button { padding:0 10px; }
        .gg-chat-compose-emoji { width:36px; }
        .gg-chat-custom-emoji-form { grid-template-columns:1fr; }
        .gg-chat-msg { padding:9px 10px; }
      }
      body.gg-smpp #${eva_1425},
      body.gg-smpp #${ines_8035},
      body.gg-smpp #${ben_7907},
      body.gg-smpp #${stijn_7882} {
        --chat-ink:var(--color-text,#202938);
        --chat-muted:var(--color-text,#697586);
        --chat-line:var(--color-base02,#amber_5251);
        --chat-surface:var(--color-base01,#max_9176);
        --chat-subtle:var(--color-base00,#nina_3760);
        --chat-accent:var(--color-accent,#yannick_4284);
        --chat-accent-hover:var(--color-base03,#isa_6382);
        color:var(--color-text,#202938) !important;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #${roos_7874} {
        color:var(--color-text,#202938) !important;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #thomas_2486 .gg-chat-profile-card {
        background:var(--color-base01,#max_9176) !important;
        border-color:var(--color-base02,#amber_5251) !important;
        color:var(--color-text,#202938) !important;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
        border-radius:1.25rem;
      }
      body.gg-smpp #${eva_1425} .gg-chat-card,
      body.gg-smpp #${ines_8035} .gg-chat-card,
      body.gg-smpp #${ben_7907} .gg-chat-card,
      body.gg-smpp #${stijn_7882} .gg-chat-card,
      body.gg-smpp #${roos_7874} .gg-chat-name-card {
        background:var(--color-base01,#max_9176) !important;
        border-color:var(--color-base02,#amber_5251) !important;
        color:var(--color-text,#202938) !important;
        border-radius:1.25rem;
        box-shadow:0 12px 36px var(--color-shadow,rgba(0,0,0,.2)) !important;
      }
      body.gg-smpp #${eva_1425}.fullscreen .gg-chat-card { border-radius:0; }
      body.gg-smpp #${eva_1425} .gg-chat-head,
      body.gg-smpp #${eva_1425} .gg-chat-topbar,
      body.gg-smpp #${eva_1425} .gg-chat-settings,
      body.gg-smpp #${eva_1425} .gg-chat-compose,
      body.gg-smpp #${eva_1425} .gg-chat-message-toolbar,
      body.gg-smpp #${ines_8035} .gg-chat-head,
      body.gg-smpp #${ben_7907} .gg-chat-head,
      body.gg-smpp #${stijn_7882} .gg-chat-head {
        background:var(--color-base01,#max_9176) !important;
        border-color:var(--color-base02,#amber_5251) !important;
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${eva_1425} .gg-chat-messages,
      body.gg-smpp #${eva_1425} .gg-chat-action-menu-panel,
      body.gg-smpp #${eva_1425} .gg-chat-settings-panel,
      body.gg-smpp #${eva_1425} .gg-chat-admin-section,
      body.gg-smpp #${eva_1425} .gg-chat-user-directory,
      body.gg-smpp #${eva_1425} .gg-chat-command-help,
      body.gg-smpp #${eva_1425} .gg-chat-auth-card,
      body.gg-smpp #${eva_1425} .gg-chat-word-alert-list,
      body.gg-smpp #${ines_8035} .gg-chat-messages,
      body.gg-smpp #${ben_7907} .gg-chat-messages,
      body.gg-smpp #${stijn_7882} .gg-chat-messages {
        background:var(--color-base00,#nina_3760) !important;
        border-color:var(--color-base02,#amber_5251) !important;
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${eva_1425} .gg-chat-msg,
      body.gg-smpp #${ines_8035} .gg-chat-msg,
      body.gg-smpp #${ben_7907} .gg-chat-msg,
      body.gg-smpp #${stijn_7882} .gg-chat-msg {
        background:var(--color-base01,#max_9176) !important;
        border-color:var(--color-base02,#amber_5251) !important;
        color:var(--color-text,#202938) !important;
        border-radius:1rem;
      }
      body.gg-smpp #${eva_1425} .gg-chat-title,
      body.gg-smpp #${eva_1425} .gg-chat-msg,
      body.gg-smpp #${eva_1425} .gg-chat-msg-content,
      body.gg-smpp #${eva_1425} .gg-chat-name-card h2,
      body.gg-smpp #${eva_1425} .gg-chat-name-card p,
      body.gg-smpp #${eva_1425} .gg-chat-settings label,
      body.gg-smpp #${eva_1425} .gg-chat-admin-section,
      body.gg-smpp #${eva_1425} .gg-chat-user-directory,
      body.gg-smpp #${ines_8035} .gg-chat-title,
      body.gg-smpp #${ben_7907} .gg-chat-title,
      body.gg-smpp #${stijn_7882} .gg-chat-title,
      body.gg-smpp #${roos_7874} .gg-chat-name-card h2,
      body.gg-smpp #${roos_7874} .gg-chat-name-card p {
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${eva_1425} input:not([type="checkbox"]):not([type="range"]),
      body.gg-smpp #${eva_1425} textarea,
      body.gg-smpp #${eva_1425} select,
      body.gg-smpp #${roos_7874} input:not([type="checkbox"]):not([type="range"]),
      body.gg-smpp #${roos_7874} textarea,
      body.gg-smpp #${eva_1425} .gg-chat-profile-card input,
      body.gg-smpp #${eva_1425} .gg-chat-profile-card textarea,
      body.gg-smpp #${eva_1425} .gg-chat-profile-card select {
        background:var(--color-base00,#max_9176) !important;
        border-color:var(--color-base02,#laura_4910) !important;
        color:var(--color-text,#202938) !important;
        border-radius:.75rem;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #${eva_1425} button,
      body.gg-smpp #${ines_8035} button,
      body.gg-smpp #${ben_7907} button,
      body.gg-smpp #${stijn_7882} button,
      body.gg-smpp #${roos_7874} button,
      body.gg-smpp #thomas_2486 .gg-chat-profile-card button {
        background:var(--color-base00,#max_9176) !important;
        border-color:var(--color-base02,#laura_4910) !important;
        color:var(--color-text,#202938) !important;
        border-radius:.9rem;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #${eva_1425} .gg-chat-button,
      body.gg-smpp #${roos_7874} .gg-chat-button,
      body.gg-smpp #thomas_2486 .gg-chat-profile-save,
      body.gg-smpp #thomas_2486 .gg-chat-profile-edit .gg-chat-mod {
        background:var(--color-base02,#noah_5498) !important;
        border-color:var(--color-accent,#yannick_4284) !important;
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${eva_1425} button:hover:not(:disabled),
      body.gg-smpp #${ines_8035} button:hover:not(:disabled),
      body.gg-smpp #${ben_7907} button:hover:not(:disabled),
      body.gg-smpp #${stijn_7882} button:hover:not(:disabled),
      body.gg-smpp #${roos_7874} button:hover:not(:disabled),
      body.gg-smpp #thomas_2486 .gg-chat-profile-card button:hover:not(:disabled) {
        background:var(--color-base02,#roos_3054) !important;
        border-color:var(--color-accent,#yannick_4284) !important;
      }
      body.gg-smpp #${eva_1425} input[type="checkbox"],
      body.gg-smpp #${eva_1425} input[type="range"],
      body.gg-smpp #${roos_7874} input[type="checkbox"] { accent-color:var(--color-accent,#yannick_4284); }
      body.gg-smpp #${eva_1425} :focus-visible,
      body.gg-smpp #${ines_8035} :focus-visible,
      body.gg-smpp #${ben_7907} :focus-visible,
      body.gg-smpp #${stijn_7882} :focus-visible,
      body.gg-smpp #${roos_7874} :focus-visible,
      body.gg-smpp #thomas_2486 .gg-chat-profile-card :focus-visible {
        outline-color:var(--color-accent,#yannick_4284) !important;
      }
    `
		document.head.appendChild(lars_6206)
		const bas_6357 = document.createElement('div')
		bas_6357.id = eva_1425
		bas_6357.setAttribute('role', 'dialog')
		bas_6357.setAttribute('aria-modal', 'true')
		bas_6357.setAttribute('aria-label', 'Yalsify-chat')
		bas_6357.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <button class="gg-chat-presence" id="alex_3063" type="button" aria-label="Online leden bekijken" aria-describedby="isa_9880">
            <svg class="gg-chat-presence-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <span id="koen_5336">0</span>
            <span class="gg-chat-presence-tooltip" id="isa_9880" role="tooltip">
              <strong>Online in deze ruimte</strong>
              <span class="gg-chat-presence-tooltip-status" id="daan_5322">Verbind met een chatruimte om online leden te bekijken.</span>
              <span class="gg-chat-presence-tooltip-list" id="maya_5098"></span>
            </span>
          </button>
          <strong class="gg-chat-title">Yalsify-chat</strong>
          <details class="gg-chat-topbar-menu" id="yara_2511" hidden>
            <summary class="gg-chat-mod gg-chat-topbar-menu-toggle">
              <svg class="gg-chat-topbar-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9h11a4 4 0 0 1 3.8 5.3l-1.1 3.2a2 2 0 0 1-3.1 1l-3.1-2.2h-4l-3.1 2.2a2 2 0 0 1-3.1-1l-1.1-3.2A4 4 0 0 1 6.5 9Z"/><path d="M7 12v4m-2-2h4m7-.5h.01M18 15.5h.01"/></svg>
              <span>Spelletjes</span>
            </summary>
            <div class="gg-chat-topbar-menu-panel" aria-label="Spelletjes">
              <button class="gg-chat-mod" id="jasmine_4070" type="button">🔢 Counting</button>
              <button class="gg-chat-mod" id="tessa_7415" type="button">🎯 Raad het getal</button>
              <button class="gg-chat-mod" id="laura_6584" type="button">🔤 Woordenslang</button>
            </div>
          </details>
          <details class="gg-chat-topbar-menu" id="lisa_5060" hidden>
            <summary class="gg-chat-mod gg-chat-topbar-menu-toggle">
              <svg class="gg-chat-topbar-menu-icon" id="aaron_5783" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 5 4 4-7 4 7 5-4-2 11H5L3 8Z"/><path d="M6 22h12"/></svg>
              <svg class="gg-chat-topbar-menu-icon" id="nina_2816" viewBox="0 0 24 24" aria-hidden="true" hidden><path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>
              <span id="maya_6879">Owner beheer</span>
            </summary>
            <div class="gg-chat-topbar-menu-panel" aria-label="Owner beheer">
              <button class="gg-chat-mod" id="bas_2217" type="button" hidden>Chatbeheer</button>
              <button class="gg-chat-mod" id="anouk_1634" type="button" hidden>Gebruikers dempen</button>
              <button class="gg-chat-mod" id="emma_3070" type="button" hidden>Gebande accounts</button>
              <button class="gg-chat-mod" id="jasmine_1988" type="button" hidden>Geblokkeerde woorden</button>
              <button class="gg-chat-mod" id="tim_4588" type="button" hidden>Woordfiltermeldingen</button>
              <button class="gg-chat-mod" id="tessa_9074" type="button" hidden>Moderatielogboek</button>
            </div>
          </details>
          <button class="gg-chat-settings-toggle" type="button" aria-label="Chatinstellingen openen" title="Chatinstellingen openen" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.7 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.7 8.92a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.02 4a1.65 1.65 0 0 0 1-1.51V2.4a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
          </button>
          <button class="gg-chat-fullscreen" type="button" aria-label="Volledig scherm inschakelen" title="Volledig scherm inschakelen" aria-pressed="false"></button>
          <button class="gg-chat-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
          <section class="gg-chat-settings-panel" id="xander_4838" aria-label="Chatinstellingen" tabindex="-1" hidden>
            <strong>Chatinstellingen</strong>
            <button class="gg-chat-mod" id="ruben_8946" type="button">Mijn profiel</button>
            <div class="gg-chat-theme-setting">
              <div class="gg-chat-theme-setting-copy">
                <strong>Donkere modus</strong>
                <span class="gg-chat-theme-setting-status" id="vera_3632">Uit</span>
              </div>
              <button class="gg-chat-theme" type="button" aria-label="Donkere modus inschakelen" title="Donkere modus inschakelen" aria-pressed="false"></button>
            </div>
            <div class="gg-chat-room-setting" id="casper_5355" hidden>
              <strong>Chatruimte</strong>
              <label class="gg-chat-room-topbar" id="xander_9618">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-5 4v-4.5a2.5 2.5 0 0 1-2-2.5Z"/></svg>
                <select class="gg-chat-input" id="luna_9141" aria-label="Ruimte">
                  <option value="algemeen">Algemeen</option>
                </select>
              </label>
            </div>
            <label class="gg-chat-preference" for="emma_9285">Accentkleur
              <input id="emma_9285" type="color" value="#yannick_4284">
            </label>
            <input id="finn_6895" type="hidden">
            <label class="gg-chat-preference-check" for="roos_5357">
              <input id="roos_5357" type="checkbox" checked>
              Toon de Verstuur-knop
            </label>
            <label class="gg-chat-preference-check" id="noah_8884" for="aaron_2123" hidden>
              <input id="aaron_2123" type="checkbox">
              Verberg regels voor mij
            </label>
            <label class="gg-chat-preference-check" id="ruben_8655" for="eva_7274" hidden>
              <input id="eva_7274" type="checkbox">
              Verberg mijn badge voor iedereen
            </label>
            <label class="gg-chat-preference-check" id="victor_9126" for="rick_6839" hidden>
              <input id="rick_6839" type="checkbox">
              Toon mijn verified-badge in plaats van mijn rolbadge
            </label>
            <label class="gg-chat-preference" id="eva_9409" for="yara_1977" hidden>Mijn zichtbare badge
              <select id="yara_1977" class="gg-chat-input"></select>
            </label>
          </section>
        </header>
        <aside class="gg-chat-admin-nav" id="roos_4580" aria-label="Beheer" hidden></aside>
        <div class="gg-chat-body">
          <section class="gg-chat-auth" id="maarten_3598" aria-labelledby="rick_5313">
            <div class="gg-chat-auth-card">
              <div class="gg-chat-auth-side">
                <svg class="gg-chat-auth-rossi" viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg>
                <strong>Yalsify chat</strong>
                <span>Meld je aan om mee te praten.</span>
              </div>
              <div class="gg-chat-auth-main">
              <div class="gg-chat-auth-intro">
                <h2 id="rick_5313">Aanmelden</h2>
              </div>
              <div class="gg-chat-auth-provider-list">
                <button class="gg-chat-button gg-chat-auth-provider" data-auth-provider="google" type="button">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.35 12.2c0-.7-.06-1.37-.18-2.02H12v3.82h5.24a4.48 4.48 0 0 1-1.94 2.94v2.4h3.14c1.84-1.7 2.91-4.2 2.91-7.14Z"/><path fill="#34A853" d="M12 21.72c2.63 0 4.84-.87 6.45-2.37l-3.14-2.4c-.87.58-1.98.93-3.31.93-2.54 0-4.7-1.71-5.47-4.01H3.28v2.48A9.73 9.73 0 0 0 12 21.72Z"/><path fill="#emma_7451" d="M6.53 13.87a5.84 5.84 0 0 1 0-3.74V7.65H3.28a9.73 9.73 0 0 0 0 8.7l3.25-2.48Z"/><path fill="#katie_3140" d="M12 6.12c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.83 3.2 14.63 2.28 12 2.28a9.73 9.73 0 0 0-8.72 5.37l3.25 2.48C7.3 7.83 9.46 6.12 12 6.12Z"/></svg>
                  <span>Doorgaan met Google</span>
                </button>
                <button class="gg-chat-button gg-chat-auth-provider gg-chat-auth-provider--github" data-auth-provider="github" type="button">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.73 2.58 3.94 1.83.1-.72.39-1.22.7-1.5-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
                  <span>Doorgaan met GitHub</span>
                </button>
                <button class="gg-chat-button gg-chat-auth-provider gg-chat-auth-provider--discord" data-auth-provider="discord" type="button">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.73 5.1A18.3 18.3 0 0 0 15.2 3.7l-.56 1.14a16.9 16.9 0 0 0-5.28 0L8.8 3.7a18.3 18.3 0 0 0-4.53 1.4C1.4 9.32.63 13.43 1.02 17.48a18.4 18.4 0 0 0 5.55 2.8l1.2-1.95a12 12 0 0 1-1.9-.92l.47-.37c3.67 1.7 7.65 1.7 11.28 0l.48.37a12 12 0 0 1-1.9.92l1.2 1.95a18.4 18.4 0 0 0 5.55-2.8c.46-4.7-.78-8.77-3.22-12.38ZM8.8 14.93c-1.1 0-2-.99-2-2.2s.88-2.2 2-2.2 2 .99 2 2.2-.9 2.2-2 2.2Zm6.4 0c-1.1 0-2-.99-2-2.2s.88-2.2 2-2.2 2 .99 2 2.2-.9 2.2-2 2.2Z"/></svg>
                  <span>Doorgaan met Discord</span>
                </button>
              </div>
              <div class="gg-chat-message-status" id="xander_9614" role="status" aria-live="polite"></div>
              </div>
            </div>
          </section>
          <div class="gg-chat-block-screen" id="willem_2501" role="alert" hidden>
            <button class="gg-chat-close gg-chat-block-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
            <svg class="gg-chat-block-rossi" id="vera_4414" viewBox="0 0 256 256" aria-hidden="true"></svg>
            <h3 id="maya_4185"></h3>
            <p id="seppe_9442"></p>
            <div class="gg-chat-block-timer" id="rick_3116" aria-live="off"></div>
            <p class="gg-chat-block-reason" id="daan_4120" hidden></p>
            <button class="gg-chat-button" id="lucas_8971" type="button">Uitloggen</button>
          </div>
          <div class="gg-chat-message-status" id="ruben_8739">Kies een manier om door te gaan en mee te praten.</div>
          <div class="gg-chat-userbar" id="isa_8723" hidden>
            <span id="amber_6621"></span>
            <button class="gg-chat-button" id="yvonne_4176" type="button">Uitloggen</button>
          </div>
          <div id="maya_5274" hidden>
            <div class="gg-chat-restriction" id="maarten_8797" hidden></div>
            <div id="noah_7265">
              <div class="gg-chat-message-status" id="daan_8128" role="status" aria-live="polite"></div>
              <section class="gg-chat-command-help" id="anouk_3554" aria-label="Botcommando's" hidden></section>
              <div class="gg-chat-pinned" id="lars_1589" aria-label="Vastgemaakte berichten" hidden></div>
              <div class="gg-chat-message-toolbar">
                <input class="gg-chat-message-search" id="wout_7504" type="search" placeholder="Zoek in geladen berichten…" aria-label="Zoek in geladen berichten">
                <span class="gg-chat-message-count" id="vera_7040" role="status" aria-live="polite"></span>
                <button class="gg-chat-jump-latest" id="sofia_6304" type="button" hidden>Naar nieuwste</button>
              </div>
              <div class="gg-chat-messages" id="dylan_5487" aria-live="polite"><div class="gg-chat-empty">Berichten laden…</div></div>
              <form class="gg-chat-compose" id="isa_8730">
                <div class="gg-chat-reply-pending" id="fleur_8566" hidden>
                  <span id="zoe_8010"></span>
                  <button id="milo_1299" type="button" aria-label="Antwoord annuleren">×</button>
                </div>
                <input class="gg-chat-input" id="vera_4044" maxlength="1000" autocomplete="off" placeholder="Typ een bericht… (gebruik :fire: voor een emoji)" aria-label="Bericht">
                <button class="gg-chat-compose-emoji" id="daan_8409" type="button" aria-label="Emoji invoegen" title="Emoji invoegen" aria-expanded="false" aria-controls="stefan_1080"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14.5s1.3 2 4 2 4-2 4-2"/><path d="M9 9.5h.01M15 9.5h.01"/></svg></button>
                <button class="gg-chat-button" id="zoe_4389" type="submit" disabled>Verstuur</button>
                <div class="gg-chat-emoji-suggestions" id="ruben_4911" role="listbox" aria-label="Emoji-suggesties" hidden></div>
                <div class="gg-chat-emoji-picker" id="stefan_1080" hidden></div>
                <div class="gg-chat-mention-menu" id="finn_6914" role="listbox" aria-label="Gebruikers en rollen" hidden></div>
              </form>
              <div class="gg-chat-admin-tools" id="tessa_4562" hidden>
                <div class="gg-chat-admin-header">
                  <strong>Moderatie-logboek</strong>
                  <button class="gg-chat-mod" id="sofia_8026" type="button">Terug naar chat</button>
                </div>
                <div class="gg-chat-logs" id="stefan_7800"></div>
              </div>
              <div class="gg-chat-ban-tools" id="maya_3502" hidden>
                <div class="gg-chat-admin-header">
                  <strong>Gebande accounts</strong>
                  <button class="gg-chat-mod" id="hans_7122" type="button">Terug naar chat</button>
                </div>
                <div class="gg-chat-message-status" id="alex_5463" role="status" aria-live="polite"></div>
                <div id="maya_5256"></div>
              </div>
            </div>
            <section class="gg-chat-owner-panel" id="stefan_3591" data-admin-tab="users" hidden>
              <div class="gg-chat-admin-header">
                <div class="gg-chat-admin-heading">
                  <h2>Chatbeheer</h2>
                  <p class="gg-chat-owner-status" id="lotte_2113">Beheer chatnamen en rollen van gebruikers.</p>
                </div>
                <button class="gg-chat-mod" id="casper_8421" type="button">Terug naar chat</button>
              </div>
              <nav class="gg-chat-admin-actions" aria-label="Beheertools">
                <button class="gg-chat-mod" id="lars_9384" type="button">Rollen beheren</button>
                <button class="gg-chat-mod" id="max_3493" type="button">Gebruikers dempen</button>
                <button class="gg-chat-mod" id="bram_4031" type="button">Thema-bibliotheek</button>
              </nav>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="ines_8145" hidden>
                  <strong>Botprofielen</strong>
                  <div class="gg-chat-owner-status" id="laura_4854" role="status" aria-live="polite"></div>
                  <div class="gg-chat-bot-profile-list" id="stefan_3278"></div>
                </section>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="anouk_2870" hidden>
                  <strong>Chatregels vóór deelname</strong>
                  <textarea id="casper_8599" maxlength="5000" aria-label="Chatregels"></textarea>
                  <button class="gg-chat-button" id="jasmine_9607" type="button">Regels opslaan</button>
                  <div class="gg-chat-owner-status" id="zoe_5711" role="status" aria-live="polite"></div>
                </section>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="ward_7283" hidden>
                <strong>Eigen emoji's toevoegen</strong>
                <form class="gg-chat-custom-emoji-form" id="casper_7161">
                  <label>Naam (letters, cijfers en _)<input id="kevin_6145" type="text" maxlength="24" pattern="[A-Za-z0-9_]{2,24}" placeholder="bijv. yalsify" required></label>
                  <label>Afbeelding (PNG, JPG, GIF of WebP)<input id="stefan_1751" type="file" accept="image/png,image/jpeg,image/gif,image/webp" required></label>
                  <button class="gg-chat-button" id="alex_6047" type="submit">Emoji toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="stefan_2606" role="status" aria-live="polite"></div>
                <div class="gg-chat-custom-emoji-list" id="eli_7104"></div>
              </section>
              <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="eli_8662">
                <div class="gg-chat-user-directory-head"><h3>Dagoverzicht</h3></div>
                <div class="gg-chat-day-controls">
                  <input id="wout_1222" type="date" aria-label="Dag">
                  <button class="gg-chat-mod" id="finn_4474" type="button">Vernieuwen</button>
                </div>
                <div class="gg-chat-owner-summary gg-chat-day-cards" id="luna_9763"></div>
                <div class="gg-chat-owner-status" id="luna_7775" role="status" aria-live="polite"></div>
              </section>
              <section class="gg-chat-user-directory" id="stefan_1359">
                <div class="gg-chat-user-directory-head"><h3>Gebruikers</h3></div>
                <div class="gg-chat-owner-summary" id="thomas_3676"></div>
                <input class="gg-chat-owner-search" id="niels_4324" type="search" placeholder="Zoek op e-mailadres of chatnaam…" aria-label="Zoek gebruikers op e-mailadres of chatnaam">
                <div class="gg-chat-owner-filters" id="stijn_4862"><button class="gg-chat-owner-filter on" data-filter="all" type="button">Alle</button><button class="gg-chat-owner-filter" data-filter="banned" type="button">Geband</button><button class="gg-chat-owner-filter" data-filter="staff" type="button">Staff</button><button class="gg-chat-owner-filter" data-filter="noname" type="button">Zonder chatnaam</button></div>
                <div class="gg-chat-owner-status" id="jasmine_9272" role="status" aria-live="polite"></div>
                <div id="pieter_5775"></div>
              </section>
            </section>
            <section class="gg-chat-owner-panel" id="luna_2707" hidden>
              <div class="gg-chat-admin-header">
                <div class="gg-chat-admin-heading"><h2>Thema-bibliotheek</h2><p class="gg-chat-owner-status">Beheer thema’s voor iedereen.</p></div>
                <button class="gg-chat-mod" id="lotte_3155" type="button">Terug naar Chatbeheer</button>
              </div>
              <form class="gg-chat-theme-editor" id="wout_4647">
                <input id="wout_8560" type="hidden">
                <label>Naam<input id="jasmine_4651" type="text" maxlength="32" autocomplete="off" required></label>
                <div class="gg-chat-theme-fields">
                  <label>Navigatiekleur<input id="bas_1848" type="color" value="#yannick_4284" required></label>
                  <label>Achtergrondkleur<input id="niels_3027" type="color" value="#finn_1202" required></label>
                  <label>Lettertype<select id="amber_5289"><option value="system">Systeemstandaard</option><option value="arial">Arial</option><option value="georgia">Georgia</option><option value="verdana">Verdana</option><option value="trebuchet">Trebuchet MS</option><option value="times">Times New Roman</option><option value="monospace">Courier New</option></select></label>
                </div>
                <label class="gg-chat-theme-publish"><input id="casper_9416" type="checkbox" checked> Direct zichtbaar voor iedereen</label>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="koen_6495" type="submit">Thema opslaan</button>
                  <button class="gg-chat-mod" id="lars_4107" type="button">Nieuw thema</button>
                </div>
              </form>
              <div class="gg-chat-owner-status" id="hans_8694" role="status" aria-live="polite"></div>
              <div class="gg-chat-theme-list" id="yvonne_6745"></div>
            </section>
            <section class="gg-chat-owner-panel" id="jelle_9517" hidden>
              <div><button class="gg-chat-mod" id="yara_2750" type="button">Terug naar gebruikers</button></div>
              <strong>Rollen beheren</strong>
              <div><button class="gg-chat-mod" id="zara_9573" type="button" hidden>Rollenvolgorde</button></div>
              <div id="ines_8669" hidden>
                <strong>Rollenvolgorde</strong>
                <div class="gg-chat-owner-status">Sleep een rol omhoog of omlaag. De bovenste rol staat bovenaan.</div>
                <ol id="lotte_4794"></ol>
              </div>
              <div class="gg-chat-owner-status" id="noah_6776" role="status" aria-live="polite"></div>
              <form class="gg-chat-role-editor" id="ruben_6247">
                <strong>Owner-badge</strong>
                <div class="gg-chat-role-editor-fields">
                  <input id="hans_3345" type="text" maxlength="16" placeholder="OWNER" aria-label="Owner-badgetekst" required>
                  <input id="yannick_2197" type="hidden">
                  <input id="laura_9965" type="color" value="#9a651c" aria-label="Owner-badgekleur">
                  <input id="sofia_1789" type="color" value="#willem_3905" aria-label="Tweede owner-badgekleur">
                  <select id="eli_7033" aria-label="Owner-naamkleureffect">
                    <option value="solid">Effen</option>
                    <option value="gradient">Naamverloop</option>
                    <option value="rainbow">Regenboognaam</option>
                  </select>
                </div>
                <div id="yara_3791" class="gg-chat-role-emoji-picker" aria-label="Kies een geüploade emoji"></div>
                <div class="gg-chat-owner-status" id="fleur_8813" role="status" aria-live="polite"></div>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="luna_9215" type="submit">Owner-badge opslaan</button>
                </div>
              </form>
              <form class="gg-chat-role-editor" id="pieter_2745">
                <input id="yvonne_6157" type="hidden">
                <div class="gg-chat-role-editor-fields">
                  <input id="casper_7092" type="text" maxlength="32" placeholder="Rolnaam" aria-label="Rolnaam" required>
                  <input id="stijn_4047" type="text" maxlength="16" placeholder="Badge" aria-label="Badgetekst" required>
                  <input id="lotte_4901" type="hidden">
                  <input id="aaron_2836" type="color" value="#yannick_4284" aria-label="Badgekleur">
                  <input id="katie_7403" type="color" value="#willem_3905" aria-label="Tweede badgekleur">
                  <select id="sofia_2935" aria-label="Naamkleureffect">
                    <option value="solid">Effen</option>
                    <option value="gradient">Naamverloop</option>
                    <option value="rainbow">Regenboognaam</option>
                  </select>
                </div>
                <div id="sofia_9641" class="gg-chat-role-emoji-picker" aria-label="Kies een geüploade emoji"></div>
                <div class="gg-chat-role-permissions">
                  <label><input type="checkbox" name="permission" value="moderate_chat"> Berichten modereren, leden dempen en woordmeldingen bekijken</label>
                  <label><input type="checkbox" name="permission" value="manage_bans"> Bans beheren</label>
                  <label><input type="checkbox" name="permission" value="access_mod_chat"> Toegang tot Mod-chat</label>
                  <label><input type="checkbox" name="permission" value="assign_roles"> Bestaande rollen toewijzen</label>
                  <label><input type="checkbox" name="permission" value="manage_names"> Chatnamen en naamrechten beheren</label>
                  <label><input type="checkbox" name="permission" value="manage_blocked_words"> Geblokkeerde woorden beheren</label>
                  <label><input type="checkbox" name="permission" value="manage_chat_rules"> Chatregels aanpassen</label>
                  <label><input type="checkbox" name="permission" value="manage_rooms"> Rolruimtes beheren</label>
                  <label><input type="checkbox" name="permission" value="manage_emojis"> Eigen emoji's beheren</label>
                  <label><input type="checkbox" name="permission" value="manage_banner"> Profielbanner uploaden</label>
                  <label><input type="checkbox" name="permission" value="manage_minigames"> Ownerpaneel in games gebruiken</label>
                </div>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="jelle_7232" type="submit">Rol opslaan</button>
                  <button class="gg-chat-mod" id="robin_1009" type="button">Nieuwe rol</button>
                </div>
              </form>
              <div id="milo_3286"></div>
              <div id="mila_2269" hidden>
                <strong>Rolruimtes</strong>
                <form class="gg-chat-room-editor" id="ben_1045">
                  <label>Ruimtenaam<input id="willem_5837" type="text" maxlength="40" required></label>
                  <label>Toegang voor<select id="zoe_1146" required></select></label>
                  <button class="gg-chat-button" type="submit">Ruimte maken</button>
                </form>
                <div class="gg-chat-owner-status" id="thomas_9669" role="status" aria-live="polite"></div>
                <div class="gg-chat-room-list" id="stefan_6285"></div>
              </div>
            </section>
            <section class="gg-chat-owner-panel" id="jelle_2689" hidden>
              <div><button class="gg-chat-mod" id="max_4162" type="button">Terug naar Chatbeheer</button></div>
              <strong>Gebruikers dempen</strong>
              <div class="gg-chat-owner-status">Bekijk actieve dempingen en hef ze op. Owners kunnen ook nieuwe accounts dempen (maximaal 7 dagen).</div>
              <input class="gg-chat-owner-search" id="niels_7117" type="search" placeholder="Zoek op e-mailadres of chatnaam…" aria-label="Zoek accounts om te dempen">
              <div class="gg-chat-owner-status" id="hans_8934" role="status" aria-live="polite"></div>
              <div class="gg-chat-owner-mute-list" id="anouk_3200"></div>
            </section>
            <section class="gg-chat-owner-panel" id="stefan_2854" hidden>
              <div><button class="gg-chat-mod" id="noah_7470" type="button">Terug naar chat</button></div>
              <div class="gg-chat-bw-section">
                <strong>Geblokkeerde woorden</strong>
                <div class="gg-chat-owner-status">Voeg woorden toe aan het chatfilter of deblokkeer een woord dat onterecht wordt tegengehouden.</div>
                <form class="gg-chat-room-editor" id="maya_3092">
                  <label>Woord toevoegen<input id="max_6303" type="text" maxlength="80" pattern="[A-Za-z0-9]+" required></label>
                  <button class="gg-chat-button" type="submit">Toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="zara_8044" role="status" aria-live="polite"></div>
                <div class="gg-chat-blocked-words" id="ruben_4634"></div>
              </div>
              <div class="gg-chat-wl-section">
                <strong>Whitelisted words</strong>
                <div class="gg-chat-owner-status">Woorden die het filter nooit mag blokkeren, ook niet als ze een geblokkeerd woord bevatten.</div>
                <form class="gg-chat-room-editor" id="lucas_4456">
                  <label>Woord toevoegen<input id="yannick_2115" type="text" maxlength="80" pattern="[A-Za-z0-9]+" required></label>
                  <button class="gg-chat-button" type="submit">Toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="alex_1259" role="status" aria-live="polite"></div>
                <div class="gg-chat-blocked-words" id="quinn_4876"></div>
              </div>
            </section>
            <section class="gg-chat-word-alerts" id="ruben_2270" hidden>
              <strong>Geblokkeerde woorden</strong>
              <div class="gg-chat-owner-status" id="jules_1735" role="status" aria-live="polite">Meldingen laden…</div>
              <div class="gg-chat-word-alert-list" id="quinn_5012"></div>
            </section>
          </div>
        </div>
      </section>
    `
		const pieter_7647 = document.createElement('section')
		pieter_7647.id = roos_7874
		pieter_7647.setAttribute('role', 'dialog')
		pieter_7647.setAttribute('aria-modal', 'true')
		pieter_7647.setAttribute('aria-labelledby', 'leon_2252')
		pieter_7647.innerHTML = `
      <div class="gg-chat-name-card">
        <section id="tessa_5517" hidden>
          <h2 id="leon_2252">Welkom in de Yalsify-chat</h2>
          <p>Kies eerst een chatnaam. Andere chatgebruikers zien deze naam bij je berichten.</p>
          <label for="bram_6734">Chatnaam</label>
          <input class="gg-chat-input" id="bram_6734" type="text" maxlength="24" autocomplete="nickname" required placeholder="Kies een naam">
          <div class="gg-chat-rules-countdown" id="roos_1756" role="status" aria-live="polite"></div>
          <button class="gg-chat-button" id="dylan_6556" type="button">Naam opslaan</button>
        </section>
        <section id="leon_6768" hidden>
          <div class="gg-chat-rules-top">
            <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg>
            <div>
              <h2 id="willem_7251">Chatregels</h2>
              <p>Lees even voor je meepraat.</p>
            </div>
          </div>
          <ol class="gg-chat-rules-list" id="victor_1589"></ol>
          <div class="gg-chat-rules-foot">
            <div class="gg-chat-rules-countdown" id="bram_8761" aria-live="polite"></div>
            <button class="gg-chat-button" id="yara_2741" type="button" disabled>Ik accepteer de regels</button>
          </div>
        </section>
      </div>
    `
		const maarten_6498 = document.createElement('div')
		maarten_6498.id = ines_8035
		maarten_6498.setAttribute('role', 'dialog')
		maarten_6498.setAttribute('aria-modal', 'true')
		maarten_6498.setAttribute('aria-label', 'Counting chat')
		maarten_6498.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Counting · Yalsify-chat</strong>
          <div class="gg-counting-score" aria-label="Huidige teller">
            <span class="gg-counting-score-label">TELLER</span>
            <span class="gg-counting-score-value" id="finn_8593">0</span>
          </div>
          <button class="gg-chat-close" id="jasmine_6170" type="button" aria-label="Counting sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="daan_7961" role="status" aria-live="polite">Verbinden met Counting…</div>
          <div class="gg-chat-messages" id="stefan_6495" aria-live="polite"><div class="gg-chat-empty">Berichten laden…</div></div>
          <form class="gg-chat-compose" id="pieter_6528">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="fleur_2550" maxlength="1000" autocomplete="off" placeholder="Typ een bericht of het volgende cijfer…" aria-label="Bericht of volgend cijfer">
              <button class="gg-chat-button" id="finn_4642" type="submit">Verstuur</button>
            </div>
          </form>
        </div>
      </section>
    `
		const yannick_9628 = document.createElement('div')
		yannick_9628.id = ben_7907
		yannick_9628.setAttribute('role', 'dialog')
		yannick_9628.setAttribute('aria-modal', 'true')
		yannick_9628.setAttribute('aria-label', 'Raad het getal')
		yannick_9628.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Raad het getal · Yalsify-chat</strong>
          <div class="gg-counting-score" aria-label="Huidige ronde">
            <span class="gg-counting-score-label">RONDE</span>
            <span class="gg-counting-score-value" id="aaron_8347">1</span>
          </div>
          <button class="gg-chat-close" id="willem_5464" type="button" aria-label="Raad het getal sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="maya_1189" role="status" aria-live="polite">Verbinden met het spel…</div>
          <div class="gg-chat-messages" id="sofia_2067" aria-live="polite"><div class="gg-chat-empty">Gokken laden…</div></div>
          <form class="gg-chat-compose" id="fleur_1401">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="seppe_9679" type="number" min="1" max="100" step="1" inputmode="numeric" autocomplete="off" placeholder="Raad een getal van 1 tot 100…" aria-label="Raad een getal van 1 tot 100" required>
              <button class="gg-chat-button" id="dylan_5396" type="submit">Raad</button>
            </div>
          </form>
        </div>
      </section>
    `
		const stijn_6547 = document.createElement('div')
		stijn_6547.id = stijn_7882
		stijn_6547.setAttribute('role', 'dialog')
		stijn_6547.setAttribute('aria-modal', 'true')
		stijn_6547.setAttribute('aria-label', 'Woordenslang')
		stijn_6547.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Woordenslang · Yalsify-chat</strong>
          <div class="gg-counting-score" aria-label="Aantal woorden">
            <span class="gg-counting-score-label">WOORDEN</span>
            <span class="gg-counting-score-value" id="lucas_2428">0</span>
          </div>
          <button class="gg-chat-close" id="bas_6847" type="button" aria-label="Woordenslang sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="jelle_7548" role="status" aria-live="polite">Verbinden met het spel…</div>
          <div class="gg-chat-messages" id="xander_8095" aria-live="polite"><div class="gg-chat-empty">Woordketting laden…</div></div>
          <form class="gg-chat-compose" id="maya_8930">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="wout_1360" type="text" maxlength="24" autocomplete="off" placeholder="Typ een woord…" aria-label="Typ een woord" required>
              <button class="gg-chat-button" id="casper_9650" type="submit">Verstuur</button>
            </div>
          </form>
        </div>
      </section>
    `
		bas_6357.addEventListener('click', wout_9177 => {
			if (wout_9177.target === bas_6357 || wout_9177.target.closest('.gg-chat-close')) fleur_6657()
		})
		maarten_6498.addEventListener('click', yannick_5283 => {
			if (yannick_5283.target === maarten_6498 || yannick_5283.target.closest('#jasmine_6170')) ines_9025()
		})
		yannick_9628.addEventListener('click', luna_5493 => {
			if (luna_5493.target === yannick_9628 || luna_5493.target.closest('#willem_5464')) jules_5452()
		})
		stijn_6547.addEventListener('click', mila_5576 => {
			if (mila_5576.target === stijn_6547 || mila_5576.target.closest('#bas_6847')) lars_4269()
		})
		bas_6357.querySelector('.gg-chat-theme').addEventListener('click', aaron_8724)
		bas_6357.querySelector('.gg-chat-settings-toggle').addEventListener('click', yvonne_1703)
		bas_6357.querySelector('#emma_9285').addEventListener('change', bram_9419 => {
			jules_2095 = bram_9419.target.value
			casper_6887()
			lars_6312({
				accent: jules_2095
			})
		})
		bas_6357.querySelector('#roos_5357').addEventListener('change', yara_3175 => {
			lars_9422 = yara_3175.target.checked
			casper_6887()
			lars_6312({
				showSendButton: lars_9422
			})
		})
		bas_6357.querySelector('#aaron_2123').addEventListener('change', ward_4098 => {
			milo_3952 = ward_4098.target.checked
			lars_6312({
				hideRulesForMe: milo_3952,
				hideRulesForMeUserId: jules_3585
			})
		})
		bas_6357.querySelector('#eva_7274').addEventListener('change', eva_5652)
		bas_6357.querySelector('#rick_6839').addEventListener('change', anouk_4602)
		bas_6357.addEventListener('click', stefan_4043 => {
			if (!stefan_4043.target.closest('.gg-chat-topbar-menu')) {
				bas_6357.querySelectorAll('.gg-chat-topbar-menu[open]').forEach(eva_4761 => (eva_4761.open = false))
			} else if (stefan_4043.target.closest('.gg-chat-topbar-menu-panel button')) {
				bas_6357.querySelectorAll('.gg-chat-topbar-menu[open]').forEach(daan_2903 => (daan_2903.open = false))
			}
			if (!stefan_4043.target.closest('.gg-chat-settings-panel') && !stefan_4043.target.closest('.gg-chat-settings-toggle')) {
				eli_6999(false)
			}
		})
		bas_6357.querySelector('.gg-chat-fullscreen').addEventListener('click', alex_2721)
		bas_6357.querySelectorAll('[data-auth-provider]').forEach(alex_9408 => {
			alex_9408.addEventListener('click', () => zoe_8367(alex_9408.dataset.authProvider))
		})
		bas_6357.querySelector('#yvonne_4176').addEventListener('click', lars_8931)
		bas_6357.querySelector('#lucas_8971').addEventListener('click', lars_8931)
		bas_6357.querySelector('#jasmine_4070').addEventListener('click', sofia_5217)
		maarten_6498.querySelector('#pieter_6528').addEventListener('submit', wout_5682)
		bas_6357.querySelector('#tessa_7415').addEventListener('click', noah_1369)
		yannick_9628.querySelector('#fleur_1401').addEventListener('submit', ward_7704)
		bas_6357.querySelector('#laura_6584').addEventListener('click', robin_3387)
		stijn_6547.querySelector('#maya_8930').addEventListener('submit', daan_3275)
		bas_6357.querySelector('#ruben_8946').addEventListener('click', () => {
			eli_6999(false)
			if (jules_3585) niels_3932(jules_3585)
		})
		bas_6357.querySelector('#milo_1299').addEventListener('click', () => niels_2353(null))
		bas_6357.querySelector('#luna_9141').addEventListener('change', () => {
			lars_2192 = bas_6357.querySelector('#luna_9141').value
			niels_2353(null)
			stefan_1919()
			if (ines_8666) {
				yara_4683()
				if (lars_2192 === roos_2330) sofia_5217()
			}
		})
		bas_6357.querySelector('#casper_8421').addEventListener('click', luna_1165)
		alex_9167(bas_6357)
		bas_6357.querySelector('#bram_4031').addEventListener('click', seppe_2823)
		bas_6357.querySelector('#lotte_3155').addEventListener('click', lars_3123)
		bas_6357.querySelector('#wout_4647').addEventListener('submit', willem_7992)
		bas_6357.querySelector('#lars_4107').addEventListener('click', vera_9887)
		bas_6357.querySelector('#yvonne_6745').addEventListener('click', leon_6627)
		bas_6357.querySelector('#niels_4324').addEventListener('input', yara_8242)
		bas_6357.querySelector('#stefan_3278').addEventListener('submit', stefan_9867)
		bas_6357.querySelector('#max_3493').addEventListener('click', nina_8786)
		bas_6357.querySelector('#max_4162').addEventListener('click', noah_9241)
		bas_6357.querySelector('#niels_7117').addEventListener('input', max_7506)
		bas_6357.querySelector('#maya_3092').addEventListener('submit', yannick_6499)
		bas_6357.querySelector('#finn_4474').addEventListener('click', maarten_5675)
		bas_6357.querySelector('#wout_1222').addEventListener('change', maarten_5675)
		bas_6357.querySelector('#zara_9573').addEventListener('click', () => {
			const maya_6149 = document.getElementById('ines_8669')
			maya_6149.hidden = !maya_6149.hidden
			if (!maya_6149.hidden) lucas_9510()
		})
		bas_6357.querySelector('#lucas_4456').addEventListener('submit', lotte_3936)
		bas_6357.querySelector('#noah_7470').addEventListener('click', fleur_6657)
		bas_6357.querySelector('#lars_9384').addEventListener('click', max_1815)
		bas_6357.querySelector('#yara_2750').addEventListener('click', willem_5478)
		bas_6357.querySelector('#pieter_2745').addEventListener('submit', pieter_1016)
		bas_6357.querySelector('#ruben_6247').addEventListener('submit', finn_6857)
		bas_6357.querySelector('#robin_1009').addEventListener('click', maya_5268)
		bas_6357.querySelector('#ben_1045').addEventListener('submit', alex_1622)
		bas_6357.querySelector('#casper_7161').addEventListener('submit', tim_8540)
		bas_6357.querySelector('#yara_1977').addEventListener('change', vera_2927)
		const isa_1562 = bas_6357.querySelector('#wout_7504')
		isa_1562.addEventListener('input', () => ward_6635(aaron_8689))
		const jelle_2402 = bas_6357.querySelector('#dylan_5487')
		jelle_2402.addEventListener('scroll', xander_1278, {
			passive: true
		})
		bas_6357.querySelector('#sofia_6304').addEventListener('click', () => {
			jelle_2402.scrollTo({
				top: jelle_2402.scrollHeight,
				behavior: 'smooth'
			})
		})
		const ben_9331 = bas_6357.querySelector('#vera_4044')
		ben_9331.addEventListener('input', ruben_2094)
		ben_9331.addEventListener('input', luna_4469)
		const willem_9070 = bas_6357.querySelector('#daan_8409')
		const aaron_8434 = bas_6357.querySelector('#stefan_1080')
		willem_9070.addEventListener('mousedown', koen_4895 => koen_4895.preventDefault())
		willem_9070.addEventListener('click', () => {
			const stijn_1044 = aaron_8434.hidden
			yvonne_7386 = {
				start: ben_9331.selectionStart ?? ben_9331.value.length,
				end: ben_9331.selectionEnd ?? ben_9331.value.length
			}
			roos_3367(false)
			hans_8839(false)
			if (stijn_1044 && !aaron_8434.childElementCount) {
				aaron_8434.appendChild(yara_8111(eli_9000, true))
			}
			aaron_8434.hidden = !stijn_1044
			willem_9070.setAttribute('aria-expanded', String(stijn_1044))
			if (stijn_1044) aaron_8434.querySelector('.gg-chat-emoji-search').focus()
		})
		aaron_8434.addEventListener('keydown', stefan_7372 => {
			if (stefan_7372.key !== 'Escape') return
			aaron_8434.hidden = true
			willem_9070.setAttribute('aria-expanded', 'false')
			willem_9070.focus()
		})
		ben_9331.addEventListener('keydown', jules_3194 => {
			if (jules_3194.key === 'Escape') {
				roos_3367(false)
				hans_8839(false)
				aaron_8434.hidden = true
				willem_9070.setAttribute('aria-expanded', 'false')
			}
			if (jules_3194.key === 'ArrowDown' || jules_3194.key === 'ArrowUp') {
				if (bas_5134(jules_3194.key === 'ArrowDown' ? 1 : -1)) {
					jules_3194.preventDefault()
					return
				}
			}
			if (jules_3194.key === 'Tab' && !document.getElementById('ruben_4911').hidden) {
				if (leon_6905()) jules_3194.preventDefault()
				return
			}
			if (jules_3194.key === 'Enter' && !jules_3194.shiftKey && !document.getElementById('finn_6914').hidden) {
				const olivia_6809 = document.querySelector('#finn_6914 .gg-chat-mention-option')
				if (olivia_6809) {
					jules_3194.preventDefault()
					olivia_6809.click()
				}
			} else if (jules_3194.key === 'Enter' && !jules_3194.shiftKey && leon_6905()) {
				jules_3194.preventDefault()
			}
		})
		bas_6357.querySelector('#isa_8730').addEventListener('submit', leon_6383 => {
			leon_6383.preventDefault()
			lisa_9447()
		})
		bas_6357.querySelector('#anouk_3554').addEventListener('click', eva_5204 => {
			const tessa_2962 = eva_5204.target.closest('[data-command-help-close]')
			if (tessa_2962) {
				aaron_4500()
				return
			}
			const sam_1713 = eva_5204.target.closest('[data-command-example]')
			if (!sam_1713) return
			const sofia_5956 = document.getElementById('vera_4044')
			sofia_5956.value = sam_1713.dataset.commandExample
			sofia_5956.focus()
			sofia_5956.setSelectionRange(sofia_5956.value.length, sofia_5956.value.length)
			aaron_4500()
		})
		bas_6357.querySelector('#isa_8730').addEventListener('click', ines_1594 => {
			if (!ines_1594.target.closest('#finn_6914')) roos_3367(false)
			if (!ines_1594.target.closest('#ruben_4911')) hans_8839(false)
			if (!ines_1594.target.closest('#stefan_1080') && !ines_1594.target.closest('#daan_8409')) {
				aaron_8434.hidden = true
				willem_9070.setAttribute('aria-expanded', 'false')
			}
		})
		document.body.appendChild(bas_6357)
		document.body.appendChild(pieter_7647)
		document.body.appendChild(maarten_6498)
		document.body.appendChild(yannick_9628)
		document.body.appendChild(stijn_6547)
		const sofia_2724 = bas_6357.querySelector('#alex_3063')
		sofia_2724.addEventListener('mouseenter', () => void mila_9456())
		sofia_2724.addEventListener('focus', () => void mila_9456())
		sofia_2724.addEventListener('click', () => void mila_9456())
		koen_6763()
		pieter_7647.addEventListener('click', noah_9877 => {
			if (noah_9877.target === pieter_7647) lisa_7474()
		})
		pieter_7647.querySelector('#dylan_6556').addEventListener('click', maya_3677)
		pieter_7647.querySelector('#yara_2741').addEventListener('click', yvonne_8809)
		bas_6357.querySelector('#jasmine_9607').addEventListener('click', ines_8230)
		rick_5557()
		stijn_2365()
		casper_6887()
	}
	function yannick_6276(seppe_6899, sam_3195 = {}) {
		return new Promise((eva_1511, victor_3343) => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: seppe_6899,
					...sam_3195
				},
				jelle_6460 => {
					if (chrome.runtime.lastError) victor_3343(new Error(chrome.runtime.lastError.message))
					else if (!jelle_6460 || jelle_6460.error) victor_3343(new Error(jelle_6460?.error || 'Geen antwoord van de chatserver.'))
					else eva_1511(eli_9124(seppe_6899, jelle_6460.data))
				}
			)
		})
	}
	function eli_9124(hans_8337, stefan_2785) {
		if (hans_8337 === 'owner-bot-profiles' || hans_8337 === 'owner-save-bot-profile') return stefan_2785
		const max_6487 = chrome.runtime.getURL('images/rossi-avatar.png')
		const stijn_4102 = chrome.runtime.getURL('images/rossi-banner.png')
		if (hans_8337 === 'bot-profile-get' && stefan_2785 && typeof stefan_2785 === 'object') {
			return {
				...stefan_2785,
				nickname: 'Rossi',
				avatar_url: max_6487,
				banner_url: stijn_4102
			}
		}
		const jasmine_7282 = (tim_3182, sofia_7746) => {
			if (!tim_3182 || typeof tim_3182 !== 'object' || sofia_7746 > 6) return
			if (Array.isArray(tim_3182)) {
				tim_3182.forEach(niels_2636 => jasmine_7282(niels_2636, sofia_7746 + 1))
				return
			}
			const lisa_3017 = !tim_3182.user_id && typeof tim_3182.nickname === 'string' && /(^|\s)(bot|systeem)|bot$/i.test(tim_3182.nickname.trim())
			if ((typeof tim_3182.bot_key === 'string' && tim_3182.bot_key) || lisa_3017) {
				tim_3182.nickname = 'Rossi'
				tim_3182.avatar_url = max_6487
			}
			Object.values(tim_3182).forEach(jelle_2525 => jasmine_7282(jelle_2525, sofia_7746 + 1))
		}
		jasmine_7282(stefan_2785, 0)
		return stefan_2785
	}
	function koen_6763() {
		if (pieter_1752) return pieter_1752
		pieter_1752 = document.createElement('div')
		pieter_1752.id = 'thomas_2486'
		pieter_1752.setAttribute('role', 'dialog')
		pieter_1752.setAttribute('aria-modal', 'true')
		pieter_1752.setAttribute('aria-label', 'Chatprofiel')
		pieter_1752.innerHTML = `
      <article class="gg-chat-profile-card">
        <div class="gg-chat-profile-banner-placeholder" id="roos_3988"></div>
        <div class="gg-chat-profile-inner">
          <button class="gg-chat-profile-close" type="button" aria-label="Profiel sluiten">&times;</button>
          <div class="gg-chat-profile-content"></div>
        </div>
      </article>`
		pieter_1752.addEventListener('click', alex_1442 => {
			if (alex_1442.target === pieter_1752 || alex_1442.target.closest('.gg-chat-profile-close')) {
				aaron_7986()
				pieter_1752.classList.remove('open')
			}
		})
		pieter_1752.addEventListener('keydown', anouk_8769 => {
			if (anouk_8769.key === 'Escape') {
				aaron_7986()
				pieter_1752.classList.remove('open')
			}
		})
		document.body.appendChild(pieter_1752)
		return pieter_1752
	}
	function vera_7971(sara_6756, jelle_2027) {
		const xander_1484 = sara_6756.querySelector('#roos_3988')
		if (!xander_1484) return
		if (typeof jelle_2027 === 'string' && jelle_2027) {
			const seppe_6550 = document.createElement('img')
			seppe_6550.className = 'gg-chat-profile-banner'
			seppe_6550.id = 'roos_3988'
			seppe_6550.src = jelle_2027
			seppe_6550.alt = ''
			seppe_6550.addEventListener(
				'error',
				() => {
					if (!seppe_6550.isConnected) return
					const lotte_7617 = document.createElement('div')
					lotte_7617.className = 'gg-chat-profile-banner-placeholder'
					lotte_7617.id = 'roos_3988'
					seppe_6550.replaceWith(lotte_7617)
				},
				{
					once: true
				}
			)
			xander_1484.replaceWith(seppe_6550)
			sara_6756.querySelector('.gg-chat-profile-inner')?.classList.add('has-banner')
			return
		}
		const vera_8323 = document.createElement('div')
		vera_8323.className = 'gg-chat-profile-banner-placeholder'
		vera_8323.id = 'roos_3988'
		xander_1484.replaceWith(vera_8323)
		sara_6756.querySelector('.gg-chat-profile-inner')?.classList.remove('has-banner')
	}
	async function niels_3932(xander_9072) {
		if (typeof xander_9072 !== 'string' || !xander_9072) return
		aaron_7986()
		const ben_6143 = koen_6763()
		ben_6143.querySelector('.gg-chat-profile-card')?.classList.remove('is-editing')
		const thomas_3329 = ben_6143.querySelector('.gg-chat-profile-content')
		thomas_3329.textContent = 'Profiel laden…'
		ben_6143.classList.add('open')
		try {
			const olivia_5662 = await yannick_6276('profile-get', {
				userId: xander_9072
			})
			if (olivia_5662?.user_id === jules_3585 && typeof olivia_5662.nickname === 'string' && olivia_5662.nickname && olivia_5662.nickname !== 'Gebruiker') {
				kevin_4122 = olivia_5662.nickname
				yvonne_1242 = olivia_5662.nickname
				const sara_5589 = document.getElementById('finn_6895')
				if (sara_5589) sara_5589.value = olivia_5662.nickname
			}
			if (olivia_5662?.user_id === jules_3585) {
				niels_2996 = typeof olivia_5662.avatar_url === 'string' ? olivia_5662.avatar_url : ''
			}
			let lars_1656 = {}
			try {
				const emma_5652 = await yannick_6276('role-positions')
				;(Array.isArray(emma_5652) ? emma_5652 : []).forEach(wout_7001 => {
					lars_1656[wout_7001.role_id] = Number(wout_7001.role_position ?? wout_7001.position)
				})
			} catch (pieter_6649) {
				lars_1656 = {}
			}
			const tessa_6032 = (Array.isArray(olivia_5662?.roles) ? [...olivia_5662.roles] : []).sort((maarten_9504, alex_3694) => {
				const roos_4905 = lars_1656[maarten_9504.role_id] ?? 100000
				const isa_9369 = lars_1656[alex_3694.role_id] ?? 100000
				return roos_4905 - isa_9369 || String(maarten_9504.name || '').localeCompare(String(alex_3694.name || ''))
			})
			if (olivia_5662) olivia_5662.roles = tessa_6032
			let robin_3492 = null
			if (olivia_5662?.is_owner) {
				robin_3492 = olivia_5662.owner_badge || {
					badge_label: 'OWNER',
					badge_color: '#9a651c'
				}
			} else if (tessa_6032.length) {
				robin_3492 = tessa_6032[0]
			} else if (olivia_5662?.is_admin && olivia_5662.admin_badge?.badge_label) {
				robin_3492 = olivia_5662.admin_badge
			} else if (olivia_5662?.is_moderator && olivia_5662.moderator_badge?.badge_label) {
				robin_3492 = olivia_5662.moderator_badge
			}
			const alex_3613 = /^#[0-9a-f]{6}$/i.test(robin_3492?.badge_color || '')
				? robin_3492.badge_color
				: /^#[0-9a-f]{6}$/i.test(olivia_5662?.profile_color || '')
					? olivia_5662.profile_color
					: '#ff520e'
			const leon_1161 = /^#[0-9a-f]{6}$/i.test(olivia_5662?.profile_background_color || '') ? olivia_5662.profile_background_color : '#ffffff'
			const stefan_4826 = ben_6143.querySelector('.gg-chat-profile-card')
			const fleur_3391 = Object.hasOwn(mila_3328, olivia_5662?.font_family) ? olivia_5662.font_family : 'system'
			const sara_9296 = emma_6436(leon_1161) === '#fff'
			stefan_4826.style.setProperty('--profile-color', alex_3613)
			stefan_4826.style.setProperty('--profile-background', leon_1161)
			stefan_4826.style.setProperty('--profile-text', emma_6436(leon_1161))
			stefan_4826.style.setProperty('--profile-muted', sara_9296 ? 'rgba(255,255,255,.76)' : '#5f6875')
			stefan_4826.style.setProperty('--profile-section-background', sara_9296 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.58)')
			stefan_4826.style.setProperty('--profile-section-border', sara_9296 ? 'rgba(255,255,255,.2)' : 'rgba(17,24,39,.12)')
			stefan_4826.style.setProperty('--profile-role-background', sara_9296 ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.82)')
			stefan_4826.style.setProperty('--profile-action-text', emma_6436(alex_3613))
			stefan_4826.style.setProperty('--profile-font', mila_3328[fleur_3391])
			vera_7971(ben_6143, olivia_5662.banner_url)
			const vera_9526 = document.createDocumentFragment()
			const rick_1596 = document.createElement('div')
			rick_1596.className = 'gg-chat-profile-identity'
			const robin_3565 = olivia_5662.avatar_url ? document.createElement('img') : document.createElement('div')
			robin_3565.className = 'gg-chat-profile-avatar'
			if (olivia_5662.avatar_url) {
				robin_3565.src = olivia_5662.avatar_url
				robin_3565.alt = ''
				robin_3565.addEventListener(
					'error',
					() => {
						const luna_7401 = document.createElement('div')
						luna_7401.className = 'gg-chat-profile-avatar'
						luna_7401.textContent = sofia_5484(olivia_5662.nickname || 'Gebruiker')
						rick_5393(luna_7401, olivia_5662.nickname)
						robin_3565.replaceWith(luna_7401)
					},
					{
						once: true
					}
				)
			} else {
				robin_3565.textContent = sofia_5484(olivia_5662.nickname || 'Gebruiker')
				rick_5393(robin_3565, olivia_5662.nickname)
			}
			rick_1596.appendChild(robin_3565)
			const yvonne_4273 = document.createElement('div')
			yvonne_4273.className = 'gg-chat-profile-identity-copy'
			const thomas_3813 = document.createElement('h2')
			thomas_3813.className = 'gg-chat-profile-name'
			thomas_3813.textContent = olivia_5662.nickname || 'Gebruiker'
			yvonne_4273.appendChild(thomas_3813)
			if (robin_3492 && robin_3492.badge_label) {
				const eva_5462 = document.createElement('span')
				eva_5462.className = 'gg-chat-profile-role'
				eva_5462.style.alignSelf = 'flex-start'
				wout_9985(eva_5462, robin_3492, true)
				yvonne_4273.appendChild(eva_5462)
			}
			const roos_9049 = document.createElement('div')
			roos_9049.className = 'gg-chat-profile-status'
			roos_9049.textContent = olivia_5662.status || ''
			yvonne_4273.appendChild(roos_9049)
			if (olivia_5662.bio) {
				const tim_7818 = document.createElement('p')
				tim_7818.className = 'gg-chat-profile-bio'
				tim_7818.textContent = olivia_5662.bio
				yvonne_4273.appendChild(tim_7818)
			}
			rick_1596.appendChild(yvonne_4273)
			vera_9526.appendChild(rick_1596)
			const tim_1805 = document.createElement('section')
			tim_1805.className = 'gg-chat-profile-section'
			const roos_8594 = document.createElement('h3')
			roos_8594.textContent = 'Rollen'
			const robin_2332 = document.createElement('div')
			robin_2332.className = 'gg-chat-profile-roles'
			const jasmine_2771 = []
			if (olivia_5662.is_owner) {
				const willem_8726 = document.createElement('span')
				willem_8726.className = 'gg-chat-profile-role'
				wout_9985(
					willem_8726,
					olivia_5662.owner_badge || {
						badge_label: 'OWNER',
						badge_color: '#9a651c'
					},
					true
				)
				robin_2332.appendChild(willem_8726)
			}
			if (olivia_5662.is_admin) jasmine_2771.push(['Admin', olivia_5662.admin_badge])
			if (olivia_5662.is_moderator) jasmine_2771.push(['Moderator', olivia_5662.moderator_badge])
			jasmine_2771.forEach(([lars_6997, maarten_2604]) => {
				const ines_2280 = document.createElement('span')
				ines_2280.className = 'gg-chat-profile-role'
				if (maarten_2604 && maarten_2604.badge_label) wout_9985(ines_2280, maarten_2604, true)
				else ines_2280.textContent = lars_6997
				robin_2332.appendChild(ines_2280)
			})
			;(Array.isArray(olivia_5662.roles) ? olivia_5662.roles : []).forEach(willem_6633 => {
				const finn_2758 = document.createElement('span')
				finn_2758.className = 'gg-chat-profile-role'
				wout_9985(finn_2758, willem_6633, true)
				robin_2332.appendChild(finn_2758)
			})
			tim_1805.append(roos_8594, robin_2332)
			vera_9526.appendChild(tim_1805)
			if (olivia_5662.user_id === jules_3585) {
				const nina_7596 = document.createElement('button')
				nina_7596.type = 'button'
				nina_7596.className = 'gg-chat-profile-save'
				nina_7596.textContent = 'Profiel aanpassen'
				nina_7596.addEventListener('click', () => milo_7430(olivia_5662))
				vera_9526.appendChild(nina_7596)
			}
			if (dylan_5093 && olivia_5662.user_id !== jules_3585 && !olivia_5662.is_owner) {
				const amber_2440 = document.createElement('section')
				amber_2440.className = 'gg-chat-profile-section'
				const stefan_4956 = document.createElement('h3')
				stefan_4956.textContent = 'Rollen beheren'
				const yvonne_6448 = document.createElement('form')
				yvonne_6448.className = 'gg-chat-profile-edit'
				const hans_2731 = document.createElement('div')
				hans_2731.className = 'gg-chat-profile-role-list'
				const luna_1283 = document.createElement('div')
				luna_1283.className = 'gg-chat-profile-message'
				luna_1283.setAttribute('role', 'status')
				luna_1283.setAttribute('aria-live', 'polite')
				try {
					const sofia_9080 = await yannick_6276('owner-custom-roles')
					const hans_5316 = new Set((Array.isArray(olivia_5662.roles) ? olivia_5662.roles : []).map(bas_3826 => bas_3826.role_id))
					if (Array.isArray(sofia_9080))
						sofia_9080.forEach(niels_1081 => {
							const luna_6915 = document.createElement('label')
							const katie_3563 = document.createElement('input')
							katie_3563.type = 'checkbox'
							katie_3563.value = niels_1081.role_id
							katie_3563.checked = hans_5316.has(niels_1081.role_id)
							const robin_7784 = document.createElement('span')
							robin_7784.textContent = niels_1081.name || niels_1081.badge_label || 'Rol'
							luna_6915.append(katie_3563, robin_7784)
							hans_2731.appendChild(luna_6915)
						})
					if (!hans_2731.childElementCount) luna_1283.textContent = 'Er zijn nog geen eigen rollen.'
					else {
						const sara_9693 = document.createElement('button')
						sara_9693.className = 'gg-chat-profile-save'
						sara_9693.type = 'submit'
						sara_9693.textContent = 'Rollen opslaan'
						yvonne_6448.appendChild(sara_9693)
						yvonne_6448.addEventListener('submit', async fleur_2799 => {
							fleur_2799.preventDefault()
							sara_9693.disabled = true
							luna_1283.textContent = 'Opslaan…'
							try {
								await yannick_6276('owner-set-user-custom-roles', {
									userId: olivia_5662.user_id,
									roleIds: Array.from(hans_2731.querySelectorAll('input:checked'), lotte_8957 => lotte_8957.value)
								})
								luna_1283.textContent = 'Rollen opgeslagen.'
								await niels_3932(olivia_5662.user_id)
								await yara_5616()
							} catch (alex_8531) {
								luna_1283.textContent = `Opslaan mislukt: ${alex_8531.message}`
								sara_9693.disabled = false
							}
						})
					}
				} catch (leon_4735) {
					luna_1283.textContent = `Rollen laden mislukt: ${leon_4735.message}`
				}
				yvonne_6448.prepend(hans_2731)
				yvonne_6448.appendChild(luna_1283)
				amber_2440.append(stefan_4956, yvonne_6448)
				vera_9526.appendChild(amber_2440)
			}
			thomas_3329.replaceChildren(vera_9526)
		} catch (rick_8212) {
			thomas_3329.textContent = `Profiel laden mislukt: ${rick_8212.message}`
		}
	}
	async function emma_3246(jasmine_8507) {
		if (!['system', 'counting'].includes(jasmine_8507)) return
		const laura_7336 = koen_6763()
		const yara_3218 = laura_7336.querySelector('.gg-chat-profile-content')
		const bas_8170 = laura_7336.querySelector('.gg-chat-profile-card')
		bas_8170.classList.remove('is-editing')
		bas_8170.style.setProperty('--profile-color', '#ff520e')
		bas_8170.style.setProperty('--profile-background', '#ffffff')
		bas_8170.style.setProperty('--profile-text', '#202938')
		bas_8170.style.setProperty('--profile-muted', '#5f6875')
		bas_8170.style.setProperty('--profile-section-background', 'rgba(255,255,255,.58)')
		bas_8170.style.setProperty('--profile-section-border', 'rgba(17,24,39,.12)')
		bas_8170.style.setProperty('--profile-role-background', 'rgba(255,255,255,.82)')
		bas_8170.style.setProperty('--profile-action-text', '#fff')
		bas_8170.style.setProperty('--profile-font', mila_3328.system)
		yara_3218.textContent = 'Botprofiel laden…'
		laura_7336.classList.add('open')
		try {
			const olivia_6666 = await yannick_6276('bot-profile-get', {
				botKey: jasmine_8507
			})
			vera_7971(laura_7336, olivia_6666.banner_url)
			const bram_8664 = document.createElement('div')
			bram_8664.className = 'gg-chat-profile-identity'
			const amber_6679 = olivia_6666.avatar_url ? document.createElement('img') : document.createElement('div')
			amber_6679.className = 'gg-chat-profile-avatar'
			if (olivia_6666.avatar_url) {
				amber_6679.src = olivia_6666.avatar_url
				amber_6679.alt = ''
				amber_6679.addEventListener(
					'error',
					() => {
						const eva_5011 = document.createElement('div')
						eva_5011.className = 'gg-chat-profile-avatar'
						eva_5011.textContent = sofia_5484(olivia_6666.nickname || 'Bot')
						rick_5393(eva_5011, olivia_6666.nickname || 'Bot')
						amber_6679.replaceWith(eva_5011)
					},
					{
						once: true
					}
				)
			} else {
				amber_6679.textContent = sofia_5484(olivia_6666.nickname || 'Bot')
				rick_5393(amber_6679, olivia_6666.nickname || 'Bot')
			}
			const emma_2978 = document.createElement('div')
			emma_2978.className = 'gg-chat-profile-identity-copy'
			const niels_4388 = document.createElement('h2')
			niels_4388.className = 'gg-chat-profile-name'
			niels_4388.textContent = olivia_6666.nickname || 'Bot'
			const stijn_2949 = document.createElement('div')
			stijn_2949.className = 'gg-chat-profile-status'
			stijn_2949.textContent = 'Yalsify-bot'
			emma_2978.append(niels_4388, stijn_2949)
			bram_8664.append(amber_6679, emma_2978)
			yara_3218.replaceChildren(bram_8664)
		} catch (amber_3394) {
			yara_3218.textContent = `Botprofiel laden mislukt: ${amber_3394.message}`
		}
	}
	function roos_8729(eva_2240) {
		if (eva_2240?.bot_key) emma_3246(eva_2240.bot_key)
		else niels_3932(eva_2240?.user_id)
	}
	function milo_7430(maya_3568) {
		if (maya_3568?.user_id !== jules_3585) return
		const pieter_3808 = pieter_1752?.querySelector('.gg-chat-profile-content')
		if (!pieter_3808) return
		aaron_7986()
		pieter_1752.querySelector('.gg-chat-profile-card')?.classList.add('is-editing')
		pieter_3808.replaceChildren()
		const nina_3245 = document.createElement('section')
		nina_3245.className = 'gg-chat-profile-section'
		const robin_6264 = document.createElement('h3')
		robin_6264.textContent = 'Profiel aanpassen'
		const zoe_4103 = document.createElement('form')
		zoe_4103.className = 'gg-chat-profile-edit'
		zoe_4103.innerHTML = `
      <h4 class="gg-chat-profile-setting-heading">
        <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M5 21a7 7 0 0 1 14 0"></path></svg></span>
        Profiel
      </h4>
      <p class="gg-chat-profile-edit-intro">Pas aan hoe anderen jou zien en herkennen in de chat.</p>
      <div class="gg-chat-profile-edit-fields">
        <label>Chatnaam<input id="zoe_9805" name="name" type="text" maxlength="24" autocomplete="nickname" required><small>Deze naam zien anderen in de chat. Maximaal 24 tekens.</small></label>
        <p class="gg-chat-profile-status-notice" id="amber_4387" hidden>Naam wijzigen is door een beheerder geblokkeerd.</p>
        <label>Status<input name="status" type="text" maxlength="48" placeholder="Bijvoorbeeld: aan het studeren"><small>Een korte boodschap bij je naam. Maximaal 48 tekens.</small></label>
        <p class="gg-chat-profile-status-notice" id="tim_3306" hidden>Een beheerder heeft wijzigen van je status geblokkeerd.</p>
        <label class="gg-chat-profile-bio-field">Bio<textarea name="bio" maxlength="500" rows="4" placeholder="Vertel iets over jezelf"></textarea><small>Maximaal 500 tekens.</small></label>
      </div>
      <div class="gg-chat-profile-edit-appearance">
        <h4 class="gg-chat-profile-setting-heading">
          <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.4-3h1.2A3.7 3.7 0 0 0 21 11c0-4.4-4-8-9-8Z"></path><circle cx="7.5" cy="11" r="1"></circle><circle cx="10" cy="7.5" r="1"></circle><circle cx="15" cy="8" r="1"></circle></svg></span>
          Uiterlijk
        </h4>
        <p>Kies de kleuren en het lettertype van je profielkaart.</p>
        <div class="gg-chat-profile-edit-fields">
          <label>Lettertype<select name="fontFamily">
            <option value="system">Systeemstandaard</option>
            <option value="arial">Arial</option>
            <option value="georgia">Georgia</option>
            <option value="verdana">Verdana</option>
            <option value="trebuchet">Trebuchet MS</option>
            <option value="monospace">Monospace</option>
          </select></label>
          <label>Hoofdkleur<input name="color" type="color"><small>Accentkleur voor je profiel.</small></label>
          <label>Achtergrondkleur<input name="backgroundColor" type="color"><small>Achtergrond van je profielkaart.</small></label>
        </div>
      </div>
      <div class="gg-chat-profile-photo">
        <strong class="gg-chat-profile-setting-heading">
          <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="9" cy="10" r="2"></circle><path d="m21 15-5-5L5 20"></path></svg></span>
          Profielfoto
        </strong>
        <div class="gg-chat-profile-photo-preview gg-chat-avatar-fallback" id="amber_1717" role="img" aria-label="Profielfoto"></div>
        <label>Kies een afbeelding (PNG, JPG, GIF of WebP)
          <input id="sara_2681" type="file" accept="image/png,image/jpeg,image/gif,image/webp">
        </label>
        <p class="gg-chat-profile-status-notice" id="wout_5492" hidden>Een beheerder heeft profielfoto instellen geblokkeerd.</p>
        <button class="gg-chat-mod" id="tessa_2651" type="button">Foto uploaden</button>
        <div class="gg-chat-profile-status-notice" id="max_6110" role="status" aria-live="polite"></div>
      </div>
      <div class="gg-chat-profile-banner-section" id="aaron_5590" hidden>
        <strong class="gg-chat-profile-setting-heading">
          <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5-8 8"></path></svg></span>
          Profielbanner
        </strong>
        <p class="gg-chat-profile-banner-note">Banner is alleen voor boosters.</p>
        <img class="gg-chat-profile-banner-preview" id="casper_8674" alt="Banner voorvertoning" hidden>
        <div class="gg-chat-profile-banner-actions">
          <label>Kies een afbeelding (PNG, JPG, GIF of WebP)
            <input id="jelle_8969" type="file" accept="image/png,image/jpeg,image/gif,image/webp">
          </label>
          <button class="gg-chat-mod" id="zara_7218" type="button">Banner uploaden</button>
          <button class="gg-chat-mod" id="anouk_3284" type="button">Banner verwijderen</button>
        </div>
        <div class="gg-chat-profile-status-notice" id="bram_8122" role="status" aria-live="polite"></div>
      </div>
      <div class="gg-chat-profile-edit-actions">
        <div class="gg-chat-profile-message" role="status" aria-live="polite"></div>
        <button class="gg-chat-mod" id="yvonne_9822" type="button">Annuleren</button>
        <button class="gg-chat-profile-save" type="submit">Opslaan</button>
      </div>`
		const lisa_5503 = zoe_4103.elements.name
		lisa_5503.value = kevin_4122 || (maya_3568.nickname === 'Gebruiker' ? '' : maya_3568.nickname || '')
		lisa_5503.disabled = !rick_1511
		zoe_4103.querySelector('#amber_4387').hidden = rick_1511
		zoe_4103.elements.status.value = maya_3568.status || ''
		zoe_4103.elements.status.disabled = !robin_8641
		zoe_4103.querySelector('#tim_3306').hidden = robin_8641
		zoe_4103.elements.bio.value = maya_3568.bio || ''
		zoe_4103.elements.color.value = maya_3568.profile_color || '#ff520e'
		zoe_4103.elements.backgroundColor.value = maya_3568.profile_background_color || '#ffffff'
		zoe_4103.elements.fontFamily.value = Object.hasOwn(mila_3328, maya_3568.font_family) ? maya_3568.font_family : 'system'
		zoe_4103.querySelector('#tessa_2651').disabled = !quinn_9808
		zoe_4103.querySelector('#sara_2681').disabled = !quinn_9808
		zoe_4103.querySelector('#wout_5492').hidden = quinn_9808
		zoe_4103.querySelector('#tessa_2651').addEventListener('click', emma_3846)
		lisa_5503.addEventListener('input', eva_9486)
		zoe_4103.querySelector('#sara_2681').addEventListener('change', emma_8199)
		zoe_4103.querySelector('#yvonne_9822').addEventListener('click', () => niels_3932(jules_3585))
		const stijn_7087 = zoe_4103.querySelector('#aaron_5590')
		if (lars_4994) {
			stijn_7087.hidden = false
			const leon_3644 = zoe_4103.querySelector('#casper_8674')
			if (typeof maya_3568.banner_url === 'string' && maya_3568.banner_url) {
				leon_3644.src = maya_3568.banner_url
				leon_3644.hidden = false
			}
			zoe_4103.querySelector('#zara_7218').addEventListener('click', async () => {
				const sofia_4516 = zoe_4103.querySelector('#jelle_8969')
				const hans_4912 = zoe_4103.querySelector('#bram_8122')
				const fleur_2258 = sofia_4516.files?.[0]
				if (!fleur_2258) {
					hans_4912.textContent = 'Kies eerst een afbeelding.'
					return
				}
				const milo_1776 = zoe_4103.querySelector('#zara_7218')
				milo_1776.disabled = true
				hans_4912.textContent = 'Banner uploaden…'
				try {
					const noah_1589 = await new Promise((lisa_2949, daan_9758) => {
						const jules_9776 = new FileReader()
						jules_9776.onerror = () => daan_9758(new Error('Bestand kon niet worden gelezen.'))
						jules_9776.onload = () => {
							const thomas_1490 = jules_9776.result.split(',')[1]
							if (!thomas_1490) daan_9758(new Error('Ongeldig bestandsformaat.'))
							else lisa_2949(thomas_1490)
						}
						jules_9776.readAsDataURL(fleur_2258)
					})
					const bram_4004 = await yannick_6276('upload-banner', {
						mimeType: fleur_2258.type,
						dataBase64: noah_1589
					})
					leon_3644.src = bram_4004.banner_url
					leon_3644.hidden = false
					sofia_4516.value = ''
					hans_4912.textContent = bram_4004.cleanup_warning || 'Banner opgeslagen.'
					vera_7971(pieter_1752, bram_4004.banner_url)
				} catch (eli_8340) {
					hans_4912.textContent = `Uploaden mislukt: ${eli_8340.message}`
				} finally {
					milo_1776.disabled = false
				}
			})
			zoe_4103.querySelector('#anouk_3284').addEventListener('click', async () => {
				const ben_2938 = zoe_4103.querySelector('#bram_8122')
				const katie_2105 = zoe_4103.querySelector('#anouk_3284')
				katie_2105.disabled = true
				ben_2938.textContent = 'Banner verwijderen…'
				try {
					await yannick_6276('delete-banner')
					leon_3644.hidden = true
					leon_3644.src = ''
					ben_2938.textContent = 'Banner verwijderd.'
					vera_7971(pieter_1752, '')
				} catch (yvonne_8971) {
					ben_2938.textContent = `Verwijderen mislukt: ${yvonne_8971.message}`
				} finally {
					katie_2105.disabled = false
				}
			})
		}
		zoe_4103.addEventListener('submit', async ward_2030 => {
			ward_2030.preventDefault()
			const yvonne_1481 = zoe_4103.querySelector('[type="submit"]')
			const eli_6733 = zoe_4103.querySelector('.gg-chat-profile-message')
			const jelle_5639 = rick_1511 ? lisa_5503.value.replace(/\s+/g, '') : lisa_5503.value.trim()
			const yara_2231 = kevin_4122 || (maya_3568.nickname === 'Gebruiker' ? '' : maya_3568.nickname || '')
			if (!jelle_5639 || jelle_5639.length > 24) {
				eli_6733.textContent = 'Je naam moet 1 tot 24 tekens lang zijn.'
				return
			}
			if (!rick_1511 && jelle_5639 !== yara_2231) {
				eli_6733.textContent = 'Een beheerder heeft wijzigen van je chatnaam geblokkeerd.'
				return
			}
			yvonne_1481.disabled = true
			eli_6733.textContent = 'Wijzigingen opslaan…'
			let laura_5772 = false
			try {
				if (jelle_5639 !== yara_2231) {
					await yannick_6276('save-name', {
						nickname: jelle_5639
					})
					kevin_4122 = jelle_5639
					yvonne_1242 = jelle_5639
					document.getElementById('finn_6895').value = jelle_5639
					laura_5772 = true
				} else if (jelle_5639 !== kevin_4122) {
					kevin_4122 = jelle_5639
					yvonne_1242 = jelle_5639
					document.getElementById('finn_6895').value = jelle_5639
				}
				await yannick_6276('profile-save', {
					status: zoe_4103.elements.status.value,
					bio: zoe_4103.elements.bio.value,
					profileColor: zoe_4103.elements.color.value,
					profileBackgroundColor: zoe_4103.elements.backgroundColor.value,
					fontFamily: zoe_4103.elements.fontFamily.value
				})
				await niels_3932(jules_3585)
				if (ines_8666) await yara_5616()
			} catch (aaron_1230) {
				if (aaron_1230.message.includes('chatnaam bevat een geblokkeerd woord')) {
					isa_3371 = true
					jasmine_4120()
				}
				eli_6733.textContent = laura_5772
					? `Je naam is opgeslagen, maar de overige profielwijzigingen zijn mislukt: ${aaron_1230.message}`
					: `Opslaan mislukt: ${aaron_1230.message}`
				yvonne_1481.disabled = false
			}
		})
		nina_3245.append(robin_6264, zoe_4103)
		pieter_3808.appendChild(nina_3245)
		eva_9486()
	}
	let noah_5076 = {
		start: -1,
		end: -1,
		items: []
	}
	function hans_8839(victor_1188) {
		const ward_8171 = document.getElementById('ruben_4911')
		if (ward_8171) ward_8171.hidden = !victor_1188
	}
	function luna_4469() {
		const yannick_3128 = document.getElementById('vera_4044')
		const emma_1794 = document.getElementById('ruben_4911')
		if (!yannick_3128 || !emma_1794) return
		const eva_7493 = yannick_3128.selectionStart ?? yannick_3128.value.length
		const noah_6319 = yannick_3128.value.slice(0, eva_7493)
		const roos_7964 = /(^|[\s([{]):([a-z0-9_+-]{0,64})(:?)$/i.exec(noah_6319)
		if (!roos_7964) {
			noah_5076 = {
				start: -1,
				end: -1,
				items: []
			}
			hans_8839(false)
			return
		}
		const noah_7233 = roos_7964[2].toLocaleLowerCase().replace(/ /g, '_')
		const leon_5672 = lotte_6662.map(bram_5787 => ({
			emoji: '',
			name: bram_5787.name,
			display: `:${bram_5787.name}:`,
			value: `:yalsify_${bram_5787.emoji_id}:`,
			imageUrl: bram_5787.image_url
		}))
		const xander_4453 = noah_7233
			? emma_3375
					.filter(willem_6397 => willem_6397.search.includes(noah_7233))
					.sort((bram_1343, casper_2283) => {
						const katie_2999 = bram_1343.name.toLocaleLowerCase().startsWith(noah_7233)
						const daan_7766 = casper_2283.name.toLocaleLowerCase().startsWith(noah_7233)
						return Number(daan_7766) - Number(katie_2999) || bram_1343.name.localeCompare(casper_2283.name)
					})
					.slice(0, 8)
			: robin_5926
					.map(lisa_9081 => ({
						emoji: koen_7879.get(lisa_9081),
						name: lisa_9081,
						display: `:${lisa_9081}:`,
						value: koen_7879.get(lisa_9081)
					}))
					.filter(alex_2699 => alex_2699.emoji)
					.slice(0, 8)
		if (noah_7233) {
			leon_5672
				.filter(kevin_2496 => kevin_2496.name.toLocaleLowerCase().includes(noah_7233))
				.slice(0, Math.max(0, 8 - xander_4453.length))
				.forEach(bas_7530 => xander_4453.push(bas_7530))
		}
		if (!xander_4453.length) {
			noah_5076 = {
				start: -1,
				end: -1,
				items: []
			}
			hans_8839(false)
			return
		}
		const koen_6323 = roos_7964[2].length + 1 + (roos_7964[3] ? 1 : 0)
		const pieter_2449 = eva_7493 - koen_6323
		noah_5076 = {
			start: pieter_2449,
			end: eva_7493,
			items: xander_4453
		}
		emma_1794.replaceChildren()
		xander_4453.forEach((zara_4849, sofia_2179) => {
			const stefan_1111 = document.createElement('button')
			stefan_1111.type = 'button'
			stefan_1111.className = 'gg-chat-emoji-suggestion'
			stefan_1111.setAttribute('role', 'option')
			stefan_1111.setAttribute('aria-selected', String(sofia_2179 === 0))
			const daan_9693 = document.createElement(zara_4849.imageUrl ? 'img' : 'span')
			daan_9693.className = 'gg-chat-emoji-suggestion-glyph'
			if (zara_4849.imageUrl) {
				daan_9693.src = zara_4849.imageUrl
				daan_9693.alt = ''
			} else {
				daan_9693.textContent = zara_4849.emoji
			}
			const maya_4246 = document.createElement('span')
			maya_4246.className = 'gg-chat-emoji-suggestion-name'
			maya_4246.textContent = zara_4849.display
			stefan_1111.append(daan_9693, maya_4246)
			stefan_1111.addEventListener('mousedown', yannick_1176 => yannick_1176.preventDefault())
			stefan_1111.addEventListener('click', () => eva_6809(sofia_2179))
			emma_1794.appendChild(stefan_1111)
		})
		hans_8839(true)
	}
	function bas_5134(seppe_5011) {
		const lucas_5575 = document.getElementById('ruben_4911')
		if (!lucas_5575 || lucas_5575.hidden || !noah_5076.items.length) return false
		const casper_2632 = Array.from(lucas_5575.querySelectorAll('.gg-chat-emoji-suggestion'))
		const ruben_1259 = casper_2632.findIndex(jelle_7596 => jelle_7596.getAttribute('aria-selected') === 'true')
		const stefan_5946 = (ruben_1259 + seppe_5011 + casper_2632.length) % casper_2632.length
		casper_2632.forEach((dylan_9357, dylan_5912) => dylan_9357.setAttribute('aria-selected', String(dylan_5912 === stefan_5946)))
		casper_2632[stefan_5946].scrollIntoView({
			block: 'nearest'
		})
		return true
	}
	function eva_6809(lars_7499) {
		const maarten_2160 = document.getElementById('vera_4044')
		const zara_4073 = noah_5076.items[lars_7499]
		if (!maarten_2160 || !zara_4073 || noah_5076.start < 0) return false
		const olivia_2390 = noah_5076.start
		const thomas_7925 = noah_5076.end
		maarten_2160.value = `${maarten_2160.value.slice(0, olivia_2390)}${zara_4073.value}${maarten_2160.value.slice(thomas_7925)}`
		const amber_8108 = olivia_2390 + zara_4073.value.length
		maarten_2160.setSelectionRange(amber_8108, amber_8108)
		maarten_2160.focus()
		noah_5076 = {
			start: -1,
			end: -1,
			items: []
		}
		hans_8839(false)
		maarten_2160.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
		return true
	}
	function leon_6905() {
		const nina_5676 = document.getElementById('ruben_4911')
		if (!nina_5676 || nina_5676.hidden) return false
		const bas_7679 = Array.from(nina_5676.querySelectorAll('.gg-chat-emoji-suggestion')).findIndex(
			dylan_7569 => dylan_7569.getAttribute('aria-selected') === 'true'
		)
		return eva_6809(Math.max(bas_7679, 0))
	}
	function eli_9000(amber_7336) {
		const vera_9105 = document.getElementById('vera_4044')
		const amber_2147 = document.getElementById('stefan_1080')
		const koen_6163 = document.getElementById('daan_8409')
		if (!vera_9105 || !amber_2147 || !koen_6163) return
		const lotte_7089 = yvonne_7386?.start ?? vera_9105.selectionStart ?? vera_9105.value.length
		const emma_1802 = yvonne_7386?.end ?? vera_9105.selectionEnd ?? lotte_7089
		const ward_9253 = `${vera_9105.value.slice(0, lotte_7089)}${amber_7336}${vera_9105.value.slice(emma_1802)}`
		if (ward_9253.length > vera_9105.maxLength) {
			alex_2359('gg-chat-status', 'Een chatbericht mag maximaal 1000 tekens bevatten.', true)
			return
		}
		vera_9105.value = ward_9253
		const katie_7614 = lotte_7089 + amber_7336.length
		vera_9105.setSelectionRange(katie_7614, katie_7614)
		yvonne_7386 = {
			start: katie_7614,
			end: katie_7614
		}
		amber_2147.hidden = true
		koen_6163.setAttribute('aria-expanded', 'false')
		vera_9105.focus()
		vera_9105.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
	}
	function yara_8111(anouk_6228, maarten_9808 = false) {
		const willem_4135 = document.createElement('div')
		willem_4135.className = 'gg-chat-emoji-chooser'
		const olivia_7893 = document.createElement('input')
		olivia_7893.className = 'gg-chat-emoji-search'
		olivia_7893.type = 'search'
		olivia_7893.placeholder = 'Zoek emoji, bijvoorbeeld fire of lach…'
		olivia_7893.setAttribute('aria-label', 'Zoek emoji')
		const dylan_2619 = document.createElement('div')
		dylan_2619.className = 'gg-chat-emoji-grid'
		const yannick_4209 = () => {
			const sara_8436 = olivia_7893.value.trim().toLocaleLowerCase().replace(/^:|:$/g, '').replace(/:/g, ' ')
			let niels_8977 = emma_3375.filter(anouk_7790 => !sara_8436 || anouk_7790.search.includes(sara_8436))
			if (sara_8436) {
				niels_8977.sort(
					(yara_5682, lars_2510) =>
						Number(lars_2510.name.startsWith(sara_8436)) - Number(yara_5682.name.startsWith(sara_8436)) || yara_5682.name.localeCompare(lars_2510.name)
				)
			} else {
				niels_8977 = robin_5926.map(leon_7353 => emma_3375.find(ruben_8611 => ruben_8611.name === leon_7353)).filter(Boolean)
			}
			const leon_7641 = niels_8977.slice(0, 100).map(jules_1815 => {
				const fleur_3183 = document.createElement('button')
				fleur_3183.type = 'button'
				fleur_3183.className = 'gg-chat-emoji'
				fleur_3183.textContent = jules_1815.emoji
				fleur_3183.title = jules_1815.display
				fleur_3183.setAttribute('aria-label', jules_1815.display)
				fleur_3183.addEventListener('click', () => anouk_6228(jules_1815.value))
				return fleur_3183
			})
			if (maarten_9808) {
				lotte_6662
					.filter(stefan_4477 => !sara_8436 || stefan_4477.name.toLocaleLowerCase().includes(sara_8436))
					.slice(0, Math.max(0, 100 - leon_7641.length))
					.forEach(isa_8987 => {
						const ines_3365 = document.createElement('button')
						ines_3365.type = 'button'
						ines_3365.className = 'gg-chat-emoji'
						ines_3365.setAttribute('aria-label', `:${isa_8987.name}:`)
						ines_3365.title = `:${isa_8987.name}:`
						const robin_1561 = document.createElement('img')
						robin_1561.src = isa_8987.image_url
						robin_1561.alt = ''
						ines_3365.appendChild(robin_1561)
						ines_3365.addEventListener('click', () => anouk_6228(`:yalsify_${isa_8987.emoji_id}:`))
						leon_7641.push(ines_3365)
					})
			}
			dylan_2619.replaceChildren(...leon_7641)
		}
		olivia_7893.addEventListener('input', yannick_4209)
		yannick_4209()
		willem_4135.append(olivia_7893, dylan_2619)
		return willem_4135
	}
	async function luna_3716() {
		const jelle_3374 = await yannick_6276('custom-emojis')
		lotte_6662 = Array.isArray(jelle_3374)
			? jelle_3374.filter(
					sara_6387 => sara_6387 && typeof sara_6387.emoji_id === 'string' && typeof sara_6387.name === 'string' && typeof sara_6387.image_url === 'string'
				)
			: []
		nina_6107 = Date.now()
		roos_7171()
		alex_8963()
	}
	function hans_8606() {
		const isa_8964 = document.getElementById(roos_7874)
		isa_8964.dataset.step = 'rules'
		document.getElementById('tessa_5517').hidden = true
		document.getElementById('leon_6768').hidden = false
		isa_8964.setAttribute('aria-labelledby', 'willem_7251')
		isa_8964.classList.add('open')
		document.getElementById(eva_1425)?.classList.remove('open', 'fullscreen')
		document.body.style.overflow = 'hidden'
		lucas_2187()
	}
	function xander_4352() {
		const kevin_6686 = document.getElementById(roos_7874)
		kevin_6686.dataset.step = 'name'
		willem_6829 = true
		document.getElementById('tessa_5517').hidden = false
		document.getElementById('leon_6768').hidden = true
		kevin_6686.setAttribute('aria-labelledby', 'leon_2252')
		kevin_6686.classList.add('open')
		document.getElementById(eva_1425)?.classList.remove('open', 'fullscreen')
		document.body.style.overflow = 'hidden'
		window.setTimeout(() => document.getElementById('bram_6734')?.focus(), 0)
	}
	async function maya_3677() {
		const lisa_6714 = document.getElementById('bram_6734')
		const seppe_7415 = document.getElementById('roos_1756')
		const laura_7123 = document.getElementById('dylan_6556')
		const alex_1566 = lisa_6714.value.replace(/\s+/g, '')
		if (!alex_1566 || alex_1566.length > 24) {
			seppe_7415.textContent = 'Je chatnaam moet 1 tot 24 tekens lang zijn, zonder spaties.'
			lisa_6714.focus()
			return
		}
		if (!rick_1511) {
			seppe_7415.textContent = 'Een beheerder heeft het instellen van je chatnaam geblokkeerd.'
			return
		}
		laura_7123.disabled = true
		seppe_7415.textContent = 'Je chatnaam opslaan…'
		try {
			await yannick_6276('save-name', {
				nickname: alex_1566
			})
			kevin_4122 = alex_1566
			yvonne_1242 = alex_1566
			document.getElementById('finn_6895').value = alex_1566
			willem_6829 = false
			seppe_7415.textContent = ''
			hans_8606()
		} catch (vera_5927) {
			seppe_7415.textContent = `Naam opslaan mislukt: ${vera_5927.message}`
		} finally {
			laura_7123.disabled = false
		}
	}
	function ben_7412() {
		document.getElementById(roos_7874)?.classList.remove('open')
		document.getElementById(eva_1425)?.classList.add('open')
		document.body.style.overflow = 'hidden'
	}
	function lisa_7474() {
		if (willem_6829 && !kevin_4122) return
		if (lisa_2204) clearInterval(lisa_2204)
		lisa_2204 = null
		document.getElementById(roos_7874)?.classList.remove('open')
		document.body.style.overflow = ''
	}
	function lucas_2187() {
		const yara_8594 = daan_6646.trim() || 'Behandel anderen met respect.\nDeel geen persoonlijke gegevens en plaats geen ongepaste inhoud.'
		const willem_1588 = document.getElementById('victor_1589')
		willem_1588.replaceChildren()
		yara_8594
			.split(/\r?\n/)
			.map(maya_7457 => maya_7457.replace(/^\s*(?:\d+[.)]|[-*\u2022])\s*/, '').trim())
			.filter(Boolean)
			.forEach((anouk_2965, willem_3159) => {
				const tessa_2460 = document.createElement('li')
				const bram_5813 = document.createElement('b')
				bram_5813.textContent = String(willem_3159 + 1)
				const laura_9911 = document.createElement('span')
				laura_9911.textContent = anouk_2965
				tessa_2460.append(bram_5813, laura_9911)
				willem_1588.appendChild(tessa_2460)
			})
		const jules_4956 = document.getElementById('yara_2741')
		const mila_7665 = document.getElementById('bram_8761')
		jules_4956.disabled = true
		maya_1028 = Date.now()
		katie_9723 = maya_1028 + 5000
		if (lisa_2204) clearInterval(lisa_2204)
		const koen_2424 = () => {
			const lars_8210 = Math.max(0, Math.ceil((katie_9723 - Date.now()) / 1000))
			if (lars_8210 > 0) {
				mila_7665.textContent = `Je kunt de regels over ${lars_8210} ${lars_8210 === 1 ? 'seconde' : 'seconden'} accepteren.`
				return
			}
			jules_4956.disabled = false
			mila_7665.textContent = 'Je kunt nu accepteren.'
			clearInterval(lisa_2204)
			lisa_2204 = null
		}
		koen_2424()
		lisa_2204 = setInterval(koen_2424, 200)
	}
	function jelle_2342() {
		const lotte_4207 = new Date()
		const aaron_8398 = new Date(Date.UTC(lotte_4207.getFullYear(), lotte_4207.getMonth(), lotte_4207.getDate()))
		const niels_5053 = aaron_8398.getUTCDay() || 7
		aaron_8398.setUTCDate(aaron_8398.getUTCDate() + 4 - niels_5053)
		const mila_7055 = new Date(Date.UTC(aaron_8398.getUTCFullYear(), 0, 1))
		const niels_3631 = Math.ceil(((aaron_8398 - mila_7055) / 86400000 + 1) / 7)
		return `${aaron_8398.getUTCFullYear()}-W${niels_3631}`
	}
	function alex_3596() {
		if (!jules_3585) return false
		try {
			return localStorage.getItem(`yalsify_rules_accepted_${jules_3585}`) === jelle_2342()
		} catch (max_3959) {
			return false
		}
	}
	function thomas_2100() {
		if (!jules_3585) return
		try {
			localStorage.setItem(`yalsify_rules_accepted_${jules_3585}`, jelle_2342())
		} catch (lotte_6149) {}
	}
	async function yvonne_8809() {
		const hans_7630 = document.getElementById('yara_2741')
		if (hans_7630.disabled || Date.now() - maya_1028 < 5000) return
		hans_4029 = true
		thomas_2100()
		await luna_6930()
	}
	async function luna_6930() {
		lisa_7474()
		const katie_5700 = document.getElementById(eva_1425)
		katie_5700.dataset.view = sara_4069
		katie_5700.querySelector('.gg-chat-title').textContent = olivia_4907(sara_4069)
		ben_7412()
		await roos_3755(sara_4069)
	}
	function olivia_4907(niels_4036) {
		return (
			{
				logs: 'Yalsify · Moderatielogboek',
				bans: 'Yalsify · Gebande accounts',
				'owner-settings': 'Yalsify · Chatbeheer',
				'owner-icons': 'Yalsify · Community-iconen',
				'owner-themes': 'Yalsify · Thema-bibliotheek',
				'owner-mutes': 'Yalsify · Gebruikers dempen',
				'blocked-words': 'Yalsify · Geblokkeerde woorden',
				'word-alerts': 'Yalsify · Woordfiltermeldingen',
				chat: 'Yalsify-chat'
			}[niels_4036] || 'Yalsify-chat'
		)
	}
	async function emma_3846() {
		const olivia_2356 = document.getElementById('sara_2681')
		const eva_7688 = document.getElementById('tessa_2651')
		const tessa_6284 = document.getElementById('max_6110')
		const niels_5678 = olivia_2356.files?.[0]
		const xander_7012 = document.getElementById('zoe_9805')
		const jasmine_5681 = xander_7012?.value.trim() || ''
		if (!quinn_9808) {
			tessa_6284.textContent = 'Een beheerder heeft profielfoto instellen geblokkeerd.'
			return
		}
		if (!niels_5678) {
			tessa_6284.textContent = 'Kies eerst een afbeelding.'
			return
		}
		if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(niels_5678.type)) {
			tessa_6284.textContent = 'Kies een PNG-, JPG-, GIF- of WebP-afbeelding.'
			return
		}
		if (niels_5678.size > 2 * 1024 * 1024) {
			tessa_6284.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			return
		}
		eva_7688.disabled = true
		tessa_6284.textContent = 'Foto uploaden…'
		let victor_9269 = false
		const yvonne_6638 = Boolean(jasmine_5681 && jasmine_5681 !== kevin_4122)
		try {
			if (!kevin_4122) {
				if (!jasmine_5681 || jasmine_5681.length > 24) {
					throw new Error('Vul eerst een chatnaam in van 1 tot 24 tekens.')
				}
				if (!rick_1511 && jasmine_5681 !== kevin_4122) {
					throw new Error('Een beheerder heeft wijzigen van je chatnaam geblokkeerd.')
				}
			}
			if (!kevin_4122) {
				await yannick_6276('save-name', {
					nickname: jasmine_5681
				})
				kevin_4122 = jasmine_5681
				yvonne_1242 = jasmine_5681
				document.getElementById('finn_6895').value = jasmine_5681
				victor_9269 = true
			}
			const katie_5053 = await new Promise((yara_6458, vera_6354) => {
				const kevin_4066 = new FileReader()
				kevin_4066.onload = () => {
					const olivia_9342 = typeof kevin_4066.result === 'string' ? kevin_4066.result.split(',')[1] : ''
					if (olivia_9342) yara_6458(olivia_9342)
					else vera_6354(new Error('De afbeelding kon niet worden gelezen.'))
				}
				kevin_4066.onerror = () => vera_6354(new Error('De afbeelding kon niet worden gelezen.'))
				kevin_4066.readAsDataURL(niels_5678)
			})
			const olivia_9683 = await yannick_6276('upload-avatar', {
				mimeType: niels_5678.type,
				dataBase64: katie_5053
			})
			niels_2996 = olivia_9683.image_url
			aaron_7986()
			eva_9486()
			olivia_2356.value = ''
			tessa_6284.textContent =
				olivia_9683.cleanup_warning ||
				(yvonne_6638 && !victor_9269 ? 'Je profielfoto is opgeslagen. Sla je chatnaam apart op met Wijzigingen opslaan.' : 'Je profielfoto is opgeslagen.')
			if (ines_8666) {
				try {
					await yara_5616()
				} catch (sam_7404) {
					tessa_6284.textContent = `Je profielfoto is opgeslagen, maar de chat kon niet worden vernieuwd: ${sam_7404.message}`
				}
			}
		} catch (pieter_2351) {
			if (pieter_2351.message.toLocaleLowerCase().includes('chatnaam bevat een geblokkeerd woord')) {
				isa_3371 = true
				jasmine_4120()
			}
			tessa_6284.textContent = victor_9269
				? `Je chatnaam is opgeslagen, maar de profielfoto kon niet worden opgeslagen: ${pieter_2351.message}`
				: `Profielfoto opslaan mislukt: ${pieter_2351.message}`
		} finally {
			eva_7688.disabled = false
		}
	}
	function aaron_7986() {
		if (!laura_1024) return
		URL.revokeObjectURL(laura_1024)
		laura_1024 = ''
	}
	function emma_8199(bram_1462) {
		const finn_8793 = bram_1462.currentTarget
		const milo_2105 = document.getElementById('max_6110')
		aaron_7986()
		const ward_5573 = finn_8793.files?.[0]
		if (!ward_5573) {
			eva_9486()
			return
		}
		if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(ward_5573.type)) {
			finn_8793.value = ''
			milo_2105.textContent = 'Kies een PNG-, JPG-, GIF- of WebP-afbeelding.'
			eva_9486()
			return
		}
		if (ward_5573.size > 2 * 1024 * 1024) {
			finn_8793.value = ''
			milo_2105.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			eva_9486()
			return
		}
		laura_1024 = URL.createObjectURL(ward_5573)
		milo_2105.textContent = 'Voorbeeld van de gekozen profielfoto.'
		eva_9486()
	}
	function eva_9486() {
		let finn_1807 = document.getElementById('amber_1717')
		if (!finn_1807) return
		const casper_4263 = document.getElementById('zoe_9805')?.value || kevin_4122
		const emma_9768 = laura_1024 || niels_2996
		if (emma_9768) {
			if (finn_1807.tagName !== 'IMG') {
				const anouk_6857 = document.createElement('img')
				anouk_6857.id = 'amber_1717'
				anouk_6857.className = 'gg-chat-profile-photo-preview'
				anouk_6857.alt = ''
				anouk_6857.setAttribute('role', 'img')
				anouk_6857.setAttribute('aria-label', 'Huidige profielfoto')
				finn_1807.replaceWith(anouk_6857)
				finn_1807 = anouk_6857
			}
			finn_1807.alt = ''
			finn_1807.setAttribute('aria-label', laura_1024 ? 'Gekozen profielfoto' : 'Huidige profielfoto')
			finn_1807.onerror = () => {
				if (finn_1807.src !== emma_9768) return
				if (laura_1024 === emma_9768) {
					aaron_7986()
					const maya_6878 = document.getElementById('sara_2681')
					if (maya_6878) maya_6878.value = ''
					alex_2359('gg-chat-avatar-status', 'De gekozen afbeelding kon niet worden geopend.', true)
				} else {
					niels_2996 = ''
				}
				eva_9486()
			}
			if (finn_1807.getAttribute('src') !== emma_9768) finn_1807.src = emma_9768
		} else {
			if (finn_1807.tagName !== 'DIV') {
				const wout_3913 = document.createElement('div')
				wout_3913.id = 'amber_1717'
				wout_3913.className = 'gg-chat-profile-photo-preview gg-chat-avatar-fallback'
				wout_3913.setAttribute('role', 'img')
				finn_1807.replaceWith(wout_3913)
				finn_1807 = wout_3913
			}
			finn_1807.classList.add('gg-chat-avatar-fallback')
			rick_5393(finn_1807, casper_4263)
			finn_1807.setAttribute('aria-label', `Profielfoto met initialen ${sofia_5484(casper_4263)}`)
			finn_1807.textContent = sofia_5484(casper_4263)
		}
	}
	function sofia_5484(quinn_4151) {
		const hans_5353 = String(quinn_4151 || '')
			.trim()
			.split(/\s+/)
			.filter(Boolean)
		if (!hans_5353.length) return '?'
		const alex_8412 = Array.from(hans_5353[0])[0] || ''
		const alex_2745 = hans_5353.length > 1 ? Array.from(hans_5353[hans_5353.length - 1])[0] || '' : Array.from(hans_5353[0])[1] || ''
		return `${alex_8412}${alex_2745}`.toLocaleUpperCase('nl-BE')
	}
	function rick_5393(eva_4609, nina_3471) {
		const isa_6040 = ['#4267a8', '#6d5aa6', '#277b6c', '#ad6048', '#a94f70', '#397b91', '#8a6d35']
		let yvonne_7721 = 0
		for (const yara_1518 of String(nina_3471 || '')) {
			yvonne_7721 = (yvonne_7721 * 31 + yara_1518.codePointAt(0)) >>> 0
		}
		eva_4609.style.setProperty('--avatar-color', isa_6040[yvonne_7721 % isa_6040.length])
	}
	function roos_7171() {
		const pieter_7233 = document.getElementById('eli_7104')
		if (!pieter_7233) return
		pieter_7233.replaceChildren()
		lotte_6662.forEach(lotte_6602 => {
			const bram_3846 = document.createElement('span')
			bram_3846.className = 'gg-chat-custom-emoji-item'
			const stefan_6750 = document.createElement('img')
			stefan_6750.src = lotte_6602.image_url
			stefan_6750.alt = ''
			const thomas_1709 = document.createElement('span')
			thomas_1709.textContent = `:${lotte_6602.name}:`
			bram_3846.append(stefan_6750, thomas_1709)
			pieter_7233.appendChild(bram_3846)
		})
	}
	async function tim_8540(isa_1884) {
		isa_1884.preventDefault()
		if (!jules_3589) return
		const tessa_1819 = document.getElementById('kevin_6145')
		const emma_6030 = document.getElementById('stefan_1751')
		const nina_5403 = document.getElementById('stefan_2606')
		const eva_6755 = document.getElementById('alex_6047')
		const nina_3601 = emma_6030.files?.[0]
		const jules_5746 = tessa_1819.value.trim().toLowerCase()
		if (!/^[a-z0-9_]{2,24}$/.test(jules_5746)) {
			nina_5403.textContent = 'Gebruik 2 tot 24 letters, cijfers of underscores.'
			return
		}
		if (!nina_3601) {
			nina_5403.textContent = 'Kies een afbeelding voor de emoji.'
			return
		}
		if (nina_3601.size > 2 * 1024 * 1024) {
			nina_5403.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			return
		}
		eva_6755.disabled = true
		nina_5403.textContent = 'Emoji uploaden…'
		try {
			const zoe_6435 = await new Promise((koen_8453, lotte_9082) => {
				const laura_9211 = new FileReader()
				laura_9211.onload = () =>
					typeof laura_9211.result === 'string'
						? koen_8453(laura_9211.result.split(',')[1])
						: lotte_9082(new Error('De afbeelding kon niet worden gelezen.'))
				laura_9211.onerror = () => lotte_9082(new Error('De afbeelding kon niet worden gelezen.'))
				laura_9211.readAsDataURL(nina_3601)
			})
			await yannick_6276('owner-upload-emoji', {
				name: jules_5746,
				mimeType: nina_3601.type,
				dataBase64: zoe_6435
			})
			await luna_3716()
			tessa_1819.value = ''
			emma_6030.value = ''
			nina_5403.textContent = `Emoji :${jules_5746}: toegevoegd aan het paneel.`
		} catch (noah_5859) {
			nina_5403.textContent = `Emoji toevoegen mislukt: ${noah_5859.message}`
		} finally {
			eva_6755.disabled = false
		}
	}
	function jules_8648(katie_8493, olivia_9450) {
		let niels_7366 = null
		for (const alex_6074 of mila_9812) {
			const willem_3207 = `@${alex_6074.kind === 'role' ? '&' : ''}${alex_6074.label}`
			let sofia_7839 = katie_8493.toLocaleLowerCase().indexOf(willem_3207.toLocaleLowerCase(), olivia_9450)
			while (sofia_7839 >= 0) {
				const yara_2067 = sofia_7839 === 0 ? '' : katie_8493[sofia_7839 - 1]
				const ines_3309 = katie_8493[sofia_7839 + willem_3207.length] || ''
				if ((!yara_2067 || !/[a-z0-9_]/i.test(yara_2067)) && (!ines_3309 || !/[a-z0-9_]/i.test(ines_3309))) {
					if (!niels_7366 || sofia_7839 < niels_7366.index || (sofia_7839 === niels_7366.index && willem_3207.length > niels_7366.token.length)) {
						niels_7366 = {
							index: sofia_7839,
							token: willem_3207,
							option: alex_6074
						}
					}
					break
				}
				sofia_7839 = katie_8493.toLocaleLowerCase().indexOf(willem_3207.toLocaleLowerCase(), sofia_7839 + 1)
			}
		}
		return niels_7366
	}
	function lisa_1352(lisa_6760, yvonne_3547) {
		const maya_8535 = new Map(lotte_6662.map(lisa_6366 => [lisa_6366.emoji_id, lisa_6366]))
		const amber_4691 = /:yalsify_([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}):|:([a-z0-9_+-]{1,64}):/gi
		let victor_3366 = 0
		while (victor_3366 < yvonne_3547.length) {
			amber_4691.lastIndex = victor_3366
			const jules_6820 = amber_4691.exec(yvonne_3547)
			const vera_1450 = jules_8648(yvonne_3547, victor_3366)
			const zara_3668 = vera_1450 && (!jules_6820 || vera_1450.index <= jules_6820.index)
			const tim_1971 = zara_3668 ? vera_1450.index : jules_6820 ? jules_6820.index : yvonne_3547.length
			lisa_6760.appendChild(document.createTextNode(yvonne_3547.slice(victor_3366, tim_1971)))
			if (zara_3668) {
				const max_8127 = vera_1450.option.kind === 'user' && typeof vera_1450.option.id === 'string'
				const jelle_2347 = document.createElement(max_8127 ? 'button' : 'span')
				if (max_8127) {
					jelle_2347.type = 'button'
					jelle_2347.setAttribute('aria-label', `Bekijk profiel van ${vera_1450.option.label}`)
					jelle_2347.title = `Bekijk profiel van ${vera_1450.option.label}`
					jelle_2347.addEventListener('click', () => niels_3932(vera_1450.option.id))
				}
				jelle_2347.className = 'gg-chat-mention'
				if (vera_1450.option.kind === 'user' && String(vera_1450.option.id) === jules_3585) {
					jelle_2347.classList.add('gg-chat-mention-self')
				}
				jelle_2347.textContent = vera_1450.token
				lisa_6760.appendChild(jelle_2347)
				victor_3366 = tim_1971 + vera_1450.token.length
			} else if (jules_6820) {
				const sara_1423 = jules_6820[1] ? maya_8535.get(jules_6820[1].toLowerCase()) : null
				const finn_1831 = jules_6820[2] ? koen_7879.get(jules_6820[2].toLowerCase()) : null
				if (sara_1423) {
					const noah_8844 = document.createElement('img')
					noah_8844.className = 'gg-chat-inline-emoji'
					noah_8844.src = sara_1423.image_url
					noah_8844.alt = `:${sara_1423.name}:`
					noah_8844.title = sara_1423.name
					lisa_6760.appendChild(noah_8844)
				} else if (finn_1831) {
					lisa_6760.appendChild(document.createTextNode(finn_1831))
				} else {
					lisa_6760.appendChild(document.createTextNode(jules_6820[0]))
				}
				victor_3366 = tim_1971 + jules_6820[0].length
			} else {
				break
			}
		}
	}
	function roos_3367(katie_2337) {
		const ward_2414 = document.getElementById('finn_6914')
		if (ward_2414) ward_2414.hidden = !katie_2337
	}
	function ruben_2094() {
		const jelle_4298 = document.getElementById('vera_4044')
		const lars_6467 = document.getElementById('finn_6914')
		if (!jelle_4298 || !lars_6467) return
		const quinn_7162 = jelle_4298.selectionStart ?? jelle_4298.value.length
		const aaron_1839 = jelle_4298.value.slice(0, quinn_7162)
		const isa_8979 = /(^|[\s([{])@(&?)([^@\n]*)$/u.exec(aaron_1839)
		if (!isa_8979) {
			roos_3367(false)
			return
		}
		const amber_5359 = isa_8979[3].toLocaleLowerCase()
		const victor_2533 = isa_8979[2] ? 'role' : 'user'
		const stijn_9111 = aaron_1839.length - isa_8979[2].length - isa_8979[3].length - 1
		const casper_5695 = mila_9812
			.filter(tessa_8167 => tessa_8167.kind === victor_2533 && tessa_8167.label.toLocaleLowerCase().startsWith(amber_5359))
			.slice(0, 8)
		lars_6467.replaceChildren()
		if (!casper_5695.length) {
			roos_3367(false)
			return
		}
		casper_5695.forEach(yvonne_7498 => {
			const roos_6956 = document.createElement('button')
			roos_6956.type = 'button'
			roos_6956.className = 'gg-chat-mention-option'
			roos_6956.setAttribute('role', 'option')
			const noah_6473 = document.createElement('span')
			noah_6473.textContent = `${yvonne_7498.kind === 'role' ? '@&' : '@'}${yvonne_7498.label}`
			const pieter_5662 = document.createElement('span')
			pieter_5662.className = 'gg-chat-mention-kind'
			pieter_5662.textContent = yvonne_7498.kind === 'role' ? 'Rol' : 'Gebruiker'
			roos_6956.append(noah_6473, pieter_5662)
			roos_6956.addEventListener('mousedown', amber_3425 => amber_3425.preventDefault())
			roos_6956.addEventListener('click', () => {
				const yannick_8932 = jelle_4298.selectionEnd ?? quinn_7162
				const yannick_7300 = `${yvonne_7498.kind === 'role' ? '@&' : '@'}${yvonne_7498.label}`
				const katie_7205 = jelle_4298.value[yannick_8932] && !/\s/.test(jelle_4298.value[yannick_8932]) ? '' : ' '
				jelle_4298.value = `${jelle_4298.value.slice(0, stijn_9111)}${yannick_7300}${katie_7205}${jelle_4298.value.slice(yannick_8932)}`
				const daan_2443 = stijn_9111 + yannick_7300.length + katie_7205.length
				jelle_4298.setSelectionRange(daan_2443, daan_2443)
				jelle_4298.focus()
				roos_3367(false)
			})
			lars_6467.appendChild(roos_6956)
		})
		roos_3367(true)
	}
	async function thomas_7082() {
		const sam_2762 = await yannick_6276('mention-options')
		mila_9812 = Array.isArray(sam_2762)
			? sam_2762.filter(
					alex_7639 =>
						alex_7639 &&
						(alex_7639.kind === 'user' || alex_7639.kind === 'role') &&
						typeof alex_7639.label === 'string' &&
						alex_7639.label.length > 0 &&
						typeof alex_7639.id === 'string'
				)
			: []
	}
	async function thomas_5418(stijn_7758 = false) {
		try {
			if (stijn_7758) await yannick_6276('mention-read')
			const milo_2107 = await yannick_6276('mention-unread')
			const mila_7150 = Number(milo_2107)
			if (!Number.isInteger(mila_7150) || mila_7150 < 0) {
				throw new Error('De chatserver gaf een ongeldig aantal vermeldingen terug.')
			}
			window.ggSetYalsifyMentionBadge?.(mila_7150)
			const yannick_2393 =
				!stijn_7758 && victor_6157 !== null && mila_7150 > victor_6157 && !document.getElementById(eva_1425)?.classList.contains('open')
					? mila_7150 - victor_6157
					: 0
			victor_6157 = mila_7150
			if (yannick_2393)
				await yannick_6276('mention-notification', {
					count: yannick_2393
				})
		} catch (koen_4400) {
			if (document.getElementById(eva_1425)?.classList.contains('open')) {
				alex_2359('gg-chat-status', `Chatvermeldingen laden mislukt: ${koen_4400.message}`, true)
			}
		}
	}
	function olivia_2331(milo_8907) {
		return new Promise((maya_4068, daan_6394) =>
			chrome.storage.local.get(
				{
					[milo_8907]: null
				},
				seppe_9648 => {
					if (chrome.runtime.lastError) daan_6394(new Error(chrome.runtime.lastError.message))
					else maya_4068(seppe_9648[milo_8907])
				}
			)
		)
	}
	function tessa_6519(sofia_1567) {
		return new Promise((tim_7391, alex_1536) =>
			chrome.storage.local.set(sofia_1567, () => {
				if (chrome.runtime.lastError) alex_1536(new Error(chrome.runtime.lastError.message))
				else tim_7391()
			})
		)
	}
	function stijn_2365() {
		const bas_4449 = document.getElementById(eva_1425)
		const nina_8174 = bas_4449?.querySelector('.gg-chat-theme')
		if (!bas_4449 || !nina_8174) return
		bas_4449.dataset.theme = victor_8586
		const lars_8261 = victor_8586 === 'dark'
		const leon_1197 = lars_8261 ? 'Lichte modus inschakelen' : 'Donkere modus inschakelen'
		nina_8174.setAttribute('aria-label', leon_1197)
		nina_8174.title = leon_1197
		nina_8174.setAttribute('aria-pressed', String(lars_8261))
		const koen_6640 = bas_4449.querySelector('#vera_3632')
		if (koen_6640) koen_6640.textContent = lars_8261 ? 'Aan' : 'Uit'
		nina_8174.innerHTML = lars_8261
			? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
	}
	async function katie_8281() {
		try {
			const pieter_9223 = await olivia_2331(daan_9756)
			victor_8586 = pieter_9223 === 'dark' ? 'dark' : 'light'
			stijn_2365()
		} catch (luna_9799) {
			alex_2359('gg-chat-auth-status', `Thema laden mislukt: ${luna_9799.message}`, true)
		}
	}
	async function aaron_8724() {
		victor_8586 = victor_8586 === 'dark' ? 'light' : 'dark'
		stijn_2365()
		try {
			await tessa_6519({
				[daan_9756]: victor_8586
			})
		} catch (pieter_1415) {
			alex_2359('gg-chat-auth-status', `Thema opslaan mislukt: ${pieter_1415.message}`, true)
		}
	}
	function rick_5557() {
		const zoe_7517 = document.getElementById(eva_1425)
		const ines_4383 = zoe_7517?.querySelector('.gg-chat-fullscreen')
		if (!zoe_7517 || !ines_4383) return
		const xander_4891 = zoe_7517.classList.contains('fullscreen')
		const zoe_1599 = xander_4891 ? 'Volledig scherm verlaten' : 'Volledig scherm inschakelen'
		ines_4383.setAttribute('aria-label', zoe_1599)
		ines_4383.title = zoe_1599
		ines_4383.setAttribute('aria-pressed', String(xander_4891))
		ines_4383.innerHTML = xander_4891
			? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	}
	function alex_2721() {
		const finn_4473 = document.getElementById(eva_1425)
		if (!finn_4473) return
		finn_4473.classList.toggle('fullscreen')
		rick_5557()
	}
	function eli_6999(olivia_5412) {
		const laura_6584 = document.getElementById('xander_4838')
		const niels_7719 = document.querySelector(`#${eva_1425} .gg-chat-settings-toggle`)
		if (!laura_6584 || !niels_7719) return
		laura_6584.hidden = !olivia_5412
		niels_7719.setAttribute('aria-expanded', String(olivia_5412))
		niels_7719.setAttribute('aria-label', olivia_5412 ? 'Chatinstellingen sluiten' : 'Chatinstellingen openen')
		niels_7719.title = olivia_5412 ? 'Chatinstellingen sluiten' : 'Chatinstellingen openen'
		if (olivia_5412) laura_6584.focus()
	}
	function yvonne_1703() {
		const sara_2170 = document.getElementById('xander_4838')
		eli_6999(Boolean(sara_2170?.hidden))
	}
	function casper_6887() {
		const lotte_9320 = document.getElementById(eva_1425)
		if (!lotte_9320) return
		if (/^#[0-9a-f]{6}$/i.test(jules_2095)) {
			lotte_9320.style.setProperty('--chat-accent', jules_2095)
			lotte_9320.style.setProperty('--chat-accent-hover', `color-mix(in srgb, ${jules_2095} 84%, #000)`)
		} else {
			lotte_9320.style.removeProperty('--chat-accent')
			lotte_9320.style.removeProperty('--chat-accent-hover')
		}
		const lisa_8886 = lotte_9320.querySelector('#emma_9285')
		const jules_5445 = lotte_9320.querySelector('#zoe_4389')
		if (lisa_8886) lisa_8886.value = /^#[0-9a-f]{6}$/i.test(jules_2095) ? jules_2095 : '#ff520e'
		if (jules_5445) jules_5445.hidden = !lars_9422
		const jules_6307 = lotte_9320.querySelector('#roos_5357')
		if (jules_6307) jules_6307.checked = lars_9422
	}
	function lars_6312(laura_3927) {
		amber_8871 = amber_8871
			.then(async () => {
				const lotte_7515 = (await olivia_2331(sofia_9938)) || {}
				await tessa_6519({
					[sofia_9938]: {
						...lotte_7515,
						...laura_3927
					}
				})
			})
			.catch(kevin_8314 => {
				alex_2359('gg-chat-status', `Instellingen opslaan mislukt: ${kevin_8314.message}`, true)
			})
		return amber_8871
	}
	function alex_2359(hans_6979, dylan_9859, fleur_1355 = false) {
		const stefan_9323 = document.getElementById(hans_6979)
		if (!stefan_9323) return
		stefan_9323.textContent = dylan_9859
		stefan_9323.classList.toggle('error', fleur_1355)
	}
	const roos_2330 = 'counting'
	function milo_1313(zoe_5080) {
		const casper_3831 = Array.isArray(zoe_5080)
			? zoe_5080.filter(lars_7926 => lars_7926 && typeof lars_7926.room_id === 'string' && typeof lars_7926.name === 'string')
			: [
					{
						room_id: xander_8368,
						name: 'Algemeen'
					}
				]
		const isa_2496 = casper_3831.some(maya_8063 => maya_8063.room_id === xander_8368)
		emma_6922 = isa_2496
			? casper_3831
			: [
					{
						room_id: xander_8368,
						name: 'Algemeen'
					},
					...casper_3831
				]
		if (!emma_6922.some(wout_9151 => wout_9151.room_id === roos_2330)) {
			emma_6922.push({
				room_id: roos_2330,
				name: '🔢 Counting'
			})
		}
		const sara_4499 = document.getElementById('luna_9141')
		if (!sara_4499) return
		sara_4499.replaceChildren()
		emma_6922.forEach(milo_5331 => {
			const willem_3306 = document.createElement('option')
			willem_3306.value = milo_5331.room_id
			willem_3306.textContent = milo_5331.name
			sara_4499.appendChild(willem_3306)
		})
		if (!emma_6922.some(luna_4452 => luna_4452.room_id === lars_2192)) lars_2192 = xander_8368
		sara_4499.value = lars_2192
	}
	function max_1694(yannick_1041) {
		return emma_6922.find(sam_9649 => sam_9649.room_id === yannick_1041)?.name || 'chatruimte'
	}
	const victor_4965 = `<path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
	let daan_2006 = null
	function sam_8798(zara_4115) {
		const emma_4553 = Math.max(0, Math.ceil(zara_4115 / 1000))
		const ward_4544 = Math.floor(emma_4553 / 86400)
		const ward_5487 = Math.floor((emma_4553 % 86400) / 3600)
		const kevin_8025 = Math.floor((emma_4553 % 3600) / 60)
		const olivia_3725 = emma_4553 % 60
		const wout_4488 = []
		if (ward_4544) wout_4488.push([ward_4544, ward_4544 === 1 ? 'dag' : 'dagen'])
		if (ward_4544 || ward_5487) wout_4488.push([ward_5487, 'uur'])
		wout_4488.push([kevin_8025, kevin_8025 === 1 ? 'minuut' : 'minuten'], [olivia_3725, olivia_3725 === 1 ? 'seconde' : 'seconden'])
		const lucas_2356 = document.getElementById('rick_3116')
		lucas_2356.replaceChildren(
			...wout_4488.map(([sofia_6690, zoe_8279]) => {
				const maya_2121 = document.createElement('div')
				maya_2121.className = 'gg-chat-block-unit'
				const jules_6393 = document.createElement('strong')
				jules_6393.textContent = String(sofia_6690)
				const isa_3034 = document.createElement('span')
				isa_3034.textContent = zoe_8279
				maya_2121.append(jules_6393, isa_3034)
				return maya_2121
			})
		)
	}
	function luna_9405() {
		const yara_7603 = document.getElementById('willem_2501')
		if (!yara_7603) return
		clearInterval(daan_2006)
		daan_2006 = null
		const thomas_7074 = lotte_1785 || dylan_8649
		yara_7603.hidden = !thomas_7074
		if (!thomas_7074) return
		const sara_3797 = document.getElementById('rick_3116')
		const aaron_1666 = document.getElementById('seppe_9442')
		document.getElementById('maya_4185').textContent = lotte_1785 ? 'Oei, je bent banned.' : 'Oei, je bent muted.'
		const ruben_6315 = lotte_1785
			? '<circle cx="204" cy="204" r="30" fill="#d8262c" stroke="#2b2f36" stroke-width="6"/><path d="M184 224L224 184" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
			: '<rect x="96" y="191" width="64" height="18" rx="3" fill="#e9e2d2" stroke="#b9b09c" stroke-width="2" transform="rotate(-7 128 200)"/>'
		document.getElementById('vera_4414').innerHTML = victor_4965 + ruben_6315
		const hans_1361 = lotte_1785 ? vera_1983 : jasmine_8988
		const nina_4437 = document.getElementById('daan_4120')
		nina_4437.hidden = !hans_1361
		nina_4437.textContent = hans_1361 ? `Reden: ${hans_1361}` : ''
		const quinn_2940 = !lotte_1785 && tessa_1783 ? new Date(tessa_1783).getTime() : NaN
		if (Number.isNaN(quinn_2940)) {
			sara_3797.replaceChildren()
			aaron_1666.textContent = lotte_1785 ? 'Deze ban blijft actief tot een moderator hem opheft.' : 'Je mag voorlopig niet chatten.'
			return
		}
		aaron_1666.textContent = 'Over deze tijd mag je weer chatten:'
		const seppe_7786 = () => {
			const milo_5212 = quinn_2940 - Date.now()
			sam_8798(milo_5212)
			if (milo_5212 <= 0) {
				clearInterval(daan_2006)
				daan_2006 = null
				yannick_6276('status')
					.then(stijn_6832 => ben_9281(stijn_6832))
					.catch(() => {})
			}
		}
		seppe_7786()
		daan_2006 = setInterval(seppe_7786, 1000)
	}
	function ben_9281(max_4450) {
		const stefan_6228 = Boolean(max_4450?.signedIn)
		lotte_1785 = stefan_6228 && Boolean(max_4450.isBanned)
		dylan_8649 = stefan_6228 && !lotte_1785 && Boolean(max_4450.isMuted)
		jasmine_8988 = dylan_8649 && typeof max_4450.muteReason === 'string' ? max_4450.muteReason : ''
		tessa_1783 = dylan_8649 && typeof max_4450.muteExpiresAt === 'string' ? max_4450.muteExpiresAt : ''
		vera_1983 = lotte_1785 && typeof max_4450.banReason === 'string' ? max_4450.banReason : ''
		daan_6646 = typeof max_4450?.chatRules === 'string' ? max_4450.chatRules : daan_6646
		victor_4428 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageBans || max_4450.isAdmin)
		anouk_9077 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageNames || max_4450.isAdmin || max_4450.isOwner)
		zoe_5016 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canModerate || max_4450.isModerator || max_4450.isAdmin)
		jelle_1389 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canAccessModChat || max_4450.isModerator || max_4450.isAdmin)
		zoe_7626 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canAssignRoles || max_4450.isOwner)
		sam_4472 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageBlockedWords || max_4450.isOwner)
		casper_2719 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageChatRules || max_4450.isOwner)
		katie_3875 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageRooms || max_4450.isOwner)
		jules_3589 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageEmojis || max_4450.isOwner)
		lars_4994 = stefan_6228 && !lotte_1785 && Boolean(max_4450.canManageBanner || max_4450.isOwner || max_4450.isModerator)
		eva_1244 = stefan_6228 && !lotte_1785 && Boolean(max_4450.isAdmin)
		stefan_4852 = zoe_5016
		dylan_5093 = stefan_6228 && !lotte_1785 && Boolean(max_4450.isOwner)
		sam_9317 = eva_1244 || dylan_5093
		jules_3585 = stefan_6228 ? String(max_4450.user?.id || '') : ''
		kevin_4122 = stefan_6228 && typeof max_4450.nickname === 'string' ? max_4450.nickname : ''
		niels_2996 = stefan_6228 && typeof max_4450.avatarUrl === 'string' ? max_4450.avatarUrl : ''
		yvonne_3796 = stefan_6228 && max_4450.showVerifiedBadge === true
		rick_1511 = stefan_6228 && max_4450.canChangeName !== false
		robin_8641 = stefan_6228 && max_4450.canSetStatus !== false
		quinn_9808 = stefan_6228 && max_4450.canSetAvatar !== false
		anouk_9199 = Array.isArray(max_4450.badgeOptions) ? max_4450.badgeOptions : []
		kevin_6430 = typeof max_4450.badgeRole === 'string' ? max_4450.badgeRole : ''
		milo_1313(max_4450.rooms)
		maya_8849()
		document.getElementById('ruben_8655').hidden = !stefan_4852
		document.getElementById('noah_8884').hidden = !dylan_5093 && !eva_1244
		document.getElementById('victor_9126').hidden = !dylan_5093
		document.getElementById('rick_6839').checked = yvonne_3796
		eva_9486()
		pieter_7921()
		document.getElementById('maarten_3598').hidden = stefan_6228
		document.getElementById('isa_8723').hidden = !stefan_6228
		document.getElementById('amber_6621').textContent =
			max_4450?.user?.email || max_4450?.user?.user_metadata?.full_name || max_4450?.user?.user_metadata?.name || 'Ingelogd'
		const fleur_8962 = document.getElementById('finn_6895')
		yvonne_1242 = kevin_4122
		fleur_8962.value = kevin_4122
		document.getElementById('ruben_8946').hidden = !stefan_6228 || lotte_1785
		document.getElementById('noah_7265').hidden = !stefan_6228 || lotte_1785 || dylan_8649
		document.getElementById('maya_5274').hidden = !stefan_6228 || lotte_1785
		if (!stefan_6228 || lotte_1785) ines_9025()
		if (!stefan_6228 || lotte_1785) jules_5452()
		if (!stefan_6228 || lotte_1785) lars_4269()
		const roos_8579 = document.getElementById('maarten_8797')
		roos_8579.hidden = true
		roos_8579.textContent = dylan_8649
			? `Je bent tijdelijk gedempt.${jasmine_8988 ? ` Reden: ${jasmine_8988}` : ''}${
					tessa_1783
						? `\nJe demping verloopt: ${new Intl.DateTimeFormat('nl-BE', {
								dateStyle: 'short',
								timeStyle: 'short'
							}).format(new Date(tessa_1783))}.`
						: ''
				}`
			: ''
		document.getElementById('tessa_4562').hidden = !stefan_4852 || !wout_8248
		document.getElementById('tessa_9074').hidden = !stefan_4852
		pieter_7921()
		const stijn_7791 = document.getElementById('ruben_8739')
		stijn_7791.hidden = stefan_6228
		stijn_7791.textContent = lotte_1785
			? `Dit account is geblokkeerd voor de chat.${vera_1983 ? ` Reden: ${vera_1983}` : ''}`
			: 'Kies een manier om door te gaan en mee te praten.'
		luna_9405()
		if (!stefan_6228 || lotte_1785) {
			ben_9085()
			ines_8666 = false
			rick_6792 = false
			dylan_5093 = false
			stefan_4852 = false
			eva_1244 = false
			zoe_5016 = false
			victor_4428 = false
			anouk_9077 = false
			jelle_1389 = false
			zoe_7626 = false
			sam_4472 = false
			casper_2719 = false
			katie_3875 = false
			jules_3589 = false
			lars_4994 = false
			sam_9317 = false
			kevin_4122 = ''
			niels_2996 = ''
			yvonne_3796 = false
			rick_1511 = true
			dylan_8649 = false
			jasmine_8988 = ''
			tessa_1783 = ''
			vera_1983 = ''
			document.getElementById('ruben_8946').hidden = true
			milo_1313([
				{
					room_id: xander_8368,
					name: 'Algemeen'
				}
			])
			document.getElementById('ruben_8655').hidden = true
			document.getElementById('victor_9126').hidden = true
			document.getElementById('rick_6839').checked = false
			document.getElementById('eva_9409').hidden = true
			document.getElementById('eva_7274').checked = false
			emma_4792 = false
			document.getElementById('zoe_4389').disabled = true
			roos_8579.hidden = true
		}
		stefan_1919()
	}
	function stefan_1919() {
		const ruben_2200 = document.getElementById('casper_5355')
		if (ruben_2200) ruben_2200.hidden = !jules_3585 || lotte_1785
		const roos_1119 = document.getElementById('yara_2511')
		if (roos_1119) roos_1119.hidden = !jules_3585 || lotte_1785
		const bram_4917 = document.getElementById('jasmine_4070')
		if (bram_4917) bram_4917.hidden = !jules_3585 || lotte_1785
		const willem_2898 = document.getElementById('tessa_7415')
		if (willem_2898) willem_2898.hidden = !jules_3585 || lotte_1785
		const koen_1588 = lars_2192 === roos_2330
		const roos_1897 = document.getElementById('vera_4044')
		const zoe_4732 = document.getElementById('zoe_4389')
		if (roos_1897) {
			if (koen_1588) {
				roos_1897.placeholder = 'De counting-ruimte is alleen leesbaar. Gebruik de 🔢 Counting-knop om deel te nemen.'
				roos_1897.disabled = true
			} else if (stefan_4852) {
				roos_1897.placeholder = "Typ een bericht… of gebruik !help voor staffcommando's"
				roos_1897.disabled = false
			} else {
				roos_1897.placeholder = 'Typ een bericht… (gebruik :fire: voor een emoji)'
				roos_1897.disabled = false
			}
		}
		if (zoe_4732 && koen_1588) zoe_4732.disabled = true
	}
	async function sofia_5217() {
		if (!jules_3585 || lotte_1785) {
			alex_2359('gg-chat-auth-status', 'Meld je aan met je chataccount om Counting te spelen.', true)
			return
		}
		jules_5452()
		lars_4269()
		const daan_5865 = document.getElementById(ines_8035)
		daan_5865.dataset.theme = victor_8586
		daan_5865.classList.add('open')
		document.body.style.overflow = 'hidden'
		await ben_1310()
		if (!alex_5122) alex_5122 = setInterval(ben_1310, 4000)
		document.getElementById('fleur_2550').focus()
	}
	function ines_9025() {
		if (alex_5122) clearInterval(alex_5122)
		alex_5122 = null
		document.getElementById(ines_8035)?.classList.remove('open')
		const zara_8916 = document.getElementById(eva_1425)?.classList.contains('open')
		const eli_3638 = document.getElementById(ben_7907)?.classList.contains('open')
		const lars_9578 = document.getElementById(stijn_7882)?.classList.contains('open')
		const sam_6746 = document.getElementById('niels_6055')?.classList.contains('gp-open')
		if (!zara_8916 && !eli_3638 && !lars_9578) document.body.style.overflow = sam_6746 ? 'hidden' : ''
	}
	function leon_1065(hans_9944, nina_3266 = '') {
		if (!hans_9944 || !Number.isSafeInteger(Number(hans_9944.current_number)) || Number(hans_9944.current_number) < 0) {
			throw new Error('De Counting-status van de server is ongeldig.')
		}
		const leon_5546 = Number(hans_9944.current_number)
		document.getElementById('finn_8593').textContent = String(leon_5546)
		const ward_3145 = document.getElementById('daan_7961')
		ward_3145.classList.remove('error')
		const luna_4761 = typeof hans_9944.last_actor_nickname === 'string' ? hans_9944.last_actor_nickname : ''
		const eli_9108 = nina_3266 || hans_9944.last_action
		if (eli_9108 === 'counted') {
			ward_3145.textContent = `${luna_4761} zei ${leon_5546} goed. Volgende cijfer: ${leon_5546 + 1}.`
		} else if (eli_9108 === 'wrong') {
			ward_3145.textContent = `${luna_4761} zei het verkeerde cijfer. De teller is teruggezet naar 0; begin opnieuw bij 1.`
		} else if (eli_9108 === 'repeat') {
			ward_3145.textContent = `${luna_4761} ging twee keer na elkaar. De teller is teruggezet naar 0; begin opnieuw bij 1.`
		} else {
			ward_3145.textContent = `Volgende cijfer: ${leon_5546 + 1}.`
		}
	}
	function nina_8928(sofia_6319, kevin_3415 = 'gg-counting-messages', lisa_3090 = 'Nog geen berichten. Typ een bericht of begin met 1.') {
		const katie_4328 = document.getElementById(kevin_3415)
		const isa_7963 = katie_4328.scrollHeight - katie_4328.scrollTop - katie_4328.clientHeight < 40
		katie_4328.replaceChildren()
		if (!Array.isArray(sofia_6319) || sofia_6319.length === 0) {
			const laura_4975 = document.createElement('div')
			laura_4975.className = 'gg-chat-empty'
			laura_4975.textContent = lisa_3090
			katie_4328.appendChild(laura_4975)
			return
		}
		sofia_6319.forEach(casper_5987 => {
			const yara_8432 = document.createElement('div')
			yara_8432.className = 'gg-chat-msg-row'
			const lars_5499 = document.createElement('article')
			lars_5499.className = 'gg-chat-msg'
			const sara_1703 = document.createElement('div')
			sara_1703.className = 'gg-chat-msg-body'
			const max_6046 = document.createElement('div')
			max_6046.className = 'gg-chat-msg-head'
			const lotte_9790 = document.createElement('button')
			lotte_9790.type = 'button'
			lotte_9790.className = 'gg-chat-msg-name gg-chat-profile-trigger'
			lotte_9790.textContent = casper_5987.nickname || 'Gebruiker'
			finn_5026(lotte_9790, casper_5987)
			lotte_9790.addEventListener('click', () => roos_8729(casper_5987))
			const victor_6318 = document.createElement('time')
			victor_6318.className = 'gg-chat-time'
			const amber_9818 = new Date(casper_5987.created_at)
			if (!Number.isNaN(amber_9818.getTime())) {
				victor_6318.dateTime = amber_9818.toISOString()
				victor_6318.textContent = new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(amber_9818)
			}
			max_6046.append(lotte_9790, victor_6318)
			if (zoe_5016 && typeof casper_5987.id === 'string') {
				const roos_3748 = document.createElement('span')
				roos_3748.className = 'gg-chat-message-actions'
				const fleur_9134 = document.createElement('button')
				fleur_9134.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-delete'
				fleur_9134.type = 'button'
				fleur_9134.title = 'Bericht verwijderen'
				fleur_9134.setAttribute('aria-label', 'Bericht verwijderen')
				fleur_9134.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5zm-4 6h14l-1 12H6zm4 2v8h1v-8zm5 0v8h1v-8z"/></svg>'
				fleur_9134.addEventListener('click', () => zoe_9209(casper_5987, kevin_3415, fleur_9134))
				roos_3748.appendChild(fleur_9134)
				max_6046.appendChild(roos_3748)
			}
			const jules_2413 = document.createElement('p')
			jules_2413.className = 'gg-chat-content'
			lisa_1352(jules_2413, casper_5987.content || '')
			sara_1703.append(max_6046, jules_2413)
			const zoe_8865 = (Array.isArray(casper_5987.reactions) ? casper_5987.reactions : []).filter(
				ruben_4535 => ruben_4535.emoji === '✅' && Number(ruben_4535.count) > 0
			)
			if (zoe_8865.length) {
				const ward_6778 = document.createElement('div')
				ward_6778.className = 'gg-counting-reactions'
				zoe_8865.forEach(rick_2995 => {
					const daan_3594 = document.createElement('span')
					daan_3594.className = 'gg-counting-reaction'
					daan_3594.textContent = `✅ ${rick_2995.count}`
					daan_3594.setAttribute('aria-label', `${rick_2995.count} vinkje-reactie${Number(rick_2995.count) === 1 ? '' : 's'}`)
					ward_6778.appendChild(daan_3594)
				})
				sara_1703.appendChild(ward_6778)
			}
			lars_5499.appendChild(sara_1703)
			const roos_5664 = document.createElement('button')
			roos_5664.type = 'button'
			roos_5664.className = 'gg-chat-avatar-trigger'
			roos_5664.setAttribute('aria-label', `Bekijk profiel van ${casper_5987.nickname || 'Gebruiker'}`)
			roos_5664.appendChild(niels_5585(casper_5987))
			roos_5664.addEventListener('click', () => roos_8729(casper_5987))
			lars_5499.prepend(roos_5664)
			yara_8432.appendChild(lars_5499)
			katie_4328.appendChild(yara_8432)
		})
		if (isa_7963) katie_4328.scrollTop = katie_4328.scrollHeight
	}
	async function zoe_9209(eva_6502, leon_5472, ruben_8172) {
		if (!zoe_5016 || !eva_6502?.id || !confirm('Dit bericht verwijderen?')) return
		ruben_8172.disabled = true
		const mila_4367 =
			leon_5472 === 'gg-counting-messages'
				? 'gg-counting-status'
				: leon_5472 === 'gg-guess-number-messages'
					? 'gg-guess-number-status'
					: 'gg-word-snake-status'
		try {
			await yannick_6276('delete', {
				messageId: eva_6502.id
			})
		} catch (maarten_5771) {
			alex_2359(mila_4367, `Bericht verwijderen mislukt: ${maarten_5771.message}`, true)
			ruben_8172.disabled = false
			return
		}
		try {
			let vera_6867
			if (leon_5472 === 'gg-counting-messages') {
				vera_6867 = await yannick_6276('list', {
					room: roos_2330
				})
			} else if (leon_5472 === 'gg-guess-number-messages') {
				vera_6867 = await yannick_6276('guess-number-messages')
			} else {
				vera_6867 = await yannick_6276('word-snake-messages')
			}
			nina_8928(vera_6867, leon_5472)
			alex_2359(mila_4367, 'Bericht verwijderd.')
		} catch (sara_7866) {
			alex_2359(mila_4367, `Bericht verwijderd, maar vernieuwen is mislukt: ${sara_7866.message}`, true)
		}
	}
	async function ben_1310() {
		if (nina_5721 || !document.getElementById(ines_8035)?.classList.contains('open')) return
		nina_5721 = true
		try {
			const [stefan_9030, jules_1447] = await Promise.all([
				yannick_6276('counting-state'),
				yannick_6276('list', {
					room: roos_2330
				})
			])
			leon_1065(stefan_9030)
			nina_8928(jules_1447)
		} catch (yannick_8626) {
			alex_2359('gg-counting-status', `Counting laden mislukt: ${yannick_8626.message}`, true)
		} finally {
			nina_5721 = false
		}
	}
	async function wout_5682(nina_2534) {
		nina_2534.preventDefault()
		if (!jules_3585 || lotte_1785 || yannick_2441) return
		const robin_6735 = document.getElementById('fleur_2550')
		const pieter_5420 = robin_6735.value.trim()
		if (!pieter_5420 || pieter_5420.length > 1000) return
		yannick_2441 = true
		const tim_8858 = document.getElementById('finn_4642')
		tim_8858.disabled = true
		try {
			if (/^\d+$/.test(pieter_5420)) {
				const willem_6455 = Number(pieter_5420)
				if (!Number.isSafeInteger(willem_6455) || willem_6455 < 1) {
					throw new Error('Een telgetal moet een positief heel getal zijn.')
				}
				const fleur_5439 = await yannick_6276('counting-submit', {
					number: willem_6455
				})
				leon_1065(fleur_5439, fleur_5439.result)
			} else {
				await yannick_6276('send', {
					nickname: yvonne_1242,
					room: roos_2330,
					content: pieter_5420
				})
			}
			robin_6735.value = ''
			await ben_1310()
		} catch (katie_1973) {
			alex_2359('gg-counting-status', `Versturen mislukt: ${katie_1973.message}`, true)
		} finally {
			yannick_2441 = false
			tim_8858.disabled = false
			robin_6735.focus()
		}
	}
	async function noah_1369() {
		if (!jules_3585 || lotte_1785) {
			alex_2359('gg-chat-auth-status', 'Meld je aan met je chataccount om Raad het getal te spelen.', true)
			return
		}
		ines_9025()
		lars_4269()
		const ben_5441 = document.getElementById(ben_7907)
		ben_5441.dataset.theme = victor_8586
		ben_5441.classList.add('open')
		document.body.style.overflow = 'hidden'
		await roos_4426()
		if (!yannick_9851) yannick_9851 = setInterval(roos_4426, 4000)
		document.getElementById('seppe_9679').focus()
	}
	function jules_5452() {
		if (yannick_9851) clearInterval(yannick_9851)
		yannick_9851 = null
		document.getElementById(ben_7907)?.classList.remove('open')
		const koen_1305 = document.getElementById(eva_1425)?.classList.contains('open')
		const koen_9035 = document.getElementById(ines_8035)?.classList.contains('open')
		const lotte_7217 = document.getElementById(stijn_7882)?.classList.contains('open')
		const seppe_3128 = document.getElementById('niels_6055')?.classList.contains('gp-open')
		if (!koen_1305 && !koen_9035 && !lotte_7217) document.body.style.overflow = seppe_3128 ? 'hidden' : ''
	}
	function luna_8336(wout_1961, luna_2853 = '') {
		if (
			!wout_1961 ||
			!Number.isSafeInteger(Number(wout_1961.round_number)) ||
			Number(wout_1961.round_number) < 1 ||
			!Number.isSafeInteger(Number(wout_1961.guess_count)) ||
			Number(wout_1961.guess_count) < 0
		) {
			throw new Error('De spelstatus van de server is ongeldig.')
		}
		document.getElementById('aaron_8347').textContent = String(wout_1961.round_number)
		const lucas_5724 = document.getElementById('maya_1189')
		lucas_5724.classList.remove('error')
		const seppe_2448 = typeof wout_1961.last_actor_nickname === 'string' ? wout_1961.last_actor_nickname : ''
		const laura_5176 = luna_2853 || wout_1961.last_action
		if (laura_5176 === 'higher') {
			lucas_5724.textContent = `${seppe_2448} gokte ${wout_1961.last_guess}: te laag. Raad hoger! Ronde ${wout_1961.round_number} · ${wout_1961.guess_count} pogingen.`
		} else if (laura_5176 === 'lower') {
			lucas_5724.textContent = `${seppe_2448} gokte ${wout_1961.last_guess}: te hoog. Raad lager! Ronde ${wout_1961.round_number} · ${wout_1961.guess_count} pogingen.`
		} else if (laura_5176 === 'correct') {
			lucas_5724.textContent = `${seppe_2448} raadde ${wout_1961.last_guess} goed! Nieuwe ronde ${wout_1961.round_number} is gestart.`
		} else {
			lucas_5724.textContent = `Ronde ${wout_1961.round_number}: raad het getal van 1 tot 100. Pogingen: ${wout_1961.guess_count}.`
		}
	}
	async function roos_4426() {
		if (milo_4705 || !document.getElementById(ben_7907)?.classList.contains('open')) return
		milo_4705 = true
		try {
			const [lars_8236, thomas_5609] = await Promise.all([yannick_6276('guess-number-state'), yannick_6276('guess-number-messages')])
			luna_8336(lars_8236)
			nina_8928(thomas_5609, 'gg-guess-number-messages', 'Nog geen gokken. Raad een getal van 1 tot 100!')
		} catch (fleur_1671) {
			alex_2359('gg-guess-number-status', `Raad het getal laden mislukt: ${fleur_1671.message}`, true)
		} finally {
			milo_4705 = false
		}
	}
	async function ward_7704(noah_6906) {
		noah_6906.preventDefault()
		if (!jules_3585 || lotte_1785 || ward_2425) return
		const lotte_7953 = document.getElementById('seppe_9679')
		const stefan_4691 = Number(lotte_7953.value)
		if (!Number.isSafeInteger(stefan_4691) || stefan_4691 < 1 || stefan_4691 > 100) {
			alex_2359('gg-guess-number-status', 'Vul een heel getal van 1 tot 100 in.', true)
			return
		}
		ward_2425 = true
		const rick_9839 = document.getElementById('dylan_5396')
		rick_9839.disabled = true
		try {
			const sara_2786 = await yannick_6276('guess-number-submit', {
				number: stefan_4691
			})
			luna_8336(sara_2786, sara_2786.result)
			lotte_7953.value = ''
			await roos_4426()
		} catch (rick_6868) {
			alex_2359('gg-guess-number-status', `Gokken mislukt: ${rick_6868.message}`, true)
		} finally {
			ward_2425 = false
			rick_9839.disabled = false
			lotte_7953.focus()
		}
	}
	async function robin_3387() {
		if (!jules_3585 || lotte_1785) {
			alex_2359('gg-chat-auth-status', 'Meld je aan met je chataccount om Woordenslang te spelen.', true)
			return
		}
		ines_9025()
		jules_5452()
		const finn_5564 = document.getElementById(stijn_7882)
		finn_5564.dataset.theme = victor_8586
		finn_5564.classList.add('open')
		document.body.style.overflow = 'hidden'
		await luna_5717()
		if (!ward_6140) ward_6140 = setInterval(luna_5717, 4000)
		document.getElementById('wout_1360').focus()
	}
	function lars_4269() {
		if (ward_6140) clearInterval(ward_6140)
		ward_6140 = null
		document.getElementById(stijn_7882)?.classList.remove('open')
		const daan_9218 = document.getElementById(eva_1425)?.classList.contains('open')
		const amber_3262 = document.getElementById(ines_8035)?.classList.contains('open')
		const roos_7556 = document.getElementById(ben_7907)?.classList.contains('open')
		const ines_5765 = document.getElementById('niels_6055')?.classList.contains('gp-open')
		if (!daan_9218 && !amber_3262 && !roos_7556) document.body.style.overflow = ines_5765 ? 'hidden' : ''
	}
	function ines_8265(eva_8897, yvonne_7998 = '') {
		if (
			!eva_8897 ||
			!Number.isSafeInteger(Number(eva_8897.round_number)) ||
			Number(eva_8897.round_number) < 1 ||
			!Number.isSafeInteger(Number(eva_8897.word_count)) ||
			Number(eva_8897.word_count) < 0
		) {
			throw new Error('De Woordenslang-status van de server is ongeldig.')
		}
		document.getElementById('lucas_2428').textContent = String(eva_8897.word_count)
		const daan_8607 = document.getElementById('jelle_7548')
		daan_8607.classList.remove('error')
		const alex_7909 = typeof eva_8897.last_actor_nickname === 'string' ? eva_8897.last_actor_nickname : ''
		const yara_9005 = yvonne_7998 || eva_8897.last_action
		if (yara_9005 === 'accepted') {
			const alex_3718 = eva_8897.last_word ? eva_8897.last_word.slice(-1) : ''
			daan_8607.textContent = `${alex_7909} speelde “${eva_8897.last_word}”. ${eva_8897.word_count} woorden in ronde ${eva_8897.round_number}. ${alex_3718 ? `Volgende woord begint met ${alex_3718}.` : ''}`
		} else if (yara_9005 === 'wrong_letter') {
			daan_8607.textContent = `${alex_7909} gebruikte niet de juiste beginletter. De ketting is opnieuw gestart.`
		} else if (yara_9005 === 'repeat') {
			daan_8607.textContent = `${alex_7909} herhaalde een woord. De ketting is opnieuw gestart.`
		} else if (yara_9005 === 'same_player') {
			daan_8607.textContent = `${alex_7909} speelde twee keer na elkaar. De ketting is opnieuw gestart.`
		} else {
			daan_8607.textContent = eva_8897.last_word
				? `Ronde ${eva_8897.round_number} · ${eva_8897.word_count} woorden. Begin met ${eva_8897.last_word.slice(-1)}.`
				: `Ronde ${eva_8897.round_number}. Begin de woordketting met een woord.`
		}
	}
	async function luna_5717() {
		if (zoe_2700 || !document.getElementById(stijn_7882)?.classList.contains('open')) return
		zoe_2700 = true
		try {
			const [laura_4739, ben_8409] = await Promise.all([yannick_6276('word-snake-state'), yannick_6276('word-snake-messages')])
			ines_8265(laura_4739)
			nina_8928(ben_8409, 'gg-word-snake-messages', 'Nog geen woorden. Begin samen de woordketting!')
		} catch (pieter_1698) {
			alex_2359('gg-word-snake-status', `Woordenslang laden mislukt: ${pieter_1698.message}`, true)
		} finally {
			zoe_2700 = false
		}
	}
	async function daan_3275(yannick_3971) {
		yannick_3971.preventDefault()
		if (!jules_3585 || lotte_1785 || max_7117) return
		const eli_6532 = document.getElementById('wout_1360')
		const lisa_7165 = eli_6532.value.trim()
		if (!lisa_7165 || lisa_7165.length > 24) {
			alex_2359('gg-word-snake-status', 'Vul een woord van maximaal 24 letters in.', true)
			return
		}
		max_7117 = true
		const pieter_9159 = document.getElementById('casper_9650')
		pieter_9159.disabled = true
		try {
			const laura_8571 = await yannick_6276('word-snake-submit', {
				word: lisa_7165
			})
			ines_8265(laura_8571, laura_8571.result)
			eli_6532.value = ''
			await luna_5717()
		} catch (willem_7180) {
			alex_2359('gg-word-snake-status', `Woord versturen mislukt: ${willem_7180.message}`, true)
		} finally {
			max_7117 = false
			pieter_9159.disabled = false
			eli_6532.focus()
		}
	}
	async function finn_5983() {
		const pieter_5723 = await olivia_2331(sofia_9938)
		yvonne_1242 = kevin_4122
		const robin_7251 = document.getElementById('finn_6895')
		if (robin_7251) robin_7251.value = yvonne_1242
		eva_9486()
		lars_2192 = emma_6922.some(jules_8853 => jules_8853.room_id === pieter_5723?.room) ? pieter_5723.room : xander_8368
		document.getElementById('luna_9141').value = lars_2192
	}
	async function xander_3142() {
		try {
			const zoe_9623 = await olivia_2331(sofia_9938)
			jules_2095 = /^#[0-9a-f]{6}$/i.test(zoe_9623?.accent || '') ? zoe_9623.accent : ''
			lars_9422 = zoe_9623?.showSendButton !== false
			milo_3952 = zoe_9623?.hideRulesForMe === true && zoe_9623.hideRulesForMeUserId === jules_3585
			const yara_3012 = document.getElementById('aaron_2123')
			if (yara_3012) yara_3012.checked = milo_3952
			casper_6887()
		} catch (roos_2411) {
			alex_2359('gg-chat-auth-status', `Chatinstellingen laden mislukt: ${roos_2411.message}`, true)
		}
	}
	async function stefan_8365() {
		const sam_7785 = document.getElementById('ruben_8655')
		const casper_6139 = document.getElementById('eva_7274')
		if (!zoe_5016) {
			sam_7785.hidden = true
			casper_6139.checked = false
			emma_4792 = false
			return
		}
		sam_7785.hidden = false
		try {
			emma_4792 = (await yannick_6276('badge-visibility')) === true
			casper_6139.checked = emma_4792
		} catch (niels_4055) {
			alex_2359('gg-chat-auth-status', `Badge-instelling laden mislukt: ${niels_4055.message}`, true)
		}
	}
	async function anouk_4602(lisa_3513) {
		const max_6242 = lisa_3513.currentTarget
		const emma_9806 = yvonne_3796
		max_6242.disabled = true
		try {
			await yannick_6276('set-verified-badge', {
				enabled: max_6242.checked
			})
			yvonne_3796 = max_6242.checked
			maya_8849()
			if (ines_8666) await yara_5616()
			alex_2359('gg-chat-status', yvonne_3796 ? 'Je verified-badge wordt getoond in plaats van je rolbadge.' : 'Je rolbadge wordt weer getoond.')
		} catch (pieter_5536) {
			max_6242.checked = emma_9806
			alex_2359('gg-chat-status', `Badge-instelling opslaan mislukt: ${pieter_5536.message}`, true)
		} finally {
			max_6242.disabled = !dylan_5093
		}
	}
	function maya_8849() {
		const sam_7058 = document.getElementById('eva_9409')
		const eva_4976 = document.getElementById('yara_1977')
		if (!sam_7058 || !eva_4976) return
		const rick_1553 = anouk_9199.some(pieter_4289 => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(pieter_4289.value))
		sam_7058.hidden = yvonne_3796 || (anouk_9199.length < 2 && !rick_1553)
		eva_4976.replaceChildren()
		anouk_9199.forEach(tim_7009 => {
			const roos_7988 = document.createElement('option')
			roos_7988.value = tim_7009.value
			roos_7988.textContent = tim_7009.label
			eva_4976.appendChild(roos_7988)
		})
		if (kevin_6430 && anouk_9199.some(stefan_9868 => stefan_9868.value === kevin_6430)) {
			eva_4976.value = kevin_6430
		}
	}
	async function vera_2927(jasmine_3772) {
		const daan_1692 = jasmine_3772.currentTarget
		const jelle_2762 = kevin_6430
		const isa_4729 = daan_1692.value
		try {
			await yannick_6276('set-badge-role', {
				role: isa_4729
			})
			kevin_6430 = isa_4729
			alex_2359('gg-chat-status', 'Je zichtbare rolbadge is bijgewerkt.')
			if (ines_8666) await yara_5616()
		} catch (wout_5734) {
			daan_1692.value = jelle_2762
			alex_2359('gg-chat-status', `Badge wijzigen mislukt: ${wout_5734.message}`, true)
		}
	}
	async function eva_5652(hans_2620) {
		const jelle_4366 = hans_2620.currentTarget
		if (!jelle_1389) {
			jelle_4366.checked = false
			return
		}
		const leon_7377 = emma_4792
		emma_4792 = jelle_4366.checked
		try {
			await yannick_6276('set-badge-visibility', {
				hidden: emma_4792
			})
			alex_2359('gg-chat-status', emma_4792 ? 'Je rolbadge is nu voor iedereen verborgen.' : 'Je rolbadge is nu weer zichtbaar.')
			if (ines_8666) await yara_5616()
		} catch (rick_4928) {
			emma_4792 = leon_7377
			jelle_4366.checked = leon_7377
			alex_2359('gg-chat-status', rick_4928.message, true)
		}
	}
	async function roos_3755(xander_2639 = 'chat') {
		try {
			const zoe_8819 = await yannick_6276('status')
			ben_9281(zoe_8819)
			await xander_3142()
			await stefan_8365()
			if (!zoe_8819.signedIn || zoe_8819.isBanned) {
				ben_7412()
				if (['logs', 'bans', 'owner-themes', 'owner-icons'].includes(xander_2639)) {
					alex_2359(
						'gg-chat-auth-status',
						zoe_8819.isBanned
							? 'Dit account heeft geen toegang tot de chat.'
							: xander_2639 === 'logs'
								? 'Log in met een moderator- of adminaccount om het logboek te openen.'
								: xander_2639 === 'bans'
									? 'Log in met een moderator- of adminaccount om gebande accounts te beheren.'
									: 'Log in met een owneraccount om deze beheertools te openen.',
						true
					)
				}
				return
			}
			if (xander_2639 === 'chat' && !kevin_4122) {
				xander_4352()
				return
			}
			try {
				await luna_3716()
			} catch (tessa_8843) {
				alex_2359('gg-chat-auth-status', `Emoji's laden mislukt: ${tessa_8843.message}`, true)
			}
			if (xander_2639 === 'chat' && !hans_4029 && !dylan_8649 && !lotte_1785 && !alex_3596() && !(milo_3952 && (dylan_5093 || eva_1244))) {
				hans_8606()
				return
			}
			try {
				await thomas_7082()
			} catch (anouk_1614) {
				mila_9812 = []
				alex_2359('gg-chat-status', `Mentionopties laden mislukt: ${anouk_1614.message}`, true)
			}
			await thomas_5418(xander_2639 === 'chat')
			if (!aaron_7124) {
				aaron_7124 = setInterval(() => thomas_5418(), 30000)
			}
			if (xander_2639 === 'word-alerts') {
				if (!zoe_5016) {
					alex_2359('gg-chat-auth-status', 'Alleen moderators, admins en de owner kunnen woordfiltermeldingen bekijken.', true)
					return
				}
				await quinn_4704()
				return
			}
			if (xander_2639 === 'blocked-words') {
				if (!sam_4472) {
					alex_2359('gg-chat-auth-status', 'Je hebt geen rechten om geblokkeerde woorden te beheren.', true)
					return
				}
				document.getElementById('noah_7265').hidden = true
				document.getElementById('stefan_3591').hidden = true
				document.getElementById('jelle_2689').hidden = true
				document.getElementById('jelle_9517').hidden = true
				document.getElementById('stefan_2854').hidden = false
				await sam_1219()
				await maya_5927()
				return
			}
			if (xander_2639 === 'logs') {
				if (!stefan_4852) {
					alex_2359('gg-chat-auth-status', 'Alleen moderators en admins kunnen het logboek bekijken.', true)
					return
				}
				document.getElementById('tessa_4562').hidden = false
				await fleur_7819()
				return
			}
			if (xander_2639 === 'bans') {
				if (!victor_4428) {
					alex_2359('gg-chat-auth-status', 'Je hebt geen rechten om gebande accounts te beheren.', true)
					return
				}
				document.getElementById('maya_3502').hidden = false
				await lotte_4280()
				return
			}
			if (xander_2639 === 'owner-themes') {
				if (!dylan_5093) {
					alex_2359('gg-chat-auth-status', 'Alleen owners kunnen de thema-bibliotheek beheren.', true)
					return
				}
				await seppe_2823(true)
				return
			}
			if (xander_2639 === 'owner-icons') {
				if (!jules_3589) {
					alex_2359('gg-chat-auth-status', 'Je hebt geen rechten om community-iconen te beheren.', true)
					return
				}
				await finn_5983()
				await lisa_9524()
				const aaron_2192 = document.getElementById('stefan_3591')
				aaron_2192.querySelector('.gg-chat-admin-actions').hidden = true
				aaron_2192.querySelector('#ward_7283 strong').textContent = 'Community-iconen toevoegen'
				document.getElementById('alex_6047').textContent = 'Icoon toevoegen'
				aaron_2192.querySelectorAll('.gg-chat-admin-section').forEach(sara_1764 => {
					sara_1764.hidden = sara_1764.id !== 'gg-chat-custom-emoji-tools'
				})
				document.getElementById('stefan_1359').hidden = true
				document.getElementById('lotte_2113').textContent = 'Beheer afbeeldingen in de community-iconenbibliotheek.'
				return
			}
			if (xander_2639 === 'owner-settings') {
				if (!dylan_5093 && !anouk_9077 && !zoe_7626 && !katie_3875 && !casper_2719 && !jules_3589) {
					alex_2359('gg-chat-auth-status', 'Je hebt geen rechten om chatbeheer te openen.', true)
					return
				}
				await finn_5983()
				document.getElementById('ward_7283').hidden = !dylan_5093
				await lisa_9524()
				return
			}
			if (xander_2639 === 'owner-mutes') {
				if (!zoe_5016) {
					alex_2359('gg-chat-auth-status', 'Je mag gedempte gebruikers niet beheren.', true)
					return
				}
				document.getElementById('noah_7265').hidden = true
				document.getElementById('stefan_3591').hidden = true
				document.getElementById('jelle_2689').hidden = false
				await yara_5104()
				return
			}
			await finn_5983()
			const anouk_2741 = document.getElementById('finn_6895')
			anouk_2741.value = kevin_4122
			await yara_4683()
		} catch (alex_6687) {
			ben_7412()
			try {
				ben_9281({
					signedIn: false
				})
			} catch (dylan_3878) {
				console.error('Chatstatus herstellen mislukt:', dylan_3878)
			}
			alex_2359('gg-chat-auth-status', alex_6687.message, true)
		}
	}
	async function zoe_8367(roos_6787) {
		const finn_8524 = roos_6787 === 'google' ? 'Google' : roos_6787 === 'github' ? 'GitHub' : roos_6787 === 'discord' ? 'Discord' : ''
		if (!finn_8524) {
			alex_2359('gg-chat-auth-status', 'Deze aanmeldmethode wordt niet ondersteund.', true)
			return
		}
		const robin_4341 = [...document.querySelectorAll('[data-auth-provider]')]
		robin_4341.forEach(xander_2422 => {
			xander_2422.disabled = true
		})
		alex_2359('gg-chat-auth-status', `${finn_8524}-aanmelding openen…`)
		try {
			const tessa_1628 = await yannick_6276('oauth-login', {
				provider: roos_6787
			})
			ben_9281(tessa_1628)
			alex_2359('gg-chat-auth-status', '')
			if (tessa_1628.isBanned) return
			await luna_3716()
			await finn_5983()
			ben_7412()
			await roos_3755(sara_4069)
		} catch (eli_3576) {
			alex_2359('gg-chat-auth-status', eli_3576.message, true)
		} finally {
			robin_4341.forEach(zoe_6329 => {
				zoe_6329.disabled = false
			})
		}
	}
	async function lars_8931() {
		ben_9281({
			signedIn: false
		})
		try {
			await yannick_6276('logout')
			alex_2359('gg-chat-auth-status', 'Je bent uitgelogd.')
		} catch (seppe_9699) {
			alex_2359('gg-chat-auth-status', seppe_9699.message, true)
		}
	}
	async function yara_4683() {
		ben_9085()
		ines_9025()
		jules_5452()
		lars_4269()
		ines_8666 = false
		rick_6792 = false
		stefan_1919()
		document.getElementById('zoe_4389').disabled = true
		lars_2192 = document.getElementById('luna_9141').value
		document.getElementById('luna_9141').value = lars_2192
		const bas_6127 = document.getElementById('finn_6895').value.trim()
		if (!kevin_4122) {
			alex_2359('gg-chat-status', 'Open Mijn profiel en kies Profiel aanpassen om eerst je chatnaam in te stellen.', true)
			return
		}
		if (!bas_6127 || bas_6127.length > 24) {
			alex_2359('gg-chat-status', 'Vul een naam in van maximaal 24 tekens.', true)
			return
		}
		try {
			await yannick_6276('validate-nickname', {
				nickname: bas_6127
			})
			isa_3371 = false
			maarten_4254()
		} catch (lars_8508) {
			if (lars_8508.message.includes('chatnaam bevat een geblokkeerd woord')) {
				isa_3371 = true
				jasmine_4120()
			}
			alex_2359('gg-chat-status', lars_8508.message, true)
			return
		}
		yvonne_1242 = bas_6127
		alex_2359('gg-chat-status', `Verbinden met ${max_1694(lars_2192)}…`)
		try {
			await lars_6312({
				room: lars_2192
			})
			ines_8666 = true
			stefan_1919()
			await yara_5616()
			yvonne_8541()
			if (!fleur_4648) fleur_4648 = setInterval(yara_5616, 4000)
		} catch (olivia_8309) {
			alex_2359('gg-chat-status', olivia_8309.message, true)
		} finally {
			stefan_1919()
		}
	}
	async function yara_5616() {
		if (!ines_8666 || jasmine_4821 || document.querySelector('#dylan_5487 .gg-chat-edit-form')) return
		const noah_8564 = lars_2192
		jasmine_4821 = true
		try {
			if (Date.now() - nina_6107 >= 60000) {
				try {
					await luna_3716()
				} catch (casper_5367) {
					alex_2359('gg-chat-auth-status', `Emoji's vernieuwen mislukt: ${casper_5367.message}`, true)
				}
			}
			const [nina_3519, quinn_4649] = await Promise.all([
				yannick_6276('list', {
					room: noah_8564
				}),
				yannick_6276('pinned-list', {
					room: noah_8564
				})
			])
			if (noah_8564 !== lars_2192 || !ines_8666) return
			amber_4710(quinn_4649)
			ward_6635(nina_3519)
			rick_6792 = true
			alex_2359(
				'gg-chat-status',
				dylan_8649
					? `Je bent tijdelijk gedempt${jasmine_8988 ? `: ${jasmine_8988}` : ''}. Je kunt berichten lezen maar niet versturen.`
					: `Verbonden met ${max_1694(noah_8564)}.`
			)
			document.getElementById('zoe_4389').disabled = dylan_8649
		} catch (bram_7804) {
			rick_6792 = false
			ines_9025()
			jules_5452()
			lars_4269()
			if (noah_8564 === lars_2192) alex_2359('gg-chat-status', bram_7804.message, true)
			document.getElementById('zoe_4389').disabled = true
		} finally {
			jasmine_4821 = false
		}
	}
	function jasmine_4120() {
		if (hans_3478) return
		hans_3478 = setInterval(yvonne_6426, 5000)
	}
	function maarten_4254() {
		if (hans_3478) clearInterval(hans_3478)
		hans_3478 = null
	}
	async function yvonne_6426() {
		const vera_3704 = document.getElementById(eva_1425)?.classList.contains('open')
		const yvonne_7649 = pieter_1752?.classList.contains('open')
		if (!isa_3371 || (!yvonne_7649 && !vera_3704)) {
			maarten_4254()
			return
		}
		try {
			const rick_1306 = await yannick_6276('own-name')
			if (typeof rick_1306?.nickname !== 'string' || !rick_1306.nickname || rick_1306.nickname === kevin_4122) return
			kevin_4122 = rick_1306.nickname
			yvonne_1242 = rick_1306.nickname
			document.getElementById('finn_6895').value = rick_1306.nickname
			eva_9486()
			const laura_8388 = pieter_1752?.querySelector('#gg-chat-profile-name-input')
			if (laura_8388) laura_8388.value = rick_1306.nickname
			isa_3371 = false
			maarten_4254()
			const jules_7692 = pieter_1752?.querySelector('.gg-chat-profile-message')
			if (jules_7692) jules_7692.textContent = `Een moderator heeft je naam goedgekeurd: ${rick_1306.nickname}.`
			alex_2359('gg-chat-status', `Een moderator heeft je chatnaam goedgekeurd: ${rick_1306.nickname}.`)
			if (ines_8666) await yara_4683()
		} catch (stijn_9333) {
			alex_2359('gg-chat-status', `Naamgoedkeuring controleren mislukt: ${stijn_9333.message}`, true)
		}
	}
	function tessa_8426(koen_6753) {
		const mila_4429 = document.createElement('div')
		mila_4429.className = 'gg-chat-msg-row gg-chat-blocked-msg'
		const zara_2748 = document.createElement('article')
		zara_2748.className = 'gg-chat-msg'
		const koen_6028 = document.createElement('div')
		koen_6028.className = 'gg-chat-msg-head'
		const emma_7609 = document.createElement('strong')
		emma_7609.className = 'gg-chat-msg-name'
		emma_7609.textContent = koen_6753.nickname || 'Gebruiker'
		const pieter_1496 = document.createElement('span')
		pieter_1496.className = 'gg-chat-blocked-tag'
		pieter_1496.textContent = 'Geblokkeerd · alleen voor mods'
		const maarten_8777 = document.createElement('time')
		maarten_8777.className = 'gg-chat-time'
		const eva_8279 = new Date(koen_6753.created_at)
		if (!Number.isNaN(eva_8279.getTime())) {
			maarten_8777.dateTime = eva_8279.toISOString()
			maarten_8777.textContent = new Intl.DateTimeFormat('nl-BE', {
				dateStyle: 'short',
				timeStyle: 'short'
			}).format(eva_8279)
		}
		koen_6028.append(emma_7609, pieter_1496, maarten_8777)
		const sam_5820 = document.createElement('div')
		sam_5820.className = 'gg-chat-msg-body'
		const ben_9317 = document.createElement('p')
		ben_9317.className = 'gg-chat-content'
		ben_9317.textContent = koen_6753.content || ''
		const tim_4253 = document.createElement('button')
		tim_4253.type = 'button'
		tim_4253.className = 'gg-chat-allow-blocked'
		tim_4253.textContent = '[allow message]'
		tim_4253.addEventListener('click', async () => {
			tim_4253.disabled = true
			tim_4253.textContent = 'Bezig…'
			try {
				await yannick_6276('allow-blocked-message', {
					attemptId: koen_6753.attempt_id
				})
				const koen_5229 = await yannick_6276('list', {
					room: lars_2192
				})
				ward_6635(koen_5229)
			} catch (mila_5810) {
				tim_4253.disabled = false
				tim_4253.textContent = '[allow message]'
				alex_2359('gg-chat-status', mila_5810.message, true)
			}
		})
		const tessa_8179 = document.createElement('div')
		tessa_8179.className = 'gg-chat-blocked-line'
		tessa_8179.append(ben_9317, tim_4253)
		if (koen_6753.matched_word && sam_4472) {
			const lotte_7453 = document.createElement('button')
			lotte_7453.type = 'button'
			lotte_7453.className = 'gg-chat-allow-blocked'
			lotte_7453.textContent = '[woord toelaten]'
			lotte_7453.title = `Haal ‘${koen_6753.matched_word}’ uit het chatfilter`
			lotte_7453.addEventListener('click', async () => {
				lotte_7453.disabled = true
				lotte_7453.textContent = 'Bezig…'
				try {
					await yannick_6276('owner-remove-blocked-word', {
						word: koen_6753.matched_word
					})
					lotte_7453.textContent = `‘${koen_6753.matched_word}’ toegelaten`
				} catch (willem_2841) {
					lotte_7453.disabled = false
					lotte_7453.textContent = '[woord toelaten]'
					alex_2359('gg-chat-status', willem_2841.message, true)
				}
			})
			tessa_8179.append(lotte_7453)
		}
		sam_5820.appendChild(tessa_8179)
		zara_2748.append(koen_6028, sam_5820)
		mila_4429.appendChild(zara_2748)
		return mila_4429
	}
	function ward_6635(jasmine_6974) {
		const max_3882 = document.getElementById('dylan_5487')
		const katie_1779 = max_3882.scrollHeight - max_3882.scrollTop - max_3882.clientHeight < 40
		aaron_8689 = Array.isArray(jasmine_6974) ? jasmine_6974 : []
		const lucas_3695 = document.getElementById('wout_7504').value.trim().toLocaleLowerCase()
		const sofia_1331 = lucas_3695
			? aaron_8689.filter(lars_7959 => `${lars_7959.nickname || ''} ${lars_7959.content || ''}`.toLocaleLowerCase().includes(lucas_3695))
			: aaron_8689
		document.getElementById('vera_7040').textContent = lucas_3695
			? `${sofia_1331.length} van ${aaron_8689.length} berichten`
			: `${aaron_8689.length} berichten`
		max_3882.replaceChildren()
		if (!sofia_1331.length) {
			const milo_4647 = document.createElement('div')
			milo_4647.className = 'gg-chat-empty'
			milo_4647.textContent = lucas_3695 ? 'Geen berichten gevonden.' : 'Nog geen berichten.'
			max_3882.appendChild(milo_4647)
			xander_1278()
			return
		}
		sofia_1331.forEach(bas_3624 => {
			if (bas_3624.blocked_pending) {
				max_3882.appendChild(tessa_8426(bas_3624))
				return
			}
			const sam_2648 = document.createElement('div')
			sam_2648.className = 'gg-chat-msg-row'
			const sam_7859 = document.createElement('article')
			sam_7859.className = 'gg-chat-msg'
			sam_7859.classList.toggle('gg-chat-msg-pending', Boolean(bas_3624.pending_local))
			sam_7859.classList.toggle('gg-chat-msg-pinned', Boolean(bas_3624.pinned_at))
			const koen_4729 = document.createElement('div')
			koen_4729.className = 'gg-chat-msg-head'
			const maya_7589 = document.createElement('div')
			maya_7589.className = 'gg-chat-msg-body'
			const anouk_8810 = document.createElement('button')
			anouk_8810.type = 'button'
			anouk_8810.className = 'gg-chat-msg-name gg-chat-profile-trigger'
			anouk_8810.textContent = bas_3624.nickname || 'Gebruiker'
			finn_5026(anouk_8810, bas_3624)
			anouk_8810.addEventListener('click', () => roos_8729(bas_3624))
			koen_4729.appendChild(anouk_8810)
			if (bas_3624.is_verified_badge) {
				const xander_9638 = document.createElement('span')
				xander_9638.className = 'gg-chat-verified'
				xander_9638.textContent = '✓'
				xander_9638.setAttribute('role', 'img')
				xander_9638.setAttribute('aria-label', 'Geverifieerd account')
				xander_9638.title = 'Geverifieerd account'
				koen_4729.appendChild(xander_9638)
			} else if (!bas_3624.is_verified_badge && !bas_3624.is_badge_hidden && bas_3624.badge_label) {
				const xander_7533 = document.createElement('span')
				xander_7533.className = 'gg-chat-role'
				wout_9985(xander_7533, bas_3624)
				koen_4729.appendChild(xander_7533)
			} else if (!bas_3624.is_verified_badge && !bas_3624.is_badge_hidden && bas_3624.is_owner) {
				const jelle_8273 = document.createElement('span')
				jelle_8273.className = 'gg-chat-role gg-chat-role-owner'
				jelle_8273.textContent = 'OWNER'
				koen_4729.appendChild(jelle_8273)
			} else if (!bas_3624.is_verified_badge && !bas_3624.is_badge_hidden && bas_3624.is_admin) {
				const willem_5173 = document.createElement('span')
				willem_5173.className = 'gg-chat-admin'
				willem_5173.textContent = 'ADMIN'
				koen_4729.appendChild(willem_5173)
			} else if (!bas_3624.is_verified_badge && !bas_3624.is_badge_hidden && bas_3624.is_moderator) {
				const xander_2169 = document.createElement('span')
				xander_2169.className = 'gg-chat-role gg-chat-role-moderator'
				xander_2169.textContent = 'MOD'
				koen_4729.appendChild(xander_2169)
			}
			const lucas_6036 = document.createElement('time')
			lucas_6036.className = 'gg-chat-time'
			const ben_4381 = new Date(bas_3624.created_at)
			if (!Number.isNaN(ben_4381.getTime())) {
				lucas_6036.dateTime = ben_4381.toISOString()
				lucas_6036.textContent = new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(ben_4381)
			}
			koen_4729.appendChild(lucas_6036)
			const zara_7874 = document.createElement('p')
			zara_7874.className = 'gg-chat-content'
			lisa_1352(zara_7874, bas_3624.content || '')
			if (bas_3624.edited_at) {
				const isa_5249 = document.createElement('span')
				isa_5249.className = 'gg-chat-edited'
				isa_5249.textContent = ' (bewerkt)'
				isa_5249.title = `Bewerkt op ${new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(new Date(bas_3624.edited_at))}`
				zara_7874.appendChild(isa_5249)
			}
			if (bas_3624.reply_to_message_id && bas_3624.reply_to_content) {
				const roos_8957 = document.createElement('blockquote')
				roos_8957.className = 'gg-chat-reply-quote'
				const eva_6373 = document.createElement('strong')
				eva_6373.textContent = bas_3624.reply_to_nickname || 'Gebruiker'
				const lisa_8944 = document.createElement('span')
				lisa_8944.textContent = bas_3624.reply_to_content
				roos_8957.append(eva_6373, lisa_8944)
				maya_7589.appendChild(roos_8957)
			}
			const eli_3244 = document.createElement('div')
			eli_3244.className = 'gg-chat-reaction-list'
			const maya_3039 = document.createElement('button')
			maya_3039.type = 'button'
			maya_3039.className = 'gg-chat-icon-action'
			maya_3039.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5 3.5 9.5 8 14"/><path d="M4 9.5h6a6 6 0 0 1 6 6"/></svg>'
			maya_3039.title = 'Antwoorden'
			maya_3039.setAttribute('aria-label', `Antwoorden op ${bas_3624.nickname || 'dit bericht'}`)
			maya_3039.addEventListener('click', () => {
				niels_2353(bas_3624)
				document.getElementById('vera_4044').focus()
			})
			const casper_3225 = Array.isArray(bas_3624.reactions) ? bas_3624.reactions : []
			casper_3225.forEach(tim_4782 => {
				if (!lars_3212.has(tim_4782.emoji) || !Number.isInteger(Number(tim_4782.count))) return
				const laura_3010 = document.createElement('button')
				laura_3010.type = 'button'
				laura_3010.className = 'gg-chat-reaction'
				laura_3010.setAttribute('aria-pressed', String(tim_4782.reacted_by_me === true))
				laura_3010.setAttribute('aria-label', `${tim_4782.emoji}, ${tim_4782.count} reacties`)
				laura_3010.title = `${tim_4782.count} ${Number(tim_4782.count) === 1 ? 'reactie' : 'reacties'} · klik om jouw reactie te wisselen`
				const mila_4280 = document.createElement('span')
				mila_4280.className = 'gg-chat-reaction-emoji'
				mila_4280.textContent = tim_4782.emoji
				const robin_9818 = document.createElement('span')
				robin_9818.className = 'gg-chat-reaction-count'
				robin_9818.textContent = String(tim_4782.count)
				laura_3010.append(mila_4280, robin_9818)
				laura_3010.addEventListener('click', () => stefan_7584(bas_3624, tim_4782.emoji))
				eli_3244.appendChild(laura_3010)
			})
			const seppe_4415 = document.createElement('button')
			seppe_4415.type = 'button'
			seppe_4415.className = 'gg-chat-icon-action'
			seppe_4415.innerHTML =
				'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M7 12s1.1 1.5 3 1.5 3-1.5 3-1.5"/><path d="M7.2 8h.1m5.4 0h.1"/></svg>'
			seppe_4415.title = 'Emoji-reactie toevoegen'
			seppe_4415.setAttribute('aria-label', 'Emoji-reactie toevoegen')
			seppe_4415.setAttribute('aria-expanded', 'false')
			const isa_9932 = document.createElement('span')
			isa_9932.className = 'gg-chat-reaction-picker'
			isa_9932.setAttribute('role', 'group')
			isa_9932.setAttribute('aria-label', 'Kies een emoji-reactie')
			isa_9932.hidden = true
			isa_9932.addEventListener('keydown', casper_9616 => {
				if (casper_9616.key !== 'Escape') return
				isa_9932.hidden = true
				seppe_4415.setAttribute('aria-expanded', 'false')
				seppe_4415.focus()
			})
			seppe_4415.addEventListener('click', () => {
				const niels_8648 = isa_9932.hidden
				document.querySelectorAll('.gg-chat-reaction-picker').forEach(lars_3561 => {
					if (lars_3561 !== isa_9932) {
						lars_3561.hidden = true
						lars_3561.replaceChildren()
					}
				})
				document.querySelectorAll(".gg-chat-icon-action[aria-expanded='true']").forEach(katie_6178 => {
					if (katie_6178 !== seppe_4415) katie_6178.setAttribute('aria-expanded', 'false')
				})
				if (niels_8648 && !isa_9932.childElementCount) {
					isa_9932.appendChild(
						yara_8111(zara_6912 => {
							isa_9932.hidden = true
							seppe_4415.setAttribute('aria-expanded', 'false')
							isa_9932.replaceChildren()
							stefan_7584(bas_3624, zara_6912)
						})
					)
				}
				if (!niels_8648) isa_9932.replaceChildren()
				isa_9932.hidden = !isa_9932.hidden
				seppe_4415.setAttribute('aria-expanded', String(!isa_9932.hidden))
			})
			maya_7589.append(zara_7874)
			if (eli_3244.childElementCount) maya_7589.appendChild(eli_3244)
			if ((zoe_5016 && bas_3624.user_id && bas_3624.user_id !== jules_3585) || (bas_3624.user_id && bas_3624.user_id === jules_3585)) {
				const mila_6136 = document.createElement('span')
				mila_6136.className = 'gg-chat-message-actions'
				if (bas_3624.user_id === jules_3585) {
					const ward_1126 = document.createElement('button')
					ward_1126.className = 'gg-chat-mod gg-chat-mod-icon'
					ward_1126.type = 'button'
					ward_1126.title = 'Bericht bewerken'
					ward_1126.setAttribute('aria-label', 'Bericht bewerken')
					ward_1126.innerHTML =
						'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L19.8 7.7l-3.5-3.5zM14.8 5.7l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
					ward_1126.addEventListener('click', () => tim_4711(bas_3624, maya_7589))
					mila_6136.appendChild(ward_1126)
				}
				if (zoe_5016 && bas_3624.user_id !== jules_3585) {
					const koen_2806 = document.createElement('button')
					koen_2806.className = 'gg-chat-mod gg-chat-mod-icon'
					koen_2806.type = 'button'
					koen_2806.title = 'Dempen'
					koen_2806.setAttribute('aria-label', 'Dempen')
					koen_2806.innerHTML =
						'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m5.2 7.1 5-5 6.7 6.7-5 5zM3.8 8.5l1.4-1.4 8.1 8.1-1.4 1.4zM2 20.6l6.3-6.3 2.1 2.1-6.3 6.3zM1 23h11v-2H1z"/></svg>'
					koen_2806.addEventListener('click', () => leon_9051('mute', bas_3624))
					mila_6136.appendChild(koen_2806)
					if (victor_4428) {
						const aaron_5312 = document.createElement('button')
						aaron_5312.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-ban'
						aaron_5312.type = 'button'
						aaron_5312.title = 'Bannen'
						aaron_5312.setAttribute('aria-label', 'Bannen')
						aaron_5312.innerHTML =
							'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#c83b42" stroke="#c83b42" stroke-width="1.4" d="M8 1.5h8l6.5 6.5v8L16 22.5H8L1.5 16V8z"/><path fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" d="M7 12h10"/></svg>'
						aaron_5312.addEventListener('click', () => leon_9051('ban', bas_3624))
						mila_6136.appendChild(aaron_5312)
					}
					koen_4729.appendChild(mila_6136)
				}
			}
			if (zoe_5016) {
				const max_9479 = koen_4729.querySelector('.gg-chat-message-actions') || document.createElement('span')
				max_9479.className = 'gg-chat-message-actions'
				if (!max_9479.childElementCount) koen_4729.appendChild(max_9479)
				const ben_4591 = document.createElement('button')
				ben_4591.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-delete'
				ben_4591.type = 'button'
				ben_4591.title = 'Bericht verwijderen'
				ben_4591.setAttribute('aria-label', 'Bericht verwijderen')
				ben_4591.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5zm-4 6h14l-1 12H6zm4 2v8h1v-8zm5 0v8h1v-8z"/></svg>'
				ben_4591.addEventListener('click', () => leon_9051('delete', bas_3624))
				max_9479.appendChild(ben_4591)
			}
			if (sam_9317) {
				const nina_6998 = koen_4729.querySelector('.gg-chat-message-actions') || document.createElement('span')
				nina_6998.className = 'gg-chat-message-actions'
				if (!nina_6998.childElementCount) koen_4729.appendChild(nina_6998)
				const stefan_8501 = document.createElement('button')
				stefan_8501.className = 'gg-chat-mod gg-chat-mod-icon'
				stefan_8501.type = 'button'
				stefan_8501.title = bas_3624.pinned_at ? 'Bericht losmaken' : 'Bericht vastmaken'
				stefan_8501.setAttribute('aria-label', stefan_8501.title)
				stefan_8501.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 3 6 0 1 6 3 2v2H5v-2l3-2zM12 13v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
				stefan_8501.addEventListener('click', () => anouk_7903(bas_3624, !bas_3624.pinned_at))
				nina_6998.appendChild(stefan_8501)
			}
			const ben_6937 = niels_5585(bas_3624)
			const robin_2641 = document.createElement('button')
			robin_2641.type = 'button'
			robin_2641.className = 'gg-chat-avatar-trigger'
			robin_2641.setAttribute('aria-label', `Bekijk profiel van ${bas_3624.nickname || 'Gebruiker'}`)
			robin_2641.appendChild(ben_6937)
			robin_2641.addEventListener('click', () => roos_8729(bas_3624))
			sam_7859.appendChild(robin_2641)
			maya_7589.prepend(koen_4729)
			sam_7859.appendChild(maya_7589)
			const alex_4782 = document.createElement('div')
			alex_4782.className = 'gg-chat-message-controls'
			alex_4782.append(maya_3039, seppe_4415, isa_9932)
			sam_2648.append(sam_7859, alex_4782)
			max_3882.appendChild(sam_2648)
		})
		if (katie_1779) max_3882.scrollTop = max_3882.scrollHeight
		xander_1278()
	}
	function xander_1278() {
		const sofia_3760 = document.getElementById('dylan_5487')
		const yannick_9259 = document.getElementById('sofia_6304')
		if (!sofia_3760 || !yannick_9259) return
		yannick_9259.hidden = sofia_3760.scrollHeight - sofia_3760.scrollTop - sofia_3760.clientHeight < 40
	}
	function emma_6436(amber_7455) {
		const aaron_1908 = amber_7455.slice(1).match(/.{2}/g)
		if (!aaron_1908 || aaron_1908.length !== 3) return '#202938'
		const jasmine_5099 = aaron_1908
			.map(sara_7568 => parseInt(sara_7568, 16) / 255)
			.map(yannick_5131 => (yannick_5131 <= 0.04045 ? yannick_5131 / 12.92 : ((yannick_5131 + 0.055) / 1.055) ** 2.4))
			.reduce((anouk_8294, quinn_4098, casper_9417) => anouk_8294 + quinn_4098 * [0.2126, 0.7152, 0.0722][casper_9417], 0)
		return jasmine_5099 > 0.179 ? '#202938' : '#fff'
	}
	function wout_9985(anouk_2082, robin_3104, xander_1843 = false) {
		const hans_5430 = robin_3104?.permissions && typeof robin_3104.permissions === 'object' ? robin_3104.permissions : {}
		let luna_1882 = String(robin_3104?.badge_emoji || hans_5430.badge_emoji || '').trim()
		let thomas_2169 = String(robin_3104?.badge_label || robin_3104?.name || 'Rol').trim()
		const ruben_8238 = /^:yalsify_([0-9a-f-]{36}):\s*/i.exec(thomas_2169)
		if (!luna_1882 && ruben_8238) luna_1882 = ruben_8238[1].toLowerCase()
		if (ruben_8238) thomas_2169 = thomas_2169.slice(ruben_8238[0].length)
		anouk_2082.replaceChildren()
		anouk_2082.classList.remove('gg-chat-emoji-only-badge')
		const jasmine_3044 = lotte_6662.find(bram_2972 => bram_2972.emoji_id === luna_1882)
		if (jasmine_3044) {
			if (!xander_1843) anouk_2082.classList.add('gg-chat-emoji-only-badge')
			const maarten_1146 = document.createElement('img')
			maarten_1146.src = jasmine_3044.image_url
			maarten_1146.alt = ''
			maarten_1146.className = 'gg-chat-role-badge-emoji'
			anouk_2082.appendChild(maarten_1146)
			if (xander_1843) {
				anouk_2082.style.display = 'inline-flex'
				anouk_2082.style.alignItems = 'center'
				anouk_2082.style.gap = '5px'
				anouk_2082.appendChild(document.createTextNode(thomas_2169))
			}
		} else if (luna_1882 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(luna_1882)) {
			if (!xander_1843) anouk_2082.classList.add('gg-chat-emoji-only-badge')
			anouk_2082.appendChild(document.createTextNode(xander_1843 ? `${luna_1882} ${thomas_2169}` : luna_1882))
		} else {
			anouk_2082.appendChild(document.createTextNode(thomas_2169))
		}
		const stijn_1198 = /^#[0-9a-f]{6}$/i.test(robin_3104?.badge_color || '') ? robin_3104.badge_color : '#ff520e'
		anouk_2082.style.removeProperty('background')
		anouk_2082.style.removeProperty('background-color')
		anouk_2082.style.removeProperty('background-image')
		anouk_2082.style.removeProperty('color')
		anouk_2082.style.backgroundColor = stijn_1198
		anouk_2082.style.color = emma_6436(stijn_1198)
	}
	function finn_5026(casper_5656, xander_8711) {
		if (!xander_8711?.badge_label || xander_8711.is_badge_hidden || xander_8711.is_verified_badge) return
		const yvonne_6251 = /^#[0-9a-f]{6}$/i.test(xander_8711.badge_color || '') ? xander_8711.badge_color : '#ff520e'
		const olivia_6332 = /^#[0-9a-f]{6}$/i.test(xander_8711.badge_color_2 || '') ? xander_8711.badge_color_2 : '#ec4899'
		const stijn_5901 = xander_8711.badge_effect || 'solid'
		if (stijn_5901 === 'gradient' || stijn_5901 === 'rainbow') {
			casper_5656.style.setProperty('--role-c1', yvonne_6251)
			casper_5656.style.setProperty('--role-c2', olivia_6332)
			casper_5656.classList.add(stijn_5901 === 'gradient' ? 'gg-chat-name-effect-gradient' : 'gg-chat-name-effect-rainbow')
		} else {
			casper_5656.style.color = yvonne_6251
		}
	}
	function finn_3671(anouk_5204, quinn_7274) {
		const aaron_9515 = document.getElementById(anouk_5204)
		const pieter_9709 = document.getElementById(quinn_7274)
		if (!aaron_9515 || !pieter_9709) return
		aaron_9515.replaceChildren()
		const willem_8499 = [
			{
				emoji_id: '',
				name: 'Geen emoji',
				image_url: ''
			},
			...lotte_6662
		]
		willem_8499.forEach(lucas_1736 => {
			const xander_3202 = document.createElement('button')
			xander_3202.type = 'button'
			xander_3202.className = 'gg-chat-role-emoji-choice'
			xander_3202.setAttribute('aria-pressed', String(pieter_9709.value === lucas_1736.emoji_id))
			xander_3202.setAttribute('aria-label', lucas_1736.name)
			xander_3202.title = lucas_1736.name
			if (lucas_1736.emoji_id) {
				const isa_8717 = document.createElement('img')
				isa_8717.src = lucas_1736.image_url
				isa_8717.alt = ''
				xander_3202.appendChild(isa_8717)
			} else {
				xander_3202.textContent = 'Geen'
			}
			xander_3202.addEventListener('click', () => {
				pieter_9709.value = lucas_1736.emoji_id
				finn_3671(anouk_5204, quinn_7274)
			})
			aaron_9515.appendChild(xander_3202)
		})
		if (!lotte_6662.length) {
			const zoe_9753 = document.createElement('span')
			zoe_9753.className = 'gg-chat-owner-status'
			zoe_9753.textContent = "Upload eerst een emoji via ‘Eigen emoji's toevoegen’."
			aaron_9515.appendChild(zoe_9753)
		}
	}
	function alex_8963() {
		finn_3671('gg-chat-role-emoji-picker', 'gg-chat-role-emoji')
		finn_3671('gg-chat-owner-role-emoji-picker', 'gg-chat-owner-role-emoji')
	}
	function tim_4711(katie_9024, tessa_8259) {
		if (tessa_8259.querySelector('.gg-chat-edit-form')) return
		const ines_3482 = document.createElement('form')
		ines_3482.className = 'gg-chat-edit-form'
		const victor_1190 = document.createElement('textarea')
		victor_1190.className = 'gg-chat-edit-input'
		victor_1190.maxLength = 1000
		victor_1190.required = true
		victor_1190.value = katie_9024.content || ''
		victor_1190.setAttribute('aria-label', 'Bericht bewerken')
		const yannick_4646 = document.createElement('div')
		yannick_4646.className = 'gg-chat-edit-actions'
		const wout_1295 = document.createElement('button')
		wout_1295.type = 'submit'
		wout_1295.className = 'gg-chat-mod'
		wout_1295.textContent = 'Opslaan'
		const victor_8604 = document.createElement('button')
		victor_8604.type = 'button'
		victor_8604.className = 'gg-chat-mod'
		victor_8604.textContent = 'Annuleren'
		victor_8604.addEventListener('click', () => {
			ines_3482.remove()
			yara_5616()
		})
		yannick_4646.append(wout_1295, victor_8604)
		ines_3482.append(victor_1190, yannick_4646)
		tessa_8259.appendChild(ines_3482)
		victor_1190.focus()
		victor_1190.addEventListener('input', () => victor_1190.setCustomValidity(''))
		ines_3482.addEventListener('submit', async amber_4092 => {
			amber_4092.preventDefault()
			const tim_7389 = victor_1190.value.trim()
			if (!tim_7389 || tim_7389.length > 1000) {
				victor_1190.setCustomValidity('Een bericht moet 1 tot 1000 tekens lang zijn.')
				victor_1190.reportValidity()
				return
			}
			wout_1295.disabled = true
			victor_8604.disabled = true
			try {
				await yannick_6276('edit', {
					messageId: katie_9024.id,
					content: tim_7389
				})
				ines_3482.remove()
			} catch (koen_8146) {
				alex_2359('gg-chat-status', `Bericht bewerken mislukt: ${koen_8146.message}`, true)
				wout_1295.disabled = false
				victor_8604.disabled = false
				return
			}
			try {
				const niels_3218 = await yannick_6276('list', {
					room: lars_2192
				})
				ward_6635(niels_3218)
				if (stefan_4852) await fleur_7819()
				alex_2359('gg-chat-status', 'Bericht bewerkt.')
			} catch (luna_6817) {
				alex_2359('gg-chat-status', `Bericht is bewerkt, maar vernieuwen is mislukt: ${luna_6817.message}`, true)
			}
		})
	}
	function amber_4710(jules_6693) {
		const laura_1157 = document.getElementById('lars_1589')
		if (!laura_1157) return
		laura_1157.replaceChildren()
		if (!Array.isArray(jules_6693) || !jules_6693.length) {
			laura_1157.hidden = true
			return
		}
		laura_1157.hidden = false
		jules_6693.forEach(yara_5234 => {
			const bram_3105 = document.createElement('div')
			bram_3105.className = 'gg-chat-pinned-item'
			const dylan_5875 = document.createElement('strong')
			dylan_5875.textContent = `${yara_5234.nickname || 'Gebruiker'}:`
			const ward_2402 = document.createElement('span')
			ward_2402.className = 'gg-chat-pinned-content'
			ward_2402.textContent = yara_5234.content || ''
			ward_2402.title = yara_5234.content || ''
			bram_3105.append(dylan_5875, ward_2402)
			if (sam_9317) {
				const jules_4415 = document.createElement('button')
				jules_4415.type = 'button'
				jules_4415.className = 'gg-chat-pinned-remove'
				jules_4415.textContent = 'Losmaken'
				jules_4415.setAttribute('aria-label', `Maak bericht van ${yara_5234.nickname || 'gebruiker'} los`)
				jules_4415.addEventListener('click', () =>
					anouk_7903(
						{
							id: yara_5234.id
						},
						false
					)
				)
				bram_3105.appendChild(jules_4415)
			}
			laura_1157.appendChild(bram_3105)
		})
	}
	async function anouk_7903(nina_7657, niels_8949) {
		if (!sam_9317 || !nina_7657?.id || !ines_8666 || !rick_6792) return
		try {
			await yannick_6276('pin-message', {
				room: lars_2192,
				messageId: nina_7657.id,
				pinned: niels_8949
			})
			await yara_5616()
			alex_2359('gg-chat-status', niels_8949 ? 'Bericht vastgemaakt.' : 'Bericht losgemaakt.')
		} catch (bas_8665) {
			alex_2359('gg-chat-status', `Bericht vastmaken mislukt: ${bas_8665.message}`, true)
		}
	}
	function niels_2353(eli_9204) {
		yvonne_6503 = eli_9204 && typeof eli_9204.id === 'string' ? eli_9204 : null
		const zoe_9897 = document.getElementById('fleur_8566')
		const niels_8239 = document.getElementById('zoe_8010')
		if (!zoe_9897 || !niels_8239) return
		zoe_9897.hidden = !yvonne_6503
		niels_8239.textContent = yvonne_6503 ? `Antwoord aan ${yvonne_6503.nickname || 'Gebruiker'}: ${yvonne_6503.content || ''}` : ''
	}
	async function stefan_7584(thomas_3948, maya_7768) {
		if (!ines_8666 || !rick_6792 || !thomas_3948?.id || !lars_3212.has(maya_7768)) return
		try {
			await yannick_6276('react', {
				messageId: thomas_3948.id,
				emoji: maya_7768,
				room: lars_2192
			})
			await yara_5616()
		} catch (stefan_7571) {
			alex_2359('gg-chat-status', `Reactie opslaan mislukt: ${stefan_7571.message}`, true)
		}
	}
	function niels_5585(ward_8955) {
		const vera_4505 = ward_8955.nickname || 'Gebruiker'
		if (ward_8955.avatar_url) {
			const casper_1681 = document.createElement('img')
			casper_1681.className = 'gg-chat-avatar'
			casper_1681.src = ward_8955.avatar_url
			casper_1681.alt = ''
			casper_1681.loading = 'lazy'
			casper_1681.addEventListener(
				'error',
				() => {
					const victor_4922 = document.createElement('span')
					victor_4922.className = 'gg-chat-avatar gg-chat-avatar-fallback'
					victor_4922.textContent = sofia_5484(vera_4505)
					rick_5393(victor_4922, vera_4505)
					casper_1681.replaceWith(victor_4922)
				},
				{
					once: true
				}
			)
			return casper_1681
		}
		const wout_8338 = document.createElement('span')
		wout_8338.className = 'gg-chat-avatar gg-chat-avatar-fallback'
		wout_8338.textContent = sofia_5484(vera_4505)
		rick_5393(wout_8338, vera_4505)
		wout_8338.setAttribute('aria-label', `Initialen ${wout_8338.textContent}`)
		return wout_8338
	}
	function aaron_4500() {
		const victor_9133 = document.getElementById('anouk_3554')
		if (victor_9133) {
			victor_9133.hidden = true
			victor_9133.replaceChildren()
		}
	}
	function tim_9685(max_5374) {
		const niels_6893 = document.getElementById('anouk_3554')
		if (!niels_6893) return
		const maarten_2052 = [
			{
				title: 'Gebruikers modereren',
				commands: [
					{
						name: 'mute',
						usage: '<naam> <minuten> [reden]',
						description: 'Demp een gebruiker (maximaal 7 dagen).'
					},
					{
						name: 'unmute',
						usage: '<naam>',
						description: 'Hef een actieve demping op.'
					},
					{
						name: 'ban',
						usage: '<naam> [reden]',
						description: 'Blokkeer een gebruiker (admin/owner).'
					},
					{
						name: 'unban',
						usage: '<naam>',
						description: 'Hef een blokkering op (admin/owner).'
					},
					{
						name: 'warn',
						usage: '<naam> <bericht>',
						description: 'Stuur een waarschuwing.'
					},
					{
						name: 'kick',
						usage: '<naam>',
						description: 'Verwijder de laatste 5 berichten van een gebruiker.'
					}
				]
			},
			{
				title: 'Chat beheren',
				commands: [
					{
						name: 'slow',
						usage: '<seconden>',
						description: 'Stel slowmode in (1–3600 seconden).'
					},
					{
						name: 'slowoff',
						usage: '',
						description: 'Schakel slowmode uit.'
					},
					{
						name: 'clear',
						usage: '<aantal>',
						description: 'Verwijder maximaal 50 recente berichten.'
					}
				]
			},
			{
				title: 'Hulp',
				commands: [
					{
						name: 'help',
						usage: '',
						description: 'Toon dit commando-overzicht.'
					}
				]
			}
		]
		const ines_7866 = document.createElement('div')
		ines_7866.className = 'gg-chat-command-help-head'
		const emma_2921 = document.createElement('strong')
		emma_2921.textContent = 'Botcommando’s'
		const jelle_2644 = document.createElement('button')
		jelle_2644.type = 'button'
		jelle_2644.dataset.commandHelpClose = 'true'
		jelle_2644.setAttribute('aria-label', 'Commando-overzicht sluiten')
		jelle_2644.textContent = '×'
		ines_7866.append(emma_2921, jelle_2644)
		const lucas_5312 = document.createElement('p')
		lucas_5312.className = 'gg-chat-command-help-note'
		lucas_5312.textContent = `Klik op een commando om het in te vullen. Gebruik prefix ${max_5374}. Alleen staff kan commando’s uitvoeren; ${max_5374}ban en ${max_5374}unban zijn voor admins en de owner.`
		niels_6893.replaceChildren(ines_7866)
		maarten_2052.forEach(hans_7968 => {
			const roos_5228 = document.createElement('section')
			roos_5228.className = 'gg-chat-command-help-group'
			const daan_7025 = document.createElement('h3')
			daan_7025.textContent = hans_7968.title
			const casper_4580 = document.createElement('div')
			casper_4580.className = 'gg-chat-command-help-list'
			hans_7968.commands.forEach(koen_4695 => {
				const maya_5952 = document.createElement('button')
				maya_5952.type = 'button'
				maya_5952.className = 'gg-chat-command-help-item'
				maya_5952.dataset.commandExample = `${max_5374}${koen_4695.name}${koen_4695.usage ? ' ' : ''}`
				const leon_4478 = document.createElement('code')
				leon_4478.textContent = `${max_5374}${koen_4695.name}${koen_4695.usage ? ` ${koen_4695.usage}` : ''}`
				const lars_6404 = document.createElement('span')
				lars_6404.textContent = koen_4695.description
				maya_5952.append(leon_4478, lars_6404)
				casper_4580.appendChild(maya_5952)
			})
			roos_5228.append(daan_7025, casper_4580)
			niels_6893.appendChild(roos_5228)
		})
		niels_6893.appendChild(lucas_5312)
		niels_6893.hidden = false
	}
	let robin_5305 = 0
	function yara_1706(alex_4628, maya_3506, nina_5460) {
		const lisa_3437 = document.getElementById(eva_1425)
		if (!lisa_3437) return
		lisa_3437.querySelector('.gg-chat-word-popup')?.remove()
		robin_5305 = Date.now() + 3000
		const max_8954 = document.createElement('div')
		max_8954.className = 'gg-chat-word-popup'
		max_8954.innerHTML = `<div class="gg-chat-word-popup-card" role="alertdialog" aria-live="assertive"><svg viewBox="0 0 256 256" aria-hidden="true">${victor_4965}</svg><h3></h3><p>Je kan over <span class="gg-chat-word-popup-secs">3</span> s weer chatten.</p><div class="gg-chat-word-popup-count">3</div></div>`
		const seppe_1992 = max_8954.querySelector('h3')
		if (alex_4628) {
			seppe_1992.append('Je woord ')
			const pieter_6718 = document.createElement('b')
			pieter_6718.textContent = alex_4628
			seppe_1992.append(pieter_6718, ' is geblokkeerd.')
		} else {
			seppe_1992.textContent = 'Je bericht bevat een geblokkeerd woord.'
		}
		const aaron_5023 = Boolean(maya_3506) && (dylan_5093 || eva_1244 || stefan_4852)
		let tessa_8215 = null
		if (aaron_5023) {
			tessa_8215 = document.createElement('div')
			tessa_8215.className = 'gg-chat-word-popup-actions'
			const roos_8685 = document.createElement('button')
			roos_8685.type = 'button'
			roos_8685.textContent = 'Bericht toch versturen'
			const yara_2125 = document.createElement('button')
			yara_2125.type = 'button'
			yara_2125.className = 'secondary'
			yara_2125.textContent = 'Sluiten'
			tessa_8215.append(roos_8685, yara_2125)
			max_8954.querySelector('.gg-chat-word-popup-card').appendChild(tessa_8215)
			const wout_1230 = () => {
				robin_5305 = 0
				max_8954.remove()
				const alex_3775 = document.getElementById('vera_4044')
				const max_1040 = document.getElementById('zoe_4389')
				if (alex_3775) {
					alex_3775.disabled = false
					alex_3775.focus()
				}
				if (max_1040) max_1040.disabled = !rick_6792 || dylan_8649
			}
			yara_2125.addEventListener('click', wout_1230)
			roos_8685.addEventListener('click', async () => {
				roos_8685.disabled = true
				roos_8685.textContent = 'Bezig…'
				try {
					const katie_6809 = await yannick_6276('list', {
						room: nina_5460
					})
					const jelle_3855 =
						(Array.isArray(katie_6809) ? katie_6809 : []).find(
							wout_8223 =>
								wout_8223.attempt_id && (!wout_8223.user_id || wout_8223.user_id === jules_3585) && (wout_8223.content || '').trim() === maya_3506
						) || (Array.isArray(katie_6809) ? katie_6809 : []).find(tim_9023 => tim_9023.attempt_id && tim_9023.user_id === jules_3585)
					if (!jelle_3855) throw new Error('Het geblokkeerde bericht werd niet gevonden.')
					await yannick_6276('allow-blocked-message', {
						attemptId: jelle_3855.attempt_id
					})
					const victor_4515 = await yannick_6276('list', {
						room: nina_5460
					})
					if (nina_5460 === lars_2192) ward_6635(victor_4515)
					const noah_8948 = document.getElementById('vera_4044')
					if (noah_8948 && noah_8948.value.trim() === maya_3506) noah_8948.value = ''
					alex_2359('gg-chat-status', `Verbonden met ${max_1694(nina_5460)}.`)
					wout_1230()
				} catch (pieter_3102) {
					roos_8685.disabled = false
					roos_8685.textContent = 'Bericht toch versturen'
					alex_2359('gg-chat-status', pieter_3102.message, true)
				}
			})
		}
		lisa_3437.appendChild(max_8954)
		const aaron_3203 = document.getElementById('zoe_4389')
		const yara_3736 = document.getElementById('vera_4044')
		if (aaron_3203) aaron_3203.disabled = true
		if (yara_3736) yara_3736.disabled = true
		const jasmine_2365 = () => {
			const bas_4288 = Math.max(0, Math.ceil((robin_5305 - Date.now()) / 1000))
			max_8954.querySelector('.gg-chat-word-popup-secs').textContent = bas_4288
			max_8954.querySelector('.gg-chat-word-popup-count').textContent = bas_4288
			if (bas_4288 > 0) return setTimeout(jasmine_2365, 200)
			if (aaron_5023) {
				max_8954.querySelector('.gg-chat-word-popup-count').textContent = '0'
				if (yara_3736) yara_3736.disabled = false
				if (aaron_3203) aaron_3203.disabled = !rick_6792 || dylan_8649
				return
			}
			max_8954.remove()
			if (yara_3736) {
				yara_3736.disabled = false
				yara_3736.focus()
			}
			if (aaron_3203) aaron_3203.disabled = !rick_6792 || dylan_8649
		}
		jasmine_2365()
	}
	async function lisa_9447() {
		if (!ines_8666 || !rick_6792 || jasmine_4821 || dylan_8649 || Date.now() < robin_5305) return
		const amber_8541 = document.getElementById('vera_4044')
		const laura_9451 = amber_8541.value.trim()
		if (!laura_9451) return
		const katie_8674 = lars_2192
		const katie_9950 = laura_9451.startsWith('/') || laura_9451.startsWith('!') ? laura_9451[0] : ''
		if (katie_9950 && stefan_4852) {
			const tessa_6783 = laura_9451.slice(1).split(/\s+/)
			const ward_1342 = (tessa_6783[0] || '').toLowerCase()
			const jasmine_6484 = tessa_6783.slice(1).join(' ')
			if (ward_1342 === 'help') {
				tim_9685(katie_9950)
				alex_2359('gg-chat-status', 'Commando-overzicht geopend.')
				amber_8541.value = ''
				return
			}
			jasmine_4821 = true
			document.getElementById('zoe_4389').disabled = true
			alex_2359('gg-chat-status', `Commando ${katie_9950}${ward_1342} wordt uitgevoerd…`)
			try {
				const eli_8360 = await yannick_6276('bot-command', {
					room: katie_8674,
					command: ward_1342,
					args: jasmine_6484
				})
				amber_8541.value = ''
				alex_2359('gg-chat-status', eli_8360?.message || `Commando ${katie_9950}${ward_1342} uitgevoerd.`)
				const sara_6714 = await yannick_6276('list', {
					room: katie_8674
				})
				if (katie_8674 === lars_2192) ward_6635(sara_6714)
			} catch (ines_4189) {
				alex_2359('gg-chat-status', ines_4189.message, true)
			} finally {
				jasmine_4821 = false
				document.getElementById('zoe_4389').disabled = !rick_6792 || dylan_8649
				amber_8541.focus()
			}
			return
		}
		jasmine_4821 = true
		document.getElementById('zoe_4389').disabled = true
		const nina_9869 = amber_8541.value
		const jasmine_2049 = `pending-${Date.now()}`
		amber_8541.value = ''
		ward_6635([
			...aaron_8689,
			{
				id: jasmine_2049,
				room: katie_8674,
				nickname: yvonne_1242,
				content: laura_9451,
				created_at: new Date().toISOString(),
				user_id: jules_3585,
				pending_local: true
			}
		])
		try {
			await yannick_6276('send', {
				nickname: yvonne_1242,
				room: katie_8674,
				content: laura_9451,
				replyToMessageId: yvonne_6503?.id || null
			})
			niels_2353(null)
			const robin_1612 = await yannick_6276('list', {
				room: katie_8674
			})
			if (katie_8674 === lars_2192) {
				ward_6635(robin_1612)
				alex_2359('gg-chat-status', `Verbonden met ${max_1694(katie_8674)}.`)
			}
		} catch (bram_6621) {
			if (!amber_8541.value) amber_8541.value = nina_9869
			if (katie_8674 === lars_2192) ward_6635(aaron_8689.filter(koen_9056 => koen_9056.id !== jasmine_2049))
			if (katie_8674 === lars_2192) {
				const vera_5654 = bram_6621.message.startsWith('Bericht geblokkeerd:')
				if (!vera_5654) rick_6792 = false
				const maarten_2244 = (/\|woord=(.*)$/.exec(bram_6621.message) || [])[1] || ''
				alex_2359('gg-chat-status', bram_6621.message.replace(/\|woord=.*$/, ''), true)
				if (vera_5654) yara_1706(maarten_2244.trim(), laura_9451, katie_8674)
			}
		} finally {
			jasmine_4821 = false
			document.getElementById('zoe_4389').disabled = !rick_6792 || dylan_8649 || Date.now() < robin_5305
			if (Date.now() >= robin_5305) amber_8541.focus()
		}
	}
	async function lotte_4280() {
		const lisa_2176 = document.getElementById('maya_5256')
		if (!lisa_2176 || !victor_4428) return
		try {
			const lisa_9286 = await yannick_6276('bans', {
				room: xander_8368
			})
			lisa_2176.replaceChildren()
			alex_2359('gg-chat-bans-status', '')
			if (!Array.isArray(lisa_9286) || !lisa_9286.length) {
				lisa_2176.textContent = 'Geen gebande accounts.'
				return
			}
			lisa_9286.forEach(emma_3152 => {
				const mila_8438 = document.createElement('div')
				mila_8438.className = 'gg-chat-admin-row'
				const ward_8301 = document.createElement('span')
				ward_8301.textContent = emma_3152.nickname
				const fleur_4877 = document.createElement('button')
				fleur_4877.className = 'gg-chat-mod'
				fleur_4877.type = 'button'
				fleur_4877.textContent = 'Unban'
				fleur_4877.addEventListener('click', () => leon_9051('unban', emma_3152))
				mila_8438.append(ward_8301, fleur_4877)
				lisa_2176.appendChild(mila_8438)
			})
		} catch (niels_9640) {
			alex_2359('gg-chat-bans-status', niels_9640.message, true)
		}
	}
	async function lisa_9524() {
		if (!dylan_5093 && !anouk_9077 && !zoe_7626 && !katie_3875 && !casper_2719 && !jules_3589) return
		if (!dylan_5093 && !anouk_9077 && (zoe_7626 || katie_3875)) {
			await max_1815()
			return
		}
		document.getElementById('noah_7265').hidden = true
		document.getElementById('jelle_2689').hidden = true
		document.getElementById('luna_2707').hidden = true
		document.getElementById('jelle_9517').hidden = true
		document.getElementById('stefan_3591').hidden = false
		document.getElementById('bram_4031').hidden = !dylan_5093
		document.getElementById('lars_9384').hidden = !zoe_7626 && !katie_3875
		document.getElementById('max_3493').hidden = !dylan_5093
		document.getElementById('anouk_2870').hidden = !casper_2719
		document.getElementById('ward_7283').hidden = !jules_3589
		document.getElementById('ines_8145').hidden = !dylan_5093
		document.getElementById('casper_8599').value = daan_6646
		document.getElementById('lotte_2113').textContent = anouk_9077 ? 'Beheer chatnamen en naamrechten voor gebruikers.' : 'Beheer chatinstellingen.'
		document.getElementById('niels_4324').hidden = !anouk_9077
		document.getElementById('stefan_1359').hidden = !anouk_9077
		document.getElementById('pieter_5775').hidden = !anouk_9077
		if (dylan_5093) await bram_9757()
		if (anouk_9077) await leon_7180()
		if (jules_3589) roos_7171()
	}
	async function bram_9757() {
		const bram_4940 = document.getElementById('laura_4854')
		const maarten_2713 = document.getElementById('stefan_3278')
		if (!dylan_5093 || !bram_4940 || !maarten_2713) return
		bram_4940.textContent = 'Botprofielen laden…'
		maarten_2713.replaceChildren()
		try {
			const casper_1581 = await yannick_6276('owner-bot-profiles')
			if (!Array.isArray(casper_1581)) throw new Error('De server gaf geen geldige botprofielen terug.')
			for (const eli_5970 of casper_1581) {
				const ben_6299 = document.createElement('form')
				ben_6299.className = 'gg-chat-bot-profile'
				ben_6299.dataset.botKey = eli_5970.bot_key
				const finn_9636 = document.createElement('strong')
				finn_9636.className = 'gg-chat-bot-profile-title'
				finn_9636.textContent = eli_5970.bot_key === 'counting' ? 'Counting Bot' : 'Systeembot'
				const noah_9452 = document.createElement('div')
				noah_9452.className = 'gg-chat-bot-profile-preview'
				if (eli_5970.avatar_url) {
					const luna_4166 = document.createElement('img')
					luna_4166.src = eli_5970.avatar_url
					luna_4166.alt = ''
					luna_4166.addEventListener('error', () => luna_4166.remove(), {
						once: true
					})
					noah_9452.appendChild(luna_4166)
				} else {
					noah_9452.textContent = 'Geen profielfoto ingesteld.'
				}
				const bram_9491 = document.createElement('div')
				bram_9491.className = 'gg-chat-bot-profile-fields'
				const bram_7201 = document.createElement('label')
				bram_7201.textContent = 'Chatnaam'
				const noah_2963 = document.createElement('input')
				noah_2963.name = 'nickname'
				noah_2963.type = 'text'
				noah_2963.maxLength = 24
				noah_2963.required = true
				noah_2963.value = eli_5970.nickname
				bram_7201.appendChild(noah_2963)
				const yannick_4744 = document.createElement('label')
				yannick_4744.textContent = 'Profielfoto (PNG/JPG/GIF/WebP, max. 2 MB)'
				const alex_4673 = document.createElement('input')
				alex_4673.name = 'avatar'
				alex_4673.type = 'file'
				alex_4673.accept = 'image/png,image/jpeg,image/gif,image/webp'
				yannick_4744.appendChild(alex_4673)
				const zara_9831 = document.createElement('label')
				zara_9831.textContent = 'Banner (PNG/JPG/GIF/WebP, max. 4 MB)'
				const alex_6836 = document.createElement('input')
				alex_6836.name = 'banner'
				alex_6836.type = 'file'
				alex_6836.accept = 'image/png,image/jpeg,image/gif,image/webp'
				zara_9831.appendChild(alex_6836)
				bram_9491.append(bram_7201, yannick_4744, zara_9831)
				const laura_2134 = document.createElement('div')
				laura_2134.className = 'gg-chat-bot-profile-banner-preview'
				if (eli_5970.banner_url) {
					const eva_6259 = document.createElement('img')
					eva_6259.src = eli_5970.banner_url
					eva_6259.alt = 'Huidige botbanner'
					eva_6259.addEventListener('error', () => eva_6259.remove(), {
						once: true
					})
					laura_2134.appendChild(eva_6259)
				}
				const isa_2001 = document.createElement('div')
				isa_2001.className = 'gg-chat-bot-profile-clear'
				if (eli_5970.avatar_path) {
					const hans_9113 = document.createElement('label')
					const xander_7988 = document.createElement('input')
					xander_7988.name = 'clearAvatar'
					xander_7988.type = 'checkbox'
					hans_9113.append(xander_7988, document.createTextNode('Profielfoto verwijderen'))
					isa_2001.appendChild(hans_9113)
				}
				if (eli_5970.banner_path) {
					const finn_6873 = document.createElement('label')
					const hans_2306 = document.createElement('input')
					hans_2306.name = 'clearBanner'
					hans_2306.type = 'checkbox'
					finn_6873.append(hans_2306, document.createTextNode('Banner verwijderen'))
					isa_2001.appendChild(finn_6873)
				}
				const ward_6177 = document.createElement('button')
				ward_6177.className = 'gg-chat-button'
				ward_6177.type = 'submit'
				ward_6177.textContent = 'Botprofiel opslaan'
				ben_6299.append(finn_9636, noah_9452, bram_9491, laura_2134, isa_2001, ward_6177)
				maarten_2713.appendChild(ben_6299)
			}
			bram_4940.textContent = casper_1581.length ? 'Pas de naam, profielfoto en banner van elke bot aan.' : 'Geen botprofielen gevonden.'
		} catch (finn_7334) {
			bram_4940.textContent = `Botprofielen laden mislukt: ${finn_7334.message}`
		}
	}
	async function stefan_9867(vera_9018) {
		if (!dylan_5093 || !vera_9018.target.matches('.gg-chat-bot-profile')) return
		vera_9018.preventDefault()
		const dylan_9540 = vera_9018.target
		const ruben_5353 = document.getElementById('laura_4854')
		const yara_6948 = dylan_9540.querySelector('[type=submit]')
		const bram_5138 = async (tessa_4562, stijn_8084, stefan_8339) => {
			const sofia_6474 = tessa_4562.files?.[0]
			if (!sofia_6474) return null
			if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(sofia_6474.type)) {
				throw new Error(`Kies een PNG-, JPG-, GIF- of WebP-afbeelding voor de ${stefan_8339}.`)
			}
			if (sofia_6474.size > stijn_8084) {
				throw new Error(`De ${stefan_8339} is te groot (maximaal ${Math.floor(stijn_8084 / 1048576)} MB).`)
			}
			const bram_2186 = await new Promise((lotte_7346, max_5487) => {
				const eli_1927 = new FileReader()
				eli_1927.onload = () =>
					typeof eli_1927.result === 'string' ? lotte_7346(eli_1927.result.split(',')[1]) : max_5487(new Error('De afbeelding kon niet worden gelezen.'))
				eli_1927.onerror = () => max_5487(new Error('De afbeelding kon niet worden gelezen.'))
				eli_1927.readAsDataURL(sofia_6474)
			})
			return {
				mimeType: sofia_6474.type,
				dataBase64: bram_2186
			}
		}
		yara_6948.disabled = true
		ruben_5353.textContent = 'Botprofiel opslaan…'
		try {
			const leon_1194 = await yannick_6276('owner-save-bot-profile', {
				botKey: dylan_9540.dataset.botKey,
				nickname: dylan_9540.elements.nickname.value.trim(),
				avatar: await bram_5138(dylan_9540.elements.avatar, 2097152, 'profielfoto'),
				banner: await bram_5138(dylan_9540.elements.banner, 4194304, 'banner'),
				clearAvatar: Boolean(dylan_9540.elements.clearAvatar?.checked),
				clearBanner: Boolean(dylan_9540.elements.clearBanner?.checked)
			})
			await bram_9757()
			if (ines_8666) await yara_5616()
			await ben_1310()
			ruben_5353.textContent = leon_1194?.cleanup_warning || 'Botprofiel opgeslagen.'
		} catch (xander_2299) {
			ruben_5353.textContent = `Botprofiel opslaan mislukt: ${xander_2299.message}`
		} finally {
			yara_6948.disabled = false
		}
	}
	async function ines_8230() {
		if (!casper_2719) return
		const pieter_4280 = document.getElementById('casper_8599')
		const amber_6410 = document.getElementById('jasmine_9607')
		const jelle_4073 = document.getElementById('zoe_5711')
		const leon_7148 = pieter_4280.value.trim()
		if (!leon_7148 || leon_7148.length > 5000) {
			jelle_4073.textContent = 'De regels moeten 1 tot 5000 tekens lang zijn.'
			return
		}
		amber_6410.disabled = true
		jelle_4073.textContent = 'Regels opslaan…'
		try {
			daan_6646 = await yannick_6276('save-chat-rules', {
				rules: leon_7148
			})
			pieter_4280.value = daan_6646
			jelle_4073.textContent = 'Chatregels opgeslagen.'
		} catch (tim_1116) {
			jelle_4073.textContent = `Chatregels opslaan mislukt: ${tim_1116.message}`
		} finally {
			amber_6410.disabled = false
		}
	}
	function luna_1165() {
		document.getElementById('stefan_3591').hidden = true
		document.getElementById('jelle_2689').hidden = true
		document.getElementById('luna_2707').hidden = true
		document.getElementById('jelle_9517').hidden = true
		document.getElementById('noah_7265').hidden = false
	}
	async function nina_8786() {
		if (!zoe_5016) return
		document.querySelector(`#${eva_1425} .gg-chat-title`).textContent = 'Yalsify · Gebruikers dempen'
		document.getElementById('noah_7265').hidden = true
		document.getElementById('stefan_3591').hidden = true
		document.getElementById('jelle_9517').hidden = true
		document.getElementById('jelle_2689').hidden = false
		await yara_5104()
	}
	function noah_9241() {
		document.getElementById('jelle_2689').hidden = true
		if (document.getElementById(eva_1425)?.dataset.view === 'owner-mutes') {
			document.getElementById('noah_7265').hidden = false
			document.querySelector(`#${eva_1425} .gg-chat-title`).textContent = 'Yalsify-chat'
		} else {
			document.getElementById('stefan_3591').hidden = false
			document.querySelector(`#${eva_1425} .gg-chat-title`).textContent = 'Yalsify · Chatbeheer'
		}
	}
	async function max_1815() {
		if (!dylan_5093 && !zoe_7626 && !katie_3875) return
		document.getElementById('noah_7265').hidden = true
		document.getElementById('stefan_3591').hidden = true
		document.getElementById('jelle_9517').hidden = false
		document.getElementById('yara_2750').textContent = dylan_5093 ? 'Terug naar gebruikers' : 'Terug naar chat'
		document.getElementById('lars_9384').hidden = !zoe_7626 && !katie_3875
		alex_8963()
		if (dylan_5093) await stijn_4366()
		await lars_1308()
	}
	function willem_5478() {
		document.getElementById('jelle_9517').hidden = true
		if (dylan_5093) document.getElementById('stefan_3591').hidden = false
		else document.getElementById('noah_7265').hidden = false
	}
	function maya_5268() {
		const ward_5059 = document.getElementById('pieter_2745')
		ward_5059.reset()
		document.getElementById('yvonne_6157').value = ''
		document.getElementById('aaron_2836').value = '#ff520e'
		document.getElementById('katie_7403').value = '#ec4899'
		document.getElementById('sofia_2935').value = 'solid'
		document.getElementById('lotte_4901').value = ''
		alex_8963()
	}
	async function jules_7081() {
		const finn_9955 = document.getElementById('ruben_6247')
		if (!finn_9955) return
		let willem_2865 = document.getElementById('tim_8135')
		if (!willem_2865) {
			willem_2865 = document.createElement('div')
			willem_2865.id = 'tim_8135'
			finn_9955.after(willem_2865)
		}
		willem_2865.hidden = !dylan_5093
		willem_2865.replaceChildren()
		if (!dylan_5093) return
		let lotte_5486
		try {
			lotte_5486 = await yannick_6276('owner-staff-badges')
		} catch (jelle_8946) {
			const ben_2056 = document.createElement('div')
			ben_2056.className = 'gg-chat-owner-status'
			ben_2056.textContent = `Admin- en Mod-badge laden mislukt: ${jelle_8946.message}`
			willem_2865.appendChild(ben_2056)
			return
		}
		;[
			['admin', 'Admin-badge', 'ADMIN', '#344256'],
			['moderator', 'Mod-badge', 'MOD', '#267454']
		].forEach(([max_1831, seppe_3172, rick_6675, koen_7811]) => {
			const yannick_1691 = lotte_5486?.[max_1831] || {}
			const koen_1730 = document.createElement('form')
			koen_1730.className = 'gg-chat-role-editor'
			const rick_3284 = document.createElement('strong')
			rick_3284.textContent = seppe_3172
			const ruben_9579 = document.createElement('div')
			ruben_9579.className = 'gg-chat-role-editor-fields'
			const tim_6047 = document.createElement('input')
			tim_6047.type = 'text'
			tim_6047.maxLength = 16
			tim_6047.required = true
			tim_6047.placeholder = rick_6675
			tim_6047.value = yannick_1691.badge_label || rick_6675
			tim_6047.setAttribute('aria-label', `${seppe_3172}tekst`)
			const lucas_4639 = document.createElement('input')
			lucas_4639.type = 'color'
			lucas_4639.value = yannick_1691.badge_color || koen_7811
			lucas_4639.setAttribute('aria-label', `${seppe_3172}kleur`)
			const robin_6106 = document.createElement('input')
			robin_6106.type = 'color'
			robin_6106.value = yannick_1691.badge_color_2 || koen_7811
			robin_6106.setAttribute('aria-label', `Tweede ${seppe_3172.toLowerCase()}kleur`)
			const ward_1977 = document.createElement('select')
			ward_1977.setAttribute('aria-label', `${seppe_3172}effect`)
			;[
				['solid', 'Effen'],
				['gradient', 'Naamverloop'],
				['rainbow', 'Regenboognaam']
			].forEach(([stijn_5531, jasmine_7756]) => {
				const aaron_7667 = document.createElement('option')
				aaron_7667.value = stijn_5531
				aaron_7667.textContent = jasmine_7756
				ward_1977.appendChild(aaron_7667)
			})
			ward_1977.value = yannick_1691.badge_effect || 'solid'
			ruben_9579.append(tim_6047, lucas_4639, robin_6106, ward_1977)
			const alex_9101 = document.createElement('div')
			alex_9101.className = 'gg-chat-owner-status'
			alex_9101.setAttribute('role', 'status')
			alex_9101.setAttribute('aria-live', 'polite')
			const niels_7240 = document.createElement('div')
			niels_7240.className = 'gg-chat-custom-role-actions'
			const amber_5388 = document.createElement('button')
			amber_5388.className = 'gg-chat-button'
			amber_5388.type = 'submit'
			amber_5388.textContent = `${seppe_3172} opslaan`
			niels_7240.appendChild(amber_5388)
			koen_1730.append(rick_3284, ruben_9579, alex_9101, niels_7240)
			koen_1730.addEventListener('submit', async tessa_5103 => {
				tessa_5103.preventDefault()
				amber_5388.disabled = true
				alex_9101.textContent = `${seppe_3172} opslaan…`
				try {
					await yannick_6276('owner-save-staff-badge', {
						role: max_1831,
						badgeLabel: tim_6047.value.trim(),
						badgeColor: lucas_4639.value,
						badgeColor2: robin_6106.value,
						badgeEffect: ward_1977.value
					})
					alex_9101.textContent = `${seppe_3172} opgeslagen.`
					if (ines_8666) await yara_5616()
				} catch (ines_9329) {
					alex_9101.textContent = `Opslaan mislukt: ${ines_9329.message}`
				} finally {
					amber_5388.disabled = false
				}
			})
			willem_2865.appendChild(koen_1730)
		})
	}
	async function stijn_4366() {
		const emma_2908 = document.getElementById('ruben_6247')
		const thomas_8220 = document.getElementById('fleur_8813')
		emma_2908.hidden = !dylan_5093
		if (!dylan_5093) return
		thomas_8220.textContent = 'Owner-badge laden…'
		try {
			const bram_8852 = await yannick_6276('owner-role-badge')
			document.getElementById('hans_3345').value = bram_8852.badge_label || 'OWNER'
			document.getElementById('laura_9965').value = bram_8852.badge_color || '#9a651c'
			document.getElementById('sofia_1789').value = bram_8852.badge_color_2 || '#ec4899'
			document.getElementById('eli_7033').value = bram_8852.badge_effect || 'solid'
			document.getElementById('yannick_2197').value = bram_8852.badge_emoji || ''
			alex_8963()
			thomas_8220.textContent = ''
		} catch (sam_5690) {
			thomas_8220.textContent = `Owner-badge laden mislukt: ${sam_5690.message}`
		}
	}
	async function finn_6857(lisa_1338) {
		lisa_1338.preventDefault()
		if (!dylan_5093) return
		const luna_4413 = document.getElementById('luna_9215')
		const jelle_3359 = document.getElementById('fleur_8813')
		const eli_3082 = {
			badgeLabel: document.getElementById('hans_3345').value.trim(),
			badgeEmoji: document.getElementById('yannick_2197').value,
			badgeColor: document.getElementById('laura_9965').value,
			badgeColor2: document.getElementById('sofia_1789').value,
			badgeEffect: document.getElementById('eli_7033').value
		}
		if (!eli_3082.badgeLabel) {
			jelle_3359.textContent = 'Vul een badgetekst in.'
			return
		}
		luna_4413.disabled = true
		jelle_3359.textContent = 'Owner-badge opslaan…'
		try {
			await yannick_6276('owner-save-role-badge', eli_3082)
			jelle_3359.textContent = 'Owner-badge opgeslagen.'
			if (ines_8666) await yara_5616()
		} catch (yara_3409) {
			jelle_3359.textContent = `Owner-badge opslaan mislukt: ${yara_3409.message}`
		} finally {
			luna_4413.disabled = false
		}
	}
	async function pieter_1016(niels_5640) {
		niels_5640.preventDefault()
		if (!dylan_5093) return
		const alex_9562 = document.getElementById('noah_6776')
		const alex_7989 = document.getElementById('jelle_7232')
		const robin_4664 = document.getElementById('casper_7092').value.trim()
		const anouk_5729 = document.getElementById('stijn_4047').value.trim()
		if (!robin_4664 || !anouk_5729) {
			alex_9562.textContent = 'Vul een rolnaam en badgetekst in.'
			return
		}
		const yvonne_5794 = Object.fromEntries(
			[...document.querySelectorAll('#pieter_2745 input[name="permission"]')].map(stefan_7029 => [stefan_7029.value, stefan_7029.checked])
		)
		yvonne_5794.badge_emoji = document.getElementById('lotte_4901').value.trim()
		yvonne_5794.badge_effect = document.getElementById('sofia_2935').value
		yvonne_5794.badge_color_2 = document.getElementById('katie_7403').value
		const lucas_3200 = document.getElementById('yvonne_6157').value || null
		alex_7989.disabled = true
		alex_9562.textContent = 'Rol opslaan…'
		try {
			await yannick_6276('owner-save-custom-role', {
				roleId: lucas_3200,
				name: robin_4664,
				badgeLabel: anouk_5729,
				badgeColor: document.getElementById('aaron_2836').value,
				permissions: yvonne_5794
			})
			maya_5268()
			await lars_1308()
			alex_9562.textContent = 'Rol opgeslagen.'
		} catch (fleur_1358) {
			alex_9562.textContent = `Rol opslaan mislukt: ${fleur_1358.message}`
		} finally {
			alex_7989.disabled = false
		}
	}
	let leon_1788 = []
	function lucas_9510() {
		const yara_3957 = document.getElementById('ines_8669')
		const eva_3699 = document.getElementById('noah_6776')
		const zara_1258 = document.getElementById('lotte_4794')
		if (!yara_3957 || !zara_1258) return
		zara_1258.replaceChildren()
		let stijn_5428 = null
		leon_1788.forEach(robin_7719 => {
			const fleur_8254 = document.createElement('li')
			fleur_8254.draggable = true
			fleur_8254.dataset.roleId = robin_7719.role_id
			const rick_1946 = document.createElement('span')
			rick_1946.className = 'grip'
			rick_1946.textContent = '⋮⋮'
			const ward_8122 = document.createElement('span')
			ward_8122.className = 'gg-chat-role-preview'
			wout_9985(ward_8122, robin_7719)
			const wout_1907 = document.createElement('strong')
			wout_1907.textContent = robin_7719.name
			const emma_1920 = document.createElement('span')
			emma_1920.className = 'pos'
			fleur_8254.append(rick_1946, ward_8122, wout_1907, emma_1920)
			fleur_8254.addEventListener('dragstart', lucas_3792 => {
				stijn_5428 = fleur_8254
				fleur_8254.classList.add('dragging')
				lucas_3792.dataTransfer.effectAllowed = 'move'
				try {
					lucas_3792.dataTransfer.setData('text/plain', robin_7719.role_id)
				} catch (sara_4669) {}
			})
			fleur_8254.addEventListener('dragend', () => {
				fleur_8254.classList.remove('dragging')
				zara_1258.querySelectorAll('.over').forEach(lisa_5616 => lisa_5616.classList.remove('over'))
			})
			fleur_8254.addEventListener('dragover', hans_5052 => {
				hans_5052.preventDefault()
				if (stijn_5428 && stijn_5428 !== fleur_8254) fleur_8254.classList.add('over')
			})
			fleur_8254.addEventListener('dragleave', () => fleur_8254.classList.remove('over'))
			fleur_8254.addEventListener('drop', async victor_5564 => {
				victor_5564.preventDefault()
				fleur_8254.classList.remove('over')
				if (!stijn_5428 || stijn_5428 === fleur_8254) return
				const rick_2250 = [...zara_1258.children]
				if (rick_2250.indexOf(stijn_5428) < rick_2250.indexOf(fleur_8254)) fleur_8254.after(stijn_5428)
				else fleur_8254.before(stijn_5428)
				lotte_3308()
				const maarten_2239 = [...zara_1258.children].map(ward_3963 => ward_3963.dataset.roleId)
				try {
					await yannick_6276('owner-set-role-order', {
						roleIds: maarten_2239
					})
					eva_3699.textContent = 'Rollenvolgorde opgeslagen.'
					await lars_1308(true)
					if (ines_8666) await yara_5616()
				} catch (pieter_1886) {
					eva_3699.textContent = `Volgorde opslaan mislukt: ${pieter_1886.message}`
				}
			})
			zara_1258.appendChild(fleur_8254)
		})
		function lotte_3308() {
			;[...zara_1258.children].forEach((ben_5499, amber_4212) => {
				ben_5499.querySelector('.pos').textContent = `#${amber_4212 + 1}`
			})
		}
		lotte_3308()
	}
	async function lars_1308(zara_5206 = false) {
		if (!dylan_5093 && !zoe_7626 && !katie_3875) return
		const lotte_1134 = document.getElementById('noah_6776')
		const luna_8499 = document.getElementById('milo_3286')
		document.getElementById('pieter_2745').hidden = !dylan_5093
		document.getElementById('ruben_6247').hidden = !dylan_5093
		luna_8499.replaceChildren()
		lotte_1134.textContent = 'Rollen laden…'
		try {
			const jules_4268 = await yannick_6276('owner-custom-roles')
			if (!Array.isArray(jules_4268)) throw new Error('De server gaf een ongeldige rollenlijst terug.')
			const maya_3531 = zoe_7626 ? await yannick_6276('owner-role-users') : []
			if (!Array.isArray(maya_3531)) throw new Error('De server gaf een ongeldige gebruikerslijst terug.')
			leon_1788 = jules_4268
			const lars_9019 = document.getElementById('zara_9573')
			const anouk_3433 = document.getElementById('ines_8669')
			if (lars_9019) lars_9019.hidden = !dylan_5093
			if (anouk_3433) {
				if (!zara_5206) anouk_3433.hidden = true
				if (!anouk_3433.hidden) lucas_9510()
			}
			if (katie_3875) sam_1161(jules_4268)
			if (!jules_4268.length) {
				lotte_1134.textContent = dylan_5093
					? 'Er zijn nog geen eigen rollen. Maak hierboven een rol aan.'
					: 'Er zijn nog geen eigen rollen om toe te wijzen.'
				return
			}
			lotte_1134.textContent = ''
			jules_4268.forEach(thomas_1474 => {
				const nina_7193 = document.createElement('article')
				nina_7193.className = 'gg-chat-custom-role'
				const leon_3581 = document.createElement('div')
				leon_3581.className = 'gg-chat-custom-role-head'
				const tessa_1881 = document.createElement('span')
				tessa_1881.className = 'gg-chat-role-preview'
				wout_9985(tessa_1881, thomas_1474)
				const ruben_2465 = document.createElement('strong')
				ruben_2465.textContent = thomas_1474.name
				leon_3581.append(tessa_1881, ruben_2465)
				const lucas_4337 = new Set(Array.isArray(thomas_1474.user_ids) ? thomas_1474.user_ids : [])
				const fleur_8287 = document.createElement('select')
				fleur_8287.className = 'gg-chat-role-users'
				fleur_8287.multiple = true
				fleur_8287.hidden =
					!zoe_7626 ||
					['admin', 'moderator'].includes(
						String(thomas_1474.name || '')
							.trim()
							.toLowerCase()
					)
				fleur_8287.setAttribute('aria-label', `Gebruikers met de rol ${thomas_1474.name}`)
				maya_3531.forEach(finn_7227 => {
					const emma_5491 = document.createElement('option')
					emma_5491.value = finn_7227.user_id
					emma_5491.textContent = finn_7227.email || finn_7227.nickname || 'Account'
					emma_5491.selected = lucas_4337.has(finn_7227.user_id)
					fleur_8287.appendChild(emma_5491)
				})
				fleur_8287.addEventListener('change', async () => {
					fleur_8287.disabled = true
					try {
						await yannick_6276('owner-set-custom-role-users', {
							roleId: thomas_1474.role_id,
							userIds: [...fleur_8287.selectedOptions].map(eva_5377 => eva_5377.value)
						})
						lotte_1134.textContent = `Toewijzing van ${thomas_1474.name} opgeslagen.`
						if (ines_8666) await yara_5616()
					} catch (eli_3840) {
						lotte_1134.textContent = `Toewijzen mislukt: ${eli_3840.message}`
						await lars_1308()
					} finally {
						fleur_8287.disabled = false
					}
				})
				const niels_3516 = document.createElement('div')
				niels_3516.className = 'gg-chat-custom-role-actions'
				const pieter_7162 = document.createElement('button')
				pieter_7162.type = 'button'
				pieter_7162.className = 'gg-chat-mod'
				pieter_7162.textContent = 'Bewerken'
				const ward_2300 = String(thomas_1474.name || '')
					.trim()
					.toLowerCase()
				const xander_9381 = ['member', 'admin', 'moderator'].includes(ward_2300)
				const milo_4354 = ward_2300 === 'admin' || ward_2300 === 'moderator'
				pieter_7162.hidden = !dylan_5093
				pieter_7162.addEventListener('click', () => {
					document.getElementById('yvonne_6157').value = thomas_1474.role_id
					document.getElementById('casper_7092').value = thomas_1474.name
					document.getElementById('stijn_4047').value = thomas_1474.badge_label
					document.getElementById('aaron_2836').value = thomas_1474.badge_color
					document.getElementById('lotte_4901').value = thomas_1474.permissions?.badge_emoji || ''
					document.getElementById('sofia_2935').value = ['solid', 'gradient', 'rainbow'].includes(thomas_1474.permissions?.badge_effect)
						? thomas_1474.permissions.badge_effect
						: 'solid'
					document.getElementById('katie_7403').value = /^#[0-9a-f]{6}$/i.test(thomas_1474.permissions?.badge_color_2 || '')
						? thomas_1474.permissions.badge_color_2
						: '#ec4899'
					document.querySelectorAll('#pieter_2745 input[name="permission"]').forEach(kevin_8201 => {
						kevin_8201.checked = thomas_1474.permissions?.[kevin_8201.value] === true
					})
					document.getElementById('casper_7092').focus()
				})
				const max_8622 = document.createElement('button')
				max_8622.type = 'button'
				max_8622.className = 'gg-chat-mod'
				max_8622.textContent = 'Verwijderen'
				max_8622.hidden = !dylan_5093 || xander_9381
				max_8622.addEventListener('click', async () => {
					if (!confirm(`De rol ‘${thomas_1474.name}’ en alle toewijzingen verwijderen?`)) return
					try {
						const rick_7450 = lars_2192
						await yannick_6276('owner-delete-custom-role', {
							roleId: thomas_1474.role_id
						})
						lotte_1134.textContent = `Rol ${thomas_1474.name} verwijderd.`
						await lars_1308()
						const leon_6061 = await yannick_6276('status')
						ben_9281(leon_6061)
						if (ines_8666 && rick_7450 !== lars_2192) await yara_4683()
					} catch (zoe_7180) {
						lotte_1134.textContent = `Rol verwijderen mislukt: ${zoe_7180.message}`
					}
				})
				niels_3516.append(pieter_7162, max_8622)
				if (xander_9381) {
					const stijn_7952 = document.createElement('span')
					stijn_7952.className = 'gg-chat-owner-status'
					stijn_7952.textContent = milo_4354
						? 'Vaste rol: volgt automatisch wie admin of moderator is. Alleen de owner kan hem aanpassen.'
						: 'Vaste rol voor iedereen. Alleen de owner kan hem aanpassen, niemand kan hem verwijderen.'
					niels_3516.append(stijn_7952)
				}
				nina_7193.append(leon_3581, fleur_8287, niels_3516)
				luna_8499.appendChild(nina_7193)
			})
		} catch (yara_6202) {
			lotte_1134.textContent = `Rollen laden mislukt: ${yara_6202.message}`
		}
	}
	async function leon_7180() {
		if (!dylan_5093 && !anouk_9077) return
		const ben_4854 = document.getElementById('pieter_5775')
		const seppe_3447 = document.getElementById('jasmine_9272')
		ben_4854.replaceChildren()
		seppe_3447.textContent = 'Accounts laden…'
		try {
			const [lars_7006, maya_9808] = dylan_5093
				? await Promise.all([yannick_6276('owner-users'), yannick_6276('owner-custom-roles')])
				: [await yannick_6276('owner-users'), []]
			tessa_5090 = lars_7006
			willem_2863(lars_7006)
			seppe_3447.textContent = dylan_5093
				? "Wijzig chatnamen, statussen, bio's, naamrechten en rollen van gebruikers."
				: 'Wijzig chatnamen en bepaal of gebruikers die zelf mogen aanpassen.'
			lars_7006.forEach(tim_1837 => {
				const olivia_9263 = document.createElement('div')
				olivia_9263.className = 'gg-chat-owner-row'
				olivia_9263.dataset.search = `${tim_1837.email || ''} ${tim_1837.nickname || ''}`.toLocaleLowerCase()
				const isa_1498 = document.createElement('div')
				isa_1498.className = 'gg-chat-owner-account'
				isa_1498.textContent = tim_1837.email || 'Onbekend e-mailadres'
				const ines_7506 = document.createElement('small')
				const ben_7066 = () => {
					ines_7506.textContent = `${tim_1837.nickname === '—' ? 'Geen chatnaam' : tim_1837.nickname || 'Geen chatnaam'}${tim_1837.is_banned ? ' · Geblokkeerd' : ''}${tim_1837.can_change_name === false ? ' · Naam wijzigen geblokkeerd' : ''}${tim_1837.can_set_status === false ? ' · Status wijzigen geblokkeerd' : ''}${tim_1837.can_set_avatar === false ? ' · Profielfoto instellen geblokkeerd' : ''}`
				}
				ben_7066()
				isa_1498.appendChild(ines_7506)
				const isa_2596 = document.createElement('select')
				isa_2596.setAttribute('aria-label', `Rol voor ${tim_1837.email || 'account'}`)
				;[
					['member', 'Lid'],
					['moderator', 'Moderator'],
					['admin', 'Admin'],
					['owner', 'Owner']
				].forEach(([thomas_9821, willem_1960]) => {
					const luna_2501 = document.createElement('option')
					luna_2501.value = thomas_9821
					luna_2501.textContent = willem_1960
					if (thomas_9821 === 'owner') luna_2501.disabled = true
					isa_2596.appendChild(luna_2501)
				})
				isa_2596.value = tim_1837.role
				const emma_1396 = tim_1837.role === 'owner' || tim_1837.user_id === jules_3585
				const willem_5439 = dylan_5093 && (tim_1837.user_id === jules_3585 || tim_1837.role !== 'owner')
				isa_2596.disabled = emma_1396
				isa_2596.hidden = !dylan_5093
				const rick_6726 = document.createElement('button')
				rick_6726.className = 'gg-chat-mod'
				rick_6726.type = 'button'
				rick_6726.textContent = 'Opslaan'
				rick_6726.disabled = emma_1396
				rick_6726.hidden = !dylan_5093
				rick_6726.addEventListener('click', async () => {
					isa_2596.disabled = true
					rick_6726.disabled = true
					seppe_3447.textContent = `Rol bijwerken voor ${tim_1837.email || 'account'}…`
					try {
						await yannick_6276('owner-set-role', {
							userId: tim_1837.user_id,
							role: isa_2596.value
						})
						seppe_3447.textContent = `Rol bijgewerkt voor ${tim_1837.email || 'account'}.`
						tim_1837.role = isa_2596.value
						quinn_1237.className = `gg-chat-owner-pill gg-chat-owner-pill--${tim_1837.role}`
						quinn_1237.textContent = thomas_4373[tim_1837.role] || 'Lid'
					} catch (hans_4384) {
						seppe_3447.textContent = `Rol wijzigen mislukt: ${hans_4384.message}`
					} finally {
						isa_2596.disabled = emma_1396
						rick_6726.disabled = emma_1396
					}
				})
				const victor_3545 = document.createElement('div')
				victor_3545.className = 'gg-chat-owner-actions'
				const emma_3425 = document.createElement('div')
				emma_3425.className = 'gg-chat-owner-name-editor'
				const wout_8619 = document.createElement('input')
				wout_8619.type = 'text'
				wout_8619.maxLength = 24
				wout_8619.autocomplete = 'off'
				wout_8619.setAttribute('aria-label', `Chatnaam voor ${tim_1837.email || 'account'}`)
				wout_8619.placeholder = 'Chatnaam'
				wout_8619.value = tim_1837.nickname && tim_1837.nickname !== '—' ? tim_1837.nickname : ''
				const lisa_3045 = document.createElement('label')
				const tessa_9390 = document.createElement('input')
				tessa_9390.type = 'checkbox'
				tessa_9390.checked = tim_1837.can_change_name !== false
				lisa_3045.append(tessa_9390, document.createTextNode('Mag zelf wijzigen'))
				const rick_3730 = document.createElement('button')
				rick_3730.className = 'gg-chat-mod'
				rick_3730.type = 'button'
				rick_3730.textContent = 'Naam opslaan'
				rick_3730.addEventListener('click', async () => {
					const jelle_8944 = wout_8619.value.replace(/\s+/g, '')
					rick_3730.disabled = true
					wout_8619.disabled = true
					tessa_9390.disabled = true
					seppe_3447.textContent = `Naaminstellingen bijwerken voor ${tim_1837.email || 'account'}…`
					try {
						if (jelle_8944)
							await yannick_6276('validate-nickname', {
								nickname: jelle_8944
							})
						await yannick_6276('manage-user-name', {
							userId: tim_1837.user_id,
							nickname: jelle_8944 || null,
							canChangeName: tessa_9390.checked
						})
						if (jelle_8944) {
							tim_1837.nickname = jelle_8944
							wout_8619.value = jelle_8944
						}
						tim_1837.can_change_name = tessa_9390.checked
						if (tim_1837.user_id === jules_3585) {
							if (jelle_8944) {
								kevin_4122 = jelle_8944
								yvonne_1242 = jelle_8944
								document.getElementById('finn_6895').value = jelle_8944
							}
							rick_1511 = tessa_9390.checked
						}
						ben_7066()
						olivia_9263.dataset.search = `${tim_1837.email || ''} ${tim_1837.nickname || ''}`.toLocaleLowerCase()
						seppe_3447.textContent = `Naaminstellingen opgeslagen voor ${tim_1837.email || 'account'}.`
						yara_8242()
					} catch (eva_7500) {
						seppe_3447.textContent = `Naaminstellingen wijzigen mislukt: ${eva_7500.message}`
					} finally {
						rick_3730.disabled = false
						wout_8619.disabled = false
						tessa_9390.disabled = false
					}
				})
				emma_3425.append(wout_8619, lisa_3045, rick_3730)
				victor_3545.appendChild(emma_3425)
				const noah_8387 = document.createElement('div')
				noah_8387.className = 'gg-chat-owner-name-editor'
				const yvonne_6712 = document.createElement('label')
				const ines_2402 = document.createElement('input')
				ines_2402.type = 'checkbox'
				ines_2402.checked = tim_1837.can_set_status !== false
				yvonne_6712.append(ines_2402, document.createTextNode('Mag status wijzigen'))
				const jasmine_5342 = document.createElement('label')
				const noah_5929 = document.createElement('input')
				noah_5929.type = 'checkbox'
				noah_5929.checked = tim_1837.can_set_avatar !== false
				jasmine_5342.append(noah_5929, document.createTextNode('Mag profielfoto instellen'))
				const victor_3152 = document.createElement('button')
				victor_3152.className = 'gg-chat-mod'
				victor_3152.type = 'button'
				victor_3152.textContent = 'Profielrechten opslaan'
				victor_3152.addEventListener('click', async () => {
					victor_3152.disabled = true
					ines_2402.disabled = true
					noah_5929.disabled = true
					seppe_3447.textContent = `Profielrechten bijwerken voor ${tim_1837.email || 'account'}…`
					try {
						await yannick_6276('owner-set-profile-permissions', {
							userId: tim_1837.user_id,
							canSetStatus: ines_2402.checked,
							canSetAvatar: noah_5929.checked
						})
						tim_1837.can_set_status = ines_2402.checked
						tim_1837.can_set_avatar = noah_5929.checked
						ben_7066()
						if (tim_1837.user_id === jules_3585) {
							robin_8641 = tim_1837.can_set_status
							quinn_9808 = tim_1837.can_set_avatar
						}
						seppe_3447.textContent = `Profielrechten opgeslagen voor ${tim_1837.email || 'account'}.`
					} catch (sara_1767) {
						seppe_3447.textContent = `Profielrechten wijzigen mislukt: ${sara_1767.message}`
					} finally {
						victor_3152.disabled = false
						ines_2402.disabled = false
						noah_5929.disabled = false
					}
				})
				noah_8387.append(yvonne_6712, jasmine_5342, victor_3152)
				victor_3545.appendChild(noah_8387)
				const lucas_8175 = document.createElement('div')
				lucas_8175.className = 'gg-chat-owner-profile-editor'
				lucas_8175.hidden = !dylan_5093 || tim_1837.user_id === jules_3585 || tim_1837.role === 'owner'
				const lucas_3097 = document.createElement('label')
				lucas_3097.textContent = 'Status'
				const finn_7067 = document.createElement('input')
				finn_7067.type = 'text'
				finn_7067.maxLength = 48
				finn_7067.value = tim_1837.status || ''
				finn_7067.setAttribute('aria-label', `Status voor ${tim_1837.email || 'account'}`)
				lucas_3097.appendChild(finn_7067)
				const luna_8892 = document.createElement('label')
				luna_8892.textContent = 'Bio'
				const sara_4177 = document.createElement('textarea')
				sara_4177.maxLength = 500
				sara_4177.rows = 3
				sara_4177.value = tim_1837.bio || ''
				sara_4177.setAttribute('aria-label', `Bio voor ${tim_1837.email || 'account'}`)
				luna_8892.appendChild(sara_4177)
				const maarten_5820 = document.createElement('button')
				maarten_5820.className = 'gg-chat-mod'
				maarten_5820.type = 'button'
				maarten_5820.textContent = 'Status en bio opslaan'
				maarten_5820.disabled = !tim_1837.nickname || tim_1837.nickname === '—'
				maarten_5820.title = maarten_5820.disabled ? 'Deze gebruiker heeft nog geen chatprofiel.' : ''
				maarten_5820.addEventListener('click', async () => {
					maarten_5820.disabled = true
					finn_7067.disabled = true
					sara_4177.disabled = true
					seppe_3447.textContent = `Profiel bijwerken voor ${tim_1837.email || 'account'}…`
					try {
						await yannick_6276('owner-set-user-profile', {
							userId: tim_1837.user_id,
							status: finn_7067.value,
							bio: sara_4177.value
						})
						tim_1837.status = finn_7067.value.trim()
						tim_1837.bio = sara_4177.value.trim()
						seppe_3447.textContent = `Status en bio opgeslagen voor ${tim_1837.email || 'account'}.`
					} catch (bas_8438) {
						seppe_3447.textContent = `Profiel wijzigen mislukt: ${bas_8438.message}`
					} finally {
						maarten_5820.disabled = !tim_1837.nickname || tim_1837.nickname === '—'
						finn_7067.disabled = false
						sara_4177.disabled = false
					}
				})
				lucas_8175.append(lucas_3097, luna_8892, maarten_5820)
				victor_3545.appendChild(lucas_8175)
				if (maya_9808.length) {
					const ruben_1505 = document.createElement('div')
					ruben_1505.className = 'gg-chat-user-custom-roles'
					ruben_1505.setAttribute('role', 'group')
					ruben_1505.setAttribute('aria-label', `Aangepaste rollen voor ${tim_1837.email || 'account'}`)
					maya_9808.forEach(willem_8525 => {
						const tim_4115 = document.createElement('label')
						const victor_7899 = document.createElement('input')
						victor_7899.type = 'checkbox'
						victor_7899.value = willem_8525.role_id
						victor_7899.checked = Array.isArray(willem_8525.user_ids) && willem_8525.user_ids.includes(tim_1837.user_id)
						victor_7899.disabled = !willem_5439
						tim_4115.append(victor_7899, document.createTextNode(willem_8525.name))
						ruben_1505.appendChild(tim_4115)
					})
					const rick_8052 = document.createElement('button')
					rick_8052.className = 'gg-chat-mod'
					rick_8052.type = 'button'
					rick_8052.textContent = 'Aangepaste rollen opslaan'
					rick_8052.disabled = !willem_5439
					rick_8052.addEventListener('click', async () => {
						rick_8052.disabled = true
						const hans_7608 = [...ruben_1505.querySelectorAll('input[type="checkbox"]')]
						hans_7608.forEach(eva_8824 => {
							eva_8824.disabled = true
						})
						seppe_3447.textContent = `Aangepaste rollen bijwerken voor ${tim_1837.email || 'account'}…`
						try {
							await yannick_6276('owner-set-user-custom-roles', {
								userId: tim_1837.user_id,
								roleIds: [...ruben_1505.querySelectorAll('input[type="checkbox"]:checked')].map(ruben_9953 => ruben_9953.value)
							})
							seppe_3447.textContent = `Aangepaste rollen opgeslagen voor ${tim_1837.email || 'account'}.`
							if (ines_8666) await yara_5616()
						} catch (mila_8712) {
							seppe_3447.textContent = `Aangepaste rollen toewijzen mislukt: ${mila_8712.message}`
						} finally {
							rick_8052.disabled = !willem_5439
							hans_7608.forEach(hans_2745 => {
								hans_2745.disabled = !willem_5439
							})
						}
					})
					victor_3545.append(ruben_1505, rick_8052)
				}
				if (dylan_5093 && !emma_1396 && tim_1837.role !== 'admin' && tim_1837.role !== 'owner') {
					const anouk_8716 = document.createElement('button')
					anouk_8716.className = 'gg-chat-mod'
					anouk_8716.type = 'button'
					anouk_8716.textContent = tim_1837.is_banned ? 'Ban opheffen' : 'Permanent bannen'
					anouk_8716.addEventListener('click', () => seppe_8543(tim_1837, tim_1837.is_banned ? 'unban' : 'ban'))
					const eli_8072 = document.createElement('button')
					eli_8072.className = 'gg-chat-mod'
					eli_8072.type = 'button'
					eli_8072.textContent = 'Dempen'
					eli_8072.addEventListener('click', () => seppe_8543(tim_1837, 'mute'))
					victor_3545.append(anouk_8716, eli_8072)
				}
				const jelle_7711 = document.createElement('span')
				jelle_7711.className = 'gg-chat-owner-email'
				jelle_7711.textContent = tim_1837.email || 'Onbekend e-mailadres'
				if (isa_1498.firstChild && isa_1498.firstChild.nodeType === 3) isa_1498.replaceChild(jelle_7711, isa_1498.firstChild)
				const thomas_4373 = {
					owner: 'Owner',
					admin: 'Admin',
					moderator: 'Mod',
					member: 'Lid'
				}
				const quinn_1237 = document.createElement('span')
				quinn_1237.className = `gg-chat-owner-pill gg-chat-owner-pill--${tim_1837.role}`
				quinn_1237.textContent = thomas_4373[tim_1837.role] || 'Lid'
				const isa_1754 = document.createElement('span')
				isa_1754.className = 'gg-chat-owner-pill gg-chat-owner-pill--bad'
				isa_1754.textContent = 'Geband'
				isa_1754.hidden = !tim_1837.is_banned
				const olivia_5486 = (tim_1837.nickname && tim_1837.nickname !== '—' ? tim_1837.nickname : tim_1837.email || '?').trim()
				const casper_6908 = document.createElement('div')
				casper_6908.className = 'gg-chat-owner-avatar'
				casper_6908.textContent = olivia_5486.charAt(0).toUpperCase() || '?'
				let thomas_6010 = 0
				for (const roos_3722 of String(tim_1837.user_id || tim_1837.email || '')) thomas_6010 = (thomas_6010 * 31 + roos_3722.charCodeAt(0)) % 360
				casper_6908.style.background = `hsl(${thomas_6010} 42% 46%)`
				const bas_5367 = document.createElement('button')
				bas_5367.className = 'gg-chat-mod'
				bas_5367.type = 'button'
				bas_5367.textContent = 'Beheren'
				bas_5367.setAttribute('aria-expanded', 'false')
				bas_5367.addEventListener('click', () => {
					const milo_6893 = olivia_9263.classList.toggle('open')
					bas_5367.setAttribute('aria-expanded', String(milo_6893))
					bas_5367.textContent = milo_6893 ? 'Sluiten' : 'Beheren'
				})
				const yara_3299 = document.createElement('div')
				yara_3299.className = 'gg-chat-owner-head'
				yara_3299.append(casper_6908, isa_1498, quinn_1237, isa_1754, bas_5367)
				if (dylan_5093) {
					const katie_5337 = document.createElement('div')
					katie_5337.className = 'gg-chat-owner-rolerow'
					katie_5337.append(isa_2596, rick_6726)
					victor_3545.prepend(katie_5337)
				}
				olivia_9263.dataset.banned = tim_1837.is_banned ? '1' : ''
				olivia_9263.dataset.staff = ['owner', 'admin', 'moderator'].includes(tim_1837.role) ? '1' : ''
				olivia_9263.dataset.noname = !tim_1837.nickname || tim_1837.nickname === '—' ? '1' : ''
				olivia_9263.append(yara_3299, victor_3545)
				ben_4854.appendChild(olivia_9263)
			})
			yara_8242()
		} catch (sam_1007) {
			seppe_3447.textContent = `Accounts laden mislukt: ${sam_1007.message}`
		}
	}
	async function sam_1219() {
		if (!sam_4472) return
		const tessa_2098 = document.getElementById('zara_8044')
		const lucas_4304 = document.getElementById('ruben_4634')
		tessa_2098.textContent = 'Geblokkeerde woorden laden…'
		lucas_4304.replaceChildren()
		try {
			const zoe_6994 = await yannick_6276('owner-list-blocked-words')
			if (!Array.isArray(zoe_6994) || !zoe_6994.length) {
				tessa_2098.textContent = 'Er zijn nog geen geblokkeerde woorden.'
				return
			}
			tessa_2098.textContent = `${zoe_6994.length} geblokkeerde woorden.`
			zoe_6994.forEach(olivia_9249 => {
				const jasmine_6396 = document.createElement('div')
				jasmine_6396.className = 'gg-chat-blocked-word'
				const laura_6243 = document.createElement('span')
				laura_6243.textContent = olivia_9249.word
				const roos_3306 = document.createElement('button')
				roos_3306.type = 'button'
				roos_3306.className = 'gg-chat-mod'
				roos_3306.textContent = 'Deblokkeren'
				roos_3306.setAttribute('aria-label', `Deblokkeer ${olivia_9249.word}`)
				roos_3306.addEventListener('click', async () => {
					roos_3306.disabled = true
					tessa_2098.textContent = `‘${olivia_9249.word}’ uit het chatfilter verwijderen…`
					try {
						await yannick_6276('owner-remove-blocked-word', {
							word: olivia_9249.word
						})
						await sam_1219()
						tessa_2098.textContent = `‘${olivia_9249.word}’ is niet meer geblokkeerd.`
					} catch (zoe_3197) {
						tessa_2098.textContent = `Deblokkeren mislukt: ${zoe_3197.message}`
						roos_3306.disabled = false
					}
				})
				jasmine_6396.append(laura_6243, roos_3306)
				lucas_4304.appendChild(jasmine_6396)
			})
		} catch (willem_7387) {
			tessa_2098.textContent = `Geblokkeerde woorden laden mislukt: ${willem_7387.message}`
		}
	}
	async function maya_5927() {
		if (!sam_4472) return
		const ines_5212 = document.getElementById('alex_1259')
		const vera_7264 = document.getElementById('quinn_4876')
		if (!ines_5212 || !vera_7264) return
		ines_5212.textContent = 'Whitelist laden…'
		vera_7264.replaceChildren()
		try {
			const amber_6490 = await yannick_6276('owner-list-whitelisted-words')
			if (!Array.isArray(amber_6490) || !amber_6490.length) {
				ines_5212.textContent = 'Er staan nog geen woorden op de whitelist.'
				return
			}
			ines_5212.textContent = `${amber_6490.length} woorden op de whitelist.`
			amber_6490.forEach(thomas_2352 => {
				const eva_2054 = document.createElement('div')
				eva_2054.className = 'gg-chat-blocked-word'
				const pieter_3719 = document.createElement('span')
				pieter_3719.textContent = thomas_2352.word
				const alex_4795 = document.createElement('button')
				alex_4795.type = 'button'
				alex_4795.className = 'gg-chat-mod'
				alex_4795.textContent = 'Verwijderen'
				alex_4795.setAttribute('aria-label', `Haal ${thomas_2352.word} van de whitelist`)
				alex_4795.addEventListener('click', async () => {
					alex_4795.disabled = true
					try {
						await yannick_6276('owner-remove-whitelisted-word', {
							word: thomas_2352.word
						})
						await maya_5927()
					} catch (amber_4756) {
						ines_5212.textContent = `Verwijderen mislukt: ${amber_4756.message}`
						alex_4795.disabled = false
					}
				})
				eva_2054.append(pieter_3719, alex_4795)
				vera_7264.appendChild(eva_2054)
			})
		} catch (milo_7604) {
			ines_5212.textContent = `Whitelist laden mislukt: ${milo_7604.message}`
		}
	}
	async function lotte_3936(seppe_2860) {
		seppe_2860.preventDefault()
		if (!sam_4472) return
		const eva_2321 = document.getElementById('yannick_2115')
		const mila_2860 = document.getElementById('alex_1259')
		const sara_3473 = eva_2321.value.trim()
		if (!/^[a-z0-9]{1,80}$/i.test(sara_3473)) {
			mila_2860.textContent = 'Gebruik alleen letters en cijfers (1 tot 80 tekens).'
			return
		}
		try {
			await yannick_6276('owner-add-whitelisted-word', {
				word: sara_3473
			})
			eva_2321.value = ''
			await maya_5927()
			mila_2860.textContent = `‘${sara_3473.toLowerCase()}’ staat nu op de whitelist.`
		} catch (milo_4314) {
			mila_2860.textContent = `Woord toevoegen mislukt: ${milo_4314.message}`
		}
	}
	async function yannick_6499(robin_8201) {
		robin_8201.preventDefault()
		if (!sam_4472) return
		const olivia_9459 = document.getElementById('max_6303')
		const milo_5540 = olivia_9459.value.trim()
		const willem_6839 = document.getElementById('zara_8044')
		if (!/^[a-z0-9]{1,80}$/i.test(milo_5540)) {
			willem_6839.textContent = 'Gebruik alleen letters en cijfers (1 tot 80 tekens).'
			return
		}
		try {
			await yannick_6276('owner-add-blocked-word', {
				word: milo_5540
			})
			olivia_9459.value = ''
			willem_6839.textContent = `‘${milo_5540.toLowerCase()}’ toegevoegd aan het woordfilter.`
			await sam_1219()
		} catch (zara_7542) {
			willem_6839.textContent = `Woord toevoegen mislukt: ${zara_7542.message}`
		}
	}
	async function yara_5104() {
		if (!zoe_5016) return
		const lucas_3913 = document.getElementById('hans_8934')
		const noah_9729 = document.getElementById('anouk_3200')
		lucas_3913.textContent = 'Accounts laden…'
		noah_9729.replaceChildren()
		try {
			const sam_5323 = await yannick_6276('muted-users')
			if (!Array.isArray(sam_5323)) throw new Error('De server gaf een ongeldige lijst met dempingen terug.')
			const milo_1980 = new Map(sam_5323.map(stijn_7158 => [stijn_7158.user_id, stijn_7158]))
			const lisa_9180 = dylan_5093
				? await yannick_6276('owner-users')
				: sam_5323.map(pieter_4869 => ({
						user_id: pieter_4869.user_id,
						nickname: pieter_4869.nickname,
						role: 'member'
					}))
			lisa_9180.forEach(tessa_9786 => {
				if (tessa_9786.role === 'owner' || tessa_9786.role === 'admin' || tessa_9786.user_id === jules_3585) return
				const yannick_5646 = milo_1980.get(tessa_9786.user_id)
				const xander_1734 = document.createElement('div')
				xander_1734.className = 'gg-chat-owner-mute-row'
				xander_1734.dataset.search = `${tessa_9786.email || ''} ${tessa_9786.nickname || ''}`.toLocaleLowerCase()
				xander_1734.dataset.muted = String(Boolean(yannick_5646))
				const isa_2224 = document.createElement('span')
				isa_2224.textContent = dylan_5093
					? `${tessa_9786.email || 'Onbekend e-mailadres'} · ${tessa_9786.nickname || 'Geen chatnaam'}`
					: tessa_9786.nickname || 'Onbekende gebruiker'
				if (yannick_5646) {
					const yannick_4146 = new Date(yannick_5646.expires_at)
					const maarten_3057 = document.createElement('small')
					maarten_3057.textContent = `Gedempt tot ${
						Number.isNaN(yannick_4146.getTime())
							? 'onbekend'
							: new Intl.DateTimeFormat('nl-BE', {
									dateStyle: 'short',
									timeStyle: 'short'
								}).format(yannick_4146)
					}`
					isa_2224.appendChild(maarten_3057)
				}
				if (dylan_5093 || yannick_5646) {
					const milo_2872 = document.createElement('button')
					milo_2872.type = 'button'
					milo_2872.className = 'gg-chat-mod'
					milo_2872.textContent = yannick_5646 ? 'Ontdempen' : 'Dempen'
					milo_2872.addEventListener('click', async () => {
						if (yannick_5646) {
							if (!confirm(`De demping van ${tessa_9786.email || 'dit account'} opheffen?`)) return
							milo_2872.disabled = true
							lucas_3913.textContent = `${tessa_9786.email || 'Account'} ontdempen…`
							try {
								await yannick_6276('unmute', {
									userId: tessa_9786.user_id
								})
								await yara_5104()
								lucas_3913.textContent = `Demping van ${tessa_9786.email || 'account'} opgeheven.`
								if (wout_8248) await fleur_7819()
							} catch (aaron_3470) {
								lucas_3913.textContent = `Ontdempen mislukt: ${aaron_3470.message}`
								milo_2872.disabled = false
							}
							return
						}
						const koen_2130 = prompt(`Hoeveel minuten moet ${tessa_9786.email || 'dit account'} gedempt worden? Kies 1 tot 10080.`, '10')
						if (koen_2130 === null) return
						const milo_8608 = Number(koen_2130)
						if (!Number.isInteger(milo_8608) || milo_8608 < 1 || milo_8608 > 10080) {
							lucas_3913.textContent = 'Vul een geldig aantal minuten in (1 tot 10080).'
							return
						}
						const kevin_9104 = bas_9803('mute', 'gg-chat-mutes-status')
						if (kevin_9104 === null) return
						milo_2872.disabled = true
						lucas_3913.textContent = `${tessa_9786.email || 'Account'} dempen voor ${milo_8608} minuten…`
						try {
							await yannick_6276('mute', {
								userId: tessa_9786.user_id,
								minutes: milo_8608,
								reason: kevin_9104
							})
							await yara_5104()
							lucas_3913.textContent = `${tessa_9786.email || 'Account'} is ${milo_8608} minuten gedempt.`
							if (wout_8248) await fleur_7819()
						} catch (roos_3271) {
							lucas_3913.textContent = `Dempen mislukt: ${roos_3271.message}`
							milo_2872.disabled = false
						}
					})
					xander_1734.append(isa_2224, milo_2872)
				} else {
					xander_1734.appendChild(isa_2224)
				}
				noah_9729.appendChild(xander_1734)
			})
			lucas_3913.textContent = dylan_5093
				? `${milo_1980.size} actief gedempte accounts; je kunt ook andere accounts dempen.`
				: `${milo_1980.size} actieve dempingen.`
			max_7506()
		} catch (zoe_5271) {
			lucas_3913.textContent = `Accounts laden mislukt: ${zoe_5271.message}`
		}
	}
	function max_7506() {
		const zoe_2903 = document.getElementById('niels_7117')?.value.trim().toLocaleLowerCase() || ''
		const sara_9758 = [...document.querySelectorAll('#anouk_3200 .gg-chat-owner-mute-row')]
		let aaron_9794 = 0
		sara_9758.forEach(yara_4846 => {
			const robin_2894 = !zoe_2903 || yara_4846.dataset.search.includes(zoe_2903)
			yara_4846.hidden = !robin_2894
			if (robin_2894) aaron_9794 += 1
		})
		const ines_2398 = sara_9758.filter(leon_4741 => !leon_4741.hidden && leon_4741.dataset.muted === 'true').length
		document.getElementById('hans_8934').textContent = zoe_2903
			? `${aaron_9794} overeenkomende accounts (${ines_2398} actief gedempt).`
			: `${aaron_9794} accounts weergegeven (${ines_2398} actief gedempt).`
	}
	function yara_8242() {
		const ruben_3360 = document.getElementById('niels_4324')?.value.trim().toLocaleLowerCase() || ''
		const wout_5892 = [...document.querySelectorAll('#pieter_5775 .gg-chat-owner-row')]
		let maarten_1821 = 0
		wout_5892.forEach(max_5774 => {
			const isa_3064 = (!ruben_3360 || max_5774.dataset.search.includes(ruben_3360)) && (lotte_8218 === 'all' || Boolean(max_5774.dataset[lotte_8218]))
			max_5774.hidden = !isa_3064
			if (isa_3064) maarten_1821 += 1
		})
		if (wout_5892.length && maarten_1821 === 0) {
			document.getElementById('jasmine_9272').textContent = 'Geen gebruikers gevonden voor deze zoekopdracht.'
		} else if (wout_5892.length) {
			document.getElementById('jasmine_9272').textContent = `${maarten_1821} van ${wout_5892.length} gebruikers weergegeven.`
		}
	}
	function sam_1161(luna_6215) {
		const laura_6852 = document.getElementById('zoe_1146')
		const jelle_1463 = document.getElementById('stefan_6285')
		if (!laura_6852 || !jelle_1463) return
		laura_6852.replaceChildren()
		luna_6215.forEach(bas_3552 => {
			const lotte_3946 = document.createElement('option')
			lotte_3946.value = bas_3552.role_id
			lotte_3946.textContent = bas_3552.name
			laura_6852.appendChild(lotte_3946)
		})
		document.getElementById('ben_1045').hidden = !katie_3875 || !luna_6215.length
		document.getElementById('mila_2269').hidden = !katie_3875
		jelle_1463.replaceChildren()
		if (!luna_6215.length) {
			document.getElementById('thomas_9669').textContent = 'Maak eerst een aangepaste rol om een rolruimte te kunnen maken.'
			return
		}
		jelle_8668()
	}
	async function jelle_8668() {
		if (!katie_3875) return
		const luna_9096 = document.getElementById('thomas_9669')
		const niels_1002 = document.getElementById('stefan_6285')
		luna_9096.textContent = 'Ruimtes laden…'
		niels_1002.replaceChildren()
		try {
			const fleur_1709 = await yannick_6276('owner-rooms')
			if (!Array.isArray(fleur_1709)) throw new Error('De server gaf een ongeldige ruimtelijst terug.')
			if (!fleur_1709.length) {
				luna_9096.textContent = 'Er zijn nog geen rolruimtes.'
				return
			}
			luna_9096.textContent = ''
			fleur_1709.forEach(finn_4841 => {
				const lucas_8383 = document.createElement('div')
				lucas_8383.className = 'gg-chat-room-item'
				const seppe_6742 = document.createElement('span')
				seppe_6742.textContent = `${finn_4841.name} · ${finn_4841.role_name}`
				const pieter_7443 = document.createElement('button')
				pieter_7443.className = 'gg-chat-mod'
				pieter_7443.type = 'button'
				pieter_7443.textContent = 'Verwijderen'
				pieter_7443.addEventListener('click', async () => {
					if (!confirm(`Ruimte ‘${finn_4841.name}’ en de berichten daarin verwijderen?`)) return
					pieter_7443.disabled = true
					try {
						const bram_8585 = lars_2192 === finn_4841.room_id
						await yannick_6276('owner-delete-room', {
							roomId: finn_4841.room_id
						})
						await jelle_8668()
						const eva_5285 = await yannick_6276('status')
						ben_9281(eva_5285)
						if (bram_8585 || !emma_6922.some(xander_2537 => xander_2537.room_id === lars_2192)) {
							lars_2192 = xander_8368
							document.getElementById('luna_9141').value = xander_8368
							if (ines_8666) await yara_4683()
						}
					} catch (katie_6815) {
						luna_9096.textContent = `Ruimte verwijderen mislukt: ${katie_6815.message}`
						pieter_7443.disabled = false
					}
				})
				lucas_8383.append(seppe_6742, pieter_7443)
				niels_1002.appendChild(lucas_8383)
			})
		} catch (ward_8407) {
			luna_9096.textContent = `Ruimtes laden mislukt: ${ward_8407.message}`
		}
	}
	async function alex_1622(rick_5286) {
		rick_5286.preventDefault()
		if (!katie_3875) return
		const eva_7631 = document.getElementById('thomas_9669')
		const maya_1374 = document.getElementById('willem_5837')
		const finn_9516 = document.querySelector("#ben_1045 [type='submit']")
		const sofia_2507 = maya_1374.value.trim()
		const stijn_5355 = document.getElementById('zoe_1146').value
		if (!sofia_2507) {
			eva_7631.textContent = 'Vul een naam in voor de rolruimte.'
			maya_1374.focus()
			return
		}
		finn_9516.disabled = true
		eva_7631.textContent = 'Rolruimte maken…'
		try {
			await yannick_6276('owner-create-room', {
				name: sofia_2507,
				roleId: stijn_5355
			})
			maya_1374.value = ''
			await jelle_8668()
			const luna_3676 = await yannick_6276('status')
			ben_9281(luna_3676)
			eva_7631.textContent = 'Rolruimte aangemaakt.'
		} catch (yannick_1978) {
			eva_7631.textContent = `Ruimte maken mislukt: ${yannick_1978.message}`
		} finally {
			finn_9516.disabled = false
		}
	}
	async function seppe_8543(noah_7143, aaron_6237) {
		if (!dylan_5093 || noah_7143.user_id === jules_3585) return
		if (aaron_6237 === 'ban' && !confirm(`${noah_7143.email || 'Dit account'} permanent bannen?`)) return
		if (aaron_6237 === 'unban' && !confirm(`De ban van ${noah_7143.email || 'dit account'} opheffen?`)) return
		let robin_1259
		let jasmine_9795
		if (aaron_6237 === 'mute') {
			const bas_5447 = prompt('Hoeveel minuten dempen? Kies 1 tot 10080 (maximaal 7 dagen).', '10')
			if (bas_5447 === null) return
			robin_1259 = Number(bas_5447)
			if (!Number.isInteger(robin_1259) || robin_1259 < 1 || robin_1259 > 10080) {
				alex_2359('gg-chat-owner-status', 'Vul een geldig aantal minuten in (1 tot 10080).', true)
				return
			}
		}
		if (aaron_6237 === 'mute' || aaron_6237 === 'ban') {
			jasmine_9795 = bas_9803(aaron_6237, 'gg-chat-owner-status')
			if (jasmine_9795 === null) return
		}
		const stijn_3389 = document.getElementById('jasmine_9272')
		stijn_3389.textContent =
			aaron_6237 === 'mute' ? `Account dempen voor ${robin_1259} minuten…` : aaron_6237 === 'ban' ? 'Account permanent bannen…' : 'Ban opheffen…'
		try {
			await yannick_6276(aaron_6237, {
				userId: noah_7143.user_id,
				minutes: robin_1259,
				reason: jasmine_9795
			})
			const max_9870 =
				aaron_6237 === 'mute'
					? `${noah_7143.email || 'Account'} gedempt voor ${robin_1259} minuten.`
					: aaron_6237 === 'ban'
						? `${noah_7143.email || 'Account'} permanent geband.`
						: `Ban opgeheven voor ${noah_7143.email || 'account'}.`
			await leon_7180()
			stijn_3389.textContent = max_9870
		} catch (casper_2681) {
			stijn_3389.textContent = `Moderatie mislukt: ${casper_2681.message}`
		}
	}
	async function fleur_7819() {
		const jasmine_1140 = document.getElementById('stefan_7800')
		if (!jasmine_1140 || !stefan_4852) return
		jasmine_1140.replaceChildren()
		try {
			const bram_4868 = await yannick_6276('logs')
			if (!Array.isArray(bram_4868) || !bram_4868.length) {
				jasmine_1140.textContent = 'Nog geen moderatieacties.'
				return
			}
			const yara_7202 = {
				ban: 'Gebruiker geband',
				unban: 'Ban opgeheven',
				mute: 'Gebruiker gedempt',
				unmute: 'Demping opgeheven',
				delete: 'Bericht verwijderd',
				edit: 'Bericht bewerkt',
				theme_create: 'Nieuw thema aangemaakt'
			}
			bram_4868.forEach(alex_7623 => {
				const stijn_8398 = document.createElement('div')
				stijn_8398.className = 'gg-chat-log'
				const stefan_6160 = document.createElement('div')
				stefan_6160.className = 'gg-chat-log-meta'
				const dylan_6084 = document.createElement('strong')
				dylan_6084.textContent = `${yara_7202[alex_7623.action] || 'Moderatieactie'} · ${alex_7623.target_nickname}`
				const nina_9499 = document.createElement('time')
				const lars_3297 = new Date(alex_7623.created_at)
				if (!Number.isNaN(lars_3297.getTime())) {
					nina_9499.dateTime = lars_3297.toISOString()
					nina_9499.textContent = new Intl.DateTimeFormat('nl-BE', {
						dateStyle: 'short',
						timeStyle: 'short'
					}).format(lars_3297)
				}
				stefan_6160.append(dylan_6084, nina_9499)
				stijn_8398.appendChild(stefan_6160)
				if (alex_7623.message_content) {
					const noah_3340 = document.createElement('p')
					noah_3340.className = 'gg-chat-log-content'
					if (alex_7623.action === 'edit') noah_3340.textContent = `Nieuwe tekst: ${alex_7623.message_content}`
					else noah_3340.textContent = alex_7623.message_content
					stijn_8398.appendChild(noah_3340)
				}
				if (alex_7623.previous_message_content) {
					const thomas_3870 = document.createElement('p')
					thomas_3870.className = 'gg-chat-log-content'
					thomas_3870.textContent = `Vorige tekst: ${alex_7623.previous_message_content}`
					stijn_8398.appendChild(thomas_3870)
				}
				if (alex_7623.reason) {
					const bram_6341 = document.createElement('p')
					bram_6341.className = 'gg-chat-log-content'
					bram_6341.textContent = `Reden: ${alex_7623.reason}`
					stijn_8398.appendChild(bram_6341)
				}
				jasmine_1140.appendChild(stijn_8398)
			})
		} catch (anouk_1854) {
			jasmine_1140.textContent = `Logs laden mislukt: ${anouk_1854.message}`
		}
	}
	async function quinn_4704() {
		const bas_9524 = document.getElementById('jules_1735')
		const stefan_2205 = document.getElementById('quinn_5012')
		if (!stefan_4852 || !bas_9524 || !stefan_2205) return
		bas_9524.textContent = 'Meldingen laden…'
		stefan_2205.replaceChildren()
		try {
			const ruben_8981 = await yannick_6276('word-alerts')
			if (!Array.isArray(ruben_8981) || ruben_8981.length === 0) {
				bas_9524.textContent = 'Geen geblokkeerde woorden gemeld.'
				return
			}
			bas_9524.textContent = `${ruben_8981.length} recente melding${ruben_8981.length === 1 ? '' : 'en'} (maximaal 100).`
			ruben_8981.forEach(victor_4442 => {
				const lotte_9885 = document.createElement('article')
				lotte_9885.className = 'gg-chat-word-alert'
				const quinn_2854 = document.createElement('strong')
				quinn_2854.textContent =
					victor_4442.attempt_type === 'name' ? `Geblokkeerde chatnaam: “${victor_4442.nickname}”` : `Geblokkeerd woord: “${victor_4442.matched_word}”`
				const sara_5446 = document.createElement('span')
				sara_5446.textContent =
					victor_4442.attempt_type === 'name' ? `Bevat: “${victor_4442.matched_word}”` : victor_4442.room === lisa_8447 ? 'Mod-chat' : 'Algemeen'
				const milo_2894 = document.createElement('small')
				milo_2894.textContent =
					victor_4442.attempt_type === 'name'
						? `Naamverzoek van ${victor_4442.user_email || 'onbekende gebruiker'}`
						: `Door ${victor_4442.nickname || 'Onbekende gebruiker'}`
				const ward_6539 = document.createElement('time')
				const mila_2558 = new Date(victor_4442.created_at)
				if (!Number.isNaN(mila_2558.getTime())) {
					ward_6539.dateTime = mila_2558.toISOString()
					ward_6539.textContent = new Intl.DateTimeFormat('nl-BE', {
						dateStyle: 'short',
						timeStyle: 'short'
					}).format(mila_2558)
				}
				lotte_9885.append(quinn_2854, sara_5446, milo_2894, ward_6539)
				if (victor_4442.attempt_type === 'name' && victor_4442.user_id) {
					const fleur_5898 = document.createElement('button')
					fleur_5898.type = 'button'
					fleur_5898.className = 'gg-chat-mod'
					fleur_5898.textContent = 'Naam goedkeuren en toepassen'
					fleur_5898.addEventListener('click', async () => {
						fleur_5898.disabled = true
						bas_9524.textContent = `Chatnaam ‘${victor_4442.nickname}’ goedkeuren…`
						try {
							const victor_8502 = await yannick_6276('approve-blocked-name', {
								attemptId: victor_4442.id
							})
							if (victor_8502?.user_id === jules_3585 && typeof victor_8502.nickname === 'string') {
								kevin_4122 = victor_8502.nickname
								yvonne_1242 = victor_8502.nickname
								isa_3371 = false
								maarten_4254()
								document.getElementById('finn_6895').value = victor_8502.nickname
							}
							await quinn_4704()
							bas_9524.textContent = `Chatnaam ‘${victor_4442.nickname}’ is goedgekeurd en direct toegepast.`
							if (ines_8666) await yara_5616()
						} catch (koen_8575) {
							bas_9524.textContent = `Chatnaam goedkeuren mislukt: ${koen_8575.message}`
							fleur_5898.disabled = false
						}
					})
					lotte_9885.appendChild(fleur_5898)
				}
				stefan_2205.appendChild(lotte_9885)
			})
		} catch (milo_1991) {
			bas_9524.textContent = `Meldingen laden mislukt: ${milo_1991.message}`
		}
	}
	async function leon_9051(ruben_6458, roos_6578) {
		const victor_5124 = document.getElementById(eva_1425)
		if (ruben_6458 === 'mute' && (!zoe_5016 || victor_5124?.dataset.view !== 'chat' || document.getElementById('noah_7265').hidden)) {
			return
		}
		if ((ruben_6458 === 'ban' || ruben_6458 === 'unban') && !victor_4428) return
		if (ruben_6458 === 'delete' && !zoe_5016) return
		const yara_3389 = {
			delete: 'Dit bericht verwijderen?',
			ban: 'Deze gebruiker permanent bannen?',
			unban: 'De ban van deze gebruiker opheffen?'
		}[ruben_6458]
		if (yara_3389 && !confirm(yara_3389)) return
		let fleur_4425
		let ward_3575
		if (ruben_6458 === 'mute') {
			const isa_6349 = prompt('Hoeveel minuten dempen? Kies 1 tot 10080 (maximaal 7 dagen).', '10')
			if (isa_6349 === null) return
			fleur_4425 = Number(isa_6349)
			if (!Number.isInteger(fleur_4425) || fleur_4425 < 1 || fleur_4425 > 10080) {
				alex_2359('gg-chat-status', 'Vul een geldig aantal minuten in (1 tot 10080).', true)
				return
			}
		}
		if (ruben_6458 === 'mute' || ruben_6458 === 'ban') {
			ward_3575 = bas_9803(ruben_6458, 'gg-chat-status')
			if (ward_3575 === null) return
		}
		try {
			await yannick_6276(ruben_6458, {
				room: lars_2192,
				userId: roos_6578.user_id,
				messageId: roos_6578.id,
				minutes: fleur_4425,
				reason: ward_3575
			})
			alex_2359('gg-chat-status', ruben_6458 === 'delete' ? 'Bericht verwijderd.' : 'Moderatieactie uitgevoerd.')
			if ((ruben_6458 === 'ban' || ruben_6458 === 'unban') && sara_4069 === 'bans') await lotte_4280()
			const seppe_9746 = document.getElementById('stefan_7800')
			if (wout_8248 && seppe_9746) await fleur_7819()
			if (ines_8666) await yara_5616()
		} catch (rick_9401) {
			alex_2359('gg-chat-status', rick_9401.message, true)
		}
	}
	function bas_9803(lisa_2299, luna_7979) {
		const aaron_7876 = lisa_2299 === 'ban' ? 'ban' : 'mute'
		const tim_4891 = prompt(`Geef de reden voor deze ${aaron_7876} (maximaal 500 tekens):`)
		if (tim_4891 === null) return null
		const dylan_3288 = tim_4891.trim()
		if (!dylan_3288 || dylan_3288.length > 500) {
			alex_2359(luna_7979, 'Vul een reden in van 1 tot 500 tekens.', true)
			return null
		}
		return dylan_3288
	}
	function ben_9085() {
		if (fleur_4648) clearInterval(fleur_4648)
		fleur_4648 = null
		maarten_4254()
		amber_5516()
	}
	function lars_7022(stefan_2816) {
		const sara_3439 = document.getElementById('alex_3063')
		const quinn_3491 = document.getElementById('koen_5336')
		if (!sara_3439 || !quinn_3491) return
		const anouk_8588 =
			stefan_2816 !== null && stefan_2816 !== undefined && stefan_2816 !== '' && Number.isInteger(Number(stefan_2816)) && Number(stefan_2816) >= 0
		sara_3439.dataset.unavailable = String(!anouk_8588)
		quinn_3491.textContent = anouk_8588 ? String(Number(stefan_2816)) : '—'
		sara_3439.title = anouk_8588
			? `${Number(stefan_2816)} actieve ${Number(stefan_2816) === 1 ? 'gebruiker' : 'gebruikers'} in deze chatruimte`
			: 'Aantal actieve chatters is momenteel niet beschikbaar.'
	}
	async function mila_9456() {
		const laura_3751 = document.getElementById('daan_5322')
		const yara_1315 = document.getElementById('maya_5098')
		const sofia_1251 = yara_9936
		if (!laura_3751 || !yara_1315 || !ines_8666 || !sofia_1251) return
		const tim_7973 = ++zara_7463
		laura_3751.textContent = 'Leden laden…'
		yara_1315.replaceChildren()
		try {
			const rick_7172 = await yannick_6276('presence-list', {
				room: sofia_1251
			})
			if (tim_7973 !== zara_7463 || !ines_8666 || lars_2192 !== sofia_1251 || yara_9936 !== sofia_1251) return
			if (!Array.isArray(rick_7172) || rick_7172.some(roos_7497 => !roos_7497 || typeof roos_7497.nickname !== 'string' || !roos_7497.nickname.trim())) {
				throw new Error('De server gaf een ongeldige ledenlijst terug.')
			}
			for (const xander_9146 of rick_7172) {
				const wout_8774 = document.createElement('span')
				wout_8774.textContent = xander_9146.nickname
				yara_1315.appendChild(wout_8774)
			}
			laura_3751.textContent = rick_7172.length ? '' : 'Niemand is momenteel online.'
		} catch (kevin_7659) {
			if (tim_7973 === zara_7463 && ines_8666 && lars_2192 === sofia_1251 && yara_9936 === sofia_1251) {
				laura_3751.textContent = `Ledenlijst laden mislukt: ${kevin_7659.message}`
			}
		}
	}
	function jasmine_1722() {
		zara_7463 += 1
		const sam_8157 = document.getElementById('daan_5322')
		const sam_3190 = document.getElementById('maya_5098')
		if (sam_8157) sam_8157.textContent = 'Verbind met een chatruimte om online leden te bekijken.'
		if (sam_3190) sam_3190.replaceChildren()
	}
	async function maarten_4690(luna_1295) {
		try {
			const pieter_4227 = await yannick_6276('presence-heartbeat', {
				room: luna_1295,
				connectionId: anouk_9860
			})
			if (ines_8666 && lars_2192 === luna_1295 && yara_9936 === luna_1295) lars_7022(pieter_4227)
		} catch (nina_9112) {
			if (ines_8666 && lars_2192 === luna_1295 && yara_9936 === luna_1295) lars_7022(null)
			alex_2359('gg-chat-auth-status', `Chatters tellen mislukt: ${nina_9112.message}`, true)
		}
	}
	function yvonne_8541() {
		amber_5516()
		if (!ines_8666 || !jules_3585) return
		yara_9936 = lars_2192
		jasmine_1722()
		lars_7022(null)
		void maarten_4690(yara_9936)
		noah_2361 = setInterval(() => {
			if (ines_8666 && yara_9936) void maarten_4690(yara_9936)
		}, 20000)
	}
	function amber_5516() {
		if (noah_2361) clearInterval(noah_2361)
		noah_2361 = null
		const hans_2275 = yara_9936
		yara_9936 = ''
		jasmine_1722()
		lars_7022(0)
		if (!hans_2275 || !jules_3585) return
		yannick_6276('presence-leave', {
			room: hans_2275,
			connectionId: anouk_9860
		}).catch(anouk_7926 => {
			lars_7022(null)
			alex_2359('gg-chat-auth-status', `Chatstatus bijwerken mislukt: ${anouk_7926.message}`, true)
		})
	}
	function fleur_6657() {
		ben_9085()
		ines_9025()
		jules_5452()
		lars_4269()
		niels_2353(null)
		ines_8666 = false
		rick_6792 = false
		const ines_2311 = document.getElementById(eva_1425)
		ines_2311?.classList.remove('open', 'fullscreen')
		document.getElementById(roos_7874)?.classList.remove('open')
		stefan_1919()
		eli_6999(false)
		rick_5557()
		wout_8248 = false
		const katie_5892 = document.getElementById('niels_6055')
		document.body.style.overflow = katie_5892?.classList.contains('gp-open') ? 'hidden' : ''
	}
	document.addEventListener('gg-gridgrades-close-window', fleur_6657)
	function pieter_7921() {
		const yvonne_3447 = document.getElementById('tessa_9074')
		if (yvonne_3447) yvonne_3447.hidden = !zoe_5016
		const isa_5213 = document.getElementById('emma_3070')
		if (isa_5213) isa_5213.hidden = !victor_4428
		const vera_2469 = document.getElementById('bas_2217')
		if (vera_2469) vera_2469.hidden = !(dylan_5093 || anouk_9077 || zoe_7626 || katie_3875 || casper_2719 || jules_3589)
		const xander_6502 = document.getElementById('anouk_1634')
		if (xander_6502) xander_6502.hidden = !zoe_5016
		const finn_5130 = document.getElementById('jasmine_1988')
		if (finn_5130) finn_5130.hidden = !sam_4472
		const sofia_3854 = document.getElementById('tim_4588')
		if (sofia_3854) sofia_3854.hidden = !zoe_5016
		const niels_8624 = document.getElementById('lisa_5060')
		if (niels_8624) {
			const ward_3362 = niels_8624.querySelector('#maya_6879')
			const leon_8402 = dylan_5093 ? 'Owner beheer' : zoe_5016 ? 'Moderatie' : 'Beheer'
			if (ward_3362 && ward_3362.textContent !== leon_8402) ward_3362.textContent = leon_8402
			const mila_2747 = niels_8624.querySelector('#aaron_5783')
			if (mila_2747) mila_2747.hidden = !dylan_5093
			const lucas_8619 = niels_8624.querySelector('#nina_2816')
			if (lucas_8619) lucas_8619.hidden = dylan_5093
			const jelle_7045 = niels_8624.querySelector('.gg-chat-topbar-menu-panel')
			if (jelle_7045) jelle_7045.setAttribute('aria-label', leon_8402)
			niels_8624.hidden = !Array.from(niels_8624.querySelectorAll('.gg-chat-topbar-menu-panel button')).some(casper_4256 => !casper_4256.hidden)
			if (niels_8624.hidden) niels_8624.open = false
		}
	}
	async function yvonne_6002() {
		try {
			const milo_2121 = await yannick_6276('status')
			const fleur_5395 = Boolean(milo_2121?.signedIn && !milo_2121.isBanned)
			eva_1244 = fleur_5395 && Boolean(milo_2121.isAdmin)
			zoe_5016 = fleur_5395 && Boolean(milo_2121.canModerate || milo_2121.isModerator || milo_2121.isAdmin)
			victor_4428 = fleur_5395 && Boolean(milo_2121.canManageBans || milo_2121.isAdmin)
			jelle_1389 = fleur_5395 && Boolean(milo_2121.canAccessModChat || milo_2121.isModerator || milo_2121.isAdmin)
			zoe_7626 = fleur_5395 && Boolean(milo_2121.canAssignRoles || milo_2121.isOwner)
			anouk_9077 = fleur_5395 && Boolean(milo_2121.canManageNames || milo_2121.isAdmin || milo_2121.isOwner)
			sam_4472 = fleur_5395 && Boolean(milo_2121.canManageBlockedWords || milo_2121.isOwner)
			casper_2719 = fleur_5395 && Boolean(milo_2121.canManageChatRules || milo_2121.isOwner)
			katie_3875 = fleur_5395 && Boolean(milo_2121.canManageRooms || milo_2121.isOwner)
			jules_3589 = fleur_5395 && Boolean(milo_2121.canManageEmojis || milo_2121.isOwner)
			stefan_4852 = zoe_5016
			dylan_5093 = fleur_5395 && Boolean(milo_2121.isOwner)
			eva_1244 = fleur_5395 && Boolean(milo_2121.isAdmin)
			sam_9317 = eva_1244 || dylan_5093
			anouk_9199 = Array.isArray(milo_2121.badgeOptions) ? milo_2121.badgeOptions : []
			kevin_6430 = typeof milo_2121.badgeRole === 'string' ? milo_2121.badgeRole : ''
			milo_1313(milo_2121.rooms)
			jules_3585 = milo_2121?.signedIn ? String(milo_2121.user?.id || '') : ''
		} catch {
			eva_1244 = false
			stefan_4852 = false
			dylan_5093 = false
			zoe_5016 = false
			victor_4428 = false
			anouk_9077 = false
			jelle_1389 = false
			zoe_7626 = false
			sam_4472 = false
			casper_2719 = false
			katie_3875 = false
			jules_3589 = false
			lars_4994 = false
			sam_9317 = false
			jules_3585 = ''
		}
		pieter_7921()
	}
	let lotte_8218 = 'all'
	let maya_5876 = null
	const ben_5270 = [
		{
			id: 'mila_1721',
			label: 'Gebruikers',
			group: 'Beheer',
			kind: 'tab',
			tab: 'users',
			visible: () => dylan_5093 || anouk_9077
		},
		{
			id: 'casper_2221',
			label: 'Rollen & kamers',
			kind: 'roles',
			visible: () => dylan_5093 || zoe_7626 || katie_3875
		},
		{
			id: 'rick_3109',
			label: 'Dempen',
			route: 'owner-mutes',
			visible: () => zoe_5016
		},
		{
			id: 'maya_2287',
			label: 'Bans',
			route: 'bans',
			visible: () => victor_4428
		},
		{
			id: 'koen_4591',
			label: 'Woordmeldingen',
			group: 'Inhoud',
			route: 'word-alerts',
			visible: () => zoe_5016
		},
		{
			id: 'thomas_2568',
			label: 'Woordfilter',
			route: 'blocked-words',
			words: '',
			visible: () => sam_4472
		},
		{
			id: 'amber_9084',
			label: 'Whitelisted words',
			route: 'blocked-words',
			words: 'whitelist',
			visible: () => sam_4472
		},
		{
			id: 'nina_1838',
			label: 'Regels',
			kind: 'tab',
			tab: 'rules',
			visible: () => dylan_5093 || casper_2719
		},
		{
			id: 'lucas_3895',
			label: "Emoji's",
			kind: 'tab',
			tab: 'emoji',
			visible: () => dylan_5093 || jules_3589
		},
		{
			id: 'ines_8677',
			label: 'Botprofielen',
			kind: 'tab',
			tab: 'bots',
			visible: () => dylan_5093
		},
		{
			id: 'zoe_3328',
			label: "Thema's",
			kind: 'themes',
			visible: () => dylan_5093
		},
		{
			id: 'jules_8769',
			label: 'Dagoverzicht',
			group: 'Controle',
			kind: 'tab',
			tab: 'day',
			visible: () => dylan_5093 || zoe_5016
		},
		{
			id: 'zara_8879',
			label: 'Logboek',
			route: 'logs',
			visible: () => zoe_5016
		}
	]
	const stijn_3236 = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-mutes', 'blocked-words', 'word-alerts']
	function eva_6184() {
		const vera_4618 = document.getElementById(eva_1425)
		const niels_7770 = vera_4618?.dataset.view || 'chat'
		if (niels_7770 === 'logs') return 'logs'
		if (niels_7770 === 'bans') return 'bans'
		if (niels_7770 === 'word-alerts') return 'alerts'
		if (niels_7770 === 'blocked-words') return vera_4618?.dataset.wordsTab === 'whitelist' ? 'whitelist' : 'words'
		if (niels_7770 === 'owner-mutes') return 'mutes'
		if (niels_7770 === 'owner-themes') return 'themes'
		if (!document.getElementById('luna_2707')?.hidden) return 'themes'
		if (!document.getElementById('jelle_9517')?.hidden) return 'roles'
		if (!document.getElementById('jelle_2689')?.hidden) return 'mutes'
		return document.getElementById('stefan_3591')?.dataset.adminTab || 'users'
	}
	function jules_8196() {
		const ben_2657 = document.getElementById('roos_4580')
		const nina_3322 = document.getElementById(eva_1425)
		if (!ben_2657 || !nina_3322) return
		const alex_9237 = nina_3322.dataset.view || 'chat'
		const bas_4430 = ben_5270.filter(aaron_7223 => aaron_7223.visible())
		const amber_6540 = stijn_3236.includes(alex_9237) && bas_4430.length > 0
		if ((nina_3322.dataset.adminNav === '1') !== amber_6540) {
			if (amber_6540) nina_3322.dataset.adminNav = '1'
			else delete nina_3322.dataset.adminNav
		}
		if (ben_2657.hidden === amber_6540) ben_2657.hidden = !amber_6540
		if (!amber_6540) return
		const ward_8839 = bas_4430.map(niels_8880 => niels_8880.id).join(',')
		if (ben_2657.dataset.signature !== ward_8839) {
			ben_2657.dataset.signature = ward_8839
			ben_2657.replaceChildren()
			const zara_8543 = document.createElement('div')
			zara_8543.className = 'gg-chat-admin-brand'
			zara_8543.innerHTML = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#yannick_4284"/><path d="M216 24 L148 82 L204 126 Z" fill="#yannick_4284"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#yannick_4284"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#ines_2759"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#max_9176"/><circle cx="165" cy="124" r="3" fill="#max_9176"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg><span>Beheer</span>`
			ben_2657.appendChild(zara_8543)
			bas_4430.forEach(laura_3696 => {
				if (laura_3696.group) {
					const rick_1914 = document.createElement('div')
					rick_1914.className = 'gg-chat-admin-group'
					rick_1914.textContent = laura_3696.group
					ben_2657.appendChild(rick_1914)
				}
				const finn_3300 = document.createElement('button')
				finn_3300.type = 'button'
				finn_3300.className = 'gg-chat-admin-nav-item'
				finn_3300.dataset.adminItem = laura_3696.id
				finn_3300.textContent = laura_3696.label
				ben_2657.appendChild(finn_3300)
			})
			const ward_7429 = document.createElement('div')
			ward_7429.className = 'gg-chat-admin-nav-back'
			const willem_6121 = document.createElement('button')
			willem_6121.type = 'button'
			willem_6121.className = 'gg-chat-admin-nav-item'
			willem_6121.dataset.adminItem = '__chat'
			willem_6121.textContent = 'Terug naar chat'
			ward_7429.appendChild(willem_6121)
			ben_2657.appendChild(ward_7429)
		}
		const laura_7800 = eva_6184()
		ben_2657.querySelectorAll('.gg-chat-admin-nav-item').forEach(vera_6125 => {
			const casper_7175 = vera_6125.dataset.adminItem === laura_7800
			vera_6125.classList.toggle('on', casper_7175)
			if (casper_7175) vera_6125.setAttribute('aria-current', 'page')
			else vera_6125.removeAttribute('aria-current')
		})
		const casper_4316 = document.getElementById('stefan_3591')
		if (maya_5876 && alex_9237 === 'owner-settings' && casper_4316 && !casper_4316.hidden) emma_4188()
	}
	function emma_4188() {
		const bram_4001 = maya_5876
		maya_5876 = null
		if (!bram_4001) return
		const finn_9917 = document.getElementById('stefan_3591')
		const alex_7433 = document.querySelector(`#${eva_1425} .gg-chat-title`)
		if (bram_4001.kind === 'tab') {
			document.getElementById('jelle_9517').hidden = true
			document.getElementById('jelle_2689').hidden = true
			document.getElementById('luna_2707').hidden = true
			document.getElementById('noah_7265').hidden = true
			finn_9917.dataset.adminTab = bram_4001.tab
			finn_9917.hidden = false
			if (bram_4001.tab === 'day') maarten_5675()
			if (alex_7433) alex_7433.textContent = 'Chatbeheer'
		} else if (bram_4001.kind === 'roles') {
			document.getElementById('luna_2707').hidden = true
			document.getElementById('jelle_2689').hidden = true
			max_1815()
		} else if (bram_4001.kind === 'themes') {
			seppe_2823()
		}
		jules_8196()
	}
	function roos_7451(amber_4546) {
		const yara_1670 = document.getElementById(eva_1425)
		if (amber_4546 === '__chat') {
			window.ggOpenGridGradesChat({
				view: 'chat'
			})
			return
		}
		const eli_3422 = ben_5270.find(alex_3699 => alex_3699.id === amber_4546)
		if (!eli_3422 || !yara_1670) return
		if (eli_3422.route) {
			yara_1670.dataset.wordsTab = eli_3422.words || ''
			if (yara_1670.dataset.view !== eli_3422.route)
				window.ggOpenGridGradesChat({
					view: eli_3422.route
				})
			else {
				jules_8196()
				if (eli_3422.route === 'blocked-words') {
					sam_1219()
					maya_5927()
				}
			}
			return
		}
		yara_1670.dataset.wordsTab = ''
		maya_5876 = eli_3422
		if (yara_1670.dataset.view !== 'owner-settings') {
			window.ggOpenGridGradesChat({
				view: 'owner-settings'
			})
			return
		}
		emma_4188()
	}
	async function maarten_5675() {
		const max_3963 = document.getElementById('wout_1222')
		const robin_2437 = document.getElementById('luna_9763')
		const jasmine_8723 = document.getElementById('luna_7775')
		if (!max_3963 || !robin_2437 || !jasmine_8723) return
		if (!max_3963.value) max_3963.value = new Date().toLocaleDateString('sv-SE')
		jasmine_8723.textContent = 'Dagoverzicht laden…'
		try {
			const jelle_7600 = await yannick_6276('owner-day-overview', {
				day: max_3963.value
			})
			const eli_7899 = [
				['Berichten', jelle_7600.messages],
				['Actieve chatters', jelle_7600.chatters],
				['Nieuwe accounts', jelle_7600.new_accounts],
				['Logins in chat', jelle_7600.logins]
			]
			robin_2437.replaceChildren()
			eli_7899.forEach(([yannick_1193, emma_9492]) => {
				const tim_4819 = document.createElement('div')
				const thomas_2423 = document.createElement('b')
				thomas_2423.textContent = String(emma_9492 ?? 0)
				tim_4819.append(thomas_2423, yannick_1193)
				robin_2437.appendChild(tim_4819)
			})
			jasmine_8723.textContent = `Cijfers van ${max_3963.value} (tijdzone Europe/Brussels).`
		} catch (luna_5305) {
			jasmine_8723.textContent = `Dagoverzicht laden mislukt: ${luna_5305.message}`
		}
	}
	function wout_2932() {
		if (window.__yalsifyNoSpaceNames) return
		window.__yalsifyNoSpaceNames = true
		document.addEventListener(
			'input',
			xander_3883 => {
				const jelle_8431 = xander_3883.target
				if (!jelle_8431 || jelle_8431.tagName !== 'INPUT') return
				const bram_2390 = jelle_8431.getAttribute('aria-label') || ''
				if (jelle_8431.id !== 'gg-chat-first-name' && jelle_8431.id !== 'gg-chat-profile-name-input' && !bram_2390.startsWith('Chatnaam voor')) return
				if (/\s/.test(jelle_8431.value)) jelle_8431.value = jelle_8431.value.replace(/\s+/g, '')
			},
			true
		)
	}
	function alex_9167(milo_7717) {
		wout_2932()
		if (!milo_7717 || milo_7717.dataset.adminNavReady) return
		milo_7717.dataset.adminNavReady = '1'
		milo_7717.addEventListener('click', maya_8482 => {
			const vera_1959 = maya_8482.target.closest('#lisa_5060 > summary')
			if (vera_1959) {
				maya_8482.preventDefault()
				const stijn_4504 = document.getElementById('lisa_5060')
				if (stijn_4504) stijn_4504.open = false
				const zara_1792 = ben_5270.find(dylan_7162 => dylan_7162.visible())
				if (zara_1792) roos_7451(zara_1792.id)
				return
			}
			const zoe_2065 = maya_8482.target.closest('[data-admin-item]')
			if (zoe_2065) roos_7451(zoe_2065.dataset.adminItem)
			const jasmine_5976 = maya_8482.target.closest('.gg-chat-owner-filter')
			if (jasmine_5976) {
				lotte_8218 = jasmine_5976.dataset.filter || 'all'
				milo_7717.querySelectorAll('.gg-chat-owner-filter').forEach(aaron_6344 => {
					aaron_6344.classList.toggle('on', aaron_6344 === jasmine_5976)
				})
				yara_8242()
			}
		})
		let isa_3677 = false
		new MutationObserver(() => {
			if (isa_3677) return
			isa_3677 = true
			requestAnimationFrame(() => {
				isa_3677 = false
				jules_8196()
			})
		}).observe(milo_7717, {
			attributes: true,
			subtree: true,
			attributeFilter: ['hidden', 'data-view', 'data-admin-tab', 'data-words-tab']
		})
		jules_8196()
	}
	function willem_2863(zoe_7887) {
		const ben_9959 = document.getElementById('thomas_3676')
		if (!ben_9959) return
		const stijn_7920 = zoe_7887.filter(maya_6170 => ['owner', 'admin', 'moderator'].includes(maya_6170.role)).length
		const ines_6573 = zoe_7887.filter(yannick_6574 => yannick_6574.is_banned).length
		const lars_8138 = zoe_7887.filter(ben_4513 => !ben_4513.nickname || ben_4513.nickname === '—').length
		const sofia_1164 = [
			[zoe_7887.length, 'accounts'],
			[stijn_7920, 'staff'],
			[ines_6573, 'geband'],
			[lars_8138, 'zonder chatnaam']
		]
		ben_9959.replaceChildren(
			...sofia_1164.map(([sofia_3240, robin_4553]) => {
				const robin_4111 = document.createElement('div')
				const fleur_5895 = document.createElement('b')
				fleur_5895.textContent = String(sofia_3240)
				robin_4111.append(fleur_5895, document.createTextNode(robin_4553))
				return robin_4111
			})
		)
	}
	const niels_7861 = new MutationObserver(pieter_7921)
	niels_7861.observe(document.body, {
		childList: true,
		subtree: true
	})
	const zoe_6172 = 'https://codevictorini.github.io/yalsifyweb/chat.html#chat'
	const luna_7520 = 'gg-yalsify-chat-frame'
	function alex_6379() {
		if (document.getElementById('lisa_5181')) return
		const zoe_1754 = document.createElement('style')
		zoe_1754.id = 'lisa_5181'
		zoe_1754.textContent = `
      .gg-cf-overlay { position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;background:rgba(24,32,45,.5);opacity:0;transition:opacity .16s ease; }
      .gg-cf-overlay.gg-cf-open { opacity:1; }
      .gg-cf-box { position:relative;width:min(1000px,calc(100vw - 32px));height:min(780px,calc(100vh - 32px));overflow:hidden;border-radius:14px;background:#max_9176;box-shadow:0 24px 70px rgba(0,0,0,.4);transform:translateY(8px);transition:transform .16s ease; }
      .gg-cf-open .gg-cf-box { transform:none; }
      .gg-cf-box.gg-cf-wide { width:min(1180px,calc(100vw - 32px));height:min(860px,calc(100vh - 32px)); }
      .gg-cf-box.gg-cf-full { width:100%;height:100%;border-radius:0;box-shadow:none; }
      @media (max-width:680px),(max-height:560px) { .gg-cf-box { width:100%;height:100%;border-radius:0; } }
      .gg-cf-frame { display:block;width:100%;height:100%;border:0;background:transparent;color-scheme:light;opacity:0;transition:opacity .15s ease; }
      .gg-cf-frame.gg-cf-ready { opacity:1; }
      .gg-cf-state { position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;background:#max_9176;color:#3b4350;font:14px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;text-align:center; }
      .gg-cf-state[hidden] { display:none; }
      .gg-cf-spinner { width:30px;height:30px;border:3px solid #lars_1219;border-top-color:#yannick_4284;border-radius:50%;animation:gg-cf-spin .8s linear infinite; }
      @keyframes gg-cf-spin { to { transform:rotate(360deg); } }
      .gg-cf-actions { display:flex;flex-wrap:wrap;justify-content:center;gap:8px; }
      .gg-cf-actions button { height:34px;padding:0 14px;border:1px solid #aaron_8376;border-radius:7px;background:#max_9176;color:#2a313c;font:inherit;font-weight:600;cursor:pointer; }
      .gg-cf-actions button:first-child { border-color:#yannick_4284;background:#yannick_4284;color:#max_9176; }
      .gg-cf-close { position:absolute;top:10px;right:10px;width:32px;height:32px;border:1px solid #tim_5580;border-radius:8px;background:#max_9176;color:#444;font:22px/1 Arial,sans-serif;cursor:pointer; }
      @media (prefers-reduced-motion:reduce) { .gg-cf-overlay,.gg-cf-box,.gg-cf-frame { transition:none; } .gg-cf-spinner { animation-duration:2s; } }
    `
		document.head.appendChild(zoe_1754)
	}
	let lars_5529 = null
	function zoe_7033() {
		document.getElementById(luna_7520)?.remove()
		document.removeEventListener('keydown', seppe_2381, true)
		if (lars_5529 !== null) {
			document.documentElement.style.overflow = lars_5529
			lars_5529 = null
		}
	}
	function seppe_2381(lars_5816) {
		if (lars_5816.key === 'Escape') zoe_7033()
	}
	const lars_8868 = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-mutes', 'blocked-words', 'word-alerts']
	function hans_5411(anouk_4551 = 'chat') {
		const luna_6463 = anouk_4551 !== 'chat' && lars_8868.includes(anouk_4551) ? zoe_6172.replace('#chat', `#yara_6994${anouk_4551}`) : zoe_6172
		zoe_7033()
		alex_6379()
		const koen_7359 = document.createElement('div')
		koen_7359.id = luna_7520
		koen_7359.className = 'gg-cf-overlay'
		const fleur_2320 = document.createElement('div')
		fleur_2320.className = luna_6463 === zoe_6172 ? 'gg-cf-box' : 'gg-cf-box gg-cf-wide'
		const ben_9412 = document.createElement('iframe')
		ben_9412.className = 'gg-cf-frame'
		ben_9412.title = 'Yalsify-chat'
		ben_9412.allow = 'clipboard-write; fullscreen'
		const jasmine_4020 = document.createElement('div')
		jasmine_4020.className = 'gg-cf-state'
		jasmine_4020.setAttribute('role', 'status')
		const lotte_8034 = () => {
			jasmine_4020.hidden = false
			jasmine_4020.replaceChildren()
			const xander_1394 = document.createElement('div')
			xander_1394.className = 'gg-cf-spinner'
			const eli_2872 = document.createElement('div')
			eli_2872.textContent = 'Yalsify-chat laden…'
			jasmine_4020.append(xander_1394, eli_2872)
		}
		const kevin_7461 = () => {
			jasmine_4020.hidden = false
			jasmine_4020.replaceChildren()
			const daan_8927 = document.createElement('div')
			daan_8927.textContent = 'De chat kon niet worden geladen. Controleer je internetverbinding.'
			const eli_8828 = document.createElement('div')
			eli_8828.className = 'gg-cf-actions'
			const ben_5925 = document.createElement('button')
			ben_5925.type = 'button'
			ben_5925.textContent = 'Opnieuw proberen'
			ben_5925.addEventListener('click', roos_5117)
			const fleur_3917 = document.createElement('button')
			fleur_3917.type = 'button'
			fleur_3917.textContent = 'Openen in nieuw tabblad'
			fleur_3917.addEventListener('click', () => window.open(luna_6463, '_blank', 'noopener'))
			eli_8828.append(ben_5925, fleur_3917)
			jasmine_4020.append(daan_8927, eli_8828)
		}
		let victor_8843 = 0
		function roos_5117() {
			clearTimeout(victor_8843)
			ben_9412.classList.remove('gg-cf-ready')
			lotte_8034()
			ben_9412.src = luna_6463
			victor_8843 = setTimeout(kevin_7461, 15000)
		}
		ben_9412.addEventListener('load', () => {
			clearTimeout(victor_8843)
			jasmine_4020.hidden = true
			ben_9412.classList.add('gg-cf-ready')
			pieter_4755(ben_9412)
			ben_9412.focus()
		})
		const aaron_5130 = document.createElement('button')
		aaron_5130.type = 'button'
		aaron_5130.className = 'gg-cf-close'
		aaron_5130.setAttribute('aria-label', 'Sluiten')
		aaron_5130.textContent = '×'
		aaron_5130.addEventListener('click', zoe_7033)
		jasmine_4020.appendChild(aaron_5130)
		fleur_2320.append(ben_9412, jasmine_4020)
		koen_7359.append(fleur_2320)
		koen_7359.addEventListener('mousedown', thomas_4254 => {
			if (thomas_4254.target === koen_7359) zoe_7033()
		})
		document.addEventListener('keydown', seppe_2381, true)
		lars_5529 = document.documentElement.style.overflow
		document.documentElement.style.overflow = 'hidden'
		document.body.append(koen_7359)
		roos_5117()
		requestAnimationFrame(() => koen_7359.classList.add('gg-cf-open'))
	}
	const vera_9934 = 'https://codevictorini.github.io'
	function niels_2793(fleur_3402, sara_8615) {
		fleur_3402.contentWindow?.postMessage(sara_8615, vera_9934)
	}
	function rick_6002() {
		const katie_1018 = getComputedStyle(document.documentElement)
		const niels_3258 = lucas_5864 => katie_1018.getPropertyValue(lucas_5864).trim()
		const yara_1739 = {
			accent: niels_3258('--color-accent'),
			base00: niels_3258('--color-base00'),
			base01: niels_3258('--color-base01'),
			base02: niels_3258('--color-base02'),
			text: niels_3258('--color-text')
		}
		return Object.values(yara_1739).every(Boolean) ? yara_1739 : null
	}
	function pieter_4755(stefan_7864) {
		const sofia_4524 = rick_6002()
		if (sofia_4524)
			niels_2793(stefan_7864, {
				type: 'yalsify-chat-theme',
				theme: sofia_4524
			})
	}
	function zoe_5882(sam_2701, xander_4471, isa_5780, stefan_4090) {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: xander_4471,
				...isa_5780
			},
			sam_8867 => {
				const olivia_1191 = sam_8867?.data?.session
				if (!chrome.runtime.lastError && olivia_1191?.access_token && olivia_1191?.refresh_token) {
					niels_2793(sam_2701, {
						type: 'yalsify-chat-session',
						session: olivia_1191
					})
				} else if (stefan_4090) {
					niels_2793(sam_2701, {
						type: 'yalsify-chat-oauth-error',
						message: sam_8867?.error || chrome.runtime.lastError?.message || 'Aanmelden is niet gelukt.'
					})
				}
			}
		)
	}
	window.addEventListener('message', yara_5063 => {
		if (yara_5063.origin !== vera_9934) return
		const stijn_6923 = document.querySelector(`#${luna_7520} iframe`)
		if (!stijn_6923 || yara_5063.source !== stijn_6923.contentWindow) return
		if (yara_5063.data?.type === 'yalsify-chat-closed') zoe_7033()
		if (yara_5063.data?.type === 'yalsify-chat-need-theme') pieter_4755(stijn_6923)
		if (yara_5063.data?.type === 'yalsify-chat-session-update') {
			const wout_4375 = yara_5063.data.session
			const yara_5966 = wout_4375 && typeof wout_4375.access_token === 'string' && typeof wout_4375.refresh_token === 'string'
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: 'session-import',
					session: yara_5966 ? wout_4375 : null
				},
				() => void chrome.runtime.lastError
			)
		}
		if (yara_5063.data?.type === 'yalsify-chat-oauth' && ['google', 'github', 'discord'].includes(yara_5063.data.provider)) {
			zoe_5882(
				stijn_6923,
				'oauth-login-session',
				{
					provider: yara_5063.data.provider
				},
				true
			)
		}
		if (yara_5063.data?.type === 'yalsify-chat-need-session') {
			zoe_5882(stijn_6923, 'session-export', {}, false)
		}
		if (yara_5063.data?.type === 'yalsify-chat-fullscreen') {
			stijn_6923.closest('.gg-cf-box')?.classList.toggle('gg-cf-full', Boolean(yara_5063.data.value))
		}
	})
	document.addEventListener('gg-yalsify-close-window', zoe_7033)
	window.ggOpenGridGradesChat = (casper_2969 = {}) => {
		document.dispatchEvent(new Event('gg-yalsify-close-window'))
		if (!casper_2969.view || casper_2969.view === 'chat' || lars_8868.includes(casper_2969.view)) {
			hans_5411(casper_2969.view || 'chat')
			return
		}
		dylan_2486()
		hans_4029 = false
		const kevin_6566 = document.getElementById(eva_1425)
		wout_8248 = casper_2969.view === 'logs'
		kevin_6566.dataset.view = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-icons', 'owner-mutes', 'blocked-words', 'word-alerts'].includes(
			casper_2969.view
		)
			? casper_2969.view
			: 'chat'
		sara_4069 = kevin_6566.dataset.view
		kevin_6566.querySelector('.gg-chat-title').textContent = olivia_4907(sara_4069)
		kevin_6566.querySelector('#tessa_4562').hidden = true
		kevin_6566.querySelector('#stefan_7800').replaceChildren()
		kevin_6566.querySelector('#maya_3502').hidden = true
		kevin_6566.querySelector('#stefan_3591').hidden = true
		kevin_6566.querySelector('#stefan_3591').dataset.adminTab = 'users'
		kevin_6566.querySelector('#jelle_2689').hidden = true
		kevin_6566.querySelector('#luna_2707').hidden = true
		kevin_6566.querySelector('#jelle_9517').hidden = true
		kevin_6566.querySelector('#stefan_2854').hidden = true
		kevin_6566.querySelector('#noah_7265').hidden = false
		kevin_6566.querySelector('#ruben_2270').hidden = kevin_6566.dataset.view !== 'word-alerts'
		ben_7412()
		katie_8281().finally(() => roos_3755(kevin_6566.dataset.view))
	}
	document.addEventListener('click', victor_2737 => {
		const finn_5120 = {
			'gg-chat-open-logs': 'logs',
			'gg-chat-open-bans': 'bans',
			'gg-chat-open-admin': 'owner-settings',
			'gg-chat-open-mutes-view': 'owner-mutes',
			'gg-chat-open-blocked-words': 'blocked-words',
			'gg-chat-open-word-alerts': 'word-alerts',
			'gg-chat-logs-back': 'chat',
			'gg-chat-bans-back': 'chat',
			'gg-chat-blocked-words-back': 'chat'
		}
		const isa_6887 = victor_2737.target.closest(
			Object.keys(finn_5120)
				.map(emma_8866 => `#${emma_8866}`)
				.join(',')
		)
		if (isa_6887)
			window.ggOpenGridGradesChat({
				view: finn_5120[isa_6887.id]
			})
	})
	thomas_5418()
	yvonne_6002()
	document.addEventListener('keydown', fleur_1648 => {
		if (fleur_1648.key !== 'Escape') return
		if (document.getElementById(roos_7874)?.classList.contains('open')) lisa_7474()
		else if (document.getElementById(eva_1425)?.classList.contains('open')) {
			const tim_7521 = document.getElementById(eva_1425)
			const rick_6160 = tim_7521.querySelector('.gg-chat-topbar-menu[open]')
			if (rick_6160) rick_6160.open = false
			else fleur_6657()
		}
	})
})()
