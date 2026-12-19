const toggle = document.querySelector('.toggle')
const nav = document.getElementById('navigation')
const compact = matchMedia('(max-width: 67rem)')

function setMenu(open) {
  toggle.hidden = !compact.matches
  nav.hidden = compact.matches && !open
  toggle.setAttribute('aria-expanded', String(compact.matches && open))
}

toggle.addEventListener('click', () => {
  setMenu(nav.hidden)
  if (!nav.hidden) nav.querySelector('a').focus()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false)
})
compact.addEventListener('change', () => setMenu(false))
setMenu(false)
