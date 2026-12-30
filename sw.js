// app shell cache
const CACHE = "mission-v63";
const FILES = ["./", "index.html", "style.css?v=63", "js/app.js?v=63", "js/mission.js?v=63", "favicon.svg", "manifest.webmanifest", "js/live.js?v=63", "js/firebase-config.js?v=63"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // never cache firestore or other sites: mission and profile data
  // must not sit in cache storage or come back stale offline
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
