// CalMeter English 30 s english-37 (batch 37, 2026-12-13): oats, rolled vs plain instant: about the same protein and fibre per 40 g dry: "SAME / OAT?".
// Requested frozen vs fresh peas replaced as a repeat of english-29 (frozen peas, "nutrition barely changes") and english-14 (peas protein; see SOURCES.md).
// USDA SR28 / SR Legacy per 100 g dry: NDB 08120 / FDC 173904 "Cereals, oats, regular and quick, not fortified, dry": protein 13.15 g, fibre 10.1 g, sugars 0.99 g;
// NDB 08122 / FDC 171661 "Cereals, oats, instant, fortified, plain, dry": protein 11.92 g, fibre 10.0 g, sugars 1.50 g. Per 40 g: 5.26 / 4.77 g protein, 4.04 / 4.00 g fibre.
// NDB 08130 / FDC 173907 QUAKER Instant Oatmeal, maple and brown sugar, dry: sugars 30.02 g per 100 g; 1 packet = 43 g -> 12.9 g sugar. Plain: 40 g rolled 0.40 g, 28 g packet 0.42 g.
// Harvard T.H. Chan Nutrition Source "Oats": instant oats are steamed longer and rolled thinner, cook in 1-2 minutes; many instant brands come sweetened or flavored.
// Shared engine from english-20..36 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D. Roller, steam and bowl scenes are illustrative.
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
// ================= english-37 parts: oat flakes (thick rolled / thin instant), whole groats, roller press, oat bowls, gram blocks, a flavoured packet, sugar, stopwatch
const OAT = { top0: '#FFF6DC', top1: '#EDCB86', rim: '#C08F48', rimD: '#8C622C', speck: '#C69A58' };
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
// a lumpy oval outline in units of s (deterministic per seed)
function flakePts(seed, n = 26, ry = 0.36) { const q = rng(seed); const out = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r = 1 + (q() - 0.5) * 0.1 + 0.045 * Math.sin(a * 3 + seed); out.push([Math.cos(a) * 0.5 * r, Math.sin(a) * ry * r]); } return out; }
const FLAKE_CACHE = {};
function flakeShape(seed, ry) { const k = seed + ':' + ry; return FLAKE_CACHE[k] || (FLAKE_CACHE[k] = flakePts(seed, 26, ry)); }
/* an oat flake character. th = rim thickness (fraction of s): rolled ~0.12, instant ~0.035. squish 0..1 = being pressed (wider, flatter). */
function flake(g, x, y, s, o = {}) {
  const th = o.th ?? 0.12, seed = o.seed ?? 3, sq = o.squish ?? 0, ry = o.ry ?? 0.36;
  const pts = flakeShape(seed, ry);
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale((o.sx ?? 1) * (1 + 0.28 * sq), (o.sy ?? 1) * (1 - 0.45 * sq)); g.globalAlpha *= o.a ?? 1;
  const lw = Math.max(2.5, s * 0.016), T = th * s * (1 - 0.6 * sq);
  if (!o.noShadow) softShadow(g, 0, T + s * 0.36, s * 0.46, s * 0.07, 0.22);
  const path = (dy) => { g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u * s, v * s + dy) : g.moveTo(u * s, v * s + dy))); g.closePath(); };
  // rim (the flake's thickness): stacked copies from the bottom up
  const steps = Math.max(2, Math.ceil(T / 4)); for (let k = steps; k >= 1; k--) { path((T * k) / steps); g.fillStyle = mix(OAT.rimD, OAT.rim, 1 - k / steps); g.fill(); }
  path(T); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  path(0); const gr = g.createLinearGradient(-s * 0.4, -s * 0.3, s * 0.35, s * 0.3); gr.addColorStop(0, OAT.top0); gr.addColorStop(1, OAT.top1); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  // side walls' outline at the left and right extremes
  g.beginPath(); g.moveTo(-s * 0.5 * 1.0, 0); g.lineTo(-s * 0.5, T); g.moveTo(s * 0.5, 0); g.lineTo(s * 0.5, T); g.stroke();
  // rolling ridges and bran specks
  g.save(); path(0); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = lw * 0.8; g.lineCap = 'round';
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(-s * 0.4, k * s * 0.075); g.quadraticCurveTo(0, k * s * 0.075 - s * 0.03, s * 0.4, k * s * 0.075 + s * 0.01); g.stroke(); }
  g.strokeStyle = 'rgba(160,110,50,0.25)'; for (let k = -2; k <= 1; k++) { g.beginPath(); g.moveTo(-s * 0.38, k * s * 0.075 + s * 0.035); g.quadraticCurveTo(0, k * s * 0.075 + s * 0.01, s * 0.38, k * s * 0.075 + s * 0.045); g.stroke(); }
  const q = rng(seed * 7 + 1); g.fillStyle = OAT.speck; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse((q() - 0.5) * s * 0.8, (q() - 0.5) * s * ry * 1.5, s * 0.012, s * 0.007, q() * 3, 0, 7); g.fill(); }
  g.restore();
  if (o.face) faceOn(g, (o.face.dx ?? 0) * s, (o.face.dy ?? 0.0) * s, s * 0.052, o.face);
  if (o.arms) { const [la, ra] = o.arms, aw = lw * 2.4; armAt(g, -s * 0.47, s * 0.02, -s * 0.66, s * 0.02 - s * 0.32 * la + s * 0.08, aw); armAt(g, s * 0.47, s * 0.02, s * 0.66, s * 0.02 - s * 0.32 * ra + s * 0.08, aw); }
  g.restore();
}
// small faceless flake for piles in bowls
function miniFlake(g, x, y, sz, rot, th, seed) { const pts = flakeShape(seed % 9, 0.34); g.save(); g.translate(x, y); g.rotate(rot); const T = th * sz;
  g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u * sz, v * sz + T) : g.moveTo(u * sz, v * sz + T))); g.closePath(); g.fillStyle = OAT.rim; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2.2; g.stroke();
  g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u * sz, v * sz) : g.moveTo(u * sz, v * sz))); g.closePath(); g.fillStyle = (seed % 3) ? OAT.top0 : OAT.top1; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-sz * 0.3, -sz * 0.04); g.lineTo(sz * 0.3, -sz * 0.06); g.stroke(); g.restore(); }
