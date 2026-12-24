/* Keeps the whole game on the device, so it opens with no internet. tools/stamp.sh writes the two lines below before each push.
   The page itself comes from the internet if it can (so updates arrive), and from the device if not. */
const V = '2612241115';
const FILES = ['../app.js?v=2612241115','../data/characters.js?v=2612241115','../data/han-strokes.js?v=2612241115','../data/zhuyin.js?v=2612241115','./','audio/bmama/calor.m4a','audio/bmama/comemas.m4a','audio/bmama/comer.m4a','audio/bmama/cuidado.m4a','audio/bmama/driving.m4a','audio/bmama/fria.m4a','audio/bmama/hola.m4a','audio/bmama/muybien.m4a','audio/bmama/sandwiches.m4a','audio/bmama/sisisi.m4a','audio/grandad/drysoup.m4a','audio/grandad/eleven.m4a','audio/grandad/gday.m4a','audio/grandad/keys.m4a','audio/grandad/pay.m4a','audio/grandad/thereyet.m4a','audio/grandad/tuckin.m4a','audio/waigong/behkhun.m4a','audio/waigong/biankiann.m4a','audio/waigong/holah.m4a','audio/waigong/hongthai.m4a','audio/waigong/khiau.m4a','audio/waigong/laikhi.m4a','audio/waigong/lihoo.m4a','audio/waigong/lohhoo.m4a','audio/waigong/siannmih.m4a','audio/waigong/tosia.m4a','audio/waipo/hoo.m4a','audio/waipo/jiapa.m4a','audio/waipo/ketsiah.m4a','audio/waipo/khun.m4a','audio/waipo/kinlai.m4a','audio/waipo/kuaisun.m4a','audio/waipo/mthang.m4a','audio/waipo/siosim.m4a','audio/waipo/siunn.m4a','audio/waipo/suiah.m4a','audio/waipo/tease.m4a','bag.js?v=2612241115','books.js?v=2612241115','butterfly.jpg','cast-art.js?v=2612241115','ch1.js?v=2612241115','checks.js?v=2612241115','dev.js?v=2612241115','ep1.js?v=2612241115','ep2.js?v=2612241115','ep3.js?v=2612241115','ep4.js?v=2612241115','ep5.js?v=2612241115','ep6.js?v=2612241115','ep7.js?v=2612241115','ep8.js?v=2612241115','ep9.js?v=2612241115','fonts/andika-latin-400-italic.woff2','fonts/andika-latin-400-normal.woff2','fonts/andika-latin-700-normal.woff2','fonts/andika-latin-ext-400-normal.woff2','fonts/fredoka-latin-wght-normal.woff2','fonts/story-emoji.woff2','game.css?v=2612241115','game.js?v=2612241115','icons/192.png','icons/512.png','icons/maskable.png','install.js?v=2612241115','jigsaw.js?v=2612241115','listen.js?v=2612241115','main.js?v=2612241115','manifest.json','map.js?v=2612241115','myvoice.js?v=2612241115','pen.js?v=2612241115','phonics-audio.js?v=2612241115','phonics.js?v=2612241115','photos.js?v=2612241115','photos/lakes.jpg','photos/lookout.jpg','photos/soldiers.jpg','photos/wall.jpg','play.js?v=2612241115','puzzles.js?v=2612241115','readings.js?v=2612241115','scene-art.js?v=2612241115','scenery.js?v=2612241115','story.js?v=2612241115','strokes.js?v=2612241115','trans-words.js?v=2612241115','translate.js?v=2612241115','travel.js?v=2612241115','visits.js?v=2612241115','voices.js?v=2612241115'];
const CACHE = 'butterfly-' + V;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('butterfly-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    if (!/\/butterfly\/(index\.html)?$/.test(u.pathname)) return;
    const saved = () => caches.match('./', { ignoreSearch: true });
    e.respondWith(Promise.race([fetch(r), new Promise((_, no) => setTimeout(no, 4000))]).catch(() => saved().then(x => x || fetch(r))));
    return;
  }
  e.respondWith(caches.match(r).then(async hit => {
    if (!hit) return fetch(r);
    const range = /bytes=(\d+)-(\d*)/.exec(r.headers.get('range') || ''); if (!range) return hit;
    // Sound players ask for a piece of the file.
    const all = await hit.arrayBuffer(), a = +range[1], b = range[2] ? +range[2] : all.byteLength - 1;
    return new Response(all.slice(a, b + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'audio/mp4', 'Content-Range': `bytes ${a}-${b}/${all.byteLength}`, 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' } });
  }));
});
