/* Episode 7 — 外公 Goes to China (Beijing, the Great Wall, Xi'an), at Chinese New Year.
   The joke is turned round: 外公 talks Taiwanese and now nobody understands HIM. Real mix-ups only:
   pinyin on doors (SHENSHI, FUNÜ, MEN), a sign with only 滑 showing, 面 (noodles there, a face in Taiwan), 爱 with no heart in it, 土豆 (peanut in Taiwan, potato in China), 福 upside down.
   Chinese lines stay in full characters with ㄅㄆㄇ. Simplified characters and pinyin only show on signs, as pictures. */
Object.assign(CAST, {
  ma:    { n: '馬阿姨', zh: '馬阿姨', e: '👩🏻', c: '#f7dcd0', bio: 'She drives a taxi in Beijing. She has seen it all. Not this, though.' },
  long:  { n: '小龍', zh: '小龍', e: '👦🏻', c: '#dcefe0', bio: 'He is seven. He likes to write letters.' },
  liu:   { n: '劉先生', zh: '劉先生', e: '🧑🏻‍🍳', c: '#e6e2f3', bio: 'He is a waiter. He is very fast.' },
  guide: { n: '高小姐', zh: '高小姐', e: '👩🏻', c: '#e8e4d2', bio: 'She counts the clay soldiers. Every day. All of them.' }
});
Object.assign(BG, {
  bjdrive:  { sky: '#dfeaf2', ground: '#c9c2b8', where: '馬阿姨\'s taxi, Beijing' },
  beijing:  { sky: '#dfeaf2', ground: '#c9c2b8', where: 'Beijing, China' },
  doors:    { sky: '#f4ead8', ground: '#cfc3b0', where: 'Beijing, China' },
  wallview: { sky: '#cfe6f5', ground: '#b9b59a', where: '小龍\'s house, China' },
  wallpiles: { sky: '#cfe6f5', ground: '#b9b59a', where: 'The Great Wall, China' },
  wallsnow: { sky: '#cfe6f5', ground: '#b9b59a', where: 'The Great Wall, China' },
  wall:     { sky: '#cfe6f5', ground: '#b9b59a', where: 'The Great Wall, China' },
  noodles:  { sign: { t: '牛肉面', cls: 'red' }, sky: '#f7dfc8', ground: '#b98b62', where: 'A restaurant in Beijing' },
  soldiers: { sky: '#d9cbb0', ground: '#b89a72', where: 'The clay army, Xi\'an' },
  newyear:  { sky: '#1f2350', ground: '#4b3f62', where: '小龍\'s street, China', dark: true },
  noheart:  { sign: { t: '爱', cls: 'card', by: 'long' }, sky: '#1f2350', ground: '#4b3f62', where: '小龍\'s street, China', dark: true },
  heart:    { sign: { t: '愛', cls: 'card', by: 'agong' }, sky: '#1f2350', ground: '#4b3f62', where: '小龍\'s street, China', dark: true }
});
Object.assign(ZY_EXTRA, { '倒': 'ㄉㄠˋ' });   // upside down
Object.assign(MY_LINES, { wake: { e: '⏰', at: 'What wakes 外公 up', zh: '外公，起床！', en: '外公, wake up!', ask: 'He is fast asleep. Will you yell it with me?' } });

