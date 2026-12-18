const menu = document.querySelector('.menu');
const toggle = menu.querySelector('summary');

document.addEventListener('click', event => {
  if (menu.open && !toggle.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    toggle.focus();
  }
});
menu.addEventListener('focusout', event => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

const events = document.querySelectorAll('.agenda details');
function updateEvents() {
  const now = Date.now();
  let nextEnd = Infinity;
  for (const event of events) {
    const end = Date.parse(event.dataset.end);
    event.hidden = end <= now;
    if (!event.hidden) nextEnd = Math.min(nextEnd, end);
  }
  document.querySelector('.agenda').hidden = nextEnd === Infinity;
  if (Number.isFinite(nextEnd)) setTimeout(updateEvents, Math.min(nextEnd - now, 86400000));
}
updateEvents();

// Dated notes (data-until, the last day to show, local time) hide after their day.
for (const note of document.querySelectorAll('[data-until]')) {
  const [y, m, d] = note.dataset.until.split('-').map(Number);
  note.hidden = Date.now() > new Date(y, m - 1, d, 23, 59, 59).getTime();
}
