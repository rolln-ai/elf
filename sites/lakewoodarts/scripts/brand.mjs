// Writes the logo, favicons, and app icons. The icon is the two-ink overprint
// from the show posters, not a redraw of LAC's logo. Run: node scripts/brand.mjs
import sharp from 'sharp';
const icon = (s) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64">
<rect width="64" height="64" fill="#F3EDE0"/>
<circle cx="25" cy="27" r="19" fill="#2FB4EE"/>
<circle cx="39" cy="37" r="19" fill="#E8541E" style="mix-blend-mode:multiply"/>
</svg>`);
for (const [name, s] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-512.png', 512]]) {
  await sharp(icon(s)).png().toFile(`public/${name}`);
}
await sharp('src/assets/photos/lac-logo.jpg').png({ palette: true }).toFile('public/logo.png');
console.log('brand files written');
