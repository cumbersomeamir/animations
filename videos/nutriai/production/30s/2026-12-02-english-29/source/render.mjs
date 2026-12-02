// CalMeter English 30 s english-29 (batch 29, 2026-12-02): why frozen peas can stay sweet, "FROZEN BUT SWEET?".
// Requested topic kept: peas appeared only in english-14 (edamame vs peas: protein/fat per 100 g); post-harvest sugar loss, blanching/freezing and
// taste vs nutrition were never covered. Batch 28 was egg white vs yolk protein.
// Sources: University of Illinois Extension (Peas): sweetness deteriorates rapidly; "As much as 40% of the sugar is converted in a few hours" even in the
// fridge. NCHFP (Blanching Vegetables): blanching "stops enzyme actions which can cause loss of flavor, color and texture"; green peas 1 1/2 min.
// Rickman, Barrett & Bruhn 2007: processing arrests respiration. USDA SR Legacy FDC 170419 raw peas 81 kcal / 100 g; FDC 170016 frozen 77 kcal.
// Frame 0 = winner of two candidates (A: one dominant iced pod on deep navy with a warm, blurred fresh pod behind; B: a warm|cold split with two equal
// pods): the iced pod -> dive into a pea: sugar crystals turn to starch -> whip to the fridge: a sweetness meter drains 40 % in hours -> vertical whip to a
// blanching pot: enzymes knocked out, an ice crystal grows, "FREEZE = PAUSE" -> frost wipe to fresh vs frozen bowls (81 vs 77 kcal) and "SWEETNESS =
// TIMING" -> frosty CTA. Shared engine from english-20..28 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D.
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
// ---------------- pea parts (original drawings)
const PEA = '#6CD04E', PEA_D = '#2F8F2A', PEA_L = '#B6F28C', POD = '#58B83E', POD_D = '#2A7A24', NAVY = '#0B2A4A', ICE = '200,240,255', SUGAR = '#FFF6D6', STARCH = '#E8DDC2';
function peaM(g, x, y, r, f, o = {}) {
  /* a pea character: glossy green sphere with a face; o.frost 0..1 adds icy rim + frost freckles */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  const gr = g.createRadialGradient(-0.35 * r, -0.4 * r, r * 0.08, 0, 0, r * 1.1); gr.addColorStop(0, PEA_L); gr.addColorStop(0.55, PEA); gr.addColorStop(1, PEA_D); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  if (o.frost > 0) { g.save(); g.globalAlpha = o.frost; g.strokeStyle = `rgba(${ICE},0.9)`; g.lineWidth = r * 0.12; g.beginPath(); g.arc(0, 0, r * 0.94, 0, 7); g.stroke(); const q = rng(o.seed ?? 3); g.fillStyle = '#FFFFFF'; for (let i = 0; i < 9; i++) { const a = q() * 6.283, rr = r * (0.55 + q() * 0.4); g.beginPath(); g.arc(Math.cos(a) * rr, Math.sin(a) * rr, r * 0.04, 0, 7); g.fill(); } g.restore(); }
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, r * 0.07); g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-0.4 * r, -0.42 * r, 0.2 * r, 0.11 * r, -0.6, 0, 7); g.fill();
  if (o.face !== false) faceOn(g, 0, 0.08 * r, r * 0.16, o);
  g.restore();
}
function podShape(g, s, open) { /* an open pea pod (two shells, upper one lifted by `open`) along local x: from -s to +s */ g.beginPath(); g.moveTo(-s, 0); g.bezierCurveTo(-s * 0.6, s * 0.42, s * 0.6, s * 0.42, s, -s * 0.05); g.bezierCurveTo(s * 0.6, s * 0.12, -s * 0.6, s * 0.12, -s, 0); g.closePath(); }
function podM(g, x, y, s, rot, f, o = {}) {
  /* the pea-pod mascot: a vivid green pod split open, five pea characters in a row; o.frost 0..1; o.bright for the saturated thumbnail pod */
  g.save(); g.translate(x, y); g.rotate(rot); const open = o.open ?? 1, fr = o.frost ?? 0;
  const shellFill = (yy) => { const gr = g.createLinearGradient(0, yy - s * 0.3, 0, yy + s * 0.3); gr.addColorStop(0, o.bright ? '#9CF06A' : '#86DA5C'); gr.addColorStop(1, POD_D); return gr; };
  // back (upper) shell, lifted
  g.save(); g.translate(0, -s * 0.12 * open); g.rotate(-0.08 * open); g.scale(1, -0.9); podShape(g, s, open); g.fillStyle = shellFill(0); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.03); g.stroke(); g.fillStyle = 'rgba(200,255,170,0.35)'; g.beginPath(); g.ellipse(-s * 0.2, s * 0.1, s * 0.55, s * 0.05, 0.02, 0, 7); g.fill(); g.restore();
  // peas
  const n = 5, pr = s * 0.17; for (let i = 0; i < n; i++) { const px = -s * 0.64 + (i / (n - 1)) * s * 1.28, py = s * 0.02 + Math.sin(f * 0.15 + i) * s * 0.012; peaM(g, px, py, pr * (i === 2 ? 1.12 : 1), f, { look: o.look ?? [0, -0.3], mood: o.mood ?? 0.8, blink: Math.max(0, 1 - Math.abs(((f + i * 23) % 120) - 60) / 3), frost: fr, seed: i, face: o.faces !== false }); }
  // front (lower) shell
  podShape(g, s, open); g.fillStyle = shellFill(s * 0.2); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.03); g.stroke();
  g.strokeStyle = 'rgba(30,90,20,0.45)'; g.lineWidth = s * 0.012; g.beginPath(); g.moveTo(-s * 0.85, s * 0.08); g.bezierCurveTo(-s * 0.4, s * 0.3, s * 0.4, s * 0.3, s * 0.85, s * 0.04); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(-s * 0.25, s * 0.22, s * 0.4, s * 0.035, 0.05, 0, 7); g.fill();
  // stem curl
  g.strokeStyle = OUTLINE; g.lineWidth = s * 0.05; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(-s * 1.12, -s * 0.12, -s * 1.05, -s * 0.24); g.stroke(); g.strokeStyle = POD_D; g.lineWidth = s * 0.028; g.stroke();
  if (fr > 0) { g.save(); g.globalAlpha = fr; podShape(g, s, open); g.fillStyle = `rgba(${ICE},0.25)`; g.fill(); g.restore(); }
  g.restore();
}
function iceCrystal(g, cx, cy, w, h, f, a = 1, rot = 0, tint = 1) {
  /* a faceted ice block (hex prism, front view): translucent fill, facet lines, edge highlights and a travelling glint */
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.rotate(rot);
  const P = [[-w * 0.5, -h * 0.28], [-w * 0.3, -h * 0.5], [w * 0.32, -h * 0.5], [w * 0.52, -h * 0.26], [w * 0.5, h * 0.3], [w * 0.28, h * 0.5], [-w * 0.32, h * 0.48], [-w * 0.52, h * 0.24]];
  const path = () => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  path(); const gr = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, `rgba(235,250,255,${0.55 * tint})`); gr.addColorStop(0.5, `rgba(160,220,255,${0.28 * tint})`); gr.addColorStop(1, `rgba(120,190,245,${0.45 * tint})`); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; const inner = P.map(([x, y]) => [x * 0.62, y * 0.62]); g.beginPath(); inner.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke(); P.forEach(([x, y], i) => { g.beginPath(); g.moveTo(x, y); g.lineTo(inner[i][0], inner[i][1]); g.stroke(); });
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(P[1][0], P[1][1]); g.lineTo(P[2][0], P[2][1]); g.lineTo(inner[2][0], inner[2][1]); g.lineTo(inner[1][0], inner[1][1]); g.closePath(); g.fill();
    const gx = lerp(-w * 1.2, w * 1.2, (f * 0.006) % 1); const sg = g.createLinearGradient(gx - 160, 0, gx + 160, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.22)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sg; g.beginPath(); g.moveTo(gx - 40, -h); g.lineTo(gx + 160, -h); g.lineTo(gx - 40, h); g.lineTo(gx - 240, h); g.closePath(); g.fill();
    const q = rng(77); g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((q() - 0.5) * w, (q() - 0.5) * h, 1.5 + q() * 3, 0, 7); g.fill(); } g.restore();
  path(); g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 6; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = 'rgba(30,80,130,0.55)'; g.lineWidth = 2.5; g.stroke();
  for (const [x, y] of [P[2], P[5], P[7]]) sparkle(g, x, y, 18, 0.6 + 0.4 * Math.sin(f * 0.2 + x));
  g.restore();
}
function sugarCube(g, x, y, s, rot, glow = 0) { g.save(); g.translate(x, y); g.rotate(rot); if (glow > 0) softGlow(g, 0, 0, s * 2.6, '255,240,170', 0.6 * glow); g.fillStyle = SUGAR; g.fillRect(-s / 2, -s / 2, s, s); g.fillStyle = '#F2D98E'; g.beginPath(); g.moveTo(s / 2, -s / 2); g.lineTo(s * 0.72, -s * 0.7); g.lineTo(s * 0.72, s * 0.3); g.lineTo(s / 2, s / 2); g.closePath(); g.fill(); g.fillStyle = '#FFFDF0'; g.beginPath(); g.moveTo(-s / 2, -s / 2); g.lineTo(-s * 0.28, -s * 0.7); g.lineTo(s * 0.72, -s * 0.7); g.lineTo(s / 2, -s / 2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(90,60,10,0.7)'; g.lineWidth = Math.max(1.2, s * 0.08); g.strokeRect(-s / 2, -s / 2, s, s); g.restore(); }
function starchGrain(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = STARCH; g.beginPath(); g.ellipse(0, 0, s * 0.6, s * 0.45, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,100,60,0.6)'; g.lineWidth = Math.max(1, s * 0.06); g.stroke(); for (const k of [0.32, 0.18]) { g.beginPath(); g.ellipse(-s * 0.08, 0, s * 0.6 * k * 1.6, s * 0.45 * k * 1.6, 0, 0, 7); g.stroke(); } g.restore(); }
function enzymeBug(g, x, y, s, f, o = {}) { /* a little flavour-snipping enzyme (a cartoon scissor-bug); o.out 0..1 knocked out (dizzy, X eyes) */ g.save(); g.translate(x, y); g.rotate((o.out ?? 0) * 2.8); const sn = Math.abs(Math.sin(f * 0.6)) * (1 - (o.out ?? 0));
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * s * 0.55, -s * 0.1); g.rotate(sd * (0.4 + 0.5 * sn)); g.fillStyle = '#B9C2CC'; g.beginPath(); g.ellipse(sd * s * 0.25, 0, s * 0.32, s * 0.09, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.05); g.stroke(); g.restore(); }
  g.fillStyle = '#9C7BD6'; g.beginPath(); g.arc(0, 0, s * 0.5, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, s * 0.07); g.stroke();
  if ((o.out ?? 0) > 0.5) { g.strokeStyle = OUTLINE; g.lineWidth = s * 0.06; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * s * 0.2 - s * 0.07, -s * 0.12); g.lineTo(sd * s * 0.2 + s * 0.07, s * 0.02); g.moveTo(sd * s * 0.2 + s * 0.07, -s * 0.12); g.lineTo(sd * s * 0.2 - s * 0.07, s * 0.02); g.stroke(); } }
  else eyes(g, 0, -s * 0.05, s * 0.1, [0.4, 0], 0, -0.2);
  g.restore(); }
