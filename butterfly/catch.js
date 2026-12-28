/* What she taps goes in the sticker book (📘 in the bag).
   - What goes past (VISITORS in play.js): she catches it, and it is gone. A scooter only stops to beep.
   - A thing in the picture (SPOTS: boxes in the picture, 1200 × 700, as in scene-art.js): a sticker of it. The thing stays. The first box that fits wins.
   - Somebody: a sticker of them, once.
   It costs nothing and nothing gets hurt. The first of each kind is 1 coin. S.caught = { '🐭': how many, '@bao': 1 }.
   CATCH: the picture, its word in English and in Chinese. a = an animal, t = a thing. */
const CATCH = { a: { '🐭': ['mouse', '老鼠'], '🐈': ['cat', '貓'], '🐈‍⬛': ['black cat', '黑貓'], '🐕': ['dog', '狗'], '🐇': ['rabbit', '兔子'], '🐑': ['sheep', '羊'], '🦀': ['crab', '螃蟹'], '🐸': ['frog', '青蛙'], '🐌': ['snail', '蝸牛'],
    '🐦': ['bird', '鳥'], '🕊️': ['white bird', '鴿子'], '🦅': ['big bird', '老鷹'], '🦆': ['duck', '鴨子'], '🦋': ['butterfly', '蝴蝶'], '🦇': ['bat', '蝙蝠'] },
  t: { '☀️': ['sun', '太陽'], '🌙': ['moon', '月亮'], '☁️': ['cloud', '雲'], '🌊': ['sea', '海'], '💧': ['water', '水'], '🌳': ['tree', '樹'], '🌴': ['palm tree', '椰子樹'], '🌸': ['flower', '花'], '🏠': ['house', '房子'], '⛩️': ['temple', '廟'],
    '🚪': ['door', '門'], '🪟': ['window', '窗戶'], '🏮': ['lantern', '燈籠'], '💡': ['lamp', '燈'], '🛋️': ['chair', '椅子'], '💺': ['seat', '座位'], '🖼️': ['picture', '畫'], '📚': ['books', '書'], '🦷': ['tooth', '牙齒'], '🍳': ['pan', '鍋子'],
    '🫖': ['teapot', '茶壺'], '🥣': ['bowl', '碗'], '🥢': ['chopsticks', '筷子'], '🍚': ['rice', '飯'], '🍜': ['noodles', '麵'], '🥟': ['dumpling', '包子'], '🧋': ['bubble tea', '珍珠奶茶'], '🥤': ['drink', '飲料'], '🥛': ['milk', '牛奶'], '🍔': ['burger', '漢堡'],
    '🍟': ['chips', '薯條'], '🍅': ['tomato', '番茄'], '🥦': ['broccoli', '花椰菜'], '🌽': ['corn', '玉米'], '🐟': ['fish', '魚'], '🍎': ['apple', '蘋果'], '🍉': ['melon', '西瓜'], '🧀': ['cheese', '起司'], '🍫': ['choc', '巧克力'], '🍬': ['lolly', '糖果'], '🍦': ['ice cream', '冰淇淋'], '🧊': ['ice', '冰塊'],
    '🛵': ['scooter', '機車'], '🎈': ['balloon', '氣球'], '🍃': ['leaf', '葉子'], '☂️': ['umbrella', '雨傘'], '⛱️': ['beach umbrella', '陽傘'], '⛵': ['boat', '船'], '✈️': ['plane', '飛機'], '🚐': ['van', '廂型車'], '🚛': ['truck', '卡車'], '🚋': ['tram', '電車'], '🚗': ['car', '車子'], '🧳': ['bag', '行李'] } };
