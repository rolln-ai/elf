// LYG site script: the menu, the dated Colorado Gives note, and the "Pick a farm job" picker.
// Everything works without it: the menu link jumps to the footer site map, and each job is a
// plain link to its own panel on the home page.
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

  // Pick a farm job.
  const picker = document.querySelector('[data-picker]');
  if (!picker) return;
  const group = picker.querySelector('[data-chips]');
  const chips = [...group.querySelectorAll('[data-job]')];
  const word = picker.querySelector('[data-job-word]');
  const tag = picker.querySelector('.tag');
  const panels = [...document.querySelectorAll('[data-panel]')];
  const tiles = [...document.querySelectorAll('[data-tile]')];
  const names = Object.fromEntries(chips.map((c) => [c.dataset.job, c.dataset.name]));

  group.setAttribute('role', 'radiogroup');
  chips.forEach((c) => { c.setAttribute('role', 'radio'); c.removeAttribute('data-on'); });
  panels.forEach((p) => p.setAttribute('tabindex', '-1'));

  function select(job, { animate = true } = {}) {
    if (!names[job]) return;
    chips.forEach((c) => {
      const on = c.dataset.job === job;
      c.setAttribute('aria-checked', String(on));
      c.tabIndex = on ? 0 : -1;
    });
    tiles.forEach((t) => {
      const on = t.dataset.tile === job;
      t.closest('.card')?.classList.toggle('on', on);
      if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    panels.forEach((p) => { p.hidden = p.dataset.panel !== job; });
    if (word.textContent !== names[job]) {
      word.textContent = names[job];
      if (animate && !reduce.matches) {
        word.classList.remove('writing'); tag.classList.remove('wobble');
        void word.offsetWidth;
        word.classList.add('writing'); tag.classList.add('wobble');
      }
    }
  }

  chips.forEach((c, i) => {
    c.addEventListener('click', (e) => { e.preventDefault(); select(c.dataset.job); });
    c.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); select(c.dataset.job); return; }
      if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const n = e.key === 'Home' ? chips[0] : chips[chips.length - 1];
        select(n.dataset.job); n.focus(); return;
      }
      if (!step) return;
      e.preventDefault();
      const n = chips[(i + step + chips.length) % chips.length];
      select(n.dataset.job);
      n.focus();
    });
  });
  // A tile picks its job and then follows its link down to the panel.
  tiles.forEach((t) => t.addEventListener('click', () => select(t.dataset.tile, { animate: false })));

  const fromHash = location.hash.replace('#job-', '');
  select(names[fromHash] ? fromHash : chips[0].dataset.job, { animate: false });
})();
