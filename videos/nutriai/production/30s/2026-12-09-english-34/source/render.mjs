// CalMeter English 30 s english-34 (batch 34, 2026-12-09): roasted chicken breast, skin on vs skin off, gram for gram and per half breast, "SKIN ON / OR OFF?".
// Requested fresh grapes vs raisins replaced as a repeat of english-08 (see SOURCES.md). USDA SR28 / SR Legacy, per 100 g, roasted:
// NDB 05060 / FDC 171075 "Chicken, broilers or fryers, breast, meat and skin, cooked, roasted": 197 kcal, fat 7.78 g, protein 29.80 g (n 16); 1/2 breast, bone removed = 98 g;
// NDB 05064 / FDC 171477 "... breast, meat only, cooked, roasted": 165 kcal, fat 3.57 g, protein 31.02 g (n 16); 1/2 breast, bone and skin removed = 86 g;
// NDB 05018 / FDC 171055 "... skin only, cooked, roasted": 454 kcal, fat 40.68 g (cross-check). Per half breast: 193 vs 142 kcal (-51), fat 7.62 vs 3.07 g; skin 12 g carries 4.55 g = 60 % of the fat.
// Drawings: 1 fat cube = 1 g fat (partials clipped to scale); protein bars 11.5 px per g with a line every 5 g. Fat drips in the hook are illustrative.
// Shared engine from english-20..33 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- roast chicken breast with a peelable golden skin / fat cube / protein bar parts (original drawings)
const SK1 = '#FFE08A', SK2 = '#F2A23C', SK3 = '#B8611E', MT1 = '#FFF6EE', MT2 = '#F2D3B6', MT_SIDE = '#E2B994', PRO1 = '#B9D4FF', PRO2 = '#5B8FEA', GOLD_D = '#9A6A00';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function breastPath(g, w, h) {
  /* a boneless half breast fillet: plump rounded left end, sloping back to a rounded point at the right */
  g.beginPath(); g.moveTo(-w * 0.5, h * 0.1);
  g.bezierCurveTo(-w * 0.53, -h * 0.38, -w * 0.26, -h * 0.56, w * 0.02, -h * 0.5);
  g.bezierCurveTo(w * 0.25, -h * 0.45, w * 0.42, -h * 0.3, w * 0.55, -h * 0.2);
  g.bezierCurveTo(w * 0.61, -h * 0.15, w * 0.6, -h * 0.04, w * 0.53, 0);
  g.bezierCurveTo(w * 0.4, h * 0.16, w * 0.16, h * 0.38, -w * 0.12, h * 0.43);
  g.bezierCurveTo(-w * 0.36, h * 0.47, -w * 0.5, h * 0.33, -w * 0.5, h * 0.1); g.closePath();
}
const SKIN_EDGE = [[0.6, -0.08], [0.44, 0.04], [0.26, 0.11], [0.08, 0.15], [-0.1, 0.17], [-0.3, 0.17], [-0.54, 0.13]];
function skinPath(g, w, h) {
  /* the roasted skin: a cap hugging the top of the breast to its tip, with a scalloped lower edge */
  g.beginPath(); g.moveTo(-w * 0.54, h * 0.13);
  g.bezierCurveTo(-w * 0.58, -h * 0.44, -w * 0.27, -h * 0.63, w * 0.02, -h * 0.57);
  g.bezierCurveTo(w * 0.27, -h * 0.51, w * 0.45, -h * 0.35, w * 0.58, -h * 0.25);
  g.bezierCurveTo(w * 0.65, -h * 0.19, w * 0.65, -h * 0.11, w * 0.6, -h * 0.08);
  for (let k = 1; k < SKIN_EDGE.length; k++) { const [x0, y0] = SKIN_EDGE[k - 1], [x1, y1] = SKIN_EDGE[k]; g.quadraticCurveTo(((x0 + x1) / 2) * w, ((y0 + y1) / 2 + 0.075) * h, x1 * w, y1 * h); }
  g.closePath();
}
function skinPaint(g, w, h, seed) {
  const lw = Math.max(3, w * 0.012);
  g.save(); g.translate(0, h * 0.05); skinPath(g, w, h); g.fillStyle = '#FFE58C'; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.8; g.stroke(); g.restore(); /* the soft fat layer under the skin */
  skinPath(g, w, h); const gr = g.createRadialGradient(-w * 0.2, -h * 0.4, w * 0.05, 0, -h * 0.1, w * 0.62); gr.addColorStop(0, SK1); gr.addColorStop(0.5, SK2); gr.addColorStop(1, SK3); g.fillStyle = gr; g.fill();
  g.save(); skinPath(g, w, h); g.clip(); const q = rng(seed);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(150,70,20,0.28)'; g.beginPath(); g.ellipse(-w * 0.45 + q() * w * 0.95, -h * 0.5 + q() * h * 0.62, w * (0.03 + q() * 0.05), h * (0.03 + q() * 0.05), q() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 34; i++) { const bx = -w * 0.5 + q() * w * 1.05, by = -h * 0.55 + q() * h * 0.66, br = w * (0.012 + q() * 0.01); g.fillStyle = 'rgba(255,236,170,0.45)'; g.beginPath(); g.arc(bx - br * 0.3, by - br * 0.3, br, 0, 7); g.fill(); g.fillStyle = 'rgba(120,50,10,0.3)'; g.beginPath(); g.arc(bx + br * 0.35, by + br * 0.35, br * 0.6, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(110,45,10,0.5)'; g.beginPath(); g.arc(-w * 0.5 + q() * w * 1.05, -h * 0.55 + q() * h * 0.7, Math.max(1.5, w * 0.004), 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(255,250,225,0.8)'; g.lineCap = 'round'; g.lineWidth = Math.max(3, w * 0.014);
  for (const [x0, y0, x1, y1] of [[-0.36, -0.36, -0.14, -0.46], [-0.06, -0.47, 0.16, -0.42], [-0.42, -0.2, -0.36, -0.3]]) { g.beginPath(); g.moveTo(x0 * w, y0 * h); g.quadraticCurveTo(((x0 + x1) / 2) * w, ((y0 + y1) / 2 - 0.04) * h, x1 * w, y1 * h); g.stroke(); }
  g.restore();
  skinPath(g, w, h); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
}
const SKIN_PIV = (w, h) => [w * 0.5, -h * 0.16];
function skinPt(w, h, p, t, x, y) {
  /* where a skin-local point lands after the peel rotation p and the extra offset t = {dx, dy, rot} */
  const [px, py] = SKIN_PIV(w, h), a = p * 1.9, dx = x - px, dy = y - py; let X = px + dx * Math.cos(a) - dy * Math.sin(a), Y = py - p * h * 0.25 + dx * Math.sin(a) + dy * Math.cos(a);
  if (t) { const cx = 0, cy = -h * 0.2, r = t.rot ?? 0, ux = X - cx, uy = Y - cy; X = cx + (t.dx ?? 0) + ux * Math.cos(r) - uy * Math.sin(r); Y = cy + (t.dy ?? 0) + ux * Math.sin(r) + uy * Math.cos(r); }
  return [X, Y];
}
function breastM(g, x, y, w, f, o = {}) {
  /* a roasted boneless half chicken breast character standing on its base. o.skin: golden skin attached; o.peel 0..1 lifts the skin from its left edge
     (pivot at the right end); o.skinT {dx, dy, rot} moves the (peeled) skin; o.hold: the left hand grips the skin's left edge; o.arms [l, r] 0 (down) .. 1 (up); o.drips 0..1 */
  const h = w * 0.62, lw = Math.max(3, w * 0.012), al = w * 0.024; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, h * 0.55, w * 0.5, h * 0.09, 0.3);
  if (o.glow) softGlow(g, 0, -h * 0.1, w * 0.85, '255,214,110', 0.5 * o.glow);
  const arms = o.arms ?? [0.15, 0.15];
  armAt(g, w * 0.46, h * 0.1, w * 0.64, lerp(h * 0.42, -h * 0.75, arms[1]), al);
  g.save(); g.translate(0, h * 0.07); breastPath(g, w, h); g.fillStyle = MT_SIDE; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke(); g.restore();
  breastPath(g, w, h); const gr = g.createLinearGradient(0, -h * 0.5, 0, h * 0.42); gr.addColorStop(0, MT1); gr.addColorStop(1, MT2); g.fillStyle = gr; g.fill();
  g.save(); breastPath(g, w, h); g.clip(); g.strokeStyle = 'rgba(190,140,90,0.38)'; g.lineWidth = Math.max(2, w * 0.007); g.lineCap = 'round';
  { const q = rng(77); for (let i = 0; i < 26; i++) { const fx = -w * 0.46 + q() * w * 0.98, fy = -h * 0.42 + q() * h * 0.8, L = w * (0.06 + q() * 0.08); g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx + L * 0.5, fy - L * 0.12, fx + L, fy + L * 0.1); g.stroke(); } }
  g.fillStyle = 'rgba(214,150,100,0.35)'; g.beginPath(); g.ellipse(-w * 0.05, h * 0.32, w * 0.42, h * 0.14, -0.08, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-w * 0.22, -h * 0.3, w * 0.1, h * 0.05, -0.25, 0, 7); g.fill(); g.restore();
  breastPath(g, w, h); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  const p = o.peel ?? 0, t = o.skinT;
  const face = () => faceOn(g, -w * 0.05, -h * 0.08, w * 0.042, o);
  if (o.skin) {
    g.save(); if (t) { g.translate(t.dx ?? 0, t.dy ?? 0); g.translate(0, -h * 0.2); g.rotate(t.rot ?? 0); if (t.sc) g.scale(t.sc, t.sc); g.translate(0, h * 0.2); }
    const [px, py] = SKIN_PIV(w, h); g.translate(px, py - p * h * 0.25); g.rotate(p * 1.9); g.translate(-px, -py); skinPaint(g, w, h, 34); g.restore();
    if ((o.drips ?? 0) > 0) [[-0.32, 0.22], [-0.14, 0.24], [0.04, 0.23]].forEach(([u, v], i) => { const [dx, dy] = skinPt(w, h, p, t, u * w, v * h); oilDrop(g, dx, dy + w * 0.03 + (o.dripFall ?? 0) * (1 + i * 0.3), w * 0.028, o.drips); });
  }
  face(); /* the face always sits on top: on the skin while it is attached, on the meat once it lifts away */
  if (o.hold > 0 && o.skin) { const [hx, hy] = skinPt(w, h, p, t, -w * 0.5, h * 0.08), ex = lerp(-w * 0.64, hx, o.hold), ey = lerp(lerp(h * 0.42, -h * 0.75, arms[0]), hy, o.hold), ax = -w * 0.47, ay = h * 0.12;
    g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = al; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(Math.min(ax, ex) - w * 0.13, (ay + ey) / 2 + h * 0.05, ex, ey); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(ex, ey, al * 1.25, 0, 7); g.fill(); g.lineWidth = al * 0.45; g.stroke(); }
  else armAt(g, -w * 0.44, h * 0.12, -w * 0.64, lerp(h * 0.42, -h * 0.75, arms[0]), al);
  g.restore();
}
function skinM(g, x, y, w, f, o = {}) {
  /* the peeled skin on its own as a little character (centred on its middle) */
  const h = w * 0.62; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, h * 0.4, w * 0.48, h * 0.07, 0.28);
  if (o.glow) softGlow(g, 0, 0, w * 0.8, '255,214,110', 0.55 * o.glow);
  g.translate(0, h * 0.17); const al = w * 0.03, arms = o.arms ?? [0.3, 0.3];
  armAt(g, w * 0.5, -h * 0.05, w * 0.68, lerp(h * 0.25, -h * 0.85, arms[1]), al);
  skinPaint(g, w, h, 35);
  if (o.face !== false) faceOn(g, -w * 0.02, -h * 0.25, w * 0.05, o);
  armAt(g, -w * 0.5, -h * 0.02, -w * 0.68, lerp(h * 0.25, -h * 0.85, arms[0]), al);
  g.restore();
}
function pickFlag(g, x, y, s, rot = 0.12) {
  /* a cocktail-pick flag with a little hen's head (red comb, beak, eye): marks the food as chicken */
  g.save(); g.translate(x, y); g.rotate(rot); g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.09; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * 1.5); g.stroke(); g.strokeStyle = '#E9C99A'; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(0, -s * 0.05); g.lineTo(0, -s * 1.45); g.stroke();
  g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.06; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -s * 1.5); g.lineTo(s * 1.25, -s * 1.5); g.lineTo(s * 1.05, -s * 1.15); g.lineTo(s * 1.25, -s * 0.8); g.lineTo(0, -s * 0.8); g.closePath(); g.fill(); g.stroke();
  const cx = s * 0.55, cy = -s * 1.12; g.fillStyle = '#E8322F'; g.beginPath(); g.arc(cx - s * 0.12, cy - s * 0.2, s * 0.09, 0, 7); g.arc(cx, cy - s * 0.24, s * 0.1, 0, 7); g.arc(cx + s * 0.12, cy - s * 0.2, s * 0.09, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, s * 0.2, 0, 7); g.fill(); g.lineWidth = s * 0.04; g.stroke(); g.fillStyle = '#FFB020'; g.beginPath(); g.moveTo(cx + s * 0.18, cy - s * 0.04); g.lineTo(cx + s * 0.36, cy + s * 0.02); g.lineTo(cx + s * 0.18, cy + s * 0.08); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = OUTLINE; g.beginPath(); g.arc(cx + s * 0.05, cy - s * 0.04, s * 0.035, 0, 7); g.fill(); g.fillStyle = '#E8322F'; g.beginPath(); g.ellipse(cx + s * 0.1, cy + s * 0.17, s * 0.05, s * 0.08, 0, 0, 7); g.fill(); g.restore();
}
function garnish(g, x, y, s, seed) {
  /* a rosemary sprig and a lemon wedge on the plate */
  g.save(); g.translate(x, y); g.strokeStyle = '#3E6B2E'; g.lineWidth = s * 0.05; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s, s * 0.1); g.quadraticCurveTo(-s * 0.2, -s * 0.1, s * 0.5, s * 0.02); g.stroke();
  const q = rng(seed); for (let i = 0; i < 12; i++) { const u = i / 11, px = lerp(-s, s * 0.45, u), py = s * 0.1 - Math.sin(u * 3) * s * 0.06; for (const sd of [-1, 1]) { g.fillStyle = q() < 0.5 ? '#5E9C3C' : '#4C8A33'; g.beginPath(); g.ellipse(px + s * 0.04, py + sd * s * 0.11, s * 0.04, s * 0.13, sd * 0.6 + 0.3, 0, 7); g.fill(); } }
  g.translate(s * 0.95, s * 0.02); g.fillStyle = '#FFE14D'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.05; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-s * 0.32, 0); g.quadraticCurveTo(0, s * 0.42, s * 0.32, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FFF6C2'; g.beginPath(); g.moveTo(-s * 0.24, s * 0.02); g.quadraticCurveTo(0, s * 0.3, s * 0.24, s * 0.02); g.closePath(); g.fill(); g.strokeStyle = 'rgba(230,180,30,0.8)'; g.lineWidth = s * 0.025; for (const a of [-0.9, 0, 0.9]) { g.beginPath(); g.moveTo(0, s * 0.03); g.lineTo(Math.sin(a) * s * 0.2, s * 0.03 + Math.cos(a) * s * 0.2); g.stroke(); } g.restore();
}
function plate(g, cx, cy, rx) { const ry = rx * 0.22; softShadow(g, cx, cy + ry * 0.5, rx * 1.02, ry * 0.8, 0.3); g.fillStyle = '#DCE3EA'; g.beginPath(); g.ellipse(cx, cy + 8, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(120,140,170,0.45)'; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, rx * 0.74, ry * 0.66, 0, 0, 7); g.stroke(); }
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
function fatBox(g, x, yb, s, hgt, a = 1) {
  /* one fat cube (1 g where stated), partial cubes shortened from the top */
  if (a <= 0 || hgt <= 0) return; const d = s * 0.28, yt = yb - hgt; g.save(); g.globalAlpha *= a; g.lineJoin = 'round';
  poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2, yt]]); g.fillStyle = '#FFF9DE'; g.fill();
  poly(g, [[x + s / 2, yt], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]]); g.fillStyle = '#E2C470'; g.fill();
  g.fillStyle = '#FFEDA6'; g.fillRect(x - s / 2, yt, s, hgt); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(x - s / 2 + s * 0.12, yt + Math.min(hgt * 0.15, s * 0.12), s * 0.3, Math.min(s * 0.1, hgt * 0.3));
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.strokeRect(x - s / 2, yt, s, hgt); poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]], false); g.stroke(); g.beginPath(); g.moveTo(x + s / 2, yt); g.lineTo(x + s / 2 + d, yt - d); g.stroke(); g.restore();
}
function fatStack2(g, cx, yb, s, n, prog, from) {
  /* fat cubes stacked two per row (1 cube = 1 g fat; the last cube clipped to its fraction); prog(i) = flight 0..1 of cube i from `from` */
  for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const t = prog(i); if (t <= 0) continue; const hgt = s * Math.min(1, n - i), tx = cx + (i % 2 ? 0.56 : -0.56) * s - s * 0.1, tyb = yb - Math.floor(i / 2) * s, [x, y] = flight(from, { x: tx, y: tyb }, eio(t), 130); fatBox(g, x, y, s, hgt, 1); }
}
const fatTop = (yb, s, n) => yb - s * Math.ceil(n / 2) - s * 0.28;
function proBar(g, cx, yb, bw, hgt, ppg) {
  /* a protein bar (column) with a brick line every 5 g; ppg = pixels per gram */
  if (hgt <= 1) return; const yt = yb - hgt; g.save(); g.lineJoin = 'round';
  const gr = g.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0); gr.addColorStop(0, PRO2); gr.addColorStop(0.35, PRO1); gr.addColorStop(1, PRO2); g.fillStyle = gr; g.beginPath(); g.roundRect(cx - bw / 2, yt, bw, hgt, 16); g.fill();
  g.save(); g.beginPath(); g.roundRect(cx - bw / 2, yt, bw, hgt, 16); g.clip(); g.strokeStyle = 'rgba(30,50,110,0.45)'; g.lineWidth = 4; for (let k = 5; k * ppg < hgt; k += 5) { const yy = yb - k * ppg; g.beginPath(); g.moveTo(cx - bw / 2, yy); g.lineTo(cx + bw / 2, yy); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(cx - bw * 0.32, yt + 10, bw * 0.12, hgt - 20); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.roundRect(cx - bw / 2, yt, bw, hgt, 16); g.stroke(); g.restore();
}
// ---------------- frame-0 candidates (same roast-house stage): A = one big roast breast lifting the corner of its golden skin, fat drips under it, "SKIN ON / OR OFF?";
// B = a skin-on and a skinless breast side by side under fat-cube stacks to scale per 100 g (7.8 vs 3.6 g, 1 cube = 1 g), "WHICH / BREAST?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#C2413F'); bg.addColorStop(0.55, '#6E1424'); bg.addColorStop(1, '#2A0610'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,225,200,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 7; i++) { const q = rng(940 + i); const x0 = 130 + q() * 820, y0 = ((q() * 1200 - ph * (1.2 + q())) % 900 + 900) % 900 + 620; g.strokeStyle = 'rgba(255,240,230,0.16)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 30, y0 - 40, x0 - 30, y0 - 80, x0 + Math.sin(ph * 0.05 + i) * 6, y0 - 120); g.stroke(); }
  g.fillStyle = '#3A0A16'; g.beginPath(); g.ellipse(540, 1700, 820, 190, 0, 0, 7); g.fill();
}
const HX = 540, HY = 1325, HW = 720;
function hookState(f, still) {
  /* skin choreography of the hook, anchored so frame 0 equals the thumbnail */
  if (still) return { peel: 0.25, hold: 1, drips: 1, fall: 0, lift: 0, wob: 0 };
  const settle = eio(seg(f, E.settle, E.letgo)), up = eo(seg(f, E.lift, E.lift + 12)), down = bounce(seg(f, E.back, E.back + 10));
  return { peel: 0.25 * (1 - settle), hold: 1 - seg(f, E.letgo, E.letgo + 8), drips: 1 - seg(f, 16, 24), fall: 150 * eio(seg(f, 4, 24)), lift: 165 * up * (1 - down), wob: up * (1 - down) };
}
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); plate(g, HX, 1585, 430); softGlow(g, HX, 1150, 420, '255,200,110', 0.4);
  const s = hookState(f, still), bob = still ? 0 : (Math.sin(f * 0.12 + 0.6) - Math.sin(0.6)) * 6, br = still ? 0 : Math.sin(f * 0.2) * 0.012;
  const surprise = still ? 0 : seg(f, E.lift, E.lift + 8) * (1 - seg(f, E.back + 4, E.back + 12));
  const look = surprise > 0.2 ? [0.1, -1] : still || f < E.settle ? [-0.75, -0.7] : [0.15 * Math.sin(f * 0.07), -0.2];
  const skinT = s.lift > 0 ? { dx: 0, dy: -s.lift, rot: Math.sin(f * 0.3) * 0.08 * s.wob } : null;
  garnish(g, 235, 1590, 130, 41);
  breastM(g, HX, HY - bob, HW, ph, { skin: true, peel: s.peel, skinT, hold: s.hold, drips: s.drips, dripFall: s.fall, arms: [0.2, 0.15 + 0.75 * surprise], look, mood: 0.6 - 0.6 * surprise, blink: !still && f % 89 > 84 ? 1 : 0, sx: 1 + br, sy: 1 - br });
  pickFlag(g, HX + 0.38 * HW, HY - bob - 0.2 * HW * 0.62, 105, 0.16);
  for (let i = 0; i < 5; i++) { const q = rng(340 + i); sparkle(g, HX - 300 + q() * 600, 980 + q() * 160, 9 + q() * 8, 0.55 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
const BX = [290, 790];
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); plate(g, 540, 1500, 470); softGlow(g, BX[0], 1080, 330, '255,200,110', 0.35);
  [[7.78, true], [3.57, false]].forEach(([n, sk], i) => {
    breastM(g, BX[i], 1335, 400, ph, { skin: sk, look: i ? [-0.4, -0.8] : [0.3, -0.9], mood: i ? 0.4 : 0.6 }); pickFlag(g, BX[i] + 150, 1335 - 50, 66, 0.16);
    fatStack2(g, BX[i], 1190, 60, n, () => 1, { x: BX[i], y: 1190 });
  });
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['SKIN ON', 'OR OFF?'] : ['WHICH', 'BREAST?'];
  label(g, l1, 540, big ? 616 : 600, big ? 168 : 136, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 800 : 770, big ? 222 : 184, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else heroB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 8, f0 + 10); return [lerp(-900, 0, bounce(t)), squash(t)]; };

