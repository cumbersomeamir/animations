// CalMeter English 30 s english-41 (batch 41, 2026-12-18): the same canned peach half, with its liquid, is about 24 kcal packed in water and about 73 kcal in heavy syrup.
// Draining pours off about 20 kcal of syrup, but the drained fruit has soaked up sugar: still about 53 kcal. Check the packing medium on the label and log the matching entry.
// Requested rice by dry-equivalent portion replaced as an exact repeat of english-13 (rice, 50 g dry -> ~140 g cooked); see SOURCES.md for the overlap check.
// USDA SR28 / SR Legacy per 100 g: NDB 09237 water pack, solids and liquids 24 kcal; 09241 heavy syrup, solids and liquids 74 kcal; 09370 heavy syrup, drained 72 kcal.
// Household measures: "1 half, with liquid" 98 g (all packs) -> 23.5 / 72.5 kcal (x3.08); drained "1 half" 73 g -> 52.6 kcal; 98 - 73 = 25 g poured off -> ~20 kcal. 21 CFR 145.170: heavy sirup 18-22 Brix.
// Shared engine from english-20..40 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D. Cans, dishes, strainer, scales and faces are illustrative.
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
// ================= english-41 parts: canned peach-half characters (cut side up, pit hollow, syrup gloss and drips), tin cans (open and closed),
// glass dessert bowls with water or heavy syrup, a mesh strainer, a glass tumbler, syrup strands and drops; shared from english-37..40: arms, scale readout, face
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
const blinkAt = (f, p, o = 0) => ((f + o) % p > p - 5 ? 1 : 0);
const LIQ = {
  water: { body: 'rgba(160,215,255,0.38)', top: 'rgba(222,244,255,0.78)', tint: 'rgba(140,200,250,0.2)', line: 'rgba(255,255,255,0.85)' },
  syrup: { body: 'rgba(255,168,28,0.8)', top: 'rgba(255,214,104,0.95)', tint: 'rgba(255,158,18,0.36)', line: 'rgba(255,240,180,0.95)' },
};

