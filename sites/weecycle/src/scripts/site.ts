// Small progressive enhancements. Every page works without this file.
// Each function is guarded and does nothing if its markup is missing.
// Motion respects prefers-reduced-motion (art-direction-modernization §7).
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector<HTMLElement>('.site-header');

// ---------- phone menu sheet (M12) ----------
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const nav = document.getElementById('site-nav');
const isOpen = () => menuBtn?.getAttribute('aria-expanded') === 'true';
function setMenu(open: boolean, returnFocus = false) {
  if (!menuBtn || !nav) return;
  if (open) {
    root.classList.remove('header-hidden');
    const bottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 72;
    nav.style.setProperty('--sheet-top', `${bottom}px`);
  }
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
  nav.classList.toggle('open', open);
  root.classList.toggle('menu-open', open);
  root.style.overflow = open ? 'hidden' : '';
  document.querySelectorAll<HTMLElement>('main, .site-footer, .action-bar').forEach((el) => {
    el.inert = open;
  });
  if (open) nav.querySelector<HTMLElement>('a')?.focus();
  else if (returnFocus) menuBtn.focus();
}
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => setMenu(!isOpen()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) setMenu(false, true);
  });
  matchMedia('(min-width: 921px)').addEventListener('change', (e) => {
    if (e.matches && isOpen()) setMenu(false);
  });
}

// ---------- header: scrolled state and auto-hide (M11) ----------
let lastY = scrollY;
let ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY;
  root.classList.toggle('scrolled', y > 8);
  const dy = y - lastY;
  if (Math.abs(dy) > 6) {
    const hide = dy > 0 && y > 480 && !reduce.matches && !isOpen() && !header?.contains(document.activeElement);
    root.classList.toggle('header-hidden', hide);
    lastY = y;
  }
}
root.classList.toggle('scrolled', scrollY > 8);
addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
header?.addEventListener('focusin', () => root.classList.remove('header-hidden'));
reduce.addEventListener('change', () => reduce.matches && root.classList.remove('header-hidden'));

// ---------- header over the home ink band ----------
const inkBands = document.querySelectorAll('.band-ink');
if (inkBands.length && 'IntersectionObserver' in window) {
  let io: IntersectionObserver | undefined;
  const watch = () => {
    io?.disconnect();
    // A thin strip at the header's bottom edge.
    io = new IntersectionObserver(
      (entries) => entries.forEach((e) => root.classList.toggle('header-on-ink', e.isIntersecting)),
      { rootMargin: `0px 0px -${Math.max(0, innerHeight - 80)}px 0px` },
    );
    inkBands.forEach((b) => io!.observe(b));
  };
  watch();
  addEventListener('resize', watch);
}

// ---------- mobile action bar ----------
// Hidden while the footer is on screen, and on home until the doors have
// scrolled away.
const footer = document.querySelector('.site-footer');
const barAfter = document.querySelector('[data-bar-after]');
if ('IntersectionObserver' in window) {
  if (footer) {
    new IntersectionObserver(([entry]) => {
      root.classList.toggle('ab-hidden', entry.isIntersecting);
    }).observe(footer);
  }
  if (barAfter) {
    new IntersectionObserver(([entry]) => {
      root.classList.toggle('ab-after', !entry.isIntersecting && entry.boundingClientRect.bottom < 0);
    }).observe(barAfter);
  }
} else {
  root.classList.add('ab-after');
}

// ---------- events: hide ended ones, cap lists, show empty states ----------
const now = Date.now();
document.querySelectorAll<HTMLElement>('[data-ends]').forEach((el) => {
  const ends = Date.parse(el.dataset.ends || '');
  if (!Number.isNaN(ends) && ends < now) el.hidden = true;
});
document.querySelectorAll<HTMLElement>('[data-event-list]').forEach((list) => {
  const visible = list.querySelectorAll('[data-ends]:not([hidden])').length;
  const empty = list.parentElement?.querySelector<HTMLElement>('[data-empty]');
  if (empty) empty.hidden = visible > 0;
  const max = Number(list.dataset.max || 0);
  if (max) {
    let shown = 0;
    list.querySelectorAll<HTMLElement>('[data-ends]:not([hidden])').forEach((el) => {
      shown += 1;
      if (shown > max) el.hidden = true;
    });
  }
});

// ---------- impact count-up (M10), once, from real figures ----------
function countUp() {
  const figs = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  if (!figs.length || reduce.matches || !('IntersectionObserver' in window)) return;
  const fmt = new Intl.NumberFormat('en-US');
  const items = figs
    .map((el) => ({ el, span: el.querySelector<HTMLElement>('.count'), to: Number(el.dataset.count) }))
    .filter((f) => f.span && Number.isFinite(f.to));
  const visibleNow = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  };
  const pending = items.filter((f) => !visibleNow(f.el));
  if (!pending.length) return;
  const finish = () => pending.forEach((f) => (f.span!.textContent = fmt.format(f.to)));
  pending.forEach((f) => {
    const final = fmt.format(f.to);
    f.span!.style.display = 'inline-block';
    f.span!.style.minWidth = `${final.length}ch`;
    f.span!.textContent = '0';
  });
  document.addEventListener('visibilitychange', () => document.hidden && finish());
  let started = 0;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const f = pending.find((p) => p.el === e.target)!;
        const delay = 120 * started++;
        const t0 = performance.now() + delay;
        const step = (t: number) => {
          const k = Math.min(1, Math.max(0, (t - t0) / 1400));
          const eased = 1 - Math.pow(1 - k, 3);
          f.span!.textContent = k >= 1 ? fmt.format(f.to) : fmt.format(Math.round(f.to * eased));
          if (k < 1 && !document.hidden) requestAnimationFrame(step);
          else f.span!.textContent = fmt.format(f.to);
        };
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.4 },
  );
  pending.forEach((f) => io.observe(f.el));
}
countUp();

