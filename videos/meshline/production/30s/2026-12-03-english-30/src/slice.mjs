// Meshline production 30s, batch 2026-12-03-english-30: "Why listening to a narrower slice hears a weaker signal".
// Same Transit-Map world as english-06..29 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). Receiver noise bandwidth: the noise power a
// receiver collects is proportional to its noise bandwidth b (Rec. ITU-R P.372-18 eqs. 2 and 6: Pn = Fa + 10 log b - 204
// dBW), so a quarter of the slice lets in a quarter of the noise. Communication example: LTE reference sensitivity
// (3GPP TS 36.101 V20.1.0, Table 7.3.1-1, e.g. band 1: -100 dBm at 5 MHz vs -94 dBm at 20 MHz = 6 dB, about 4x),
// with the 5 MHz test channel carrying a quarter of the resource blocks (Table A.3.2-1: 25 vs 100), so the message must
// fit. Model units on screen; not to scale. No claim that Meshline uses LTE, any filter or any radio (CTA: listing facts).
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { W, H, C, clamp, lerp, inv, TAU, ease, env, hash, hexA, roundRect, K } from '../../../../education/pilot-01/src/core.mjs';

export const DURATION = 30;
const G = 60, SHEET = { w: 18, h: 40 };
const CAPS = JSON.parse(fs.readFileSync(new URL('../captions.json', import.meta.url)));
CAPS[0].a = Math.max(CAPS[0].a, 0.55);                                       // the frame-zero title words hand over to the first caption
const SCREEN_CY = 1000, CAP_CX = 500;                                      // captions centred in x 100..900 (2026-11-11 brief)
const GREY = '#B5BDB8';
const FZ = process.env.FZ || 'A';                                            // frame-zero candidate (A won the phone-grid comparison; B kept reproducible)
const at = (pts, d) => { for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= L) { const k = d / L; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; } d -= L; } return pts[pts.length - 1]; };
const len = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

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
// ------------------------------------------------------------------ noise falls evenly across every frequency (x); a black filter wall lets one slice through to a receiver
const X0 = 9.0, NT = 12.6, WY = 19.6, WB = 20.5, PH = [9.0, 23.5], PHS = 0.85;   // signal frequency, noise top, wall top/bottom, receiver phone
const ND = 0.25, OK = 1.5;                                                     // noise per cell of slice (model units); heard when signal/noise ≥ 1.5
const T = {
  open: [0.6, 1.8], close: [2.5, 3.3],
  every: 4.3, sig: 5.9,
  wider: [8.2, 9.1], more: 9.7,
  slice: 11.7, quarter: [13.25, 13.95],
  lte: [15.35, 16.1], faint: [17.25, 18.0], five: [18.55, 19.35],
  cut: [22.75, 23.2], fits: [23.95, 24.4],
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const slitW = t => K(t, [[0, { v: 1 }], [T.open[0], { v: 1 }], [T.open[1], { v: 12 }], [T.close[0], { v: 12 }], [T.close[1], { v: 1 }],
  [T.wider[0], { v: 1 }], [T.wider[1], { v: 4 }], [T.quarter[0], { v: 4 }], [T.quarter[1], { v: 1 }],
  [T.lte[0], { v: 1 }], [T.lte[1], { v: 4 }], [T.five[0], { v: 4 }], [T.five[1], { v: 1 }],
  [T.cut[0], { v: 1 }], [T.cut[1], { v: 0.35 }], [T.fits[0], { v: 0.35 }], [T.fits[1], { v: 1 }]]).v;
const sigBW = t => K(t, [[0, { v: 0.5 }], [T.lte[0], { v: 0.5 }], [T.lte[1], { v: 4 }], [T.five[0], { v: 4 }], [T.five[1], { v: 1 }]]).v;   // how much spectrum the message needs
const sigP = t => K(t, [[0, { v: 1 }], [T.lte[0], { v: 1 }], [T.lte[1], { v: 2 }], [T.faint[0], { v: 2 }], [T.faint[1], { v: 0.5 }]]).v;   // total signal power (model units)
function model(t) {                                                            // what passes the slice: signal, noise, and the state word
  const w = slitW(t), bw = sigBW(t), S = sigP(t) * Math.min(1, w / bw), N = ND * w;
  const state = w < bw * 0.95 ? 'cut' : S / N >= OK ? 'heard' : 'lost';
  return { w, bw, S, N, state };
}

// ------------------------------------------------------------------ camera (each key inside the sheet: left/right/top/bottom edges; the slit stays centred at x 540)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 9.0, y: 18.6, z: 1.35 } : { x: 9.0, y: 19.4, z: 1.0 };
  return K(t, [
    [0, z0], [0.35, z0], [1.2, { x: 9.0, y: 19.5, z: 1.15 }], [3.9, { x: 9.0, y: 19.6, z: 1.12 }],   // hook: open wide, then listen to less (phone clears the readout)
    [4.4, { x: 9.0, y: 18.75, z: 1.05 }], [7.3, { x: 9.0, y: 18.6, z: 1.07 }],             // noise covers every frequency
    [7.8, { x: 9.0, y: 19.4, z: 1.1 }], [11.2, { x: 9.0, y: 19.55, z: 1.13 }],             // a wider slice lets in more noise
    [11.6, { x: 9.0, y: 19.55, z: 1.13 }], [15.0, { x: 9.0, y: 19.4, z: 1.17 }],           // a quarter of the slice, a quarter of the noise
    [15.5, { x: 9.0, y: 19.6, z: 1.05 }], [21.0, { x: 9.0, y: 19.75, z: 1.08 }],           // LTE: 20 MHz vs 5 MHz
    [21.6, { x: 9.0, y: 19.6, z: 1.18 }], [25.3, { x: 9.0, y: 19.5, z: 1.22 }],            // payoff: if the message fits
    [26.2, { x: 9.0, y: 20.0, z: 1.0 }], [30, { x: 9.0, y: 20.1, z: 1.04 }],               // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function phone(ctx, p, s, a, state) {                                         // bold phone silhouette; the screen shows what the receiver gets
  if (a <= 0.01) return; const [x, y] = p, w = 1.5 * G * s, h = 2.7 * G * s;
  ctx.save(); ctx.globalAlpha *= a;
  const lit = state === 'heard' ? C.blueSoft : C.coral;
  { const g = ctx.createRadialGradient(x * G, y * G, 0, x * G, y * G, 2.2 * G); g.addColorStop(0, hexA(lit, 0.32)); g.addColorStop(1, hexA(lit, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * G, y * G, 2.2 * G, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; roundRect(ctx, x * G - w / 2 + 6, y * G - h / 2 + 9, w, h, 0.24 * G); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, 0.24 * G); ctx.fill();
  const sx = x * G - w / 2 + 0.09 * G, sy = y * G - h / 2 + 0.22 * G, sw = w - 0.18 * G, sh = h - 0.44 * G;
  ctx.fillStyle = '#0E1412'; roundRect(ctx, sx, sy, sw, sh, 0.08 * G); ctx.fill();
  ctx.save(); roundRect(ctx, sx, sy, sw, sh, 0.08 * G); ctx.clip();
  if (state === 'heard') { ctx.fillStyle = hexA(C.blue, 0.55); ctx.fillRect(sx, sy, sw, sh); check(ctx, x * G, y * G, 0.7 * G, C.ink, 1); }
  else { for (let i = 0; i < 40; i++) { ctx.fillStyle = hexA(i % 3 ? GREY : C.coral, 0.6); ctx.fillRect(sx + hash(i * 3.1 + Math.floor(performanceFrame * 0.5)) * sw, sy + hash(i * 7.7 + Math.floor(performanceFrame * 0.5)) * sh, 0.12 * G, 0.05 * G); } }
  ctx.restore(); ctx.restore();
}
let performanceFrame = 0;                                                      // deterministic static on the phone screen (frame index, set per frame)
function particle(i) { return { x: 0.2 + 17.6 * hash(i * 1.37 + 0.3), v: 2.3 + 1.5 * hash(i * 2.71 + 0.9), o: hash(i * 4.13 + 0.2) * 20, a: 0.35 + 0.45 * hash(i * 5.9 + 0.7) }; }
const PARTS = Array.from({ length: 760 }, (_, i) => particle(i));
function noiseField(ctx, t, w, a) {                                           // static falling evenly across every frequency; the wall stops what is outside the slice
  if (a <= 0.01) return; const L = PH[1] - 1.2 - NT, x0 = X0 - w / 2, x1 = X0 + w / 2;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (const p of PARTS) {
    const y = NT + ((t * p.v + p.o) % L);
    let x = p.x, al = p.a * clamp((y - NT) / 0.8);
    if (y > WY) {
      if (p.x < x0 || p.x > x1) { if (y < WY + 0.35) { ctx.fillStyle = hexA(GREY, 0.5 * (1 - (y - WY) / 0.35)); ctx.fillRect((p.x - 0.12) * G, (WY - 0.05) * G, 0.24 * G, 0.05 * G); } continue; }
      if (y > WB) { const k = clamp((y - WB) / (PH[1] - 1.2 - WB)); x = lerp(p.x, X0 + (p.x - X0) * 0.25, k); al *= 1 - 0.6 * k; }
    }
    ctx.strokeStyle = hexA(C.ink, al * 0.75); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x * G, (y - 0.24) * G); ctx.lineTo(x * G, y * G); ctx.stroke();
  }
  ctx.restore();
}
function beam(ctx, t, m, a) {                                                 // the signal: a bright column at one slice of frequency, brightness = power per slice
  if (a <= 0.01) return; const dens = sigP(t) / m.bw, al = clamp(0.25 + 0.55 * dens) * a, half = m.bw / 2;
  const col = (xa, xb, ya, yb, k) => {
    const g = ctx.createLinearGradient(xa * G, 0, xb * G, 0); g.addColorStop(0, hexA(C.blue, 0)); g.addColorStop(0.5, hexA(C.blueSoft, k)); g.addColorStop(1, hexA(C.blue, 0));
    ctx.fillStyle = g; ctx.fillRect(xa * G, ya * G, (xb - xa) * G, (yb - ya) * G);
    ctx.fillStyle = hexA(C.ink, k * 0.55); ctx.fillRect((xa + (xb - xa) * 0.3) * G, ya * G, (xb - xa) * 0.4 * G, (yb - ya) * G);
  };
  ctx.save();
  const top = NT - 0.4, below = PH[1] - 1.25;
  const fz = 1 - env(t, 0.3, 1.0);                                            // wider halo at frame zero (the thumbnail subject)
  col(X0 - half - 0.5 - 0.7 * fz, X0 + half + 0.5 + 0.7 * fz, top, WY, al * (0.35 + 0.15 * fz)); col(X0 - half, X0 + half, top, WY, al);      // above the wall (glow + core)
  const pw = Math.min(m.w, m.bw) / 2;                                          // what passes the slice
  col(X0 - pw - 0.45, X0 + pw + 0.45, WB, below, al * 0.4); col(X0 - pw, X0 + pw, WB, below, al);
  for (let k = 0; k < 7; k++) {                                                // ripples moving down: the signal is travelling
    const y = top + ((t * 3.2 + k * 1.6) % (below - top)); if (y > WY && y < WB) continue; const hw = y < WY ? half : pw;
    ctx.fillStyle = hexA(C.ink, 0.5 * al); ctx.fillRect((X0 - hw) * G, (y - 0.05) * G, hw * 2 * G, 0.1 * G);
  }
  ctx.restore();
}
function wall(ctx, t, w, a, clipped) {                                        // the receiver's filter: black wall with an illuminated slit
  if (a <= 0.01) return; const x0 = X0 - w / 2, x1 = X0 + w / 2;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(-1 * G, (WY + 0.12) * G, (x0 + 1) * G, (WB - WY + 0.12) * G); ctx.fillRect(x1 * G + 6, (WY + 0.12) * G, (19 - x1) * G, (WB - WY + 0.12) * G);
  ctx.fillStyle = '#030504'; ctx.fillRect(-1 * G, WY * G, (x0 + 1) * G, (WB - WY) * G); ctx.fillRect(x1 * G, WY * G, (19 - x1) * G, (WB - WY) * G);
  ctx.fillStyle = hexA(C.ink, 0.28); ctx.fillRect(-1 * G, WY * G, (x0 + 1) * G, 3); ctx.fillRect(x1 * G, WY * G, (19 - x1) * G, 3);
  const edge = clipped ? C.coral : C.blueSoft;                                 // illuminated slit edges + light spill below
  for (const [k, al] of [[26, 0.12], [12, 0.25], [5, 0.9]]) { ctx.fillStyle = hexA(k === 5 ? C.ink : edge, al); ctx.fillRect(x0 * G - k / 2, WY * G, k, (WB - WY) * G); ctx.fillRect(x1 * G - k / 2, WY * G, k, (WB - WY) * G); }
  const g = ctx.createLinearGradient(0, WB * G, 0, (WB + 2.4) * G); g.addColorStop(0, hexA(C.blueSoft, 0.22)); g.addColorStop(1, hexA(C.blueSoft, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 * G, WB * G); ctx.lineTo(x1 * G, WB * G); ctx.lineTo((x1 + 0.6) * G, (WB + 2.4) * G); ctx.lineTo((x0 - 0.6) * G, (WB + 2.4) * G); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                 // a label on a dark plate (legible over the bright beam)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function bracket(ctx, xa, xb, y, col, a) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(xa * G, (y + 0.25) * G); ctx.lineTo(xa * G, y * G); ctx.lineTo(xb * G, y * G); ctx.lineTo(xb * G, (y + 0.25) * G); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t) {
  performanceFrame = Math.round(t * 30);
  const v = veil(t), m = model(t), fa = 1 - 0.65 * v;
  { const g = ctx.createRadialGradient(X0 * G, WY * G, 0.5 * G, X0 * G, WY * G, 8 * G); g.addColorStop(0, hexA(C.blue, 0.14 * (1 - v))); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.fillRect(0, (WY - 9) * G, SHEET.w * G, 18 * G); }   // depth: light behind the slit
  beam(ctx, t, m, fa);
  noiseField(ctx, t, m.w, fa);
  wall(ctx, t, m.w, fa, m.state === 'cut');
  phone(ctx, PH, PHS, fa, m.state);
  // labels (one idea at a time)
  const l2 = env(t, T.every, T.every + 0.3) * (1 - env(t, 7.4, 7.7)) * (1 - v);
  bracket(ctx, 1.4, 16.6, NT - 0.7, GREY, l2);
  label(ctx, 'noise at every frequency', X0, NT - 1.3, 0.6, C.ink, 'center', 'EBold', l2);
  label(ctx, 'frequency →', 16.6, NT - 1.95, 0.44, GREY, 'right', 'EBold', l2);
  label(ctx, 'signal', X0 + 0.55, 16.2, 0.58, C.blueSoft, 'left', 'EBold', env(t, T.sig, T.sig + 0.3) * (1 - env(t, 7.4, 7.7)) * (1 - v));
  label(ctx, 'receiver filter', 2.2, (WY + WB) / 2, 0.42, GREY, 'left', 'EBold', env(t, T.every, T.every + 0.3) * (1 - v));
  // slice bracket above the slit, with the word for each beat
  const word = t < T.quarter[0] + 0.2 ? 'slice' : t < T.lte[0] ? 'a quarter' : t < T.five[0] + 0.3 ? '20 MHz' : t < T.cut[0] ? '5 MHz' : m.state === 'cut' ? 'too narrow' : 'fits';
  const ba = env(t, T.wider[0], T.wider[0] + 0.3) * (1 - v) * (1 - env(t, T.cut[0] - 0.5, T.cut[0] - 0.2) * (1 - env(t, T.cut[0], T.cut[0] + 0.2)));
  const bcol = m.state === 'cut' ? C.coral : word === 'slice' || word === 'a quarter' ? C.ink : C.blueSoft;
  bracket(ctx, X0 - m.w / 2, X0 + m.w / 2, WY - 0.45, bcol, ba);
  tag(ctx, word, X0, WY - 1.1, 0.62, bcol, ba);
  tag(ctx, 'LTE channel', X0, WY - 1.95, 0.46, GREY, env(t, T.lte[0], T.lte[0] + 0.3) * (1 - env(t, 21.2, 21.5)) * (1 - v));
}

// ------------------------------------------------------------------ screen-space instrument: what passes the slice (signal vs noise) and the state word (left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, 0.9, 1.2) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return; const m = model(t);
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('what gets through', 132, 1452);
  ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(t > T.lte[0] - 0.2 && t < 21.3 ? 'LTE minimums, 3GPP TS 36.101' : 'model, not to scale', 830, 1452);
  const X = 252, Wd = 330;
  ctx.textAlign = 'left'; ctx.font = '26px EBold';
  [['signal', m.S, C.blueSoft, 1498], ['noise', m.N, GREY, 1540]].forEach(([n, val, col, y]) => {
    ctx.fillStyle = col; ctx.fillText(n, 132, y);
    roundRect(ctx, X, y - 14, Wd, 28, 9); ctx.fillStyle = hexA(C.ink, 0.07); ctx.fill();
    roundRect(ctx, X, y - 14, Math.max(8, Wd * Math.min(1, val / 3)), 28, 9); ctx.fillStyle = col; ctx.fill();
  });
  const st = m.state === 'heard' ? ['heard', C.blueSoft] : m.state === 'cut' ? ['message cut', C.coral] : ['lost in noise', C.coral];
  ctx.textAlign = 'right'; ctx.font = '36px EBold'; ctx.fillStyle = st[1]; ctx.fillText(st[0], 830, 1519);
  ctx.restore();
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


// ------------------------------------------------------------------ frame
function drawWorld(ctx, t, cm) {
  const sc = cm.z;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#080B0A'; ctx.fillRect(0, 0, W, H);
  ctx.setTransform(sc, 0, 0, sc, 540 - cm.x * G * sc, SCREEN_CY - cm.y * G * sc);
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; roundRect(ctx, 14, 20, SHEET.w * G, SHEET.h * G, 8); ctx.fill();
  ctx.drawImage(sheetImage(), 0, 0, SHEET.w * G, SHEET.h * G);
  drawScene(ctx, t);
  const v = veil(t);                                                         // paper veil for the CTA
  if (v > 0) { ctx.fillStyle = hexA(C.bg, 0.7 * v); ctx.fillRect(0, 0, SHEET.w * G, SHEET.h * G); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const vg = ctx.createRadialGradient(540, 1000, 560, 540, 1000, 1260); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const tg = ctx.createLinearGradient(0, 0, 0, 320); tg.addColorStop(0, 'rgba(8,11,10,0.82)'); tg.addColorStop(1, 'rgba(8,11,10,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 320);
  const bg = ctx.createLinearGradient(0, 1640, 0, 1920); bg.addColorStop(0, 'rgba(8,11,10,0)'); bg.addColorStop(1, 'rgba(8,11,10,0.9)'); ctx.fillStyle = bg; ctx.fillRect(0, 1640, W, 280);
}
// frame-zero title: truthful curiosity words in the caption band, handing over to the first caption at ~0.55 s
// candidate A "CUT THE / NOISE" (close on the lit slit) vs B "LISTEN / TO LESS" (wider, receiver in view)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const line = (s, y, col, size) => { ctx.font = `${size}px EDisplay`; ctx.lineWidth = big ? 22 : 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  const [l1, l2] = FZ === 'A' ? ['CUT THE', 'NOISE'] : ['LISTEN', 'TO LESS'];
  if (big) { line(l1, 330, C.ink, 168); line(l2, 500, C.coral, 168); }
  else { line(l1, 366, C.ink, 104); line(l2, 458, C.coral, 104); }
  ctx.restore();
}
export function drawFrame(ctx, t, assets) {
  drawWorld(ctx, t, cam(t));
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
  add(0.02, 'chime', 0.1);
  for (const [a, b] of [T.open, T.close, T.wider, T.quarter, T.lte, T.five, T.cut, T.fits]) add(a, 'sweep', 0.13, { dur: b - a });
  add(T.open[1], 'fizz', 0.18); add(T.close[1], 'land', 0.16); add(T.every, 'pen', 0.1, { dur: 0.6 }); add(T.sig, 'click', 0.12);
  add(T.more, 'fizz', 0.16); add(T.slice, 'click', 0.12); add(T.quarter[1], 'land', 0.16);
  add(T.faint[1], 'fizz', 0.15); add(T.five[1], 'chime', 0.16); add(T.cut[1], 'retry', 0.14); add(T.fits[1], 'land', 0.16);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
