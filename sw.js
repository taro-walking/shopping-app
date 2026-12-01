// =====================================================================
// 1. キャッシュ（一時記憶データ）の名前と保存対象ファイル一覧（v1.2）
// =====================================================================
const CACHE_NAME = 'shopping-app-8stores-v1.2';

const URLS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

// =====================================================================
// 2. 初回インストール時：指定ファイルをスマホ内にキャッシュ保存
// =====================================================================
self.addEventListener('install', (event) => {
  // 新しいバージョンを待機させず即座に有効化準備へ進める
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLS_TO_CACHE);
    })
  );
});

// =====================================================================
// 3. バージョン有効化時：古いキャッシュ（v1.1など）を自動削除
// =====================================================================
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// =====================================================================
// 4. 通信発生時：キャッシュがあれば即座に返し、無ければネットから取得
// =====================================================================
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

// ===== 以上で sw.js（v1.2）のコードはすべて終了です =====