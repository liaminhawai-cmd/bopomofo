/* Places she can just go and look at. On a town map every place with something new to see lights up.
   Going there plays a few lines and she is back on the map, a bit further from where she should be.
   Each time, someone pushes her harder towards the right place. After four stops the rest of the town is shut.

   VISITS[map][pin] = a list. The first one that fits (if) and that she has not seen is what happens.
     c: { ep, to (where the story wants her), rain }.   l: ordinary lines (see story.js).  No story clues in here: she can miss them. */
const VISITS = {
  mel: {
    shop: [
      { if: c => c.ep === 'ep1' || c.ep === 'ep4' && c.to === 'beach', bg: 'shop', cast: ['bf', 'mack'], l: [['mack', 'Shh! I am counting my chocs.'], ['mack', 'None. None. None.'], ['bf', 'How long does that take?'], ['mack', 'All day.']] },
      { if: () => isDone('ep5'), bg: 'shop', cast: ['bf', 'mack', 'cocoa'], l: [['cocoa', 'Stand up! Run! Jump!'], ['_', 'Captain Cocoa is talking to the mints. The mints do not stand up.'], ['cocoa', 'They are a very bad team.', { mood: 'cross' }], ['mack', 'They are MINTS.']] },
      { bg: 'shop', cast: ['bf', 'mack'], l: [['_', 'Mr Mack has his chocs back. He is hugging them, one by one.'], ['mack', 'Shh. You will wake up the mints.']] }],
    street: [{ bg: 'street', cast: ['bf', 'gaz'], l: [['gaz', 'G\'day! Where to?'], ['bf', 'Nowhere. I am just looking.'], ['gaz', 'No worries!'], ['_', 'Gaz drives off very fast to nowhere.']] }],
    cheese: [{ if: c => c.ep !== 'ep1' || c.to === 'airport', bg: 'cheese', cast: ['bf'], l: [['_', 'There is a big cheese with holes in it. Butterfly looks in a hole.'], ['_', 'Two eyes look back.'], ['bf', 'Oh no! Sorry! I did not know this was your house.']] }],
    airport: [{ bg: 'airport', cast: ['bf', 'pa'], l: [['pa', 'Please do not feed the planes. Please do not feed the planes.'], ['_', 'Butterfly puts her sandwich back in her bag.']] }],
    park: [{ bg: 'park', cast: ['bf'], l: [['_', 'A man sits on a bench. He reads the sign on it out loud.'], ['_', '"Wet paint," he says. "Hmm. Wet paint."'], ['_', 'He stands up. He has a green bum.']] },
      { if: c => c.ep !== 'ep1', bg: 'park', cast: ['bf'], l: [['_', 'The man with the green bum is back. He looks at the bench for a long time.'], ['_', 'This time he sits on the grass. Then he sees the sign. "Wet grass."']] }],
    pond: [{ bg: 'park', cast: ['bf'], l: [['_', 'A duck swims up. It looks at Butterfly. Then it looks at her lunch.'], ['bf', 'No.'], ['_', 'Ten more ducks swim up.'], ['bf', 'Hmm. OK. You can have the crust.']] }],
    marsh: [{ if: c => c.ep === 'ep1', bg: 'marsh', cast: ['bf', 'bmama'], l: [['bmama', 'Butterfly! Come in! Sit! Eat!'], ['bf', 'I can only stay for one minute.'], ['bmama', 'One minute? That is just three pies.']] },
      { bg: 'marsh', cast: ['bf', 'grandad'], l: [['_', 'Grandad is asleep in his chair with the paper on his face.'], ['grandad', 'I am not asleep. I am reading.'], ['_', 'The paper goes up and down. It snores.']] }],
    beach: [
      { bg: 'beach', cast: ['bf'], l: [['_', 'Butterfly finds a big shell. If you tell a shell a secret, it will keep it.'], { record: 'shell', who: 'bf', ask: 'Tell the shell this secret. Shh!' }, ['_', 'The shell says nothing. Good shell.']] },
      { if: c => c.ep !== 'ep1', bg: 'beach', cast: ['bf', 'gary'], l: [['_', 'A seagull has the shell now. It talks!'], ['shell', 'I ate the last choc!', { play: 'shell' }], ['_', 'The seagull looks at Butterfly. It is shocked.']] }]
  },
  tw: {
    airport: [{ if: c => c.ep !== 'ep2', bg: 'twair', life: 'kid', cast: ['bf'], l: [['_', 'The bags go round and round. A kid sits on one of them.'], ['_', '"My mum said wait here," he says.'], ['_', 'He has been round nine times.']] }],
    house: [
      { if: c => c.rain, bg: 'amahouse', cast: ['bf', 'ama'], l: [['_', '外婆 has a big pot of soup on. She has a bigger pot of soup next to it.'], ['ama', { zh: '這一鍋是給你的。', en: 'This pot is for you.' }]] },
      { bg: 'amahouse', cast: ['bf', 'bao', 'ama'], l: [['ama', { zh: '帶一個包子去！', en: 'Take a bun with you!' }], ['_', '包包 looks at the bun. The bun does not look back.'], ['bao', { zh: '他不會講話。', en: 'That one can\'t talk.' }]] }],
    market: [
      { if: c => c.rain, bg: 'rainy', life: 'fish', cast: ['bf'], l: [['_', 'The market is shut. It is too wet.'], ['_', 'A fish swims down the street. It has never been so happy.']] },
      { bg: 'market', cast: ['bf', 'wang'], l: [['wang', { zh: '魚喔！魚喔！', en: 'Fish! Fish!' }], ['bf', { zh: '你好！', en: 'Hello!' }], ['wang', { zh: '你好！', en: 'Hello!' }], ['wang', { zh: '魚喔！', en: 'Fish!' }]] }],
    hill: [
      { if: c => c.rain, bg: 'rainy', cast: ['bf'], l: [['_', 'The path up the hill is all mud. Butterfly slips.'], ['_', 'She goes all the way back down on her bum.'], ['bf', 'I will go up when I have a plan.']] },
      { bg: 'twpark', cast: ['bf'], l: [['_', 'The hill is so high that it has an echo. If you shout, it shouts back.'], { record: 'echo', who: 'bf', ask: 'Shout this to the hill!' }, ['echo', 'Hello! Is anyone there?', { play: 'echo', twice: true }], ['_', 'It is very quiet. Then a voice comes back.'], ['echo', 'No.']] }],
    post: [{ bg: 'twstreet', cast: ['bf'], l: [['_', 'There are two post boxes. One is red. One is green, and it has a big mouth.'], ['bf', 'Is that you, Baron?'], ['_', 'It is not the Baron. A man posts a letter in it. Butterfly says sorry to the box.']] }],
    park: [
      { if: c => c.rain, bg: 'rainy', cast: ['bf'], l: [['_', 'The grannies in the park are still dancing. They have raincoats on.'], ['_', 'The typhoon will have to wait until they are done.']] },
      { bg: 'twpark', life: 'grannies', cast: ['bf'], l: [['_', 'Ten grannies are dancing in the park. Butterfly has a go. She is the worst one.'], ['_', 'A granny shows her how to do it. The granny is ninety.']] }],
    agong: [{ bg: 'twpark', cast: ['bf', 'agong'], look: { agong: 'sleep' }, l: [['_', '外公 is asleep next to his chess board. There is no one with him.'], ['_', 'His hand moves a chess piece. He does not wake up.'], ['_', 'He is winning.']] }],
    temple: [{ bg: 'temple', cast: ['bf'], l: [['_', 'To ask a question at the temple, you drop two red blocks on the floor.'], ['_', 'A man asks, "Will I get rich?" He drops the blocks. They say no.'], ['_', 'He asks again. He has been here since Monday.']] }],
    seven: [
      { bg: 'seven', cast: ['bf'], l: [['_', 'The door of the 7-Eleven says hello to every person who comes in. But today it just goes "ding... dong... cough".'], { record: 'door', who: 'bf', ask: 'The door has lost its voice. It can use yours! This means "Welcome!"' }, ['_', 'A man comes in. The door says hello. The man says hello to the door.']] },
      { if: c => c.ep !== 'ep2', bg: 'seven', cast: ['bf', 'door'], l: [['door', { zh: '歡迎光臨！', en: 'Welcome!' }, { play: 'door' }], ['_', 'Butterfly goes out. She comes in again.'], ['door', { zh: '歡迎光臨！', en: 'Welcome!' }, { play: 'door' }], ['_', 'She does this ten times.']] }],
    mrt: [{ bg: 'platform', cast: ['bf'], l: [['_', 'People stand in a line. It is a very straight line. Butterfly stands in it, too.'], ['bf', 'What is this line for?'], ['_', 'No one knows. But it is a very good line.']] }],
    night: [
      { if: c => c.rain, bg: 'rainy', cast: ['bf'], l: [['_', 'The night market is shut. All the people have gone home.'], ['_', 'The smell of stinky tofu did not go home.']] },
      { if: c => c.ep === 'ep3', bg: 'twstreet', cast: ['bf'], l: [['_', 'The night market is so far away! Butterfly flaps and flaps.'], ['_', 'A snail goes past her.'], ['bf', 'OK. I will take the train.']] },
      { bg: 'twstreet', cast: ['bf'], l: [['_', 'The night market is shut. It is day.'], ['_', 'One man is here. He wants to be first in line.']] }]
  }
};
Object.assign(MY_LINES, {
  shell: { e: '🐚', at: 'The shell at the beach', t: 'I ate the last choc!' },
  echo:  { e: '⛰️', at: 'The echo on the hill', t: 'Hello! Is anyone there?' },
  door:  { e: '🚪', at: 'The door of the 7-Eleven', zh: '歡迎光臨！', en: 'Welcome!' }
});
Object.assign(CAST, { shell: { n: 'The shell', e: '🐚', c: '#fde9dc' }, echo: { n: 'The echo', e: '⛰️', c: '#dcebd8' }, door: { n: 'The door', e: '🚪', c: '#dff0e4' } });

