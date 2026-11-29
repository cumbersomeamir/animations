// CalMeter English 30 s english-26 (batch 26, 2026-11-29): mushrooms and UV light, "MUSHROOMS SUNBATHE?".
// The requested "why a handful of raisins packs more sugar than the same weight of grapes" is english-08 (raisins vs grapes, the same 30 g, drying
// concentrates sugar) and raisins returned in english-17 (watermelon vs raisins); batch 25 was apple peel fibre. So an unrelated same-genre question
// with a different setting and mechanism was chosen: UV light raises a mushroom's vitamin D.
// USDA SR Legacy FDC 169255 portabella raw 0.3 ug vitamin D / 100 g; FDC 170143 portabella exposed to UV light, raw 28.4 ug; one cap 84 g -> 23.9 ug
// = 119 % of the 20 ug US Daily Value (21 CFR 101.9). MedlinePlus Vitamin D: store mushrooms exposed to UV light have more vitamin D; it helps absorb calcium.
// Beach (frame 0 = thumbnail): a portabella sunbathes in shades, UV beams make vitamin-D tokens burst from its cap -> whip to a UV studio: 100 g regular
// (a 0.3 token sliver under a magnifier) vs 100 g after UV (a tower of 28 tokens), "~100x" -> dive into the tower: tokens unlock gates in the gut wall
// and calcium passes into the blood -> sunburst wipe to a picnic: one 84 g cap inside a sun ring that fills past a whole day -> sunrise CTA.
// Shared engine from english-20..25 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whip/dive). Original Canvas2D.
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
// ---------------- mushroom parts (original drawings)
const CAP = '#8B5A3C', CAP_D = '#5A3620', CAP_L = '#C08A66', STEMC = '#F6EAD6', STEMC_D = '#D8C19D', GILL = '#6B4A35', GOLD = '#FFC93A', GOLD_D = '#C98A0A', UVC = '170,110,255';
function capPath(g, s) { g.beginPath(); g.moveTo(-1.28 * s, -1.02 * s); g.bezierCurveTo(-1.26 * s, -2.08 * s, 1.26 * s, -2.08 * s, 1.28 * s, -1.02 * s); g.quadraticCurveTo(0, -0.84 * s, -1.28 * s, -1.02 * s); g.closePath(); }
function mushroomM(g, x, y, s, rot, f, o = {}) {
  /* the portabella mascot: origin at the stem base; the stem rises to the gills at -1.0 s, the domed cap tops out near -1.85 s; the face sits on the stem.
     o.white = a pale button mushroom; o.glow = golden vitamin-D glow; o.uv = violet rim light; o.shades 0..1 sunglasses (o.lift pushes them up onto the cap rim); o.arms [l, r] or o.relax (hands behind the cap) */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  const cap = o.white ? '#F3EEE6' : CAP, capD = o.white ? '#C9BEAE' : CAP_D, capL = o.white ? '#FFFFFF' : CAP_L, sw = s * 0.4;
  if (o.glow) softGlow(g, 0, -s * 1.35, s * 1.7, '255,214,90', 0.6 * o.glow);
  const arm = (sd, hx, hy) => { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.06; g.beginPath(); g.moveTo(sd * sw * 0.95, -s * 0.5); g.quadraticCurveTo(sd * (sw + s * 0.35), -s * 0.45, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, s * 0.075, 0, 7); g.fill(); g.lineWidth = s * 0.02; g.stroke(); };
  if (o.relax) for (const sd of [-1, 1]) arm(sd, sd * s * 0.5, -s * 1.05);
  else if (o.arms) [-1, 1].forEach((sd, i) => arm(sd, sd * (sw + s * 0.42), lerp(-s * 0.15, -s * 1.05, o.arms[i])));
  const stem = () => { g.beginPath(); g.moveTo(-sw, 0); g.quadraticCurveTo(-sw * 1.12, -s * 0.5, -sw * 0.82, -s * 1.02); g.lineTo(sw * 0.82, -s * 1.02); g.quadraticCurveTo(sw * 1.12, -s * 0.5, sw, 0); g.quadraticCurveTo(0, s * 0.08, -sw, 0); g.closePath(); };
  stem(); const sg = g.createLinearGradient(-sw, 0, sw, 0); sg.addColorStop(0, '#FFFBF2'); sg.addColorStop(0.6, STEMC); sg.addColorStop(1, STEMC_D); g.fillStyle = sg; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.03); g.lineJoin = 'round'; g.stroke();
  faceOn(g, 0, -s * 0.56, s * 0.095, o);
  if (o.shades > 0) { const dy = -s * 0.56 - (o.lift ?? 0) * s * 0.3; g.save(); g.globalAlpha *= clamp(o.shades); g.fillStyle = '#1A1A2E'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.02;
    for (const sd of [-1, 1]) { g.beginPath(); g.roundRect(sd * s * 0.119 - s * 0.1, dy - s * 0.072, s * 0.2, s * 0.144, s * 0.05); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(sd * s * 0.119 - s * 0.035, dy - s * 0.03, s * 0.03, s * 0.015, -0.4, 0, 7); g.fill(); g.fillStyle = '#1A1A2E'; }
    g.beginPath(); g.moveTo(-s * 0.02, dy - s * 0.02); g.lineTo(s * 0.02, dy - s * 0.02); g.stroke(); g.restore(); }
  // gills under the cap, then the dome
  g.fillStyle = o.white ? '#E9DFCF' : GILL; g.beginPath(); g.ellipse(0, -s * 1.0, s * 1.24, s * 0.2, 0, 0, 7); g.fill(); g.strokeStyle = o.white ? 'rgba(150,130,100,0.5)' : 'rgba(255,220,190,0.35)'; g.lineWidth = Math.max(1.5, s * 0.012);
  for (let k = -9; k <= 9; k++) { g.beginPath(); g.moveTo(0, -s * 1.0); g.lineTo((k / 9) * s * 1.18, -s * 1.0 + Math.sqrt(Math.max(0, 1 - (k / 9) ** 2)) * s * 0.18); g.stroke(); }
  capPath(g, s); const cg = g.createRadialGradient(-s * 0.4, -s * 1.7, s * 0.1, 0, -s * 1.35, s * 1.5); cg.addColorStop(0, capL); cg.addColorStop(0.55, cap); cg.addColorStop(1, capD); g.fillStyle = cg; g.fill();
  g.save(); capPath(g, s); g.clip(); const q = rng(o.seed ?? 4); g.fillStyle = o.white ? 'rgba(200,185,160,0.45)' : 'rgba(255,230,200,0.22)'; for (let i = 0; i < 22; i++) { g.beginPath(); g.ellipse((q() - 0.5) * 2.2 * s, -s * (1.15 + q() * 0.75), s * (0.03 + q() * 0.04), s * 0.02, q() * 3, 0, 7); g.fill(); }
  if (o.glow) { const gg = g.createLinearGradient(0, -s * 2, 0, -s * 1); gg.addColorStop(0, `rgba(255,214,90,${0.55 * o.glow})`); gg.addColorStop(1, 'rgba(255,214,90,0)'); g.fillStyle = gg; g.fillRect(-1.4 * s, -2.1 * s, 2.8 * s, 1.2 * s); }
  g.fillStyle = 'rgba(255,255,255,0.32)'; g.beginPath(); g.ellipse(-s * 0.55, -s * 1.62, s * 0.32, s * 0.11, -0.35, 0, 7); g.fill(); g.restore();
  capPath(g, s); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, s * 0.035); g.stroke();
  if (o.uv > 0) { capPath(g, s); g.strokeStyle = `rgba(${UVC},${0.9 * o.uv})`; g.lineWidth = s * 0.05; g.stroke(); }
  g.restore();
}
function dGlyph(g, x, y, h, col) { /* a drawn letter D (a shape, not logged text) */ g.save(); g.translate(x, y); g.fillStyle = col; g.beginPath(); g.moveTo(-h * 0.32, -h / 2); g.lineTo(-h * 0.02, -h / 2); g.arc(-h * 0.02, 0, h / 2, -Math.PI / 2, Math.PI / 2); g.lineTo(-h * 0.32, h / 2); g.closePath(); g.moveTo(-h * 0.14, -h * 0.3); g.lineTo(-h * 0.14, h * 0.3); g.lineTo(-h * 0.02, h * 0.3); g.arc(-h * 0.02, 0, h * 0.3, Math.PI / 2, -Math.PI / 2, true); g.closePath(); g.fill('evenodd'); g.restore(); }
function token(g, x, y, r, f, o = {}) {
  /* a golden vitamin-D token (coin seen at an angle); o.edge = thickness; o.frac < 1 draws only a wedge (a fraction of a token) */
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); const ry = r * (o.tilt ?? 0.32), th = o.edge ?? r * 0.18, fr = o.frac ?? 1;
  if (fr < 1) { const a0 = -Math.PI / 2, a1 = a0 + fr * Math.PI * 2; g.fillStyle = GOLD_D; g.beginPath(); g.moveTo(0, th); g.ellipse(0, th, r, ry, 0, a0, a1); g.closePath(); g.fill(); g.fillStyle = GOLD; g.beginPath(); g.moveTo(0, 0); g.ellipse(0, 0, r, ry, 0, a0, a1); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.07); g.stroke(); g.restore(); return; }
  g.fillStyle = GOLD_D; g.beginPath(); g.ellipse(0, th, r, ry, 0, 0, Math.PI); g.lineTo(-r, 0); g.ellipse(0, 0, r, ry, 0, Math.PI, 0, true); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.07); g.stroke();
  const tg = g.createLinearGradient(-r, -ry, r, ry); tg.addColorStop(0, '#FFE58A'); tg.addColorStop(1, GOLD); g.fillStyle = tg; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.fill(); g.stroke();
  if (o.face !== false) { g.save(); g.scale(1, (ry / r) * 1.6); dGlyph(g, 0, 0, r * 0.9, GOLD_D); g.restore(); }
  const sh = ((f * 0.03 + (o.seed ?? 0)) % 1); g.save(); g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.clip(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(lerp(-r * 1.4, r * 1.4, sh), -ry, r * 0.18, ry * 2); g.restore();
  g.restore();
}
function coinFace(g, x, y, r, f, rot = 0) { /* a token seen face-on (flying / spinning): squash with rot */ g.save(); g.translate(x, y); g.scale(Math.max(0.15, Math.abs(Math.cos(rot))), 1); g.fillStyle = GOLD; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.12); g.stroke(); g.strokeStyle = GOLD_D; g.lineWidth = Math.max(1.5, r * 0.08); g.beginPath(); g.arc(0, 0, r * 0.78, 0, 7); g.stroke(); dGlyph(g, 0, 0, r * 1.0, GOLD_D); g.restore(); softGlow(g, x, y, r * 2.2, '255,214,90', 0.35); }
function uvRays(g, x0, y0, x1, y1, a, f, n = 3) { /* violet zig-zag UV beams from (x0, y0) to (x1, y1) */ if (a <= 0) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 70, pts = []; const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; for (let i = 0; i <= 14; i++) { const u = i / 14, z = (i % 2 ? 1 : -1) * 18 * Math.sin(Math.PI * u); pts.push([x0 + dx * u + nx * (off * u + z) , y0 + dy * u + ny * (off * u + z)]); }
    const vis = Math.floor(((f * 0.9 + k * 5) % 15)); g.strokeStyle = `rgba(${UVC},0.35)`; g.lineWidth = 26; poly(g, pts, false); g.stroke(); g.strokeStyle = '#C9A2FF'; g.lineWidth = 9; poly(g, pts, false); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; poly(g, pts.slice(0, Math.max(2, vis)), false); g.stroke(); }
  g.restore(); }
