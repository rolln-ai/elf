// Menu toggle for narrow screens, and hide dated events once they are over.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        btn.focus();
      }
    });
  }
  var now = Date.now();
  document.querySelectorAll('[data-until]').forEach(function (el) {
    var end = Date.parse(el.getAttribute('data-until'));
    if (!isNaN(end) && now > end) el.hidden = true;
  });
})();
