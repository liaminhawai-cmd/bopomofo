/* Going to see people. She never jumps to a place: she flies there on the map, like everything else.
   They are on the map between chapters (free.js). When every chapter is read: "Open the map" on the last page. Everybody who wants a story (LISTENERS in retell.js) or a hand (PLACES in help.js)
   stands where they live. In the other country? Then the airport. When she is done she is back on the map, next to them. */
const PEOPLE_AT = { garden: ['mel', 'marsh'], pan: ['mel', 'marsh'], shop: ['mel', 'shop'], wok: ['tw', 'house'], stall: ['tw', 'night'] };
// Everything there is to do with people: [{ who, map, pin, tell } or { who, map, pin, help, n }]
function peopleJobs() {
  return [...Object.keys(LISTENERS).filter(w => talesFor(w).length).map(w => ({ who: w, map: LISTENERS[w].at[0], pin: LISTENERS[w].at[1], tell: 1 })),
    ...PLACES.filter(x => isDone(x[3])).map(([id, who]) => ({ who, map: PEOPLE_AT[id][0], pin: PEOPLE_AT[id][1], help: id }))];
}
/* The jobs somebody has for her, if she has read far enough to know them. She has to be there: Grandad's garden is in Bacchus Marsh, not wherever Grandad is.
   There is no button that takes her to a job from anywhere else. She goes on the map. */
const JOB_AT = { garden: ['marsh'], pan: ['marsh', 'marshkitchen'], shop: ['shop'], wok: ['amahouse'], stall: ['stall', 'night'] };
const jobsOf = who => S.book || S.mode !== 'story' || !cur || cur.ep === 'free' ? [] : PLACES.filter(x => x[1] === who && isDone(x[3]) && JOB_AT[x[0]].includes((sceneOf(cur.scene) || {}).bg)).map(x => x[0]);
// Who has a job for her, and where they live: only to look at, in the piggy bank.
function jobList() {
  const l = PLACES.filter(x => isDone(x[3])).filter((x, i, all) => all.findIndex(y => y[1] === x[1]) === i); if (!l.length) return null;
  return h('div', { class: 'joblist' }, h('b', {}, 'Who has a job for me?'), h('div', {}, ...l.map(([id, who]) => h('span', { class: 'jobwho' }, faceOf(who), h('span', {}, nameOf(who)), h('span', { class: 'small' }, PEOPLE_AT[id][0] === 'tw' ? 'Taiwan' : 'Australia')))));
}
/* Butterfly wants some pocket money. She asks, and they give her a job. The first time they talk about it. ASK[place] = who says what. */
const ASK = {
  garden: [['bf', 'Can I earn some pocket money?'], ['grandad', 'You can! And I know just the job.']],
  shop: [['bf', 'Can I earn some pocket money?'], ['mack', 'Yes, please! I have lots of chocs and just two hands.']],
  pan: [['bf', 'Can I earn some pocket money?'], ['grandad', 'You can! Ama has a lot to cook. I am not allowed to help. I eat it all.']],
  wok: [['bf', '外婆，我想賺零用錢！'], ['ama', '太好了！來幫我煮飯！']],
  stall: [['bf', '周老闆，我想賺零用錢！'], ['chou', '太好了！客人好多，我只有兩隻手！']]
};
function askJobs(who) { const l = jobsOf(who); if (l.length) openGarden(l[0], true); }
const nameOf = w => ({ mack: 'Mr Mack', baron: 'the Baron' })[w] || CAST[w].n;
function seePeople(back = freeTown, jobs) {   // jobs: only the people who have a job for her
  quietMap(); if (!S.free) endedAt((window.EPISODES || []).filter(e => isDone(e.id) && !e.short).pop() || { flag: '🇹🇼' });
  const F = S.free, map = F.map, all = peopleJobs().filter(j => !jobs || j.help), here = all.filter(j => j.map === map), pins = {};
  EP = FREE; S.mode = 'story'; cur = { ep: 'free', scene: 'town', line: 0, flags: {}, count: {}, leads: {}, at: F.at, map }; save(); paintTop();
  here.forEach(j => { if (!pins[j.pin]) pins[j.pin] = { jobs: !!jobs, who: [...new Set(here.filter(x => x.pin === j.pin).map(x => x.who))], go: () => { setAt(map, j.pin); meetPeople(here.filter(x => x.pin === j.pin), back, jobs); } }; });
  if (all.some(j => j.map !== map)) pins.airport = { main: !here.length, go: () => freeFlight(map).then(() => { const m = map === 'tw' ? 'mel' : 'tw'; S.free = { map: m, at: { [m]: 'airport' }, n: F.n }; save(); seePeople(back, jobs); }) };
  Object.keys(MAPS[map].pins).forEach(id => { if (!pins[id] && MAPS[map].pins[id].n) pins[id] = {}; });
  const m = drawMap({ map, pins });
  mapTalk('bf', jobs ? here.length ? 'I want to earn some pocket money. Who has a job for me?' : 'Nobody here has a job for me. Off to the airport!' : here.length ? 'Who will I go and see?' : 'I do not know anybody here!');
  if (back === showHome) $('talk').querySelector('.btns').append(h('button', { class: 'telltown', onclick: () => back() }, '✕ Close the map'));   // the last page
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