// a whole oat groat (kernel): spindle with a crease
function groat(g, x, y, s, rot, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= o.a ?? 1; const lw = Math.max(2.5, s * 0.02);
  softShadow(g, 0, s * 0.26, s * 0.4, s * 0.06, 0.2);
  g.beginPath(); g.moveTo(-s * 0.5, 0); g.bezierCurveTo(-s * 0.35, -s * 0.25, s * 0.35, -s * 0.25, s * 0.5, 0); g.bezierCurveTo(s * 0.35, s * 0.24, -s * 0.35, s * 0.24, -s * 0.5, 0); g.closePath();
  const gr = g.createLinearGradient(0, -s * 0.22, 0, s * 0.22); gr.addColorStop(0, '#F3D9A0'); gr.addColorStop(0.6, '#D9AE66'); gr.addColorStop(1, '#A87A3C'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(120,80,30,0.55)'; g.lineWidth = lw * 0.8; g.beginPath(); g.moveTo(-s * 0.42, s * 0.02); g.quadraticCurveTo(0, s * 0.09, s * 0.42, s * 0.02); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-s * 0.12, -s * 0.11, s * 0.16, s * 0.035, -0.08, 0, 7); g.fill();
  if (o.face) faceOn(g, 0, -s * 0.03, s * 0.05, o.face);
  g.restore();
}
// steel: a pair of rollers seen end-on (side by side); the nip between them is `gap` px wide
function rollerPair(g, cx, cy, r, gap, spin, o = {}) {
  const xs = [cx - r - gap / 2, cx + r + gap / 2];
  g.fillStyle = '#3B4452'; g.beginPath(); g.roundRect(xs[0] - r * 0.5, cy - r * 0.38, xs[1] - xs[0] + r, r * 0.76, r * 0.3); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  xs.forEach((x, i) => { const gr = g.createRadialGradient(x - r * 0.35, cy - r * 0.4, r * 0.1, x, cy, r); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.45, '#C9D2DC'); gr.addColorStop(1, '#6E7A88'); g.fillStyle = gr; g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
    g.save(); g.translate(x, cy); g.rotate(i ? -spin : spin); g.strokeStyle = 'rgba(40,50,62,0.55)'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3); g.lineTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); g.stroke(); }
    g.fillStyle = '#4A5563'; g.beginPath(); g.arc(0, 0, r * 0.2, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); g.restore(); });
  if (o.glow) softGlow(g, cx, cy, r * 0.9, '255,240,200', 0.35 * o.glow);
}
// a big horizontal steel press roller with its yoke (hook / thumbnail): drawn across x0..x1 at centre y
function pressRoller(g, cx, cy, w, r, spin, o = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  // yoke: two posts rising from the axle ends to a crossbar
  g.fillStyle = '#4A5563'; g.strokeStyle = OUTLINE; g.lineWidth = 6;
  for (const x of [x0 - r * 0.12, x1 + r * 0.12]) { g.beginPath(); g.roundRect(x - 20, cy - r * 3.1, 40, r * 3.1, 14); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(x0 - r * 0.12 - 30, cy - r * 3.3, w + r * 0.24 + 60, 46, 20); g.fill(); g.stroke();
  // the cylinder body
  g.save(); g.beginPath(); g.roundRect(x0, cy - r, w, 2 * r, r * 0.25); g.clip();
  const gr = g.createLinearGradient(0, cy - r, 0, cy + r); gr.addColorStop(0, '#7C8896'); gr.addColorStop(0.22, '#FFFFFF'); gr.addColorStop(0.5, '#C5CED8'); gr.addColorStop(1, '#58636F'); g.fillStyle = gr; g.fillRect(x0, cy - r, w, 2 * r);
  g.strokeStyle = 'rgba(40,50,62,0.28)'; g.lineWidth = 5; const per = 70; for (let k = -1; k < w / per + 1; k++) { g.beginPath(); g.moveTo(x0 + k * per + ((spin * r) % per + per) % per, cy - r); g.lineTo(x0 + k * per + ((spin * r) % per + per) % per, cy + r); g.stroke(); }
  g.restore(); g.beginPath(); g.roundRect(x0, cy - r, w, 2 * r, r * 0.25); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke();
  for (const x of [x0, x1]) { g.fillStyle = '#97A3B1'; g.beginPath(); g.ellipse(x, cy, r * 0.22, r * 0.96, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = '#3B4452'; g.beginPath(); g.arc(x, cy, r * 0.18, 0, 7); g.fill(); }
}
// ceramic bowl in two passes (back rim / front wall), with a mound of mini flakes between them
function cBowlBack(g, cx, cy, w) { const h = w * 0.14; g.fillStyle = '#E6EEF6'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#B9C9DA'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); }
function cBowlFront(g, cx, cy, w, col = '#3E7CC4') {
  const h = w * 0.14, d = w * 0.36; g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.6, '#EEF3F9'); gr.addColorStop(1, '#B8C6D8'); g.fillStyle = gr; g.fill(); g.clip();
  g.fillStyle = col; g.fillRect(cx - w / 2, cy + d * 0.42, w, d * 0.16); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(cx - w * 0.3, cy + d * 0.38, w * 0.05, d * 0.22, 0.3, 0, 7); g.fill();
}
/* a bowl of dry oats: kind 'R' = rolled (bigger, thicker flakes) or 'I' = instant (smaller, thinner pieces); fill 0..1 grows the mound */
function oatBowl(g, cx, cy, w, kind, fill = 1, seed = 1, col, inner = null) {
  cBowlBack(g, cx, cy, w);
  const n = Math.round((kind === 'R' ? 24 : 46) * fill), sz = kind === 'R' ? w * 0.17 : w * 0.11, th = kind === 'R' ? 0.13 : 0.05;
  /* a low dome: x spread over the bowl mouth, height capped by a parabola (no towers) */
  if (n > 0) { const q = rng(seed * 31 + 5), half = w * 0.38, top = w * 0.17, spots = [];
    for (let k = 0; k < n; k++) { const u = (q() * 2 - 1) * (1 - 0.08 * q()), lim = top * (1 - u * u); spots.push({ x: cx + u * half, y: cy + w * 0.05 - lim * Math.sqrt(q()), rot: (q() - 0.5) * 0.9, k }); }
    spots.sort((a, b) => a.y - b.y).forEach((p) => miniFlake(g, p.x, p.y, sz, p.rot, th, seed + p.k)); }
  if (inner) inner();
  cBowlFront(g, cx, cy, w, col);
}
// gram blocks (1 block = 1 g; the top block is cut to the fraction). kind 'P' protein (orange, dumbbell glyph) or 'F' fibre (green, strand glyph)
function gramBlocks(g, x, base, val, kind, f, f0, step = 5, bw = 92, bh = 46) {
  const n = Math.floor(val + 1e-6), frac = val - n, cols = kind === 'P' ? ['#FFB08A', '#F0663A', '#B8401C'] : ['#BDF08F', '#5DBB3A', '#2E7D1E'];
  for (let i = 0; i <= n; i++) { const hh = i < n ? bh : bh * frac; if (hh < 2) continue; const t = seg(f, f0 + i * step - 6, f0 + i * step + 6); if (t <= 0) continue;
    const yTop = base - i * bh - hh, dy = lerp(-420, 0, bounce(t)), [sx, sy] = squash(t);
    g.save(); g.translate(x, yTop + hh + dy); g.scale(sx, sy); g.translate(-x, -(yTop + hh));
    const gr = g.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0); gr.addColorStop(0, cols[0]); gr.addColorStop(0.5, cols[1]); gr.addColorStop(1, cols[2]); g.fillStyle = gr; g.beginPath(); g.roundRect(x - bw / 2, yTop, bw, hh, Math.min(10, hh / 2)); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x - bw / 2 + 8, yTop + 5, bw - 16, Math.min(6, hh * 0.2));
    if (i < n) { const cy = yTop + hh / 2 + 2; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.lineCap = 'round';
      if (kind === 'P') { g.beginPath(); g.moveTo(x - 16, cy); g.lineTo(x + 16, cy); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(x - 24, cy - 10, 8, 20); g.fillRect(x + 16, cy - 10, 8, 20); }
      else { g.beginPath(); for (let k = 0; k <= 12; k++) { const xx = x - 26 + k * (52 / 12), yy = cy + Math.sin(k * 1.1 + i) * 6; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } }
    g.restore(); }
}
// a flavoured instant-oat packet: kraft paper, crimped top, a maple-leaf mark; open 0..1 tears the top strip away
function mapleLeaf(g, x, y, s, col) { const P = [[0, -1], [0.18, -0.55], [0.5, -0.7], [0.4, -0.3], [0.85, -0.25], [0.55, 0.05], [0.7, 0.35], [0.12, 0.25], [0.08, 0.75], [-0.08, 0.75], [-0.12, 0.25], [-0.7, 0.35], [-0.55, 0.05], [-0.85, -0.25], [-0.4, -0.3], [-0.5, -0.7], [-0.18, -0.55]];
  g.fillStyle = col; g.beginPath(); P.forEach(([u, v], i) => (i ? g.lineTo(x + u * s, y + v * s) : g.moveTo(x + u * s, y + v * s))); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); }