// ---------------- B: gram for gram (100 g each, roasted): fat 7.78 g with skin vs 3.57 g without (2.2x); 1 cube = 1 g fat
function sceneGram(g, f, jit, cam) {
  bgScene(g, '#FFF4E2', '#F2A65A', f, 171, 540, 1000, cam); counter(g, 1418, '#FBE6CC');
  const P = [{ x: 300, f0: E.dropL, sk: true, n: 7.78, c0: E.cubesL, gap: 4, chip: '7.8 g', ch: E.chipL }, { x: 780, f0: E.dropR, sk: false, n: 3.57, c0: E.cubesR, gap: 5, chip: '3.6 g', ch: E.chipR }];
  const two = seg(f, E.x2, E.x2 + 8);
  P.forEach((p, i) => {
    const land = seg(f, p.f0 - 8, p.f0 + 10), grams = f < p.f0 + 4 ? 0 : 100 * eo(seg(f, p.f0 + 4, p.f0 + 14));
    drawScale(g, p.x, 1270, 330, grams, jit, i === 0 ? 0.6 * two : 0);
    if (f < p.f0 - 8) return; const [dy, [sx, sy]] = landY(f, p.f0), br = Math.sin(f * 0.2 + i * 1.6) * 0.012;
    breastM(g, p.x, 1156 + dy, 340, f, { skin: p.sk, look: f < p.c0 ? [i ? -0.3 : 0.3, 0.1] : [0, -1], mood: i ? 0.5 : 0.5 - 0.4 * two, sx: sx + br, sy: sy - br, blink: f % (83 + i * 14) > 78 + i * 14 ? 1 : 0, arms: i ? [0.2, 0.2] : [0.2 + 0.6 * two, 0.2 + 0.6 * two] });
    fatStack2(g, p.x, 1022, 60, p.n, (k) => seg(f, p.c0 + k * p.gap, p.c0 + k * p.gap + 12), { x: p.x, y: 1140 });
    chip(g, p.x - 10, fatTop(1022, 60, p.n) - 56, p.chip, GOLD_D, seg(f, p.ch, p.ch + 6));
  });
  label(g, '100 g EACH', 540, 625, 112, WHITE, seg(f, E.each, E.each + 8) * (1 - seg(f, E.cubesL - 6, E.cubesL)), -0.02, 760);
  label(g, 'FAT', 540, 625, 150, '#FFE8A0', seg(f, E.cubesL, E.cubesL + 8) * (1 - seg(f, E.x2 - 6, E.x2)), -0.02, 700);
  kinetic(g, 'OVER 2× FAT', 540, 630, 144, YELLOW, two, f, E.x2, -0.03, 680);
}

