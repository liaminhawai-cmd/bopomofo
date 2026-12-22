/* Her own voice in the story.
   She records four lines (two English, two Chinese) and things in the story play them back later.
     { record: 'alarm', who: 'cocoa', ask: '...' }                       a step in a scene's lines: she records it
     ['alarm', 'Stop! Put the chocs back!', { play: 'alarm' }]           a line: her recording plays (twice: true = two times)
   Nothing listens to how she read it and nothing is marked. She can do it again until she likes it, or say not now.
   Recordings are only kept in this browser (IndexedDB). They are never sent anywhere and are not in "Copy save".
   With no recording the line is just a line to read, so the story works either way. */
const MY_LINES = {
  alarm:  { e: '🚨', at: 'Captain Cocoa\'s shop alarm', t: 'Stop! Put the chocs back!' },
  ringer: { e: '📱', at: 'The phone from 外婆', zh: '外婆來了！', en: '外婆 is here!' },
  button: { e: '🔘', at: 'The button on Captain Cocoa\'s cape', zh: '不要吃我！', en: 'Do not eat me!' },
  plane:  { e: '📢', at: 'The airport speaker', t: 'This is your plane. Hold on to your hat!' }
};
Object.assign(CAST, {
  alarm:  { n: 'The shop alarm', e: '🚨', c: '#ffd9d4' },
  ringer: { n: 'The phone', e: '📱', c: '#e3def5' },
  button: { n: 'The cape button', e: '🔘', c: '#ffe9b8' }
});
// The test copy keeps its own recordings, so testing can't replace hers.
const myKey = id => 'me' + (DEV.on ? '-test' : '') + ':' + id;
const myDB = {
  get: id => DB.get(myKey(id)).catch(() => null),
  put: (id, b) => DB.put(myKey(id), b),
  async del(id) { const d = await DB.open(); return new Promise(res => { const t = d.transaction('clips', 'readwrite'); t.objectStore('clips').delete(myKey(id)); t.oncomplete = res; }); }
};
let myAudio = null;
function myStop() { if (myAudio) { myAudio.onended = null; myAudio.pause(); URL.revokeObjectURL(myAudio.src); myAudio = null; } }
function myPlay(blob, times, onEnd) {
  myStop(); if (clipNow) clipNow.pause(); if (window.speechSynthesis) speechSynthesis.cancel();
  const a = myAudio = new Audio(URL.createObjectURL(blob)); let n = times || 1;
  const over = () => { if (myAudio === a) myStop(); if (onEnd) onEnd(); };
  a.onended = () => { if (--n > 0) { a.currentTime = 0; a.play().catch(over); } else over(); };
  a.play().catch(over);
}
/* Cut the quiet off both ends and make a small voice louder. null = there was nothing to hear. */
async function tidyVoice(blob) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  let buf; try { buf = await ctx.decodeAudioData(await blob.arrayBuffer()); } catch (e) { return blob; } finally { ctx.close && ctx.close(); }
  const d = buf.getChannelData(0), sr = buf.sampleRate, win = Math.round(sr * .02), rms = [];
  for (let i = 0; i + win <= d.length; i += win) { let s = 0; for (let j = i; j < i + win; j++) s += d[j] * d[j]; rms.push(Math.sqrt(s / win)); }
  const top = Math.max(0, ...rms); if (top < .008) return null;
  const loud = rms.map(r => r > top * .08), a = Math.max(0, (loud.indexOf(true) - 6) * win), b = Math.min(d.length, (loud.lastIndexOf(true) + 12) * win);
  if (b - a < sr * .25) return null;
  let peak = 0; for (let i = a; i < b; i++) peak = Math.max(peak, Math.abs(d[i]));
  const g = Math.min(8, .9 / peak); for (let i = a; i < b; i++) d[i] *= g;
  return wavBlob(d, sr, a, b);
}