function stopwatch(g, x, y, r, f, t, a = 1) { /* a stopwatch; t = hand angle in turns */ if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); softShadow(g, 8, r * 1.05, r * 0.8, r * 0.1, 0.25); g.fillStyle = '#C9D3DC'; g.beginPath(); g.roundRect(-r * 0.18, -r * 1.32, r * 0.36, r * 0.24, r * 0.06); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.05); g.stroke();
  g.fillStyle = '#FF5A5F'; g.beginPath(); g.arc(0, 0, r * 1.08, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, r * 0.9, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = OUTLINE; for (let k = 0; k < 12; k++) { const an = (k / 12) * 6.283; g.lineWidth = k % 3 ? 2 : 5; g.beginPath(); g.moveTo(Math.cos(an) * r * 0.72, Math.sin(an) * r * 0.72); g.lineTo(Math.cos(an) * r * 0.84, Math.sin(an) * r * 0.84); g.stroke(); }
  const an = -Math.PI / 2 + t * 6.283; g.lineWidth = r * 0.07; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * r * 0.68, Math.sin(an) * r * 0.68); g.stroke(); g.fillStyle = OUTLINE; g.beginPath(); g.arc(0, 0, r * 0.08, 0, 7); g.fill(); g.restore(); }
function frostField(g, f, seed, n = 26, a = 1) { const q = rng(seed); for (let i = 0; i < n; i++) { const d = 0.3 + q() * 0.7, x = ((q() * 1300 + f * (0.3 + d) * (q() < 0.5 ? 1 : -1)) % 1300 + 1300) % 1300 - 110, y = ((q() * 2100 + f * (0.6 + d * 1.4)) % 2100) - 90; g.save(); g.globalAlpha = a * (0.25 + 0.5 * d); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x, y, 2 + d * 6, 0, 7); g.fill(); g.restore(); } }

