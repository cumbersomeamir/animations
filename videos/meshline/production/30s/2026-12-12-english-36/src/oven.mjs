// Meshline production 30s, batch 2026-12-12-english-36: "Why a running microwave can break up a nearby voice".
// Same Transit-Map world as english-06..35 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: the requested subject (direct and reflected
// signals cancelling as you cross a room) repeats english-14 (multipath dead spots) and was already swapped once (english-27).
// New, same-genre subject with one motion experiment: a running microwave oven leaks a little of its 2.45 GHz energy into the
// band Bluetooth and Wi-Fi use; walk away and that leak falls fast. FCC OET Bulletin 56: household microwave ovens "operate
// at a frequency of 2450 MHz (2.45 GHz)". NIST SP 800-121 Rev. 2: Bluetooth "operates in the unlicensed 2.4000 gigahertz
// (GHz) to 2.4835 GHz" ISM band, shared with IEEE 802.11b/g/n. FDA: microwaves "are reflected by metal"; the standard limits
// leakage to 5 mW/cm² at about 2 inches, and "a measurement made 20 inches from an oven would be approximately 1/100th";
// interlocks stop microwave production when the door opens. 21 CFR 1030.10: 1 mW/cm² before purchase, 5 mW/cm² thereafter,
// at 5 cm. Apple Support: avoid using wireless devices near "microwave ovens"; bring Bluetooth devices closer together.
// Kitchen, distances, levels and the friend's signal are illustrative. No claim that Meshline uses any radio band or range.
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { W, H, C, clamp, lerp, inv, TAU, ease, env, hash, hexA, roundRect, K } from '../../../../education/pilot-01/src/core.mjs';

