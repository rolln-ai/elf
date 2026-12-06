// Ink separations for the press-sheet look.
// A photo is split into plates for the four inks (sky, vermilion, sun, and the deep teal key),
// the way a risograph prints one ink per pass. Densities add in log space, so each pixel is a
// small linear solve. Multiplying the plates back together over paper gives the print.
import sharp from 'sharp';

export const INK = { paper: '#F3EDE0', sky: '#2FB4EE', verm: '#E8541E', sun: '#F6C445', teal: '#12303A' };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const P = rgb(INK.paper);
// density of each ink relative to paper, per channel
const dens = (h) => rgb(h).map((v, i) => -Math.log(Math.max(v, 0.004) / P[i]));
const D = { sky: dens(INK.sky), verm: dens(INK.verm), sun: dens(INK.sun), teal: dens(INK.teal) };

function inv3(m) {
  const [a, b, c, d, e, f, g, h, i] = m;
  const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [A, -(b * i - c * h), b * f - c * e, B, a * i - c * g, -(a * f - c * d), C, -(a * h - b * g), a * e - b * d].map((v) => v / det);
}
// columns are the sky, vermilion, and sun densities
const M = [D.sky[0], D.verm[0], D.sun[0], D.sky[1], D.verm[1], D.sun[1], D.sky[2], D.verm[2], D.sun[2]];
const Mi = inv3(M);

/** Returns { width, height, plates: {sky, verm, sun, teal} } with Float32Array amounts 0..1. */
export async function separate(input, { width, height, position = 'centre', keyStart = 0.42, keyGain = 1.15, warmth = 1 } = {}) {
  const { data, info } = await sharp(input).rotate().resize(width, height, { fit: 'cover', position })
    .removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  const out = { sky: new Float32Array(n), verm: new Float32Array(n), sun: new Float32Array(n), teal: new Float32Array(n) };
  for (let p = 0; p < n; p++) {
    let r = data[p * 3] / 255, g = data[p * 3 + 1] / 255, b = data[p * 3 + 2] / 255;
    // lift onto paper: photo white prints as bare paper
    r = Math.max(r * P[0], 0.012); g = Math.max(g * P[1], 0.012); b = Math.max(b * P[2], 0.012);
    const mx = Math.max(r / P[0], g / P[1], b / P[2]);
    // key plate carries the shadows only, so skin stays in the warm inks
    let k = Math.min(1, Math.max(0, (1 - mx - keyStart) / (1 - keyStart)) * keyGain);
    k = k * k * (3 - 2 * k) * 0.92;
    const t0 = -Math.log(r / P[0]) - k * D.teal[0];
    const t1 = -Math.log(g / P[1]) - k * D.teal[1];
    const t2 = -Math.log(b / P[2]) - k * D.teal[2];
    let s = Mi[0] * t0 + Mi[1] * t1 + Mi[2] * t2;
    let v = Mi[3] * t0 + Mi[4] * t1 + Mi[5] * t2;
    let y = Mi[6] * t0 + Mi[7] * t1 + Mi[8] * t2;
    v *= warmth;
    out.sky[p] = Math.min(1, Math.max(0, s));
    out.verm[p] = Math.min(1, Math.max(0, v));
    out.sun[p] = Math.min(1, Math.max(0, y));
    out.teal[p] = k;
  }
  return { width: info.width, height: info.height, plates: out };
}

/** One plate as an RGB buffer on white (for mix-blend-mode: multiply over paper). */
export function plateRGB(sep, name, { grain = 0.05, seed = 11 } = {}) {
  const ink = rgb(INK[name]).map((v, i) => v / P[i]); // relative to paper
  const a = sep.plates[name], n = a.length, o = Buffer.alloc(n * 3);
  let sd = seed; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647 - 0.5);
  for (let p = 0; p < n; p++) {
    const t = Math.min(1, Math.max(0, a[p] * (1 + rnd() * grain * 4) + (a[p] > 0.02 ? rnd() * grain : 0)));
    for (let c = 0; c < 3; c++) o[p * 3 + c] = Math.round(255 * Math.pow(Math.min(1, ink[c]), t));
  }
  return sharp(o, { raw: { width: sep.width, height: sep.height, channels: 3 } });
}

/** The finished print: paper times every plate. `names` picks which inks print. */
export function composite(sep, names = ['sky', 'verm', 'sun', 'teal'], { grain = 0.05 } = {}) {
  const n = sep.width * sep.height, o = Buffer.alloc(n * 3);
  let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647 - 0.5);
  const inks = names.map((nm) => [sep.plates[nm], rgb(INK[nm]).map((v, i) => Math.min(1, v / P[i]))]);
  for (let p = 0; p < n; p++) {
    let c0 = P[0], c1 = P[1], c2 = P[2];
    for (const [a, ink] of inks) {
      const t = Math.min(1, Math.max(0, a[p] * (1 + rnd() * grain * 4)));
      c0 *= Math.pow(ink[0], t); c1 *= Math.pow(ink[1], t); c2 *= Math.pow(ink[2], t);
    }
    o[p * 3] = Math.round(c0 * 255); o[p * 3 + 1] = Math.round(c1 * 255); o[p * 3 + 2] = Math.round(c2 * 255);
  }
  return sharp(o, { raw: { width: sep.width, height: sep.height, channels: 3 } });
}

/** Two-ink print: vermilion for the light and middle tones, the teal key for the shadows. */
export async function duotone(input, { width, height, position = 'centre', mid = INK.verm, shadow = INK.teal, grain = 0.05 } = {}) {
  const { data, info } = await sharp(input).rotate().resize(width, height, { fit: 'cover', position })
    .grayscale().normalise({ lower: 1, upper: 99 }).raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height, o = Buffer.alloc(n * 3);
  const m = rgb(mid).map((v, i) => v / P[i]), s = rgb(shadow).map((v, i) => v / P[i]);
  let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647 - 0.5);
  for (let p = 0; p < n; p++) {
    const L = Math.min(1, Math.max(0, Math.pow(data[p * info.channels] / 255, 0.9) + rnd() * grain));
    const d = 1 - L;                         // darkness
    const a = Math.min(1, d * 1.25) * 0.85;  // mid ink rises first and stays light on skin
    const k = Math.pow(Math.max(0, (d - 0.38) / 0.62), 1.25); // key ink only in the shadows
    for (let c = 0; c < 3; c++) o[p * 3 + c] = Math.round(255 * P[c] * Math.pow(m[c], a) * Math.pow(s[c], k));
  }
  return sharp(o, { raw: { width: info.width, height: info.height, channels: 3 } });
}
