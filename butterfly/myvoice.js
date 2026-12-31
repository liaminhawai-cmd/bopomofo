/* Her own voice in the story. Two kinds: things in the story (MY_LINES), and what Butterfly says a lot (SAYINGS, further down).
   She records four lines (two English, two Chinese) and things in the story play them back later.
     { record: 'alarm', who: 'cocoa', ask: '...' }                       a step in a scene's lines: she records it
     ['alarm', 'Stop! Put the chocs back!', { play: 'alarm' }]           a line: her recording plays (twice: true = two times)
   Nothing listens to how she read it and nothing is marked. She can do it again until she likes it.
   There is no "not now": these lines are for her to say. If the microphone does not work, see skipPassword.
   Recordings are only kept in this browser (IndexedDB). They are never sent anywhere and are not in "Copy save".
   With no recording the line is just a line to read, so the story works either way. */
const MY_LINES = {
  alarm:  { e: '🚨', at: 'Captain Cocoa\'s shop alarm', t: 'Stop! Put the chocs back!' },
  ringer: { e: '📱', at: 'The phone from 外婆', zh: '外婆來了！', en: '外婆 is here!' },
  button: { e: '🔘', at: 'The button on Captain Cocoa\'s cape', zh: '不要吃我！', en: 'Do not eat me!' },
  // Three bits of Spanish (chapter 12). lang: 'es' = the machine says it in Spanish when she wants to hear how it goes.
  si:        { e: '🇪🇸', at: 'Bermeo', lang: 'es', t: '¡Sí!', en: 'Yes!' },
  gracias:   { e: '🇪🇸', at: 'Bermeo', lang: 'es', t: '¡Gracias!', en: 'Thank you!' },
  nogracias: { e: '🇪🇸', at: 'Bermeo', lang: 'es', t: 'No, gracias.', en: 'No, thank you.' },
  postcard: { e: '✉️', at: 'The postcard to Captain Cocoa', t: 'I am in Taiwan with 外婆. Do not melt!' },
  plane:  { e: '📢', at: 'The airport speaker', t: 'This is your plane. Hold on to your hat!' }
};
/* Things Butterfly says a lot. TO ADD ONE, ADD A LINE HERE. Nothing else is needed:
   the first time Butterfly is about to say it, on whatever way she went through the story, Zoe says it instead (askSaying). After that, every line of
   Butterfly's that has it at the start of a sentence uses her voice. alone: true = only when it is all there is up to the next stop (a name).
   The same goes for a line of Butterfly's that is the same as one of MY_LINES: nothing is read in her head first and recorded later.
   A { record } step that she has already recorded somewhere else does not ask again: Butterfly just says it, in her voice (hadIt).
   She can add her own too (in the bag: Butterfly's voice). What she says when she is tapped: TAPS. */
