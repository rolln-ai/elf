const menu = document.querySelector('.menu');
const header = document.querySelector('.site-header');
const setMenu = open => menu.setAttribute('aria-expanded', String(open));

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});

// Keep a program and its photo in view in the wide directory.
const programs = document.querySelectorAll('.directory details');
for (const program of programs) {
  program.querySelector('summary').addEventListener('click', event => {
    if (program.open && matchMedia('(min-width: 62rem)').matches) event.preventDefault();
  });
}
document.documentElement.classList.add('js');
