// Vokabelkasten – Offline-Speicher. Bei jeder neuen Version CACHE-Namen erhöhen.
const CACHE = 'vokabelkasten-1.1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Neue Listen (listen/…): immer zuerst aus dem Netz, offline die letzte Kopie
  if (url.origin === location.origin && url.pathname.includes('/listen/')) {
    e.respondWith(fetch(req.url, {cache: 'no-store'}).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req.url, copy)); } return r; })
      .catch(() => caches.match(req.url)));
    return;
  }
  // App-Seite: zuerst Netz (damit Updates sofort ankommen), sonst Offline-Kopie
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('/index.html'))) {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Schriften, Icons, Texterkennung: aus dem Speicher, sonst laden und merken
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(url.host)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    })));
  }
});