function magnifier(g, x, y, r, f, inner) { g.save(); g.translate(x, y); g.rotate(Math.sin(f * 0.05) * 0.05); g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = r * 0.24; g.beginPath(); g.moveTo(r * 0.7, r * 0.7); g.lineTo(r * 1.45, r * 1.45); g.stroke(); g.strokeStyle = '#8A5A33'; g.lineWidth = r * 0.15; g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); g.fillStyle = 'rgba(230,245,255,0.9)'; g.fillRect(-r, -r, 2 * r, 2 * r); inner(g); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-r * 0.35, -r * 0.4, r * 0.35, r * 0.15, -0.6, 0, 7); g.fill(); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = r * 0.14; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); g.strokeStyle = '#D9DEE3'; g.lineWidth = r * 0.07; g.stroke(); g.restore(); }

// ---------------- A: the beach (frame 0 = thumbnail): a portabella sunbathes in shades; a pale friend hides under a parasol; "MUSHROOMS SUNBATHE?"; UV light boosts its vitamin D
const MB = { x: 420, y: 1452, s: 232 };
function beachComposition(g, f, still = false) {
  const ph = still ? 0 : f;
  const sky = g.createLinearGradient(0, 0, 0, 1160); sky.addColorStop(0, '#5EC4FF'); sky.addColorStop(1, '#D4F3FF'); g.fillStyle = sky; g.fillRect(-300, -300, W + 600, 1500);
  const sx = 540, sy = 170; g.save(); g.translate(sx, sy); g.rotate(ph * 0.004); g.fillStyle = 'rgba(255,250,200,0.22)'; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1500, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  softGlow(g, sx, sy, 300, '255,240,160', 0.7); g.fillStyle = '#FFE14D'; g.beginPath(); g.arc(sx, sy, 105, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(sx - 34, sy - 36, 34, 18, -0.5, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { const cx = ((i * 420 + ph * (0.5 + i * 0.2)) % 1500) - 200, cy = 880 + i * 70; g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(cx, cy, 46, 0, 7); g.arc(cx + 50, cy - 18, 58, 0, 7); g.arc(cx + 110, cy, 44, 0, 7); g.fill(); }
  const sea = g.createLinearGradient(0, 1150, 0, 1270); sea.addColorStop(0, '#2E9BE6'); sea.addColorStop(1, '#5CC8F2'); g.fillStyle = sea; g.fillRect(-300, 1150, W + 600, 130);
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = -40; x <= W + 40; x += 20) { const y = 1175 + k * 30 + Math.sin(x * 0.03 + ph * 0.12 + k) * 5; x === -40 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  const sand = g.createLinearGradient(0, 1260, 0, H); sand.addColorStop(0, '#FFE2A6'); sand.addColorStop(1, '#F2C27A'); g.fillStyle = sand; g.beginPath(); g.moveTo(-300, 1280); for (let x = -300; x <= W + 300; x += 30) g.lineTo(x, 1270 + Math.sin(x * 0.01 + ph * 0.06) * 8); g.lineTo(W + 300, H + 300); g.lineTo(-300, H + 300); g.closePath(); g.fill();
  const q = rng(55); g.fillStyle = 'rgba(190,140,70,0.35)'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(q() * W, 1300 + q() * 620, 2 + q() * 3, 0, 7); g.fill(); }
  // parasol + the pale friend in the shade (right)
  g.fillStyle = 'rgba(150,100,40,0.25)'; g.beginPath(); g.ellipse(830, 1480, 190, 36, 0, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 12; g.beginPath(); g.moveTo(860, 1490); g.lineTo(800, 1080); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.stroke();
  g.save(); g.translate(800, 1080); g.rotate(-0.15); for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#FFFFFF' : '#FF5A5F'; g.beginPath(); g.moveTo(0, -40); g.lineTo(-230 + k * 76.7, 40); g.lineTo(-230 + (k + 1) * 76.7, 40); g.closePath(); g.fill(); } g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-230, 40); g.lineTo(0, -40); g.lineTo(230, 40); g.stroke(); g.beginPath(); for (let k = 0; k <= 6; k++) { const x = -230 + k * 76.7; k ? g.quadraticCurveTo(x - 38, 60, x, 40) : g.moveTo(x, 40); } g.stroke(); g.restore();
  mushroomM(g, 850, 1478, 112, 0.04 * Math.sin(ph * 0.05), ph, { white: true, look: [-0.7, -0.2], mood: -0.3, arms: [0.1, 0.2], blink: still ? 0 : Math.max(0, 1 - Math.abs(f - 40) / 3), seed: 9 });
  // towel + the sunbathing portabella
  g.save(); g.translate(MB.x, MB.y + 6); g.transform(1, 0, -0.35, 1, 0, 0); for (let k = 0; k < 7; k++) { g.fillStyle = k % 2 ? '#FFFFFF' : '#2BB3A3'; g.fillRect(-270 + k * 77, -40, 77, 120); } g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(-270, -40, 539, 120); g.restore();
  const uv = still ? 0 : seg(f, E.uv1, E.uv1 + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 4)), boost = still ? 0 : seg(f, E.boost, E.boost + 20);
  const wink = still ? 0 : seg(f, E.wink, E.wink + 6) * (1 - seg(f, E.uv1 - 6, E.uv1)), shake2 = still ? 0 : seg(f, E.wink + 4, E.wink + 30) * (1 - seg(f, E.wink + 30, E.wink + 36));
  mushroomM(g, MB.x, MB.y, MB.s, -0.06 + Math.sin(ph * 0.05) * 0.02 + Math.sin(f * 0.6) * 0.05 * shake2, ph, { relax: f < E.uv1 || still, arms: [0.95, 0.95], shades: 1, lift: wink, look: [0.4, -0.3], mood: wink > 0.5 ? 1 : boost > 0 ? 1 : 0.6, glow: boost * (0.8 + 0.2 * Math.sin(f * 0.3)), uv, seed: 3 });
  if (uv > 0) uvRays(g, sx, sy + 90, MB.x + 40, MB.y - MB.s * 1.78, uv, f, 3);
  if (boost > 0) { burstFX(g, MB.x, MB.y - MB.s * 1.7, seg(f, E.boost, E.boost + 14), 60, 260, 16, '255,230,140');
    for (let i = 0; i < 12; i++) { const q2 = rng(300 + i), t = seg(f, E.boost + i * 2, E.boost + i * 2 + 26); if (t <= 0) continue; const a = -Math.PI / 2 + (q2() - 0.5) * 2.2; const r = lerp(40, 330 + q2() * 120, eo(t)); coinFace(g, MB.x + Math.cos(a) * r, MB.y - MB.s * 1.6 + Math.sin(a) * r * 0.8, 46, f, f * 0.25 + i); } }
  // foreground: beach ball + shells (depth)
  g.save(); g.translate(120, 1700 + Math.sin(ph * 0.08) * 6); g.rotate(ph * 0.01); for (let k = 0; k < 6; k++) { g.fillStyle = ['#FF5A5F', '#FFFFFF', '#FFD84D', '#FFFFFF', '#2BB3A3', '#FFFFFF'][k]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 110, (k / 6) * 6.283, ((k + 1) / 6) * 6.283); g.closePath(); g.fill(); } g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 110, 0, 7); g.stroke(); g.restore();
  for (const [x, y, r] of [[700, 1720, 26], [960, 1640, 20]]) { g.fillStyle = '#FFB4A8'; g.beginPath(); g.arc(x, y, r, Math.PI, 0); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); }
}
function sceneBeach(g, f, jit) { beachComposition(g, f); }
function beachWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); label(g, 'MUSHROOMS', 540, 640, 150, WHITE, a, -0.03, 750); label(g, 'SUNBATHE?', 540, 790, 150, YELLOW, a, -0.03, 750); g.restore(); }