// ---------------- C: one half breast (USDA: 98 g with skin, 86 g after the skin is removed): 193 kcal -> peel -> 142 kcal
function scenePortion(g, f, jit, cam) {
  bgScene(g, '#EFFBF1', '#5FB88A', f, 181, 540, 1000, cam); counter(g, 1428, '#DFF3E5');
  const BW = 480, Y0 = 1210 - 0.56 * BW * 0.62, land = seg(f, E.half - 8, E.half + 10), [dy, [sx, sy]] = landY(f, E.half);
  const pl = eio(seg(f, E.peel, E.peel + 10)), fly = seg(f, E.peel + 10, E.peel + 28), gone = fly > 0;
  const grams = f < E.half + 4 ? 0 : f < E.g86 ? 98 * eo(seg(f, E.half + 4, E.half + 14)) : lerp(98, 86, eo(seg(f, E.g86, E.g86 + 10)));
  drawScale(g, 540, 1210, 500, grams, jit, seg(f, E.g86, E.g86 + 6) * (1 - seg(f, E.g86 + 20, E.g86 + 30)));
  if (f >= E.half - 8) {
    const fl = eio(fly), skinT = gone ? { dx: lerp(0, -335, fl), dy: lerp(0, 395, fl) - Math.sin(Math.PI * fly) * 260, rot: lerp(0, -0.5, fl), sc: lerp(1, 0.55, fl) } : null;
    const br = Math.sin(f * 0.2) * 0.012, tug = Math.sin(Math.PI * seg(f, E.peel, E.peel + 14)) * 0.05;
    breastM(g, 540 + (gone ? 0 : 0), Y0 + dy, BW, f, { skin: true, peel: gone ? 0.22 : 0.22 * pl, skinT, hold: f < E.peel + 12 ? seg(f, E.peel - 6, E.peel) : 1 - seg(f, E.peel + 12, E.peel + 20), arms: [0.2, 0.2 + 0.6 * seg(f, E.skinOff, E.skinOff + 8) * (1 - seg(f, E.kcalB + 20, E.kcalB + 30))], rot: -tug,
      look: f < E.peel - 6 ? [0.2 * Math.sin(f * 0.08), -0.7] : f < E.peel + 28 ? [-0.9, -0.4] : [0, -1], mood: f < E.peel ? 0.6 : 0.9, sx: sx + br, sy: sy - br, blink: f % 91 > 86 ? 1 : 0 });
  }
  const kA = seg(f, E.kcalA - 2, E.kcalA + 8) * (1 - seg(f, E.peel - 2, E.peel + 4)), kB = seg(f, E.kcalB - 2, E.kcalB + 8);
  flame(g, 540, 780 + Math.sin(f * 0.12) * 6, 0.85 * back(kA), Math.round(lerp(0, 193, eo(seg(f, E.kcalA - 2, E.kcalA + 14)))), kA);
  flame(g, 540, 780 + Math.sin(f * 0.12) * 6, 0.85 * back(kB), Math.round(lerp(193, 142, eo(seg(f, E.kcalB - 2, E.kcalB + 8)))), kB);
  label(g, '½ BREAST', 540, 625, 140, WHITE, seg(f, E.half + 2, E.half + 10) * (1 - seg(f, E.withSkin - 6, E.withSkin)), -0.02, 700);
  label(g, 'WITH SKIN', 540, 625, 136, '#FFE8A0', seg(f, E.withSkin, E.withSkin + 8) * (1 - seg(f, E.skinOff - 6, E.skinOff)), -0.02, 720);
  label(g, 'SKIN OFF', 540, 625, 150, WHITE, seg(f, E.skinOff, E.skinOff + 8), -0.02, 720);
}

