// CalMeter English 30 s english-31 (batch 31, 2026-12-04): lentils + lemon, "ADD A SQUEEZE?".
// The requested "why a whole orange and its juice feel different to eat" (portions and fibre) repeats Hindi-03 (orange segments, fibre, vitamin C) and the
// pomegranate episode's "bottled juice has almost no fibre"; batch 30 was lettuce folate. So an unrelated subject was chosen: plant iron and vitamin C.
// USDA SR Legacy FDC 172421 lentils, cooked, boiled, no salt: 3.33 mg iron / 100 g; cup 198 g -> 6.6 mg = 37 % of the 18 mg US DV (21 CFR 101.9).
// MedlinePlus Iron in diet: the body needs iron to make hemoglobin (red blood cells, oxygen-carrying); iron from plants is harder to absorb; foods rich in
// vitamin C (citrus, strawberries, tomatoes, potatoes) increase iron absorption.
// Frame 0 = winner of two candidates (A: a lemon half squeezing over a lentil bowl on dark teal; B: a lentil lifting an iron dumbbell): the squeeze ->
// whip to a cup of lentils sending 6.5 iron nuggets (1 = 1 mg) into an 18-slot day jar -> dive into a nugget: red blood cells carry oxygen -> vertical whip
// to the absorption wall: nuggets slide back until lemon and tomato boost them over -> juice-splash wipe back to the squeeze -> CTA.
// Shared engine from english-20..30 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- lentil / lemon / iron parts (original drawings)
const LEN = '#D98A3A', LEN_D = '#8A4A1C', LEN_L = '#F6C27A', LEMON = '#FFE14D', LEMON_D = '#E0B400', PITH = '#FFF6C8', IRON = '#8FA3B8', IRON_D = '#4A5A6E', RBC = '#E2453E', TOM = '#FF4B3A';
function lentilM(g, x, y, s, rot, f, o = {}) {
  /* a lentil character: a flat lens-shaped bean seen at an angle; o.face; o.glow (iron sparkle) */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.glow) softGlow(g, 0, 0, s * 1.4, '255,190,120', 0.4 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(sd * s * 0.85, s * 0.05); g.quadraticCurveTo(sd * s * 1.15, s * 0.1, sd * s * 1.25, lerp(s * 0.45, -s * 0.55, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * s * 1.25, lerp(s * 0.45, -s * 0.55, up), s * 0.1, 0, 7); g.fill(); g.lineWidth = s * 0.025; g.stroke(); });
  g.fillStyle = LEN_D; g.beginPath(); g.ellipse(0, s * 0.1, s, s * 0.5, 0, 0, 7); g.fill();
  const gr = g.createRadialGradient(-s * 0.3, -s * 0.2, s * 0.05, 0, 0, s * 1.05); gr.addColorStop(0, LEN_L); gr.addColorStop(0.6, LEN); gr.addColorStop(1, '#B4652A'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, s, s * 0.5, 0, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.06); g.beginPath(); g.ellipse(0, 0, s, s * 0.5, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(0, s * 0.1, s, s * 0.5, 0, 0.05, Math.PI - 0.05); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-s * 0.4, -s * 0.2, s * 0.25, s * 0.08, -0.2, 0, 7); g.fill();
  if (o.face !== false) faceOn(g, 0, -s * 0.02, s * 0.12, o);
  g.restore();
}
function lemonHalf(g, x, y, r, rot, f, o = {}) {
  /* a lemon half seen cut-face-on (tilted): rind ring, pith, 9 segments; o.squeeze 0..1 flattens it; o.face on the rind */
  g.save(); g.translate(x, y); g.rotate(rot); const sq = o.squeeze ?? 0; g.scale(1 + 0.12 * sq, 1 - 0.22 * sq);
  softGlow(g, 0, 0, r * 1.5, '255,230,90', 0.35);
  g.fillStyle = LEMON_D; g.beginPath(); g.ellipse(0, r * 0.12, r, r * 0.92, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.03); g.stroke();
  g.fillStyle = LEMON; g.beginPath(); g.ellipse(0, 0, r, r * 0.92, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = PITH; g.beginPath(); g.ellipse(0, 0, r * 0.88, r * 0.8, 0, 0, 7); g.fill();
  for (let k = 0; k < 9; k++) { const a0 = (k / 9) * 6.283 + 0.08, a1 = ((k + 1) / 9) * 6.283 - 0.08; g.fillStyle = k % 2 ? '#FFE97A' : '#FFDD45'; g.beginPath(); g.moveTo(Math.cos((a0 + a1) / 2) * r * 0.1, Math.sin((a0 + a1) / 2) * r * 0.09); g.ellipse(0, 0, r * 0.8, r * 0.72, 0, a0, a1); g.closePath(); g.fill(); g.strokeStyle = 'rgba(200,150,0,0.45)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.55)'; const am = (a0 + a1) / 2; g.beginPath(); g.ellipse(Math.cos(am) * r * 0.45, Math.sin(am) * r * 0.4, r * 0.08, r * 0.03, am, 0, 7); g.fill(); }
  g.fillStyle = '#FFF8D8'; g.beginPath(); g.arc(0, 0, r * 0.1, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.03); g.beginPath(); g.ellipse(0, 0, r, r * 0.92, 0, 0, 7); g.stroke();
  g.restore();
}
function lemonM(g, x, y, r, rot, f, o = {}) { /* a whole lemon character (pointed ends) */ g.save(); g.translate(x, y); g.rotate(rot); if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = r * 0.07; g.beginPath(); g.moveTo(sd * r * 0.9, r * 0.15); g.quadraticCurveTo(sd * r * 1.2, r * 0.2, sd * r * 1.3, lerp(r * 0.5, -r * 0.6, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * r * 1.3, lerp(r * 0.5, -r * 0.6, up), r * 0.1, 0, 7); g.fill(); g.lineWidth = r * 0.025; g.stroke(); });
  const path = () => { g.beginPath(); g.moveTo(-r * 1.25, 0); g.bezierCurveTo(-r * 1.0, -r * 0.95, r * 1.0, -r * 0.95, r * 1.25, 0); g.bezierCurveTo(r * 1.0, r * 0.95, -r * 1.0, r * 0.95, -r * 1.25, 0); g.closePath(); };
  path(); const gr = g.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.2); gr.addColorStop(0, '#FFF6A8'); gr.addColorStop(0.6, LEMON); gr.addColorStop(1, LEMON_D); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.04); g.stroke();
  const q = rng(4); g.fillStyle = 'rgba(200,150,0,0.35)'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc((q() - 0.5) * r * 1.6, (q() - 0.5) * r * 1.0, r * 0.02, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-r * 0.45, -r * 0.35, r * 0.25, r * 0.1, -0.3, 0, 7); g.fill(); faceOn(g, 0, r * 0.05, r * 0.13, o); g.restore(); }