const caughtWords = e => e[0] === '@' ? null : CATCH.a[e] || CATCH.t[e];
const ball = (e, x, y, r) => [e, x - r, y - r, x + r, y + r], SUN = ball('☀️', 1005, 105, 85);
const TREES = [['🌳', 0, 170, 235, 460], ['🌳', 235, 235, 375, 440], ['🌳', 990, 190, 1195, 460]], FARM = [SUN, ['☁️', 345, 5, 500, 90], ['🏠', 40, 200, 395, 440], ['🍎', 450, 255, 590, 440]], SEA = [SUN, ['☁️', 110, 15, 290, 115], ['☁️', 495, 5, 625, 75], ['🏠', 5, 300, 320, 450]];
const LAMPS = [[90, 95], [250, 88], [425, 128], [780, 178], [950, 38], [1110, 210]].map(q => ball('🏮', ...q, 50)), SHOPS = [['🦷', 190, 110, 245, 230], ['🍎', 205, 205, 400, 430], ['🍜', 405, 205, 590, 430], ['📚', 600, 205, 790, 430], ['🌸', 800, 205, 1000, 430]];
const DINER = [ball('🏮', 250, 92, 50), ball('🏮', 950, 52, 50), ['🦆', 385, 145, 825, 325]], AIRPORT = [['🪟', 140, 140, 1065, 365]], CHAIRS = [['💺', 40, 385, 240, 485], ['💺', 980, 385, 1170, 485]];
const SPOTS = {
  amahouse: [['🥣', 250, 275, 445, 345], ['🫖', 505, 260, 630, 345], ['🥢', 695, 250, 755, 345], ['🍚', 905, 245, 1005, 345], ['🪟', 170, 130, 400, 275]],
  night: [...LAMPS, ball('🌙', 1045, 90, 50), ['🌽', 15, 150, 330, 435], ['🥟', 430, 150, 760, 435], ['🧋', 865, 150, 1195, 435]], stall: [...LAMPS, ['🍳', 750, 290, 960, 400]],
  beach: [...SEA, ['⛱️', 915, 285, 1140, 505], ['🌊', 350, 310, 1200, 425]], van: [...SEA, ['🥦', 775, 175, 865, 295], ['🚐', 685, 295, 1040, 545], ['⛱️', 1040, 290, 1140, 505], ['🌊', 350, 310, 685, 425]],
  marsh: [...FARM, ['🌳', 770, 175, 995, 440]], marshdunny: [...FARM, ['🚪', 905, 320, 975, 475]], icestreet: [['🍦', 595, 160, 700, 320], ['🚐', 495, 320, 890, 585], ...FARM, ['🌳', 890, 175, 995, 440]],
  sheep: [[0, 435, 115, 535], [165, 455, 280, 555], [815, 435, 935, 545], [955, 475, 1075, 580], [1070, 435, 1195, 535], [130, 200, 220, 275], [250, 185, 350, 270]].map(q => ['🐑', ...q]).concat(FARM, [['🌳', 770, 175, 995, 440]]),
  twpark: [SUN, ['🌳', 25, 155, 260, 460], ['🌴', 285, 215, 415, 445], ['🌴', 1065, 165, 1200, 425]],
  park: [SUN, ['☁️', 165, 5, 355, 125], ['☁️', 640, 0, 795, 90], ...TREES, ['💧', 720, 500, 1200, 650]], parkgate: [SUN, ['☁️', 165, 5, 355, 125], ['☁️', 640, 0, 795, 90], ...TREES, ['💧', 720, 500, 1200, 650]],
  market: [['🐟', 15, 150, 335, 445], ['🍉', 430, 150, 755, 445], ['🌸', 845, 150, 1180, 445]],
  twstreet: [['🛵', 5, 355, 215, 495], ['🛵', 815, 355, 1005, 495], ['🛵', 1005, 355, 1195, 495], ...SHOPS], truck: [['🚛', 630, 345, 1065, 585], ['🛵', 5, 355, 215, 495], ...SHOPS],
  rainy: [['🛵', 975, 355, 1165, 495], ['☁️', 75, 0, 315, 95], ['☁️', 565, 0, 835, 90], ['☁️', 935, 0, 1165, 110], ...SHOPS],
  mrt: [['💺', 130, 300, 1085, 435], ['🪟', 160, 145, 1035, 290]], temple: [ball('🏮', 315, 325, 60), ball('🏮', 855, 375, 60), ['🚪', 520, 295, 690, 430], ['⛩️', 120, 55, 1080, 295]],
  shop: [['🍬', 185, 145, 1005, 240], ['🍫', 330, 345, 875, 465]], cheese: [['🧀', 185, 145, 1035, 220]], seven: [['🥤', 135, 150, 1055, 425]],
  airport: [...CHAIRS, ...AIRPORT], twair: AIRPORT,
  street: [ball('☀️', 1005, 95, 65), ['☁️', 135, 5, 295, 100], ['☁️', 570, 0, 705, 80], ['🌳', 310, 245, 465, 460], ['🌳', 765, 240, 940, 460], ['🥛', 465, 205, 615, 430], ['📚', 620, 205, 765, 430]],
  burger: [['🍔', 440, 170, 790, 225], ['🍔', 320, 225, 460, 265], ['🍟', 750, 225, 870, 265], ['🍟', 1050, 280, 1125, 400], ['🍅', 40, 320, 145, 410]], yumcha: DINER, noodles: DINER,
  marshroom: [['🪟', 185, 130, 435, 310], ['🖼️', 565, 145, 805, 255], ['🛋️', 875, 285, 1135, 520], ['💡', 105, 245, 210, 510]], marshkitchen: [['🪟', 185, 125, 385, 260], ['🧊', 825, 165, 1000, 425]],
  storm: [['☁️', 195, 0, 485, 185], ['☁️', 700, 0, 1015, 185], ['🌴', 105, 205, 295, 525], ['🌴', 1035, 205, 1195, 495]],
  sky: [ball('☀️', 1010, 100, 85), ['☁️', 20, 40, 220, 160], ['☁️', 440, 135, 640, 250], ['☁️', 0, 470, 1200, 650]], plane: [ball('☀️', 1010, 100, 85), ['☁️', 100, 15, 300, 130], ['☁️', 775, 0, 945, 100], ['✈️', 0, 180, 1190, 400]]
};
// A photo is not the drawing: it has its own things (spots in photos.js), or none.
Object.keys(PHOTOS).forEach(b => { if (!PHOTOS[b].cut) SPOTS[b] = PHOTOS[b].spots || []; });
// What moves in the picture (life.js): the one nearest her finger, if she can see it. It hops.
function lifeAt(ev) {
  const l = [...$('stage').querySelectorAll('.life [data-c]')].map(e => { const q = e.getBoundingClientRect(), c = e.closest('.lfclip'), b = c && c.getBoundingClientRect(), bag = e.closest('.lfbag'); return { e, d: Math.hypot(ev.clientX - q.left - q.width / 2, ev.clientY - q.top - q.height / 2), on: ev.clientX > q.left - 14 && ev.clientX < q.right + 14 && ev.clientY > q.top - 14 && ev.clientY < q.bottom + 14 && (!b || ev.clientX > b.left && ev.clientX < b.right) && !(bag && getComputedStyle(bag).opacity < .5) }; }).filter(q => q.on).sort((a, b) => a.d - b.d)[0];
  if (!l) return null; const s = l.e.firstElementChild; s.classList.remove('lfhop'); void s.getBoundingClientRect(); s.classList.add('lfhop'); return l.e.dataset.c;
}
// Where she tapped, in the picture's own numbers → the thing there.
function spotAt(ev, bg) {
  const w = $('stage').querySelector('.world svg'), r = w && w.getBoundingClientRect(); if (!r || !r.width) return null;
  if (bg === 'shop' && $('stage').classList.contains('bare')) return null;   // the robber took them all
  const past = lifeAt(ev); if (past) return past;
  let x = (ev.clientX - r.left) / r.width * 1200, y = (ev.clientY - r.top) / r.height * 700;
  const f = PHOTOS[bg]; if (f && !f.cut) {   // a photo covers the scene in its own way: 1200 x 700, cut at the sides, or at the top and bottom (y)
    const q = $('stage').querySelector('.world .photo'), b = q && q.getBoundingClientRect(); if (!b) return null;
    const k = Math.max(b.width / 1200, b.height / 700); x = (ev.clientX - b.left - (b.width - 1200 * k) / 2) / k; y = (ev.clientY - b.top - (b.height - 700 * k) * (f.y === undefined ? .5 : f.y)) / k;
  }
  const s = (SPOTS[bg] || []).find(q => x >= q[1] && x <= q[3] && y >= q[2] && y <= q[4]); return s && s[0];
}
let gotHere = new Set();   // one of each thing for each scene, or she could tap the sun all day
// e: the picture, or '@bao'. ev: where she tapped.
function catchIt(e, ev, live) {
  const C = S.caught = S.caught || {}, who = e[0] === '@', fresh = !C[e]; if (who ? !fresh || !portrait(e.slice(1), 'face') : !caughtWords(e) || !live && gotHere.has(e)) return false;
  gotHere.add(e); C[e] = (C[e] || 0) + 1; const first = !S.items.stickers; if (first) S.items.stickers = today(); save(); paintTop();
  const z = document.body.getBoundingClientRect().width / document.body.offsetWidth || 1, b = $('bagBtn').getBoundingClientRect(), fly = h('div', { class: 'flysticker noruby', 'aria-hidden': 'true', style: `left:${ev.clientX / z}px;top:${ev.clientY / z}px` }, who ? faceOf(e.slice(1)) : e);
  document.body.append(fly); const dx = (b.left + b.width / 2 - ev.clientX) / z, dy = (b.top + b.height / 2 - ev.clientY) / z;
  fly.animate([{ transform: 'translate(-50%,-50%) scale(.6)' }, { transform: 'translate(-50%,-90%) scale(1.5) rotate(-8deg)', offset: .3 }, { transform: 'translate(-50%,-90%) scale(1.4) rotate(6deg)', offset: .55 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3) rotate(160deg)`, opacity: .8 }], { duration: 1050, easing: 'ease-in-out' }).onfinish = () => { fly.remove(); const t = $('bagBtn'); t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); };
  if (fresh && !who) { chime(); earn(1, 'New sticker: ' + e); } else pop(760);
  if (first) toast('A sticker book! 📘 It is in the bag.');
  return true;
}
/* The book. One page for each sort. She taps a sticker to see its name. */
let stickerPage = 'a';
function showStickers() {
  const C = S.caught || {}, hid = allStickers(), H = S.stickers || {}, pals = [...new Set((window.EPISODES || []).flatMap(e => Object.values(e.scenes).flatMap(s => s.cast || [])))].filter(id => portrait(id, 'face'));
  const pages = { a: ['🐭', 'Animals', Object.keys(CATCH.a)], t: ['🌳', 'Things', Object.keys(CATCH.t)], p: ['🧑', 'People', pals.map(id => '@' + id)], h: ['🐨', 'Hiding', hid] };
  openPanel('📘 Sticker book', p => {
    const tabs = h('div', { class: 'btns casetabs' }), show = h('div', { class: 'stkshow' }), grid = h('div', { class: 'stkpage noruby' });
    const cell = (got, pic, n, tap) => h('button', { class: 'stk' + (got ? ' got' : ''), disabled: got ? null : '', 'aria-label': got ? 'Sticker' : 'Not found yet', onclick: tap }, got ? pic : '?', n > 1 ? h('i', {}, '×' + n) : null);
    const turn = id => {
      stickerPage = id; const [, , list] = pages[id], has = list.filter(e => id === 'h' ? H[e.key] : C[e]); [...tabs.children].forEach(b => b.classList.toggle('go', b.dataset.id === id));
      const say = e => { const who = e[0] === '@' && CAST[e.slice(1)], w = who ? null : caughtWords(e); show.replaceChildren(h('span', { class: 'stkbig noruby' }, who ? faceOf(e.slice(1)) : e), who ? h('b', {}, who.n) : h('b', {}, w[0]), w ? h('b', { class: 'cjk', html: rubyHTML(w[1]) }) : ''); pop(640); };
      show.replaceChildren(h('span', {}, has.length + ' of ' + list.length));
      grid.replaceChildren(...list.map(e => id === 'h' ? cell(H[e.key], e.e, 1, () => pop(640)) : cell(C[e], e[0] === '@' ? faceOf(e.slice(1)) : e, e[0] === '@' ? 1 : C[e], () => say(e)))); grid.dataset.n = list.length > 40 ? 'many' : '';
    };
    Object.entries(pages).forEach(([id, [e, t]]) => tabs.append(h('button', { 'data-id': id, onclick: () => turn(id) }, e + ' ' + t)));
    p.append(tabs, show, grid); turn(pages[stickerPage] ? stickerPage : 'a');
  });
}
