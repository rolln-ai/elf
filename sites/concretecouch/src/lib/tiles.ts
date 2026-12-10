// Cuts a display line into letter tiles, so every letter can sit slightly
// askew, the way hand-set tiles do, and be pressed into place on scroll (see
// global.css). The real words stay in a visually hidden span for screen readers.
// This runs at build time, so the page needs no script for it.
// Seeded by the line itself (and 1100, for 1100 S. Royer St.), so the wall
// looks the same on every build.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function tiles(text: string, colors: string[] = [], loose = false): string {
  let seed = 1100;
  for (const ch of text) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  let html = `<span class="vh">${esc(words.join(' '))}</span><span aria-hidden="true">`;
  words.forEach((word, w) => {
    const color = colors[w] ? `;color:var(--${colors[w]})` : '';
    if (w) html += ' ';
    html += '<span class="w">';
    for (const ch of word) {
      const rest = (rnd() * 5 - 2.5).toFixed(2); // resting tilt, degrees
      const drop = (rnd() * 0.07 - 0.035).toFixed(3); // resting nudge, em
      const tilt = (rnd() * 44 - 22).toFixed(1); // tilt while still loose
      const lx = (rnd() * 0.5 - 0.25).toFixed(2);
      const ly = (-0.25 - rnd() * 0.45).toFixed(2);
      const wait = (rnd() * 9).toFixed(1); // stagger, percent of the scroll range
      const start = loose ? `;--r0:${tilt}deg;--x0:${lx}em;--y0:${ly}em;--d:${wait}%` : '';
      html += `<span class="t" style="--r:${rest}deg;--y:${drop}em${start}${color}">${esc(ch)}</span>`;
    }
    html += '</span>';
  });
  return html + '</span>';
}
