const CACHE_NAME = "shopping-app-v1.1"; // キャッシュ名をv1.1に更新してiPhoneに最新版を読み込ませる
const ASSETS = [ // オフライン用に保存するファイル一覧
  "./", // ルートパス
  "./index.html", // アプリ本体HTML
  "./manifest.json", // PWA設定ファイル
  "./icon.png" // アプリアイコン画像
]; // ASSETS配列の終了

self.addEventListener("install", (event) => { // Service Workerインストール時の処理
  event.waitUntil( // キャッシュ保存が完了するまで待機
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)) // 指定ファイルをすべてキャッシュに保存
  ); // waitUntil終了
  self.skipWaiting(); // 新しいバージョンを待機せず即座に有効化
}); // installイベント終了

self.addEventListener("activate", (event) => { // 新しいService Workerが有効化された時の処理
  event.waitUntil( // 古いキャッシュの削除が完了するまで待機
    caches.keys().then((keys) => // 保存されている全キャッシュ名を取得
      Promise.all( // 複数削除を並列実行
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)) // v1.1以外の古いキャッシュを削除
      ) // Promise.all終了
    ) // then終了
  ); // waitUntil終了
  self.clients.claim(); // 開いている全画面に即座に新しい制御を適用
}); // activateイベント終了

self.addEventListener("fetch", (event) => { // 通信発生時の処理（オフライン対応）
  event.respondWith( // キャッシュまたはネットワークから応答を返す
    caches.match(event.request).then((cached) => cached || fetch(event.request)) // キャッシュにあれば即表示、なければネット取得
  ); // respondWith終了
}); // fetchイベント終了
// --- sw.js（v1.1）の終端 ---