// dev helper: extent of the vital label colours (red-500 / green-400 / amber-400 tags) in the stage, per time.
// english-36: also reports the lowest pixel (y max) and accepts a range "t0:t1:step"; prints only the worst values with --summary
import { createCanvas } from '@napi-rs/canvas';
import { W, H, FPS } from './brt.mjs';
import { drawFrame } from './scene.mjs';
const cv = createCanvas(W, H), ctx = cv.getContext('2d');
process.env.NO_CAPTION = '1'; process.env.NO_HEADLINE = '1';
const near = (d, i, r, g, b) => Math.abs(d[i] - r) + Math.abs(d[i + 1] - g) + Math.abs(d[i + 2] - b) < 60;
const arg = process.argv[2], summary = process.argv.includes('--summary');
const times = arg.includes(':') ? (() => { const [a, b, s] = arg.split(':').map(Number), T = []; for (let t = a; t <= b + 1e-9; t += s) T.push(+t.toFixed(3)); return T; })() : arg.split(',').map(Number);
const C = { red: [251, 44, 54], green: [5, 223, 114], amber: [255, 185, 0] };
const worst = Object.fromEntries(Object.keys(C).map((k) => [k, { xmax: -1, ymax: -1, tx: null, ty: null }]));
for (const t of times) {
  drawFrame(ctx, Math.min(899, Math.round(t * FPS))); const d = ctx.getImageData(0, 0, W, H).data;
  const m = Object.fromEntries(Object.keys(C).map((k) => [k, { xmax: -1, ymax: -1 }]));
  for (let y = 480; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4;
    for (const k in C) if (near(d, i, ...C[k])) { if (x > m[k].xmax) m[k].xmax = x; if (y > m[k].ymax) m[k].ymax = y; } }
  for (const k in C) { if (m[k].xmax > worst[k].xmax) { worst[k].xmax = m[k].xmax; worst[k].tx = t; } if (m[k].ymax > worst[k].ymax) { worst[k].ymax = m[k].ymax; worst[k].ty = t; } }
  if (!summary) console.log(t, Object.entries(m).map(([k, v]) => `${k} x≤${v.xmax} y≤${v.ymax}`).join(' · '));
}
console.log(JSON.stringify({ times: times.length, worst }));
