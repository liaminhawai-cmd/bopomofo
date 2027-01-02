/* Between the big chapters she can go where she likes. Everybody with an adventure for her is on the map with a "!".
   She picks one, plays it, and is back on the map. New ones turn up as others are done (openStories in story.js).
   She can not get stuck: at most three stops with no story in them, then those are shut and the adventures glow.
   The airport is always open: she can buy a ticket to any country (freeFlight in airport.js). If nobody needs her in this country, it glows. A story at the airport waits until she has been somewhere else: nobody lands right behind her.
   S.free = { map, at, n }: where she is, and how many stops so far. */
const FREE = { id: 'free', noMap: true, scenes: { town: { bg: 'street', cast: [], lines: [] } }, get wear() { return isDone('ep4') ? { bao: 'sticker' } : {}; } };
const FREE_AT = { mel: 'street', tw: 'mrt' };
function endedAt(ep) {
  const map = ep.ends || (ep.at && ep.at.map !== 'tw' ? ep.at.map : ep.flag === '🇹🇼' || ep.at ? 'tw' : 'mel');
  S.free = { map, at: { [map]: ep.short && map === ep.at.map ? ep.at.pin : FREE_AT[map] }, n: 0 }; save();
}
function freeTown() {
  if (!S.free) endedAt((window.EPISODES || []).filter(e => isDone(e.id) && !e.short).pop() || { flag: '🇹🇼' });
  const F = S.free, map = F.map, open = openStories().filter((e, i, all) => !(F.landed && e.at.pin === 'airport' && e.at.map === map && (F.at || {})[map] === 'airport' && all.some(x => x !== e && x.at.map === map))), other = map === 'tw' ? 'mel' : 'tw', away = open.some(e => e.at.map === other);
  EP = FREE; S.mode = 'story'; cur = { ep: 'free', scene: 'town', line: 0, flags: {}, count: {}, leads: {}, at: F.at, map }; save();
  const P = MAPS[map].pins, pins = {}, here = [], over = !open.length;   // over: every story is done. Nothing is ever shut, and she can see it all again

  open.filter(e => e.at.map === map).sort((a, b) => !!a.short - !!b.short).forEach(e => {
    if (pins[e.at.pin]) return; here.push(e.at.pin);
    pins[e.at.pin] = { who: e.at.who, wants: true, go: () => { setAt(map, e.at.pin); startEpisode(e.id, true); } };
  });
  // The airport always sells tickets. If somebody is there with a story, she sees them from the ticket board.
  const meet = pins.airport && pins.airport.go, waits = away || peopleJobs().some(j => j.help && j.map !== map), look = newVisit(map, 'airport', { ep: 'free' });
  const desk = () => freeFlight(map, waits, !!meet).then(t => { if (t.story) return meet(); if (t.map) S.free = { map: t.map, at: { [t.map]: 'airport' }, n: 0, landed: true }; save(); freeTown(); });
  pins.airport = { wants: !!meet, main: !here.length && !over, go: () => { setAt(map, 'airport'); if (look && !meet) goVisit(map, 'airport', look, desk); else desk(); } };
  if (over || F.n < 3) Object.keys(P).forEach(id => {
    if (pins[id] || !P[id].n || id === mapAt(map)) return;
    const who = tellerAt(map, id), v = newVisit(map, id, { ep: 'free' }) || over && oldVisit(map, id, { ep: 'free' });   // somebody who wants a story (retell.js), or something to see
    if (who && !(v && F.told === id)) pins[id] = { who, tells: true, go: () => { setAt(map, id); F.told = id; tellTo(who, () => { F.n++; save(); freeTown(); }); } };
    else if (v) pins[id] = { go: () => goVisit(map, id, v, () => { F.n++; F.told = ''; save(); freeTown(); }) };
  });
  // Somebody with a job for her is always there. It is not one of the three stops.
  const work = PLACES.filter(x => isDone(x[3]) && PEOPLE_AT[x[0]][0] === map), fresh = work.find(x => !(S.asked || {})[x[0]] && !(S.jobTold || {})[x[0]]);
  work.forEach(([id]) => { const pin = PEOPLE_AT[id][1], all = work.filter(x => PEOPLE_AT[x[0]][1] === pin); if (!pins[pin] || !pins[pin].wants && !pins[pin].tells) pins[pin] = { who: all.map(x => x[1]), jobs: true, go: () => { setAt(map, pin); meetPeople(all.map(x => ({ who: x[1], map, pin, help: x[0] })), freeTown, true); } }; });
  Object.keys(P).forEach(id => { if (!pins[id] && P[id].n) pins[id] = {}; });
  paintTop();
  const m = drawMap({ map, pins }), night = here.includes('night');
  if (over) mapTalk('bf', 'Nobody needs me today. I can go where I like!', 'Drag Butterfly to a place on the map. Or look in the bag.');
  else if (!here.length) mapTalk('bf', 'Nobody needs me here today. Up, up and away!');
  else if (F.n > 1) mapTalk('bf', 'Somebody is waiting for me!');
  else mapTalk('bf', night ? here.length > 1 ? 'The night market opens when it gets dark. Who can I help first?' : 'It is dark now. Time for the night market!' : 'Who needs me today?', 'Drag Butterfly to a place on the map.');
  if (fresh && here.length && F.n < 2) { (S.jobTold = S.jobTold || {})[fresh[0]] = 1; save(); mapTalk('bf', 'Who needs me today? I want some pocket money, too. Does ' + nameOf(fresh[1]) + ' have a job?'); }
  (over ? [] : here.length ? F.n > 1 || here.length === 1 ? here : [] : ['airport']).forEach(id => glow(m, map, id, 2));
  window.__map = { solve: () => m.goTo(here[0] || 'airport'), visit: id => m.goTo(id), open: () => Object.keys(pins).filter(id => pins[id].go) };
}
