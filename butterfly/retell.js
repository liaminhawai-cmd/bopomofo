/* Telling the story again. On the map between chapters somebody wants to hear about an adventure, and she can fly to anybody and ask (people.js).
   Butterfly tells it in four or five short bits, and the old picture comes back in a thought cloud, with everybody as they were.
   The listener does not know every word: 外婆 and 外公 get stuck on an English word, the others on a Chinese one. Zoe drags the right word onto it.
   "The end!" is there from the first bit. She can stop when she likes, and next time it goes on from there.

   TALES[chapter] = { t, e (its button), to (who was not there, so it is new to them), bits: [[scene, line, text, 'wrong,words'], ...] }
     line = how many of the scene's lines have been said: that is how the picture looks. {word} = one of TELL_WORDS.
     A bit from a scene she did not play is left out, so it is the story as SHE played it.
   LISTENERS[who]: hi (yes, please!), was (they were in this one), after (only once this chapter is read), end (at the end: one for each chapter, or any), short (if she stops early). Ordinary lines, see story.js. */
const TELL_WORDS = {
  trolley: ['購物車', '🛒'], tram: ['電車', '🚋'],
  robber: ['小偷', '🦹'], chocs: ['巧克力', '🍫'], choc: ['巧克力', '🍫'], dog: ['狗', '🐕'], green: ['綠色', '🟢'], sun: ['太陽', '☀️'], hot: ['熱', '🥵'], taxi: ['計程車', '🚕'],
  man: ['人', '🧍'], broccoli: ['花椰菜', '🥦'], plane: ['飛機', '✈️'], socks: ['襪子', '🧦'], sock: ['襪子', '🧦'], granny: ['婆婆', '👵'], celery: ['芹菜', '🥬'],
  food: ['食物', '🍱'], chopsticks: ['筷子', '🥢'], fish: ['魚', '🐟'], bucket: ['水桶', '🪣'], rubbish: ['垃圾', '🗑️'], song: ['歌', '🎵'], train: ['捷運', '🚇'],
  'bubble tea': ['珍珠奶茶', '🧋'], sticker: ['貼紙', '🏷️'], 'ice cream': ['冰淇淋', '🍦'], beach: ['海邊', '🏖️'], window: ['窗戶', '🪟'], cold: ['冰', '🧊'], apples: ['蘋果', '🍎'],
  typhoon: ['颱風', '🌀'], school: ['學校', '🏫'], kite: ['風箏', '🪁'], temple: ['廟', '⛩️'], garden: ['花園', '🌷'], rice: ['飯', '🍚'],
  king: ['國王', '👑'], sea: ['海', '🌊'], shell: ['貝殼', '🐚'], legs: ['腳', '🦵'], bird: ['鳥', '🐦'], bottle: ['瓶子', '🍾'], sandwich: ['三明治', '🥪'], keys: ['鑰匙', '🔑'], note: ['信', '✉️'], boy: ['男生', '👦'],
  toilet: ['廁所', '🚽'], door: ['門', '🚪'], pillow: ['枕頭', '🛏️'], snow: ['雪', '❄️'], peanuts: ['花生', '🥜'], potato: ['馬鈴薯', '🥔'], soldiers: ['士兵', '💂'],
  bones: ['骨頭', '🦴'], pineapple: ['鳳梨', '🍍'], bun: ['麵包', '🍞'], bowls: ['碗', '🥣'], truck: ['車', '🚛'], flower: ['花', '🌸'], card: ['卡片', '💌'], heart: ['心', '❤️'],
  burger: ['漢堡', '🍔'], soup: ['湯', '🍲'], sugar: ['糖', '🍬'], four: ['四', '4️⃣'], plates: ['盤子', '🍽️'], tree: ['樹', '🌳'], dinners: ['晚餐', '🍛'],
  bags: ['行李', '🧳'], neighbours: ['鄰居', '👨‍👩‍👧'], spoons: ['湯匙', '🥄'], bath: ['浴缸', '🛁'], jelly: ['果凍', '🍮'], undies: ['內褲', '🩲'], jeans: ['牛仔褲', '👖'], clothes: ['衣服', '👕'], bin: ['垃圾桶', '🗑️'], shirt: ['襯衫', '👔'],
  asleep: ['睡著了', '😴'], chess: ['象棋', '♟️'], bum: ['屁股', '🍑'], horse: ['馬', '🐴'], feet: ['腳', '🐾'], cat: ['貓', '🐈'], shoes: ['鞋子', '👟'], stick: ['棍子', '🪵'], water: ['水', '💧'], sheep: ['羊', '🐑'], grass: ['草地', '🌿'], three: ['三', '3️⃣'] };
