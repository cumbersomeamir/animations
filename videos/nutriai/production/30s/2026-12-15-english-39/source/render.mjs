// CalMeter English 30 s english-39 (batch 39, 2026-12-15): ground beef, 85% lean / 15% fat: a quarter pound raw cooks into an 83 g patty; water and about a third of the fat leave into the pan.
// Requested lentils dry vs cooked (water uptake per dry-equivalent portion) replaced as a repeat of english-13 (rice), the lentils request refused in batch 27 and english-31 (lentils); see SOURCES.md.
// USDA SR28 / SR Legacy per 100 g: NDB 23567 / FDC 171796 "Beef, ground, 85% lean meat / 15% fat, raw": 215 kcal, fat 15.00 g, protein 18.59 g, water 65.66 g; 4 oz = 113 g -> 243 kcal, 17.0 g fat, 21.0 g protein.
// NDB 23569 / FDC 174033 "... patty, cooked, pan-broiled": 232 kcal, fat 14.02 g, protein 24.62 g, water 60.61 g; 1 patty (yield from 1/4 lb raw meat) = 83 g -> 193 kcal, 11.6 g fat, 20.4 g protein.
// So: weight -27%, fat -31% ('about a third'), water -24 g, per 100 g 215 -> 232 kcal, per patty ~240 -> ~190 kcal, protein 97% kept. Cross-checks: broiled patty 23568 (77 g, 193 kcal);
// USDA Table of Cooking Yields for Meat and Poultry (2012): medium-fat ground beef patty, pan-broiled, yield 73% (moisture and fat lost). Energy values are USDA-calculated (n 0).
// Shared engine from english-20..38 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D. Pan, tray, steam, fat drops and faces are illustrative (1 block = 10 kcal).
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
// ================= english-39 parts: ground-beef patty characters (raw -> pan-broiled), a cast-iron skillet with a drippings pool, fat drops, steam puffs,
// a foam meat tray with a plain label (no brand), kcal blocks (1 block = 10 kcal), a plate, dashed size outline, arrows, protein bars
// shared from english-37/38: arms, scale readout, protein bar
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
function pBar(g, x, base, hh, bw, t) { if (t <= 0) return; const h = hh * eo(clamp(t)), y = base - h; const gr = g.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0); gr.addColorStop(0, '#FFB08A'); gr.addColorStop(0.5, '#F0663A'); gr.addColorStop(1, '#B8401C'); g.fillStyle = gr; g.beginPath(); g.roundRect(x - bw / 2, y, bw, h, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x - bw / 2 + 10, y + 8, 8, Math.max(0, h - 16));
  if (h > 60) { const cy = y + 34; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 18, cy); g.lineTo(x + 18, cy); g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(x - 28, cy - 12, 10, 24); g.fillRect(x + 18, cy - 12, 10, 24); } }

