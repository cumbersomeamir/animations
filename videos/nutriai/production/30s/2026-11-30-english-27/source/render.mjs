// CalMeter English 30 s english-27 (batch 27, 2026-11-30): bread vs potato chips sodium, "WHICH IS SALTIER?".
// The requested "why cooked lentils have fewer calories per 100 g than dry lentils" repeats english-13 (rice: dry vs cooked per 100 g, water adds weight
// not energy, the same original portion) and the cooked-legume episodes (english-10 chickpeas, Hindi-04 chana); batch 26 was mushrooms + UV vitamin D.
// So a substantially different question in the genre was chosen: bread hides almost as much sodium as salted chips.
// USDA SR Legacy FDC 169677 potato chips, plain, salted 527 mg sodium / 100 g; FDC 174924 white bread 490 mg; slice 29 g -> 142 mg vs 1 oz (28 g) bag -> 148 mg.
// FDA "Sodium in Your Diet": foods eaten several times a day, such as breads, can add up even though one serving may not be high in sodium.
// Quiz show (frame 0 = thumbnail): chip vs bread -> whip to an X-ray scanner: 100 g of each; the monitor reveals the sodium (530 vs 490 mg), "ALMOST A TIE"
// -> dive into the monitor: a scan line sweeps a bread slice, crumb | glowing salt crystals, "HIDDEN INSIDE" -> whip to a balance: 1 slice (29 g) vs a
// small bag (28 g), nearly level -> vertical whip to a day jar: toast, sandwich, roll pour their sodium in, "IT ADDS UP" -> warm CTA, chip + bread high-five.
// Shared engine from english-20..26 (captions 80 px in y 280-460, labels, kinetic numbers, bgScene, effects, whip/dive). Original Canvas2D.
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
// ---------------- bread + chip parts (original drawings)
const CHIP = '#FFCF5A', CHIP_D = '#E0962E', CRUST = '#B9772F', CRUST_D = '#8A5420', CRUMB = '#FFF4D8', XR = '#7FE7FF', XBG = '#0B1B3A';
function saltCube(g, x, y, s, rot, glow = 0) { g.save(); g.translate(x, y); g.rotate(rot); if (glow > 0) softGlow(g, 0, 0, s * 3, '220,250,255', 0.6 * glow); g.fillStyle = '#FFFFFF'; g.fillRect(-s / 2, -s / 2, s, s); g.fillStyle = '#D6ECFF'; g.beginPath(); g.moveTo(s / 2, -s / 2); g.lineTo(s * 0.75, -s * 0.72); g.lineTo(s * 0.75, s * 0.28); g.lineTo(s / 2, s / 2); g.closePath(); g.fill(); g.fillStyle = '#EEF7FF'; g.beginPath(); g.moveTo(-s / 2, -s / 2); g.lineTo(-s * 0.25, -s * 0.72); g.lineTo(s * 0.75, -s * 0.72); g.lineTo(s / 2, -s / 2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,60,90,0.7)'; g.lineWidth = Math.max(1.2, s * 0.09); g.strokeRect(-s / 2, -s / 2, s, s); g.restore(); }
function chipPath(g, s, seed) { const q = rng(seed); g.beginPath(); for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.283, r = s * (0.9 + q() * 0.14); const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.86; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); }
function chipM(g, x, y, s, rot, f, o = {}) {
  /* the potato-chip mascot: a wavy golden disc with ridges, toasted spots and visible salt crystals on its surface; o.xray draws the X-ray view */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1); const seed = o.seed ?? 11;
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = o.xray ? XR : OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(sd * s * 0.8, s * 0.15); g.quadraticCurveTo(sd * s * 1.15, s * 0.2, sd * s * 1.25, lerp(s * 0.6, -s * 0.55, up)); g.stroke(); if (!o.xray) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * s * 1.25, lerp(s * 0.6, -s * 0.55, up), s * 0.09, 0, 7); g.fill(); g.lineWidth = s * 0.025; g.stroke(); } });
  chipPath(g, s, seed);
  if (o.xray) { g.fillStyle = 'rgba(60,140,200,0.35)'; g.fill(); g.strokeStyle = XR; g.lineWidth = Math.max(2, s * 0.035); g.stroke(); }
  else { const gr = g.createRadialGradient(-s * 0.3, -s * 0.35, s * 0.1, 0, 0, s * 1.1); gr.addColorStop(0, '#FFE9A6'); gr.addColorStop(0.6, CHIP); gr.addColorStop(1, CHIP_D); g.fillStyle = gr; g.fill();
    g.save(); chipPath(g, s, seed); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = s * 0.04; for (let k = -4; k <= 4; k++) { g.beginPath(); for (let xx = -s; xx <= s; xx += s * 0.1) { const yy = k * s * 0.22 + Math.sin(xx / s * 4 + k) * s * 0.06; xx === -s ? g.moveTo(xx, yy) : g.lineTo(xx, yy); } g.stroke(); }
      const q = rng(seed + 5); g.fillStyle = 'rgba(170,90,20,0.35)'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse((q() - 0.5) * 1.5 * s, (q() - 0.5) * 1.3 * s, s * (0.05 + q() * 0.07), s * 0.04, q() * 3, 0, 7); g.fill(); } g.restore();
    chipPath(g, s, seed); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.035); g.lineJoin = 'round'; g.stroke(); }
  const q = rng(seed + 9), glint = o.glint ?? 0; for (let i = 0; i < 12; i++) { const a = q() * 6.283, r = s * (0.35 + q() * 0.5); const cx = Math.cos(a) * r, cy = Math.sin(a) * r * 0.8; if (Math.abs(cx) < s * 0.35 && Math.abs(cy) < s * 0.3) continue; saltCube(g, cx, cy, s * (0.07 + q() * 0.03), q() * 3, o.xray ? 1 : glint * (0.5 + 0.5 * Math.sin(f * 0.4 + i))); }
  if (!o.xray && o.face !== false) faceOn(g, 0, -s * 0.05, s * 0.12, o);
  g.restore();
}
function slicePath(g, s) { g.beginPath(); g.moveTo(-0.74 * s, 0.92 * s); g.lineTo(-0.78 * s, -0.28 * s); g.bezierCurveTo(-1.1 * s, -0.55 * s, -0.95 * s, -1.12 * s, -0.42 * s, -1.0 * s); g.quadraticCurveTo(0, -1.12 * s, 0.42 * s, -1.0 * s); g.bezierCurveTo(0.95 * s, -1.12 * s, 1.1 * s, -0.55 * s, 0.78 * s, -0.28 * s); g.lineTo(0.74 * s, 0.92 * s); g.quadraticCurveTo(0.74 * s, 1.0 * s, 0.62 * s, 1.0 * s); g.lineTo(-0.62 * s, 1.0 * s); g.quadraticCurveTo(-0.74 * s, 1.0 * s, -0.74 * s, 0.92 * s); g.closePath(); }
function breadM(g, x, y, s, rot, f, o = {}) {
  /* the bread-slice mascot: crust rim, soft crumb with pores; o.xray shows the X-ray view with the sodium (salt crystals) glowing inside the crumb; o.scan (x in local units) splits normal | X-ray */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.arms) [-1, 1].forEach((sd, i) => { const up = o.arms[i]; g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.07; g.beginPath(); g.moveTo(sd * s * 0.74, s * 0.2); g.quadraticCurveTo(sd * s * 1.1, s * 0.25, sd * s * 1.2, lerp(s * 0.7, -s * 0.5, up)); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(sd * s * 1.2, lerp(s * 0.7, -s * 0.5, up), s * 0.09, 0, 7); g.fill(); g.lineWidth = s * 0.025; g.stroke(); });
  const normal = () => { slicePath(g, s); const cg = g.createLinearGradient(0, -s, 0, s); cg.addColorStop(0, '#D18A3C'); cg.addColorStop(1, CRUST_D); g.fillStyle = cg; g.fill();
    g.save(); g.scale(0.86, 0.86); g.translate(0, s * 0.03); slicePath(g, s); const mg = g.createRadialGradient(-s * 0.25, -s * 0.3, s * 0.1, 0, 0, s * 1.1); mg.addColorStop(0, '#FFFBEF'); mg.addColorStop(1, '#F3DDAA'); g.fillStyle = mg; g.fill(); g.restore();
    const q = rng(o.seed ?? 21); g.fillStyle = 'rgba(200,150,80,0.4)'; for (let i = 0; i < 22; i++) { g.beginPath(); g.ellipse((q() - 0.5) * 1.15 * s, (q() - 0.45) * 1.6 * s, s * (0.02 + q() * 0.035), s * (0.015 + q() * 0.02), q() * 3, 0, 7); g.fill(); }
    slicePath(g, s); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.035); g.lineJoin = 'round'; g.stroke(); };
  const xray = () => { slicePath(g, s); g.fillStyle = 'rgba(40,110,180,0.45)'; g.fill(); g.strokeStyle = XR; g.lineWidth = Math.max(2, s * 0.035); g.stroke(); g.save(); g.scale(0.86, 0.86); g.translate(0, s * 0.03); slicePath(g, s); g.strokeStyle = 'rgba(127,231,255,0.5)'; g.lineWidth = Math.max(1.5, s * 0.02); g.stroke(); g.restore();
    const q = rng(o.seed ?? 21 + 3), pulse = 0.6 + 0.4 * Math.sin(f * 0.3); for (let i = 0; i < 26; i++) { const cx = (q() - 0.5) * 1.15 * s, cy = (q() - 0.45) * 1.55 * s; saltCube(g, cx, cy, s * (0.05 + q() * 0.03), q() * 3, pulse * (o.xray ?? 1)); } };
  if (o.scan != null) { g.save(); g.beginPath(); g.rect(-2 * s, -2 * s, (o.scan + 2) * s, 4 * s); g.clip(); normal(); if (o.face !== false) faceOn(g, 0, -s * 0.1, s * 0.12, o); g.restore(); g.save(); g.beginPath(); g.rect(o.scan * s, -2 * s, 4 * s, 4 * s); g.clip(); xray(); g.restore();
    g.strokeStyle = XR; g.lineWidth = Math.max(4, s * 0.04); g.beginPath(); g.moveTo(o.scan * s, -1.3 * s); g.lineTo(o.scan * s, 1.2 * s); g.stroke(); softGlow(g, o.scan * s, 0, s * 0.5, '127,231,255', 0.5); }
  else if (o.xray) xray(); else { normal(); if (o.face !== false) faceOn(g, 0, -s * 0.1, s * 0.12, o); }
  g.restore();
}
function chipBag(g, x, y, s, rot, f) { /* a small foil snack bag (no lettering) with a chip icon */ g.save(); g.translate(x, y); g.rotate(rot); const w = s * 0.8, h = s;
  g.beginPath(); g.moveTo(-w, -h); for (let k = 0; k <= 10; k++) g.lineTo(-w + (k / 10) * 2 * w, -h + (k % 2 ? -s * 0.06 : 0)); g.quadraticCurveTo(w * 1.08, 0, w, h); for (let k = 10; k >= 0; k--) g.lineTo(-w + (k / 10) * 2 * w, h + (k % 2 ? s * 0.06 : 0)); g.quadraticCurveTo(-w * 1.08, 0, -w, -h); g.closePath();
  const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, '#E8443A'); gr.addColorStop(0.5, '#FF6B5B'); gr.addColorStop(1, '#C42E26'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, s * 0.04); g.lineJoin = 'round'; g.stroke();
  g.fillStyle = '#FFD84D'; g.fillRect(-w * 0.95, -h * 0.55, w * 1.9, h * 0.16); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-w * 0.6, -h * 0.9, w * 0.14, h * 1.7);
  chipM(g, 0, h * 0.25, s * 0.38, 0.2, f, { face: false, seed: 33 }); g.restore(); }
