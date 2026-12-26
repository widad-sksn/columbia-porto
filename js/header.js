// Header tembus pandang hanya saat halaman berada di paling atas
export function initHeader(header) {
  const update = () => header.classList.toggle('is-top', window.scrollY < 12);
  window.addEventListener('scroll', update, { passive: true });
  update();
}
