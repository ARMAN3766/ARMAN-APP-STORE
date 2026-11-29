/* ARMAN APP STORE - settings.js : theme, PWA install, updates, cache, settings page */
(function () {
  'use strict';
  const VER = '1.0.0', TK = 'arman.theme';
  window.ARMAN_VERSION = VER;
  const store = I18N.store;
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : { matches: true };
  function applyTheme() {
    const m = store.get(TK, 'dark');
    const dark = m === 'dark' || (m === 'system' && mq.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = dark ? '#050b1f' : '#f3f6ff';
  }
  applyTheme();
  if (mq.addEventListener) mq.addEventListener('change', applyTheme);

  let deferred = null;
  const showInstall = on => document.querySelectorAll('[data-install]').forEach(b => { b.hidden = !on; });
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; showInstall(true); });
  window.addEventListener('appinstalled', () => { deferred = null; showInstall(false); });

  function banner(reg) { if (reg.waiting) reg.waiting.postMessage('SKIP_WAITING'); }
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('sw.js').then(reg => {
      if (reg.waiting && navigator.serviceWorker.controller) banner(reg);
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (w) w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) banner(reg); });
      });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#updbar button')) sessionStorage.setItem('arman.upd', '1'); });
  }

  function hideSplash() {
    const s = document.getElementById('splash');
    if (!s) return;
    s.classList.add('hide'); setTimeout(() => s.remove(), 500);
  }

  function mountPlayNav() {
    if (document.querySelector('.play-bottom-nav')) return;
    const path = location.pathname.split('/').pop() || 'index.html';
    const active = key => {
      if (key === 'apps') return ['index.html','apps.html','app-details.html','download.html','updates.html','popular.html'].includes(path);
      if (key === 'games') return path === 'games.html' || (path === 'categories.html' && new URLSearchParams(location.search).get('cat') === 'Games');
      if (key === 'tools') return path === 'categories.html' && new URLSearchParams(location.search).get('cat') === 'Tools';
      if (key === 'search') return path === 'search.html';
      return ['account.html','settings.html','manage.html','safety.html','admin.html','login.html'].includes(path);
    };
    const items = [
      ['games','🎮','Games','games.html'],
      ['apps','▦','Apps','apps.html'],
      ['tools','🛠','Tools','categories.html?cat=Tools'],
      ['search','⌕','Search','search.html?focus=1'],
      ['account','●','Account','account.html']
    ];
    const nav = document.createElement('nav');
    nav.className = 'play-bottom-nav';
    nav.setAttribute('aria-label','Main navigation');
    nav.innerHTML = items.map(([key,icon,label,url]) => '<a href="'+url+'"'+(active(key)?' aria-current="page"':'')+'><span class="play-nav-icon" aria-hidden="true">'+icon+'</span><span>'+label+'</span></a>').join('');
    document.body.appendChild(nav);
    const searchLink = nav.querySelector('a[href^="search.html"]');
    if (searchLink) searchLink.addEventListener('click', e => {
      e.preventDefault();
      let overlay = document.getElementById('quick-search-overlay');
      if (overlay) { const field = overlay.querySelector('input'); if (field) { field.focus({ preventScroll: true }); field.select(); } return; }
      overlay = document.createElement('section');
      overlay.id = 'quick-search-overlay'; overlay.className = 'quick-search-overlay';
      overlay.innerHTML = '<header class="search-header"><button type="button" class="search-back" id="close-quick-search" aria-label="Close">‹</button><form class="searchbox play-searchbox" id="quick-search-form" action="search.html"><span class="search-leading">⌕</span><input id="quick-search-input" name="q" type="search" placeholder="Search apps & games" autocomplete="off" inputmode="search" enterkeyhint="search" autofocus><button type="button" class="voice-button" id="quick-voice" aria-label="Voice search">🎙</button></form></header><div class="quick-search-content"><h2>Explore apps & games</h2><p class="muted">Browse categories</p><div class="search-category-grid"><a class="search-category" href="games.html"><span class="search-category-icon">🎮</span><span>Games</span><span class="search-category-arrow">›</span></a><a class="search-category" href="apps.html"><span class="search-category-icon">▦</span><span>Apps</span><span class="search-category-arrow">›</span></a><a class="search-category" href="categories.html?cat=Tools"><span class="search-category-icon">🛠</span><span>Tools</span><span class="search-category-arrow">›</span></a><a class="search-category" href="categories.html?cat=Education"><span class="search-category-icon">📚</span><span>Education</span><span class="search-category-arrow">›</span></a><a class="search-category" href="categories.html?cat=Entertainment"><span class="search-category-icon">▶</span><span>Entertainment</span><span class="search-category-arrow">›</span></a></div></div>';
      document.body.appendChild(overlay);
      const field = overlay.querySelector('input');
      const close = () => { overlay.remove(); };
      overlay.querySelector('#close-quick-search').addEventListener('click', close);
      overlay.querySelector('form').addEventListener('submit', ev => { ev.preventDefault(); const value=field.value.trim(); location.href='search.html'+(value?'?q='+encodeURIComponent(value):''); });
      overlay.querySelector('#quick-voice').addEventListener('click', () => {
        const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
        if (!Speech) { alert('এই ব্রাউজারে ভয়েস সার্চ সমর্থিত নয়।'); return; }
        const rec=new Speech(); rec.lang='bn-BD'; rec.interimResults=false;
        rec.onresult=ev=>{const value=ev.results[0][0].transcript; field.value=value; location.href='search.html?q='+encodeURIComponent(value);};
        rec.start();
      });
      // Keep the first tap lightweight; a second tap on Search focuses the field
      // directly from the user's gesture so Android can open its on-screen keyboard.
      field.focus({ preventScroll: true });
      field.addEventListener('click', () => field.focus({ preventScroll: true }));
    });
  }

  // Prevent Android Chrome's pull-to-refresh gesture at the top of the app.
  // Keep ordinary vertical scrolling available everywhere else.
  let touchStartY = 0;
  document.addEventListener('touchstart', e => {
    if (e.touches && e.touches.length === 1) touchStartY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!e.touches || e.touches.length !== 1) return;
    const movingDown = e.touches[0].clientY > touchStartY;
    const atTop = (document.scrollingElement || document.documentElement).scrollTop <= 0;
    if (movingDown && atTop) e.preventDefault();
  }, { passive: false });

  document.addEventListener('DOMContentLoaded', () => {
    history.replaceState({ storePage: true }, '', location.href);
    mountPlayNav();
    // Main sections stay inside the installed app shell; no full-page navigation flash.
    document.addEventListener('click', async e => {
      const link = e.target.closest && e.target.closest('a[href]');
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !['games.html','apps.html','categories.html'].includes(url.pathname.split('/').pop())) return;
      if (link.closest('.play-bottom-nav') || link.closest('.store-tabs') || link.closest('.quick-search-overlay')) {
        if (window.ARMAN && typeof window.ARMAN.navigateStore === 'function') {
          e.preventDefault();
          const ok = await window.ARMAN.navigateStore(url.href);
          if (!ok) location.href = url.href;
        }
      }
    });
    registerSW();
    setTimeout(hideSplash, 2500);
    window.addEventListener('load', () => setTimeout(hideSplash, 350));
    document.querySelectorAll('[data-install]').forEach(b => {
      b.hidden = !deferred;
      b.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) { /* ignore */ } deferred = null; showInstall(false); });
    });
    // Settings page
    if (document.body.dataset.page !== 'settings') return;
    document.querySelectorAll('input[name=lang]').forEach(r => { r.checked = r.value === I18N.lang; r.addEventListener('change', () => I18N.set(r.value)); });
    document.querySelectorAll('input[name=theme]').forEach(r => { r.checked = r.value === store.get(TK, 'dark'); r.addEventListener('change', () => { store.set(TK, r.value); applyTheme(); }); });
    const v = document.getElementById('appver'); if (v) v.textContent = VER;
    const cb = document.getElementById('clearCache'), cm = document.getElementById('cacheMsg');
    if (cb) cb.addEventListener('click', async () => {
      try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } } catch (e) { /* ignore */ }
      cm.textContent = I18N.t('s_cache_done');
    });
    const note = document.getElementById('installNote'); if (note) setTimeout(() => { note.hidden = !!deferred; }, 1200);
  });
})();
