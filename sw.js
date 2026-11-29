/* ARMAN APP STORE - sw.js : offline support & update detection.
   Change VERSION whenever you upload new site files so users get the "Update now" banner. */
const VERSION = 'arman-store-v1.8.2';
const CORE = ['./', 'index.html', 'apps.html', 'games.html', 'app-details.html', 'categories.html', 'search.html', 'updates.html', 'popular.html', 'about.html', 'contact.html', 'privacy.html', 'terms.html', 'settings.html', 'account.html', 'manage.html', 'safety.html', 'download.html', 'admin.html', 'offline.html',
  'manage.js', 'login.html', 'auth.js', 'supabase-config.js', 'style.css', 'app.js', 'search.js', 'language.js', 'settings.js', 'admin.js', 'apps.json', 'logo.svg', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {}))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const fresh = req.mode === 'navigate' || url.pathname.endsWith('/apps.json');
  if (fresh) {
    e.respondWith(fetch(req).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('offline.html') : Response.error()))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
