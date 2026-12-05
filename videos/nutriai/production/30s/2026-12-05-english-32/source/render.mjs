// CalMeter English 30 s english-32 (batch 32, 2026-12-05): soybeans -> tofu, "WHERE'S THE FIBRE?".
// Requested topic kept (tofu, okara and soy milk never delivered; partial overlaps noted in SOURCES.md): equal-calorie household portions,
// USDA SR Legacy FDC 174271 (NDB 16109) "Soybeans, mature cooked, boiled, without salt" (172 kcal, 18.21 g protein, 6.0 g fibre / 100 g; cup 172 g)
// and FDC 172448 (NDB 16126) "Tofu, firm, prepared with calcium sulfate and magnesium chloride (nigari)" (78 kcal, 9.04 g protein, 0.9 g fibre / 100 g; 1/2 cup 126 g):
// 1/3 cup soybeans (57 g) = 99 kcal, 10.4 g protein, 3.4 g fibre; 1/2 cup firm tofu (126 g) = 98 kcal, 11.4 g protein, 1.1 g fibre.
// Process: the soy slurry is filtered into soy milk and okara (fibre-rich pulp); the soy milk's protein is coagulated into curds that are pressed
// (Joo, Kerr & Cavender 2023, Foods 12:3004; McHugh, IFT Food Technology "How Tofu Is Processed").
// Shared engine from english-20..31 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- soybean / tofu / fibre / protein parts (original drawings)
const SOY = '#F4D47C', SOY_D = '#B9892F', SOY_L = '#FFF3C4', HIL = '#7A4A1E', TOFU_T = '#F1E9D2', TOFU_S = '#D7C8A2', FIB = '#62C04A', FIB_D = '#2E7D2C', PROT = '#B07CFF', PROT_D = '#6A3DC8', MILK = '#FFF9EC', CLOTH = '#F3ECDA', CLOTH_D = '#CDBF9E', OKA = '#E9D7A2';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function soyM(g, x, y, s, rot, f, o = {}) {
  /* a soybean character: plump oval, brown hilum seam on the upper rim; o.arms [l, r] 0 (down) .. 1 (up) */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.glow) softGlow(g, 0, 0, s * 1.7, '255,230,150', 0.45 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd * s * 0.92, s * 0.1, sd * s * (o.reach ?? 1.45), lerp(s * 0.55, -s * 0.75, o.arms[i]), s * 0.09));
  g.fillStyle = SOY_D; g.beginPath(); g.ellipse(0, s * 0.08, s, s * 0.8, 0, 0, 7); g.fill();
  const gr = g.createRadialGradient(-s * 0.35, -s * 0.35, s * 0.05, 0, 0, s * 1.1); gr.addColorStop(0, SOY_L); gr.addColorStop(0.55, SOY); gr.addColorStop(1, '#D9A945'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, s, s * 0.8, 0, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.06); g.stroke();
  g.fillStyle = HIL; g.beginPath(); g.ellipse(s * 0.05, -s * 0.6, s * 0.3, s * 0.075, 0.04, 0, 7); g.fill(); g.fillStyle = '#D2AE72'; g.beginPath(); g.ellipse(s * 0.05, -s * 0.6, s * 0.21, s * 0.026, 0.04, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-s * 0.45, -s * 0.28, s * 0.22, s * 0.1, -0.5, 0, 7); g.fill();
  if (o.face !== false) faceOn(g, 0, s * 0.06, s * 0.13, o);
  g.restore();
}
function tofuM(g, x, y, s, rot, f, o = {}) {
  /* a firm-tofu block character: cream front face with tiny pores, lit top, shaded side; o.arms */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  const w = s, h = s * 0.8, dx = s * 0.26, dy = -s * 0.2;
  if (o.glow) softGlow(g, dx / 2, 0, s * 1.2, '255,250,225', 0.5 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd > 0 ? w / 2 + dx * 0.5 : -w / 2, s * 0.08, sd > 0 ? w / 2 + dx * 0.5 + s * 0.3 : -w / 2 - s * 0.3, lerp(s * 0.42, -s * 0.5, o.arms[i]), s * 0.055));
  poly(g, [[-w / 2, -h / 2], [-w / 2 + dx, -h / 2 + dy], [w / 2 + dx, -h / 2 + dy], [w / 2, -h / 2]]); g.fillStyle = TOFU_T; g.fill();
  poly(g, [[w / 2, -h / 2], [w / 2 + dx, -h / 2 + dy], [w / 2 + dx, h / 2 + dy], [w / 2, h / 2]]); const sg = g.createLinearGradient(w / 2, 0, w / 2 + dx, 0); sg.addColorStop(0, TOFU_S); sg.addColorStop(1, '#BFAE84'); g.fillStyle = sg; g.fill();
  const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#F0E7CF'); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h);
  const q = rng(77); g.fillStyle = 'rgba(176,152,100,0.32)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.ellipse((q() - 0.5) * w * 0.88, (q() - 0.5) * h * 0.86, s * 0.012 + q() * s * 0.01, s * 0.008, 0, 0, 7); g.fill(); }
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, s * 0.028); g.lineJoin = 'round'; g.strokeRect(-w / 2, -h / 2, w, h);
  poly(g, [[-w / 2, -h / 2], [-w / 2 + dx, -h / 2 + dy], [w / 2 + dx, -h / 2 + dy], [w / 2 + dx, h / 2 + dy], [w / 2, h / 2]], false); g.stroke(); g.beginPath(); g.moveTo(w / 2, -h / 2); g.lineTo(w / 2 + dx, -h / 2 + dy); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.roundRect(-w / 2 + s * 0.07, -h / 2 + s * 0.07, w * 0.28, s * 0.045, s * 0.02); g.fill();
  if (o.face !== false) faceOn(g, 0, s * 0.02, s * 0.075, o);
  g.restore();
}
function rope(g, x, y, len, ang, f, o = {}) {
  /* a braided green fibre rope (straight, gently swaying; 1 rope = 1 g where stated); o.t reveal; o.w width */
  const t = clamp(o.t ?? 1); if (t <= 0) return; const w = o.w ?? 34, L = Math.max(2, len * t);
  g.save(); g.translate(x, y); g.rotate(ang + Math.sin(f * 0.07 + (o.seed ?? 0)) * 0.025); if (o.glow) { g.save(); g.shadowColor = 'rgba(190,255,120,0.9)'; g.shadowBlur = 30 * o.glow; g.strokeStyle = 'rgba(190,255,120,0.6)'; g.lineWidth = w + 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.restore(); }
  g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = w + 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.strokeStyle = FIB; g.lineWidth = w; g.stroke();
  g.save(); g.beginPath(); g.rect(-w / 2, -w / 2, L + w, w); g.clip(); g.strokeStyle = FIB_D; g.lineWidth = w * 0.2; for (let u = -w; u < L + w; u += w * 0.6) { g.beginPath(); g.moveTo(u, -w / 2); g.lineTo(u + w * 0.5, w / 2); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = w * 0.13; g.beginPath(); g.moveTo(0, -w * 0.24); g.lineTo(L, -w * 0.24); g.stroke(); g.restore();
  if (t >= 1 && o.fray !== false) { g.strokeStyle = OUTLINE; g.lineWidth = 7; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(L + w * 0.3, k * w * 0.2); g.lineTo(L + w * 0.75, k * w * 0.42); g.stroke(); } g.strokeStyle = FIB; g.lineWidth = 3.5; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(L + w * 0.3, k * w * 0.2); g.lineTo(L + w * 0.75, k * w * 0.42); g.stroke(); } }
  g.restore();
}
function pBlock(g, x, y, s, rot = 0, a = 1) {
  /* a protein block (1 block = 1 g where stated): violet cube with a lit top */
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); const d = s * 0.25;
  poly(g, [[-s / 2, -s / 2], [-s / 2 + d, -s / 2 - d], [s / 2 + d, -s / 2 - d], [s / 2, -s / 2]]); g.fillStyle = '#DCC8FF'; g.fill();
  poly(g, [[s / 2, -s / 2], [s / 2 + d, -s / 2 - d], [s / 2 + d, s / 2 - d], [s / 2, s / 2]]); g.fillStyle = PROT_D; g.fill();
  g.fillStyle = PROT; g.fillRect(-s / 2, -s / 2, s, s);
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.07); g.lineJoin = 'round'; g.strokeRect(-s / 2, -s / 2, s, s); poly(g, [[-s / 2, -s / 2], [-s / 2 + d, -s / 2 - d], [s / 2 + d, -s / 2 - d], [s / 2 + d, s / 2 - d], [s / 2, s / 2]], false); g.stroke(); g.beginPath(); g.moveTo(s / 2, -s / 2); g.lineTo(s / 2 + d, -s / 2 - d); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-s / 2 + s * 0.12, -s / 2 + s * 0.12, s * 0.32, s * 0.11); g.restore();
}
function mCup(g, cx, base, w, h, frac, content) {
  /* a glass measuring cup with fill marks; content(level) draws inside the glass below the fill line */
  const top = base - h, tw = w / 2, bw = w * 0.42; softShadow(g, cx, base + 8, w * 0.62, 18, 0.28);
  const body = () => { g.beginPath(); g.moveTo(cx - tw, top); g.lineTo(cx + tw, top); g.lineTo(cx + bw, base); g.lineTo(cx - bw, base); g.closePath(); };
  g.save(); body(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fill(); g.clip(); const lvl = base - h * frac; g.save(); g.beginPath(); g.rect(cx - w, lvl, 2 * w, base - lvl + 4); g.clip(); content(lvl); g.restore(); g.restore();
  g.strokeStyle = 'rgba(50,30,50,0.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (const fr of [1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4]) { const yy = base - h * fr, xl = lerp(cx - bw, cx - tw, fr) + 14; g.beginPath(); g.moveTo(xl, yy); g.lineTo(xl + (Math.abs(fr - 0.5) < 0.01 ? 60 : 38), yy); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; body(); g.stroke();
  g.beginPath(); g.moveTo(cx + tw * 0.97, top + h * 0.14); g.quadraticCurveTo(cx + tw + 95, top + h * 0.2, cx + tw + 62, top + h * 0.58); g.quadraticCurveTo(cx + tw + 36, top + h * 0.82, cx + bw + 8, base - h * 0.14); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - tw * 0.72, top + 28); g.lineTo(cx - bw * 0.72, base - 28); g.stroke();
}
function okaraHeap(g, cx, cy, w, f, glow = 0) {
  /* okara: a crumbly cream pulp with short green fibre ropes through it */
  const q = rng(41); for (let i = 0; i < 40; i++) { const a = q() * Math.PI, r = Math.sqrt(q()); const x = cx + Math.cos(a) * r * w * 0.5 * (q() < 0.5 ? -1 : 1), y = cy - Math.abs(Math.sin(a)) * r * w * 0.28 + 10; g.fillStyle = q() < 0.5 ? OKA : '#F6EACB'; g.strokeStyle = 'rgba(80,50,20,0.55)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 16 + q() * 14, 11 + q() * 8, q() * 3, 0, 7); g.fill(); g.stroke(); }
  for (let i = 0; i < 5; i++) { const q2 = rng(60 + i); rope(g, cx - w * 0.36 + q2() * w * 0.5, cy - 30 - q2() * w * 0.16, 80 + q2() * 50, (q2() - 0.5) * 0.9, f, { w: 16, seed: i, glow }); }
}
function bag(g, cx, top, w, h, f, o = {}) {
  /* an open cheesecloth bundle: four corners gathered up loosely, okara pulp heaped in the mouth, fibre ropes sticking out; o.sq squeeze; o.ropes 0..1 */
  const sq = o.sq ?? 0, bw = w * (1 - 0.14 * sq), bh = h * (1 + 0.05 * sq), my = top + h * 0.28; // mouth line
  softShadow(g, cx, top + bh + 26, bw * 0.45, 16, 0.25);
  const body = () => { g.beginPath(); g.moveTo(cx - bw * 0.42, my); g.bezierCurveTo(cx - bw * 0.62, my + bh * 0.25, cx - bw * 0.58, top + bh, cx, top + bh); g.bezierCurveTo(cx + bw * 0.58, top + bh, cx + bw * 0.62, my + bh * 0.25, cx + bw * 0.42, my); g.closePath(); };
  // back flaps (behind the pulp)
  const flap = (x0, x1, tipx, tipy, shade) => { g.beginPath(); g.moveTo(x0, my + 6); g.quadraticCurveTo((x0 + tipx) / 2 - 10, (my + tipy) / 2, tipx, tipy); g.quadraticCurveTo((x1 + tipx) / 2 + 10, (my + tipy) / 2 + 10, x1, my + 6); g.closePath(); g.fillStyle = shade; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke(); };
  const wob = Math.sin(f * 0.08) * 6;
  flap(cx - bw * 0.3, cx + bw * 0.02, cx - bw * 0.22 + wob, my - h * 0.36, '#E4D9BE'); flap(cx - bw * 0.02, cx + bw * 0.3, cx + bw * 0.2 - wob, my - h * 0.4, '#E4D9BE');
  // pulp heaped in the mouth with fibre ropes poking out
  const qq = rng(52); for (let i = 0; i < 16; i++) { const x = cx + (qq() - 0.5) * bw * 0.72, y = my - 6 - qq() * h * 0.1; g.fillStyle = qq() < 0.5 ? OKA : '#F6EACB'; g.strokeStyle = 'rgba(80,50,20,0.6)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 20 + qq() * 14, 14 + qq() * 8, qq() * 3, 0, 7); g.fill(); g.stroke(); }
  if (o.ropes > 0) for (let i = 0; i < 4; i++) rope(g, cx + (i - 1.5) * bw * 0.16, my - 10, h * 0.42 + i * 12, -Math.PI / 2 + (i - 1.5) * 0.42, f, { w: Math.max(14, w * 0.065), t: seg(o.ropes, i * 0.1, 0.6 + i * 0.1), seed: i * 1.7 });
  // cloth body
  body(); const gr = g.createRadialGradient(cx - bw * 0.2, my + bh * 0.3, 20, cx, my + bh * 0.4, bw * 0.8); gr.addColorStop(0, '#FFFCF3'); gr.addColorStop(1, CLOTH_D); g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip(); g.strokeStyle = 'rgba(140,120,80,0.16)'; g.lineWidth = 2; for (let i = -30; i < 30; i++) { g.beginPath(); g.moveTo(cx + i * 14, my); g.lineTo(cx + i * 14, top + bh); g.stroke(); }
  g.strokeStyle = 'rgba(120,96,60,0.4)'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * bw * 0.16, my + 8); g.quadraticCurveTo(cx + k * bw * 0.22, my + bh * 0.35, cx + k * bw * 0.12, top + bh - 16); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(cx - bw * 0.26, my + bh * 0.3, bw * 0.08, bh * 0.16, 0.2, 0, 7); g.fill(); g.restore();
  body(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke();
  // front flaps (corners flopping outward)
  flap(cx - bw * 0.46, cx - bw * 0.12, cx - bw * 0.62 - wob, my - h * 0.2, CLOTH); flap(cx + bw * 0.12, cx + bw * 0.46, cx + bw * 0.62 + wob, my - h * 0.22, CLOTH);
}
function stream(g, x0, y0, x1, y1, f, w, col = MILK, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = w + 8; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + (x1 - x0) * 0.2, (y0 + y1) / 2, x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = w * 0.25; g.setLineDash([22, 30]); g.lineDashOffset = -f * 9; g.stroke(); g.setLineDash([]); g.restore(); }
function pot(g, cx, rim, w, f, fill = 0.7, back = true) {
  /* a steel pot seen from the front, soy milk inside up to `fill` of the visible inner depth */
  const rx = w / 2, ry = w * 0.12, h = w * 0.62;
  if (back) { g.fillStyle = '#5E6B78'; g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = MILK; g.beginPath(); g.ellipse(cx, rim + ry * 0.35 + (1 - fill) * 30, rx * 0.92, ry * 0.8, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(200,180,140,0.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx + Math.sin(f * 0.1) * 20, rim + ry * 0.35 + (1 - fill) * 30, rx * 0.5, ry * 0.32, 0, 0, 7); g.stroke(); return; }
  const gr = g.createLinearGradient(cx - rx, 0, cx + rx, 0); gr.addColorStop(0, '#8D9AA8'); gr.addColorStop(0.35, '#E6ECF2'); gr.addColorStop(0.6, '#B5C0CC'); gr.addColorStop(1, '#6E7B89'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(cx - rx, rim); g.lineTo(cx - rx * 0.94, rim + h); g.ellipse(cx, rim + h, rx * 0.94, ry, 0, Math.PI, 0, true); g.lineTo(cx + rx, rim); g.ellipse(cx, rim, rx, ry, 0, 0, Math.PI); g.closePath(); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx + sd * rx, rim + 40); g.lineTo(cx + sd * (rx + 60), rim + 34); g.lineTo(cx + sd * (rx + 60), rim + 70); g.lineTo(cx + sd * rx, rim + 76); g.fillStyle = '#3B4652'; g.fill(); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - rx * 0.62, rim + 30, 18, h - 60);
}

// ---------------- frame-0 candidates: A = a big tofu block shrugging on a dark indigo stage with one short fibre rope, a soybean beside it holding three;
// B = a muslin bag of ground soybeans being wrung over a pot, soy milk pouring out, fibre ropes poking out of the bag (warm dark kitchen)
function stageA(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#4D3B91'); bg.addColorStop(0.55, '#251952'); bg.addColorStop(1, '#0D0723'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(220,210,255,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  g.fillStyle = '#17103A'; g.beginPath(); g.ellipse(540, 1680, 820, 190, 0, 0, 7); g.fill(); softGlow(g, 600, 1500, 460, '255,240,200', 0.28);
}
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stageA(g, ph);
  const bob = still ? 0 : Math.sin(f * 0.09) * 8, bob2 = still ? 0 : Math.sin(f * 0.11) * 6;
  // the soybean (left) proudly holds up three fibre ropes in one hand (illustrative 3 : 1, close to 3.4 g : 1.1 g)
  const wig = still ? 0 : 0.5 * Math.sin(Math.PI * seg(f, E.poke, E.poke + 14)), hop = still ? 0 : Math.sin(Math.PI * seg(f, E.drop - 2, E.drop + 10)) * 26;
  for (let i = 0; i < 3; i++) rope(g, 372, 1206 - bob2 - hop, 225, -Math.PI / 2 - 0.05 + (i - 1) * (0.26 + 0.08 * wig), ph, { w: 30, seed: i * 1.3, glow: still ? 0.35 : 0.35 + 0.5 * wig });
  soyM(g, 235, 1275 - bob2 - hop, 125, 0, ph, { look: [0.6, -0.3], mood: 1, arms: [0.35, 0.85], reach: 1.1, blink: !still && f % 89 > 84 ? 1 : 0 });
  // "Soybeans become tofu": small beans hop into the tofu, which pops
  if (!still) for (let i = 0; i < 4; i++) { const t = seg(f, E.drop + 6 + i * 6, E.drop + 22 + i * 6); if (t <= 0 || t >= 1) continue; const [x, y] = flight({ x: 300, y: 1100 }, { x: 590, y: 1300 }, eio(t), 300); soyM(g, x, y, 44, t * 7, f, { look: [0.7, 0.3], mood: 0.8 }); }
  const land = still ? 1 : 1 - 0.3 * Math.sin(Math.PI * seg(f, E.pop - 4, E.pop + 10)), [sx, sy] = squash(land);
  const look = still || f < E.drop + 6 ? [-0.75, -0.25] : (f < E.look ? [-0.3, -0.6] : [-0.8, -0.2]);
  const arm = still ? 0.72 : 0.72 + 0.12 * Math.sin(Math.PI * seg(f, E.look - 2, E.look + 10));
  g.save(); g.translate(600, 1560); g.scale(sx, sy); g.translate(-600, -1560);
  // tofu keeps just one short rope (held up in its right hand)
  rope(g, 912, 1245 + bob, 225, -Math.PI / 2 - 0.1, ph, { w: 28, seed: 2.2 });
  tofuM(g, 590, 1335 + bob, 350, -0.03, ph, { look, mood: 0.1, arms: [still ? 0.1 : 0.1, arm], blink: !still && f % 97 > 92 ? 1 : 0 }); g.restore();
  if (!still) burstFX(g, 630, 1300, seg(f, E.pop - 2, E.pop + 14), 200, 330, 16);
  const qs = still ? 1 : 1 + 0.25 * Math.sin(Math.PI * seg(f, E.look, E.look + 12));
  g.save(); g.translate(745, 1065 + bob); g.rotate(0.15); g.scale(qs, qs); g.lineJoin = 'round'; g.font = '900 200px NDisplay'; g.textAlign = 'center'; g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeText('?', 0, 0); text(g, '?', 0, 0, '900 200px NDisplay', '#FFFFFF', 'center', 0, 'deco'); g.restore();
  for (let i = 0; i < 5; i++) { const q = rng(330 + i); sparkle(g, 380 + q() * 520, 1000 + q() * 520, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i))); }
}
function stageB(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#8A4F2A'); bg.addColorStop(0.55, '#41200F'); bg.addColorStop(1, '#150803'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1200); g.rotate(ph * 0.002); g.fillStyle = 'rgba(255,220,170,0.05)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
}
function squeezeB(g, f, still = false) {
  const ph = still ? 0 : f; stageB(g, ph); softGlow(g, 540, 1250, 420, '255,230,180', 0.3);
  pot(g, 540, 1590, 560, ph, 0.7, true);
  stream(g, 540, 1460, 540, 1610, ph, 30, MILK, 1);
  const sq = still ? 0.6 : 0.6 + 0.2 * Math.sin(f * 0.2);
  bag(g, 540, 1010, 440, 420, ph, { sq, ropes: 1 });
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.lineCap = 'round'; for (const sd of [-1, 1]) { g.beginPath(); g.arc(540, 1020, 120, sd > 0 ? -0.6 : Math.PI - 0.1, sd > 0 ? 0.1 : Math.PI + 0.6); g.stroke(); } g.restore();
  pot(g, 540, 1590, 560, ph, 0.7, false);
  soyM(g, 850, 1560, 70, 0.2, ph, { look: [-0.6, -0.6], mood: 0.5, arms: [0.9, 0.2] });
}
function heroWords(g, a, big = false, which = 'A') { if (a <= 0) return; label(g, "WHERE'S THE", 540, big ? 560 : 600, big ? 160 : 132, WHITE, a, -0.03, big ? 800 : 700); label(g, 'FIBRE?', 540, big ? 790 : 770, big ? 240 : 180, YELLOW, a, -0.03, big ? 790 : 720); }
const WIN = 'A';
function sceneHook(g, f) { if (WIN === 'A') heroA(g, f); else squeezeB(g, f); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a); g.restore(); }

