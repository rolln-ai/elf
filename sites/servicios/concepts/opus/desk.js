// The page works without this file. It does two small jobs.

// 1. Mark the need whose answer is being read, for screen readers, for reduced
//    motion, and for browsers without scroll timelines (see styles.css).
const links = new Map(
  [...document.querySelectorAll('.needs a')].map((a) => [a.hash.slice(1), a]),
);
const band = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      const link = links.get(e.target.id);
      if (e.isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-28% 0px -71% 0px' },
);
for (const id of links.keys()) band.observe(document.getElementById(id));

// 2. Quick exit replaces this page, so Back does not return to it.
for (const a of document.querySelectorAll('[data-exit]')) {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    location.replace(a.href);
  });
}