function tray(g, x, y, w, f) { g.fillStyle = '#9AA6B5'; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w / 2 - 18, y + 46); g.lineTo(x - w / 2 + 18, y + 46); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(x - w / 2 + 14, y + 6, w - 28, 8); }

// ---------------- A: the quiz show (frame 0 = thumbnail): chip vs bread on podiums; "WHICH IS SALTIER?"; you can see the salt on chips
function showComposition(g, f, still = false) {
  const ph = still ? 0 : f;
  bgScene(g, '#FFC25A', '#E0532C', ph, 71, 540, 900);
  for (let ring = 0; ring < 2; ring++) for (let k = 0; k < 22; k++) { const a = Math.PI + (k / 21) * Math.PI, R = 520 + ring * 90, x = 540 + Math.cos(a) * R, y = 1120 + Math.sin(a) * R * 0.95; const on = (Math.floor(ph / 4) + k + ring) % 3 !== 0; softGlow(g, x, y, 26, '255,240,170', on ? 0.6 : 0.15); g.fillStyle = on ? '#FFF6C8' : '#C9A85A'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); }
  g.fillStyle = '#7A2E1F'; g.fillRect(-300, 1380, W + 600, 700); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let k = 0; k < 7; k++) g.fillRect(-300, 1400 + k * 64, W + 600, 4);
  const glint = still ? 0.7 : 0.4 + 0.6 * seg(f, E.see, E.see + 8);
  const buzz = still ? 0 : seg(f, 58, 62) * (1 - seg(f, 70, 78));
  const pods = [{ x: 300, col: '#3F7BE0', who: 'chip' }, { x: 780, col: '#E0513F', who: 'bread' }];
  for (const P of pods) {
    const bounce2 = P.who === 'chip' ? -18 * buzz : 0;
    if (P.who === 'chip') chipM(g, P.x, 1060 + bounce2 + Math.sin(ph * 0.08) * 6, 175, Math.sin(ph * 0.05) * 0.04, ph, { glint, arms: [0.2, still ? 0.3 : 0.2 + 0.8 * buzz], look: [0.5, -0.2], mood: 0.6, blink: still ? 0 : Math.max(0, 1 - Math.abs(f - 30) / 3), seed: 11 });
    else breadM(g, P.x, 1070 + Math.sin(ph * 0.08 + 1) * 6, 170, Math.sin(ph * 0.05 + 1) * 0.04, ph, { arms: [0.15, 0.15], look: still ? [-0.5, -0.2] : f > E.see ? [-0.7, 0] : [-0.5, -0.2], mood: f > E.see && !still ? 0.9 : 0.5, blink: still ? 0 : Math.max(0, 1 - Math.abs(f - 44) / 3), seed: 21 });
    softShadow(g, P.x, 1590, 190, 22, 0.3);
    g.fillStyle = P.col; g.beginPath(); g.moveTo(P.x - 170, 1250); g.lineTo(P.x + 170, 1250); g.lineTo(P.x + 150, 1590); g.lineTo(P.x - 150, 1590); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(P.x - 150, 1270, 26, 300); g.fillStyle = '#FFF6E0'; g.beginPath(); g.roundRect(P.x - 110, 1320, 220, 150, 20); g.fill(); g.stroke();
    if (P.who === 'chip') chipM(g, P.x, 1395, 52, 0.2, ph, { face: false, seed: 12 }); else breadM(g, P.x, 1400, 50, 0, ph, { face: false, seed: 22 });
    const lit = P.who === 'chip' ? buzz : 0; g.fillStyle = lit > 0 ? '#FF4A3D' : '#C8302A'; g.beginPath(); g.ellipse(P.x, 1246, 70, 20, 0, Math.PI, 0); g.fill(); g.stroke(); if (lit > 0) { softGlow(g, P.x, 1236, 140, '255,90,70', 0.7 * lit); burstFX(g, P.x, 1230, seg(f, 58, 72), 30, 150, 12); }
  }
  // foreground audience silhouettes (depth)
  g.fillStyle = '#3A1410'; for (let i = 0; i < 9; i++) { const x = -40 + i * 140 + (i % 2) * 20, y = 1770 + (i % 3) * 26 + Math.sin(ph * 0.1 + i) * 4; g.beginPath(); g.arc(x, y, 58, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + 140, 110, 90, 0, 0, 7); g.fill(); }
}
function sceneShow(g, f) { showComposition(g, f); }
function showWords(g, f, a) { if (a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); label(g, 'WHICH IS', 540, 640, 150, WHITE, a, -0.03, 750); label(g, 'SALTIER?', 540, 790, 150, YELLOW, a, -0.03, 750); g.restore(); }

