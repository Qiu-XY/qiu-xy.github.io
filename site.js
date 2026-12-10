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
})();
