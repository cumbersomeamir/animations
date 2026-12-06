// dev helper: rightmost pixel of a vital label colour (red-500 / green-400 tags) in the stage, per time
import { createCanvas } from '@napi-rs/canvas';
import { W, H, FPS } from './brt.mjs';
import { drawFrame } from './scene.mjs';
const cv = createCanvas(W, H), ctx = cv.getContext('2d');
process.env.NO_CAPTION = '1'; process.env.NO_HEADLINE = '1';
const near = (d, i, r, g, b) => Math.abs(d[i] - r) + Math.abs(d[i + 1] - g) + Math.abs(d[i + 2] - b) < 60;
for (const t of process.argv[2].split(',').map(Number)) {
  drawFrame(ctx, Math.round(t * FPS)); const d = ctx.getImageData(0, 0, W, H).data;
  let red = -1, green = -1;
  for (let y = 480; y < 1650; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (near(d, i, 251, 44, 54) && x > red) red = x; if (near(d, i, 5, 223, 114) && x > green) green = x; }
  console.log(t, 'red-500 xmax', red, 'green-400 xmax', green);
}
