// CalMeter English 30 s english-30 (batch 30, 2026-12-03): iceberg vs romaine, "JUST WATER?".
// The requested "why toasted bread weighs less than the same slice before toasting" is water leaving a food (english-08 raisins, english-10 roasted chickpeas,
// english-13 rice, english-17 watermelon) and bread was english-27's subject; batch 29 was frozen peas. So a substantially different subject was chosen:
// lettuce is ~95-96 % water either way, but romaine carries almost five times iceberg's folate.
// USDA SR Legacy FDC 169247 romaine raw 136 ug DFE folate / 100 g, 94.6 g water; FDC 169248 iceberg raw 29 ug, 95.6 g water; US DV 400 ug DFE (21 CFR 101.9)
// -> 34 % vs 7 % of a day per 100 g. MedlinePlus Folic acid: a B vitamin that helps the body make healthy new cells.
// Frame 0 = winner of two candidates (A: an iceberg lettuce floating like an iceberg at sea, tip above, bulk below; B: a lettuce inside a giant water drop):
// the sea rises inside the head to 96 % -> whip to twin gauges (iceberg 96 %, romaine 95 %) -> dive into the dry cap: folate gems (1 gem = 10 ug) 3 vs 14,
// "~5x FOLATE" -> whip to a cell that divides, "NEW CELLS" -> vertical whip to day rings (34 % vs 7 %), "SAME WATER, DIFFERENT LEAF" -> the sea rises for the CTA.
// Shared engine from english-20..29 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- lettuce parts (original drawings)
const ICE_L = '#E9FBD0', ICE_M = '#BDEB8E', ICE_D = '#7FC25A', ROM_L = '#8EDB5E', ROM_M = '#3FA535', ROM_D = '#1E6E26', RIB = '#EEF9D6', SEA = '#0E3B66', SEA_D = '#06203D', WATER = '90,180,255', GEM = '#2BD07A', GEM_D = '#0E8A4A';
function icePath(g, r) { g.beginPath(); for (let k = 0; k <= 40; k++) { const a = (k / 40) * 6.283, w = 1 + 0.035 * Math.sin(a * 9) + 0.02 * Math.sin(a * 17); const x = Math.cos(a) * r * w * 1.04, y = Math.sin(a) * r * w * 0.96; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); }
function iceM(g, x, y, r, f, o = {}) {
  /* the iceberg-lettuce mascot: a round crisp head of pale crinkly leaves; o.water 0..1 fills it like a gauge (bottom up); o.face */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = r * 0.06; g.beginPath(); g.moveTo(sd * r * 0.95, r * 0.1); g.quadraticCurveTo(sd * r * 1.3, r * 0.15, sd * r * 1.38, lerp(r * 0.55, -r * 0.55, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * r * 1.38, lerp(r * 0.55, -r * 0.55, up), r * 0.075, 0, 7); g.fill(); g.lineWidth = r * 0.02; g.stroke(); });
  icePath(g, r); const gr = g.createRadialGradient(-0.3 * r, -0.35 * r, r * 0.1, 0, 0, r * 1.1); gr.addColorStop(0, '#FBFFF2'); gr.addColorStop(0.55, ICE_L); gr.addColorStop(1, ICE_M); g.fillStyle = gr; g.fill();
  g.save(); icePath(g, r); g.clip();
  // overlapping leaf shells: wavy arcs from the core outwards
  for (let k = 0; k < 7; k++) { const a0 = -2.6 + k * 0.75, rr = r * (0.55 + 0.07 * (k % 3)); g.strokeStyle = 'rgba(110,170,70,0.55)'; g.lineWidth = Math.max(2, r * 0.018); g.beginPath(); for (let t = 0; t <= 24; t++) { const a = a0 + (t / 24) * 1.9; const w = rr + Math.sin(t * 1.3 + k) * r * 0.025; const px = Math.cos(a) * w + Math.cos(a0) * r * 0.25, py = Math.sin(a) * w * 0.9 + Math.sin(a0) * r * 0.2; t ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = r * 0.03; for (let k = 0; k < 5; k++) { const a = -2.2 + k * 0.5; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.15, Math.sin(a) * r * 0.15); g.quadraticCurveTo(Math.cos(a + 0.2) * r * 0.5, Math.sin(a + 0.2) * r * 0.5, Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.88); g.stroke(); }
  if (o.water > 0) { const lv = r - 2 * r * clamp(o.water); const wave = (xx) => lv + Math.sin(xx * 0.03 + f * 0.18) * r * 0.025; g.beginPath(); g.moveTo(-r * 1.2, r * 1.2); for (let xx = -r * 1.2; xx <= r * 1.2; xx += 8) g.lineTo(xx, wave(xx)); g.lineTo(r * 1.2, r * 1.2); g.closePath(); const wg = g.createLinearGradient(0, lv, 0, r); wg.addColorStop(0, `rgba(${WATER},0.55)`); wg.addColorStop(1, 'rgba(30,110,200,0.72)'); g.fillStyle = wg; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = r * 0.02; g.beginPath(); for (let xx = -r * 1.2; xx <= r * 1.2; xx += 8) xx === -r * 1.2 ? g.moveTo(xx, wave(xx)) : g.lineTo(xx, wave(xx)); g.stroke();
    for (let i = 0; i < 8; i++) { const q = rng(50 + i), by = r - ((f * (1.5 + q()) + q() * 300) % Math.max(10, r - lv)); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 2; g.beginPath(); g.arc((q() - 0.5) * r * 1.2, by, 4 + q() * 6, 0, 7); g.stroke(); } }
  g.restore();
  icePath(g, r); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.03); g.lineJoin = 'round'; g.stroke();
  if (o.face !== false) faceOn(g, 0, r * 0.18, r * 0.11, o);
  g.restore();
}
function romPath(g, s) { /* a tall romaine head silhouette, origin at the base centre, height ~2.1 s */ g.beginPath(); g.moveTo(-0.22 * s, 0); g.bezierCurveTo(-0.62 * s, -0.5 * s, -0.66 * s, -1.6 * s, -0.36 * s, -2.02 * s); for (let k = 0; k <= 8; k++) { const t = k / 8; g.lineTo(lerp(-0.36, 0.36, t) * s, -2.02 * s - Math.sin(t * Math.PI) * 0.12 * s + (k % 2 ? 0.07 : -0.02) * s); } g.bezierCurveTo(0.66 * s, -1.6 * s, 0.62 * s, -0.5 * s, 0.22 * s, 0); g.closePath(); }
function romM(g, x, y, s, f, o = {}) {
  /* the romaine mascot: a tall head of dark green ruffled leaves with pale ribs; o.water 0..1 gauge fill; origin at the base */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); g.rotate(o.rot ?? 0);
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.055; g.beginPath(); g.moveTo(sd * s * 0.5, -s * 0.75); g.quadraticCurveTo(sd * s * 0.85, -s * 0.7, sd * s * 0.95, lerp(-s * 0.3, -s * 1.35, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * s * 0.95, lerp(-s * 0.3, -s * 1.35, up), s * 0.07, 0, 7); g.fill(); g.lineWidth = s * 0.02; g.stroke(); });
  romPath(g, s); const gr = g.createLinearGradient(-0.6 * s, 0, 0.6 * s, 0); gr.addColorStop(0, ROM_L); gr.addColorStop(0.5, ROM_M); gr.addColorStop(1, ROM_D); g.fillStyle = gr; g.fill();
  g.save(); romPath(g, s); g.clip();
  for (const [lx, rot] of [[-0.3, -0.12], [0, 0], [0.3, 0.12]]) { g.save(); g.translate(lx * s, -0.05 * s); g.rotate(rot); g.strokeStyle = RIB; g.lineWidth = s * 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0.02 * s, -1.0 * s, 0, -1.85 * s); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = s * 0.02; g.stroke();
    g.strokeStyle = 'rgba(20,70,20,0.45)'; g.lineWidth = s * 0.012; for (let k = 1; k < 8; k++) { const yy = -k * 0.23 * s; g.beginPath(); g.moveTo(0, yy); g.quadraticCurveTo(0.12 * s, yy - 0.06 * s, 0.22 * s, yy - 0.2 * s); g.moveTo(0, yy); g.quadraticCurveTo(-0.12 * s, yy - 0.06 * s, -0.22 * s, yy - 0.2 * s); g.stroke(); } g.restore(); }
  if (o.water > 0) { const lv = -2.1 * s * clamp(o.water); const wave = (xx) => lv + Math.sin(xx * 0.04 + f * 0.18) * s * 0.02; g.beginPath(); g.moveTo(-s, s * 0.2); for (let xx = -s; xx <= s; xx += 8) g.lineTo(xx, wave(xx)); g.lineTo(s, s * 0.2); g.closePath(); const wg = g.createLinearGradient(0, lv, 0, 0); wg.addColorStop(0, `rgba(${WATER},0.55)`); wg.addColorStop(1, 'rgba(30,110,200,0.72)'); g.fillStyle = wg; g.fill(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = s * 0.02; g.beginPath(); for (let xx = -s; xx <= s; xx += 8) xx === -s ? g.moveTo(xx, wave(xx)) : g.lineTo(xx, wave(xx)); g.stroke(); }
  g.restore();
  romPath(g, s); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.03); g.lineJoin = 'round'; g.stroke();
  if (o.face !== false) faceOn(g, 0, -0.7 * s, s * 0.085, o);
  g.restore();
}
function gem(g, x, y, s, rot, f, a = 1) { /* a folate gem (1 gem = 10 ug in the episode) */ if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); softGlow(g, 0, 0, s * 2.2, '80,255,160', 0.3);
  g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.8, -s * 0.3); g.lineTo(s * 0.55, s * 0.8); g.lineTo(-s * 0.55, s * 0.8); g.lineTo(-s * 0.8, -s * 0.3); g.closePath(); const gr = g.createLinearGradient(-s, -s, s, s); gr.addColorStop(0, '#9CFFC8'); gr.addColorStop(0.5, GEM); gr.addColorStop(1, GEM_D); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.12); g.lineJoin = 'round'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.8, -s * 0.3); g.lineTo(0, -s * 0.1); g.closePath(); g.fill(); g.restore(); }
