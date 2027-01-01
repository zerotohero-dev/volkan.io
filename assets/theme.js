// Remembers the day or night choice in this browser, so every page opens in it.
// The switch also works without this script, but only on the open page.
(() => {
  const root = document.documentElement, box = () => document.getElementById('dark');
  const saved = () => { try { return localStorage.getItem('theme') === 'dark'; } catch { return null; } };
  const show = dark => { root.classList.toggle('night', dark); if (box()) box().checked = dark; };
  const follow = () => { const dark = saved(); if (dark !== null) show(dark); };
  follow(); // Runs in the head, so the page never flashes in the other theme.
  document.addEventListener('DOMContentLoaded', () => {
    follow();
    box()?.addEventListener('change', e => {
      show(e.target.checked);
      try { localStorage.setItem('theme', e.target.checked ? 'dark' : 'light'); } catch { /* Storage is off, so the choice lasts for this page. */ }
    });
  });
  addEventListener('pageshow', follow); // Back and Forward can bring back an older page.
  addEventListener('storage', follow); // Another open tab changed it.
})();
