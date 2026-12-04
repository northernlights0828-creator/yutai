// オフライン対応。ネットにつながる時は常に最新を取り、つながらない時だけ保存しておいた版を使う。
// (こうしておくと、ファイルを更新したときに版番号を上げなくても自動で新しい版になる)
// キャッシュ名は "yutai-" で始める。同じ github.io にある他のアプリ(カブ価予想)のキャッシュは消さない。
var PREFIX = 'yutai-';
var CACHE = PREFIX + 'v1';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;   // GitHub APIなど外部は触らない
  e.respondWith(fetch(e.request).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return res;
  }).catch(function () {
    return caches.open(CACHE).then(function (c) { return c.match(e.request, { ignoreSearch: true }); });
  }));
});
