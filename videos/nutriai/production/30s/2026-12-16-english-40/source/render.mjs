// CalMeter English 30 s english-40 (batch 40, 2026-12-16): one banana, sliced or mashed, is the same food: same calories, sugar, fibre and potassium per gram;
// mashing only changes texture. But a cup of mash packs more banana than a cup of slices (225 g vs 150 g): about 200 vs 135 kcal.
// Requested chickpeas mashed vs whole (same batch, equal weight) replaced as a repeat of english-10 (chickpeas), Hindi #04 (chana), the chickpeas request refused in batch 21 and english-06 (whole vs ground, equal weight); see SOURCES.md.
// USDA SR28 / SR Legacy NDB 09040 / FDC 173944 "Bananas, raw" per 100 g: 89 kcal (calculated), sugars 12.23 g, fibre 2.6 g, potassium 358 mg, water 74.91 g.
// Household measures (same row): medium (7" to 7-7/8" long) 118 g -> 105 kcal, sugar 14.4 g, fibre 3.1 g, potassium 422 mg; 1 cup sliced 150 g -> 133.5 kcal (~135); 1 cup mashed 225 g -> 200 kcal; ratio 1.5.
// Shared engine from english-20..39 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D. Fork, bowls, cups, scales and faces are illustrative.
// Usage: node render.mjs  |  node render.mjs --still 0,120,300  |  node render.mjs --thumb [--candB]
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const here = path.dirname(new URL(import.meta.url).pathname);
const require = createRequire(path.resolve(here, '../../../../source/package.json'));
const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas');
const FONTS = path.resolve(here, '../../../../source/fonts');
GlobalFonts.registerFromPath(path.join(FONTS, 'InterDisplay-Black.otf'), 'NDisplay');
GlobalFonts.registerFromPath(path.join(FONTS, 'Inter-SemiBold.otf'), 'NText');
GlobalFonts.registerFromPath(path.join(FONTS, 'Inter-Bold.otf'), 'NText');
const icon = await loadImage(path.resolve(here, '../../../../assets/icon.png'));
const TL = JSON.parse(fs.readFileSync(path.join(here, 'timeline.json')));
const E = TL.events;
const W = 1080, H = 1920, N = TL.frames;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (f, a, b) => clamp((f - a) / (b - a));
const eo = (t) => 1 - Math.pow(1 - t, 3);
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const back = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }; // overshoot ease
function rng(s) { let a = s >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const mix = (c1, c2, t) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const a = p(c1), b = p(c2); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, '0')).join(''); };
const YELLOW = '#FFD84D', WHITE = '#FFFFFF', OUTLINE = '#22081E', RED = '#FF3B30', INK = '#16201A';

