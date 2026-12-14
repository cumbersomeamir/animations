// Our test: carve 32 vertical seams out of the 80 x 60 lighthouse picture (40% narrower),
// and compare with plain scaling to the same width. Node built-ins only.
// Writes out/seam-test.json (deterministic) and, with PPM=1, PPM images for inspection.
import { createHash } from 'node:crypto';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { W0, H, LABELS, LH, makeImage, energy, carve, scaleWidth, widthInRow, countLabel } from './seam.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out');
mkdirSync(OUT, { recursive: true });
const N = 32;
const sha = (u8) => createHash('sha256').update(u8).digest('hex');

const img = makeImage();
const { steps, seams } = carve(img, N);
const carved = steps[N];
const scaled = scaleWidth(img, W0 - N);

const ROW_TOWER = 30; // a row through the striped tower (above the sea, below the lamp)
const ROW_HULL = 45;  // a row through the boat's hull
const ROW_SAIL = 38;  // a row through the sail
const widths = (im) => ({
  lighthouse: widthInRow(im, 2, ROW_TOWER),
  boatHull: widthInRow(im, 3, ROW_HULL),
  sail: widthInRow(im, 3, ROW_SAIL),
});
const counts = (im) => Object.fromEntries(LABELS.map((n, i) => [n, countLabel(im, i)]));

const removedByLabel = Object.fromEntries(LABELS.map((n) => [n, 0]));
for (const s of seams) for (const l of s.removedLabels) removedByLabel[LABELS[l]]++;
const e0 = energy(img);
let eMaxTower = 0, eSkyMean = 0, nSky = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W0; x++) {
  const v = e0[y * W0 + x];
  if (img.lab[y * W0 + x] === 2) eMaxTower = Math.max(eMaxTower, v);
  if (img.lab[y * W0 + x] === 0 && y > 2 && y < 36 && (x < LH.x0 - 3 || x > LH.x1 + 3) && (x < 56 || x > 70)) { eSkyMean += v; nSky++; }
}
eSkyMean /= nSky;

const first = seams[0];
const result = {
  picture: { width: W0, height: H, note: 'our own synthetic dusk picture: sky, sea, a lighthouse on a rock, a sailing boat' },
  energy: { definition: 'e1 = |dI/dx| + |dI/dy| (sum over R,G,B)', skyMean: +eSkyMean.toFixed(2), towerMax: +eMaxTower.toFixed(1) },
  seamsRemoved: N,
  widthAfter: carved.w,
  narrowerPercent: Math.round((100 * N) / W0),
  pixelsRemoved: N * H,
  firstSeam: {
    cost: +first.cost.toFixed(2),
    path: first.path,
    minX: Math.min(...first.path),
    maxX: Math.max(...first.path),
    labelsCrossed: [...new Set(first.removedLabels.map((l) => LABELS[l]))],
    onePixelPerRow: first.path.length === H,
    eightConnected: first.path.every((x, y) => y === 0 || Math.abs(x - first.path[y - 1]) <= 1),
  },
  removedPixelsByLabel: removedByLabel,
  rows: { tower: ROW_TOWER, hull: ROW_HULL, sail: ROW_SAIL },
  widths: { original: widths(img), seamCarved: widths(carved), plainScaled: widths(scaled) },
  pixelCounts: { original: counts(img), seamCarved: counts(carved), plainScaled: counts(scaled) },
  sha256: { original: sha(img.rgb), seamCarved: sha(carved.rgb), plainScaled: sha(scaled.rgb) },
};
// rerun: deterministic
const again = carve(makeImage(), N).steps[N];
result.deterministic = sha(again.rgb) === result.sha256.seamCarved;

// truth checks (throw if the story's numbers would no longer hold)
const assert = (c, m) => { if (!c) throw new Error('seam test: ' + m); };
assert(result.widthAfter === 48 && result.narrowerPercent === 40, 'width');
assert(result.removedPixelsByLabel.lighthouse === 0 && result.removedPixelsByLabel.boat === 0, 'objects untouched');
assert(result.widths.seamCarved.lighthouse === result.widths.original.lighthouse, 'tower width kept');
assert(result.widths.plainScaled.lighthouse < result.widths.original.lighthouse, 'scaling squeezes');
assert(result.firstSeam.onePixelPerRow && result.firstSeam.eightConnected, 'seam shape');
assert(result.deterministic, 'deterministic');

writeFileSync(join(OUT, 'seam-test.json'), JSON.stringify(result, null, 1) + '\n');
console.log(JSON.stringify({ ...result, firstSeam: { ...result.firstSeam, path: undefined } }, null, 1));

if (process.env.PPM) {
  const ppm = (im, name) => writeFileSync(join(process.env.PPM, name), Buffer.concat([Buffer.from(`P6 ${im.w} ${im.h} 255\n`), Buffer.from(im.rgb)]));
  ppm(img, 'original.ppm'); ppm(carved, 'carved.ppm'); ppm(scaled, 'scaled.ppm');
  const e = { w: W0, h: H, rgb: new Uint8Array(W0 * H * 3) };
  for (let i = 0; i < W0 * H; i++) { const v = Math.min(255, e0[i] * 0.6); e.rgb[i * 3] = v; e.rgb[i * 3 + 1] = v; e.rgb[i * 3 + 2] = v; }
  for (let y = 0; y < H; y++) { const i = y * W0 + first.path[y]; e.rgb[i * 3] = 255; e.rgb[i * 3 + 1] = 0; e.rgb[i * 3 + 2] = 0; }
  ppm(e, 'energy-seam1.ppm');
}
