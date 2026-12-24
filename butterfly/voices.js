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
  grandad: { gday: 'G\'day, Butterfly', thereyet: 'Are we there yet?', keys: 'Those are the keys to my UTE!', drysoup: 'That is very dry soup.', eleven: 'Help. I have had eleven.', pay: 'No, no, mate. I will pay!', tuckin: 'Tuck in!' },
  bmama: { hola: '¡Hola, cariño!', comer: '¡A comer!', muybien: '¡Muy bien!', calor: '¡Qué calor!', fria: '¡Qué fría!', cuidado: '¡Cuidado, cariño!', comemas: '¡Come más!', sisisi: '¡Sí, sí, sí!', driving: 'YOU are driving!', sandwiches: 'Take some sandwiches.' }
};
Object.entries(REAL).forEach(([who, l]) => Object.keys(l).forEach(k => { VOICES[who + '-' + k] = 'audio/' + who + '/' + k + '.m4a'; }));