// ---------------- ground-beef patty character, 3/4 view. (x, y) = centre of the top face; w = diameter; o.cook 0 (raw) .. 1 (pan-broiled)
const RAWC = { top: '#F08890', top2: '#C9485A', side: '#C2485A', side2: '#80202F', fleck: '#FFE9EA', strand: '#A62E46' };
const CKC = { top: '#A0603A', top2: '#5C2C17', side: '#86472A', side2: '#3E1D0E', fleck: '#D49A6A', strand: '#43200F' };
const rimFn = (seed) => { const q = rng(seed), k = [q() * 6, q() * 6, q() * 6]; return (a) => 1 + 0.025 * Math.sin(5 * a + k[0]) + 0.018 * Math.sin(9 * a + k[1]) + 0.012 * Math.sin(14 * a + k[2]); };
function pattyFace(g, x, y, r, o, c) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0, ink = mix('#3A0710', '#2A0D04', c), lip = mix('#FFD5D8', '#FFD9B8', c); g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.5, r * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = lip; g.lineWidth = Math.max(2, r * 0.18); g.stroke(); }
  else if (m > 0.6) { g.fillStyle = ink; g.beginPath(); g.arc(x, y + r * 1.4, r * 0.95, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.45, r * 0.22, 0, 0, 7); g.fill(); g.strokeStyle = lip; g.lineWidth = Math.max(2, r * 0.18); g.beginPath(); g.arc(x, y + r * 1.4, r * 0.95, 0.1, Math.PI - 0.1); g.closePath(); g.stroke(); }
  else { g.strokeStyle = lip; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.35, r * (0.7 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,120,140,0.55)'; g.beginPath(); g.ellipse(x - r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
/* o: cook, a, seed, noShadow, face {look, blink, mood} (null = plain), arms [la, ra] (0 down .. 1 up), sizzle 0..1, f (frame for sizzle), squish [sx, sy] */
function patty(g, x, y, w, o = {}) {
  const c = clamp(o.cook ?? 0), A = o.a ?? 1; if (A <= 0 || w < 4) return;
  const ry = w * 0.2, th = w * lerp(0.14, 0.18, c), rim = rimFn(o.seed ?? 7), col = (k) => mix(RAWC[k], CKC[k], c), lw = Math.max(3, w * 0.011);
  const P = (a0, a1, n = 64, dy = 0) => Array.from({ length: n + 1 }, (_, k) => { const t = a0 + (a1 - a0) * (k / n), r = rim(t); return [x + Math.cos(t) * w / 2 * r, y + dy + Math.sin(t) * ry * r]; });
  g.save(); g.globalAlpha *= clamp(A); const GA = g.globalAlpha; /* inherited alpha (scene fades) */
  if (o.squish) { const [sx, sy] = o.squish; g.translate(x, y + ry + th); g.scale(sx, sy); g.translate(-x, -(y + ry + th)); }
  if (!o.noShadow) softShadow(g, x, y + ry + th + 4, w * 0.54, w * 0.075, 0.3);
  // side band (front half of the rim dropped by th)
  const front = P(0, Math.PI), band = [...front, ...front.slice().reverse().map(([px, py]) => [px, py + th])];
  const sg = g.createLinearGradient(0, y, 0, y + ry + th); sg.addColorStop(0, col('side')); sg.addColorStop(1, col('side2')); g.fillStyle = sg; poly(g, band); g.fill();
  // band texture: crumbly ground-meat bumps
  g.save(); poly(g, band); g.clip(); const qb = rng((o.seed ?? 7) + 40);
  for (let i = 0; i < 40; i++) { const t = qb() * Math.PI, bx = x + Math.cos(t) * w / 2 * 0.98, by = y + Math.sin(t) * ry + qb() * th; g.fillStyle = qb() < 0.5 ? col('strand') : 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(bx, by, w * 0.012 + qb() * w * 0.01, w * 0.008, qb() * 3, 0, 7); g.fill(); }
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; poly(g, band); g.stroke();
  // top face
  const top = P(0, Math.PI * 2); const tg = g.createRadialGradient(x - w * 0.12, y - ry * 0.3, w * 0.05, x, y, w * 0.6); tg.addColorStop(0, col('top')); tg.addColorStop(1, col('top2')); g.fillStyle = tg; poly(g, top); g.fill();
  g.save(); poly(g, top); g.clip(); const q = rng(o.seed ?? 7);
  for (let i = 0; i < 70; i++) { const a = q() * 6.283, rr = Math.sqrt(q()) * 0.92, px = x + Math.cos(a) * w / 2 * rr, py = y + Math.sin(a) * ry * rr, L = w * (0.018 + q() * 0.02), an = q() * 6.283;
    g.strokeStyle = col('strand'); g.lineWidth = Math.max(1.5, w * 0.008); g.lineCap = 'round'; g.beginPath(); g.arc(px, py, L, an, an + 2.2); g.stroke(); }
  for (let i = 0; i < 34; i++) { const a = q() * 6.283, rr = Math.sqrt(q()) * 0.9, px = x + Math.cos(a) * w / 2 * rr, py = y + Math.sin(a) * ry * rr; g.fillStyle = col('fleck'); g.globalAlpha = GA * lerp(0.9, 0.6, c); g.beginPath(); g.ellipse(px, py, w * (0.008 + q() * 0.014), w * (0.005 + q() * 0.008), q() * 3, 0, 7); g.fill(); }
  g.globalAlpha = GA;
  if (c > 0) { g.strokeStyle = `rgba(40,14,4,${0.45 * c})`; g.lineWidth = w * 0.05; poly(g, P(0, Math.PI * 2, 64)); g.stroke(); } /* seared rim */
  softGlow(g, x - w * 0.16, y - ry * 0.35, w * 0.22, '255,255,255', lerp(0.3, 0.16, c));
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; poly(g, top); g.stroke();
  // sizzle: bubbles and spits around the base
  const sz = o.sizzle ?? 0;
  if (sz > 0) { const f = o.f ?? 0, qs = rng(77 + (o.seed ?? 0));
    for (let i = 0; i < 22; i++) { const t = qs() * Math.PI, ph = (f * (0.18 + qs() * 0.2) + qs() * 6) % 1, bx = x + Math.cos(t) * w / 2 * (1.0 + 0.04 * qs()), by = y + th + Math.sin(t) * ry * 1.02;
      g.save(); g.globalAlpha *= sz * (1 - ph); g.strokeStyle = '#FFF6E0'; g.lineWidth = Math.max(1.5, w * 0.006); g.beginPath(); g.arc(bx, by - ph * w * 0.05, w * (0.008 + 0.012 * ph), 0, 7); g.stroke(); g.restore(); }
    for (let i = 0; i < 6; i++) { const ph = (f * 0.07 + i / 6) % 1, sx0 = x + (qs() - 0.5) * w * 1.1, sy0 = y + ry * 0.6; g.save(); g.globalAlpha *= sz * (1 - ph); g.fillStyle = '#FFE7A8'; g.beginPath(); g.arc(sx0 + (qs() - 0.5) * 40 * ph, sy0 - ph * w * 0.28 + ph * ph * w * 0.2, w * 0.008, 0, 7); g.fill(); g.restore(); } }
  // arms and face
  if (o.arms) { const lwA = Math.max(5, w * 0.02), L = w * 0.22, ay = y + ry * 0.55 + th * 0.45;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = x + s * w * 0.49, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) pattyFace(g, x, y + ry - w * 0.01, Math.max(6, w * 0.05), o.face, c); /* eyes straddle the front edge, mouth on the band */
  g.restore();
}
// dashed ghost of a bigger (raw) patty around a smaller one
function sizeGhost(g, x, y, w, a, f = 0) {
  if (a <= 0) return; const ry = w * 0.2, th = w * 0.14; g.save(); g.globalAlpha *= clamp(a); g.setLineDash([22, 16]); g.lineDashOffset = -f * 1.5; g.lineWidth = 7; g.lineCap = 'round';
  for (const [st, lw2] of [[OUTLINE, 12], ['#FFFFFF', 6]]) { g.strokeStyle = st; g.lineWidth = lw2; g.beginPath(); g.ellipse(x, y, w / 2, ry, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(x, y + th, w / 2, ry, 0, 0, Math.PI); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y + th); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + th); g.stroke(); }
  g.restore();
}
// ---------------- cast-iron skillet (3/4 view), (cx, cy) = centre of the rim; pool = drippings level 0..1
function skilletBack(g, cx, cy, w, o = {}) {
  const ry = w * 0.27, d = w * 0.075;
  if (o.handle !== false) { g.save(); g.translate(cx + w * 0.46, cy - ry * 0.12); g.rotate(-0.14); const L = w * 0.5, Hh = w * 0.08; const gr = g.createLinearGradient(0, -Hh / 2, 0, Hh / 2); gr.addColorStop(0, '#55555E'); gr.addColorStop(1, '#141418'); g.fillStyle = gr; g.beginPath(); g.roundRect(0, -Hh / 2, L, Hh, Hh / 2); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.fillStyle = '#08080A'; g.beginPath(); g.ellipse(L - Hh * 0.95, 0, Hh * 0.3, Hh * 0.2, 0, 0, 7); g.fill(); g.restore(); }
  softShadow(g, cx, cy + ry + d + 14, w * 0.56, w * 0.07, 0.4);
  g.fillStyle = '#18181C'; g.beginPath(); g.ellipse(cx, cy + d, w / 2 * 0.95, ry * 0.95, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.lineTo(cx + w / 2, cy); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.fillStyle = '#34343C'; g.fill();
  const ig = g.createRadialGradient(cx - w * 0.1, cy - ry * 0.2, w * 0.05, cx, cy + d * 0.3, w * 0.5); ig.addColorStop(0, '#55555F'); ig.addColorStop(1, '#1E1E24'); g.fillStyle = ig; g.beginPath(); g.ellipse(cx, cy + d * 0.35, w / 2 * 0.9, ry * 0.84, 0, 0, 7); g.fill();
  const pool = clamp(o.pool ?? 0);
  if (pool > 0) { const f = o.f ?? 0, pr = w / 2 * lerp(0.35, 0.86, pool), pry = ry * lerp(0.3, 0.78, pool);
    g.save(); g.beginPath(); g.ellipse(cx, cy + d * 0.45, pr, pry, 0, 0, 7); g.clip();
    const pg = g.createRadialGradient(cx, cy + d * 0.45, 10, cx, cy + d * 0.45, pr); pg.addColorStop(0, 'rgba(214,150,62,0.92)'); pg.addColorStop(1, 'rgba(140,82,30,0.9)'); g.fillStyle = pg; g.fillRect(cx - pr, cy - pry, 2 * pr, 2 * pry + d);
    const q = rng(311); for (let i = 0; i < 26; i++) { const a = q() * 6.283, rr = Math.sqrt(q()), gx = cx + Math.cos(a) * pr * rr, gy = cy + d * 0.45 + Math.sin(a) * pry * rr; g.fillStyle = `rgba(255,226,140,${0.5 + 0.4 * Math.sin(f * 0.15 + i)})`; g.beginPath(); g.ellipse(gx, gy, 6 + q() * 12, 3 + q() * 5, 0, 0, 7); g.fill(); }
    g.restore(); g.strokeStyle = 'rgba(90,50,18,0.9)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy + d * 0.45, pr, pry, 0, 0, 7); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, Math.PI, 0); g.stroke();
}
function skilletFront(g, cx, cy, w) {
  const ry = w * 0.27, d = w * 0.075; g.lineCap = 'round';
  g.strokeStyle = '#2B2B32'; g.lineWidth = w * 0.035; g.beginPath(); g.ellipse(cx, cy, w / 2 * 0.985, ry * 0.97, 0, 0.02, Math.PI - 0.02); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy - 4, w / 2 * 0.97, ry * 0.95, 0, 0.5, 1.4); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.stroke();
  g.beginPath(); g.ellipse(cx, cy + d, w / 2 * 0.95, ry * 0.95, 0, 0.05, Math.PI - 0.05); g.stroke(); g.beginPath(); g.moveTo(cx - w / 2, cy); g.lineTo(cx - w / 2 * 0.95, cy + d); g.moveTo(cx + w / 2, cy); g.lineTo(cx + w / 2 * 0.95, cy + d); g.stroke();
}
// ---------------- fat drop (golden), optional tiny face
function fatDrop(g, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r < 1) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(o.rot ?? 0);
  g.beginPath(); g.moveTo(0, -r * 1.75); g.bezierCurveTo(r * 0.45, -r * 0.95, r, -r * 0.25, r, r * 0.25); g.arc(0, r * 0.25, r, 0, Math.PI); g.bezierCurveTo(-r, -r * 0.25, -r * 0.45, -r * 0.95, 0, -r * 1.75); g.closePath();
  const gr = g.createRadialGradient(-r * 0.3, -r * 0.1, r * 0.1, 0, r * 0.2, r * 1.4); gr.addColorStop(0, '#FFF6CC'); gr.addColorStop(0.5, '#FFD25E'); gr.addColorStop(1, '#D68A1C'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.13); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.1, r * 0.15, r * 0.3, 0.4, 0, 7); g.fill();
  if (o.face) { eyes(g, 0, r * 0.3, r * 0.2, o.face.look ?? [0, 0.3], o.face.blink ?? 0, Math.max(0, o.face.mood ?? 0)); if ((o.face.mood ?? 0) > 0.3) { g.strokeStyle = OUTLINE; g.lineWidth = Math.max(1.5, r * 0.1); g.beginPath(); g.arc(0, r * 0.6, r * 0.22, 0.3, Math.PI - 0.3); g.stroke(); } }
  g.restore();
}
// ---------------- steam puff: soft white cloud (t = age 0..1 -> grows and fades)
function steamPuff(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); for (const [dx, dy, r] of [[-0.35, 0.1, 0.42], [0.3, 0.12, 0.38], [0, -0.15, 0.5], [0.05, 0.25, 0.36]]) { const gr = g.createRadialGradient(x + dx * s, y + dy * s - r * s * 0.3, 2, x + dx * s, y + dy * s, r * s); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.7, 'rgba(240,244,250,0.75)'); gr.addColorStop(1, 'rgba(230,236,245,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); } g.restore(); }
// ---------------- foam meat tray (3/4 view) with plastic film and a plain sticker ("1/4 lb", "RAW"), no brand
function trayBack(g, cx, cy, w) {
  const h = w * 0.36, d = w * 0.08; softShadow(g, cx, cy + h / 2 + d + 6, w * 0.56, w * 0.06, 0.25);
  g.fillStyle = '#C9D4DE'; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2 + d, w, h, w * 0.09); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#F6F9FC'; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, w * 0.09); g.fill(); g.stroke();
  g.fillStyle = '#E0E9F1'; g.beginPath(); g.roundRect(cx - w * 0.43, cy - h * 0.36, w * 0.86, h * 0.72, w * 0.06); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(34,8,30,0.5)'; g.stroke();
}
function trayFront(g, cx, cy, w, a = 1, sticker = true) {
  const h = w * 0.36; if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a);
  g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2 - w * 0.05, w, h + w * 0.05, w * 0.09); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - w * 0.38, cy - h * 0.1); g.lineTo(cx - w * 0.2, cy - h * 0.42); g.moveTo(cx - w * 0.3, cy + h * 0.12); g.lineTo(cx - w * 0.1, cy - h * 0.3); g.stroke();
  if (sticker) { const sx = cx + w * 0.24, sy = cy + h * 0.2; g.save(); g.translate(sx, sy); g.rotate(-0.06); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w * 0.17, -w * 0.085, w * 0.34, w * 0.17, 10); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#E2463B'; g.fillRect(-w * 0.17 + 2, -w * 0.085 + 2, w * 0.34 - 4, w * 0.045); text(g, '¼ lb', 0, w * 0.06, `900 ${Math.round(w * 0.085)}px NDisplay`, INK, 'center', 0, 'fig'); g.restore(); }
  g.restore();
}
// ---------------- kcal block (1 block = 10 kcal): warm rounded square with a white flame
function kcalBlock(g, x, y, s, a = 1, glow = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); if (glow > 0) softGlow(g, 0, 0, s * 1.3, '255,220,120', 0.7 * glow);
  const gr = g.createLinearGradient(0, -s / 2, 0, s / 2); gr.addColorStop(0, '#FFD35C'); gr.addColorStop(1, '#F47C26'); g.fillStyle = gr; g.beginPath(); g.roundRect(-s / 2, -s / 2, s, s, s * 0.2); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.07); g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(0, -s * 0.3); g.bezierCurveTo(s * 0.22, -s * 0.08, s * 0.2, s * 0.24, 0, s * 0.28); g.bezierCurveTo(-s * 0.2, s * 0.24, -s * 0.2, s * 0.02, -s * 0.06, -s * 0.06); g.bezierCurveTo(-s * 0.02, s * 0.06, s * 0.04, s * 0.04, 0, -s * 0.3); g.fill();
  g.restore();
}
// ---------------- plate and arrow
function plate(g, cx, cy, w) { const ry = w * 0.24; softShadow(g, cx, cy + ry * 0.4, w * 0.52, ry * 0.7, 0.22); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = '#EEF1F4'; g.beginPath(); g.ellipse(cx, cy + 4, w * 0.34, ry * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(34,8,30,0.35)'; g.lineWidth = 3; g.stroke(); }
function arrowCurve(g, x0, y0, x1, y1, bend, t, col = '#FFFFFF') {
  if (t <= 0) return; const mx = (x0 + x1) / 2 + bend[0], my = (y0 + y1) / 2 + bend[1], n = 40, m = Math.max(2, Math.round(n * clamp(t)));
  const pt = (u) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1];
  const pts = Array.from({ length: m + 1 }, (_, k) => pt((k / n)));
  g.lineCap = 'round'; g.lineJoin = 'round'; for (const [st, lw] of [[OUTLINE, 22], [col, 12]]) { g.strokeStyle = st; g.lineWidth = lw; poly(g, pts, false); g.stroke(); }
  const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2], an = Math.atan2(ey - py, ex - px);
  for (const [st, s] of [[OUTLINE, 44], [col, 32]]) { g.fillStyle = st; g.beginPath(); g.moveTo(ex + Math.cos(an) * s * 0.6, ey + Math.sin(an) * s * 0.6); g.lineTo(ex + Math.cos(an + 2.4) * s, ey + Math.sin(an + 2.4) * s); g.lineTo(ex + Math.cos(an - 2.4) * s, ey + Math.sin(an - 2.4) * s); g.closePath(); g.fill(); }
}
// ---------------- frame-0 candidates (ember-charcoal stage): A = a shrunken patty sizzling in a cast-iron pan inside a dashed outline of its raw size, steam rising,
// fat drops sneaking off into the drippings, "BURGER / SHRANK?"; B = raw patty on a tray (113 g) vs cooked patty on a plate (83 g) on two scales, "¼ lb IN / 83 g OUT?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1300, 60, 540, 1200, 1450); bg.addColorStop(0, '#FFA05A'); bg.addColorStop(0.3, '#B5451F'); bg.addColorStop(0.66, '#3B160D'); bg.addColorStop(1, '#130807'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1300); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,214,170,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 12; i++) { const q = rng(990 + i), y = ((q() * 1500 - ph * (0.8 + q() * 1.2)) % 1500 + 1500) % 1500 + 450; softGlow(g, 60 + q() * 960 + Math.sin(ph * 0.03 + i) * 20, y, 8 + q() * 16, '255,170,90', 0.35); }
  const vg = g.createLinearGradient(0, 250, 0, 1000); vg.addColorStop(0, 'rgba(18,6,4,0.74)'); vg.addColorStop(1, 'rgba(18,6,4,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1300); /* darker field behind the headline */
  g.fillStyle = '#1E0C08'; g.beginPath(); g.ellipse(540, 1790, 880, 230, 0, 0, 7); g.fill();
}
const PAN0 = { x: 500, y: 1330, w: 860 }, PT0 = { x: 500, y: 1214, w: 430 }, GH0 = 560;
const blinkAt = (f, p, o = 0) => ((f + o) % p > p - 5 ? 1 : 0);
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, PAN0.x, PAN0.y + 140, 640, '255,130,50', 0.5);
  const q = still ? 0 : seg(f, E.quarter, E.quarter + 6) * (1 - seg(f, E.quarter + 22, E.quarter + 40)), plop = still ? 0 : seg(f, E.pan, E.pan + 16), wor = still ? 0 : seg(f, E.burger, E.burger + 8) * (1 - seg(f, E.burger + 30, E.burger + 50));
  skilletBack(g, PAN0.x, PAN0.y, PAN0.w, { pool: 0.6 + 0.12 * plop, f: ph });
  sizeGhost(g, PT0.x, PT0.y - 10, GH0, 0.9 + 0.1 * q, ph); softGlow(g, PT0.x, PT0.y - 40, GH0 * 0.7, '255,255,255', 0.22 * q);
  patty(g, PT0.x, PT0.y, PT0.w, { cook: 0.88, seed: 11, sizzle: 1, f: ph, face: { look: [-0.4 + 0.2 * wor, -0.8], blink: still ? 0 : blinkAt(f, 83, 20), mood: -0.7 - 0.2 * wor }, arms: [0.85 + 0.15 * Math.sin(ph * 0.35), 0.9 + 0.15 * Math.cos(ph * 0.3)] });
  // fat drops sneaking off into the drippings
  const drops = [0, 1, 2].map((k) => [((ph * 0.018 + k / 3 + 0.1) % 1), k % 2 ? 1 : -1]); /* the cover uses the f = 0 positions, so frame 0 = thumbnail below the headline */
  drops.forEach(([t, s], k) => { const x0 = PT0.x + s * (PT0.w * 0.42 - k * 30), y0 = PT0.y + 150 - k * 6, x1 = PT0.x + s * (PT0.w * 0.56 + k * 14), y1 = PAN0.y + 105 + k * 14, e = eio(t);
    fatDrop(g, lerp(x0, x1, e), lerp(y0, y1, e) - Math.sin(Math.PI * t) * 30, 30 - k * 3, { a: seg(t, 0, 0.1) * (1 - seg(t, 0.85, 1)), rot: s * 0.4 * (1 - e), face: { look: [s * 0.8, 0.2], mood: 0.6 } }); });
  // the plop on "pan": one drop falls into the pool
  if (!still && f >= E.into && f < E.pan + 18) { const t = seg(f, E.into, E.pan); fatDrop(g, PT0.x - 40, lerp(PT0.y + 60, PAN0.y + 140, t * t), 32, { a: 1 - seg(f, E.pan, E.pan + 3), face: { look: [0, 1], mood: 0.7 } }); ringPulse(g, PT0.x - 40, PAN0.y + 150, plop, 20, 120, '255,226,150'); }
  skilletFront(g, PAN0.x, PAN0.y, PAN0.w);
  // steam rising from the patty
  for (let k = 0; k < 5; k++) { const t = (ph * 0.011 + k / 5 + 0.1) % 1; steamPuff(g, PT0.x + (k - 2) * 70 + Math.sin(ph * 0.05 + k) * 18, PT0.y - 30 - t * 460, 52 + t * 70, 0.85 * Math.sin(Math.PI * Math.min(1, t * 1.3))); }
}
const SCB = { l: 300, r: 780, top: 1270, w: 340 };
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 560, '255,200,140', 0.3);
  drawScale(g, SCB.l, SCB.top, SCB.w, null, null, 0, true); scaleText(g, SCB.l, SCB.top, SCB.w, '113 g');
  drawScale(g, SCB.r, SCB.top, SCB.w, null, null, 0.6, true); scaleText(g, SCB.r, SCB.top, SCB.w, '83 g');
  trayBack(g, SCB.l, SCB.top - 58, 310); patty(g, SCB.l, SCB.top - 118, 250, { cook: 0, seed: 5, noShadow: true, face: { look: [0.6, -0.3], mood: 0.8 }, arms: [0.3, 0.9] }); trayFront(g, SCB.l, SCB.top - 58, 310, 1, false);
  plate(g, SCB.r, SCB.top - 40, 300); sizeGhost(g, SCB.r, SCB.top - 96, 250, 0.9); patty(g, SCB.r, SCB.top - 88, 205, { cook: 1, seed: 6, noShadow: true, sizzle: 0.6, f: ph, face: { look: [-0.6, -0.4], mood: -0.6 }, arms: [0.9, 0.7] });
  steamPuff(g, SCB.r - 20, SCB.top - 260, 70, 0.7); steamPuff(g, SCB.r + 40, SCB.top - 360, 90, 0.5);
  arrowCurve(g, SCB.l + 120, SCB.top - 250, SCB.r - 120, SCB.top - 250, [0, -110], 1, YELLOW);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['BURGER', 'SHRANK?'] : ['¼ lb IN', '83 g OUT?'], A = which === 'A';
  const px = big ? (A ? [184, 200] : [160, 176]) : (A ? [150, 166] : [136, 150]), ys = big ? (A ? [634, 822] : [614, 794]) : (A ? [614, 792] : [600, 774]), cx = big ? 530 : 540, mw = big ? 790 : 720;
  label(g, l1, cx, ys[0], px[0], WHITE, a, -0.03, mw); label(g, l2, cx, ys[1], px[1], YELLOW, a, -0.03, mw);
}

