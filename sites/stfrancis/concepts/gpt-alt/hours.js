// Use Denver's date, even when the visitor is in a different time zone.
const denverDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Denver',
  weekday: 'long',
  day: 'numeric',
});
const today = document.getElementById('today');
const fallback = document.getElementById('today-fallback');
const label = document.getElementById('today-label');
const hours = document.getElementById('today-hours');

function showToday() {
  const parts = Object.fromEntries(denverDay.formatToParts(new Date())
    .map(({type, value}) => [type, value]));
  const weekday = parts.weekday;
  const date = Number(parts.day);
  const close = weekday === 'Wednesday'
    ? (date >= 15 && date <= 21 ? 'noon' : '1 pm')
    : (weekday === 'Saturday' || weekday === 'Sunday' ? '2 pm' : '3 pm');

  const todayText = `Today, ${weekday}`;
  const hoursText = `7 am to ${close}`;
  if (label.textContent !== todayText) label.textContent = todayText;
  if (hours.textContent !== hoursText) hours.textContent = hoursText;
  today.hidden = false;
  fallback.hidden = true;
}

showToday();
setInterval(showToday, 60_000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) showToday();
});

// The visible summary and the link from the visit panel reach the same schedule.
const weekly = document.getElementById('weekly-hours');
if (window.location.hash === '#weekly-hours') weekly.open = true;
document.querySelector('a[href="#weekly-hours"]').addEventListener('click', () => {
  weekly.open = true;
});
