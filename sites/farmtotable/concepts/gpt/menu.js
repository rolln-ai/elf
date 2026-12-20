const menu = document.querySelector('.menu');
const toggle = menu.querySelector('summary');

document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) menu.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    toggle.focus();
  }
});

document.addEventListener('focusin', (event) => {
  if (!menu.contains(event.target)) menu.open = false;
});
