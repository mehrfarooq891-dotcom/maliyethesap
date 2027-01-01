import sharp from 'sharp';
const src = 'public/images/hero-santiye.webp';
for (const w of [640, 960, 1280]) {
  await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 62, effort: 6 }).toFile(`public/images/hero-santiye-${w}.webp`);
}
console.log('hero variants generated');
