// Small progressive enhancements. Every page works without this file: the
// HTML ships the static hours, plain links and open lists.
import { statusAt, weekAt, denverParts, type HoursData } from '../lib/status';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const readJson = <T>(id: string): T | undefined => {
  try {
    const el = document.getElementById(id);
    return el ? (JSON.parse(el.textContent || '') as T) : undefined;
  } catch {
    return undefined;
  }
};

// ---------- the status sentence (art-direction.md §8) ----------
const hours = readJson<HoursData>('wsc-hours');
let firstRun = true;
function renderStatus() {
  if (!hours) return;
  const now = new Date();
  const s = statusAt(hours, now);
  // A time and its "am"/"pm" stay on one line ("12:30 pm" never strands "pm").
  const tie = (t: string) => t.replace(/(\d) (am|pm)\b/g, '$1\u00a0$2');
  const set = (key: 'sentence' | 'chip' | 'chipShort', text: string) =>
    document.querySelectorAll<HTMLElement>(`[data-status="${key}"]`).forEach((el) => {
      if (el.textContent !== tie(text)) el.textContent = tie(text);
    });
  const changed = document.querySelector('[data-status="sentence"]')?.textContent !== tie(s.sentence);
  set('sentence', s.sentence);
  set('chip', s.chip);
  set('chipShort', s.chipShort);
  document.querySelectorAll<HTMLElement>('[data-status-chip]').forEach((c) => (c.dataset.state = s.state));
  // The sign turns once, on load, the way a shop-door sign flips.
  if (firstRun && changed && !reduce.matches) {
    document.querySelectorAll<HTMLElement>('[data-flip]').forEach((f) => {
      f.classList.add('is-turning');
      f.addEventListener('animationend', () => f.classList.remove('is-turning'), { once: true });
    });
  }
  // The rail: only while open. The marker steps once a minute.
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach((r) => {
    r.hidden = s.state !== 'open';
    const m = r.querySelector<HTMLElement>('[data-rail-marker]');
    if (m && s.progress !== undefined) m.style.setProperty('--at', `${(s.progress * 100).toFixed(1)}%`);
  });
  // The band's light rests where the clock is: left third at opening, right
  // third at closing; at the right and dimmer outside hours. Placed, not animated.
  document.querySelectorAll<HTMLElement>('[data-band]').forEach((b) => {
    const at = s.progress !== undefined ? 33 + s.progress * 34 : 72;
    b.style.setProperty('--light', `${reduce.matches ? 50 : at}%`);
    b.dataset.state = s.state;
    b.classList.toggle('is-after', s.state !== 'open' && !reduce.matches);
  });
  // The week: today filled green, closures marked.
  const week = weekAt(hours, now);
  document.querySelectorAll<HTMLElement>('[data-week]').forEach((w) => {
    week.forEach((d) => {
      const cell = w.querySelector<HTMLElement>(`[data-day="${d.name}"]`);
      if (!cell) return;
      cell.classList.toggle('is-today', d.today && !!d.day && !d.closure);
      if (d.today) cell.setAttribute('aria-current', 'date');
      if (d.closure && d.day) {
        cell.classList.add('is-closed');
        const t = cell.querySelector('[data-week-time]');
        if (t) t.textContent = 'Closed';
        cell.title = d.closure;
      }
    });
  });
  firstRun = false;
}
renderStatus();
setInterval(renderStatus, 60_000);

