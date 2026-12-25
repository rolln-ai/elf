const menu = document.querySelector('details')
const trigger = menu.querySelector('summary')

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false
    trigger.focus()
  }
})
for (const type of ['click', 'focusin']) {
  document.addEventListener(type, event => {
    if (!menu.contains(event.target)) menu.open = false
  })
}
