/* Helping: numbers she can pick up and carry. Four places (PLACES in help.js): Grandad's garden (here), Mr Mack's shop and two kitchens (help.js).
   She can come in at any time (the apron in the bag, the map, the last page) and go when she likes. Nothing has to be finished.
   It lies over the story like the memory bubble, so the story under it does not move.
   Things are moved by hand: [data-m] is picked up and dropped (a tap sends it by itself), [data-g] is tapped or swept over, [data-s] is slid.
   Butterfly flies along with whatever is moving, and in the garden she walks where the finger goes.
   The garden has five beds. Every job in a bed can be picked from the start, easy or hard:
     fence    adding lengths, sawing a bit off (taking away), and all the same plank (what goes into 12)
     path     rows of tiles (times), with a pond in the way
     carrots  put 12 carrots in even rows: which ways are there? 7 has only one
     square   1, 4, 9, 16: how many more each time? Then a sheep sits on the corner, and what is left turns into rows
     plot     her own. The fence and the squares are counted for her. Grandad has some wishes
   A wrong number costs nothing: it is built just as she said, and something silly happens. She can always tap to count.
   S.garden = { done: { 'fence:0': 1 }, ways: { 12: [1, 2] }, plot: 'cells', wish: n, hi: 1 } */
const BEDS = {
  fence: { n: 'The fence', jobs: [
    { gap: 5, have: [2, 3, 1, 4], say: 'The gap is 5 long. Brenda gets out of it each night. She comes back with chips.', win: 'It fits! Brenda looks at it. She looks at you. She is cross.' },
    { gap: 8, have: [5, 4, 3, 3, 2], say: 'This gap is 8 long. I had a plank for it. Brenda had it for lunch.', win: 'Good as gold! Now I can have a nap.' },
    { gap: 10, up: [6], have: [1, 2, 3, 3, 5], say: 'This one has to be 10. I put up 6, and then I had to have a lie down.', win: 'I did most of that. You just helped at the end.' },
    { gap: 9, have: [2, 2, 2, 2, 3, 2], say: 'The shop only had 2s. And one 3. Can you make 9?', win: 'Look at that! It is only a bit wonky.' },
    { saw: 10, gaps: [7], line: true, say: 'My plank is 10. The gap is 7. Slide the saw along and let go.', win: 'Snip! The bit on the end fell on my foot. It is fine. I have another one.' },
    { saw: 9, gaps: [4, 5], say: 'Two gaps, and just one plank! One is 4 and one is 5. I can only saw one time. My arm is old.', win: 'One saw, two gaps! You are a clever duck.' },
    { gap: 20, have: [9, 8, 7, 6, 5, 4, 3], say: 'This is the big one. 20! Pick any planks you like.', win: 'That is the best fence in Bacchus Marsh. The sheep next door want one.' },
    { gap: 12, same: [1, 2, 3, 4, 5, 6], say: 'This gap is 12. I want planks that are all the same. It looks smart.', win: 'Very smart! I might put on a tie.' }] },
  path: { n: 'The path', jobs: [
    { r: 2, c: 3, say: 'I want a path. 2 rows, with 3 tiles in each row. How many will I get?', win: 'Now I can walk to the shed with clean feet.' },
    { r: 2, c: 5, say: 'This path goes to the loo. It has to be good. 2 rows of 5.', win: 'Just in time!' },
    { r: 3, c: 4, say: 'This one is for the bins. 3 rows of 4.', win: 'The bins have never looked so posh.' },
    { r: 4, c: 3, say: 'Now I need 4 rows of 3. That is a new job. I think. Is it?', win: 'Hang on. That is the bin path! I had the plan on its side.' },
    { r: 3, c: 5, pond: [2, 1, 1, 1], say: '3 rows of 5. But there is a frog on one square. He was here first.', win: 'The frog says it is lovely. He says it all night.' },
    { r: 4, c: 5, pond: [1, 1, 2, 2], say: '4 rows of 5, but the pond is in the way. No tiles in the pond! I did that last time.', win: 'It goes all the way round. The ducks do laps.' },
    { r: 4, c: 10, say: 'Ama wants to dance out here. 4 rows of 10!', win: 'She has got her red shoes on. I am going to hide.' },
    { r: 6, c: 6, pond: [1, 1, 4, 4], say: 'I went and dug a big pond. Now I just want one row of tiles all the way round it.', win: 'It is a very small path round a very big mistake.' }] },
  carrots: { n: 'The carrots', jobs: [6, 10, 7, 12, 9, 16, 13, 24].map((n, i) => ({ n, say: ['I have 6 carrots. Put them in rows. Every row must be the same, or they fight.', '10 carrots! The same in every row, please.', '7 carrots. I have been at this since Monday.', '12 carrots. My dad had his in rows. I just want them to stay put.', '9 carrots. They want to look good for the show.', '16 carrots. There is more than one way to do it, you know.', '13 carrots. Good luck, mate.', '24 carrots! I sat on the seed bag.'][i],
    all: ['That is every way there is!', 'That is all of them. Now nobody move.', '7 will only stand in one long line. What a grump.', 'You found them all! 12 is a good, kind number.', 'All done! And one of them is a square. How posh.', 'You found them all! The carrots are dizzy.', 'One long line, and that is that. 13 is just like 7. Grumpy.', 'You found them ALL! I am going to need a bigger soup pot.'][i] })) },
  square: { n: 'The square patch', jobs: [
    { grow: 1, say: 'Here is one flower. It is a very small square. Make it the next square! How many more do I need?', win: 'Now it is 2 by 2. It is still a bit small.' },
    { grow: 2, say: 'Go round the outside again. How many more this time?', win: '3 by 3! Now it looks like I did it on purpose.' },
    { grow: 3, say: 'More! How many go round it now?', win: '4 by 4! Ama says stop. We will not stop.' },
    { grow: 4, say: 'Have a look at how many it took last time. How many now?', win: '5 by 5! I can see it from the loo.' },
    { big: 3, sit: 1, say: 'Oh no. Brenda sat on the corner. Now it is not a square. Pick up the odd bit and put it on the end.', win: 'Nice and neat! And Brenda can stay there.' },
    { big: 4, sit: 2, say: 'Brenda has got bigger. She sat on 4! Move the odd bit to the end.', win: 'You can not even tell that there was a sheep.' },
    { big: 5, sit: 3, say: 'Brenda has been at the chips again. Move the odd bit to the end.', win: 'It is still 2 rows! It just gets longer and longer.' },
    { big: 5, sit: 1, say: 'She was only on one this time. She is being good. Move the odd bit.', win: 'One less than a square, and it makes neat rows. Well, I never!' }] },
  plot: { n: 'My plot' }
};
// Grandad's wishes for her own plot. q: how many squares, f: how long the fence is. Any shape that fits is right.
const WISHES = [
  { q: 6, say: 'I would like 6 squares. Any shape you like.' }, { f: 8, say: 'I have got 8 bits of fence. Can you make a garden that uses all 8?' }, { f: 12, say: 'Now I have 12 bits of fence. Use them all!' },
  { q: 9, f: 12, say: 'Can you fit 9 squares in the same 12 bits of fence?' }, { q: 5, f: 12, say: 'And can you use 12 bits of fence, but with only 5 squares?' }, { q: 4, f: 10, say: '4 squares, and 10 bits of fence.' },
  { q: 12, f: 14, say: '12 squares, and 14 bits of fence. That is all I have got.' }, { q: 12, f: 16, say: '12 squares again. But now I have 16 bits of fence, and I want to use them up.' }, { same: true, say: 'As many carrots as flowers, please. At least 4 of each. Or they will talk.' }, { q: 16, f: 16, say: '16 squares and 16 bits of fence. Try that one!' }];
