// CalMeter English 30 s english-28 (batch 28, 2026-12-01): egg white vs yolk protein, "WHITE OR YOLK?".
// The requested "why Greek yogurt can have more protein per spoon" is straining (whey drained) concentrating protein per gram: the liquid-removal mechanism of
// english-08 (raisins), english-10 (roasted chickpeas) and english-17, and the curd-and-whey protein of feedback-05 (paneer). Batch 27 was bread vs chips sodium.
// So a substantially different question in the genre was chosen that keeps the brief's protein and per-spoon-vs-portion idea: where is an egg's protein?
// USDA SR Legacy egg yolk, raw 15.86 g protein / 100 g; egg white, raw 10.90 g; large egg: white 33 g -> 3.60 g, yolk 17 g -> 2.70 g.
// Breakfast nook (frame 0 = thumbnail): an egg asks "WHITE OR YOLK?", a spoon taps, it splits into Yolk and White -> whip to a protein race per 100 g (1 block =
// 1 g: yolk 16, white 11; the yolk is crowned) -> vertical whip to a cutaway egg: twice as much white; white 33 g vs yolk 17 g on a balance -> whip to the race
// per egg (white 3.6, yolk 2.7; the crown jumps to White) -> vertical whip to two answers (per gram / per egg) and a log notebook -> sunny CTA, high-five.
// Shared engine from english-20..27 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
// Usage: node render.mjs  |  node render.mjs --still 0,120,300  |  node render.mjs --thumb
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
// ---------------- egg parts (original drawings)
const SHELL = '#FFF4E2', SHELL_D = '#E9CFA8', YOLK = '#FFB51F', YOLK_D = '#E07B00', YOLK_L = '#FFE07A', ALB = '#F4FAFF', BLOCK = '#FF8F6B', BLOCK_D = '#D9573A';
function eggShape(g, s) { g.beginPath(); g.moveTo(0, -1.3 * s); g.bezierCurveTo(0.75 * s, -1.3 * s, 0.95 * s, 0.05 * s, 0.9 * s, 0.35 * s); g.bezierCurveTo(0.85 * s, 0.95 * s, 0.45 * s, 1.0 * s, 0, 1.0 * s); g.bezierCurveTo(-0.45 * s, 1.0 * s, -0.85 * s, 0.95 * s, -0.9 * s, 0.35 * s); g.bezierCurveTo(-0.95 * s, 0.05 * s, -0.75 * s, -1.3 * s, 0, -1.3 * s); g.closePath(); }
function crackLine(s) { const pts = []; for (let k = 0; k <= 10; k++) pts.push([-0.92 * s + (k / 10) * 1.84 * s, -0.25 * s + (k % 2 ? -0.13 : 0.09) * s]); return pts; }
function eggM(g, x, y, s, rot, f, o = {}) {
  /* the whole-egg mascot: shell with a face; o.crack 0..1 draws the zigzag crack; o.open 0..1 lifts the top half off */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  const shellFill = () => { const gr = g.createRadialGradient(-0.35 * s, -0.6 * s, s * 0.1, 0, 0, s * 1.4); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.6, SHELL); gr.addColorStop(1, SHELL_D); return gr; };
  const cl = crackLine(s), open = o.open ?? 0;
  if (open <= 0) { eggShape(g, s); g.fillStyle = shellFill(); g.fill(); g.fillStyle = 'rgba(190,140,90,0.25)'; const q = rng(5); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc((q() - 0.5) * 1.3 * s, (q() - 0.6) * 1.8 * s, s * 0.015, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-0.42 * s, -0.55 * s, 0.13 * s, 0.3 * s, 0.35, 0, 7); g.fill(); eggShape(g, s); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, s * 0.035); g.stroke();
    if (o.crack > 0) { g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.03); g.lineJoin = 'round'; poly(g, cl.slice(0, Math.max(2, Math.ceil(cl.length * o.crack))), false); g.stroke(); }
    if (o.face !== false) faceOn(g, 0, 0.3 * s, s * 0.11, o); }
  else { // bottom half (stays), top half lifts and tilts away
    g.save(); g.beginPath(); g.moveTo(-1.2 * s, 1.2 * s); g.lineTo(1.2 * s, 1.2 * s); g.lineTo(1.2 * s, cl[10][1]); for (let k = 10; k >= 0; k--) g.lineTo(cl[k][0], cl[k][1]); g.closePath(); g.clip(); eggShape(g, s); g.fillStyle = shellFill(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, s * 0.035); g.stroke(); g.restore();
    g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.03); poly(g, cl, false); g.stroke();
    g.save(); g.translate(0, -open * 0.9 * s); g.rotate(-open * 0.6); g.beginPath(); g.moveTo(-1.2 * s, -1.6 * s); g.lineTo(1.2 * s, -1.6 * s); g.lineTo(1.2 * s, cl[10][1]); for (let k = 10; k >= 0; k--) g.lineTo(cl[k][0], cl[k][1]); g.closePath(); g.clip(); eggShape(g, s); g.fillStyle = shellFill(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, s * 0.035); g.stroke(); g.restore(); }
  g.restore();
}
function yolkM(g, x, y, r, f, o = {}) {
  /* the yolk mascot: a glossy golden sphere with a face; o.crown 0..1 */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); softGlow(g, 0, 0, r * 1.6, '255,190,60', 0.35);
  const gr = g.createRadialGradient(-0.35 * r, -0.4 * r, r * 0.1, 0, 0, r * 1.1); gr.addColorStop(0, YOLK_L); gr.addColorStop(0.55, YOLK); gr.addColorStop(1, YOLK_D); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.05); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.65)'; g.beginPath(); g.ellipse(-0.42 * r, -0.45 * r, 0.22 * r, 0.12 * r, -0.6, 0, 7); g.fill();
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(sd * r * 0.95, r * 0.15); g.quadraticCurveTo(sd * r * 1.3, r * 0.2, sd * r * 1.4, lerp(r * 0.6, -r * 0.6, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * r * 1.4, lerp(r * 0.6, -r * 0.6, up), r * 0.1, 0, 7); g.fill(); g.lineWidth = r * 0.03; g.stroke(); });
  faceOn(g, 0, 0.05 * r, r * 0.15, o);
  if (o.crown > 0) crown(g, 0, -r * 1.0 - 10 * (1 - o.crown), r * 0.55 * o.crown, f);
  g.restore();
}
function albPath(g, r, f, seed) { g.beginPath(); for (let k = 0; k <= 24; k++) { const a = (k / 24) * 6.283, w = 1 + 0.07 * Math.sin(a * 3 + f * 0.12 + seed) + 0.05 * Math.sin(a * 5 - f * 0.09); const x = Math.cos(a) * r * 1.25 * w, y = Math.sin(a) * r * 0.82 * w; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); }
function whiteM(g, x, y, r, f, o = {}) {
  /* the egg-white mascot: a wobbly translucent blob with a face; o.crown 0..1 */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = r * 0.07; g.beginPath(); g.moveTo(sd * r * 1.15, r * 0.1); g.quadraticCurveTo(sd * r * 1.5, r * 0.15, sd * r * 1.6, lerp(r * 0.55, -r * 0.6, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * r * 1.6, lerp(r * 0.55, -r * 0.6, up), r * 0.09, 0, 7); g.fill(); g.lineWidth = r * 0.025; g.stroke(); });
  albPath(g, r, f, o.seed ?? 0); const gr = g.createRadialGradient(-0.4 * r, -0.3 * r, r * 0.1, 0, 0, r * 1.4); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.7, ALB); gr.addColorStop(1, '#C9DDF2'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.045); g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = r * 0.06; g.lineCap = 'round'; g.beginPath(); g.arc(-0.2 * r, -0.05 * r, r * 0.75, -2.6, -1.9); g.stroke();
  faceOn(g, 0, 0.0, r * 0.13, o);
  if (o.crown > 0) crown(g, 0, -r * 0.82 - 10 * (1 - o.crown), r * 0.5 * o.crown, f);
  g.restore();
}
function crown(g, x, y, s, f) { if (s <= 1) return; g.save(); g.translate(x, y); g.rotate(Math.sin(f * 0.1) * 0.06); softGlow(g, 0, -s * 0.4, s * 1.6, '255,220,90', 0.5); g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(-s, 0); g.lineTo(-s, -s * 0.8); g.lineTo(-s * 0.5, -s * 0.35); g.lineTo(0, -s * 1.0); g.lineTo(s * 0.5, -s * 0.35); g.lineTo(s, -s * 0.8); g.lineTo(s, 0); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.1); g.lineJoin = 'round'; g.stroke(); for (const [cx, cy] of [[-s, -s * 0.8], [0, -s], [s, -s * 0.8]]) { g.fillStyle = '#FF5A5F'; g.beginPath(); g.arc(cx, cy, s * 0.13, 0, 7); g.fill(); g.stroke(); } g.restore(); }
function block(g, x, y, s, frac = 1, a = 1) {
  /* a protein block (1 block = 1 g of protein); frac < 1 draws a cut part-block */
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); const w = s * frac, d = s * 0.28;
  g.fillStyle = BLOCK_D; g.beginPath(); g.moveTo(-s / 2 + w, -s / 2); g.lineTo(-s / 2 + w + d, -s / 2 - d); g.lineTo(-s / 2 + w + d, s / 2 - d); g.lineTo(-s / 2 + w, s / 2); g.closePath(); g.fill();
  g.fillStyle = '#FFB49B'; g.beginPath(); g.moveTo(-s / 2, -s / 2); g.lineTo(-s / 2 + d, -s / 2 - d); g.lineTo(-s / 2 + w + d, -s / 2 - d); g.lineTo(-s / 2 + w, -s / 2); g.closePath(); g.fill();
  const gr = g.createLinearGradient(0, -s / 2, 0, s / 2); gr.addColorStop(0, '#FFA486'); gr.addColorStop(1, BLOCK); g.fillStyle = gr; g.fillRect(-s / 2, -s / 2, w, s);
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, s * 0.06); g.lineJoin = 'round'; g.strokeRect(-s / 2, -s / 2, w, s); g.beginPath(); g.moveTo(-s / 2, -s / 2); g.lineTo(-s / 2 + d, -s / 2 - d); g.lineTo(-s / 2 + w + d, -s / 2 - d); g.lineTo(-s / 2 + w + d, s / 2 - d); g.lineTo(-s / 2 + w, s / 2); g.moveTo(-s / 2 + w, -s / 2); g.lineTo(-s / 2 + w + d, -s / 2 - d); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-s / 2 + s * 0.1, -s / 2 + s * 0.1, Math.max(0, w - s * 0.2), s * 0.12); g.restore();
}
function blockStack(g, cx, base, n, f, f0, s = 54, cols = 4, step = 2.2) {
  /* n protein blocks (a fractional last block) drop into a grid of `cols` columns, bottom up */
  const full = Math.floor(n), part = n - full, total = full + (part > 0.05 ? 1 : 0);
  for (let i = 0; i < total; i++) { const t = seg(f, f0 + i * step, f0 + i * step + 10); if (t <= 0) continue; const col = i % cols, row = Math.floor(i / cols); const x = cx + (col - (cols - 1) / 2) * s * 1.08, y = base - s / 2 - row * s * 1.02; const yy = lerp(y - 420, y, bounce(t)); block(g, x, yy, s, i === full ? part : 1, Math.min(1, t * 3)); }
}
function glassCup(g, cx, base, w, h, f) { g.save(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(cx - w / 2, base - h); g.lineTo(cx - w / 2 + 14, base); g.lineTo(cx + w / 2 - 14, base); g.lineTo(cx + w / 2, base - h); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx - w / 2, base - h); g.lineTo(cx - w / 2 + 14, base); g.lineTo(cx + w / 2 - 14, base); g.lineTo(cx + w / 2, base - h); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx - w / 2 + 22, base - h + 20); g.lineTo(cx - w / 2 + 30, base - 20); g.stroke(); g.restore(); }