const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  kinetic(g, 'INTO THE PAN!', 540, 730, 124, YELLOW, seg(f, E.into, E.into + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 2)), f, E.into, -0.04, 630); /* drawn lower: the hook camera pushes in */
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-1600, 0, bounce(t)), squash(t)]; };
const count = (f, a, b, v) => Math.round(v * eo(seg(f, a, b)));

// ---------------- B: USDA, a quarter pound (113 g) raw -> an 83 g pan-broiled patty
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#FFF8EC', '#D9863A', f, 301, 540, 1000, cam); counter(g, 1440, '#F7DEC0');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6);
  g.save(); g.translate(540, 1340); g.scale(1.22, 1.22); g.translate(-540, -1340); /* props enlarged about the counter */
  drawScale(g, SCB.l, SCB.top, SCB.w, null, jit, seg(f, E.qlb, E.qlb + 6) * (1 - seg(f, E.hop, E.hop + 10)), true); scaleText(g, SCB.l, SCB.top, SCB.w, `${f >= E.hop + 4 ? 0 : count(f, E.trayLand + 2, E.trayLand + 22, 113)} g`);
  drawScale(g, SCB.r, SCB.top, SCB.w, null, jit, seg(f, E.k83, E.k83 + 6), true); scaleText(g, SCB.r, SCB.top, SCB.w, `${count(f, E.land2, E.k83, 83)} g`);
  // tray lands on the left scale with the raw patty
  const [dy, [sx, sy]] = landY(f, E.trayLand), wave = seg(f, E.raw, E.raw + 6) * (1 - seg(f, E.raw + 14, E.raw + 22));
  g.save(); g.translate(SCB.l, SCB.top + dy); g.scale(sx, sy); g.translate(-SCB.l, -SCB.top);
  trayBack(g, SCB.l, SCB.top - 58, 310);
  if (f < E.hop) patty(g, SCB.l, SCB.top - 118 - Math.sin(Math.PI * wave) * 16, 250, { cook: 0, seed: 5, noShadow: true, face: { look: [0.4, -0.5], blink: blinkAt(f, 91), mood: 0.8 }, arms: [0.3, 0.3 + 0.7 * wave + 0.15 * Math.sin(f * 0.6) * wave] });
  trayFront(g, SCB.l, SCB.top - 58, 310, seg(f, E.trayLand - 3, E.trayLand + 1), true); g.restore(); /* film + sticker appear as it lands */
  // the patty hops over, cooking and shrinking in mid-air, and lands on a plate on the right scale
  plate(g, SCB.r, SCB.top - 40, 300);
  if (f >= E.hop) { const t = seg(f, E.hop, E.land2), [x, y] = flight({ x: SCB.l, y: SCB.top - 118 }, { x: SCB.r, y: SCB.top - 88 }, eio(t), 300), [qx, qy] = squash(0.62 + 0.38 * seg(f, E.land2, E.land2 + 8)), ck = eio(seg(f, E.hop + 2, E.land2 - 2));
    if (t > 0.98) sizeGhost(g, SCB.r, SCB.top - 96, 250, seg(f, E.k83 + 4, E.k83 + 12) * endA, f);
    g.save(); g.translate(x, y + 60); g.scale(qx, qy); g.translate(-x, -(y + 60));
    patty(g, x, y, lerp(250, 205, ck), { cook: ck, seed: 5, noShadow: true, sizzle: Math.sin(Math.PI * t) + 0.4 * seg(f, E.land2, E.land2 + 10), f, face: { look: t < 1 ? [0.8, 0.2] : [-0.5, -0.4], blink: blinkAt(f, 79), mood: t < 1 ? 0.9 : -0.4 }, arms: [0.9, 0.9] }); g.restore();
    if (t > 0 && t < 1) { for (let k = 0; k < 3; k++) steamPuff(g, x - 40 + k * 40, y - 40 - 80 * t - k * 20, 40 + 30 * t, 0.7 * Math.sin(Math.PI * t)); burstFX(g, x, y, seg(f, E.hop + 4, E.hop + 18), 30, 160, 12, '255,190,120'); }
    if (t >= 1) for (let k = 0; k < 2; k++) { const u = ((f - E.land2) * 0.02 + k / 2) % 1; steamPuff(g, SCB.r - 30 + k * 60, SCB.top - 160 - u * 260, 40 + u * 50, 0.55 * Math.sin(Math.PI * u) * endA); } }
  g.restore();
  chip(g, 284, 980, 'RAW', '#C9485A', seg(f, E.qlb + 2, E.qlb + 10) * endA, 56); chip(g, 778, 980, 'COOKED', '#7A3F22', seg(f, E.land2, E.land2 + 8) * endA, 56);
  chip(g, 540, 1110, '−30 g', '#D8342A', seg(f, E.k83 + 16, E.k83 + 24) * endA, 58);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.qlb - 6, E.qlb)), -0.02, 720);
  label(g, '¼ lb RAW', 540, 650, 150, WHITE, seg(f, E.qlb, E.qlb + 8) * (1 - seg(f, E.k83 - 6, E.k83)), -0.02, 720);
  kinetic(g, '≈ 83 g', 540, 658, 180, YELLOW, seg(f, E.k83, E.k83 + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.k83, -0.03, 720);
  label(g, 'PAN-BROILED', 540, 812, 76, WHITE, seg(f, E.k83 + 6, E.k83 + 14) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), 0, 640);
}

