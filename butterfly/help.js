/* Helping in more places, on the same page as the garden (garden.js): Mr Mack's shop, a stall at the night market (all in Chinese), 外婆's kitchen (in Chinese) and Ama's kitchen.
   Each is one bed in BEDS with its own jobs. k says what sort of job it is:
     till   drag each thing over the till. It shows the prices. How much is that?
     coins  put money in the hand: just right, or the change. ways: find every way to do it with coins that are all the same
     box    how many full boxes (or pots)? She can pack them to find out
     mix    a recipe card. Put the right things in the bowl. serves/eats: the card is for 2, but 4 are here. scoop: the cup only holds a half
     share  put the food on the plates so that it is fair. Somebody sees to what is left
     order  somebody says what they want. Put it on the counter
   The shop is all in cents, so 300 is $3. The stall is in Taiwan's dollars (nt). */
Object.assign(BEDS, {
  shop: { n: 'Mr Mack\'s shop', who: 'mack', bye: 'Bye, Mr Mack!', play: J => ({ till: gTill, coins: gCoins, box: gBox })[J.k](J), jobs: [
    { k: 'coins', to: 'gaz', give: [200, 100], need: 400, thing: ['🍫', 400], say: 'Gaz wants a choc bar. It is 4 dollars. He has a lot of coins. Take just 4 dollars.', win: 'Just right! He ate it before he got to the door.' },
    { k: 'till', to: 'gaz', things: [['🍫', 300], ['🧢', 400]], say: 'Gaz wants a choc bar and a cap. Put them over the till. How much is that?', win: 'He has the cap on. It is on the wrong way. I will not say it.' },
    { k: 'coins', to: 'fifi', give: [100, 200], paid: 500, need: 200, thing: ['🎀', 300], say: 'Dogs can not have choc, so I sell bows. It is 3 dollars. Fifi gave me a 5. What does she get back?', win: 'Now she has nine bows on. You can not see the dog.' },
    { k: 'till', to: 'cocoa', things: [['🐸', 200], ['🐸', 200], ['🐸', 200]], say: 'Captain Cocoa wants 3 choc frogs. He says he will set them free. They are 2 dollars each.', win: 'He put them in the park. He said, "Hop!" They did not hop.' },
    { k: 'coins', to: 'pip', give: [100, 200, 500], paid: 1000, need: 400, thing: ['🔍', 600], say: 'Pip gave me 10 dollars. It is 6. He says he can solve the change. He can not.', win: 'Case closed! He looks at the coins with his new glass. They are very big.' },
    { k: 'coins', to: 'tiny', give: [5, 10, 20, 50], ways: 100, need: 100, thing: ['⚽', 100], say: 'The ball is 1 dollar. Tiny is the boss. He says the coins must all be the same.', win: 'Tiny says that will do. He wants to see it done another way.', all: 'That is every way there is! Tiny gives you a nod. It is very small.' },
    { k: 'box', n: 13, per: 5, art: '🍫', say: 'I have 13 chocs. 5 go in a box. How many full boxes will I get?', win: '2 boxes, and 3 left over. I will look after those 3. In my tummy.' },
    { k: 'till', to: 'goldie', things: [['⚽', 300], ['⚽', 300], ['⚽', 300]], two: '⚽⚽', say: 'It is 2 balls for 3 dollars. Goldie wants 6! She says HI to each one.', win: 'HI, ball! HI, ball! We may be here for some time.' },
    { k: 'coins', to: 'gaz', give: [100, 200, 500, 1000], paid: 2000, need: 700, thing: ['🧢', 800, '🍫', 500], say: 'Gaz is back. He sat on his cap. It is 8 dollars now, and a choc bar is 5. He gave me a 20.', win: 'No worries! He sat on the new one, too.' },
    { k: 'box', n: 30, per: 4, art: '🐸', say: '30 choc frogs! 4 go in a box. How many full boxes?', win: '7 boxes, and 2 frogs left. Captain Cocoa has a plan for them.' }] },
  wok: { n: '外婆的廚房', who: 'ama', bye: '再見！', zh: true, play: J => ({ mix: gMix, share: gShare, box: gBox })[J.k](J), jobs: [
    { k: 'mix', card: { egg: 2, water: 3, salt: 1 }, say: '來煮湯！看這張紙。', win: '好香！再來一碗！' },
    { k: 'share', n: 12, art: '🥭', to: ['agong', 'ama', 'bao', 'bf'], say: '十二個芒果，四個人吃。要一樣多！', win: '一樣多！外公先吃完了。' },
    { k: 'mix', card: { egg: 2, water: 3 }, serves: 2, eats: 4, say: '今天有四個人！要多煮一點。', win: '四個人都吃飽了！不行，再吃一碗！' },
    { k: 'mix', card: { rice: 2, water: 2 }, serves: 2, eats: 6, say: '今天有六個人！', win: '好多飯！太好了！' },
    { k: 'share', n: 15, art: '🥟', to: ['agong', 'ama', 'wang', 'bf', 'bao'], say: '十五個水餃，五個人吃。', win: '包包說：「我不認識你們！」' },
    { k: 'mix', card: { egg: 4, water: 6 }, serves: 4, eats: 2, say: '今天只有兩個人。煮一半就好。', win: '剛剛好！可是外公要吃四碗。' },
    { k: 'mix', card: { flour: 2, water: 1 }, scoop: { flour: .5, water: .5 }, say: '大杯子不見了！小杯子只能裝半杯。', win: '很好！大杯子在外公頭上。' },
    { k: 'box', n: 18, per: 6, art: '🥟', pot: true, say: '一鍋煮六個水餃。十八個要煮幾鍋？', win: '三鍋！外婆最會煮了！' }] },
  pan: { n: 'Ama\'s kitchen', who: 'bmama', bye: 'Bye, Ama!', play: J => ({ mix: gMix, share: gShare, box: gBox })[J.k](J), jobs: [
    { k: 'mix', card: { egg: 4, potato: 2, onion: 1 }, say: 'We will make a tortilla, darling. Put it all in the bowl. Just what it says!', win: 'Now I flip it. Stand back! The dog next door got the last one.' },
    { k: 'share', n: 12, art: '🍓', to: ['grandad', 'bmama', 'bf'], say: '12 strawberries for the three of us. Make it fair, or Grandad will cry.', win: 'It is fair! Grandad looks in my bowl to check.' },
    { k: 'mix', card: { egg: 3, potato: 2, onion: 1 }, serves: 3, eats: 6, say: 'This is for 3. But 6 of us are here! Grandad told all his mates.', win: 'They ate it all, and then they had a nap in the yard. All of them.' },
    { k: 'mix', card: { flour: 2, milk: 1 }, scoop: { flour: .5, milk: .5 }, say: 'Grandad put a plant in my big cup. This cup only holds a half.', win: 'It is good! The plant has had more milk than we did.' },
    { k: 'share', n: 14, art: '🍪', to: ['grandad', 'bmama', 'bf', 'bao'], left: true, say: '14 cookies and 4 of us. All the same, please. The cook looks after what is left.', win: '3 each, and 2 for the cook. I am the cook.' },
    { k: 'mix', card: { egg: 6, potato: 4, onion: 2 }, serves: 6, eats: 3, say: 'This is for 6, but the mates have gone home. It is just the 3 of us.', win: 'Half of it, and it is still too big for the pan. ¡Muy bien!' },
    { k: 'mix', card: { flour: 1.5, milk: 1 }, scoop: { flour: .5, milk: .25 }, say: 'Now I have two small cups. One holds a half. One holds a quarter. I did not plan this.', win: 'Look at that! You can cook, and you can wash up.' },
    { k: 'mix', card: { egg: 2, flour: 3, milk: 1 }, serves: 2, eats: 6, say: 'This is for 2. And now they are ALL back. It is 6 again!', win: 'I will lock the gate next time.' }] }
});
// 周老闆's stall at the night market: the shop again, all in Chinese, with Taiwan's money
BEDS.stall = { n: '夜市', who: 'chou', bye: '再見！', zh: true, nt: true, play: J => ({ order: gOrder, till: gTill, coins: gCoins, box: gBox })[J.k](J), jobs: [
  { k: 'order', to: 'yuki', by: 'yuki', want: { tea: 1 }, say: '你好！我要一杯珍珠奶茶。', win: '謝謝！我要先拍照！' },
  { k: 'order', to: 'kenji', by: 'kenji', want: { tofu: 2 }, say: '我要兩份臭豆腐。一份給我，一份也給我。', win: '好臭！好好吃！' },
  { k: 'till', to: 'agong', things: [['tofu', 60], ['🧋', 50]], say: '外公要一份臭豆腐跟一杯珍珠奶茶。一共多少錢？', win: '一百一十元！外公呢？他睡著了！' },
  { k: 'coins', to: 'yuki', give: [10, 50], paid: 100, need: 40, thing: ['tofu', 60], say: '臭豆腐六十元。Yuki 給我一百元。要找多少錢？', win: '對了！她又去排隊了。' },
  { k: 'order', to: 'ama', by: 'ama', want: { tofu: 3, tea: 2 }, say: '我要三份臭豆腐跟兩杯珍珠奶茶。不要跟外公說！', win: '好吃！外公在我後面嗎？' },
  { k: 'box', n: 24, per: 4, art: 'cube', say: '一份有四塊臭豆腐。這裡有二十四塊。可以做幾份？', win: '六份！好臭！我好開心！' },
  { k: 'coins', to: 'kenji', give: [5, 10, 50], ways: 100, need: 100, thing: ['🧋', 50, '🧋', 50], say: '兩杯珍珠奶茶一百元。Kenji 的硬幣都要一樣！', win: '對了！還有別的嗎？', all: '全部都找到了！Kenji 的口袋空了！' },
  { k: 'coins', to: 'ama', give: [5, 10, 50], paid: 100, need: 15, thing: ['tofu', 60, '🌽', 25], say: '臭豆腐六十元，玉米二十五元。外婆給我一百元。要找多少錢？', win: '對了！外婆數了三次。' },
  { k: 'till', to: 'kenji', things: [['tofu', 60], ['tofu', 60], ['tofu', 60]], say: 'Kenji 要三份臭豆腐。一份六十元。一共多少錢？', win: '一百八十元！他一口就吃完了！' },
  { k: 'order', to: 'agong', by: 'agong', want: { tofu: 3, ice: 1 }, say: '我要四份臭豆腐跟一碗芒果冰。不對！臭豆腐少一份！', win: '對了！你真聰明！不要跟外婆說！' }] };