// ---------------- A: the breakfast nook (frame 0 = thumbnail): an egg in an egg cup asks "WHITE OR YOLK?"; a spoon taps, it splits into Yolk and White
const EG = { x: 540, y: 1120, s: 222 };
function nookComposition(g, f, still = false) {
  const ph = still ? 0 : f;
  const wall = g.createLinearGradient(0, 0, 0, 1300); wall.addColorStop(0, '#BFE7FF'); wall.addColorStop(1, '#FFE9C7'); g.fillStyle = wall; g.fillRect(-300, -300, W + 600, 1700);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,255,255,0.14)'; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1600, a, a + 0.12); g.closePath(); g.fill(); } g.restore();
  // window with a sunrise
  g.save(); g.fillStyle = '#FFD08A'; g.beginPath(); g.roundRect(700, 870, 300, 260, 18); g.fill(); g.save(); g.beginPath(); g.roundRect(700, 870, 300, 260, 18); g.clip(); softGlow(g, 850, 1100, 160, '255,250,200', 0.9); g.fillStyle = '#FFE680'; g.beginPath(); g.arc(850, 1110, 60, 0, 7); g.fill(); g.restore(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.strokeRect(700, 870, 300, 260); g.beginPath(); g.moveTo(850, 870); g.lineTo(850, 1130); g.stroke(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(692, 862, 316, 276); g.restore();
  // table
  g.fillStyle = '#F08A5D'; g.fillRect(-300, 1380, W + 600, 700); g.fillStyle = 'rgba(255,255,255,0.18)'; for (let k = -6; k < 14; k++) { g.fillRect(k * 120, 1380, 60, 700); } g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1380); g.lineTo(W + 300, 1380); g.stroke();
  // bowls (left for the yolk, right for the white)
  const crack = still ? 0.3 : Math.max(0.3, seg(f, E.tap + 2, E.crack + 2)), open = still ? 0 : eio(seg(f, E.crack, E.crack + 12)), yDrop = still ? 0 : seg(f, E.crack + 4, E.crack + 22), wDrop = still ? 0 : seg(f, E.crack + 6, E.crack + 28);
  const bowls = [[250, 1450, 300], [830, 1450, 300]]; for (const [bx, by, bw] of bowls) bowlBack(g, bx, by, bw);
  if (yDrop > 0) { const [x, y] = flight({ x: EG.x - 40, y: EG.y - 60 }, { x: 250, y: 1400 }, eio(yDrop), 260); const [sx2, sy2] = squash(yDrop); yolkM(g, x, y, 72, f, { sx: sx2, sy: sy2, look: [0.6, -0.2], mood: yDrop >= 1 ? 0.9 : 0.4, arms: yDrop >= 1 ? [0.2, 0.8] : [0.5, 0.5], blink: Math.max(0, 1 - Math.abs(f - 138) / 3) }); }
  if (wDrop > 0) { const [x, y] = flight({ x: EG.x + 40, y: EG.y - 40 }, { x: 830, y: 1395 }, eio(wDrop), 200); const [sx2, sy2] = squash(wDrop); whiteM(g, x, y, 92, f, { sx: sx2 * (1 + 0.1 * Math.sin(f * 0.5) * (1 - wDrop)), sy: sy2, look: [-0.6, -0.2], mood: wDrop >= 1 ? 0.7 : 0.3, arms: wDrop >= 1 ? [0.8, 0.2] : [0.4, 0.4], seed: 2 }); }
  for (const [bx, by, bw] of bowls) bowlFront(g, bx, by, bw, null);
  if (yDrop > 0 && yDrop < 0.95) burstFX(g, 250, 1390, seg(f, E.crack + 16, E.crack + 26), 20, 120, 10, '255,220,120');
  // egg cup + egg
  const shakeE = still ? 0 : seg(f, E.tap - 10, E.tap) * Math.sin(f * 1.6) * 0.04 + (1 - seg(f, E.tap - 14, E.tap - 4)) * Math.sin(f * 0.16) * 0.06;
  g.fillStyle = '#5BB8E8'; g.beginPath(); g.moveTo(EG.x - 150, EG.y + 70); g.quadraticCurveTo(EG.x, EG.y + 150, EG.x + 150, EG.y + 70); g.lineTo(EG.x + 70, EG.y + 210); g.lineTo(EG.x + 120, EG.y + 270); g.lineTo(EG.x - 120, EG.y + 270); g.lineTo(EG.x - 70, EG.y + 210); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.lineJoin = 'round'; g.stroke();
  if (open < 1) eggM(g, EG.x, EG.y - 40, EG.s, shakeE, ph, { crack, open: open > 0 ? open : 0, look: still ? [0, -0.6] : f < 22 ? [-0.75, 0.3] : f < 44 ? [0.75, 0.3] : f < E.tap ? [0, -0.6] : [0.6, -0.4], mood: still ? 0.3 : f >= E.tap ? -0.3 : 0.3, face: open <= 0, blink: still ? 0 : Math.max(0, 1 - Math.abs(f - 40) / 3) });
  else { eggM(g, EG.x, EG.y - 40, EG.s, 0, ph, { open: 1, face: false }); }
  // the spoon taps the shell
  const tap = still ? 0 : seg(f, E.tap - 14, E.tap) * (1 - seg(f, E.crack + 4, E.crack + 14)); if (tap > 0) { const sw = Math.sin(seg(f, E.tap - 14, E.tap) * Math.PI) * 0.5 + (f >= E.tap && f < E.crack ? Math.sin((f - E.tap) * 1.3) * 0.25 : 0); g.save(); g.translate(EG.x + 230, EG.y - 330); g.rotate(-0.9 + sw); g.globalAlpha = clamp(tap * 2); g.fillStyle = '#D9DEE3'; g.beginPath(); g.ellipse(0, 0, 46, 30, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(36, 10); g.lineTo(200, 60); g.stroke(); g.strokeStyle = '#D9DEE3'; g.lineWidth = 7; g.stroke(); g.restore(); }
  if (!still) burstFX(g, EG.x, EG.y - 100, seg(f, E.crack, E.crack + 12), 40, 220, 14);
}
function sceneNook(g, f) { nookComposition(g, f); }
function nookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); label(g, 'WHITE', 540, 604, 146, WHITE, a, -0.03, 750); label(g, 'OR YOLK?', 540, 750, 146, YELLOW, a, -0.03, 750); g.restore(); }

