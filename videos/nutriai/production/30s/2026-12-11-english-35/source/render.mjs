// CalMeter English 30 s english-35 (batch 35, 2026-12-11): spinach, raw vs cooked, volume per gram: "6 CUPS / = 1 CUP?".
// Requested popcorn volume per gram replaced as a repeat of english-12 (see SOURCES.md). USDA SR28 / SR Legacy, per 100 g:
// NDB 11457 / FDC 168462 "Spinach, raw": 23 kcal (calculated), water 91.40 g; 1 cup = 30 g;
// NDB 11458 / FDC 168463 "Spinach, cooked, boiled, drained, without salt": 23 kcal (calculated), water 91.21 g; 1 cup = 180 g.
// 6 cups raw (180 g) weigh the same as 1 cup cooked (180 g); per cup 6.9 vs 41.4 kcal (6x). Mechanism (Gonzalez & Barrett 2010, J Food Sci 75:R121):
// heating softens plant tissue by loss of turgor pressure and purging of occluded air; heat alters cell membranes. The cell cutaway is illustrative.
// Shared engine from english-20..34 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- spinach leaf / cooked spinach clump / glass measuring cup / top-pan balance / pot / leaf cross-section parts (original drawings)
const LF1 = '#A6EB6A', LF2 = '#4DBA3E', LF3 = '#1F7A2C', VEIN = '#D6F7B0', CK1 = '#4F8A2E', CK2 = '#2A5A1E', CK3 = '#14351A', BRASS1 = '#FFE08A', BRASS2 = '#E0A532', BRASS3 = '#9A6512';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
// a spinach leaf grown along a (bendable) midrib: base at (0,0), tip towards -y. bend > 0 curls the tip to the right and down (limp)
function leafRib(s, bend, u) { const a = bend * u * u * 2.2; return [Math.sin(a) * s * u * 0.55 * (bend > 0 ? 1 : 0) + Math.sin(a) * s * 0.18 * u, -s * u * Math.cos(a * 0.9)]; }
function leafPts(s, bend, wav, seed) {
  const q = rng(seed), L = [], R = [], n = 28, ph = q() * 6;
  for (let i = 0; i <= n; i++) {
    const u = i / n, [x, y] = leafRib(s, bend, u), [x2, y2] = leafRib(s, bend, Math.min(1, u + 0.01)); let nx = -(y2 - y), ny = x2 - x; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const hw = s * 0.36 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.04)), 0.75) * (u < 0.12 ? 0.55 + u * 3.6 : 1) * (1 + wav * 0.07 * Math.sin(u * 17 + ph));
    L.push([x + nx * hw, y + ny * hw]); R.push([x - nx * hw, y - ny * hw]);
  }
  return [L, R];
}
function leaf(g, x, y, s, rot, o = {}) {
  /* o: bend (0 crisp .. 1 limp), cooked (0..1 colour), face {look, blink, mood}, seed, stem */
  const bend = o.bend ?? 0.08, ck = o.cooked ?? 0, seed = o.seed ?? 3, lw = Math.max(2.4, s * 0.022);
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.stem !== false) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.075 + 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-s * 0.04, s * 0.14, -s * 0.02, s * 0.28); g.stroke(); g.strokeStyle = mix('#9BD65C', CK1, ck); g.lineWidth = s * 0.075; g.stroke(); }
  const [L, R] = leafPts(s, bend, 1 - 0.5 * ck, seed); const pts = [...L, ...R.reverse()];
  poly(g, pts); const tip = leafRib(s, bend, 1); const gr = g.createLinearGradient(-s * 0.3, 0, tip[0] + s * 0.3, tip[1]);
  gr.addColorStop(0, mix(LF2, CK2, ck)); gr.addColorStop(0.55, mix(LF2, CK1, ck)); gr.addColorStop(1, mix(LF1, CK1, ck)); g.fillStyle = gr; g.fill();
  g.save(); poly(g, pts); g.clip(); g.fillStyle = `rgba(255,255,255,${0.22 * (1 - ck) + 0.12})`; const [mx, my] = leafRib(s, bend, 0.45); g.beginPath(); g.ellipse(mx - s * 0.12, my, s * 0.08, s * 0.24, 0.2 + bend, 0, 7); g.fill();
  g.strokeStyle = mix(VEIN, '#6E9E4C', ck); g.lineCap = 'round';
  for (let i = 1; i < 7; i++) { const u = 0.1 + i * 0.12, [ax, ay] = leafRib(s, bend, u), [bx, by] = leafRib(s, bend, Math.min(1, u + 0.16)); for (const sd of [-1, 1]) { g.lineWidth = Math.max(1.5, s * 0.012); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + sd * s * 0.12, ay - s * 0.02, bx + sd * s * 0.24 * Math.sin(Math.PI * u), by + s * 0.02); g.stroke(); } }
  g.lineWidth = Math.max(2, s * 0.03); g.beginPath(); for (let i = 0; i <= 20; i++) { const [px, py] = leafRib(s, bend, i / 22); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore();
  poly(g, pts); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  if (o.face) { const [fx, fy] = leafRib(s, bend, 0.42); faceOn(g, fx, fy, s * 0.055, o.face); }
  if (o.arms) { const [ax, ay] = leafRib(s, bend, 0.3), lw = Math.max(5, s * 0.035), hw = s * 0.3; armAt(g, ax - hw, ay, ax - hw - s * 0.2, ay - s * 0.05 - s * 0.35 * o.arms[0], lw); armAt(g, ax + hw, ay, ax + hw + s * 0.2, ay - s * 0.05 - s * 0.35 * o.arms[1], lw); }
  g.restore();
}
// cooked spinach: a dense dark-green heap of limp folded leaves
function clumpPath(g, w, h, wob) { g.beginPath(); g.moveTo(-w * 0.5, 0); for (let i = 0; i <= 12; i++) { const u = i / 12, a = Math.PI * (1 - u); const r = 1 + 0.06 * Math.sin(u * 19 + wob) + 0.04 * Math.sin(u * 7); g.lineTo(Math.cos(a) * w * 0.5 * r, -Math.sin(a) * h * r * (0.85 + 0.15 * Math.sin(Math.PI * u))); } g.lineTo(w * 0.5, 0); g.quadraticCurveTo(0, h * 0.12, -w * 0.5, 0); g.closePath(); }
function clump(g, x, y, w, h, f, o = {}) {
  const wob = (o.seed ?? 1) * 1.7; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.glow) softGlow(g, 0, -h * 0.5, w * 0.9, '190,255,140', o.glow);
  clumpPath(g, w, h, wob); const gr = g.createRadialGradient(-w * 0.15, -h * 0.75, w * 0.05, 0, -h * 0.3, w * 0.65); gr.addColorStop(0, CK1); gr.addColorStop(0.6, CK2); gr.addColorStop(1, CK3); g.fillStyle = gr; g.fill();
  g.save(); clumpPath(g, w, h, wob); g.clip(); const q = rng(o.seed ?? 1);
  for (let i = 0; i < 11; i++) { const fx = -w * 0.45 + q() * w * 0.9, fy = -h * 0.1 - q() * h * 0.85, L = w * (0.12 + q() * 0.16); g.strokeStyle = 'rgba(8,30,10,0.55)'; g.lineWidth = Math.max(2.5, w * 0.014); g.lineCap = 'round'; g.beginPath(); g.moveTo(fx, fy); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.25, fx + L * 0.6, fy + L * 0.2, fx + L, fy - L * 0.05); g.stroke();
    g.strokeStyle = 'rgba(170,220,120,0.35)'; g.lineWidth = Math.max(1.5, w * 0.008); g.beginPath(); g.moveTo(fx, fy - 4); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.25 - 4, fx + L * 0.6, fy + L * 0.2 - 4, fx + L, fy - L * 0.05 - 4); g.stroke(); }
  g.fillStyle = 'rgba(230,255,210,0.28)'; g.beginPath(); g.ellipse(-w * 0.18, -h * 0.7, w * 0.16, h * 0.09, -0.3, 0, 7); g.fill(); g.restore();
  clumpPath(g, w, h, wob); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, w * 0.016); g.lineJoin = 'round'; g.stroke();
  if (o.face) faceOn(g, 0, -h * 0.52, Math.max(7, w * 0.045), o.face);
  if (o.arms) { const lw = Math.max(5, w * 0.03); armAt(g, -w * 0.42, -h * 0.35, -w * 0.62 - 10 * o.arms[0], -h * 0.35 - h * 0.6 * o.arms[0], lw); armAt(g, w * 0.42, -h * 0.35, w * 0.62 + 10 * o.arms[1], -h * 0.35 - h * 0.6 * o.arms[1], lw); }
  g.restore();
}
// glass measuring cup (1 cup line near the rim); content: 'raw' (loose leaves with air gaps) or 'cooked' (packed); yb = bottom
const cupBody = (w) => { const h = w * 0.92; return [[-w * 0.5, -h], [w * 0.5, -h], [w * 0.43, 0], [-w * 0.43, 0]]; };
function mcup(g, x, yb, w, f, o = {}) {
  const h = w * 0.92, body = cupBody(w), lw = Math.max(3, w * 0.02); g.save(); g.translate(x, yb); if (o.sx) { g.scale(o.sx, o.sy ?? 1); }
  softShadow(g, 0, 6, w * 0.55, w * 0.06, 0.25);
  /* handle */ g.strokeStyle = OUTLINE; g.lineWidth = w * 0.11 + lw * 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(w * 0.47, -h * 0.82); g.bezierCurveTo(w * 0.8, -h * 0.82, w * 0.8, -h * 0.3, w * 0.45, -h * 0.28); g.stroke(); g.strokeStyle = '#DDEFF7'; g.lineWidth = w * 0.11; g.stroke();
  /* back glass */ poly(g, body); g.fillStyle = 'rgba(214,238,250,0.55)'; g.fill();
  g.save(); poly(g, body); g.clip();
  if (o.content === 'cooked') { const top = -h * 0.84 + (o.settle ?? 0); g.fillStyle = CK2; g.fillRect(-w, top, 2 * w, h * 2); const q = rng(o.seed ?? 5); for (let i = 0; i < 14; i++) { const fx = -w * 0.45 + q() * w * 0.9, fy = top + 10 + q() * (h * 0.8), L = w * (0.15 + q() * 0.2); g.strokeStyle = 'rgba(6,26,8,0.6)'; g.lineWidth = Math.max(2.5, w * 0.016); g.lineCap = 'round'; g.beginPath(); g.moveTo(fx, fy); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.2, fx + L * 0.6, fy + L * 0.2, fx + L, fy); g.stroke(); g.strokeStyle = 'rgba(160,215,110,0.35)'; g.lineWidth = Math.max(1.5, w * 0.01); g.beginPath(); g.moveTo(fx, fy - 4); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.2 - 4, fx + L * 0.6, fy + L * 0.2 - 4, fx + L, fy - 4); g.stroke(); }
    g.fillStyle = CK1; g.beginPath(); g.moveTo(-w, top); for (let i = 0; i <= 10; i++) g.lineTo(-w * 0.5 + i * w * 0.1, top - 6 + Math.sin(i * 1.9) * 6); g.lineTo(w, top); g.lineTo(w, top + 14); g.lineTo(-w, top + 14); g.fill(); }
  if (o.content === 'raw') { const q = rng(o.seed ?? 9); for (let i = 0; i < 6; i++) leaf(g, -w * 0.32 + q() * w * 0.64, -h * (0.05 + q() * 0.35), w * (0.5 + q() * 0.15), (q() - 0.5) * 2.4, { bend: 0.1, seed: 20 + i, stem: false }); }
  g.restore();
  if (o.content === 'raw') { const q = rng((o.seed ?? 9) + 50); const n = o.leaves ?? 5; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - 0.5) * 1.3 + (q() - 0.5) * 0.2; leaf(g, (i / (n - 1) - 0.5) * w * 0.55, -h * 0.55, w * (0.78 + q() * 0.18), a + (o.sway ?? 0) * Math.sin(f * 0.12 + i), { bend: 0.06 + q() * 0.08, seed: 30 + i + (o.seed ?? 0), face: o.face && i === Math.floor(n / 2) ? o.face : null }); } }
  /* front glass, marks, rim */
  poly(g, body); g.fillStyle = 'rgba(235,248,255,0.16)'; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.moveTo(-w * 0.4, -h * 0.9); g.lineTo(-w * 0.31, -h * 0.9); g.lineTo(-w * 0.27, -h * 0.08); g.lineTo(-w * 0.34, -h * 0.08); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(30,60,90,0.75)'; g.lineWidth = Math.max(2, w * 0.012); for (const [u, L] of [[0.84, 0.3], [0.63, 0.16], [0.42, 0.22], [0.21, 0.16]]) { const yy = -h * u, xr = lerp(w * 0.43, w * 0.5, u); g.beginPath(); g.moveTo(xr - w * L, yy); g.lineTo(xr - 4, yy); g.stroke(); }
  g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, -h, w * 0.5, w * 0.07, 0, Math.PI, 0); g.stroke(); g.beginPath(); g.ellipse(0, -h, w * 0.5, w * 0.07, 0, 0, Math.PI); g.stroke();
  g.restore();
}
// top-pan (Roberval) balance: tilt > 0 = left side down; returns the two platform top centres
function balance(g, cx, py, span, tilt, f, jit) {
  const dy = tilt * 60, pw = span * 0.72, by = py + 70; softShadow(g, cx, by + 150, span * 0.95, 30, 0.3);
  /* base */ const bw = span * 1.25; g.fillStyle = BRASS2; poly(g, [[cx - bw / 2, by + 140], [cx + bw / 2, by + 140], [cx + bw / 2 - 30, by + 40], [cx - bw / 2 + 30, by + 40]]); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  g.fillStyle = BRASS1; g.fillRect(cx - bw / 2 + 40, by + 52, bw - 80, 18); g.fillStyle = BRASS3; g.fillRect(cx - bw / 2 + 10, by + 120, bw - 20, 14);
  /* dial + needle */ g.fillStyle = '#FFFDF6'; g.beginPath(); g.arc(cx, by + 40, 62, Math.PI, 0); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.strokeStyle = 'rgba(40,30,10,0.6)'; g.lineWidth = 3; for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.32; g.beginPath(); g.moveTo(cx + Math.cos(a) * 46, by + 40 + Math.sin(a) * 46); g.lineTo(cx + Math.cos(a) * 56, by + 40 + Math.sin(a) * 56); g.stroke(); }
  const na = -Math.PI / 2 + clamp(tilt, -1, 1) * 0.9; g.strokeStyle = RED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, by + 40); g.lineTo(cx + Math.cos(na) * 52, by + 40 + Math.sin(na) * 52); g.stroke(); g.fillStyle = OUTLINE; g.beginPath(); g.arc(cx, by + 40, 9, 0, 7); g.fill();
  const P = [[cx - span / 2, py + dy], [cx + span / 2, py - dy]];
  for (const [x, y] of P) { g.fillStyle = BRASS3; g.fillRect(x - 14, y, 28, by + 44 - y); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(x - 14, y, 28, by + 44 - y);
    g.fillStyle = '#C8CDD3'; g.beginPath(); g.ellipse(x, y + 8, pw / 2, 22, 0, 0, 7); g.fill(); g.fillStyle = '#F4F6F8'; g.beginPath(); g.ellipse(x, y, pw / 2, 20, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
  return P;
}
// six cups stacked as a pyramid (3-2-1) on a platform; k(i) = appear progress for cup i
function cupPyramid(g, x, y, cw, f, k = () => 1, face = null) {
  const pos = [[-1, 0], [0, 0], [1, 0], [-0.5, 1], [0.5, 1], [0, 2]], h = cw * 0.92;
  pos.forEach(([c, r], i) => { const a = k(i); if (a <= 0) return; const yy = y - r * (h + 8) - (1 - eo(clamp(a))) * 160; g.save(); g.globalAlpha *= clamp(a * 2); mcup(g, x + c * (cw + 10), yy, cw, f, { content: 'raw', leaves: 3, seed: 7 * i + 1, face: i === 5 ? face : null, sway: 0.03 }); g.restore(); });
}
// a stock pot with steam
function pot(g, x, y, w, f, steam = 1, heat = 0) {
  const h = w * 0.62; if (heat > 0) { for (let i = 0; i < 5; i++) { const fx = x - w * 0.3 + i * w * 0.15, fl = 30 + 18 * Math.sin(f * 0.5 + i * 2); g.save(); g.globalAlpha *= heat; g.fillStyle = i % 2 ? '#FF8A3D' : '#FFB347'; g.beginPath(); g.moveTo(fx - 22, y + 46); g.quadraticCurveTo(fx - 18, y + 46 - fl, fx, y + 46 - fl * 1.6); g.quadraticCurveTo(fx + 18, y + 46 - fl, fx + 22, y + 46); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3; g.stroke(); g.restore(); } }
  g.fillStyle = '#3A3F48'; g.fillRect(x - w * 0.62, y + 40, w * 1.24, 26); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(x - w * 0.62, y + 40, w * 1.24, 26);
  for (const sd of [-1, 1]) { g.fillStyle = '#5B6270'; g.beginPath(); g.roundRect(x + sd * w * 0.5 - (sd > 0 ? 0 : w * 0.14), y - h * 0.8, w * 0.14, 34, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, '#9AA3AF'); gr.addColorStop(0.35, '#F2F5F8'); gr.addColorStop(0.7, '#C3CAD3'); gr.addColorStop(1, '#7D8693'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y - h); g.lineTo(x + w / 2, y - h); g.lineTo(x + w * 0.47, y + 36); g.quadraticCurveTo(x, y + 52, x - w * 0.47, y + 36); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 4; i++) { const q = rng(77 + i), t = ((f * 0.012 + q()) % 1); g.save(); g.globalAlpha *= steam * Math.sin(Math.PI * t) * 0.8; g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; const sx = x - w * 0.3 + i * w * 0.2, sy = y - h - 30 - t * 260; g.beginPath(); g.moveTo(sx, sy + 60); g.bezierCurveTo(sx + 30, sy + 30, sx - 30, sy, sx + 10 * Math.sin(f * 0.08 + i), sy - 50); g.stroke(); g.restore(); }
}
const potRim = (g, x, y, w) => { const h = w * 0.62; g.fillStyle = '#2A2F38'; g.beginPath(); g.ellipse(x, y - h, w / 2, w * 0.08, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#E8EEF4'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y - h, w / 2 - 6, w * 0.08 - 5, 0, Math.PI, 0); g.stroke(); };
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
// leaf cross-section (cutaway): p = heat progress 0..1 (cells sag, air escapes, the section thins)
function cellSection(g, f, p, air, jit) {
  const x0 = 70, x1 = 1010, top0 = 840, bot = 1320, th = lerp(bot - top0, (bot - top0) * 0.5, eio(p)), top = bot - th, k = th / (bot - top0);
  /* cuticle + upper epidermis */
  const ep = (yy, hh, seed) => { const q = rng(seed); for (let x = x0; x < x1; x += 94) { const wv = 90 + q() * 6; g.fillStyle = mix('#E9FFD6', '#9FC48A', p); g.beginPath(); g.roundRect(x, yy, wv, hh, 16); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); } };
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x0 - 10, top - 10, x1 - x0 + 20, th + 20);
  ep(top, 44 * lerp(1, 0.8, p), 11);
  /* palisade: tall cells */
  const q = rng(21); const palH = 170 * k, pY = top + 48 * lerp(1, 0.8, p);
  for (let x = x0 + 4; x < x1 - 40; x += 64) { const wob = p * 6 * Math.sin(x * 0.07 + f * 0.1); const cw = 56 * lerp(1, 0.9, p); g.save(); g.translate(x + 28, pY + palH / 2); g.fillStyle = mix('#7ED957', '#3E7A2A', p); g.beginPath(); g.roundRect(-cw / 2, -palH / 2 + 4, cw + wob * 0.3, palH - 8, 24 * lerp(1, 0.6, p)); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
    g.fillStyle = mix('#3FA535', '#1E4A18', p); for (let c = 0; c < 4; c++) { g.beginPath(); g.ellipse(((c % 2) - 0.5) * cw * 0.42, -palH * 0.3 + c * palH * 0.2, 9, 6 * lerp(1, 0.7, p), 0.4, 0, 7); g.fill(); }
    const pr = 1 - seg(p, 0, 0.35); if (pr > 0.05) { g.strokeStyle = `rgba(255,255,255,${0.9 * pr})`; g.lineWidth = 4; g.lineCap = 'round'; for (const sd of [-1, 1]) { const ax = sd * (cw / 2 + 4); g.beginPath(); g.moveTo(ax, 0); g.lineTo(ax + sd * 14, 0); g.moveTo(ax + sd * 14, 0); g.lineTo(ax + sd * 8, -6); g.moveTo(ax + sd * 14, 0); g.lineTo(ax + sd * 8, 6); g.stroke(); } }
    g.restore(); }
  /* spongy layer: round cells with air spaces between them */
  const sY = pY + palH + 6, sH = (bot - 44 * lerp(1, 0.8, p)) - sY; const q2 = rng(31);
  const cells = []; for (let i = 0; i < 15; i++) cells.push([x0 + 40 + (i % 8) * 120 + (Math.floor(i / 8) ? 60 : 0) + (q2() - 0.5) * 20, sY + (Math.floor(i / 8) ? 0.7 : 0.28) * sH + (q2() - 0.5) * 10, 48 + q2() * 10]);
  cells.forEach(([cx, cy, r], i) => { const rr = r * lerp(1, 0.78, eio(p)); g.save(); g.translate(cx, cy); g.scale(1, lerp(1, 0.75, eio(p))); g.fillStyle = mix('#9BE070', '#477F31', p); g.beginPath(); for (let a = 0; a <= 24; a++) { const an = a / 24 * 6.283, w = 1 + p * 0.1 * Math.sin(an * 5 + i); g.lineTo(Math.cos(an) * rr * w, Math.sin(an) * rr * w); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); g.fillStyle = mix('#3FA535', '#1E4A18', p); g.beginPath(); g.arc(-rr * 0.3, -rr * 0.2, 7, 0, 7); g.arc(rr * 0.25, rr * 0.2, 6, 0, 7); g.fill(); g.restore(); });
  /* air pockets: bubbles that rise out as p grows */
  const q3 = rng(41); for (let i = 0; i < 12; i++) { const bx = x0 + 90 + q3() * (x1 - x0 - 180), by0 = sY + q3() * sH, r = 19 + q3() * 14, d = q3(); const t = clamp((air - d * 0.5) / 0.5), by = lerp(by0, top - 260 - d * 120, eio(t)); if (t >= 1) continue; g.save(); g.globalAlpha *= 1 - t * t; g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.arc(bx + Math.sin(f * 0.2 + i) * 8 * t, by, r, 0, 7); g.fill(); g.strokeStyle = '#4A6FA5'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, r * 0.25, 0, 7); g.fill(); g.restore(); }
  ep(bot - 44 * lerp(1, 0.8, p), 44 * lerp(1, 0.8, p), 12);
}
// ---------------- frame-0 candidates (same amber kitchen stage): A = a top-pan balance, level, with a 3-2-1 pyramid of six cups of raw spinach on the left
// and one cup of packed cooked spinach on the right, "6 CUPS / = 1 CUP?"; B = two identical cups (loose raw vs packed cooked) under calorie flames 7 and 41, "SAME / CUP?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#FFC94F'); bg.addColorStop(0.5, '#D9731C'); bg.addColorStop(1, '#3E1804'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,245,210,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(950 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '255,240,200', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(46,14,0,0.62)'); vg.addColorStop(1, 'rgba(46,14,0,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#4A1E06'; g.beginPath(); g.ellipse(540, 1720, 860, 200, 0, 0, 7); g.fill();
}
const PY = 1310, SPAN = 560, CW = 140, HS = 1.06; /* hero group scaled about the base bottom (y PY + 150) */
function heroA(g, f, still = false, payoff = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1120, 460, '255,235,150', 0.35);
  let tilt = 0;
  if (!still && !payoff) tilt = 0.25 * Math.sin(Math.PI * seg(f, E.wob, E.same)) * Math.sin(seg(f, E.wob, E.same) * 9);
  if (payoff) { const c = seg(f, E.pop0, E.pop0 + 40); tilt = -0.75 * (1 - eio(c)) + (c > 0.95 ? 0.06 * Math.sin((f - E.pop0 - 38) * 0.6) * Math.exp(-(f - E.pop0 - 38) / 10) : 0); }
  g.save(); g.translate(540, PY + 150); g.scale(HS, HS); g.translate(-540, -(PY + 150));
  const [L, R] = balance(g, 540, PY, SPAN, tilt, ph);
  const bl = still ? 0 : f, blink = (p) => (!still && bl % p > p - 5 ? 1 : 0);
  const k = payoff ? (i) => seg(f, E.pop0 + i * 5, E.pop0 + i * 5 + 10) : () => 1;
  cupPyramid(g, L[0], L[1] - 4, CW, ph, k, { look: [0.6, -0.2], blink: blink(83), mood: 0.6 });
  const cw2 = 230, h2 = cw2 * 0.92, br = still ? 0 : Math.sin(f * 0.2) * 0.015;
  mcup(g, R[0], R[1] - 4, cw2, ph, { content: 'cooked', seed: 4 });
  clump(g, R[0], R[1] - 4 - h2 + 20, 206, 84, ph, { seed: 3, face: { look: [-0.6, -0.3], blink: blink(97), mood: 0.7 }, sx: 1 + br, sy: 1 - br });
  for (let i = 0; i < 5; i++) { const q = rng(350 + i); sparkle(g, 120 + q() * 840, 900 + q() * 200, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
  if (!still && !payoff) { const a = seg(f, E.tag, E.tag + 6); chip(g, L[0] + 30, PY + 78, '180 g', '#1F7A2C', a); chip(g, R[0] - 50, PY + 78, '180 g', '#1F7A2C', seg(f, E.tag + 4, E.tag + 10)); }
  g.restore();
}
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1120, 460, '255,235,150', 0.3);
  mcup(g, 290, 1330, 262, ph, { content: 'raw', leaves: 5, seed: 11, face: { look: [0.5, -0.6], mood: 0.6 } });
  mcup(g, 790, 1330, 262, ph, { content: 'cooked', seed: 6 });
  clump(g, 790, 1330 - 262 * 0.92 + 22, 230, 80, ph, { seed: 5, face: { look: [-0.5, -0.6], mood: 0.7 } });
  flame(g, 290, 905, 0.72, 7, 1); flame(g, 790, 905, 0.72, 41, 1);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['6 CUPS', '= 1 CUP?'] : ['SAME', 'CUP?'];
  label(g, l1, 540, big ? 604 : 600, big ? 156 : 136, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 766 : 760, big ? 178 : 160, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else heroB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 8, f0 + 10); return [lerp(-900, 0, bounce(t)), squash(t)]; };
