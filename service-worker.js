/* ============================================================
   PULSE — Service-Worker (PWA / Offline)
   Strategie: App-Shell "cache-first", externe APIs/Fonts
   werden nicht abgefangen (immer live).
   ============================================================ */
const CACHE = "pulse-v1";

// Relative Pfade → funktioniert auch in einem GitHub-Unterverzeichnis
const APP_SHELL = [
  "./",
  "index.html",
  "nutrition.html",
  "about.html",
  "css/style.css",
  "js/i18n.js",
  "js/app.js",
  "js/dashboard.js",
  "js/nutrition.js",
  "manifest.json",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-512.png"
];

// Installation: App-Shell vorab cachen
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(APP_SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

// Aktivierung: alte Caches aufräumen
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

// Abruf: nur eigene Origin abfangen (APIs & Google Fonts laufen unverändert durch)
self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // Open-Meteo, TheMealDB, Fonts …

  event.respondWith(
    caches.match(req).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        return res;
      }).catch(function () {
        // Offline-Fallback für Seitennavigation
        if (req.mode === "navigate") return caches.match("./index.html");
      });
    })
  );
});