// ---------------- frame-0 candidates: A = one dominant iced pod on deep navy (cold-vs-warm by depth); B = a 50/50 warm|cold split with two equal pods
function heroA(g, f, still = false) {
  /* deep navy -> teal radial, an icy rim light; the dominant subject: a big vivid pod inside an ice crystal, centre-low; a smaller fresh pod in warm light, behind and blurred left */
  const ph = still ? 0 : f;
  const gr = g.createRadialGradient(560, 1180, 80, 540, 1100, 1250); gr.addColorStop(0, '#1E6A8C'); gr.addColorStop(0.55, '#0F3A5E'); gr.addColorStop(1, '#071A30'); g.fillStyle = gr; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(560, 1150); g.rotate(ph * 0.002); g.fillStyle = 'rgba(180,230,255,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1600, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  // the fresh pod: behind, smaller, warm-lit, soft (depth)
  softGlow(g, 200, 1560, 360, '255,190,90', 0.6);
  g.save(); g.globalAlpha = 0.95; g.filter = 'blur(3px)'; podM(g, 215, 1585, 200, -0.32, ph, { bright: true, look: [0.7, -0.4], mood: 0.6, seed: 2 }); g.filter = 'none'; g.restore();
  // ice floor + cold glow under the hero
  softGlow(g, 560, 1180, 520, '120,220,255', 0.45);
  const fl = g.createLinearGradient(0, 1540, 0, H); fl.addColorStop(0, 'rgba(170,225,255,0.35)'); fl.addColorStop(1, 'rgba(10,40,70,0)'); g.fillStyle = fl; g.beginPath(); g.ellipse(560, 1560, 620, 90, 0, 0, 7); g.fill();
  // the hero: a vivid pod sealed in a big ice crystal
  const bob = Math.sin(ph * 0.06) * 8;
  podM(g, 560, 1190 + bob, 360, -0.12, ph, { bright: true, frost: 0.25, look: [-0.3, -0.5], mood: 1, seed: 1 });
  for (let i = 0; i < 5; i++) { const px = 560 - 230 + i * 115, py = 1150 + bob - i * 14; softGlow(g, px, py, 60, '255,225,120', 0.35 + 0.15 * Math.sin(ph * 0.2 + i)); }
  iceCrystal(g, 560, 1190 + bob, 930, 600, ph, 1, -0.1, 0.55);
  for (let i = 0; i < 8; i++) { const q = rng(400 + i); sparkle(g, 330 + q() * 520, 930 + q() * 480, 10 + q() * 12, 0.5 + 0.5 * Math.sin(ph * 0.2 + i * 1.7)); }
  frostField(g, ph, 91, 34, 0.9);
}
function heroB(g, f) {
  /* split composition: warm amber left half with a fresh pod, icy blue right half with an iced pod; equal weight */
  g.fillStyle = '#FFB347'; g.fillRect(-300, -300, 840, 2600); g.fillStyle = '#7CC8F2'; g.fillRect(540, -300, 840, 2600);
  g.save(); g.beginPath(); g.moveTo(420, -300); g.lineTo(660, -300); g.lineTo(660, H + 300); g.lineTo(420, H + 300); g.clip(); const sg = g.createLinearGradient(420, 0, 660, 0); sg.addColorStop(0, '#FFB347'); sg.addColorStop(1, '#7CC8F2'); g.fillStyle = sg; g.fillRect(420, -300, 240, H + 600); g.restore();
  podM(g, 290, 1200, 230, 0.5, f, { look: [0.5, -0.4], mood: 0.8, seed: 2 });
  podM(g, 790, 1200, 230, -0.5, f, { frost: 0.6, look: [-0.5, -0.4], mood: 0.8, seed: 1 }); iceCrystal(g, 790, 1200, 470, 560, f, 1, -0.5);
}
function heroWords(g, a, big = false) { if (a <= 0) return; label(g, 'FROZEN', 540, big ? 560 : 614, big ? 200 : 150, WHITE, a, -0.03, big ? 790 : 750); label(g, 'BUT SWEET?', 540, big ? 750 : 750, big ? 190 : 146, YELLOW, a, -0.03, big ? 820 : 750); }

