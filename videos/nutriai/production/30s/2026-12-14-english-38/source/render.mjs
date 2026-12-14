// CalMeter English 30 s english-38 (batch 38, 2026-12-14): canned red kidney beans: much of the sodium is in the liquid; drain and rinse: "WHERE'S / THE SALT?".
// Requested whole oats vs cooked oatmeal (water uptake per dry portion) replaced as a repeat of english-13 (rice dry vs cooked, water uptake) and english-37 (oats); see SOURCES.md.
// USDA SR28 / SR Legacy per 100 g: NDB 16034 / FDC 175195 "Beans, kidney, red, mature seeds, canned, solids and liquids": sodium 256 mg, protein 5.22 g; 1 can = 436 g -> 1116 mg, 22.8 g.
// NDB 16145 / FDC 174285 "... canned, drained solids": sodium 231 mg, protein 7.98 g; 1 can drained solids = 266 g -> 614 mg, 21.2 g. Liquid share of sodium 45% ("nearly half").
// NDB 16335 / FDC 175243 "... canned, drained solids, rinsed in tap water": sodium 208 mg per 100 g (vs 231 drained: "dips a little more"; the gap is within the rows' standard errors).
// AHA "How to Reduce Sodium" and FDA "Sodium in Your Diet": drain and rinse canned beans to remove some of the sodium (general advice; AHA's "up to 40%" not quoted).
// Shared engine from english-20..37 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whips). Original Canvas2D. Can, colander, tap and cube scenes are illustrative (1 cube ~ 100 mg).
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
// ================= english-38 parts: kidney-bean characters, salt cubes (1 cube ~ 100 mg), a steel can with a plain label, brine stream, colander, tap and water, catch bowl, protein bars
// shared from english-37: arms, catch bowl, scale readout
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function cBowlBack(g, cx, cy, w) { const h = w * 0.14; g.fillStyle = '#E6EEF6'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#B9C9DA'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); }
function cBowlFront(g, cx, cy, w, col = '#3E7CC4') {
  const h = w * 0.14, d = w * 0.36; g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.6, '#EEF3F9'); gr.addColorStop(1, '#B8C6D8'); g.fillStyle = gr; g.fill(); g.clip();
  g.fillStyle = col; g.fillRect(cx - w / 2, cy + d * 0.42, w, d * 0.16); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(cx - w * 0.3, cy + d * 0.38, w * 0.05, d * 0.22, 0.3, 0, 7); g.fill();
}
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
// ---------------- kidney bean character: an arched oval with a hilum notch on the concave side (units of s = length)
const BEAN = { hi: '#EE6272', mid: '#A81D35', lo: '#560818', hil: '#F7E6D6' };
const BEAN_PTS = (() => { const out = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; const x = 0.5 * Math.cos(a), y0 = 0.29 * Math.sin(a); const bend = 0.13 * (2 * x) ** 2 - 0.05; const notch = Math.sin(a) > 0 ? 0.075 * Math.exp(-((x / 0.17) ** 2)) * Math.sin(a) : 0; out.push([x, y0 + bend - notch]); } return out; })();
function beanFace(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0; g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = '#2A0410'; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.42, r * 0.5, 0, 0, 7); g.fill(); g.strokeStyle = '#FFD9CF'; g.lineWidth = Math.max(2, r * 0.18); g.stroke(); }
  else if (m > 0.6) { g.fillStyle = '#2A0410'; g.beginPath(); g.arc(x, y + r * 1.45, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 2.05, r * 0.42, r * 0.22, 0, 0, 7); g.fill(); g.strokeStyle = '#FFD9CF'; g.lineWidth = Math.max(2, r * 0.2); g.beginPath(); g.arc(x, y + r * 1.45, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.stroke(); }
  else { g.strokeStyle = '#FFD9CF'; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.4, r * (0.7 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,140,160,0.6)'; g.beginPath(); g.ellipse(x - r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
/* o: rot, flip, squish 0..1, a, noShadow, face {look, blink, mood}, arms [la, ra] (0 down .. 1 up), wet (water beads), plain (no face) */
function bean(g, x, y, s, o = {}) {
  const sq = o.squish ?? 0; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.globalAlpha *= o.a ?? 1;
  if (!o.noShadow) softShadow(g, 0, s * 0.3, s * 0.42, s * 0.06, 0.2);
  g.scale((1 + 0.22 * sq) * (o.flip ? -1 : 1), 1 - 0.26 * sq);
  const lw = Math.max(2.2, s * 0.022);
  const path = () => { g.beginPath(); BEAN_PTS.forEach(([u, v], i) => (i ? g.lineTo(u * s, v * s) : g.moveTo(u * s, v * s))); g.closePath(); };
  path(); const gr = g.createRadialGradient(-s * 0.12, -s * 0.2, s * 0.03, 0, -s * 0.02, s * 0.6); gr.addColorStop(0, BEAN.hi); gr.addColorStop(0.5, BEAN.mid); gr.addColorStop(1, BEAN.lo); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = s * 0.045; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 0.32, -s * 0.06); g.quadraticCurveTo(-s * 0.16, -s * 0.3, s * 0.12, -s * 0.31); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(s * 0.25, -s * 0.24, s * 0.04, s * 0.024, 0.4, 0, 7); g.fill(); g.restore();
  g.fillStyle = BEAN.hil; g.beginPath(); g.ellipse(0, s * 0.16, s * 0.055, s * 0.02, 0, 0, 7); g.fill();
  path(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  if (o.wet) { const q = rng(77 + (o.seed ?? 0)); for (let i = 0; i < 5; i++) { const u = (q() - 0.5) * s * 0.7, v = -s * 0.25 + q() * s * 0.25; g.fillStyle = 'rgba(220,244,255,0.9)'; g.beginPath(); g.ellipse(u, v, s * 0.025, s * 0.032, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(30,60,120,0.5)'; g.lineWidth = 1.5; g.stroke(); } }
  if (o.face && !o.plain) { g.save(); if (o.flip) g.scale(-1, 1); beanFace(g, 0, -s * 0.1, s * 0.072, o.face); g.restore(); }
  if (o.arms) { const [la, ra] = o.arms, aw = lw * 2.2; armAt(g, -s * 0.44, s * 0.0, -s * 0.62, -s * 0.3 * la + s * 0.08, aw); armAt(g, s * 0.44, s * 0.0, s * 0.62, -s * 0.3 * ra + s * 0.08, aw); }
  g.restore();
}
// ---------------- salt cube (white crystal, 3D top and side)
function saltCube(g, x, y, s, a = 1, rot = 0, glow = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(rot); if (glow > 0) softGlow(g, 0, 0, s * 1.5, '255,255,255', 0.7 * glow);
  const d = s * 0.28, h = s / 2;
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-h, -h); g.lineTo(-h + d, -h - d); g.lineTo(h + d, -h - d); g.lineTo(h, -h); g.closePath(); g.fill();
  g.fillStyle = '#AFC0D8'; g.beginPath(); g.moveTo(h, -h); g.lineTo(h + d, -h - d); g.lineTo(h + d, h - d); g.lineTo(h, h); g.closePath(); g.fill();
  const gr = g.createLinearGradient(0, -h, 0, h); gr.addColorStop(0, '#F8FBFF'); gr.addColorStop(1, '#D5E0F0'); g.fillStyle = gr; g.fillRect(-h, -h, s, s);
  g.strokeStyle = 'rgba(130,155,195,0.55)'; g.lineWidth = Math.max(1, s * 0.035); g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 0.3, -s * 0.12); g.lineTo(-s * 0.08, s * 0.24); g.moveTo(s * 0.04, -s * 0.3); g.lineTo(s * 0.3, -s * 0.02); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.055); g.lineJoin = 'round'; g.strokeRect(-h, -h, s, s);
  g.beginPath(); g.moveTo(-h, -h); g.lineTo(-h + d, -h - d); g.lineTo(h + d, -h - d); g.lineTo(h + d, h - d); g.lineTo(h, h); g.moveTo(h, -h); g.lineTo(h + d, -h - d); g.stroke();
  g.restore();
}
// ---------------- steel can, plain label (a bean icon, no brand). Local frame upright and centred; o.rot tilts (clockwise +). o.inner(top, ry) draws what peeks out of the open mouth.
function canLip(x, y, w, h, rot) { /* lowest world point of the open mouth (where brine leaves when tilted) */
  const ry = w * 0.17; let best = null; for (let k = 0; k < 64; k++) { const p = (k / 64) * Math.PI * 2, lx = (w / 2) * Math.cos(p), ly = -h / 2 + ry * Math.sin(p); const wx = x + lx * Math.cos(rot) - ly * Math.sin(rot), wy = y + lx * Math.sin(rot) + ly * Math.cos(rot); if (!best || wy > best[1]) best = [wx, wy]; } return best; }
function tinCan(g, x, y, w, h, o = {}) {
  const ry = w * 0.17, lw = Math.max(3, w * 0.017), top = -h / 2, bot = h / 2;
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.globalAlpha *= o.a ?? 1;
  // the lid, peeled back and standing behind the mouth (jagged edge); hidden while pouring
  if (!o.noLid) { g.save(); g.translate(w * 0.06, top - ry - w * 0.3); g.rotate(-0.18); const lg = g.createLinearGradient(-w / 2, 0, w / 2, 0); lg.addColorStop(0, '#8C96A3'); lg.addColorStop(0.45, '#F2F5F9'); lg.addColorStop(1, '#7A8491'); g.fillStyle = lg;
  g.beginPath(); for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI * 2, j = k % 2 ? 0.97 : 1; const px = Math.cos(a) * w * 0.46 * j, py = Math.sin(a) * w * 0.34 * j; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(60,70,85,0.45)'; g.lineWidth = lw * 0.7; g.beginPath(); g.ellipse(0, 0, w * 0.34, w * 0.25, 0, 0, 7); g.stroke(); g.restore(); }
  // body
  const body = () => { g.beginPath(); g.moveTo(-w / 2, top); g.lineTo(-w / 2, bot); g.ellipse(0, bot, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(w / 2, top); g.closePath(); };
  body(); const sg = g.createLinearGradient(-w / 2, 0, w / 2, 0); sg.addColorStop(0, '#6E7886'); sg.addColorStop(0.3, '#EEF2F7'); sg.addColorStop(0.62, '#B4BEC9'); sg.addColorStop(1, '#5C6573'); g.fillStyle = sg; g.fill();
  // label band between two front arcs
  const y1 = top + h * 0.15, y2 = bot - h * 0.12;
  g.save(); body(); g.clip(); g.beginPath(); g.moveTo(-w / 2, y1); g.ellipse(0, y1, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(w / 2, y2); g.ellipse(0, y2, w / 2, ry, 0, 0, Math.PI, false); g.closePath();
  g.fillStyle = '#FFF2DA'; g.fill(); g.clip();
  g.fillStyle = '#E0472F'; g.fillRect(-w, y1 + (y2 - y1) * 0.34, 2 * w, (y2 - y1) * 0.5);
  g.fillStyle = '#F6B73C'; g.fillRect(-w, y1 + (y2 - y1) * 0.3, 2 * w, (y2 - y1) * 0.05); g.fillRect(-w, y1 + (y2 - y1) * 0.85, 2 * w, (y2 - y1) * 0.05);
  bean(g, -w * 0.02, y1 + (y2 - y1) * 0.6 + ry * 0.6, w * 0.5, { noShadow: true, plain: true, rot: -0.15 });
  bean(g, w * 0.3, y1 + (y2 - y1) * 0.55 + ry * 0.5, w * 0.3, { noShadow: true, plain: true, rot: 0.5 });
  const sh = g.createLinearGradient(-w / 2, 0, w / 2, 0); sh.addColorStop(0, 'rgba(20,20,40,0.35)'); sh.addColorStop(0.28, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(20,20,40,0.38)'); g.fillStyle = sh; g.fillRect(-w, top - ry, 2 * w, h + 2 * ry);
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.8; g.beginPath(); g.ellipse(0, y1, w / 2, ry, 0, 0, Math.PI); g.stroke(); g.beginPath(); g.ellipse(0, y2, w / 2, ry, 0, 0, Math.PI); g.stroke();
  // ridges near the ends
  g.strokeStyle = 'rgba(40,48,60,0.45)'; g.lineWidth = lw * 0.6; for (const yy of [top + h * 0.05, top + h * 0.09, bot - h * 0.06]) { g.beginPath(); g.ellipse(0, yy, w / 2, ry, 0, 0.05, Math.PI - 0.05); g.stroke(); }
  body(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  // open mouth: dark inside, brine surface, then whatever peeks out, then the front lip
  g.fillStyle = '#3B2A22'; g.beginPath(); g.ellipse(0, top, w / 2, ry, 0, 0, 7); g.fill();
  g.fillStyle = '#E2B865'; g.beginPath(); g.ellipse(0, top + ry * 0.2, w * 0.44, ry * 0.7, 0, 0, 7); g.fill();
  if (o.inner) { g.save(); g.beginPath(); g.rect(-w * 3, top - h * 3, w * 6, h * 3); g.ellipse(0, top, w / 2, ry, 0, 0, 7); g.clip('nonzero'); o.inner(top, ry); g.restore(); }
  g.strokeStyle = '#E6EBF1'; g.lineWidth = lw * 2.2; g.beginPath(); g.ellipse(0, top, w / 2 - lw, ry - lw * 0.6, 0, 0, Math.PI); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, top, w / 2, ry, 0, 0, 7); g.stroke();
  g.restore();
}
// ---------------- brine: an arcing stream from (x0, y0) leaving along (dx, dy), landing at (x1, y1)
function arcPts(x0, y0, dx, dy, x1, y1, n = 28) {
  const L = Math.hypot(dx, dy); dx /= L; dy /= L; const G = 1; const ex = Math.abs(dx) < 0.08 ? 0.08 * Math.sign(dx || 1) : dx;
  const T = (x1 - x0) / ex; const drop = y1 - y0 - dy * T; const v = Math.sqrt(Math.max(1, (0.5 * G * T * T) / Math.max(20, drop)));
  return Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * T / v; return [x0 + ex * v * t, y0 + dy * v * t + 0.5 * G * t * t]; });
}
function brine(g, pts, wd, f, a = 1, col = '226,184,101') {
  if (a <= 0 || pts.length < 2) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  const wob = pts.map(([x, y], k) => [x + Math.sin(k * 0.9 - f * 0.5) * 3 * (k / pts.length), y]);
  poly(g, wob, false); g.strokeStyle = OUTLINE; g.lineWidth = wd + 8; g.stroke();
  poly(g, wob, false); g.strokeStyle = `rgba(${col},1)`; g.lineWidth = wd; g.stroke();
  g.setLineDash([26, 38]); g.lineDashOffset = -f * 7; poly(g, wob.map(([x, y]) => [x - wd * 0.18, y - wd * 0.12]), false); g.strokeStyle = 'rgba(255,250,232,0.85)'; g.lineWidth = wd * 0.22; g.stroke(); g.setLineDash([]);
  const [ex, ey] = wob[wob.length - 1]; const q = rng(Math.floor(f / 3)); for (let i = 0; i < 6; i++) { const an = -Math.PI * (0.15 + q() * 0.7), r = wd * (0.5 + q() * 1.3); g.fillStyle = `rgba(${col},0.95)`; g.beginPath(); g.arc(ex + Math.cos(an) * r, ey + Math.sin(an) * r * 0.7, 4 + q() * 6, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.stroke(); }
  g.restore();
}
const along = (pts, u) => { const t = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(t)), r = t - i; return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)]; };
// ---------------- colander (sunny yellow enamel, holes in rows) and its drips
function colBack(g, cx, cy, w) { const ry = w * 0.16; g.fillStyle = '#C98A10'; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.fill(); g.fillStyle = '#A86F06'; g.beginPath(); g.ellipse(cx, cy + 6, w / 2 - 16, ry - 10, 0, 0, 7); g.fill(); }
function colFront(g, cx, cy, w) {
  const ry = w * 0.16, d = w * 0.4;
  for (const sd of [-1, 1]) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(cx + sd * (w / 2 + 12), cy + 4, 22, sd > 0 ? -1.3 : Math.PI - 1.7, sd > 0 ? 1.3 : Math.PI + 1.7); g.stroke(); g.strokeStyle = '#FFC93C'; g.lineWidth = 9; g.stroke(); }
  g.fillStyle = '#E8A817'; g.beginPath(); g.ellipse(cx, cy + d + 4, w * 0.2, w * 0.045, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFE58A'); gr.addColorStop(0.45, '#FFC93C'); gr.addColorStop(1, '#D18F0E'); g.fillStyle = gr; g.fill(); g.clip();
  g.fillStyle = '#6E4204'; for (let j = 0; j < 3; j++) { const v = 0.3 + 0.22 * j, n = 9 - j * 2; for (let i = 0; i < n; i++) { const u = -0.78 + (1.56 * i) / (n - 1); const xx = cx + u * (w / 2) * (1 - 0.3 * v), yy = cy + (ry + (d - ry) * v) * Math.sqrt(1 - u * u) * 0.96; g.beginPath(); g.ellipse(xx, yy, w * 0.016 * (1 - 0.35 * Math.abs(u)), w * 0.012, 0, 0, 7); g.fill(); } }
  g.restore();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(cx - w * 0.3, cy + d * 0.36, w * 0.04, d * 0.2, 0.35, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke();
  g.lineWidth = 12; g.strokeStyle = OUTLINE; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.stroke(); g.lineWidth = 6; g.strokeStyle = '#FFD860'; g.stroke();
}
function drips(g, cx, y, w, dist, f, a, col = '226,184,101', seed = 3) { if (a <= 0) return; const q = rng(seed); for (let i = 0; i < 9; i++) { const x = cx + (q() - 0.5) * w, t = (f * (0.045 + q() * 0.02) + q()) % 1, yy = y + t * dist; g.save(); g.globalAlpha *= a * (1 - t * 0.6); g.fillStyle = `rgba(${col},0.95)`; g.beginPath(); g.moveTo(x, yy - 16); g.quadraticCurveTo(x + 8, yy, x, yy + 7); g.quadraticCurveTo(x - 8, yy, x, yy - 16); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.stroke(); g.restore(); } }
// a dome of plain beans (no faces) inside a colander or bowl; n beans scattered under a parabola (no towers)
function beanDome(g, cx, cy, w, n, seed = 1, s = 70) { const q = rng(seed * 13 + 1), half = w * 0.36, top = w * 0.16, spots = []; for (let k = 0; k < n; k++) { const u = (q() * 2 - 1), lim = top * (1 - u * u); spots.push({ x: cx + u * half, y: cy + w * 0.04 - lim * Math.sqrt(q()), rot: (q() - 0.5) * 2.4, fl: q() < 0.5 }); } spots.sort((a, b) => a.y - b.y).forEach((p) => bean(g, p.x, p.y, s, { noShadow: true, plain: true, rot: p.rot, flip: p.fl })); }
// ---------------- catch bowl with brine
function brineBowl(g, cx, cy, w, lvl, f, cubes = [], col = '#3E7CC4') {
  cBowlBack(g, cx, cy, w); const h = w * 0.14;
  if (lvl > 0) { g.save(); g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.clip(); g.fillStyle = 'rgba(226,184,101,0.95)'; g.fillRect(cx - w, cy - h * 2 + (1 - lvl) * h * 2, w * 2, h * 4); g.strokeStyle = 'rgba(255,248,225,0.8)'; g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(cx + Math.sin(f * 0.07 + k) * 20, cy + 4, (w / 2 - 40) * (0.4 + 0.25 * k), (h - 14) * (0.4 + 0.25 * k), 0, 3.6, 5.8); g.stroke(); } g.restore(); }
  cubes.forEach((c) => saltCube(g, c[0], c[1] + Math.sin(f * 0.12 + c[0]) * 4, c[2], c[3] ?? 1, Math.sin(f * 0.05 + c[1]) * 0.15, c[4] ?? 0));
  cBowlFront(g, cx, cy, w, col);
}
// ---------------- tap: a chrome pipe coming in from the right; the spout points down at (x, y); turn 0..1 turns the cross handle
function tap(g, x, y, s, turn = 0) {
  const r = s * 0.16, py = y - s * 0.55; g.save(); g.lineCap = 'butt';
  const chrome = (x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, '#6F7A88'); gr.addColorStop(0.35, '#F4F7FB'); gr.addColorStop(0.6, '#B7C1CD'); gr.addColorStop(1, '#5D6775'); return gr; };
  g.fillStyle = chrome(0, py - r, 0, py + r); g.beginPath(); g.roundRect(x - r, py - r, 1400, 2 * r, r); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.fillStyle = chrome(x - r, 0, x + r, 0); g.beginPath(); g.roundRect(x - r * 0.85, py, r * 1.7, y - py, [0, 0, 8, 8]); g.fill(); g.stroke();
  g.fillStyle = '#C9D2DD'; g.beginPath(); g.ellipse(x, y, r * 0.85, r * 0.3, 0, 0, 7); g.fill(); g.stroke();
  const hx = x + s * 0.75; g.fillStyle = chrome(hx - 14, 0, hx + 14, 0); g.fillRect(hx - 12, py - r - 40, 24, 40); g.strokeRect(hx - 12, py - r - 40, 24, 40);
  g.save(); g.translate(hx, py - r - 46); g.scale(Math.cos(turn * Math.PI * 0.5) * 0.7 + 0.3, 1); g.fillStyle = '#E2473A'; g.beginPath(); g.roundRect(-70, -16, 140, 32, 16); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.stroke(); g.restore();
  g.restore();
}
function water(g, x, y0, y1, wd, f, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; const L = (y1 - y0);
  g.fillStyle = 'rgba(190,232,255,0.88)'; g.beginPath(); g.moveTo(x - wd / 2, y0); for (let k = 0; k <= 12; k++) { const yy = y0 + (L * k) / 12; g.lineTo(x - wd / 2 - Math.sin(k + f * 0.6) * 3 - k * 0.8, yy); } for (let k = 12; k >= 0; k--) { const yy = y0 + (L * k) / 12; g.lineTo(x + wd / 2 + Math.sin(k * 1.3 + f * 0.5) * 3 + k * 0.8, yy); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(30,70,140,0.7)'; g.lineWidth = 3; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([30, 46]); g.lineDashOffset = -f * 14; g.beginPath(); g.moveTo(x - wd * 0.2, y0); g.lineTo(x - wd * 0.2, y1); g.stroke(); g.lineDashOffset = -f * 14 + 30; g.beginPath(); g.moveTo(x + wd * 0.18, y0); g.lineTo(x + wd * 0.18, y1); g.stroke(); g.setLineDash([]);
  const q = rng(Math.floor(f / 2) + 5); for (let i = 0; i < 9; i++) { const an = -Math.PI * (0.1 + q() * 0.8), r = 20 + q() * 70; g.fillStyle = 'rgba(214,242,255,0.95)'; g.beginPath(); g.arc(x + Math.cos(an) * r * 1.3, y1 + Math.sin(an) * r * 0.6, 4 + q() * 6, 0, 7); g.fill(); g.strokeStyle = 'rgba(30,70,140,0.6)'; g.lineWidth = 2; g.stroke(); }
  g.restore(); }
function bubbles(g, cx, cy, w, f, a, seed = 4) { if (a <= 0) return; for (let i = 0; i < 10; i++) { const q = rng(seed * 40 + i), t = (f * (0.02 + q() * 0.015) + q()) % 1; const x = cx + (q() - 0.5) * w, y = cy - t * 160; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t); g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.beginPath(); g.arc(x + Math.sin(f * 0.1 + i) * 8, y, 8 + q() * 14, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill(); g.restore(); } }
// ---------------- protein bar (orange gradient, dumbbell glyph); t 0..1 grows it from the base
function pBar(g, x, base, hh, bw, t) { if (t <= 0) return; const h = hh * eo(clamp(t)), y = base - h; const gr = g.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0); gr.addColorStop(0, '#FFB08A'); gr.addColorStop(0.5, '#F0663A'); gr.addColorStop(1, '#B8401C'); g.fillStyle = gr; g.beginPath(); g.roundRect(x - bw / 2, y, bw, h, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x - bw / 2 + 10, y + 8, 8, Math.max(0, h - 16));
  if (h > 60) { const cy = y + 34; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 18, cy); g.lineTo(x + 18, cy); g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(x - 28, cy - 12, 10, 24); g.fillRect(x + 18, cy - 12, 10, 24); } }
