(() => {
  const toggle = document.querySelector('#theme-toggle');
  let saved;
  try { saved = localStorage.getItem('theme'); } catch (_) {}
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  function theme(isDark) {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    toggle.textContent = isDark ? 'Light' : 'Dark';
    toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
  }
  theme(dark);
  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme !== 'dark';
    theme(isDark);
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (_) {}
  });
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(item => {
        item.classList.toggle('active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      document.querySelectorAll('.publication').forEach(paper => {
        paper.hidden = button.dataset.filter !== 'all' && paper.dataset.role !== button.dataset.filter;
      });
    });
  });
  const photoDialog = document.querySelector('#photo-dialog');
  const fullPhoto = document.querySelector('#full-photo');
  const viewer = document.querySelector('.photo-viewer');
  const zoomLevel = document.querySelector('#photo-zoom-level');
  let zoom = 1;
  function updatePhoto() {
    // Resize the actual image box so the scroll container exposes every pixel.
    // No object-fit crop, clipping, or transform-based hidden edges.
    const fittedWidth = Math.min(viewer.clientWidth - 32, (viewer.clientHeight - 32) * 2838 / 2832);
    fullPhoto.style.width = `${Math.max(1, fittedWidth) * zoom}px`;
    zoomLevel.value = `${Math.round(zoom * 100)}%`;
    document.querySelector('#photo-zoom-out').disabled = zoom <= 0.5;
    document.querySelector('#photo-zoom-in').disabled = zoom >= 3;
  }
  document.querySelector('#photo-open').addEventListener('click', () => {
    photoDialog.showModal();
    zoom = 1;
    updatePhoto();
  });
  document.querySelector('#photo-close').addEventListener('click', () => photoDialog.close());
  document.querySelector('#photo-zoom-in').addEventListener('click', () => {
    zoom = Math.min(3, zoom + 0.25); updatePhoto();
  });
  document.querySelector('#photo-zoom-out').addEventListener('click', () => {
    zoom = Math.max(0.5, zoom - 0.25); updatePhoto();
  });
  document.querySelector('#photo-reset').addEventListener('click', () => {
    zoom = 1; updatePhoto(); viewer.scrollTo(0, 0);
  });
  window.addEventListener('resize', () => { if (photoDialog.open) updatePhoto(); });
})();