// ---------------- A (video): the winner composition; the hook words; "a race against the clock" brings in a stopwatch
function sceneHook(g, f) { heroA(g, f); const sw = back(seg(f, 96, 108)); if (sw > 0) stopwatch(g, 860, 700, 110 * sw, f, (f - 96) / 30, 1); }
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a); g.restore(); }

// ---------------- B: inside one pea: sugar crystals (sweet) turn into starch grains as time passes after picking
function scenePea(g, f, jit, cam) {
  bgScene(g, '#C9F2B4', '#3E9A3A', f, 91, 540, 1000, cam);
  const conv = eio(seg(f, E.starch - 6, E.starch + 30)), cx = 540, cy = 1020, R = 330;
  softShadow(g, cx, cy + R + 30, R * 0.9, 34, 0.3);
  const gr = g.createRadialGradient(cx - 0.3 * R, cy - 0.35 * R, R * 0.1, cx, cy, R * 1.1); gr.addColorStop(0, PEA_L); gr.addColorStop(0.6, PEA); gr.addColorStop(1, PEA_D); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  // cutaway window
  g.save(); g.beginPath(); g.arc(cx, cy + 40, R * 0.74, 0, 7); g.clip(); g.fillStyle = '#E8F8D8'; g.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  const q = rng(55); for (let i = 0; i < 30; i++) { const x = cx + (q() - 0.5) * R * 1.4, y = cy + 40 + (q() - 0.5) * R * 1.4, s = 26 + q() * 12, ro = q() * 3, k = clamp(conv * 1.4 - (i % 10) * 0.04); if (Math.hypot(x - cx, y - cy - 40) > R * 0.7) continue;
    if (k < 0.5) sugarCube(g, x, y + Math.sin(f * 0.1 + i) * 3, s * (1 - k), ro, (1 - k) * (0.6 + 0.4 * Math.sin(f * 0.25 + i))); else starchGrain(g, x, y, s * (0.6 + 0.8 * (k - 0.5)), ro); }
  g.restore(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy + 40, R * 0.74, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  faceOn(g, cx, cy - R * 0.78, R * 0.07, { look: [0, -0.2], mood: lerp(0.9, -0.4, conv) });
  stopwatch(g, 860, 1450, 80, f, (f - E.dive) / 18, seg(f, E.sugar, E.sugar + 8));
  label(g, 'SUGAR', 540, 606, 118, YELLOW, seg(f, E.sugar, E.sugar + 8) * (1 - seg(f, E.whipBC - 8, E.whipBC - 2)), -0.03, 600);
  kinetic(g, '→ STARCH', 540, 722, 108, WHITE, seg(f, E.starch, E.starch + 8) * (1 - seg(f, E.whipBC - 8, E.whipBC - 2)), f, E.starch, 0.02, 600);
}

// ---------------- C: in the fridge: a sweetness meter drains 40 % while the clock runs a few hours
function sceneFridge(g, f, jit, cam) {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#EAF6FF'); bg.addColorStop(1, '#BFDDF2'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  softGlow(g, 540, 480, 600, '255,255,240', 0.7);
  g.strokeStyle = '#9CB8CC'; g.lineWidth = 10; for (const y of [880, 1260]) { g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-300, y - 6); g.lineTo(W + 300, y - 6); g.stroke(); g.strokeStyle = '#9CB8CC'; g.lineWidth = 10; }
  frostField(g, f, 93, 16, 0.5);
  // a bowl of peas on the shelf, getting gloomier as sugar turns to starch
  const drain = eio(seg(f, E.drain, E.hours + 30)); bowlBack(g, 360, 1250, 470);
  for (let i = 0; i < 9; i++) { const q = rng(600 + i); peaM(g, 225 + (i % 5) * 68 + q() * 8, 1205 - Math.floor(i / 5) * 48, 46, f, { look: [0.4, -0.3], mood: lerp(0.8, -0.4, drain), seed: i }); }
  bowlFront(g, 360, 1250, 470, null);
  // sweetness meter: 100 % -> 60 %
  const mx = 810, mt = 720, mh = 620, lvl = 1 - 0.4 * drain; g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.roundRect(mx - 70, mt, 140, mh, 40); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke();
  g.save(); g.beginPath(); g.roundRect(mx - 62, mt + 8, 124, mh - 16, 34); g.clip(); const fg = g.createLinearGradient(0, mt, 0, mt + mh); fg.addColorStop(0, '#FFE680'); fg.addColorStop(1, '#F2B43A'); g.fillStyle = fg; g.fillRect(mx - 70, mt + mh - mh * lvl, 140, mh * lvl);
  const q = rng(8); for (let i = 0; i < 10; i++) { const y = mt + mh - q() * mh * lvl; sugarCube(g, mx - 40 + q() * 80, y, 18, q() * 3, 0); } g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(mx - 90, mt + mh * 0.4 + 8); g.lineTo(mx + 90, mt + mh * 0.4 + 8); g.stroke(); g.setLineDash([]);
  for (let i = 0; i < 6; i++) { const t = seg(f, E.drain + i * 7, E.drain + i * 7 + 20); if (t <= 0 || t >= 1) continue; starchGrain(g, mx - 30 + (i % 3) * 30, lerp(mt + mh * 0.2, mt + mh + 60, t), 24, t * 4); }
  stopwatch(g, 300, 830, 110, f, (f - E.fridge) / 6, 1);
  label(g, 'UP TO 40%', 540, 620, 140, YELLOW, seg(f, E.k40, E.k40 + 8) * (1 - seg(f, E.hours - 4, E.hours + 2)), -0.03, 760);
  kinetic(g, 'IN HOURS', 540, 620, 140, YELLOW, seg(f, E.hours + 2, E.hours + 10) * (1 - seg(f, E.whipCD - 8, E.whipCD - 2)), f, E.hours + 2, 0.02, 760);
}