function tomatoM(g, x, y, r, f, o = {}) { g.save(); g.translate(x, y); const gr = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.1); gr.addColorStop(0, '#FF8A7A'); gr.addColorStop(0.6, TOM); gr.addColorStop(1, '#B8221A'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, r * 1.08, r, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.05); g.stroke();
  g.fillStyle = '#3FA535'; g.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k / 5) * 6.283; g.lineTo(Math.cos(a) * r * 0.42, -r * 0.82 + Math.sin(a) * r * 0.2); g.lineTo(Math.cos(a + 0.6) * r * 0.12, -r * 0.84 + Math.sin(a + 0.6) * r * 0.06); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.3, r * 0.2, r * 0.1, -0.5, 0, 7); g.fill(); faceOn(g, 0, r * 0.1, r * 0.13, o); g.restore(); }
function nugget(g, x, y, s, rot, f, o = {}) {
  /* an iron nugget (1 nugget = 1 mg): a metallic hexagon with a sheen; o.face; o.arms for the climbers */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.glow) softGlow(g, 0, 0, s * 2, '200,220,255', 0.4 * o.glow);
  if (o.arms) for (const sd of [-1, 1]) { g.strokeStyle = OUTLINE; g.lineWidth = s * 0.12; g.lineCap = 'round'; g.beginPath(); g.moveTo(sd * s * 0.7, 0); g.lineTo(sd * s * 1.05, -s * 0.55 * o.arms); g.stroke(); }
  g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + Math.PI / 6; g.lineTo(Math.cos(a) * s, Math.sin(a) * s); } g.closePath(); const gr = g.createLinearGradient(-s, -s, s, s); gr.addColorStop(0, '#DCE6F0'); gr.addColorStop(0.5, IRON); gr.addColorStop(1, IRON_D); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.1); g.lineJoin = 'round'; g.stroke();
  const sh = ((f * 0.03 + (o.seed ?? 0)) % 1); g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(lerp(-s * 1.5, s * 1.5, sh), -s, s * 0.25, s * 2); g.restore();
  if (o.face) eyes(g, 0, -s * 0.05, s * 0.18, o.look ?? [0, 0], 0, 0.5);
  g.restore();
}
function lentilBowl(g, cx, cy, w, f, glow = 0, seed = 1) { bowlBack(g, cx, cy, w); const sp = pileSpots(seed, 22, cx, cy + 6, w * 0.82, 26, 52); for (const p of sp) lentilM(g, p.x, p.y - 10, 30, p.rot * 0.5, f, { face: p.k % 4 === 0, look: [0, -0.5], mood: 0.8, glow: glow * (0.5 + 0.5 * Math.sin(f * 0.2 + p.k)), seed: p.k }); bowlFront(g, cx, cy, w, null); }
function drops(g, x0, y0, x1, y1, f, t0, n, a = 1) { for (let i = 0; i < n; i++) { const t = ((f - t0) * 0.035 + i / n) % 1; if (f < t0) continue; const x = lerp(x0, x1, t) + Math.sin(i * 2.1) * 30, y = lerp(y0, y1, t * t); g.save(); g.globalAlpha = a * (1 - seg(t, 0.85, 1)); g.fillStyle = '#FFF08A'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 22); g.quadraticCurveTo(x + 14, y, x, y + 10); g.quadraticCurveTo(x - 14, y, x, y - 22); g.fill(); g.stroke(); g.restore(); } }

