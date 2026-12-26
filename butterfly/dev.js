/* Parent mode and developer controls.
   Parent mode works on Zoe's real game: cash out, add coins, start again, recordings.
   On a PC: type the password anywhere on the page. On a tablet: Grown-ups → password box.
   It stays on until it is turned off or the tab is closed.
   Parent mode → 🛠 Developer is for testing. It plays on a copy of the save (see KEY in game.js), so coins, progress and
   the practice log in the real game stay as they were. Closing the tab ends it too. */
const DEV = {
  parent: !!sessionStorage.getItem('butterfly-parent'),
  parentOn() { DEV.parent = true; sessionStorage.setItem('butterfly-parent', '1'); DEV.bar(); if (typeof closeBag === 'function') closeBag(); grownPanel(); },
  parentOff() { DEV.parent = false; sessionStorage.removeItem('butterfly-parent'); if (DEV.on) return DEV.stop(); DEV.bar(); closePanel(); },
  // The little buttons at the top right, only while a mode is on.
  bar() {
    if ($('devbar')) $('devbar').remove();
    if (!DEV.on && !DEV.parent) return;
    document.body.append(h('div', { id: 'devbar', class: 'noruby' }, ...(DEV.on
      ? [h('button', { onclick: () => DEV.open() }, '🛠 TEST'), h('button', { onclick: () => DEV.skip() }, 'Skip scene ⏭')]
      : [h('button', { onclick: grownPanel }, '👨 Parent'), h('button', { 'aria-label': 'Turn parent mode off', onclick: DEV.parentOff }, '✕')])));
  },
  on: !GUEST && !!sessionStorage.getItem('butterfly-dev'),
  start() {
    if (GUEST) return toast('This is a link to one chapter. Open the game without the # part first.');
    save();
    localStorage.setItem(KEY + '-test', JSON.stringify(S));
    sessionStorage.setItem('butterfly-dev', 'open');
    location.reload();
  },
  stop() {
    sessionStorage.removeItem('butterfly-dev'); sessionStorage.removeItem('butterfly-dev-fast');
    localStorage.removeItem(KEY);   // KEY is the test copy here
    save = () => {};                // nothing writes it back while the page reloads
    location.reload();
  },
  open() { if (!DEV.on) return DEV.start(); if (typeof closeBag === 'function') closeBag(); DEV.panel(); },

  // Which scene do "go back" scenes return to? The list of leads that reaches this one.
  hubOf(ep, id) {
    const sc = ep.scenes, hubs = Object.keys(sc).filter(k => sc[k].leads);
    const reaches = hub => {
      const seen = new Set(), todo = sc[hub].leads.list.map(x => x.go);
      while (todo.length) {
        const k = todo.pop(); if (!k || seen.has(k) || !sc[k]) continue; seen.add(k);
        const s = sc[k]; if (s.leads) continue;
        todo.push(s.go, s.then, s.win, s.lose, ...(s.choose || []).map(o => o.go));
      }
      return seen.has(id);
    };
    return hubs.find(reaches) || hubs[0];
  },
  jump(epId, id) {
    const eps = window.EPISODES, at = eps.findIndex(e => e.id === epId);
    eps.forEach((e, i) => { epState(e.id).done = i < at ? 1 : 0; });
    catchUpItems();
    S.story.cur = { ep: epId, scene: id, line: 0, flags: {}, count: {}, leads: {}, hub: DEV.hubOf(eps[at], id) };
    closePanel(); startEpisode(epId, false);
  },
  // Finish this scene (its lines, things to pick up, and its task) and go to the next.
  skip() {
    if (S.mode !== 'story' || !cur || !S.story.cur) return toast('Not in the story. Pick a scene first.');
    const sc = sceneOf(cur.scene), lines = sc.lines || [];
    for (; cur.line < lines.length; cur.line++) {
      let l = lines[cur.line]; if (typeof l === 'function') l = l(G);
      if (l && l.flag) G.flag(l.flag);
      if (l && l.give) S.items[l.give] = S.items[l.give] || today();
    }
    save(); closePanel();
    if (sc.task) return playScene(sc.win || sc.then);
    afterScene(sc);
  },

  panel() {
    openPanel('🛠 Developer', p => {
      const fast = !!window.__fast;
      const btn = (t, f) => h('button', { onclick: f }, t);
      p.append(h('p', {}, 'You are playing on a test copy. Zoe\'s coins and progress are safe.'),
        h('div', { class: 'btns' },
          h('button', { class: 'go', onclick: DEV.stop }, 'Back to Zoe\'s game'),
          btn('+100 🪙', () => { S.coins += 100; save(); paintTop(); }),
          btn('0 🪙', () => { S.coins = 0; save(); paintTop(); }),
          btn('Fill the bag', () => { Object.keys(ITEMS).forEach(k => { S.items[k] = S.items[k] || today(); }); save(); paintTop(); toast('Everything is in the bag'); }),
          btn(fast ? '⏩ No waiting: ON' : '⏩ No waiting: off', () => { window.__fast = !fast; sessionStorage[fast ? 'removeItem' : 'setItem']('butterfly-dev-fast', '1'); DEV.panel(); }),
          btn('🔊 Sound check', () => window.open('sounds.html', '_blank')),
          btn('Grown-ups page', grownPanel)),
        h('h3', {}, 'Go to a scene'));
      window.EPISODES.forEach((ep, i) => {
        const here = S.story.cur && S.story.cur.ep === ep.id;
        const d = h('details', { class: 'devep' }, h('summary', {}, (ep.short ? '⭐ ' : (i + 1) + '. ') + ep.title + (here ? '  ← here' : '')),
          h('div', { class: 'devscenes' }, ...Object.entries(ep.scenes).map(([id, sc]) =>
            h('button', { class: here && S.story.cur.scene === id ? 'here' : '', onclick: () => DEV.jump(ep.id, id) },
              h('b', {}, id), h('span', { class: 'small' }, [((BG[sc.bg] || {}).where || ''), sc.task && 'task: ' + sc.task.kind, sc.leads && 'leads', sc.travel && 'flight', sc.end && 'end'].filter(Boolean).join(' · '))))));
        d.open = !!here; p.append(d);
      });
    });
    $('panelBody').classList.add('noruby');
  }
};

// Typed anywhere on a PC, with its capital letter (so ㄅㄆㄇ typing can't set it off). Only the hash is known here, so try every ending of what was typed.
{
  let typed = '', last = 0;
  addEventListener('keydown', e => {
    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (Date.now() - last > 3000) typed = '';
    last = Date.now(); typed = (typed + e.key).slice(-30);
    for (let n = 3; n <= typed.length; n++) if (/^[A-Z]/.test(typed.slice(-n)) && hash('butterfly-salt:' + typed.slice(-n).toLowerCase()) === CFG.pwHash) { typed = ''; e.preventDefault(); return DEV.parentOn(); }
  });
}
if (DEV.on && sessionStorage.getItem('butterfly-dev-fast')) window.__fast = true;
DEV.bar();
