/* ARMAN APP STORE - app.js : loads apps.json and renders every page */
(function () {
  'use strict';
  const T = k => I18N.t(k);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safe = u => { try { const x = new URL(u, location.href); return /^https?:$/.test(x.protocol) ? x.href : '#'; } catch (e) { return '#'; } };
  const num = n => Number(n) || 0;
  const cmp = (a, b) => String(b || '').localeCompare(String(a || ''));
  const bySort = { latest: (a, b) => cmp(a.updateDate, b.updateDate), popular: (a, b) => num(b.downloads) - num(a.downloads), newest: (a, b) => cmp(a.releaseDate, b.releaseDate) };
  const EMOJI = { tools: '🛠️', games: '🎮', social: '💬', media: '🎬', productivity: '📋', education: '📚', other: '📦' };
  const A = window.ARMAN = { apps: [], state: { q: '', cat: '', sort: 'latest' }, esc, safe };
  let page = document.body.dataset.page;
  const NEED = ['home', 'apps', 'categories', 'search', 'updates', 'popular', 'games', 'details', 'download', 'settings'];
  let qs = new URLSearchParams(location.search);

  const catName = c => { const k = 'cat_' + String(c).toLowerCase(); const v = T(k); return v === k ? c : v; };
  A.catName = catName;
  const fmt = d => { try { return new Date(d).toLocaleDateString(I18N.lang === 'bn' ? 'bn-BD' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' }); } catch (e) { return d; } };
  const cats = () => Array.from(new Set(A.apps.map(a => a.category).filter(Boolean)));

  function card(a) {
    return '<a class="card" href="app-details.html?id=' + encodeURIComponent(a.id) + '">' +
      '<img class="icon" src="' + esc(a.icon) + '" alt="" width="64" height="64" loading="lazy">' +
      '<div class="meta"><h3>' + esc(a.name) + '</h3><p>' + esc(catName(a.category)) + '</p>' +
      '<span class="pill">v' + esc(a.version) + '</span> <span class="pill ghost">' + esc(a.size) + '</span></div></a>';
  }
  A.card = card;
  const fill = (sel, list) => { const el = $(sel); if (el) el.innerHTML = list.map(card).join(''); };
  const top = (n, f) => A.apps.slice().sort(f).slice(0, n);

  function home() {
    const f = A.apps.filter(a => a.featured);
    fill('#featured', f.length ? f : A.apps.slice(0, 6));
    fill('#latest', top(8, bySort.newest));
    fill('#updated', top(8, bySort.latest));
    fill('#popular', top(8, bySort.popular));
    const c = $('#cats');
    if (c) c.innerHTML = cats().map(x => '<a class="cat" href="categories.html?cat=' + encodeURIComponent(x) + '"><span aria-hidden="true">' + (EMOJI[x.toLowerCase()] || '📦') + '</span>' + esc(catName(x)) + '</a>').join('');
  }

  function filtered() {
    let l = A.apps.slice();
    if (page === 'games' && !A.state.cat) l = l.filter(a => String(a.category).toLowerCase() === 'games');
    else if (A.state.cat) l = l.filter(a => a.category === A.state.cat);
    if (A.state.q && A.search) l = A.search(l, A.state.q);
    return l.sort(bySort[A.state.sort] || bySort.latest);
  }
  function list() {
    const g = $('#grid'); if (!g) return;
    const l = filtered();
    g.innerHTML = l.map(card).join('');
    const e = $('#empty'); if (e) e.hidden = l.length > 0;
    const ch = $('#chips');
    if (ch) {
      const visibleCats = Array.from(new Set(cats().concat(page === 'games' ? ['Games'] : [])));
      ch.innerHTML = ['<button class="chip' + (A.state.cat ? '' : ' on') + '" data-cat="">' + T('all') + '</button>']
        .concat(visibleCats.map(c => '<button class="chip' + (A.state.cat === c ? ' on' : '') + '" data-cat="' + esc(c) + '">' + esc(catName(c)) + '</button>')).join('');
    }
  }
  A.rerender = () => { if (['apps', 'categories', 'search', 'updates', 'popular', 'games'].includes(page)) list(); };

  function bindList() {
    A.state.cat = qs.get('cat') || (page === 'games' ? 'Games' : '');
    A.state.q = qs.get('q') || '';
    A.state.sort = page === 'popular' ? 'popular' : 'latest';
    const s = $('#sort'); if (s) { s.value = A.state.sort; s.addEventListener('change', () => { A.state.sort = s.value; list(); }); }
    const ch = $('#chips');
    if (ch) ch.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      A.state.cat = b.dataset.cat; list();
      try { const u = new URL(location.href); if (A.state.cat) u.searchParams.set('cat', A.state.cat); else u.searchParams.delete('cat'); history.replaceState(null, '', u); } catch (x) { /* ignore */ }
    });
  }

  function detail() {
    const el = $('#detail'); if (!el) return;
    const a = A.apps.find(x => x.id === qs.get('id'));
    if (!a) { el.innerHTML = '<p class="empty">' + T('d_notfound') + '</p>'; return; }
    document.title = a.name + ' | ARMAN APP STORE';
    const rel = A.apps.filter(x => x.id !== a.id && x.category === a.category);
    const row = (k, v) => '<div><dt>' + T(k) + '</dt><dd>' + v + '</dd></div>';
    el.innerHTML =
      '<div class="dhead"><img class="icon xl" src="' + esc(a.icon) + '" alt="" width="96" height="96"><div><h1>' + esc(a.name) + '</h1>' +
      '<p class="muted">' + esc(a.developer) + '</p><p><span class="pill">v' + esc(a.version) + '</span> <span class="pill ghost">' + esc(a.size) + '</span></p></div></div>' +
      (a.available === false ? '<p class="note">' + T('d_unavail') + '</p>' : '<a class="btn" href="download.html?id=' + encodeURIComponent(a.id) + '">' + T('d_download') + '</a>') +
      (a.screenshots && a.screenshots.length ? '<h2>' + T('d_shots') + '</h2><div class="shots">' + a.screenshots.map(s => '<img src="' + esc(s) + '" alt="' + esc(a.name) + '" loading="lazy">').join('') + '</div>' : '') +
      '<h2>' + T('d_desc') + '</h2><p class="long">' + esc(I18N.pick(a.description)) + '</p>' +
      '<h2>' + T('d_new') + '</h2><p class="long">' + esc(I18N.pick(a.changelog)) + '</p>' +
      '<h2>Version history</h2><div class="version-list">' +
      (Array.isArray(a.versions) && a.versions.length ? a.versions : [{ version: a.version, date: a.releaseDate, changelog: a.changelog }])
        .slice().sort((x, y) => cmp(x.date, y.date)).map(v =>
          '<article class="version-item"><div class="version-top"><b>Version ' + esc(v.version || '—') + '</b><span class="pill ghost">' + esc(fmt(v.date || '')) + '</span></div>' +
          '<p class="long">' + esc(I18N.pick(v.changelog || v.notes || '')) + '</p></article>'
        ).join('') + '</div>' +
      '<h2>' + (I18N.lang === 'bn' ? 'রেটিং ও মতামত' : 'Ratings & Reviews') + '</h2><section id="reviews" class="review-area"></section>' +
      '<h2>Download security</h2><div class="panel security-panel"><p><b>Download source:</b> ' + esc((() => { try { return new URL(a.apk, location.href).hostname; } catch (e) { return 'Unavailable'; } })()) + '</p>' +
      '<p class="muted">SHA-256 checksum: ' + (a.sha256 ? esc(a.sha256) : 'Not provided by publisher') + '</p>' +
      '<p class="muted">Only download APK files from a source you trust. ARMAN APP STORE does not claim an APK is malware-free without an independent scan.</p></div>' +
      '<h2>' + T('d_info') + '</h2><dl class="info">' + row('d_version', esc(a.version)) + row('d_size', esc(a.size)) + row('d_android', esc(a.minAndroid) + '+ ') +
      row('d_dev', esc(a.developer)) + row('d_cat', esc(catName(a.category))) + row('d_released', fmt(a.releaseDate)) + row('d_updated', fmt(a.updateDate)) + row('d_downloads', num(a.downloads).toLocaleString()) + '</dl>' +
      '<h2>' + T('d_related') + '</h2>' + (rel.length ? '<div class="row">' + rel.map(card).join('') + '</div>' : '<p class="muted">' + T('d_none_related') + '</p>');
    reviews(a);
  }

  function download() {
    const el = $('#dl'); if (!el) return;
    const a = A.apps.find(x => x.id === qs.get('id'));
    if (!a) { el.innerHTML = '<p class="empty">' + T('d_notfound') + '</p>'; return; }
    if (a.available === false || !a.apk) { el.innerHTML = '<p class="note">' + T('d_unavail') + '</p>'; return; }
    const fileName = (String(a.id || 'app').replace(/[^a-z0-9._-]+/gi, '-') || 'app') + '.apk';
    el.innerHTML =
      '<section class="download-card">' +
        '<div class="download-app"><div class="download-icon-wrap"><img class="icon xl" src="' + esc(a.icon) + '" alt="" width="88" height="88"><svg class="download-ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="download-ring-track" cx="50" cy="50" r="46"></circle><circle class="download-ring-progress" id="downloadProgressCircle" cx="50" cy="50" r="46"></circle></svg><span class="download-ring-label" id="downloadRingLabel"></span></div>' +
        '<div class="download-app-meta"><h1>' + esc(a.name) + '</h1><p class="muted">v' + esc(a.version) + ' · ' + esc(a.size) + ' · Android ' + esc(a.minAndroid) + '+</p><p id="downloadStatus" class="download-status">ইনস্টল করার জন্য প্রস্তুত</p></div></div>' +
        '<div class="download-progress-info"><strong id="downloadPercent">0%</strong><span id="downloadBytes">0 MB</span></div>' +
        '<div class="download-meter"><span id="downloadMeterFill"></span></div>' +
        '<button type="button" class="btn download-action" id="downloadAction">Install</button>' +
        '<p class="muted download-help" id="downloadHelp">Install চাপলে ডাউনলোড শুরু হবে। ডাউনলোড শেষে APK ইনস্টল করার অনুমতি চাইতে পারে।</p>' +
      '</section>';
    const action = $('#downloadAction'), status = $('#downloadStatus');
    const circle = $('#downloadProgressCircle'), percent = $('#downloadPercent');
    const bytes = $('#downloadBytes'), meter = $('#downloadMeterFill'), ringLabel = $('#downloadRingLabel');
    const help = $('#downloadHelp');
    const circumference = 2 * Math.PI * 46;
    circle.style.strokeDasharray = String(circumference);
    circle.style.strokeDashoffset = String(circumference);
    let controller = null, completed = false;
    const mb = n => (n / 1048576).toFixed(1) + ' MB';
    function showProgress(loaded, total) {
      const known = Number.isFinite(total) && total > 0;
      const p = known ? Math.min(100, Math.floor(loaded / total * 100)) : 0;
      percent.textContent = known ? p + '%' : '…';
      bytes.textContent = mb(loaded) + (known ? ' / ' + mb(total) : '');
      ringLabel.textContent = known ? p + '%' : '↓';
      circle.style.strokeDashoffset = String(circumference * (1 - p / 100));
      meter.style.width = known ? p + '%' : '100%';
      meter.classList.toggle('indeterminate', !known);
    }
    async function startDownload() {
      controller = new AbortController();
      action.textContent = 'Cancel';
      action.classList.add('is-cancel');
      status.textContent = 'ডাউনলোড হচ্ছে…';
      help.textContent = 'ডাউনলোড চলাকালে Cancel চাপলে বন্ধ হবে।';
      try {
        const response = await fetch(safe(a.apk), { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const total = Number(response.headers.get('content-length')) || 0;
        if (!response.body || !response.body.getReader) throw new Error('STREAM_UNAVAILABLE');
        const reader = response.body.getReader(), chunks = [];
        let loaded = 0;
        while (true) {
          const part = await reader.read();
          if (part.done) break;
          chunks.push(part.value); loaded += part.value.byteLength;
          showProgress(loaded, total);
        }
        const blob = new Blob(chunks, { type: 'application/vnd.android.package-archive' });
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl; link.download = fileName; document.body.appendChild(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
        completed = true; controller = null;
        showProgress(loaded, total || loaded);
        status.textContent = 'ডাউনলোড সম্পন্ন';
        action.textContent = 'Download complete';
        action.disabled = true; action.classList.remove('is-cancel');
        help.textContent = 'এখন ডাউনলোড করা APK ফাইলটি খুলে Install চাপুন।';
        trackDownload(a);
      } catch (error) {
        controller = null;
        if (error.name === 'AbortError') {
          status.textContent = 'ডাউনলোড বাতিল করা হয়েছে';
          action.textContent = 'আবার চেষ্টা করুন';
          action.classList.remove('is-cancel');
          help.textContent = 'Install চাপলে আবার ডাউনলোড শুরু হবে।';
          return;
        }
        status.textContent = 'এই APK সার্ভার থেকে সরাসরি অগ্রগতি মাপা যাচ্ছে না';
        action.textContent = 'সরাসরি APK ডাউনলোড';
        action.classList.remove('is-cancel');
        action.onclick = () => { const link=document.createElement('a'); link.href=safe(a.apk); link.target='_blank'; link.rel='noopener'; link.download=fileName; link.click(); trackDownload(a); };
        help.textContent = 'সার্ভারের CORS/স্ট্রিম অনুমতি না থাকায় MB ও শতাংশ দেখানো সম্ভব হয়নি। সরাসরি ডাউনলোডে ফোনের ডাউনলোড ম্যানেজার ব্যবহার হবে।';
      }
    }
    action.addEventListener('click', () => {
      if (controller) { controller.abort(); return; }
      if (!completed && (action.textContent === 'Install' || action.textContent === 'আবার চেষ্টা করুন')) startDownload();
    });
  }

  const localGet = (key, fallback) => { try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; } };
  const localSet = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } };
  const reviewKey = id => 'arman.reviews.' + id;

  function reviews(a) {
    const el = $('#reviews'); if (!el) return;
    const items = localGet(reviewKey(a.id), []);
    const profile = localGet('arman.profile', { name: '' });
    const avg = items.length ? (items.reduce((s, x) => s + Number(x.rating || 0), 0) / items.length).toFixed(1) : '—';
    el.innerHTML = '<div class="review-summary"><b>★ ' + avg + '</b><span class="muted"> (' + items.length + (I18N.lang === 'bn' ? 'টি মতামত' : ' reviews') + ')</span></div>' +
      '<form id="reviewForm" class="review-form"><label>' + (I18N.lang === 'bn' ? 'আপনার নাম (ঐচ্ছিক)' : 'Your name (optional)') + '<input name="name" maxlength="40" autocomplete="nickname" value="' + esc(profile.name || '') + '"></label>' +
      '<label>' + (I18N.lang === 'bn' ? 'রেটিং' : 'Rating') + '<select name="rating" required><option value="5">★★★★★ (5)</option><option value="4">★★★★☆ (4)</option><option value="3">★★★☆☆ (3)</option><option value="2">★★☆☆☆ (2)</option><option value="1">★☆☆☆☆ (1)</option></select></label>' +
      '<label>' + (I18N.lang === 'bn' ? 'মতামত' : 'Review') + '<textarea name="body" rows="3" maxlength="500" required></textarea></label>' +
      '<button class="btn sm" type="submit">' + (I18N.lang === 'bn' ? 'মতামত সংরক্ষণ' : 'Save review') + '</button><p class="muted">' + (I18N.lang === 'bn' ? 'এটি শুধু এই ডিভাইসের ব্রাউজারে সংরক্ষিত হবে; অনলাইনে প্রকাশিত হবে না।' : 'Saved only in this browser on this device; not published online.') + '</p></form>' +
      (items.length ? items.slice().reverse().map(x => '<article class="review-item"><b>' + esc(x.name || (I18N.lang === 'bn' ? 'ব্যবহারকারী' : 'User')) + '</b> <span class="pill ghost">★ ' + esc(x.rating) + '/5</span><p>' + esc(x.body) + '</p><small class="muted">' + esc(x.date || '') + '</small></article>').join('') : '<p class="muted">' + (I18N.lang === 'bn' ? 'এখনও কোনো মতামত নেই।' : 'No reviews yet.') + '</p>');
    const form = $('#reviewForm');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form), body = String(fd.get('body') || '').trim();
      if (!body) return;
      const next = localGet(reviewKey(a.id), []);
      next.push({ name: String(fd.get('name') || '').trim(), rating: Number(fd.get('rating')), body, date: new Date().toLocaleDateString() });
      if (!localSet(reviewKey(a.id), next)) { alert(I18N.lang === 'bn' ? 'ডিভাইসে সংরক্ষণ করা যায়নি।' : 'Could not save on this device.'); return; }
      reviews(a);
    });
  }

  function profileSettings() {
    const el = $('#profileArea'); if (!el) return;
    const profile = localGet('arman.profile', { name: '' });
    const history = localGet('arman.downloads', []);
    el.innerHTML = '<form id="profileForm" class="form"><label>' + (I18N.lang === 'bn' ? 'প্রোফাইল নাম' : 'Profile name') + '<input name="name" maxlength="40" value="' + esc(profile.name || '') + '" placeholder="' + (I18N.lang === 'bn' ? 'আপনার নাম' : 'Your name') + '"></label><button class="btn sm" type="submit">' + (I18N.lang === 'bn' ? 'নাম সংরক্ষণ' : 'Save name') + '</button></form>' +
      '<p class="muted">' + (I18N.lang === 'bn' ? 'এটি স্থানীয় প্রোফাইল; লগইন বা অনলাইন অ্যাকাউন্ট নয়।' : 'This is a local profile, not an online account or login.') + '</p>' +
      '<h3>' + (I18N.lang === 'bn' ? 'ডাউনলোড ইতিহাস' : 'Download history') + '</h3>' +
      (history.length ? '<ul class="steps">' + history.slice().reverse().map(x => '<li><a href="app-details.html?id=' + encodeURIComponent(x.id) + '">' + esc(x.name) + '</a> · ' + esc(x.date) + '</li>').join('') + '</ul>' : '<p class="muted">' + (I18N.lang === 'bn' ? 'এখনও কোনো ডাউনলোড নেই।' : 'No downloads recorded yet.') + '</p>') +
      '<button type="button" class="btn sm" id="clearHistory">' + (I18N.lang === 'bn' ? 'ইতিহাস মুছুন' : 'Clear history') + '</button>';
    const form = $('#profileForm');
    form.addEventListener('submit', e => { e.preventDefault(); const name = String(new FormData(form).get('name') || '').trim(); localSet('arman.profile', { name }); alert(I18N.lang === 'bn' ? 'প্রোফাইল নাম সংরক্ষিত হয়েছে।' : 'Profile name saved.'); });
    $('#clearHistory').addEventListener('click', () => { localSet('arman.downloads', []); profileSettings(); });
  }

  function trackDownload(a) {
    const items = localGet('arman.downloads', []);
    items.push({ id: a.id, name: a.name, date: new Date().toLocaleString() });
    localSet('arman.downloads', items.slice(-100));
  }

  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('#dl a.btn');
    if (!link) return;
    const id = new URLSearchParams(location.search).get('id');
    const a = A.apps.find(x => x.id === id);
    if (a && a.available !== false) trackDownload(a);
  });

  function render() {
    if (page === 'settings') profileSettings();
    else if (page === 'home') home();
    else if (page === 'details') detail();
    else if (page === 'download') download();
    else list();
  }

  // In-app navigation for the main store sections: swap content without a document reload.
  A.navigateStore = async function (href, addHistory = true) {
    const target = new URL(href, location.href);
    if (target.origin !== location.origin || !['games.html', 'apps.html', 'categories.html'].includes(target.pathname.split('/').pop())) return false;
    try {
      const response = await fetch(target.href, { cache: 'no-cache' });
      if (!response.ok) return false;
      const parsed = new DOMParser().parseFromString(await response.text(), 'text/html');
      const nextMain = parsed.querySelector('#main'), currentMain = $('#main');
      if (!nextMain || !currentMain) return false;
      const nextTabs = parsed.querySelector('.store-tabs'), currentTabs = $('.store-tabs');
      currentMain.replaceWith(nextMain);
      if (currentTabs && nextTabs) currentTabs.replaceWith(nextTabs);
      else if (!currentTabs && nextTabs) document.body.insertBefore(nextTabs, nextMain);
      else if (currentTabs && !nextTabs) currentTabs.remove();
      page = parsed.body.dataset.page || 'apps';
      qs = new URLSearchParams(target.search);
      document.body.dataset.page = page;
      document.title = parsed.title || 'ARMAN APP STORE';
      if (I18N && I18N.apply) I18N.apply();
      A.state.cat = qs.get('cat') || (page === 'games' ? 'Games' : '');
      A.state.q = qs.get('q') || '';
      A.state.sort = 'latest';
      bindList();
      render();
      const navPath = target.pathname.split('/').pop();
      document.querySelectorAll('.play-bottom-nav a').forEach(link => {
        const u = new URL(link.href, location.href);
        const p = u.pathname.split('/').pop();
        const selected = (p === navPath) || (p === 'categories.html' && navPath === 'categories.html' && u.search === target.search);
        if (selected) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
      });
      if (addHistory) history.pushState({ storePage: true }, '', target.pathname + target.search);
      window.scrollTo(0, 0);
      const searchOverlay = document.getElementById('quick-search-overlay'); if (searchOverlay) searchOverlay.remove();
      document.dispatchEvent(new Event('storepagechange'));
      return true;
    } catch (error) { return false; }
  };
  window.addEventListener('popstate', event => {
    if (event.state && event.state.storePage) A.navigateStore(location.href, false);
  });

  async function init() {
    if (!NEED.includes(page)) return;
    const msg = $('#msg');
    try {
      const r = await fetch('apps.json', { cache: 'no-cache' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const j = await r.json();
      const base = (Array.isArray(j) ? j : j.apps || []).filter(a => a && a.id && a.name);
      let published = [];
      try {
        const cfg = {url:'https://xnmhixwthwpjbjxvogke.supabase.co',key:'sb_publishable_9aEfreL4jEScHxdU0EipVQ_U3WcLrbX'};
        const response = await fetch(cfg.url + '/rest/v1/store_apps?select=*&status=eq.published&order=updated_at.desc', {headers:{apikey:cfg.key,Authorization:'Bearer '+cfg.key}});
        if (response.ok) published = (await response.json()).map(a => ({
          id:a.slug, name:a.name, developer:a.developer||'ARMAN', category:a.category||'Apps',
          description:a.description||'', icon:a.icon_url||'logo.svg', screenshots:Array.isArray(a.screenshots)?a.screenshots:[],
          version:a.latest_version||'1.0.0', size:'—', minAndroid:'—', apk:a.apk_url||'',
          changelog:a.release_notes||'', releaseDate:a.created_at, updateDate:a.updated_at,
          downloads:0, featured:false, available:!!a.apk_url, databaseId:a.id
        }));
      } catch (dbError) { /* Continue showing the local catalog if the backend is unavailable. */ }
      const byId = new Map(base.map(a => [a.id,a]));
      published.forEach(a => byId.set(a.id,a));
      A.apps = Array.from(byId.values());
      if (msg) msg.innerHTML = '';
      if (!['home', 'details', 'download'].includes(page)) bindList();
      render();
      document.dispatchEvent(new Event('appsloaded'));
    } catch (e) {
      if (msg) {
        msg.innerHTML = '<p class="empty">' + T('load_error') + '</p><button class="btn sm" id="retry">' + T('retry') + '</button>';
        $('#retry').addEventListener('click', () => location.reload());
      }
    }
  }
  document.addEventListener('langchange', () => { if (A.apps.length) { render(); } });
  document.addEventListener('DOMContentLoaded', init);
})();