// ---------- today's pantry (Food row on the home page, Food page timetable) ----------
const { weekday, ymd } = denverParts(new Date());
type Pantry = { day: string; name: string; times: string[] };
const pantries = readJson<Pantry[]>('wsc-pantries');
const nth = Math.ceil(Number(ymd.slice(8, 10)) / 7);
const pantryToday = (p: { day: string }) => {
  const d = p.day.toLowerCase();
  if (d.startsWith(weekday.toLowerCase())) return true;
  // "2nd and 4th Tuesdays of the Month"
  const m = d.match(/^(\d)\w\w and (\d)\w\w (\w+?)s? of/);
  return !!m && m[3] === weekday.toLowerCase() && (Number(m[1]) === nth || Number(m[2]) === nth);
};
const todays = pantries?.filter(pantryToday) ?? [];
const closedToday = hours?.closures.some((c) => c.date === ymd);
document.querySelectorAll<HTMLElement>('[data-today-pantry]').forEach((el) => {
  if (!todays.length || closedToday) return;
  // One line per pantry: the name, then its times (design review B7).
  el.replaceChildren();
  const label = document.createElement('span');
  label.className = 'row__today-label';
  label.textContent = 'Today';
  const list = document.createElement('ul');
  list.className = 'row__today';
  for (const p of todays) {
    const li = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = p.name;
    li.append(name, ' ' + p.times.join(', '));
    list.append(li);
  }
  el.append(label, list);
  el.hidden = false;
});
// Food page: today's weekday group first, with a "Today" label.
const timetable = document.querySelector<HTMLElement>('[data-timetable]');
if (timetable) {
  const groups = [...timetable.querySelectorAll<HTMLElement>('[data-group-day]')];
  const today = groups.filter((g) => pantryToday({ day: g.dataset.groupDay || '' }));
  today.reverse().forEach((g) => {
    g.classList.add('is-today');
    const label = g.querySelector<HTMLElement>('[data-today-label]');
    if (label) label.hidden = false;
    timetable.prepend(g);
  });
}

// ---------- Rent & Utilities: the 1st–7th pause ----------
document.querySelectorAll<HTMLElement>('[data-rent-status]').forEach((el) => {
  const day = Number(ymd.slice(8, 10));
  const paused = el.querySelector<HTMLElement>('[data-when="paused"]');
  const open = el.querySelector<HTMLElement>('[data-when="open"]');
  const generic = el.querySelector<HTMLElement>('[data-when="always"]');
  if (!paused || !open) return;
  if (generic) generic.hidden = true;
  (day <= 7 ? paused : open).hidden = false;
});

// ---------- header menu sheet ----------
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const sheet = document.getElementById('menu-sheet');
function setMenu(open: boolean, focusBack = false) {
  if (!menuBtn || !sheet) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
  sheet.hidden = !open;
  if (open) sheet.querySelector<HTMLElement>('a')?.focus();
  else if (focusBack) menuBtn.focus();
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') setMenu(false, true);
});
matchMedia('(min-width: 1100px)').addEventListener('change', (e) => e.matches && setMenu(false));

// ---------- phone dock: Get Help / Give Help once the doors scroll away ----------
const doors = document.querySelector('[data-doors]');
if ('IntersectionObserver' in window) {
  const target = doors ?? document.querySelector('.page-header, main > :first-child');
  if (target) {
    new IntersectionObserver(([e]) => root.classList.toggle('dock-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(target);
  }
}

// ---------- closure alert: hide after its last day; dismiss for this visit ----------
document.querySelectorAll<HTMLElement>('[data-alert]').forEach((a) => {
  const until = a.dataset.until;
  if (until && ymd > until) {
    a.remove();
    return;
  }
  const key = 'wsc-alert-' + (a.textContent || '').trim().slice(0, 80);
  try {
    if (sessionStorage.getItem(key)) {
      a.remove();
      return;
    }
  } catch {
    /* storage blocked: keep showing it */
  }
  const btn = a.querySelector<HTMLButtonElement>('[data-alert-close]');
  if (btn) {
    btn.hidden = false;
    btn.addEventListener('click', () => {
      try {
        sessionStorage.setItem(key, '1');
      } catch {
        /* ignore */
      }
      a.remove();
    });
  }
});

// ---------- closures and events that have passed since the last build ----------
document.querySelectorAll<HTMLElement>('[data-date]').forEach((li) => {
  if ((li.dataset.date || '') < ymd) li.remove();
});
document.querySelectorAll<HTMLElement>('[data-ends]').forEach((el) => {
  if (Date.parse(el.dataset.ends || '') < Date.now()) el.hidden = true;
});

// ---------- videos load only when someone presses play ----------
document.querySelectorAll<HTMLElement>('[data-video]').forEach((fig) => {
  const link = fig.querySelector<HTMLAnchorElement>('.video__play');
  link?.addEventListener('click', (e) => {
    e.preventDefault();
    const f = document.createElement('iframe');
    f.src = fig.dataset.video || '';
    f.title = fig.dataset.title || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(f);
    f.focus();
  });
});

// ---------- "Before you come": open the area and closures on wide screens ----------
if (matchMedia('(min-width: 1100px)').matches) {
  document.querySelectorAll<HTMLDetailsElement>('details[data-open-wide]').forEach((d) => (d.open = true));
}
