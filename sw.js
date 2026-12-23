// オフライン対応。ページは最新版を優先し、つながらないときは保存済みを使う。
const CACHE = 'poker-chips-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // 同じ github.io の他アプリのキャッシュは消さない
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('poker-chips-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const store = async (key, res) => {
  if (res.ok || res.type === 'opaque') await (await caches.open(CACHE)).put(key, res.clone());
  return res;
};
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then(r => store('./', r)).catch(() => caches.match('./')));
  } else if (url.origin === location.origin || FONTS.includes(url.hostname)) {
    e.respondWith(caches.match(request).then(hit => hit || fetch(request).then(r => store(request, r))));
  }
});
