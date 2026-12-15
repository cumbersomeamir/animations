// Meshline production 30s, batch 2026-12-15-english-39: "Why the same radio hears less in a city".
// Same Transit-Map world as english-06..38 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: the requested subject (a receiver hears more
// noise when its bandwidth widens) repeats english-30 (noise power grows with bandwidth, ITU-R P.372 kT0b; LTE 5 vs 20 MHz).
// New, same-genre subject: man-made noise sets the noise floor. ITU-R P.372-18 lists man-made noise as "aggregated
// unintended radiation from electrical machinery, electrical and electronic equipment and networks, power transmission
// lines ... or from internal combustion engine ignition"; Table 1 medians Fam = c - d log f (0.3-250 MHz): city c 76.8,
// rural c 67.2, same d 27.7, so city noise is 9.6 dB (about 9x) above rural at every frequency in that range; indoor
// noise levels "decrease at higher frequencies and greater distances". The call's strength is the same for both
// listeners (symmetric model); the signal-plus-noise lanes are illustrative except for the 9.6 dB step.
// No claim that Meshline uses any particular radio, band or range.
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
// ------------------------------------------------------------------ side view: a town (left) and countryside (right) either side of a hill; one faint call from the hilltop reaches both
const GY = 20.3;                                                               // ground
const CL = [8.6, 13.45];                                                       // caller's feet on the hilltop
const LD0 = 4.35, LD1 = 1.65, LR = 12.85;                                      // downtown listener (start, after stepping away), countryside listener
const CAR = 5.45, POLES = [3.0, 6.2], PTOP = 16.15;                            // a running car, two utility poles, their top
const SHOP = { x0: 3.4, x1: 5.15, y0: 17.55, y1: 19.15 };                      // shop windows full of electronics
const LP = { x0: 0.9, x1: 14.1, y0: 21.2, y1: 29.3 };                          // panel: what each radio hears
const CA = 25.0, RA = 28.7, LX0 = 1.9, LX1 = 11.9, PX = 6.4, SW = 0.3;         // lanes: axis y (downtown, out of town), x range, call peak x, peak width
const DBU = 0.14, H0 = 0.5, SIG = 9.0, CITY = 9.6, JIT = 2.4;                  // units per dB, floor offset, call level over the rural floor (illustrative), city step (ITU-R P.372-18), jitter
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], downtown: 0.25, faint: 0.95, drowns: 1.43, hiss: 2.01, out: 2.45, town: 2.93, comes: 3.45, through: 3.63,
  engines: 4.81, power: 5.53, lines: 5.71, electronics: 6.25, all: 6.99, leak: 7.27, radio: 7.47, noise2: 7.77,
  packed: 9.10, city3: 9.60, add: 10.06, up: 10.28, noise3: 10.99, floor3: 11.24, rises: 11.60,
  typically: 13.09, city4: 13.71, noise4: 14.35, about: 15.03, nine: 15.19, times: 15.53, rural: 15.99, levels: 16.25,
  call5: 17.62, strong: 18.42, noise5: 19.36, around: 19.54, grew: 20.12,
  faint6: 21.19, step: 21.93, away: 22.15, engines6: 22.61, power6: 23.31, electronics6: 24.13,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const mod = (a, n) => ((a % n) + n) % n;
