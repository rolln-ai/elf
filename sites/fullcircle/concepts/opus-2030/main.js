// Signs on 7th Street, calm edition. No libraries: native View Transitions, scroll-driven CSS,
// IntersectionObserver, and <dialog>. Motion is kept only where it helps someone use the page.
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canVT = typeof document.startViewTransition === 'function';

  /* ---------- menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.matchMedia('(max-width: 1399px)').matches) {
        menuBtn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  /* ---------- open now, in Leadville time ----------
     Footer hours: Monday-Thursday 8:00am-4:00pm, Friday closed. The live site lists three sets. */
  var HOURS = { 1: [8, 16], 2: [8, 16], 3: [8, 16], 4: [8, 16] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var openEl = document.querySelector('.open-now');
  function fmt(h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? 'pm' : 'am'); }
  function renderOpen() {
    if (!openEl) return;
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (x) { return x.type === t; }) || {}).value; };
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      var h = Number(get('hour')) + Number(get('minute')) / 60;
      var today = HOURS[day], main, more = '';
      if (today && h >= today[0] && h < today[1]) {
        main = 'Open now'; more = ' · until ' + fmt(today[1]);
      } else {
        main = 'Closed now';
        if (today && h < today[0]) more = ' · opens at ' + fmt(today[0]);
        else for (var i = 1; i <= 7; i++) {
          var d = (day + i) % 7;
          if (HOURS[d]) { more = ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + fmt(HOURS[d][0]); break; }
        }
      }
      openEl.className = 'open-now ' + (main === 'Open now' ? 'is-open' : 'is-closed');
      openEl.querySelector('.open-text').innerHTML = main + '<span class="open-more">' + more + '</span>';
      openEl.hidden = false;
    } catch (e) { openEl.hidden = true; }
  }
  renderOpen();
  setInterval(renderOpen, 60 * 1000);

  /* ---------- day and night ---------- */
  var themeBtn = document.querySelector('.theme-btn');
  var themeMeta = document.querySelectorAll('meta[name="theme-color"]');
  var osDark = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('fc-theme'); } catch (e) { return null; } }
  function applyTheme(t) {
    doc.dataset.theme = t;
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(t === 'night'));
    themeMeta.forEach(function (m) { m.setAttribute('content', t === 'night' ? '#16172B' : '#FBF8F2'); });
  }
  applyTheme(doc.dataset.theme || (osDark.matches ? 'night' : 'day'));
  osDark.addEventListener('change', function (e) { if (!saved()) applyTheme(e.matches ? 'night' : 'day'); });
  if (themeBtn) {
    themeBtn.hidden = false;
    themeBtn.addEventListener('click', function () {
      var next = doc.dataset.theme === 'night' ? 'day' : 'night';
      try { localStorage.setItem('fc-theme', next); } catch (e) {}
      if (!canVT || reduce.matches) { applyTheme(next); return; }
      var r = themeBtn.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc.classList.add('vt-theme');
      var vt = document.startViewTransition(function () { applyTheme(next); });
      vt.ready.then(function () {
        doc.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 450, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () {});
      vt.finished.finally(function () { doc.classList.remove('vt-theme'); });
    });
  }

  /* ---------- Colorado Gives Day note (Dec 8, 2026, Mountain Time) ---------- */
  var note = document.querySelector('.gives-day');
  if (note) {
    try {
      if (new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date()) === '2026-12-08') note.hidden = false;
    } catch (e) {}
  }

  /* ---------- photos open larger, growing out of their frame ---------- */
  var viewer = document.querySelector('.viewer');
  var vImg = viewer && viewer.querySelector('.viewer-img');
  var vCap = viewer && viewer.querySelector('.viewer-cap');
  var source = null;
  function morph(update) { if (!canVT || reduce.matches) update(); else document.startViewTransition(update); }
  function openPhoto(img) {
    source = img;
    img.style.viewTransitionName = 'window-photo';
    morph(function () {
      img.style.viewTransitionName = '';
      vImg.src = img.currentSrc || img.src;
      vImg.alt = img.alt;
      vCap.textContent = img.alt;
      vImg.style.viewTransitionName = 'window-photo';
      viewer.showModal();
    });
  }
  function closePhoto() {
    if (!viewer.open) return;
    morph(function () {
      vImg.style.viewTransitionName = '';
      if (source) source.style.viewTransitionName = 'window-photo';
      viewer.close();
    });
    setTimeout(function () { if (source) source.style.viewTransitionName = ''; }, 600);
  }
  if (viewer) {
    document.querySelectorAll('.window-frame img').forEach(function (img) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'window-zoom';
      b.setAttribute('aria-haspopup', 'dialog');
      img.parentNode.insertBefore(b, img);
      b.appendChild(img);
      var sr = document.createElement('span');
      sr.className = 'sr';
      sr.textContent = ' (view larger)';
      b.appendChild(sr);
      b.addEventListener('click', function () { openPhoto(img); });
    });
    viewer.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); closePhoto(); });
    viewer.addEventListener('cancel', function (e) { e.preventDefault(); closePhoto(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) closePhoto(); });
    viewer.addEventListener('close', function () { if (source) source.closest('button').focus({ preventScroll: true }); });
  }

  /* ---------- quick actions dock and its reading ring ---------- */
  var dock = document.querySelector('.dock');
  var header = document.querySelector('.site-header');
  var nativeRing = window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()');
  if (dock && header && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var show = !entries[0].isIntersecting;
      dock.classList.toggle('is-shown', show);
      dock.inert = !show;
    }).observe(header);
  }
  var ticking = false;
  function onScroll() {
    if (ticking || !dock) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = doc.scrollHeight - innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (!nativeRing) dock.style.setProperty('--read', p.toFixed(4));
      dock.classList.toggle('is-complete', p > 0.995);
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- each portrait's rim closes once, when it comes into view ---------- */
  var rims = document.querySelectorAll('.portrait');
  if (!doc.classList.contains('motion') || !('IntersectionObserver' in window)) {
    doc.classList.remove('motion');
    document.querySelectorAll('.rim circle').forEach(function (c) { c.classList.add('is-done'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-drawn');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.4 });
  rims.forEach(function (el, i) {
    var c = el.querySelector('.rim circle');
    if (!c) return;
    c.style.transitionDelay = ((i % 7) * 70) + 'ms';
    c.addEventListener('transitionend', function () { c.classList.add('is-done'); }, { once: true });
    io.observe(el);
  });
})();
