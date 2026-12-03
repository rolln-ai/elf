// SafeHouse Denver's own hero photograph ("I'M A SURVIVOR."), fetched at
// original resolution from their site and self-hosted. The lettering is part
// of the picture. Two renditions: the full frame for wide screens, and the
// centre 2000px of the width for phones, so the whole phrase fits at 390px
// (docs/v2/art-direction-v2.md, "Hero").
import { getImage } from 'astro:assets';
import src from '../assets/hero/im-a-survivor.png';

const WIDE = [960, 1280, 1600, 1920, 2500];
const PHONE = [480, 780, 1170];
const PHONE_RATIO = 1073 / 2000;
export const PHONE_MEDIA = '(max-width: 699px)';
export const WIDE_MEDIA = '(min-width: 700px)';

type Format = 'avif' | 'webp';
const quality = { avif: 55, webp: 72 } as const;

async function set(format: Format, phone: boolean) {
  const out = await Promise.all(
    (phone ? PHONE : WIDE).map(async (w) => {
      const img = await getImage(phone ? { src, format, width: w, height: Math.round(w * PHONE_RATIO), fit: 'cover', position: 'center', quality: quality[format] } : { src, format, width: w, quality: quality[format] });
      return { w, url: img.src };
    }),
  );
  return { srcset: out.map((o) => `${o.url} ${o.w}w`).join(', '), fallback: out[1].url };
}

export async function heroSources() {
  const [wideAvif, wideWebp, phoneAvif, phoneWebp] = await Promise.all([set('avif', false), set('webp', false), set('avif', true), set('webp', true)]);
  return { wideAvif, wideWebp, phoneAvif, phoneWebp };
}
