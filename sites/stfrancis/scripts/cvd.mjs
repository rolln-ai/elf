// Color-vision check. Lays an SVG color-matrix filter over a page to simulate
// protanopia, deuteranopia, or tritanopia (the matrices are the widely used
// full-dichromacy ones from Machado, Oliveira, and Fernandes, 2009), and
// computes how the brand colors separate under each.
//   node scripts/cvd.mjs            prints the lightness and contrast table
// scripts/shoot.mjs --cvd <kind> uses cvdFilter for screenshots.
export const MATRICES = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
};
const M = MATRICES;
/** Runs in the page: adds the filter to <html>. */
export function cvdFilter(kind) {
  const M = {
    protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
    deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
    tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
  }[kind];
  const m = `${M[0]} ${M[1]} ${M[2]} 0 0 ${M[3]} ${M[4]} ${M[5]} 0 0 ${M[6]} ${M[7]} ${M[8]} 0 0 0 0 0 1 0`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="cvd" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${m}"/></filter></svg>`;
  document.documentElement.style.filter = `url("data:image/svg+xml,${encodeURIComponent(svg)}#cvd")`;
}

// ---- the table ----
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const rgb = (hex) => [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const sim = (c, m) => [0, 1, 2].map((r) => Math.min(1, Math.max(0, m[r * 3] * c[0] + m[r * 3 + 1] * c[1] + m[r * 3 + 2] * c[2])));
const lstar = (y) => (y <= 216 / 24389 ? (y * 24389) / 27 : 116 * Math.cbrt(y) - 16);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

if (import.meta.url === `file://${process.argv[1]}`) {
  const fs = await import('node:fs');
  const css = fs.readFileSync('src/styles/tokens.css', 'utf8');
  const hex = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))[1];
  const colors = { green: hex('green'), orange: hex('orange'), teal: hex('teal'), night: hex('night'), awning: hex('awning'), morning: hex('morning'), paper: hex('paper') };
  const pairs = [['green', 'orange'], ['green', 'teal'], ['orange', 'teal'], ['orange', 'awning'], ['orange', 'morning'], ['green', 'morning'], ['green', 'paper'], ['night', 'orange'], ['night', 'teal']];
  const views = { 'full color vision': [1, 0, 0, 0, 1, 0, 0, 0, 1], ...M };
  console.log('| Pair | ' + Object.keys(views).join(' | ') + ' |');
  console.log('| --- | ' + Object.keys(views).map(() => '---').join(' | ') + ' |');
  let worst = Infinity;
  for (const [a, b] of pairs) {
    const cells = Object.values(views).map((m) => {
      const ya = lum(sim(rgb(colors[a]), m)), yb = lum(sim(rgb(colors[b]), m));
      const r = ratio(ya, yb);
      if (['green,orange', 'green,teal'].includes(`${a},${b}`)) worst = Math.min(worst, r);
      return `${r.toFixed(2)}:1 (L* ${lstar(ya).toFixed(0)} and ${lstar(yb).toFixed(0)})`;
    });
    console.log(`| ${a} and ${b} | ${cells.join(' | ')} |`);
  }
  console.log(`\nGreen against orange and green against teal never fall under ${worst.toFixed(2)}:1 in any simulation, so they differ by lightness, not by hue alone.`);
  if (worst < 3) { console.error('cvd: green and an accent come within 3:1 of each other'); process.exit(1); }
}
