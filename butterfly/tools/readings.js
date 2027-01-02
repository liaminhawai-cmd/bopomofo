/* Rebuilds ../readings.js: bopomofo for every Chinese character in the game files.
   Needs Node and two packages:  npm i pinyin-pro opencc-js   (in this folder)
   Run:  node readings.js
   Each string is read in context (as simplified Chinese, so word splitting works),
   turned into bopomofo, then the Taiwan fixes below are applied. Check new words by eye. */
const fs = require('fs'), path = require('path');
const { pinyin } = require('pinyin-pro'); const OpenCC = require('opencc-js');
const t2s = OpenCC.Converter({ from: 'tw', to: 'cn' });
const dir = path.join(__dirname, '..');
const INI = { b:'ㄅ',p:'ㄆ',m:'ㄇ',f:'ㄈ',d:'ㄉ',t:'ㄊ',n:'ㄋ',l:'ㄌ',g:'ㄍ',k:'ㄎ',h:'ㄏ',j:'ㄐ',q:'ㄑ',x:'ㄒ',zh:'ㄓ',ch:'ㄔ',sh:'ㄕ',r:'ㄖ',z:'ㄗ',c:'ㄘ',s:'ㄙ' };
const FIN = { a:'ㄚ',o:'ㄛ',e:'ㄜ',ê:'ㄝ',ai:'ㄞ',ei:'ㄟ',ao:'ㄠ',ou:'ㄡ',an:'ㄢ',en:'ㄣ',ang:'ㄤ',eng:'ㄥ',ong:'ㄨㄥ',er:'ㄦ',
  i:'ㄧ',ia:'ㄧㄚ',ie:'ㄧㄝ',iao:'ㄧㄠ',iu:'ㄧㄡ',iou:'ㄧㄡ',ian:'ㄧㄢ',in:'ㄧㄣ',iang:'ㄧㄤ',ing:'ㄧㄥ',iong:'ㄩㄥ',io:'ㄧㄛ',
  u:'ㄨ',ua:'ㄨㄚ',uo:'ㄨㄛ',uai:'ㄨㄞ',ui:'ㄨㄟ',uei:'ㄨㄟ',uan:'ㄨㄢ',un:'ㄨㄣ',uen:'ㄨㄣ',uang:'ㄨㄤ',ueng:'ㄨㄥ',
  ü:'ㄩ',üe:'ㄩㄝ',üan:'ㄩㄢ',ün:'ㄩㄣ' };
function zy(py) {
  let m = py.match(/^([a-zü]+)(\d)$/); if (!m) return null;
  let [, s, t] = m; s = s.replace(/v/g, 'ü');
  if (s === 'er') return wrap('ㄦ', t);
  if (/^(m|n|ng|hm|hng)$/.test(s)) return null;
  let ini = '';
  if (s.startsWith('y')) s = s.startsWith('yu') ? 'ü' + s.slice(2) : s.startsWith('yi') ? 'i' + s.slice(2) : 'i' + s.slice(1);
  else if (s.startsWith('w')) s = s.startsWith('wu') ? 'u' + s.slice(2) : 'u' + s.slice(1);
  else { const i = ['zh','ch','sh'].find(x => s.startsWith(x)) || s[0]; if (INI[i]) { ini = INI[i]; s = s.slice(i.length); } }
  if (/^[ㄓㄔㄕㄖㄗㄘㄙ]$/.test(ini) && s === 'i') return wrap(ini, t);
  if (/^[ㄐㄑㄒ]$/.test(ini) && s.startsWith('u')) s = 'ü' + s.slice(1);
  if (s === 'ue') s = 'üe';
  const f = FIN[s]; if (f === undefined) return null;
  return wrap(ini + f, t);
}
function wrap(b, t) { return t === '0' || t === '5' ? '˙' + b : b + ['', '', 'ˊ', 'ˇ', 'ˋ'][+t]; }
const counts = {}, seen = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'readings.js')) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const m of src.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) {
    const s = m[1]; if (!/[㐀-鿿]/.test(s)) continue;
    const z = t2s(s); if ([...z].length !== [...s].length) { console.error('len', s); continue; }
    const pys = pinyin(z, { type: 'array', toneType: 'num', toneSandhi: false });
    const chars = [...s];
    if (pys.length !== chars.length) { console.error('align', s); continue; }
    chars.forEach((c, i) => { if (!/[㐀-鿿]/.test(c)) return; const r = zy(pys[i]); if (!r) { console.error('nozy', c, pys[i]); return; } (counts[c] = counts[c] || {})[r] = (counts[c][r] || 0) + 1; (seen[c + ' ' + r] = seen[c + ' ' + r] || new Set()).add([chars[i - 1] || '', c, chars[i + 1] || ''].join('|')); });
  }
}
const c = counts;
const multi = Object.entries(counts).filter(([c, o]) => Object.keys(o).length > 1);
console.log(Object.keys(counts).length, 'chars;', multi.length, 'with >1 reading');
console.log(multi.map(([c, o]) => c + JSON.stringify(o)).join('\n'));

