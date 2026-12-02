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

// ---------- the status sentence ----------
const hours = readJson<HoursData>('wsc-hours');
let firstRun = true;

// ---------- the glide: one highlight that slides between items ----------
// [data-glide] holds [data-glide-item]s. The highlight follows the pointer
// and the focus, and rests on the current item (aria-current, or the
// selected tab). data-glide="selected" keeps it on the selected item only.
const glides = new Map<HTMLElement, () => void>();
document.querySelectorAll<HTMLElement>('[data-glide]').forEach((box) => {
  const hl = document.createElement('span');
  hl.className = 'glide is-snapping';
  hl.setAttribute('aria-hidden', 'true');
  box.prepend(hl);
  const rest = () => box.querySelector<HTMLElement>('[data-glide-item][aria-current], [data-glide-item][aria-selected="true"]');
  const move = (el: HTMLElement | null) => {
    if (!el || !el.offsetParent) {
      hl.style.opacity = '0';
      return;
    }
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const wasHidden = hl.style.opacity !== '1';
    // Arriving from nowhere, it appears in place instead of flying in from the corner.
    hl.classList.toggle('is-snapping', wasHidden);
    hl.style.transform = `translate(${r.left - b.left - box.clientLeft}px, ${r.top - b.top - box.clientTop}px)`;
    hl.style.width = `${r.width}px`;
    hl.style.height = `${r.height}px`;
    hl.style.opacity = '1';
  };
  const settle = () => move(rest());
  if (box.dataset.glide !== 'selected') {
    const item = (t: EventTarget | null) => (t as HTMLElement | null)?.closest<HTMLElement>('[data-glide-item]') ?? null;
    box.addEventListener('pointerover', (e) => {
      if ((e as PointerEvent).pointerType === 'touch') return;
      const it = item(e.target);
      if (it) move(it);
    });
    box.addEventListener('pointerleave', settle);
    box.addEventListener('focusin', (e) => {
      const it = item(e.target);
      if (it?.matches(':focus-visible')) move(it);
    });
    box.addEventListener('focusout', settle);
  }
  glides.set(box, settle);
  settle();
});
const settleGlides = () => glides.forEach((fn) => fn());
addEventListener('resize', settleGlides);
document.fonts?.ready.then(settleGlides);

// ---------- the week: tabs for Monday to Friday, hours and pantries per day ----------
let plannerPicked = false;
function selectDay(planner: HTMLElement, name: string, focus = false) {
  planner.querySelectorAll<HTMLElement>('[role="tab"]').forEach((t) => {
    const on = t.dataset.day === name;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  planner.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => p.classList.toggle('is-selected', p.dataset.panel === name));
  const tabs = planner.querySelector<HTMLElement>('[data-glide]');
  if (tabs) glides.get(tabs)?.();
}
document.querySelectorAll<HTMLElement>('[data-planner]').forEach((planner) => {
  const tablist = planner.querySelector<HTMLElement>('[role="tablist"]');
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll<HTMLElement>('[role="tab"]')];
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      plannerPicked = true;
      selectDay(planner, t.dataset.day || '');
    });
    t.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : e.key === 'Home' ? -i : e.key === 'End' ? tabs.length - 1 - i : 0;
      if (!step) return;
      e.preventDefault();
      plannerPicked = true;
      selectDay(planner, tabs[(i + step + tabs.length) % tabs.length].dataset.day || '', true);
    });
  });
});
function renderPlanners(now: Date) {
  if (!hours) return;
  const week = weekAt(hours, now);
  const today = week.find((d) => d.today);
  // Weekends open on Monday, the next day anyone can come.
  const start = today?.name ?? 'Monday';
  document.querySelectorAll<HTMLElement>('[data-planner]').forEach((planner) => {
    week.forEach((d) => {
      const tab = planner.querySelector<HTMLElement>(`[role="tab"][data-day="${d.name}"]`);
      const panel = planner.querySelector<HTMLElement>(`[data-panel="${d.name}"]`);
      const mark = tab?.querySelector<HTMLElement>('[data-today-mark]');
      const flag = panel?.querySelector<HTMLElement>('[data-today-flag]');
      if (mark) mark.hidden = !d.today;
      if (flag) flag.hidden = !d.today;
      if (d.closure && d.day && panel) {
        const time = panel.querySelector('[data-wsc-time]');
        const note = panel.querySelector('[data-wsc-note]');
        if (time) time.textContent = 'Closed';
        if (note) note.textContent = d.closure;
      }
    });
    if (!plannerPicked) selectDay(planner, start);
  });
}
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
  document.querySelectorAll<HTMLElement>('[data-flip]').forEach((f) => f.classList.add('is-live'));
  // The live answer settles in once, on load, in place of the printed hours.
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
  document.querySelectorAll<HTMLElement>('[data-status-lamp]').forEach((l) => (l.dataset.state = s.state));
  renderPlanners(now);
  firstRun = false;
}
renderStatus();
setInterval(renderStatus, 60_000);