// ---------------- frame-0 candidates: A = a big lemon half squeezing over a lentil bowl (dark teal); B = a lentil hero lifting an iron dumbbell (warm)
function squeezeA(g, f, still = false, off = 0) {
  const ph = still ? 0 : f, fe = f - off;
  const bg = g.createRadialGradient(540, 1100, 80, 540, 1050, 1300); bg.addColorStop(0, '#1F6F78'); bg.addColorStop(0.6, '#0F3F4C'); bg.addColorStop(1, '#06222C'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1150); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,240,170,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1600, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  g.fillStyle = '#5A3A22'; g.beginPath(); g.ellipse(540, 1720, 760, 150, 0, 0, 7); g.fill();
  softGlow(g, 540, 1540, 380, '255,200,120', 0.35);
  lentilBowl(g, 540, 1580, 560, ph, still ? 0.6 : seg(fe, E.drops + 6, E.drops + 30), 3);
  const sq = still ? 0.35 : 0.35 + 0.4 * Math.sin(Math.PI * seg(fe, E.squeeze - 6, E.squeeze + 14)) + (fe > E.squeeze + 14 ? 0.1 * Math.sin(f * 0.3) : 0);
  lemonHalf(g, 560, 1060 + Math.sin(ph * 0.06) * 6, 250, -0.18, ph, { squeeze: sq });
  if (still) { for (let i = 0; i < 3; i++) { const x = 560 + (i - 1) * 50, y = 1270 + i * 60; g.fillStyle = '#FFF08A'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 22); g.quadraticCurveTo(x + 14, y, x, y + 10); g.quadraticCurveTo(x - 14, y, x, y - 22); g.fill(); g.stroke(); } }
  else drops(g, 560, 1250, 540, 1500, fe, E.drops - 10, 6);
  for (let i = 0; i < 6; i++) { const q = rng(310 + i); sparkle(g, 330 + q() * 420, 1440 + q() * 160, 10 + q() * 8, (still ? 0.7 : seg(fe, E.drops + 10, E.drops + 24)) * Math.abs(Math.sin(ph * 0.2 + i))); }
}
function liftB(g, f) {
  const bg = g.createRadialGradient(540, 1100, 80, 540, 1050, 1300); bg.addColorStop(0, '#FFB86B'); bg.addColorStop(1, '#C2452C'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1150); g.strokeStyle = OUTLINE; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(-330, -170); g.lineTo(330, -170); g.stroke(); g.strokeStyle = '#C9D3DC'; g.lineWidth = 14; g.stroke(); for (const sd of [-1, 1]) nugget(g, sd * 330, -170, 90, 0, f, {}); g.restore();
  lentilM(g, 540, 1330, 260, 0, f, { arms: [1, 1], look: [0, -0.6], mood: 0.6 }); lemonM(g, 860, 1640, 90, -0.3, f, { look: [-0.5, -0.4], mood: 0.8 });
}
function heroWords(g, a, big = false, which = 'A') { if (a <= 0) return; const [l1, l2] = which === 'A' ? ['ADD A', 'SQUEEZE?'] : ['PLANT', 'IRON?']; label(g, l1, 540, big ? 560 : 610, big ? 200 : 150, WHITE, a, -0.03, big ? 760 : 700); label(g, l2, 540, big ? 760 : 760, big ? 210 : 158, YELLOW, a, -0.03, big ? 820 : 760); }