// ---------------- D: the skin is 12 g of the 98 g (98 - 86) but carries 4.6 of the 7.6 g of fat (60 %); the meat keeps 3.1 g; 1 cube = 1 g fat
function sceneSkin(g, f, jit, cam) {
  bgScene(g, '#F3EEFF', '#8E7CE0', f, 191, 540, 1000, cam); counter(g, 1418, '#E6E0FA');
  const pop = back(seg(f, E.skinIn - 4, E.skinIn + 10)), g12 = seg(f, E.g12, E.g12 + 10), half = seg(f, E.halfFat, E.halfFat + 8);
  drawScale(g, 300, 1270, 330, 86, jit, 0);
  drawScale(g, 780, 1270, 330, 12 * eo(g12), jit, g12 * (1 - seg(f, E.g12 + 24, E.g12 + 34)), f < E.g12); /* blank until 'twelve grams' */
  const brM = Math.sin(f * 0.2) * 0.012, brS = Math.sin(f * 0.22 + 1.4) * 0.02, hopS = Math.sin(Math.PI * seg(f, E.halfFat, E.halfFat + 14)) * 30;
  breastM(g, 300, 1156, 340, f, { skin: false, look: f < E.cubesM ? [0.6, -0.2] : [0, -1], mood: 0.6, sx: 1 + brM, sy: 1 - brM, blink: f % 87 > 82 ? 1 : 0 });
  g.save(); g.translate(780, 1270); g.scale(pop, pop); g.translate(-780, -1270);
  skinM(g, 780, 1181 - hopS - Math.sin(f * 0.13) * 6, 320, f, { look: f < E.cubesS ? [-0.6, -0.1] : [0, -1], mood: 0.8, sx: 1 + brS, sy: 1 - brS, arms: [0.3 + 0.6 * half, 0.3 + 0.6 * half], blink: f % 79 > 74 ? 1 : 0, glow: 0.4 * half });
  g.restore();
  fatStack2(g, 300, 1022, 66, 3.07, (k) => seg(f, E.cubesM + k * 5, E.cubesM + k * 5 + 12), { x: 300, y: 1140 });
  fatStack2(g, 780, 1070, 66, 4.55, (k) => seg(f, E.cubesS + k * 4, E.cubesS + k * 4 + 12), { x: 780, y: 1170 });
  chip(g, 290, fatTop(1022, 66, 3.07) - 56, '3.1 g', GOLD_D, seg(f, E.chipsF, E.chipsF + 6));
  chip(g, 770, fatTop(1070, 66, 4.55) - 56, '4.6 g', GOLD_D, seg(f, E.chipsF + 3, E.chipsF + 9));
  label(g, 'THE SKIN', 540, 625, 150, WHITE, seg(f, E.theSkin, E.theSkin + 8) * (1 - seg(f, E.g12 - 6, E.g12)), -0.02, 720);
  kinetic(g, 'JUST 12 g', 540, 630, 150, '#FFE8A0', g12 * (1 - seg(f, E.halfFat - 6, E.halfFat)), f, E.g12, -0.03, 720);
  kinetic(g, 'OVER ½ THE FAT', 540, 630, 136, YELLOW, half, f, E.halfFat, -0.03, 680);
}