// ---------------- face for the peach characters (eyes + mouth + cheeks); mood < -0.2 = worried "o", > 0.6 = open grin
function pFace(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0, ink = '#4A1606'; g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.45, r * 0.58, 0, 0, 7); g.fill(); }
  else if (m > 0.6) { g.fillStyle = ink; g.beginPath(); g.arc(x, y + r * 1.4, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 1.95, r * 0.42, r * 0.2, 0, 0, 7); g.fill(); }
  else { g.strokeStyle = ink; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.3, r * (0.65 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,84,84,0.45)'; g.beginPath(); g.ellipse(x - r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
// ---------------- canned peach half, cut side up, 3/4 view. (x, y) = centre of the cut face, r = its horizontal radius; the dome hangs 0.95 r below.
/* o: a, rot, tilt (cut-face ry / r), face {look, blink, mood}, arms [la, ra] (0 down .. 1 up), squish [sx, sy], noShadow, gloss 0..1 (syrup coat + drips), ph (drip phase), soak 0..1 (sugar glow) */
function peachHalf(g, x, y, r, o = {}) {
  const A = o.a ?? 1; if (A <= 0 || r < 2) return; const ry = r * (o.tilt ?? 0.42), d = r * 0.95, lw = Math.max(2, r * 0.032), gl = clamp(o.gloss ?? 0), ph = o.ph ?? 0;
  g.save(); g.globalAlpha *= clamp(A); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  if (o.squish) { const [sx, sy] = o.squish; g.translate(0, d); g.scale(sx, sy); g.translate(0, -d); }
  if (!o.noShadow) softShadow(g, 0, d + 6, r * 0.85, r * 0.13, 0.26);
  // syrup drips hanging from the dome (behind the outline so they read as part of the coat)
  if (gl > 0) { for (const [u, L0, k] of [[-0.46, 0.17, 0], [0.1, 0.27, 1], [0.55, 0.12, 2]]) { const dx = u * r, dy = d * Math.sqrt(1 - u * u) - 4, L = r * L0 * gl * (0.75 + 0.25 * Math.sin(ph * 0.09 + k * 2)), wd = r * 0.07;
    g.fillStyle = '#FFB42A'; g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.7; g.beginPath(); g.moveTo(dx - wd, dy - 6); g.quadraticCurveTo(dx - wd * 0.5, dy + L * 0.6, dx - wd * 0.8, dy + L); g.arc(dx, dy + L, wd * 0.8, Math.PI, 0, true); g.quadraticCurveTo(dx + wd * 0.5, dy + L * 0.6, dx + wd, dy - 6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(dx - wd * 0.3, dy + L * 0.9, wd * 0.22, wd * 0.35, 0, 0, 7); g.fill(); } }
  // dome (peeled outside of the half)
  g.beginPath(); g.ellipse(0, 0, r, d, 0, 0, Math.PI); g.closePath();
  const bg = g.createRadialGradient(-r * 0.35, d * 0.2, r * 0.1, 0, d * 0.15, r * 1.25); bg.addColorStop(0, '#FFD46A'); bg.addColorStop(0.5, '#F7A031'); bg.addColorStop(1, '#C9621C'); g.fillStyle = bg; g.fill();
  if (gl > 0) { g.save(); g.clip(); g.fillStyle = `rgba(255,190,40,${0.35 * gl})`; g.fillRect(-r, 0, 2 * r, d); g.restore(); }
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  // cut face: golden flesh, a red pit hollow with fibrous rays
  const fg = g.createRadialGradient(-r * 0.25, -ry * 0.35, r * 0.05, 0, 0, r * 1.02); fg.addColorStop(0, '#FFE594'); fg.addColorStop(0.65, '#FFC04A'); fg.addColorStop(1, '#F29A2E'); g.fillStyle = fg; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.fill();
  const px = r * 0.04, pr = r * 0.34, pry = ry * 0.52;
  g.save(); g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.clip();
  g.strokeStyle = 'rgba(214,92,46,0.45)'; g.lineWidth = Math.max(1.2, r * 0.018); g.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const an = (k / 14) * 6.283 + 0.2, l0 = 1.05, l1 = 1.45 + 0.15 * Math.sin(k * 2.7); g.beginPath(); g.moveTo(px + Math.cos(an) * pr * l0, Math.sin(an) * pry * l0); g.lineTo(px + Math.cos(an) * pr * l1, Math.sin(an) * pry * l1); g.stroke(); }
  const pg = g.createRadialGradient(px, 0, pr * 0.2, px, 0, pr * 1.3); pg.addColorStop(0, 'rgba(176,52,26,0.95)'); pg.addColorStop(0.75, 'rgba(214,84,44,0.75)'); pg.addColorStop(1, 'rgba(240,140,60,0)'); g.fillStyle = pg; g.beginPath(); g.ellipse(px, 0, pr * 1.3, pry * 1.3, 0, 0, 7); g.fill();
  g.fillStyle = '#A9301A'; g.beginPath(); g.ellipse(px, pry * 0.05, pr, pry, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(90,18,8,0.55)'; g.beginPath(); g.ellipse(px, -pry * 0.12, pr * 0.92, pry * 0.78, 0, Math.PI, Math.PI * 2); g.fill(); /* shadow on the far wall */
  g.fillStyle = 'rgba(255,170,120,0.5)'; g.beginPath(); g.ellipse(px, pry * 0.45, pr * 0.6, pry * 0.25, 0, 0, 7); g.fill();
  softGlow(g, -r * 0.45, -ry * 0.35, r * 0.45, '255,255,255', 0.4 + 0.25 * gl);
  if (o.soak) softGlow(g, 0, 0, r * 1.1, '255,236,150', 0.6 * o.soak);
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.stroke();
  // glossy syrup streaks
  if (gl > 0) { g.save(); g.globalAlpha *= gl; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineCap = 'round'; g.lineWidth = Math.max(2, r * 0.035); g.beginPath(); g.ellipse(0, 0, r * 0.82, d * 0.8, 0, Math.PI * 0.72, Math.PI * 0.9); g.stroke(); g.lineWidth = Math.max(1.5, r * 0.025); g.beginPath(); g.ellipse(0, 0, r * 0.9, ry * 0.75, 0, Math.PI * 1.15, Math.PI * 1.4); g.stroke(); g.restore(); }
  if (o.arms) { const lwA = Math.max(4, r * 0.06), L = r * 0.5, ay = ry * 0.2 + r * 0.14;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = s * r * 0.95, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) pFace(g, 0, ry + (d - ry) * 0.3, Math.max(4, r * 0.1), o.face);
  g.restore();
}
// ---------------- syrup strand: a thick golden stream from (x, y0) to (x, y1) that necks in the middle and wobbles; t 0..1 how far it reaches
function syrupStrand(g, x, y0, y1, w, ph, t = 1, a = 1) {
  if (t <= 0 || a <= 0) return; const yb = lerp(y0, y1, t), n = 24, L = [], R = []; g.save(); g.globalAlpha *= clamp(a);
  const prof = (u) => 0.2 + 0.8 * Math.pow(Math.abs(2 * u - 1), 2.2), sway = (u) => Math.sin(u * 4 + ph * 0.1) * w * 0.6 * u * (1 - u);
  for (let i = 0; i <= n; i++) { const u = i / n, y = lerp(y0, yb, u); L.push([x + sway(u) - w * prof(u) / 2, y]); R.push([x + sway(u) + w * prof(u) / 2, y]); }
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, 'rgba(236,140,16,0.92)'); gr.addColorStop(0.4, 'rgba(255,200,70,0.92)'); gr.addColorStop(1, 'rgba(220,124,10,0.92)'); g.fillStyle = gr; poly(g, [...L, ...R.reverse()]); g.fill();
  g.strokeStyle = 'rgba(150,70,0,0.55)'; g.lineWidth = 1.6; g.stroke();
  const bu = ((ph * 0.02 + x * 0.003) % 1) * t, by = lerp(y0, yb, bu), bx = x + sway(bu); g.fillStyle = 'rgba(255,190,50,0.95)'; g.beginPath(); g.ellipse(bx, by, w * 0.38, w * 0.55, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(150,70,0,0.55)'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(bx - w * 0.12, by - w * 0.15, w * 0.1, w * 0.18, 0, 0, 7); g.fill(); g.restore();
}
function syrupDrop(g, x, y, r, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.fillStyle = '#FFB42A'; g.beginPath(); g.moveTo(0, -r * 1.6); g.bezierCurveTo(r * 0.6, -r * 0.6, r, 0, r, r * 0.3); g.arc(0, r * 0.3, r, 0, Math.PI); g.bezierCurveTo(-r, 0, -r * 0.6, -r * 0.6, 0, -r * 1.6); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-r * 0.35, r * 0.1, r * 0.2, r * 0.32, 0.3, 0, 7); g.fill(); g.restore(); }
// ---------------- tin can (3/4 view): (cx, base) = bottom centre. o: open (no lid: interior + syrup surface; the front is drawn by canFront), col (label colour), lines [s1, s2], icon (peach on the label), a, noShadow
function canBody(g, cx, base, w, h, o = {}) {
  const ry = w * 0.16, top = base - h, l0 = top + h * 0.2, l1 = base - h * 0.13;
  g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.ellipse(cx, top, w / 2, ry, 0, 0, Math.PI); g.closePath();
  const mg = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); mg.addColorStop(0, '#8E97A2'); mg.addColorStop(0.22, '#F3F6F9'); mg.addColorStop(0.55, '#B5BEC8'); mg.addColorStop(1, '#646D78'); g.fillStyle = mg; g.fill();
  g.save(); g.beginPath(); g.moveTo(cx - w / 2, l0); g.ellipse(cx, l0, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, l1); g.ellipse(cx, l1, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.clip();
  g.fillStyle = o.col ?? '#2F8F5B'; g.fillRect(cx - w, l0 - ry, 2 * w, l1 - l0 + 3 * ry);
  const sh = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); sh.addColorStop(0, 'rgba(0,0,0,0.32)'); sh.addColorStop(0.25, 'rgba(255,255,255,0.28)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.38)'); g.fillStyle = sh; g.fillRect(cx - w, l0 - ry, 2 * w, l1 - l0 + 3 * ry);
  const midY = (l0 + l1) / 2 + ry * 0.5;
  if (o.icon !== false) peachHalf(g, cx, o.lines ? l0 + ry + (l1 - l0) * 0.12 : midY - w * 0.12, w * (o.lines ? 0.13 : 0.2), { noShadow: true, tilt: 0.5 });
  if (o.lines) { const [s1, s2] = o.lines; text(g, s1, cx, l0 + ry + (l1 - l0) * 0.42, `900 ${Math.round(w * 0.105)}px NDisplay`, WHITE, 'center', 0, 'fig'); if (s2) text(g, s2, cx, l0 + ry + (l1 - l0) * 0.62, `900 ${Math.round(w * 0.085)}px NDisplay`, o.col2 ?? '#FFE27A', 'center', 0, 'fig'); }
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 3; for (const yy of [l0, l1]) { g.beginPath(); g.ellipse(cx, yy, w / 2, ry, 0, 0, Math.PI); g.stroke(); }
  g.strokeStyle = 'rgba(40,46,56,0.45)'; g.lineWidth = 2.5; for (const yy of [top + h * 0.07, top + h * 0.12, base - h * 0.05]) { g.beginPath(); g.ellipse(cx, yy, w / 2, ry, 0, 0.1, Math.PI - 0.1); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.stroke();
}
function can(g, cx, base, w, h, o = {}) {
  const A = o.a ?? 1; if (A <= 0) return; const ry = w * 0.16, top = base - h; g.save(); g.globalAlpha *= clamp(A);
  if (!o.noShadow) softShadow(g, cx, base + 10, w * 0.6, w * 0.08, 0.28);
  canBody(g, cx, base, w, h, o);
  const lg = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); lg.addColorStop(0, '#C9D0D8'); lg.addColorStop(0.35, '#FFFFFF'); lg.addColorStop(1, '#9AA3AE'); g.fillStyle = lg; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(60,66,76,0.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, top + 3, w * 0.4, ry * 0.78, 0, 0, 7); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke(); g.restore();
}
// open can: back = inner wall + syrup surface (lvl 0..1 below the rim), front = body + front lip; contents go between
function openCanBack(g, cx, base, w, h, f, o = {}) {
  const ry = w * 0.16, top = base - h; if (!o.noShadow) softShadow(g, cx, base + 10, w * 0.6, w * 0.08, 0.3);
  g.fillStyle = '#7D8691'; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.fill();
  const sy = top + ry * 0.35, srx = w / 2 - 10, sry = ry - 8;
  g.save(); g.beginPath(); g.ellipse(cx, top, w / 2 - 6, ry - 4, 0, 0, 7); g.clip();
  const sg = g.createRadialGradient(cx - w * 0.15, sy - sry * 0.3, 10, cx, sy, srx); sg.addColorStop(0, '#FFE28C'); sg.addColorStop(0.55, '#FFB733'); sg.addColorStop(1, '#E0820C'); g.fillStyle = sg; g.beginPath(); g.ellipse(cx, sy, srx, sry, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,250,220,0.6)'; g.lineWidth = 3; for (let k = 0; k < 3; k++) { const u = ((f * 0.012 + k / 3) % 1); g.globalAlpha = (1 - u) * 0.8; g.beginPath(); g.ellipse(cx + (o.rx ?? 0), sy + 4, srx * (0.15 + 0.6 * u), sry * (0.15 + 0.6 * u), 0, 0, 7); g.stroke(); } g.globalAlpha = 1;
  softGlow(g, cx - w * 0.18, sy - sry * 0.2, w * 0.2, '255,255,255', 0.35);
  g.restore();
  return sy;
}
function openCanFront(g, cx, base, w, h, o = {}) {
  const ry = w * 0.16, top = base - h; canBody(g, cx, base, w, h, o);
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, top + 2, w / 2 - 5, ry - 3, 0, 0.2, Math.PI - 0.2); g.stroke();
}
// ---------------- glass dessert bowl (3/4 view): (cx, cy) = rim centre, w = rim width; liquid in two layers around the contents
const bowlD = (w) => w * 0.36;
function gbowlBack(g, cx, cy, w) { const h = w * 0.13; g.fillStyle = 'rgba(232,244,255,0.42)'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3.2; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, Math.PI, Math.PI * 2); g.stroke(); }
function gbowlLiquid(g, cx, cy, w, lvl, liq, layer) {
  if (lvl <= 0) return; const d = bowlD(w), sy = cy + d * (1 - lvl), hw = (w / 2 - 6) * Math.sqrt(Math.max(0, 1 - ((sy - cy) / d) ** 2)), sry = hw * 0.26;
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2 - 5, d - 4, 0, 0, Math.PI); g.closePath(); g.clip();
  if (layer === 'back') { g.fillStyle = liq.body; g.fillRect(cx - w, sy, 2 * w, d + 10); g.fillStyle = liq.top; g.beginPath(); g.ellipse(cx, sy, hw, sry, 0, 0, 7); g.fill(); }
  else { g.fillStyle = liq.tint; g.fillRect(cx - w, sy, 2 * w, d + 10); g.strokeStyle = liq.line; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, sy, hw, sry, 0, 0.15, Math.PI - 0.15); g.stroke(); }
  g.restore();
}
function gbowlFront(g, cx, cy, w, shadow = true) {
  const h = w * 0.13, d = bowlD(w); if (shadow) softShadow(g, cx, cy + d + 10, w * 0.38, w * 0.05, 0.28);
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = 'rgba(225,240,255,0.16)'; g.fill(); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(cx - w * 0.31, cy + d * 0.38, w * 0.035, d * 0.3, 0.4, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.ellipse(cx + w * 0.32, cy + d * 0.32, w * 0.018, d * 0.22, -0.4, 0, 7); g.fill();
  g.fillStyle = 'rgba(232,244,255,0.75)'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy + d + 4, w * 0.2, w * 0.04, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.stroke(); /* front rim half only */
}
// a peach half sitting in a glass bowl of water or syrup
function bowlPeach(g, cx, cy, w, liq, pk, lvl = 0.62) {
  gbowlBack(g, cx, cy, w); gbowlLiquid(g, cx, cy, w, lvl, liq, 'back');
  peachHalf(g, cx, cy - w * 0.06, w * 0.32, { noShadow: true, ...pk });
  gbowlLiquid(g, cx, cy, w, lvl, liq, 'front'); gbowlFront(g, cx, cy, w, false);
}
// ---------------- mesh strainer (3/4 view): (cx, cy) = rim centre; back / front around the contents; handle to the right
function sieveBack(g, cx, cy, w, a = 1) { if (a <= 0) return; const ry = w * 0.14, d = w * 0.4; g.save(); g.globalAlpha *= clamp(a);
  g.fillStyle = 'rgba(205,212,222,0.55)'; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, Math.PI, Math.PI * 2); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.fill();
  g.strokeStyle = '#59616B'; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, Math.PI, Math.PI * 2); g.stroke(); g.restore(); }
