// CalMeter English 30 s english-33 (batch 33, 2026-12-06): canned pink salmon vs light tuna in water, omega-3s per the same 3 oz serving, "WHICH CAN?".
// Requested plain-vs-strained yogurt topic replaced as a repeat (see SOURCES.md). USDA SR28 / SR Legacy, per 100 g, 3 oz = 85 g:
// NDB 15260 / FDC 175175 "Fish, salmon, pink, canned, drained solids": EPA 0.334, DHA 0.743 g (n 17), fat 5.02 g, 138 kcal -> per 85 g EPA+DHA 915 mg, fat 4.27 g, 117 kcal;
// NDB 15121 / FDC 173709 "Fish, tuna, light, canned in water, drained solids": EPA 0.028, DHA 0.196 g (n 12), fat 0.96 g, 86 kcal -> per 85 g EPA+DHA 190 mg, fat 0.82 g, 73 kcal.
// Ratio 4.8x ("nearly 5x"); +44 kcal. MedlinePlus "Omega-3 fats - Good for your heart" (reviewed 4/30/2026): omega-3s are a type of polyunsaturated fat,
// needed to build brain cells; the body does not make them, so they come from the diet; oily fish such as salmon are the best sources.
// Drawings: 1 golden drop = 100 mg EPA+DHA, 1 fat cube = 1 g fat (partials clipped to scale).
// Shared engine from english-20..32 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- canned fish / omega-3 drop / fat cube / brain parts (original drawings)
const SAL = '#FF9F80', SAL_D = '#D9603F', SAL_L = '#FFD0BC', TUN = '#EAD7BE', TUN_D = '#B8946C', LAB_S = '#FF6B5E', LAB_S2 = '#FFB4A0', LAB_T = '#2F86E0', LAB_T2 = '#A6D1FF', GOLD_D = '#B8740A';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function metal(g, x0, x1) { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#7D8A99'); gr.addColorStop(0.3, '#F2F5F8'); gr.addColorStop(0.55, '#B9C3CE'); gr.addColorStop(1, '#66727F'); return gr; }
function flakes(g, cx, cy, rx, ry, kind, seed) {
  /* flaked canned fish seen in the open top of the can */
  g.save(); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.clip();
  g.fillStyle = kind === 'salmon' ? '#EE7F60' : '#CDB18C'; g.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry);
  const q = rng(seed); for (let i = 0; i < 18; i++) { const x = cx + (q() - 0.5) * rx * 1.9, y = cy + (q() - 0.5) * ry * 1.7; g.fillStyle = kind === 'salmon' ? (q() < 0.55 ? SAL : SAL_L) : (q() < 0.55 ? TUN : '#F7ECDC'); g.strokeStyle = kind === 'salmon' ? 'rgba(140,40,20,0.5)' : 'rgba(110,80,40,0.45)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, rx * (0.14 + q() * 0.12), ry * (0.28 + q() * 0.22), q() * 3, 0, 7); g.fill(); g.stroke(); }
  g.restore();
}
function canM(g, x, base, w, kind, f, o = {}) {
  /* an open food can character standing on its base: steel body, wrap-around label (coral = pink salmon, blue = light tuna) with the fish name and a face; o.arms [l, r] 0 (down) .. 1 (up) */
  const h = w * 0.8, rx = w / 2, ry = w * 0.15, top = -h;
  g.save(); g.translate(x, base); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, 6, rx * 1.15, ry * 0.75, 0.3);
  if (o.glow) softGlow(g, 0, -h * 0.55, w * 1.15, '255,214,110', 0.55 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd * rx * 0.96, -h * 0.42, sd * (rx + w * 0.22), lerp(-h * 0.1, -h * 1.0, o.arms[i]), w * 0.04));
  // body (steel), bottom front arc
  g.fillStyle = metal(g, -rx, rx); g.beginPath(); g.moveTo(-rx, top); g.lineTo(-rx, 0); g.ellipse(0, 0, rx, ry, 0, Math.PI, 0, true); g.lineTo(rx, top); g.closePath(); g.fill();
  // label band between two front arcs
  const l0 = top + h * 0.17, l1 = -h * 0.13, band = () => { g.beginPath(); g.moveTo(-rx, l0); g.ellipse(0, l0, rx, ry, 0, Math.PI, 0, true); g.lineTo(rx, l1); g.ellipse(0, l1, rx, ry, 0, 0, Math.PI, false); g.closePath(); };
  const c1 = kind === 'salmon' ? LAB_S : LAB_T, c2 = kind === 'salmon' ? LAB_S2 : LAB_T2;
  band(); const lg = g.createLinearGradient(-rx, 0, rx, 0); lg.addColorStop(0, mix(c1, '#000000', 0.25)); lg.addColorStop(0.32, c2); lg.addColorStop(0.55, c1); lg.addColorStop(1, mix(c1, '#000000', 0.35)); g.fillStyle = lg; g.fill();
  g.save(); band(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(-rx * 0.62, l0 - ry, rx * 0.16, h); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = w * 0.018; g.beginPath(); g.ellipse(0, l0 + w * 0.035, rx, ry, 0, 0.15, Math.PI - 0.15); g.stroke(); g.beginPath(); g.ellipse(0, l1 - w * 0.035, rx, ry, 0, 0.15, Math.PI - 0.15); g.stroke(); g.restore();
  band(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, w * 0.014); g.stroke();
  // steel ridges + highlight above and below the label
  g.strokeStyle = 'rgba(40,50,60,0.45)'; g.lineWidth = Math.max(2, w * 0.01); for (const yy of [top + h * 0.07, -h * 0.05]) { g.beginPath(); g.ellipse(0, yy, rx, ry, 0, 0.05, Math.PI - 0.05); g.stroke(); }
  // body outline
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, w * 0.022); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-rx, top); g.lineTo(-rx, 0); g.ellipse(0, 0, rx, ry, 0, Math.PI, 0, true); g.lineTo(rx, top); g.stroke();
  // open top: steel rim with the flaked fish inside
  g.fillStyle = metal(g, -rx, rx); g.beginPath(); g.ellipse(0, top, rx, ry, 0, 0, 7); g.fill(); g.stroke();
  if (o.open === false) { g.strokeStyle = 'rgba(50,60,70,0.5)'; g.lineWidth = 3; for (const k of [0.82, 0.6, 0.38]) { g.beginPath(); g.ellipse(0, top, rx * k, ry * k, 0, 0, 7); g.stroke(); } }
  else { flakes(g, 0, top + 2, rx * 0.88, ry * 0.76, kind, kind === 'salmon' ? 15260 : 15121); g.strokeStyle = 'rgba(30,20,30,0.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, top + 2, rx * 0.88, ry * 0.76, 0, 0, 7); g.stroke(); }
  // name and face on the label
  const mid = (l0 + l1) / 2 + ry; const px = Math.round(w * (kind === 'salmon' ? 0.15 : 0.17));
  if (o.name !== false) { g.save(); g.lineJoin = 'round'; g.font = `900 ${px}px NDisplay`; g.textAlign = 'center'; g.strokeStyle = OUTLINE; g.lineWidth = px * 0.2; g.strokeText(kind === 'salmon' ? 'SALMON' : 'TUNA', 0, mid + h * 0.27); g.restore(); text(g, kind === 'salmon' ? 'SALMON' : 'TUNA', 0, mid + h * 0.27, `900 ${px}px NDisplay`, '#FFFFFF', 'center', 0, 'deco'); }
  if (o.face !== false) faceOn(g, 0, mid - h * 0.15, w * 0.064, o);
  g.restore();
}
function drop(g, x, y, r, o = {}) {
  /* a golden omega-3 drop (1 drop = 100 mg EPA+DHA where stated); o.glow halo; o.face tiny face; o.clip = visible fraction from the bottom */
  const a = o.a ?? 1; if (a <= 0) return; g.save();
  if (o.clip != null && o.clip < 1) { const yb = y + r * 1.4, yt = y - r * 1.6; g.beginPath(); g.rect(x - r * 2, yb - (yb - yt) * o.clip, r * 4, (yb - yt) * o.clip + 4); g.clip(); }
  if (o.glow) softGlow(g, x, y + r * 0.2, r * 2.6, '255,205,80', 0.6 * o.glow * a);
  oilDrop(g, x, y, r, a);
  if (o.face) { g.globalAlpha *= a; eyes(g, x, y + r * 0.3, r * 0.17, o.look ?? [0, 0], o.blink ?? 0, 1); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.09); g.lineCap = 'round'; g.beginPath(); g.arc(x, y + r * 0.62, r * 0.22, 0.3, Math.PI - 0.3); g.stroke(); }
  g.restore();
}
function tubeGlass(g, cx, top, bot, w, front) {
  /* a wide glass gauge tube with rounded bottom corners and one tick per row (2 drops = 200 mg a row) */
  const rx = w / 2, cr = Math.min(rx, 34), body = () => { g.beginPath(); g.moveTo(cx - rx, top); g.lineTo(cx - rx, bot - cr); g.quadraticCurveTo(cx - rx, bot, cx - rx + cr, bot); g.lineTo(cx + rx - cr, bot); g.quadraticCurveTo(cx + rx, bot, cx + rx, bot - cr); g.lineTo(cx + rx, top); };
  if (!front) { body(); g.closePath(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); return; }
  g.strokeStyle = 'rgba(40,60,90,0.5)'; g.lineWidth = 4; g.lineCap = 'round'; const row = (bot - top - 10) / 5; for (let i = 1; i <= 5; i++) { const yy = bot - 6 - i * row; g.beginPath(); g.moveTo(cx + rx - 4, yy); g.lineTo(cx + rx - 22, yy); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.beginPath(); g.moveTo(cx - rx + 13, top + 24); g.lineTo(cx - rx + 13, bot - cr - 6); g.stroke();
  body(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke(); g.beginPath(); g.ellipse(cx, top, rx, rx * 0.2, 0, 0, 7); g.lineWidth = 5; g.stroke();
}
function chunkM(g, x, y, w, kind, f, o = {}) {
  /* a 3 oz piece of fish: salmon = coral flesh with white fat lines and golden oil drops; light tuna = pale lean flakes */
  const h = w * 0.6; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, h * 0.6, w * 0.55, 16, 0.28);
  if (o.glow) softGlow(g, 0, 0, w * 0.95, '255,214,110', 0.5 * o.glow);
  const shape = () => { g.beginPath(); g.moveTo(-w * 0.5, -h * 0.12); g.bezierCurveTo(-w * 0.5, -h * 0.52, -w * 0.25, -h * 0.5, 0, -h * 0.5); g.bezierCurveTo(w * 0.3, -h * 0.5, w * 0.52, -h * 0.45, w * 0.5, -h * 0.05); g.bezierCurveTo(w * 0.5, h * 0.35, w * 0.38, h * 0.5, 0, h * 0.5); g.bezierCurveTo(-w * 0.38, h * 0.5, -w * 0.5, h * 0.33, -w * 0.5, -h * 0.12); g.closePath(); };
  const lw = Math.max(3, w * 0.02);
  g.save(); g.translate(0, h * 0.11); shape(); g.fillStyle = kind === 'salmon' ? SAL_D : TUN_D; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke(); g.restore();
  shape(); const gr = g.createLinearGradient(0, -h * 0.5, 0, h * 0.5); gr.addColorStop(0, kind === 'salmon' ? '#FFC2A8' : '#F8EBD8'); gr.addColorStop(1, kind === 'salmon' ? '#FF8560' : '#DEC29C'); g.fillStyle = gr; g.fill();
  g.save(); shape(); g.clip(); g.lineCap = 'round';
  if (kind === 'salmon') { g.strokeStyle = 'rgba(255,250,244,0.95)'; g.lineWidth = w * 0.032; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * w * 0.15 - w * 0.07, -h * 0.6); g.quadraticCurveTo(i * w * 0.15 + w * 0.09, 0, i * w * 0.15 - w * 0.05, h * 0.6); g.stroke(); } }
  else { g.strokeStyle = 'rgba(150,110,70,0.35)'; g.lineWidth = Math.max(2, w * 0.01); for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * w * 0.15, -h * 0.6); g.quadraticCurveTo(i * w * 0.15 + w * 0.05, 0, i * w * 0.15, h * 0.6); g.stroke(); } }
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-w * 0.26, -h * 0.28, w * 0.12, h * 0.06, -0.2, 0, 7); g.fill(); g.restore();
  shape(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  // golden oil drops glistening in the flesh (o.oil 0..1 brightens them)
  const pts = kind === 'salmon' ? [[-0.33, 0.12], [-0.12, -0.22], [0.1, 0.22], [0.3, -0.12], [0.36, 0.2], [-0.3, -0.18]] : [[0.3, 0.15]];
  if (o.drops !== false) pts.forEach(([u, v], i) => { const gl = (o.oil ?? 0) * (0.7 + 0.3 * Math.sin(f * 0.25 + i)); drop(g, u * w, v * h, w * 0.042 * (1 + 0.25 * gl), { glow: gl }); });
  if (o.face !== false) faceOn(g, -w * 0.02, -h * 0.02, w * 0.045, o);
  g.restore();
}
function brainM(g, x, y, s, f, o = {}) {
  /* a pink brain character: lobed outline, folds, a centre fissure; o.mouth 0..1 opens wide */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.glow) softGlow(g, 0, 0, s * 1.5, '255,190,225', 0.55 * o.glow);
  softShadow(g, 0, s * 0.86, s * 0.7, 20, 0.25);
  const path = () => { g.beginPath(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2; const r = 1 + 0.055 * Math.sin(a * 12) + 0.03 * Math.sin(a * 5 + 1); const px = Math.cos(a) * s * r, py = Math.sin(a) * s * 0.74 * r * (Math.sin(a) > 0 ? 0.9 : 1); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); };
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd * s * 0.92, s * 0.2, sd * s * 1.32, lerp(s * 0.62, -s * 0.5, o.arms[i]), s * 0.065));
  path(); const gr = g.createRadialGradient(-s * 0.35, -s * 0.35, s * 0.1, 0, 0, s * 1.1); gr.addColorStop(0, '#FFD6E8'); gr.addColorStop(0.6, '#FF9EC6'); gr.addColorStop(1, '#E86FA2'); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.strokeStyle = 'rgba(190,60,120,0.55)'; g.lineWidth = s * 0.035; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const yy = -s * 0.5 + k * s * 0.3; for (const sd of [-1, 1]) { g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, xx = sd * (s * 0.1 + u * s * 0.85), py = yy + Math.sin(u * 9 + k * 1.7 + (sd > 0 ? 1 : 0)) * s * 0.07; i ? g.lineTo(xx, py) : g.moveTo(xx, py); } g.stroke(); } }
  g.strokeStyle = 'rgba(160,40,100,0.7)'; g.lineWidth = s * 0.045; g.beginPath(); g.moveTo(0, -s * 0.78); g.bezierCurveTo(s * 0.05, -s * 0.5, -s * 0.05, -s * 0.3, 0, -s * 0.12); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-s * 0.45, -s * 0.4, s * 0.16, s * 0.07, -0.5, 0, 7); g.fill(); g.restore();
  path(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, s * 0.03); g.lineJoin = 'round'; g.stroke();
  if (o.face !== false) {
    const fx = 0, fy = s * 0.2, r = s * 0.085; eyes(g, fx, fy, r, o.look ?? [0, 0], o.blink ?? 0, o.mood ?? 0);
    const m = o.mouth ?? 0; g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.3); g.lineCap = 'round';
    if (m > 0.05) { g.fillStyle = '#7A1E3A'; g.beginPath(); g.ellipse(fx, fy + r * 2.1, r * 0.75, r * 0.75 * m, 0, 0, 7); g.fill(); g.stroke(); } else { g.beginPath(); g.arc(fx, fy + r * 1.5, r * 0.95, 0.25, Math.PI - 0.25); g.stroke(); }
    g.fillStyle = 'rgba(255,90,130,0.5)'; g.beginPath(); g.ellipse(fx - r * 2.6, fy + r * 1.0, r * 0.6, r * 0.36, 0, 0, 7); g.ellipse(fx + r * 2.6, fy + r * 1.0, r * 0.6, r * 0.36, 0, 0, 7); g.fill();
  }
  g.restore();
}
function neuron(g, x, y, r, a = 1, rot = 0) {
  /* a little golden brain cell: round body, nucleus, five branching arms */
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = 0.5 + 0.5 * back(clamp(a)); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.6); g.lineCap = 'round';
  for (const [col, lw] of [[OUTLINE, r * 0.62], ['#FFE59A', r * 0.32]]) { g.strokeStyle = col; g.lineWidth = lw; for (let i = 0; i < 5; i++) { const an = (i / 5) * Math.PI * 2 + 0.3, ex = Math.cos(an) * r * 2.3, ey = Math.sin(an) * r * 2.3; g.beginPath(); g.moveTo(Math.cos(an) * r * 0.8, Math.sin(an) * r * 0.8); g.lineTo(ex, ey); g.moveTo(ex, ey); g.lineTo(ex + Math.cos(an + 0.7) * r * 0.8, ey + Math.sin(an + 0.7) * r * 0.8); g.moveTo(ex, ey); g.lineTo(ex + Math.cos(an - 0.7) * r * 0.8, ey + Math.sin(an - 0.7) * r * 0.8); g.stroke(); } }
  g.fillStyle = '#FFD24D'; g.strokeStyle = OUTLINE; g.lineWidth = r * 0.28; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E58A00'; g.beginPath(); g.arc(r * 0.1, r * 0.08, r * 0.4, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(-r * 0.35, -r * 0.35, r * 0.2, 0, 7); g.fill();
  g.restore();
}
function forkS(g, x, y, ang, s, f) {
  /* a steel fork, tines along +x, with a flake of salmon on the tines */
  g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = 'round';
  const hg = g.createLinearGradient(0, -s * 0.05, 0, s * 0.05); hg.addColorStop(0, '#F2F5F8'); hg.addColorStop(1, '#7D8A99'); g.fillStyle = hg;
  g.beginPath(); g.roundRect(-s, -s * 0.045, s * 0.78, s * 0.09, s * 0.045); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  g.beginPath(); g.moveTo(-s * 0.24, -s * 0.03); g.quadraticCurveTo(-s * 0.08, -s * 0.03, 0, -s * 0.11); g.lineTo(0, s * 0.11); g.quadraticCurveTo(-s * 0.08, s * 0.03, -s * 0.24, s * 0.03); g.closePath(); g.fill(); g.stroke();
  for (let k = 0; k < 4; k++) { const yy = -s * 0.09 + k * s * 0.06; g.beginPath(); g.roundRect(-s * 0.01, yy - s * 0.014, s * 0.3, s * 0.028, s * 0.014); g.fill(); g.stroke(); }
  chunkM(g, s * 0.2, -s * 0.02, s * 0.3, 'salmon', f, { face: false, shadow: false, drops: false, rot: 0.1 });
  g.restore();
}
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
// ---------------- frame-0 candidates (same deep-ocean stage): A = two open cans, nine golden omega-3 drops float over the salmon and two over the tuna (illustrative 9 : 2,
// computed 9.2 : 1.9 at 100 mg a drop), "WHICH CAN?"; B = the same cans under two glass gauge tubes filled to scale (9.2 vs 1.9 drops), "SAME 3 OZ?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#2C6EA8'); bg.addColorStop(0.55, '#0F3560'); bg.addColorStop(1, '#05132A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(200,230,255,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(910 + i); const y = ((q() * 1500 + 700 - ph * (1 + q() * 1.5)) % 1100 + 1100) % 1100 + 560, x = 120 + q() * 840 + Math.sin(ph * 0.05 + i) * 8; g.strokeStyle = 'rgba(200,235,255,0.28)'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 7 + q() * 9, 0, 7); g.stroke(); }
  g.fillStyle = '#071C38'; g.beginPath(); g.ellipse(540, 1690, 820, 190, 0, 0, 7); g.fill();
}
const HOOK_DROPS = [[-135, 1062], [-45, 1062], [45, 1062], [135, 1062], [-90, 960], [0, 960], [90, 960], [-45, 858], [45, 858]], SX = 290, TX = 790;
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, SX, 980, 380, '255,200,90', 0.42);
  const hop = (k) => (still ? 0 : Math.sin(Math.PI * seg(f, E.hop + k, E.hop + k + 12)) * 30);
  const glint = still ? 0 : Math.sin(Math.PI * seg(f, E.glint, E.glint + 16)), shrug = still ? 0 : Math.sin(Math.PI * seg(f, E.sBoing - 4, E.sBoing + 14));
  const hs = hop(0), ht = hop(3);
  canM(g, SX, 1450 - hs, 330, 'salmon', ph, { look: [0.15, -0.85], mood: 1, glow: 0.45 + 0.4 * glint, arms: [0.55, 0.75], blink: !still && f % 89 > 84 ? 1 : 0 });
  HOOK_DROPS.forEach(([dx, y], i) => { const b = still ? 0 : (Math.sin(f * 0.1 + i * 0.9) - Math.sin(i * 0.9)) * 6; /* anchored so frame 0 equals the thumbnail */ drop(g, SX + dx, y - hs - b, 32, { glow: 0.55 + 0.45 * glint, face: i === 5, look: [0.5, 0.2] }); });
  const look = still || f < E.look ? [-0.25, -0.85] : [-0.85, -0.45];
  canM(g, TX, 1450 - ht, 330, 'tuna', ph, { look, mood: 0.25 - 0.4 * shrug, arms: [0.2 + 0.55 * shrug, 0.2 + 0.55 * shrug], blink: !still && f % 97 > 92 ? 1 : 0 });
  [[-45, 1062], [45, 1062]].forEach(([dx, y], i) => drop(g, TX + dx, y - ht - (still ? 0 : (Math.sin(f * 0.1 + i * 1.3) - Math.sin(i * 1.3)) * 6), 32, { glow: 0.3 }));
  if (!still) burstFX(g, SX, 960, seg(f, E.glint - 2, E.glint + 14), 160, 290, 14, '255,220,120');
  for (let i = 0; i < 5; i++) { const q = rng(330 + i); sparkle(g, SX - 160 + q() * 320, 820 + q() * 300, 9 + q() * 8, 0.55 * Math.abs(Math.sin(ph * 0.15 + i))); }
}
function tubeStack(g, cx, top, bot, w, n, prog, f, glow = 0) {
  /* glass gauge tube with golden drops stacked two per row, one drop per 100 mg (the last drop clipped to its fraction); prog(i) = flight 0..1 of drop i out of the can below */
  tubeGlass(g, cx, top, bot, w, false); const row = (bot - top - 10) / 5, r = Math.min(row * 0.27, w * 0.15), dx = w * 0.24;
  for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const t = prog(i); if (t <= 0) continue; const tx = cx + (i % 2 ? dx : -dx), ty = bot - 6 - row * (Math.floor(i / 2) + 0.5) + r * 0.05, y = t < 1 ? lerp(bot + 120, ty, eio(t)) : ty;
    drop(g, t < 1 ? lerp(cx, tx, eio(t)) + Math.sin(Math.PI * t) * 26 * (i % 2 ? 1 : -1) : tx, y, r, { glow: t < 1 ? 0.6 : glow, clip: Math.min(1, n - i) }); }
  tubeGlass(g, cx, top, bot, w, true);
}
const stackTop = (top, bot, n) => bot - 6 - ((bot - top - 10) / 5) * Math.ceil(n / 2);
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, SX, 1000, 360, '255,200,90', 0.4);
  [[SX, 9.16, 'salmon'], [TX, 1.9, 'tuna']].forEach(([cx, n, kind], ti) => {
    tubeStack(g, cx, 836, 1184, 156, n, () => 1, ph, ti ? 0.25 : 0.5);
    canM(g, cx, 1450, 300, kind, ph, { look: ti ? [-0.5, -0.85] : [0.2, -0.9], mood: ti ? 0.1 : 1, glow: ti ? 0 : 0.4 });
  });
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['WHICH', 'CAN?'] : ['SAME', '3 OZ?'];
  label(g, l1, 540, big ? 578 : 600, big ? 170 : 136, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 790 : 770, big ? 240 : 184, YELLOW, a, -0.03, big ? 790 : 720);
}
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else heroB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- B: proof: the same 3 oz (85 g) serving; drops rise out of each can into a gauge tube, 1 drop = 100 mg EPA+DHA (salmon 9.16, tuna 1.90)
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
function sceneProof(g, f, jit, cam) {
  bgScene(g, '#E6F6FF', '#4A97CF', f, 133, 540, 1000, cam); counter(g, 1440, '#EAF6FD');
  const TOP = 770, BOT = 1200, TW = 150, five = seg(f, E.x5, E.x5 + 8);
  const C = [{ cx: 300, f0: E.canL, kind: 'salmon', n: 9.16, d0: E.dropsS, gap: 2.6, mg: '900 mg', m0: E.mg900 }, { cx: 780, f0: E.canR, kind: 'tuna', n: 1.9, d0: E.dropsT, gap: 4, mg: '200 mg', m0: E.mg200 }];
  C.forEach((c, ci) => {
    if (f < c.f0 - 8) return; const land = bounce(seg(f, c.f0 - 8, c.f0 + 10)), dy = lerp(-900, 0, land), [sx, sy] = squash(seg(f, c.f0 - 8, c.f0 + 10));
    const ta = eo(seg(f, Math.max(E.dropsS - 12, c.f0 + 10), Math.max(E.dropsS - 2, c.f0 + 20)));
    if (ta > 0) { g.save(); g.globalAlpha = ta; g.translate(c.cx, BOT); g.scale(1, lerp(0.3, 1, ta)); g.translate(-c.cx, -BOT); tubeStack(g, c.cx, TOP, BOT, TW, c.n, (i) => seg(f, c.d0 + i * c.gap, c.d0 + i * c.gap + 12), f, ci === 0 ? 0.25 + 0.45 * five : 0.15); g.restore(); }
    const fill = seg(f, c.d0, c.d0 + Math.ceil(c.n) * c.gap + 12), look = f < c.d0 ? [ci ? -0.3 : 0.3, 0.2] : [ci ? -0.15 : 0.15, -0.9];
    canM(g, c.cx, 1440 + dy, 250, c.kind, f, { look, mood: ci ? 0.3 - 0.5 * five : 0.6 + 0.4 * fill, sx, sy, glow: ci === 0 ? 0.55 * five : 0, arms: ci === 0 ? [0.2, 0.2 + 0.7 * five] : [0.2, 0.2] });
    chip(g, c.cx - (ci ? 24 : 0), stackTop(TOP, BOT, c.n) - 60, c.mg, GOLD_D, seg(f, c.m0, c.m0 + 6));
  });
  label(g, '3 OZ (85 g) EACH', 540, 625, 104, WHITE, seg(f, E.oz, E.oz + 8) * (1 - seg(f, E.epa - 6, E.epa)), -0.02, 760);
  label(g, 'EPA + DHA', 540, 625, 124, YELLOW, seg(f, E.epa, E.epa + 8) * (1 - seg(f, E.x5 - 6, E.x5)), -0.02, 700);
  kinetic(g, 'NEARLY 5×', 540, 630, 150, YELLOW, five, f, E.x5, -0.03, 720);
}