// ---------------- E: protein per 100 g (roasted): 29.8 g with skin vs 31.0 g without: almost the same
function sceneProtein(g, f, jit, cam) {
  bgScene(g, '#FFF0F4', '#EE89A9', f, 201, 540, 1000, cam); counter(g, 1440, '#FBE1EA');
  const PPG = 11.5, rise = (d) => eio(seg(f, E.bars + d, E.bars + d + 18)), same = seg(f, E.same, E.same + 8);
  [[300, true, 29.8, '30 g'], [780, false, 31.0, '31 g']].forEach(([x, sk, v, s], i) => {
    const br = Math.sin(f * 0.2 + i * 1.5) * 0.012, nod = Math.sin(Math.PI * seg(f, E.same, E.same + 14)) * 0.08 * (i ? -1 : 1);
    proBar(g, x, 1225, 130, v * PPG * rise(i * 3), PPG);
    breastM(g, x, 1335, 300, f, { skin: sk, look: [i ? -0.5 : 0.5, -0.6 - 0.3 * same], mood: 0.5 + 0.4 * same, sx: 1 + br, sy: 1 - br, rot: nod, arms: [0.2 + 0.5 * same, 0.2 + 0.5 * same], blink: f % (85 + i * 10) > 80 + i * 10 ? 1 : 0 });
    chip(g, x, 1225 - v * PPG - 60, s, '#2A5CC0', seg(f, E.bars + 18 + i * 3, E.bars + 24 + i * 3));
  });
  label(g, 'PROTEIN / 100 g', 540, 625, 112, WHITE, seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.same - 6, E.same)), -0.02, 680);
  kinetic(g, '≈ SAME', 540, 638, 146, YELLOW, same, f, E.same, -0.03, 680);
}

