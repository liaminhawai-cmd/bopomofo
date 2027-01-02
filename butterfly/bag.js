/* Butterfly's bag.
   Always there (top right). Opening it shakes the bag, plays a rustle, and the
   things inside tumble out one by one. Tap a thing to look at it, then use it.
   New things from the story arrive with a big moment and fly into the bag. */

function rustle() {
  try {
    TAC = TAC || new (window.AudioContext || window.webkitAudioContext)();
    const len = 0.5, buf = TAC.createBuffer(1, TAC.sampleRate * len, TAC.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) { const t = i / TAC.sampleRate; d[i] = (Math.random() * 2 - 1) * (0.5 + 0.5 * Math.sin(t * 60)) * Math.max(0, 1 - t / len); }
    const src = TAC.createBufferSource(); src.buffer = buf;
    const f = TAC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.8;
    const g = TAC.createGain(); g.gain.value = 0.25;
    src.connect(f).connect(g).connect(TAC.destination); src.start();
  } catch (e) {}
}
function chime() { if (typeof tune === 'function') tune([79, 84, 88, 91], 0.09); }

function bagThings() { return Object.keys(ITEMS).filter(id => id !== 'bag' && id !== 'wallet' && id !== 'trans' && id !== 'pen' && (id !== 'seed' || !planted() || bagWant && bagWant.id === 'seed') && hasItem(id)); }
function isNew(id) { return !(S.itemSeen || {})[id]; }

function itemCard(id, i, onPick) {
  const it = ITEMS[id];
  return h('button', { class: 'icard' + (bagWant && bagWant.glow && bagWant.id === id ? ' glow' : ''), style: '--i:' + i + ';--r:' + ((i * 37) % 24 - 12) + 'deg', onclick: () => onPick(id) },
    isNew(id) && !bagWant ? h('span', { class: 'newtag' }, 'NEW') : null,
    h('span', { class: 'ie' }, it.e), h('b', {}, it.n));
}

// The story wants something: one tap uses it. Any other time: have a look at it.
function pickItem(id) { if (!bagWant) return inspectItem(id); S.itemSeen = S.itemSeen || {}; S.itemSeen[id] = 1; save(); return bagWant.id === id ? bagWant.run() : bagWant.flop(id); }
function closeBag() { const o = $('bagview'); if (o) o.remove(); }
function openBag() {
  closeBag(); closePanel();
  rustle();
  const btn = $('bagBtn'); btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
  const ids = bagThings();
  const big = h('div', { class: 'bigbag' }, '🎒');
  const grid = h('div', { class: 'igrid' }, ...ids.map((id, i) => itemCard(id, i, pickItem)));
  const view = h('div', { id: 'bagview', class: 'opening' + (bagWant ? ' wants' : '') },
    h('div', { class: 'bagcard' },
      h('button', { class: 'bagx', onclick: closeBag, 'aria-label': 'Close' }, '✕'),
      h('div', { class: 'baghead' }, ...(bagWant ? [h('div', { class: 'bagface' }, portrait('bf')), h('h2', { class: 'bagaim' }, bagWant.aim)] : [big, h('div', {}, h('h2', {}, 'Butterfly\'s bag'), dailyBars())])),
      ids.length ? grid : h('p', { class: 'empty' }, 'Just a choc wrapper and some fluff.')));
  view.addEventListener('click', e => { if (e.target === view) closeBag(); });
  document.body.append(view);
  setTimeout(() => view.classList.remove('opening'), 700);
}
function inspectItem(id) {
  const it = ITEMS[id];
  S.itemSeen = S.itemSeen || {}; S.itemSeen[id] = 1; save();
  const card = document.querySelector('#bagview .bagcard'); if (!card) return;
  rustle();
  card.innerHTML = '';
  card.append(
    h('button', { class: 'bagx', onclick: closeBag, 'aria-label': 'Close' }, '✕'),
    h('div', { class: 'inspect' },
      h('div', { class: 'spin' }, it.e),
      h('h2', {}, it.n),
      h('p', {}, it.d),
      h('div', { class: 'btns' },
        h('button', { onclick: openBag }, '◂ Bag'),
        it.look ? h('button', { class: 'go', onclick: () => { closeBag(); it.look(); } }, 'Look at it ▸') : it.use && it.use !== 'now' && cur && cur.ep === 'free' && !openStories().length ? h('button', { class: 'go big', onclick: () => { closeBag(); it.use(); } }, 'Use it ▸') : null)));
}

// A new thing from the story: it spins in over a sunburst, then flies into the bag.
function giveItem(id, then) {
  S.items = S.items || {};
  const it = ITEMS[id]; if (!it) return then();
  const fresh = !S.items[id];
  S.items[id] = S.items[id] || today(); save(); paintTop();
  if (!fresh) return then();
  chime();
  const emo = h('div', { class: 'gotemo' }, it.e);
  const ov = h('div', { id: 'gotview' },
    h('div', { class: 'rays' }), emo,
    h('div', { class: 'gotname' }, h('div', { class: 'small' }, 'You got...'), h('b', {}, it.n + '!'), h('div', {}, it.d)));
  const go = () => {
    ok.disabled = true;
    const dest = id === 'wallet' ? $('wallet') : id === 'trans' ? $('transBtn') : $('bagBtn');
    const a = emo.getBoundingClientRect(), b = dest.getBoundingClientRect();
    emo.style.transition = 'transform .7s cubic-bezier(.5,-0.3,.6,1), opacity .7s';
    emo.style.transform = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(.2) rotate(-200deg)`;
    ov.classList.add('leaving');
    setTimeout(() => { ov.remove(); rustle(); dest.classList.remove('shake'); void dest.offsetWidth; dest.classList.add('shake'); then(); }, 720);
  };
  const ok = h('button', { class: 'go big', onclick: go }, 'Put it in the bag ▸');
  if (id === 'wallet' || id === 'trans') ok.textContent = 'Keep it ▸';
  if (id === 'trans') { emo.innerHTML = TRANS_ART; emo.classList.add('gotart'); }
  ov.append(ok);
  document.body.append(ov);
  // the talk box stays quiet underneath
  const t = $('talk'); t.innerHTML = '';
  setTimeout(() => ok.focus({ preventScroll: true }), 50);
}
