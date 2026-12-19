const trigger = document.querySelector('button[aria-controls]')
const navigation = document.getElementById(trigger.getAttribute('aria-controls'))
const narrow = matchMedia('(max-width: 68rem)')

function setMenu(open) {
  trigger.hidden = !narrow.matches
  trigger.setAttribute('aria-expanded', String(open))
  navigation.hidden = narrow.matches && !open
}

setMenu(false)
narrow.addEventListener('change', () => setMenu(false))
trigger.addEventListener('click', () => setMenu(navigation.hidden))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !navigation.hidden) {
    setMenu(false)
    trigger.focus()
  }
})
document.addEventListener('click', event => {
  if (!trigger.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false)
})