function sieveFront(g, cx, cy, w, a = 1) {
  if (a <= 0) return; const ry = w * 0.14, d = w * 0.4; g.save(); g.globalAlpha *= clamp(a);
  g.lineCap = 'round'; for (const [st, lw] of [[OUTLINE, 22], ['#9AA4AF', 13]]) { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.moveTo(cx + w / 2 - 6, cy); g.lineTo(cx + w / 2 + w * 0.42, cy - w * 0.1); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.arc(cx + w / 2 + w * 0.46, cy - w * 0.11, 12, 0, 7); g.stroke();
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath(); g.clip();
  g.fillStyle = 'rgba(214,222,232,0.28)'; g.fillRect(cx - w, cy - 10, 2 * w, d + 20);
  g.strokeStyle = 'rgba(70,78,90,0.55)'; g.lineWidth = 1.6; for (let k = -24; k <= 24; k++) { const xx = cx + k * w * 0.024; g.beginPath(); g.moveTo(xx - d * 0.3, cy); g.lineTo(xx + d * 0.3, cy + d); g.stroke(); g.beginPath(); g.moveTo(xx + d * 0.3, cy); g.lineTo(xx - d * 0.3, cy + d); g.stroke(); }
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke();
  for (const [st, lw] of [[OUTLINE, 11], ['#B9C2CC', 5]]) { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.stroke(); }
  g.restore();
}
// ---------------- glass tumbler with a liquid level: (cx, base) = bottom centre; lvl 0..1
function tumbler(g, cx, base, w, h, lvl, liq, a = 1, f = 0) {
  if (a <= 0) return; const ry = w * 0.15, top = base - h, wb = w * 0.84; g.save(); g.globalAlpha *= clamp(a);
  softShadow(g, cx, base + 6, w * 0.55, w * 0.07, 0.26);
  const side = (u) => lerp(wb / 2, w / 2, u); /* half-width at height fraction u */
  g.fillStyle = 'rgba(232,244,255,0.35)'; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, Math.PI, 0); g.lineTo(cx + wb / 2, base); g.ellipse(cx, base, wb / 2, ry * 0.84, 0, 0, Math.PI); g.closePath(); g.fill();
  if (lvl > 0) { const u = lvl * 0.92, sy = lerp(base, top, u), hw = side(u) - 5;
    g.save(); g.beginPath(); g.moveTo(cx - hw, sy); g.lineTo(cx - wb / 2 + 5, base); g.ellipse(cx, base, wb / 2 - 5, ry * 0.84 - 3, 0, Math.PI, 0, true); g.lineTo(cx + hw, sy); g.closePath(); g.fillStyle = liq.body; g.fill(); g.restore();
    g.fillStyle = liq.top; g.beginPath(); g.ellipse(cx, sy, hw, ry * (hw / (w / 2)) * 0.9, 0, 0, 7); g.fill(); g.strokeStyle = liq.line; g.lineWidth = 2.5; g.beginPath(); g.ellipse(cx, sy + Math.sin(f * 0.2) * 1.5, hw, ry * (hw / (w / 2)) * 0.9, 0, 0.2, Math.PI - 0.2); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(cx - w * 0.36, top + ry + 12); g.lineTo(cx - w * 0.3, top + ry + 12); g.lineTo(cx - wb * 0.27, base - 16); g.lineTo(cx - wb * 0.33, base - 16); g.closePath(); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - wb / 2, base); g.ellipse(cx, base, wb / 2, ry * 0.84, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.stroke();
  g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke(); g.restore();
}
// ---------------- ladder row: a white panel with a liquid-coloured bar sized by kcal, the pack name and the value; badge: 0 = mini can, 1 = green tick
function ladderRow(g, y, name, val, frac, col, a, hi = 0, tick = 0) {
  if (a <= 0) return; const x0 = 125, x1 = 945, hh = 112; g.save(); g.globalAlpha *= clamp(a * 1.4); const sc = (0.8 + 0.2 * back(clamp(a))) * (1 + 0.04 * hi); g.translate(540, y); g.scale(sc, sc); g.translate(-540, -y);
  if (hi > 0) softGlow(g, 540, y, 520, '255,240,160', 0.45 * hi);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(x0, y - hh / 2, x1 - x0, hh, 30); g.fill();
  const bw = (x1 - x0 - 12) * frac * eo(clamp(a)); g.save(); g.beginPath(); g.roundRect(x0, y - hh / 2, x1 - x0, hh, 30); g.clip(); g.fillStyle = col; g.fillRect(x0 + 6, y - hh / 2 + 6, bw, hh - 12); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 6 + 4 * hi; g.beginPath(); g.roundRect(x0, y - hh / 2, x1 - x0, hh, 30); g.stroke();
  if (tick > 0) { g.save(); g.translate(186, y); g.scale(0.6 + 0.4 * back(tick), 0.6 + 0.4 * back(tick)); g.fillStyle = '#2FBF62'; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-15, 1); g.lineTo(-4, 13); g.lineTo(17, -12); g.stroke(); g.restore(); }
  else can(g, 186, y + 34, 56, 70, { col, icon: false, noShadow: true });
  text(g, name, 238, y + 20, '900 56px NDisplay', INK, 'left', 0, 'fig'); text(g, val, 895, y + 24, '900 68px NDisplay', INK, 'right', 0, 'fig');
  g.restore();
}
// ---------------- frame-0 candidates (lime stage): A = a syrup-coated peach half lifting out of an open can of heavy syrup, "SAME PEACH / 3× kcal?";
// B = two glass bowls, a peach half in water and one in heavy syrup, "WATER / OR SYRUP?"
const PAL = ['#F6FFC4', '#BDE04E', '#5C8A12', '#18260A', '14,22,4', '#253A0A', '246,255,210']; /* lime stage: inner, mid, outer, edge, headline vignette, floor, rays/bokeh */
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1300, 60, 540, 1200, 1450); bg.addColorStop(0, PAL[0]); bg.addColorStop(0.3, PAL[1]); bg.addColorStop(0.66, PAL[2]); bg.addColorStop(1, PAL[3]); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = `rgba(${PAL[6]},0.05)`; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 12; i++) { const q = rng(4100 + i), y = ((q() * 1500 - ph * (0.8 + q() * 1.2)) % 1500 + 1500) % 1500 + 450; softGlow(g, 60 + q() * 960 + Math.sin(ph * 0.03 + i) * 20, y, 8 + q() * 16, PAL[6], 0.35); }
  const vg = g.createLinearGradient(0, 250, 0, 1000); vg.addColorStop(0, `rgba(${PAL[4]},0.74)`); vg.addColorStop(1, `rgba(${PAL[4]},0)`); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1300); /* darker field behind the headline */
  g.fillStyle = PAL[5]; g.beginPath(); g.ellipse(540, 1800, 880, 230, 0, 0, 7); g.fill();
}
const CAN0 = { x: 540, base: 1700, w: 560, h: 420 }, PK0 = { x: 540, y: 1010, r: 215 };
const STR = [[-0.62, 15, 0], [-0.18, 22, 1], [0.27, 13, 2], [0.6, 17, 3]];
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 620, '255,214,120', 0.3);
  const lift = still ? 0 : 70 * eio(seg(f, E.it, E.liquid + 6)), bob = still ? 0 : 7 * Math.sin(ph * 0.08), py = PK0.y - lift + bob, d = PK0.r * 0.95;
  const sy = openCanBack(g, CAN0.x, CAN0.base, CAN0.w, CAN0.h, ph);
  const glow = seg(ph, E.liquid, E.liquid + 6) * (1 - seg(ph, E.whipAB - 8, E.whipAB)); if (glow > 0) softGlow(g, CAN0.x, sy, 320, '255,240,170', 0.7 * glow);
  ringPulse(g, CAN0.x, sy, seg(ph, E.liquid, E.liquid + 20), 30, 260, '255,246,200');
  STR.forEach(([u, w, k]) => { const x = PK0.x + u * PK0.r; syrupStrand(g, x, py + d * Math.sqrt(1 - u * u) - 8, sy + 6 + k * 4, w, ph + k * 20); });
  for (let k = 0; k < 3; k++) { const t = ((ph * 0.03 + k / 3) % 1), x = PK0.x + [-0.3, 0.3, -0.05][k] * PK0.r; syrupDrop(g, x + 30, lerp(py + d * 0.9, sy, t * t), 11, 1 - seg(t, 0.85, 1)); }
  const look = f < E.it || still ? [0.15 * Math.cos(ph * 0.05), -0.2] : [0.1, 0.9], down = seg(ph, E.it + 4, E.liquid + 2);
  peachHalf(g, PK0.x, py, PK0.r, { gloss: 1, ph, noShadow: true, face: { look, blink: still ? 0 : blinkAt(f, 67, 15), mood: -0.6 }, arms: [lerp(0.95, 0.05, down) + 0.05 * Math.sin(ph * 0.4), 0.95 + 0.05 * Math.cos(ph * 0.45)] });
  openCanFront(g, CAN0.x, CAN0.base, CAN0.w, CAN0.h, { col: '#C8352B' });
  cube(g, 185, 1735, 70); cube(g, 885, 1748, 62); cube(g, 250, 1790, 54);
}
const SCB = { l: 345, r: 735, top: 1311, w: 280 }, BW = 320, RIMB = SCB.top - 121;
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1280, 600, '255,214,120', 0.25);
  const BX = [285, 795], BY = 1300, BWW = 480;
  softShadow(g, BX[0], BY + bowlD(BWW) + 12, BWW * 0.34, 16, 0.3); softShadow(g, BX[1], BY + bowlD(BWW) + 12, BWW * 0.34, 16, 0.3);
  bowlPeach(g, BX[0], BY, BWW, LIQ.water, { face: { look: [0.4, -0.3], blink: still ? 0 : blinkAt(f, 71), mood: 0.7 }, arms: [0.3, 0.6] });
  bowlPeach(g, BX[1], BY, BWW, LIQ.syrup, { gloss: 1, ph, face: { look: [-0.4, -0.3], blink: still ? 0 : blinkAt(f, 79), mood: -0.6 }, arms: [0.9, 0.9] });
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['SAME PEACH', '3× kcal?'] : ['WATER', 'OR SYRUP?'], A = which === 'A';
  const px = big ? (A ? [172, 196] : [184, 176]) : (A ? [140, 160] : [150, 144]), ys = big ? (A ? [624, 830] : [634, 822]) : (A ? [604, 796] : [614, 792]), cx = big ? 530 : 540, mw = big ? 800 : 720;
  label(g, l1, cx, ys[0], px[0], WHITE, a, -0.03, mw); label(g, l2, cx, ys[1], px[1], YELLOW, a, -0.03, mw);
}

