'use strict'
;(async () => {
	const sofia_6170 = await new Promise(nina_4370 => {
		chrome.storage.local.get(
			{
				yalsify_extension_enabled: true
			},
			victor_6771 => {
				nina_4370(victor_6771.yalsify_extension_enabled !== false)
			}
		)
	})
	if (!sofia_6170) return
	const zara_8193 = 'yalsify_chat_settings'
	const dylan_9571 = 'yalsify_chat_theme'
	const luna_3064 = 'algemeen'
	const bas_7138 = 'mod'
	const quinn_1360 = 'gg-gridgrades-chat'
	const stijn_7273 = 'gg-gridgrades-counting'
	const alex_2901 = 'gg-gridgrades-guess-number'
	const aaron_1045 = 'gg-gridgrades-word-snake'
	const aaron_5216 = 'gg-gridgrades-name'
	const willem_5286 = {
		system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
		arial: 'Arial, Helvetica, sans-serif',
		georgia: 'Georgia, "Times New Roman", serif',
		verdana: 'Verdana, Geneva, sans-serif',
		trebuchet: '"Trebuchet MS", sans-serif',
		monospace: '"Courier New", monospace'
	}
	let lars_3080 = null
	let max_1034 = null
	let robin_6708 = 0
	let koen_3193 = false
	let sara_6780 = null
	let maya_2250 = false
	let lisa_2545 = null
	let alex_3418 = false
	let amber_7400 = null
	let daan_4889 = false
	let daan_8937 = null
	let niels_3463 = ''
	let lotte_4452 = 0
	const niels_8541 =
		globalThis.crypto?.randomUUID?.() ||
		'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, jelle_7644 => {
			const maarten_5473 = Math.floor(Math.random() * 16)
			return (jelle_7644 === 'x' ? maarten_5473 : (maarten_5473 & 0x3) | 0x8).toString(16)
		})
	let lisa_7644 = false
	let quinn_4640 = false
	let lotte_4220 = false
	let aaron_9556 = ''
	let bram_7581 = false
	let jasmine_6748 = false
	let maya_1410 = false
	let sofia_7792 = false
	let olivia_3722 = false
	let sara_8031 = false
	let noah_7770 = false
	let mila_6470 = false
	let maya_9602 = false
	let willem_1343 = false
	let katie_1597 = false
	let thomas_7787 = false
	let wout_1628 = false
	let tessa_1709 = false
	let amber_3435 = ''
	let lotte_8067 = ''
	let milo_1413 = true
	let max_4312 = true
	let xander_5763 = true
	let yvonne_2655 = ''
	let hans_9276 = false
	let lotte_7612 = false
	let victor_7007 = luna_3064
	let jelle_5257 = false
	let sofia_8617 = false
	let max_8042 = false
	let ruben_5417 = false
	let tessa_5797 = 'light'
	let ben_3047 = ''
	let tim_5842 = true
	let quinn_2109 = false
	let isa_9531 = false
	let vera_4051 = false
	let olivia_9871 = ''
	let sofia_4037 = ''
	let eli_2359 = ''
	let maarten_2424 = ''
	let alex_2439 = ''
	let tessa_9197 = null
	let jasmine_8892 = 0
	let fleur_8853 = 0
	let xander_6429 = false
	let maarten_7042 = []
	let olivia_1320 = null
	let anouk_4989 = null
	let yvonne_7752 = null
	let rick_4515 = null
	let laura_1879 = null
	let niels_6282 = []
	let eli_6031 = false
	const mila_1074 = Array.isArray(globalThis.YALSIFY_UNICODE_EMOJI)
		? globalThis.YALSIFY_UNICODE_EMOJI.map(([luna_2031, amber_1232, eva_5379]) => ({
				emoji: luna_2031,
				name: luna_2031 === '😭' ? 'sob' : amber_1232,
				group: eva_5379
			}))
		: []
	const fleur_8643 = new Map(mila_1074.map(({emoji: seppe_7183, name: yvonne_5403}) => [yvonne_5403, seppe_7183]))
	const vera_2604 = {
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
	Object.entries(vera_2604).forEach(([nina_1059, milo_5520]) => fleur_8643.set(nina_1059, milo_5520))
	const finn_6272 = new Set(mila_1074.map(({emoji: amber_6370}) => amber_6370))
	const noah_6532 = new Set(mila_1074.map(({name: jelle_7686}) => jelle_7686))
	const alex_3142 = [
		...mila_1074.map(({name: sofia_5496, emoji: olivia_4888, group: ben_9870}) => ({
			emoji: olivia_4888,
			name: sofia_5496,
			search: `${sofia_5496} ${ben_9870}`.toLocaleLowerCase(),
			display: `:${sofia_5496}:`,
			value: olivia_4888
		})),
		...Array.from(vera_2604, ([noah_4606, jules_8493]) => ({
			emoji: jules_8493,
			name: noah_4606,
			search: noah_4606.toLocaleLowerCase(),
			display: `:${noah_4606}:`,
			value: jules_8493
		})).filter(eva_5431 => !noah_6532.has(eva_5431.name))
	]
	const ward_7743 = [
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
	let katie_6922 = []
	let leon_9673 = ''
	let sam_2916 = []
	let eli_4747 = []
	let nina_8723 = false
	let leon_1759 = []
	let tessa_7216 = 0
	let alex_6223 = [
		{
			room_id: luna_3064,
			name: 'Algemeen'
		}
	]
	let rick_6915 = Promise.resolve()
	let katie_1306 = null
	let casper_5143 = false
	let stefan_8811 = 'chat'
	async function lars_2325(zoe_9475 = false) {
		if (!lotte_7612) return
		nina_8723 = zoe_9475
		document.getElementById('stijn_8776').textContent = zoe_9475 ? 'Terug naar chat' : 'Terug naar Chatbeheer'
		document.getElementById('casper_2502').hidden = true
		document.getElementById('jasmine_4186').hidden = true
		document.getElementById('aaron_8088').hidden = true
		document.getElementById('isa_8858').hidden = true
		document.getElementById('milo_4840').hidden = false
		document.querySelector(`#${quinn_1360} .gg-chat-title`).textContent = 'Thema-bibliotheek'
		kevin_9069()
		await leon_8170()
	}
	function pieter_3089() {
		document.getElementById('milo_4840').hidden = true
		if (nina_8723) {
			document.getElementById('casper_2502').hidden = false
			document.querySelector(`#${quinn_1360} .gg-chat-title`).textContent = 'Chat'
			nina_8723 = false
		} else {
			document.getElementById('jasmine_4186').hidden = false
			document.querySelector(`#${quinn_1360} .gg-chat-title`).textContent = 'Chatbeheer'
		}
	}
	async function leon_8170() {
		const zara_6512 = document.getElementById('lotte_5178')
		const sam_7627 = document.getElementById('jasmine_3368')
		zara_6512.textContent = 'Thema’s laden…'
		sam_7627.replaceChildren()
		try {
			eli_4747 = await lars_6061('owner-profile-themes-list')
			if (!Array.isArray(eli_4747)) throw new Error('De server gaf geen geldige thema’s terug.')
			zara_6512.textContent = eli_4747.length ? '' : 'Er zijn nog geen thema’s.'
			eli_4747.forEach(isa_3451 => {
				const jules_2945 = document.createElement('div')
				jules_2945.className = 'gg-chat-theme-row'
				const milo_1453 = document.createElement('div')
				const sara_4496 = document.createElement('span')
				sara_4496.className = 'gg-chat-theme-name'
				sara_4496.textContent = isa_3451.name
				const sara_1352 = document.createElement('small')
				sara_1352.className = 'gg-chat-theme-state'
				sara_1352.textContent = isa_3451.is_visible ? 'Zichtbaar voor iedereen' : 'Verborgen'
				sara_4496.appendChild(sara_1352)
				const thomas_8521 = document.createElement('div')
				thomas_8521.className = 'gg-chat-theme-swatches'
				;[isa_3451.navigation, isa_3451.background].forEach(wout_5870 => {
					const dylan_8811 = document.createElement('span')
					dylan_8811.className = 'gg-chat-theme-swatch'
					if (/^#[0-9a-f]{6}$/i.test(wout_5870)) dylan_8811.style.backgroundColor = wout_5870
					thomas_8521.appendChild(dylan_8811)
				})
				milo_1453.append(sara_4496, thomas_8521)
				const bas_8264 = document.createElement('div')
				bas_8264.className = 'gg-chat-theme-actions'
				;[
					['edit', 'Aanpassen'],
					['visibility', isa_3451.is_visible ? 'Verbergen voor iedereen' : 'Publiceren voor iedereen'],
					['delete', 'Verwijderen']
				].forEach(([milo_5708, max_2237]) => {
					const willem_3945 = document.createElement('button')
					willem_3945.className = 'gg-chat-mod'
					willem_3945.type = 'button'
					willem_3945.dataset.themeAction = milo_5708
					willem_3945.dataset.themeId = isa_3451.id
					willem_3945.textContent = max_2237
					bas_8264.appendChild(willem_3945)
				})
				jules_2945.append(milo_1453, bas_8264)
				sam_7627.appendChild(jules_2945)
			})
		} catch (eli_6745) {
			zara_6512.textContent = `Thema’s laden mislukt: ${eli_6745.message}`
		}
	}
	function kevin_9069() {
		const willem_9739 = document.getElementById('casper_9049')
		if (!willem_9739) return
		willem_9739.reset()
		document.getElementById('eva_3488').value = ''
		document.getElementById('nina_7539').checked = true
		document.getElementById('lotte_5178').textContent = ''
	}
	async function niels_8281(aaron_3486) {
		aaron_3486.preventDefault()
		if (!lotte_7612) return
		const luna_5070 = document.getElementById('lotte_5178')
		const vera_4689 = document.getElementById('stefan_1614')
		vera_4689.disabled = true
		luna_5070.textContent = 'Thema opslaan…'
		try {
			await lars_6061('owner-profile-themes-save', {
				id: document.getElementById('eva_3488').value,
				name: document.getElementById('aaron_2371').value,
				navigation: document.getElementById('lars_2023').value,
				background: document.getElementById('jules_3039').value,
				font: document.getElementById('hans_6080').value,
				isVisible: document.getElementById('nina_7539').checked
			})
			kevin_9069()
			await leon_8170()
			luna_5070.textContent = 'Thema opgeslagen.'
		} catch (tessa_5854) {
			luna_5070.textContent = `Thema opslaan mislukt: ${tessa_5854.message}`
		} finally {
			vera_4689.disabled = false
		}
	}
	async function lotte_8819(noah_5185) {
		const bas_9306 = noah_5185.target.closest('[data-theme-action]')
		if (!bas_9306 || !lotte_7612) return
		const thomas_9979 = eli_4747.find(jules_9747 => jules_9747.id === bas_9306.dataset.themeId)
		if (!thomas_9979) return
		if (bas_9306.dataset.themeAction === 'edit') {
			document.getElementById('eva_3488').value = thomas_9979.id
			document.getElementById('aaron_2371').value = thomas_9979.name
			document.getElementById('lars_2023').value = thomas_9979.navigation
			document.getElementById('jules_3039').value = thomas_9979.background
			document.getElementById('hans_6080').value = thomas_9979.font
			document.getElementById('nina_7539').checked = thomas_9979.is_visible
			document.getElementById('aaron_2371').focus()
			return
		}
		const leon_6158 = document.getElementById('lotte_5178')
		if (bas_9306.dataset.themeAction === 'visibility') {
			try {
				await lars_6061('owner-profile-themes-save', {
					id: thomas_9979.id,
					name: thomas_9979.name,
					navigation: thomas_9979.navigation,
					background: thomas_9979.background,
					font: thomas_9979.font,
					isVisible: !thomas_9979.is_visible
				})
				await leon_8170()
			} catch (willem_2225) {
				leon_6158.textContent = `Thema aanpassen mislukt: ${willem_2225.message}`
			}
			return
		}
		if (bas_9306.dataset.themeAction === 'delete' && confirm(`Thema "${thomas_9979.name}" verwijderen?`)) {
			leon_6158.textContent = 'Thema verwijderen…'
			try {
				await lars_6061('owner-profile-themes-delete', {
					id: thomas_9979.id
				})
				await leon_8170()
				leon_6158.textContent = 'Thema verwijderd.'
			} catch (sara_7337) {
				leon_6158.textContent = `Thema verwijderen mislukt: ${sara_7337.message}`
			}
		}
	}
	function lucas_8632() {
		if (document.getElementById(quinn_1360)) return
		const max_7292 = document.createElement('style')
		max_7292.id = `${quinn_1360}-style`
		max_7292.textContent = `
      #${quinn_1360} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#lisa_6905;--chat-surface:#zara_7913;
        --chat-subtle:#bas_2216;--chat-accent:#victor_6175;--chat-accent-hover:#ruben_7836;
        position:fixed;inset:0;z-index:100001;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.48);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }

      #${quinn_1360}[data-theme="dark"] {
        --chat-ink:#lisa_4133;--chat-muted:#olivia_3938;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#luna_2646;--chat-accent-hover:#hans_7906;
      }
      #${quinn_1360}[data-theme="dark"] .gg-chat-card { border-color:#37414f;box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-close { border-color:var(--chat-line);background:var(--chat-surface);color:var(--chat-muted); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-close:hover { border-color:#4a5667;background:#2a3441;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-input,
      #${quinn_1360}[data-theme="dark"] .gg-chat-owner-row select { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-input::placeholder { color:#8995a5; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-messages,
      #${quinn_1360}[data-theme="dark"] .gg-chat-word-alert-list,
      #${quinn_1360}[data-theme="dark"] .gg-chat-logs { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-messages { background:var(--chat-surface); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-content,
      #${quinn_1360}[data-theme="dark"] .gg-chat-log-content { color:#katie_5364; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-time,
      #${quinn_1360}[data-theme="dark"] .gg-chat-owner-account small { color:#laura_7501; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-mod { border-color:#414c5b;background:#252f3b;color:#vera_7905; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-mod:hover { border-color:#536174;background:#303b49; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-userbar { border-color:var(--chat-line);background:#1a222c;color:var(--chat-muted); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-admin-tools { border-color:var(--chat-line); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-word-alert,
      #${quinn_1360}[data-theme="dark"] .gg-chat-log { border-color:var(--chat-line); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-word-alert small,
      #${quinn_1360}[data-theme="dark"] .gg-chat-log-meta { color:var(--chat-muted); }
      #${quinn_1360}[data-theme="dark"] #sam_4794:not([hidden]) { color:var(--chat-muted); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-status.error { color:#amber_3024; }
      #${quinn_1360}.open { display:flex; }
      #${quinn_1360}.fullscreen { padding:0; }
      #${aaron_5216} {
        --chat-accent:#victor_6175;--chat-accent-hover:#ruben_7836;
        position:fixed;inset:0;z-index:100002;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#202938;
      }
      #${aaron_5216}.open { display:flex; }
      #${aaron_5216} * { box-sizing:border-box; }
      #${aaron_5216} [hidden] { display:none !important; }
      .gg-chat-name-card {
        width:min(410px,100%);padding:24px;border:1px solid #yara_4631;border-radius:12px;
        background:#yara_7098;box-shadow:0 18px 55px rgba(16,24,40,.24);
      }
      .gg-chat-name-card h2 { margin:0 0 8px;font-size:1.2rem; }
      .gg-chat-name-card p { margin:0 0 16px;color:#697586;font-size:.9rem;line-height:1.45; }
      .gg-chat-name-card .gg-chat-input { width:100%;margin-bottom:12px; }
      .gg-chat-name-card .gg-chat-button {
        display:block;width:100%;min-height:38px;margin-top:2px;
        border:1px solid #victor_6175;border-radius:5px;background:#victor_6175;color:#yara_7098;
        font:inherit;font-size:.84rem;font-weight:600;cursor:pointer;
      }
      .gg-chat-name-card .gg-chat-button:hover:not(:disabled) { border-color:#ruben_7836;background:#ruben_7836; }
      #${aaron_5216}[data-step="rules"] .gg-chat-name-card { padding:0;overflow:hidden;background:#zara_7913; }
      .gg-chat-rules-top { display:flex;align-items:center;gap:16px;padding:22px 28px;background:#2b2f36;color:#milo_8034; }
      .gg-chat-rules-top svg { width:62px;height:auto;flex:none;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25)); }
      .gg-chat-name-card .gg-chat-rules-top h2 { margin:0;color:#yara_7098;font-size:1.5rem;font-weight:800;letter-spacing:-.02em; }
      .gg-chat-name-card .gg-chat-rules-top p { margin:2px 0 0;color:#lotte_1239;font-size:.88rem; }
      .gg-chat-rules-list { flex:1;min-height:0;max-height:min(46vh,420px);overflow:auto;margin:0;padding:8px 28px 4px;list-style:none; }
      .gg-chat-rules-list li { display:flex;align-items:flex-start;gap:14px;padding:13px 0;border-bottom:1px solid #lisa_6905;color:#22252b;font-size:.95rem;line-height:1.45;overflow-wrap:anywhere; }
      .gg-chat-rules-list li:last-child { border-bottom:0; }
      .gg-chat-rules-list li b { flex:none;display:grid;width:27px;height:27px;place-items:center;border-radius:50%;background:#victor_6175;color:#yara_7098;font-size:.8rem; }
      .gg-chat-rules-list li span { padding-top:3px; }
      .gg-chat-rules-foot { display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 28px 22px; }
      #${aaron_5216}[data-step="rules"] .gg-chat-rules-foot #bram_8520 { width:auto;flex:none; }
      .gg-chat-rules-foot .gg-chat-rules-countdown { margin:0 !important;flex:1 1 180px;color:#8b8479 !important;font-size:.8rem !important;text-align:left !important; }
      #${aaron_5216}[data-step="rules"] .gg-chat-rules-foot #bram_8520 { align-self:auto;border-color:#victor_6175;background:#victor_6175;opacity:1; }
      #${aaron_5216}[data-step="rules"] .gg-chat-rules-foot #bram_8520:hover:not(:disabled) { border-color:#ruben_7836;background:#ruben_7836; }
      #${aaron_5216}[data-step="rules"] .gg-chat-rules-foot #bram_8520:disabled { border-color:#alex_4959;background:#alex_4959;color:#9d958a;opacity:1; }
      .gg-chat-rules-copy { min-height:130px;max-height:min(48vh,430px);overflow:auto;margin:12px 0;padding:16px;border:1px solid #jasmine_5152;border-radius:8px;background:#lotte_8617;color:#354154;font-size:.88rem;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere; }
      .gg-chat-name-card textarea { width:100%;min-height:130px;resize:vertical;padding:9px;border:1px solid #stefan_8680;border-radius:5px;font:inherit;font-size:.82rem;line-height:1.45; }
      .gg-chat-name-card .gg-chat-rules-countdown { min-height:1.2em;margin:8px 0;color:#697586;text-align:center;font-size:.8rem; }
      .gg-chat-name-card .gg-chat-button:disabled { cursor:wait;opacity:.58; }
      #${aaron_5216}[data-step="rules"] .gg-chat-name-card { width:min(600px,calc(100vw - 32px));max-height:min(82vh,700px);display:flex;flex-direction:column; }
      #${aaron_5216}[data-step="rules"] #lucas_5635 { display:flex;min-height:0;flex-direction:column; }
      #${aaron_5216}[data-step="rules"] #lucas_5635 > p { margin-bottom:8px; }
      #${aaron_5216}[data-step="rules"] .gg-chat-rules-copy { flex:1; }
      #${aaron_5216}[data-step="rules"] #bram_8520 { align-self:flex-end;min-width:190px;min-height:40px;border-radius:7px; }
      #${aaron_5216}[data-step="rules"] .gg-chat-rules-countdown { text-align:left; }
      #quinn_8772 { position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(24,32,45,.5);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#202938; }
      #quinn_8772.open { display:flex; }
      #quinn_8772 * { box-sizing:border-box; }
      #quinn_8772 [hidden] { display:none !important; }

      .gg-chat-profile-card {
        position:relative;
        width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;
        border-radius:12px;background:var(--profile-background,#yara_7098);color:var(--profile-text,#202938);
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
        background:linear-gradient(135deg,var(--profile-color,#victor_6175) 0%,var(--profile-background,#6b8fd6) 100%);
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
        border-radius:50%;border:4px solid var(--profile-background,#yara_7098);
        background:var(--avatar-color,#4267a8);
        color:#yara_7098;font-size:1.3rem;font-weight:700;line-height:1;
        text-align:center;object-fit:cover;
        box-shadow:0 1px 4px rgba(0,0,0,.16);
      }

      #quinn_8772 .gg-chat-profile-close {
        position:absolute;top:12px;right:12px;z-index:1;
        width:32px;height:32px;border:1px solid rgba(255,255,255,.55);border-radius:50%;
        background:rgba(17,24,39,.58);color:#yara_7098;
        font-size:18px;line-height:1;cursor:pointer;
        display:grid;place-items:center;
        backdrop-filter:blur(4px);
      }
      #quinn_8772 .gg-chat-profile-close:hover { background:rgba(17,24,39,.78); }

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
        background:var(--profile-color,#victor_6175);color:var(--profile-action-text,#yara_7098);
        font:inherit;font-size:.78rem;font-weight:600;cursor:pointer;
        transition:opacity .15s;
      }
      .gg-chat-profile-save:hover { opacity:.88; }
      #quinn_8772 .gg-chat-profile-content > .gg-chat-profile-save { justify-self:start;min-height:32px;padding:6px 12px;font-size:.75rem;line-height:1.2; }
      .gg-chat-profile-save:disabled,.gg-chat-profile-edit button:disabled { cursor:wait;opacity:.5; }

      .gg-chat-profile-card.is-editing { width:min(560px,100%); }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section {
        padding:20px;border-color:#sara_1805;border-radius:14px;background:#yara_7098;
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
      .gg-chat-profile-edit textarea[name="bio"] { min-height:88px;padding:9px;border:1px solid #lotte_3644;border-radius:6px;background:#yara_7098;color:#202938;font:inherit;font-weight:400;resize:vertical; }
      .gg-chat-profile-setting-heading { display:flex;align-items:center;gap:7px;margin:0;color:#344054;font-size:.82rem;font-weight:650; }
      .gg-chat-profile-setting-icon {
        display:grid;width:24px;height:24px;flex:none;place-items:center;
        border:1px solid #ben_6758;border-radius:7px;background:#zara_1405;color:#victor_6175;
      }
      .gg-chat-profile-setting-icon svg { display:block;width:14px;height:14px; }
      .gg-chat-profile-edit input[type="text"],
      .gg-chat-profile-edit textarea {
        width:100%;min-height:42px;padding:9px 11px;
        border:1px solid #lotte_3644;border-radius:9px;
        background:#yara_7098;color:#101828;font:inherit;font-size:.86rem;
        outline:none;
        transition:border-color .15s,box-shadow .15s;
      }
      .gg-chat-profile-edit input[type="text"]:focus,
      .gg-chat-profile-edit textarea:focus,
      .gg-chat-profile-edit select:focus {
        border-color:#luna_2646;box-shadow:0 0 0 3px rgba(255,82,14,.13);
      }
      .gg-chat-profile-edit textarea { min-height:66px;resize:vertical; }
      .gg-chat-profile-edit input[type="color"] {
        width:100%;height:42px;padding:5px;
        border:1px solid #lotte_3644;border-radius:9px;background:#yara_7098;cursor:pointer;
      }
      .gg-chat-profile-edit select {
        width:100%;min-height:42px;padding:8px 10px;
        border:1px solid #lotte_3644;border-radius:9px;
        background:#yara_7098;color:#101828;font:inherit;font-size:.84rem;
        outline:none;
      }
      .gg-chat-profile-edit-appearance,
      .gg-chat-profile-photo {
        display:grid;gap:10px;padding:14px;
        border:1px solid #ben_5564;border-radius:12px;background:#fleur_1375;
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
        margin-right:9px;padding:7px 10px;border:1px solid #lotte_3644;border-radius:7px;
        background:#yara_7098;color:#344054;font:inherit;font-weight:600;cursor:pointer;
      }
      .gg-chat-profile-photo-preview { width:60px;height:60px;border-radius:50%;object-fit:cover;border:2px solid #yara_7098;box-shadow:0 1px 4px rgba(16,24,40,.16); }
      .gg-chat-profile-photo-preview.gg-chat-avatar-fallback { display:grid;place-items:center;font-size:.9rem; }
      .gg-chat-profile-status-notice { margin:0;color:#667085;font-size:.74rem;line-height:1.45; }
      .gg-chat-profile-role-list { display:grid;gap:5px;max-height:130px;overflow:auto; }
      .gg-chat-profile-role-list label { display:flex;align-items:center;gap:7px;color:var(--profile-text,#374151);font-size:.76rem; }
      .gg-chat-profile-message { min-height:1em;color:#667085;font-size:.74rem;line-height:1.4; }
      .gg-chat-profile-card.is-editing { background:#yara_7098;color:#202938; }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section h3,
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit label,
      .gg-chat-profile-card.is-editing .gg-chat-profile-photo strong,
      .gg-chat-profile-card.is-editing .gg-chat-profile-banner-section strong {
        color:#374151;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-setting-heading { color:#344054; }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-profile-save {
        min-height:42px;padding:9px 16px;border-radius:9px;
        background:#victor_6175;color:#yara_7098;font-size:.84rem;font-weight:650;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-mod {
        min-height:40px;padding:8px 12px;border:1px solid #lotte_3644;border-radius:9px;
        background:#yara_7098;color:#344054;font-size:.78rem;font-weight:600;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-mod:hover {
        border-color:#kevin_9889;background:#bram_2774;color:#ruben_7836;
      }
      .gg-chat-profile-edit-actions {
        position:sticky;bottom:0;z-index:2;display:flex;justify-content:flex-end;gap:8px;
        margin:0 -20px -20px;padding:12px 20px 14px;border-top:1px solid #ruben_3038;
        background:rgba(255,255,255,.96);backdrop-filter:blur(8px);
      }
      .gg-chat-profile-edit-actions .gg-chat-profile-message {
        min-width:0;flex:1;margin-right:auto;align-self:center;overflow-wrap:anywhere;
      }
      .gg-chat-profile-trigger { padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:inherit;cursor:pointer; }
      .gg-chat-profile-trigger:hover { text-decoration:underline;text-decoration-color:#9ca3af;text-underline-offset:2px; }

      .gg-chat-profile-banner-section {
        display:grid;gap:10px;padding:14px;
        border:1px solid #ben_5564;border-radius:12px;background:#fleur_1375;
      }
      .gg-chat-profile-banner-preview { width:100%;height:92px;object-fit:cover;border-radius:9px;display:block; }
      .gg-chat-profile-banner-actions { display:grid;gap:8px;align-items:start; }
      .gg-chat-profile-banner-note { margin:-6px 0 0;color:#667085;font-size:.74rem;line-height:1.45; }

      @media(max-width:480px) {
        #quinn_8772 { padding:8px; }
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
      .gg-chat-block-screen { position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:32px;background:#2b2f36;color:#milo_8034;text-align:center;overflow:auto;font-family:inherit; }
      .gg-chat-block-screen[hidden] { display:none; }
      .gg-chat-block-rossi { width:clamp(120px,20vw,190px);height:auto;filter:drop-shadow(0 6px 0 rgba(0,0,0,.25)); }
      .gg-chat-block-screen h3 { margin:6px 0 0;font-size:clamp(1.8rem,5vw,3rem);font-weight:800;color:#yara_7098; }
      .gg-chat-block-screen p { margin:0;font-size:clamp(.95rem,2vw,1.2rem);line-height:1.5;max-width:560px;color:#lars_9719; }
      .gg-chat-block-timer { display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:6px 26px;margin:14px 0 6px; }
      .gg-chat-block-unit { display:flex;align-items:baseline;gap:7px; }
      .gg-chat-block-unit strong { font-variant-numeric:tabular-nums;font-size:clamp(2.4rem,9vw,5rem);line-height:1;font-weight:800;color:#yara_9791; }
      .gg-chat-block-unit span { font-size:clamp(.9rem,2vw,1.2rem);color:#lars_9719; }
      .gg-chat-block-reason { margin-top:8px !important;padding-left:12px;border-left:3px solid #victor_6175;text-align:left;color:#milo_8034 !important; }
      .gg-chat-block-reason[hidden] { display:none; }
      .gg-chat-block-screen .gg-chat-button { margin-top:18px; }
      .gg-chat-auth .gg-chat-auth-provider { background:var(--chat-surface) !important;border-color:var(--chat-line) !important;color:var(--chat-ink) !important; }
      .gg-chat-auth .gg-chat-auth-provider:hover:not(:disabled) { background:var(--chat-subtle) !important;border-color:#zara_9558 !important; }
      .gg-chat-auth .gg-chat-auth-provider--github { background:#24292f !important;border-color:#24292f !important;color:#yara_7098 !important; }
      .gg-chat-auth .gg-chat-auth-provider--github:hover:not(:disabled) { background:#3b424a !important;border-color:#3b424a !important; }
      .gg-chat-auth .gg-chat-auth-provider--discord { background:#5865f2 !important;border-color:#5865f2 !important;color:#yara_7098 !important; }
      .gg-chat-auth .gg-chat-auth-provider--discord:hover:not(:disabled) { background:#4752c4 !important;border-color:#4752c4 !important; }
      .gg-chat-close { padding:0 !important;font-size:0 !important; }
      .gg-chat-close svg { display:block;pointer-events:none; }
      .gg-chat-block-close { position:absolute;top:16px;right:16px;border-color:#4a5160 !important;background:#353a44 !important;color:#milo_8034 !important; }
      .gg-chat-restriction { padding:10px 12px;border:1px solid #quinn_3091;border-radius:6px;background:#olivia_3324;color:#8a2730;font-size:.8rem;line-height:1.45;white-space:pre-wrap; }
      #${quinn_1360} * { box-sizing:border-box; }
      .gg-chat-card {
        width:min(980px,100%);height:min(840px,calc(100vh - 24px));max-height:94vh;
        min-height:min(500px,calc(100vh - 32px));display:flex;flex-direction:column;overflow:hidden;
        border:1px solid var(--chat-line);border-radius:14px;background:var(--chat-surface);
        color:var(--chat-ink);box-shadow:0 18px 55px rgba(16,24,40,.24);
      }
      #${quinn_1360}.fullscreen .gg-chat-card { width:100%;height:100%;max-height:none;min-height:0;border:0;border-radius:0; }
      .gg-chat-head { display:flex;align-items:center;gap:9px;flex:none;padding:13px 17px;border-bottom:1px solid var(--chat-line); }
      .gg-chat-presence { position:relative;display:inline-flex;flex:none;align-items:center;gap:6px;margin-right:auto;padding:4px 7px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-subtle);color:var(--chat-muted);font:inherit;font-size:.69rem;font-weight:600;text-align:left;line-height:normal;white-space:nowrap;cursor:help; }
      .gg-chat-presence-icon { display:block;width:14px;height:14px;flex:none; }
      .gg-chat-presence-tooltip { position:absolute;top:calc(100% + 7px);left:0;z-index:10;display:none;width:max-content;min-width:190px;max-width:min(320px,calc(100vw - 40px));max-height:240px;overflow:auto;padding:10px 12px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-ink);box-shadow:0 8px 24px rgba(16,24,40,.18);white-space:normal; }
      .gg-chat-presence:hover .gg-chat-presence-tooltip,.gg-chat-presence:focus .gg-chat-presence-tooltip { display:block; }
      .gg-chat-presence-tooltip strong { display:block;margin-bottom:6px;font-size:.75rem; }
      .gg-chat-presence-tooltip-status { display:block;color:var(--chat-muted);font-size:.75rem; }
      .gg-chat-presence-tooltip-list { display:grid;gap:4px;font-size:.78rem; }
      .gg-chat-title { flex:1;font-size:.96rem;font-weight:600;color:var(--chat-ink); }
      #${quinn_1360}[data-view="chat"] .gg-chat-title { display:none; }
      #${quinn_1360}[data-view="chat"] .gg-chat-head { justify-content:flex-end; }
      .gg-chat-theme { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer; }
      .gg-chat-theme:hover { border-color:#zara_9558;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-theme svg { width:16px;height:16px; }
      .gg-chat-theme-setting { display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 11px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle); }
      .gg-chat-theme-setting-copy { display:grid;gap:3px; }
      .gg-chat-theme-setting-copy strong { color:var(--chat-ink);font-size:.76rem;font-weight:600; }
      .gg-chat-theme-setting-status { color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-room-setting { display:grid;gap:6px; }
      .gg-chat-room-setting > strong { color:var(--chat-ink);font-size:.76rem;font-weight:600; }
      .gg-chat-theme-setting .gg-chat-theme { position:relative;width:44px;height:26px;margin:0;padding:0;border-radius:999px;background:#dylan_9330;transition:background .15s,border-color .15s; }
      .gg-chat-theme-setting .gg-chat-theme:hover { border-color:#lisa_3142;background:#tessa_6585; }
      .gg-chat-theme-setting .gg-chat-theme svg { display:none; }
      .gg-chat-theme-setting .gg-chat-theme::after { position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#yara_7098;box-shadow:0 1px 3px rgba(0,0,0,.2);content:"";transition:transform .15s; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-theme-setting .gg-chat-theme { border-color:var(--chat-accent);background:var(--chat-accent); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-theme-setting .gg-chat-theme::after { transform:translateX(18px); }
      .gg-chat-topbar-menu { position:relative;width:140px;flex:0 0 140px; }
      .gg-chat-topbar-menu-toggle { display:inline-flex;width:100%;min-width:0;align-items:center;gap:7px;min-height:40px;padding:0 12px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.72rem;white-space:nowrap;list-style:none;user-select:none;cursor:pointer; }
      .gg-chat-topbar-menu-toggle:hover,.gg-chat-topbar-menu[open] > .gg-chat-topbar-menu-toggle { border-color:#zara_9558;background:var(--chat-subtle);color:var(--chat-ink); }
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
      .gg-chat-settings-toggle:hover,.gg-chat-settings-toggle[aria-expanded="true"] { border-color:#zara_9558;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-settings-toggle svg { display:block;width:19px;height:19px; }
      .gg-chat-settings-panel { position:absolute;top:calc(100% + 6px);right:17px;z-index:3;display:grid;width:min(290px,calc(100vw - 48px));max-height:75vh;overflow:auto;gap:12px;padding:14px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-ink);box-shadow:0 8px 24px rgba(16,24,40,.18); }
      .gg-chat-settings-panel[hidden] { display:none !important; }
      .gg-chat-head { position:relative; }
      .gg-chat-settings-panel > strong { font-size:.84rem;font-weight:600; }
      .gg-chat-preference { display:grid;gap:5px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-preference input[type="text"] { width:100%;height:34px;padding:0 9px;border:1px solid #stefan_8680;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.8rem; }
      .gg-chat-preference input[type="file"] { max-width:100%;font-size:.7rem; }
      .gg-chat-preference input[type="text"]:disabled { opacity:.7;cursor:not-allowed; }
      .gg-chat-preference input[type="color"] { width:100%;height:34px;padding:3px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface);cursor:pointer; }
      .gg-chat-preference-check { display:flex;align-items:center;gap:8px;color:var(--chat-ink);font-size:.76rem;cursor:pointer; }
      .gg-chat-preference-check input { accent-color:var(--chat-accent); }
      .gg-chat-fullscreen { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer; }
      .gg-chat-fullscreen:hover { border-color:#zara_9558;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-fullscreen svg { width:16px;height:16px; }
      .gg-chat-close { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);font-size:20px;line-height:1;cursor:pointer; }
      .gg-chat-close:hover { background:var(--chat-subtle);border-color:#zara_9558;color:var(--chat-ink); }
      .gg-chat-body { display:flex;flex:1;min-height:0;flex-direction:column;gap:7px;overflow:auto;padding:10px 12px; }
      .gg-chat-auth { display:grid;flex:1;align-content:center;justify-items:center;gap:14px; }
      .gg-chat-auth-card { display:grid;grid-template-columns:1fr 1fr;width:min(780px,100%);overflow:hidden;border:1px solid var(--chat-line);border-radius:16px;background:var(--chat-surface);box-shadow:0 10px 32px rgba(16,24,40,.12); }
      .gg-chat-auth-side { display:flex;flex-direction:column;justify-content:center;gap:6px;padding:clamp(22px,5vw,44px);background:#2b2f36;color:#milo_8034; }
      .gg-chat-auth-rossi { width:clamp(90px,14vw,130px);height:auto;margin-bottom:14px;filter:drop-shadow(0 5px 0 rgba(0,0,0,.25)); }
      .gg-chat-auth-side strong { font-size:1.5rem;font-weight:800;letter-spacing:-.02em; }
      .gg-chat-auth-side span { color:#lotte_1239;font-size:.88rem; }
      .gg-chat-auth-main { display:grid;align-content:center;gap:16px;padding:clamp(22px,5vw,44px);text-align:left; }
      @media (max-width:620px) { .gg-chat-auth-card { grid-template-columns:1fr; } .gg-chat-auth-side { flex-direction:row;align-items:center;flex-wrap:wrap;gap:4px 14px; } .gg-chat-auth-rossi { width:64px;margin:0; } .gg-chat-auth-side span { flex-basis:100%; } }
      .gg-chat-auth-intro { display:grid;gap:7px; }
      .gg-chat-auth-intro h2 { margin:0;color:var(--chat-ink);font-size:1.35rem;font-weight:700;letter-spacing:-.025em; }
      .gg-chat-auth-intro p { margin:0;color:var(--chat-muted);font-size:.84rem;line-height:1.5; }
      .gg-chat-auth-provider-list { display:grid;gap:9px; }
      .gg-chat-auth-provider { display:flex;min-height:46px;align-items:center;justify-content:center;gap:10px;border-color:var(--chat-line);background:var(--chat-surface);color:var(--chat-ink);font-size:.84rem;font-weight:600; }
      .gg-chat-auth-provider:hover:not(:disabled) { border-color:#zara_9558;background:var(--chat-subtle); }
      .gg-chat-auth-provider svg { width:19px;height:19px;flex:none; }
      .gg-chat-auth-provider--github { border-color:#24292f;background:#24292f;color:#yara_7098; }
      .gg-chat-auth-provider--github:hover:not(:disabled) { border-color:#3b424a;background:#3b424a; }
      .gg-chat-auth-provider--discord { border-color:#5865f2;background:#5865f2;color:#yara_7098; }
      .gg-chat-auth-provider--discord:hover:not(:disabled) { border-color:#4752c4;background:#4752c4; }
      .gg-chat-auth-note { margin:0;color:var(--chat-muted);font-size:.7rem;line-height:1.45; }
      .gg-chat-auth label,.gg-chat-nickname-label { display:block;margin-bottom:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-input { width:100%;height:35px;padding:0 10px;border:1px solid #stefan_8680;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.81rem;outline:none; }
      .gg-chat-input::placeholder { color:#98a2b1; }
      .gg-chat-input:focus { border-color:var(--chat-accent); }
      .gg-chat-buttons { display:flex;grid-column:1/-1;gap:8px; }
      .gg-chat-button { min-height:34px;padding:0 12px;border:1px solid var(--chat-accent);border-radius:5px;background:var(--chat-accent);color:#yara_7098;font:inherit;font-size:.76rem;font-weight:550;cursor:pointer; }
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
      #sofia_5073:not(:empty) { padding:0; }
      #sofia_5073.error { color:#maya_2959; }
      #sam_4794:not([hidden]) { color:#666;font-size:.76rem; }
      .gg-chat-userbar { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-subtle);color:var(--chat-muted);font-size:.75rem; }
      #alex_4723,#casper_2502 { display:flex;flex:1;min-height:0;flex-direction:column; }
      #casper_2502 { gap:12px; }
      #${stijn_7273} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#lisa_6905;--chat-surface:#zara_7913;
        --chat-subtle:#bas_2216;--chat-accent:#victor_6175;--chat-accent-hover:#ruben_7836;
        position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${stijn_7273}.open { display:flex; }
      #${stijn_7273}[data-theme="dark"] {
        --chat-ink:#lisa_4133;--chat-muted:#olivia_3938;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#luna_2646;--chat-accent-hover:#hans_7906;
      }
      #${stijn_7273} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${stijn_7273} .gg-chat-body { min-height:0; }
      #${stijn_7273} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${stijn_7273} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${stijn_7273} .gg-counting-score-value { color:var(--chat-ink);font-size:1.35rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1; }
      #${stijn_7273} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${stijn_7273} .gg-counting-status.error { color:#maya_2959; }
      #${stijn_7273} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${stijn_7273} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${stijn_7273} .gg-counting-reactions { display:flex;gap:4px;margin-top:7px; }
      #${stijn_7273} .gg-counting-reaction { display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-subtle);font-size:.75rem; }
      #${stijn_7273}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${stijn_7273}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${stijn_7273}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${stijn_7273}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${stijn_7273}[data-theme="dark"] .gg-chat-content { color:#katie_5364; }
      #${stijn_7273} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px; }
      #${stijn_7273} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${stijn_7273} .gg-chat-report-action:hover,
      #${stijn_7273} .gg-chat-report-action:focus-visible { border-color:#emma_5538;background:#vera_2040;color:#maya_2959; }
      #${stijn_7273} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${stijn_7273} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${stijn_7273} .gg-chat-report-status.error { color:#maya_2959; }
      #${stijn_7273}[data-theme="dark"] .gg-chat-report-status.error { color:#amber_3024; }
      #${stijn_7273}[data-theme="dark"] .gg-chat-report-action:hover,
      #${stijn_7273}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#kevin_4096; }
      #${alex_2901} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#lisa_6905;--chat-surface:#zara_7913;
        --chat-subtle:#bas_2216;--chat-accent:#victor_6175;--chat-accent-hover:#ruben_7836;
        position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${alex_2901}.open { display:flex; }
      #${alex_2901}[data-theme="dark"] {
        --chat-ink:#lisa_4133;--chat-muted:#olivia_3938;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#luna_2646;--chat-accent-hover:#hans_7906;
      }
      #${alex_2901} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${alex_2901} .gg-chat-body { min-height:0; }
      #${alex_2901} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${alex_2901} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${alex_2901} .gg-counting-score-value { color:var(--chat-ink);font-size:1.35rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1; }
      #${alex_2901} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${alex_2901} .gg-counting-status.error { color:#maya_2959; }
      #${alex_2901} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${alex_2901} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${alex_2901} .gg-counting-reactions { display:flex;gap:4px;margin-top:7px; }
      #${alex_2901} .gg-counting-reaction { display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-subtle);font-size:.75rem; }
      #${alex_2901}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${alex_2901}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${alex_2901}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${alex_2901}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${alex_2901}[data-theme="dark"] .gg-chat-content { color:#katie_5364; }
      #${alex_2901} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px; }
      #${alex_2901} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${alex_2901} .gg-chat-report-action:hover,
      #${alex_2901} .gg-chat-report-action:focus-visible { border-color:#emma_5538;background:#vera_2040;color:#maya_2959; }
      #${alex_2901} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${alex_2901} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${alex_2901} .gg-chat-report-status.error { color:#maya_2959; }
      #${alex_2901}[data-theme="dark"] .gg-chat-report-status.error { color:#amber_3024; }
      #${alex_2901}[data-theme="dark"] .gg-chat-report-action:hover,
      #${alex_2901}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#kevin_4096; }
      #${aaron_1045} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#lisa_6905;--chat-surface:#zara_7913;
        --chat-subtle:#bas_2216;--chat-accent:#victor_6175;--chat-accent-hover:#ruben_7836;
        position:fixed;inset:0;z-index:100004;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${aaron_1045}.open { display:flex; }
      #${aaron_1045}[data-theme="dark"] {
        --chat-ink:#lisa_4133;--chat-muted:#olivia_3938;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#luna_2646;--chat-accent-hover:#hans_7906;
      }
      #${aaron_1045} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${aaron_1045} .gg-chat-body { min-height:0; }
      #${aaron_1045} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${aaron_1045} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${aaron_1045} .gg-counting-score-value { color:var(--chat-ink);font-size:1.15rem;font-weight:750;line-height:1; }
      #${aaron_1045} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${aaron_1045} .gg-counting-status.error { color:#maya_2959; }
      #${aaron_1045} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${aaron_1045} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${aaron_1045}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${aaron_1045}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${aaron_1045}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${aaron_1045}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${aaron_1045}[data-theme="dark"] .gg-chat-content { color:#katie_5364; }
      #${aaron_1045} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px; }
      #${aaron_1045} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${aaron_1045} .gg-chat-report-action:hover,
      #${aaron_1045} .gg-chat-report-action:focus-visible { border-color:#emma_5538;background:#vera_2040;color:#maya_2959; }
      #${aaron_1045} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${aaron_1045} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${aaron_1045} .gg-chat-report-status.error { color:#maya_2959; }
      #${aaron_1045}[data-theme="dark"] .gg-chat-report-status.error { color:#amber_3024; }
      #${aaron_1045}[data-theme="dark"] .gg-chat-report-action:hover,
      #${aaron_1045}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#kevin_4096; }
      @media(max-width:500px) {
        #${stijn_7273} { padding:8px; }
        #${stijn_7273} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
        #${alex_2901} { padding:8px; }
        #${alex_2901} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
        #${aaron_1045} { padding:8px; }
        #${aaron_1045} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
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
      .gg-chat-messages { flex:1;min-height:220px;overflow:auto;padding:10px 12px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-subtle);scrollbar-color:#tessa_4919 transparent;scrollbar-width:thin; }
      .gg-chat-msg-row { display:flex;align-items:center;gap:7px;margin:0 0 8px; }
      .gg-chat-msg-row:last-child { margin-bottom:0; }
      .gg-chat-msg { display:flex;min-width:0;flex:1;align-items:flex-start;gap:10px;padding:11px 13px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface);overflow-wrap:anywhere; }
      #${quinn_1360} .gg-chat-messages { padding:8px 14px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface); }
      #${quinn_1360} .gg-chat-msg-row { align-items:flex-start;gap:8px;margin:0;padding:10px 4px;border-bottom:1px solid var(--chat-line); }
      #${quinn_1360} .gg-chat-msg-row:last-child { border-bottom:0; }
      #${quinn_1360} .gg-chat-msg-row:hover { border-radius:6px;background:var(--chat-subtle); }
      #${quinn_1360} .gg-chat-msg { gap:10px;padding:3px 0;border:0;border-radius:0;background:transparent; }
      #${quinn_1360} .gg-chat-msg-row:hover .gg-chat-msg { border-color:transparent; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-msg { border-color:transparent;background:transparent; }
      #${quinn_1360} .gg-chat-msg-pinned { border-inline-start:3px solid var(--chat-accent);padding-inline-start:8px; }
      #${quinn_1360} .gg-chat-avatar { width:34px;height:34px; }
      #${quinn_1360} .gg-chat-msg-head { flex-wrap:wrap;gap:5px 8px;margin-bottom:5px; }
      #${quinn_1360} .gg-chat-msg-name { font-size:.8rem;font-weight:650; }
      #${quinn_1360} .gg-chat-time { font-size:.68rem;font-variant-numeric:tabular-nums; }
      #${quinn_1360} .gg-chat-content { font-size:.85rem;line-height:1.6; }
      #${quinn_1360} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px;padding-top:1px; }
      #${quinn_1360} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${quinn_1360} .gg-chat-message-actions { align-items:center;gap:1px;margin-left:0;padding:2px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon { width:27px;min-height:27px;border:0;border-radius:5px;background:transparent;color:var(--chat-muted); }
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon svg { width:15px;height:15px; }
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon-ban svg { width:14px;height:14px; }
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon:hover,
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon:focus-visible { border-color:transparent;background:var(--chat-surface);color:var(--chat-ink); }
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${quinn_1360} .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { background:#vera_2040;color:#maya_2959; }
      #${quinn_1360} .gg-chat-message-controls > .gg-chat-message-actions + .gg-chat-icon-action { margin-left:3px; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon { color:var(--chat-muted); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon:hover,
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon:focus-visible { background:#303a47;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { background:#302428;color:#kevin_4096; }
      #${quinn_1360} .gg-chat-report-action:hover,
      #${quinn_1360} .gg-chat-report-action:focus-visible { border-color:#emma_5538;background:#vera_2040;color:#maya_2959; }
      #${quinn_1360} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${quinn_1360} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${quinn_1360} .gg-chat-report-status.error { color:#maya_2959; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-report-status.error { color:#amber_3024; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-report-action:hover,
      #${quinn_1360}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#kevin_4096; }
      .gg-chat-msg-pinned { border-inline-start:3px solid var(--chat-accent); }
      .gg-chat-pinned { display:grid;gap:6px;padding:8px 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-subtle); }
      .gg-chat-pinned[hidden] { display:none !important; }
      .gg-chat-blocked-msg .gg-chat-msg { border-left:3px solid #lucas_7082;background:rgba(192,57,43,.07); }
      .gg-chat-blocked-tag { margin-left:6px;padding:1px 6px;border-radius:4px;background:#lucas_7082;color:#yara_7098;font-size:.62rem;font-weight:650; }
      .gg-chat-blocked-line { display:flex;align-items:baseline;gap:10px;flex-wrap:wrap; }
      .gg-chat-blocked-line .gg-chat-content { opacity:.8; }
      .gg-chat-allow-blocked { border:0;background:transparent;color:var(--chat-accent,#1a73e8);font:inherit;font-size:.74rem;font-weight:650;cursor:pointer; }
      .gg-chat-allow-blocked:hover { text-decoration:underline; }
      .gg-chat-allow-blocked:disabled { opacity:.6;cursor:default; }
      .gg-chat-pinned-item { display:flex;align-items:center;gap:8px;min-width:0;font-size:.72rem;color:var(--chat-muted); }
      .gg-chat-pinned-content { min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--chat-ink); }
      .gg-chat-pinned-remove { flex:none;padding:3px 7px;border:1px solid var(--chat-line);border-radius:4px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.67rem;cursor:pointer; }
      .gg-chat-pinned-remove:hover { color:var(--chat-ink); }
      .gg-chat-msg-row:hover .gg-chat-msg { border-color:#zara_9558; }
      .gg-chat-msg-body { min-width:0;flex:1; }
      .gg-chat-reply-quote { margin:0 0 5px;padding:5px 8px;border-left:3px solid var(--chat-accent);border-radius:3px;background:var(--chat-subtle);color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-reply-quote strong { display:block;margin-bottom:2px;color:var(--chat-ink); }
      .gg-chat-reaction-list { display:flex;flex-wrap:wrap;gap:4px;margin-top:7px; }
      .gg-chat-reaction { display:inline-flex;min-width:38px;min-height:28px;align-items:center;justify-content:center;gap:5px;padding:2px 7px;border:1px solid #yvonne_9667;border-radius:4px;background:#lotte_8617;color:var(--chat-ink);font:inherit;font-size:.76rem;cursor:pointer; }
      .gg-chat-reaction-emoji { font-size:.95rem;line-height:1; }
      .gg-chat-reaction-count { min-width:1ch;color:#525e6d;font-size:.72rem;font-weight:600;line-height:1; }
      .gg-chat-reaction:hover { border-color:#lisa_1784;background:#jasmine_6983; }
      .gg-chat-reaction[aria-pressed="true"] { border-color:#6a89c6;background:#fleur_4336;color:#244b8c; }
      .gg-chat-reaction[aria-pressed="true"] .gg-chat-reaction-count { color:#244b8c; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-reaction { border-color:#465263;background:#252e39;color:#dylan_7246; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-reaction-count { color:#anouk_7464; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-reaction:hover { border-color:#75849a;background:#303a47; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-reaction[aria-pressed="true"] { border-color:#829ee8;background:#303e55;color:#victor_5288; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-reaction[aria-pressed="true"] .gg-chat-reaction-count { color:#victor_5288; }
      .gg-chat-message-controls { position:relative;display:flex;flex:0 0 30px;flex-direction:column;gap:3px; }
      .gg-chat-icon-action { display:grid;width:28px;height:28px;place-items:center;padding:0;border:1px solid transparent;border-radius:4px;background:transparent;color:var(--chat-muted);font-family:inherit;font-size:16px;font-weight:500;line-height:1;cursor:pointer; }
      .gg-chat-icon-action svg { width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round; }
      .gg-chat-icon-action:hover,.gg-chat-icon-action:focus-visible { border-color:var(--chat-line);background:var(--chat-subtle);color:var(--chat-ink);outline:0; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-icon-action { color:#nina_6749; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-icon-action:hover { border-color:#465263;background:#252e39;color:#dylan_7246; }
      .gg-chat-reaction-picker { position:absolute;z-index:4;right:0;bottom:calc(100% + 5px);display:block;width:min(310px,calc(100vw - 48px));max-height:min(320px,50vh);overflow:auto;padding:6px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface); }
      .gg-chat-reaction-picker[hidden] { display:none; }
      .gg-chat-reply-pending { display:flex;grid-column:1/-1;align-items:center;gap:8px;min-width:0;padding:5px 8px;border-left:3px solid var(--chat-accent);border-radius:4px;background:var(--chat-subtle);font-size:.72rem; }
      .gg-chat-reply-pending span { min-width:0;flex:1;overflow:hidden;color:var(--chat-muted);text-overflow:ellipsis;white-space:nowrap; }
      .gg-chat-reply-pending button { border:0;background:transparent;color:var(--chat-muted);font:inherit;cursor:pointer; }
      .gg-chat-msg-head { display:flex;align-items:center;gap:7px;margin-bottom:3px; }
      .gg-chat-msg-name { font-size:.77rem;font-weight:600;color:var(--chat-ink); }
      .gg-chat-verified { display:inline-grid;width:19px;height:19px;place-items:center;border-radius:50%;background:#4389f5;color:#yara_7098;font-size:12px;line-height:1; }
      .gg-chat-avatar { width:38px;height:38px;flex:none;border-radius:50%;object-fit:cover;background:var(--chat-subtle); }
      .gg-chat-avatar-fallback { display:flex !important;align-items:center !important;justify-content:center !important;padding:0 !important;border:0;border-radius:50%;background:linear-gradient(145deg,color-mix(in srgb,var(--avatar-color,#4267a8) 72%,#yara_7098),var(--avatar-color,#4267a8));box-shadow:inset 0 0 0 1px rgba(20,35,60,.14);color:#yara_7098;font-size:.75rem;font-weight:700;letter-spacing:.025em;line-height:1 !important;text-align:center;text-shadow:0 1px 1px rgba(0,0,0,.14); }
      .gg-chat-profile-photo { display:grid;gap:7px;padding:9px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-name-save { justify-self:start; }
      .gg-chat-admin { padding:3px 8px;border-radius:6px;background:#344256;color:#yara_7098;font-size:.7rem;font-weight:650;letter-spacing:.035em; }
      .gg-chat-role { padding:3px 8px;border-radius:6px;color:#yara_7098;font-size:.7rem;font-weight:650;letter-spacing:.035em; }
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
      .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { border-color:#seppe_8425;background:#vera_2040;color:#maya_2959; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon { color:#nina_6749; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${quinn_1360}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { border-color:#633a40;background:#302428;color:#kevin_4096; }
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
      .gg-chat-user-directory #yvonne_1293 { font-size:.72rem; }
      .gg-chat-user-directory #stijn_9126 { max-height:48vh;overflow:auto;padding-right:4px; }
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
      .gg-chat-ban-tools #max_1065 { display:grid;gap:7px; }
      .gg-chat-owner-panel > strong { color:var(--chat-ink);font-size:1rem;font-weight:700; }
      .gg-chat-owner-row { display:grid;grid-template-columns:minmax(0,1fr) 125px auto;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--chat-line); }
      .gg-chat-owner-actions { grid-column:1/-1;display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-owner-account { min-width:0;overflow-wrap:anywhere;font-size:.8rem; }
      .gg-chat-owner-account small { display:block;margin-top:3px;color:#8791a0;font-size:.7rem; }
      .gg-chat-owner-name-editor { display:flex;align-items:center;flex-wrap:wrap;gap:7px; }
      .gg-chat-owner-name-editor input[type="text"] { flex:1;min-width:150px;height:32px;padding:0 8px;border:1px solid #stefan_8680;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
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
      .gg-chat-owner-row select { height:36px;padding:0 8px;border:1px solid #stefan_8680;border-radius:8px;background:#yara_7098;color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-owner-row select:disabled,.gg-chat-owner-row button:disabled { opacity:.6; }
      .gg-chat-owner-status { min-height:1em;color:var(--chat-muted);font-size:.76rem; }
      .gg-chat-role-editor { display:grid;gap:10px;padding:12px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-role-editor[hidden] { display:none !important; }
      .gg-chat-role-editor-fields { display:grid;grid-template-columns:minmax(0,1fr) 92px 54px 54px 54px 92px;gap:8px; }
      .gg-chat-role-editor-fields select { height:35px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.72rem; }
      .gg-chat-role-editor-fields input[type="color"] { width:54px;height:35px;padding:3px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface); }
      .gg-chat-role-emoji-picker { display:flex;flex-wrap:wrap;gap:5px;max-height:116px;overflow:auto;padding:5px;border:1px solid var(--chat-line);border-radius:7px; }
      .gg-chat-role-emoji-choice { display:grid;place-items:center;min-width:36px;height:36px;padding:4px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);cursor:pointer;font:inherit;font-size:.68rem; }
      .gg-chat-role-emoji-choice[aria-pressed="true"] { outline:2px solid var(--chat-accent); }
      .gg-chat-role-emoji-choice img { width:24px;height:24px;object-fit:contain; }
      .gg-chat-role-badge-emoji { display:inline-block;width:17px;height:17px;margin:0;vertical-align:middle;object-fit:contain; }
      .gg-chat-emoji-only-badge { padding:0 !important;border:0 !important;background:transparent !important;color:inherit !important;box-shadow:none !important; }
      .gg-chat-name-effect-gradient { background:linear-gradient(90deg,var(--role-c1,#victor_6175),var(--role-c2,#koen_1353),var(--role-c1,#victor_6175));background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent !important;animation:gg-chat-role-gradient 2.8s linear infinite; }
      .gg-chat-name-effect-rainbow { background:linear-gradient(90deg,#koen_7343,#lotte_6221,#thomas_8148,#22c55e,#38bdf8,#6366f1,#koen_1353,#koen_7343);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent !important;animation:gg-chat-role-gradient 3.2s linear infinite; }
      @keyframes gg-chat-role-gradient { to { background-position:220% 0; } }
      .gg-chat-role-editor input[type="text"] { min-width:0;height:35px;padding:0 9px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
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
      .gg-chat-role-users { width:100%;min-height:72px;padding:6px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.75rem; }
      .gg-chat-user-custom-roles { display:flex;flex-wrap:wrap;gap:6px 12px;width:100%;padding:8px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font-size:.75rem; }
      .gg-chat-user-custom-roles label { display:flex;align-items:center;gap:5px; }
      .gg-chat-user-custom-roles input { accent-color:var(--chat-accent); }
      .gg-chat-owner-search { width:100%;height:36px;padding:0 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-blocked-words { display:grid;gap:8px; }
      .gg-chat-blocked-word { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-owner-mute-list { display:grid;gap:8px; }
      .gg-chat-owner-mute-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-room-editor { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:8px;align-items:end; }
      .gg-chat-room-editor label { display:grid;gap:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-room-editor input,.gg-chat-room-editor select { min-width:0;height:35px;padding:0 8px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-room-list { display:grid;gap:7px; }
      .gg-chat-room-item { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-custom-role-actions { display:flex;gap:7px; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-role-editor input,
      #${quinn_1360}[data-theme="dark"] .gg-chat-role-users { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-user-custom-roles,
      #${quinn_1360}[data-theme="dark"] .gg-chat-room-editor input,
      #${quinn_1360}[data-theme="dark"] .gg-chat-room-editor select { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-owner-search { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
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
      #${quinn_1360} { background:rgba(24,32,45,.42);backdrop-filter:blur(2px); }
      #${quinn_1360} .gg-chat-card {
        width:min(1040px,calc(100vw - 32px));height:min(780px,calc(100vh - 32px));
        max-height:calc(100vh - 32px);min-height:min(520px,calc(100vh - 32px));
        border-radius:14px;box-shadow:0 20px 64px rgba(16,24,40,.24);
      }
      #${quinn_1360} .gg-chat-head { min-height:58px;padding:12px 17px;background:var(--chat-surface); }
      #${quinn_1360} .gg-chat-title { font-size:1rem;letter-spacing:-.01em; }
      #${quinn_1360} .gg-chat-body { gap:10px;padding:13px 15px 15px; }
      #${quinn_1360} #casper_2502 { gap:10px; }
      #${quinn_1360} .gg-chat-settings { align-items:flex-end;gap:7px;padding:8px 10px;border-radius:8px; }
      #${quinn_1360} .gg-chat-settings .gg-chat-mod { min-height:34px;padding:0 10px;border-radius:6px;font-size:.72rem; }
      #${quinn_1360} .gg-chat-action-menu-panel { max-height:min(60vh,420px);overflow:auto; }
      #${quinn_1360} .gg-chat-room { min-width:150px; }
      #${quinn_1360} .gg-chat-messages { min-height:0;padding:6px 13px;border-radius:8px; }
      #${quinn_1360} .gg-chat-message-toolbar { gap:8px; }
      #${quinn_1360} .gg-chat-message-search { height:36px;border-radius:7px; }
      #${quinn_1360} #zoe_1021 { padding:8px;border-radius:8px; }
      #${quinn_1360} .gg-chat-admin-header { align-items:center;padding-bottom:12px;border-bottom:1px solid var(--chat-line); }
      #${quinn_1360} .gg-chat-admin-actions { display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:10px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${quinn_1360} .gg-chat-admin-actions .gg-chat-mod { justify-content:flex-start;min-height:38px;padding:0 11px;border-radius:6px;background:var(--chat-surface);text-align:left; }
      #${quinn_1360} .gg-chat-owner-panel { gap:12px; }
      #${quinn_1360} .gg-chat-admin-section,#${quinn_1360} .gg-chat-user-directory { gap:9px;padding:13px;border-radius:9px;box-shadow:none; }
      #${quinn_1360} .gg-chat-role-permissions { grid-template-columns:repeat(2,minmax(0,1fr));gap:6px; }
      #${quinn_1360} .gg-chat-role-permissions label { min-height:34px;padding:7px 9px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);line-height:1.4; }
      #${quinn_1360}[data-view="logs"] .gg-chat-card,#${quinn_1360}[data-view="word-alerts"] .gg-chat-card { width:min(900px,calc(100vw - 32px)); }
      #${quinn_1360}[data-view="logs"] .gg-chat-admin-tools { display:grid;gap:12px; }
      #${quinn_1360}[data-view="logs"] .gg-chat-logs,#${quinn_1360}[data-view="word-alerts"] .gg-chat-word-alert-list { max-height:min(68vh,620px); }
      @media(max-width:600px) {
        #${quinn_1360} .gg-chat-card { width:calc(100vw - 16px);height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:9px; }
        #${quinn_1360} .gg-chat-body { padding:9px; }
        #${quinn_1360} .gg-chat-settings { display:grid;grid-template-columns:repeat(2,minmax(0,1fr)); }
        #${quinn_1360} .gg-chat-room { grid-column:1/-1; }
        #${quinn_1360} .gg-chat-settings .gg-chat-mod { width:100%; }
        #${quinn_1360} .gg-chat-role-permissions { grid-template-columns:1fr; }
        #${quinn_1360} .gg-chat-role-editor-fields { grid-template-columns:repeat(3,minmax(0,1fr)); }
        #${quinn_1360} .gg-chat-role-editor-fields input[type="color"] { width:100%; }
        #${aaron_5216}[data-step="rules"] .gg-chat-name-card { width:calc(100vw - 20px);max-height:calc(100vh - 24px);padding:18px; }
        #${aaron_5216}[data-step="rules"] .gg-chat-rules-copy { max-height:48vh; }
      }
      #${quinn_1360}[data-view="logs"] #mila_5442,
      #${quinn_1360}[data-view="word-alerts"] .gg-chat-word-alerts {
        align-content:start;padding:16px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-surface);
      }
      #${quinn_1360}[data-view="bans"] #casper_2502 > :not(#luna_7806) { display:none; }
      #${quinn_1360}[data-view="bans"] #jasmine_4186 { display:none; }
      #${quinn_1360}[data-view="bans"] #luna_7806 { display:grid;gap:12px; }
      #${quinn_1360}[data-view="logs"] .gg-chat-logs { max-height:65vh; }
      #${quinn_1360}[data-view="word-alerts"] .gg-chat-word-alert-list { max-height:65vh; }
      .gg-chat-content { margin:0;color:var(--chat-ink);font-size:.8rem;line-height:1.45;white-space:pre-wrap; }
      .gg-chat-compose { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center; }
      #zoe_1021.gg-chat-compose { grid-template-columns:minmax(0,1fr) auto auto; }
      .gg-chat-compose { position:relative; }
      #${quinn_1360} #zoe_1021 { flex:none;padding:9px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-subtle); }
      #${quinn_1360} #zoe_1021 .gg-chat-input { height:40px;border-radius:8px; }
      #${quinn_1360} #zoe_1021 .gg-chat-compose-emoji { width:40px;height:40px;border-radius:8px; }
      #${quinn_1360} #zoe_1021 .gg-chat-button { min-height:40px;border-radius:8px; }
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
      .gg-chat-mention-self { background:rgba(229,57,53,.2);color:#olivia_3043; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-mention { background:rgba(125,142,255,.2);color:#lisa_1379; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-mention-self { background:rgba(240,92,92,.22);color:#maya_9755; }
      #${quinn_1360}[data-theme="dark"] button.gg-chat-mention:hover { background:rgba(125,142,255,.32); }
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
      .gg-chat-custom-emoji-form input { min-width:0;max-width:100%;height:34px;padding:0 8px;border:1px solid #stefan_8680;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-custom-emoji-list { display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-custom-emoji-item { display:flex;align-items:center;gap:6px;padding:4px 7px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);font-size:.72rem; }
      .gg-chat-custom-emoji-item img { width:24px;height:24px;object-fit:contain; }
      .gg-chat-empty { padding:28px 8px;text-align:center;color:var(--chat-muted);font-size:.82rem; }
      .gg-chat-message-status.error { color:#maya_2959; }

      .gg-chat-admin-nav { display:none; }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-card { display:grid !important;grid-template-columns:224px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr); }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-head { grid-column:1/-1;grid-row:1; }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-admin-nav { display:flex;grid-column:1;grid-row:2;flex-direction:column;gap:2px;min-height:0;overflow:auto;padding:14px 12px;border-right:1px solid var(--chat-line);background:var(--chat-surface); }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-body { grid-column:2;grid-row:2;min-height:0;overflow:auto; }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-card { width:min(1120px,calc(100vw - 40px)) !important;height:min(820px,calc(100vh - 40px)) !important;max-height:none !important; }
      #${quinn_1360}[data-admin-nav="1"] :is(#stefan_1020,#wout_9697,#vera_6836,#yannick_3085,#vera_2818,#daan_6797,#stijn_8776,.gg-chat-admin-actions) { display:none !important; }
      #${quinn_1360}[data-admin-nav="1"] #rick_2603 { display:none !important; }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-body .gg-chat-button { border-color:#victor_6175;background:#victor_6175; }
      #${quinn_1360}[data-admin-nav="1"] .gg-chat-body .gg-chat-button:hover:not(:disabled) { border-color:#ruben_7836;background:#ruben_7836; }
      .gg-chat-admin-brand { display:flex;align-items:center;gap:10px;padding:2px 8px 14px;color:var(--chat-ink);font-weight:800;font-size:.95rem; }
      .gg-chat-admin-brand svg { width:30px;height:auto;flex:none; }
      .gg-chat-admin-group { padding:14px 10px 5px;color:var(--chat-muted);font-size:.64rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase; }
      .gg-chat-admin-nav-item { display:flex;align-items:center;width:100%;padding:9px 11px;border:0;border-radius:9px;background:transparent;color:var(--chat-ink);font:inherit;font-size:.84rem;text-align:left;cursor:pointer; }
      .gg-chat-admin-nav-item:hover { background:var(--chat-subtle); }
      .gg-chat-admin-nav-item.on { background:#victor_6175;color:#yara_7098;font-weight:700; }
      .gg-chat-admin-nav-item:focus-visible { outline:2px solid #victor_6175;outline-offset:2px; }
      .gg-chat-admin-nav-back { margin-top:auto;padding-top:12px; }
      .gg-chat-admin-nav-back .gg-chat-admin-nav-item { border:1px solid var(--chat-line);justify-content:center; }
      #jasmine_4186[data-admin-tab="users"] :is(#luna_1243,#willem_6771,#laura_3021) { display:none; }
      #jasmine_4186[data-admin-tab="bots"] :is(#willem_6771,#laura_3021,#amber_3807) { display:none; }
      #jasmine_4186[data-admin-tab="rules"] :is(#luna_1243,#laura_3021,#amber_3807) { display:none; }
      #jasmine_4186[data-admin-tab="emoji"] :is(#luna_1243,#willem_6771,#amber_3807) { display:none; }
      .gg-chat-owner-summary { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px; }
      .gg-chat-owner-summary div { padding:11px 14px;border:1px solid var(--chat-line);border-radius:11px;background:var(--chat-surface);color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-owner-summary b { display:block;color:var(--chat-ink);font-size:1.4rem;line-height:1.2; }
      .gg-chat-owner-filters { display:flex;flex-wrap:wrap;gap:8px; }
      .gg-chat-owner-filter { height:34px;padding:0 14px;border:1.5px solid var(--chat-line);border-radius:9px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem;cursor:pointer; }
      .gg-chat-owner-filter.on { border-color:#victor_6175;color:#victor_6175;font-weight:700; }
      #${quinn_1360} .gg-chat-owner-row { display:block;padding:0;border-bottom:1px solid var(--chat-line); }
      #${quinn_1360} .gg-chat-owner-row:last-child { border-bottom:0; }
      .gg-chat-owner-head { display:flex;align-items:center;gap:12px;padding:11px 6px; }
      .gg-chat-owner-head .gg-chat-owner-account { flex:1;min-width:0; }
      .gg-chat-owner-head .gg-chat-owner-account { font-weight:650;font-size:.84rem; }
      #${quinn_1360}[data-admin-nav="1"] #jasmine_4186 > .gg-chat-admin-header { display:none; }
      .gg-chat-owner-head .gg-chat-owner-account { display:flex;flex-direction:column;gap:1px; }
      .gg-chat-owner-head .gg-chat-owner-account small { order:-1;margin:0;color:var(--chat-ink);font-size:.86rem;font-weight:650; }
      .gg-chat-owner-email { color:var(--chat-muted);font-size:.72rem;font-weight:400; }
      .gg-chat-owner-row:hover { background:var(--chat-subtle); }
      .gg-chat-owner-row.open { box-shadow:inset 3px 0 0 #victor_6175; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-owner-pill--bad { background:#4a2327;color:#yannick_4825; }
      .gg-chat-owner-avatar { display:grid;flex:none;width:38px;height:38px;place-items:center;border-radius:50%;color:#yara_7098;font-weight:700;font-size:.9rem; }
      .gg-chat-owner-pill { flex:none;padding:2px 9px;border-radius:6px;background:#6b7280;color:#yara_7098;font-size:.62rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase; }
      .gg-chat-owner-pill--owner { background:#9a651c; }
      .gg-chat-owner-pill--admin { background:#344256; }
      .gg-chat-owner-pill--moderator { background:#267454; }
      .gg-chat-owner-pill--bad { background:#hans_4290;color:#yara_8991; }
      .gg-chat-owner-row .gg-chat-owner-actions { padding:4px 6px 14px 56px;grid-column:auto; }
      .gg-chat-owner-row:not(.open) .gg-chat-owner-actions { display:none; }
      .gg-chat-owner-row.open { background:var(--chat-subtle); }
      .gg-chat-owner-rolerow { display:flex;flex:1 1 100%;align-items:center;gap:8px; }
      @media(max-width:700px) {
        #${quinn_1360}[data-admin-nav="1"] .gg-chat-card { grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr);width:calc(100vw - 16px) !important;height:calc(100vh - 16px) !important; }
        #${quinn_1360}[data-admin-nav="1"] .gg-chat-admin-nav { grid-row:2;flex-direction:row;align-items:center;overflow-x:auto;padding:8px;border-right:0;border-bottom:1px solid var(--chat-line); }
        #${quinn_1360}[data-admin-nav="1"] .gg-chat-body { grid-column:1;grid-row:3; }
        .gg-chat-admin-brand,.gg-chat-admin-group { display:none; }
        .gg-chat-admin-nav-item { width:auto;flex:none;white-space:nowrap; }
        .gg-chat-admin-nav-back { margin:0 0 0 auto;padding:0; }
        .gg-chat-owner-summary { grid-template-columns:repeat(2,minmax(0,1fr)); }
        .gg-chat-owner-row .gg-chat-owner-actions { padding-left:6px; }
      }
      #alex_6268 .gg-chat-topbar-menu-panel { gap:0;min-width:220px;padding:6px;border-radius:10px; }
      #alex_6268 .gg-chat-topbar-menu-panel .gg-chat-mod { display:flex;align-items:center;min-height:36px;padding:0 12px;border:0;border-radius:7px;background:transparent;color:var(--chat-ink);font-size:.8rem; }
      #alex_6268 .gg-chat-topbar-menu-panel .gg-chat-mod:hover { background:var(--chat-subtle); }
      #alex_6268 .gg-chat-topbar-menu-panel .gg-chat-mod:focus-visible { outline:2px solid #victor_6175;outline-offset:-2px; }
      #alex_6268 #ruben_4947 { margin-bottom:5px;padding-bottom:0;border-radius:7px 7px 0 0;border-bottom:1px solid var(--chat-line);font-weight:700; }
      #alex_6268 #ruben_4947::after { content:"›";margin-left:auto;color:#victor_6175;font-size:1.1rem; }
      #alex_6268 .gg-chat-topbar-menu-panel { display:none !important; }
      #alex_6268 > .gg-chat-topbar-menu-toggle::after { display:none; }
      #${quinn_1360} .gg-chat-head { background:var(--chat-surface) !important; }
      #${quinn_1360} .gg-chat-settings-toggle { width:31px;height:31px;border-radius:6px; }
      #${quinn_1360} .gg-chat-settings-toggle svg { width:16px;height:16px; }
      .gg-chat-word-popup { position:fixed;inset:0;z-index:100010;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(24,32,45,.35); }
      .gg-chat-word-popup-card { display:grid;grid-template-columns:auto 1fr;align-items:center;gap:6px 16px;width:min(380px,100%);padding:20px 22px;border:1px solid #lisa_6905;border-radius:12px;background:#zara_7913;text-align:left;box-shadow:0 8px 28px rgba(16,24,40,.16);color:#22252b; }
      .gg-chat-word-popup-card svg { grid-row:1 / span 2;width:54px;height:auto; }
      .gg-chat-word-popup-card h3 { margin:0;font-size:.98rem;font-weight:600;line-height:1.35;overflow-wrap:anywhere; }
      .gg-chat-word-popup-card h3 b { font-weight:700;color:#22252b; }
      .gg-chat-word-popup-card p { margin:0;color:#8b8479;font-size:.84rem; }
      .gg-chat-word-popup-count { display:none; }
      .gg-chat-word-popup-actions { grid-column:1 / -1;display:flex;justify-content:flex-end;gap:8px;margin-top:10px; }
      .gg-chat-word-popup-actions button { min-height:36px;padding:0 16px;border:1px solid #victor_6175;border-radius:6px;background:#victor_6175;color:#yara_7098;font:inherit;font-size:.84rem;font-weight:650;cursor:pointer; }
      .gg-chat-word-popup-actions button:hover:not(:disabled) { border-color:#ruben_7836;background:#ruben_7836; }
      .gg-chat-word-popup-actions button.secondary { border-color:#alex_4959;background:transparent;color:#6f695f; }
      .gg-chat-word-popup-actions button:disabled { opacity:.6;cursor:default; }
      .gg-chat-word-popup-actions button.secondary:hover:not(:disabled) { border-color:#alex_4959;background:#yara_7098;color:#22252b; }
      #${quinn_1360}[data-words-tab="whitelist"] .gg-chat-bw-section { display:none; }
      #${quinn_1360}:not([data-words-tab="whitelist"]) .gg-chat-wl-section { display:none; }
      .gg-chat-bw-section,.gg-chat-wl-section { display:grid;gap:8px; }
      #yara_8406 { display:grid;gap:8px;padding:12px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface); }
      #xander_4059 { display:grid;gap:6px;margin:0;padding:0;list-style:none; }
      #xander_4059 li { display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle);cursor:grab;user-select:none; }
      #xander_4059 li.dragging { opacity:.45; }
      #xander_4059 li.over { border-color:#victor_6175;background:#zara_1405; }
      #xander_4059 .grip { color:var(--chat-muted);font-size:1rem;line-height:1; }
      #xander_4059 .pos { margin-left:auto;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-msg-pending { opacity:.6;pointer-events:none; }
      #jasmine_4186:not([data-admin-tab="day"]) #roos_1558 { display:none; }
      #jasmine_4186[data-admin-tab="day"] :is(#luna_1243,#willem_6771,#laura_3021,#amber_3807) { display:none; }
      #roos_1558 { display:grid;gap:12px; }
      .gg-chat-day-controls { display:flex;gap:8px;align-items:center; }
      .gg-chat-day-cards { grid-template-columns:repeat(4,minmax(0,1fr)); }
      #${quinn_1360} [hidden] { display:none !important; }
      #${quinn_1360}[data-view="logs"] #casper_2502 > :not(.gg-chat-admin-tools) { display:none; }
      #${quinn_1360}[data-view="logs"] #jasmine_4186 { display:none; }
      #${quinn_1360}[data-view="logs"] .gg-chat-admin-tools[hidden] { display:none; }
      #${quinn_1360}[data-view="logs"] #luna_7806 { display:none; }
      #${quinn_1360}[data-view="word-alerts"] #casper_2502,
      #${quinn_1360}[data-view="word-alerts"] #jasmine_4186 { display:none; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-card {
        width:min(620px,100%);height:auto;max-height:calc(100vh - 36px);min-height:0;
      }
      #${quinn_1360}[data-view="owner-settings"] .gg-chat-card,
        #${quinn_1360}[data-view="owner-themes"] .gg-chat-card,
      #${quinn_1360}[data-view="owner-mutes"] .gg-chat-card,
      #${quinn_1360}[data-view="logs"] .gg-chat-card,
      #${quinn_1360}[data-view="blocked-words"] .gg-chat-card,
      #${quinn_1360}[data-view="word-alerts"] .gg-chat-card {
        width:min(960px,calc(100vw - 40px));height:min(820px,calc(100vh - 40px));max-height:none;
      }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-head { padding:9px 12px; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-presence { display:none; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-body { gap:8px;padding:12px;overflow:auto; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-owner-panel,
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-word-alerts { gap:8px; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-owner-row { gap:7px;padding:8px 0; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-owner-row select { height:32px; }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-owner-search { height:33px; }
      #${quinn_1360}:not([data-view="chat"]) #stijn_9126,
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-owner-mute-list,
      #${quinn_1360}:not([data-view="chat"]) #anouk_6663,
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-room-list,
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-blocked-words {
        max-height:42vh;overflow:auto;padding-right:4px;
      }
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-log,
      #${quinn_1360}:not([data-view="chat"]) .gg-chat-word-alert { padding-top:7px;padding-bottom:7px; }
      #${quinn_1360}[data-view="blocked-words"] #casper_2502,
      #${quinn_1360}[data-view="blocked-words"] #jasmine_4186,
      #${quinn_1360}[data-view="blocked-words"] #aaron_8088,
      #${quinn_1360}[data-view="blocked-words"] #isa_8858 { display:none; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-theme { border-color:#414c5b;background:#252f3b;color:#yara_5742; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-theme:hover { border-color:#536174;background:#303b49;color:#ruben_2417; }
      #${quinn_1360}[data-theme="dark"] .gg-chat-fullscreen { border-color:#414c5b;background:#252f3b;color:var(--chat-muted); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-fullscreen:hover { border-color:#536174;background:#303b49;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-settings-toggle,
      #${quinn_1360}[data-theme="dark"] .gg-chat-settings-panel { border-color:#414c5b;background:#202833;color:var(--chat-ink); }
      #${quinn_1360}[data-theme="dark"] .gg-chat-settings-panel input[type="text"] { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      @media(max-width:500px) {
        #${quinn_1360} { padding:8px; }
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
        #${quinn_1360} .gg-chat-msg { padding:3px 0; }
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
      #${quinn_1360} { font-size:14px; }
      #${quinn_1360} .gg-chat-card { width:min(960px,100%);border-radius:4px;box-shadow:0 6px 24px rgba(16,24,40,.22); }
      #${quinn_1360} .gg-chat-head { gap:8px;padding:10px 16px;background:var(--chat-subtle); }
      #${quinn_1360} .gg-chat-body { gap:8px;padding:12px 16px 14px; }
      #${quinn_1360} .gg-chat-userbar { padding:2px 0;border:0;border-radius:0;background:transparent;color:var(--chat-muted);font-size:.78rem; }
      #${quinn_1360} .gg-chat-message-search { height:34px;padding:0 10px;border-radius:3px;font-size:.84rem; }
      #${quinn_1360} .gg-chat-messages { padding:0;border:1px solid var(--chat-line);border-radius:3px;background:var(--chat-surface); }
      #${quinn_1360} .gg-chat-msg-row { align-items:flex-start;gap:8px;margin:0;padding:8px 12px;border:0;border-bottom:1px solid var(--chat-line);border-radius:0; }
      #${quinn_1360} .gg-chat-msg-row:last-child { border-bottom:0; }
      #${quinn_1360} .gg-chat-msg-row:hover { background:var(--chat-subtle); }
      #${quinn_1360} .gg-chat-msg { gap:10px;padding:0;align-items:flex-start; }
      #${quinn_1360} .gg-chat-avatar { width:32px;height:32px;margin-top:1px; }
      #${quinn_1360} .gg-chat-msg-head { gap:3px 8px;margin-bottom:1px;align-items:baseline; }
      #${quinn_1360} .gg-chat-msg-name { font-size:.88rem;font-weight:700; }
      #${quinn_1360} .gg-chat-time { color:var(--chat-muted);font-size:.72rem; }
      #${quinn_1360} .gg-chat-content { font-size:.9rem;line-height:1.45; }
      #${quinn_1360} .gg-chat-reply-quote { margin:0 0 4px;padding:2px 0 2px 8px;border:0;border-left:2px solid #willem_7317;border-radius:0;background:transparent;font-size:.8rem; }
      #${quinn_1360} .gg-chat-reaction { min-height:24px;padding:0 8px;border-radius:3px;font-size:.78rem; }
      #${quinn_1360} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:0;padding:0;opacity:.4;transition:opacity .1s; }
      #${quinn_1360} .gg-chat-msg-row:hover .gg-chat-message-controls,
      #${quinn_1360} .gg-chat-msg-row:focus-within .gg-chat-message-controls { opacity:1; }
      #${quinn_1360} .gg-chat-message-controls .gg-chat-icon-action,
      #${quinn_1360} .gg-chat-message-controls .gg-chat-mod-icon { width:26px;height:26px;border:0;border-radius:3px;background:transparent; }
      #${quinn_1360} .gg-chat-message-actions { gap:0;padding:0;border:0;background:transparent; }
      #${quinn_1360} #zoe_1021 { padding:0;border:0;background:transparent;box-shadow:none;gap:6px; }
      #${quinn_1360} #zoe_1021 .gg-chat-input { height:38px;border:1px solid #lisa_9126;border-radius:3px;background:var(--chat-surface);font-size:.9rem; }
      #${quinn_1360} #zoe_1021 .gg-chat-input:focus { border-color:var(--chat-accent);outline:0;box-shadow:none; }
      #${quinn_1360} #zoe_1021 .gg-chat-compose-emoji { width:38px;height:38px;border:1px solid #lisa_9126;border-radius:3px;background:var(--chat-surface); }
      #${quinn_1360} #zoe_1021 .gg-chat-button { min-height:38px;padding:0 16px;border-radius:3px;font-size:.84rem; }
      .gg-chat-typing { display:flex;align-items:center;gap:7px;height:18px;margin:0 2px;color:var(--chat-muted);font-size:.78rem; }
      .gg-chat-typing:empty { visibility:hidden; }
      .gg-chat-typing-dots { display:inline-flex;gap:3px; }
      .gg-chat-typing-dots i { width:4px;height:4px;border-radius:50%;background:var(--chat-muted);animation:gg-typing-bounce 1.2s infinite ease-in-out; }
      .gg-chat-typing-dots i:nth-child(2) { animation-delay:.15s; }
      .gg-chat-typing-dots i:nth-child(3) { animation-delay:.3s; }
      @keyframes gg-typing-bounce { 0%,60%,100% { opacity:.3; } 30% { opacity:1; } }
      @media (prefers-reduced-motion:reduce) { .gg-chat-typing-dots i { animation:none;opacity:.7; } }
    `
		document.head.appendChild(max_7292)
		const roos_9922 = document.createElement('div')
		roos_9922.id = quinn_1360
		roos_9922.setAttribute('role', 'dialog')
		roos_9922.setAttribute('aria-modal', 'true')
		roos_9922.setAttribute('aria-label', 'Chat')
		roos_9922.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <button class="gg-chat-presence" id="yannick_7049" type="button" aria-label="Online leden bekijken" aria-describedby="niels_6950">
            <svg class="gg-chat-presence-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <span id="bram_6267">0</span>
            <span class="gg-chat-presence-tooltip" id="niels_6950" role="tooltip">
              <strong>Online in deze ruimte</strong>
              <span class="gg-chat-presence-tooltip-status" id="fleur_1875">Verbind met een chatruimte om online leden te bekijken.</span>
              <span class="gg-chat-presence-tooltip-list" id="bas_2759"></span>
            </span>
          </button>
          <strong class="gg-chat-title">Chat</strong>
          <details class="gg-chat-topbar-menu" id="hans_9832" hidden>
            <summary class="gg-chat-mod gg-chat-topbar-menu-toggle">
              <svg class="gg-chat-topbar-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9h11a4 4 0 0 1 3.8 5.3l-1.1 3.2a2 2 0 0 1-3.1 1l-3.1-2.2h-4l-3.1 2.2a2 2 0 0 1-3.1-1l-1.1-3.2A4 4 0 0 1 6.5 9Z"/><path d="M7 12v4m-2-2h4m7-.5h.01M18 15.5h.01"/></svg>
              <span>Spelletjes</span>
            </summary>
            <div class="gg-chat-topbar-menu-panel" aria-label="Spelletjes">
              <button class="gg-chat-mod" id="mila_6332" type="button">🔢 Counting</button>
              <button class="gg-chat-mod" id="yara_1730" type="button">🎯 Raad het getal</button>
              <button class="gg-chat-mod" id="niels_8148" type="button">🔤 Woordenslang</button>
            </div>
          </details>
          <details class="gg-chat-topbar-menu" id="alex_6268" hidden>
            <summary class="gg-chat-mod gg-chat-topbar-menu-toggle">
              <svg class="gg-chat-topbar-menu-icon" id="lars_2927" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 5 4 4-7 4 7 5-4-2 11H5L3 8Z"/><path d="M6 22h12"/></svg>
              <svg class="gg-chat-topbar-menu-icon" id="leon_6202" viewBox="0 0 24 24" aria-hidden="true" hidden><path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>
              <span id="casper_4207">Owner beheer</span>
            </summary>
            <div class="gg-chat-topbar-menu-panel" aria-label="Owner beheer">
              <button class="gg-chat-mod" id="ruben_4947" type="button" hidden>Chatbeheer</button>
              <button class="gg-chat-mod" id="mila_7413" type="button" hidden>Gebruikers dempen</button>
              <button class="gg-chat-mod" id="tessa_9951" type="button" hidden>Gebande accounts</button>
              <button class="gg-chat-mod" id="stefan_6576" type="button" hidden>Geblokkeerde woorden</button>
              <button class="gg-chat-mod" id="sofia_8570" type="button" hidden>Woordfiltermeldingen</button>
              <button class="gg-chat-mod" id="sam_9975" type="button" hidden>Moderatielogboek</button>
            </div>
          </details>
          <button class="gg-chat-settings-toggle" type="button" aria-label="Chatinstellingen openen" title="Chatinstellingen openen" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.7 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.7 8.92a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.02 4a1.65 1.65 0 0 0 1-1.51V2.4a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
          </button>
          <button class="gg-chat-fullscreen" type="button" aria-label="Volledig scherm inschakelen" title="Volledig scherm inschakelen" aria-pressed="false"></button>
          <button class="gg-chat-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
          <section class="gg-chat-settings-panel" id="maarten_6296" aria-label="Chatinstellingen" tabindex="-1" hidden>
            <strong>Chatinstellingen</strong>
            <button class="gg-chat-mod" id="alex_4454" type="button">Mijn profiel</button>
            <div class="gg-chat-theme-setting">
              <div class="gg-chat-theme-setting-copy">
                <strong>Donkere modus</strong>
                <span class="gg-chat-theme-setting-status" id="fleur_8750">Uit</span>
              </div>
              <button class="gg-chat-theme" type="button" aria-label="Donkere modus inschakelen" title="Donkere modus inschakelen" aria-pressed="false"></button>
            </div>
            <div class="gg-chat-room-setting" id="luna_3614" hidden>
              <strong>Chatruimte</strong>
              <label class="gg-chat-room-topbar" id="olivia_3887">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-5 4v-4.5a2.5 2.5 0 0 1-2-2.5Z"/></svg>
                <select class="gg-chat-input" id="tessa_2621" aria-label="Ruimte">
                  <option value="algemeen">Algemeen</option>
                </select>
              </label>
            </div>
            <label class="gg-chat-preference" for="maya_4080">Accentkleur
              <input id="maya_4080" type="color" value="#victor_6175">
            </label>
            <input id="casper_6868" type="hidden">
            <label class="gg-chat-preference-check" for="milo_6189">
              <input id="milo_6189" type="checkbox" checked>
              Toon de Verstuur-knop
            </label>
            <label class="gg-chat-preference-check" id="lotte_8863" for="bram_2673" hidden>
              <input id="bram_2673" type="checkbox">
              Verberg regels voor mij
            </label>
            <label class="gg-chat-preference-check" id="jelle_7801" for="lotte_9701" hidden>
              <input id="lotte_9701" type="checkbox">
              Verberg mijn badge voor iedereen
            </label>
            <label class="gg-chat-preference-check" id="maarten_6146" for="koen_8627" hidden>
              <input id="koen_8627" type="checkbox">
              Toon mijn verified-badge in plaats van mijn rolbadge
            </label>
            <label class="gg-chat-preference" id="thomas_7207" for="bas_6656" hidden>Mijn zichtbare badge
              <select id="bas_6656" class="gg-chat-input"></select>
            </label>
          </section>
        </header>
        <aside class="gg-chat-admin-nav" id="tessa_5953" aria-label="Beheer" hidden></aside>
        <div class="gg-chat-body">
          <section class="gg-chat-auth" id="ruben_2039" aria-labelledby="maarten_5284">
            <div class="gg-chat-auth-card">
              <div class="gg-chat-auth-side">
                <svg class="gg-chat-auth-rossi" viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#victor_6175"/><path d="M216 24 L148 82 L204 126 Z" fill="#victor_6175"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#victor_6175"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#jelle_3380"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_7098"/><circle cx="165" cy="124" r="3" fill="#yara_7098"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg>
                <strong>Yalsify chat</strong>
                <span>Meld je aan om mee te praten.</span>
              </div>
              <div class="gg-chat-auth-main">
              <div class="gg-chat-auth-intro">
                <h2 id="maarten_5284">Aanmelden</h2>
              </div>
              <div class="gg-chat-auth-provider-list">
                <button class="gg-chat-button gg-chat-auth-provider" data-auth-provider="google" type="button">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.35 12.2c0-.7-.06-1.37-.18-2.02H12v3.82h5.24a4.48 4.48 0 0 1-1.94 2.94v2.4h3.14c1.84-1.7 2.91-4.2 2.91-7.14Z"/><path fill="#34A853" d="M12 21.72c2.63 0 4.84-.87 6.45-2.37l-3.14-2.4c-.87.58-1.98.93-3.31.93-2.54 0-4.7-1.71-5.47-4.01H3.28v2.48A9.73 9.73 0 0 0 12 21.72Z"/><path fill="#rick_4005" d="M6.53 13.87a5.84 5.84 0 0 1 0-3.74V7.65H3.28a9.73 9.73 0 0 0 0 8.7l3.25-2.48Z"/><path fill="#fleur_1405" d="M12 6.12c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.83 3.2 14.63 2.28 12 2.28a9.73 9.73 0 0 0-8.72 5.37l3.25 2.48C7.3 7.83 9.46 6.12 12 6.12Z"/></svg>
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
              <div class="gg-chat-message-status" id="sofia_5073" role="status" aria-live="polite"></div>
              </div>
            </div>
          </section>
          <div class="gg-chat-block-screen" id="amber_9093" role="alert" hidden>
            <button class="gg-chat-close gg-chat-block-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
            <svg class="gg-chat-block-rossi" id="robin_7872" viewBox="0 0 256 256" aria-hidden="true"></svg>
            <h3 id="yara_9112"></h3>
            <p id="milo_6066"></p>
            <div class="gg-chat-block-timer" id="lars_6586" aria-live="off"></div>
            <p class="gg-chat-block-reason" id="sofia_8857" hidden></p>
            <button class="gg-chat-button" id="nina_1487" type="button">Uitloggen</button>
          </div>
          <div class="gg-chat-message-status" id="sam_4794">Kies een manier om door te gaan en mee te praten.</div>
          <div class="gg-chat-userbar" id="rick_2603" hidden>
            <span id="pieter_5275"></span>
            <button class="gg-chat-button" id="koen_8149" type="button">Uitloggen</button>
          </div>
          <div id="alex_4723" hidden>
            <div class="gg-chat-restriction" id="dylan_8096" hidden></div>
            <div id="casper_2502">
              <div class="gg-chat-message-status" id="stijn_5927" role="status" aria-live="polite"></div>
              <section class="gg-chat-command-help" id="robin_8341" aria-label="Botcommando's" hidden></section>
              <div class="gg-chat-pinned" id="luna_5235" aria-label="Vastgemaakte berichten" hidden></div>
              <div class="gg-chat-message-toolbar">
                <input class="gg-chat-message-search" id="zoe_6116" type="search" placeholder="Zoek in geladen berichten…" aria-label="Zoek in geladen berichten">
                <span class="gg-chat-message-count" id="luna_3990" role="status" aria-live="polite"></span>
                <button class="gg-chat-jump-latest" id="stefan_1262" type="button" hidden>Naar nieuwste</button>
              </div>
              <div class="gg-chat-messages" id="finn_4045" aria-live="polite"><div class="gg-chat-empty">Berichten laden…</div></div>
              <div class="gg-chat-typing" id="thomas_6156" aria-live="polite"></div>
              <form class="gg-chat-compose" id="zoe_1021">
                <div class="gg-chat-reply-pending" id="alex_2947" hidden>
                  <span id="bram_7528"></span>
                  <button id="nina_4889" type="button" aria-label="Antwoord annuleren">×</button>
                </div>
                <input class="gg-chat-input" id="mila_4029" maxlength="1000" autocomplete="off" placeholder="Typ een bericht… (gebruik :fire: voor een emoji)" aria-label="Bericht">
                <button class="gg-chat-compose-emoji" id="roos_9645" type="button" aria-label="Emoji invoegen" title="Emoji invoegen" aria-expanded="false" aria-controls="willem_3022"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14.5s1.3 2 4 2 4-2 4-2"/><path d="M9 9.5h.01M15 9.5h.01"/></svg></button>
                <button class="gg-chat-button" id="jasmine_9265" type="submit" disabled>Verstuur</button>
                <div class="gg-chat-emoji-suggestions" id="daan_6882" role="listbox" aria-label="Emoji-suggesties" hidden></div>
                <div class="gg-chat-emoji-picker" id="willem_3022" hidden></div>
                <div class="gg-chat-mention-menu" id="bram_1072" role="listbox" aria-label="Gebruikers en rollen" hidden></div>
              </form>
              <div class="gg-chat-admin-tools" id="mila_5442" hidden>
                <div class="gg-chat-admin-header">
                  <strong>Moderatie-logboek</strong>
                  <button class="gg-chat-mod" id="wout_9697" type="button">Terug naar chat</button>
                </div>
                <div class="gg-chat-logs" id="olivia_2863"></div>
              </div>
              <div class="gg-chat-ban-tools" id="luna_7806" hidden>
                <div class="gg-chat-admin-header">
                  <strong>Gebande accounts</strong>
                  <button class="gg-chat-mod" id="vera_6836" type="button">Terug naar chat</button>
                </div>
                <div class="gg-chat-message-status" id="roos_5286" role="status" aria-live="polite"></div>
                <div id="max_1065"></div>
              </div>
            </div>
            <section class="gg-chat-owner-panel" id="jasmine_4186" data-admin-tab="users" hidden>
              <div class="gg-chat-admin-header">
                <div class="gg-chat-admin-heading">
                  <h2>Chatbeheer</h2>
                  <p class="gg-chat-owner-status" id="casper_9726">Beheer chatnamen en rollen van gebruikers.</p>
                </div>
                <button class="gg-chat-mod" id="stefan_1020" type="button">Terug naar chat</button>
              </div>
              <nav class="gg-chat-admin-actions" aria-label="Beheertools">
                <button class="gg-chat-mod" id="jelle_3159" type="button">Rollen beheren</button>
                <button class="gg-chat-mod" id="willem_8197" type="button">Gebruikers dempen</button>
                <button class="gg-chat-mod" id="lars_1441" type="button">Thema-bibliotheek</button>
              </nav>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="luna_1243" hidden>
                  <strong>Botprofielen</strong>
                  <div class="gg-chat-owner-status" id="pieter_5075" role="status" aria-live="polite"></div>
                  <div class="gg-chat-bot-profile-list" id="laura_3906"></div>
                </section>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="willem_6771" hidden>
                  <strong>Chatregels vóór deelname</strong>
                  <textarea id="alex_5643" maxlength="5000" aria-label="Chatregels"></textarea>
                  <button class="gg-chat-button" id="koen_3547" type="button">Regels opslaan</button>
                  <div class="gg-chat-owner-status" id="stefan_3216" role="status" aria-live="polite"></div>
                </section>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="laura_3021" hidden>
                <strong>Eigen emoji's toevoegen</strong>
                <form class="gg-chat-custom-emoji-form" id="laura_9509">
                  <label>Naam (letters, cijfers en _)<input id="lars_8036" type="text" maxlength="24" pattern="[A-Za-z0-9_]{2,24}" placeholder="bijv. yalsify" required></label>
                  <label>Afbeelding (PNG, JPG, GIF of WebP)<input id="seppe_9751" type="file" accept="image/png,image/jpeg,image/gif,image/webp" required></label>
                  <button class="gg-chat-button" id="lotte_3844" type="submit">Emoji toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="eva_5603" role="status" aria-live="polite"></div>
                <div class="gg-chat-custom-emoji-list" id="koen_7125"></div>
              </section>
              <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="roos_1558">
                <div class="gg-chat-user-directory-head"><h3>Dagoverzicht</h3></div>
                <div class="gg-chat-day-controls">
                  <input id="tim_1077" type="date" aria-label="Dag">
                  <button class="gg-chat-mod" id="sam_7909" type="button">Vernieuwen</button>
                </div>
                <div class="gg-chat-owner-summary gg-chat-day-cards" id="pieter_6012"></div>
                <div class="gg-chat-owner-status" id="eli_5203" role="status" aria-live="polite"></div>
              </section>
              <section class="gg-chat-user-directory" id="amber_3807">
                <div class="gg-chat-user-directory-head"><h3>Gebruikers</h3></div>
                <div class="gg-chat-owner-summary" id="lotte_9301"></div>
                <input class="gg-chat-owner-search" id="zara_5043" type="search" placeholder="Zoek op e-mailadres of chatnaam…" aria-label="Zoek gebruikers op e-mailadres of chatnaam">
                <div class="gg-chat-owner-filters" id="roos_9340"><button class="gg-chat-owner-filter on" data-filter="all" type="button">Alle</button><button class="gg-chat-owner-filter" data-filter="banned" type="button">Geband</button><button class="gg-chat-owner-filter" data-filter="staff" type="button">Staff</button><button class="gg-chat-owner-filter" data-filter="noname" type="button">Zonder chatnaam</button></div>
                <div class="gg-chat-owner-status" id="yvonne_1293" role="status" aria-live="polite"></div>
                <div id="stijn_9126"></div>
              </section>
            </section>
            <section class="gg-chat-owner-panel" id="milo_4840" hidden>
              <div class="gg-chat-admin-header">
                <div class="gg-chat-admin-heading"><h2>Thema-bibliotheek</h2><p class="gg-chat-owner-status">Beheer thema’s voor iedereen.</p></div>
                <button class="gg-chat-mod" id="stijn_8776" type="button">Terug naar Chatbeheer</button>
              </div>
              <form class="gg-chat-theme-editor" id="casper_9049">
                <input id="eva_3488" type="hidden">
                <label>Naam<input id="aaron_2371" type="text" maxlength="32" autocomplete="off" required></label>
                <div class="gg-chat-theme-fields">
                  <label>Navigatiekleur<input id="lars_2023" type="color" value="#victor_6175" required></label>
                  <label>Achtergrondkleur<input id="jules_3039" type="color" value="#roos_5611" required></label>
                  <label>Lettertype<select id="hans_6080"><option value="system">Systeemstandaard</option><option value="arial">Arial</option><option value="georgia">Georgia</option><option value="verdana">Verdana</option><option value="trebuchet">Trebuchet MS</option><option value="times">Times New Roman</option><option value="monospace">Courier New</option></select></label>
                </div>
                <label class="gg-chat-theme-publish"><input id="nina_7539" type="checkbox" checked> Direct zichtbaar voor iedereen</label>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="stefan_1614" type="submit">Thema opslaan</button>
                  <button class="gg-chat-mod" id="anouk_3681" type="button">Nieuw thema</button>
                </div>
              </form>
              <div class="gg-chat-owner-status" id="lotte_5178" role="status" aria-live="polite"></div>
              <div class="gg-chat-theme-list" id="jasmine_3368"></div>
            </section>
            <section class="gg-chat-owner-panel" id="isa_8858" hidden>
              <div><button class="gg-chat-mod" id="vera_2818" type="button">Terug naar gebruikers</button></div>
              <strong>Rollen beheren</strong>
              <div><button class="gg-chat-mod" id="rick_2183" type="button" hidden>Rollenvolgorde</button></div>
              <div id="yara_8406" hidden>
                <strong>Rollenvolgorde</strong>
                <div class="gg-chat-owner-status">Sleep een rol omhoog of omlaag. De bovenste rol staat bovenaan.</div>
                <ol id="xander_4059"></ol>
              </div>
              <div class="gg-chat-owner-status" id="ruben_9361" role="status" aria-live="polite"></div>
              <form class="gg-chat-role-editor" id="aaron_3379">
                <strong>Owner-badge</strong>
                <div class="gg-chat-role-editor-fields">
                  <input id="willem_8702" type="text" maxlength="16" placeholder="OWNER" aria-label="Owner-badgetekst" required>
                  <input id="emma_4661" type="hidden">
                  <input id="zoe_6513" type="color" value="#9a651c" aria-label="Owner-badgekleur">
                  <input id="lucas_5106" type="color" value="#koen_1353" aria-label="Tweede owner-badgekleur">
                  <select id="emma_3595" aria-label="Owner-naamkleureffect">
                    <option value="solid">Effen</option>
                    <option value="gradient">Naamverloop</option>
                    <option value="rainbow">Regenboognaam</option>
                  </select>
                </div>
                <div id="victor_6820" class="gg-chat-role-emoji-picker" aria-label="Kies een geüploade emoji"></div>
                <div class="gg-chat-owner-status" id="lucas_4891" role="status" aria-live="polite"></div>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="pieter_8030" type="submit">Owner-badge opslaan</button>
                </div>
              </form>
              <form class="gg-chat-role-editor" id="stijn_2795">
                <input id="aaron_7760" type="hidden">
                <div class="gg-chat-role-editor-fields">
                  <input id="sofia_6803" type="text" maxlength="32" placeholder="Rolnaam" aria-label="Rolnaam" required>
                  <input id="sara_8809" type="text" maxlength="16" placeholder="Badge" aria-label="Badgetekst" required>
                  <input id="noah_8184" type="hidden">
                  <input id="willem_5625" type="color" value="#victor_6175" aria-label="Badgekleur">
                  <input id="alex_7412" type="color" value="#koen_1353" aria-label="Tweede badgekleur">
                  <select id="eva_7941" aria-label="Naamkleureffect">
                    <option value="solid">Effen</option>
                    <option value="gradient">Naamverloop</option>
                    <option value="rainbow">Regenboognaam</option>
                  </select>
                </div>
                <div id="jules_6329" class="gg-chat-role-emoji-picker" aria-label="Kies een geüploade emoji"></div>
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
                  <button class="gg-chat-button" id="stefan_4831" type="submit">Rol opslaan</button>
                  <button class="gg-chat-mod" id="stefan_1168" type="button">Nieuwe rol</button>
                </div>
              </form>
              <div id="anouk_6663"></div>
              <div id="yara_4273" hidden>
                <strong>Rolruimtes</strong>
                <form class="gg-chat-room-editor" id="niels_9445">
                  <label>Ruimtenaam<input id="leon_8704" type="text" maxlength="40" required></label>
                  <label>Toegang voor<select id="stefan_9488" required></select></label>
                  <button class="gg-chat-button" type="submit">Ruimte maken</button>
                </form>
                <div class="gg-chat-owner-status" id="hans_9518" role="status" aria-live="polite"></div>
                <div class="gg-chat-room-list" id="sara_6954"></div>
              </div>
            </section>
            <section class="gg-chat-owner-panel" id="aaron_8088" hidden>
              <div><button class="gg-chat-mod" id="daan_6797" type="button">Terug naar Chatbeheer</button></div>
              <strong>Gebruikers dempen</strong>
              <div class="gg-chat-owner-status">Bekijk actieve dempingen en hef ze op. Owners kunnen ook nieuwe accounts dempen (maximaal 7 dagen).</div>
              <input class="gg-chat-owner-search" id="milo_3589" type="search" placeholder="Zoek op e-mailadres of chatnaam…" aria-label="Zoek accounts om te dempen">
              <div class="gg-chat-owner-status" id="dylan_3598" role="status" aria-live="polite"></div>
              <div class="gg-chat-owner-mute-list" id="katie_3563"></div>
            </section>
            <section class="gg-chat-owner-panel" id="maarten_7116" hidden>
              <div><button class="gg-chat-mod" id="yannick_3085" type="button">Terug naar chat</button></div>
              <div class="gg-chat-bw-section">
                <strong>Geblokkeerde woorden</strong>
                <div class="gg-chat-owner-status">Voeg woorden toe aan het chatfilter of deblokkeer een woord dat onterecht wordt tegengehouden.</div>
                <form class="gg-chat-room-editor" id="dylan_6637">
                  <label>Woord toevoegen<input id="sara_9769" type="text" maxlength="80" pattern="[A-Za-z0-9]+" required></label>
                  <button class="gg-chat-button" type="submit">Toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="thomas_5188" role="status" aria-live="polite"></div>
                <div class="gg-chat-blocked-words" id="eli_7654"></div>
              </div>
              <div class="gg-chat-wl-section">
                <strong>Whitelisted words</strong>
                <div class="gg-chat-owner-status">Woorden die het filter nooit mag blokkeren, ook niet als ze een geblokkeerd woord bevatten.</div>
                <form class="gg-chat-room-editor" id="stefan_3263">
                  <label>Woord toevoegen<input id="robin_9275" type="text" maxlength="80" pattern="[A-Za-z0-9]+" required></label>
                  <button class="gg-chat-button" type="submit">Toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="daan_2198" role="status" aria-live="polite"></div>
                <div class="gg-chat-blocked-words" id="robin_3575"></div>
              </div>
            </section>
            <section class="gg-chat-word-alerts" id="ruben_3024" hidden>
              <strong>Geblokkeerde woorden</strong>
              <div class="gg-chat-owner-status" id="maarten_2127" role="status" aria-live="polite">Meldingen laden…</div>
              <div class="gg-chat-word-alert-list" id="ruben_9631"></div>
            </section>
          </div>
        </div>
      </section>
    `
		const katie_8804 = document.createElement('section')
		katie_8804.id = aaron_5216
		katie_8804.setAttribute('role', 'dialog')
		katie_8804.setAttribute('aria-modal', 'true')
		katie_8804.setAttribute('aria-labelledby', 'yara_6319')
		katie_8804.innerHTML = `
      <div class="gg-chat-name-card">
        <section id="yara_1663" hidden>
          <h2 id="yara_6319">Welkom in de chat</h2>
          <p>Kies eerst een chatnaam. Andere chatgebruikers zien deze naam bij je berichten.</p>
          <label for="tim_2170">Chatnaam</label>
          <input class="gg-chat-input" id="tim_2170" type="text" maxlength="24" autocomplete="nickname" required placeholder="Kies een naam">
          <div class="gg-chat-rules-countdown" id="victor_6090" role="status" aria-live="polite"></div>
          <button class="gg-chat-button" id="lars_2310" type="button">Naam opslaan</button>
        </section>
        <section id="lucas_5635" hidden>
          <div class="gg-chat-rules-top">
            <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#victor_6175"/><path d="M216 24 L148 82 L204 126 Z" fill="#victor_6175"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#victor_6175"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#jelle_3380"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_7098"/><circle cx="165" cy="124" r="3" fill="#yara_7098"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg>
            <div>
              <h2 id="koen_3175">Chatregels</h2>
              <p>Lees even voor je meepraat.</p>
            </div>
          </div>
          <ol class="gg-chat-rules-list" id="vera_3949"></ol>
          <div class="gg-chat-rules-foot">
            <div class="gg-chat-rules-countdown" id="dylan_7004" aria-live="polite"></div>
            <button class="gg-chat-button" id="bram_8520" type="button" disabled>Ik accepteer de regels</button>
          </div>
        </section>
      </div>
    `
		const rick_8686 = document.createElement('div')
		rick_8686.id = stijn_7273
		rick_8686.setAttribute('role', 'dialog')
		rick_8686.setAttribute('aria-modal', 'true')
		rick_8686.setAttribute('aria-label', 'Counting chat')
		rick_8686.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Counting · Chat</strong>
          <div class="gg-counting-score" aria-label="Huidige teller">
            <span class="gg-counting-score-label">TELLER</span>
            <span class="gg-counting-score-value" id="hans_6100">0</span>
          </div>
          <button class="gg-chat-close" id="isa_9581" type="button" aria-label="Counting sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="lars_4859" role="status" aria-live="polite">Verbinden met Counting…</div>
          <div class="gg-chat-messages" id="jasmine_9327" aria-live="polite"><div class="gg-chat-empty">Berichten laden…</div></div>
          <form class="gg-chat-compose" id="jasmine_1337">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="stefan_2697" maxlength="1000" autocomplete="off" placeholder="Typ een bericht of het volgende cijfer…" aria-label="Bericht of volgend cijfer">
              <button class="gg-chat-button" id="zoe_9241" type="submit">Verstuur</button>
            </div>
          </form>
        </div>
      </section>
    `
		const rick_6680 = document.createElement('div')
		rick_6680.id = alex_2901
		rick_6680.setAttribute('role', 'dialog')
		rick_6680.setAttribute('aria-modal', 'true')
		rick_6680.setAttribute('aria-label', 'Raad het getal')
		rick_6680.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Raad het getal · Chat</strong>
          <div class="gg-counting-score" aria-label="Huidige ronde">
            <span class="gg-counting-score-label">RONDE</span>
            <span class="gg-counting-score-value" id="koen_3909">1</span>
          </div>
          <button class="gg-chat-close" id="wout_6486" type="button" aria-label="Raad het getal sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="eva_4124" role="status" aria-live="polite">Verbinden met het spel…</div>
          <div class="gg-chat-messages" id="thomas_8417" aria-live="polite"><div class="gg-chat-empty">Gokken laden…</div></div>
          <form class="gg-chat-compose" id="fleur_5165">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="ward_7114" type="number" min="1" max="100" step="1" inputmode="numeric" autocomplete="off" placeholder="Raad een getal van 1 tot 100…" aria-label="Raad een getal van 1 tot 100" required>
              <button class="gg-chat-button" id="roos_1725" type="submit">Raad</button>
            </div>
          </form>
        </div>
      </section>
    `
		const maya_5956 = document.createElement('div')
		maya_5956.id = aaron_1045
		maya_5956.setAttribute('role', 'dialog')
		maya_5956.setAttribute('aria-modal', 'true')
		maya_5956.setAttribute('aria-label', 'Woordenslang')
		maya_5956.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Woordenslang · Chat</strong>
          <div class="gg-counting-score" aria-label="Aantal woorden">
            <span class="gg-counting-score-label">WOORDEN</span>
            <span class="gg-counting-score-value" id="katie_6445">0</span>
          </div>
          <button class="gg-chat-close" id="isa_5404" type="button" aria-label="Woordenslang sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="eli_7161" role="status" aria-live="polite">Verbinden met het spel…</div>
          <div class="gg-chat-messages" id="thomas_4652" aria-live="polite"><div class="gg-chat-empty">Woordketting laden…</div></div>
          <form class="gg-chat-compose" id="maya_7698">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="alex_5866" type="text" maxlength="24" autocomplete="off" placeholder="Typ een woord…" aria-label="Typ een woord" required>
              <button class="gg-chat-button" id="tessa_9996" type="submit">Verstuur</button>
            </div>
          </form>
        </div>
      </section>
    `
		roos_9922.addEventListener('click', stefan_4769 => {
			if (stefan_4769.target === roos_9922 || stefan_4769.target.closest('.gg-chat-close')) ruben_2568()
		})
		rick_8686.addEventListener('click', zoe_6093 => {
			if (zoe_6093.target === rick_8686 || zoe_6093.target.closest('#isa_9581')) katie_3744()
		})
		rick_6680.addEventListener('click', milo_3192 => {
			if (milo_3192.target === rick_6680 || milo_3192.target.closest('#wout_6486')) quinn_4889()
		})
		maya_5956.addEventListener('click', thomas_7461 => {
			if (thomas_7461.target === maya_5956 || thomas_7461.target.closest('#isa_5404')) bram_4000()
		})
		roos_9922.querySelector('.gg-chat-theme').addEventListener('click', pieter_2226)
		roos_9922.querySelector('.gg-chat-settings-toggle').addEventListener('click', yara_4434)
		roos_9922.querySelector('#maya_4080').addEventListener('change', emma_1910 => {
			ben_3047 = emma_1910.target.value
			zoe_5958()
			tessa_5649({
				accent: ben_3047
			})
		})
		roos_9922.querySelector('#milo_6189').addEventListener('change', niels_7109 => {
			tim_5842 = niels_7109.target.checked
			zoe_5958()
			tessa_5649({
				showSendButton: tim_5842
			})
		})
		roos_9922.querySelector('#bram_2673').addEventListener('change', victor_3271 => {
			quinn_2109 = victor_3271.target.checked
			tessa_5649({
				hideRulesForMe: quinn_2109,
				hideRulesForMeUserId: amber_3435
			})
		})
		roos_9922.querySelector('#lotte_9701').addEventListener('change', roos_5321)
		roos_9922.querySelector('#koen_8627').addEventListener('change', vera_7826)
		roos_9922.addEventListener('click', sofia_6470 => {
			if (!sofia_6470.target.closest('.gg-chat-topbar-menu')) {
				roos_9922.querySelectorAll('.gg-chat-topbar-menu[open]').forEach(zoe_5002 => (zoe_5002.open = false))
			} else if (sofia_6470.target.closest('.gg-chat-topbar-menu-panel button')) {
				roos_9922.querySelectorAll('.gg-chat-topbar-menu[open]').forEach(casper_1053 => (casper_1053.open = false))
			}
			if (!sofia_6470.target.closest('.gg-chat-settings-panel') && !sofia_6470.target.closest('.gg-chat-settings-toggle')) {
				emma_6441(false)
			}
		})
		roos_9922.querySelector('.gg-chat-fullscreen').addEventListener('click', mila_6638)
		roos_9922.querySelectorAll('[data-auth-provider]').forEach(koen_1904 => {
			koen_1904.addEventListener('click', () => robin_7130(koen_1904.dataset.authProvider))
		})
		roos_9922.querySelector('#koen_8149').addEventListener('click', niels_5909)
		roos_9922.querySelector('#nina_1487').addEventListener('click', niels_5909)
		roos_9922.querySelector('#mila_6332').addEventListener('click', laura_7413)
		rick_8686.querySelector('#jasmine_1337').addEventListener('submit', seppe_3871)
		roos_9922.querySelector('#yara_1730').addEventListener('click', eli_4354)
		rick_6680.querySelector('#fleur_5165').addEventListener('submit', jasmine_7002)
		roos_9922.querySelector('#niels_8148').addEventListener('click', tim_8098)
		maya_5956.querySelector('#maya_7698').addEventListener('submit', sam_4682)
		roos_9922.querySelector('#alex_4454').addEventListener('click', () => {
			emma_6441(false)
			if (amber_3435) sara_5428(amber_3435)
		})
		roos_9922.querySelector('#nina_4889').addEventListener('click', () => sara_7670(null))
		roos_9922.querySelector('#tessa_2621').addEventListener('change', () => {
			victor_7007 = roos_9922.querySelector('#tessa_2621').value
			sara_7670(null)
			wout_1887()
			if (lisa_7644) {
				lisa_7819()
				if (victor_7007 === robin_3271) laura_7413()
			}
		})
		roos_9922.querySelector('#stefan_1020').addEventListener('click', fleur_6592)
		willem_9150(roos_9922)
		roos_9922.querySelector('#lars_1441').addEventListener('click', lars_2325)
		roos_9922.querySelector('#stijn_8776').addEventListener('click', pieter_3089)
		roos_9922.querySelector('#casper_9049').addEventListener('submit', niels_8281)
		roos_9922.querySelector('#anouk_3681').addEventListener('click', kevin_9069)
		roos_9922.querySelector('#jasmine_3368').addEventListener('click', lotte_8819)
		roos_9922.querySelector('#zara_5043').addEventListener('input', maarten_4934)
		roos_9922.querySelector('#laura_3906').addEventListener('submit', anouk_5867)
		roos_9922.querySelector('#willem_8197').addEventListener('click', max_5231)
		roos_9922.querySelector('#daan_6797').addEventListener('click', casper_7814)
		roos_9922.querySelector('#milo_3589').addEventListener('input', aaron_2686)
		roos_9922.querySelector('#dylan_6637').addEventListener('submit', ines_5365)
		roos_9922.querySelector('#sam_7909').addEventListener('click', rick_4624)
		roos_9922.querySelector('#tim_1077').addEventListener('change', rick_4624)
		roos_9922.querySelector('#rick_2183').addEventListener('click', () => {
			const ward_9266 = document.getElementById('yara_8406')
			ward_9266.hidden = !ward_9266.hidden
			if (!ward_9266.hidden) maya_4212()
		})
		roos_9922.querySelector('#stefan_3263').addEventListener('submit', tessa_5494)
		roos_9922.querySelector('#yannick_3085').addEventListener('click', ruben_2568)
		roos_9922.querySelector('#jelle_3159').addEventListener('click', koen_6423)
		roos_9922.querySelector('#vera_2818').addEventListener('click', fleur_9057)
		roos_9922.querySelector('#stijn_2795').addEventListener('submit', sofia_7350)
		roos_9922.querySelector('#aaron_3379').addEventListener('submit', seppe_8135)
		roos_9922.querySelector('#stefan_1168').addEventListener('click', katie_2604)
		roos_9922.querySelector('#niels_9445').addEventListener('submit', koen_3831)
		roos_9922.querySelector('#laura_9509').addEventListener('submit', roos_4724)
		roos_9922.querySelector('#bas_6656').addEventListener('change', tim_3752)
		const victor_7059 = roos_9922.querySelector('#zoe_6116')
		victor_7059.addEventListener('input', () => zara_6362(niels_6282))
		const emma_8723 = roos_9922.querySelector('#finn_4045')
		emma_8723.addEventListener('scroll', anouk_5405, {
			passive: true
		})
		roos_9922.querySelector('#stefan_1262').addEventListener('click', () => {
			emma_8723.scrollTo({
				top: emma_8723.scrollHeight,
				behavior: 'smooth'
			})
		})
		const roos_1932 = roos_9922.querySelector('#mila_4029')
		roos_1932.addEventListener('input', max_4701)
		roos_1932.addEventListener('input', fleur_8724)
		const leon_4944 = roos_9922.querySelector('#roos_9645')
		const maarten_7327 = roos_9922.querySelector('#willem_3022')
		leon_4944.addEventListener('mousedown', casper_7387 => casper_7387.preventDefault())
		leon_4944.addEventListener('click', () => {
			const bram_7699 = maarten_7327.hidden
			yvonne_7752 = {
				start: roos_1932.selectionStart ?? roos_1932.value.length,
				end: roos_1932.selectionEnd ?? roos_1932.value.length
			}
			tim_8472(false)
			rick_9023(false)
			if (bram_7699 && !maarten_7327.childElementCount) {
				maarten_7327.appendChild(wout_3770(eva_7175, true))
			}
			maarten_7327.hidden = !bram_7699
			leon_4944.setAttribute('aria-expanded', String(bram_7699))
			if (bram_7699) maarten_7327.querySelector('.gg-chat-emoji-search').focus()
		})
		maarten_7327.addEventListener('keydown', maya_5530 => {
			if (maya_5530.key !== 'Escape') return
			maarten_7327.hidden = true
			leon_4944.setAttribute('aria-expanded', 'false')
			leon_4944.focus()
		})
		roos_1932.addEventListener('keydown', jules_8460 => {
			if (jules_8460.key === 'Escape') {
				tim_8472(false)
				rick_9023(false)
				maarten_7327.hidden = true
				leon_4944.setAttribute('aria-expanded', 'false')
			}
			if (jules_8460.key === 'ArrowDown' || jules_8460.key === 'ArrowUp') {
				if (jasmine_7693(jules_8460.key === 'ArrowDown' ? 1 : -1)) {
					jules_8460.preventDefault()
					return
				}
			}
			if (jules_8460.key === 'Tab' && !document.getElementById('daan_6882').hidden) {
				if (sam_9542()) jules_8460.preventDefault()
				return
			}
			if (jules_8460.key === 'Enter' && !jules_8460.shiftKey && !document.getElementById('bram_1072').hidden) {
				const daan_2717 = document.querySelector('#bram_1072 .gg-chat-mention-option')
				if (daan_2717) {
					jules_8460.preventDefault()
					daan_2717.click()
				}
			} else if (jules_8460.key === 'Enter' && !jules_8460.shiftKey && sam_9542()) {
				jules_8460.preventDefault()
			}
		})
		roos_9922.querySelector('#zoe_1021').addEventListener('submit', koen_4097 => {
			koen_4097.preventDefault()
			robin_6708 = 0
			milo_9299()
		})
		roos_9922.querySelector('#mila_4029').addEventListener('input', stijn_4646 => {
			const wout_4602 = stijn_4646.target.value
			if (!wout_4602.trim() || wout_4602.startsWith('!') || koen_3193 || !lisa_7644) return
			if (Date.now() - robin_6708 < 2500) return
			robin_6708 = Date.now()
			lars_6061('typing', {
				room: victor_7007
			}).catch(() => {
				koen_3193 = true
			})
		})
		roos_9922.querySelector('#robin_8341').addEventListener('click', ben_6452 => {
			const emma_3537 = ben_6452.target.closest('[data-command-help-close]')
			if (emma_3537) {
				lisa_8970()
				return
			}
			const dylan_7913 = ben_6452.target.closest('[data-command-example]')
			if (!dylan_7913) return
			const sara_5218 = document.getElementById('mila_4029')
			sara_5218.value = dylan_7913.dataset.commandExample
			sara_5218.focus()
			sara_5218.setSelectionRange(sara_5218.value.length, sara_5218.value.length)
			lisa_8970()
		})
		roos_9922.querySelector('#zoe_1021').addEventListener('click', zara_2352 => {
			if (!zara_2352.target.closest('#bram_1072')) tim_8472(false)
			if (!zara_2352.target.closest('#daan_6882')) rick_9023(false)
			if (!zara_2352.target.closest('#willem_3022') && !zara_2352.target.closest('#roos_9645')) {
				maarten_7327.hidden = true
				leon_4944.setAttribute('aria-expanded', 'false')
			}
		})
		document.body.appendChild(roos_9922)
		document.body.appendChild(katie_8804)
		document.body.appendChild(rick_8686)
		document.body.appendChild(rick_6680)
		document.body.appendChild(maya_5956)
		const victor_1901 = roos_9922.querySelector('#yannick_7049')
		victor_1901.addEventListener('mouseenter', () => void pieter_7345())
		victor_1901.addEventListener('focus', () => void pieter_7345())
		victor_1901.addEventListener('click', () => void pieter_7345())
		mila_5202()
		katie_8804.addEventListener('click', casper_6904 => {
			if (casper_6904.target === katie_8804) jules_4477()
		})
		katie_8804.querySelector('#lars_2310').addEventListener('click', emma_8307)
		katie_8804.querySelector('#bram_8520').addEventListener('click', max_9090)
		roos_9922.querySelector('#koen_3547').addEventListener('click', wout_7061)
		rick_6345()
		seppe_5308()
		zoe_5958()
	}
	function lars_6061(yannick_4449, finn_3688 = {}) {
		return new Promise((amber_6982, jelle_9246) => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: yannick_4449,
					...finn_3688
				},
				milo_8631 => {
					if (chrome.runtime.lastError) jelle_9246(new Error(chrome.runtime.lastError.message))
					else if (!milo_8631 || milo_8631.error) jelle_9246(new Error(milo_8631?.error || 'Geen antwoord van de chatserver.'))
					else amber_6982(olivia_9263(yannick_4449, milo_8631.data))
				}
			)
		})
	}
	function olivia_9263(tim_4701, kevin_5067) {
		if (tim_4701 === 'owner-bot-profiles' || tim_4701 === 'owner-save-bot-profile') return kevin_5067
		const max_6460 = chrome.runtime.getURL('images/rossi-avatar.png')
		const vera_3907 = chrome.runtime.getURL('images/rossi-banner.png')
		if (tim_4701 === 'bot-profile-get' && kevin_5067 && typeof kevin_5067 === 'object') {
			return {
				...kevin_5067,
				nickname: 'Rossi',
				avatar_url: max_6460,
				banner_url: vera_3907
			}
		}
		const casper_7404 = (alex_8072, stijn_3355) => {
			if (!alex_8072 || typeof alex_8072 !== 'object' || stijn_3355 > 6) return
			if (Array.isArray(alex_8072)) {
				alex_8072.forEach(seppe_4149 => casper_7404(seppe_4149, stijn_3355 + 1))
				return
			}
			const ines_1391 = !alex_8072.user_id && typeof alex_8072.nickname === 'string' && /(^|\s)(bot|systeem)|bot$/i.test(alex_8072.nickname.trim())
			if ((typeof alex_8072.bot_key === 'string' && alex_8072.bot_key) || ines_1391) {
				alex_8072.nickname = 'Rossi'
				alex_8072.avatar_url = max_6460
			}
			Object.values(alex_8072).forEach(daan_7244 => casper_7404(daan_7244, stijn_3355 + 1))
		}
		casper_7404(kevin_5067, 0)
		return kevin_5067
	}
	function mila_5202() {
		if (rick_4515) return rick_4515
		rick_4515 = document.createElement('div')
		rick_4515.id = 'quinn_8772'
		rick_4515.setAttribute('role', 'dialog')
		rick_4515.setAttribute('aria-modal', 'true')
		rick_4515.setAttribute('aria-label', 'Chatprofiel')
		rick_4515.innerHTML = `
      <article class="gg-chat-profile-card">
        <div class="gg-chat-profile-banner-placeholder" id="ward_6707"></div>
        <div class="gg-chat-profile-inner">
          <button class="gg-chat-profile-close" type="button" aria-label="Profiel sluiten">&times;</button>
          <div class="gg-chat-profile-content"></div>
        </div>
      </article>`
		rick_4515.addEventListener('click', stefan_2283 => {
			if (stefan_2283.target === rick_4515 || stefan_2283.target.closest('.gg-chat-profile-close')) {
				bram_1447()
				rick_4515.classList.remove('open')
			}
		})
		rick_4515.addEventListener('keydown', eli_9333 => {
			if (eli_9333.key === 'Escape') {
				bram_1447()
				rick_4515.classList.remove('open')
			}
		})
		document.body.appendChild(rick_4515)
		return rick_4515
	}
	function jasmine_7990(ward_3039, quinn_4671) {
		const pieter_8723 = ward_3039.querySelector('#ward_6707')
		if (!pieter_8723) return
		if (typeof quinn_4671 === 'string' && quinn_4671) {
			const fleur_2178 = document.createElement('img')
			fleur_2178.className = 'gg-chat-profile-banner'
			fleur_2178.id = 'ward_6707'
			fleur_2178.src = quinn_4671
			fleur_2178.alt = ''
			fleur_2178.addEventListener(
				'error',
				() => {
					if (!fleur_2178.isConnected) return
					const lotte_2744 = document.createElement('div')
					lotte_2744.className = 'gg-chat-profile-banner-placeholder'
					lotte_2744.id = 'ward_6707'
					fleur_2178.replaceWith(lotte_2744)
				},
				{
					once: true
				}
			)
			pieter_8723.replaceWith(fleur_2178)
			ward_3039.querySelector('.gg-chat-profile-inner')?.classList.add('has-banner')
			return
		}
		const katie_4263 = document.createElement('div')
		katie_4263.className = 'gg-chat-profile-banner-placeholder'
		katie_4263.id = 'ward_6707'
		pieter_8723.replaceWith(katie_4263)
		ward_3039.querySelector('.gg-chat-profile-inner')?.classList.remove('has-banner')
	}
	async function sara_5428(noah_5214) {
		if (typeof noah_5214 !== 'string' || !noah_5214) return
		bram_1447()
		const lucas_7522 = mila_5202()
		lucas_7522.querySelector('.gg-chat-profile-card')?.classList.remove('is-editing')
		const yannick_8180 = lucas_7522.querySelector('.gg-chat-profile-content')
		yannick_8180.textContent = 'Profiel laden…'
		lucas_7522.classList.add('open')
		try {
			const vera_7256 = await lars_6061('profile-get', {
				userId: noah_5214
			})
			if (vera_7256?.user_id === amber_3435 && typeof vera_7256.nickname === 'string' && vera_7256.nickname && vera_7256.nickname !== 'Gebruiker') {
				lotte_8067 = vera_7256.nickname
				aaron_9556 = vera_7256.nickname
				const emma_7174 = document.getElementById('casper_6868')
				if (emma_7174) emma_7174.value = vera_7256.nickname
			}
			if (vera_7256?.user_id === amber_3435) {
				olivia_9871 = typeof vera_7256.avatar_url === 'string' ? vera_7256.avatar_url : ''
			}
			let sofia_9506 = {}
			try {
				const willem_7342 = await lars_6061('role-positions')
				;(Array.isArray(willem_7342) ? willem_7342 : []).forEach(bram_9732 => {
					sofia_9506[bram_9732.role_id] = Number(bram_9732.role_position ?? bram_9732.position)
				})
			} catch (max_2749) {
				sofia_9506 = {}
			}
			const ines_1885 = (Array.isArray(vera_7256?.roles) ? [...vera_7256.roles] : []).sort((zara_2607, xander_3928) => {
				const aaron_6559 = sofia_9506[zara_2607.role_id] ?? 100000
				const bram_8948 = sofia_9506[xander_3928.role_id] ?? 100000
				return aaron_6559 - bram_8948 || String(zara_2607.name || '').localeCompare(String(xander_3928.name || ''))
			})
			if (vera_7256) vera_7256.roles = ines_1885
			let stijn_1687 = null
			if (vera_7256?.is_owner) {
				stijn_1687 = vera_7256.owner_badge || {
					badge_label: 'OWNER',
					badge_color: '#9a651c'
				}
			} else if (ines_1885.length) {
				stijn_1687 = ines_1885[0]
			} else if (vera_7256?.is_admin && vera_7256.admin_badge?.badge_label) {
				stijn_1687 = vera_7256.admin_badge
			} else if (vera_7256?.is_moderator && vera_7256.moderator_badge?.badge_label) {
				stijn_1687 = vera_7256.moderator_badge
			}
			const lars_7219 = /^#[0-9a-f]{6}$/i.test(stijn_1687?.badge_color || '')
				? stijn_1687.badge_color
				: /^#[0-9a-f]{6}$/i.test(vera_7256?.profile_color || '')
					? vera_7256.profile_color
					: '#ff520e'
			const lotte_2226 = /^#[0-9a-f]{6}$/i.test(vera_7256?.profile_background_color || '') ? vera_7256.profile_background_color : '#ffffff'
			const wout_9622 = lucas_7522.querySelector('.gg-chat-profile-card')
			const zoe_8314 = Object.hasOwn(willem_5286, vera_7256?.font_family) ? vera_7256.font_family : 'system'
			const sofia_4742 = jelle_5685(lotte_2226) === '#fff'
			wout_9622.style.setProperty('--profile-color', lars_7219)
			wout_9622.style.setProperty('--profile-background', lotte_2226)
			wout_9622.style.setProperty('--profile-text', jelle_5685(lotte_2226))
			wout_9622.style.setProperty('--profile-muted', sofia_4742 ? 'rgba(255,255,255,.76)' : '#5f6875')
			wout_9622.style.setProperty('--profile-section-background', sofia_4742 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.58)')
			wout_9622.style.setProperty('--profile-section-border', sofia_4742 ? 'rgba(255,255,255,.2)' : 'rgba(17,24,39,.12)')
			wout_9622.style.setProperty('--profile-role-background', sofia_4742 ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.82)')
			wout_9622.style.setProperty('--profile-action-text', jelle_5685(lars_7219))
			wout_9622.style.setProperty('--profile-font', willem_5286[zoe_8314])
			jasmine_7990(lucas_7522, vera_7256.banner_url)
			const laura_4673 = document.createDocumentFragment()
			const lotte_5236 = document.createElement('div')
			lotte_5236.className = 'gg-chat-profile-identity'
			const casper_4913 = vera_7256.avatar_url ? document.createElement('img') : document.createElement('div')
			casper_4913.className = 'gg-chat-profile-avatar'
			if (vera_7256.avatar_url) {
				casper_4913.src = vera_7256.avatar_url
				casper_4913.alt = ''
				casper_4913.addEventListener(
					'error',
					() => {
						const isa_1387 = document.createElement('div')
						isa_1387.className = 'gg-chat-profile-avatar'
						isa_1387.textContent = ben_4200(vera_7256.nickname || 'Gebruiker')
						tim_4411(isa_1387, vera_7256.nickname)
						casper_4913.replaceWith(isa_1387)
					},
					{
						once: true
					}
				)
			} else {
				casper_4913.textContent = ben_4200(vera_7256.nickname || 'Gebruiker')
				tim_4411(casper_4913, vera_7256.nickname)
			}
			lotte_5236.appendChild(casper_4913)
			const seppe_8138 = document.createElement('div')
			seppe_8138.className = 'gg-chat-profile-identity-copy'
			const yannick_9976 = document.createElement('h2')
			yannick_9976.className = 'gg-chat-profile-name'
			yannick_9976.textContent = vera_7256.nickname || 'Gebruiker'
			seppe_8138.appendChild(yannick_9976)
			if (stijn_1687 && stijn_1687.badge_label) {
				const lucas_6326 = document.createElement('span')
				lucas_6326.className = 'gg-chat-profile-role'
				lucas_6326.style.alignSelf = 'flex-start'
				quinn_9510(lucas_6326, stijn_1687, true)
				seppe_8138.appendChild(lucas_6326)
			}
			const sara_5360 = document.createElement('div')
			sara_5360.className = 'gg-chat-profile-status'
			sara_5360.textContent = vera_7256.status || ''
			seppe_8138.appendChild(sara_5360)
			if (vera_7256.bio) {
				const bas_7454 = document.createElement('p')
				bas_7454.className = 'gg-chat-profile-bio'
				bas_7454.textContent = vera_7256.bio
				seppe_8138.appendChild(bas_7454)
			}
			lotte_5236.appendChild(seppe_8138)
			laura_4673.appendChild(lotte_5236)
			const koen_9905 = document.createElement('section')
			koen_9905.className = 'gg-chat-profile-section'
			const thomas_4010 = document.createElement('h3')
			thomas_4010.textContent = 'Rollen'
			const luna_8669 = document.createElement('div')
			luna_8669.className = 'gg-chat-profile-roles'
			const lotte_5247 = []
			if (vera_7256.is_owner) {
				const maarten_3260 = document.createElement('span')
				maarten_3260.className = 'gg-chat-profile-role'
				quinn_9510(
					maarten_3260,
					vera_7256.owner_badge || {
						badge_label: 'OWNER',
						badge_color: '#9a651c'
					},
					true
				)
				luna_8669.appendChild(maarten_3260)
			}
			if (vera_7256.is_admin) lotte_5247.push(['Admin', vera_7256.admin_badge])
			if (vera_7256.is_moderator) lotte_5247.push(['Moderator', vera_7256.moderator_badge])
			lotte_5247.forEach(([sam_3827, ines_9261]) => {
				const casper_2122 = document.createElement('span')
				casper_2122.className = 'gg-chat-profile-role'
				if (ines_9261 && ines_9261.badge_label) quinn_9510(casper_2122, ines_9261, true)
				else casper_2122.textContent = sam_3827
				luna_8669.appendChild(casper_2122)
			})
			;(Array.isArray(vera_7256.roles) ? vera_7256.roles : []).forEach(lotte_3898 => {
				const ines_6904 = document.createElement('span')
				ines_6904.className = 'gg-chat-profile-role'
				quinn_9510(ines_6904, lotte_3898, true)
				luna_8669.appendChild(ines_6904)
			})
			koen_9905.append(thomas_4010, luna_8669)
			laura_4673.appendChild(koen_9905)
			if (vera_7256.user_id === amber_3435) {
				const stefan_9814 = document.createElement('button')
				stefan_9814.type = 'button'
				stefan_9814.className = 'gg-chat-profile-save'
				stefan_9814.textContent = 'Profiel aanpassen'
				stefan_9814.addEventListener('click', () => sofia_3455(vera_7256))
				laura_4673.appendChild(stefan_9814)
			}
			if (lotte_7612 && vera_7256.user_id !== amber_3435 && !vera_7256.is_owner) {
				const wout_6403 = document.createElement('section')
				wout_6403.className = 'gg-chat-profile-section'
				const eva_7627 = document.createElement('h3')
				eva_7627.textContent = 'Rollen beheren'
				const tim_5262 = document.createElement('form')
				tim_5262.className = 'gg-chat-profile-edit'
				const koen_8015 = document.createElement('div')
				koen_8015.className = 'gg-chat-profile-role-list'
				const aaron_8336 = document.createElement('div')
				aaron_8336.className = 'gg-chat-profile-message'
				aaron_8336.setAttribute('role', 'status')
				aaron_8336.setAttribute('aria-live', 'polite')
				try {
					const ben_3039 = await lars_6061('owner-custom-roles')
					const yvonne_5770 = new Set((Array.isArray(vera_7256.roles) ? vera_7256.roles : []).map(ines_7406 => ines_7406.role_id))
					if (Array.isArray(ben_3039))
						ben_3039.forEach(tim_8933 => {
							const sofia_8904 = document.createElement('label')
							const jules_6277 = document.createElement('input')
							jules_6277.type = 'checkbox'
							jules_6277.value = tim_8933.role_id
							jules_6277.checked = yvonne_5770.has(tim_8933.role_id)
							const ines_4588 = document.createElement('span')
							ines_4588.textContent = tim_8933.name || tim_8933.badge_label || 'Rol'
							sofia_8904.append(jules_6277, ines_4588)
							koen_8015.appendChild(sofia_8904)
						})
					if (!koen_8015.childElementCount) aaron_8336.textContent = 'Er zijn nog geen eigen rollen.'
					else {
						const zoe_1662 = document.createElement('button')
						zoe_1662.className = 'gg-chat-profile-save'
						zoe_1662.type = 'submit'
						zoe_1662.textContent = 'Rollen opslaan'
						tim_5262.appendChild(zoe_1662)
						tim_5262.addEventListener('submit', async yara_8430 => {
							yara_8430.preventDefault()
							zoe_1662.disabled = true
							aaron_8336.textContent = 'Opslaan…'
							try {
								await lars_6061('owner-set-user-custom-roles', {
									userId: vera_7256.user_id,
									roleIds: Array.from(koen_8015.querySelectorAll('input:checked'), anouk_8157 => anouk_8157.value)
								})
								aaron_8336.textContent = 'Rollen opgeslagen.'
								await sara_5428(vera_7256.user_id)
								await zara_2653()
							} catch (hans_9332) {
								aaron_8336.textContent = `Opslaan mislukt: ${hans_9332.message}`
								zoe_1662.disabled = false
							}
						})
					}
				} catch (anouk_9174) {
					aaron_8336.textContent = `Rollen laden mislukt: ${anouk_9174.message}`
				}
				tim_5262.prepend(koen_8015)
				tim_5262.appendChild(aaron_8336)
				wout_6403.append(eva_7627, tim_5262)
				laura_4673.appendChild(wout_6403)
			}
			yannick_8180.replaceChildren(laura_4673)
		} catch (willem_5637) {
			yannick_8180.textContent = `Profiel laden mislukt: ${willem_5637.message}`
		}
	}
	async function yannick_8504(yvonne_4074) {
		if (!['system', 'counting'].includes(yvonne_4074)) return
		const lotte_9490 = mila_5202()
		const jasmine_7649 = lotte_9490.querySelector('.gg-chat-profile-content')
		const robin_4803 = lotte_9490.querySelector('.gg-chat-profile-card')
		robin_4803.classList.remove('is-editing')
		robin_4803.style.setProperty('--profile-color', '#ff520e')
		robin_4803.style.setProperty('--profile-background', '#ffffff')
		robin_4803.style.setProperty('--profile-text', '#202938')
		robin_4803.style.setProperty('--profile-muted', '#5f6875')
		robin_4803.style.setProperty('--profile-section-background', 'rgba(255,255,255,.58)')
		robin_4803.style.setProperty('--profile-section-border', 'rgba(17,24,39,.12)')
		robin_4803.style.setProperty('--profile-role-background', 'rgba(255,255,255,.82)')
		robin_4803.style.setProperty('--profile-action-text', '#fff')
		robin_4803.style.setProperty('--profile-font', willem_5286.system)
		jasmine_7649.textContent = 'Botprofiel laden…'
		lotte_9490.classList.add('open')
		try {
			const zoe_7192 = await lars_6061('bot-profile-get', {
				botKey: yvonne_4074
			})
			jasmine_7990(lotte_9490, zoe_7192.banner_url)
			const max_5407 = document.createElement('div')
			max_5407.className = 'gg-chat-profile-identity'
			const stijn_9691 = zoe_7192.avatar_url ? document.createElement('img') : document.createElement('div')
			stijn_9691.className = 'gg-chat-profile-avatar'
			if (zoe_7192.avatar_url) {
				stijn_9691.src = zoe_7192.avatar_url
				stijn_9691.alt = ''
				stijn_9691.addEventListener(
					'error',
					() => {
						const mila_6509 = document.createElement('div')
						mila_6509.className = 'gg-chat-profile-avatar'
						mila_6509.textContent = ben_4200(zoe_7192.nickname || 'Bot')
						tim_4411(mila_6509, zoe_7192.nickname || 'Bot')
						stijn_9691.replaceWith(mila_6509)
					},
					{
						once: true
					}
				)
			} else {
				stijn_9691.textContent = ben_4200(zoe_7192.nickname || 'Bot')
				tim_4411(stijn_9691, zoe_7192.nickname || 'Bot')
			}
			const isa_4636 = document.createElement('div')
			isa_4636.className = 'gg-chat-profile-identity-copy'
			const emma_1989 = document.createElement('h2')
			emma_1989.className = 'gg-chat-profile-name'
			emma_1989.textContent = zoe_7192.nickname || 'Bot'
			const tessa_1412 = document.createElement('div')
			tessa_1412.className = 'gg-chat-profile-status'
			tessa_1412.textContent = 'Chatbot'
			isa_4636.append(emma_1989, tessa_1412)
			max_5407.append(stijn_9691, isa_4636)
			jasmine_7649.replaceChildren(max_5407)
		} catch (robin_9270) {
			jasmine_7649.textContent = `Botprofiel laden mislukt: ${robin_9270.message}`
		}
	}
	function zoe_8576(isa_2581) {
		if (isa_2581?.bot_key) yannick_8504(isa_2581.bot_key)
		else sara_5428(isa_2581?.user_id)
	}
	function sofia_3455(vera_8535) {
		if (vera_8535?.user_id !== amber_3435) return
		const pieter_8494 = rick_4515?.querySelector('.gg-chat-profile-content')
		if (!pieter_8494) return
		bram_1447()
		rick_4515.querySelector('.gg-chat-profile-card')?.classList.add('is-editing')
		pieter_8494.replaceChildren()
		const finn_2869 = document.createElement('section')
		finn_2869.className = 'gg-chat-profile-section'
		const jelle_4891 = document.createElement('h3')
		jelle_4891.textContent = 'Profiel aanpassen'
		const milo_4471 = document.createElement('form')
		milo_4471.className = 'gg-chat-profile-edit'
		milo_4471.innerHTML = `
      <h4 class="gg-chat-profile-setting-heading">
        <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M5 21a7 7 0 0 1 14 0"></path></svg></span>
        Profiel
      </h4>
      <p class="gg-chat-profile-edit-intro">Pas aan hoe anderen jou zien en herkennen in de chat.</p>
      <div class="gg-chat-profile-edit-fields">
        <label>Chatnaam<input id="ruben_8356" name="name" type="text" maxlength="24" autocomplete="nickname" required><small>Deze naam zien anderen in de chat. Maximaal 24 tekens.</small></label>
        <p class="gg-chat-profile-status-notice" id="sofia_9380" hidden>Naam wijzigen is door een beheerder geblokkeerd.</p>
        <label>Status<input name="status" type="text" maxlength="48" placeholder="Bijvoorbeeld: aan het studeren"><small>Een korte boodschap bij je naam. Maximaal 48 tekens.</small></label>
        <p class="gg-chat-profile-status-notice" id="xander_2929" hidden>Een beheerder heeft wijzigen van je status geblokkeerd.</p>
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
        <div class="gg-chat-profile-photo-preview gg-chat-avatar-fallback" id="yara_3386" role="img" aria-label="Profielfoto"></div>
        <label>Kies een afbeelding (PNG, JPG, GIF of WebP)
          <input id="yara_4903" type="file" accept="image/png,image/jpeg,image/gif,image/webp">
        </label>
        <p class="gg-chat-profile-status-notice" id="lisa_9371" hidden>Een beheerder heeft profielfoto instellen geblokkeerd.</p>
        <button class="gg-chat-mod" id="amber_3516" type="button">Foto uploaden</button>
        <div class="gg-chat-profile-status-notice" id="zara_6643" role="status" aria-live="polite"></div>
      </div>
      <div class="gg-chat-profile-banner-section" id="quinn_9764" hidden>
        <strong class="gg-chat-profile-setting-heading">
          <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5-8 8"></path></svg></span>
          Profielbanner
        </strong>
        <p class="gg-chat-profile-banner-note">Banner is alleen voor boosters.</p>
        <img class="gg-chat-profile-banner-preview" id="milo_5310" alt="Banner voorvertoning" hidden>
        <div class="gg-chat-profile-banner-actions">
          <label>Kies een afbeelding (PNG, JPG, GIF of WebP)
            <input id="xander_1729" type="file" accept="image/png,image/jpeg,image/gif,image/webp">
          </label>
          <button class="gg-chat-mod" id="eli_1541" type="button">Banner uploaden</button>
          <button class="gg-chat-mod" id="pieter_7988" type="button">Banner verwijderen</button>
        </div>
        <div class="gg-chat-profile-status-notice" id="seppe_2278" role="status" aria-live="polite"></div>
      </div>
      <div class="gg-chat-profile-edit-actions">
        <div class="gg-chat-profile-message" role="status" aria-live="polite"></div>
        <button class="gg-chat-mod" id="lucas_9018" type="button">Annuleren</button>
        <button class="gg-chat-profile-save" type="submit">Opslaan</button>
      </div>`
		const roos_3265 = milo_4471.elements.name
		roos_3265.value = lotte_8067 || (vera_8535.nickname === 'Gebruiker' ? '' : vera_8535.nickname || '')
		roos_3265.disabled = !milo_1413
		milo_4471.querySelector('#sofia_9380').hidden = milo_1413
		milo_4471.elements.status.value = vera_8535.status || ''
		milo_4471.elements.status.disabled = !max_4312
		milo_4471.querySelector('#xander_2929').hidden = max_4312
		milo_4471.elements.bio.value = vera_8535.bio || ''
		milo_4471.elements.color.value = vera_8535.profile_color || '#ff520e'
		milo_4471.elements.backgroundColor.value = vera_8535.profile_background_color || '#ffffff'
		milo_4471.elements.fontFamily.value = Object.hasOwn(willem_5286, vera_8535.font_family) ? vera_8535.font_family : 'system'
		milo_4471.querySelector('#amber_3516').disabled = !xander_5763
		milo_4471.querySelector('#yara_4903').disabled = !xander_5763
		milo_4471.querySelector('#lisa_9371').hidden = xander_5763
		milo_4471.querySelector('#amber_3516').addEventListener('click', jules_8188)
		roos_3265.addEventListener('input', zara_8604)
		milo_4471.querySelector('#yara_4903').addEventListener('change', eli_1292)
		milo_4471.querySelector('#lucas_9018').addEventListener('click', () => sara_5428(amber_3435))
		const seppe_5930 = milo_4471.querySelector('#quinn_9764')
		if (wout_1628) {
			seppe_5930.hidden = false
			const xander_2224 = milo_4471.querySelector('#milo_5310')
			if (typeof vera_8535.banner_url === 'string' && vera_8535.banner_url) {
				xander_2224.src = vera_8535.banner_url
				xander_2224.hidden = false
			}
			milo_4471.querySelector('#eli_1541').addEventListener('click', async () => {
				const quinn_8985 = milo_4471.querySelector('#xander_1729')
				const aaron_2758 = milo_4471.querySelector('#seppe_2278')
				const willem_4654 = quinn_8985.files?.[0]
				if (!willem_4654) {
					aaron_2758.textContent = 'Kies eerst een afbeelding.'
					return
				}
				const emma_8631 = milo_4471.querySelector('#eli_1541')
				emma_8631.disabled = true
				aaron_2758.textContent = 'Banner uploaden…'
				try {
					const rick_2428 = await new Promise((yannick_9730, yannick_5155) => {
						const daan_3450 = new FileReader()
						daan_3450.onerror = () => yannick_5155(new Error('Bestand kon niet worden gelezen.'))
						daan_3450.onload = () => {
							const sofia_6806 = daan_3450.result.split(',')[1]
							if (!sofia_6806) yannick_5155(new Error('Ongeldig bestandsformaat.'))
							else yannick_9730(sofia_6806)
						}
						daan_3450.readAsDataURL(willem_4654)
					})
					const dylan_2554 = await lars_6061('upload-banner', {
						mimeType: willem_4654.type,
						dataBase64: rick_2428
					})
					xander_2224.src = dylan_2554.banner_url
					xander_2224.hidden = false
					quinn_8985.value = ''
					aaron_2758.textContent = dylan_2554.cleanup_warning || 'Banner opgeslagen.'
					jasmine_7990(rick_4515, dylan_2554.banner_url)
				} catch (wout_7065) {
					aaron_2758.textContent = `Uploaden mislukt: ${wout_7065.message}`
				} finally {
					emma_8631.disabled = false
				}
			})
			milo_4471.querySelector('#pieter_7988').addEventListener('click', async () => {
				const alex_6273 = milo_4471.querySelector('#seppe_2278')
				const yara_5289 = milo_4471.querySelector('#pieter_7988')
				yara_5289.disabled = true
				alex_6273.textContent = 'Banner verwijderen…'
				try {
					await lars_6061('delete-banner')
					xander_2224.hidden = true
					xander_2224.src = ''
					alex_6273.textContent = 'Banner verwijderd.'
					jasmine_7990(rick_4515, '')
				} catch (stijn_6147) {
					alex_6273.textContent = `Verwijderen mislukt: ${stijn_6147.message}`
				} finally {
					yara_5289.disabled = false
				}
			})
		}
		milo_4471.addEventListener('submit', async sofia_7856 => {
			sofia_7856.preventDefault()
			const wout_4309 = milo_4471.querySelector('[type="submit"]')
			const victor_7981 = milo_4471.querySelector('.gg-chat-profile-message')
			const fleur_1416 = milo_1413 ? roos_3265.value.replace(/\s+/g, '') : roos_3265.value.trim()
			const yvonne_3150 = lotte_8067 || (vera_8535.nickname === 'Gebruiker' ? '' : vera_8535.nickname || '')
			if (!fleur_1416 || fleur_1416.length > 24) {
				victor_7981.textContent = 'Je naam moet 1 tot 24 tekens lang zijn.'
				return
			}
			if (!milo_1413 && fleur_1416 !== yvonne_3150) {
				victor_7981.textContent = 'Een beheerder heeft wijzigen van je chatnaam geblokkeerd.'
				return
			}
			wout_4309.disabled = true
			victor_7981.textContent = 'Wijzigingen opslaan…'
			let noah_4197 = false
			try {
				if (fleur_1416 !== yvonne_3150) {
					await lars_6061('save-name', {
						nickname: fleur_1416
					})
					lotte_8067 = fleur_1416
					aaron_9556 = fleur_1416
					document.getElementById('casper_6868').value = fleur_1416
					noah_4197 = true
				} else if (fleur_1416 !== lotte_8067) {
					lotte_8067 = fleur_1416
					aaron_9556 = fleur_1416
					document.getElementById('casper_6868').value = fleur_1416
				}
				await lars_6061('profile-save', {
					status: milo_4471.elements.status.value,
					bio: milo_4471.elements.bio.value,
					profileColor: milo_4471.elements.color.value,
					profileBackgroundColor: milo_4471.elements.backgroundColor.value,
					fontFamily: milo_4471.elements.fontFamily.value
				})
				await sara_5428(amber_3435)
				if (lisa_7644) await zara_2653()
			} catch (luna_1733) {
				if (luna_1733.message.includes('chatnaam bevat een geblokkeerd woord')) {
					casper_5143 = true
					robin_3892()
				}
				victor_7981.textContent = noah_4197
					? `Je naam is opgeslagen, maar de overige profielwijzigingen zijn mislukt: ${luna_1733.message}`
					: `Opslaan mislukt: ${luna_1733.message}`
				wout_4309.disabled = false
			}
		})
		finn_2869.append(jelle_4891, milo_4471)
		pieter_8494.appendChild(finn_2869)
		zara_8604()
	}
	let maarten_9586 = {
		start: -1,
		end: -1,
		items: []
	}
	function rick_9023(fleur_3991) {
		const koen_2956 = document.getElementById('daan_6882')
		if (koen_2956) koen_2956.hidden = !fleur_3991
	}
	function fleur_8724() {
		const tim_3736 = document.getElementById('mila_4029')
		const jasmine_6467 = document.getElementById('daan_6882')
		if (!tim_3736 || !jasmine_6467) return
		const mila_2048 = tim_3736.selectionStart ?? tim_3736.value.length
		const noah_1191 = tim_3736.value.slice(0, mila_2048)
		const olivia_9432 = /(^|[\s([{]):([a-z0-9_+-]{0,64})(:?)$/i.exec(noah_1191)
		if (!olivia_9432) {
			maarten_9586 = {
				start: -1,
				end: -1,
				items: []
			}
			rick_9023(false)
			return
		}
		const pieter_5294 = olivia_9432[2].toLocaleLowerCase().replace(/ /g, '_')
		const fleur_5079 = leon_1759.map(xander_1610 => ({
			emoji: '',
			name: xander_1610.name,
			display: `:${xander_1610.name}:`,
			value: `:yalsify_${xander_1610.emoji_id}:`,
			imageUrl: xander_1610.image_url
		}))
		const yannick_2779 = pieter_5294
			? alex_3142
					.filter(dylan_8527 => dylan_8527.search.includes(pieter_5294))
					.sort((lars_6940, zara_6745) => {
						const anouk_5054 = lars_6940.name.toLocaleLowerCase().startsWith(pieter_5294)
						const zoe_4862 = zara_6745.name.toLocaleLowerCase().startsWith(pieter_5294)
						return Number(zoe_4862) - Number(anouk_5054) || lars_6940.name.localeCompare(zara_6745.name)
					})
					.slice(0, 8)
			: ward_7743
					.map(ines_7597 => ({
						emoji: fleur_8643.get(ines_7597),
						name: ines_7597,
						display: `:${ines_7597}:`,
						value: fleur_8643.get(ines_7597)
					}))
					.filter(isa_3139 => isa_3139.emoji)
					.slice(0, 8)
		if (pieter_5294) {
			fleur_5079
				.filter(zara_7275 => zara_7275.name.toLocaleLowerCase().includes(pieter_5294))
				.slice(0, Math.max(0, 8 - yannick_2779.length))
				.forEach(bram_8726 => yannick_2779.push(bram_8726))
		}
		if (!yannick_2779.length) {
			maarten_9586 = {
				start: -1,
				end: -1,
				items: []
			}
			rick_9023(false)
			return
		}
		const ines_1084 = olivia_9432[2].length + 1 + (olivia_9432[3] ? 1 : 0)
		const stijn_6335 = mila_2048 - ines_1084
		maarten_9586 = {
			start: stijn_6335,
			end: mila_2048,
			items: yannick_2779
		}
		jasmine_6467.replaceChildren()
		yannick_2779.forEach((rick_7070, stefan_5704) => {
			const pieter_9357 = document.createElement('button')
			pieter_9357.type = 'button'
			pieter_9357.className = 'gg-chat-emoji-suggestion'
			pieter_9357.setAttribute('role', 'option')
			pieter_9357.setAttribute('aria-selected', String(stefan_5704 === 0))
			const jasmine_4713 = document.createElement(rick_7070.imageUrl ? 'img' : 'span')
			jasmine_4713.className = 'gg-chat-emoji-suggestion-glyph'
			if (rick_7070.imageUrl) {
				jasmine_4713.src = rick_7070.imageUrl
				jasmine_4713.alt = ''
			} else {
				jasmine_4713.textContent = rick_7070.emoji
			}
			const lisa_5976 = document.createElement('span')
			lisa_5976.className = 'gg-chat-emoji-suggestion-name'
			lisa_5976.textContent = rick_7070.display
			pieter_9357.append(jasmine_4713, lisa_5976)
			pieter_9357.addEventListener('mousedown', xander_3642 => xander_3642.preventDefault())
			pieter_9357.addEventListener('click', () => lotte_1670(stefan_5704))
			jasmine_6467.appendChild(pieter_9357)
		})
		rick_9023(true)
	}
	function jasmine_7693(ines_4315) {
		const milo_1691 = document.getElementById('daan_6882')
		if (!milo_1691 || milo_1691.hidden || !maarten_9586.items.length) return false
		const rick_6760 = Array.from(milo_1691.querySelectorAll('.gg-chat-emoji-suggestion'))
		const emma_8361 = rick_6760.findIndex(zoe_6554 => zoe_6554.getAttribute('aria-selected') === 'true')
		const dylan_5040 = (emma_8361 + ines_4315 + rick_6760.length) % rick_6760.length
		rick_6760.forEach((bram_1696, vera_7767) => bram_1696.setAttribute('aria-selected', String(vera_7767 === dylan_5040)))
		rick_6760[dylan_5040].scrollIntoView({
			block: 'nearest'
		})
		return true
	}
	function lotte_1670(yvonne_3169) {
		const aaron_8053 = document.getElementById('mila_4029')
		const noah_6315 = maarten_9586.items[yvonne_3169]
		if (!aaron_8053 || !noah_6315 || maarten_9586.start < 0) return false
		const anouk_8207 = maarten_9586.start
		const luna_1106 = maarten_9586.end
		aaron_8053.value = `${aaron_8053.value.slice(0, anouk_8207)}${noah_6315.value}${aaron_8053.value.slice(luna_1106)}`
		const kevin_5103 = anouk_8207 + noah_6315.value.length
		aaron_8053.setSelectionRange(kevin_5103, kevin_5103)
		aaron_8053.focus()
		maarten_9586 = {
			start: -1,
			end: -1,
			items: []
		}
		rick_9023(false)
		aaron_8053.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
		return true
	}
	function sam_9542() {
		const lotte_3834 = document.getElementById('daan_6882')
		if (!lotte_3834 || lotte_3834.hidden) return false
		const ines_9772 = Array.from(lotte_3834.querySelectorAll('.gg-chat-emoji-suggestion')).findIndex(
			laura_2231 => laura_2231.getAttribute('aria-selected') === 'true'
		)
		return lotte_1670(Math.max(ines_9772, 0))
	}
	function eva_7175(yannick_4883) {
		const olivia_8000 = document.getElementById('mila_4029')
		const xander_6417 = document.getElementById('willem_3022')
		const willem_3021 = document.getElementById('roos_9645')
		if (!olivia_8000 || !xander_6417 || !willem_3021) return
		const alex_2839 = yvonne_7752?.start ?? olivia_8000.selectionStart ?? olivia_8000.value.length
		const jelle_2439 = yvonne_7752?.end ?? olivia_8000.selectionEnd ?? alex_2839
		const ines_1055 = `${olivia_8000.value.slice(0, alex_2839)}${yannick_4883}${olivia_8000.value.slice(jelle_2439)}`
		if (ines_1055.length > olivia_8000.maxLength) {
			leon_5298('gg-chat-status', 'Een chatbericht mag maximaal 1000 tekens bevatten.', true)
			return
		}
		olivia_8000.value = ines_1055
		const sara_5640 = alex_2839 + yannick_4883.length
		olivia_8000.setSelectionRange(sara_5640, sara_5640)
		yvonne_7752 = {
			start: sara_5640,
			end: sara_5640
		}
		xander_6417.hidden = true
		willem_3021.setAttribute('aria-expanded', 'false')
		olivia_8000.focus()
		olivia_8000.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
	}
	function wout_3770(lisa_3672, jelle_3476 = false) {
		const milo_9773 = document.createElement('div')
		milo_9773.className = 'gg-chat-emoji-chooser'
		const wout_7440 = document.createElement('input')
		wout_7440.className = 'gg-chat-emoji-search'
		wout_7440.type = 'search'
		wout_7440.placeholder = 'Zoek emoji, bijvoorbeeld fire of lach…'
		wout_7440.setAttribute('aria-label', 'Zoek emoji')
		const katie_9480 = document.createElement('div')
		katie_9480.className = 'gg-chat-emoji-grid'
		const casper_3550 = () => {
			const sam_9894 = wout_7440.value.trim().toLocaleLowerCase().replace(/^:|:$/g, '').replace(/:/g, ' ')
			let ben_1408 = alex_3142.filter(xander_8566 => !sam_9894 || xander_8566.search.includes(sam_9894))
			if (sam_9894) {
				ben_1408.sort(
					(katie_9823, nina_7431) =>
						Number(nina_7431.name.startsWith(sam_9894)) - Number(katie_9823.name.startsWith(sam_9894)) || katie_9823.name.localeCompare(nina_7431.name)
				)
			} else {
				ben_1408 = ward_7743.map(ines_1316 => alex_3142.find(wout_3790 => wout_3790.name === ines_1316)).filter(Boolean)
			}
			const sofia_9246 = ben_1408.slice(0, 100).map(nina_4668 => {
				const ward_3056 = document.createElement('button')
				ward_3056.type = 'button'
				ward_3056.className = 'gg-chat-emoji'
				ward_3056.textContent = nina_4668.emoji
				ward_3056.title = nina_4668.display
				ward_3056.setAttribute('aria-label', nina_4668.display)
				ward_3056.addEventListener('click', () => lisa_3672(nina_4668.value))
				return ward_3056
			})
			if (jelle_3476) {
				leon_1759
					.filter(seppe_6191 => !sam_9894 || seppe_6191.name.toLocaleLowerCase().includes(sam_9894))
					.slice(0, Math.max(0, 100 - sofia_9246.length))
					.forEach(amber_4673 => {
						const laura_3395 = document.createElement('button')
						laura_3395.type = 'button'
						laura_3395.className = 'gg-chat-emoji'
						laura_3395.setAttribute('aria-label', `:${amber_4673.name}:`)
						laura_3395.title = `:${amber_4673.name}:`
						const vera_5598 = document.createElement('img')
						vera_5598.src = amber_4673.image_url
						vera_5598.alt = ''
						laura_3395.appendChild(vera_5598)
						laura_3395.addEventListener('click', () => lisa_3672(`:yalsify_${amber_4673.emoji_id}:`))
						sofia_9246.push(laura_3395)
					})
			}
			katie_9480.replaceChildren(...sofia_9246)
		}
		wout_7440.addEventListener('input', casper_3550)
		casper_3550()
		milo_9773.append(wout_7440, katie_9480)
		return milo_9773
	}
	async function yara_4859() {
		const isa_2788 = await lars_6061('custom-emojis')
		leon_1759 = Array.isArray(isa_2788)
			? isa_2788.filter(
					ines_5566 => ines_5566 && typeof ines_5566.emoji_id === 'string' && typeof ines_5566.name === 'string' && typeof ines_5566.image_url === 'string'
				)
			: []
		tessa_7216 = Date.now()
		finn_1563()
		pieter_1972()
	}
	function ben_2791() {
		const bram_9178 = document.getElementById(aaron_5216)
		bram_9178.dataset.step = 'rules'
		document.getElementById('yara_1663').hidden = true
		document.getElementById('lucas_5635').hidden = false
		bram_9178.setAttribute('aria-labelledby', 'koen_3175')
		bram_9178.classList.add('open')
		document.getElementById(quinn_1360)?.classList.remove('open', 'fullscreen')
		document.body.style.overflow = 'hidden'
		luna_9379()
	}
	function max_3963() {
		const xander_6354 = document.getElementById(aaron_5216)
		xander_6354.dataset.step = 'name'
		bram_7581 = true
		document.getElementById('yara_1663').hidden = false
		document.getElementById('lucas_5635').hidden = true
		xander_6354.setAttribute('aria-labelledby', 'yara_6319')
		xander_6354.classList.add('open')
		document.getElementById(quinn_1360)?.classList.remove('open', 'fullscreen')
		document.body.style.overflow = 'hidden'
		window.setTimeout(() => document.getElementById('tim_2170')?.focus(), 0)
	}
	async function emma_8307() {
		const ines_8028 = document.getElementById('tim_2170')
		const lars_6364 = document.getElementById('victor_6090')
		const robin_7876 = document.getElementById('lars_2310')
		const dylan_1167 = ines_8028.value.replace(/\s+/g, '')
		if (!dylan_1167 || dylan_1167.length > 24) {
			lars_6364.textContent = 'Je chatnaam moet 1 tot 24 tekens lang zijn, zonder spaties.'
			ines_8028.focus()
			return
		}
		if (!milo_1413) {
			lars_6364.textContent = 'Een beheerder heeft het instellen van je chatnaam geblokkeerd.'
			return
		}
		robin_7876.disabled = true
		lars_6364.textContent = 'Je chatnaam opslaan…'
		try {
			await lars_6061('save-name', {
				nickname: dylan_1167
			})
			lotte_8067 = dylan_1167
			aaron_9556 = dylan_1167
			document.getElementById('casper_6868').value = dylan_1167
			bram_7581 = false
			lars_6364.textContent = ''
			ben_2791()
		} catch (yara_4655) {
			lars_6364.textContent = `Naam opslaan mislukt: ${yara_4655.message}`
		} finally {
			robin_7876.disabled = false
		}
	}
	function finn_3624() {
		document.getElementById(aaron_5216)?.classList.remove('open')
		document.getElementById(quinn_1360)?.classList.add('open')
		document.body.style.overflow = 'hidden'
	}
	function jules_4477() {
		if (bram_7581 && !lotte_8067) return
		if (tessa_9197) clearInterval(tessa_9197)
		tessa_9197 = null
		document.getElementById(aaron_5216)?.classList.remove('open')
		document.body.style.overflow = ''
	}
	function luna_9379() {
		const laura_4242 = sofia_4037.trim() || 'Behandel anderen met respect.\nDeel geen persoonlijke gegevens en plaats geen ongepaste inhoud.'
		const maya_8569 = document.getElementById('vera_3949')
		maya_8569.replaceChildren()
		laura_4242
			.split(/\r?\n/)
			.map(niels_6868 => niels_6868.replace(/^\s*(?:\d+[.)]|[-*\u2022])\s*/, '').trim())
			.filter(Boolean)
			.forEach((lisa_5621, casper_6524) => {
				const lotte_7631 = document.createElement('li')
				const xander_2561 = document.createElement('b')
				xander_2561.textContent = String(casper_6524 + 1)
				const katie_3746 = document.createElement('span')
				katie_3746.textContent = lisa_5621
				lotte_7631.append(xander_2561, katie_3746)
				maya_8569.appendChild(lotte_7631)
			})
		const tim_9343 = document.getElementById('bram_8520')
		const zara_9287 = document.getElementById('dylan_7004')
		tim_9343.disabled = true
		jasmine_8892 = Date.now()
		fleur_8853 = jasmine_8892 + 5000
		if (tessa_9197) clearInterval(tessa_9197)
		const tessa_9430 = () => {
			const nina_2899 = Math.max(0, Math.ceil((fleur_8853 - Date.now()) / 1000))
			if (nina_2899 > 0) {
				zara_9287.textContent = `Je kunt de regels over ${nina_2899} ${nina_2899 === 1 ? 'seconde' : 'seconden'} accepteren.`
				return
			}
			tim_9343.disabled = false
			zara_9287.textContent = 'Je kunt nu accepteren.'
			clearInterval(tessa_9197)
			tessa_9197 = null
		}
		tessa_9430()
		tessa_9197 = setInterval(tessa_9430, 200)
	}
	function victor_6398() {
		const zara_8273 = new Date()
		const maya_5846 = new Date(Date.UTC(zara_8273.getFullYear(), zara_8273.getMonth(), zara_8273.getDate()))
		const maarten_9774 = maya_5846.getUTCDay() || 7
		maya_5846.setUTCDate(maya_5846.getUTCDate() + 4 - maarten_9774)
		const stefan_4678 = new Date(Date.UTC(maya_5846.getUTCFullYear(), 0, 1))
		const jelle_5225 = Math.ceil(((maya_5846 - stefan_4678) / 86400000 + 1) / 7)
		return `${maya_5846.getUTCFullYear()}-W${jelle_5225}`
	}
	function noah_8440() {
		if (!amber_3435) return false
		try {
			return localStorage.getItem(`yalsify_rules_accepted_${amber_3435}`) === victor_6398()
		} catch (mila_8222) {
			return false
		}
	}
	function fleur_2584() {
		if (!amber_3435) return
		try {
			localStorage.setItem(`yalsify_rules_accepted_${amber_3435}`, victor_6398())
		} catch (nina_2026) {}
	}
	async function max_9090() {
		const isa_4552 = document.getElementById('bram_8520')
		if (isa_4552.disabled || Date.now() - jasmine_8892 < 5000) return
		eli_6031 = true
		fleur_2584()
		await koen_1642()
	}
	async function koen_1642() {
		jules_4477()
		const jasmine_6198 = document.getElementById(quinn_1360)
		jasmine_6198.dataset.view = stefan_8811
		jasmine_6198.querySelector('.gg-chat-title').textContent = daan_2176(stefan_8811)
		finn_3624()
		await ward_6872(stefan_8811)
	}
	function daan_2176(dylan_2356) {
		return (
			{
				logs: 'Moderatielogboek',
				bans: 'Gebande accounts',
				'owner-settings': 'Chatbeheer',
				'owner-icons': 'Community-iconen',
				'owner-themes': 'Thema-bibliotheek',
				'owner-mutes': 'Gebruikers dempen',
				'blocked-words': 'Geblokkeerde woorden',
				'word-alerts': 'Woordfiltermeldingen',
				chat: 'Chat'
			}[dylan_2356] || 'Chat'
		)
	}
	async function jules_8188() {
		const lotte_6323 = document.getElementById('yara_4903')
		const jasmine_5365 = document.getElementById('amber_3516')
		const lucas_1324 = document.getElementById('zara_6643')
		const ben_5422 = lotte_6323.files?.[0]
		const ben_5028 = document.getElementById('ruben_8356')
		const seppe_1215 = ben_5028?.value.trim() || ''
		if (!xander_5763) {
			lucas_1324.textContent = 'Een beheerder heeft profielfoto instellen geblokkeerd.'
			return
		}
		if (!ben_5422) {
			lucas_1324.textContent = 'Kies eerst een afbeelding.'
			return
		}
		if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(ben_5422.type)) {
			lucas_1324.textContent = 'Kies een PNG-, JPG-, GIF- of WebP-afbeelding.'
			return
		}
		if (ben_5422.size > 2 * 1024 * 1024) {
			lucas_1324.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			return
		}
		jasmine_5365.disabled = true
		lucas_1324.textContent = 'Foto uploaden…'
		let nina_3969 = false
		const lars_1504 = Boolean(seppe_1215 && seppe_1215 !== lotte_8067)
		try {
			if (!lotte_8067) {
				if (!seppe_1215 || seppe_1215.length > 24) {
					throw new Error('Vul eerst een chatnaam in van 1 tot 24 tekens.')
				}
				if (!milo_1413 && seppe_1215 !== lotte_8067) {
					throw new Error('Een beheerder heeft wijzigen van je chatnaam geblokkeerd.')
				}
			}
			if (!lotte_8067) {
				await lars_6061('save-name', {
					nickname: seppe_1215
				})
				lotte_8067 = seppe_1215
				aaron_9556 = seppe_1215
				document.getElementById('casper_6868').value = seppe_1215
				nina_3969 = true
			}
			const ines_4573 = await new Promise((eli_5079, sam_3908) => {
				const bram_1030 = new FileReader()
				bram_1030.onload = () => {
					const bram_8536 = typeof bram_1030.result === 'string' ? bram_1030.result.split(',')[1] : ''
					if (bram_8536) eli_5079(bram_8536)
					else sam_3908(new Error('De afbeelding kon niet worden gelezen.'))
				}
				bram_1030.onerror = () => sam_3908(new Error('De afbeelding kon niet worden gelezen.'))
				bram_1030.readAsDataURL(ben_5422)
			})
			const casper_8687 = await lars_6061('upload-avatar', {
				mimeType: ben_5422.type,
				dataBase64: ines_4573
			})
			olivia_9871 = casper_8687.image_url
			bram_1447()
			zara_8604()
			lotte_6323.value = ''
			lucas_1324.textContent =
				casper_8687.cleanup_warning ||
				(lars_1504 && !nina_3969 ? 'Je profielfoto is opgeslagen. Sla je chatnaam apart op met Wijzigingen opslaan.' : 'Je profielfoto is opgeslagen.')
			if (lisa_7644) {
				try {
					await zara_2653()
				} catch (lotte_4354) {
					lucas_1324.textContent = `Je profielfoto is opgeslagen, maar de chat kon niet worden vernieuwd: ${lotte_4354.message}`
				}
			}
		} catch (sara_4262) {
			if (sara_4262.message.toLocaleLowerCase().includes('chatnaam bevat een geblokkeerd woord')) {
				casper_5143 = true
				robin_3892()
			}
			lucas_1324.textContent = nina_3969
				? `Je chatnaam is opgeslagen, maar de profielfoto kon niet worden opgeslagen: ${sara_4262.message}`
				: `Profielfoto opslaan mislukt: ${sara_4262.message}`
		} finally {
			jasmine_5365.disabled = false
		}
	}
	function bram_1447() {
		if (!yvonne_2655) return
		URL.revokeObjectURL(yvonne_2655)
		yvonne_2655 = ''
	}
	function eli_1292(emma_3985) {
		const victor_5320 = emma_3985.currentTarget
		const ruben_2351 = document.getElementById('zara_6643')
		bram_1447()
		const willem_2718 = victor_5320.files?.[0]
		if (!willem_2718) {
			zara_8604()
			return
		}
		if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(willem_2718.type)) {
			victor_5320.value = ''
			ruben_2351.textContent = 'Kies een PNG-, JPG-, GIF- of WebP-afbeelding.'
			zara_8604()
			return
		}
		if (willem_2718.size > 2 * 1024 * 1024) {
			victor_5320.value = ''
			ruben_2351.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			zara_8604()
			return
		}
		yvonne_2655 = URL.createObjectURL(willem_2718)
		ruben_2351.textContent = 'Voorbeeld van de gekozen profielfoto.'
		zara_8604()
	}
	function zara_8604() {
		let amber_7868 = document.getElementById('yara_3386')
		if (!amber_7868) return
		const lisa_7383 = document.getElementById('ruben_8356')?.value || lotte_8067
		const alex_3078 = yvonne_2655 || olivia_9871
		if (alex_3078) {
			if (amber_7868.tagName !== 'IMG') {
				const yannick_6071 = document.createElement('img')
				yannick_6071.id = 'yara_3386'
				yannick_6071.className = 'gg-chat-profile-photo-preview'
				yannick_6071.alt = ''
				yannick_6071.setAttribute('role', 'img')
				yannick_6071.setAttribute('aria-label', 'Huidige profielfoto')
				amber_7868.replaceWith(yannick_6071)
				amber_7868 = yannick_6071
			}
			amber_7868.alt = ''
			amber_7868.setAttribute('aria-label', yvonne_2655 ? 'Gekozen profielfoto' : 'Huidige profielfoto')
			amber_7868.onerror = () => {
				if (amber_7868.src !== alex_3078) return
				if (yvonne_2655 === alex_3078) {
					bram_1447()
					const quinn_5848 = document.getElementById('yara_4903')
					if (quinn_5848) quinn_5848.value = ''
					leon_5298('gg-chat-avatar-status', 'De gekozen afbeelding kon niet worden geopend.', true)
				} else {
					olivia_9871 = ''
				}
				zara_8604()
			}
			if (amber_7868.getAttribute('src') !== alex_3078) amber_7868.src = alex_3078
		} else {
			if (amber_7868.tagName !== 'DIV') {
				const sofia_3279 = document.createElement('div')
				sofia_3279.id = 'yara_3386'
				sofia_3279.className = 'gg-chat-profile-photo-preview gg-chat-avatar-fallback'
				sofia_3279.setAttribute('role', 'img')
				amber_7868.replaceWith(sofia_3279)
				amber_7868 = sofia_3279
			}
			amber_7868.classList.add('gg-chat-avatar-fallback')
			tim_4411(amber_7868, lisa_7383)
			amber_7868.setAttribute('aria-label', `Profielfoto met initialen ${ben_4200(lisa_7383)}`)
			amber_7868.textContent = ben_4200(lisa_7383)
		}
	}
	function ben_4200(ruben_5866) {
		const nina_9858 = String(ruben_5866 || '')
			.trim()
			.split(/\s+/)
			.filter(Boolean)
		if (!nina_9858.length) return '?'
		const jules_4626 = Array.from(nina_9858[0])[0] || ''
		const thomas_3305 = nina_9858.length > 1 ? Array.from(nina_9858[nina_9858.length - 1])[0] || '' : Array.from(nina_9858[0])[1] || ''
		return `${jules_4626}${thomas_3305}`.toLocaleUpperCase('nl-BE')
	}
	function tim_4411(lucas_5184, mila_8420) {
		const bram_9446 = ['#4267a8', '#6d5aa6', '#277b6c', '#ad6048', '#a94f70', '#397b91', '#8a6d35']
		let casper_5590 = 0
		for (const hans_4475 of String(mila_8420 || '')) {
			casper_5590 = (casper_5590 * 31 + hans_4475.codePointAt(0)) >>> 0
		}
		lucas_5184.style.setProperty('--avatar-color', bram_9446[casper_5590 % bram_9446.length])
	}
	function finn_1563() {
		const yvonne_2020 = document.getElementById('koen_7125')
		if (!yvonne_2020) return
		yvonne_2020.replaceChildren()
		leon_1759.forEach(eli_5352 => {
			const dylan_4345 = document.createElement('span')
			dylan_4345.className = 'gg-chat-custom-emoji-item'
			const koen_2278 = document.createElement('img')
			koen_2278.src = eli_5352.image_url
			koen_2278.alt = ''
			const willem_5374 = document.createElement('span')
			willem_5374.textContent = `:${eli_5352.name}:`
			dylan_4345.append(koen_2278, willem_5374)
			yvonne_2020.appendChild(dylan_4345)
		})
	}
	async function roos_4724(niels_5015) {
		niels_5015.preventDefault()
		if (!thomas_7787) return
		const luna_6165 = document.getElementById('lars_8036')
		const olivia_3685 = document.getElementById('seppe_9751')
		const eva_6976 = document.getElementById('eva_5603')
		const hans_8757 = document.getElementById('lotte_3844')
		const ruben_4270 = olivia_3685.files?.[0]
		const ward_9235 = luna_6165.value.trim().toLowerCase()
		if (!/^[a-z0-9_]{2,24}$/.test(ward_9235)) {
			eva_6976.textContent = 'Gebruik 2 tot 24 letters, cijfers of underscores.'
			return
		}
		if (!ruben_4270) {
			eva_6976.textContent = 'Kies een afbeelding voor de emoji.'
			return
		}
		if (ruben_4270.size > 2 * 1024 * 1024) {
			eva_6976.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			return
		}
		hans_8757.disabled = true
		eva_6976.textContent = 'Emoji uploaden…'
		try {
			const luna_9891 = await new Promise((sofia_5563, vera_1137) => {
				const yara_5619 = new FileReader()
				yara_5619.onload = () =>
					typeof yara_5619.result === 'string'
						? sofia_5563(yara_5619.result.split(',')[1])
						: vera_1137(new Error('De afbeelding kon niet worden gelezen.'))
				yara_5619.onerror = () => vera_1137(new Error('De afbeelding kon niet worden gelezen.'))
				yara_5619.readAsDataURL(ruben_4270)
			})
			await lars_6061('owner-upload-emoji', {
				name: ward_9235,
				mimeType: ruben_4270.type,
				dataBase64: luna_9891
			})
			await yara_4859()
			luna_6165.value = ''
			olivia_3685.value = ''
			eva_6976.textContent = `Emoji :${ward_9235}: toegevoegd aan het paneel.`
		} catch (bas_7873) {
			eva_6976.textContent = `Emoji toevoegen mislukt: ${bas_7873.message}`
		} finally {
			hans_8757.disabled = false
		}
	}
	function luna_9843(tim_4001, xander_9988) {
		let vera_7820 = null
		for (const bram_5775 of maarten_7042) {
			const luna_9930 = `@${bram_5775.kind === 'role' ? '&' : ''}${bram_5775.label}`
			let milo_9399 = tim_4001.toLocaleLowerCase().indexOf(luna_9930.toLocaleLowerCase(), xander_9988)
			while (milo_9399 >= 0) {
				const alex_6878 = milo_9399 === 0 ? '' : tim_4001[milo_9399 - 1]
				const victor_7266 = tim_4001[milo_9399 + luna_9930.length] || ''
				if ((!alex_6878 || !/[a-z0-9_]/i.test(alex_6878)) && (!victor_7266 || !/[a-z0-9_]/i.test(victor_7266))) {
					if (!vera_7820 || milo_9399 < vera_7820.index || (milo_9399 === vera_7820.index && luna_9930.length > vera_7820.token.length)) {
						vera_7820 = {
							index: milo_9399,
							token: luna_9930,
							option: bram_5775
						}
					}
					break
				}
				milo_9399 = tim_4001.toLocaleLowerCase().indexOf(luna_9930.toLocaleLowerCase(), milo_9399 + 1)
			}
		}
		return vera_7820
	}
	function wout_3915(katie_4424, yara_8639) {
		const casper_2236 = new Map(leon_1759.map(stijn_4062 => [stijn_4062.emoji_id, stijn_4062]))
		const kevin_1535 = /:yalsify_([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}):|:([a-z0-9_+-]{1,64}):/gi
		let emma_6721 = 0
		while (emma_6721 < yara_8639.length) {
			kevin_1535.lastIndex = emma_6721
			const lucas_7537 = kevin_1535.exec(yara_8639)
			const daan_5204 = luna_9843(yara_8639, emma_6721)
			const milo_9233 = daan_5204 && (!lucas_7537 || daan_5204.index <= lucas_7537.index)
			const milo_7035 = milo_9233 ? daan_5204.index : lucas_7537 ? lucas_7537.index : yara_8639.length
			katie_4424.appendChild(document.createTextNode(yara_8639.slice(emma_6721, milo_7035)))
			if (milo_9233) {
				const laura_7060 = daan_5204.option.kind === 'user' && typeof daan_5204.option.id === 'string'
				const xander_7888 = document.createElement(laura_7060 ? 'button' : 'span')
				if (laura_7060) {
					xander_7888.type = 'button'
					xander_7888.setAttribute('aria-label', `Bekijk profiel van ${daan_5204.option.label}`)
					xander_7888.title = `Bekijk profiel van ${daan_5204.option.label}`
					xander_7888.addEventListener('click', () => sara_5428(daan_5204.option.id))
				}
				xander_7888.className = 'gg-chat-mention'
				if (daan_5204.option.kind === 'user' && String(daan_5204.option.id) === amber_3435) {
					xander_7888.classList.add('gg-chat-mention-self')
				}
				xander_7888.textContent = daan_5204.token
				katie_4424.appendChild(xander_7888)
				emma_6721 = milo_7035 + daan_5204.token.length
			} else if (lucas_7537) {
				const pieter_5585 = lucas_7537[1] ? casper_2236.get(lucas_7537[1].toLowerCase()) : null
				const jules_1952 = lucas_7537[2] ? fleur_8643.get(lucas_7537[2].toLowerCase()) : null
				if (pieter_5585) {
					const xander_6321 = document.createElement('img')
					xander_6321.className = 'gg-chat-inline-emoji'
					xander_6321.src = pieter_5585.image_url
					xander_6321.alt = `:${pieter_5585.name}:`
					xander_6321.title = pieter_5585.name
					katie_4424.appendChild(xander_6321)
				} else if (jules_1952) {
					katie_4424.appendChild(document.createTextNode(jules_1952))
				} else {
					katie_4424.appendChild(document.createTextNode(lucas_7537[0]))
				}
				emma_6721 = milo_7035 + lucas_7537[0].length
			} else {
				break
			}
		}
	}
	function tim_8472(tim_2419) {
		const lotte_1505 = document.getElementById('bram_1072')
		if (lotte_1505) lotte_1505.hidden = !tim_2419
	}
	function max_4701() {
		const pieter_8376 = document.getElementById('mila_4029')
		const jasmine_7199 = document.getElementById('bram_1072')
		if (!pieter_8376 || !jasmine_7199) return
		const amber_7659 = pieter_8376.selectionStart ?? pieter_8376.value.length
		const yvonne_1945 = pieter_8376.value.slice(0, amber_7659)
		const yvonne_7579 = /(^|[\s([{])@(&?)([^@\n]*)$/u.exec(yvonne_1945)
		if (!yvonne_7579) {
			tim_8472(false)
			return
		}
		const max_2377 = yvonne_7579[3].toLocaleLowerCase()
		const dylan_1525 = yvonne_7579[2] ? 'role' : 'user'
		const lisa_7955 = yvonne_1945.length - yvonne_7579[2].length - yvonne_7579[3].length - 1
		const hans_5782 = maarten_7042.filter(sara_6911 => sara_6911.kind === dylan_1525 && sara_6911.label.toLocaleLowerCase().startsWith(max_2377)).slice(0, 8)
		jasmine_7199.replaceChildren()
		if (!hans_5782.length) {
			tim_8472(false)
			return
		}
		hans_5782.forEach(rick_1018 => {
			const yara_3031 = document.createElement('button')
			yara_3031.type = 'button'
			yara_3031.className = 'gg-chat-mention-option'
			yara_3031.setAttribute('role', 'option')
			const pieter_5316 = document.createElement('span')
			pieter_5316.textContent = `${rick_1018.kind === 'role' ? '@&' : '@'}${rick_1018.label}`
			const finn_1542 = document.createElement('span')
			finn_1542.className = 'gg-chat-mention-kind'
			finn_1542.textContent = rick_1018.kind === 'role' ? 'Rol' : 'Gebruiker'
			yara_3031.append(pieter_5316, finn_1542)
			yara_3031.addEventListener('mousedown', bas_4218 => bas_4218.preventDefault())
			yara_3031.addEventListener('click', () => {
				const ward_8812 = pieter_8376.selectionEnd ?? amber_7659
				const sara_8310 = `${rick_1018.kind === 'role' ? '@&' : '@'}${rick_1018.label}`
				const seppe_9820 = pieter_8376.value[ward_8812] && !/\s/.test(pieter_8376.value[ward_8812]) ? '' : ' '
				pieter_8376.value = `${pieter_8376.value.slice(0, lisa_7955)}${sara_8310}${seppe_9820}${pieter_8376.value.slice(ward_8812)}`
				const jules_9358 = lisa_7955 + sara_8310.length + seppe_9820.length
				pieter_8376.setSelectionRange(jules_9358, jules_9358)
				pieter_8376.focus()
				tim_8472(false)
			})
			jasmine_7199.appendChild(yara_3031)
		})
		tim_8472(true)
	}
	async function sara_4324() {
		const bram_3419 = await lars_6061('mention-options')
		maarten_7042 = Array.isArray(bram_3419)
			? bram_3419.filter(
					jelle_6774 =>
						jelle_6774 &&
						(jelle_6774.kind === 'user' || jelle_6774.kind === 'role') &&
						typeof jelle_6774.label === 'string' &&
						jelle_6774.label.length > 0 &&
						typeof jelle_6774.id === 'string'
				)
			: []
	}
	async function sam_1871(bram_2666 = false) {
		try {
			if (bram_2666) await lars_6061('mention-read')
			const daan_6649 = await lars_6061('mention-unread')
			const emma_7393 = Number(daan_6649)
			if (!Number.isInteger(emma_7393) || emma_7393 < 0) {
				throw new Error('De chatserver gaf een ongeldig aantal vermeldingen terug.')
			}
			window.ggSetYalsifyMentionBadge?.(emma_7393)
			const yannick_6035 =
				!bram_2666 && anouk_4989 !== null && emma_7393 > anouk_4989 && !document.getElementById(quinn_1360)?.classList.contains('open')
					? emma_7393 - anouk_4989
					: 0
			anouk_4989 = emma_7393
			if (yannick_6035)
				await lars_6061('mention-notification', {
					count: yannick_6035
				})
		} catch (lucas_3580) {
			if (document.getElementById(quinn_1360)?.classList.contains('open')) {
				leon_5298('gg-chat-status', `Chatvermeldingen laden mislukt: ${lucas_3580.message}`, true)
			}
		}
	}
	function sara_2321(niels_7519) {
		return new Promise((lars_9261, zoe_6268) =>
			chrome.storage.local.get(
				{
					[niels_7519]: null
				},
				thomas_7141 => {
					if (chrome.runtime.lastError) zoe_6268(new Error(chrome.runtime.lastError.message))
					else lars_9261(thomas_7141[niels_7519])
				}
			)
		)
	}
	function maarten_4685(aaron_6756) {
		return new Promise((casper_8196, tessa_5015) =>
			chrome.storage.local.set(aaron_6756, () => {
				if (chrome.runtime.lastError) tessa_5015(new Error(chrome.runtime.lastError.message))
				else casper_8196()
			})
		)
	}
	function seppe_5308() {
		const laura_7597 = document.getElementById(quinn_1360)
		const robin_6088 = laura_7597?.querySelector('.gg-chat-theme')
		if (!laura_7597 || !robin_6088) return
		laura_7597.dataset.theme = tessa_5797
		const sara_8286 = tessa_5797 === 'dark'
		const ward_5970 = sara_8286 ? 'Lichte modus inschakelen' : 'Donkere modus inschakelen'
		robin_6088.setAttribute('aria-label', ward_5970)
		robin_6088.title = ward_5970
		robin_6088.setAttribute('aria-pressed', String(sara_8286))
		const lars_9444 = laura_7597.querySelector('#fleur_8750')
		if (lars_9444) lars_9444.textContent = sara_8286 ? 'Aan' : 'Uit'
		robin_6088.innerHTML = sara_8286
			? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
	}
	async function bas_6336() {
		try {
			const mila_4572 = await sara_2321(dylan_9571)
			tessa_5797 = mila_4572 === 'dark' ? 'dark' : 'light'
			seppe_5308()
		} catch (yara_3294) {
			leon_5298('gg-chat-auth-status', `Thema laden mislukt: ${yara_3294.message}`, true)
		}
	}
	async function pieter_2226() {
		tessa_5797 = tessa_5797 === 'dark' ? 'light' : 'dark'
		seppe_5308()
		try {
			await maarten_4685({
				[dylan_9571]: tessa_5797
			})
		} catch (jules_3891) {
			leon_5298('gg-chat-auth-status', `Thema opslaan mislukt: ${jules_3891.message}`, true)
		}
	}
	function rick_6345() {
		const stefan_5030 = document.getElementById(quinn_1360)
		const koen_6825 = stefan_5030?.querySelector('.gg-chat-fullscreen')
		if (!stefan_5030 || !koen_6825) return
		const noah_6619 = stefan_5030.classList.contains('fullscreen')
		const koen_2773 = noah_6619 ? 'Volledig scherm verlaten' : 'Volledig scherm inschakelen'
		koen_6825.setAttribute('aria-label', koen_2773)
		koen_6825.title = koen_2773
		koen_6825.setAttribute('aria-pressed', String(noah_6619))
		koen_6825.innerHTML = noah_6619
			? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	}
	function mila_6638() {
		const pieter_8614 = document.getElementById(quinn_1360)
		if (!pieter_8614) return
		pieter_8614.classList.toggle('fullscreen')
		rick_6345()
	}
	function emma_6441(niels_3084) {
		const dylan_6266 = document.getElementById('maarten_6296')
		const lucas_3075 = document.querySelector(`#${quinn_1360} .gg-chat-settings-toggle`)
		if (!dylan_6266 || !lucas_3075) return
		dylan_6266.hidden = !niels_3084
		lucas_3075.setAttribute('aria-expanded', String(niels_3084))
		lucas_3075.setAttribute('aria-label', niels_3084 ? 'Chatinstellingen sluiten' : 'Chatinstellingen openen')
		lucas_3075.title = niels_3084 ? 'Chatinstellingen sluiten' : 'Chatinstellingen openen'
		if (niels_3084) dylan_6266.focus()
	}
	function yara_4434() {
		const aaron_4189 = document.getElementById('maarten_6296')
		emma_6441(Boolean(aaron_4189?.hidden))
	}
	function zoe_5958() {
		const katie_4196 = document.getElementById(quinn_1360)
		if (!katie_4196) return
		if (/^#[0-9a-f]{6}$/i.test(ben_3047)) {
			katie_4196.style.setProperty('--chat-accent', ben_3047)
			katie_4196.style.setProperty('--chat-accent-hover', `color-mix(in srgb, ${ben_3047} 84%, #000)`)
		} else {
			katie_4196.style.removeProperty('--chat-accent')
			katie_4196.style.removeProperty('--chat-accent-hover')
		}
		const ines_1919 = katie_4196.querySelector('#maya_4080')
		const rick_1197 = katie_4196.querySelector('#jasmine_9265')
		if (ines_1919) ines_1919.value = /^#[0-9a-f]{6}$/i.test(ben_3047) ? ben_3047 : '#ff520e'
		if (rick_1197) rick_1197.hidden = !tim_5842
		const sofia_1196 = katie_4196.querySelector('#milo_6189')
		if (sofia_1196) sofia_1196.checked = tim_5842
	}
	function tessa_5649(lars_8793) {
		rick_6915 = rick_6915
			.then(async () => {
				const vera_5801 = (await sara_2321(zara_8193)) || {}
				await maarten_4685({
					[zara_8193]: {
						...vera_5801,
						...lars_8793
					}
				})
			})
			.catch(eli_3636 => {
				leon_5298('gg-chat-status', `Instellingen opslaan mislukt: ${eli_3636.message}`, true)
			})
		return rick_6915
	}
	function leon_5298(sam_6062, ward_9631, lucas_5455 = false) {
		const yara_5255 = document.getElementById(sam_6062)
		if (!yara_5255) return
		yara_5255.textContent = ward_9631
		yara_5255.classList.toggle('error', lucas_5455)
	}
	const robin_3271 = 'counting'
	function max_1032(laura_5973) {
		const roos_1111 = Array.isArray(laura_5973)
			? laura_5973.filter(sara_6510 => sara_6510 && typeof sara_6510.room_id === 'string' && typeof sara_6510.name === 'string')
			: [
					{
						room_id: luna_3064,
						name: 'Algemeen'
					}
				]
		const xander_1725 = roos_1111.some(yara_1637 => yara_1637.room_id === luna_3064)
		alex_6223 = xander_1725
			? roos_1111
			: [
					{
						room_id: luna_3064,
						name: 'Algemeen'
					},
					...roos_1111
				]
		if (!alex_6223.some(ruben_4970 => ruben_4970.room_id === robin_3271)) {
			alex_6223.push({
				room_id: robin_3271,
				name: '🔢 Counting'
			})
		}
		const stefan_1678 = document.getElementById('tessa_2621')
		if (!stefan_1678) return
		stefan_1678.replaceChildren()
		alex_6223.forEach(aaron_5354 => {
			const niels_5295 = document.createElement('option')
			niels_5295.value = aaron_5354.room_id
			niels_5295.textContent = aaron_5354.name
			stefan_1678.appendChild(niels_5295)
		})
		if (!alex_6223.some(koen_6745 => koen_6745.room_id === victor_7007)) victor_7007 = luna_3064
		stefan_1678.value = victor_7007
	}
	function anouk_1646(wout_1491) {
		return alex_6223.find(katie_2646 => katie_2646.room_id === wout_1491)?.name || 'chatruimte'
	}
	const vera_1192 = `<path d="M40 24 L108 82 L52 126 Z" fill="#victor_6175"/><path d="M216 24 L148 82 L204 126 Z" fill="#victor_6175"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#victor_6175"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#jelle_3380"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_7098"/><circle cx="165" cy="124" r="3" fill="#yara_7098"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
	let zoe_6622 = null
	function ben_3472(quinn_2421) {
		const willem_9311 = Math.max(0, Math.ceil(quinn_2421 / 1000))
		const rick_8967 = Math.floor(willem_9311 / 86400)
		const seppe_3790 = Math.floor((willem_9311 % 86400) / 3600)
		const quinn_2985 = Math.floor((willem_9311 % 3600) / 60)
		const pieter_6370 = willem_9311 % 60
		const maarten_7411 = []
		if (rick_8967) maarten_7411.push([rick_8967, rick_8967 === 1 ? 'dag' : 'dagen'])
		if (rick_8967 || seppe_3790) maarten_7411.push([seppe_3790, 'uur'])
		maarten_7411.push([quinn_2985, quinn_2985 === 1 ? 'minuut' : 'minuten'], [pieter_6370, pieter_6370 === 1 ? 'seconde' : 'seconden'])
		const lisa_9585 = document.getElementById('lars_6586')
		lisa_9585.replaceChildren(
			...maarten_7411.map(([ruben_1737, victor_6053]) => {
				const ben_4988 = document.createElement('div')
				ben_4988.className = 'gg-chat-block-unit'
				const lars_1047 = document.createElement('strong')
				lars_1047.textContent = String(ruben_1737)
				const wout_7836 = document.createElement('span')
				wout_7836.textContent = victor_6053
				ben_4988.append(lars_1047, wout_7836)
				return ben_4988
			})
		)
	}
	function ines_2317() {
		const koen_5818 = document.getElementById('amber_9093')
		if (!koen_5818) return
		clearInterval(zoe_6622)
		zoe_6622 = null
		const milo_3460 = hans_9276 || xander_6429
		koen_5818.hidden = !milo_3460
		if (!milo_3460) return
		const willem_5916 = document.getElementById('lars_6586')
		const laura_9477 = document.getElementById('milo_6066')
		document.getElementById('yara_9112').textContent = hans_9276 ? 'Oei, je bent banned.' : 'Oei, je bent muted.'
		const aaron_5801 = hans_9276
			? '<circle cx="204" cy="204" r="30" fill="#d8262c" stroke="#2b2f36" stroke-width="6"/><path d="M184 224L224 184" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
			: '<rect x="96" y="191" width="64" height="18" rx="3" fill="#e9e2d2" stroke="#b9b09c" stroke-width="2" transform="rotate(-7 128 200)"/>'
		document.getElementById('robin_7872').innerHTML = vera_1192 + aaron_5801
		const robin_3408 = hans_9276 ? alex_2439 : eli_2359
		const eli_9577 = document.getElementById('sofia_8857')
		eli_9577.hidden = !robin_3408
		eli_9577.textContent = robin_3408 ? `Reden: ${robin_3408}` : ''
		const jelle_1702 = !hans_9276 && maarten_2424 ? new Date(maarten_2424).getTime() : NaN
		if (Number.isNaN(jelle_1702)) {
			willem_5916.replaceChildren()
			laura_9477.textContent = hans_9276 ? 'Deze ban blijft actief tot een moderator hem opheft.' : 'Je mag voorlopig niet chatten.'
			return
		}
		laura_9477.textContent = 'Over deze tijd mag je weer chatten:'
		const victor_5009 = () => {
			const roos_9155 = jelle_1702 - Date.now()
			ben_3472(roos_9155)
			if (roos_9155 <= 0) {
				clearInterval(zoe_6622)
				zoe_6622 = null
				lars_6061('status')
					.then(maya_3713 => daan_8995(maya_3713))
					.catch(() => {})
			}
		}
		victor_5009()
		zoe_6622 = setInterval(victor_5009, 1000)
	}
	function daan_8995(luna_3974) {
		const pieter_4936 = Boolean(luna_3974?.signedIn)
		hans_9276 = pieter_4936 && Boolean(luna_3974.isBanned)
		xander_6429 = pieter_4936 && !hans_9276 && Boolean(luna_3974.isMuted)
		eli_2359 = xander_6429 && typeof luna_3974.muteReason === 'string' ? luna_3974.muteReason : ''
		maarten_2424 = xander_6429 && typeof luna_3974.muteExpiresAt === 'string' ? luna_3974.muteExpiresAt : ''
		alex_2439 = hans_9276 && typeof luna_3974.banReason === 'string' ? luna_3974.banReason : ''
		sofia_4037 = typeof luna_3974?.chatRules === 'string' ? luna_3974.chatRules : sofia_4037
		olivia_3722 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageBans || luna_3974.isAdmin)
		sara_8031 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageNames || luna_3974.isAdmin || luna_3974.isOwner)
		sofia_7792 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canModerate || luna_3974.isModerator || luna_3974.isAdmin)
		noah_7770 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canAccessModChat || luna_3974.isModerator || luna_3974.isAdmin)
		mila_6470 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canAssignRoles || luna_3974.isOwner)
		maya_9602 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageBlockedWords || luna_3974.isOwner)
		willem_1343 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageChatRules || luna_3974.isOwner)
		katie_1597 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageRooms || luna_3974.isOwner)
		thomas_7787 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageEmojis || luna_3974.isOwner)
		wout_1628 = pieter_4936 && !hans_9276 && Boolean(luna_3974.canManageBanner || luna_3974.isOwner || luna_3974.isModerator)
		jasmine_6748 = pieter_4936 && !hans_9276 && Boolean(luna_3974.isAdmin)
		maya_1410 = sofia_7792
		lotte_7612 = pieter_4936 && !hans_9276 && Boolean(luna_3974.isOwner)
		tessa_1709 = jasmine_6748 || lotte_7612
		amber_3435 = pieter_4936 ? String(luna_3974.user?.id || '') : ''
		lotte_8067 = pieter_4936 && typeof luna_3974.nickname === 'string' ? luna_3974.nickname : ''
		olivia_9871 = pieter_4936 && typeof luna_3974.avatarUrl === 'string' ? luna_3974.avatarUrl : ''
		vera_4051 = pieter_4936 && luna_3974.showVerifiedBadge === true
		milo_1413 = pieter_4936 && luna_3974.canChangeName !== false
		max_4312 = pieter_4936 && luna_3974.canSetStatus !== false
		xander_5763 = pieter_4936 && luna_3974.canSetAvatar !== false
		katie_6922 = Array.isArray(luna_3974.badgeOptions) ? luna_3974.badgeOptions : []
		leon_9673 = typeof luna_3974.badgeRole === 'string' ? luna_3974.badgeRole : ''
		max_1032(luna_3974.rooms)
		max_5028()
		document.getElementById('jelle_7801').hidden = !maya_1410
		document.getElementById('lotte_8863').hidden = !lotte_7612 && !jasmine_6748
		document.getElementById('maarten_6146').hidden = !lotte_7612
		document.getElementById('koen_8627').checked = vera_4051
		zara_8604()
		eva_7831()
		document.getElementById('ruben_2039').hidden = pieter_4936
		document.getElementById('rick_2603').hidden = !pieter_4936
		document.getElementById('pieter_5275').textContent =
			luna_3974?.user?.email || luna_3974?.user?.user_metadata?.full_name || luna_3974?.user?.user_metadata?.name || 'Ingelogd'
		const anouk_3690 = document.getElementById('casper_6868')
		aaron_9556 = lotte_8067
		anouk_3690.value = lotte_8067
		document.getElementById('alex_4454').hidden = !pieter_4936 || hans_9276
		document.getElementById('casper_2502').hidden = !pieter_4936 || hans_9276 || xander_6429
		document.getElementById('alex_4723').hidden = !pieter_4936 || hans_9276
		if (!pieter_4936 || hans_9276) katie_3744()
		if (!pieter_4936 || hans_9276) quinn_4889()
		if (!pieter_4936 || hans_9276) bram_4000()
		const eva_7675 = document.getElementById('dylan_8096')
		eva_7675.hidden = true
		eva_7675.textContent = xander_6429
			? `Je bent tijdelijk gedempt.${eli_2359 ? ` Reden: ${eli_2359}` : ''}${
					maarten_2424
						? `\nJe demping verloopt: ${new Intl.DateTimeFormat('nl-BE', {
								dateStyle: 'short',
								timeStyle: 'short'
							}).format(new Date(maarten_2424))}.`
						: ''
				}`
			: ''
		document.getElementById('mila_5442').hidden = !maya_1410 || !ruben_5417
		document.getElementById('sam_9975').hidden = !maya_1410
		eva_7831()
		const tessa_4796 = document.getElementById('sam_4794')
		tessa_4796.hidden = pieter_4936
		tessa_4796.textContent = hans_9276
			? `Dit account is geblokkeerd voor de chat.${alex_2439 ? ` Reden: ${alex_2439}` : ''}`
			: 'Kies een manier om door te gaan en mee te praten.'
		ines_2317()
		if (!pieter_4936 || hans_9276) {
			koen_4086()
			lisa_7644 = false
			lotte_4220 = false
			lotte_7612 = false
			maya_1410 = false
			jasmine_6748 = false
			sofia_7792 = false
			olivia_3722 = false
			sara_8031 = false
			noah_7770 = false
			mila_6470 = false
			maya_9602 = false
			willem_1343 = false
			katie_1597 = false
			thomas_7787 = false
			wout_1628 = false
			tessa_1709 = false
			lotte_8067 = ''
			olivia_9871 = ''
			vera_4051 = false
			milo_1413 = true
			xander_6429 = false
			eli_2359 = ''
			maarten_2424 = ''
			alex_2439 = ''
			document.getElementById('alex_4454').hidden = true
			max_1032([
				{
					room_id: luna_3064,
					name: 'Algemeen'
				}
			])
			document.getElementById('jelle_7801').hidden = true
			document.getElementById('maarten_6146').hidden = true
			document.getElementById('koen_8627').checked = false
			document.getElementById('thomas_7207').hidden = true
			document.getElementById('lotte_9701').checked = false
			isa_9531 = false
			document.getElementById('jasmine_9265').disabled = true
			eva_7675.hidden = true
		}
		wout_1887()
	}
	function wout_1887() {
		const lucas_9631 = document.getElementById('luna_3614')
		if (lucas_9631) lucas_9631.hidden = !amber_3435 || hans_9276
		const ruben_6661 = document.getElementById('hans_9832')
		if (ruben_6661) ruben_6661.hidden = !amber_3435 || hans_9276
		const laura_4738 = document.getElementById('mila_6332')
		if (laura_4738) laura_4738.hidden = !amber_3435 || hans_9276
		const quinn_3313 = document.getElementById('yara_1730')
		if (quinn_3313) quinn_3313.hidden = !amber_3435 || hans_9276
		const sofia_4375 = victor_7007 === robin_3271
		const jasmine_8969 = document.getElementById('mila_4029')
		const zara_6505 = document.getElementById('jasmine_9265')
		if (jasmine_8969) {
			if (sofia_4375) {
				jasmine_8969.placeholder = 'De counting-ruimte is alleen leesbaar. Gebruik de 🔢 Counting-knop om deel te nemen.'
				jasmine_8969.disabled = true
			} else if (maya_1410) {
				jasmine_8969.placeholder = "Typ een bericht… of gebruik !help voor staffcommando's"
				jasmine_8969.disabled = false
			} else {
				jasmine_8969.placeholder = 'Typ een bericht… (gebruik :fire: voor een emoji)'
				jasmine_8969.disabled = false
			}
		}
		if (zara_6505 && sofia_4375) zara_6505.disabled = true
	}
	async function laura_7413() {
		if (!amber_3435 || hans_9276) {
			leon_5298('gg-chat-auth-status', 'Meld je aan met je chataccount om Counting te spelen.', true)
			return
		}
		quinn_4889()
		bram_4000()
		const jasmine_9716 = document.getElementById(stijn_7273)
		jasmine_9716.dataset.theme = tessa_5797
		jasmine_9716.classList.add('open')
		document.body.style.overflow = 'hidden'
		await quinn_5277()
		if (!sara_6780) sara_6780 = setInterval(quinn_5277, 4000)
		document.getElementById('stefan_2697').focus()
	}
	function katie_3744() {
		if (sara_6780) clearInterval(sara_6780)
		sara_6780 = null
		document.getElementById(stijn_7273)?.classList.remove('open')
		const laura_4187 = document.getElementById(quinn_1360)?.classList.contains('open')
		const maya_3659 = document.getElementById(alex_2901)?.classList.contains('open')
		const seppe_6331 = document.getElementById(aaron_1045)?.classList.contains('open')
		const lotte_4959 = document.getElementById('pieter_4006')?.classList.contains('gp-open')
		if (!laura_4187 && !maya_3659 && !seppe_6331) document.body.style.overflow = lotte_4959 ? 'hidden' : ''
	}
	function alex_3083(sam_7376, lotte_5045 = '') {
		if (!sam_7376 || !Number.isSafeInteger(Number(sam_7376.current_number)) || Number(sam_7376.current_number) < 0) {
			throw new Error('De Counting-status van de server is ongeldig.')
		}
		const ruben_9614 = Number(sam_7376.current_number)
		document.getElementById('hans_6100').textContent = String(ruben_9614)
		const zoe_2066 = document.getElementById('lars_4859')
		zoe_2066.classList.remove('error')
		const aaron_7561 = typeof sam_7376.last_actor_nickname === 'string' ? sam_7376.last_actor_nickname : ''
		const robin_1495 = lotte_5045 || sam_7376.last_action
		if (robin_1495 === 'counted') {
			zoe_2066.textContent = `${aaron_7561} zei ${ruben_9614} goed. Volgende cijfer: ${ruben_9614 + 1}.`
		} else if (robin_1495 === 'wrong') {
			zoe_2066.textContent = `${aaron_7561} zei het verkeerde cijfer. De teller is teruggezet naar 0; begin opnieuw bij 1.`
		} else if (robin_1495 === 'repeat') {
			zoe_2066.textContent = `${aaron_7561} ging twee keer na elkaar. De teller is teruggezet naar 0; begin opnieuw bij 1.`
		} else {
			zoe_2066.textContent = `Volgende cijfer: ${ruben_9614 + 1}.`
		}
	}
	function ines_5443(jasmine_5679, dylan_3601 = 'gg-counting-messages', jelle_9755 = 'Nog geen berichten. Typ een bericht of begin met 1.', vera_7850 = true) {
		const emma_2558 = document.getElementById(dylan_3601)
		const sofia_2432 = emma_2558.scrollHeight - emma_2558.scrollTop - emma_2558.clientHeight < 40
		emma_2558.replaceChildren()
		if (!Array.isArray(jasmine_5679) || jasmine_5679.length === 0) {
			const fleur_3643 = document.createElement('div')
			fleur_3643.className = 'gg-chat-empty'
			fleur_3643.textContent = jelle_9755
			emma_2558.appendChild(fleur_3643)
			return
		}
		jasmine_5679.forEach(bas_8660 => {
			const eli_3603 = document.createElement('div')
			eli_3603.className = 'gg-chat-msg-row'
			const jelle_2534 = document.createElement('article')
			jelle_2534.className = 'gg-chat-msg'
			const finn_3938 = document.createElement('div')
			finn_3938.className = 'gg-chat-msg-body'
			const zoe_3898 = document.createElement('div')
			zoe_3898.className = 'gg-chat-msg-head'
			const yara_6619 = document.createElement('button')
			yara_6619.type = 'button'
			yara_6619.className = 'gg-chat-msg-name gg-chat-profile-trigger'
			yara_6619.textContent = bas_8660.nickname || 'Gebruiker'
			seppe_1789(yara_6619, bas_8660)
			yara_6619.addEventListener('click', () => zoe_8576(bas_8660))
			const tim_4460 = document.createElement('time')
			tim_4460.className = 'gg-chat-time'
			const bas_7793 = new Date(bas_8660.created_at)
			if (!Number.isNaN(bas_7793.getTime())) {
				tim_4460.dateTime = bas_7793.toISOString()
				tim_4460.textContent = new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(bas_7793)
			}
			zoe_3898.append(yara_6619, tim_4460)
			if (sofia_7792 && typeof bas_8660.id === 'string') {
				const hans_5911 = document.createElement('span')
				hans_5911.className = 'gg-chat-message-actions'
				const noah_4974 = document.createElement('button')
				noah_4974.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-delete'
				noah_4974.type = 'button'
				noah_4974.title = 'Bericht verwijderen'
				noah_4974.setAttribute('aria-label', 'Bericht verwijderen')
				noah_4974.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5zm-4 6h14l-1 12H6zm4 2v8h1v-8zm5 0v8h1v-8z"/></svg>'
				noah_4974.addEventListener('click', () => rick_8170(bas_8660, dylan_3601, noah_4974))
				hans_5911.appendChild(noah_4974)
				zoe_3898.appendChild(hans_5911)
			}
			const ines_2898 = document.createElement('p')
			ines_2898.className = 'gg-chat-content'
			wout_3915(ines_2898, bas_8660.content || '')
			finn_3938.append(zoe_3898, ines_2898)
			const ben_7231 = (Array.isArray(bas_8660.reactions) ? bas_8660.reactions : []).filter(
				fleur_9698 => fleur_9698.emoji === '✅' && Number(fleur_9698.count) > 0
			)
			if (ben_7231.length) {
				const milo_4421 = document.createElement('div')
				milo_4421.className = 'gg-counting-reactions'
				ben_7231.forEach(lisa_7633 => {
					const yara_5582 = document.createElement('span')
					yara_5582.className = 'gg-counting-reaction'
					yara_5582.textContent = `✅ ${lisa_7633.count}`
					yara_5582.setAttribute('aria-label', `${lisa_7633.count} vinkje-reactie${Number(lisa_7633.count) === 1 ? '' : 's'}`)
					milo_4421.appendChild(yara_5582)
				})
				finn_3938.appendChild(milo_4421)
			}
			jelle_2534.appendChild(finn_3938)
			const lotte_9989 = document.createElement('button')
			lotte_9989.type = 'button'
			lotte_9989.className = 'gg-chat-avatar-trigger'
			lotte_9989.setAttribute('aria-label', `Bekijk profiel van ${bas_8660.nickname || 'Gebruiker'}`)
			lotte_9989.appendChild(yvonne_1478(bas_8660))
			lotte_9989.addEventListener('click', () => zoe_8576(bas_8660))
			jelle_2534.prepend(lotte_9989)
			const stefan_8555 = document.createElement('div')
			stefan_8555.className = 'gg-chat-message-controls'
			if (vera_7850) stefan_8555.appendChild(tim_2164(bas_8660))
			eli_3603.append(jelle_2534, stefan_8555)
			emma_2558.appendChild(eli_3603)
		})
		if (sofia_2432) emma_2558.scrollTop = emma_2558.scrollHeight
	}
	async function rick_8170(maya_4155, yannick_8687, ines_8339) {
		if (!sofia_7792 || !maya_4155?.id || !confirm('Dit bericht verwijderen?')) return
		ines_8339.disabled = true
		const lars_3177 =
			yannick_8687 === 'gg-counting-messages'
				? 'gg-counting-status'
				: yannick_8687 === 'gg-guess-number-messages'
					? 'gg-guess-number-status'
					: 'gg-word-snake-status'
		try {
			await lars_6061('delete', {
				messageId: maya_4155.id
			})
		} catch (lotte_9193) {
			leon_5298(lars_3177, `Bericht verwijderen mislukt: ${lotte_9193.message}`, true)
			ines_8339.disabled = false
			return
		}
		try {
			const zara_1919 =
				yannick_8687 === 'gg-counting-messages'
					? await lars_6061('list', {
							room: robin_3271
						})
					: yannick_8687 === 'gg-guess-number-messages'
						? await lars_6061('guess-number-messages')
						: await lars_6061('word-snake-messages')
			ines_5443(zara_1919, yannick_8687)
			leon_5298(lars_3177, 'Bericht verwijderd.')
		} catch (amber_4398) {
			leon_5298(lars_3177, `Bericht verwijderd, maar vernieuwen is mislukt: ${amber_4398.message}`, true)
		}
	}
	async function quinn_5277() {
		if (maya_2250 || !document.getElementById(stijn_7273)?.classList.contains('open')) return
		maya_2250 = true
		try {
			const [tessa_1874, wout_5398] = await Promise.all([
				lars_6061('counting-state'),
				lars_6061('list', {
					room: robin_3271
				})
			])
			alex_3083(tessa_1874)
			ines_5443(wout_5398)
		} catch (lotte_4623) {
			leon_5298('gg-counting-status', `Counting laden mislukt: ${lotte_4623.message}`, true)
		} finally {
			maya_2250 = false
		}
	}
	async function seppe_3871(mila_4363) {
		mila_4363.preventDefault()
		if (!amber_3435 || hans_9276 || jelle_5257) return
		const sara_8296 = document.getElementById('stefan_2697')
		const noah_6664 = sara_8296.value.trim()
		if (!noah_6664 || noah_6664.length > 1000) return
		jelle_5257 = true
		const lisa_2844 = document.getElementById('zoe_9241')
		lisa_2844.disabled = true
		try {
			if (/^\d+$/.test(noah_6664)) {
				const emma_5232 = Number(noah_6664)
				if (!Number.isSafeInteger(emma_5232) || emma_5232 < 1) {
					throw new Error('Een telgetal moet een positief heel getal zijn.')
				}
				const robin_6232 = await lars_6061('counting-submit', {
					number: emma_5232
				})
				alex_3083(robin_6232, robin_6232.result)
			} else {
				await lars_6061('send', {
					nickname: aaron_9556,
					room: robin_3271,
					content: noah_6664
				})
			}
			sara_8296.value = ''
			await quinn_5277()
		} catch (nina_6457) {
			leon_5298('gg-counting-status', `Versturen mislukt: ${nina_6457.message}`, true)
		} finally {
			jelle_5257 = false
			lisa_2844.disabled = false
			sara_8296.focus()
		}
	}
	async function eli_4354() {
		if (!amber_3435 || hans_9276) {
			leon_5298('gg-chat-auth-status', 'Meld je aan met je chataccount om Raad het getal te spelen.', true)
			return
		}
		katie_3744()
		bram_4000()
		const jasmine_7204 = document.getElementById(alex_2901)
		jasmine_7204.dataset.theme = tessa_5797
		jasmine_7204.classList.add('open')
		document.body.style.overflow = 'hidden'
		await lucas_2668()
		if (!lisa_2545) lisa_2545 = setInterval(lucas_2668, 4000)
		document.getElementById('ward_7114').focus()
	}
	function quinn_4889() {
		if (lisa_2545) clearInterval(lisa_2545)
		lisa_2545 = null
		document.getElementById(alex_2901)?.classList.remove('open')
		const lisa_8311 = document.getElementById(quinn_1360)?.classList.contains('open')
		const sara_5227 = document.getElementById(stijn_7273)?.classList.contains('open')
		const lucas_9771 = document.getElementById(aaron_1045)?.classList.contains('open')
		const finn_3192 = document.getElementById('pieter_4006')?.classList.contains('gp-open')
		if (!lisa_8311 && !sara_5227 && !lucas_9771) document.body.style.overflow = finn_3192 ? 'hidden' : ''
	}
	function jules_8461(mila_8645, max_9243 = '') {
		if (
			!mila_8645 ||
			!Number.isSafeInteger(Number(mila_8645.round_number)) ||
			Number(mila_8645.round_number) < 1 ||
			!Number.isSafeInteger(Number(mila_8645.guess_count)) ||
			Number(mila_8645.guess_count) < 0
		) {
			throw new Error('De spelstatus van de server is ongeldig.')
		}
		document.getElementById('koen_3909').textContent = String(mila_8645.round_number)
		const eli_6414 = document.getElementById('eva_4124')
		eli_6414.classList.remove('error')
		const olivia_7829 = typeof mila_8645.last_actor_nickname === 'string' ? mila_8645.last_actor_nickname : ''
		const zara_8994 = max_9243 || mila_8645.last_action
		if (zara_8994 === 'higher') {
			eli_6414.textContent = `${olivia_7829} gokte ${mila_8645.last_guess}: te laag. Raad hoger! Ronde ${mila_8645.round_number} · ${mila_8645.guess_count} pogingen.`
		} else if (zara_8994 === 'lower') {
			eli_6414.textContent = `${olivia_7829} gokte ${mila_8645.last_guess}: te hoog. Raad lager! Ronde ${mila_8645.round_number} · ${mila_8645.guess_count} pogingen.`
		} else if (zara_8994 === 'correct') {
			eli_6414.textContent = `${olivia_7829} raadde ${mila_8645.last_guess} goed! Nieuwe ronde ${mila_8645.round_number} is gestart.`
		} else {
			eli_6414.textContent = `Ronde ${mila_8645.round_number}: raad het getal van 1 tot 100. Pogingen: ${mila_8645.guess_count}.`
		}
	}
	async function lucas_2668() {
		if (alex_3418 || !document.getElementById(alex_2901)?.classList.contains('open')) return
		alex_3418 = true
		try {
			const [olivia_8705, hans_2821] = await Promise.all([lars_6061('guess-number-state'), lars_6061('guess-number-messages')])
			jules_8461(olivia_8705)
			ines_5443(hans_2821, 'gg-guess-number-messages', 'Nog geen gokken. Raad een getal van 1 tot 100!')
		} catch (wout_5519) {
			leon_5298('gg-guess-number-status', `Raad het getal laden mislukt: ${wout_5519.message}`, true)
		} finally {
			alex_3418 = false
		}
	}
	async function jasmine_7002(wout_6654) {
		wout_6654.preventDefault()
		if (!amber_3435 || hans_9276 || sofia_8617) return
		const ines_9950 = document.getElementById('ward_7114')
		const vera_5238 = Number(ines_9950.value)
		if (!Number.isSafeInteger(vera_5238) || vera_5238 < 1 || vera_5238 > 100) {
			leon_5298('gg-guess-number-status', 'Vul een heel getal van 1 tot 100 in.', true)
			return
		}
		sofia_8617 = true
		const kevin_3441 = document.getElementById('roos_1725')
		kevin_3441.disabled = true
		try {
			const stefan_3978 = await lars_6061('guess-number-submit', {
				number: vera_5238
			})
			jules_8461(stefan_3978, stefan_3978.result)
			ines_9950.value = ''
			await lucas_2668()
		} catch (milo_2172) {
			leon_5298('gg-guess-number-status', `Gokken mislukt: ${milo_2172.message}`, true)
		} finally {
			sofia_8617 = false
			kevin_3441.disabled = false
			ines_9950.focus()
		}
	}
	async function tim_8098() {
		if (!amber_3435 || hans_9276) {
			leon_5298('gg-chat-auth-status', 'Meld je aan met je chataccount om Woordenslang te spelen.', true)
			return
		}
		katie_3744()
		quinn_4889()
		const milo_1700 = document.getElementById(aaron_1045)
		milo_1700.dataset.theme = tessa_5797
		milo_1700.classList.add('open')
		document.body.style.overflow = 'hidden'
		await robin_1472()
		if (!amber_7400) amber_7400 = setInterval(robin_1472, 4000)
		document.getElementById('alex_5866').focus()
	}
	function bram_4000() {
		if (amber_7400) clearInterval(amber_7400)
		amber_7400 = null
		document.getElementById(aaron_1045)?.classList.remove('open')
		const zara_2547 = document.getElementById(quinn_1360)?.classList.contains('open')
		const xander_5971 = document.getElementById(stijn_7273)?.classList.contains('open')
		const dylan_5618 = document.getElementById(alex_2901)?.classList.contains('open')
		const victor_1565 = document.getElementById('pieter_4006')?.classList.contains('gp-open')
		if (!zara_2547 && !xander_5971 && !dylan_5618) document.body.style.overflow = victor_1565 ? 'hidden' : ''
	}
	function niels_7044(leon_7057, emma_2819 = '') {
		if (
			!leon_7057 ||
			!Number.isSafeInteger(Number(leon_7057.round_number)) ||
			Number(leon_7057.round_number) < 1 ||
			!Number.isSafeInteger(Number(leon_7057.word_count)) ||
			Number(leon_7057.word_count) < 0
		) {
			throw new Error('De Woordenslang-status van de server is ongeldig.')
		}
		document.getElementById('katie_6445').textContent = String(leon_7057.word_count)
		const zoe_6390 = document.getElementById('eli_7161')
		zoe_6390.classList.remove('error')
		const stijn_1167 = typeof leon_7057.last_actor_nickname === 'string' ? leon_7057.last_actor_nickname : ''
		const jasmine_7895 = emma_2819 || leon_7057.last_action
		if (jasmine_7895 === 'accepted') {
			const noah_4371 = leon_7057.last_word ? leon_7057.last_word.slice(-1) : ''
			zoe_6390.textContent = `${stijn_1167} speelde “${leon_7057.last_word}”. ${leon_7057.word_count} woorden in ronde ${leon_7057.round_number}. ${noah_4371 ? `Volgende woord begint met ${noah_4371}.` : ''}`
		} else if (jasmine_7895 === 'wrong_letter') {
			zoe_6390.textContent = `${stijn_1167} gebruikte niet de juiste beginletter. De ketting is opnieuw gestart.`
		} else if (jasmine_7895 === 'repeat') {
			zoe_6390.textContent = `${stijn_1167} herhaalde een woord. De ketting is opnieuw gestart.`
		} else if (jasmine_7895 === 'same_player') {
			zoe_6390.textContent = `${stijn_1167} speelde twee keer na elkaar. De ketting is opnieuw gestart.`
		} else {
			zoe_6390.textContent = leon_7057.last_word
				? `Ronde ${leon_7057.round_number} · ${leon_7057.word_count} woorden. Begin met ${leon_7057.last_word.slice(-1)}.`
				: `Ronde ${leon_7057.round_number}. Begin de woordketting met een woord.`
		}
	}
	async function robin_1472() {
		if (daan_4889 || !document.getElementById(aaron_1045)?.classList.contains('open')) return
		daan_4889 = true
		try {
			const [seppe_7840, quinn_5211] = await Promise.all([lars_6061('word-snake-state'), lars_6061('word-snake-messages')])
			niels_7044(seppe_7840)
			ines_5443(quinn_5211, 'gg-word-snake-messages', 'Nog geen woorden. Begin samen de woordketting!', false)
		} catch (vera_2625) {
			leon_5298('gg-word-snake-status', `Woordenslang laden mislukt: ${vera_2625.message}`, true)
		} finally {
			daan_4889 = false
		}
	}
	async function sam_4682(thomas_3846) {
		thomas_3846.preventDefault()
		if (!amber_3435 || hans_9276 || max_8042) return
		const koen_4503 = document.getElementById('alex_5866')
		const leon_9128 = koen_4503.value.trim()
		if (!leon_9128 || leon_9128.length > 24) {
			leon_5298('gg-word-snake-status', 'Vul een woord van maximaal 24 letters in.', true)
			return
		}
		max_8042 = true
		const bram_8663 = document.getElementById('tessa_9996')
		bram_8663.disabled = true
		try {
			const anouk_1074 = await lars_6061('word-snake-submit', {
				word: leon_9128
			})
			niels_7044(anouk_1074, anouk_1074.result)
			koen_4503.value = ''
			await robin_1472()
		} catch (leon_8058) {
			leon_5298('gg-word-snake-status', `Woord versturen mislukt: ${leon_8058.message}`, true)
		} finally {
			max_8042 = false
			bram_8663.disabled = false
			koen_4503.focus()
		}
	}
	async function ward_9873() {
		const roos_3421 = await sara_2321(zara_8193)
		aaron_9556 = lotte_8067
		const sofia_1413 = document.getElementById('casper_6868')
		if (sofia_1413) sofia_1413.value = aaron_9556
		zara_8604()
		victor_7007 = alex_6223.some(kevin_6135 => kevin_6135.room_id === roos_3421?.room) ? roos_3421.room : luna_3064
		document.getElementById('tessa_2621').value = victor_7007
	}
	async function vera_6729() {
		try {
			const luna_8999 = await sara_2321(zara_8193)
			ben_3047 = /^#[0-9a-f]{6}$/i.test(luna_8999?.accent || '') ? luna_8999.accent : ''
			tim_5842 = luna_8999?.showSendButton !== false
			quinn_2109 = luna_8999?.hideRulesForMe === true && luna_8999.hideRulesForMeUserId === amber_3435
			const zoe_6046 = document.getElementById('bram_2673')
			if (zoe_6046) zoe_6046.checked = quinn_2109
			zoe_5958()
		} catch (rick_1720) {
			leon_5298('gg-chat-auth-status', `Chatinstellingen laden mislukt: ${rick_1720.message}`, true)
		}
	}
	async function ruben_8743() {
		const ward_3921 = document.getElementById('jelle_7801')
		const emma_4396 = document.getElementById('lotte_9701')
		if (!sofia_7792) {
			ward_3921.hidden = true
			emma_4396.checked = false
			isa_9531 = false
			return
		}
		ward_3921.hidden = false
		try {
			isa_9531 = (await lars_6061('badge-visibility')) === true
			emma_4396.checked = isa_9531
		} catch (jasmine_5023) {
			leon_5298('gg-chat-auth-status', `Badge-instelling laden mislukt: ${jasmine_5023.message}`, true)
		}
	}
	async function vera_7826(eli_4472) {
		const anouk_9763 = eli_4472.currentTarget
		const laura_8668 = vera_4051
		anouk_9763.disabled = true
		try {
			await lars_6061('set-verified-badge', {
				enabled: anouk_9763.checked
			})
			vera_4051 = anouk_9763.checked
			max_5028()
			if (lisa_7644) await zara_2653()
			leon_5298('gg-chat-status', vera_4051 ? 'Je verified-badge wordt getoond in plaats van je rolbadge.' : 'Je rolbadge wordt weer getoond.')
		} catch (kevin_5685) {
			anouk_9763.checked = laura_8668
			leon_5298('gg-chat-status', `Badge-instelling opslaan mislukt: ${kevin_5685.message}`, true)
		} finally {
			anouk_9763.disabled = !lotte_7612
		}
	}
	function max_5028() {
		const xander_6256 = document.getElementById('thomas_7207')
		const amber_3853 = document.getElementById('bas_6656')
		if (!xander_6256 || !amber_3853) return
		const zoe_7162 = katie_6922.some(lisa_2394 => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lisa_2394.value))
		xander_6256.hidden = vera_4051 || (katie_6922.length < 2 && !zoe_7162)
		amber_3853.replaceChildren()
		katie_6922.forEach(noah_2617 => {
			const tessa_4188 = document.createElement('option')
			tessa_4188.value = noah_2617.value
			tessa_4188.textContent = noah_2617.label
			amber_3853.appendChild(tessa_4188)
		})
		if (leon_9673 && katie_6922.some(bas_2454 => bas_2454.value === leon_9673)) {
			amber_3853.value = leon_9673
		}
	}
	async function tim_3752(pieter_8195) {
		const roos_9978 = pieter_8195.currentTarget
		const emma_1193 = leon_9673
		const casper_7187 = roos_9978.value
		try {
			await lars_6061('set-badge-role', {
				role: casper_7187
			})
			leon_9673 = casper_7187
			leon_5298('gg-chat-status', 'Je zichtbare rolbadge is bijgewerkt.')
			if (lisa_7644) await zara_2653()
		} catch (yvonne_4596) {
			roos_9978.value = emma_1193
			leon_5298('gg-chat-status', `Badge wijzigen mislukt: ${yvonne_4596.message}`, true)
		}
	}
	async function roos_5321(alex_4711) {
		const eli_7427 = alex_4711.currentTarget
		if (!noah_7770) {
			eli_7427.checked = false
			return
		}
		const eva_2097 = isa_9531
		isa_9531 = eli_7427.checked
		try {
			await lars_6061('set-badge-visibility', {
				hidden: isa_9531
			})
			leon_5298('gg-chat-status', isa_9531 ? 'Je rolbadge is nu voor iedereen verborgen.' : 'Je rolbadge is nu weer zichtbaar.')
			if (lisa_7644) await zara_2653()
		} catch (lotte_3568) {
			isa_9531 = eva_2097
			eli_7427.checked = eva_2097
			leon_5298('gg-chat-status', lotte_3568.message, true)
		}
	}
	async function ward_6872(anouk_3753 = 'chat') {
		try {
			const anouk_1620 = await lars_6061('status')
			daan_8995(anouk_1620)
			await vera_6729()
			await ruben_8743()
			if (!anouk_1620.signedIn || anouk_1620.isBanned) {
				finn_3624()
				if (['logs', 'bans', 'owner-themes', 'owner-icons'].includes(anouk_3753)) {
					leon_5298(
						'gg-chat-auth-status',
						anouk_1620.isBanned
							? 'Dit account heeft geen toegang tot de chat.'
							: anouk_3753 === 'logs'
								? 'Log in met een moderator- of adminaccount om het logboek te openen.'
								: anouk_3753 === 'bans'
									? 'Log in met een moderator- of adminaccount om gebande accounts te beheren.'
									: 'Log in met een owneraccount om deze beheertools te openen.',
						true
					)
				}
				return
			}
			if (anouk_3753 === 'chat' && !lotte_8067) {
				max_3963()
				return
			}
			try {
				await yara_4859()
			} catch (jules_9431) {
				leon_5298('gg-chat-auth-status', `Emoji's laden mislukt: ${jules_9431.message}`, true)
			}
			if (anouk_3753 === 'chat' && !eli_6031 && !xander_6429 && !hans_9276 && !noah_8440() && !(quinn_2109 && (lotte_7612 || jasmine_6748))) {
				ben_2791()
				return
			}
			try {
				await sara_4324()
			} catch (victor_2272) {
				maarten_7042 = []
				leon_5298('gg-chat-status', `Mentionopties laden mislukt: ${victor_2272.message}`, true)
			}
			await sam_1871(anouk_3753 === 'chat')
			if (!olivia_1320) {
				olivia_1320 = setInterval(() => sam_1871(), 30000)
			}
			if (anouk_3753 === 'word-alerts') {
				if (!sofia_7792) {
					leon_5298('gg-chat-auth-status', 'Alleen moderators, admins en de owner kunnen woordfiltermeldingen bekijken.', true)
					return
				}
				await yara_5407()
				return
			}
			if (anouk_3753 === 'blocked-words') {
				if (!maya_9602) {
					leon_5298('gg-chat-auth-status', 'Je hebt geen rechten om geblokkeerde woorden te beheren.', true)
					return
				}
				document.getElementById('casper_2502').hidden = true
				document.getElementById('jasmine_4186').hidden = true
				document.getElementById('aaron_8088').hidden = true
				document.getElementById('milo_4840').hidden = true
				document.getElementById('isa_8858').hidden = true
				document.getElementById('maarten_7116').hidden = false
				await quinn_1267()
				await hans_3258()
				return
			}
			if (anouk_3753 === 'logs') {
				if (!maya_1410) {
					leon_5298('gg-chat-auth-status', 'Alleen moderators en admins kunnen het logboek bekijken.', true)
					return
				}
				document.getElementById('mila_5442').hidden = false
				await maarten_8079()
				return
			}
			if (anouk_3753 === 'bans') {
				if (!olivia_3722) {
					leon_5298('gg-chat-auth-status', 'Je hebt geen rechten om gebande accounts te beheren.', true)
					return
				}
				document.getElementById('luna_7806').hidden = false
				await lucas_1946()
				return
			}
			if (anouk_3753 === 'owner-themes') {
				if (!lotte_7612) {
					leon_5298('gg-chat-auth-status', 'Alleen owners kunnen de thema-bibliotheek beheren.', true)
					return
				}
				await lars_2325(true)
				return
			}
			if (anouk_3753 === 'owner-icons') {
				if (!thomas_7787) {
					leon_5298('gg-chat-auth-status', 'Je hebt geen rechten om community-iconen te beheren.', true)
					return
				}
				await ward_9873()
				await rick_7809()
				const lucas_3176 = document.getElementById('jasmine_4186')
				lucas_3176.querySelector('.gg-chat-admin-actions').hidden = true
				lucas_3176.querySelector('#laura_3021 strong').textContent = 'Community-iconen toevoegen'
				document.getElementById('lotte_3844').textContent = 'Icoon toevoegen'
				lucas_3176.querySelectorAll('.gg-chat-admin-section').forEach(stijn_5212 => {
					stijn_5212.hidden = stijn_5212.id !== 'gg-chat-custom-emoji-tools'
				})
				document.getElementById('amber_3807').hidden = true
				document.getElementById('casper_9726').textContent = 'Beheer afbeeldingen in de community-iconenbibliotheek.'
				return
			}
			if (anouk_3753 === 'owner-settings') {
				if (!lotte_7612 && !sara_8031 && !mila_6470 && !katie_1597 && !willem_1343 && !thomas_7787) {
					leon_5298('gg-chat-auth-status', 'Je hebt geen rechten om chatbeheer te openen.', true)
					return
				}
				await ward_9873()
				document.getElementById('laura_3021').hidden = !lotte_7612
				await rick_7809()
				return
			}
			if (anouk_3753 === 'owner-mutes') {
				if (!sofia_7792) {
					leon_5298('gg-chat-auth-status', 'Je mag gedempte gebruikers niet beheren.', true)
					return
				}
				document.getElementById('casper_2502').hidden = true
				document.getElementById('jasmine_4186').hidden = true
				document.getElementById('aaron_8088').hidden = false
				await milo_2163()
				return
			}
			await ward_9873()
			const lars_3805 = document.getElementById('casper_6868')
			lars_3805.value = lotte_8067
			await lisa_7819()
		} catch (willem_6630) {
			finn_3624()
			try {
				daan_8995({
					signedIn: false
				})
			} catch (zoe_3871) {
				console.error('Chatstatus herstellen mislukt:', zoe_3871)
			}
			leon_5298('gg-chat-auth-status', willem_6630.message, true)
		}
	}
	async function robin_7130(luna_8099) {
		const jasmine_8264 = luna_8099 === 'google' ? 'Google' : luna_8099 === 'github' ? 'GitHub' : luna_8099 === 'discord' ? 'Discord' : ''
		if (!jasmine_8264) {
			leon_5298('gg-chat-auth-status', 'Deze aanmeldmethode wordt niet ondersteund.', true)
			return
		}
		const aaron_3929 = [...document.querySelectorAll('[data-auth-provider]')]
		aaron_3929.forEach(sara_7864 => {
			sara_7864.disabled = true
		})
		leon_5298('gg-chat-auth-status', `${jasmine_8264}-aanmelding openen…`)
		try {
			const alex_9838 = await lars_6061('oauth-login', {
				provider: luna_8099
			})
			daan_8995(alex_9838)
			leon_5298('gg-chat-auth-status', '')
			if (alex_9838.isBanned) return
			await yara_4859()
			await ward_9873()
			finn_3624()
			await ward_6872(stefan_8811)
		} catch (bas_2659) {
			leon_5298('gg-chat-auth-status', bas_2659.message, true)
		} finally {
			aaron_3929.forEach(vera_2421 => {
				vera_2421.disabled = false
			})
		}
	}
	async function niels_5909() {
		daan_8995({
			signedIn: false
		})
		try {
			await lars_6061('logout')
			leon_5298('gg-chat-auth-status', 'Je bent uitgelogd.')
		} catch (lucas_1328) {
			leon_5298('gg-chat-auth-status', lucas_1328.message, true)
		}
	}
	async function lisa_7819() {
		koen_4086()
		katie_3744()
		quinn_4889()
		bram_4000()
		lisa_7644 = false
		lotte_4220 = false
		wout_1887()
		document.getElementById('jasmine_9265').disabled = true
		victor_7007 = document.getElementById('tessa_2621').value
		document.getElementById('tessa_2621').value = victor_7007
		const rick_7437 = document.getElementById('casper_6868').value.trim()
		if (!lotte_8067) {
			leon_5298('gg-chat-status', 'Open Mijn profiel en kies Profiel aanpassen om eerst je chatnaam in te stellen.', true)
			return
		}
		if (!rick_7437 || rick_7437.length > 24) {
			leon_5298('gg-chat-status', 'Vul een naam in van maximaal 24 tekens.', true)
			return
		}
		try {
			await lars_6061('validate-nickname', {
				nickname: rick_7437
			})
			casper_5143 = false
			leon_3504()
		} catch (mila_1103) {
			if (mila_1103.message.includes('chatnaam bevat een geblokkeerd woord')) {
				casper_5143 = true
				robin_3892()
			}
			leon_5298('gg-chat-status', mila_1103.message, true)
			return
		}
		aaron_9556 = rick_7437
		leon_5298('gg-chat-status', `Verbinden met ${anouk_1646(victor_7007)}…`)
		try {
			await tessa_5649({
				room: victor_7007
			})
			lisa_7644 = true
			wout_1887()
			await zara_2653()
			ben_8909()
			if (!lars_3080) lars_3080 = setInterval(zara_2653, 4000)
			max_6923()
		} catch (wout_6784) {
			leon_5298('gg-chat-status', wout_6784.message, true)
		} finally {
			wout_1887()
		}
	}
	async function zara_2653() {
		if (!lisa_7644 || quinn_4640 || document.querySelector('#finn_4045 .gg-chat-edit-form')) return
		const ines_7184 = victor_7007
		quinn_4640 = true
		try {
			if (Date.now() - tessa_7216 >= 60000) {
				try {
					await yara_4859()
				} catch (kevin_1818) {
					leon_5298('gg-chat-auth-status', `Emoji's vernieuwen mislukt: ${kevin_1818.message}`, true)
				}
			}
			const [zara_5108, fleur_4450] = await Promise.all([
				lars_6061('list', {
					room: ines_7184
				}),
				lars_6061('pinned-list', {
					room: ines_7184
				})
			])
			if (ines_7184 !== victor_7007 || !lisa_7644) return
			quinn_7518(fleur_4450)
			zara_6362(zara_5108)
			lotte_4220 = true
			leon_5298(
				'gg-chat-status',
				xander_6429
					? `Je bent tijdelijk gedempt${eli_2359 ? `: ${eli_2359}` : ''}. Je kunt berichten lezen maar niet versturen.`
					: `Verbonden met ${anouk_1646(ines_7184)}.`
			)
			document.getElementById('jasmine_9265').disabled = xander_6429
		} catch (stijn_5744) {
			lotte_4220 = false
			katie_3744()
			quinn_4889()
			bram_4000()
			if (ines_7184 === victor_7007) leon_5298('gg-chat-status', stijn_5744.message, true)
			document.getElementById('jasmine_9265').disabled = true
		} finally {
			quinn_4640 = false
		}
	}
	function robin_3892() {
		if (katie_1306) return
		katie_1306 = setInterval(robin_6386, 5000)
	}
	function leon_3504() {
		if (katie_1306) clearInterval(katie_1306)
		katie_1306 = null
	}
	async function robin_6386() {
		const emma_2176 = document.getElementById(quinn_1360)?.classList.contains('open')
		const olivia_9347 = rick_4515?.classList.contains('open')
		if (!casper_5143 || (!olivia_9347 && !emma_2176)) {
			leon_3504()
			return
		}
		try {
			const aaron_5486 = await lars_6061('own-name')
			if (typeof aaron_5486?.nickname !== 'string' || !aaron_5486.nickname || aaron_5486.nickname === lotte_8067) return
			lotte_8067 = aaron_5486.nickname
			aaron_9556 = aaron_5486.nickname
			document.getElementById('casper_6868').value = aaron_5486.nickname
			zara_8604()
			const olivia_2600 = rick_4515?.querySelector('#gg-chat-profile-name-input')
			if (olivia_2600) olivia_2600.value = aaron_5486.nickname
			casper_5143 = false
			leon_3504()
			const xander_8589 = rick_4515?.querySelector('.gg-chat-profile-message')
			if (xander_8589) xander_8589.textContent = `Een moderator heeft je naam goedgekeurd: ${aaron_5486.nickname}.`
			leon_5298('gg-chat-status', `Een moderator heeft je chatnaam goedgekeurd: ${aaron_5486.nickname}.`)
			if (lisa_7644) await lisa_7819()
		} catch (kevin_7932) {
			leon_5298('gg-chat-status', `Naamgoedkeuring controleren mislukt: ${kevin_7932.message}`, true)
		}
	}
	function sofia_6402(yara_6531) {
		const lotte_4030 = document.createElement('div')
		lotte_4030.className = 'gg-chat-msg-row gg-chat-blocked-msg'
		const victor_1814 = document.createElement('article')
		victor_1814.className = 'gg-chat-msg'
		const amber_3840 = document.createElement('div')
		amber_3840.className = 'gg-chat-msg-head'
		const lars_3140 = document.createElement('strong')
		lars_3140.className = 'gg-chat-msg-name'
		lars_3140.textContent = yara_6531.nickname || 'Gebruiker'
		const fleur_7752 = document.createElement('span')
		fleur_7752.className = 'gg-chat-blocked-tag'
		fleur_7752.textContent = 'Geblokkeerd · alleen voor mods'
		const noah_9109 = document.createElement('time')
		noah_9109.className = 'gg-chat-time'
		const jules_8660 = new Date(yara_6531.created_at)
		if (!Number.isNaN(jules_8660.getTime())) {
			noah_9109.dateTime = jules_8660.toISOString()
			noah_9109.textContent = new Intl.DateTimeFormat('nl-BE', {
				dateStyle: 'short',
				timeStyle: 'short'
			}).format(jules_8660)
		}
		amber_3840.append(lars_3140, fleur_7752, noah_9109)
		const mila_3514 = document.createElement('div')
		mila_3514.className = 'gg-chat-msg-body'
		const vera_1021 = document.createElement('p')
		vera_1021.className = 'gg-chat-content'
		vera_1021.textContent = yara_6531.content || ''
		const milo_9535 = document.createElement('button')
		milo_9535.type = 'button'
		milo_9535.className = 'gg-chat-allow-blocked'
		milo_9535.textContent = '[allow message]'
		milo_9535.addEventListener('click', async () => {
			milo_9535.disabled = true
			milo_9535.textContent = 'Bezig…'
			try {
				await lars_6061('allow-blocked-message', {
					attemptId: yara_6531.attempt_id
				})
				const stefan_3896 = await lars_6061('list', {
					room: victor_7007
				})
				zara_6362(stefan_3896)
			} catch (willem_5496) {
				milo_9535.disabled = false
				milo_9535.textContent = '[allow message]'
				leon_5298('gg-chat-status', willem_5496.message, true)
			}
		})
		const casper_9277 = document.createElement('div')
		casper_9277.className = 'gg-chat-blocked-line'
		casper_9277.append(vera_1021, milo_9535)
		if (yara_6531.matched_word && maya_9602) {
			const lisa_7967 = document.createElement('button')
			lisa_7967.type = 'button'
			lisa_7967.className = 'gg-chat-allow-blocked'
			lisa_7967.textContent = '[woord toelaten]'
			lisa_7967.title = `Haal ‘${yara_6531.matched_word}’ uit het chatfilter`
			lisa_7967.addEventListener('click', async () => {
				lisa_7967.disabled = true
				lisa_7967.textContent = 'Bezig…'
				try {
					await lars_6061('owner-remove-blocked-word', {
						word: yara_6531.matched_word
					})
					lisa_7967.textContent = `‘${yara_6531.matched_word}’ toegelaten`
				} catch (lotte_9197) {
					lisa_7967.disabled = false
					lisa_7967.textContent = '[woord toelaten]'
					leon_5298('gg-chat-status', lotte_9197.message, true)
				}
			})
			casper_9277.append(lisa_7967)
		}
		mila_3514.appendChild(casper_9277)
		victor_1814.append(amber_3840, mila_3514)
		lotte_4030.appendChild(victor_1814)
		return lotte_4030
	}
	function zara_6362(tessa_7748) {
		const luna_8201 = document.getElementById('finn_4045')
		const sara_8902 = luna_8201.scrollHeight - luna_8201.scrollTop - luna_8201.clientHeight < 40
		niels_6282 = Array.isArray(tessa_7748) ? tessa_7748 : []
		const isa_5577 = document.getElementById('zoe_6116').value.trim().toLocaleLowerCase()
		const hans_7394 = isa_5577
			? niels_6282.filter(dylan_5203 => `${dylan_5203.nickname || ''} ${dylan_5203.content || ''}`.toLocaleLowerCase().includes(isa_5577))
			: niels_6282
		document.getElementById('luna_3990').textContent = isa_5577 ? `${hans_7394.length} van ${niels_6282.length} berichten` : `${niels_6282.length} berichten`
		luna_8201.replaceChildren()
		if (!hans_7394.length) {
			const lars_2786 = document.createElement('div')
			lars_2786.className = 'gg-chat-empty'
			lars_2786.textContent = isa_5577 ? 'Geen berichten gevonden.' : 'Nog geen berichten.'
			luna_8201.appendChild(lars_2786)
			anouk_5405()
			return
		}
		hans_7394.forEach(ben_7043 => {
			if (ben_7043.blocked_pending) {
				luna_8201.appendChild(sofia_6402(ben_7043))
				return
			}
			const amber_7285 = document.createElement('div')
			amber_7285.className = 'gg-chat-msg-row'
			const stijn_5341 = document.createElement('article')
			stijn_5341.className = 'gg-chat-msg'
			stijn_5341.classList.toggle('gg-chat-msg-pending', Boolean(ben_7043.pending_local))
			stijn_5341.classList.toggle('gg-chat-msg-pinned', Boolean(ben_7043.pinned_at))
			const thomas_3140 = document.createElement('div')
			thomas_3140.className = 'gg-chat-msg-head'
			const hans_7053 = document.createElement('div')
			hans_7053.className = 'gg-chat-msg-body'
			const stijn_7531 = document.createElement('button')
			stijn_7531.type = 'button'
			stijn_7531.className = 'gg-chat-msg-name gg-chat-profile-trigger'
			stijn_7531.textContent = ben_7043.nickname || 'Gebruiker'
			seppe_1789(stijn_7531, ben_7043)
			stijn_7531.addEventListener('click', () => zoe_8576(ben_7043))
			thomas_3140.appendChild(stijn_7531)
			if (ben_7043.is_verified_badge) {
				const jules_4418 = document.createElement('span')
				jules_4418.className = 'gg-chat-verified'
				jules_4418.textContent = '✓'
				jules_4418.setAttribute('role', 'img')
				jules_4418.setAttribute('aria-label', 'Geverifieerd account')
				jules_4418.title = 'Geverifieerd account'
				thomas_3140.appendChild(jules_4418)
			} else if (!ben_7043.is_verified_badge && !ben_7043.is_badge_hidden && ben_7043.badge_label) {
				const zara_3897 = document.createElement('span')
				zara_3897.className = 'gg-chat-role'
				quinn_9510(zara_3897, ben_7043)
				thomas_3140.appendChild(zara_3897)
			} else if (!ben_7043.is_verified_badge && !ben_7043.is_badge_hidden && ben_7043.is_owner) {
				const ben_6540 = document.createElement('span')
				ben_6540.className = 'gg-chat-role gg-chat-role-owner'
				ben_6540.textContent = 'OWNER'
				thomas_3140.appendChild(ben_6540)
			} else if (!ben_7043.is_verified_badge && !ben_7043.is_badge_hidden && ben_7043.is_admin) {
				const wout_8922 = document.createElement('span')
				wout_8922.className = 'gg-chat-admin'
				wout_8922.textContent = 'ADMIN'
				thomas_3140.appendChild(wout_8922)
			} else if (!ben_7043.is_verified_badge && !ben_7043.is_badge_hidden && ben_7043.is_moderator) {
				const victor_3360 = document.createElement('span')
				victor_3360.className = 'gg-chat-role gg-chat-role-moderator'
				victor_3360.textContent = 'MOD'
				thomas_3140.appendChild(victor_3360)
			}
			const sam_4462 = document.createElement('time')
			sam_4462.className = 'gg-chat-time'
			const kevin_6633 = new Date(ben_7043.created_at)
			if (!Number.isNaN(kevin_6633.getTime())) {
				sam_4462.dateTime = kevin_6633.toISOString()
				sam_4462.textContent = new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(kevin_6633)
			}
			thomas_3140.appendChild(sam_4462)
			const pieter_8565 = document.createElement('p')
			pieter_8565.className = 'gg-chat-content'
			wout_3915(pieter_8565, ben_7043.content || '')
			if (ben_7043.edited_at) {
				const xander_1099 = document.createElement('span')
				xander_1099.className = 'gg-chat-edited'
				xander_1099.textContent = ' (bewerkt)'
				xander_1099.title = `Bewerkt op ${new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(new Date(ben_7043.edited_at))}`
				pieter_8565.appendChild(xander_1099)
			}
			if (ben_7043.reply_to_message_id && ben_7043.reply_to_content) {
				const willem_9428 = document.createElement('blockquote')
				willem_9428.className = 'gg-chat-reply-quote'
				const nina_9529 = document.createElement('strong')
				nina_9529.textContent = ben_7043.reply_to_nickname || 'Gebruiker'
				const victor_4583 = document.createElement('span')
				victor_4583.textContent = ben_7043.reply_to_content
				willem_9428.append(nina_9529, victor_4583)
				hans_7053.appendChild(willem_9428)
			}
			const olivia_1478 = document.createElement('div')
			olivia_1478.className = 'gg-chat-reaction-list'
			const emma_7786 = document.createElement('button')
			emma_7786.type = 'button'
			emma_7786.className = 'gg-chat-icon-action'
			emma_7786.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5 3.5 9.5 8 14"/><path d="M4 9.5h6a6 6 0 0 1 6 6"/></svg>'
			emma_7786.title = 'Antwoorden'
			emma_7786.setAttribute('aria-label', `Antwoorden op ${ben_7043.nickname || 'dit bericht'}`)
			emma_7786.addEventListener('click', () => {
				sara_7670(ben_7043)
				document.getElementById('mila_4029').focus()
			})
			const luna_2426 = tim_2164(ben_7043)
			const aaron_6010 = Array.isArray(ben_7043.reactions) ? ben_7043.reactions : []
			aaron_6010.forEach(maarten_1694 => {
				if (!finn_6272.has(maarten_1694.emoji) || !Number.isInteger(Number(maarten_1694.count))) return
				const ben_1557 = document.createElement('button')
				ben_1557.type = 'button'
				ben_1557.className = 'gg-chat-reaction'
				ben_1557.setAttribute('aria-pressed', String(maarten_1694.reacted_by_me === true))
				ben_1557.setAttribute('aria-label', `${maarten_1694.emoji}, ${maarten_1694.count} reacties`)
				ben_1557.title = `${maarten_1694.count} ${Number(maarten_1694.count) === 1 ? 'reactie' : 'reacties'} · klik om jouw reactie te wisselen`
				const lisa_6529 = document.createElement('span')
				lisa_6529.className = 'gg-chat-reaction-emoji'
				lisa_6529.textContent = maarten_1694.emoji
				const victor_7730 = document.createElement('span')
				victor_7730.className = 'gg-chat-reaction-count'
				victor_7730.textContent = String(maarten_1694.count)
				ben_1557.append(lisa_6529, victor_7730)
				ben_1557.addEventListener('click', () => maarten_4237(ben_7043, maarten_1694.emoji))
				olivia_1478.appendChild(ben_1557)
			})
			const fleur_1089 = document.createElement('button')
			fleur_1089.type = 'button'
			fleur_1089.className = 'gg-chat-icon-action'
			fleur_1089.innerHTML =
				'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M7 12s1.1 1.5 3 1.5 3-1.5 3-1.5"/><path d="M7.2 8h.1m5.4 0h.1"/></svg>'
			fleur_1089.title = 'Emoji-reactie toevoegen'
			fleur_1089.setAttribute('aria-label', 'Emoji-reactie toevoegen')
			fleur_1089.setAttribute('aria-expanded', 'false')
			const noah_6877 = document.createElement('span')
			noah_6877.className = 'gg-chat-reaction-picker'
			noah_6877.setAttribute('role', 'group')
			noah_6877.setAttribute('aria-label', 'Kies een emoji-reactie')
			noah_6877.hidden = true
			noah_6877.addEventListener('keydown', jules_2544 => {
				if (jules_2544.key !== 'Escape') return
				noah_6877.hidden = true
				fleur_1089.setAttribute('aria-expanded', 'false')
				fleur_1089.focus()
			})
			fleur_1089.addEventListener('click', () => {
				const maya_5227 = noah_6877.hidden
				document.querySelectorAll('.gg-chat-reaction-picker').forEach(eli_2259 => {
					if (eli_2259 !== noah_6877) {
						eli_2259.hidden = true
						eli_2259.replaceChildren()
					}
				})
				document.querySelectorAll(".gg-chat-icon-action[aria-expanded='true']").forEach(milo_4583 => {
					if (milo_4583 !== fleur_1089) milo_4583.setAttribute('aria-expanded', 'false')
				})
				if (maya_5227 && !noah_6877.childElementCount) {
					noah_6877.appendChild(
						wout_3770(ruben_9328 => {
							noah_6877.hidden = true
							fleur_1089.setAttribute('aria-expanded', 'false')
							noah_6877.replaceChildren()
							maarten_4237(ben_7043, ruben_9328)
						})
					)
				}
				if (!maya_5227) noah_6877.replaceChildren()
				noah_6877.hidden = !noah_6877.hidden
				fleur_1089.setAttribute('aria-expanded', String(!noah_6877.hidden))
			})
			hans_7053.append(pieter_8565)
			if (olivia_1478.childElementCount) hans_7053.appendChild(olivia_1478)
			let lotte_3890 = null
			if ((sofia_7792 && ben_7043.user_id && ben_7043.user_id !== amber_3435) || (ben_7043.user_id && ben_7043.user_id === amber_3435)) {
				lotte_3890 = document.createElement('span')
				lotte_3890.className = 'gg-chat-message-actions'
				if (ben_7043.user_id === amber_3435) {
					const ben_6604 = document.createElement('button')
					ben_6604.className = 'gg-chat-mod gg-chat-mod-icon'
					ben_6604.type = 'button'
					ben_6604.title = 'Bericht bewerken'
					ben_6604.setAttribute('aria-label', 'Bericht bewerken')
					ben_6604.innerHTML =
						'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L19.8 7.7l-3.5-3.5zM14.8 5.7l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
					ben_6604.addEventListener('click', () => nina_1387(ben_7043, hans_7053))
					lotte_3890.appendChild(ben_6604)
				}
				if (sofia_7792 && ben_7043.user_id !== amber_3435) {
					const victor_1491 = document.createElement('button')
					victor_1491.className = 'gg-chat-mod gg-chat-mod-icon'
					victor_1491.type = 'button'
					victor_1491.title = 'Dempen'
					victor_1491.setAttribute('aria-label', 'Dempen')
					victor_1491.innerHTML =
						'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m5.2 7.1 5-5 6.7 6.7-5 5zM3.8 8.5l1.4-1.4 8.1 8.1-1.4 1.4zM2 20.6l6.3-6.3 2.1 2.1-6.3 6.3zM1 23h11v-2H1z"/></svg>'
					victor_1491.addEventListener('click', () => vera_6814('mute', ben_7043))
					lotte_3890.appendChild(victor_1491)
					if (olivia_3722) {
						const pieter_9624 = document.createElement('button')
						pieter_9624.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-ban'
						pieter_9624.type = 'button'
						pieter_9624.title = 'Bannen'
						pieter_9624.setAttribute('aria-label', 'Bannen')
						pieter_9624.innerHTML =
							'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
						pieter_9624.addEventListener('click', () => vera_6814('ban', ben_7043))
						lotte_3890.appendChild(pieter_9624)
					}
				}
			}
			if (sofia_7792) {
				lotte_3890 = lotte_3890 || document.createElement('span')
				lotte_3890.className = 'gg-chat-message-actions'
				const yannick_8611 = document.createElement('button')
				yannick_8611.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-delete'
				yannick_8611.type = 'button'
				yannick_8611.title = 'Bericht verwijderen'
				yannick_8611.setAttribute('aria-label', 'Bericht verwijderen')
				yannick_8611.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5zm-4 6h14l-1 12H6zm4 2v8h1v-8zm5 0v8h1v-8z"/></svg>'
				yannick_8611.addEventListener('click', () => vera_6814('delete', ben_7043))
				lotte_3890.appendChild(yannick_8611)
			}
			if (tessa_1709) {
				lotte_3890 = lotte_3890 || document.createElement('span')
				lotte_3890.className = 'gg-chat-message-actions'
				const maarten_3498 = document.createElement('button')
				maarten_3498.className = 'gg-chat-mod gg-chat-mod-icon'
				maarten_3498.type = 'button'
				maarten_3498.title = ben_7043.pinned_at ? 'Bericht losmaken' : 'Bericht vastmaken'
				maarten_3498.setAttribute('aria-label', maarten_3498.title)
				maarten_3498.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 3 6 0 1 6 3 2v2H5v-2l3-2zM12 13v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
				maarten_3498.addEventListener('click', () => victor_8063(ben_7043, !ben_7043.pinned_at))
				lotte_3890.appendChild(maarten_3498)
			}
			const lisa_4375 = yvonne_1478(ben_7043)
			const casper_5384 = document.createElement('button')
			casper_5384.type = 'button'
			casper_5384.className = 'gg-chat-avatar-trigger'
			casper_5384.setAttribute('aria-label', `Bekijk profiel van ${ben_7043.nickname || 'Gebruiker'}`)
			casper_5384.appendChild(lisa_4375)
			casper_5384.addEventListener('click', () => zoe_8576(ben_7043))
			stijn_5341.appendChild(casper_5384)
			hans_7053.prepend(thomas_3140)
			stijn_5341.appendChild(hans_7053)
			const sara_2992 = document.createElement('div')
			sara_2992.className = 'gg-chat-message-controls'
			if (lotte_3890) sara_2992.appendChild(lotte_3890)
			sara_2992.append(emma_7786, luna_2426, fleur_1089, noah_6877)
			amber_7285.append(stijn_5341, sara_2992)
			luna_8201.appendChild(amber_7285)
		})
		if (sara_8902) luna_8201.scrollTop = luna_8201.scrollHeight
		anouk_5405()
	}
	function anouk_5405() {
		const maarten_5364 = document.getElementById('finn_4045')
		const dylan_3264 = document.getElementById('stefan_1262')
		if (!maarten_5364 || !dylan_3264) return
		dylan_3264.hidden = maarten_5364.scrollHeight - maarten_5364.scrollTop - maarten_5364.clientHeight < 40
	}
	function jelle_5685(bram_7194) {
		const alex_8642 = bram_7194.slice(1).match(/.{2}/g)
		if (!alex_8642 || alex_8642.length !== 3) return '#202938'
		const maarten_9980 = alex_8642
			.map(roos_4977 => parseInt(roos_4977, 16) / 255)
			.map(mila_1078 => (mila_1078 <= 0.04045 ? mila_1078 / 12.92 : ((mila_1078 + 0.055) / 1.055) ** 2.4))
			.reduce((amber_3700, robin_9378, ben_6526) => amber_3700 + robin_9378 * [0.2126, 0.7152, 0.0722][ben_6526], 0)
		return maarten_9980 > 0.179 ? '#202938' : '#fff'
	}
	function quinn_9510(jules_3620, katie_3927, pieter_9242 = false) {
		const tim_3770 = katie_3927?.permissions && typeof katie_3927.permissions === 'object' ? katie_3927.permissions : {}
		let jules_3233 = String(katie_3927?.badge_emoji || tim_3770.badge_emoji || '').trim()
		let maarten_4585 = String(katie_3927?.badge_label || katie_3927?.name || 'Rol').trim()
		const sam_1239 = /^:yalsify_([0-9a-f-]{36}):\s*/i.exec(maarten_4585)
		if (!jules_3233 && sam_1239) jules_3233 = sam_1239[1].toLowerCase()
		if (sam_1239) maarten_4585 = maarten_4585.slice(sam_1239[0].length)
		jules_3620.replaceChildren()
		jules_3620.classList.remove('gg-chat-emoji-only-badge')
		const willem_9853 = leon_1759.find(jasmine_1384 => jasmine_1384.emoji_id === jules_3233)
		if (willem_9853) {
			if (!pieter_9242) jules_3620.classList.add('gg-chat-emoji-only-badge')
			const lotte_9509 = document.createElement('img')
			lotte_9509.src = willem_9853.image_url
			lotte_9509.alt = ''
			lotte_9509.className = 'gg-chat-role-badge-emoji'
			jules_3620.appendChild(lotte_9509)
			if (pieter_9242) {
				jules_3620.style.display = 'inline-flex'
				jules_3620.style.alignItems = 'center'
				jules_3620.style.gap = '5px'
				jules_3620.appendChild(document.createTextNode(maarten_4585))
			}
		} else if (jules_3233 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(jules_3233)) {
			if (!pieter_9242) jules_3620.classList.add('gg-chat-emoji-only-badge')
			jules_3620.appendChild(document.createTextNode(pieter_9242 ? `${jules_3233} ${maarten_4585}` : jules_3233))
		} else {
			jules_3620.appendChild(document.createTextNode(maarten_4585))
		}
		const jelle_2082 = /^#[0-9a-f]{6}$/i.test(katie_3927?.badge_color || '') ? katie_3927.badge_color : '#ff520e'
		jules_3620.style.removeProperty('background')
		jules_3620.style.removeProperty('background-color')
		jules_3620.style.removeProperty('background-image')
		jules_3620.style.removeProperty('color')
		jules_3620.style.backgroundColor = jelle_2082
		jules_3620.style.color = jelle_5685(jelle_2082)
	}
	function seppe_1789(lisa_8306, roos_6733) {
		if (!roos_6733?.badge_label || roos_6733.is_badge_hidden || roos_6733.is_verified_badge) return
		const sofia_7221 = /^#[0-9a-f]{6}$/i.test(roos_6733.badge_color || '') ? roos_6733.badge_color : '#ff520e'
		const thomas_5491 = /^#[0-9a-f]{6}$/i.test(roos_6733.badge_color_2 || '') ? roos_6733.badge_color_2 : '#ec4899'
		const anouk_9938 = roos_6733.badge_effect || 'solid'
		if (anouk_9938 === 'gradient' || anouk_9938 === 'rainbow') {
			lisa_8306.style.setProperty('--role-c1', sofia_7221)
			lisa_8306.style.setProperty('--role-c2', thomas_5491)
			lisa_8306.classList.add(anouk_9938 === 'gradient' ? 'gg-chat-name-effect-gradient' : 'gg-chat-name-effect-rainbow')
		} else {
			lisa_8306.style.color = sofia_7221
		}
	}
	function maarten_2170(koen_1064, eva_3994) {
		const xander_6944 = document.getElementById(koen_1064)
		const jules_3855 = document.getElementById(eva_3994)
		if (!xander_6944 || !jules_3855) return
		xander_6944.replaceChildren()
		const victor_8619 = [
			{
				emoji_id: '',
				name: 'Geen emoji',
				image_url: ''
			},
			...leon_1759
		]
		victor_8619.forEach(tessa_5065 => {
			const sofia_8182 = document.createElement('button')
			sofia_8182.type = 'button'
			sofia_8182.className = 'gg-chat-role-emoji-choice'
			sofia_8182.setAttribute('aria-pressed', String(jules_3855.value === tessa_5065.emoji_id))
			sofia_8182.setAttribute('aria-label', tessa_5065.name)
			sofia_8182.title = tessa_5065.name
			if (tessa_5065.emoji_id) {
				const max_4857 = document.createElement('img')
				max_4857.src = tessa_5065.image_url
				max_4857.alt = ''
				sofia_8182.appendChild(max_4857)
			} else {
				sofia_8182.textContent = 'Geen'
			}
			sofia_8182.addEventListener('click', () => {
				jules_3855.value = tessa_5065.emoji_id
				maarten_2170(koen_1064, eva_3994)
			})
			xander_6944.appendChild(sofia_8182)
		})
		if (!leon_1759.length) {
			const daan_5314 = document.createElement('span')
			daan_5314.className = 'gg-chat-owner-status'
			daan_5314.textContent = "Upload eerst een emoji via ‘Eigen emoji's toevoegen’."
			xander_6944.appendChild(daan_5314)
		}
	}
	function pieter_1972() {
		maarten_2170('gg-chat-role-emoji-picker', 'gg-chat-role-emoji')
		maarten_2170('gg-chat-owner-role-emoji-picker', 'gg-chat-owner-role-emoji')
	}
	function nina_1387(ward_1426, tim_3592) {
		if (tim_3592.querySelector('.gg-chat-edit-form')) return
		const yannick_9177 = document.createElement('form')
		yannick_9177.className = 'gg-chat-edit-form'
		const emma_4113 = document.createElement('textarea')
		emma_4113.className = 'gg-chat-edit-input'
		emma_4113.maxLength = 1000
		emma_4113.required = true
		emma_4113.value = ward_1426.content || ''
		emma_4113.setAttribute('aria-label', 'Bericht bewerken')
		const nina_3744 = document.createElement('div')
		nina_3744.className = 'gg-chat-edit-actions'
		const ben_7888 = document.createElement('button')
		ben_7888.type = 'submit'
		ben_7888.className = 'gg-chat-mod'
		ben_7888.textContent = 'Opslaan'
		const wout_5147 = document.createElement('button')
		wout_5147.type = 'button'
		wout_5147.className = 'gg-chat-mod'
		wout_5147.textContent = 'Annuleren'
		wout_5147.addEventListener('click', () => {
			yannick_9177.remove()
			zara_2653()
		})
		nina_3744.append(ben_7888, wout_5147)
		yannick_9177.append(emma_4113, nina_3744)
		tim_3592.appendChild(yannick_9177)
		emma_4113.focus()
		emma_4113.addEventListener('input', () => emma_4113.setCustomValidity(''))
		yannick_9177.addEventListener('submit', async hans_7186 => {
			hans_7186.preventDefault()
			const rick_7319 = emma_4113.value.trim()
			if (!rick_7319 || rick_7319.length > 1000) {
				emma_4113.setCustomValidity('Een bericht moet 1 tot 1000 tekens lang zijn.')
				emma_4113.reportValidity()
				return
			}
			ben_7888.disabled = true
			wout_5147.disabled = true
			try {
				await lars_6061('edit', {
					messageId: ward_1426.id,
					content: rick_7319
				})
				yannick_9177.remove()
			} catch (vera_5428) {
				leon_5298('gg-chat-status', `Bericht bewerken mislukt: ${vera_5428.message}`, true)
				ben_7888.disabled = false
				wout_5147.disabled = false
				return
			}
			try {
				const sara_5826 = await lars_6061('list', {
					room: victor_7007
				})
				zara_6362(sara_5826)
				if (maya_1410) await maarten_8079()
				leon_5298('gg-chat-status', 'Bericht bewerkt.')
			} catch (noah_2395) {
				leon_5298('gg-chat-status', `Bericht is bewerkt, maar vernieuwen is mislukt: ${noah_2395.message}`, true)
			}
		})
	}
	function quinn_7518(victor_7787) {
		const sam_7232 = document.getElementById('luna_5235')
		if (!sam_7232) return
		sam_7232.replaceChildren()
		if (!Array.isArray(victor_7787) || !victor_7787.length) {
			sam_7232.hidden = true
			return
		}
		sam_7232.hidden = false
		victor_7787.forEach(yannick_1143 => {
			const yvonne_6181 = document.createElement('div')
			yvonne_6181.className = 'gg-chat-pinned-item'
			const pieter_1317 = document.createElement('strong')
			pieter_1317.textContent = `${yannick_1143.nickname || 'Gebruiker'}:`
			const niels_7228 = document.createElement('span')
			niels_7228.className = 'gg-chat-pinned-content'
			niels_7228.textContent = yannick_1143.content || ''
			niels_7228.title = yannick_1143.content || ''
			yvonne_6181.append(pieter_1317, niels_7228)
			if (tessa_1709) {
				const yara_8042 = document.createElement('button')
				yara_8042.type = 'button'
				yara_8042.className = 'gg-chat-pinned-remove'
				yara_8042.textContent = 'Losmaken'
				yara_8042.setAttribute('aria-label', `Maak bericht van ${yannick_1143.nickname || 'gebruiker'} los`)
				yara_8042.addEventListener('click', () =>
					victor_8063(
						{
							id: yannick_1143.id
						},
						false
					)
				)
				yvonne_6181.appendChild(yara_8042)
			}
			sam_7232.appendChild(yvonne_6181)
		})
	}
	async function victor_8063(victor_6571, casper_3387) {
		if (!tessa_1709 || !victor_6571?.id || !lisa_7644 || !lotte_4220) return
		try {
			await lars_6061('pin-message', {
				room: victor_7007,
				messageId: victor_6571.id,
				pinned: casper_3387
			})
			await zara_2653()
			leon_5298('gg-chat-status', casper_3387 ? 'Bericht vastgemaakt.' : 'Bericht losgemaakt.')
		} catch (olivia_6885) {
			leon_5298('gg-chat-status', `Bericht vastmaken mislukt: ${olivia_6885.message}`, true)
		}
	}
	function sara_7670(ines_6562) {
		laura_1879 = ines_6562 && typeof ines_6562.id === 'string' ? ines_6562 : null
		const koen_3763 = document.getElementById('alex_2947')
		const eva_9003 = document.getElementById('bram_7528')
		if (!koen_3763 || !eva_9003) return
		koen_3763.hidden = !laura_1879
		eva_9003.textContent = laura_1879 ? `Antwoord aan ${laura_1879.nickname || 'Gebruiker'}: ${laura_1879.content || ''}` : ''
	}
	async function maarten_4237(noah_4573, robin_9589) {
		if (!lisa_7644 || !lotte_4220 || !noah_4573?.id || !finn_6272.has(robin_9589)) return
		try {
			await lars_6061('react', {
				messageId: noah_4573.id,
				emoji: robin_9589,
				room: victor_7007
			})
			await zara_2653()
		} catch (robin_7500) {
			leon_5298('gg-chat-status', `Reactie opslaan mislukt: ${robin_7500.message}`, true)
		}
	}
	async function willem_4251(isa_7513, stefan_9747) {
		if (stefan_9747.disabled) return
		if (!isa_7513?.id) {
			leon_5298('gg-chat-status', 'Dit bericht kon niet worden bepaald.', true)
			return
		}
		if (!amber_3435) {
			leon_5298('gg-chat-status', 'Meld je aan om een chatbericht te melden.', true)
			return
		}
		stefan_9747.disabled = true
		stefan_9747.closest('.gg-chat-msg-row')?.querySelector('.gg-chat-report-status')?.remove()
		try {
			const casper_2005 = await lars_6061('report-message', {
				messageId: isa_7513.id
			})
			stefan_9747.title = casper_2005 ? 'Gemeld bij de moderators' : 'Dit bericht is al gemeld'
			stefan_9747.setAttribute('aria-label', stefan_9747.title)
			const laura_8456 = casper_2005 ? 'Melding verstuurd naar de moderators.' : 'Je hebt dit bericht al gemeld.'
			olivia_5406(stefan_9747, laura_8456)
			leon_5298('gg-chat-status', laura_8456)
		} catch (seppe_8857) {
			stefan_9747.disabled = false
			olivia_5406(stefan_9747, `Bericht melden mislukt: ${seppe_8857.message}`, true)
			leon_5298('gg-chat-status', `Bericht melden mislukt: ${seppe_8857.message}`, true)
		}
	}
	function olivia_5406(yannick_7490, hans_7543, stijn_1406 = false) {
		const milo_1748 = yannick_7490.closest('.gg-chat-msg-row')?.querySelector('.gg-chat-msg-body')
		if (!milo_1748) return
		const luna_9496 = document.createElement('span')
		luna_9496.className = `gg-chat-report-status${stijn_1406 ? ' error' : ''}`
		luna_9496.setAttribute('role', stijn_1406 ? 'alert' : 'status')
		luna_9496.textContent = hans_7543
		milo_1748.appendChild(luna_9496)
	}
	function tim_2164(eva_9686) {
		const isa_9112 = document.createElement('button')
		isa_9112.type = 'button'
		isa_9112.className = 'gg-chat-icon-action gg-chat-report-action'
		isa_9112.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 17V3"/><path d="M4 4h10l-2 3 2 3H4"/></svg>'
		isa_9112.title = 'Bericht melden'
		isa_9112.setAttribute('aria-label', `Meld het bericht van ${eva_9686.nickname || 'deze gebruiker'}`)
		isa_9112.addEventListener('click', () => willem_4251(eva_9686, isa_9112))
		return isa_9112
	}
	function yvonne_1478(zara_2676) {
		const jules_9308 = zara_2676.nickname || 'Gebruiker'
		if (zara_2676.avatar_url) {
			const yara_5250 = document.createElement('img')
			yara_5250.className = 'gg-chat-avatar'
			yara_5250.src = zara_2676.avatar_url
			yara_5250.alt = ''
			yara_5250.loading = 'lazy'
			yara_5250.addEventListener(
				'error',
				() => {
					const olivia_2058 = document.createElement('span')
					olivia_2058.className = 'gg-chat-avatar gg-chat-avatar-fallback'
					olivia_2058.textContent = ben_4200(jules_9308)
					tim_4411(olivia_2058, jules_9308)
					yara_5250.replaceWith(olivia_2058)
				},
				{
					once: true
				}
			)
			return yara_5250
		}
		const milo_1206 = document.createElement('span')
		milo_1206.className = 'gg-chat-avatar gg-chat-avatar-fallback'
		milo_1206.textContent = ben_4200(jules_9308)
		tim_4411(milo_1206, jules_9308)
		milo_1206.setAttribute('aria-label', `Initialen ${milo_1206.textContent}`)
		return milo_1206
	}
	function lisa_8970() {
		const tim_9917 = document.getElementById('robin_8341')
		if (tim_9917) {
			tim_9917.hidden = true
			tim_9917.replaceChildren()
		}
	}
	function maarten_1996(dylan_4645) {
		const anouk_8858 = document.getElementById('robin_8341')
		if (!anouk_8858) return
		const rick_8463 = [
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
		const nina_8100 = document.createElement('div')
		nina_8100.className = 'gg-chat-command-help-head'
		const casper_1052 = document.createElement('strong')
		casper_1052.textContent = 'Botcommando’s'
		const lisa_3242 = document.createElement('button')
		lisa_3242.type = 'button'
		lisa_3242.dataset.commandHelpClose = 'true'
		lisa_3242.setAttribute('aria-label', 'Commando-overzicht sluiten')
		lisa_3242.textContent = '×'
		nina_8100.append(casper_1052, lisa_3242)
		const anouk_2298 = document.createElement('p')
		anouk_2298.className = 'gg-chat-command-help-note'
		anouk_2298.textContent = `Klik op een commando om het in te vullen. Gebruik prefix ${dylan_4645}. Alleen staff kan commando’s uitvoeren; ${dylan_4645}ban en ${dylan_4645}unban zijn voor admins en de owner.`
		anouk_8858.replaceChildren(nina_8100)
		rick_8463.forEach(sofia_1174 => {
			const maarten_8412 = document.createElement('section')
			maarten_8412.className = 'gg-chat-command-help-group'
			const yvonne_3757 = document.createElement('h3')
			yvonne_3757.textContent = sofia_1174.title
			const bram_5382 = document.createElement('div')
			bram_5382.className = 'gg-chat-command-help-list'
			sofia_1174.commands.forEach(sara_4413 => {
				const ines_9834 = document.createElement('button')
				ines_9834.type = 'button'
				ines_9834.className = 'gg-chat-command-help-item'
				ines_9834.dataset.commandExample = `${dylan_4645}${sara_4413.name}${sara_4413.usage ? ' ' : ''}`
				const tim_4261 = document.createElement('code')
				tim_4261.textContent = `${dylan_4645}${sara_4413.name}${sara_4413.usage ? ` ${sara_4413.usage}` : ''}`
				const sofia_8755 = document.createElement('span')
				sofia_8755.textContent = sara_4413.description
				ines_9834.append(tim_4261, sofia_8755)
				bram_5382.appendChild(ines_9834)
			})
			maarten_8412.append(yvonne_3757, bram_5382)
			anouk_8858.appendChild(maarten_8412)
		})
		anouk_8858.appendChild(anouk_2298)
		anouk_8858.hidden = false
	}
	let sara_7149 = 0
	function victor_3467(noah_2364, anouk_7771, anouk_7013) {
		const maya_7191 = document.getElementById(quinn_1360)
		if (!maya_7191) return
		maya_7191.querySelector('.gg-chat-word-popup')?.remove()
		sara_7149 = Date.now() + 3000
		const wout_4247 = document.createElement('div')
		wout_4247.className = 'gg-chat-word-popup'
		wout_4247.innerHTML = `<div class="gg-chat-word-popup-card" role="alertdialog" aria-live="assertive"><svg viewBox="0 0 256 256" aria-hidden="true">${vera_1192}</svg><h3></h3><p>Je kan over <span class="gg-chat-word-popup-secs">3</span> s weer chatten.</p><div class="gg-chat-word-popup-count">3</div></div>`
		const eva_7187 = wout_4247.querySelector('h3')
		if (noah_2364) {
			eva_7187.append('Je woord ')
			const kevin_1572 = document.createElement('b')
			kevin_1572.textContent = noah_2364
			eva_7187.append(kevin_1572, ' is geblokkeerd.')
		} else {
			eva_7187.textContent = 'Je bericht bevat een geblokkeerd woord.'
		}
		const sam_4079 = Boolean(anouk_7771) && (lotte_7612 || jasmine_6748 || maya_1410)
		let jules_3903 = null
		if (sam_4079) {
			jules_3903 = document.createElement('div')
			jules_3903.className = 'gg-chat-word-popup-actions'
			const lars_3677 = document.createElement('button')
			lars_3677.type = 'button'
			lars_3677.textContent = 'Bericht toch versturen'
			const milo_7671 = document.createElement('button')
			milo_7671.type = 'button'
			milo_7671.className = 'secondary'
			milo_7671.textContent = 'Sluiten'
			jules_3903.append(lars_3677, milo_7671)
			wout_4247.querySelector('.gg-chat-word-popup-card').appendChild(jules_3903)
			const isa_7939 = () => {
				sara_7149 = 0
				wout_4247.remove()
				const ines_8786 = document.getElementById('mila_4029')
				const lisa_5770 = document.getElementById('jasmine_9265')
				if (ines_8786) {
					ines_8786.disabled = false
					ines_8786.focus()
				}
				if (lisa_5770) lisa_5770.disabled = !lotte_4220 || xander_6429
			}
			milo_7671.addEventListener('click', isa_7939)
			lars_3677.addEventListener('click', async () => {
				lars_3677.disabled = true
				lars_3677.textContent = 'Bezig…'
				try {
					const noah_5453 = await lars_6061('list', {
						room: anouk_7013
					})
					const katie_8630 =
						(Array.isArray(noah_5453) ? noah_5453 : []).find(
							dylan_5533 =>
								dylan_5533.attempt_id && (!dylan_5533.user_id || dylan_5533.user_id === amber_3435) && (dylan_5533.content || '').trim() === anouk_7771
						) || (Array.isArray(noah_5453) ? noah_5453 : []).find(stefan_1582 => stefan_1582.attempt_id && stefan_1582.user_id === amber_3435)
					if (!katie_8630) throw new Error('Het geblokkeerde bericht werd niet gevonden.')
					await lars_6061('allow-blocked-message', {
						attemptId: katie_8630.attempt_id
					})
					const finn_6505 = await lars_6061('list', {
						room: anouk_7013
					})
					if (anouk_7013 === victor_7007) zara_6362(finn_6505)
					const stefan_8533 = document.getElementById('mila_4029')
					if (stefan_8533 && stefan_8533.value.trim() === anouk_7771) stefan_8533.value = ''
					leon_5298('gg-chat-status', `Verbonden met ${anouk_1646(anouk_7013)}.`)
					isa_7939()
				} catch (pieter_8486) {
					lars_3677.disabled = false
					lars_3677.textContent = 'Bericht toch versturen'
					leon_5298('gg-chat-status', pieter_8486.message, true)
				}
			})
		}
		maya_7191.appendChild(wout_4247)
		const laura_9505 = document.getElementById('jasmine_9265')
		const dylan_1342 = document.getElementById('mila_4029')
		if (laura_9505) laura_9505.disabled = true
		if (dylan_1342) dylan_1342.disabled = true
		const zoe_4605 = () => {
			const finn_8286 = Math.max(0, Math.ceil((sara_7149 - Date.now()) / 1000))
			wout_4247.querySelector('.gg-chat-word-popup-secs').textContent = finn_8286
			wout_4247.querySelector('.gg-chat-word-popup-count').textContent = finn_8286
			if (finn_8286 > 0) return setTimeout(zoe_4605, 200)
			if (sam_4079) {
				wout_4247.querySelector('.gg-chat-word-popup-count').textContent = '0'
				if (dylan_1342) dylan_1342.disabled = false
				if (laura_9505) laura_9505.disabled = !lotte_4220 || xander_6429
				return
			}
			wout_4247.remove()
			if (dylan_1342) {
				dylan_1342.disabled = false
				dylan_1342.focus()
			}
			if (laura_9505) laura_9505.disabled = !lotte_4220 || xander_6429
		}
		zoe_4605()
	}
	async function milo_9299() {
		if (!lisa_7644 || !lotte_4220 || quinn_4640 || xander_6429 || Date.now() < sara_7149) return
		const rick_5455 = document.getElementById('mila_4029')
		const olivia_5977 = rick_5455.value.trim()
		if (!olivia_5977) return
		const mila_3299 = victor_7007
		const tessa_2321 = olivia_5977.startsWith('/') || olivia_5977.startsWith('!') ? olivia_5977[0] : ''
		if (tessa_2321 && maya_1410) {
			const ruben_2029 = olivia_5977.slice(1).split(/\s+/)
			const tim_5054 = (ruben_2029[0] || '').toLowerCase()
			const fleur_5601 = ruben_2029.slice(1).join(' ')
			if (tim_5054 === 'help') {
				maarten_1996(tessa_2321)
				leon_5298('gg-chat-status', 'Commando-overzicht geopend.')
				rick_5455.value = ''
				return
			}
			quinn_4640 = true
			document.getElementById('jasmine_9265').disabled = true
			leon_5298('gg-chat-status', `Commando ${tessa_2321}${tim_5054} wordt uitgevoerd…`)
			try {
				const ines_6858 = await lars_6061('bot-command', {
					room: mila_3299,
					command: tim_5054,
					args: fleur_5601
				})
				rick_5455.value = ''
				leon_5298('gg-chat-status', ines_6858?.message || `Commando ${tessa_2321}${tim_5054} uitgevoerd.`)
				const lucas_4442 = await lars_6061('list', {
					room: mila_3299
				})
				if (mila_3299 === victor_7007) zara_6362(lucas_4442)
			} catch (finn_5157) {
				leon_5298('gg-chat-status', finn_5157.message, true)
			} finally {
				quinn_4640 = false
				document.getElementById('jasmine_9265').disabled = !lotte_4220 || xander_6429
				rick_5455.focus()
			}
			return
		}
		quinn_4640 = true
		document.getElementById('jasmine_9265').disabled = true
		const fleur_9434 = rick_5455.value
		const tim_8085 = `pending-${Date.now()}`
		rick_5455.value = ''
		zara_6362([
			...niels_6282,
			{
				id: tim_8085,
				room: mila_3299,
				nickname: aaron_9556,
				content: olivia_5977,
				created_at: new Date().toISOString(),
				user_id: amber_3435,
				pending_local: true
			}
		])
		try {
			await lars_6061('send', {
				nickname: aaron_9556,
				room: mila_3299,
				content: olivia_5977,
				replyToMessageId: laura_1879?.id || null
			})
			sara_7670(null)
			const kevin_8457 = await lars_6061('list', {
				room: mila_3299
			})
			if (mila_3299 === victor_7007) {
				zara_6362(kevin_8457)
				leon_5298('gg-chat-status', `Verbonden met ${anouk_1646(mila_3299)}.`)
			}
		} catch (casper_6409) {
			if (!rick_5455.value) rick_5455.value = fleur_9434
			if (mila_3299 === victor_7007) zara_6362(niels_6282.filter(wout_4751 => wout_4751.id !== tim_8085))
			if (mila_3299 === victor_7007) {
				const casper_5285 = casper_6409.message.startsWith('Bericht geblokkeerd:')
				if (!casper_5285) lotte_4220 = false
				const ruben_2166 = (/\|woord=(.*)$/.exec(casper_6409.message) || [])[1] || ''
				leon_5298('gg-chat-status', casper_6409.message.replace(/\|woord=.*$/, ''), true)
				if (casper_5285) victor_3467(ruben_2166.trim(), olivia_5977, mila_3299)
			}
		} finally {
			quinn_4640 = false
			document.getElementById('jasmine_9265').disabled = !lotte_4220 || xander_6429 || Date.now() < sara_7149
			if (Date.now() >= sara_7149) rick_5455.focus()
		}
	}
	async function lucas_1946() {
		const quinn_5729 = document.getElementById('max_1065')
		if (!quinn_5729 || !olivia_3722) return
		try {
			const jasmine_5671 = await lars_6061('bans', {
				room: luna_3064
			})
			quinn_5729.replaceChildren()
			leon_5298('gg-chat-bans-status', '')
			if (!Array.isArray(jasmine_5671) || !jasmine_5671.length) {
				quinn_5729.textContent = 'Geen gebande accounts.'
				return
			}
			jasmine_5671.forEach(robin_3405 => {
				const tim_9808 = document.createElement('div')
				tim_9808.className = 'gg-chat-admin-row'
				const casper_2848 = document.createElement('span')
				casper_2848.textContent = robin_3405.nickname
				const bas_4073 = document.createElement('button')
				bas_4073.className = 'gg-chat-mod'
				bas_4073.type = 'button'
				bas_4073.textContent = 'Unban'
				bas_4073.addEventListener('click', () => vera_6814('unban', robin_3405))
				tim_9808.append(casper_2848, bas_4073)
				quinn_5729.appendChild(tim_9808)
			})
		} catch (ines_3306) {
			leon_5298('gg-chat-bans-status', ines_3306.message, true)
		}
	}
	async function rick_7809() {
		if (!lotte_7612 && !sara_8031 && !mila_6470 && !katie_1597 && !willem_1343 && !thomas_7787) return
		if (!lotte_7612 && !sara_8031 && (mila_6470 || katie_1597)) {
			await koen_6423()
			return
		}
		document.getElementById('casper_2502').hidden = true
		document.getElementById('aaron_8088').hidden = true
		document.getElementById('milo_4840').hidden = true
		document.getElementById('isa_8858').hidden = true
		document.getElementById('jasmine_4186').hidden = false
		document.getElementById('lars_1441').hidden = !lotte_7612
		document.getElementById('jelle_3159').hidden = !mila_6470 && !katie_1597
		document.getElementById('willem_8197').hidden = !lotte_7612
		document.getElementById('willem_6771').hidden = !willem_1343
		document.getElementById('laura_3021').hidden = !thomas_7787
		document.getElementById('luna_1243').hidden = !lotte_7612
		document.getElementById('alex_5643').value = sofia_4037
		document.getElementById('casper_9726').textContent = sara_8031 ? 'Beheer chatnamen en naamrechten voor gebruikers.' : 'Beheer chatinstellingen.'
		document.getElementById('zara_5043').hidden = !sara_8031
		document.getElementById('amber_3807').hidden = !sara_8031
		document.getElementById('stijn_9126').hidden = !sara_8031
		if (lotte_7612) await eli_5608()
		if (sara_8031) await xander_5889()
		if (thomas_7787) finn_1563()
	}
	async function eli_5608() {
		const anouk_6246 = document.getElementById('pieter_5075')
		const milo_7962 = document.getElementById('laura_3906')
		if (!lotte_7612 || !anouk_6246 || !milo_7962) return
		anouk_6246.textContent = 'Botprofielen laden…'
		milo_7962.replaceChildren()
		try {
			const yvonne_5865 = await lars_6061('owner-bot-profiles')
			if (!Array.isArray(yvonne_5865)) throw new Error('De server gaf geen geldige botprofielen terug.')
			for (const thomas_6507 of yvonne_5865) {
				const casper_1987 = document.createElement('form')
				casper_1987.className = 'gg-chat-bot-profile'
				casper_1987.dataset.botKey = thomas_6507.bot_key
				const wout_1742 = document.createElement('strong')
				wout_1742.className = 'gg-chat-bot-profile-title'
				wout_1742.textContent = thomas_6507.bot_key === 'counting' ? 'Counting Bot' : 'Systeembot'
				const ruben_4855 = document.createElement('div')
				ruben_4855.className = 'gg-chat-bot-profile-preview'
				if (thomas_6507.avatar_url) {
					const maarten_4319 = document.createElement('img')
					maarten_4319.src = thomas_6507.avatar_url
					maarten_4319.alt = ''
					maarten_4319.addEventListener('error', () => maarten_4319.remove(), {
						once: true
					})
					ruben_4855.appendChild(maarten_4319)
				} else {
					ruben_4855.textContent = 'Geen profielfoto ingesteld.'
				}
				const maya_8276 = document.createElement('div')
				maya_8276.className = 'gg-chat-bot-profile-fields'
				const vera_7514 = document.createElement('label')
				vera_7514.textContent = 'Chatnaam'
				const emma_1017 = document.createElement('input')
				emma_1017.name = 'nickname'
				emma_1017.type = 'text'
				emma_1017.maxLength = 24
				emma_1017.required = true
				emma_1017.value = thomas_6507.nickname
				vera_7514.appendChild(emma_1017)
				const ruben_3023 = document.createElement('label')
				ruben_3023.textContent = 'Profielfoto (PNG/JPG/GIF/WebP, max. 2 MB)'
				const stefan_8237 = document.createElement('input')
				stefan_8237.name = 'avatar'
				stefan_8237.type = 'file'
				stefan_8237.accept = 'image/png,image/jpeg,image/gif,image/webp'
				ruben_3023.appendChild(stefan_8237)
				const rick_7493 = document.createElement('label')
				rick_7493.textContent = 'Banner (PNG/JPG/GIF/WebP, max. 4 MB)'
				const maya_4346 = document.createElement('input')
				maya_4346.name = 'banner'
				maya_4346.type = 'file'
				maya_4346.accept = 'image/png,image/jpeg,image/gif,image/webp'
				rick_7493.appendChild(maya_4346)
				maya_8276.append(vera_7514, ruben_3023, rick_7493)
				const max_7615 = document.createElement('div')
				max_7615.className = 'gg-chat-bot-profile-banner-preview'
				if (thomas_6507.banner_url) {
					const sofia_8243 = document.createElement('img')
					sofia_8243.src = thomas_6507.banner_url
					sofia_8243.alt = 'Huidige botbanner'
					sofia_8243.addEventListener('error', () => sofia_8243.remove(), {
						once: true
					})
					max_7615.appendChild(sofia_8243)
				}
				const eli_3205 = document.createElement('div')
				eli_3205.className = 'gg-chat-bot-profile-clear'
				if (thomas_6507.avatar_path) {
					const jules_3067 = document.createElement('label')
					const milo_7720 = document.createElement('input')
					milo_7720.name = 'clearAvatar'
					milo_7720.type = 'checkbox'
					jules_3067.append(milo_7720, document.createTextNode('Profielfoto verwijderen'))
					eli_3205.appendChild(jules_3067)
				}
				if (thomas_6507.banner_path) {
					const alex_6279 = document.createElement('label')
					const lotte_5856 = document.createElement('input')
					lotte_5856.name = 'clearBanner'
					lotte_5856.type = 'checkbox'
					alex_6279.append(lotte_5856, document.createTextNode('Banner verwijderen'))
					eli_3205.appendChild(alex_6279)
				}
				const pieter_3160 = document.createElement('button')
				pieter_3160.className = 'gg-chat-button'
				pieter_3160.type = 'submit'
				pieter_3160.textContent = 'Botprofiel opslaan'
				casper_1987.append(wout_1742, ruben_4855, maya_8276, max_7615, eli_3205, pieter_3160)
				milo_7962.appendChild(casper_1987)
			}
			anouk_6246.textContent = yvonne_5865.length ? 'Pas de naam, profielfoto en banner van elke bot aan.' : 'Geen botprofielen gevonden.'
		} catch (ruben_1954) {
			anouk_6246.textContent = `Botprofielen laden mislukt: ${ruben_1954.message}`
		}
	}
	async function anouk_5867(wout_6021) {
		if (!lotte_7612 || !wout_6021.target.matches('.gg-chat-bot-profile')) return
		wout_6021.preventDefault()
		const robin_4752 = wout_6021.target
		const leon_8540 = document.getElementById('pieter_5075')
		const lotte_1745 = robin_4752.querySelector('[type=submit]')
		const yara_1010 = async (zara_6469, isa_4824, ben_9522) => {
			const niels_8325 = zara_6469.files?.[0]
			if (!niels_8325) return null
			if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(niels_8325.type)) {
				throw new Error(`Kies een PNG-, JPG-, GIF- of WebP-afbeelding voor de ${ben_9522}.`)
			}
			if (niels_8325.size > isa_4824) {
				throw new Error(`De ${ben_9522} is te groot (maximaal ${Math.floor(isa_4824 / 1048576)} MB).`)
			}
			const bas_5617 = await new Promise((tessa_7155, stijn_3401) => {
				const katie_2611 = new FileReader()
				katie_2611.onload = () =>
					typeof katie_2611.result === 'string'
						? tessa_7155(katie_2611.result.split(',')[1])
						: stijn_3401(new Error('De afbeelding kon niet worden gelezen.'))
				katie_2611.onerror = () => stijn_3401(new Error('De afbeelding kon niet worden gelezen.'))
				katie_2611.readAsDataURL(niels_8325)
			})
			return {
				mimeType: niels_8325.type,
				dataBase64: bas_5617
			}
		}
		lotte_1745.disabled = true
		leon_8540.textContent = 'Botprofiel opslaan…'
		try {
			const jelle_7450 = await lars_6061('owner-save-bot-profile', {
				botKey: robin_4752.dataset.botKey,
				nickname: robin_4752.elements.nickname.value.trim(),
				avatar: await yara_1010(robin_4752.elements.avatar, 2097152, 'profielfoto'),
				banner: await yara_1010(robin_4752.elements.banner, 4194304, 'banner'),
				clearAvatar: Boolean(robin_4752.elements.clearAvatar?.checked),
				clearBanner: Boolean(robin_4752.elements.clearBanner?.checked)
			})
			await eli_5608()
			if (lisa_7644) await zara_2653()
			await quinn_5277()
			leon_8540.textContent = jelle_7450?.cleanup_warning || 'Botprofiel opgeslagen.'
		} catch (mila_1617) {
			leon_8540.textContent = `Botprofiel opslaan mislukt: ${mila_1617.message}`
		} finally {
			lotte_1745.disabled = false
		}
	}
	async function wout_7061() {
		if (!willem_1343) return
		const lucas_7738 = document.getElementById('alex_5643')
		const hans_8113 = document.getElementById('koen_3547')
		const lotte_7480 = document.getElementById('stefan_3216')
		const leon_8523 = lucas_7738.value.trim()
		if (!leon_8523 || leon_8523.length > 5000) {
			lotte_7480.textContent = 'De regels moeten 1 tot 5000 tekens lang zijn.'
			return
		}
		hans_8113.disabled = true
		lotte_7480.textContent = 'Regels opslaan…'
		try {
			sofia_4037 = await lars_6061('save-chat-rules', {
				rules: leon_8523
			})
			lucas_7738.value = sofia_4037
			lotte_7480.textContent = 'Chatregels opgeslagen.'
		} catch (yvonne_9020) {
			lotte_7480.textContent = `Chatregels opslaan mislukt: ${yvonne_9020.message}`
		} finally {
			hans_8113.disabled = false
		}
	}
	function fleur_6592() {
		document.getElementById('jasmine_4186').hidden = true
		document.getElementById('aaron_8088').hidden = true
		document.getElementById('milo_4840').hidden = true
		document.getElementById('isa_8858').hidden = true
		document.getElementById('casper_2502').hidden = false
	}
	async function max_5231() {
		if (!sofia_7792) return
		document.querySelector(`#${quinn_1360} .gg-chat-title`).textContent = 'Gebruikers dempen'
		document.getElementById('casper_2502').hidden = true
		document.getElementById('jasmine_4186').hidden = true
		document.getElementById('isa_8858').hidden = true
		document.getElementById('aaron_8088').hidden = false
		await milo_2163()
	}
	function casper_7814() {
		document.getElementById('aaron_8088').hidden = true
		if (document.getElementById(quinn_1360)?.dataset.view === 'owner-mutes') {
			document.getElementById('casper_2502').hidden = false
			document.querySelector(`#${quinn_1360} .gg-chat-title`).textContent = 'Chat'
		} else {
			document.getElementById('jasmine_4186').hidden = false
			document.querySelector(`#${quinn_1360} .gg-chat-title`).textContent = 'Chatbeheer'
		}
	}
	async function koen_6423() {
		if (!lotte_7612 && !mila_6470 && !katie_1597) return
		document.getElementById('casper_2502').hidden = true
		document.getElementById('jasmine_4186').hidden = true
		document.getElementById('isa_8858').hidden = false
		document.getElementById('vera_2818').textContent = lotte_7612 ? 'Terug naar gebruikers' : 'Terug naar chat'
		document.getElementById('jelle_3159').hidden = !mila_6470 && !katie_1597
		pieter_1972()
		if (lotte_7612) await victor_1971()
		await yara_8772()
	}
	function fleur_9057() {
		document.getElementById('isa_8858').hidden = true
		if (lotte_7612) document.getElementById('jasmine_4186').hidden = false
		else document.getElementById('casper_2502').hidden = false
	}
	function katie_2604() {
		const stijn_7230 = document.getElementById('stijn_2795')
		stijn_7230.reset()
		document.getElementById('aaron_7760').value = ''
		document.getElementById('willem_5625').value = '#ff520e'
		document.getElementById('alex_7412').value = '#ec4899'
		document.getElementById('eva_7941').value = 'solid'
		document.getElementById('noah_8184').value = ''
		pieter_1972()
	}
	async function ben_6114() {
		const maya_4920 = document.getElementById('aaron_3379')
		if (!maya_4920) return
		let tessa_6550 = document.getElementById('seppe_9237')
		if (!tessa_6550) {
			tessa_6550 = document.createElement('div')
			tessa_6550.id = 'seppe_9237'
			maya_4920.after(tessa_6550)
		}
		tessa_6550.hidden = !lotte_7612
		tessa_6550.replaceChildren()
		if (!lotte_7612) return
		let leon_1641
		try {
			leon_1641 = await lars_6061('owner-staff-badges')
		} catch (dylan_1695) {
			const rick_2327 = document.createElement('div')
			rick_2327.className = 'gg-chat-owner-status'
			rick_2327.textContent = `Admin- en Mod-badge laden mislukt: ${dylan_1695.message}`
			tessa_6550.appendChild(rick_2327)
			return
		}
		;[
			['admin', 'Admin-badge', 'ADMIN', '#344256'],
			['moderator', 'Mod-badge', 'MOD', '#267454']
		].forEach(([alex_6640, stijn_3668, willem_2355, stefan_7650]) => {
			const maya_5511 = leon_1641?.[alex_6640] || {}
			const thomas_1219 = document.createElement('form')
			thomas_1219.className = 'gg-chat-role-editor'
			const seppe_4059 = document.createElement('strong')
			seppe_4059.textContent = stijn_3668
			const anouk_9470 = document.createElement('div')
			anouk_9470.className = 'gg-chat-role-editor-fields'
			const mila_6317 = document.createElement('input')
			mila_6317.type = 'text'
			mila_6317.maxLength = 16
			mila_6317.required = true
			mila_6317.placeholder = willem_2355
			mila_6317.value = maya_5511.badge_label || willem_2355
			mila_6317.setAttribute('aria-label', `${stijn_3668}tekst`)
			const finn_3216 = document.createElement('input')
			finn_3216.type = 'color'
			finn_3216.value = maya_5511.badge_color || stefan_7650
			finn_3216.setAttribute('aria-label', `${stijn_3668}kleur`)
			const lucas_1846 = document.createElement('input')
			lucas_1846.type = 'color'
			lucas_1846.value = maya_5511.badge_color_2 || stefan_7650
			lucas_1846.setAttribute('aria-label', `Tweede ${stijn_3668.toLowerCase()}kleur`)
			const victor_3791 = document.createElement('select')
			victor_3791.setAttribute('aria-label', `${stijn_3668}effect`)
			;[
				['solid', 'Effen'],
				['gradient', 'Naamverloop'],
				['rainbow', 'Regenboognaam']
			].forEach(([vera_3180, eva_1836]) => {
				const lucas_1685 = document.createElement('option')
				lucas_1685.value = vera_3180
				lucas_1685.textContent = eva_1836
				victor_3791.appendChild(lucas_1685)
			})
			victor_3791.value = maya_5511.badge_effect || 'solid'
			anouk_9470.append(mila_6317, finn_3216, lucas_1846, victor_3791)
			const isa_3982 = document.createElement('div')
			isa_3982.className = 'gg-chat-owner-status'
			isa_3982.setAttribute('role', 'status')
			isa_3982.setAttribute('aria-live', 'polite')
			const dylan_3420 = document.createElement('div')
			dylan_3420.className = 'gg-chat-custom-role-actions'
			const zoe_4062 = document.createElement('button')
			zoe_4062.className = 'gg-chat-button'
			zoe_4062.type = 'submit'
			zoe_4062.textContent = `${stijn_3668} opslaan`
			dylan_3420.appendChild(zoe_4062)
			thomas_1219.append(seppe_4059, anouk_9470, isa_3982, dylan_3420)
			thomas_1219.addEventListener('submit', async maya_6334 => {
				maya_6334.preventDefault()
				zoe_4062.disabled = true
				isa_3982.textContent = `${stijn_3668} opslaan…`
				try {
					await lars_6061('owner-save-staff-badge', {
						role: alex_6640,
						badgeLabel: mila_6317.value.trim(),
						badgeColor: finn_3216.value,
						badgeColor2: lucas_1846.value,
						badgeEffect: victor_3791.value
					})
					isa_3982.textContent = `${stijn_3668} opgeslagen.`
					if (lisa_7644) await zara_2653()
				} catch (jasmine_5782) {
					isa_3982.textContent = `Opslaan mislukt: ${jasmine_5782.message}`
				} finally {
					zoe_4062.disabled = false
				}
			})
			tessa_6550.appendChild(thomas_1219)
		})
	}
	async function victor_1971() {
		const zara_7339 = document.getElementById('aaron_3379')
		const lotte_4617 = document.getElementById('lucas_4891')
		zara_7339.hidden = !lotte_7612
		if (!lotte_7612) return
		lotte_4617.textContent = 'Owner-badge laden…'
		try {
			const yvonne_3512 = await lars_6061('owner-role-badge')
			document.getElementById('willem_8702').value = yvonne_3512.badge_label || 'OWNER'
			document.getElementById('zoe_6513').value = yvonne_3512.badge_color || '#9a651c'
			document.getElementById('lucas_5106').value = yvonne_3512.badge_color_2 || '#ec4899'
			document.getElementById('emma_3595').value = yvonne_3512.badge_effect || 'solid'
			document.getElementById('emma_4661').value = yvonne_3512.badge_emoji || ''
			pieter_1972()
			lotte_4617.textContent = ''
		} catch (bas_5430) {
			lotte_4617.textContent = `Owner-badge laden mislukt: ${bas_5430.message}`
		}
	}
	async function seppe_8135(daan_8191) {
		daan_8191.preventDefault()
		if (!lotte_7612) return
		const casper_5488 = document.getElementById('pieter_8030')
		const eva_9461 = document.getElementById('lucas_4891')
		const zoe_5061 = {
			badgeLabel: document.getElementById('willem_8702').value.trim(),
			badgeEmoji: document.getElementById('emma_4661').value,
			badgeColor: document.getElementById('zoe_6513').value,
			badgeColor2: document.getElementById('lucas_5106').value,
			badgeEffect: document.getElementById('emma_3595').value
		}
		if (!zoe_5061.badgeLabel) {
			eva_9461.textContent = 'Vul een badgetekst in.'
			return
		}
		casper_5488.disabled = true
		eva_9461.textContent = 'Owner-badge opslaan…'
		try {
			await lars_6061('owner-save-role-badge', zoe_5061)
			eva_9461.textContent = 'Owner-badge opgeslagen.'
			if (lisa_7644) await zara_2653()
		} catch (casper_5124) {
			eva_9461.textContent = `Owner-badge opslaan mislukt: ${casper_5124.message}`
		} finally {
			casper_5488.disabled = false
		}
	}
	async function sofia_7350(stefan_6940) {
		stefan_6940.preventDefault()
		if (!lotte_7612) return
		const mila_2466 = document.getElementById('ruben_9361')
		const yara_8187 = document.getElementById('stefan_4831')
		const yannick_3262 = document.getElementById('sofia_6803').value.trim()
		const eva_2608 = document.getElementById('sara_8809').value.trim()
		if (!yannick_3262 || !eva_2608) {
			mila_2466.textContent = 'Vul een rolnaam en badgetekst in.'
			return
		}
		const luna_3842 = Object.fromEntries(
			[...document.querySelectorAll('#stijn_2795 input[name="permission"]')].map(jules_5690 => [jules_5690.value, jules_5690.checked])
		)
		luna_3842.badge_emoji = document.getElementById('noah_8184').value.trim()
		luna_3842.badge_effect = document.getElementById('eva_7941').value
		luna_3842.badge_color_2 = document.getElementById('alex_7412').value
		const milo_8692 = document.getElementById('aaron_7760').value || null
		yara_8187.disabled = true
		mila_2466.textContent = 'Rol opslaan…'
		try {
			await lars_6061('owner-save-custom-role', {
				roleId: milo_8692,
				name: yannick_3262,
				badgeLabel: eva_2608,
				badgeColor: document.getElementById('willem_5625').value,
				permissions: luna_3842
			})
			katie_2604()
			await yara_8772()
			mila_2466.textContent = 'Rol opgeslagen.'
		} catch (roos_8001) {
			mila_2466.textContent = `Rol opslaan mislukt: ${roos_8001.message}`
		} finally {
			yara_8187.disabled = false
		}
	}
	let xander_1693 = []
	function maya_4212() {
		const yvonne_3992 = document.getElementById('yara_8406')
		const roos_4988 = document.getElementById('ruben_9361')
		const willem_1129 = document.getElementById('xander_4059')
		if (!yvonne_3992 || !willem_1129) return
		willem_1129.replaceChildren()
		let stijn_5040 = null
		xander_1693.forEach(willem_1310 => {
			const emma_8558 = document.createElement('li')
			emma_8558.draggable = true
			emma_8558.dataset.roleId = willem_1310.role_id
			const stijn_9899 = document.createElement('span')
			stijn_9899.className = 'grip'
			stijn_9899.textContent = '⋮⋮'
			const eva_4741 = document.createElement('span')
			eva_4741.className = 'gg-chat-role-preview'
			quinn_9510(eva_4741, willem_1310)
			const pieter_1495 = document.createElement('strong')
			pieter_1495.textContent = willem_1310.name
			const rick_4448 = document.createElement('span')
			rick_4448.className = 'pos'
			emma_8558.append(stijn_9899, eva_4741, pieter_1495, rick_4448)
			emma_8558.addEventListener('dragstart', mila_3171 => {
				stijn_5040 = emma_8558
				emma_8558.classList.add('dragging')
				mila_3171.dataTransfer.effectAllowed = 'move'
				try {
					mila_3171.dataTransfer.setData('text/plain', willem_1310.role_id)
				} catch (yannick_6395) {}
			})
			emma_8558.addEventListener('dragend', () => {
				emma_8558.classList.remove('dragging')
				willem_1129.querySelectorAll('.over').forEach(yannick_6325 => yannick_6325.classList.remove('over'))
			})
			emma_8558.addEventListener('dragover', sam_3596 => {
				sam_3596.preventDefault()
				if (stijn_5040 && stijn_5040 !== emma_8558) emma_8558.classList.add('over')
			})
			emma_8558.addEventListener('dragleave', () => emma_8558.classList.remove('over'))
			emma_8558.addEventListener('drop', async alex_3748 => {
				alex_3748.preventDefault()
				emma_8558.classList.remove('over')
				if (!stijn_5040 || stijn_5040 === emma_8558) return
				const niels_4867 = [...willem_1129.children]
				if (niels_4867.indexOf(stijn_5040) < niels_4867.indexOf(emma_8558)) emma_8558.after(stijn_5040)
				else emma_8558.before(stijn_5040)
				luna_6970()
				const noah_1297 = [...willem_1129.children].map(maarten_8947 => maarten_8947.dataset.roleId)
				try {
					await lars_6061('owner-set-role-order', {
						roleIds: noah_1297
					})
					roos_4988.textContent = 'Rollenvolgorde opgeslagen.'
					await yara_8772(true)
					if (lisa_7644) await zara_2653()
				} catch (mila_8940) {
					roos_4988.textContent = `Volgorde opslaan mislukt: ${mila_8940.message}`
				}
			})
			willem_1129.appendChild(emma_8558)
		})
		function luna_6970() {
			;[...willem_1129.children].forEach((vera_1959, ines_3189) => {
				vera_1959.querySelector('.pos').textContent = `#${ines_3189 + 1}`
			})
		}
		luna_6970()
	}
	async function yara_8772(ben_9458 = false) {
		if (!lotte_7612 && !mila_6470 && !katie_1597) return
		const zara_5701 = document.getElementById('ruben_9361')
		const yannick_1611 = document.getElementById('anouk_6663')
		document.getElementById('stijn_2795').hidden = !lotte_7612
		document.getElementById('aaron_3379').hidden = !lotte_7612
		yannick_1611.replaceChildren()
		zara_5701.textContent = 'Rollen laden…'
		try {
			const xander_4714 = await lars_6061('owner-custom-roles')
			if (!Array.isArray(xander_4714)) throw new Error('De server gaf een ongeldige rollenlijst terug.')
			const jelle_9915 = mila_6470 ? await lars_6061('owner-role-users') : []
			if (!Array.isArray(jelle_9915)) throw new Error('De server gaf een ongeldige gebruikerslijst terug.')
			xander_1693 = xander_4714
			const maya_8256 = document.getElementById('rick_2183')
			const olivia_3821 = document.getElementById('yara_8406')
			if (maya_8256) maya_8256.hidden = !lotte_7612
			if (olivia_3821) {
				if (!ben_9458) olivia_3821.hidden = true
				if (!olivia_3821.hidden) maya_4212()
			}
			if (katie_1597) rick_6641(xander_4714)
			if (!xander_4714.length) {
				zara_5701.textContent = lotte_7612
					? 'Er zijn nog geen eigen rollen. Maak hierboven een rol aan.'
					: 'Er zijn nog geen eigen rollen om toe te wijzen.'
				return
			}
			zara_5701.textContent = ''
			xander_4714.forEach(dylan_7907 => {
				const ines_5383 = document.createElement('article')
				ines_5383.className = 'gg-chat-custom-role'
				const wout_2449 = document.createElement('div')
				wout_2449.className = 'gg-chat-custom-role-head'
				const eli_8119 = document.createElement('span')
				eli_8119.className = 'gg-chat-role-preview'
				quinn_9510(eli_8119, dylan_7907)
				const rick_3965 = document.createElement('strong')
				rick_3965.textContent = dylan_7907.name
				wout_2449.append(eli_8119, rick_3965)
				const jasmine_8427 = new Set(Array.isArray(dylan_7907.user_ids) ? dylan_7907.user_ids : [])
				const sara_9380 = document.createElement('select')
				sara_9380.className = 'gg-chat-role-users'
				sara_9380.multiple = true
				sara_9380.hidden =
					!mila_6470 ||
					['admin', 'moderator'].includes(
						String(dylan_7907.name || '')
							.trim()
							.toLowerCase()
					)
				sara_9380.setAttribute('aria-label', `Gebruikers met de rol ${dylan_7907.name}`)
				jelle_9915.forEach(sara_8896 => {
					const sofia_3675 = document.createElement('option')
					sofia_3675.value = sara_8896.user_id
					sofia_3675.textContent = sara_8896.email || sara_8896.nickname || 'Account'
					sofia_3675.selected = jasmine_8427.has(sara_8896.user_id)
					sara_9380.appendChild(sofia_3675)
				})
				sara_9380.addEventListener('change', async () => {
					sara_9380.disabled = true
					try {
						await lars_6061('owner-set-custom-role-users', {
							roleId: dylan_7907.role_id,
							userIds: [...sara_9380.selectedOptions].map(thomas_6089 => thomas_6089.value)
						})
						zara_5701.textContent = `Toewijzing van ${dylan_7907.name} opgeslagen.`
						if (lisa_7644) await zara_2653()
					} catch (leon_4773) {
						zara_5701.textContent = `Toewijzen mislukt: ${leon_4773.message}`
						await yara_8772()
					} finally {
						sara_9380.disabled = false
					}
				})
				const robin_1944 = document.createElement('div')
				robin_1944.className = 'gg-chat-custom-role-actions'
				const anouk_4237 = document.createElement('button')
				anouk_4237.type = 'button'
				anouk_4237.className = 'gg-chat-mod'
				anouk_4237.textContent = 'Bewerken'
				const milo_4129 = String(dylan_7907.name || '')
					.trim()
					.toLowerCase()
				const pieter_6069 = ['member', 'admin', 'moderator'].includes(milo_4129)
				const robin_2661 = milo_4129 === 'admin' || milo_4129 === 'moderator'
				anouk_4237.hidden = !lotte_7612
				anouk_4237.addEventListener('click', () => {
					document.getElementById('aaron_7760').value = dylan_7907.role_id
					document.getElementById('sofia_6803').value = dylan_7907.name
					document.getElementById('sara_8809').value = dylan_7907.badge_label
					document.getElementById('willem_5625').value = dylan_7907.badge_color
					document.getElementById('noah_8184').value = dylan_7907.permissions?.badge_emoji || ''
					document.getElementById('eva_7941').value = ['solid', 'gradient', 'rainbow'].includes(dylan_7907.permissions?.badge_effect)
						? dylan_7907.permissions.badge_effect
						: 'solid'
					document.getElementById('alex_7412').value = /^#[0-9a-f]{6}$/i.test(dylan_7907.permissions?.badge_color_2 || '')
						? dylan_7907.permissions.badge_color_2
						: '#ec4899'
					document.querySelectorAll('#stijn_2795 input[name="permission"]').forEach(dylan_6859 => {
						dylan_6859.checked = dylan_7907.permissions?.[dylan_6859.value] === true
					})
					document.getElementById('sofia_6803').focus()
				})
				const lars_4002 = document.createElement('button')
				lars_4002.type = 'button'
				lars_4002.className = 'gg-chat-mod'
				lars_4002.textContent = 'Verwijderen'
				lars_4002.hidden = !lotte_7612 || pieter_6069
				lars_4002.addEventListener('click', async () => {
					if (!confirm(`De rol ‘${dylan_7907.name}’ en alle toewijzingen verwijderen?`)) return
					try {
						const ines_1845 = victor_7007
						await lars_6061('owner-delete-custom-role', {
							roleId: dylan_7907.role_id
						})
						zara_5701.textContent = `Rol ${dylan_7907.name} verwijderd.`
						await yara_8772()
						const laura_6266 = await lars_6061('status')
						daan_8995(laura_6266)
						if (lisa_7644 && ines_1845 !== victor_7007) await lisa_7819()
					} catch (lisa_1116) {
						zara_5701.textContent = `Rol verwijderen mislukt: ${lisa_1116.message}`
					}
				})
				robin_1944.append(anouk_4237, lars_4002)
				if (pieter_6069) {
					const yvonne_1078 = document.createElement('span')
					yvonne_1078.className = 'gg-chat-owner-status'
					yvonne_1078.textContent = robin_2661
						? 'Vaste rol: volgt automatisch wie admin of moderator is. Alleen de owner kan hem aanpassen.'
						: 'Vaste rol voor iedereen. Alleen de owner kan hem aanpassen, niemand kan hem verwijderen.'
					robin_1944.append(yvonne_1078)
				}
				ines_5383.append(wout_2449, sara_9380, robin_1944)
				yannick_1611.appendChild(ines_5383)
			})
		} catch (xander_1687) {
			zara_5701.textContent = `Rollen laden mislukt: ${xander_1687.message}`
		}
	}
	async function xander_5889() {
		if (!lotte_7612 && !sara_8031) return
		const hans_4122 = document.getElementById('stijn_9126')
		const lars_2693 = document.getElementById('yvonne_1293')
		hans_4122.replaceChildren()
		lars_2693.textContent = 'Accounts laden…'
		try {
			const [alex_8591, leon_2072] = lotte_7612
				? await Promise.all([lars_6061('owner-users'), lars_6061('owner-custom-roles')])
				: [await lars_6061('owner-users'), []]
			sam_2916 = alex_8591
			nina_1987(alex_8591)
			lars_2693.textContent = lotte_7612
				? "Wijzig chatnamen, statussen, bio's, naamrechten en rollen van gebruikers."
				: 'Wijzig chatnamen en bepaal of gebruikers die zelf mogen aanpassen.'
			alex_8591.forEach(zara_5921 => {
				const dylan_2506 = document.createElement('div')
				dylan_2506.className = 'gg-chat-owner-row'
				dylan_2506.dataset.search = `${zara_5921.email || ''} ${zara_5921.nickname || ''}`.toLocaleLowerCase()
				const laura_3167 = document.createElement('div')
				laura_3167.className = 'gg-chat-owner-account'
				laura_3167.textContent = zara_5921.email || 'Onbekend e-mailadres'
				const max_2095 = document.createElement('small')
				const eli_7316 = () => {
					max_2095.textContent = `${zara_5921.nickname === '—' ? 'Geen chatnaam' : zara_5921.nickname || 'Geen chatnaam'}${zara_5921.is_banned ? ' · Geblokkeerd' : ''}${zara_5921.can_change_name === false ? ' · Naam wijzigen geblokkeerd' : ''}${zara_5921.can_set_status === false ? ' · Status wijzigen geblokkeerd' : ''}${zara_5921.can_set_avatar === false ? ' · Profielfoto instellen geblokkeerd' : ''}`
				}
				eli_7316()
				laura_3167.appendChild(max_2095)
				const thomas_7159 = document.createElement('select')
				thomas_7159.setAttribute('aria-label', `Rol voor ${zara_5921.email || 'account'}`)
				;[
					['member', 'Lid'],
					['moderator', 'Moderator'],
					['admin', 'Admin'],
					['owner', 'Owner']
				].forEach(([zara_5062, niels_8334]) => {
					const olivia_7711 = document.createElement('option')
					olivia_7711.value = zara_5062
					olivia_7711.textContent = niels_8334
					if (zara_5062 === 'owner') olivia_7711.disabled = true
					thomas_7159.appendChild(olivia_7711)
				})
				thomas_7159.value = zara_5921.role
				const amber_8847 = zara_5921.role === 'owner' || zara_5921.user_id === amber_3435
				const yara_6302 = lotte_7612 && (zara_5921.user_id === amber_3435 || zara_5921.role !== 'owner')
				thomas_7159.disabled = amber_8847
				thomas_7159.hidden = !lotte_7612
				const aaron_8674 = document.createElement('button')
				aaron_8674.className = 'gg-chat-mod'
				aaron_8674.type = 'button'
				aaron_8674.textContent = 'Opslaan'
				aaron_8674.disabled = amber_8847
				aaron_8674.hidden = !lotte_7612
				aaron_8674.addEventListener('click', async () => {
					thomas_7159.disabled = true
					aaron_8674.disabled = true
					lars_2693.textContent = `Rol bijwerken voor ${zara_5921.email || 'account'}…`
					try {
						await lars_6061('owner-set-role', {
							userId: zara_5921.user_id,
							role: thomas_7159.value
						})
						lars_2693.textContent = `Rol bijgewerkt voor ${zara_5921.email || 'account'}.`
						zara_5921.role = thomas_7159.value
						pieter_1470.className = `gg-chat-owner-pill gg-chat-owner-pill--${zara_5921.role}`
						pieter_1470.textContent = stijn_4457[zara_5921.role] || 'Lid'
					} catch (laura_1651) {
						lars_2693.textContent = `Rol wijzigen mislukt: ${laura_1651.message}`
					} finally {
						thomas_7159.disabled = amber_8847
						aaron_8674.disabled = amber_8847
					}
				})
				const emma_7635 = document.createElement('div')
				emma_7635.className = 'gg-chat-owner-actions'
				const pieter_1216 = document.createElement('div')
				pieter_1216.className = 'gg-chat-owner-name-editor'
				const bram_5391 = document.createElement('input')
				bram_5391.type = 'text'
				bram_5391.maxLength = 24
				bram_5391.autocomplete = 'off'
				bram_5391.setAttribute('aria-label', `Chatnaam voor ${zara_5921.email || 'account'}`)
				bram_5391.placeholder = 'Chatnaam'
				bram_5391.value = zara_5921.nickname && zara_5921.nickname !== '—' ? zara_5921.nickname : ''
				const olivia_1872 = document.createElement('label')
				const amber_6696 = document.createElement('input')
				amber_6696.type = 'checkbox'
				amber_6696.checked = zara_5921.can_change_name !== false
				olivia_1872.append(amber_6696, document.createTextNode('Mag zelf wijzigen'))
				const olivia_9209 = document.createElement('button')
				olivia_9209.className = 'gg-chat-mod'
				olivia_9209.type = 'button'
				olivia_9209.textContent = 'Naam opslaan'
				olivia_9209.addEventListener('click', async () => {
					const nina_3876 = bram_5391.value.replace(/\s+/g, '')
					olivia_9209.disabled = true
					bram_5391.disabled = true
					amber_6696.disabled = true
					lars_2693.textContent = `Naaminstellingen bijwerken voor ${zara_5921.email || 'account'}…`
					try {
						if (nina_3876)
							await lars_6061('validate-nickname', {
								nickname: nina_3876
							})
						await lars_6061('manage-user-name', {
							userId: zara_5921.user_id,
							nickname: nina_3876 || null,
							canChangeName: amber_6696.checked
						})
						if (nina_3876) {
							zara_5921.nickname = nina_3876
							bram_5391.value = nina_3876
						}
						zara_5921.can_change_name = amber_6696.checked
						if (zara_5921.user_id === amber_3435) {
							if (nina_3876) {
								lotte_8067 = nina_3876
								aaron_9556 = nina_3876
								document.getElementById('casper_6868').value = nina_3876
							}
							milo_1413 = amber_6696.checked
						}
						eli_7316()
						dylan_2506.dataset.search = `${zara_5921.email || ''} ${zara_5921.nickname || ''}`.toLocaleLowerCase()
						lars_2693.textContent = `Naaminstellingen opgeslagen voor ${zara_5921.email || 'account'}.`
						maarten_4934()
					} catch (ben_7364) {
						lars_2693.textContent = `Naaminstellingen wijzigen mislukt: ${ben_7364.message}`
					} finally {
						olivia_9209.disabled = false
						bram_5391.disabled = false
						amber_6696.disabled = false
					}
				})
				pieter_1216.append(bram_5391, olivia_1872, olivia_9209)
				emma_7635.appendChild(pieter_1216)
				const niels_8128 = document.createElement('div')
				niels_8128.className = 'gg-chat-owner-name-editor'
				const roos_2237 = document.createElement('label')
				const stefan_8677 = document.createElement('input')
				stefan_8677.type = 'checkbox'
				stefan_8677.checked = zara_5921.can_set_status !== false
				roos_2237.append(stefan_8677, document.createTextNode('Mag status wijzigen'))
				const fleur_8511 = document.createElement('label')
				const lucas_4968 = document.createElement('input')
				lucas_4968.type = 'checkbox'
				lucas_4968.checked = zara_5921.can_set_avatar !== false
				fleur_8511.append(lucas_4968, document.createTextNode('Mag profielfoto instellen'))
				const maya_2549 = document.createElement('button')
				maya_2549.className = 'gg-chat-mod'
				maya_2549.type = 'button'
				maya_2549.textContent = 'Profielrechten opslaan'
				maya_2549.addEventListener('click', async () => {
					maya_2549.disabled = true
					stefan_8677.disabled = true
					lucas_4968.disabled = true
					lars_2693.textContent = `Profielrechten bijwerken voor ${zara_5921.email || 'account'}…`
					try {
						await lars_6061('owner-set-profile-permissions', {
							userId: zara_5921.user_id,
							canSetStatus: stefan_8677.checked,
							canSetAvatar: lucas_4968.checked
						})
						zara_5921.can_set_status = stefan_8677.checked
						zara_5921.can_set_avatar = lucas_4968.checked
						eli_7316()
						if (zara_5921.user_id === amber_3435) {
							max_4312 = zara_5921.can_set_status
							xander_5763 = zara_5921.can_set_avatar
						}
						lars_2693.textContent = `Profielrechten opgeslagen voor ${zara_5921.email || 'account'}.`
					} catch (bas_4854) {
						lars_2693.textContent = `Profielrechten wijzigen mislukt: ${bas_4854.message}`
					} finally {
						maya_2549.disabled = false
						stefan_8677.disabled = false
						lucas_4968.disabled = false
					}
				})
				niels_8128.append(roos_2237, fleur_8511, maya_2549)
				emma_7635.appendChild(niels_8128)
				const leon_8432 = document.createElement('div')
				leon_8432.className = 'gg-chat-owner-profile-editor'
				leon_8432.hidden = !lotte_7612 || zara_5921.user_id === amber_3435 || zara_5921.role === 'owner'
				const yannick_9074 = document.createElement('label')
				yannick_9074.textContent = 'Status'
				const zara_3937 = document.createElement('input')
				zara_3937.type = 'text'
				zara_3937.maxLength = 48
				zara_3937.value = zara_5921.status || ''
				zara_3937.setAttribute('aria-label', `Status voor ${zara_5921.email || 'account'}`)
				yannick_9074.appendChild(zara_3937)
				const fleur_5425 = document.createElement('label')
				fleur_5425.textContent = 'Bio'
				const bram_1904 = document.createElement('textarea')
				bram_1904.maxLength = 500
				bram_1904.rows = 3
				bram_1904.value = zara_5921.bio || ''
				bram_1904.setAttribute('aria-label', `Bio voor ${zara_5921.email || 'account'}`)
				fleur_5425.appendChild(bram_1904)
				const bram_6412 = document.createElement('button')
				bram_6412.className = 'gg-chat-mod'
				bram_6412.type = 'button'
				bram_6412.textContent = 'Status en bio opslaan'
				bram_6412.disabled = !zara_5921.nickname || zara_5921.nickname === '—'
				bram_6412.title = bram_6412.disabled ? 'Deze gebruiker heeft nog geen chatprofiel.' : ''
				bram_6412.addEventListener('click', async () => {
					bram_6412.disabled = true
					zara_3937.disabled = true
					bram_1904.disabled = true
					lars_2693.textContent = `Profiel bijwerken voor ${zara_5921.email || 'account'}…`
					try {
						await lars_6061('owner-set-user-profile', {
							userId: zara_5921.user_id,
							status: zara_3937.value,
							bio: bram_1904.value
						})
						zara_5921.status = zara_3937.value.trim()
						zara_5921.bio = bram_1904.value.trim()
						lars_2693.textContent = `Status en bio opgeslagen voor ${zara_5921.email || 'account'}.`
					} catch (seppe_1057) {
						lars_2693.textContent = `Profiel wijzigen mislukt: ${seppe_1057.message}`
					} finally {
						bram_6412.disabled = !zara_5921.nickname || zara_5921.nickname === '—'
						zara_3937.disabled = false
						bram_1904.disabled = false
					}
				})
				leon_8432.append(yannick_9074, fleur_5425, bram_6412)
				emma_7635.appendChild(leon_8432)
				if (leon_2072.length) {
					const finn_7536 = document.createElement('div')
					finn_7536.className = 'gg-chat-user-custom-roles'
					finn_7536.setAttribute('role', 'group')
					finn_7536.setAttribute('aria-label', `Aangepaste rollen voor ${zara_5921.email || 'account'}`)
					leon_2072.forEach(ben_8936 => {
						const nina_5420 = document.createElement('label')
						const vera_6388 = document.createElement('input')
						vera_6388.type = 'checkbox'
						vera_6388.value = ben_8936.role_id
						vera_6388.checked = Array.isArray(ben_8936.user_ids) && ben_8936.user_ids.includes(zara_5921.user_id)
						vera_6388.disabled = !yara_6302
						nina_5420.append(vera_6388, document.createTextNode(ben_8936.name))
						finn_7536.appendChild(nina_5420)
					})
					const jules_9601 = document.createElement('button')
					jules_9601.className = 'gg-chat-mod'
					jules_9601.type = 'button'
					jules_9601.textContent = 'Aangepaste rollen opslaan'
					jules_9601.disabled = !yara_6302
					jules_9601.addEventListener('click', async () => {
						jules_9601.disabled = true
						const milo_6470 = [...finn_7536.querySelectorAll('input[type="checkbox"]')]
						milo_6470.forEach(lucas_1110 => {
							lucas_1110.disabled = true
						})
						lars_2693.textContent = `Aangepaste rollen bijwerken voor ${zara_5921.email || 'account'}…`
						try {
							await lars_6061('owner-set-user-custom-roles', {
								userId: zara_5921.user_id,
								roleIds: [...finn_7536.querySelectorAll('input[type="checkbox"]:checked')].map(eli_7383 => eli_7383.value)
							})
							lars_2693.textContent = `Aangepaste rollen opgeslagen voor ${zara_5921.email || 'account'}.`
							if (lisa_7644) await zara_2653()
						} catch (jasmine_9156) {
							lars_2693.textContent = `Aangepaste rollen toewijzen mislukt: ${jasmine_9156.message}`
						} finally {
							jules_9601.disabled = !yara_6302
							milo_6470.forEach(robin_8640 => {
								robin_8640.disabled = !yara_6302
							})
						}
					})
					emma_7635.append(finn_7536, jules_9601)
				}
				if (lotte_7612 && !amber_8847 && zara_5921.role !== 'admin' && zara_5921.role !== 'owner') {
					const sam_5098 = document.createElement('button')
					sam_5098.className = 'gg-chat-mod'
					sam_5098.type = 'button'
					sam_5098.textContent = zara_5921.is_banned ? 'Ban opheffen' : 'Permanent bannen'
					sam_5098.addEventListener('click', () => lotte_3394(zara_5921, zara_5921.is_banned ? 'unban' : 'ban'))
					const jelle_7631 = document.createElement('button')
					jelle_7631.className = 'gg-chat-mod'
					jelle_7631.type = 'button'
					jelle_7631.textContent = 'Dempen'
					jelle_7631.addEventListener('click', () => lotte_3394(zara_5921, 'mute'))
					emma_7635.append(sam_5098, jelle_7631)
				}
				const wout_1939 = document.createElement('span')
				wout_1939.className = 'gg-chat-owner-email'
				wout_1939.textContent = zara_5921.email || 'Onbekend e-mailadres'
				if (laura_3167.firstChild && laura_3167.firstChild.nodeType === 3) laura_3167.replaceChild(wout_1939, laura_3167.firstChild)
				const stijn_4457 = {
					owner: 'Owner',
					admin: 'Admin',
					moderator: 'Mod',
					member: 'Lid'
				}
				const pieter_1470 = document.createElement('span')
				pieter_1470.className = `gg-chat-owner-pill gg-chat-owner-pill--${zara_5921.role}`
				pieter_1470.textContent = stijn_4457[zara_5921.role] || 'Lid'
				const milo_2520 = document.createElement('span')
				milo_2520.className = 'gg-chat-owner-pill gg-chat-owner-pill--bad'
				milo_2520.textContent = 'Geband'
				milo_2520.hidden = !zara_5921.is_banned
				const aaron_6016 = (zara_5921.nickname && zara_5921.nickname !== '—' ? zara_5921.nickname : zara_5921.email || '?').trim()
				const katie_9773 = document.createElement('div')
				katie_9773.className = 'gg-chat-owner-avatar'
				katie_9773.textContent = aaron_6016.charAt(0).toUpperCase() || '?'
				let yara_2548 = 0
				for (const zoe_6418 of String(zara_5921.user_id || zara_5921.email || '')) yara_2548 = (yara_2548 * 31 + zoe_6418.charCodeAt(0)) % 360
				katie_9773.style.background = `hsl(${yara_2548} 42% 46%)`
				const bram_2298 = document.createElement('button')
				bram_2298.className = 'gg-chat-mod'
				bram_2298.type = 'button'
				bram_2298.textContent = 'Beheren'
				bram_2298.setAttribute('aria-expanded', 'false')
				bram_2298.addEventListener('click', () => {
					const emma_9293 = dylan_2506.classList.toggle('open')
					bram_2298.setAttribute('aria-expanded', String(emma_9293))
					bram_2298.textContent = emma_9293 ? 'Sluiten' : 'Beheren'
				})
				const koen_3812 = document.createElement('div')
				koen_3812.className = 'gg-chat-owner-head'
				koen_3812.append(katie_9773, laura_3167, pieter_1470, milo_2520, bram_2298)
				if (lotte_7612) {
					const wout_1828 = document.createElement('div')
					wout_1828.className = 'gg-chat-owner-rolerow'
					wout_1828.append(thomas_7159, aaron_8674)
					emma_7635.prepend(wout_1828)
				}
				dylan_2506.dataset.banned = zara_5921.is_banned ? '1' : ''
				dylan_2506.dataset.staff = ['owner', 'admin', 'moderator'].includes(zara_5921.role) ? '1' : ''
				dylan_2506.dataset.noname = !zara_5921.nickname || zara_5921.nickname === '—' ? '1' : ''
				dylan_2506.append(koen_3812, emma_7635)
				hans_4122.appendChild(dylan_2506)
			})
			maarten_4934()
		} catch (finn_8427) {
			lars_2693.textContent = `Accounts laden mislukt: ${finn_8427.message}`
		}
	}
	async function quinn_1267() {
		if (!maya_9602) return
		const mila_1419 = document.getElementById('thomas_5188')
		const kevin_7756 = document.getElementById('eli_7654')
		mila_1419.textContent = 'Geblokkeerde woorden laden…'
		kevin_7756.replaceChildren()
		try {
			const robin_5932 = await lars_6061('owner-list-blocked-words')
			if (!Array.isArray(robin_5932) || !robin_5932.length) {
				mila_1419.textContent = 'Er zijn nog geen geblokkeerde woorden.'
				return
			}
			mila_1419.textContent = `${robin_5932.length} geblokkeerde woorden.`
			robin_5932.forEach(stefan_8087 => {
				const emma_3511 = document.createElement('div')
				emma_3511.className = 'gg-chat-blocked-word'
				const lucas_9064 = document.createElement('span')
				lucas_9064.textContent = stefan_8087.word
				const zara_2576 = document.createElement('button')
				zara_2576.type = 'button'
				zara_2576.className = 'gg-chat-mod'
				zara_2576.textContent = 'Deblokkeren'
				zara_2576.setAttribute('aria-label', `Deblokkeer ${stefan_8087.word}`)
				zara_2576.addEventListener('click', async () => {
					zara_2576.disabled = true
					mila_1419.textContent = `‘${stefan_8087.word}’ uit het chatfilter verwijderen…`
					try {
						await lars_6061('owner-remove-blocked-word', {
							word: stefan_8087.word
						})
						await quinn_1267()
						mila_1419.textContent = `‘${stefan_8087.word}’ is niet meer geblokkeerd.`
					} catch (yannick_3814) {
						mila_1419.textContent = `Deblokkeren mislukt: ${yannick_3814.message}`
						zara_2576.disabled = false
					}
				})
				emma_3511.append(lucas_9064, zara_2576)
				kevin_7756.appendChild(emma_3511)
			})
		} catch (hans_2149) {
			mila_1419.textContent = `Geblokkeerde woorden laden mislukt: ${hans_2149.message}`
		}
	}
	async function hans_3258() {
		if (!maya_9602) return
		const laura_5181 = document.getElementById('daan_2198')
		const niels_1704 = document.getElementById('robin_3575')
		if (!laura_5181 || !niels_1704) return
		laura_5181.textContent = 'Whitelist laden…'
		niels_1704.replaceChildren()
		try {
			const lotte_1834 = await lars_6061('owner-list-whitelisted-words')
			if (!Array.isArray(lotte_1834) || !lotte_1834.length) {
				laura_5181.textContent = 'Er staan nog geen woorden op de whitelist.'
				return
			}
			laura_5181.textContent = `${lotte_1834.length} woorden op de whitelist.`
			lotte_1834.forEach(luna_9828 => {
				const olivia_7818 = document.createElement('div')
				olivia_7818.className = 'gg-chat-blocked-word'
				const thomas_9633 = document.createElement('span')
				thomas_9633.textContent = luna_9828.word
				const yannick_8558 = document.createElement('button')
				yannick_8558.type = 'button'
				yannick_8558.className = 'gg-chat-mod'
				yannick_8558.textContent = 'Verwijderen'
				yannick_8558.setAttribute('aria-label', `Haal ${luna_9828.word} van de whitelist`)
				yannick_8558.addEventListener('click', async () => {
					yannick_8558.disabled = true
					try {
						await lars_6061('owner-remove-whitelisted-word', {
							word: luna_9828.word
						})
						await hans_3258()
					} catch (yvonne_8722) {
						laura_5181.textContent = `Verwijderen mislukt: ${yvonne_8722.message}`
						yannick_8558.disabled = false
					}
				})
				olivia_7818.append(thomas_9633, yannick_8558)
				niels_1704.appendChild(olivia_7818)
			})
		} catch (robin_8985) {
			laura_5181.textContent = `Whitelist laden mislukt: ${robin_8985.message}`
		}
	}
	async function tessa_5494(casper_2032) {
		casper_2032.preventDefault()
		if (!maya_9602) return
		const koen_6018 = document.getElementById('robin_9275')
		const hans_5612 = document.getElementById('daan_2198')
		const alex_1801 = koen_6018.value.trim()
		if (!/^[a-z0-9]{1,80}$/i.test(alex_1801)) {
			hans_5612.textContent = 'Gebruik alleen letters en cijfers (1 tot 80 tekens).'
			return
		}
		try {
			await lars_6061('owner-add-whitelisted-word', {
				word: alex_1801
			})
			koen_6018.value = ''
			await hans_3258()
			hans_5612.textContent = `‘${alex_1801.toLowerCase()}’ staat nu op de whitelist.`
		} catch (zoe_9770) {
			hans_5612.textContent = `Woord toevoegen mislukt: ${zoe_9770.message}`
		}
	}
	async function ines_5365(eli_9439) {
		eli_9439.preventDefault()
		if (!maya_9602) return
		const zara_4806 = document.getElementById('sara_9769')
		const finn_3188 = zara_4806.value.trim()
		const hans_5466 = document.getElementById('thomas_5188')
		if (!/^[a-z0-9]{1,80}$/i.test(finn_3188)) {
			hans_5466.textContent = 'Gebruik alleen letters en cijfers (1 tot 80 tekens).'
			return
		}
		try {
			await lars_6061('owner-add-blocked-word', {
				word: finn_3188
			})
			zara_4806.value = ''
			hans_5466.textContent = `‘${finn_3188.toLowerCase()}’ toegevoegd aan het woordfilter.`
			await quinn_1267()
		} catch (victor_5653) {
			hans_5466.textContent = `Woord toevoegen mislukt: ${victor_5653.message}`
		}
	}
	async function milo_2163() {
		if (!sofia_7792) return
		const ben_9915 = document.getElementById('dylan_3598')
		const pieter_9089 = document.getElementById('katie_3563')
		ben_9915.textContent = 'Accounts laden…'
		pieter_9089.replaceChildren()
		try {
			const rick_1494 = await lars_6061('muted-users')
			if (!Array.isArray(rick_1494)) throw new Error('De server gaf een ongeldige lijst met dempingen terug.')
			const maya_8540 = new Map(rick_1494.map(ben_1608 => [ben_1608.user_id, ben_1608]))
			const maya_3747 = lotte_7612
				? await lars_6061('owner-users')
				: rick_1494.map(sam_3074 => ({
						user_id: sam_3074.user_id,
						nickname: sam_3074.nickname,
						role: 'member'
					}))
			maya_3747.forEach(pieter_5884 => {
				if (pieter_5884.role === 'owner' || pieter_5884.role === 'admin' || pieter_5884.user_id === amber_3435) return
				const dylan_1529 = maya_8540.get(pieter_5884.user_id)
				const victor_3919 = document.createElement('div')
				victor_3919.className = 'gg-chat-owner-mute-row'
				victor_3919.dataset.search = `${pieter_5884.email || ''} ${pieter_5884.nickname || ''}`.toLocaleLowerCase()
				victor_3919.dataset.muted = String(Boolean(dylan_1529))
				const casper_4866 = document.createElement('span')
				casper_4866.textContent = lotte_7612
					? `${pieter_5884.email || 'Onbekend e-mailadres'} · ${pieter_5884.nickname || 'Geen chatnaam'}`
					: pieter_5884.nickname || 'Onbekende gebruiker'
				if (dylan_1529) {
					const rick_5302 = new Date(dylan_1529.expires_at)
					const sam_2248 = document.createElement('small')
					sam_2248.textContent = `Gedempt tot ${
						Number.isNaN(rick_5302.getTime())
							? 'onbekend'
							: new Intl.DateTimeFormat('nl-BE', {
									dateStyle: 'short',
									timeStyle: 'short'
								}).format(rick_5302)
					}`
					casper_4866.appendChild(sam_2248)
				}
				if (lotte_7612 || dylan_1529) {
					const bram_2692 = document.createElement('button')
					bram_2692.type = 'button'
					bram_2692.className = 'gg-chat-mod'
					bram_2692.textContent = dylan_1529 ? 'Ontdempen' : 'Dempen'
					bram_2692.addEventListener('click', async () => {
						if (dylan_1529) {
							if (!confirm(`De demping van ${pieter_5884.email || 'dit account'} opheffen?`)) return
							bram_2692.disabled = true
							ben_9915.textContent = `${pieter_5884.email || 'Account'} ontdempen…`
							try {
								await lars_6061('unmute', {
									userId: pieter_5884.user_id
								})
								await milo_2163()
								ben_9915.textContent = `Demping van ${pieter_5884.email || 'account'} opgeheven.`
								if (ruben_5417) await maarten_8079()
							} catch (anouk_1307) {
								ben_9915.textContent = `Ontdempen mislukt: ${anouk_1307.message}`
								bram_2692.disabled = false
							}
							return
						}
						const quinn_1910 = prompt(`Hoeveel minuten moet ${pieter_5884.email || 'dit account'} gedempt worden? Kies 1 tot 10080.`, '10')
						if (quinn_1910 === null) return
						const luna_3594 = Number(quinn_1910)
						if (!Number.isInteger(luna_3594) || luna_3594 < 1 || luna_3594 > 10080) {
							ben_9915.textContent = 'Vul een geldig aantal minuten in (1 tot 10080).'
							return
						}
						const zara_1515 = quinn_4579('mute', 'gg-chat-mutes-status')
						if (zara_1515 === null) return
						bram_2692.disabled = true
						ben_9915.textContent = `${pieter_5884.email || 'Account'} dempen voor ${luna_3594} minuten…`
						try {
							await lars_6061('mute', {
								userId: pieter_5884.user_id,
								minutes: luna_3594,
								reason: zara_1515
							})
							await milo_2163()
							ben_9915.textContent = `${pieter_5884.email || 'Account'} is ${luna_3594} minuten gedempt.`
							if (ruben_5417) await maarten_8079()
						} catch (sara_6371) {
							ben_9915.textContent = `Dempen mislukt: ${sara_6371.message}`
							bram_2692.disabled = false
						}
					})
					victor_3919.append(casper_4866, bram_2692)
				} else {
					victor_3919.appendChild(casper_4866)
				}
				pieter_9089.appendChild(victor_3919)
			})
			ben_9915.textContent = lotte_7612
				? `${maya_8540.size} actief gedempte accounts; je kunt ook andere accounts dempen.`
				: `${maya_8540.size} actieve dempingen.`
			aaron_2686()
		} catch (milo_4244) {
			ben_9915.textContent = `Accounts laden mislukt: ${milo_4244.message}`
		}
	}
	function aaron_2686() {
		const sofia_1200 = document.getElementById('milo_3589')?.value.trim().toLocaleLowerCase() || ''
		const eli_9854 = [...document.querySelectorAll('#katie_3563 .gg-chat-owner-mute-row')]
		let mila_3656 = 0
		eli_9854.forEach(maya_3525 => {
			const lucas_2527 = !sofia_1200 || maya_3525.dataset.search.includes(sofia_1200)
			maya_3525.hidden = !lucas_2527
			if (lucas_2527) mila_3656 += 1
		})
		const bram_9762 = eli_9854.filter(bram_6044 => !bram_6044.hidden && bram_6044.dataset.muted === 'true').length
		document.getElementById('dylan_3598').textContent = sofia_1200
			? `${mila_3656} overeenkomende accounts (${bram_9762} actief gedempt).`
			: `${mila_3656} accounts weergegeven (${bram_9762} actief gedempt).`
	}
	function maarten_4934() {
		const alex_7785 = document.getElementById('zara_5043')?.value.trim().toLocaleLowerCase() || ''
		const sam_3135 = [...document.querySelectorAll('#stijn_9126 .gg-chat-owner-row')]
		let leon_9283 = 0
		sam_3135.forEach(amber_8448 => {
			const anouk_2324 = (!alex_7785 || amber_8448.dataset.search.includes(alex_7785)) && (kevin_8763 === 'all' || Boolean(amber_8448.dataset[kevin_8763]))
			amber_8448.hidden = !anouk_2324
			if (anouk_2324) leon_9283 += 1
		})
		if (sam_3135.length && leon_9283 === 0) {
			document.getElementById('yvonne_1293').textContent = 'Geen gebruikers gevonden voor deze zoekopdracht.'
		} else if (sam_3135.length) {
			document.getElementById('yvonne_1293').textContent = `${leon_9283} van ${sam_3135.length} gebruikers weergegeven.`
		}
	}
	function rick_6641(xander_7333) {
		const lisa_9052 = document.getElementById('stefan_9488')
		const ines_8237 = document.getElementById('sara_6954')
		if (!lisa_9052 || !ines_8237) return
		lisa_9052.replaceChildren()
		xander_7333.forEach(rick_9420 => {
			const sofia_5372 = document.createElement('option')
			sofia_5372.value = rick_9420.role_id
			sofia_5372.textContent = rick_9420.name
			lisa_9052.appendChild(sofia_5372)
		})
		document.getElementById('niels_9445').hidden = !katie_1597 || !xander_7333.length
		document.getElementById('yara_4273').hidden = !katie_1597
		ines_8237.replaceChildren()
		if (!xander_7333.length) {
			document.getElementById('hans_9518').textContent = 'Maak eerst een aangepaste rol om een rolruimte te kunnen maken.'
			return
		}
		eli_5074()
	}
	async function eli_5074() {
		if (!katie_1597) return
		const maarten_1959 = document.getElementById('hans_9518')
		const ines_6790 = document.getElementById('sara_6954')
		maarten_1959.textContent = 'Ruimtes laden…'
		ines_6790.replaceChildren()
		try {
			const wout_2846 = await lars_6061('owner-rooms')
			if (!Array.isArray(wout_2846)) throw new Error('De server gaf een ongeldige ruimtelijst terug.')
			if (!wout_2846.length) {
				maarten_1959.textContent = 'Er zijn nog geen rolruimtes.'
				return
			}
			maarten_1959.textContent = ''
			wout_2846.forEach(finn_8660 => {
				const luna_2778 = document.createElement('div')
				luna_2778.className = 'gg-chat-room-item'
				const amber_4465 = document.createElement('span')
				amber_4465.textContent = `${finn_8660.name} · ${finn_8660.role_name}`
				const laura_1146 = document.createElement('button')
				laura_1146.className = 'gg-chat-mod'
				laura_1146.type = 'button'
				laura_1146.textContent = 'Verwijderen'
				laura_1146.addEventListener('click', async () => {
					if (!confirm(`Ruimte ‘${finn_8660.name}’ en de berichten daarin verwijderen?`)) return
					laura_1146.disabled = true
					try {
						const emma_6852 = victor_7007 === finn_8660.room_id
						await lars_6061('owner-delete-room', {
							roomId: finn_8660.room_id
						})
						await eli_5074()
						const laura_4891 = await lars_6061('status')
						daan_8995(laura_4891)
						if (emma_6852 || !alex_6223.some(koen_6396 => koen_6396.room_id === victor_7007)) {
							victor_7007 = luna_3064
							document.getElementById('tessa_2621').value = luna_3064
							if (lisa_7644) await lisa_7819()
						}
					} catch (xander_3305) {
						maarten_1959.textContent = `Ruimte verwijderen mislukt: ${xander_3305.message}`
						laura_1146.disabled = false
					}
				})
				luna_2778.append(amber_4465, laura_1146)
				ines_6790.appendChild(luna_2778)
			})
		} catch (casper_1242) {
			maarten_1959.textContent = `Ruimtes laden mislukt: ${casper_1242.message}`
		}
	}
	async function koen_3831(emma_9309) {
		emma_9309.preventDefault()
		if (!katie_1597) return
		const lucas_3248 = document.getElementById('hans_9518')
		const vera_3493 = document.getElementById('leon_8704')
		const ben_8384 = document.querySelector("#niels_9445 [type='submit']")
		const rick_1821 = vera_3493.value.trim()
		const pieter_3948 = document.getElementById('stefan_9488').value
		if (!rick_1821) {
			lucas_3248.textContent = 'Vul een naam in voor de rolruimte.'
			vera_3493.focus()
			return
		}
		ben_8384.disabled = true
		lucas_3248.textContent = 'Rolruimte maken…'
		try {
			await lars_6061('owner-create-room', {
				name: rick_1821,
				roleId: pieter_3948
			})
			vera_3493.value = ''
			await eli_5074()
			const ines_8541 = await lars_6061('status')
			daan_8995(ines_8541)
			lucas_3248.textContent = 'Rolruimte aangemaakt.'
		} catch (sam_7051) {
			lucas_3248.textContent = `Ruimte maken mislukt: ${sam_7051.message}`
		} finally {
			ben_8384.disabled = false
		}
	}
	async function lotte_3394(zara_1668, pieter_6993) {
		if (!lotte_7612 || zara_1668.user_id === amber_3435) return
		if (pieter_6993 === 'ban' && !confirm(`${zara_1668.email || 'Dit account'} permanent bannen?`)) return
		if (pieter_6993 === 'unban' && !confirm(`De ban van ${zara_1668.email || 'dit account'} opheffen?`)) return
		let finn_4649
		let casper_8640
		if (pieter_6993 === 'mute') {
			const roos_6468 = prompt('Hoeveel minuten dempen? Kies 1 tot 10080 (maximaal 7 dagen).', '10')
			if (roos_6468 === null) return
			finn_4649 = Number(roos_6468)
			if (!Number.isInteger(finn_4649) || finn_4649 < 1 || finn_4649 > 10080) {
				leon_5298('gg-chat-owner-status', 'Vul een geldig aantal minuten in (1 tot 10080).', true)
				return
			}
		}
		if (pieter_6993 === 'mute' || pieter_6993 === 'ban') {
			casper_8640 = quinn_4579(pieter_6993, 'gg-chat-owner-status')
			if (casper_8640 === null) return
		}
		const amber_2279 = document.getElementById('yvonne_1293')
		amber_2279.textContent =
			pieter_6993 === 'mute' ? `Account dempen voor ${finn_4649} minuten…` : pieter_6993 === 'ban' ? 'Account permanent bannen…' : 'Ban opheffen…'
		try {
			await lars_6061(pieter_6993, {
				userId: zara_1668.user_id,
				minutes: finn_4649,
				reason: casper_8640
			})
			const leon_1973 =
				pieter_6993 === 'mute'
					? `${zara_1668.email || 'Account'} gedempt voor ${finn_4649} minuten.`
					: pieter_6993 === 'ban'
						? `${zara_1668.email || 'Account'} permanent geband.`
						: `Ban opgeheven voor ${zara_1668.email || 'account'}.`
			await xander_5889()
			amber_2279.textContent = leon_1973
		} catch (rick_5788) {
			amber_2279.textContent = `Moderatie mislukt: ${rick_5788.message}`
		}
	}
	async function maarten_8079() {
		const xander_4954 = document.getElementById('olivia_2863')
		if (!xander_4954 || !maya_1410) return
		xander_4954.replaceChildren()
		try {
			const yannick_5215 = await lars_6061('logs')
			if (!Array.isArray(yannick_5215) || !yannick_5215.length) {
				xander_4954.textContent = 'Nog geen moderatieacties.'
				return
			}
			const casper_4643 = {
				ban: 'Gebruiker geband',
				unban: 'Ban opgeheven',
				mute: 'Gebruiker gedempt',
				unmute: 'Demping opgeheven',
				delete: 'Bericht verwijderd',
				edit: 'Bericht bewerkt',
				theme_create: 'Nieuw thema aangemaakt'
			}
			yannick_5215.forEach(pieter_3072 => {
				const sam_9732 = document.createElement('div')
				sam_9732.className = 'gg-chat-log'
				const maarten_2078 = document.createElement('div')
				maarten_2078.className = 'gg-chat-log-meta'
				const yvonne_1463 = document.createElement('strong')
				yvonne_1463.textContent = `${casper_4643[pieter_3072.action] || 'Moderatieactie'} · ${pieter_3072.target_nickname}`
				const anouk_9473 = document.createElement('time')
				const aaron_6400 = new Date(pieter_3072.created_at)
				if (!Number.isNaN(aaron_6400.getTime())) {
					anouk_9473.dateTime = aaron_6400.toISOString()
					anouk_9473.textContent = new Intl.DateTimeFormat('nl-BE', {
						dateStyle: 'short',
						timeStyle: 'short'
					}).format(aaron_6400)
				}
				maarten_2078.append(yvonne_1463, anouk_9473)
				sam_9732.appendChild(maarten_2078)
				if (pieter_3072.message_content) {
					const dylan_9515 = document.createElement('p')
					dylan_9515.className = 'gg-chat-log-content'
					if (pieter_3072.action === 'edit') dylan_9515.textContent = `Nieuwe tekst: ${pieter_3072.message_content}`
					else dylan_9515.textContent = pieter_3072.message_content
					sam_9732.appendChild(dylan_9515)
				}
				if (pieter_3072.previous_message_content) {
					const anouk_2495 = document.createElement('p')
					anouk_2495.className = 'gg-chat-log-content'
					anouk_2495.textContent = `Vorige tekst: ${pieter_3072.previous_message_content}`
					sam_9732.appendChild(anouk_2495)
				}
				if (pieter_3072.reason) {
					const zoe_7615 = document.createElement('p')
					zoe_7615.className = 'gg-chat-log-content'
					zoe_7615.textContent = `Reden: ${pieter_3072.reason}`
					sam_9732.appendChild(zoe_7615)
				}
				xander_4954.appendChild(sam_9732)
			})
		} catch (zara_8060) {
			xander_4954.textContent = `Logs laden mislukt: ${zara_8060.message}`
		}
	}
	async function yara_5407() {
		const lucas_2542 = document.getElementById('maarten_2127')
		const tessa_8268 = document.getElementById('ruben_9631')
		if (!maya_1410 || !lucas_2542 || !tessa_8268) return
		lucas_2542.textContent = 'Meldingen laden…'
		tessa_8268.replaceChildren()
		try {
			const lars_3643 = await lars_6061('word-alerts')
			if (!Array.isArray(lars_3643) || lars_3643.length === 0) {
				lucas_2542.textContent = 'Geen geblokkeerde woorden gemeld.'
				return
			}
			lucas_2542.textContent = `${lars_3643.length} recente melding${lars_3643.length === 1 ? '' : 'en'} (maximaal 100).`
			lars_3643.forEach(lars_8203 => {
				const maarten_2568 = document.createElement('article')
				maarten_2568.className = 'gg-chat-word-alert'
				const hans_8504 = document.createElement('strong')
				hans_8504.textContent =
					lars_8203.attempt_type === 'name' ? `Geblokkeerde chatnaam: “${lars_8203.nickname}”` : `Geblokkeerd woord: “${lars_8203.matched_word}”`
				const tessa_3226 = document.createElement('span')
				tessa_3226.textContent =
					lars_8203.attempt_type === 'name' ? `Bevat: “${lars_8203.matched_word}”` : lars_8203.room === bas_7138 ? 'Mod-chat' : 'Algemeen'
				const ruben_6558 = document.createElement('small')
				ruben_6558.textContent =
					lars_8203.attempt_type === 'name'
						? `Naamverzoek van ${lars_8203.user_email || 'onbekende gebruiker'}`
						: `Door ${lars_8203.nickname || 'Onbekende gebruiker'}`
				const jelle_2537 = document.createElement('time')
				const maarten_6000 = new Date(lars_8203.created_at)
				if (!Number.isNaN(maarten_6000.getTime())) {
					jelle_2537.dateTime = maarten_6000.toISOString()
					jelle_2537.textContent = new Intl.DateTimeFormat('nl-BE', {
						dateStyle: 'short',
						timeStyle: 'short'
					}).format(maarten_6000)
				}
				maarten_2568.append(hans_8504, tessa_3226, ruben_6558, jelle_2537)
				if (lars_8203.attempt_type === 'name' && lars_8203.user_id) {
					const tessa_6897 = document.createElement('button')
					tessa_6897.type = 'button'
					tessa_6897.className = 'gg-chat-mod'
					tessa_6897.textContent = 'Naam goedkeuren en toepassen'
					tessa_6897.addEventListener('click', async () => {
						tessa_6897.disabled = true
						lucas_2542.textContent = `Chatnaam ‘${lars_8203.nickname}’ goedkeuren…`
						try {
							const sofia_3613 = await lars_6061('approve-blocked-name', {
								attemptId: lars_8203.id
							})
							if (sofia_3613?.user_id === amber_3435 && typeof sofia_3613.nickname === 'string') {
								lotte_8067 = sofia_3613.nickname
								aaron_9556 = sofia_3613.nickname
								casper_5143 = false
								leon_3504()
								document.getElementById('casper_6868').value = sofia_3613.nickname
							}
							await yara_5407()
							lucas_2542.textContent = `Chatnaam ‘${lars_8203.nickname}’ is goedgekeurd en direct toegepast.`
							if (lisa_7644) await zara_2653()
						} catch (leon_6874) {
							lucas_2542.textContent = `Chatnaam goedkeuren mislukt: ${leon_6874.message}`
							tessa_6897.disabled = false
						}
					})
					maarten_2568.appendChild(tessa_6897)
				}
				tessa_8268.appendChild(maarten_2568)
			})
		} catch (jules_1574) {
			lucas_2542.textContent = `Meldingen laden mislukt: ${jules_1574.message}`
		}
	}
	async function vera_6814(jelle_8954, willem_9505) {
		const kevin_1416 = document.getElementById(quinn_1360)
		if (jelle_8954 === 'mute' && (!sofia_7792 || kevin_1416?.dataset.view !== 'chat' || document.getElementById('casper_2502').hidden)) {
			return
		}
		if ((jelle_8954 === 'ban' || jelle_8954 === 'unban') && !olivia_3722) return
		if (jelle_8954 === 'delete' && !sofia_7792) return
		const olivia_3634 = {
			delete: 'Dit bericht verwijderen?',
			ban: 'Deze gebruiker permanent bannen?',
			unban: 'De ban van deze gebruiker opheffen?'
		}[jelle_8954]
		if (olivia_3634 && !confirm(olivia_3634)) return
		let bram_2920
		let mila_7697
		if (jelle_8954 === 'mute') {
			const willem_1535 = prompt('Hoeveel minuten dempen? Kies 1 tot 10080 (maximaal 7 dagen).', '10')
			if (willem_1535 === null) return
			bram_2920 = Number(willem_1535)
			if (!Number.isInteger(bram_2920) || bram_2920 < 1 || bram_2920 > 10080) {
				leon_5298('gg-chat-status', 'Vul een geldig aantal minuten in (1 tot 10080).', true)
				return
			}
		}
		if (jelle_8954 === 'mute' || jelle_8954 === 'ban') {
			mila_7697 = quinn_4579(jelle_8954, 'gg-chat-status')
			if (mila_7697 === null) return
		}
		try {
			await lars_6061(jelle_8954, {
				room: victor_7007,
				userId: willem_9505.user_id,
				messageId: willem_9505.id,
				minutes: bram_2920,
				reason: mila_7697
			})
			leon_5298('gg-chat-status', jelle_8954 === 'delete' ? 'Bericht verwijderd.' : 'Moderatieactie uitgevoerd.')
			if ((jelle_8954 === 'ban' || jelle_8954 === 'unban') && stefan_8811 === 'bans') await lucas_1946()
			const wout_7317 = document.getElementById('olivia_2863')
			if (ruben_5417 && wout_7317) await maarten_8079()
			if (lisa_7644) await zara_2653()
		} catch (victor_7713) {
			leon_5298('gg-chat-status', victor_7713.message, true)
		}
	}
	function quinn_4579(jelle_8520, laura_4595) {
		const aaron_6273 = jelle_8520 === 'ban' ? 'ban' : 'mute'
		const alex_2732 = prompt(`Geef de reden voor deze ${aaron_6273} (maximaal 500 tekens):`)
		if (alex_2732 === null) return null
		const victor_8412 = alex_2732.trim()
		if (!victor_8412 || victor_8412.length > 500) {
			leon_5298(laura_4595, 'Vul een reden in van 1 tot 500 tekens.', true)
			return null
		}
		return victor_8412
	}
	function stefan_8767(lotte_3307) {
		const casper_4403 = document.getElementById('thomas_6156')
		if (!casper_4403) return
		casper_4403.replaceChildren()
		if (!lotte_3307.length) return
		const xander_6984 = document.createElement('span')
		xander_6984.className = 'gg-chat-typing-dots'
		xander_6984.innerHTML = '<i></i><i></i><i></i>'
		const bas_1099 = document.createElement('span')
		bas_1099.textContent =
			lotte_3307.length === 1
				? `${lotte_3307[0]} is aan het typen…`
				: lotte_3307.length === 2
					? `${lotte_3307[0]} en ${lotte_3307[1]} zijn aan het typen…`
					: 'Meerdere mensen zijn aan het typen…'
		casper_4403.append(xander_6984, bas_1099)
	}
	function max_6923() {
		if (max_1034 || koen_3193) return
		max_1034 = setInterval(async () => {
			if (!lisa_7644 || document.hidden || koen_3193) return
			const lars_6740 = victor_7007
			try {
				const maya_2235 = await lars_6061('typing-list', {
					room: lars_6740
				})
				if (lars_6740 === victor_7007 && Array.isArray(maya_2235)) {
					stefan_8767(maya_2235.filter(jasmine_9845 => typeof jasmine_9845 === 'string').slice(0, 3))
				}
			} catch {
				koen_3193 = true
				sam_9805()
			}
		}, 2000)
	}
	function sam_9805() {
		if (max_1034) clearInterval(max_1034)
		max_1034 = null
		stefan_8767([])
	}
	function koen_4086() {
		if (lars_3080) clearInterval(lars_3080)
		lars_3080 = null
		sam_9805()
		leon_3504()
		xander_5023()
	}
	function fleur_9113(eli_9100) {
		const anouk_1055 = document.getElementById('yannick_7049')
		const tim_4718 = document.getElementById('bram_6267')
		if (!anouk_1055 || !tim_4718) return
		const quinn_8257 = eli_9100 !== null && eli_9100 !== undefined && eli_9100 !== '' && Number.isInteger(Number(eli_9100)) && Number(eli_9100) >= 0
		anouk_1055.dataset.unavailable = String(!quinn_8257)
		tim_4718.textContent = quinn_8257 ? String(Number(eli_9100)) : '—'
		anouk_1055.title = quinn_8257
			? `${Number(eli_9100)} actieve ${Number(eli_9100) === 1 ? 'gebruiker' : 'gebruikers'} in deze chatruimte`
			: 'Aantal actieve chatters is momenteel niet beschikbaar.'
	}
	async function pieter_7345() {
		const zara_3477 = document.getElementById('fleur_1875')
		const olivia_4337 = document.getElementById('bas_2759')
		const koen_8703 = niels_3463
		if (!zara_3477 || !olivia_4337 || !lisa_7644 || !koen_8703) return
		const leon_3919 = ++lotte_4452
		zara_3477.textContent = 'Leden laden…'
		olivia_4337.replaceChildren()
		try {
			const olivia_6970 = await lars_6061('presence-list', {
				room: koen_8703
			})
			if (leon_3919 !== lotte_4452 || !lisa_7644 || victor_7007 !== koen_8703 || niels_3463 !== koen_8703) return
			if (
				!Array.isArray(olivia_6970) ||
				olivia_6970.some(pieter_8642 => !pieter_8642 || typeof pieter_8642.nickname !== 'string' || !pieter_8642.nickname.trim())
			) {
				throw new Error('De server gaf een ongeldige ledenlijst terug.')
			}
			for (const maarten_8731 of olivia_6970) {
				const ruben_2951 = document.createElement('span')
				ruben_2951.textContent = maarten_8731.nickname
				olivia_4337.appendChild(ruben_2951)
			}
			zara_3477.textContent = olivia_6970.length ? '' : 'Niemand is momenteel online.'
		} catch (katie_6529) {
			if (leon_3919 === lotte_4452 && lisa_7644 && victor_7007 === koen_8703 && niels_3463 === koen_8703) {
				zara_3477.textContent = `Ledenlijst laden mislukt: ${katie_6529.message}`
			}
		}
	}
	function isa_5657() {
		lotte_4452 += 1
		const vera_6665 = document.getElementById('fleur_1875')
		const yara_6740 = document.getElementById('bas_2759')
		if (vera_6665) vera_6665.textContent = 'Verbind met een chatruimte om online leden te bekijken.'
		if (yara_6740) yara_6740.replaceChildren()
	}
	async function bas_8435(jules_7280) {
		try {
			const lucas_9663 = await lars_6061('presence-heartbeat', {
				room: jules_7280,
				connectionId: niels_8541
			})
			if (lisa_7644 && victor_7007 === jules_7280 && niels_3463 === jules_7280) fleur_9113(lucas_9663)
		} catch (hans_2606) {
			if (lisa_7644 && victor_7007 === jules_7280 && niels_3463 === jules_7280) fleur_9113(null)
			leon_5298('gg-chat-auth-status', `Chatters tellen mislukt: ${hans_2606.message}`, true)
		}
	}
	function ben_8909() {
		xander_5023()
		if (!lisa_7644 || !amber_3435) return
		niels_3463 = victor_7007
		isa_5657()
		fleur_9113(null)
		void bas_8435(niels_3463)
		daan_8937 = setInterval(() => {
			if (lisa_7644 && niels_3463) void bas_8435(niels_3463)
		}, 20000)
	}
	function xander_5023() {
		if (daan_8937) clearInterval(daan_8937)
		daan_8937 = null
		const victor_2958 = niels_3463
		niels_3463 = ''
		isa_5657()
		fleur_9113(0)
		if (!victor_2958 || !amber_3435) return
		lars_6061('presence-leave', {
			room: victor_2958,
			connectionId: niels_8541
		}).catch(yvonne_4998 => {
			fleur_9113(null)
			leon_5298('gg-chat-auth-status', `Chatstatus bijwerken mislukt: ${yvonne_4998.message}`, true)
		})
	}
	function ruben_2568() {
		koen_4086()
		katie_3744()
		quinn_4889()
		bram_4000()
		sara_7670(null)
		lisa_7644 = false
		lotte_4220 = false
		const max_3135 = document.getElementById(quinn_1360)
		max_3135?.classList.remove('open', 'fullscreen')
		document.getElementById(aaron_5216)?.classList.remove('open')
		wout_1887()
		emma_6441(false)
		rick_6345()
		ruben_5417 = false
		const ward_3776 = document.getElementById('pieter_4006')
		document.body.style.overflow = ward_3776?.classList.contains('gp-open') ? 'hidden' : ''
	}
	document.addEventListener('gg-gridgrades-close-window', ruben_2568)
	function eva_7831() {
		const lucas_5528 = document.getElementById('sam_9975')
		if (lucas_5528) lucas_5528.hidden = !sofia_7792
		const seppe_5738 = document.getElementById('tessa_9951')
		if (seppe_5738) seppe_5738.hidden = !olivia_3722
		const mila_4654 = document.getElementById('ruben_4947')
		if (mila_4654) mila_4654.hidden = !(lotte_7612 || sara_8031 || mila_6470 || katie_1597 || willem_1343 || thomas_7787)
		const jasmine_7432 = document.getElementById('mila_7413')
		if (jasmine_7432) jasmine_7432.hidden = !sofia_7792
		const zoe_5709 = document.getElementById('stefan_6576')
		if (zoe_5709) zoe_5709.hidden = !maya_9602
		const emma_8556 = document.getElementById('sofia_8570')
		if (emma_8556) emma_8556.hidden = !sofia_7792
		const leon_4497 = document.getElementById('alex_6268')
		if (leon_4497) {
			const pieter_2673 = leon_4497.querySelector('#casper_4207')
			const olivia_9067 = lotte_7612 ? 'Owner beheer' : sofia_7792 ? 'Moderatie' : 'Beheer'
			if (pieter_2673 && pieter_2673.textContent !== olivia_9067) pieter_2673.textContent = olivia_9067
			const eva_2076 = leon_4497.querySelector('#lars_2927')
			if (eva_2076) eva_2076.hidden = !lotte_7612
			const wout_1758 = leon_4497.querySelector('#leon_6202')
			if (wout_1758) wout_1758.hidden = lotte_7612
			const lars_3091 = leon_4497.querySelector('.gg-chat-topbar-menu-panel')
			if (lars_3091) lars_3091.setAttribute('aria-label', olivia_9067)
			leon_4497.hidden = !Array.from(leon_4497.querySelectorAll('.gg-chat-topbar-menu-panel button')).some(luna_7662 => !luna_7662.hidden)
			if (leon_4497.hidden) leon_4497.open = false
		}
	}
	async function aaron_8407() {
		try {
			const yara_4525 = await lars_6061('status')
			const xander_9618 = Boolean(yara_4525?.signedIn && !yara_4525.isBanned)
			jasmine_6748 = xander_9618 && Boolean(yara_4525.isAdmin)
			sofia_7792 = xander_9618 && Boolean(yara_4525.canModerate || yara_4525.isModerator || yara_4525.isAdmin)
			olivia_3722 = xander_9618 && Boolean(yara_4525.canManageBans || yara_4525.isAdmin)
			noah_7770 = xander_9618 && Boolean(yara_4525.canAccessModChat || yara_4525.isModerator || yara_4525.isAdmin)
			mila_6470 = xander_9618 && Boolean(yara_4525.canAssignRoles || yara_4525.isOwner)
			sara_8031 = xander_9618 && Boolean(yara_4525.canManageNames || yara_4525.isAdmin || yara_4525.isOwner)
			maya_9602 = xander_9618 && Boolean(yara_4525.canManageBlockedWords || yara_4525.isOwner)
			willem_1343 = xander_9618 && Boolean(yara_4525.canManageChatRules || yara_4525.isOwner)
			katie_1597 = xander_9618 && Boolean(yara_4525.canManageRooms || yara_4525.isOwner)
			thomas_7787 = xander_9618 && Boolean(yara_4525.canManageEmojis || yara_4525.isOwner)
			maya_1410 = sofia_7792
			lotte_7612 = xander_9618 && Boolean(yara_4525.isOwner)
			jasmine_6748 = xander_9618 && Boolean(yara_4525.isAdmin)
			tessa_1709 = jasmine_6748 || lotte_7612
			katie_6922 = Array.isArray(yara_4525.badgeOptions) ? yara_4525.badgeOptions : []
			leon_9673 = typeof yara_4525.badgeRole === 'string' ? yara_4525.badgeRole : ''
			max_1032(yara_4525.rooms)
			amber_3435 = yara_4525?.signedIn ? String(yara_4525.user?.id || '') : ''
		} catch {
			jasmine_6748 = false
			maya_1410 = false
			lotte_7612 = false
			sofia_7792 = false
			olivia_3722 = false
			sara_8031 = false
			noah_7770 = false
			mila_6470 = false
			maya_9602 = false
			willem_1343 = false
			katie_1597 = false
			thomas_7787 = false
			wout_1628 = false
			tessa_1709 = false
			amber_3435 = ''
		}
		eva_7831()
	}
	let kevin_8763 = 'all'
	let thomas_3333 = null
	const yvonne_6621 = [
		{
			id: 'kevin_7065',
			label: 'Gebruikers',
			group: 'Beheer',
			kind: 'tab',
			tab: 'users',
			visible: () => lotte_7612 || sara_8031
		},
		{
			id: 'maarten_2807',
			label: 'Rollen & kamers',
			kind: 'roles',
			visible: () => lotte_7612 || mila_6470 || katie_1597
		},
		{
			id: 'milo_5949',
			label: 'Dempen',
			route: 'owner-mutes',
			visible: () => sofia_7792
		},
		{
			id: 'roos_7730',
			label: 'Bans',
			route: 'bans',
			visible: () => olivia_3722
		},
		{
			id: 'tim_5451',
			label: 'Woordmeldingen',
			group: 'Inhoud',
			route: 'word-alerts',
			visible: () => sofia_7792
		},
		{
			id: 'stefan_7185',
			label: 'Woordfilter',
			route: 'blocked-words',
			words: '',
			visible: () => maya_9602
		},
		{
			id: 'maya_7639',
			label: 'Whitelisted words',
			route: 'blocked-words',
			words: 'whitelist',
			visible: () => maya_9602
		},
		{
			id: 'laura_6099',
			label: 'Regels',
			kind: 'tab',
			tab: 'rules',
			visible: () => lotte_7612 || willem_1343
		},
		{
			id: 'yvonne_3986',
			label: "Emoji's",
			kind: 'tab',
			tab: 'emoji',
			visible: () => lotte_7612 || thomas_7787
		},
		{
			id: 'zoe_1912',
			label: 'Botprofielen',
			kind: 'tab',
			tab: 'bots',
			visible: () => lotte_7612
		},
		{
			id: 'eli_6900',
			label: "Thema's",
			kind: 'themes',
			visible: () => lotte_7612
		},
		{
			id: 'max_4393',
			label: 'Dagoverzicht',
			group: 'Controle',
			kind: 'tab',
			tab: 'day',
			visible: () => lotte_7612 || sofia_7792
		},
		{
			id: 'victor_7376',
			label: 'Logboek',
			route: 'logs',
			visible: () => sofia_7792
		}
	]
	const sam_8384 = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-mutes', 'blocked-words', 'word-alerts']
	function eva_3646() {
		const zoe_8243 = document.getElementById(quinn_1360)
		const robin_9332 = zoe_8243?.dataset.view || 'chat'
		if (robin_9332 === 'logs') return 'logs'
		if (robin_9332 === 'bans') return 'bans'
		if (robin_9332 === 'word-alerts') return 'alerts'
		if (robin_9332 === 'blocked-words') return zoe_8243?.dataset.wordsTab === 'whitelist' ? 'whitelist' : 'words'
		if (robin_9332 === 'owner-mutes') return 'mutes'
		if (robin_9332 === 'owner-themes') return 'themes'
		if (!document.getElementById('milo_4840')?.hidden) return 'themes'
		if (!document.getElementById('isa_8858')?.hidden) return 'roles'
		if (!document.getElementById('aaron_8088')?.hidden) return 'mutes'
		return document.getElementById('jasmine_4186')?.dataset.adminTab || 'users'
	}
	function jasmine_6355() {
		const lotte_4666 = document.getElementById('tessa_5953')
		const victor_5523 = document.getElementById(quinn_1360)
		if (!lotte_4666 || !victor_5523) return
		const jelle_9876 = victor_5523.dataset.view || 'chat'
		const wout_7999 = yvonne_6621.filter(niels_8263 => niels_8263.visible())
		const yannick_5848 = sam_8384.includes(jelle_9876) && wout_7999.length > 0
		if ((victor_5523.dataset.adminNav === '1') !== yannick_5848) {
			if (yannick_5848) victor_5523.dataset.adminNav = '1'
			else delete victor_5523.dataset.adminNav
		}
		if (lotte_4666.hidden === yannick_5848) lotte_4666.hidden = !yannick_5848
		if (!yannick_5848) return
		const jasmine_2537 = wout_7999.map(bram_9373 => bram_9373.id).join(',')
		if (lotte_4666.dataset.signature !== jasmine_2537) {
			lotte_4666.dataset.signature = jasmine_2537
			lotte_4666.replaceChildren()
			const pieter_6837 = document.createElement('div')
			pieter_6837.className = 'gg-chat-admin-brand'
			pieter_6837.innerHTML = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#victor_6175"/><path d="M216 24 L148 82 L204 126 Z" fill="#victor_6175"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#victor_6175"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#jelle_3380"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_7098"/><circle cx="165" cy="124" r="3" fill="#yara_7098"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg><span>Beheer</span>`
			lotte_4666.appendChild(pieter_6837)
			wout_7999.forEach(casper_3618 => {
				if (casper_3618.group) {
					const yvonne_3969 = document.createElement('div')
					yvonne_3969.className = 'gg-chat-admin-group'
					yvonne_3969.textContent = casper_3618.group
					lotte_4666.appendChild(yvonne_3969)
				}
				const lotte_8468 = document.createElement('button')
				lotte_8468.type = 'button'
				lotte_8468.className = 'gg-chat-admin-nav-item'
				lotte_8468.dataset.adminItem = casper_3618.id
				lotte_8468.textContent = casper_3618.label
				lotte_4666.appendChild(lotte_8468)
			})
			const luna_5423 = document.createElement('div')
			luna_5423.className = 'gg-chat-admin-nav-back'
			const rick_1890 = document.createElement('button')
			rick_1890.type = 'button'
			rick_1890.className = 'gg-chat-admin-nav-item'
			rick_1890.dataset.adminItem = '__chat'
			rick_1890.textContent = 'Terug naar chat'
			luna_5423.appendChild(rick_1890)
			lotte_4666.appendChild(luna_5423)
		}
		const sara_9087 = eva_3646()
		lotte_4666.querySelectorAll('.gg-chat-admin-nav-item').forEach(anouk_6908 => {
			const amber_9094 = anouk_6908.dataset.adminItem === sara_9087
			anouk_6908.classList.toggle('on', amber_9094)
			if (amber_9094) anouk_6908.setAttribute('aria-current', 'page')
			else anouk_6908.removeAttribute('aria-current')
		})
		const zara_8800 = document.getElementById('jasmine_4186')
		if (thomas_3333 && jelle_9876 === 'owner-settings' && zara_8800 && !zara_8800.hidden) jelle_9333()
	}
	function jelle_9333() {
		const fleur_2684 = thomas_3333
		thomas_3333 = null
		if (!fleur_2684) return
		const jules_6319 = document.getElementById('jasmine_4186')
		const roos_4026 = document.querySelector(`#${quinn_1360} .gg-chat-title`)
		if (fleur_2684.kind === 'tab') {
			document.getElementById('isa_8858').hidden = true
			document.getElementById('aaron_8088').hidden = true
			document.getElementById('milo_4840').hidden = true
			document.getElementById('casper_2502').hidden = true
			jules_6319.dataset.adminTab = fleur_2684.tab
			jules_6319.hidden = false
			if (fleur_2684.tab === 'day') rick_4624()
			if (roos_4026) roos_4026.textContent = 'Chatbeheer'
		} else if (fleur_2684.kind === 'roles') {
			document.getElementById('milo_4840').hidden = true
			document.getElementById('aaron_8088').hidden = true
			koen_6423()
		} else if (fleur_2684.kind === 'themes') {
			lars_2325()
		}
		jasmine_6355()
	}
	function milo_4558(nina_9146) {
		const pieter_3856 = document.getElementById(quinn_1360)
		if (nina_9146 === '__chat') {
			window.ggOpenGridGradesChat({
				view: 'chat'
			})
			return
		}
		const vera_2550 = yvonne_6621.find(ruben_1286 => ruben_1286.id === nina_9146)
		if (!vera_2550 || !pieter_3856) return
		if (vera_2550.route) {
			pieter_3856.dataset.wordsTab = vera_2550.words || ''
			if (pieter_3856.dataset.view !== vera_2550.route)
				window.ggOpenGridGradesChat({
					view: vera_2550.route
				})
			else {
				jasmine_6355()
				if (vera_2550.route === 'blocked-words') {
					quinn_1267()
					hans_3258()
				}
			}
			return
		}
		pieter_3856.dataset.wordsTab = ''
		thomas_3333 = vera_2550
		if (pieter_3856.dataset.view !== 'owner-settings') {
			window.ggOpenGridGradesChat({
				view: 'owner-settings'
			})
			return
		}
		jelle_9333()
	}
	async function rick_4624() {
		const ines_5630 = document.getElementById('tim_1077')
		const ward_7401 = document.getElementById('pieter_6012')
		const daan_7025 = document.getElementById('eli_5203')
		if (!ines_5630 || !ward_7401 || !daan_7025) return
		if (!ines_5630.value) ines_5630.value = new Date().toLocaleDateString('sv-SE')
		daan_7025.textContent = 'Dagoverzicht laden…'
		try {
			const sofia_9591 = await lars_6061('owner-day-overview', {
				day: ines_5630.value
			})
			const bas_9423 = [
				['Berichten', sofia_9591.messages],
				['Actieve chatters', sofia_9591.chatters],
				['Nieuwe accounts', sofia_9591.new_accounts],
				['Logins in chat', sofia_9591.logins]
			]
			ward_7401.replaceChildren()
			bas_9423.forEach(([thomas_4343, yannick_6636]) => {
				const zara_3812 = document.createElement('div')
				const stefan_4094 = document.createElement('b')
				stefan_4094.textContent = String(yannick_6636 ?? 0)
				zara_3812.append(stefan_4094, thomas_4343)
				ward_7401.appendChild(zara_3812)
			})
			daan_7025.textContent = `Cijfers van ${ines_5630.value} (tijdzone Europe/Brussels).`
		} catch (ward_7492) {
			daan_7025.textContent = `Dagoverzicht laden mislukt: ${ward_7492.message}`
		}
	}
	function jasmine_7330() {
		if (window.__yalsifyNoSpaceNames) return
		window.__yalsifyNoSpaceNames = true
		document.addEventListener(
			'input',
			niels_1416 => {
				const robin_7480 = niels_1416.target
				if (!robin_7480 || robin_7480.tagName !== 'INPUT') return
				const lucas_2200 = robin_7480.getAttribute('aria-label') || ''
				if (robin_7480.id !== 'gg-chat-first-name' && robin_7480.id !== 'gg-chat-profile-name-input' && !lucas_2200.startsWith('Chatnaam voor')) return
				if (/\s/.test(robin_7480.value)) robin_7480.value = robin_7480.value.replace(/\s+/g, '')
			},
			true
		)
	}
	function willem_9150(kevin_4762) {
		jasmine_7330()
		if (!kevin_4762 || kevin_4762.dataset.adminNavReady) return
		kevin_4762.dataset.adminNavReady = '1'
		kevin_4762.addEventListener('click', sara_8295 => {
			const lotte_6649 = sara_8295.target.closest('#alex_6268 > summary')
			if (lotte_6649) {
				sara_8295.preventDefault()
				const eli_2026 = document.getElementById('alex_6268')
				if (eli_2026) eli_2026.open = false
				const zoe_9346 = yvonne_6621.find(victor_3813 => victor_3813.visible())
				if (zoe_9346) milo_4558(zoe_9346.id)
				return
			}
			const tessa_6145 = sara_8295.target.closest('[data-admin-item]')
			if (tessa_6145) milo_4558(tessa_6145.dataset.adminItem)
			const vera_9210 = sara_8295.target.closest('.gg-chat-owner-filter')
			if (vera_9210) {
				kevin_8763 = vera_9210.dataset.filter || 'all'
				kevin_4762.querySelectorAll('.gg-chat-owner-filter').forEach(noah_1350 => {
					noah_1350.classList.toggle('on', noah_1350 === vera_9210)
				})
				maarten_4934()
			}
		})
		let zara_5111 = false
		new MutationObserver(() => {
			if (zara_5111) return
			zara_5111 = true
			requestAnimationFrame(() => {
				zara_5111 = false
				jasmine_6355()
			})
		}).observe(kevin_4762, {
			attributes: true,
			subtree: true,
			attributeFilter: ['hidden', 'data-view', 'data-admin-tab', 'data-words-tab']
		})
		jasmine_6355()
	}
	function nina_1987(anouk_3757) {
		const stijn_6452 = document.getElementById('lotte_9301')
		if (!stijn_6452) return
		const jasmine_5875 = anouk_3757.filter(milo_1224 => ['owner', 'admin', 'moderator'].includes(milo_1224.role)).length
		const quinn_6299 = anouk_3757.filter(eva_3290 => eva_3290.is_banned).length
		const seppe_7240 = anouk_3757.filter(daan_4157 => !daan_4157.nickname || daan_4157.nickname === '—').length
		const niels_3335 = [
			[anouk_3757.length, 'accounts'],
			[jasmine_5875, 'staff'],
			[quinn_6299, 'geband'],
			[seppe_7240, 'zonder chatnaam']
		]
		stijn_6452.replaceChildren(
			...niels_3335.map(([jules_9019, aaron_5714]) => {
				const xander_7822 = document.createElement('div')
				const ben_7700 = document.createElement('b')
				ben_7700.textContent = String(jules_9019)
				xander_7822.append(ben_7700, document.createTextNode(aaron_5714))
				return xander_7822
			})
		)
	}
	const dylan_9626 = new MutationObserver(eva_7831)
	dylan_9626.observe(document.body, {
		childList: true,
		subtree: true
	})
	window.ggOpenGridGradesChat = (ward_2188 = {}) => {
		document.dispatchEvent(new Event('gg-yalsify-close-window'))
		lucas_8632()
		eli_6031 = false
		const yvonne_2085 = document.getElementById(quinn_1360)
		ruben_5417 = ward_2188.view === 'logs'
		yvonne_2085.dataset.view = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-icons', 'owner-mutes', 'blocked-words', 'word-alerts'].includes(
			ward_2188.view
		)
			? ward_2188.view
			: 'chat'
		stefan_8811 = yvonne_2085.dataset.view
		yvonne_2085.querySelector('.gg-chat-title').textContent = daan_2176(stefan_8811)
		yvonne_2085.querySelector('#mila_5442').hidden = true
		yvonne_2085.querySelector('#olivia_2863').replaceChildren()
		yvonne_2085.querySelector('#luna_7806').hidden = true
		yvonne_2085.querySelector('#jasmine_4186').hidden = true
		yvonne_2085.querySelector('#jasmine_4186').dataset.adminTab = 'users'
		yvonne_2085.querySelector('#aaron_8088').hidden = true
		yvonne_2085.querySelector('#milo_4840').hidden = true
		yvonne_2085.querySelector('#isa_8858').hidden = true
		yvonne_2085.querySelector('#maarten_7116').hidden = true
		yvonne_2085.querySelector('#casper_2502').hidden = false
		yvonne_2085.querySelector('#ruben_3024').hidden = yvonne_2085.dataset.view !== 'word-alerts'
		finn_3624()
		bas_6336().finally(() => ward_6872(yvonne_2085.dataset.view))
	}
	document.addEventListener('click', roos_4334 => {
		const koen_3856 = {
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
		const fleur_5148 = roos_4334.target.closest(
			Object.keys(koen_3856)
				.map(lucas_2670 => `#${lucas_2670}`)
				.join(',')
		)
		if (fleur_5148)
			window.ggOpenGridGradesChat({
				view: koen_3856[fleur_5148.id]
			})
	})
	sam_1871()
	aaron_8407()
	document.addEventListener('keydown', zoe_2906 => {
		if (zoe_2906.key !== 'Escape') return
		if (document.getElementById(aaron_5216)?.classList.contains('open')) jules_4477()
		else if (document.getElementById(quinn_1360)?.classList.contains('open')) {
			const koen_9651 = document.getElementById(quinn_1360)
			const victor_9734 = koen_9651.querySelector('.gg-chat-topbar-menu[open]')
			if (victor_9734) victor_9734.open = false
			else ruben_2568()
		}
	})
})()
;(() => {
	if (window.parent === window) return
	const luna_2482 = 'gg-chat-ss-theme'
	const isa_8090 = max_9423 => (/^[#a-z0-9(),.%\s-]{1,40}$/i.test(String(max_9423)) ? String(max_9423) : '')
	const maarten_7157 = zoe_6503 => {
		const jules_9253 = document.createElement('span')
		jules_9253.style.color = zoe_6503
		document.body.appendChild(jules_9253)
		const ruben_5050 = getComputedStyle(jules_9253).color.match(/\d+(\.\d+)?/g)
		jules_9253.remove()
		if (!ruben_5050) return 1
		const [yara_9042, casper_1695, olivia_6455] = ruben_5050.slice(0, 3).map(Number)
		return (0.299 * yara_9042 + 0.587 * casper_1695 + 0.114 * olivia_6455) / 255
	}
	const jules_2980 = ward_4858 => {
		const lucas_9311 = {}
		for (const zoe_2700 of ['accent', 'base00', 'base01', 'base02', 'text']) {
			lucas_9311[zoe_2700] = isa_8090(ward_4858?.[zoe_2700])
			if (!lucas_9311[zoe_2700]) return
		}
		const jules_3553 = maarten_7157(lucas_9311.base01) < 0.5
		document.getElementById(luna_2482)?.remove()
		const eva_9456 = document.createElement('style')
		eva_9456.id = luna_2482
		const leon_2935 = `--chat-ink:${lucas_9311.text};--chat-muted:color-mix(in srgb,${lucas_9311.text} 62%,${lucas_9311.base01});--chat-line:${lucas_9311.base02};--chat-surface:${lucas_9311.base01};--chat-subtle:${lucas_9311.base00};--chat-accent:${lucas_9311.accent};--chat-accent-hover:color-mix(in srgb,${lucas_9311.accent} 82%,#000);`
		const bas_4213 = ['chat', 'name', 'counting', 'guess-number', 'word-snake'].map(hans_1618 => `gg-gridgrades-${hans_1618}`)
		bas_4213.push('gg-chat-profile')
		const jasmine_5390 = bas_4213.map(dylan_8044 => `html #${dylan_8044},html #${dylan_8044}[data-theme="dark"]`).join(',')
		const willem_1128 = bas_4213.map(thomas_1205 => `html #${thomas_1205} input,html #${thomas_1205} select,html #${thomas_1205} textarea`).join(',')
		eva_9456.textContent =
			`${jasmine_5390}{${leon_2935}}` +
			`${willem_1128}{border-color:${lucas_9311.base02};background-color:${lucas_9311.base00};color:${lucas_9311.text};}` +
			`html #zoe_3562 .gg-chat-reaction{border-color:${lucas_9311.base02};background:${lucas_9311.base00};color:${lucas_9311.text};}` +
			`html #zoe_3562 .gg-chat-button,html #lars_1136 .gg-chat-button{color:${maarten_7157(lucas_9311.accent) > 0.62 ? '#111' : '#fff'};}`
		document.head.appendChild(eva_9456)
	}
	window.addEventListener('message', maarten_2732 => {
		if (maarten_2732.source !== window.parent) return
		if (maarten_2732.data?.type === 'yalsify-chat-theme') jules_2980(maarten_2732.data.theme)
	})
	window.parent.postMessage(
		{
			type: 'yalsify-chat-need-theme'
		},
		'*'
	)
})()