// ---------------- logged text (device-space bounds for QA)
const TEXT_LOG = []; let FRAME = 0;
function text(g, s, x, y, font, col, align = 'center', track = 0, tag = 'plate') {
  g.font = font; g.fillStyle = col; g.textAlign = align; g.textBaseline = 'alphabetic'; g.letterSpacing = `${track}px`;
  g.fillText(s, x, y); const m = g.measureText(s); g.letterSpacing = '0px';
  if (g.globalAlpha < 0.05 || !s) return m.width;
  const x0 = align === 'center' ? x - m.width / 2 : align === 'right' ? x - m.width : x; const T = g.getTransform();
  const pts = [[x0, y - m.actualBoundingBoxAscent], [x0 + m.width, y - m.actualBoundingBoxAscent], [x0, y + m.actualBoundingBoxDescent], [x0 + m.width, y + m.actualBoundingBoxDescent]].map(([a, b]) => [T.a * a + T.c * b + T.e, T.b * a + T.d * b + T.f]);
  TEXT_LOG.push({ f: FRAME, s, tag, x0: Math.min(...pts.map((p) => p[0])), x1: Math.max(...pts.map((p) => p[0])), y0: Math.min(...pts.map((p) => p[1])), y1: Math.max(...pts.map((p) => p[1])) });
  return m.width;
}
// ---------------- burin stroke (swell + taper), from the approved engraving recipe
function burin(g, pts, w, col, reveal = 1, jit = null) {
  const n = pts.length, m = Math.floor((n - 1) * clamp(reveal)) + 1; if (m < 2) return;
  g.strokeStyle = col; g.lineCap = 'round';
  for (let i = 1; i < m; i++) {
    const u = i / (n - 1); let sw = 0.2 + 0.8 * Math.pow(Math.sin(Math.PI * u), 0.7);
    if (u < 0.22) sw *= u / 0.22; else if (u > 0.78) sw *= (1 - u) / 0.22;
    g.lineWidth = Math.max(0.3, w * (0.25 + sw) * 1.0);
    const a = pts[i - 1], b = pts[i]; const jx = jit ? (jit() - 0.5) * 0.6 : 0, jy = jit ? (jit() - 0.5) * 0.6 : 0;
    g.beginPath(); g.moveTo(a[0] + jx, a[1] + jy); g.lineTo(b[0] + jx, b[1] + jy); g.stroke();
  }
}
const ell = (cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2, n = 48) => Array.from({ length: n + 1 }, (_, k) => { const a = a0 + (a1 - a0) * (k / n); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
function poly(g, pts, close = true) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath(); }
function softShadow(g, x, y, rx, ry, a = 0.22) { for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(30,10,30,${a / 5})`; g.beginPath(); g.ellipse(x, y, rx * (1 + i * 0.08), ry * (1 + i * 0.14), 0, 0, 7); g.fill(); } }
function softGlow(g, x, y, r, rgb, a) { if (a <= 0) return; const gg = g.createRadialGradient(x, y, 4, x, y, r); gg.addColorStop(0, `rgba(${rgb},${a})`); gg.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function sparkle(g, x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = '#FFFFFF'; g.lineWidth = 3.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + r, y); g.moveTo(x, y - r); g.lineTo(x, y + r); g.stroke(); g.lineWidth = 1.8; g.beginPath(); g.moveTo(x - r * 0.5, y - r * 0.5); g.lineTo(x + r * 0.5, y + r * 0.5); g.moveTo(x + r * 0.5, y - r * 0.5); g.lineTo(x - r * 0.5, y + r * 0.5); g.stroke(); g.restore(); }
const bounce = (t) => { if (t >= 1) return 1; const u = eo(clamp(t / 0.7)); return t < 0.7 ? u : 1 - 0.07 * Math.sin(Math.PI * (t - 0.7) / 0.3); };
// squash on landing: returns [sx, sy] for an object that lands at t = 0.7 of its drop
const squash = (t) => { if (t < 0.62 || t > 1) return [1, 1]; const k = Math.sin(Math.PI * (t - 0.62) / 0.38) * 0.16; return [1 + k, 1 - k]; };

// ---------------- big outlined display type (no box), auto-fit to maxW, pop with overshoot
function label(g, s, x, y, px, fill, a, rot = 0, maxW = 860, stroke = OUTLINE) {
  if (a <= 0) return; g.save(); g.font = `900 ${px}px NDisplay`; while (g.measureText(s).width > maxW && px > 40) { px -= 2; g.font = `900 ${px}px NDisplay`; }
  const sc = 0.6 + 0.4 * back(clamp(a)); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.6);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  g.fillStyle = 'rgba(20,4,18,0.38)'; g.fillText(s, 7, 9); g.strokeStyle = stroke; g.lineWidth = Math.max(7, px * 0.13); g.strokeText(s, 0, 0);
  text(g, s, 0, 0, `900 ${px}px NDisplay`, fill, 'center', 0, 'fig'); g.restore(); return px;
}
// kinetic number: pops with overshoot, a shine sweeps across it once
function kinetic(g, s, x, y, px, fill, a, f, f0, rot = 0, maxW = 860) {
  if (a <= 0) return; const used = label(g, s, x, y, px, fill, a, rot, maxW);
  const sh = seg(f, f0 + 4, f0 + 22); if (sh <= 0 || sh >= 1 || !used) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.font = `900 ${used}px NDisplay`; const w = g.measureText(s).width; const bx = lerp(-w / 2 - 80, w / 2 + 80, eio(sh));
  g.beginPath(); g.moveTo(bx - 26, -used); g.lineTo(bx + 30, -used); g.lineTo(bx - 6, used * 0.2); g.lineTo(bx - 62, used * 0.2); g.closePath(); g.clip();
  g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillText(s, 0, 0); g.restore();
}
// ---------------- captions: 80 px (auto-fit, never below 60 px) white with dark outline, line 2 yellow; ink inside x 100-900, y 280-460
function captions(g, f) {
  for (const c of TL.captions) {
    if (f < c.in - 1 || f > c.out + 1) continue; const out = seg(f, c.out - 6, c.out);
    c.lines.forEach(([s, f0], li) => { const a = seg(f, f0, f0 + 4) * (1 - out); if (a <= 0) return; let px = 80; g.font = `900 ${px}px NDisplay`; while (g.measureText(s).width > 712 && px > 60) { px -= 2; g.font = `900 ${px}px NDisplay`; }
      const pop = 1 + 0.05 * Math.sin(Math.PI * seg(f, f0, f0 + 6)); const y = (li === 0 ? 352 : 436) + 10 * (1 - eo(seg(f, f0, f0 + 6)));
      g.save(); g.globalAlpha = a; g.translate(500, y); g.scale(pop, pop); g.textAlign = 'center'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(25,6,24,0.94)'; g.lineWidth = 14; g.strokeText(s, 0, 0);
      text(g, s, 0, 0, `900 ${px}px NDisplay`, li === 0 ? WHITE : YELLOW, 'center', 0, 'caption'); g.restore(); });
  }
}
// ---------------- full-bleed background with depth: radial colour, slowly turning light rays, drifting bokeh (parallax layers)
function bgScene(g, inner, outer, f, seed, cx = 540, cy = 1060, cam = null) {
  const gr = g.createRadialGradient(cx, cy, 60, cx, cy, 1300); gr.addColorStop(0, inner); gr.addColorStop(1, outer); g.fillStyle = gr; g.fillRect(-400, -400, W + 800, H + 800);
  g.save(); g.translate(cx, cy); g.rotate(f * 0.0025 + seed); g.fillStyle = 'rgba(255,255,255,0.055)';
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1800, a, a + Math.PI / 32); g.closePath(); g.fill(); }
  g.restore();
  const q = rng(seed * 1000 + 7);
  for (let i = 0; i < 14; i++) { const d = 0.3 + q() * 0.7, r = 18 + q() * 70 * d; const px = cam ? (cam.x - 540) * (1 - d) * 0.6 : 0; const x = ((q() * 1300 - 110 + px + f * (0.4 + d) * (q() < 0.5 ? 1 : -1)) % 1300 + 1300) % 1300 - 110; const y = ((q() * 2100 - f * (0.5 + 1.2 * d)) % 2100 + 2100) % 2100 - 90;
    softGlow(g, x, y, r, '255,255,255', 0.1 + 0.16 * d); }
}
// ---------------- shared character eyes (from english-20)
function eyes(g, x, y, r, look, blink, mood = 0) {
  /* two cartoon eyes centred at (x, y); look = [dx, dy] in -1..1; blink 0..1 closes the lids; mood > 0 = happy squint */
  for (const ex of [-r * 1.25, r * 1.25]) {
    g.save(); g.translate(x + ex, y); const open = Math.max(0.08, 1 - blink) * (1 - 0.35 * mood);
    g.scale(1, open); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, r, r * 1.18, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.16); g.stroke();
    g.fillStyle = '#1A0E12'; g.beginPath(); g.arc(look[0] * r * 0.38, look[1] * r * 0.42, r * 0.52, 0, 7); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(look[0] * r * 0.38 - r * 0.18, look[1] * r * 0.42 - r * 0.22, r * 0.17, 0, 7); g.fill(); g.restore();
  }
}
// ---------------- scale (bigger readout than english-19) and bowl
function drawScale(g, cx, top, w, grams, jit, hi = 0, blank = false) {
  const h = w * 0.44; softShadow(g, cx, top + h + 12, w * 0.55, 14, 0.24);
  g.fillStyle = '#ECEFEA'; g.fillRect(cx - w / 2, top, w, 16); burin(g, [[cx - w / 2, top], [cx + w / 2, top], [cx + w / 2, top + 16], [cx - w / 2, top + 16], [cx - w / 2, top]], 2, OUTLINE, 1, jit);
  const body = [[cx - w * 0.44, top + 22], [cx + w * 0.44, top + 22], [cx + w * 0.48, top + h], [cx - w * 0.48, top + h], [cx - w * 0.44, top + 22]];
  g.save(); poly(g, body); g.clip(); const bg = g.createLinearGradient(0, top, 0, top + h); bg.addColorStop(0, '#FFFDF6'); bg.addColorStop(1, '#D9D2C2'); g.fillStyle = bg; g.fillRect(cx - w, top, 2 * w, h + 4); g.restore(); burin(g, body, 2.6, OUTLINE, 1, jit);
  const dw = w * 0.68, dh = h * 0.56, dx = cx - dw / 2, dy = top + 22 + (h - 22 - dh) / 2 + 2;
  g.fillStyle = hi > 0 ? mix('#DDEBC8', '#FFE680', hi) : '#DDEBC8'; g.fillRect(dx, dy, dw, dh); burin(g, [[dx, dy], [dx + dw, dy], [dx + dw, dy + dh], [dx, dy + dh], [dx, dy]], 2.2, OUTLINE, 1, jit);
  if (grams != null && !blank) text(g, `${Math.round(grams)} g`, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.8)}px NDisplay`, INK, 'center', 0, 'fig');
}
function bowlBack(g, cx, cy, w) { const h = w * 0.13; g.fillStyle = '#E9E1F5'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#C9BCE0'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); }
function bowlFront(g, cx, cy, w, jit) {
  const h = w * 0.13, d = w * 0.33; g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.6, '#F1ECF8'); gr.addColorStop(1, '#BFB2D8'); g.fillStyle = gr; g.fill(); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(cx - w * 0.28, cy + d * 0.45, w * 0.06, d * 0.3, 0.3, 0, 7); g.fill();
  burin(g, ell(cx, cy, w / 2, d, 0, Math.PI, 40), 3, OUTLINE, 1, jit); burin(g, ell(cx, cy, w / 2, h, 0, Math.PI * 2, 56), 2.4, OUTLINE, 1, jit);
}
// ---------------- effects
function burstFX(g, x, y, t, r0, r1, n = 16, rgb = '255,248,220') { if (t <= 0 || t >= 1) return; g.save(); const a = 1 - t; g.strokeStyle = `rgba(255,255,255,${0.95 * a})`; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const an = (i / n) * 6.283 + 0.2; const ra = lerp(r0, r1, eo(t)), rb = ra + 40 * a + 12; g.lineWidth = 7 * a + 1; g.beginPath(); g.moveTo(x + Math.cos(an) * ra, y + Math.sin(an) * ra); g.lineTo(x + Math.cos(an) * rb, y + Math.sin(an) * rb); g.stroke(); } softGlow(g, x, y, r1, rgb, 0.85 * a); g.restore(); }
function ringPulse(g, x, y, t, r0, r1, col = '255,255,255') { if (t <= 0 || t >= 1) return; g.save(); g.strokeStyle = `rgba(${col},${0.9 * (1 - t)})`; g.lineWidth = 10 * (1 - t) + 2; g.beginPath(); g.arc(x, y, lerp(r0, r1, eo(t)), 0, 7); g.stroke(); g.restore(); }
function oilDrop(g, x, y, r, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); const gr = g.createRadialGradient(-r * 0.3, r * 0.2, r * 0.1, 0, r * 0.3, r * 1.2); gr.addColorStop(0, '#FFF2A8'); gr.addColorStop(0.5, '#FFC93A'); gr.addColorStop(1, '#D48A0A'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -r * 1.5); g.bezierCurveTo(r * 0.6, -r * 0.6, r, 0, r, r * 0.35); g.arc(0, r * 0.35, r, 0, Math.PI); g.bezierCurveTo(-r, 0, -r * 0.6, -r * 0.6, 0, -r * 1.5); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2.4; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-r * 0.35, r * 0.15, r * 0.18, r * 0.3, 0.3, 0, 7); g.fill(); g.restore(); }
function cube(g, x, y, s, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.fillStyle = '#FFF1DE'; g.fillRect(-s / 2, -s / 2, s, s); g.fillStyle = '#F2C79A'; g.beginPath(); g.moveTo(-s / 2, -s / 2); g.lineTo(-s / 2 + s * 0.3, -s / 2 - s * 0.3); g.lineTo(s / 2 + s * 0.3, -s / 2 - s * 0.3); g.lineTo(s / 2, -s / 2); g.closePath(); g.fill(); g.fillStyle = '#D9A06A'; g.beginPath(); g.moveTo(s / 2, -s / 2); g.lineTo(s / 2 + s * 0.3, -s / 2 - s * 0.3); g.lineTo(s / 2 + s * 0.3, s / 2 - s * 0.3); g.lineTo(s / 2, s / 2); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2.6; g.lineJoin = 'round'; g.strokeRect(-s / 2, -s / 2, s, s); g.beginPath(); g.moveTo(-s / 2, -s / 2); g.lineTo(-s / 2 + s * 0.3, -s / 2 - s * 0.3); g.lineTo(s / 2 + s * 0.3, -s / 2 - s * 0.3); g.lineTo(s / 2 + s * 0.3, s / 2 - s * 0.3); g.lineTo(s / 2, s / 2); g.moveTo(s / 2, -s / 2); g.lineTo(s / 2 + s * 0.3, -s / 2 - s * 0.3); g.stroke(); g.restore(); }
function strand(g, x0, y0, len, ang, f, t, seed) { if (t <= 0) return; const q = rng(seed); const ph = q() * 6; const pts = []; for (let k = 0; k <= 24; k++) { const u = (k / 24) * t; const along = u * len, side = Math.sin(u * 9 + f * 0.18 + ph) * 22 * u; pts.push([x0 + Math.cos(ang) * along - Math.sin(ang) * side, y0 + Math.sin(ang) * along + Math.cos(ang) * side]); }
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 15; poly(g, pts, false); g.stroke(); g.strokeStyle = '#7BC943'; g.lineWidth = 9; poly(g, pts, false); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; poly(g, pts, false); g.stroke(); g.restore(); }
function slashLine(g, x0, y0, x1, y1, t) { if (t <= 0) return; const x = lerp(x0, x1, eo(t)), y = lerp(y0, y1, eo(t)); g.save(); g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 30; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.strokeStyle = RED; g.lineWidth = 20; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.restore(); }
const shake = (f, ev, amp, dur = 8) => { const d = f - ev; if (d < 0 || d > dur * 3) return [0, 0]; const k = amp * Math.exp(-d / dur); return [k * Math.sin(d * 2.3), k * Math.cos(d * 1.7)]; };