const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  const out = 1 - seg(f, E.whipAB - 4, E.whipAB + 2); /* drawn lower: the hook camera pushes in */
  kinetic(g, 'THE LIQUID', 540, 820, 130, YELLOW, seg(f, E.liquid, E.liquid + 8) * out, f, E.liquid, -0.03, 640);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-1600, 0, bounce(t)), squash(t)]; };
const count = (f, a, b, v) => Math.round(v * eo(seg(f, a, b)));
const GS = 1.4, toS = (x, y) => [540 + (x - 540) * GS, 1440 + (y - 1440) * GS];

// ---------------- B: USDA: one canned half with its liquid (98 g): ≈ 24 kcal in water, ≈ 73 kcal in heavy syrup (×3)
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#FBFFEF', '#86B43A', f, 411, 540, 1000, cam); counter(g, 1440, '#E4F0C6');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6), wow = seg(f, E.k73, E.k73 + 6);
  g.save(); g.translate(540, 1440); g.scale(GS, GS); g.translate(-540, -1440); /* props enlarged about the counter line */
  drawScale(g, SCB.l, SCB.top, SCB.w, null, jit, seg(f, E.k24, E.k24 + 6) * (1 - wow), true); scaleText(g, SCB.l, SCB.top, SCB.w, `${count(f, E.land1 + 2, E.land1 + 22, 98)} g`);
  drawScale(g, SCB.r, SCB.top, SCB.w, null, jit, wow, true); scaleText(g, SCB.r, SCB.top, SCB.w, `${count(f, E.land2 + 2, E.land2 + 22, 98)} g`);
  [[SCB.l, E.land1, 0], [SCB.r, E.land2, 1]].forEach(([x, ev, side]) => {
    const [dy, [sx, sy]] = landY(f, ev); if (dy < -1500) return; g.save(); g.translate(x, SCB.top + dy); g.scale(sx, sy); g.translate(-x, -SCB.top);
    if (side === 0) bowlPeach(g, x, RIMB, BW, LIQ.water, { face: { look: [0.5 * Math.sin(f * 0.04), -0.4], blink: blinkAt(f, 71, 5), mood: 0.6 + 0.3 * seg(f, E.k24, E.k24 + 8) }, arms: [0.3 + 0.1 * Math.sin(f * 0.2), 0.35 + 0.5 * seg(f, E.k24, E.k24 + 8)] });
    else bowlPeach(g, x, RIMB, BW, LIQ.syrup, { gloss: 1, ph: f, face: { look: [-0.4 * (1 - wow), -0.4], blink: blinkAt(f, 79, 9), mood: lerp(0.4, -0.7, wow) }, arms: [lerp(0.3, 0.95, wow), lerp(0.3, 0.95, wow)] });
    g.restore(); });
  g.restore();
  chip(g, 300, 905, 'WATER', '#2B6FC4', seg(f, E.water, E.water + 8) * endA, 54); chip(g, 735, 905, 'HEAVY SYRUP', '#C25E00', seg(f, E.heavy, E.heavy + 8) * endA, 44);
  kinetic(g, '≈ 24 kcal', 320, 790, 96, WHITE, seg(f, E.k24, E.k24 + 8) * endA, f, E.k24, -0.03, 320);
  kinetic(g, '≈ 73 kcal', 740, 790, 96, YELLOW, seg(f, E.k73, E.k73 + 8) * endA, f, E.k73, -0.03, 320);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.one - 6, E.one)), -0.02, 720);
  label(g, '1 HALF + ITS LIQUID', 540, 650, 104, WHITE, seg(f, E.one, E.one + 8) * (1 - seg(f, E.water - 6, E.water)), -0.02, 720);
  kinetic(g, '×3', 540, 680, 190, YELLOW, seg(f, E.x3, E.x3 + 8) * endA, f, E.x3, -0.04, 400);
}

