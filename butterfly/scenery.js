/* Moving scenery behind the story: clouds, skylines, hills, waves, rain, stars.
   The picture itself is in scene-art.js; this adds what moves over it. */
const SCENE_KIND = {
  shop: 'indoor', cheese: 'indoor', amahouse: 'indoor', seven: 'indoor', airport: 'indoor', mrt: 'tunnel',
  street: 'city', taxi: 'city', twstreet: 'city', market: 'city', temple: 'temple',
  park: 'hills', twpark: 'hills', beach: 'beach', van: 'beach', lakes: 'beach',
  sky: 'flying', plane: 'flying', night: 'night', claw: 'night', stall: 'night',
  storm: 'storm', rainy: 'rain', marsh: 'hills', twair: 'indoor', cabin: 'cabin', cabinstorm: 'cabin'
};
function rnd(a, b) { return a + Math.random() * (b - a); }
function clouds(n, fast) {
  return Array.from({ length: n }, (_, i) => h('div', { class: 'cloud', style: `top:${fast ? rnd(4, 60) : rnd(5, 13)}%;--s:${rnd(0.6, 1.3)};animation-duration:${fast ? rnd(7, 12) : rnd(40, 80)}s;animation-delay:-${rnd(0, fast ? 12 : 80)}s` }));
}
function scenery(bgId) {
  const kind = SCENE_KIND[bgId] || 'city', out = [world(bgId)];
  if (['hills', 'beach', 'temple'].includes(kind) && bgId !== 'rainy') out.push(...clouds(2));
  if (kind === 'flying') out.push(...clouds(5, true));
  if (kind === 'storm' || kind === 'rain') out.push(h('div', { class: 'rainfall' + (kind === 'storm' ? ' hard' : '') }));
  if (kind === 'storm') out.push(h('div', { class: 'flash' }));
  return h('div', { class: 'scenery k-' + kind }, ...out);
}