function packet(g, x, y, s, o = {}) {
  const w = s * 0.66, h = s, open = o.open ?? 0, lw = Math.max(3, s * 0.014);
  g.save(); g.translate(x, y); g.rotate(o.tilt ?? 0);
  const body = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2 + s * 0.08); g.lineTo(w / 2, -h / 2 + s * 0.08); g.lineTo(w / 2 - s * 0.02, h / 2); g.lineTo(-w / 2 + s * 0.02, h / 2); g.closePath(); };
  body(); const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#F9C562'); gr.addColorStop(0.55, '#E9A23A'); gr.addColorStop(1, '#C27A22'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.fillStyle = '#FFF4DE'; g.beginPath(); g.roundRect(-w * 0.36, -h * 0.12, w * 0.72, h * 0.5, 18); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.8; g.stroke();
  mapleLeaf(g, 0, h * 0.11, s * 0.14, '#D9452B');
  // brown-sugar swirl band
  g.strokeStyle = '#8A4B12'; g.lineWidth = lw * 1.2; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 20; k++) { const xx = -w * 0.4 + k * (w * 0.8 / 20), yy = h * 0.43 + Math.sin(k * 0.9) * 6; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  if (o.face) faceOn(g, 0, -h * 0.25, s * 0.04, o.face);
  // crimped top strip (tears off when open)
  g.save(); if (open > 0) { const cy0 = -h / 2 + s * 0.04; g.translate(eo(open) * w * 0.95, cy0 - eo(open) * s * 0.16); g.rotate(0.7 * eo(open)); g.translate(0, -cy0); g.globalAlpha *= 1 - seg(open, 0.45, 1); }
  g.fillStyle = '#D18E2E'; g.beginPath(); g.moveTo(-w / 2, -h / 2 + s * 0.08); for (let k = 0; k <= 12; k++) g.lineTo(-w / 2 + k * (w / 12), -h / 2 + (k % 2 ? 0 : s * 0.025)); g.lineTo(w / 2, -h / 2 + s * 0.08); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke(); g.restore();
  if (open > 0.3) { g.fillStyle = '#3A1F0A'; g.beginPath(); g.ellipse(0, -h / 2 + s * 0.08, w * 0.46, s * 0.03, 0, 0, 7); g.fill(); }
  g.restore();
}
// sugar: a granular white mound (height grows with amt 0..1) and a falling stream of grains
function sugarHeap(g, x, y, w, amt, f, seed = 5) { if (amt <= 0.01) return; const hh = w * 0.42 * Math.sqrt(amt), ww = w * (0.45 + 0.55 * Math.sqrt(amt));
  g.beginPath(); g.moveTo(x - ww / 2, y); g.quadraticCurveTo(x - ww * 0.18, y - hh * 1.15, x, y - hh); g.quadraticCurveTo(x + ww * 0.18, y - hh * 1.15, x + ww / 2, y); g.closePath();
  const gr = g.createLinearGradient(0, y - hh, 0, y); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#E7E0D6'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
  const q = rng(seed); g.fillStyle = 'rgba(120,110,100,0.35)'; for (let i = 0; i < 26 * amt + 4; i++) { const u = q() - 0.5, v = q(); g.fillRect(x + u * ww * 0.8, y - v * hh * (1 - Math.abs(u) * 1.4), 4, 4); }
  for (let i = 0; i < 3; i++) sparkle(g, x + (q() - 0.5) * ww * 0.6, y - q() * hh, 8, 0.6 * Math.abs(Math.sin(f * 0.2 + i))); }