// ---------------- C: in the pan: water steams off (≈ 24 g), about a third of the fat drips out (≈ 5 g)
const PAN2 = { x: 520, y: 1300, w: 900 }, PT2 = { x: 520, y: 1190, w: 450 };
function scenePan(g, f, jit, cam) {
  stage(g, f); softGlow(g, PAN2.x, PAN2.y + 120, 660, '255,130,50', 0.55);
  const wat = seg(f, E.water, E.water + 10), fatT = (k) => seg(f, E.fat + k * 6, E.fat + 22 + k * 6), endA = 1 - seg(f, E.whipCD - 2, E.whipCD + 6);
  const pool = 0.3 + 0.55 * seg(f, E.fat, E.fat + 50);
  skilletBack(g, PAN2.x, PAN2.y, PAN2.w, { pool, f });
  patty(g, PT2.x, PT2.y, PT2.w, { cook: lerp(0.75, 1, seg(f, E.whipBC, E.whipCD)), seed: 21, sizzle: 1, f, face: { look: f < E.third ? [0.2, -0.9] : [0.5, 0.7], blink: wat > 0.5 && f < E.third ? 0.6 : blinkAt(f, 87), mood: f < E.third ? 0.2 : -0.5 }, arms: [0.55 + 0.15 * Math.sin(f * 0.3), 0.55 + 0.15 * Math.cos(f * 0.3)] });
  // five fat drops (≈ 1 g each) slide off into the drippings
  for (let k = 0; k < 5; k++) { const t = fatT(k); if (t <= 0) continue; const s = k % 2 ? 1 : -1, x0 = PT2.x + s * (120 + k * 22), y0 = PT2.y + 120, x1 = PT2.x + s * (290 + (k >> 1) * 40), y1 = PAN2.y + 70 + (k % 3) * 26, e = eio(t);
    if (t < 1) fatDrop(g, lerp(x0, x1, e), lerp(y0, y1, e) - Math.sin(Math.PI * t) * 60, 30, { rot: s * 0.5 * (1 - e), face: { look: [s * 0.8, 0.4], mood: 0.7 } });
    else { fatDrop(g, x1, y1 + 6, 26, { face: { look: [0, -0.6], mood: 0.8, blink: blinkAt(f, 70, k * 13) } }); ringPulse(g, x1, y1 + 14, seg(f, E.fat + 22 + k * 6, E.fat + 36 + k * 6), 10, 70, '255,226,150'); } }
  skilletFront(g, PAN2.x, PAN2.y, PAN2.w);
  // steam: water cooking off
  for (let k = 0; k < 7; k++) { const t = (f * 0.014 + k / 7) % 1; steamPuff(g, PT2.x + (k - 3) * 60 + Math.sin(f * 0.05 + k) * 22, PT2.y - 30 - t * 420, 50 + t * 80, (0.35 + 0.55 * wat) * Math.sin(Math.PI * Math.min(1, t * 1.25))); }
  chip(g, 800, 880, '≈ 24 g', '#2F6FD0', seg(f, E.water + 18, E.water + 26) * endA, 60);
  chip(g, 250, 1000, '≈ 5 g', '#C77A10', seg(f, E.drips + 14, E.drips + 22) * endA, 60);
  label(g, 'WATER', 540, 650, 150, WHITE, wat * (1 - seg(f, E.third - 6, E.third)), -0.02, 720);
  kinetic(g, '⅓ OF THE FAT', 540, 655, 140, YELLOW, seg(f, E.third, E.third + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.third, -0.03, 720);
  label(g, 'DRIPS OUT', 540, 812, 80, WHITE, seg(f, E.drips, E.drips + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), 0, 640);
}

// ---------------- D: per 100 g (215 -> 232 kcal) vs per patty (≈ 240 -> ≈ 190 kcal; 1 block = 10 kcal, 5 blocks end in the pan)
const BL = (k) => { const r = Math.floor(k / 4), c = k % 4; return [435 + c * 70, 1225 - r * 70]; };
const FALL = [23, 22, 21, 20, 19]; /* the top row and one more: 5 blocks ≈ 50 kcal */
function sceneCal(g, f, jit, cam) {
  bgScene(g, '#F6F2FF', '#7B5BD6', f, 341, 540, 1000, cam); counter(g, 1450, '#E3DBFB');
  const out1 = eio(seg(f, E.patty - 10, E.patty + 6)), in2 = eo(seg(f, E.patty - 4, E.patty + 10)), endA = 1 - seg(f, E.whipDE - 2, E.whipDE + 6);
  // part 1: 100 g of each on two scales
  if (out1 < 1) { g.save(); g.globalAlpha *= 1 - clamp(out1 * 1.6); g.translate(540, 1150); g.scale(1 - 0.18 * out1, 1 - 0.18 * out1); g.translate(-540, -1150); /* fades and shrinks in place */
    for (const [x, ck, v, nm, seed] of [[SCB.l, 0, 215, 'RAW', 31], [SCB.r, 1, 232, 'COOKED', 32]]) {
      const hi = ck ? seg(f, E.cooked, E.cooked + 6) : 0, sx = ck ? 800 : 270;
      g.save(); g.translate(540, 1340); g.scale(1.22, 1.22); g.translate(-540, -1340);
      drawScale(g, x, SCB.top, SCB.w, null, jit, hi, true); scaleText(g, x, SCB.top, SCB.w, '100 g');
      const bob = Math.sin(f * 0.16 + seed) * 6, sw = 0.12 * Math.sin(f * 0.22 + seed); /* idle breathing so the hold never freezes */
      patty(g, x, SCB.top - 62 - Math.max(0, bob), ck ? 190 : 205, { cook: ck, seed, noShadow: true, squish: [1 + 0.012 * bob / 6, 1 - 0.012 * bob / 6], face: { look: [ck ? -0.5 : 0.5, -0.4 + 0.2 * Math.sin(f * 0.07 + seed)], blink: blinkAt(f, 47, seed), mood: ck ? 0.7 * hi : 0.5 }, arms: [0.3 + 0.6 * hi + sw, 0.3 + 0.6 * hi - sw] }); g.restore();
      chip(g, sx, 1065, nm, ck ? '#7A3F22' : '#C9485A', seg(f, E.p100 + 4, E.p100 + 12), 54);
      chip(g, sx, 930, `${v} kcal`, ck ? '#D8342A' : INK, seg(f, E.more - 2 + ck * 6, E.more + 6 + ck * 6), 58); }
    label(g, '↑', 800, 842, 96, '#3BD16F', seg(f, E.more + 8, E.more + 16), 0, 200); g.restore(); }
  label(g, 'PER 100 g', 540, 650, 150, WHITE, seg(f, E.p100, E.p100 + 8) * (1 - seg(f, E.patty - 6, E.patty)), -0.02, 720);
  // part 2: one patty on a plate with its kcal blocks
  if (in2 > 0) { g.save(); g.globalAlpha *= clamp(in2 * 1.5); g.translate(0, (1 - in2) * 380);
    const ck = eio(seg(f, E.cook, E.cook + 26)), glow240 = seg(f, E.k240, E.k240 + 6) * (1 - seg(f, E.k240 + 14, E.k240 + 40));
    skilletBack(g, 885, 1430, 290, { pool: 0.3 + 0.5 * seg(f, E.cook + 8, E.cook + 40), f, handle: false });
    plate(g, 540, 1330, 400); patty(g, 540, 1262, lerp(300, 255, ck), { cook: ck, seed: 33, noShadow: true, sizzle: Math.sin(Math.PI * seg(f, E.cook, E.cook + 30)), f, face: { look: f < E.cook ? [0, -0.8] : [0.7, 0.5], blink: blinkAt(f, 89), mood: f < E.cook ? 0.5 : 0.2 }, arms: [0.4, 0.4 + 0.4 * ck] });
    for (let k = 0; k < 24; k++) { const l = E.stack + k * 0.8, t = seg(f, l, l + 8); if (t <= 0) continue; let [x, y] = BL(k); const fi = FALL.indexOf(k);
      if (fi >= 0) { const u = seg(f, E.cook + 4 + fi * 4, E.cook + 22 + fi * 4); if (u >= 1) { const [px, py] = [835 + fi * 25, 1418 + (fi % 2) * 12]; kcalBlock(g, px, py, 44, endA, seg(f, E.k190, E.k190 + 6) * (1 - seg(f, E.k190 + 20, E.k190 + 40))); continue; }
        if (u > 0) { const [fx, fy] = flight({ x, y }, { x: 835 + fi * 25, y: 1418 + (fi % 2) * 12 }, eio(u), 120); g.save(); g.translate(fx, fy); g.rotate(u * 4); kcalBlock(g, 0, 0, lerp(62, 44, u), 1); g.restore(); continue; } }
      const [qx, qy] = squash(0.62 + 0.38 * seg(f, l + 6, l + 12)); g.save(); g.translate(x, lerp(y - 300, y, eo(t)) + 31); g.scale(qx, qy); kcalBlock(g, 0, -31, 62, 1, glow240 + (fi < 0 ? seg(f, E.k190, E.k190 + 6) * (1 - seg(f, E.k190 + 20, E.k190 + 40)) : 0)); g.restore(); }
    skilletFront(g, 885, 1430, 290);
    kcalBlock(g, 150, 1000, 46, seg(f, E.stack + 4, E.stack + 12)); label(g, '= 10 kcal', 285, 1017, 46, WHITE, seg(f, E.stack + 6, E.stack + 14), 0, 240);
    g.restore(); }
  label(g, 'PER PATTY', 540, 650, 150, WHITE, seg(f, E.patty, E.patty + 8) * (1 - seg(f, E.k240 - 6, E.k240)), -0.02, 720);
  kinetic(g, '≈ 240 kcal', 540, 658, 160, WHITE, seg(f, E.k240, E.k240 + 8) * (1 - seg(f, E.k190 - 6, E.k190)), f, E.k240, -0.03, 720);
  kinetic(g, '≈ 190 kcal', 540, 658, 160, YELLOW, seg(f, E.k190, E.k190 + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.k190, -0.03, 720);
  label(g, 'RAW', 540, 800, 64, '#FFC2C8', seg(f, E.k240 + 4, E.k240 + 10) * (1 - seg(f, E.k190 - 6, E.k190)), 0, 400);
  label(g, 'COOKED PATTY', 540, 800, 64, '#FFE6C4', seg(f, E.k190 + 4, E.k190 + 10) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), 0, 600);
}

// ---------------- E: protein, 21.0 g raw quarter pound vs 20.4 g in the patty
function sceneProt(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1250, 520, '255,200,140', 0.3);
  const endA = 1 - seg(f, E.whipEF - 2, E.whipEF + 6), st = seg(f, E.stays, E.stays + 10), barT = (i) => seg(f, E.prot + 2 + i * 5, E.prot + 22 + i * 5);
  [[420, 21.0, '¼ lb RAW'], [660, 20.4, 'PATTY']].forEach(([x, v, nm], i) => { const t = barT(i); if (t <= 0) return; pBar(g, x, 1356, v * 15, 130, t);
    label(g, `${v.toFixed(1)} g`, x, 1356 - v * 15 * eo(t) - 30, 60, '#FFB08A', seg(t, 0.5, 1) * endA, 0, 190); label(g, nm, x, 1412, 48, WHITE, seg(t, 0.2, 0.6) * endA, 0, 220); });
  const hop = (i) => Math.sin(Math.PI * seg(f, E.stays + i * 4, E.stays + 16 + i * 4)) * 40;
  patty(g, 210, 1250 - hop(0), 210, { cook: 0, seed: 41, face: { look: [0.6, -0.3], blink: blinkAt(f, 81), mood: 0.4 + 0.5 * st }, arms: [0.5 + 0.5 * st, 0.95] });
  patty(g, 875, 1262 - hop(1), 180, { cook: 1, seed: 42, face: { look: [-0.6, -0.3], blink: blinkAt(f, 93, 30), mood: 0.4 + 0.5 * st }, arms: [0.95, 0.5 + 0.5 * st] });
  for (let i = 0; i < 6; i++) { const q = rng(660 + i); sparkle(g, 150 + q() * 780, 880 + q() * 160, 9 + q() * 8, st * Math.abs(Math.sin(f * 0.18 + i))); }
  label(g, 'PROTEIN', 540, 650, 150, '#FFB08A', seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.whipEF - 4, E.whipEF + 4)), -0.02, 720);
  kinetic(g, 'NEARLY ALL STAYS ✓', 540, 812, 84, YELLOW, seg(f, E.stays, E.stays + 8) * (1 - seg(f, E.whipEF - 4, E.whipEF + 4)), f, E.stays, -0.02, 700);
}

