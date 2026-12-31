/* Recordings built into the game: phrase id → file.
   A recording loaded or made in Grown-ups on this device is used instead, if there is one.
   Check them all on sounds.html. */
const VOICES = Object.fromEntries([
  ...['jiapa', 'kinlai', 'suiah', 'hoo', 'ketsiah', 'kuaisun', 'siosim', 'mthang', 'siunn', 'khun', 'tease']
    .map(id => [id, 'audio/waipo/' + id + '.m4a']),
  ...['tosia', 'lihoo', 'holah', 'siannmih', 'khiau', 'behkhun', 'lohhoo', 'hongthai', 'biankiann', 'laikhi']
    .map(id => [id, 'audio/waigong/' + id + '.m4a'])]);
/* English and Spanish lines said by the real person. "Read it" plays the recording instead of the computer's voice, and tapping
   ▸ plays it too, when she has not heard it yet. Tapping
   that person on the picture (twice: the card comes first) plays the last one from this scene. The words must be the start or the end of the line in the story. */
const REAL = {
  bf: { postcard: 'I am in Taiwan with 外婆. Do not melt!' },
  grandad: { gday: 'G\'day, Butterfly', thereyet: 'Are we there yet?', keys: 'Those are the keys to my UTE!', drysoup: 'This is very dry soup.', eleven: 'Help. I have had eleven.', pay: 'No, no, mate. I will pay!', tuckin: 'Tuck in!' },
  bmama: { hola: '¡Hola, cariño!', comer: '¡A comer!', muybien: '¡Muy bien!', calor: '¡Qué calor!', fria: '¡Qué fría!', cuidado: '¡Cuidado, cariño!', comemas: '¡Come más!', sisisi: '¡Sí, sí, sí!', driving: 'YOU are driving!', sandwiches: 'Take some sandwiches.', waterlovely: 'Come in! The water is lovely! ... But I would get out for tapas.', coffee: 'Coffee! ¡Gracias, cariño! Pass me a towel!', tapas: 'Tapas! For ME? I\'m coming, I\'m coming!', righthere: 'I\'m right here with you. All the way to... Ooh. Look at the WATER.', thereyouare: 'There you are! See? We never left your side.', whateat: 'What did you eat, all on your own?', coming: 'Then we are coming with you. We speak Spanish. You do not.', yes: 'OK. This is how you say YES.', soup: 'What is wrong with my soup?', notone: 'Not for one second.', quickswim: '¡Ay! Look at the water! I will just have a quick swim!', swimsuit: 'The SEA! I have my swimsuit on under this. ¡Adiós!', onetoe: 'Just one toe. I will just put in ONE toe!',
    sky: 'He said he saw a very big thing in the sky last night. It had two wings. And it had something round and white! He wants to know what we are looking for.', rock: 'He said the dragon lives on the rock, at the end of the bridge. But the gate is locked. Somebody has the key. She sells fish in tins.', mess: 'She said, what a mess! Each night, somebody takes her best tins. The gold ones. But she locks the door! She wants to know how he gets in.', wings: 'She said, wings! Then it is the dragon! He thinks her tins are gold. She said to take the key. And tell him he owes her forty tins.', hellotin: 'She said hello. She wants to know if you would like a tin of fish.', tin: 'She wants to know if you would like a tin of fish.', havekey: 'He wants to know if you have the key.', stop: 'He said stop! Do you want to see the dragon? You have to answer a question. What does the dragon take each night?', brave: 'He said yes! And he said you are very brave. You can go in. And please take care.', nokey: 'He said the gate is locked. No key, no bridge.', heavy: 'He said it\'s very heavy. All three of us have to push!', luckhe: 'He said good luck!', luckshe: 'She said good luck!', si: '¡Sí!', gracias: '¡Gracias!', nogracias: 'No, gracias.' },
  dusty: { howdy: 'Howdy! I am Dusty. I\'m from Texas!', restroom: 'That was a long trip. May I please use the restroom?', chair: 'This is a very nice chair. But I need the BATHROOM.', go: 'I do not want a bath! I have to GO!', spider: 'Phew! But there is a big spider in there. It has a bigger hat than me.', signs: 'Those are very nice signs. What do they say?', pbj: 'I would love a peanut butter and jelly sandwich!', jello: 'That is not jelly! That\'s JELL-O!', jelly: 'JELLY! Now THAT is jelly!', salt: 'It is not bad! It just needs salt.', thongs: 'My... my THONGS? At the BEACH?', fit: 'I do not think they will fit.', flipflops: 'Oh! Those are FLIP-FLOPS!', bin: 'Do you have a bin for my clothes?', yep: 'Yep! At home, all my clothes are in a bin.', banana: 'Why is there a banana on my pants?', torch: 'A torch? Yes, sir! I will go and make one!', here: 'Here is your torch!', flashlight: 'That is not a torch! That is a FLASHLIGHT!', inbin: 'In the bin! Grandad helped me!', stop: 'STOP! That truck has my PANTS!', trashcan: 'That is not a bin! That is a TRASH CAN!', gday: 'G\'day, mate! I have been to the toilet, and I have a torch!', bag: 'Do not worry. They are not in a bin. They are in a BAG.', gate: 'I put it by the gate.' },
  fuego: { nodano: '¡No me hagas daño, por favor!', frio: 'Se apagó mi fuego. Tengo mucho frío.', mifuego: '¡Mi fuego! ¡Gracias! ¡Gracias!', pescado: '¿Pescado?' },
  bao: { poster: 'He is clean and neat. He has lots of socks. If you see him, shout!' }
};
Object.entries(REAL).forEach(([who, l]) => Object.keys(l).forEach(k => { VOICES[who + '-' + k] = 'audio/' + who + '/' + k + '.m4a'; }));
/* 外公's Mandarin. Most tablets only have a woman's Taiwan voice, so his lines are built in: a computer man, chosen to be close to
   how high and how warm 外公's own recordings are. It is not a copy of his voice. A new line for him needs a clip here, or the tablet says it.
   How they were made: README, "外公's Mandarin". The words must be exactly the ones in the story. */