// ---------------- C: why: omega-3s are a type of fat; salmon is an oily fish (4.27 g fat per 3 oz) and this light tuna is lean (0.82 g); 1 cube = 1 g fat
function fatBox(g, x, yb, s, hgt, a = 1) {
  if (a <= 0 || hgt <= 0) return; const d = s * 0.28, yt = yb - hgt; g.save(); g.globalAlpha *= a; g.lineJoin = 'round';
  poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2, yt]]); g.fillStyle = '#FFF9DE'; g.fill();
  poly(g, [[x + s / 2, yt], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]]); g.fillStyle = '#E2C470'; g.fill();
  g.fillStyle = '#FFEDA6'; g.fillRect(x - s / 2, yt, s, hgt); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(x - s / 2 + s * 0.12, yt + Math.min(hgt * 0.15, s * 0.12), s * 0.3, Math.min(s * 0.1, hgt * 0.3));
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.strokeRect(x - s / 2, yt, s, hgt); poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]], false); g.stroke(); g.beginPath(); g.moveTo(x + s / 2, yt); g.lineTo(x + s / 2 + d, yt - d); g.stroke(); g.restore();
}
function fatStack(g, cx, yb, s, n, prog, from) {
  for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const t = prog(i); if (t <= 0) continue; const hgt = s * Math.min(1, n - i), tyb = yb - i * s, [x, y] = flight(from, { x: cx, y: tyb }, eio(t), 120); fatBox(g, x, y, s, hgt, 1); }
}
function sceneFat(g, f, jit, cam) {
  bgScene(g, '#FFF3E6', '#F0A07A', f, 141, 540, 1000, cam); counter(g, 1440, '#FBE3CF');
  g.fillStyle = '#B9874F'; g.beginPath(); g.roundRect(70, 1318, 940, 150, 46); g.fill(); g.fillStyle = '#E9C28E'; g.beginPath(); g.roundRect(70, 1296, 940, 140, 46); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(150,100,50,0.35)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(130 + i * 40, 1320 + i * 22); g.bezierCurveTo(400, 1300 + i * 24, 700, 1350 + i * 18, 950, 1322 + i * 20); g.stroke(); }
  const oil = seg(f, E.fat, E.fat + 10), oily = seg(f, E.oily, E.oily + 8), hopT = Math.sin(Math.PI * seg(f, E.tunaHop, E.tunaHop + 12)) * 34, hopS = Math.sin(Math.PI * seg(f, E.oily, E.oily + 12)) * 30;
  const q = back(seg(f, E.why, E.why + 10)) * (1 - seg(f, E.fat - 6, E.fat)), bobS = Math.sin(f * 0.11) * 7, bobT = Math.sin(f * 0.11 + 1.6) * 7;
  chunkM(g, 300, 1232 - hopS - bobS, 370, 'salmon', f, { look: f < E.cubesS ? [0.2 + 0.25 * Math.sin(f * 0.07), -0.6] : [0, -1], mood: 1, blink: f % 83 > 78 ? 1 : 0, sx: 1 + 0.02 * Math.sin(f * 0.22), sy: 1 - 0.02 * Math.sin(f * 0.22), oil: Math.max(oil, 0.6 * oily), glow: 0.4 * oil * (1 - 0.5 * seg(f, E.lean, E.lean + 8)) });
  chunkM(g, 780, 1232 - hopT - bobT, 370, 'tuna', f, { look: f < E.tunaHop ? [-0.6, -0.3 + 0.2 * Math.sin(f * 0.09)] : [0, -1], mood: 0.6, blink: f % 97 > 92 ? 1 : 0, sx: 1 + 0.02 * Math.sin(f * 0.22 + 1.6), sy: 1 - 0.02 * Math.sin(f * 0.22 + 1.6) });
  fatStack(g, 300, 1112, 72, 4.27, (i) => seg(f, E.cubesS + i * 5, E.cubesS + i * 5 + 12), { x: 300, y: 1230 });
  fatStack(g, 780, 1112, 72, 0.82, () => seg(f, E.cubeT, E.cubeT + 12), { x: 780, y: 1230 });
  chip(g, 300, 1112 - 72 * 4.27 - 84, '4.3 g', '#9A6A00', seg(f, E.cubesS + 26, E.cubesS + 32));
  chip(g, 780, 1112 - 72 * 0.82 - 84, '0.8 g', '#9A6A00', seg(f, E.cubeT + 10, E.cubeT + 16));
  if (q > 0) { g.save(); g.translate(540, 1000 + Math.sin(f * 0.15) * 14); g.scale(q, q); g.rotate(0.12 + Math.sin(f * 0.2) * 0.12); g.lineJoin = 'round'; g.font = '900 220px NDisplay'; g.textAlign = 'center'; g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeText('?', 0, 0); text(g, '?', 0, 0, '900 220px NDisplay', '#FFFFFF', 'center', 0, 'deco'); g.restore(); }
  label(g, 'A TYPE OF FAT', 540, 630, 124, YELLOW, oil * (1 - seg(f, E.oily - 6, E.oily)), -0.02, 720);
  label(g, 'OILY FISH', 540, 630, 140, '#FFE8A0', oily * (1 - seg(f, E.lean - 6, E.lean)), -0.02, 700);
  label(g, '< 1 g FAT', 540, 630, 140, WHITE, seg(f, E.lean, E.lean + 8), -0.02, 700);
}

