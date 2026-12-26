const WHATSAPP = 'https://wa.me/6282229501992';

export function initSurveyForm(form) {
  const preview = form.querySelector('#bubble');
  const error = form.querySelector('#job-error');
  const jobs = [...form.querySelectorAll('[name="layanan"]')];

  const picked = () => jobs.filter((job) => job.checked).map((job) => job.value);

  function message() {
    const place = form.querySelector('[name="tempat"]:checked');
    const area = form.elements.lokasi.value.trim();
    const lines = [
      'Halo Columbia, saya mau jadwalkan survei.',
      '',
      `Kebutuhan: ${picked().join(', ') || '(belum dipilih)'}`,
    ];
    if (place) lines.push(`Tempat: ${place.value}`);
    if (area) lines.push(`Lokasi: ${area}`);
    return lines.join('\n');
  }

  function showError(visible) {
    error.hidden = !visible;
    jobs.forEach((job) => {
      if (visible) job.setAttribute('aria-describedby', error.id);
      else job.removeAttribute('aria-describedby');
    });
  }

  function refresh() {
    preview.textContent = message();
    if (picked().length) showError(false);
  }

  form.addEventListener('input', refresh);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!picked().length) {
      showError(true);
      jobs[0].focus();
      return;
    }
    window.open(`${WHATSAPP}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  });

  refresh();
}
