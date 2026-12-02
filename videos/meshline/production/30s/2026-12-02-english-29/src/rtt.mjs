// Meshline production 30s, batch 2026-12-02-english-29: "How phones measure distance by timing radio".
// Same Transit-Map world as english-06..28 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). Wi-Fi Round-Trip-Time ranging (Android developer
// docs, "Wi-Fi location: ranging with RTT"): distance = packet round-trip time x speed of light (one way = half);
// with three or more access points a phone's position is typically accurate within 1-2 m; RTT also ranges to peer
// Wi-Fi Aware devices, which connect directly "without any other type of connectivity". c = 299 792 458 m/s exact
// (NIST CODATA 2022), so about 30 cm per nanosecond; 20 ns round trip ~ 3.0 m apart. Time slowed for viewing.
// No claim that Meshline uses RTT, Wi-Fi Aware or any radio (listing facts only in the CTA).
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
// ------------------------------------------------------------------ two phones 3 m apart, a radio round trip between them; a positioning inset lower on the sheet
const PA = [5.4, 20.0], PB = [12.6, 20.0], CX = 9.0, CY = 20.0, RX = 3.6, RY = 2.3;   // 7.2 cells = 3 m, so 30 cm = 0.72 cells
const RY0 = 23.7, TICK = 0.72;                                                // ruler under the phones
const P = [8.6, 20.4], APS = [[3.6, 15.6], [13.0, 16.4], [9.8, 25.6]];       // positioning (dissolves in over the pair): a phone and three access points
const T = {
  q: 1.7, noNet: 3.1,
  trip: [5.0, 6.5],
  light: 8.4, bracket: 9.3, step: [9.6, 11.6],
  rt: [12.3, 13.7], there: 13.14, back: 13.48, three: 14.58,
  pan1: [16.0, 16.9], ap: [16.5, 16.75, 17.05], ping: [17.3, 18.1], circ: [18.2, 19.4], fix: 20.2,
  pan2: [21.3, 22.1], again: [22.2, 23.0], ok: 23.1, off: 23.95,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const loopPt = u => { const th = Math.PI * (1 - 2 * u); return [CX + RX * Math.cos(th), CY - RY * Math.sin(th)]; };   // u 0→0.5 there (top), 0.5→1 back (bottom)
const tripU = (t, a, b) => clamp((t - a) / (b - a));
const nsAt = (t, a, b) => 20 * tripU(t, a, b);                                 // the round trip takes 20 ns (shown slowed)

// ------------------------------------------------------------------ camera (each key inside the sheet: left/right edges and the top edge; phones within x ≈ 230–860 px)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 9.0, y: 20.0, z: 1.2 } : { x: 9.0, y: 19.6, z: 1.0 };
  return K(t, [
    [0, z0], [3.9, { x: 9.0, y: 20.1, z: 1.15 }],                                         // hook: how far apart, no internet
    [4.4, { x: 9.0, y: 20.2, z: 1.1 }], [6.9, { x: 9.0, y: 20.3, z: 1.12 }],              // they time the round trip
    [7.5, { x: 9.0, y: 21.1, z: 1.24 }], [11.9, { x: 9.0, y: 21.25, z: 1.28 }],           // 30 cm per nanosecond: the ruler
    [12.4, { x: 9.0, y: 20.4, z: 1.12 }], [16.0, { x: 9.0, y: 20.55, z: 1.15 }],          // 20 ns there and back: about 3 m
    [16.9, { x: 9.0, y: 20.6, z: 1.0 }], [21.3, { x: 9.0, y: 20.75, z: 1.03 }],           // three access points: within 1-2 m (bottom edge: y + 15.3 ≤ 40)
    [22.1, { x: 9.0, y: 20.2, z: 1.1 }], [25.3, { x: 9.0, y: 20.3, z: 1.13 }],            // payoff: phone to phone, offline
    [26.2, { x: 9.0, y: 20.6, z: 1.0 }], [30, { x: 9.0, y: 20.7, z: 1.04 }],              // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function phone(ctx, p, a, lit = 0) {                                          // bold phone silhouette: ink body, dark screen, soft blue glow when ranging
  if (a <= 0.01) return; const [x, y] = p, w = 1.5 * G, h = 2.7 * G;
  ctx.save(); ctx.globalAlpha *= a;
  if (lit > 0) { const g = ctx.createRadialGradient(x * G, y * G, 0, x * G, y * G, 2.2 * G); g.addColorStop(0, hexA(C.blueSoft, 0.4 * lit)); g.addColorStop(1, hexA(C.blueSoft, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * G, y * G, 2.2 * G, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; roundRect(ctx, x * G - w / 2 + 6, y * G - h / 2 + 9, w, h, 0.26 * G); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, 0.26 * G); ctx.fill();
  ctx.fillStyle = '#0E1412'; roundRect(ctx, x * G - w / 2 + 0.1 * G, y * G - h / 2 + 0.26 * G, w - 0.2 * G, h - 0.52 * G, 0.1 * G); ctx.fill();
  if (lit > 0) { ctx.fillStyle = hexA(C.blue, 0.35 * lit); roundRect(ctx, x * G - w / 2 + 0.1 * G, y * G - h / 2 + 0.26 * G, w - 0.2 * G, h - 0.52 * G, 0.1 * G); ctx.fill(); }
  ctx.fillStyle = hexA(C.bg, 0.6); roundRect(ctx, x * G - 0.22 * G, y * G - h / 2 + 0.1 * G, 0.44 * G, 0.07 * G, 0.03 * G); ctx.fill();
  ctx.restore();
}
function accessPoint(ctx, p, a, n) {                                          // a Wi-Fi access point: box, two antennas, a number
  if (a <= 0.01) return; const [x, y] = p, s = ease.outBack(clamp(a));
  ctx.save(); ctx.globalAlpha *= clamp(a); ctx.translate(x * G, y * G); ctx.scale(s, s);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.08 * G; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-0.45 * G, -0.2 * G); ctx.lineTo(-0.6 * G, -0.85 * G); ctx.moveTo(0.45 * G, -0.2 * G); ctx.lineTo(0.6 * G, -0.85 * G); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, -0.75 * G + 4, -0.3 * G + 6, 1.5 * G, 0.6 * G, 0.14 * G); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, -0.75 * G, -0.3 * G, 1.5 * G, 0.6 * G, 0.14 * G); ctx.fill();
  ctx.fillStyle = C.blue; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc((-0.35 + 0.35 * i) * G, 0, 0.07 * G, 0, TAU); ctx.fill(); }
  ctx.restore();
  label(ctx, String(n), x, y + 0.85, 0.56, C.blueSoft, 'center', 'EBold', clamp(a));
}
function cloudOff(ctx, x, y, a, col = C.coral) {                              // "no internet": cloud outline with a slash
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x * G, y * G);
  const path = () => { ctx.beginPath(); ctx.arc(-0.42 * G, 0.08 * G, 0.34 * G, Math.PI * 0.5, Math.PI * 1.5); ctx.arc(0, -0.2 * G, 0.46 * G, Math.PI * 1.05, Math.PI * 1.95); ctx.arc(0.46 * G, 0.08 * G, 0.34 * G, Math.PI * 1.5, Math.PI * 0.5); ctx.closePath(); };
  path(); ctx.fillStyle = hexA(C.bg, 0.9); ctx.fill(); ctx.strokeStyle = GREY; ctx.lineWidth = 0.08 * G; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 0.1 * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-0.7 * G, -0.75 * G); ctx.lineTo(0.75 * G, 0.6 * G); ctx.stroke();
  ctx.restore();
}
function glowStroke(ctx, path, width, col, a) {                               // bright line with a soft halo (the dominant subject)
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [k, al] of [[5.0, 0.07], [3.2, 0.12], [1.9, 0.22]]) { path(); ctx.strokeStyle = hexA(col, al * a); ctx.lineWidth = width * k; ctx.stroke(); }
  path(); ctx.strokeStyle = hexA(col, a); ctx.lineWidth = width; ctx.stroke();
  path(); ctx.strokeStyle = hexA(C.ink, 0.75 * a); ctx.lineWidth = width * 0.32; ctx.stroke();
  ctx.restore();
}
function loopPath(ctx, u0 = 0, u1 = 1) { ctx.beginPath(); const n = Math.max(2, Math.ceil(90 * (u1 - u0))); for (let i = 0; i <= n; i++) { const p = loopPt(lerp(u0, u1, i / n)); i ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G); } }
function arrowHead(ctx, u, s, col, a) {                                       // chevron on the loop pointing along travel
  if (a <= 0.01) return; const p = loopPt(u), q = loopPt(u + 0.01), ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(p[0] * G, p[1] * G); ctx.rotate(ang);
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.12 * G; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-s * G, -s * 0.8 * G); ctx.lineTo(0.15 * G, 0); ctx.lineTo(-s * G, s * 0.8 * G); ctx.stroke(); ctx.restore();
}
function pulse(ctx, p, a, r = 0.3) {                                          // the radio packet in flight
  if (a <= 0.01) return; const g = ctx.createRadialGradient(p[0] * G, p[1] * G, 0, p[0] * G, p[1] * G, 1.1 * G);
  g.addColorStop(0, hexA(C.ink, 0.95 * a)); g.addColorStop(0.25, hexA(C.blueSoft, 0.7 * a)); g.addColorStop(1, hexA(C.blue, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, 1.1 * G, 0, TAU); ctx.fill();
  ctx.fillStyle = hexA(C.ink, a); ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, r * G * 0.5, 0, TAU); ctx.fill();
}
function tripPulse(ctx, t, a, b, al) {                                        // a packet runs the loop there and back with a short trail
  const u = tripU(t, a, b); if (t < a - 0.05 || t > b + 0.35 || al <= 0.01) return;
  if (u > 0 && u < 1) { const u0 = Math.max(0, u - 0.18); ctx.save(); ctx.globalAlpha *= al; glowStroke(ctx, () => loopPath(ctx, u0, u), 0.14 * G, C.blueSoft, 0.9); ctx.restore(); pulse(ctx, loopPt(u), al); }
  ring(ctx, PB, t - (a + b) / 2, C.blueSoft, 1.2); ring(ctx, PA, t - b, C.blueSoft, 1.2);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t) {
  const v = veil(t);
  const inset = env(t, T.pan1[0], T.pan1[0] + 0.5) * (1 - env(t, T.pan2[0], T.pan2[0] + 0.5));   // the positioning view dissolves in over the pair
  const pair = 1 - inset;
  // spotlight behind the pair (depth)
  ctx.save(); ctx.globalAlpha *= pair;
  { const g = ctx.createRadialGradient(CX * G, CY * G, 0.5 * G, CX * G, CY * G, 7.5 * G); g.addColorStop(0, hexA(C.blue, 0.2 * (1 - v))); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.fillRect(0, (CY - 8) * G, SHEET.w * G, 16 * G); }
  // the round-trip loop: bright at frame zero (the thumbnail subject), quieter while a single packet runs it
  const loopA = (1 - 0.62 * env(t, 4.1, 4.6) + 0.35 * env(t, T.rt[0] - 0.3, T.rt[0]) * (1 - env(t, 15.4, 15.9)) + 0.27 * env(t, T.pan2[1], T.pan2[1] + 0.4)) * (1 - 0.75 * v);
  glowStroke(ctx, () => loopPath(ctx), 0.16 * G * (1 + 0.45 * (1 - env(t, 3.9, 4.5))), C.blue, clamp(loopA));   // heavier at frame zero (thumbnail subject)
  arrowHead(ctx, 0.25, 0.32, C.ink, clamp(loopA)); arrowHead(ctx, 0.75, 0.32, C.ink, clamp(loopA));
  label(ctx, 'there', CX, CY - RY - 0.62, 0.6, C.ink, 'center', 'EBold', env(t, T.there - 0.15, T.there + 0.1) * (1 - env(t, 15.6, 15.9)) * (1 - v));
  label(ctx, 'back', CX, CY + RY + 0.6, 0.6, C.ink, 'center', 'EBold', env(t, T.back - 0.15, T.back + 0.1) * (1 - env(t, 15.6, 15.9)) * (1 - v));
  tripPulse(ctx, t, ...T.trip, 1 - v); tripPulse(ctx, t, ...T.rt, 1 - v); tripPulse(ctx, t, ...T.again, 1 - v);
  // phones (light up while ranging)
  const lit = Math.max(env(t, T.trip[0], T.trip[0] + 0.2) * (1 - env(t, 6.8, 7.2)), env(t, T.rt[0], T.rt[0] + 0.2) * (1 - env(t, 15.6, 16)), env(t, T.again[0], T.again[0] + 0.2) * (1 - env(t, 24.9, 25.3)));
  phone(ctx, PA, 1 - 0.55 * v, lit * (1 - v)); phone(ctx, PB, 1 - 0.55 * v, lit * (1 - v));
  // no internet
  const na = Math.max(env(t, T.noNet - 0.1, T.noNet + 0.2) * (1 - env(t, 4.3, 4.7)), env(t, T.off - 0.1, T.off + 0.2)) * (1 - 0.8 * v);
  cloudOff(ctx, CX, CY - RY - 1.5, na);
  label(ctx, 'no internet', CX, CY - RY - 0.5, 0.56, GREY, 'center', 'EBold', env(t, T.noNet, T.noNet + 0.2) * (1 - env(t, 4.3, 4.7)) * (1 - v));
  label(ctx, 'no internet needed', CX, CY - RY - 0.5, 0.56, C.blueSoft, 'center', 'EBold', env(t, T.off, T.off + 0.2) * (1 - v));
  // ruler: ? m → ≈ 3 m; 30 cm per tick while the packet steps (time slowed)
  const ra = 1 - 0.7 * v;
  ctx.save(); ctx.globalAlpha *= ra; ctx.strokeStyle = hexA(C.ink, 0.7); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(PA[0] * G, RY0 * G); ctx.lineTo(PB[0] * G, RY0 * G);
  for (let i = 0; i <= 10; i++) { const x = PA[0] + i * TICK, hh = i % 10 === 0 ? 0.32 : 0.16; ctx.moveTo(x * G, (RY0 - hh) * G); ctx.lineTo(x * G, (RY0 + hh) * G); } ctx.stroke(); ctx.restore();
  const known = env(t, T.three, T.three + 0.25);
  label(ctx, '? m', CX, RY0 + 0.75, 0.78, C.coral, 'center', 'EDisplay', ra * (1 - known) * (1 - env(t, 7.2, 7.5) + env(t, 11.9, 12.2)) * (1 - v));
  label(ctx, '≈ 3 m', CX, RY0 + 0.75, 0.78, C.blueSoft, 'center', 'EDisplay', ra * known * (1 - v));
  check(ctx, (CX + 1.55) * G, (RY0 + 0.75) * G, 0.55 * G, C.blueSoft, env(t, T.ok, T.ok + 0.25) * (1 - v));
  const sa = env(t, T.bracket - 0.2, T.bracket + 0.1) * (1 - env(t, 11.9, 12.2)) * (1 - v);
  if (sa > 0) {                                                               // stepping: one tick (30 cm) per nanosecond
    const k = clamp(Math.floor((t - T.step[0]) / ((T.step[1] - T.step[0]) / 10)) + 1, 0, 10) * (t >= T.step[0] ? 1 : 0);
    ctx.save(); ctx.globalAlpha *= sa; ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(PA[0] * G, (RY0 - 0.55) * G); ctx.lineTo((PA[0] + TICK) * G, (RY0 - 0.55) * G); ctx.stroke(); ctx.restore();
    label(ctx, '30 cm', PA[0] + TICK / 2, RY0 - 1.05, 0.48, C.blueSoft, 'center', 'EBold', sa);
    if (k > 0) { ctx.save(); ctx.globalAlpha *= sa; ctx.strokeStyle = hexA(C.blue, 0.9); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(PA[0] * G, RY0 * G); ctx.lineTo((PA[0] + k * TICK) * G, RY0 * G); ctx.stroke(); ctx.restore(); pulse(ctx, [PA[0] + k * TICK, RY0], sa, 0.34); }
    label(ctx, `${k} ns`, PA[0] + Math.max(k, 1) * TICK, RY0 + 0.85, 0.5, C.ink, 'center', 'EBold', sa * (k > 0 ? 1 : 0) * (1 - env(t, 11.7, 11.9)));
    label(ctx, 'time slowed', PB[0], RY0 - 1.05, 0.42, GREY, 'right', 'EBold', sa);
  }
  ctx.restore();
  // positioning inset: three access points range the phone; circles meet; typically within 1-2 m
  if (inset > 0.01) {
    ctx.save(); ctx.globalAlpha *= inset * (1 - v);
    APS.forEach((q, i) => {
      const d = Math.hypot(P[0] - q[0], P[1] - q[1]), g = ease.out(inv(T.circ[0] + 0.2 * i, T.circ[0] + 0.2 * i + 0.8, t));
      if (g > 0) { ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q[0] * G, q[1] * G, d * g * G, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        const ang = Math.atan2(P[1] - q[1], P[0] - q[0]); ctx.save(); glowStroke(ctx, () => { ctx.beginPath(); ctx.arc(q[0] * G, q[1] * G, d * g * G, ang - 0.32, ang + 0.32); }, 0.1 * G, C.blue, g); ctx.restore(); }
      const pg = (t - T.ping[0] - 0.12 * i) / 0.6; if (pg > 0 && pg < 1) { const f = pg < 0.5 ? pg * 2 : 2 - pg * 2; pulse(ctx, [lerp(q[0], P[0], f), lerp(q[1], P[1], f)], 1, 0.28); }
      accessPoint(ctx, q, inv(T.ap[i] - 0.05, T.ap[i] + 0.3, t), i + 1);
    });
    const fx = env(t, T.fix - 0.2, T.fix + 0.3), wob = 1 + 0.04 * Math.sin(t * 3);
    if (fx > 0) { const g = ctx.createRadialGradient(P[0] * G, P[1] * G, 0, P[0] * G, P[1] * G, 1.7 * wob * G); g.addColorStop(0, hexA(C.blueSoft, 0.5 * fx)); g.addColorStop(1, hexA(C.blueSoft, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P[0] * G, P[1] * G, 1.7 * wob * G, 0, TAU); ctx.fill();
      ctx.save(); ctx.globalAlpha *= fx; ctx.setLineDash([8, 8]); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(P[0] * G, P[1] * G, 1.45 * G, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
    ctx.save(); ctx.translate(P[0] * G, P[1] * G); ctx.scale(0.7, 0.7); ctx.translate(-P[0] * G, -P[1] * G); phone(ctx, P, 1, fx); ctx.restore();
    label(ctx, 'within 1–2 m', P[0] + 1.75, P[1] + 0.05, 0.62, C.blueSoft, 'left', 'EBold', fx);
    label(ctx, 'typically', P[0] + 1.75, P[1] + 0.75, 0.44, GREY, 'left', 'EBold', fx);
    label(ctx, 'Wi-Fi access points', APS[0][0] - 0.9, APS[0][1] - 1.45, 0.52, C.ink, 'left', 'EBold', env(t, T.ap[0], T.ap[0] + 0.3));
    ctx.restore();
  }
}

// ------------------------------------------------------------------ screen-space instrument: round-trip timer and distance (one readout; left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, T.trip[0] - 0.4, T.trip[0] - 0.1) * (1 - env(t, T.pan1[0] - 0.2, T.pan1[0] + 0.1));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left';
  const ph = t < 7.0 ? 0 : t < 12.0 ? 1 : 2;                                  // phase: first trip · light per ns · 20 ns → 3 m
  ctx.fillText(ph === 1 ? 'radio, at the speed of light' : 'round trip', 132, 1452); ctx.textAlign = 'right'; ctx.fillText(ph === 1 ? 'every nanosecond' : 'distance apart', 830, 1452);
  ctx.font = '22px ESemi'; ctx.textAlign = 'center'; ctx.fillText(ph === 2 && t > T.three ? '20 ns ÷ 2 × 30 cm per ns' : 'time slowed for viewing', 480, 1546);
  ctx.font = '58px EDisplay'; ctx.textAlign = 'left';
  const ns = ph === 0 ? nsAt(t, ...T.trip) : ph === 2 ? nsAt(t, ...T.rt) : 1;
  ctx.fillStyle = C.ink; ctx.fillText(`${Math.round(ns)} ns`, 132, 1504);
  ctx.textAlign = 'right';
  const dist = ph === 1 ? '30 cm' : ph === 2 && t > T.three ? '≈ 3 m' : '? m';
  ctx.fillStyle = dist === '? m' ? C.coral : C.blueSoft; ctx.fillText(dist, 830, 1504);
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
// candidate A "HOW FAR APART?" (close on the bright round-trip loop) vs B "TIME THE ROUND TRIP" (wider, ruler in view)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const line = (s, y, col, size) => { ctx.font = `${size}px EDisplay`; ctx.lineWidth = big ? 22 : 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  const [l1, l2] = FZ === 'A' ? ['HOW FAR', 'APART?'] : ['TIME THE', 'ROUND TRIP'];
  if (big) { const sz = FZ === 'A' ? 168 : 128; line(l1, FZ === 'A' ? 330 : 330, C.ink, sz); line(l2, FZ === 'A' ? 500 : 470, C.coral, sz); }
  else { const sz = FZ === 'A' ? 104 : 92; line(l1, 366, C.ink, sz); line(l2, 458, C.coral, sz); }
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
  add(0.02, 'offline', 0.12); add(T.q, 'tick', 0.12); add(T.noNet, 'retry', 0.14);
  for (const [a, b] of [T.trip, T.rt, T.again]) { add(a, 'sweep', 0.13, { dur: (b - a) / 2 }); add((a + b) / 2, 'click', 0.15); add(b, 'click', 0.13); }
  add(T.light, 'pen', 0.1, { dur: 0.5 });
  for (let i = 0; i < 10; i++) add(T.step[0] + i * (T.step[1] - T.step[0]) / 10, 'tick', 0.09);
  add(T.three, 'land', 0.18);
  add(T.pan1[0], 'sweep', 0.15, { dur: 0.9 }); T.ap.forEach(x => add(x, 'click', 0.14));
  add(T.circ[0], 'pen', 0.12, { dur: 1.0 }); add(T.fix, 'chime', 0.16);
  add(T.pan2[0], 'sweep', 0.15, { dur: 0.8 }); add(T.ok, 'land', 0.16); add(T.off, 'chime', 0.16);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