// ---------- today's pantry (Food page timetable) ----------
const { weekday, ymd } = denverParts(new Date());
const nth = Math.ceil(Number(ymd.slice(8, 10)) / 7);
const pantryToday = (p: { day: string }) => {
  const d = p.day.toLowerCase();
  if (d.startsWith(weekday.toLowerCase())) return true;
  // "2nd and 4th Tuesdays of the Month"
  const m = d.match(/^(\d)\w\w and (\d)\w\w (\w+?)s? of/);
  return !!m && m[3] === weekday.toLowerCase() && (Number(m[1]) === nth || Number(m[2]) === nth);
};
// Food page: today's weekday group is marked in place with a "Today" label.
// It is not moved to the top: moving it shifted the page after first paint,
// and the week on the home page already answers "which pantry is today".
document.querySelectorAll<HTMLElement>('[data-timetable] [data-group-day]').forEach((g) => {
  if (!pantryToday({ day: g.dataset.groupDay || '' })) return;
  g.classList.add('is-today');
  const label = g.querySelector<HTMLElement>('[data-today-label]');
  if (label) label.hidden = false;
});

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

// ---------- the Menu sheet: rises from the bottom edge, drags back down ----------
const sheet = document.querySelector<HTMLDialogElement>('[data-sheet]');
if (sheet && typeof sheet.showModal === 'function') {
  let opener: HTMLElement | null = null;
  const open = (from: HTMLElement) => {
    opener = from;
    sheet.showModal();
    // Next frame, so the sheet travels up from below instead of appearing in place.
    requestAnimationFrame(() => sheet.classList.add('is-open'));
    root.classList.add('sheet-on');
  };
  const close = () => {
    if (!sheet.open) return;
    sheet.classList.remove('is-open', 'is-dragging');
    sheet.style.removeProperty('--drag');
    root.classList.remove('sheet-on');
    const done = () => {
      sheet.close();
      opener?.focus();
    };
    if (reduce.matches) done();
    else setTimeout(done, 380);
  };
  document.querySelectorAll<HTMLAnchorElement>('[data-menu-open]').forEach((a) => {
    a.setAttribute('role', 'button');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      open(a);
    });
    a.addEventListener('keydown', (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        open(a);
      }
    });
  });
  sheet.querySelector('[data-sheet-close]')?.addEventListener('click', close);
  // Esc: run the same exit instead of the browser's instant close.
  sheet.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  // A click on the dimmed page behind the sheet closes it.
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet) close();
  });
  sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setTimeout(close, 0)));
  // Drag the grip down to put the sheet away; let go early and it springs back.
  const grip = sheet.querySelector<HTMLElement>('[data-sheet-grip]');
  let startY = 0;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;
  let dragging = false;
  grip?.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragging = true;
    startY = lastY = e.clientY;
    lastT = e.timeStamp;
    velocity = 0;
    grip.setPointerCapture(e.pointerId);
    sheet.classList.add('is-dragging');
  });
  grip?.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dy = Math.max(0, e.clientY - startY);
    const dt = e.timeStamp - lastT;
    if (dt > 0) velocity = (e.clientY - lastY) / dt;
    lastY = e.clientY;
    lastT = e.timeStamp;
    sheet.style.setProperty('--drag', `${dy}px`);
  });
  const release = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    sheet.classList.remove('is-dragging');
    const dy = Math.max(0, e.clientY - startY);
    if (dy > 110 || velocity > 0.55) {
      sheet.style.removeProperty('--drag');
      close();
    } else sheet.style.removeProperty('--drag');
  };
  grip?.addEventListener('pointerup', release);
  grip?.addEventListener('pointercancel', release);
}