function sugarStream(g, x0, y0, x1, y1, a, f, seed = 9) { if (a <= 0) return; const q = rng(seed); for (let i = 0; i < 40; i++) { const t = (f * 0.06 + q()) % 1, sp = q(); const x = lerp(x0, x1, t) + (sp - 0.5) * 30 * t, y = lerp(y0, y1, t * t); g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(x, y, 6, 6); g.strokeStyle = `rgba(34,8,30,${0.6 * a})`; g.lineWidth = 1.5; g.strokeRect(x, y, 6, 6); } }
// stopwatch: t 0..1 sweeps the hand once around; sweep arc in orange
function stopwatch(g, x, y, r, t, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); softShadow(g, 0, r * 1.1, r * 0.8, r * 0.12, 0.2);
  g.fillStyle = '#4A5563'; g.beginPath(); g.roundRect(-r * 0.2, -r * 1.3, r * 0.4, r * 0.3, 8); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.roundRect(-r * 0.12, -r * 1.12, r * 0.24, r * 0.2, 4); g.fill(); g.stroke();
  g.fillStyle = '#F2F5F8'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, r * 0.86, 0, 7); g.fill();
  if (t > 0) { g.fillStyle = 'rgba(255,140,60,0.5)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(t, 1)); g.closePath(); g.fill(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72); g.lineTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84); g.stroke(); }
  const ha = -Math.PI / 2 + Math.PI * 2 * t; g.strokeStyle = '#D92D20'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ha) * r * 0.7, Math.sin(ha) * r * 0.7); g.stroke();
  g.fillStyle = OUTLINE; g.beginPath(); g.arc(0, 0, r * 0.08, 0, 7); g.fill();
  if (o.face) faceOn(g, 0, r * 0.32, r * 0.09, o.face);
  g.restore();
}
function steamPuffs(g, x, y, w, f, a, seed = 3, rise = 240) { if (a <= 0) return; for (let i = 0; i < 5; i++) { const q = rng(seed * 50 + i), t = (f * 0.014 + q()) % 1; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t) * 0.85; g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round'; const sx = x - w * 0.36 + i * w * 0.18, sy = y - 20 - t * rise; g.beginPath(); g.moveTo(sx, sy + 60); g.bezierCurveTo(sx + 30, sy + 30, sx - 30, sy, sx + 12 * Math.sin(f * 0.08 + i), sy - 50); g.stroke(); g.restore(); } }
// a soft steam cloud (puffy circles) for the steaming step
function steamCloud(g, x, y, w, a, f, seed = 4) { if (a <= 0) return; const q = rng(seed); g.save(); g.globalAlpha *= a; for (let i = 0; i < 9; i++) { const u = (q() - 0.5) * w, v = (q() - 0.5) * w * 0.35, r = w * (0.12 + q() * 0.1) * (1 + 0.06 * Math.sin(f * 0.15 + i)); g.fillStyle = 'rgba(255,255,255,0.86)'; g.strokeStyle = 'rgba(120,60,20,0.28)'; g.lineWidth = 4; g.beginPath(); g.arc(x + u, y + v - Math.sin(f * 0.05 + i) * 6, r, 0, 7); g.fill(); g.stroke(); } g.restore(); }
// readout on a drawScale display with a decimal (drawScale itself prints whole grams)
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
// ---------------- frame-0 candidates (leaf-green stage): A = one oat flake being pressed flat under a big steel roller, "SAME / OAT?";
// B = a thick rolled flake and a thin instant flake flexing at each other, "THICK / OR THIN?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#CFF7A2'); bg.addColorStop(0.5, '#3C9A3A'); bg.addColorStop(1, '#082B0F'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(236,255,222,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(960 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '232,255,214', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(4,26,8,0.7)'); vg.addColorStop(1, 'rgba(4,26,8,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#0E3815'; g.beginPath(); g.ellipse(540, 1760, 860, 230, 0, 0, 7); g.fill();
}
const FL = { th: 0.15, thin: 0.03 };
const NX = [320, 760]; /* name labels and chips stay inside x 100-940 */
// hook geometry: the pressed flake at the centre; afterwards the rolled flake stands left, the instant flake right
const HX = [300, 780], HY = 1330, HS = 380;
function crumbs(g, x, y, f, a, seed = 11) { if (a <= 0) return; for (let i = 0; i < 8; i++) { const q = rng(seed + i), t = ((f * 0.03 + q()) % 1), sd = i % 2 ? 1 : -1; const xx = x + sd * (60 + t * 260 + q() * 40), yy = y - 40 - Math.sin(Math.PI * t) * (80 + q() * 60) + t * 60; g.save(); g.globalAlpha *= a * (1 - t); miniFlake(g, xx, yy, 34 + q() * 16, q() * 6 + f * 0.1 * sd, 0.1, i + 2); g.restore(); } }
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 480, '255,240,190', 0.3);
  // roller 1 lifts off the first flake (it springs back as a rolled flake and hops left); flake 2 drops right; roller 2 slams it thin
  const up1 = eio(seg(f, E.lift, E.lift + 9)), toL = eio(seg(f, E.aL, E.aL + 14)), sq1 = 1 - eo(seg(f, E.lift + 2, E.lift + 10));
  const wob = (1 - up1) * Math.sin(ph * 0.9) * 0.04;
  const x1 = lerp(540, HX[0], toL), s1 = lerp(560, HS, toL), y1 = lerp(1300, HY, toL) - Math.sin(Math.PI * toL) * 120;
  const flex = (i) => seg(f, E.flex + i * 6, E.flex + 8 + i * 6) * (1 - seg(f, E.tie - 6, E.tie)), tie = seg(f, E.tie, E.tie + 10), hug = eio(seg(f, E.tie, E.tie + 10));
  const armsUp = (i) => { const k = flex(i) * (0.55 + 0.45 * Math.sin(f * 0.35 + i * 2.6)); return [Math.min(1, k + tie), Math.min(1, k + tie)]; };
  // flake 2 (instant): drops at bDrop, slammed at slam
  if (f >= E.bDrop - 12) { const [dy, [sx, sy]] = landY(f, E.bDrop), sl = eo(seg(f, E.slam - 2, E.slam + 3)), th = lerp(FL.th, FL.thin, sl), sq2 = sl * (1 - seg(f, E.slam + 3, E.slam + 12)) * 0.8;
    const x2 = lerp(HX[1], 660, hug * 0.6) ; g.save(); g.translate(x2, HY + dy - Math.sin(Math.PI * seg(f, E.tie + 4, E.tie + 18)) * 30); g.scale(sx, sy);
    flake(g, 0, 0, HS * (1 + 0.06 * sl), { th, seed: 5, squish: sq2, face: { look: [-0.6 * (1 - tie) - 0.2, -0.3], blink: f % 97 > 92 ? 1 : 0, mood: sl > 0.5 && f < E.slam + 10 ? -0.6 : 0.7 }, arms: armsUp(1) }); g.restore(); }
  // flake 1 (rolled): pressed at frame 0
  g.save(); g.translate(lerp(x1, 420, hug * 0.6), y1 + wob * 40 - Math.sin(Math.PI * seg(f, E.tie + 2, E.tie + 16)) * 30);
  flake(g, 0, 0, s1, { th: FL.th, seed: 3, squish: sq1 * (0.92 + wob), face: { look: [0.3 * toL, -0.5 * (1 - toL)], blink: sq1 > 0.5 ? 0.55 : (f % 89 > 84 ? 1 : 0), mood: sq1 > 0.5 ? -0.7 : 0.7 }, arms: sq1 > 0.5 ? [0.6 + 0.3 * Math.sin(ph * 0.8), 0.6 + 0.3 * Math.cos(ph * 0.8)] : armsUp(0) }); g.restore();
  if (hug > 0.9) burstFX(g, 540, 1170, seg(f, E.tie + 8, E.tie + 22), 20, 130, 12);
  crumbs(g, 540, 1240, ph, (1 - up1) * 0.9);
  // roller 1 (over the centre flake) and roller 2 (slams the right flake)
  if (up1 < 1) { g.save(); g.translate(0, -up1 * 1700); pressRoller(g, 540, 1112, 700, 92, ph * 0.02); g.restore(); }
  if (f >= E.bDrop - 4) { const dn = seg(f, E.bDrop - 4, E.slam) ** 2, out = eio(seg(f, E.rOut, E.rOut + 14)); const yy = lerp(300, 1186, dn) - out * 1700 - Math.sin(Math.PI * seg(f, E.slam, E.slam + 6)) * 14; g.save(); pressRoller(g, HX[1], yy, 420, 70, f * 0.08); g.restore(); }
  for (let i = 0; i < 5; i++) { const q = rng(360 + i); sparkle(g, 140 + q() * 800, 880 + q() * 160, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1150, 480, '255,240,190', 0.28);
  flake(g, 300, 1300, 420, { th: FL.th, seed: 3, face: { look: [0.6, -0.2], mood: 0.4 }, arms: [1, 0.9] });
  flake(g, 780, 1300, 420, { th: FL.thin, seed: 5, face: { look: [-0.6, -0.2], mood: 0.4 }, arms: [0.9, 1] });
  // a lightning bolt between them (no text)
  g.save(); g.translate(540, 1150); g.fillStyle = YELLOW; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(-10, -130); g.lineTo(46, -130); g.lineTo(16, -30); g.lineTo(58, -30); g.lineTo(-30, 130); g.lineTo(-4, 10); g.lineTo(-48, 10); g.closePath(); g.fill(); g.stroke(); g.restore();
  softGlow(g, 540, 1150, 160, '255,240,150', 0.4);
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['SAME', 'OAT?'] : ['THICK', 'OR THIN?'];
  label(g, l1, 540, big ? 614 : 600, big ? 168 : 140, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 790 : 770, big ? 200 : 172, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  const ca = (f0) => seg(f, f0, f0 + 8) * (1 - seg(f, E.whipAB - 6, E.whipAB));
  chip(g, NX[0] - 10, 1060, 'ROLLED', '#8C622C', ca(E.aL + 8), 64); chip(g, NX[1] + 10, 1060, 'INSTANT', '#8C622C', ca(E.iChip), 64);
  kinetic(g, 'WHO PACKS MORE?', 540, 655, 120, WHITE, seg(f, E.flex, E.flex + 8) * (1 - seg(f, E.tie - 6, E.tie)), f, E.flex, -0.03, 720);
  kinetic(g, '≈ TIE!', 540, 660, 180, YELLOW, seg(f, E.tie, E.tie + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 2)), f, E.tie, -0.05, 700);
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-900, 0, bounce(t)), squash(t)]; };