// ---------------- B: the UV studio: 100 g regular vs 100 g after UV; a token sliver (0.3 µg) vs a tower of 28 tokens (28.4 µg)
const LM = { x: 290, y: 1290, s: 160 }, RM = { x: 770, y: 1290, s: 160 };
function sceneStudio(g, f, jit, cam) {
  const uvOn = seg(f, E.uvOn, E.uvOn + 3) * (0.85 + 0.15 * Math.sin(f * 0.9)) * (f < E.uvOn + 8 ? (f % 4 < 2 ? 1 : 0.4) : 1);
  bgScene(g, mix('#4B3A92', '#6A4FC8', uvOn * 0.6), '#140C38', f, 61, 540, 1000, cam);
  g.fillStyle = '#21184F'; g.fillRect(-300, 1360, W + 600, 700); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let k = 0; k < 6; k++) g.fillRect(-300, 1390 + k * 70, W + 600, 4);
  // left spot (plain light)
  g.save(); g.globalAlpha = 0.14; g.fillStyle = '#FFF8D8'; g.beginPath(); g.moveTo(LM.x - 50, 380); g.lineTo(LM.x + 50, 380); g.lineTo(LM.x + 230, 1380); g.lineTo(LM.x - 230, 1380); g.closePath(); g.fill(); g.restore();
  // the UV lamp (upper right) and its violet cone over the right mushroom
  g.save(); g.translate(980, 700); g.rotate(0.62); if (uvOn > 0) { g.save(); g.globalAlpha = 0.5 * uvOn; const cg = g.createLinearGradient(0, 0, 0, 900); cg.addColorStop(0, 'rgba(190,140,255,1)'); cg.addColorStop(1, 'rgba(190,140,255,0)'); g.fillStyle = cg; g.beginPath(); g.moveTo(-90, 30); g.lineTo(90, 30); g.lineTo(380, 900); g.lineTo(-380, 900); g.closePath(); g.fill(); g.restore(); }
  g.fillStyle = '#3A3550'; g.beginPath(); g.roundRect(-120, -40, 240, 70, 16); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.fillStyle = uvOn > 0 ? '#E7D6FF' : '#6C6390'; g.beginPath(); g.roundRect(-100, 18, 200, 22, 10); g.fill(); g.stroke(); if (uvOn > 0) softGlow(g, 0, 30, 160, UVC, 0.8 * uvOn); g.restore();
  for (const [M, uvm] of [[LM, 0], [RM, uvOn]]) { softShadow(g, M.x, M.y + 16, 200, 24, 0.3); g.fillStyle = '#F5F2EC'; g.beginPath(); g.ellipse(M.x, M.y + 10, 200, 40, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.fillStyle = 'rgba(0,0,0,0.06)'; g.beginPath(); g.ellipse(M.x, M.y + 4, 160, 26, 0, 0, 7); g.fill();
    label(g, '100 g', M.x, M.y + 118, 70, WHITE, seg(f, 172, 180), 0, 300); ringPulse(g, M.x, M.y + 10, seg(f, 172, 190), 60, 230); }
  const glowR = seg(f, E.stack - 10, E.stack + 10);
  const wv = seg(f, 204, 212) * (1 - seg(f, 238, 246)); mushroomM(g, LM.x, LM.y, LM.s, Math.sin(f * 0.05) * 0.02 + wv * Math.sin(f * 0.3) * 0.04, f, { look: wv > 0 ? [0, 0] : [0.6, -0.4], mood: f > E.none ? -0.3 : 0.3, arms: [0.15, 0.15 + wv * (0.7 + 0.25 * Math.sin(f * 0.5))], blink: Math.max(0, 1 - Math.abs(f - 300) / 3), seed: 5 });
  mushroomM(g, RM.x, RM.y, RM.s, Math.sin(f * 0.05 + 1) * 0.02, f, { look: [-0.2, -0.8], mood: f > E.stack ? 1 : 0.4, arms: f > E.k28 ? [0.9, 0.9] : [0.15, 0.15], uv: uvOn, glow: glowR * (0.7 + 0.3 * Math.sin(f * 0.25)), shades: seg(f, E.uvOn + 6, E.uvOn + 14), seed: 6 });
  // left: a sliver of one token on the cap, and a magnifier
  const capTopL = LM.y - LM.s * 1.86, sl = back(seg(f, E.none, E.none + 10));
  if (sl > 0) { token(g, LM.x, capTopL - 6, 74 * sl, f, { frac: 0.3, edge: 12 });
    const mg = back(seg(f, E.none + 6, E.none + 18)); if (mg > 0) magnifier(g, LM.x - 10, capTopL - 222, 112 * mg, f, (c) => { c.save(); c.translate(0, 26); token(c, 0, 0, 150, f, { frac: 0.3, edge: 26 }); c.restore(); }); }
  // right: tokens fly out of the glowing cap and stack into a tower (1 token = 1 µg; 28 tokens + a 0.4 sliver)
  const capTopR = RM.y - RM.s * 1.86, th = 12, nT = 28, made = (f - E.stack) / 1.7;
  for (let i = 0; i < nT; i++) { const t = clamp(made - i); if (t <= 0) break; const y = capTopR - 8 - i * th; if (t < 1) { const [fx, fy] = flight({ x: RM.x + (i % 2 ? 60 : -60), y: capTopR + 30 }, { x: RM.x, y }, eio(t), 140); coinFace(g, fx, fy, 30, f, t * 6); } }
  for (let i = nT - 1; i >= 0; i--) { if (made - i < 1) continue; token(g, RM.x, capTopR - 8 - i * th, 78, f, { edge: th, seed: i * 0.13, face: i === Math.min(nT - 1, Math.floor(made) - 1) }); }
  if (made >= nT + 1) token(g, RM.x, capTopR - 8 - nT * th, 78, f, { frac: 0.4, edge: th });
  if (made > 0 && made < nT + 2) softGlow(g, RM.x, capTopR - 30, 200, '255,214,90', 0.4);
  const numFade = 1 - seg(f, E.x100 - 8, E.x100 - 2);
  label(g, '0.3 µg', LM.x + 10, 604, 104, WHITE, seg(f, E.none + 4, E.none + 12) * numFade, -0.03, 380);
  kinetic(g, '28 µg', RM.x - 20, 604, 112, YELLOW, seg(f, E.k28, E.k28 + 8) * numFade, f, E.k28, 0.03, 380);
  ringPulse(g, RM.x, capTopR - 180, seg(f, E.k28, E.k28 + 14), 80, 280, '255,230,140');
  const xa = seg(f, E.x100, E.x100 + 8) * (1 - seg(f, E.dive - 8, E.dive - 2));
  kinetic(g, '≈100×', 540, 636, 136, YELLOW, xa, f, E.x100, -0.03, 480);
  for (let i = 0; i < 6; i++) { const q = rng(910 + i); sparkle(g, RM.x - 90 + q() * 180, capTopR - 40 - q() * 330, 10 + q() * 8, Math.abs(Math.sin(f * 0.15 + i)) * seg(f, E.k28, E.k28 + 10)); }
}

