// Astro integration (security review, finding 4): after the build, every
// link that leaves the site carries rel="noopener noreferrer", whether it
// came from a component, a settings file or CMS Markdown. Existing rel
// values are kept and extended.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const EXTERNAL = /^https?:\/\//i;
const OWN = /^https?:\/\/(www\.)?efaa\.org(\/|$)/i;

export function addRel(html) {
  return html.replace(/<a\b([^>]*?)\shref="([^"]+)"([^>]*)>/gi, (tag, before, href, after) => {
    if (!EXTERNAL.test(href) || OWN.test(href)) return tag;
    const attrs = before + after;
    const m = attrs.match(/\srel="([^"]*)"/i);
    if (m) {
      const set = new Set(m[1].split(/\s+/).filter(Boolean));
      set.add('noopener');
      set.add('noreferrer');
      return tag.replace(m[0], ` rel="${[...set].join(' ')}"`);
    }
    return tag.replace(/>$/, ' rel="noopener noreferrer">');
  });
}

export default function outboundRel() {
  return {
    name: 'efaa-outbound-rel',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = fileURLToPath(dir);
        const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
        let n = 0;
        for (const f of walk(root).filter((f) => f.endsWith('.html'))) {
          const s = fs.readFileSync(f, 'utf8');
          const out = addRel(s);
          if (out !== s) { fs.writeFileSync(f, out); n++; }
        }
        console.log(`[efaa-outbound-rel] rel="noopener noreferrer" on external links in ${n} pages`);
      },
    },
  };
}
