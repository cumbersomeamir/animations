// CalMeter English 30 s english-36 (batch 36, 2026-12-12): broccoli, boiled vs steamed, vitamin C seeping into the water: "LOST IN / THE POT?".
// Requested dry vs cooked pasta (water uptake) replaced as a repeat of english-13 (rice; see SOURCES.md). USDA SR28 / SR Legacy, per 100 g:
// NDB 11090 / FDC 170379 "Broccoli, raw": vitamin C 89.2 mg, 34 kcal, water 89.30 g;
// NDB 11091 / FDC 169967 "Broccoli, cooked, boiled, drained, without salt": vitamin C 64.9 mg, 35 kcal, water 89.25 g (27 % lower vitamin C).
// Yuan et al. 2009 (J Zhejiang Univ Sci B 10:580, PMC2722699), one lab test, 5 min: boiling -33 % vitamin C; steaming no significant loss; leaching into the water.
// MedlinePlus: vitamin C is water-soluble; water-soluble vitamins dissolve in water. The orbs, cutaway and pot scenes are illustrative.
// Shared engine from english-20..35 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- broccoli character / vitamin C orb / glass pot / steamer basket / test tube / burner parts (original drawings)
const BR = { raw: ['#9BE36A', '#4DB848', '#1E7A34'], boiled: ['#6FD982', '#1F9F55', '#0B5C30'] }, ST1 = '#DDF29C', ST2 = '#9FCF5C', OR1 = '#FFE39A', OR2 = '#FFA42B', OR3 = '#D9590A';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
// crown bump layout (relative to s): rows from the back/top to the front/bottom so lower bumps overlap upper ones
const CROWN = [[-0.2, -0.86, 0.15], [0.02, -0.9, 0.16], [0.24, -0.85, 0.15], [-0.34, -0.72, 0.15], [-0.12, -0.74, 0.17], [0.12, -0.75, 0.17], [0.35, -0.71, 0.15], [-0.4, -0.56, 0.13], [-0.2, -0.57, 0.15], [0.0, -0.58, 0.15], [0.2, -0.57, 0.15], [0.41, -0.56, 0.13]];
// a broccoli floret standing on its stalk: base at (x, y), height s; returns the crown centre/size in local units for orb placement
function broccoli(g, x, y, s, rot = 0, o = {}) {
  const [c1, c2, c3] = BR[o.boiled ? 'boiled' : 'raw'], sag = o.sag ?? 0, q = rng(o.seed ?? 1), lw = Math.max(3, s * 0.012);
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  softShadow(g, 0, 4, s * 0.22, s * 0.035, 0.2);
  // stalk: flares from a rounded foot into three branches under the crown
  g.beginPath(); g.moveTo(-s * 0.15, 0); g.quadraticCurveTo(-s * 0.13, -s * 0.28, -s * 0.24, -s * 0.5); g.lineTo(s * 0.24, -s * 0.5); g.quadraticCurveTo(s * 0.13, -s * 0.28, s * 0.15, 0); g.quadraticCurveTo(0, s * 0.04, -s * 0.15, 0); g.closePath();
  const sg = g.createLinearGradient(-s * 0.2, 0, s * 0.2, 0); sg.addColorStop(0, ST2); sg.addColorStop(0.45, ST1); sg.addColorStop(1, mix(ST2, '#6E9E3A', 0.4)); g.fillStyle = sg; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(60,110,30,0.45)'; g.lineWidth = lw * 0.8; g.lineCap = 'round'; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(k * s * 0.03, -s * 0.36); g.quadraticCurveTo(k * s * 0.06, -s * 0.44, k * s * 0.16, -s * 0.52); g.stroke(); }
  // crown: overlapping bumps, each with tiny bud dots; boiled = deeper, glossier green and a slight droop at the sides
  CROWN.forEach(([bx, by, br], i) => {
    const jx = (q() - 0.5) * 0.02, jy = (q() - 0.5) * 0.02, cx = (bx + jx) * s, cy = (by + jy + sag * Math.abs(bx) * 0.35) * s, r = br * s * (1 + (q() - 0.5) * 0.08);
    const gr = g.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r * 1.05); gr.addColorStop(0, c1); gr.addColorStop(0.55, c2); gr.addColorStop(1, c3);
    g.fillStyle = gr; g.beginPath(); for (let k = 0; k <= 18; k++) { const a = (k / 18) * 6.283, rr = r * (1 + 0.06 * Math.sin(a * 5 + i)); k ? g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
    for (let k = 0; k < 7; k++) { const a = q() * 6.283, d = Math.sqrt(q()) * r * 0.72; g.fillStyle = k % 2 ? mix(c1, '#FFFFFF', 0.25) : mix(c3, c2, 0.4); g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * (0.1 + q() * 0.06), 0, 7); g.fill(); }
    if (o.boiled) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(cx - r * 0.35, cy - r * 0.45, r * 0.22, r * 0.12, -0.5, 0, 7); g.fill(); }
  });
  if (o.arms) { const [la, ra] = o.arms; armAt(g, -s * 0.15, -s * 0.24, -s * 0.15 - s * 0.2, -s * 0.24 - s * 0.22 * la + s * 0.05, lw * 2.2); armAt(g, s * 0.15, -s * 0.24, s * 0.15 + s * 0.2, -s * 0.24 - s * 0.22 * ra + s * 0.05, lw * 2.2); }
  if (o.face) faceOn(g, 0, -s * 0.3, s * 0.042, o.face);
  g.restore(); return { cx: x, cy: y - s * 0.72, rx: s * 0.42, ry: s * 0.2 };
}
// orb slots inside the crown (local units of s), front-most last
const ORB_SLOTS = [[-0.22, -0.84], [0.04, -0.9], [0.25, -0.82], [-0.33, -0.68], [-0.1, -0.72], [0.14, -0.73], [0.34, -0.67], [-0.38, -0.55], [-0.18, -0.58], [0.02, -0.6], [0.21, -0.57], [0.4, -0.55]];
// a vitamin C orb: orange bead with a white "C" (drawn as an arc, not text); faces on big orbs; halo = dissolving in water
function orb(g, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y);
  if (o.halo > 0) { softGlow(g, 0, 0, r * 2.2, '200,235,255', 0.7 * o.halo); g.strokeStyle = `rgba(230,248,255,${0.8 * o.halo})`; g.lineWidth = Math.max(2, r * 0.1); g.beginPath(); g.arc(0, 0, r * (1.35 + 0.1 * Math.sin((o.t ?? 0) * 0.3)), 0, 7); g.stroke(); }
  const w = o.wob ?? 0; g.scale(1 + w, 1 - w);
  const gr = g.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05); gr.addColorStop(0, OR1); gr.addColorStop(0.5, OR2); gr.addColorStop(1, OR3);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.13); g.stroke();
  const big = o.face && r >= 24, cy = big ? r * 0.22 : 0, cr = big ? r * 0.36 : r * 0.52;
  g.lineCap = 'round'; g.strokeStyle = 'rgba(120,40,0,0.35)'; g.lineWidth = Math.max(2, r * (big ? 0.2 : 0.26)); g.beginPath(); g.arc(r * 0.03, cy + r * 0.04, cr, 0.8, 6.283 - 0.8); g.stroke();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = Math.max(1.6, r * (big ? 0.15 : 0.2)); g.beginPath(); g.arc(0, cy, cr, 0.8, 6.283 - 0.8); g.stroke();
  if (big) eyes(g, 0, -r * 0.3, r * 0.17, o.face.look ?? [0, 0], o.face.blink ?? 0, o.face.mood ?? 0);
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-r * 0.45, -r * 0.5, r * 0.18, r * 0.1, -0.6, 0, 7); g.fill();
  g.restore();
}
// stove burner with a ring of flames (heat 0..1)
function burner(g, x, y, w, heat, f) {
  g.fillStyle = '#2B2F36'; g.beginPath(); g.ellipse(x, y + 30, w * 0.62, 34, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  if (heat <= 0) return; for (let i = 0; i < 7; i++) { const fx = x - w * 0.42 + i * w * 0.14, fl = (30 + 16 * Math.sin(f * 0.5 + i * 2)) * heat; g.fillStyle = i % 2 ? '#FF8A3D' : '#4FA8FF'; g.beginPath(); g.moveTo(fx - 20, y + 26); g.quadraticCurveTo(fx - 16, y + 26 - fl, fx, y + 26 - fl * 1.6); g.quadraticCurveTo(fx + 16, y + 26 - fl, fx + 20, y + 26); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3; g.stroke(); }
}
// glass pot, drawn in two passes around its contents: back (rim, back wall, water body) and front (water veil, surface, bubbles, glass, handles)
function potBack(g, x, yb, w, h, level) {
  const r = w * 0.12; g.save(); g.beginPath(); g.roundRect(x - w / 2, yb - h, w, h, [0, 0, r, r]); g.clip();
  g.fillStyle = 'rgba(225,240,255,0.22)'; g.fillRect(x - w / 2, yb - h, w, h);
  const wy = yb - h * level, wg = g.createLinearGradient(0, wy, 0, yb); wg.addColorStop(0, '#7CC4FF'); wg.addColorStop(1, '#2A78D8'); g.fillStyle = wg; g.fillRect(x - w / 2, wy, w, h * level + 4); g.restore();
  g.fillStyle = 'rgba(40,50,70,0.35)'; g.beginPath(); g.ellipse(x, yb - h, w / 2, w * 0.07, 0, Math.PI, 0); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yb - h, w / 2, w * 0.07, 0, Math.PI, 0); g.stroke();
}
function potFront(g, x, yb, w, h, level, f, boil = 1, seed = 5) {
  const r = w * 0.12, wy = yb - h * level; g.save(); g.beginPath(); g.roundRect(x - w / 2, yb - h, w, h, [0, 0, r, r]); g.clip();
  const vg = g.createLinearGradient(0, wy, 0, yb); vg.addColorStop(0, 'rgba(110,190,255,0.42)'); vg.addColorStop(1, 'rgba(30,100,210,0.5)'); g.fillStyle = vg; g.fillRect(x - w / 2, wy, w, h * level + 4);
  if (boil > 0) for (let i = 0; i < 16; i++) { const q = rng(seed * 100 + i), t = (f * (0.012 + q() * 0.01) + q()) % 1, bx = x - w * 0.42 + q() * w * 0.84 + Math.sin(f * 0.2 + i) * 6, by = lerp(yb - 16, wy + 8, t), br = (5 + q() * 9) * (0.6 + 0.4 * t);
    g.globalAlpha = boil * Math.min(1, (1 - t) * 4); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2.5; g.beginPath(); g.arc(bx, by, br, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill(); }
  g.globalAlpha = 1; g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x - w / 2 + w * 0.07, yb - h + 10, w * 0.05, h - 30); g.fillRect(x - w / 2 + w * 0.15, yb - h + 30, w * 0.018, h - 70); g.restore();
  g.fillStyle = 'rgba(200,235,255,0.55)'; g.beginPath(); g.ellipse(x, wy, w / 2 - 3, w * 0.05, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 30, px = x - w / 2 + 6 + u * (w - 12), py = wy + Math.sin(u * 14 + f * 0.25) * 3 * boil; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = '#3E4450'; g.beginPath(); g.roundRect(x + sd * (w / 2 + 2) - (sd > 0 ? 0 : 66), yb - h * 0.82, 66, 30, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.roundRect(x - w / 2, yb - h, w, h, [0, 0, r, r]); g.stroke();
  g.strokeStyle = '#EAF4FF'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, yb - h, w / 2 - 4, w * 0.07 - 3, 0, 0, Math.PI); g.stroke(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yb - h, w / 2, w * 0.07, 0, 0, Math.PI); g.stroke();
}
// steamer basket (perforated steel bowl) that sits in the pot mouth, above the water
function basketBack(g, x, y, w) { g.fillStyle = '#8D97A5'; g.beginPath(); g.ellipse(x, y, w / 2, w * 0.1, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
function basketFront(g, x, y, w) {
  const d = w * 0.3; g.beginPath(); g.ellipse(x, y, w / 2, w * 0.1, 0, 0, Math.PI); g.lineTo(x - w / 2, y); g.ellipse(x, y, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, '#9AA4B2'); gr.addColorStop(0.4, '#F4F7FA'); gr.addColorStop(1, '#7C8696'); g.fillStyle = gr; g.fill();
  g.fillStyle = '#4A5260'; for (let row = 0; row < 3; row++) { const n = 9 - row * 2; for (let k = 0; k < n; k++) { const u = (k + 0.5) / n - 0.5; g.beginPath(); g.arc(x + u * w * (0.86 - row * 0.2), y + w * 0.13 + row * d * 0.24 + (0.25 - u * u) * d * 0.25, 5.5, 0, 7); g.fill(); } }
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, w / 2, d, 0, 0, Math.PI); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, w / 2 - 4, w * 0.1 - 3, 0, 0, Math.PI); g.stroke(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, w / 2, w * 0.1, 0, 0, Math.PI); g.stroke();
}
function steamPuffs(g, x, y, w, f, a, seed = 3, rise = 240) { if (a <= 0) return; for (let i = 0; i < 5; i++) { const q = rng(seed * 50 + i), t = (f * 0.014 + q()) % 1; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t) * 0.85; g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round'; const sx = x - w * 0.36 + i * w * 0.18, sy = y - 20 - t * rise; g.beginPath(); g.moveTo(sx, sy + 60); g.bezierCurveTo(sx + 30, sy + 30, sx - 30, sy, sx + 12 * Math.sin(f * 0.08 + i), sy - 50); g.stroke(); g.restore(); } }
// test tube of orange "vitamin C" liquid on a 0-100 mg scale; ghost = a dashed mark at a reference level
function testTube(g, x, ytop, w, h, val, f, o = {}) {
  const inner = h - w * 0.5, base = ytop + h - w * 0.5, lvl = base - inner * clamp(val / 100);
  const tubePath = () => { g.beginPath(); g.moveTo(x - w / 2, ytop); g.lineTo(x - w / 2, base); g.arc(x, base, w / 2, Math.PI, 0, true); g.lineTo(x + w / 2, ytop); g.closePath(); };
  g.save(); tubePath();
  g.fillStyle = 'rgba(235,248,255,0.35)'; g.fill(); g.save(); g.clip();
  if (val > 0) { const lg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); lg.addColorStop(0, OR3); lg.addColorStop(0.4, OR2); lg.addColorStop(1, '#E87412'); g.fillStyle = lg; g.fillRect(x - w / 2, lvl, w, ytop + h - lvl + 4);
    g.fillStyle = OR1; g.beginPath(); g.ellipse(x, lvl, w / 2, 7, 0, 0, 7); g.fill();
    for (let i = 0; i < 5; i++) { const q = rng(400 + i + (o.seed ?? 0)), t = (f * 0.02 + q()) % 1, by = lerp(ytop + h - 20, lvl + 10, t); if (by > lvl + 6) { g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2; g.beginPath(); g.arc(x - w * 0.3 + q() * w * 0.6, by, 4 + q() * 4, 0, 7); g.stroke(); } } }
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x - w * 0.34, ytop + 14, w * 0.12, h - w * 0.7); g.restore();
  tubePath(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.restore(); /* rebuild the tube path: the bubbles replaced it */
  g.strokeStyle = 'rgba(25,6,24,0.75)'; g.lineWidth = 3; for (let k = 1; k < 5; k++) { const yy = base - inner * k * 0.2; g.beginPath(); g.moveTo(x + w / 2 - 22, yy); g.lineTo(x + w / 2 - 4, yy); g.stroke(); }
  g.fillStyle = '#E7ECF2'; g.beginPath(); g.roundRect(x - w / 2 - 12, ytop - 14, w + 24, 22, 10); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  if (o.ghost != null && o.ghostA > 0) { const gy = base - inner * clamp(o.ghost / 100); g.save(); g.globalAlpha *= o.ghostA; g.setLineDash([16, 12]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - w / 2 - 26, gy); g.lineTo(x + w / 2 + 26, gy); g.stroke(); g.setLineDash([]);
    if (o.gapA > 0) { g.globalAlpha = o.ghostA * o.gapA; g.strokeStyle = RED; g.lineWidth = 8; g.lineCap = 'round'; const bx = x - w / 2 - 40; g.beginPath(); g.moveTo(bx + 14, gy); g.lineTo(bx, gy); g.lineTo(bx, lvl); g.lineTo(bx + 14, lvl); g.stroke(); } g.restore(); }
}
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
// ---------------- frame-0 candidates (raspberry stage): A = a broccoli bathing in a glass pot of boiling water, three vitamin C orbs already out in the water, "LOST IN / THE POT?";
// B = a steamer basket (orbs kept) next to a boiling pot (orbs swimming away), "STEAM / OR BOIL?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#FF9CCB'); bg.addColorStop(0.5, '#C92C74'); bg.addColorStop(1, '#33041D'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,228,240,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(960 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '255,222,238', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(42,2,22,0.66)'); vg.addColorStop(1, 'rgba(42,2,22,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#3A0522'; g.beginPath(); g.ellipse(540, 1760, 860, 230, 0, 0, 7); g.fill();
}
// orb slots on the crown (units of s), arranged round the face; the first three are the "quarter" that leaves
const SLOTS = [[-0.42, -0.58], [0.43, -0.57], [0.0, -0.93], [-0.25, -0.88], [0.25, -0.87], [-0.3, -0.75], [0.31, -0.75], [-0.12, -0.84], [0.13, -0.84], [-0.24, -0.52], [0.25, -0.51], [0.0, -0.5]];
const FACE_Y = -0.665;
function crownOrbs(g, x, y, s, f, o = {}) {
  const r = s * (o.rs ?? 0.055), skip = o.skip ?? 0; for (let i = skip; i < (o.n ?? SLOTS.length); i++) { const [u, v] = SLOTS[i]; const bob = Math.sin(f * 0.16 + i * 1.7) * r * 0.08; /* a still passes f = 0, so the thumbnail matches video frame 0 */ orb(g, x + u * s, y + v * s + bob, r, { face: o.face ? { look: o.look ?? [0, 0], blink: !o.still && (f + i * 13) % 97 > 92 ? 1 : 0, mood: o.mood ?? 0.6 } : null, halo: o.halo ?? 0, wob: o.wob ? 0.06 * Math.sin(f * 0.4 + i) * o.wob : 0, t: f }); }
}
function broccoliFaced(g, x, y, s, f, o = {}) { const c = broccoli(g, x, y, s, o.rot ?? 0, { seed: o.seed ?? 2, boiled: o.boiled, sag: o.sag, arms: o.arms, sx: o.sx, sy: o.sy }); faceOn(g, x, y + FACE_Y * s, s * 0.04, o.face ?? {}); return c; }
const PX = 540, PB = 1400, PW = 640, PH = 400, PL = 0.62, BS = 460, BB = 1375;
const ESC = [[330, 1268, 0.9], [758, 1236, 2.1], [672, 1334, 4.0]]; /* the escaped quarter, swimming in the water */
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 470, '255,220,150', 0.28);
  g.save(); g.translate(540, 1440); g.scale(1.1, 1.1); g.translate(-540, -1440);
  burner(g, PX, PB, PW, 1, ph); potBack(g, PX, PB, PW, PH, PL);
  const bob = Math.sin(ph * 0.12) * 5, bl = !still && f % 89 > 84 ? 1 : 0, worry = still ? 0 : seg(f, E.gone - 4, E.gone + 6);
  broccoliFaced(g, PX, BB + bob, BS, ph, { seed: 2, face: { look: still ? [0.45, 0.7] : [0.45 - 0.9 * seg(f, E.q, E.q + 10), 0.7], blink: bl, mood: 0.5 - 1.1 * worry } });
  crownOrbs(g, PX, BB + bob, BS, ph, { skip: 3, still });
  potFront(g, PX, PB, PW, PH, PL, ph, 1, 5);
  g.save(); g.beginPath(); g.roundRect(PX - PW / 2 + 4, PB - PH * PL, PW - 8, PH * PL - 4, [0, 0, PW * 0.12, PW * 0.12]); g.clip();
  ESC.forEach(([x, y, p], i) => { const dx = Math.sin(ph * 0.07 + p) * 28, dy = Math.cos(ph * 0.09 + p) * 16 - (still ? 0 : 30 * Math.sin(Math.PI * seg(f, E.gone + i * 3, E.gone + i * 3 + 12))); orb(g, x + dx, y + dy, 36, { face: { look: [i === 0 ? 0.7 : -0.7, -0.2], blink: !still && (f + i * 17) % 83 > 79 ? 1 : 0, mood: 0.8 }, halo: 0.55 }); if (!still) ringPulse(g, x + dx, y + dy, seg(f, E.ring + i * 4, E.ring + i * 4 + 18), 38, 92, '255,230,160'); });
  g.fillStyle = 'rgba(120,190,255,0.14)'; g.fillRect(PX - PW / 2, PB - PH * PL, PW, PH * PL); g.restore();
  steamPuffs(g, PX, PB - PH + 40, PW * 0.9, ph, 0.5, 7, 110);
  g.restore();
  for (let i = 0; i < 5; i++) { const q = rng(360 + i); sparkle(g, 140 + q() * 800, 860 + q() * 160, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 470, '255,220,150', 0.25);
  // left: steamer (low water, basket above it): orbs stay; right: boiling pot: orbs swim away
  burner(g, 290, PB, 400, 1, ph); potBack(g, 290, PB, 400, 300, 0.28); basketBack(g, 290, PB - 290, 380);
  broccoliFaced(g, 290, PB - 200, 300, ph, { seed: 4, face: { look: [0.5, -0.4], mood: 0.9 } }); crownOrbs(g, 290, PB - 200, 300, ph, { still, rs: 0.07 });
  basketFront(g, 290, PB - 290, 380); potFront(g, 290, PB, 400, 300, 0.28, ph, 1, 6); steamPuffs(g, 290, PB - 330, 380, ph, 1, 4);
  burner(g, 790, PB, 400, 1, ph); potBack(g, 790, PB, 400, 300, 0.8);
  broccoliFaced(g, 790, PB - 30, 300, ph, { seed: 5, boiled: true, face: { look: [-0.4, 0.6], mood: -0.4 } }); crownOrbs(g, 790, PB - 30, 300, ph, { still, rs: 0.07, skip: 4 });
  [[700, 1290], [880, 1250], [820, 1340], [930, 1180]].forEach(([x, y], i) => orb(g, x, y, 24, { halo: 0.5, face: { look: [0, -0.5], mood: 0.6 } }));
  potFront(g, 790, PB, 400, 300, 0.8, ph, 1, 7);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['LOST IN', 'THE POT?'] : ['STEAM', 'OR BOIL?'];
  label(g, l1, 540, big ? 614 : 600, big ? 164 : 140, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 782 : 764, big ? 188 : 168, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  label(g, 'VITAMIN C', 540, 650, 150, WHITE, seg(f, E.vitL, E.vitL + 8) * (1 - seg(f, E.gone - 6, E.gone)), -0.02, 720);
  kinetic(g, '¼ GONE!', 540, 655, 170, YELLOW, seg(f, E.gone, E.gone + 8) * (1 - seg(f, E.q - 6, E.q)), f, E.gone, -0.04, 700);
  label(g, '?', 540, 705, 220, YELLOW, seg(f, E.q, E.q + 8) * (1 - seg(f, E.dive - 4, E.dive + 2)), 0.08, 400);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 8, f0 + 10); return [lerp(-900, 0, bounce(t)), squash(t)]; };