const TALES = {
  ep1: { t: 'The choc robber', e: '🍫', to: ['ama', 'agong', 'bmama', 'grandad'], bits: [
    ['open', 5, 'A {robber} took all the {chocs} in the shop!', 'dog,socks'],
    ['pip', 3, 'A {dog} found a footprint. It was big and {green}.', 'potato,hot'],
    ['fly', 5, 'It was so {hot} that Captain Cocoa went drip, drip, drip.', 'cold'],
    ['taxi', 8, 'We got a {taxi}. It drove into a car wash!', 'bath'],
    ['shop2', 4, 'The robber was not a {man}. He was a big {broccoli}!', 'bird,sandwich'],
    ['tag2', 2, 'He ran off to get a {plane}. He took ten {socks} with him.', 'kite,dinners']] },
  ep2: { t: 'The bun that talked', e: '🥟', to: ['bmama', 'grandad', 'mack'], bits: [
    ['fly', 7, 'I sat on the wing of a {plane}. The Baron was in it, eating {broccoli}!', 'truck,undies'],
    ['airport', 9, 'I grabbed the Baron! But it was not him. It was a {granny} and her {celery}.', 'king,jelly'],
    ['bao', 2, 'I picked up my {food} with my {chopsticks}. My food said, "Do not eat me!"', 'sock,spoons'],
    ['fish2', 4, 'A {fish} winked at me. Now he lives in a {bucket}.', 'potato,burger'],
    ['truck', 4, 'The {rubbish} truck sang a {song}. So we all ran!', 'soup,sandwich']] },
  ep3: { t: 'The green night market', e: '🏮', to: ['ama', 'agong', 'bmama', 'grandad', 'mack'], bits: [
    ['mrt2', 1, 'A lady said, "No {food} on the {train}!" But 包包 IS food.', 'snow,pillow'],
    ['tea2', 1, '包包 got into a big {bubble tea}. He went round and round.', 'burger'],
    ['claw2', 5, 'A claw machine grabbed 包包! He came out with a {sock}.', 'bird'],
    ['baron', 3, 'Splat! The Baron painted a {dog}. Now it is {green}.', 'taxi,cold'],
    ['sorry', 0, 'Then he fell into a {bucket} of {fish} balls!', 'shirt,snow']] },
  ep4: { t: 'The green ice cream', e: '🍦', to: ['ama', 'agong'], bits: [
    ['customs2', 5, 'A {dog} sniffed my bag and found 包包! Now 包包 has a {sticker}.', 'sandwich,shirt'],
    ['van', 3, 'The Baron had a van at the {beach}. He sold green {ice cream}.', 'bath,jeans'],
    ['jump', 4, 'Captain Cocoa jumped on the van. Now the {window} had {choc} all over it!', 'king,jelly'],
    ['steam', 3, '包包 got very {hot}. His steam went all over the {window}!', 'cold,granny'],
    ['freezer', 3, 'All the {chocs} were in the back of the van. They were still {cold}!', 'bones,hot'],
    ['marsh2', 1, 'Then we went to see Grandad. He ate so many {apples} that he could not talk.', 'spoons']] },
  ep5: { t: 'The big storm', e: '🌀', to: ['bmama', 'grandad', 'mack'], bits: [
    ['news2', 1, 'A big {typhoon} came. There was no {school}!', 'potato,toilet'],
    ['kite', 8, 'The Baron had a very big {kite}. The tail was made of {socks}!', 'sandwich,soldiers'],
    ['cut2', 1, 'I cut the string. The {kite} flew over the {temple}, and so did the Baron!', 'granny,burger'],
    ['ama', 7, 'He fell into 外婆\'s {garden}. She gave him {rice}. Then she gave him more.', 'soup,bones'],
    ['garden', 8, 'Then 外公 woke up. He said, "I saw a {green} {man}!"', 'cold,bun']] },
  ep6: { t: 'The bird with a full beak', e: '🐚', to: ['ama', 'agong'], bits: [
    ['castle', 3, '包包 was the {king} of my sandcastle. Then the {sea} came in.', 'toilet,taxi'],
    ['shells', 3, 'I found a {shell} with {legs}. It ran after 包包.', 'sandwich,jeans'],
    ['kev', 5, 'Then we met a big {bird}. He had a {bottle} in his beak.', 'robber,truck'],
    ['sandwich', 2, 'I gave him a {sandwich}. Out came Grandad\'s {keys}!', 'sock,legs'],
    ['bottle3', 0, 'There was a {note} in the bottle. It was from a {boy} in China!', 'bird,potato']] },
  ep7: { t: '外公 and the long wall', e: '🧱', to: ['ama', 'bmama', 'grandad', 'mack'], bits: [
    ['doors', 2, '外公 had to go to the {toilet}. The sign said MEN. But in China, MEN is a {door}!', 'school,bun'],
    ['walltop', 5, 'Then he sat on his {pillow} and slid down the Great Wall in the {snow}.', 'burger,soup'],
    ['food', 10, 'He asked for {peanuts}. He got nine plates of {potato}!', 'soldiers,undies'],
    ['army', 7, 'Then we lost him. He was asleep in a row of clay {soldiers}.', 'neighbours']] },
  ep8: { t: '小龍 and the pineapple', e: '🍍', to: ['bmama', 'grandad', 'mack'], bits: [
    ['land', 8, '小龍 saw ㄅㄆㄇ on a sign. He said, "Why are there {fish} {bones}?"', 'choc,legs'],
    ['fruit', 5, 'He got a {pineapple} {bun}. There was no pineapple in it!', 'garden,shirt'],
    ['dinner', 8, 'He ate five {bowls} of {rice}. Then he asked for more!', 'bags,snow'],
    ['truck', 5, 'He gave the rubbish {truck} a {flower}. He liked its song.', 'toilet,burger'],
    ['post2', 3, 'He made 外公 a {card}. This time the 愛 has a {heart} in it.', 'bath,fish']] },
  ep9: { t: 'The eleven soups', e: '🍲', to: ['mack'], bits: [
    ['lot', 5, '外婆 got a {burger} with the lot. It had a {fish} in it. And the menu!', 'pillow,taxi'],
    ['tang', 7, 'Grandad asked for {soup}. He got {sugar}! He asked again. He got more sugar.', 'snow,undies'],
    ['tapas2', 1, 'Ama said "Sí." 外公 thinks that is {four}. We got forty-four {plates}!', 'hot,neighbours'],
    ['home2', 4, 'Then we all sat under a {tree}. I got four {dinners}!', 'fish,keys']] },
  ep10: { t: 'The wrong truck', e: '🚛', to: ['agong', 'mack'], bits: [
    ['nevvan', 5, '外婆 heard a {song}. So she put her {rubbish} in the ice cream van!', 'potato,clothes'],
    ['left', 5, '外婆 went home with six {bags}. But 外公 was still under the {tree}!', 'bones,bath'],
    ['queue', 4, 'Then Grandad heard a song. He asked a {rubbish} truck for {ice cream}.', 'choc,peanuts'],
    ['spoons', 3, 'The next night all the {neighbours} ran out. They had {spoons}!', 'soldiers,fish'],
    ['last', 1, 'Now the truck has rubbish in the back and {ice cream} in the front.', 'soldiers']] },
  ep11: { t: 'Dusty\'s pants', e: '🤠', to: ['ama', 'agong', 'mack'], bits: [
    ['bath', 2, 'Dusty had to go to the {toilet}. Grandad ran a hot {bath}!', 'school,sandwich'],
    ['lunch', 7, 'Then Dusty had a {jelly} {sandwich}. The jelly landed on Grandad.', 'sock,taxi'],
    ['tram', 1, 'Dusty went to get a {trolley}. Dusty came back with a {tram}!', 'flower,king'],
    ['thongs', 6, 'Dusty put {undies} on top of the {jeans}!', 'rice,pillow'],
    ['binout', 1, 'Then Dusty put all the {clothes} in the {bin}.', 'neighbours,soup'],
    ['socks', 2, 'The truck came. It rained {socks}! A sheep got a new {shirt}.', 'keys,door']] },
  chess: { t: 'A very long think', e: '♟️', to: ['ama', 'bmama', 'grandad', 'mack'], bits: [
    ['board', 3, '外公 had a very long think in the park. He was {asleep}!', 'hot'],
    ['squelch', 1, '包包 sat on the {chess}. It stuck to his {bum}.', 'soup,shirt'],
    ['turn', 5, 'Then 外公 moved the {horse}. So 王伯伯 had a very long think, too.', 'toilet']] },
  fishy: { t: 'Who ate the fish?', e: '🐟', to: ['ama', 'agong', 'bmama', 'grandad', 'mack'], bits: [
    ['plate', 2, 'A lady at the temple had a {fish} for lunch. Then it was gone!', 'taxi'],
    ['clues', 1, 'The robber had four soft {feet}.', 'spoons'],
    ['gulp', 1, 'It was the {cat}! The fish tail was still sticking out.', 'toilet']] },
  blocks: { t: 'Three lunches', e: '🍜', to: ['agong', 'bmama', 'grandad', 'mack'], bits: [
    ['oranges', 5, 'You can ask a question at the {temple}. You drop two red blocks.', 'taxi'],
    ['name', 1, '包包 asked for more {food}. The god said NO.', 'socks'],
    ['help', 1, 'But 外婆 could not eat all her lunch. So 包包 had {three} lunches!', 'undies']] },
  eleven: { t: 'Eleven bubble teas', e: '🧋', to: ['ama', 'agong', 'bmama', 'grandad', 'mack'], bits: [
    ['hop', 3, 'Kenji had eleven cups of {bubble tea}. Then he had to go to the {toilet}!', 'snow,beach'],
    ['line', 5, 'He got in a very long line. It was the line for {bubble tea}!', 'socks'],
    ['door', 3, 'Then we found a little {door}. Three trains went past. He was still in there.', 'potato']] },
  parcel: { t: 'The choc in the parcel', e: '🎁', to: ['ama', 'agong', 'bmama', 'grandad'], bits: [
    ['gap', 7, 'Captain Cocoa was {asleep} in the shop. Mr Mack sold him!', 'cold,green'],
    ['party', 5, 'He was in a parcel at a party! A man with a {taxi} put him in it.', 'horse,kite'],
    ['open', 4, 'They all got out their {spoons}!', 'shoes,keys'],
    ['yum', 1, 'They had {chocs} from Mr Mack. Nobody ate Captain Cocoa.', 'socks,sheep']] },
  socks: { t: 'The hot socks shop', e: '🧦', to: ['ama', 'agong', 'bmama', 'grandad'], bits: [
    ['cold', 6, 'Mr Mack got a new sign. All the people took off their {shoes}!', 'undies'],
    ['sign', 2, 'He wanted it to say HOT CHOCS. It said HOT {socks}!', 'soldiers'],
    ['last', 1, 'So I made him a new sign. Now they all want a hot {choc}.', 'pillow']] },
  stick: { t: 'The best stick', e: '🦮', to: ['ama', 'agong', 'bmama', 'grandad', 'mack'], bits: [
    ['bonk', 1, 'Goldie found a very long {stick}. He ran at the gate. BONK!', 'fish'],
    ['tag', 1, 'It was not a stick at all. It was a baby {tree}!', 'granny'],
    ['hole', 4, 'He put it back and gave it a drink. He did not use {water}.', 'soup']] },
  count: { t: 'Ten sheep', e: '🐑', to: ['ama', 'agong', 'bmama', 'mack'], bits: [
    ['seven', 4, 'Grandad had to count his {sheep}. He got to four.', 'neighbours'],
    ['baa', 2, 'We all fell {asleep} on the {grass}.', 'green,broccoli'],
    ['baa', 6, 'So the sheep counted us. There were {three}!', 'cold']] }
};
const LISTENERS = {
  ama: { at: ['tw', 'house', 'amahouse'], zh: true, stuck: '聽不懂！', hi: [['ama', { zh: '好啊！說給外婆聽！', en: 'Yes! Tell it to 外婆!' }]], was: [['ama', { zh: '我知道！再說一次！', en: 'I know that one! Tell it again!' }]],
    short: [['ama', { zh: '這麼短？', en: 'That short?' }]],
    end: { any: [['ama', { hok: 'jiapa' }]], ep4: [['ama', { zh: '綠色的冰淇淋？好吃！', en: 'Green ice cream? Yum!' }]], ep6: [['ama', { zh: '那隻鳥太瘦了！', en: 'That bird is too thin!' }]],
      ep7: [['ama', { zh: '外套呢？', en: 'Where was his coat?' }]] } },
  agong: { at: ['tw', 'agong', 'twpark'], zh: true, stuck: '什麼？', clip: 'agongzh-what', hi: [['_', '外公 is awake!'], ['agong', { zh: '要！我要聽！', en: 'Yes! I want to hear it!' }]], was: [['agong', { zh: '我也在嗎？', en: 'Was I there, too?' }]],
    short: [['_', '外公 is asleep. He has been asleep since the first bit.']],
    end: { any: [['agong', { zh: '我看到一個綠色的人！', en: 'I saw a green man!' }], ['bf', 'WE KNOW, 外公.']], ep6: [['agong', { zh: '小龍住在中國。我帶你去！', en: '小龍 lives in China. I will take you!' }], ['bf', 'Yes, 外公. You said that.']],
      ep10: [['_', '外公 thinks about the tree.'], ['agong', { zh: '我要睡一下。', en: 'I am going to have a nap.' }]], ep11: [['_', '外公 looks at his own pants. They are still there.']] } },
  bmama: { at: ['mel', 'marsh', 'marsh'], stuck: '¿Qué?', hi: [['bmama', 'Yes! Sit down, darling. Tell me!']], was: [['bmama', 'I was there, darling. But I was looking at the food. Go on!']], short: [['bmama', 'That was quick! Good. Now we can eat.']],
    end: { any: [['bmama', 'What a good story! Now come and eat.']], ep1: [['bmama', 'Did anybody give that poor green man his lunch?']], ep2: [['bmama', 'So what DID you eat?']], ep3: [['bmama', 'Fish balls! Did you bring me some?']], ep5: [['bmama', 'Rice, and then more rice. I like her.']],
      ep7: [['bmama', 'Nine plates! Now THAT is a lunch.']], ep8: [['bmama', { es: '¡Muy bien!', en: 'Very good!' }], ['bmama', 'Five bowls! He can come here next.']] } },
  grandad: { at: ['mel', 'marsh', 'marsh'], stuck: 'The what?', hi: [['grandad', 'Yes, mate. I have read my paper.']], was: [['grandad', 'I was there, mate. I think I had a nap. Go on.']], short: [['grandad', 'Good. Short ones are the best ones.']],
    end: { any: [['grandad', 'Good one, mate. I will tell the sheep.']], ep1: [['grandad', 'A broccoli did it? I KNEW I did not like them.']], ep2: [['grandad', 'You sat on the wing? Those are the cheap seats.']], ep3: [['grandad', 'I had a fish ball once. It got away.']], ep5: [['grandad', 'My kite never got past the shed.']],
      ep7: [['grandad', 'So where is the potato now?']], ep8: [['grandad', 'No pineapple in it? I would want my money back.']] } },
  mack: { at: ['mel', 'shop', 'shop'], stuck: 'The what?', hi: [['mack', 'Yes! The shop is shut for lunch.']], was: [['mack', 'I was there. They were MY chocs. Go on.']], short: [['mack', 'Good. I have chocs to count.']],
    end: { any: [['mack', 'Good story. Have a choc. ONE choc.']], ep2: [['mack', 'And did you ask him about my chocs?']], ep3: [['mack', 'Did any of the paint get on my chocs?']], ep5: [['mack', 'All those seeds! And not one choc tree.']], ep7: [['mack', 'I never lose a choc. I put them in rows, too.']],
      ep8: [['mack', 'A choc bun has choc in it. I looked.']], ep9: [['mack', 'Two bowls of sugar? Where is this shop?']], ep10: [['mack', 'I will keep my window shut.']], ep11: [['mack', 'Jelly on bread? Put a choc on it.']] } },
  baron: { at: ['tw', 'house', 'amagarden'], after: 'ep5', stuck: 'The WHAT?', hi: [['baron', 'Yes! Am I in it?']], short: [['baron', 'Is that all? I was just getting good!']], was: [['baron', 'Oh! That one has ME in it!']],
    end: { any: [['baron', 'It needs more broccoli.']] } },
  dusty: { at: ['mel', 'marsh', 'marsh'], after: 'ep11', stuck: 'The what now?', hi: [['dusty', 'Yes, please! I love a story.']], short: [['dusty', 'In Texas, the stories are bigger.']], was: [['dusty', 'I was there! I still do not know what happened.']],
    end: { any: [['dusty', 'We do not have that in Texas.']] } }
};
/* Sometimes a helper wants to tell it, and gets it all mixed up: one story in three. The wrong words are the last thing in each bit of TALES.
   Captain Cocoa helps when the listener speaks Chinese (his wrong words are English), 包包 when they speak English (his are Chinese). */
