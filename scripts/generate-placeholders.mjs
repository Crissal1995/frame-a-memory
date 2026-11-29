// ---------------------------------------------------------------------------
// Generates placeholder images (raster WebP + a PNG Open Graph image) so the
// `astro:assets` pipeline is exercised for real. Replace these files with
// actual photography/design assets later — do NOT commit full-resolution
// originals. Run with:  bun scripts/generate-placeholders.mjs
// ---------------------------------------------------------------------------
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const WARM = ['#d2653b', '#ea9b77', '#f4bfa6', '#e9c46a', '#7c9a6d', '#6fa3c4', '#fcf8f1'];
const FRAME = '#332a25';

/** Deterministic PRNG (mulberry32) so regenerating produces identical files. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tileSvg({ width, height, rows, cols, bg = '#f7efe2', seed = 1, withFrame = true }) {
  const rand = mulberry32(seed);
  const margin = withFrame ? Math.round(Math.min(width, height) * 0.08) : 0;
  const gap = Math.round(Math.min(width, height) * 0.012);
  const innerW = width - margin * 2;
  const innerH = height - margin * 2;
  const tileW = (innerW - gap * (cols - 1)) / cols;
  const tileH = (innerH - gap * (rows - 1)) / rows;
  const rx = Math.max(2, Math.round(Math.min(tileW, tileH) * 0.18));

  let rects = '';
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const color = WARM[Math.floor(rand() * WARM.length)];
      const x = margin + c * (tileW + gap);
      const y = margin + r * (tileH + gap);
      const w = tileW + (c === cols - 1 ? 0 : 0);
      const h = tileH + (r === rows - 1 ? 0 : 0);
      rects += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${color}" stroke="${FRAME}" stroke-opacity="0.12" stroke-width="1"/>`;
    }
  }

  const frame = withFrame
    ? `<rect x="${margin * 0.4}" y="${margin * 0.4}" width="${width - margin * 0.8}" height="${height - margin * 0.8}" rx="${margin * 0.5}" fill="none" stroke="${FRAME}" stroke-width="${Math.max(3, margin * 0.08)}"/>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${bg}"/>${frame}${rects}</svg>`;
}

const TARGETS = [
  { out: 'src/assets/gallery/gallery-01.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 11 },
  { out: 'src/assets/gallery/gallery-02.webp', w: 800, h: 600, rows: 5, cols: 10, seed: 22 },
  { out: 'src/assets/gallery/gallery-03.webp', w: 800, h: 600, rows: 1, cols: 5, seed: 33 },
  { out: 'src/assets/gallery/gallery-04.webp', w: 800, h: 600, rows: 4, cols: 4, seed: 44 },
  { out: 'src/assets/gallery/gallery-05.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 55 },
  { out: 'src/assets/gallery/gallery-06.webp', w: 800, h: 600, rows: 1, cols: 1, seed: 66 },
  { out: 'src/assets/products/kit-1x1.webp', w: 800, h: 600, rows: 1, cols: 1, seed: 101 },
  { out: 'src/assets/products/kit-1x5.webp', w: 800, h: 600, rows: 1, cols: 5, seed: 102 },
  { out: 'src/assets/products/kit-5x5.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 103 },
  { out: 'src/assets/products/kit-5x10.webp', w: 800, h: 600, rows: 5, cols: 10, seed: 104 },
  { out: 'src/assets/packages/corporate.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 201 },
  { out: 'src/assets/packages/bachelorette.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 202 },
  { out: 'src/assets/packages/retirement.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 203 },
  { out: 'src/assets/packages/other.webp', w: 800, h: 600, rows: 5, cols: 5, seed: 204 },
  { out: 'src/assets/hero/hero.webp', w: 1600, h: 900, rows: 5, cols: 10, seed: 301 },
  {
    out: 'src/assets/testimonials/person-1.webp',
    w: 400,
    h: 400,
    rows: 2,
    cols: 2,
    seed: 401,
    withFrame: false,
  },
  {
    out: 'src/assets/testimonials/person-2.webp',
    w: 400,
    h: 400,
    rows: 2,
    cols: 2,
    seed: 402,
    withFrame: false,
  },
];

const dirs = new Set(TARGETS.map((t) => path.dirname(t.out)));
for (const dir of dirs) await mkdir(dir, { recursive: true });

for (const target of TARGETS) {
  const svg = tileSvg({
    width: target.w,
    height: target.h,
    rows: target.rows,
    cols: target.cols,
    seed: target.seed,
    withFrame: target.withFrame,
  });
  await sharp(Buffer.from(svg)).webp({ quality: 72 }).toFile(target.out);
  console.log('generated', target.out);
}

// Open Graph image (1200x630 PNG — social platforms do not reliably read SVG).
await mkdir('public', { recursive: true });
const ogSvg = tileSvg({ width: 1200, height: 630, rows: 5, cols: 10, seed: 999, bg: '#fcf8f1' });
await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile('public/og.png');
console.log('generated public/og.png');