const PLOT_W = 10, PLOT_H = 6, PLOT_TOOLS = { p: 'Path', c: 'Carrot', f: 'Flower', w: 'Pond', s: 'Brenda', '.': 'Grass' };
const gSave = () => S.garden = Object.assign({ done: {}, ways: {}, plot: '.'.repeat(PLOT_W * PLOT_H), wish: 0 }, S.garden);
const wishMet = (w, p) => { const m = plotCount(p); return w.same ? m.c === m.f && m.c >= 4 : (!w.q || m.q === w.q) && (!w.f || m.fence === w.f); };
function plotCount(p) {
  const on = (x, y) => x >= 0 && y >= 0 && x < PLOT_W && y < PLOT_H && p[y * PLOT_W + x] !== '.'; let q = 0, fence = 0, c = 0, f = 0;
  for (let y = 0; y < PLOT_H; y++) for (let x = 0; x < PLOT_W; x++) if (on(x, y)) { q++; const k = p[y * PLOT_W + x]; if (k === 'c') c++; if (k === 'f') f++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if (!on(x + a, y + b)) fence++; }); }
  return { q, fence, c, f };
}

/* ---------- Drawing. Every picture is 1000 × 640 ---------- */
const G_INK = '#3b2a3d', gR = (x, y, w, h, f, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`, gC = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,
  gT = (x, y, t, s = 34, f = G_INK, o = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" ${o}>${t}</text>`;
const sheepArt = (x, y, s = 1, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}"><path d="M-20 0 V26 M20 0 V26 M-8 4 V28 M10 4 V28" stroke="${G_INK}" stroke-width="6" stroke-linecap="round"/>${[[-28, -8], [-14, -26], [10, -28], [30, -10], [0, -4], [18, 2], [-18, 4]].map(q => gC(q[0], q[1], 19, '#fffaf0', 'stroke="#d9cdbd" stroke-width="2"')).join('')}${[[-12, -14], [10, -14], [0, -8]].map(q => gC(q[0], q[1], 17, '#fffaf0')).join('')}<ellipse cx="44" cy="-22" rx="15" ry="18" fill="#4a4048"/>${gC(49, -27, 4, '#fff')}${gC(50, -27, 2, G_INK)}</g></g>`;
const plankArt = (x, y, w, t, o = '', fill = '#d9a066') => `<g ${o}>${gR(x + 1.5, y, w - 3, 44, fill, 6, `stroke="${G_INK}" stroke-width="3"`)}${gT(x + w / 2, y + 33, t, 30)}</g>`;
// A bit of fence, standing up: one paling for each metre, so she can count them.
const fenceArt = (x, y, n, U, t, o = '', fill = '#e3b27c') => `<g ${o}>${Array.from({ length: n }, (_, i) => `<path d="M${x + i * U + U * .14} ${y} V${y - 118} L${x + i * U + U * .5} ${y - 142} L${x + (i + 1) * U - U * .14} ${y - 118} V${y} Z" fill="${fill}" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')}${gR(x + 3, y - 92, n * U - 6, 38, '#c98d52', 6, `stroke="${G_INK}" stroke-width="3"`)}${gT(x + n * U / 2, y - 62, t, 30, '#fff')}</g>`;
const LAYER = ['#ffd45e', '#f59ab8', '#8fd0ea', '#c3a1ea', '#f7a56b', '#9fd98b'];
const flowerArt = (x, y, u, f = '#f59ab8') => `<g transform="translate(${x + u / 2} ${y + u / 2}) scale(${u / 60})">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-13" r="10" fill="${f}" stroke="${G_INK}" stroke-width="1.5" transform="rotate(${a})"/>`).join('')}${gC(0, 0, 8, '#fff3c4', `stroke="${G_INK}" stroke-width="1.5"`)}</g>`;
const carrotArt = (x, y, u, bit) => `<g transform="translate(${x + u / 2} ${y + u / 2}) scale(${u / 60})"><path d="M0 -6 Q-13 -26 -16 -16 M0 -6 Q0 -28 0 -24 M0 -6 Q13 -26 16 -16" stroke="#4fa05a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${bit ? 'M-12 -6 Q0 -12 12 -6 L8 6 L3 2 L-2 8 L-7 3 Z' : 'M-12 -6 Q0 -12 12 -6 L2 24 Q0 27 -2 24 Z'}" fill="#f28c3a" stroke="${G_INK}" stroke-width="2" stroke-linejoin="round"/></g>`;
const cellArt = (k, x, y, u, bit) => k === 'p' ? gR(x + 2, y + 2, u - 4, u - 4, '#d8cfc4', 5, `stroke="#8d8278" stroke-width="2.5"`) + gR(x + u * .16, y + u * .16, u * .4, u * .12, '#fff', 3, 'opacity=".5"') : k === 'w' ? gR(x, y, u, u, '#7cc4ea') + `<path d="M${x + u * .2} ${y + u * .5} q${u * .15} ${-u * .12} ${u * .3} 0 t${u * .3} 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`
  : k === '.' ? '' : gR(x, y, u, u, k === 's' ? '#a8d67f' : '#a5744a') + (k === 'c' ? carrotArt(x, y, u, bit) : k === 'f' ? flowerArt(x, y, u) : sheepArt(x + u * .46, y + u * .56, u / 100));
const WIDE = (y, f) => gR(-900, y, 2800, 2600, f), LAWN = WIDE(-900, '#a8d67f') + [[60, 90], [930, 60], [500, 610], [70, 560], [940, 520], [700, 30]].map(([x, y]) => `<path d="M${x} ${y} l-8 -18 M${x} ${y} l0 -22 M${x} ${y} l8 -18" stroke="#7fb45c" stroke-width="5" stroke-linecap="round"/>`).join('');