const visitKey = (m, pin, i) => m + ':' + pin + ':' + i;
// What is new at this place? null = nothing.
function newVisit(m, pin, ctx) {
  const all = (VISITS[m] || {})[pin] || [], i = all.findIndex((v, k) => (!v.if || v.if(ctx)) && !(S.visits || {})[visitKey(m, pin, k)]);
  // the first one that fits is the one for now: a later one waits until that has been seen
  return i < 0 ? null : { v: all[i], key: visitKey(m, pin, i) };
}
// All seen: any of them again. It does not pay twice.
function oldVisit(m, pin, ctx) {
  const all = ((VISITS[m] || {})[pin] || []).map((v, i) => ({ v, key: visitKey(m, pin, i), again: true })).filter(x => !x.v.if || x.v.if(ctx));
  return all.length ? all[Math.floor(Math.random() * all.length)] : null;
}
/* Play it as a scene of its own. The save stays on the map, so closing the game in the middle is fine. */
function goVisit(m, pin, found, back) {
  const keep = cur; keep.at = keep.at || {}; setAt(m, pin);
  EP.scenes['~visit'] = { bg: found.v.bg, cast: found.v.cast, look: found.v.look, life: found.v.life, lines: found.v.l, visit: () => {
    cur = keep; (S.visits = S.visits || {})[found.key] = today(); if (!found.again) earn(1, 'Looked around'); back();
  } };
  cur = Object.assign({}, keep, { scene: '~visit', line: 0 }); delete cur.did;
  playScene('~visit');
}
// How many stops so far, at this point of the story.
function roam(add) {
  const k = cur.scene + ':' + cur.line; if (!cur.roam || cur.roam.k !== k) cur.roam = { k, n: 0 };
  if (add) { cur.roam.n++; save(); } return cur.roam.n;
}
