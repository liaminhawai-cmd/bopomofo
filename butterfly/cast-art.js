/* The characters, drawn as SVG. Everyone stands on the same floor line (y = 250).
   figure('bf') is the whole body, portrait('bf') is the head for the talk box.
   People are built from parts by person({...}); animals and food are drawn one by one.
   A character with no drawing here falls back to their emoji. */
const INK = '#3b2a3d';
const ART = (() => {
  const st = (f, w = 4) => `fill="${f}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const ln = (d, w = 4, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const p = (d, f, w) => `<path d="${d}" ${st(f, w)}/>`;
  const flat = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const c = (x, y, r, f, w) => `<circle cx="${x}" cy="${y}" r="${r}" ${st(f, w)}/>`;
  const el = (x, y, a, b, f, w) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${st(f, w)}/>`;
  const dot = (x, y, r, f = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const oval = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const rr = (x, y, w, h, r, f, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${st(f, s)}/>`;

  // Eyes blink; the mouth opens and shuts while they talk (game.css: .ey, .mo, .mc).
  const eyes = (x, y, gap, r = 6) => `<g class="ey" data-f="${x} ${y} ${gap} ${r}">${[x - gap, x + gap].map(a => oval(a, y, r, r * 1.25, INK) + dot(a + r * .3, y - r * .45, r * .38, '#fff')).join('')}</g>`;
  const mouth = (x, y, w = 11, open = '#a8324e') => `<g class="mc" data-f="${x} ${y} ${w}">${ln(`M${x - w} ${y} Q${x} ${y + w * .95} ${x + w} ${y}`)}</g><g class="mo"><path d="M${x - w} ${y - 2} Q${x} ${y - 5} ${x + w} ${y - 2} Q${x + w * .8} ${y + w * 1.5} ${x} ${y + w * 1.5} Q${x - w * .8} ${y + w * 1.5} ${x - w} ${y - 2}Z" ${st(open, 3.5)}/><ellipse cx="${x}" cy="${y + w}" rx="${w * .5}" ry="${w * .32}" fill="#ff8fa3"/></g>`;
  const cheeks = (x, y, gap, f = '#ff9d9d') => `<g opacity=".55">${oval(x - gap, y, 9, 6, f)}${oval(x + gap, y, 9, 6, f)}</g>`;

  const HAIR = {
    none: () => ['', ''],
    bun: f => [c(100, 20, 19, f), p('M47 88 Q38 32 100 28 Q162 32 153 88 Q148 62 128 56 Q100 48 72 56 Q52 62 47 88Z', f)],
    sides: f => [p('M45 72 Q34 84 46 104 L58 98 L56 70Z', f) + p('M155 72 Q166 84 154 104 L142 98 L144 70Z', f), ''],
    short: f => ['', p('M48 84 Q38 30 98 27 Q164 26 152 84 Q146 66 136 60 Q112 66 84 52 Q64 62 58 68 Q50 74 48 84Z', f)],
    spiky: f => ['', p('M48 82 Q42 58 52 44 L46 34 L64 36 L72 18 L88 28 L102 12 L114 27 L134 18 L136 36 L154 36 L148 50 Q156 64 152 82 Q144 62 128 60 Q100 66 74 58 Q54 64 48 82Z', f)],
    bob: f => [p('M42 92 Q30 24 100 24 Q170 24 158 92 L160 118 Q150 130 136 124 L64 124 Q50 130 40 118Z', f), p('M50 84 Q50 38 100 36 Q150 38 150 84 Q142 62 104 60 Q66 60 50 84Z', f)],
    long: f => [p('M42 90 Q30 22 100 22 Q170 22 158 90 L168 168 Q148 180 134 166 L66 166 Q52 180 32 168Z', f), p('M50 88 Q48 36 100 34 Q152 36 150 88 Q146 60 118 50 Q92 74 50 88Z', f)],
    pony: f => [p('M140 40 Q186 34 180 84 Q178 108 162 116 Q168 84 146 66Z', f), p('M48 84 Q42 28 100 27 Q158 28 152 84 Q142 58 112 52 Q82 66 48 84Z', f)],
    pigtails: f => [c(36, 78, 21, f) + c(164, 78, 21, f), p('M48 84 Q42 28 100 27 Q158 28 152 84 Q138 56 100 52 Q62 56 48 84Z', f)],
    curly: f => [[[50, 62], [44, 86], [150, 62], [156, 86]].map(q => c(q[0], q[1], 18, f)).join(''), [[60, 44], [82, 32], [106, 28], [130, 36], [146, 52]].map(q => c(q[0], q[1], 18, f)).join('') + flat('M56 48 Q100 28 146 52 L142 62 Q100 48 60 62Z', f)],
    waves: f => [p('M44 90 Q26 40 74 26 Q100 14 128 26 Q174 40 156 90 Q166 110 148 118 L52 118 Q34 110 44 90Z', f), p('M50 86 Q46 38 96 34 Q154 34 150 86 Q144 66 126 60 Q104 56 92 44 Q78 66 50 86Z', f)]
  };
  const HATS = {
    cap: f => p('M48 60 Q50 22 100 22 Q150 22 152 60 Q100 48 48 60Z', f) + p('M48 60 Q100 46 152 60 L176 68 Q168 76 150 72 Q100 60 48 60Z', f),
    chef: () => p('M58 56 L54 30 Q34 20 50 4 Q66 -8 80 4 Q100 -14 120 4 Q138 -8 152 6 Q164 22 146 30 L142 56 Q100 44 58 56Z', '#fff'),
    visor: f => p('M48 62 Q52 36 100 36 Q148 36 152 62 Q100 48 48 62Z', f) + p('M44 62 Q100 44 156 62 Q160 76 150 74 Q100 58 50 74 Q40 74 44 62Z', '#fff'),
    straw: f => p('M62 50 Q62 10 100 10 Q138 10 138 50Z', f) + p('M22 60 Q100 26 178 60 Q160 72 100 60 Q40 72 22 60Z', f) + ln('M63 44 Q100 32 137 44', 7, '#d9608a'),
    akubra: f => p('M60 50 Q58 12 80 14 Q100 22 120 14 Q142 12 140 50Z', f) + p('M20 56 Q60 38 100 40 Q140 38 180 56 Q172 72 140 62 Q100 54 60 62 Q28 72 20 56Z', f) + ln('M61 42 Q100 34 139 42', 7, '#5b3b25'),
    police: () => p('M46 48 Q48 14 100 14 Q152 14 154 48 Q100 36 46 48Z', '#2f4a7d') + p('M52 48 Q100 36 148 48 L150 62 Q100 48 50 62Z', '#22355c') + c(100, 32, 8, '#ffd45e', 3)
  };
  function person(o) {
    const sk = o.skin || '#f7d3b5', hr = (HAIR[o.hair || 'short'] || HAIR.short)(o.hairc || '#3a2a2a');
    const top = o.top || '#6f9fd8', legs = o.legs || '#4d5a80', shoe = o.shoe || '#5b3b35';
    const arm = (s, up) => up
      ? `<g class="wave">${p(s > 0 ? 'M140 150 Q168 140 170 112 L186 116 Q186 156 146 176Z' : 'M60 150 Q32 140 30 112 L14 116 Q14 156 54 176Z', top)}${c(s > 0 ? 178 : 22, 106, 11, sk)}</g>`
      : `<g class="parm${s > 0 ? 1 : 0}">` + p(s > 0 ? 'M136 142 Q164 150 164 188 L148 190 Q148 172 134 168Z' : 'M64 142 Q36 150 36 188 L52 190 Q52 172 66 168Z', top) + c(s > 0 ? 156 : 44, 195, 10, sk) + '</g>';
    const body = o.dress ? p('M66 134 Q100 122 134 134 L152 218 Q100 232 48 218Z', top) : p('M64 138 Q100 124 136 138 L142 212 Q100 222 58 212Z', top);
    const leg = o.dress ? [[74, 78], [109, 122]].map(([x, f], i) => `<g class="lg${i}">` + rr(x, 214, 17, 26, 6, sk) + el(f, 243, 19, 9, shoe) + '</g>').join('') : [[66, 78], [104, 122]].map(([x, f], i) => `<g class="lg${i}">` + rr(x, 206, 30, 34, 8, legs) + el(f, 243, 19, 9, shoe) + '</g>').join('');
    return hr[0] + leg + arm(-1, o.wave === -1) + (o.behind || '') + body + (o.on || '') + arm(1, o.wave === 1)
      + c(47, 90, 10, sk) + c(153, 90, 10, sk)
      + p('M48 84 Q48 34 100 34 Q152 34 152 84 Q152 138 100 138 Q48 138 48 84Z', sk) + cheeks(100, 106, 33)
      + (o.beard ? p('M49 88 Q56 102 74 98 Q100 88 126 98 Q144 102 151 88 Q156 146 100 150 Q44 146 49 88Z', o.beard) : '')
      + hr[1] + (o.wrinkle ? ln('M58 98 l-7 4 M142 98 l7 4', 2.5, '#c58e72') : '')
      + eyes(100, 88, 21) + '<g class="br">' + ln('M74 73 q7 -5 13 -1 M113 72 q7 -4 13 1', 3.5, o.brow || o.hairc || INK) + '</g>'
      + (o.glasses ? `<g fill="#fff" fill-opacity=".35" stroke="${o.glasses}" stroke-width="4"><circle cx="79" cy="88" r="16"/><circle cx="121" cy="88" r="16"/><path d="M95 86 q5 -4 10 0" fill="none"/></g>` : '')
      + ln('M98 98 q3 4 6 0', 3, '#c47d62') + mouth(100, o.beard ? 114 : 112) + (o.tache ? p('M72 108 Q86 96 100 106 Q114 96 128 108 Q114 116 100 111 Q86 116 72 108Z', o.tache, 3) : '')
      + (o.hat ? '<g class="phat">' + HATS[o.hat](o.hatc || '#d9534f') + '</g>' : '') + (o.front || '');
  }
  const apron = (f, s = '') => p('M74 146 L126 146 L132 206 Q100 216 68 206Z', f) + ln('M74 146 Q72 136 78 131 M126 146 Q128 136 122 131', 4, f) + s;
  const dots = f => [[78, 152], [100, 146], [122, 153], [88, 170], [112, 171], [72, 190], [98, 190], [126, 191]].map(q => dot(q[0], q[1], 4, f)).join('');
  const checks = f => `<g opacity=".5">${ln('M78 134 V214 M100 130 V216 M122 134 V214 M62 154 H138 M60 176 H140 M59 198 H141', 5, f)}</g>`;

  // Dogs share a body that faces you, sitting. ear: 'flop' | 'up'
  const dog = o => p('M150 214 Q190 206 182 168 Q178 156 170 164 Q172 190 146 194Z', o.f) + p('M62 172 Q56 246 74 248 L132 248 Q150 246 140 172Z', o.f) + oval(101, 206, 22, 28, o.belly) + el(80, 245, 17, 9, o.f) + el(122, 245, 17, 9, o.f)
    + (o.ear === 'up' ? p('M58 84 L42 22 L88 54Z', o.f) + p('M142 84 L158 22 L112 54Z', o.f) + flat('M60 72 L52 38 L76 56Z', '#f4a9a9') + flat('M140 72 L148 38 L124 56Z', '#f4a9a9') : '')
    + p('M46 104 Q44 48 100 48 Q156 48 154 104 Q152 168 100 168 Q48 168 46 104Z', o.f) + (o.patch ? flat('M104 50 Q152 52 152 100 Q150 118 130 118 Q106 112 104 50Z', o.patch) : '')
    + (o.ear === 'flop' ? p('M56 62 Q24 62 26 116 Q30 142 48 134 Q60 108 66 74Z', o.e) + p('M144 62 Q176 62 174 116 Q170 142 152 134 Q140 108 134 74Z', o.e) : '')
    + el(100, 130, 32, 25, o.belly) + eyes(100, 100, 24, 7) + p('M88 116 Q100 108 112 116 Q110 128 100 130 Q90 128 88 116Z', INK) + mouth(100, 136, 12) + (o.on || '');

  const F = {
    /* Butterfly: the toy — pink curls, a bobble, wing ears, fluffy ear puffs, a cage skirt. */
    bf: { v: '4 0 192 256', art:
      p('M74 40 Q34 34 20 2 Q66 0 90 32Z', '#fdeef2') + p('M126 40 Q166 34 180 2 Q134 0 110 32Z', '#fdeef2') + ln('M40 14 Q60 18 78 34 M160 14 Q140 18 122 34', 2.5, '#e6a9bd')
      + `<g class="flutter">${p('M62 160 Q18 150 8 112 Q46 104 74 140Z', '#ffe1ea')}${p('M138 160 Q182 150 192 112 Q154 104 126 140Z', '#ffe1ea')}${ln('M22 122 Q44 128 62 148 M178 122 Q156 128 138 148', 2.5, '#e6a9bd')}</g>`
      + rr(78, 206, 16, 36, 7, '#fff1f4') + rr(106, 206, 16, 36, 7, '#fff1f4') + el(84, 244, 17, 8, '#f3a9c1') + el(116, 244, 17, 8, '#f3a9c1')
      + p('M78 136 Q100 128 122 136 L128 184 L72 184Z', '#f6bccd') + p('M72 158 Q100 148 128 158 Q152 186 154 216 Q100 236 46 216 Q48 186 72 158Z', '#fbd6e0')
      + ln('M62 176 Q100 188 138 176 M51 198 Q100 214 149 198 M84 156 Q72 186 70 222 M100 153 V228 M116 156 Q128 186 130 222', 4, '#d9839f')
      + ln('M100 30 V16', 5) + c(100, 12, 9, '#f7a8c0') + c(40, 92, 19, '#ffd9e3') + c(160, 92, 19, '#ffd9e3')
      + p('M46 90 Q40 26 100 26 Q160 26 154 90 Q152 140 100 140 Q48 140 46 90Z', '#f8c3d2') + p('M58 92 Q58 66 80 56 Q94 66 100 52 Q108 66 122 56 Q142 66 142 92 Q140 134 100 134 Q60 134 58 92Z', '#fff0ea')
      + ln('M100 30 Q99 42 100 52 M74 38 Q64 50 62 66 M126 38 Q136 50 138 66', 3, '#dc8ea8') + cheeks(100, 112, 28, '#ff8fb0')
      + `<g class="ey" data-f="100 95 21 8">${el(79, 95, 11, 13, '#fff', 3)}${el(121, 95, 11, 13, '#fff', 3)}${oval(80, 97, 8, 10, '#7fb2ea')}${oval(120, 97, 8, 10, '#7fb2ea')}${dot(80, 98, 4)}${dot(120, 98, 4)}${dot(83, 92, 3, '#fff')}${dot(123, 92, 3, '#fff')}${ln('M66 86 Q78 76 91 86 M109 86 Q122 76 134 86', 4)}</g>` + mouth(100, 115, 8) },
    /* 包包 the soup dumpling */
    chess: { v: '0 90 200 166', head: '20 110 160 130', art: p('M34 246 L48 176 H152 L166 246Z', '#b9b3a8') + el(100, 172, 96, 26, '#d6d0c4') + p('M44 172 L60 156 H140 L156 172 L146 186 H54Z', '#e8c48a', 3) + ln('M50 172 H150 M56 164 H144 M54 180 H148 M72 156 L62 186 M100 156 V186 M128 156 L138 186', 1.6) + [[66, 168, '#c0392b'], [90, 162, '#2f2a3a'], [112, 176, '#c0392b'], [134, 166, '#2f2a3a'], [84, 180, '#2f2a3a']].map(q => el(q[0], q[1], 9, 6, '#fff3dc', 2.5) + el(q[0], q[1] - 1, 4, 2.4, q[2], 0)).join('') },
    bao: { v: '0 40 200 216', head: '20 60 160 160', art:
      `<g class="steam">${ln('M76 66 q-8 -10 0 -18 M100 60 q-8 -10 0 -18 M124 66 q-8 -10 0 -18', 5, '#ffffffcc')}</g>` + el(72, 243, 18, 9, '#e8a15c') + el(128, 243, 18, 9, '#e8a15c')
      + ln('M24 172 Q8 164 10 146 M176 172 Q192 164 190 146', 9) + ln('M24 172 Q8 164 10 146 M176 172 Q192 164 190 146', 4, '#fff6e6')
      + p('M18 184 Q14 122 70 102 Q84 96 88 78 Q100 70 112 78 Q116 96 130 102 Q186 122 182 184 Q182 240 100 240 Q18 240 18 184Z', '#fff6e6') + flat('M26 196 Q34 232 100 234 Q166 232 174 196 Q160 220 100 220 Q40 220 26 196Z', '#f0d9b4')
      + ln('M90 84 Q74 112 48 124 M97 82 Q90 112 78 126 M103 82 Q110 112 122 126 M110 84 Q126 112 152 124', 3.5, '#d3b184') + cheeks(100, 182, 46) + eyes(100, 162, 26, 8) + mouth(100, 180, 13) + '<g class="br">' + ln('M66 144 l16 5 M134 144 l-16 5', 4) + '</g>' },
    /* Captain Cocoa: a choc bar in a cape */
    cocoa: { v: '0 0 200 256', head: '34 20 132 132', art:
      `<g class="flutter">${p('M58 74 Q6 130 10 222 Q30 208 44 222 Q60 206 78 220 L122 220 Q140 206 156 222 Q170 208 190 222 Q194 130 142 74Z', '#e5484d')}</g>` + rr(72, 214, 18, 28, 7, '#6b3f2a') + rr(110, 214, 18, 28, 7, '#6b3f2a') + el(78, 244, 18, 8, '#e5484d') + el(122, 244, 18, 8, '#e5484d')
      + p('M54 26 Q54 16 64 18 L82 12 L96 20 L114 12 L134 18 Q146 16 146 28 L146 176 L54 176Z', '#7b4a30') + ln('M100 24 V80 M58 130 H142', 4, '#5a3120') + flat('M62 28 H94 V34 H68 V58 H62Z M108 28 H138 V34 H114 V52 H108Z', '#a06a48')
      + p('M50 150 L62 142 L74 150 L86 142 L100 150 L114 142 L126 150 L138 142 L150 150 L150 220 Q100 228 50 220Z', '#d9e3ee') + p('M52 172 H148 V204 H52Z', '#e5484d') + `<text x="100" y="196" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#fff">CHOC</text>`
      + ln('M50 116 Q24 122 30 146 M150 116 Q178 112 178 86', 11) + ln('M50 116 Q24 122 30 146 M150 116 Q178 112 178 86', 5, '#7b4a30') + c(178, 80, 9, '#fff') + c(30, 150, 9, '#fff')
      + p('M56 74 Q100 60 144 74 Q146 104 124 104 Q108 104 100 92 Q92 104 76 104 Q54 104 56 74Z', '#e5484d') + `<g class="ey" data-f="100 87 21 7.5">${el(79, 86, 11, 11, '#fff', 3)}${el(121, 86, 11, 11, '#fff', 3)}${dot(81, 87, 5)}${dot(119, 87, 5)}</g>` + mouth(100, 116, 14) },
    /* Baron von Broccoli */
    baron: { v: '0 0 200 256', head: '26 24 148 148', art:
      p('M58 158 Q20 200 26 244 L174 244 Q180 200 142 158Z', '#4b3a6b') + rr(76, 160, 48, 84, 16, '#a9d46f') + el(76, 245, 19, 9, '#2b2140') + el(124, 245, 19, 9, '#2b2140')
      + p('M58 96 Q56 172 100 172 Q144 172 142 96Z', '#b9df80') + [[52, 76, 28], [148, 76, 28], [74, 46, 30], [126, 46, 30], [100, 34, 27]].map(q => c(q[0], q[1], q[2], '#4f9d49')).join('') + flat('M44 84 Q50 40 100 34 Q150 40 156 84 Q128 98 100 86 Q72 98 44 84Z', '#4f9d49') + ln('M46 96 Q62 102 74 90 Q88 98 100 88 Q112 98 126 90 Q138 102 154 96', 4)
      + [[60, 62], [84, 40], [112, 30], [138, 58], [98, 60], [122, 70]].map(q => dot(q[0], q[1], 5, '#86c96f')).join('')
      + eyes(100, 118, 20, 6.5) + '<g class="br">' + ln('M66 100 L90 108 M134 100 L110 108', 6) + '</g>' + `<circle cx="121" cy="118" r="17" fill="#fff" fill-opacity=".3" stroke="#e0b13c" stroke-width="5"/>` + ln('M136 126 Q148 146 140 166', 2.5, '#e0b13c')
      + mouth(100, 146, 10) + p('M100 138 Q84 128 72 140 Q62 146 58 134 Q58 152 76 150 Q92 150 100 142 Q108 150 124 150 Q142 152 142 134 Q138 146 128 140 Q116 128 100 138Z', '#2f5e2d', 3) + p('M84 176 L100 184 L116 176 L116 194 L100 186 L84 194Z', '#e5484d', 3) },
    granny: { v: '0 30 200 226', head: '20 54 160 160', art:
      el(76, 244, 17, 8, '#7a4c36') + el(124, 244, 17, 8, '#7a4c36') + ln('M100 78 Q98 58 110 44', 7, '#7a4c36') + p('M108 58 Q130 36 154 46 Q142 70 110 64Z', '#6cb04e') + p('M100 82 Q70 58 38 82 Q6 114 26 178 Q46 238 84 236 Q100 230 116 236 Q154 238 174 178 Q194 114 162 82 Q130 58 100 82Z', '#a8d65c') + flat('M42 98 Q28 116 32 144 Q38 114 60 94Z', '#d8f2a0')
      + eyes(100, 144, 28, 7) + '<g class="br">' + ln('M56 122 Q70 116 84 128 M144 122 Q130 116 116 128', 6, '#55762f') + '</g>' + `<g fill="#fff" fill-opacity=".35" stroke="#8a4fa0" stroke-width="5"><circle cx="72" cy="146" r="20"/><circle cx="128" cy="146" r="20"/><path d="M92 144 q8 -6 16 0" fill="none"/></g>` + mouth(100, 184, 12) + cheeks(100, 178, 48, '#e8a53c') },
    /* Pip: a sausage dog, side on. He is VERY long. */
    pip: { v: '0 60 330 196', head: '4 68 150 150', art:
      p('M300 160 Q330 140 322 108 Q312 110 308 126 Q300 142 284 146Z', '#a9683c') + rr(120, 204, 22, 42, 9, '#8f5530') + rr(264, 204, 22, 42, 9, '#8f5530') + p('M96 146 Q200 128 292 142 Q316 152 310 188 Q304 222 270 220 L120 220 Q90 214 88 180Z', '#a9683c') + flat('M112 204 Q200 214 290 202 Q286 218 268 217 L122 217Z', '#d99a63') + rr(100, 206, 22, 40, 9, '#a9683c') + rr(284, 206, 22, 40, 9, '#a9683c')
      + p('M134 146 Q176 136 214 141 L210 212 Q170 218 128 210Z', '#6f8fbf') + ln('M150 144 V212 M172 141 V214 M194 140 V213 M132 164 H212 M130 188 H211', 3, '#4d6b9a')
      + p('M38 124 Q38 82 84 82 Q132 82 130 130 Q128 172 86 172 Q58 174 46 160 Q14 164 10 146 Q10 130 38 124Z', '#a9683c') + flat('M12 146 Q14 160 46 158 Q62 172 86 169 Q72 160 60 148Z', '#d99a63') + el(16, 136, 11, 9, INK, 0)
      + p('M104 92 Q144 96 142 144 Q138 172 120 164 Q104 140 98 110Z', '#7f4824') + `<g class="ey" data-f="66 116 0 7">${oval(66, 116, 7, 9, INK)}${dot(68, 112, 2.6, '#fff')}</g>` + `<g class="mc" data-f="40 156 14">${ln('M22 156 Q40 166 56 156')}</g><g class="mo">${p('M22 152 Q42 158 58 150 Q56 176 38 174 Q24 170 22 152Z', '#a8324e', 3)}</g>`
      + p('M46 92 Q46 58 88 60 Q124 64 124 96 Q84 80 46 92Z', '#c9b38a') + p('M30 98 Q60 80 128 98 Q134 104 126 106 Q80 92 40 106 Q26 106 30 98Z', '#b09a70') },
    goldie: { v: '14 34 180 222', head: '24 44 152 152', art: dog({ f: '#f0b855', e: '#d99632', belly: '#ffe6b3', ear: 'flop', on: p('M62 162 Q100 178 138 162 L136 176 Q100 192 64 176Z', '#e5484d') + c(100, 184, 8, '#ffd45e') }) },
    biscuit: { v: '14 34 180 222', head: '24 44 152 152', art: dog({ f: '#fff7ea', e: '#a9683c', belly: '#fff', ear: 'flop', patch: '#c98a55', on: p('M62 164 L138 164 L144 222 Q100 232 56 222Z', '#2f4a7d') + `<text x="100" y="204" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="24" fill="#fff">SNIFF</text>` }) },
    tiny: { v: '14 10 180 246', head: '24 14 152 160', art: dog({ f: '#e9c79c', e: '#e9c79c', belly: '#fff3df', ear: 'up', on: p('M64 162 Q100 176 136 162 L134 174 Q100 188 66 174Z', '#7a57b5') + p('M100 172 l5 9 10 1 -7 7 2 10 -10 -5 -10 5 2 -10 -7 -7 10 -1Z', '#ffd45e', 3) }) },
    fifi: { v: '4 0 192 256', head: '20 14 160 160', art:
      c(170, 176, 17, '#f7c9e0') + ln('M146 206 Q160 200 166 190', 8) + p('M66 164 Q60 240 76 246 L126 246 Q142 240 134 164Z', '#fbe3ef') + c(74, 236, 16, '#f7c9e0') + c(126, 236, 16, '#f7c9e0') + [[70, 176], [100, 184], [130, 176]].map(q => c(q[0], q[1], 19, '#f7c9e0')).join('')
      + [[38, 110], [162, 110], [34, 134], [166, 134]].map(q => c(q[0], q[1], 21, '#f7c9e0')).join('') + p('M52 104 Q52 60 100 60 Q148 60 148 104 Q146 164 100 164 Q54 164 52 104Z', '#fbe3ef') + [[62, 52], [138, 52], [82, 30], [118, 30], [100, 50]].map(q => c(q[0], q[1], 23, '#f7c9e0')).join('')
      + p('M100 26 L78 12 L78 40Z', '#e5484d') + p('M100 26 L122 12 L122 40Z', '#e5484d') + c(100, 26, 7, '#ffd45e') + eyes(100, 104, 22, 7) + ln('M66 92 l-9 -6 M134 92 l9 -6', 4) + el(100, 124, 10, 8, INK, 0) + mouth(100, 136, 11) + cheeks(100, 126, 34) },
    mochi: { v: '10 24 184 232', head: '24 34 152 152', art:
      p('M144 230 Q196 226 184 174 Q178 156 166 168 Q174 204 138 208Z', '#f3efe8') + p('M58 164 Q48 246 70 248 L132 248 Q154 246 142 164Z', '#f3efe8') + flat('M118 170 Q142 176 144 214 Q130 216 122 200Z', '#e59a4d') + el(80, 246, 16, 8, '#f3efe8') + el(120, 246, 16, 8, '#f3efe8')
      + p('M50 96 L46 40 L86 66Z', '#5c5160') + p('M150 96 L154 40 L114 66Z', '#e59a4d') + p('M46 112 Q46 62 100 62 Q154 62 154 112 Q152 164 100 164 Q48 164 46 112Z', '#f3efe8') + flat('M104 64 Q150 68 152 108 Q132 112 118 94Z', '#e59a4d') + flat('M96 64 Q52 68 48 108 Q66 108 82 94Z', '#5c5160')
      + `<g class="ey" data-f="100 114 24 7">${el(76, 114, 11, 9, '#cfe48a', 3)}${el(124, 114, 11, 9, '#cfe48a', 3)}${oval(76, 114, 3, 7, INK)}${oval(124, 114, 3, 7, INK)}</g>` + p('M94 126 H106 L100 133Z', '#f08aa0', 3) + mouth(100, 138, 9) + ln('M58 130 L30 124 M58 138 L30 142 M142 130 L170 124 M142 138 L170 142', 3) },
    gary: { v: '0 40 220 216', head: '40 46 130 130', art:
      ln('M92 212 V244 M124 212 V244', 7, '#f0a03c') + ln('M78 246 H100 M112 246 H136', 8, '#f0a03c') + p('M66 130 Q60 216 112 218 Q176 218 214 176 Q184 178 166 158 Q152 128 146 104Z', '#fff') + p('M112 158 Q160 152 210 178 Q172 206 130 196 Q108 184 112 158Z', '#aab6c4') + flat('M188 176 L212 178 L186 190Z', INK)
      + c(108, 98, 42, '#fff') + `<g class="ey" data-f="111 91 15 7">${el(96, 90, 10, 12, '#ffe27a', 3)}${el(126, 90, 10, 12, '#ffe27a', 3)}${dot(97, 92, 4.5)}${dot(125, 92, 4.5)}</g>` + '<g class="br">' + ln('M80 74 L102 82 M142 74 L120 82', 6) + '</g>'
      + `<g class="mc">${p('M84 108 Q60 104 46 116 Q58 126 92 122 Z', '#f0a03c')}</g><g class="mo">${p('M84 104 Q58 96 44 104 Q58 114 92 114Z', '#f0a03c')}${p('M90 116 Q66 116 54 128 Q74 134 96 124Z', '#e08a2a')}</g>` },
    kev: { v: '-10 10 220 246', head: '10 14 150 150', art:
      ln('M96 214 V244 M128 214 V244', 7, '#e08a5a') + ln('M82 246 H104 M116 246 H140', 8, '#e08a5a') + p('M78 128 Q56 218 112 220 Q180 220 206 178 Q180 176 168 156 Q150 130 142 96Z', '#fff') + p('M118 158 Q164 152 206 178 Q172 208 132 198 Q112 184 118 158Z', '#4a4552')
      + p('M94 140 Q84 92 92 70 L138 70 Q146 110 140 140Z', '#fff') + c(114, 62, 32, '#fff') + `<g class="ey" data-f="102 57 0 7">${el(102, 56, 9, 11, '#ffe27a', 3)}${dot(102, 58, 4.5)}</g>`
      + p('M96 72 L-4 92 Q10 150 70 146 Q100 138 98 96Z', '#f6b5a0') + `<g class="mc">${p('M98 66 Q40 68 -8 90 Q40 92 98 86Z', '#f3a9a0')}</g><g class="mo">${p('M98 62 Q44 46 -4 58 Q44 72 98 82Z', '#f3a9a0')}</g>` + '<g class="br">' + ln('M118 26 l4 -14 M126 30 l10 -10', 4) + '</g>' },
    alarm: { v: '0 40 200 216', head: '20 50 160 160', art:
      ln('M36 78 L16 62 M164 78 L184 62 M100 56 V34', 8, '#f0a03c') + p('M48 170 V120 Q48 68 100 68 Q152 68 152 120 V170Z', '#e5484d') + flat('M64 116 Q66 86 94 82 Q78 96 78 130 L66 132Z', '#ff9a8f') + rr(34, 168, 132, 30, 10, '#5b6c8c') + eyes(100, 122, 20) + mouth(100, 142, 13) },
    ringer: { v: '0 40 200 216', head: '20 50 160 160', art:
      ln('M34 92 Q20 122 34 152 M166 92 Q180 122 166 152', 7, '#f0a03c') + rr(56, 56, 88, 148, 18, '#7b68b5') + rr(66, 72, 68, 80, 8, '#dff3e6') + eyes(100, 104, 17) + mouth(100, 124, 11) + [0, 1, 2].map(i => dot(80 + i * 20, 168, 5, '#fff') + dot(80 + i * 20, 184, 5, '#fff')).join('') },
    button: { v: '0 40 200 216', head: '20 50 160 160', art:
      c(100, 130, 66, '#e0b13c') + c(100, 130, 48, '#ffd45e') + eyes(100, 122, 18) + mouth(100, 142, 12) + ln('M58 88 Q76 72 98 72', 6, '#fff3c4') },
    pa: { v: '0 40 200 216', head: '20 50 160 160', art:
      rr(92, 170, 16, 72, 5, '#8792a5') + el(100, 245, 44, 9, '#8792a5') + rr(32, 72, 136, 104, 22, '#5b7fb5') + c(100, 124, 40, '#2c3e66') + c(100, 124, 25, '#8fb0dd') + eyes(100, 118, 11, 5) + mouth(100, 130, 8) + ln('M18 98 Q4 124 18 150 M182 98 Q196 124 182 150', 6, '#f0a03c') },

    mack: { art: person({ skin: '#f6d0b0', hair: 'short', hairc: '#33272b', beard: '#33272b', top: '#f2f2ee', legs: '#4d5a80', on: apron('#3f8f63', `<text x="100" y="186" text-anchor="middle" font-size="26">🍫</text>`), wave: 1 }) },
    gaz: { art: person({ skin: '#f3c49d', hair: 'none', brow: '#8a5a33', tache: '#8a5a33', top: '#ffcf3f', legs: '#5b6c8c', on: ln('M100 130 V216', 4) + ln('M62 176 H138', 9, '#f3f3f3'), front: `<g fill="#33304a" stroke="${INK}" stroke-width="4"><path d="M58 50 h38 q0 20 -18 20 q-18 0 -20 -20Z M104 50 h38 q-2 20 -20 20 q-18 0 -18 -20Z"/></g>` }) },
    ama: { art: person({ hair: 'bun', hairc: '#b9b4bf', skin: '#f6d2b2', wrinkle: 1, top: '#8e5aa8', legs: '#5a4668', on: dots('#ffd3e6') + ln('M100 130 V216', 3), wave: 1, front: c(100, 40, 0, '#fff') }) },
    agong: { art: person({ hair: 'sides', hairc: '#e8e6ea', brow: '#cfcbd4', skin: '#f3cda9', wrinkle: 1, glasses: '#6b4a34', top: '#5f8f8a', legs: '#8a7a64', on: p('M88 131 L100 150 L112 131Z', '#fff') + ln('M100 150 V216', 3) }) },
    lin: { art: person({ hair: 'bob', hairc: '#3a2630', hat: 'visor', hatc: '#58a86a', top: '#fff3d6', legs: '#5a6a4c', on: apron('#58a86a', `<text x="100" y="188" text-anchor="middle" font-size="28">🧋</text>`), wave: 1 }) },
    chen: { art: person({ hair: 'spiky', hairc: '#2b2430', top: '#f5f5f0', legs: '#3f4a66', on: p('M66 137 L90 130 L92 214 L58 212Z', '#3f9b6b') + p('M134 137 L110 130 L108 214 L142 212Z', '#3f9b6b') + ln('M62 180 L91 181 M109 181 L139 180', 7, '#f08a3c'), wave: -1 }) },
    chou: { art: person({ hair: 'short', hairc: '#2d2329', hat: 'chef', tache: '#2d2329', skin: '#f0c49c', top: '#fff', legs: '#4a4a58', on: ln('M90 146 V206 M110 146 V206', 0.1) + dot(90, 156, 4) + dot(110, 156, 4) + dot(90, 178, 4) + dot(110, 178, 4) + p('M78 134 Q100 150 122 134 L112 150 L100 144 L88 150Z', '#e5484d', 3) }) },
    yuki: { art: person({ hair: 'long', hairc: '#4a2f36', skin: '#fbdcc6', dress: 1, top: '#f38fb0', shoe: '#e5484d', on: dots('#fff') + ln('M74 134 Q100 176 126 134', 4) + rr(80, 160, 40, 28, 6, '#3f4a66') + c(100, 174, 9, '#9fc6ee') }) },
    shane: { art: person({ hair: 'spiky', hairc: '#c98a3c', hat: 'cap', hatc: '#e5484d', top: '#fff', legs: '#4d5a80', on: apron('#e5484d', `<text x="100" y="188" text-anchor="middle" font-size="28">🍔</text>`), wave: 1 }) },
    nev: { art: person({ hair: 'short', hairc: '#b9773a', hat: 'cap', hatc: '#f28fb1', top: '#fff', legs: '#5a7fae', on: apron('#f28fb1', `<text x="100" y="188" text-anchor="middle" font-size="28">🍦</text>`), wave: 1 }) },
    trish: { art: person({ hair: 'bob', hairc: '#6b3f2a', hat: 'cap', hatc: '#2f6d4b', skin: '#e2b088', top: '#3f8f63', legs: '#3f4a66', on: ln('M100 132 V216', 3) + rr(110, 150, 26, 14, 3, '#f6d873'), wave: 1 }) },
    huang: { art: person({ hair: 'short', hairc: '#241d26', hat: 'cap', hatc: '#f2b84b', top: '#f28a3c', legs: '#4a5568', on: rr(66, 168, 68, 9, 2, '#fff7b0') + rr(66, 190, 68, 9, 2, '#fff7b0'), wave: -1 }) },
    zhang: { art: person({ hair: 'bun', hairc: '#241d26', top: '#d9362f', legs: '#33304a', on: ln('M100 130 V216', 3, '#ffd45e') + ln('M86 138 Q100 150 114 138', 4, '#ffd45e') + rr(108, 160, 22, 28, 3, '#fff'), wave: -1 }) },
    rosa: { art: person({ skin: '#e9b48c', hair: 'waves', hairc: '#2b1d22', dress: 1, top: '#d9362f', shoe: '#33291f', on: dots('#fff'), front: c(146, 50, 11, '#ff6b7e') + c(146, 50, 4, '#ffd45e', 2), wave: 1 }) },
    ma: { art: person({ hair: 'waves', hairc: '#3a2630', top: '#e0892f', legs: '#4a4a58', on: p('M74 134 Q100 158 126 134 L126 150 Q100 170 74 150Z', '#e5484d'), wave: 1 }) },
    long: { art: person({ hair: 'short', hairc: '#241d26', top: '#3f9b6b', legs: '#3f4a66', on: ln('M100 130 V216', 4) + [150, 176, 200].map(y => dot(108, y, 4, '#ffd45e')).join('') + p('M70 132 Q100 154 130 132 L132 146 Q100 168 68 146Z', '#ffd45e'), wave: 1 }) },
    liu: { art: person({ hair: 'spiky', hairc: '#2b2430', top: '#fff', legs: '#33304a', on: p('M66 137 L90 130 L92 214 L58 212Z', '#8e2f3c') + p('M134 137 L110 130 L108 214 L142 212Z', '#8e2f3c') + p('M100 142 l-13 -7 v14z M100 142 l13 -7 v14z', '#33304a', 3), wave: -1 }) },
    guide: { art: person({ hair: 'pony', hairc: '#3a2630', hat: 'cap', hatc: '#c9913c', top: '#d9c08a', legs: '#7a6a4c', on: rr(84, 164, 32, 22, 4, '#fff') + ln('M90 172 H110 M90 179 H104', 3), wave: 1 }) },
    kenji: { art: person({ hair: 'spiky', hairc: '#2b2430', skin: '#fbdcc6', hat: 'cap', hatc: '#4f8fe0', top: '#ffd45e', legs: '#4f8fe0', on: ln('M60 158 H140 M59 182 H141', 7, '#fff'), wave: 1 }) },
    wang: { art: person({ hair: 'short', hairc: '#4a4048', beard: '#4a4048', skin: '#e9b98f', top: '#e8eef4', legs: '#4d5a70', on: apron('#3d76b5', `<text x="100" y="188" text-anchor="middle" font-size="28">🐟</text>`), wave: 1 }) },
    hua: { art: person({ hair: 'bob', hairc: '#4a2c2a', hat: 'straw', hatc: '#f2d38a', top: '#f59ab8', legs: '#6b8a57', on: apron('#fff4dc', dots('#e5628c')), front: `<text x="32" y="196" font-size="40">💐</text>` }) },
    celery: { art: person({ hair: 'bun', hairc: '#f0edf0', brow: '#c9c4cc', skin: '#f0c8a2', wrinkle: 1, glasses: '#8a4fa0', top: '#a5704c', legs: '#5b4a48', on: ln('M100 130 V216', 3), front: ln('M158 190 L170 118 M160 190 L182 122 M156 190 L156 116', 9) + ln('M158 190 L170 118 M160 190 L182 122 M156 190 L156 116', 5, '#a5d468') + c(156, 112, 10, '#5fae4a') + c(172, 110, 11, '#5fae4a') + c(186, 118, 9, '#5fae4a') }) },
    horn: { art: person({ hair: 'bob', hairc: '#3a2630', hat: 'visor', hatc: '#c9713c', top: '#fff3d6', legs: '#5a4a5c', on: apron('#c9713c', `<text x="100" y="188" text-anchor="middle" font-size="28">🥐</text>`), wave: 1 }) },
    cai: { art: person({ hair: 'curly', hairc: '#5b4450', skin: '#f3cda9', top: '#7fb857', legs: '#6a5a4a', on: apron('#f7d76c', `<text x="100" y="188" text-anchor="middle" font-size="28">🥬</text>`), wave: -1 }) },
    lady: { art: person({ hair: 'bob', hairc: '#2f2530', skin: '#f8d6bb', glasses: '#c2416b', top: '#4a5f8f', legs: '#2f3b5c', on: p('M84 131 L100 164 L116 131Z', '#fff') + ln('M84 131 L100 170 L116 131', 4), wave: 1 }) },
    officer: { art: person({ hair: 'bob', hairc: '#2c2024', skin: '#c58a5e', hat: 'police', top: '#8fb3df', legs: '#22355c', on: ln('M100 130 V216', 3) + p('M72 156 l12 -3 v13 q-6 6 -12 0Z', '#ffd45e', 3) }) },
    kylie: { art: person({ hair: 'pony', hairc: '#f2c65a', brow: '#c9973a', skin: '#efbe92', top: '#ffd02e', legs: '#e5484d', on: p('M59 188 Q100 198 141 188 L142 212 Q100 222 58 212Z', '#e5484d') + ln('M84 134 Q92 164 100 168 Q108 164 116 134', 3) + c(100, 172, 7, '#dfe6ee'), wave: 1 }) },
    bmama: { art: person({ hair: 'waves', hairc: '#cfc8cc', brow: '#a79fa6', skin: '#efc39b', wrinkle: 1, dress: 1, top: '#e5575d', shoe: '#7a3a3a', on: dots('#fff'), wave: 1, front: c(44, 104, 4, '#ffd45e', 2.5) + c(156, 104, 4, '#ffd45e', 2.5) }) },
    // Dusty: a hat a lot bigger than Grandad's, a red scarf, a star on the belt. Could be anybody.
    dusty: { v: '-22 -52 244 308', head: '4 -34 192 192', art: person({ hair: 'short', hairc: '#b5672f', skin: '#f2c49c', top: '#4f8fc7', legs: '#3f5f94', shoe: '#8a5a33', on: checks('#dcecf8') + rr(60, 203, 80, 10, 4, '#6a4630'),
      front: p('M62 130 Q100 146 138 130 L130 150 Q116 158 104 176 Q92 158 70 150Z', '#e5484d') + dot(86, 146, 3, '#fff') + dot(104, 156, 3, '#fff') + dot(120, 146, 3, '#fff') + c(100, 208, 9, '#ffd45e', 3)
        + p('M46 46 Q38 -40 70 -42 Q100 -22 130 -42 Q162 -40 154 46Z', '#e3c08a') + p('M-16 26 Q-12 48 40 44 Q100 30 160 44 Q212 48 216 26 Q222 62 168 66 Q100 50 32 66 Q-22 62 -16 26Z', '#e3c08a') + ln('M47 34 Q100 20 153 34', 9, '#8a4a33') }) },
    grandad: { art: person({ hair: 'sides', hairc: '#e4dfda', brow: '#c9c0b8', skin: '#efbf98', wrinkle: 1, beard: '#efeae4', hat: 'akubra', hatc: '#a9794f', top: '#d5665a', legs: '#4f6c94', shoe: '#6a4630', on: checks('#7a2f2c') + ln('M80 134 L76 214 M120 134 L124 214', 7, '#4f6c94') }) },
    ruby: { art: person({ hair: 'pigtails', hairc: '#33222a', skin: '#c98d63', dress: 1, top: '#ff6f61', shoe: '#fff', on: ln('M60 196 Q100 208 140 196', 6, '#ffd45e'), front: '<g class="br">' + ln('M74 72 L90 79 M126 72 L110 79', 5) + '</g>' + c(46, 62, 6, '#ffd45e', 3) + c(154, 62, 6, '#ffd45e', 3) }) },
    anan: { art: person({ hair: 'bob', hairc: '#2b2430', skin: '#fbdcc6', dress: 1, top: '#5bb8a5', shoe: '#fff', on: ln('M60 196 Q100 208 140 196', 6, '#fff'), front: c(146, 52, 7, '#ff8fb0', 3) + c(132, 42, 7, '#ff8fb0', 3) }) },
    // Chapter 12: the two dragons, the castle, Bermeo
    perro1: { v: '14 34 180 222', head: '24 44 152 152', art: dog({ f: '#8a5a3c', e: '#6b432b', belly: '#f3dcc0', ear: 'flop', on: p('M62 162 Q100 178 138 162 L136 176 Q100 192 64 176Z', '#2f8f83') }) },
    perro2: { v: '14 10 180 246', head: '24 14 152 160', art: dog({ f: '#f7f3ee', e: '#f7f3ee', belly: '#fff', ear: 'up', patch: '#4a4552', on: p('M62 162 Q100 178 138 162 L136 176 Q100 192 64 176Z', '#e5484d') }) },
    bernie: { art: person({ skin: '#efc39b', hair: 'curly', hairc: '#d98a4a', brow: '#a8622e', wrinkle: 1, glasses: '#2f8f83', dress: 1, top: '#2fa39a', shoe: '#f3c04b', on: checks('#bdeee6') + ln('M74 134 Q100 166 126 134', 5, '#f3c04b') + c(100, 152, 6, '#f3c04b', 3), wave: 1 }) },
    barry: { art: person({ skin: '#f0bf98', hair: 'none', brow: '#7a4a2a', tache: '#7a4a2a', beard: '#7a4a2a', top: '#aeb8c6', legs: '#7d8796', shoe: '#5b6472', on: ln('M66 158 Q100 170 134 158 M62 184 Q100 196 138 184', 4) + p('M80 140 H120 V186 Q100 204 80 186Z', '#e5484d') + p('M100 148 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1Z', '#ffd45e', 3),
      front: p('M44 76 Q40 18 100 16 Q160 18 156 76 L146 74 Q142 50 100 50 Q58 50 54 74Z', '#c3ccd8') + p('M50 54 Q100 34 150 54 L148 64 Q100 46 52 64Z', '#9aa6b5') + p('M96 18 Q92 -14 124 -10 Q142 -2 134 12 Q120 4 106 18Z', '#e5484d') }) },
    patxi: { art: person({ skin: '#d9a072', hair: 'short', hairc: '#8f8a92', beard: '#d7d2d6', wrinkle: 1, top: '#2f4a7d', legs: '#f3c04b', shoe: '#f3c04b', on: ln('M62 156 H138 M60 178 H140 M59 200 H141', 6, '#fff'), front: p('M44 54 Q50 18 104 18 Q160 20 164 44 Q170 60 146 58 Q96 44 44 54Z', '#2b2430') + ln('M108 18 l4 -8', 5) }) },
    maite: { art: person({ skin: '#e9b48c', hair: 'bun', hairc: '#33222a', top: '#e8eef4', legs: '#4d5a70', on: apron('#e0a12f', `<text x="100" y="190" text-anchor="middle" font-size="28">🥫</text>`), wave: -1 }) },
    inaki: { art: person({ skin: '#e2ab82', hair: 'spiky', hairc: '#5b3b2a', brow: '#5b3b2a', tache: '#5b3b2a', top: '#3f6f5a', legs: '#33404f', on: ln('M100 130 V216', 3) + rr(108, 152, 24, 15, 3, '#ffd45e', 3) + c(76, 206, 9, '#c9a03c', 3) + ln('M76 214 v12 h7', 4, '#c9a03c'), hat: 'police' }) },
    polly: { art: person({ skin: '#8f5b3e', hair: 'pony', hairc: '#241a1c', top: '#fff', legs: '#3f4a66', on: apron('#8d5a3c', `<text x="100" y="188" text-anchor="middle" font-size="28">☕</text>`), wave: 1 }) },
    amei: { art: person({ skin: '#f8d6bb', hair: 'pigtails', hairc: '#2b2028', top: '#fff3d6', legs: '#5a4a5c', on: apron('#d9413a', `<text x="100" y="188" text-anchor="middle" font-size="28">🍤</text>`), wave: 1 }) },
    // The lion of a lion dance: a big head with a beard, a cloth, and four legs that belong to two men.
    shi: { v: '-20 -14 330 270', head: '4 -14 200 200', art: [[196, 1], [232, -1], [60, 1], [104, -1]].map(q => p(`M${q[0]} 186 h28 v52 h-28Z`, '#ffd45e', 4) + ln(`M${q[0] + 2} 202 h24 M${q[0] + 2} 216 h24`, 5, '#e5484d') + p(`M${q[0] - 5} 236 h38 v12 h-38Z`, '#33291f', 4)).join('') + p('M120 74 Q220 44 276 92 Q300 130 288 204 Q270 214 256 202 Q240 216 222 202 Q204 216 186 202 Q160 214 140 200Z', '#e5484d') + ln('M160 92 q30 30 0 60 M206 82 q30 34 0 76 M250 92 q26 34 0 72', 8, '#ffd45e') + p('M284 104 q26 -20 20 -44 q-26 6 -30 34Z', '#ffd45e', 4)
      + p('M30 92 Q22 22 100 16 Q178 22 170 92 Q178 150 142 166 H58 Q22 150 30 92Z', '#e5484d') + p('M80 22 Q100 -20 120 22 Q100 34 80 22Z', '#ffd45e', 4) + c(34, 44, 16, '#ffd45e', 4) + c(166, 44, 16, '#ffd45e', 4) + ln('M46 62 q22 -20 44 -2 M110 60 q22 -18 44 2', 12, '#fff') + eyes(100, 82, 30, 11) + el(100, 108, 17, 11, '#f3c04b') + mouth(100, 134, 22) + p('M52 150 Q60 204 74 178 Q84 214 100 182 Q116 214 126 178 Q140 204 148 150 Q100 172 52 150Z', '#fff', 4) },
    ashun: { art: person({ skin: '#e9bd96', hair: 'short', hairc: '#2b2028', top: '#fff', legs: '#ffd45e', on: ln('M62 196 H138', 9, '#e5484d') + ln('M74 134 Q100 160 126 134', 5, '#e5484d'), wave: 1 }) },
    adi: { art: person({ skin: '#f0c8a4', hair: 'spiky', hairc: '#2b2028', top: '#fff', legs: '#ffd45e', on: ln('M62 196 H138', 9, '#e5484d') }) },
    // 阿水: a dragon like the ones on a temple roof: long, no wings, horns like a deer, whiskers and a beard.
    ashui: { v: '-40 -34 320 290', head: '12 -16 176 176', art: (() => { const d = 'M100 126 Q44 172 96 212 Q172 246 196 190 Q206 152 242 150', leg = (x, y, s) => ln(`M${x} ${y} q${s * 18} 6 ${s * 14} 26`, 18, INK) + ln(`M${x} ${y} q${s * 18} 6 ${s * 14} 26`, 11, '#2f9d92') + ln(`M${x + s * 14} ${y + 28} l-9 6 M${x + s * 14} ${y + 28} l0 9 M${x + s * 14} ${y + 28} l9 6`, 5, '#ffd45e');
      return p('M236 132 Q276 116 282 142 Q262 146 280 166 Q258 176 236 166Z', '#ff8a4c') + leg(60, 192, -1) + leg(188, 210, 1) + ln(d, 60, INK) + ln(d, 52, '#35b0a2') + ln('M92 142 Q60 172 100 200 Q164 226 184 186 Q196 146 236 146', 9, '#7fd8c6', ) + `<path d="${d}" fill="none" stroke="#f7e6a6" stroke-width="20" stroke-dasharray="4 9" transform="translate(4 12)"/>` + leg(112, 218, -1) + leg(150, 224, 1)
        + [[52, 34, 150], [148, -34, 30]].map((q, i) => ln(i ? 'M132 34 Q142 6 168 -8 M144 12 Q160 16 172 10' : 'M68 34 Q58 6 32 -8 M56 12 Q40 16 28 10', 13, INK) + ln(i ? 'M132 34 Q142 6 168 -8 M144 12 Q160 16 172 10' : 'M68 34 Q58 6 32 -8 M56 12 Q40 16 28 10', 7, '#e6c08a')).join('')
        + p('M40 60 L18 66 L34 80 L14 94 L36 100 L22 118 L50 114Z', '#ff8a4c') + p('M160 60 L182 66 L166 80 L186 94 L164 100 L178 118 L150 114Z', '#ff8a4c')
        + p('M42 84 Q42 28 100 28 Q158 28 158 84 Q160 116 134 128 Q100 144 66 128 Q40 116 42 84Z', '#35b0a2') + p('M58 108 Q56 88 100 88 Q144 88 142 108 Q142 138 100 140 Q58 138 58 108Z', '#7fd8c6') + dot(84, 100, 4.5) + dot(116, 100, 4.5)
        + p('M76 134 Q88 142 100 138 Q112 142 124 134 Q120 160 100 172 Q80 160 76 134Z', '#ffd45e') + ln('M62 106 Q26 104 12 130 M138 106 Q174 104 188 130', 5, '#e0a12f') + ln('M70 50 q14 -12 24 -2 M106 48 q12 -10 24 2', 9, '#ffd45e') + eyes(100, 70, 24, 8) + cheeks(100, 92, 42) + mouth(100, 118, 15); })() },
    // Fuego: a dragon like the ones in a castle story: fat, wings, and he should have fire.
    fuego: { v: '-46 -24 292 280', head: '14 -2 172 172', art: p('M44 134 Q-6 60 -36 92 Q-28 104 -38 122 Q-18 118 -16 138 Q4 132 8 152 Q26 146 48 166Z', '#c65a6e') + p('M156 134 Q206 60 236 92 Q228 104 238 122 Q218 118 216 138 Q196 132 192 152 Q174 146 152 166Z', '#c65a6e') + p('M150 222 Q214 232 218 186 L206 178 L232 164 L238 194 L228 190 Q226 250 146 246Z', '#d9544a')
        + p('M44 172 Q30 246 64 248 H136 Q170 246 156 172 Q146 128 100 128 Q54 128 44 172Z', '#d9544a') + p('M66 180 Q62 240 100 242 Q138 240 134 180 Q126 146 100 146 Q74 146 66 180Z', '#f7d08a') + ln('M69 188 H131 M67 206 H133 M71 224 H129', 3, '#d9a35c') + el(70, 246, 23, 10, '#d9544a') + el(130, 246, 23, 10, '#d9544a') + ln('M56 246 l-4 5 M66 248 v5 M76 247 l4 5 M124 247 l-4 5 M134 248 v5 M144 246 l4 5', 4, '#fff')
        + p('M60 44 Q36 30 40 2 Q62 8 80 32Z', '#f7e6c0') + p('M140 44 Q164 30 160 2 Q138 8 120 32Z', '#f7e6c0') + p('M88 28 L100 6 L112 28Z', '#c65a6e') + p('M42 84 Q42 28 100 28 Q158 28 158 84 Q160 138 100 142 Q40 138 42 84Z', '#d9544a') + p('M58 106 Q58 86 100 86 Q142 86 142 106 Q142 136 100 138 Q58 136 58 106Z', '#ee8a72') + el(84, 100, 5, 6, INK, 0) + el(116, 100, 5, 6, INK, 0) + eyes(100, 68, 24, 8) + '<g class="br">' + ln('M66 52 q10 -8 20 -2 M114 50 q10 -6 20 2', 5) + '</g>' + mouth(100, 118, 14) },
    keeper: { art: person({ hair: 'bun', hairc: '#d9d4da', skin: '#eec39c', wrinkle: 1, top: '#e0a12f', legs: '#7d3b34', on: ln('M100 130 Q92 170 100 216', 4, '#a83232') + c(86, 160, 6, '#e5484d', 3) + c(114, 178, 6, '#e5484d', 3) }) }
  };
  // Little choc bars about town, and Grandpa Tree.
  const choc = (a, b, w) => ({ v: '20 40 160 216', head: '32 56 136 136', art: rr(74, 212, 17, 30, 7, a) + rr(109, 212, 17, 30, 7, a) + el(80, 244, 17, 8, INK) + el(120, 244, 17, 8, INK) + ln('M56 150 Q34 160 34 184 M144 150 Q166 160 166 184', 10) + ln('M56 150 Q34 160 34 184 M144 150 Q166 160 166 184', 5, a)
    + p('M54 66 Q54 56 64 58 L82 52 L96 60 L114 52 L134 58 Q146 56 146 68 L146 186 L54 186Z', a) + ln('M100 62 V88 M58 146 H142', 4, b) + p('M50 168 L62 160 L74 168 L86 160 L100 168 L114 160 L126 168 L138 160 L150 168 L150 216 Q100 224 50 216Z', w) + eyes(100, 106, 20, 7) + cheeks(100, 124, 32) + mouth(100, 124, 11) });
  F.choc = choc('#7b4a30', '#5a3120', '#e5484d'); F.mint = choc('#7fcdb0', '#57a88a', '#5b3b2e'); F.fudge = choc('#d9a066', '#b87d44', '#7a5bb0');
  // People in the crowd (stroll.js). Nobody talks to them for long.
  [{ hair: 'bob', top: '#e5575d', legs: '#3d4a6b' }, { hair: 'short', top: '#4f8fe0', legs: '#4a4552', glasses: '#3b2a3d' }, { hair: 'pony', top: '#ffd45e', legs: '#5b7fa8', hairc: '#5a3b2e' }, { hair: 'spiky', top: '#58a86a', legs: '#33415e' }, { hair: 'long', dress: 1, top: '#b58ae0', hairc: '#2c2230' }, { hair: 'curly', hairc: '#b9b3bd', wrinkle: 1, top: '#d98a4e', legs: '#6b4a42' }, { hair: 'pigtails', dress: 1, top: '#f59ab8' }, { hair: 'sides', hairc: '#d9d4da', wrinkle: 1, top: '#8fb9c9', legs: '#55606e', glasses: '#55606e' }, { hair: 'short', hat: 'cap', hatc: '#f0a03c', top: '#e9eef2', legs: '#2f4a7d' }, { hair: 'waves', top: '#3d9b8f', legs: '#7a4a5a', hairc: '#4a2c22' }].forEach((q, i) => { F['folk' + i] = { art: person(Object.assign({ hairc: '#2e2430' }, q)) }; });
  F.tree = { v: '0 0 220 256', head: '40 74 140 140', art: p('M78 250 Q92 200 84 140 L136 140 Q130 200 148 250 Q112 236 78 250Z', '#9a6d4a') + [[50, 92, 36], [170, 92, 36], [72, 52, 38], [148, 52, 38], [110, 36, 36], [110, 96, 50]].map(q => c(q[0], q[1], q[2], '#6fb35c')).join('') + flat('M24 96 Q40 30 110 14 Q180 30 196 96 Q150 130 110 122 Q70 130 24 96Z', '#6fb35c') + [[62, 56], [150, 44], [172, 84], [100, 32], [44, 92]].map(q => dot(q[0], q[1], 6, '#97d07f')).join('')
    + eyes(110, 158, 14, 5.5) + p('M88 176 Q110 164 132 176 Q134 222 110 232 Q86 222 88 176Z', '#eef0ea') + mouth(110, 184, 8) + p('M82 146 q12 -8 20 0 M118 146 q10 -8 20 0', 'none', 6) };
  return F;
})();
ART.chessbao = { v: '0 0 200 256', head: '30 20 140 140', art: ART.chess.art + '<g transform="translate(22 -14) scale(.78 .72)">' + ART.bao.art + '</g>' };   // 包包 sits on it
function svgOf(box, art, cls) { const s = h('span', { class: cls + ' noruby', 'aria-hidden': 'true', html: `<svg viewBox="${box}" xmlns="http://www.w3.org/2000/svg">${art}</svg>` }); return s; }
function figure(id) { const f = ART[id]; return f ? svgOf(f.v || '0 -10 200 266', f.art, 'fig') : null; }
function portrait(id, cls) { const f = ART[id]; return f ? svgOf(f.head || '22 10 156 156', f.art, 'port ' + (cls || '')) : null; }

