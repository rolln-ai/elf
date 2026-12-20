const toggle = document.querySelector('#toggle');
const links = document.querySelector('#links');
const mast = toggle.closest('header');
const small = matchMedia('(max-width: 58rem)');

function setMenu(open) {
  toggle.hidden = !small.matches;
  toggle.setAttribute('aria-expanded', String(open));
  links.hidden = small.matches && !open;
}

toggle.addEventListener('click', () => {
  setMenu(links.hidden);
  if (!links.hidden) links.querySelector('a').focus();
});
mast.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && small.matches && !links.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!mast.contains(event.target)) setMenu(false);
});
small.addEventListener('change', () => setMenu(false));
setMenu(false);