EPISODES.push({
  id: 'ep7', needs: ['ep6'], at: { map: 'tw', pin: 'house', who: ['ama'] }, title: '外公 Goes to China', zh: '外公去中國', flag: '🇨🇳', wear: { bao: 'sticker' }, cover: '🏯', color: '#f6d9cf',
  noMap: true, start: 'packing',
  scenes: {
    packing: { bg: 'amahouse', cast: ['bf', 'bao', 'ama', 'agong'], lines: [
      ['_', '外公 is going to China today. Butterfly and 包包 are going with him. He has a very big bag. There is one thing in it.'],
      ['agong', { zh: '小龍請我們去過年！', en: '小龍 has asked us to come for New Year!' }],
      ['agong', { zh: '這是我的枕頭。', en: 'This is my pillow.' }],
      ['ama', { zh: '中國很冷！多穿一點！', en: 'China is cold! Put more clothes on!' }],
      ['_', '外婆 puts two coats on 外公. Then she puts a coat on 包包. He looks like a bun in a bun.', { hot: 'bao', by: 'ama', how: 'spin', snd: 'swish' }],
      ['agong', { zh: '不用怕。我會講台語！', en: 'Do not worry. I can speak Taiwanese!' }]
    ], go: 'taxi' },
    taxi: { travel: 'cn', ticket: { to: 'cn', why: { zh: '外公要去中國玩！', en: '外公 is going on a trip to China!' }, with: ['bao', 'agong'] }, bg: 'beijing', cast: ['bf', 'bao', 'agong', 'ma'], lines: [
      ['_', 'They land in Beijing. It is so cold that Butterfly can see her own breath. There are red lanterns in every street.'],
      ['_', '外公 walks up to a taxi. He gives the driver a big smile.', { in: ['ma'] }],
      ['agong', { hok: 'lihoo', to: 'ma', en: 'Hello!', re: '你好！' }],
      ['ma', { zh: '什麼？聽不懂！', en: 'What? I do not understand!' }, { mood: 'shocked' }],
      ['_', '外公 stops smiling. He has said that to a lot of people. Nobody has ever said it to HIM.'],
      ['agong', { hok: 'siannmih', to: 'ma', re: '她聽不懂！' }],
      ['ma', { zh: '還是聽不懂！', en: 'I still do not understand!' }, { mood: 'cross' }],
      ['bf', { zh: '外公，現在你知道了吧！', en: 'Now you know how it feels, 外公!' }],
      ['ma', { zh: '小妹妹，你們要去哪裡？', en: 'Where do you want to go, little girl?' }]
    ], task: { kind: 'reply', who: 'ma', line: { zh: '你們要去哪裡？' }, title: '💬 Tell the taxi driver',
      options: [{ zh: '我們要去長城！', ok: true, back: '好！上車！', why: '長城 is the Great Wall. 長 means long. She says, "OK! Get in!"' },
        { zh: '我們要吃長城！', back: '那個很硬喔！', why: '吃 means eat! She says, "That is very hard, you know!"' },
        { zh: '我們要睡覺！', back: '在我的車上？', why: '睡覺 means sleep. She says, "In my taxi?" 外公 thinks it is a good idea.' }] }, then: 'taxi2' },
    taxi2: { bg: 'bjdrive', cast: ['bf', 'bao', 'agong', 'ma'], ride: { car: 'mataxi', road: 'beijing_', seats: ['ma', 'agong', 'bao', 'bf'] }, lines: [
      ['_', '馬阿姨 drives fast. 外公 waves at every single person in Beijing. It takes a long time. There are a lot of them.', { go: 'fast' }]
    ], go: 'doors' },

    doors: { bg: 'doors', cast: ['bf', 'bao', 'agong'], lines: [
      ['_', 'It is a long drive. They stop so 外公 can go to the toilet. But there is a problem.'],
      ['agong', { zh: '這不是ㄅㄆㄇ！', en: 'This is not ㄅㄆㄇ!' }, { mood: 'shocked' }],
      ['bf', 'It is ABC! That door says SHE. So that one must be for girls.'],
      ['bf', 'That one says FUN. A toilet is not THAT much fun.'],
      ['bf', 'And that one says MEN!'],
      ['_', '外公 runs in. Then he comes out again. He was in the street.', { out: ['agong'] }],
      ['bao', { zh: '那是拼音！', en: 'That is pinyin!' }, { in: ['agong'], mood: 'shocked' }],
      ['bf', 'Oh! In China, kids use ABC to write the sounds. So MEN is how they say 門. It is just a door!']
    ], task: { kind: 'zhpick', c: '門', back: true, title: '🚪 Quick! Which door?', ask: 'Stick the words 外公 knows on the doors before he pops!',
      pics: { '紳士': ['绅士', 'gentlemen'], '婦女': ['妇女', 'ladies'], '門': ['门', 'door'] } }, then: 'doors2' },
    doors2: { bg: 'doors', cast: ['bf', 'bao', 'agong'], lines: [
      ['_', 'The SHE door is for men. The FUN door is for ladies. And the MEN door is just a door.'],
      ['agong', { hok: 'tosia', en: 'Thank you!' }],
      ['_', '外公 runs in. He says thank you to Butterfly, to 包包 and to the door.']
    ], go: 'wall' },

    // The first look is a real photo (summer!), the snowy walk is drawn.
    wall: { trip: { map: 'cn', from: 'city', to: 'long', by: 'mataxi', who: ['ma', 'agong', 'bao', 'bf'], say: 'Off to see 小龍!' }, bg: 'wallview', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['_', 'They get to 小龍\'s house. He is waiting for them at the door.', { in: ['long'] }],
      ['long', { zh: '你看到我的信了！', en: 'You got my note!' }],
      ['bf', { zh: '你的信到澳洲了！你把它丟到海裡嗎？', en: 'Your letter went all the way to Australia! Did you put it in the sea?' }],
      ['long', { zh: '沒有，我把它沖進馬桶！', en: 'No, I flushed it down the toilet!' }],
      ['_', 'Butterfly looks at her hands. Then she wipes them on 包包.', { mood: { bf: 'shocked', long: 'laugh' }, hot: 'bao', how: 'shake', snd: 'swish' }],
      ['long', { zh: '你看！這是我家後面的牆！', en: 'Look! This is the wall behind my house!' }],
      ['_', 'It goes up a hill and down a hill. It goes on and on until it is too small to see.'],
      ['bf', 'That is not a wall! That is the GREAT WALL!', { mood: 'shocked' }],
      ['long', { zh: '很長吧？', en: 'It is long, right?' }],
      ['bf', 'It is longer than Grandad\'s fence.'],
      ['_', '小龍 wants to show them the top. It is a lot of steps.']
    ], go: 'walltop' },
    // Snow hides all of the sign but 滑, so that is all 外公 reads. She finds out what it really says after he has gone.
    walltop: { way: 'up', bg: 'wallsnow', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['_', 'They walk along the top. There is snow on the steps. There is snow on a sign, too. They can only see one character.'],
      ['agong', { zh: '滑！', en: 'Slide!' }],
      ['bf', 'Slide? Up here?'],
      ['_', '外公 loves a slide. He sits down on his pillow.'],
      ['agong', { hok: 'laikhi', en: 'Let\'s go!' }],
      ['_', 'Wheeee! 外公 slides away down the Great Wall of China.', { out: ['agong'], act: 'wallslide' }],
      ['_', 'Butterfly wipes the snow off the sign.']
    ], task: { kind: 'zhstory', title: '⚠️ The whole sign', text: '小心！地很滑！', ask: 'What does it really say?',
      options: [{ e: '🚶', label: 'be careful', ok: true, why: '小心 means "be careful!" 地很滑 means "the ground is slippery."' },
        { e: '🛝', label: 'have a slide', why: 'That is what 外公 did! But look at 小心 at the start.' },
        { e: '🏃', label: 'run fast', why: 'Not on this ground! Look at 小心 at the start.' }] }, then: 'wall2' },
    wall2: { way: 'fade', bg: 'wall', cast: ['bf', 'bao', 'long'], lines: [
      ['bf', { zh: '外公，停！要小心！', en: '外公, STOP! Be careful!' }, { mood: 'scared' }],
      ['_', '外公 cannot hear her. He is a very small dot now.']
    ], ask: 'How will you catch him?', choose: [
      { t: '🏃 Run after him', go: 'slide' },
      { t: '🦋 Fly after him', go: 'chase' }] },
    slide: { bg: 'wall', cast: ['bf', 'bao', 'long'], lines: [
      ['_', 'Butterfly runs. One step. Two steps. Whoops! The sign was right.'],
      ['_', 'She lands on 包包, and off they go. 包包 is very good at sliding. He is round and a bit greasy.', { act: 'baoslide' }],
      ['bao', { zh: '我不是雪橇！', en: 'I am not a sled!' }, { mood: 'cross', act: 'baoslide' }],
      ['_', 'They pass a man with a flag. They pass his whole tour group. The tour group claps.']
    ], go: 'wall3' },
    chase: { bg: 'wall', cast: ['bf', 'bao', 'long'], lines: [
      ['_', 'Butterfly flaps after him. 外公 goes past a man with a flag and thirty people in red hats.'],
      ['_', 'They think he is their guide. They all sit down and slide after him.', { act: 'redhats' }],
      ['bf', { zh: '停！他不認識路！', en: 'Stop! He does not know the way!' }, { mood: 'scared' }]
    ], go: 'wall3' },
    wall3: { way: 'down', bg: 'wallpiles', cast: ['bf', 'bao', 'long', 'agong'], look: { agong: 'sleep snow' }, lines: [
      ['_', 'At the bottom there are six big piles of snow. 外公 is in one of them. But which one?'],
      { use: 'phone', now: true, goal: 'Find something you can ring 外公 with.', hint: 'It was 外婆\'s.', ask: 'They all look the same! 外公, where ARE you?', no: { torch: 'Click! Now she can see six piles of snow very well.', map: 'This is a map of Melbourne. 外公 is not in Melbourne.', riddles: '"What is white and has a grandpa in it?" says the card. That does not help.', sandwich: 'She holds up a sandwich. The man with the flag says thank you and eats it.', seed: 'The seed falls in the snow. Now they look for 外公 AND a seed. 小龍 finds the seed.', voice: 'Butterfly shouts. The hill shouts back. The hill is not 外公.', tea: 'She holds up a hot tea. Now there are five piles of snow and a puddle.', casebook: 'She writes, "I lost 外公." She will not show that to 外婆.' } },
      ['_', 'She rings 外公. He has the same ring on HIS phone.'],
      ['ringer', { zh: '外婆來了！', en: '外婆 is here!' }, { play: 'ringer' }],
      ['_', 'It comes from pile number four! 外公 is in there. He is fast asleep.', { hot: 'agong', how: 'shake', snd: 'knock', in: ['agong'] }],
      ['long', { zh: '你外公好厲害！', en: 'Your grandpa is amazing!' }]
    ], go: 'lunch' },

    // The sign over the kitchen says 牛肉面. 外公 reads it the Taiwan way: 面 is a face.
    lunch: { trip: { map: 'cn', from: 'wall', to: 'noodles', by: 'bus', who: ['long', 'agong', 'bao', 'bf'], say: 'Time for lunch!' }, bg: 'noodles', cast: ['bf', 'bao', 'agong', 'long', 'liu'], lines: [
      ['_', '小龍 takes them to lunch. The waiter looks at 包包 and gets out a plate.'],
      ['bao', { zh: '我是客人！', en: 'I am a customer!' }, { mood: 'cross' }],
      ['_', '外公 reads the big red sign. Then he holds on to his own face.'],
      ['agong', { zh: '牛的臉？我不要吃！', en: 'A cow\'s face? I do not want to eat that!' }, { mood: 'scared' }],
      ['liu', { zh: '很好吃！大家都愛吃！', en: 'It is yummy! Everybody loves it!' }],
      ['_', 'He puts down a big bowl. 外公 shuts his eyes. Butterfly looks in. It is full of noodles.'],
      ['long', { zh: '這是牛肉麵！', en: 'These are beef noodles!' }],
      ['bf', 'Oh! 外公 writes noodles like this: 麵. Here they just write 面. But in Taiwan, 面 is a FACE!']
    ], task: { kind: 'zhpick', c: '麵', title: '🍜 The menu', ask: '外公 cannot read the menu. Drag the word he knows onto each one.',
      pics: { '麵': ['面', 'noodles'], '雞': ['鸡', 'chicken'], '魚': ['鱼', 'fish'], '飯': ['饭', 'rice'] } }, then: 'food' },
    food: { bg: 'noodles', cast: ['bf', 'bao', 'agong', 'long', 'liu'], lines: [
      ['_', '外公 eats all his noodles. He says sorry to the cow.', { feed: ['agong', '🍜', 3] }],
      ['liu', { zh: '您要什麼？', en: 'What would you like?' }],
      // No English on the next lines, and nobody says what 土豆 is until he has nine plates: that is the joke.
      ['_', 'But 外公 is still hungry. He knows what HE wants.'],
      ['agong', { zh: '我要土豆！' }],
      ['liu', { zh: '好的！土豆！' }],
      ['_', 'The waiter brings him a plate of potato. 外公 looks at it. Then he looks under it.'],
      ['agong', { zh: '不是這個！我要土豆！' }, { mood: 'cross' }],
      ['liu', { zh: '還要土豆？好的！' }],
      ['_', 'Now 外公 has two plates of potato. He asks again, louder. Now he has nine.'],
      ['long', { zh: '在這裡，土豆是馬鈴薯！', en: 'Here, 土豆 means potato!' }],
      ['bf', 'Oh! In Taiwan it can mean PEANUT! 外公 does not want potato. He wants peanuts!', { mood: 'shocked' }],
      ['bf', 'So he needs a different word. 包包 says a peanut is 花生, too.']
    ], task: { kind: 'reply', who: 'liu', line: { zh: '您還要什麼？' }, title: '💬 Get 外公 his peanuts',
      options: [{ zh: '我們要花生，謝謝！', ok: true, back: '啊！花生！', why: '花生 means peanuts, here AND in Taiwan. The waiter says, "Ah! PEANUTS!"' },
        { zh: '我們要土豆，謝謝！', back: '好的！土豆！', why: 'Oh no! That is plate number ten.' },
        { zh: '我們要包包，謝謝！', back: '好的！我去拿盤子！', why: 'He says, "OK! I will get a plate!" 包包 hides under the table.' }] }, then: 'food2' },
    food2: { bg: 'noodles', cast: ['bf', 'bao', 'agong', 'long', 'liu'], lines: [
      ['_', 'The waiter brings one tiny bowl of peanuts. 外公 has never been so happy.'],
      ['agong', { zh: '好吃！', en: 'Yum!' }],
      ['bf', { zh: '這麼多土豆，誰要吃？', en: 'So much potato! Who is going to eat it?' }],
      ['_', 'They all look at the nine plates. Butterfly thinks of Ama. Ama would know what to do.'],
      ['long', { zh: '我們坐火車去看兵馬俑吧！', en: 'Let\'s take the train and see the clay army!' }],
      ['long', { zh: '我們帶去火車上吃！', en: 'Let us take it to eat on the train!' }]
    ], go: 'army' },

    army: { trip: { map: 'cn', from: 'noodles', to: 'soldiers', by: 'train', who: ['long', 'bao', 'bf', 'agong'], say: 'The very fast train!' }, bg: 'soldiers', cast: ['bf', 'bao', 'long', 'guide'], lines: [
      ['_', 'The train is very fast. When they get off, there is no potato left and nobody can do up their coat.'],
      ['_', 'They have come to see the clay army. Thousands of clay soldiers stand in rows. They are more than two thousand years old.'],
      ['guide', { zh: '每個人的臉都不一樣。', en: 'Every one of them has a different face.' }],
      ['bf', { zh: '哇！外公，你看！……外公？', en: 'Wow! Look, 外公! Um. 外公?' }],
      ['_', '外公 is not there.'],
      ['guide', { zh: '奇怪，多了一個人！', en: 'That is odd. There is one too many!' }, { mood: 'shocked' }],
      ['_', 'One of the clay soldiers has glasses. He has two coats on, and he is snoring.'],
      { catch: '我要睡覺。', who: 'agong', ask: 'The soldier talks in his sleep! What does he say?', yes: 'Yes! He wants to sleep. That is 外公!', not: [['我要跳舞。', 'Butterfly dances with the soldier next to him. It does not dance back.'], ['我要吃飯。', 'Butterfly holds up a potato. The soldier shakes his head and snores.']] },
      ['bf', 'We must wake him up! But he can sleep through a typhoon.'],
      { record: 'wake', who: 'long', ask: 'He will only wake up for you! Say it as loud as you can.' },
      ['bf', { zh: '外公，起床！', en: '外公, wake up!' }, { play: 'wake' }],
      ['_', '外公 jumps up. All the visitors scream. One of the clay soldiers has just put his glasses straight!', { in: ['agong'], mood: { guide: 'shocked', bf: 'laugh' } }]
    ], ask: 'What will you tell the visitors?', choose: [
      { t: '🗿 He is a soldier. He is on a break.', go: 'break' },
      { t: '👴🏻 He is my grandpa. Sorry!', go: 'sorry' }] },
    break: { bg: 'soldiers', cast: ['bf', 'bao', 'agong', 'long', 'guide'], lines: [
      ['_', 'The visitors believe her. They all want a photo with him.'],
      ['agong', { zh: '我兩千歲了！', en: 'I am two thousand years old!' }, { mood: 'laugh' }],
      ['_', '"You look very good for it," says a man from Perth.']
    ], go: 'eve' },
    sorry: { bg: 'soldiers', cast: ['bf', 'bao', 'agong', 'long', 'guide'], lines: [
      ['guide', { zh: '他睡得很好。他可以來上班！', en: 'He sleeps very well. He can come and work here!' }],
      ['_', '外公 thinks about it. Standing still, all day, with his eyes shut. It is the best job in the world.'],
      ['bf', { zh: '不行，外公。你家在台灣。', en: 'No, 外公. Your home is in Taiwan.' }]
    ], go: 'eve' },

    eve: { trip: { map: 'cn', from: 'soldiers', to: 'long', by: 'train', who: ['long', 'bao', 'bf', 'agong'], say: 'Back to 小龍!', dark: true }, bg: 'newyear', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['_', 'They go back to 小龍\'s house. It is the night before Chinese New Year. All of 小龍\'s family is there.'],
      ['_', 'There are dumplings for dinner. 包包 sits with his back to them.'],
      // The grandpa knows why. The kids do not.
      ['_', 'There is a red sign on the door. The character is upside down.'],
      ['bf', 'Oh no! 福 is the wrong way up. I can fix it.', { mood: 'shocked' }],
      ['_', 'She turns it the right way up. 外公 turns it back. She turns it again. He turns it back again.'],
      ['long', { zh: '為什麼要倒過來？', en: 'Why does it have to be upside down?' }],
      ['agong', { zh: '福「倒」了，福就「到」了！', en: '福 is upside down, so 福 is here! They sound the same!' }],
      ['bf', 'Oh! 倒 is upside down. 到 is here. So good luck is HERE!'],
      ['_', '外公 laughs so much at his own joke that he needs the NAN door again.', { mood: { agong: 'laugh' } }]
    ], task: { kind: 'tags', title: '🧧 Three red packets', ask: 'The street is dark. Move the light to read the tags. Which red packet is for Butterfly?',
      tags: [{ t: 'For the girl with wings.', ok: true },
        { t: 'For the man who sleeps.', back: 'That one is for 外公. There is a tiny pillow in it.' },
        { t: 'For the dumpling. Sorry about dinner.', back: 'That one is for 包包. He says he will think about it.' }] }, then: 'card' },
    // The card is in the picture: 爱, with no 心 in the middle.
    card: { way: 'fade', bg: 'noheart', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['_', '小龍 has made a big card for 外公. He wrote on it all by himself.'],
      ['agong', { zh: '這個愛沒有心！', en: 'This love has no heart!' }, { mood: 'shocked' }],
      ['long', { zh: '我們都這樣寫。', en: 'We all write it like this.' }],
      ['bf', '外公 writes it like this: 愛. Look in the middle. That bit is 心, a heart!']
    ], task: { kind: 'hanzi', c: '心', on: 'card', show: true, ask: 'Put the heart back in! Write 心 on the card.' }, then: 'card2' },
    card2: { way: 'fade', bg: 'heart', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['_', '外公 looks at the card for a long time. Then he blows his nose on 包包.', { hot: 'bao', by: 'agong', how: 'shake', snd: 'duck' }],
      ['bao', { zh: '我不是衛生紙！', en: 'I am not a tissue!' }, { mood: 'cross' }]
    ], go: 'eve2' },
    eve2: { way: 'fade', bg: 'newyear', cast: ['bf', 'bao', 'agong', 'long'], lines: [
      ['bf', { zh: '新年快樂！', en: 'Happy New Year!' }],
      ['_', 'BANG! BANG! BANG! The sky goes red and gold and green. It is so loud that the cars all beep.'],
      ['_', '外公 is asleep.', { look: { agong: 'sleep' } }],
      ['long', { zh: '我也想去台灣玩！', en: 'I want to visit Taiwan, too!' }],
      ['bf', 'Yes! Come with us! You will love it. They have stairs that move and a cat that knows things.'],
      ['long', { zh: '他們聽得懂我講話嗎？', en: 'Will they understand me?' }],
      ['_', '外公 opens one eye.', { look: { agong: '' } }],
      ['agong', { hok: 'holah', to: 'long', re: '外公說好！' }],
      ['bf', { zh: '嗯……再看看吧。', en: 'Hmm. We will see.' }]
    ], end: { coins: 25, text: 'Next time: 小龍 goes to Taiwan. What are all those little fish bones next to the words?' } }
  }
});
