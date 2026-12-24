#!/usr/bin/env node
// Fail build if any declared text or UI color pair falls below WCAG AA.
const colors = {
  blue: '#105378',
  deep: '#0a3650',
  ice: '#e3f2fa',
  sky: '#6ec1e4',
  green: '#a0ce4e',
  ink: '#1d252c',
  muted: '#3c4c57',
  paper: '#faf9f5',
  white: '#ffffff',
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
  ['white', 'blue', 4.5],
  ['ice', 'blue', 4.5],
  ['white', 'deep', 4.5],
  ['ice', 'deep', 4.5],
  ['sky', 'deep', 4.5],
  ['green', 'deep', 4.5],
  ['ink', 'paper', 4.5],
  ['blue', 'paper', 4.5],
  ['muted', 'paper', 4.5],
  ['ink', 'ice', 4.5],
  ['deep', 'ice', 4.5],
  ['blue', 'ice', 4.5],
  ['ink', 'green', 4.5],
  ['ink', 'sky', 4.5],
  ['green', 'blue', 3.0], // UI accent underline / button border against CTRC blue
  ['sky', 'blue', 3.0],   // UI icon accents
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
