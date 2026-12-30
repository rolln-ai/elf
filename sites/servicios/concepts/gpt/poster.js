document.documentElement.classList.add('print-ready');

const menu = document.querySelector('details');
document.addEventListener('click', event => {
  if (!event.target.closest('summary')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});

// Keep hash targets and keyboard focus below the header when text is enlarged.
const header = document.querySelector('header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--measured-head', header.offsetHeight + 'px');
}).observe(header);