// ---------------- A (video): the squeeze; lentils light up where the drops land
function sceneSqueeze(g, f) { squeezeA(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a); g.restore(); }

// ---------------- B: one cup of cooked lentils -> 6.5 iron nuggets (1 = 1 mg) -> a day jar of 18 slots fills past a third
function sceneCup(g, f, jit, cam) {
  bgScene(g, '#FFE2B8', '#D9853A', f, 111, 540, 1000, cam);
  g.fillStyle = '#FFF3E0'; g.fillRect(-300, 1430, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1430); g.lineTo(W + 300, 1430); g.stroke();
  // measuring cup of lentils (bottom centre)
  const land = bounce(seg(f, E.cup - 4, E.cup + 12)), cx = 540, cy = lerp(900, 1180, land);
  softShadow(g, cx, 1435, 200, 20, 0.3); g.save(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.moveTo(cx - 170, cy - 60); g.lineTo(cx + 170, cy - 60); g.lineTo(cx + 140, cy + 250); g.lineTo(cx - 140, cy + 250); g.closePath(); g.fill(); g.clip();
  for (let i = 0; i < 36; i++) { const q = rng(500 + i); lentilM(g, cx - 140 + (i % 7) * 46 + q() * 10, cy + 230 - Math.floor(i / 7) * 34, 26, q() * 0.6 - 0.3, f, { face: i === 30, look: [0.5, -0.5], mood: 0.9 }); } g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx - 170, cy - 60); g.lineTo(cx - 140, cy + 250); g.lineTo(cx + 140, cy + 250); g.lineTo(cx + 170, cy - 60); g.stroke(); g.beginPath(); g.moveTo(cx + 170, cy); g.quadraticCurveTo(cx + 270, cy + 20, cx + 240, cy + 130); g.quadraticCurveTo(cx + 210, cy + 190, cx + 150, cy + 200); g.stroke();
  label(g, '1 CUP', cx - 300, cy + 120, 72, WHITE, seg(f, E.cup + 4, E.cup + 10) * (1 - seg(f, E.dive - 8, E.dive - 2)), 0, 300);
  // the day card: 18 hex sockets (1 = 1 mg), 6 columns x 3 rows; two columns = one third
  const sx0 = 540 - 2.5 * 108, sy0 = 790, R = 46, sock = (k) => [sx0 + Math.floor(k / 3) * 108, sy0 + (k % 3) * 100];
  const ca = seg(f, E.cup, E.cup + 10); g.save(); g.globalAlpha = ca; g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.roundRect(sx0 - 80, sy0 - 80, 5 * 108 + 160, 360, 36); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  for (let k = 0; k < 18; k++) { const [x, y] = sock(k); g.beginPath(); for (let j = 0; j < 6; j++) { const a = (j / 6) * 6.283 + Math.PI / 6; g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.closePath(); g.fillStyle = 'rgba(80,100,120,0.12)'; g.fill(); g.strokeStyle = 'rgba(40,50,60,0.45)'; g.lineWidth = 3; g.setLineDash([8, 6]); g.stroke(); g.setLineDash([]); } g.restore();
  for (let i = 0; i < 7; i++) { const t = seg(f, E.nug + i * 5, E.nug + i * 5 + 16); if (t <= 0) continue; const [tx, ty] = sock(i); const [x, y] = flight({ x: cx, y: cy - 40 }, { x: tx, y: ty }, eio(t), 200); g.save(); if (i === 6 && t >= 1) { g.beginPath(); g.rect(tx - 60, ty, 120, 60); g.clip(); } nugget(g, x, y, R * 0.92, t < 1 ? t * 6 : 0, f, { face: i === 2, seed: i * 0.2, glow: t >= 1 ? 0.5 : 0 }); g.restore(); }
  const br = seg(f, E.jar, E.jar + 10) * (1 - seg(f, E.dive - 8, E.dive - 2)); if (br > 0) { g.save(); g.globalAlpha = br; softGlow(g, sx0 + 54, sy0 + 100, 200, '255,230,120', 0.35); g.strokeStyle = '#FFE14D'; g.lineWidth = 9; g.setLineDash([]); g.beginPath(); g.roundRect(sx0 - 60, sy0 - 60, 108 + 120, 320, 26); g.stroke(); g.restore(); }
  kinetic(g, '6.5 mg IRON', 540, 640, 130, YELLOW, seg(f, E.k65, E.k65 + 8) * (1 - seg(f, E.jar - 4, E.jar + 2)), f, E.k65, -0.02, 680);
  kinetic(g, '> 1/3 OF A DAY', 540, 640, 124, WHITE, seg(f, E.k13, E.k13 + 8) * (1 - seg(f, E.dive - 8, E.dive - 2)), f, E.k13, -0.02, 680);
}

// ---------------- C: iron makes hemoglobin: red blood cells carry oxygen through a vessel
function sceneBlood(g, f, jit, cam) {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FFC2B8'); bg.addColorStop(1, '#E2736A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  const top = 780, bot = 1380; g.fillStyle = '#B7302B'; g.beginPath(); g.moveTo(-300, top); for (let x = -300; x <= W + 300; x += 30) g.lineTo(x, top + Math.sin(x * 0.006 + f * 0.04) * 20); for (let x = W + 300; x >= -300; x -= 30) g.lineTo(x, bot + Math.sin(x * 0.006 + f * 0.04 + 1) * 20); g.closePath(); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 7; for (const yb of [top, bot]) { g.beginPath(); for (let x = -300; x <= W + 300; x += 30) { const y = yb + Math.sin(x * 0.006 + f * 0.04 + (yb === bot ? 1 : 0)) * 20; x === -300 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  const oxy = seg(f, E.oxy - 10, E.oxy + 10);
  for (let i = 0; i < 6; i++) { const q = rng(700 + i); const x = ((q() * 1600 + (f - E.dive) * (4 + q() * 2)) % 1600) - 250, y = top + 140 + q() * (bot - top - 280); const r = 105 + q() * 25; g.save(); g.translate(x, y); g.rotate(Math.sin(f * 0.04 + i) * 0.4);
    g.fillStyle = RBC; g.beginPath(); g.ellipse(0, 0, r, r * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = '#B8261F'; g.beginPath(); g.ellipse(0, 0, r * 0.5, r * 0.28, 0, 0, 7); g.fill();
    nugget(g, 0, 0, 22, 0, f, {}); if (oxy > 0) for (const sd of [-1, 1]) { const ox = sd * r * 0.75, oy = -r * 0.5; g.save(); g.globalAlpha = oxy; g.fillStyle = '#7FD3FF'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.arc(ox - 13, oy, 17, 0, 7); g.arc(ox + 13, oy, 17, 0, 7); g.fill(); g.stroke(); g.restore(); }
    faceOn(g, 0, r * 0.32, r * 0.06, { look: [0.6, 0], mood: 0.8 }); g.restore(); }
  label(g, 'HEMOGLOBIN', 540, 640, 130, WHITE, seg(f, E.cells + 8, E.cells + 16) * (1 - seg(f, E.oxy - 8, E.oxy - 2)), -0.02, 680);
  kinetic(g, 'CARRIES OXYGEN', 540, 640, 122, YELLOW, seg(f, E.oxy, E.oxy + 8) * (1 - seg(f, E.whipCD - 8, E.whipCD - 2)), f, E.oxy, -0.02, 680);
}

// ---------------- D: the absorption wall: plant iron nuggets struggle to get over; vitamin C partners (lemon, tomato) boost more of them across
function sceneWall(g, f, jit, cam) {
  bgScene(g, '#E8F4FF', '#6E9FD8', f, 113, 540, 1000, cam);
  const wy = 1040, wh = 120; // the wall (gut lining) across the middle; "inside the body" above it
  g.fillStyle = '#FFD6DE'; g.fillRect(-300, 480, W + 600, wy - 480); g.fillStyle = '#F7A3B5'; g.fillRect(-300, wy, W + 600, wh); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.strokeRect(-300, wy, W + 600, wh); for (let x = -40; x < W + 40; x += 90) { g.fillStyle = 'rgba(200,80,110,0.4)'; g.beginPath(); g.arc(x, wy + wh / 2, 20, 0, 7); g.fill(); }
  g.fillStyle = '#FFF1DC'; g.fillRect(-300, wy + wh, W + 600, 900);
  const boost = seg(f, E.boost, E.boost + 10), partners = back(seg(f, E.partners - 6, E.partners + 10));
  // vitamin C springboards appear
  if (partners > 0) { g.save(); g.translate(330, 1580); g.scale(partners, partners); lemonM(g, 0, 0, 120, 0, f, { arms: [0.9, 0.9], look: [0, -0.8], mood: 1 }); g.restore(); g.save(); g.translate(760, 1580); g.scale(partners, partners); tomatoM(g, 0, 0, 115, f, { look: [0, -0.8], mood: 1 }); g.restore(); }
  else if (boost > 0) { g.save(); g.globalAlpha = boost; softGlow(g, 540, 1500, 260, '255,230,100', 0.6); g.restore(); }
  // nuggets: before the boost most slide back; after, most get over (illustrative, not a count)
  for (let i = 0; i < 6; i++) { const q = rng(900 + i), period = 46, ph0 = q() * period; const t = (((f - E.wall + ph0) % period) + period) % period / period; const x = 180 + i * 144 + Math.sin(i) * 14;
    const helped = f > E.boost + 20 && i % 4 !== 0, makes = helped || i === 2;
    let y; if (makes) { y = t < 0.6 ? lerp(1420, wy - 140, eo(t / 0.6)) : wy - 140 - (t - 0.6) * 300; } else { y = t < 0.5 ? lerp(1420, wy + wh + 30, eio(t / 0.5)) : lerp(wy + wh + 30, 1420, eio((t - 0.5) / 0.5)); }
    if (f < E.wall - 6) continue; nugget(g, x, y, 64, Math.sin(f * 0.2 + i) * 0.3, f, { face: true, arms: makes ? 1 : 0.6, look: [0, makes ? -0.8 : 0.4], seed: i * 0.1, glow: makes && y < wy ? 1 : 0 }); }
  label(g, 'HARD TO ABSORB', 540, 640, 116, WHITE, seg(f, E.hard, E.hard + 8) * (1 - seg(f, E.boost - 8, E.boost - 2)), -0.02, 680);
  label(g, 'VITAMIN C', 540, 640, 140, YELLOW, seg(f, E.boost, E.boost + 8) * (1 - seg(f, E.more - 8, E.more - 2)), -0.02, 680);
  kinetic(g, 'MORE IRON IN', 540, 640, 130, YELLOW, seg(f, E.more, E.more + 8) * (1 - seg(f, E.wipe - 8, E.wipe - 2)), f, E.more, -0.02, 680);
}

// ---------------- E: the payoff: squeeze the lemon over the bowl again
function sceneFinal(g, f, jit, cam) { squeezeA(g, f, false, E.squeeze2 - E.squeeze); const sq = back(seg(f, E.squeeze2, E.squeeze2 + 10)); kinetic(g, 'SQUEEZE!', 540, 680, 160, YELLOW, sq * (1 - seg(f, E.cta - 6, E.cta)), f, E.squeeze2, -0.03, 680); }

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipCD + 12], [E.whipCD, E.wipe + 16], [E.wipe, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.squeeze, E.k65, E.k13, E.oxy, E.boost, E.more, E.squeeze2].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.cup + 8, 9), shake(f, E.squeeze + 2, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a lemon-yellow circle wipe; lentil and lemon high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 1700, c); g.save(); g.beginPath(); g.arc(540, 960, R, 0, 7); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#1F6F78'); gr.addColorStop(0.6, '#0F3F4C'); gr.addColorStop(1, '#06222C'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,240,170,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.beginPath(); g.arc(540, 960, R, 0, 7); g.stroke(); g.strokeStyle = LEMON; g.lineWidth = 8; g.stroke(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1700, 1020, pop);
  lentilM(g, lerp(350, 420, hi5), my + Math.sin(f * 0.13) * 8, 140, -0.05, f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  lemonM(g, lerp(740, 670, hi5), my + Math.sin(f * 0.13 + 1) * 8, 115, 0.05, f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 545, my - 90, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into a nugget, vertical whip, juice-splash wipe; then grain, CTA, captions
const SCENES = [sceneSqueeze, sceneCup, sceneBlood, sceneWall, sceneFinal];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 270, cy: 890 }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.wipe, d: 16, type: 'splash' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, 92, 102)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
function blobPath(ctx, cx, cy, r, f) { ctx.beginPath(); for (let k = 0; k <= 40; k++) { const a = (k / 40) * 6.283, rr = r * (1 + 0.12 * Math.sin(a * 7 + f * 0.3) + 0.06 * Math.sin(a * 13)); k ? ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); }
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
    else if (t.type === 'dive') { const e = eio(p); { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FFC2B8'); bg.addColorStop(1, '#E2736A'); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H); } /* the blood-scene gradient under the dive, so the margins of the scaled-in scene never show stale pixels */ g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '255,140,130', 0.6 * Math.sin(Math.PI * p)); }
    else { /* juice splash: a wobbling lemon-yellow blob grows from the centre, revealing the next scene */
      g.drawImage(offA, 0, 0); const r = 30 + 1500 * eio(p); g.save(); blobPath(g, 540, 1000, r, f); g.clip(); g.drawImage(offB, 0, 0); g.restore(); g.strokeStyle = OUTLINE; g.lineWidth = 14; blobPath(g, 540, 1000, r, f); g.stroke(); g.strokeStyle = LEMON; g.lineWidth = 7; g.stroke(); }
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  drawCTA(g, f, rng(5000 + Math.floor(f / 2) * 2));
  g.setTransform(1, 0, 0, 1, 0, 0);
  captions(g, f);
}
function drawThumb(which = 'A') {
  FRAME = -1; g.setTransform(1, 0, 0, 1, 0, 0);
  if (which === 'A') squeezeA(g, 0, true); else liftB(g, 0);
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