// ---------------- B: the X-ray scanner: 100 g of chips, then 100 g of bread; the monitor reveals the sodium, 530 vs 490 mg
const MON = { x0: 130, y0: 500, x1: 950, y1: 1000 };
function pileChips(g, x, y, f, xray, mascot) { for (let i = 0; i < 9; i++) { const q = rng(1800 + i); chipM(g, x - 120 + (i % 5) * 60 + q() * 10, y - 10 - Math.floor(i / 5) * 40 - q() * 10, 52, q() * 3, f, { face: false, xray, seed: 40 + i }); } if (mascot) chipM(g, x, y - 130, 70, Math.sin(f * 0.1) * 0.1, f, { xray, look: [0.6, 0], mood: 0.8, seed: 11, glint: 0.6 }); }
function pileBread(g, x, y, f, xray, mascot) { for (let i = 0; i < 3; i++) breadM(g, x - 30 + i * 30, y - 70 - i * 8, 62, -0.12 + i * 0.12, f, { face: false, xray: xray ? 1 : 0, seed: 50 + i }); if (mascot) breadM(g, x + 10, y - 150, 66, 0.05, f, { xray: xray ? 1 : 0, look: [0.6, 0], mood: 0.8, seed: 21 }); }
function sceneScan(g, f, jit, cam) {
  const wall = g.createLinearGradient(0, 0, 0, 1400); wall.addColorStop(0, '#CFE6F5'); wall.addColorStop(1, '#9CC3DE'); g.fillStyle = wall; g.fillRect(-300, -300, W + 600, 1700);
  g.fillStyle = 'rgba(255,255,255,0.25)'; for (let k = 0; k < 8; k++) g.fillRect(-300 + k * 220, -300, 90, 1700);
  g.fillStyle = '#5E6B7A'; g.fillRect(-300, 1400, W + 600, 700);
  // the monitor
  g.fillStyle = '#2B3440'; g.beginPath(); g.roundRect(MON.x0 - 20, MON.y0 - 20, MON.x1 - MON.x0 + 40, MON.y1 - MON.y0 + 40, 26); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke();
  g.save(); g.beginPath(); g.roundRect(MON.x0, MON.y0, MON.x1 - MON.x0, MON.y1 - MON.y0, 14); g.clip(); g.fillStyle = XBG; g.fillRect(MON.x0, MON.y0, MON.x1 - MON.x0, MON.y1 - MON.y0);
  g.strokeStyle = 'rgba(127,231,255,0.08)'; g.lineWidth = 2; for (let x = MON.x0; x < MON.x1; x += 40) { g.beginPath(); g.moveTo(x, MON.y0); g.lineTo(x, MON.y1); g.stroke(); } for (let y = MON.y0; y < MON.y1; y += 40) { g.beginPath(); g.moveTo(MON.x0, y); g.lineTo(MON.x1, y); g.stroke(); }
  const chipScan = seg(f, E.chipsIn + 34, E.chipsIn + 76), breadScan = seg(f, E.breadIn + 30, E.breadIn + 76), showBread = f >= E.breadIn + 24;
  const sx = 380, sy = 860;
  if (!showBread && chipScan > 0) { g.save(); g.globalAlpha = Math.min(1, chipScan * 3) * (1 - seg(f, E.breadIn + 10, E.breadIn + 22)); pileChips(g, sx, sy, f, true, true); g.restore(); }
  if (showBread) { g.save(); g.globalAlpha = Math.min(1, breadScan * 3); pileBread(g, sx, sy, f, true, true); g.restore(); }
  const scanY = chipScan > 0 && chipScan < 1 ? lerp(MON.y0, MON.y1, chipScan) : breadScan > 0 && breadScan < 1 ? lerp(MON.y0, MON.y1, breadScan) : -1;
  if (scanY > 0) { g.fillStyle = 'rgba(127,231,255,0.35)'; g.fillRect(MON.x0, scanY - 4, 600, 8); softGlow(g, 380, scanY, 260, '127,231,255', 0.25); }
  // two sodium bars (chip icon / bread icon), scale 0-600 mg
  const bars = [{ x: 740, v: 527 * eo(seg(f, E.chipsIn + 40, E.k530)), who: 'chip' }, { x: 860, v: 490 * eo(seg(f, E.reveal, E.k490)), who: 'bread' }];
  const by0 = 930, bh = 340; for (const B of bars) { g.fillStyle = 'rgba(127,231,255,0.12)'; g.beginPath(); g.roundRect(B.x - 38, by0 - bh, 76, bh, 12); g.fill(); const hh = bh * B.v / 600; if (hh > 2) { const gr = g.createLinearGradient(0, by0 - hh, 0, by0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, XR); g.fillStyle = gr; g.beginPath(); g.roundRect(B.x - 32, by0 - hh, 64, hh, 10); g.fill(); }
    const pul = f >= E.k490 ? 0.5 + 0.5 * Math.sin(f * 0.3) : 0; if (pul) softGlow(g, B.x, by0 - hh, 70, '200,250,255', 0.5 * pul);
    if (B.who === 'chip') chipM(g, B.x, by0 + 34, 22, 0, f, { face: false, xray: true, seed: 61 }); else breadM(g, B.x, by0 + 36, 22, 0, f, { face: false, xray: 0.4, seed: 62 }); }
  g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 30; g.beginPath(); g.moveTo(MON.x0 + 40, MON.y0 + 260); g.lineTo(MON.x0 + 300, MON.y0 - 20); g.stroke(); g.restore();
  // the scanner tunnel + conveyor
  const belt = (f * 6) % 60; g.fillStyle = '#3B4652'; g.fillRect(-300, 1300, W + 600, 46); g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 6; for (let x = -300 - belt + 60; x < W + 300; x += 60) { g.beginPath(); g.moveTo(x, 1304); g.lineTo(x - 14, 1342); g.stroke(); } g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(-300, 1300, W + 600, 46);
  g.fillStyle = '#E9EEF3'; g.beginPath(); g.roundRect(330, 1030, 420, 300, 30); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.fillStyle = '#1B2430'; g.beginPath(); g.roundRect(372, 1080, 336, 226, 18); g.fill();
  for (let k = 0; k < 8; k++) { g.fillStyle = 'rgba(40,50,60,0.85)'; g.fillRect(380 + k * 41, 1084, 36, 210 + Math.sin(f * 0.3 + k) * 6); } g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.roundRect(372, 1080, 336, 226, 18); g.stroke();
  // trays ride the belt and stop in front of the scanner while a light curtain sweeps them (the monitor shows the X-ray)
  for (const [who, fin, scan] of [['chips', E.chipsIn, chipScan], ['bread', E.breadIn, breadScan]]) { const t = f - fin; if (t < 0) continue; const park = who === 'chips' ? 830 : 540, x = t < 30 ? lerp(-260, 540, eo(t / 30)) : t < 84 ? 540 : lerp(540, park, eio(Math.min(1, (t - 84) / 26)));
    const hop = f > E.k490 ? Math.abs(Math.sin((f - E.k490) * 0.25 + (who === 'chips' ? 1.2 : 0))) * 16 : 0; g.save(); g.translate(0, -hop); tray(g, x, 1256, 300, f); if (who === 'chips') pileChips(g, x, 1258, f, false, true); else pileBread(g, x, 1258, f, false, true); g.restore();
    if (scan > 0 && scan < 1) { const yy = lerp(1020, 1300, scan); g.fillStyle = 'rgba(127,231,255,0.45)'; g.fillRect(x - 190, yy - 5, 380, 10); softGlow(g, x, yy, 200, '127,231,255', 0.35); }
    label(g, '100 g', x + (who === 'chips' ? 250 : -250), 1200, 62, WHITE, (who === 'chips' ? seg(f, fin + 4, fin + 10) : seg(t, 24, 30)) * (1 - seg(t, 80, 86)), 0, 260); }
  const lamp = (scanY > 0) ? 1 : 0; g.fillStyle = lamp ? '#5CFF7A' : '#2E6B3A'; g.beginPath(); g.arc(540, 1056, 12, 0, 7); g.fill(); if (lamp) softGlow(g, 540, 1056, 50, '90,255,120', 0.8);
  const numA = 1 - seg(f, E.tie - 6, E.tie);
  kinetic(g, '530 mg', 380, 640, 120, YELLOW, seg(f, E.k530, E.k530 + 8) * (1 - seg(f, E.breadIn + 10, E.breadIn + 20)), f, E.k530, -0.03, 440);
  kinetic(g, '490 mg', 380, 640, 120, WHITE, seg(f, E.k490, E.k490 + 8) * numA, f, E.k490, -0.03, 440);
  kinetic(g, 'ALMOST A TIE', 540, 640, 118, YELLOW, seg(f, E.tie, E.tie + 8) * (1 - seg(f, E.dive - 8, E.dive - 2)), f, E.tie, -0.02, 720);
}