// ---------------- D: blanch then freeze: the pot knocks out the flavour-snipping enzymes; an ice crystal grows; "PAUSED"
function sceneBlanch(g, f, jit, cam) {
  const fz = eio(seg(f, E.freeze, E.freeze + 20));
  bgScene(g, mix('#FFD3A8', '#BFE8FF', fz), mix('#D9603A', '#1E5A8C', fz), f, 94, 540, 1000, cam);
  const cx = 540, top = 1020; // pot
  const potA = 1 - seg(f, E.freeze - 4, E.freeze + 10);
  if (potA > 0) { g.save(); g.globalAlpha = potA; softShadow(g, cx, 1440, 300, 30, 0.3);
    g.fillStyle = '#AAB6C2'; g.beginPath(); g.moveTo(cx - 290, top); g.lineTo(cx + 290, top); g.lineTo(cx + 260, 1420); g.quadraticCurveTo(cx, 1460, cx - 260, 1420); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(cx - 250, top + 30, 26, 360);
    for (const sd of [-1, 1]) { g.fillStyle = '#5A6470'; g.beginPath(); g.roundRect(cx + sd * 290 - (sd > 0 ? 0 : 70), top + 40, 70, 34, 14); g.fill(); g.stroke(); }
    g.fillStyle = '#8FD3F5'; g.beginPath(); g.ellipse(cx, top, 290, 54, 0, 0, 7); g.fill(); g.stroke();
    for (let i = 0; i < 14; i++) { const q = rng(800 + i), bt = ((f * 0.05 + q()) % 1); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); g.arc(cx + (q() - 0.5) * 480, top + (q() - 0.5) * 60, 6 + 14 * bt, 0, 7); g.stroke(); }
    for (let i = 0; i < 4; i++) { const t = ((f * 0.012 + i * 0.25) % 1); g.save(); g.globalAlpha = 0.4 * (1 - t) * potA; g.strokeStyle = '#FFFFFF'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); const sx = cx - 180 + i * 120; g.moveTo(sx, top - 60 - t * 300); g.bezierCurveTo(sx + 40, top - 120 - t * 300, sx - 40, top - 180 - t * 300, sx, top - 240 - t * 300); g.stroke(); g.restore(); }
    g.restore(); }
  // the peas dip in a basket (down at the blanch, up after), enzymes get knocked out
  const dip = seg(f, E.blanch, E.blanch + 10) * (1 - seg(f, E.knock + 24, E.knock + 34)), py = lerp(820, top - 10, eio(dip)) - fz * 40;
  for (let i = 0; i < 7; i++) { const x = cx - 180 + i * 60, y = py + Math.sin(f * 0.2 + i) * 6 + (i % 2) * 18; peaM(g, x, y, 40, f, { look: [0, -0.4], mood: 0.9, frost: fz, seed: i }); }
  for (let i = 0; i < 3; i++) { const out = eo(seg(f, E.knock + i * 4, E.knock + i * 4 + 12)); const x = cx - 160 + i * 160 + out * (i - 1) * 260, y = lerp(py - 70, py - 380, out) + out * out * 500; if (y > H + 100 || fz >= 1) continue; g.save(); g.globalAlpha = 1 - fz; enzymeBug(g, x, y, 70, f, { out }); g.restore(); if (out > 0 && out < 1) for (let k = 0; k < 3; k++) sparkle(g, x + Math.cos(f * 0.4 + k * 2) * 60, y - 50 + Math.sin(f * 0.4 + k * 2) * 20, 12, 0.9); }
  // freeze: a crystal grows around the peas, then a pause symbol
  if (fz > 0) { iceCrystal(g, cx, py + 10, 640 * eo(fz), 300 * eo(fz), f, fz, 0); const pa = back(seg(f, E.pause, E.pause + 12)); if (pa > 0) { g.save(); g.translate(cx + 330, py + 170); g.scale(pa, pa); g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = 6; for (const sd of [-1, 1]) { g.beginPath(); g.roundRect(sd * 34 - 22, -60, 44, 120, 12); g.fill(); g.stroke(); } g.restore(); } }
  const la = seg(f, E.blanch, E.blanch + 8) * (1 - seg(f, E.freeze - 6, E.freeze));
  label(g, 'BLANCH', 540, 610, 124, WHITE, la, -0.03, 700); label(g, '1½ MIN', 540, 712, 96, YELLOW, la, -0.03, 700);
  kinetic(g, 'FREEZE = PAUSE', 540, 640, 118, WHITE, seg(f, E.pause, E.pause + 8) * (1 - seg(f, E.frostWipe - 8, E.frostWipe - 2)), f, E.pause, -0.02, 720);
}

