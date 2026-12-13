// Counts the words a visitor can see on a built page (default: the home page),
// header, footer, and preview note included. Visually hidden text, alt text,
// the skip link, the closed menu, and lines that stay hidden are not counted.
// The phone call bar repeats the header's phone number, so it is reported
// apart: a visitor sees the header's number or the bar, never both.
//   node scripts/words.mjs [path]
import fs from 'node:fs';
const root = '.vercel/output/static';
const p = process.argv[2] || '/';
const file = `${root}${p.replace(/\/$/, '')}/index.html`;
let html = fs.readFileSync(file, 'utf8').replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
html = html.replace(/<span class="visually-hidden">[\s\S]*?<\/span>/g, ' ');
html = html.replace(/<div class="menu-panel">[\s\S]*?<\/details>/, '</details>'); // closed until opened
html = html.replace(/<a class="skip-link"[\s\S]*?<\/a>/, ' ');
html = html.replace(/<(span|p)[^>]*\shidden[^>]*>[\s\S]*?<\/\1>/g, ' '); // shown only by the script
const part = (re) => (html.match(re)?.[0] ?? '');
const count = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const total = count(html);
const header = count(part(/<header[\s\S]*?<\/header>/));
const footer = count(part(/<footer[\s\S]*?<\/footer>/));
const dock = count(part(/<aside class="callbar-wrap[\s\S]*?<\/aside>/));
console.log(`words on ${p}: ${total - dock} at desktop widths (header ${header}, main ${total - header - footer - dock}, footer with the preview note ${footer}); the phone call bar adds ${dock} on phones, where the header's number is hidden`);