/* ---------- The page ---------- */
function openGarden(bed) {
  if (G_box()) return; closeBag(); closePanel(); if (memOff) memOff(); if (penStop) penStop(); stopVox(); gSave();
  const pic = h('div', { class: 'gpic noruby' }), inner = h('div', { class: 'gin' }), side = h('div', { class: 'gside' }, inner), foot = h('div', { class: 'gfoot' });
  const box = h('div', { id: 'garden', role: 'dialog', 'aria-label': 'Grandad\'s garden' }, pic, side, foot); GD = { pic, inner, side, foot };
  document.documentElement.classList.add('ingarden'); document.body.append(box); gFit(); addEventListener('resize', gFit); document.addEventListener('keydown', gKey);
  pic.append(h('div', { class: 'glay' }), h('div', { class: 'gover', html: `<svg viewBox="0 0 1000 640"><g class="gsheep"></g><g class="gheld"></g><g class="gbf"><svg x="-48" y="-128" width="96" height="128" viewBox="${ART.bf.v}">${ART.bf.art}</svg><g class="gcarry"></g></g></svg>` }));
  pic.addEventListener('pointerdown', gDown); gBf(90, 600);
  BEDS[bed] && BEDS[bed].bye ? gBed(bed) : S.garden.hi ? BEDS[bed] ? gBed(bed) : gHome() : gHello(0);
}
let GD = {};
const G_box = () => document.getElementById('garden');
function closeGarden() { const b = G_box(); if (!b) return; b.remove(); document.documentElement.classList.remove('ingarden'); removeEventListener('resize', gFit); document.removeEventListener('keydown', gKey); clearTimeout(GD.t); if (penStop) penStop(); stopVox(); if (window.speechSynthesis) speechSynthesis.cancel(); GD = {}; }
function gFit() { const b = G_box(); if (!b) return; b.style.top = $('top').getBoundingClientRect().bottom + 'px'; if (GD.side) fitTo(GD.side, [GD.inner], .45); }
function gKey(e) { if (e.key === 'Escape' && !penOn && !transOn && $('panel').classList.contains('hidden')) return closeGarden(); if (GD.key) GD.key(e.key); }
/* Moving things by hand */
const gPt = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(GD.pic.querySelector('.gover svg').getScreenCTM().inverse()); return { x: p.x, y: p.y }; };
function gBf(x, y, ms = 0, carry) {
  const b = GD.pic.querySelector('.gbf'); b.style.transition = ms && !window.__fast ? `transform ${ms}ms ease-in-out` : 'none'; b.style.transform = `translate(${x}px, ${y}px)`; GD.at = { x, y }; if (carry !== undefined) b.querySelector('.gcarry').innerHTML = carry;
}
function gDown(e) {
  if (penOn || transOn || GD.busy) return; const at = q => { const el = document.elementFromPoint(q.clientX, q.clientY); return el && el.closest('[data-m],[data-g],[data-s]'); }, el = e.target.closest('[data-m],[data-g],[data-s]'), D = el ? el.dataset : {}, p0 = gPt(e); e.preventDefault();
  let far = 0, last = null, move = null, up = null;
  if (GD.walk) { const go = (p, ms) => { gBf(p.x, p.y + 20, ms); GD.walk(p); }; go(p0, Math.hypot(p0.x - GD.at.x, p0.y - GD.at.y) * 1.6); const t = Date.now() + Math.hypot(p0.x - GD.at.x, p0.y - GD.at.y); move = p => go(p, 110); up = (p, ev) => { const z = at(ev); if (z && z.dataset.g) gLater(() => GD.tap && GD.tap(z.dataset.g), Math.max(150, t - Date.now() + 300)); }; }
  else if (D.m !== undefined && GD.drop) {
    const held = GD.pic.querySelector('.gheld'), g = el.cloneNode(true); g.removeAttribute('data-m'); held.replaceChildren(g); el.style.opacity = .25; pop(500);
    move = p => { held.style.transform = `translate(${p.x - p0.x}px, ${p.y - p0.y - 14}px)`; gBf(p.x, p.y - 26); }; move(p0);
    up = p => { held.replaceChildren(); held.style.transform = ''; el.style.opacity = ''; if (GD.drop) GD.drop(D.m, far > 16 ? p : null); };
  } else if (D.s !== undefined && GD.slide) { move = p => GD.slide(p); up = p => GD.slide(p, true); GD.slide(p0); }
  else if (D.g !== undefined && GD.tap) { last = D.g; GD.tap(D.g); move = (p, ev) => { const z = at(ev); if (GD.drag && z && z.dataset.g !== undefined && z.dataset.g !== last) GD.drag(last = z.dataset.g); }; }
  if (!move) return;
  const mv = ev => { if (ev.pointerId !== e.pointerId || !G_box()) return; const p = gPt(ev); far = Math.max(far, Math.hypot(p.x - p0.x, p.y - p0.y)); move(p, ev); };
  const end = ev => { if (ev.pointerId !== e.pointerId) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); if (G_box() && up) up(gPt(ev), ev); };
  addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
}
const gClear = () => { clearTimeout(GD.t); GD.key = GD.drag = GD.tap = GD.drop = GD.slide = GD.walk = null; GD.busy = false; GD.pic.querySelector('.gsheep').innerHTML = ''; GD.pic.querySelector('.gheld').replaceChildren(); };
const gDraw = (art, bg = LAWN) => { GD.pic.firstChild.innerHTML = `<svg viewBox="0 0 1000 640">${bg}${art}</svg>`; };
// Somebody says something, and under it what she can do.
function gSay(text, ctl = [], who) {
  who = who || GD.who || 'grandad'; const zh = CJK.test(text);
  const line = h('div', { class: 'line' }, text), pen = h('button', { class: 'mini', onclick: () => { if (spend(CFG.readCost, 'Garden line read aloud')) { talker = who; penSays(line, text, zh, 1); } } }); penLabel(pen, CFG.readCost);
  GD.inner.replaceChildren(h('div', { class: 'gline' }, who === '_' ? null : faceOf(who), h('div', {}, line, pen)), ...ctl.filter(Boolean)); gFit(); requestAnimationFrame(gFit);
}
const gLater = (f, ms) => { clearTimeout(GD.t); GD.t = setTimeout(() => { if (G_box()) f(); }, window.__fast ? 0 : ms); };
const gBtn = (t, f, cls = '') => h('button', { class: cls, onclick: f }, t);
const HELLO = [['grandad', 'I want a new garden. The sheep ate the old one.'], ['bf', 'All of it?'], ['grandad', 'They ate the plan, too. And the pen.'], ['bf', 'What did the old garden look like?'], ['grandad', 'Lunch.']];
function gHello(i) {
  if (i >= HELLO.length) { S.garden.hi = 1; save(); return gHome(); }
  gClear(); GD.who = 'grandad'; GD.foot.replaceChildren(); gBf(90, 600); gDraw(gR(110, 330, 780, 210, '#a5744a', 30) + [180, 320, 470, 610, 760].map((x, k) => `<path d="M${x} 440 l${k % 2 ? 6 : -6} -40" stroke="#4fa05a" stroke-width="8" stroke-linecap="round"/>`).join('') + sheepArt(300, 270, 1.7, 'gchew') + sheepArt(640, 300, 2.1, 'gchew late'));
  gSay(HELLO[i][1], [h('div', { class: 'btns' }, gBtn('▸', () => gHello(i + 1), 'go nextb'))], HELLO[i][0]);
}
const gDone = (b, i) => !!S.garden.done[b + ':' + i], gCount = b => BEDS[b].jobs.filter((_, i) => gDone(b, i)).length;
const G_IDLE = ['Where will we start? You go first. I will point.', 'Good to see you, mate. What will we fix?', 'It is looking good! Brenda hates it.', 'I will just sit here and point.', 'Look at it! I might ask the neighbours round. Not to stay.'];
/* The whole garden. What she has done is there to see. */
function gHome() {
  gClear(); GD.who = 'grandad'; const f = gCount('fence'), all = ['fence', 'path', 'carrots', 'square'].reduce((a, b) => a + gCount(b), 0), sign = (x, y, t) => gR(x - 118, y - 34, 236, 46, '#fffaf0', 12, `stroke="${G_INK}" stroke-width="4"`) + gT(x, y, t, 29);
  const seg = BEDS.fence.jobs.map((_, i) => gDone('fence', i) ? fenceArt(60 + i * 110, 168, 4, 27.5, '') : `<path d="M${64 + i * 110} 168 V130" stroke="#a5744a" stroke-width="8"/>`).join(''), hole = BEDS.fence.jobs.findIndex((_, i) => !gDone('fence', i));
  const path = BEDS.path.jobs.map((_, i) => [0, 1, 2, 3].map(k => { const x = 60 + (i % 4) * 66 + (k % 2) * 33, y = 260 + Math.floor(i / 4) * 66 + Math.floor(k / 2) * 33; return gDone('path', i) ? cellArt('p', x, y, 33) : gR(x + 3, y + 3, 27, 27, '#b98a5e', 4); }).join('')).join('');
  const car = BEDS.carrots.jobs.map((_, i) => { const x = 380 + (i % 4) * 64, y = 260 + Math.floor(i / 4) * 66; return gR(x, y, 60, 60, '#a5744a', 8) + (gDone('carrots', i) ? carrotArt(x, y, 60) : ''); }).join('');
  const q = gCount('square'), k = Math.min(5, 1 + q), u = 132 / k, sq = gR(716, 256, 220, 140, '#a5744a', 10) + Array.from({ length: k * k }, (_, i) => flowerArt(760 + (i % k) * u, 260 + Math.floor(i / k) * u, u, LAYER[Math.max(i % k, Math.floor(i / k))])).join('');
  const p = S.garden.plot, mine = gR(330, 456, 340, 156, '#8cc063', 12, `stroke="${G_INK}" stroke-width="3" stroke-dasharray="12 9"`) + [...p].map((c, i) => cellArt(c, 375 + (i % PLOT_W) * 25, 459 + Math.floor(i / PLOT_W) * 25, 25)).join('');
  const zone = (id, x, y, w, d, art) => `<g data-g="${id}" class="gbed" role="button" aria-label="${BEDS[id].n}">${gR(x, y, w, d, 'transparent')}${art}</g>`;
  gDraw(zone('fence', 40, 20, 920, 200, seg + sign(500, 214, 'The fence')) + zone('path', 40, 246, 290, 190, path + sign(190, 430, 'The path')) + zone('carrots', 370, 246, 270, 190, car + sign(506, 430, 'The carrots')) + zone('square', 706, 246, 250, 190, sq + sign(826, 430, 'The squares')) + zone('plot', 320, 450, 360, 186, mine + sign(500, 622, 'My plot'))
);
  // Two sheep. They run when she comes near.
  const spots = [[170, 560], [840, 560], [260, 610], [760, 610], [90, 500], [930, 500]], herd = [hole >= 0 ? [112 + hole * 110, 142] : spots[0], spots[1]], els = herd.map((s, i) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = sheepArt(0, 0, i ? 1.2 : 1, 'gchew' + (i ? ' late' : '')); g.style.transition = 'transform .5s ease-out'; GD.pic.querySelector('.gsheep').append(g); return g; }), put = i => { els[i].style.transform = `translate(${herd[i][0]}px, ${herd[i][1]}px)`; }; herd.forEach((_, i) => put(i));
  gBf(705, 600, 0, ''); GD.walk = p => herd.forEach((s, i) => { if (Math.hypot(s[0] - p.x, s[1] - p.y) > 105) return; const free = spots.filter(q => !herd.includes(q) && Math.hypot(q[0] - p.x, q[1] - p.y) > 200); if (!free.length) return; herd[i] = free[Math.floor(Math.random() * free.length)]; put(i); pop(230); });
  GD.tap = id => { pop(620); gBed(id); };
  gSay(G_IDLE[all === 0 ? 0 : all >= 32 ? 4 : f >= 8 ? 2 : 1 + 2 * (all % 2)]);
  GD.foot.replaceChildren(gBtn('👋 Bye, Grandad!', closeGarden, 'gbye'));
}
function gBed(b) { if (b === 'plot') return gPlot(); const n = BEDS[b].jobs.findIndex((_, i) => !gDone(b, i)); gJob(b, Math.max(0, n)); }
function gJob(b, i) {
  gClear(); gBf(60, 620, 300, ''); GD.job = { b, i, miss: 0 }; GD.who = BEDS[b].who || 'grandad'; const J = BEDS[b].jobs[i]; if (penStop) penStop(); stopVox();
  GD.foot.replaceChildren(BEDS[b].bye ? gBtn('👋 ' + BEDS[b].bye, closeGarden, 'gbye') : gBtn('◂ The garden', gHome, 'gbye'), h('span', { class: 'gjobs' }, ...BEDS[b].jobs.map((_, k) => gBtn(k + 1, () => gJob(b, k), (k === i ? 'on ' : '') + (gDone(b, k) ? 'did' : '')))));
  if (BEDS[b].play) return BEDS[b].play(J);
  ({ fence: J.saw ? gSaw : gFence, path: gPath, carrots: gCarrots, square: J.grow ? gGrow : gSit })[b](J);
}
// The job is right. sum: what she did, in numbers.
function gWin(text, sum, extra) {
  const { b, i, miss } = GD.job, key = b + ':' + i, first = !S.garden.done[key], next = BEDS[b].jobs[i + 1]; S.garden.done[key] = 1; track('ma:' + b, !miss, sum); const got = earn(first ? 4 : 1, 'Garden: ' + sum); GD.key = GD.tap = GD.drag = GD.drop = GD.slide = null; GD.pic.querySelector('.gcarry').innerHTML = ''; tune([72, 76, 79, 84], .08);
  [...GD.foot.querySelectorAll('.gjobs button')][i].classList.add('did');
  gSay(text, [h('div', { class: 'gsum' }, sum.includes(', ') ? sum.split(', ').map(q => q.replace(/ /g, '\u00a0')).join(', ') : sum, h('small', { class: 'noruby' }, ' +' + got + ' 🪙')), extra, h('div', { class: 'btns' }, next ? gBtn('One more ▸', () => gJob(b, i + 1), 'go') : BEDS[b].bye ? gBtn('👋 ' + BEDS[b].bye, closeGarden) : gBtn('The garden ▸', gHome, 'go'))], J_who(b, i));
}
const J_who = (b, i) => BEDS[b].jobs[i].by || BEDS[b].who;
const an = n => (n === 8 || n === 11 || n === 18 ? 'an ' : 'a ') + n;
const gPick = a => a[GD.job.miss % a.length];
function gMiss(text, ctl, who) { GD.job.miss++; pop(170); gSay(text, ctl, who); }

