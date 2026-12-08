// Full Circle of Lake County. No libraries: native View Transitions, scroll-driven CSS,
// IntersectionObserver, and <dialog>. Motion is kept only where it helps someone use the page.
// Served from /js/ so the Content-Security-Policy can be script-src 'self'.
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canVT = typeof document.startViewTransition === 'function';

  /* ---------- menu: a Menu button below 1120px, and one disclosure per group ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  var wide = window.matchMedia('(min-width: 1120px)');
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.nav-toggle'));
  function closeGroups(except) {
    toggles.forEach(function (t) { if (t !== except) t.setAttribute('aria-expanded', 'false'); });
  }
  toggles.forEach(function (t) {
    t.addEventListener('click', function () {
      var open = t.getAttribute('aria-expanded') === 'true';
      closeGroups(t);
      t.setAttribute('aria-expanded', String(!open));
    });
  });
  document.addEventListener('click', function (e) { if (wide.matches && !e.target.closest('.nav-group')) closeGroups(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = toggles.filter(function (t) { return t.getAttribute('aria-expanded') === 'true'; })[0];
    if (open) { closeGroups(); open.focus(); }
    else if (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { menuBtn.click(); menuBtn.focus(); }
  });
  if (nav) nav.addEventListener('focusout', function (e) {
    if (wide.matches && e.relatedTarget && !e.relatedTarget.closest('.nav-group')) closeGroups();
  });
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
  }
  wide.addEventListener('change', function () { closeGroups(); });

  /* ---------- open now, in Leadville time ----------
     Hours come from the CMS (Contact, hours, and links), written into <body data-hours>. */
  var HOURS = {};
  try { HOURS = JSON.parse(document.body.getAttribute('data-hours') || '{}'); } catch (e) {}
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var openEl = document.querySelector('.open-now');
  function fmt(h) { var m = Math.round((h % 1) * 60), hh = Math.floor(h); return (hh > 12 ? hh - 12 : hh) + (m ? ':' + String(m).padStart(2, '0') : '') + (hh >= 12 ? 'pm' : 'am'); }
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

  /* ---------- Colorado Gives Day notes, only on the day itself (Mountain Time) ---------- */
  var givesDay = document.body.getAttribute('data-gives-day');
  if (givesDay) {
    try {
      if (new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date()) === givesDay) {
        document.querySelectorAll('.gives-day').forEach(function (n) { n.hidden = false; });
      }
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
  var rims = document.querySelectorAll('.portrait, .path-ring');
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
