/* The game as an app: it installs on a tablet's home screen and works with no internet (sw.js). */
let installAsk = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installAsk = e; });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || /[?&]sw\b/.test(location.search))) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Ask the browser not to throw away her save and her recordings when it needs room.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
// In Grown-ups.
function installBox() {
  if (matchMedia('(display-mode: standalone), (display-mode: fullscreen) and (not (hover: hover))').matches) return h('p', { class: 'small' }, 'This is the installed app.');
  const msg = h('span', { class: 'small' });
  return h('div', { class: 'btns' }, h('button', { onclick: async () => {
    installAsk = installAsk || parent.installAsk || null;   // on a phone the outside page (phone.html) gets it
    if (!installAsk) { msg.textContent = 'Use the browser menu (⋮), then "Add to home screen" or "Install app".'; return; }
    installAsk.prompt(); await installAsk.userChoice; installAsk = parent.installAsk = null;
  } }, '📲 Install on this device'), msg);
}
