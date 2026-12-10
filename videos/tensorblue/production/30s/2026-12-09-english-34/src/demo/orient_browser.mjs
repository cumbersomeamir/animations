// english-34 test, step 3: show tagged.jpg, stripped.jpg and fixed.jpg in the pre-installed
// Chromium (Playwright) with default CSS, read the size the browser lays the image out at,
// screenshot each <img>, and find where the amber lamp (the top of the lighthouse) ended up.
// Writes out/browser.json and out/shot-<name>.png (used as-is on the proof card).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { loadImage, createCanvas } from '@napi-rs/canvas';
import { writeFileSync } from 'node:fs';

const OUT = new URL('./out/', import.meta.url);
const names = ['tagged', 'stripped', 'fixed'];
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#030610}
img{display:block;margin:20px}</style>` + names.map((n) => `<img id="${n}" src="${n}.jpg">`).join('');
writeFileSync(new URL('view.html', OUT), html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 2700 }, deviceScaleFactor: 1 });
await page.goto(new URL('view.html', OUT).href);
await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
const rec = { browser: `Chromium ${browser.version()} (Playwright, headless)`, css: 'default (image-orientation initial value)', images: {} };
rec.computed_image_orientation = await page.$eval('img', (e) => getComputedStyle(e).imageOrientation);
for (const n of names) {
  const el = await page.$('#' + n);
  const box = await el.boundingBox();
  const nat = await el.evaluate((e) => [e.naturalWidth, e.naturalHeight]);
  const png = await el.screenshot();
  writeFileSync(new URL(`shot-${n}.png`, OUT), png);
  // locate the amber lamp in the screenshot
  const img = await loadImage(png);
  const c = createCanvas(img.width, img.height); const g = c.getContext('2d'); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, img.width, img.height).data;
  let sx = 0, sy = 0, k = 0;
  for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
    const i = (y * img.width + x) * 4;
    if (d[i] > 200 && d[i + 1] > 140 && d[i + 1] < 220 && d[i + 2] < 90) { sx += x; sy += y; k++; }
  }
  const lamp = [sx / k / img.width, sy / k / img.height];
  const side = lamp[1] < 0.25 ? 'top' : lamp[0] < 0.25 ? 'left' : lamp[0] > 0.75 ? 'right' : lamp[1] > 0.75 ? 'bottom' : 'centre';
  rec.images[n] = { laid_out_px: [Math.round(box.width), Math.round(box.height)], natural_px: nat,
    lamp_centre_frac: lamp.map((v) => +v.toFixed(3)), lamp_pixels: k, lamp_side: side,
    upright: side === 'top' && box.height > box.width };
}
await browser.close();
const r = rec.images;
if (!(r.tagged.upright && !r.stripped.upright && r.stripped.lamp_side === 'left' && r.fixed.upright)) {
  throw new Error('unexpected result ' + JSON.stringify(r));
}
writeFileSync(new URL('browser.json', OUT), JSON.stringify(rec, null, 2) + '\n');
console.log(JSON.stringify(rec, null, 2));