// ---------------- B + D: the protein race: blocks fill two glass cups (1 block = 1 g); per 100 g (yolk 16, white 11), then per egg (white 3.6, yolk 2.7)
function raceScene(g, f, cam, perEgg) {
  bgScene(g, perEgg ? '#B9F0D8' : '#FFD6C2', perEgg ? '#3BA272' : '#E0603E', f, perEgg ? 82 : 81, 540, 1000, cam);
  g.fillStyle = perEgg ? '#DFF7EA' : '#FFF0E6'; g.fillRect(-300, 1380, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1380); g.lineTo(W + 300, 1380); g.stroke();
  const L = { x: 300 }, R = { x: 780 };
  // left = yolk, right = white (same sides as the nook)
  const yN = perEgg ? 2.7 : 15.86, wN = perEgg ? 3.6 : 10.9, yF = perEgg ? E.fillY2 : E.fillY, wF = perEgg ? E.fillW2 : E.fillW, s = perEgg ? 96 : 52, cols = perEgg ? 2 : 4;
  for (const [P, n, f0, who] of [[L, yN, yF, 'yolk'], [R, wN, wF, 'white']]) {
    softShadow(g, P.x, 1384, 190, 20, 0.3); glassCup(g, P.x, 1370, perEgg ? 290 : 300, perEgg ? 330 : 400, f);
    blockStack(g, P.x, 1362, n, f, f0, s, cols, perEgg ? 5 : 2.2);
    const crownOn = perEgg ? (who === 'white' ? back(seg(f, E.crownW, E.crownW + 10)) : 1 - seg(f, E.crownW - 6, E.crownW)) : (who === 'yolk' ? back(seg(f, E.crownY, E.crownY + 10)) : 0);
    const by = perEgg ? 935 : 885, bob = Math.sin(f * 0.12 + P.x) * 8;
    if (who === 'yolk') yolkM(g, P.x, by + bob, perEgg ? 70 : 78, f, { look: [0.4, 0.6], mood: crownOn > 0.5 ? 1 : 0.3, arms: crownOn > 0.5 ? [0.9, 0.9] : [0.3, 0.3], crown: crownOn, blink: Math.max(0, 1 - Math.abs(f - (perEgg ? 520 : 240)) / 3) });
    else whiteM(g, P.x, by + bob, perEgg ? 88 : 80, f, { look: [-0.4, 0.6], mood: crownOn > 0.5 ? 1 : 0.2, arms: crownOn > 0.5 ? [0.9, 0.9] : [0.3, 0.3], crown: crownOn, seed: 2 });
  }
  if (!perEgg) { const h = seg(f, E.fillY - 4, E.fillY + 4) * (1 - seg(f, E.whipBC - 8, E.whipBC - 2)); label(g, 'PER 100 g', 540, 600, 92, WHITE, h, -0.02, 700);
    kinetic(g, '16 g', L.x, 735, 108, YELLOW, seg(f, E.k16, E.k16 + 8) * (1 - seg(f, E.whipBC - 8, E.whipBC - 2)), f, E.k16, -0.03, 340);
    kinetic(g, '11 g', R.x, 735, 108, WHITE, seg(f, E.k11, E.k11 + 8) * (1 - seg(f, E.whipBC - 8, E.whipBC - 2)), f, E.k11, 0.03, 340); }
  else { const h = seg(f, E.perEgg, E.perEgg + 8) * (1 - seg(f, E.whipDE - 8, E.whipDE - 2)); label(g, 'PER EGG', 540, 600, 100, WHITE, h, -0.02, 700);
    kinetic(g, '2.7 g', L.x, 745, 108, WHITE, seg(f, E.k27, E.k27 + 8) * (1 - seg(f, E.whipDE - 8, E.whipDE - 2)), f, E.k27, -0.03, 340);
    kinetic(g, '3.6 g', R.x, 745, 108, YELLOW, seg(f, E.k36, E.k36 + 8) * (1 - seg(f, E.whipDE - 8, E.whipDE - 2)), f, E.k36, 0.03, 340); }
}
function scenePer100(g, f, jit, cam) { raceScene(g, f, cam, false); }
function scenePerEgg(g, f, jit, cam) { raceScene(g, f, cam, true); }