// ---------------- C: drain the syrup (≈ 20 kcal pours off), but the drained half (73 g) soaked up sugar: still ≈ 53 kcal
const SV = { x: 540, y: 960, w: 400 }, TU = { x: 540, base: 1430, w: 230, h: 270 }, SC2 = { x: 420, top: 1276, w: 360 }, PR2 = 130, GD = 1.2;
function sceneDrain(g, f, jit, cam) {
  bgScene(g, '#FFFBEC', '#97BE46', f, 421, 540, 1000, cam); counter(g, 1440, '#EBF3D0');
  const endA = 1 - seg(f, E.whipCD - 2, E.whipCD + 6), pour = seg(f, E.pour - 2, E.pour + 50), sOut = seg(f, E.land3 - 16, E.land3 - 4), mv = eio(seg(f, E.land3 - 16, E.land3));
  g.save(); g.translate(540, 1440); g.scale(GD, GD); g.translate(-540, -1440); /* props enlarged about the counter line */
  const tx = lerp(TU.x, 790, mv), ts = lerp(1, 0.72, mv), lvlT = 0.55 * eo(pour), soak = seg(f, E.soaked + 6, E.soaked + 36), happy = seg(f, E.k53, E.k53 + 10);
  // scale (part 2) under everything
  const sA = seg(f, E.land3 - 12, E.land3 - 4); if (sA > 0) { g.save(); g.globalAlpha *= sA; drawScale(g, SC2.x, SC2.top, SC2.w, null, jit, seg(f, E.k53, E.k53 + 6), true); scaleText(g, SC2.x, SC2.top, SC2.w, `${count(f, E.land3 + 1, E.land3 + 20, 73)} g`); g.restore(); }
  // tumbler collecting the syrup; slides aside before the half lands
  g.save(); g.translate(tx, TU.base); g.scale(ts, ts); g.translate(-TU.x, -TU.base); tumbler(g, TU.x, TU.base, TU.w, TU.h, lvlT, LIQ.syrup, 1, f); g.restore();
  // stream from the strainer into the tumbler
  const sBot = SV.y + SV.w * 0.4 - 6, surf = lerp(TU.base, TU.base - TU.h, lvlT * 0.92);
  syrupStrand(g, SV.x + 6, sBot, surf, 30 * (1 - seg(f, E.k20 + 4, E.land3 - 18)) + 6, f, seg(f, E.pour - 2, E.pour + 6), (1 - seg(f, E.land3 - 20, E.land3 - 14)) * (f >= E.pour - 2 ? 1 : 0));
  // strainer with the syrupy half (part 1); fades and shrinks in place
  if (sOut < 1) { const k = 1 - 0.3 * sOut; g.save(); g.translate(SV.x, SV.y); g.scale(k, k); g.translate(-SV.x, -SV.y); sieveBack(g, SV.x, SV.y, SV.w, 1 - sOut);
    const pool = 0.5 * (1 - eo(pour)); if (pool > 0.02) { g.save(); g.globalAlpha *= 1 - sOut; g.beginPath(); g.ellipse(SV.x, SV.y, SV.w / 2 - 6, SV.w * 0.4 - 6, 0, 0, Math.PI); g.closePath(); g.clip(); g.fillStyle = LIQ.syrup.body; g.fillRect(SV.x - SV.w, SV.y + SV.w * 0.4 * (1 - pool), 2 * SV.w, SV.w); g.restore(); }
    g.restore(); }
  // the half: in the strainer, then hops down onto the scale
  const fl = seg(f, E.land3 - 14, E.land3), land = f >= E.land3, [lx, ly] = flight({ x: SV.x, y: SV.y - 14 }, { x: SC2.x, y: SC2.top - PR2 * 0.95 - 8 }, eio(fl), 40), sq = squash(seg(f, E.land3 - 10, E.land3 + 8));
  const r = lerp(SV.w * 0.3, PR2, eio(fl)), gl = 1 - 0.5 * seg(f, E.drain, E.pour + 40);
  const br = land ? 0.025 * Math.sin(f * 0.22) * seg(f, E.land3 + 8, E.land3 + 16) : 0; /* idle breathing on the hold */
  peachHalf(g, lx, ly, r, { gloss: gl, ph: f, soak, squish: land ? [sq[0] + br, sq[1] - br] : null, noShadow: !land, face: { look: land ? [0.6 * (1 - happy) * Math.sin(f * 0.1) + 0.3 * happy * Math.sin(f * 0.07), -0.5] : [0, 0.8], blink: blinkAt(f, 73, 22), mood: land ? lerp(-0.6, 0.3, happy) : -0.4 }, arms: [land ? 0.3 + 0.4 * happy + 0.12 * happy * Math.sin(f * 0.3) : 0.9, land ? 0.3 + 0.5 * soak + 0.1 * happy * Math.cos(f * 0.27) : 0.9] });
  if (sOut < 1) { const k = 1 - 0.3 * sOut; g.save(); g.translate(SV.x, SV.y); g.scale(k, k); g.translate(-SV.x, -SV.y); sieveFront(g, SV.x, SV.y, SV.w, 1 - sOut); g.restore(); }
  // sugar cubes fly into the half and dissolve
  const tgt = [SC2.x, SC2.top - PR2 * 1.1];
  [[120, 760, 0], [880, 700, 4], [160, 1010, 8], [900, 960, 12]].forEach(([x0, y0, dl], i) => { const t = seg(f, E.soaked + dl, E.soaked + dl + 16); if (t <= 0 || t >= 1) return; const [cx, cy] = flight({ x: x0, y: y0 }, { x: tgt[0], y: tgt[1] }, eio(t), 120); cube(g, cx, cy, 64 * (1 - 0.8 * t * t), 1 - seg(t, 0.8, 1)); });
  for (let i = 0; i < 4; i++) sparkle(g, tgt[0] + [-60, 50, -20, 70][i], tgt[1] + [-10, 20, 40, -30][i], 22, Math.sin(Math.PI * seg(f, E.soaked + 14 + i * 4, E.soaked + 30 + i * 4)));
  burstFX(g, tgt[0], tgt[1] + 40, seg(f, E.soaked + 22, E.soaked + 38), 30, 220, 12, '255,236,150');
  g.restore();
  chip(g, 540, 745, '≈ 73 kcal', '#C25E00', seg(f, E.drain + 2, E.drain + 10) * (1 - seg(f, E.k20 - 6, E.k20)), 50);
  chip(g, 800, 1110, '≈ 20 kcal', '#C25E00', seg(f, E.land3, E.land3 + 8) * endA, 40);
  label(g, 'DRAIN', 540, 650, 160, WHITE, seg(f, E.drain, E.drain + 8) * (1 - seg(f, E.and - 6, E.and)), -0.02, 720);
  label(g, 'POURED OFF', 540, 600, 96, WHITE, seg(f, E.and, E.and + 8) * (1 - seg(f, E.land3 - 16, E.land3 - 10)), -0.02, 720);
  kinetic(g, '≈ 20 kcal', 540, 760, 150, YELLOW, seg(f, E.k20, E.k20 + 8) * (1 - seg(f, E.land3 - 16, E.land3 - 10)), f, E.k20, -0.03, 720);
  label(g, 'SOAKED UP SUGAR', 540, 680, 120, WHITE, seg(f, E.soaked, E.soaked + 8) * (1 - seg(f, E.k53 - 8, E.k53 - 2)), -0.02, 680);
  label(g, 'STILL', 540, 600, 96, WHITE, seg(f, E.k53, E.k53 + 8) * endA, -0.02, 720);
  kinetic(g, '≈ 53 kcal', 540, 760, 150, YELLOW, seg(f, E.k53, E.k53 + 8) * endA, f, E.k53, -0.03, 720);
}

