const CACHE_NAME = 'scorebeats-piano-cache-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// インストール時に基本ファイルをキャッシュ
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
});

// 古いバージョンのキャッシュを自動削除
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// リクエスト処理：HTMLはネット優先（常に最新版を反映）、音源・ライブラリ・MIDIはキャッシュ優先＋自動保存
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // アクセス解析スクリプトはキャッシュ対象外
  if (url.hostname.includes('cloudflareinsights.com')) return;

  const isHtmlNav = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');

  if (isHtmlNav) {
    // ネット優先（更新を即反映）→ オフライン時はキャッシュから起動
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // Salamander音源(.mp3)・VexFlow・Tone.js・MIDIライブラリは一度読み込んだらキャッシュから即応答
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
