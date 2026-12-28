// Screenshots for opus-2 and astra-2. Serve sites/picketwire on port 8828, then run from the repo root.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.cwd() + '/package.json')('playwright');
const b = await chromium.launch(), B = 'http://127.0.0.1:8828/concepts/', D = 'sites/picketwire/concepts/';
const J = [['desktop-first', 1440, 900, 1, ''], ['desktop-full', 1440, 900, 1, '', 1], ['mobile-first', 390, 844, 2, ''], ['mobile-full', 390, 844, 1, '', 1]];
const X = { 'opus-2': [['state-1-photos', '#show/les-miserables'], ['state-2-tickets', '#tickets'], ['state-3-get-involved', '#join']], 'astra-2': [['state-1-see-a-show', '#shows'], ['state-2-get-involved', '#join'], ['state-3-on-stage', '#show/les-miserables']] };
await Promise.all(Object.keys(X).map(async (k) => {
  for (const [n, w, h, s, hash, full] of [...J, ...X[k].map(([n, x]) => [n, 1440, 900, 1, x])]) {
    const g = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: s, reducedMotion: 'reduce' })).newPage();
    // the full-page shots of The Same Chair use its longest view, because its home fits one screen
    await g.goto(B + k + '/' + (full && k === 'astra-2' ? '#shows' : hash)); await g.waitForTimeout(1200);
    if (n.includes('get-involved')) for (const j of ['carpenters', 'painters']) await g.getByRole('button', { name: j, exact: true }).click();
    await g.screenshot({ path: `${D}${k}/screens/${n}.png`, fullPage: !!full }); await g.close();
  }
}));
await b.close();