// Taiwan readings and words where context changes the sound.
const FIX = { 血: 'ㄒㄧㄝˇ', 嬤: 'ㄇㄚˋ', 垃: 'ㄌㄜˋ', 圾: 'ㄙㄜˋ', 歡: 'ㄏㄨㄢ', 覺: 'ㄐㄩㄝˊ', 個: 'ㄍㄜˋ', 明: 'ㄇㄧㄥˊ', 伯: 'ㄅㄛˊ', 婆: 'ㄆㄛˊ',
  腐: 'ㄈㄨˇ', 宜: 'ㄧˊ', 誰: 'ㄕㄟˊ', 種: 'ㄓㄨㄥˋ', 教: 'ㄐㄧㄠ', 嗨: 'ㄏㄞ', 喔: 'ㄛ', 媽: 'ㄇㄚ', 爸: 'ㄅㄚˋ', 哥: 'ㄍㄜ', 妹: 'ㄇㄟˋ', 了: '˙ㄌㄜ', 啦: '˙ㄌㄚ', 服: 'ㄈㄨˊ', 籠: 'ㄌㄨㄥˊ', 頭: 'ㄊㄡˊ', 便: 'ㄅㄧㄢˋ' };
const SKIP = '媠矣';   // written Taiwanese, not Mandarin
const out = {};
Object.keys(c).sort().forEach(k => { if (SKIP.includes(k)) return; out[k] = FIX[k] || Object.entries(c[k]).sort((a, b) => b[1] - a[1])[0][0]; });
// As Taiwan's school books write them: 朋友, 聰明, 便宜 and 豆腐 keep their full second tone (the light tone there is a northern habit).
const WORDS = { 空隙: ['ㄎㄨㄥˋ', 0], 應該: ['ㄧㄥ', 0], 耳朵: [0, '˙ㄉㄨㄛ'], 罐頭: [0, '˙ㄊㄡ'], 磚頭: [0, '˙ㄊㄡ'], 拳頭: [0, '˙ㄊㄡ'], 樂團: ['ㄩㄝˋ', 0], 音樂: [0, 'ㄩㄝˋ'], 家長: [0, 'ㄓㄤˇ'], 重來: ['ㄔㄨㄥˊ', 0], 烤得: [0, '˙ㄉㄜ'], 頭髮: [0, 'ㄈㄚˇ'], 假髮: [0, 'ㄈㄚˇ'], 企鵝: ['ㄑㄧˋ', 0], 叔叔: ['ㄕㄨˊ', '˙ㄕㄨ'], 星星: [0, '˙ㄒㄧㄥ'], 寶寶: [0, '˙ㄅㄠ'], 輪子: [0, '˙ㄗ'], 蓋子: [0, '˙ㄗ'], 罐子: [0, '˙ㄗ'], 籃子: [0, '˙ㄗ'], 桶子: [0, '˙ㄗ'], 刷子: [0, '˙ㄗ'], 梳子: [0, '˙ㄗ'], 孫子: [0, '˙ㄗ'], 墊子: [0, '˙ㄗ'], 鞭子: [0, '˙ㄗ'], 池子: [0, '˙ㄗ'], 句子: [0, '˙ㄗ'], 豆子: [0, '˙ㄗ'], 掃地: ['ㄙㄠˇ', 0], 便宜: ['ㄆㄧㄢˊ', 'ㄧˊ'], 石頭: [0, '˙ㄊㄡ'], 木頭: [0, '˙ㄊㄡ'], 饅頭: [0, '˙ㄊㄡ'], 放假: [0, 'ㄐㄧㄚˋ'], 風假: [0, 'ㄐㄧㄚˋ'], 記得: [0, '˙ㄉㄜ'], 衣服: [0, '˙ㄈㄨ'], 舒服: [0, '˙ㄈㄨ'], 湯匙: [0, 'ㄔˊ'], 鑰匙: [0, '˙ㄕ'], 廣播: [0, 'ㄅㄛˋ'], 燈籠: [0, '˙ㄌㄨㄥ'], 這種: [0, 'ㄓㄨㄥˇ'], 那種: [0, 'ㄓㄨㄥˇ'], 伯伯: [0, '˙ㄅㄛ'], 婆婆: [0, '˙ㄆㄛ'], 太太: [0, '˙ㄊㄞ'],
  兔子: [0, '˙ㄗ'], 鴿子: [0, '˙ㄗ'], 椰子: [0, '˙ㄗ'], 房子: [0, '˙ㄗ'], 鞋子: [0, '˙ㄗ'], 柱子: [0, '˙ㄗ'], 獅子: [0, '˙ㄗ'], 猴子: [0, '˙ㄗ'], 院子: [0, '˙ㄗ'], 下子: [0, '˙ㄗ'], 倒垃: ['ㄉㄠˋ', 0], 袋子: [0, '˙ㄗ'], 靴子: [0, '˙ㄗ'], 盒子: [0, '˙ㄗ'], 車子: [0, '˙ㄗ'], 案子: [0, '˙ㄗ'], 椅子: [0, '˙ㄗ'], 筷子: [0, '˙ㄗ'], 杯子: [0, '˙ㄗ'], 鴨子: [0, '˙ㄗ'], 扇子: [0, '˙ㄗ'], 旗子: [0, '˙ㄗ'], 帽子: [0, '˙ㄗ'], 梯子: [0, '˙ㄗ'], 葉子: [0, '˙ㄗ'], 網子: [0, '˙ㄗ'], 鼻子: [0, '˙ㄗ'], 褲子: [0, '˙ㄗ'], 梨子: [0, '˙ㄗ'], 鉗子: [0, '˙ㄗ'], 鍋子: [0, '˙ㄗ'], 沙子: [0, '˙ㄗ'], 影子: [0, '˙ㄗ'], 架子: [0, '˙ㄗ'], 攤子: [0, '˙ㄗ'], 棍子: [0, '˙ㄗ'], 牌子: [0, '˙ㄗ'], 肚子: [0, '˙ㄗ'], 爪子: [0, '˙ㄗ'],
  長大: ['ㄓㄤˇ', 0], 隊長: [0, 'ㄓㄤˇ'], 種子: ['ㄓㄨㄥˇ', '˙ㄗ'], 樣子: [0, '˙ㄗ'], 種類: ['ㄓㄨㄥˇ', 0], 咳嗽: ['ㄎㄜˊ', 0], 好噁: [0, 'ㄜˇ'], 休息: [0, 'ㄒㄧˊ'], 蛋捲: [0, 'ㄐㄩㄢˇ'], 睡著: [0, 'ㄓㄠˊ'], 著火: ['ㄓㄠˊ', 0], 鬍子: [0, '˙ㄗ'], 粽子: [0, '˙ㄗ'], 划龍: ['ㄏㄨㄚˊ', 0], 銀行: [0, 'ㄏㄤˊ'],
  星期: [0, 'ㄑㄧˊ'], 微笑: ['ㄨㄟˊ', 0], 蝸牛: ['ㄍㄨㄚ', 0], 部分: [0, 'ㄈㄣˋ'], 炸的: ['ㄓㄚˊ', 0], 轉圈: ['ㄓㄨㄢˋ', 0], 昏倒: [0, 'ㄉㄠˇ'], 答應: ['ㄉㄚ', 'ㄧㄥˋ'], 漆彈: [0, 'ㄉㄢˋ'], 舌頭: [0, '˙ㄊㄡ'],
  睡覺: [0, 'ㄐㄧㄠˋ'], 豆腐: [0, 'ㄈㄨˇ'], 手和: [0, 'ㄏㄢˋ'], 腐和: [0, 'ㄏㄢˋ'], 一種: [0, 'ㄓㄨㄥˇ'], 一覺: [0, 'ㄐㄧㄠˋ'], 認識: [0, 'ㄕˋ'], 數了: ['ㄕㄨˇ', 0], 再數: [0, 'ㄕㄨˇ'], 媽媽: [0, '˙ㄇㄚ'], 爸爸: [0, '˙ㄅㄚ'], 哥哥: [0, '˙ㄍㄜ'],
  妹妹: [0, '˙ㄇㄟ'], 姐姐: [0, '˙ㄐㄧㄝ'], 弟弟: [0, '˙ㄉㄧ'], 謝謝: [0, '˙ㄒㄧㄝ'], 奶奶: [0, '˙ㄋㄞ'], 爺爺: [0, '˙ㄧㄝ'], 什麼: [0, '˙ㄇㄜ'], 怎麼: [0, '˙ㄇㄜ'], 朋友: [0, 'ㄧㄡˇ'], 餃子: [0, '˙ㄗ'], 盤子: [0, '˙ㄗ'], 包子: [0, '˙ㄗ'], 桌子: [0, '˙ㄗ'], 瓶子: [0, '˙ㄗ'], 孩子: [0, '˙ㄗ'], 襪子: [0, '˙ㄗ'], 橘子: [0, '˙ㄗ'], 骨頭: [0, '˙ㄊㄡ'], 枕頭: [0, '˙ㄊㄡ'], 流血: [0, 'ㄒㄧㄝˇ'], 睡得: [0, '˙ㄉㄜ'], 得懂: ['˙ㄉㄜ', 0], 東西: [0, '˙ㄒㄧ'], 聰明: [0, 'ㄇㄧㄥˊ'], 漂亮: [0, '˙ㄌㄧㄤ'], 了解: ['ㄌㄧㄠˇ', 0] };
