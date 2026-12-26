#!/usr/bin/env node
// Fail build if any declared text or UI color pair falls below WCAG AA.
const colors = {
  cream: '#FAF3E9',
  green: '#00563F',
  rust: '#8B3E26',
  ink: '#3A3A3A',
  blush: '#F2D2C0',
  marigold: '#E8AB26',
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
  ['ink', 'cream', 4.5],     // body text
  ['green', 'cream', 4.5],   // headings, outline buttons, menu
  ['rust', 'cream', 4.5],    // who each program is for
  ['ink', 'white', 4.5],     // form fields
  ['green', 'white', 3.0],   // field borders and the select arrow
  ['white', 'green', 4.5],   // buttons on cream
  ['cream', 'green', 4.5],   // text on the green field
  ['blush', 'green', 4.5],
  ['green', 'cream', 4.5],   // buttons on the green field
  ['cream', 'rust', 4.5],    // text on the rust field
  ['blush', 'rust', 4.5],
  ['rust', 'cream', 4.5],    // buttons on the rust field
  ['green', 'marigold', 3.0], // ink over marigold in the drawings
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
