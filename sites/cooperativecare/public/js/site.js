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
      if (days.indexOf(day) >= 0 && hr >= open && hr < close) live.textContent = 'Open now until 1pm, except holidays.';
    } catch (e) { /* static text stays */ }
  });

  // Give card: monthly by default, $50 suggested; the button repeats the choice.
  d.querySelectorAll('[data-give]').forEach(function (form) {
    var sum = form.querySelector('[data-sum]');
    var go = form.querySelector('[data-give-btn]');
    var other = form.querySelector('[data-other]');
    var otherIn = other && other.querySelector('input');
    var fmt = function (n) { return '$' + n.toLocaleString('en-US'); };
    function update() {
      var f = form.querySelector('input[name="frequency"]:checked').value;
      var a = form.querySelector('input[name="amount"]:checked').value;
      var monthly = f === 'monthly';
      if (other) other.hidden = a !== 'other';
      var n = a === 'other' ? Math.round(Number(otherIn.value)) : Number(a);
      if (!n || n < 1) {
        sum.textContent = 'Enter the amount you would like to give.';
        go.textContent = monthly ? 'Give monthly' : 'Give a gift';
        return;
      }
      var suggested = n === 50;
      sum.innerHTML = monthly
        ? '<b>' + fmt(n) + ' a month is ' + fmt(n * 12) + ' over a year.</b>' + (suggested ? ' It is the amount we suggest.' : '')
        : '<b>A one-time gift of ' + fmt(n) + '.</b>' + (suggested ? ' It is the amount we suggest.' : '');
      go.textContent = 'Give ' + fmt(n) + (monthly ? ' monthly' : '');
    }
    form.addEventListener('change', update);
    otherIn && otherIn.addEventListener('input', update);
    form.addEventListener('submit', function (e) { e.preventDefault(); go.click(); });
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
