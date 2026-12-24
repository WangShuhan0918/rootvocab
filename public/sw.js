/* RootVocab PWA service worker（M5 · 2026-12-08）。
 * 策略：
 *  - 页面导航 → 网络优先（拿最新版），失败回退缓存（离线可用）
 *  - 其余同源 GET（bundle、字体、图标）→ 缓存优先，未命中走网络并写入缓存
 *  - 跳过 expo 开发态请求（dev=true / hot=），不干扰本地热更新
 * 升级纪律：不 skipWaiting、不 clients.claim——新 SW 等旧页面全部关闭后才生效，
 * 避免在线切换时清旧缓存砸落在途的 chunk eval（iOS 曾因此弹「Script error.」）。
 * ⚠️ 改本文件后：同时更新 PwaRegister 的注册 URL 查询参数（如 ?v=日期b）——
 * EAS 给 sw.js 的 cache-control 是 max-age=3600，URL 不变时 CDN 边缘会缓存旧版最长 1 小时。
 * 升级内容后把 CACHE 版本号 +1，旧缓存会在 activate 时清除。 */
const CACHE = 'rootvocab-v7';
const PRECACHE = ['/', '/manifest.json', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/favicon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE).catch(() => undefined))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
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

  const isStaticAsset =
    /\.(?:js|mjs|css|json|woff2?|ttf|png|jpg|jpeg|webp|svg)$/i.test(url.pathname) ||
    url.pathname.startsWith('/_expo/') ||
    url.pathname.startsWith('/assets/');

  if (isStaticAsset) {
    // 代码、数据、字体等静态资源使用网络优先：部署新版本后，不让旧 bundle
    // 在 PWA 中继续覆盖新题型逻辑；离线时仍回退到上次成功缓存。
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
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
