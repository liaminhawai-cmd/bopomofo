/* Phones: the game goes in a frame that phone.html turns sideways and shrinks to fit. Tablets and computers are left alone. */
if (Math.min(screen.width, screen.height) < 560) {
  if (window === top) { window.stop(); location.replace('phone.html' + location.search + location.hash); }
  else document.documentElement.classList.add('phone');
}