// ---------- the dock: the two doors once the header has scrolled away ----------
const header = document.querySelector('[data-header]');
if (header && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => root.classList.toggle('dock-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(header);
}

// ---------- Lights: the dark wall or the white one ----------
const lightSwitches = document.querySelectorAll<HTMLButtonElement>('[data-lights-toggle]');
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const paintLights = () => {
  const on = root.dataset.lights === 'on';
  lightSwitches.forEach((b) => b.setAttribute('aria-checked', String(on)));
  if (themeColor) themeColor.content = on ? '#f4f6f3' : '#0b0f0d';
};
lightSwitches.forEach((b) =>
  b.addEventListener('click', () => {
    const on = root.dataset.lights !== 'on';
    if (on) root.dataset.lights = 'on';
    else delete root.dataset.lights;
    try {
      localStorage.setItem('wsc-lights', on ? 'on' : 'off');
    } catch {
      /* storage blocked: the switch still works for this page */
    }
    paintLights();
  }),
);
paintLights();

// ---------- the Neighbors strip: drag, buttons and a progress line ----------
document.querySelectorAll<HTMLElement>('[data-strip]').forEach((strip) => {
  const row = strip.querySelector<HTMLElement>('[data-strip-row]');
  const thumb = strip.querySelector<HTMLElement>('[data-strip-thumb]');
  const buttons = strip.querySelector<HTMLElement>('[data-strip-buttons]');
  const prev = strip.querySelector<HTMLButtonElement>('[data-strip-prev]');
  const next = strip.querySelector<HTMLButtonElement>('[data-strip-next]');
  if (!row) return;
  const paint = () => {
    const max = row.scrollWidth - row.clientWidth;
    const track = thumb?.parentElement?.clientWidth ?? 0;
    const size = Math.max(0.12, Math.min(1, row.clientWidth / row.scrollWidth));
    const at = max > 0 ? row.scrollLeft / max : 0;
    thumb?.style.setProperty('--size', `${(size * 100).toFixed(1)}%`);
    thumb?.style.setProperty('--at', `${(at * track * (1 - size)).toFixed(1)}px`);
    if (prev) prev.disabled = row.scrollLeft <= 2;
    if (next) next.disabled = row.scrollLeft >= max - 2;
    if (buttons) buttons.hidden = max <= 2;
  };
  const step = (dir: number) => row.scrollBy({ left: dir * Math.max(260, row.clientWidth * 0.6), behavior: reduce.matches ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => step(-1));
  next?.addEventListener('click', () => step(1));
  row.addEventListener('scroll', paint, { passive: true });
  addEventListener('resize', paint);
  // Mouse drag (touch already scrolls natively).
  let down = false;
  let moved = 0;
  let x0 = 0;
  let left0 = 0;
  row.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    moved = 0;
    x0 = e.clientX;
    left0 = row.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - x0;
    moved = Math.max(moved, Math.abs(dx));
    if (moved > 4) {
      row.classList.add('is-dragging');
      row.scrollLeft = left0 - dx;
    }
  });
  addEventListener('pointerup', () => {
    down = false;
    row.classList.remove('is-dragging');
  });
  row.addEventListener('dragstart', (e) => e.preventDefault());
  paint();
});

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
