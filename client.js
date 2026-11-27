window.__ModuleLoader__.load({
  id: '@local/valorant-lookup',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const API = 'https://valorant-api.com/v1';
    const SOURCE = 'valorant-api.com';
    const LINEUPS_CDN = 'https://cdn.jsdelivr.net/gh/Tsukiiiiiovo/valo-lookup@main/data/lineups.json';
    const LINEUPS_RAW = 'https://raw.githubusercontent.com/Tsukiiiiiovo/valo-lookup/main/data/lineups.json';
    const API_BASE = 'https://valorant-lookup-api.tsukiiiiiovo.workers.dev';
    const TTL = 10 * 60 * 1000;
    const TIMEOUT = 15000;
    const POLL = 5000;
    const SLOT_KEY = { Grenade: 'C', Ability1: 'Q', Ability2: 'E', Ultimate: 'X', Passive: 'P' };

    const ZH = {
      open: 'Valorant 道具',
      title: 'Valorant 道具查詢',
      searchAgents: '搜尋特務、技能或角色',
      searchMaps: '搜尋地圖、區域或報點',
      searchLineups: '搜尋地圖、特務或點位',
      tabAgents: '特務技能',
      tabMaps: '地圖報點',
      tabLineups: '點位教學',
      refresh: '重新整理',
      close: '關閉',
      loading: '正在從雲端讀取資料…',
      refreshing: '更新中…',
      error: '讀取失敗，請確認網路後重試。',
      timeout: '連線逾時，請再試一次。',
      partial: '部分資料讀取失敗，已顯示上一次的內容。',
      retry: '重試',
      empty: '沒有符合的結果。',
      count: '{0} 個報點',
      updated: '{0} · 更新於 {1}',
      hint: '按 Esc 關閉',
      lineupsLoading: '正在讀取點位資料…',
      lineupsError: '點位資料讀取失敗。',
      lineupsEmpty: '目前還沒有點位資料。',
      lineupsNoMatch: '沒有符合的點位。',
      autoUpdate: '自動更新',
      demo: '示範',
      playClip: '播放片段',
      playClipShort: '播放',
      watchFull: '看完整影片',
      watchClip: '另開視窗播放',
      noVideo: '這個點位還沒有影片。在 data/lineups.json 填 video.id 就會顯示。',
      clipRange: '片段 {0}',
      justNow: '剛剛',
      signIn: '登入',
      signOut: '登出',
      contribute: '投稿點位',
      mySubmissions: '我的投稿',
      backToList: '回列表',
      authTitle: '登入或註冊',
      email: 'Email',
      password: '密碼（至少 8 碼）',
      registerAction: '註冊新帳號',
      loginAction: '登入',
      authInvalid: '請填寫 Email 與至少 8 碼的密碼。',
      authFailed: '驗證失敗：',
      ipLimit: '這個 IP 已經註冊過帳號，請直接登入。',
      needLogin: '請先登入才能投稿。',
      submitTitle: '新增點位',
      fieldTitle: '標題',
      fieldMap: '地圖',
      fieldSite: '區域',
      fieldAgent: '特務',
      fieldAbility: '技能',
      fieldSteps: '步驟（一行一步）',
      fieldVideo: '影片 ID（YouTube / Bilibili，可留空）',
      fieldStart: '開始秒數',
      fieldEnd: '結束秒數',
      fieldFull: '完整影片網址',
      send: '送出',
      submitInvalid: '請填標題（至少 3 字）與至少一個步驟。',
      submitDone: '已送出，等待審核。',
      statusPending: '待審核',
      statusApproved: '已通過',
      statusRejected: '已退回',
      noMine: '還沒有投稿。',
      community: '社群',
      refreshLoginNote: '重新整理頁面後需要重新登入。',
      review: '審核',
      reviewTitle: '待審投稿',
      adminToken: '管理金鑰',
      adminLoad: '載入',
      adminDenied: '金鑰不正確。',
      adminEmpty: '沒有待審投稿。',
      approve: '通過',
      reject: '退回',
      submittedBy: '投稿者',
      clearToken: '清除金鑰',
    };

    const EN = {
      open: 'Valorant lookup',
      title: 'Valorant lookup',
      searchAgents: 'Search agent, ability, or role',
      searchMaps: 'Search map, site, or callout',
      searchLineups: 'Search map, agent, or lineup',
      tabAgents: 'Agent abilities',
      tabMaps: 'Map callouts',
      tabLineups: 'Lineups',
      refresh: 'Refresh',
      close: 'Close',
      loading: 'Reading data from the cloud…',
      refreshing: 'Refreshing…',
      error: 'Could not load data. Check the connection and retry.',
      timeout: 'The request timed out. Try again.',
      partial: 'Some data failed to load; showing the previous content.',
      retry: 'Retry',
      empty: 'No matching results.',
      count: '{0} callouts',
      updated: '{0} · updated {1}',
      hint: 'Press Esc to close',
      lineupsLoading: 'Reading lineup data…',
      lineupsError: 'Could not load lineup data.',
      lineupsEmpty: 'No lineups yet.',
      lineupsNoMatch: 'No matching lineups.',
      autoUpdate: 'Auto refresh',
      demo: 'Demo',
      playClip: 'Play clip',
      playClipShort: 'Play',
      watchFull: 'Watch full video',
      watchClip: 'Open in new tab',
      noVideo: 'No video for this lineup yet. Set video.id in data/lineups.json.',
      clipRange: 'Clip {0}',
      justNow: 'just now',
      signIn: 'Sign in',
      signOut: 'Sign out',
      contribute: 'Submit lineup',
      mySubmissions: 'My submissions',
      backToList: 'Back',
      authTitle: 'Sign in or register',
      email: 'Email',
      password: 'Password (8+ characters)',
      registerAction: 'Create account',
      loginAction: 'Sign in',
      authInvalid: 'Enter an email and a password of at least 8 characters.',
      authFailed: 'Sign-in failed: ',
      ipLimit: 'An account already exists for this IP; sign in instead.',
      needLogin: 'Sign in before submitting.',
      submitTitle: 'New lineup',
      fieldTitle: 'Title',
      fieldMap: 'Map',
      fieldSite: 'Site',
      fieldAgent: 'Agent',
      fieldAbility: 'Ability',
      fieldSteps: 'Steps (one per line)',
      fieldVideo: 'Video id (YouTube / Bilibili, optional)',
      fieldStart: 'Start (s)',
      fieldEnd: 'End (s)',
      fieldFull: 'Full video URL',
      send: 'Send',
      submitInvalid: 'Enter a title (3+ characters) and at least one step.',
      submitDone: 'Sent. Waiting for review.',
      statusPending: 'Pending',
      statusApproved: 'Approved',
      statusRejected: 'Rejected',
      noMine: 'No submissions yet.',
      community: 'Community',
      refreshLoginNote: 'Reloading the page signs you out.',
      review: 'Review',
      reviewTitle: 'Pending submissions',
      adminToken: 'Admin token',
      adminLoad: 'Load',
      adminDenied: 'The token is not valid.',
      adminEmpty: 'Nothing pending.',
      approve: 'Approve',
      reject: 'Reject',
      submittedBy: 'By',
      clearToken: 'Clear token',
    };

    let lang = 'zh-TW';
    let ui = ZH;
    let cache = null;

    function t(key) {
      const args = Array.prototype.slice.call(arguments, 1);
      const text = (ui && ui[key]) || ZH[key] || key;
      return text.replace(/\{(\d+)\}/g, function (match, index) {
        const value = args[Number(index)];
        return value === undefined ? match : String(value);
      });
    }

    function clean(value) {
      return String(value == null ? '' : value)
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function clock(seconds) {
      const total = Math.max(0, Math.floor(Number(seconds) || 0));
      const minutes = Math.floor(total / 60);
      const rest = total % 60;
      return minutes + ':' + (rest < 10 ? '0' : '') + rest;
    }

    function normalizeAgents(body) {
      const list = body && Array.isArray(body.data) ? body.data : [];
      return list
        .filter((agent) => agent && agent.isPlayableCharacter !== false)
        .map((agent) => ({
          id: agent.uuid,
          name: agent.displayName || '',
          role: (agent.role && agent.role.displayName) || '',
          abilities: (Array.isArray(agent.abilities) ? agent.abilities : [])
            .filter((ability) => ability && ability.displayName)
            .map((ability) => ({
              key: SLOT_KEY[ability.slot] || '',
              name: ability.displayName,
              desc: clean(ability.description),
            })),
        }))
        .filter((agent) => agent.name)
        .sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
    }

    function normalizeMaps(body) {
      const list = body && Array.isArray(body.data) ? body.data : [];
      return list
        .filter((map) => map && Array.isArray(map.callouts) && map.callouts.length > 0)
        .map((map) => {
          const groups = new Map();
          for (const callout of map.callouts) {
            const site = callout.superRegionName || map.displayName;
            if (!groups.has(site)) groups.set(site, []);
            const names = groups.get(site);
            if (callout.regionName && !names.includes(callout.regionName)) names.push(callout.regionName);
          }
          return {
            id: map.uuid,
            name: map.displayName || '',
            sites: [...groups.entries()]
              .filter((entry) => entry[1].length > 0)
              .map(([site, callouts]) => ({ site, callouts })),
          };
        })
        .filter((map) => map.name && map.sites.length > 0)
        .sort((a, b) => a.name.localeCompare(b.name, 'zh-Hant'));
    }

    function normalizeLineups(body) {
      const list = body && Array.isArray(body.lineups) ? body.lineups : [];
      const seen = new Set();
      return list
        .filter((entry) => entry && (entry.title || entry.id))
        .map((entry, index) => {
          const id = String(entry.id || 'lineup-' + index);
          const steps = Array.isArray(entry.steps)
            ? entry.steps.map(clean).filter(Boolean)
            : String(entry.steps || '')
                .split(/\r?\n/)
                .map(clean)
                .filter(Boolean);
          const video = entry.video && typeof entry.video === 'object' ? entry.video : {};
          const videoId = String(video.id || '').trim();
          const explicitProvider = String(video.provider || '').toLowerCase();
          return {
            id,
            title: clean(entry.title) || id,
            map: clean(entry.map),
            site: clean(entry.site),
            agent: clean(entry.agent),
            ability: clean(entry.ability),
            steps,
            demo: !!entry.demo,
            video: {
              provider: explicitProvider || (/^BV[0-9A-Za-z]{10}$/.test(videoId) ? 'bilibili' : videoId ? 'youtube' : ''),
              id: videoId,
              start: Number(video.start) || 0,
              end: Number(video.end) || 0,
              full: String(video.full || '').trim(),
            },
          };
        })
        .filter((entry) => {
          if (seen.has(entry.id)) return false;
          seen.add(entry.id);
          return true;
        });
    }

    async function fetchJson(url, signal) {
      const response = await fetch(url, { headers: { accept: 'application/json' }, signal, cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    }

    async function loadAll(force, signal) {
      if (!force && cache && cache.key === lang && Date.now() - cache.at < TTL) return cache;
      const query = '?language=' + encodeURIComponent(lang);
      const results = await Promise.allSettled([
        fetchJson(API + '/agents' + query + '&isPlayableCharacter=true', signal),
        fetchJson(API + '/maps' + query, signal),
      ]);
      if (signal && signal.aborted) throw new Error('aborted');
      const agents = results[0].status === 'fulfilled' ? normalizeAgents(results[0].value) : null;
      const maps = results[1].status === 'fulfilled' ? normalizeMaps(results[1].value) : null;
      if (!agents && !maps) {
        throw results[0].reason || results[1].reason || new Error('no data');
      }
      const previous = cache && cache.key === lang ? cache : null;
      cache = {
        key: lang,
        at: Date.now(),
        agents: agents || (previous ? previous.agents : []),
        maps: maps || (previous ? previous.maps : []),
        partial: !agents || !maps,
      };
      return cache;
    }

    async function fetchRepoLineups(signal) {
      const stamp = '?t=' + Date.now();
      const urls = [LINEUPS_CDN + stamp, LINEUPS_RAW + stamp];
      let lastError = null;
      for (const url of urls) {
        try {
          const body = await fetchJson(url, signal);
          return { entries: normalizeLineups(body), updatedAt: body && body.updatedAt ? String(body.updatedAt) : '' };
        } catch (error) {
          lastError = error;
        }
      }
      throw lastError || new Error('lineups unavailable');
    }

    async function fetchCommunityLineups(signal) {
      const body = await fetchJson(API_BASE + '/api/lineups', signal);
      return normalizeLineups(body).map(function (entry) {
        return { ...entry, source: 'community' };
      });
    }

    function resolveLanguage(ctx) {
      try {
        const locale = ctx.get('locale');
        if (!locale || typeof locale.getSnapshot !== 'function') return 'zh-TW';
        const snapshot = locale.getSnapshot();
        const raw =
          (snapshot && snapshot.locale) ||
          (snapshot && snapshot.id) ||
          (snapshot && snapshot.language) ||
          '';
        const id = typeof raw === 'string' ? raw : (raw && (raw.id || raw.locale || raw.language)) || '';
        return /^en/i.test(String(id)) ? 'en-US' : 'zh-TW';
      } catch {
        return 'zh-TW';
      }
    }

    const CSS = `
.dsv-pill { position: fixed; right: 18px; bottom: 18px; pointer-events: auto; display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px 7px 10px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 12px; line-height: 1; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.18); transition: border-color .15s ease; }
.dsv-pill:hover { border-color: var(--dsw-alias-border-l2); }
.dsv-pill:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dsv-pill-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-brand-primary); }
.dsv-panel { position: fixed; right: 18px; bottom: 64px; width: 404px; max-width: calc(100vw - 36px); height: min(600px, calc(100vh - 110px)); display: flex; flex-direction: column; pointer-events: auto; border: 1px solid var(--dsw-alias-border-l2); border-radius: 14px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; box-shadow: 0 16px 48px rgba(0,0,0,0.3); overflow: hidden; }
.dsv-head { display: flex; align-items: center; gap: 6px; padding: 12px 10px 8px 14px; }
.dsv-title { flex: 1; min-width: 0; font-size: 13px; font-weight: 600; }
.dsv-icon-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border-radius: 7px; border: 1px solid transparent; background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 12px; line-height: 1; cursor: pointer; }
.dsv-icon-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dsv-icon-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsv-icon-btn[disabled] { opacity: .45; cursor: default; }
.dsv-search { margin: 0 12px 8px; display: flex; align-items: center; gap: 8px; padding: 7px 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--dsw-alias-bg-layer-1); }
.dsv-search:focus-within { border-color: var(--dsw-alias-brand-primary); }
.dsv-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 13px; }
.dsv-search input::placeholder { color: var(--dsw-alias-label-secondary); }
.dsv-tabs { display: flex; gap: 6px; padding: 0 12px 8px; }
.dsv-tab { flex: 1; padding: 6px 6px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 12px; cursor: pointer; white-space: nowrap; }
.dsv-tab[aria-pressed="true"] { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dsv-tab:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsv-tools { display: flex; flex-direction: column; gap: 6px; padding: 0 12px 6px; color: var(--dsw-alias-label-secondary); font-size: 11px; }
.dsv-tools-line { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.dsv-mini { padding: 3px 8px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 11px; cursor: pointer; }
.dsv-mini:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.dsv-mini:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsv-who { color: var(--dsw-alias-label-secondary); font-size: 11px; max-width: 92px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsv-form { display: flex; flex-direction: column; gap: 8px; padding: 4px 4px 10px; }
.dsv-field { display: flex; flex-direction: column; gap: 3px; }
.dsv-field-label { color: var(--dsw-alias-label-secondary); font-size: 11px; }
.dsv-input, .dsv-textarea { width: 100%; box-sizing: border-box; padding: 6px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 12px; }
.dsv-input:focus, .dsv-textarea:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
.dsv-textarea { min-height: 76px; resize: vertical; }
.dsv-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.dsv-actions { display: flex; align-items: center; gap: 6px; }
.dsv-primary { padding: 6px 14px; border-radius: 8px; border: 1px solid var(--dsw-alias-brand-primary); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 12px; cursor: pointer; }
.dsv-primary[disabled] { opacity: .55; cursor: default; }
.dsv-primary:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsv-form-error { color: var(--dsw-alias-state-error-primary); font-size: 11px; line-height: 1.5; }
.dsv-form-ok { color: var(--dsw-alias-state-success-primary); font-size: 11px; line-height: 1.5; }
.dsv-pill-status { flex: none; padding: 1px 6px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 10px; }
.dsv-pill-status[data-status="approved"] { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.dsv-pill-status[data-status="rejected"] { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
.dsv-toggle { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
.dsv-toggle input { accent-color: var(--dsw-alias-brand-primary); }
.dsv-body { flex: 1; overflow-y: auto; padding: 2px 8px 10px; }
.dsv-status { padding: 28px 16px; text-align: center; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.dsv-banner { display: flex; align-items: center; gap: 8px; margin: 2px 4px 8px; padding: 7px 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.5; }
.dsv-banner-error { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.dsv-banner-text { flex: 1; min-width: 0; }
.dsv-retry { flex: none; padding: 4px 10px; border-radius: 7px; border: 1px solid var(--dsw-alias-border-l2); background: transparent; color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 12px; cursor: pointer; }
.dsv-retry:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dsv-row { border-radius: 10px; }
.dsv-row + .dsv-row { margin-top: 2px; }
.dsv-row-head { width: 100%; display: flex; align-items: center; gap: 8px; padding: 9px 10px; border: 0; border-radius: 10px; background: transparent; color: inherit; font-family: inherit; font-size: 13px; text-align: left; cursor: pointer; }
.dsv-row-head:hover { background: var(--dsw-alias-bg-layer-2); }
.dsv-row-head:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.dsv-row-name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.dsv-badge { flex: none; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.4; }
.dsv-keys { flex: 1; min-width: 0; text-align: right; color: var(--dsw-alias-label-secondary); font-size: 11px; letter-spacing: .06em; }
.dsv-abilities { padding: 0 10px 8px; }
.dsv-ability { display: flex; gap: 9px; padding: 7px 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1); }
.dsv-ability + .dsv-ability { margin-top: 6px; }
.dsv-key { flex: none; width: 20px; height: 20px; display: inline-flex; align-items: center; justify-content: center; border-radius: 5px; border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary); font-size: 10px; font-weight: 600; }
.dsv-ability-main { min-width: 0; }
.dsv-ability-name { font-weight: 500; }
.dsv-ability-desc { margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.55; }
.dsv-sites { padding: 0 10px 10px; }
.dsv-site { padding: 8px 10px; border-radius: 8px; background: var(--dsw-alias-bg-layer-1); }
.dsv-site + .dsv-site { margin-top: 6px; }
.dsv-site-name { color: var(--dsw-alias-label-secondary); font-size: 11px; letter-spacing: .04em; }
.dsv-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px; }
.dsv-chip { padding: 3px 8px; border-radius: 6px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-size: 12px; }
.dsv-card { border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; overflow: hidden; }
.dsv-card + .dsv-card { margin-top: 6px; }
.dsv-card-head { width: 100%; display: flex; align-items: center; gap: 8px; padding: 9px 10px; border: 0; background: transparent; color: inherit; font-family: inherit; font-size: 13px; text-align: left; cursor: pointer; }
.dsv-card-head:hover { background: var(--dsw-alias-bg-layer-2); }
.dsv-card-head:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.dsv-card-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; }
.dsv-tag { flex: none; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.4; }
.dsv-tag-demo { border-color: var(--dsw-alias-state-warn-primary); color: var(--dsw-alias-state-warn-primary); }
.dsv-card-body { padding: 0 10px 10px; }
.dsv-card-meta { color: var(--dsw-alias-label-secondary); font-size: 12px; }
.dsv-steps { margin: 6px 0 8px; padding-left: 18px; color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1.6; }
.dsv-steps li + li { margin-top: 3px; }
.dsv-video { position: relative; border-radius: 8px; overflow: hidden; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); }
.dsv-video-frame { display: block; width: 100%; aspect-ratio: 16 / 9; border: 0; background: #000; }
.dsv-video-play { display: block; width: 100%; padding: 0; border: 0; background: transparent; cursor: pointer; position: relative; }
.dsv-thumb { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.dsv-play { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 6px; background: rgba(0,0,0,0.35); color: #fff; font-family: inherit; font-size: 12px; font-weight: 500; }
.dsv-video-empty { padding: 10px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.dsv-video-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; }
.dsv-link { color: var(--dsw-alias-brand-primary); text-decoration: none; font-size: 11px; }
.dsv-link:hover { text-decoration: underline; }
.dsv-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 14px; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11px; }
`;

    function VideoBlock(props) {
      const video = props.video || {};
      const id = video.id || '';
      const provider = video.provider || (id ? 'youtube' : '');
      const start = Number(video.start) || 0;
      const end = Number(video.end) || 0;
      const [playing, setPlaying] = React.useState(false);

      if (!id) {
        return h(
          'div',
          { className: 'dsv-video dsv-video-empty' },
          h('div', null, t('noVideo')),
          video.full
            ? h('a', { className: 'dsv-link', href: video.full, target: '_blank', rel: 'noreferrer' }, t('watchFull'))
            : null,
        );
      }

      const range = start || end ? clock(start) + (end ? '–' + clock(end) : '') : '';

      if (provider === 'youtube' && !playing) {
        return h(
          'button',
          {
            type: 'button',
            className: 'dsv-video dsv-video-play',
            onClick: function () { setPlaying(true); },
            'aria-label': t('playClip'),
          },
          h('img', {
            className: 'dsv-thumb',
            src: 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg',
            alt: '',
            loading: 'lazy',
          }),
          h('span', { className: 'dsv-play' }, '▶ ' + (range ? t('clipRange', range) : t('playClip'))),
        );
      }

      if (provider === 'youtube') {
        const params = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1' });
        if (start > 0) params.set('start', String(start));
        if (end > 0) params.set('end', String(end));
        const watch = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id) + (start ? '&t=' + start + 's' : '');
        return h(
          'div',
          { className: 'dsv-video' },
          h('iframe', {
            className: 'dsv-video-frame',
            src: 'https://www.youtube.com/embed/' + encodeURIComponent(id) + '?' + params.toString(),
            title: props.title || '',
            allow: 'accelerometer; encrypted-media; picture-in-picture',
            allowFullScreen: true,
            referrerPolicy: 'strict-origin-when-cross-origin',
          }),
          h(
            'div',
            { className: 'dsv-video-foot' },
            h('span', null, range ? t('clipRange', range) : ''),
            h('a', { className: 'dsv-link', href: watch, target: '_blank', rel: 'noreferrer' }, t('watchFull')),
          ),
        );
      }

      if (provider === 'bilibili') {
        const src = 'https://player.bilibili.com/player.html?bvid=' + encodeURIComponent(id) + '&autoplay=0&danmaku=0' + (start ? '&t=' + start : '');
        if (!playing) {
          return h(
            'button',
            {
              type: 'button',
              className: 'dsv-video dsv-video-play',
              onClick: function () { setPlaying(true); },
              style: { padding: '18px 10px', background: 'var(--dsw-alias-bg-layer-1)' },
            },
            h('span', { className: 'dsv-play', style: { position: 'static', background: 'transparent', color: 'var(--dsw-alias-label-primary)' } }, '▶ ' + t('playClip')),
          );
        }
        return h(
          'div',
          { className: 'dsv-video' },
          h('iframe', {
            className: 'dsv-video-frame',
            src,
            title: props.title || '',
            allowFullScreen: true,
            referrerPolicy: 'no-referrer',
          }),
          video.full
            ? h('div', { className: 'dsv-video-foot' }, h('span', null, ''), h('a', { className: 'dsv-link', href: video.full, target: '_blank', rel: 'noreferrer' }, t('watchFull')))
            : null,
        );
      }

      const link = video.full || (id.indexOf('http') === 0 ? id : '');
      return h(
        'div',
        { className: 'dsv-video dsv-video-empty' },
        h('div', null, link ? h('a', { className: 'dsv-link', href: link, target: '_blank', rel: 'noreferrer' }, t('watchClip')) : t('noVideo')),
      );
    }

    function LineupsView(props) {
      const rows = props.rows || [];
      const total = props.total || 0;
      const [view, setView] = React.useState('list');
      const [authForm, setAuthForm] = React.useState({ mode: 'login', email: '', password: '', busy: false, error: '' });
      const auth = props.auth;
      const setAuth = props.onAuth;
      const [form, setForm] = React.useState({
        title: '',
        map: '',
        site: '',
        agent: '',
        ability: '',
        steps: '',
        videoId: '',
        start: '',
        end: '',
        full: '',
      });
      const [submitState, setSubmitState] = React.useState({ busy: false, error: '', done: '' });
      const [mine, setMine] = React.useState({ busy: false, error: '', rows: [] });
      const [adminInput, setAdminInput] = React.useState('');
      const adminToken = props.adminToken;
      const setAdminToken = props.onAdminToken;
      const [admin, setAdmin] = React.useState({ busy: false, error: '', rows: [] });
      const [reviewing, setReviewing] = React.useState('');

      const inflightRef = React.useRef([]);

      const request = React.useCallback(function (path, options) {
        const controller = new AbortController();
        inflightRef.current.push(controller);
        const timer = setTimeout(function () {
          controller.abort();
        }, TIMEOUT);
        const init = Object.assign({}, options || {});
        init.signal = controller.signal;
        return fetch(API_BASE + path, init)
          .then(async function (response) {
            const raw = await response.text();
            let body = null;
            try {
              body = raw ? JSON.parse(raw) : null;
            } catch {
              body = null;
            }
            if (!response.ok) {
              const failure = new Error((body && body.error) || 'HTTP ' + response.status);
              failure.status = response.status;
              throw failure;
            }
            return body;
          })
          .catch(function (error) {
            if (error && error.name === 'AbortError') {
              const timeoutError = new Error(t('timeout'));
              timeoutError.status = 0;
              throw timeoutError;
            }
            throw error;
          })
          .finally(function () {
            clearTimeout(timer);
            inflightRef.current = inflightRef.current.filter(function (item) {
              return item !== controller;
            });
          });
      }, []);

      React.useEffect(function () {
        return function () {
          inflightRef.current.forEach(function (controller) {
            try {
              controller.abort();
            } catch {
              // ignore
            }
          });
          inflightRef.current = [];
        };
      }, []);

      const setField = function (key, value) {
        setForm(function (previous) {
          const next = { ...previous };
          next[key] = value;
          return next;
        });
      };

      const field = function (key, label, extra) {
        return h(
          'label',
          { key: key, className: 'dsv-field' },
          h('span', { className: 'dsv-field-label' }, label),
          h(
            'input',
            Object.assign(
              {
                className: 'dsv-input',
                value: form[key],
                onChange: function (event) { setField(key, event.target.value); },
              },
              extra || {},
            ),
          ),
        );
      };

      const doAuth = function (event) {
        event.preventDefault();
        if (authForm.busy) return;
        const email = authForm.email.trim();
        const password = authForm.password;
        if (!email || password.length < 8) {
          setAuthForm(function (previous) { return { ...previous, error: t('authInvalid') }; });
          return;
        }
        setAuthForm(function (previous) { return { ...previous, busy: true, error: '' }; });
        request('/api/' + (authForm.mode === 'register' ? 'register' : 'login'), {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ email, password }),
        })
          .then(function (body) {
            setAuth({ token: body.token, email: body.user.email });
            setAuthForm({ mode: 'login', email: '', password: '', busy: false, error: '' });
            setSubmitState({ busy: false, error: '', done: '' });
            setView('submit');
          })
          .catch(function (error) {
            const message = error.status === 429 ? t('ipLimit') : t('authFailed') + ' ' + error.message;
            setAuthForm(function (previous) { return { ...previous, busy: false, error: message }; });
          });
      };

      const doSubmit = function (event) {
        event.preventDefault();
        if (!auth || submitState.busy) return;
        const title = form.title.trim();
        const steps = form.steps
          .split(/\r?\n/)
          .map(function (line) { return line.trim(); })
          .filter(Boolean);
        if (title.length < 3 || !steps.length) {
          setSubmitState({ busy: false, error: t('submitInvalid'), done: '' });
          return;
        }
        setSubmitState({ busy: true, error: '', done: '' });
        request('/api/lineups', {
          method: 'POST',
          headers: { 'content-type': 'application/json', authorization: 'Bearer ' + auth.token },
          body: JSON.stringify({
            title,
            map: form.map.trim(),
            site: form.site.trim(),
            agent: form.agent.trim(),
            ability: form.ability.trim(),
            steps,
            video: {
              provider: /^BV[0-9A-Za-z]{10}$/.test(form.videoId.trim()) ? 'bilibili' : 'youtube',
              id: form.videoId.trim(),
              start: Number(form.start) || 0,
              end: Number(form.end) || 0,
              full: form.full.trim(),
            },
          }),
        })
          .then(function () {
            setSubmitState({ busy: false, error: '', done: t('submitDone') });
            setForm({ title: '', map: '', site: '', agent: '', ability: '', steps: '', videoId: '', start: '', end: '', full: '' });
            props.onRefresh();
          })
          .catch(function (error) {
            if (error.status === 401) {
              setAuth(null);
              setView('auth');
              setSubmitState({ busy: false, error: t('needLogin'), done: '' });
              return;
            }
            setSubmitState({ busy: false, error: error.message, done: '' });
          });
      };

      const loadMine = function () {
        if (!auth) {
          setView('auth');
          return;
        }
        setMine({ busy: true, error: '', rows: [] });
        setView('mine');
        request('/api/my/lineups', { headers: { authorization: 'Bearer ' + auth.token } })
          .then(function (body) {
            setMine({ busy: false, error: '', rows: (body && body.lineups) || [] });
          })
          .catch(function (error) {
            if (error.status === 401) {
              setAuth(null);
              setView('auth');
              setMine({ busy: false, error: '', rows: [] });
              return;
            }
            setMine({ busy: false, error: error.message, rows: [] });
          });
      };

      const signOut = function () {
        if (auth) {
          request('/api/logout', { method: 'POST', headers: { authorization: 'Bearer ' + auth.token } }).catch(function () {});
        }
        setAuth(null);
        setView('list');
      };

      const loadAdmin = function (token) {
        const value = String(token || '').trim();
        if (!value) {
          setView('admin');
          return;
        }
        setAdmin({ busy: true, error: '', rows: [] });
        setView('admin');
        request('/api/admin/pending', { headers: { 'x-admin-token': value } })
          .then(function (body) {
            setAdminToken(value);
            setAdmin({ busy: false, error: '', rows: (body && body.lineups) || [] });
          })
          .catch(function (error) {
            if (error.status === 403) setAdminToken('');
            setAdmin(function (previous) {
              return {
                busy: false,
                error: error.status === 403 ? t('adminDenied') : error.message,
                rows: previous.rows,
              };
            });
          });
      };

      const review = function (id, action) {
        if (reviewing) return;
        setReviewing(id);
        request('/api/admin/review', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-admin-token': adminToken },
          body: JSON.stringify({ id, action }),
        })
          .then(function () {
            setAdmin(function (previous) {
              return {
                busy: false,
                error: '',
                rows: previous.rows.filter(function (row) { return row.id !== id; }),
              };
            });
            props.onRefresh();
          })
          .catch(function (error) {
            setAdmin(function (previous) { return { ...previous, busy: false, error: error.message }; });
          })
          .finally(function () {
            setReviewing('');
          });
      };

      const tools = h(
        'div',
        { className: 'dsv-tools' },
        h(
          'div',
          { className: 'dsv-tools-line' },
          h(
            'label',
            { className: 'dsv-toggle' },
            h('input', {
              type: 'checkbox',
              checked: !!props.auto,
              onChange: function (event) { props.onAutoChange(event.target.checked); },
            }),
            t('autoUpdate'),
          ),
          h('span', null, props.stamp || ''),
        ),
        h(
          'div',
          { className: 'dsv-tools-line' },
          h(
            'div',
            { className: 'dsv-actions' },
            auth
              ? h('span', { className: 'dsv-who', title: auth.email }, auth.email)
              : h('button', { type: 'button', className: 'dsv-mini', onClick: function () { setView('auth'); } }, t('signIn')),
            h(
              'button',
              { type: 'button', className: 'dsv-mini', onClick: function () { setView(auth ? 'submit' : 'auth'); } },
              t('contribute'),
            ),
            h('button', { type: 'button', className: 'dsv-mini', onClick: loadMine }, t('mySubmissions')),
            h('button', { type: 'button', className: 'dsv-mini', onClick: function () { setView('admin'); } }, t('review')),
          ),
          auth ? h('button', { type: 'button', className: 'dsv-mini', onClick: signOut }, t('signOut')) : null,
        ),
      );

      const content = [];

      if (view === 'auth') {
        content.push(
          h(
            'div',
            { key: 'auth', className: 'dsv-form' },
            h('div', { className: 'dsv-card-meta' }, t('authTitle')),
            h(
              'div',
              { className: 'dsv-actions' },
              h(
                'button',
                { type: 'button', className: 'dsv-mini', 'aria-pressed': authForm.mode === 'login', onClick: function () { setAuthForm(function (prev) { return { ...prev, mode: 'login', error: '' }; }); } },
                t('loginAction'),
              ),
              h(
                'button',
                { type: 'button', className: 'dsv-mini', 'aria-pressed': authForm.mode === 'register', onClick: function () { setAuthForm(function (prev) { return { ...prev, mode: 'register', error: '' }; }); } },
                t('registerAction'),
              ),
            ),
            h(
              'form',
              { onSubmit: doAuth, className: 'dsv-form' },
              h(
                'label',
                { className: 'dsv-field' },
                h('span', { className: 'dsv-field-label' }, t('email')),
                h('input', {
                  className: 'dsv-input',
                  type: 'email',
                  value: authForm.email,
                  autoComplete: 'email',
                  onChange: function (event) { setAuthForm(function (prev) { return { ...prev, email: event.target.value }; }); },
                }),
              ),
              h(
                'label',
                { className: 'dsv-field' },
                h('span', { className: 'dsv-field-label' }, t('password')),
                h('input', {
                  className: 'dsv-input',
                  type: 'password',
                  value: authForm.password,
                  autoComplete: 'current-password',
                  onChange: function (event) { setAuthForm(function (prev) { return { ...prev, password: event.target.value }; }); },
                }),
              ),
              authForm.error ? h('div', { className: 'dsv-form-error' }, authForm.error) : null,
              h(
                'div',
                { className: 'dsv-actions' },
                h('button', { type: 'submit', className: 'dsv-primary', disabled: authForm.busy }, authForm.mode === 'register' ? t('registerAction') : t('loginAction')),
                h('button', { type: 'button', className: 'dsv-mini', onClick: function () { setView('list'); } }, t('backToList')),
              ),
              h('div', { className: 'dsv-field-label' }, t('refreshLoginNote')),
            ),
          ),
        );
      } else if (view === 'submit') {
        if (!auth) {
          content.push(
            h(
              'div',
              { key: 'need-auth', className: 'dsv-status' },
              h('div', null, t('needLogin')),
              h('button', { type: 'button', className: 'dsv-retry', style: { marginTop: 10 }, onClick: function () { setView('auth'); } }, t('signIn')),
            ),
          );
        } else {
          content.push(
            h(
              'form',
              { key: 'submit', className: 'dsv-form', onSubmit: doSubmit },
              h('div', { className: 'dsv-card-meta' }, t('submitTitle')),
              field('title', t('fieldTitle'), { placeholder: 'A 大廳丟 A 點煙' }),
              h(
                'div',
                { className: 'dsv-grid-2' },
                field('map', t('fieldMap'), { placeholder: '義境空島' }),
                field('site', t('fieldSite'), { placeholder: 'A' }),
              ),
              h(
                'div',
                { className: 'dsv-grid-2' },
                field('agent', t('fieldAgent'), { placeholder: '歐門' }),
                field('ability', t('fieldAbility'), { placeholder: '幽暗籠罩' }),
              ),
              h(
                'label',
                { className: 'dsv-field' },
                h('span', { className: 'dsv-field-label' }, t('fieldSteps')),
                h('textarea', {
                  className: 'dsv-textarea',
                  value: form.steps,
                  onChange: function (event) { setField('steps', event.target.value); },
                  placeholder: '站在 A 大廳木箱左後角\n準星對準右上方牆縫上緣\n往前一步跑投',
                }),
              ),
              field('videoId', t('fieldVideo'), { placeholder: 'VIDEO_ID' }),
              h(
                'div',
                { className: 'dsv-grid-2' },
                field('start', t('fieldStart'), { type: 'number', min: 0 }),
                field('end', t('fieldEnd'), { type: 'number', min: 0 }),
              ),
              field('full', t('fieldFull'), { type: 'url', placeholder: 'https://www.youtube.com/watch?v=…' }),
              submitState.error ? h('div', { className: 'dsv-form-error' }, submitState.error) : null,
              submitState.done ? h('div', { className: 'dsv-form-ok' }, submitState.done) : null,
              h(
                'div',
                { className: 'dsv-actions' },
                h('button', { type: 'submit', className: 'dsv-primary', disabled: submitState.busy }, t('send')),
                h('button', { type: 'button', className: 'dsv-mini', onClick: function () { setView('list'); } }, t('backToList')),
              ),
            ),
          );
        }
      } else if (view === 'mine') {
        if (mine.error) {
          content.push(h('div', { key: 'mine-error', className: 'dsv-banner dsv-banner-error', role: 'alert' }, h('span', { className: 'dsv-banner-text' }, mine.error)));
        } else if (mine.busy) {
          content.push(h('div', { key: 'mine-busy', className: 'dsv-status' }, t('loading')));
        } else if (!mine.rows.length) {
          content.push(h('div', { key: 'mine-empty', className: 'dsv-status' }, t('noMine')));
        }
        for (const row of mine.rows) {
          const label = row.status === 'approved' ? t('statusApproved') : row.status === 'rejected' ? t('statusRejected') : t('statusPending');
          content.push(
            h(
              'div',
              { key: row.id, className: 'dsv-row' },
              h(
                'div',
                { className: 'dsv-row-head', style: { cursor: 'default' } },
                h('span', { className: 'dsv-row-name' }, row.title || row.id),
                h('span', { className: 'dsv-pill-status', 'data-status': row.status }, label),
              ),
            ),
          );
        }
        content.push(
          h(
            'div',
            { key: 'mine-back', className: 'dsv-actions', style: { padding: '8px 4px' } },
            h('button', { type: 'button', className: 'dsv-mini', onClick: function () { setView('list'); } }, t('backToList')),
          ),
        );
      } else if (view === 'admin') {
        content.push(
          h(
            'form',
            {
              key: 'admin-form',
              className: 'dsv-form',
              onSubmit: function (event) {
                event.preventDefault();
                loadAdmin(adminInput);
              },
            },
            h('div', { className: 'dsv-card-meta' }, t('reviewTitle')),
            h(
              'label',
              { className: 'dsv-field' },
              h('span', { className: 'dsv-field-label' }, t('adminToken')),
              h('input', {
                className: 'dsv-input',
                type: 'password',
                value: adminInput,
                placeholder: 'ADMIN_TOKEN',
                onChange: function (event) { setAdminInput(event.target.value); },
              }),
            ),
            h(
              'div',
              { className: 'dsv-actions' },
              h('button', { type: 'submit', className: 'dsv-primary', disabled: admin.busy }, t('adminLoad')),
              adminToken
                ? h('button', {
                    type: 'button',
                    className: 'dsv-mini',
                    onClick: function () {
                      setAdminToken('');
                      setAdminInput('');
                      setAdmin({ busy: false, error: '', rows: [] });
                    },
                  }, t('clearToken'))
                : null,
              h('button', { type: 'button', className: 'dsv-mini', onClick: function () { setView('list'); } }, t('backToList')),
            ),
          ),
        );
        if (admin.error) {
          content.push(
            h(
              'div',
              { key: 'admin-error', className: 'dsv-banner dsv-banner-error', role: 'alert' },
              h('span', { className: 'dsv-banner-text' }, admin.error),
            ),
          );
        }
        if (admin.busy) {
          content.push(h('div', { key: 'admin-busy', className: 'dsv-status' }, t('loading')));
        } else if (adminToken && !admin.rows.length && !admin.error) {
          content.push(h('div', { key: 'admin-empty', className: 'dsv-status' }, t('adminEmpty')));
        }
        for (const row of admin.rows) {
          const payload = row.payload || {};
          const steps = Array.isArray(payload.steps) ? payload.steps : [];
          content.push(
            h(
              'div',
              { key: row.id, className: 'dsv-card' },
              h(
                'div',
                { className: 'dsv-card-body', style: { paddingTop: 10 } },
                h('div', { className: 'dsv-ability-name' }, payload.title || row.id),
                h(
                  'div',
                  { className: 'dsv-card-meta' },
                  [payload.map, payload.site, payload.agent, payload.ability].filter(Boolean).join(' · '),
                ),
                steps.length
                  ? h('ol', { className: 'dsv-steps' }, steps.map(function (step, index) { return h('li', { key: index }, step); }))
                  : null,
                h('div', { className: 'dsv-field-label' }, t('submittedBy') + ': ' + (row.email || '')),
                h(
                  'div',
                  { className: 'dsv-actions', style: { marginTop: 8 } },
                  h('button', { type: 'button', className: 'dsv-mini', disabled: reviewing === row.id, onClick: function () { review(row.id, 'approve'); } }, t('approve')),
                  h('button', { type: 'button', className: 'dsv-mini', disabled: reviewing === row.id, onClick: function () { review(row.id, 'reject'); } }, t('reject')),
                ),
              ),
            ),
          );
        }
      } else {
        if (props.status === 'loading' && !total) {
          content.push(h('div', { key: 'l-loading', className: 'dsv-status', role: 'status' }, t('lineupsLoading')));
        } else if (props.status === 'error' && !total) {
          content.push(
            h(
              'div',
              { key: 'l-error', className: 'dsv-status', role: 'alert' },
              h('div', null, props.error || t('lineupsError')),
              h('button', { type: 'button', className: 'dsv-retry', style: { marginTop: 10 }, onClick: props.onRefresh }, t('retry')),
            ),
          );
        } else if (!total) {
          content.push(h('div', { key: 'l-empty', className: 'dsv-status' }, t('lineupsEmpty')));
        } else {
          if (props.status === 'error') {
            content.push(
              h(
                'div',
                { key: 'l-banner', className: 'dsv-banner dsv-banner-error', role: 'alert' },
                h('span', { className: 'dsv-banner-text' }, props.error || t('lineupsError')),
                h('button', { type: 'button', className: 'dsv-retry', onClick: props.onRefresh }, t('retry')),
              ),
            );
          }
          if (!rows.length) {
            content.push(h('div', { key: 'l-nomatch', className: 'dsv-status' }, t('lineupsNoMatch')));
          }
          for (const entry of rows) {
            const isOpen = props.expanded === entry.id;
            content.push(
              h(
                'div',
                { key: entry.id, className: 'dsv-card' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsv-card-head',
                    'aria-expanded': isOpen,
                    onClick: function () { props.onToggle(entry.id); },
                  },
                  h('span', { className: 'dsv-card-title' }, entry.title),
                  entry.demo ? h('span', { className: 'dsv-tag dsv-tag-demo' }, t('demo')) : null,
                  entry.source === 'community' ? h('span', { className: 'dsv-tag' }, t('community')) : null,
                  entry.map ? h('span', { className: 'dsv-tag' }, entry.map + (entry.site ? ' · ' + entry.site : '')) : null,
                ),
                isOpen
                  ? h(
                      'div',
                      { className: 'dsv-card-body' },
                      h('div', { className: 'dsv-card-meta' }, [entry.agent, entry.ability].filter(Boolean).join(' · ')),
                      entry.steps.length
                        ? h('ol', { className: 'dsv-steps' }, entry.steps.map(function (step, index) { return h('li', { key: index }, step); }))
                        : null,
                      h(VideoBlock, { video: entry.video, title: entry.title }),
                    )
                  : null,
              ),
            );
          }
        }
      }

      return h(React.Fragment, null, tools, content);
    }

    function Launcher() {
      const [open, setOpen] = React.useState(false);
      const [tab, setTab] = React.useState('agents');
      const [query, setQuery] = React.useState('');
      const [expanded, setExpanded] = React.useState('');
      const [auto, setAuto] = React.useState(false);
      const [auth, setAuth] = React.useState(null);
      const [adminToken, setAdminToken] = React.useState('');
      const [state, setState] = React.useState({
        status: 'idle',
        agents: [],
        maps: [],
        at: 0,
        error: '',
        detail: '',
        partial: false,
      });
      const [lineups, setLineups] = React.useState({ status: 'idle', entries: [], at: 0, error: '', updatedAt: '' });
      const panelRef = React.useRef(null);
      const pillRef = React.useRef(null);
      const inputRef = React.useRef(null);
      const requestRef = React.useRef(0);
      const abortRef = React.useRef(null);
      const lineupsAbortRef = React.useRef(null);
      const lineupsReqRef = React.useRef(0);
      const lineupsStatusRef = React.useRef('idle');
      const fetchedAtRef = React.useRef(0);
      const wasOpenRef = React.useRef(false);
      const autoLoadedRef = React.useRef(false);

      const run = React.useCallback(function (force) {
        const token = requestRef.current + 1;
        requestRef.current = token;
        if (abortRef.current) abortRef.current.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        const timer = setTimeout(function () { controller.abort(); }, TIMEOUT);
        setState(function (previous) {
          return {
            status: 'loading',
            agents: previous.agents,
            maps: previous.maps,
            at: previous.at,
            error: '',
            detail: '',
            partial: previous.partial,
          };
        });
        loadAll(force, controller.signal).then(
          function (value) {
            clearTimeout(timer);
            if (requestRef.current !== token) return;
            fetchedAtRef.current = value.at;
            setState({
              status: 'ready',
              agents: value.agents,
              maps: value.maps,
              at: value.at,
              error: '',
              detail: '',
              partial: !!value.partial,
            });
          },
          function (error) {
            clearTimeout(timer);
            if (requestRef.current !== token) return;
            const aborted = error && error.name === 'AbortError';
            setState(function (previous) {
              return {
                status: 'error',
                agents: previous.agents,
                maps: previous.maps,
                at: previous.at,
                error: aborted ? t('timeout') : t('error'),
                detail: String((error && error.message) || error || ''),
                partial: previous.partial,
              };
            });
          },
        );
      }, []);

      const runLineups = React.useCallback(function () {
        const token = lineupsReqRef.current + 1;
        lineupsReqRef.current = token;
        if (lineupsAbortRef.current) lineupsAbortRef.current.abort();
        const controller = new AbortController();
        lineupsAbortRef.current = controller;
        const timer = setTimeout(function () { controller.abort(); }, TIMEOUT);
        setLineups(function (previous) {
          return { status: 'loading', entries: previous.entries, at: previous.at, error: '', updatedAt: previous.updatedAt };
        });
        Promise.allSettled([fetchRepoLineups(controller.signal), fetchCommunityLineups(controller.signal)]).then(function (results) {
          clearTimeout(timer);
          if (lineupsReqRef.current !== token) return;
          const repo = results[0].status === 'fulfilled' ? results[0].value : null;
          const community = results[1].status === 'fulfilled' ? results[1].value : null;
          if (!repo && !community) {
            const error = results[0].reason || results[1].reason;
            const aborted = error && error.name === 'AbortError';
            setLineups(function (previous) {
              return {
                status: 'error',
                entries: previous.entries,
                at: previous.at,
                error: aborted ? t('timeout') : t('lineupsError'),
                updatedAt: previous.updatedAt,
              };
            });
            return;
          }
          const merged = [];
          const seen = new Set();
          const add = function (entry, source) {
            if (!entry || !entry.id || seen.has(entry.id)) return;
            seen.add(entry.id);
            merged.push({ ...entry, source });
          };
          for (const entry of (repo ? repo.entries : [])) add(entry, 'repo');
          for (const entry of (community || [])) add(entry, 'community');
          setLineups({
            status: 'ready',
            entries: merged,
            at: Date.now(),
            error: '',
            updatedAt: repo ? repo.updatedAt : '',
          });
        });
      }, []);

      React.useEffect(function () {
        return function () {
          if (abortRef.current) abortRef.current.abort();
          if (lineupsAbortRef.current) lineupsAbortRef.current.abort();
        };
      }, []);

      React.useEffect(
        function () {
          if (!open) {
            autoLoadedRef.current = false;
            return;
          }
          if (autoLoadedRef.current) return;
          autoLoadedRef.current = true;
          const stale = Date.now() - fetchedAtRef.current > TTL;
          if (state.status === 'idle' || (state.status !== 'loading' && stale)) run(false);
        },
        [open, state.status, run],
      );

      React.useEffect(
        function () {
          if (!open || tab !== 'lineups') return;
          if (lineups.status === 'idle') runLineups();
        },
        [open, tab, lineups.status, runLineups],
      );

      React.useEffect(function () {
        lineupsStatusRef.current = lineups.status;
      }, [lineups.status]);

      React.useEffect(
        function () {
          if (!open || tab !== 'lineups' || !auto) return undefined;
          const timer = window.setInterval(function () {
            if (lineupsStatusRef.current !== 'loading') runLineups();
          }, POLL);
          return function () { window.clearInterval(timer); };
        },
        [open, tab, auto, runLineups],
      );

      React.useEffect(
        function () {
          if (open && !wasOpenRef.current) {
            wasOpenRef.current = true;
            const input = inputRef.current;
            if (input && typeof input.focus === 'function') input.focus();
          } else if (!open && wasOpenRef.current) {
            wasOpenRef.current = false;
            const pill = pillRef.current;
            if (pill && typeof pill.focus === 'function') pill.focus();
          }
        },
        [open],
      );

      React.useEffect(
        function () {
          if (!open) return undefined;
          const onKey = function (event) {
            if (event.key !== 'Escape') return;
            const panel = panelRef.current;
            if (!panel) return;
            const active = document.activeElement;
            if (active && active !== document.body && !panel.contains(active)) return;
            if (active === inputRef.current && active.value) {
              setQuery('');
              return;
            }
            setOpen(false);
          };
          window.addEventListener('keydown', onKey);
          return function () {
            window.removeEventListener('keydown', onKey);
          };
        },
        [open],
      );

      React.useEffect(
        function () {
          if (!open) return undefined;
          const onPointer = function (event) {
            const target = event.target;
            if (panelRef.current && panelRef.current.contains(target)) return;
            if (pillRef.current && pillRef.current.contains(target)) return;
            setOpen(false);
          };
          document.addEventListener('pointerdown', onPointer, true);
          return function () {
            document.removeEventListener('pointerdown', onPointer, true);
          };
        },
        [open],
      );

      const normalizedQuery = query.trim().toLowerCase();

      const agentRows = React.useMemo(
        function () {
          if (tab !== 'agents') return [];
          return state.agents.filter(function (agent) {
            if (!normalizedQuery) return true;
            if (agent.name.toLowerCase().includes(normalizedQuery)) return true;
            if (agent.role.toLowerCase().includes(normalizedQuery)) return true;
            return agent.abilities.some(function (ability) {
              return (
                ability.name.toLowerCase().includes(normalizedQuery) ||
                ability.desc.toLowerCase().includes(normalizedQuery)
              );
            });
          });
        },
        [tab, normalizedQuery, state.agents],
      );

      const mapRows = React.useMemo(
        function () {
          if (tab !== 'maps') return [];
          return state.maps.filter(function (map) {
            if (!normalizedQuery) return true;
            if (map.name.toLowerCase().includes(normalizedQuery)) return true;
            return map.sites.some(function (site) {
              if (site.site.toLowerCase().includes(normalizedQuery)) return true;
              return site.callouts.some(function (callout) {
                return callout.toLowerCase().includes(normalizedQuery);
              });
            });
          });
        },
        [tab, normalizedQuery, state.maps],
      );

      const lineupRows = React.useMemo(
        function () {
          if (tab !== 'lineups') return [];
          return lineups.entries.filter(function (entry) {
            if (!normalizedQuery) return true;
            const haystack = [entry.title, entry.map, entry.site, entry.agent, entry.ability]
              .concat(entry.steps)
              .join(' ')
              .toLowerCase();
            return haystack.includes(normalizedQuery);
          });
        },
        [tab, normalizedQuery, lineups.entries],
      );

      const toggle = function (id) {
        setExpanded(function (current) {
          return current === id ? '' : id;
        });
      };

      const rows = tab === 'agents' ? agentRows : tab === 'maps' ? mapRows : lineupRows;
      const hasData = state.agents.length > 0 || state.maps.length > 0;
      const busy = state.status === 'loading';
      const stampText = state.at ? new Date(state.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
      const lineupStamp = lineups.at ? new Date(lineups.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
      const body = [];

      if (tab === 'lineups') {
        // LineupsView is mounted outside this body so sign-in state survives tab switches.
      } else if (busy && !hasData) {
        body.push(h('div', { key: 'loading', className: 'dsv-status', role: 'status' }, t('loading')));
      } else if (state.status === 'error' && !hasData) {
        body.push(
          h(
            'div',
            { key: 'error', className: 'dsv-status', role: 'alert' },
            h('div', null, state.error),
            h(
              'button',
              { type: 'button', className: 'dsv-retry', style: { marginTop: 10 }, onClick: function () { run(true); } },
              t('retry'),
            ),
          ),
        );
      } else {
        if (state.status === 'error') {
          body.push(
            h(
              'div',
              { key: 'banner-error', className: 'dsv-banner dsv-banner-error', role: 'alert' },
              h('span', { className: 'dsv-banner-text', title: state.detail }, state.error),
              h('button', { type: 'button', className: 'dsv-retry', onClick: function () { run(true); } }, t('retry')),
            ),
          );
        } else if (busy) {
          body.push(
            h('div', { key: 'banner-busy', className: 'dsv-banner', role: 'status' }, h('span', { className: 'dsv-banner-text' }, t('refreshing'))),
          );
        } else if (state.partial) {
          body.push(
            h('div', { key: 'banner-partial', className: 'dsv-banner', role: 'status' }, h('span', { className: 'dsv-banner-text' }, t('partial'))),
          );
        }

        if (!rows.length) {
          body.push(h('div', { key: 'empty', className: 'dsv-status' }, t('empty')));
        }

        if (tab === 'agents') {
          for (const agent of agentRows) {
            const isOpen = expanded === agent.id;
            body.push(
              h(
                'div',
                { key: agent.id, className: 'dsv-row' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsv-row-head',
                    'aria-expanded': isOpen,
                    onClick: function () { toggle(agent.id); },
                  },
                  h('span', { className: 'dsv-row-name' }, agent.name),
                  agent.role ? h('span', { className: 'dsv-badge' }, agent.role) : null,
                  h(
                    'span',
                    { className: 'dsv-keys' },
                    agent.abilities.map(function (ability) { return ability.key; }).filter(Boolean).join(' · '),
                  ),
                ),
                isOpen
                  ? h(
                      'div',
                      { className: 'dsv-abilities' },
                      agent.abilities.map(function (ability) {
                        return h(
                          'div',
                          { key: ability.key + ability.name, className: 'dsv-ability' },
                          ability.key ? h('span', { className: 'dsv-key' }, ability.key) : null,
                          h(
                            'div',
                            { className: 'dsv-ability-main' },
                            h('div', { className: 'dsv-ability-name' }, ability.name),
                            ability.desc ? h('div', { className: 'dsv-ability-desc' }, ability.desc) : null,
                          ),
                        );
                      }),
                    )
                  : null,
              ),
            );
          }
        } else {
          for (const map of mapRows) {
            const isOpen = expanded === map.id;
            const total = map.sites.reduce(function (sum, site) { return sum + site.callouts.length; }, 0);
            body.push(
              h(
                'div',
                { key: map.id, className: 'dsv-row' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsv-row-head',
                    'aria-expanded': isOpen,
                    onClick: function () { toggle(map.id); },
                  },
                  h('span', { className: 'dsv-row-name' }, map.name),
                  h('span', { className: 'dsv-keys' }, t('count', total)),
                ),
                isOpen
                  ? h(
                      'div',
                      { className: 'dsv-sites' },
                      map.sites.map(function (site) {
                        return h(
                          'div',
                          { key: site.site, className: 'dsv-site' },
                          h('div', { className: 'dsv-site-name' }, site.site),
                          h(
                            'div',
                            { className: 'dsv-chips' },
                            site.callouts.map(function (callout) {
                              return h('span', { key: callout, className: 'dsv-chip' }, callout);
                            }),
                          ),
                        );
                      }),
                    )
                  : null,
              ),
            );
          }
        }
      }

      const updated = tab === 'lineups'
        ? (lineupStamp ? t('updated', 'GitHub', lineupStamp) : 'GitHub')
        : (stampText ? t('updated', SOURCE, stampText) : SOURCE);

      const onPanelKeyDown = function (event) {
        if (event.key !== 'Tab' || !panelRef.current) return;
        const nodes = panelRef.current.querySelectorAll(
          'button, input, textarea, select, a[href], [tabindex]:not([tabindex="-1"])',
        );
        const focusable = Array.prototype.filter.call(nodes, function (element) {
          return !element.disabled && element.offsetParent !== null;
        });
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      return h(
        React.Fragment,
        null,
        h('style', { key: 'style', dangerouslySetInnerHTML: { __html: CSS } }),
        open
          ? h(
              'section',
              { key: 'panel', ref: panelRef, className: 'dsv-panel', 'aria-label': t('title'), role: 'dialog', onKeyDown: onPanelKeyDown },
              h(
                'header',
                { className: 'dsv-head' },
                h('span', { className: 'dsv-title' }, t('title')),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsv-icon-btn',
                    title: t('refresh'),
                    'aria-label': t('refresh'),
                    disabled: tab === 'lineups' ? lineups.status === 'loading' : busy,
                    onClick: function () { if (tab === 'lineups') runLineups(); else run(true); },
                  },
                  '↻',
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsv-icon-btn',
                    title: t('close'),
                    'aria-label': t('close'),
                    onClick: function () { setOpen(false); },
                  },
                  '✕',
                ),
              ),
              h(
                'div',
                { className: 'dsv-search' },
                h('input', {
                  ref: inputRef,
                  type: 'search',
                  value: query,
                  placeholder:
                    tab === 'agents' ? t('searchAgents') : tab === 'maps' ? t('searchMaps') : t('searchLineups'),
                  'aria-label':
                    tab === 'agents' ? t('searchAgents') : tab === 'maps' ? t('searchMaps') : t('searchLineups'),
                  onChange: function (event) { setQuery(event.target.value); },
                }),
              ),
              h(
                'div',
                { className: 'dsv-tabs' },
                h(
                  'button',
                  { type: 'button', className: 'dsv-tab', 'aria-pressed': tab === 'agents', onClick: function () { setTab('agents'); setExpanded(''); } },
                  t('tabAgents'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'dsv-tab', 'aria-pressed': tab === 'maps', onClick: function () { setTab('maps'); setExpanded(''); } },
                  t('tabMaps'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'dsv-tab', 'aria-pressed': tab === 'lineups', onClick: function () { setTab('lineups'); setExpanded(''); } },
                  t('tabLineups'),
                ),
              ),
              h(
                'div',
                { className: 'dsv-body' },
                body,
                h(
                  'div',
                  { key: 'lineups-holder', style: { display: tab === 'lineups' ? 'contents' : 'none' } },
                  h(LineupsView, {
                    rows: lineupRows,
                    total: lineups.entries.length,
                    status: lineups.status,
                    error: lineups.error,
                    onRefresh: runLineups,
                    auto: auto,
                    onAutoChange: setAuto,
                    stamp: lineupStamp,
                    expanded: expanded,
                    onToggle: toggle,
                    auth: auth,
                    onAuth: setAuth,
                    adminToken: adminToken,
                    onAdminToken: setAdminToken,
                  }),
                ),
              ),
              h('footer', { className: 'dsv-foot' }, h('span', null, updated), h('span', null, t('hint'))),
            )
          : null,
        h(
          'button',
          {
            key: 'pill',
            ref: pillRef,
            type: 'button',
            className: 'dsv-pill',
            'aria-expanded': open,
            'aria-label': t('title'),
            title: t('title'),
            onClick: function () { setOpen(function (value) { return !value; }); },
          },
          h('span', { className: 'dsv-pill-dot' }),
          h('span', null, t('open')),
        ),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        lang = resolveLanguage(ctx);
        ui = lang === 'en-US' ? EN : ZH;
        ctx.slots.inject('shell.overlay', function () {
          return ctx.slots.register({ name: 'shell.overlay', id: 'valorant-lookup', order: 40 }, Launcher);
        });
      },
    };
  },
});
