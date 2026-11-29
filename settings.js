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

  function banner(reg) {
    if (document.getElementById('updbar')) return;
    const d = document.createElement('div');
    d.id = 'updbar'; d.className = 'updbar'; d.setAttribute('role', 'status');
    d.innerHTML = '<span></span><button class="btn sm"></button>';
    d.firstChild.textContent = I18N.t('update_msg');
    const b = d.querySelector('button'); b.textContent = I18N.t('reload');
    b.onclick = () => { if (reg.waiting) reg.waiting.postMessage('SKIP_WAITING'); else location.reload(); };
    document.body.appendChild(d);
  }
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
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded && sessionStorage.getItem('arman.upd')) { reloaded = true; location.reload(); } });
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
      if (key === 'games') return path === 'categories.html' && new URLSearchParams(location.search).get('cat') === 'Games';
      if (key === 'tools') return path === 'categories.html' && new URLSearchParams(location.search).get('cat') === 'Tools';
      if (key === 'search') return path === 'search.html';
      return ['account.html','settings.html','manage.html','safety.html','admin.html'].includes(path);
    };
    const items = [
      ['apps','▦','Apps','apps.html'],
      ['games','🎮','Games','categories.html?cat=Games'],
      ['tools','🛠','Tools','categories.html?cat=Tools'],
      ['search','⌕','Search','search.html'],
      ['account','●','Account','account.html']
    ];
    const nav = document.createElement('nav');
    nav.className = 'play-bottom-nav';
    nav.setAttribute('aria-label','Main navigation');
    nav.innerHTML = items.map(([key,icon,label,url]) => '<a href="'+url+'"'+(active(key)?' aria-current="page"':'')+'><span class="play-nav-icon" aria-hidden="true">'+icon+'</span><span>'+label+'</span></a>').join('');
    document.body.appendChild(nav);
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountPlayNav();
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
