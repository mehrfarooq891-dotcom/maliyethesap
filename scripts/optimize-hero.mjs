import sharp from 'sharp';
import { rename } from 'node:fs/promises';
const src = 'public/images/hero-santiye.webp';
for (const w of [360, 480, 640, 960, 1280]) {
  await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 18, effort: 6 }).toFile(`public/images/hero-santiye-${w}.webp`);
}
await sharp('public/maliyethesap-logo-yatay.png').resize({ width: 562, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true }).toFile('public/maliyethesap-logo-yatay.tmp.png');
await rename('public/maliyethesap-logo-yatay.tmp.png', 'public/maliyethesap-logo-yatay.png');
console.log('hero variants and logo optimized');
