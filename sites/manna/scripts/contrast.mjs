#!/usr/bin/env node
// Fail build if any declared text or UI color pair falls below WCAG AA.
const colors = {
  orange: '#FA9D1C',
  crimson: '#970F3F',
  deep: '#5E0A27',
  olive: '#4F5210',
  cream: '#FBF6EC',
  ink: '#1F1A17',
  white: '#FFFFFF',
};

const lum = (hex) => {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((x) => {
      const c = parseInt(x, 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a, b) => {
  const l1 = lum(colors[a]);
  const l2 = lum(colors[b]);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

const pairs = [
  ['ink', 'cream', 4.5],       // body text
  ['crimson', 'cream', 4.5],   // headings, links, outline buttons on cream
  ['deep', 'cream', 4.5],
  ['ink', 'white', 4.5],
  ['crimson', 'white', 4.5],
  ['white', 'crimson', 4.5],   // crimson buttons
  ['white', 'deep', 4.5],      // deep buttons, footer
  ['cream', 'deep', 4.5],      // menu text on deep crimson
  ['orange', 'deep', 4.5],     // leaders and "no cost" on deep crimson
  ['deep', 'orange', 4.5],     // titles and gift amounts on orange
  ['ink', 'orange', 4.5],      // body text and orange buttons
  ['white', 'olive', 4.5],     // garden field
  ['cream', 'olive', 4.5],
  ['orange', 'olive', 3.0],    // leaders on olive (large display text and dots only)
  ['crimson', 'orange', 3.0],  // hero leader dots on orange (non-text)
];

let failed = 0;
for (const [fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  if (r < min) {
    console.error(`FAIL contrast: ${fg} on ${bg} = ${r.toFixed(2)}:1 (min ${min}:1)`);
    failed++;
  }
}
if (failed) process.exit(1);
console.log(`contrast: all ${pairs.length} color pairs pass WCAG AA.`);