// ---------------- C: the cutaway: a big halved egg shows how much is white; then white (33 g) and yolk (17 g) on a balance
function sceneSize(g, f, jit, cam) {
  bgScene(g, '#C8DBFF', '#3D5BB5', f, 83, 540, 1000, cam);
  g.fillStyle = '#E8EEFF'; g.fillRect(-300, 1420, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1420); g.lineTo(W + 300, 1420); g.stroke();
  const toBal = eio(seg(f, E.twice + 6, E.twice + 26));
  // the halved egg (cutaway): shell rim, a big white, a smaller yolk; fades as the parts move to the balance
  if (toBal < 1) { g.save(); g.globalAlpha = 1 - toBal; g.translate(540, 1000 + Math.sin(f * 0.12) * 12); g.rotate(Math.sin(f * 0.08) * 0.05); const s = 300; eggShape(g, s); g.fillStyle = SHELL_D; g.fill(); g.save(); g.scale(0.92, 0.92); eggShape(g, s); g.fillStyle = ALB; g.fill(); g.restore();
    const pulse = seg(f, E.twice - 4, E.twice + 4) * (1 - seg(f, E.twice + 10, E.twice + 16)); if (pulse > 0) { g.save(); g.scale(0.92, 0.92); eggShape(g, s); g.strokeStyle = `rgba(255,255,255,${0.9 * pulse})`; g.lineWidth = 30; g.stroke(); g.restore(); }
    yolkM(g, Math.sin(f * 0.15) * 10, 0.05 * s, s * 0.36, f, { look: [Math.sin(f * 0.1) * 0.7, -0.4], mood: 0.4, blink: Math.max(0, 1 - Math.abs(f - 345) / 3) }); eggShape(g, s); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.restore(); }
  // the balance: white (33 g) on the left pan goes down, yolk (17 g) on the right goes up
  if (toBal > 0) { g.save(); g.globalAlpha = Math.min(1, toBal * 1.5); const cx = 540, cy = 860, Lb = 255, land = seg(f, E.twice + 22, E.twice + 30), tilt = 0.17 * eo(land) + Math.sin((f - E.twice - 26) * 0.35) * Math.exp(-Math.max(0, f - E.twice - 26) / 12) * 0.05 * (f > E.twice + 26 ? 1 : 0), ang = tilt;
    softShadow(g, cx, 1425, 200, 22, 0.3); g.fillStyle = '#C9D3DC'; g.fillRect(cx - 18, cy, 36, 560); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(cx - 18, cy, 36, 560); g.fillStyle = '#B7C2CC'; g.beginPath(); g.ellipse(cx, 1420, 150, 26, 0, 0, 7); g.fill(); g.stroke();
    const ends = [-1, 1].map((sd) => [cx + Math.cos(ang) * Lb * sd, cy + Math.sin(ang) * Lb * sd * -1]);
    g.strokeStyle = OUTLINE; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(...ends[0]); g.lineTo(...ends[1]); g.stroke(); g.strokeStyle = '#E3E9EE'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#FFD84D'; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
    ends.forEach(([ex, ey], i) => { const py = ey + 250; g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 110, py); g.moveTo(ex, ey); g.lineTo(ex + 110, py); g.stroke(); g.fillStyle = '#F3F6FA'; g.beginPath(); g.ellipse(ex, py, 138, 30, 0, 0, Math.PI); g.lineTo(ex - 138, py); g.fill(); g.stroke(); g.beginPath(); g.ellipse(ex, py, 138, 22, 0, 0, 7); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
      const [fx, fy] = flight({ x: 540, y: 1000 }, { x: ex, y: py - (i === 0 ? 70 : 62) }, toBal, 160);
      if (i === 0) whiteM(g, fx, fy, 100, f, { look: [0.3, 0.4], mood: 0.6, seed: 2, arms: [0.3, 0.6] }); else yolkM(g, fx, fy, 58, f, { look: [-0.3, 0.4], mood: 0.6, arms: [0.6, 0.3] });
      label(g, i === 0 ? '33 g' : '17 g', ex, py + 104, 76, i === 0 ? YELLOW : WHITE, seg(f, E.k33, E.k33 + 8) * (1 - seg(f, E.whipCD - 8, E.whipCD - 2)), 0, 300); });
    g.restore(); }
  kinetic(g, '2× THE WHITE', 540, 630, 128, YELLOW, seg(f, E.twice, E.twice + 8) * (1 - seg(f, E.whipCD - 8, E.whipCD - 2)), f, E.twice, -0.02, 700);
}

