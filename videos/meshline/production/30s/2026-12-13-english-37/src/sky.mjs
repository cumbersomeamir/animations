// Meshline production 30s, batch 2026-12-13-english-37: "Why a faraway AM station comes in after dark".
// Same Transit-Map world as english-06..36 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: the requested subject (a signal reaching a
// street around a corner by diffraction) repeats english-28 (knife-edge diffraction over an edge) and was already swapped
// once (english-29). New, same-genre subject: sky-wave propagation. NOAA "Learning Lesson: AM in the PM": by day "the
// distance the AM radio signal travels is the distance the ground wave travels"; the D-Layer "does absorb AM radio
// signals"; "At night, the D-Layer disappears, and the transmitted signal can then bounce off the ionosphere and return
// back to the Earth"; "AM radio signals can travel many 100s of miles at night". NOAA SWPC: the ionosphere is made by solar
// EUV and x-rays and "reflects and modifies radio waves"; the night side has "much less ionization". 47 CFR 73.14: a
// secondary service area is "served by the skywave"; the AM band is 535 to 1705 kHz. Side view, heights and distances are
// illustrative. No claim that Meshline uses AM, the ionosphere or any radio band or range.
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
// ------------------------------------------------------------------ side view: a curved ground, the low D layer, the higher ionosphere, a station and you far away
const R = 60, GB = 19.3, EC = [9, GB + R];                                              // the ground is an arc of a big circle (gentle curvature)
const gy = x => EC[1] - Math.sqrt(R * R - (x - 9) * (x - 9));
const RD0 = R + 4.0, RD1 = R + 4.8, RF0 = R + 9.6, RF1 = R + 10.4;              // D layer band and the higher (reflecting) layers
const layerY = (r, x) => EC[1] - Math.sqrt(r * r - (x - 9) * (x - 9));
const TXX = 2.7, TX = [TXX, gy(TXX)], TT = [TXX, gy(TXX) - 2.8];               // the AM station's mast and its top
const RXX = 13.3, KR = 1.05, RX = [RXX, gy(RXX)], RXT = [RXX + 0.23 * KR, gy(RXX) - 1.25 * KR - 0.7 * KR];   // your radio and its antenna tip
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], dark: 0.49, station: 1.35, plays: 1.75, noon: 2.89, gone: 3.51,
  day: 4.69, am: 5.21, hug: 6.33, ground: 6.73,
  up: 8.48, absorbed: 8.94, low: 9.24, iono: 9.98, dlayer: 11.36,
  sunlight: 12.80, layer: 13.84, fades: 14.06, night: 14.84,
  bounce: 16.32, iono2: 17.40, landing: 18.50, hundreds: 18.80, miles: 19.50,
  tryit: 20.96, scan: 21.56, dial: 22.24, dark2: 23.12, faraway: 23.68, stations: 24.14,
  cta: 25.61,
};
const dayK = t => Math.max(FZ === 'A' ? 1 - env(t, 0.35, 0.9) : 0, env(t, 2.55, 3.15) * (1 - env(t, 13.7, 14.8)));   // 1 = daytime (D layer present)
const heard = t => dayK(t) < 0.5;
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);
const mod = (a, n) => ((a % n) + n) % n;
const talk = t => 1 - env(t, 25.2, 25.6);                                       // the station's programme until the CTA
function hitR(a, b, r) {                                                       // first point on segment a->b at distance r from the Earth's centre (bisection)
  const f = k => Math.hypot(lerp(a[0], b[0], k) - EC[0], lerp(a[1], b[1], k) - EC[1]) - r; let lo = 0, hi = 1;
  if (f(lo) * f(hi) > 0) return null; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2;
}
const mkRay = (mx, land) => { const M = [mx, layerY(RF0, mx)]; const L = land || [2 * mx - TT[0], gy(2 * mx - TT[0])]; return [TT, M, L]; };
const KEY = mkRay((TT[0] + RXT[0]) / 2, RXT);                                  // the sky wave that comes down at your radio
const RAYS = [mkRay(5.6), mkRay(6.9), KEY];                                    // two more that land nearer
const absorbAt = ray => { const k = hitR(ray[0], ray[1], (RD0 + RD1) / 2); return [lerp(ray[0][0], ray[1][0], k), lerp(ray[0][1], ray[1][1], k)]; };

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 10.2, y: 17.4, z: 1.4 } : { x: 9.1, y: 15.3, z: 1.2 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 9, y: 17.0, z: 1.0 }], [4.3, { x: 9, y: 17.05, z: 1.02 }],      // hook: heard after dark, gone at noon
    [4.9, { x: 9, y: 17.0, z: 1.0 }], [7.5, { x: 9, y: 17.05, z: 1.02 }],                          // ground wave by day
    [8.2, { x: 6.8, y: 15.9, z: 1.35 }], [12.1, { x: 6.85, y: 15.95, z: 1.38 }],                   // signals heading up are absorbed in the D layer
    [12.9, { x: 9, y: 17.0, z: 1.0 }], [15.4, { x: 9, y: 17.05, z: 1.02 }],                        // sunset: the D layer fades
    [16.0, { x: 9, y: 16.9, z: 1.0 }], [20.5, { x: 9, y: 16.95, z: 1.03 }],                        // the bounce, hundreds of miles
    [21.2, { x: 9, y: 17.6, z: 1.0 }], [25.2, { x: 9, y: 17.65, z: 1.02 }],                        // scan the AM dial after dark
    [26.2, { x: 9, y: 17.4, z: 1.0 }], [30, { x: 9, y: 17.5, z: 1.03 }],                           // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