const AGONG_ZH = {
  tree: '……是一棵樹。你會寫「木」嗎？',
  rain: '下雨了！',
  notthis: '不是這個！我要土豆！',
  hokkien: '不用怕。我會講台語！',
  noscare: '不要怕！',
  what: '什麼？',
  hello: '你好！',
  fours: '四、四、四？她要十二個！',
  four: '四！',
  home: '回家了！大家都聽得懂我講話！',
  whyfour: '她為什麼一直說「四」？',
  yum: '好吃！',
  okok: '好啦好啦。',
  ouch: '好痛！',
  clever: '好聰明！',
  long: '小龍住在中國。我帶你去！',
  door: '幫我寫一個字：「門」。我們要關門。',
  letsgo: '我們走吧！',
  old: '我兩千歲了！',
  friend: '我在等我的朋友。他……',
  everybody: '我會講台語，大家都聽得懂！',
  green: '我看到一個綠色的人！',
  feel: '我知道你的感覺。',
  peanut: '我要土豆！',
  nap: '我要睡一下。',
  sleep: '我要睡覺。',
  treat: '我請客！',
  slide: '滑！',
  cow: '牛的臉？我不要吃！',
  fu: '福「倒」了，福就「到」了！',
  greenq: '綠色的人？我看到……',
  who: '誰把這個字吃掉了？',
  thanks: '謝謝！',
  woods: '讚喔！兩個木是「林」。三個木是「森」！',
  bpm: '這不是ㄅㄆㄇ！',
  noheart: '這個愛沒有心！',
  pillow: '這是我的枕頭。',
  shut: '門關好了。現在……',
  typhoon: '颱風來了！'
};
const AGONG_CLIP = Object.fromEntries(Object.entries(AGONG_ZH).map(([k, t]) => ['agongzh-' + k, t]));
Object.keys(AGONG_ZH).forEach(k => { VOICES['agongzh-' + k] = 'audio/waigong/zh/' + k + '.m4a'; });
// Yuki's Japanese: built in, because many tablets have no Japanese voice. (Kokoro v1.0, a stock voice: speaker 40, speed 0.85.)
const YUKI_JA = { 'おいしい！': 'oishii', 'さようなら！': 'sayonara' };
Object.values(YUKI_JA).forEach(k => { VOICES['yuki-' + k] = 'audio/yuki/' + k + '.m4a'; });
const agongClip = t => (Object.entries(AGONG_CLIP).find(([, x]) => x === t) || [])[0];
/* 包包 is a real voice actor in these lines. They play by themselves when the line comes up, and are never paid for.
   His other lines are read by the computer, when she pays for it. The words must be exactly the ones in the story. */