// ---------------- B/C: equal-calorie portions: 1/3 cup soybeans vs 1/2 cup firm tofu; protein towers (1 block = 1 g); fibre ropes (1 rope = 1 g)
function chip(g, cx, cy, s, col, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = '900 76px NDisplay'; const w = g.measureText(s).width + 56; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -58, w, 92, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, 12, '900 76px NDisplay', col, 'center', 0, 'fig'); g.restore(); }
function sceneCups(g, f, jit, cam) {
  bgScene(g, '#FFEBD0', '#E59A55', f, 121, 540, 1000, cam);
  g.fillStyle = '#FFF4E4'; g.fillRect(-300, 1380, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, 1380); g.lineTo(W + 300, 1380); g.stroke();
  const C = [{ cx: 300, f0: E.cupL, frac: 1 / 3, kind: 'soy' }, { cx: 780, f0: E.cupR, frac: 1 / 2, kind: 'tofu' }];
  const out = seg(f, E.fib - 4, E.fib + 8);
  C.forEach((c, ci) => {
    const land = bounce(seg(f, c.f0 - 8, c.f0 + 10)); if (f < c.f0 - 8) return; const dy = lerp(-900, 0, land), base = 1372 + dy;
    mCup(g, c.cx, base, 330, 370, c.frac, (lvl) => {
      if (c.kind === 'soy') { g.fillStyle = '#E8C46A'; g.fillRect(c.cx - 200, lvl, 400, 400); for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) { const q = rng(800 + r * 10 + k); soyM(g, c.cx - 125 + k * 50 + (r % 2) * 25, base - 16 - r * 30, 26, q() * 1.2 - 0.6, f, { face: r === 0 && k === 2, look: [0.3, -0.5], mood: 0.9 }); } }
      else { g.fillStyle = '#F6EEDA'; g.fillRect(c.cx - 200, lvl, 400, 400); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const q = rng(900 + r * 10 + k); tofuM(g, c.cx - 96 + k * 62 + (r % 2) * 20, base - 34 - r * 50, 54, q() * 0.5 - 0.25, f, { face: r === 0 && k === 1, look: [-0.3, -0.5], mood: 0.9 }); } }
    });
    const lab = [[c.kind === 'soy' ? '1/3 CUP' : '1/2 CUP', OUTLINE, c.f0 + 4, E.prot - 2], [ci ? '11 g' : '10 g', PROT_D, ci ? E.t11 : E.t10, E.fib - 2], [ci ? '1 g' : '3.5 g', FIB_D, ci ? E.r1 : E.r35, E.dive]];
    for (const [s, col, a0, a1] of lab) chip(g, c.cx, base - 80, s, col, seg(f, a0, a0 + 6) * (1 - seg(f, a1 - 4, a1)));
    // calories: a flame badge counts up to the rounded USDA value (soybeans 98.6 -> 99, tofu 98.3 -> 98 kcal)
    const kb = seg(f, E.kcal - 4 + ci * 4, E.kcal + 8 + ci * 4) * (1 - seg(f, E.prot - 6, E.prot + 2)); if (kb > 0) { const n = Math.round(lerp(0, 99 - ci, eo(seg(f, E.kcal + ci * 4, E.kcal + 26 + ci * 4)))); g.save(); g.translate(c.cx, 870 + Math.sin(f * 0.12 + ci) * 6); g.scale(back(kb), back(kb)); g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke(); g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill(); text(g, String(n), 0, 62, '900 70px NDisplay', OUTLINE, 'center', 0, 'fig'); g.restore(); }
    // protein tower: blocks fly out of the cup and stack in three columns (10.4 vs 11.4; 1 block = 1 g)
    const nb = ci ? 11.4 : 10.4;
    for (let i = 0; i < Math.ceil(nb); i++) { const t = seg(f, E.prot + 4 + i * 2.2 + ci * 3, E.prot + 18 + i * 2.2 + ci * 3); if (t <= 0) continue; const col = i % 3, row = Math.floor(i / 3); const tx = c.cx - 60 + col * 60, ty = 960 - row * 58; const [x, y] = flight({ x: c.cx, y: base - 200 }, { x: tx, y: ty }, eio(t), 120);
      const fr = Math.min(1, nb - i), yo = (1 - out) * 0 + out * 700 * eo(out); g.save(); if (fr < 1 && t >= 1) { g.beginPath(); g.rect(tx - 60, ty + 26 - 52 * fr - 14, 140, 52 * fr + 20); g.clip(); } pBlock(g, x, y + yo, 50, t < 1 ? (1 - t) * 2 : 0, 1 - out); g.restore(); }
    // fibre ropes: 3.4 vs 1.1 ropes rise above the cups (1 rope = 1 g)
    const nr = ci ? 1.13 : 3.44; for (let i = 0; i < Math.ceil(nr); i++) { const t = seg(f, E.fib + 6 + i * 6 + ci * 4, E.fib + 22 + i * 6 + ci * 4); if (t <= 0) continue; const fr = Math.min(1, nr - i), L = 250 * fr; rope(g, c.cx - 125, lerp(base - 60, 990 - i * 66, eo(t)), L, 0, f, { w: 36, seed: i + ci * 3, fray: fr >= 1, glow: ci === 0 ? 0.6 * seg(f, E.r35, E.r35 + 8) : 0 }); }
  });
  kinetic(g, '100 kcal EACH', 540, 625, 120, YELLOW, seg(f, E.k100, E.k100 + 8) * (1 - seg(f, E.prot - 6, E.prot)), f, E.k100, -0.02, 680);
  label(g, 'PROTEIN', 540, 625, 130, '#E2D2FF', seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.fib - 6, E.fib)), -0.02, 680);
  label(g, 'FIBRE', 540, 625, 140, '#9BEA6E', seg(f, E.fib, E.fib + 8) * (1 - seg(f, E.dive - 6, E.dive)), -0.02, 680);
}

