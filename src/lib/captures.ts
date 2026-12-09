import type { ImageMetadata } from 'astro';

// Before/after captures written by scripts/capture.mjs, found by file name:
//   src/content/days/<slug>/captures/<phase>-<device>-<frame>.webp
// plus captures.json (URL, time, viewport, size, SHA-256 per file).

export type Phase = 'before' | 'after';
export type Device = 'desktop' | 'mobile';
export type Frame = 'first' | 'full';

export interface CaptureMeta {
  phase: Phase;
  device: Device;
  frame: Frame;
  url: string;
  /** The site the capture shows, when `url` is an archive copy (e.g. a Wayback Machine snapshot). Labels use it. */
  displayUrl?: string;
  capturedAt: string;
  width: number;
  height: number;
  sha256: string;
}

export interface Shot {
  img: ImageMetadata;
  meta?: CaptureMeta;
}

export type PhaseSet = Partial<Record<Device, Partial<Record<Frame, Shot>>>>;

export interface DayCaptures {
  before?: PhaseSet;
  after?: PhaseSet;
  /** Short hash of every capture's SHA-256, for cache-busting share cards. */
  version: string;
}

const images = import.meta.glob<{ default: ImageMetadata }>('/src/content/days/*/captures/*.webp', { eager: true });
const manifests = import.meta.glob<{ default: { files: Record<string, CaptureMeta> } }>('/src/content/days/*/captures/captures.json', {
  eager: true,
});

const NAME = /\/src\/content\/days\/([a-z0-9-]+)\/captures\/(before|after)-(desktop|mobile)-(first|full)\.webp$/;

export function getCaptures(slug: string): DayCaptures {
  const manifest = manifests[`/src/content/days/${slug}/captures/captures.json`]?.default.files ?? {};
  const out: DayCaptures = { version: '' };
  const hashes: string[] = [];
  for (const [path, mod] of Object.entries(images)) {
    const m = path.match(NAME);
    if (!m || m[1] !== slug) continue;
    const [, , phase, device, frame] = m as unknown as [string, string, Phase, Device, Frame];
    const meta = manifest[`${phase}-${device}-${frame}.webp`];
    ((out[phase] ??= {})[device] ??= {})[frame] = { img: mod.default, meta };
    hashes.push(meta?.sha256 ?? path);
  }
  out.version = hashes.sort().join('').slice(0, 64);
  return out;
}

/** True when a phase has at least the desktop and mobile first screens. */
export const hasPhase = (set?: PhaseSet) => Boolean(set?.desktop?.first && set?.mobile?.first);

/** File-system path of a capture, for the share-card renderer. */
export const capturePath = (slug: string, phase: Phase, device: Device, frame: Frame) =>
  `src/content/days/${slug}/captures/${phase}-${device}-${frame}.webp`;

const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Denver' });
export const captureDate = (s?: Shot) => (s?.meta?.capturedAt ? dateFmt.format(new Date(s.meta.capturedAt)) : undefined);
export const captureHost = (s?: Shot) => {
  const u = s?.meta?.displayUrl ?? s?.meta?.url;
  return u ? new URL(u).host.replace(/^www\./, '') : undefined;
};