// ---------------- D: your body needs omega-3s from food, to build brain cells: drops from a forkful of salmon fly to a brain and become cells
const LAND = [[-0.55, -0.3], [0.52, -0.38], [-0.12, -0.6], [0.3, 0.12], [-0.62, 0.22], [0.66, 0.02], [0.08, -0.25]];
function sceneBrain(g, f, jit, cam) {
  bgScene(g, '#FFF0FB', '#C27AD6', f, 151, 600, 1000, cam);
  const BX = 630, BY = 1020, S = 240, pop = back(seg(f, E.brain - 4, E.brain + 10)), fk = eo(seg(f, E.fork, E.fork + 14)), ang = -0.72;
  const FS = 430, fx = lerp(-260, 250, fk), fy = lerp(1760, 1420, fk) + Math.sin(f * 0.12) * 5, px = fx + Math.cos(ang) * FS * 0.2, py = fy + Math.sin(ang) * FS * 0.2;
  const cells = LAND.map((_, i) => E.drops + i * 4 + 14), built = seg(f, E.cells, E.cells + 20);
  const hungry = seg(f, E.fork + 4, E.fork + 10) * (1 - seg(f, E.drops + 2, E.drops + 8));
  brainM(g, BX, BY, S, f, { sx: pop, sy: pop, look: f < E.fork + 4 ? [-0.2, -0.3] : f < E.drops + 20 ? [-0.8, 0.6] : [-0.2, -0.5], mood: 0.4 + 0.6 * built, mouth: hungry, arms: [0.2 + 0.7 * built, 0.2 + 0.7 * built], glow: 0.6 * built });
  LAND.forEach(([u, v], i) => neuron(g, BX + u * S * pop, BY + v * S * 0.74 * pop, 15, seg(f, cells[i], cells[i] + 8), i * 0.7));
  if (fk > 0) forkS(g, fx, fy, ang, FS, f);
  LAND.forEach(([u, v], i) => { const t = seg(f, E.drops + i * 4, E.drops + i * 4 + 14); if (t <= 0 || t >= 1) return; const [x, y] = flight({ x: px, y: py - 10 }, { x: BX + u * S, y: BY + v * S * 0.74 }, eio(t), 170); drop(g, x, y, 20, { glow: 0.7 }); });
  for (let i = 0; i < 6; i++) { const q = rng(620 + i); sparkle(g, BX - 260 + q() * 520, BY - 250 + q() * 420, 9 + q() * 8, built * Math.abs(Math.sin(f * 0.18 + i))); }
  label(g, 'FROM FOOD', 540, 630, 140, WHITE, seg(f, E.food, E.food + 8) * (1 - seg(f, E.cells - 6, E.cells)), -0.02, 700);
  label(g, 'BRAIN CELLS', 540, 630, 136, YELLOW, seg(f, E.cells, E.cells + 8), -0.02, 720);
}

