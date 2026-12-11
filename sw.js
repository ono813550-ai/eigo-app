// オフラインでも開けるようにするための仕組み（Service Worker）。
// ネットにつながっているときは最新のファイルを取りに行き、つながらないときは保存しておいたファイルを使う。
const CACHE = "eigo-yarinaoshi-v14";
const FILES = ["./", "index.html", "data.js", "words.js", "reading.js", "tips.js", "word-kana.js", "practical.js", "units-extra.js", "q-ja.js", "words-extra.js", "reading-extra.js", "firebase-config.js", "cloud.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request.url, { cache: "no-cache" }).then(res => {  // 毎回サーバーに新しい版があるか確かめる
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
