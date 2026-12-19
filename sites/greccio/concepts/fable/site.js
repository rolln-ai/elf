// Greccio Housing concept "No more than 1/3": the only script on the page.
// 1. The phone and tablet menu button.
// 2. Hide dated phrases once their date has passed (data-hide-after="YYYY-MM-DD").
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var toggle = document.querySelector('.masthead__toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  var now = new Date();
  document.querySelectorAll('[data-hide-after]').forEach(function (el) {
    var end = new Date(el.getAttribute('data-hide-after') + 'T23:59:59');
    if (!isNaN(end) && now > end) el.hidden = true;
  });
})();
