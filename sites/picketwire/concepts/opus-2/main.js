/* Every show: sets the wall edge to edge, then lets boxed titles open onto the stage.
   Without this file the page is one long wrapped paragraph with working links. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, house = $('#house'), wall = $('#wall'), stage = $('#stage');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const LIGHT = { 'les-miserables': '#19C8D8', 'christmas-story': '#B08CFF', matilda: '#FFC233', 'wisdom-of-eve': '#DAD6EA', footloose: '#6F9BFF', 'bermuda-triangle': '#4CC3FF' };

  $$('[data-until]').forEach(e => { if (Date.now() > Date.parse(e.dataset.until)) e.remove(); });

  /* ---------- Setting the type ---------- */
  const bench = document.createElement('div');
  bench.setAttribute('aria-hidden', 'true');
  bench.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;font-size:100px;pointer-events:none;width:max-content';

  // Break a run into words that remember which title they belong to. Boxed titles stay whole.
  function unitsOf(run) {
    const out = [];
    run.childNodes.forEach((n, id) => {
      if (n.nodeType === 3) { (n.data.replace(/\s+/g, ' ').match(/[^ ]+ ?| /g) || []).forEach(w => out.push({ w })); return; }
      if (n.nodeType !== 1) return;
      if (n.matches('a') || $('.door', n)) { out.push({ node: n }); return; }
      n.textContent.match(/[^ ]+ ?/g).forEach(w => out.push({ w, id, shell: n }));
    });
    // punctuation right after a title must not start a row, so glue it to the word before
    return out.reduce((a, u) => {
      const p = a[a.length - 1];
      if (u.w === ' ' && p) { p.space = true; return a; }
      if (u.w && !u.shell && /^[,.]/.test(u.w) && p) p.tail = u.w; else a.push(u);
      return a;
    }, []);
  }
  function fill(row, units, trim) {
    row.textContent = '';
    let last = null, lastId = -1;
    for (const u of units) {
      if (u.node) { row.append(u.node); last = null; }
      else if (u.shell) {
        if (last && lastId === u.id) last.append(u.w);
        else { last = u.shell.cloneNode(false); last.append(u.w); row.append(last); lastId = u.id; }
      } else { row.append(u.w); last = null; }
      if (u.tail) { row.append(u.tail); last = null; }
      if (u.space) { row.append(' '); last = null; }
    }
    if (trim) { let n = row; while (n.lastChild) n = n.lastChild; if (n.nodeType === 3) { n.data = n.data.trimEnd(); if (!n.data) n.remove(); } }
  }
  const runs = new Map();
  function setRun(run, W, H, lo, hi, lh, boxLh, mean = 0) {
    if (!runs.has(run)) runs.set(run, unitsOf(run));
    const units = runs.get(run);
    run.textContent = ''; run.append(bench); bench.textContent = '';
    const probes = units.map(u => { const s = document.createElement('span'); s.style.whiteSpace = 'pre'; fill(s, [u]); bench.append(s); return s; });
    probes.forEach((s, i) => { units[i].em = s.getBoundingClientRect().width / 100; });
    // `mean` sets a run by its average size instead of a height to fill
    if (mean) H = units.reduce((t, u) => t + u.em, 0) * lh * mean * mean / W;
    const plan = (top, pow) => {
      const rows = []; let y = 0, i = 0;
      while (i < units.length) {
        const want = lo + (top - lo) * Math.pow(clamp(y / H, 0, 1), pow);
        let em = 0, j = i, box = false;
        while (j < units.length && (em + units[j].em / 2) * want < W || j === i) { em += units[j].em; box = box || !!units[j].node; j++; }
        const size = W / em; rows.push({ i, j, size, want, box });
        y += size * (box ? boxLh : lh); i = j;
      }
      return { rows, y, end: rows[rows.length - 1] };
    };
    const last = p => { const r = p.rows, e = r[r.length - 1]; return e.size / Math.max(e.want, r.length > 1 ? r[r.length - 2].size : e.want); };
    let best = null;
    for (const pow of [1.1, 1.25, 1.4, 1.6]) for (let t = lo * 1.05; t < hi; t += .25) {
      const p = plan(t, pow), worst = Math.max(...p.rows.map(r => Math.max(r.size / r.want, r.want / r.size)));
      const score = Math.max(0, Math.abs(p.y - H) - H * .012) * 6 + Math.max(0, p.y - H * 1.02) * 30 + (worst - 1) * 160 + (last(p) > 1.2 ? 400 : 0);
      if (!best || score < best.score) best = { ...p, score };
    }
    bench.remove(); run.textContent = '';
    for (const r of best.rows) {
      const row = document.createElement('span'); row.className = 'row';
      fill(row, units.slice(r.i, r.j), true); row.style.fontSize = '100px'; row.style.width = 'max-content';
      run.append(row, ' '); r.el = row;
    }
    best.rows.forEach(r => { r.w = r.el.getBoundingClientRect().width; });
    best.rows.forEach(r => { r.el.style.width = ''; r.el.style.fontSize = (r.size = 100 * W / r.w).toFixed(2) + 'px'; r.el.style.setProperty('--lh', r.box ? boxLh : lh); });
    return best.rows;
  }

  // Scale one line so it touches both edges. Notes keep their own readable size.
  function fit(line, W, max = 1e4) {
    const notes = $$('.note', line).reduce((s, n) => s + n.getBoundingClientRect().width, 0);
    line.style.width = 'max-content'; line.style.fontSize = '100px';
    const em = (line.getBoundingClientRect().width - notes) / 100;
    line.style.width = ''; line.style.fontSize = Math.min(max, (W - notes) / em - .02).toFixed(2) + 'px';
  }

  const ask = $('#ask'), P = {}; ['tba', 'see', 'give', 'join'].forEach(k => { P[k] = $('.' + k, ask); });
  let W = 0, VH = 0, pinned = false, step = 1;
  // Three settings of the same words. Each line is as big as the width allows, or as big as
  // `want`, with the note taking up whatever is left so the line still touches both edges.
  function setAsk(w) {
    ask.textContent = '';
    const s = w < 500 ? 18 : w < 900 ? 21 : clamp(w / 76, 18, 23);
    const note = (p, em) => { const n = $('.note', p); n.style.cssText = `font-size:${s}px;width:${Math.round(em * s)}px`; return n; };
    const line = (kids, want) => {
      const d = document.createElement('div'); d.className = 'line';
      kids.forEach((k, i) => { if (i) d.append(' '); k.classList.remove('line'); k.style.display = 'inline'; d.append(k); });
      ask.append(d); fit(d, w);
      const n = want && $('.note', d), now = parseFloat(d.style.fontSize);
      if (n && now > want) { const em = (w - n.offsetWidth) / now; n.style.width = Math.floor(w - em * want - 1) + 'px'; d.style.fontSize = want + 'px'; }
      return d;
    };
    const [tba, see, give, join] = ['tba', 'see', 'give', 'join'].map(k => P[k]);
    if (w >= 1150) {
      note(see, 11.6); note(join, 11.8); note(give, 6.2);
      line([tba, see]); line([join, give]);
    } else if (w >= 880) {
      note(see, 12.6); note(give, 6.4); note(join, 14);
      line([tba]); line([see, give]); line([join], 62);
    } else {
      const big = w < 500 ? 39 : 66;
      note(see, 8); note(give, 4.6); const n = note(join, 10);
      line([tba]); line([see], big);
      n.remove(); line([join]); join.append(' ', n);
      n.style.cssText = `display:block;font-size:${s}px;padding:.1em 0 .4em`;
      line([give], big);
    }
  }

  function layout() {
    W = root.clientWidth; VH = innerHeight; if (W < 200) return;
    root.style.setProperty('--vh', VH + 'px');
    const cs = getComputedStyle(wall), pad = parseFloat(cs.paddingLeft), w = W - pad * 2, wide = W >= 1000;
    const h1 = $('h1', wall); setH1(h1, w);
    setAsk(w);
    const free = VH - pad - h1.offsetHeight - ask.offsetHeight - (wide ? 6 : 4);
    const lo = W < 500 ? 15 : clamp(Math.sqrt(W * VH) / 57, 18, 32);
    const rows = setRun($('#titles'), w, Math.max(free, 120), lo, Math.max(W / 8, 40), .85, 1);
    // take up the last few pixels in the leading
    const used = $('#titles').offsetHeight, k = clamp(free / used, .93, 1.09);
    rows.forEach(r => r.el.style.setProperty('--lh', ((r.box ? 1 : .85) * k).toFixed(4)));

    $$('.needs > .line').forEach(l => fit(l, w));
    setRun($('#roles'), w, 0, Math.max(26, W / 34), W / 3, .88, 1, clamp(W / 19, 38, 90));
    $$('.say').forEach(p => setRun(p, w, 0, Math.max(19, W / 50), W / 5, 1, 1.06, clamp(W / (W < 1000 ? 25 : 29), 25, 60)));

    const tall = wall.offsetHeight;
    pinned = !calm.matches && tall <= VH * 1.03;
    step = VH * .62;
    wall.style.cssText = pinned ? 'position:sticky;top:0;height:' + VH + 'px' : '';
    house.style.height = pinned ? VH + step * shows.length + 'px' : '';
    tile(); tick();
  }
  function setH1(h, w) {
    h.style.whiteSpace = 'nowrap'; h.style.width = 'max-content';
    if (!h.dataset.t) h.dataset.t = h.textContent;
    const words = h.dataset.t.split(' '), n = w > 900 ? 1 : 2;
    h.textContent = '';
    const cut = n === 1 ? words.length : 6;
    [words.slice(0, cut), words.slice(cut)].filter(a => a.length).forEach(a => {
      const s = document.createElement('span'); s.style.cssText = 'display:block;width:max-content;font-size:100px'; s.textContent = a.join(' ');
      if (h.firstChild) h.append(' '); h.append(s); const px = s.getBoundingClientRect().width; s.style.fontSize = (100 * w / px).toFixed(2) + 'px';
    });
    h.style.width = '';
  }

  /* ---------- The stage ---------- */
  const shows = $$('.show', stage).map(el => ({ el, key: el.dataset.show, door: null, now: 0, loaded: false }));
  shows.forEach(s => { s.el.style.setProperty('--light', LIGHT[s.key]); s.door = $(`.door[data-show="${s.key}"]`); });
  stage.hidden = false;
  const byKey = k => shows.find(s => s.key === k);
  let peek = null, held = null, page = null, raf = 0;

  function load(s) {
    if (s.loaded) return; s.loaded = true;
    $$('source', s.el).forEach(x => { x.srcset = x.dataset.srcset; });
    const i = $('img', s.el); if (i.dataset.altNarrow && matchMedia('(max-width: 900px) and (max-aspect-ratio: 1/1)').matches) i.alt = i.dataset.altNarrow; i.src = i.dataset.src; tile();
  }
  // Two pictures need help to cover the viewport honestly. Footloose is a small file, so it
  // repeats like a chorus line and is never enlarged. On a tall phone the Matilda company is
  // stacked in two halves, so nobody is cropped out of it.
  function tile() {
    const put = (s, cols, rows, pos) => {
      const v = $('.view', s.el), old = $('.tiles', v), img = $('img', v);
      if (old) old.remove();
      img.style.cssText = cols ? 'position:absolute;width:1px;height:1px;opacity:0' : '';
      if (!cols) return;
      const g = document.createElement('div'); g.className = 'tiles'; g.setAttribute('aria-hidden', 'true');
      g.style.gridTemplate = `repeat(${rows},1fr)/repeat(${cols},1fr)`;
      for (let i = 0; i < cols * rows; i++) { const c = document.createElement('i'); c.style.backgroundImage = `url(${new URL(img.dataset.src, location.href)})`; c.style.backgroundPosition = pos(i); g.append(c); }
      v.append(g);
    };
    const f = byKey('footloose'), m = byKey('matilda');
    if (f.loaded) { const c = Math.max(1, Math.ceil(W / 1000)), r = Math.max(1, Math.round(VH / (W / c / 1.7))); put(f, c, r, () => '50% 0'); }
    if (m.loaded) { W / VH < .8 ? put(m, 1, 2, i => i ? '100% 60%' : '0% 60%') : put(m, 0); }
  }

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function scrolled(i) {
    if (!pinned) return 0;
    const q = (scrollY - house.offsetTop) / step - i;
    if (q <= 0 || q >= 1) return 0;
    return q < .34 ? ease(q / .34) : q < .7 ? 1 : ease((1 - q) / .3);
  }
  function tick() {
    raf = 0; let busy = false;
    shows.forEach((s, i) => {
      const other = (held || peek) && (held || peek) !== s;
      const auto = scrolled(i), pull = (held === s || peek === s) ? 1 : other ? 0 : auto;
      if (auto > 0 || pull > 0) load(s);
      const near = scrollY > house.offsetTop + (i - 1.2) * step && scrollY > 4; if (near && pinned) load(s);
      const direct = pull === auto && Math.abs(s.now - auto) < .2;     // scrubbed by the scroll itself
      if (calm.matches || direct) s.now = pull; else s.now += (pull - s.now) * .2;
      if (Math.abs(pull - s.now) < .004) s.now = pull; else busy = true;
      draw(s);
    });
    if (busy) raf = requestAnimationFrame(tick);
  }
  const ask4 = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function draw(s) {
    const on = s.now > .001;
    s.el.classList.toggle('on', on);
    s.door.classList.toggle('lit', on);
    if (!on) return;
    s.el.style.zIndex = (held || peek) === s ? 3 : 1;
    const r = s.door.getBoundingClientRect(), H = stage.offsetHeight, k = 1 - s.now;
    s.el.style.clipPath = s.now === 1 ? 'none' : `inset(${(r.top * k).toFixed(1)}px ${((W - r.right) * k).toFixed(1)}px ${((H - r.bottom) * k).toFixed(1)}px ${(r.left * k).toFixed(1)}px)`;
    s.el.style.setProperty('--z', (1 + k * .12).toFixed(4));
    if (s.now === 1 && page !== s.key) { page = s.key; root.style.setProperty('--page', LIGHT[page]); $('meta[name=theme-color]').content = LIGHT[page]; }
  }

  let timer = 0;
  const look = (s, wait) => { clearTimeout(timer); timer = setTimeout(() => { peek = s; ask4(); }, wait); };
  const ctl = $('#ctl'), back = $('#back'), next = $('#next');
  let from = 0;
  function hold(s, focus = true) {
    clearTimeout(timer); held = s; peek = null; from = scrollY; load(s);
    stage.classList.add('held'); stage.classList.remove('keyed');
    stage.setAttribute('role', 'dialog'); stage.setAttribute('aria-modal', 'true'); stage.setAttribute('aria-label', $('.cap', s.el).textContent);
    ctl.hidden = false; ctl.style.setProperty('--light', LIGHT[s.key]);
    const n = shows[(shows.indexOf(s) + 1) % shows.length]; next.textContent = 'Next: ' + $('.cap', n.el).textContent; next.show = n; load(n);
    shows.forEach(x => x.door.setAttribute('aria-expanded', x === s));
    if (focus) back.focus({ preventScroll: true }); ask4();
  }
  function drop(refocus = true) {
    if (!held) return; const s = held; held = null; ctl.hidden = true;
    stage.classList.remove('held'); ['role', 'aria-modal', 'aria-label'].forEach(a => stage.removeAttribute(a));
    s.door.setAttribute('aria-expanded', 'false');
    if (refocus) { quiet = true; s.door.focus({ preventScroll: true }); quiet = false; } ask4();
  }
  let quiet = false;
  shows.forEach(s => {
    const d = s.door; d.setAttribute('role', 'button'); d.setAttribute('aria-expanded', 'false');
    d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !calm.matches) { load(s); look(s, 160); } });
    d.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') look(null, 60); });
    d.addEventListener('focus', () => { if (!quiet && !calm.matches && d.matches(':focus-visible')) { stage.classList.add('keyed'); load(s); look(s, 200); } });
    d.addEventListener('blur', () => { stage.classList.remove('keyed'); if (!held) look(null, 0); });
    d.addEventListener('click', e => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); hold(s); });
    d.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); hold(s); } });
  });
  back.addEventListener('click', () => drop()); next.addEventListener('click', () => { hold(next.show, false); });
  stage.addEventListener('click', e => { if (!e.target.closest('button')) drop(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (held) drop(); else look(null, 0); }
    if (e.key === 'Tab' && held) { e.preventDefault(); (document.activeElement === back ? next : back).focus(); }
    if (e.key === 'ArrowRight' && held) hold(next.show, false);
  });
  let tx = 0; stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) < 50 || !held) return;
    e.preventDefault(); hold(shows[(shows.indexOf(held) + (dx < 0 ? 1 : shows.length - 1)) % shows.length], false);
  });
  addEventListener('scroll', () => { if (held && Math.abs(scrollY - from) > 60) drop(false); ask4(); }, { passive: true });

  let lw = 0, lh = 0;
  const relayout = () => { if (root.clientWidth === lw && Math.abs(innerHeight - lh) < 130) return; lw = root.clientWidth; lh = innerHeight; layout(); };
  addEventListener('resize', relayout); calm.addEventListener('change', layout);
  document.fonts.load('900 40px Archivo').then(() => document.fonts.ready).then(() => { relayout(); root.classList.add('set'); });
})();