// ---------------- E: two answers (per gram: yolk; per egg: white), then a log notebook with ticks
function sceneTwo(g, f, jit, cam) {
  const lg = eio(seg(f, E.log - 6, E.log + 14));
  // split panels
  for (const [x0, col, who] of [[-300, '#FFC86B', 'yolk'], [540, '#9EDCFF', 'white']]) { g.fillStyle = col; g.fillRect(x0, -300, 840, 2600); }
  g.save(); g.globalAlpha = 0.12; g.fillStyle = '#FFFFFF'; for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283 + f * 0.01; g.beginPath(); g.moveTo(540, 1000); g.arc(540, 1000, 1600, a, a + 0.2); g.closePath(); g.fill(); } g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 8; g.beginPath(); g.moveTo(540, -300); g.lineTo(540, H + 300); g.stroke();
  const a1 = back(seg(f, E.two, E.two + 12)), a2 = back(seg(f, E.two + 12, E.two + 24)), up = -lg * 120, shr = 1 - 0.45 * lg;
  if (a1 > 0) { yolkM(g, lerp(290, 200, lg), 960 + up + Math.sin(f * 0.12) * 8, 110 * a1 * shr, f, { crown: a1, look: [0.3, -0.4], mood: 1, arms: lg > 0.5 ? [0.5 + 0.5 * Math.sin(f * 0.3), 0.9] : [0.9, 0.9] }); label(g, 'PER GRAM', 300, 1220 + up, 66, WHITE, seg(f, E.two + 4, E.two + 10) * (1 - lg * 0.999), -0.02, 400); }
  if (a2 > 0) { whiteM(g, lerp(790, 880, lg), 960 + up + Math.sin(f * 0.12 + 1) * 8, 120 * a2 * shr, f, { crown: a2, look: [-0.3, -0.4], mood: 1, arms: lg > 0.5 ? [0.9, 0.5 + 0.5 * Math.sin(f * 0.3 + 1)] : [0.9, 0.9], seed: 2 }); label(g, 'PER EGG', 775, 1220 + up, 66, WHITE, seg(f, E.two + 16, E.two + 22) * (1 - lg * 0.999), -0.02, 400); }
  // the log notebook slides up: three doodled rows (whole egg / white / yolk), a pencil ticks what was eaten
  if (lg > 0) { g.save(); g.translate(540, lerp(1900, 1150, lg) + Math.sin(f * 0.1) * 8); g.rotate(-0.03 + Math.sin(f * 0.07) * 0.015); softShadow(g, 10, 330, 340, 30, 0.3); g.fillStyle = '#FFFDF4'; g.beginPath(); g.roundRect(-330, -230, 660, 520, 26); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.strokeStyle = 'rgba(80,140,220,0.35)'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(-300, -150 + k * 80); g.lineTo(300, -150 + k * 80); g.stroke(); } g.strokeStyle = 'rgba(230,80,80,0.5)'; g.beginPath(); g.moveTo(-230, -230); g.lineTo(-230, 290); g.stroke();
    for (let k = 0; k < 7; k++) { g.fillStyle = '#C9C9C9'; g.beginPath(); g.arc(-260 + k * 87, -230, 12, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3; g.stroke(); }
    const rows = [['egg', -110], ['white', 40], ['yolk', 190]];
    rows.forEach(([who, ry], i) => { const t = back(seg(f, E.log + 10 + i * 6, E.log + 20 + i * 6)); if (t <= 0) return; g.save(); g.translate(-120, ry); g.scale(t, t); if (who === 'egg') eggM(g, 0, 10, 52, 0, f, { face: false }); else if (who === 'white') whiteM(g, 0, 0, 52, f, { seed: 3 }); else yolkM(g, 0, 0, 40, f, {}); g.restore();
      const tick = seg(f, E.log + 34, E.log + 44), chosen = i === 0; if (tick > 0 && chosen) { g.save(); g.translate(150, ry); g.strokeStyle = '#2E9C6A'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round'; const p1 = [-40, 0], p2 = [-8, 30], p3 = [55, -45]; g.beginPath(); g.moveTo(...p1); if (tick < 0.4) g.lineTo(lerp(p1[0], p2[0], tick / 0.4), lerp(p1[1], p2[1], tick / 0.4)); else { g.lineTo(...p2); const u = (tick - 0.4) / 0.6; g.lineTo(lerp(p2[0], p3[0], u), lerp(p2[1], p3[1], u)); } g.stroke(); g.restore(); } });
    const pt = clamp((f - E.log - 34) / 10); if (f > E.log + 22 && f < E.log + 60) { const ry = rows[0][1] + (1 - seg(f, E.log + 22, E.log + 34)) * 150 * Math.sin((f - E.log) * 0.25); g.save(); g.translate(150 + lerp(-40, 55, pt), ry - 20 + Math.sin(pt * Math.PI) * -30); g.rotate(0.7); g.fillStyle = '#FFD84D'; g.fillRect(-14, -150, 28, 130); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.strokeRect(-14, -150, 28, 130); g.fillStyle = '#F2C79A'; g.beginPath(); g.moveTo(-14, -20); g.lineTo(14, -20); g.lineTo(0, 10); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    g.restore(); }
  kinetic(g, 'LOG WHAT YOU EAT', 540, 640, 116, YELLOW, seg(f, E.log + 4, E.log + 12) * (1 - seg(f, E.cta - 6, E.cta)), f, E.log + 4, -0.02, 760);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const k = eio(seg(f, E.tap - 30, E.tap)) * (1 - eio(seg(f, E.crack + 6, E.crack + 20))); z += 0.07 * k; cy += 60 * k; }
  const kicks = [E.k16, E.k11, E.twice, E.k36, E.crownW, E.log].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.crack, 12), shake(f, E.twice + 26, 8)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a sunny wipe; Yolk and White high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 1700, c); g.save(); g.beginPath(); g.arc(540, 960, R, 0, 7); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFF2A8'); gr.addColorStop(0.55, '#FFC24A'); gr.addColorStop(1, '#F07A3A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,255,255,0.13)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.beginPath(); g.arc(540, 960, R, 0, 7); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.stroke(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1700, 1010, pop);
  yolkM(g, lerp(370, 430, hi5), my + Math.sin(f * 0.13) * 8, 95, f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  whiteM(g, lerp(720, 660, hi5), my + Math.sin(f * 0.13 + 1) * 8, 105, f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1, seed: 2 });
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
// ---------------- compositor: four whips (one vertical); then grain, CTA, captions
const SCENES = [sceneNook, scenePer100, sceneSize, scenePerEgg, sceneTwo];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'whipV' }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) nookWords(ctx, f, 1 - seg(f, 88, 98)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2); // engraved line boil steps at 15 drawings/s; motion runs at 30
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
function drawThumb() {
  /* the thumbnail is the frame-0 composition, full bleed, with the same curiosity words, larger */
  FRAME = -1; g.setTransform(1, 0, 0, 1, 0, 0);
  g.translate(540, 1300); g.scale(1.03, 1.03); g.translate(-540, -1300);
  nookComposition(g, 0, true);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  label(g, 'WHITE', 540, 560, 196, WHITE, 1, -0.04, 790); label(g, 'OR YOLK?', 540, 750, 196, YELLOW, 1, -0.04, 790);
}

