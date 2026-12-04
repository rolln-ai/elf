// Direction previews (docs/directions/README.md). PUBLIC_THEME picks one of
// the three directions at build time. Unset, which is how the live site is
// built, nothing here reaches the page: no attribute, no CSS, no font.
const sheets = import.meta.glob<string>('../styles/themes/*.css', { query: '?inline', import: 'default', eager: true });

export const themes = {
  bessemer: { name: 'Bessemer', themeColor: '#151b1f', preload: ['archivo.woff2', 'plex-mono-500.woff2'] },
  'union-avenue': { name: 'Union Avenue', themeColor: '#872b1c', preload: ['instrument-serif.woff2', 'ysabeau-office.woff2'] },
  mirasol: { name: 'Mirasol', themeColor: '#0b5560', preload: ['alegreya.woff2', 'alegreya-sans-400.woff2'] },
} as const;
export type ThemeId = keyof typeof themes;

const id = String(import.meta.env.PUBLIC_THEME ?? process.env.PUBLIC_THEME ?? '').trim();
if (id && !(id in themes)) throw new Error(`PUBLIC_THEME="${id}" is not a direction. Use one of: ${Object.keys(themes).join(', ')}.`);

export const theme = id
  ? { id: id as ThemeId, ...themes[id as ThemeId], css: sheets[`../styles/themes/${id}.css`] }
  : null;
