import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { readdir, readFile } from 'node:fs/promises';
import { isAbsolute, join, relative } from 'node:path';
import { getOpenDays, getTotals, fmtCompact, fmtUsd, longDateFor, homeOgPath, dayOgPath, DAYS_IN_MONTH, type DayEntry } from '../../lib/days';
import { render, h, shelfSvg, wallSvg, windowSvg, C } from '../../lib/og';

export const getStaticPaths = (async () => {
  const days = await getOpenDays();
  // File names carry a hash of the card's data (see ogKey in lib/days.ts).
  return [
    { params: { path: homeOgPath(await getTotals()) }, props: { kind: 'home' as const } },
    ...days.map((d) => ({ params: { path: dayOgPath(d) }, props: { kind: 'day' as const, d } })),
  ];
}) satisfies GetStaticPaths;

type Props = { kind: 'home' } | { kind: 'day'; d: DayEntry };

const DAYS_DIR = join(process.cwd(), 'src/content/days');

/** Resolve a day's screenshot from its JSON source (content-layer images don't expose a file path). */
async function shotDataUri(slug: string, which: 'before' | 'after') {
  const files = (await readdir(DAYS_DIR)).filter((f) => f.endsWith('.json'));
  let rel: string | undefined;
  for (const f of files) {
    const raw = JSON.parse(await readFile(join(DAYS_DIR, f), 'utf8'));
    if (raw.slug === slug) rel = raw[which]?.src;
  }
  if (!rel) return undefined;
  const path = join(DAYS_DIR, rel);
  const within = relative(join(DAYS_DIR, slug), path);
  if (!within || within.startsWith('..') || isAbsolute(within)) {
    throw new Error(`${slug}: screenshot ${rel} must live in src/content/days/${slug}/`);
  }
  const buf = await sharp(path).resize({ width: 560, height: 350, fit: 'cover', position: 'top' }).jpeg({ quality: 78 }).toBuffer();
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
  const shot = (published && d.after ? await shotDataUri(d.slug, 'after') : undefined) ?? (await shotDataUri(d.slug, 'before'));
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
            h('div', { position: 'absolute', right: 56, top: 110, width: 520, height: 345, flexDirection: 'column', overflow: 'hidden', background: '#fff', transform: 'rotate(2deg)', border: `10px solid ${C.wood}`, boxShadow: '0 30px 50px rgba(0,0,0,0.6)' }, [
              h('img', { width: 500, height: 325, objectFit: 'cover' }, undefined, { src: shot, width: 500, height: 325 }),
            ]),
            h('div', { position: 'absolute', right: 80, top: 418, background: C.paper, color: C.ink, padding: '4px 14px', borderRadius: 3, fontSize: 22, fontWeight: 700 }, published ? 'After' : 'Before'),
          ]
        : []),
      h('div', { position: 'absolute', left: 48, top: 92, width: shot ? 548 : 1000, flexDirection: 'column', background: '#fffaf0', borderRadius: '0 10px 10px 0', padding: '34px 40px 36px 64px', transform: 'rotate(-1.5deg)', boxShadow: '0 24px 36px rgba(0,0,0,0.6)' }, [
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