// ---------------- frame-0 candidates (cobalt stage): A = a tipped can pouring salty brine (salt cubes ride the stream) through a colander while three kidney beans cling to the rim, "DRAIN / THE SALT?";
// B = beans in a colander under a running tap, salt cubes washing out below, "RINSE / IT OFF?"
function stage(g, ph) {
  const bg = g.createRadialGradient(540, 1150, 80, 540, 1100, 1350); bg.addColorStop(0, '#BCD6FF'); bg.addColorStop(0.5, '#2D62DE'); bg.addColorStop(1, '#06154A'); g.fillStyle = bg; g.fillRect(-300, -300, W + 600, H + 600);
  g.save(); g.translate(540, 1250); g.rotate(ph * 0.002); g.fillStyle = 'rgba(222,236,255,0.06)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.1); g.closePath(); g.fill(); } g.restore();
  for (let i = 0; i < 9; i++) { const q = rng(980 + i); softGlow(g, 60 + q() * 960, ((q() * 1500 - ph * (0.6 + q())) % 1500 + 1500) % 1500 + 500, 20 + q() * 40, '222,236,255', 0.16); }
  const vg = g.createLinearGradient(0, 250, 0, 980); vg.addColorStop(0, 'rgba(3,12,48,0.72)'); vg.addColorStop(1, 'rgba(3,12,48,0)'); g.fillStyle = vg; g.fillRect(-300, -300, W + 600, 1280); /* darker field behind the headline */
  g.fillStyle = '#0A2170'; g.beginPath(); g.ellipse(540, 1760, 860, 230, 0, 0, 7); g.fill();
}
const NX = [320, 760]; /* name labels and chips stay inside x 100-940 */
const CAN0 = { x: 370, y: 1080, w: 330, h: 440 }, COL0 = { x: 770, y: 1420, w: 390 };
function hookCan(g, ph, rot, mood) {
  tinCan(g, CAN0.x, CAN0.y, CAN0.w, CAN0.h, { rot, noLid: true, inner: (top) => {
    [[-0.36, -34], [-0.04, -52], [0.26, -30]].forEach(([u, dy], i) => { const wig = Math.sin(ph * 0.22 + i * 2) * 0.06;
      bean(g, u * CAN0.w, top + dy, 182, { rot: -rot + 0.12 * (i - 1) + wig, noShadow: true, face: { look: [0.55, 0.65], blink: (ph + i * 30) % 97 > 92 ? 1 : 0, mood }, arms: [0.85 + 0.12 * Math.sin(ph * 0.3 + i), 0.85 + 0.12 * Math.cos(ph * 0.3 + i)] }); }); } });
}
function heroA(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 600, 1200, 540, '200,225,255', 0.3);
  const rot = 1.74 + 0.025 * Math.sin(ph * 0.12), salt = still ? 0 : seg(f, E.saltR, E.saltR + 16), liq = still ? 0 : seg(f, E.liq, E.liq + 10) * (1 - seg(f, E.whipAB - 6, E.whipAB)), lot = still ? 0 : seg(f, E.lot, E.lot + 10);
  softGlow(g, COL0.x, COL0.y + 40, 320, '255,226,140', 0.55 * liq);
  // the colander: brine pools and runs out through the holes; salt cubes drop out underneath
  drips(g, COL0.x, COL0.y + 190, 250, 260, ph, 1, '226,184,101', 5);
  for (let k = 0; k < 3; k++) { const t = (ph * 0.016 + k / 3 + 0.12) % 1; saltCube(g, COL0.x - 60 + k * 62 + Math.sin(k * 2.1) * 14, COL0.y + 200 + t * 240, 38, 1 - seg(t, 0.7, 1), t * 4 + k, liq * 0.6); }
  colBack(g, COL0.x, COL0.y, COL0.w); g.save(); g.fillStyle = 'rgba(226,184,101,0.95)'; g.beginPath(); g.ellipse(COL0.x, COL0.y + 14, COL0.w * 0.36, COL0.w * 0.08, 0, 0, 7); g.fill(); g.restore();
  saltCube(g, COL0.x + 70, COL0.y + 2, 40, 1, 0.3, liq * 0.6); saltCube(g, COL0.x - 96, COL0.y + 8, 36, 1, -0.2, liq * 0.6);
  colFront(g, COL0.x, COL0.y, COL0.w);
  hookCan(g, ph, rot, -0.6 + 0.2 * lot);
  const [lx, ly] = canLip(CAN0.x, CAN0.y, CAN0.w, CAN0.h, rot), pts = arcPts(lx - 6, ly - 10, Math.sin(rot), -Math.cos(rot), COL0.x - 20, COL0.y - 4);
  brine(g, pts, 58 + 10 * lot, ph);
  for (let k = 0; k < 3; k++) { const u = (ph * 0.011 + (k + 0.55) / 3) % 1, [cx, cy] = along(pts, u); saltCube(g, cx, cy - 4, 42, 1 - seg(u, 0.88, 1), ph * 0.09 + k * 1.7, salt * (1 - salt) * 4); ringPulse(g, cx, cy, salt, 20, 90); }
  for (let i = 0; i < 5; i++) { const q = rng(360 + i); sparkle(g, 140 + q() * 800, 880 + q() * 160, 9 + q() * 8, 0.5 * Math.abs(Math.sin(ph * 0.15 + i + 0.4))); }
}
const COLB = { x: 540, y: 1340, w: 500 };
function heroB(g, f, still = false) {
  const ph = still ? 0 : f; stage(g, ph); softGlow(g, 540, 1250, 500, '200,240,255', 0.3);
  colBack(g, COLB.x, COLB.y, COLB.w); beanDome(g, COLB.x, COLB.y - 6, COLB.w, 16, 7, 74);
  [[-100, -78, -0.12], [105, -84, 0.1]].forEach(([dx, dy, r], i) => bean(g, COLB.x + dx, COLB.y + dy, 200, { rot: r, noShadow: true, wet: true, seed: i, face: { look: [i ? -0.4 : 0.4, -0.7], blink: 0, mood: 0.9 }, arms: [0.9, 0.9] }));
  colFront(g, COLB.x, COLB.y, COLB.w);
  water(g, 540, 1066, 1200, 60, ph, 1); tap(g, 540, 1060, 280, 0);
  drips(g, COLB.x, COLB.y + 215, 300, 230, ph, 0.9, '190,232,255', 6);
  [[470, 1612, 40, -0.3], [600, 1660, 34, 0.5], [530, 1730, 30, 0.2]].forEach(([x, y, s, r]) => saltCube(g, x, y, s, 0.95, r));
}
function heroWords(g, a, big = false, which = 'A') {
  if (a <= 0) return; const [l1, l2] = which === 'A' ? ['DRAIN', 'THE SALT?'] : ['RINSE', 'IT OFF?'];
  label(g, l1, 540, big ? 614 : 600, big ? 168 : 140, WHITE, a, -0.03, big ? 800 : 700); label(g, l2, 540, big ? 790 : 770, big ? 200 : 172, YELLOW, a, -0.03, big ? 800 : 720);
}
const WIN = 'A';
function sceneHook(g, f, jit, cam) {
  if (WIN === 'A') heroA(g, f); else heroB(g, f);
  kinetic(g, 'IN THE LIQUID!', 540, 705, 130, YELLOW, seg(f, E.liq, E.liq + 8) * (1 - seg(f, E.whipAB - 4, E.whipAB + 2)), f, E.liq, -0.04, 680); /* drawn lower: the hook camera pushes in */
}
function hookWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); heroWords(g, a, false, WIN); g.restore(); }

