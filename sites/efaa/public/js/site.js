// The only script on every page. It hides date-limited notices (the closure
// alert, the Colorado Gives Day match) once their last day has passed in
// Denver, so a build that is a few days old never shows a stale notice.
(function () {
  'use strict';
  var today;
  try {
    today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
  } catch (e) {
    return;
  }
  [].forEach.call(document.querySelectorAll('[data-until]'), function (el) {
    if (el.getAttribute('data-until') < today) el.hidden = true;
  });
})();
