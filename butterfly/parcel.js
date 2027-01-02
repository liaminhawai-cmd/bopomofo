/* Captain Cocoa Is Sold: a short story, and its two games.
   parcel: Pass the Parcel. The music plays and the parcel goes round. Zoe stops it. Whoever has it pulls off the paper, and there is a note to read and do.
     { kind: 'parcel', who: ['ruby', …], notes: [{ say: 'Hop like a frog.', opts: ['🐸', …] (the first is right), move: 'hop' | 'duck' | 'tree', tune, mmf: 'Mmmf!' }] }
   share: so many chocs, so many people, and everybody gets the same. She can move them about until it is fair.
     { kind: 'share', n: 12, who: ['ruby', …] } */
const WRAPS = ['#e5575d', '#4f8fe0', '#ffc53d', '#58a86a'];
// n = how many bits of paper are still on it (4 to 1). The less paper, the more of him sticks out.
function parcelArt(n) {
  const k = 'stroke="#3b2a3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"', f = WRAPS[4 - n], s = .7 + n * .075, P = (d, c, o = k) => `<path d="${d}" fill="${c}" ${o}/>`;
  const dots = [[-62, -96], [-28, -62], [-66, -34], [34, -100], [66, -66], [30, -30], [70, -24]].map((q, i) => n % 2 ? `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" opacity=".75"/>` : P(`M${q[0] - 14} ${q[1] + 8} l14 -16 l14 16`, 'none', 'stroke="#fff" stroke-width="6" opacity=".75" stroke-linecap="round" stroke-linejoin="round"')).join('');
  return `<ellipse cx="0" cy="0" rx="${104 * s}" ry="11" fill="rgba(40,30,40,.22)"/><g transform="scale(${s})">`
    + (n < 4 ? P('M70 -84 Q118 -96 142 -66 Q128 -62 132 -46 Q112 -52 84 -40Z', '#e5484d') : '') + (n < 3 ? P('M-52 -8 V12 H-28 V-8Z M8 -8 V12 H32 V-8Z', '#6b3f2a') + [-44, 18].map(x => `<ellipse cx="${x}" cy="13" rx="21" ry="9" fill="#e5484d" ${k}/>`).join('') : '')
    + (n < 2 ? P('M-78 -104 Q-116 -112 -112 -142', 'none', 'stroke="#3b2a3d" stroke-width="15" stroke-linecap="round"') + P('M-78 -104 Q-116 -112 -112 -142', 'none', 'stroke="#7b4a30" stroke-width="7" stroke-linecap="round"') + `<circle cx="-112" cy="-148" r="12" fill="#fff" ${k}/>` : '')
    + P('M-92 -6 Q-104 -62 -88 -122 Q-40 -134 4 -124 Q50 -136 90 -120 Q104 -60 92 -4 Q46 8 0 0 Q-48 8 -92 -6Z', f) + dots + P('M-12 -126 H12 V0 H-12Z', '#fff6e6') + P('M-96 -76 H98 V-54 H-98Z', '#fff6e6')
    + P('M0 -126 Q-52 -176 -58 -140 Q-58 -116 0 -126 Q52 -176 58 -140 Q58 -116 0 -126Z', '#fff6e6') + `<circle cx="0" cy="-128" r="11" fill="#fff6e6" ${k}/></g>`;
}
ART.parcel = { v: '0 0 200 256', head: '20 110 160 160', art: `<g class="wobble" transform="translate(96 246) scale(.86)">${parcelArt(4)}</g>` };
const ruff = () => { [330, 260, 400, 300, 220].forEach((f, i) => setTimeout(() => pop(f), i * 45)); };
// A muffled voice: somebody is talking with paper over his mouth.
const muffle = () => tune([45, 48, 45, 50, 46], .13);
const PASS_TUNE = [[72, 76], [79, 76], [72, 76], [79, 0], [74, 77], [81, 77], [74, 77], [81, 0], [79, 77], [76, 74], [72, 74], [72, 0]];
const PASS_AT = [[11, 46], [30, 78], [50, 86], [70, 78], [89, 46]];   // where they sit: middle, and how far down their feet are