const HELPERS = { cocoa: { hi: [['cocoa', 'I will tell it! I tell it best.'], ['bf', 'Oh no.']], fixed: ['That is what I said!', 'I had choc in my ears.', 'I just wanted to see if you were awake.', 'My way was better.'] },
  bao: { hi: [['bao', { zh: '我來說！我會說！', en: 'I will tell it! I know how!' }], ['bf', 'Oh no.']], fixed: ['我就是這樣說的！', '差不多啦！', '我肚子餓，忘記了。', '我說的比較好聽。'] } };
const wasThere = (who, id) => who === 'baron' ? ['ep1', 'ep3', 'ep4', 'ep5'].includes(id) : who === 'dusty' ? id === 'ep11' : !TALES[id].to.includes(who);
const toldKey = (who, id) => who + ':' + id, toldAt = (who, id) => (S.told || {})[toldKey(who, id)] || 0;
const talesFor = who => { const a = LISTENERS[who].after; return a && !isDone(a) ? [] : window.EPISODES.map(e => e.id).filter(id => TALES[id] && isDone(id)); };
const newTales = who => talesFor(who).filter(id => toldAt(who, id) !== 'done' && !wasThere(who, id));   // the 💭 on the map: something they have not heard about
// The person at this place who has the most to hear, or nobody.
function tellerAt(map, pin) { return Object.keys(LISTENERS).filter(w => LISTENERS[w].at[0] === map && LISTENERS[w].at[1] === pin && newTales(w).length).sort((a, b) => newTales(b).length - newTales(a).length)[0]; }
function tellScene(who, lines, then, more = []) {
  const L = LISTENERS[who]; EP = { id: 'tell', noMap: true, wear: FREE.wear, scenes: { '~tell': { bg: L.at[2], cast: ['bf', ...more, who], lines, visit: then } } };
  S.mode = 'story'; cur = { ep: 'tell', scene: '~tell', line: 0, flags: {}, count: {}, leads: {} }; playScene('~tell');
}
// She asks, they say yes, and then every chapter she has finished is there to pick from.
function tellTo(who, back) {
  const L = LISTENERS[who];
  tellScene(who, [['bf', L.zh ? { zh: '你想聽故事嗎？', en: 'Do you want to hear a story?' } : 'Do you want to hear a story?'], ...L.hi], () => {
    const ids = talesFor(who); let picked = false; $('talk').innerHTML = '';
    openPanel('💭 What will I tell ' + (['ama', 'agong'].includes(who) ? CAST[who].n : who === 'mack' ? 'Mr Mack' : who === 'baron' ? 'the Baron' : CAST[who].n) + '?', p => p.append(bookCards(ids.map(id => window.EPISODES.find(e => e.id === id)), e => {
      picked = true; closePanel(); const n = S.tellN = (S.tellN || 0) + 1, help = n % 3 === 2 ? L.zh ? 'cocoa' : 'bao' : ''; save();
      const first = [...(wasThere(who, e.id) ? L.was : []), ...(help ? HELPERS[help].hi : [])], go = () => tellTale(who, e.id, back, help);
      first.length ? tellScene(who, first, go, help ? [help] : []) : go();
    }, e => toldAt(who, e.id) === 'done' ? h('i', { class: 'toldtick' }, '✓') : null)), () => { if (!picked) back(); });
  });
}
const tellBits = id => { const seen = S.seen || {}, all = TALES[id].bits, mine = all.filter(b => seen[id + ':' + b[0]]); return mine.length > 2 ? mine : all; };
const zhBit = t => h('span', { class: 'cjk', html: rubyHTML(t) });
function tellTale(who, id, back, help) {
  const L = LISTENERS[who], real = window.EPISODES.find(e => e.id === id), bits = tellBits(id), again = toldAt(who, id) === 'done';
  let at = again ? 0 : Math.min(toldAt(who, id), bits.length - 1);
  const keep = v => { if (again) return; (S.told = S.told || {})[toldKey(who, id)] = v; save(); };
  const stop = whole => { tellCloud(); if (whole) keep('done'); stopVox(); if (penStop) penStop(); noTalk(); tellScene(who, whole ? L.end[id] || L.end.any : L.short, back); };
  const show = () => {
    const [scene, line, text, mix] = bits[at], bad = help && mix ? mix.split(',') : [], sc = real.scenes[scene];
    EP = { id: 'tell', noMap: true, wear: real.wear, scenes: real.scenes }; cur = { ep: 'tell', scene, line, flags: {}, count: {}, leads: {} };
    if (penStop) penStop(); clearHot(); paintBackdrop(sc); stageNow(sc, true); const cloud = tellCloud(who), says = (...x) => { cloud.innerHTML = ''; cloud.append(...x); };
    // The sentence. A word they do not know can take a tile.
    const lineEl = h('div', { class: 'line' }), spots = [], t = $('talk');
    (who === 'agong' ? text.replace('外公 was', 'you were') : text).split(/\{([^}]+)\}/).forEach((x, i) => {
      if (!(i % 2)) { const m = i ? /^\S*/.exec(x)[0] : ''; if (m) spots[spots.length - 1].el.parentNode.append(m); return lineEl.append(x.slice(m.length)); }   // a full stop stays with its word
      const now = bad[spots.length] || x, el = h('span', { class: 'tw stuck' + (help ? ' oops' : '') }, L.zh ? now : zhBit(TELL_WORDS[now][0])); lineEl.append(h('span', { class: 'keep' }, el)); spots.push({ el, w: x });
    });
    // One or two words that belong to other bits of this story (a very short story: or to the first one).
    const zhOf = w => TELL_WORDS[w][0], mine = spots.map(s => s.w), spare = [];
    const wordsIn = bs => shuffle(bs.flatMap(b => [...b[2].matchAll(/\{([^}]+)\}/g)].map(m => m[1])));
    [...wordsIn(bits), ...wordsIn(TALES.ep1.bits)].forEach(w => { if (spare.length < (mine.length > 1 ? 1 : 2) && ![...mine, ...spare, ...bad].some(m => zhOf(m) === zhOf(w)) && !text.toLowerCase().includes(w)) spare.push(w); });
    const row = h('div', { class: 'wigrow noruby tellrow' }), items = [...mine, ...spare].map(w => ({ w, e: L.zh ? zhBit(zhOf(w)) : h('span', {}, w) }));
    const pen = h('button', { class: 'mini', onclick: () => { if (spend(CFG.readCost, 'Line read aloud')) { talker = help || 'bf'; const c = lineEl.cloneNode(true); c.querySelectorAll('.zz').forEach(z => z.remove()); penSays(lineEl, c.textContent, false, 1); } } }); penLabel(pen, CFG.readCost);
    const next = h('button', { class: 'go nextb hidden', onclick: () => { at++; if (at >= bits.length) return stop(true); keep(at); show(); } }, '▸');
    const end = h('button', { class: 'theend', onclick: () => stop(false) }, 'The end!');
    t.innerHTML = ''; t.append(faceOf(help || 'bf'), h('div', { class: 'words' }, help ? h('div', { class: 'who' }, CAST[help].n) : null, lineEl, pen, row), h('div', { class: 'btns' }, end, next));
    // They say the word they are stuck on.
    const ask = () => { const s = spots.find(x => !x.gone); if (!s) return says('😮'); if (help) return says('🤨'); L.zh ? says(s.w + '?') : says(zhBit(zhOf(s.w)), '?'); };
    if (!at || !show.on) { says(HAN.test(L.stuck) ? zhBit(L.stuck) : L.stuck); if (L.clip && !window.__fast) playClip(L.clip); setTimeout(() => { if (cloud.isConnected && !cloud.dataset.busy) ask(); }, window.__fast ? 0 : 1900); } else ask();
    show.on = true; let n = 0;
    matchUp(spots, items, row, { words: true, gentle: true,
      right: (it, s) => { s.el.classList.remove('stuck', 'oops'); s.el.innerHTML = ''; s.el.append(L.zh ? zhBit(zhOf(s.w)) : s.w); const hp = s.el.parentNode.querySelector('.hintpic'); if (hp) hp.remove(); s.el.after(h('span', { class: 'gotpic noruby' }, TELL_WORDS[s.w][1])); cloud.dataset.busy = 1; ask(); },
      wrong: it => { const m = ++n; if (help) spots.filter(x => !x.gone && !x.hint).forEach(x => { x.hint = x.el.after(h('span', { class: 'gotpic hintpic noruby' }, TELL_WORDS[x.w][1])) || 1; });   // she thinks of the right thing
        cloud.dataset.busy = 1; says(L.zh ? zhBit(zhOf(it.w)) : it.w, ' ' + TELL_WORDS[it.w][1] + '?!'); setTimeout(() => { if (cloud.isConnected && m === n && spots.some(x => !x.gone)) ask(); }, 2300); },
      done: tries => {
        spots.forEach(s => track(L.zh ? 'zh:read' : 'en:read', !tries, L.zh ? zhOf(s.w) : s.w)); if (!again) earn(tries ? 1 : spots.length, 'Told a bit of a story');
        if (help) { const q = HELPERS[help].fixed, w = q[at % q.length]; lineEl.parentNode.append(h('div', { class: 'line fixedsaid' }, help === 'bao' ? zhBit(w) : w)); }
        next.classList.remove('hidden'); next.focus({ preventScroll: true });
      } });
  };
  show();
}
// The edge of the thought cloud round the old picture, and the listener looking in. No who: take it away.
let tellFit = null;
function tellCloud(who) {
  if (tellFit) { tellFit.disconnect(); tellFit = null; } document.querySelectorAll('.tellcloud, .tellwho').forEach(x => x.remove()); if (!who) return;
  const st = $('stage'), edge = h('div', { class: 'tellcloud', 'aria-hidden': 'true' }), bub = h('span', { class: 'tellsay noruby' });
  const fit = () => { const w = st.clientWidth, d = st.clientHeight, r = Math.min(44, d / 7); if (w && d) edge.innerHTML = `<svg viewBox="0 0 ${w} ${d}"><path fill-rule="evenodd" d="M-9 -9 H${w + 9} V${d + 9} H-9 Z ${cloudPath(w, d + r * .5, r)}"/></svg>`; };
  st.append(edge, h('div', { class: 'tellwho' }, faceOf(who), bub)); fit(); tellFit = new ResizeObserver(fit); tellFit.observe(st);
  return bub;
}
// Who will she tell? From the end of a chapter, the map and the last page.
