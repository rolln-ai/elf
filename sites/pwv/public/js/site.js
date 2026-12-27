// The Menu button opens the panel with every page.
const masthead = document.getElementById('masthead');
const menu = masthead.querySelector('.menu-btn');
const panel = document.getElementById('all-pages');
const setOpen = (open) => {
  menu.setAttribute('aria-expanded', String(open));
  masthead.toggleAttribute('data-open', open);
};
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setOpen(open);
  if (open) panel.querySelector('a').focus({ preventScroll: true });
});
panel.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && masthead.hasAttribute('data-open')) { setOpen(false); menu.focus(); }
});
masthead.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !masthead.contains(event.relatedTarget)) setOpen(false);
});

// Trail Finder: filter the table in place, and keep the choice in the address so it can be shared.
const finder = document.querySelector('.finder');
if (finder) {
  const rows = [...document.querySelectorAll('.trails-table tbody tr')];
  const count = document.getElementById('f-count');
  const table = document.querySelector('.trails-table');
  const reset = finder.querySelector('[type="reset"]');
  const keys = ['name', 'area', 'interest', 'hiker'];
  const asked = new URLSearchParams(location.search);
  for (const key of keys) {
    const field = finder.elements[key];
    const value = asked.get(key);
    if (value && (key === 'name' || [...field.options].some((o) => o.value === value))) field.value = value.slice(0, 60);
  }
  const filter = () => {
    const want = Object.fromEntries(keys.map((key) => [key, finder.elements[key].value.trim().toLowerCase()]));
    let shown = 0;
    for (const row of rows) {
      const { name, area, tags, hiker } = row.dataset;
      const fits = name.includes(want.name) && (!want.area || area === want.area) && (!want.interest || tags.split(' ').includes(want.interest)) && (!want.hiker || hiker.split(' ').includes(want.hiker));
      row.hidden = !fits;
      if (fits) shown += 1;
    }
    table.hidden = shown === 0;
    count.textContent = shown === 0 ? 'No trails match. Try fewer filters.' : `${shown} ${shown === 1 ? 'trail' : 'trails'}`;
    reset.hidden = keys.every((key) => !want[key]);
    const query = new URLSearchParams(keys.filter((key) => want[key]).map((key) => [key, want[key]])).toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
  };
  finder.addEventListener('input', filter);
  finder.addEventListener('submit', (event) => event.preventDefault());
  finder.addEventListener('reset', () => setTimeout(() => { filter(); finder.elements.name.focus(); }));
  filter();
}

// Videos play in place. Without this script, the link opens the video file.
for (const link of document.querySelectorAll('a.video')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = link.href;
    const heading = link.querySelector('h2, h3');
    video.setAttribute('aria-label', heading.textContent);
    const box = document.createElement('div');
    box.className = 'video';
    box.append(video, heading);
    link.replaceWith(box);
    video.focus();
  });
}

// Events that have passed since the site was last built.
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver' }).format(new Date());
const dates = [...document.querySelectorAll('.events [data-date]')];
for (const row of dates) row.hidden = row.dataset.date < today;
const open = dates.filter((row) => row.matches('dl > div'));
if (open.length && open.every((row) => row.hidden)) {
  document.querySelector('dl.events').hidden = true;
  document.querySelector('.no-events').hidden = false;
}

// On the preview, the form checks its fields but never sends anything.
const form = document.getElementById('message');
if (form && form.hasAttribute('data-preview')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = form.querySelector('.note');
    note.classList.add('sent');
    note.replaceChildren('Preview site: nothing was sent. Use ', note.querySelector('a'), '.');
  });
}