TASKS.parcel = (t, reward, done) => openPanel(t.title, p => {
  let n = 4, at = 0, k = 0, beat = 0, miss = 0, state = '', clock = 0, token = 0;
  const q = h('div', { class: 'q' }), pic = h('div', { class: 'ppic' }), par = h('button', { class: 'pparcel', 'aria-label': 'The parcel' }, pic), mmf = h('div', { class: 'ppsay' });
  const who = t.who.map((id, i) => { const b = h('div', { class: 'ppwho', style: `left:${PASS_AT[i][0]}%;top:${PASS_AT[i][1]}%` }, figure(id)); return b; });
  const board = h('div', { class: 'ppboard noruby' }, h('div', { class: 'pprug' }), ...who, par, mmf), row = h('div', { class: 'pprow' }), fb = h('div', { class: 'fb' });
  const draw = () => { pic.innerHTML = `<svg viewBox="-150 -185 300 205" aria-hidden="true">${parcelArt(n)}</svg>`; };
  const sit = () => { par.style.left = PASS_AT[at][0] + '%'; par.style.top = Math.min(97, PASS_AT[at][1] + 7) + '%'; };
  const idle = () => who.forEach((w, i) => wear(w, t.who[i] === 'ruby' ? 'laugh' : ''));
  const big = () => { par.classList.add('big'); par.style.left = '50%'; par.style.top = '76%'; };
  const later = (f, ms) => { const my = ++token; setTimeout(() => { if (my === token && board.isConnected) f(); }, window.__fast ? 0 : ms); };
  const music = () => {
    state = 'go'; mmf.textContent = ''; par.classList.remove('big'); idle(); who.forEach(w => { w.classList.remove('has'); w.removeAttribute('data-do'); }); fb.textContent = '';
    q.textContent = 'The parcel goes round and round. Stop the music!'; row.replaceChildren(h('button', { class: 'go big', onclick: stop }, '✋ Stop the music!')); sit();
    clearInterval(clock); clock = setInterval(() => { if (!board.isConnected) return clearInterval(clock); at = (at + 1) % who.length; sit(); tune(PASS_TUNE[beat++ % PASS_TUNE.length], .2); }, 480);
  };
  const stop = () => {
    if (state !== 'go') return; clearInterval(clock); state = 'tear'; who[at].classList.add('has'); wear(who[at], 'laugh');
    q.innerHTML = rubyHTML(`${CAST[t.who[at]].zh || CAST[t.who[at]].n} has it! Pull off the paper.`); row.replaceChildren(); big();
  };
  const rip = dir => {
    if (state !== 'tear') return; state = 'note'; ruff(); const c = WRAPS[4 - n]; n--; draw();
    if (!window.__fast) for (let i = 0; i < 7; i++) { const s = h('i', { class: 'ppbit', style: `--c:${c};--x:${(i - 3) * 62 + (dir || 0) * 90}px;--r:${(i * 97) % 300 - 150}deg;--s:${.7 + i % 3 * .35}` }); par.append(s); setTimeout(() => s.remove(), 1000); }
    const x = t.notes[k]; q.textContent = 'There is a note under the paper.';
    row.replaceChildren(h('div', { class: 'note ppnote' }, x.say), ...shuffle(x.opts).map(e => h('button', { class: 'pickbig noruby', 'data-e': e, onclick: ev => pick(e, ev.currentTarget) }, e)));
  };
  const pick = (e, b) => {
    if (state !== 'note') return; const x = t.notes[k];
    if (e !== x.opts[0]) { miss++; b.disabled = true; fb.textContent = 'Not that one. Read the note again.'; return; }
    state = 'do'; q.textContent = '\u00a0'; track('en:read', !b || !row.querySelector(':disabled'), x.say); fb.textContent = ''; row.replaceChildren(h('div', { class: 'note ppnote' }, x.say)); par.classList.remove('big'); sit();
    who.forEach((w, i) => { w.style.setProperty('--d', i * .09 + 's'); w.dataset.do = x.move; }); if (x.move === 'duck') [0, 480, 960, 1440].forEach(d => [[330, 0], [300, 150]].forEach(([f, t]) => setTimeout(() => pop(f), d + t))); else tune(x.tune, .16);
    later(() => { big(); par.classList.add('shiver'); setTimeout(() => par.classList.remove('shiver'), 900); muffle(); mmf.textContent = x.mmf; who.forEach(w => { w.removeAttribute('data-do'); wear(w, 'shocked'); }); later(next, 400); }, 2300);
  };
  const next = () => {
    k++; state = 'wait';
    if (k < t.notes.length) { q.textContent = 'Did you hear that?'; row.replaceChildren(h('button', { class: 'go big', onclick: music }, '🎵 Start the music!')); return; }
    q.textContent = 'There is one bit of paper left!'; row.replaceChildren(); fb.textContent = plusCoins(reward(true, miss ? 4 : 8, t.title)).trim(); contBtn(p, done, true);
  };
  // Pull the paper, or tap it.
  par.onpointerdown = e => {
    if (state !== 'tear') return; e.preventDefault(); const x0 = e.clientX, y0 = e.clientY;
    const end = v => { removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); if (v.type !== 'pointercancel') rip(Math.sign(v.clientX - x0)); };
    const move = v => { if (Math.hypot(v.clientX - x0, v.clientY - y0) > 46) end(v); };
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  };
  par.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') rip(0); };
  p.append(q, board, row, fb); draw(); sit(); idle(); q.textContent = 'When the music stops, you can pull off one bit of paper.'; row.append(h('button', { class: 'go big', onclick: music }, '🎵 Start the music!'));
  window.__match = { solve: () => { const fast = window.__fast; window.__fast = true; while (k < t.notes.length) { music(); stop(); rip(0); pick(t.notes[k].opts[0], null); token++; next(); } window.__fast = fast; } };
});

