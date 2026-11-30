// ▼ 保存するキャッシュ（一時記憶データ）の名前とバージョンを定義します（v1.1へ更新）
const CACHE_NAME = 'shopping-app-8stores-v1.1';

// ▼ オフラインでも動作させるためにスマホ内に保存しておくファイル一覧を開始します
const URLS_TO_CACHE = [
  // ▼ アプリのルート（基準）パスを指定します
  './',
  // ▼ メイン画面のHTMLファイルを指定します
  './index.html',
  // ▼ PWA設定のJSONファイルを指定します
  './manifest.json',
  // ▼ ホーム画面用のアプリアイコン画像を指定します
  './icon.png'
// ▼ キャッシュ対象ファイル一覧の配列を閉じます
];

// ▼ アプリの初回インストール時に実行されるイベント処理を開始します
self.addEventListener('install', (event) => {
  // ▼ 新しいバージョンを待機させず即座に有効化準備へ進めます
  self.skipWaiting();
  // ▼ キャッシュの保存処理が完了するまでインストール完了を待機させます
  event.waitUntil(
    // ▼ 指定した名前のキャッシュ領域を開きます
    caches.open(CACHE_NAME)
      // ▼ キャッシュ領域が開けたら中の処理を実行します
      .then((cache) => {
        // ▼ 定義したファイル一覧をすべてキャッシュ内に保存します
        return cache.addAll(URLS_TO_CACHE);
      // ▼ キャッシュ保存のthen処理を閉じます
      })
  // ▼ waitUntil処理を閉じます
  );
// ▼ installイベントリスナーを閉じます
});

// ▼ アプリが有効化（アップデート等）された時に実行されるイベント処理を開始します
self.addEventListener('activate', (event) => {
  // ▼ 古いキャッシュの削除が終わるまで有効化処理を待機させます
  event.waitUntil(
    // ▼ 保存されているすべてのキャッシュ名の一覧を取得します
    caches.keys().then((cacheNames) => {
      // ▼ すべてのキャッシュ削除処理が完了するのを待ちます
      return Promise.all(
        // ▼ キャッシュ名を1つずつ取り出して順番にチェックします
        cacheNames.map((cacheName) => {
          // ▼ 現在の最新バージョン名と一致しない古いキャッシュかどうか判定します
          if (cacheName !== CACHE_NAME) {
            // ▼ 古いバージョンのキャッシュデータを削除して容量を空けます
            return caches.delete(cacheName);
          // ▼ if文の判定ブロックを閉じます
          }
        // ▼ map関数を閉じます
        })
      // ▼ Promise.allを閉じます
      );
    // ▼ caches.keys().thenを閉じます
    }).then(() => self.clients.claim()) // ▼ 開いている全画面を即座に最新バージョン制御へ切り替えます
  // ▼ waitUntil処理を閉じます
  );
// ▼ activateイベントリスナーを閉じます
});

// ▼ アプリがファイルやデータを読み込もうとした時に実行される通信処理を開始します
self.addEventListener('fetch', (event) => {
  // ▼ ブラウザの標準通信に割り込んで独自の応答を返します
  event.respondWith(
    // ▼ リクエストされたファイルがスマホ内のキャッシュにあるか探します
    caches.match(event.request)
      // ▼ 検索結果（response）を受け取って次の処理へ進みます
      .then((response) => {
        // ▼ キャッシュ内にデータが見つかればそれを即座に返し、無ければネットから取得します
        return response || fetch(event.request);
      // ▼ caches.match().thenを閉じます
      })
  // ▼ respondWith処理を閉じます
  );
// ▼ fetchイベントリスナーを閉じます
});

// ===== 以上で sw.js（v1.1）のコードはすべて終了です（この行が最終行です） =====