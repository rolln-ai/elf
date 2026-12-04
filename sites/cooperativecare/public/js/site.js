// Pueblo Cooperative Care Center: the only script on the site. No third parties.
(function () {
  'use strict';
  var d = document;

  // Mobile menu
  var btn = d.querySelector('.menu-btn');
  var menu = d.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.textContent = open ? 'Menu' : 'Close';
      menu.hidden = open;
      if (!open) { var a = menu.querySelector('a'); a && a.focus(); }
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { btn.click(); btn.focus(); }
    });
  }

  // Lines that expire (the Colorado Gives match and Gives Day)
  d.querySelectorAll('[data-until]').forEach(function (el) {
    if (Date.now() >= Date.parse(el.getAttribute('data-until') + 'T00:00:00-07:00')) el.hidden = true;
  });

  // The sign: "Open now until 1pm" only Monday to Thursday, 9 to 1, Denver time.
  d.querySelectorAll('[data-sign]').forEach(function (sign) {
    var live = sign.querySelector('[data-sign-live]');
    if (!live || !window.Intl) return;
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = parts.find(function (p) { return p.type === 'weekday'; }).value;
      var hr = parseInt(parts.find(function (p) { return p.type === 'hour'; }).value, 10) % 24;
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
      var days = sign.getAttribute('data-days').split(',').map(Number);
      var open = +sign.getAttribute('data-open'), close = +sign.getAttribute('data-close');
      var names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      var fmtHr = function (h) { return (h % 12 || 12) + (h < 12 ? 'am' : 'pm'); };
      if (days.indexOf(day) >= 0 && hr >= open && hr < close) {
        live.textContent = 'Open now until ' + fmtHr(close) + ', except holidays.';
        live.classList.add('sign__live--open');
      } else {
        var when = '';
        if (days.indexOf(day) >= 0 && hr < open) when = 'today';
        else for (var i = 1; i <= 7; i++) { var dd = (day + i) % 7; if (days.indexOf(dd) >= 0) { when = i === 1 ? 'tomorrow' : names[dd]; break; } }
        live.textContent = 'Closed now. Opens ' + when + ' at ' + fmtHr(open) + ', except holidays.';
        live.classList.add('sign__live--closed');
      }
    } catch (e) { /* static text stays */ }
  });

  // Give card: monthly by default, $50 suggested. Colorado Gives does not take
  // the amount in the link, so the summary says what to enter there.
  d.querySelectorAll('[data-give]').forEach(function (form) {
    var sum = form.querySelector('[data-sum]');
    var other = form.querySelector('[data-other]');
    var otherIn = other && other.querySelector('input');
    var mMonthly = form.querySelector('[data-match-monthly]');
    var mOnce = form.querySelector('[data-match-once]');
    var fmt = function (n) { return '$' + n.toLocaleString('en-US'); };
    function update() {
      var monthly = form.querySelector('input[name="frequency"]:checked').value === 'monthly';
      var a = form.querySelector('input[name="amount"]:checked').value;
      if (other) { var wasHidden = other.hidden; other.hidden = a !== 'other'; if (wasHidden && !other.hidden && update.fromUser) otherIn.focus(); }
      if (mMonthly) { mMonthly.hidden = !monthly; mOnce.hidden = monthly; }
      var n = a === 'other' ? Math.round(Number(otherIn.value)) : Number(a);
      if (!n || n < 1) { sum.textContent = 'Enter the amount you would like to give.'; return; }
      sum.innerHTML = monthly
        ? '<b>You chose ' + fmt(n) + ' monthly.</b> Enter the same on Colorado Gives. ' + fmt(n) + ' a month is ' + fmt(n * 12) + ' over a year.'
        : '<b>You chose a one-time gift of ' + fmt(n) + '.</b> Enter the same on Colorado Gives.';
      // The summary ticks when the visitor changes the choice.
      if (update.fromUser) { sum.classList.remove('tick'); void sum.offsetWidth; sum.classList.add('tick'); }
    }
    form.addEventListener('change', function () { update.fromUser = true; update(); update.fromUser = false; });
    otherIn && otherIn.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); form.querySelector('[data-give-btn]').click(); });
    update();
  });

  // Video: swap the poster for a youtube-nocookie player on click.
  d.querySelectorAll('[data-video]').forEach(function (box) {
    var play = box.querySelector('button');
    play && play.addEventListener('click', function () {
      var f = d.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.getAttribute('data-video')) + '?autoplay=1&rel=0';
      f.title = box.getAttribute('data-title');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      box.classList.add('is-playing');
      box.replaceChildren(f);
      f.focus();
    });
  });

  // Impact rules draw once when the row enters the screen.
  var rows = d.querySelectorAll('[data-rows]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    rows.forEach(function (r) { io.observe(r); });
  } else rows.forEach(function (r) { r.classList.add('is-in'); });

  // ---- Scroll reveals and counting figures (progressive enhancement).
  // Nothing here hides content unless this script is running, the visitor
  // allows motion, and the page is not a calm (help) page. If any of it
  // throws, the classes come off and the page is simply still.
  var calm = d.body.hasAttribute('data-calm');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && !still && 'IntersectionObserver' in window) {
    try { reveal(); countUp(); } catch (e) {
      d.querySelectorAll('.rv').forEach(function (el) { el.classList.remove('rv', 'rv-in'); });
    }
  }

  // Blocks that start below the fold rise into place as they arrive, with a
  // short stagger between neighbours. Blocks already on screen are left alone.
  function reveal() {
    var sel = '.head, .doors > .door, .cards3 > .scard, .services > .service, .give__head, .give__card, .give__info, ' +
      '.story .split > *, .story__wide, .visit .card, .visit .photo, .impact__mark, .impact__h, .impact__big, ' +
      '.impact__lead > .figure, .impact__ledger > .lrow, .impact__body > .photo, .impact__foot, .video-wide, ' +
      '.slist__row, .roles > .role, .list-plain > li, .article .photo';
    var vh = window.innerHeight;
    var els = [].filter.call(d.querySelectorAll(sel), function (el) { return el.getBoundingClientRect().top > vh * 0.92; });
    if (!els.length) return;
    els.forEach(function (el) { el.classList.add('rv'); });
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        var delay = Math.min(n++, 6) * 70;
        el.style.setProperty('--rv-delay', delay + 'ms');
        el.classList.add('rv-in');
        // Once it has arrived, hand the element back to its normal hover transitions.
        setTimeout(function () { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-delay'); },
          delay + (el.classList.contains('impact__mark') ? 2400 : 1100));
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  // The impact figures count up to the value that is already in the HTML.
  // While one counts, a screen reader gets the real figure from a hidden copy
  // and the moving digits are aria-hidden; afterwards the plain text is back.
  function countUp() {
    var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        var text = el.textContent.trim();
        var end = Number(text.replace(/,/g, ''));
        if (!isFinite(end) || end < 1 || fmt(end) !== text) return; // whole numbers only
        var sr = d.createElement('span'); sr.className = 'visually-hidden'; sr.textContent = text;
        var vis = d.createElement('span'); vis.setAttribute('aria-hidden', 'true'); vis.textContent = fmt(0);
        el.textContent = ''; el.appendChild(sr); el.appendChild(vis);
        var dur = el.classList.contains('impact__total') ? 1500 : 1100;
        var t0 = null;
        var step = function (t) {
          if (t0 === null) t0 = t;
          var k = Math.min((t - t0) / dur, 1);
          vis.textContent = fmt(end * (1 - Math.pow(2, -10 * k)));
          if (k < 1) requestAnimationFrame(step); else el.textContent = text;
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    d.querySelectorAll('.impact__total, .figure__n, .lrow__n').forEach(function (el) { io.observe(el); });
  }
})();