// ---------------- C: hidden inside: a big bread slice under a sweeping scan line, normal crumb | X-ray salt crystals
function sceneHidden(g, f, jit, cam) {
  bgScene(g, '#1E4E8C', XBG, f, 73, 540, 1000, cam);
  g.strokeStyle = 'rgba(127,231,255,0.08)'; g.lineWidth = 2; for (let x = -300; x < W + 300; x += 60) { g.beginPath(); g.moveTo(x, -300); g.lineTo(x, H + 300); g.stroke(); } for (let y = -300; y < H + 300; y += 60) { g.beginPath(); g.moveTo(-300, y); g.lineTo(W + 300, y); g.stroke(); }
  const sc = Math.sin((f - E.dive) * 0.07) * 0.95; breadM(g, 540, 1100, 330, Math.sin(f * 0.04) * 0.03, f, { scan: sc, look: [sc > 0 ? -0.6 : 0.6, 0], mood: 0.8, arms: [0.2, 0.2], seed: 21 });
  if (f > E.hide) { g.save(); g.translate(540 + 300, 1100 - 250); g.globalAlpha = seg(f, E.hide, E.hide + 8); g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 70, 50, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-30, 40); g.lineTo(-60, 80); g.lineTo(-5, 48); g.fill(); g.stroke(); g.fillStyle = OUTLINE; g.fillRect(-4, -30, 8, 44); g.beginPath(); g.arc(0, 26, 6, 0, 7); g.fill(); g.restore(); }
  kinetic(g, 'HIDDEN INSIDE', 540, 640, 130, YELLOW, seg(f, E.hide + 16, E.hide + 24) * (1 - seg(f, E.whipCD - 8, E.whipCD - 2)), f, E.hide + 16, -0.02, 720);
}