const settle = t => env(t, 1.0, 1.35);
const labOn = t => Math.max(env(t, 8.75, 9.2) * (1 - env(t, 20.75, 21.2)), FZ === 'B' ? 1 - settle(t) : 0);
const cityRise = t => (FZ === 'B' && t < 1.35) ? 1 : ease.inOut(inv(T.add - 0.1, T.rises, t));   // the downtown floor climbs as the sources add up
const ruralOn = t => (FZ === 'B' && t < 1.35) ? 0 : 0.5 * ease.inOut(inv(9.0, 9.7, t)) + 0.5 * env(t, 12.95, 13.35);   // out of town: shown with the downtown lane, brought forward on line 4
const walk = t => ease.inOut(inv(21.9, 23.5, t));                              // "step away": downtown listener walks into the park
const LDx = t => lerp(LD0, LD1, walk(t));
const wide = t => 1 - env(t, 4.5, 4.85) + env(t, 25.95, 26.35);                 // the countryside side is only shown in the wide shots

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 4.95, y: 18.35, z: 1.9 } : { x: 6.0, y: 24.55, z: 1.95 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 8.9, y: 17.0, z: 1.2 }], [4.5, { x: 8.9, y: 17.05, z: 1.22 }],    // hook: same call, downtown hiss vs clear
    [5.1, { x: 6.5, y: 17.9, z: 1.4 }], [8.5, { x: 6.55, y: 17.95, z: 1.43 }],                        // the sources: engines, power lines, electronics
    [9.3, { x: 9, y: 24.6, z: 1.0 }], [15.0, { x: 8.9, y: 24.6, z: 1.03 }],                           // both lanes: the downtown floor rises, about nine times
    [20.8, { x: 9, y: 24.62, z: 1.02 }],                           // both lanes: about nine times; same call
    [21.6, { x: 6.5, y: 17.9, z: 1.4 }], [25.1, { x: 6.55, y: 17.95, z: 1.43 }],                      // payoff: step away from the sources
    [26.0, { x: 8.9, y: 17.1, z: 1.15 }], [30, { x: 8.9, y: 17.2, z: 1.18 }],                         // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function sky(ctx, a) {                                                         // dusk sky tint above the ground
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, 6 * G, 0, GY * G); g.addColorStop(0, 'rgba(18,24,38,0.0)'); g.addColorStop(0.45, 'rgba(18,24,38,0.4)'); g.addColorStop(1, 'rgba(26,32,44,0.55)');
  ctx.fillStyle = g; ctx.fillRect(-2 * G, 6 * G, 22 * G, (GY - 6) * G); ctx.restore();
}
function hill(ctx, a) {                                                        // the hill between town and countryside (dim, behind everything)
  ctx.save(); ctx.globalAlpha *= a;
  const path = () => { ctx.beginPath(); ctx.moveTo(4.6 * G, GY * G); ctx.bezierCurveTo(6.4 * G, 17.6 * G, 7.2 * G, CL[1] * G, CL[0] * G, CL[1] * G); ctx.bezierCurveTo(10.0 * G, CL[1] * G, 10.8 * G, 17.6 * G, 12.4 * G, GY * G); ctx.closePath(); };
  path(); ctx.fillStyle = '#141B19'; ctx.fill(); ctx.strokeStyle = hexA(GREY, 0.28); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
function tree(ctx, x, s, a) {
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = hexA(GREY, 0.45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x * G, GY * G); ctx.lineTo(x * G, (GY - 0.9 * s) * G); ctx.stroke();
  ctx.fillStyle = '#16211C'; ctx.beginPath(); ctx.arc(x * G, (GY - 1.35 * s) * G, 0.55 * s * G, 0, TAU); ctx.fill(); ctx.strokeStyle = hexA(GREY, 0.42); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
function building(ctx, x0, x1, top, a, lit, seed) {                            // plain block with a window grid
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#121917'; ctx.fillRect(x0 * G, top * G, (x1 - x0) * G, (GY - top) * G); ctx.strokeStyle = hexA(C.ink, 0.42); ctx.lineWidth = 2.5; ctx.strokeRect(x0 * G, top * G, (x1 - x0) * G, (GY - top) * G);
  for (let y = top + 0.35; y < GY - 0.9; y += 0.62) for (let x = x0 + 0.22; x < x1 - 0.3; x += 0.42) { const h = hash(x * 3.1 + y * 7.7 + seed);
    ctx.fillStyle = h < lit ? hexA(C.blueSoft, 0.16 + 0.1 * h) : 'rgba(255,255,255,0.035)'; ctx.fillRect(x * G, y * G, 0.2 * G, 0.28 * G); }
  ctx.restore();
}
function shop(ctx, t, a) {                                                     // a low shop front: windows full of screens and chargers (electronics)
  const { x0, x1, y0, y1 } = SHOP; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#131A18'; ctx.fillRect((x0 - 0.15) * G, 16.75 * G, (x1 - x0 + 0.3) * G, (GY - 16.75) * G); ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 2.5; ctx.strokeRect((x0 - 0.15) * G, 16.75 * G, (x1 - x0 + 0.3) * G, (GY - 16.75) * G);
  ctx.fillStyle = hexA(C.blue, 0.14); ctx.fillRect(x0 * G, y0 * G, (x1 - x0) * G, (y1 - y0) * G); ctx.strokeStyle = hexA(C.ink, 0.38); ctx.lineWidth = 2; ctx.strokeRect(x0 * G, y0 * G, (x1 - x0) * G, (y1 - y0) * G);
  for (let i = 0; i < 4; i++) { const x = x0 + 0.18 + i * 0.42, y = y0 + 0.28 + (i % 2) * 0.55, fl = 0.5 + 0.5 * hash(Math.floor(t * 8) + i * 13);   // little screens
    ctx.fillStyle = hexA(C.blueSoft, 0.18 + 0.2 * fl); ctx.fillRect(x * G, y * G, 0.3 * G, 0.22 * G); }
  ctx.restore();
}
function pole(ctx, x, a) {                                                     // utility pole with a crossarm
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = hexA(C.ink, 0.55); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x * G, GY * G); ctx.lineTo(x * G, PTOP * G); ctx.moveTo((x - 0.45) * G, (PTOP + 0.25) * G); ctx.lineTo((x + 0.45) * G, (PTOP + 0.25) * G); ctx.stroke(); ctx.restore();
}
function wires(ctx, a) {                                                       // sagging power lines between the poles (and on toward the hill, fading)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineWidth = 2.2;
  for (const dx of [-0.38, 0.38]) { ctx.strokeStyle = hexA(C.ink, 0.42); ctx.beginPath(); ctx.moveTo((POLES[0] + dx) * G, (PTOP + 0.25) * G); ctx.quadraticCurveTo((POLES[0] + POLES[1]) / 2 * G, (PTOP + 0.95) * G, (POLES[1] + dx) * G, (PTOP + 0.25) * G); ctx.stroke();
    const g = ctx.createLinearGradient(POLES[1] * G, 0, (POLES[1] + 1.6) * G, 0); g.addColorStop(0, hexA(C.ink, 0.42)); g.addColorStop(1, hexA(C.ink, 0)); ctx.strokeStyle = g;
    ctx.beginPath(); ctx.moveTo((POLES[1] + dx) * G, (PTOP + 0.25) * G); ctx.quadraticCurveTo((POLES[1] + 0.9) * G, (PTOP + 0.6) * G, (POLES[1] + 1.7) * G, (PTOP + 0.5) * G); ctx.stroke(); }
  ctx.restore();
}
function car(ctx, x, a) {                                                      // a generic car, engine running (no brand)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; roundRect(ctx, (x - 0.55) * G + 4, (GY - 0.62) * G + 5, 1.1 * G, 0.5 * G, 0.12 * G); ctx.fill();
  ctx.fillStyle = '#18201E'; ctx.beginPath(); ctx.moveTo((x - 0.58) * G, (GY - 0.16) * G); ctx.lineTo((x - 0.58) * G, (GY - 0.5) * G); ctx.lineTo((x - 0.3) * G, (GY - 0.55) * G); ctx.lineTo((x - 0.14) * G, (GY - 0.86) * G); ctx.lineTo((x + 0.3) * G, (GY - 0.86) * G);
  ctx.lineTo((x + 0.46) * G, (GY - 0.55) * G); ctx.lineTo((x + 0.62) * G, (GY - 0.48) * G); ctx.lineTo((x + 0.62) * G, (GY - 0.16) * G); ctx.closePath(); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 2.5; ctx.stroke();
  for (const w of [-0.32, 0.36]) { ctx.fillStyle = '#0B0F0E'; ctx.beginPath(); ctx.arc((x + w) * G, (GY - 0.14) * G, 0.13 * G, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function farm(ctx, a) {                                                        // a dim farmhouse far out of town
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#121917'; ctx.beginPath(); ctx.moveTo(15.0 * G, GY * G); ctx.lineTo(15.0 * G, 18.95 * G); ctx.lineTo(15.75 * G, 18.35 * G); ctx.lineTo(16.5 * G, 18.95 * G); ctx.lineTo(16.5 * G, GY * G); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.36); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
function person(ctx, x, s, a, face, t, hiss, voice, by = GY) {                          // a simple figure holding a handheld radio; its speaker shows hiss (coral) or a clear voice (blue)
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(x * G + 4, by * G + 2, 0.32 * s * G, 0.06 * s * G, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#121917'; ctx.strokeStyle = hexA(C.ink, 0.88); ctx.lineWidth = 3;
  roundRect(ctx, (x - 0.24 * s) * G, (by - 1.36 * s) * G, 0.48 * s * G, 0.86 * s * G, 0.18 * s * G); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo((x - 0.11 * s) * G, (by - 0.52 * s) * G); ctx.lineTo((x - 0.13 * s) * G, by * G); ctx.moveTo((x + 0.11 * s) * G, (by - 0.52 * s) * G); ctx.lineTo((x + 0.13 * s) * G, by * G); ctx.stroke();
  ctx.beginPath(); ctx.arc(x * G, (by - 1.63 * s) * G, 0.21 * s * G, 0, TAU); ctx.fill(); ctx.stroke();
  const rx = x + 0.36 * s * face, ry = by - 1.08 * s;                          // the radio, held up in front
  ctx.beginPath(); ctx.moveTo((x + 0.18 * s * face) * G, (by - 1.0 * s) * G); ctx.lineTo(rx * G, (ry + 0.12 * s) * G); ctx.stroke();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (rx - 0.11 * s) * G, (ry - 0.22 * s) * G, 0.22 * s * G, 0.42 * s * G, 0.05 * s * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.9); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo((rx + 0.05 * s) * G, (ry - 0.22 * s) * G); ctx.lineTo((rx + 0.05 * s) * G, (ry - 0.55 * s) * G); ctx.stroke();
  const sx = rx + 0.2 * s * face, sy = ry - 0.05 * s;
  if (hiss > 0.01) {                                                           // hiss: jagged coral marks flickering out of the speaker
    ctx.strokeStyle = C.coral; ctx.lineWidth = 2.6; const fr = Math.floor(t * 14);
    for (let i = 0; i < 7; i++) { const h = hash(fr * 7 + i * 3.3 + x), an = (-0.95 + 1.9 * hash(fr * 3 + i * 5.1 + x)) , d0 = (0.14 + 0.32 * h) * s, L = 0.16 * s;
      const cx = sx + face * Math.cos(an) * d0, cy = sy + Math.sin(an) * d0; ctx.globalAlpha = a * hiss * (0.45 + 0.55 * hash(fr + i * 9.7));
      ctx.beginPath(); ctx.moveTo((cx - L / 2) * G, cy * G); ctx.lineTo((cx - L / 6) * G, (cy - 0.07 * s) * G); ctx.lineTo((cx + L / 6) * G, (cy + 0.07 * s) * G); ctx.lineTo((cx + L / 2) * G, cy * G); ctx.stroke(); }
  }
  if (voice > 0.01) {                                                          // a clear voice: calm blue arcs
    ctx.strokeStyle = C.blue; ctx.lineWidth = 3.2;
    for (let i = 0; i < 3; i++) { const k = mod(t * 0.9 + i / 3, 1), r = (0.14 + 0.36 * k) * s; ctx.globalAlpha = a * voice * (1 - k);
      ctx.beginPath(); face > 0 ? ctx.arc(rx * G, sy * G, (r + 0.1 * s) * G, -0.7, 0.7) : ctx.arc(rx * G, sy * G, (r + 0.1 * s) * G, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); }
  }
  ctx.restore();
}
function calls(ctx, t, a) {                                                    // the faint call: blue wavefronts spreading down both sides of the hill, equally
  if (a <= 0.01) return; const R = 7.8; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.rect(-2 * G, 4 * G, 22 * G, (GY - 4) * G); ctx.clip();
  const c = [CL[0], CL[1] - 0.8];
  for (let k = 0; k < 6; k++) { const r = mod(t * 1.4 + k * R / 6, R); if (r < 0.5) continue; const al = 0.5 * (1 - r / R) * Math.min(1, (r - 0.5) / 0.6);
    ctx.strokeStyle = hexA(C.blue, al); ctx.lineWidth = 0.09 * G; ctx.setLineDash([0.3 * G, 0.22 * G]);
    ctx.beginPath(); ctx.arc(c[0] * G, c[1] * G, r * G, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); }
  ctx.setLineDash([]); ctx.restore();
}
// man-made noise: coral static marks thrown off by each source (ITU-R P.372-18: engine ignition, power lines, electrical and electronic equipment)
const SRC = [
  { id: 'engine', pts: [[CAR + 0.62, GY - 0.35], [CAR - 0.5, GY - 0.3]], n: 9, rate: 1.1, reach: 1.25, seed: 1.7 },
  { id: 'power', pts: [[3.6, 16.75], [4.6, 16.95], [5.6, 16.8], [POLES[0], 16.4], [POLES[1], 16.4]], n: 5, rate: 0.9, reach: 1.15, seed: 4.1 },
  { id: 'electronics', pts: [[3.75, 17.9], [4.6, 18.4], [3.95, 18.75], [4.85, 17.85]], n: 6, rate: 1.0, reach: 1.15, seed: 8.3 },
  { id: 'farm', pts: [[15.75, 19.4]], n: 4, rate: 0.7, reach: 0.8, seed: 12.9 },
];
function static_(ctx, t, a, boost) {
  if (a <= 0.01) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const s of SRC) {
    const b = boost[s.id] || 0, lv = s.id === 'farm' ? 0.45 : 1;
    for (let p = 0; p < s.pts.length; p++) for (let j = 0; j < s.n; j++) {
      const u = t * s.rate + hash(j * 1.91 + p * 3.7 + s.seed), cyc = Math.floor(u), age = u - cyc, hs = cyc * 13.1 + j * 2.3 + p * 5.9 + s.seed;
      const an = hash(hs) * TAU, d = 0.15 + s.reach * (0.25 + 0.75 * hash(hs + 1.1)) * age, x = s.pts[p][0] + Math.cos(an) * d, y = s.pts[p][1] + Math.sin(an) * d * 0.8;
      if (y > GY - 0.05) continue;
      const al = a * lv * (1 - age) * Math.min(1, age * 6) * (0.55 + 0.45 * b), L = (0.2 + 0.14 * b) * (0.8 + 0.4 * hash(hs + 2.2)), ro = hash(hs + 3.3) * Math.PI;
      ctx.globalAlpha = al; ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4 + 1.2 * b;
      const cx = Math.cos(ro), sn = Math.sin(ro), P = k => [x + cx * L * k, y + sn * L * k], Q = (k, o) => { const q = P(k); return [q[0] - sn * o, q[1] + cx * o]; };
      const p0 = P(-0.5), p1 = Q(-0.17, 0.06), p2 = Q(0.17, -0.06), p3 = P(0.5);
      ctx.beginPath(); ctx.moveTo(p0[0] * G, p0[1] * G); ctx.lineTo(p1[0] * G, p1[1] * G); ctx.lineTo(p2[0] * G, p2[1] * G); ctx.lineTo(p3[0] * G, p3[1] * G); ctx.stroke();
    }
  }
  ctx.restore();
}
function haze(ctx, t, a) {                                                     // the town's raised noise floor: a faint coral haze + flickering static dots over the buildings
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(4.9 * G, 18.0 * G, 0.4 * G, 4.9 * G, 18.0 * G, 3.6 * G); g.addColorStop(0, hexA(C.coral, 0.12)); g.addColorStop(1, hexA(C.coral, 0)); ctx.fillStyle = g; ctx.fillRect(0.5 * G, 13.5 * G, 9 * G, (GY - 13.5) * G);
  const fr = Math.floor(t * 12);
  for (let i = 0; i < 70; i++) { const x = 2.7 + hash(i * 3.3 + fr * 0.71) * 4.7, y = 14.6 + hash(i * 5.7 + fr * 1.37) * (GY - 14.8); ctx.fillStyle = hexA(C.coral, 0.25 + 0.35 * hash(i + fr)); ctx.fillRect(x * G, y * G, 3, 3); }
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (colours stay under the edge-scan threshold)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function earth(ctx, a) {                                                       // ground line + faint map lines beneath
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(6,9,8,0.55)'; ctx.fillRect(-2 * G, GY * G, 22 * G, (40 - GY + 2) * G);
  ctx.lineCap = 'round'; ctx.strokeStyle = hexA(C.ink, 0.06); ctx.lineWidth = 0.16 * G;
  for (const L of [[[-1, 30.6], [5.4, 30.6], [7.0, 32.2], [19, 32.2]], [[16.4, 20], [16.4, 36]], [[-1, 35.4], [8.2, 35.4], [9.8, 37], [19, 37]]]) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.stroke(); }
  ctx.strokeStyle = hexA(C.ink, 0.4); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-2 * G, GY * G); ctx.lineTo(20 * G, GY * G); ctx.stroke();   // 40 % ink: under the scan threshold across the width
  ctx.restore();
}
// ------------------------------------------------------------------ panel: the same call (blue) with the noise around it (coral), downtown vs out of town, on one dB scale
const jit = (x, t, seed) => {                                                  // noise-like ripple in dB, smooth in x and time
  const b = x / 0.07, i = Math.floor(b), f = b - i, tf = t * 9, ti = Math.floor(tf), u = tf - ti;
  const h = (ii, tt) => JIT * (2 * hash(ii * 12.9898 + tt * 78.233 + seed) - 1);
  return lerp(lerp(h(i, ti), h(i + 1, ti), f), lerp(h(i, ti + 1), h(i + 1, ti + 1), f), u);
};
const yOf = (ax, v) => ax - (H0 + Math.max(v, -3.4) * DBU);
function lane(ctx, t, a, ax, F, seed, reveal, ghost) {
  if (a <= 0.01) return; const xe = lerp(LX0, LX1, reveal); if (xe <= LX0 + 0.02) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.strokeStyle = hexA(GREY, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(LX0 * G, ax * G); ctx.lineTo(LX1 * G, ax * G); ctx.stroke();
  if (xe > PX - 0.8) {                                                         // the call: its own spectrum, the same in both lanes
    const sx1 = Math.min(PX + 0.8, xe); ctx.beginPath(); ctx.moveTo((PX - 0.8) * G, ax * G);
    for (let x = PX - 0.8; x <= sx1 + 1e-6; x += 0.02) ctx.lineTo(x * G, Math.min(ax, yOf(ax, SIG - 4.343 * ((x - PX) / SW) ** 2)) * G);
    ctx.lineTo(sx1 * G, ax * G); ctx.closePath(); ctx.fillStyle = hexA(C.blue, 0.75); ctx.fill(); ctx.strokeStyle = C.blue; ctx.lineWidth = 3; ctx.stroke();
  }
  const pts = []; for (let x = LX0; x <= xe + 1e-6; x += 0.035) pts.push([x, yOf(ax, F + jit(x, t, seed))]);
  ctx.beginPath(); ctx.moveTo(LX0 * G, ax * G); for (const [x, y] of pts) ctx.lineTo(x * G, y * G); ctx.lineTo(pts[pts.length - 1][0] * G, ax * G); ctx.closePath(); ctx.fillStyle = hexA(C.coral, 0.4); ctx.fill();
  ctx.beginPath(); pts.forEach(([x, y], k) => k ? ctx.lineTo(x * G, y * G) : ctx.moveTo(x * G, y * G)); ctx.strokeStyle = hexA(C.coral, 0.9); ctx.lineWidth = 3; ctx.stroke();
  ctx.setLineDash([10, 9]); ctx.strokeStyle = hexA(C.coral, 0.75); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(LX0 * G, yOf(ax, F) * G); ctx.lineTo(xe * G, yOf(ax, F) * G); ctx.stroke();
  if (ghost > 0.01) { ctx.globalAlpha = a * ghost * 0.6; ctx.beginPath(); ctx.moveTo(LX0 * G, yOf(ax, 0) * G); ctx.lineTo(xe * G, yOf(ax, 0) * G); ctx.stroke(); }
  ctx.setLineDash([]); ctx.restore();
}
function vbracket(ctx, x, y0, y1, col, a) {                                    // a vertical dimension bracket (floor step)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo((x - 0.15) * G, y0 * G); ctx.lineTo(x * G, y0 * G); ctx.lineTo(x * G, y1 * G); ctx.lineTo((x - 0.15) * G, y1 * G); ctx.stroke(); ctx.restore();
}
function lab(ctx, t, a, cm) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, LP.x0 * G + 5, LP.y0 * G + 8, (LP.x1 - LP.x0) * G, (LP.y1 - LP.y0) * G, 0.3 * G); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
  roundRect(ctx, LP.x0 * G, LP.y0 * G, (LP.x1 - LP.x0) * G, (LP.y1 - LP.y0) * G, 0.3 * G); ctx.fillStyle = 'rgba(10,15,14,0.94)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.4); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  const hd = (FZ === 'B' && t < 1.35) ? 0 : a;                                // header + legend sit outside the frame-zero close-up (B)
  label(ctx, 'what each radio hears', LP.x0 + 0.45, LP.y0 + 0.5, 0.38, GREY, 'left', 'EBold', hd);
  ctx.save(); ctx.globalAlpha *= hd; ctx.fillStyle = C.blue; ctx.fillRect(9.75 * G, (LP.y0 + 0.36) * G, 0.28 * G, 0.28 * G); ctx.fillStyle = hexA(C.coral, 0.9); ctx.fillRect(11.25 * G, (LP.y0 + 0.36) * G, 0.28 * G, 0.28 * G); ctx.restore();
  label(ctx, 'call', 10.15, LP.y0 + 0.5, 0.36, C.blueSoft, 'left', 'EBold', hd); label(ctx, 'noise', 11.65, LP.y0 + 0.5, 0.36, C.coral, 'left', 'EBold', hd);
  const rv = FZ === 'B' && t < 1.35 ? 1 : ease.inOut(inv(9.0, 9.7, t)), cr = cityRise(t), Fc = CITY * cr, ro = ruralOn(t);
  label(ctx, 'downtown', LX0, CA - 2.75, 0.4, GREY, 'left', 'EBold', a * rv);
  lane(ctx, t, a, CA, Fc, 3.1, rv, env(t, T.add - 0.1, T.add + 0.2) * (FZ === 'B' && t < 1.35 ? 0 : 1));
  label(ctx, 'out of town', LX0, RA - 2.75, 0.4, GREY, 'left', 'EBold', a * ro);
  lane(ctx, t, a * ro, RA, 0, 7.7, rv, 0);
  if (FZ === 'B' && t < 1.35) {                                               // frame-zero close-up (B): the lane fades out before the right-side controls (x ≈ 880)
    const wx = sx => cm.x + (sx - 540) / (G * cm.z), g = ctx.createLinearGradient(wx(770) * G, 0, wx(860) * G, 0);
    g.addColorStop(0, 'rgba(10,15,14,0)'); g.addColorStop(1, 'rgba(10,15,14,1)'); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g;
    ctx.fillRect(wx(770) * G, (LP.y0 + 0.05) * G, Math.max(0, (LP.x1 - 0.05 - wx(770)) * G), (LP.y1 - LP.y0 - 0.1) * G); ctx.restore();
  }
  const nb = env(t, T.nine, T.nine + 0.3);                                    // the floor step: about nine times (+9.6 dB, ITU-R P.372-18 Table 1 medians)
  vbracket(ctx, LX1 + 0.35, yOf(CA, 0), yOf(CA, CITY), C.coral, a * Math.max(nb, env(t, T.rises, T.rises + 0.3) * 0.5) * cr);
  tag(ctx, '×9 noise (+9.6 dB)', 10.2, CA - 2.55, 0.4, C.coral, a * nb);
  const callTag = env(t, 9.35, 9.6) * (1 - env(t, T.rises - 0.25, T.rises));
  tag(ctx, 'faint call', PX, CA - 2.55, 0.4, C.blueSoft, a * callTag);
  tag(ctx, 'buried ✗', PX, CA - 2.55, 0.42, C.coral, a * (FZ === 'B' && t < 1.35 ? 0 : env(t, T.rises, T.rises + 0.25)));
  const sm = env(t, T.strong, T.strong + 0.3);                               // the same call strength in both lanes
  if (sm > 0.01) { ctx.save(); ctx.globalAlpha *= a * sm; ctx.setLineDash([9, 8]); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 2.5;
    for (const ax of [CA, RA]) { ctx.beginPath(); ctx.moveTo((PX - 1.5) * G, yOf(ax, SIG) * G); ctx.lineTo((PX + 1.5) * G, yOf(ax, SIG) * G); ctx.stroke(); } ctx.setLineDash([]); ctx.restore(); }
  tag(ctx, 'same call strength', PX + 3.4, yOf(RA, SIG), 0.4, C.blueSoft, a * sm);
  tag(ctx, 'clear ✓', PX, RA - 2.45, 0.42, C.blueSoft, a * ro * env(t, T.grew, T.grew + 0.25));
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, pa = 1 - v, la = labOn(t), st = settle(t);
  const sf = 1 - 0.78 * la, wd = wide(t), cA = FZ === 'A' ? st : 1;           // the caller sits off the frame-zero close-up (A) until the zoom-out
  sky(ctx, fa); hill(ctx, fa);
  calls(ctx, t, fa * sf);
  person(ctx, CL[0], 0.7, fa * sf * cA * (1 - la), 1, t, 0, 0.6, CL[1] + 0.05);
  label(ctx, 'caller', CL[0], CL[1] - 1.55, 0.36, GREY, 'center', 'EBold', fa * pa * sf * cA * (1 - env(t, 4.5, 4.85) * (1 - env(t, 25.95, 26.35))));
  for (const [x, s] of [[0.8, 1.0], [2.3, 0.85]]) tree(ctx, x, s, fa * sf);    // the park
  building(ctx, 2.65, 3.9, 14.6, fa * sf, 0.35, 1); building(ctx, 5.3, 6.4, 13.9, fa * sf, 0.4, 2); building(ctx, 6.3, 7.4, 16.2, fa * sf, 0.3, 3);
  shop(ctx, t, fa * sf);
  haze(ctx, t, fa * sf * (1 - 0.35 * walk(t)));
  pole(ctx, POLES[0], fa * sf); pole(ctx, POLES[1], fa * sf); wires(ctx, fa * sf);
  car(ctx, CAR, fa * sf);
  for (const [x, s] of [[11.1, 0.9], [14.3, 1.05]]) tree(ctx, x, s, fa * sf * wd);
  farm(ctx, fa * sf * wd);
  earth(ctx, fa);
  const boost = { engine: env(t, T.engines, T.engines + 0.2) * (1 - env(t, 5.9, 6.4)) + env(t, T.engines6, T.engines6 + 0.2) * (1 - env(t, 23.2, 23.6)),
    power: env(t, T.power, T.power + 0.2) * (1 - env(t, 6.6, 7.1)) + env(t, T.power6, T.power6 + 0.2) * (1 - env(t, 23.9, 24.3)),
    electronics: env(t, T.electronics, T.electronics + 0.2) * (1 - env(t, 7.4, 7.9)) + env(t, T.electronics6, T.electronics6 + 0.2) * (1 - env(t, 24.6, 25.0)) };
  const lk = env(t, T.leak, T.leak + 0.3) * (1 - env(t, 8.3, 8.8)); for (const k of ['engine', 'power', 'electronics']) boost[k] = Math.max(boost[k], 0.6 * lk);
  static_(ctx, t, fa * sf, boost);
  const x = LDx(t), hissD = 1 - 0.85 * walk(t), voiceD = env(t, 23.7, 24.3);
  person(ctx, x, 1.0, fa * sf, 1, t, hissD, voiceD);
  person(ctx, LR, 1.0, fa * sf * wd, -1, t, 0, 1);
  label(ctx, 'downtown', x, GY + 0.62, 0.4, GREY, 'center', 'EBold', fa * pa * (1 - la) * (1 - env(t, 25.2, 25.5)));   // gone before the CTA pull-back crops it
  label(ctx, 'out of town', LR + 0.35, GY + 0.62, 0.4, GREY, 'right', 'EBold', fa * pa * (1 - la) * wd);
  // hook tags, the sources, payoff (coral / blue only: under the scan threshold)
  const hk = 1 - env(t, 4.4, 4.7);
  tag(ctx, 'lost in hiss ✗', LD0, 17.0, 0.44, C.coral, pa * env(t, T.drowns, T.drowns + 0.25) * hk);
  tag(ctx, 'clear ✓', LR - 0.75, 17.0, 0.44, C.blueSoft, pa * env(t, T.through, T.through + 0.25) * hk * wd);
  const l2 = 1 - env(t, 8.5, 8.8), l6 = 1 - env(t, T.cta - 0.4, T.cta);
  tag(ctx, 'engines', CAR + 0.35, 18.95, 0.42, C.coral, pa * sf * Math.max(env(t, T.engines, T.engines + 0.25) * l2, env(t, T.engines6, T.engines6 + 0.25) * l6));
  tag(ctx, 'power lines', 4.6, 15.25, 0.42, C.coral, pa * sf * Math.max(env(t, T.power, T.power + 0.25) * l2, env(t, T.power6, T.power6 + 0.25) * l6));
  tag(ctx, 'electronics', 2.75, 16.95, 0.42, C.coral, pa * sf * env(t, T.electronics, T.electronics + 0.25) * l2 * (1 - env(t, 21.0, 21.3)));
  tag(ctx, 'radio noise', 6.5, 14.2, 0.44, C.coral, pa * sf * env(t, T.noise2, T.noise2 + 0.25) * l2);
  tag(ctx, '← step away', 3.0, 17.0, 0.42, C.blueSoft, pa * env(t, T.away, T.away + 0.25) * (1 - env(t, 23.6, 23.9)));
  tag(ctx, 'clearer ✓', LD1 + 0.15, 17.0, 0.44, C.blueSoft, pa * env(t, T.electronics6, T.electronics6 + 0.25) * l6);
  // panel
  lab(ctx, t, la * fa, cm);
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


// ------------------------------------------------------------------ screen-space instrument (left of the right-side controls)
// mode 1 (hook to l3): noise around the same call, downtown vs out of town; mode 2 (from l4): ITU-R P.372-18 median man-made noise, city vs rural
function drawInstrument(ctx, t) {
  const A = env(t, 1.3, 1.65) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  const m2 = env(t, 12.75, 13.05), m1 = 1 - m2;
  const head = (txt, src, a) => { if (a <= 0.01) return; ctx.globalAlpha = A * a; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText(txt, 132, 1450); ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450); };
  const bar = (y, f, col) => { roundRect(ctx, X0, y - 9, XW, 18, 9); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill(); if (f > 0) { roundRect(ctx, X0, y - 9, Math.max(8, XW * f), 18, 9); ctx.fillStyle = col; ctx.fill(); } };
  const row = (y, name, ncol, f, bcol, val, vcol) => { ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = ncol; ctx.fillText(name, 132, y); bar(y, f, bcol); ctx.textAlign = 'right'; ctx.font = '25px EBold'; ctx.fillStyle = vcol; ctx.fillText(val, 830, y); };
  const X0 = 345, XW = 250;
  if (m1 > 0.01) {
    head('noise level · same call', t < 4.6 ? 'one call, two places' : 'noise sources: ITU-R P.372-18', m1);
    const fl = 0.86 + 0.08 * Math.sin(t * 5.3) * Math.sin(t * 2.1 + 1) + 0.04 * hash(Math.floor(t * 8));
    row(1494, 'downtown', GREY, fl, C.coral, 'lost in hiss', C.coral);
    row(1546, 'out of town', GREY, 0.1 + 0.02 * hash(Math.floor(t * 8) + 3), C.coral, 'clear ✓', C.blueSoft);
  }
  if (m2 > 0.01) {
    head('median man-made noise', t < 17.4 ? 'Table 1, ITU-R P.372-18' : t < 21.1 ? '0.3–250 MHz: ITU-R P.372-18' : 'falls with distance: ITU-R P.372-18', m2);
    const g1 = env(t, T.city4, T.city4 + 0.5), g2 = env(t, T.rural, T.rural + 0.4), g9 = env(t, T.nine, T.nine + 0.3);
    ctx.globalAlpha = A * m2;
    row(1494, 'city', C.coral, g1, C.coral, g9 > 0.5 ? '≈ 9× (+9.6 dB)' : '', C.coral);
    ctx.globalAlpha = A * m2 * (0.35 + 0.65 * g2);
    row(1546, 'rural', GREY, g2 * 0.11, C.coral, g2 > 0.5 ? '1×' : '', GREY);
  }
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
// candidate A "CITY / HISS" (close on the downtown listener: the faint call arrives into a swarm of coral static)
// vs B "SIGNAL / BURIED" (close on the downtown lane: the blue call under the raised coral noise floor)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['CITY', 'HISS'] : ['SIGNAL', 'BURIED'];
  let sz = big ? 168 : 104; ctx.font = `${sz}px EDisplay`;                   // fit the wider line inside x 100–900
  const wmax = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width); if (wmax > 790) sz = Math.floor(sz * 790 / wmax);
  const c2 = C.coral;
  const line = (s, y, col) => { ctx.font = `${sz}px EDisplay`; ctx.lineWidth = big ? 22 : 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  if (big) { line(l1, 330, C.ink); line(l2, 330 + sz * 1.02, c2); }
  else { line(l1, 366, C.ink); line(l2, 366 + Math.max(84, sz * 0.9), c2); }
  ctx.restore();
}
export function drawFrame(ctx, t, assets) {
  const cm = cam(t);
  drawWorld(ctx, t, cm);
  drawInstrument(ctx, t);
  drawTitle(ctx, 1 - env(t, 0.3, 0.55));
  drawCaptions(ctx, t);
  ctx.fillStyle = hexA(C.ink, 0.5); ctx.font = '22px EMed'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('Illustrative · distances not to scale · generic principle, not a product feature', 96, 1612);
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
  add(0.02, 'chime', 0.1); add(0.05, 'hiss', 0.035, { dur: 4.4 }); add(T.through, 'relay', 0.1);
  add(4.6, 'sweep', 0.05, { dur: 0.7 }); add(T.engines, 'crackle', 0.07, { dur: 0.9 }); add(T.power, 'hum', 0.06, { dur: 1.0 }); add(T.electronics, 'dots', 0.06, { dur: 0.5 });
  add(T.leak, 'crackle', 0.05, { dur: 1.0 }); add(8.8, 'sweep', 0.05, { dur: 0.7 });
  add(T.add, 'click', 0.08); add(T.up, 'click', 0.07); add(T.rises, 'stop', 0.06);
  add(T.nine, 'thunk', 0.08); add(T.rural, 'click', 0.06);
  add(T.strong, 'relay', 0.09); add(T.grew, 'land', 0.07);
  add(20.9, 'sweep', 0.05, { dur: 0.7 }); add(21.2, 'hiss', 0.03, { dur: 2.6 }); add(T.electronics6, 'relay', 0.1);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