// ---------------- E: payoff: for more omega-3s pick salmon (9 drops vs 2, computed 9.2 vs 1.9); calories per 3 oz 117 vs 73 kcal, +44 kcal
const PAY_DROPS = [[-70, 1120], [0, 1120], [70, 1120], [-70, 1045], [0, 1045], [70, 1045], [-70, 970], [0, 970], [70, 970]];
function scenePayoff(g, f, jit, cam) {
  bgScene(g, '#E9FFF6', '#4FB995', f, 161, 540, 1050, cam);
  g.fillStyle = '#2F8F6E'; g.beginPath(); g.ellipse(540, 1590, 760, 170, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(540, 1560, 640, 110, 0, 0, 7); g.fill();
  const ps = back(seg(f, E.pay - 4, E.pay + 10)), pt = back(seg(f, E.pay, E.pay + 14)), pick = seg(f, E.pick, E.pick + 10), hopS = Math.sin(Math.PI * seg(f, E.pick, E.pick + 14)) * 40;
  const wink = f > E.wink && f < E.wink + 7 ? 1 : 0, nod = Math.sin(Math.PI * seg(f, E.k44, E.k44 + 14)) * 0.12;
  g.save(); g.translate(300, 1440); g.scale(ps, ps); g.translate(-300, -1440);
  canM(g, 300, 1440 - hopS, 270, 'salmon', f, { look: f < E.pick ? [0.4, -0.5] : [0.1, -0.9], mood: 1, glow: 0.65 * pick, arms: [0.3 + 0.55 * pick, 0.3 + 0.6 * pick], blink: wink });
  PAY_DROPS.forEach(([dx, y], i) => drop(g, 300 + dx, y - hopS - Math.sin(f * 0.1 + i) * 5, 24, { glow: 0.25 + 0.5 * pick }));
  g.restore();
  g.save(); g.translate(780, 1440); g.scale(pt, pt); g.translate(-780, -1440);
  canM(g, 780, 1440, 270, 'tuna', f, { look: f < E.pick ? [-0.4, -0.5] : [-0.8, -0.3], mood: 0.7, rot: nod, arms: [0.25, 0.25 + 0.5 * seg(f, E.k44, E.k44 + 8)] });
  [[-35, 1120], [35, 1120]].forEach(([dx, y], i) => drop(g, 780 + dx, y - Math.sin(f * 0.1 + i * 1.4) * 5, 24, { glow: 0.2 }));
  g.restore();
  const kb = seg(f, E.kcal - 4, E.kcal + 8) * (1 - seg(f, E.cta - 4, E.cta + 2));
  [[300, 117], [780, 73]].forEach(([cx, v], ci) => { const n = Math.round(lerp(0, v, eo(seg(f, E.kcal + ci * 3, E.kcal + 18 + ci * 3)))); flame(g, cx, 820 + Math.sin(f * 0.12 + ci) * 6, 0.8 * back(kb), n, kb); });
  label(g, 'PICK SALMON', 540, 630, 130, WHITE, pick * (1 - seg(f, E.k44 - 6, E.k44)), -0.02, 720);
  kinetic(g, '+44 kcal', 540, 630, 150, YELLOW, seg(f, E.k44, E.k44 + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.k44, -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipBC + 12], [E.whipBC, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.glint, E.mg900, E.mg200, E.x5, E.oily, E.lean, E.cells, E.pick, E.k44].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.canL + 2, 8), shake(f, E.canR + 2, 8)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a deep-ocean square wipe; salmon can and tuna can high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#2C6EA8'); gr.addColorStop(0.6, '#0F3560'); gr.addColorStop(1, '#05132A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(200,230,255,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1760, 1170, pop);
  canM(g, lerp(320, 385, hi5), my + Math.sin(f * 0.13) * 8, 250, 'salmon', f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  canM(g, lerp(760, 695, hi5), my + Math.sin(f * 0.13 + 1) * 8, 250, 'tuna', f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 540, my - 230, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the salmon can, whip, vertical whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneProof, sceneFat, sceneBrain, scenePayoff];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 300, cy: 1250 }, { at: E.whipBC, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }];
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
    if (t.type === 'whip' || t.type === 'whipV') { const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti, V); }
    else { const e = eio(p); { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FFF3E6'); bg.addColorStop(1, '#F0A07A'); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H); } /* the incoming scene's background under the dive, so the margins never show stale pixels */
      g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '255,240,200', 0.6 * Math.sin(Math.PI * p)); }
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
