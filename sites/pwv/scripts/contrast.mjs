#!/usr/bin/env node
// Fail build if any declared text or UI color pair falls below WCAG AA.
const colors = { forest: '#174314', gold: '#D4BC4E', ink: '#252525', cream: '#F6EFDC', white: '#FFFFFF' };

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
  ['ink', 'gold', 4.5],      // text on gold pages
  ['forest', 'gold', 4.5],   // headings, links, and rules on gold
  ['ink', 'cream', 4.5],     // text on reading pages
  ['forest', 'cream', 4.5],
  ['cream', 'forest', 4.5],  // text on forest sections
  ['gold', 'forest', 4.5],   // headings, links, and buttons on forest
  ['white', 'forest', 4.5],  // solid buttons
  ['white', 'ink', 4.5],     // solid buttons, hovered
  ['ink', 'white', 4.5],     // form fields
  ['forest', 'white', 3.0],  // field borders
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
