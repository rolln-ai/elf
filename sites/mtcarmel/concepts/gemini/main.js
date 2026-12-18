// Hide dated classes and events automatically once their end date has passed.
(function hideExpiredEvents() {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const d = String(today.getDate()).padStart(2, '0');
  const isoToday = `${y}-${m}-${d}`;

  document.querySelectorAll('[data-expires]').forEach((item) => {
    const expires = item.getAttribute('data-expires');
    if (expires && isoToday >= expires) {
      item.hidden = true;
    }
  });
})();