// ---------------- D: payoff: check the pack on the label; per half with its liquid: water ≈ 24, juice ≈ 43, light syrup ≈ 53, heavy syrup ≈ 73; log the match
const RW = [['WATER', '≈ 24', 23.52, '#A6D8FF', 'rW', 870], ['JUICE', '≈ 43', 43.12, '#FFD86E', 'rJ', 1005], ['LIGHT SYRUP', '≈ 53', 52.92, '#FFB957', 'rL', 1140], ['HEAVY SYRUP', '≈ 73', 72.52, '#F28C18', 'rH', 1275]];
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1200, 600, '255,214,120', 0.22);
  const [dy, [sx, sy]] = landY(f, E.check + 6), cOut = seg(f, E.rW - 8, E.rW + 2), cs = 1 - 0.3 * cOut, hl = seg(f, E.label, E.label + 6) * (1 - cOut), hi = seg(f, E.log, E.log + 10), tk = seg(f, E.match, E.match + 8);
  if (cOut < 1) { g.save(); g.translate(540, 1420); g.scale(cs, cs); g.translate(-540, -1420); g.translate(540, 1420 + dy); g.scale(sx, sy); g.translate(-540, -1420);
    if (hl > 0) softGlow(g, 540, 1290, 360, '255,240,140', 0.75 * hl);
    can(g, 540, 1420, 400, 470, { col: '#2F8F5B', lines: dy > -6 ? ['PEACH HALVES', 'IN HEAVY SYRUP'] : null, a: 1 - cOut }); /* label text stays hidden until the can lands */
    ringPulse(g, 540, 1290, seg(f, E.label + 2, E.label + 22), 60, 320, '255,240,140'); g.restore(); }
  RW.forEach(([nm, v, k, col, ev, y]) => ladderRow(g, y, nm, v, k / 72.52, col, seg(f, E[ev], E[ev] + 8), nm === 'HEAVY SYRUP' ? hi : 0, nm === 'HEAVY SYRUP' ? tk : 0));
  label(g, 'kcal PER HALF + LIQUID', 540, 772, 54, WHITE, seg(f, E.rW, E.rW + 8), 0, 760);
  const wave = Math.sin(f * 0.35);
  peachHalf(g, 190, 1485, 104, { face: { look: [0.6, -0.4], blink: blinkAt(f, 67, 12), mood: 0.5 + 0.4 * tk }, arms: [0.3, 0.5 + 0.4 * tk + 0.1 * wave] });
  peachHalf(g, 890, 1495, 96, { gloss: 1, ph: f, face: { look: [-0.6, -0.4], blink: blinkAt(f, 89, 40), mood: 0.5 + 0.4 * tk }, arms: [0.5 + 0.4 * tk, 0.3] });
  label(g, 'CHECK THE PACK', 540, 650, 130, WHITE, seg(f, E.check, E.check + 8) * (1 - seg(f, E.log - 6, E.log)), -0.02, 700);
  kinetic(g, 'LOG THE MATCH', 540, 650, 124, YELLOW, seg(f, E.log, E.log + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.log, -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.liquid + 6)); z *= 1 + 0.06 * p; cy += 70 * p; }
  const kicks = [E.liquid, E.k24, E.k73, E.x3, E.k20, E.k53, E.match].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.land1 + 1, 8), shake(f, E.land2 + 1, 6), shake(f, E.land3 + 1, 6), shake(f, E.check + 7, 5)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a lime square wipe; a water-pack half and a syrup-pack half high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#F6FFC4'); gr.addColorStop(0.45, '#86B828'); gr.addColorStop(1, '#18260A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(246,255,210,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1000, pop);
  peachHalf(g, lerp(310, 360, hi5), my + Math.sin(f * 0.13) * 8, 150, { face: { look: [0.6, -0.2], mood: 1, blink: blinkAt(f, 89) }, arms: [0.2, 0.6 + 0.5 * hi5] });
  peachHalf(g, lerp(770, 720, hi5), my + Math.sin(f * 0.13 + 1) * 8, 150, { gloss: 1, ph: f, face: { look: [-0.6, -0.2], mood: 1, blink: blinkAt(f, 97) }, arms: [0.6 + 0.5 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 540, my - 20, seg(f, E.hi5, E.hi5 + 14), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', 'rgba(255,255,255,0.0)', 'left', 0, 'cta-shine'); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - R0, cy - 90, ww + 2 * R0 + gap + 20, 180); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the syrup bowl, vertical whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneDrain, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive', x: toS(SCB.r, 0)[0], y: 1150, col: '#FFC94A' }, { at: E.whipCD, d: 12, type: 'whipV' }];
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
