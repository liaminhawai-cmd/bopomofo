/* Going to see people. She never jumps to a place: she flies there on the map, like everything else.
   From the map between chapters, or the last page: "Go and see somebody". Everybody who wants a story (LISTENERS in retell.js) or a hand (PLACES in help.js)
   stands where they live. In the other country? Then the airport. When she is done she is back on the map, next to them. */
const PEOPLE_AT = { garden: ['mel', 'marsh'], pan: ['mel', 'marsh'], shop: ['mel', 'shop'], wok: ['tw', 'house'], stall: ['tw', 'night'] };
// Everything there is to do with people: [{ who, map, pin, tell } or { who, map, pin, help, n }]
function peopleJobs() {
  return [...Object.keys(LISTENERS).filter(w => talesFor(w).length).map(w => ({ who: w, map: LISTENERS[w].at[0], pin: LISTENERS[w].at[1], tell: 1 })),
    ...PLACES.filter(x => isDone(x[3])).map(([id, who]) => ({ who, map: PEOPLE_AT[id][0], pin: PEOPLE_AT[id][1], help: id }))];
}
const nameOf = w => ({ mack: 'Mr Mack', baron: 'the Baron' })[w] || CAST[w].n;
function seePeople(back = freeTown) {
  quietMap(); if (!S.free) endedAt((window.EPISODES || []).filter(e => isDone(e.id) && !e.short).pop() || { flag: '🇹🇼' });
  const F = S.free, map = F.map, all = peopleJobs(), here = all.filter(j => j.map === map), pins = {};
  EP = FREE; S.mode = 'story'; cur = { ep: 'free', scene: 'town', line: 0, flags: {}, count: {}, leads: {}, at: F.at, map }; save(); paintTop();
  here.forEach(j => { if (!pins[j.pin]) pins[j.pin] = { who: [...new Set(here.filter(x => x.pin === j.pin).map(x => x.who))], go: () => { setAt(map, j.pin); meetPeople(here.filter(x => x.pin === j.pin), back); } }; });
  if (all.some(j => j.map !== map)) pins.airport = { n: map === 'tw' ? '✈️ Australia' : '✈️ Taiwan', main: !here.length, go: () => flyTo(map === 'tw' ? 'au' : 'tw').then(() => { const m = map === 'tw' ? 'mel' : 'tw'; S.free = { map: m, at: { [m]: 'airport' }, n: F.n }; save(); seePeople(back); }) };
  Object.keys(MAPS[map].pins).forEach(id => { if (!pins[id] && MAPS[map].pins[id].n) pins[id] = {}; });
  const m = drawMap({ map, pins });
  mapTalk('bf', here.length ? 'Who will I go and see?' : 'I do not know anybody here!');
  $('talk').querySelector('.btns').append(h('button', { class: 'telltown', onclick: () => back() }, '◂ Not now'));
  window.__map = { solve: () => m.goTo(Object.keys(pins).find(id => pins[id].go)), visit: id => m.goTo(id), open: () => Object.keys(pins).filter(id => pins[id].go) };
}
const quietMap = () => { if (penStop) penStop(); closeBag(); closePanel(); };
// She is there. One thing to do: do it. More: she picks.
function meetPeople(jobs, back) {
  const go = j => {
    if (j.tell) return tellTo(j.who, () => seePeople(back));
    if (j.help !== 'stall') { openGarden(j.help); return seePeople(back); }
    $('stage').classList.add('dim'); mapTalk('bf', 'I will wait here until it gets dark. Then the night market opens.');   // it is shut in the day (visits.js)
    $('talk').querySelector('.btns').append(h('button', { class: 'go nextb', onclick: () => { openGarden('stall'); seePeople(back); } }, '▸'));
  };
  if (jobs.length === 1) return go(jobs[0]);
  let picked = false;
  openPanel('What will I do here?', p => p.append(h('div', { class: 'helpgo' }, ...jobs.map(j => h('button', { 'data-job': j.help || 'tell-' + j.who, onclick: () => { picked = true; closePanel(); go(j); } }, faceOf(j.who), h('span', {}, j.tell ? 'Tell ' + nameOf(j.who) + ' a story' : 'Help ' + nameOf(j.who)))))), () => { if (!picked) seePeople(back); });
}
