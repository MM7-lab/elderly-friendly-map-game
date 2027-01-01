// 有網絡用最新版，斷網用上次載入嘅版本
const C = 'efmap-v2', F = ['./', 'index.html', 'host.html', 'print.html', 'css/style.css', 'js/data.js', 'js/art.js', 'js/game.js', 'js/host.js', 'img/cover.webp', 'img/board.webp',
  ...['mtr', 'crossing', 'bus', 'path', 'mall', 'hospital', 'home'].flatMap(i => [`img/${i}-before.webp`, `img/${i}-after.webp`])];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('efmap-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
