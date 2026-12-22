/* Starts the game once every chapter and episode file has loaded. */
$('mapBtn').onclick = lookMap;
$('wallet').onclick = openWallet;
$('grownBtn').onclick = grownUps;
$('panelX').onclick = closePanel;
catchUpItems();
paintTop();
continueStory();
if (sessionStorage.getItem('butterfly-dev') === 'open') { sessionStorage.setItem('butterfly-dev', 'on'); DEV.open(); }

/* A tab left open keeps the old game. When she comes back to it, look for a newer one and load it (her place is saved). */
async function checkNew() {
  try {
    const mine = (document.querySelector('script[src*="?v="]') || {}).src, v = mine && mine.split('?v=')[1]; if (!v || document.hidden) return;
    const m = (await (await fetch('index.html', { cache: 'no-store' })).text()).match(/\?v=(\d+)/);
    if (!m || m[1] === v || sessionStorage.getItem('butterfly-v') === m[1] || !$('panel').classList.contains('hidden')) return;
    sessionStorage.setItem('butterfly-v', m[1]); location.reload();
  } catch (e) {}
}
document.addEventListener('visibilitychange', checkNew); checkNew();