// ---------------- C: the gut wall: vitamin-D tokens dock at gates, the gates open, calcium crystals pass through into the blood
const GATES = [190, 420, 650, 880];
const CRYS = Array.from({ length: 16 }, (_, i) => { const q = rng(2000 + i); return { x: 80 + q() * 920, y: 700 + q() * 220, r: 26 + q() * 12, ph: q() * 6, gate: i % 4, d: q() * 14 }; });
function crystal(g, x, y, r, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.8, -r * 0.2); g.lineTo(r * 0.5, r); g.lineTo(-r * 0.5, r); g.lineTo(-r * 0.8, -r * 0.2); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3.5; g.stroke(); g.fillStyle = 'rgba(160,200,255,0.5)'; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.8, -r * 0.2); g.lineTo(0, 0); g.closePath(); g.fill(); g.restore(); }
function sceneGut(g, f, jit, cam) {
  const lum = g.createLinearGradient(0, 300, 0, 980); lum.addColorStop(0, '#FFC9B5'); lum.addColorStop(1, '#FF9F8E'); g.fillStyle = lum; g.fillRect(-300, -300, W + 600, 1300);
  for (let i = 0; i < 10; i++) { const q = rng(2100 + i); softGlow(g, ((q() * 1300 + f * (0.4 + q())) % 1300) - 110, 420 + q() * 520, 30 + q() * 50, '255,255,255', 0.22); }
  // blood channel (bottom) with flowing red cells
  const bl = g.createLinearGradient(0, 1200, 0, 1480); bl.addColorStop(0, '#D62D43'); bl.addColorStop(1, '#8E1325'); g.fillStyle = bl; g.fillRect(-300, 1200, W + 600, 300); g.fillStyle = '#F7A3B5'; g.fillRect(-300, 1480, W + 600, 700); g.fillStyle = 'rgba(200,80,110,0.35)'; for (let x = 40; x < W; x += 140) { g.beginPath(); g.arc(x, 1560 + (x % 280 ? 40 : 0), 22, 0, 7); g.fill(); } g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.moveTo(-300, 1480); g.lineTo(W + 300, 1480); g.stroke();
  for (let i = 0; i < 16; i++) { const q = rng(2200 + i), x = ((q() * 1400 + f * (3 + q() * 2)) % 1400) - 160, y = 1250 + q() * 200; g.save(); g.translate(x, y); g.rotate(q() * 3); g.fillStyle = '#FF6B7D'; g.beginPath(); g.ellipse(0, 0, 34, 22, 0, 0, 7); g.fill(); g.strokeStyle = '#7A0F20'; g.lineWidth = 3; g.stroke(); g.fillStyle = 'rgba(150,20,40,0.45)'; g.beginPath(); g.ellipse(0, 0, 16, 9, 0, 0, 7); g.fill(); g.restore(); }
  // the wall: cells with villi on top, gates between
  const open = eio(seg(f, E.gates, E.gates + 12));
  g.fillStyle = '#F7A3B5'; g.fillRect(-300, 960, W + 600, 240); g.fillStyle = '#FFC1CF'; g.beginPath(); g.moveTo(-300, 980); for (let x = -300; x <= W + 300; x += 60) g.quadraticCurveTo(x + 30, 930 + Math.sin(x * 0.02 + f * 0.05) * 6, x + 60, 980); g.lineTo(W + 300, 1000); g.lineTo(-300, 1000); g.closePath(); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.moveTo(-300, 980); for (let x = -300; x <= W + 300; x += 60) g.quadraticCurveTo(x + 30, 930 + Math.sin(x * 0.02 + f * 0.05) * 6, x + 60, 980); g.stroke(); g.beginPath(); g.moveTo(-300, 1200); g.lineTo(W + 300, 1200); g.stroke();
  for (let x = -40; x < W + 40; x += 115) { if (GATES.some((gx) => Math.abs(gx - x) < 60)) continue; g.fillStyle = 'rgba(200,80,110,0.5)'; g.beginPath(); g.arc(x, 1090, 22, 0, 7); g.fill(); }
  for (const gx of GATES) { g.fillStyle = '#3A0F1E'; g.beginPath(); g.roundRect(gx - 62, 990, 124, 210, 16); g.fill(); const dw = 62 * (1 - open);
    for (const sd of [-1, 1]) { g.fillStyle = '#C0577A'; g.beginPath(); g.roundRect(sd < 0 ? gx - 62 : gx + 62 - dw, 990, dw, 210, 10); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); }
    g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.roundRect(gx - 62, 990, 124, 210, 16); g.stroke(); if (open > 0) softGlow(g, gx, 1095, 130, '255,230,140', 0.5 * open); }
  // calcium crystals: drift in the gut, then pass through the opened gates into the blood
  for (const c of CRYS) { const gx = GATES[c.gate], t = seg(f, E.calcium - 10 + c.d, E.calcium + 26 + c.d); let x = c.x + Math.sin(f * 0.04 + c.ph) * 18, y = c.y + Math.cos(f * 0.05 + c.ph) * 14;
    if (t > 0) { if (t < 0.55) { const u = eio(t / 0.55); x = lerp(x, gx, u); y = lerp(y, 1090, u); } else { const u = eo((t - 0.55) / 0.45); x = gx + u * (120 + c.d * 10); y = lerp(1090, 1300 + c.d * 8, u); } }
    crystal(g, x, y, c.r, f * 0.03 + c.ph); }
  // vitamin-D tokens fly in and dock above each gate, then turn like keys
  GATES.forEach((gx, i) => { const t = seg(f, E.dive + 6 + i * 3, E.dock + i * 3); if (t <= 0) return; const [x, y] = flight({ x: 780, y: 300 }, { x: gx, y: 925 }, eio(t), 120); coinFace(g, x, y, 50, f, t >= 1 ? Math.PI * 2 * seg(f, E.gates - 8, E.gates + 4) : t * 8); if (t >= 1) softGlow(g, x, y, 90, '255,230,140', 0.35 * seg(f, E.gates - 4, E.gates + 4)); });
  const la = seg(f, E.calcium, E.calcium + 8) * (1 - seg(f, E.sunWipe - 8, E.sunWipe - 2));
  kinetic(g, 'ABSORB CALCIUM', 540, 640, 124, WHITE, la, f, E.calcium, -0.02, 700);
}

