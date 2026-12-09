/* RootVocab PWA service worker（M5 · 2026-12-08）。
 * 策略：
 *  - 页面导航 → 网络优先（拿最新版），失败回退缓存（离线可用）
 *  - 其余同源 GET（bundle、字体、图标）→ 缓存优先，未命中走网络并写入缓存
 *  - 跳过 expo 开发态请求（dev=true / hot=），不干扰本地热更新
 * 升级内容后把 CACHE 版本号 +1，旧缓存会在 activate 时清除。 */
const CACHE = 'rootvocab-v2';
const PRECACHE = ['/', '/manifest.json', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/favicon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('dev') || url.searchParams.has('hot')) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('/')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
