/* Fix the tone: somebody says a word with the wrong tone, and it is another word (水餃 / 睡覺).
   She hears each part, picks its tone, and he tries again. A wrong tone costs nothing: people just hear the wrong thing.
   { kind: 'tone', title, who: 'grandad', want: '水餃', en: 'dumplings', e: '🥟', said: '睡覺', saidEn: 'sleep', saidE: '😴',
     zy: ['ㄕㄨㄟˇ', 'ㄐㄧㄠˇ'], was: ['ㄕㄨㄟˋ', 'ㄐㄧㄠˋ'], still: 'what happens if he says it the old way', huh: 'what happens if it is no word at all' }
   zy = how it should be, was = how he said it. Only the parts that differ are hers to fix. Only real pairs: the same letters, another tone. */
const TONE_LINES = { 'ˉ': 'M6 12 H54', 'ˊ': 'M6 34 L54 8', 'ˇ': 'M6 14 L26 36 L54 8', 'ˋ': 'M6 8 L54 36' };
TASKS.tone = (t, reward, done) => {
  openPanel(t.title, p => {
    const cut = z => { const m = /[ˊˇˋ˙]/.exec(z); return [z.replace(/[ˊˇˋ˙]/g, ''), m ? m[0] : 'ˉ']; };
    const want = t.zy.map(cut), was = t.was.map(cut), mine = want.map((w, i) => w[1] !== was[i][1]), put = want.map((w, i) => mine[i] ? null : w[1]), locked = mine.map(m => !m);
    let at = mine.indexOf(true), tries = 0, job = 0;
    const fb = h('div', { class: 'fb' }), wait = ms => new Promise(r => setTimeout(r, window.__fast ? 0 : ms));
    const line = k => `<svg viewBox="0 0 60 44" aria-hidden="true"><path d="${TONE_LINES[k]}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    // One part at a time: said fast, two ˇ in a row change, and she would hear the wrong tone.
    const slow = async word => { const me = ++job; stopSound(); for (const c of word) { if (me !== job || !p.isConnected) return; zh(c); await wait(950); } };
    const row = (word, e, en, who, cls) => h('div', { class: 'tonerow ' + cls }, h('button', { class: 'mini', 'aria-label': 'Listen', onclick: () => slow(word) }, '🔊'), h('span', { class: 'tonewho' }, who), h('span', { class: 'tonepic noruby' }, e), h('span', {}, en));
    const slots = want.map((w, i) => h('button', { class: 'toneslot noruby', 'aria-label': 'tone ' + (i + 1), onclick: () => { if (locked[i]) return; put[i] = null; at = i; paint(); } }));
    const tiles = [...t.want].map((c, i) => h('div', { class: 'tonetile' }, h('button', { class: 'tonechar cjk noruby', 'aria-label': 'Listen', onclick: () => { slow(c); if (!locked[i] && put[i] === null) { at = i; paint(); } } }, c), h('span', { class: 'tonezy cjk noruby' }, ...[...want[i][0]].map(s => h('i', {}, s))), slots[i]));
    const keys = Object.keys(TONE_LINES).map(k => h('button', { class: 'tonekey noruby', 'data-k': k, 'aria-label': 'tone ' + k, html: line(k), onclick: () => {
      if (at < 0) return; job++; put[at] = k; playTone(lastVowel([...want[at][0]]), k); const n = put.indexOf(null); if (n >= 0) at = n; paint();
    } }));
    const paint = () => { slots.forEach((s, i) => { s.innerHTML = put[i] ? line(put[i]) : ''; s.className = 'toneslot noruby' + (locked[i] ? ' ok' : i === at ? ' at' : put[i] ? ' full' : ''); }); go.disabled = put.includes(null); };
    const go = h('button', { class: 'go', onclick: async () => {
      tries++; const bad = put.map((k, i) => k === want[i][1] ? -1 : i).filter(i => i >= 0);
      if (!bad.length) {
        mine.forEach((m, i) => { locked[i] = true; }); paint(); pad.remove(); go.remove(); job++; stopSound(); zh(t.want); track('tone:fix', tries === 1, t.want);
        fb.replaceChildren(h('b', {}, 'That is it! '), CAST[t.who].n + ' says ', h('span', { class: 'cjk', html: rubyHTML(t.want) }), '.' + plusCoins(reward(true, tries === 1 ? (t.coins || 8) : 4, 'Fixed the tone: ' + t.want)));
        return contBtn(p, done, true);
      }
      const same = put.every((k, i) => k === was[i][1]), fast = bad.length === 1 && put[bad[0]] === 'ˊ' && want[bad[0]][1] === 'ˇ' && want[bad[0] + 1] && want[bad[0] + 1][1] === 'ˇ';
      put.forEach((k, i) => { if (k === want[i][1]) locked[i] = true; }); if (same) slow(t.said);
      fb.replaceChildren(fast ? 'Good ears! It does go up when you say it fast. Say it slowly. Now what is it?' : (same ? t.still : t.huh) + ' Tap the word to hear it slowly.');
      bad.forEach(i => { put[i] = null; }); at = bad[0]; paint(); if (tries > 2) keys.forEach(b => b.classList.toggle('hint', b.dataset.k === want[at][1]));
    } }, 'Try it, ' + CAST[t.who].n + '!');
    const pad = h('div', { class: 'tonepad' }, ...keys);
    p.append(row(t.said, t.saidE, t.saidEn, 'He said:', 'said'), row(t.want, t.e, t.en, 'He wants to say:', 'want'), h('div', { class: 'toneword' }, ...tiles), pad, h('div', { class: 'btns' }, go), fb);
    paint(); loadZyAudio();
  });
};
