// Signs on 7th Street, 2030.
// Libraries (vendored in ./vendor): GSAP 3.15.1 with ScrollTrigger and SplitText, Lenis 1.3.30.
// Native: CSS scroll-driven animations (windows, trim, reading ring) and the View Transitions API
// (night on 7th Street, photos that open out of their window).
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasGsap = !!(window.gsap && window.ScrollTrigger && window.SplitText);
  if (!hasGsap) doc.classList.remove('motion');
  var motion = doc.classList.contains('motion');
  var canVT = typeof document.startViewTransition === 'function';
  var lenis = null;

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
      if (e.target.closest('a') && window.matchMedia('(max-width: 1239px)').matches) {
        menuBtn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  /* ---------- open now, in Leadville time ----------
     Hours from the site footer: Monday-Thursday 8:00am-4:00pm, Friday closed.
     The live site lists three different sets; Full Circle should confirm one. */
  var HOURS = { 1: [8, 16], 2: [8, 16], 3: [8, 16], 4: [8, 16] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var openEl = document.querySelector('.open-now');
  function denverNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day: day, h: Number(get('hour')) + Number(get('minute')) / 60 };
  }
  function fmt(h) { return (h > 12 ? h - 12 : h) + (h >= 12 ? 'pm' : 'am'); }
  function renderOpen() {
    if (!openEl) return;
    try {
      var now = denverNow();
      var today = HOURS[now.day];
      var main, more;
      if (today && now.h >= today[0] && now.h < today[1]) {
        main = 'Open now'; more = ' · until ' + fmt(today[1]);
        openEl.className = 'open-now is-open';
      } else {
        main = 'Closed now';
        if (today && now.h < today[0]) more = ' · opens at ' + fmt(today[0]);
        else {
          for (var i = 1; i <= 7; i++) {
            var d = (now.day + i) % 7;
            if (HOURS[d]) { more = ' · opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + fmt(HOURS[d][0]); break; }
          }
        }
        openEl.className = 'open-now is-closed';
      }
      openEl.querySelector('.open-text').innerHTML = main + '<span class="open-more">' + more + '</span>';
      openEl.hidden = false;
    } catch (e) { openEl.hidden = true; }
  }
  renderOpen();
  setInterval(renderOpen, 60 * 1000);

  /* ---------- day and night ---------- */
  var themeBtn = document.querySelector('.theme-btn');
  var themeMeta = document.querySelectorAll('meta[name="theme-color"]');
  function saved() { try { return localStorage.getItem('fc-theme'); } catch (e) { return null; } }
  function applyTheme(t) {
    doc.dataset.theme = t;
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(t === 'night'));
    themeMeta.forEach(function (m) { m.setAttribute('content', t === 'night' ? '#1C1E36' : '#D6DCE4'); });
  }
  var osDark = window.matchMedia('(prefers-color-scheme: dark)');
  applyTheme(doc.dataset.theme || (osDark.matches ? 'night' : 'day'));
  osDark.addEventListener('change', function (e) { if (!saved()) applyTheme(e.matches ? 'night' : 'day'); });
  if (themeBtn) {
    themeBtn.hidden = false;
    themeBtn.addEventListener('click', function () {
      var next = doc.dataset.theme === 'night' ? 'day' : 'night';
      try { localStorage.setItem('fc-theme', next); } catch (e) {}
      if (!canVT || reduce.matches) { applyTheme(next); return; }
      // the new look spreads out from the button as a widening circle
      var r = themeBtn.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc.classList.add('vt-theme');
      var vt = document.startViewTransition(function () { applyTheme(next); });
      vt.ready.then(function () {
        doc.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 800, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () {});
      vt.finished.finally(function () { doc.classList.remove('vt-theme'); });
    });
  }

  /* ---------- Colorado Gives Day note (Dec 8, 2026, Mountain Time) ---------- */
  var note = document.querySelector('.gives-day');
  if (note) {
    try {
      var ymd = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
      if (ymd === '2026-12-08') note.hidden = false;
    } catch (e) { /* leave hidden */ }
  }

  /* ---------- windows: photos open larger, morphing out of their frame ---------- */
  var viewer = document.querySelector('.viewer');
  var vImg = viewer && viewer.querySelector('.viewer-img');
  var vCap = viewer && viewer.querySelector('.viewer-cap');
  var source = null;
  function morph(update) {
    if (!canVT || reduce.matches) { update(); return; }
    document.startViewTransition(update);
  }
  function openPhoto(img) {
    source = img;
    if (lenis) lenis.stop();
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
    setTimeout(function () { if (source) source.style.viewTransitionName = ''; }, 700);
    if (lenis) lenis.start();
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

  /* ---------- the dock and its reading ring ---------- */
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

  /* ---------- in-page links: smooth with Lenis, and focus lands where you went ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    var land = function () {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    history.pushState(null, '', '#' + id);
    if (lenis) lenis.scrollTo(target, { duration: 1.2, onComplete: land });
    else { target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); land(); }
  });

  /* ---------- rims are complete without motion ---------- */
  if (!motion) {
    document.querySelectorAll('.rim circle').forEach(function (c) { c.classList.add('is-done'); });
    return;
  }

  /* ---------- motion (GSAP + Lenis) ---------- */
  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger, window.SplitText);

  if (window.Lenis) {
    lenis = new window.Lenis({ autoRaf: false, lerp: 0.12, wheelMultiplier: 1 });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function closeRim(c) { return function () { c.classList.add('is-done'); }; }

  // Hero: the name rolls up into place on a wheel, the window shade lifts, then the mission sign's rim closes.
  var heroImg = document.querySelector('.hero-window .window-frame img');
  if (heroImg) {
    gsap.fromTo(heroImg, { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut', delay: 0.1 });
  }
  var showTitle = function () { var t = document.querySelector('.hero-title'); if (t) t.style.visibility = 'visible'; };
  setTimeout(showTitle, 2500); // never leave the name hidden if fonts stall
  document.fonts.ready.then(function () {
    var title = document.querySelector('.hero-title');
    if (!title) return;
    var split = window.SplitText.create(title, { type: 'words,chars', charsClass: 'char' });
    gsap.set(title, { visibility: 'visible' });
    gsap.from(split.chars, {
      rotation: -100, opacity: 0, transformOrigin: '50% 320%',
      duration: 1.2, ease: 'expo.out', stagger: 0.024,
      onComplete: function () { split.revert(); }
    });
  });

  // Every other rim closes as you scroll to it, and opens again if you scroll back.
  document.querySelectorAll('.sign, .portrait, .plaque').forEach(function (el) {
    var c = el.querySelector('.rim circle');
    if (!c || el.classList.contains('sign-story')) return;
    if (el.closest('.hero')) {
      gsap.to(c, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', delay: 0.9, onComplete: closeRim(c) });
      return;
    }
    gsap.to(c, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: {
        trigger: el, start: 'top 94%', end: 'center 60%', scrub: 0.8,
        onUpdate: function (self) { c.classList.toggle('is-done', self.progress > 0.999); }
      }
    });
  });

  // The free-throw story acts out its four words, then the rim swishes closed.
  var story = document.querySelector('.sign-story');
  if (story) {
    var v = function (n) { return story.querySelector('[data-verb="' + n + '"]'); };
    var sc = story.querySelector('.rim circle');
    gsap.timeline({ scrollTrigger: { trigger: story, start: 'top 68%', once: true } })
      .to(v('bend'), { scaleY: 0.7, scaleX: 1.08, duration: 0.3, ease: 'power2.out' })
      .to(v('bend'), { scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
      .to(v('breathe'), { scale: 1.16, duration: 0.75, ease: 'sine.inOut' }, '-=0.45')
      .to(v('breathe'), { scale: 1, duration: 0.85, ease: 'sine.inOut' })
      .to(v('bounce'), { y: -18, duration: 0.2, ease: 'power2.out' }, '-=0.5')
      .to(v('bounce'), { y: 0, duration: 0.75, ease: 'bounce.out' })
      .to(v('shoot'), { y: -30, x: 8, rotation: -10, duration: 0.35, ease: 'power3.out' }, '-=0.35')
      .to(v('shoot'), { y: 0, x: 0, rotation: 0, duration: 0.7, ease: 'back.out(2)' })
      .to(sc, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', onComplete: closeRim(sc) }, '-=0.75');
  }

  // "Because of you, I could breathe again." The word takes one slow breath.
  var breath = document.querySelector('.breath');
  if (breath) {
    gsap.timeline({ scrollTrigger: { trigger: breath, start: 'top 75%', once: true } })
      .to(breath, { scale: 1.08, letterSpacing: '0.04em', duration: 1.6, ease: 'sine.inOut' })
      .to(breath, { scale: 1, letterSpacing: '0em', duration: 1.9, ease: 'sine.inOut' });
  }

  // Hanging signs and plaques swing with the speed of your scroll, then settle.
  var settle = null;
  window.ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: function (self) {
      var s = Math.max(-4, Math.min(4, self.getVelocity() / 380));
      gsap.to(doc, { '--swing': s, duration: 0.35, ease: 'power2.out', overwrite: true });
      if (settle) settle.kill();
      settle = gsap.delayedCall(0.12, function () {
        gsap.to(doc, { '--swing': 0, duration: 1.8, ease: 'elastic.out(1, 0.22)', overwrite: true });
      });
    }
  });

  // If someone turns reduced motion on mid-visit, stop moving things.
  reduce.addEventListener('change', function (e) {
    if (!e.matches) return;
    doc.classList.remove('motion');
    if (lenis) { lenis.destroy(); lenis = null; }
    window.ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
    gsap.globalTimeline.clear();
    doc.style.removeProperty('--swing');
    document.querySelectorAll('.rim circle').forEach(function (c) { c.style.strokeDashoffset = '0'; c.classList.add('is-done'); });
  });
})();
