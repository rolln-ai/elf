// Every date and fact comes from Picketwire’s own site. Sources are in README.md.
const SHOWS = {
  saddlesore: { title: 'The Sneaky Citizens of Saddlesore City', when: 'October 17 to 20, 2024.', fact: 'It’s 1890, and the Carson Hotel is a fun place to hang your hat.', floor: '#3ecb6b', photos: [['saddlesore-sign', 975, 1300, 'Two men on ladders hammer up a show sign beside a road']] },
  footloose: { title: 'Footloose', when: 'July 9 to 12, 2026.', fact: '“Great local talent brings joy to the community!” wrote an audience member.', floor: '#d4e53a', photos: [['footloose', 1080, 606, 'Three dancers in jeans lunge toward us in blue and pink light']] },
  lesmis: { title: 'Les Misérables', when: 'July 31 to August 9, 2014.', fact: 'Picketwire was one of four theatres in Colorado to secure the rights that year.', floor: '#ff6fb1', photos: [['les-mis-ball', 1500, 996, 'A ballroom scene: a woman in a teal gown throws her arms wide beside a man in a magenta coat'], ['les-mis-top-hat', 1500, 996, 'A man in a top hat, a woman crouched on the floor, a figure in a cape, and a soldier in a tricorn hat']] },
  eve: { title: 'The Wisdom of Eve', when: 'May 15 to 17, 2025.', fact: 'From the Mary Orr story behind the film All About Eve.', floor: '#ff6a4d', photos: [['wisdom-book', 1500, 1200, 'In black and white, a woman in a polka-dot dress holds a small book'], ['wisdom-two', 1500, 1200, 'In black and white, two women sit talking, one with a martini glass']] },
  bermuda: { title: 'Lost in the Bermuda Triangle', when: 'November 12 to 15, 2026.', fact: 'Romance, mischief, and a murder mystery that puts you in the middle of the action.', floor: '#3cc8ee', photos: [['bermuda-triangle', 1500, 1125, 'Ten cast members in pirate, captain, and tourist costumes on white steps']] },
  christmas: { title: 'A Christmas Story', when: 'December 12 to 14, 2019.', fact: 'Nine-year-old Ralphie wants a Red Ryder BB gun under the tree.', floor: '#ff9d2e', photos: [['christmas-story', 1008, 1280, 'A kneeling man gazes up at a glowing lamp shaped like a leg']] }
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add('has-js');

/* ---------- The line, and taking a bow ---------- */
const home = $('.home'), stage = $('.stage'), hello = $('.hello'), caption = $('.caption');
const groups = $$('.group'), order = groups.map(g => g.dataset.show);
let current = null;

// Each figure’s place in the line, in px, ignoring any transform it has now.
const place = el => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });

function arrange() {
  const W = stage.clientWidth;
  // Bow where the visitor can see it: on a short screen, the floor comes up to meet it.
  const bar = getComputedStyle($('.menu')).bottom === '0px' ? $('.menu').offsetHeight + 10 : 0;
  const seen = innerHeight - bar - Math.max(0, stage.getBoundingClientRect().top);
  const H = Math.min(stage.clientHeight, Math.max(230, seen));
  const all = [...groups, $('.spot')];
  if (!current) { $$('.fig, .spot', stage).forEach(f => { f.style.transform = ''; }); return; }
  const chosen = groups.find(g => g.dataset.show === current);
  const shown = el => el.offsetWidth > 0; // a phone shows fewer of the company
  const boxes = $$('.fig', chosen).filter(shown).map(place);
  const l = Math.min(...boxes.map(b => b.x)), r = Math.max(...boxes.map(b => b.x + b.w));
  const t = Math.min(...boxes.map(b => b.y)), b = Math.max(...boxes.map(v => v.y + v.h));
  const s = Math.min(W * (W < 700 ? .96 : .66) / (r - l), H * .99 / (b - t));
  $$('.fig', chosen).forEach(f => {
    const p = place(f);
    f.style.transform = `translate(${W / 2 + (p.x - (l + r) / 2) * s - p.x}px, ${H - (b - p.y) * s - p.y}px) scale(${s})`;
  });
  // Everyone else splits into two crowds and backs off to the sides, feet on the floor.
  const box = figs => {
    const ps = figs.map(place);
    return { l: Math.min(...ps.map(p => p.x)), r: Math.max(...ps.map(p => p.x + p.w)), t: Math.min(...ps.map(p => p.y)), b: Math.max(...ps.map(p => p.y + p.h)) };
  };
  const others = all.filter(g => g !== chosen)
    .map(g => { const figs = g.matches('.spot') ? [g] : $$('.fig', g).filter(shown); return { figs, ...box(figs) }; })
    .sort((m, n) => m.l + m.r - n.l - n.r);
  const room = (W - (r - l) * s) / 2, half = Math.ceil(others.length / 2);
  [others.slice(0, half), others.slice(half)].forEach((crowd, right) => {
    const figs = crowd.flatMap(g => g.figs), u = box(figs);
    const k = Math.min(Math.max(.45, Math.min(.74, (room + W * .1) / (u.r - u.l))), H * .94 / (u.b - u.t));
    const from = right ? W * 1.03 - (u.r - u.l) * k : -W * .03;
    figs.forEach(f => {
      const p = place(f);
      f.style.transform = `translate(${from + (p.x - u.l) * k - p.x}px, ${H - (u.b - p.y - p.h) * k * .5 - p.h * k - p.y}px) scale(${k})`; // back rows come down, so nobody floats
    });
  });
}