// a fluffy mound of raw leaves standing on a point (base y)
function rawMound(g, x, y, s, f, face, n = 7, seed = 60) { const q = rng(seed); for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - 0.5 : 0, mid = i === Math.floor(n / 2); leaf(g, x + u * s * 0.9, y - (0.5 - Math.abs(u)) * s * 0.25, s * (0.85 + q() * 0.25 - Math.abs(u) * 0.3), u * 1.9 + Math.sin(f * 0.1 + i) * 0.03, { bend: 0.08 + q() * 0.06, seed: seed + i, face: mid ? face : null }); } }

// ---------------- B: superhook + heat in the pot: a heap of crisp leaves drops in; heat makes them go limp and sink
function scenePot(g, f, jit, cam) {
  bgScene(g, '#FFF3E6', '#F29A5E', f, 171, 540, 1000, cam); counter(g, 1395, '#FBE3CF');
  const heat = seg(f, E.heat, E.heat + 8), wilt = eio(seg(f, E.heat + 4, E.heat + 40));
  pot(g, 540, 1340, 560, f, 0.3 + 0.7 * heat, heat);
  const q = rng(88); const n = 9;
  for (let i = 0; i < n; i++) {
    const fall = bounce(seg(f, E.drop + i * 3, E.drop + i * 3 + 18)); if (fall <= 0) continue;
    const u = i / (n - 1) - 0.5, bx = 540 + u * 420 + (q() - 0.5) * 40, by = lerp(-300, 1000 - (0.5 - Math.abs(u)) * 90, fall) + wilt * (50 + 40 * Math.abs(u)), mid = i === 4;
    leaf(g, bx, by, 250 - Math.abs(u) * 60, u * 1.6 + (1 - fall) * 0.6 + wilt * u * 0.8, { bend: 0.08 + 0.9 * wilt, cooked: 0.8 * wilt, seed: 70 + i, face: mid ? { look: f < E.heat ? [0, -1] : [0, 0.6], blink: f % 89 > 84 ? 1 : 0, mood: f < E.heat ? 0.5 : -0.5 + wilt } : null });
  }
  potRim(g, 540, 1340, 560); /* leaves sink behind the rim */
  g.save(); const h = 560 * 0.62; g.beginPath(); g.rect(-300, 1340 - h, W + 600, 800); g.clip(); pot(g, 540, 1340, 560, f, 0, 0); g.restore();
  label(g, '?', 540, 705, 220, YELLOW, seg(f, E.q, E.q + 8) * (1 - seg(f, E.heat - 6, E.heat)), 0.08, 400);
  label(g, 'HEAT', 540, 650, 160, '#FFE0A0', heat * (1 - seg(f, E.dive - 6, E.dive)), -0.02, 700);
}
// ---------------- C: inside the leaf (illustrative cutaway): firm cells with pressure; heat -> cells sag, trapped air escapes, the leaf goes limp
function sceneCells(g, f, jit, cam) {
  bgScene(g, '#F4F0FF', '#8F7CE0', f, 191, 540, 1000, cam);
  const p = 0.45 * eio(seg(f, E.sag, E.sag + 30)) + 0.55 * eio(seg(f, E.limp, E.limp + 24)), air = seg(f, E.air, E.air + 34);
  for (let i = 0; i < 6; i++) { const x = 140 + i * 160; g.strokeStyle = `rgba(255,140,60,${0.55 + 0.25 * Math.sin(f * 0.3 + i)})`; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 10; k++) { const yy = 1440 - k * 9; const xx = x + Math.sin(k * 0.9 + f * 0.35 + i) * 14; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  softGlow(g, 540, 1460, 520, '255,150,60', 0.45);
  const br = 1 + 0.012 * Math.sin(f * 0.25) * (1 - p); g.save(); g.translate(540, 1320); g.scale(1, br); g.translate(-540, -1320); cellSection(g, f, p, air, jit); g.restore();
  label(g, 'INSIDE A LEAF', 540, 650, 118, WHITE, seg(f, E.whipBC + 4, E.whipBC + 12) * (1 - seg(f, E.sagL - 6, E.sagL)), -0.02, 720);
  label(g, 'CELLS SAG', 540, 650, 140, '#FFE8A0', seg(f, E.sagL, E.sagL + 8) * (1 - seg(f, E.airL - 6, E.airL)), -0.02, 720);
  label(g, 'AIR OUT', 540, 650, 150, WHITE, seg(f, E.airL, E.airL + 8) * (1 - seg(f, E.limpL - 6, E.limpL)), -0.02, 720);
  kinetic(g, 'LIMP!', 540, 655, 170, YELLOW, seg(f, E.limpL, E.limpL + 8), f, E.limpL, -0.04, 700);
}
// ---------------- D: per gram: 100 g raw (big fluffy mound) vs 100 g cooked (small clump): both 23 kcal per 100 g
function scenePerGram(g, f, jit, cam) {
  bgScene(g, '#EAF6FF', '#5AA9E6', f, 201, 540, 1000, cam); counter(g, 1418, '#DDEFFC');
  const k = seg(f, E.k23 - 2, E.k23 + 8), same = seg(f, E.same2, E.same2 + 8);
  [[300, E.dropL, true], [780, E.dropR, false]].forEach(([x, f0, raw], i) => {
    const grams = f < f0 + 4 ? 0 : 100 * eo(seg(f, f0 + 4, f0 + 14)); drawScale(g, x, 1270, 330, grams, jit, same * (1 - seg(f, E.whipDE - 10, E.whipDE)));
    if (f < f0 - 8) return; const [dy, [sx, sy]] = landY(f, f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.015, hop = Math.sin(Math.PI * seg(f, E.same2, E.same2 + 14)) * 22;
    g.save(); g.translate(x, 1262 + dy - hop); g.scale(sx + br, sy - br);
    if (raw) rawMound(g, 0, 0, 250, f, { look: [0.5, -0.5 - 0.4 * same], blink: f % 83 > 78 ? 1 : 0, mood: 0.6 + 0.4 * same });
    else clump(g, 0, 0, 230, 105, f, { seed: 8, face: { look: [-0.5, -0.5 - 0.4 * same], blink: f % 91 > 86 ? 1 : 0, mood: 0.6 + 0.4 * same }, arms: [0.2 + 0.6 * same, 0.2 + 0.6 * same] });
    g.restore();
    flame(g, x, 880 + Math.sin(f * 0.12 + i) * 6, 0.72 * back(k), 23, k);
  });
  label(g, 'PER GRAM', 540, 650, 150, WHITE, seg(f, E.perG, E.perG + 8) * (1 - seg(f, E.same2 - 6, E.same2)), -0.02, 720);
  kinetic(g, '= SAME', 540, 655, 160, YELLOW, same, f, E.same2, -0.03, 680);
}
// ---------------- E: per cup: a loose cup of raw (30 g, 7 kcal) vs a packed cup of cooked (180 g, 41 kcal): six times the spinach
function scenePerCup(g, f, jit, cam) {
  bgScene(g, '#FFF0F5', '#EE89A9', f, 211, 540, 1000, cam); counter(g, 1330, '#FBE1EA');
  const six = seg(f, E.six, E.six + 8);
  [[300, E.cupL, 'raw', E.k7, 7], [780, E.cupR, 'cooked', E.k41, 41]].forEach(([x, f0, c, fk, v], i) => {
    if (f < f0 - 8) return; const [dy, [sx, sy]] = landY(f, f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.012, hop = i ? Math.sin(Math.PI * seg(f, E.six, E.six + 14)) * 30 : 0;
    g.save(); g.translate(x, 1330 + dy - hop); g.scale(sx + br, sy - br); g.translate(-x, -1330);
    if (i && six > 0) softGlow(g, x, 1200, 260, '190,255,140', 0.5 * six);
    mcup(g, x, 1330, 290, f, { content: c, leaves: 5, seed: 13 + i, sway: 0.04, face: c === 'raw' ? { look: [0.6, -0.4], blink: f % 87 > 82 ? 1 : 0, mood: 0.5 } : null });
    if (c === 'cooked') clump(g, x, 1330 - 290 * 0.92 + 22, 250, 80, f, { seed: 9, face: { look: [-0.6, -0.4 - 0.4 * six], blink: f % 95 > 90 ? 1 : 0, mood: 0.5 + 0.5 * six }, arms: [0.2 + 0.7 * six, 0.2 + 0.7 * six] });
    g.restore();
    const a = seg(f, fk - 2, fk + 8); flame(g, x, 805 + Math.sin(f * 0.12 + i) * 6, 0.72 * back(a), v, a);
  });
  for (let i = 0; i < 6; i++) { const q = rng(610 + i); sparkle(g, 780 - 170 + q() * 340, 960 + q() * 220, 9 + q() * 8, six * Math.abs(Math.sin(f * 0.18 + i))); }
  label(g, 'PER CUP', 540, 650, 150, WHITE, seg(f, E.perC, E.perC + 8) * (1 - seg(f, E.six - 6, E.six)), -0.02, 720);
  kinetic(g, '6× THE SPINACH', 540, 655, 130, YELLOW, six, f, E.six, -0.03, 680);
}
// ---------------- F: payoff: the balance again; six loose cups pop onto the left pan until it levels with one packed cup: a cup is not a cup
function scenePay(g, f, jit, cam) { heroA(g, f, false, true); label(g, 'A CUP ≠ A CUP', 540, 650, 140, YELLOW, seg(f, E.cupne, E.cupne + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), -0.03, 700); }

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, E.whipEF + 12], [E.whipEF, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 1) { const d = eio(seg(f, E.dive, E.whipBC + 12)); z *= 1 + 1.6 * d; cy = lerp(1010, 905, d); }
  const kicks = [E.same + 2, E.heat + 2, E.limpL, E.same2, E.k41 + 4, E.six, E.cupne].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.dropL + 4, 8), shake(f, E.dropR + 4, 8), shake(f, E.cupL + 4, 7), shake(f, E.cupR + 4, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: an amber square wipe; a crisp raw leaf and a cooked clump high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFC94F'); gr.addColorStop(0.55, '#D9731C'); gr.addColorStop(1, '#3E1804'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,245,210,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1780, 1190, pop);
  leaf(g, lerp(330, 395, hi5), my - 50 + Math.sin(f * 0.13) * 8, 330, 0.12, { bend: 0.06, seed: 91, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.7 + 0.5 * hi5] });
  clump(g, lerp(770, 700, hi5), my + 60 + Math.sin(f * 0.13 + 1) * 8, 310, 150, f, { seed: 12, face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 }, arms: [0.6 + 0.4 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 545, my - 160, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the leaf, whip, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, scenePot, sceneCells, scenePerGram, scenePerCup, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive' }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }, { at: E.whipEF, d: 12, type: 'whip' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, E.hw0, E.hw0 + 8)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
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
      g.fillStyle = '#B7A6EE'; g.fillRect(0, 0, W, H); /* lilac behind the incoming cutaway, no dark border */
      g.save(); g.globalAlpha = 1; g.translate(540, 1000); g.scale(lerp(0.75, 1, e), lerp(0.75, 1, e)); g.translate(-540, -1000); g.drawImage(offB, 0, 0); g.restore();
      g.save(); g.globalAlpha = 1 - e; g.translate(540, 1010); g.scale(lerp(1, 2.6, e), lerp(1, 2.6, e)); g.translate(-540, -1010); g.drawImage(offA, 0, 0); g.restore(); g.globalAlpha = 1;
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
