// Signs on 7th Street: menu toggle, rims that draw a full circle, and the Colorado Gives Day note.
(function () {
  // Mobile and tablet menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.matchMedia('(max-width: 1239px)').matches) {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  // Each round sign's painted rim draws itself once, as a full circle, when it comes into view.
  var signs = document.querySelectorAll('.sign, .portrait, .plaque');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    signs.forEach(function (el) {
      el.classList.add('is-drawn');
      var c = el.querySelector('.rim circle');
      if (c) c.classList.add('is-done');
    });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.25 });
    signs.forEach(function (el, i) {
      // stagger neighbours a little so a row of signs closes one after another
      var circle = el.querySelector('.rim circle');
      if (circle) {
        circle.style.transitionDelay = ((i % 5) * 90) + 'ms';
        // once closed, drop the dash pattern so no hairline seam is left at the top
        circle.addEventListener('transitionend', function () { circle.classList.add('is-done'); }, { once: true });
      }
      io.observe(el);
    });
  }

  // Colorado Gives Day 2026 is Dec 8. Show the scheduling link only on that day (Mountain Time).
  var note = document.querySelector('.gives-day');
  if (note) {
    try {
      var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
      if (today === '2026-12-08') note.hidden = false;
    } catch (e) { /* leave hidden */ }
  }
})();
