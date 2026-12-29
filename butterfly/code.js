/* Secret codes: words written in the wrong letters. 外公 writes English in ㄅㄆㄇ. Grandad writes Chinese in English letters.
   She says it out loud, hears the word in it, and puts the real word under it.
   { kind: 'code', title, from: 'agong', to: 'zh' (the answers are Chinese), skill, intro,
     words: [['ㄇㄤ ㄍㄡ', 'mango'], ...], decoys: ['monkey'], say: 'the whole thing, as you would write it' }
   Only use sounds that both have. No 'th', no 'v', no 't' at the end. Chinese in English letters: spell it so that it sounds right read as English (něe hǒw), with the tone marks from ㄅㄆㄇ on it. It is not Pinyin: she has not learned that yet.
   Tap a card in ㄅㄆㄇ: it says its sounds one by one, for nothing. She puts them together. */
TASKS.code = (t, reward, done) => {
  openPanel(t.title || '🕵️ Crack the code', p => {
    const zhs = t.to === 'zh', put = t.words.map(() => null), locked = t.words.map(() => false); let at = 0, tries = 0, run = 0;
    const fb = h('div', { class: 'fb' }), msg = h('div', { class: 'codemsg' }), bank = h('div', { class: 'bank codebank' });
    const word = w => zhs ? h('span', { class: 'cjk', html: rubyHTML(w) }) : w;
    const sound = async (card, code) => {
      const me = ++run, bits = [...card.querySelectorAll('i')]; stopSound();
      for (const b of bits) { if (me !== run || !card.isConnected) break; b.classList.add('on'); const len = await playSym(b.textContent); await new Promise(r => setTimeout(r, window.__fast ? 0 : 1000 * (len || .4) + 60)); b.classList.remove('on'); }
      bits.forEach(b => b.classList.remove('on'));
    };
    const next = () => { const n = put.findIndex(x => x === null); if (n >= 0) at = n; };
    const tiles = shuffle(t.words.map(w => w[1]).concat(t.decoys || [])).map(w => h('button', { class: 'tile', 'data-w': w, onclick: () => { if (put[at] !== null) next(); if (put[at] !== null) return; put[at] = w; next(); paint(); } }, word(w)));
    const paint = () => {
      slots.forEach((s, i) => { s.replaceChildren(put[i] === null ? '' : word(put[i])); s.className = 'codeslot noruby' + (locked[i] ? ' ok' : put[i] !== null ? ' full' : i === at ? ' at' : ''); });
      tiles.forEach(b => { b.disabled = put.filter(x => x === b.dataset.w).length >= tiles.filter(x => x.dataset.w === b.dataset.w).length; });
      check.disabled = put.includes(null);
    };
    const slots = t.words.map((w, i) => h('button', { class: 'codeslot', 'aria-label': 'space ' + (i + 1), onclick: () => { if (locked[i]) return; put[i] = null; at = i; paint(); } }));
    t.words.forEach(([code], i) => {
      const card = zhs ? h('span', { class: 'codecard' }, code)
        : h('button', { class: 'codecard zyc noruby', onclick: e => { sound(e.currentTarget, code); if (!locked[i] && put[i] === null) { at = i; paint(); } } }, ...code.split(' ').map(s => h('span', {}, ...[...s].map(c => h('i', {}, c)))));
      msg.append(h('div', { class: 'codeword' }, card, slots[i]));
    });
    const check = h('button', { class: 'go', onclick: () => {
      tries++; run++; const bad = [];
      put.forEach((w, i) => { if (w === t.words[i][1]) locked[i] = true; else { bad.push(i); put[i] = null; } });
      if (!bad.length) {
        track(t.skill || (zhs ? 'zy:read' : 'en:read'), tries === 1, t.say); paint(); bank.remove(); check.remove();
        fb.replaceChildren(h('b', {}, 'You cracked it! '), h('span', { class: zhs ? 'cjk' : '', html: zhs ? rubyHTML(t.say) : '“' + esc(t.say) + '”' }), plusCoins(reward(true, tries === 1 ? (t.coins || 8) : 4, 'Cracked: ' + t.say)));
        return contBtn(p, done, true);
      }
      next(); paint();
      fb.textContent = bad.length === put.length ? 'Hmm. Say it out loud. What does it sound like?' : 'You got ' + (put.length - bad.length) + '! Say the other ones out loud.';
      if (!zhs) fb.textContent += ' Tap the ㄅㄆㄇ to hear it.';
      if (tries > 1) tiles.forEach(b => b.classList.toggle('hint', !b.disabled && b.dataset.w === t.words[at][1]));
    } }, 'Check');
    if (t.intro) p.append(h('div', { class: 'q' }, t.intro));
    p.append(h('div', { class: 'codebubble' }, t.from ? h('span', { class: 'codewho noruby' }, faceOf(t.from)) : '', msg), bank, h('div', { class: 'btns' }, check), fb);
    bank.append(...tiles); paint(); if (!zhs) loadZyAudio();
  });
};
