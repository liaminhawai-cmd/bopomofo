/* Recordings built into the game: phrase id → file.
   A recording loaded or made in Grown-ups on this device is used instead, if there is one.
   Check them all on sounds.html. */
const VOICES = Object.fromEntries([
  ...['jiapa', 'kinlai', 'suiah', 'hoo', 'ketsiah', 'kuaisun', 'siosim', 'mthang', 'siunn', 'khun', 'tease']
    .map(id => [id, 'audio/waipo/' + id + '.m4a']),
  ...['tosia', 'lihoo', 'holah', 'siannmih', 'khiau', 'behkhun', 'lohhoo', 'hongthai', 'biankiann', 'laikhi']
    .map(id => [id, 'audio/waigong/' + id + '.m4a'])]);
