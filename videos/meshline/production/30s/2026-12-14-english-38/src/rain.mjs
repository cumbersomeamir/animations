// Meshline production 30s, batch 2026-12-14-english-38: "Why rain fades a satellite dish but barely touches nearby radio".
// Same Transit-Map world as english-06..37 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: the requested subject (holding a radio
// higher to clear an obstruction) repeats english-28 (raising an antenna clears the Fresnel zone; also 32 repeater on a
// high site and 35 hills). New, same-genre subject: rain attenuation versus frequency. ITU-R P.618-14: absorption and
// scattering by "water and ice droplets in precipitation" are "especially important at frequencies above about 10 GHz".
// ITU-R BO.1659-1: "the 12 GHz band which is widely used for BSS"; 47 CFR 25.202(a)(7): DBS 12.2-12.7 GHz. ITU-R P.838-3
// specific attenuation gamma = k R^alpha: in a 50 mm/h downpour about 2.2 dB/km at 12 GHz vs 0.008 dB/km at 2.4 GHz
// (circular polarisation; over 200x for any rate >= 4 mm/h, either polarisation, anywhere in both bands). Bluetooth 2.4000-2.4835 GHz (NIST
// SP 800-121). Viasat: "Heavy rain and snow can certainly affect service". Lengths are illustrative; the wave lengths in the
// lab panel keep the true 5:1 ratio. No claim that Meshline uses any particular radio, band or range.
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { W, H, C, clamp, lerp, inv, TAU, ease, env, hash, hexA, roundRect, K } from '../../../../education/pilot-01/src/core.mjs';

export const DURATION = 30;
const G = 60, SHEET = { w: 18, h: 40 };
const CAPS = JSON.parse(fs.readFileSync(new URL('../captions.json', import.meta.url)));
CAPS[0].a = Math.max(CAPS[0].a, 0.55);                                       // the frame-zero title words hand over to the first caption
const SCREEN_CY = 1000, CAP_CX = 500;                                      // captions centred in x 100..900 (2026-11-11 brief)
const GREY = '#B5BDB8';
const FZ = process.env.FZ || 'A';                                            // frame-zero candidate (chosen at 160 px; the other is kept reproducible)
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
// ------------------------------------------------------------------ side view: a downpour over a house with a satellite dish (right) and two nearby phones (left); a lab panel below
const GY = 20.3, CB = 12.2;                                                    // ground, cloud base
const SAT = [9.8, 9.8], S0 = [9.95, 10.25];                                     // satellite and where its beam leaves
const DM = [12.35, 17.45];                                                     // dish mount on the roof
const UD = (() => { const dx = S0[0] - DM[0], dy = S0[1] - DM[1], L = Math.hypot(dx, dy); return [dx / L, dy / L]; })();
const DF = [DM[0] + UD[0] * 0.32, DM[1] + UD[1] * 0.32];                       // dish focus (beam end)
const PA = [2.7, 19.75], PB = [6.9, 19.75];                                    // the two phones
const LCTRL = [4.8, 17.4];
const LP = { x0: 0.9, x1: 14.1, y0: 21.2, y1: 28.9 };                          // lab panel: inside 3 km of downpour
const RB0 = 3.1, RB1 = 12.2;                                                   // rain box inside the panel
const LS = 23.6, LL = 26.6, LX0 = 1.75, LX1 = 13.3;                            // lanes: 12 GHz (short) and 2.4 GHz (long)
const LAMS = 0.5, LAML = 2.5, A0 = 0.6;                                        // true 5:1 wavelength ratio (12 GHz 2.5 cm : 2.4 GHz 12.5 cm)
const FS = 0.469, FL = 0.997;                                                  // amplitude after 3 km at 50 mm/h: 6.6 dB and 0.024 dB (ITU-R P.838-3, circular)
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], downpour: 0.31, fade: 0.99, dish: 1.69, nearby: 3.05, barely: 4.03, notices: 4.33,
  rain: 5.69, soaks: 5.87, most: 7.19, freq: 7.77,
  satTV: 9.07, tv: 9.45, twelve: 10.31, ghz12: 10.83, waves3: 11.47, cm25: 11.69, long3: 13.17,
  bt: 14.32, f24: 14.48, ghz24: 15.54, five: 16.74, longer: 17.28,
  downpour5: 18.54, sat5: 19.38, lose: 20.13, over: 20.54, two00: 20.81, more: 21.55,
  so: 22.55, alone: 22.81, wont: 23.11, stop: 23.51, short: 23.85, link: 24.35,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);
