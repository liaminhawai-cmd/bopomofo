/* Hearing the words instead of seeing them.
   In a scene's lines:  { catch: 'Ask the dogs!', who: 'cocoa', ask: 'He is in the bag. What did he say?',
                          not: [['Pack the socks!', 'Socks? No! Not socks!'], ...] }
     The line is said, not shown. She finds the words she heard. The wrong ones sound a bit the same, and he answers them.
   In a build task:     hear: 'bf'  = that character says the sentence and she writes it down (see story.js). */
function catchStep(l, then) {
  const isZh = HAN.test(l.catch), t = $('talk'), c = CAST[l.who]; let tries = 0;
  const said = () => { talker = l.who; return (isZh ? zh : en)(l.catch); };
  document.querySelectorAll('.av').forEach(a => a.classList.toggle('talking', a.dataset.id === l.who)); talker = l.who;
  const bub = h('div', { class: 'line heardline' }, h('button', { class: 'go hearbtn', onclick: said }, '🔊 Hear it again')), msg = h('div', { class: 'line hearmsg' }, l.ask);
  const row = h('div', { class: 'btns choices' });
  shuffle([[l.catch], ...l.not]).forEach(([w, back]) => {
    const b = h('button', { class: 'choice' + (isZh ? ' cjk' : ''), 'data-ok': back ? null : '1' }, w);
    b.onclick = () => {
      if (row.classList.contains('locked')) return;
      if (!back) {
        track('en:hear', tries === 0, l.catch); if (!oldNews()) earn(tries ? 1 : 3, 'Heard: ' + l.catch);
        row.classList.add('locked'); row.querySelectorAll('button').forEach(x => { x.disabled = true; if (x !== b) x.remove(); }); b.classList.add('caught');
        msg.textContent = l.yes || 'Yes! That is it.'; return setTimeout(then, window.__fast ? 0 : 1600);
      }
      tries++; b.remove(); msg.textContent = back; row.classList.add('locked'); row.querySelectorAll('button').forEach(x => x.disabled = true);
      setTimeout(() => { if (!row.isConnected) return; said(); }, window.__fast ? 0 : 2200);
      setTimeout(() => { row.classList.remove('locked'); row.querySelectorAll('button').forEach(x => x.disabled = false); }, window.__fast ? 0 : 3600);
    };
    row.append(b);
  });
  t.innerHTML = ''; const face = faceOf(l.who); wear(face, stageAt(sceneOf(cur.scene)).look[l.who]);
  t.append(face, h('div', { class: 'words' }, h('div', { class: 'who' }, c.n), bub, msg), row); placeTail(l.who);
  setTimeout(() => { if (row.isConnected) said(); }, window.__fast ? 0 : 500);
}
