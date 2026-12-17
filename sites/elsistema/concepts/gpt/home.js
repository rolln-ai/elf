const toggle = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const groups = nav.querySelectorAll('details');

function closeMenus(except) {
  for (const group of groups) {
    if (group !== except) group.open = false;
  }
  if (!except) toggle.setAttribute('aria-expanded', 'false');
}

toggle.addEventListener('click', () => {
  if (toggle.getAttribute('aria-expanded') === 'true') closeMenus();
  else toggle.setAttribute('aria-expanded', 'true');
});

document.addEventListener('click', event => {
  if (toggle.contains(event.target)) return;
  closeMenus(event.target.closest('nav summary')?.parentElement);
});

document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== toggle) closeMenus();
  else if (nav.contains(event.target)) closeMenus(event.target.closest('details') || nav);
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const open = nav.querySelector('details[open]');
  if (open) {
    open.open = false;
    open.querySelector('summary').focus();
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    closeMenus();
    toggle.focus();
  }
});
