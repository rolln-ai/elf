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
  document.querySelector('.program h2').textContent =
    nextEnd === Infinity ? 'Classes and events' : 'Upcoming events at Mt. Carmel';
  if (Number.isFinite(nextEnd)) setTimeout(updateEvents, Math.min(nextEnd - now, 86400000));
}
updateEvents();