function bubbles(g, f, x0, x1, y0, y1, n, seed, a = 1) { const q = rng(seed); g.save(); g.globalAlpha *= a; g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2.5; for (let i = 0; i < n; i++) { const x = x0 + q() * (x1 - x0) + Math.sin(f * 0.05 + i) * 10, y = y1 - ((f * (1 + q() * 2) + q() * (y1 - y0)) % (y1 - y0)); g.beginPath(); g.arc(x, y, 3 + q() * 9, 0, 7); g.stroke(); } g.restore(); }

// ---------------- frame-0 candidates: A = an iceberg lettuce floating like an iceberg (tip above, bulk below); B = a lettuce inside a giant water drop
const BERG = { x: 540, y: 1330, r: 400, wl: 1110 };
function seaA(g, f, still = false, rise = 0) {
  const ph = still ? 0 : f, wl = BERG.wl - rise;
  const sky = g.createLinearGradient(0, 0, 0, wl); sky.addColorStop(0, '#081C36'); sky.addColorStop(1, '#2C6FA6'); g.fillStyle = sky; g.fillRect(-300, -300, W + 600, wl + 300);
  softGlow(g, 540, wl - 10, 520, '160,210,255', 0.35); for (let i = 0; i < 28; i++) { const q = rng(900 + i); g.fillStyle = `rgba(255,255,255,${0.25 + 0.5 * q()})`; g.beginPath(); g.arc(q() * W, q() * (wl - 200), 1.2 + q() * 2.2, 0, 7); g.fill(); }
  // the lettuce (drawn whole), then the sea over its lower part
  const bob = Math.sin(ph * 0.05) * 8;
  iceM(g, BERG.x, BERG.y + bob, BERG.r, ph, { look: [0, -0.8], mood: 0.4, blink: still ? 0 : Math.max(0, 1 - Math.abs(f - 50) / 3), face: true, water: 0 });
  g.save(); g.beginPath(); g.moveTo(-300, H + 300); for (let x = -300; x <= W + 300; x += 12) g.lineTo(x, wl + Math.sin(x * 0.02 + ph * 0.12) * 7); g.lineTo(W + 300, H + 300); g.closePath(); g.clip();
  const sea = g.createLinearGradient(0, wl, 0, H); sea.addColorStop(0, 'rgba(30,120,200,0.45)'); sea.addColorStop(0.55, 'rgba(14,59,102,0.7)'); sea.addColorStop(1, 'rgba(6,32,61,0.95)'); g.fillStyle = sea; g.fillRect(-300, wl - 20, W + 600, H + 400);
  g.save(); g.translate(540, wl); g.fillStyle = 'rgba(180,230,255,0.08)'; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * 90 - 30, 0); g.lineTo(k * 90 + 30, 0); g.lineTo(k * 220 + 80, H); g.lineTo(k * 220 - 80, H); g.closePath(); g.fill(); } g.restore();
  bubbles(g, ph, 200, 880, wl + 40, H, 18, 31, 0.9); g.restore();
  g.save(); g.translate(BERG.x, BERG.y + bob); softGlow(g, 0, -BERG.r * 0.75, BERG.r * 0.9, '230,255,190', 0.35); icePath(g, BERG.r); g.strokeStyle = 'rgba(170,240,255,0.55)'; g.lineWidth = 14; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 4; g.stroke(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 6; g.beginPath(); for (let x = -40; x <= W + 40; x += 12) { const y = wl + Math.sin(x * 0.02 + ph * 0.12) * 7; x === -40 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
  for (const sd of [-1, 1]) { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.beginPath(); g.arc(BERG.x + sd * (BERG.r * 0.6 + 40), wl + 4, 40, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
}
function dropB(g, f) {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2EC4B6'); bg.addColorStop(1, '#0E6E8C'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1240); g.beginPath(); g.moveTo(0, -560); g.bezierCurveTo(170, -330, 400, -110, 400, 120); g.arc(0, 120, 400, 0, Math.PI); g.bezierCurveTo(-400, -110, -170, -330, 0, -560); g.closePath(); g.fillStyle = 'rgba(200,240,255,0.35)'; g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.stroke();
  iceM(g, 0, 140, 280, f, { look: [0, -0.6], mood: 0.4 }); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-220, -40, 40, 120, 0.4, 0, 7); g.fill(); g.restore();
}
function heroWords(g, a, big = false) { if (a <= 0) return; label(g, 'JUST', 540, big ? 560 : 618, big ? 210 : 156, WHITE, a, -0.03, big ? 760 : 700); label(g, 'WATER?', 540, big ? 770 : 760, big ? 220 : 168, YELLOW, a, -0.03, big ? 820 : 760); }

// ---------------- A (video): the iceberg at sea; "It's 96 % water": the sea rises inside the head until only a thin cap stays dry
function sceneSea(g, f) {
  const rise = eio(seg(f, E.fill, E.fill + 40));
  seaA(g, f, false, 0);
  if (rise > 0) { g.save(); g.globalAlpha = Math.min(1, rise * 2); iceM(g, BERG.x, BERG.y + Math.sin(f * 0.05) * 8, BERG.r, f, { water: 0.96 * rise, look: [0, -0.8], mood: 0.6, blink: Math.max(0, 1 - Math.abs(f - 120) / 3) }); g.restore(); }
  kinetic(g, '96% WATER', 540, 700, 140, WHITE, seg(f, E.k96, E.k96 + 8) * (1 - seg(f, E.whipAB - 8, E.whipAB - 2)), f, E.k96, -0.02, 700);
}
function seaWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a); g.restore(); }

