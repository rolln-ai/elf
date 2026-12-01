import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getOpenDays, getTotals, fmtCompact, fmtUsd, longDateFor, DAYS_IN_MONTH, type DayEntry } from '../../lib/days';
import { render, h, shelfSvg, skySvg, C } from '../../lib/og';

export const getStaticPaths = (async () => {
  const days = await getOpenDays();
  return [
    { params: { path: 'home' }, props: { kind: 'home' as const } },
    ...days.map((d) => ({ params: { path: `days/${d.slug}` }, props: { kind: 'day' as const, d } })),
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
  const buf = await sharp(path).resize({ width: 560, height: 350, fit: 'cover', position: 'top' }).jpeg({ quality: 78 }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const footer = (text: string) =>
  h('div', { position: 'absolute', left: 64, bottom: 34, fontFamily: 'Atkinson', fontSize: 22, color: C.frost, letterSpacing: 2 }, text);

export const GET: APIRoute<Props> = async ({ props }) => {
  const bg = h('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }, undefined, { src: skySvg(props.kind === 'home'), width: 1200, height: 630 });

  if (props.kind === 'home') {
    const t = await getTotals();
    const line =
      t.published > 0
        ? `${t.published} of ${DAYS_IN_MONTH} unwrapped · ${fmtCompact(t.tokens)} tokens · ${fmtUsd(t.usd)} at list price`
        : 'One gift a day, December 1–31, 2026';
    const png = await render(
      h('div', { width: 1200, height: 630, position: 'relative', fontFamily: 'Atkinson', color: C.paper, background: C.night1 }, [
        bg,
        h('div', { position: 'absolute', left: 64, top: 56, flexDirection: 'column' }, [
          h('div', { fontSize: 24, letterSpacing: 4, color: C.frost, fontWeight: 700 }, 'DECEMBER 2026 · DENVER'),
          h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: 164, lineHeight: 0.95, marginTop: 14, letterSpacing: -4 }, 'Elf Day'),
          h('div', { fontFamily: 'Fraunces', fontWeight: 600, fontSize: 46, color: C.glow, marginTop: 14, width: 760, lineHeight: 1.1 }, '31 Denver nonprofit websites, rebuilt as gifts'),
          h('div', { fontSize: 26, color: C.frost, marginTop: 22 }, line),
        ]),
        h('img', { position: 'absolute', right: 0, bottom: 20, width: 520, height: 210 }, undefined, { src: shelfSvg(520, 2), width: 520, height: 210 }),
        footer('ELF.ROLLN.AI'),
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
  const nameSize = name.length > 26 ? 64 : name.length > 16 ? 80 : 104;

  const png = await render(
    h('div', { width: 1200, height: 630, position: 'relative', fontFamily: 'Atkinson', color: C.paper, background: C.night1 }, [
      bg,
      h('div', { position: 'absolute', left: 64, top: 64, width: shot ? 560 : 1000, flexDirection: 'column' }, [
        h('div', { alignItems: 'center' }, [
          h('div', { flexDirection: 'column', alignItems: 'center', background: '#fffaf0', color: C.ink, borderRadius: 8, padding: '10px 18px 12px', transform: 'rotate(-4deg)' }, [
            h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: 64, lineHeight: 1 }, String(d.day)),
            h('div', { fontSize: 16, letterSpacing: 3, fontWeight: 700 }, 'DEC'),
          ]),
          h('div', { marginLeft: 24, flexDirection: 'column', fontSize: 24, letterSpacing: 3, color: C.frost, fontWeight: 700, lineHeight: 1.3 }, [
            h('div', {}, 'ELF DAY'),
            h('div', { color: C.glow }, longDateFor(d.day).toUpperCase()),
          ]),
        ]),
        h('div', { fontFamily: 'Fraunces', fontWeight: 800, fontSize: nameSize, lineHeight: 0.98, marginTop: 34, letterSpacing: -2 }, name),
        h('div', { marginTop: 26, alignItems: 'center' }, [
          h('div', { background: published ? C.candle : 'rgba(255,197,97,0.16)', color: published ? C.ink : C.glow, borderRadius: 999, padding: '8px 20px', fontSize: 26, fontWeight: 700 }, stat),
        ]),
      ]),
      ...(shot
        ? [
            h('div', { position: 'absolute', right: 56, top: 120, width: 520, height: 345, flexDirection: 'column', borderRadius: 14, overflow: 'hidden', background: '#fff', transform: 'rotate(3deg)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', borderTop: '14px solid #d9d4cc' }, [
              h('img', { width: 520, height: 331, objectFit: 'cover' }, undefined, { src: shot, width: 520, height: 331 }),
            ]),
            h('div', { position: 'absolute', right: 70, top: 92, background: published ? C.candle : C.night0, color: published ? C.ink : C.paper, padding: '6px 16px', borderRadius: 999, fontSize: 20, fontWeight: 700, letterSpacing: 2 }, published ? 'AFTER' : 'BEFORE'),
          ]
        : []),
      footer('ELF.ROLLN.AI'),
    ])
  );
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
