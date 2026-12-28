// Left, right, solo, and passage. The solo sequence groups similar chair
// heights on each side of the stage cut. Each paired cut changes just one face.
const frames = [
  [9, 1, 9, 0], [7, 1, 7, 0], [7, 12, 8, 1], [8, 12, 14, 1],
  [8, 3, 6, 2], null, [14, 3, 4, 3], [14, 4, 12, 3],
  [6, 4, 3, 4], [6, 1, 1, 5],
]
const descriptions = {
  1: 'a pink shirt', 3: 'curls and glasses', 4: 'a green shirt and a beard',
  6: 'a red blouse', 7: 'round glasses and a floral dress', 8: 'long, dark hair',
  9: 'a wide-brimmed hat', 12: 'a gray beard', 14: 'clasped hands',
}
const room = document.querySelector('.room')
const stage = document.querySelector('.stage')
const chairs = document.querySelectorAll('.chair')
const notes = document.querySelectorAll('.passages p')
const step = document.querySelector('.step')
const single = matchMedia('(max-aspect-ratio: 9/10)')
const linear = matchMedia('(prefers-reduced-motion: reduce), (max-height: 590px), (max-width: 349px), (min-aspect-ratio: 5/2), (min-width: 2601px), (min-height: 1751px)')
const pictures = new Map()
const marks = frames.map(() => document.createElement('i'))
document.querySelector('.marks').append(...marks)
function prepare(id) {
  if (!pictures.has(id)) {
    const img = new Image()
    img.alt = 'In the same leather chair, a sitter with ' + descriptions[id] + '.'
    img.src = 'assets/' + id + '.webp'
    pictures.set(id, img.decode().then(() => img))
  }
  return pictures.get(id)
}
function members(frame) {
  return single.matches ? [frame[2]] : frame.slice(0, 2)
}
let previous = -1
let request = 0
async function turn(index) {
  const version = ++request
  const frame = frames[index]
  try {
    let ready
    if (frame) ready = await Promise.all(members(frame).map(prepare))
    else await stage.querySelector('img').decode()
    if (version !== request) return
    if (frame) {
      ready.forEach((img, i) => {
        if (chairs[i].firstElementChild !== img) chairs[i].replaceChildren(img)
      })
      notes.forEach((note, i) => note.hidden = i !== frame[3])
    }
    room.classList.toggle('performance', !frame)
    step.querySelector('span').textContent = index === frames.length - 1 ? 'Start again' : 'Scroll'
    marks.forEach((mark, i) => mark.classList.toggle('on',i === index))
    room.classList.toggle('last', index === frames.length - 1)
    // Decode both ways so reversing a gesture is as immediate as going forward.
    for (const next of [index + 1, index + 2, index - 1]) {
      if (frames[next]) members(frames[next]).forEach(id => prepare(id).catch(() => {}))
    }
  } catch {
    // Keep the previous image and expose all the text if a file is unavailable.
    if (version === request) {
      document.body.classList.remove('flip')
      room.classList.remove('performance')
      step.hidden = true
      notes.forEach(note => note.hidden = false)
    }
  }
}
const scrollRange = () => document.documentElement.scrollHeight - innerHeight
function update() {
  if (!document.body.classList.contains('flip')) return
  const index = Math.min(frames.length - 1, Math.max(0, Math.round(scrollY / scrollRange() * (frames.length - 1))))
  if (index !== previous) {
    previous = index
    turn(index)
  }
}
function setMode() {
  request++
  previous = -1
  document.body.classList.toggle('flip', !linear.matches)
  step.hidden = linear.matches
  room.classList.remove('performance')
  notes.forEach((note, i) => note.hidden = !linear.matches && i !== 0)
  update()
}

step.addEventListener('click', () => {
  const next = (previous + 1) % frames.length
  scrollTo(0, scrollRange() * next / (frames.length - 1))
})
addEventListener('scroll', update, {passive: true})
addEventListener('resize', () => { previous = -1; update() })
linear.addEventListener('change', setMode)
setMode()
