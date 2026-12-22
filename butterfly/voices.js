/* Recordings built into the game: phrase id → file.
   A recording loaded or made in Grown-ups on this device is used instead, if there is one.
   Check them all on sounds.html. */
const VOICES = Object.fromEntries(
  ['jiapa', 'kinlai', 'suiah', 'hoo', 'ketsiah', 'kuaisun', 'siosim', 'mthang', 'siunn', 'khun', 'tease']
    .map(id => [id, 'audio/waipo/' + id + '.m4a']));
