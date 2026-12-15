// Hide date-gated community events after their end date (local calendar date).
(function () {
  const now = new Date();
  const todayIso = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');

  document.querySelectorAll('[data-expires]').forEach((el) => {
    const expires = el.getAttribute('data-expires');
    if (expires && todayIso >= expires) {
      el.hidden = true;
    }
  });
})();