// The picture for whoever is talking: by id, or by the name in the story or the town.
const TOWN_FIG = { grandpaTree: 'tree', tourist: 'yuki', ahma: 'ama', auntieLin: 'lin', shopkeeper: 'mack', apples: 'granny' };
function whoId(who) {
  if (!who) return null;
  if (who.id && ART[who.id]) return who.id;
  if (who.kind === 'tree') return 'tree'; if (who.kind === 'apples') return 'granny';
  return Object.keys(typeof CAST !== 'undefined' ? CAST : {}).find(k => CAST[k].n === who.n && ART[k]) || null;
}

/* How someone looks for a while, drawn over their figure (200 wide, feet at y 250).
   faint, squash and green are done in game.css. */
const LOOKS = (() => {
  const st = 'stroke="#3b2a3d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"', P = (d, f) => `<path d="${d}" fill="${f}" ${st}/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${st}/>`;
  const L = (d, w, col) => `<path d="${d}" fill="none" stroke="${col || '#3b2a3d'}" stroke-width="${w}" stroke-linecap="round"/>`;
  return {
    // Fuego with his head in his gold. The rest of him did not fit. (game.css takes the usual Fuego away.)
    bumup: P('M150 150 Q196 120 186 66 Q182 44 194 26 L178 24 L200 -8 L216 28 L204 28 Q198 44 204 66 Q214 140 172 176Z', '#d9544a') + P('M52 176 Q34 110 74 116 Q92 96 128 104 Q186 112 184 178 Q184 214 150 218 H84 Q58 214 52 176Z', '#d9544a')
      + P('M96 116 Q80 70 112 58 Q110 74 126 72 Q124 88 140 90 Q136 108 118 122Z', '#c65a6e') + P('M110 204 Q106 170 134 170 Q156 172 152 206 L152 240 H112Z', '#d9544a') + P('M150 200 Q148 168 170 166 Q190 172 188 204 L186 240 H152Z', '#e0645a') + P('M104 236 H156 Q160 252 148 252 H104 Q94 246 104 236Z', '#d9544a') + P('M152 236 H198 Q206 252 192 252 H152Z', '#e0645a') + L('M112 246 v6 M126 246 v6 M140 246 v6 M162 246 v6 M176 246 v6 M190 246 v6', 4, '#fff')
      + L('M156 132 q14 16 10 34', 4) + P('M30 150 Q16 126 24 104 Q42 112 48 136Z', '#f7e6c0')
      + [[-24, 238], [22, 238], [68, 238], [-2, 212], [44, 212], [80, 212], [20, 186], [62, 186], [36, 160]].map(q => P(`M${q[0] - 23} ${q[1] - 10} V${q[1] + 10} Q${q[0]} ${q[1] + 20} ${q[0] + 23} ${q[1] + 10} V${q[1] - 10}Z`, '#e8b23e') + `<ellipse cx="${q[0]}" cy="${q[1] - 10}" rx="23" ry="7" fill="#ffe08a" ${st}/>` + `<path d="M${q[0] - 10} ${q[1] + 5} q9 -8 16 0 l6 -5 v10 l-6 -5 q-7 8 -16 0Z" fill="#3f7fa8"/>`).join(''),
    sweetbeard: P('M62 112 Q56 150 72 148 Q78 166 92 156 Q100 170 110 156 Q124 166 130 148 Q146 150 140 112 Q120 126 101 124 Q82 126 62 112Z', '#fff') + L('M82 134 q-2 10 2 14 M101 136 v14 M120 134 q2 10 -2 14', 3, '#c9c4d4'),
    longfruit: P('M138 172 Q128 140 158 132 Q190 128 196 162 Q198 200 166 204 Q142 202 138 172Z', '#f0508c') + P('M150 134 Q146 116 134 112 Q138 130 144 142Z M166 132 Q168 112 180 106 Q180 124 176 136Z M190 150 Q206 144 212 132 Q196 132 186 140Z M194 172 Q210 172 218 164 Q206 158 194 162Z M142 178 Q128 182 122 176 Q130 166 140 166Z', '#8fc45a'),
    tag: L('M146 196 Q166 190 172 200', 4) + P('M170 190 L184 184 L232 200 L222 236 L172 220Z', '#ffe27a') + C(184, 200, 4, '#fff') + `<text transform="translate(203 211) rotate(18)" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#c9302c">HALF<tspan x="0" dy="13">PRICE</tspan></text>`,
    stick: L('M-120 152 L300 138', 15) + L('M-120 152 L300 138', 9, '#8a5a33') + L('M-70 150 L-96 120 M250 140 L276 108', 7, '#8a5a33') + P('M-96 120 Q-124 116 -126 94 Q-100 94 -96 120Z', '#6cb04e') + P('M276 108 Q300 104 304 82 Q278 84 276 108Z', '#6cb04e') + L('M210 142 V160', 4, '#fff') + P('M184 158 H238 V192 H184Z', '#fff8ea') + L('M192 168 H230 M192 176 H230 M192 184 H218', 3, '#8a8494'),
    fishtail: P('M106 140 Q120 150 122 166 L140 176 L120 182 L108 196 L108 172 Q100 158 96 144Z', '#8fb6d4'),
    fishball: C(124, 120, 21, '#fff3dc') + '<ellipse cx="117" cy="112" rx="6" ry="4" fill="#fff"/>' + L('M124 141 Q126 150 121 156', 3, '#e0b13c'),
    bucket: P('M14 158 L186 158 L170 250 L30 250 Z', '#7fa6c9') + P('M8 150 H192 V168 H8 Z', '#a9c6e0') + C(40, 146, 14, '#fff3dc') + C(68, 142, 14, '#fff3dc') + C(134, 143, 14, '#fff3dc') + C(162, 147, 14, '#fff3dc'),
    scooter: C(34, 236, 21, '#4a4a58') + C(168, 236, 21, '#4a4a58') + C(34, 236, 8, '#d9e3ee') + C(168, 236, 8, '#d9e3ee') + P('M10 196 Q14 178 44 180 L92 182 Q100 214 126 214 L150 214 L160 150 L176 150 L184 214 Q186 226 172 226 L30 226 Q8 222 10 196Z', '#e5484d') + L('M150 150 L188 142', 9) + C(182, 172, 8, '#ffe27a'),
    tofu: '<g transform="rotate(-10 100 136)">' + P('M76 118 H124 V156 H76 Z', '#c98d4b') + '<circle cx="90" cy="130" r="4" fill="#9c6630"/><circle cx="110" cy="142" r="5" fill="#9c6630"/></g>' + L('M66 104 q-8 -10 0 -20 t0 -20 M134 104 q8 -10 0 -20 t0 -20', 5, '#9aa84f'),
    floret: P('M90 22 L94 4 L108 4 L112 22 Z', '#a9d46f') + C(86, -2, 14, '#6cbf62') + C(116, -2, 14, '#6cbf62') + C(101, -14, 16, '#6cbf62'),
    sack: P('M30 92 Q8 180 22 250 L178 250 Q192 180 170 92 Q140 78 100 80 Q60 78 30 92Z', '#d9b47c') + P('M36 96 Q100 116 164 96 L158 80 Q100 96 42 80 Z', '#c39a5c') + P('M64 206 L134 206 L134 176 L82 152 Q64 166 64 206Z', '#ffd45e') + '<circle cx="88" cy="188" r="7" fill="#e0a92e"/><circle cx="116" cy="192" r="6" fill="#e0a92e"/>',
    puddle: '<g class="puddlepic">' + P('M8 236 Q2 214 36 214 Q44 196 78 202 Q100 188 128 202 Q168 196 170 214 Q200 218 192 238 Q180 252 100 252 Q20 252 8 236Z', '#7b4a30') + P('M58 208 Q100 200 142 208 Q142 232 122 232 Q108 232 100 222 Q92 232 78 232 Q58 232 58 208Z', '#e5484d') + C(80, 218, 8, '#fff') + C(120, 218, 8, '#fff') + '<circle cx="81" cy="219" r="4" fill="#3b2a3d"/><circle cx="119" cy="219" r="4" fill="#3b2a3d"/>' + L('M88 240 Q100 247 112 240', 4) + '</g>',
    sleep: '<g class="zzz" font-family="Fredoka,sans-serif" font-weight="700" fill="#fff" stroke="#3b2a3d" stroke-width="6" paint-order="stroke"><text x="146" y="42" font-size="34">Z</text><text x="168" y="16" font-size="26">z</text><text x="186" y="-4" font-size="20">z</text></g>',
    rubbish: P('M16 192 Q-12 214 -10 238 Q-2 254 22 252 Q50 254 54 236 Q54 212 28 192Z', '#565c6e') + P('M10 178 L22 190 L36 178 L30 196 H14Z', '#565c6e') + P('M4 218 Q2 230 10 238', 'none', 'stroke="#a9b1c4"') + P('M166 192 Q138 214 140 238 Q148 254 172 252 Q200 254 204 236 Q204 212 178 192Z', '#565c6e') + P('M160 178 L172 190 L186 178 L180 196 H164Z', '#565c6e') + P('M154 218 Q152 230 160 238', 'none', 'stroke="#a9b1c4"'),
    rubbish1: P('M16 192 Q-12 214 -10 238 Q-2 254 22 252 Q50 254 54 236 Q54 212 28 192Z', '#565c6e') + P('M10 178 L22 190 L36 178 L30 196 H14Z', '#565c6e') + P('M4 218 Q2 230 10 238', 'none', 'stroke="#a9b1c4"'),
    snow: P('M4 252 Q2 196 40 184 Q62 150 100 158 Q144 146 160 184 Q198 198 196 252Z', '#fff') + '<path d="M8 248 Q60 224 110 234 T192 248Z" fill="#dbe8f3"/>',
    mango: '<g transform="translate(100 2) rotate(-14)">' + P('M-26 0 Q-26 -24 0 -26 Q30 -26 30 0 Q28 20 0 20 Q-24 20 -26 0Z', '#ffb13d') + L('M2 -26 Q4 -36 12 -38', 5, '#6b8f3c') + '</g>',
    hat: '<g transform="translate(56 -60) scale(1.1)">' + P('M10 68 Q30 40 44 4 Q56 40 70 68 Z', '#e5484d') + P('M8 62 H72 V78 H8 Z', '#fff8ea') + '</g>',
    note: '<g transform="rotate(7 100 92)">' + P('M56 54 L146 58 L142 128 L52 122 Z', '#fff8ea') + L('M68 74 H128 M68 90 H116', 4, '#8a9ab0') + '<ellipse cx="124" cy="108" rx="11" ry="13" fill="#4f9d49"/></g>',
    cup: P('M12 132 L188 132 L168 252 L32 252 Z', 'rgba(226,170,120,.72)') + P('M4 124 H196 V140 H4 Z', '#fff') + [[56, 236], [80, 240], [104, 236], [128, 240], [148, 234], [68, 220], [96, 220], [124, 220]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#3b2a3d"/>`).join('') + L('M150 126 L176 40', 14, '#e5484d'),
    horns: P('M52 92 Q18 84 14 46 Q40 54 72 70Z', '#e2a24a', 'stroke="#8d5a22" stroke-width="4" stroke-linejoin="round"') + P('M148 92 Q182 84 186 46 Q160 54 128 70Z', '#e2a24a', 'stroke="#8d5a22" stroke-width="4" stroke-linejoin="round"'),
    sticker: '<g transform="translate(66 92) rotate(-10 100 206) scale(.62)">' + P('M52 186 H148 V226 H52 Z', '#ffe27a') + '<text x="100" y="214" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="21" fill="#c22f36">CHECKED</text></g>',
    cone: P('M150 128 L164 186 L178 128Z', '#e8b06a') + C(164, 112, 22, '#7cc36a') + P('M160 92 L161 70 L171 70 L172 92Z', '#a9d46f') + C(152, 72, 9, '#4f9d49') + C(166, 62, 11, '#4f9d49') + C(180, 72, 9, '#4f9d49'),
    choccone: P('M150 128 L164 186 L178 128Z', '#e8b06a') + C(164, 112, 22, '#7b4a30') + C(164, 88, 15, '#8a563a'),
    fishbucket: P('M128 186 L200 186 L190 248 L138 248Z', '#7fa6c9') + P('M122 178 H206 V192 H122Z', '#a9c6e0') + P('M140 176 Q142 140 166 138 Q188 140 190 176Z', '#6fb6e6') + '<circle cx="158" cy="158" r="7" fill="#fff"/><circle cx="159" cy="159" r="3.5" fill="#3b2a3d"/>' + L('M170 158 q6 5 11 0', 4) + L('M160 170 q6 4 12 0', 3),
    flowers: P('M136 172 L184 172 L166 236 L154 236Z', '#9fd889') + C(142, 160, 14, '#f59ab8') + C(166, 150, 15, '#ffd45e') + C(186, 164, 13, '#b58ae0') + C(156, 138, 12, '#fff') + C(142, 160, 4, '#ffe27a') + C(166, 150, 4, '#e0892f') + C(186, 164, 4, '#ffe27a'),
    pot: P('M136 200 L196 200 L186 248 L146 248Z', '#d98a5b') + P('M130 190 H202 V204 H130Z', '#e8a070') + L('M166 190 Q164 170 168 156', 6, '#4f9d49') + P('M168 160 Q170 130 198 132 Q196 158 168 160Z', '#7cc36a'),
    drink: P('M140 160 L186 160 L179 224 L147 224Z', '#e2aa78') + P('M136 152 H190 V164 H136Z', '#fff') + L('M166 154 L172 120', 8, '#e5484d') + '<circle cx="154" cy="214" r="5" fill="#3b2a3d"/><circle cx="166" cy="216" r="5" fill="#3b2a3d"/><circle cx="173" cy="206" r="5" fill="#3b2a3d"/>',
    paintgun: P('M134 176 H196 V196 H160 L156 222 H138 L142 196 H134Z', '#8a94a6') + P('M150 176 V150 H180 V176Z', '#4f9d49') + C(204, 186, 9, '#7ccf5a') + C(222, 178, 6, '#7ccf5a') + C(220, 196, 5, '#7ccf5a'),
    sock: P('M140 150 H170 V196 Q170 204 180 208 L196 214 Q206 232 184 232 L152 226 Q138 220 140 202Z', '#6cb04e') + P('M138 146 H172 V162 H138Z', '#fff') + L('M182 142 q-8 -8 0 -18 M196 146 q-8 -8 0 -18', 4, '#9aa84f'),
    icebox: P('M124 196 H212 V252 H124Z', '#3f8fd0') + P('M118 182 H218 V200 H118Z', '#fff') + L('M144 182 Q168 160 192 182', 5, '#8a94a6') + '<text x="168" y="234" text-anchor="middle" font-size="26">🍦</text>',
    // Grandad's reading glasses, on his hat.
    hatoff: '<g></g>', hatnose: '<g></g>',   // where the hat is: game.css moves it
    reading: '<g fill="#fff" fill-opacity=".35" stroke="#2f2838" stroke-width="4.5"><circle cx="79" cy="90" r="16"/><circle cx="121" cy="90" r="16"/><path d="M95 88 q5 -4 10 0" fill="none"/></g>',
    gethat: '<path d="M134 142 Q176 140 176 96 Q176 66 162 50 L148 58 Q160 78 158 100 Q156 120 132 126Z" fill="#d5665a" stroke="#3b2a3d" stroke-width="5" stroke-linejoin="round"/><circle cx="152" cy="48" r="11" fill="#efbf98" stroke="#3b2a3d" stroke-width="5"/>',   // Grandad's hand, up at his hat
    // A bandage in each hand. Bags for a trip: six for 外婆, one for 外公.
    bandages: [44, 156].map(x => C(x, 192, 15, '#fff') + C(x, 192, 6, '#f3d9c8') + P(`M${x - 13} 200 q-4 14 2 26 h11 q-5 -12 -1 -20Z`, '#fff')).join(''),
    sixbags: [[-6, 222, '#e5484d'], [-2, 190, '#3f8f63'], [-8, 158, '#e0a12f'], [156, 222, '#2f6fb0'], [152, 190, '#d9657a'], [158, 158, '#7a5bb0']].map(([x, y, f]) => P(`M${x + 16} ${y} v-7 h16 v7`, 'none') + P(`M${x} ${y} h48 v28 h-48Z`, f)).join(''),
    // One very big bowl: noodles, pork on rice, or nothing left.
    noodlebowl: P('M44 196 Q60 168 100 168 Q140 168 156 196Z', '#f7e2a0') + L('M62 190 q8 -12 16 0 t16 0 t16 0 t16 0 t14 0', 4, '#d9a63f') + P('M112 170 h24 v14 h-24Z', '#8a4b32') + P('M36 194 H164 Q158 246 100 248 Q42 246 36 194Z', '#fff'),
    ricebowl: P('M44 196 Q60 162 100 162 Q140 162 156 196Z', '#fffdf4') + P('M66 180 Q100 150 134 180 Q100 192 66 180Z', '#8a4b32') + P('M36 194 H164 Q158 246 100 248 Q42 246 36 194Z', '#fff'),
    emptybowl: P('M36 194 H164 Q158 246 100 248 Q42 246 36 194Z', '#fff') + `<ellipse cx="100" cy="194" rx="64" ry="9" fill="#e6ddd0" stroke="#3b2a3d" stroke-width="4"/>`,
    onebag: P('M160 222 v-7 h12 v7', 'none') + P('M150 222 h32 v26 h-32Z', '#8d6545'),
    hatglasses: '<g fill="#fff" fill-opacity=".7" stroke="#2f2838" stroke-width="5"><circle cx="78" cy="34" r="14"/><circle cx="122" cy="34" r="14"/><path d="M92 32 q8 -5 16 0" fill="none"/></g>',
    // Dusty's visit (chapter 11)
    firestick: '<ellipse cx="176" cy="62" rx="110" ry="104" fill="#fff3a0" opacity=".4"/>' + L('M160 204 L176 96', 17) + L('M160 204 L176 96', 10, '#8a5a33') + P('M178 108 Q138 92 150 52 Q160 62 164 46 Q168 16 188 -2 Q188 28 202 38 Q206 30 206 22 Q226 62 210 88 Q200 106 178 108Z', '#ff8a2b') + '<path d="M179 102 Q158 90 168 66 Q174 72 180 44 Q198 66 196 84 Q192 100 179 102Z" fill="#ffe27a"/>',
    // Busting for the toilet (game.css): wiggle, hop, run with crossed legs, stand very still. Drops of sweat fly off.
    ...Object.fromEntries(['wig', 'hop', 'xrun', 'still'].map(k => [k, '<g class="sweat">' + [[30, 50, -24], [170, 46, 24], [18, 78, -50], [182, 76, 50]].map(q => `<path transform="translate(${q[0]} ${q[1]}) rotate(${q[2]})" d="M0 -11 Q8 2 0 6 Q-8 2 0 -11Z" fill="#8fd0f2" stroke="#3b2a3d" stroke-width="2.5"/>`).join('') + '</g>'])),
    rug: P('M40 176 Q100 160 160 176 L176 246 Q100 262 24 246Z', '#b5485a') + L('M34 206 Q100 192 166 206 M28 230 Q100 218 172 230', 6, '#f3c98a') + L('M70 172 L60 250 M100 168 V254 M130 172 L140 250', 5, '#7f2f45'),
    jellysand: P('M116 176 L204 170 L206 186 L118 192Z', '#f0c88a') + '<path d="M120 190 Q126 214 138 204 Q148 222 162 206 Q174 220 184 204 Q200 210 204 186Z" fill="#7ed957" stroke="#3b2a3d" stroke-width="4" opacity=".95"/>' + P('M118 210 L206 204 L208 220 L120 226Z', '#f0c88a') + L('M212 176 q8 8 0 18 M112 184 q-8 8 0 18', 4, '#fff'),
    jellyhead: '<path d="M50 26 Q44 -22 100 -26 Q156 -22 150 26 Q146 46 136 30 Q126 54 114 32 Q102 60 90 34 Q78 52 68 30 Q56 46 50 26Z" fill="#7ed957" stroke="#3b2a3d" stroke-width="4" opacity=".93"/><ellipse cx="78" cy="-4" rx="12" ry="7" fill="#fff" opacity=".7"/>',
    undies: P('M54 194 Q100 206 146 194 L144 216 Q120 218 110 238 H90 Q80 218 56 216Z', '#fff') + L('M55 200 Q100 212 145 200', 5, '#e5484d') + [[74, 210], [100, 220], [126, 210]].map(q => '<path d="M' + q[0] + ' ' + (q[1] + 6) + ' l-6 -6 q0 -6 6 -3 q6 -3 6 3Z" fill="#e5484d"/>').join(''),
    flipflops: [[78, 0], [122, 0]].map(q => '<ellipse cx="' + q[0] + '" cy="246" rx="24" ry="10" fill="#ffd45e" stroke="#3b2a3d" stroke-width="4"/><ellipse cx="' + q[0] + '" cy="241" rx="15" ry="7" fill="#f2c49c"/>' + L('M' + (q[0] - 17) + ' 244 Q' + q[0] + ' 226 ' + (q[0] + 17) + ' 244', 5, '#e5484d')).join(''),
    clothes: P('M30 206 Q20 176 60 172 Q70 150 104 158 Q142 146 150 172 Q184 178 172 208 Q160 226 100 224 Q44 226 30 206Z', '#8fc7a2') + P('M56 176 Q70 154 100 162 L108 196 L64 200Z', '#f3a9c1') + P('M112 162 Q146 152 150 178 L142 204 L112 198Z', '#ffd45e') + P('M36 196 L52 192 L56 226 Q48 238 32 232Z', '#fff') + L('M35 206 L54 203', 4, '#e5484d') + P('M150 196 L168 194 L172 226 Q184 236 160 236Z', '#e5575d'),
    wet: [[40, 60], [160, 66], [30, 130], [172, 136], [60, 178], [138, 184], [98, 8]].map(q => '<path d="M' + q[0] + ' ' + q[1] + ' q-10 17 0 21 q10 -4 0 -21Z" fill="#8fd0f5" stroke="#3b2a3d" stroke-width="3"/>').join('') + '<path d="M6 250 Q20 236 100 240 Q184 236 196 250 Q160 262 100 260 Q30 262 6 250Z" fill="#8fd0f5" opacity=".9"/>',
    thonghead: '<g transform="translate(100 72) rotate(-9)"><rect x="-52" y="-9" width="104" height="17" rx="8" fill="#ffd45e" stroke="#3b2a3d" stroke-width="4"/><path d="M-14 -8 Q12 -40 34 -8" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round"/></g>',
    sockhead: '<g transform="translate(2 -96) rotate(6 100 60)">' + P('M84 40 H120 V92 Q122 102 138 106 L160 112 Q168 132 142 132 L100 126 Q84 120 84 98Z', '#fff') + L('M86 54 H118 M86 66 H118', 6, '#e5484d') + '</g>',
    trolley: L('M96 160 L112 160 L128 220 H204', 7, '#5d6e78') + P('M114 164 H216 L204 208 H126Z', '#dfe8ee') + L('M134 166 L142 206 M156 166 L160 206 M178 166 L178 206 M198 166 L194 206 M118 178 H212 M122 192 H208', 3, '#7d8f9a') + L('M88 160 H112', 9, '#e5484d') + [136, 196].map(x => '<circle cx="' + x + '" cy="236" r="11" fill="#4a4552" stroke="#3b2a3d" stroke-width="4"/><circle cx="' + x + '" cy="236" r="4" fill="#ddd"/>').join(''),
    trolleypeas: P('M146 142 Q164 134 184 142 L190 174 H142Z', '#6cb04e') + [[156, 152], [168, 150], [176, 156]].map(q => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#b9e58c"/>').join('') + L('M96 160 L112 160 L128 220 H204', 7, '#5d6e78') + P('M114 164 H216 L204 208 H126Z', '#dfe8ee') + L('M134 166 L142 206 M156 166 L160 206 M178 166 L178 206 M198 166 L194 206 M118 178 H212 M122 192 H208', 3, '#7d8f9a') + L('M88 160 H112', 9, '#e5484d') + [136, 196].map(x => '<circle cx="' + x + '" cy="236" r="11" fill="#4a4552" stroke="#3b2a3d" stroke-width="4"/><circle cx="' + x + '" cy="236" r="4" fill="#ddd"/>').join(''),
    blackbag: P('M150 178 Q118 200 122 236 Q132 254 166 252 Q206 254 212 234 Q212 198 176 178Z', '#3c3a4a') + P('M142 162 L160 176 L180 162 L176 184 H148Z', '#3c3a4a') + L('M136 212 Q132 228 142 238', 5, '#8f8da4'),
    monocle: C(226, 238, 13, '#e6f2f8') + '<circle cx="226" cy="238" r="13" fill="none" stroke="#e0b13c" stroke-width="5"/>' + L('M238 244 Q252 252 262 246', 3, '#e0b13c'),
    torch: P('M150 176 L196 160 L202 178 L156 194Z', '#4a4a58') + P('M194 154 L214 142 L226 172 L204 184Z', '#8a94a6') + '<path d="M218 146 L420 40 L440 250 L228 170Z" fill="#fff3a0" opacity=".38"/>',
    west: P('M44 172 L60 156 H140 L156 172 L146 186 H54Z', '#fff7e2') + [0, 1, 2, 3, 4, 5].map(i => '<path d="M' + (60 + i * 13.4 - i * 0) + ' 156 h13.4 l' + ((i - 2) * 2.4).toFixed(1) + ' 16 h-15 z" fill="' + (i % 2 ? '#7fae69' : '#fff7e2') + '"/>').join('') + L('M44 172 L60 156 H140 L156 172 L146 186 H54Z', 4, '#3b2a3d')
      + P('M58 166 L62 136 H58 V122 H65 V128 H70 V122 H77 V128 H82 V122 H89 V136 H84 L88 166Z', '#7a5bb0') + P('M108 166 Q106 148 118 140 Q106 144 100 138 Q108 128 112 120 L114 110 L122 117 Q142 122 138 166Z', '#fff3dc') + C(118, 126, 2.6, '#3b2a3d'),
    // Butterfly the knight (chapter 12): a helmet with the front up, a breastplate, a shield and a sword.
    helmet: P('M42 74 Q36 14 100 12 Q164 14 158 74 L148 78 Q142 48 100 48 Q58 48 52 78Z', '#c3ccd8') + P('M46 54 Q100 28 154 54 L150 66 Q100 42 50 66Z', '#9aa6b5') + P('M94 14 Q88 -20 122 -18 Q146 -10 136 8 Q120 0 106 14Z', '#ff6b9a') + L('M66 26 Q80 20 92 20', 5, '#fff'),
    armour: P('M70 134 Q100 146 130 134 L136 178 Q100 194 64 178Z', '#c3ccd8') + L('M100 142 V186 M68 158 Q100 170 132 158', 3, '#7d8796') + P('M100 148 l5 -5 q7 -2 6 6 q-2 8 -11 13 q-9 -5 -11 -13 q-1 -8 6 -6Z', '#ff6b9a'),
    shield: P('M6 146 Q36 146 48 136 Q62 146 90 146 Q92 202 48 226 Q4 202 6 146Z', '#5b7fd0') + P('M20 156 Q40 154 48 148 Q56 154 76 156 Q76 194 48 210 Q20 194 20 156Z', '#ffd45e') + P('M48 164 Q34 154 30 168 Q32 182 48 194 Q64 182 66 168 Q62 154 48 164Z', '#ff6b9a'),
    sword: P('M160 178 L150 60 L162 40 L174 60 L172 178Z', '#e6edf5') + L('M162 58 V170', 4, '#aebccb') + P('M140 172 H192 V186 H140Z', '#ffd45e') + P('M158 186 H174 V212 H158Z', '#8a5a33') + C(166, 216, 8, '#ffd45e'),
    swordup: '<g transform="rotate(62 166 196)">' + P('M160 178 L150 40 L162 14 L174 40 L172 178Z', '#e6edf5') + L('M162 38 V170', 4, '#aebccb') + P('M140 172 H192 V186 H140Z', '#ffd45e') + P('M158 186 H174 V212 H158Z', '#8a5a33') + C(166, 216, 8, '#ffd45e') + '</g>',
    tears: '<g class="tearfall">' + [[74, 90], [126, 90], [70, 116], [130, 116]].map(q => `<path d="M${q[0]} ${q[1]} q-9 15 0 20 q9 -5 0 -20Z" fill="#8fd0f5" stroke="#3b2a3d" stroke-width="3"/>`).join('') + '</g>',
    cold: '<ellipse cx="100" cy="104" rx="26" ry="12" fill="#8fb6ee" opacity=".75"/>' + L('M26 40 l10 10 M174 40 l-10 10 M14 74 h12 M186 74 h-12', 5, '#8fd0f5'),
    flame: '<g class="flamepuff">' + P('M112 118 Q150 86 210 84 Q194 100 236 104 Q206 116 232 138 Q190 132 200 154 Q150 150 112 130Z', '#ff8a2b') + '<path d="M118 120 Q154 102 192 104 Q176 114 200 122 Q170 126 172 138 Q142 136 118 127Z" fill="#ffd45e"/></g>',
    coffee: P('M148 170 H188 L183 212 H153Z', '#fff') + P('M144 162 H192 V174 H144Z', '#8d5a3c') + L('M160 152 q-6 -8 0 -16 M174 152 q-6 -8 0 -16', 4, '#a9bcc4'),
    towel: P('M52 128 Q100 160 148 128 L152 152 Q100 182 48 152Z', '#ffd45e') + L('M52 142 Q100 172 148 142', 4, '#e0892f'),
    claw: L('M100 -90 V34', 7, '#8a94a6') + P('M80 30 H120 V52 H80 Z', '#c3ccd8') + L('M82 50 Q34 70 38 120 M118 50 Q166 70 162 120', 10, '#8a94a6')
  };
})();

/* ─── Faces ───
   Each eye group and mouth group says where it is (data-f), so one drawing of a mood fits everybody.
   shocked, cross, laugh, scared. A beak keeps its own mouth. The normal eyes, mouth and eyebrows hide (game.css: .moody). */
const MOODS = (() => {
  const K = '#3b2a3d', L = (d, w, c) => `<path d="${d}" fill="none" stroke="${c || K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rim = (d, w) => `<g opacity=".45">${L(d, w + 5, '#fff')}</g>` + L(d, w);   // so it shows on a dark beard
  const two = (x, gap) => gap ? [[x - gap, -1], [x + gap, 1]] : [[x, -1]];
  const big = (x, y, gap, r, pup, dy) => two(x, gap).map(([a]) => `<ellipse cx="${a}" cy="${y}" rx="${r * 1.75}" ry="${r * 2.05}" fill="#fff" stroke="${K}" stroke-width="3.5"/><circle cx="${a}" cy="${y + dy}" r="${r * pup}" fill="${K}"/>`).join('');
  return {
    shocked: { eyes: (x, y, g, r) => big(x, y, g, r, .55, 0) + two(x, g).map(([a]) => L(`M${a - r * 1.4} ${y - r * 2.9} Q${a} ${y - r * 4} ${a + r * 1.4} ${y - r * 2.9}`, 4)).join(''),
      mouth: (x, y, w) => `<ellipse cx="${x}" cy="${y + w * .7}" rx="${w * .72}" ry="${w * 1.05}" fill="#8b2740" stroke="${K}" stroke-width="3.5"/>` },
    cross: { eyes: (x, y, g, r) => two(x, g).map(([a, s]) => `<ellipse cx="${a}" cy="${y + 1}" rx="${r}" ry="${r}" fill="${K}"/><circle cx="${a + r * .3}" cy="${y - r * .1}" r="${r * .32}" fill="#fff"/>` + L(g ? `M${a + s * r * 1.9} ${y - r * 2.5} L${a - s * r * 1.5} ${y - r * 1.05}` : `M${a - r * 1.9} ${y - r * 1.1} L${a + r * 1.7} ${y - r * 2.4}`, 6)).join(''),
      mouth: (x, y, w) => rim(`M${x - w} ${y + w * .75} Q${x} ${y - w * .45} ${x + w} ${y + w * .75}`, 5) },
    laugh: { eyes: (x, y, g, r) => two(x, g).map(([a]) => L(`M${a - r * 1.5} ${y + r * .6} Q${a} ${y - r * 1.9} ${a + r * 1.5} ${y + r * .6}`, 5)).join('') + (g ? `<path d="M${x + g + r * 2} ${y + r * .4} q${r * 1.3} ${r * 1.9} 0 ${r * 2.2} q${-r * 1.3} ${-r * .3} 0 ${-r * 2.2}Z" fill="#8fd0f5" stroke="${K}" stroke-width="2.5"/>` : ''),
      mouth: (x, y, w) => `<path d="M${x - w * 1.35} ${y - w * .25} Q${x} ${y + w * .1} ${x + w * 1.35} ${y - w * .25} Q${x + w * 1.15} ${y + w * 1.9} ${x} ${y + w * 1.9} Q${x - w * 1.15} ${y + w * 1.9} ${x - w * 1.35} ${y - w * .25}Z" fill="#a8324e" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y + w * 1.35}" rx="${w * .6}" ry="${w * .36}" fill="#ff8fa3"/>` },
    scared: { eyes: (x, y, g, r) => big(x, y, g, r, .38, r * .5) + two(x, g).map(([a, s]) => L(g ? `M${a + s * r * 1.8} ${y - r * 2.2} L${a - s * r * 1.2} ${y - r * 3.5}` : `M${a - r * 1.4} ${y - r * 2.4} L${a + r * 1.4} ${y - r * 3.4}`, 4)).join('') + `<path d="M${x - (g || 0) - r * 3.4} ${y - r * 2.4} q${-r * 1.4} ${r * 2.2} 0 ${r * 2.5} q${r * 1.4} ${-r * .3} 0 ${-r * 2.5}Z" fill="#8fd0f5" stroke="${K}" stroke-width="2.5"/>`,
      mouth: (x, y, w) => rim(`M${x - w} ${y + w * .5} l${w * .5} ${-w * .42} l${w * .5} ${w * .42} l${w * .5} ${-w * .42} l${w * .5} ${w * .42}`, 4.5) }
  };
})();
function putMood(box, svg, k) {
  const at = g => g.dataset.f.split(' ').map(Number), put = (g, art) => g.insertAdjacentHTML('beforebegin', '<g class="look mood">' + art + '</g>');
  const e = svg.querySelector('.ey[data-f]'), m = svg.querySelector('.mc[data-f]'); if (!e) return;
  box.classList.add('moody'); box.dataset.mouth = m ? 'own' : 'beak';
  put(e, MOODS[k].eyes(...at(e))); if (m) put(m, MOODS[k].mouth(...at(m)));
}
