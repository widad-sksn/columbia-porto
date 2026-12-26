const KEY = 'columbia_theme';
const root = document.documentElement;

export function initTheme(button) {
  function label() {
    const next = root.dataset.theme === 'dark' ? 'terang' : 'gelap';
    button.setAttribute('aria-label', `Ganti ke tampilan ${next}`);
  }

  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    // Mode privat di sebagian browser menolak localStorage
    try { localStorage.setItem(KEY, root.dataset.theme); } catch {}
    label();
  });

  label();
}
