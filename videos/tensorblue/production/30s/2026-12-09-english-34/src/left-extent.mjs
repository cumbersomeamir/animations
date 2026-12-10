// dev helper: leftmost and rightmost object pixel in the stage (y 480-1650) per time
import { createCanvas } from '@napi-rs/canvas';
import { W, H, FPS } from './brt.mjs';
import { drawFrame } from './scene.mjs';
const cv = createCanvas(W, H), ctx = cv.getContext('2d');
process.env.NO_CAPTION = '1'; process.env.NO_HEADLINE = '1';
for (const t of process.argv[2].split(',').map(Number)) {
  drawFrame(ctx, Math.round(t * FPS)); const a = ctx.getImageData(0, 0, W, H).data;
  process.env.ONLY_BG = '1'; drawFrame(ctx, Math.round(t * FPS)); delete process.env.ONLY_BG; const b = ctx.getImageData(0, 0, W, H).data;
  let x0 = W, x1 = -1;
  for (let y = 480; y < 1650; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 120) { if (x < x0) x0 = x; if (x > x1) x1 = x; } }
  console.log(t, 'object x', x0, '-', x1);
}
