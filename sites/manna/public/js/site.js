// Accessible menu disclosure and automatic date-based hiding for past events.
(() => {
  const btn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('site-drawer');
  if (btn && drawer) {
    const close = (restoreFocus) => {
      drawer.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) btn.focus();
    };
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (open) {
        close(false);
      } else {
        drawer.hidden = false;
        btn.setAttribute('aria-expanded', 'true');
        const firstLink = drawer.querySelector('a');
        if (firstLink) firstLink.focus();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) close(true);
    });
  }

  // Hide elements whose data-until date (YYYY-MM-DD, Mountain Time) has passed.
  const todayMT = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Denver',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  const dated = document.querySelectorAll('[data-until]');
  let hiddenCount = 0;
  dated.forEach((el) => {
    const until = el.getAttribute('data-until');
    if (until && until < todayMT) {
      el.hidden = true;
      hiddenCount++;
    }
  });
  const emptyNote = document.querySelector('[data-events-empty]');
  if (emptyNote && hiddenCount > 0 && document.querySelectorAll('.event:not([hidden])').length === 0) {
    emptyNote.hidden = false;
  }
})();
