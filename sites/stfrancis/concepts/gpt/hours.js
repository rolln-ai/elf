(() => {
  const denverDate = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver',
    weekday: 'long',
    day: 'numeric',
  });
  const board = document.querySelector('[data-today-board]');
  const sign = document.querySelector('[data-today-sign]');
  const weekdays = document.querySelectorAll('[data-today-day]');
  const hours = document.querySelectorAll('[data-today-hours]');

  function updateHours() {
    const parts = denverDate.formatToParts(new Date());
    const weekday = parts.find(({ type }) => type === 'weekday').value;
    const day = Number(parts.find(({ type }) => type === 'day').value);
    let close = '3 p.m.';

    if (weekday === 'Wednesday') {
      close = day >= 15 && day <= 21 ? 'noon' : '1 p.m.';
    } else if (weekday === 'Saturday' || weekday === 'Sunday') {
      close = '2 p.m.';
    }

    for (const node of weekdays) node.textContent = `Today · ${weekday}`;
    for (const node of hours) node.textContent = `7 a.m. to ${close}`;
    sign.textContent = 'Day Center today';
    board.hidden = false;
  }

  updateHours();
  window.setInterval(updateHours, 60_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateHours();
  });
})();
