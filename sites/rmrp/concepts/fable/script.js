// Past events leave the page on their own.
for (const el of document.querySelectorAll('[data-until]')) {
  if (Date.now() > Date.parse(el.dataset.until)) el.hidden = true;
}

// Phones: the dock (hotline and Donate) waits until the hotline band has scrolled away.
// Without JavaScript the dock is always there.
const dock = document.getElementById('dock');
const band = document.querySelector('.hotline');
if (dock && band && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => {
    dock.classList.toggle('is-away', e.isIntersecting);
  }).observe(band);
}

// Close the phone menu with Escape, and give focus back to its button.
const menu = document.querySelector('.menu');
if (menu) {
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
}