// ---------------- D: the picnic payoff: one UV-exposed portabella (84 g flag) inside a sun ring that fills past a whole day
const PM = { x: 540, y: 1330, s: 190 };
function scenePicnic(g, f, jit, cam) {
  const sky = g.createLinearGradient(0, 0, 0, 1150); sky.addColorStop(0, '#7FD3FF'); sky.addColorStop(1, '#E6F8FF'); g.fillStyle = sky; g.fillRect(-300, -300, W + 600, 1500);
  for (let i = 0; i < 3; i++) { const cx = ((i * 450 + f * (0.4 + i * 0.15)) % 1500) - 200, cy = 520 + i * 90; g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(cx, cy, 40, 0, 7); g.arc(cx + 46, cy - 16, 52, 0, 7); g.arc(cx + 100, cy, 40, 0, 7); g.fill(); }
  g.fillStyle = '#7CCB5B'; g.beginPath(); g.moveTo(-300, 1120); g.quadraticCurveTo(540, 1040, W + 300, 1120); g.lineTo(W + 300, H + 300); g.lineTo(-300, H + 300); g.closePath(); g.fill(); g.fillStyle = '#5DB043'; g.fillRect(-300, 1500, W + 600, 600);
  for (let i = 0; i < 40; i++) { const q = rng(2400 + i), x = q() * W, y = 1150 + q() * 700; g.strokeStyle = 'rgba(40,110,30,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 6, y - 16); g.moveTo(x, y); g.lineTo(x + 6, y - 14); g.stroke(); }
  g.save(); g.translate(540, 1390); g.transform(1, 0, -0.3, 0.42, 0, 0); g.fillStyle = '#F4F7FF'; g.fillRect(-440, -260, 880, 520); g.fillStyle = 'rgba(60,110,220,0.45)'; for (let k = -4; k <= 4; k++) { g.fillRect(k * 100 - 22, -260, 44, 520); g.fillRect(-440, k * 60 - 14, 880, 28); } g.strokeStyle = OUTLINE; g.lineWidth = 8; g.strokeRect(-440, -260, 880, 520); g.restore();
  softShadow(g, PM.x, PM.y + 18, 260, 44, 0.3); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(PM.x, PM.y + 12, 260, 58, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.strokeStyle = 'rgba(0,0,0,0.08)'; g.lineWidth = 3; g.beginPath(); g.ellipse(PM.x, PM.y + 8, 180, 36, 0, 0, 7); g.stroke();
  // the day ring (fills to a full lap at "more than", then 19 % more)
  const fill = 1.19 * eio(seg(f, E.ring, E.ring + 36)), cx = PM.x, cy = PM.y - PM.s * 1.05, R = 330;
  g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 34; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  if (fill > 0) { const a0 = -Math.PI / 2; g.strokeStyle = OUTLINE; g.lineWidth = 40; g.beginPath(); g.arc(cx, cy, R, a0, a0 + Math.PI * 2 * Math.min(1, fill)); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 28; g.stroke();
    if (fill > 1) { g.strokeStyle = OUTLINE; g.lineWidth = 30; g.beginPath(); g.arc(cx, cy, R + 40, a0, a0 + Math.PI * 2 * (fill - 1)); g.stroke(); g.strokeStyle = '#FFF07A'; g.lineWidth = 18; g.stroke(); softGlow(g, cx + Math.cos(a0 + Math.PI * 2 * (fill - 1)) * (R + 40), cy + Math.sin(a0 + Math.PI * 2 * (fill - 1)) * (R + 40), 70, '255,240,140', 0.9); }
    for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.283 + f * 0.01; if ((a + Math.PI / 2 + 6.283) % 6.283 > Math.PI * 2 * Math.min(1, fill)) continue; g.strokeStyle = 'rgba(255,214,90,0.8)'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R + 70), cy + Math.sin(a) * (R + 70)); g.lineTo(cx + Math.cos(a) * (R + 100), cy + Math.sin(a) * (R + 100)); g.stroke(); } }
  g.restore();
  const land = bounce(seg(f, E.cap, E.cap + 16)), [sqx, sqy] = squash(seg(f, E.cap, E.cap + 16));
  mushroomM(g, PM.x, lerp(700, PM.y, land), PM.s, Math.sin(f * 0.06) * 0.03, f, { sx: sqx, sy: sqy, glow: 0.6 + 0.4 * seg(f, E.ring, E.ring + 36), uv: 0.6, shades: 1, lift: 1, arms: f > E.over ? [0.95, 0.95] : [0.3, 0.3], look: [0, -0.6], mood: 1, blink: Math.max(0, 1 - Math.abs(f - 680) / 3), seed: 7 });
  const fl = back(seg(f, E.flag, E.flag + 10)); if (fl > 0 && land >= 1) { const bx = PM.x + 40, by = PM.y - PM.s * 1.8; g.save(); g.translate(bx, by); g.rotate(0.18); g.scale(fl, fl); g.strokeStyle = OUTLINE; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 30); g.lineTo(0, -170); g.stroke(); g.strokeStyle = '#E8C48A'; g.lineWidth = 4; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(0, -170); g.lineTo(170, -150 + Math.sin(f * 0.2) * 6); g.lineTo(170, -80 + Math.sin(f * 0.2) * 6); g.lineTo(0, -100); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke(); text(g, '84 g', 86, -112, '900 58px NDisplay', INK, 'center', 0, 'fig'); g.restore(); }
  const ao = seg(f, E.over, E.over + 8) * (1 - seg(f, E.cta - 6, E.cta)); kinetic(g, 'OVER 100%', 540, 614, 146, YELLOW, ao, f, E.over, -0.03, 700); label(g, 'OF A DAY', 540, 704, 76, WHITE, ao, -0.03, 700);
  for (let i = 0; i < 6; i++) { const q = rng(2500 + i); sparkle(g, 260 + q() * 560, 800 + q() * 420, 10 + q() * 8, Math.abs(Math.sin(f * 0.12 + i)) * seg(f, E.ring + 20, E.ring + 36)); }
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.sunWipe + 16], [E.sunWipe, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const k = eio(seg(f, E.uv1 - 4, E.uv1 + 20)); z += 0.06 * k; cx -= 50 * k; cy += 40 * k; }
  const kicks = [E.boost, E.k28, E.x100, E.calcium, E.over].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = shake(f, E.cap + 11, 9);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a sun rises and floods the frame; the portabella waves in shades; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 1700, c), cy0 = lerp(2100, 1100, c); g.save(); g.beginPath(); g.arc(540, cy0, R, 0, 7); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFE680'); gr.addColorStop(0.55, '#FFA94D'); gr.addColorStop(1, '#E2553A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.beginPath(); g.arc(540, cy0, R, 0, 7); g.stroke(); g.strokeStyle = '#FFE14D'; g.lineWidth = 8; g.stroke(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  for (let i = 0; i < 6; i++) { const q = rng(1600 + i), t = ((f - E.cta) * 0.012 + q()) % 1; coinFace(g, 120 + q() * 840, lerp(1600, 520, t), 22, f, f * 0.2 + i); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), wave = 0.6 + 0.4 * Math.sin(f * 0.25);
  mushroomM(g, 540, lerp(1700, 1180, pop) + Math.sin(f * 0.13) * 8, 180, Math.sin(f * 0.1) * 0.05, f, { arms: [0.2, wave], shades: 1, look: [0, 0], mood: 1, glow: 0.7, seed: 8 });
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the token tower, sunburst wipe; then grain, CTA, captions
const SCENES = [sceneBeach, sceneStudio, sceneGut, scenePicnic];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 770, cy: 900 }, { at: E.sunWipe, d: 16, type: 'sun' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) beachWords(ctx, f, 1 - seg(f, 88, 98)); }
function speedLines(ctx, v, seed) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const y = q() * H, len = 200 + q() * 700, x = q() * W; ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); ctx.moveTo(x - len / 2, y); ctx.lineTo(x + len / 2, y); ctx.stroke(); } ctx.restore(); }
function starPath(ctx, cx, cy, r, f) { ctx.beginPath(); for (let k = 0; k < 48; k++) { const a = (k / 48) * 6.283 + f * 0.02, rr = k % 2 ? r * 0.86 : r * 1.08; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2); // engraved line boil steps at 15 drawings/s; motion runs at 30
  let cur = 0; TRANS.forEach((t, i) => { if (f >= t.at + t.d / 2) cur = i + 1; });
  const ti = TRANS.findIndex((t) => f >= t.at && f < t.at + t.d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (ti < 0) paintScene(g, cur, f, jit);
  else {
    const t = TRANS[ti], p = (f - t.at) / t.d; paintScene(gA, ti, f, jit); paintScene(gB, ti + 1, f, jit);
    if (t.type === 'whip') { const e = eio(p), v = Math.sin(Math.PI * p); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (const [src, x0] of [[offA, -W * e], [offB, W * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, x0, 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, x0 + k * 34 * v, 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti); }
    else if (t.type === 'dive') { /* fly into the golden tower: the studio zooms past, the gut wall grows in */
      const e = eio(p); g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '255,214,90', 0.7 * Math.sin(Math.PI * p)); }
    else { /* sunburst: the picnic opens out of a growing, turning sun star */
      g.drawImage(offA, 0, 0); const r = 30 + 1700 * eio(p); g.save(); starPath(g, 540, 1010, r, f); g.clip(); g.drawImage(offB, 0, 0); g.restore();
      g.strokeStyle = OUTLINE; g.lineWidth = 14; starPath(g, 540, 1010, r, f); g.stroke(); g.strokeStyle = '#FFE14D'; g.lineWidth = 7; g.stroke(); }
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
  beachComposition(g, 0, true);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  label(g, 'MUSHROOMS', 540, 560, 196, WHITE, 1, -0.04, 790); label(g, 'SUNBATHE?', 540, 750, 196, YELLOW, 1, -0.04, 790);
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


