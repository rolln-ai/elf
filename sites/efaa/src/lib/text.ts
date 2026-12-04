// Small text helpers for migrated WordPress titles and excerpts.

// Names that stay capitalised when a WordPress Title Case title is turned
// into sentence case (design review 14).
const KEEP = new Set(
  'EFAA Boulder Colorado County Farm Table Friend Fest FriendFest HCTC PayPal Venmo QR Spanish English December Nederland Longmont Lafayette Louisville Erie Superior Lyons Niwot Allenspark BVSD SNAP NALC PAC COVID-19 Narcan Get Ahead Circle Parents Kid’s Club Whistleblower Complianz Juneteenth I EFAA’s'.split(' '),
);
const PHRASES = ['Homelessness Contribution Tax Credit', 'Homeless Contribution Tax Credit', 'Farm to Table', 'Friend Fest', 'Know Before You Go', 'Stamp Out Hunger', 'Circle of Parents', 'Participant Advisory Council', 'Participant Advisory Committee', 'Financial Health Course', 'Holiday Giving', 'Silent Auction'];
export function sentenceCase(title: string): string {
  const out = sentenceCaseWords(title);
  // Program and event names keep their capitals.
  return PHRASES.reduce((t, ph) => t.replace(new RegExp(ph.replace(/ /g, '\\s+'), 'i'), ph), out);
}
function sentenceCaseWords(title: string): string {
  const words = title.split(' ');
  if (words.length < 2) return title;
  const capped = words.filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w)).length;
  if (capped < words.length * 0.6) return title; // already sentence case
  return words
    .map((w, i) => {
      if (i === 0) return w;
      const bare = w.replace(/[^\p{L}’'-]/gu, '');
      if (KEEP.has(bare) || /^[A-Z0-9&-]{2,}$/.test(bare)) return w;
      if (/[:.!?]$/.test(words[i - 1])) return w; // after a colon or full stop
      return w.charAt(0).toLowerCase() + w.slice(1);
    })
    .join(' ');
}

// "VER INFORMACION EN ESPANOL MAS ABAJO" and similar lines that EFAA put at
// the top of bilingual posts; they don't belong in an excerpt (design review 7).
export const cleanExcerpt = (s = '') =>
  s
    .replace(/\bVER INFORMACI[OÓ]N EN ESPA[NÑ]OL M[AÁ]S ABAJO\b[.!]?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

export const firstSentence = (s = '') => {
  // Skip WordPress housekeeping sentences that lose their link out of context.
  const t = cleanExcerpt(s).replace(/[^.!?]*\b(click here|please click|please note)\b[^.!?]*[.!?]\s*/gi, '');
  const m = t.match(/^.{20,220}?[.!?](\s|$)/);
  return m ? m[0].trim() : t.length > 200 ? t.slice(0, 200).replace(/\s\S*$/, '') + '…' : t;
};
