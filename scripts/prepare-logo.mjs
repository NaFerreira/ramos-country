// Prepara a logo do cliente para uso no site:
// 1. descarta a moldura de 2px;
// 2. remove o fundo claro por preenchimento a partir das bordas (preserva os claros internos do chapéu);
// 3. recorta o excesso transparente;
// 4. gera o favicon a partir do chapéu.
// Rode com: node scripts/prepare-logo.mjs

import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const CROP = 2;
const meta = await sharp('src/images/logo.PNG').metadata();
const { data, info } = await sharp('src/images/logo.PNG')
  .extract({ left: CROP, top: CROP, width: meta.width - CROP * 2, height: meta.height - CROP * 2 })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const at = (x, y) => (y * width + x) * channels;
const lum = (i) => 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];

// Fundo é claro (cinza ~200) e o desenho é quase preto. Preenche a partir das bordas
// apenas pelos pixels claros e conectados, sem furar o chapéu nem as estrelas.
const LIGHT = 150;
const seen = new Uint8Array(width * height);
const queue = [];
for (let x = 0; x < width; x++) queue.push([x, 0], [x, height - 1]);
for (let y = 0; y < height; y++) queue.push([0, y], [width - 1, y]);

while (queue.length) {
  const [x, y] = queue.pop();
  if (x < 0 || y < 0 || x >= width || y >= height) continue;
  const p = y * width + x;
  if (seen[p]) continue;
  const i = at(x, y);
  if (lum(i) < LIGHT) continue;
  seen[p] = 1;
  data[i + 3] = 0;
  queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
}

const bbox = (buf, w, h, ch) => {
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (buf[(y * w + x) * ch + 3] > 12) {
        minX = Math.min(minX, x); maxX = Math.max(maxX, x);
        minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      }
    }
  }
  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
};

const box = bbox(data, width, height, channels);
console.log('área da logo:', box);

const transparent = await sharp(data, { raw: { width, height, channels } }).png().toBuffer();
await sharp(transparent).extract(box).png({ compressionLevel: 9 }).toFile('src/images/logo.png');

// Chapéu: região superior direita da logo já recortada.
const hatCrop = {
  left: Math.round(box.width * 0.7),
  top: 0,
  width: box.width - Math.round(box.width * 0.7),
  height: Math.round(box.height * 0.42),
};
const trimmed = await sharp('src/images/logo.png').toBuffer();
const hat = await sharp(trimmed).extract(hatCrop).png().toBuffer();
const hatRaw = await sharp(hat).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const hatBox = bbox(hatRaw.data, hatRaw.info.width, hatRaw.info.height, 4);
console.log('área do chapéu:', hatBox);

await mkdir('public', { recursive: true });
const hatTrim = await sharp(hat).extract(hatBox).png().toBuffer();
for (const size of [64, 180]) {
  const pad = Math.round(size * 0.1);
  const inner = size - pad * 2;
  await sharp(hatTrim)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(size === 64 ? 'public/favicon.png' : 'public/apple-touch-icon.png');
}

console.log('ok: src/images/logo.png, public/favicon.png, public/apple-touch-icon.png');