// ---------------- B: the twin gauges: iceberg 96 %, romaine 95 %
function sceneTwins(g, f, jit, cam) {
  bgScene(g, '#BFEAFF', '#2C7FB8', f, 101, 540, 1000, cam);
  g.fillStyle = '#E8F6FF'; g.fillRect(-300, 1420, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1420); g.lineTo(W + 300, 1420); g.stroke();
  softShadow(g, 300, 1425, 200, 22, 0.3); softShadow(g, 780, 1425, 160, 22, 0.3);
  iceM(g, 300, 1205, 215, f, { water: 0.96, look: [0.7, -0.2], mood: 0.6, arms: [0.2, 0.3] });
  const rp = back(seg(f, E.romaine, E.romaine + 14)), rfill = eio(seg(f, E.romaine + 6, E.romaine + 40));
  if (rp > 0) romM(g, 780, lerp(1900, 1420, rp), 225, f, { water: 0.95 * rfill, look: [-0.7, -0.2], mood: 0.8, arms: [0.3, 0.2], sx: 1, sy: 1 });
  label(g, '96%', 300, 900, 120, WHITE, seg(f, E.whipAB + 8, E.whipAB + 14) * (1 - seg(f, E.dive - 8, E.dive - 2)), -0.03, 300);
  kinetic(g, '95%', 765, 840, 116, WHITE, seg(f, E.k95, E.k95 + 8) * (1 - seg(f, E.dive - 8, E.dive - 2)), f, E.k95, 0.03, 300);
  label(g, 'WATER', 540, 640, 130, YELLOW, seg(f, E.whipAB + 8, E.whipAB + 14) * (1 - seg(f, E.dive - 8, E.dive - 2)), -0.02, 600);
}

