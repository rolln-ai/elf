const menu = document.querySelector('.menu');

function closeMenu() {
  menu.open = false;
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    closeMenu();
    menu.querySelector('summary').focus();
  }
});

document.addEventListener('click', (event) => {
  if (!menu.contains(event.target) || event.target.closest('a')) closeMenu();
});

menu.addEventListener('focusout', (event) => {
  if (!menu.contains(event.relatedTarget)) closeMenu();
});

matchMedia('(min-width: 64rem)').addEventListener('change', closeMenu);