// ---------------- pile layouts (deterministic)
function pileSpots(seed, n, cx, base, w, rowH, size) {
  /* a mound: the bottom row spans w, each row above holds one fewer item, items jittered and overlapping like a real heap */
  const q = rng(seed), out = []; const sp = size * 1.15; let cnt = Math.max(2, Math.floor(w / sp)), i = 0, row = 0;
  while (i < n) { const c = Math.max(1, Math.min(cnt, n - i)); const rw = (c - 1) * sp; for (let k = 0; k < c; k++, i++) out.push({ x: cx - rw / 2 + k * sp + (q() - 0.5) * size * 0.35, y: base - row * rowH - q() * 5, rot: (q() - 0.5) * 0.9, k: i }); row++; cnt = Math.max(1, cnt - 1); }
  return out.sort((a, b) => a.y - b.y);
}
const flight = (from, to, t, lift) => { const x = lerp(from.x, to.x, t), y = lerp(from.y, to.y, t) - lift * Math.sin(Math.PI * t); return [x, y]; };
// ---------------- shared small parts (from english-22/23): face
function faceOn(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, o.mood ?? 0);
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.3); g.lineCap = 'round'; g.beginPath();
  if ((o.mood ?? 0) < -0.2) g.arc(x, y + r * 2.3, r * 0.7, Math.PI + 0.4, -0.4); else g.arc(x, y + r * 1.5, r * (0.9 + 0.4 * (o.mood ?? 0)), 0.25, Math.PI - 0.25); g.stroke();
  g.fillStyle = 'rgba(255,110,120,0.55)'; g.beginPath(); g.ellipse(x - r * 2.6, y + r * 1.0, r * 0.6, r * 0.36, 0, 0, 7); g.ellipse(x + r * 2.6, y + r * 1.0, r * 0.6, r * 0.36, 0, 0, 7); g.fill();
}
// ================= english-40 parts: banana slice ("coin") characters in 3/4 view, a mashed-banana blob character, a whole banana, a fork,
// coral bowls, a glass measuring cup (slices with air gaps vs packed mash), banana chips; shared from english-37..39: arms, scale readout
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
const blinkAt = (f, p, o = 0) => ((f + o) % p > p - 5 ? 1 : 0);