// ---------------- C: the last few percent: two dry caps (scaled up) fill with folate gems, 1 gem = 10 ug: romaine 14, iceberg 3
function sceneCaps(g, f, jit, cam) {
  bgScene(g, '#D9FFE6', '#2E8F5A', f, 102, 540, 1000, cam);
  const caps = [{ x: 300, n: 3, col: ICE_L, colD: ICE_M, who: 'ice' }, { x: 780, n: 14, col: ROM_L, colD: ROM_D, who: 'rom' }];
  for (const C of caps) { const top = 900, w = 380, h = 440;
    softShadow(g, C.x, top + h + 20, w * 0.55, 22, 0.3); g.save(); g.beginPath(); g.roundRect(C.x - w / 2, top, w, h, 40); const gr = g.createLinearGradient(0, top, 0, top + h); gr.addColorStop(0, C.col); gr.addColorStop(1, C.colD); g.fillStyle = gr; g.fill(); g.clip();
    g.strokeStyle = C.who === 'rom' ? 'rgba(230,250,200,0.5)' : 'rgba(110,170,70,0.5)'; g.lineWidth = 6; for (let k = 0; k < 6; k++) { g.beginPath(); for (let xx = C.x - w / 2; xx <= C.x + w / 2; xx += 10) { const yy = top + 40 + k * 70 + Math.sin(xx * 0.05 + k + f * 0.12) * 10; xx === C.x - w / 2 ? g.moveTo(xx, yy) : g.lineTo(xx, yy); } g.stroke(); }
    g.restore(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.roundRect(C.x - w / 2, top, w, h, 40); g.stroke();
    // water below the cap (the 95-96 %), hinted
    g.fillStyle = `rgba(${WATER},0.45)`; g.fillRect(C.x - w / 2 + 20, top + h + 40, w - 40, 30); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.strokeRect(C.x - w / 2 + 20, top + h + 40, w - 40, 30);
    for (let i = 0; i < C.n; i++) { const t = seg(f, E.gems + i * 3 + (C.who === 'ice' ? 30 : 0), E.gems + i * 3 + (C.who === 'ice' ? 30 : 0) + 14); if (t <= 0) continue; const col = i % 4, row = Math.floor(i / 4), gx = C.x - 120 + col * 80, gy = top + h - 70 - row * 90; const yy = lerp(gy - 600, gy, bounce(t)); gem(g, gx, yy + Math.sin(f * 0.1 + i) * 3, 30, Math.sin(f * 0.05 + i) * 0.15, f, Math.min(1, t * 3)); }
    if (C.who === 'rom') romM(g, C.x, top - 20 - Math.abs(Math.sin(f * 0.15)) * 10 * (f > E.k5x ? 1 : 0), 95, f, { look: [-0.4, 0.6], mood: f > E.k5x ? 1 : 0.6, arms: f > E.k5x ? [0.9, 0.9] : [0.2, 0.2] }); else iceM(g, C.x, top - 110 + Math.sin(f * 0.12) * 6, 95, f, { look: [0.4 + 0.3 * Math.sin(f * 0.05), 0.6], mood: 0.3, blink: Math.max(0, 1 - Math.abs((f % 60) - 30) / 3) });
  }
  label(g, 'THE LAST FEW %', 540, 640, 116, WHITE, seg(f, E.gems, E.gems + 8) * (1 - seg(f, E.k5x - 6, E.k5x)), -0.02, 720);
  kinetic(g, '≈5× FOLATE', 540, 650, 140, YELLOW, seg(f, E.k5x, E.k5x + 8) * (1 - seg(f, E.whipCD - 8, E.whipCD - 2)), f, E.k5x, -0.02, 720);
}

// ---------------- D: folate helps make new cells: gems flow into a cell, it divides
function sceneCells(g, f, jit, cam) {
  bgScene(g, '#FFE3F1', '#C2457E', f, 103, 540, 1050, cam);
  const sp = eio(seg(f, E.split, E.split + 30)), cx = 540, cy = 1080, R = 230;
  for (let i = 0; i < 10; i++) { const t = seg(f, E.whipCD + 6 + i * 4, E.whipCD + 26 + i * 4); if (t <= 0 || t >= 1) continue; const q = rng(1200 + i); const [x, y] = flight({ x: (q() < 0.5 ? -60 : 1140), y: 760 + q() * 500 }, { x: cx + (q() - 0.5) * 120, y: cy + (q() - 0.5) * 120 }, eio(t), 160); gem(g, x, y, 26, t * 4, f, 1 - seg(t, 0.85, 1)); }
  const drawCell = (x, y, r, k) => { const gr = g.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); gr.addColorStop(0, '#FFF6FB'); gr.addColorStop(1, '#F7B6D2'); g.fillStyle = gr; g.beginPath(); for (let t = 0; t <= 36; t++) { const a = (t / 36) * 6.283, w = r * (1 + 0.03 * Math.sin(a * 5 + f * 0.15 + k)); t ? g.lineTo(x + Math.cos(a) * w, y + Math.sin(a) * w) : g.moveTo(x + Math.cos(a) * w, y + Math.sin(a) * w); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke();
    g.fillStyle = '#B04A8A'; g.beginPath(); g.arc(x, y, r * 0.32, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); for (let i = 0; i < 4; i++) { const q = rng(1300 + i + k * 10); gem(g, x + (q() - 0.5) * r * 1.1, y + (q() - 0.5) * r * 1.1, 16, q() * 3, f, 0.9); } faceOn(g, x, y + r * 0.55, r * 0.06, { look: [0, -0.3], mood: 0.8 }); };
  if (sp <= 0) drawCell(cx, cy, R, 0);
  else { const d = 240 * sp, r2 = lerp(R, R * 0.8, sp); g.save(); if (sp < 1) { /* pinch */ g.fillStyle = '#F7B6D2'; g.beginPath(); g.ellipse(cx, cy, d * 0.6 + 10, r2 * (1 - sp) * 0.8 + 6, 0, 0, 7); g.fill(); } g.restore(); drawCell(cx - d, cy, r2, 1); drawCell(cx + d, cy, r2, 2); burstFX(g, cx, cy, seg(f, E.split, E.split + 14), 30, 220, 14); }
  label(g, 'B VITAMIN', 540, 640, 140, WHITE, seg(f, E.cell - 16, E.cell - 8) * (1 - seg(f, E.split - 8, E.split - 2)), -0.02, 720);
  kinetic(g, 'NEW CELLS', 540, 640, 150, YELLOW, seg(f, E.split, E.split + 8) * (1 - seg(f, E.whipDE - 8, E.whipDE - 2)), f, E.split, -0.02, 720);
}

// ---------------- E: a day's folate: 100 g romaine fills a day ring to 34 %, iceberg to 7 %; then "same water, different leaf"
function ringGauge(g, cx, cy, R, frac, f, col) { g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 34; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); if (frac > 0.002) { const a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * frac; g.strokeStyle = OUTLINE; g.lineWidth = 40; g.beginPath(); g.arc(cx, cy, R, a0, a1); g.stroke(); g.strokeStyle = col; g.lineWidth = 28; g.stroke(); softGlow(g, cx + Math.cos(a1) * R, cy + Math.sin(a1) * R, 50, '120,255,170', 0.6); } g.restore(); }
function sceneDay(g, f, jit, cam) {
  bgScene(g, '#F3FFE0', '#6DBF4A', f, 104, 540, 1000, cam);
  g.fillStyle = '#FFF8E6'; g.fillRect(-300, 1430, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1430); g.lineTo(W + 300, 1430); g.stroke();
  const same = seg(f, E.same, E.same + 12);
  for (const [cx, fr, t0, who] of [[300, 0.34, E.meterR, 'rom'], [780, 0.0725, E.meterI, 'ice']]) {
    const v = eio(seg(f, t0, t0 + 36)) * fr; ringGauge(g, cx, 1060, 175, v, f, GEM); if (v > 0) softGlow(g, cx, 1060, 230, '120,255,170', 0.12 + 0.08 * Math.sin(f * 0.2 + cx)); if (who === 'rom' && f > E.k13) for (let k = 0; k < 5; k++) { const q = rng(1400 + k); sparkle(g, cx - 160 + q() * 320, 880 + q() * 360, 10 + q() * 8, Math.abs(Math.sin(f * 0.15 + k))); }
    if (who === 'rom') romM(g, cx, 1185 + Math.sin(f * 0.14) * 12, 118, f, { look: [0, -0.4], mood: 1, water: same > 0 ? 0.95 * same : 0, arms: f > E.k13 ? [0.9, 0.9] : [0.2, 0.2] }); else iceM(g, cx, 1060 + Math.sin(f * 0.14 + 1) * 12, 112, f, { look: [0, -0.4], mood: 0.5, water: same > 0 ? 0.96 * same : 0 });
    label(g, who === 'rom' ? '34%' : '7%', cx, 1330, 96, who === 'rom' ? YELLOW : WHITE, seg(f, who === 'rom' ? E.k13 : E.k110, (who === 'rom' ? E.k13 : E.k110) + 8) * (1 - same), 0, 300);
    label(g, '100 g', cx, 1400, 56, WHITE, seg(f, t0 - 6, t0 + 2) * (1 - same), 0, 260);
  }
  label(g, "A DAY'S FOLATE", 540, 640, 110, WHITE, seg(f, E.meterR - 6, E.meterR + 2) * (1 - seg(f, E.same - 8, E.same - 2)), -0.02, 700);
  label(g, 'SAME WATER,', 540, 612, 116, WHITE, same * (1 - seg(f, E.cta - 6, E.cta)), -0.02, 700); kinetic(g, 'DIFFERENT LEAF', 540, 736, 120, YELLOW, seg(f, E.same + 22, E.same + 30) * (1 - seg(f, E.cta - 6, E.cta)), f, E.same + 22, -0.02, 700);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.k96, E.k95, E.k5x, E.split, E.k13, E.same].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.romaine + 10, 9), shake(f, E.split, 8)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: the sea rises over everything; iceberg and romaine bob together; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const top = lerp(H + 80, -120, c), edge = (x) => top + Math.sin(x * 0.012 + f * 0.2) * 22 + Math.sin(x * 0.033 - f * 0.15) * 10;
  g.save(); g.beginPath(); g.moveTo(-40, H + 60); for (let x = -40; x <= W + 40; x += 20) g.lineTo(x, edge(x)); g.lineTo(W + 40, H + 60); g.closePath(); const gr = g.createLinearGradient(0, top, 0, top + 1800); gr.addColorStop(0, '#2C7FB8'); gr.addColorStop(1, SEA_D); g.fillStyle = gr; g.fill(); g.clip();
  g.save(); g.translate(540, top); g.fillStyle = 'rgba(180,230,255,0.07)'; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(k * 90 - 30, 0); g.lineTo(k * 90 + 30, 0); g.lineTo(k * 220 + 80, H); g.lineTo(k * 220 - 80, H); g.closePath(); g.fill(); } g.restore(); bubbles(g, f, 60, 1020, top + 60, H + 40, 26, 77, 0.9); g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 6; g.beginPath(); for (let x = -40; x <= W + 40; x += 20) x === -40 ? g.moveTo(x, edge(x)) : g.lineTo(x, edge(x)); g.stroke();
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  const pop = back(seg(f, E.cta + 8, E.cta + 26));
  iceM(g, 370, lerp(1700, 1010, pop) + Math.sin(f * 0.12) * 10, 120, f, { look: [0.5, -0.3], mood: 1, arms: [0.3, 0.6 + 0.4 * Math.sin(f * 0.25)] });
  romM(g, 720, lerp(2000, 1150, pop) + Math.sin(f * 0.12 + 1) * 10, 120, f, { look: [-0.5, -0.3], mood: 1, arms: [0.6 + 0.4 * Math.sin(f * 0.25 + 1), 0.3] });
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the dry cap, whip, vertical whip; then grain, CTA, captions
const SCENES = [sceneSea, sceneTwins, sceneCaps, sceneCells, sceneDay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 780, cy: 920 }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) seaWords(ctx, f, 1 - seg(f, 70, 80)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2);
  let cur = 0; TRANS.forEach((t, i) => { if (f >= t.at + t.d / 2) cur = i + 1; });
  const ti = TRANS.findIndex((t) => f >= t.at && f < t.at + t.d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (ti < 0) paintScene(g, cur, f, jit);
  else {
    const t = TRANS[ti], p = (f - t.at) / t.d; paintScene(gA, ti, f, jit); paintScene(gB, ti + 1, f, jit);
    if (t.type === 'whip' || t.type === 'whipV') { const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti, V); }
    else { const e = eio(p); g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '150,255,190', 0.6 * Math.sin(Math.PI * p)); }
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  drawCTA(g, f, rng(5000 + Math.floor(f / 2) * 2));
  g.setTransform(1, 0, 0, 1, 0, 0);
  captions(g, f);
}
function drawThumb(which = 'A') {
  FRAME = -1; g.setTransform(1, 0, 0, 1, 0, 0);
  if (which === 'A') seaA(g, 0, true); else dropB(g, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  heroWords(g, 1, true);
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






