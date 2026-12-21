const menu = document.querySelector('.menu');
const header = document.querySelector('.site-header');
const navigation = document.querySelector('#navigation');
const setMenu = open => menu.setAttribute('aria-expanded', String(open));

menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(opening);
  if (opening) navigation.querySelector('a').focus({ preventScroll: true });
});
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
document.documentElement.classList.add('js');

// A single wide photo slot becomes independent, in-flow photos on phones.
const wide = matchMedia('(min-width: 62rem)');
function setDirectory() {
  for (const item of document.querySelectorAll('.directory details')) {
    if (wide.matches) item.name = 'program';
    else item.removeAttribute('name');
  }
}
wide.addEventListener('change', setDirectory);
setDirectory();
