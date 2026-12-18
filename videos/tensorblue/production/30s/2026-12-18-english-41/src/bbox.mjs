// dev helper: bounding box of bright world pixels (tiles' avenues, the viewport bezel, chips) per time, and of all world pixels
import { createCanvas } from '@napi-rs/canvas';
import { W, H, FPS } from './brt.mjs';
import { drawFrame } from './scene.mjs';
const cv = createCanvas(W, H), ctx = cv.getContext('2d');
process.env.NO_CAPTION = '1'; process.env.NO_HEADLINE = '1';
for (const t of process.argv[2].split(',').map(Number)) {
  drawFrame(ctx, Math.round(t * FPS)); const a = ctx.getImageData(0, 0, W, H).data;
  process.env.ONLY_BG = '1'; drawFrame(ctx, Math.round(t * FPS)); delete process.env.ONLY_BG; const b = ctx.getImageData(0, 0, W, H).data;
  const box = (thr) => { let x0 = W, x1 = -1, y0 = H, y1 = -1;
    for (let y = 480; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > thr) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    return `x ${x0}-${x1} y ${y0}-${y1}`; };
  console.log(t.toFixed(2).padStart(6), ' bright', box(240).padEnd(26), ' any', box(8));
}