const BAO_ZH = {
  noeat: '不要吃我！',
  notbun: '我不是包子。我是包包！',
  friend: '他是我的朋友。不要吃他！',
  truck: '垃圾車來了！',
  loud: '好大聲！',
  hungry: '我餓了。',
  iamfood: '不好意思……可是，我是吃的東西！',
  smells: '哇！好香喔！',
  dizzy: '我好暈！',
  help: '救命啊！',
  chicken: '好！可是我要先吃一塊雞排。',
  hello: '你好！我是包包！',
  cold: '海水好冰！',
  watch: '看我的！',
  holiday: '颱風假！耶！',
  there: '我們到了嗎？',
  king: '我是國王！',
  pinch: '不要夾我！',
  sled: '我不是雪橇！',
  customer: '我是客人！',
  tissue: '我不是衛生紙！',
  burger: '這不是包子！我也不是包子！',
  moving: '它在動！',
  socks: '下襪子了！'
};
Object.keys(BAO_ZH).forEach(k => { VOICES['bao-' + k] = 'audio/bao/' + k + '.m4a'; });
const baoClip = t => { const k = Object.keys(BAO_ZH).find(k => BAO_ZH[k] === t); return k ? 'bao-' + k : null; };

/* ─── Does a real voice play by itself? ───
   Yes, if the line is not easy to sound out, or if it is fun to hear (auto: true on the line; auto: false turns it off). Chinese always does.
   Else she reads it first. ▸ then plays it, and 🔊 plays it whenever she likes.
   Easy: every word is in SOUND_IT, has under 8 letters, and only has the spellings she has learned (the list at the top of ch1.js). */
const EASY_WORDS = 'the i a to do go no said was you my put want there they all little'.split(' ');
const EASY_BITS = 'sh ch th ck ng wh ee oo ai ay oa ar or nk ff ll ss zz'.split(' '), SHORT_VOWELS = { a: 'a', e: 'E', i: 'I', o: 'O', u: 'V' };
const easyWord = w => {
  if (EASY_WORDS.includes(w)) return true; const src = SOUND_IT[w]; if (!src || w.replace(/[^a-z]/g, '').length > 7) return false;
  return src.split(' ').every(x => { const k = x.lastIndexOf('/'), t = x.slice(0, k).toLowerCase(), s = x.slice(k + 1); return t === "'" || s !== '-' && s !== '~' && (EASY_BITS.includes(t) || /^[^aeiouy]$/.test(t) || t === 'y' && s === 'j' || SHORT_VOWELS[t] === s); });
};
const hardWords = text => (plainTxt(text).toLowerCase().match(/[a-z']+/g) || []).map(w => w.replace(/^'+|'+$/g, '')).filter(w => w && !easyWord(w));
const playsItself = (real, what, f) => f && f.auto !== undefined ? !!f.auto : typeof what !== 'string' || hardWords(what.slice(real.from || 0, real.rest)).length > 0;