TASKS.share = (t, reward, done) => openPanel(t.title, p => {
  const name = id => CAST[id].zh || CAST[id].n, box = h('div', { class: 'shbox', 'data-k': 'box' }), fb = h('div', { class: 'fb' }); let held = null, goes = 0, over = false;
  const plates = t.who.map(id => { const f = figure(id), face = h('div', { class: 'shwho' }, f), on = h('div', { class: 'shon' }), pl = h('div', { class: 'shplate', 'data-id': id }, face, on); pl._on = on; pl._face = face; pl._n = () => on.children.length; return pl; });
  const hold = c => { if (held) held.classList.remove('held'); held = c; if (c) c.classList.add('held'); };
  const put = (c, pl) => { if (over) return; hold(null); (pl._on || box).append(c); pop(520 + (pl._on ? pl._n() * 60 : 0)); look(); };
  const look = () => {
    const ns = plates.map(x => x._n()), hi = Math.max(...ns), lo = Math.min(...ns); fb.textContent = '';
    plates.forEach((x, i) => wear(x._face, box.children.length ? t.who[i] === 'ruby' ? 'laugh' : '' : hi === lo || ns[i] === hi ? 'laugh' : 'cross'));
    if (box.children.length) return;
    if (hi !== lo) { goes++; fb.innerHTML = rubyHTML(`${name(t.who[ns.indexOf(hi)])} has ${hi}. ${name(t.who[ns.indexOf(lo)])} has ${lo}. That is not fair!`); return; }
    over = true; track('maths:share', !goes, `${t.n} / ${t.who.length}`); tune([72, 76, 79, 84], .1); plates.forEach(x => x.classList.add('fair'));
    fb.textContent = `${hi} each!` + plusCoins(reward(true, goes ? 4 : 8, t.title)); contBtn(p, done, true);
  };
  for (let i = 0; i < t.n; i++) { const c = h('button', { class: 'shchoc noruby', 'aria-label': 'A choc', onclick: e => { e.stopPropagation(); if (!over) hold(held === c ? null : c); } }, '🍫'); box.append(c); }
  [...plates, box].forEach(x => { x.onclick = () => { if (held) put(held, x); else if (x !== box && box.lastChild && !over) put(box.lastChild, x); }; x._put = c => put(c, x); });
  look(); p.append(h('div', { class: 'q' }, t.ask), h('div', { class: 'shtask' }, box, h('div', { class: 'shrow' }, ...plates)), fb);
  window.__match = { solve: () => { while (box.lastChild) for (const x of plates) if (box.lastChild) put(box.lastChild, x); } };
});
DRAGS.push({ from: '.shchoc', to: '.shplate, .shbox', drop: (b, x) => x._put(b) });

Object.assign(BG, {
  shopgap:  { sky: '#fde9d9', ground: '#e8c9a8', where: 'The choc shop, Melbourne' },
  shopsign: { sign: { t: 'NOT FOR SALE' }, sky: '#fde9d9', ground: '#e8c9a8', where: 'The choc shop, Melbourne' },
  party:    { sky: '#d6f0ff', ground: '#bfe3a5', where: 'Ruby\'s party in the park' }
});
Object.assign(SCENE_KIND, { shopgap: 'indoor', shopsign: 'indoor', party: 'hills' });
Object.assign(CAST, {
  parcel: { n: 'The parcel', e: '🎁', c: '#fde2e2', bio: 'Lots and lots of paper. And something that wiggles.' },
  anan:   { n: '安安', zh: '安安', e: '👧🏻', c: '#dff0ea', bio: 'She is in Ruby\'s class. She can speak English and Chinese.' }
});
Object.assign(TALK, { anan: { p: 1.7, r: 1 } });