/* ---------- The fence ---------- */
function gFence(J) {
  const n = J.gap, U = Math.min(92, 900 / (n + 1.6)), x0 = (1000 - n * U) / 2, y = 300, fixed = J.up || []; let put = [], free = J.same ? null : J.have.map((v, k) => ({ v, k })), over = 0;
  const sum = () => [...fixed, ...put.map(p => p.v)].reduce((a, v) => a + v, 0), eq = () => [...fixed, ...put.map(p => p.v)].join(' + ');
  const draw = () => {
    let x = x0, s = WIDE(y, '#8cc063') + sheepArt(over ? x0 + n * U + over * U * .5 + 40 : x0 + (sum() + (n - sum()) / 2) * U, y - 30, 1.15, over ? 'gbonk' : 'gchew') + (sum() === n && !over ? '' : '');
    if (sum() === n) s = WIDE(y, '#8cc063') + sheepArt(500, y - 120, 1.15);
    fixed.forEach(v => { s += fenceArt(x, y, v, U, v, '', '#cfc4b4'); x += v * U; });
    put.forEach((p, k) => { s += fenceArt(x, y, p.v, U, p.v, `data-m="off${k}" class="gtap"`); x += p.v * U; });
    s += [x0 - 14, x0 + n * U].map(q => gR(q, y - 165, 14, 180, '#7a5236', 4, `stroke="${G_INK}" stroke-width="3"`)).join('');
    for (let k = 0; k <= n; k++) s += `<path d="M${x0 + k * U} ${y + 16} v14" stroke="${G_INK}" stroke-width="4"/>` + (n < 13 || !(k % 2) ? gT(x0 + k * U, y + 58, k, 24) : '');
    // The pile. A plank is as long down here as it is up there.
    let px = 40, py = y + 84; const pile = J.same ? J.same.map(v => ({ v, k: 's' + v })) : free;
    pile.forEach(p => { const w = p.v * U; if (px + w > 970) { px = 40; py += 62; } s += plankArt(px, py, w, p.v, `data-m="on${p.k}" class="gtap"`); px += w + 16; });
    gDraw(s, WIDE(-900, '#cdeaf7')); sumEl.textContent = put.length || fixed.length ? eq() + (put.length ? ' = ' + sum() : '') : '?';
  };
  const sumEl = h('div', { class: 'gsum' }), ctl = () => [sumEl, h('div', { class: 'btns' }, gBtn('Let the sheep in ▸', test, 'go'))];
  const test = () => { const d = n - sum(); gMiss(gPick(['There is still a gap of ' + d + '. Brenda walks out. She has my hat.', 'A gap of ' + d + '! Brenda is out. She is on the bus.', 'The gap is ' + d + '. Brenda is in the kitchen. She has the good cheese.']), ctl()); };
  const way = () => {
    const W = S.garden.ways['f' + n] = S.garden.ways['f' + n] || [], v = put[0].v, fresh = !W.includes(v), all = Array.from({ length: 6 }, (_, k) => k + 1).filter(k => n % k === 0).length; if (fresh) W.push(v);
    gWin(W.length === all ? 'That is every way there is! 5 will never do it. I have tried.' : J.win, put.length + ' lots of ' + v + ' = ' + n, W.length < all ? h('div', { class: 'btns' }, gBtn('Do it with a different plank', () => gJob('fence', GD.job.i))) : null);
  };
  GD.drop = (id, p0) => {
    if (over) return;
    if (id.startsWith('off')) { if (p0 && p0.y < y + 60) return; const [p] = put.splice(+id.slice(3), 1); if (free) free.push(p); pop(300); return draw(); }
    if (p0 && p0.y > y + 70) return;   // back on the pile
    const v = J.same ? +id.slice(3) : 0, p = J.same ? { v } : free.splice(free.findIndex(q => 'on' + q.k === id), 1)[0]; if (J.same && put[0] && put[0].v !== v) put = [];   // another sort: start again with that one
    put.push(p); pop(420 + sum() * 12); over = Math.max(0, sum() - n); draw();
    if (over) { const k = over; gMiss(gPick(['That is ' + k + ' too long. It pokes Brenda. Brenda pokes it back.', 'It sticks out by ' + k + '. Brenda has a scratch on it. Ahh.', k + ' too long! Now it is in the next garden. They say hello.']), ctl()); return gLater(() => { put.pop(); if (free) free.push(p); over = 0; draw(); }, 1700); }
    if (sum() === n) { GD.drop = null; J.same ? way() : gWin(J.win, eq() + ' = ' + n); }
  };
  gSay(J.say, ctl()); draw();
}
function gSaw(J) {
  const n = J.saw, U = Math.min(80, 860 / (n + 1)), x0 = (1000 - n * U) / 2, y = 250; let cut = 0, ok = false, at = 0;
  const gx = J.gaps.map((g, i) => J.line ? x0 : i ? 1000 - 70 - g * U : 70);
  const draw = () => {
    let s = WIDE(y, '#8cc063');
    J.gaps.forEach((g, i) => { const x = gx[i]; if (!ok) s += sheepArt(x + g * U / 2, y - 30, 1.1, 'gchew' + (i ? ' late' : '')); if (ok) s += fenceArt(x, y, g, U, g); s += [x - 14, x + g * U].map(q => gR(q, y - 160, 14, 175, '#7a5236', 4, `stroke="${G_INK}" stroke-width="3"`)).join('') + gT(x + g * U / 2, y + 44, g, 36); });
    const py = 410; if (!cut) {
      s += plankArt(x0, py, n * U, '') + gT(500, py + 104, n, 36); for (let k = 1; k < n; k++) s += `<path d="M${x0 + k * U} ${py} v${k === at ? 44 : 16}" stroke="${k === at ? '#c2416b' : G_INK}" stroke-width="${k === at ? 6 : 3}"/>`;
      s += `<g data-s="saw" class="gtap">${gR(x0 - 40, py - 90, n * U + 80, 150, 'transparent')}<text x="${x0 + at * U}" y="${py - 6}" font-size="70" text-anchor="middle">🪚</text></g>`;
    } else if (!ok) s += plankArt(x0 - 14, py, cut * U, cut) + plankArt(x0 + cut * U + 14, py, (n - cut) * U, n - cut); else if (!J.gaps[1]) s += plankArt(x0 + J.gaps[0] * U + 20, py + 60, (n - J.gaps[0]) * U, n - J.gaps[0], '', '#cfa57a');
    gDraw(s, WIDE(-900, '#cdeaf7'));
  };
  const slide = (p, done) => { const k = Math.max(0, Math.min(n, Math.round((p.x - x0) / U))); gBf(x0 + k * U + 70, 420); if (k !== at) { at = k; pop(300 + k * 20); draw(); } if (done && at > 0 && at < n) saw(at); };
  const saw = id => {
    cut = +id; const a = cut, b = n - cut, g = J.gaps; GD.slide = null; hotSound('swish'); ok = g[1] ? a === g[0] || a === g[1] : a === g[0] || b === g[0]; draw();
    if (ok) return gWin(J.win, g[1] ? n + ' = ' + g[0] + ' + ' + g[1] : n + ' - ' + (n - g[0]) + ' = ' + g[0]);
    gMiss(gPick(['Now I have ' + an(a) + ' and ' + an(b) + '. They do not fit. I will use them to stir the tea.', 'I got ' + an(a) + ' and ' + an(b) + '! Not what I need. Brenda says thank you for the snack.', 'I got ' + an(a) + ' and ' + an(b) + '. Never mind. I have a lot of planks. I have a problem.']));
    gLater(() => { cut = at = 0; draw(); GD.slide = slide; }, 2300);
  }; GD.slide = slide;
  gSay(J.say); draw();
}