fs.writeFileSync(path.join(dir, 'readings.js'), `/* Bopomofo for every character the game shows (Taiwan readings).
   Made by tools/readings.js from the game's own text: run it again after adding
   new Chinese lines. CHARACTERS (../data) and ZY_EXTRA win over this list.
   ZY_WORDS fixes words where one character changes sound, e.g. 媽媽 = ㄇㄚ ˙ㄇㄚ. */
const ZY_READ = ${JSON.stringify(out)};
const ZY_WORDS = ${JSON.stringify(WORDS)};
`);
console.log(Object.keys(out).length);

/* Check: places where the engine hears another sound than the game will show. KNOWN ones have been looked at (Taiwan's reading is the one shown).
   Anything printed here is new: look it up (moedict.tw), then add the word to WORDS, or the pair to KNOWN. It can not see where the engine itself has a mainland reading (湯匙, 廣播). */
const KNOWN = new Set('血 ㄒㄩㄝˋ,蔔 ㄅㄨˇ,歡 ˙ㄏㄨㄢ,子 ㄗˇ,啦 ㄌㄚ,嗨 ㄏㄟ,喔 ㄨㄛ,垃 ㄌㄚ,圾 ㄐㄧ,個 ˙ㄍㄜ,教 ㄐㄧㄠˋ,家 ˙ㄐㄧㄚ,誰 ㄕㄨㄟˊ,思 ㄙ,了 ㄌㄧㄠˇ,娃 ˙ㄨㄚ,嬤 ㄇㄛˊ,巴 ㄅㄚ,李 ㄌㄧˇ,只 ㄓ,種 ㄓㄨㄥˇ,好 ㄏㄠˋ,上 ˙ㄕㄤ'.split(','));
Object.entries(seen).forEach(([k, at]) => {
  const [ch, heard] = k.split(' '), bad = [...at].filter(x => { const [a, , b] = x.split('|'), w1 = WORDS[ch + b], w0 = WORDS[a + ch]; return ((w1 && w1[0]) || (w0 && w0[1]) || out[ch]) !== heard && !(w1 && w1[0]) && !(w0 && w0[1]); });
  if (bad.length && out[ch] && !KNOWN.has(k)) console.log('LOOK:', ch, 'shows', out[ch] + ', heard', heard, 'in', bad.map(x => x.replace(/\|/g, '')).slice(0, 8).join(' '));
});