// ---------------- face for the banana characters (eyes + mouth + cheeks); mood < -0.2 = worried "o", > 0.6 = open grin
function bFace(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0, ink = '#3A1E06'; g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.45, r * 0.58, 0, 0, 7); g.fill(); }
  else if (m > 0.6) { g.fillStyle = ink; g.beginPath(); g.arc(x, y + r * 1.4, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 1.95, r * 0.42, r * 0.2, 0, 0, 7); g.fill(); }
  else { g.strokeStyle = ink; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.3, r * (0.65 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,120,110,0.5)'; g.beginPath(); g.ellipse(x - r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
// ---------------- banana slice (coin), 3/4 view. (x, y) = centre of the top face, r = horizontal radius.
/* o: a, rot, face {look, blink, mood} (null = plain), arms [la, ra] (0 down .. 1 up), squish [sx, sy], noShadow, seed */
function coin(g, x, y, r, o = {}) {
  const A = o.a ?? 1; if (A <= 0 || r < 2) return; const ry = r * 0.52, th = r * 0.3, lw = Math.max(2, r * 0.035), seed = o.seed ?? 3;
  g.save(); g.globalAlpha *= clamp(A); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  if (o.squish) { const [sx, sy] = o.squish; g.translate(0, ry + th); g.scale(sx, sy); g.translate(0, -(ry + th)); }
  if (!o.noShadow) softShadow(g, 0, ry + th + 4, r * 1.05, r * 0.16, 0.26);
  // side band (peel-side flesh), front half dropped by th
  g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, Math.PI); g.lineTo(-r, th); g.ellipse(0, th, r, ry, 0, Math.PI, 0, true); g.closePath();
  const sg = g.createLinearGradient(0, 0, 0, ry + th); sg.addColorStop(0, '#F5DB8C'); sg.addColorStop(1, '#CFA44A'); g.fillStyle = sg; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  // top face: cream flesh, a faint inner ring, the three-part seed star with tiny dark seeds
  const tg = g.createRadialGradient(-r * 0.2, -ry * 0.3, r * 0.05, 0, 0, r * 1.05); tg.addColorStop(0, '#FFF8D8'); tg.addColorStop(0.7, '#FCE7A6'); tg.addColorStop(1, '#F1D07A'); g.fillStyle = tg; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(214,180,96,0.7)'; g.lineWidth = Math.max(1.2, r * 0.025); g.beginPath(); g.ellipse(0, 0, r * 0.8, ry * 0.8, 0, 0, 7); g.stroke();
  const sy0 = o.face ? -ry * 0.42 : 0, ss = r * (o.face ? 0.2 : 0.28);
  g.fillStyle = 'rgba(205,170,92,0.85)'; for (let k = 0; k < 3; k++) { const an = -Math.PI / 2 + k * 2.094; g.beginPath(); g.ellipse(Math.cos(an) * ss * 0.55, sy0 + Math.sin(an) * ss * 0.55 * 0.52, ss * 0.55, ss * 0.2, an, 0, 7); g.fill(); }
  g.fillStyle = '#5A3A14'; for (let k = 0; k < 6; k++) { const an = k * 1.047 + seed; g.beginPath(); g.arc(Math.cos(an) * ss * 0.75, sy0 + Math.sin(an) * ss * 0.75 * 0.52, Math.max(1, r * 0.028), 0, 7); g.fill(); }
  softGlow(g, -r * 0.35, -ry * 0.35, r * 0.4, '255,255,255', 0.35);
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.stroke();
  if (o.arms) { const lwA = Math.max(4, r * 0.06), L = r * 0.5, ay = ry * 0.3 + th * 0.5;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = s * r * 0.97, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) bFace(g, 0, ry * 0.12, Math.max(4, r * 0.12), o.face);
  g.restore();
}
// ---------------- mashed banana blob character: lumpy cream mound with fork-tine grooves and seed flecks. (x, y) = base centre, w = width
/* o: a, h (height factor), face, arms, squish, noShadow, seed, wob (0..1 wobble of the outline) */
function mashBlob(g, x, y, w, o = {}) {
  const A = o.a ?? 1; if (A <= 0 || w < 4) return; const h = w * 0.5 * (o.h ?? 1), seed = o.seed ?? 9, q0 = rng(seed), k = [q0() * 6, q0() * 6, q0() * 6], wob = o.wob ?? 0, lw = Math.max(2.5, w * 0.012);
  g.save(); g.globalAlpha *= clamp(A); const GA = g.globalAlpha; g.translate(x, y);
  if (o.squish) { const [sx, sy] = o.squish; g.scale(sx, sy); }
  if (!o.noShadow) softShadow(g, 0, 4, w * 0.56, w * 0.07, 0.28);
  const pts = []; const by = w * 0.1;
  for (let i = 0; i <= 60; i++) { const t = Math.PI + (i / 60) * Math.PI, rn = 1 + 0.05 * Math.sin(5 * t + k[0] + wob * 2) + 0.035 * Math.sin(9 * t + k[1]) + 0.02 * Math.sin(15 * t + k[2]); pts.push([Math.cos(t) * w / 2 * rn, Math.sin(t) * h * rn]); }
  for (let i = 0; i <= 24; i++) { const t = (i / 24) * Math.PI; pts.push([Math.cos(t) * w / 2, Math.sin(t) * by]); }
  const gr = g.createLinearGradient(0, -h, 0, by); gr.addColorStop(0, '#FFF6D2'); gr.addColorStop(0.6, '#F7E2A0'); gr.addColorStop(1, '#DDBE6C'); g.fillStyle = gr; poly(g, pts); g.fill();
  g.save(); poly(g, pts); g.clip(); const q = rng(seed + 50);
  for (let i = 0; i < 26; i++) { const px = (q() - 0.5) * w * 0.9, py = -q() * h * 0.9, rr = w * (0.03 + q() * 0.04); g.fillStyle = q() < 0.5 ? 'rgba(255,253,236,0.75)' : 'rgba(214,176,92,0.45)'; g.beginPath(); g.ellipse(px, py, rr, rr * 0.6, q() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(190,150,70,0.6)'; g.lineWidth = Math.max(2, w * 0.012); g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ox = -w * 0.32 + i * w * 0.07; g.beginPath(); g.moveTo(ox, -h * 0.82); g.quadraticCurveTo(ox + w * 0.05, -h * 0.6, ox + w * 0.02, -h * 0.4); g.stroke(); }
  for (let i = 0; i < 4; i++) { const ox = w * 0.14 + i * w * 0.06; g.beginPath(); g.moveTo(ox, -h * 0.75); g.quadraticCurveTo(ox + w * 0.04, -h * 0.55, ox + w * 0.06, -h * 0.35); g.stroke(); }
  g.fillStyle = '#5A3A14'; for (let i = 0; i < 18; i++) { const px = (q() - 0.5) * w * 0.85, py = -q() * h * 0.85; g.globalAlpha = GA * (0.5 + 0.5 * q()); g.beginPath(); g.arc(px, py, Math.max(1, w * 0.006), 0, 7); g.fill(); } g.globalAlpha = GA;
  softGlow(g, -w * 0.18, -h * 0.7, w * 0.2, '255,255,255', 0.4);
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; poly(g, pts); g.stroke();
  if (o.arms) { const lwA = Math.max(4, w * 0.022), L = w * 0.22, ay = -h * 0.3;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = s * w * 0.46, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) bFace(g, 0, -h * 0.5, Math.max(5, w * 0.055), o.face);
  g.restore();
}
// ---------------- whole banana: a curved crescent, peel yellow, brown tips. (x, y) = centre, L = length
function banana(g, x, y, L, rot = 0, o = {}) {
  const A = o.a ?? 1; if (A <= 0) return; g.save(); g.globalAlpha *= clamp(A); g.translate(x, y); g.rotate(rot);
  const T = L * 0.17, bend = L * 0.2, P = (u, side) => { const px = (u - 0.5) * L, py = -bend * (1 - Math.pow(2 * u - 1, 2)), wdt = T * Math.pow(Math.sin(Math.PI * u), 0.6); return [px, py + side * wdt * 0.5 + bend * 0.5]; };
  const top = Array.from({ length: 41 }, (_, i) => P(0.04 + 0.92 * i / 40, -1)), bot = Array.from({ length: 41 }, (_, i) => P(0.96 - 0.92 * i / 40, 1));
  const gr = g.createLinearGradient(0, -bend, 0, bend * 0.6 + T); gr.addColorStop(0, '#FFE873'); gr.addColorStop(0.55, '#FFD42E'); gr.addColorStop(1, '#D9A40F'); g.fillStyle = gr; poly(g, [...top, ...bot]); g.fill();
  g.strokeStyle = 'rgba(176,128,10,0.75)'; g.lineWidth = Math.max(1.5, L * 0.01); poly(g, Array.from({ length: 30 }, (_, i) => P(0.1 + 0.8 * i / 29, 0.25)), false); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; poly(g, [...Array.from({ length: 20 }, (_, i) => P(0.2 + 0.5 * i / 19, -0.62)), ...Array.from({ length: 20 }, (_, i) => P(0.7 - 0.5 * i / 19, -0.35))]); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, L * 0.016); g.lineJoin = 'round'; poly(g, [...top, ...bot]); g.stroke();
  const [sx, sy] = P(0.04, 0), [tx, ty] = P(0.96, 0);
  g.fillStyle = '#6B4A1F'; g.beginPath(); g.ellipse(tx, ty, L * 0.025, L * 0.03, 0, 0, 7); g.fill(); g.stroke();
  g.save(); g.translate(sx, sy); g.rotate(-0.5); g.fillStyle = '#8A7A2A'; g.beginPath(); g.roundRect(-L * 0.08, -L * 0.022, L * 0.09, L * 0.044, L * 0.012); g.fill(); g.stroke(); g.restore();
  if (o.face) bFace(g, 0, bend * 0.15, Math.max(4, L * 0.035), o.face);
  g.restore();
}
// ---------------- fork: (x, y) = tine tips; rot turns it about the tips (0 = tines pointing straight down, handle up)
function fork(g, x, y, s, rot = 0, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(rot);
  const tw = s * 0.26, tl = s * 0.32, gr = g.createLinearGradient(-tw, 0, tw, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.5, '#D6DEE6'); gr.addColorStop(1, '#8D9AA8');
  g.fillStyle = gr; g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, s * 0.018); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-tw / 2, -tl); for (let k = 0; k < 4; k++) { const x0 = -tw / 2 + k * tw / 3.4, x1 = x0 + tw * 0.13; g.lineTo(x0, -s * 0.02); g.quadraticCurveTo((x0 + x1) / 2, s * 0.02, x1, -s * 0.02); g.lineTo(x1, -tl * 0.55); if (k < 3) { const x2 = -tw / 2 + (k + 1) * tw / 3.4; g.quadraticCurveTo((x1 + x2) / 2, -tl * 0.62, x2, -tl * 0.55); } }
  g.lineTo(tw / 2, -tl); g.quadraticCurveTo(tw * 0.45, -tl - s * 0.12, tw * 0.13, -tl - s * 0.2); g.lineTo(tw * 0.2, -s * 1.12); g.quadraticCurveTo(tw * 0.36, -s * 1.32, 0, -s * 1.42); g.quadraticCurveTo(-tw * 0.36, -s * 1.32, -tw * 0.2, -s * 1.12); g.lineTo(-tw * 0.13, -tl - s * 0.2); g.quadraticCurveTo(-tw * 0.45, -tl - s * 0.12, -tw / 2, -tl); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = Math.max(2, s * 0.012); g.beginPath(); g.moveTo(-tw * 0.02, -tl - s * 0.24); g.lineTo(-tw * 0.02, -s * 1.1); g.stroke();
  g.restore();
}
// ---------------- coral bowl (3/4 view): back (inside) and front (outside wall); (cx, cy) = rim centre, w = rim width
function dishBack(g, cx, cy, w) { const h = w * 0.13; g.fillStyle = '#FFE6D8'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#F6BCA4'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, Math.PI, Math.PI * 2); g.stroke(); }
function dishFront(g, cx, cy, w, shadow = true) {
  const h = w * 0.13, d = w * 0.33; if (shadow) softShadow(g, cx, cy + d + 8, w * 0.42, w * 0.05, 0.3);
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFC3A6'); gr.addColorStop(0.55, '#FF8F66'); gr.addColorStop(1, '#D9573A'); g.fillStyle = gr; g.fill(); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(cx - w * 0.28, cy + d * 0.45, w * 0.05, d * 0.28, 0.3, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.stroke(); /* front half only: the back rim is drawn behind the contents */
}
// slices piled in a bowl (deterministic heap); n coins, faces on the listed indices
function slicePile(g, cx, cy, w, n, f, o = {}) {
  const q = rng(o.seed ?? 21), r = o.r ?? w * 0.12, A = o.a ?? 1, spots = [];
  const rows = [[0.0, 0.62], [-0.55, 0.42], [-1.05, 0.22]]; let i = 0;
  for (const [dy, span] of rows) { const c = Math.max(1, Math.round((w * span * 2) / (r * 1.75))); for (let k = 0; k < c && i < n; k++, i++) spots.push({ x: cx + (c === 1 ? 0 : -w * span + (k / (c - 1)) * w * span * 2) + (q() - 0.5) * r * 0.4, y: cy + dy * r + (q() - 0.5) * r * 0.2, rot: (q() - 0.5) * 0.5, k: i }); }
  spots.sort((a, b) => a.y - b.y).forEach((s) => { const fc = (o.faces ?? []).indexOf(s.k); const drop = o.drop ? o.drop(s.k) : 0; if (drop < 0) return;
    coin(g, s.x, s.y - drop, r, { a: A, rot: s.rot, seed: s.k, noShadow: true, face: fc >= 0 ? { look: [Math.sin(f * 0.05 + s.k) * 0.5, -0.4], blink: blinkAt(f, 71 + s.k * 7, s.k * 11), mood: (o.mood ?? 0.5) } : null }); });
}
// ---------------- glass measuring cup (3/4 view): (cx, base) = bottom centre, w = width, h = height. Contents are drawn between back and front.
function cupBack(g, cx, base, w, h) {
  const ry = w * 0.14, top = base - h; softShadow(g, cx, base + 6, w * 0.62, w * 0.07, 0.25);
  g.fillStyle = 'rgba(225,250,255,0.42)'; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, Math.PI, 0); g.lineTo(cx + w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(34,8,30,0.45)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0); g.stroke();
}
function cupClip(g, cx, base, w, h) { const ry = w * 0.14, top = base - h; g.beginPath(); g.ellipse(cx, top, w / 2 - 6, ry - 3, 0, Math.PI, 0); g.lineTo(cx + w / 2 - 6, base); g.ellipse(cx, base, w / 2 - 6, ry - 3, 0, 0, Math.PI); g.closePath(); }
function cupFront(g, cx, base, w, h, o = {}) {
  const ry = w * 0.14, top = base - h;
  g.save(); g.fillStyle = 'rgba(235,252,255,0.14)'; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.ellipse(cx, top, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - w * 0.4, top + ry + 10, w * 0.05, h - ry - 26); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(cx - w * 0.31, top + ry + 16, w * 0.02, h - ry - 40);
  // measure marks on the right side, the top mark labelled "1 CUP"
  g.strokeStyle = '#E2463B'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { const my = top + ry + 8 + k * (h - ry - 20) / 4, L = k === 0 ? w * 0.2 : w * 0.11; g.beginPath(); g.moveTo(cx + w * 0.38 - L, my); g.lineTo(cx + w * 0.38, my); g.stroke(); }
  if (o.mark !== false) text(g, '1 CUP', cx + w * 0.18, top + ry + 2, `900 ${Math.round(w * 0.1)}px NDisplay`, '#E2463B', 'center', 0, 'fig');
  // handle on the left
  g.lineCap = 'round'; for (const [st, lw] of [[OUTLINE, w * 0.11], ['rgba(232,250,255,0.95)', w * 0.06]]) { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.moveTo(cx - w / 2, top + h * 0.2); g.bezierCurveTo(cx - w * 0.85, top + h * 0.2, cx - w * 0.85, top + h * 0.72, cx - w / 2, top + h * 0.72); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.stroke();
  g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke(); g.restore();
}
// slices in the cup: three per row, tilted, with air gaps between them; fill = 0..1 how many have dropped in
const CUPS = (() => { const q = rng(404), out = []; for (let row = 0; row < 5; row++) for (let k = 0; k < 3; k++) out.push({ u: (k - 1) * 0.3 + (row % 2 ? 0.08 : -0.04) + (q() - 0.5) * 0.06, v: row, rot: (q() - 0.5) * 1.3, k: row * 3 + k }); return out; })();
function cupSlices(g, cx, base, w, h, f, t, faces = []) {
  const r = w * 0.15, rowH = (h - w * 0.1) / 5.2;
  g.save(); cupClip(g, cx, base, w, h); g.clip();
  CUPS.forEach((s) => { const d = seg(t, s.k / 15 * 0.85, s.k / 15 * 0.85 + 0.15); if (d <= 0) return; const y1 = base - r * 0.55 - s.v * rowH, y = lerp(base - h - 140, y1, eo(d)) + (d >= 1 ? Math.sin(f * 0.12 + s.k) * 1.5 : 0); const fi = faces.indexOf(s.k);
    coin(g, cx + s.u * w, y, r, { rot: s.rot, seed: s.k, noShadow: true, face: fi >= 0 ? { look: [0.3 * Math.sin(f * 0.06 + s.k), -0.5], blink: blinkAt(f, 67 + s.k, s.k * 9), mood: 0.5 } : null }); });
  g.restore();
}
// packed mash in the cup up to level 0..1; a face on the front near the top
function cupMash(g, cx, base, w, h, f, lvl, face = null) {
  if (lvl <= 0) return; const ry = w * 0.14, top = base - h, sy = lerp(base, top + 4, lvl);
  g.save(); cupClip(g, cx, base, w, h); g.clip();
  const gr = g.createLinearGradient(0, sy, 0, base); gr.addColorStop(0, '#FFF3C8'); gr.addColorStop(1, '#E2C273'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx - w, base + ry); g.lineTo(cx - w, sy);
  for (let i = 0; i <= 20; i++) { const xx = cx - w / 2 + (i / 20) * w; g.lineTo(xx, sy + Math.sin(i * 1.7 + f * 0.05) * 5 + ry * 0.3 * Math.sin(Math.PI * i / 20)); } g.lineTo(cx + w, sy); g.lineTo(cx + w, base + ry); g.closePath(); g.fill();
  const q = rng(515); for (let i = 0; i < 30; i++) { const px = cx + (q() - 0.5) * w * 0.9, py = lerp(sy + 14, base, q()); g.fillStyle = q() < 0.5 ? 'rgba(255,252,232,0.7)' : 'rgba(200,160,80,0.4)'; g.beginPath(); g.ellipse(px, py, w * 0.04, w * 0.022, q() * 3, 0, 7); g.fill(); }
  g.fillStyle = '#5A3A14'; for (let i = 0; i < 16; i++) { const px = cx + (q() - 0.5) * w * 0.85, py = lerp(sy + 10, base, q()); g.beginPath(); g.arc(px, py, 2, 0, 7); g.fill(); }
  g.fillStyle = '#FFF6D6'; g.beginPath(); g.ellipse(cx, sy + ry * 0.3, w / 2 - 6, ry * 0.7, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,150,70,0.6)'; g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx - w * 0.25 + k * w * 0.12, sy + ry * 0.1); g.lineTo(cx - w * 0.2 + k * w * 0.12, sy + ry * 0.6); g.stroke(); }
  g.restore();
  if (face) bFace(g, cx, sy + ry + w * 0.12, Math.max(5, w * 0.07), face);
}
// white chip with a small banana icon and a value ("≈ 1.3")
function bananaChip(g, cx, cy, s, a, px = 58) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`;
  const tw = g.measureText(s).width, iw = px * 1.25, w = tw + iw + px * 0.9, hh = px * 1.25; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  banana(g, -w / 2 + px * 0.35 + iw / 2, -px * 0.12, iw, -0.35); text(g, s, -w / 2 + px * 0.55 + iw + tw / 2, px * 0.18, `900 ${px}px NDisplay`, INK, 'center', 0, 'fig'); g.restore();
}
// mash splat specks (fly out when the fork presses)
function splat(g, x, y, t, n, spread, seed) { if (t <= 0 || t >= 1) return; const q = rng(seed); for (let i = 0; i < n; i++) { const an = -Math.PI * (0.1 + 0.8 * q()), sp = spread * (0.5 + 0.5 * q()), px = x + Math.cos(an) * sp * eo(t), py = y + Math.sin(an) * sp * eo(t) + 200 * t * t, rr = 6 + q() * 10;
  g.save(); g.globalAlpha *= 1 - t; g.fillStyle = '#FBEAB0'; g.strokeStyle = OUTLINE; g.lineWidth = 2; g.beginPath(); g.ellipse(px, py, rr, rr * 0.75, q() * 3, 0, 7); g.fill(); g.stroke(); g.restore(); } }
// ---------------- frame-0 candidates (turquoise lagoon stage): A = a worried banana slice in a coral bowl with a fork about to press it, "MASHING / ADDS kcal?";
// B = a bowl of slices and a bowl of mash on two scales, both 118 g, "SLICED OR / MASHED?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1300, 60, 540, 1200, 1450); bg.addColorStop(0, '#8FF5E6'); bg.addColorStop(0.3, '#2BB6AE'); bg.addColorStop(0.66, '#0B5A60'); bg.addColorStop(1, '#04252A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = 'rgba(210,255,248,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 12; i++) { const q = rng(990 + i), y = ((q() * 1500 - ph * (0.8 + q() * 1.2)) % 1500 + 1500) % 1500 + 450; softGlow(g, 60 + q() * 960 + Math.sin(ph * 0.03 + i) * 20, y, 8 + q() * 16, '200,255,245', 0.35); }
  const vg = g.createLinearGradient(0, 250, 0, 1000); vg.addColorStop(0, 'rgba(2,24,28,0.74)'); vg.addColorStop(1, 'rgba(2,24,28,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1300); /* darker field behind the headline */
  g.fillStyle = '#06373B'; g.beginPath(); g.ellipse(540, 1790, 880, 230, 0, 0, 7); g.fill();
}
const BW0 = { x: 540, y: 1330, w: 840 }, HC = { x: 540, y: 1205, r: 205 }, FK = { x: 680, y: 1040 };
const press = (f, a) => eo(seg(f, a, a + 5)) * (1 - seg(f, a + 8, a + 16));
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, BW0.x, BW0.y - 60, 600, '170,255,240', 0.35);
  const p1 = press(ph, E.mashing), p2 = press(ph, E.mashing + 18), p = Math.max(p1, p2), morph = seg(ph, E.mashing + 22, E.mashing + 29);
  const happy = seg(ph, E.mashing + 34, E.mashing + 50), hop = Math.sin(Math.PI * seg(ph, E.no, E.no + 14)) * 46, flat = 0.08 * seg(ph, E.mashing + 5, E.mashing + 9);
  dishBack(g, BW0.x, BW0.y, BW0.w);
  slicePile(g, BW0.x, BW0.y + 84, 330, 6, ph, { r: 64, seed: 31 });
  if (morph < 1) coin(g, HC.x, HC.y, HC.r, { a: 1 - morph, seed: 2, squish: [1 + 0.2 * p + flat, 1 - 0.34 * p - flat], face: { look: [0.55, -0.9], blink: p > 0.3 ? 1 : (still ? 0 : blinkAt(f, 61, 20)), mood: -0.7 }, arms: [0.92 + 0.08 * Math.sin(ph * 0.5), 0.92 + 0.08 * Math.cos(ph * 0.45)] });
  if (morph > 0) { const m = back(morph); mashBlob(g, HC.x, HC.y + 0.82 * HC.r - hop, 470, { a: morph, h: lerp(0.35, 1, m), seed: 7, wob: ph * 0.08, face: { look: [0.1 * Math.sin(ph * 0.05), -0.4], blink: blinkAt(ph, 73, 30), mood: lerp(-0.4, 0.95, happy) }, arms: [lerp(0.2, 0.95, happy) + 0.1 * Math.sin(ph * 0.4), lerp(0.2, 0.8, happy) + 0.1 * Math.cos(ph * 0.35)] }); }
  splat(g, HC.x, HC.y, seg(ph, E.mashing + 4, E.mashing + 24), 7, 260, 5); splat(g, HC.x, HC.y + 20, seg(ph, E.mashing + 22, E.mashing + 44), 10, 330, 9);
  burstFX(g, HC.x, HC.y + 40, seg(ph, E.mashing + 22, E.mashing + 36), 40, 260, 14, '255,246,200');
  dishFront(g, BW0.x, BW0.y, BW0.w);
  const fo = seg(ph, E.mashing + 36, E.mashing + 48), fs = 1 - 0.3 * fo; /* the fork fades and shrinks in place */
  g.save(); g.translate(FK.x, FK.y); g.scale(fs, fs); g.translate(-FK.x, -FK.y); fork(g, FK.x - 70 * p, FK.y + 140 * p + 6 * Math.sin(ph * 0.4), 330, 0.95, 1 - fo); g.restore();
}
const SCB = { l: 300, r: 780, top: 1270, w: 340 }, RIMB = SCB.top - 99;
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 560, '170,255,240', 0.3);
  drawScale(g, SCB.l, SCB.top, SCB.w, null, null, 0, true); scaleText(g, SCB.l, SCB.top, SCB.w, '118 g');
  drawScale(g, SCB.r, SCB.top, SCB.w, null, null, 0, true); scaleText(g, SCB.r, SCB.top, SCB.w, '118 g');
  dishBack(g, SCB.l, RIMB, 300); slicePile(g, SCB.l, RIMB + 30, 150, 6, ph, { r: 40, seed: 41, faces: [3, 5], mood: 0.7 }); dishFront(g, SCB.l, RIMB, 300, false);
  dishBack(g, SCB.r, RIMB, 300); mashBlob(g, SCB.r, RIMB + 30, 220, { h: 0.75, noShadow: true, seed: 12, wob: ph * 0.08, face: { look: [-0.5, -0.3], blink: still ? 0 : blinkAt(f, 79), mood: 0.8 }, arms: [0.85, 0.4] }); dishFront(g, SCB.r, RIMB, 300, false);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['MASHING', 'ADDS kcal?'] : ['SLICED OR', 'MASHED?'], A = which === 'A';
  const px = big ? (A ? [184, 176] : [170, 184]) : (A ? [150, 144] : [140, 150]), ys = big ? (A ? [634, 822] : [624, 812]) : (A ? [614, 792] : [604, 784]), cx = big ? 530 : 540, mw = big ? 790 : 720;
  label(g, l1, cx, ys[0], px[0], WHITE, a, -0.03, mw); label(g, l2, cx, ys[1], px[1], YELLOW, a, -0.03, mw);
}

const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  const out = 1 - seg(f, E.whipAB - 4, E.whipAB + 2); /* drawn lower: the hook camera pushes in */
  label(g, 'GRAM FOR GRAM', 540, 760, 96, WHITE, seg(f, E.gram, E.gram + 8) * out, -0.03, 630);
  kinetic(g, 'NO CHANGE', 540, 900, 130, YELLOW, seg(f, E.no, E.no + 8) * out, f, E.no, -0.03, 630);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-1600, 0, bounce(t)), squash(t)]; };
const count = (f, a, b, v) => Math.round(v * eo(seg(f, a, b)));
const GS = 1.22, toS = (x, y) => [540 + (x - 540) * GS, 1340 + (y - 1340) * GS];

// ---------------- B: USDA: one medium banana (118 g) sliced, one mashed: ≈ 105 kcal either way
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#F1FFFB', '#1C9D98', f, 301, 540, 1000, cam); counter(g, 1440, '#BFEDE6');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6), hi = seg(f, E.k105, E.k105 + 6);
  g.save(); g.translate(540, 1340); g.scale(GS, GS); g.translate(-540, -1340); /* props enlarged about the counter */
  drawScale(g, SCB.l, SCB.top, SCB.w, null, jit, hi, true); scaleText(g, SCB.l, SCB.top, SCB.w, `${count(f, E.sliced + 4, E.sliced + 26, 118)} g`);
  drawScale(g, SCB.r, SCB.top, SCB.w, null, jit, hi, true); scaleText(g, SCB.r, SCB.top, SCB.w, `${count(f, E.mashed + 4, E.mashed + 22, 118)} g`);
  [[SCB.l, E.land1, 0], [SCB.r, E.land2, 1]].forEach(([x, ev, side]) => {
    const [dy, [sx, sy]] = landY(f, ev); g.save(); g.translate(x, SCB.top + dy); g.scale(sx, sy); g.translate(-x, -SCB.top);
    dishBack(g, x, RIMB, 300);
    if (side === 0) slicePile(g, x, RIMB + 30, 150, 6, f, { r: 44, seed: 41, faces: [3, 5], mood: 0.7, drop: (k) => { const t = seg(f, E.sliced + 3 + k * 1.6, E.sliced + 13 + k * 1.6); return t <= 0 ? -1 : (1 - eo(t)) * 220; } });
    else if (f >= E.mashed + 3) { const m = back(seg(f, E.mashed + 3, E.mashed + 15)), ok = seg(f, E.mashed + 12, E.mashed + 20);
      mashBlob(g, x, RIMB + 30, 240, { h: lerp(0.25, 0.8, m), noShadow: true, seed: 12, wob: f * 0.08, face: { look: [-0.5 * ok, -0.3], blink: ok < 1 ? 1 - ok : blinkAt(f, 79), mood: 0.8 * ok }, arms: [0.3 + 0.55 * ok + 0.1 * Math.sin(f * 0.3) * ok, 0.4] }); }
    dishFront(g, x, RIMB, 300, false); g.restore(); });
  g.restore();
  // two medium bananas drop in above the bowls: the left one pops into slices, the right one is squashed into mash
  const [lx] = toS(SCB.l, 0), [rx] = toS(SCB.r, 0), hy = 940, inB = (k) => bounce(seg(f, E.one - 6 + k * 4, E.one + 8 + k * 4));
  if (f < E.sliced + 4) banana(g, lx, lerp(-200, hy, inB(0)) + Math.sin(f * 0.15) * 6, 300, 0.12, { a: 1 - seg(f, E.sliced, E.sliced + 4), face: { look: [0, 0.8], blink: blinkAt(f, 57), mood: 0.8 } });
  if (f < E.mashed + 4) { const sq = seg(f, E.mashed - 4, E.mashed + 1); g.save(); g.translate(rx, hy + 40); g.scale(1 + 0.3 * sq, 1 - 0.55 * sq); g.translate(-rx, -(hy + 40));
    banana(g, rx, lerp(-200, hy, inB(1)) + 130 * sq * sq + Math.sin(f * 0.15 + 1) * 6, 300, -0.12, { a: 1 - seg(f, E.mashed + 1, E.mashed + 4), face: { look: [0, 0.8], blink: sq > 0.2 ? 1 : blinkAt(f, 63), mood: sq > 0.2 ? -0.5 : 0.8 } }); g.restore(); }
  burstFX(g, lx, hy, seg(f, E.sliced, E.sliced + 14), 20, 150, 12, '255,240,180'); splat(g, rx, 1110, seg(f, E.mashed + 2, E.mashed + 20), 8, 200, 17);
  chip(g, 300, 1010, 'SLICED', '#B8860B', seg(f, E.sliced + 4, E.sliced + 12) * endA, 54); chip(g, 765, 1010, 'MASHED', '#B8860B', seg(f, E.mashed + 4, E.mashed + 12) * endA, 54);
  label(g, '=', 540, 1215, 120, WHITE, seg(f, E.k105 + 4, E.k105 + 12) * endA, 0, 120);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.one - 6, E.one)), -0.02, 720);
  label(g, '1 MEDIUM BANANA', 540, 650, 110, WHITE, seg(f, E.one, E.one + 8) * (1 - seg(f, E.k105 - 6, E.k105)), -0.02, 700);
  kinetic(g, '≈ 105 kcal', 540, 658, 170, YELLOW, seg(f, E.k105, E.k105 + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.k105, -0.03, 680);
  label(g, 'EITHER WAY', 540, 800, 72, WHITE, seg(f, E.k105 + 6, E.k105 + 14) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), 0, 600);
}

// ---------------- C: texture changes (the fork mashes one bowl), nutrients don't: sugar 14 g, fibre 3.1 g, potassium 422 mg per medium banana either way
const TB = { l: 280, r: 800, y: 1300, w: 470 }, FK2 = { x: 850, y: 1080 };
const ROWS = [['SUGAR', '14 g', 'sugar', 890], ['FIBRE', '3.1 g', 'fibre', 1000], ['POTASSIUM', '422 mg', 'potas', 1110]];
function sceneTex(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1250, 560, '170,255,240', 0.25);
  const endA = 1 - seg(f, E.whipCD - 2, E.whipCD + 6), p = Math.max(press(f, E.mash), press(f, E.mash + 14)), morph = seg(f, E.mash + 18, E.mash + 25), same = seg(f, E.not, E.not + 10);
  dishBack(g, TB.l, TB.y, TB.w); slicePile(g, TB.l, TB.y + 46, 235, 6, f, { r: 60, seed: 51, faces: [3, 5], mood: 0.4 + 0.5 * same }); dishFront(g, TB.l, TB.y, TB.w);
  dishBack(g, TB.r, TB.y, TB.w);
  if (morph < 1) { g.save(); g.translate(TB.r, TB.y + 70); g.scale(1 + 0.15 * p, 1 - 0.3 * p); g.translate(-TB.r, -(TB.y + 70)); slicePile(g, TB.r, TB.y + 46, 235, 6, f, { r: 60, seed: 52, a: 1 - morph, faces: [5], mood: -0.5 }); g.restore(); }
  if (morph > 0) { const m = back(morph), ok = seg(f, E.mash + 30, E.mash + 40); mashBlob(g, TB.r, TB.y + 70, 370, { a: morph, h: lerp(0.3, 0.72, m), noShadow: true, seed: 14, wob: f * 0.08, face: { look: [-0.3, -0.5 + 0.2 * Math.sin(f * 0.07)], blink: blinkAt(f, 83, 10), mood: lerp(-0.3, 0.9, Math.max(ok * 0.6, same)) }, arms: [0.3 + 0.6 * same + 0.1 * Math.sin(f * 0.3), 0.3 + 0.5 * ok] }); }
  splat(g, TB.r, TB.y - 20, seg(f, E.mash + 4, E.mash + 22), 7, 220, 23); splat(g, TB.r, TB.y - 10, seg(f, E.mash + 18, E.mash + 38), 9, 280, 29);
  dishFront(g, TB.r, TB.y, TB.w);
  const fo = seg(f, E.mash + 30, E.mash + 42), fs = 1 - 0.3 * fo;
  g.save(); g.translate(FK2.x, FK2.y); g.scale(fs, fs); g.translate(-FK2.x, -FK2.y); fork(g, FK2.x - 30 * p, FK2.y + 180 * p, 330, 0.55, 1 - fo); g.restore();
  // identical values per medium banana, row by row
  ROWS.forEach(([nm, v, ev, y], i) => { const a = seg(f, E[ev], E[ev] + 8) * endA; if (a <= 0) return;
    chip(g, 540, y, `${nm}  ${v}`, '#9A6B00', a, 60); ringPulse(g, 540, y - 14, seg(f, E[ev] + 2, E[ev] + 20), 60, 420, '190,255,240'); });
  label(g, '=', 540, 1225, 130, WHITE, same * endA, 0, 140); /* same values in both bowls */
  kinetic(g, 'SQUISH!', 640, 860, 110, YELLOW, seg(f, E.mash + 2, E.mash + 8) * (1 - seg(f, E.texture - 8, E.texture - 2)), f, E.mash + 2, -0.08, 380);
  label(g, 'TEXTURE', 540, 650, 150, WHITE, seg(f, E.texture, E.texture + 8) * (1 - seg(f, E.not - 6, E.not)), -0.03 + 0.03 * Math.sin(f * 0.2), 720);
  kinetic(g, 'SAME INSIDE', 540, 655, 140, YELLOW, same * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.not, -0.03, 720);
}

// ---------------- D: one cup: slices leave air gaps (150 g, ≈ 1.3 bananas, ≈ 135 kcal); mash packs in (225 g, ≈ 1.9 bananas, ≈ 200 kcal)
const GS3 = 1.15, CW = 230, CH = 220, CB = SCB.top - CW * 0.14;
const CL = 310, CR = 770, toS3 = (x, y) => [540 + (x - 540) * GS3, 1340 + (y - 1340) * GS3];
function sceneCups(g, f, jit, cam) {
  bgScene(g, '#F4FBFF', '#4FAEE0', f, 351, 540, 1000, cam); counter(g, 1440, '#D6EDF8');
  const endA = 1 - seg(f, E.whipDE - 2, E.whipDE + 6), hiR = seg(f, E.half, E.half + 6), lvl = eo(seg(f, E.mash2, E.mash2 + 16));
  g.save(); g.translate(540, 1340); g.scale(GS3, GS3); g.translate(-540, -1340);
  drawScale(g, CL, SCB.top, SCB.w, null, jit, 0, true); scaleText(g, CL, SCB.top, SCB.w, `${count(f, E.cup + 2, E.cup + 28, 150)} g`);
  drawScale(g, CR, SCB.top, SCB.w, null, jit, hiR, true); scaleText(g, CR, SCB.top, SCB.w, `${count(f, E.mash2 + 2, E.mash2 + 22, 225)} g`);
  cupBack(g, CL, CB, CW, CH); cupSlices(g, CL, CB, CW, CH, f, seg(f, E.cup, E.cup + 26), [1, 9, 13]); cupFront(g, CL, CB, CW, CH);
  cupBack(g, CR, CB, CW, CH);
  const ok = seg(f, E.mash2 + 16, E.mash2 + 24);
  cupMash(g, CR, CB, CW, CH, f, lvl, lvl > 0.7 ? { look: [-0.3, -0.3 + 0.2 * Math.sin(f * 0.06)], blink: ok < 1 ? 1 - ok : blinkAt(f, 77), mood: 0.4 + 0.5 * hiR } : null);
  cupFront(g, CR, CB, CW, CH);
  // a dollop of mash drops into the right cup
  if (f >= E.mash2 - 8 && f < E.mash2 + 4) { const t = seg(f, E.mash2 - 8, E.mash2 + 2); mashBlob(g, CR, lerp(CB - CH - 260, CB - CH + 40, t * t), 170, { h: 0.8, noShadow: true, seed: 15, a: 1 - seg(f, E.mash2 + 1, E.mash2 + 4) }); }
  g.restore();
  const [lx] = toS3(CL, 0), [rx] = toS3(CR, 0), cx2 = (x) => x < 540 ? 310 : 740;
  bananaChip(g, cx2(lx), 880, '≈ 1.3', seg(f, E.banana2 - 12, E.banana2 - 4) * (1 - seg(f, E.k135 - 4, E.k135)), 56);
  bananaChip(g, cx2(rx), 880, '≈ 1.9', seg(f, E.banana2 - 6, E.banana2 + 2) * (1 - seg(f, E.k200 - 4, E.k200)), 56);
  chip(g, cx2(rx), 880, '≈ 200 kcal', '#D8342A', seg(f, E.k200, E.k200 + 8) * endA, 54); chip(g, cx2(lx), 880, '≈ 135 kcal', INK, seg(f, E.k135, E.k135 + 8) * endA, 54);
  label(g, '1 CUP EACH', 540, 650, 140, WHITE, seg(f, E.cup, E.cup + 8) * (1 - seg(f, E.half - 6, E.half)), -0.02, 720);
  kinetic(g, '×1.5', 540, 668, 190, YELLOW, seg(f, E.half, E.half + 8) * (1 - seg(f, E.k200 - 8, E.k200 - 2)), f, E.half, -0.04, 600);
  label(g, 'MORE BANANA', 540, 790, 72, WHITE, seg(f, E.banana2 - 12, E.banana2 - 4) * (1 - seg(f, E.k200 - 8, E.k200 - 2)), 0, 600);
  label(g, 'PER CUP', 540, 650, 150, WHITE, seg(f, E.k200, E.k200 + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), -0.02, 720);
}

// ---------------- E: payoff: weigh it (the cup of mash reads 225 g) or log the USDA cup measure that matches the texture
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1300, 560, '170,255,240', 0.3);
  const top = 1230, sw = 400, base = top - CW * 0.14, ck = seg(f, E.texture2, E.texture2 + 8), [dy, [sx, sy]] = landY(f, E.weigh), PS = 1.1, landed = f >= E.weigh + 1;
  g.save(); g.translate(540, top); g.scale(PS, PS); g.translate(-540, -top); g.translate(540, top + dy); g.scale(sx, sy); g.translate(-540, -top);
  drawScale(g, 540, top, sw, null, jit, ck, true); if (landed) scaleText(g, 540, top, sw, '225 g'); /* the readout lights up on landing */
  cupBack(g, 540, base, CW, CH); cupMash(g, 540, base, CW, CH, f, 1, { look: [-0.4 + 0.2 * Math.sin(f * 0.05), -0.5], blink: blinkAt(f, 71), mood: 0.4 + 0.55 * ck }); cupFront(g, 540, base, CW, CH, { mark: landed });
  g.restore();
  const wave = Math.sin(f * 0.35);
  coin(g, 165, 1320, 96, { seed: 4, face: { look: [0.6, -0.4], blink: blinkAt(f, 67, 12), mood: 0.5 + 0.4 * ck }, arms: [0.3, 0.6 + 0.3 * wave] });
  coin(g, 915, 1340, 84, { seed: 8, face: { look: [-0.6, -0.4], blink: blinkAt(f, 89, 40), mood: 0.5 + 0.4 * ck }, arms: [0.5 + 0.4 * ck, 0.3] });
  chip(g, 540, 770, '1 CUP SLICED = 150 g', INK, seg(f, E.log, E.log + 8) * (1 - 0.6 * ck), 52);
  chip(g, 540, 870, '1 CUP MASHED = 225 g', ck > 0 ? mix('#16201A', '#1F8A4C', ck) : INK, seg(f, E.cupP, E.cupP + 8), 52);
  label(g, '✓', 180, 898, 84, '#3BD16F', ck, 0, 120); /* a tick box in front of the matching measure */
  label(g, 'WEIGH IT', 540, 650, 150, WHITE, seg(f, E.weigh, E.weigh + 8) * (1 - seg(f, E.log - 6, E.log)), -0.02, 720);
  kinetic(g, 'OR LOG THE CUP', 540, 650, 120, YELLOW, seg(f, E.log, E.log + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.log, -0.02, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.gram + 6)); z *= 1 + 0.06 * p; cy += 60 * p; }
  const kicks = [E.no, E.k105, E.texture, E.half, E.k200, E.k135, E.texture2].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.land1 + 1, 8), shake(f, E.land2 + 1, 6), shake(f, E.weigh + 1, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a turquoise square wipe; a banana slice and a mash blob high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#8FF5E6'); gr.addColorStop(0.45, '#1FA39C'); gr.addColorStop(1, '#04252A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(210,255,248,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1040, pop);
  coin(g, lerp(300, 350, hi5), my + Math.sin(f * 0.13) * 8, 150, { seed: 61, face: { look: [0.6, -0.2], mood: 1, blink: blinkAt(f, 89) }, arms: [0.2, 0.6 + 0.5 * hi5] });
  mashBlob(g, lerp(780, 730, hi5), my + 123 + Math.sin(f * 0.13 + 1) * 8, 300, { seed: 62, h: 0.85, wob: f * 0.08, face: { look: [-0.6, -0.2], mood: 1, blink: blinkAt(f, 97) }, arms: [0.6 + 0.5 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 540, my - 60, seg(f, E.hi5, E.hi5 + 14), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', 'rgba(255,255,255,0.0)', 'left', 0, 'cta-shine'); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - R0, cy - 90, ww + 2 * R0 + gap + 20, 180); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the mash bowl, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneTex, sceneCups, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive', x: toS(SCB.r, 0)[0], y: 1150, col: '#FFF3C8' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, E.hw0, E.hw0 + 8)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 6; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b); ctx.lineTo(a, b + len * v); } else { ctx.moveTo(b, a); ctx.lineTo(b + len * v, a); } ctx.stroke(); } ctx.restore(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2);
  let cur = 0; TRANS.forEach((t, i) => { if (f >= t.at + t.d / 2) cur = i + 1; });
  const ti = TRANS.findIndex((t) => f >= t.at && f < t.at + t.d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (ti < 0) paintScene(g, cur, f, jit);
  else {
    const t = TRANS[ti], p = (f - t.at) / t.d; paintScene(gA, ti, f, jit); paintScene(gB, ti + 1, f, jit);
    const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    if (t.type === 'dive') {
      g.fillStyle = t.col; g.fillRect(0, 0, W, H);
      g.save(); g.translate(540, 1000); g.scale(lerp(0.75, 1, e), lerp(0.75, 1, e)); g.translate(-540, -1000); g.drawImage(offB, 0, 0); g.restore();
      g.save(); g.globalAlpha = 1 - e; g.translate(t.x, t.y); g.scale(lerp(1, 2.6, e), lerp(1, 2.6, e)); g.translate(-t.x, -t.y); g.drawImage(offA, 0, 0); g.restore(); g.globalAlpha = 1;
      softGlow(g, 540, 1000, 900 * v + 10, '255,255,255', 0.5 * v);
    } else {
      for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti, V);
    }
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  drawCTA(g, f, rng(5000 + Math.floor(f / 2) * 2));
  g.setTransform(1, 0, 0, 1, 0, 0);
  captions(g, f);
}
function drawThumb(which = 'A') {
  FRAME = -1; g.setTransform(1, 0, 0, 1, 0, 0);
  if (which === 'A') heroA(g, 0, true); else heroB(g, 0, true);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  heroWords(g, 1, true, which);
}

const args = process.argv.slice(2), si = args.indexOf('--still');
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
if (args.includes('--thumb')) { const cand = args.includes('--candB') ? 'B' : 'A'; drawThumb(cand); fs.writeFileSync(path.join(here, 'build', cand === 'A' ? 'thumbnail.png' : 'thumbnail-candB.png'), await canvas.encode('png')); fs.writeFileSync(path.join(here, 'build', 'textlog-thumb.json'), JSON.stringify(TEXT_LOG)); process.exit(0); }
if (si >= 0) { for (const s of args[si + 1].split(',')) { draw(Number(s)); fs.writeFileSync(path.join(here, 'build', `f${s.padStart(3, '0')}.png`), await canvas.encode('png')); } fs.writeFileSync(path.join(here, 'build', 'textlog-stills.json'), JSON.stringify(TEXT_LOG)); }
else {
  const out = path.join(here, 'build', 'video-noaudio.mp4'); const t0 = Date.now();
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < N; f++) { draw(f); if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(1) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  fs.writeFileSync(path.join(here, 'build', 'textlog.json'), JSON.stringify(TEXT_LOG)); console.log('done', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}
