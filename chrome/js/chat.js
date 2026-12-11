'use strict'
;(async () => {
	const dylan_8858 = await new Promise(willem_1805 => {
		chrome.storage.local.get(
			{
				yalsify_extension_enabled: true
			},
			ward_9511 => {
				willem_1805(ward_9511.yalsify_extension_enabled !== false)
			}
		)
	})
	if (!dylan_8858) return
	const leon_9326 = 'yalsify_chat_settings'
	const eva_8727 = 'yalsify_chat_theme'
	const vera_3068 = 'algemeen'
	const olivia_9980 = 'mod'
	const roos_3761 = 'gg-gridgrades-chat'
	const amber_6241 = 'gg-gridgrades-counting'
	const aaron_1936 = 'gg-gridgrades-guess-number'
	const robin_2949 = 'gg-gridgrades-word-snake'
	const yara_5043 = 'gg-gridgrades-name'
	const jasmine_6335 = {
		system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
		arial: 'Arial, Helvetica, sans-serif',
		georgia: 'Georgia, "Times New Roman", serif',
		verdana: 'Verdana, Geneva, sans-serif',
		trebuchet: '"Trebuchet MS", sans-serif',
		monospace: '"Courier New", monospace'
	}
	let vera_9094 = null
	let zara_2895 = null
	let wout_4420 = false
	let nina_9985 = null
	let katie_1873 = false
	let robin_7163 = null
	let alex_2559 = false
	let ward_5140 = null
	let milo_1097 = ''
	let quinn_4259 = 0
	const hans_5280 =
		globalThis.crypto?.randomUUID?.() ||
		'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, seppe_3752 => {
			const maarten_4712 = Math.floor(Math.random() * 16)
			return (seppe_3752 === 'x' ? maarten_4712 : (maarten_4712 & 0x3) | 0x8).toString(16)
		})
	let kevin_5131 = false
	let luna_9638 = false
	let wout_1093 = false
	let alex_1622 = ''
	let lotte_3479 = false
	let aaron_4291 = false
	let thomas_9954 = false
	let bram_3331 = false
	let jules_9323 = false
	let victor_3425 = false
	let eva_4728 = false
	let sara_1752 = false
	let zoe_1200 = false
	let eva_6281 = false
	let jules_3492 = false
	let laura_5136 = false
	let ines_3225 = false
	let alex_6226 = false
	let sara_2197 = ''
	let tessa_2065 = ''
	let anouk_2296 = true
	let hans_5930 = true
	let anouk_9677 = true
	let ben_5438 = ''
	let eli_1012 = false
	let lars_6789 = false
	let finn_4539 = vera_3068
	let zoe_9134 = false
	let finn_7435 = false
	let kevin_8112 = false
	let jelle_9132 = false
	let quinn_3465 = 'light'
	let roos_8664 = ''
	let milo_5711 = true
	let olivia_6590 = false
	let tessa_2211 = false
	let lucas_2785 = false
	let robin_7124 = ''
	let rick_8732 = ''
	let jelle_5086 = ''
	let lars_9187 = ''
	let olivia_9498 = ''
	let lars_2780 = null
	let yara_1236 = 0
	let zoe_1668 = 0
	let sofia_7345 = false
	let laura_6817 = []
	let rick_5407 = null
	let nina_4350 = null
	let mila_4327 = null
	let lisa_5839 = null
	let jasmine_8202 = null
	let nina_6118 = []
	let yannick_6490 = false
	const stijn_8472 = Array.isArray(globalThis.YALSIFY_UNICODE_EMOJI)
		? globalThis.YALSIFY_UNICODE_EMOJI.map(([olivia_1821, yara_3702, jules_2566]) => ({
				emoji: olivia_1821,
				name: olivia_1821 === '😭' ? 'sob' : yara_3702,
				group: jules_2566
			}))
		: []
	const yannick_7177 = new Map(stijn_8472.map(({emoji: jasmine_5256, name: ines_4692}) => [ines_4692, jasmine_5256]))
	const pieter_7661 = {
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
	Object.entries(pieter_7661).forEach(([vera_2506, ben_1098]) => yannick_7177.set(vera_2506, ben_1098))
	const eva_9418 = new Set(stijn_8472.map(({emoji: kevin_9156}) => kevin_9156))
	const eli_7714 = new Set(stijn_8472.map(({name: stijn_5380}) => stijn_5380))
	const maya_2523 = [
		...stijn_8472.map(({name: wout_2734, emoji: noah_6744, group: daan_9927}) => ({
			emoji: noah_6744,
			name: wout_2734,
			search: `${wout_2734} ${daan_9927}`.toLocaleLowerCase(),
			display: `:${wout_2734}:`,
			value: noah_6744
		})),
		...Array.from(pieter_7661, ([thomas_5933, max_3501]) => ({
			emoji: max_3501,
			name: thomas_5933,
			search: thomas_5933.toLocaleLowerCase(),
			display: `:${thomas_5933}:`,
			value: max_3501
		})).filter(daan_9176 => !eli_7714.has(daan_9176.name))
	]
	const leon_2106 = [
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
	let maarten_6438 = []
	let zoe_5182 = ''
	let quinn_9939 = []
	let maya_8170 = []
	let robin_7526 = false
	let jules_8542 = []
	let katie_9906 = 0
	let jules_7801 = [
		{
			room_id: vera_3068,
			name: 'Algemeen'
		}
	]
	let vera_5400 = Promise.resolve()
	let yannick_5107 = null
	let vera_6609 = false
	let koen_5417 = 'chat'
	async function seppe_4028(luna_9400 = false) {
		if (!lars_6789) return
		robin_7526 = luna_9400
		document.getElementById('leon_9139').textContent = luna_9400 ? 'Terug naar chat' : 'Terug naar Chatbeheer'
		document.getElementById('mila_2950').hidden = true
		document.getElementById('sam_1096').hidden = true
		document.getElementById('eli_8800').hidden = true
		document.getElementById('sam_2317').hidden = true
		document.getElementById('casper_6383').hidden = false
		document.querySelector(`#${roos_3761} .gg-chat-title`).textContent = 'Yalsify · Thema-bibliotheek'
		lisa_5803()
		await tessa_8605()
	}
	function eli_7397() {
		document.getElementById('casper_6383').hidden = true
		if (robin_7526) {
			document.getElementById('mila_2950').hidden = false
			document.querySelector(`#${roos_3761} .gg-chat-title`).textContent = 'Yalsify-chat'
			robin_7526 = false
		} else {
			document.getElementById('sam_1096').hidden = false
			document.querySelector(`#${roos_3761} .gg-chat-title`).textContent = 'Yalsify · Chatbeheer'
		}
	}
	async function tessa_8605() {
		const willem_8042 = document.getElementById('victor_7209')
		const ward_1002 = document.getElementById('luna_3604')
		willem_8042.textContent = 'Thema’s laden…'
		ward_1002.replaceChildren()
		try {
			maya_8170 = await eli_5309('owner-profile-themes-list')
			if (!Array.isArray(maya_8170)) throw new Error('De server gaf geen geldige thema’s terug.')
			willem_8042.textContent = maya_8170.length ? '' : 'Er zijn nog geen thema’s.'
			maya_8170.forEach(fleur_8443 => {
				const jelle_9972 = document.createElement('div')
				jelle_9972.className = 'gg-chat-theme-row'
				const robin_7539 = document.createElement('div')
				const maarten_5317 = document.createElement('span')
				maarten_5317.className = 'gg-chat-theme-name'
				maarten_5317.textContent = fleur_8443.name
				const hans_8850 = document.createElement('small')
				hans_8850.className = 'gg-chat-theme-state'
				hans_8850.textContent = fleur_8443.is_visible ? 'Zichtbaar voor iedereen' : 'Verborgen'
				maarten_5317.appendChild(hans_8850)
				const olivia_7280 = document.createElement('div')
				olivia_7280.className = 'gg-chat-theme-swatches'
				;[fleur_8443.navigation, fleur_8443.background].forEach(luna_9245 => {
					const thomas_3472 = document.createElement('span')
					thomas_3472.className = 'gg-chat-theme-swatch'
					if (/^#[0-9a-f]{6}$/i.test(luna_9245)) thomas_3472.style.backgroundColor = luna_9245
					olivia_7280.appendChild(thomas_3472)
				})
				robin_7539.append(maarten_5317, olivia_7280)
				const eli_2958 = document.createElement('div')
				eli_2958.className = 'gg-chat-theme-actions'
				;[
					['edit', 'Aanpassen'],
					['visibility', fleur_8443.is_visible ? 'Verbergen voor iedereen' : 'Publiceren voor iedereen'],
					['delete', 'Verwijderen']
				].forEach(([maarten_9909, wout_3350]) => {
					const olivia_7259 = document.createElement('button')
					olivia_7259.className = 'gg-chat-mod'
					olivia_7259.type = 'button'
					olivia_7259.dataset.themeAction = maarten_9909
					olivia_7259.dataset.themeId = fleur_8443.id
					olivia_7259.textContent = wout_3350
					eli_2958.appendChild(olivia_7259)
				})
				jelle_9972.append(robin_7539, eli_2958)
				ward_1002.appendChild(jelle_9972)
			})
		} catch (roos_4587) {
			willem_8042.textContent = `Thema’s laden mislukt: ${roos_4587.message}`
		}
	}
	function lisa_5803() {
		const roos_3016 = document.getElementById('jelle_7696')
		if (!roos_3016) return
		roos_3016.reset()
		document.getElementById('finn_2761').value = ''
		document.getElementById('jules_3510').checked = true
		document.getElementById('victor_7209').textContent = ''
	}
	async function lucas_4258(amber_1499) {
		amber_1499.preventDefault()
		if (!lars_6789) return
		const bram_1827 = document.getElementById('victor_7209')
		const ward_4120 = document.getElementById('tessa_8075')
		ward_4120.disabled = true
		bram_1827.textContent = 'Thema opslaan…'
		try {
			await eli_5309('owner-profile-themes-save', {
				id: document.getElementById('finn_2761').value,
				name: document.getElementById('finn_6636').value,
				navigation: document.getElementById('yara_8230').value,
				background: document.getElementById('tessa_4825').value,
				font: document.getElementById('casper_4661').value,
				isVisible: document.getElementById('jules_3510').checked
			})
			lisa_5803()
			await tessa_8605()
			bram_1827.textContent = 'Thema opgeslagen.'
		} catch (roos_2748) {
			bram_1827.textContent = `Thema opslaan mislukt: ${roos_2748.message}`
		} finally {
			ward_4120.disabled = false
		}
	}
	async function ruben_1908(wout_4613) {
		const seppe_5635 = wout_4613.target.closest('[data-theme-action]')
		if (!seppe_5635 || !lars_6789) return
		const niels_5290 = maya_8170.find(luna_6317 => luna_6317.id === seppe_5635.dataset.themeId)
		if (!niels_5290) return
		if (seppe_5635.dataset.themeAction === 'edit') {
			document.getElementById('finn_2761').value = niels_5290.id
			document.getElementById('finn_6636').value = niels_5290.name
			document.getElementById('yara_8230').value = niels_5290.navigation
			document.getElementById('tessa_4825').value = niels_5290.background
			document.getElementById('casper_4661').value = niels_5290.font
			document.getElementById('jules_3510').checked = niels_5290.is_visible
			document.getElementById('finn_6636').focus()
			return
		}
		const yannick_3281 = document.getElementById('victor_7209')
		if (seppe_5635.dataset.themeAction === 'visibility') {
			try {
				await eli_5309('owner-profile-themes-save', {
					id: niels_5290.id,
					name: niels_5290.name,
					navigation: niels_5290.navigation,
					background: niels_5290.background,
					font: niels_5290.font,
					isVisible: !niels_5290.is_visible
				})
				await tessa_8605()
			} catch (jules_2447) {
				yannick_3281.textContent = `Thema aanpassen mislukt: ${jules_2447.message}`
			}
			return
		}
		if (seppe_5635.dataset.themeAction === 'delete' && confirm(`Thema "${niels_5290.name}" verwijderen?`)) {
			yannick_3281.textContent = 'Thema verwijderen…'
			try {
				await eli_5309('owner-profile-themes-delete', {
					id: niels_5290.id
				})
				await tessa_8605()
				yannick_3281.textContent = 'Thema verwijderd.'
			} catch (lisa_9623) {
				yannick_3281.textContent = `Thema verwijderen mislukt: ${lisa_9623.message}`
			}
		}
	}
	function bram_8481() {
		if (document.getElementById(roos_3761)) return
		const fleur_3043 = document.createElement('style')
		fleur_3043.id = `${roos_3761}-style`
		fleur_3043.textContent = `
      #${roos_3761} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#hans_7598;--chat-surface:#maya_9149;
        --chat-subtle:#eva_3087;--chat-accent:#eva_7652;--chat-accent-hover:#maarten_9806;
        position:fixed;inset:0;z-index:100001;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.48);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }

      #${roos_3761}[data-theme="dark"] {
        --chat-ink:#jelle_5054;--chat-muted:#lisa_8750;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#quinn_4613;--chat-accent-hover:#lars_2747;
      }
      #${roos_3761}[data-theme="dark"] .gg-chat-card { border-color:#37414f;box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${roos_3761}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${roos_3761}[data-theme="dark"] .gg-chat-close { border-color:var(--chat-line);background:var(--chat-surface);color:var(--chat-muted); }
      #${roos_3761}[data-theme="dark"] .gg-chat-close:hover { border-color:#4a5667;background:#2a3441;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-input,
      #${roos_3761}[data-theme="dark"] .gg-chat-owner-row select { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-input::placeholder { color:#8995a5; }
      #${roos_3761}[data-theme="dark"] .gg-chat-messages,
      #${roos_3761}[data-theme="dark"] .gg-chat-word-alert-list,
      #${roos_3761}[data-theme="dark"] .gg-chat-logs { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${roos_3761}[data-theme="dark"] .gg-chat-messages { background:var(--chat-surface); }
      #${roos_3761}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${roos_3761}[data-theme="dark"] .gg-chat-content,
      #${roos_3761}[data-theme="dark"] .gg-chat-log-content { color:#stijn_2498; }
      #${roos_3761}[data-theme="dark"] .gg-chat-time,
      #${roos_3761}[data-theme="dark"] .gg-chat-owner-account small { color:#vera_3395; }
      #${roos_3761}[data-theme="dark"] .gg-chat-mod { border-color:#414c5b;background:#252f3b;color:#noah_3149; }
      #${roos_3761}[data-theme="dark"] .gg-chat-mod:hover { border-color:#536174;background:#303b49; }
      #${roos_3761}[data-theme="dark"] .gg-chat-userbar { border-color:var(--chat-line);background:#1a222c;color:var(--chat-muted); }
      #${roos_3761}[data-theme="dark"] .gg-chat-admin-tools { border-color:var(--chat-line); }
      #${roos_3761}[data-theme="dark"] .gg-chat-word-alert,
      #${roos_3761}[data-theme="dark"] .gg-chat-log { border-color:var(--chat-line); }
      #${roos_3761}[data-theme="dark"] .gg-chat-word-alert small,
      #${roos_3761}[data-theme="dark"] .gg-chat-log-meta { color:var(--chat-muted); }
      #${roos_3761}[data-theme="dark"] #katie_2449:not([hidden]) { color:var(--chat-muted); }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-status.error { color:#yara_9972; }
      #${roos_3761}.open { display:flex; }
      #${roos_3761}.fullscreen { padding:0; }
      #${yara_5043} {
        --chat-accent:#eva_7652;--chat-accent-hover:#maarten_9806;
        position:fixed;inset:0;z-index:100002;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#202938;
      }
      #${yara_5043}.open { display:flex; }
      #${yara_5043} * { box-sizing:border-box; }
      #${yara_5043} [hidden] { display:none !important; }
      .gg-chat-name-card {
        width:min(410px,100%);padding:24px;border:1px solid #anouk_9427;border-radius:12px;
        background:#yara_5242;box-shadow:0 18px 55px rgba(16,24,40,.24);
      }
      .gg-chat-name-card h2 { margin:0 0 8px;font-size:1.2rem; }
      .gg-chat-name-card p { margin:0 0 16px;color:#697586;font-size:.9rem;line-height:1.45; }
      .gg-chat-name-card .gg-chat-input { width:100%;margin-bottom:12px; }
      .gg-chat-name-card .gg-chat-button {
        display:block;width:100%;min-height:38px;margin-top:2px;
        border:1px solid #eva_7652;border-radius:5px;background:#eva_7652;color:#yara_5242;
        font:inherit;font-size:.84rem;font-weight:600;cursor:pointer;
      }
      .gg-chat-name-card .gg-chat-button:hover:not(:disabled) { border-color:#maarten_9806;background:#maarten_9806; }
      #${yara_5043}[data-step="rules"] .gg-chat-name-card { padding:0;overflow:hidden;background:#maya_9149; }
      .gg-chat-rules-top { display:flex;align-items:center;gap:16px;padding:22px 28px;background:#2b2f36;color:#sofia_6091; }
      .gg-chat-rules-top svg { width:62px;height:auto;flex:none;filter:drop-shadow(0 4px 0 rgba(0,0,0,.25)); }
      .gg-chat-name-card .gg-chat-rules-top h2 { margin:0;color:#yara_5242;font-size:1.5rem;font-weight:800;letter-spacing:-.02em; }
      .gg-chat-name-card .gg-chat-rules-top p { margin:2px 0 0;color:#niels_1733;font-size:.88rem; }
      .gg-chat-rules-list { flex:1;min-height:0;max-height:min(46vh,420px);overflow:auto;margin:0;padding:8px 28px 4px;list-style:none; }
      .gg-chat-rules-list li { display:flex;align-items:flex-start;gap:14px;padding:13px 0;border-bottom:1px solid #hans_7598;color:#22252b;font-size:.95rem;line-height:1.45;overflow-wrap:anywhere; }
      .gg-chat-rules-list li:last-child { border-bottom:0; }
      .gg-chat-rules-list li b { flex:none;display:grid;width:27px;height:27px;place-items:center;border-radius:50%;background:#eva_7652;color:#yara_5242;font-size:.8rem; }
      .gg-chat-rules-list li span { padding-top:3px; }
      .gg-chat-rules-foot { display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 28px 22px; }
      #${yara_5043}[data-step="rules"] .gg-chat-rules-foot #leon_3572 { width:auto;flex:none; }
      .gg-chat-rules-foot .gg-chat-rules-countdown { margin:0 !important;flex:1 1 180px;color:#8b8479 !important;font-size:.8rem !important;text-align:left !important; }
      #${yara_5043}[data-step="rules"] .gg-chat-rules-foot #leon_3572 { align-self:auto;border-color:#eva_7652;background:#eva_7652;opacity:1; }
      #${yara_5043}[data-step="rules"] .gg-chat-rules-foot #leon_3572:hover:not(:disabled) { border-color:#maarten_9806;background:#maarten_9806; }
      #${yara_5043}[data-step="rules"] .gg-chat-rules-foot #leon_3572:disabled { border-color:#mila_4925;background:#mila_4925;color:#9d958a;opacity:1; }
      .gg-chat-rules-copy { min-height:130px;max-height:min(48vh,430px);overflow:auto;margin:12px 0;padding:16px;border:1px solid #lars_2091;border-radius:8px;background:#stefan_8542;color:#354154;font-size:.88rem;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere; }
      .gg-chat-name-card textarea { width:100%;min-height:130px;resize:vertical;padding:9px;border:1px solid #dylan_2160;border-radius:5px;font:inherit;font-size:.82rem;line-height:1.45; }
      .gg-chat-name-card .gg-chat-rules-countdown { min-height:1.2em;margin:8px 0;color:#697586;text-align:center;font-size:.8rem; }
      .gg-chat-name-card .gg-chat-button:disabled { cursor:wait;opacity:.58; }
      #${yara_5043}[data-step="rules"] .gg-chat-name-card { width:min(600px,calc(100vw - 32px));max-height:min(82vh,700px);display:flex;flex-direction:column; }
      #${yara_5043}[data-step="rules"] #zara_8215 { display:flex;min-height:0;flex-direction:column; }
      #${yara_5043}[data-step="rules"] #zara_8215 > p { margin-bottom:8px; }
      #${yara_5043}[data-step="rules"] .gg-chat-rules-copy { flex:1; }
      #${yara_5043}[data-step="rules"] #leon_3572 { align-self:flex-end;min-width:190px;min-height:40px;border-radius:7px; }
      #${yara_5043}[data-step="rules"] .gg-chat-rules-countdown { text-align:left; }
      #alex_4535 { position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(24,32,45,.5);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#202938; }
      #alex_4535.open { display:flex; }
      #alex_4535 * { box-sizing:border-box; }
      #alex_4535 [hidden] { display:none !important; }

      .gg-chat-profile-card {
        position:relative;
        width:min(460px,100%);max-height:calc(100vh - 32px);overflow:auto;
        border-radius:12px;background:var(--profile-background,#yara_5242);color:var(--profile-text,#202938);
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
        background:linear-gradient(135deg,var(--profile-color,#eva_7652) 0%,var(--profile-background,#6b8fd6) 100%);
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
        border-radius:50%;border:4px solid var(--profile-background,#yara_5242);
        background:var(--avatar-color,#4267a8);
        color:#yara_5242;font-size:1.3rem;font-weight:700;line-height:1;
        text-align:center;object-fit:cover;
        box-shadow:0 1px 4px rgba(0,0,0,.16);
      }

      #alex_4535 .gg-chat-profile-close {
        position:absolute;top:12px;right:12px;z-index:1;
        width:32px;height:32px;border:1px solid rgba(255,255,255,.55);border-radius:50%;
        background:rgba(17,24,39,.58);color:#yara_5242;
        font-size:18px;line-height:1;cursor:pointer;
        display:grid;place-items:center;
        backdrop-filter:blur(4px);
      }
      #alex_4535 .gg-chat-profile-close:hover { background:rgba(17,24,39,.78); }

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
        background:var(--profile-color,#eva_7652);color:var(--profile-action-text,#yara_5242);
        font:inherit;font-size:.78rem;font-weight:600;cursor:pointer;
        transition:opacity .15s;
      }
      .gg-chat-profile-save:hover { opacity:.88; }
      #alex_4535 .gg-chat-profile-content > .gg-chat-profile-save { justify-self:start;min-height:32px;padding:6px 12px;font-size:.75rem;line-height:1.2; }
      .gg-chat-profile-save:disabled,.gg-chat-profile-edit button:disabled { cursor:wait;opacity:.5; }

      .gg-chat-profile-card.is-editing { width:min(560px,100%); }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section {
        padding:20px;border-color:#ben_4291;border-radius:14px;background:#yara_5242;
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
      .gg-chat-profile-edit textarea[name="bio"] { min-height:88px;padding:9px;border:1px solid #isa_9054;border-radius:6px;background:#yara_5242;color:#202938;font:inherit;font-weight:400;resize:vertical; }
      .gg-chat-profile-setting-heading { display:flex;align-items:center;gap:7px;margin:0;color:#344054;font-size:.82rem;font-weight:650; }
      .gg-chat-profile-setting-icon {
        display:grid;width:24px;height:24px;flex:none;place-items:center;
        border:1px solid #katie_4875;border-radius:7px;background:#stijn_8575;color:#eva_7652;
      }
      .gg-chat-profile-setting-icon svg { display:block;width:14px;height:14px; }
      .gg-chat-profile-edit input[type="text"],
      .gg-chat-profile-edit textarea {
        width:100%;min-height:42px;padding:9px 11px;
        border:1px solid #isa_9054;border-radius:9px;
        background:#yara_5242;color:#101828;font:inherit;font-size:.86rem;
        outline:none;
        transition:border-color .15s,box-shadow .15s;
      }
      .gg-chat-profile-edit input[type="text"]:focus,
      .gg-chat-profile-edit textarea:focus,
      .gg-chat-profile-edit select:focus {
        border-color:#quinn_4613;box-shadow:0 0 0 3px rgba(255,82,14,.13);
      }
      .gg-chat-profile-edit textarea { min-height:66px;resize:vertical; }
      .gg-chat-profile-edit input[type="color"] {
        width:100%;height:42px;padding:5px;
        border:1px solid #isa_9054;border-radius:9px;background:#yara_5242;cursor:pointer;
      }
      .gg-chat-profile-edit select {
        width:100%;min-height:42px;padding:8px 10px;
        border:1px solid #isa_9054;border-radius:9px;
        background:#yara_5242;color:#101828;font:inherit;font-size:.84rem;
        outline:none;
      }
      .gg-chat-profile-edit-appearance,
      .gg-chat-profile-photo {
        display:grid;gap:10px;padding:14px;
        border:1px solid #kevin_6154;border-radius:12px;background:#sofia_3129;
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
        margin-right:9px;padding:7px 10px;border:1px solid #isa_9054;border-radius:7px;
        background:#yara_5242;color:#344054;font:inherit;font-weight:600;cursor:pointer;
      }
      .gg-chat-profile-photo-preview { width:60px;height:60px;border-radius:50%;object-fit:cover;border:2px solid #yara_5242;box-shadow:0 1px 4px rgba(16,24,40,.16); }
      .gg-chat-profile-photo-preview.gg-chat-avatar-fallback { display:grid;place-items:center;font-size:.9rem; }
      .gg-chat-profile-status-notice { margin:0;color:#667085;font-size:.74rem;line-height:1.45; }
      .gg-chat-profile-role-list { display:grid;gap:5px;max-height:130px;overflow:auto; }
      .gg-chat-profile-role-list label { display:flex;align-items:center;gap:7px;color:var(--profile-text,#374151);font-size:.76rem; }
      .gg-chat-profile-message { min-height:1em;color:#667085;font-size:.74rem;line-height:1.4; }
      .gg-chat-profile-card.is-editing { background:#yara_5242;color:#202938; }
      .gg-chat-profile-card.is-editing .gg-chat-profile-section h3,
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit label,
      .gg-chat-profile-card.is-editing .gg-chat-profile-photo strong,
      .gg-chat-profile-card.is-editing .gg-chat-profile-banner-section strong {
        color:#374151;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-setting-heading { color:#344054; }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-profile-save {
        min-height:42px;padding:9px 16px;border-radius:9px;
        background:#eva_7652;color:#yara_5242;font-size:.84rem;font-weight:650;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-mod {
        min-height:40px;padding:8px 12px;border:1px solid #isa_9054;border-radius:9px;
        background:#yara_5242;color:#344054;font-size:.78rem;font-weight:600;
      }
      .gg-chat-profile-card.is-editing .gg-chat-profile-edit .gg-chat-mod:hover {
        border-color:#jules_4467;background:#amber_6862;color:#maarten_9806;
      }
      .gg-chat-profile-edit-actions {
        position:sticky;bottom:0;z-index:2;display:flex;justify-content:flex-end;gap:8px;
        margin:0 -20px -20px;padding:12px 20px 14px;border-top:1px solid #yara_1646;
        background:rgba(255,255,255,.96);backdrop-filter:blur(8px);
      }
      .gg-chat-profile-edit-actions .gg-chat-profile-message {
        min-width:0;flex:1;margin-right:auto;align-self:center;overflow-wrap:anywhere;
      }
      .gg-chat-profile-trigger { padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:inherit;cursor:pointer; }
      .gg-chat-profile-trigger:hover { text-decoration:underline;text-decoration-color:#9ca3af;text-underline-offset:2px; }

      .gg-chat-profile-banner-section {
        display:grid;gap:10px;padding:14px;
        border:1px solid #kevin_6154;border-radius:12px;background:#sofia_3129;
      }
      .gg-chat-profile-banner-preview { width:100%;height:92px;object-fit:cover;border-radius:9px;display:block; }
      .gg-chat-profile-banner-actions { display:grid;gap:8px;align-items:start; }
      .gg-chat-profile-banner-note { margin:-6px 0 0;color:#667085;font-size:.74rem;line-height:1.45; }

      @media(max-width:480px) {
        #alex_4535 { padding:8px; }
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
      .gg-chat-block-screen { position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:32px;background:#2b2f36;color:#sofia_6091;text-align:center;overflow:auto;font-family:inherit; }
      .gg-chat-block-screen[hidden] { display:none; }
      .gg-chat-block-rossi { width:clamp(120px,20vw,190px);height:auto;filter:drop-shadow(0 6px 0 rgba(0,0,0,.25)); }
      .gg-chat-block-screen h3 { margin:6px 0 0;font-size:clamp(1.8rem,5vw,3rem);font-weight:800;color:#yara_5242; }
      .gg-chat-block-screen p { margin:0;font-size:clamp(.95rem,2vw,1.2rem);line-height:1.5;max-width:560px;color:#xander_2991; }
      .gg-chat-block-timer { display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:6px 26px;margin:14px 0 6px; }
      .gg-chat-block-unit { display:flex;align-items:baseline;gap:7px; }
      .gg-chat-block-unit strong { font-variant-numeric:tabular-nums;font-size:clamp(2.4rem,9vw,5rem);line-height:1;font-weight:800;color:#laura_1618; }
      .gg-chat-block-unit span { font-size:clamp(.9rem,2vw,1.2rem);color:#xander_2991; }
      .gg-chat-block-reason { margin-top:8px !important;padding-left:12px;border-left:3px solid #eva_7652;text-align:left;color:#sofia_6091 !important; }
      .gg-chat-block-reason[hidden] { display:none; }
      .gg-chat-block-screen .gg-chat-button { margin-top:18px; }
      .gg-chat-auth .gg-chat-auth-provider { background:var(--chat-surface) !important;border-color:var(--chat-line) !important;color:var(--chat-ink) !important; }
      .gg-chat-auth .gg-chat-auth-provider:hover:not(:disabled) { background:var(--chat-subtle) !important;border-color:#maya_6916 !important; }
      .gg-chat-auth .gg-chat-auth-provider--github { background:#24292f !important;border-color:#24292f !important;color:#yara_5242 !important; }
      .gg-chat-auth .gg-chat-auth-provider--github:hover:not(:disabled) { background:#3b424a !important;border-color:#3b424a !important; }
      .gg-chat-auth .gg-chat-auth-provider--discord { background:#5865f2 !important;border-color:#5865f2 !important;color:#yara_5242 !important; }
      .gg-chat-auth .gg-chat-auth-provider--discord:hover:not(:disabled) { background:#4752c4 !important;border-color:#4752c4 !important; }
      .gg-chat-close { padding:0 !important;font-size:0 !important; }
      .gg-chat-close svg { display:block;pointer-events:none; }
      .gg-chat-block-close { position:absolute;top:16px;right:16px;border-color:#4a5160 !important;background:#353a44 !important;color:#sofia_6091 !important; }
      .gg-chat-restriction { padding:10px 12px;border:1px solid #katie_4351;border-radius:6px;background:#alex_4972;color:#8a2730;font-size:.8rem;line-height:1.45;white-space:pre-wrap; }
      #${roos_3761} * { box-sizing:border-box; }
      .gg-chat-card {
        width:min(980px,100%);height:min(840px,calc(100vh - 24px));max-height:94vh;
        min-height:min(500px,calc(100vh - 32px));display:flex;flex-direction:column;overflow:hidden;
        border:1px solid var(--chat-line);border-radius:14px;background:var(--chat-surface);
        color:var(--chat-ink);box-shadow:0 18px 55px rgba(16,24,40,.24);
      }
      #${roos_3761}.fullscreen .gg-chat-card { width:100%;height:100%;max-height:none;min-height:0;border:0;border-radius:0; }
      .gg-chat-head { display:flex;align-items:center;gap:9px;flex:none;padding:13px 17px;border-bottom:1px solid var(--chat-line); }
      .gg-chat-presence { position:relative;display:inline-flex;flex:none;align-items:center;gap:6px;margin-right:auto;padding:4px 7px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-subtle);color:var(--chat-muted);font:inherit;font-size:.69rem;font-weight:600;text-align:left;line-height:normal;white-space:nowrap;cursor:help; }
      .gg-chat-presence-icon { display:block;width:14px;height:14px;flex:none; }
      .gg-chat-presence-tooltip { position:absolute;top:calc(100% + 7px);left:0;z-index:10;display:none;width:max-content;min-width:190px;max-width:min(320px,calc(100vw - 40px));max-height:240px;overflow:auto;padding:10px 12px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-ink);box-shadow:0 8px 24px rgba(16,24,40,.18);white-space:normal; }
      .gg-chat-presence:hover .gg-chat-presence-tooltip,.gg-chat-presence:focus .gg-chat-presence-tooltip { display:block; }
      .gg-chat-presence-tooltip strong { display:block;margin-bottom:6px;font-size:.75rem; }
      .gg-chat-presence-tooltip-status { display:block;color:var(--chat-muted);font-size:.75rem; }
      .gg-chat-presence-tooltip-list { display:grid;gap:4px;font-size:.78rem; }
      .gg-chat-title { flex:1;font-size:.96rem;font-weight:600;color:var(--chat-ink); }
      #${roos_3761}[data-view="chat"] .gg-chat-title { display:none; }
      #${roos_3761}[data-view="chat"] .gg-chat-head { justify-content:flex-end; }
      .gg-chat-theme { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer; }
      .gg-chat-theme:hover { border-color:#maya_6916;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-theme svg { width:16px;height:16px; }
      .gg-chat-theme-setting { display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 11px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle); }
      .gg-chat-theme-setting-copy { display:grid;gap:3px; }
      .gg-chat-theme-setting-copy strong { color:var(--chat-ink);font-size:.76rem;font-weight:600; }
      .gg-chat-theme-setting-status { color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-room-setting { display:grid;gap:6px; }
      .gg-chat-room-setting > strong { color:var(--chat-ink);font-size:.76rem;font-weight:600; }
      .gg-chat-theme-setting .gg-chat-theme { position:relative;width:44px;height:26px;margin:0;padding:0;border-radius:999px;background:#maya_4792;transition:background .15s,border-color .15s; }
      .gg-chat-theme-setting .gg-chat-theme:hover { border-color:#ben_8518;background:#katie_8906; }
      .gg-chat-theme-setting .gg-chat-theme svg { display:none; }
      .gg-chat-theme-setting .gg-chat-theme::after { position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#yara_5242;box-shadow:0 1px 3px rgba(0,0,0,.2);content:"";transition:transform .15s; }
      #${roos_3761}[data-theme="dark"] .gg-chat-theme-setting .gg-chat-theme { border-color:var(--chat-accent);background:var(--chat-accent); }
      #${roos_3761}[data-theme="dark"] .gg-chat-theme-setting .gg-chat-theme::after { transform:translateX(18px); }
      .gg-chat-topbar-menu { position:relative;width:140px;flex:0 0 140px; }
      .gg-chat-topbar-menu-toggle { display:inline-flex;width:100%;min-width:0;align-items:center;gap:7px;min-height:40px;padding:0 12px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.72rem;white-space:nowrap;list-style:none;user-select:none;cursor:pointer; }
      .gg-chat-topbar-menu-toggle:hover,.gg-chat-topbar-menu[open] > .gg-chat-topbar-menu-toggle { border-color:#maya_6916;background:var(--chat-subtle);color:var(--chat-ink); }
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
      .gg-chat-settings-toggle:hover,.gg-chat-settings-toggle[aria-expanded="true"] { border-color:#maya_6916;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-settings-toggle svg { display:block;width:19px;height:19px; }
      .gg-chat-settings-panel { position:absolute;top:calc(100% + 6px);right:17px;z-index:3;display:grid;width:min(290px,calc(100vw - 48px));max-height:75vh;overflow:auto;gap:12px;padding:14px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-surface);color:var(--chat-ink);box-shadow:0 8px 24px rgba(16,24,40,.18); }
      .gg-chat-settings-panel[hidden] { display:none !important; }
      .gg-chat-head { position:relative; }
      .gg-chat-settings-panel > strong { font-size:.84rem;font-weight:600; }
      .gg-chat-preference { display:grid;gap:5px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-preference input[type="text"] { width:100%;height:34px;padding:0 9px;border:1px solid #dylan_2160;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.8rem; }
      .gg-chat-preference input[type="file"] { max-width:100%;font-size:.7rem; }
      .gg-chat-preference input[type="text"]:disabled { opacity:.7;cursor:not-allowed; }
      .gg-chat-preference input[type="color"] { width:100%;height:34px;padding:3px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface);cursor:pointer; }
      .gg-chat-preference-check { display:flex;align-items:center;gap:8px;color:var(--chat-ink);font-size:.76rem;cursor:pointer; }
      .gg-chat-preference-check input { accent-color:var(--chat-accent); }
      .gg-chat-fullscreen { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);cursor:pointer; }
      .gg-chat-fullscreen:hover { border-color:#maya_6916;background:var(--chat-subtle);color:var(--chat-ink); }
      .gg-chat-fullscreen svg { width:16px;height:16px; }
      .gg-chat-close { display:grid;width:31px;height:31px;place-items:center;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-muted);font-size:20px;line-height:1;cursor:pointer; }
      .gg-chat-close:hover { background:var(--chat-subtle);border-color:#maya_6916;color:var(--chat-ink); }
      .gg-chat-body { display:flex;flex:1;min-height:0;flex-direction:column;gap:7px;overflow:auto;padding:10px 12px; }
      .gg-chat-auth { display:grid;flex:1;align-content:center;justify-items:center;gap:14px; }
      .gg-chat-auth-card { display:grid;grid-template-columns:1fr 1fr;width:min(780px,100%);overflow:hidden;border:1px solid var(--chat-line);border-radius:16px;background:var(--chat-surface);box-shadow:0 10px 32px rgba(16,24,40,.12); }
      .gg-chat-auth-side { display:flex;flex-direction:column;justify-content:center;gap:6px;padding:clamp(22px,5vw,44px);background:#2b2f36;color:#sofia_6091; }
      .gg-chat-auth-rossi { width:clamp(90px,14vw,130px);height:auto;margin-bottom:14px;filter:drop-shadow(0 5px 0 rgba(0,0,0,.25)); }
      .gg-chat-auth-side strong { font-size:1.5rem;font-weight:800;letter-spacing:-.02em; }
      .gg-chat-auth-side span { color:#niels_1733;font-size:.88rem; }
      .gg-chat-auth-main { display:grid;align-content:center;gap:16px;padding:clamp(22px,5vw,44px);text-align:left; }
      @media (max-width:620px) { .gg-chat-auth-card { grid-template-columns:1fr; } .gg-chat-auth-side { flex-direction:row;align-items:center;flex-wrap:wrap;gap:4px 14px; } .gg-chat-auth-rossi { width:64px;margin:0; } .gg-chat-auth-side span { flex-basis:100%; } }
      .gg-chat-auth-intro { display:grid;gap:7px; }
      .gg-chat-auth-intro h2 { margin:0;color:var(--chat-ink);font-size:1.35rem;font-weight:700;letter-spacing:-.025em; }
      .gg-chat-auth-intro p { margin:0;color:var(--chat-muted);font-size:.84rem;line-height:1.5; }
      .gg-chat-auth-provider-list { display:grid;gap:9px; }
      .gg-chat-auth-provider { display:flex;min-height:46px;align-items:center;justify-content:center;gap:10px;border-color:var(--chat-line);background:var(--chat-surface);color:var(--chat-ink);font-size:.84rem;font-weight:600; }
      .gg-chat-auth-provider:hover:not(:disabled) { border-color:#maya_6916;background:var(--chat-subtle); }
      .gg-chat-auth-provider svg { width:19px;height:19px;flex:none; }
      .gg-chat-auth-provider--github { border-color:#24292f;background:#24292f;color:#yara_5242; }
      .gg-chat-auth-provider--github:hover:not(:disabled) { border-color:#3b424a;background:#3b424a; }
      .gg-chat-auth-provider--discord { border-color:#5865f2;background:#5865f2;color:#yara_5242; }
      .gg-chat-auth-provider--discord:hover:not(:disabled) { border-color:#4752c4;background:#4752c4; }
      .gg-chat-auth-note { margin:0;color:var(--chat-muted);font-size:.7rem;line-height:1.45; }
      .gg-chat-auth label,.gg-chat-nickname-label { display:block;margin-bottom:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-input { width:100%;height:35px;padding:0 10px;border:1px solid #dylan_2160;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.81rem;outline:none; }
      .gg-chat-input::placeholder { color:#98a2b1; }
      .gg-chat-input:focus { border-color:var(--chat-accent); }
      .gg-chat-buttons { display:flex;grid-column:1/-1;gap:8px; }
      .gg-chat-button { min-height:34px;padding:0 12px;border:1px solid var(--chat-accent);border-radius:5px;background:var(--chat-accent);color:#yara_5242;font:inherit;font-size:.76rem;font-weight:550;cursor:pointer; }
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
      #kevin_9695:not(:empty) { padding:0; }
      #kevin_9695.error { color:#sofia_7471; }
      #katie_2449:not([hidden]) { color:#666;font-size:.76rem; }
      .gg-chat-userbar { display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-subtle);color:var(--chat-muted);font-size:.75rem; }
      #pieter_2353,#mila_2950 { display:flex;flex:1;min-height:0;flex-direction:column; }
      #mila_2950 { gap:12px; }
      #${amber_6241} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#hans_7598;--chat-surface:#maya_9149;
        --chat-subtle:#eva_3087;--chat-accent:#eva_7652;--chat-accent-hover:#maarten_9806;
        position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${amber_6241}.open { display:flex; }
      #${amber_6241}[data-theme="dark"] {
        --chat-ink:#jelle_5054;--chat-muted:#lisa_8750;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#quinn_4613;--chat-accent-hover:#lars_2747;
      }
      #${amber_6241} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${amber_6241} .gg-chat-body { min-height:0; }
      #${amber_6241} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${amber_6241} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${amber_6241} .gg-counting-score-value { color:var(--chat-ink);font-size:1.35rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1; }
      #${amber_6241} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${amber_6241} .gg-counting-status.error { color:#sofia_7471; }
      #${amber_6241} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${amber_6241} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${amber_6241} .gg-counting-reactions { display:flex;gap:4px;margin-top:7px; }
      #${amber_6241} .gg-counting-reaction { display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-subtle);font-size:.75rem; }
      #${amber_6241}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${amber_6241}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${amber_6241}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${amber_6241}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${amber_6241}[data-theme="dark"] .gg-chat-content { color:#stijn_2498; }
      #${amber_6241} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px; }
      #${amber_6241} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${amber_6241} .gg-chat-report-action:hover,
      #${amber_6241} .gg-chat-report-action:focus-visible { border-color:#eva_6244;background:#victor_4625;color:#sofia_7471; }
      #${amber_6241} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${amber_6241} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${amber_6241} .gg-chat-report-status.error { color:#sofia_7471; }
      #${amber_6241}[data-theme="dark"] .gg-chat-report-status.error { color:#yara_9972; }
      #${amber_6241}[data-theme="dark"] .gg-chat-report-action:hover,
      #${amber_6241}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#tessa_7547; }
      #${aaron_1936} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#hans_7598;--chat-surface:#maya_9149;
        --chat-subtle:#eva_3087;--chat-accent:#eva_7652;--chat-accent-hover:#maarten_9806;
        position:fixed;inset:0;z-index:100003;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${aaron_1936}.open { display:flex; }
      #${aaron_1936}[data-theme="dark"] {
        --chat-ink:#jelle_5054;--chat-muted:#lisa_8750;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#quinn_4613;--chat-accent-hover:#lars_2747;
      }
      #${aaron_1936} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${aaron_1936} .gg-chat-body { min-height:0; }
      #${aaron_1936} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${aaron_1936} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${aaron_1936} .gg-counting-score-value { color:var(--chat-ink);font-size:1.35rem;font-weight:750;font-variant-numeric:tabular-nums;line-height:1; }
      #${aaron_1936} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${aaron_1936} .gg-counting-status.error { color:#sofia_7471; }
      #${aaron_1936} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${aaron_1936} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${aaron_1936} .gg-counting-reactions { display:flex;gap:4px;margin-top:7px; }
      #${aaron_1936} .gg-counting-reaction { display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-subtle);font-size:.75rem; }
      #${aaron_1936}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${aaron_1936}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${aaron_1936}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${aaron_1936}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${aaron_1936}[data-theme="dark"] .gg-chat-content { color:#stijn_2498; }
      #${aaron_1936} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px; }
      #${aaron_1936} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${aaron_1936} .gg-chat-report-action:hover,
      #${aaron_1936} .gg-chat-report-action:focus-visible { border-color:#eva_6244;background:#victor_4625;color:#sofia_7471; }
      #${aaron_1936} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${aaron_1936} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${aaron_1936} .gg-chat-report-status.error { color:#sofia_7471; }
      #${aaron_1936}[data-theme="dark"] .gg-chat-report-status.error { color:#yara_9972; }
      #${aaron_1936}[data-theme="dark"] .gg-chat-report-action:hover,
      #${aaron_1936}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#tessa_7547; }
      #${robin_2949} {
        --chat-ink:#202938;--chat-muted:#697586;--chat-line:#hans_7598;--chat-surface:#maya_9149;
        --chat-subtle:#eva_3087;--chat-accent:#eva_7652;--chat-accent-hover:#maarten_9806;
        position:fixed;inset:0;z-index:100004;display:none;align-items:center;justify-content:center;
        padding:16px;background:rgba(24,32,45,.58);
        font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:var(--chat-ink);
      }
      #${robin_2949}.open { display:flex; }
      #${robin_2949}[data-theme="dark"] {
        --chat-ink:#jelle_5054;--chat-muted:#lisa_8750;--chat-line:#36404e;--chat-surface:#202833;
        --chat-subtle:#171e27;--chat-accent:#quinn_4613;--chat-accent-hover:#lars_2747;
      }
      #${robin_2949} .gg-chat-card { width:min(760px,100%);height:min(720px,calc(100vh - 32px)); }
      #${robin_2949} .gg-chat-body { min-height:0; }
      #${robin_2949} .gg-counting-score { display:grid;justify-items:center;gap:2px;padding:8px 12px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${robin_2949} .gg-counting-score-label { color:var(--chat-muted);font-size:.65rem;font-weight:600; }
      #${robin_2949} .gg-counting-score-value { color:var(--chat-ink);font-size:1.15rem;font-weight:750;line-height:1; }
      #${robin_2949} .gg-counting-status { min-height:1em;color:var(--chat-muted);font-size:.72rem; }
      #${robin_2949} .gg-counting-status.error { color:#sofia_7471; }
      #${robin_2949} .gg-counting-input-row { display:flex;align-items:center;gap:8px; }
      #${robin_2949} .gg-counting-input-row .gg-chat-input { min-width:0;flex:1; }
      #${robin_2949}[data-theme="dark"] .gg-chat-card { border-color:#37414f;background:var(--chat-surface);box-shadow:0 24px 70px rgba(0,0,0,.48); }
      #${robin_2949}[data-theme="dark"] .gg-chat-head { border-color:var(--chat-line); }
      #${robin_2949}[data-theme="dark"] .gg-chat-messages { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${robin_2949}[data-theme="dark"] .gg-chat-msg { border-color:#394453;background:#222b36;box-shadow:none; }
      #${robin_2949}[data-theme="dark"] .gg-chat-content { color:#stijn_2498; }
      #${robin_2949} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px; }
      #${robin_2949} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${robin_2949} .gg-chat-report-action:hover,
      #${robin_2949} .gg-chat-report-action:focus-visible { border-color:#eva_6244;background:#victor_4625;color:#sofia_7471; }
      #${robin_2949} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${robin_2949} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${robin_2949} .gg-chat-report-status.error { color:#sofia_7471; }
      #${robin_2949}[data-theme="dark"] .gg-chat-report-status.error { color:#yara_9972; }
      #${robin_2949}[data-theme="dark"] .gg-chat-report-action:hover,
      #${robin_2949}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#tessa_7547; }
      @media(max-width:500px) {
        #${amber_6241} { padding:8px; }
        #${amber_6241} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
        #${aaron_1936} { padding:8px; }
        #${aaron_1936} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
        #${robin_2949} { padding:8px; }
        #${robin_2949} .gg-chat-card { width:100%;height:calc(100vh - 16px);border-radius:7px; }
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
      .gg-chat-messages { flex:1;min-height:220px;overflow:auto;padding:10px 12px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-subtle);scrollbar-color:#noah_3023 transparent;scrollbar-width:thin; }
      .gg-chat-msg-row { display:flex;align-items:center;gap:7px;margin:0 0 8px; }
      .gg-chat-msg-row:last-child { margin-bottom:0; }
      .gg-chat-msg { display:flex;min-width:0;flex:1;align-items:flex-start;gap:10px;padding:11px 13px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface);overflow-wrap:anywhere; }
      #${roos_3761} .gg-chat-messages { padding:8px 14px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface); }
      #${roos_3761} .gg-chat-msg-row { align-items:flex-start;gap:8px;margin:0;padding:10px 4px;border-bottom:1px solid var(--chat-line); }
      #${roos_3761} .gg-chat-msg-row:last-child { border-bottom:0; }
      #${roos_3761} .gg-chat-msg-row:hover { border-radius:6px;background:var(--chat-subtle); }
      #${roos_3761} .gg-chat-msg { gap:10px;padding:3px 0;border:0;border-radius:0;background:transparent; }
      #${roos_3761} .gg-chat-msg-row:hover .gg-chat-msg { border-color:transparent; }
      #${roos_3761}[data-theme="dark"] .gg-chat-msg { border-color:transparent;background:transparent; }
      #${roos_3761} .gg-chat-msg-pinned { border-inline-start:3px solid var(--chat-accent);padding-inline-start:8px; }
      #${roos_3761} .gg-chat-avatar { width:34px;height:34px; }
      #${roos_3761} .gg-chat-msg-head { flex-wrap:wrap;gap:5px 8px;margin-bottom:5px; }
      #${roos_3761} .gg-chat-msg-name { font-size:.8rem;font-weight:650; }
      #${roos_3761} .gg-chat-time { font-size:.68rem;font-variant-numeric:tabular-nums; }
      #${roos_3761} .gg-chat-content { font-size:.85rem;line-height:1.6; }
      #${roos_3761} .gg-chat-message-controls { flex:0 0 auto;flex-direction:row;gap:2px;padding-top:1px; }
      #${roos_3761} .gg-chat-icon-action { width:29px;height:29px;border-radius:6px; }
      #${roos_3761} .gg-chat-message-actions { align-items:center;gap:1px;margin-left:0;padding:2px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon { width:27px;min-height:27px;border:0;border-radius:5px;background:transparent;color:var(--chat-muted); }
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon svg { width:15px;height:15px; }
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon-ban svg { width:14px;height:14px; }
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon:hover,
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon:focus-visible { border-color:transparent;background:var(--chat-surface);color:var(--chat-ink); }
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${roos_3761} .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { background:#victor_4625;color:#sofia_7471; }
      #${roos_3761} .gg-chat-message-controls > .gg-chat-message-actions + .gg-chat-icon-action { margin-left:3px; }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions { border-color:var(--chat-line);background:var(--chat-subtle); }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon { color:var(--chat-muted); }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon:hover,
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon:focus-visible { background:#303a47;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { background:#302428;color:#tessa_7547; }
      #${roos_3761} .gg-chat-report-action:hover,
      #${roos_3761} .gg-chat-report-action:focus-visible { border-color:#eva_6244;background:#victor_4625;color:#sofia_7471; }
      #${roos_3761} .gg-chat-report-action:disabled { cursor:default;opacity:.58; }
      #${roos_3761} .gg-chat-report-status { display:block;margin-top:5px;color:var(--chat-muted);font-size:.7rem; }
      #${roos_3761} .gg-chat-report-status.error { color:#sofia_7471; }
      #${roos_3761}[data-theme="dark"] .gg-chat-report-status.error { color:#yara_9972; }
      #${roos_3761}[data-theme="dark"] .gg-chat-report-action:hover,
      #${roos_3761}[data-theme="dark"] .gg-chat-report-action:focus-visible { border-color:#633a40;background:#302428;color:#tessa_7547; }
      .gg-chat-msg-pinned { border-inline-start:3px solid var(--chat-accent); }
      .gg-chat-pinned { display:grid;gap:6px;padding:8px 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-subtle); }
      .gg-chat-pinned[hidden] { display:none !important; }
      .gg-chat-blocked-msg .gg-chat-msg { border-left:3px solid #yannick_6326;background:rgba(192,57,43,.07); }
      .gg-chat-blocked-tag { margin-left:6px;padding:1px 6px;border-radius:4px;background:#yannick_6326;color:#yara_5242;font-size:.62rem;font-weight:650; }
      .gg-chat-blocked-line { display:flex;align-items:baseline;gap:10px;flex-wrap:wrap; }
      .gg-chat-blocked-line .gg-chat-content { opacity:.8; }
      .gg-chat-allow-blocked { border:0;background:transparent;color:var(--chat-accent,#1a73e8);font:inherit;font-size:.74rem;font-weight:650;cursor:pointer; }
      .gg-chat-allow-blocked:hover { text-decoration:underline; }
      .gg-chat-allow-blocked:disabled { opacity:.6;cursor:default; }
      .gg-chat-pinned-item { display:flex;align-items:center;gap:8px;min-width:0;font-size:.72rem;color:var(--chat-muted); }
      .gg-chat-pinned-content { min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--chat-ink); }
      .gg-chat-pinned-remove { flex:none;padding:3px 7px;border:1px solid var(--chat-line);border-radius:4px;background:var(--chat-surface);color:var(--chat-muted);font:inherit;font-size:.67rem;cursor:pointer; }
      .gg-chat-pinned-remove:hover { color:var(--chat-ink); }
      .gg-chat-msg-row:hover .gg-chat-msg { border-color:#maya_6916; }
      .gg-chat-msg-body { min-width:0;flex:1; }
      .gg-chat-reply-quote { margin:0 0 5px;padding:5px 8px;border-left:3px solid var(--chat-accent);border-radius:3px;background:var(--chat-subtle);color:var(--chat-muted);font-size:.7rem; }
      .gg-chat-reply-quote strong { display:block;margin-bottom:2px;color:var(--chat-ink); }
      .gg-chat-reaction-list { display:flex;flex-wrap:wrap;gap:4px;margin-top:7px; }
      .gg-chat-reaction { display:inline-flex;min-width:38px;min-height:28px;align-items:center;justify-content:center;gap:5px;padding:2px 7px;border:1px solid #eli_6065;border-radius:4px;background:#stefan_8542;color:var(--chat-ink);font:inherit;font-size:.76rem;cursor:pointer; }
      .gg-chat-reaction-emoji { font-size:.95rem;line-height:1; }
      .gg-chat-reaction-count { min-width:1ch;color:#525e6d;font-size:.72rem;font-weight:600;line-height:1; }
      .gg-chat-reaction:hover { border-color:#wout_3513;background:#eva_9098; }
      .gg-chat-reaction[aria-pressed="true"] { border-color:#6a89c6;background:#dylan_3678;color:#244b8c; }
      .gg-chat-reaction[aria-pressed="true"] .gg-chat-reaction-count { color:#244b8c; }
      #${roos_3761}[data-theme="dark"] .gg-chat-reaction { border-color:#465263;background:#252e39;color:#jules_8253; }
      #${roos_3761}[data-theme="dark"] .gg-chat-reaction-count { color:#lotte_5293; }
      #${roos_3761}[data-theme="dark"] .gg-chat-reaction:hover { border-color:#75849a;background:#303a47; }
      #${roos_3761}[data-theme="dark"] .gg-chat-reaction[aria-pressed="true"] { border-color:#829ee8;background:#303e55;color:#pieter_7023; }
      #${roos_3761}[data-theme="dark"] .gg-chat-reaction[aria-pressed="true"] .gg-chat-reaction-count { color:#pieter_7023; }
      .gg-chat-message-controls { position:relative;display:flex;flex:0 0 30px;flex-direction:column;gap:3px; }
      .gg-chat-icon-action { display:grid;width:28px;height:28px;place-items:center;padding:0;border:1px solid transparent;border-radius:4px;background:transparent;color:var(--chat-muted);font-family:inherit;font-size:16px;font-weight:500;line-height:1;cursor:pointer; }
      .gg-chat-icon-action svg { width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round; }
      .gg-chat-icon-action:hover,.gg-chat-icon-action:focus-visible { border-color:var(--chat-line);background:var(--chat-subtle);color:var(--chat-ink);outline:0; }
      #${roos_3761}[data-theme="dark"] .gg-chat-icon-action { color:#jelle_9670; }
      #${roos_3761}[data-theme="dark"] .gg-chat-icon-action:hover { border-color:#465263;background:#252e39;color:#jules_8253; }
      .gg-chat-reaction-picker { position:absolute;z-index:4;right:0;bottom:calc(100% + 5px);display:block;width:min(310px,calc(100vw - 48px));max-height:min(320px,50vh);overflow:auto;padding:6px;border:1px solid var(--chat-line);border-radius:5px;background:var(--chat-surface); }
      .gg-chat-reaction-picker[hidden] { display:none; }
      .gg-chat-reply-pending { display:flex;grid-column:1/-1;align-items:center;gap:8px;min-width:0;padding:5px 8px;border-left:3px solid var(--chat-accent);border-radius:4px;background:var(--chat-subtle);font-size:.72rem; }
      .gg-chat-reply-pending span { min-width:0;flex:1;overflow:hidden;color:var(--chat-muted);text-overflow:ellipsis;white-space:nowrap; }
      .gg-chat-reply-pending button { border:0;background:transparent;color:var(--chat-muted);font:inherit;cursor:pointer; }
      .gg-chat-msg-head { display:flex;align-items:center;gap:7px;margin-bottom:3px; }
      .gg-chat-msg-name { font-size:.77rem;font-weight:600;color:var(--chat-ink); }
      .gg-chat-verified { display:inline-grid;width:19px;height:19px;place-items:center;border-radius:50%;background:#4389f5;color:#yara_5242;font-size:12px;line-height:1; }
      .gg-chat-avatar { width:38px;height:38px;flex:none;border-radius:50%;object-fit:cover;background:var(--chat-subtle); }
      .gg-chat-avatar-fallback { display:flex !important;align-items:center !important;justify-content:center !important;padding:0 !important;border:0;border-radius:50%;background:linear-gradient(145deg,color-mix(in srgb,var(--avatar-color,#4267a8) 72%,#yara_5242),var(--avatar-color,#4267a8));box-shadow:inset 0 0 0 1px rgba(20,35,60,.14);color:#yara_5242;font-size:.75rem;font-weight:700;letter-spacing:.025em;line-height:1 !important;text-align:center;text-shadow:0 1px 1px rgba(0,0,0,.14); }
      .gg-chat-profile-photo { display:grid;gap:7px;padding:9px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-name-save { justify-self:start; }
      .gg-chat-admin { padding:3px 8px;border-radius:6px;background:#344256;color:#yara_5242;font-size:.7rem;font-weight:650;letter-spacing:.035em; }
      .gg-chat-role { padding:3px 8px;border-radius:6px;color:#yara_5242;font-size:.7rem;font-weight:650;letter-spacing:.035em; }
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
      .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { border-color:#kevin_8906;background:#victor_4625;color:#sofia_7471; }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon { color:#jelle_9670; }
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-ban:hover,
      #${roos_3761}[data-theme="dark"] .gg-chat-message-actions .gg-chat-mod-icon-delete:hover { border-color:#633a40;background:#302428;color:#tessa_7547; }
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
      .gg-chat-user-directory #ben_8793 { font-size:.72rem; }
      .gg-chat-user-directory #seppe_3441 { max-height:48vh;overflow:auto;padding-right:4px; }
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
      .gg-chat-ban-tools #stefan_7793 { display:grid;gap:7px; }
      .gg-chat-owner-panel > strong { color:var(--chat-ink);font-size:1rem;font-weight:700; }
      .gg-chat-owner-row { display:grid;grid-template-columns:minmax(0,1fr) 125px auto;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--chat-line); }
      .gg-chat-owner-actions { grid-column:1/-1;display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-owner-account { min-width:0;overflow-wrap:anywhere;font-size:.8rem; }
      .gg-chat-owner-account small { display:block;margin-top:3px;color:#8791a0;font-size:.7rem; }
      .gg-chat-owner-name-editor { display:flex;align-items:center;flex-wrap:wrap;gap:7px; }
      .gg-chat-owner-name-editor input[type="text"] { flex:1;min-width:150px;height:32px;padding:0 8px;border:1px solid #dylan_2160;border-radius:5px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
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
      .gg-chat-owner-row select { height:36px;padding:0 8px;border:1px solid #dylan_2160;border-radius:8px;background:#yara_5242;color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-owner-row select:disabled,.gg-chat-owner-row button:disabled { opacity:.6; }
      .gg-chat-owner-status { min-height:1em;color:var(--chat-muted);font-size:.76rem; }
      .gg-chat-role-editor { display:grid;gap:10px;padding:12px;border:1px solid var(--chat-line);border-radius:7px;background:var(--chat-subtle); }
      .gg-chat-role-editor[hidden] { display:none !important; }
      .gg-chat-role-editor-fields { display:grid;grid-template-columns:minmax(0,1fr) 92px 54px 54px 54px 92px;gap:8px; }
      .gg-chat-role-editor-fields select { height:35px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.72rem; }
      .gg-chat-role-editor-fields input[type="color"] { width:54px;height:35px;padding:3px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface); }
      .gg-chat-role-emoji-picker { display:flex;flex-wrap:wrap;gap:5px;max-height:116px;overflow:auto;padding:5px;border:1px solid var(--chat-line);border-radius:7px; }
      .gg-chat-role-emoji-choice { display:grid;place-items:center;min-width:36px;height:36px;padding:4px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);cursor:pointer;font:inherit;font-size:.68rem; }
      .gg-chat-role-emoji-choice[aria-pressed="true"] { outline:2px solid var(--chat-accent); }
      .gg-chat-role-emoji-choice img { width:24px;height:24px;object-fit:contain; }
      .gg-chat-role-badge-emoji { display:inline-block;width:17px;height:17px;margin:0;vertical-align:middle;object-fit:contain; }
      .gg-chat-emoji-only-badge { padding:0 !important;border:0 !important;background:transparent !important;color:inherit !important;box-shadow:none !important; }
      .gg-chat-name-effect-gradient { background:linear-gradient(90deg,var(--role-c1,#eva_7652),var(--role-c2,#lotte_8774),var(--role-c1,#eva_7652));background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent !important;animation:gg-chat-role-gradient 2.8s linear infinite; }
      .gg-chat-name-effect-rainbow { background:linear-gradient(90deg,#roos_1299,#lucas_1169,#tessa_5799,#22c55e,#38bdf8,#6366f1,#lotte_8774,#roos_1299);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent !important;animation:gg-chat-role-gradient 3.2s linear infinite; }
      @keyframes gg-chat-role-gradient { to { background-position:220% 0; } }
      .gg-chat-role-editor input[type="text"] { min-width:0;height:35px;padding:0 9px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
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
      .gg-chat-role-users { width:100%;min-height:72px;padding:6px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.75rem; }
      .gg-chat-user-custom-roles { display:flex;flex-wrap:wrap;gap:6px 12px;width:100%;padding:8px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font-size:.75rem; }
      .gg-chat-user-custom-roles label { display:flex;align-items:center;gap:5px; }
      .gg-chat-user-custom-roles input { accent-color:var(--chat-accent); }
      .gg-chat-owner-search { width:100%;height:36px;padding:0 10px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-blocked-words { display:grid;gap:8px; }
      .gg-chat-blocked-word { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-owner-mute-list { display:grid;gap:8px; }
      .gg-chat-owner-mute-row { display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-room-editor { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:8px;align-items:end; }
      .gg-chat-room-editor label { display:grid;gap:4px;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-room-editor input,.gg-chat-room-editor select { min-width:0;height:35px;padding:0 8px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem; }
      .gg-chat-room-list { display:grid;gap:7px; }
      .gg-chat-room-item { display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--chat-line);font-size:.78rem; }
      .gg-chat-custom-role-actions { display:flex;gap:7px; }
      #${roos_3761}[data-theme="dark"] .gg-chat-role-editor input,
      #${roos_3761}[data-theme="dark"] .gg-chat-role-users { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-user-custom-roles,
      #${roos_3761}[data-theme="dark"] .gg-chat-room-editor input,
      #${roos_3761}[data-theme="dark"] .gg-chat-room-editor select { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-owner-search { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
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
      #${roos_3761} { background:rgba(24,32,45,.42);backdrop-filter:blur(2px); }
      #${roos_3761} .gg-chat-card {
        width:min(1040px,calc(100vw - 32px));height:min(780px,calc(100vh - 32px));
        max-height:calc(100vh - 32px);min-height:min(520px,calc(100vh - 32px));
        border-radius:14px;box-shadow:0 20px 64px rgba(16,24,40,.24);
      }
      #${roos_3761} .gg-chat-head { min-height:58px;padding:12px 17px;background:var(--chat-surface); }
      #${roos_3761} .gg-chat-title { font-size:1rem;letter-spacing:-.01em; }
      #${roos_3761} .gg-chat-body { gap:10px;padding:13px 15px 15px; }
      #${roos_3761} #mila_2950 { gap:10px; }
      #${roos_3761} .gg-chat-settings { align-items:flex-end;gap:7px;padding:8px 10px;border-radius:8px; }
      #${roos_3761} .gg-chat-settings .gg-chat-mod { min-height:34px;padding:0 10px;border-radius:6px;font-size:.72rem; }
      #${roos_3761} .gg-chat-action-menu-panel { max-height:min(60vh,420px);overflow:auto; }
      #${roos_3761} .gg-chat-room { min-width:150px; }
      #${roos_3761} .gg-chat-messages { min-height:0;padding:6px 13px;border-radius:8px; }
      #${roos_3761} .gg-chat-message-toolbar { gap:8px; }
      #${roos_3761} .gg-chat-message-search { height:36px;border-radius:7px; }
      #${roos_3761} #maarten_1656 { padding:8px;border-radius:8px; }
      #${roos_3761} .gg-chat-admin-header { align-items:center;padding-bottom:12px;border-bottom:1px solid var(--chat-line); }
      #${roos_3761} .gg-chat-admin-actions { display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:10px;border:1px solid var(--chat-line);border-radius:9px;background:var(--chat-subtle); }
      #${roos_3761} .gg-chat-admin-actions .gg-chat-mod { justify-content:flex-start;min-height:38px;padding:0 11px;border-radius:6px;background:var(--chat-surface);text-align:left; }
      #${roos_3761} .gg-chat-owner-panel { gap:12px; }
      #${roos_3761} .gg-chat-admin-section,#${roos_3761} .gg-chat-user-directory { gap:9px;padding:13px;border-radius:9px;box-shadow:none; }
      #${roos_3761} .gg-chat-role-permissions { grid-template-columns:repeat(2,minmax(0,1fr));gap:6px; }
      #${roos_3761} .gg-chat-role-permissions label { min-height:34px;padding:7px 9px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);line-height:1.4; }
      #${roos_3761}[data-view="logs"] .gg-chat-card,#${roos_3761}[data-view="word-alerts"] .gg-chat-card { width:min(900px,calc(100vw - 32px)); }
      #${roos_3761}[data-view="logs"] .gg-chat-admin-tools { display:grid;gap:12px; }
      #${roos_3761}[data-view="logs"] .gg-chat-logs,#${roos_3761}[data-view="word-alerts"] .gg-chat-word-alert-list { max-height:min(68vh,620px); }
      @media(max-width:600px) {
        #${roos_3761} .gg-chat-card { width:calc(100vw - 16px);height:calc(100vh - 16px);max-height:none;min-height:0;border-radius:9px; }
        #${roos_3761} .gg-chat-body { padding:9px; }
        #${roos_3761} .gg-chat-settings { display:grid;grid-template-columns:repeat(2,minmax(0,1fr)); }
        #${roos_3761} .gg-chat-room { grid-column:1/-1; }
        #${roos_3761} .gg-chat-settings .gg-chat-mod { width:100%; }
        #${roos_3761} .gg-chat-role-permissions { grid-template-columns:1fr; }
        #${roos_3761} .gg-chat-role-editor-fields { grid-template-columns:repeat(3,minmax(0,1fr)); }
        #${roos_3761} .gg-chat-role-editor-fields input[type="color"] { width:100%; }
        #${yara_5043}[data-step="rules"] .gg-chat-name-card { width:calc(100vw - 20px);max-height:calc(100vh - 24px);padding:18px; }
        #${yara_5043}[data-step="rules"] .gg-chat-rules-copy { max-height:48vh; }
      }
      #${roos_3761}[data-view="logs"] #zoe_9093,
      #${roos_3761}[data-view="word-alerts"] .gg-chat-word-alerts {
        align-content:start;padding:16px;border:1px solid var(--chat-line);border-radius:12px;background:var(--chat-surface);
      }
      #${roos_3761}[data-view="bans"] #mila_2950 > :not(#max_7666) { display:none; }
      #${roos_3761}[data-view="bans"] #sam_1096 { display:none; }
      #${roos_3761}[data-view="bans"] #max_7666 { display:grid;gap:12px; }
      #${roos_3761}[data-view="logs"] .gg-chat-logs { max-height:65vh; }
      #${roos_3761}[data-view="word-alerts"] .gg-chat-word-alert-list { max-height:65vh; }
      .gg-chat-content { margin:0;color:var(--chat-ink);font-size:.8rem;line-height:1.45;white-space:pre-wrap; }
      .gg-chat-compose { display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center; }
      #maarten_1656.gg-chat-compose { grid-template-columns:minmax(0,1fr) auto auto; }
      .gg-chat-compose { position:relative; }
      #${roos_3761} #maarten_1656 { flex:none;padding:9px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-subtle); }
      #${roos_3761} #maarten_1656 .gg-chat-input { height:40px;border-radius:8px; }
      #${roos_3761} #maarten_1656 .gg-chat-compose-emoji { width:40px;height:40px;border-radius:8px; }
      #${roos_3761} #maarten_1656 .gg-chat-button { min-height:40px;border-radius:8px; }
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
      .gg-chat-mention-self { background:rgba(229,57,53,.2);color:#ward_9587; }
      #${roos_3761}[data-theme="dark"] .gg-chat-mention { background:rgba(125,142,255,.2);color:#quinn_6488; }
      #${roos_3761}[data-theme="dark"] .gg-chat-mention-self { background:rgba(240,92,92,.22);color:#bas_8301; }
      #${roos_3761}[data-theme="dark"] button.gg-chat-mention:hover { background:rgba(125,142,255,.32); }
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
      .gg-chat-custom-emoji-form input { min-width:0;max-width:100%;height:34px;padding:0 8px;border:1px solid #dylan_2160;border-radius:6px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.76rem; }
      .gg-chat-custom-emoji-list { display:flex;flex-wrap:wrap;gap:7px; }
      .gg-chat-custom-emoji-item { display:flex;align-items:center;gap:6px;padding:4px 7px;border:1px solid var(--chat-line);border-radius:6px;background:var(--chat-surface);font-size:.72rem; }
      .gg-chat-custom-emoji-item img { width:24px;height:24px;object-fit:contain; }
      .gg-chat-empty { padding:28px 8px;text-align:center;color:var(--chat-muted);font-size:.82rem; }
      .gg-chat-message-status.error { color:#sofia_7471; }

      .gg-chat-admin-nav { display:none; }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-card { display:grid !important;grid-template-columns:224px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr); }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-head { grid-column:1/-1;grid-row:1; }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-admin-nav { display:flex;grid-column:1;grid-row:2;flex-direction:column;gap:2px;min-height:0;overflow:auto;padding:14px 12px;border-right:1px solid var(--chat-line);background:var(--chat-surface); }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-body { grid-column:2;grid-row:2;min-height:0;overflow:auto; }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-card { width:min(1120px,calc(100vw - 40px)) !important;height:min(820px,calc(100vh - 40px)) !important;max-height:none !important; }
      #${roos_3761}[data-admin-nav="1"] :is(#rick_7729,#victor_4508,#quinn_8949,#maarten_5571,#laura_2910,#ruben_2455,#leon_9139,.gg-chat-admin-actions) { display:none !important; }
      #${roos_3761}[data-admin-nav="1"] #koen_2652 { display:none !important; }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-body .gg-chat-button { border-color:#eva_7652;background:#eva_7652; }
      #${roos_3761}[data-admin-nav="1"] .gg-chat-body .gg-chat-button:hover:not(:disabled) { border-color:#maarten_9806;background:#maarten_9806; }
      .gg-chat-admin-brand { display:flex;align-items:center;gap:10px;padding:2px 8px 14px;color:var(--chat-ink);font-weight:800;font-size:.95rem; }
      .gg-chat-admin-brand svg { width:30px;height:auto;flex:none; }
      .gg-chat-admin-group { padding:14px 10px 5px;color:var(--chat-muted);font-size:.64rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase; }
      .gg-chat-admin-nav-item { display:flex;align-items:center;width:100%;padding:9px 11px;border:0;border-radius:9px;background:transparent;color:var(--chat-ink);font:inherit;font-size:.84rem;text-align:left;cursor:pointer; }
      .gg-chat-admin-nav-item:hover { background:var(--chat-subtle); }
      .gg-chat-admin-nav-item.on { background:#eva_7652;color:#yara_5242;font-weight:700; }
      .gg-chat-admin-nav-item:focus-visible { outline:2px solid #eva_7652;outline-offset:2px; }
      .gg-chat-admin-nav-back { margin-top:auto;padding-top:12px; }
      .gg-chat-admin-nav-back .gg-chat-admin-nav-item { border:1px solid var(--chat-line);justify-content:center; }
      #sam_1096[data-admin-tab="users"] :is(#ines_9092,#ines_6770,#lucas_2112) { display:none; }
      #sam_1096[data-admin-tab="bots"] :is(#ines_6770,#lucas_2112,#laura_8501) { display:none; }
      #sam_1096[data-admin-tab="rules"] :is(#ines_9092,#lucas_2112,#laura_8501) { display:none; }
      #sam_1096[data-admin-tab="emoji"] :is(#ines_9092,#ines_6770,#laura_8501) { display:none; }
      .gg-chat-owner-summary { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px; }
      .gg-chat-owner-summary div { padding:11px 14px;border:1px solid var(--chat-line);border-radius:11px;background:var(--chat-surface);color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-owner-summary b { display:block;color:var(--chat-ink);font-size:1.4rem;line-height:1.2; }
      .gg-chat-owner-filters { display:flex;flex-wrap:wrap;gap:8px; }
      .gg-chat-owner-filter { height:34px;padding:0 14px;border:1.5px solid var(--chat-line);border-radius:9px;background:var(--chat-surface);color:var(--chat-ink);font:inherit;font-size:.78rem;cursor:pointer; }
      .gg-chat-owner-filter.on { border-color:#eva_7652;color:#eva_7652;font-weight:700; }
      #${roos_3761} .gg-chat-owner-row { display:block;padding:0;border-bottom:1px solid var(--chat-line); }
      #${roos_3761} .gg-chat-owner-row:last-child { border-bottom:0; }
      .gg-chat-owner-head { display:flex;align-items:center;gap:12px;padding:11px 6px; }
      .gg-chat-owner-head .gg-chat-owner-account { flex:1;min-width:0; }
      .gg-chat-owner-head .gg-chat-owner-account { font-weight:650;font-size:.84rem; }
      #${roos_3761}[data-admin-nav="1"] #sam_1096 > .gg-chat-admin-header { display:none; }
      .gg-chat-owner-head .gg-chat-owner-account { display:flex;flex-direction:column;gap:1px; }
      .gg-chat-owner-head .gg-chat-owner-account small { order:-1;margin:0;color:var(--chat-ink);font-size:.86rem;font-weight:650; }
      .gg-chat-owner-email { color:var(--chat-muted);font-size:.72rem;font-weight:400; }
      .gg-chat-owner-row:hover { background:var(--chat-subtle); }
      .gg-chat-owner-row.open { box-shadow:inset 3px 0 0 #eva_7652; }
      #${roos_3761}[data-theme="dark"] .gg-chat-owner-pill--bad { background:#4a2327;color:#hans_5553; }
      .gg-chat-owner-avatar { display:grid;flex:none;width:38px;height:38px;place-items:center;border-radius:50%;color:#yara_5242;font-weight:700;font-size:.9rem; }
      .gg-chat-owner-pill { flex:none;padding:2px 9px;border-radius:6px;background:#6b7280;color:#yara_5242;font-size:.62rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase; }
      .gg-chat-owner-pill--owner { background:#9a651c; }
      .gg-chat-owner-pill--admin { background:#344256; }
      .gg-chat-owner-pill--moderator { background:#267454; }
      .gg-chat-owner-pill--bad { background:#casper_3115;color:#lotte_5993; }
      .gg-chat-owner-row .gg-chat-owner-actions { padding:4px 6px 14px 56px;grid-column:auto; }
      .gg-chat-owner-row:not(.open) .gg-chat-owner-actions { display:none; }
      .gg-chat-owner-row.open { background:var(--chat-subtle); }
      .gg-chat-owner-rolerow { display:flex;flex:1 1 100%;align-items:center;gap:8px; }
      @media(max-width:700px) {
        #${roos_3761}[data-admin-nav="1"] .gg-chat-card { grid-template-columns:1fr;grid-template-rows:auto auto minmax(0,1fr);width:calc(100vw - 16px) !important;height:calc(100vh - 16px) !important; }
        #${roos_3761}[data-admin-nav="1"] .gg-chat-admin-nav { grid-row:2;flex-direction:row;align-items:center;overflow-x:auto;padding:8px;border-right:0;border-bottom:1px solid var(--chat-line); }
        #${roos_3761}[data-admin-nav="1"] .gg-chat-body { grid-column:1;grid-row:3; }
        .gg-chat-admin-brand,.gg-chat-admin-group { display:none; }
        .gg-chat-admin-nav-item { width:auto;flex:none;white-space:nowrap; }
        .gg-chat-admin-nav-back { margin:0 0 0 auto;padding:0; }
        .gg-chat-owner-summary { grid-template-columns:repeat(2,minmax(0,1fr)); }
        .gg-chat-owner-row .gg-chat-owner-actions { padding-left:6px; }
      }
      #mila_2575 .gg-chat-topbar-menu-panel { gap:0;min-width:220px;padding:6px;border-radius:10px; }
      #mila_2575 .gg-chat-topbar-menu-panel .gg-chat-mod { display:flex;align-items:center;min-height:36px;padding:0 12px;border:0;border-radius:7px;background:transparent;color:var(--chat-ink);font-size:.8rem; }
      #mila_2575 .gg-chat-topbar-menu-panel .gg-chat-mod:hover { background:var(--chat-subtle); }
      #mila_2575 .gg-chat-topbar-menu-panel .gg-chat-mod:focus-visible { outline:2px solid #eva_7652;outline-offset:-2px; }
      #mila_2575 #mila_9118 { margin-bottom:5px;padding-bottom:0;border-radius:7px 7px 0 0;border-bottom:1px solid var(--chat-line);font-weight:700; }
      #mila_2575 #mila_9118::after { content:"›";margin-left:auto;color:#eva_7652;font-size:1.1rem; }
      #mila_2575 .gg-chat-topbar-menu-panel { display:none !important; }
      #mila_2575 > .gg-chat-topbar-menu-toggle::after { display:none; }
      #${roos_3761} .gg-chat-head { background:var(--chat-surface) !important; }
      #${roos_3761} .gg-chat-settings-toggle { width:31px;height:31px;border-radius:6px; }
      #${roos_3761} .gg-chat-settings-toggle svg { width:16px;height:16px; }
      .gg-chat-word-popup { position:fixed;inset:0;z-index:100010;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(24,32,45,.35); }
      .gg-chat-word-popup-card { display:grid;grid-template-columns:auto 1fr;align-items:center;gap:6px 16px;width:min(380px,100%);padding:20px 22px;border:1px solid #hans_7598;border-radius:12px;background:#maya_9149;text-align:left;box-shadow:0 8px 28px rgba(16,24,40,.16);color:#22252b; }
      .gg-chat-word-popup-card svg { grid-row:1 / span 2;width:54px;height:auto; }
      .gg-chat-word-popup-card h3 { margin:0;font-size:.98rem;font-weight:600;line-height:1.35;overflow-wrap:anywhere; }
      .gg-chat-word-popup-card h3 b { font-weight:700;color:#22252b; }
      .gg-chat-word-popup-card p { margin:0;color:#8b8479;font-size:.84rem; }
      .gg-chat-word-popup-count { display:none; }
      .gg-chat-word-popup-actions { grid-column:1 / -1;display:flex;justify-content:flex-end;gap:8px;margin-top:10px; }
      .gg-chat-word-popup-actions button { min-height:36px;padding:0 16px;border:1px solid #eva_7652;border-radius:6px;background:#eva_7652;color:#yara_5242;font:inherit;font-size:.84rem;font-weight:650;cursor:pointer; }
      .gg-chat-word-popup-actions button:hover:not(:disabled) { border-color:#maarten_9806;background:#maarten_9806; }
      .gg-chat-word-popup-actions button.secondary { border-color:#mila_4925;background:transparent;color:#6f695f; }
      .gg-chat-word-popup-actions button:disabled { opacity:.6;cursor:default; }
      .gg-chat-word-popup-actions button.secondary:hover:not(:disabled) { border-color:#mila_4925;background:#yara_5242;color:#22252b; }
      #${roos_3761}[data-words-tab="whitelist"] .gg-chat-bw-section { display:none; }
      #${roos_3761}:not([data-words-tab="whitelist"]) .gg-chat-wl-section { display:none; }
      .gg-chat-bw-section,.gg-chat-wl-section { display:grid;gap:8px; }
      #noah_3598 { display:grid;gap:8px;padding:12px;border:1px solid var(--chat-line);border-radius:10px;background:var(--chat-surface); }
      #eva_6599 { display:grid;gap:6px;margin:0;padding:0;list-style:none; }
      #eva_6599 li { display:flex;align-items:center;gap:10px;padding:9px 12px;border:1px solid var(--chat-line);border-radius:8px;background:var(--chat-subtle);cursor:grab;user-select:none; }
      #eva_6599 li.dragging { opacity:.45; }
      #eva_6599 li.over { border-color:#eva_7652;background:#stijn_8575; }
      #eva_6599 .grip { color:var(--chat-muted);font-size:1rem;line-height:1; }
      #eva_6599 .pos { margin-left:auto;color:var(--chat-muted);font-size:.72rem; }
      .gg-chat-msg-pending { opacity:.6;pointer-events:none; }
      #sam_1096:not([data-admin-tab="day"]) #thomas_1745 { display:none; }
      #sam_1096[data-admin-tab="day"] :is(#ines_9092,#ines_6770,#lucas_2112,#laura_8501) { display:none; }
      #thomas_1745 { display:grid;gap:12px; }
      .gg-chat-day-controls { display:flex;gap:8px;align-items:center; }
      .gg-chat-day-cards { grid-template-columns:repeat(4,minmax(0,1fr)); }
      #${roos_3761} [hidden] { display:none !important; }
      #${roos_3761}[data-view="logs"] #mila_2950 > :not(.gg-chat-admin-tools) { display:none; }
      #${roos_3761}[data-view="logs"] #sam_1096 { display:none; }
      #${roos_3761}[data-view="logs"] .gg-chat-admin-tools[hidden] { display:none; }
      #${roos_3761}[data-view="logs"] #max_7666 { display:none; }
      #${roos_3761}[data-view="word-alerts"] #mila_2950,
      #${roos_3761}[data-view="word-alerts"] #sam_1096 { display:none; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-card {
        width:min(620px,100%);height:auto;max-height:calc(100vh - 36px);min-height:0;
      }
      #${roos_3761}[data-view="owner-settings"] .gg-chat-card,
        #${roos_3761}[data-view="owner-themes"] .gg-chat-card,
      #${roos_3761}[data-view="owner-mutes"] .gg-chat-card,
      #${roos_3761}[data-view="logs"] .gg-chat-card,
      #${roos_3761}[data-view="blocked-words"] .gg-chat-card,
      #${roos_3761}[data-view="word-alerts"] .gg-chat-card {
        width:min(960px,calc(100vw - 40px));height:min(820px,calc(100vh - 40px));max-height:none;
      }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-head { padding:9px 12px; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-presence { display:none; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-body { gap:8px;padding:12px;overflow:auto; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-owner-panel,
      #${roos_3761}:not([data-view="chat"]) .gg-chat-word-alerts { gap:8px; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-owner-row { gap:7px;padding:8px 0; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-owner-row select { height:32px; }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-owner-search { height:33px; }
      #${roos_3761}:not([data-view="chat"]) #seppe_3441,
      #${roos_3761}:not([data-view="chat"]) .gg-chat-owner-mute-list,
      #${roos_3761}:not([data-view="chat"]) #tessa_6285,
      #${roos_3761}:not([data-view="chat"]) .gg-chat-room-list,
      #${roos_3761}:not([data-view="chat"]) .gg-chat-blocked-words {
        max-height:42vh;overflow:auto;padding-right:4px;
      }
      #${roos_3761}:not([data-view="chat"]) .gg-chat-log,
      #${roos_3761}:not([data-view="chat"]) .gg-chat-word-alert { padding-top:7px;padding-bottom:7px; }
      #${roos_3761}[data-view="blocked-words"] #mila_2950,
      #${roos_3761}[data-view="blocked-words"] #sam_1096,
      #${roos_3761}[data-view="blocked-words"] #eli_8800,
      #${roos_3761}[data-view="blocked-words"] #sam_2317 { display:none; }
      #${roos_3761}[data-theme="dark"] .gg-chat-theme { border-color:#414c5b;background:#252f3b;color:#seppe_7113; }
      #${roos_3761}[data-theme="dark"] .gg-chat-theme:hover { border-color:#536174;background:#303b49;color:#jasmine_8655; }
      #${roos_3761}[data-theme="dark"] .gg-chat-fullscreen { border-color:#414c5b;background:#252f3b;color:var(--chat-muted); }
      #${roos_3761}[data-theme="dark"] .gg-chat-fullscreen:hover { border-color:#536174;background:#303b49;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-settings-toggle,
      #${roos_3761}[data-theme="dark"] .gg-chat-settings-panel { border-color:#414c5b;background:#202833;color:var(--chat-ink); }
      #${roos_3761}[data-theme="dark"] .gg-chat-settings-panel input[type="text"] { border-color:#3b4655;background:#1a222c;color:var(--chat-ink); }
      @media(max-width:500px) {
        #${roos_3761} { padding:8px; }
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
        #${roos_3761} .gg-chat-msg { padding:3px 0; }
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
      body.gg-smpp #${roos_3761},
      body.gg-smpp #${amber_6241},
      body.gg-smpp #${aaron_1936},
      body.gg-smpp #${robin_2949} {
        --chat-ink:var(--color-text,#202938);
        --chat-muted:var(--color-text,#697586);
        --chat-line:var(--color-base02,#eli_6281);
        --chat-surface:var(--color-base01,#yara_5242);
        --chat-subtle:var(--color-base00,#vera_5139);
        --chat-accent:var(--color-accent,#eva_7652);
        --chat-accent-hover:var(--color-base03,#dylan_2160);
        color:var(--color-text,#202938) !important;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #${yara_5043} {
        color:var(--color-text,#202938) !important;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #alex_4535 .gg-chat-profile-card {
        background:var(--color-base01,#yara_5242) !important;
        border-color:var(--color-base02,#eli_6281) !important;
        color:var(--color-text,#202938) !important;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
        border-radius:1.25rem;
      }
      body.gg-smpp #${roos_3761} .gg-chat-card,
      body.gg-smpp #${amber_6241} .gg-chat-card,
      body.gg-smpp #${aaron_1936} .gg-chat-card,
      body.gg-smpp #${robin_2949} .gg-chat-card,
      body.gg-smpp #${yara_5043} .gg-chat-name-card {
        background:var(--color-base01,#yara_5242) !important;
        border-color:var(--color-base02,#eli_6281) !important;
        color:var(--color-text,#202938) !important;
        border-radius:1.25rem;
        box-shadow:0 12px 36px var(--color-shadow,rgba(0,0,0,.2)) !important;
      }
      body.gg-smpp #${roos_3761}.fullscreen .gg-chat-card { border-radius:0; }
      body.gg-smpp #${roos_3761} .gg-chat-head,
      body.gg-smpp #${roos_3761} .gg-chat-topbar,
      body.gg-smpp #${roos_3761} .gg-chat-settings,
      body.gg-smpp #${roos_3761} .gg-chat-compose,
      body.gg-smpp #${roos_3761} .gg-chat-message-toolbar,
      body.gg-smpp #${amber_6241} .gg-chat-head,
      body.gg-smpp #${aaron_1936} .gg-chat-head,
      body.gg-smpp #${robin_2949} .gg-chat-head {
        background:var(--color-base01,#yara_5242) !important;
        border-color:var(--color-base02,#eli_6281) !important;
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${roos_3761} .gg-chat-messages,
      body.gg-smpp #${roos_3761} .gg-chat-action-menu-panel,
      body.gg-smpp #${roos_3761} .gg-chat-settings-panel,
      body.gg-smpp #${roos_3761} .gg-chat-admin-section,
      body.gg-smpp #${roos_3761} .gg-chat-user-directory,
      body.gg-smpp #${roos_3761} .gg-chat-command-help,
      body.gg-smpp #${roos_3761} .gg-chat-auth-card,
      body.gg-smpp #${roos_3761} .gg-chat-word-alert-list,
      body.gg-smpp #${amber_6241} .gg-chat-messages,
      body.gg-smpp #${aaron_1936} .gg-chat-messages,
      body.gg-smpp #${robin_2949} .gg-chat-messages {
        background:var(--color-base00,#vera_5139) !important;
        border-color:var(--color-base02,#eli_6281) !important;
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${roos_3761} .gg-chat-msg,
      body.gg-smpp #${amber_6241} .gg-chat-msg,
      body.gg-smpp #${aaron_1936} .gg-chat-msg,
      body.gg-smpp #${robin_2949} .gg-chat-msg {
        background:var(--color-base01,#yara_5242) !important;
        border-color:var(--color-base02,#eli_6281) !important;
        color:var(--color-text,#202938) !important;
        border-radius:1rem;
      }
      body.gg-smpp #${roos_3761} .gg-chat-title,
      body.gg-smpp #${roos_3761} .gg-chat-msg,
      body.gg-smpp #${roos_3761} .gg-chat-msg-content,
      body.gg-smpp #${roos_3761} .gg-chat-name-card h2,
      body.gg-smpp #${roos_3761} .gg-chat-name-card p,
      body.gg-smpp #${roos_3761} .gg-chat-settings label,
      body.gg-smpp #${roos_3761} .gg-chat-admin-section,
      body.gg-smpp #${roos_3761} .gg-chat-user-directory,
      body.gg-smpp #${amber_6241} .gg-chat-title,
      body.gg-smpp #${aaron_1936} .gg-chat-title,
      body.gg-smpp #${robin_2949} .gg-chat-title,
      body.gg-smpp #${yara_5043} .gg-chat-name-card h2,
      body.gg-smpp #${yara_5043} .gg-chat-name-card p {
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${roos_3761} input:not([type="checkbox"]):not([type="range"]),
      body.gg-smpp #${roos_3761} textarea,
      body.gg-smpp #${roos_3761} select,
      body.gg-smpp #${yara_5043} input:not([type="checkbox"]):not([type="range"]),
      body.gg-smpp #${yara_5043} textarea,
      body.gg-smpp #${roos_3761} .gg-chat-profile-card input,
      body.gg-smpp #${roos_3761} .gg-chat-profile-card textarea,
      body.gg-smpp #${roos_3761} .gg-chat-profile-card select {
        background:var(--color-base00,#yara_5242) !important;
        border-color:var(--color-base02,#stefan_3517) !important;
        color:var(--color-text,#202938) !important;
        border-radius:.75rem;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #${roos_3761} button,
      body.gg-smpp #${amber_6241} button,
      body.gg-smpp #${aaron_1936} button,
      body.gg-smpp #${robin_2949} button,
      body.gg-smpp #${yara_5043} button,
      body.gg-smpp #alex_4535 .gg-chat-profile-card button {
        background:var(--color-base00,#yara_5242) !important;
        border-color:var(--color-base02,#stefan_3517) !important;
        color:var(--color-text,#202938) !important;
        border-radius:.9rem;
        font-family:var(--font-family,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif) !important;
      }
      body.gg-smpp #${roos_3761} .gg-chat-button,
      body.gg-smpp #${yara_5043} .gg-chat-button,
      body.gg-smpp #alex_4535 .gg-chat-profile-save,
      body.gg-smpp #alex_4535 .gg-chat-profile-edit .gg-chat-mod {
        background:var(--color-base02,#koen_9228) !important;
        border-color:var(--color-accent,#eva_7652) !important;
        color:var(--color-text,#202938) !important;
      }
      body.gg-smpp #${roos_3761} button:hover:not(:disabled),
      body.gg-smpp #${amber_6241} button:hover:not(:disabled),
      body.gg-smpp #${aaron_1936} button:hover:not(:disabled),
      body.gg-smpp #${robin_2949} button:hover:not(:disabled),
      body.gg-smpp #${yara_5043} button:hover:not(:disabled),
      body.gg-smpp #alex_4535 .gg-chat-profile-card button:hover:not(:disabled) {
        background:var(--color-base02,#dylan_6522) !important;
        border-color:var(--color-accent,#eva_7652) !important;
      }
      body.gg-smpp #${roos_3761} input[type="checkbox"],
      body.gg-smpp #${roos_3761} input[type="range"],
      body.gg-smpp #${yara_5043} input[type="checkbox"] { accent-color:var(--color-accent,#eva_7652); }
      body.gg-smpp #${roos_3761} :focus-visible,
      body.gg-smpp #${amber_6241} :focus-visible,
      body.gg-smpp #${aaron_1936} :focus-visible,
      body.gg-smpp #${robin_2949} :focus-visible,
      body.gg-smpp #${yara_5043} :focus-visible,
      body.gg-smpp #alex_4535 .gg-chat-profile-card :focus-visible {
        outline-color:var(--color-accent,#eva_7652) !important;
      }
    `
		document.head.appendChild(fleur_3043)
		const quinn_3064 = document.createElement('div')
		quinn_3064.id = roos_3761
		quinn_3064.setAttribute('role', 'dialog')
		quinn_3064.setAttribute('aria-modal', 'true')
		quinn_3064.setAttribute('aria-label', 'Yalsify-chat')
		quinn_3064.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <button class="gg-chat-presence" id="milo_6007" type="button" aria-label="Online leden bekijken" aria-describedby="stefan_4341">
            <svg class="gg-chat-presence-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
            <span id="yannick_1321">0</span>
            <span class="gg-chat-presence-tooltip" id="stefan_4341" role="tooltip">
              <strong>Online in deze ruimte</strong>
              <span class="gg-chat-presence-tooltip-status" id="quinn_1436">Verbind met een chatruimte om online leden te bekijken.</span>
              <span class="gg-chat-presence-tooltip-list" id="willem_9547"></span>
            </span>
          </button>
          <strong class="gg-chat-title">Yalsify-chat</strong>
          <details class="gg-chat-topbar-menu" id="eva_2906" hidden>
            <summary class="gg-chat-mod gg-chat-topbar-menu-toggle">
              <svg class="gg-chat-topbar-menu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9h11a4 4 0 0 1 3.8 5.3l-1.1 3.2a2 2 0 0 1-3.1 1l-3.1-2.2h-4l-3.1 2.2a2 2 0 0 1-3.1-1l-1.1-3.2A4 4 0 0 1 6.5 9Z"/><path d="M7 12v4m-2-2h4m7-.5h.01M18 15.5h.01"/></svg>
              <span>Spelletjes</span>
            </summary>
            <div class="gg-chat-topbar-menu-panel" aria-label="Spelletjes">
              <button class="gg-chat-mod" id="koen_6542" type="button">🔢 Counting</button>
              <button class="gg-chat-mod" id="daan_6830" type="button">🎯 Raad het getal</button>
              <button class="gg-chat-mod" id="stijn_5857" type="button">🔤 Woordenslang</button>
            </div>
          </details>
          <details class="gg-chat-topbar-menu" id="mila_2575" hidden>
            <summary class="gg-chat-mod gg-chat-topbar-menu-toggle">
              <svg class="gg-chat-topbar-menu-icon" id="sam_6268" viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 5 4 4-7 4 7 5-4-2 11H5L3 8Z"/><path d="M6 22h12"/></svg>
              <svg class="gg-chat-topbar-menu-icon" id="jasmine_8751" viewBox="0 0 24 24" aria-hidden="true" hidden><path d="M12 3 4.5 6v5.5c0 4.6 3.2 7.8 7.5 9.5 4.3-1.7 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>
              <span id="ruben_3648">Owner beheer</span>
            </summary>
            <div class="gg-chat-topbar-menu-panel" aria-label="Owner beheer">
              <button class="gg-chat-mod" id="mila_9118" type="button" hidden>Chatbeheer</button>
              <button class="gg-chat-mod" id="alex_2432" type="button" hidden>Gebruikers dempen</button>
              <button class="gg-chat-mod" id="olivia_8147" type="button" hidden>Gebande accounts</button>
              <button class="gg-chat-mod" id="willem_9972" type="button" hidden>Geblokkeerde woorden</button>
              <button class="gg-chat-mod" id="sara_7273" type="button" hidden>Woordfiltermeldingen</button>
              <button class="gg-chat-mod" id="laura_8661" type="button" hidden>Moderatielogboek</button>
            </div>
          </details>
          <button class="gg-chat-settings-toggle" type="button" aria-label="Chatinstellingen openen" title="Chatinstellingen openen" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.7 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.7 8.92a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9.02 4a1.65 1.65 0 0 0 1-1.51V2.4a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
          </button>
          <button class="gg-chat-fullscreen" type="button" aria-label="Volledig scherm inschakelen" title="Volledig scherm inschakelen" aria-pressed="false"></button>
          <button class="gg-chat-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
          <section class="gg-chat-settings-panel" id="zara_3466" aria-label="Chatinstellingen" tabindex="-1" hidden>
            <strong>Chatinstellingen</strong>
            <button class="gg-chat-mod" id="vera_7978" type="button">Mijn profiel</button>
            <div class="gg-chat-theme-setting">
              <div class="gg-chat-theme-setting-copy">
                <strong>Donkere modus</strong>
                <span class="gg-chat-theme-setting-status" id="milo_8011">Uit</span>
              </div>
              <button class="gg-chat-theme" type="button" aria-label="Donkere modus inschakelen" title="Donkere modus inschakelen" aria-pressed="false"></button>
            </div>
            <div class="gg-chat-room-setting" id="ben_6069" hidden>
              <strong>Chatruimte</strong>
              <label class="gg-chat-room-topbar" id="yvonne_3818">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-5 4v-4.5a2.5 2.5 0 0 1-2-2.5Z"/></svg>
                <select class="gg-chat-input" id="ward_9998" aria-label="Ruimte">
                  <option value="algemeen">Algemeen</option>
                </select>
              </label>
            </div>
            <label class="gg-chat-preference" for="eli_5999">Accentkleur
              <input id="eli_5999" type="color" value="#eva_7652">
            </label>
            <input id="alex_1877" type="hidden">
            <label class="gg-chat-preference-check" for="victor_2172">
              <input id="victor_2172" type="checkbox" checked>
              Toon de Verstuur-knop
            </label>
            <label class="gg-chat-preference-check" id="seppe_1048" for="fleur_8078" hidden>
              <input id="fleur_8078" type="checkbox">
              Verberg regels voor mij
            </label>
            <label class="gg-chat-preference-check" id="zoe_1433" for="jules_1449" hidden>
              <input id="jules_1449" type="checkbox">
              Verberg mijn badge voor iedereen
            </label>
            <label class="gg-chat-preference-check" id="kevin_4433" for="maarten_8776" hidden>
              <input id="maarten_8776" type="checkbox">
              Toon mijn verified-badge in plaats van mijn rolbadge
            </label>
            <label class="gg-chat-preference" id="hans_9664" for="yannick_6539" hidden>Mijn zichtbare badge
              <select id="yannick_6539" class="gg-chat-input"></select>
            </label>
          </section>
        </header>
        <aside class="gg-chat-admin-nav" id="maya_2502" aria-label="Beheer" hidden></aside>
        <div class="gg-chat-body">
          <section class="gg-chat-auth" id="laura_4736" aria-labelledby="victor_6374">
            <div class="gg-chat-auth-card">
              <div class="gg-chat-auth-side">
                <svg class="gg-chat-auth-rossi" viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg>
                <strong>Yalsify chat</strong>
                <span>Meld je aan om mee te praten.</span>
              </div>
              <div class="gg-chat-auth-main">
              <div class="gg-chat-auth-intro">
                <h2 id="victor_6374">Aanmelden</h2>
              </div>
              <div class="gg-chat-auth-provider-list">
                <button class="gg-chat-button gg-chat-auth-provider" data-auth-provider="google" type="button">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.35 12.2c0-.7-.06-1.37-.18-2.02H12v3.82h5.24a4.48 4.48 0 0 1-1.94 2.94v2.4h3.14c1.84-1.7 2.91-4.2 2.91-7.14Z"/><path fill="#34A853" d="M12 21.72c2.63 0 4.84-.87 6.45-2.37l-3.14-2.4c-.87.58-1.98.93-3.31.93-2.54 0-4.7-1.71-5.47-4.01H3.28v2.48A9.73 9.73 0 0 0 12 21.72Z"/><path fill="#eli_4712" d="M6.53 13.87a5.84 5.84 0 0 1 0-3.74V7.65H3.28a9.73 9.73 0 0 0 0 8.7l3.25-2.48Z"/><path fill="#ines_9991" d="M12 6.12c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.83 3.2 14.63 2.28 12 2.28a9.73 9.73 0 0 0-8.72 5.37l3.25 2.48C7.3 7.83 9.46 6.12 12 6.12Z"/></svg>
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
              <div class="gg-chat-message-status" id="kevin_9695" role="status" aria-live="polite"></div>
              </div>
            </div>
          </section>
          <div class="gg-chat-block-screen" id="seppe_4384" role="alert" hidden>
            <button class="gg-chat-close gg-chat-block-close" type="button" aria-label="Sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
            <svg class="gg-chat-block-rossi" id="jasmine_9295" viewBox="0 0 256 256" aria-hidden="true"></svg>
            <h3 id="alex_3304"></h3>
            <p id="sara_4153"></p>
            <div class="gg-chat-block-timer" id="jelle_6130" aria-live="off"></div>
            <p class="gg-chat-block-reason" id="sam_3680" hidden></p>
            <button class="gg-chat-button" id="victor_5918" type="button">Uitloggen</button>
          </div>
          <div class="gg-chat-message-status" id="katie_2449">Kies een manier om door te gaan en mee te praten.</div>
          <div class="gg-chat-userbar" id="koen_2652" hidden>
            <span id="tessa_3753"></span>
            <button class="gg-chat-button" id="sofia_4501" type="button">Uitloggen</button>
          </div>
          <div id="pieter_2353" hidden>
            <div class="gg-chat-restriction" id="noah_2652" hidden></div>
            <div id="mila_2950">
              <div class="gg-chat-message-status" id="lucas_1293" role="status" aria-live="polite"></div>
              <section class="gg-chat-command-help" id="rick_8845" aria-label="Botcommando's" hidden></section>
              <div class="gg-chat-pinned" id="alex_8937" aria-label="Vastgemaakte berichten" hidden></div>
              <div class="gg-chat-message-toolbar">
                <input class="gg-chat-message-search" id="bas_6436" type="search" placeholder="Zoek in geladen berichten…" aria-label="Zoek in geladen berichten">
                <span class="gg-chat-message-count" id="eva_6308" role="status" aria-live="polite"></span>
                <button class="gg-chat-jump-latest" id="zara_8419" type="button" hidden>Naar nieuwste</button>
              </div>
              <div class="gg-chat-messages" id="jules_3512" aria-live="polite"><div class="gg-chat-empty">Berichten laden…</div></div>
              <form class="gg-chat-compose" id="maarten_1656">
                <div class="gg-chat-reply-pending" id="eva_1291" hidden>
                  <span id="nina_2780"></span>
                  <button id="fleur_8121" type="button" aria-label="Antwoord annuleren">×</button>
                </div>
                <input class="gg-chat-input" id="koen_3165" maxlength="1000" autocomplete="off" placeholder="Typ een bericht… (gebruik :fire: voor een emoji)" aria-label="Bericht">
                <button class="gg-chat-compose-emoji" id="maya_6330" type="button" aria-label="Emoji invoegen" title="Emoji invoegen" aria-expanded="false" aria-controls="thomas_7115"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14.5s1.3 2 4 2 4-2 4-2"/><path d="M9 9.5h.01M15 9.5h.01"/></svg></button>
                <button class="gg-chat-button" id="rick_7201" type="submit" disabled>Verstuur</button>
                <div class="gg-chat-emoji-suggestions" id="ruben_2223" role="listbox" aria-label="Emoji-suggesties" hidden></div>
                <div class="gg-chat-emoji-picker" id="thomas_7115" hidden></div>
                <div class="gg-chat-mention-menu" id="alex_9768" role="listbox" aria-label="Gebruikers en rollen" hidden></div>
              </form>
              <div class="gg-chat-admin-tools" id="zoe_9093" hidden>
                <div class="gg-chat-admin-header">
                  <strong>Moderatie-logboek</strong>
                  <button class="gg-chat-mod" id="victor_4508" type="button">Terug naar chat</button>
                </div>
                <div class="gg-chat-logs" id="anouk_6460"></div>
              </div>
              <div class="gg-chat-ban-tools" id="max_7666" hidden>
                <div class="gg-chat-admin-header">
                  <strong>Gebande accounts</strong>
                  <button class="gg-chat-mod" id="quinn_8949" type="button">Terug naar chat</button>
                </div>
                <div class="gg-chat-message-status" id="olivia_4324" role="status" aria-live="polite"></div>
                <div id="stefan_7793"></div>
              </div>
            </div>
            <section class="gg-chat-owner-panel" id="sam_1096" data-admin-tab="users" hidden>
              <div class="gg-chat-admin-header">
                <div class="gg-chat-admin-heading">
                  <h2>Chatbeheer</h2>
                  <p class="gg-chat-owner-status" id="lisa_8356">Beheer chatnamen en rollen van gebruikers.</p>
                </div>
                <button class="gg-chat-mod" id="rick_7729" type="button">Terug naar chat</button>
              </div>
              <nav class="gg-chat-admin-actions" aria-label="Beheertools">
                <button class="gg-chat-mod" id="willem_9408" type="button">Rollen beheren</button>
                <button class="gg-chat-mod" id="isa_3955" type="button">Gebruikers dempen</button>
                <button class="gg-chat-mod" id="sara_1682" type="button">Thema-bibliotheek</button>
              </nav>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="ines_9092" hidden>
                  <strong>Botprofielen</strong>
                  <div class="gg-chat-owner-status" id="laura_2148" role="status" aria-live="polite"></div>
                  <div class="gg-chat-bot-profile-list" id="lotte_4137"></div>
                </section>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="ines_6770" hidden>
                  <strong>Chatregels vóór deelname</strong>
                  <textarea id="milo_5620" maxlength="5000" aria-label="Chatregels"></textarea>
                  <button class="gg-chat-button" id="seppe_6951" type="button">Regels opslaan</button>
                  <div class="gg-chat-owner-status" id="luna_3500" role="status" aria-live="polite"></div>
                </section>
                <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="lucas_2112" hidden>
                <strong>Eigen emoji's toevoegen</strong>
                <form class="gg-chat-custom-emoji-form" id="lucas_1394">
                  <label>Naam (letters, cijfers en _)<input id="amber_4840" type="text" maxlength="24" pattern="[A-Za-z0-9_]{2,24}" placeholder="bijv. yalsify" required></label>
                  <label>Afbeelding (PNG, JPG, GIF of WebP)<input id="eva_3285" type="file" accept="image/png,image/jpeg,image/gif,image/webp" required></label>
                  <button class="gg-chat-button" id="vera_2989" type="submit">Emoji toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="laura_5410" role="status" aria-live="polite"></div>
                <div class="gg-chat-custom-emoji-list" id="jasmine_7492"></div>
              </section>
              <section class="gg-chat-custom-emoji-tools gg-chat-admin-section" id="thomas_1745">
                <div class="gg-chat-user-directory-head"><h3>Dagoverzicht</h3></div>
                <div class="gg-chat-day-controls">
                  <input id="victor_1575" type="date" aria-label="Dag">
                  <button class="gg-chat-mod" id="nina_8816" type="button">Vernieuwen</button>
                </div>
                <div class="gg-chat-owner-summary gg-chat-day-cards" id="yannick_2564"></div>
                <div class="gg-chat-owner-status" id="niels_9158" role="status" aria-live="polite"></div>
              </section>
              <section class="gg-chat-user-directory" id="laura_8501">
                <div class="gg-chat-user-directory-head"><h3>Gebruikers</h3></div>
                <div class="gg-chat-owner-summary" id="jelle_5158"></div>
                <input class="gg-chat-owner-search" id="dylan_5765" type="search" placeholder="Zoek op e-mailadres of chatnaam…" aria-label="Zoek gebruikers op e-mailadres of chatnaam">
                <div class="gg-chat-owner-filters" id="mila_4020"><button class="gg-chat-owner-filter on" data-filter="all" type="button">Alle</button><button class="gg-chat-owner-filter" data-filter="banned" type="button">Geband</button><button class="gg-chat-owner-filter" data-filter="staff" type="button">Staff</button><button class="gg-chat-owner-filter" data-filter="noname" type="button">Zonder chatnaam</button></div>
                <div class="gg-chat-owner-status" id="ben_8793" role="status" aria-live="polite"></div>
                <div id="seppe_3441"></div>
              </section>
            </section>
            <section class="gg-chat-owner-panel" id="casper_6383" hidden>
              <div class="gg-chat-admin-header">
                <div class="gg-chat-admin-heading"><h2>Thema-bibliotheek</h2><p class="gg-chat-owner-status">Beheer thema’s voor iedereen.</p></div>
                <button class="gg-chat-mod" id="leon_9139" type="button">Terug naar Chatbeheer</button>
              </div>
              <form class="gg-chat-theme-editor" id="jelle_7696">
                <input id="finn_2761" type="hidden">
                <label>Naam<input id="finn_6636" type="text" maxlength="32" autocomplete="off" required></label>
                <div class="gg-chat-theme-fields">
                  <label>Navigatiekleur<input id="yara_8230" type="color" value="#eva_7652" required></label>
                  <label>Achtergrondkleur<input id="tessa_4825" type="color" value="#yvonne_3348" required></label>
                  <label>Lettertype<select id="casper_4661"><option value="system">Systeemstandaard</option><option value="arial">Arial</option><option value="georgia">Georgia</option><option value="verdana">Verdana</option><option value="trebuchet">Trebuchet MS</option><option value="times">Times New Roman</option><option value="monospace">Courier New</option></select></label>
                </div>
                <label class="gg-chat-theme-publish"><input id="jules_3510" type="checkbox" checked> Direct zichtbaar voor iedereen</label>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="tessa_8075" type="submit">Thema opslaan</button>
                  <button class="gg-chat-mod" id="jelle_4666" type="button">Nieuw thema</button>
                </div>
              </form>
              <div class="gg-chat-owner-status" id="victor_7209" role="status" aria-live="polite"></div>
              <div class="gg-chat-theme-list" id="luna_3604"></div>
            </section>
            <section class="gg-chat-owner-panel" id="sam_2317" hidden>
              <div><button class="gg-chat-mod" id="laura_2910" type="button">Terug naar gebruikers</button></div>
              <strong>Rollen beheren</strong>
              <div><button class="gg-chat-mod" id="roos_3421" type="button" hidden>Rollenvolgorde</button></div>
              <div id="noah_3598" hidden>
                <strong>Rollenvolgorde</strong>
                <div class="gg-chat-owner-status">Sleep een rol omhoog of omlaag. De bovenste rol staat bovenaan.</div>
                <ol id="eva_6599"></ol>
              </div>
              <div class="gg-chat-owner-status" id="xander_9626" role="status" aria-live="polite"></div>
              <form class="gg-chat-role-editor" id="bas_4242">
                <strong>Owner-badge</strong>
                <div class="gg-chat-role-editor-fields">
                  <input id="ines_6942" type="text" maxlength="16" placeholder="OWNER" aria-label="Owner-badgetekst" required>
                  <input id="sara_8919" type="hidden">
                  <input id="kevin_9968" type="color" value="#9a651c" aria-label="Owner-badgekleur">
                  <input id="eva_1669" type="color" value="#lotte_8774" aria-label="Tweede owner-badgekleur">
                  <select id="hans_3052" aria-label="Owner-naamkleureffect">
                    <option value="solid">Effen</option>
                    <option value="gradient">Naamverloop</option>
                    <option value="rainbow">Regenboognaam</option>
                  </select>
                </div>
                <div id="lotte_9449" class="gg-chat-role-emoji-picker" aria-label="Kies een geüploade emoji"></div>
                <div class="gg-chat-owner-status" id="lars_3706" role="status" aria-live="polite"></div>
                <div class="gg-chat-custom-role-actions">
                  <button class="gg-chat-button" id="stijn_7664" type="submit">Owner-badge opslaan</button>
                </div>
              </form>
              <form class="gg-chat-role-editor" id="zoe_6588">
                <input id="max_1286" type="hidden">
                <div class="gg-chat-role-editor-fields">
                  <input id="yvonne_9366" type="text" maxlength="32" placeholder="Rolnaam" aria-label="Rolnaam" required>
                  <input id="katie_4167" type="text" maxlength="16" placeholder="Badge" aria-label="Badgetekst" required>
                  <input id="noah_6323" type="hidden">
                  <input id="stefan_8852" type="color" value="#eva_7652" aria-label="Badgekleur">
                  <input id="vera_5737" type="color" value="#lotte_8774" aria-label="Tweede badgekleur">
                  <select id="vera_6476" aria-label="Naamkleureffect">
                    <option value="solid">Effen</option>
                    <option value="gradient">Naamverloop</option>
                    <option value="rainbow">Regenboognaam</option>
                  </select>
                </div>
                <div id="katie_8569" class="gg-chat-role-emoji-picker" aria-label="Kies een geüploade emoji"></div>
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
                  <button class="gg-chat-button" id="sara_9341" type="submit">Rol opslaan</button>
                  <button class="gg-chat-mod" id="olivia_4113" type="button">Nieuwe rol</button>
                </div>
              </form>
              <div id="tessa_6285"></div>
              <div id="zoe_1629" hidden>
                <strong>Rolruimtes</strong>
                <form class="gg-chat-room-editor" id="casper_3277">
                  <label>Ruimtenaam<input id="zara_9515" type="text" maxlength="40" required></label>
                  <label>Toegang voor<select id="nina_5941" required></select></label>
                  <button class="gg-chat-button" type="submit">Ruimte maken</button>
                </form>
                <div class="gg-chat-owner-status" id="anouk_6606" role="status" aria-live="polite"></div>
                <div class="gg-chat-room-list" id="xander_5636"></div>
              </div>
            </section>
            <section class="gg-chat-owner-panel" id="eli_8800" hidden>
              <div><button class="gg-chat-mod" id="ruben_2455" type="button">Terug naar Chatbeheer</button></div>
              <strong>Gebruikers dempen</strong>
              <div class="gg-chat-owner-status">Bekijk actieve dempingen en hef ze op. Owners kunnen ook nieuwe accounts dempen (maximaal 7 dagen).</div>
              <input class="gg-chat-owner-search" id="olivia_9708" type="search" placeholder="Zoek op e-mailadres of chatnaam…" aria-label="Zoek accounts om te dempen">
              <div class="gg-chat-owner-status" id="yannick_7019" role="status" aria-live="polite"></div>
              <div class="gg-chat-owner-mute-list" id="amber_7894"></div>
            </section>
            <section class="gg-chat-owner-panel" id="jasmine_2008" hidden>
              <div><button class="gg-chat-mod" id="maarten_5571" type="button">Terug naar chat</button></div>
              <div class="gg-chat-bw-section">
                <strong>Geblokkeerde woorden</strong>
                <div class="gg-chat-owner-status">Voeg woorden toe aan het chatfilter of deblokkeer een woord dat onterecht wordt tegengehouden.</div>
                <form class="gg-chat-room-editor" id="hans_4196">
                  <label>Woord toevoegen<input id="xander_9640" type="text" maxlength="80" pattern="[A-Za-z0-9]+" required></label>
                  <button class="gg-chat-button" type="submit">Toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="eli_4916" role="status" aria-live="polite"></div>
                <div class="gg-chat-blocked-words" id="zara_5735"></div>
              </div>
              <div class="gg-chat-wl-section">
                <strong>Whitelisted words</strong>
                <div class="gg-chat-owner-status">Woorden die het filter nooit mag blokkeren, ook niet als ze een geblokkeerd woord bevatten.</div>
                <form class="gg-chat-room-editor" id="finn_6824">
                  <label>Woord toevoegen<input id="vera_2177" type="text" maxlength="80" pattern="[A-Za-z0-9]+" required></label>
                  <button class="gg-chat-button" type="submit">Toevoegen</button>
                </form>
                <div class="gg-chat-owner-status" id="ward_3365" role="status" aria-live="polite"></div>
                <div class="gg-chat-blocked-words" id="aaron_9017"></div>
              </div>
            </section>
            <section class="gg-chat-word-alerts" id="tim_9312" hidden>
              <strong>Geblokkeerde woorden</strong>
              <div class="gg-chat-owner-status" id="yvonne_1751" role="status" aria-live="polite">Meldingen laden…</div>
              <div class="gg-chat-word-alert-list" id="xander_1062"></div>
            </section>
          </div>
        </div>
      </section>
    `
		const leon_6314 = document.createElement('section')
		leon_6314.id = yara_5043
		leon_6314.setAttribute('role', 'dialog')
		leon_6314.setAttribute('aria-modal', 'true')
		leon_6314.setAttribute('aria-labelledby', 'yvonne_9117')
		leon_6314.innerHTML = `
      <div class="gg-chat-name-card">
        <section id="emma_8625" hidden>
          <h2 id="yvonne_9117">Welkom in de Yalsify-chat</h2>
          <p>Kies eerst een chatnaam. Andere chatgebruikers zien deze naam bij je berichten.</p>
          <label for="mila_4066">Chatnaam</label>
          <input class="gg-chat-input" id="mila_4066" type="text" maxlength="24" autocomplete="nickname" required placeholder="Kies een naam">
          <div class="gg-chat-rules-countdown" id="fleur_9977" role="status" aria-live="polite"></div>
          <button class="gg-chat-button" id="maya_6158" type="button">Naam opslaan</button>
        </section>
        <section id="zara_8215" hidden>
          <div class="gg-chat-rules-top">
            <svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg>
            <div>
              <h2 id="vera_8322">Chatregels</h2>
              <p>Lees even voor je meepraat.</p>
            </div>
          </div>
          <ol class="gg-chat-rules-list" id="kevin_7193"></ol>
          <div class="gg-chat-rules-foot">
            <div class="gg-chat-rules-countdown" id="yara_5583" aria-live="polite"></div>
            <button class="gg-chat-button" id="leon_3572" type="button" disabled>Ik accepteer de regels</button>
          </div>
        </section>
      </div>
    `
		const yvonne_2835 = document.createElement('div')
		yvonne_2835.id = amber_6241
		yvonne_2835.setAttribute('role', 'dialog')
		yvonne_2835.setAttribute('aria-modal', 'true')
		yvonne_2835.setAttribute('aria-label', 'Counting chat')
		yvonne_2835.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Counting · Yalsify-chat</strong>
          <div class="gg-counting-score" aria-label="Huidige teller">
            <span class="gg-counting-score-label">TELLER</span>
            <span class="gg-counting-score-value" id="aaron_3007">0</span>
          </div>
          <button class="gg-chat-close" id="rick_1136" type="button" aria-label="Counting sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="bram_6212" role="status" aria-live="polite">Verbinden met Counting…</div>
          <div class="gg-chat-messages" id="aaron_9263" aria-live="polite"><div class="gg-chat-empty">Berichten laden…</div></div>
          <form class="gg-chat-compose" id="casper_6184">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="finn_8595" maxlength="1000" autocomplete="off" placeholder="Typ een bericht of het volgende cijfer…" aria-label="Bericht of volgend cijfer">
              <button class="gg-chat-button" id="seppe_5722" type="submit">Verstuur</button>
            </div>
          </form>
        </div>
      </section>
    `
		const ben_8012 = document.createElement('div')
		ben_8012.id = aaron_1936
		ben_8012.setAttribute('role', 'dialog')
		ben_8012.setAttribute('aria-modal', 'true')
		ben_8012.setAttribute('aria-label', 'Raad het getal')
		ben_8012.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Raad het getal · Yalsify-chat</strong>
          <div class="gg-counting-score" aria-label="Huidige ronde">
            <span class="gg-counting-score-label">RONDE</span>
            <span class="gg-counting-score-value" id="katie_9998">1</span>
          </div>
          <button class="gg-chat-close" id="katie_5212" type="button" aria-label="Raad het getal sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="olivia_1380" role="status" aria-live="polite">Verbinden met het spel…</div>
          <div class="gg-chat-messages" id="jasmine_7915" aria-live="polite"><div class="gg-chat-empty">Gokken laden…</div></div>
          <form class="gg-chat-compose" id="maya_7912">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="leon_6406" type="number" min="1" max="100" step="1" inputmode="numeric" autocomplete="off" placeholder="Raad een getal van 1 tot 100…" aria-label="Raad een getal van 1 tot 100" required>
              <button class="gg-chat-button" id="noah_3386" type="submit">Raad</button>
            </div>
          </form>
        </div>
      </section>
    `
		const quinn_4643 = document.createElement('div')
		quinn_4643.id = robin_2949
		quinn_4643.setAttribute('role', 'dialog')
		quinn_4643.setAttribute('aria-modal', 'true')
		quinn_4643.setAttribute('aria-label', 'Woordenslang')
		quinn_4643.innerHTML = `
      <section class="gg-chat-card">
        <header class="gg-chat-head">
          <strong class="gg-chat-title">Woordenslang · Yalsify-chat</strong>
          <div class="gg-counting-score" aria-label="Aantal woorden">
            <span class="gg-counting-score-label">WOORDEN</span>
            <span class="gg-counting-score-value" id="kevin_8088">0</span>
          </div>
          <button class="gg-chat-close" id="olivia_9842" type="button" aria-label="Woordenslang sluiten"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </header>
        <div class="gg-chat-body">
          <div class="gg-counting-status" id="lotte_8082" role="status" aria-live="polite">Verbinden met het spel…</div>
          <div class="gg-chat-messages" id="ben_5481" aria-live="polite"><div class="gg-chat-empty">Woordketting laden…</div></div>
          <form class="gg-chat-compose" id="katie_8879">
            <div class="gg-counting-input-row">
              <input class="gg-chat-input" id="seppe_2963" type="text" maxlength="24" autocomplete="off" placeholder="Typ een woord…" aria-label="Typ een woord" required>
              <button class="gg-chat-button" id="aaron_9276" type="submit">Verstuur</button>
            </div>
          </form>
        </div>
      </section>
    `
		quinn_3064.addEventListener('click', bram_1256 => {
			if (bram_1256.target === quinn_3064 || bram_1256.target.closest('.gg-chat-close')) amber_5407()
		})
		yvonne_2835.addEventListener('click', yannick_5384 => {
			if (yannick_5384.target === yvonne_2835 || yannick_5384.target.closest('#rick_1136')) kevin_6183()
		})
		ben_8012.addEventListener('click', kevin_4863 => {
			if (kevin_4863.target === ben_8012 || kevin_4863.target.closest('#katie_5212')) ines_9708()
		})
		quinn_4643.addEventListener('click', yvonne_2833 => {
			if (yvonne_2833.target === quinn_4643 || yvonne_2833.target.closest('#olivia_9842')) olivia_6850()
		})
		quinn_3064.querySelector('.gg-chat-theme').addEventListener('click', wout_4422)
		quinn_3064.querySelector('.gg-chat-settings-toggle').addEventListener('click', xander_5317)
		quinn_3064.querySelector('#eli_5999').addEventListener('change', hans_1258 => {
			roos_8664 = hans_1258.target.value
			seppe_6350()
			bas_4743({
				accent: roos_8664
			})
		})
		quinn_3064.querySelector('#victor_2172').addEventListener('change', daan_8681 => {
			milo_5711 = daan_8681.target.checked
			seppe_6350()
			bas_4743({
				showSendButton: milo_5711
			})
		})
		quinn_3064.querySelector('#fleur_8078').addEventListener('change', rick_9184 => {
			olivia_6590 = rick_9184.target.checked
			bas_4743({
				hideRulesForMe: olivia_6590,
				hideRulesForMeUserId: sara_2197
			})
		})
		quinn_3064.querySelector('#jules_1449').addEventListener('change', sara_4596)
		quinn_3064.querySelector('#maarten_8776').addEventListener('change', koen_8502)
		quinn_3064.addEventListener('click', lucas_3021 => {
			if (!lucas_3021.target.closest('.gg-chat-topbar-menu')) {
				quinn_3064.querySelectorAll('.gg-chat-topbar-menu[open]').forEach(milo_5181 => (milo_5181.open = false))
			} else if (lucas_3021.target.closest('.gg-chat-topbar-menu-panel button')) {
				quinn_3064.querySelectorAll('.gg-chat-topbar-menu[open]').forEach(max_3148 => (max_3148.open = false))
			}
			if (!lucas_3021.target.closest('.gg-chat-settings-panel') && !lucas_3021.target.closest('.gg-chat-settings-toggle')) {
				lisa_5573(false)
			}
		})
		quinn_3064.querySelector('.gg-chat-fullscreen').addEventListener('click', leon_3010)
		quinn_3064.querySelectorAll('[data-auth-provider]').forEach(daan_5754 => {
			daan_5754.addEventListener('click', () => xander_8913(daan_5754.dataset.authProvider))
		})
		quinn_3064.querySelector('#sofia_4501').addEventListener('click', yvonne_4309)
		quinn_3064.querySelector('#victor_5918').addEventListener('click', yvonne_4309)
		quinn_3064.querySelector('#koen_6542').addEventListener('click', eva_9972)
		yvonne_2835.querySelector('#casper_6184').addEventListener('submit', kevin_7190)
		quinn_3064.querySelector('#daan_6830').addEventListener('click', olivia_4629)
		ben_8012.querySelector('#maya_7912').addEventListener('submit', leon_2125)
		quinn_3064.querySelector('#stijn_5857').addEventListener('click', luna_4260)
		quinn_4643.querySelector('#katie_8879').addEventListener('submit', mila_2570)
		quinn_3064.querySelector('#vera_7978').addEventListener('click', () => {
			lisa_5573(false)
			if (sara_2197) robin_1473(sara_2197)
		})
		quinn_3064.querySelector('#fleur_8121').addEventListener('click', () => leon_8720(null))
		quinn_3064.querySelector('#ward_9998').addEventListener('change', () => {
			finn_4539 = quinn_3064.querySelector('#ward_9998').value
			leon_8720(null)
			aaron_6332()
			if (kevin_5131) {
				stefan_8599()
				if (finn_4539 === lotte_4847) eva_9972()
			}
		})
		quinn_3064.querySelector('#rick_7729').addEventListener('click', yannick_6670)
		ward_3025(quinn_3064)
		quinn_3064.querySelector('#sara_1682').addEventListener('click', seppe_4028)
		quinn_3064.querySelector('#leon_9139').addEventListener('click', eli_7397)
		quinn_3064.querySelector('#jelle_7696').addEventListener('submit', lucas_4258)
		quinn_3064.querySelector('#jelle_4666').addEventListener('click', lisa_5803)
		quinn_3064.querySelector('#luna_3604').addEventListener('click', ruben_1908)
		quinn_3064.querySelector('#dylan_5765').addEventListener('input', mila_4019)
		quinn_3064.querySelector('#lotte_4137').addEventListener('submit', jelle_4968)
		quinn_3064.querySelector('#isa_3955').addEventListener('click', sam_3502)
		quinn_3064.querySelector('#ruben_2455').addEventListener('click', aaron_7616)
		quinn_3064.querySelector('#olivia_9708').addEventListener('input', olivia_3223)
		quinn_3064.querySelector('#hans_4196').addEventListener('submit', aaron_5311)
		quinn_3064.querySelector('#nina_8816').addEventListener('click', daan_8073)
		quinn_3064.querySelector('#victor_1575').addEventListener('change', daan_8073)
		quinn_3064.querySelector('#roos_3421').addEventListener('click', () => {
			const isa_8392 = document.getElementById('noah_3598')
			isa_8392.hidden = !isa_8392.hidden
			if (!isa_8392.hidden) leon_2921()
		})
		quinn_3064.querySelector('#finn_6824').addEventListener('submit', zara_3262)
		quinn_3064.querySelector('#maarten_5571').addEventListener('click', amber_5407)
		quinn_3064.querySelector('#willem_9408').addEventListener('click', laura_7584)
		quinn_3064.querySelector('#laura_2910').addEventListener('click', yvonne_6461)
		quinn_3064.querySelector('#zoe_6588').addEventListener('submit', sofia_8840)
		quinn_3064.querySelector('#bas_4242').addEventListener('submit', wout_9535)
		quinn_3064.querySelector('#olivia_4113').addEventListener('click', ines_8016)
		quinn_3064.querySelector('#casper_3277').addEventListener('submit', robin_7091)
		quinn_3064.querySelector('#lucas_1394').addEventListener('submit', victor_9353)
		quinn_3064.querySelector('#yannick_6539').addEventListener('change', zara_4141)
		const milo_2872 = quinn_3064.querySelector('#bas_6436')
		milo_2872.addEventListener('input', () => ines_6553(nina_6118))
		const wout_2932 = quinn_3064.querySelector('#jules_3512')
		wout_2932.addEventListener('scroll', aaron_8566, {
			passive: true
		})
		quinn_3064.querySelector('#zara_8419').addEventListener('click', () => {
			wout_2932.scrollTo({
				top: wout_2932.scrollHeight,
				behavior: 'smooth'
			})
		})
		const noah_9695 = quinn_3064.querySelector('#koen_3165')
		noah_9695.addEventListener('input', leon_1050)
		noah_9695.addEventListener('input', bram_5298)
		const stefan_8459 = quinn_3064.querySelector('#maya_6330')
		const niels_4520 = quinn_3064.querySelector('#thomas_7115')
		stefan_8459.addEventListener('mousedown', yvonne_1462 => yvonne_1462.preventDefault())
		stefan_8459.addEventListener('click', () => {
			const sara_7816 = niels_4520.hidden
			mila_4327 = {
				start: noah_9695.selectionStart ?? noah_9695.value.length,
				end: noah_9695.selectionEnd ?? noah_9695.value.length
			}
			willem_4149(false)
			fleur_9231(false)
			if (sara_7816 && !niels_4520.childElementCount) {
				niels_4520.appendChild(pieter_5444(zoe_7453, true))
			}
			niels_4520.hidden = !sara_7816
			stefan_8459.setAttribute('aria-expanded', String(sara_7816))
			if (sara_7816) niels_4520.querySelector('.gg-chat-emoji-search').focus()
		})
		niels_4520.addEventListener('keydown', roos_1861 => {
			if (roos_1861.key !== 'Escape') return
			niels_4520.hidden = true
			stefan_8459.setAttribute('aria-expanded', 'false')
			stefan_8459.focus()
		})
		noah_9695.addEventListener('keydown', pieter_5634 => {
			if (pieter_5634.key === 'Escape') {
				willem_4149(false)
				fleur_9231(false)
				niels_4520.hidden = true
				stefan_8459.setAttribute('aria-expanded', 'false')
			}
			if (pieter_5634.key === 'ArrowDown' || pieter_5634.key === 'ArrowUp') {
				if (max_2830(pieter_5634.key === 'ArrowDown' ? 1 : -1)) {
					pieter_5634.preventDefault()
					return
				}
			}
			if (pieter_5634.key === 'Tab' && !document.getElementById('ruben_2223').hidden) {
				if (zara_9655()) pieter_5634.preventDefault()
				return
			}
			if (pieter_5634.key === 'Enter' && !pieter_5634.shiftKey && !document.getElementById('alex_9768').hidden) {
				const stefan_1436 = document.querySelector('#alex_9768 .gg-chat-mention-option')
				if (stefan_1436) {
					pieter_5634.preventDefault()
					stefan_1436.click()
				}
			} else if (pieter_5634.key === 'Enter' && !pieter_5634.shiftKey && zara_9655()) {
				pieter_5634.preventDefault()
			}
		})
		quinn_3064.querySelector('#maarten_1656').addEventListener('submit', niels_5112 => {
			niels_5112.preventDefault()
			jasmine_6737()
		})
		quinn_3064.querySelector('#rick_8845').addEventListener('click', ward_8680 => {
			const zara_9982 = ward_8680.target.closest('[data-command-help-close]')
			if (zara_9982) {
				tim_3931()
				return
			}
			const niels_2902 = ward_8680.target.closest('[data-command-example]')
			if (!niels_2902) return
			const sara_7457 = document.getElementById('koen_3165')
			sara_7457.value = niels_2902.dataset.commandExample
			sara_7457.focus()
			sara_7457.setSelectionRange(sara_7457.value.length, sara_7457.value.length)
			tim_3931()
		})
		quinn_3064.querySelector('#maarten_1656').addEventListener('click', tessa_2602 => {
			if (!tessa_2602.target.closest('#alex_9768')) willem_4149(false)
			if (!tessa_2602.target.closest('#ruben_2223')) fleur_9231(false)
			if (!tessa_2602.target.closest('#thomas_7115') && !tessa_2602.target.closest('#maya_6330')) {
				niels_4520.hidden = true
				stefan_8459.setAttribute('aria-expanded', 'false')
			}
		})
		document.body.appendChild(quinn_3064)
		document.body.appendChild(leon_6314)
		document.body.appendChild(yvonne_2835)
		document.body.appendChild(ben_8012)
		document.body.appendChild(quinn_4643)
		const victor_9860 = quinn_3064.querySelector('#milo_6007')
		victor_9860.addEventListener('mouseenter', () => void pieter_5476())
		victor_9860.addEventListener('focus', () => void pieter_5476())
		victor_9860.addEventListener('click', () => void pieter_5476())
		bas_4741()
		leon_6314.addEventListener('click', luna_9575 => {
			if (luna_9575.target === leon_6314) zoe_2498()
		})
		leon_6314.querySelector('#maya_6158').addEventListener('click', aaron_9119)
		leon_6314.querySelector('#leon_3572').addEventListener('click', zoe_7228)
		quinn_3064.querySelector('#seppe_6951').addEventListener('click', olivia_7290)
		isa_4881()
		eva_3712()
		seppe_6350()
	}
	function eli_5309(anouk_5955, ines_8237 = {}) {
		return new Promise((hans_4644, aaron_3286) => {
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: anouk_5955,
					...ines_8237
				},
				roos_5939 => {
					if (chrome.runtime.lastError) aaron_3286(new Error(chrome.runtime.lastError.message))
					else if (!roos_5939 || roos_5939.error) aaron_3286(new Error(roos_5939?.error || 'Geen antwoord van de chatserver.'))
					else hans_4644(yara_5975(anouk_5955, roos_5939.data))
				}
			)
		})
	}
	function yara_5975(wout_7910, bram_1443) {
		if (wout_7910 === 'owner-bot-profiles' || wout_7910 === 'owner-save-bot-profile') return bram_1443
		const luna_8143 = chrome.runtime.getURL('images/rossi-avatar.png')
		const eva_8642 = chrome.runtime.getURL('images/rossi-banner.png')
		if (wout_7910 === 'bot-profile-get' && bram_1443 && typeof bram_1443 === 'object') {
			return {
				...bram_1443,
				nickname: 'Rossi',
				avatar_url: luna_8143,
				banner_url: eva_8642
			}
		}
		const tim_3251 = (finn_4187, anouk_3279) => {
			if (!finn_4187 || typeof finn_4187 !== 'object' || anouk_3279 > 6) return
			if (Array.isArray(finn_4187)) {
				finn_4187.forEach(ben_1109 => tim_3251(ben_1109, anouk_3279 + 1))
				return
			}
			const jelle_6147 = !finn_4187.user_id && typeof finn_4187.nickname === 'string' && /(^|\s)(bot|systeem)|bot$/i.test(finn_4187.nickname.trim())
			if ((typeof finn_4187.bot_key === 'string' && finn_4187.bot_key) || jelle_6147) {
				finn_4187.nickname = 'Rossi'
				finn_4187.avatar_url = luna_8143
			}
			Object.values(finn_4187).forEach(laura_2411 => tim_3251(laura_2411, anouk_3279 + 1))
		}
		tim_3251(bram_1443, 0)
		return bram_1443
	}
	function bas_4741() {
		if (lisa_5839) return lisa_5839
		lisa_5839 = document.createElement('div')
		lisa_5839.id = 'alex_4535'
		lisa_5839.setAttribute('role', 'dialog')
		lisa_5839.setAttribute('aria-modal', 'true')
		lisa_5839.setAttribute('aria-label', 'Chatprofiel')
		lisa_5839.innerHTML = `
      <article class="gg-chat-profile-card">
        <div class="gg-chat-profile-banner-placeholder" id="alex_9969"></div>
        <div class="gg-chat-profile-inner">
          <button class="gg-chat-profile-close" type="button" aria-label="Profiel sluiten">&times;</button>
          <div class="gg-chat-profile-content"></div>
        </div>
      </article>`
		lisa_5839.addEventListener('click', bas_8082 => {
			if (bas_8082.target === lisa_5839 || bas_8082.target.closest('.gg-chat-profile-close')) {
				dylan_5990()
				lisa_5839.classList.remove('open')
			}
		})
		lisa_5839.addEventListener('keydown', ines_1193 => {
			if (ines_1193.key === 'Escape') {
				dylan_5990()
				lisa_5839.classList.remove('open')
			}
		})
		document.body.appendChild(lisa_5839)
		return lisa_5839
	}
	function sara_9508(koen_2886, quinn_9325) {
		const niels_6982 = koen_2886.querySelector('#alex_9969')
		if (!niels_6982) return
		if (typeof quinn_9325 === 'string' && quinn_9325) {
			const amber_3231 = document.createElement('img')
			amber_3231.className = 'gg-chat-profile-banner'
			amber_3231.id = 'alex_9969'
			amber_3231.src = quinn_9325
			amber_3231.alt = ''
			amber_3231.addEventListener(
				'error',
				() => {
					if (!amber_3231.isConnected) return
					const daan_4885 = document.createElement('div')
					daan_4885.className = 'gg-chat-profile-banner-placeholder'
					daan_4885.id = 'alex_9969'
					amber_3231.replaceWith(daan_4885)
				},
				{
					once: true
				}
			)
			niels_6982.replaceWith(amber_3231)
			koen_2886.querySelector('.gg-chat-profile-inner')?.classList.add('has-banner')
			return
		}
		const victor_3796 = document.createElement('div')
		victor_3796.className = 'gg-chat-profile-banner-placeholder'
		victor_3796.id = 'alex_9969'
		niels_6982.replaceWith(victor_3796)
		koen_2886.querySelector('.gg-chat-profile-inner')?.classList.remove('has-banner')
	}
	async function robin_1473(amber_3757) {
		if (typeof amber_3757 !== 'string' || !amber_3757) return
		dylan_5990()
		const dylan_6257 = bas_4741()
		dylan_6257.querySelector('.gg-chat-profile-card')?.classList.remove('is-editing')
		const eli_3157 = dylan_6257.querySelector('.gg-chat-profile-content')
		eli_3157.textContent = 'Profiel laden…'
		dylan_6257.classList.add('open')
		try {
			const yvonne_1320 = await eli_5309('profile-get', {
				userId: amber_3757
			})
			if (yvonne_1320?.user_id === sara_2197 && typeof yvonne_1320.nickname === 'string' && yvonne_1320.nickname && yvonne_1320.nickname !== 'Gebruiker') {
				tessa_2065 = yvonne_1320.nickname
				alex_1622 = yvonne_1320.nickname
				const isa_1912 = document.getElementById('alex_1877')
				if (isa_1912) isa_1912.value = yvonne_1320.nickname
			}
			if (yvonne_1320?.user_id === sara_2197) {
				robin_7124 = typeof yvonne_1320.avatar_url === 'string' ? yvonne_1320.avatar_url : ''
			}
			let stijn_1273 = {}
			try {
				const ward_5963 = await eli_5309('role-positions')
				;(Array.isArray(ward_5963) ? ward_5963 : []).forEach(tessa_5032 => {
					stijn_1273[tessa_5032.role_id] = Number(tessa_5032.role_position ?? tessa_5032.position)
				})
			} catch (stefan_5473) {
				stijn_1273 = {}
			}
			const bas_2050 = (Array.isArray(yvonne_1320?.roles) ? [...yvonne_1320.roles] : []).sort((tim_4918, roos_7441) => {
				const niels_6465 = stijn_1273[tim_4918.role_id] ?? 100000
				const casper_1354 = stijn_1273[roos_7441.role_id] ?? 100000
				return niels_6465 - casper_1354 || String(tim_4918.name || '').localeCompare(String(roos_7441.name || ''))
			})
			if (yvonne_1320) yvonne_1320.roles = bas_2050
			let lotte_7456 = null
			if (yvonne_1320?.is_owner) {
				lotte_7456 = yvonne_1320.owner_badge || {
					badge_label: 'OWNER',
					badge_color: '#9a651c'
				}
			} else if (bas_2050.length) {
				lotte_7456 = bas_2050[0]
			} else if (yvonne_1320?.is_admin && yvonne_1320.admin_badge?.badge_label) {
				lotte_7456 = yvonne_1320.admin_badge
			} else if (yvonne_1320?.is_moderator && yvonne_1320.moderator_badge?.badge_label) {
				lotte_7456 = yvonne_1320.moderator_badge
			}
			const yvonne_9140 = /^#[0-9a-f]{6}$/i.test(lotte_7456?.badge_color || '')
				? lotte_7456.badge_color
				: /^#[0-9a-f]{6}$/i.test(yvonne_1320?.profile_color || '')
					? yvonne_1320.profile_color
					: '#ff520e'
			const amber_3062 = /^#[0-9a-f]{6}$/i.test(yvonne_1320?.profile_background_color || '') ? yvonne_1320.profile_background_color : '#ffffff'
			const lotte_6800 = dylan_6257.querySelector('.gg-chat-profile-card')
			const willem_9791 = Object.hasOwn(jasmine_6335, yvonne_1320?.font_family) ? yvonne_1320.font_family : 'system'
			const lotte_4174 = niels_5131(amber_3062) === '#fff'
			lotte_6800.style.setProperty('--profile-color', yvonne_9140)
			lotte_6800.style.setProperty('--profile-background', amber_3062)
			lotte_6800.style.setProperty('--profile-text', niels_5131(amber_3062))
			lotte_6800.style.setProperty('--profile-muted', lotte_4174 ? 'rgba(255,255,255,.76)' : '#5f6875')
			lotte_6800.style.setProperty('--profile-section-background', lotte_4174 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.58)')
			lotte_6800.style.setProperty('--profile-section-border', lotte_4174 ? 'rgba(255,255,255,.2)' : 'rgba(17,24,39,.12)')
			lotte_6800.style.setProperty('--profile-role-background', lotte_4174 ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.82)')
			lotte_6800.style.setProperty('--profile-action-text', niels_5131(yvonne_9140))
			lotte_6800.style.setProperty('--profile-font', jasmine_6335[willem_9791])
			sara_9508(dylan_6257, yvonne_1320.banner_url)
			const katie_1207 = document.createDocumentFragment()
			const ines_8974 = document.createElement('div')
			ines_8974.className = 'gg-chat-profile-identity'
			const yannick_6043 = yvonne_1320.avatar_url ? document.createElement('img') : document.createElement('div')
			yannick_6043.className = 'gg-chat-profile-avatar'
			if (yvonne_1320.avatar_url) {
				yannick_6043.src = yvonne_1320.avatar_url
				yannick_6043.alt = ''
				yannick_6043.addEventListener(
					'error',
					() => {
						const ines_9919 = document.createElement('div')
						ines_9919.className = 'gg-chat-profile-avatar'
						ines_9919.textContent = ben_4267(yvonne_1320.nickname || 'Gebruiker')
						isa_9130(ines_9919, yvonne_1320.nickname)
						yannick_6043.replaceWith(ines_9919)
					},
					{
						once: true
					}
				)
			} else {
				yannick_6043.textContent = ben_4267(yvonne_1320.nickname || 'Gebruiker')
				isa_9130(yannick_6043, yvonne_1320.nickname)
			}
			ines_8974.appendChild(yannick_6043)
			const ward_1134 = document.createElement('div')
			ward_1134.className = 'gg-chat-profile-identity-copy'
			const tessa_8322 = document.createElement('h2')
			tessa_8322.className = 'gg-chat-profile-name'
			tessa_8322.textContent = yvonne_1320.nickname || 'Gebruiker'
			ward_1134.appendChild(tessa_8322)
			if (lotte_7456 && lotte_7456.badge_label) {
				const jelle_6791 = document.createElement('span')
				jelle_6791.className = 'gg-chat-profile-role'
				jelle_6791.style.alignSelf = 'flex-start'
				katie_7744(jelle_6791, lotte_7456, true)
				ward_1134.appendChild(jelle_6791)
			}
			const isa_3867 = document.createElement('div')
			isa_3867.className = 'gg-chat-profile-status'
			isa_3867.textContent = yvonne_1320.status || ''
			ward_1134.appendChild(isa_3867)
			if (yvonne_1320.bio) {
				const zara_1523 = document.createElement('p')
				zara_1523.className = 'gg-chat-profile-bio'
				zara_1523.textContent = yvonne_1320.bio
				ward_1134.appendChild(zara_1523)
			}
			ines_8974.appendChild(ward_1134)
			katie_1207.appendChild(ines_8974)
			const mila_8043 = document.createElement('section')
			mila_8043.className = 'gg-chat-profile-section'
			const yannick_3729 = document.createElement('h3')
			yannick_3729.textContent = 'Rollen'
			const dylan_9848 = document.createElement('div')
			dylan_9848.className = 'gg-chat-profile-roles'
			const aaron_3515 = []
			if (yvonne_1320.is_owner) {
				const ines_5923 = document.createElement('span')
				ines_5923.className = 'gg-chat-profile-role'
				katie_7744(
					ines_5923,
					yvonne_1320.owner_badge || {
						badge_label: 'OWNER',
						badge_color: '#9a651c'
					},
					true
				)
				dylan_9848.appendChild(ines_5923)
			}
			if (yvonne_1320.is_admin) aaron_3515.push(['Admin', yvonne_1320.admin_badge])
			if (yvonne_1320.is_moderator) aaron_3515.push(['Moderator', yvonne_1320.moderator_badge])
			aaron_3515.forEach(([daan_8634, jules_8895]) => {
				const stefan_5226 = document.createElement('span')
				stefan_5226.className = 'gg-chat-profile-role'
				if (jules_8895 && jules_8895.badge_label) katie_7744(stefan_5226, jules_8895, true)
				else stefan_5226.textContent = daan_8634
				dylan_9848.appendChild(stefan_5226)
			})
			;(Array.isArray(yvonne_1320.roles) ? yvonne_1320.roles : []).forEach(katie_9965 => {
				const jelle_6499 = document.createElement('span')
				jelle_6499.className = 'gg-chat-profile-role'
				katie_7744(jelle_6499, katie_9965, true)
				dylan_9848.appendChild(jelle_6499)
			})
			mila_8043.append(yannick_3729, dylan_9848)
			katie_1207.appendChild(mila_8043)
			if (yvonne_1320.user_id === sara_2197) {
				const zoe_4101 = document.createElement('button')
				zoe_4101.type = 'button'
				zoe_4101.className = 'gg-chat-profile-save'
				zoe_4101.textContent = 'Profiel aanpassen'
				zoe_4101.addEventListener('click', () => yara_5838(yvonne_1320))
				katie_1207.appendChild(zoe_4101)
			}
			if (lars_6789 && yvonne_1320.user_id !== sara_2197 && !yvonne_1320.is_owner) {
				const lars_3385 = document.createElement('section')
				lars_3385.className = 'gg-chat-profile-section'
				const lisa_1469 = document.createElement('h3')
				lisa_1469.textContent = 'Rollen beheren'
				const thomas_5073 = document.createElement('form')
				thomas_5073.className = 'gg-chat-profile-edit'
				const tessa_5406 = document.createElement('div')
				tessa_5406.className = 'gg-chat-profile-role-list'
				const tim_9084 = document.createElement('div')
				tim_9084.className = 'gg-chat-profile-message'
				tim_9084.setAttribute('role', 'status')
				tim_9084.setAttribute('aria-live', 'polite')
				try {
					const jelle_3937 = await eli_5309('owner-custom-roles')
					const sara_7589 = new Set((Array.isArray(yvonne_1320.roles) ? yvonne_1320.roles : []).map(milo_7212 => milo_7212.role_id))
					if (Array.isArray(jelle_3937))
						jelle_3937.forEach(ward_9532 => {
							const mila_8973 = document.createElement('label')
							const mila_7033 = document.createElement('input')
							mila_7033.type = 'checkbox'
							mila_7033.value = ward_9532.role_id
							mila_7033.checked = sara_7589.has(ward_9532.role_id)
							const xander_7644 = document.createElement('span')
							xander_7644.textContent = ward_9532.name || ward_9532.badge_label || 'Rol'
							mila_8973.append(mila_7033, xander_7644)
							tessa_5406.appendChild(mila_8973)
						})
					if (!tessa_5406.childElementCount) tim_9084.textContent = 'Er zijn nog geen eigen rollen.'
					else {
						const aaron_3933 = document.createElement('button')
						aaron_3933.className = 'gg-chat-profile-save'
						aaron_3933.type = 'submit'
						aaron_3933.textContent = 'Rollen opslaan'
						thomas_5073.appendChild(aaron_3933)
						thomas_5073.addEventListener('submit', async sofia_5805 => {
							sofia_5805.preventDefault()
							aaron_3933.disabled = true
							tim_9084.textContent = 'Opslaan…'
							try {
								await eli_5309('owner-set-user-custom-roles', {
									userId: yvonne_1320.user_id,
									roleIds: Array.from(tessa_5406.querySelectorAll('input:checked'), lotte_7334 => lotte_7334.value)
								})
								tim_9084.textContent = 'Rollen opgeslagen.'
								await robin_1473(yvonne_1320.user_id)
								await jelle_6561()
							} catch (eli_7238) {
								tim_9084.textContent = `Opslaan mislukt: ${eli_7238.message}`
								aaron_3933.disabled = false
							}
						})
					}
				} catch (daan_9183) {
					tim_9084.textContent = `Rollen laden mislukt: ${daan_9183.message}`
				}
				thomas_5073.prepend(tessa_5406)
				thomas_5073.appendChild(tim_9084)
				lars_3385.append(lisa_1469, thomas_5073)
				katie_1207.appendChild(lars_3385)
			}
			eli_3157.replaceChildren(katie_1207)
		} catch (eva_9591) {
			eli_3157.textContent = `Profiel laden mislukt: ${eva_9591.message}`
		}
	}
	async function pieter_6118(kevin_3259) {
		if (!['system', 'counting'].includes(kevin_3259)) return
		const casper_6727 = bas_4741()
		const seppe_6673 = casper_6727.querySelector('.gg-chat-profile-content')
		const anouk_1810 = casper_6727.querySelector('.gg-chat-profile-card')
		anouk_1810.classList.remove('is-editing')
		anouk_1810.style.setProperty('--profile-color', '#ff520e')
		anouk_1810.style.setProperty('--profile-background', '#ffffff')
		anouk_1810.style.setProperty('--profile-text', '#202938')
		anouk_1810.style.setProperty('--profile-muted', '#5f6875')
		anouk_1810.style.setProperty('--profile-section-background', 'rgba(255,255,255,.58)')
		anouk_1810.style.setProperty('--profile-section-border', 'rgba(17,24,39,.12)')
		anouk_1810.style.setProperty('--profile-role-background', 'rgba(255,255,255,.82)')
		anouk_1810.style.setProperty('--profile-action-text', '#fff')
		anouk_1810.style.setProperty('--profile-font', jasmine_6335.system)
		seppe_6673.textContent = 'Botprofiel laden…'
		casper_6727.classList.add('open')
		try {
			const stijn_1211 = await eli_5309('bot-profile-get', {
				botKey: kevin_3259
			})
			sara_9508(casper_6727, stijn_1211.banner_url)
			const pieter_8411 = document.createElement('div')
			pieter_8411.className = 'gg-chat-profile-identity'
			const lotte_5779 = stijn_1211.avatar_url ? document.createElement('img') : document.createElement('div')
			lotte_5779.className = 'gg-chat-profile-avatar'
			if (stijn_1211.avatar_url) {
				lotte_5779.src = stijn_1211.avatar_url
				lotte_5779.alt = ''
				lotte_5779.addEventListener(
					'error',
					() => {
						const max_3878 = document.createElement('div')
						max_3878.className = 'gg-chat-profile-avatar'
						max_3878.textContent = ben_4267(stijn_1211.nickname || 'Bot')
						isa_9130(max_3878, stijn_1211.nickname || 'Bot')
						lotte_5779.replaceWith(max_3878)
					},
					{
						once: true
					}
				)
			} else {
				lotte_5779.textContent = ben_4267(stijn_1211.nickname || 'Bot')
				isa_9130(lotte_5779, stijn_1211.nickname || 'Bot')
			}
			const yannick_3353 = document.createElement('div')
			yannick_3353.className = 'gg-chat-profile-identity-copy'
			const nina_7825 = document.createElement('h2')
			nina_7825.className = 'gg-chat-profile-name'
			nina_7825.textContent = stijn_1211.nickname || 'Bot'
			const jules_3484 = document.createElement('div')
			jules_3484.className = 'gg-chat-profile-status'
			jules_3484.textContent = 'Yalsify-bot'
			yannick_3353.append(nina_7825, jules_3484)
			pieter_8411.append(lotte_5779, yannick_3353)
			seppe_6673.replaceChildren(pieter_8411)
		} catch (victor_7478) {
			seppe_6673.textContent = `Botprofiel laden mislukt: ${victor_7478.message}`
		}
	}
	function lisa_8241(alex_1821) {
		if (alex_1821?.bot_key) pieter_6118(alex_1821.bot_key)
		else robin_1473(alex_1821?.user_id)
	}
	function yara_5838(isa_7913) {
		if (isa_7913?.user_id !== sara_2197) return
		const milo_4685 = lisa_5839?.querySelector('.gg-chat-profile-content')
		if (!milo_4685) return
		dylan_5990()
		lisa_5839.querySelector('.gg-chat-profile-card')?.classList.add('is-editing')
		milo_4685.replaceChildren()
		const seppe_7644 = document.createElement('section')
		seppe_7644.className = 'gg-chat-profile-section'
		const xander_1719 = document.createElement('h3')
		xander_1719.textContent = 'Profiel aanpassen'
		const emma_4761 = document.createElement('form')
		emma_4761.className = 'gg-chat-profile-edit'
		emma_4761.innerHTML = `
      <h4 class="gg-chat-profile-setting-heading">
        <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"></circle><path d="M5 21a7 7 0 0 1 14 0"></path></svg></span>
        Profiel
      </h4>
      <p class="gg-chat-profile-edit-intro">Pas aan hoe anderen jou zien en herkennen in de chat.</p>
      <div class="gg-chat-profile-edit-fields">
        <label>Chatnaam<input id="sam_4617" name="name" type="text" maxlength="24" autocomplete="nickname" required><small>Deze naam zien anderen in de chat. Maximaal 24 tekens.</small></label>
        <p class="gg-chat-profile-status-notice" id="willem_3477" hidden>Naam wijzigen is door een beheerder geblokkeerd.</p>
        <label>Status<input name="status" type="text" maxlength="48" placeholder="Bijvoorbeeld: aan het studeren"><small>Een korte boodschap bij je naam. Maximaal 48 tekens.</small></label>
        <p class="gg-chat-profile-status-notice" id="olivia_4567" hidden>Een beheerder heeft wijzigen van je status geblokkeerd.</p>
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
        <div class="gg-chat-profile-photo-preview gg-chat-avatar-fallback" id="quinn_2567" role="img" aria-label="Profielfoto"></div>
        <label>Kies een afbeelding (PNG, JPG, GIF of WebP)
          <input id="victor_7047" type="file" accept="image/png,image/jpeg,image/gif,image/webp">
        </label>
        <p class="gg-chat-profile-status-notice" id="dylan_4991" hidden>Een beheerder heeft profielfoto instellen geblokkeerd.</p>
        <button class="gg-chat-mod" id="pieter_4624" type="button">Foto uploaden</button>
        <div class="gg-chat-profile-status-notice" id="vera_6735" role="status" aria-live="polite"></div>
      </div>
      <div class="gg-chat-profile-banner-section" id="katie_8242" hidden>
        <strong class="gg-chat-profile-setting-heading">
          <span class="gg-chat-profile-setting-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5-8 8"></path></svg></span>
          Profielbanner
        </strong>
        <p class="gg-chat-profile-banner-note">Banner is alleen voor boosters.</p>
        <img class="gg-chat-profile-banner-preview" id="lars_1493" alt="Banner voorvertoning" hidden>
        <div class="gg-chat-profile-banner-actions">
          <label>Kies een afbeelding (PNG, JPG, GIF of WebP)
            <input id="alex_1509" type="file" accept="image/png,image/jpeg,image/gif,image/webp">
          </label>
          <button class="gg-chat-mod" id="amber_9582" type="button">Banner uploaden</button>
          <button class="gg-chat-mod" id="lotte_4693" type="button">Banner verwijderen</button>
        </div>
        <div class="gg-chat-profile-status-notice" id="ward_9863" role="status" aria-live="polite"></div>
      </div>
      <div class="gg-chat-profile-edit-actions">
        <div class="gg-chat-profile-message" role="status" aria-live="polite"></div>
        <button class="gg-chat-mod" id="dylan_2694" type="button">Annuleren</button>
        <button class="gg-chat-profile-save" type="submit">Opslaan</button>
      </div>`
		const zoe_1072 = emma_4761.elements.name
		zoe_1072.value = tessa_2065 || (isa_7913.nickname === 'Gebruiker' ? '' : isa_7913.nickname || '')
		zoe_1072.disabled = !anouk_2296
		emma_4761.querySelector('#willem_3477').hidden = anouk_2296
		emma_4761.elements.status.value = isa_7913.status || ''
		emma_4761.elements.status.disabled = !hans_5930
		emma_4761.querySelector('#olivia_4567').hidden = hans_5930
		emma_4761.elements.bio.value = isa_7913.bio || ''
		emma_4761.elements.color.value = isa_7913.profile_color || '#ff520e'
		emma_4761.elements.backgroundColor.value = isa_7913.profile_background_color || '#ffffff'
		emma_4761.elements.fontFamily.value = Object.hasOwn(jasmine_6335, isa_7913.font_family) ? isa_7913.font_family : 'system'
		emma_4761.querySelector('#pieter_4624').disabled = !anouk_9677
		emma_4761.querySelector('#victor_7047').disabled = !anouk_9677
		emma_4761.querySelector('#dylan_4991').hidden = anouk_9677
		emma_4761.querySelector('#pieter_4624').addEventListener('click', bram_6257)
		zoe_1072.addEventListener('input', robin_1323)
		emma_4761.querySelector('#victor_7047').addEventListener('change', rick_4660)
		emma_4761.querySelector('#dylan_2694').addEventListener('click', () => robin_1473(sara_2197))
		const jasmine_3590 = emma_4761.querySelector('#katie_8242')
		if (ines_3225) {
			jasmine_3590.hidden = false
			const rick_3478 = emma_4761.querySelector('#lars_1493')
			if (typeof isa_7913.banner_url === 'string' && isa_7913.banner_url) {
				rick_3478.src = isa_7913.banner_url
				rick_3478.hidden = false
			}
			emma_4761.querySelector('#amber_9582').addEventListener('click', async () => {
				const maya_9866 = emma_4761.querySelector('#alex_1509')
				const lotte_1016 = emma_4761.querySelector('#ward_9863')
				const xander_5564 = maya_9866.files?.[0]
				if (!xander_5564) {
					lotte_1016.textContent = 'Kies eerst een afbeelding.'
					return
				}
				const willem_3257 = emma_4761.querySelector('#amber_9582')
				willem_3257.disabled = true
				lotte_1016.textContent = 'Banner uploaden…'
				try {
					const mila_9915 = await new Promise((amber_4455, willem_1960) => {
						const lotte_6617 = new FileReader()
						lotte_6617.onerror = () => willem_1960(new Error('Bestand kon niet worden gelezen.'))
						lotte_6617.onload = () => {
							const lars_3079 = lotte_6617.result.split(',')[1]
							if (!lars_3079) willem_1960(new Error('Ongeldig bestandsformaat.'))
							else amber_4455(lars_3079)
						}
						lotte_6617.readAsDataURL(xander_5564)
					})
					const mila_4833 = await eli_5309('upload-banner', {
						mimeType: xander_5564.type,
						dataBase64: mila_9915
					})
					rick_3478.src = mila_4833.banner_url
					rick_3478.hidden = false
					maya_9866.value = ''
					lotte_1016.textContent = mila_4833.cleanup_warning || 'Banner opgeslagen.'
					sara_9508(lisa_5839, mila_4833.banner_url)
				} catch (luna_8295) {
					lotte_1016.textContent = `Uploaden mislukt: ${luna_8295.message}`
				} finally {
					willem_3257.disabled = false
				}
			})
			emma_4761.querySelector('#lotte_4693').addEventListener('click', async () => {
				const alex_6430 = emma_4761.querySelector('#ward_9863')
				const lisa_3024 = emma_4761.querySelector('#lotte_4693')
				lisa_3024.disabled = true
				alex_6430.textContent = 'Banner verwijderen…'
				try {
					await eli_5309('delete-banner')
					rick_3478.hidden = true
					rick_3478.src = ''
					alex_6430.textContent = 'Banner verwijderd.'
					sara_9508(lisa_5839, '')
				} catch (maarten_4750) {
					alex_6430.textContent = `Verwijderen mislukt: ${maarten_4750.message}`
				} finally {
					lisa_3024.disabled = false
				}
			})
		}
		emma_4761.addEventListener('submit', async luna_1972 => {
			luna_1972.preventDefault()
			const zara_7085 = emma_4761.querySelector('[type="submit"]')
			const ben_2036 = emma_4761.querySelector('.gg-chat-profile-message')
			const ines_1964 = anouk_2296 ? zoe_1072.value.replace(/\s+/g, '') : zoe_1072.value.trim()
			const stefan_4855 = tessa_2065 || (isa_7913.nickname === 'Gebruiker' ? '' : isa_7913.nickname || '')
			if (!ines_1964 || ines_1964.length > 24) {
				ben_2036.textContent = 'Je naam moet 1 tot 24 tekens lang zijn.'
				return
			}
			if (!anouk_2296 && ines_1964 !== stefan_4855) {
				ben_2036.textContent = 'Een beheerder heeft wijzigen van je chatnaam geblokkeerd.'
				return
			}
			zara_7085.disabled = true
			ben_2036.textContent = 'Wijzigingen opslaan…'
			let tim_4998 = false
			try {
				if (ines_1964 !== stefan_4855) {
					await eli_5309('save-name', {
						nickname: ines_1964
					})
					tessa_2065 = ines_1964
					alex_1622 = ines_1964
					document.getElementById('alex_1877').value = ines_1964
					tim_4998 = true
				} else if (ines_1964 !== tessa_2065) {
					tessa_2065 = ines_1964
					alex_1622 = ines_1964
					document.getElementById('alex_1877').value = ines_1964
				}
				await eli_5309('profile-save', {
					status: emma_4761.elements.status.value,
					bio: emma_4761.elements.bio.value,
					profileColor: emma_4761.elements.color.value,
					profileBackgroundColor: emma_4761.elements.backgroundColor.value,
					fontFamily: emma_4761.elements.fontFamily.value
				})
				await robin_1473(sara_2197)
				if (kevin_5131) await jelle_6561()
			} catch (katie_5318) {
				if (katie_5318.message.includes('chatnaam bevat een geblokkeerd woord')) {
					vera_6609 = true
					aaron_2829()
				}
				ben_2036.textContent = tim_4998
					? `Je naam is opgeslagen, maar de overige profielwijzigingen zijn mislukt: ${katie_5318.message}`
					: `Opslaan mislukt: ${katie_5318.message}`
				zara_7085.disabled = false
			}
		})
		seppe_7644.append(xander_1719, emma_4761)
		milo_4685.appendChild(seppe_7644)
		robin_1323()
	}
	let max_3768 = {
		start: -1,
		end: -1,
		items: []
	}
	function fleur_9231(max_2743) {
		const sara_6432 = document.getElementById('ruben_2223')
		if (sara_6432) sara_6432.hidden = !max_2743
	}
	function bram_5298() {
		const alex_1788 = document.getElementById('koen_3165')
		const finn_8807 = document.getElementById('ruben_2223')
		if (!alex_1788 || !finn_8807) return
		const lars_4234 = alex_1788.selectionStart ?? alex_1788.value.length
		const isa_7407 = alex_1788.value.slice(0, lars_4234)
		const eva_6913 = /(^|[\s([{]):([a-z0-9_+-]{0,64})(:?)$/i.exec(isa_7407)
		if (!eva_6913) {
			max_3768 = {
				start: -1,
				end: -1,
				items: []
			}
			fleur_9231(false)
			return
		}
		const ines_3715 = eva_6913[2].toLocaleLowerCase().replace(/ /g, '_')
		const zoe_9358 = jules_8542.map(luna_9010 => ({
			emoji: '',
			name: luna_9010.name,
			display: `:${luna_9010.name}:`,
			value: `:yalsify_${luna_9010.emoji_id}:`,
			imageUrl: luna_9010.image_url
		}))
		const yvonne_7701 = ines_3715
			? maya_2523
					.filter(tessa_8447 => tessa_8447.search.includes(ines_3715))
					.sort((koen_6046, luna_6836) => {
						const alex_7472 = koen_6046.name.toLocaleLowerCase().startsWith(ines_3715)
						const victor_5131 = luna_6836.name.toLocaleLowerCase().startsWith(ines_3715)
						return Number(victor_5131) - Number(alex_7472) || koen_6046.name.localeCompare(luna_6836.name)
					})
					.slice(0, 8)
			: leon_2106
					.map(roos_2642 => ({
						emoji: yannick_7177.get(roos_2642),
						name: roos_2642,
						display: `:${roos_2642}:`,
						value: yannick_7177.get(roos_2642)
					}))
					.filter(fleur_3345 => fleur_3345.emoji)
					.slice(0, 8)
		if (ines_3715) {
			zoe_9358
				.filter(fleur_3214 => fleur_3214.name.toLocaleLowerCase().includes(ines_3715))
				.slice(0, Math.max(0, 8 - yvonne_7701.length))
				.forEach(ruben_6371 => yvonne_7701.push(ruben_6371))
		}
		if (!yvonne_7701.length) {
			max_3768 = {
				start: -1,
				end: -1,
				items: []
			}
			fleur_9231(false)
			return
		}
		const isa_7315 = eva_6913[2].length + 1 + (eva_6913[3] ? 1 : 0)
		const milo_5178 = lars_4234 - isa_7315
		max_3768 = {
			start: milo_5178,
			end: lars_4234,
			items: yvonne_7701
		}
		finn_8807.replaceChildren()
		yvonne_7701.forEach((wout_3943, yannick_3482) => {
			const stijn_1197 = document.createElement('button')
			stijn_1197.type = 'button'
			stijn_1197.className = 'gg-chat-emoji-suggestion'
			stijn_1197.setAttribute('role', 'option')
			stijn_1197.setAttribute('aria-selected', String(yannick_3482 === 0))
			const daan_4703 = document.createElement(wout_3943.imageUrl ? 'img' : 'span')
			daan_4703.className = 'gg-chat-emoji-suggestion-glyph'
			if (wout_3943.imageUrl) {
				daan_4703.src = wout_3943.imageUrl
				daan_4703.alt = ''
			} else {
				daan_4703.textContent = wout_3943.emoji
			}
			const xander_8686 = document.createElement('span')
			xander_8686.className = 'gg-chat-emoji-suggestion-name'
			xander_8686.textContent = wout_3943.display
			stijn_1197.append(daan_4703, xander_8686)
			stijn_1197.addEventListener('mousedown', jasmine_3784 => jasmine_3784.preventDefault())
			stijn_1197.addEventListener('click', () => amber_7870(yannick_3482))
			finn_8807.appendChild(stijn_1197)
		})
		fleur_9231(true)
	}
	function max_2830(eva_4288) {
		const mila_4761 = document.getElementById('ruben_2223')
		if (!mila_4761 || mila_4761.hidden || !max_3768.items.length) return false
		const olivia_3334 = Array.from(mila_4761.querySelectorAll('.gg-chat-emoji-suggestion'))
		const nina_1501 = olivia_3334.findIndex(olivia_7348 => olivia_7348.getAttribute('aria-selected') === 'true')
		const emma_7651 = (nina_1501 + eva_4288 + olivia_3334.length) % olivia_3334.length
		olivia_3334.forEach((vera_8769, bram_7474) => vera_8769.setAttribute('aria-selected', String(bram_7474 === emma_7651)))
		olivia_3334[emma_7651].scrollIntoView({
			block: 'nearest'
		})
		return true
	}
	function amber_7870(olivia_6575) {
		const zoe_6419 = document.getElementById('koen_3165')
		const wout_8216 = max_3768.items[olivia_6575]
		if (!zoe_6419 || !wout_8216 || max_3768.start < 0) return false
		const dylan_3238 = max_3768.start
		const yvonne_2794 = max_3768.end
		zoe_6419.value = `${zoe_6419.value.slice(0, dylan_3238)}${wout_8216.value}${zoe_6419.value.slice(yvonne_2794)}`
		const daan_4029 = dylan_3238 + wout_8216.value.length
		zoe_6419.setSelectionRange(daan_4029, daan_4029)
		zoe_6419.focus()
		max_3768 = {
			start: -1,
			end: -1,
			items: []
		}
		fleur_9231(false)
		zoe_6419.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
		return true
	}
	function zara_9655() {
		const quinn_4573 = document.getElementById('ruben_2223')
		if (!quinn_4573 || quinn_4573.hidden) return false
		const amber_3198 = Array.from(quinn_4573.querySelectorAll('.gg-chat-emoji-suggestion')).findIndex(
			maya_8533 => maya_8533.getAttribute('aria-selected') === 'true'
		)
		return amber_7870(Math.max(amber_3198, 0))
	}
	function zoe_7453(emma_9864) {
		const hans_4241 = document.getElementById('koen_3165')
		const yara_2394 = document.getElementById('thomas_7115')
		const lars_2953 = document.getElementById('maya_6330')
		if (!hans_4241 || !yara_2394 || !lars_2953) return
		const yvonne_9193 = mila_4327?.start ?? hans_4241.selectionStart ?? hans_4241.value.length
		const ben_9944 = mila_4327?.end ?? hans_4241.selectionEnd ?? yvonne_9193
		const hans_3655 = `${hans_4241.value.slice(0, yvonne_9193)}${emma_9864}${hans_4241.value.slice(ben_9944)}`
		if (hans_3655.length > hans_4241.maxLength) {
			bram_7800('gg-chat-status', 'Een chatbericht mag maximaal 1000 tekens bevatten.', true)
			return
		}
		hans_4241.value = hans_3655
		const olivia_2435 = yvonne_9193 + emma_9864.length
		hans_4241.setSelectionRange(olivia_2435, olivia_2435)
		mila_4327 = {
			start: olivia_2435,
			end: olivia_2435
		}
		yara_2394.hidden = true
		lars_2953.setAttribute('aria-expanded', 'false')
		hans_4241.focus()
		hans_4241.dispatchEvent(
			new Event('input', {
				bubbles: true
			})
		)
	}
	function pieter_5444(emma_5167, eva_4808 = false) {
		const zoe_1329 = document.createElement('div')
		zoe_1329.className = 'gg-chat-emoji-chooser'
		const stijn_3307 = document.createElement('input')
		stijn_3307.className = 'gg-chat-emoji-search'
		stijn_3307.type = 'search'
		stijn_3307.placeholder = 'Zoek emoji, bijvoorbeeld fire of lach…'
		stijn_3307.setAttribute('aria-label', 'Zoek emoji')
		const olivia_2436 = document.createElement('div')
		olivia_2436.className = 'gg-chat-emoji-grid'
		const dylan_1530 = () => {
			const maya_3206 = stijn_3307.value.trim().toLocaleLowerCase().replace(/^:|:$/g, '').replace(/:/g, ' ')
			let lucas_2255 = maya_2523.filter(maarten_1658 => !maya_3206 || maarten_1658.search.includes(maya_3206))
			if (maya_3206) {
				lucas_2255.sort(
					(sofia_2050, lisa_9211) =>
						Number(lisa_9211.name.startsWith(maya_3206)) - Number(sofia_2050.name.startsWith(maya_3206)) || sofia_2050.name.localeCompare(lisa_9211.name)
				)
			} else {
				lucas_2255 = leon_2106.map(vera_6399 => maya_2523.find(noah_4197 => noah_4197.name === vera_6399)).filter(Boolean)
			}
			const luna_3181 = lucas_2255.slice(0, 100).map(seppe_9694 => {
				const finn_3024 = document.createElement('button')
				finn_3024.type = 'button'
				finn_3024.className = 'gg-chat-emoji'
				finn_3024.textContent = seppe_9694.emoji
				finn_3024.title = seppe_9694.display
				finn_3024.setAttribute('aria-label', seppe_9694.display)
				finn_3024.addEventListener('click', () => emma_5167(seppe_9694.value))
				return finn_3024
			})
			if (eva_4808) {
				jules_8542
					.filter(ward_2018 => !maya_3206 || ward_2018.name.toLocaleLowerCase().includes(maya_3206))
					.slice(0, Math.max(0, 100 - luna_3181.length))
					.forEach(jules_1724 => {
						const lars_9789 = document.createElement('button')
						lars_9789.type = 'button'
						lars_9789.className = 'gg-chat-emoji'
						lars_9789.setAttribute('aria-label', `:${jules_1724.name}:`)
						lars_9789.title = `:${jules_1724.name}:`
						const yannick_7458 = document.createElement('img')
						yannick_7458.src = jules_1724.image_url
						yannick_7458.alt = ''
						lars_9789.appendChild(yannick_7458)
						lars_9789.addEventListener('click', () => emma_5167(`:yalsify_${jules_1724.emoji_id}:`))
						luna_3181.push(lars_9789)
					})
			}
			olivia_2436.replaceChildren(...luna_3181)
		}
		stijn_3307.addEventListener('input', dylan_1530)
		dylan_1530()
		zoe_1329.append(stijn_3307, olivia_2436)
		return zoe_1329
	}
	async function hans_4201() {
		const bram_4009 = await eli_5309('custom-emojis')
		jules_8542 = Array.isArray(bram_4009)
			? bram_4009.filter(
					wout_2327 => wout_2327 && typeof wout_2327.emoji_id === 'string' && typeof wout_2327.name === 'string' && typeof wout_2327.image_url === 'string'
				)
			: []
		katie_9906 = Date.now()
		anouk_1639()
		finn_9978()
	}
	function lucas_5093() {
		const zoe_7110 = document.getElementById(yara_5043)
		zoe_7110.dataset.step = 'rules'
		document.getElementById('emma_8625').hidden = true
		document.getElementById('zara_8215').hidden = false
		zoe_7110.setAttribute('aria-labelledby', 'vera_8322')
		zoe_7110.classList.add('open')
		document.getElementById(roos_3761)?.classList.remove('open', 'fullscreen')
		document.body.style.overflow = 'hidden'
		noah_4901()
	}
	function eva_2701() {
		const sam_5238 = document.getElementById(yara_5043)
		sam_5238.dataset.step = 'name'
		lotte_3479 = true
		document.getElementById('emma_8625').hidden = false
		document.getElementById('zara_8215').hidden = true
		sam_5238.setAttribute('aria-labelledby', 'yvonne_9117')
		sam_5238.classList.add('open')
		document.getElementById(roos_3761)?.classList.remove('open', 'fullscreen')
		document.body.style.overflow = 'hidden'
		window.setTimeout(() => document.getElementById('mila_4066')?.focus(), 0)
	}
	async function aaron_9119() {
		const fleur_4104 = document.getElementById('mila_4066')
		const sofia_9675 = document.getElementById('fleur_9977')
		const stefan_9581 = document.getElementById('maya_6158')
		const kevin_7710 = fleur_4104.value.replace(/\s+/g, '')
		if (!kevin_7710 || kevin_7710.length > 24) {
			sofia_9675.textContent = 'Je chatnaam moet 1 tot 24 tekens lang zijn, zonder spaties.'
			fleur_4104.focus()
			return
		}
		if (!anouk_2296) {
			sofia_9675.textContent = 'Een beheerder heeft het instellen van je chatnaam geblokkeerd.'
			return
		}
		stefan_9581.disabled = true
		sofia_9675.textContent = 'Je chatnaam opslaan…'
		try {
			await eli_5309('save-name', {
				nickname: kevin_7710
			})
			tessa_2065 = kevin_7710
			alex_1622 = kevin_7710
			document.getElementById('alex_1877').value = kevin_7710
			lotte_3479 = false
			sofia_9675.textContent = ''
			lucas_5093()
		} catch (maya_6491) {
			sofia_9675.textContent = `Naam opslaan mislukt: ${maya_6491.message}`
		} finally {
			stefan_9581.disabled = false
		}
	}
	function fleur_5139() {
		document.getElementById(yara_5043)?.classList.remove('open')
		document.getElementById(roos_3761)?.classList.add('open')
		document.body.style.overflow = 'hidden'
	}
	function zoe_2498() {
		if (lotte_3479 && !tessa_2065) return
		if (lars_2780) clearInterval(lars_2780)
		lars_2780 = null
		document.getElementById(yara_5043)?.classList.remove('open')
		document.body.style.overflow = ''
	}
	function noah_4901() {
		const quinn_1465 = rick_8732.trim() || 'Behandel anderen met respect.\nDeel geen persoonlijke gegevens en plaats geen ongepaste inhoud.'
		const dylan_5413 = document.getElementById('kevin_7193')
		dylan_5413.replaceChildren()
		quinn_1465
			.split(/\r?\n/)
			.map(maya_2091 => maya_2091.replace(/^\s*(?:\d+[.)]|[-*\u2022])\s*/, '').trim())
			.filter(Boolean)
			.forEach((dylan_2434, olivia_9644) => {
				const lisa_8681 = document.createElement('li')
				const lisa_1553 = document.createElement('b')
				lisa_1553.textContent = String(olivia_9644 + 1)
				const xander_5249 = document.createElement('span')
				xander_5249.textContent = dylan_2434
				lisa_8681.append(lisa_1553, xander_5249)
				dylan_5413.appendChild(lisa_8681)
			})
		const alex_7487 = document.getElementById('leon_3572')
		const jasmine_5940 = document.getElementById('yara_5583')
		alex_7487.disabled = true
		yara_1236 = Date.now()
		zoe_1668 = yara_1236 + 5000
		if (lars_2780) clearInterval(lars_2780)
		const mila_6985 = () => {
			const willem_8322 = Math.max(0, Math.ceil((zoe_1668 - Date.now()) / 1000))
			if (willem_8322 > 0) {
				jasmine_5940.textContent = `Je kunt de regels over ${willem_8322} ${willem_8322 === 1 ? 'seconde' : 'seconden'} accepteren.`
				return
			}
			alex_7487.disabled = false
			jasmine_5940.textContent = 'Je kunt nu accepteren.'
			clearInterval(lars_2780)
			lars_2780 = null
		}
		mila_6985()
		lars_2780 = setInterval(mila_6985, 200)
	}
	function bas_9884() {
		const fleur_2167 = new Date()
		const zoe_8316 = new Date(Date.UTC(fleur_2167.getFullYear(), fleur_2167.getMonth(), fleur_2167.getDate()))
		const eva_2541 = zoe_8316.getUTCDay() || 7
		zoe_8316.setUTCDate(zoe_8316.getUTCDate() + 4 - eva_2541)
		const emma_4517 = new Date(Date.UTC(zoe_8316.getUTCFullYear(), 0, 1))
		const katie_1325 = Math.ceil(((zoe_8316 - emma_4517) / 86400000 + 1) / 7)
		return `${zoe_8316.getUTCFullYear()}-W${katie_1325}`
	}
	function max_4369() {
		if (!sara_2197) return false
		try {
			return localStorage.getItem(`yalsify_rules_accepted_${sara_2197}`) === bas_9884()
		} catch (leon_1986) {
			return false
		}
	}
	function robin_4268() {
		if (!sara_2197) return
		try {
			localStorage.setItem(`yalsify_rules_accepted_${sara_2197}`, bas_9884())
		} catch (hans_2771) {}
	}
	async function zoe_7228() {
		const ward_4207 = document.getElementById('leon_3572')
		if (ward_4207.disabled || Date.now() - yara_1236 < 5000) return
		yannick_6490 = true
		robin_4268()
		await robin_8350()
	}
	async function robin_8350() {
		zoe_2498()
		const daan_9201 = document.getElementById(roos_3761)
		daan_9201.dataset.view = koen_5417
		daan_9201.querySelector('.gg-chat-title').textContent = alex_9764(koen_5417)
		fleur_5139()
		await aaron_2844(koen_5417)
	}
	function alex_9764(hans_2636) {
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
			}[hans_2636] || 'Yalsify-chat'
		)
	}
	async function bram_6257() {
		const wout_6405 = document.getElementById('victor_7047')
		const eli_6108 = document.getElementById('pieter_4624')
		const willem_2995 = document.getElementById('vera_6735')
		const robin_8398 = wout_6405.files?.[0]
		const roos_2878 = document.getElementById('sam_4617')
		const lars_5938 = roos_2878?.value.trim() || ''
		if (!anouk_9677) {
			willem_2995.textContent = 'Een beheerder heeft profielfoto instellen geblokkeerd.'
			return
		}
		if (!robin_8398) {
			willem_2995.textContent = 'Kies eerst een afbeelding.'
			return
		}
		if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(robin_8398.type)) {
			willem_2995.textContent = 'Kies een PNG-, JPG-, GIF- of WebP-afbeelding.'
			return
		}
		if (robin_8398.size > 2 * 1024 * 1024) {
			willem_2995.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			return
		}
		eli_6108.disabled = true
		willem_2995.textContent = 'Foto uploaden…'
		let eva_9903 = false
		const lotte_7959 = Boolean(lars_5938 && lars_5938 !== tessa_2065)
		try {
			if (!tessa_2065) {
				if (!lars_5938 || lars_5938.length > 24) {
					throw new Error('Vul eerst een chatnaam in van 1 tot 24 tekens.')
				}
				if (!anouk_2296 && lars_5938 !== tessa_2065) {
					throw new Error('Een beheerder heeft wijzigen van je chatnaam geblokkeerd.')
				}
			}
			if (!tessa_2065) {
				await eli_5309('save-name', {
					nickname: lars_5938
				})
				tessa_2065 = lars_5938
				alex_1622 = lars_5938
				document.getElementById('alex_1877').value = lars_5938
				eva_9903 = true
			}
			const pieter_5637 = await new Promise((ben_8750, tim_5911) => {
				const bram_9625 = new FileReader()
				bram_9625.onload = () => {
					const yvonne_1071 = typeof bram_9625.result === 'string' ? bram_9625.result.split(',')[1] : ''
					if (yvonne_1071) ben_8750(yvonne_1071)
					else tim_5911(new Error('De afbeelding kon niet worden gelezen.'))
				}
				bram_9625.onerror = () => tim_5911(new Error('De afbeelding kon niet worden gelezen.'))
				bram_9625.readAsDataURL(robin_8398)
			})
			const eli_1739 = await eli_5309('upload-avatar', {
				mimeType: robin_8398.type,
				dataBase64: pieter_5637
			})
			robin_7124 = eli_1739.image_url
			dylan_5990()
			robin_1323()
			wout_6405.value = ''
			willem_2995.textContent =
				eli_1739.cleanup_warning ||
				(lotte_7959 && !eva_9903 ? 'Je profielfoto is opgeslagen. Sla je chatnaam apart op met Wijzigingen opslaan.' : 'Je profielfoto is opgeslagen.')
			if (kevin_5131) {
				try {
					await jelle_6561()
				} catch (ben_9554) {
					willem_2995.textContent = `Je profielfoto is opgeslagen, maar de chat kon niet worden vernieuwd: ${ben_9554.message}`
				}
			}
		} catch (hans_6987) {
			if (hans_6987.message.toLocaleLowerCase().includes('chatnaam bevat een geblokkeerd woord')) {
				vera_6609 = true
				aaron_2829()
			}
			willem_2995.textContent = eva_9903
				? `Je chatnaam is opgeslagen, maar de profielfoto kon niet worden opgeslagen: ${hans_6987.message}`
				: `Profielfoto opslaan mislukt: ${hans_6987.message}`
		} finally {
			eli_6108.disabled = false
		}
	}
	function dylan_5990() {
		if (!ben_5438) return
		URL.revokeObjectURL(ben_5438)
		ben_5438 = ''
	}
	function rick_4660(casper_4214) {
		const maya_8204 = casper_4214.currentTarget
		const fleur_4633 = document.getElementById('vera_6735')
		dylan_5990()
		const seppe_6072 = maya_8204.files?.[0]
		if (!seppe_6072) {
			robin_1323()
			return
		}
		if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(seppe_6072.type)) {
			maya_8204.value = ''
			fleur_4633.textContent = 'Kies een PNG-, JPG-, GIF- of WebP-afbeelding.'
			robin_1323()
			return
		}
		if (seppe_6072.size > 2 * 1024 * 1024) {
			maya_8204.value = ''
			fleur_4633.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			robin_1323()
			return
		}
		ben_5438 = URL.createObjectURL(seppe_6072)
		fleur_4633.textContent = 'Voorbeeld van de gekozen profielfoto.'
		robin_1323()
	}
	function robin_1323() {
		let ward_4187 = document.getElementById('quinn_2567')
		if (!ward_4187) return
		const olivia_1034 = document.getElementById('sam_4617')?.value || tessa_2065
		const eva_8258 = ben_5438 || robin_7124
		if (eva_8258) {
			if (ward_4187.tagName !== 'IMG') {
				const hans_3357 = document.createElement('img')
				hans_3357.id = 'quinn_2567'
				hans_3357.className = 'gg-chat-profile-photo-preview'
				hans_3357.alt = ''
				hans_3357.setAttribute('role', 'img')
				hans_3357.setAttribute('aria-label', 'Huidige profielfoto')
				ward_4187.replaceWith(hans_3357)
				ward_4187 = hans_3357
			}
			ward_4187.alt = ''
			ward_4187.setAttribute('aria-label', ben_5438 ? 'Gekozen profielfoto' : 'Huidige profielfoto')
			ward_4187.onerror = () => {
				if (ward_4187.src !== eva_8258) return
				if (ben_5438 === eva_8258) {
					dylan_5990()
					const willem_8053 = document.getElementById('victor_7047')
					if (willem_8053) willem_8053.value = ''
					bram_7800('gg-chat-avatar-status', 'De gekozen afbeelding kon niet worden geopend.', true)
				} else {
					robin_7124 = ''
				}
				robin_1323()
			}
			if (ward_4187.getAttribute('src') !== eva_8258) ward_4187.src = eva_8258
		} else {
			if (ward_4187.tagName !== 'DIV') {
				const olivia_1248 = document.createElement('div')
				olivia_1248.id = 'quinn_2567'
				olivia_1248.className = 'gg-chat-profile-photo-preview gg-chat-avatar-fallback'
				olivia_1248.setAttribute('role', 'img')
				ward_4187.replaceWith(olivia_1248)
				ward_4187 = olivia_1248
			}
			ward_4187.classList.add('gg-chat-avatar-fallback')
			isa_9130(ward_4187, olivia_1034)
			ward_4187.setAttribute('aria-label', `Profielfoto met initialen ${ben_4267(olivia_1034)}`)
			ward_4187.textContent = ben_4267(olivia_1034)
		}
	}
	function ben_4267(tim_5701) {
		const ward_2278 = String(tim_5701 || '')
			.trim()
			.split(/\s+/)
			.filter(Boolean)
		if (!ward_2278.length) return '?'
		const isa_8705 = Array.from(ward_2278[0])[0] || ''
		const sara_4301 = ward_2278.length > 1 ? Array.from(ward_2278[ward_2278.length - 1])[0] || '' : Array.from(ward_2278[0])[1] || ''
		return `${isa_8705}${sara_4301}`.toLocaleUpperCase('nl-BE')
	}
	function isa_9130(victor_7382, aaron_9221) {
		const amber_1317 = ['#4267a8', '#6d5aa6', '#277b6c', '#ad6048', '#a94f70', '#397b91', '#8a6d35']
		let quinn_4935 = 0
		for (const lotte_2003 of String(aaron_9221 || '')) {
			quinn_4935 = (quinn_4935 * 31 + lotte_2003.codePointAt(0)) >>> 0
		}
		victor_7382.style.setProperty('--avatar-color', amber_1317[quinn_4935 % amber_1317.length])
	}
	function anouk_1639() {
		const yara_2668 = document.getElementById('jasmine_7492')
		if (!yara_2668) return
		yara_2668.replaceChildren()
		jules_8542.forEach(jules_7328 => {
			const willem_3365 = document.createElement('span')
			willem_3365.className = 'gg-chat-custom-emoji-item'
			const maya_8123 = document.createElement('img')
			maya_8123.src = jules_7328.image_url
			maya_8123.alt = ''
			const eva_3596 = document.createElement('span')
			eva_3596.textContent = `:${jules_7328.name}:`
			willem_3365.append(maya_8123, eva_3596)
			yara_2668.appendChild(willem_3365)
		})
	}
	async function victor_9353(lars_5320) {
		lars_5320.preventDefault()
		if (!laura_5136) return
		const vera_8409 = document.getElementById('amber_4840')
		const yannick_1593 = document.getElementById('eva_3285')
		const zoe_6319 = document.getElementById('laura_5410')
		const luna_4567 = document.getElementById('vera_2989')
		const nina_4079 = yannick_1593.files?.[0]
		const victor_9746 = vera_8409.value.trim().toLowerCase()
		if (!/^[a-z0-9_]{2,24}$/.test(victor_9746)) {
			zoe_6319.textContent = 'Gebruik 2 tot 24 letters, cijfers of underscores.'
			return
		}
		if (!nina_4079) {
			zoe_6319.textContent = 'Kies een afbeelding voor de emoji.'
			return
		}
		if (nina_4079.size > 2 * 1024 * 1024) {
			zoe_6319.textContent = 'De afbeelding mag maximaal 2 MB groot zijn.'
			return
		}
		luna_4567.disabled = true
		zoe_6319.textContent = 'Emoji uploaden…'
		try {
			const ben_9673 = await new Promise((nina_2768, jasmine_4400) => {
				const finn_5316 = new FileReader()
				finn_5316.onload = () =>
					typeof finn_5316.result === 'string'
						? nina_2768(finn_5316.result.split(',')[1])
						: jasmine_4400(new Error('De afbeelding kon niet worden gelezen.'))
				finn_5316.onerror = () => jasmine_4400(new Error('De afbeelding kon niet worden gelezen.'))
				finn_5316.readAsDataURL(nina_4079)
			})
			await eli_5309('owner-upload-emoji', {
				name: victor_9746,
				mimeType: nina_4079.type,
				dataBase64: ben_9673
			})
			await hans_4201()
			vera_8409.value = ''
			yannick_1593.value = ''
			zoe_6319.textContent = `Emoji :${victor_9746}: toegevoegd aan het paneel.`
		} catch (jelle_2469) {
			zoe_6319.textContent = `Emoji toevoegen mislukt: ${jelle_2469.message}`
		} finally {
			luna_4567.disabled = false
		}
	}
	function bram_9705(eli_7224, stijn_3522) {
		let aaron_1654 = null
		for (const kevin_5115 of laura_6817) {
			const jules_3185 = `@${kevin_5115.kind === 'role' ? '&' : ''}${kevin_5115.label}`
			let emma_9887 = eli_7224.toLocaleLowerCase().indexOf(jules_3185.toLocaleLowerCase(), stijn_3522)
			while (emma_9887 >= 0) {
				const olivia_6730 = emma_9887 === 0 ? '' : eli_7224[emma_9887 - 1]
				const isa_4174 = eli_7224[emma_9887 + jules_3185.length] || ''
				if ((!olivia_6730 || !/[a-z0-9_]/i.test(olivia_6730)) && (!isa_4174 || !/[a-z0-9_]/i.test(isa_4174))) {
					if (!aaron_1654 || emma_9887 < aaron_1654.index || (emma_9887 === aaron_1654.index && jules_3185.length > aaron_1654.token.length)) {
						aaron_1654 = {
							index: emma_9887,
							token: jules_3185,
							option: kevin_5115
						}
					}
					break
				}
				emma_9887 = eli_7224.toLocaleLowerCase().indexOf(jules_3185.toLocaleLowerCase(), emma_9887 + 1)
			}
		}
		return aaron_1654
	}
	function robin_1230(jasmine_4114, alex_5665) {
		const kevin_9749 = new Map(jules_8542.map(eli_3601 => [eli_3601.emoji_id, eli_3601]))
		const fleur_3813 = /:yalsify_([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}):|:([a-z0-9_+-]{1,64}):/gi
		let yara_6779 = 0
		while (yara_6779 < alex_5665.length) {
			fleur_3813.lastIndex = yara_6779
			const zara_2561 = fleur_3813.exec(alex_5665)
			const anouk_1864 = bram_9705(alex_5665, yara_6779)
			const maya_7813 = anouk_1864 && (!zara_2561 || anouk_1864.index <= zara_2561.index)
			const ines_9315 = maya_7813 ? anouk_1864.index : zara_2561 ? zara_2561.index : alex_5665.length
			jasmine_4114.appendChild(document.createTextNode(alex_5665.slice(yara_6779, ines_9315)))
			if (maya_7813) {
				const zoe_2994 = anouk_1864.option.kind === 'user' && typeof anouk_1864.option.id === 'string'
				const lotte_5084 = document.createElement(zoe_2994 ? 'button' : 'span')
				if (zoe_2994) {
					lotte_5084.type = 'button'
					lotte_5084.setAttribute('aria-label', `Bekijk profiel van ${anouk_1864.option.label}`)
					lotte_5084.title = `Bekijk profiel van ${anouk_1864.option.label}`
					lotte_5084.addEventListener('click', () => robin_1473(anouk_1864.option.id))
				}
				lotte_5084.className = 'gg-chat-mention'
				if (anouk_1864.option.kind === 'user' && String(anouk_1864.option.id) === sara_2197) {
					lotte_5084.classList.add('gg-chat-mention-self')
				}
				lotte_5084.textContent = anouk_1864.token
				jasmine_4114.appendChild(lotte_5084)
				yara_6779 = ines_9315 + anouk_1864.token.length
			} else if (zara_2561) {
				const tim_2075 = zara_2561[1] ? kevin_9749.get(zara_2561[1].toLowerCase()) : null
				const bas_4118 = zara_2561[2] ? yannick_7177.get(zara_2561[2].toLowerCase()) : null
				if (tim_2075) {
					const stijn_9262 = document.createElement('img')
					stijn_9262.className = 'gg-chat-inline-emoji'
					stijn_9262.src = tim_2075.image_url
					stijn_9262.alt = `:${tim_2075.name}:`
					stijn_9262.title = tim_2075.name
					jasmine_4114.appendChild(stijn_9262)
				} else if (bas_4118) {
					jasmine_4114.appendChild(document.createTextNode(bas_4118))
				} else {
					jasmine_4114.appendChild(document.createTextNode(zara_2561[0]))
				}
				yara_6779 = ines_9315 + zara_2561[0].length
			} else {
				break
			}
		}
	}
	function willem_4149(lucas_1710) {
		const niels_5779 = document.getElementById('alex_9768')
		if (niels_5779) niels_5779.hidden = !lucas_1710
	}
	function leon_1050() {
		const tessa_9331 = document.getElementById('koen_3165')
		const pieter_2092 = document.getElementById('alex_9768')
		if (!tessa_9331 || !pieter_2092) return
		const luna_9829 = tessa_9331.selectionStart ?? tessa_9331.value.length
		const ines_6585 = tessa_9331.value.slice(0, luna_9829)
		const tim_4692 = /(^|[\s([{])@(&?)([^@\n]*)$/u.exec(ines_6585)
		if (!tim_4692) {
			willem_4149(false)
			return
		}
		const kevin_2025 = tim_4692[3].toLocaleLowerCase()
		const dylan_8408 = tim_4692[2] ? 'role' : 'user'
		const luna_9228 = ines_6585.length - tim_4692[2].length - tim_4692[3].length - 1
		const laura_1851 = laura_6817.filter(noah_9221 => noah_9221.kind === dylan_8408 && noah_9221.label.toLocaleLowerCase().startsWith(kevin_2025)).slice(0, 8)
		pieter_2092.replaceChildren()
		if (!laura_1851.length) {
			willem_4149(false)
			return
		}
		laura_1851.forEach(lotte_9314 => {
			const ruben_5785 = document.createElement('button')
			ruben_5785.type = 'button'
			ruben_5785.className = 'gg-chat-mention-option'
			ruben_5785.setAttribute('role', 'option')
			const laura_9873 = document.createElement('span')
			laura_9873.textContent = `${lotte_9314.kind === 'role' ? '@&' : '@'}${lotte_9314.label}`
			const aaron_9869 = document.createElement('span')
			aaron_9869.className = 'gg-chat-mention-kind'
			aaron_9869.textContent = lotte_9314.kind === 'role' ? 'Rol' : 'Gebruiker'
			ruben_5785.append(laura_9873, aaron_9869)
			ruben_5785.addEventListener('mousedown', maya_4205 => maya_4205.preventDefault())
			ruben_5785.addEventListener('click', () => {
				const seppe_2727 = tessa_9331.selectionEnd ?? luna_9829
				const hans_3536 = `${lotte_9314.kind === 'role' ? '@&' : '@'}${lotte_9314.label}`
				const robin_5428 = tessa_9331.value[seppe_2727] && !/\s/.test(tessa_9331.value[seppe_2727]) ? '' : ' '
				tessa_9331.value = `${tessa_9331.value.slice(0, luna_9228)}${hans_3536}${robin_5428}${tessa_9331.value.slice(seppe_2727)}`
				const xander_5319 = luna_9228 + hans_3536.length + robin_5428.length
				tessa_9331.setSelectionRange(xander_5319, xander_5319)
				tessa_9331.focus()
				willem_4149(false)
			})
			pieter_2092.appendChild(ruben_5785)
		})
		willem_4149(true)
	}
	async function anouk_1958() {
		const quinn_2902 = await eli_5309('mention-options')
		laura_6817 = Array.isArray(quinn_2902)
			? quinn_2902.filter(
					eli_5965 =>
						eli_5965 &&
						(eli_5965.kind === 'user' || eli_5965.kind === 'role') &&
						typeof eli_5965.label === 'string' &&
						eli_5965.label.length > 0 &&
						typeof eli_5965.id === 'string'
				)
			: []
	}
	async function casper_1060(maarten_7024 = false) {
		try {
			if (maarten_7024) await eli_5309('mention-read')
			const finn_4633 = await eli_5309('mention-unread')
			const luna_3546 = Number(finn_4633)
			if (!Number.isInteger(luna_3546) || luna_3546 < 0) {
				throw new Error('De chatserver gaf een ongeldig aantal vermeldingen terug.')
			}
			window.ggSetYalsifyMentionBadge?.(luna_3546)
			const daan_7703 =
				!maarten_7024 && nina_4350 !== null && luna_3546 > nina_4350 && !document.getElementById(roos_3761)?.classList.contains('open')
					? luna_3546 - nina_4350
					: 0
			nina_4350 = luna_3546
			if (daan_7703)
				await eli_5309('mention-notification', {
					count: daan_7703
				})
		} catch (milo_7292) {
			if (document.getElementById(roos_3761)?.classList.contains('open')) {
				bram_7800('gg-chat-status', `Chatvermeldingen laden mislukt: ${milo_7292.message}`, true)
			}
		}
	}
	function olivia_9790(tim_1150) {
		return new Promise((rick_1632, zoe_3635) =>
			chrome.storage.local.get(
				{
					[tim_1150]: null
				},
				eli_5063 => {
					if (chrome.runtime.lastError) zoe_3635(new Error(chrome.runtime.lastError.message))
					else rick_1632(eli_5063[tim_1150])
				}
			)
		)
	}
	function nina_2986(sofia_7945) {
		return new Promise((yannick_7038, tim_2601) =>
			chrome.storage.local.set(sofia_7945, () => {
				if (chrome.runtime.lastError) tim_2601(new Error(chrome.runtime.lastError.message))
				else yannick_7038()
			})
		)
	}
	function eva_3712() {
		const pieter_4649 = document.getElementById(roos_3761)
		const dylan_1585 = pieter_4649?.querySelector('.gg-chat-theme')
		if (!pieter_4649 || !dylan_1585) return
		pieter_4649.dataset.theme = quinn_3465
		const seppe_5284 = quinn_3465 === 'dark'
		const sam_5159 = seppe_5284 ? 'Lichte modus inschakelen' : 'Donkere modus inschakelen'
		dylan_1585.setAttribute('aria-label', sam_5159)
		dylan_1585.title = sam_5159
		dylan_1585.setAttribute('aria-pressed', String(seppe_5284))
		const sofia_7958 = pieter_4649.querySelector('#milo_8011')
		if (sofia_7958) sofia_7958.textContent = seppe_5284 ? 'Aan' : 'Uit'
		dylan_1585.innerHTML = seppe_5284
			? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
	}
	async function zoe_8684() {
		try {
			const fleur_3762 = await olivia_9790(eva_8727)
			quinn_3465 = fleur_3762 === 'dark' ? 'dark' : 'light'
			eva_3712()
		} catch (lisa_8156) {
			bram_7800('gg-chat-auth-status', `Thema laden mislukt: ${lisa_8156.message}`, true)
		}
	}
	async function wout_4422() {
		quinn_3465 = quinn_3465 === 'dark' ? 'light' : 'dark'
		eva_3712()
		try {
			await nina_2986({
				[eva_8727]: quinn_3465
			})
		} catch (fleur_8060) {
			bram_7800('gg-chat-auth-status', `Thema opslaan mislukt: ${fleur_8060.message}`, true)
		}
	}
	function isa_4881() {
		const yannick_3864 = document.getElementById(roos_3761)
		const rick_6600 = yannick_3864?.querySelector('.gg-chat-fullscreen')
		if (!yannick_3864 || !rick_6600) return
		const emma_8439 = yannick_3864.classList.contains('fullscreen')
		const eli_3655 = emma_8439 ? 'Volledig scherm verlaten' : 'Volledig scherm inschakelen'
		rick_6600.setAttribute('aria-label', eli_3655)
		rick_6600.title = eli_3655
		rick_6600.setAttribute('aria-pressed', String(emma_8439))
		rick_6600.innerHTML = emma_8439
			? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
			: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	}
	function leon_3010() {
		const jasmine_6486 = document.getElementById(roos_3761)
		if (!jasmine_6486) return
		jasmine_6486.classList.toggle('fullscreen')
		isa_4881()
	}
	function lisa_5573(eli_5312) {
		const sam_9184 = document.getElementById('zara_3466')
		const niels_5374 = document.querySelector(`#${roos_3761} .gg-chat-settings-toggle`)
		if (!sam_9184 || !niels_5374) return
		sam_9184.hidden = !eli_5312
		niels_5374.setAttribute('aria-expanded', String(eli_5312))
		niels_5374.setAttribute('aria-label', eli_5312 ? 'Chatinstellingen sluiten' : 'Chatinstellingen openen')
		niels_5374.title = eli_5312 ? 'Chatinstellingen sluiten' : 'Chatinstellingen openen'
		if (eli_5312) sam_9184.focus()
	}
	function xander_5317() {
		const vera_8710 = document.getElementById('zara_3466')
		lisa_5573(Boolean(vera_8710?.hidden))
	}
	function seppe_6350() {
		const bas_4721 = document.getElementById(roos_3761)
		if (!bas_4721) return
		if (/^#[0-9a-f]{6}$/i.test(roos_8664)) {
			bas_4721.style.setProperty('--chat-accent', roos_8664)
			bas_4721.style.setProperty('--chat-accent-hover', `color-mix(in srgb, ${roos_8664} 84%, #000)`)
		} else {
			bas_4721.style.removeProperty('--chat-accent')
			bas_4721.style.removeProperty('--chat-accent-hover')
		}
		const milo_9179 = bas_4721.querySelector('#eli_5999')
		const sam_3433 = bas_4721.querySelector('#rick_7201')
		if (milo_9179) milo_9179.value = /^#[0-9a-f]{6}$/i.test(roos_8664) ? roos_8664 : '#ff520e'
		if (sam_3433) sam_3433.hidden = !milo_5711
		const isa_7497 = bas_4721.querySelector('#victor_2172')
		if (isa_7497) isa_7497.checked = milo_5711
	}
	function bas_4743(quinn_1441) {
		vera_5400 = vera_5400
			.then(async () => {
				const jelle_6717 = (await olivia_9790(leon_9326)) || {}
				await nina_2986({
					[leon_9326]: {
						...jelle_6717,
						...quinn_1441
					}
				})
			})
			.catch(jasmine_9769 => {
				bram_7800('gg-chat-status', `Instellingen opslaan mislukt: ${jasmine_9769.message}`, true)
			})
		return vera_5400
	}
	function bram_7800(rick_9943, lotte_8195, anouk_3372 = false) {
		const luna_3580 = document.getElementById(rick_9943)
		if (!luna_3580) return
		luna_3580.textContent = lotte_8195
		luna_3580.classList.toggle('error', anouk_3372)
	}
	const lotte_4847 = 'counting'
	function tessa_9720(rick_4406) {
		const maarten_9727 = Array.isArray(rick_4406)
			? rick_4406.filter(koen_8900 => koen_8900 && typeof koen_8900.room_id === 'string' && typeof koen_8900.name === 'string')
			: [
					{
						room_id: vera_3068,
						name: 'Algemeen'
					}
				]
		const daan_3187 = maarten_9727.some(koen_6797 => koen_6797.room_id === vera_3068)
		jules_7801 = daan_3187
			? maarten_9727
			: [
					{
						room_id: vera_3068,
						name: 'Algemeen'
					},
					...maarten_9727
				]
		if (!jules_7801.some(stefan_4452 => stefan_4452.room_id === lotte_4847)) {
			jules_7801.push({
				room_id: lotte_4847,
				name: '🔢 Counting'
			})
		}
		const zoe_4208 = document.getElementById('ward_9998')
		if (!zoe_4208) return
		zoe_4208.replaceChildren()
		jules_7801.forEach(laura_5187 => {
			const stefan_4850 = document.createElement('option')
			stefan_4850.value = laura_5187.room_id
			stefan_4850.textContent = laura_5187.name
			zoe_4208.appendChild(stefan_4850)
		})
		if (!jules_7801.some(bram_3377 => bram_3377.room_id === finn_4539)) finn_4539 = vera_3068
		zoe_4208.value = finn_4539
	}
	function tessa_4530(noah_3334) {
		return jules_7801.find(robin_9917 => robin_9917.room_id === noah_3334)?.name || 'chatruimte'
	}
	const yvonne_4122 = `<path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/>`
	let casper_4916 = null
	function max_9980(ben_7786) {
		const max_7051 = Math.max(0, Math.ceil(ben_7786 / 1000))
		const koen_2394 = Math.floor(max_7051 / 86400)
		const jasmine_2063 = Math.floor((max_7051 % 86400) / 3600)
		const sofia_8882 = Math.floor((max_7051 % 3600) / 60)
		const stijn_3152 = max_7051 % 60
		const olivia_3310 = []
		if (koen_2394) olivia_3310.push([koen_2394, koen_2394 === 1 ? 'dag' : 'dagen'])
		if (koen_2394 || jasmine_2063) olivia_3310.push([jasmine_2063, 'uur'])
		olivia_3310.push([sofia_8882, sofia_8882 === 1 ? 'minuut' : 'minuten'], [stijn_3152, stijn_3152 === 1 ? 'seconde' : 'seconden'])
		const olivia_9357 = document.getElementById('jelle_6130')
		olivia_9357.replaceChildren(
			...olivia_3310.map(([alex_9751, lucas_9105]) => {
				const yara_2014 = document.createElement('div')
				yara_2014.className = 'gg-chat-block-unit'
				const tessa_3609 = document.createElement('strong')
				tessa_3609.textContent = String(alex_9751)
				const sam_3718 = document.createElement('span')
				sam_3718.textContent = lucas_9105
				yara_2014.append(tessa_3609, sam_3718)
				return yara_2014
			})
		)
	}
	function lisa_3471() {
		const lars_7847 = document.getElementById('seppe_4384')
		if (!lars_7847) return
		clearInterval(casper_4916)
		casper_4916 = null
		const luna_3386 = eli_1012 || sofia_7345
		lars_7847.hidden = !luna_3386
		if (!luna_3386) return
		const pieter_1292 = document.getElementById('jelle_6130')
		const maarten_1166 = document.getElementById('sara_4153')
		document.getElementById('alex_3304').textContent = eli_1012 ? 'Oei, je bent banned.' : 'Oei, je bent muted.'
		const kevin_3341 = eli_1012
			? '<circle cx="204" cy="204" r="30" fill="#d8262c" stroke="#2b2f36" stroke-width="6"/><path d="M184 224L224 184" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
			: '<rect x="96" y="191" width="64" height="18" rx="3" fill="#e9e2d2" stroke="#b9b09c" stroke-width="2" transform="rotate(-7 128 200)"/>'
		document.getElementById('jasmine_9295').innerHTML = yvonne_4122 + kevin_3341
		const ben_6212 = eli_1012 ? olivia_9498 : jelle_5086
		const lotte_2857 = document.getElementById('sam_3680')
		lotte_2857.hidden = !ben_6212
		lotte_2857.textContent = ben_6212 ? `Reden: ${ben_6212}` : ''
		const ward_1486 = !eli_1012 && lars_9187 ? new Date(lars_9187).getTime() : NaN
		if (Number.isNaN(ward_1486)) {
			pieter_1292.replaceChildren()
			maarten_1166.textContent = eli_1012 ? 'Deze ban blijft actief tot een moderator hem opheft.' : 'Je mag voorlopig niet chatten.'
			return
		}
		maarten_1166.textContent = 'Over deze tijd mag je weer chatten:'
		const eva_4529 = () => {
			const luna_3238 = ward_1486 - Date.now()
			max_9980(luna_3238)
			if (luna_3238 <= 0) {
				clearInterval(casper_4916)
				casper_4916 = null
				eli_5309('status')
					.then(yvonne_7770 => katie_6807(yvonne_7770))
					.catch(() => {})
			}
		}
		eva_4529()
		casper_4916 = setInterval(eva_4529, 1000)
	}
	function katie_6807(robin_7847) {
		const lotte_5731 = Boolean(robin_7847?.signedIn)
		eli_1012 = lotte_5731 && Boolean(robin_7847.isBanned)
		sofia_7345 = lotte_5731 && !eli_1012 && Boolean(robin_7847.isMuted)
		jelle_5086 = sofia_7345 && typeof robin_7847.muteReason === 'string' ? robin_7847.muteReason : ''
		lars_9187 = sofia_7345 && typeof robin_7847.muteExpiresAt === 'string' ? robin_7847.muteExpiresAt : ''
		olivia_9498 = eli_1012 && typeof robin_7847.banReason === 'string' ? robin_7847.banReason : ''
		rick_8732 = typeof robin_7847?.chatRules === 'string' ? robin_7847.chatRules : rick_8732
		jules_9323 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageBans || robin_7847.isAdmin)
		victor_3425 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageNames || robin_7847.isAdmin || robin_7847.isOwner)
		bram_3331 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canModerate || robin_7847.isModerator || robin_7847.isAdmin)
		eva_4728 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canAccessModChat || robin_7847.isModerator || robin_7847.isAdmin)
		sara_1752 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canAssignRoles || robin_7847.isOwner)
		zoe_1200 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageBlockedWords || robin_7847.isOwner)
		eva_6281 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageChatRules || robin_7847.isOwner)
		jules_3492 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageRooms || robin_7847.isOwner)
		laura_5136 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageEmojis || robin_7847.isOwner)
		ines_3225 = lotte_5731 && !eli_1012 && Boolean(robin_7847.canManageBanner || robin_7847.isOwner || robin_7847.isModerator)
		aaron_4291 = lotte_5731 && !eli_1012 && Boolean(robin_7847.isAdmin)
		thomas_9954 = bram_3331
		lars_6789 = lotte_5731 && !eli_1012 && Boolean(robin_7847.isOwner)
		alex_6226 = aaron_4291 || lars_6789
		sara_2197 = lotte_5731 ? String(robin_7847.user?.id || '') : ''
		tessa_2065 = lotte_5731 && typeof robin_7847.nickname === 'string' ? robin_7847.nickname : ''
		robin_7124 = lotte_5731 && typeof robin_7847.avatarUrl === 'string' ? robin_7847.avatarUrl : ''
		lucas_2785 = lotte_5731 && robin_7847.showVerifiedBadge === true
		anouk_2296 = lotte_5731 && robin_7847.canChangeName !== false
		hans_5930 = lotte_5731 && robin_7847.canSetStatus !== false
		anouk_9677 = lotte_5731 && robin_7847.canSetAvatar !== false
		maarten_6438 = Array.isArray(robin_7847.badgeOptions) ? robin_7847.badgeOptions : []
		zoe_5182 = typeof robin_7847.badgeRole === 'string' ? robin_7847.badgeRole : ''
		tessa_9720(robin_7847.rooms)
		bas_4304()
		document.getElementById('zoe_1433').hidden = !thomas_9954
		document.getElementById('seppe_1048').hidden = !lars_6789 && !aaron_4291
		document.getElementById('kevin_4433').hidden = !lars_6789
		document.getElementById('maarten_8776').checked = lucas_2785
		robin_1323()
		lars_1581()
		document.getElementById('laura_4736').hidden = lotte_5731
		document.getElementById('koen_2652').hidden = !lotte_5731
		document.getElementById('tessa_3753').textContent =
			robin_7847?.user?.email || robin_7847?.user?.user_metadata?.full_name || robin_7847?.user?.user_metadata?.name || 'Ingelogd'
		const jasmine_7353 = document.getElementById('alex_1877')
		alex_1622 = tessa_2065
		jasmine_7353.value = tessa_2065
		document.getElementById('vera_7978').hidden = !lotte_5731 || eli_1012
		document.getElementById('mila_2950').hidden = !lotte_5731 || eli_1012 || sofia_7345
		document.getElementById('pieter_2353').hidden = !lotte_5731 || eli_1012
		if (!lotte_5731 || eli_1012) kevin_6183()
		if (!lotte_5731 || eli_1012) ines_9708()
		if (!lotte_5731 || eli_1012) olivia_6850()
		const maya_5399 = document.getElementById('noah_2652')
		maya_5399.hidden = true
		maya_5399.textContent = sofia_7345
			? `Je bent tijdelijk gedempt.${jelle_5086 ? ` Reden: ${jelle_5086}` : ''}${
					lars_9187
						? `\nJe demping verloopt: ${new Intl.DateTimeFormat('nl-BE', {
								dateStyle: 'short',
								timeStyle: 'short'
							}).format(new Date(lars_9187))}.`
						: ''
				}`
			: ''
		document.getElementById('zoe_9093').hidden = !thomas_9954 || !jelle_9132
		document.getElementById('laura_8661').hidden = !thomas_9954
		lars_1581()
		const max_2675 = document.getElementById('katie_2449')
		max_2675.hidden = lotte_5731
		max_2675.textContent = eli_1012
			? `Dit account is geblokkeerd voor de chat.${olivia_9498 ? ` Reden: ${olivia_9498}` : ''}`
			: 'Kies een manier om door te gaan en mee te praten.'
		lisa_3471()
		if (!lotte_5731 || eli_1012) {
			daan_5497()
			kevin_5131 = false
			wout_1093 = false
			lars_6789 = false
			thomas_9954 = false
			aaron_4291 = false
			bram_3331 = false
			jules_9323 = false
			victor_3425 = false
			eva_4728 = false
			sara_1752 = false
			zoe_1200 = false
			eva_6281 = false
			jules_3492 = false
			laura_5136 = false
			ines_3225 = false
			alex_6226 = false
			tessa_2065 = ''
			robin_7124 = ''
			lucas_2785 = false
			anouk_2296 = true
			sofia_7345 = false
			jelle_5086 = ''
			lars_9187 = ''
			olivia_9498 = ''
			document.getElementById('vera_7978').hidden = true
			tessa_9720([
				{
					room_id: vera_3068,
					name: 'Algemeen'
				}
			])
			document.getElementById('zoe_1433').hidden = true
			document.getElementById('kevin_4433').hidden = true
			document.getElementById('maarten_8776').checked = false
			document.getElementById('hans_9664').hidden = true
			document.getElementById('jules_1449').checked = false
			tessa_2211 = false
			document.getElementById('rick_7201').disabled = true
			maya_5399.hidden = true
		}
		aaron_6332()
	}
	function aaron_6332() {
		const tim_9397 = document.getElementById('ben_6069')
		if (tim_9397) tim_9397.hidden = !sara_2197 || eli_1012
		const yannick_3543 = document.getElementById('eva_2906')
		if (yannick_3543) yannick_3543.hidden = !sara_2197 || eli_1012
		const yara_8073 = document.getElementById('koen_6542')
		if (yara_8073) yara_8073.hidden = !sara_2197 || eli_1012
		const sofia_8411 = document.getElementById('daan_6830')
		if (sofia_8411) sofia_8411.hidden = !sara_2197 || eli_1012
		const lotte_7292 = finn_4539 === lotte_4847
		const milo_6250 = document.getElementById('koen_3165')
		const vera_4911 = document.getElementById('rick_7201')
		if (milo_6250) {
			if (lotte_7292) {
				milo_6250.placeholder = 'De counting-ruimte is alleen leesbaar. Gebruik de 🔢 Counting-knop om deel te nemen.'
				milo_6250.disabled = true
			} else if (thomas_9954) {
				milo_6250.placeholder = "Typ een bericht… of gebruik !help voor staffcommando's"
				milo_6250.disabled = false
			} else {
				milo_6250.placeholder = 'Typ een bericht… (gebruik :fire: voor een emoji)'
				milo_6250.disabled = false
			}
		}
		if (vera_4911 && lotte_7292) vera_4911.disabled = true
	}
	async function eva_9972() {
		if (!sara_2197 || eli_1012) {
			bram_7800('gg-chat-auth-status', 'Meld je aan met je chataccount om Counting te spelen.', true)
			return
		}
		ines_9708()
		olivia_6850()
		const katie_1351 = document.getElementById(amber_6241)
		katie_1351.dataset.theme = quinn_3465
		katie_1351.classList.add('open')
		document.body.style.overflow = 'hidden'
		await quinn_8574()
		if (!zara_2895) zara_2895 = setInterval(quinn_8574, 4000)
		document.getElementById('finn_8595').focus()
	}
	function kevin_6183() {
		if (zara_2895) clearInterval(zara_2895)
		zara_2895 = null
		document.getElementById(amber_6241)?.classList.remove('open')
		const sam_4764 = document.getElementById(roos_3761)?.classList.contains('open')
		const willem_6755 = document.getElementById(aaron_1936)?.classList.contains('open')
		const katie_4434 = document.getElementById(robin_2949)?.classList.contains('open')
		const leon_2709 = document.getElementById('yannick_4455')?.classList.contains('gp-open')
		if (!sam_4764 && !willem_6755 && !katie_4434) document.body.style.overflow = leon_2709 ? 'hidden' : ''
	}
	function lucas_8420(yannick_9799, max_7612 = '') {
		if (!yannick_9799 || !Number.isSafeInteger(Number(yannick_9799.current_number)) || Number(yannick_9799.current_number) < 0) {
			throw new Error('De Counting-status van de server is ongeldig.')
		}
		const olivia_9670 = Number(yannick_9799.current_number)
		document.getElementById('aaron_3007').textContent = String(olivia_9670)
		const jules_7968 = document.getElementById('bram_6212')
		jules_7968.classList.remove('error')
		const noah_5821 = typeof yannick_9799.last_actor_nickname === 'string' ? yannick_9799.last_actor_nickname : ''
		const isa_8689 = max_7612 || yannick_9799.last_action
		if (isa_8689 === 'counted') {
			jules_7968.textContent = `${noah_5821} zei ${olivia_9670} goed. Volgende cijfer: ${olivia_9670 + 1}.`
		} else if (isa_8689 === 'wrong') {
			jules_7968.textContent = `${noah_5821} zei het verkeerde cijfer. De teller is teruggezet naar 0; begin opnieuw bij 1.`
		} else if (isa_8689 === 'repeat') {
			jules_7968.textContent = `${noah_5821} ging twee keer na elkaar. De teller is teruggezet naar 0; begin opnieuw bij 1.`
		} else {
			jules_7968.textContent = `Volgende cijfer: ${olivia_9670 + 1}.`
		}
	}
	function stefan_5796(hans_7925, jasmine_6441 = 'gg-counting-messages', ines_3192 = 'Nog geen berichten. Typ een bericht of begin met 1.', isa_8628 = true) {
		const willem_7785 = document.getElementById(jasmine_6441)
		const aaron_5171 = willem_7785.scrollHeight - willem_7785.scrollTop - willem_7785.clientHeight < 40
		willem_7785.replaceChildren()
		if (!Array.isArray(hans_7925) || hans_7925.length === 0) {
			const jules_7864 = document.createElement('div')
			jules_7864.className = 'gg-chat-empty'
			jules_7864.textContent = ines_3192
			willem_7785.appendChild(jules_7864)
			return
		}
		hans_7925.forEach(max_4497 => {
			const milo_5161 = document.createElement('div')
			milo_5161.className = 'gg-chat-msg-row'
			const alex_2635 = document.createElement('article')
			alex_2635.className = 'gg-chat-msg'
			const eli_1143 = document.createElement('div')
			eli_1143.className = 'gg-chat-msg-body'
			const zara_9676 = document.createElement('div')
			zara_9676.className = 'gg-chat-msg-head'
			const tim_7611 = document.createElement('button')
			tim_7611.type = 'button'
			tim_7611.className = 'gg-chat-msg-name gg-chat-profile-trigger'
			tim_7611.textContent = max_4497.nickname || 'Gebruiker'
			anouk_8193(tim_7611, max_4497)
			tim_7611.addEventListener('click', () => lisa_8241(max_4497))
			const eli_3920 = document.createElement('time')
			eli_3920.className = 'gg-chat-time'
			const stefan_3922 = new Date(max_4497.created_at)
			if (!Number.isNaN(stefan_3922.getTime())) {
				eli_3920.dateTime = stefan_3922.toISOString()
				eli_3920.textContent = new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(stefan_3922)
			}
			zara_9676.append(tim_7611, eli_3920)
			if (bram_3331 && typeof max_4497.id === 'string') {
				const victor_6278 = document.createElement('span')
				victor_6278.className = 'gg-chat-message-actions'
				const amber_3837 = document.createElement('button')
				amber_3837.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-delete'
				amber_3837.type = 'button'
				amber_3837.title = 'Bericht verwijderen'
				amber_3837.setAttribute('aria-label', 'Bericht verwijderen')
				amber_3837.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5zm-4 6h14l-1 12H6zm4 2v8h1v-8zm5 0v8h1v-8z"/></svg>'
				amber_3837.addEventListener('click', () => mila_6974(max_4497, jasmine_6441, amber_3837))
				victor_6278.appendChild(amber_3837)
				zara_9676.appendChild(victor_6278)
			}
			const lisa_5436 = document.createElement('p')
			lisa_5436.className = 'gg-chat-content'
			robin_1230(lisa_5436, max_4497.content || '')
			eli_1143.append(zara_9676, lisa_5436)
			const stefan_4821 = (Array.isArray(max_4497.reactions) ? max_4497.reactions : []).filter(
				quinn_9732 => quinn_9732.emoji === '✅' && Number(quinn_9732.count) > 0
			)
			if (stefan_4821.length) {
				const jules_2422 = document.createElement('div')
				jules_2422.className = 'gg-counting-reactions'
				stefan_4821.forEach(nina_4570 => {
					const stijn_6935 = document.createElement('span')
					stijn_6935.className = 'gg-counting-reaction'
					stijn_6935.textContent = `✅ ${nina_4570.count}`
					stijn_6935.setAttribute('aria-label', `${nina_4570.count} vinkje-reactie${Number(nina_4570.count) === 1 ? '' : 's'}`)
					jules_2422.appendChild(stijn_6935)
				})
				eli_1143.appendChild(jules_2422)
			}
			alex_2635.appendChild(eli_1143)
			const dylan_8949 = document.createElement('button')
			dylan_8949.type = 'button'
			dylan_8949.className = 'gg-chat-avatar-trigger'
			dylan_8949.setAttribute('aria-label', `Bekijk profiel van ${max_4497.nickname || 'Gebruiker'}`)
			dylan_8949.appendChild(victor_9571(max_4497))
			dylan_8949.addEventListener('click', () => lisa_8241(max_4497))
			alex_2635.prepend(dylan_8949)
			const vera_7781 = document.createElement('div')
			vera_7781.className = 'gg-chat-message-controls'
			if (isa_8628) vera_7781.appendChild(bas_8737(max_4497))
			milo_5161.append(alex_2635, vera_7781)
			willem_7785.appendChild(milo_5161)
		})
		if (aaron_5171) willem_7785.scrollTop = willem_7785.scrollHeight
	}
	async function mila_6974(stefan_1145, thomas_2651, thomas_2302) {
		if (!bram_3331 || !stefan_1145?.id || !confirm('Dit bericht verwijderen?')) return
		thomas_2302.disabled = true
		const finn_9961 =
			thomas_2651 === 'gg-counting-messages'
				? 'gg-counting-status'
				: thomas_2651 === 'gg-guess-number-messages'
					? 'gg-guess-number-status'
					: 'gg-word-snake-status'
		try {
			await eli_5309('delete', {
				messageId: stefan_1145.id
			})
		} catch (ines_6311) {
			bram_7800(finn_9961, `Bericht verwijderen mislukt: ${ines_6311.message}`, true)
			thomas_2302.disabled = false
			return
		}
		try {
			const bram_8028 =
				thomas_2651 === 'gg-counting-messages'
					? await eli_5309('list', {
							room: lotte_4847
						})
					: thomas_2651 === 'gg-guess-number-messages'
						? await eli_5309('guess-number-messages')
						: await eli_5309('word-snake-messages')
			stefan_5796(bram_8028, thomas_2651)
			bram_7800(finn_9961, 'Bericht verwijderd.')
		} catch (daan_6995) {
			bram_7800(finn_9961, `Bericht verwijderd, maar vernieuwen is mislukt: ${daan_6995.message}`, true)
		}
	}
	async function quinn_8574() {
		if (wout_4420 || !document.getElementById(amber_6241)?.classList.contains('open')) return
		wout_4420 = true
		try {
			const [max_9147, dylan_4281] = await Promise.all([
				eli_5309('counting-state'),
				eli_5309('list', {
					room: lotte_4847
				})
			])
			lucas_8420(max_9147)
			stefan_5796(dylan_4281)
		} catch (jules_2733) {
			bram_7800('gg-counting-status', `Counting laden mislukt: ${jules_2733.message}`, true)
		} finally {
			wout_4420 = false
		}
	}
	async function kevin_7190(alex_4979) {
		alex_4979.preventDefault()
		if (!sara_2197 || eli_1012 || zoe_9134) return
		const thomas_3995 = document.getElementById('finn_8595')
		const sofia_6948 = thomas_3995.value.trim()
		if (!sofia_6948 || sofia_6948.length > 1000) return
		zoe_9134 = true
		const xander_6397 = document.getElementById('seppe_5722')
		xander_6397.disabled = true
		try {
			if (/^\d+$/.test(sofia_6948)) {
				const mila_7385 = Number(sofia_6948)
				if (!Number.isSafeInteger(mila_7385) || mila_7385 < 1) {
					throw new Error('Een telgetal moet een positief heel getal zijn.')
				}
				const maya_6324 = await eli_5309('counting-submit', {
					number: mila_7385
				})
				lucas_8420(maya_6324, maya_6324.result)
			} else {
				await eli_5309('send', {
					nickname: alex_1622,
					room: lotte_4847,
					content: sofia_6948
				})
			}
			thomas_3995.value = ''
			await quinn_8574()
		} catch (emma_1462) {
			bram_7800('gg-counting-status', `Versturen mislukt: ${emma_1462.message}`, true)
		} finally {
			zoe_9134 = false
			xander_6397.disabled = false
			thomas_3995.focus()
		}
	}
	async function olivia_4629() {
		if (!sara_2197 || eli_1012) {
			bram_7800('gg-chat-auth-status', 'Meld je aan met je chataccount om Raad het getal te spelen.', true)
			return
		}
		kevin_6183()
		olivia_6850()
		const sam_3067 = document.getElementById(aaron_1936)
		sam_3067.dataset.theme = quinn_3465
		sam_3067.classList.add('open')
		document.body.style.overflow = 'hidden'
		await yara_4530()
		if (!nina_9985) nina_9985 = setInterval(yara_4530, 4000)
		document.getElementById('leon_6406').focus()
	}
	function ines_9708() {
		if (nina_9985) clearInterval(nina_9985)
		nina_9985 = null
		document.getElementById(aaron_1936)?.classList.remove('open')
		const jelle_6358 = document.getElementById(roos_3761)?.classList.contains('open')
		const zoe_2521 = document.getElementById(amber_6241)?.classList.contains('open')
		const ruben_7514 = document.getElementById(robin_2949)?.classList.contains('open')
		const rick_6226 = document.getElementById('yannick_4455')?.classList.contains('gp-open')
		if (!jelle_6358 && !zoe_2521 && !ruben_7514) document.body.style.overflow = rick_6226 ? 'hidden' : ''
	}
	function thomas_3746(thomas_6520, jasmine_8216 = '') {
		if (
			!thomas_6520 ||
			!Number.isSafeInteger(Number(thomas_6520.round_number)) ||
			Number(thomas_6520.round_number) < 1 ||
			!Number.isSafeInteger(Number(thomas_6520.guess_count)) ||
			Number(thomas_6520.guess_count) < 0
		) {
			throw new Error('De spelstatus van de server is ongeldig.')
		}
		document.getElementById('katie_9998').textContent = String(thomas_6520.round_number)
		const ward_4067 = document.getElementById('olivia_1380')
		ward_4067.classList.remove('error')
		const rick_9453 = typeof thomas_6520.last_actor_nickname === 'string' ? thomas_6520.last_actor_nickname : ''
		const robin_6665 = jasmine_8216 || thomas_6520.last_action
		if (robin_6665 === 'higher') {
			ward_4067.textContent = `${rick_9453} gokte ${thomas_6520.last_guess}: te laag. Raad hoger! Ronde ${thomas_6520.round_number} · ${thomas_6520.guess_count} pogingen.`
		} else if (robin_6665 === 'lower') {
			ward_4067.textContent = `${rick_9453} gokte ${thomas_6520.last_guess}: te hoog. Raad lager! Ronde ${thomas_6520.round_number} · ${thomas_6520.guess_count} pogingen.`
		} else if (robin_6665 === 'correct') {
			ward_4067.textContent = `${rick_9453} raadde ${thomas_6520.last_guess} goed! Nieuwe ronde ${thomas_6520.round_number} is gestart.`
		} else {
			ward_4067.textContent = `Ronde ${thomas_6520.round_number}: raad het getal van 1 tot 100. Pogingen: ${thomas_6520.guess_count}.`
		}
	}
	async function yara_4530() {
		if (katie_1873 || !document.getElementById(aaron_1936)?.classList.contains('open')) return
		katie_1873 = true
		try {
			const [yara_4087, lucas_7288] = await Promise.all([eli_5309('guess-number-state'), eli_5309('guess-number-messages')])
			thomas_3746(yara_4087)
			stefan_5796(lucas_7288, 'gg-guess-number-messages', 'Nog geen gokken. Raad een getal van 1 tot 100!')
		} catch (hans_9064) {
			bram_7800('gg-guess-number-status', `Raad het getal laden mislukt: ${hans_9064.message}`, true)
		} finally {
			katie_1873 = false
		}
	}
	async function leon_2125(amber_6727) {
		amber_6727.preventDefault()
		if (!sara_2197 || eli_1012 || finn_7435) return
		const jules_2372 = document.getElementById('leon_6406')
		const thomas_7628 = Number(jules_2372.value)
		if (!Number.isSafeInteger(thomas_7628) || thomas_7628 < 1 || thomas_7628 > 100) {
			bram_7800('gg-guess-number-status', 'Vul een heel getal van 1 tot 100 in.', true)
			return
		}
		finn_7435 = true
		const nina_7202 = document.getElementById('noah_3386')
		nina_7202.disabled = true
		try {
			const yannick_2347 = await eli_5309('guess-number-submit', {
				number: thomas_7628
			})
			thomas_3746(yannick_2347, yannick_2347.result)
			jules_2372.value = ''
			await yara_4530()
		} catch (ruben_2522) {
			bram_7800('gg-guess-number-status', `Gokken mislukt: ${ruben_2522.message}`, true)
		} finally {
			finn_7435 = false
			nina_7202.disabled = false
			jules_2372.focus()
		}
	}
	async function luna_4260() {
		if (!sara_2197 || eli_1012) {
			bram_7800('gg-chat-auth-status', 'Meld je aan met je chataccount om Woordenslang te spelen.', true)
			return
		}
		kevin_6183()
		ines_9708()
		const olivia_5245 = document.getElementById(robin_2949)
		olivia_5245.dataset.theme = quinn_3465
		olivia_5245.classList.add('open')
		document.body.style.overflow = 'hidden'
		await lisa_3612()
		if (!robin_7163) robin_7163 = setInterval(lisa_3612, 4000)
		document.getElementById('seppe_2963').focus()
	}
	function olivia_6850() {
		if (robin_7163) clearInterval(robin_7163)
		robin_7163 = null
		document.getElementById(robin_2949)?.classList.remove('open')
		const nina_7917 = document.getElementById(roos_3761)?.classList.contains('open')
		const anouk_5603 = document.getElementById(amber_6241)?.classList.contains('open')
		const zoe_1005 = document.getElementById(aaron_1936)?.classList.contains('open')
		const lars_8688 = document.getElementById('yannick_4455')?.classList.contains('gp-open')
		if (!nina_7917 && !anouk_5603 && !zoe_1005) document.body.style.overflow = lars_8688 ? 'hidden' : ''
	}
	function dylan_6086(seppe_9518, stijn_3782 = '') {
		if (
			!seppe_9518 ||
			!Number.isSafeInteger(Number(seppe_9518.round_number)) ||
			Number(seppe_9518.round_number) < 1 ||
			!Number.isSafeInteger(Number(seppe_9518.word_count)) ||
			Number(seppe_9518.word_count) < 0
		) {
			throw new Error('De Woordenslang-status van de server is ongeldig.')
		}
		document.getElementById('kevin_8088').textContent = String(seppe_9518.word_count)
		const thomas_6538 = document.getElementById('lotte_8082')
		thomas_6538.classList.remove('error')
		const ruben_6759 = typeof seppe_9518.last_actor_nickname === 'string' ? seppe_9518.last_actor_nickname : ''
		const daan_6164 = stijn_3782 || seppe_9518.last_action
		if (daan_6164 === 'accepted') {
			const sara_6699 = seppe_9518.last_word ? seppe_9518.last_word.slice(-1) : ''
			thomas_6538.textContent = `${ruben_6759} speelde “${seppe_9518.last_word}”. ${seppe_9518.word_count} woorden in ronde ${seppe_9518.round_number}. ${sara_6699 ? `Volgende woord begint met ${sara_6699}.` : ''}`
		} else if (daan_6164 === 'wrong_letter') {
			thomas_6538.textContent = `${ruben_6759} gebruikte niet de juiste beginletter. De ketting is opnieuw gestart.`
		} else if (daan_6164 === 'repeat') {
			thomas_6538.textContent = `${ruben_6759} herhaalde een woord. De ketting is opnieuw gestart.`
		} else if (daan_6164 === 'same_player') {
			thomas_6538.textContent = `${ruben_6759} speelde twee keer na elkaar. De ketting is opnieuw gestart.`
		} else {
			thomas_6538.textContent = seppe_9518.last_word
				? `Ronde ${seppe_9518.round_number} · ${seppe_9518.word_count} woorden. Begin met ${seppe_9518.last_word.slice(-1)}.`
				: `Ronde ${seppe_9518.round_number}. Begin de woordketting met een woord.`
		}
	}
	async function lisa_3612() {
		if (alex_2559 || !document.getElementById(robin_2949)?.classList.contains('open')) return
		alex_2559 = true
		try {
			const [willem_6751, emma_6939] = await Promise.all([eli_5309('word-snake-state'), eli_5309('word-snake-messages')])
			dylan_6086(willem_6751)
			stefan_5796(emma_6939, 'gg-word-snake-messages', 'Nog geen woorden. Begin samen de woordketting!', false)
		} catch (eli_2955) {
			bram_7800('gg-word-snake-status', `Woordenslang laden mislukt: ${eli_2955.message}`, true)
		} finally {
			alex_2559 = false
		}
	}
	async function mila_2570(katie_8240) {
		katie_8240.preventDefault()
		if (!sara_2197 || eli_1012 || kevin_8112) return
		const vera_4357 = document.getElementById('seppe_2963')
		const pieter_6050 = vera_4357.value.trim()
		if (!pieter_6050 || pieter_6050.length > 24) {
			bram_7800('gg-word-snake-status', 'Vul een woord van maximaal 24 letters in.', true)
			return
		}
		kevin_8112 = true
		const leon_7816 = document.getElementById('aaron_9276')
		leon_7816.disabled = true
		try {
			const yara_2751 = await eli_5309('word-snake-submit', {
				word: pieter_6050
			})
			dylan_6086(yara_2751, yara_2751.result)
			vera_4357.value = ''
			await lisa_3612()
		} catch (luna_1531) {
			bram_7800('gg-word-snake-status', `Woord versturen mislukt: ${luna_1531.message}`, true)
		} finally {
			kevin_8112 = false
			leon_7816.disabled = false
			vera_4357.focus()
		}
	}
	async function pieter_9066() {
		const wout_9971 = await olivia_9790(leon_9326)
		alex_1622 = tessa_2065
		const sam_2254 = document.getElementById('alex_1877')
		if (sam_2254) sam_2254.value = alex_1622
		robin_1323()
		finn_4539 = jules_7801.some(wout_7144 => wout_7144.room_id === wout_9971?.room) ? wout_9971.room : vera_3068
		document.getElementById('ward_9998').value = finn_4539
	}
	async function stijn_1496() {
		try {
			const maya_1302 = await olivia_9790(leon_9326)
			roos_8664 = /^#[0-9a-f]{6}$/i.test(maya_1302?.accent || '') ? maya_1302.accent : ''
			milo_5711 = maya_1302?.showSendButton !== false
			olivia_6590 = maya_1302?.hideRulesForMe === true && maya_1302.hideRulesForMeUserId === sara_2197
			const luna_3771 = document.getElementById('fleur_8078')
			if (luna_3771) luna_3771.checked = olivia_6590
			seppe_6350()
		} catch (nina_9839) {
			bram_7800('gg-chat-auth-status', `Chatinstellingen laden mislukt: ${nina_9839.message}`, true)
		}
	}
	async function nina_7909() {
		const yara_4099 = document.getElementById('zoe_1433')
		const max_2825 = document.getElementById('jules_1449')
		if (!bram_3331) {
			yara_4099.hidden = true
			max_2825.checked = false
			tessa_2211 = false
			return
		}
		yara_4099.hidden = false
		try {
			tessa_2211 = (await eli_5309('badge-visibility')) === true
			max_2825.checked = tessa_2211
		} catch (robin_2423) {
			bram_7800('gg-chat-auth-status', `Badge-instelling laden mislukt: ${robin_2423.message}`, true)
		}
	}
	async function koen_8502(zara_5734) {
		const willem_2848 = zara_5734.currentTarget
		const max_3392 = lucas_2785
		willem_2848.disabled = true
		try {
			await eli_5309('set-verified-badge', {
				enabled: willem_2848.checked
			})
			lucas_2785 = willem_2848.checked
			bas_4304()
			if (kevin_5131) await jelle_6561()
			bram_7800('gg-chat-status', lucas_2785 ? 'Je verified-badge wordt getoond in plaats van je rolbadge.' : 'Je rolbadge wordt weer getoond.')
		} catch (roos_2881) {
			willem_2848.checked = max_3392
			bram_7800('gg-chat-status', `Badge-instelling opslaan mislukt: ${roos_2881.message}`, true)
		} finally {
			willem_2848.disabled = !lars_6789
		}
	}
	function bas_4304() {
		const sara_5372 = document.getElementById('hans_9664')
		const rick_1727 = document.getElementById('yannick_6539')
		if (!sara_5372 || !rick_1727) return
		const aaron_2730 = maarten_6438.some(stijn_1420 => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(stijn_1420.value))
		sara_5372.hidden = lucas_2785 || (maarten_6438.length < 2 && !aaron_2730)
		rick_1727.replaceChildren()
		maarten_6438.forEach(tim_6860 => {
			const casper_8637 = document.createElement('option')
			casper_8637.value = tim_6860.value
			casper_8637.textContent = tim_6860.label
			rick_1727.appendChild(casper_8637)
		})
		if (zoe_5182 && maarten_6438.some(ward_3137 => ward_3137.value === zoe_5182)) {
			rick_1727.value = zoe_5182
		}
	}
	async function zara_4141(tessa_1800) {
		const lisa_4696 = tessa_1800.currentTarget
		const olivia_2891 = zoe_5182
		const sofia_2079 = lisa_4696.value
		try {
			await eli_5309('set-badge-role', {
				role: sofia_2079
			})
			zoe_5182 = sofia_2079
			bram_7800('gg-chat-status', 'Je zichtbare rolbadge is bijgewerkt.')
			if (kevin_5131) await jelle_6561()
		} catch (eva_8390) {
			lisa_4696.value = olivia_2891
			bram_7800('gg-chat-status', `Badge wijzigen mislukt: ${eva_8390.message}`, true)
		}
	}
	async function sara_4596(yvonne_3130) {
		const zara_6030 = yvonne_3130.currentTarget
		if (!eva_4728) {
			zara_6030.checked = false
			return
		}
		const milo_6501 = tessa_2211
		tessa_2211 = zara_6030.checked
		try {
			await eli_5309('set-badge-visibility', {
				hidden: tessa_2211
			})
			bram_7800('gg-chat-status', tessa_2211 ? 'Je rolbadge is nu voor iedereen verborgen.' : 'Je rolbadge is nu weer zichtbaar.')
			if (kevin_5131) await jelle_6561()
		} catch (max_7492) {
			tessa_2211 = milo_6501
			zara_6030.checked = milo_6501
			bram_7800('gg-chat-status', max_7492.message, true)
		}
	}
	async function aaron_2844(tessa_2593 = 'chat') {
		try {
			const max_1123 = await eli_5309('status')
			katie_6807(max_1123)
			await stijn_1496()
			await nina_7909()
			if (!max_1123.signedIn || max_1123.isBanned) {
				fleur_5139()
				if (['logs', 'bans', 'owner-themes', 'owner-icons'].includes(tessa_2593)) {
					bram_7800(
						'gg-chat-auth-status',
						max_1123.isBanned
							? 'Dit account heeft geen toegang tot de chat.'
							: tessa_2593 === 'logs'
								? 'Log in met een moderator- of adminaccount om het logboek te openen.'
								: tessa_2593 === 'bans'
									? 'Log in met een moderator- of adminaccount om gebande accounts te beheren.'
									: 'Log in met een owneraccount om deze beheertools te openen.',
						true
					)
				}
				return
			}
			if (tessa_2593 === 'chat' && !tessa_2065) {
				eva_2701()
				return
			}
			try {
				await hans_4201()
			} catch (laura_5900) {
				bram_7800('gg-chat-auth-status', `Emoji's laden mislukt: ${laura_5900.message}`, true)
			}
			if (tessa_2593 === 'chat' && !yannick_6490 && !sofia_7345 && !eli_1012 && !max_4369() && !(olivia_6590 && (lars_6789 || aaron_4291))) {
				lucas_5093()
				return
			}
			try {
				await anouk_1958()
			} catch (milo_3472) {
				laura_6817 = []
				bram_7800('gg-chat-status', `Mentionopties laden mislukt: ${milo_3472.message}`, true)
			}
			await casper_1060(tessa_2593 === 'chat')
			if (!rick_5407) {
				rick_5407 = setInterval(() => casper_1060(), 30000)
			}
			if (tessa_2593 === 'word-alerts') {
				if (!bram_3331) {
					bram_7800('gg-chat-auth-status', 'Alleen moderators, admins en de owner kunnen woordfiltermeldingen bekijken.', true)
					return
				}
				await thomas_1736()
				return
			}
			if (tessa_2593 === 'blocked-words') {
				if (!zoe_1200) {
					bram_7800('gg-chat-auth-status', 'Je hebt geen rechten om geblokkeerde woorden te beheren.', true)
					return
				}
				document.getElementById('mila_2950').hidden = true
				document.getElementById('sam_1096').hidden = true
				document.getElementById('eli_8800').hidden = true
				document.getElementById('casper_6383').hidden = true
				document.getElementById('sam_2317').hidden = true
				document.getElementById('jasmine_2008').hidden = false
				await stijn_6797()
				await noah_4464()
				return
			}
			if (tessa_2593 === 'logs') {
				if (!thomas_9954) {
					bram_7800('gg-chat-auth-status', 'Alleen moderators en admins kunnen het logboek bekijken.', true)
					return
				}
				document.getElementById('zoe_9093').hidden = false
				await ruben_2125()
				return
			}
			if (tessa_2593 === 'bans') {
				if (!jules_9323) {
					bram_7800('gg-chat-auth-status', 'Je hebt geen rechten om gebande accounts te beheren.', true)
					return
				}
				document.getElementById('max_7666').hidden = false
				await eli_8112()
				return
			}
			if (tessa_2593 === 'owner-themes') {
				if (!lars_6789) {
					bram_7800('gg-chat-auth-status', 'Alleen owners kunnen de thema-bibliotheek beheren.', true)
					return
				}
				await seppe_4028(true)
				return
			}
			if (tessa_2593 === 'owner-icons') {
				if (!laura_5136) {
					bram_7800('gg-chat-auth-status', 'Je hebt geen rechten om community-iconen te beheren.', true)
					return
				}
				await pieter_9066()
				await pieter_4653()
				const mila_8268 = document.getElementById('sam_1096')
				mila_8268.querySelector('.gg-chat-admin-actions').hidden = true
				mila_8268.querySelector('#lucas_2112 strong').textContent = 'Community-iconen toevoegen'
				document.getElementById('vera_2989').textContent = 'Icoon toevoegen'
				mila_8268.querySelectorAll('.gg-chat-admin-section').forEach(roos_2869 => {
					roos_2869.hidden = roos_2869.id !== 'gg-chat-custom-emoji-tools'
				})
				document.getElementById('laura_8501').hidden = true
				document.getElementById('lisa_8356').textContent = 'Beheer afbeeldingen in de community-iconenbibliotheek.'
				return
			}
			if (tessa_2593 === 'owner-settings') {
				if (!lars_6789 && !victor_3425 && !sara_1752 && !jules_3492 && !eva_6281 && !laura_5136) {
					bram_7800('gg-chat-auth-status', 'Je hebt geen rechten om chatbeheer te openen.', true)
					return
				}
				await pieter_9066()
				document.getElementById('lucas_2112').hidden = !lars_6789
				await pieter_4653()
				return
			}
			if (tessa_2593 === 'owner-mutes') {
				if (!bram_3331) {
					bram_7800('gg-chat-auth-status', 'Je mag gedempte gebruikers niet beheren.', true)
					return
				}
				document.getElementById('mila_2950').hidden = true
				document.getElementById('sam_1096').hidden = true
				document.getElementById('eli_8800').hidden = false
				await zoe_9973()
				return
			}
			await pieter_9066()
			const olivia_8236 = document.getElementById('alex_1877')
			olivia_8236.value = tessa_2065
			await stefan_8599()
		} catch (sara_4822) {
			fleur_5139()
			try {
				katie_6807({
					signedIn: false
				})
			} catch (noah_5343) {
				console.error('Chatstatus herstellen mislukt:', noah_5343)
			}
			bram_7800('gg-chat-auth-status', sara_4822.message, true)
		}
	}
	async function xander_8913(zara_4612) {
		const laura_1956 = zara_4612 === 'google' ? 'Google' : zara_4612 === 'github' ? 'GitHub' : zara_4612 === 'discord' ? 'Discord' : ''
		if (!laura_1956) {
			bram_7800('gg-chat-auth-status', 'Deze aanmeldmethode wordt niet ondersteund.', true)
			return
		}
		const wout_6691 = [...document.querySelectorAll('[data-auth-provider]')]
		wout_6691.forEach(dylan_4833 => {
			dylan_4833.disabled = true
		})
		bram_7800('gg-chat-auth-status', `${laura_1956}-aanmelding openen…`)
		try {
			const aaron_1469 = await eli_5309('oauth-login', {
				provider: zara_4612
			})
			katie_6807(aaron_1469)
			bram_7800('gg-chat-auth-status', '')
			if (aaron_1469.isBanned) return
			await hans_4201()
			await pieter_9066()
			fleur_5139()
			await aaron_2844(koen_5417)
		} catch (roos_6304) {
			bram_7800('gg-chat-auth-status', roos_6304.message, true)
		} finally {
			wout_6691.forEach(jasmine_8411 => {
				jasmine_8411.disabled = false
			})
		}
	}
	async function yvonne_4309() {
		katie_6807({
			signedIn: false
		})
		try {
			await eli_5309('logout')
			bram_7800('gg-chat-auth-status', 'Je bent uitgelogd.')
		} catch (nina_1913) {
			bram_7800('gg-chat-auth-status', nina_1913.message, true)
		}
	}
	async function stefan_8599() {
		daan_5497()
		kevin_6183()
		ines_9708()
		olivia_6850()
		kevin_5131 = false
		wout_1093 = false
		aaron_6332()
		document.getElementById('rick_7201').disabled = true
		finn_4539 = document.getElementById('ward_9998').value
		document.getElementById('ward_9998').value = finn_4539
		const aaron_7986 = document.getElementById('alex_1877').value.trim()
		if (!tessa_2065) {
			bram_7800('gg-chat-status', 'Open Mijn profiel en kies Profiel aanpassen om eerst je chatnaam in te stellen.', true)
			return
		}
		if (!aaron_7986 || aaron_7986.length > 24) {
			bram_7800('gg-chat-status', 'Vul een naam in van maximaal 24 tekens.', true)
			return
		}
		try {
			await eli_5309('validate-nickname', {
				nickname: aaron_7986
			})
			vera_6609 = false
			maya_6608()
		} catch (sam_7065) {
			if (sam_7065.message.includes('chatnaam bevat een geblokkeerd woord')) {
				vera_6609 = true
				aaron_2829()
			}
			bram_7800('gg-chat-status', sam_7065.message, true)
			return
		}
		alex_1622 = aaron_7986
		bram_7800('gg-chat-status', `Verbinden met ${tessa_4530(finn_4539)}…`)
		try {
			await bas_4743({
				room: finn_4539
			})
			kevin_5131 = true
			aaron_6332()
			await jelle_6561()
			pieter_4241()
			if (!vera_9094) vera_9094 = setInterval(jelle_6561, 4000)
		} catch (xander_7153) {
			bram_7800('gg-chat-status', xander_7153.message, true)
		} finally {
			aaron_6332()
		}
	}
	async function jelle_6561() {
		if (!kevin_5131 || luna_9638 || document.querySelector('#jules_3512 .gg-chat-edit-form')) return
		const yvonne_1716 = finn_4539
		luna_9638 = true
		try {
			if (Date.now() - katie_9906 >= 60000) {
				try {
					await hans_4201()
				} catch (tessa_1129) {
					bram_7800('gg-chat-auth-status', `Emoji's vernieuwen mislukt: ${tessa_1129.message}`, true)
				}
			}
			const [bas_6292, amber_4233] = await Promise.all([
				eli_5309('list', {
					room: yvonne_1716
				}),
				eli_5309('pinned-list', {
					room: yvonne_1716
				})
			])
			if (yvonne_1716 !== finn_4539 || !kevin_5131) return
			lars_1306(amber_4233)
			ines_6553(bas_6292)
			wout_1093 = true
			bram_7800(
				'gg-chat-status',
				sofia_7345
					? `Je bent tijdelijk gedempt${jelle_5086 ? `: ${jelle_5086}` : ''}. Je kunt berichten lezen maar niet versturen.`
					: `Verbonden met ${tessa_4530(yvonne_1716)}.`
			)
			document.getElementById('rick_7201').disabled = sofia_7345
		} catch (jules_8293) {
			wout_1093 = false
			kevin_6183()
			ines_9708()
			olivia_6850()
			if (yvonne_1716 === finn_4539) bram_7800('gg-chat-status', jules_8293.message, true)
			document.getElementById('rick_7201').disabled = true
		} finally {
			luna_9638 = false
		}
	}
	function aaron_2829() {
		if (yannick_5107) return
		yannick_5107 = setInterval(hans_4164, 5000)
	}
	function maya_6608() {
		if (yannick_5107) clearInterval(yannick_5107)
		yannick_5107 = null
	}
	async function hans_4164() {
		const fleur_4086 = document.getElementById(roos_3761)?.classList.contains('open')
		const emma_7252 = lisa_5839?.classList.contains('open')
		if (!vera_6609 || (!emma_7252 && !fleur_4086)) {
			maya_6608()
			return
		}
		try {
			const ben_5723 = await eli_5309('own-name')
			if (typeof ben_5723?.nickname !== 'string' || !ben_5723.nickname || ben_5723.nickname === tessa_2065) return
			tessa_2065 = ben_5723.nickname
			alex_1622 = ben_5723.nickname
			document.getElementById('alex_1877').value = ben_5723.nickname
			robin_1323()
			const jasmine_9592 = lisa_5839?.querySelector('#gg-chat-profile-name-input')
			if (jasmine_9592) jasmine_9592.value = ben_5723.nickname
			vera_6609 = false
			maya_6608()
			const yvonne_5683 = lisa_5839?.querySelector('.gg-chat-profile-message')
			if (yvonne_5683) yvonne_5683.textContent = `Een moderator heeft je naam goedgekeurd: ${ben_5723.nickname}.`
			bram_7800('gg-chat-status', `Een moderator heeft je chatnaam goedgekeurd: ${ben_5723.nickname}.`)
			if (kevin_5131) await stefan_8599()
		} catch (noah_1115) {
			bram_7800('gg-chat-status', `Naamgoedkeuring controleren mislukt: ${noah_1115.message}`, true)
		}
	}
	function sam_7618(laura_6902) {
		const laura_8869 = document.createElement('div')
		laura_8869.className = 'gg-chat-msg-row gg-chat-blocked-msg'
		const emma_2932 = document.createElement('article')
		emma_2932.className = 'gg-chat-msg'
		const roos_3254 = document.createElement('div')
		roos_3254.className = 'gg-chat-msg-head'
		const emma_5911 = document.createElement('strong')
		emma_5911.className = 'gg-chat-msg-name'
		emma_5911.textContent = laura_6902.nickname || 'Gebruiker'
		const casper_4590 = document.createElement('span')
		casper_4590.className = 'gg-chat-blocked-tag'
		casper_4590.textContent = 'Geblokkeerd · alleen voor mods'
		const ruben_3642 = document.createElement('time')
		ruben_3642.className = 'gg-chat-time'
		const kevin_7391 = new Date(laura_6902.created_at)
		if (!Number.isNaN(kevin_7391.getTime())) {
			ruben_3642.dateTime = kevin_7391.toISOString()
			ruben_3642.textContent = new Intl.DateTimeFormat('nl-BE', {
				dateStyle: 'short',
				timeStyle: 'short'
			}).format(kevin_7391)
		}
		roos_3254.append(emma_5911, casper_4590, ruben_3642)
		const olivia_8410 = document.createElement('div')
		olivia_8410.className = 'gg-chat-msg-body'
		const ward_4979 = document.createElement('p')
		ward_4979.className = 'gg-chat-content'
		ward_4979.textContent = laura_6902.content || ''
		const jelle_5332 = document.createElement('button')
		jelle_5332.type = 'button'
		jelle_5332.className = 'gg-chat-allow-blocked'
		jelle_5332.textContent = '[allow message]'
		jelle_5332.addEventListener('click', async () => {
			jelle_5332.disabled = true
			jelle_5332.textContent = 'Bezig…'
			try {
				await eli_5309('allow-blocked-message', {
					attemptId: laura_6902.attempt_id
				})
				const stijn_3601 = await eli_5309('list', {
					room: finn_4539
				})
				ines_6553(stijn_3601)
			} catch (zoe_8120) {
				jelle_5332.disabled = false
				jelle_5332.textContent = '[allow message]'
				bram_7800('gg-chat-status', zoe_8120.message, true)
			}
		})
		const sam_7700 = document.createElement('div')
		sam_7700.className = 'gg-chat-blocked-line'
		sam_7700.append(ward_4979, jelle_5332)
		if (laura_6902.matched_word && zoe_1200) {
			const dylan_7469 = document.createElement('button')
			dylan_7469.type = 'button'
			dylan_7469.className = 'gg-chat-allow-blocked'
			dylan_7469.textContent = '[woord toelaten]'
			dylan_7469.title = `Haal ‘${laura_6902.matched_word}’ uit het chatfilter`
			dylan_7469.addEventListener('click', async () => {
				dylan_7469.disabled = true
				dylan_7469.textContent = 'Bezig…'
				try {
					await eli_5309('owner-remove-blocked-word', {
						word: laura_6902.matched_word
					})
					dylan_7469.textContent = `‘${laura_6902.matched_word}’ toegelaten`
				} catch (casper_6054) {
					dylan_7469.disabled = false
					dylan_7469.textContent = '[woord toelaten]'
					bram_7800('gg-chat-status', casper_6054.message, true)
				}
			})
			sam_7700.append(dylan_7469)
		}
		olivia_8410.appendChild(sam_7700)
		emma_2932.append(roos_3254, olivia_8410)
		laura_8869.appendChild(emma_2932)
		return laura_8869
	}
	function ines_6553(stijn_8549) {
		const leon_9901 = document.getElementById('jules_3512')
		const max_5238 = leon_9901.scrollHeight - leon_9901.scrollTop - leon_9901.clientHeight < 40
		nina_6118 = Array.isArray(stijn_8549) ? stijn_8549 : []
		const ines_5081 = document.getElementById('bas_6436').value.trim().toLocaleLowerCase()
		const eli_8383 = ines_5081
			? nina_6118.filter(willem_8626 => `${willem_8626.nickname || ''} ${willem_8626.content || ''}`.toLocaleLowerCase().includes(ines_5081))
			: nina_6118
		document.getElementById('eva_6308').textContent = ines_5081 ? `${eli_8383.length} van ${nina_6118.length} berichten` : `${nina_6118.length} berichten`
		leon_9901.replaceChildren()
		if (!eli_8383.length) {
			const olivia_5609 = document.createElement('div')
			olivia_5609.className = 'gg-chat-empty'
			olivia_5609.textContent = ines_5081 ? 'Geen berichten gevonden.' : 'Nog geen berichten.'
			leon_9901.appendChild(olivia_5609)
			aaron_8566()
			return
		}
		eli_8383.forEach(quinn_9022 => {
			if (quinn_9022.blocked_pending) {
				leon_9901.appendChild(sam_7618(quinn_9022))
				return
			}
			const victor_3397 = document.createElement('div')
			victor_3397.className = 'gg-chat-msg-row'
			const noah_6304 = document.createElement('article')
			noah_6304.className = 'gg-chat-msg'
			noah_6304.classList.toggle('gg-chat-msg-pending', Boolean(quinn_9022.pending_local))
			noah_6304.classList.toggle('gg-chat-msg-pinned', Boolean(quinn_9022.pinned_at))
			const maarten_3997 = document.createElement('div')
			maarten_3997.className = 'gg-chat-msg-head'
			const maya_7872 = document.createElement('div')
			maya_7872.className = 'gg-chat-msg-body'
			const sara_3146 = document.createElement('button')
			sara_3146.type = 'button'
			sara_3146.className = 'gg-chat-msg-name gg-chat-profile-trigger'
			sara_3146.textContent = quinn_9022.nickname || 'Gebruiker'
			anouk_8193(sara_3146, quinn_9022)
			sara_3146.addEventListener('click', () => lisa_8241(quinn_9022))
			maarten_3997.appendChild(sara_3146)
			if (quinn_9022.is_verified_badge) {
				const pieter_7295 = document.createElement('span')
				pieter_7295.className = 'gg-chat-verified'
				pieter_7295.textContent = '✓'
				pieter_7295.setAttribute('role', 'img')
				pieter_7295.setAttribute('aria-label', 'Geverifieerd account')
				pieter_7295.title = 'Geverifieerd account'
				maarten_3997.appendChild(pieter_7295)
			} else if (!quinn_9022.is_verified_badge && !quinn_9022.is_badge_hidden && quinn_9022.badge_label) {
				const mila_5643 = document.createElement('span')
				mila_5643.className = 'gg-chat-role'
				katie_7744(mila_5643, quinn_9022)
				maarten_3997.appendChild(mila_5643)
			} else if (!quinn_9022.is_verified_badge && !quinn_9022.is_badge_hidden && quinn_9022.is_owner) {
				const anouk_7641 = document.createElement('span')
				anouk_7641.className = 'gg-chat-role gg-chat-role-owner'
				anouk_7641.textContent = 'OWNER'
				maarten_3997.appendChild(anouk_7641)
			} else if (!quinn_9022.is_verified_badge && !quinn_9022.is_badge_hidden && quinn_9022.is_admin) {
				const jelle_5399 = document.createElement('span')
				jelle_5399.className = 'gg-chat-admin'
				jelle_5399.textContent = 'ADMIN'
				maarten_3997.appendChild(jelle_5399)
			} else if (!quinn_9022.is_verified_badge && !quinn_9022.is_badge_hidden && quinn_9022.is_moderator) {
				const niels_3577 = document.createElement('span')
				niels_3577.className = 'gg-chat-role gg-chat-role-moderator'
				niels_3577.textContent = 'MOD'
				maarten_3997.appendChild(niels_3577)
			}
			const maya_3869 = document.createElement('time')
			maya_3869.className = 'gg-chat-time'
			const laura_4438 = new Date(quinn_9022.created_at)
			if (!Number.isNaN(laura_4438.getTime())) {
				maya_3869.dateTime = laura_4438.toISOString()
				maya_3869.textContent = new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(laura_4438)
			}
			maarten_3997.appendChild(maya_3869)
			const vera_4332 = document.createElement('p')
			vera_4332.className = 'gg-chat-content'
			robin_1230(vera_4332, quinn_9022.content || '')
			if (quinn_9022.edited_at) {
				const katie_3708 = document.createElement('span')
				katie_3708.className = 'gg-chat-edited'
				katie_3708.textContent = ' (bewerkt)'
				katie_3708.title = `Bewerkt op ${new Intl.DateTimeFormat('nl-BE', {
					dateStyle: 'short',
					timeStyle: 'short'
				}).format(new Date(quinn_9022.edited_at))}`
				vera_4332.appendChild(katie_3708)
			}
			if (quinn_9022.reply_to_message_id && quinn_9022.reply_to_content) {
				const noah_5269 = document.createElement('blockquote')
				noah_5269.className = 'gg-chat-reply-quote'
				const thomas_6031 = document.createElement('strong')
				thomas_6031.textContent = quinn_9022.reply_to_nickname || 'Gebruiker'
				const lotte_8387 = document.createElement('span')
				lotte_8387.textContent = quinn_9022.reply_to_content
				noah_5269.append(thomas_6031, lotte_8387)
				maya_7872.appendChild(noah_5269)
			}
			const amber_3900 = document.createElement('div')
			amber_3900.className = 'gg-chat-reaction-list'
			const koen_4435 = document.createElement('button')
			koen_4435.type = 'button'
			koen_4435.className = 'gg-chat-icon-action'
			koen_4435.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5 3.5 9.5 8 14"/><path d="M4 9.5h6a6 6 0 0 1 6 6"/></svg>'
			koen_4435.title = 'Antwoorden'
			koen_4435.setAttribute('aria-label', `Antwoorden op ${quinn_9022.nickname || 'dit bericht'}`)
			koen_4435.addEventListener('click', () => {
				leon_8720(quinn_9022)
				document.getElementById('koen_3165').focus()
			})
			const ruben_2967 = bas_8737(quinn_9022)
			const robin_1143 = Array.isArray(quinn_9022.reactions) ? quinn_9022.reactions : []
			robin_1143.forEach(amber_8667 => {
				if (!eva_9418.has(amber_8667.emoji) || !Number.isInteger(Number(amber_8667.count))) return
				const willem_7053 = document.createElement('button')
				willem_7053.type = 'button'
				willem_7053.className = 'gg-chat-reaction'
				willem_7053.setAttribute('aria-pressed', String(amber_8667.reacted_by_me === true))
				willem_7053.setAttribute('aria-label', `${amber_8667.emoji}, ${amber_8667.count} reacties`)
				willem_7053.title = `${amber_8667.count} ${Number(amber_8667.count) === 1 ? 'reactie' : 'reacties'} · klik om jouw reactie te wisselen`
				const niels_7608 = document.createElement('span')
				niels_7608.className = 'gg-chat-reaction-emoji'
				niels_7608.textContent = amber_8667.emoji
				const yara_3033 = document.createElement('span')
				yara_3033.className = 'gg-chat-reaction-count'
				yara_3033.textContent = String(amber_8667.count)
				willem_7053.append(niels_7608, yara_3033)
				willem_7053.addEventListener('click', () => ward_6534(quinn_9022, amber_8667.emoji))
				amber_3900.appendChild(willem_7053)
			})
			const robin_2916 = document.createElement('button')
			robin_2916.type = 'button'
			robin_2916.className = 'gg-chat-icon-action'
			robin_2916.innerHTML =
				'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M7 12s1.1 1.5 3 1.5 3-1.5 3-1.5"/><path d="M7.2 8h.1m5.4 0h.1"/></svg>'
			robin_2916.title = 'Emoji-reactie toevoegen'
			robin_2916.setAttribute('aria-label', 'Emoji-reactie toevoegen')
			robin_2916.setAttribute('aria-expanded', 'false')
			const niels_2101 = document.createElement('span')
			niels_2101.className = 'gg-chat-reaction-picker'
			niels_2101.setAttribute('role', 'group')
			niels_2101.setAttribute('aria-label', 'Kies een emoji-reactie')
			niels_2101.hidden = true
			niels_2101.addEventListener('keydown', jelle_3411 => {
				if (jelle_3411.key !== 'Escape') return
				niels_2101.hidden = true
				robin_2916.setAttribute('aria-expanded', 'false')
				robin_2916.focus()
			})
			robin_2916.addEventListener('click', () => {
				const tessa_6269 = niels_2101.hidden
				document.querySelectorAll('.gg-chat-reaction-picker').forEach(seppe_4550 => {
					if (seppe_4550 !== niels_2101) {
						seppe_4550.hidden = true
						seppe_4550.replaceChildren()
					}
				})
				document.querySelectorAll(".gg-chat-icon-action[aria-expanded='true']").forEach(katie_9295 => {
					if (katie_9295 !== robin_2916) katie_9295.setAttribute('aria-expanded', 'false')
				})
				if (tessa_6269 && !niels_2101.childElementCount) {
					niels_2101.appendChild(
						pieter_5444(sam_8004 => {
							niels_2101.hidden = true
							robin_2916.setAttribute('aria-expanded', 'false')
							niels_2101.replaceChildren()
							ward_6534(quinn_9022, sam_8004)
						})
					)
				}
				if (!tessa_6269) niels_2101.replaceChildren()
				niels_2101.hidden = !niels_2101.hidden
				robin_2916.setAttribute('aria-expanded', String(!niels_2101.hidden))
			})
			maya_7872.append(vera_4332)
			if (amber_3900.childElementCount) maya_7872.appendChild(amber_3900)
			let sofia_7744 = null
			if ((bram_3331 && quinn_9022.user_id && quinn_9022.user_id !== sara_2197) || (quinn_9022.user_id && quinn_9022.user_id === sara_2197)) {
				sofia_7744 = document.createElement('span')
				sofia_7744.className = 'gg-chat-message-actions'
				if (quinn_9022.user_id === sara_2197) {
					const ward_5290 = document.createElement('button')
					ward_5290.className = 'gg-chat-mod gg-chat-mod-icon'
					ward_5290.type = 'button'
					ward_5290.title = 'Bericht bewerken'
					ward_5290.setAttribute('aria-label', 'Bericht bewerken')
					ward_5290.innerHTML =
						'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16.5-.8 4.3 4.3-.8L19.8 7.7l-3.5-3.5zM14.8 5.7l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
					ward_5290.addEventListener('click', () => stefan_3473(quinn_9022, maya_7872))
					sofia_7744.appendChild(ward_5290)
				}
				if (bram_3331 && quinn_9022.user_id !== sara_2197) {
					const roos_4074 = document.createElement('button')
					roos_4074.className = 'gg-chat-mod gg-chat-mod-icon'
					roos_4074.type = 'button'
					roos_4074.title = 'Dempen'
					roos_4074.setAttribute('aria-label', 'Dempen')
					roos_4074.innerHTML =
						'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m5.2 7.1 5-5 6.7 6.7-5 5zM3.8 8.5l1.4-1.4 8.1 8.1-1.4 1.4zM2 20.6l6.3-6.3 2.1 2.1-6.3 6.3zM1 23h11v-2H1z"/></svg>'
					roos_4074.addEventListener('click', () => lars_8352('mute', quinn_9022))
					sofia_7744.appendChild(roos_4074)
					if (jules_9323) {
						const jules_3187 = document.createElement('button')
						jules_3187.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-ban'
						jules_3187.type = 'button'
						jules_3187.title = 'Bannen'
						jules_3187.setAttribute('aria-label', 'Bannen')
						jules_3187.innerHTML =
							'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
						jules_3187.addEventListener('click', () => lars_8352('ban', quinn_9022))
						sofia_7744.appendChild(jules_3187)
					}
				}
			}
			if (bram_3331) {
				sofia_7744 = sofia_7744 || document.createElement('span')
				sofia_7744.className = 'gg-chat-message-actions'
				const anouk_8895 = document.createElement('button')
				anouk_8895.className = 'gg-chat-mod gg-chat-mod-icon gg-chat-mod-icon-delete'
				anouk_8895.type = 'button'
				anouk_8895.title = 'Bericht verwijderen'
				anouk_8895.setAttribute('aria-label', 'Bericht verwijderen')
				anouk_8895.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6l1 2h5v2H3V5h5zm-4 6h14l-1 12H6zm4 2v8h1v-8zm5 0v8h1v-8z"/></svg>'
				anouk_8895.addEventListener('click', () => lars_8352('delete', quinn_9022))
				sofia_7744.appendChild(anouk_8895)
			}
			if (alex_6226) {
				sofia_7744 = sofia_7744 || document.createElement('span')
				sofia_7744.className = 'gg-chat-message-actions'
				const finn_4711 = document.createElement('button')
				finn_4711.className = 'gg-chat-mod gg-chat-mod-icon'
				finn_4711.type = 'button'
				finn_4711.title = quinn_9022.pinned_at ? 'Bericht losmaken' : 'Bericht vastmaken'
				finn_4711.setAttribute('aria-label', finn_4711.title)
				finn_4711.innerHTML =
					'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 3 6 0 1 6 3 2v2H5v-2l3-2zM12 13v8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
				finn_4711.addEventListener('click', () => sam_2983(quinn_9022, !quinn_9022.pinned_at))
				sofia_7744.appendChild(finn_4711)
			}
			const jasmine_6408 = victor_9571(quinn_9022)
			const wout_1518 = document.createElement('button')
			wout_1518.type = 'button'
			wout_1518.className = 'gg-chat-avatar-trigger'
			wout_1518.setAttribute('aria-label', `Bekijk profiel van ${quinn_9022.nickname || 'Gebruiker'}`)
			wout_1518.appendChild(jasmine_6408)
			wout_1518.addEventListener('click', () => lisa_8241(quinn_9022))
			noah_6304.appendChild(wout_1518)
			maya_7872.prepend(maarten_3997)
			noah_6304.appendChild(maya_7872)
			const amber_8636 = document.createElement('div')
			amber_8636.className = 'gg-chat-message-controls'
			if (sofia_7744) amber_8636.appendChild(sofia_7744)
			amber_8636.append(koen_4435, ruben_2967, robin_2916, niels_2101)
			victor_3397.append(noah_6304, amber_8636)
			leon_9901.appendChild(victor_3397)
		})
		if (max_5238) leon_9901.scrollTop = leon_9901.scrollHeight
		aaron_8566()
	}
	function aaron_8566() {
		const roos_1541 = document.getElementById('jules_3512')
		const yannick_4121 = document.getElementById('zara_8419')
		if (!roos_1541 || !yannick_4121) return
		yannick_4121.hidden = roos_1541.scrollHeight - roos_1541.scrollTop - roos_1541.clientHeight < 40
	}
	function niels_5131(bas_6124) {
		const zara_7421 = bas_6124.slice(1).match(/.{2}/g)
		if (!zara_7421 || zara_7421.length !== 3) return '#202938'
		const finn_2065 = zara_7421
			.map(maya_4856 => parseInt(maya_4856, 16) / 255)
			.map(aaron_4485 => (aaron_4485 <= 0.04045 ? aaron_4485 / 12.92 : ((aaron_4485 + 0.055) / 1.055) ** 2.4))
			.reduce((sofia_4240, jules_4786, alex_1729) => sofia_4240 + jules_4786 * [0.2126, 0.7152, 0.0722][alex_1729], 0)
		return finn_2065 > 0.179 ? '#202938' : '#fff'
	}
	function katie_7744(sofia_4349, lucas_5547, willem_8847 = false) {
		const laura_3369 = lucas_5547?.permissions && typeof lucas_5547.permissions === 'object' ? lucas_5547.permissions : {}
		let lucas_1205 = String(lucas_5547?.badge_emoji || laura_3369.badge_emoji || '').trim()
		let robin_8059 = String(lucas_5547?.badge_label || lucas_5547?.name || 'Rol').trim()
		const roos_8572 = /^:yalsify_([0-9a-f-]{36}):\s*/i.exec(robin_8059)
		if (!lucas_1205 && roos_8572) lucas_1205 = roos_8572[1].toLowerCase()
		if (roos_8572) robin_8059 = robin_8059.slice(roos_8572[0].length)
		sofia_4349.replaceChildren()
		sofia_4349.classList.remove('gg-chat-emoji-only-badge')
		const ines_8112 = jules_8542.find(finn_5980 => finn_5980.emoji_id === lucas_1205)
		if (ines_8112) {
			if (!willem_8847) sofia_4349.classList.add('gg-chat-emoji-only-badge')
			const sam_5824 = document.createElement('img')
			sam_5824.src = ines_8112.image_url
			sam_5824.alt = ''
			sam_5824.className = 'gg-chat-role-badge-emoji'
			sofia_4349.appendChild(sam_5824)
			if (willem_8847) {
				sofia_4349.style.display = 'inline-flex'
				sofia_4349.style.alignItems = 'center'
				sofia_4349.style.gap = '5px'
				sofia_4349.appendChild(document.createTextNode(robin_8059))
			}
		} else if (lucas_1205 && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(lucas_1205)) {
			if (!willem_8847) sofia_4349.classList.add('gg-chat-emoji-only-badge')
			sofia_4349.appendChild(document.createTextNode(willem_8847 ? `${lucas_1205} ${robin_8059}` : lucas_1205))
		} else {
			sofia_4349.appendChild(document.createTextNode(robin_8059))
		}
		const koen_1013 = /^#[0-9a-f]{6}$/i.test(lucas_5547?.badge_color || '') ? lucas_5547.badge_color : '#ff520e'
		sofia_4349.style.removeProperty('background')
		sofia_4349.style.removeProperty('background-color')
		sofia_4349.style.removeProperty('background-image')
		sofia_4349.style.removeProperty('color')
		sofia_4349.style.backgroundColor = koen_1013
		sofia_4349.style.color = niels_5131(koen_1013)
	}
	function anouk_8193(lars_1533, emma_9370) {
		if (!emma_9370?.badge_label || emma_9370.is_badge_hidden || emma_9370.is_verified_badge) return
		const kevin_6613 = /^#[0-9a-f]{6}$/i.test(emma_9370.badge_color || '') ? emma_9370.badge_color : '#ff520e'
		const victor_4010 = /^#[0-9a-f]{6}$/i.test(emma_9370.badge_color_2 || '') ? emma_9370.badge_color_2 : '#ec4899'
		const tessa_1005 = emma_9370.badge_effect || 'solid'
		if (tessa_1005 === 'gradient' || tessa_1005 === 'rainbow') {
			lars_1533.style.setProperty('--role-c1', kevin_6613)
			lars_1533.style.setProperty('--role-c2', victor_4010)
			lars_1533.classList.add(tessa_1005 === 'gradient' ? 'gg-chat-name-effect-gradient' : 'gg-chat-name-effect-rainbow')
		} else {
			lars_1533.style.color = kevin_6613
		}
	}
	function leon_7711(yannick_4655, victor_4006) {
		const luna_6628 = document.getElementById(yannick_4655)
		const milo_3850 = document.getElementById(victor_4006)
		if (!luna_6628 || !milo_3850) return
		luna_6628.replaceChildren()
		const olivia_9776 = [
			{
				emoji_id: '',
				name: 'Geen emoji',
				image_url: ''
			},
			...jules_8542
		]
		olivia_9776.forEach(noah_4431 => {
			const lucas_9034 = document.createElement('button')
			lucas_9034.type = 'button'
			lucas_9034.className = 'gg-chat-role-emoji-choice'
			lucas_9034.setAttribute('aria-pressed', String(milo_3850.value === noah_4431.emoji_id))
			lucas_9034.setAttribute('aria-label', noah_4431.name)
			lucas_9034.title = noah_4431.name
			if (noah_4431.emoji_id) {
				const thomas_8542 = document.createElement('img')
				thomas_8542.src = noah_4431.image_url
				thomas_8542.alt = ''
				lucas_9034.appendChild(thomas_8542)
			} else {
				lucas_9034.textContent = '∅'
			}
			lucas_9034.addEventListener('click', () => {
				milo_3850.value = noah_4431.emoji_id
				leon_7711(yannick_4655, victor_4006)
			})
			luna_6628.appendChild(lucas_9034)
		})
		if (!jules_8542.length) {
			const maarten_2671 = document.createElement('span')
			maarten_2671.className = 'gg-chat-owner-status'
			maarten_2671.textContent = "Upload eerst een emoji via ‘Eigen emoji's toevoegen’."
			luna_6628.appendChild(maarten_2671)
		}
	}
	function finn_9978() {
		leon_7711('gg-chat-role-emoji-picker', 'gg-chat-role-emoji')
		leon_7711('gg-chat-owner-role-emoji-picker', 'gg-chat-owner-role-emoji')
	}
	function stefan_3473(vera_2430, nina_1658) {
		if (nina_1658.querySelector('.gg-chat-edit-form')) return
		const rick_6053 = document.createElement('form')
		rick_6053.className = 'gg-chat-edit-form'
		const lucas_5511 = document.createElement('textarea')
		lucas_5511.className = 'gg-chat-edit-input'
		lucas_5511.maxLength = 1000
		lucas_5511.required = true
		lucas_5511.value = vera_2430.content || ''
		lucas_5511.setAttribute('aria-label', 'Bericht bewerken')
		const pieter_6144 = document.createElement('div')
		pieter_6144.className = 'gg-chat-edit-actions'
		const laura_7827 = document.createElement('button')
		laura_7827.type = 'submit'
		laura_7827.className = 'gg-chat-mod'
		laura_7827.textContent = 'Opslaan'
		const zara_7233 = document.createElement('button')
		zara_7233.type = 'button'
		zara_7233.className = 'gg-chat-mod'
		zara_7233.textContent = 'Annuleren'
		zara_7233.addEventListener('click', () => {
			rick_6053.remove()
			jelle_6561()
		})
		pieter_6144.append(laura_7827, zara_7233)
		rick_6053.append(lucas_5511, pieter_6144)
		nina_1658.appendChild(rick_6053)
		lucas_5511.focus()
		lucas_5511.addEventListener('input', () => lucas_5511.setCustomValidity(''))
		rick_6053.addEventListener('submit', async kevin_5659 => {
			kevin_5659.preventDefault()
			const tim_3343 = lucas_5511.value.trim()
			if (!tim_3343 || tim_3343.length > 1000) {
				lucas_5511.setCustomValidity('Een bericht moet 1 tot 1000 tekens lang zijn.')
				lucas_5511.reportValidity()
				return
			}
			laura_7827.disabled = true
			zara_7233.disabled = true
			try {
				await eli_5309('edit', {
					messageId: vera_2430.id,
					content: tim_3343
				})
				rick_6053.remove()
			} catch (lisa_2880) {
				bram_7800('gg-chat-status', `Bericht bewerken mislukt: ${lisa_2880.message}`, true)
				laura_7827.disabled = false
				zara_7233.disabled = false
				return
			}
			try {
				const leon_5956 = await eli_5309('list', {
					room: finn_4539
				})
				ines_6553(leon_5956)
				if (thomas_9954) await ruben_2125()
				bram_7800('gg-chat-status', 'Bericht bewerkt.')
			} catch (ines_3770) {
				bram_7800('gg-chat-status', `Bericht is bewerkt, maar vernieuwen is mislukt: ${ines_3770.message}`, true)
			}
		})
	}
	function lars_1306(mila_4673) {
		const max_8322 = document.getElementById('alex_8937')
		if (!max_8322) return
		max_8322.replaceChildren()
		if (!Array.isArray(mila_4673) || !mila_4673.length) {
			max_8322.hidden = true
			return
		}
		max_8322.hidden = false
		mila_4673.forEach(yannick_9930 => {
			const robin_9765 = document.createElement('div')
			robin_9765.className = 'gg-chat-pinned-item'
			const wout_4321 = document.createElement('strong')
			wout_4321.textContent = `${yannick_9930.nickname || 'Gebruiker'}:`
			const fleur_5358 = document.createElement('span')
			fleur_5358.className = 'gg-chat-pinned-content'
			fleur_5358.textContent = yannick_9930.content || ''
			fleur_5358.title = yannick_9930.content || ''
			robin_9765.append(wout_4321, fleur_5358)
			if (alex_6226) {
				const lars_4769 = document.createElement('button')
				lars_4769.type = 'button'
				lars_4769.className = 'gg-chat-pinned-remove'
				lars_4769.textContent = 'Losmaken'
				lars_4769.setAttribute('aria-label', `Maak bericht van ${yannick_9930.nickname || 'gebruiker'} los`)
				lars_4769.addEventListener('click', () =>
					sam_2983(
						{
							id: yannick_9930.id
						},
						false
					)
				)
				robin_9765.appendChild(lars_4769)
			}
			max_8322.appendChild(robin_9765)
		})
	}
	async function sam_2983(yannick_9677, sofia_4063) {
		if (!alex_6226 || !yannick_9677?.id || !kevin_5131 || !wout_1093) return
		try {
			await eli_5309('pin-message', {
				room: finn_4539,
				messageId: yannick_9677.id,
				pinned: sofia_4063
			})
			await jelle_6561()
			bram_7800('gg-chat-status', sofia_4063 ? 'Bericht vastgemaakt.' : 'Bericht losgemaakt.')
		} catch (max_4311) {
			bram_7800('gg-chat-status', `Bericht vastmaken mislukt: ${max_4311.message}`, true)
		}
	}
	function leon_8720(aaron_6629) {
		jasmine_8202 = aaron_6629 && typeof aaron_6629.id === 'string' ? aaron_6629 : null
		const bram_6688 = document.getElementById('eva_1291')
		const zara_6930 = document.getElementById('nina_2780')
		if (!bram_6688 || !zara_6930) return
		bram_6688.hidden = !jasmine_8202
		zara_6930.textContent = jasmine_8202 ? `Antwoord aan ${jasmine_8202.nickname || 'Gebruiker'}: ${jasmine_8202.content || ''}` : ''
	}
	async function ward_6534(bas_9865, katie_4298) {
		if (!kevin_5131 || !wout_1093 || !bas_9865?.id || !eva_9418.has(katie_4298)) return
		try {
			await eli_5309('react', {
				messageId: bas_9865.id,
				emoji: katie_4298,
				room: finn_4539
			})
			await jelle_6561()
		} catch (stijn_9949) {
			bram_7800('gg-chat-status', `Reactie opslaan mislukt: ${stijn_9949.message}`, true)
		}
	}
	async function jelle_2215(lotte_9056, koen_7540) {
		if (koen_7540.disabled) return
		if (!lotte_9056?.id) {
			bram_7800('gg-chat-status', 'Dit bericht kon niet worden bepaald.', true)
			return
		}
		if (!sara_2197) {
			bram_7800('gg-chat-status', 'Meld je aan om een chatbericht te melden.', true)
			return
		}
		koen_7540.disabled = true
		koen_7540.closest('.gg-chat-msg-row')?.querySelector('.gg-chat-report-status')?.remove()
		try {
			const kevin_7842 = await eli_5309('report-message', {
				messageId: lotte_9056.id
			})
			koen_7540.title = kevin_7842 ? 'Gemeld bij de moderators' : 'Dit bericht is al gemeld'
			koen_7540.setAttribute('aria-label', koen_7540.title)
			const finn_5709 = kevin_7842 ? 'Melding verstuurd naar de moderators.' : 'Je hebt dit bericht al gemeld.'
			roos_8210(koen_7540, finn_5709)
			bram_7800('gg-chat-status', finn_5709)
		} catch (aaron_4962) {
			koen_7540.disabled = false
			roos_8210(koen_7540, `Bericht melden mislukt: ${aaron_4962.message}`, true)
			bram_7800('gg-chat-status', `Bericht melden mislukt: ${aaron_4962.message}`, true)
		}
	}
	function roos_8210(max_7196, quinn_9701, jasmine_2969 = false) {
		const hans_9646 = max_7196.closest('.gg-chat-msg-row')?.querySelector('.gg-chat-msg-body')
		if (!hans_9646) return
		const mila_5699 = document.createElement('span')
		mila_5699.className = `gg-chat-report-status${jasmine_2969 ? ' error' : ''}`
		mila_5699.setAttribute('role', jasmine_2969 ? 'alert' : 'status')
		mila_5699.textContent = quinn_9701
		hans_9646.appendChild(mila_5699)
	}
	function bas_8737(mila_1948) {
		const luna_5557 = document.createElement('button')
		luna_5557.type = 'button'
		luna_5557.className = 'gg-chat-icon-action gg-chat-report-action'
		luna_5557.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 17V3"/><path d="M4 4h10l-2 3 2 3H4"/></svg>'
		luna_5557.title = 'Bericht melden'
		luna_5557.setAttribute('aria-label', `Meld het bericht van ${mila_1948.nickname || 'deze gebruiker'}`)
		luna_5557.addEventListener('click', () => jelle_2215(mila_1948, luna_5557))
		return luna_5557
	}
	function victor_9571(xander_1832) {
		const ward_6870 = xander_1832.nickname || 'Gebruiker'
		if (xander_1832.avatar_url) {
			const ward_2956 = document.createElement('img')
			ward_2956.className = 'gg-chat-avatar'
			ward_2956.src = xander_1832.avatar_url
			ward_2956.alt = ''
			ward_2956.loading = 'lazy'
			ward_2956.addEventListener(
				'error',
				() => {
					const maarten_2318 = document.createElement('span')
					maarten_2318.className = 'gg-chat-avatar gg-chat-avatar-fallback'
					maarten_2318.textContent = ben_4267(ward_6870)
					isa_9130(maarten_2318, ward_6870)
					ward_2956.replaceWith(maarten_2318)
				},
				{
					once: true
				}
			)
			return ward_2956
		}
		const sofia_1174 = document.createElement('span')
		sofia_1174.className = 'gg-chat-avatar gg-chat-avatar-fallback'
		sofia_1174.textContent = ben_4267(ward_6870)
		isa_9130(sofia_1174, ward_6870)
		sofia_1174.setAttribute('aria-label', `Initialen ${sofia_1174.textContent}`)
		return sofia_1174
	}
	function tim_3931() {
		const kevin_4600 = document.getElementById('rick_8845')
		if (kevin_4600) {
			kevin_4600.hidden = true
			kevin_4600.replaceChildren()
		}
	}
	function roos_5999(niels_2038) {
		const sofia_5707 = document.getElementById('rick_8845')
		if (!sofia_5707) return
		const anouk_4525 = [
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
		const alex_6285 = document.createElement('div')
		alex_6285.className = 'gg-chat-command-help-head'
		const niels_4780 = document.createElement('strong')
		niels_4780.textContent = 'Botcommando’s'
		const katie_5569 = document.createElement('button')
		katie_5569.type = 'button'
		katie_5569.dataset.commandHelpClose = 'true'
		katie_5569.setAttribute('aria-label', 'Commando-overzicht sluiten')
		katie_5569.textContent = '×'
		alex_6285.append(niels_4780, katie_5569)
		const ben_6438 = document.createElement('p')
		ben_6438.className = 'gg-chat-command-help-note'
		ben_6438.textContent = `Klik op een commando om het in te vullen. Gebruik prefix ${niels_2038}. Alleen staff kan commando’s uitvoeren; ${niels_2038}ban en ${niels_2038}unban zijn voor admins en de owner.`
		sofia_5707.replaceChildren(alex_6285)
		anouk_4525.forEach(niels_4309 => {
			const xander_3811 = document.createElement('section')
			xander_3811.className = 'gg-chat-command-help-group'
			const emma_6000 = document.createElement('h3')
			emma_6000.textContent = niels_4309.title
			const stijn_6192 = document.createElement('div')
			stijn_6192.className = 'gg-chat-command-help-list'
			niels_4309.commands.forEach(casper_1239 => {
				const niels_1542 = document.createElement('button')
				niels_1542.type = 'button'
				niels_1542.className = 'gg-chat-command-help-item'
				niels_1542.dataset.commandExample = `${niels_2038}${casper_1239.name}${casper_1239.usage ? ' ' : ''}`
				const noah_6757 = document.createElement('code')
				noah_6757.textContent = `${niels_2038}${casper_1239.name}${casper_1239.usage ? ` ${casper_1239.usage}` : ''}`
				const sara_9518 = document.createElement('span')
				sara_9518.textContent = casper_1239.description
				niels_1542.append(noah_6757, sara_9518)
				stijn_6192.appendChild(niels_1542)
			})
			xander_3811.append(emma_6000, stijn_6192)
			sofia_5707.appendChild(xander_3811)
		})
		sofia_5707.appendChild(ben_6438)
		sofia_5707.hidden = false
	}
	let maarten_8833 = 0
	function jules_8411(seppe_5466, maya_9008, kevin_5078) {
		const koen_2512 = document.getElementById(roos_3761)
		if (!koen_2512) return
		koen_2512.querySelector('.gg-chat-word-popup')?.remove()
		maarten_8833 = Date.now() + 3000
		const stefan_2312 = document.createElement('div')
		stefan_2312.className = 'gg-chat-word-popup'
		stefan_2312.innerHTML = `<div class="gg-chat-word-popup-card" role="alertdialog" aria-live="assertive"><svg viewBox="0 0 256 256" aria-hidden="true">${yvonne_4122}</svg><h3></h3><p>Je kan over <span class="gg-chat-word-popup-secs">3</span> s weer chatten.</p><div class="gg-chat-word-popup-count">3</div></div>`
		const eva_7952 = stefan_2312.querySelector('h3')
		if (seppe_5466) {
			eva_7952.append('Je woord ')
			const lucas_2569 = document.createElement('b')
			lucas_2569.textContent = seppe_5466
			eva_7952.append(lucas_2569, ' is geblokkeerd.')
		} else {
			eva_7952.textContent = 'Je bericht bevat een geblokkeerd woord.'
		}
		const eli_5921 = Boolean(maya_9008) && (lars_6789 || aaron_4291 || thomas_9954)
		let thomas_2831 = null
		if (eli_5921) {
			thomas_2831 = document.createElement('div')
			thomas_2831.className = 'gg-chat-word-popup-actions'
			const lucas_7618 = document.createElement('button')
			lucas_7618.type = 'button'
			lucas_7618.textContent = 'Bericht toch versturen'
			const seppe_2615 = document.createElement('button')
			seppe_2615.type = 'button'
			seppe_2615.className = 'secondary'
			seppe_2615.textContent = 'Sluiten'
			thomas_2831.append(lucas_7618, seppe_2615)
			stefan_2312.querySelector('.gg-chat-word-popup-card').appendChild(thomas_2831)
			const sara_4278 = () => {
				maarten_8833 = 0
				stefan_2312.remove()
				const jasmine_7221 = document.getElementById('koen_3165')
				const bram_3344 = document.getElementById('rick_7201')
				if (jasmine_7221) {
					jasmine_7221.disabled = false
					jasmine_7221.focus()
				}
				if (bram_3344) bram_3344.disabled = !wout_1093 || sofia_7345
			}
			seppe_2615.addEventListener('click', sara_4278)
			lucas_7618.addEventListener('click', async () => {
				lucas_7618.disabled = true
				lucas_7618.textContent = 'Bezig…'
				try {
					const thomas_5350 = await eli_5309('list', {
						room: kevin_5078
					})
					const luna_8300 =
						(Array.isArray(thomas_5350) ? thomas_5350 : []).find(
							dylan_6142 =>
								dylan_6142.attempt_id && (!dylan_6142.user_id || dylan_6142.user_id === sara_2197) && (dylan_6142.content || '').trim() === maya_9008
						) || (Array.isArray(thomas_5350) ? thomas_5350 : []).find(zoe_9494 => zoe_9494.attempt_id && zoe_9494.user_id === sara_2197)
					if (!luna_8300) throw new Error('Het geblokkeerde bericht werd niet gevonden.')
					await eli_5309('allow-blocked-message', {
						attemptId: luna_8300.attempt_id
					})
					const yara_6787 = await eli_5309('list', {
						room: kevin_5078
					})
					if (kevin_5078 === finn_4539) ines_6553(yara_6787)
					const victor_1815 = document.getElementById('koen_3165')
					if (victor_1815 && victor_1815.value.trim() === maya_9008) victor_1815.value = ''
					bram_7800('gg-chat-status', `Verbonden met ${tessa_4530(kevin_5078)}.`)
					sara_4278()
				} catch (sam_2691) {
					lucas_7618.disabled = false
					lucas_7618.textContent = 'Bericht toch versturen'
					bram_7800('gg-chat-status', sam_2691.message, true)
				}
			})
		}
		koen_2512.appendChild(stefan_2312)
		const milo_5881 = document.getElementById('rick_7201')
		const bas_7792 = document.getElementById('koen_3165')
		if (milo_5881) milo_5881.disabled = true
		if (bas_7792) bas_7792.disabled = true
		const maarten_8056 = () => {
			const sara_1179 = Math.max(0, Math.ceil((maarten_8833 - Date.now()) / 1000))
			stefan_2312.querySelector('.gg-chat-word-popup-secs').textContent = sara_1179
			stefan_2312.querySelector('.gg-chat-word-popup-count').textContent = sara_1179
			if (sara_1179 > 0) return setTimeout(maarten_8056, 200)
			if (eli_5921) {
				stefan_2312.querySelector('.gg-chat-word-popup-count').textContent = '0'
				if (bas_7792) bas_7792.disabled = false
				if (milo_5881) milo_5881.disabled = !wout_1093 || sofia_7345
				return
			}
			stefan_2312.remove()
			if (bas_7792) {
				bas_7792.disabled = false
				bas_7792.focus()
			}
			if (milo_5881) milo_5881.disabled = !wout_1093 || sofia_7345
		}
		maarten_8056()
	}
	async function jasmine_6737() {
		if (!kevin_5131 || !wout_1093 || luna_9638 || sofia_7345 || Date.now() < maarten_8833) return
		const aaron_6146 = document.getElementById('koen_3165')
		const kevin_1445 = aaron_6146.value.trim()
		if (!kevin_1445) return
		const lucas_4383 = finn_4539
		const jelle_4630 = kevin_1445.startsWith('/') || kevin_1445.startsWith('!') ? kevin_1445[0] : ''
		if (jelle_4630 && thomas_9954) {
			const zara_3534 = kevin_1445.slice(1).split(/\s+/)
			const dylan_3785 = (zara_3534[0] || '').toLowerCase()
			const zara_8622 = zara_3534.slice(1).join(' ')
			if (dylan_3785 === 'help') {
				roos_5999(jelle_4630)
				bram_7800('gg-chat-status', 'Commando-overzicht geopend.')
				aaron_6146.value = ''
				return
			}
			luna_9638 = true
			document.getElementById('rick_7201').disabled = true
			bram_7800('gg-chat-status', `Commando ${jelle_4630}${dylan_3785} wordt uitgevoerd…`)
			try {
				const emma_8871 = await eli_5309('bot-command', {
					room: lucas_4383,
					command: dylan_3785,
					args: zara_8622
				})
				aaron_6146.value = ''
				bram_7800('gg-chat-status', emma_8871?.message || `Commando ${jelle_4630}${dylan_3785} uitgevoerd.`)
				const victor_7034 = await eli_5309('list', {
					room: lucas_4383
				})
				if (lucas_4383 === finn_4539) ines_6553(victor_7034)
			} catch (niels_5506) {
				bram_7800('gg-chat-status', niels_5506.message, true)
			} finally {
				luna_9638 = false
				document.getElementById('rick_7201').disabled = !wout_1093 || sofia_7345
				aaron_6146.focus()
			}
			return
		}
		luna_9638 = true
		document.getElementById('rick_7201').disabled = true
		const stijn_4779 = aaron_6146.value
		const olivia_2821 = `pending-${Date.now()}`
		aaron_6146.value = ''
		ines_6553([
			...nina_6118,
			{
				id: olivia_2821,
				room: lucas_4383,
				nickname: alex_1622,
				content: kevin_1445,
				created_at: new Date().toISOString(),
				user_id: sara_2197,
				pending_local: true
			}
		])
		try {
			await eli_5309('send', {
				nickname: alex_1622,
				room: lucas_4383,
				content: kevin_1445,
				replyToMessageId: jasmine_8202?.id || null
			})
			leon_8720(null)
			const lisa_5416 = await eli_5309('list', {
				room: lucas_4383
			})
			if (lucas_4383 === finn_4539) {
				ines_6553(lisa_5416)
				bram_7800('gg-chat-status', `Verbonden met ${tessa_4530(lucas_4383)}.`)
			}
		} catch (pieter_4041) {
			if (!aaron_6146.value) aaron_6146.value = stijn_4779
			if (lucas_4383 === finn_4539) ines_6553(nina_6118.filter(fleur_8738 => fleur_8738.id !== olivia_2821))
			if (lucas_4383 === finn_4539) {
				const tim_2579 = pieter_4041.message.startsWith('Bericht geblokkeerd:')
				if (!tim_2579) wout_1093 = false
				const luna_5326 = (/\|woord=(.*)$/.exec(pieter_4041.message) || [])[1] || ''
				bram_7800('gg-chat-status', pieter_4041.message.replace(/\|woord=.*$/, ''), true)
				if (tim_2579) jules_8411(luna_5326.trim(), kevin_1445, lucas_4383)
			}
		} finally {
			luna_9638 = false
			document.getElementById('rick_7201').disabled = !wout_1093 || sofia_7345 || Date.now() < maarten_8833
			if (Date.now() >= maarten_8833) aaron_6146.focus()
		}
	}
	async function eli_8112() {
		const ines_8062 = document.getElementById('stefan_7793')
		if (!ines_8062 || !jules_9323) return
		try {
			const eli_1454 = await eli_5309('bans', {
				room: vera_3068
			})
			ines_8062.replaceChildren()
			bram_7800('gg-chat-bans-status', '')
			if (!Array.isArray(eli_1454) || !eli_1454.length) {
				ines_8062.textContent = 'Geen gebande accounts.'
				return
			}
			eli_1454.forEach(max_2563 => {
				const aaron_3345 = document.createElement('div')
				aaron_3345.className = 'gg-chat-admin-row'
				const yannick_1169 = document.createElement('span')
				yannick_1169.textContent = max_2563.nickname
				const yvonne_7068 = document.createElement('button')
				yvonne_7068.className = 'gg-chat-mod'
				yvonne_7068.type = 'button'
				yvonne_7068.textContent = 'Unban'
				yvonne_7068.addEventListener('click', () => lars_8352('unban', max_2563))
				aaron_3345.append(yannick_1169, yvonne_7068)
				ines_8062.appendChild(aaron_3345)
			})
		} catch (maya_2572) {
			bram_7800('gg-chat-bans-status', maya_2572.message, true)
		}
	}
	async function pieter_4653() {
		if (!lars_6789 && !victor_3425 && !sara_1752 && !jules_3492 && !eva_6281 && !laura_5136) return
		if (!lars_6789 && !victor_3425 && (sara_1752 || jules_3492)) {
			await laura_7584()
			return
		}
		document.getElementById('mila_2950').hidden = true
		document.getElementById('eli_8800').hidden = true
		document.getElementById('casper_6383').hidden = true
		document.getElementById('sam_2317').hidden = true
		document.getElementById('sam_1096').hidden = false
		document.getElementById('sara_1682').hidden = !lars_6789
		document.getElementById('willem_9408').hidden = !sara_1752 && !jules_3492
		document.getElementById('isa_3955').hidden = !lars_6789
		document.getElementById('ines_6770').hidden = !eva_6281
		document.getElementById('lucas_2112').hidden = !laura_5136
		document.getElementById('ines_9092').hidden = !lars_6789
		document.getElementById('milo_5620').value = rick_8732
		document.getElementById('lisa_8356').textContent = victor_3425 ? 'Beheer chatnamen en naamrechten voor gebruikers.' : 'Beheer chatinstellingen.'
		document.getElementById('dylan_5765').hidden = !victor_3425
		document.getElementById('laura_8501').hidden = !victor_3425
		document.getElementById('seppe_3441').hidden = !victor_3425
		if (lars_6789) await ben_9867()
		if (victor_3425) await nina_9942()
		if (laura_5136) anouk_1639()
	}
	async function ben_9867() {
		const sam_2721 = document.getElementById('laura_2148')
		const hans_9744 = document.getElementById('lotte_4137')
		if (!lars_6789 || !sam_2721 || !hans_9744) return
		sam_2721.textContent = 'Botprofielen laden…'
		hans_9744.replaceChildren()
		try {
			const vera_6373 = await eli_5309('owner-bot-profiles')
			if (!Array.isArray(vera_6373)) throw new Error('De server gaf geen geldige botprofielen terug.')
			for (const amber_4593 of vera_6373) {
				const lucas_6676 = document.createElement('form')
				lucas_6676.className = 'gg-chat-bot-profile'
				lucas_6676.dataset.botKey = amber_4593.bot_key
				const sofia_3737 = document.createElement('strong')
				sofia_3737.className = 'gg-chat-bot-profile-title'
				sofia_3737.textContent = amber_4593.bot_key === 'counting' ? 'Counting Bot' : 'Systeembot'
				const seppe_3426 = document.createElement('div')
				seppe_3426.className = 'gg-chat-bot-profile-preview'
				if (amber_4593.avatar_url) {
					const seppe_9358 = document.createElement('img')
					seppe_9358.src = amber_4593.avatar_url
					seppe_9358.alt = ''
					seppe_9358.addEventListener('error', () => seppe_9358.remove(), {
						once: true
					})
					seppe_3426.appendChild(seppe_9358)
				} else {
					seppe_3426.textContent = 'Geen profielfoto ingesteld.'
				}
				const jelle_5563 = document.createElement('div')
				jelle_5563.className = 'gg-chat-bot-profile-fields'
				const ines_1259 = document.createElement('label')
				ines_1259.textContent = 'Chatnaam'
				const bas_7756 = document.createElement('input')
				bas_7756.name = 'nickname'
				bas_7756.type = 'text'
				bas_7756.maxLength = 24
				bas_7756.required = true
				bas_7756.value = amber_4593.nickname
				ines_1259.appendChild(bas_7756)
				const vera_9804 = document.createElement('label')
				vera_9804.textContent = 'Profielfoto (PNG/JPG/GIF/WebP, max. 2 MB)'
				const yvonne_1780 = document.createElement('input')
				yvonne_1780.name = 'avatar'
				yvonne_1780.type = 'file'
				yvonne_1780.accept = 'image/png,image/jpeg,image/gif,image/webp'
				vera_9804.appendChild(yvonne_1780)
				const daan_9378 = document.createElement('label')
				daan_9378.textContent = 'Banner (PNG/JPG/GIF/WebP, max. 4 MB)'
				const victor_5523 = document.createElement('input')
				victor_5523.name = 'banner'
				victor_5523.type = 'file'
				victor_5523.accept = 'image/png,image/jpeg,image/gif,image/webp'
				daan_9378.appendChild(victor_5523)
				jelle_5563.append(ines_1259, vera_9804, daan_9378)
				const sofia_8273 = document.createElement('div')
				sofia_8273.className = 'gg-chat-bot-profile-banner-preview'
				if (amber_4593.banner_url) {
					const emma_8317 = document.createElement('img')
					emma_8317.src = amber_4593.banner_url
					emma_8317.alt = 'Huidige botbanner'
					emma_8317.addEventListener('error', () => emma_8317.remove(), {
						once: true
					})
					sofia_8273.appendChild(emma_8317)
				}
				const yannick_8343 = document.createElement('div')
				yannick_8343.className = 'gg-chat-bot-profile-clear'
				if (amber_4593.avatar_path) {
					const pieter_7609 = document.createElement('label')
					const ward_9181 = document.createElement('input')
					ward_9181.name = 'clearAvatar'
					ward_9181.type = 'checkbox'
					pieter_7609.append(ward_9181, document.createTextNode('Profielfoto verwijderen'))
					yannick_8343.appendChild(pieter_7609)
				}
				if (amber_4593.banner_path) {
					const roos_4493 = document.createElement('label')
					const vera_5657 = document.createElement('input')
					vera_5657.name = 'clearBanner'
					vera_5657.type = 'checkbox'
					roos_4493.append(vera_5657, document.createTextNode('Banner verwijderen'))
					yannick_8343.appendChild(roos_4493)
				}
				const thomas_1544 = document.createElement('button')
				thomas_1544.className = 'gg-chat-button'
				thomas_1544.type = 'submit'
				thomas_1544.textContent = 'Botprofiel opslaan'
				lucas_6676.append(sofia_3737, seppe_3426, jelle_5563, sofia_8273, yannick_8343, thomas_1544)
				hans_9744.appendChild(lucas_6676)
			}
			sam_2721.textContent = vera_6373.length ? 'Pas de naam, profielfoto en banner van elke bot aan.' : 'Geen botprofielen gevonden.'
		} catch (aaron_1496) {
			sam_2721.textContent = `Botprofielen laden mislukt: ${aaron_1496.message}`
		}
	}
	async function jelle_4968(jasmine_4103) {
		if (!lars_6789 || !jasmine_4103.target.matches('.gg-chat-bot-profile')) return
		jasmine_4103.preventDefault()
		const yannick_9286 = jasmine_4103.target
		const maya_5194 = document.getElementById('laura_2148')
		const robin_8984 = yannick_9286.querySelector('[type=submit]')
		const ruben_2618 = async (dylan_4511, casper_5347, lucas_7326) => {
			const lars_8158 = dylan_4511.files?.[0]
			if (!lars_8158) return null
			if (!['image/png', 'image/jpeg', 'image/gif', 'image/webp'].includes(lars_8158.type)) {
				throw new Error(`Kies een PNG-, JPG-, GIF- of WebP-afbeelding voor de ${lucas_7326}.`)
			}
			if (lars_8158.size > casper_5347) {
				throw new Error(`De ${lucas_7326} is te groot (maximaal ${Math.floor(casper_5347 / 1048576)} MB).`)
			}
			const jules_9828 = await new Promise((milo_3909, lucas_3486) => {
				const niels_8557 = new FileReader()
				niels_8557.onload = () =>
					typeof niels_8557.result === 'string'
						? milo_3909(niels_8557.result.split(',')[1])
						: lucas_3486(new Error('De afbeelding kon niet worden gelezen.'))
				niels_8557.onerror = () => lucas_3486(new Error('De afbeelding kon niet worden gelezen.'))
				niels_8557.readAsDataURL(lars_8158)
			})
			return {
				mimeType: lars_8158.type,
				dataBase64: jules_9828
			}
		}
		robin_8984.disabled = true
		maya_5194.textContent = 'Botprofiel opslaan…'
		try {
			const zoe_6239 = await eli_5309('owner-save-bot-profile', {
				botKey: yannick_9286.dataset.botKey,
				nickname: yannick_9286.elements.nickname.value.trim(),
				avatar: await ruben_2618(yannick_9286.elements.avatar, 2097152, 'profielfoto'),
				banner: await ruben_2618(yannick_9286.elements.banner, 4194304, 'banner'),
				clearAvatar: Boolean(yannick_9286.elements.clearAvatar?.checked),
				clearBanner: Boolean(yannick_9286.elements.clearBanner?.checked)
			})
			await ben_9867()
			if (kevin_5131) await jelle_6561()
			await quinn_8574()
			maya_5194.textContent = zoe_6239?.cleanup_warning || 'Botprofiel opgeslagen.'
		} catch (fleur_6356) {
			maya_5194.textContent = `Botprofiel opslaan mislukt: ${fleur_6356.message}`
		} finally {
			robin_8984.disabled = false
		}
	}
	async function olivia_7290() {
		if (!eva_6281) return
		const luna_8727 = document.getElementById('milo_5620')
		const seppe_6263 = document.getElementById('seppe_6951')
		const ines_1270 = document.getElementById('luna_3500')
		const thomas_3180 = luna_8727.value.trim()
		if (!thomas_3180 || thomas_3180.length > 5000) {
			ines_1270.textContent = 'De regels moeten 1 tot 5000 tekens lang zijn.'
			return
		}
		seppe_6263.disabled = true
		ines_1270.textContent = 'Regels opslaan…'
		try {
			rick_8732 = await eli_5309('save-chat-rules', {
				rules: thomas_3180
			})
			luna_8727.value = rick_8732
			ines_1270.textContent = 'Chatregels opgeslagen.'
		} catch (bram_9438) {
			ines_1270.textContent = `Chatregels opslaan mislukt: ${bram_9438.message}`
		} finally {
			seppe_6263.disabled = false
		}
	}
	function yannick_6670() {
		document.getElementById('sam_1096').hidden = true
		document.getElementById('eli_8800').hidden = true
		document.getElementById('casper_6383').hidden = true
		document.getElementById('sam_2317').hidden = true
		document.getElementById('mila_2950').hidden = false
	}
	async function sam_3502() {
		if (!bram_3331) return
		document.querySelector(`#${roos_3761} .gg-chat-title`).textContent = 'Yalsify · Gebruikers dempen'
		document.getElementById('mila_2950').hidden = true
		document.getElementById('sam_1096').hidden = true
		document.getElementById('sam_2317').hidden = true
		document.getElementById('eli_8800').hidden = false
		await zoe_9973()
	}
	function aaron_7616() {
		document.getElementById('eli_8800').hidden = true
		if (document.getElementById(roos_3761)?.dataset.view === 'owner-mutes') {
			document.getElementById('mila_2950').hidden = false
			document.querySelector(`#${roos_3761} .gg-chat-title`).textContent = 'Yalsify-chat'
		} else {
			document.getElementById('sam_1096').hidden = false
			document.querySelector(`#${roos_3761} .gg-chat-title`).textContent = 'Yalsify · Chatbeheer'
		}
	}
	async function laura_7584() {
		if (!lars_6789 && !sara_1752 && !jules_3492) return
		document.getElementById('mila_2950').hidden = true
		document.getElementById('sam_1096').hidden = true
		document.getElementById('sam_2317').hidden = false
		document.getElementById('laura_2910').textContent = lars_6789 ? 'Terug naar gebruikers' : 'Terug naar chat'
		document.getElementById('willem_9408').hidden = !sara_1752 && !jules_3492
		finn_9978()
		if (lars_6789) await lucas_3580()
		await amber_8810()
	}
	function yvonne_6461() {
		document.getElementById('sam_2317').hidden = true
		if (lars_6789) document.getElementById('sam_1096').hidden = false
		else document.getElementById('mila_2950').hidden = false
	}
	function ines_8016() {
		const wout_2572 = document.getElementById('zoe_6588')
		wout_2572.reset()
		document.getElementById('max_1286').value = ''
		document.getElementById('stefan_8852').value = '#ff520e'
		document.getElementById('vera_5737').value = '#ec4899'
		document.getElementById('vera_6476').value = 'solid'
		document.getElementById('noah_6323').value = ''
		finn_9978()
	}
	async function ines_5406() {
		const sam_9953 = document.getElementById('bas_4242')
		if (!sam_9953) return
		let jasmine_6322 = document.getElementById('hans_3781')
		if (!jasmine_6322) {
			jasmine_6322 = document.createElement('div')
			jasmine_6322.id = 'hans_3781'
			sam_9953.after(jasmine_6322)
		}
		jasmine_6322.hidden = !lars_6789
		jasmine_6322.replaceChildren()
		if (!lars_6789) return
		let eli_9325
		try {
			eli_9325 = await eli_5309('owner-staff-badges')
		} catch (vera_8932) {
			const lars_8120 = document.createElement('div')
			lars_8120.className = 'gg-chat-owner-status'
			lars_8120.textContent = `Admin- en Mod-badge laden mislukt: ${vera_8932.message}`
			jasmine_6322.appendChild(lars_8120)
			return
		}
		;[
			['admin', 'Admin-badge', 'ADMIN', '#344256'],
			['moderator', 'Mod-badge', 'MOD', '#267454']
		].forEach(([daan_5606, sam_1639, jasmine_6998, finn_8944]) => {
			const luna_6943 = eli_9325?.[daan_5606] || {}
			const xander_8846 = document.createElement('form')
			xander_8846.className = 'gg-chat-role-editor'
			const ruben_8821 = document.createElement('strong')
			ruben_8821.textContent = sam_1639
			const victor_1914 = document.createElement('div')
			victor_1914.className = 'gg-chat-role-editor-fields'
			const anouk_4167 = document.createElement('input')
			anouk_4167.type = 'text'
			anouk_4167.maxLength = 16
			anouk_4167.required = true
			anouk_4167.placeholder = jasmine_6998
			anouk_4167.value = luna_6943.badge_label || jasmine_6998
			anouk_4167.setAttribute('aria-label', `${sam_1639}tekst`)
			const kevin_3109 = document.createElement('input')
			kevin_3109.type = 'color'
			kevin_3109.value = luna_6943.badge_color || finn_8944
			kevin_3109.setAttribute('aria-label', `${sam_1639}kleur`)
			const alex_3240 = document.createElement('input')
			alex_3240.type = 'color'
			alex_3240.value = luna_6943.badge_color_2 || finn_8944
			alex_3240.setAttribute('aria-label', `Tweede ${sam_1639.toLowerCase()}kleur`)
			const willem_8781 = document.createElement('select')
			willem_8781.setAttribute('aria-label', `${sam_1639}effect`)
			;[
				['solid', 'Effen'],
				['gradient', 'Naamverloop'],
				['rainbow', 'Regenboognaam']
			].forEach(([anouk_7239, casper_5743]) => {
				const tim_9701 = document.createElement('option')
				tim_9701.value = anouk_7239
				tim_9701.textContent = casper_5743
				willem_8781.appendChild(tim_9701)
			})
			willem_8781.value = luna_6943.badge_effect || 'solid'
			victor_1914.append(anouk_4167, kevin_3109, alex_3240, willem_8781)
			const yara_4473 = document.createElement('div')
			yara_4473.className = 'gg-chat-owner-status'
			yara_4473.setAttribute('role', 'status')
			yara_4473.setAttribute('aria-live', 'polite')
			const alex_8395 = document.createElement('div')
			alex_8395.className = 'gg-chat-custom-role-actions'
			const wout_9530 = document.createElement('button')
			wout_9530.className = 'gg-chat-button'
			wout_9530.type = 'submit'
			wout_9530.textContent = `${sam_1639} opslaan`
			alex_8395.appendChild(wout_9530)
			xander_8846.append(ruben_8821, victor_1914, yara_4473, alex_8395)
			xander_8846.addEventListener('submit', async eli_9025 => {
				eli_9025.preventDefault()
				wout_9530.disabled = true
				yara_4473.textContent = `${sam_1639} opslaan…`
				try {
					await eli_5309('owner-save-staff-badge', {
						role: daan_5606,
						badgeLabel: anouk_4167.value.trim(),
						badgeColor: kevin_3109.value,
						badgeColor2: alex_3240.value,
						badgeEffect: willem_8781.value
					})
					yara_4473.textContent = `${sam_1639} opgeslagen.`
					if (kevin_5131) await jelle_6561()
				} catch (ward_7953) {
					yara_4473.textContent = `Opslaan mislukt: ${ward_7953.message}`
				} finally {
					wout_9530.disabled = false
				}
			})
			jasmine_6322.appendChild(xander_8846)
		})
	}
	async function lucas_3580() {
		const seppe_6772 = document.getElementById('bas_4242')
		const lisa_6598 = document.getElementById('lars_3706')
		seppe_6772.hidden = !lars_6789
		if (!lars_6789) return
		lisa_6598.textContent = 'Owner-badge laden…'
		try {
			const mila_8229 = await eli_5309('owner-role-badge')
			document.getElementById('ines_6942').value = mila_8229.badge_label || 'OWNER'
			document.getElementById('kevin_9968').value = mila_8229.badge_color || '#9a651c'
			document.getElementById('eva_1669').value = mila_8229.badge_color_2 || '#ec4899'
			document.getElementById('hans_3052').value = mila_8229.badge_effect || 'solid'
			document.getElementById('sara_8919').value = mila_8229.badge_emoji || ''
			finn_9978()
			lisa_6598.textContent = ''
		} catch (lisa_8925) {
			lisa_6598.textContent = `Owner-badge laden mislukt: ${lisa_8925.message}`
		}
	}
	async function wout_9535(luna_4752) {
		luna_4752.preventDefault()
		if (!lars_6789) return
		const noah_9481 = document.getElementById('stijn_7664')
		const bas_6363 = document.getElementById('lars_3706')
		const maarten_9099 = {
			badgeLabel: document.getElementById('ines_6942').value.trim(),
			badgeEmoji: document.getElementById('sara_8919').value,
			badgeColor: document.getElementById('kevin_9968').value,
			badgeColor2: document.getElementById('eva_1669').value,
			badgeEffect: document.getElementById('hans_3052').value
		}
		if (!maarten_9099.badgeLabel) {
			bas_6363.textContent = 'Vul een badgetekst in.'
			return
		}
		noah_9481.disabled = true
		bas_6363.textContent = 'Owner-badge opslaan…'
		try {
			await eli_5309('owner-save-role-badge', maarten_9099)
			bas_6363.textContent = 'Owner-badge opgeslagen.'
			if (kevin_5131) await jelle_6561()
		} catch (yara_5491) {
			bas_6363.textContent = `Owner-badge opslaan mislukt: ${yara_5491.message}`
		} finally {
			noah_9481.disabled = false
		}
	}
	async function sofia_8840(kevin_3234) {
		kevin_3234.preventDefault()
		if (!lars_6789) return
		const seppe_7716 = document.getElementById('xander_9626')
		const daan_7137 = document.getElementById('sara_9341')
		const noah_3897 = document.getElementById('yvonne_9366').value.trim()
		const leon_3998 = document.getElementById('katie_4167').value.trim()
		if (!noah_3897 || !leon_3998) {
			seppe_7716.textContent = 'Vul een rolnaam en badgetekst in.'
			return
		}
		const victor_8230 = Object.fromEntries(
			[...document.querySelectorAll('#zoe_6588 input[name="permission"]')].map(amber_6836 => [amber_6836.value, amber_6836.checked])
		)
		victor_8230.badge_emoji = document.getElementById('noah_6323').value.trim()
		victor_8230.badge_effect = document.getElementById('vera_6476').value
		victor_8230.badge_color_2 = document.getElementById('vera_5737').value
		const ben_3900 = document.getElementById('max_1286').value || null
		daan_7137.disabled = true
		seppe_7716.textContent = 'Rol opslaan…'
		try {
			await eli_5309('owner-save-custom-role', {
				roleId: ben_3900,
				name: noah_3897,
				badgeLabel: leon_3998,
				badgeColor: document.getElementById('stefan_8852').value,
				permissions: victor_8230
			})
			ines_8016()
			await amber_8810()
			seppe_7716.textContent = 'Rol opgeslagen.'
		} catch (katie_4537) {
			seppe_7716.textContent = `Rol opslaan mislukt: ${katie_4537.message}`
		} finally {
			daan_7137.disabled = false
		}
	}
	let stefan_2063 = []
	function leon_2921() {
		const milo_9838 = document.getElementById('noah_3598')
		const fleur_7397 = document.getElementById('xander_9626')
		const alex_4376 = document.getElementById('eva_6599')
		if (!milo_9838 || !alex_4376) return
		alex_4376.replaceChildren()
		let eli_2126 = null
		stefan_2063.forEach(lotte_7846 => {
			const laura_5215 = document.createElement('li')
			laura_5215.draggable = true
			laura_5215.dataset.roleId = lotte_7846.role_id
			const eva_5621 = document.createElement('span')
			eva_5621.className = 'grip'
			eva_5621.textContent = '⋮⋮'
			const jelle_5376 = document.createElement('span')
			jelle_5376.className = 'gg-chat-role-preview'
			katie_7744(jelle_5376, lotte_7846)
			const maarten_6544 = document.createElement('strong')
			maarten_6544.textContent = lotte_7846.name
			const lucas_8079 = document.createElement('span')
			lucas_8079.className = 'pos'
			laura_5215.append(eva_5621, jelle_5376, maarten_6544, lucas_8079)
			laura_5215.addEventListener('dragstart', kevin_6218 => {
				eli_2126 = laura_5215
				laura_5215.classList.add('dragging')
				kevin_6218.dataTransfer.effectAllowed = 'move'
				try {
					kevin_6218.dataTransfer.setData('text/plain', lotte_7846.role_id)
				} catch (laura_7375) {}
			})
			laura_5215.addEventListener('dragend', () => {
				laura_5215.classList.remove('dragging')
				alex_4376.querySelectorAll('.over').forEach(tim_7375 => tim_7375.classList.remove('over'))
			})
			laura_5215.addEventListener('dragover', finn_9207 => {
				finn_9207.preventDefault()
				if (eli_2126 && eli_2126 !== laura_5215) laura_5215.classList.add('over')
			})
			laura_5215.addEventListener('dragleave', () => laura_5215.classList.remove('over'))
			laura_5215.addEventListener('drop', async niels_8279 => {
				niels_8279.preventDefault()
				laura_5215.classList.remove('over')
				if (!eli_2126 || eli_2126 === laura_5215) return
				const sam_1957 = [...alex_4376.children]
				if (sam_1957.indexOf(eli_2126) < sam_1957.indexOf(laura_5215)) laura_5215.after(eli_2126)
				else laura_5215.before(eli_2126)
				tessa_1082()
				const fleur_5544 = [...alex_4376.children].map(dylan_6527 => dylan_6527.dataset.roleId)
				try {
					await eli_5309('owner-set-role-order', {
						roleIds: fleur_5544
					})
					fleur_7397.textContent = 'Rollenvolgorde opgeslagen.'
					await amber_8810(true)
					if (kevin_5131) await jelle_6561()
				} catch (lucas_2345) {
					fleur_7397.textContent = `Volgorde opslaan mislukt: ${lucas_2345.message}`
				}
			})
			alex_4376.appendChild(laura_5215)
		})
		function tessa_1082() {
			;[...alex_4376.children].forEach((mila_7501, aaron_5743) => {
				mila_7501.querySelector('.pos').textContent = `#${aaron_5743 + 1}`
			})
		}
		tessa_1082()
	}
	async function amber_8810(victor_7381 = false) {
		if (!lars_6789 && !sara_1752 && !jules_3492) return
		const daan_8787 = document.getElementById('xander_9626')
		const vera_4024 = document.getElementById('tessa_6285')
		document.getElementById('zoe_6588').hidden = !lars_6789
		document.getElementById('bas_4242').hidden = !lars_6789
		vera_4024.replaceChildren()
		daan_8787.textContent = 'Rollen laden…'
		try {
			const thomas_2072 = await eli_5309('owner-custom-roles')
			if (!Array.isArray(thomas_2072)) throw new Error('De server gaf een ongeldige rollenlijst terug.')
			const milo_6226 = sara_1752 ? await eli_5309('owner-role-users') : []
			if (!Array.isArray(milo_6226)) throw new Error('De server gaf een ongeldige gebruikerslijst terug.')
			stefan_2063 = thomas_2072
			const robin_6814 = document.getElementById('roos_3421')
			const sofia_9685 = document.getElementById('noah_3598')
			if (robin_6814) robin_6814.hidden = !lars_6789
			if (sofia_9685) {
				if (!victor_7381) sofia_9685.hidden = true
				if (!sofia_9685.hidden) leon_2921()
			}
			if (jules_3492) sara_4800(thomas_2072)
			if (!thomas_2072.length) {
				daan_8787.textContent = lars_6789 ? 'Er zijn nog geen eigen rollen. Maak hierboven een rol aan.' : 'Er zijn nog geen eigen rollen om toe te wijzen.'
				return
			}
			daan_8787.textContent = ''
			thomas_2072.forEach(bram_2595 => {
				const stefan_4908 = document.createElement('article')
				stefan_4908.className = 'gg-chat-custom-role'
				const jasmine_6789 = document.createElement('div')
				jasmine_6789.className = 'gg-chat-custom-role-head'
				const katie_6374 = document.createElement('span')
				katie_6374.className = 'gg-chat-role-preview'
				katie_7744(katie_6374, bram_2595)
				const lisa_8360 = document.createElement('strong')
				lisa_8360.textContent = bram_2595.name
				jasmine_6789.append(katie_6374, lisa_8360)
				const zoe_9792 = new Set(Array.isArray(bram_2595.user_ids) ? bram_2595.user_ids : [])
				const willem_7342 = document.createElement('select')
				willem_7342.className = 'gg-chat-role-users'
				willem_7342.multiple = true
				willem_7342.hidden =
					!sara_1752 ||
					['admin', 'moderator'].includes(
						String(bram_2595.name || '')
							.trim()
							.toLowerCase()
					)
				willem_7342.setAttribute('aria-label', `Gebruikers met de rol ${bram_2595.name}`)
				milo_6226.forEach(robin_9173 => {
					const maarten_8827 = document.createElement('option')
					maarten_8827.value = robin_9173.user_id
					maarten_8827.textContent = robin_9173.email || robin_9173.nickname || 'Account'
					maarten_8827.selected = zoe_9792.has(robin_9173.user_id)
					willem_7342.appendChild(maarten_8827)
				})
				willem_7342.addEventListener('change', async () => {
					willem_7342.disabled = true
					try {
						await eli_5309('owner-set-custom-role-users', {
							roleId: bram_2595.role_id,
							userIds: [...willem_7342.selectedOptions].map(leon_1438 => leon_1438.value)
						})
						daan_8787.textContent = `Toewijzing van ${bram_2595.name} opgeslagen.`
						if (kevin_5131) await jelle_6561()
					} catch (emma_6264) {
						daan_8787.textContent = `Toewijzen mislukt: ${emma_6264.message}`
						await amber_8810()
					} finally {
						willem_7342.disabled = false
					}
				})
				const sara_2280 = document.createElement('div')
				sara_2280.className = 'gg-chat-custom-role-actions'
				const olivia_5534 = document.createElement('button')
				olivia_5534.type = 'button'
				olivia_5534.className = 'gg-chat-mod'
				olivia_5534.textContent = 'Bewerken'
				const katie_9971 = String(bram_2595.name || '')
					.trim()
					.toLowerCase()
				const tessa_7424 = ['member', 'admin', 'moderator'].includes(katie_9971)
				const willem_2327 = katie_9971 === 'admin' || katie_9971 === 'moderator'
				olivia_5534.hidden = !lars_6789
				olivia_5534.addEventListener('click', () => {
					document.getElementById('max_1286').value = bram_2595.role_id
					document.getElementById('yvonne_9366').value = bram_2595.name
					document.getElementById('katie_4167').value = bram_2595.badge_label
					document.getElementById('stefan_8852').value = bram_2595.badge_color
					document.getElementById('noah_6323').value = bram_2595.permissions?.badge_emoji || ''
					document.getElementById('vera_6476').value = ['solid', 'gradient', 'rainbow'].includes(bram_2595.permissions?.badge_effect)
						? bram_2595.permissions.badge_effect
						: 'solid'
					document.getElementById('vera_5737').value = /^#[0-9a-f]{6}$/i.test(bram_2595.permissions?.badge_color_2 || '')
						? bram_2595.permissions.badge_color_2
						: '#ec4899'
					document.querySelectorAll('#zoe_6588 input[name="permission"]').forEach(aaron_3051 => {
						aaron_3051.checked = bram_2595.permissions?.[aaron_3051.value] === true
					})
					document.getElementById('yvonne_9366').focus()
				})
				const alex_6414 = document.createElement('button')
				alex_6414.type = 'button'
				alex_6414.className = 'gg-chat-mod'
				alex_6414.textContent = 'Verwijderen'
				alex_6414.hidden = !lars_6789 || tessa_7424
				alex_6414.addEventListener('click', async () => {
					if (!confirm(`De rol ‘${bram_2595.name}’ en alle toewijzingen verwijderen?`)) return
					try {
						const ines_3786 = finn_4539
						await eli_5309('owner-delete-custom-role', {
							roleId: bram_2595.role_id
						})
						daan_8787.textContent = `Rol ${bram_2595.name} verwijderd.`
						await amber_8810()
						const olivia_1692 = await eli_5309('status')
						katie_6807(olivia_1692)
						if (kevin_5131 && ines_3786 !== finn_4539) await stefan_8599()
					} catch (rick_1597) {
						daan_8787.textContent = `Rol verwijderen mislukt: ${rick_1597.message}`
					}
				})
				sara_2280.append(olivia_5534, alex_6414)
				if (tessa_7424) {
					const vera_7838 = document.createElement('span')
					vera_7838.className = 'gg-chat-owner-status'
					vera_7838.textContent = willem_2327
						? 'Vaste rol: volgt automatisch wie admin of moderator is. Alleen de owner kan hem aanpassen.'
						: 'Vaste rol voor iedereen. Alleen de owner kan hem aanpassen, niemand kan hem verwijderen.'
					sara_2280.append(vera_7838)
				}
				stefan_4908.append(jasmine_6789, willem_7342, sara_2280)
				vera_4024.appendChild(stefan_4908)
			})
		} catch (eva_8473) {
			daan_8787.textContent = `Rollen laden mislukt: ${eva_8473.message}`
		}
	}
	async function nina_9942() {
		if (!lars_6789 && !victor_3425) return
		const hans_3966 = document.getElementById('seppe_3441')
		const casper_5876 = document.getElementById('ben_8793')
		hans_3966.replaceChildren()
		casper_5876.textContent = 'Accounts laden…'
		try {
			const [yannick_4569, seppe_5066] = lars_6789
				? await Promise.all([eli_5309('owner-users'), eli_5309('owner-custom-roles')])
				: [await eli_5309('owner-users'), []]
			quinn_9939 = yannick_4569
			lisa_1026(yannick_4569)
			casper_5876.textContent = lars_6789
				? "Wijzig chatnamen, statussen, bio's, naamrechten en rollen van gebruikers."
				: 'Wijzig chatnamen en bepaal of gebruikers die zelf mogen aanpassen.'
			yannick_4569.forEach(emma_5673 => {
				const sara_1760 = document.createElement('div')
				sara_1760.className = 'gg-chat-owner-row'
				sara_1760.dataset.search = `${emma_5673.email || ''} ${emma_5673.nickname || ''}`.toLocaleLowerCase()
				const koen_5986 = document.createElement('div')
				koen_5986.className = 'gg-chat-owner-account'
				koen_5986.textContent = emma_5673.email || 'Onbekend e-mailadres'
				const laura_1460 = document.createElement('small')
				const maarten_9863 = () => {
					laura_1460.textContent = `${emma_5673.nickname === '—' ? 'Geen chatnaam' : emma_5673.nickname || 'Geen chatnaam'}${emma_5673.is_banned ? ' · Geblokkeerd' : ''}${emma_5673.can_change_name === false ? ' · Naam wijzigen geblokkeerd' : ''}${emma_5673.can_set_status === false ? ' · Status wijzigen geblokkeerd' : ''}${emma_5673.can_set_avatar === false ? ' · Profielfoto instellen geblokkeerd' : ''}`
				}
				maarten_9863()
				koen_5986.appendChild(laura_1460)
				const roos_5368 = document.createElement('select')
				roos_5368.setAttribute('aria-label', `Rol voor ${emma_5673.email || 'account'}`)
				;[
					['member', 'Lid'],
					['moderator', 'Moderator'],
					['admin', 'Admin'],
					['owner', 'Owner']
				].forEach(([eli_1387, amber_8210]) => {
					const finn_6835 = document.createElement('option')
					finn_6835.value = eli_1387
					finn_6835.textContent = amber_8210
					if (eli_1387 === 'owner') finn_6835.disabled = true
					roos_5368.appendChild(finn_6835)
				})
				roos_5368.value = emma_5673.role
				const stijn_5790 = emma_5673.role === 'owner' || emma_5673.user_id === sara_2197
				const ruben_6015 = lars_6789 && (emma_5673.user_id === sara_2197 || emma_5673.role !== 'owner')
				roos_5368.disabled = stijn_5790
				roos_5368.hidden = !lars_6789
				const leon_4195 = document.createElement('button')
				leon_4195.className = 'gg-chat-mod'
				leon_4195.type = 'button'
				leon_4195.textContent = 'Opslaan'
				leon_4195.disabled = stijn_5790
				leon_4195.hidden = !lars_6789
				leon_4195.addEventListener('click', async () => {
					roos_5368.disabled = true
					leon_4195.disabled = true
					casper_5876.textContent = `Rol bijwerken voor ${emma_5673.email || 'account'}…`
					try {
						await eli_5309('owner-set-role', {
							userId: emma_5673.user_id,
							role: roos_5368.value
						})
						casper_5876.textContent = `Rol bijgewerkt voor ${emma_5673.email || 'account'}.`
						emma_5673.role = roos_5368.value
						sam_3119.className = `gg-chat-owner-pill gg-chat-owner-pill--${emma_5673.role}`
						sam_3119.textContent = bram_7333[emma_5673.role] || 'Lid'
					} catch (yara_2019) {
						casper_5876.textContent = `Rol wijzigen mislukt: ${yara_2019.message}`
					} finally {
						roos_5368.disabled = stijn_5790
						leon_4195.disabled = stijn_5790
					}
				})
				const ruben_1216 = document.createElement('div')
				ruben_1216.className = 'gg-chat-owner-actions'
				const olivia_3743 = document.createElement('div')
				olivia_3743.className = 'gg-chat-owner-name-editor'
				const rick_3825 = document.createElement('input')
				rick_3825.type = 'text'
				rick_3825.maxLength = 24
				rick_3825.autocomplete = 'off'
				rick_3825.setAttribute('aria-label', `Chatnaam voor ${emma_5673.email || 'account'}`)
				rick_3825.placeholder = 'Chatnaam'
				rick_3825.value = emma_5673.nickname && emma_5673.nickname !== '—' ? emma_5673.nickname : ''
				const zoe_9834 = document.createElement('label')
				const maya_2960 = document.createElement('input')
				maya_2960.type = 'checkbox'
				maya_2960.checked = emma_5673.can_change_name !== false
				zoe_9834.append(maya_2960, document.createTextNode('Mag zelf wijzigen'))
				const yvonne_1214 = document.createElement('button')
				yvonne_1214.className = 'gg-chat-mod'
				yvonne_1214.type = 'button'
				yvonne_1214.textContent = 'Naam opslaan'
				yvonne_1214.addEventListener('click', async () => {
					const eli_3010 = rick_3825.value.replace(/\s+/g, '')
					yvonne_1214.disabled = true
					rick_3825.disabled = true
					maya_2960.disabled = true
					casper_5876.textContent = `Naaminstellingen bijwerken voor ${emma_5673.email || 'account'}…`
					try {
						if (eli_3010)
							await eli_5309('validate-nickname', {
								nickname: eli_3010
							})
						await eli_5309('manage-user-name', {
							userId: emma_5673.user_id,
							nickname: eli_3010 || null,
							canChangeName: maya_2960.checked
						})
						if (eli_3010) {
							emma_5673.nickname = eli_3010
							rick_3825.value = eli_3010
						}
						emma_5673.can_change_name = maya_2960.checked
						if (emma_5673.user_id === sara_2197) {
							if (eli_3010) {
								tessa_2065 = eli_3010
								alex_1622 = eli_3010
								document.getElementById('alex_1877').value = eli_3010
							}
							anouk_2296 = maya_2960.checked
						}
						maarten_9863()
						sara_1760.dataset.search = `${emma_5673.email || ''} ${emma_5673.nickname || ''}`.toLocaleLowerCase()
						casper_5876.textContent = `Naaminstellingen opgeslagen voor ${emma_5673.email || 'account'}.`
						mila_4019()
					} catch (luna_2049) {
						casper_5876.textContent = `Naaminstellingen wijzigen mislukt: ${luna_2049.message}`
					} finally {
						yvonne_1214.disabled = false
						rick_3825.disabled = false
						maya_2960.disabled = false
					}
				})
				olivia_3743.append(rick_3825, zoe_9834, yvonne_1214)
				ruben_1216.appendChild(olivia_3743)
				const ruben_4287 = document.createElement('div')
				ruben_4287.className = 'gg-chat-owner-name-editor'
				const emma_7116 = document.createElement('label')
				const leon_9790 = document.createElement('input')
				leon_9790.type = 'checkbox'
				leon_9790.checked = emma_5673.can_set_status !== false
				emma_7116.append(leon_9790, document.createTextNode('Mag status wijzigen'))
				const rick_5895 = document.createElement('label')
				const jules_4996 = document.createElement('input')
				jules_4996.type = 'checkbox'
				jules_4996.checked = emma_5673.can_set_avatar !== false
				rick_5895.append(jules_4996, document.createTextNode('Mag profielfoto instellen'))
				const stijn_5858 = document.createElement('button')
				stijn_5858.className = 'gg-chat-mod'
				stijn_5858.type = 'button'
				stijn_5858.textContent = 'Profielrechten opslaan'
				stijn_5858.addEventListener('click', async () => {
					stijn_5858.disabled = true
					leon_9790.disabled = true
					jules_4996.disabled = true
					casper_5876.textContent = `Profielrechten bijwerken voor ${emma_5673.email || 'account'}…`
					try {
						await eli_5309('owner-set-profile-permissions', {
							userId: emma_5673.user_id,
							canSetStatus: leon_9790.checked,
							canSetAvatar: jules_4996.checked
						})
						emma_5673.can_set_status = leon_9790.checked
						emma_5673.can_set_avatar = jules_4996.checked
						maarten_9863()
						if (emma_5673.user_id === sara_2197) {
							hans_5930 = emma_5673.can_set_status
							anouk_9677 = emma_5673.can_set_avatar
						}
						casper_5876.textContent = `Profielrechten opgeslagen voor ${emma_5673.email || 'account'}.`
					} catch (bas_7371) {
						casper_5876.textContent = `Profielrechten wijzigen mislukt: ${bas_7371.message}`
					} finally {
						stijn_5858.disabled = false
						leon_9790.disabled = false
						jules_4996.disabled = false
					}
				})
				ruben_4287.append(emma_7116, rick_5895, stijn_5858)
				ruben_1216.appendChild(ruben_4287)
				const mila_7857 = document.createElement('div')
				mila_7857.className = 'gg-chat-owner-profile-editor'
				mila_7857.hidden = !lars_6789 || emma_5673.user_id === sara_2197 || emma_5673.role === 'owner'
				const willem_4067 = document.createElement('label')
				willem_4067.textContent = 'Status'
				const finn_6829 = document.createElement('input')
				finn_6829.type = 'text'
				finn_6829.maxLength = 48
				finn_6829.value = emma_5673.status || ''
				finn_6829.setAttribute('aria-label', `Status voor ${emma_5673.email || 'account'}`)
				willem_4067.appendChild(finn_6829)
				const roos_7420 = document.createElement('label')
				roos_7420.textContent = 'Bio'
				const dylan_4356 = document.createElement('textarea')
				dylan_4356.maxLength = 500
				dylan_4356.rows = 3
				dylan_4356.value = emma_5673.bio || ''
				dylan_4356.setAttribute('aria-label', `Bio voor ${emma_5673.email || 'account'}`)
				roos_7420.appendChild(dylan_4356)
				const eli_2242 = document.createElement('button')
				eli_2242.className = 'gg-chat-mod'
				eli_2242.type = 'button'
				eli_2242.textContent = 'Status en bio opslaan'
				eli_2242.disabled = !emma_5673.nickname || emma_5673.nickname === '—'
				eli_2242.title = eli_2242.disabled ? 'Deze gebruiker heeft nog geen chatprofiel.' : ''
				eli_2242.addEventListener('click', async () => {
					eli_2242.disabled = true
					finn_6829.disabled = true
					dylan_4356.disabled = true
					casper_5876.textContent = `Profiel bijwerken voor ${emma_5673.email || 'account'}…`
					try {
						await eli_5309('owner-set-user-profile', {
							userId: emma_5673.user_id,
							status: finn_6829.value,
							bio: dylan_4356.value
						})
						emma_5673.status = finn_6829.value.trim()
						emma_5673.bio = dylan_4356.value.trim()
						casper_5876.textContent = `Status en bio opgeslagen voor ${emma_5673.email || 'account'}.`
					} catch (laura_8087) {
						casper_5876.textContent = `Profiel wijzigen mislukt: ${laura_8087.message}`
					} finally {
						eli_2242.disabled = !emma_5673.nickname || emma_5673.nickname === '—'
						finn_6829.disabled = false
						dylan_4356.disabled = false
					}
				})
				mila_7857.append(willem_4067, roos_7420, eli_2242)
				ruben_1216.appendChild(mila_7857)
				if (seppe_5066.length) {
					const wout_1426 = document.createElement('div')
					wout_1426.className = 'gg-chat-user-custom-roles'
					wout_1426.setAttribute('role', 'group')
					wout_1426.setAttribute('aria-label', `Aangepaste rollen voor ${emma_5673.email || 'account'}`)
					seppe_5066.forEach(finn_9894 => {
						const maarten_1601 = document.createElement('label')
						const eva_3428 = document.createElement('input')
						eva_3428.type = 'checkbox'
						eva_3428.value = finn_9894.role_id
						eva_3428.checked = Array.isArray(finn_9894.user_ids) && finn_9894.user_ids.includes(emma_5673.user_id)
						eva_3428.disabled = !ruben_6015
						maarten_1601.append(eva_3428, document.createTextNode(finn_9894.name))
						wout_1426.appendChild(maarten_1601)
					})
					const nina_8731 = document.createElement('button')
					nina_8731.className = 'gg-chat-mod'
					nina_8731.type = 'button'
					nina_8731.textContent = 'Aangepaste rollen opslaan'
					nina_8731.disabled = !ruben_6015
					nina_8731.addEventListener('click', async () => {
						nina_8731.disabled = true
						const anouk_2256 = [...wout_1426.querySelectorAll('input[type="checkbox"]')]
						anouk_2256.forEach(mila_5343 => {
							mila_5343.disabled = true
						})
						casper_5876.textContent = `Aangepaste rollen bijwerken voor ${emma_5673.email || 'account'}…`
						try {
							await eli_5309('owner-set-user-custom-roles', {
								userId: emma_5673.user_id,
								roleIds: [...wout_1426.querySelectorAll('input[type="checkbox"]:checked')].map(max_6852 => max_6852.value)
							})
							casper_5876.textContent = `Aangepaste rollen opgeslagen voor ${emma_5673.email || 'account'}.`
							if (kevin_5131) await jelle_6561()
						} catch (eva_7479) {
							casper_5876.textContent = `Aangepaste rollen toewijzen mislukt: ${eva_7479.message}`
						} finally {
							nina_8731.disabled = !ruben_6015
							anouk_2256.forEach(anouk_6654 => {
								anouk_6654.disabled = !ruben_6015
							})
						}
					})
					ruben_1216.append(wout_1426, nina_8731)
				}
				if (lars_6789 && !stijn_5790 && emma_5673.role !== 'admin' && emma_5673.role !== 'owner') {
					const lotte_2081 = document.createElement('button')
					lotte_2081.className = 'gg-chat-mod'
					lotte_2081.type = 'button'
					lotte_2081.textContent = emma_5673.is_banned ? 'Ban opheffen' : 'Permanent bannen'
					lotte_2081.addEventListener('click', () => laura_3691(emma_5673, emma_5673.is_banned ? 'unban' : 'ban'))
					const katie_9354 = document.createElement('button')
					katie_9354.className = 'gg-chat-mod'
					katie_9354.type = 'button'
					katie_9354.textContent = 'Dempen'
					katie_9354.addEventListener('click', () => laura_3691(emma_5673, 'mute'))
					ruben_1216.append(lotte_2081, katie_9354)
				}
				const casper_2711 = document.createElement('span')
				casper_2711.className = 'gg-chat-owner-email'
				casper_2711.textContent = emma_5673.email || 'Onbekend e-mailadres'
				if (koen_5986.firstChild && koen_5986.firstChild.nodeType === 3) koen_5986.replaceChild(casper_2711, koen_5986.firstChild)
				const bram_7333 = {
					owner: 'Owner',
					admin: 'Admin',
					moderator: 'Mod',
					member: 'Lid'
				}
				const sam_3119 = document.createElement('span')
				sam_3119.className = `gg-chat-owner-pill gg-chat-owner-pill--${emma_5673.role}`
				sam_3119.textContent = bram_7333[emma_5673.role] || 'Lid'
				const lisa_5706 = document.createElement('span')
				lisa_5706.className = 'gg-chat-owner-pill gg-chat-owner-pill--bad'
				lisa_5706.textContent = 'Geband'
				lisa_5706.hidden = !emma_5673.is_banned
				const mila_9196 = (emma_5673.nickname && emma_5673.nickname !== '—' ? emma_5673.nickname : emma_5673.email || '?').trim()
				const roos_6177 = document.createElement('div')
				roos_6177.className = 'gg-chat-owner-avatar'
				roos_6177.textContent = mila_9196.charAt(0).toUpperCase() || '?'
				let mila_8943 = 0
				for (const fleur_5931 of String(emma_5673.user_id || emma_5673.email || '')) mila_8943 = (mila_8943 * 31 + fleur_5931.charCodeAt(0)) % 360
				roos_6177.style.background = `hsl(${mila_8943} 42% 46%)`
				const yara_8369 = document.createElement('button')
				yara_8369.className = 'gg-chat-mod'
				yara_8369.type = 'button'
				yara_8369.textContent = 'Beheren'
				yara_8369.setAttribute('aria-expanded', 'false')
				yara_8369.addEventListener('click', () => {
					const alex_3077 = sara_1760.classList.toggle('open')
					yara_8369.setAttribute('aria-expanded', String(alex_3077))
					yara_8369.textContent = alex_3077 ? 'Sluiten' : 'Beheren'
				})
				const ruben_1920 = document.createElement('div')
				ruben_1920.className = 'gg-chat-owner-head'
				ruben_1920.append(roos_6177, koen_5986, sam_3119, lisa_5706, yara_8369)
				if (lars_6789) {
					const sara_9852 = document.createElement('div')
					sara_9852.className = 'gg-chat-owner-rolerow'
					sara_9852.append(roos_5368, leon_4195)
					ruben_1216.prepend(sara_9852)
				}
				sara_1760.dataset.banned = emma_5673.is_banned ? '1' : ''
				sara_1760.dataset.staff = ['owner', 'admin', 'moderator'].includes(emma_5673.role) ? '1' : ''
				sara_1760.dataset.noname = !emma_5673.nickname || emma_5673.nickname === '—' ? '1' : ''
				sara_1760.append(ruben_1920, ruben_1216)
				hans_3966.appendChild(sara_1760)
			})
			mila_4019()
		} catch (niels_6860) {
			casper_5876.textContent = `Accounts laden mislukt: ${niels_6860.message}`
		}
	}
	async function stijn_6797() {
		if (!zoe_1200) return
		const maya_4091 = document.getElementById('eli_4916')
		const quinn_7639 = document.getElementById('zara_5735')
		maya_4091.textContent = 'Geblokkeerde woorden laden…'
		quinn_7639.replaceChildren()
		try {
			const laura_9285 = await eli_5309('owner-list-blocked-words')
			if (!Array.isArray(laura_9285) || !laura_9285.length) {
				maya_4091.textContent = 'Er zijn nog geen geblokkeerde woorden.'
				return
			}
			maya_4091.textContent = `${laura_9285.length} geblokkeerde woorden.`
			laura_9285.forEach(willem_4915 => {
				const maya_1355 = document.createElement('div')
				maya_1355.className = 'gg-chat-blocked-word'
				const zara_3408 = document.createElement('span')
				zara_3408.textContent = willem_4915.word
				const daan_4339 = document.createElement('button')
				daan_4339.type = 'button'
				daan_4339.className = 'gg-chat-mod'
				daan_4339.textContent = 'Deblokkeren'
				daan_4339.setAttribute('aria-label', `Deblokkeer ${willem_4915.word}`)
				daan_4339.addEventListener('click', async () => {
					daan_4339.disabled = true
					maya_4091.textContent = `‘${willem_4915.word}’ uit het chatfilter verwijderen…`
					try {
						await eli_5309('owner-remove-blocked-word', {
							word: willem_4915.word
						})
						await stijn_6797()
						maya_4091.textContent = `‘${willem_4915.word}’ is niet meer geblokkeerd.`
					} catch (sara_4732) {
						maya_4091.textContent = `Deblokkeren mislukt: ${sara_4732.message}`
						daan_4339.disabled = false
					}
				})
				maya_1355.append(zara_3408, daan_4339)
				quinn_7639.appendChild(maya_1355)
			})
		} catch (lisa_9482) {
			maya_4091.textContent = `Geblokkeerde woorden laden mislukt: ${lisa_9482.message}`
		}
	}
	async function noah_4464() {
		if (!zoe_1200) return
		const yara_3670 = document.getElementById('ward_3365')
		const rick_3226 = document.getElementById('aaron_9017')
		if (!yara_3670 || !rick_3226) return
		yara_3670.textContent = 'Whitelist laden…'
		rick_3226.replaceChildren()
		try {
			const willem_2556 = await eli_5309('owner-list-whitelisted-words')
			if (!Array.isArray(willem_2556) || !willem_2556.length) {
				yara_3670.textContent = 'Er staan nog geen woorden op de whitelist.'
				return
			}
			yara_3670.textContent = `${willem_2556.length} woorden op de whitelist.`
			willem_2556.forEach(koen_6648 => {
				const victor_6604 = document.createElement('div')
				victor_6604.className = 'gg-chat-blocked-word'
				const ruben_7756 = document.createElement('span')
				ruben_7756.textContent = koen_6648.word
				const robin_9952 = document.createElement('button')
				robin_9952.type = 'button'
				robin_9952.className = 'gg-chat-mod'
				robin_9952.textContent = 'Verwijderen'
				robin_9952.setAttribute('aria-label', `Haal ${koen_6648.word} van de whitelist`)
				robin_9952.addEventListener('click', async () => {
					robin_9952.disabled = true
					try {
						await eli_5309('owner-remove-whitelisted-word', {
							word: koen_6648.word
						})
						await noah_4464()
					} catch (milo_1140) {
						yara_3670.textContent = `Verwijderen mislukt: ${milo_1140.message}`
						robin_9952.disabled = false
					}
				})
				victor_6604.append(ruben_7756, robin_9952)
				rick_3226.appendChild(victor_6604)
			})
		} catch (emma_8065) {
			yara_3670.textContent = `Whitelist laden mislukt: ${emma_8065.message}`
		}
	}
	async function zara_3262(hans_7080) {
		hans_7080.preventDefault()
		if (!zoe_1200) return
		const fleur_4243 = document.getElementById('vera_2177')
		const casper_2271 = document.getElementById('ward_3365')
		const casper_7177 = fleur_4243.value.trim()
		if (!/^[a-z0-9]{1,80}$/i.test(casper_7177)) {
			casper_2271.textContent = 'Gebruik alleen letters en cijfers (1 tot 80 tekens).'
			return
		}
		try {
			await eli_5309('owner-add-whitelisted-word', {
				word: casper_7177
			})
			fleur_4243.value = ''
			await noah_4464()
			casper_2271.textContent = `‘${casper_7177.toLowerCase()}’ staat nu op de whitelist.`
		} catch (anouk_9971) {
			casper_2271.textContent = `Woord toevoegen mislukt: ${anouk_9971.message}`
		}
	}
	async function aaron_5311(yara_9777) {
		yara_9777.preventDefault()
		if (!zoe_1200) return
		const niels_7546 = document.getElementById('xander_9640')
		const vera_7464 = niels_7546.value.trim()
		const maarten_4755 = document.getElementById('eli_4916')
		if (!/^[a-z0-9]{1,80}$/i.test(vera_7464)) {
			maarten_4755.textContent = 'Gebruik alleen letters en cijfers (1 tot 80 tekens).'
			return
		}
		try {
			await eli_5309('owner-add-blocked-word', {
				word: vera_7464
			})
			niels_7546.value = ''
			maarten_4755.textContent = `‘${vera_7464.toLowerCase()}’ toegevoegd aan het woordfilter.`
			await stijn_6797()
		} catch (yara_1008) {
			maarten_4755.textContent = `Woord toevoegen mislukt: ${yara_1008.message}`
		}
	}
	async function zoe_9973() {
		if (!bram_3331) return
		const casper_2656 = document.getElementById('yannick_7019')
		const emma_5572 = document.getElementById('amber_7894')
		casper_2656.textContent = 'Accounts laden…'
		emma_5572.replaceChildren()
		try {
			const katie_1570 = await eli_5309('muted-users')
			if (!Array.isArray(katie_1570)) throw new Error('De server gaf een ongeldige lijst met dempingen terug.')
			const zara_5317 = new Map(katie_1570.map(maya_1783 => [maya_1783.user_id, maya_1783]))
			const wout_6469 = lars_6789
				? await eli_5309('owner-users')
				: katie_1570.map(koen_7104 => ({
						user_id: koen_7104.user_id,
						nickname: koen_7104.nickname,
						role: 'member'
					}))
			wout_6469.forEach(katie_7234 => {
				if (katie_7234.role === 'owner' || katie_7234.role === 'admin' || katie_7234.user_id === sara_2197) return
				const wout_6080 = zara_5317.get(katie_7234.user_id)
				const daan_5574 = document.createElement('div')
				daan_5574.className = 'gg-chat-owner-mute-row'
				daan_5574.dataset.search = `${katie_7234.email || ''} ${katie_7234.nickname || ''}`.toLocaleLowerCase()
				daan_5574.dataset.muted = String(Boolean(wout_6080))
				const xander_3240 = document.createElement('span')
				xander_3240.textContent = lars_6789
					? `${katie_7234.email || 'Onbekend e-mailadres'} · ${katie_7234.nickname || 'Geen chatnaam'}`
					: katie_7234.nickname || 'Onbekende gebruiker'
				if (wout_6080) {
					const katie_8752 = new Date(wout_6080.expires_at)
					const jelle_9699 = document.createElement('small')
					jelle_9699.textContent = `Gedempt tot ${
						Number.isNaN(katie_8752.getTime())
							? 'onbekend'
							: new Intl.DateTimeFormat('nl-BE', {
									dateStyle: 'short',
									timeStyle: 'short'
								}).format(katie_8752)
					}`
					xander_3240.appendChild(jelle_9699)
				}
				if (lars_6789 || wout_6080) {
					const yara_7855 = document.createElement('button')
					yara_7855.type = 'button'
					yara_7855.className = 'gg-chat-mod'
					yara_7855.textContent = wout_6080 ? 'Ontdempen' : 'Dempen'
					yara_7855.addEventListener('click', async () => {
						if (wout_6080) {
							if (!confirm(`De demping van ${katie_7234.email || 'dit account'} opheffen?`)) return
							yara_7855.disabled = true
							casper_2656.textContent = `${katie_7234.email || 'Account'} ontdempen…`
							try {
								await eli_5309('unmute', {
									userId: katie_7234.user_id
								})
								await zoe_9973()
								casper_2656.textContent = `Demping van ${katie_7234.email || 'account'} opgeheven.`
								if (jelle_9132) await ruben_2125()
							} catch (maarten_6983) {
								casper_2656.textContent = `Ontdempen mislukt: ${maarten_6983.message}`
								yara_7855.disabled = false
							}
							return
						}
						const lisa_7561 = prompt(`Hoeveel minuten moet ${katie_7234.email || 'dit account'} gedempt worden? Kies 1 tot 10080.`, '10')
						if (lisa_7561 === null) return
						const quinn_4590 = Number(lisa_7561)
						if (!Number.isInteger(quinn_4590) || quinn_4590 < 1 || quinn_4590 > 10080) {
							casper_2656.textContent = 'Vul een geldig aantal minuten in (1 tot 10080).'
							return
						}
						const max_9005 = sam_4186('mute', 'gg-chat-mutes-status')
						if (max_9005 === null) return
						yara_7855.disabled = true
						casper_2656.textContent = `${katie_7234.email || 'Account'} dempen voor ${quinn_4590} minuten…`
						try {
							await eli_5309('mute', {
								userId: katie_7234.user_id,
								minutes: quinn_4590,
								reason: max_9005
							})
							await zoe_9973()
							casper_2656.textContent = `${katie_7234.email || 'Account'} is ${quinn_4590} minuten gedempt.`
							if (jelle_9132) await ruben_2125()
						} catch (jelle_4437) {
							casper_2656.textContent = `Dempen mislukt: ${jelle_4437.message}`
							yara_7855.disabled = false
						}
					})
					daan_5574.append(xander_3240, yara_7855)
				} else {
					daan_5574.appendChild(xander_3240)
				}
				emma_5572.appendChild(daan_5574)
			})
			casper_2656.textContent = lars_6789
				? `${zara_5317.size} actief gedempte accounts; je kunt ook andere accounts dempen.`
				: `${zara_5317.size} actieve dempingen.`
			olivia_3223()
		} catch (ruben_3595) {
			casper_2656.textContent = `Accounts laden mislukt: ${ruben_3595.message}`
		}
	}
	function olivia_3223() {
		const jules_8929 = document.getElementById('olivia_9708')?.value.trim().toLocaleLowerCase() || ''
		const nina_9709 = [...document.querySelectorAll('#amber_7894 .gg-chat-owner-mute-row')]
		let mila_1113 = 0
		nina_9709.forEach(fleur_3180 => {
			const nina_9351 = !jules_8929 || fleur_3180.dataset.search.includes(jules_8929)
			fleur_3180.hidden = !nina_9351
			if (nina_9351) mila_1113 += 1
		})
		const victor_9879 = nina_9709.filter(isa_9317 => !isa_9317.hidden && isa_9317.dataset.muted === 'true').length
		document.getElementById('yannick_7019').textContent = jules_8929
			? `${mila_1113} overeenkomende accounts (${victor_9879} actief gedempt).`
			: `${mila_1113} accounts weergegeven (${victor_9879} actief gedempt).`
	}
	function mila_4019() {
		const thomas_9720 = document.getElementById('dylan_5765')?.value.trim().toLocaleLowerCase() || ''
		const leon_9266 = [...document.querySelectorAll('#seppe_3441 .gg-chat-owner-row')]
		let fleur_8109 = 0
		leon_9266.forEach(eli_1771 => {
			const tessa_7380 = (!thomas_9720 || eli_1771.dataset.search.includes(thomas_9720)) && (quinn_8002 === 'all' || Boolean(eli_1771.dataset[quinn_8002]))
			eli_1771.hidden = !tessa_7380
			if (tessa_7380) fleur_8109 += 1
		})
		if (leon_9266.length && fleur_8109 === 0) {
			document.getElementById('ben_8793').textContent = 'Geen gebruikers gevonden voor deze zoekopdracht.'
		} else if (leon_9266.length) {
			document.getElementById('ben_8793').textContent = `${fleur_8109} van ${leon_9266.length} gebruikers weergegeven.`
		}
	}
	function sara_4800(jelle_3603) {
		const robin_8659 = document.getElementById('nina_5941')
		const alex_9340 = document.getElementById('xander_5636')
		if (!robin_8659 || !alex_9340) return
		robin_8659.replaceChildren()
		jelle_3603.forEach(maya_8264 => {
			const olivia_1378 = document.createElement('option')
			olivia_1378.value = maya_8264.role_id
			olivia_1378.textContent = maya_8264.name
			robin_8659.appendChild(olivia_1378)
		})
		document.getElementById('casper_3277').hidden = !jules_3492 || !jelle_3603.length
		document.getElementById('zoe_1629').hidden = !jules_3492
		alex_9340.replaceChildren()
		if (!jelle_3603.length) {
			document.getElementById('anouk_6606').textContent = 'Maak eerst een aangepaste rol om een rolruimte te kunnen maken.'
			return
		}
		lars_4079()
	}
	async function lars_4079() {
		if (!jules_3492) return
		const willem_6026 = document.getElementById('anouk_6606')
		const roos_3147 = document.getElementById('xander_5636')
		willem_6026.textContent = 'Ruimtes laden…'
		roos_3147.replaceChildren()
		try {
			const isa_7735 = await eli_5309('owner-rooms')
			if (!Array.isArray(isa_7735)) throw new Error('De server gaf een ongeldige ruimtelijst terug.')
			if (!isa_7735.length) {
				willem_6026.textContent = 'Er zijn nog geen rolruimtes.'
				return
			}
			willem_6026.textContent = ''
			isa_7735.forEach(maarten_6813 => {
				const zara_3598 = document.createElement('div')
				zara_3598.className = 'gg-chat-room-item'
				const tim_7235 = document.createElement('span')
				tim_7235.textContent = `${maarten_6813.name} · ${maarten_6813.role_name}`
				const lotte_3141 = document.createElement('button')
				lotte_3141.className = 'gg-chat-mod'
				lotte_3141.type = 'button'
				lotte_3141.textContent = 'Verwijderen'
				lotte_3141.addEventListener('click', async () => {
					if (!confirm(`Ruimte ‘${maarten_6813.name}’ en de berichten daarin verwijderen?`)) return
					lotte_3141.disabled = true
					try {
						const thomas_8263 = finn_4539 === maarten_6813.room_id
						await eli_5309('owner-delete-room', {
							roomId: maarten_6813.room_id
						})
						await lars_4079()
						const isa_8725 = await eli_5309('status')
						katie_6807(isa_8725)
						if (thomas_8263 || !jules_7801.some(jelle_3748 => jelle_3748.room_id === finn_4539)) {
							finn_4539 = vera_3068
							document.getElementById('ward_9998').value = vera_3068
							if (kevin_5131) await stefan_8599()
						}
					} catch (ruben_9182) {
						willem_6026.textContent = `Ruimte verwijderen mislukt: ${ruben_9182.message}`
						lotte_3141.disabled = false
					}
				})
				zara_3598.append(tim_7235, lotte_3141)
				roos_3147.appendChild(zara_3598)
			})
		} catch (milo_7263) {
			willem_6026.textContent = `Ruimtes laden mislukt: ${milo_7263.message}`
		}
	}
	async function robin_7091(tim_9297) {
		tim_9297.preventDefault()
		if (!jules_3492) return
		const jules_7025 = document.getElementById('anouk_6606')
		const tim_7275 = document.getElementById('zara_9515')
		const yannick_7076 = document.querySelector("#casper_3277 [type='submit']")
		const seppe_1688 = tim_7275.value.trim()
		const seppe_9483 = document.getElementById('nina_5941').value
		if (!seppe_1688) {
			jules_7025.textContent = 'Vul een naam in voor de rolruimte.'
			tim_7275.focus()
			return
		}
		yannick_7076.disabled = true
		jules_7025.textContent = 'Rolruimte maken…'
		try {
			await eli_5309('owner-create-room', {
				name: seppe_1688,
				roleId: seppe_9483
			})
			tim_7275.value = ''
			await lars_4079()
			const maya_9623 = await eli_5309('status')
			katie_6807(maya_9623)
			jules_7025.textContent = 'Rolruimte aangemaakt.'
		} catch (rick_6807) {
			jules_7025.textContent = `Ruimte maken mislukt: ${rick_6807.message}`
		} finally {
			yannick_7076.disabled = false
		}
	}
	async function laura_3691(sara_9459, milo_8294) {
		if (!lars_6789 || sara_9459.user_id === sara_2197) return
		if (milo_8294 === 'ban' && !confirm(`${sara_9459.email || 'Dit account'} permanent bannen?`)) return
		if (milo_8294 === 'unban' && !confirm(`De ban van ${sara_9459.email || 'dit account'} opheffen?`)) return
		let zara_3800
		let isa_5039
		if (milo_8294 === 'mute') {
			const victor_1323 = prompt('Hoeveel minuten dempen? Kies 1 tot 10080 (maximaal 7 dagen).', '10')
			if (victor_1323 === null) return
			zara_3800 = Number(victor_1323)
			if (!Number.isInteger(zara_3800) || zara_3800 < 1 || zara_3800 > 10080) {
				bram_7800('gg-chat-owner-status', 'Vul een geldig aantal minuten in (1 tot 10080).', true)
				return
			}
		}
		if (milo_8294 === 'mute' || milo_8294 === 'ban') {
			isa_5039 = sam_4186(milo_8294, 'gg-chat-owner-status')
			if (isa_5039 === null) return
		}
		const yara_5273 = document.getElementById('ben_8793')
		yara_5273.textContent =
			milo_8294 === 'mute' ? `Account dempen voor ${zara_3800} minuten…` : milo_8294 === 'ban' ? 'Account permanent bannen…' : 'Ban opheffen…'
		try {
			await eli_5309(milo_8294, {
				userId: sara_9459.user_id,
				minutes: zara_3800,
				reason: isa_5039
			})
			const yvonne_8514 =
				milo_8294 === 'mute'
					? `${sara_9459.email || 'Account'} gedempt voor ${zara_3800} minuten.`
					: milo_8294 === 'ban'
						? `${sara_9459.email || 'Account'} permanent geband.`
						: `Ban opgeheven voor ${sara_9459.email || 'account'}.`
			await nina_9942()
			yara_5273.textContent = yvonne_8514
		} catch (seppe_6554) {
			yara_5273.textContent = `Moderatie mislukt: ${seppe_6554.message}`
		}
	}
	async function ruben_2125() {
		const quinn_3053 = document.getElementById('anouk_6460')
		if (!quinn_3053 || !thomas_9954) return
		quinn_3053.replaceChildren()
		try {
			const lucas_7457 = await eli_5309('logs')
			if (!Array.isArray(lucas_7457) || !lucas_7457.length) {
				quinn_3053.textContent = 'Nog geen moderatieacties.'
				return
			}
			const eli_7185 = {
				ban: 'Gebruiker geband',
				unban: 'Ban opgeheven',
				mute: 'Gebruiker gedempt',
				unmute: 'Demping opgeheven',
				delete: 'Bericht verwijderd',
				edit: 'Bericht bewerkt',
				theme_create: 'Nieuw thema aangemaakt'
			}
			lucas_7457.forEach(daan_8884 => {
				const anouk_5131 = document.createElement('div')
				anouk_5131.className = 'gg-chat-log'
				const xander_2550 = document.createElement('div')
				xander_2550.className = 'gg-chat-log-meta'
				const amber_3283 = document.createElement('strong')
				amber_3283.textContent = `${eli_7185[daan_8884.action] || 'Moderatieactie'} · ${daan_8884.target_nickname}`
				const sam_1602 = document.createElement('time')
				const niels_1391 = new Date(daan_8884.created_at)
				if (!Number.isNaN(niels_1391.getTime())) {
					sam_1602.dateTime = niels_1391.toISOString()
					sam_1602.textContent = new Intl.DateTimeFormat('nl-BE', {
						dateStyle: 'short',
						timeStyle: 'short'
					}).format(niels_1391)
				}
				xander_2550.append(amber_3283, sam_1602)
				anouk_5131.appendChild(xander_2550)
				if (daan_8884.message_content) {
					const laura_8301 = document.createElement('p')
					laura_8301.className = 'gg-chat-log-content'
					if (daan_8884.action === 'edit') laura_8301.textContent = `Nieuwe tekst: ${daan_8884.message_content}`
					else laura_8301.textContent = daan_8884.message_content
					anouk_5131.appendChild(laura_8301)
				}
				if (daan_8884.previous_message_content) {
					const jelle_4331 = document.createElement('p')
					jelle_4331.className = 'gg-chat-log-content'
					jelle_4331.textContent = `Vorige tekst: ${daan_8884.previous_message_content}`
					anouk_5131.appendChild(jelle_4331)
				}
				if (daan_8884.reason) {
					const ruben_8667 = document.createElement('p')
					ruben_8667.className = 'gg-chat-log-content'
					ruben_8667.textContent = `Reden: ${daan_8884.reason}`
					anouk_5131.appendChild(ruben_8667)
				}
				quinn_3053.appendChild(anouk_5131)
			})
		} catch (eli_9326) {
			quinn_3053.textContent = `Logs laden mislukt: ${eli_9326.message}`
		}
	}
	async function thomas_1736() {
		const eva_3235 = document.getElementById('yvonne_1751')
		const jules_5392 = document.getElementById('xander_1062')
		if (!thomas_9954 || !eva_3235 || !jules_5392) return
		eva_3235.textContent = 'Meldingen laden…'
		jules_5392.replaceChildren()
		try {
			const jasmine_3016 = await eli_5309('word-alerts')
			if (!Array.isArray(jasmine_3016) || jasmine_3016.length === 0) {
				eva_3235.textContent = 'Geen geblokkeerde woorden gemeld.'
				return
			}
			eva_3235.textContent = `${jasmine_3016.length} recente melding${jasmine_3016.length === 1 ? '' : 'en'} (maximaal 100).`
			jasmine_3016.forEach(emma_5844 => {
				const tessa_7878 = document.createElement('article')
				tessa_7878.className = 'gg-chat-word-alert'
				const luna_5601 = document.createElement('strong')
				luna_5601.textContent =
					emma_5844.attempt_type === 'name' ? `Geblokkeerde chatnaam: “${emma_5844.nickname}”` : `Geblokkeerd woord: “${emma_5844.matched_word}”`
				const isa_7278 = document.createElement('span')
				isa_7278.textContent =
					emma_5844.attempt_type === 'name' ? `Bevat: “${emma_5844.matched_word}”` : emma_5844.room === olivia_9980 ? 'Mod-chat' : 'Algemeen'
				const luna_8195 = document.createElement('small')
				luna_8195.textContent =
					emma_5844.attempt_type === 'name'
						? `Naamverzoek van ${emma_5844.user_email || 'onbekende gebruiker'}`
						: `Door ${emma_5844.nickname || 'Onbekende gebruiker'}`
				const sam_1726 = document.createElement('time')
				const anouk_9206 = new Date(emma_5844.created_at)
				if (!Number.isNaN(anouk_9206.getTime())) {
					sam_1726.dateTime = anouk_9206.toISOString()
					sam_1726.textContent = new Intl.DateTimeFormat('nl-BE', {
						dateStyle: 'short',
						timeStyle: 'short'
					}).format(anouk_9206)
				}
				tessa_7878.append(luna_5601, isa_7278, luna_8195, sam_1726)
				if (emma_5844.attempt_type === 'name' && emma_5844.user_id) {
					const aaron_4268 = document.createElement('button')
					aaron_4268.type = 'button'
					aaron_4268.className = 'gg-chat-mod'
					aaron_4268.textContent = 'Naam goedkeuren en toepassen'
					aaron_4268.addEventListener('click', async () => {
						aaron_4268.disabled = true
						eva_3235.textContent = `Chatnaam ‘${emma_5844.nickname}’ goedkeuren…`
						try {
							const lars_6015 = await eli_5309('approve-blocked-name', {
								attemptId: emma_5844.id
							})
							if (lars_6015?.user_id === sara_2197 && typeof lars_6015.nickname === 'string') {
								tessa_2065 = lars_6015.nickname
								alex_1622 = lars_6015.nickname
								vera_6609 = false
								maya_6608()
								document.getElementById('alex_1877').value = lars_6015.nickname
							}
							await thomas_1736()
							eva_3235.textContent = `Chatnaam ‘${emma_5844.nickname}’ is goedgekeurd en direct toegepast.`
							if (kevin_5131) await jelle_6561()
						} catch (stijn_9929) {
							eva_3235.textContent = `Chatnaam goedkeuren mislukt: ${stijn_9929.message}`
							aaron_4268.disabled = false
						}
					})
					tessa_7878.appendChild(aaron_4268)
				}
				jules_5392.appendChild(tessa_7878)
			})
		} catch (emma_4112) {
			eva_3235.textContent = `Meldingen laden mislukt: ${emma_4112.message}`
		}
	}
	async function lars_8352(hans_8739, emma_8092) {
		const lucas_9683 = document.getElementById(roos_3761)
		if (hans_8739 === 'mute' && (!bram_3331 || lucas_9683?.dataset.view !== 'chat' || document.getElementById('mila_2950').hidden)) {
			return
		}
		if ((hans_8739 === 'ban' || hans_8739 === 'unban') && !jules_9323) return
		if (hans_8739 === 'delete' && !bram_3331) return
		const ruben_9950 = {
			delete: 'Dit bericht verwijderen?',
			ban: 'Deze gebruiker permanent bannen?',
			unban: 'De ban van deze gebruiker opheffen?'
		}[hans_8739]
		if (ruben_9950 && !confirm(ruben_9950)) return
		let fleur_9651
		let tessa_1432
		if (hans_8739 === 'mute') {
			const kevin_8948 = prompt('Hoeveel minuten dempen? Kies 1 tot 10080 (maximaal 7 dagen).', '10')
			if (kevin_8948 === null) return
			fleur_9651 = Number(kevin_8948)
			if (!Number.isInteger(fleur_9651) || fleur_9651 < 1 || fleur_9651 > 10080) {
				bram_7800('gg-chat-status', 'Vul een geldig aantal minuten in (1 tot 10080).', true)
				return
			}
		}
		if (hans_8739 === 'mute' || hans_8739 === 'ban') {
			tessa_1432 = sam_4186(hans_8739, 'gg-chat-status')
			if (tessa_1432 === null) return
		}
		try {
			await eli_5309(hans_8739, {
				room: finn_4539,
				userId: emma_8092.user_id,
				messageId: emma_8092.id,
				minutes: fleur_9651,
				reason: tessa_1432
			})
			bram_7800('gg-chat-status', hans_8739 === 'delete' ? 'Bericht verwijderd.' : 'Moderatieactie uitgevoerd.')
			if ((hans_8739 === 'ban' || hans_8739 === 'unban') && koen_5417 === 'bans') await eli_8112()
			const bram_7103 = document.getElementById('anouk_6460')
			if (jelle_9132 && bram_7103) await ruben_2125()
			if (kevin_5131) await jelle_6561()
		} catch (max_1068) {
			bram_7800('gg-chat-status', max_1068.message, true)
		}
	}
	function sam_4186(eva_8657, bram_9003) {
		const sofia_6260 = eva_8657 === 'ban' ? 'ban' : 'mute'
		const jules_2076 = prompt(`Geef de reden voor deze ${sofia_6260} (maximaal 500 tekens):`)
		if (jules_2076 === null) return null
		const bas_1687 = jules_2076.trim()
		if (!bas_1687 || bas_1687.length > 500) {
			bram_7800(bram_9003, 'Vul een reden in van 1 tot 500 tekens.', true)
			return null
		}
		return bas_1687
	}
	function daan_5497() {
		if (vera_9094) clearInterval(vera_9094)
		vera_9094 = null
		maya_6608()
		pieter_6148()
	}
	function sam_4156(emma_4669) {
		const alex_6868 = document.getElementById('milo_6007')
		const sara_9131 = document.getElementById('yannick_1321')
		if (!alex_6868 || !sara_9131) return
		const daan_7886 = emma_4669 !== null && emma_4669 !== undefined && emma_4669 !== '' && Number.isInteger(Number(emma_4669)) && Number(emma_4669) >= 0
		alex_6868.dataset.unavailable = String(!daan_7886)
		sara_9131.textContent = daan_7886 ? String(Number(emma_4669)) : '—'
		alex_6868.title = daan_7886
			? `${Number(emma_4669)} actieve ${Number(emma_4669) === 1 ? 'gebruiker' : 'gebruikers'} in deze chatruimte`
			: 'Aantal actieve chatters is momenteel niet beschikbaar.'
	}
	async function pieter_5476() {
		const willem_5175 = document.getElementById('quinn_1436')
		const eli_2754 = document.getElementById('willem_9547')
		const fleur_9200 = milo_1097
		if (!willem_5175 || !eli_2754 || !kevin_5131 || !fleur_9200) return
		const aaron_3201 = ++quinn_4259
		willem_5175.textContent = 'Leden laden…'
		eli_2754.replaceChildren()
		try {
			const maarten_4296 = await eli_5309('presence-list', {
				room: fleur_9200
			})
			if (aaron_3201 !== quinn_4259 || !kevin_5131 || finn_4539 !== fleur_9200 || milo_1097 !== fleur_9200) return
			if (
				!Array.isArray(maarten_4296) ||
				maarten_4296.some(pieter_6548 => !pieter_6548 || typeof pieter_6548.nickname !== 'string' || !pieter_6548.nickname.trim())
			) {
				throw new Error('De server gaf een ongeldige ledenlijst terug.')
			}
			for (const daan_5501 of maarten_4296) {
				const mila_9118 = document.createElement('span')
				mila_9118.textContent = daan_5501.nickname
				eli_2754.appendChild(mila_9118)
			}
			willem_5175.textContent = maarten_4296.length ? '' : 'Niemand is momenteel online.'
		} catch (milo_3081) {
			if (aaron_3201 === quinn_4259 && kevin_5131 && finn_4539 === fleur_9200 && milo_1097 === fleur_9200) {
				willem_5175.textContent = `Ledenlijst laden mislukt: ${milo_3081.message}`
			}
		}
	}
	function alex_8757() {
		quinn_4259 += 1
		const bas_2267 = document.getElementById('quinn_1436')
		const sara_2539 = document.getElementById('willem_9547')
		if (bas_2267) bas_2267.textContent = 'Verbind met een chatruimte om online leden te bekijken.'
		if (sara_2539) sara_2539.replaceChildren()
	}
	async function jelle_8896(maarten_1515) {
		try {
			const maya_6369 = await eli_5309('presence-heartbeat', {
				room: maarten_1515,
				connectionId: hans_5280
			})
			if (kevin_5131 && finn_4539 === maarten_1515 && milo_1097 === maarten_1515) sam_4156(maya_6369)
		} catch (aaron_5366) {
			if (kevin_5131 && finn_4539 === maarten_1515 && milo_1097 === maarten_1515) sam_4156(null)
			bram_7800('gg-chat-auth-status', `Chatters tellen mislukt: ${aaron_5366.message}`, true)
		}
	}
	function pieter_4241() {
		pieter_6148()
		if (!kevin_5131 || !sara_2197) return
		milo_1097 = finn_4539
		alex_8757()
		sam_4156(null)
		void jelle_8896(milo_1097)
		ward_5140 = setInterval(() => {
			if (kevin_5131 && milo_1097) void jelle_8896(milo_1097)
		}, 20000)
	}
	function pieter_6148() {
		if (ward_5140) clearInterval(ward_5140)
		ward_5140 = null
		const tim_6286 = milo_1097
		milo_1097 = ''
		alex_8757()
		sam_4156(0)
		if (!tim_6286 || !sara_2197) return
		eli_5309('presence-leave', {
			room: tim_6286,
			connectionId: hans_5280
		}).catch(lotte_4752 => {
			sam_4156(null)
			bram_7800('gg-chat-auth-status', `Chatstatus bijwerken mislukt: ${lotte_4752.message}`, true)
		})
	}
	function amber_5407() {
		daan_5497()
		kevin_6183()
		ines_9708()
		olivia_6850()
		leon_8720(null)
		kevin_5131 = false
		wout_1093 = false
		const zara_9119 = document.getElementById(roos_3761)
		zara_9119?.classList.remove('open', 'fullscreen')
		document.getElementById(yara_5043)?.classList.remove('open')
		aaron_6332()
		lisa_5573(false)
		isa_4881()
		jelle_9132 = false
		const thomas_8315 = document.getElementById('yannick_4455')
		document.body.style.overflow = thomas_8315?.classList.contains('gp-open') ? 'hidden' : ''
	}
	document.addEventListener('gg-gridgrades-close-window', amber_5407)
	function lars_1581() {
		const wout_7660 = document.getElementById('laura_8661')
		if (wout_7660) wout_7660.hidden = !bram_3331
		const ines_5610 = document.getElementById('olivia_8147')
		if (ines_5610) ines_5610.hidden = !jules_9323
		const nina_7907 = document.getElementById('mila_9118')
		if (nina_7907) nina_7907.hidden = !(lars_6789 || victor_3425 || sara_1752 || jules_3492 || eva_6281 || laura_5136)
		const fleur_4988 = document.getElementById('alex_2432')
		if (fleur_4988) fleur_4988.hidden = !bram_3331
		const bram_2271 = document.getElementById('willem_9972')
		if (bram_2271) bram_2271.hidden = !zoe_1200
		const emma_6573 = document.getElementById('sara_7273')
		if (emma_6573) emma_6573.hidden = !bram_3331
		const maarten_2386 = document.getElementById('mila_2575')
		if (maarten_2386) {
			const ben_5048 = maarten_2386.querySelector('#ruben_3648')
			const noah_9157 = lars_6789 ? 'Owner beheer' : bram_3331 ? 'Moderatie' : 'Beheer'
			if (ben_5048 && ben_5048.textContent !== noah_9157) ben_5048.textContent = noah_9157
			const sara_1246 = maarten_2386.querySelector('#sam_6268')
			if (sara_1246) sara_1246.hidden = !lars_6789
			const casper_3300 = maarten_2386.querySelector('#jasmine_8751')
			if (casper_3300) casper_3300.hidden = lars_6789
			const sofia_4470 = maarten_2386.querySelector('.gg-chat-topbar-menu-panel')
			if (sofia_4470) sofia_4470.setAttribute('aria-label', noah_9157)
			maarten_2386.hidden = !Array.from(maarten_2386.querySelectorAll('.gg-chat-topbar-menu-panel button')).some(jules_4898 => !jules_4898.hidden)
			if (maarten_2386.hidden) maarten_2386.open = false
		}
	}
	async function roos_9192() {
		try {
			const pieter_7018 = await eli_5309('status')
			const aaron_8228 = Boolean(pieter_7018?.signedIn && !pieter_7018.isBanned)
			aaron_4291 = aaron_8228 && Boolean(pieter_7018.isAdmin)
			bram_3331 = aaron_8228 && Boolean(pieter_7018.canModerate || pieter_7018.isModerator || pieter_7018.isAdmin)
			jules_9323 = aaron_8228 && Boolean(pieter_7018.canManageBans || pieter_7018.isAdmin)
			eva_4728 = aaron_8228 && Boolean(pieter_7018.canAccessModChat || pieter_7018.isModerator || pieter_7018.isAdmin)
			sara_1752 = aaron_8228 && Boolean(pieter_7018.canAssignRoles || pieter_7018.isOwner)
			victor_3425 = aaron_8228 && Boolean(pieter_7018.canManageNames || pieter_7018.isAdmin || pieter_7018.isOwner)
			zoe_1200 = aaron_8228 && Boolean(pieter_7018.canManageBlockedWords || pieter_7018.isOwner)
			eva_6281 = aaron_8228 && Boolean(pieter_7018.canManageChatRules || pieter_7018.isOwner)
			jules_3492 = aaron_8228 && Boolean(pieter_7018.canManageRooms || pieter_7018.isOwner)
			laura_5136 = aaron_8228 && Boolean(pieter_7018.canManageEmojis || pieter_7018.isOwner)
			thomas_9954 = bram_3331
			lars_6789 = aaron_8228 && Boolean(pieter_7018.isOwner)
			aaron_4291 = aaron_8228 && Boolean(pieter_7018.isAdmin)
			alex_6226 = aaron_4291 || lars_6789
			maarten_6438 = Array.isArray(pieter_7018.badgeOptions) ? pieter_7018.badgeOptions : []
			zoe_5182 = typeof pieter_7018.badgeRole === 'string' ? pieter_7018.badgeRole : ''
			tessa_9720(pieter_7018.rooms)
			sara_2197 = pieter_7018?.signedIn ? String(pieter_7018.user?.id || '') : ''
		} catch {
			aaron_4291 = false
			thomas_9954 = false
			lars_6789 = false
			bram_3331 = false
			jules_9323 = false
			victor_3425 = false
			eva_4728 = false
			sara_1752 = false
			zoe_1200 = false
			eva_6281 = false
			jules_3492 = false
			laura_5136 = false
			ines_3225 = false
			alex_6226 = false
			sara_2197 = ''
		}
		lars_1581()
	}
	let quinn_8002 = 'all'
	let lisa_3867 = null
	const emma_1894 = [
		{
			id: 'jelle_8739',
			label: 'Gebruikers',
			group: 'Beheer',
			kind: 'tab',
			tab: 'users',
			visible: () => lars_6789 || victor_3425
		},
		{
			id: 'fleur_6785',
			label: 'Rollen & kamers',
			kind: 'roles',
			visible: () => lars_6789 || sara_1752 || jules_3492
		},
		{
			id: 'tessa_9953',
			label: 'Dempen',
			route: 'owner-mutes',
			visible: () => bram_3331
		},
		{
			id: 'noah_5159',
			label: 'Bans',
			route: 'bans',
			visible: () => jules_9323
		},
		{
			id: 'bram_7156',
			label: 'Woordmeldingen',
			group: 'Inhoud',
			route: 'word-alerts',
			visible: () => bram_3331
		},
		{
			id: 'lotte_4136',
			label: 'Woordfilter',
			route: 'blocked-words',
			words: '',
			visible: () => zoe_1200
		},
		{
			id: 'bas_6013',
			label: 'Whitelisted words',
			route: 'blocked-words',
			words: 'whitelist',
			visible: () => zoe_1200
		},
		{
			id: 'noah_7558',
			label: 'Regels',
			kind: 'tab',
			tab: 'rules',
			visible: () => lars_6789 || eva_6281
		},
		{
			id: 'dylan_9874',
			label: "Emoji's",
			kind: 'tab',
			tab: 'emoji',
			visible: () => lars_6789 || laura_5136
		},
		{
			id: 'emma_8252',
			label: 'Botprofielen',
			kind: 'tab',
			tab: 'bots',
			visible: () => lars_6789
		},
		{
			id: 'alex_1304',
			label: "Thema's",
			kind: 'themes',
			visible: () => lars_6789
		},
		{
			id: 'emma_5461',
			label: 'Dagoverzicht',
			group: 'Controle',
			kind: 'tab',
			tab: 'day',
			visible: () => lars_6789 || bram_3331
		},
		{
			id: 'robin_5286',
			label: 'Logboek',
			route: 'logs',
			visible: () => bram_3331
		}
	]
	const ines_6377 = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-mutes', 'blocked-words', 'word-alerts']
	function quinn_1124() {
		const xander_9943 = document.getElementById(roos_3761)
		const vera_4519 = xander_9943?.dataset.view || 'chat'
		if (vera_4519 === 'logs') return 'logs'
		if (vera_4519 === 'bans') return 'bans'
		if (vera_4519 === 'word-alerts') return 'alerts'
		if (vera_4519 === 'blocked-words') return xander_9943?.dataset.wordsTab === 'whitelist' ? 'whitelist' : 'words'
		if (vera_4519 === 'owner-mutes') return 'mutes'
		if (vera_4519 === 'owner-themes') return 'themes'
		if (!document.getElementById('casper_6383')?.hidden) return 'themes'
		if (!document.getElementById('sam_2317')?.hidden) return 'roles'
		if (!document.getElementById('eli_8800')?.hidden) return 'mutes'
		return document.getElementById('sam_1096')?.dataset.adminTab || 'users'
	}
	function jelle_8710() {
		const luna_7956 = document.getElementById('maya_2502')
		const milo_9770 = document.getElementById(roos_3761)
		if (!luna_7956 || !milo_9770) return
		const ines_3285 = milo_9770.dataset.view || 'chat'
		const bas_6647 = emma_1894.filter(daan_3288 => daan_3288.visible())
		const quinn_7440 = ines_6377.includes(ines_3285) && bas_6647.length > 0
		if ((milo_9770.dataset.adminNav === '1') !== quinn_7440) {
			if (quinn_7440) milo_9770.dataset.adminNav = '1'
			else delete milo_9770.dataset.adminNav
		}
		if (luna_7956.hidden === quinn_7440) luna_7956.hidden = !quinn_7440
		if (!quinn_7440) return
		const nina_5389 = bas_6647.map(sam_6142 => sam_6142.id).join(',')
		if (luna_7956.dataset.signature !== nina_5389) {
			luna_7956.dataset.signature = nina_5389
			luna_7956.replaceChildren()
			const mila_1652 = document.createElement('div')
			mila_1652.className = 'gg-chat-admin-brand'
			mila_1652.innerHTML = `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M40 24 L108 82 L52 126 Z" fill="#eva_7652"/><path d="M216 24 L148 82 L204 126 Z" fill="#eva_7652"/><path d="M54 52 L90 82 L62 104 Z" fill="#2b2f36"/><path d="M202 52 L166 82 L194 104 Z" fill="#2b2f36"/><path d="M128 70C176 70 214 92 222 128 214 176 176 220 128 236 80 220 42 176 34 128 42 92 80 70 128 70Z" fill="#eva_7652"/><path d="M34 128C50 132 86 140 106 168 112 176 118 182 128 182 138 182 144 176 150 168 170 140 206 132 222 128 214 176 176 220 128 236 80 220 42 176 34 128Z" fill="#yvonne_4688"/><g class="eo"><ellipse cx="94" cy="128" rx="9" ry="11" fill="#2b2f36"/><ellipse cx="162" cy="128" rx="9" ry="11" fill="#2b2f36"/><circle cx="97" cy="124" r="3" fill="#yara_5242"/><circle cx="165" cy="124" r="3" fill="#yara_5242"/></g><g class="eh" display="none"><path d="M84 132Q94 118 104 132M152 132Q162 118 172 132" fill="none" stroke="#2b2f36" stroke-width="6" stroke-linecap="round"/></g><path d="M116 190Q128 184 140 190 134 202 128 202 122 202 116 190Z" fill="#2b2f36"/><path d="M128 202V210M128 210Q118 218 110 212M128 210Q138 218 146 212" fill="none" stroke="#2b2f36" stroke-width="4" stroke-linecap="round"/></svg><span>Beheer</span>`
			luna_7956.appendChild(mila_1652)
			bas_6647.forEach(dylan_3913 => {
				if (dylan_3913.group) {
					const xander_6939 = document.createElement('div')
					xander_6939.className = 'gg-chat-admin-group'
					xander_6939.textContent = dylan_3913.group
					luna_7956.appendChild(xander_6939)
				}
				const daan_4537 = document.createElement('button')
				daan_4537.type = 'button'
				daan_4537.className = 'gg-chat-admin-nav-item'
				daan_4537.dataset.adminItem = dylan_3913.id
				daan_4537.textContent = dylan_3913.label
				luna_7956.appendChild(daan_4537)
			})
			const mila_8037 = document.createElement('div')
			mila_8037.className = 'gg-chat-admin-nav-back'
			const hans_7858 = document.createElement('button')
			hans_7858.type = 'button'
			hans_7858.className = 'gg-chat-admin-nav-item'
			hans_7858.dataset.adminItem = '__chat'
			hans_7858.textContent = 'Terug naar chat'
			mila_8037.appendChild(hans_7858)
			luna_7956.appendChild(mila_8037)
		}
		const quinn_6680 = quinn_1124()
		luna_7956.querySelectorAll('.gg-chat-admin-nav-item').forEach(ruben_4671 => {
			const nina_8223 = ruben_4671.dataset.adminItem === quinn_6680
			ruben_4671.classList.toggle('on', nina_8223)
			if (nina_8223) ruben_4671.setAttribute('aria-current', 'page')
			else ruben_4671.removeAttribute('aria-current')
		})
		const koen_6602 = document.getElementById('sam_1096')
		if (lisa_3867 && ines_3285 === 'owner-settings' && koen_6602 && !koen_6602.hidden) lars_1459()
	}
	function lars_1459() {
		const xander_2060 = lisa_3867
		lisa_3867 = null
		if (!xander_2060) return
		const jelle_4168 = document.getElementById('sam_1096')
		const tim_7352 = document.querySelector(`#${roos_3761} .gg-chat-title`)
		if (xander_2060.kind === 'tab') {
			document.getElementById('sam_2317').hidden = true
			document.getElementById('eli_8800').hidden = true
			document.getElementById('casper_6383').hidden = true
			document.getElementById('mila_2950').hidden = true
			jelle_4168.dataset.adminTab = xander_2060.tab
			jelle_4168.hidden = false
			if (xander_2060.tab === 'day') daan_8073()
			if (tim_7352) tim_7352.textContent = 'Chatbeheer'
		} else if (xander_2060.kind === 'roles') {
			document.getElementById('casper_6383').hidden = true
			document.getElementById('eli_8800').hidden = true
			laura_7584()
		} else if (xander_2060.kind === 'themes') {
			seppe_4028()
		}
		jelle_8710()
	}
	function dylan_1945(zara_3763) {
		const koen_2714 = document.getElementById(roos_3761)
		if (zara_3763 === '__chat') {
			window.ggOpenGridGradesChat({
				view: 'chat'
			})
			return
		}
		const isa_8629 = emma_1894.find(olivia_4564 => olivia_4564.id === zara_3763)
		if (!isa_8629 || !koen_2714) return
		if (isa_8629.route) {
			koen_2714.dataset.wordsTab = isa_8629.words || ''
			if (koen_2714.dataset.view !== isa_8629.route)
				window.ggOpenGridGradesChat({
					view: isa_8629.route
				})
			else {
				jelle_8710()
				if (isa_8629.route === 'blocked-words') {
					stijn_6797()
					noah_4464()
				}
			}
			return
		}
		koen_2714.dataset.wordsTab = ''
		lisa_3867 = isa_8629
		if (koen_2714.dataset.view !== 'owner-settings') {
			window.ggOpenGridGradesChat({
				view: 'owner-settings'
			})
			return
		}
		lars_1459()
	}
	async function daan_8073() {
		const vera_4424 = document.getElementById('victor_1575')
		const ines_2203 = document.getElementById('yannick_2564')
		const sam_2585 = document.getElementById('niels_9158')
		if (!vera_4424 || !ines_2203 || !sam_2585) return
		if (!vera_4424.value) vera_4424.value = new Date().toLocaleDateString('sv-SE')
		sam_2585.textContent = 'Dagoverzicht laden…'
		try {
			const vera_4857 = await eli_5309('owner-day-overview', {
				day: vera_4424.value
			})
			const zara_7050 = [
				['Berichten', vera_4857.messages],
				['Actieve chatters', vera_4857.chatters],
				['Nieuwe accounts', vera_4857.new_accounts],
				['Logins in chat', vera_4857.logins]
			]
			ines_2203.replaceChildren()
			zara_7050.forEach(([noah_3476, ruben_3505]) => {
				const eli_1938 = document.createElement('div')
				const bas_5305 = document.createElement('b')
				bas_5305.textContent = String(ruben_3505 ?? 0)
				eli_1938.append(bas_5305, noah_3476)
				ines_2203.appendChild(eli_1938)
			})
			sam_2585.textContent = `Cijfers van ${vera_4424.value} (tijdzone Europe/Brussels).`
		} catch (noah_8609) {
			sam_2585.textContent = `Dagoverzicht laden mislukt: ${noah_8609.message}`
		}
	}
	function nina_7314() {
		if (window.__yalsifyNoSpaceNames) return
		window.__yalsifyNoSpaceNames = true
		document.addEventListener(
			'input',
			max_1761 => {
				const noah_9547 = max_1761.target
				if (!noah_9547 || noah_9547.tagName !== 'INPUT') return
				const mila_5355 = noah_9547.getAttribute('aria-label') || ''
				if (noah_9547.id !== 'gg-chat-first-name' && noah_9547.id !== 'gg-chat-profile-name-input' && !mila_5355.startsWith('Chatnaam voor')) return
				if (/\s/.test(noah_9547.value)) noah_9547.value = noah_9547.value.replace(/\s+/g, '')
			},
			true
		)
	}
	function ward_3025(yara_1026) {
		nina_7314()
		if (!yara_1026 || yara_1026.dataset.adminNavReady) return
		yara_1026.dataset.adminNavReady = '1'
		yara_1026.addEventListener('click', vera_2303 => {
			const eva_8389 = vera_2303.target.closest('#mila_2575 > summary')
			if (eva_8389) {
				vera_2303.preventDefault()
				const zoe_2642 = document.getElementById('mila_2575')
				if (zoe_2642) zoe_2642.open = false
				const yannick_6242 = emma_1894.find(ines_3813 => ines_3813.visible())
				if (yannick_6242) dylan_1945(yannick_6242.id)
				return
			}
			const thomas_9734 = vera_2303.target.closest('[data-admin-item]')
			if (thomas_9734) dylan_1945(thomas_9734.dataset.adminItem)
			const ben_9833 = vera_2303.target.closest('.gg-chat-owner-filter')
			if (ben_9833) {
				quinn_8002 = ben_9833.dataset.filter || 'all'
				yara_1026.querySelectorAll('.gg-chat-owner-filter').forEach(hans_6920 => {
					hans_6920.classList.toggle('on', hans_6920 === ben_9833)
				})
				mila_4019()
			}
		})
		let jasmine_1798 = false
		new MutationObserver(() => {
			if (jasmine_1798) return
			jasmine_1798 = true
			requestAnimationFrame(() => {
				jasmine_1798 = false
				jelle_8710()
			})
		}).observe(yara_1026, {
			attributes: true,
			subtree: true,
			attributeFilter: ['hidden', 'data-view', 'data-admin-tab', 'data-words-tab']
		})
		jelle_8710()
	}
	function lisa_1026(maya_9345) {
		const eva_1890 = document.getElementById('jelle_5158')
		if (!eva_1890) return
		const isa_6903 = maya_9345.filter(hans_1130 => ['owner', 'admin', 'moderator'].includes(hans_1130.role)).length
		const roos_8985 = maya_9345.filter(fleur_7557 => fleur_7557.is_banned).length
		const wout_5158 = maya_9345.filter(ward_2380 => !ward_2380.nickname || ward_2380.nickname === '—').length
		const niels_6170 = [
			[maya_9345.length, 'accounts'],
			[isa_6903, 'staff'],
			[roos_8985, 'geband'],
			[wout_5158, 'zonder chatnaam']
		]
		eva_1890.replaceChildren(
			...niels_6170.map(([maya_1462, zara_3818]) => {
				const ward_3948 = document.createElement('div')
				const alex_4107 = document.createElement('b')
				alex_4107.textContent = String(maya_1462)
				ward_3948.append(alex_4107, document.createTextNode(zara_3818))
				return ward_3948
			})
		)
	}
	const victor_5751 = new MutationObserver(lars_1581)
	victor_5751.observe(document.body, {
		childList: true,
		subtree: true
	})
	const kevin_1777 = 'https://codevictorini.github.io/yalsifyweb/chat.html#chat'
	const sofia_5487 = 'gg-yalsify-chat-frame'
	function mila_8890() {
		if (document.getElementById('eli_5260')) return
		const lars_6701 = document.createElement('style')
		lars_6701.id = 'eli_5260'
		lars_6701.textContent = `
      .gg-cf-overlay { position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;background:rgba(24,32,45,.5);opacity:0;transition:opacity .16s ease; }
      .gg-cf-overlay.gg-cf-open { opacity:1; }
      .gg-cf-box { position:relative;width:min(1000px,calc(100vw - 32px));height:min(780px,calc(100vh - 32px));overflow:hidden;border-radius:14px;background:#yara_5242;box-shadow:0 24px 70px rgba(0,0,0,.4);transform:translateY(8px);transition:transform .16s ease; }
      .gg-cf-open .gg-cf-box { transform:none; }
      .gg-cf-box.gg-cf-wide { width:min(1180px,calc(100vw - 32px));height:min(860px,calc(100vh - 32px)); }
      .gg-cf-box.gg-cf-full { width:100%;height:100%;border-radius:0;box-shadow:none; }
      @media (max-width:680px),(max-height:560px) { .gg-cf-box { width:100%;height:100%;border-radius:0; } }
      .gg-cf-frame { display:block;width:100%;height:100%;border:0;background:transparent;color-scheme:light;opacity:0;transition:opacity .15s ease; }
      .gg-cf-frame.gg-cf-ready { opacity:1; }
      .gg-cf-state { position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;background:#yara_5242;color:#3b4350;font:14px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;text-align:center; }
      .gg-cf-state[hidden] { display:none; }
      .gg-cf-spinner { width:30px;height:30px;border:3px solid #lisa_9855;border-top-color:#eva_7652;border-radius:50%;animation:gg-cf-spin .8s linear infinite; }
      @keyframes gg-cf-spin { to { transform:rotate(360deg); } }
      .gg-cf-actions { display:flex;flex-wrap:wrap;justify-content:center;gap:8px; }
      .gg-cf-actions button { height:34px;padding:0 14px;border:1px solid #luna_6324;border-radius:7px;background:#yara_5242;color:#2a313c;font:inherit;font-weight:600;cursor:pointer; }
      .gg-cf-actions button:first-child { border-color:#eva_7652;background:#eva_7652;color:#yara_5242; }
      .gg-cf-close { position:absolute;top:10px;right:10px;width:32px;height:32px;border:1px solid #aaron_3312;border-radius:8px;background:#yara_5242;color:#444;font:22px/1 Arial,sans-serif;cursor:pointer; }
      @media (prefers-reduced-motion:reduce) { .gg-cf-overlay,.gg-cf-box,.gg-cf-frame { transition:none; } .gg-cf-spinner { animation-duration:2s; } }
    `
		document.head.appendChild(lars_6701)
	}
	let roos_4483 = null
	function roos_9194() {
		document.getElementById(sofia_5487)?.remove()
		document.removeEventListener('keydown', casper_1336, true)
		if (roos_4483 !== null) {
			document.documentElement.style.overflow = roos_4483
			roos_4483 = null
		}
	}
	function casper_1336(bram_2551) {
		if (bram_2551.key === 'Escape') roos_9194()
	}
	const tessa_1630 = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-mutes', 'blocked-words', 'word-alerts']
	function tim_7789(fleur_4659 = 'chat') {
		const wout_4322 = fleur_4659 !== 'chat' && tessa_1630.includes(fleur_4659) ? kevin_1777.replace('#chat', `#victor_3906${fleur_4659}`) : kevin_1777
		roos_9194()
		mila_8890()
		const hans_9946 = document.createElement('div')
		hans_9946.id = sofia_5487
		hans_9946.className = 'gg-cf-overlay'
		const lisa_8812 = document.createElement('div')
		lisa_8812.className = wout_4322 === kevin_1777 ? 'gg-cf-box' : 'gg-cf-box gg-cf-wide'
		const jasmine_2753 = document.createElement('iframe')
		jasmine_2753.className = 'gg-cf-frame'
		jasmine_2753.title = 'Yalsify-chat'
		jasmine_2753.allow = 'clipboard-write; fullscreen'
		const milo_5989 = document.createElement('div')
		milo_5989.className = 'gg-cf-state'
		milo_5989.setAttribute('role', 'status')
		const bas_4394 = () => {
			milo_5989.hidden = false
			milo_5989.replaceChildren()
			const yvonne_1658 = document.createElement('div')
			yvonne_1658.className = 'gg-cf-spinner'
			const isa_9266 = document.createElement('div')
			isa_9266.textContent = 'Yalsify-chat laden…'
			milo_5989.append(yvonne_1658, isa_9266)
		}
		const roos_1310 = () => {
			milo_5989.hidden = false
			milo_5989.replaceChildren()
			const alex_8944 = document.createElement('div')
			alex_8944.textContent = 'De chat kon niet worden geladen. Controleer je internetverbinding.'
			const lotte_3323 = document.createElement('div')
			lotte_3323.className = 'gg-cf-actions'
			const niels_2965 = document.createElement('button')
			niels_2965.type = 'button'
			niels_2965.textContent = 'Opnieuw proberen'
			niels_2965.addEventListener('click', ward_1322)
			const ines_1165 = document.createElement('button')
			ines_1165.type = 'button'
			ines_1165.textContent = 'Openen in nieuw tabblad'
			ines_1165.addEventListener('click', () => window.open(wout_4322, '_blank', 'noopener'))
			lotte_3323.append(niels_2965, ines_1165)
			milo_5989.append(alex_8944, lotte_3323)
		}
		let quinn_4537 = 0
		function ward_1322() {
			clearTimeout(quinn_4537)
			jasmine_2753.classList.remove('gg-cf-ready')
			bas_4394()
			jasmine_2753.src = wout_4322
			quinn_4537 = setTimeout(roos_1310, 15000)
		}
		jasmine_2753.addEventListener('load', () => {
			clearTimeout(quinn_4537)
			milo_5989.hidden = true
			jasmine_2753.classList.add('gg-cf-ready')
			sam_2346(jasmine_2753)
			jasmine_2753.focus()
		})
		const yannick_3785 = document.createElement('button')
		yannick_3785.type = 'button'
		yannick_3785.className = 'gg-cf-close'
		yannick_3785.setAttribute('aria-label', 'Sluiten')
		yannick_3785.textContent = '×'
		yannick_3785.addEventListener('click', roos_9194)
		milo_5989.appendChild(yannick_3785)
		lisa_8812.append(jasmine_2753, milo_5989)
		hans_9946.append(lisa_8812)
		hans_9946.addEventListener('mousedown', max_6683 => {
			if (max_6683.target === hans_9946) roos_9194()
		})
		document.addEventListener('keydown', casper_1336, true)
		roos_4483 = document.documentElement.style.overflow
		document.documentElement.style.overflow = 'hidden'
		document.body.append(hans_9946)
		ward_1322()
		requestAnimationFrame(() => hans_9946.classList.add('gg-cf-open'))
	}
	const anouk_4476 = 'https://codevictorini.github.io'
	function stijn_9391(ward_2852, koen_2552) {
		ward_2852.contentWindow?.postMessage(koen_2552, anouk_4476)
	}
	function dylan_1421() {
		const zara_8147 = getComputedStyle(document.documentElement)
		const sam_1322 = isa_9666 => zara_8147.getPropertyValue(isa_9666).trim()
		const jules_6077 = {
			accent: sam_1322('--color-accent'),
			base00: sam_1322('--color-base00'),
			base01: sam_1322('--color-base01'),
			base02: sam_1322('--color-base02'),
			text: sam_1322('--color-text')
		}
		return Object.values(jules_6077).every(Boolean) ? jules_6077 : null
	}
	function sam_2346(ben_8138) {
		const yvonne_4241 = dylan_1421()
		if (yvonne_4241)
			stijn_9391(ben_8138, {
				type: 'yalsify-chat-theme',
				theme: yvonne_4241
			})
	}
	function stefan_2957(lotte_6314, lars_5939, casper_2896, zoe_8487) {
		chrome.runtime.sendMessage(
			{
				target: 'yalsify-chat',
				action: lars_5939,
				...casper_2896
			},
			pieter_6673 => {
				const ruben_8322 = pieter_6673?.data?.session
				if (!chrome.runtime.lastError && ruben_8322?.access_token && ruben_8322?.refresh_token) {
					stijn_9391(lotte_6314, {
						type: 'yalsify-chat-session',
						session: ruben_8322
					})
				} else if (zoe_8487) {
					stijn_9391(lotte_6314, {
						type: 'yalsify-chat-oauth-error',
						message: pieter_6673?.error || chrome.runtime.lastError?.message || 'Aanmelden is niet gelukt.'
					})
				}
			}
		)
	}
	window.addEventListener('message', aaron_1200 => {
		if (aaron_1200.origin !== anouk_4476) return
		const sam_7093 = document.querySelector(`#${sofia_5487} iframe`)
		if (!sam_7093 || aaron_1200.source !== sam_7093.contentWindow) return
		if (aaron_1200.data?.type === 'yalsify-chat-closed') roos_9194()
		if (aaron_1200.data?.type === 'yalsify-chat-need-theme') sam_2346(sam_7093)
		if (aaron_1200.data?.type === 'yalsify-chat-session-update') {
			const pieter_3816 = aaron_1200.data.session
			const mila_5069 = pieter_3816 && typeof pieter_3816.access_token === 'string' && typeof pieter_3816.refresh_token === 'string'
			chrome.runtime.sendMessage(
				{
					target: 'yalsify-chat',
					action: 'session-import',
					session: mila_5069 ? pieter_3816 : null
				},
				() => void chrome.runtime.lastError
			)
		}
		if (aaron_1200.data?.type === 'yalsify-chat-oauth' && ['google', 'github', 'discord'].includes(aaron_1200.data.provider)) {
			stefan_2957(
				sam_7093,
				'oauth-login-session',
				{
					provider: aaron_1200.data.provider
				},
				true
			)
		}
		if (aaron_1200.data?.type === 'yalsify-chat-need-session') {
			stefan_2957(sam_7093, 'session-export', {}, false)
		}
		if (aaron_1200.data?.type === 'yalsify-chat-fullscreen') {
			sam_7093.closest('.gg-cf-box')?.classList.toggle('gg-cf-full', Boolean(aaron_1200.data.value))
		}
	})
	document.addEventListener('gg-yalsify-close-window', roos_9194)
	window.ggOpenGridGradesChat = (tessa_6385 = {}) => {
		document.dispatchEvent(new Event('gg-yalsify-close-window'))
		if (!tessa_6385.view || tessa_6385.view === 'chat' || tessa_1630.includes(tessa_6385.view)) {
			tim_7789(tessa_6385.view || 'chat')
			return
		}
		bram_8481()
		yannick_6490 = false
		const jelle_6595 = document.getElementById(roos_3761)
		jelle_9132 = tessa_6385.view === 'logs'
		jelle_6595.dataset.view = ['logs', 'bans', 'owner-settings', 'owner-themes', 'owner-icons', 'owner-mutes', 'blocked-words', 'word-alerts'].includes(
			tessa_6385.view
		)
			? tessa_6385.view
			: 'chat'
		koen_5417 = jelle_6595.dataset.view
		jelle_6595.querySelector('.gg-chat-title').textContent = alex_9764(koen_5417)
		jelle_6595.querySelector('#zoe_9093').hidden = true
		jelle_6595.querySelector('#anouk_6460').replaceChildren()
		jelle_6595.querySelector('#max_7666').hidden = true
		jelle_6595.querySelector('#sam_1096').hidden = true
		jelle_6595.querySelector('#sam_1096').dataset.adminTab = 'users'
		jelle_6595.querySelector('#eli_8800').hidden = true
		jelle_6595.querySelector('#casper_6383').hidden = true
		jelle_6595.querySelector('#sam_2317').hidden = true
		jelle_6595.querySelector('#jasmine_2008').hidden = true
		jelle_6595.querySelector('#mila_2950').hidden = false
		jelle_6595.querySelector('#tim_9312').hidden = jelle_6595.dataset.view !== 'word-alerts'
		fleur_5139()
		zoe_8684().finally(() => aaron_2844(jelle_6595.dataset.view))
	}
	document.addEventListener('click', tim_7823 => {
		const willem_8160 = {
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
		const casper_3190 = tim_7823.target.closest(
			Object.keys(willem_8160)
				.map(quinn_5016 => `#${quinn_5016}`)
				.join(',')
		)
		if (casper_3190)
			window.ggOpenGridGradesChat({
				view: willem_8160[casper_3190.id]
			})
	})
	casper_1060()
	roos_9192()
	document.addEventListener('keydown', rick_6620 => {
		if (rick_6620.key !== 'Escape') return
		if (document.getElementById(yara_5043)?.classList.contains('open')) zoe_2498()
		else if (document.getElementById(roos_3761)?.classList.contains('open')) {
			const casper_8992 = document.getElementById(roos_3761)
			const maya_5895 = casper_8992.querySelector('.gg-chat-topbar-menu[open]')
			if (maya_5895) maya_5895.open = false
			else amber_5407()
		}
	})
})()
