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
})();
