/* La Strada del Futuro · offline cache. (c) 2026 Assunta Scotto. */
var CACHE = 'lastrada-v2';
var FILES = ['./'].concat(["app.js", "links.html", "audio/C1.mp3", "audio/C2.mp3", "audio/C3.mp3", "audio/L00.mp3", "audio/L01.mp3", "audio/L02.mp3", "audio/L03.mp3", "audio/L04.mp3", "audio/L05.mp3", "audio/L06.mp3", "audio/L07.mp3", "audio/L08.mp3", "audio/L09.mp3", "audio/L10.mp3", "audio/L11.mp3", "audio/L12.mp3", "audio/L13.mp3", "audio/L14.mp3", "audio/L15.mp3", "audio/L16.mp3", "audio/L17.mp3", "audio/L18.mp3", "audio/L19.mp3", "audio/L20.mp3", "audio/L21.mp3", "audio/L22.mp3", "audio/L23.mp3", "audio/L24.mp3", "audio/L25.mp3", "audio/L26.mp3", "audio/L27.mp3", "audio/L28.mp3", "audio/L29.mp3", "audio/L30.mp3", "audio/L31.mp3", "audio/L32.mp3", "audio/L33.mp3", "audio/L34.mp3", "audio/L35.mp3", "audio/L36.mp3", "audio/L37.mp3", "audio/song.mp3", "content.js", "data.js", "fonts/bricolage.woff2", "fonts/manrope.woff2", "img/boh.webp", "img/icon.png", "img/s01-t.webp", "img/s01.webp", "img/s02-t.webp", "img/s02.webp", "img/s03-t.webp", "img/s03.webp", "img/s04-t.webp", "img/s04.webp", "img/s05-t.webp", "img/s05.webp", "img/s06-t.webp", "img/s06.webp", "img/s07-t.webp", "img/s07.webp", "img/s08-t.webp", "img/s08.webp", "img/s09-t.webp", "img/s09.webp", "img/s10-t.webp", "img/s10.webp", "img/s11-t.webp", "img/s11.webp", "img/s12-t.webp", "img/s12.webp", "index.html", "style.css"]);
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (e.request.headers.get('range')) { e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request, { ignoreSearch: true }); })); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    var net = fetch(e.request).then(function (r) { if (r && r.ok && r.type === 'basic') { var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); } return r; }).catch(function () { return hit; });
    return hit || net;
  }));
});