const mod = (a, n) => ((a % n) + n) % n;
const labOn = t => env(t, 5.55, 6.05) * (1 - env(t, 22.3, 22.8));
const decS = t => env(t, T.most, T.most + 0.7);                               // the short wave's loss is revealed on "most at high frequencies"
const ampS = (x, t) => { const f = 1 - (1 - FS) * decS(t); return A0 * (x < RB0 ? 1 : Math.pow(f, Math.min(1, (x - RB0) / (RB1 - RB0)))); };
const ampL = (x, t) => A0 * (x < RB0 ? 1 : Math.pow(FL, Math.min(1, (x - RB0) / (RB1 - RB0))));

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 11.6, y: 17.2, z: 1.9 } : { x: 4.8, y: 18.6, z: 1.9 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 9, y: 17.3, z: 1.1 }], [5.3, { x: 9, y: 17.35, z: 1.12 }],        // hook: the dish fades, the phones stay clear
    [6.0, { x: 9, y: 24.6, z: 1.0 }], [8.8, { x: 9, y: 24.55, z: 1.02 }],                          // the lab: rain soaks up radio
    [9.6, { x: 8.4, y: 24.0, z: 1.1 }], [13.9, { x: 8.45, y: 24.05, z: 1.12 }],                    // 12 GHz lane, 2.5 cm
    [14.6, { x: 8.4, y: 26.0, z: 1.1 }], [18.1, { x: 8.45, y: 25.95, z: 1.12 }],                   // 2.4 GHz lane, five times longer
    [18.8, { x: 9, y: 24.6, z: 1.0 }], [22.2, { x: 9, y: 24.55, z: 1.02 }],                        // over 200 times more loss
    [22.9, { x: 9, y: 17.3, z: 1.1 }], [25.2, { x: 9, y: 17.35, z: 1.12 }],                        // payoff: the short nearby link stays clear
    [26.2, { x: 9, y: 17.4, z: 1.05 }], [30, { x: 9, y: 17.5, z: 1.08 }],                           // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function sky(ctx, a) {                                                         // stormy sky tint above the ground
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, 7 * G, 0, GY * G); g.addColorStop(0, 'rgba(20,28,40,0.0)'); g.addColorStop(0.35, 'rgba(20,28,40,0.35)'); g.addColorStop(1, 'rgba(24,32,40,0.5)');
  ctx.fillStyle = g; ctx.fillRect(-2 * G, 7 * G, 22 * G, (GY - 7) * G); ctx.restore();
}
function cloud(ctx, t, a) {                                                    // a heavy rain cloud across the whole sheet
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const puffs = []; for (let i = 0; i < 26; i++) puffs.push([-1 + i * 0.8 + 0.25 * Math.sin(i * 1.7), 11.45 + 0.35 * Math.sin(i * 2.3), 0.75 + 0.35 * hash(i * 3.1)]);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (const [x, y, r] of puffs) { ctx.beginPath(); ctx.arc(x * G + 4, y * G + 7, r * G, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#1B2422'; for (const [x, y, r] of puffs) { ctx.beginPath(); ctx.arc(x * G, y * G, r * G, 0, TAU); ctx.fill(); }
  ctx.fillRect(-2 * G, 11.45 * G, 22 * G, (CB - 11.45) * G);
  ctx.strokeStyle = hexA(GREY, 0.18); ctx.lineWidth = 2; for (const [x, y, r] of puffs) { ctx.beginPath(); ctx.arc(x * G, y * G, r * G, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  ctx.restore();
}
function rain(ctx, t, a, x0, x1, y0, y1, n, seed) {                            // falling streaks (dim, under the edge-scan threshold)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.rect(x0 * G, y0 * G, (x1 - x0) * G, (y1 - y0) * G); ctx.clip();
  const span = y1 - y0 + 0.6; ctx.strokeStyle = hexA(C.blueSoft, 0.34); ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < n; i++) { const x = x0 + hash(i * 1.37 + seed) * (x1 - x0 + 0.6), sp = 9 + 3 * hash(i * 2.9 + seed), y = y0 - 0.5 + mod(hash(i * 7.3 + seed) * span + t * sp, span);
    ctx.moveTo(x * G, y * G); ctx.lineTo((x - 0.07) * G, (y + 0.42) * G); }
  ctx.stroke(); ctx.restore();
}
function satellite(ctx, a) {                                                   // a generic satellite (no brand): body, two panels, a small dish
  if (a <= 0.01) return; const [x, y] = SAT;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x * G, y * G); ctx.rotate(-0.18);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-1.05 * G + 4, -0.17 * G + 6, 2.1 * G, 0.34 * G);
  for (const s of [-1, 1]) { ctx.fillStyle = hexA(C.blue, 0.55); ctx.fillRect(s > 0 ? 0.3 * G : -1.05 * G, -0.17 * G, 0.75 * G, 0.34 * G);
    ctx.strokeStyle = hexA(C.blueSoft, 0.7); ctx.lineWidth = 2; ctx.strokeRect(s > 0 ? 0.3 * G : -1.05 * G, -0.17 * G, 0.75 * G, 0.34 * G);
    for (let k = 1; k < 3; k++) { const xx = (s > 0 ? 0.3 : -1.05) + k * 0.25; ctx.beginPath(); ctx.moveTo(xx * G, -0.17 * G); ctx.lineTo(xx * G, 0.17 * G); ctx.stroke(); } }
  ctx.fillStyle = '#26302D'; roundRect(ctx, -0.27 * G, -0.27 * G, 0.54 * G, 0.54 * G, 0.06 * G); ctx.fill(); ctx.strokeStyle = hexA(GREY, 0.75); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = hexA(GREY, 0.75); ctx.beginPath(); ctx.arc(0.05 * G, 0.42 * G, 0.18 * G, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.restore();
}
function beam(ctx, t, a) {                                                     // the satellite's 12 GHz beam: full above the cloud, fading through the rain
  if (a <= 0.01) return; const N = 48; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const P = k => [lerp(S0[0], DF[0], k), lerp(S0[1], DF[1], k)];
  const amp = y => (y < CB ? 1 : Math.pow(FS, (y - CB) / (DF[1] - CB)));
  ctx.strokeStyle = hexA(C.coral, 0.22); ctx.lineWidth = 0.32 * G; ctx.beginPath(); ctx.moveTo(S0[0] * G, S0[1] * G); ctx.lineTo(DF[0] * G, DF[1] * G); ctx.stroke();
  for (let i = 0; i < N; i++) { const k0 = i / N, k1 = (i + 1) / N, ph = mod(k0 * 9 - t * 1.6, 1); if (ph > 0.55) continue;
    const p0 = P(k0), p1 = P(k1), am = amp(p0[1]); ctx.strokeStyle = hexA(C.coral, 0.25 + 0.75 * am); ctx.lineWidth = (0.06 + 0.1 * am) * G;
    ctx.beginPath(); ctx.moveTo(p0[0] * G, p0[1] * G); ctx.lineTo(p1[0] * G, p1[1] * G); ctx.stroke(); }
  ctx.restore();
}
function house(ctx, t, a, fading) {                                            // a plain house with a dish on the roof (no brand)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.moveTo(10.3 * G + 4, 18.6 * G + 6); ctx.lineTo(10.3 * G + 4, GY * G + 6); ctx.lineTo(13.1 * G + 4, GY * G + 6); ctx.lineTo(13.1 * G + 4, 18.6 * G + 6); ctx.fill();
  ctx.fillStyle = '#121917'; ctx.beginPath(); ctx.moveTo(10.1 * G, 18.6 * G); ctx.lineTo(11.7 * G, 17.4 * G); ctx.lineTo(13.3 * G, 18.6 * G); ctx.lineTo(13.1 * G, 18.6 * G); ctx.lineTo(13.1 * G, GY * G); ctx.lineTo(10.3 * G, GY * G); ctx.lineTo(10.3 * G, 18.6 * G); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.8); ctx.lineWidth = 3; ctx.stroke();
  const fl = fading ? 0.25 + 0.35 * hash(Math.floor(t * 7)) : 0.6; ctx.fillStyle = hexA(fading ? C.coral : C.blueSoft, 0.25 * fl + 0.1); roundRect(ctx, 10.75 * G, 19.05 * G, 0.85 * G, 0.65 * G, 4); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 2; ctx.stroke();
  // dish: pole, bowl facing the satellite, feed arm
  const [x, y] = DM, ang = Math.atan2(UD[1], UD[0]);
  ctx.strokeStyle = hexA(C.ink, 0.85); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x * G, 17.89 * G); ctx.lineTo(x * G, y * G); ctx.stroke();
  ctx.save(); ctx.translate(x * G, y * G); ctx.rotate(ang);
  ctx.fillStyle = '#1C2522'; ctx.beginPath(); ctx.ellipse(0.02 * G, 0, 0.12 * G, 0.5 * G, 0, -Math.PI / 2, Math.PI / 2, true); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.9); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(0.02 * G, 0, 0.12 * G, 0.5 * G, 0, -Math.PI / 2, Math.PI / 2, true); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0.42 * G); ctx.lineTo(0.32 * G, 0); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0.32 * G, 0, 0.05 * G, 0, TAU); ctx.fill();
  ctx.restore(); ctx.restore();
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
const qpt = (A, Cc, B, k) => [(1 - k) * (1 - k) * A[0] + 2 * (1 - k) * k * Cc[0] + k * k * B[0], (1 - k) * (1 - k) * A[1] + 2 * (1 - k) * k * Cc[1] + k * k * B[1]];
function phoneLink(ctx, t, a, boost) {                                         // the nearby 2.4 GHz link: steady through the rain
  if (a <= 0.01) return; const A = [PA[0], PA[1] - 0.6], B = [PB[0], PB[1] - 0.6], N = 40;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.strokeStyle = hexA(C.blue, 0.35); ctx.lineWidth = (0.22 + 0.1 * boost) * G; ctx.beginPath(); for (let i = 0; i <= N; i++) { const p = qpt(A, LCTRL, B, i / N); i ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G); } ctx.stroke();
  for (let i = 0; i < N; i++) { const k0 = i / N, ph = mod(k0 * 6 - t * 1.3, 1), ph2 = mod(k0 * 6 + t * 1.3 + 0.5, 1); if (ph > 0.4 && ph2 > 0.25) continue;
    const p0 = qpt(A, LCTRL, B, k0), p1 = qpt(A, LCTRL, B, (i + 1) / N); ctx.strokeStyle = C.blue; ctx.lineWidth = (0.12 + 0.04 * boost) * G; ctx.beginPath(); ctx.moveTo(p0[0] * G, p0[1] * G); ctx.lineTo(p1[0] * G, p1[1] * G); ctx.stroke(); }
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
  for (const L of [[[-1, 29.6], [5.4, 29.6], [7.0, 31.2], [19, 31.2]], [[16.4, 20], [16.4, 36]], [[-1, 35.4], [8.2, 35.4], [9.8, 37], [19, 37]]]) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.stroke(); }
  ctx.strokeStyle = hexA(C.ink, 0.4); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-2 * G, GY * G); ctx.lineTo(20 * G, GY * G); ctx.stroke();   // 40 % ink: stays under the scan threshold across the width, even with rain over it
  ctx.restore();
}
// ------------------------------------------------------------------ lab panel: two waves through 3 km of downpour, wave lengths in true 5:1 ratio
function wave(ctx, y0, lam, ampF, t, a, col, w, head) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const v = 1.6, x1 = Math.min(LX1, head); if (x1 <= LX0 + 0.02) { ctx.restore(); return; }
  const path = (dx, dy) => { ctx.beginPath(); for (let x = LX0; x <= x1 + 1e-6; x += 0.02) { const y = y0 + ampF(x, t) * Math.sin(TAU * (x - v * t) / lam); x === LX0 ? ctx.moveTo(x * G + dx, y * G + dy) : ctx.lineTo(x * G + dx, y * G + dy); } };
  path(3, 5); ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = w * G; ctx.stroke();
  path(0, 0); ctx.strokeStyle = col; ctx.lineWidth = w * G; ctx.stroke();
  ctx.restore();
}
function drops(ctx, t, a) {                                                    // raindrops falling through the box (small, like real drops next to the waves)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.rect(RB0 * G, (LP.y0 + 0.9) * G, (RB1 - RB0) * G, (LP.y1 - LP.y0 - 1.3) * G); ctx.clip();
  const y0 = LP.y0 + 0.9, span = LP.y1 - LP.y0 - 0.9;
  for (let i = 0; i < 120; i++) { const x = RB0 + hash(i * 3.71) * (RB1 - RB0), y = y0 + mod(hash(i * 5.13) * span + t * (2.2 + hash(i) * 0.8), span), r = 0.05 + 0.04 * hash(i * 9.1);
    ctx.fillStyle = hexA(C.blueSoft, 0.45); ctx.beginPath(); ctx.moveTo(x * G, (y - 2.2 * r) * G); ctx.quadraticCurveTo((x + r) * G, (y - 0.2 * r) * G, x * G, (y + r) * G); ctx.quadraticCurveTo((x - r) * G, (y - 0.2 * r) * G, x * G, (y - 2.2 * r) * G); ctx.fill(); }
  ctx.restore();
}
function hits(ctx, t, a, y0, every, alpha) {                                   // drops soaking up / scattering the wave: small flashes along the lane
  if (a <= 0.01) return; const n = Math.floor(t / every);
  ctx.save(); ctx.globalAlpha *= a * alpha;
  for (let j = 0; j < 5; j++) { const id = n - j, t0 = id * every, k = (t - t0) / 0.45; if (k < 0 || k > 1) continue;
    const x = RB0 + 0.3 + hash(id * 1.93 + y0) * (RB1 - RB0 - 0.6), y = y0 + (hash(id * 4.1 + y0) - 0.5) * 0.6;
    ctx.strokeStyle = hexA(C.coral, 1 - k); ctx.lineWidth = 2.5;
    for (let i = 0; i < 5; i++) { const an = i / 5 * TAU + id, d0 = (0.08 + k * 0.32) * G, d1 = d0 + 0.1 * G; ctx.beginPath(); ctx.moveTo(x * G + Math.cos(an) * d0, y * G + Math.sin(an) * d0); ctx.lineTo(x * G + Math.cos(an) * d1, y * G + Math.sin(an) * d1); ctx.stroke(); } }
  ctx.restore();
}
function bracket(ctx, x0, x1, y, dir, col, a, txt, ty) {                      // a dimension bracket with its label
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0 * G, (y + 0.18 * dir) * G); ctx.lineTo(x0 * G, y * G); ctx.lineTo(x1 * G, y * G); ctx.lineTo(x1 * G, (y + 0.18 * dir) * G); ctx.stroke(); ctx.restore();
  if (txt) tag(ctx, txt, (x0 + x1) / 2, ty, 0.4, col, a);
}
function lab(ctx, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, LP.x0 * G + 5, LP.y0 * G + 8, (LP.x1 - LP.x0) * G, (LP.y1 - LP.y0) * G, 0.3 * G); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
  roundRect(ctx, LP.x0 * G, LP.y0 * G, (LP.x1 - LP.x0) * G, (LP.y1 - LP.y0) * G, 0.3 * G); ctx.fillStyle = 'rgba(10,15,14,0.94)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.4); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = hexA(C.blue, 0.06); ctx.fillRect(RB0 * G, (LP.y0 + 0.9) * G, (RB1 - RB0) * G, (LP.y1 - LP.y0 - 1.3) * G);
  ctx.setLineDash([8, 10]); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.strokeRect(RB0 * G, (LP.y0 + 0.9) * G, (RB1 - RB0) * G, (LP.y1 - LP.y0 - 1.3) * G); ctx.setLineDash([]);
  ctx.restore();
  label(ctx, 'inside 3 km of downpour (50 mm/h)', LP.x0 + 0.45, LP.y0 + 0.5, 0.38, GREY, 'left', 'EBold', a);
  drops(ctx, t, a);
  const head = lerp(LX0, LX1 + 0.1, ease.inOut(inv(5.85, 7.0, t)));
  const fS = env(t, T.tv - 0.15, T.tv + 0.2), fL = env(t, T.f24 - 0.15, T.f24 + 0.2), l3 = env(t, 9.3, 9.6) * (1 - env(t, 14.0, 14.4)), l4 = env(t, 14.3, 14.6) * (1 - env(t, 18.1, 18.5));
  wave(ctx, LS, LAMS, ampS, t, a * (1 - 0.55 * l4), C.coral, 0.07, head);
  wave(ctx, LL, LAML, ampL, t, a * (1 - 0.55 * l3), C.blue, 0.1, head);
  hits(ctx, t, a * env(t, 6.3, 6.8), LS, 0.11, 0.5 + 0.5 * decS(t)); hits(ctx, t, a * env(t, 6.3, 6.8), LL, 1.7, 0.35);
  for (const [y, c] of [[LS, C.coral], [LL, C.blue]]) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(LX0 * G, y * G, 0.13 * G, 0, TAU); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(LX1 * G, y * G, 0.16 * G, 0, TAU); ctx.stroke(); ctx.restore(); }
  label(ctx, '12 GHz · satellite TV', LX0 - 0.2, LS - 1.25, 0.42, C.coral, 'left', 'EBold', a * Math.max(fS, 0));
  label(ctx, '2.4 GHz · Bluetooth', LX0 - 0.2, LL - 1.25, 0.42, C.blueSoft, 'left', 'EBold', a * Math.max(fL, 0));
  const BX = 5.0, BXS = 8.4, l4b = 1 - env(t, 18.2, 18.5);              // the long bracket and 5x ticks belong to line 4
  bracket(ctx, BXS, BXS + LAMS, LS - 0.85, 1, C.coral, a * env(t, T.cm25, T.cm25 + 0.25), '2.5 cm', LS - 1.35);
  bracket(ctx, BX, BX + LAML, LL + 0.85, -1, C.blueSoft, a * env(t, T.ghz24, T.ghz24 + 0.25) * l4b, '12.5 cm', LL + 1.4);
  const f5 = a * env(t, T.five, T.five + 0.3) * l4b;
  if (f5 > 0.01) { ctx.save(); ctx.globalAlpha *= f5; ctx.strokeStyle = C.coral; ctx.lineWidth = 3; for (let i = 0; i <= 5; i++) { const x = BX + i * LAMS; ctx.beginPath(); ctx.moveTo(x * G, (LL + 0.65) * G); ctx.lineTo(x * G, (LL + 0.85) * G); ctx.stroke(); } ctx.restore(); tag(ctx, '5× longer', BX + LAML + 1.25, LL + 0.85, 0.4, C.coral, f5); }
  const lo = a * env(t, T.lose, T.lose + 0.25);
  tag(ctx, '−6.6 dB', 11.3, LS + 0.95, 0.42, C.coral, lo); tag(ctx, '−0.02 dB', 11.3, LL + 1.0, 0.42, C.blueSoft, lo);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, pa = 1 - v, la = labOn(t);
  const settle = env(t, 1.0, 1.35), sf = 1 - 0.78 * la;                     // the storm foreground dims while the lab panel is the subject                                            // things that would cross x 880 during the frame-zero zoom-out appear after it
  sky(ctx, fa);
  beam(ctx, t, fa);
  cloud(ctx, t, fa);
  satellite(ctx, fa * settle);
  label(ctx, 'satellite', SAT[0] + 1.2, SAT[1] + 0.05, 0.36, GREY, 'left', 'EBold', fa * pa * settle);
  rain(ctx, t, fa, -1, 19, CB - 0.1, GY, 190, 0.3);
  earth(ctx, fa);
  house(ctx, t, fa * sf * (FZ === 'B' ? settle : 1), true);
  const ph = FZ === 'A' ? settle : 1;                                           // in candidate A the phones sit at the frame edge until the zoom-out
  phone(ctx, PA, 1.0, fa * ph * sf, 0.8); phone(ctx, PB, 1.0, fa * ph * sf, 0.8);
  phoneLink(ctx, t, fa * ph * sf, env(t, T.barely, T.barely + 0.3) * (1 - env(t, 5.2, 5.5)) + env(t, T.short, T.short + 0.3));
  label(ctx, 'satellite dish', 11.7, GY + 0.62, 0.4, GREY, 'center', 'EBold', fa * pa * sf * (FZ === 'B' ? settle : 1));
  label(ctx, 'nearby phones', (PA[0] + PB[0]) / 2, GY + 0.62, 0.4, GREY, 'center', 'EBold', fa * pa * sf * (FZ === 'A' ? settle : 1));
  // hook + payoff tags (coral / blue only: under the scan threshold)
  const hk = 1 - env(t, 5.3, 5.6), po = env(t, 22.9, 23.2) * (1 - env(t, T.cta - 0.4, T.cta));
  tag(ctx, 'fading', 13.0, 14.6, 0.44, C.coral, pa * Math.max(env(t, T.fade, T.fade + 0.25) * hk, po));
  tag(ctx, 'clear ✓', LCTRL[0], 16.75, 0.44, C.blueSoft, pa * env(t, T.barely, T.barely + 0.25) * hk);
  tag(ctx, '100 m of downpour: < 0.001 dB ✓', LCTRL[0] + 0.4, 16.75, 0.4, C.blueSoft, pa * env(t, T.short, T.short + 0.25) * (1 - env(t, T.cta - 0.4, T.cta)));
  // lab
  lab(ctx, t, la * fa);
  const lt = (1 - env(t, 9.0, 9.3)) * env(t, 5.95, 6.2);
  tag(ctx, 'rain absorbs + scatters', 7.4, LL + 1.3, 0.42, C.blueSoft, la * pa * lt * (1 - env(t, T.most - 0.1, T.most + 0.1)));
  tag(ctx, 'higher frequency, more loss', 7.4, LL + 1.3, 0.42, C.coral, la * pa * lt * env(t, T.most, T.most + 0.2));
  tag(ctx, 'over 200× more loss per km', 6.4, LL + 1.3, 0.44, C.coral, la * pa * env(t, T.two00, T.two00 + 0.25));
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
// mode 1 (hook, l2): the dish vs the phones in the downpour; mode 2 (from l3): rain loss per km at 50 mm/h (ITU-R P.838-3)
function drawInstrument(ctx, t) {
  const A = env(t, 1.3, 1.65) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  const m2 = env(t, 8.85, 9.15), m1 = 1 - m2;
  const head = (txt, src, a) => { if (a <= 0.01) return; ctx.globalAlpha = A * a; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText(txt, 132, 1450); ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450); };
  const bar = (y, f, col) => { roundRect(ctx, X0, y - 9, XW, 18, 9); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill(); if (f > 0) { roundRect(ctx, X0, y - 9, Math.max(8, XW * f), 18, 9); ctx.fillStyle = col; ctx.fill(); } };
  const row = (y, name, ncol, f, bcol, val, vcol) => { ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = ncol; ctx.fillText(name, 132, y); bar(y, f, bcol); ctx.textAlign = 'right'; ctx.font = '25px EBold'; ctx.fillStyle = vcol; ctx.fillText(val, 830, y); };
  const X0 = 345, XW = 250;
  if (m1 > 0.01) {
    head('in the downpour', t < 5.6 ? 'rain affects satellite service: Viasat' : 'absorbed + scattered: ITU-R P.618', m1);
    const sig = 0.42 + 0.12 * Math.sin(t * 3.1) * Math.sin(t * 1.7 + 1) - 0.06 * hash(Math.floor(t * 6));
    row(1494, 'satellite dish', GREY, sig, C.coral, 'fading', C.coral);
    row(1546, 'nearby phones', GREY, 0.97, C.blue, 'clear ✓', C.blueSoft);
  }
  if (m2 > 0.01) {
    head('loss per km · 50 mm/h', t < 14.2 ? 'sat TV 12.2–12.7 GHz: 47 CFR 25.202' : t < 18.3 ? 'Bluetooth 2.400–2.4835 GHz: NIST' : t < 22.4 ? 'loss per km: ITU-R P.838-3' : '100 m: < 0.001 dB (ITU-R P.838-3)', m2);
    const g1 = env(t, T.twelve, T.twelve + 0.5), g2 = env(t, T.f24, T.f24 + 0.4);
    ctx.globalAlpha = A * m2;
    row(1494, '12 GHz', C.coral, g1, C.coral, g1 > 0.5 ? '≈ 2.2 dB/km' : '', C.coral);
    ctx.globalAlpha = A * m2 * (0.35 + 0.65 * g2);
    row(1546, '2.4 GHz', C.blueSoft, g2 * 0.0036, C.blue, g2 > 0.5 ? '≈ 0.008 dB/km' : '', C.blueSoft);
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
// candidate A "RAIN / FADE" (close on the dish: its coral beam fading through the downpour)
// vs B "STILL / CLEAR" (close on the two nearby phones: their blue link steady in the same downpour)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['RAIN', 'FADE'] : ['STILL', 'CLEAR'];
  let sz = big ? 168 : 104; ctx.font = `${sz}px EDisplay`;                   // fit the wider line inside x 100–900
  const wmax = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width); if (wmax > 790) sz = Math.floor(sz * 790 / wmax);
  const c2 = FZ === 'A' ? C.coral : C.blueSoft;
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
  add(0.02, 'chime', 0.1); add(0.05, 'rain', 0.05, { dur: 5.4 }); add(T.fade, 'sweep', 0.05, { dur: 0.8 }); add(T.barely, 'relay', 0.1);
  add(5.75, 'sweep', 0.05, { dur: 0.7 }); add(T.soaks + 0.3, 'fizz', 0.06); add(T.most, 'stop', 0.06);
  add(T.twelve, 'click', 0.08); add(T.cm25, 'dots', 0.07, { dur: 0.5 });
  add(T.f24, 'click', 0.08); add(T.ghz24, 'dots', 0.06, { dur: 0.5 }); add(T.five, 'thunk', 0.08);
  add(T.lose, 'land', 0.08); add(T.two00, 'relay', 0.11);
  add(22.6, 'sweep', 0.05, { dur: 0.7 }); add(22.6, 'rain', 0.04, { dur: 3.0 }); add(T.short, 'relay', 0.1);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
