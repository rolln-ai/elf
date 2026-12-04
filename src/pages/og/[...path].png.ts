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

// Phone first screens (390×844) are the share card's screenshots: on both
// the old site and the rebuild the whole headline fits in that first screen,
// so neither side is sliced through its type (a 50/50 split of the desktop
// shot cut the rebuild's headline down to one letter).
const PW = 236;
const PH = 511; // 390×844 at 236 px wide

async function phoneDataUri(slug: string, phase: 'before' | 'after') {
  const file = join(process.cwd(), capturePath(slug, phase, 'mobile', 'first'));
  if (!existsSync(file)) return undefined;
  const buf = await sharp(file).resize({ width: PW * 2, height: PH * 2, fit: 'cover', position: 'top' }).jpeg({ quality: 82 }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const chip = (text: string, bg: string) =>
  h('div', { position: 'absolute', left: 14, bottom: 14, background: bg, color: C.ink, padding: '4px 14px', borderRadius: 3, fontSize: 24, fontWeight: 700, boxShadow: '0 4px 10px rgba(0,0,0,0.35)' }, text);

/** A phone-shaped wooden frame holding one capture, with its Before/After chip. */
const phone = (src: string, label: string, chipBg: string, left: number, top: number, rotate: number) =>
  h('div', { position: 'absolute', left, top, width: PW + 16, height: PH + 16, transform: `rotate(${rotate}deg)`, border: `8px solid ${C.wood}`, borderRadius: 28, overflow: 'hidden', background: '#fff', boxShadow: '0 28px 44px rgba(0,0,0,0.6)' }, [
    h('img', { width: PW, height: PH, objectFit: 'cover' }, undefined, { src, width: PW, height: PH }),
    chip(label, chipBg),
  ]);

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
          h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: 150, lineHeight: 0.86, letterSpacing: -4 }, 'Elf Days'),
          h('div', { fontFamily: 'Fraunces', fontWeight: 600, fontSize: 40, color: C.wine, marginTop: 16, lineHeight: 1.1 }, '31 Front Range nonprofit websites, rebuilt as gifts'),
          h('div', { fontSize: 22, fontWeight: 700, color: '#4a3523', marginTop: 14 }, 'December 2026, Colorado'),
        ]),
        h('div', { position: 'absolute', left: 64, top: 470, fontSize: 26, color: C.paperDim, width: 560 }, line),
        footer('elf.rolln.ai'),
      ])
    );
    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
  }

  const d = props.d;
  const published = d.status === 'published';
  const before = await phoneDataUri(d.slug, 'before');
  // The after appears as soon as its set exists (it is only captured from the final preview).
  const after = hasPhase(getCaptures(d.slug).after) ? await phoneDataUri(d.slug, 'after') : undefined;
  const stat =
    published && d.usage
      ? `${fmtCompact(d.usage.totalTokens)} tokens · ${fmtUsd(d.usage.usdEquivalent)} at list price`
      : published
        ? 'Unwrapped'
        : 'In the workshop now';
  const name = d.org.name;
  const nameSize = name.length > 26 ? 50 : name.length > 16 ? 64 : 84;

  const png = await render(
    h('div', { width: 1200, height: 630, position: 'relative', fontFamily: 'Atkinson', color: C.ink, background: C.wall }, [
      bg,
      ...(before ? [phone(before, 'Before', C.paper, 590, 44, -3)] : []),
      ...(before && after ? [phone(after, 'After', C.candle, 886, 44, 2.5)] : []),
      ...(before && !after
        ? [
            h('div', { position: 'absolute', left: 890, top: 230, width: 250, boxSizing: 'border-box', flexDirection: 'column', background: '#fffaf0', borderRadius: '0 8px 8px 0', padding: '22px 22px 24px 40px', transform: 'rotate(3deg)', boxShadow: '0 18px 28px rgba(0,0,0,0.55)' }, [
              h('div', { position: 'absolute', left: 14, top: 30, width: 14, height: 14, borderRadius: 7, background: C.wall }),
              h('div', { fontSize: 22, fontWeight: 700, color: C.inkSoft }, 'After'),
              h('div', { fontFamily: 'Fraunces', fontWeight: 600, fontSize: 32, lineHeight: 1.1, marginTop: 6 }, 'Still on the workbench'),
            ]),
          ]
        : []),
      h('div', { position: 'absolute', left: 36, top: 120, width: before ? 520 : 1000, boxSizing: 'border-box', flexDirection: 'column', background: '#fffaf0', borderRadius: '0 10px 10px 0', padding: '34px 36px 36px 64px', transform: 'rotate(-1.5deg)', boxShadow: '0 24px 36px rgba(0,0,0,0.6)' }, [
        h('div', { position: 'absolute', left: 22, top: 40, width: 18, height: 18, borderRadius: 9, background: C.wall }),
        h('div', { fontSize: 24, fontWeight: 700, color: C.inkSoft }, `Elf Days · ${longDateFor(d.day)}`),
        h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: nameSize, lineHeight: 0.98, marginTop: 18, letterSpacing: -2 }, name),
        h('div', { marginTop: 22, fontSize: 26, fontWeight: 700, color: published ? C.ink : C.cranberry }, stat),
        ...(after ? [h('div', { marginTop: 12, fontSize: 22, color: C.inkSoft }, 'Before and after, on a phone')] : []),
      ]),
      h('div', { position: 'absolute', left: 64, bottom: 30, fontSize: 22, fontWeight: 700, color: C.paperMute }, 'elf.rolln.ai'),
    ])
  );
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