// ---------------- D: the balance: one 29 g slice vs one small 28 g bag of chips, nearly level (142 vs 148 mg)
function sceneBalance(g, f, jit, cam) {
  bgScene(g, '#B8F0D0', '#2E9C6A', f, 74, 540, 1000, cam);
  g.fillStyle = '#E9F7EF'; g.fillRect(-300, 1420, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.moveTo(-300, 1420); g.lineTo(W + 300, 1420); g.stroke();
  const sl = bounce(seg(f, E.slice, E.slice + 14)), bg2 = bounce(seg(f, E.bag, E.bag + 14));
  const tilt = (sl >= 1 ? 0.12 : 0) - (bg2 >= 1 ? 0.105 : 0) + (sl > 0 && sl < 1 ? 0 : 0); const wob = Math.sin((f - E.bag) * 0.35) * Math.exp(-Math.max(0, f - E.bag) / 14) * 0.08 * (f > E.bag ? 1 : 0);
  const ang = clamp(tilt + wob, -0.2, 0.2), cx = 540, cy = 900, L = 255;
  softShadow(g, cx, 1425, 200, 22, 0.3); g.fillStyle = '#C9D3DC'; g.fillRect(cx - 18, cy, 36, 520); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(cx - 18, cy, 36, 520); g.fillStyle = '#B7C2CC'; g.beginPath(); g.ellipse(cx, 1420, 150, 26, 0, 0, 7); g.fill(); g.stroke();
  const ends = [-1, 1].map((sd) => [cx + Math.cos(ang) * L * sd, cy + Math.sin(ang) * L * sd]);
  g.strokeStyle = OUTLINE; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(...ends[0]); g.lineTo(...ends[1]); g.stroke(); g.strokeStyle = '#E3E9EE'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#FFD84D'; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  ends.forEach(([ex, ey], i) => { const py = ey + 250; g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex - 110, py); g.moveTo(ex, ey); g.lineTo(ex + 110, py); g.stroke(); g.fillStyle = '#F3F6FA'; g.beginPath(); g.ellipse(ex, py, 138, 30, 0, 0, Math.PI); g.lineTo(ex - 138, py); g.fill(); g.stroke(); g.beginPath(); g.ellipse(ex, py, 138, 22, 0, 0, 7); g.fillStyle = '#FFFFFF'; g.fill(); g.stroke();
    if (i === 0 && sl > 0) breadM(g, ex, lerp(py - 700, py - 128, sl), 118, 0, f, { look: [0.6, -0.3], mood: 0.9, arms: [0.3, 0.6], seed: 21, blink: Math.max(0, 1 - Math.abs(f - 620) / 3) });
    if (i === 1 && bg2 > 0) chipBag(g, ex, lerp(py - 700, py - 120, bg2), 118, 0.04 * Math.sin(f * 0.1), f);
    const la2 = seg(f, (i ? E.bag : E.slice) + 10, (i ? E.bag : E.slice) + 16); label(g, i === 0 ? '29 g' : '28 g', ex, py + 90, 56, WHITE, la2, 0, 260); label(g, i === 0 ? '142 mg' : '148 mg', ex, py + 166, 60, YELLOW, la2 * seg(f, E.k1slice - 14, E.k1slice - 6), 0, 300); });
  const la = seg(f, E.k1slice, E.k1slice + 8) * (1 - seg(f, E.whipDE - 8, E.whipDE - 2));
  label(g, '1 SLICE ≈', 540, 600, 112, WHITE, la, -0.02, 720); kinetic(g, '1 SMALL BAG', 540, 712, 118, YELLOW, la, f, E.k1slice, -0.02, 720);
}

