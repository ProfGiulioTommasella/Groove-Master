const btn        = document.getElementById('fullscreen-btn');
const enterIcon  = document.getElementById('fs-enter-icon');
const exitIcon   = document.getElementById('fs-exit-icon');

function syncIcons() {
  const isFs = !!document.fullscreenElement;
  enterIcon.hidden = isFs;
  exitIcon.hidden  = !isFs;
  btn.setAttribute('aria-label', isFs ? 'Esci da schermo intero' : 'Schermo intero');
}

btn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

document.addEventListener('fullscreenchange', syncIcons);
