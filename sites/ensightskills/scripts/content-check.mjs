// Content safety check (security review M-1). Runs before `astro build` and
// fails the build when editor-controlled files could run script on the site's
// own origin, where Decap keeps each editor's GitHub token.
//
// 1. src/content/**: no <script>, <iframe>, <object>, <embed>, <form>, or
//    <style> tags, no on…= event attributes, and no javascript: or
//    data:text/html URLs.
// 2. public/media/uploads/ (Decap's media folder): images and PDFs only, and
//    each file must start with the matching file signature.
// 3. public/wp-content/ (migrated WordPress files): no HTML, SVG, XML, or
//    script files.
import { readdir, readFile } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const problems = [];

async function* walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const rules = [
  [/<\s*(script|iframe|object|embed|form|style|base|meta|link)\b/i, 'tag'],
  [/<[^>]*\son[a-z]+\s*=/i, 'event attribute'],
  [/javascript\s*:/i, 'javascript: URL'],
  [/data\s*:\s*text\/html/i, 'data:text/html URL'],
];
for await (const f of walk(join(root, 'src/content'))) {
  if (!/\.(md|mdx|json|ya?ml)$/i.test(f)) continue;
  const text = await readFile(f, 'utf8');
  text.split('\n').forEach((line, i) => {
    for (const [re, what] of rules) {
      const m = line.match(re);
      if (m) problems.push(`${relative(root, f)}:${i + 1}: ${what} "${m[0].slice(0, 40)}"`);
    }
  });
}

// File signatures for the upload folder.
const sig = {
  '.jpg': [[0xff, 0xd8, 0xff]], '.jpeg': [[0xff, 0xd8, 0xff]],
  '.png': [[0x89, 0x50, 0x4e, 0x47]],
  '.gif': [[0x47, 0x49, 0x46, 0x38]],
  '.webp': [[0x52, 0x49, 0x46, 0x46]],
  '.avif': [[0, 0, 0], 'ftyp'],
  '.pdf': [[0x25, 0x50, 0x44, 0x46, 0x2d]],
};
const starts = (buf, bytes) => bytes.every((b, i) => buf[i] === b);
for await (const f of walk(join(root, 'public/media/uploads'))) {
  const name = relative(root, f);
  if (/(^|\/)\.gitkeep$/.test(f)) continue;
  const ext = extname(f).toLowerCase();
  if (!sig[ext]) { problems.push(`${name}: only images (jpg, png, gif, webp, avif) and PDFs may be uploaded`); continue; }
  const buf = (await readFile(f)).subarray(0, 16);
  const [bytes, box] = sig[ext];
  const ok = box ? buf.subarray(4, 8).toString('latin1') === box : starts(buf, bytes);
  if (!ok) problems.push(`${name}: the file is not really a ${ext.slice(1).toUpperCase()}`);
}

for await (const f of walk(join(root, 'public/wp-content'))) {
  if (/\.(html?|xhtml|svgz?|xml|xsl|js|mjs|php)$/i.test(f)) problems.push(`${relative(root, f)}: HTML, SVG, XML, and script files are not allowed in uploads`);
}

if (problems.length) {
  console.error(`content-check: ${problems.length} problem(s)\n` + problems.map((p) => '  ' + p).join('\n'));
  process.exit(1);
}
console.log('content-check: content and uploads are clean');
