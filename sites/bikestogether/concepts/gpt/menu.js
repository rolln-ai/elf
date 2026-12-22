// Without JavaScript the header links remain in the normal reading order.
const button = document.querySelector('#menu')
const nav = document.querySelector('#navigation')
const smallScreen = matchMedia('(max-width: 60rem)')

function closeMenu() {
  button.hidden = !smallScreen.matches
  button.setAttribute('aria-expanded', 'false')
  nav.hidden = smallScreen.matches
}

closeMenu()
smallScreen.addEventListener('change', closeMenu)
button.addEventListener('click', () => {
  nav.hidden = !nav.hidden
  button.setAttribute('aria-expanded', String(!nav.hidden))
})
nav.addEventListener('click', closeMenu)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !nav.hidden && smallScreen.matches) {
    closeMenu()
    button.focus()
  }
})
