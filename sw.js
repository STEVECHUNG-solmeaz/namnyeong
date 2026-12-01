// 남녕경제인협의회 오프라인 캐시 — 새 버전을 올리면 CACHE 이름의 숫자만 올려 주세요.
const CACHE = "nn-v3-1";
const CORE = ["./", "index.html", "manifest.webmanifest",
  "img/net.jpg", "img/house.jpg", "img/act.jpg", "img/hall.jpg",
  "img/icon-192.png", "img/icon-512.png", "img/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 항상 최신 파일을 먼저 받아 오고, 인터넷이 끊겼을 때만 저장본을 보여 준다.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match("index.html")))
  );
});
