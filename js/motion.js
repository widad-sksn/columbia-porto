// [selektor, geser x, geser y, jeda antar elemen dalam detik]
const GROUPS = [
  ['.intro > *', '-2.5rem', '0', 0.08],
  ['.card', '0', '3.5rem', 0.07],
  ['.terms-photo', '-4rem', '0', 0],
  ['.terms h2, .terms dl > div', '3rem', '0', 0.08],
  ['.gear h2', '-3rem', '0', 0],
  ['.gear dl > div', '4rem', '0', 0.08],
  ['.contact > h2, .contact-lead', '-2.5rem', '0', 0.08],
  ['.contact-grid', '0', '4rem', 0],
];

export function initMotion() {
  if (!('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const steps = new WeakMap();

  const observer = new IntersectionObserver((entries) => {
    const order = new Map();
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      const step = steps.get(target);
      const nth = order.get(step) ?? 0;
      order.set(step, nth + 1);
      target.style.setProperty('--wait', `${(nth * step[3]).toFixed(2)}s`);
      target.classList.add('is-seen');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });

  for (const step of GROUPS) {
    for (const el of document.querySelectorAll(step[0])) {
      // Yang sudah terlihat saat halaman dibuka tidak disembunyikan lagi
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      steps.set(el, step);
      el.style.setProperty('--x', step[1]);
      el.style.setProperty('--y', step[2]);
      el.classList.add('reveal');
      observer.observe(el);
    }
  }

  // Pindah dengan tombol Tab tidak boleh mendarat di elemen yang belum terlihat
  document.addEventListener('focusin', (event) => {
    event.target.closest('.reveal')?.classList.add('is-seen');
  });
}
