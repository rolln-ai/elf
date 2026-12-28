// Three small helpers. Every page works without them.
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.add('js');

/* Get involved: the jobs you pick go up on the sign, and into the email. */
const form = $('[data-jobs]');
if (form) {
  const jobs = $$('input', form), sign = $('[data-sign]', form), mail = $('[data-mail]', form), clear = $('[data-clear]', form), hang = $('.hang', form), bar = $('[data-bar]', form);
  const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')}, and ${a[a.length - 1]}`;
  const show = knock => {
    const picks = jobs.filter(j => j.checked).map(j => `the ${j.value}`);
    sign.textContent = picks.length ? `Put me with ${list(picks)}.` : 'Put me to work.';
    sign.classList.toggle('many', picks.length > 0);
    bar.hidden = !picks.length;
    bar.textContent = `Email Picketwire about ${picks.length} ${picks.length === 1 ? 'job' : 'jobs'}`;
    clear.hidden = !picks.length;
    const ask = picks.length ? `I’d like to join ${list(picks)} at Picketwire.` : 'I’d like to get involved at Picketwire.';
    mail.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('I’d like to get involved')}&body=${encodeURIComponent(`Hello,\n\n${ask}\n\nMy name:\nHow to reach me:\n`)}`;
    bar.href = mail.href;
    if (knock) { hang.classList.remove('knock'); void hang.offsetWidth; hang.classList.add('knock'); }
  };
  jobs.forEach(j => j.addEventListener('change', () => show(true)));
  clear.addEventListener('click', () => { jobs.forEach(j => { j.checked = false; }); show(true); jobs[0].focus(); });
  form.addEventListener('submit', e => e.preventDefault());
  // On a phone the picks also show in a bar, until the sign itself comes into view.
  new IntersectionObserver(([e]) => { bar.style.visibility = e.isIntersecting || e.boundingClientRect.top < innerHeight / 2 ? 'hidden' : ''; }, { rootMargin: '0px 0px -128px' }).observe(mail);
  // The hammers fall once when the sign comes into view.
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { hang.classList.add('knock'); o.disconnect(); } }, { threshold: .6 }).observe(sign);
  show(false); // the browser may restore earlier picks
}

/* Become a Patron: she takes the step you pick. */
const stairs = $('[data-stairs]');
if (stairs) {
  const levels = $$('input', stairs), says = $('[data-level]');
  const give = $('[data-give]');
  const climb = e => {
    const i = Math.max(0, levels.findIndex(l => l.checked));
    $('.climber', stairs).style.setProperty('--n', i);
    if (says) says.textContent = `${levels[i].value} is ${levels[i].dataset.amount} a year.`;
    if (e && give) give.textContent = `Give ${levels[i].dataset.amount.replace(' and up', ' or more')} online`;
  };
  levels.forEach(l => l.addEventListener('change', climb));
  climb();
}

/* Past dates take themselves down. When no show is left, the page says so. */
$$('[data-until]').forEach(el => { if (Date.now() > Date.parse(el.dataset.until)) el.hidden = true; });
$$('[data-quiet]').forEach(el => { el.hidden = !!$('[data-show]:not([hidden])', el.parentElement); });
