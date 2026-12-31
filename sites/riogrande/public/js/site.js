// Two small helpers. Every page reads and works without this file.
// 1. Menu opens and closes the header links below 1200 px. Escape, a click outside, or a link closes it.
// 2. On phones, the Donate and Call bar shows while "Your part of the work" is off the screen.
// The one scroll motion (the healing bank on the home page) is CSS only.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const top = document.querySelector('.top');
  const button = document.querySelector('.top__menu');
  const nav = document.querySelector('.top__nav');
  const setOpen = (open) => {
    top.classList.toggle('top--open', open);
    button.ariaExpanded = String(open);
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
  if (!order || !('IntersectionObserver' in window)) {
    bar.classList.add('is-on');
    return;
  }
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('is-on', !entry.isIntersecting);
  }).observe(order);
});
