// Two small jobs: close the phone menu politely, and hide dated listings once they're over.
const menu = document.querySelector('.menu');
const toggle = menu.querySelector('summary');
document.addEventListener('click', (event) => {
  if (menu.open && !toggle.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) { menu.open = false; toggle.focus(); }
});
menu.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
});

// "Coming up" events carry data-end (their end time); notes carry data-until (last day shown, local time).
const coming = document.querySelector('.coming');
const events = coming.querySelectorAll('details');
function update() {
  const now = Date.now();
  let next = Infinity;
  for (const event of events) {
    const end = Date.parse(event.dataset.end);
    event.hidden = end <= now;
    if (!event.hidden) next = Math.min(next, end);
  }
  coming.hidden = next === Infinity;
  for (const note of document.querySelectorAll('[data-until]')) {
    const [y, m, d] = note.dataset.until.split('-').map(Number);
    note.hidden = now > new Date(y, m - 1, d, 23, 59, 59).getTime();
  }
  if (Number.isFinite(next)) setTimeout(update, Math.min(next - now, 86400000));
}
update();
