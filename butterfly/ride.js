/* Rides: the people in a scene sit in a car, and the world rolls past.
   A scene has   ride: { car: 'ute' | 'taxi', road: 'bush' | 'town' | 'beijing_', seats: [front, ..., back] }
   The car goes as soon as the scene starts, or with   parked: true   it waits. A line can end with { go: 'go' | 'fast' | 'wash' | 'stop' }.
   The art is in scene-art.js: bush, bush0, bush1, bush2 ... cartop (behind the people) and carbody (in front of them). */
const CARS = { ute: ['ute', '#6f9cc4'], taxi: ['taxi', '#ffcf3f'], mataxi: ['taxi', '#f2c230', '#3f6fb0'] }, SEATS = [70.5, 59, 45.5, 33.5];   // the middle of each seat, % of the car
const ROLL = [45, 7.5, 2.4], PACE = { stop: 0, go: 1, fast: 2.4, wash: .5 };   // seconds for one strip to go by
function rideArt(cls, box, key, ...a) { return h('div', { class: cls + ' noruby', 'aria-hidden': 'true', html: `<svg viewBox="${box}" preserveAspectRatio="none">${lightArt(PLACE_ART[key](...a))}</svg>` }); }
function rideRoad(road) {
  const strips = ROLL.map((t, i) => { const s = lightArt(PLACE_ART[road + i]()); return h('div', { class: 'roll noruby', 'aria-hidden': 'true', style: `animation-duration:${t}s`, html: `<svg viewBox="0 0 2400 700" preserveAspectRatio="none">${s}<g transform="translate(1200 0)">${s}</g></svg>` }); });
  const w = world(road); w.append(...strips); return h('div', { class: 'scenery k-ride' }, w);
}
function rideCar(ride, cast) {
  const car = h('div', { class: 'car' }, rideArt('cartop', '0 0 1000 420', 'cartop', ...CARS[ride.car]));
  ride.seats.forEach((id, i) => { const a = id && cast.querySelector('[data-id="' + id + '"]'); if (a) { a.style.left = SEATS[i] + '%'; car.append(a); } });
  car.append(rideArt('carbody', '0 0 1000 420', 'carbody', ...CARS[ride.car])); cast.classList.add('riding'); cast.append(car);
}
// Speed up and slow down smoothly: the strips and the wheels change pace, they do not jump.
let ridePace = 0, rideTick = 0;
function rideAt(mode, quick) {
  const st = $('stage'), car = st.querySelector('.car'); clearInterval(rideTick); if (!car) return;
  const to = PACE[mode] === undefined ? 1 : PACE[mode], set = () => st.querySelectorAll('.roll, .spin').forEach(e => e.getAnimations().forEach(a => { a.playbackRate = ridePace; }));
  car.classList.toggle('moving', to > 0); car.classList.toggle('fast', to > 2);
  const foam = st.querySelector('.foam');
  if (mode === 'wash' && !foam) st.querySelector('.castrow').append(h('div', { class: 'foam', 'aria-hidden': 'true' }, ...Array.from({ length: 26 }, (_, i) => h('i', { style: `left:${(i * 37) % 100}%;--s:${.6 + (i * 7 % 10) / 8};animation-delay:-${(i * .53) % 3}s` }))));
  if (mode !== 'wash' && foam) foam.remove();
  if (quick || window.__fast) { ridePace = to; return set(); }
  rideTick = setInterval(() => { if (!car.isConnected) return clearInterval(rideTick); ridePace += Math.sign(to - ridePace) * Math.min(.08, Math.abs(to - ridePace)); set(); if (ridePace === to) clearInterval(rideTick); }, 50);
}