function bow(key, focus = true) {
  const show = SHOWS[key];
  current = key;
  home.dataset.bow = key;
  root.style.setProperty('--floor', show.floor);
  groups.forEach(g => g.classList.toggle('on', g.dataset.show === key));
  $('[data-title]').textContent = show.title;
  $('[data-title]').classList.toggle('long', show.title.length > 24);
  $('[data-when]').textContent = show.when;
  $('[data-fact]').textContent = show.fact;
  $('[data-photo]').textContent = show.photos.length > 1 ? 'See the full photos' : 'See the full photo';
  hello.hidden = true; caption.hidden = false;
  // Go to the top of the line first, so the bow is measured where it will be seen.
  if (scrollY > 0) scrollTo({ top: 0, behavior: 'instant' });
  arrange();
  if (focus) $('[data-title]').focus({ preventScroll: true });
}

function backToLine(focus = true) {
  if (!current) return;
  const was = current;
  current = null;
  delete home.dataset.bow;
  root.style.removeProperty('--floor');
  groups.forEach(g => g.classList.remove('on'));
  hello.hidden = false; caption.hidden = true;
  arrange();
  if (focus) $(`.t-${was}`).focus({ preventScroll: true });
}

groups.forEach(g => g.addEventListener('click', () => {
  if (g.dataset.show !== current) bow(g.dataset.show);
}));
$('[data-next]').addEventListener('click', () => bow(order[(order.indexOf(current) + 1) % order.length], false));
$('[data-back]').addEventListener('click', () => backToLine());
addEventListener('resize', arrange);
// A font that arrives late changes the height of the words and the menu, so measure again when any of them changes.
if ('ResizeObserver' in window) {
  const watch = new ResizeObserver(() => { if (current) arrange(); });
  [stage, $('.talk'), $('.menu')].forEach(el => watch.observe(el));
}

/* ---------- The full photo. The browser’s Back button closes it, too. ---------- */
const dialog = $('dialog.photo');
$('[data-photo]').addEventListener('click', () => {
  const show = SHOWS[current];
  $('#photo-title').textContent = `${show.title}, ${show.when.slice(-5, -1)}`;
  $('.prints').replaceChildren(...show.photos.map(([file, w, h, alt]) =>
    Object.assign(new Image(w, h), { src: `photos/${file}.webp`, alt })));
  history.pushState({ photo: true }, '');
  dialog.showModal();
  dialog.scrollTop = 0;
});
const closePhoto = () => { if (history.state && history.state.photo) history.back(); else dialog.close(); };
$('[data-close]').addEventListener('click', closePhoto);
dialog.addEventListener('cancel', e => { e.preventDefault(); closePhoto(); });
dialog.addEventListener('click', e => { if (e.target === dialog) closePhoto(); });
addEventListener('popstate', () => { if (dialog.open) { dialog.close(); $('[data-photo]').focus({ preventScroll: true }); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && current && !dialog.open) backToLine(); });

/* ---------- The menu: the next group walks on ---------- */
const links = $$('.menu a'), sections = links.map(a => $(a.hash));
function mark() {
  const line = innerHeight * .4;
  let i = sections.findLastIndex(s => s.getBoundingClientRect().top <= line);
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) i = sections.length - 1;
  links.forEach((a, n) => n === Math.max(i, 0) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', mark, { passive: true });
addEventListener('resize', mark);
mark();

function walkOn() {
  const section = location.hash && document.getElementById(location.hash.slice(1));
  if (!section) return;
  if (section === home) backToLine(false);
  $$('.walking').forEach(s => s.classList.remove('walking'));
  void section.offsetWidth;
  section.classList.add('walking');
  setTimeout(() => section.classList.remove('walking'), 1400);
}
addEventListener('hashchange', walkOn);
$('.m-home').addEventListener('click', () => { if (location.hash === '#home') { backToLine(false); } });

/* ---------- Get involved: picks go up on the sign ---------- */
const jobs = $$('.job input'), sign = $('[data-sign]'), mail = $('[data-mail]'), clear = $('[data-clear]');
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')}, and ${a[a.length - 1]}`;
function hang(knock) {
  const picks = jobs.filter(j => j.checked).map(j => `the ${j.value}`);
  sign.textContent = picks.length ? `Put me with ${list(picks)}.` : 'Put me to work.';
  sign.dataset.size = picks.length > 8 ? 's' : picks.length > 3 ? 'm' : picks.length ? 'l' : 'xl';
  clear.hidden = !picks.length;
  const ask = picks.length ? `I’d like to join ${list(picks)} at Picketwire.` : 'I’d like to get involved at Picketwire.';
  mail.href = 'mailto:info@picketwireplayers.org?subject=' + encodeURIComponent('I’d like to get involved') +
    '&body=' + encodeURIComponent(`Hello,\n\n${ask}\n\nMy name:\nHow to reach me:\n`);
  if (knock) {
    const h = $('.hanging'); h.classList.remove('knock'); void h.offsetWidth; h.classList.add('knock');
  }
}
jobs.forEach(j => j.addEventListener('change', () => hang(true)));
clear.addEventListener('click', () => { jobs.forEach(j => { j.checked = false; }); hang(true); jobs[0].focus(); });
$('.pit').addEventListener('submit', e => e.preventDefault());
hang(false);

/* ---------- Become a Patron: she takes the step you pick, and he follows ---------- */
const levels = $$('.step input'), climbers = $$('.climber');
function climb() {
  const i = levels.findIndex(l => l.checked);
  $('[data-level]').textContent = `${levels[i].value} is ${levels[i].dataset.amount} a year.`;
  $('[data-give]').textContent = `Give at the ${levels[i].value} level`;
  climbers.forEach(c => { c.dataset.step = i; c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); });
}
levels.forEach(l => l.addEventListener('change', climb));
climb();

/* ---------- Past dates take themselves down ---------- */
$$('[data-until]').forEach(el => { if (Date.now() > Date.parse(el.dataset.until)) el.hidden = true; });

root.classList.add('ready');
