// Three small jobs, and nothing else: no tracking, no storage, and no network.
// Without this script the menu still opens and closes (it is a <details>), the
// bequest words can still be selected and copied by hand, and the build has
// already left out every dated row that had ended.
//
// 1. Dated rows leave the page once they are over, Denver time: events, holiday
//    hours, camps, lectures, and Homeschool Days. [data-until] holds a stamp like
//    2027-01-13T23:59. A month goes when none of its rows are left, a list
//    ([data-dated]) goes when none of its rows are left, and the element its
//    data-none names takes its place. A list with data-limit shows only that
//    many of its next rows.
// 2. The phone menu closes on Escape (focus goes back to Menu), on a click
//    outside it, when focus leaves it, and when a link in it is chosen.
// 3. A Copy button ([data-copy]) copies the words of the element it names.
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  // On the preview hosts only, ?date=2027-01-21 shows another day, for checking
  // what hides when. On wmmi.org the address never changes what counts as today.
  var PREVIEW = /(^|\.)elf\.rolln\.ai$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/i.test(location.hostname);
  function now() {
    var q = PREVIEW && /[?&]date=(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/.exec(location.search);
    if (q) return q[1] + 'T' + (q[2] || '12:00');
    var p = {};
    format.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day + 'T' + p.hour + ':' + p.minute;
  }
  function update() {
    var stamp = now();
    document.querySelectorAll('[data-until]').forEach(function (el) {
      el.hidden = el.getAttribute('data-until') < stamp;
    });
    document.querySelectorAll('[data-dated]').forEach(function (list) {
      var limit = +list.getAttribute('data-limit') || 0;
      var left = list.querySelectorAll('[data-until]:not([hidden])');
      if (limit) for (var i = limit; i < left.length; i++) left[i].hidden = true;
      list.querySelectorAll('[data-month]').forEach(function (m) {
        m.hidden = !m.querySelector('[data-until]:not([hidden])');
      });
      var shown = left.length;
      list.hidden = shown === 0;
      var none = list.getAttribute('data-none');
      if (none) document.querySelectorAll(none).forEach(function (el) { el.hidden = shown > 0; });
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) update(); });

  document.querySelectorAll('[data-copy]').forEach(function (button) {
    var source = document.querySelector(button.getAttribute('data-copy'));
    if (!source || !navigator.clipboard) return;
    var label = button.textContent;
    button.hidden = false;
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(source.textContent.trim()).then(function () {
        button.textContent = 'Copied';
        setTimeout(function () { button.textContent = label; }, 2000);
      });
    });
  });

  var menu = document.querySelector('details.menu');
  if (!menu) return;
  var summary = menu.querySelector('summary');
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
  });
  menu.addEventListener('focusout', function (e) {
    if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
})();