function bubblesUp(g, f, n, seed, x0, x1, y0, y1, a = 1) { for (let i = 0; i < n; i++) { const q = rng(seed + i), t = (f * (0.006 + q() * 0.008) + q()) % 1, x = lerp(x0, x1, q()) + Math.sin(f * 0.05 + i) * 16, y = lerp(y0, y1, t), r = 6 + q() * 16; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.2, 0, 7); g.fill(); g.restore(); } }

// ---------------- B: in the water (illustrative): the orbs dissolve (halos), then seep out of the florets into the water
function sceneInside(g, f, jit, cam) {
  bgScene(g, '#D8F1FF', '#2B78D4', f, 181, 540, 1000, cam);
  for (let i = 0; i < 7; i++) { g.strokeStyle = `rgba(255,255,255,${0.1 + 0.06 * Math.sin(f * 0.1 + i)})`; g.lineWidth = 10; g.beginPath(); for (let k = 0; k <= 20; k++) { const x = -40 + k * 60, y = 520 + i * 26 + Math.sin(k * 0.8 + f * 0.08 + i) * 12; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  softGlow(g, 540, 1700, 700, '255,150,60', 0.5);
  bubblesUp(g, f, 22, 3100, 40, 1040, 1600, 480, 0.9); bubblesUp(g, f * 1.8, 16, 3300, 60, 1020, 1500, 700, seg(f, E.pot, E.pot + 10));
  const flow = seg(f, E.dis, E.dis + 16); for (let i = 0; i < 10; i++) { const q = rng(3500 + i), t = (f * 0.02 + q()) % 1, sd = i % 2 ? 1 : -1, y0 = 760 + q() * 520; g.save(); g.globalAlpha = flow * 0.5 * Math.sin(Math.PI * t); g.strokeStyle = '#FFFFFF'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 12; k++) { const u = t * 0.6 + k * 0.03, xx = 540 + sd * (120 + u * 620), yy = y0 - u * 160 + Math.sin(u * 12 + i) * 18; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }
  const s = 820, bx = 540, by = 1650, dis = seg(f, E.dis, E.dis + 20), seep = (i) => eio(seg(f, E.seep + i * 4, E.seep + i * 4 + 28)), alarm = seg(f, E.seep, E.seep + 10);
  broccoliFaced(g, bx, by + Math.sin(f * 0.1) * 6, s, f, { seed: 2, face: { look: [alarm * 0.8 * Math.sin(f * 0.15), -0.3 - 0.4 * alarm], blink: f % 91 > 86 ? 1 : 0, mood: 0.4 - 1.0 * alarm } });
  const out = [[0, 120, 1080], [1, 960, 1040], [3, 140, 820], [4, 950, 800]]; const leaving = new Set(out.map((o) => o[0]));
  SLOTS.forEach(([u, v], i) => {
    const r = s * 0.055, sx0 = bx + u * s, sy0 = by + Math.sin(f * 0.1) * 6 + v * s + Math.sin(f * 0.16 + i * 1.7) * 3;
    let x = sx0, y = sy0, a = 1; if (leaving.has(i)) { const [, tx, ty] = out.find((o) => o[0] === i), p = seep(out.findIndex((o) => o[0] === i)); x = lerp(sx0, tx, p) + Math.sin(p * 9 + i) * 26 * p; y = lerp(sy0, ty, p) - 40 * Math.sin(Math.PI * p); a = 1 - 0.35 * p;
      if (p > 0.05) for (let k = 1; k < 6; k++) { const pp = Math.max(0, p - k * 0.05); g.fillStyle = `rgba(255,190,90,${0.35 - k * 0.05})`; g.beginPath(); g.arc(lerp(sx0, tx, pp) + Math.sin(pp * 9 + i) * 26 * pp, lerp(sy0, ty, pp) - 40 * Math.sin(Math.PI * pp), r * (0.5 - k * 0.06), 0, 7); g.fill(); } }
    orb(g, x, y, r, { face: { look: leaving.has(i) ? [Math.sign(x - bx) * 0.7, -0.5] : [0, 0.2], blink: (f + i * 11) % 97 > 92 ? 1 : 0, mood: 0.7 }, halo: dis, wob: dis * (0.5 + 0.5 * Math.sin(f * 0.4 + i)) * 0.1, a, t: f });
  });
  label(g, 'DISSOLVES', 540, 650, 150, WHITE, seg(f, E.disL, E.disL + 8) * (1 - seg(f, E.seepL - 6, E.seepL)), -0.02, 720);
  kinetic(g, 'SEEPS OUT!', 540, 655, 160, YELLOW, seg(f, E.seepL, E.seepL + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.seepL, -0.04, 700);
}
// ---------------- C: USDA per 100 g: raw 89 mg vs boiled 65 mg vitamin C (tubes), then calories 34 vs 35 (flames)
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#FFF8E6', '#F2B84B', f, 201, 540, 1000, cam); counter(g, 1418, '#FBE9C4');
  const tubesOut = seg(f, E.cal - 4, E.cal + 8), k = seg(f, E.k35 - 2, E.k35 + 8), same = seg(f, E.k35, E.k35 + 8);
  [[290, E.dropL, false, E.k89, 89.2], [790, E.dropR, true, E.k65, 64.9]].forEach(([x, f0, boiled, fk, v], i) => {
    const grams = f < f0 + 4 ? 0 : 100 * eo(seg(f, f0 + 4, f0 + 14)); drawScale(g, x, 1296, 310, grams, jit, same * (1 - seg(f, E.whipCD - 10, E.whipCD)));
    if (f >= f0 - 8) { const [dy, [sx, sy]] = landY(f, f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.015, hop = Math.sin(Math.PI * seg(f, E.k35, E.k35 + 14)) * 22 + Math.sin(Math.PI * seg(f, fk + 2, fk + 14)) * 26;
      g.save(); g.translate(x, 1288 + dy - hop); g.scale(sx + br, sy - br); broccoliFaced(g, 0, 0, 290, f, { seed: 7 + i, boiled, face: { look: [i ? -0.5 : 0.5, -0.6], blink: (f + i * 30) % 87 > 82 ? 1 : 0, mood: i ? 0.6 - 1.1 * seg(f, E.gap, E.gap + 8) * (1 - seg(f, E.cal, E.cal + 8)) + 0.4 * same : 0.6 + 0.4 * same } }); g.restore(); }
    const fill = eo(seg(f, fk, fk + 16)), ta = (f >= f0 ? 1 : 0) * (1 - tubesOut);
    if (ta > 0) { g.save(); g.globalAlpha *= ta; const ty = lerp(750, 712, eo(seg(f, f0, f0 + 10))); testTube(g, x, ty, 116, 262, v * fill, f, { seed: i * 10, ghost: i ? 89.2 : null, ghostA: i ? seg(f, E.gap - 2, E.gap + 6) : 0, gapA: seg(f, E.gap, E.gap + 8) }); g.restore();
      chip(g, x, 652, i ? '65 mg' : '89 mg', '#C2410C', seg(f, fk, fk + 8) * (1 - tubesOut)); }
    const qa = seg(f, E.cal + 6 + i * 4, E.cal + 14 + i * 4) * (1 - seg(f, E.k35 - 2 + i * 3, E.k35 + 1 + i * 3)), a = seg(f, E.k35 - 2 + i * 3, E.k35 + 8 + i * 3);
    flame(g, x, 850 + Math.sin(f * 0.12 + i) * 6 + Math.sin(f * 0.5 + i) * 4 * qa, 0.8 * back(qa), '?', qa); flame(g, x, 850 + Math.sin(f * 0.12 + i) * 6, 0.8 * back(a), i ? 35 : 34, a);
  });
  kinetic(g, '≈ −¼', 540, 890, 116, '#FF5A4E', seg(f, E.gap + 4, E.gap + 12) * (1 - tubesOut), f, E.gap + 4, 0, 300);
  label(g, 'PER 100 g', 540, 650, 150, WHITE, seg(f, E.perG, E.perG + 8) * (1 - seg(f, E.usda - 6, E.usda)), -0.02, 720);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.k89 - 6, E.k89)), -0.02, 720);
  label(g, 'CALORIES?', 540, 650, 140, WHITE, seg(f, E.cal, E.cal + 8) * (1 - seg(f, E.k35 - 6, E.k35)), -0.02, 720);
  kinetic(g, '≈ SAME', 540, 655, 160, YELLOW, same * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.k35, -0.03, 680);
}
// ---------------- D: one lab test (Yuan et al. 2009, 5 min): boiling -33 % vitamin C; steaming: no significant loss
function sceneLab(g, f, jit, cam) {
  bgScene(g, '#E8FFF5', '#2FAE85', f, 221, 540, 1000, cam); counter(g, 1362, '#D3F5E6');
  g.save(); g.translate(540, 1362); g.scale(0.86, 0.86); g.translate(-540, -1430); /* both pots inside x 100-940 */
  const cut = (i) => eio(seg(f, E.cut + i * 5, E.cut + i * 5 + 36)), kept = seg(f, E.kept, E.kept + 8), steamA = seg(f, E.steamL - 10, E.steamL + 10);
  // left: boiling pot (broccoli half under water)
  { const [dy, [sx, sy]] = landY(f, E.potL); g.save(); g.translate(290, 1400 + dy); g.scale(sx, sy); g.translate(-290, -1400);
    burner(g, 290, 1400, 400, 1, f); potBack(g, 290, 1400, 400, 300, 0.92); broccoliFaced(g, 290, 1385, 280, f, { seed: 9, boiled: true, face: { look: [0.3, 0.6], blink: f % 93 > 88 ? 1 : 0, mood: 0.3 - 0.9 * cut(0) } });
    potFront(g, 290, 1400, 400, 300, 0.92, f, 1, 8);
    g.save(); g.beginPath(); g.roundRect(94, 1400 - 276, 392, 272, [0, 0, 48, 48]); g.clip();
    const s = 280, r = s * 0.07; [5, 6, 7, 8, 9, 10].forEach((i) => { const [u, v] = SLOTS[i]; orb(g, 290 + u * s, 1385 + v * s + Math.sin(f * 0.16 + i) * 2, r, {}); });
    [[2, 140, 1290], [3, 440, 1250], [4, 330, 1350]].forEach(([i, tx, ty], k) => { const [u, v] = SLOTS[i], p = cut(k); orb(g, lerp(290 + u * s, tx, p) + Math.sin(p * 8 + k) * 18 * p, lerp(1385 + v * s, ty, p), r * (1 + 0.35 * p), { halo: 0.7 * p, a: 1 - 0.15 * p }); });
    g.fillStyle = 'rgba(120,190,255,0.16)'; g.fillRect(90, 1124, 400, 280); g.restore(); g.restore(); }
  // right: steamer (basket above a little water), lid-less view; all orbs stay
  { const [dy, [sx, sy]] = landY(f, E.potR); g.save(); g.translate(790, 1400 + dy); g.scale(sx, sy); g.translate(-790, -1400);
    burner(g, 790, 1400, 400, 1, f); potBack(g, 790, 1400, 400, 300, 0.28); basketBack(g, 790, 1110, 380);
    broccoliFaced(g, 790, 1150, 280, f, { seed: 10, face: { look: [-0.3, -0.5], blink: f % 89 > 84 ? 1 : 0, mood: 0.5 + 0.5 * kept }, arms: [0.3 + 0.7 * kept, 0.3 + 0.7 * kept] });
    crownOrbs(g, 790, 1150, 280, f, { rs: 0.07, n: 11 });
    basketFront(g, 790, 1110, 380); potFront(g, 790, 1400, 400, 300, 0.28, f, 1, 9); g.restore();
    steamPuffs(g, 790, 1080, 380, f, 0.4 + 0.6 * steamA, 5); }
  g.restore();
  chip(g, 322, 840, '−33%', '#D92D20', seg(f, E.cut, E.cut + 8)); chip(g, 752, 782, 'KEPT ✓', '#1F7A2C', kept);
  for (let i = 0; i < 6; i++) { const q = rng(620 + i); sparkle(g, 755 - 150 + q() * 300, 840 + q() * 160, 9 + q() * 8, kept * Math.abs(Math.sin(f * 0.18 + i))); }
  const lx = cam ? cam.x : 540; /* scene labels stay centred on screen while the camera leans */
  label(g, 'LAB TEST', lx, 650, 150, WHITE, seg(f, E.labL, E.labL + 8) * (1 - seg(f, E.steamL - 6, E.steamL)), -0.02, 720);
  label(g, 'STEAM?', lx, 650, 150, WHITE, seg(f, E.steamL, E.steamL + 8) * (1 - seg(f, E.kept - 6, E.kept)), -0.02, 720);
  kinetic(g, 'STEAM WINS', lx, 655, 150, YELLOW, kept * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.kept, -0.03, 700);
}
// ---------------- E: payoff: a big steamer; the broccoli hugs its orbs: steam it, keep more vitamin C
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1150, 480, '255,230,170', 0.3);
  const yb = 1400, w = 620, h = 330, hug = seg(f, E.keepL, E.keepL + 12);
  burner(g, 540, yb, w, 1, f); potBack(g, 540, yb, w, h, 0.3); basketBack(g, 540, yb - h + 30, w * 0.94);
  const s = 420, by = yb - h + 80;
  broccoliFaced(g, 540, by + Math.sin(f * 0.12) * 4, s, f, { seed: 12, face: { look: [0, -0.4], blink: f % 89 > 84 ? 1 : 0, mood: 1 }, arms: [0.4 + 0.6 * hug, 0.4 + 0.6 * hug] });
  crownOrbs(g, 540, by + Math.sin(f * 0.12) * 4, s, f, { rs: 0.062, face: true, look: [0, -0.6], mood: 0.9 });
  basketFront(g, 540, yb - h + 30, w * 0.94); potFront(g, 540, yb, w, h, 0.3, f, 1, 10); steamPuffs(g, 540, yb - h - 10, w, f, 1, 6);
  for (let i = 0; i < 6; i++) { const q = rng(640 + i); sparkle(g, 150 + q() * 780, 760 + q() * 200, 9 + q() * 8, hug * Math.abs(Math.sin(f * 0.18 + i))); }
  kinetic(g, 'STEAM IT!', 540, 655, 170, YELLOW, seg(f, E.st, E.st + 8) * (1 - seg(f, E.keepL - 6, E.keepL)), f, E.st, -0.04, 700);
  kinetic(g, 'KEEP MORE C', 540, 655, 140, YELLOW, hug * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.keepL, -0.03, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const d = eio(seg(f, E.dive, E.whipAB + 12)); z *= 1 + 1.4 * d; cy = lerp(1010, 1300, d); }
  if (i === 3) { const l = eio(seg(f, E.cut - 4, E.cut + 14)) * (1 - eio(seg(f, E.steamL - 8, E.steamL + 10))), r = eio(seg(f, E.steamL - 8, E.steamL + 10)) * (1 - eio(seg(f, E.kept + 4, E.kept + 24))); cx = 540 - 45 * l + 45 * r; z *= 1 + 0.03 * (l + r); }
  const kicks = [E.gone + 2, E.seepL, E.k89 + 2, E.k65 + 2, E.k35, E.cut + 2, E.kept, E.st, E.keepL].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.dropL + 4, 8), shake(f, E.dropR + 4, 8), shake(f, E.potL + 4, 7), shake(f, E.potR + 4, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a raspberry square wipe; the broccoli and a vitamin C orb high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FF9CCB'); gr.addColorStop(0.55, '#C92C74'); gr.addColorStop(1, '#33041D'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,228,240,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1780, 1200, pop);
  broccoliFaced(g, lerp(360, 410, hi5), my + 20 + Math.sin(f * 0.13) * 8, 360, f, { seed: 14, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.7 + 0.5 * hi5] });
  orb(g, lerp(760, 690, hi5), my - 120 + Math.sin(f * 0.13 + 1) * 8, 96, { face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 } });
  if (hi5 > 0.9) burstFX(g, 560, my - 200, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: zoom-dive into the water, whip, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneInside, sceneUSDA, sceneLab, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'dive' }, { at: E.whipBC, d: 12, type: 'whip' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }];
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
      g.fillStyle = '#5FA8EC'; g.fillRect(0, 0, W, H); /* water blue behind the incoming close-up, no dark border */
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
