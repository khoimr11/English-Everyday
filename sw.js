/* Offline cache: app shell, network-first so updates arrive quickly */
const CACHE = "ee-v112";
const ASSETS = ["./","index.html","css/app.css","js/data-units.js","js/data-extra.js","js/data-vocab.js","js/data-library.js","js/data-library2.js","js/data-library3.js","js/data-library4.js","js/config.js","js/cloud.js","js/vendor/supabase.js","js/audio-index.js","js/speech.js","js/fun.js","js/app.js","js/data-chat.js","js/data-chat2.js","js/data-chat3.js","js/chat.js","js/journey.js","js/assess.js","js/hub.js","js/league.js","js/skills.js","js/extras.js","js/trailer.js","js/vocab-catalog.js","js/vocab.js","js/data-tips.js","js/lesson.js","js/clinic.js","js/roadmap.js","js/stories-q.js","js/stories.js","js/data-daily.js","js/weekly.js","js/data-numbers.js","js/smart.js","js/sharecard.js","js/ielts.js","js/grammar-data.js","js/grammar.js","css/grammar.css","js/ipa.js","js/mnemonics.js","js/mnemonics2.js","js/mnemonics3.js","js/mnemonics4.js","js/mnemonics5.js","js/mnemonics6.js","js/mnemonics7.js","js/mnemonics8.js","js/mnemonics9.js","js/art-map.js","js/art.js","js/data-world.js","icon.svg","icon-192.png","icon-180.png","manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (/\.(mp4|m4a)$/.test(new URL(e.request.url).pathname) || e.request.headers.get("range")) return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request,{ignoreSearch:true}).then(r => r || caches.match("index.html"))));
});