/* ---------- A number to say ---------- */
function gPad(label, then) {
  let v = ''; const out = h('b', { class: 'gnum noruby' }, '?'), go = gBtn(label, () => { if (v) then(+v); }, 'go'), press = k => { if (k === '⌫') v = v.slice(0, -1); else if (v.length < 2) v = v === '0' ? k : v + k; out.textContent = v || '?'; go.disabled = !v; pop(480); }; go.disabled = true;
  GD.key = k => { if (/^\d$/.test(k)) press(k); else if (k === 'Backspace') press('⌫'); else if (k === 'Enter' && v) then(+v); };
  return h('div', { class: 'gpad' }, h('div', { class: 'gpadkeys noruby' }, ...'1234567890'.split('').map(k => gBtn(k, () => press(k))), gBtn('⌫', () => press('⌫'))), h('div', { class: 'gpadgo' }, out, go));
}
/* Squares to fill. First she says how many. Then Butterfly has just that many to carry, and walks where the finger goes and puts them down.
   Before that, walking over the squares counts them. A boot is a whole row. */
function gLay(o) {
  const { cells, u, rows = [], under } = o, need = cells.length; let marks = {}, n = 0, laid = new Set(), left = 0, laying = false; const mid = i => [cells[i][0] + u / 2, cells[i][1] + u * .7];
  const draw = (extra = '') => gDraw(under + cells.map((c, i) => `<g data-g="c${i}" class="gtap">${laid.has(i) ? o.art(c[0], c[1]) : gR(c[0] + 2, c[1] + 2, u - 4, u - 4, '#b98a5e', 6, 'stroke="#7a5236" stroke-width="3" stroke-dasharray="9 7"') + (marks[i] ? gT(c[0] + u / 2, c[1] + u * .66, marks[i], u * .46, '#fff') : '')}</g>`).join('')
    + rows.map((r, k) => `<g data-g="r${k}" class="gtap">${gC(r.x, r.y, 33, '#fffaf0', `stroke="${G_INK}" stroke-width="4"`)}<text x="${r.x}" y="${r.y + 13}" font-size="36" text-anchor="middle">👢</text></g>`).join('') + extra);
  const load = () => left > 0 ? `<g transform="translate(34 -40)">${o.icon}${gC(34, -34, 24, '#fff', `stroke="${G_INK}" stroke-width="3"`)}${gT(34, -25, left, 26)}</g>` : '';
  const again = () => [h('div', { class: 'btns' }, gBtn('Try again', () => { laid.clear(); marks = {}; n = left = 0; laying = GD.busy = false; GD.tap = tap; GD.drag = drag; gBf(60, 620, 300, ''); draw(); ask(o.hint); }, 'go'))];
  const end = () => {
    laying = false; GD.tap = GD.drag = null; if (laid.size === need && !left) return o.win();
    if (left) { draw(`<g class="gdrop">${Array.from({ length: Math.min(left, 12) }, (_, j) => o.art(860 + (j % 3) * 42, 570 - Math.floor(j / 3) * 42, 40)).join('')}</g>`); GD.pic.querySelector('.gcarry').innerHTML = ''; }
    const [t, who] = left ? o.more(left) : o.less(need - laid.size); gMiss(t, again(), who);
  };
  const step = i => {
    if (laying) { if (laid.has(i) || !left) return; laid.add(i); left--; pop(360 + laid.size * 14); if (!left || laid.size === need) { draw(); GD.tap = GD.drag = null; gLater(end, 450); } } else { if (marks[i]) return; marks[i] = ++n; pop(380 + n * 14); }
  };
  const tap = id => {
    const cs = id[0] === 'r' ? rows[+id.slice(1)].cells : [+id.slice(1)];
    if (cs.length > 1) { gBf(...mid(cs[0]), 0, load()); cs.forEach(step); gBf(...mid(cs[cs.length - 1]), 450, load()); } else { step(cs[0]); gBf(...mid(cs[0]), 90, load()); } if (GD.tap) draw();
  }, drag = id => { if (id[0] === 'c') tap(id); }; GD.tap = tap; GD.drag = drag;
  const ask = t => gSay(t, [gPad(o.go, v => {
    GD.key = null; left = v; laying = true; marks = {}; gBf(cells[0][0] - 40, cells[0][1] + 60, 300, load()); draw(); if (!v) return end();
    if (v > need + 20) { cells.forEach((_, i) => laid.add(i)); left = v - need; return end(); }
    gSay(o.lay, []);
  })]);
  draw(); ask(o.say);
}
/* ---------- The path ---------- */
function gPath(J) {
  const { r, c, pond } = J, u = Math.min(108, 520 / r, 760 / c), x0 = (1000 - c * u) / 2 + 40, y0 = (640 - r * u) / 2, wet = (x, y) => pond && x >= pond[0] && y >= pond[1] && x < pond[0] + pond[2] && y < pond[1] + pond[3], cells = [], rows = []; let under = LAWN + gR(x0 - 14, y0 - 14, c * u + 28, r * u + 28, '#a5744a', 14);
  for (let y = 0; y < r; y++) { const row = { x: x0 - 66, y: y0 + (y + .5) * u, cells: [] }; rows.push(row); for (let x = 0; x < c; x++) if (wet(x, y)) under += cellArt('w', x0 + x * u, y0 + y * u, u); else { row.cells.push(cells.length); cells.push([x0 + x * u, y0 + y * u]); } }
  if (pond) under += `<text x="${x0 + (pond[0] + pond[2] / 2) * u}" y="${y0 + (pond[1] + pond[3] / 2) * u + 20}" font-size="${Math.min(90, u * .7)}" text-anchor="middle">${pond[2] === 1 ? '🐸' : '🦆'}</text>`;
  const need = cells.length;
  gLay({ cells, u, rows, under, art: (x, y, w = u) => cellArt('p', x, y, w), icon: cellArt('p', -20, -20, 44), go: 'Get the tiles ▸', say: J.say, hint: 'Walk on the squares, or tap a boot to walk along a row. Then tell me how many.', lay: 'Here they are. They are heavy. You take them!',
    less: k => [gPick([k + (k > 1 ? ' bare bits' : ' bare bit') + '! 包包 steps in the mud. Squelch.', 'We are ' + k + ' short. I put my hat on the mud. Now I need a hat.', k + ' more to go. Ama has lost a shoe in there.'])],
    more: k => [k > 20 ? 'The truck did not stop! There are tiles on the roof. There is a tile in my tea.' : gPick([k + ' left over. I will put them in the bath. I do not use it much.', k + ' too many! Brenda has made a chair.', k + ' left. I will wear them as shoes.'])],
    win: () => gWin(J.win, pond ? r * c + ' - ' + pond[2] * pond[3] + ' = ' + need : r + ' rows of ' + c + ' = ' + need) });
}
/* ---------- The carrots ---------- */
function gCarrots(J) {
  const n = J.n, all = Array.from({ length: n }, (_, k) => k + 1).filter(k => n % k === 0 && k <= n / k), W = S.garden.ways[n] = S.garden.ways[n] || [], u = Math.min(90, 800 / n), x0 = 80, y0 = 40, low = Math.ceil(n / Math.floor(520 / u)); let k = n > 12 ? 5 : 4, bunny = false; while (n % k === 0) k++;
  const sum = h('div', { class: 'gsum' });
  const draw = () => {
    const r = Math.ceil(n / k); let s = LAWN + gR(x0 - 16, y0 - 16, k * u + 32, r * u + 32, '#a5744a', 16);
    for (let y = 0; y < r; y++) { if (y) s += `<path d="M${x0 - 8} ${y0 + y * u} H${x0 + k * u + 8}" stroke="#8a5d38" stroke-width="4"/>`; for (let x = 0; x < k; x++) s += y * k + x < n ? carrotArt(x0 + x * u, y0 + y * u, u) : gC(x0 + (x + .5) * u, y0 + (y + .5) * u, u * .32, '#6f4a2c') + (bunny ? `<text x="${x0 + (x + .5) * u}" y="${y0 + (y + .72) * u}" font-size="${u * .62}" text-anchor="middle">🐇</text>` : ''); }
    const hx = x0 + k * u + 42, hy = y0 + r * u / 2; s += `<g data-s="end" class="gtap">${gR(hx - 34, hy - 60, 100, 120, 'transparent')}${gC(hx, hy, 34, '#ffc93c', `stroke="${G_INK}" stroke-width="4"`)}<path d="M${hx - 20} ${hy} h40 M${hx - 11} ${hy - 9} l-10 9 l10 9 M${hx + 11} ${hy - 9} l10 9 l-10 9" stroke="${G_INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    s += `<g data-m="can" class="gtap">${gR(860, 500, 130, 130, 'transparent')}<path d="M888 560 q-34 -6 -40 -40 M960 560 q40 -34 -10 -50" stroke="${G_INK}" stroke-width="9" fill="none"/>${gR(885, 540, 78, 72, '#6fa8ff', 10, `stroke="${G_INK}" stroke-width="4"`)}<text x="924" y="592" font-size="38" text-anchor="middle">💧</text></g>`;
    gDraw(s, ''); sum.textContent = k + ' in each row';
  };
  const set = d => { const v = Math.max(low, Math.min(n, k + d)); if (v === k) return; k = v; bunny = false; pop(360 + k * 18); draw(); };
  GD.slide = p => { set(Math.round((p.x - 42 - x0) / u) - k); gBf(x0 + k * u + 90, y0 + Math.ceil(n / k) * u / 2 + 40); }; GD.drop = (id, p) => { if (!p || p.x < x0 + k * u + 30 && p.y < y0 + Math.ceil(n / k) * u + 40) { hotSound('splash'); water(); } };
  const ctl = () => [sum, W.length ? h('div', { class: 'gways' }, ...W.map(w => h('span', {}, w + ' × ' + n / w))) : null, h('div', { class: 'gtip' }, 'Pull the end of the bed. Then bring the water.')];
  const water = () => {
    const holes = Math.ceil(n / k) * k - n; if (holes) { bunny = true; draw(); return gMiss(gPick(['The last row has ' + holes + (holes > 1 ? ' holes' : ' hole') + '. A rabbit moves in.', holes + (holes > 1 ? ' holes' : ' hole') + '! That is a rabbit hotel.', 'The rabbits say thank you. They want a pool as well.']), ctl()); }
    const a = Math.min(k, n / k), word = n / k + (n / k > 1 ? ' rows of ' : ' row of ') + k + ' = ' + n; if (W.includes(a)) return gSay(W.length < all.length ? 'We have done that one. It has just had a turn. Is there a new one?' : 'We have that one. We have them all!', ctl());
    W.push(a); const left = all.length - W.length, t = left ? 'That works! They are not fighting. I think there ' + (left > 1 ? 'are ' + left + ' more ways.' : 'is one more way.') : J.all;
    if (!gDone('carrots', GD.job.i) || !left) { gWin(t, word, left ? h('div', { class: 'btns' }, gBtn('Find one more way', () => { GD.job.miss = 0; GD.key = key; GD.slide = mv; GD.drop = pour; gSay('Go on, then.', ctl()); })) : null); } else { earn(1, 'Garden: ' + word); save(); gSay(t, ctl()); }
  };
  const key = q => { if (q === 'ArrowRight' || q === '+') set(1); if (q === 'ArrowLeft' || q === '-') set(-1); if (q === 'Enter') water(); }; GD.key = key; const mv = GD.slide, pour = GD.drop;
  if (W.length === all.length) W.length = 0;   // all found another day: she can start again
  gSay(J.say, ctl()); draw();
}
/* ---------- The square patch ---------- */
function gGrow(J) {
  const a = J.grow, m = a + 1, u = Math.min(112, 480 / m), x0 = (1000 - m * u) / 2, y0 = (560 - m * u) / 2, cells = []; let under = LAWN + gR(x0 - 14, y0 - 14, m * u + 28, m * u + 28, '#a5744a', 14);
  for (let y = 0; y < a; y++) for (let x = 0; x < a; x++) under += gR(x0 + x * u, y0 + y * u, u, u, '#a5744a') + flowerArt(x0 + x * u, y0 + y * u, u, LAYER[Math.max(x, y)]);
  for (let y = 0; y < m; y++) cells.push([x0 + a * u, y0 + y * u]); for (let x = a - 1; x >= 0; x--) cells.push([x0 + x * u, y0 + a * u]);
  // What it took so far: 1, then 3 more, then 5 more.
  let t = '1'; for (let k = 1; k < a; k++) t += '   + ' + (2 * k + 1); under += gT(500, 622, t + '   + ?', 38);
  const need = cells.length;
  gLay({ cells, u, under, art: (x, y, w = u) => flowerArt(x, y, w, LAYER[a]), icon: flowerArt(-24, -24, 52, LAYER[a]), go: 'Get the flowers ▸', say: J.say, hint: 'Walk on the holes to count them, all the way round.', lay: 'Here you go. Pop them in!',
    less: k => [gPick([k + (k > 1 ? ' holes' : ' hole') + ' left. Brenda sits in one.', 'We are ' + k + ' short. I will stand there and be a flower.'])], more: k => [gPick([k + ' too many. I will put them in my hat.', k + ' left over! Brenda has them in her teeth. She looks lovely.'])], win: () => gWin(J.win, a * a + ' + ' + need + ' = ' + m * m) });
}
/* A square with a sheep on the corner. The odd bit turns and goes on the end, and then it is rows: 5 × 5 − 3 × 3 = 2 rows of 8. */
function gSit(J) {
  const a = J.big, b = J.sit, d = a - b, u = Math.min(92, 440 / a, 860 / (a + b)), x0 = (1000 - (a + b) * u) / 2, y0 = (600 - a * u) / 2, bed = gR(x0 - 8, y0 - 8, a * u + 16, a * u + 16, '#a5744a', 12), base = [], odd = [], end = []; let moved = false;
  for (let y = b; y < a; y++) for (let x = 0; x < a; x++) base.push([x0 + x * u, y0 + y * u]);
  for (let y = 0; y < b; y++) for (let x = 0; x < d; x++) odd.push([x0 + x * u, y0 + y * u]); for (let x = 0; x < b; x++) for (let y = 0; y < d; y++) end.push([x0 + (a + x) * u, y0 + (b + y) * u]);
  const fl = (c, k) => gR(c[0], c[1], u, u, '#a5744a') + flowerArt(c[0], c[1], u, LAYER[k]), her = sheepArt(x0 + (d + b / 2) * u - 6, y0 + b * u / 2 + 12, b * u / 105, 'gsnore') + gT(x0 + (d + b / 2) * u + b * u * .3, y0 + 4, 'Z z', 34);
  const draw = () => gDraw(LAWN + bed + base.map(c => fl(c, 0)).join('') + end.map(c => gR(c[0] + 2, c[1] + 2, u - 4, u - 4, '#b98a5e', 6, 'stroke="#7a5236" stroke-width="3" stroke-dasharray="9 7"')).join('') + `<g data-m="move" class="gtap godd">${odd.map(c => fl(c, 1)).join('')}${gR(x0, y0, d * u, b * u, 'none', 8, 'stroke="#fff3a0" stroke-width="8"')}</g>` + her, '');
  GD.drop = (id, p) => {
    if (moved || p && p.x < x0 + a * u - 20) return; moved = true; GD.drop = null; hotSound('swish'); const g = GD.pic.querySelector('.godd'), fx = x0 + d * u / 2, fy = y0 + b * u / 2, tx = x0 + (a + b / 2) * u, ty = y0 + (b + d / 2) * u; g.style.transformOrigin = fx + 'px ' + fy + 'px'; g.style.transition = 'transform 1s cubic-bezier(.4,0,.3,1)'; g.style.transform = `translate(${tx - fx}px, ${ty - fy}px) rotate(90deg)`; gLater(rows, 1100);
  };
  const rows = () => {
    const cells = [], R = []; for (let y = 0; y < d; y++) { R.push({ x: x0 - 44, y: y0 + (b + y + .5) * u, cells: [] }); for (let x = 0; x < a + b; x++) { R[y].cells.push(cells.length); cells.push([x0 + x * u, y0 + (b + y) * u]); } }
    let marks = {}, n = 0; const draw2 = () => gDraw(LAWN + bed + cells.map((c, i) => `<g data-g="c${i}">${fl(c, (i % (a + b)) < a ? 0 : 1)}${marks[i] ? gC(c[0] + u / 2, c[1] + u / 2, u * .3, G_INK) + gT(c[0] + u / 2, c[1] + u * .63, marks[i], u * .36, '#fff') : ''}</g>`).join('') + R.map((r, k) => `<g data-g="r${k}" class="gtap">${gC(r.x, r.y, 33, '#fffaf0', `stroke="${G_INK}" stroke-width="4"`)}<text x="${r.x}" y="${r.y + 13}" font-size="36" text-anchor="middle">👢</text></g>`).join('') + her, '');
    GD.tap = id => { (id[0] === 'c' ? [+id.slice(1)] : id[0] === 'r' ? R[+id.slice(1)].cells : []).forEach(i => { if (!marks[i]) marks[i] = ++n; }); pop(380 + n * 14); draw2(); }; draw2();
    const need = d * (a + b), ask = t => gSay(t, [gPad('That many ▸', v => { if (v === need) return gWin(J.win, a * a + ' - ' + b * b + ' = ' + need + ', and ' + d + ' rows of ' + (a + b) + ' = ' + need); gMiss(gPick([v < need ? 'More than that! Brenda opens one eye. Try a boot.' : 'Not that many! You have counted a sheep. Try a boot.', 'Hmm. I got a different number. Then I got another one. Have one more go.'])); const p = GD.inner; p.append(again()); gFit(); })]), again = () => h('div', { class: 'btns' }, gBtn('Try again', () => { marks = {}; n = 0; draw2(); ask('Tap a boot to count a row.'); }, 'go'));
    ask('Now it is ' + d + (d > 1 ? ' rows' : ' row') + ' of ' + (a + b) + '! How many flowers is that?');
  };
  gSay(J.say); draw();
}
/* ---------- Her own plot ---------- */
let gTool = 'f';
function gPlot() {
  gClear(); GD.who = 'grandad'; gBf(60, 620, 0, ''); GD.job = { b: 'plot', i: 0, miss: 0 }; const u = 92, x0 = 40, y0 = 44; let p = [...S.garden.plot], eaten = new Set(), met = false; const wish = () => WISHES[S.garden.wish % WISHES.length];
  const on = i => i >= 0 && p[i] !== '.', near = i => { const x = i % PLOT_W, y = Math.floor(i / PLOT_W); return [x ? i - 1 : -1, x < PLOT_W - 1 ? i + 1 : -1, y ? i - PLOT_W : -1, y < PLOT_H - 1 ? i + PLOT_W : -1]; };
  const nums = h('div', { class: 'gsum' }), draw = () => {
    let s = gR(x0, y0, PLOT_W * u, PLOT_H * u, '#8cc063', 6); p.forEach((c, i) => { const x = x0 + (i % PLOT_W) * u, y = y0 + Math.floor(i / PLOT_W) * u; s += `<g data-g="${i}">${gR(x, y, u, u, 'transparent', 0, 'stroke="#79ad52" stroke-width="2"')}${cellArt(c, x, y, u, eaten.has(i))}</g>`; });
    p.forEach((c, i) => { if (c === '.') return; const x = x0 + (i % PLOT_W) * u, y = y0 + Math.floor(i / PLOT_W) * u; near(i).forEach((q, k) => { if (on(q)) return; const [a, b, e, f] = [[x, y, x, y + u], [x + u, y, x + u, y + u], [x, y, x + u, y], [x, y + u, x + u, y + u]][k]; s += `<path d="M${a} ${b} L${e} ${f}" stroke="${G_INK}" stroke-width="13" stroke-linecap="round"/><path d="M${a} ${b} L${e} ${f}" stroke="#e3b27c" stroke-width="7" stroke-linecap="round"/>`; }); });
    gDraw(s); GD.pic.querySelectorAll('path').forEach(q => { if (!q.closest('[data-g]')) q.style.pointerEvents = 'none'; }); const m = plotCount(p); nums.replaceChildren(h('div', {}, m.q + (m.q === 1 ? ' square' : ' squares')), h('div', {}, m.fence + ' bits of fence'));
  };
  const tools = h('div', { class: 'gtools' }, ...Object.entries(PLOT_TOOLS).map(([k, t]) => h('button', { 'data-t': k, 'aria-label': t, class: k === gTool ? 'on' : '', onclick: () => { gTool = k; [...tools.children].forEach(b => b.classList.toggle('on', b.dataset.t === k)); pop(520); } }, h('span', { class: 'noruby', html: `<svg viewBox="0 0 60 60">${k === '.' ? gR(4, 4, 52, 52, '#8cc063', 8) + '<path d="M22 40 l-4 -16 M30 42 V20 M38 40 l4 -16" stroke="#5c9440" stroke-width="5" stroke-linecap="round"/>' : cellArt(k, 2, 2, 56)}</svg>` }))));
  const say = (t, more) => gSay(t, [nums, tools, more || h('div', { class: 'btns' }, gBtn('Rub it all out', () => { p = p.map(() => '.'); eaten.clear(); put(-1); }), gBtn('A new wish', () => { S.garden.wish++; met = false; save(); say(wish().say); check(); }))]);
  const check = () => { if (met || !wishMet(wish(), p.join(''))) return; met = true; const m = plotCount(p), got = earn(4, 'Garden wish: ' + wish().say); track('ma:plot', true, m.q + ' squares, ' + m.fence + ' fence'); tune([72, 76, 79, 84], .08); say(['You did it! I would live there.', 'Just what I wanted! Brenda wants one, too.', 'Look at that! Ama will want it in the kitchen.'][S.garden.wish % 3] + ' +' + got + ' 🪙', h('div', { class: 'btns' }, gBtn('A new wish ▸', () => { S.garden.wish++; met = false; save(); say(wish().say); check(); }, 'go'))); };
  const put = i => {
    if (i >= 0) { gBf(x0 + (i % PLOT_W + .5) * u, y0 + (Math.floor(i / PLOT_W) + .8) * u, 90); if (p[i] === gTool) return; p[i] = gTool; eaten.delete(i); pop(300 + (i % PLOT_W) * 40); }
    p.forEach((c, k) => { if (c === 'c' && near(k).some(q => q >= 0 && p[q] === 's')) { if (!eaten.has(k)) { eaten.add(k); setTimeout(() => pop(170), 120); } } });   // too close to Brenda: she has had a bite. It is still a carrot square
    S.garden.plot = p.join(''); save(); draw(); check();
  };
  let start = null; GD.tap = id => { const i = +id; start = p[i] === gTool ? '.' : null; if (start) { p[i] = '.'; eaten.delete(i); S.garden.plot = p.join(''); save(); pop(240); draw(); check(); } else put(i); }; GD.drag = id => { if (!start && /^\d+$/.test(id)) put(+id); };   // the same again: take it out. A swipe fills more
  GD.foot.replaceChildren(gBtn('◂ The garden', gHome, 'gbye')); say(wish().say); put(-1);
}