const arcBand = (ctx, r0, r1) => { ctx.beginPath(); ctx.arc(EC[0] * G, EC[1] * G, r1 * G, Math.PI * 1.25, Math.PI * 1.75); ctx.arc(EC[0] * G, EC[1] * G, r0 * G, Math.PI * 1.75, Math.PI * 1.25, true); ctx.closePath(); };
function sky(ctx, t, a) {                                                      // day tint vs night tint + stars, above the ground
  const d = dayK(t); ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.rect(-3 * G, -3 * G, 24 * G, 46 * G); ctx.arc(EC[0] * G, EC[1] * G, R * G, 0, TAU, true); ctx.clip();
  ctx.fillStyle = hexA('#F2D49A', 0.07 * d); ctx.fillRect(-3 * G, -3 * G, 24 * G, 22 * G);
  ctx.fillStyle = hexA('#0B1236', 0.42 * (1 - d)); ctx.fillRect(-3 * G, -3 * G, 24 * G, 22 * G);
  for (let i = 0; i < 70; i++) { const x = hash(i * 3.3) * 18, y = 1 + hash(i * 5.9) * 17.5, tw = 0.6 + 0.4 * Math.sin(t * 2 + i); if (y > gy(x) - 0.4) continue;
    ctx.fillStyle = hexA(C.ink, (1 - d) * 0.5 * tw); ctx.beginPath(); ctx.arc(x * G, y * G, (0.025 + 0.03 * hash(i)) * G, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function earth(ctx, a) {                                                       // the ground: an arc with faint map lines beneath
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(EC[0] * G, EC[1] * G, R * G, 0, TAU); ctx.fillStyle = 'rgba(6,9,8,0.55)'; ctx.fill();
  ctx.clip(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lines = [[[-1, 22.6], [5.4, 22.6], [7.0, 24.2], [19, 24.2]], [[16.4, 17], [16.4, 30]], [[-1, 28.4], [8.2, 28.4], [9.8, 30], [19, 30]], [[1.6, 17], [1.6, 21], [-1, 22.4]]];
  for (const L of lines) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.strokeStyle = hexA(C.ink, 0.06); ctx.lineWidth = 0.16 * G; ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(EC[0] * G, EC[1] * G, R * G, Math.PI * 1.3, Math.PI * 1.7); ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();   // dim enough to stay under the right-edge scan threshold
}
function layers(ctx, t, a, hotD) {                                             // D layer (coral, only by day) and the higher reflecting layers (blue)
  const d = dayK(t); ctx.save(); ctx.globalAlpha *= a;
  arcBand(ctx, RF0, RF1); const gF = ctx.createLinearGradient(0, layerY(RF1, 9) * G, 0, layerY(RF0, 9) * G); gF.addColorStop(0, hexA(C.blue, 0.1)); gF.addColorStop(1, hexA(C.blue, 0.3)); ctx.fillStyle = gF; ctx.fill();
  ctx.strokeStyle = hexA(C.blueSoft, 0.55); ctx.lineWidth = 2; ctx.stroke();
  if (d > 0.01) { ctx.globalAlpha *= d; arcBand(ctx, RD0, RD1); ctx.fillStyle = hexA(C.coral, 0.22 + 0.18 * hotD); ctx.fill(); ctx.strokeStyle = hexA(C.coral, 0.55 + 0.4 * hotD); ctx.lineWidth = 2 + 2 * hotD; ctx.stroke();
    ctx.setLineDash([6, 10]); ctx.strokeStyle = hexA(C.coral, 0.35); ctx.beginPath(); ctx.arc(EC[0] * G, EC[1] * G, (RD0 + RD1) / 2 * G, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
function sunMoon(ctx, t, a) {                                                  // the sun rises/sets at the left horizon; the moon at night
  const d = dayK(t), up = [1.25, 7.6], down = [0.4, gy(0.4) + 1.0], k = ease.inOut(d), P = [lerp(down[0], up[0], k), lerp(down[1], up[1], k)];
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(-3 * G, -3 * G, 24 * G, 46 * G); ctx.arc(EC[0] * G, EC[1] * G, R * G, 0, TAU, true); ctx.clip();
  if (d > 0.01) { const g = ctx.createRadialGradient(P[0] * G, P[1] * G, 0, P[0] * G, P[1] * G, 1.1 * G); g.addColorStop(0, hexA('#FFC86B', 0.5 * d)); g.addColorStop(1, hexA('#FFC86B', 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P[0] * G, P[1] * G, 1.1 * G, 0, TAU); ctx.fill();
    ctx.fillStyle = hexA('#FFD27E', d); ctx.beginPath(); ctx.arc(P[0] * G, P[1] * G, 0.38 * G, 0, TAU); ctx.fill(); }
  const m = 1 - d; if (m > 0.01) { ctx.globalAlpha *= m; ctx.fillStyle = hexA(C.ink, 0.9); ctx.beginPath(); ctx.arc(up[0] * G, up[1] * G, 0.34 * G, 0, TAU); ctx.fill(); ctx.fillStyle = '#121A2E'; ctx.beginPath(); ctx.arc((up[0] + 0.16) * G, (up[1] - 0.08) * G, 0.3 * G, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function mast(ctx, t, a) {                                                     // a generic lattice mast (no brand) with a blinking top light
  if (a <= 0.01) return; const [x, y] = TX, h = TX[1] - TT[1], w = 0.42;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo((x - w) * G, y * G); ctx.lineTo(x * G, TT[1] * G); ctx.lineTo((x + w) * G, y * G); ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = hexA(C.ink, 0.6); for (let i = 1; i < 6; i++) { const k = i / 6, yy = y - h * k, ww = w * (1 - k); ctx.beginPath(); ctx.moveTo((x - ww) * G, yy * G); ctx.lineTo((x + ww) * G, yy * G); ctx.stroke(); }
  ctx.fillStyle = hexA(C.coral, 0.5 + 0.5 * (Math.sin(t * 5) > 0 ? 1 : 0)); ctx.beginPath(); ctx.arc(x * G, (TT[1] - 0.1) * G, 0.11 * G, 0, TAU); ctx.fill();
  ctx.restore();
}
function radioK(ctx, base, k, a, lit = 0) {                                    // a generic radio (no brand), scaled; bottom centre at base
  if (a <= 0.01) return; const [x, y] = base, w = 0.75 * k, h = 1.25 * k;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (x - w / 2) * G + 4, (y - h) * G + 6, w * G, h * G, 0.1 * k * G); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.07 * k * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo((x + 0.23 * k) * G, (y - h) * G); ctx.lineTo((x + 0.23 * k) * G, (y - h - 0.7 * k) * G); ctx.stroke();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (x - w / 2) * G, (y - h) * G, w * G, h * G, 0.1 * k * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.75); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = hexA(C.blueSoft, 0.3 + 0.5 * lit); roundRect(ctx, (x - 0.24 * k) * G, (y - h + 0.18 * k) * G, 0.48 * k * G, 0.3 * k * G, 0.05 * k * G); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; for (let j = 0; j < 3; j++) { const yy = y - h + (0.68 + j * 0.15) * k; ctx.beginPath(); ctx.moveTo((x - 0.22 * k) * G, yy * G); ctx.lineTo((x + 0.22 * k) * G, yy * G); ctx.stroke(); }
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function speaker(ctx, S, st, t, a) {                                           // speaker glyph facing left + what comes out ('voice' | 'static' | 'idle')
  if (a <= 0.01) return; const [x, y] = S;
  ctx.save(); ctx.globalAlpha *= a;
  const shape = (dx, dy) => { ctx.beginPath(); ctx.moveTo((x + 0.42) * G + dx, (y - 0.5) * G + dy); ctx.lineTo((x + 0.42) * G + dx, (y + 0.5) * G + dy); ctx.lineTo((x + 0.12) * G + dx, (y + 0.24) * G + dy); ctx.lineTo((x - 0.12) * G + dx, (y + 0.24) * G + dy); ctx.lineTo((x - 0.12) * G + dx, (y - 0.24) * G + dy); ctx.lineTo((x + 0.12) * G + dx, (y - 0.24) * G + dy); ctx.closePath(); };
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; shape(3, 5); ctx.fill(); ctx.fillStyle = C.ink; shape(0, 0); ctx.fill();
  ctx.lineCap = 'round';
  if (st === 'voice') for (let i = 0; i < 3; i++) { const ph = mod(t * 1.8 + i / 3, 1); ctx.strokeStyle = hexA(C.blue, 1 - ph); ctx.lineWidth = 0.11 * G; ctx.beginPath(); ctx.arc((x - 0.2) * G, y * G, (0.35 + 0.9 * ph) * G, 0.72 * Math.PI, 1.28 * Math.PI); ctx.stroke(); }
  if (st === 'static') { ctx.strokeStyle = C.coral; ctx.lineWidth = 0.07 * G; for (let i = 0; i < 4; i++) { const yy = y + (i - 1.5) * 0.28, x0 = x - 0.45 - hash(Math.floor(t * 9) + i) * 0.25; ctx.beginPath(); ctx.moveTo(x0 * G, yy * G); ctx.lineTo((x0 - 0.16) * G, (yy - 0.1) * G); ctx.lineTo((x0 - 0.32) * G, (yy + 0.08) * G); ctx.lineTo((x0 - 0.48) * G, (yy - 0.06) * G); ctx.stroke(); } }
  ctx.restore();
}
function groundWave(ctx, t, a) {                                               // ripples hugging the ground from the mast's foot, dying out before you
  if (a <= 0.01) return; ctx.save();
  ctx.beginPath(); ctx.arc(EC[0] * G, EC[1] * G, (R + 1.9) * G, 0, TAU); ctx.arc(EC[0] * G, EC[1] * G, R * G, 0, TAU, true); ctx.clip('evenodd');
  const per = 0.5, v = 3.2, RMAX = 7.4;
  for (let n = 0; n < 30; n++) { const t0 = Math.floor(t / per) * per - n * per, r = (t - t0) * v + 0.4; if (r > RMAX) break;
    const al = a * Math.pow(1 - r / RMAX, 1.2); if (al < 0.01) continue;
    ctx.strokeStyle = hexA(C.blueSoft, al); ctx.lineWidth = 0.12 * G; ctx.beginPath(); ctx.arc(TX[0] * G, TX[1] * G, r * G, Math.PI, TAU); ctx.stroke(); }
  ctx.restore();
}
const plen = P => P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
function rayPath(ctx, P, t, a, col, w, grow = 1) {                              // a ray drawn faintly in full, with pulses marching along it
  if (a <= 0.01) return; const L = plen(P) * grow; if (L < 0.05) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  strokePath(ctx, P, L, w * G, hexA(col, 0.45), true);
  ctx.setLineDash([0.5 * G, 0.75 * G]); ctx.lineDashOffset = -t * 2.6 * G; strokePath(ctx, P, L, w * 1.3 * G, col, false); ctx.setLineDash([]);
  ctx.restore();
}
function skyWaves(ctx, t, a, keyBoost) {                                       // by day: absorbed in the D layer; at night: bounce off the higher layers
  if (a <= 0.01) return; const d = dayK(t);
  RAYS.forEach((ray, i) => { const isKey = ray === KEY, w = isKey ? 0.1 + 0.05 * keyBoost : 0.06, al = a * (isKey ? 1 : 0.55 + 0.1 * keyBoost);
    if (d < 0.99) rayPath(ctx, ray, t, al * (1 - d), C.blueSoft, w);
    if (d > 0.01) { const P = absorbAt(ray); rayPath(ctx, [ray[0], P], t, al * d, C.blueSoft, w);
      ctx.save(); ctx.globalAlpha *= al * d; ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(P[0] * G, P[1] * G, 0.12 * G, 0, TAU); ctx.fill(); ctx.restore();
      fizz(ctx, P, t, Math.floor(t / 0.6) * 0.6 + i * 0.13); }
  });
  const gl = a * (1 - d) * keyBoost; if (gl > 0.01) { const [mx, my] = KEY[1], g = ctx.createRadialGradient(mx * G, my * G, 0, mx * G, my * G, 1.3 * G);   // where the sky wave turns back down
    g.addColorStop(0, hexA(C.blueSoft, 0.55 * gl)); g.addColorStop(1, hexA(C.blueSoft, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx * G, my * G, 1.3 * G, 0, TAU); ctx.fill();
    ctx.fillStyle = hexA(C.ink, 0.9 * gl); ctx.beginPath(); ctx.arc(mx * G, my * G, 0.12 * G, 0, TAU); ctx.fill(); }
}
function ruler(ctx, a, la) {                                                   // the distance between the station and you
  if (a <= 0.01) return; const y = gy(9) + 1.55;
  ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([8, 10]); ctx.strokeStyle = hexA(C.ink, 0.45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(TXX * G, y * G); ctx.lineTo(RXX * G, y * G); ctx.stroke(); ctx.setLineDash([]);
  for (const x of [TXX, RXX]) { ctx.beginPath(); ctx.moveTo(x * G, (y - 0.2) * G); ctx.lineTo(x * G, (y + 0.2) * G); ctx.stroke(); } ctx.restore();
  tag(ctx, 'hundreds of miles', (TXX + RXX) / 2, y, 0.42, C.ink, a * la);
}
const DX0 = 3.3, DX1 = 12.7, DY = 22.6;                                        // the AM dial (535–1705 kHz), with a few faraway stations at night
const DST = [[0.18, 'far'], [0.41, 'far'], [0.63, 'far'], [0.86, 'far']];
const needle = t => ease.inOut(inv(T.scan, 24.4, t));
function dial(ctx, t, a) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, (DX0 - 0.5) * G, (DY - 0.75) * G, (DX1 - DX0 + 1.0) * G, 1.5 * G, 0.3 * G); ctx.fillStyle = 'rgba(10,14,12,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.4); ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 2; for (let i = 0; i <= 24; i++) { const x = lerp(DX0, DX1, i / 24), h = i % 4 ? 0.12 : 0.25; ctx.beginPath(); ctx.moveTo(x * G, (DY + 0.15) * G); ctx.lineTo(x * G, (DY + 0.15 - h) * G); ctx.stroke(); }
  const n = needle(t), nx = lerp(DX0, DX1, n), night = 1 - dayK(t);
  DST.forEach(([p]) => { const x = lerp(DX0, DX1, p), on = night * clamp((n - p) * 12 + 0.0001) ; if (on <= 0.01) return; ctx.fillStyle = hexA(C.blue, on); ctx.beginPath(); ctx.arc(x * G, (DY - 0.25) * G, 0.12 * G, 0, TAU); ctx.fill(); ring(ctx, [x, DY - 0.25], (n - p) * 4, C.blueSoft, 0.3); });
  ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(nx * G, (DY - 0.6) * G); ctx.lineTo(nx * G, (DY + 0.45) * G); ctx.stroke();
  ctx.restore();
  label(ctx, '535', DX0, DY + 0.5, 0.3, GREY, 'center', 'ESemi', a); label(ctx, '1705 kHz', DX1 - 0.3, DY + 0.5, 0.3, GREY, 'center', 'ESemi', a);
  label(ctx, 'AM dial', DX0 - 0.4, DY - 1.15, 0.38, GREY, 'left', 'EBold', a);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, F0 = fz(t), d = dayK(t), pa = 1 - v, hr = heard(t);
  sky(ctx, t, fa);
  sunMoon(ctx, t, fa);
  const close3 = env(t, 7.4, 7.7) * (1 - env(t, 12.6, 12.95));                    // the far side (radio, speaker) clears before the zoom crosses x 880
  layers(ctx, t, fa, env(t, T.absorbed - 0.1, T.absorbed + 0.3) * (1 - env(t, 12.0, 12.4)));
  earth(ctx, fa);
  groundWave(ctx, t, fa * talk(t) * (0.45 + 0.55 * env(t, 4.5, 4.9) * (1 - env(t, 7.5, 7.9))) * (1 - 0.7 * close3));
  const rA = (0.35 + 0.65 * Math.max(1 - env(t, 4.4, 4.8), env(t, 7.5, 7.9))) * talk(t);
  skyWaves(ctx, t, fa * rA * (1 - 0.4 * env(t, 20.8, 21.3)), Math.max(FZ === 'B' ? F0 : 0, env(t, T.bounce - 0.2, T.bounce + 0.3) * (1 - env(t, 20.6, 21.0))));
  mast(ctx, t, fa);
  label(ctx, 'AM station', TXX, TX[1] + 0.62, 0.4, GREY, 'center', 'EBold', fa * pa);
  radioK(ctx, RX, KR, fa * (1 - close3), hr ? 0.8 * talk(t) : 0.05);
  label(ctx, 'you', RXX, RX[1] + 0.62, 0.42, GREY, 'center', 'EBold', fa * pa * (1 - close3));
  const SP = [RXX - 0.95, RX[1] - 2.6];
  speaker(ctx, SP, talk(t) < 0.5 ? 'idle' : hr ? 'voice' : 'static', t, fa * (1 - 0.6 * v) * (1 - close3));
  ruler(ctx, fa * pa * (1 - close3) * (FZ === 'A' ? 1 : env(t, 0.95, 1.35)) * (1 - env(t, 20.8, 21.2)), env(t, T.hundreds, T.hundreds + 0.3));
  dial(ctx, t, fa * pa * env(t, T.tryit, T.tryit + 0.4) * (1 - env(t, T.cta - 0.4, T.cta)));
  // layer labels (left edge, inside the sheet)
  label(ctx, 'ionosphere (higher layers)', 0.95, layerY(RF1, 0.95) - 0.45, 0.38, C.blueSoft, 'left', 'EBold', fa * pa * env(t, 1.0, 1.3) * (1 - close3) * (1 - Math.min(1, 6 * d * (1 - d))));   // out of the sun's way while it rises/sets
  label(ctx, 'D layer', 0.95, layerY(RD1, 0.95) - 0.4, 0.4, C.coral, 'left', 'EBold', fa * pa * d * (1 - F0 * (FZ === 'B' ? 1 : 0)));
  // tags
  const tx = SP[0] - 0.2, ty = SP[1] - 1.05;
  tag(ctx, 'far station ✓', tx, ty, 0.44, C.blueSoft, env(t, T.plays, T.plays + 0.25) * (1 - env(t, 2.75, 2.95)) * pa);
  tag(ctx, 'gone', tx, ty, 0.44, C.coral, env(t, T.gone, T.gone + 0.25) * (1 - env(t, 4.4, 4.7)) * pa);
  tag(ctx, 'ground wave', 6.0, gy(6.0) - 1.15, 0.42, C.blueSoft, env(t, T.hug, T.hug + 0.25) * (1 - env(t, 7.5, 7.8)) * pa);
  tag(ctx, 'too far', tx, ty, 0.44, C.coral, env(t, T.ground, T.ground + 0.25) * (1 - env(t, 7.5, 7.8)) * pa);
  tag(ctx, 'absorbed', 6.3, layerY(RD0, 6.3) + 0.85, 0.42, C.coral, env(t, T.absorbed, T.absorbed + 0.25) * (1 - env(t, 12.0, 12.3)) * pa);
  tag(ctx, 'sunset', 2.4, 11.6, 0.42, '#FFC86B', env(t, 13.6, 13.85) * (1 - env(t, 15.2, 15.5)) * pa);
  tag(ctx, 'D layer fades', 7.4, layerY(RD0, 7.4) + 0.8, 0.42, GREY, env(t, T.fades, T.fades + 0.25) * (1 - env(t, 15.3, 15.6)) * pa);
  tag(ctx, 'bounce', KEY[1][0], KEY[1][1] + 0.8, 0.42, C.blueSoft, env(t, T.bounce, T.bounce + 0.25) * (1 - env(t, 20.6, 20.9)) * pa);
  tag(ctx, 'heard ✓', tx, ty, 0.44, C.blueSoft, env(t, T.landing, T.landing + 0.25) * (1 - env(t, 20.6, 20.9)) * pa);
  tag(ctx, 'faraway station ✓', lerp(DX0, DX1, DST[3][0]) - 1.2, DY - 1.45, 0.4, C.blueSoft, env(t, T.stations, T.stations + 0.25) * (1 - env(t, T.cta - 0.4, T.cta)) * pa);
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


// ------------------------------------------------------------------ screen-space instrument: the D layer and the far station at your radio (left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, 1.3, 1.65) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('your radio, far away', 132, 1450);
  const src = t < 4.5 ? 'heard after dark: NOAA lesson' : t < 12.4 ? 'D layer absorbs AM: NOAA lesson' : t < 15.7 ? 'less ionization at night: NOAA SWPC'
    : t < 20.9 ? 'skywave service: 47 CFR 73.14' : 'AM band 535–1705 kHz: 47 CFR 73.14';
  ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450);
  const d = dayK(t), X0 = 300, XW = 270;
  // row 1: how much of the D layer is there (sunlight builds it, night lets it fade)
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('D layer', 132, 1494);
  roundRect(ctx, X0, 1485, XW, 18, 9); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill();
  if (d > 0.01) { roundRect(ctx, X0, 1485, Math.max(18, XW * d), 18, 9); ctx.fillStyle = C.coral; ctx.fill(); }
  const [w1, c1] = d > 0.95 ? ['absorbing (day)', C.coral] : d < 0.05 ? ['faded (night)', C.blueSoft] : [t < 8 ? 'sunrise…' : 'sunset…', GREY];
  ctx.textAlign = 'right'; ctx.font = '25px EBold'; ctx.fillStyle = c1; ctx.fillText(w1, 830, 1494);
  // row 2: the far station at your radio
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('far station', 132, 1546);
  const on = talk(t), hr = heard(t);
  for (let i = 0; i < 28; i++) {
    const x = X0 + 4 + i * (XW - 8) / 27, ph = t * 3 + i * 0.37, amp = on * (0.35 + 0.65 * Math.abs(Math.sin(ph) * Math.sin(ph * 0.53 + 1.1)));
    const h = hr ? 4 + 22 * amp : 3 + 7 * on * hash(Math.floor(t * 9) * 1.7 + i); ctx.fillStyle = hr ? hexA(C.blue, 0.9) : hexA(C.coral, 0.6); roundRect(ctx, x - 3, 1546 - h / 2, 6, h, 3); ctx.fill();
  }
  const [w2, c2] = on < 0.5 ? ['—', GREY] : hr ? ['heard ✓ (sky wave)', C.blueSoft] : ['not heard', C.coral];
  ctx.textAlign = 'right'; ctx.font = '25px EBold'; ctx.fillStyle = c2; ctx.fillText(w2, 830, 1546);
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
// candidate A "SILENT / AT NOON?" (daytime: sky waves absorbed in the D layer, your radio gets only static)
// vs B "SKY / BOUNCE" (night: the sky wave's V off the ionosphere down to your radio, far from the station)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['SILENT', 'AT NOON?'] : ['SKY', 'BOUNCE'];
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
  ctx.fillStyle = hexA(C.ink, 0.5); ctx.font = '22px EMed'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('Illustrative side view · not to scale · generic principle, not a product feature', 96, 1612);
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
  add(0.02, 'chime', 0.1); add(T.plays, 'relay', 0.1); add(T.noon - 0.3, 'sweep', 0.04, { dur: 0.7 }); add(T.gone, 'hiss', 0.05, { dur: 0.8 });
  add(T.day, 'click', 0.07); add(T.hug, 'sweep', 0.05, { dur: 0.9 }); add(T.ground, 'stop', 0.06);
  add(T.up, 'sweep', 0.05, { dur: 0.6 }); add(T.absorbed, 'fizz', 0.07); add(T.dlayer, 'thunk', 0.08);
  add(T.sunlight, 'sweep', 0.04, { dur: 0.6 }); add(T.fades, 'sweep', 0.05, { dur: 1.0 }); add(T.night, 'dots', 0.06, { dur: 0.5 });
  add(T.bounce, 'land', 0.08); add(T.landing, 'relay', 0.12); add(T.hundreds, 'sweep', 0.04, { dur: 0.8 });
  add(T.scan, 'sweep', 0.04, { dur: 0.8 });
  for (const [p] of DST) { let tt = T.scan; while (tt < 24.4 && needle(tt) < p) tt += 0.005; add(tt, 'click', 0.06); }
  add(T.stations, 'relay', 0.1);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
