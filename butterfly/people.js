/* Going to see people. She never jumps to a place: she flies there on the map, like everything else.
   From the map between chapters, or the last page: "Go and see somebody". Everybody who wants a story (LISTENERS in retell.js) or a hand (PLACES in help.js)
   stands where they live. In the other country? Then the airport. When she is done she is back on the map, next to them. */
const PEOPLE_AT = { garden: ['mel', 'marsh'], pan: ['mel', 'marsh'], shop: ['mel', 'shop'], wok: ['tw', 'house'], stall: ['tw', 'night'] };
// Everything there is to do with people: [{ who, map, pin, tell } or { who, map, pin, help, n }]
function peopleJobs() {
  return [...Object.keys(LISTENERS).filter(w => talesFor(w).length).map(w => ({ who: w, map: LISTENERS[w].at[0], pin: LISTENERS[w].at[1], tell: 1 })),
    ...PLACES.filter(x => isDone(x[3])).map(([id, who]) => ({ who, map: PEOPLE_AT[id][0], pin: PEOPLE_AT[id][1], help: id }))];
}
// The jobs somebody has for her, if she has read far enough to know them.
const jobsOf = who => PLACES.filter(x => x[1] === who && isDone(x[3])).map(x => x[0]);
const canEarn = () => !S.book && PLACES.some(x => isDone(x[3])) && (S.mode === 'home' || !!cur && (cur.ep === 'free' || cur === S.story.cur));
/* Butterfly wants some pocket money. She asks, and they give her a job. The first time they talk about it. ASK[place] = who says what. */
const ASK = {
  garden: [['bf', 'Can I earn some pocket money?'], ['grandad', 'You can! And I know just the job.']],
  shop: [['bf', 'Can I earn some pocket money?'], ['mack', 'Yes, please! I have lots of chocs and just two hands.']],
  pan: [['bf', 'Can I earn some pocket money?'], ['grandad', 'You can! Ama has a lot to cook. I am not allowed to help. I eat it all.']],
  wok: [['bf', '外婆，我想賺零用錢！'], ['ama', '太好了！來幫我煮飯！']],
  stall: [['bf', '周老闆，我想賺零用錢！'], ['chou', '太好了！客人好多，我只有兩隻手！']]
};
function askJobs(who) { const l = jobsOf(who); if (l.length) openGarden(l[0], true); }
/* From the piggy bank or home: off to somebody who has a job for her. In a story she stays in the same country if she can, and then the story goes on from where it was. */
function goEarn() {
  const st = S.mode === 'story' && cur && cur === S.story.cur, was = S.free; if (S.mode === 'home') return seePeople(showHome, true);
  if (!st) return seePeople(freeTown, true);
  const map = EP.flag === '🇹🇼' ? 'tw' : 'mel', m = cur.map === 'tw' || cur.map === 'mel' ? cur.map : map;
  S.free = { map: m, at: { [m]: (cur.at && cur.at[m]) || MAPS[m].start }, n: 0 };
  const back = () => { if (was) S.free = was; else delete S.free; const at = S.story.cur; if (at) at.line = Math.max(0, at.line - 1); continueStory(); };   // the last line again, so she knows where she was
  back.story = true; seePeople(back, true);
}
const nameOf = w => ({ mack: 'Mr Mack', baron: 'the Baron' })[w] || CAST[w].n;
function seePeople(back = freeTown, jobs) {   // jobs: only the people who have a job for her
  quietMap(); if (!S.free) endedAt((window.EPISODES || []).filter(e => isDone(e.id) && !e.short).pop() || { flag: '🇹🇼' });
  const F = S.free, map = F.map, all = peopleJobs().filter(j => !jobs || j.help), here = all.filter(j => j.map === map), pins = {};
  EP = FREE; S.mode = 'story'; cur = { ep: 'free', scene: 'town', line: 0, flags: {}, count: {}, leads: {}, at: F.at, map }; save(); paintTop();
  here.forEach(j => { if (!pins[j.pin]) pins[j.pin] = { jobs: !!jobs, who: [...new Set(here.filter(x => x.pin === j.pin).map(x => x.who))], go: () => { setAt(map, j.pin); meetPeople(here.filter(x => x.pin === j.pin), back, jobs); } }; });
  if (all.some(j => j.map !== map)) pins.airport = { n: map === 'tw' ? '✈️ Australia' : '✈️ Taiwan', main: !here.length, go: () => flyTo(map === 'tw' ? 'au' : 'tw').then(() => { const m = map === 'tw' ? 'mel' : 'tw'; S.free = { map: m, at: { [m]: 'airport' }, n: F.n }; save(); seePeople(back, jobs); }) };
  Object.keys(MAPS[map].pins).forEach(id => { if (!pins[id] && MAPS[map].pins[id].n) pins[id] = {}; });
  const m = drawMap({ map, pins });
  mapTalk('bf', jobs ? here.length ? 'I want to earn some pocket money. Who has a job for me?' : 'Nobody here has a job for me. Off to the airport!' : here.length ? 'Who will I go and see?' : 'I do not know anybody here!');
  $('talk').querySelector('.btns').append(h('button', { class: 'telltown', onclick: () => back() }, back.story ? '◂ Back to the story' : '◂ Not now'));
  window.__map = { solve: () => m.goTo(Object.keys(pins).find(id => pins[id].go)), visit: id => m.goTo(id), open: () => Object.keys(pins).filter(id => pins[id].go) };
}
const quietMap = () => { if (penStop) penStop(); closeBag(); closePanel(); };
// She is there. One thing to do: do it. More: she picks.
function meetPeople(jobs, back, only) {
  const go = j => {
    if (j.tell) return tellTo(j.who, () => seePeople(back, only));
    if (j.help !== 'stall') { openGarden(j.help, true); return seePeople(back, only); }
    $('stage').classList.add('dim'); mapTalk('bf', 'I will wait here until it gets dark. Then the night market opens.');   // it is shut in the day (visits.js)
    $('talk').querySelector('.btns').append(h('button', { class: 'go nextb', onclick: () => { openGarden('stall', true); seePeople(back, only); } }, '▸'));
  };
  if (jobs.length === 1) return go(jobs[0]);
  let picked = false;
  openPanel('What will I do here?', p => p.append(h('div', { class: 'helpgo' }, ...jobs.map(j => h('button', { 'data-job': j.help || 'tell-' + j.who, onclick: () => { picked = true; closePanel(); go(j); } }, faceOf(j.who), h('span', {}, j.tell ? 'Tell ' + nameOf(j.who) + ' a story' : 'Help ' + nameOf(j.who)))))), () => { if (!picked) seePeople(back, only); });
}
