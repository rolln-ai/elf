// LYG site script: the menu, the dated Colorado Gives note, and the job cards on the home page.
// Everything works without it: the menu link jumps to the footer site map, and each job card is a
// plain link to its own panel.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Colorado Gives Day: [data-until] goes once the date has passed, and [data-from]
  // (built hidden) takes its place.
  const now = Date.now();
  document.querySelectorAll('[data-until]').forEach((el) => {
    if (now >= Date.parse(el.dataset.until)) el.remove();
  });
  document.querySelectorAll('[data-from]').forEach((el) => {
    if (now >= Date.parse(el.dataset.from)) el.hidden = false; else el.remove();
  });

  // Menu: a disclosure button that opens the full site map under the header.
  const btn = document.getElementById('menu-btn');
  const panel = document.getElementById('menu-panel');
  if (btn && panel) {
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-expanded', 'false');
    btn.removeAttribute('href');
    btn.tabIndex = 0;
    const label = btn.querySelector('.label');
    const set = (open) => {
      panel.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close' : 'Menu';
    };
    const toggle = () => set(btn.getAttribute('aria-expanded') !== 'true');
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('open')) { set(false); btn.focus(); }
    });
  }

  // Every job leads somewhere: the six job cards pick which panel shows. Without
  // JavaScript every panel shows and each card is a plain link to its own panel.
  const panels = [...document.querySelectorAll('[data-panel]')];
  const tiles = [...document.querySelectorAll('[data-tile]')];
  if (!panels.length || !tiles.length) return;
  const jobs = panels.map((p) => p.dataset.panel);

  function select(job) {
    if (!jobs.includes(job)) return;
    tiles.forEach((t) => {
      const on = t.dataset.tile === job;
      t.closest('.card')?.classList.toggle('on', on);
      if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    panels.forEach((p) => { p.hidden = p.dataset.panel !== job; });
  }

  // A card opens its panel right under the row and moves focus there, scrolling
  // only as far as it takes to bring the panel into view.
  tiles.forEach((t) => t.addEventListener('click', (e) => {
    e.preventDefault();
    select(t.dataset.tile);
    const p = panels.find((x) => x.dataset.panel === t.dataset.tile);
    // Focusable only once a card opens it, so a deep link scrolls there without a focus ring.
    p.setAttribute('tabindex', '-1');
    p.focus({ preventScroll: true });
    p.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' });
  }));
  const fromHash = () => location.hash.replace('#job-', '');
  window.addEventListener('hashchange', () => select(fromHash()));
  select(jobs.includes(fromHash()) ? fromHash() : jobs[0]);
})();