// ---------------- F: payoff: keep it for flavour, or peel it: 193 vs 142 kcal per half breast, save about 50 (51)
function scenePay(g, f, jit, cam) {
  bgScene(g, '#EAF6FF', '#5AA9E6', f, 211, 540, 1050, cam); plate(g, 540, 1500, 470); garnish(g, 540, 1560, 80, 43);
  const pa = back(seg(f, E.pay - 4, E.pay + 10)), flav = seg(f, E.flav, E.flav + 8), pl = eio(seg(f, E.peelP, E.peelP + 8)), fly = seg(f, E.peelP + 8, E.peelP + 24), sv = seg(f, E.save, E.save + 8);
  g.save(); g.translate(540, 1500); g.scale(pa, pa); g.translate(-540, -1500);
  const wig = Math.sin(f * 0.5) * 0.05 * flav * (1 - seg(f, E.peelP - 4, E.peelP + 4)), brL = Math.sin(f * 0.2) * 0.012, brR = Math.sin(f * 0.2 + 1.7) * 0.012;
  breastM(g, 300, 1335, 340, f, { skin: true, glow: 0.5 * flav, rot: wig, look: f < E.flav ? [0.4, -0.5] : [0.2, -0.9], mood: 0.6 + 0.4 * flav, arms: [0.2 + 0.6 * flav, 0.2 + 0.6 * flav], sx: 1 + brL, sy: 1 - brL, blink: f % 93 > 88 ? 1 : 0 });
  const fl = eio(fly), skinT = fly > 0 ? { dx: lerp(0, 330, fl), dy: lerp(0, -520, fl), rot: lerp(0, 1.6, fl), sc: lerp(1, 0.4, fl) } : null;
  if (fly < 1) breastM(g, 780, 1335, 340, f, { skin: true, peel: 0.3 * pl, skinT, hold: f < E.peelP + 10 ? seg(f, E.peelP - 6, E.peelP) : 1 - seg(f, E.peelP + 10, E.peelP + 18), look: f < E.peelP ? [-0.4, -0.5] : [-0.6, -0.8], mood: 0.7, sx: 1 + brR, sy: 1 - brR });
  else breastM(g, 780, 1335, 340, f, { skin: false, look: [-0.3, -0.9], mood: 0.6 + 0.4 * sv, arms: [0.2, 0.2 + 0.7 * sv], sx: 1 + brR, sy: 1 - brR, blink: f % 97 > 92 ? 1 : 0 });
  g.restore();
  for (let i = 0; i < 6; i++) { const q = rng(660 + i); sparkle(g, 300 - 170 + q() * 340, 1160 + q() * 200, 9 + q() * 8, flav * Math.abs(Math.sin(f * 0.18 + i))); }
  const kb = seg(f, E.kcal - 4, E.kcal + 8) * (1 - seg(f, E.cta - 4, E.cta + 2));
  [[300, 193], [780, 142]].forEach(([cx, v], ci) => { const n = Math.round(lerp(0, v, eo(seg(f, E.kcal - 4 + ci * 3, E.kcal + 12 + ci * 3)))); flame(g, cx, 880 + Math.sin(f * 0.12 + ci) * 6, 0.78 * back(kb), n, kb); });
  label(g, 'FOR FLAVOUR', 540, 625, 140, '#FFE8A0', flav * (1 - seg(f, E.peelP - 6, E.peelP)), -0.02, 720);
  label(g, 'OR PEEL IT', 540, 625, 140, WHITE, seg(f, E.peelP, E.peelP + 8) * (1 - seg(f, E.save - 6, E.save)), -0.02, 720);
  kinetic(g, 'SAVE ≈ 50 kcal', 540, 630, 140, YELLOW, sv * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.save, -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, E.whipEF + 12], [E.whipEF, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.lift + 4, E.x2, E.kcalA + 14, E.peel + 12, E.g12, E.halfFat, E.same, E.save].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.dropL + 4, 8), shake(f, E.dropR + 4, 8), shake(f, E.half + 4, 9)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a roast-house square wipe; the skin-on and skinless breasts high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#C2413F'); gr.addColorStop(0.6, '#6E1424'); gr.addColorStop(1, '#2A0610'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,225,200,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1760, 1130, pop);
  breastM(g, lerp(310, 380, hi5), my + Math.sin(f * 0.13) * 8, 300, f, { skin: true, arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  breastM(g, lerp(770, 700, hi5), my + Math.sin(f * 0.13 + 1) * 8, 300, f, { skin: false, arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 540, my - 150, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, vertical whip, whip, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneGram, scenePortion, sceneSkin, sceneProtein, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'whipV' }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }, { at: E.whipEF, d: 12, type: 'whip' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, 92, 100)); }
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
    for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
    g.globalAlpha = 1; speedLines(g, v, 900 + ti, V);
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
