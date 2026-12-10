// Counts the words a visitor can see on a built page (default: the home page),
// header, footer, and preview note included. Visually hidden text, alt text,
// the phone menu's closed panel, and event rows that are not yet shown are not counted.
//   node scripts/words.mjs [path]
import fs from 'node:fs';
const root = '.vercel/output/static';
const p = process.argv[2] || '/';
const file = p === '/' ? `${root}/index.html` : [`${root}${p}/index.html`, `${root}${p}.html`].find((f) => fs.existsSync(f));
let html = fs.readFileSync(file, 'utf8').replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
html = html.replace(/<span class="vh">[\s\S]*?<\/span>/g, ' '); // screen reader copies of tile lines
html = html.replace(/<span class="t"[^>]*>([^<]*)<\/span>/g, '$1'); // letter tiles back into words
html = html.replace(/<ul class="menu__panel">[\s\S]*?<\/ul>/, ' '); // closed until opened
html = html.replace(/<a class="skip"[\s\S]*?<\/a>/, ' ');
html = html.replace(/<li class="later"[\s\S]*?<\/li>/g, ' '); // rows held back until earlier dates pass
html = html.replace(/<p class="rows__none"[^>]*hidden[^>]*>[\s\S]*?<\/p>/g, ' '); // shown only when no dates are left
const part = (re) => (html.match(re)?.[0] ?? '');
const count = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
const total = count(html);
const header = count(part(/<header[\s\S]*?<\/header>/));
const footer = count(part(/<footer[\s\S]*?<\/footer>/));
const dock = count(part(/<nav class="dock"[\s\S]*?<\/nav>/));
console.log(`words on ${p}: ${total} (header ${header}, main ${total - header - footer - dock}, footer with the preview note ${footer}, phone dock ${dock})`);
