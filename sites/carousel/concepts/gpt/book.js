const denver = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit'
})

function showHours() {
  const parts = Object.fromEntries(denver.formatToParts().map(p => [p.type, p.value]))
  const day = [parts.year, parts.month, parts.day].join('-')
  const weekday = new Date(day).getUTCDay()
  const winter = day >= '2026-12-28' && day <= '2027-01-03'
  const opens = winter ? (day < '2027-01-01' ? 11 : 10) : [10, 11, null, null, 11, 10, 10][weekday]
  document.querySelector('#winter').hidden = day > '2027-01-03'
  for (const label of document.querySelectorAll('[data-today]')) {
    label.textContent = opens ? 'Open today' : 'Closed today'
    if (opens) {
      const hours = document.createElement('strong')
      hours.textContent = opens + 'am to 5pm'
      label.append(' ', hours)
    }
  }
}
showHours()
setInterval(showHours, 60000)

const dialog = document.querySelector('dialog')
const animals = Array.from(document.querySelectorAll('.gallery a'))
let current
function display(index) {
  current = (index + animals.length) % animals.length
  const link = animals[current]
  const image = dialog.querySelector('img')
  image.src = link.href
  image.alt = link.querySelector('img').alt
  dialog.querySelector('h3').textContent = link.textContent
  dialog.querySelector('q').textContent = link.nextElementSibling.textContent
}
animals.forEach((link, index) => {
  link.setAttribute('aria-haspopup', 'dialog')
  link.setAttribute('aria-label', link.textContent)
  link.addEventListener('click', event => {
    event.preventDefault()
    display(index)
    dialog.showModal()
  })
})
dialog.querySelector('.prev').addEventListener('click', () => display(current - 1))
dialog.querySelector('.next').addEventListener('click', () => display(current + 1))
dialog.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') display(current + 1)
  if (event.key === 'ArrowLeft') display(current - 1)
})

document.documentElement.classList.add('enhanced')
// One readable text layer stays in place while its decorative copy recedes.
for (const line of document.querySelectorAll('h1 span')) {
  const grain = document.createElement('i')
  grain.setAttribute('aria-hidden', 'true')
  grain.textContent = line.textContent
  line.append(grain)
}
