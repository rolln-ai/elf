#!/usr/bin/env node
// Seven of PWV's video stills have the title printed over the top left corner, and six can lose it; the page already shows the title below.
// Run once, after import-media.mjs. Usage: node scripts/clean-posters.mjs <folder with frames from the videos>
import fs from 'node:fs';
import sharp from 'sharp';
const frames = process.argv[2];
const media = JSON.parse(fs.readFileSync('src/content/media.json', 'utf8'));
const save = async (name, img) => {
  const { data, info } = await img.webp({ quality: 74 }).toBuffer({ resolveWithObject: true });
  fs.writeFileSync(`public/posters/${name}.webp`, data);
  media.posters[name] = { ...media.posters[name], w: info.width, h: info.height };
};
const still = (name) => sharp(fs.readFileSync(`public/posters/${name}.webp`));
// A clean frame from the video itself.
for (const [name, file] of [['introductiontopwv', 'introduction_to_pwv_a-5.png'], ['workdayvideo', 'trail_work_for_public_work_days-5.png']]) await save(name, sharp(`${frames}/${file}`));
// Cut the label off the top, keeping 16:9. (Not kidsinnature: the crop would cut off the leader's head.)
for (const name of ['introductiontotrailcrew', 'introductiontoweedcrew', 'wfavideo']) {
  if (media.posters[name].h === 338) await save(name, still(name).extract({ left: 35, top: 40, width: 530, height: 298 }));
}
// Black card: cover the label with black.
await save('nft-build-2024', still('nft-build-2024').composite([{ input: { create: { width: 330, height: 60, channels: 3, background: '#000' } }, left: 0, top: 0 }]));
fs.writeFileSync('src/content/media.json', JSON.stringify(media, null, 2) + '\n');