EPISODES.push(shortWear(SHORT({ id: 'parcel', title: 'Captain Cocoa Is Sold', zh: '巧克力隊長不見了', flag: '🇦🇺', cover: '🏷️', color: '#f3dccb', needs: ['socks'], at: { map: 'mel', pin: 'shop', who: ['mack'] }, start: 'gap',
  scenes: {
    gap: { bg: 'shopgap', stock: true, cast: ['bf', 'bao', 'mack'], lines: [
      ['mack', 'What a good day! I sold ten mints, three chocs and one BIG choc.', { mood: 'laugh' }],
      ['bf', 'Where is Captain Cocoa?'],
      ['mack', 'On the shelf. He is having a nap.'],
      ['_', 'They look at the shelf. There is a gap. There is a tag next to it. It says HALF PRICE.', { hot: [634, 300] }],
      ['mack', 'Oh no. One BIG choc.', { mood: 'shocked' }],
      ['bf', 'Mr Mack! You SOLD him!', { mood: 'shocked' }],
      ['mack', 'He was asleep! He looked like a choc!', { mood: 'scared' }],
      ['bf', 'He IS a choc! How much was he?', { mood: 'cross' }],
      ['mack', 'Two dollars.'],
      ['bao', { zh: '好便宜！', en: 'So cheap!' }, { mood: 'shocked' }]
    ], task: { kind: 'readpick', title: '📒 Mr Mack\'s shop book', text: 'Ten mints. A man with a beard. Three chocs. A nurse. One BIG choc. A man with a taxi. It is for a party in the park.',
      ask: 'Who has got Captain Cocoa?', options: [{ e: '🚕', ok: true, why: 'Yes! The man with the taxi has him.' }, { e: '🧔', why: 'That man got ten mints. He needed them.' }, { e: '👩‍⚕️', why: 'The nurse got three chocs. They do not have capes.' }] }, then: 'plan' },
    plan: { bg: 'shopgap', stock: true, cast: ['bf', 'bao', 'mack'], lines: [
      ['bf', 'A man with a taxi? That is GAZ!'],
      ['mack', 'A party? They will EAT him!', { mood: 'scared' }]
    ], ask: 'What will Butterfly do?', choose: [{ t: 'Ring Gaz', go: 'ring' }, { t: 'Fly to the park', go: 'party' }] },
    ring: { bg: 'shopgap', stock: true, cast: ['bf', 'bao', 'mack'], lines: [
      ['_', 'Butterfly rings Gaz. It is very loud at the party.', { call: 'gaz' }],
      ['gaz', 'G\'day! Gaz here!'],
      ['bf', 'Gaz! Have you got a choc with a CAPE?'],
      ['gaz', 'A cake? Yep! We have got a cake!'],
      ['bf', 'Not a CAKE! A CAPE!', { mood: 'cross' }],
      ['gaz', 'Tape? Yep! I had to use a LOT of tape. See ya!'],
      ['bf', 'Tape? What for?', { call: '' }]
    ], go: 'party' },
    party: { trip: { map: 'mel', from: 'shop', to: 'park', by: 'fly', who: ['bao', 'bf'], say: 'To the park!' }, bg: 'party', cast: ['bf', 'bao', 'ruby', 'anan', 'gaz', 'parcel'], lines: [
      ['ruby', 'Butterfly! 包包! I am SEVEN!', { mood: 'laugh' }],
      ['bf', 'Happy birthday, Ruby! Gaz, where is the big choc?'],
      ['gaz', 'In the parcel, mate. It is the prize. I got it HALF PRICE!', { mood: 'laugh' }],
      ['_', 'Gaz has a big parcel. He used lots and lots of paper. Then he used lots and lots of tape.', { in: ['parcel'], snd: 'bang' }],
      ['parcel', 'Mmmf.'],
      ['ruby', 'My parcel can TALK! This is the BEST day of my life!', { mood: 'laugh' }],
      ['bf', 'Stop! That is my friend in there! We have to get him out!', { mood: 'shocked' }],
      ['gaz', 'You can not just open it, mate. You have to play Pass the Parcel.'],
      ['anan', { zh: '我們一起玩！', en: 'Let\'s all play!' }]
    ], task: { kind: 'parcel', title: '🎁 Pass the Parcel', who: ['bao', 'ruby', 'bf', 'anan', 'gaz'], notes: [
      { say: 'Hop like a frog.', opts: ['🐸', '🐍', '🐌'], move: 'hop', tune: [55, 67, 55, 67, 55, 67, 55, 67], mmf: 'Mmmf! Mmf mmf!' },
      { say: 'Walk like a duck.', opts: ['🦆', '🐇', '🐟'], move: 'duck', mmf: 'Mmf! That is my FOOT!' },
      { say: 'Stand still like a tree.', opts: ['🌳', '🌊', '🐒'], move: 'tree', tune: [0], mmf: 'Who put a TAG on my BUM?' }] }, then: 'open' },
    open: { bg: 'party', sound: 'ta', cast: ['bf', 'bao', 'ruby', 'anan', 'gaz', 'cocoa'], look: { cocoa: 'tag' }, lines: [
      ['_', 'Ruby pulls off the last bit of paper. It is Captain Cocoa!', { in: ['cocoa'], mood: { ruby: 'shocked', anan: 'shocked', gaz: 'shocked' } }],
      ['cocoa', 'HALF PRICE? Half? I am a HERO!', { mood: 'cross' }],
      ['anan', { zh: '好大的巧克力！', en: 'What a big choc!' }],
      ['_', 'They all get a spoon.', { mood: { cocoa: 'scared' } }],
      ['button', { zh: '不要吃我！', en: 'Do not eat me!' }, { play: 'button' }],
      ['anan', { zh: '他說不要吃他！', en: 'He said, do not eat him!' }, { mood: 'shocked' }],
      ['cocoa', 'It works HERE, too!', { mood: 'laugh' }],
      ['ruby', 'Wait. I know him! He is my friend from the beach. You can not eat a friend.'],
      ['ruby', 'Can I have ONE lick?'],
      ['cocoa', 'NO!', { mood: 'cross' }],
      ['gaz', 'Then what is the prize, mate?']
    ], go: 'boxes' },
    boxes: { bg: 'party', cast: ['bf', 'bao', 'ruby', 'anan', 'cocoa', 'mack'], look: { cocoa: 'tag' }, lines: [
      ['_', 'Mr Mack runs up the hill. He has a box of chocs.', { in: ['mack'] }],
      ['mack', 'Sorry! Sorry! Have these. I do not know ANY of them.'],
      ['cocoa', 'HALF PRICE, Mr Mack?', { mood: 'cross' }],
      ['mack', 'Oh. You saw the tag.', { mood: 'scared' }]
    ], task: { kind: 'share', title: '🍫 Share the chocs', ask: 'There are twelve chocs. They must all get the same.', n: 12, who: ['bf', 'bao', 'ruby', 'anan'] }, then: 'yum' },
    yum: { bg: 'party', cast: ['bf', 'bao', 'ruby', 'anan', 'cocoa', 'gaz'], look: { cocoa: 'tag' }, lines: [
      ['_', 'Ruby eats all three in one bite.', { feed: ['ruby', '🍫', 1] }],
      ['gaz', 'None for me, mate. I still have some in my sock.'],
      ['cocoa', 'Can I be the parcel again?']
    ], go: 'sign' },
    sign: { trip: { map: 'mel', from: 'park', to: 'shop', by: 'walk', who: ['mack', 'cocoa', 'bao', 'bf'], say: 'Home to the shop!' }, bg: 'shop', stock: true, cast: ['bf', 'bao', 'mack', 'cocoa'], lines: [
      ['mack', 'I will put up a sign. Then it can not happen again.'],
      ['bf', 'I will do it. I have seen your signs.']
    ], task: { kind: 'build', title: '✏️ A sign for Captain Cocoa', ask: 'Nobody must buy him!', answer: 'this choc is not for sale', decoys: ['half', 'two'], odd: { half: 'HALF of him is not for sale? Which half?', two: 'There is only one of him. He says that is why he is special.' } }, then: 'last' },
    last: { way: 'fade', bg: 'shopsign', stock: true, cast: ['bf', 'bao', 'mack', 'cocoa'], lines: [
      ['cocoa', 'So how much am I?'],
      ['mack', 'You are not for sale.'],
      ['cocoa', 'I know. But how MUCH am I not for sale for?'],
      ['mack', 'A million dollars.'],
      ['_', 'Captain Cocoa stands up very tall.', { hot: 'cocoa', how: 'jump' }],
      ['cocoa', 'That is more like it.', { mood: 'laugh' }]
    ], end: { coins: 10, text: 'Now he has his naps under the shelf.' } }
  } })));