// ---------------- E: the day jar: toast, sandwich, roll; each pours its hidden salt into one jar: it adds up
function sceneDay(g, f, jit, cam) {
  const dayT = seg(f, E.day, E.day + 70), sky = g.createLinearGradient(0, 0, 0, 1400); sky.addColorStop(0, mix('#FFD9A0', '#2C3E7A', dayT * 0.8)); sky.addColorStop(1, mix('#FFF3D6', '#7C8BC2', dayT * 0.7)); g.fillStyle = sky; g.fillRect(-300, -300, W + 600, 1800);
  g.fillStyle = '#C98A4B'; g.fillRect(-300, 1440, W + 600, 700); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.moveTo(-300, 1440); g.lineTo(W + 300, 1440); g.stroke();
  const meals = [{ x: 220, t: E.day, icon: 'sun1' }, { x: 540, t: E.day + 18, icon: 'sun2' }, { x: 860, t: E.day + 36, icon: 'moon' }];
  let poured = 0;
  meals.forEach((M, i) => { const a = back(seg(f, M.t, M.t + 12)); if (a <= 0) return; g.save(); g.translate(M.x, 880); g.scale(a, a);
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 70, 130, 28, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
    if (i === 0) breadM(g, 0, 0, 70, -0.1, f, { face: false, seed: 81 }); else if (i === 1) { breadM(g, -14, 4, 64, -0.08, f, { face: false, seed: 82 }); g.fillStyle = '#7ED957'; g.fillRect(-60, -6, 120, 12); breadM(g, 10, -10, 64, 0.06, f, { face: false, seed: 83 }); } else { g.fillStyle = '#E8A94E'; g.beginPath(); g.ellipse(0, 20, 80, 52, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(120,60,10,0.5)'; g.lineWidth = 4; for (const k of [-1, 0, 1]) { g.beginPath(); g.arc(k * 26, 10, 30, -2.4, -0.7); g.stroke(); } }
    g.restore();
    const ix = M.x, iy = 700; g.save(); g.globalAlpha = clamp(a); if (M.icon === 'moon') { g.fillStyle = '#FFF3B0'; g.beginPath(); g.arc(ix, iy, 40, 0, 7); g.fill(); g.fillStyle = mix('#FFD9A0', '#2C3E7A', dayT * 0.8); g.beginPath(); g.arc(ix + 18, iy - 12, 36, 0, 7); g.fill(); } else { softGlow(g, ix, iy, 80, '255,220,120', 0.6); g.fillStyle = '#FFD84D'; g.beginPath(); g.arc(ix, iy + (M.icon === 'sun1' ? 18 : 0), 40, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); } g.restore();
    for (let k = 0; k < 10; k++) { const t = seg(f, M.t + 14 + k * 2, M.t + 34 + k * 2); if (t <= 0 || t >= 1) continue; const q = rng(1900 + i * 20 + k); const [x, y] = flight({ x: M.x + (q() - 0.5) * 80, y: 900 }, { x: 540 + (q() - 0.5) * 140, y: 1180 }, eio(t), 120); saltCube(g, x, y, 22, t * 6 + k, 0.4); }
    poured += seg(f, M.t + 20, M.t + 50); });
  // the jar fills one third per meal
  const jx = 540, jtop = 1050, jbot = 1420, jw = 300; softShadow(g, jx, jbot + 8, 180, 18, 0.3);
  const lvl = jbot - (jbot - jtop - 40) * (poured / 3) * 0.95;
  g.save(); g.beginPath(); g.roundRect(jx - jw / 2, jtop, jw, jbot - jtop, 40); g.clip(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(jx - jw / 2, jtop, jw, jbot - jtop);
  if (poured > 0) { g.fillStyle = '#F4FAFF'; g.beginPath(); g.moveTo(jx - jw, jbot + 10); for (let x = jx - jw / 2; x <= jx + jw / 2; x += 12) g.lineTo(x, lvl + Math.sin(x * 0.2) * 5); g.lineTo(jx + jw, jbot + 10); g.closePath(); g.fill(); const q = rng(77); for (let i = 0; i < 60; i++) { const x = jx - jw / 2 + 10 + q() * (jw - 20), y = lvl + 8 + q() * (jbot - lvl); if (y < jbot) saltCube(g, x, y, 12 + q() * 6, q() * 3, 0); } }
  g.restore(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.roundRect(jx - jw / 2, jtop, jw, jbot - jtop, 40); g.stroke(); g.fillStyle = '#9AA6B5'; g.beginPath(); g.roundRect(jx - jw / 2 + 20, jtop - 34, jw - 40, 40, 10); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(jx - jw / 2 + 24, jtop + 30, 18, jbot - jtop - 70);
  if (f > E.adds) softGlow(g, jx, lvl, 220, '255,255,255', 0.4 * (0.6 + 0.4 * Math.sin(f * 0.3)));
  kinetic(g, 'IT ADDS UP', 540, 620, 140, YELLOW, seg(f, E.adds, E.adds + 8) * (1 - seg(f, E.cta - 6, E.cta)), f, E.adds, -0.02, 720);
}

// ---------------- cameras (per scene)
const SPANS = () => [[0, E.whipAB + 12], [E.whipAB, E.dive + 18], [E.dive, E.whipCD + 12], [E.whipCD, E.whipDE + 12], [E.whipDE, N]];
function camFor(i, f) {
  const [a, b] = SPANS()[i]; let z = 1 + 0.045 * eio(seg(f, a, b)), cx = 540, cy = 1010;
  if (i === 0) { const k = eio(seg(f, E.see - 4, E.see + 20)); z += 0.08 * k; cx -= 90 * k; cy += 40 * k; }
  const kicks = [E.k530, E.k490, E.tie, E.k1slice, E.adds].reduce((s, e) => s + 0.02 * Math.exp(-(((f - e) / 4) ** 2)), 0);
  const [sx, sy] = [shake(f, 60, 10), shake(f, E.slice + 10, 8), shake(f, E.bag + 10, 8)].reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]);
  return { z: z * (1 + kicks), x: cx - sx, y: cy - sy };
}

// ---------------- paper grain (print texture)
const grain = createCanvas(W, H);
{ const g = grain.getContext('2d'); const img = g.createImageData(W, H); const r = rng(3); for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 120; img.data[i + 1] = 105; img.data[i + 2] = 80; img.data[i + 3] = Math.floor(v * v * 18); } g.putImageData(img, 0, 0); g.strokeStyle = 'rgba(120,100,70,0.05)'; g.lineWidth = 1; for (let y = 0; y < H; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 2); g.stroke(); } }
// ---------------- CTA: a warm wipe; the chip and the bread high-five; seal + white wordmark
function drawCTA(g, f, jit) {
  const c = eio(seg(f, E.cta, E.cta + 18)); if (c <= 0) return;
  const R = lerp(0, 1700, c); g.save(); g.beginPath(); g.arc(540, 960, R, 0, 7); g.clip();
  const gr = g.createRadialGradient(540, 900, 60, 540, 980, 1300); gr.addColorStop(0, '#FFE680'); gr.addColorStop(0.55, '#FFB547'); gr.addColorStop(1, '#E2553A'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.translate(540, 900); g.rotate(f * 0.008); g.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, a, a + 0.22); g.closePath(); g.fill(); } g.restore();
  if (c < 1 && R > 120) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.beginPath(); g.arc(540, 960, R, 0, 7); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 8; g.stroke(); }
  const r = seg(f, E.cta + 12, E.cta + 26); if (r <= 0) return;
  for (let i = 0; i < 14; i++) { const q = rng(1500 + i); const t = ((f - E.cta) * (0.005 + q() * 0.006) + q()) % 1; sparkle(g, 80 + q() * 920, lerp(1650, 560, t), 10 + q() * 10, 0.6 + 0.4 * Math.sin(f * 0.2 + i)); }
  const pop = back(seg(f, E.cta + 8, E.cta + 26)), hi5 = seg(f, E.cta + 30, E.cta + 40) * (1 - seg(f, E.cta + 52, E.cta + 62)), my = lerp(1700, 1010, pop);
  chipM(g, lerp(330, 380, hi5), my + Math.sin(f * 0.13) * 8, 135, -0.1, f, { arms: [0.2, 0.6 + 0.4 * hi5], look: [0.6, -0.2], mood: 1, glint: 0.4, seed: 11 });
  breadM(g, lerp(750, 700, hi5), my + Math.sin(f * 0.13 + 1) * 8, 130, 0.1, f, { arms: [0.6 + 0.4 * hi5, 0.2], look: [-0.6, -0.2], mood: 1, seed: 21 });
  if (hi5 > 0.9) burstFX(g, 540, my - 120, seg(f, E.cta + 38, E.cta + 52), 20, 140, 12);
  g.font = '900 84px NDisplay'; const ww = g.measureText('CalMeter').width; const R0 = 60, gap = 26, x0 = 540 - (2 * R0 + gap + ww) / 2, cx = x0 + R0, cy = 1340;
  const sc = 0.5 + 0.5 * back(r); g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.save(); g.globalAlpha = r; g.fillStyle = '#FBF6E8'; g.beginPath(); g.arc(cx, cy, R0, 0, 7); g.fill(); g.beginPath(); g.arc(cx, cy, R0 - 6, 0, 7); g.clip(); g.drawImage(icon, cx - R0 + 4, cy - R0 + 4, 2 * R0 - 8, 2 * R0 - 8); g.restore();
  g.strokeStyle = WHITE; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * r); g.stroke(); g.restore();
  const wr = seg(f, E.cta + 16, E.cta + 36), s = 'CalMeter';
  if (wr > 0) { const sub = s.slice(0, Math.ceil(s.length * wr)); g.save(); g.font = '900 84px NDisplay'; g.textAlign = 'left'; g.lineJoin = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = 13; g.strokeText(sub, cx + R0 + gap, cy + 30); g.restore(); text(g, sub, cx + R0 + gap, cy + 30, '900 84px NDisplay', WHITE, 'left', 0, 'cta'); }
  const sh = seg(f, E.ctaWord, E.ctaWord + 36); if (sh > 0 && sh < 1) { const bx = lerp(cx - R0 - 60, cx + R0 + gap + ww + 60, eio(sh)); g.save(); g.beginPath(); g.moveTo(bx - 30, cy - 90); g.lineTo(bx + 30, cy - 90); g.lineTo(bx - 10, cy + 90); g.lineTo(bx - 70, cy + 90); g.closePath(); g.clip(); text(g, s, cx + R0 + gap, cy + 30, '900 84px NDisplay', YELLOW, 'left', 0, 'cta'); g.restore(); }
  const tk = seg(f, E.cta + 30, E.cta + 80); g.strokeStyle = WHITE; g.lineWidth = 1.6; for (let i = 0; i < 48 * tk; i++) { const a = -Math.PI / 2 + (i / 48) * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(a) * (R0 + 10), cy + Math.sin(a) * (R0 + 10)); g.lineTo(cx + Math.cos(a) * (R0 + 18), cy + Math.sin(a) * (R0 + 18)); g.stroke(); }
}
// ---------------- compositor: whip, dive into the monitor, whip, vertical whip; then grain, CTA, captions
const SCENES = [sceneShow, sceneScan, sceneHidden, sceneBalance, sceneDay];
const TRANS = [{ at: E.whipAB, d: 12, type: 'whip' }, { at: E.dive, d: 18, type: 'dive', cx: 380, cy: 760 }, { at: E.whipCD, d: 12, type: 'whip' }, { at: E.whipDE, d: 12, type: 'whipV' }];
const canvas = createCanvas(W, H); const g = canvas.getContext('2d');
const offA = createCanvas(W, H), offB = createCanvas(W, H), gA = offA.getContext('2d'), gB = offB.getContext('2d');
function paintScene(ctx, i, f, jit) { ctx.setTransform(1, 0, 0, 1, 0, 0); const c = camFor(i, f); ctx.translate(540, 1010); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); SCENES[i](ctx, f, jit, c); ctx.setTransform(1, 0, 0, 1, 0, 0); if (i === 0) showWords(ctx, f, 1 - seg(f, 88, 98)); }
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
    else { /* dive into the X-ray monitor: the scanner zooms past, the close-up grows in */
      const e = eio(p); g.save(); g.translate(t.cx, t.cy); const z = 1 + 7 * e * e; g.scale(z, z); g.translate(-t.cx, -t.cy); g.globalAlpha = 1 - seg(p, 0.3, 0.62); g.drawImage(offA, 0, 0); g.restore();
      g.save(); g.globalAlpha = seg(p, 0.3, 0.62); const s = lerp(0.75, 1, eo(seg(p, 0.3, 1))); g.translate(540, 1010); g.scale(s, s); g.translate(-540, -1010); g.drawImage(offB, 0, 0); g.restore();
      g.globalAlpha = 1; softGlow(g, 540, 1000, 900, '127,231,255', 0.6 * Math.sin(Math.PI * p)); }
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
  showComposition(g, 0, true);
  g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.4; g.drawImage(grain, 0, 0); g.restore();
  label(g, 'WHICH IS', 540, 560, 196, WHITE, 1, -0.04, 790); label(g, 'SALTIER?', 540, 750, 196, YELLOW, 1, -0.04, 790);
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



