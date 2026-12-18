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

// Events carry data-end (when they finish); notes carry data-until (the last day to show, local time).
const coming = document.querySelector('.dated');
function update() {
  const now = Date.now();
  let next = Infinity;
  for (const row of coming.querySelectorAll('[data-end]')) {
    const end = Date.parse(row.dataset.end);
    row.hidden = end <= now;
    if (!row.hidden) next = Math.min(next, end);
  }
  coming.hidden = next === Infinity;
  coming.previousElementSibling.hidden = coming.hidden; // its "Coming up" heading
  for (const note of document.querySelectorAll('[data-until]')) {
    const [y, m, d] = note.dataset.until.split('-').map(Number);
    note.hidden = now > new Date(y, m - 1, d, 23, 59, 59).getTime();
  }
  if (Number.isFinite(next)) setTimeout(update, Math.min(next - now, 86400000));
}
update();