const args = process.argv.slice(2), si = args.indexOf('--still');
fs.mkdirSync(path.join(here, 'build'), { recursive: true });
if (args.includes('--thumb')) { drawThumb(); fs.writeFileSync(path.join(here, 'build', 'thumbnail.png'), await canvas.encode('png')); fs.writeFileSync(path.join(here, 'build', 'textlog-thumb.json'), JSON.stringify(TEXT_LOG)); process.exit(0); }
if (si >= 0) { for (const s of args[si + 1].split(',')) { draw(Number(s)); fs.writeFileSync(path.join(here, 'build', `f${s.padStart(3, '0')}.png`), await canvas.encode('png')); } fs.writeFileSync(path.join(here, 'build', 'textlog-stills.json'), JSON.stringify(TEXT_LOG)); }
else {
  const out = path.join(here, 'build', 'video-noaudio.mp4'); const t0 = Date.now();
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', '30', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < N; f++) { draw(f); if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r)); if (f % 150 === 0) console.log('frame', f, ((Date.now() - t0) / 1000).toFixed(1) + 's'); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
  fs.writeFileSync(path.join(here, 'build', 'textlog.json'), JSON.stringify(TEXT_LOG)); console.log('done', out, ((Date.now() - t0) / 1000).toFixed(1) + 's');
}




