// The repair record: two small helpers. The page reads and works without this file.
// 1. The Menu button opens and closes the section links below 1200 px.
// 2. On phones, the Donate and Call bar shows once the work order has scrolled off the screen.
// The scroll motion itself is CSS only (see "heal" in styles.css).
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const top = document.querySelector('.top');
  const button = document.querySelector('.top__menu');
  const nav = document.querySelector('.top__nav');

  const setOpen = (open) => {
    top.classList.toggle('top--open', open);
    button.setAttribute('aria-expanded', String(open));
  };

  button.addEventListener('click', () => setOpen(!top.classList.contains('top--open')));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && top.classList.contains('top--open')) {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!top.contains(event.target)) setOpen(false);
  });

  const bar = document.querySelector('.bar');
  const order = document.querySelector('.order');
  if (!('IntersectionObserver' in window)) {
    bar.classList.add('is-on');
    return;
  }
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('is-on', !entry.isIntersecting);
  }).observe(order);
});
