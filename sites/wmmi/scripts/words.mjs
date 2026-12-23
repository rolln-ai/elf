// Counts the words a visitor can see on a built page (default: the home page),
// header, footer, and preview note included. Visually hidden text, alt text,
// the skip link, the closed phone menu, and lines that stay hidden are not
// counted.
//   node scripts/words.mjs [path]
import fs from 'node:fs';
const root = '.vercel/output/static';
const p = process.argv[2] || '/';
const file = p.endsWith(".html") ? `${root}${p}` : `${root}${p.replace(/\/$/, "")}/index.html`;
let html = fs.readFileSync(file, 'utf8').replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
html = html.replace(/<(span|legend) class="sr">[\s\S]*?<\/\1>/g, ' ');
html = html.replace(/<details[^>]*\shidden[^>]*>[\s\S]*?<\/details>/g, ' '); // dates shown only once others pass
html = html.replace(/<details class="menu[\s\S]*?<\/details>/g, ' '); // the closed menu
html = html.replace(/<div class="info">[\s\S]*?<\/div>/g, ' '); // inside a closed date
html = html.replace(/<aside class="dock[\s\S]*?<\/aside>/g, ' '); // the phone dock repeats the first screen's number and the header's Get help
html = html.replace(/<a class="skip"[\s\S]*?<\/a>/, ' ');
html = html.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
html = html.replace(/<(span|p|li|div)[^>]*\shidden[^>]*>[\s\S]*?<\/\1>/g, ' '); // shown only by the script
const part = (re) => (html.match(re)?.[0] ?? '');
const count = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const total = count(html);
const header = count(part(/<header[\s\S]*?<\/header>/));
const footer = count(part(/<footer[\s\S]*?<\/footer>/));
console.log(`words on ${p}: ${total} (header ${header}, main ${total - header - footer}, footer with the preview note ${footer})`);
// The home page stays under about 450 words (build task).
if (!process.argv[2] && total > 450) { console.log('words: the home page is over 450 words'); process.exit(1); }