const PLACES = [['garden', 'grandad', 'Grandad\'s garden', 'ep4'], ['shop', 'mack', 'Mr Mack\'s shop', 'ep1'], ['wok', 'ama', '外婆\'s kitchen', 'ep2'], ['pan', 'bmama', 'Ama\'s kitchen', 'ep4'], ['stall', 'chou', 'The night market', 'ep3']];

const gEm = (x, y, s, t, o = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${o}>${t}</text>`;
const gWho = (id, x, y, H) => { const f = ART[id], v = f.v || '0 -10 200 266', [, , w, hh] = v.split(' ').map(Number); return `<svg x="${x - H * w / hh / 2}" y="${y - H}" width="${H * w / hh}" height="${H}" viewBox="${v}" overflow="visible">${f.art}</svg>`; };
const gSpot = (i, x, y, w, per) => [x + (i % per + .5) * w, y + (Math.floor(i / per) + .5) * w];
const money = c => GD.nt ? String(c) : c < 100 ? c + 'c' : '$' + (c % 100 ? (c / 100).toFixed(2) : c / 100);

/* ---------- The shop ---------- */
// Real ones: gold for dollars (the 2 is smaller than the 1), silver for cents, and a pink 5, a blue 10 and an orange 20.
function cashArt(c, x, y, s = 1) {
  if (GD.nt) {   // Taiwan: a red 100, a gold 50, silver 10 and 5, and a little brown 1
    if (c >= 100) return `<g transform="translate(${x} ${y}) scale(${s})">${gR(-46, -26, 92, 52, '#e58a8a', 5, `stroke="${G_INK}" stroke-width="3"`)}${gC(24, 0, 14, '#fff', 'opacity=".45"')}${gT(-12, 11, c, 30)}</g>`;
    const r = { 1: 21, 5: 24, 10: 29, 50: 32 }[c]; return `<g transform="translate(${x} ${y}) scale(${s})">${gC(0, 0, r, c === 50 ? '#f2c14a' : c === 1 ? '#d9925b' : '#cfd4da', `stroke="${G_INK}" stroke-width="3"`)}${gC(0, 0, r - 5, 'none', 'stroke="rgba(59,42,61,.3)" stroke-width="2"')}${gT(0, r * .34, c, r * .95)}</g>`;
  }
  if (c >= 500) return `<g transform="translate(${x} ${y}) scale(${s})">${gR(-46, -26, 92, 52, { 500: '#e9a3c4', 1000: '#7fb3e6', 2000: '#f0935f' }[c], 5, `stroke="${G_INK}" stroke-width="3"`)}${gC(22, 0, 15, '#fff', 'opacity=".45"')}${gT(-14, 11, '$' + c / 100, 30)}</g>`;
  const r = { 5: 21, 10: 25, 20: 30, 50: 34, 100: 31, 200: 26 }[c], gold = c >= 100;
  return `<g transform="translate(${x} ${y}) scale(${s})">${gC(0, 0, r, gold ? '#f2c14a' : '#cfd4da', `stroke="${G_INK}" stroke-width="3"`)}${gC(0, 0, r - 5, 'none', `stroke="${gold ? '#c08a1e' : '#949ba5'}" stroke-width="2"`)}${gT(0, r * .3, money(c), r * (c < 100 ? .72 : .95))}</g>`;
}
const tagArt = (x, y, t) => gR(x - 34, y - 20, 68, 36, '#fff', 8, `stroke="${G_INK}" stroke-width="3"`) + gT(x, y + 8, t, 26);
// Idle things keep time with the clock, so they do not jump back to the start each time the picture is drawn again.
const gBeat = (cls, art, ms, off = 0) => `<g class="${cls}" style="animation-delay:-${Math.round((performance.now() + off) % ms)}ms">${art}</g>`;
const gCust = (id, x, y, H, k = 0) => `<g class="gcust">${gBeat('gidle', gWho(id, x, y, H), 3200, k * 700)}</g>`;
const gSteam = (x, y, s = 1) => gBeat('gsteam', [-26, 0, 26].map((d, i) => `<path d="M${x + d * s} ${y} q${-12 * s} ${-16 * s} 0 ${-32 * s} t0 ${-32 * s}" fill="none" stroke="#fff" stroke-width="${7 * s}" stroke-linecap="round" opacity="${i === 1 ? .9 : .6}"/>`).join(''), 2400);
// Nothing moved yet? A dotted arrow goes from the things to where they go.
const gArrow = (x, y, a, b) => { const mx = (x + a) / 2 + (b - y) * .18, my = (y + b) / 2 - Math.abs(a - x) * .18, t = Math.atan2(b - my, a - mx) * 180 / Math.PI; return `<g pointer-events="none" class="garrow"><path d="M${x} ${y} Q${mx} ${my} ${a} ${b}" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" opacity=".8"/><path class="gdash" d="M${x} ${y} Q${mx} ${my} ${a} ${b}" fill="none" stroke="#ff6b5e" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 15"/><path d="M-22 -17 L6 0 L-22 17 Z" transform="translate(${a} ${b}) rotate(${t})" fill="#ff6b5e" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>`; };
const wood = (y, c, dark) => WIDE(y, c) + [38, 104, 178, 262].map((d, i) => `<path d="M-900 ${y + d} H1900" stroke="${dark}" stroke-width="3" opacity=".35" stroke-dasharray="${[340, 520, 260, 440][i]} 46"/>`).join('');
const gFlags = (y, cs) => `<path d="M-900 ${y} H1900" stroke="${G_INK}" stroke-width="4"/>` + Array.from({ length: 46 }, (_, i) => `<path d="M${-890 + i * 61} ${y} h48 l-24 36 Z" fill="${cs[i % cs.length]}" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/>`).join('');
const gWindow = (x, y, w, d, out) => `<svg x="${x}" y="${y}" width="${w}" height="${d}" viewBox="0 0 200 130" preserveAspectRatio="none">${gR(0, 0, 200, 130, '#bfe6fb')}${out}</svg>${gR(x, y, w, d, 'none', 6, 'stroke="#8a5d38" stroke-width="10"')}<path d="M${x + w / 2} ${y} v${d} M${x} ${y + d / 2} h${w}" stroke="#8a5d38" stroke-width="6"/>${gR(x - 14, y + d, w + 28, 13, '#a86f45', 5)}`;
const SHOP_WALL = WIDE(-900, '#fde9d9') + Array.from({ length: 24 }, (_, i) => gR(-900 + i * 120, -900, 60, 1400, '#fbdccb')).join('') + gFlags(-2, ['#ff8f7a', '#ffd45e', '#8fd0c0', '#f59ab8']);
const SHOP_BG = SHOP_WALL + gWindow(304, 46, 196, 112, `<path d="M0 130 V92 Q60 62 120 88 T200 80 V130 Z" fill="#8cc063"/>${gR(24, 60, 48, 52, '#e98f76')}<path d="M18 62 L48 36 L78 62 Z" fill="#8a4f3d"/>${gR(40, 86, 16, 26, '#fff3c4')}<circle cx="160" cy="30" r="16" fill="#ffd45e"/>`)
  + [92, 176].map(y => gR(552, y, 420, 13, '#a86f45', 4) + gR(552, y + 13, 420, 5, 'rgba(59,42,61,.18)')).join('') + [590, 656, 722, 788, 854, 920].map((x, i) => gEm(x + 6, 88, 42, '🍫')
    + `<path d="M${x - 15} 124 h42 v44 q0 8 -8 8 h-26 q-8 0 -8 -8 Z" fill="#fff" opacity=".75"/>` + gEm(x + 6, 168, 33, i % 2 ? '🍭' : '🍬') + `<path d="M${x - 15} 126 h42 v42 q0 8 -8 8 h-26 q-8 0 -8 -8 Z" fill="none" stroke="${G_INK}" stroke-width="3"/>` + gR(x - 18, 116, 48, 11, ['#ff8f7a', '#8fd0c0', '#ffd45e'][i % 3], 4, `stroke="${G_INK}" stroke-width="3"`)).join('') + wood(262, '#c98d52', '#a86f45') + gR(-900, 262, 2800, 16, '#e0ab72');
// The market at night: the stalls over the road, the people, and the edge of our own roof.
const STALL_WALL = WIDE(-900, '#3d3370') + [[60, 60], [250, 96], [430, 50], [610, 70], [800, 48], [940, 90]].map(([x, y]) => gC(x, y, 3.5, '#fff3c4')).join('') + Array.from({ length: 9 }, (_, i) => { const x = -700 + i * 260, c = ['#e0605a', '#3fa796', '#e6a23c'][i % 3]; return gR(x + 8, 170, 214, 130, '#ffdf9a') + gR(x + 8, 222, 214, 80, '#8a4f3d') + [0, 1, 2, 3, 4, 5].map(k => `<path d="M${x + k * 38.4} 134 h38.4 v34 q-19.2 20 -38.4 0 Z" fill="${k % 2 ? '#fff6e6' : c}"/>`).join('') + [0, 1, 2].map(k => gC(x + 48 + k * 66, 206 + (k + i) % 2 * 6, 17, '#5a3a4a') + gR(x + 26 + k * 66, 220, 44, 50, ['#7a5bb0', '#c8566a', '#3f7fa6'][(k + i) % 3], 14)).join(''); }).join('')
  + Array.from({ length: 24 }, (_, i) => `<path d="M${-900 + i * 116} -900 h116 V14 q-58 40 -116 0 Z" fill="${i % 2 ? '#fff6e6' : '#d9413a'}" stroke="${G_INK}" stroke-width="3"/>`).join('');
const stallBg = () => STALL_WALL + [560, 650, 740, 830, 920].map((x, i) => gBeat('gsway', `<path d="M${x} 20 V52" stroke="${G_INK}" stroke-width="3"/>` + gEm(x, 98, 56, '🏮'), 2600, i * 430)).join('') + wood(262, '#a8683f', '#7d4a2b') + gR(-900, 262, 2800, 16, '#d9925b');
const shopBg = () => GD.nt ? stallBg() : SHOP_BG;
// Stinky tofu: one brown block, or a plate of it
const cubeArt = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 60})"><path d="M-22 -12 L-8 -22 H24 L12 -12 Z" fill="#f0c27a" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/><path d="M12 -12 L24 -22 V8 L12 20 Z" fill="#a86a2c" stroke="${G_INK}" stroke-width="3" stroke-linejoin="round"/>${gR(-22, -12, 34, 32, '#d99a45', 3, `stroke="${G_INK}" stroke-width="3"`)}<path d="M-14 -2 h8 M-4 8 h9" stroke="#a86a2c" stroke-width="3" stroke-linecap="round"/></g>`;
const gThing = (e, x, y, s) => e === 'cube' ? cubeArt(x, y - s * .34, s * .9) : e === 'tofu' ? `<ellipse cx="${x}" cy="${y - s * .04}" rx="${s * .56}" ry="${s * .19}" fill="#fff" stroke="${G_INK}" stroke-width="3"/>` + cubeArt(x - s * .24, y - s * .24, s * .5) + cubeArt(x + s * .22, y - s * .22, s * .5) + cubeArt(x, y - s * .5, s * .5) : gEm(x, y, s, e);
function gCoins(J) {
  const all = J.ways ? J.give.length : 0, W = J.ways ? S.garden.ways['c' + J.ways] = S.garden.ways['c' + J.ways] || [] : null; let hand = [], n = 0; if (W && W.length === all) W.length = 0;
  const total = () => hand.reduce((a, c) => a + c, 0), step = 810 / J.give.length;
  const draw = () => {
    let s = shopBg() + gCust(J.to, 190, 268, 236); for (let i = 0; i < J.thing.length; i += 2) s += gThing(J.thing[i], 360 + i * 65, 240, 78) + tagArt(360 + i * 65, 298, money(J.thing[i + 1])); if (J.paid) s += cashArt(J.paid, 80, 312, 1.25);
    s += gR(150, 340, 700, 146, '#fff3c4', 40, `stroke="${G_INK}" stroke-width="4" stroke-dasharray="14 10"`); hand.forEach((c, i) => { const per = hand.length > 14 ? 10 : 7, w = 680 / per, [x, y] = gSpot(i, 160, hand.length > per ? 342 : 378, w, per); s += `<g data-m="out${i}" class="gtap">${cashArt(c, x, hand.length > per ? 376 + Math.floor(i / per) * 72 : y - w / 2 + 34, 1)}</g>`; });
    s += gR(40, 508, 920, 124, '#8a5d38', 18, `stroke="${G_INK}" stroke-width="4"`); J.give.forEach((c, i) => { const x = 125 + step * (i + .5); s += cashArt(c, x + 9, 562, 1.25) + cashArt(c, x + 4, 566, 1.25) + `<g data-m="in${c}" class="gtap">${cashArt(c, x, 570, 1.25)}</g>`; }); if (!hand.length) s += gArrow(125 + step * .5 + 20, 512, 480, 420);
    gDraw(s, '');
  };
  GD.drop = (id, p) => {
    if (id.startsWith('out')) { if (p && p.y < 490 && p.y > 330) return; hand.splice(+id.slice(3), 1); pop(280); return draw(); }
    if (p && p.y > 505 || hand.length >= 20) return; hand.push(+id.slice(2)); pop(700 + (n++ % 5) * 60); draw();
  };
  const name = CAST[J.to].n, ctl = () => [W && W.length ? h('div', { class: 'gways' }, ...W.map(c => h('span', {}, J.ways / c + ' × ' + money(c)))) : null, h('div', { class: 'btns' }, gBtn(gL('Here you go ▸', '給你 ▸'), give, 'go'))];
  const give = () => {
    const t = total(), m = money(t);
    if (GD.nt) {
      const no = !t ? '手上沒有錢！' : W && new Set(hand).size > 1 ? '硬幣不一樣！再看一次。' : t < J.need ? gPick(['不夠！' + name + '還在等。', '不夠！再數一次。']) : t > J.need ? gPick(['太多了！' + name + '要跑走了！', '太多了！我會哭！']) : W && W.includes(hand[0]) ? '這個做過了！換一種。' : ''; if (no) return gMiss(no, ctl());
    }
    if (!t) return gMiss(gPick(['That is a lot of no coins.', 'The hand is still out. It has nothing in it.']), ctl());
    if (W && new Set(hand).size > 1) return gMiss('Those are not all the same. Tiny shuts his eyes. He is very let down.', ctl());
    if (t !== J.need) return gMiss(t < J.need ? gPick(['That is ' + m + '. It is not enough. ' + name + ' looks at it, and then at you.', 'That is only ' + m + '. I sold a shop that way once.', m + ' is not enough. The next one in the line has sat down.']) : gPick(['That is ' + m + '! It is too much. ' + name + ' starts to run.', m + ' is too much! Now they all want to come to this shop.', 'That is ' + m + '. Too much! I can not look.']), ctl());
    if (!W) return gWin(J.win, J.paid ? money(J.paid) + ' - ' + (J.thing.length > 2 ? '(' + money(J.thing[1]) + ' + ' + money(J.thing[3]) + ')' : money(J.thing[1])) + ' = ' + m : hand.map(money).join(' + ') + ' = ' + m);
    const c = hand[0], sum = hand.length + ' × ' + money(c) + ' = ' + m; if (W.includes(c)) return gSay('Tiny has seen that one. He wants a new one.', ctl()); W.push(c); const left = W.length < all, drop = GD.drop;
    gWin(left ? J.win : J.all, sum, left ? h('div', { class: 'btns' }, gBtn(gL('Find one more way', '再找一種'), () => { hand = []; GD.drop = drop; draw(); gSay(gL('Off you go. He is watching.', '再找一種！'), ctl()); })) : null);
  };
  gSay(J.say, ctl()); draw();
}
function gTill(J) {
  let on = []; const eq = () => on.map(i => money(J.things[i][1])).join(' + '), draw = () => {
    let s = shopBg() + gCust(J.to, 150, 268, 236) + gR(560, 330, 330, 250, '#5b6b8c', 18, `stroke="${G_INK}" stroke-width="5"`) + gR(590, 352, 270, 78, '#d8f3c9', 8, `stroke="${G_INK}" stroke-width="4"`) + gT(725, 404, on.length ? eq() + (on.length === J.things.length ? ' = ?' : '') : '', on.length > 2 ? 27 : 32) + gR(610, 452, 230, 18, '#ff6b5e', 9, 'class="gscan"') + gR(590, 488, 270, 70, '#445274', 10);
    J.things.forEach(([e, c], i) => { if (on.includes(i)) return; const x = 180 + i * 150; s += `<g data-m="${i}" class="gtap">${gR(x - 70, 370, 140, 200, 'transparent')}${gThing(J.two || e, x, 480, J.two ? 58 : 96)}${tagArt(x, 530, money(c))}</g>`; });
    on.forEach((i, k) => { s += gThing(J.two || J.things[i][0], 640 + k * 85, 545, J.two ? 34 : 54); }); if (!on.length) s += gArrow(250, 384, 600, 440); gDraw(s, '');
  };
  const pad = () => gPad(gL('That is that ▸', '好了 ▸'), v => { const need = J.things.reduce((a, t) => a + t[1], 0) / (GD.nt ? 1 : 100); if (v === need) return gWin(J.win, eq() + ' = ' + (GD.nt ? '' : '$') + need); const nm = CAST[J.to].n; if (GD.nt) return gMiss(v < need ? gPick(['不對，再多一點！', '太少了！' + nm + '好開心！']) : gPick(['太貴了！' + nm + '嚇到了！', '太多了！再算一次。']), [pad()]); gMiss(v < need ? gPick(['$' + v + '? It is more than that. ' + nm + ' says YES PLEASE, very fast.', 'It is more than $' + v + '. I have to feed the cat, you know.']) : gPick(['$' + v + '? It is not that much! ' + nm + ' has to sit down.', '$' + v + ' is too much. This is a shop, not a ship.']), [pad()]); });
  GD.drop = (id, p) => { if (p && (p.x < 500 || p.y < 290)) return; on.push(+id); [84, 84].forEach((_, k) => setTimeout(() => pop(1200), k * 90)); draw(); if (on.length === J.things.length) { GD.drop = null; gSay(gL('Beep! So how much is that?', '嗶！一共多少錢？'), [pad()]); } };
  gSay(J.say); draw();
}
/* ---------- Somebody orders, in Chinese ---------- */
const MENU = { tofu: ['臭豆腐', 'tofu', 60], tea: ['珍珠奶茶', '🧋', 50], ice: ['芒果冰', '🍧', 80] };
function gOrder(J) {
  let tray = []; const ks = Object.keys(MENU), draw = () => {
    let s = stallBg() + gCust(J.to, 190, 268, 236) + gR(300, 330, 660, 130, '#fff3c4', 30, `stroke="${G_INK}" stroke-width="4" stroke-dasharray="14 10"`); tray.forEach((k, i) => { const x = 350 + i * 80, y = 424; s += `<g data-m="out${i}" class="gtap">${gR(x - 38, y - 72, 76, 90, 'transparent')}${gThing(MENU[k][1], x, y, 64)}</g>`; });
    ks.forEach((k, i) => { const x = 290 + i * 230; s += `<g data-m="in${k}" class="gtap">${gR(x - 95, 490, 190, 140, '#c98d52', 18, `stroke="${G_INK}" stroke-width="4"`)}${gThing(MENU[k][1], x, 596, 92)}</g>`; }); if (!tray.length) s += gArrow(300, 484, 480, 400); gDraw(s, '');
  };
  GD.drop = (id, p) => { if (id.startsWith('out')) { if (p && p.y < 480) return; tray.splice(+id.slice(3), 1); pop(280); return draw(); } if (p && p.y > 480 || tray.length >= 7) return; tray.push(id.slice(2)); pop(520 + tray.length * 40); draw(); };
  const ctl = () => [h('div', { class: 'gcard' }, ...ks.map(k => h('div', {}, h('span', { class: 'noruby', html: `<svg viewBox="0 0 60 60">${gThing(MENU[k][1], 30, 48, 48)}</svg>` }), MENU[k][0]))), h('div', { class: 'btns' }, gBtn('給你 ▸', give, 'go'))];
  const give = () => {
    const c = k => tray.filter(q => q === k).length, w = k => J.want[k] || 0, odd = ks.find(k => c(k) && !w(k)), bad = ks.find(k => c(k) !== w(k)); if (!bad) return gWin(J.win, ks.filter(w).map(w).join(' + ') + (ks.filter(w).length > 1 ? ' = ' + tray.length : ' ✓'));
    gMiss(!tray.length ? '東西呢？' : odd ? '我沒有要' + MENU[odd][0] + '！' : c(bad) > w(bad) ? gPick([MENU[bad][0] + '太多了！我只有一張嘴！', MENU[bad][0] + '太多了！']) : MENU[bad][0] + '不夠！我很餓！', ctl(), J.to);
  };
  gSay(J.say, ctl(), J.to); draw();
}
/* ---------- How many boxes, or pots? ---------- */
function gBox(J) {
  const { n, per } = J, full = Math.floor(n / per), boxes = Math.ceil(n / per), zh = CJK.test(J.say); let put = 0;
  const cols = Math.min(boxes, 4), bw = 920 / 4, bh = boxes > 4 ? 150 : 200, draw = () => {
    let s = J.pot ? KITCHEN_WALL(true) + wood(360, '#d8b48e', '#b98a5e') : J.art === 'cube' ? stallBg() + wood(360, '#a8683f', '#7d4a2b') : SHOP_WALL + wood(360, '#c98d52', '#a86f45'); const rows = Math.ceil(boxes / 4); if (!J.pot) for (let q = 0; q < rows; q++) s += gR(-900, 24 + q * (bh + 14) + bh, 2800, 13, '#8a5d38'); if (boxes < 4) s += gCust(GD.who, 860, 366, 300); const shown = Math.min(boxes, Math.floor(put / per) + 1);
    for (let b = 0; b < shown; b++) {
      const x = 44 + (b % 4) * bw, y = 24 + Math.floor(b / 4) * (bh + 14), k = Math.min(per, put - b * per), pc = Math.ceil(per / 2), sz = Math.min(56, (bw - 40) / pc);
      s += J.pot ? gBeat('gflame', [30, 66, 102, 138, 174].map(d => `<path d="M${x + d - 13} ${y + bh + 34} q-6 -22 13 -40 q19 18 13 40 Z" fill="#ff9a3c" stroke="#ff6b3d" stroke-width="4"/>`).join(''), 500) + gR(x - 6, y + bh + 30, bw - 12, 108, '#5b6b8c', 12, `stroke="${G_INK}" stroke-width="4"`) + gC(x + 50, y + bh + 66, 13, '#dfe5ee') + gC(x + bw - 74, y + bh + 66, 13, '#dfe5ee') + gR(x - 16, y + 70, 24, 40, '#5b6b8c', 10) + gR(x + bw - 32, y + 70, 24, 40, '#5b6b8c', 10) + gR(x, y + 20, bw - 24, bh - 20, '#8d97a3', 34, `stroke="${G_INK}" stroke-width="5"`) + gR(x + 12, y + 30, bw - 48, bh - 46, '#dff1f7', 26) + (k ? gSteam(x + bw / 2 - 12, y + 22, .8) : '') : gR(x, y, bw - 24, bh, '#fff', 10, `stroke="${k === per ? '#2f8f5b' : G_INK}" stroke-width="5"`); for (let i = 0; i < per; i++) { const [a, c] = gSpot(i, x + (bw - 24 - pc * sz) / 2, y + (J.pot ? 20 : 0) + (bh - (J.pot ? 20 : 0) - 2 * sz) / 2, sz, pc); s += i < k ? gThing(J.art, a, c + sz * .3, sz * .84) : gC(a, c, sz * .36, 'none', 'stroke="#b9a58f" stroke-width="3" stroke-dasharray="6 6"'); }
    }
    const pw = n > 20 ? 58 : 86, pc = n > 20 ? 15 : 10; for (let i = 0; i < n - put; i++) { const [x, y] = gSpot(i, 552 - pc * pw / 2, 400, pw, pc); s += `<g data-m="${i}" class="gtap">${gR(x - pw / 2, y - pw / 2, pw, pw, 'transparent')}${gThing(J.art, x, y + pw * .3, pw * .8)}</g>`; }
    if (!put) s += gArrow(150, 384, 142, 200); gDraw(s, '');
  };
  GD.drop = (id, p) => { if (p && p.y > 380) return; put++; pop(put % per ? 420 + (put % per) * 40 : 900); draw(); };
  const ask = t => gSay(t, [gPad(J.pot ? '煮 ▸' : zh ? '好了 ▸' : 'Shut the boxes ▸', v => {
    if (v === full) { put = n; draw(); return gWin(J.win, n + ' = ' + full + ' × ' + per + (n % per ? ' + ' + n % per : '')); }
    gMiss(zh ? v < full ? J.pot ? '不夠！水餃還在排隊。' : '不夠！臭豆腐還在排隊。' : J.pot ? '太多了！有一個鍋子是空的。' : '太多了！有一個盤子是空的。' : v < full ? gPick(['I can fill more than ' + v + '. Pack some and see.', 'More than ' + v + '! They are all over my shop.']) : gPick([v + '? One of them will not be full. A sad box. Pack some and see.', 'Not ' + v + '. I can not sell a box of air. I have tried.']), [again()]);
  })]), again = () => h('div', { class: 'btns' }, gBtn(zh ? '再試一次' : 'Try again', () => ask(J.say), 'go'));
  ask(J.say); draw();
}
/* ---------- The kitchens ---------- */
const FOOD = { egg: ['蛋', 'eggs', '🥚'], potato: ['', 'potatoes', '🥔'], onion: ['', 'onions', '🧅'], salt: ['鹽', 'salt', '🧂'], water: ['水', 'water', 0, '#8fd0ea'], rice: ['米', 'rice', 0, '#fffef8'], flour: ['麵粉', 'flour', 0, '#f3e6cc'], milk: ['', 'milk', 0, '#ffffff'] };
const amount = v => (Math.floor(v) || '') + ({ .25: '¼', .5: '½' }[v % 1] || '') || '0';
// A cup of something (a smaller cup when it only holds a bit), or the thing itself
function foodArt(k, x, y, s, size = 1) {
  const f = FOOD[k]; if (f[2]) return gEm(x, y + s * .32, s * .9, f[2]);
  const w = s * (size < 1 ? size < .5 ? .5 : .64 : .84), t = w * .5; return `<path d="M${x - t} ${y - t} h${w} l${-w * .1} ${w} h${-w * .8} Z" fill="#fff" stroke="${G_INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x - t * .93} ${y - t * .62} h${w * .93} l${-w * .07} ${w * .75} h${-w * .79} Z" fill="${f[3]}"/>${f[3] === '#ffffff' ? gEm(x, y + w * .3, w * .5, '🥛') : k === 'rice' ? [-.2, .05, .25].map((d, i) => `<ellipse cx="${x + d * w}" cy="${y + (i % 2 ? .1 : -.08) * w}" rx="${w * .08}" ry="${w * .04}" fill="#d9cdbd"/>`).join('') : ''}${size < 1 ? gT(x, y + w * .34, amount(size), w * .62) : ''}`;
}
const KITCHEN_WALL = zh => WIDE(-900, zh ? '#fff0e0' : '#e4f0e6') + Array.from({ length: 28 }, (_, i) => `<path d="M${-900 + i * 100} -900 V400" stroke="#fff" stroke-width="4" opacity=".8"/>`).join('') + Array.from({ length: 13 }, (_, i) => `<path d="M-900 ${-850 + i * 100} H1900" stroke="#fff" stroke-width="4" opacity=".8"/>`).join('');
const KITCHEN_BG = zh => KITCHEN_WALL(zh) + gWindow(764, -8, 200, 142, zh ? `<path d="M0 130 V104 H200 V130 Z" fill="#8cc063"/>${gR(92, 60, 16, 56, '#8a5d38')}<ellipse cx="100" cy="46" rx="70" ry="38" fill="#4fa05a"/>${[[60, 52], [92, 66], [126, 60], [146, 44]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="8" ry="11" fill="#ffb52e"/>`).join('')}` : `<path d="M0 130 V96 Q70 74 200 100 V130 Z" fill="#a8d67f"/>${gR(56, 64, 14, 46, '#8a5d38')}<circle cx="62" cy="46" r="38" fill="#6fae52"/>${[[44, 40], [68, 30], [78, 56], [54, 62]].map(q => gC(...q, 7, '#e0453a')).join('')}<circle cx="162" cy="32" r="17" fill="#ffd45e"/>`)
  + gR(-900, 150, 1630, 13, '#a86f45') + gR(60, 186, 620, 8, '#8d97a3', 4) + [[150, 0], [330, 1], [510, 2], [640, 1]].map(([x, k], i) => gBeat('gsway', `<path d="M${x} 184 v20" stroke="${G_INK}" stroke-width="4"/>` + (k === 0 ? gR(x - 5, 200, 10, 34, '#6b4a35', 4) + gC(x, 262, 32, '#5a5560', `stroke="${G_INK}" stroke-width="4"`) + gC(x, 262, 21, '#74707c') : k === 1 ? gR(x - 4, 200, 8, 66, '#b9c2cc', 4, `stroke="${G_INK}" stroke-width="2"`) + `<path d="M${x - 19} 262 h38 q0 26 -19 26 t-19 -26 Z" fill="#b9c2cc" stroke="${G_INK}" stroke-width="4"/>` : `<path d="M${x - 30} 206 h60 v66 h-60 Z" fill="${zh ? '#f59ab8' : '#fff'}" stroke="${G_INK}" stroke-width="4"/><path d="M${x - 30} 226 h60 M${x - 30} 252 h60" stroke="${zh ? '#fff' : '#e0605a'}" stroke-width="7"/>`), 3400, i * 610)).join('')
  + wood(330, zh ? '#c98d52' : '#d9a878', zh ? '#a86f45' : '#b98a5e') + gR(-900, 330, 2800, 14, '#eac08f');
function gMix(J) {
  const zh = CJK.test(J.say), ks = Object.keys(J.card), times = J.serves ? J.eats / J.serves : 1, size = k => (J.scoop || {})[k] || 1, need = k => J.card[k] * times / size(k); let bowl = [];
  const draw = () => {
    let s = KITCHEN_BG(zh) + gCust(GD.who, 860, 336, 262); ks.forEach((k, i) => { const x = 110 + i * 185; s += `<g data-m="in${k}" class="gtap">${gR(x - 70, 20, 140, 130, 'transparent')}${foodArt(k, x, 88, 118, size(k))}</g>`; });
    s += `<path d="M170 400 H750 Q740 610 460 616 Q180 610 170 400 Z" fill="#f59ab8" stroke="${G_INK}" stroke-width="6"/><ellipse cx="460" cy="400" rx="290" ry="34" fill="#ffd9e6" stroke="${G_INK}" stroke-width="6"/>`;
    s += '<g class="gin">'; const per = 9, w = Math.min(60, 500 / per), byKind = bowl.map((k, i) => [k, i]).sort((a, b) => ks.indexOf(a[0]) - ks.indexOf(b[0])); let row = 0, col = 0, last = null; byKind.forEach(([k, i]) => { if (last && k !== last || col >= per) { row++; col = 0; } last = k; const x = 220 + (col++ + .5) * w, y = 414 + row * 50; s += `<g data-m="out${i}" class="gtap">${gR(x - w / 2, y - 24, w, 50, 'transparent')}${foodArt(k, x, y, 56, size(k))}</g>`; });
    s += '</g>'; if (!bowl.length) s += gArrow(130, 160, 330, 386); gDraw(s, '');
  };
  GD.drop = (id, p) => {
    if (id.startsWith('out')) { if (p && p.y > 350 && p.x < 770) return; bowl.splice(+id.slice(3), 1); pop(280); return draw(); }
    const k = id.slice(2); if (p && (p.y < 300 || p.x > 800) || bowl.filter(q => q === k).length >= 9) return; bowl.push(k); FOOD[k][2] ? pop(440) : hotSound('splash'); draw();
  };
  const faces = m => h('div', { class: 'eat' }, '🍽️', ...Array.from({ length: m }, (_, i) => portrait(['bf', GD.who, zh ? 'agong' : 'grandad', 'bao', 'cocoa', 'pip'][i])));
  const card = bad => h('div', { class: 'gcard' }, J.serves ? faces(J.serves) : null, ...ks.map(k => h('div', { class: k === bad ? 'bad' : '' }, h('span', { class: 'noruby', html: `<svg viewBox="0 0 60 60">${foodArt(k, 30, 30, 54)}</svg>` }), h('b', {}, amount(J.card[k])), zh ? FOOD[k][0] : J.card[k] === 1 && FOOD[k][2] ? { onion: 'onion', egg: 'egg', potato: 'potato', salt: 'salt' }[k] : FOOD[k][1])));
  const ctl = bad => [card(bad), J.serves ? h('div', { class: 'gcard now' }, faces(J.eats)) : null, h('div', { class: 'btns' }, gBtn(zh ? '好了 ▸' : 'Mix it ▸', mix, 'go'))];
  const mix = () => {
    const bad = ks.find(k => bowl.filter(q => q === k).length !== need(k)); if (!bad) GD.pic.querySelector('.glay svg').insertAdjacentHTML('beforeend', `<g class="gspoon"><path d="M470 470 L600 250" stroke="#a86f45" stroke-width="20" stroke-linecap="round"/><ellipse cx="462" cy="486" rx="30" ry="38" transform="rotate(30 462 486)" fill="#c98d52" stroke="${G_INK}" stroke-width="4"/></g>` + (J.scoop ? '' : gSteam(460, 372, 1.5))); if (!bad) return gWin(J.win, J.scoop ? ks.map(k => need(k) + ' × ' + amount(size(k)) + ' = ' + amount(J.card[k])).join(', ') : times > 1 ? ks.map(k => times + ' × ' + J.card[k] + ' = ' + need(k)).join(', ') : times < 1 ? ks.map(k => J.card[k] + ' = ' + need(k) + ' + ' + need(k)).join(', ') : ks.map(k => need(k)).join(' + ') + ' = ' + bowl.length);
    const v = bowl.filter(q => q === bad).length, more = v > need(bad), f = FOOD[bad];
    gMiss(zh ? more ? gPick([f[0] + '太多了！湯站起來了！', f[0] + '太多了！鍋子說：「不要！」']) : gPick([f[0] + '不夠！外公會哭。', f[0] + '不夠！再看一次。']) : more ? gPick(['Too much! I see ' + v + ' in there. It is getting up. It wants to go out.', v + ' is too many! It will not fit in the pan, or in Grandad.']) : gPick(['I only see ' + v + ' in there. It needs more. Grandad could eat that by mistake.', 'Not enough! That is a snack for an ant.']), ctl(bad));
  };
  gSay(J.say, ctl()); draw();
}
function gShare(J) {
  const zh = CJK.test(J.say), P = J.to.length, pw = 960 / P; let at = Array(J.n).fill(-1); const on = k => at.filter(a => a === k).length;
  const draw = () => {
    let s = KITCHEN_BG(zh); J.to.forEach((w, k) => { const x = 20 + pw * (k + .5); s += gCust(w, x, 240, Math.min(200, pw * 1.1), k); }); s += WIDE(222, zh ? '#c98d52' : '#d9a878'); const nth = {};
    J.to.forEach((w, k) => { const x = 20 + pw * (k + .5); s += `<ellipse cx="${x}" cy="330" rx="${Math.min(130, pw / 2 - 8)}" ry="84" fill="#fff" stroke="${G_INK}" stroke-width="5"/><ellipse cx="${x}" cy="330" rx="${Math.min(130, pw / 2 - 8) - 18}" ry="66" fill="none" stroke="#d5dfe8" stroke-width="4"/>`; });
    at.forEach((a, i) => { let x, y; if (a < 0) [x, y] = gSpot(nth.p = nth.p === undefined ? 0 : nth.p + 1, 500 - 8 * 88 / 2, 446, 88, 8); else { const q = nth[a] = nth[a] === undefined ? 0 : nth[a] + 1, per = 3, w = 50; x = 20 + pw * (a + .5) + (q % per - 1) * w; y = 296 + (Math.floor(q / per) % 3) * 36; } const z = a < 0 ? 72 : 48; s += `<g data-m="${i}" class="gtap${a < 0 ? '' : ' gon'}">${gR(x - z / 2, y - z / 2, z, z, 'transparent')}${gEm(x, y + z * .34, z * .92, J.art)}</g>`; }); if (at.every(a => a < 0)) s += gArrow(236, 456, 20 + pw * .5 + 10, 372);
    gDraw(s, '');
  };
  GD.drop = (id, p) => { if (!p) return; at[+id] = p.y > 425 ? -1 : Math.max(0, Math.min(P - 1, Math.floor((p.x - 20) / pw))); pop(at[+id] < 0 ? 280 : 420 + at[+id] * 60); draw(); };
  const ctl = () => [h('div', { class: 'gtip' }, zh ? null : 'Put them on the plates.'), h('div', { class: 'btns' }, gBtn(zh ? '吃飯了 ▸' : 'Dinner! ▸', eat, 'go'))];
  const eat = () => {
    const c = J.to.map((_, k) => on(k)), left = on(-1), min = Math.min(...c), max = Math.max(...c), low = CAST[J.to[c.indexOf(min)]].n, top = CAST[J.to[c.indexOf(max)]].n;
    if (min === max && left < (J.left ? P : 1)) { GD.pic.querySelectorAll('.gon').forEach((g, i) => { g.style.animation = `gnom .3s ${900 + i * 90}ms both`; }); return gWin(J.win, J.n + ' = ' + P + ' × ' + min + (left ? ' + ' + left : '')); }
    if (min !== max) return gMiss(zh ? '不一樣多！' + low + '會哭！' : gPick([top + ' has ' + max + '. ' + low + ' has ' + min + '. ' + low + ' has gone very quiet.', max + ' for ' + top + ', and ' + min + ' for ' + low + '? There will be tears.']), ctl());
    gMiss(zh ? '還有' + J.art + '！再分一次！' : 'It is fair. But there are still ' + left + ' left! They can all have more.', ctl());
  };
  gSay(J.say, ctl()); draw();
}