const SAYINGS = {
  huh:     { zh: '聽不懂！', en: 'I do not understand!' },   // asked for before the first line in Taiwanese (story.js)
  nospanish: { t: 'I don\'t know how to speak Spanish!', ask: 'I do not know any Spanish! Will you say it for me?' },   // asked for when she picks it (story.js)
  thanks:  { t: 'Thank you!' },
  go:      { t: 'Let\'s go!' },
  stop:    { t: 'Stop!' },
  ohno:    { t: 'Oh no!' },
  hmm:     { t: 'Hmm...' },
  wait:    { t: 'Wait!' },
  quick:   { t: 'Quick!' },
  fix:     { t: 'I can fix it.' },
  pocket:  { t: 'Can I earn some pocket money?' },
  grandad: { t: 'Grandad!', alone: true },
  waipo:   { zh: '外婆！', en: 'Waipo! (Grandma!)', alone: true },
  waigong: { zh: '外公！', en: 'Waigong! (Grandpa!)', alone: true },
  xiexie:  { zh: '謝謝！', en: 'Thank you!' },
  nihao:   { zh: '你好！', en: 'Hello!' }
};
const SAY_ASK = ['My voice is worn out. I talk a lot! Can I use yours for this bit?', 'I say this one all the time. Will you say it for me?', 'My voice is having a nap. You do this one!', 'How do I say this? Show me!'];
const HAN = /[\u3400-\u9fff]/, bareSay = s => s.toLowerCase().replace(/[^a-z0-9'\u3400-\u9fff]+/g, ' ').trim();
const mySayings = () => Object.assign({}, SAYINGS, ...Object.entries(S.sayings || {}).map(([k, t]) => ({ [k]: HAN.test(t) ? { zh: t, en: '', own: 1 } : { t, own: 1 } })));
const myLine = id => MY_LINES[id] || TAPS[id] || mySayings()[id];
// Which saying is in this line? At the start, or straight after . ! ? or a comma. whole = the line is only that.
function sayingIn(what) {
  const text = typeof what === 'string' ? what : what && what.zh; if (!text) return null;
  const bits = text.split(/[.!?,;:。！？，…]+/).map(bareSay).filter(Boolean); let best = null;
  Object.entries(mySayings()).forEach(([id, m]) => {
    const say = bareSay(m.zh || m.t); if (!say) return;
    const at = bits.findIndex(b => b === say || !m.alone && (HAN.test(say) ? b.startsWith(say) : b.startsWith(say + ' ')));
    if (at >= 0 && (!best || at < best.at || (at === best.at && say.length > best.len))) best = { id, at, len: say.length, whole: bits.length === 1 && bits[0] === say };
  });
  return best;
}
// Is this whole line one of the lines she records for something else in the story (MY_LINES)? → its id
const lineIn = what => { const text = typeof what === 'string' ? what : what && what.zh, say = text && bareSay(text); return say ? Object.keys(MY_LINES).find(k => bareSay(MY_LINES[k].zh || MY_LINES[k].t) === say) || null : null; };
/* Butterfly is about to say something she has no voice for yet: Zoe says it now. It goes by what she has recorded, not by where she is.
   Not in the journal, not for the rest of the day once the microphone has failed (the grown-up has been here once), and never a third one in a row. */
const REC = { row: 0, lines: 9 };   // how many in a row, and how many lines since the last one
const micOut = () => S.micOff === today();
const mayAsk = id => !S.book && !micOut() && !(S.myVoice || {})[id];
function askSaying(l) {
  if (!Array.isArray(l) || l[0] !== 'bf' || (l[2] && l[2].play)) return null;
  const what = fillNames(l[1]), id = lineIn(what) || (sayingIn(what) || {}).id;
  return id && mayAsk(id) && !(REC.row > 1 && REC.lines < 2) ? askFor(id) : null;
}
const askFor = id => ({ record: id, who: 'bf', ask: myLine(id).ask || SAY_ASK[Object.keys(S.myVoice || {}).filter(k => SAYINGS[k]).length % SAY_ASK.length] });
// A { record } step for something she has already said: Butterfly says it. null: the next line is that already.
function hadIt(l, next) {
  const m = myLine(l.record), what = m.zh ? { zh: m.zh, en: m.en } : m.t;
  return Array.isArray(next) && next[0] === 'bf' && lineIn(next[1]) === l.record ? null : ['bf', what, { play: l.record }];
}
/* Tap Butterfly and she says something back that fits what is going on: the first one here that is true. Never just any phrase.
   Zoe can record them (🎤 in the bag); until then the machine says them. */
const TAPS = {
  taptickle: { t: 'Hee hee! That tickles!', when: n => n.times > 2 },   // again and again
  tapsleep:  { t: 'Zzzzz...', when: n => /sleep/.test(n.me) },
  tapphone:  { t: 'Shh! I am on the phone.', when: n => n.call },
  tapwho:    { t: 'Eek! Who is that?', when: n => n.dark === true },
  tapwhee:   { t: 'Wheee!', when: n => n.go === 'go' || n.up || /^(sky|plane|cabinstorm)$/.test(n.bg) },
  tapshh:    { t: 'Shh! No waking up!', when: n => n.nap },
  taplaugh:  { t: 'Ha ha ha!', when: n => /laugh/.test(n.me) },
  tapeek:    { t: 'Eek!', when: n => /shocked|scared/.test(n.me) },
  taprain:   { t: 'My wings are wet!', when: n => /^(rainy|storm)$/.test(n.bg) },
  taphey:    { t: 'Hey!', when: () => true }
};
let tapped = { at: null, n: 0 };
function tapSay() {
  const sc = cur && EP && sceneOf(cur.scene); if (!sc) return 'taphey';
  const spot = EP.id + ':' + cur.scene + ':' + cur.line; tapped = tapped.at === spot ? { at: spot, n: tapped.n + 1 } : { at: spot, n: 1 };
  const s = stageAt(sc), a = castAv('bf'), n = { times: tapped.n, me: s.look.bf || '', call: s.call, dark: s.dark, go: s.go, bg: sc.bg, up: a && a.classList.contains('aloft'), nap: Object.keys(s.look).some(id => id !== 'bf' && !s.away.has(id) && /sleep/.test(s.look[id])) };
  return Object.keys(TAPS).find(k => TAPS[k].when(n));
}
async function sayTap(el) {
  const id = tapSay(), t = TAPS[id].t, was = document.querySelector('.saybub'); if (was) was.remove();
  const bub = h('div', { class: 'saybub' }, t), gone = () => setTimeout(() => bub.remove(), 700); if (el) el.append(bub); setTimeout(() => bub.remove(), 4000);
  if (el) { const r = bub.getBoundingClientRect(), q = $('stage').getBoundingClientRect(), z = q.width / $('stage').offsetWidth || 1, d = Math.max(0, q.left + 8 - r.left) || Math.min(0, q.right - 8 - r.right); if (d) bub.style.marginLeft = d / z + 'px'; }   // all of it in the picture
  const b = (S.myVoice || {})[id] && await myDB.get(id); if (b) return myPlay(b, 1, gone);
  if (!/^Zz/.test(t)) { talker = 'bf'; speak(t, 'en-AU', undefined, null, gone); }
}
/* In the bag: everything Butterfly can say so far. Hear it, do it again, or write a new one. */
ITEMS.voice = { e: '🎤', n: 'A toy microphone', d: 'Say something silly into it. Then tap Butterfly!', look: () => voicePanel() };
function voicePanel(open) {
  openPanel('🎤 The toy microphone', p => {
    const spot = h('div', { class: 'recspot' }), all = Object.entries(mySayings()).filter(([id]) => (S.myVoice || {})[id]);
    const record = id => { const m = myLine(id); spot.innerHTML = ''; spot.append(h('div', { class: 'mycard' }, h('div', { class: 'line myline' + (m.zh ? ' cjk' : '') }, m.zh || m.t)),
      recorder(id, async b => { await myDB.put(id, b); keptVoice(id); voicePanel(); }, () => { if (S.sayings && S.sayings[id] && !(S.myVoice || {})[id]) { delete S.sayings[id]; save(); } voicePanel(); })); };
    const chips = h('div', { class: 'saychips' }, ...all.map(([id, m]) => h('span', { class: 'saychip' }, h('button', { class: m.zh ? 'cjk' : '', onclick: async () => { const b = await myDB.get(id); if (b) myPlay(b); } }, '🔊 ' + (m.zh || m.t)),
      h('button', { class: 'mini', 'aria-label': 'Do it again', onclick: () => record(id) }, '🎤'),
      m.own ? h('button', { class: 'mini', 'aria-label': 'Take it out', onclick: async () => { if (!confirm('Take this one out?')) return; myStop(); await myDB.del(id); delete S.sayings[id]; delete S.myVoice[id]; save(); voicePanel(); } }, '✕') : null)));
    const inp = h('input', { class: 'type', maxlength: 40, placeholder: 'It can be silly', 'aria-label': 'Something new for Butterfly to say' }), msg = h('span', { class: 'small' });
    const add = () => {
      const t = inp.value.trim().replace(/\s+/g, ' '); if (!bareSay(t)) { msg.textContent = 'Write something first.'; return; }
      const same = Object.entries(mySayings()).find(([, m]) => bareSay(m.zh || m.t) === bareSay(t)); if (same) return record(same[0]);
      S.sayings = S.sayings || {}; if (Object.keys(S.sayings).length >= 20) { msg.textContent = 'That is a lot of words! Take one out first.'; return; }
      const id = 'own' + Date.now().toString(36); S.sayings[id] = t; save(); record(id);
    };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') add(); });
    spot.append(h('div', { class: 'q' }, 'What else should Butterfly say?'), h('div', { class: 'typerow' }, inp, h('button', { class: 'go', onclick: add }, 'Next ▸')), msg);
    // What she says when she is tapped: hers has a tick.
    const taps = h('div', { class: 'saychips taps' }, ...Object.entries(TAPS).map(([id, m]) => h('button', { class: (S.myVoice || {})[id] ? 'mine' : '', onclick: () => record(id) }, '🎤 ' + m.t)));
    p.append(chips, h('div', { class: 'small' }, 'When somebody taps me, I say:'), taps, spot);
  });
}
Object.assign(CAST, {
  alarm:  { n: 'The shop alarm', e: '🚨', c: '#ffd9d4' },
  ringer: { n: 'The phone', e: '📱', c: '#e3def5' },
  button: { n: 'The cape button', e: '🔘', c: '#ffe9b8' }
});
// The test copy (and a chapter opened from a link) keeps its own recordings, so testing can't replace hers. If it has none for a line, it plays hers.
const onCopy = () => GUEST || DEV.on, myKey = id => 'me' + (GUEST ? '-link' : DEV.on ? '-test' : '') + ':' + id;
const myDB = {
  get: async id => { try { return await DB.get(myKey(id)) || (onCopy() ? await DB.get('me:' + id) : null); } catch (e) { return null; } },
  put: (id, b) => DB.put(myKey(id), b),
  async del(id) { const d = await DB.open(); return new Promise(res => { const t = d.transaction('clips', 'readwrite'); t.objectStore('clips').delete(myKey(id)); t.oncomplete = res; }); }
};
/* What is really recorded is what counts, not the list in the save: a save can be older than the recordings (pasted in, or started again), or the
   browser can have thrown a recording away. A lost one is asked for again the next time Butterfly says it. */
async function findVoices() {
  let keys; try { const d = await DB.open(); keys = await new Promise((res, rej) => { const q = d.transaction('clips').objectStore('clips').getAllKeys(); q.onsuccess = () => res(q.result.map(String)); q.onerror = rej; }); } catch (e) { return; }
  const has = id => keys.includes(myKey(id)) || onCopy() && keys.includes('me:' + id), mine = S.myVoice = S.myVoice || {};
  Object.keys(Object.assign({}, MY_LINES, mySayings(), mine)).forEach(id => { if (!has(id)) delete mine[id]; else { mine[id] = mine[id] || today(); if (S.toRecord) delete S.toRecord[id]; } });
  if (Object.keys(mine).some(k => SAYINGS[k])) S.items.voice = S.items.voice || today();
  save(); paintTop();
}
/* Butterfly talks (speak in game.js): is this line, or the start of it, something she has recorded? → { id, rest: where the computer goes on } */
function hersIn(text, isZh) {
  const own = lineIn(isZh ? { zh: text } : text); if (own && (S.myVoice || {})[own]) return { id: own, rest: text.length };   // all of it (the postcard)
  const s = sayingIn(isZh ? { zh: text } : text); if (!s || s.at || !(S.myVoice || {})[s.id]) return null;
  const m = /^[^.!?,;:。！？，…]*[.!?,;:。！？，…\s]*/.exec(text)[0], say = myLine(s.id);
  return bareSay(m) === bareSay(say.zh || say.t) ? { id: s.id, rest: m.length } : null;
}
const myStop = () => stopVox();
function myPlay(blob, times, onEnd) {
  if (window.speechSynthesis) speechSynthesis.cancel();
  const url = URL.createObjectURL(blob); let n = times || 1;
  const over = () => { URL.revokeObjectURL(url); if (onEnd) onEnd(); };
  const go = () => playVox(url, () => --n > 0 ? go() : over()).then(ok => { if (!ok) over(); }); go();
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
/* Getting past a line she cannot record. It has its own password (CFG.skipHash, or S.skipPw if a grown-up changed it on this device; both are hashes), so she never sees the one that
   opens Grown-ups. It does one thing: it leaves this one line and puts it on the "Still to record" list in Grown-ups. */
const skipHash = t => hash('butterfly-skip:' + t.trim().toLowerCase());
function setSkipPw(t) {
  if (t.trim().length < 3) return 'Make it 3 letters or more.';
  if (hash('butterfly-salt:' + t.trim().toLowerCase()) === CFG.pwHash) return 'Not the grown-up one. Make a new one.';
  S.skipPw = skipHash(t); save(); return '';
}
function skipPassword(ok) {
  const box = h('div', { class: 'typerow skiprow' });
  const field = p => h('input', { type: 'password', class: 'type', placeholder: p, 'aria-label': p, autocomplete: 'off' });
  const inp = field('skip password'), go = () => { if (skipHash(inp.value) === (S.skipPw || CFG.skipHash)) ok(); else { inp.value = ''; inp.placeholder = 'not that one'; } };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); setTimeout(() => inp.focus(), 50);
  box.append(inp, h('button', { class: 'go', onclick: go }, 'Skip this line'));
  return box;
}
// Kept: it is not on the list any more. Skipped: it is.
function keptVoice(id) { delete S.micOff; (S.myVoice = S.myVoice || {})[id] = today(); if (S.toRecord) delete S.toRecord[id]; save(); }
function skipVoice(id) { if (!DEV.on) S.micOff = today(); (S.toRecord = S.toRecord || {})[id] = today(); log('Could not record: ' + (myLine(id).zh || myLine(id).t), 0); save(); }

/* The recorder: one big button, then hear it, do it again or keep it. keep(blob) once she likes it.
   later(): leave it. In the story (must) the way out only shows once the microphone has failed, or has heard nothing twice. */
function recorder(id, keep, later, must) {
  const box = h('div', { class: 'myrec noruby' }), msg = h('div', { class: 'small myrecmsg' });
  let clip = null, off = null, bad = 0;
  const show = (say, ...kids) => { box.innerHTML = ''; box.append(h('div', { class: 'myrecrow' }, ...kids)); msg.textContent = say; };
  const skip = () => { myStop(); later(); };
  const locked = () => { if (bad < 2 && !DEV.on) return null; const b = h('button', { class: 'mini recskip', onclick: () => DEV.on ? skip() : b.replaceWith(skipPassword(skip)) }, '🔒 Grown-up: skip'); return b; };
  const not = t => later && must && !GUEST ? locked() : later ? h('button', { class: 'mini', onclick: () => { myStop(); later(); } }, t) : null;
  const mic = (cls, f, label) => h('button', { class: 'micbtn ' + cls, onclick: f, 'aria-label': label, html: MIC_ART });
  const idle = say => show(say || 'Tap, then read it out loud.', mic('', start, 'Record'), not('Not now ▸'));
  const hear = () => { const b = box.querySelector('.hearme'); if (b) b.classList.add('on'); myPlay(clip, 1, () => { if (b) b.classList.remove('on'); }); };
  const have = say => show(say || 'That is you! Do you like it?', h('button', { class: 'hearme', onclick: hear }, '🔊 Hear it'), h('button', { onclick: () => { myStop(); start(); } }, '🎤 Do it again'),
    h('button', { class: 'go', onclick: () => { myStop(); keep(clip); } }, 'Keep it ▸'));
  async function start() {
    myStop(); if (window.speechSynthesis) speechSynthesis.cancel(); 
    const noMic = say => { bad = 2; show(say, h('button', { onclick: start }, '🎤 Try again'), not('Keep going ▸')); };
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
    let ctx = null, raf = 0, dead = true;   // dead: not one sound, not even the room. Then the tablet has shut the microphone.
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); const an = ctx.createAnalyser(), data = new Uint8Array(512), fine = new Float32Array(512); an.fftSize = 512; if (ctx.state !== 'running') ctx.resume().catch(() => {}); ctx.createMediaStreamSource(stream).connect(an);
      const look = () => { if (dead) { an.getFloatTimeDomainData(fine); dead = !fine.some(v => v); } an.getByteTimeDomainData(data); let m = 0; data.forEach(v => { m = Math.max(m, Math.abs(v - 128)); }); btn.style.setProperty('--loud', Math.min(1, m / 60).toFixed(2)); raf = requestAnimationFrame(look); }; look();
    } catch (e) { dead = false; }
    const watch = setInterval(() => { if (!box.isConnected || document.hidden || Date.now() - t0 > 9000) stop(); }, 200);
    const stop = () => { if (mr.state !== 'inactive') mr.stop(); };
    off = stop;
    mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    mr.onstop = async () => {
      clearInterval(watch); cancelAnimationFrame(raf); if (ctx) ctx.close(); end(); off = null;
      const c = chunks.length ? await tidyVoice(new Blob(chunks, { type: mr.mimeType })) : null;
      if (!c) bad++;
      if (!c && dead) return noMic('The tablet has shut the microphone. Is there any time left on it? Ask a grown-up.');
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
  const m = myLine(l.record), isZh = !!m.zh, text = m.zh || m.t, t = $('talk'); t.innerHTML = ''; REC.row = REC.lines < 2 ? REC.row + 1 : 1; REC.lines = 0;
  document.querySelectorAll('.av').forEach(a => a.classList.toggle('talking', a.dataset.id === l.who));
  const line = h('div', { class: 'line myline' + (isZh ? ' zhbig cjk' : '') }, h('span', {}, text));
  const pen = m.lang === 'es' ? h('button', { class: 'mini', onclick: () => { myStop(); talker = 'bmama'; es(m.t); } }, '🔊 Ama') : penButton(() => line.firstChild, text, isZh, 0, 'Line read aloud', () => true, () => {});   // how to say it is free: she has to say it herself pen.classList.add('mini');
  const face = faceOf(l.who || 'bf'); wear(face, stageAt(sceneOf(cur.scene)).look[l.who]);
  t.append(face, h('div', { class: 'words' }, h('div', { class: 'myask' }, fillNames(l.ask)), h('div', { class: 'mycard' }, line, h('div', { class: 'linebtns' }, pen, isZh || m.lang ? h('span', { class: 'small' }, m.en) : null)),
    recorder(l.record, async blob => { await myDB.put(l.record, blob); if (!(S.myVoice || {})[l.record]) earn(5, 'Recorded her voice: ' + text); keptVoice(l.record);
      if (SAYINGS[l.record] && !hasItem('voice')) { S.items.voice = today(); setTimeout(() => toast('A toy microphone! Now tap Butterfly. 🎤'), 300); }
      save(); paintTop(); then(); }, () => { skipVoice(l.record); then(); }, true)));
  placeTail(l.who);
}
// A line that plays her recording. Hearing herself again is always free.
// speakBtn: the paid pen, which goes away when the recording says the whole line.
async function playMine(id, twice, who, next, body, speakBtn, part) {
  const b = await myDB.get(id); if (!b || !body.isConnected) return;
  const go = () => { const av = document.querySelector('.av[data-id="' + who + '"]'); document.querySelectorAll('#talk .face').forEach(f => f.classList.add('loud')); myPlay(b, twice ? 2 : 1, () => document.querySelectorAll('#talk .face').forEach(f => f.classList.remove('loud'))); };
  const again = h('button', { class: 'mini mineagain', onclick: go }, part ? '🔊 You!' : '🔊 That is YOU! Hear it again');
  if (speakBtn && speakBtn.isConnected) part ? speakBtn.after(again) : speakBtn.replaceWith(again); else body.append(again);
  go();
}

// In Grown-ups: listen, record again or delete.
function myVoiceBox() {
  const box = h('div', { class: 'rec' }, h('h3', {}, 'Her voice'), h('p', { class: 'small' }, 'She records these in the story and hears them again later. They stay in this browser on this device.'));
  // The skip password: only for a line the microphone could not hear.
  const pw = h('input', { type: 'password', class: 'type', placeholder: 'new skip password', 'aria-label': 'New skip password', autocomplete: 'off' }), said = h('span', { class: 'small' }, S.skipPw ? '✓ changed on this device' : '✓ set');
  box.append(h('p', { class: 'small' }, 'If the microphone fails, or hears nothing twice, a "Grown-up: skip" button shows up. It has its own password. It skips that one line and opens nothing else.'),
    h('div', { class: 'recrow noruby skipset' }, h('span', {}, '🔒 Skip password'), pw, h('button', { onclick: () => { const no = setSkipPw(pw.value); said.textContent = no || '✓ saved'; if (!no) pw.value = ''; } }, 'Save'), said));
  const todo = id => (S.toRecord || {})[id] && !(S.myVoice || {})[id], all = Object.entries(Object.assign({}, MY_LINES, mySayings())), n = all.filter(([id]) => todo(id)).length;
  if (n) box.append(h('h4', {}, 'Still to record: ' + n));
  all.sort((a, b) => !!todo(b[0]) - !!todo(a[0])).forEach(([id, m]) => {
    const st = h('span', { class: 'small' }, ''), spot = h('div', {}), text = m.zh ? m.zh + (m.en ? ' (' + m.en + ')' : '') : m.t;
    const paint = () => myDB.get(id).then(b => { st.textContent = b ? '✓ recorded' : todo(id) ? '⏳ still to record' : 'not yet'; play.disabled = del.disabled = !b; });
    const play = h('button', { onclick: async () => { const b = await myDB.get(id); if (b) myPlay(b); } }, '▶');
    const del = h('button', { onclick: async () => { if (!confirm('Delete this recording? It can\'t be brought back.')) return; myStop(); await myDB.del(id); if (S.myVoice) delete S.myVoice[id]; save(); paint(); } }, '🗑 Delete');
    const rec = h('button', { onclick: () => { spot.innerHTML = ''; spot.append(recorder(id, async b => { await myDB.put(id, b); keptVoice(id); spot.innerHTML = ''; paint(); }, () => { spot.innerHTML = ''; })); } }, '🎤 Record');
    box.append(h('div', { class: 'recrow noruby' }, h('span', {}, (m.e || '🦋') + ' ' + (m.at || 'Butterfly') + ': ' + text), h('button', { onclick: () => (m.zh ? zh(m.zh) : m.lang === 'es' ? es(m.t) : en(m.t)) }, '🔊 How to say it'), rec, play, del, st), spot); paint();
  });
  return box;
}