export const DURATION = 30;
const G = 60, SHEET = { w: 18, h: 40 };
const CAPS = JSON.parse(fs.readFileSync(new URL('../captions.json', import.meta.url)));
CAPS[0].a = Math.max(CAPS[0].a, 0.55);                                       // the frame-zero title words hand over to the first caption
const SCREEN_CY = 1000, CAP_CX = 500;                                      // captions centred in x 100..900 (2026-11-11 brief)
const GREY = '#B5BDB8';
const FZ = process.env.FZ || 'B';                                            // frame-zero candidate (chosen at 160 px; the other is kept reproducible)
const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= L) { const k = d / L; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; } d -= L; } return pts[pts.length - 1]; };
// ------------------------------------------------------------------ cached sheet (same stock/tooth/grid/light as batch-02)
let SHEET_IMG = null;
function sheetImage() {
  if (SHEET_IMG) return SHEET_IMG;
  const s = 2, cv = createCanvas(SHEET.w * G * s, SHEET.h * G * s), c = cv.getContext('2d'); c.scale(s, s);
  const w = SHEET.w * G, h = SHEET.h * G;
  c.fillStyle = C.bg; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { c.fillStyle = hexA(C.ink, 0.01 + 0.025 * hash(i * 3.7)); c.fillRect(hash(i * 1.3) * w, hash(i * 2.9) * h, 1.5, 1.5); }
  c.strokeStyle = hexA(C.ink, 0.03); c.lineWidth = 0.8;
  for (let i = 0; i < 900; i++) { const x = hash(i * 5.1) * w, y = hash(i * 7.3) * h, a = hash(i) * TAU, l = 1.5 + hash(i * 2.2) * 5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
  c.strokeStyle = hexA(C.blueSoft, 0.05); c.lineWidth = 1;
  for (let x = 1; x < SHEET.w; x++) { c.beginPath(); c.moveTo(x * G, 0); c.lineTo(x * G, h); c.stroke(); }
  for (let y = 1; y < SHEET.h; y++) { c.beginPath(); c.moveTo(0, y * G); c.lineTo(w, y * G); c.stroke(); }
  const lg = c.createLinearGradient(0, 0, w, h); lg.addColorStop(0, 'rgba(247,247,242,0.05)'); lg.addColorStop(1, 'rgba(0,0,0,0.12)'); c.fillStyle = lg; c.fillRect(0, 0, w, h);
  SHEET_IMG = cv; return cv;
}

// ------------------------------------------------------------------ ink helpers (identical grammar to batch-02 / english-06..11)
function strokePath(ctx, pts, d, width, col, shadow = true, dash = null) {
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0] * G, pts[0][1] * G); let rem = d; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (rem >= L) { ctx.lineTo(pts[i][0] * G, pts[i][1] * G); rem -= L; } else { const p = at(pts, d); ctx.lineTo(p[0] * G, p[1] * G); break; } } };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  if (shadow) { path(); ctx.save(); ctx.translate(3, 5); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = width; ctx.stroke(); ctx.restore(); }
  path(); ctx.strokeStyle = col; ctx.lineWidth = width; ctx.stroke(); ctx.setLineDash([]);
}
function penTip(ctx, p, col = C.blueSoft) {
  const g = ctx.createRadialGradient(p[0] * G, p[1] * G, 0, p[0] * G, p[1] * G, 0.8 * G); g.addColorStop(0, hexA(col, 0.45)); g.addColorStop(1, hexA(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, 0.8 * G, 0, TAU); ctx.fill();
  ctx.fillStyle = C.ink; ctx.strokeStyle = C.blue; ctx.lineWidth = 0.05 * G; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, 0.11 * G, 0, TAU); ctx.fill(); ctx.stroke();
}
function label(ctx, txt, x, y, size, col = C.ink, align = 'left', font = 'EBold', alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.font = `${size * G}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.lineWidth = 0.1 * G; ctx.strokeStyle = hexA(C.bg, 0.92); ctx.strokeText(txt, x * G, y * G); ctx.fillStyle = col; ctx.fillText(txt, x * G, y * G); ctx.restore();
}
function ring(ctx, p, age, col = C.blueSoft, maxR = 0.6) { if (age < 0 || age > 0.6) return; ctx.strokeStyle = hexA(col, 1 - age / 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, (0.2 + maxR * age / 0.6) * G, 0, TAU); ctx.stroke(); }
function cross(ctx, p, s, a = 1) {
  if (a <= 0) return; const x = p[0] * G, y = p[1] * G, r = s * G;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineWidth = 0.1 * G; ctx.lineCap = 'round'; ctx.strokeStyle = C.coral;
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke(); ctx.restore();
}
function check(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = s * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * 0.45, y); ctx.lineTo(x - s * 0.1, y + s * 0.35); ctx.lineTo(x + s * 0.5, y - s * 0.35); ctx.stroke(); ctx.restore();
}
function fizz(ctx, p, t, t0) {
  const k = t - t0; if (k < 0 || k > 0.6) return;
  ctx.strokeStyle = hexA(C.coral, 1 - k / 0.6); ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + hash(i + t0) * 0.6, d0 = (0.2 + k * 0.9) * G, d1 = d0 + 0.18 * G; ctx.beginPath(); ctx.moveTo(p[0] * G + Math.cos(a) * d0, p[1] * G + Math.sin(a) * d0); ctx.lineTo(p[0] * G + Math.cos(a) * d1, p[1] * G + Math.sin(a) * d1); ctx.stroke(); }
}
function envelope(ctx, x, y, s, a = 1, flap = C.blue) {                    // message token
  if (a <= 0) return; const w = s, h = s * 0.68;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x - w / 2 + 3, y - h / 2 + 5, w, h, s * 0.08); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x - w / 2, y - h / 2, w, h, s * 0.08); ctx.fill();
  ctx.strokeStyle = flap; ctx.lineWidth = Math.max(2, s * 0.08); ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 + s * 0.08, y - h / 2 + s * 0.08); ctx.lineTo(x, y + h * 0.08); ctx.lineTo(x + w / 2 - s * 0.08, y - h / 2 + s * 0.08); ctx.stroke();
  ctx.restore();
}
// ------------------------------------------------------------------ map: a kitchen counter with a running oven; you walk away along a line
const OV = [3.7, 16.6], OW = 2.9, OH = 1.9;                                    // oven centre and body size (front view)
const EDGE = OV[0] + OW / 2, UNIT = 0.87;                                       // distance is counted from the oven's side in "1x" units
const xAt = d => EDGE + d * UNIT;                                              // 1x -> 6.02, 10x -> 13.85
const PY = 16.5, TY = 18.0;                                                    // your phone's centre row, the walk line
const FR = [(xAt(1) + xAt(10)) / 2, 23.4];                                     // your friend: the same distance from both ends of the walk
const SIG = 0.04;                                                              // friend's level at your phone (illustrative, fixed)
const BY = 9.6, BX0 = 2.6, BX1 = 13.8;                                         // the 2.4 GHz band drawn as a line (2.400 .. 2.4835 GHz)
const fx = f => BX0 + (f - 2.4) / 0.0835 * (BX1 - BX0);
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], on: 0.87, voice: 1.71, breaks: 1.97, walk: 2.93, clear: 3.91,
  oven: 5.10, micro: 5.82, ghz: 6.84, ghzEnd: 7.98,
  bt: 9.38, wifi: 9.82, same: 10.76,
  metal: 12.25, walls: 12.47, keep: 12.73, but: 13.69, tiny: 13.87, leak: 14.13,
  up: 15.81, drown: 16.89, ten: 18.33, farther: 18.65, hundredth: 19.73,
  so: 20.99, breaks2: 21.47, step: 22.25, wait: 23.75, stops: 24.33,
  cta: 25.61,
};
const OFF = T.stops;                                                           // the timer runs out on "stops"
const MOVES = [[T.walk, 3.85, 1, 10], [T.up, 16.35, 10, 1], [T.ten, 19.25, 1, 10], [T.so, 21.45, 10, 1], [T.step, 22.95, 1, 7], [24.4, 25.0, 7, 1]];
function dist(t) {
  let d = 1;
  for (const [a, b, A, B] of MOVES) { if (t >= b) d = B; else if (t > a) return lerp(A, B, ease.inOut(inv(a, b, t))); }
  return d;
}
const moving = t => MOVES.some(([a, b]) => t > a && t < b);
const onK = t => 1 - env(t, OFF - 0.05, OFF + 0.2);                              // the oven runs until its timer ends
const leakAt = (t, d) => onK(t) / (d * d);                                     // illustrative inverse-square falloff (FDA: 10x farther ≈ 1/100)
const choppy = t => leakAt(t, dist(t)) > SIG;
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);
const mod = (a, n) => ((a % n) + n) % n;
const talk = t => 1 - env(t, 25.2, 25.6);                                       // the friend keeps talking until the CTA
const gate = t => t > 0.4 && hash(Math.floor(t * 8.5) * 1.7) > 0.42;                       // a breaking-up voice: drop-outs at random moments

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 5.1, y: 16.2, z: 2.1 } : { x: 4.9, y: 16.0, z: 2.4 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 9.4, y: 19.9, z: 1.15 }], [4.9, { x: 9.4, y: 19.95, z: 1.17 }],       // hook: oven on, voice breaks up, walk away
    [5.6, { x: 9, y: 16.75, z: 1.0 }], [11.8, { x: 9, y: 16.8, z: 1.02 }],                          // the band: oven at 2.45, Bluetooth and Wi-Fi on it
    [12.6, { x: 5.1, y: 16.4, z: 1.8 }], [15.2, { x: 5.15, y: 16.45, z: 1.84 }],                    // metal walls, a tiny leak
    [16.0, { x: 9.4, y: 19.9, z: 1.15 }], [20.6, { x: 9.4, y: 19.95, z: 1.17 }],                          // up close vs ten times farther
    [21.2, { x: 9.4, y: 19.9, z: 1.15 }], [25.2, { x: 9.4, y: 19.95, z: 1.17 }],                          // step away, or wait till it stops
    [26.2, { x: 9.4, y: 20.0, z: 1.12 }], [30, { x: 9.4, y: 20.05, z: 1.15 }],                            // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function streets(ctx, a) {                                                     // faint transit lines (map texture)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lines = [[[-1, 6.4], [6.2, 6.4], [8.6, 4.0], [19, 4.0]], [[16.6, 3], [16.6, 12.6], [19, 14]], [[-1, 27.2], [5.4, 27.2], [7.0, 28.8], [19, 28.8]], [[0.9, 20.4], [0.9, 31]]];
  for (const L of lines) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.strokeStyle = hexA(C.ink, 0.07); ctx.lineWidth = 0.16 * G; ctx.stroke(); }
  for (let i = 0; i < 24; i++) { const x = 0.6 + hash(i * 2.9) * 16.8, y = 3 + hash(i * 4.7) * 30, w = 0.5 + hash(i * 6.1) * 0.9; if (y > 8 && y < 25) continue; ctx.fillStyle = hexA(C.ink, 0.035); roundRect(ctx, x * G, y * G, w * G, w * 0.7 * G, 4); ctx.fill(); }
  ctx.restore();
}
function counter(ctx, a) {                                                     // the kitchen counter the oven stands on (map block)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, 0.9 * G, (OV[1] + OH / 2 + 0.05) * G, 4.9 * G, 0.34 * G, 6); ctx.fillStyle = hexA(C.ink, 0.1); ctx.fill();
  ctx.restore();
  label(ctx, 'kitchen', OV[0], OV[1] + OH / 2 + 0.78, 0.36, hexA(GREY, 0.8), 'center', 'ESemi', a);
}
function phone(ctx, P, k, a, lit = 0) {                                        // a generic phone (no brand), centred at P
  if (a <= 0.01) return; const [x, y] = P, w = 0.56 * k, h = 1.0 * k;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (x - w / 2) * G + 4, (y - h / 2) * G + 6, w * G, h * G, 0.12 * k * G); ctx.fill();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (x - w / 2) * G, (y - h / 2) * G, w * G, h * G, 0.12 * k * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.85); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = hexA(C.blue, 0.25 + 0.55 * lit); roundRect(ctx, (x - w / 2 + 0.07 * k) * G, (y - h / 2 + 0.12 * k) * G, (w - 0.14 * k) * G, (h - 0.26 * k) * G, 0.05 * k * G); ctx.fill();
  ctx.fillStyle = hexA(C.ink, 0.6); ctx.beginPath(); ctx.arc(x * G, (y + h / 2 - 0.07 * k) * G, 0.03 * k * G, 0, TAU); ctx.fill();
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function speaker(ctx, S, st, t, a) {                                           // speaker glyph facing right + what comes out ('voice' | 'choppy' | 'idle')
  if (a <= 0.01) return; const [x, y] = S;
  ctx.save(); ctx.globalAlpha *= a;
  const shape = (dx, dy) => { ctx.beginPath(); ctx.moveTo((x - 0.42) * G + dx, (y - 0.5) * G + dy); ctx.lineTo((x - 0.42) * G + dx, (y + 0.5) * G + dy); ctx.lineTo((x - 0.12) * G + dx, (y + 0.24) * G + dy); ctx.lineTo((x + 0.12) * G + dx, (y + 0.24) * G + dy); ctx.lineTo((x + 0.12) * G + dx, (y - 0.24) * G + dy); ctx.lineTo((x - 0.12) * G + dx, (y - 0.24) * G + dy); ctx.closePath(); };
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; shape(3, 5); ctx.fill(); ctx.fillStyle = C.ink; shape(0, 0); ctx.fill();
  ctx.lineCap = 'round';
  const arcs = () => { for (let i = 0; i < 3; i++) { const ph = mod(t * 1.8 + i / 3, 1); ctx.strokeStyle = hexA(C.blue, 1 - ph); ctx.lineWidth = 0.11 * G; ctx.beginPath(); ctx.arc((x + 0.2) * G, y * G, (0.35 + 0.9 * ph) * G, -0.28 * Math.PI, 0.28 * Math.PI); ctx.stroke(); } };
  if (st === 'voice') arcs();
  if (st === 'choppy') {
    if (gate(t)) arcs();
    else { ctx.strokeStyle = C.coral; ctx.lineWidth = 0.07 * G; for (let i = 0; i < 4; i++) { const yy = y + (i - 1.5) * 0.28, x0 = x + 0.45 + hash(Math.floor(t * 8.5) + i) * 0.25; ctx.beginPath(); ctx.moveTo(x0 * G, yy * G); ctx.lineTo((x0 + 0.16) * G, (yy - 0.1) * G); ctx.lineTo((x0 + 0.32) * G, (yy + 0.08) * G); ctx.lineTo((x0 + 0.48) * G, (yy - 0.06) * G); ctx.stroke(); } }
  }
  ctx.restore();
}
function oven(ctx, t, a, glowWalls) {                                          // a generic microwave oven, front view (no brand)
  if (a <= 0.01) return; const on = onK(t), x0 = OV[0] - OW / 2, y0 = OV[1] - OH / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x0 * G + 5, y0 * G + 8, OW * G, OH * G, 0.16 * G); ctx.fill();
  ctx.fillStyle = '#151C19'; roundRect(ctx, x0 * G, y0 * G, OW * G, OH * G, 0.16 * G); ctx.fill();
  ctx.strokeStyle = hexA(glowWalls > 0.01 ? C.blueSoft : C.ink, 0.8 + 0.2 * glowWalls); ctx.lineWidth = 4 + 5 * glowWalls; ctx.stroke();
  const wx = x0 + 0.14, wy = y0 + 0.16, ww = 1.95, wh = OH - 0.32;              // door window
  const lg = ctx.createRadialGradient((wx + ww / 2) * G, (wy + wh / 2) * G, 0, (wx + ww / 2) * G, (wy + wh / 2) * G, ww * 0.7 * G);
  lg.addColorStop(0, hexA('#FFC27A', 0.08 + 0.32 * on)); lg.addColorStop(1, hexA('#FFC27A', 0.03 + 0.08 * on));
  ctx.fillStyle = '#0A0F0D'; roundRect(ctx, wx * G, wy * G, ww * G, wh * G, 0.1 * G); ctx.fill(); ctx.fillStyle = lg; ctx.fill();
  ctx.strokeStyle = hexA(glowWalls > 0.01 ? C.blueSoft : C.ink, 0.45 + 0.4 * glowWalls); ctx.lineWidth = 2 + 3 * glowWalls; ctx.stroke();
  const ang = t * 1.6 * on;                                                    // turntable + bowl turning while it runs
  ctx.save(); ctx.translate((wx + ww / 2) * G, (wy + wh - 0.38) * G);
  ctx.strokeStyle = hexA(C.ink, 0.3); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 0.72 * G, 0.16 * G, 0, 0, TAU); ctx.stroke();
  const bx = Math.sin(ang) * 0.12 * G; ctx.fillStyle = hexA(C.ink, 0.75); ctx.beginPath(); ctx.moveTo(bx - 0.36 * G, -0.22 * G); ctx.lineTo(bx + 0.36 * G, -0.22 * G); ctx.quadraticCurveTo(bx + 0.32 * G, 0.06 * G, bx, 0.07 * G); ctx.quadraticCurveTo(bx - 0.32 * G, 0.06 * G, bx - 0.36 * G, -0.22 * G); ctx.fill();
  ctx.restore();
  const px = x0 + 2.25;                                                        // control panel: timer + keypad
  ctx.fillStyle = '#0A0F0D'; roundRect(ctx, px * G, (y0 + 0.2) * G, 0.5 * G, 0.34 * G, 4); ctx.fill();
  const s = Math.max(0, Math.ceil(OFF - t - 1e-6));
  ctx.fillStyle = on > 0.5 ? C.coral : GREY; ctx.font = `${0.24 * G}px EBold`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`0:${String(s).padStart(2, '0')}`, (px + 0.25) * G, (y0 + 0.38) * G);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = hexA(C.ink, 0.4); ctx.beginPath(); ctx.arc((px + 0.13 + c * 0.24) * G, (y0 + 0.82 + r * 0.26) * G, 0.06 * G, 0, TAU); ctx.fill(); }
  ctx.restore();
}
const BOUNCE = (() => { const x0 = OV[0] - OW / 2 + 0.14, y0 = OV[1] - OH / 2 + 0.16, pts = [[x0 + 1.95, y0 + 0.2]]; let up = false;  // microwaves reflecting between the metal walls
  for (let x = x0 + 1.7; x > x0 + 0.05; x -= 0.32) { pts.push([x, up ? y0 + 0.08 : y0 + OH - 0.4]); up = !up; }
  pts.push([x0 + 0.05, y0 + 0.7]); for (let x = x0 + 0.3; x < x0 + 1.9; x += 0.36) { pts.push([x, up ? y0 + 0.08 : y0 + OH - 0.4]); up = !up; } return pts; })();
function inside(ctx, t, a) {                                                   // the microwaves inside: a coral zigzag bouncing off the walls (marching dashes)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); BOUNCE.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G));
  ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 70; ctx.strokeStyle = hexA(C.coral, 0.85); ctx.lineWidth = 0.06 * G; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
function leakRings(ctx, t, a) {                                                // the oven's leak spreading out: fainter and fainter with distance
  const on = onK(t); if (a * on <= 0.01) return;
  const per = 0.42, v = 4.6, R0 = OW / 2 + 0.1, RMAX = 13;
  for (let n = 0; n < 40; n++) { const t0 = Math.floor(t / per) * per - n * per, r = R0 + (t - t0) * v; if (r > RMAX) break;
    const al = a * on * Math.min(1, Math.pow(R0 / r, 1.3)) * 0.9 * clamp((r - R0) / 0.4); if (al < 0.01) continue;
    ctx.strokeStyle = hexA(C.coral, al); ctx.lineWidth = 0.07 * G; ctx.beginPath(); ctx.arc(OV[0] * G, OV[1] * G, r * G, 0, TAU); ctx.stroke(); }
}
function tinyLeak(ctx, t, a) {                                                 // l4: a few small arcs escaping at the door seam
  if (a <= 0.01) return; const sx = OV[0] - OW / 2 + 2.15, sy = OV[1];
  for (let i = 0; i < 3; i++) { const ph = mod(t * 1.4 + i / 3, 1); ctx.strokeStyle = hexA(C.coral, a * (1 - ph)); ctx.lineWidth = 0.07 * G; ctx.beginPath(); ctx.arc(sx * G, sy * G, (0.9 + 1.6 * ph) * G, -0.3 * Math.PI, 0.3 * Math.PI); ctx.stroke(); }
}
function friendRings(ctx, t, a) {                                              // your friend's signal spreading out
  if (a <= 0.01) return; const per = 0.75, v = 5.2, RMAX = 11, O = [FR[0], FR[1] - 0.5];
  for (let n = 0; n < 30; n++) { const t0 = Math.floor(t / per) * per - n * per, r = (t - t0) * v + 0.4; if (r > RMAX) break;
    const al = a * Math.pow(1 - r / RMAX, 1.2) * 0.6; if (al < 0.01) continue;
    ctx.strokeStyle = hexA(C.blueSoft, al); ctx.lineWidth = 0.07 * G; ctx.beginPath(); ctx.arc(O[0] * G, O[1] * G, r * G, 0, TAU); ctx.stroke(); }
}
function link(ctx, P, t, a, bad) {                                             // the friend's voice path to your phone; broken where it is drowned out
  if (a <= 0.01) return; const A = [FR[0], FR[1] - 0.55], B = [P[0], P[1] + 0.55];
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 0.1 * G; ctx.beginPath(); ctx.moveTo(A[0] * G + 3, A[1] * G + 5); ctx.lineTo(B[0] * G + 3, B[1] * G + 5); ctx.stroke();
  if (bad) { ctx.setLineDash([0.22 * G, 0.26 * G]); ctx.lineDashOffset = hash(Math.floor(t * 8.5)) * 30; }
  ctx.strokeStyle = bad ? hexA(C.blue, 0.75) : C.blue; ctx.lineWidth = 0.1 * G; ctx.beginPath(); ctx.moveTo(A[0] * G, A[1] * G); ctx.lineTo(B[0] * G, B[1] * G); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
function walkLine(ctx, t, a) {                                                 // the walk drawn as a transit line with two stations: 1x and 10x
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  strokePath(ctx, [[xAt(0.55), TY], [xAt(10.35), TY]], 99, 0.14 * G, hexA(C.ink, 0.28), true);
  const hi1 = env(t, T.up, T.up + 0.3) * (1 - env(t, T.ten, T.ten + 0.3)), hi10 = env(t, T.farther, T.farther + 0.3) * (1 - env(t, 20.6, 20.9));
  for (const [d, txt, hi] of [[1, '1×', hi1], [10, '10×', hi10]]) {
    const x = xAt(d); ctx.fillStyle = C.bg; ctx.strokeStyle = hi > 0.01 ? C.coral : C.ink; ctx.lineWidth = 0.06 * G + 3 * hi; ctx.beginPath(); ctx.arc(x * G, TY * G, (0.18 + 0.06 * hi) * G, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore(); label(ctx, txt, x, TY + 0.62, 0.42 + 0.06 * hi, hi > 0.5 ? C.coral : GREY, 'center', 'EBold', a); ctx.save(); ctx.globalAlpha *= a;
  }
  ctx.restore();
  label(ctx, 'distance from the oven →', (xAt(1) + xAt(10)) / 2, TY + 0.62, 0.34, hexA(GREY, 0.85), 'center', 'ESemi', a);
}
function band(ctx, t, a) {                                                     // l2–l3: the 2.4 GHz band as a line; the oven's hump at 2.45; Bluetooth stops, Wi-Fi arcs
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const hump = env(t, T.micro, T.ghz + 0.3), bt = env(t, T.bt - 0.1, T.bt + 0.5), wf = env(t, T.wifi - 0.1, T.wifi + 0.5);
  const route = [[OV[0], OV[1] - OH / 2 - 0.1], [OV[0], 12.4], [fx(2.45) - 1.8, 12.4], [fx(2.45), 10.6], [fx(2.45), BY + 0.05]];   // the oven's "line" up to its frequency
  const rl = route.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - route[i][0], p[1] - route[i][1]), 0);
  strokePath(ctx, route, rl * env(t, T.oven, T.ghz), 0.08 * G, hexA(C.coral, 0.7), false, [10, 10]);
  if (hump > 0.01) {                                                           // coral hump at 2.45 GHz (illustrative width)
    ctx.beginPath(); ctx.moveTo((fx(2.45) - 3.2) * G, BY * G); for (let i = 0; i <= 60; i++) { const x = fx(2.45) - 3.2 + 6.4 * i / 60, g = Math.exp(-Math.pow((x - fx(2.45)) / 1.05, 2)); ctx.lineTo(x * G, (BY - 1.15 * g * ease.out(hump)) * G); }
    ctx.closePath(); ctx.fillStyle = hexA(C.coral, 0.32); ctx.fill(); ctx.strokeStyle = C.coral; ctx.lineWidth = 3; ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {                                                // Wi-Fi channels as shallow arcs under the line
    const c = fx(2.412 + 0.025 * i), hw = 0.011 / 0.0835 * (BX1 - BX0), k = clamp(wf * 1.6 - i * 0.25);
    if (k <= 0.01) continue; ctx.strokeStyle = hexA(C.blueSoft, 0.85 * k); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo((c - hw) * G, BY * G); ctx.quadraticCurveTo(c * G, (BY + 1.1) * G, (c + hw) * G, BY * G); ctx.stroke();
  }
  strokePath(ctx, [[BX0, BY], [BX1, BY]], 99, 0.16 * G, C.ink, true);
  for (let i = 0; i < 40; i++) {                                               // Bluetooth stops all along the same line
    const k = clamp(bt * 1.8 - i / 40); if (k <= 0.01) continue; const x = lerp(BX0 + 0.12, BX1 - 0.12, i / 39);
    ctx.fillStyle = hexA(C.blue, k); ctx.beginPath(); ctx.arc(x * G, BY * G, 0.075 * G * (0.6 + 0.4 * k), 0, TAU); ctx.fill();
  }
  ctx.restore();
  label(ctx, '2.4 GHz band', BX0, BY - 0.78, 0.46, C.ink, 'left', 'EBold', a);
  label(ctx, 'oven 2.45', fx(2.45) + 1.35, BY - 0.78, 0.42, C.coral, 'left', 'EBold', a * hump);
  label(ctx, 'Bluetooth', BX0, BY + 1.2, 0.42, C.blueSoft, 'left', 'EBold', a * bt);
  label(ctx, 'Wi-Fi', BX1, BY + 1.2, 0.42, C.blueSoft, 'right', 'EBold', a * wf);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, F0 = fz(t), d = dist(t), P = [xAt(d), PY], bad = choppy(t), pa = 1 - v;
  streets(ctx, fa);
  counter(ctx, fa);
  const close4 = env(t, 12.0, 12.4) * (1 - env(t, 15.7, 16.05));                 // l4 close-up
  friendRings(ctx, t, fa * talk(t) * (1 - F0) * (1 - close4) * (1 - 0.5 * env(t, 5.2, 5.6) * (1 - env(t, 11.8, 12.2))));
  leakRings(ctx, t, fa * (1 - 0.55 * env(t, 5.2, 5.6) * (1 - env(t, 11.8, 12.2))) * (1 - 0.5 * close4 * (1 - env(t, T.leak - 0.1, T.leak + 0.3))));
  band(ctx, t, fa * env(t, 5.45, 5.8) * (1 - env(t, 11.75, 12.0)));   // after the camera arrives (no caption overlap)
  walkLine(ctx, t, fa * pa * (1 - close4) * (FZ === 'A' ? 1 : env(t, 0.95, 1.35)) * (1 - 0.8 * env(t, 5.2, 5.6) * (1 - env(t, 15.4, 15.9))));
  oven(ctx, t, fa, env(t, T.metal - 0.1, T.metal + 0.3) * (1 - env(t, 15.2, 15.6)));
  inside(ctx, t, fa * onK(t) * Math.max(env(t, T.micro - 0.2, T.micro + 0.3), 0.35 * (1 - F0) * env(t, 0.6, 1.0)) * (1 - 0.6 * env(t, 15.6, 16.0)));
  tinyLeak(ctx, t, fa * env(t, T.tiny, T.tiny + 0.3) * (1 - env(t, 15.4, 15.8)));
  // your friend
  const fra = (1 - F0) * env(t, 0.95, 1.35);                                   // after the zoom-out settles (no edge cuts)
  phone(ctx, FR, 1.0, fa * fra * (1 - close4) * (1 - 0.7 * env(t, 5.2, 5.6) * (1 - env(t, 11.8, 12.2))), talk(t) * pa);
  label(ctx, 'friend', FR[0] + 0.62, FR[1], 0.42, GREY, 'left', 'EBold', fa * pa * fra * (1 - close4) * (1 - env(t, 5.2, 5.6) * (1 - env(t, 11.8, 12.2))));
  link(ctx, P, t, fa * pa * talk(t) * fra * (1 - close4) * (1 - 0.75 * env(t, 5.2, 5.6) * (1 - env(t, 15.4, 15.9))), bad);
  // you
  for (const [a0, b0, A] of MOVES) { const k = env(t, a0, a0 + 0.1) * (1 - env(t, b0 + 0.4, b0 + 1.1)); if (k <= 0.01 || t < a0) continue;      // walk trail
    ctx.save(); ctx.globalAlpha *= k * 0.8 * pa; ctx.setLineDash([4, 12]); ctx.lineCap = 'round'; ctx.strokeStyle = GREY; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(xAt(A) * G, (PY + 0.62) * G); ctx.lineTo(P[0] * G, (PY + 0.62) * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  const yh = 1 - env(t, 11.7, 11.95) * (1 - env(t, 15.8, 16.1));              // you leave the frame edge during the oven close-up
  phone(ctx, P, 1.0, fa * yh, (bad ? (gate(t) ? 0.6 : 0.1) : 0.8) * talk(t));
  label(ctx, 'you', P[0], PY + 0.88, 0.4, GREY, 'center', 'EBold', fa * pa * yh * (1 - 0.8 * env(t, 5.2, 5.6) * (1 - env(t, 15.4, 15.9))));
  const SP = [P[0] - 0.05, PY - 1.55];
  speaker(ctx, SP, bad ? 'choppy' : talk(t) > 0.5 ? 'voice' : 'idle', t, fa * yh * (1 - 0.6 * v) * (1 - 0.8 * env(t, 5.2, 5.6) * (1 - env(t, 15.4, 15.9))));
  // tags
  const tx = Math.min(SP[0] + 0.2, 12.9), ty = SP[1] - 1.05;                   // tags stay left of x ≈ 880
  tag(ctx, 'oven on', OV[0], OV[1] - OH / 2 - 0.62, 0.42, C.coral, env(t, T.on, T.on + 0.25) * (1 - env(t, 4.7, 5.0)) * pa);
  tag(ctx, 'breaking up', tx, ty, 0.44, C.coral, env(t, T.breaks, T.breaks + 0.25) * (1 - env(t, T.walk - 0.05, T.walk + 0.15)) * pa);
  tag(ctx, 'clear ✓', tx, ty, 0.44, C.blueSoft, env(t, T.clear, T.clear + 0.25) * (1 - env(t, 4.9, 5.2)) * pa);
  tag(ctx, 'same band', (BX0 + BX1) / 2, BY + 2.1, 0.44, C.coral, env(t, T.same, T.same + 0.25) * (1 - env(t, 11.8, 12.1)) * pa);
  tag(ctx, 'metal walls', OV[0], OV[1] - OH / 2 - 0.55, 0.36, C.blueSoft, env(t, T.walls, T.walls + 0.25) * (1 - env(t, 15.2, 15.5)) * pa);
  tag(ctx, 'tiny leak', OV[0] + 3.0, OV[1] - 0.95, 0.36, C.coral, env(t, T.leak, T.leak + 0.25) * (1 - env(t, 15.2, 15.5)) * pa);
  tag(ctx, 'drowned out', tx, ty, 0.44, C.coral, env(t, T.drown, T.drown + 0.25) * (1 - env(t, T.ten - 0.05, T.ten + 0.15)) * pa);
  tag(ctx, '≈ 1/100 of the leak', xAt(10) - 2.0, TY + 1.45, 0.42, C.coral, env(t, T.hundredth, T.hundredth + 0.25) * (1 - env(t, 20.7, 21.0)) * pa);
  tag(ctx, 'clear ✓', tx, ty, 0.44, C.blueSoft, env(t, T.hundredth + 0.1, T.hundredth + 0.35) * (1 - env(t, 20.7, 21.0)) * pa);
  tag(ctx, 'breaks up', tx, ty, 0.44, C.coral, env(t, T.breaks2, T.breaks2 + 0.25) * (1 - env(t, T.step - 0.05, T.step + 0.15)) * pa);
  tag(ctx, 'stepped away ✓', tx, ty, 0.44, C.blueSoft, env(t, 22.95, 23.2) * (1 - env(t, 24.2, 24.4)) * pa);
  tag(ctx, 'oven stopped', OV[0], OV[1] - OH / 2 - 0.62, 0.42, GREY, env(t, OFF, OFF + 0.25) * (1 - env(t, T.cta - 0.3, T.cta)) * pa);
  tag(ctx, 'clear ✓', tx, ty, 0.44, C.blueSoft, env(t, 25.0, 25.2) * (1 - env(t, T.cta - 0.1, T.cta + 0.2)) * pa);
}
// ------------------------------------------------------------------ captions (screen space; 2026-11-19 brief: ink and plate in y 280–460, x 100–900)
function drawCaptions(ctx, t) {
  for (const c of CAPS) {
    if (t < c.a || t > c.b) continue;
    const a = clamp((t - c.a) / 0.16) * (1 - clamp((t - (c.b - 0.14)) / 0.14));
    ctx.save(); ctx.globalAlpha = a; ctx.font = '52px EBold'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const w = Math.max(...c.l.map(s => ctx.measureText(s).width)) + 64;
    roundRect(ctx, CAP_CX - w / 2, 306, w, c.l.length > 1 ? 152 : 92, 22); ctx.fillStyle = 'rgba(8,12,10,0.86)'; ctx.fill();
    ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = C.ink;
    if (c.l.length === 1) ctx.fillText(c.l[0], CAP_CX, 370); else { ctx.fillText(c.l[0], CAP_CX, 370); ctx.fillText(c.l[1], CAP_CX, 430); }
    ctx.restore();
  }
}


// ------------------------------------------------------------------ screen-space instrument: the leak and the voice at your phone (left of the right-side controls)
const lev = I => (I <= 1e-6 ? 0 : clamp((Math.log10(I) + 2.4) / 2.4));         // log scale: 1x full, 1/100 short
function drawInstrument(ctx, t) {
  const A = env(t, 1.5, 1.85) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('at your phone', 132, 1450);
  const src = t < 5.0 ? 'ovens can interfere: Apple Support' : t < 9.3 ? 'ovens run at 2450 MHz: FCC OET Bulletin 56' : t < 12.1 ? 'Bluetooth 2.400–2.4835 GHz: NIST SP 800-121'
    : t < 15.7 ? 'leak ≤ 5 mW/cm² at 5 cm: 21 CFR 1030.10' : t < 20.9 ? '20 in ≈ 1/100 of 2 in: FDA' : 'keep away from ovens: Apple Support';
  ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450);
  const d = dist(t), I = leakAt(t, d), bad = I > SIG, X0 = 316, XW = 330;
  // row 1: the oven's leak at your phone vs your friend's level
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('oven leak', 132, 1494);
  roundRect(ctx, X0, 1485, XW, 18, 9); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill();
  const L = lev(I); if (L > 0.01) { roundRect(ctx, X0, 1485, Math.max(18, XW * L), 18, 9); ctx.fillStyle = bad ? C.coral : hexA(C.coral, 0.55); ctx.fill(); }
  const fxm = X0 + XW * lev(SIG); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fxm, 1476); ctx.lineTo(fxm, 1512); ctx.stroke();
  ctx.font = '18px EBold'; ctx.fillStyle = C.blueSoft; ctx.textAlign = 'center'; ctx.fillText('friend', fxm, 1521);
  const val = I <= 1e-6 ? 'oven off' : d < 1.05 ? '1× (close)' : `1/${Math.round(d * d)}`;
  ctx.textAlign = 'right'; ctx.font = '26px EBold'; ctx.fillStyle = I <= 1e-6 ? GREY : bad ? C.coral : C.blueSoft; ctx.fillText(val, 830, 1494);
  // row 2: the voice you hear
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('voice', 132, 1546);
  const on = talk(t);
  for (let i = 0; i < 34; i++) {
    const x = X0 + 4 + i * (XW - 8) / 33, ph = t * 3 + i * 0.37, amp = on * (0.35 + 0.65 * Math.abs(Math.sin(ph) * Math.sin(ph * 0.53 + 1.1)));
    const drop = bad && hash(Math.floor(t * 8.5) * 3.1 + Math.floor(i / 6)) > 0.45;
    const h = (drop ? 3 : 4 + 22 * amp); ctx.fillStyle = drop ? hexA(C.coral, 0.8) : hexA(C.blue, 0.9); roundRect(ctx, x - 3, 1546 - h / 2, 6, h, 3); ctx.fill();
  }
  const [w2, c2] = on < 0.5 ? ['—', GREY] : bad ? ['breaking up', C.coral] : ['clear ✓', C.blueSoft];
  ctx.textAlign = 'right'; ctx.font = '26px EBold'; ctx.fillStyle = c2; ctx.fillText(w2, 830, 1546);
  ctx.restore();
}
// ------------------------------------------------------------------ frame
function drawWorld(ctx, t, cm) {
  const sc = cm.z;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#080B0A'; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(sc, 0, 0, sc, 540 - cm.x * G * sc, SCREEN_CY - cm.y * G * sc);
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; roundRect(ctx, 14, 20, SHEET.w * G, SHEET.h * G, 8); ctx.fill();
  ctx.drawImage(sheetImage(), 0, 0, SHEET.w * G, SHEET.h * G);
  drawScene(ctx, t, cm);
  const v = veil(t);                                                         // paper veil for the CTA
  if (v > 0) { ctx.fillStyle = hexA(C.bg, 0.7 * v); ctx.fillRect(0, 0, SHEET.w * G, SHEET.h * G); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const vg = ctx.createRadialGradient(540, 1000, 560, 540, 1000, 1260); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const tg = ctx.createLinearGradient(0, 0, 0, 320); tg.addColorStop(0, 'rgba(8,11,10,0.82)'); tg.addColorStop(1, 'rgba(8,11,10,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 320);
  const bg = ctx.createLinearGradient(0, 1640, 0, 1920); bg.addColorStop(0, 'rgba(8,11,10,0)'); bg.addColorStop(1, 'rgba(8,11,10,0.9)'); ctx.fillStyle = bg; ctx.fillRect(0, 1640, W, 280);
}
// frame-zero title: truthful curiosity words in the caption band, handing over to the first caption at ~0.55 s
// candidate A "SAME BAND / AS THE OVEN" (oven, its coral leak rings and your phone beside it)
// vs B "BREAKING / UP?" (close: your phone's speaker breaking up next to the running oven)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['SAME BAND', 'AS THE OVEN'] : ['BREAKING', 'UP?'];
  let sz = big ? 168 : 104; ctx.font = `${sz}px EDisplay`;                   // fit the wider line inside x 100–900
  const wmax = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width); if (wmax > 790) sz = Math.floor(sz * 790 / wmax);
  const line = (s, y, col) => { ctx.font = `${sz}px EDisplay`; ctx.lineWidth = big ? 22 : 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  if (big) { line(l1, 330, C.ink); line(l2, 330 + sz * 1.02, FZ === 'A' ? C.coral : C.coral); }
  else { line(l1, 366, C.ink); line(l2, 366 + Math.max(84, sz * 0.9), C.coral); }
  ctx.restore();
}
export function drawFrame(ctx, t, assets) {
  const cm = cam(t);
  drawWorld(ctx, t, cm);
  drawInstrument(ctx, t);
  drawTitle(ctx, 1 - env(t, 0.3, 0.55));
  drawCaptions(ctx, t);
  ctx.fillStyle = hexA(C.ink, 0.5); ctx.font = '22px EMed'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('Illustrative map · not to scale · generic principle, not a product feature', 96, 1612);
  if (assets.icon) {                                                        // CTA (feedback "call to action needed"): icon + wordmark + an explicit action button
    const a = env(t, T.cta, T.cta + 0.5), b = env(t, T.cta + 0.35, T.cta + 0.8);
    if (a > 0) { ctx.save(); ctx.globalAlpha = a; roundRect(ctx, 364, 1404, 64, 64, 15); ctx.save(); ctx.clip(); ctx.drawImage(assets.icon, 364, 1404, 64, 64); ctx.restore(); ctx.fillStyle = C.ink; ctx.font = '44px EBold'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Meshline', 444, 1437); ctx.restore(); }
    if (b > 0) {                                                            // listing facts only: price 0, Android
      const s = 0.92 + 0.08 * ease.outBack(b), pulse = 1 + 0.025 * Math.sin(Math.max(0, t - T.cta - 1.2) * 4.2) * clamp(t - T.cta - 1.2);
      ctx.save(); ctx.globalAlpha = b; ctx.translate(500, 1520); ctx.scale(s * pulse, s * pulse);
      roundRect(ctx, -250, -40, 500, 80, 40); ctx.fillStyle = C.blue; ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = C.ink; ctx.font = '36px EBold'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Download free · Android', 0, 2); ctx.restore();
    }
  }
}

// the separate thumbnail is the frame-zero composition (same words, same scene) plus the signature
export function drawThumb(ctx, assets) {
  drawWorld(ctx, 0.0, cam(0));
  drawTitle(ctx, 1, true);
  if (assets.icon) { ctx.save(); roundRect(ctx, 384, 1640, 72, 72, 16); ctx.save(); ctx.clip(); ctx.drawImage(assets.icon, 384, 1640, 72, 72); ctx.restore(); ctx.fillStyle = C.ink; ctx.font = '50px EBold'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Meshline', 472, 1677); ctx.restore(); }
}

export function cues() {
  const ev = []; const add = (t, type, gain = 1, extra = {}) => ev.push({ t: +t.toFixed(3), type, gain, ...extra });
  add(0.02, 'chime', 0.1); add(T.on, 'click', 0.1); add(T.breaks, 'hiss', 0.05, { dur: 0.9 }); add(T.walk, 'sweep', 0.05, { dur: 0.9 }); add(T.clear, 'relay', 0.12);
  add(T.micro, 'sweep', 0.05, { dur: 1.0 }); add(T.ghz, 'stop', 0.07); add(T.bt, 'dots', 0.08, { dur: 0.5 }); add(T.wifi, 'stop', 0.05); add(T.same, 'thunk', 0.09);
  add(T.metal, 'land', 0.07); add(T.leak, 'fizz', 0.07);
  add(T.up, 'sweep', 0.05, { dur: 0.6 }); add(T.drown, 'hiss', 0.05, { dur: 1.0 }); add(T.ten, 'sweep', 0.05, { dur: 0.9 }); add(T.hundredth, 'relay', 0.12);
  add(T.so, 'sweep', 0.04, { dur: 0.5 }); add(T.breaks2, 'hiss', 0.04, { dur: 0.6 }); add(T.step, 'sweep', 0.05, { dur: 0.7 }); add(22.95, 'click', 0.1);
  add(OFF, 'stop', 0.08); add(24.4, 'sweep', 0.04, { dur: 0.6 }); add(25.0, 'relay', 0.1);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
