// Shows today's hours, in Colorado time, wherever a page has [data-today]. Without this the regular week still shows.
const source = document.querySelector('#hours');
if (source) {
  const { week, special } = JSON.parse(source.textContent);
  const denver = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' });
  const clock = (h) => (h === 12 ? '12pm' : h > 12 ? h - 12 + 'pm' : h + 'am');
  const on = (day) => special.find((s) => day >= s.from && day <= s.to) || week[new Date(day).getUTCDay()];
  const show = () => {
    const now = Object.fromEntries(denver.formatToParts().map((p) => [p.type, p.value]));
    const today = [now.year, now.month, now.day].join('-');
    let word = 'Open today', line = '';
    const t = on(today);
    if (t.open && +now.hour < t.close) line = clock(t.open) + ' to ' + clock(t.close);
    else {
      word = t.open ? 'Closed now' : 'Closed today';
      for (let i = 1; i < 15 && !line; i++) {
        const next = new Date(Date.parse(today) + i * 864e5).toISOString().slice(0, 10), h = on(next);
        if (h.open) line = 'Opens ' + (i === 1 ? 'tomorrow' : week[new Date(next).getUTCDay()].day) + ' at ' + clock(h.open);
      }
    }
    for (const el of document.querySelectorAll('[data-today]')) {
      const strong = document.createElement('strong');
      strong.textContent = line;
      el.replaceChildren(word + ' ', strong);
    }
    for (const el of document.querySelectorAll('[data-special]')) el.hidden = today > el.dataset.special;
    const day = week[new Date(today).getUTCDay()].day;
    for (const row of document.querySelectorAll('[data-day]')) row.classList.toggle('now', row.dataset.day === day && !special.includes(t));
  };
  show();
  setInterval(show, 60000);
}
