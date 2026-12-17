// Hide each event once its last day has passed in Denver, and the whole list when none are left.
(() => {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
  const rows = [...document.querySelectorAll('[data-until]')];
  rows.forEach((r) => { r.hidden = r.dataset.until < today; });
  const list = document.querySelector('.dates');
  if (list) list.hidden = rows.every((r) => r.hidden);

  // The phone menu closes on Escape and after a click outside it.
  const menu = document.querySelector('.menu');
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
})();