const MIC_ART = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="17" y="5" width="14" height="24" rx="7" fill="#fff"/><path d="M11 22 q0 14 13 14 q13 0 13 -14 M24 36 v7 M16 43 h16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>';
/* The recorder: one big button, then hear it, do it again or keep it. keep(blob) once she likes it; later() for not now. */
function recorder(id, keep, later) {
  const box = h('div', { class: 'myrec noruby' }), msg = h('div', { class: 'small myrecmsg' });
  let clip = null, off = null;
  const show = (say, ...kids) => { box.innerHTML = ''; box.append(h('div', { class: 'myrecrow' }, ...kids)); msg.textContent = say; };
  const not = t => later ? h('button', { class: 'mini', onclick: () => { myStop(); later(); } }, t) : null;
  const mic = (cls, f, label) => h('button', { class: 'micbtn ' + cls, onclick: f, 'aria-label': label, html: MIC_ART });
  const idle = say => show(say || 'Tap, then read it out loud.', mic('', start, 'Record'), not('Not now ▸'));
  const hear = () => { const b = box.querySelector('.hearme'); if (b) b.classList.add('on'); myPlay(clip, 1, () => { if (b) b.classList.remove('on'); }); };
  const have = say => show(say || 'That is you! Do you like it?', h('button', { class: 'hearme', onclick: hear }, '🔊 Hear it'), h('button', { onclick: () => { myStop(); start(); } }, '🎤 Do it again'),
    h('button', { class: 'go', onclick: () => { myStop(); keep(clip); } }, 'Keep it ▸'));
  async function start() {
    myStop(); if (clipNow) clipNow.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); 
    const noMic = say => show(say, h('button', { onclick: start }, '🎤 Try again'), not('Keep going ▸'));
    if (!navigator.mediaDevices || !window.MediaRecorder) return noMic('The microphone does not work here.');
    show('Say yes to the microphone.', h('span', { class: 'micbtn wait', html: MIC_ART }));
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return noMic('The microphone is off. Ask a grown-up to turn it on.'); }
    const end = () => stream.getTracks().forEach(t => t.stop());
    if (!box.isConnected) return end();
    let mr; const chunks = [];
    try { mr = new MediaRecorder(stream); } catch (e) { end(); return noMic('The microphone does not work here.'); }
    const btn = mic('on', () => { if (Date.now() - t0 > 500) stop(); }, 'Stop'), t0 = Date.now();
    show('Read it now! Tap when you are done.', btn);
    // The ring grows with her voice, so she can see it can hear her.
    let ctx = null, raf = 0;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); const an = ctx.createAnalyser(), data = new Uint8Array(512); an.fftSize = 512; ctx.createMediaStreamSource(stream).connect(an);
      const look = () => { an.getByteTimeDomainData(data); let m = 0; data.forEach(v => { m = Math.max(m, Math.abs(v - 128)); }); btn.style.setProperty('--loud', Math.min(1, m / 60).toFixed(2)); raf = requestAnimationFrame(look); }; look();
    } catch (e) {}
    const watch = setInterval(() => { if (!box.isConnected || document.hidden || Date.now() - t0 > 9000) stop(); }, 200);
    const stop = () => { if (mr.state !== 'inactive') mr.stop(); };
    off = stop;
    mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    mr.onstop = async () => {
      clearInterval(watch); cancelAnimationFrame(raf); if (ctx) ctx.close(); end(); off = null;
      const c = chunks.length ? await tidyVoice(new Blob(chunks, { type: mr.mimeType })) : null;
      if (!c) return clip ? have('I did not hear you. Here is the one from before.') : idle('I did not hear you. Come close and try again.');
      clip = c; have(); if (box.isConnected) hear();
    };
    mr.start();
  }
  idle();
  myDB.get(id).then(b => { if (b && !clip && !off && box.querySelector('.micbtn:not(.on):not(.wait)')) { clip = b; have('This is you from before. Keep it, or do it again.'); } });
  return h('div', { class: 'myrecbox' }, box, msg);
}

// In the story.
function recordStep(l, then) {
  const m = MY_LINES[l.record], isZh = !!m.zh, text = m.zh || m.t, t = $('talk'); t.innerHTML = '';
  document.querySelectorAll('.av').forEach(a => a.classList.toggle('talking', a.dataset.id === l.who));
  const line = h('div', { class: 'line myline' + (isZh ? ' zhbig cjk' : '') }, h('span', {}, text)), paid = S.story.heard = S.story.heard || {}, key = 'me:' + l.record;
  const pen = penButton(() => line.firstChild, text, isZh, 1, 'Line read aloud', () => paid[key], () => { paid[key] = 1; }); pen.classList.add('mini');
  const face = faceOf(l.who || 'bf'); wear(face, stageAt(sceneOf(cur.scene)).look[l.who]);
  t.append(face, h('div', { class: 'words' }, h('div', { class: 'myask' }, fillNames(l.ask)), h('div', { class: 'mycard' }, line, h('div', { class: 'linebtns' }, pen, isZh ? h('span', { class: 'small' }, m.en) : null)),
    recorder(l.record, async blob => { await myDB.put(l.record, blob); S.myVoice = S.myVoice || {}; if (!S.myVoice[l.record]) earn(5, 'Recorded her voice: ' + text); S.myVoice[l.record] = today(); save(); then(); }, then)));
  placeTail(l.who);
}
// A line that plays her recording. Hearing herself again is always free.
async function playMine(id, twice, who, next, body, speakBtn) {
  const b = await myDB.get(id); if (!b || !body.isConnected) return;
  const go = () => { const av = document.querySelector('.av[data-id="' + who + '"]'); document.querySelectorAll('#talk .face').forEach(f => f.classList.add('loud')); myPlay(b, twice ? 2 : 1, () => document.querySelectorAll('#talk .face').forEach(f => f.classList.remove('loud'))); };
  const again = h('button', { class: 'mini mineagain', onclick: go }, '🔊 That is YOU! Hear it again');
  if (speakBtn && speakBtn.isConnected) speakBtn.replaceWith(again); else body.append(again);
  go();
}

// In Grown-ups: listen, record again or delete.
function myVoiceBox() {
  const box = h('div', { class: 'rec' }, h('h3', {}, 'Her voice'), h('p', { class: 'small' }, 'She records these in the story and hears them again later. They stay in this browser on this device.'));
  Object.entries(MY_LINES).forEach(([id, m]) => {
    const st = h('span', { class: 'small' }, ''), spot = h('div', {}), text = m.zh ? m.zh + ' (' + m.en + ')' : m.t;
    const paint = () => myDB.get(id).then(b => { st.textContent = b ? '✓ recorded' : 'not yet'; play.disabled = del.disabled = !b; });
    const play = h('button', { onclick: async () => { const b = await myDB.get(id); if (b) myPlay(b); } }, '▶');
    const del = h('button', { onclick: async () => { if (!confirm('Delete this recording? It can\'t be brought back.')) return; myStop(); await myDB.del(id); if (S.myVoice) delete S.myVoice[id]; save(); paint(); } }, '🗑 Delete');
    const rec = h('button', { onclick: () => { spot.innerHTML = ''; spot.append(recorder(id, async b => { await myDB.put(id, b); (S.myVoice = S.myVoice || {})[id] = today(); save(); spot.innerHTML = ''; paint(); }, () => { spot.innerHTML = ''; })); } }, '🎤 Record');
    box.append(h('div', { class: 'recrow noruby' }, h('span', {}, m.e + ' ' + m.at + ': ' + text), rec, play, del, st), spot); paint();
  });
  return box;
}