// ---------------- D: how tofu is made: slurry strained through muslin (okara stays), soy milk curdled, curds pressed (camera pans down)
function strainer(g, cx, rim, w, f, fill, lift) {
  /* a muslin-lined strainer basket; fill 0..1 = slurry level; lift 0..1 gathers the cloth corners up around the okara */
  const rx = w / 2, d = w * 0.42; g.save(); g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.closePath(); g.fillStyle = '#C9D2DA'; g.fill(); g.clip();
  g.strokeStyle = 'rgba(70,80,90,0.35)'; g.lineWidth = 2; for (let x = cx - rx; x < cx + rx; x += 16) { g.beginPath(); g.moveTo(x, rim); g.lineTo(x, rim + d); g.stroke(); } for (let y = rim; y < rim + d; y += 16) { g.beginPath(); g.moveTo(cx - rx, y); g.lineTo(cx + rx, y); g.stroke(); }
  g.fillStyle = 'rgba(243,236,218,0.92)'; g.beginPath(); g.ellipse(cx, rim, rx - 14, d - 16, 0, 0, Math.PI); g.fill(); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.stroke();
  g.fillStyle = '#4F5D6B'; g.beginPath(); g.ellipse(cx, rim, rx, 30, 0, 0, 7); g.fill(); g.stroke();
  if (fill > 0) { g.fillStyle = mix('#E7D6A8', '#EBDDB5', 0.5); g.beginPath(); g.ellipse(cx, rim + 6, (rx - 18) * Math.min(1, 0.6 + fill * 0.4), 24 * fill + 4, 0, 0, 7); g.fill(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - rx, rim); g.lineTo(cx - rx - 160, rim - 40); g.stroke(); g.strokeStyle = '#6E7B89'; g.lineWidth = 8; g.stroke();
  // cloth edges draping over the rim (lifting into a bundle)
  g.fillStyle = CLOTH; g.strokeStyle = OUTLINE; g.lineWidth = 5; for (const sd of [-1, 1]) { const x0 = cx + sd * (rx - 10), ty = rim - 10 - lift * 170; g.beginPath(); g.moveTo(x0, rim - 6); g.quadraticCurveTo(x0 + sd * 40, rim + 30 - lift * 60, x0 + sd * 30 - sd * lift * 120, rim + 70 - lift * 250); g.quadraticCurveTo(x0 - sd * 30 - sd * lift * 60, ty, x0 - sd * 60, rim - 4); g.closePath(); g.fill(); g.stroke(); }
}
function glassBowl(g, cx, rim, w, f, level, front) {
  const rx = w / 2, d = w * 0.5, ry = w * 0.1;
  if (!front) { g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.fill(); g.fillStyle = 'rgba(210,235,250,0.35)'; g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.fill();
    if (level > 0) { const ly = rim + d * (1 - level); g.save(); g.beginPath(); g.ellipse(cx, rim, rx - 6, d - 6, 0, 0, Math.PI); g.clip(); g.fillStyle = MILK; g.fillRect(cx - rx, ly, w, d + 10); g.restore(); const lw = Math.sqrt(Math.max(0, 1 - ((ly - rim) / d) ** 2)) * (rx - 6); g.fillStyle = '#FFFDF6'; g.beginPath(); g.ellipse(cx, ly, lw, ry * lw / rx, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,170,130,0.6)'; g.lineWidth = 3; g.stroke(); } return; }
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.ellipse(cx, rim, rx, d, 0, 0, Math.PI); g.stroke(); g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.ellipse(cx, rim, rx * 0.86, d * 0.84, 0, 2.2, 2.75); g.stroke();
}
function sceneStrain(g, f, jit, cam) {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FBE6C6'); bg.addColorStop(1, '#D99A5B'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1000); g.rotate(f * 0.002); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1800, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  const pan = 600 * eio(seg(f, E.pan, E.pan + 26)), exitS = 520 * eio(seg(f, E.pan - 4, E.pan + 22)); g.save(); g.translate(0, -pan);
  const bowlRim = 1330, drain = seg(f, E.drain, E.pan + 10);
  glassBowl(g, 540, bowlRim, 640, f, 0.1 + 0.55 * drain, false);
  // curds: protein blocks drift together and clump into white curds (after the coagulant drops)
  const cd = seg(f, E.curd, E.curd + 34), pr = seg(f, E.press - 10, E.press + 4), gone = seg(f, E.block - 2, E.block + 4);
  if (f > E.drops - 10 && gone < 1) for (let i = 0; i < 12; i++) { const q = rng(1200 + i); const x0 = 540 + (q() - 0.5) * 460, y0 = bowlRim + 90 + q() * 150, xc = 540 + (q() - 0.5) * 150, yc = bowlRim + 170 + (q() - 0.5) * 60; const x = lerp(x0, xc, eio(cd)) + Math.sin(f * 0.1 + i) * 6 * (1 - cd), y = lerp(y0, yc, eio(cd));
      g.save(); g.globalAlpha = 1 - gone; g.fillStyle = '#FFFFFF'; g.strokeStyle = 'rgba(120,100,80,0.7)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 30 + 16 * cd, 22 + 10 * cd, q() * 2, 0, 7); g.fill(); g.stroke(); pBlock(g, x, y, 22, q() * 0.6, 1); g.restore(); }
  glassBowl(g, 540, bowlRim, 640, f, 0, true);
  // the strainer above the bowl; slurry poured in from a jug; soy milk drains through
  if (exitS < 515) { g.save(); g.globalAlpha *= 1 - seg(exitS, 300, 515); g.translate(0, -exitS);
    const sRim = 960, fill = seg(f, E.pour + 4, E.drain + 10) * (1 - 0.5 * seg(f, E.drain, E.okara));
    const ja = seg(f, E.pour - 8, E.pour + 4) * (1 - seg(f, E.drain + 16, E.drain + 26)); if (ja > 0) { g.save(); g.translate(lerp(-200, 250, eo(ja)), 700); g.rotate(lerp(0, 1.0, seg(f, E.pour - 2, E.pour + 8))); g.lineJoin = 'round'; const jb = () => { g.beginPath(); g.moveTo(-70, -110); g.lineTo(70, -110); g.lineTo(98, -128); g.lineTo(90, -96); g.lineTo(90, 110); g.lineTo(-90, 110); g.closePath(); }; g.strokeStyle = OUTLINE; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-82, -70); g.bezierCurveTo(-150, -60, -150, 50, -88, 60); g.stroke(); jb(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill(); g.save(); jb(); g.clip(); g.fillStyle = '#E7D3A2'; g.fillRect(-120, -40 + 60 * seg(f, E.pour + 4, E.drain + 10), 240, 200); g.restore(); g.strokeStyle = OUTLINE; g.lineWidth = 7; jb(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.beginPath(); g.moveTo(-58, -80); g.lineTo(-72, 80); g.stroke(); g.restore(); }
    if (ja > 0.6 && f < E.drain + 18) stream(g, 360, 760, 520, sRim - 10, f, 34, '#E7D3A2', 1);
    if (f > E.drain - 4 && f < E.pan + 16) for (let k = 0; k < 3; k++) stream(g, 500 + k * 40, sRim + 230, 505 + k * 38, bowlRim - 10 + exitS, f + k * 7, 12, MILK, seg(f, E.drain - 4, E.drain + 6) * (1 - seg(f, E.pan + 4, E.pan + 16)));
    const lift = eio(seg(f, E.okara - 6, E.okara + 10)); strainer(g, 540, sRim, 640, f, fill, lift * 0.3);
    if (f > E.drain + 8) { const s = seg(f, E.drain + 8, E.okara); g.save(); g.translate(0, -lift * 70); okaraHeap(g, 540, sRim + 10, 420 * (0.6 + 0.4 * s), f, seg(f, E.rich, E.rich + 8) * (1 - seg(f, E.pan - 4, E.pan + 4))); g.restore(); }
  g.restore(); }
  // coagulant drops from a spoon, then the mould + press, then the tofu block
  const sp = seg(f, E.drops - 10, E.drops) * (1 - seg(f, E.curd + 20, E.curd + 30)); if (sp > 0) { g.save(); g.translate(lerp(1250, 700, eo(sp)), bowlRim - 160); g.rotate(-0.5); g.strokeStyle = OUTLINE; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(220, -60); g.stroke(); g.strokeStyle = '#C9D2DA'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#C9D2DA'; g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(-30, 8, 46, 26, 0.2, 0, 7); g.fill(); g.stroke(); g.restore();
    for (let i = 0; i < 4; i++) { const t = ((f - E.drops) * 0.05 + i / 4) % 1; if (f < E.drops) continue; g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.arc(660 + i * 8, lerp(bowlRim - 130, bowlRim + 40, t), 9, 0, 7); g.fill(); g.stroke(); } }
  if (pr > 0 && gone < 1) { const my = lerp(bowlRim - 700, bowlRim + 60, bounce(pr)); g.save(); g.globalAlpha = 1 - gone; g.fillStyle = '#C98A4E'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.fillRect(400, my, 280, 210); g.strokeRect(400, my, 280, 210); g.fillStyle = '#A86A33'; for (let k = 0; k < 4; k++) g.fillRect(412 + k * 68, my + 14, 12, 182); const py = my - 90 + 70 * seg(f, E.press, E.press + 10); g.fillStyle = '#8A5426'; g.fillRect(420, py, 240, 40); g.strokeRect(420, py, 240, 40); g.fillRect(525, py - 90, 30, 90); g.strokeRect(525, py - 90, 30, 90); g.restore();
    for (let i = 0; i < 6; i++) { const t = seg(f, E.press + 4 + i, E.press + 16 + i); if (t <= 0 || t >= 1) continue; g.fillStyle = 'rgba(255,248,215,0.95)'; g.strokeStyle = OUTLINE; g.lineWidth = 2; const sd = i % 2 ? 1 : -1; g.beginPath(); g.arc(540 + sd * (150 + 120 * t), my + 120 - 80 * Math.sin(Math.PI * t), 10, 0, 7); g.fill(); g.stroke(); } }
  const tb = seg(f, E.block, E.block + 12); if (tb > 0) { const [sx, sy] = squash(0.62 + 0.38 * tb); g.save(); g.translate(540, bowlRim + 180); g.scale(sx * back(tb), sy * back(tb)); tofuM(g, 0, -90, 280, -0.03, f, { look: [0, -0.4], mood: 0.9, arms: [0.8, 0.8], glow: 1 - tb * 0.5 }); g.restore(); burstFX(g, 560, bowlRim + 20, seg(f, E.block, E.block + 14), 120, 300, 16); }
  g.restore();
  label(g, 'OKARA', 540, 630, 150, YELLOW, seg(f, E.okara, E.okara + 8) * (1 - seg(f, E.rich - 6, E.rich)), -0.02, 680);
  label(g, 'FIBRE-RICH PULP', 540, 630, 110, '#9BEA6E', seg(f, E.rich, E.rich + 8) * (1 - seg(f, E.pan - 4, E.pan + 2)), -0.02, 680);
  label(g, 'PROTEIN CURDS', 540, 630, 116, '#E2D2FF', seg(f, E.curds, E.curds + 8) * (1 - seg(f, E.press - 6, E.press)), -0.02, 680);
  kinetic(g, 'PRESSED', 540, 630, 140, WHITE, seg(f, E.press + 2, E.press + 10) * (1 - seg(f, E.whipDE - 6, E.whipDE)), f, E.press + 2, -0.02, 680);
}

// ---------------- E: the payoff: tofu hugs its protein blocks; the whole soybean holds its fibre ropes
function scenePayoff(g, f, jit, cam) {
  bgScene(g, '#E8FFF3', '#5FC79F', f, 131, 540, 1050, cam);
  g.fillStyle = '#2F8F6E'; g.beginPath(); g.ellipse(540, 1590, 760, 170, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.ellipse(540, 1560, 640, 110, 0, 0, 7); g.fill();
  const tp = back(seg(f, E.tofuHero - 6, E.tofuHero + 8)), bp2 = back(seg(f, E.beanHero - 6, E.beanHero + 8)), bob = Math.sin(f * 0.1) * 6, BASE = 1440, B = 58;
  const ped = (cx, n, t0) => { let hgt = 0; for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), c = i % 4, inRow = Math.min(4, n - r * 4), x = cx + (c - (inRow - 1) / 2) * B, y = BASE - B / 2 - r * B; const t = t0 === null ? 1 : back(seg(f, t0 + r * 5 + c * 1.2, t0 + r * 5 + c * 1.2 + 7)); if (t <= 0) continue; g.save(); g.translate(x, y + B / 2); g.scale(t, t); g.translate(-x, -y - B / 2); pBlock(g, x, y, B - 4, 0, 1); g.restore(); } for (let r = 0; r * 4 < n; r++) hgt += B * (t0 === null ? 1 : eo(seg(f, t0 + r * 5, t0 + r * 5 + 6))); return hgt; };
  // tofu (right, as in the hook) rises on its 11 protein blocks and keeps one short fibre rope
  g.save(); g.translate(640, BASE); g.scale(tp, tp); g.translate(-640, -BASE);
  const th = ped(640, 11, E.tProt - 4), ty = BASE - th - 116 + bob * 0.5;
  rope(g, 910, ty - 71, 210, -Math.PI / 2 - 0.1, f, { w: 26, seed: 2.2, t: seg(f, E.tFib + 6, E.tFib + 16) });
  tofuM(g, 640, ty, 290, -0.03, f, { look: f < E.beanHero ? [0.3, -0.4] : [-0.7, -0.2], mood: 1, arms: [0.1, 0.72], glow: 0.6 * seg(f, E.tProt, E.tProt + 8) * (1 - seg(f, E.tFib - 6, E.tFib + 6)) }); g.restore();
  // soybean (left, as in the hook) on its 10 protein blocks, holding up three fibre ropes
  g.save(); g.translate(260, BASE); g.scale(bp2, bp2); g.translate(-260, -BASE);
  const bh = ped(260, 10, null), by = BASE - bh - 120 - bob * 0.5, rg = seg(f, E.tFib, E.tFib + 8);
  for (let i = 0; i < 3; i++) rope(g, 395, by - 75, 210, -Math.PI / 2 - 0.05 + (i - 1) * 0.26, f, { w: 30, seed: i * 1.3, t: seg(f, E.tFib - 4 + i * 3, E.tFib + 10 + i * 3), glow: 0.5 * rg });
  soyM(g, 260, by, 135, 0, f, { look: [0.5, -0.3], mood: 1, arms: [0.35, lerp(0.3, 0.85, rg)], reach: 1.0 }); g.restore();
  label(g, 'TOFU: PROTEIN', 540, 640, 116, '#E2D2FF', seg(f, E.tProt, E.tProt + 8) * (1 - seg(f, E.tFib - 6, E.tFib)), -0.02, 680);
  label(g, 'BEAN: FIBRE', 540, 640, 124, '#9BEA6E', seg(f, E.tFib, E.tFib + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), -0.02, 680);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.pop, E.k100, E.t11, E.r1, E.okara, E.curds, E.block, E.tProt, E.tFib].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.cupL + 2, 8), shake(f, E.cupR + 2, 8), shake(f, E.block + 2, 7)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a tofu-white square wipe; tofu and soybean high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c); g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.restore(); g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.restore();
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#4D3B91'); gr.addColorStop(0.6, '#251952'); gr.addColorStop(1, '#0D0723'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(230,220,255,0.07)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 34, E.cta + 44) * (1 - seg(f, E.cta + 60, E.cta + 70)), my = lerp(1700, 1020, pop);
  tofuM(g, lerp(350, 410, hi5), my + Math.sin(f * 0.13) * 8, 200, -0.05, f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1 });
  soyM(g, lerp(760, 690, hi5), my + 10 + Math.sin(f * 0.13 + 1) * 8, 100, 0.05, f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1 });
  if (hi5 > 0.9) burstFX(g, 560, my - 100, seg(f, E.cta + 42, E.cta + 56), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the soybean cup, vertical whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneCups, sceneStrain, scenePayoff];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 300, cy: 1180 }, { at: E.whipDE, d: 12, type: 'whipV' }];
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
    else { const e = eio(p); { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FBE6C6'); bg.addColorStop(1, '#D99A5B'); g.globalAlpha = 1; g.fillStyle = bg; g.fillRect(0, 0, W, H); } /* the incoming scene's background under the dive, so the margins never show stale pixels */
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
  if (which === 'A') heroA(g, 0, true); else squeezeB(g, 0, true);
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
