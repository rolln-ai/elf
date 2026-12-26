// The phone and tablet menu. The top actions (Donate, Volunteer, and the call line) never sit behind it.
(function () {
  var masthead = document.getElementById('masthead');
  var button = masthead && masthead.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    if (open) masthead.setAttribute('data-open', '');
    else masthead.removeAttribute('data-open');
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();