// ---------- journey step rail (M4) ----------
function journeyRail() {
  const rail = document.querySelector<HTMLElement>('.rail');
  // Each chapter's text block carries the anchor id (the chapter li is
  // display: contents in the desktop stage layout, so it has no box).
  const steps = [...document.querySelectorAll<HTMLElement>('.journey .text[id]')];
  if (!rail || !steps.length || !('IntersectionObserver' in window)) return;
  const links = new Map(steps.map((s) => [s, rail.querySelector<HTMLAnchorElement>(`a[href="#${s.id}"]`)]));
  const list = rail.querySelector<HTMLElement>('ol');
  // The one source of truth for the stage: the active chapter is
  // `is-active`, earlier ones `is-past` (their photos stay revealed under
  // it), and only the active chapter's caption shows.
  const chapterOf = (step: HTMLElement) => step.closest<HTMLElement>('.chapter');
  const setActive = (step: HTMLElement) => {
    const idx = steps.indexOf(step);
    steps.forEach((s, i) => {
      const c = chapterOf(s);
      c?.classList.toggle('is-active', i === idx);
      c?.classList.toggle('is-past', i < idx);
    });
    links.forEach((a, s) => {
      if (!a) return;
      if (s === step) a.setAttribute('aria-current', 'step');
      else a.removeAttribute('aria-current');
    });
    const a = links.get(step);
    // Keep the active item in view in the phone bar without moving the page.
    if (a && list && list.scrollWidth > list.clientWidth) {
      const left = a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2;
      list.scrollTo({ left, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
  };
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target as HTMLElement)),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  steps.forEach((s) => io.observe(s));
  setActive(steps[0]);
}
journeyRail();

// ---------- partner index: phones show the first names, then the rest ----------
function partnerIndex() {
  const box = document.querySelector<HTMLElement>('[data-partner-index]');
  const more = box?.querySelector<HTMLButtonElement>('[data-pi-more]');
  if (!box || !more) return;
  more.addEventListener('click', () => {
    box.classList.add('expanded');
    more.setAttribute('aria-expanded', 'true');
    box.querySelectorAll<HTMLAnchorElement>('.pi-list li a')[12]?.focus();
  });
}
partnerIndex();

// ---------- forms: "+" adds a Donated Items row (receipt form) ----------
function repeatRows() {
  document.querySelectorAll<HTMLFieldSetElement>('fieldset[data-repeat]').forEach((set) => {
    const add = set.querySelector<HTMLButtonElement>('[data-add-row]');
    const max = Number(set.dataset.repeat || 0);
    if (!add || !max) return;
    add.addEventListener('click', () => {
      const rows = set.querySelectorAll<HTMLElement>('.sf-repeat-row');
      if (rows.length >= max) return;
      const n = rows.length;
      const row = rows[n - 1].cloneNode(true) as HTMLElement;
      row.querySelectorAll<HTMLInputElement>('input, textarea, select').forEach((el) => {
        el.value = '';
        el.id = el.id.replace(/-\d+$/, `-${n}`);
        const lab = el.getAttribute('aria-label');
        if (lab) el.setAttribute('aria-label', lab.replace(/row \d+$/, `row ${n + 1}`));
      });
      row.querySelectorAll<HTMLLabelElement>('label[for]').forEach((l) => {
        l.htmlFor = l.htmlFor.replace(/-\d+$/, `-${n}`);
        l.classList.add('sr-only');
      });
      add.before(row);
      row.querySelector<HTMLElement>('input, textarea')?.focus();
      if (n + 1 >= max) add.disabled = true;
    });
  });
}
repeatRows();

// ---------- forms: say the person's first name once on the thank-you page ----------
// docs/science-led-design.md rule 7. The name stays in this tab's
// sessionStorage (never the URL) and is cleared once shown. Forms with
// sensitive fields (the tax credit form) don't set it.
const NAME_KEY = 'weecycle-form-name';
document.querySelectorAll<HTMLFormElement>('form[data-remember-name]').forEach((f) => {
  f.addEventListener('submit', () => {
    const v = (f.elements.namedItem('first_name') as HTMLInputElement | null)?.value.trim().slice(0, 40);
    try {
      if (v) sessionStorage.setItem(NAME_KEY, v);
      else sessionStorage.removeItem(NAME_KEY);
    } catch {
      /* storage unavailable: the page just says "Thank you" */
    }
  });
});
const thanksName = document.querySelector<HTMLElement>('[data-thanks-name]');
if (thanksName) {
  try {
    const v = sessionStorage.getItem(NAME_KEY);
    sessionStorage.removeItem(NAME_KEY);
    if (v) thanksName.textContent = `, ${v}`;
  } catch {
    /* ignore */
  }
}

// ---------- home hero: "wee ones" underline colour, fallback ----------
// Browsers with scroll-driven animations shift the colour in CSS
// (index.astro). Others get --wee-p from the scroll position here. Nothing
// runs under reduced motion: the line stays drawn and teal.
function weeAccent() {
  const wee = document.querySelector<HTMLElement>('.wee');
  if (!wee || reduce.matches || CSS.supports('animation-timeline: scroll()')) return;
  let queued = false;
  const set = () => {
    queued = false;
    const t = Math.min(1, Math.max(0, scrollY / 120));
    // Same steep middle as the CSS curve (smoothstep).
    wee.style.setProperty('--wee-p', String(t * t * (3 - 2 * t)));
  };
  addEventListener(
    'scroll',
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(set);
      }
    },
    { passive: true },
  );
  set();
}
weeAccent();
