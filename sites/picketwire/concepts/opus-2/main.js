/* Every show: fills the wall with titles you can press, filters it, and opens one show at a time. */
(() => {
  const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, wall = $('#wall'), dlg = $('#show'), q = $('#q');
  const LIGHT = { 'les-miserables': '#19C8D8', 'a-christmas-story': '#B08CFF', 'matilda-the-musical': '#FFC233', 'the-wisdom-of-eve': '#DAD6EA', footloose: '#6F9BFF', 'lost-in-the-bermuda-triangle': '#4CC3FF' };
  const list = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1];
  $$('[data-until]').forEach(e => { if (Date.now() > Date.parse(e.dataset.until)) e.remove(); });

  /* ---------- The wall ---------- */
  let era = 'all', shown = SHOWS;
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'.,:!&]/g, '');
  const items = SHOWS.map((s, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    li.className = 'v' + '523164'[i % 6]; b.type = 'button'; b.className = 't'; b.dataset.id = s.id;
    if (s.photos) { const im = new Image(480, 320); im.src = s.photos[0].src + '-s.webp'; im.alt = ''; b.append(im); }
    b.append(s.title);
    if (s.photos) { b.setAttribute('aria-label', s.title + ', with photos'); }
    b.onclick = () => { location.hash = 'show/' + s.id; };
    li.append(b); return li;
  });
  // Rows are packed in order, newest first, then scaled so each one touches both edges.
  function lay() {
    const W = root.clientWidth, on = shown.map(s => items[SHOWS.indexOf(s)]).reverse();
    wall.textContent = '';
    if (!on.length) { const li = document.createElement('li'); li.className = 'plain'; li.textContent = 'No show by that name in Picketwire’s pages. Try another word.'; wall.append(li); return; }
    const bench = document.createElement('ul'); bench.className = 'row'; bench.style.cssText = 'position:absolute;visibility:hidden;width:max-content;font-size:100px;left:0;top:0'; bench.append(...on); document.body.append(bench);
    const em = on.map(li => li.getBoundingClientRect().width / 100); bench.remove();
    const total = em.reduce((a, b) => a + b, 0), phone = W < 641;
    const area = W * Math.max(innerHeight - (phone ? 330 : 300), 300);
    const aim = Math.min(Math.max(Math.sqrt(area / (total * 1.28)), phone ? 25 : 27), W / (phone ? 7 : 11));
    let i = 0;
    while (i < on.length) {
      let sum = 0, j = i;
      // the newest rows are a little larger, the oldest a little smaller
      const want = aim * (on.length > 30 ? 1.3 - .5 * i / on.length : 1);
      while (j < on.length && (j === i || ((sum + em[j] / 2) * want < W && W / (sum + em[j]) >= 22))) sum += em[j++];
      const row = document.createElement('li'), ul = document.createElement('ul'); ul.className = 'row'; ul.append(...on.slice(i, j));
      const size = Math.min(W / sum * .995, want * 1.5); ul.style.fontSize = size.toFixed(2) + 'px';
      if (size < 22) { ul.classList.add('wrap'); ul.style.fontSize = '26px'; }
      row.append(ul); wall.append(row); i = j;
    }
  }
  function sift() {
    const w = plain(q.value.trim());
    shown = SHOWS.filter(s => w ? plain(s.title).includes(w) : era === 'all' || (era === 'photos' ? s.photos : s.era === era));
    $$('[data-era]').forEach(b => b.setAttribute('aria-pressed', !w && b.dataset.era === era));
    $('#count').textContent = shown.length + (shown.length === 1 ? ' show' : ' shows') + (shown.length > 1 ? ', newest first' : '');
    lay();
  }
  $$('[data-era]').forEach(b => b.onclick = () => { era = b.dataset.era; q.value = ''; sift(); });
  q.oninput = sift;
  $('#find').onsubmit = e => { e.preventDefault(); if (shown.length === 1) location.hash = 'show/' + shown[0].id; q.blur(); };

  /* ---------- One show. The address changes too, so Back works and a show can be shared. ---------- */
  let from = null, opened = false, cur = null;
  const paint = c => { root.style.setProperty('--page', c); $('meta[name=theme-color]').content = c; };
  function picture(s, k) {
    const p = s.photos[k], im = $('#s-img'); im.src = p.src + '.webp'; im.alt = p.alt;
    $$('#s-thumbs button').forEach((b, i) => b.setAttribute('aria-pressed', i === k));
  }
  function open(s) {
    if (!cur) from = document.activeElement; cur = s;
    $('#s-when').textContent = s.when; $('#s-title').textContent = s.title;
    $('#s-fact').textContent = s.fact || 'Picketwire’s site names this show but says little more about it.';
    $('#s-link').href = s.url;
    dlg.classList.toggle('nopic', !s.photos); const th = $('#s-thumbs'); th.textContent = '';
    if (s.photos) {
      if (s.photos.length > 1) s.photos.forEach((p, i) => { const b = document.createElement('button'), im = new Image(96, 64); b.type = 'button'; im.src = p.src + '-s.webp'; im.alt = 'Photo ' + (i + 1); b.append(im); b.onclick = () => picture(s, i); th.append(b); });
      picture(s, 0);
    } else $('#s-img').removeAttribute('src');
    // Earlier and Later step through whatever is on the wall now
    const set = shown.includes(s) ? shown : SHOWS, i = set.indexOf(s);
    [['#s-prev', set[i - 1]], ['#s-next', set[i + 1]]].forEach(([id, n]) => { const b = $(id); b.disabled = !n; b.lastElementChild.textContent = n ? n.title : ''; b.onclick = () => { location.replace('#show/' + n.id); }; });
    if (LIGHT[s.id]) paint(LIGHT[s.id]);
    if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('.info').scrollTop = 0; $('#s-title').focus({ preventScroll: true });
  }
  function shut() {
    if (dlg.open) dlg.close(); const s = cur; cur = null;
    const b = s && $(`.t[data-id="${s.id}"]`); (b || from || document.body).focus?.({ preventScroll: true });
    if (b) { const r = b.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 70) b.scrollIntoView({ block: 'center', behavior: 'instant' }); }
  }
  const leave = () => { if (opened) history.back(); else { history.replaceState(null, '', '#shows'); route(); } };
  function route() {
    const m = location.hash.match(/^#show\/(.+)/), s = m && SHOWS.find(x => x.id === m[1]);
    if (s) open(s); else if (cur) { shut(); opened = false; }
  }
  addEventListener('hashchange', e => { if (!/#show\//.test(e.oldURL) && /#show\//.test(e.newURL)) opened = true; route(); });
  $('#s-close').onclick = leave;
  dlg.addEventListener('cancel', e => { e.preventDefault(); leave(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') $('#s-prev').click(); if (e.key === 'ArrowRight') $('#s-next').click(); });

  /* ---------- Tickets, jobs, and levels ---------- */
  let n = 2; $('#seats').hidden = false;
  const seats = () => { $('#n').textContent = n + (n === 1 ? ' ticket' : ' tickets'); $('#sum').textContent = '$' + n * 18; $('[data-d="-1"]').disabled = n === 1; $('[data-d="1"]').disabled = n === 20; };
  $$('[data-d]').forEach(b => b.onclick = () => { n = Math.min(20, Math.max(1, n + +b.dataset.d)); seats(); }); seats();

  const picks = new Set();
  JOBS.forEach(j => { const b = document.createElement('button'); b.type = 'button'; b.textContent = j; b.setAttribute('aria-pressed', false); b.onclick = () => { picks.has(j) ? picks.delete(j) : picks.add(j); b.setAttribute('aria-pressed', picks.has(j)); said(); }; $('#jobs').append(b); });
  function said() {
    const a = JOBS.filter(j => picks.has(j)), l = list(a);
    $('#picked').textContent = a.length ? 'Your email will say you’d like to join the ' + l + '.' : 'Pick as many as you like, or just call.';
    $('#mail').href = 'mailto:info@picketwireplayers.org' + (a.length ? '?subject=' + encodeURIComponent('I’d like to help at Picketwire') + '&body=' + encodeURIComponent('Hello,\n\nI’d like to join the ' + l + '. How do I start?\n\nMy name:\nMy phone:\n') : '');
  }
  $$('#levels button').forEach(b => b.onclick = () => { $$('#levels button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#amount').innerHTML = `<b>${b.textContent}</b> is ${b.dataset.r} a year.`; });

  /* ---------- The menu shows where you are ---------- */
  const links = $$('.bar a'), parts = links.map(a => $(a.hash));
  const mark = () => { const end = innerHeight + scrollY >= root.scrollHeight - 4; let k = 0; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .4) k = i; }); if (end) k = parts.length - 1; links.forEach((a, i) => i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', mark, { passive: true });
  let w = 0; addEventListener('resize', () => { if (root.clientWidth !== w) { w = root.clientWidth; lay(); } mark(); });
  $('#find').hidden = false; w = root.clientWidth;
  // The wall is measured, so measure again if the typeface lands late or a row still doesn't fit.
  const settle = (n = 0) => setTimeout(() => { if (n > 15) return; if (wall.scrollWidth > root.clientWidth + 1) lay(); settle(n + 1); }, 120);
  document.fonts.load('900 40px Archivo').finally(() => { sift(); mark(); route(); settle(); });
  document.fonts.ready.then(() => { if (wall.querySelector('.row')) lay(); });
  document.fonts.addEventListener?.('loadingdone', () => lay());
})();
