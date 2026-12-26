export function initMenu(button, nav) {
  const isOpen = () => nav.classList.contains('is-open');

  function toggle(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  button.addEventListener('click', () => toggle(!isOpen()));

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) toggle(false);
  });

  document.addEventListener('click', (event) => {
    if (isOpen() && !nav.contains(event.target) && !button.contains(event.target)) toggle(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    toggle(false);
    button.focus();
  });
}
