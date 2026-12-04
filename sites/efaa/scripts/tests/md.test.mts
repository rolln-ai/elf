// node --test scripts/tests/  (Node 24 runs TypeScript directly)
// The payloads from docs/security-review.md, finding 1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { md, mdInline, safeHref } from '../../src/lib/md.ts';

const noHandlers = (html: string) => assert.doesNotMatch(html, /\son[a-z]+\s*=\s*["']/i, html);

test('javascript: and data: links render as text', () => {
  for (const p of ['[a](javascript:alert(1))', '[a](JaVaScRiPt:alert(1))', '[a](data:text/html,<script>alert(1)</script>)', '[a](vbscript:x)']) {
    const html = md(p);
    assert.doesNotMatch(html, /href="(javascript|data|vbscript):/i, html);
    assert.match(html, />?a<?/);
  }
});

test('quotes in link destinations and titles cannot break out of the attribute', () => {
  const a = md('[a](<x" onmouseover="alert(1)" y=">)');
  noHandlers(a);
  const b = md('[a](/ok "t\\" onmouseover=\\"alert(1)")');
  noHandlers(b);
  assert.match(b, /title="t&quot; onmouseover=&quot;alert\(1\)"/);
});

test('image src is escaped and limited to site paths and https', () => {
  noHandlers(md('![a](<x" onerror="alert(1)>)'));
  assert.doesNotMatch(md('![a](javascript:alert(1))'), /<img/);
  assert.doesNotMatch(md('![a](http://example.com/x.png)'), /<img/);
  assert.match(md('![a "b](/media/x.webp)'), /<img src="\/media\/x\.webp" alt="a &quot;b"/);
});

test('raw HTML is escaped', () => {
  const html = md('<iframe src="https://x"></iframe><img src=x onerror=alert(1)>');
  assert.doesNotMatch(html, /<iframe|<img/);
});

test('allowed links keep working, external ones get noopener noreferrer', () => {
  assert.match(mdInline('[x](https://example.org/a?b=1&c=2)'), /href="https:\/\/example\.org\/a\?b=1&amp;c=2" rel="noopener noreferrer"/);
  assert.match(mdInline('[x](/get-help/)'), /href="\/get-help\/"/);
  assert.doesNotMatch(mdInline('[x](/get-help/)'), /rel=/);
  assert.match(mdInline('[x](tel:303-442-3042)'), /href="tel:303-442-3042"/);
  assert.match(mdInline('[x](mailto:info@efaa.org)'), /href="mailto:info@efaa.org"/);
  assert.equal(safeHref('//evil.example/'), null);
});
