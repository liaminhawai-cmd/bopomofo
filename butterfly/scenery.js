/* Moving scenery behind the story: clouds, skylines, hills, waves, rain, stars.
   Pure CSS shapes, picked by the kind of place. The horizon is at 62% (see .story). */
const SCENE_KIND = {
  shop: 'indoor', cheese: 'indoor', amahouse: 'indoor', seven: 'indoor', airport: 'indoor', mrt: 'tunnel',
  street: 'city', taxi: 'city', twstreet: 'city', market: 'city', temple: 'temple',
  park: 'hills', twpark: 'hills', beach: 'beach', van: 'beach',
  sky: 'flying', plane: 'flying', night: 'night', claw: 'night', stall: 'night',
  storm: 'storm', rainy: 'rain', marsh: 'hills', twair: 'indoor'
};
function rnd(a, b) { return a + Math.random() * (b - a); }
function clouds(n, fast) {
  return Array.from({ length: n }, (_, i) => h('div', { class: 'cloud', style: `top:${rnd(4, 34)}%;--s:${rnd(0.6, 1.3)};animation-duration:${fast ? rnd(7, 12) : rnd(40, 80)}s;animation-delay:-${rnd(0, fast ? 12 : 80)}s` }));
}
function skyline(tint) {
  const row = h('div', { class: 'skyline' });
  for (let x = 0; x < 100;) {
    const w = rnd(5, 11), ht = rnd(12, 34);
    row.append(h('div', { class: 'bldg', style: `left:${x}%;width:${w}%;height:${ht}%;--b:${tint}` }));
    x += w + rnd(0, 2);
  }
  return row;
}
function scenery(bgId, bg) {
  const kind = SCENE_KIND[bgId] || 'city', out = [];
  const add = (...e) => out.push(...e);
  if (['city', 'hills', 'beach', 'temple'].includes(kind)) add(h('div', { class: 'sunball' }), ...clouds(4));
  if (kind === 'city') add(skyline('rgba(80,90,120,.22)'));
  if (kind === 'temple') add(h('div', { class: 'roof' }), skyline('rgba(150,60,40,.18)'));
  if (kind === 'hills') add(h('div', { class: 'hill h1' }), h('div', { class: 'hill h2' }));
  if (kind === 'beach') add(h('div', { class: 'waves' }));
  if (kind === 'flying') add(...clouds(7, true), h('div', { class: 'speedlines' }));
  if (kind === 'indoor') add(h('div', { class: 'shelves' }), h('div', { class: 'tiles' }), h('div', { class: 'lamp' }, '💡'));
  if (kind === 'tunnel') add(h('div', { class: 'tunnel' }), h('div', { class: 'tiles' }));
  if (kind === 'night') add(...Array.from({ length: 30 }, () => h('div', { class: 'star', style: `left:${rnd(0, 100)}%;top:${rnd(2, 50)}%;animation-delay:-${rnd(0, 3)}s` })),
    h('div', { class: 'lanterns' }, ...Array.from({ length: 9 }, (_, i) => h('span', { style: `animation-delay:-${i * 0.3}s` }, '🏮'))), skyline('rgba(20,10,40,.5)'));
  if (kind === 'storm' || kind === 'rain') add(...clouds(5, kind === 'storm'), h('div', { class: 'rainfall' + (kind === 'storm' ? ' hard' : '') }));
  if (kind === 'storm') add(h('div', { class: 'flash' }));
  return h('div', { class: 'scenery k-' + kind }, ...out);
}