// ---------------- B: USDA per 40 g dry: rolled vs plain instant; gram blocks for protein (5.3 vs 4.8 g) and fibre (4.0 vs 4.0 g)
const UX = [320, 760], SCT = 1290, UB = 1040, BW = 96, BH = 40;
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#EEF8FF', '#3D96DB', f, 201, 540, 1000, cam); counter(g, 1430, '#D9ECFA');
  const same = seg(f, E.same, E.same + 8), ba = 1 - seg(f, E.whipBC - 2, E.whipBC + 6);
  [[E.dropL, 'R', 5.26, 4.04], [E.dropR, 'I', 4.77, 4.0]].forEach(([f0, kind, p, fi], i) => {
    const x = UX[i], grams = f < E.perG ? 0 : 40 * eo(seg(f, E.perG, E.perG + 16));
    drawScale(g, x, SCT, 340, null, jit, same * ba, true); scaleText(g, x, SCT, 340, `${Math.round(grams)} g`);
    if (f >= f0 - 12) { const [dy, [sx, sy]] = landY(f, f0), hop = Math.sin(Math.PI * seg(f, E.same + i * 3, E.same + 14 + i * 3)) * 24;
      g.save(); g.translate(x, SCT + dy); g.scale(sx, sy); g.translate(-x, -SCT);
      oatBowl(g, x, SCT - 128, 360, kind, 1, 20 + i * 7, undefined, () => flake(g, x + (i ? 14 : -14), SCT - 188 - hop, 160, { th: i ? FL.thin : FL.th, seed: 3 + i * 2, noShadow: true, face: { look: [i ? -0.3 : 0.3, -0.9], blink: (f + i * 30) % 87 > 82 ? 1 : 0, mood: 0.5 + 0.5 * same }, arms: [0.3 + 0.7 * same, 0.3 + 0.7 * same] }));
      g.restore(); }
    if (ba > 0) { g.save(); g.globalAlpha *= ba; gramBlocks(g, x - 70, UB, p, 'P', f, E.kP, 5, BW, BH); gramBlocks(g, x + 70, UB, fi, 'F', f, E.kF, 5, BW, BH); g.restore();
      label(g, `${p.toFixed(1)} g`, x - 70, UB - p * BH - 20, 52, '#FFB08A', seg(f, E.chipP, E.chipP + 8) * ba, 0, 150);
      label(g, `${fi.toFixed(1)} g`, x + 70, UB - fi * BH - 20, 52, '#BDF08F', seg(f, E.chipF, E.chipF + 8) * ba, 0, 150); }
    label(g, i ? 'INSTANT' : 'ROLLED', x, 748, 60, WHITE, seg(f, E.dropL + 6 + i * 5, E.dropL + 14 + i * 5) * ba, 0, 300);
  });
  label(g, 'PER 40 g DRY', 540, 650, 140, WHITE, seg(f, E.perG, E.perG + 8) * (1 - seg(f, E.usda - 6, E.usda)), -0.02, 720);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.kP - 6, E.kP)), -0.02, 720);
  label(g, 'PROTEIN', 540, 650, 150, '#FFB08A', seg(f, E.kP, E.kP + 8) * (1 - seg(f, E.kF - 6, E.kF)), -0.02, 720);
  label(g, 'FIBRE', 540, 650, 150, '#BDF08F', seg(f, E.kF, E.kF + 8) * (1 - seg(f, E.same - 6, E.same)), -0.02, 720);
  kinetic(g, '≈ SAME', 540, 655, 170, YELLOW, same * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.same, -0.03, 680);
}
// ---------------- C: same oat (Harvard Nutrition Source): instant is steamed longer and rolled thinner, so it cooks in 1-2 minutes (illustrative)
const MX = [290, 790], MG = 965, MR = 1235, MF = 1495;
function sceneMill(g, f, jit, cam) {
  bgScene(g, '#FFE4C2', '#DC6A22', f, 221, 540, 1000, cam); counter(g, 1632, '#F8D2A8');
  const tw = (i) => seg(f, E.twin + i * 4, E.twin + 10 + i * 4), roll = (i) => eio(seg(f, E.roll + i * 3, E.roll + 12 + i * 3)), outp = (i) => eo(seg(f, E.roll + 12 + i * 3, E.roll + 26 + i * 3));
  [0, 1].forEach((i) => {
    const x = MX[i], gap = i ? 12 : 44, spin = f * 0.05 + roll(i) * 6;
    rollerPair(g, x, MR, 100, gap, spin, { glow: Math.sin(Math.PI * roll(i)) }); burstFX(g, x, MR, seg(f, E.roll + 9 + i * 3, E.roll + 21 + i * 3), 20, 120, 12);
    // the groat: pops in, gets steamed, drops into the nip
    const st = i ? seg(f, E.steam, E.steam + 8) * (1 - seg(f, E.roll - 6, E.roll + 2)) : seg(f, E.steam, E.steam + 8) * (1 - seg(f, E.steamL - 4, E.steamL + 6));
    steamCloud(g, x, MG + 10, i ? 400 : 320, st, f, 40 + i); steamPuffs(g, x, MG - 50, i ? 280 : 220, f, st * 0.9, 5 + i, 130);
    const r = roll(i), gy = lerp(MG, MR - 40, r), ga = tw(i) * (1 - seg(r, 0.75, 0.95));
    if (ga > 0) groat(g, x, gy + Math.sin(f * 0.12 + i) * 4 * (1 - r), 260 * back(tw(i)) * (1 - 0.45 * r), Math.PI / 2 * r * 0.9 + 0.05, { a: ga, face: { look: [i ? -0.4 : 0.4, -0.3 + 0.8 * r], blink: (f + i * 20) % 91 > 86 ? 1 : 0, mood: 0.7 - 1.2 * Math.sin(Math.PI * r) } });
    // the flake comes out under the rollers
    const o = outp(i); if (o > 0) { const fy = lerp(MR + 60, MF, o), mood = 0.8, cheer = i ? seg(f, E.minL, E.minL + 10) : 0;
      flake(g, x, fy - Math.sin(Math.PI * seg(f, E.minL, E.minL + 14)) * 26 * i, lerp(110, i ? 330 : 300, o), { th: i ? FL.thin : FL.th, seed: 3 + i * 2, face: { look: [i ? -0.3 : 0.3, -0.5], blink: (f + i * 40) % 89 > 84 ? 1 : 0, mood }, arms: [0.3 + 0.7 * cheer, 0.3 + 0.7 * cheer] }); }
  });
  // steaming time: the right groat's timer ring keeps going after the left one stops
  const ringT = (i) => (i ? seg(f, E.steam, E.roll - 4) : seg(f, E.steam, E.steamL)), ra = seg(f, E.steam, E.steam + 6) * (1 - seg(f, E.roll - 4, E.roll + 4));
  [0, 1].forEach((i) => { if (ra <= 0) return; const cx = MX[i] + (i ? 200 : -200), cy = MG - 70; g.save(); g.globalAlpha *= ra; g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#E25A12'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, ringT(i) * (i ? 1 : 0.42))); g.stroke(); g.restore(); });
  // cook time: a stopwatch for the thin flake
  const sw = seg(f, E.cook, E.cook + 10); if (sw > 0) stopwatch(g, MX[1], MG + 18, 112 * back(sw), seg(f, E.cook, E.cook + 40) * 0.9, { face: { look: [0, -0.2], mood: 1, blink: f % 83 > 79 ? 1 : 0 } });
  const na = (i) => seg(f, E.twin + 6 + i * 4, E.twin + 14 + i * 4) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4));
  label(g, 'ROLLED', NX[0], 812, 64, WHITE, na(0), 0, 300); label(g, 'INSTANT', NX[1], 812, 64, WHITE, na(1), 0, 300);
  label(g, 'SAME OAT', 540, 650, 150, WHITE, seg(f, E.twin, E.twin + 8) * (1 - seg(f, E.longer - 6, E.longer)), -0.02, 720);
  label(g, 'STEAMED LONGER', 540, 650, 120, WHITE, seg(f, E.longer, E.longer + 8) * (1 - seg(f, E.roll - 4, E.roll + 2)), -0.02, 720);
  kinetic(g, 'ROLLED THINNER', 540, 655, 124, YELLOW, seg(f, E.roll, E.roll + 8) * (1 - seg(f, E.minL - 6, E.minL)), f, E.roll, -0.03, 720);
  kinetic(g, '1–2 MIN', 540, 660, 170, YELLOW, seg(f, E.minL, E.minL + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.minL, -0.04, 700);
}
// ---------------- D: the catch: one flavoured packet (maple and brown sugar, 43 g) has about 13 g of sugar; plain oats under 1 g
const CX = [290, 790], CB = 1430;
function sceneCatch(g, f, jit, cam) {
  bgScene(g, '#F8EEFF', '#9558DC', f, 241, 540, 1000, cam); counter(g, 1606, '#EBDDFB');
  const pour = seg(f, E.pour, E.pour + 44), tilt = eio(seg(f, E.pour - 6, E.pour + 8)) * (1 - eio(seg(f, E.pour + 46, E.pour + 58))), gone = eio(seg(f, E.pour + 50, E.pour + 64));
  const endA = 1 - seg(f, E.whipDE - 4, E.whipDE + 2);
  // left bowl: plain oats; the packet's sugar piles up beside its worried flake. right bowl: plain oats (a pinch of natural sugar)
  [0, 1].forEach((i) => { const x = CX[i], hop = i ? Math.sin(Math.PI * seg(f, E.k1, E.k1 + 14)) * 26 : 0, k13 = seg(f, E.k13, E.k13 + 8), k1 = seg(f, E.k1, E.k1 + 8);
    g.save(); g.translate(0, -hop); oatBowl(g, x, CB, 380, 'I', 1, 40 + i * 5, i ? '#8E44D6' : '#C2410C', () => {
      flake(g, x + (i ? 0 : -78), CB - 58, 176, { th: FL.thin, seed: 5 + i, noShadow: true, face: { look: i ? [-0.4, -0.6] : [0.8, -0.5 + 0.3 * k13], blink: (f + i * 33) % 89 > 84 ? 1 : 0, mood: i ? 0.4 + 0.6 * k1 : 0.6 - 1.3 * k13 }, arms: i ? [0.3 + 0.7 * k1, 0.3 + 0.7 * k1] : [0.2, 0.2 + 0.8 * k13] });
      if (i === 0) sugarHeap(g, x + 62, CB - 10, 280, pour, f, 7); });
    g.restore(); });
  // the packet: drops in, tears open, tips over the left bowl and pours, then slides away to the right
  if (f >= E.pkt - 12 && gone < 1) { const [dy, [sx, sy]] = landY(f, E.pkt), px = lerp(CX[0] + 60, CX[0] + 130, tilt) + gone * 900, py = lerp(1040, 1030, tilt) + dy;
    const th = -tilt * 2.3 + Math.sin(f * 0.6) * 0.05 * tilt; g.save(); g.translate(px, py); g.scale(sx, sy); packet(g, 0, 0, 380, { open: seg(f, E.tear, E.tear + 12), tilt: th, face: { look: [-0.4, 0.5], blink: f % 79 > 75 ? 1 : 0, mood: 0.9 } }); g.restore();
    const ox = px + 159.6 * Math.sin(th), oy = py - 159.6 * Math.cos(th); sugarStream(g, ox, oy, CX[0] + 62, CB - 40, seg(tilt, 0.85, 1) * (1 - seg(f, E.pour + 40, E.pour + 48)), f); }
  chip(g, CX[0] + 40, 1150, '13 g', '#B42318', seg(f, E.sugarL + 8, E.sugarL + 16) * endA, 84);
  chip(g, NX[1], 1150, '< 1 g', '#1F7A2C', seg(f, E.k1, E.k1 + 8) * endA, 84);
  label(g, 'THE CATCH', 540, 650, 150, WHITE, seg(f, E.catchL, E.catchL + 8) * (1 - seg(f, E.pkt - 4, E.pkt + 2)), -0.02, 720);
  label(g, 'FLAVOURED', 540, 650, 140, WHITE, seg(f, E.pkt, E.pkt + 8) * (1 - seg(f, E.k13 - 6, E.k13)), -0.02, 720);
  label(g, 'MAPLE PACKET', 540, 812, 70, WHITE, seg(f, E.pour, E.pour + 8) * (1 - seg(f, E.plain - 6, E.plain)), 0, 640);
  kinetic(g, '13 g SUGAR!', 540, 655, 150, YELLOW, seg(f, E.k13, E.k13 + 8) * (1 - seg(f, E.plain - 6, E.plain)), f, E.k13, -0.04, 720);
  label(g, 'PLAIN?', 540, 650, 150, WHITE, seg(f, E.plain, E.plain + 8) * (1 - seg(f, E.k1 - 6, E.k1)), -0.02, 720);
  label(g, 'PLAIN OATS', 540, 812, 70, WHITE, seg(f, E.plain, E.plain + 8) * endA, 0, 640);
  kinetic(g, 'UNDER 1 g', 540, 655, 160, YELLOW, seg(f, E.k1, E.k1 + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.k1, -0.03, 720);
}
// ---------------- E: payoff: two bowls of plain oats, a thick and a thin flake cheering; pick your speed, keep it plain
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1150, 480, '255,240,190', 0.3);
  const ch = seg(f, E.keep, E.keep + 10), sp = seg(f, E.speed, E.speed + 10);
  [0, 1].forEach((i) => { const x = HX[i], hop = Math.sin(Math.PI * seg(f, E.keep + i * 4, E.keep + 16 + i * 4)) * 30;
    oatBowl(g, x, 1330, 360, i ? 'I' : 'R', 1, 60 + i * 5);
    flake(g, x, 1190 - hop, 290, { th: i ? FL.thin : FL.th, seed: 3 + i * 2, face: { look: [i ? -0.4 : 0.4, -0.4], blink: (f + i * 25) % 89 > 84 ? 1 : 0, mood: 0.8 + 0.2 * ch }, arms: [0.4 + 0.6 * ch, 0.4 + 0.6 * ch] }); });
  stopwatch(g, 540, 1000, 70 * back(sp), seg(f, E.speed, E.speed + 30) * 0.8, { rot: Math.sin(f * 0.2) * 0.1 * sp });
  for (let i = 0; i < 6; i++) { const q = rng(640 + i); sparkle(g, 150 + q() * 780, 820 + q() * 200, 9 + q() * 8, ch * Math.abs(Math.sin(f * 0.18 + i))); }
  kinetic(g, 'PICK YOUR SPEED', 540, 655, 120, WHITE, sp * (1 - seg(f, E.keep - 6, E.keep)), f, E.speed, -0.03, 720);
  kinetic(g, 'KEEP IT PLAIN ✓', 540, 655, 120, YELLOW, ch * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.keep, -0.03, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.slam, E.tie, E.chipP, E.chipF, E.same, E.thin, E.minL, E.k13, E.k1, E.keep].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.slam, 12), shake(f, E.dropL + 2, 7), shake(f, E.dropR + 2, 7), shake(f, E.pkt + 2, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a leaf-green square wipe; the thick and the thin flake high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#CFF7A2'); gr.addColorStop(0.55, '#3C9A3A'); gr.addColorStop(1, '#082B0F'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(236,255,222,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1780, 1060, pop);
  flake(g, lerp(330, 400, hi5), my + Math.sin(f * 0.13) * 8, 300, { th: FL.th, seed: 3, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.6 + 0.5 * hi5] });
  flake(g, lerp(750, 680, hi5), my + Math.sin(f * 0.13 + 1) * 8, 300, { th: FL.thin, seed: 5, face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 }, arms: [0.6 + 0.5 * hi5, 0.2] });
  if (hi5 > 0.9) burstFX(g, 540, my - 120, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, zoom-dive into the oats, vertical whip, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneMill, sceneCatch, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'dive' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.whipDE, d: 12, type: 'whip' }];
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
      g.fillStyle = '#F6C98A'; g.fillRect(0, 0, W, H); /* oat colour behind the incoming scene */
      g.save(); g.translate(540, 1000); g.scale(lerp(0.75, 1, e), lerp(0.75, 1, e)); g.translate(-540, -1000); g.drawImage(offB, 0, 0); g.restore();
      g.save(); g.globalAlpha = 1 - e; g.translate(UX[1], 1150); g.scale(lerp(1, 2.6, e), lerp(1, 2.6, e)); g.translate(-UX[1], -1150); g.drawImage(offA, 0, 0); g.restore(); g.globalAlpha = 1;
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
