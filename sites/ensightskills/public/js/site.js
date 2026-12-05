// Ensight Skills Center: the only script on the site. No third parties.
(function () {
  'use strict';
  var d = document;

  // Phone menu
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

  // Dated lines (the year-end appeal) hide after their date.
  d.querySelectorAll('[data-until]').forEach(function (el) {
    if (Date.now() >= Date.parse(el.getAttribute('data-until') + 'T00:00:00-07:00')) el.hidden = true;
  });

  // Office signs: "Open today" or "Closed today", Denver time. Days only, since
  // hours vary for patients.
  d.querySelectorAll('[data-sign]').forEach(function (sign) {
    var live = sign.querySelector('[data-sign-live]');
    if (!live || !window.Intl) return;
    try {
      var wd = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Denver', weekday: 'short' }).format(new Date());
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
      var days = (sign.getAttribute('data-days') || '').split(',').map(Number);
      live.textContent = days.indexOf(day) >= 0 ? 'Open today, except holidays.' : 'Closed today.';
    } catch (e) { /* static text stays */ }
  });

  // Video: swap the poster for a youtube-nocookie player on click.
  function player(id, title) {
    var f = d.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
    f.title = title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    return f;
  }
  d.querySelectorAll('[data-video]').forEach(function (box) {
    var play = box.querySelector('[data-play]');
    play && play.addEventListener('click', function (e) {
      e.preventDefault();
      var f = player(box.getAttribute('data-video'), box.getAttribute('data-title'));
      // The player takes the picture's place; the plate (which also covers
      // the picture) goes away so it cannot sit over the player.
      (box.querySelector('[data-screen]') || box).replaceChildren(f);
      play.hidden = true;
      f.focus();
    });
  });
  // Videos inside Ensight's posts and pages.
  d.querySelectorAll('a.yt[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var wrap = d.createElement('div');
      wrap.className = 'yt-frame';
      var f = player(a.getAttribute('data-yt'), a.textContent.replace(/^Play video: /, ''));
      wrap.appendChild(f);
      (a.closest('p') || a).replaceWith(wrap);
      f.focus();
    });
  });
})();