// ---------------- shared bits
function splash(g, x, y, t, n = 10, spread = 200, col = '226,184,101') { if (t <= 0 || t >= 1) return; const q = rng(55); for (let i = 0; i < n; i++) { const an = -Math.PI / 2 + (q() - 0.5) * 1.8, v = spread * (0.5 + q() * 0.5), xx = x + Math.cos(an) * v * t, yy = y + Math.sin(an) * v * t + 380 * t * t, r = (7 + q() * 8) * (1 - 0.5 * t); g.fillStyle = `rgba(${col},${1 - t * 0.6})`; g.beginPath(); g.arc(xx, yy, r, 0, 7); g.fill(); g.strokeStyle = `rgba(34,8,30,${0.8 * (1 - t)})`; g.lineWidth = 2; g.stroke(); } }
function chip(g, cx, cy, s, col, a, px = 76) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`; const w = g.measureText(s).width + px * 0.74, hh = px * 1.21; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); text(g, s, 0, px * 0.16, `900 ${px}px NDisplay`, col, 'center', 0, 'fig'); g.restore(); }
function counter(g, y, col) { g.fillStyle = col; g.fillRect(-300, y, W + 600, 800); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
const landY = (f, f0) => { const t = seg(f, f0 - 12, f0 + 6); return [lerp(-900, 0, bounce(t)), squash(t)]; };

// ---------------- B: USDA, one whole can of kidney beans with its liquid: 436 g, about 1,100 mg sodium (11 cubes, 1 cube ~ 100 mg)
const SX = 320, SCT = 1270, CANB = { w: 280, h: 330 };
const GRID = (k) => { const r = Math.floor(k / 4), c = k % 4; return [612 + c * 88, 1394 - r * 88]; };
function sceneUSDA(g, f, jit, cam) {
  bgScene(g, '#F1F4FF', '#4A66E6', f, 201, 540, 1000, cam); counter(g, 1430, '#DCE3FB');
  const endA = 1 - seg(f, E.whipBC - 2, E.whipBC + 6), hiW = seg(f, E.whole, E.whole + 8) * (1 - seg(f, E.liqL, E.liqL + 10)), glowK = seg(f, E.k1100, E.k1100 + 6) * (1 - seg(f, E.k1100 + 14, E.k1100 + 40));
  drawScale(g, SX, SCT, 340, null, jit, hiW, true); scaleText(g, SX, SCT, 340, `${Math.round(436 * eo(seg(f, E.canLand, E.canLand + 16)))} g`);
  const [dy, [sx, sy]] = landY(f, E.canLand), cy = SCT - CANB.h / 2 - CANB.w * 0.17 - 6, look = f < E.cubes ? [0.2, -0.6] : [0.8, 0.3];
  const wh = Math.sin(Math.PI * seg(f, E.whole, E.whole + 12)) * 34, [wx, wy] = squash(0.62 + 0.38 * seg(f, E.whole + 8, E.whole + 16)), kid = (i) => Math.sin(Math.PI * seg(f, E.kid + i * 4, E.kid + 16 + i * 4)) * 40;
  g.save(); g.translate(SX, SCT + dy - wh); g.scale(sx * wx, sy * wy); g.translate(-SX, -SCT);
  tinCan(g, SX, cy, CANB.w, CANB.h, { inner: (top) => { [[-0.2, -24, -0.12], [0.2, -34, 0.14]].forEach(([u, ddy, r], i) => bean(g, u * CANB.w, top + ddy - kid(i) - Math.sin(Math.PI * seg(f, E.k1100 + i * 4, E.k1100 + 14 + i * 4)) * 22, 132, { rot: r, noShadow: true, face: { look, blink: (f + i * 31) % 89 > 84 ? 1 : 0, mood: f > E.k1100 ? -0.5 : 0.5 }, arms: f > E.k1100 ? [0.9, 0.9] : [0.75, 0.75] })); } });
  g.restore();
  splash(g, SX, cy - CANB.h / 2 - 10, seg(f, E.liqL, E.liqL + 20), 10, 230);
  // the sodium leaves the can as 11 cubes and stacks up 4-4-3 on the counter
  for (let k = 0; k < 11; k++) { const l = E.cubes + k * 2.4, t = seg(f, l, l + 12); if (t <= 0) continue; const [gx, gy] = GRID(k);
    const [x, y] = flight({ x: SX + 10, y: cy - CANB.h / 2 - 20 }, { x: gx, y: gy }, eio(t), 260 - k * 6), [qx, qy] = squash(0.62 + 0.38 * seg(f, l + 10, l + 16));
    g.save(); g.translate(x, y + 35); g.scale(qx, qy); saltCube(g, 0, -35, 70, 1, (1 - t) * 4, glowK); g.restore(); }
  label(g, '1 CUBE ≈ 100 mg', 724, 1118, 50, WHITE, seg(f, E.cubes + 30, E.cubes + 38) * endA, 0, 320);
  label(g, 'USDA', 540, 650, 150, WHITE, seg(f, E.usda, E.usda + 8) * (1 - seg(f, E.whole - 6, E.whole)), -0.02, 720);
  label(g, 'WHOLE CAN', 540, 650, 150, WHITE, seg(f, E.whole, E.whole + 8) * (1 - seg(f, E.liqL - 6, E.liqL)), -0.02, 720);
  label(g, '+ LIQUID', 540, 650, 150, '#FFE08A', seg(f, E.liqL, E.liqL + 8) * (1 - seg(f, E.k1100 - 6, E.k1100)), -0.02, 720);
  kinetic(g, '≈ 1,100 mg', 540, 658, 170, YELLOW, seg(f, E.k1100, E.k1100 + 8) * (1 - seg(f, E.whipBC - 4, E.whipBC + 4)), f, E.k1100, -0.03, 720);
  label(g, 'SODIUM', NX[1], 812, 72, WHITE, seg(f, E.sodL, E.sodL + 8) * endA, 0, 330);
}
// ---------------- C: drained: the beans keep about 600 mg (6 cubes); nearly half (5 cubes) pours away with the liquid
const COL = { x: 440, y: 1060, w: 460 }, BWL = { x: 440, y: 1400, w: 500 };
const ON_BEANS = (j) => [COL.x - 165 + j * 66, COL.y - 112 + Math.abs(j - 2.5) * 10], IN_BOWL = (j) => [BWL.x - 160 + j * 80, BWL.y - 6 + (j % 2) * 10];
function sceneDrain(g, f, jit, cam) {
  bgScene(g, '#FFF3E8', '#E3683A', f, 221, 540, 1000, cam); counter(g, 1540, '#F9D9C4');
  const tip = eio(seg(f, E.drain - 8, E.drain + 6)), outC = eio(seg(f, E.k600 + 8, E.k600 + 24)), pour = seg(f, E.drain + 2, E.drain + 8) * (1 - seg(f, E.k600, E.k600 + 8));
  const canX = lerp(lerp(1020, 770, eo(seg(f, E.whipBC, E.whipBC + 12))), 1180, outC), canY = lerp(840, 500, outC), rot = lerp(-0.5, -2.05, tip);
  const half = seg(f, E.half, E.half + 8), away = eio(seg(f, E.bowlOut, E.bowlOut + 22)), k6 = seg(f, E.k600, E.k600 + 6) * (1 - seg(f, E.k600 + 14, E.k600 + 40));
  const [lx, ly] = canLip(canX, canY, 280, 360, rot);
  // catch bowl (slides away on "pours away"); its 5 cubes arrive through the colander
  const bc = []; for (let j = 0; j < 5; j++) { const l = E.split + 6 + j * 3; if (f >= l + 14) { const [x, y] = IN_BOWL(j); bc.push([x, y, 56, 1, half * (1 - half) * 4 + 0.6 * half * (1 - away)]); } }
  g.save(); g.translate(away * 760, 0); g.translate(BWL.x, BWL.y); g.rotate(away * 0.35); g.translate(-BWL.x, -BWL.y);
  brineBowl(g, BWL.x, BWL.y, BWL.w, 0.7 * seg(f, E.drain + 10, E.drain + 60), f, bc, '#3E7CC4'); g.restore();
  if (away > 0 && away < 1) speedLines(g, Math.sin(Math.PI * away) * 0.7, 77);
  drips(g, COL.x, COL.y + 180, 240, 140, f, seg(f, E.drain + 10, E.drain + 16) * (1 - seg(f, E.half + 10, E.half + 30)), '226,184,101', 4);
  // colander with the beans
  colBack(g, COL.x, COL.y, COL.w); beanDome(g, COL.x, COL.y - 4, COL.w, Math.round(14 * seg(f, E.beansIn - 4, E.beansIn + 14)), 3, 72);
  [[-112, -48, -0.15], [0, -68, 0.05], [112, -48, 0.18]].forEach(([dx, dy, r], i) => { const l = E.beansIn + i * 4, t = seg(f, l, l + 12); if (t <= 0) return;
    const [x, y] = flight({ x: lx, y: ly }, { x: COL.x + dx, y: COL.y + dy }, eio(t), 120), [sx, sy] = squash(0.62 + 0.38 * seg(f, l + 10, l + 18)), cheer = seg(f, E.half + 4 + i * 3, E.half + 14 + i * 3);
    g.save(); g.translate(x, y + 40); g.scale(sx, sy); bean(g, 0, -40 - Math.sin(Math.PI * cheer) * 20, 136, { rot: r + (1 - t) * 3, noShadow: true, face: { look: f > E.half ? [i === 2 ? 0.5 : 0.2, 0.7] : [0, -0.5], blink: (f + i * 23) % 91 > 86 ? 1 : 0, mood: f < E.k600 ? 0.2 : 0.8 }, arms: [0.3 + 0.7 * cheer, 0.3 + 0.7 * cheer] }); g.restore(); });
  colFront(g, COL.x, COL.y, COL.w);
  // 11 cubes leave the can: 6 stay on the beans, 5 slip through into the bowl
  for (let k = 0; k < 11; k++) { const stay = k < 6, j = stay ? k : k - 6, l = E.split + (stay ? j * 2 : 6 + j * 3), t = seg(f, l, l + 14); if (t <= 0) continue; if (!stay && f >= l + 14) continue;
    const to = stay ? ON_BEANS(j) : IN_BOWL(j), mid = stay ? null : [COL.x + (j - 2) * 30, COL.y + 40];
    let x, y; if (stay) [x, y] = flight({ x: lx, y: ly }, { x: to[0], y: to[1] }, eio(t), 120); else if (t < 0.55) [x, y] = flight({ x: lx, y: ly }, { x: mid[0], y: mid[1] }, eio(t / 0.55), 100); else [x, y] = [lerp(mid[0], to[0], eio((t - 0.55) / 0.45)), lerp(mid[1], to[1], (t - 0.55) / 0.45)];
    saltCube(g, x, y, stay ? 54 : 56, stay || t < 0.3 || t > 0.6 ? 1 : 0.55, (1 - t) * 3, stay ? k6 : 0); }
  if (f < E.whipCD + 12 && outC < 1) { tinCan(g, canX, canY, 280, 360, { rot, noLid: true, inner: (top) => bean(g, 0, top - 30, 112, { rot: -rot, noShadow: true, face: { look: [-0.6, 0.5], blink: f % 83 > 79 ? 1 : 0, mood: 0.5 }, arms: [0.9, 0.9] }) });
    if (pour > 0) brine(g, arcPts(lx, ly, Math.sin(rot), -Math.cos(rot), COL.x + 30, COL.y - 30), 34, f, pour); }
  label(g, 'DRAINED', 540, 650, 150, WHITE, seg(f, E.drain, E.drain + 8) * (1 - seg(f, E.k600 - 6, E.k600)), -0.02, 720);
  kinetic(g, '≈ 600 mg', 540, 658, 170, YELLOW, seg(f, E.k600, E.k600 + 8) * (1 - seg(f, E.half - 6, E.half)), f, E.k600, -0.03, 720);
  kinetic(g, 'NEARLY HALF', 540, 655, 140, YELLOW, half * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), f, E.half, -0.03, 720);
  label(g, 'POURS AWAY', 540, 812, 80, WHITE, seg(f, E.away, E.away + 8) * (1 - seg(f, E.whipCD - 4, E.whipCD + 4)), 0, 640);
}
// ---------------- D: rinsed: USDA per 100 g of beans 231 -> 208 mg; then protein: whole can 22.8 g vs drained beans 21.2 g
const COLR = { y: 1230, w: 440 };
function sceneRinse(g, f, jit, cam) {
  bgScene(g, '#E8FFFA', '#1EA39A', f, 241, 540, 1000, cam); counter(g, 1450, '#CDF2EA');
  const tin = eo(seg(f, E.tapIn, E.tapIn + 10)), tout = eio(seg(f, E.tapOut, E.tapOut + 14)), run = seg(f, E.rinse - 2, E.rinse + 4) * (1 - seg(f, E.tapOff, E.tapOff + 5));
  const cx = lerp(540, 280, eio(seg(f, E.bars - 8, E.bars + 8))), fl = seg(f, E.stays, E.stays + 10), barT = (i) => seg(f, E.bars + i * 5, E.bars + 22 + i * 5);
  colBack(g, cx, COLR.y, COLR.w); beanDome(g, cx, COLR.y - 4, COLR.w, 14, 3, 70);
  [[-108, -46, -0.15], [0, -66, 0.05], [108, -46, 0.18]].forEach(([dx, dy, r], i) => { const sh = run * Math.sin(f * 0.6 + i * 2) * 0.12, hop = Math.sin(Math.PI * seg(f, E.stays + i * 3, E.stays + 14 + i * 3)) * 26;
    bean(g, cx + dx, COLR.y + dy - hop, 132, { rot: r + sh, noShadow: true, wet: f > E.rinse + 6, seed: i, face: { look: run > 0.5 ? [0, -0.9] : [i ? -0.3 : 0.3, -0.4], blink: run > 0.5 ? 0.6 : ((f + i * 27) % 89 > 84 ? 1 : 0), mood: 0.9 }, arms: run > 0.5 ? [0.6 + 0.3 * Math.sin(f * 0.5 + i), 0.6 + 0.3 * Math.cos(f * 0.5 + i)] : [0.3 + 0.7 * fl, 0.3 + 0.7 * fl] }); });
  colFront(g, cx, COLR.y, COLR.w);
  bubbles(g, cx, COLR.y - 30, 300, f, run, 9);
  drips(g, cx, COLR.y + 176, 240, 120, f, run, '190,232,255', 8);
  // a few salt grains wash out under the colander while the water runs
  for (let i = 0; i < 10; i++) { const q = rng(820 + i), t = (f * 0.04 + q()) % 1; g.save(); g.globalAlpha *= run * (1 - t); g.translate(cx + (q() - 0.5) * 220, COLR.y + 190 + t * 140); g.rotate(f * 0.1 + i); g.fillStyle = '#FFFFFF'; g.fillRect(-6, -6, 12, 12); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.strokeRect(-6, -6, 12, 12); g.restore(); }
  if (tin > 0 && tout < 1) { const ox = (1 - tin) * 700 + tout * 700, oy = -tout * 200; water(g, 560 + ox, 1016 + oy, COLR.y - 64, 56, f, run); tap(g, 560 + ox, 1010 + oy, 260, seg(f, E.tapOff - 2, E.tapOff + 8)); }
  // protein bars: whole can (incl. liquid) vs drained beans
  [[620, 22.8, 'CAN'], [800, 21.2, 'BEANS']].forEach(([x, v, nm], i) => { const t = barT(i); if (t <= 0) return; pBar(g, x, 1356, v * 15, 116, t);
    label(g, `${v.toFixed(1)} g`, x, 1356 - v * 15 * eo(t) - 30, 60, '#FFB08A', seg(t, 0.5, 1), 0, 160); label(g, nm, x, 1408, 50, WHITE, seg(t, 0.2, 0.6), 0, 160); });
  kinetic(g, 'RINSE', 540, 655, 170, WHITE, seg(f, E.rinse, E.rinse + 8) * (1 - seg(f, E.per100 - 6, E.per100)), f, E.rinse, -0.03, 720);
  label(g, 'PER 100 g', 540, 650, 140, WHITE, seg(f, E.per100, E.per100 + 8) * (1 - seg(f, E.dips - 6, E.dips)), -0.02, 720);
  kinetic(g, `231 → ${Math.round(lerp(231, 208, eio(seg(f, E.dips + 2, E.dips + 18))))} mg`, 540, 655, 130, YELLOW, seg(f, E.dips, E.dips + 8) * (1 - seg(f, E.prot - 6, E.prot)), f, E.dips, -0.03, 720);
  label(g, 'PER 100 g', 540, 750, 64, WHITE, seg(f, E.dips + 6, E.dips + 14) * (1 - seg(f, E.prot - 6, E.prot)), 0, 640);
  label(g, 'PROTEIN', 540, 650, 150, '#FFB08A', seg(f, E.prot, E.prot + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), -0.02, 720);
  kinetic(g, 'MOST STAYS ✓', 540, 812, 84, YELLOW, seg(f, E.stays, E.stays + 8) * (1 - seg(f, E.whipDE - 4, E.whipDE + 4)), f, E.stays, -0.02, 640);
}
// ---------------- E: payoff: a bowl of drained, rinsed beans cheering; drain + rinse, same beans, less salt
function scenePay(g, f, jit, cam) {
  stage(g, f); softGlow(g, 540, 1200, 500, '200,225,255', 0.3);
  const ch = seg(f, E.less, E.less + 10), dr = seg(f, E.dr, E.dr + 10);
  cBowlBack(g, 540, 1270, 760); beanDome(g, 540, 1266, 760, 26, 11, 94);
  [[-195, -90, -0.2], [0, -126, 0.04], [195, -90, 0.2]].forEach(([dx, dy, r], i) => { const hop = Math.sin(Math.PI * seg(f, E.less + i * 4, E.less + 16 + i * 4)) * 34;
    bean(g, 540 + dx, 1270 + dy - hop, 232, { rot: r, noShadow: true, face: { look: [i === 0 ? 0.4 : i === 2 ? -0.4 : 0, -0.4], blink: (f + i * 25) % 89 > 84 ? 1 : 0, mood: 0.7 + 0.3 * ch }, arms: [0.4 + 0.6 * ch, 0.4 + 0.6 * ch] }); });
  cBowlFront(g, 540, 1270, 760, '#E0472F');
  // two leftover salt cubes hop out of the bowl and pop
  [[820, 1010, 60], [900, 1100, 52]].forEach(([x, y, s], i) => { const t = seg(f, E.less + i * 4, E.less + 14 + i * 4); if (t < 1) saltCube(g, lerp(x - 120, x, eo(t)), y - Math.sin(Math.PI * t) * 90, s * (1 - 0.5 * t), seg(f, E.dr + 10, E.dr + 18) * (1 - t), t * 3); burstFX(g, x, y - 20, seg(f, E.less + 12 + i * 4, E.less + 26 + i * 4), 10, 80, 10); });
  for (let i = 0; i < 6; i++) { const q = rng(640 + i); sparkle(g, 150 + q() * 780, 860 + q() * 200, 9 + q() * 8, ch * Math.abs(Math.sin(f * 0.18 + i))); }
  kinetic(g, 'DRAIN + RINSE', 540, 655, 130, WHITE, dr * (1 - seg(f, E.same - 6, E.same)), f, E.dr, -0.03, 720);
  label(g, 'SAME BEANS', 540, 650, 140, WHITE, seg(f, E.same, E.same + 8) * (1 - seg(f, E.cta - 4, E.cta + 2)), -0.02, 720);
  kinetic(g, 'LESS SALT ✓', 540, 812, 96, YELLOW, ch * (1 - seg(f, E.cta - 4, E.cta + 2)), f, E.less, -0.02, 640);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.whipBC + 12], [E.whipBC, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const p = eio(seg(f, E.hw0 + 4, E.liq + 4)); z *= 1 + 0.06 * p; cx += 20 * p; cy += 50 * p; }
  const kicks = [E.liq, E.k1100, E.k600, E.half, E.dips, E.stays, E.less].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, E.canLand + 1, 9), shake(f, E.beansIn + 12, 6)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a cobalt square wipe; two kidney beans high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 2300, c);
  g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.beginPath(); g.rect(-R / 2, -R / 2, R, R); g.setTransform(1, 0, 0, 1, 0, 0); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#BCD6FF'); gr.addColorStop(0.55, '#2D62DE'); gr.addColorStop(1, '#06154A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(222,236,255,0.08)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.save(); g.translate(540, 960); g.rotate((1 - c) * 1.2); g.strokeStyle = OUTLINE; g.lineWidth = 16; g.strokeRect(-R / 2, -R / 2, R, R); g.strokeStyle = '#FFFDF4'; g.lineWidth = 8; g.strokeRect(-R / 2, -R / 2, R, R); g.restore(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1600 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.hi5 - 10, E.hi5) * (1 - seg(f, E.hi5 + 16, E.hi5 + 26)), my = lerp(1780, 1060, pop);
  bean(g, lerp(330, 405, hi5), my + Math.sin(f * 0.13) * 8, 290, { rot: -0.12 + 0.15 * hi5, face: { look: [0.6, -0.2], mood: 1, blink: f % 89 > 84 ? 1 : 0 }, arms: [0.2, 0.6 + 0.5 * hi5] });
  bean(g, lerp(750, 675, hi5), my + Math.sin(f * 0.13 + 1) * 8, 290, { rot: 0.12 - 0.15 * hi5, flip: true, face: { look: [-0.6, -0.2], mood: 1, blink: f % 97 > 92 ? 1 : 0 }, arms: [0.2, 0.6 + 0.5 * hi5] });
  if (hi5 > 0.9) burstFX(g, 540, my - 130, seg(f, E.hi5, E.hi5 + 14), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, vertical whip, zoom-dive into the colander, whip; then grain, CTA, captions
const SCENES = [sceneHook, sceneUSDA, sceneDrain, sceneRinse, scenePay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.whipBC, d: 12, type: 'whipV' }, { at: E.whipCD, d: 12, type: 'dive', x: COL.x, y: COL.y + 20, col: '#BFF3EA' }, { at: E.whipDE, d: 12, type: 'whip' }];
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
