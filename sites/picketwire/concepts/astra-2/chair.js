// The Same Chair. The address picks the view, so Back, Forward, and shared links all work.
(() => {
  const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const list = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1]
  document.documentElement.classList.add('js')
  $$('[data-until]').forEach(e => { if (Date.now() > Date.parse(e.dataset.until)) e.remove() })

  /* ---- People ---- */
  const LOOK = {1: 'a pink shirt', 3: 'curls and glasses', 4: 'a green shirt and a beard', 6: 'a red blouse', 7: 'round glasses and a floral dress', 8: 'long, dark hair', 9: 'a wide-brimmed hat', 12: 'a gray beard', 14: 'clasped hands'}
  const queue = [7, 12, 8, 3, 14, 4, 6], cache = {}
  const chairs = $$('.chair'), seated = [9, 1]
  const get = id => cache[id] ||= new Promise((ok, no) => { const i = new Image(); i.src = `assets/${id}.webp`; i.decode().then(() => ok(i), no) })
  const name = side => chairs[side].setAttribute('aria-label', `A person with ${LOOK[seated[side]]} in the leather chair. Press to see who’s next.`)
  let turn = 0, busy = false
  async function next(side) {
    if (busy) return; busy = true
    const id = queue[0]
    try {
      const img = await get(id); queue.shift()
      // With one chair showing, whoever leaves waits in the hidden one, so everybody gets a turn.
      if (alone()) { queue.push(seated[1]); seated[1] = seated[0]; chairs[1].querySelector('img').src = `assets/${seated[1]}.webp`; name(1) }
      else queue.push(seated[side])
      seated[side] = id; chairs[side].querySelector('img').src = img.src; name(side)
      get(queue[0]).catch(() => {}); get(queue[1]).catch(() => {})
    } catch { /* keep whoever is there */ }
    busy = false
  }
  chairs.forEach((c, i) => { c.onclick = () => next(i); name(i); c.querySelector('img').alt = '' })
  const alone = () => getComputedStyle(chairs[1]).display === 'none'
  $('#swap').onclick = () => { next(alone() ? 0 : turn++ % 2 ? 0 : 1) }
  $('#swap').hidden = false
  setTimeout(() => queue.slice(0, 2).forEach(i => get(i).catch(() => {})), 600)

  /* ---- Views ---- */
  const views = $$('.view'), links = $$('.bar a'), dlg = $('#stage')
  let first = true, inside = false, back = null
  function show(id) {
    const v = views.find(x => x.id === id) || views[0]
    if (document.body.dataset.view === v.id) return
    document.body.dataset.view = v.id
    views.forEach(x => x.classList.toggle('on', x === v))
    links.forEach(a => a.hash === '#' + v.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))
    if (!first) { scrollTo(0, 0); const h = v.querySelector('.title'); h?.focus({preventScroll: true}); next(0) }
  }
  function route() {
    const m = location.hash.match(/^#show\/(.+)/), s = m && SHOWS.find(x => x.id === m[1])
    if (s) { if (!document.body.dataset.view) show('shows'); open(s) }
    else { if (dlg.open) { dlg.close(); inside = false; back?.focus({preventScroll: true}); back = null } show(location.hash.slice(1) || 'home') }
    first = false
  }
  addEventListener('hashchange', e => { if (/#show\//.test(e.newURL) && !/#show\//.test(e.oldURL)) inside = true; route() })

  /* ---- The stage ---- */
  const pics = SHOWS.filter(s => s.photos).reverse()
  let run = [], at = 0, now = ''
  function draw() {
    const {s, p} = run[at], i = $('#s-img')
    dlg.classList.toggle('nopic', !p)
    if (p) { i.src = p.src + '.webp'; i.alt = p.alt } else i.removeAttribute('src')
    $('#s-title').textContent = s.title
    $('#s-when').textContent = s.when + (s.photos?.length > 1 ? `, photo ${s.photos.indexOf(p) + 1} of ${s.photos.length}` : '')
    $('#s-fact').textContent = s.fact || 'Picketwire’s site names this show but says little more about it.'
    $('#s-link').href = s.url
    if (now !== s.id) { now = s.id; if (location.hash !== '#show/' + s.id) history.replaceState(null, '', '#show/' + s.id) }
  }
  function open(s) {
    // Photo shows page through every photo. The rest page through the full list.
    run = s.photos ? pics.flatMap(s => s.photos.map(p => ({s, p}))) : [...SHOWS].reverse().filter(s => !s.photos).map(s => ({s}))
    at = run.findIndex(r => r.s === s); now = s.id; back ||= document.activeElement
    draw(); if (!dlg.open) dlg.showModal(); $('#s-title').focus({preventScroll: true})
  }
  const step = d => { at = (at + d + run.length) % run.length; draw() }
  const leave = () => { if (inside) history.back(); else location.hash = 'shows' }
  $('#s-prev').onclick = () => step(-1); $('#s-next').onclick = () => step(1); $('#s-close').onclick = leave
  dlg.addEventListener('cancel', e => { e.preventDefault(); leave() })
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) })
  pics.forEach(s => { const b = document.createElement('button'), i = new Image(480, 320), t = document.createElement('span'); b.type = 'button'; i.src = s.photos[0].src + '-s.webp'; i.alt = ''; i.loading = 'lazy'; t.textContent = s.title; b.append(i, t); b.onclick = () => { location.hash = 'show/' + s.id }; $('#stills').append(b) })

  /* ---- Past shows ---- */
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'.,:!&]/g, '')
  let all = false
  function find() {
    const w = plain($('#q').value.trim())
    const hit = [...SHOWS].reverse().filter(s => !w || plain(s.title + ' ' + s.when).includes(w)), some = w || all ? hit : hit.slice(0, 5)
    $('#count').textContent = !hit.length ? 'Nothing by that name in Picketwire’s pages. Try another word.' : w ? hit.length + (hit.length === 1 ? ' show' : ' shows') : all ? 'All 80 we could find, newest first' : 'The five most recent'
    $('#list').replaceChildren(...some.map(s => { const li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('b'), y = document.createElement('span'); b.type = 'button'; t.textContent = s.title; y.textContent = (s.when.match(/\d{4}/g) || ['']).pop(); if (s.era === 'unknown') y.textContent = ''; b.append(t, y); b.onclick = () => { location.hash = 'show/' + s.id }; li.append(b); return li }))
    $('#all').hidden = !!w || all
  }
  $('#q').oninput = find; $('#all').onclick = () => { all = true; find(); $('#list button').focus({preventScroll: true}) }; find()

  /* ---- Jobs and levels ---- */
  const picks = new Set()
  JOBS.forEach(j => { const b = document.createElement('button'); b.type = 'button'; b.textContent = j; b.setAttribute('aria-pressed', false); b.onclick = () => { picks.has(j) ? picks.delete(j) : picks.add(j); b.setAttribute('aria-pressed', picks.has(j)); said() }; $('#jobs').append(b) })
  function said() {
    const a = JOBS.filter(j => picks.has(j)), l = list(a)
    $('#picked').textContent = a.length ? `Your email will say you’d like to join the ${l}.` : 'Pick as many as you like, or just call.'
    $('#mail').href = 'mailto:info@picketwireplayers.org' + (a.length ? '?subject=' + encodeURIComponent('I’d like to help at Picketwire') + '&body=' + encodeURIComponent(`Hello,\n\nI’d like to join the ${l}. How do I start?\n\nMy name:\nMy phone:\n`) : '')
  }
  $$('#levels button').forEach(b => b.onclick = () => {
    $$('#levels button').forEach(x => x.setAttribute('aria-pressed', x === b))
    const n = b.querySelector('b').textContent, r = b.querySelector('span').textContent
    $('#amount').textContent = `A ${n} Patron gives ${r} a year.`
  })
  route()
})()
