/* ============================================================================
   Butterfly's Town — Chapter 1: "Butterfly comes to town"
   ----------------------------------------------------------------------------
   This file is all content: no code to understand. A new chapter is a new file
   shaped like this one, added to index.html after this one.

   English text is written for a reader who has just finished Grade 1:
   single sounds and digraphs (sh ch th ck ng wh ee oo ai ay oa ar or),
   plus a few tricky words (the, I, to, do, go, no, said, was, you, my, put,
   want, there, they, all, little). Keep each note under about 40 words.

   Every item in a place has a NAME. Notes tell Zoe which item to tap, so the
   items in one place are chosen to look alike on paper: sock / lock / box /
   chick / chips / cheese. She has to read the word to pick the right one.
   ========================================================================== */

window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
  id: 'ch1',
  title: 'Butterfly comes to town',

  /* ---------- Places on the map --------------------------------------
     x, y: where the place sits on the map, in percent.
     items: the things you can tap there. e = emoji, n = the word for it.  */
  places: {
    home:    { e: '🏠', n: 'home',    zh: '家',   x: 12, y: 22, bg: '#f6e9f2',
               items: [{ e: '🛏️', n: 'bed' }, { e: '🐷', n: 'pig' }, { e: '🧸', n: 'teddy' }, { e: '📚', n: 'books' }] },
    street:  { e: '🏘️', n: 'street',  zh: '街',   x: 38, y: 16, bg: '#eef0e2',
               items: [{ e: '🥾', n: 'boot' }, { e: '🧹', n: 'broom' }, { e: '📖', n: 'book' }, { e: '🪝', n: 'hook' }, { e: '🐈', n: 'cat' }, { e: '🚪', n: 'door' }] },
    office:  { e: '🏢', n: 'office',  zh: '辦公室', x: 66, y: 14, bg: '#e7edf3',
               items: [{ e: '🎩', n: 'hat' }, { e: '🔔', n: 'bell' }, { e: '☕', n: 'mug' }, { e: '🗑️', n: 'bin' }, { e: '⏰', n: 'clock' }, { e: '🪴', n: 'plant' }] },
    taxis:   { e: '🚕', n: 'taxis',   zh: '計程車', x: 88, y: 36, bg: '#f3efdc',
               items: [{ e: '🚕', n: 'taxi' }, { e: '🚌', n: 'bus' }, { e: '🚐', n: 'van' }, { e: '🚙', n: 'jeep' }, { e: '🛻', n: 'truck' }] },
    shop:    { e: '🏪', n: 'shop',    zh: '商店', x: 70, y: 62, bg: '#f5ece0',
               items: [{ e: '🧦', n: 'sock' }, { e: '🔒', n: 'lock' }, { e: '📦', n: 'box' }, { e: '🐥', n: 'chick' },
                       { e: '🍟', n: 'chips' }, { e: '🧀', n: 'cheese' }, { e: '🥄', n: 'spoon' }, { e: '🍽️', n: 'dish' }] },
    tea:     { e: '🧋', n: 'tea shop', zh: '飲料店', x: 44, y: 50, bg: '#eaf3ea', special: 'tea' },
    park:    { e: '🌳', n: 'park',    zh: '公園', x: 16, y: 66, bg: '#e3f0dd',
               items: [{ e: '🐟', n: 'fish' }, { e: '🦆', n: 'duck' }, { e: '⛵', n: 'ship' }, { e: '🐑', n: 'sheep' },
                       { e: '🪑', n: 'bench' }, { e: '🪨', n: 'rock' }] },
    orchard: { e: '🍊', n: 'garden',  zh: '果園', x: 42, y: 84, bg: '#f1efd9', special: 'orchard' }
  },

  /* ---------- People who are always somewhere ---------- */
  people: {
    grandpaTree: { place: 'park', e: '🌳', n: 'Grandpa Tree', kind: 'tree' },
    tourist:     { place: 'park', e: '👩🏻', n: 'Yuki', kind: 'japanese' },
    ahma:        { place: 'street', e: '👵🏻', n: '外婆', kind: 'hokkien' },
    auntieLin:   { place: 'tea', e: '👩🏻‍🍳', n: '林阿姨', kind: 'tea' },
    shopkeeper:  { place: 'shop', e: '🧔🏻', n: 'Mr Mack', kind: 'seeds' },
    apples:      { place: 'orchard', e: '🍎', n: 'the apples', kind: 'apples' }
  },

  /* ---------- Characters who wander around the map ---------- */
  wanderers: [
    { id: 'choc',  e: '🍫', n: 'Choc',   kind: 'chocolate' },
    { id: 'mint',  e: '🍫', n: 'Mint',   kind: 'chocolate', tint: 'mint' },
    { id: 'fudge', e: '🍫', n: 'Fudge',  kind: 'chocolate', tint: 'white' },
    { id: 'pip',   e: '🐕', n: 'Pip',    kind: 'dog', breed: 'sausage' },
    { id: 'goldie',e: '🦮', n: 'Goldie', kind: 'dog', breed: 'golden' },
    { id: 'fifi',  e: '🐩', n: 'Fifi',   kind: 'dog', breed: 'poodle' },
    { id: 'tiny',  e: '🐕', n: 'Tiny',   kind: 'dog', breed: 'small' }
  ],

  /* Things wanderers say when they have no job for you. */
  chatter: {
    chocolate: ['I am melting! Quick, quick!', 'Shh. I am on a job.', 'Do not eat me!', 'I am the boss of this town. Not the dogs.', 'Got a job for me? No? Then I have one for you. Soon.'],
    dog: ['Woof!', 'Sniff sniff. I smell cheese.', 'I need a long sleep.', 'Can you throw a stick?', 'That chocolate is up to no good.']
  },

  /* ---------- Jobs (silly crimes and favours) ----------
     The note is what Zoe reads. Each step is: go to PLACE, tap the item
     with NAME. `say` is the sentence in the note that the step comes from,
     so feedback can point at it. Reward is in coins and grows with reading. */
  jobs: [
    { id: 'chick', from: 'choc', reward: 10, title: 'Captain Chick',
      note: 'Hi! I am Choc. I have a ship in the park, but it has no captain! The chick in the shop has a captain hat. Get the chick. Then put him on the ship.',
      steps: [{ place: 'shop', item: 'chick', do: 'get', say: 'The chick in the shop has a captain hat. Get the chick.' },
              { place: 'park', item: 'ship',  do: 'put', say: 'Then put him on the ship.' }],
      done: '"Toot toot!" said Captain Chick. Then he hit a duck. But just a bit.' },

    { id: 'ball', from: 'pip', reward: 8, title: "Pip's Ball",
      note: 'Woof! I am Pip. I am a sausage dog. I lost my ball! I had it when I sat by the bench in the park. Can you look there?',
      steps: [{ place: 'park', item: 'bench', do: 'look', say: 'I had it when I sat by the bench in the park.' }],
      done: 'You got the ball back! Pip did not say thank you. Pip ate it.' },

    { id: 'taxi', from: 'mint', reward: 20, title: 'The Taxi Job', gives: 'car',
      note: 'Shh! I am Mint. I got a taxi! But I hid the key in a sock, and I left the sock in the shop. Get the sock. Do not sniff it! Then get in the taxi. Not the van. Not the jeep. The taxi!',
      steps: [{ place: 'shop',  item: 'sock', do: 'get', say: 'I left the sock in the shop. Get the sock.' },
              { place: 'taxis', item: 'taxi', do: 'put', say: 'Then get in the taxi. Not the van. Not the jeep. The taxi!' }],
      done: 'Zoom! The key fits. The taxi stinks of sock, but it is fast. Tap a place on the map and the taxi will take you.' },

    { id: 'cheese', from: 'goldie', reward: 12, title: 'Cheese for Goldie',
      note: 'Woof. I am Goldie. I am sad. I had one bit of cheese left, and I sat on it. Get me the cheese at the shop. Then put it in a dish, so I do not sit on it!',
      steps: [{ place: 'shop', item: 'cheese', do: 'get', say: 'Get me the cheese at the shop.' },
              { place: 'shop', item: 'dish',   do: 'put', say: 'Then put it in a dish, so I do not sit on it!' }],
      done: 'Goldie was so happy to see the cheese. Goldie sat down. On the dish.' },

    { id: 'hat', from: 'choc', reward: 15, title: "The Boss's Hat",
      note: 'I had a nap in a big black hat. It is the best bed! But the boss at the office put it on, and I fell out. Get the hat. Then hide it in the boot on the street. The boss will not look in a boot. Boots smell!',
      steps: [{ place: 'office', item: 'hat',  do: 'get', say: 'But the boss at the office put it on. Get the hat.' },
              { place: 'street', item: 'boot', do: 'put', say: 'Then hide it in the boot on the street.' }],
      done: 'The hat is in the boot. Choc is in the hat. The boss has a cold head. Shh! Choc is having a nap.' },

    { id: 'bell', from: 'fudge', reward: 15, title: 'Ring and Run',
      note: 'I am Fudge. The boss at the office fell asleep at his desk. Ring the bell to wake him up! Then run to the park and sit on the rock. If he looks at you, act like a duck.',
      steps: [{ place: 'office', item: 'bell', do: 'use', did: 'Ding ding! He is up! RUN!', say: 'Ring the bell to wake him up!' },
              { place: 'park',   item: 'rock', do: 'use', say: 'Then run to the park and sit on the rock.' }],
      done: 'The boss ran up to the rock. "Did you ring my bell?" he said. "Quack," you said. "Sorry, duck," said the boss.' },

    { id: 'broom', from: 'fifi', reward: 22, title: "Fifi's Big Hair",
      note: 'Hello. I am Fifi. I am a poodle, and my hair is a big mess! My brush is too small. Get the broom on the street. It is a brush for BIG hair. Then get the spoon at the shop. It is so shiny, I can see me in it! Put them on the bed at home.',
      steps: [{ place: 'street', item: 'broom', do: 'get', say: 'Get the broom on the street.' },
              { place: 'shop',   item: 'spoon', do: 'get', say: 'Then get the spoon at the shop.' },
              { place: 'home',   item: 'bed',   do: 'put', say: 'Put them on the bed at home.' }],
      done: 'Fifi did her hair with the broom. Then she looked in the spoon. Her nose was as big as a bus! "EEK!" said Fifi.' },

    { id: 'clock', from: 'tiny', reward: 25, title: 'Tiny Wants to Be Tall',
      note: 'Yip! I am Tiny. I am the boss, but I am so little that no one can see me! I need to be TALL. Get the clock from the office. Get the book on the street. Stack them up on the box at the shop. Then I will sit on top!',
      steps: [{ place: 'office', item: 'clock', do: 'get', say: 'Get the clock from the office.' },
              { place: 'street', item: 'book',  do: 'get', say: 'Get the book on the street.' },
              { place: 'shop',   item: 'box',   do: 'put', say: 'Stack them up on the box at the shop.' }],
      done: 'Box, book, clock, Tiny! "Look at me! I am TALL!" said Tiny. Then the clock went DING, and Tiny fell off.' },

    { id: 'heist', from: 'mint', reward: 35, title: 'The Big Stink', needs: 'car',
      note: 'This is the big job. The boss at the office ate all my chips. So I will make his office STINK! Get in the taxi. Zoom to the shop and get the cheese. It smells so bad! Then hide the cheese in the bin at the office. Then quack at the duck in the park. Quack means "Job done!"',
      steps: [{ place: 'taxis',  item: 'taxi',   do: 'use', did: 'Zoom!', say: 'Get in the taxi.' },
              { place: 'shop',   item: 'cheese', do: 'get', say: 'Zoom to the shop and get the cheese.' },
              { place: 'office', item: 'bin',    do: 'put', say: 'Then hide the cheese in the bin at the office.' },
              { place: 'park',   item: 'duck',   do: 'use', say: 'Then quack at the duck in the park.' }],
      done: '"What is that SMELL?" said the boss. He ran out. He ran all the way to the sea. "Do not eat my chips," said Mint.' }
  ],

  /* ---------- Talking apples: read the riddle, type the word ----------
     a: the answers accepted. The first one is the one shown if she gets stuck. */
  apples: [
    { q: 'I am in the pond. I can swim. I have fins. What am I?', a: ['fish'] },
    { q: 'I am soft and white. I eat grass. I say baa. What am I?', a: ['sheep', 'lamb', 'a sheep'] },
    { q: 'You can sit on me in the park. What am I?', a: ['bench', 'seat', 'swing', 'grass', 'chair', 'slide', 'rug'] },
    { q: 'I am little and yellow. I say cheep cheep. What am I?', a: ['chick', 'chicks', 'chicken', 'bird'] },
    { q: 'I go on your foot when it is wet. What am I?', a: ['boot', 'boots', 'gumboot', 'gumboots', 'gum boot', 'gum boots', 'rain boot', 'rain boots', 'welly', 'wellies'] },
    { q: 'You eat soup with me. What am I?', a: ['spoon'] },
    { q: 'I am big. I go on the sea. Toot toot! What am I?', a: ['ship', 'boat', 'ferry'] },
    { q: 'I go on your foot. I am in a shoe. What am I?', a: ['sock', 'socks', 'toe', 'toes'] },
    { q: 'You can sweep with me. What am I?', a: ['broom', 'brush', 'mop'] },
    { q: 'I go tick tock. What am I?', a: ['clock', 'watch'] },
    { q: 'I am yellow. Mice like me. What am I?', a: ['cheese'] },
    { q: 'You get in me and I zoom you to the shops. What am I?', a: ['taxi', 'car', 'cab', 'bus', 'tram', 'ute', 'van'] },
    { q: 'I swim in the pond and I say quack. What am I?', a: ['duck', 'ducks', 'duckling'] },
    { q: 'I go ding ding. What am I?', a: ['bell', 'tram', 'bike', 'phone'] },
    { q: 'You read me. What am I?', a: ['book', 'books', 'story', 'sign', 'card', 'map', 'word', 'words'] },
    { q: 'What did Pip lose by the bench?', a: ['ball'], after: 'ball' },
    { q: 'Where did you hide the hat? In a b...', a: ['boot'], after: 'hat' },
    { q: 'What did Goldie want to eat?', a: ['cheese'], after: 'cheese' }
  ],

  /* Sentences the apples ask her to read out loud (only where the browser
     can listen). The app shows what it heard, word by word. */
  readAloud: [
    'The fish is in the dish.',
    'The sheep is on the ship.',
    'I can see a chick in the shop.',
    'The duck sat on the rock.',
    'Get the cheese, not the chips.',
    'The moon is up. Time for bed.',
    'Shh! The boss is asleep.',
    'Pip the dog has a long tail.'
  ],

  /* ---------- Butterfly's diary (the bookshelf at home) ----------
     One page unlocks after each job. Read it, answer one question. */
  diary: [
    { after: 'chick', text: 'Today Choc got a chick. The chick sat on the ship in the pond. The ship went toot toot. The chick said cheep cheep. Then the ship sank! A chick cannot swim. The duck got it out. Choc said, "Thank you, Duck."',
      q: 'Who got the chick out of the pond?', a: ['duck', 'the duck'] },
    { after: 'ball', text: 'Pip is a sausage dog. Pip is long and thin. Pip lost a ball. It was by the bench. Pip had a big long nap after that.',
      q: 'Where was the ball? By the...', a: ['bench', 'the bench'] },
    { after: 'taxi', text: 'Mint and I went zoom in the taxi. The taxi was not ours. Shh! We went past the shop and the pond. Mint said, "Faster!" I said, "No! I want to get home in one bit."',
      q: 'What did Mint and I go in?', a: ['taxi', 'a taxi', 'the taxi'] },
    { after: 'cheese', text: 'Goldie was sad. Then Goldie got cheese. Now Goldie is a happy dog. A dog with cheese is not sad. That is a rule.',
      q: 'What did Goldie get?', a: ['cheese'] },
    { after: 'hat', text: 'The boss has lost his black hat. He is looking in the bin. He is looking in his mug. He did not look in the boot. Hee hee.',
      q: 'What colour is the hat?', a: ['black'] },
    { after: 'bell', text: 'Ring ring went the bell. We ran and ran. I sat on a rock. Fudge sat on the rock too. Fudge got hot and he melted on the rock. Yuck!',
      q: 'Who melted?', a: ['fudge'] },
    { after: 'broom', text: 'Fifi the poodle had a big mess of hair. The broom did not fix it. The spoon did not fix it. So Fifi had a nap. When she got up, her hair was a bigger mess.',
      q: 'What did Fifi have in the end?', a: ['nap', 'a nap', 'sleep'] },
    { after: 'clock', text: 'Tiny is little, but he thinks he is the boss. He sat on a box and a book and a clock to be tall. The clock went ding. Tiny fell off. The cat saw it all.',
      q: 'What went ding?', a: ['clock', 'the clock', 'a clock'] },
    { after: 'heist', text: 'The big cheese is in the bin at the office. The boss has no hat and now he has a cheese in his bin. This is a strange town. I like it.',
      q: 'Where is the cheese?', a: ['bin', 'the bin', 'in the bin'] }
  ],

  /* ---------- Chinese: the order characters are met in ----------
     Any character from ../data/characters.js. Two new ones a day. */
  hanzi: ['大', '小', '人', '口', '魚', '鳥', '貓', '犬', '花', '樹', '水', '火', '山', '日', '月',
          '手', '目', '門', '書', '紅', '白', '黑', '黃', '吃', '喝', '走', '跑', '看', '好', '不',
          '我', '你', '一', '二', '三', '四', '五', '上', '下', '天', '雨', '牛', '羊', '馬', '家'],

  /* ---------- Japanese: Yuki the tourist at the pond ----------
     Spoken only. Zoe does not read or write Japanese. */
  japanese: [
    { ja: 'こんにちは', en: 'Hello!', pick: '👋' },
    { ja: 'ありがとう', en: 'Thank you!', pick: '🙏' },
    { ja: 'おいしい！', en: 'Yummy!', pick: '😋' },
    { ja: 'かわいい！', en: 'So cute!', pick: '🥰' },
    { ja: 'しゃしん、いいですか？', en: 'Can I take a photo?', pick: '📷' },
    { ja: 'さようなら', en: 'Goodbye!', pick: '🚶‍♀️' }
  ],

  /* ---------- Hokkien (Taiwanese): 外婆 on the street ----------
     Spoken only. No browser voice speaks Hokkien, so these play a grown-up's
     recording (made in the Grown-ups page). Until a phrase is recorded,
     Butterfly says what it means instead. `say` is a reminder for whoever
     records it. */
  hokkien: [
    // 外婆 (grandma's voice)
    { id: 'jiapa',  who: 'ama', zh: '吃飽了沒？', say: 'Tsia̍h-pá buē? (食飽未)', en: 'Have you eaten yet?', pick: '🍚' },
    { id: 'kinlai', who: 'ama', zh: '快來！', say: 'Kín lâi! (緊來)', en: 'Come here quickly!', pick: '🏃‍♀️' },
    { id: 'suiah',  who: 'ama', zh: '好漂亮！', say: 'Suí sí ah! (媠死矣)', en: 'So pretty!', pick: '🌸' },
    { id: 'hoo',    who: 'ama', zh: '好吃！', say: 'Hó-tsia̍h! (好食)', en: 'Yummy!', pick: '😋' },
    { id: 'ketsiah', who: 'ama', zh: '多吃一點！', say: 'Ke tsia̍h--tsi̍t-kuá! (加食一寡)', en: 'Eat a bit more!', pick: '🥢' },
    { id: 'kuaisun', who: 'ama', zh: '乖孫！', say: 'Kuai-sun! (乖孫)', en: 'Good grandchild!', pick: '🥰' },
    { id: 'siosim', who: 'ama', zh: '小心！', say: 'Sè-jī! (細膩)', en: 'Be careful!', pick: '⚠️' },
    { id: 'mthang', who: 'ama', zh: '不可以！', say: 'M̄-thang! (毋通)', en: 'Don\'t do that!', pick: '🙅‍♀️' },
    { id: 'siunn',  who: 'ama', zh: '我好想你！', say: 'Guá tsiok siūnn--lí! (我足想你)', en: 'I miss you so much!', pick: '💗' },
    { id: 'khun',   who: 'ama', zh: '快去睡覺！', say: 'Kín khì khùn! (緊去睏)', en: 'Go to sleep!', pick: '😴' },
    // 外公 (grandpa's voice)
    { id: 'tosia',  who: 'agong', zh: '謝謝！', say: 'To-siā! (多謝)', en: 'Thank you!', pick: '🙏' },
    { id: 'lihoo',  who: 'agong', zh: '你好！', say: 'Lí hó! (你好)', en: 'Hello!', pick: '👋' },
    { id: 'holah',  who: 'agong', zh: '好啦好啦。', say: 'Hó--lah, hó--lah. (好啦好啦)', en: 'OK, OK.', pick: '👌' },
    { id: 'siannmih', who: 'agong', zh: '什麼？', say: 'Siánn-mih? (啥物)', en: 'What?', pick: '❓' },
    { id: 'khiau',  who: 'agong', zh: '好聰明！', say: 'Tsin khiáu! (真巧)', en: 'So clever!', pick: '🧠' },
    { id: 'behkhun', who: 'agong', zh: '我要睡一下。', say: 'Guá beh khùn--tsi̍t-ē. (我欲睏一下)', en: 'I am going to have a nap.', pick: '💤' },
    { id: 'lohhoo', who: 'agong', zh: '下雨了！', say: 'Lo̍h-hōo--ah! (落雨矣)', en: 'It is raining!', pick: '🌧️' },
    { id: 'hongthai', who: 'agong', zh: '颱風來了！', say: 'Hong-thai lâi--ah! (風颱來矣)', en: 'The typhoon is coming!', pick: '🌀' },
    { id: 'biankiann', who: 'agong', zh: '不要怕！', say: 'Bián kiann! (免驚)', en: 'Don\'t be scared!', pick: '🤗' },
    { id: 'laikhi', who: 'agong', zh: '我們走吧！', say: 'Lâi-khì! (來去)', en: 'Let\'s go!', pick: '🚶' }
  ],

  /* ---------- What Butterfly says (English first, then Mandarin) ---------- */
  butterfly: {
    hello:   ['Hi! I am Butterfly. This is my town. It is a bit strange.', '嗨！我是Butterfly。這是我的小鎮，有一點奇怪喔。'],
    map:     ['Tap a place to go there. The chocolates and dogs walk about. Tap them!', '點一個地方就可以去。巧克力和狗狗會走來走去，點點看！'],
    trees:   ['When you see a fruit tree, it is time for Chinese!', '看到果樹，就是學中文的時間！'],
    noJob:   ['Find a chocolate or a dog. They have jobs for you.', '去找巧克力或狗狗，他們有工作給你。']
  },

  /* ---------- The shop's seeds ---------- */
  seeds: [
    { id: 'orange', e: '🍊', n: 'orange tree', cost: 40, grow: 4, pays: 15, zh: '橘子樹' },
    { id: 'flower', e: '🌼', n: 'flower',      cost: 10, grow: 2, pays: 3,  zh: '花' }
  ]
});
