import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getOpenDays, getTotals, fmtCompact, fmtUsd, longDateFor, homeOgPath, dayOgPath, DAYS_IN_MONTH, type DayEntry } from '../../lib/days';
import { render, h, shelfSvg, wallSvg, windowSvg, C } from '../../lib/og';
import { capturePath, getCaptures, hasPhase } from '../../lib/captures';

export const getStaticPaths = (async () => {
  const days = await getOpenDays();
  // File names carry a hash of the card's data (see ogKey in lib/days.ts).
  return [
    { params: { path: homeOgPath(await getTotals()) }, props: { kind: 'home' as const } },
    ...days.map((d) => ({ params: { path: dayOgPath(d) }, props: { kind: 'day' as const, d } })),
  ];
}) satisfies GetStaticPaths;

type Props = { kind: 'home' } | { kind: 'day'; d: DayEntry };

const W = 500;
const H = 313; // 1440×900 first screen at 500 px wide

/**
 * The card's screenshot, from the day's captures: the desktop first screen.
 * With an after set (published days) it is split down the middle like the
 * slider at 50%: before on the left, after on the right, a candle seam between.
 */
async function shotDataUri(slug: string, split: boolean) {
  const file = (phase: 'before' | 'after') => join(process.cwd(), capturePath(slug, phase, 'desktop', 'first'));
  if (!existsSync(file('before'))) return undefined;
  const fit = (phase: 'before' | 'after') => sharp(file(phase)).resize({ width: W, height: H, fit: 'cover', position: 'top' }).toBuffer();
  let img = sharp(await fit('before'));
  if (split && existsSync(file('after'))) {
    const right = await sharp(await fit('after')).extract({ left: W / 2, top: 0, width: W / 2, height: H }).toBuffer();
    const seam = await sharp({ create: { width: 4, height: H, channels: 3, background: C.candle } }).png().toBuffer();
    img = sharp(await img.composite([{ input: right, left: W / 2, top: 0 }, { input: seam, left: W / 2 - 2, top: 0 }]).toBuffer());
  }
  const buf = await img.jpeg({ quality: 80 }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const footer = (text: string) =>
  h('div', { position: 'absolute', left: 64, bottom: 30, fontFamily: 'Atkinson', fontSize: 22, fontWeight: 700, color: C.paperMute }, text);

const frame = (w: number, h2: number, children: unknown, style: Record<string, unknown> = {}) =>
  h('div', { position: 'absolute', width: w, height: h2, border: `14px solid ${C.wood}`, borderBottomWidth: 0, borderRadius: '260px 260px 6px 6px', overflow: 'hidden', background: C.night, ...style }, children);

export const GET: APIRoute<Props> = async ({ props }) => {
  const bg = h('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }, undefined, { src: wallSvg(), width: 1200, height: 630 });

  if (props.kind === 'home') {
    const t = await getTotals();
    const line =
      t.published > 0
        ? `${t.published} of ${DAYS_IN_MONTH} unwrapped · ${fmtCompact(t.tokens)} tokens · ${fmtUsd(t.usd)} at list price`
        : 'One gift a day, December 1 to 31, 2026';
    const png = await render(
      h('div', { width: 1200, height: 630, position: 'relative', fontFamily: 'Atkinson', color: C.paper, background: C.wall }, [
        bg,
        frame(500, 400, h('img', { width: 472, height: 400 }, undefined, { src: windowSvg(472, 400), width: 472, height: 400 }), { right: 70, top: 56 }),
        h('img', { position: 'absolute', right: 40, top: 300, width: 560, height: 210 }, undefined, { src: shelfSvg(560, 2), width: 560, height: 210 }),
        h('div', { position: 'absolute', left: 64, top: 72, width: 560, flexDirection: 'column', background: C.kraft, color: C.ink, borderRadius: 8, padding: '30px 34px 26px', transform: 'rotate(-1.5deg)', boxShadow: '0 20px 30px rgba(0,0,0,0.6)' }, [
          h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: 150, lineHeight: 0.86, letterSpacing: -4 }, 'Elf Day'),
          h('div', { fontFamily: 'Fraunces', fontWeight: 600, fontSize: 40, color: C.wine, marginTop: 16, lineHeight: 1.1 }, '31 Denver nonprofit websites, rebuilt as gifts'),
          h('div', { fontSize: 22, fontWeight: 700, color: '#4a3523', marginTop: 14 }, 'December 2026, Denver'),
        ]),
        h('div', { position: 'absolute', left: 64, top: 470, fontSize: 26, color: C.paperDim, width: 560 }, line),
        footer('elf.rolln.ai'),
      ])
    );
    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
  }

  const d = props.d;
  const published = d.status === 'published';
  // Split before/after as soon as the after set exists (it is only captured from the final preview).
  const split = hasPhase(getCaptures(d.slug).after);
  const shot = await shotDataUri(d.slug, split);
  const stat =
    published && d.usage
      ? `${fmtCompact(d.usage.totalTokens)} tokens · ${fmtUsd(d.usage.usdEquivalent)} at list price`
      : published
        ? 'Unwrapped'
        : 'In the workshop now';
  const name = d.org.name;
  const nameSize = name.length > 26 ? 54 : name.length > 16 ? 68 : 88;

  const png = await render(
    h('div', { width: 1200, height: 630, position: 'relative', fontFamily: 'Atkinson', color: C.ink, background: C.wall }, [
      bg,
      ...(shot
        ? [
            h('div', { position: 'absolute', right: 40, top: 110, width: W + 20, height: H + 20, flexDirection: 'column', overflow: 'hidden', background: '#fff', transform: 'rotate(2deg)', border: `10px solid ${C.wood}`, boxShadow: '0 30px 50px rgba(0,0,0,0.6)' }, [
              h('img', { width: W, height: H, objectFit: 'cover' }, undefined, { src: shot, width: W, height: H }),
            ]),
            ...(split
              ? [
                  h('div', { position: 'absolute', right: 320, top: 404, background: C.paper, color: C.ink, padding: '4px 14px', borderRadius: 3, fontSize: 22, fontWeight: 700 }, 'Before'),
                  h('div', { position: 'absolute', right: 64, top: 414, background: C.candle, color: C.ink, padding: '4px 14px', borderRadius: 3, fontSize: 22, fontWeight: 700 }, 'After'),
                ]
              : [h('div', { position: 'absolute', right: 64, top: 414, background: C.paper, color: C.ink, padding: '4px 14px', borderRadius: 3, fontSize: 22, fontWeight: 700 }, 'Before')]),
          ]
        : []),
      h('div', { position: 'absolute', left: 40, top: 92, width: shot ? 500 : 1000, flexDirection: 'column', background: '#fffaf0', borderRadius: '0 10px 10px 0', padding: '34px 40px 36px 64px', transform: 'rotate(-1.5deg)', boxShadow: '0 24px 36px rgba(0,0,0,0.6)' }, [
        h('div', { position: 'absolute', left: 22, top: 40, width: 18, height: 18, borderRadius: 9, background: C.wall }),
        h('div', { fontSize: 24, fontWeight: 700, color: C.inkSoft }, `Elf Day · ${longDateFor(d.day)}`),
        h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: nameSize, lineHeight: 0.98, marginTop: 18, letterSpacing: -2 }, name),
        h('div', { marginTop: 22, fontSize: 26, fontWeight: 700, color: published ? C.ink : C.cranberry }, stat),
      ]),
      h('div', { position: 'absolute', left: 64, bottom: 30, fontSize: 22, fontWeight: 700, color: C.paperMute }, 'elf.rolln.ai'),
    ])
  );
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
