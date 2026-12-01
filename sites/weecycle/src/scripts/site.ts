// Small progressive enhancements. Every page works without this file.
// Mobile menu
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const nav = document.getElementById('site-nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      menuBtn.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      menuBtn.focus();
    }
  });
}

// Header border once the page scrolls
const onScroll = () => document.documentElement.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile action bar: hidden while the footer is on screen so it never covers
// links, and on home hidden until the two doors (same two destinations) have
// scrolled away, so the first screen is not four colour blocks.
const root = document.documentElement;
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

// Hide distribution events that have already ended (the site is static,
// so this keeps lists honest between rebuilds).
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

// Pause looping hero motion when the tab is hidden
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('paused', document.hidden);
});
