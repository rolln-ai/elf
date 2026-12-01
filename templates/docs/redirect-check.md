# Redirect and link check: {site name}

- Preview tested: {https://…}
- Run at: {date and time, America/Denver}
- Command: `node scripts/check-redirects.mjs docs/url-map.csv https://…`
- Result: {N} old paths checked. {a} kept (200), {b} single-hop 301s landing on 200, {c} intentional 410s. 0 404s, 0 chains.

## Rules the check enforces

1. Every `kept` path returns **200** with no redirect.
2. Every `301` path returns **301** (or 308) whose `Location` is the exact `new_path` in the map, and that target returns **200** with no further redirect. One hop only.
3. Every `410` path returns **410**.
4. No path redirects to `/` unless the map says the old path *was* the homepage.
5. Requests are made with redirects disabled so chains and loops are visible.

## Script sketch

```js
// scripts/check-redirects.mjs <url-map.csv> <base-url>
import { readFile } from 'node:fs/promises';
const [mapFile, base] = process.argv.slice(2);
const rows = (await readFile(mapFile, 'utf8')).trim().split('\n').slice(1).map((l) => l.split(','));
const get = (p) => fetch(new URL(p, base), { redirect: 'manual' });
let bad = 0;
for (const [oldPath, status, newPath] of rows) {
  const r = await get(oldPath);
  let ok = false;
  if (status === 'kept') ok = r.status === 200;
  if (status === '410') ok = r.status === 410;
  if (status === '301') {
    const loc = new URL(r.headers.get('location') ?? '', base);
    const t = await get(loc.pathname + loc.search);
    ok = [301, 308].includes(r.status) && loc.pathname === newPath && t.status === 200 && newPath !== '/' ;
  }
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${status.padEnd(4)} ${oldPath} -> ${r.status} ${r.headers.get('location') ?? ''}`);
}
process.exit(bad ? 1 : 0);
```

(Allow `/` as a 301 target only for rows whose old path was itself a homepage variant, such as `/index.php`.)

## Output

```
{paste the full run here}
```
