const menu = document.querySelector('#menu')
const nav = document.querySelector('#nav')
const small = matchMedia('(max-width: 1000px)')

function closeNav() {
  menu.setAttribute('aria-expanded', 'false')
}

function adapt() {
  closeNav()
  menu.hidden = !small.matches
  nav.toggleAttribute('data-active', small.matches)
}

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'))
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.focus()
    closeNav()
  }
})
function dismiss(event) {
  if (!menu.contains(event.target) && !nav.contains(event.target)) closeNav()
}
document.addEventListener('click', dismiss)
document.addEventListener('focusin', dismiss)
small.addEventListener('change', adapt)
adapt()