// ---------------- E: nutrition vs taste: fresh and frozen bowls, about 80 kcal each; then sweetness = timing
function sceneBowls(g, f, jit, cam) {
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#FFF4D6'); bg.addColorStop(1, '#FFD9A0'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.beginPath(); g.rect(540, -300, 900, H + 600); g.clip(); const cg = g.createLinearGradient(0, 0, 0, H); cg.addColorStop(0, '#DFF3FF'); cg.addColorStop(1, '#9FCFF0'); g.fillStyle = cg; g.fillRect(540, -300, 900, H + 600); frostField(g, f, 95, 14, 0.7); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(540, -300); g.lineTo(540, H + 300); g.stroke();
  g.fillStyle = 'rgba(120,80,40,0.15)'; g.fillRect(-300, 1360, W + 600, 700);
  const land = bounce(seg(f, E.bowls, E.bowls + 14)), tim = seg(f, E.timing, E.timing + 10);
  for (const [bx, frz] of [[290, 0], [790, 1]]) { const by = lerp(800, 1190, land); bowlBack(g, bx, by, 400); for (let i = 0; i < 9; i++) { const q = rng(700 + i + frz * 9); const hop = Math.max(0, Math.sin(f * 0.22 + i * 0.9 + frz * 2)) * 14; peaM(g, bx - 136 + (i % 5) * 64 + q() * 8, by - 40 - Math.floor(i / 5) * 42 - hop, 40, f, { look: [frz ? -0.4 : 0.4, -0.3 + 0.3 * Math.sin(f * 0.05 + i)], mood: 0.9, frost: frz ? 0.8 : 0, seed: i, blink: Math.max(0, 1 - Math.abs(((f + i * 17) % 70) - 35) / 3) }); } bowlFront(g, bx, by, 400, null);
    if (frz && tim > 0) for (let k = 0; k < 6; k++) sparkle(g, bx - 120 + k * 48, by - 120 - Math.abs(Math.sin(f * 0.2 + k)) * 40, 14, tim); }
  const ka = seg(f, E.k80, E.k80 + 8) * (1 - seg(f, E.timing - 8, E.timing - 2));
  label(g, '81 kcal', 290, 1400, 84, WHITE, ka, -0.02, 360); label(g, '77 kcal', 770, 1400, 84, WHITE, ka, 0.02, 340); label(g, 'PER 100 g', 540, 900, 70, WHITE, ka, 0, 400);
  kinetic(g, 'NUTRITION ≈ SAME', 540, 640, 104, WHITE, seg(f, E.bowls + 6, E.bowls + 14) * (1 - seg(f, E.timing - 8, E.timing - 2)), f, E.bowls + 6, -0.02, 690);
  if (tim > 0) { stopwatch(g, 540, 910, 120 * back(tim), f, (f - E.timing) / 40, 1); kinetic(g, 'SWEETNESS', 540, 600, 124, YELLOW, tim * (1 - seg(f, E.cta - 6, E.cta)), f, E.timing, -0.02, 720); label(g, '= TIMING', 540, 712, 112, WHITE, tim * (1 - seg(f, E.cta - 6, E.cta)), -0.02, 720); }
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.dive + 18], [E.dive, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.frostWipe + 16], [E.frostWipe, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  const kicks = [E.k40, E.knock, E.pause, E.k80, E.timing].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.knock, 10), shake(f, E.bowls + 10, 8)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a frosty-sweet circle wipe; the pod mascot waves; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 1700, c); g.save(); g.beginPath(); g.arc(540, 960, R, 0, 7); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#2C7FA8'); gr.addColorStop(0.6, '#0F3A5E'); gr.addColorStop(1, '#071A30'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.006); g.fillStyle = 'rgba(180,230,255,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.beginPath(); g.arc(540, 960, R, 0, 7); g.stroke(); g.strokeStyle = '#BFEFFF'; g.lineWidth = 8; g.stroke(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  frostField(g, f, 97, 30, 0.9);
  const pop = back(seg(f, E.cta + 8, E.cta + 26)); podM(g, 560, lerp(1700, 1020, pop) + Math.sin(f * 0.13) * 8, 250, -0.1 + Math.sin(f * 0.08) * 0.04, f, { bright: true, frost: 0.3, look: [0, -0.3], mood: 1, seed: 1 });
  for (let i = 0; i < 6; i++) { const q = rng(1500 + i); sparkle(g, 250 + q() * 600, 820 + q() * 380, 12 + q() * 8, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: dive into a pea, whip, vertical whip, frost wipe; then grain, CTA, captions
const SCENES = [sceneHook, scenePea, sceneFridge, sceneBlanch, sceneBowls];
const TRANS = [{ at: E.dive, d: 18, type: 'dive', cx: 560, cy: 1190 }, { at: E.whipBC, d: 12, type: 'whip' }, { at: E.whipCD, d: 12, type: 'whipV' }, { at: E.frostWipe, d: 16, type: 'frost' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) hookWords(ctx, f, 1 - seg(f, 88, 98)); }
function speedLines(ctx, v, seed, vertical = false) { if (v <= 0.05) return; const q = rng(seed); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const a = q() * (vertical ? W : H), len = 200 + q() * 700, b = q() * (vertical ? H : W); ctx.strokeStyle = `rgba(255,255,255,${(0.25 + 0.5 * q()) * v})`; ctx.lineWidth = 3 + q() * 9; ctx.beginPath(); if (vertical) { ctx.moveTo(a, b - len / 2); ctx.lineTo(a, b + len / 2); } else { ctx.moveTo(b - len / 2, a); ctx.lineTo(b + len / 2, a); } ctx.stroke(); } ctx.restore(); }
function draw(f) {
  FRAME = f; const jit = rng(1000 + Math.floor(f / 2) * 2); // engraved line boil steps at 15 drawings/s; motion runs at 30
  let cur = 0; TRANS.forEach((t, i) => { if (f >= t.at + t.d / 2) cur = i + 1; });
  const ti = TRANS.findIndex((t) => f >= t.at && f < t.at + t.d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (ti < 0) paintScene(g, cur, f, jit);
  else {
    const t = TRANS[ti], p = (f - t.at) / t.d; paintScene(gA, ti, f, jit); paintScene(gB, ti + 1, f, jit);
    if (t.type === 'whip' || t.type === 'whipV') { const e = eio(p), v = Math.sin(Math.PI * p), V = t.type === 'whipV'; g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      for (const [src, o0] of [[offA, -(V ? H : W) * e], [offB, (V ? H : W) * (1 - e)]]) { g.globalAlpha = 1; g.drawImage(src, V ? 0 : o0, V ? o0 : 0); for (let k = 1; k <= 3; k++) { g.globalAlpha = 0.22 * v; g.drawImage(src, V ? 0 : o0 + k * 34 * v, V ? o0 + k * 34 * v : 0); } }
      g.globalAlpha = 1; speedLines(g, v, 900 + ti, V); }
    else if (t.type === 'dive') { /* fly into one pea of the iced pod */
      const e = eio(p); g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '180,255,160', 0.6 * Math.sin(Math.PI * p)); }
    else { /* frost wipe: ice creeps in from the edges, then melts to reveal the bowls */
      g.drawImage(p < 0.5 ? offA : offB, 0, 0); const k = Math.sin(Math.PI * p); g.save(); const fg = g.createRadialGradient(540, 960, lerp(1100, 80, k), 540, 960, 1300); fg.addColorStop(0, 'rgba(225,245,255,0)'); fg.addColorStop(0.25, 'rgba(225,245,255,0.95)'); fg.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = fg; g.fillRect(0, 0, W, H);
      g.globalAlpha = k; const q = rng(321); g.strokeStyle = 'rgba(150,200,235,0.8)'; g.lineWidth = 3; for (let i = 0; i < 40; i++) { const a = q() * 6.283, r0 = lerp(1100, 200, k) + q() * 200; g.beginPath(); g.moveTo(540 + Math.cos(a) * r0, 960 + Math.sin(a) * r0); g.lineTo(540 + Math.cos(a + 0.05) * (r0 + 120), 960 + Math.sin(a + 0.05) * (r0 + 120)); g.stroke(); } g.restore(); }
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  drawCTA(g, f, rng(5000 + Math.floor(f / 2) * 2));
  g.setTransform(1, 0, 0, 1, 0, 0);
  captions(g, f);
}
function drawThumb(which = 'A') {
  /* thumbnail candidates: the frame-0 composition (A) or the split alternative (B), full bleed, with the hook words large */
  FRAME = -1; g.setTransform(1, 0, 0, 1, 0, 0);
  if (which === 'A') heroA(g, 0, true); else heroB(g, 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  heroWords(g, 1, true);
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





