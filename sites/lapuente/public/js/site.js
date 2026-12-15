// La Puente: events that mark themselves past once their day is over (Denver
// time), the phone menu, and a video that loads only when asked. No tracking,
// no storage, no network. Without this script the menu still opens, every
// event still shows with its date, and the video is a link to YouTube.
(function () {
  'use strict';
  var ZONE = 'America/Denver';
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });

  // On the preview hosts only, ?date=2027-01-30 shows another day, for
  // checking events. On any other host (lapuentehome.org above all) the
  // address can never change what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }

  // Anything with data-until leaves the page once that time has passed. With
  // data-past too it does the opposite: it shows only afterward. An event
  // list moves each ended event from "upcoming" to "past" the same way, and
  // a group with nothing left shows its "nothing scheduled" line.
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (item) {
      var past = item.getAttribute('data-until') < stamp;
      item.hidden = item.hasAttribute('data-past') ? !past : past;
    });
    document.querySelectorAll('[data-events]').forEach(function (group) {
      var left = !!group.querySelector('[data-event]:not([hidden])');
      var none = group.querySelector('[data-events-none]');
      if (none) none.hidden = left;
      if (group.hasAttribute('data-events-hide')) group.hidden = !left;
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  // The phone menu closes on Escape, on a press outside it or on one of its
  // links, and when the keyboard leaves it.
  var menu = document.querySelector('.menu');
  if (menu) {
    var summary = menu.querySelector('summary');
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu-links a'))) menu.open = false;
    });
    menu.addEventListener('focusout', function (e) {
      if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
  }

  // A video loads from YouTube's no-cookie host only after its button is pressed.
  document.querySelectorAll('[data-video]').forEach(function (box) {
    var id = box.getAttribute('data-video');
    var button = box.querySelector('[data-play]');
    if (!button || !/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    button.hidden = false;
    button.addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      frame.title = box.getAttribute('data-title') || 'Video';
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.setAttribute('allowfullscreen', '');
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      box.textContent = '';
      box.appendChild(frame);
      frame.focus();
    });
  });
})();
