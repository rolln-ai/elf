#!/usr/bin/env node
// Fail build if any declared text or UI color pair falls below WCAG AA.
import fs from 'node:fs';
const colors = { yellow: '#ffc61a', paper: '#fffaf0', red: '#840000', ink: '#1a1014' };
// Each show's wall comes from shows.json, and menu, words, and links stand on it.
for (const s of JSON.parse(fs.readFileSync('src/content/shows.json', 'utf8'))) if (s.wall) colors[s.id] = s.wall;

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
  ['ink', 'paper', 4.5], ['ink', 'yellow', 4.5], ['paper', 'red', 4.5], ['paper', 'ink', 4.5], ['yellow', 'ink', 4.5],
  ['ink', 'yellow', 4.5], ['red', 'paper', 3], ['yellow', 'red', 3],
  ...Object.keys(colors).slice(4).map((wall) => ['ink', wall, 4.5]),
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