// ---------------- F: payoff: the raw package counts ≈ 240 kcal; the patty is ≈ 190; ≈ 50 kcal stays in the pan
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1300, 560, '255,170,100', 0.35);
  const pf = seg(f, E.panFat, E.panFat + 10), arr = eio(seg(f, E.count2, E.count2 + 22));
  skilletBack(g, 540, 1395, 560, { pool: 0.75, f, handle: false });
  for (let k = 0; k < 3; k++) fatDrop(g, 440 + k * 100, 1430 + (k % 2) * 18 - Math.sin(Math.PI * seg(f, E.panFat + k * 4, E.panFat + 14 + k * 4)) * 34, 24, { face: { look: [0, -0.7], mood: 0.8, blink: blinkAt(f, 77, k * 17) } });
  skilletFront(g, 540, 1395, 560);
  trayBack(g, 290, 1080, 330); patty(g, 290, 1020, 260, { cook: 0, seed: 51, noShadow: true, face: { look: [0.5, 0.5], blink: blinkAt(f, 85), mood: 0.4 }, arms: [0.3, 0.3] }); trayFront(g, 290, 1080, 330, 1, true);
  plate(g, 790, 1100, 300); patty(g, 790, 1046, 210, { cook: 1, seed: 52, noShadow: true, face: { look: [-0.5, 0.4], blink: blinkAt(f, 95, 40), mood: 0.5 + 0.4 * pf }, arms: [0.3, 0.3 + 0.6 * pf] });
  chip(g, 290, 880, '≈ 240 kcal', INK, seg(f, E.pkg + 8, E.pkg + 16), 54); chip(g, 790, 900, '≈ 190 kcal', '#7A3F22', seg(f, E.pkg + 14, E.pkg + 22), 54);
  arrowCurve(g, 300, 1200, 470, 1360, [-60, 40], arr, YELLOW);
  if (pf > 0) { softGlow(g, 540, 1420, 300, '255,220,120', 0.5 * pf * (1 - seg(f, E.panFat + 20, E.panFat + 50)) + 0.15); }
  chip(g, 640, 1300, '≈ 50 kcal', '#C77A10', pf, 56);
  label(g, 'RAW PACKAGE', 540, 650, 140, WHITE, seg(f, E.pkg, E.pkg + 8) * (1 - seg(f, E.panFat - 6, E.panFat)), -0.02, 720);
  kinetic(g, 'LEFT IN THE PAN', 540, 655, 130, YELLOW, pf * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.panFat, -0.03, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, E.whipEF + 12], [E.whipEF, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.into + 6)); z *= 1 + 0.06 * p; cx -= 20 * p; cy += 60 * p; }
  const kicks = [E.into, E.k83, E.third, E.k240, E.k190, E.stays, E.panFat].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.trayLand + 1, 8), shake(f, E.land2 + 1, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: an ember square wipe; the raw and the cooked patty high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFA05A'); gr.addColorStop(0.45, '#B5451F'); gr.addColorStop(1, '#170A08'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,214,170,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1040, pop);
  patty(g, lerp(300, 345, hi5), my + Math.sin(f * 0.13) * 8, 330, { cook: 0, seed: 61, face: { look: [0.6, -0.2], mood: 1, blink: blinkAt(f, 89) }, arms: [0.2, 0.6 + 0.5 * hi5] });
  patty(g, lerp(780, 735, hi5), my + 10 + Math.sin(f * 0.13 + 1) * 8, 285, { cook: 1, seed: 62, face: { look: [-0.6, -0.2], mood: 1, blink: blinkAt(f, 97) }, arms: [0.6 + 0.5 * hi5, 0.2] });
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
// ---------------- compositor: whip, zoom-dive into the patty, vertical whip, whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, scenePan, sceneCal, sceneProt, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive', x: SCB.r, y: SCB.top - 90, col: '#FFB070' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }, { at: E.whipEF, d: 12, type: 'whip' }];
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
