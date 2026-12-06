// Meshline production 30s, batch 2026-12-06-english-33: "Why one alert reaches every phone at once".
// Same Transit-Map world as english-06..32 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument + screen-space cutaway cards). History: the requested
// subject (antenna polarization) was already delivered as english-26, so this episode replaces it with cell broadcast.
// 3GPP TS 23.040 §3.1: SMS "SM MT" transfers a short message "to one MS" and provides "a delivery report or a failure
// report". 3GPP TS 23.041 §2: cell broadcast "permits a number of unacknowledged general CBS messages to be broadcast to
// all receivers within a particular region"; messages are "broadcast cyclically". gov.uk "How emergency alerts work":
// "mobile phone masts in the surrounding area will broadcast an alert. Every compatible mobile phone or tablet in range of
// a mast will receive the alert"; no mobile data or wifi needed; no sign-up; phone number not needed; 4G/5G; iOS 14.5+ /
// Android 11+; not received if off, on 2G/3G, wifi only or not compatible; may not be received in airplane mode.
// UK Parliament written statement HCWS740 (25 Apr 2023): "an estimated 80% of the total number of mobile phones in the UK,
// received the alert". The town map is illustrative. No claim that Meshline uses cell broadcast or any network feature.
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
// ------------------------------------------------------------------ map view: one cell around a mast, phones as stations
const M = [8.1, 18.2], MT = [8.1, 17.3];                                       // mast foot centre, antenna top (broadcast origin)
const HR = 6.3;                                                                // cell (hexagon) radius
const HEX = [0, 1, 2, 3, 4, 5].map(k => [M[0] + HR * Math.cos(k * Math.PI / 3), M[1] + HR * Math.sin(k * Math.PI / 3)]);
const PH = [[5.2, 14.0], [7.6, 13.9], [10.4, 14.0], [3.9, 15.9], [6.2, 15.9], [12.3, 15.9], [2.7, 18.2], [5.2, 18.2], [11.1, 18.2], [13.4, 18.2],
  [3.9, 20.5], [6.4, 20.5], [9.9, 20.5], [12.3, 20.5], [5.3, 22.6], [8.1, 22.6], [10.9, 22.6]].map((p, i) => [p[0] + (hash(i * 3.3) - 0.5) * 0.3, p[1] + (hash(i * 5.9) - 0.5) * 0.25]);
const PT = 5;                                                                  // the phone that gets the text
const PA = 16, PB = 7, PC = 10, PZ = 11;                                       // payoff: on + updated, airplane mode, switched off; card close-up
const ROUTE = [[MT[0] + 0.45, MT[1] + 0.2], [MT[0] + 0.45 + (PH[PT][1] - MT[1] - 0.2) * -1, PH[PT][1]], [PH[PT][0] - 0.42, PH[PT][1]]];   // 45° then level
const V = 16;                                                                  // broadcast front speed (cells/s): reads as "at once"
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], bc1: 1.85, noText: 3.47, reset: [4.6, 5.0],
  text: 5.15, arrive: 6.1, report: 7.09, reportBack: 7.85, textOff: [8.7, 9.2],
  hex: 9.43, area: 10.25, notNum: 10.79, bc2: 12.0,
  card: [13.85, 14.15], signup: 14.14, data: 14.88, wifi: 15.36, swap: [16.65, 16.95], wave: 18.0, count: [18.1, 18.6], cardOut: [20.5, 20.85],
  on: 21.06, off: 21.66, updated: 22.12, plane: 23.24, block: 24.02,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);                                        // frame-zero composition fades into the story
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const mod = (a, n) => ((a % n) + n) % n;
const litAt = (i, t0) => t0 + dist(MT, PH[i]) / V;
function alertLevel(i, t) {                                                    // 0..1: this phone shows the alert
  let a = Math.max(fz(t), env(t, litAt(i, T.bc1), litAt(i, T.bc1) + 0.12) * (1 - env(t, ...T.reset)));
  a = Math.max(a, env(t, litAt(i, T.bc2), litAt(i, T.bc2) + 0.12));
  if (i === PC) a *= 1 - env(t, T.off, T.off + 0.25);                          // switched off: nothing arrives
  if (i === PB) a *= 1 - 0.8 * env(t, T.block - 0.1, T.block + 0.3);            // airplane mode: may miss it
  return a;
}

// ------------------------------------------------------------------ camera (each key inside the sheet; tags and phones left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 8.7, y: 18.5, z: 1.45 } : { x: 8.6, y: 17.9, z: 1.8 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 9, y: 19.4, z: 1.0 }], [4.4, { x: 9, y: 19.3, z: 1.05 }],     // hook: one burst lights every phone
    [5.3, { x: 9.3, y: 18.6, z: 1.15 }], [8.6, { x: 9.3, y: 18.5, z: 1.19 }],                      // a text: one phone, a report back
    [9.6, { x: 9, y: 19.4, z: 1.02 }], [13.5, { x: 9, y: 19.3, z: 1.07 }],                        // an alert: an area, every phone in range
    [14.3, { x: 8.2, y: 18.0, z: 1.22 }], [16.6, { x: 8.2, y: 18.0, z: 1.26 }],                   // card: no sign-up, data or Wi-Fi
    [17.4, { x: 9, y: 19.6, z: 1.0 }], [20.6, { x: 9, y: 19.6, z: 1.03 }],                        // card: the UK test
    [21.3, { x: 9, y: 19.6, z: 1.04 }], [25.2, { x: 9, y: 19.5, z: 1.08 }],                       // payoff: on + updated; airplane mode
    [26.2, { x: 9, y: 20.0, z: 1.0 }], [30, { x: 9, y: 20.1, z: 1.03 }],                          // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function streets(ctx, a) {                                                     // faint transit lines through the town (map texture)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lines = [[[-1, 12.2], [3.2, 12.2], [6.6, 15.6], [6.6, 26], [8.6, 28]], [[19, 16.8], [14.6, 16.8], [12.6, 18.8], [12.6, 27]], [[-1, 24.6], [4.2, 24.6], [7.2, 21.6], [15.5, 21.6], [19, 25.1]], [[9.2, 9], [9.2, 12.4], [10.6, 13.8], [19, 13.8]]];
  for (const L of lines) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.strokeStyle = hexA(C.ink, 0.07); ctx.lineWidth = 0.16 * G; ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const x = 0.6 + hash(i * 2.7) * 16.8, y = 10 + hash(i * 4.1) * 18, w = 0.5 + hash(i * 6.3) * 0.9; ctx.fillStyle = hexA(C.ink, 0.035); roundRect(ctx, x * G, y * G, w * G, w * 0.7 * G, 4); ctx.fill(); }
  ctx.restore();
}
function hexCell(ctx, t, a, fill) {                                            // the mast's cell area
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const path = () => { ctx.beginPath(); HEX.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.closePath(); };
  if (fill > 0) { path(); ctx.fillStyle = hexA(C.blue, 0.1 * fill); ctx.fill(); }
  path(); ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = hexA(C.blueSoft, 0.3 + 0.45 * fill); ctx.lineWidth = 3 + 2 * fill; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
function mast(ctx, t, lit, a) {                                                // a generic lattice mast with three panel antennas
  ctx.save(); ctx.globalAlpha *= a;
  if (lit > 0) { const g = ctx.createRadialGradient(MT[0] * G, MT[1] * G, 0, MT[0] * G, MT[1] * G, 2.6 * G); g.addColorStop(0, hexA(C.blue, 0.5 * lit)); g.addColorStop(0.45, hexA(C.blue, 0.14 * lit)); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(MT[0] * G, MT[1] * G, 2.6 * G, 0, TAU); ctx.fill(); }
  const x = M[0], yb = M[1] + 0.62, yt = MT[1] + 0.25;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.ellipse(x * G + 4, yb * G + 4, 0.55 * G, 0.16 * G, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 0.08 * G;
  ctx.beginPath(); ctx.moveTo((x - 0.36) * G, yb * G); ctx.lineTo((x - 0.1) * G, yt * G); ctx.moveTo((x + 0.36) * G, yb * G); ctx.lineTo((x + 0.1) * G, yt * G); ctx.stroke();
  ctx.lineWidth = 0.04 * G; ctx.beginPath(); for (let k = 0; k < 4; k++) { const y0 = yb - k * (yb - yt) / 4, y1 = yb - (k + 1) * (yb - yt) / 4, w0 = lerp(0.36, 0.1, k / 4), w1 = lerp(0.36, 0.1, (k + 1) / 4); ctx.moveTo((x - w0) * G, y0 * G); ctx.lineTo((x + w1) * G, y1 * G); ctx.moveTo((x + w0) * G, y0 * G); ctx.lineTo((x - w1) * G, y1 * G); } ctx.stroke();
  for (const dx of [-0.24, 0, 0.24]) { ctx.fillStyle = lit > 0.5 ? C.blueSoft : '#C9CFCB'; roundRect(ctx, (x + dx - 0.07) * G, (yt - 0.42) * G, 0.14 * G, 0.36 * G, 3); ctx.fill(); }
  ctx.fillStyle = lit > 0.5 ? C.blueSoft : C.ink; ctx.beginPath(); ctx.arc(x * G, (MT[1] - 0.05) * G, 0.08 * G, 0, TAU); ctx.fill();
  ctx.restore();
}
function broadcastRings(ctx, t, t0, a) {                                       // one front sweeping the whole cell, then the cyclic repeats
  if (a <= 0.01 || t < t0) return; ctx.save(); ctx.globalAlpha *= a;
  const r = (t - t0) * V;
  if (r < HR + 1.5) { ctx.strokeStyle = hexA(C.blueSoft, 0.95 * (1 - r / (HR + 1.5))); ctx.lineWidth = 0.16 * G; ctx.beginPath(); ctx.arc(MT[0] * G, MT[1] * G, Math.max(0.1, r) * G, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 3; i++) { const ph = mod((t - t0) * 0.55 + i / 3, 1), rr = 0.4 + (HR + 0.6) * ph; ctx.strokeStyle = hexA(C.blue, 0.55 * (1 - ph) * clamp((t - t0) / 0.5)); ctx.lineWidth = 0.09 * G; ctx.beginPath(); ctx.arc(MT[0] * G, MT[1] * G, rr * G, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
function phone(ctx, p, t, st) {                                                // a generic phone (no brand): dark, alert (coral), text (blue), off
  const w = 0.52, h = 0.88; let [x, y] = p;
  if (st.buzz > 0) x += Math.sin(t * 90) * 0.035 * st.buzz;
  ctx.save(); ctx.globalAlpha *= st.a ?? 1;
  if (st.alert > 0) { const g = ctx.createRadialGradient(x * G, y * G, 0, x * G, y * G, 1.0 * G); g.addColorStop(0, hexA(C.coral, 0.42 * st.alert)); g.addColorStop(1, hexA(C.coral, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * G, y * G, 1.0 * G, 0, TAU); ctx.fill(); }
  if (st.text > 0) { const g = ctx.createRadialGradient(x * G, y * G, 0, x * G, y * G, 1.0 * G); g.addColorStop(0, hexA(C.blue, 0.5 * st.text)); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * G, y * G, 1.0 * G, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (x - w / 2) * G + 3, (y - h / 2) * G + 5, w * G, h * G, 0.1 * G); ctx.fill();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (x - w / 2) * G, (y - h / 2) * G, w * G, h * G, 0.1 * G); ctx.fill();
  ctx.strokeStyle = hexA(st.off ? GREY : C.ink, st.off ? 0.4 : 0.8); ctx.lineWidth = 3; ctx.stroke();
  const sx = x - w / 2 + 0.06, sy = y - h / 2 + 0.1, sw = w - 0.12, sh = h - 0.22;
  if (!st.off) { ctx.fillStyle = '#18211D'; roundRect(ctx, sx * G, sy * G, sw * G, sh * G, 0.05 * G); ctx.fill(); }
  if (st.text > 0) { ctx.fillStyle = hexA(C.blueSoft, st.text); roundRect(ctx, sx * G, sy * G, sw * G, sh * G, 0.05 * G); ctx.fill(); envelope(ctx, x * G, y * G - 0.02 * G, 0.26 * G, st.text, C.blue); }
  if (st.alert > 0) {
    ctx.fillStyle = hexA(C.coral, st.alert); roundRect(ctx, sx * G, sy * G, sw * G, sh * G, 0.05 * G); ctx.fill();
    ctx.save(); ctx.globalAlpha *= st.alert; ctx.fillStyle = C.ink; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x * G, (y - 0.22) * G); ctx.lineTo((x + 0.17) * G, (y + 0.09) * G); ctx.lineTo((x - 0.17) * G, (y + 0.09) * G); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C.coral; ctx.fillRect(x * G - 2.5, (y - 0.12) * G, 5, 0.1 * G); ctx.fillRect(x * G - 2.5, (y + 0.015) * G, 5, 4); ctx.restore();
  }
  if (st.plane > 0) { ctx.save(); ctx.globalAlpha *= st.plane; ctx.translate(x * G, (y - h / 2 + 0.05) * G); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(2, -1); ctx.lineTo(8, 2); ctx.lineTo(8, 4); ctx.lineTo(2, 2); ctx.lineTo(1.5, 6); ctx.lineTo(3.5, 8); ctx.lineTo(-3.5, 8); ctx.lineTo(-1.5, 6); ctx.lineTo(-2, 2); ctx.lineTo(-8, 4); ctx.lineTo(-8, 2); ctx.lineTo(-2, -1); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (st.buzz > 0) { ctx.strokeStyle = hexA(C.ink, 0.7 * st.buzz); ctx.lineWidth = 3; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x * G, y * G, (w / 2 + 0.14) * G, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(x * G, y * G, (w / 2 + 0.28) * G, s > 0 ? -0.4 : Math.PI - 0.4, s > 0 ? 0.4 : Math.PI + 0.4); ctx.stroke(); } }
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function tick(ctx, x, y, s, a) {                                               // the delivery-report token (a small ✓ disc)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.arc(x + 3, y + 4, s, 0, TAU); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); ctx.restore(); check(ctx, x, y, s * 1.1, C.blue, a);
}

// ------------------------------------------------------------------ screen-space cards (same grammar as the english-32 cutaway)
function card(ctx, t, a, cm) {
  if (a <= 0.01) return;
  const X0 = 96, X1 = 864, Y0 = 492, Y1 = 1020, m1 = 1 - env(t, ...T.swap), m2 = env(t, ...T.swap);
  ctx.save(); ctx.globalAlpha = a;
  if (m1 > 0) {                                                                // leader to the close-up phone
    const px = 540 + (PH[PZ][0] - cm.x) * G * cm.z, py = 1000 + (PH[PZ][1] - cm.y) * G * cm.z;
    ctx.save(); ctx.globalAlpha *= m1; ctx.strokeStyle = hexA(C.blueSoft, 0.5); ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(200, Y1); ctx.lineTo(px - 20, py - 30); ctx.moveTo(330, Y1); ctx.lineTo(px + 20, py - 30); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 3; roundRect(ctx, px - 30, py - 44, 60, 88, 12); ctx.stroke(); ctx.restore();
  }
  roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 22); ctx.fillStyle = 'rgba(8,11,10,0.95)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.45); ctx.lineWidth = 3; ctx.stroke();
  ctx.textBaseline = 'middle';
  if (m1 > 0) {                                                                // l4: the alert arrives with nothing set up
    ctx.save(); ctx.globalAlpha *= m1;
    const PX = 150, PY = 530, PW = 236, PHh = 440;
    const g = ctx.createRadialGradient(PX + PW / 2, PY + 150, 0, PX + PW / 2, PY + 150, 260); g.addColorStop(0, hexA(C.coral, 0.25)); g.addColorStop(1, hexA(C.coral, 0)); ctx.fillStyle = g; ctx.fillRect(X0 + 4, Y0 + 4, 420, Y1 - Y0 - 8);
    roundRect(ctx, PX, PY, PW, PHh, 34); ctx.fillStyle = '#0D1311'; ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.85); ctx.lineWidth = 5; ctx.stroke();
    roundRect(ctx, PX + 14, PY + 16, PW - 28, PHh - 32, 22); ctx.fillStyle = '#18211D'; ctx.fill();
    // status bar: mobile data and Wi-Fi, struck out on their words
    const dataX = PX + PW - 92, wifiX = PX + PW - 48, sbY = PY + 46;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(dataX - 7, sbY + 10); ctx.lineTo(dataX - 7, sbY - 10); ctx.moveTo(dataX - 13, sbY - 4); ctx.lineTo(dataX - 7, sbY - 10); ctx.lineTo(dataX - 1, sbY - 4);
    ctx.moveTo(dataX + 7, sbY - 10); ctx.lineTo(dataX + 7, sbY + 10); ctx.moveTo(dataX + 1, sbY + 4); ctx.lineTo(dataX + 7, sbY + 10); ctx.lineTo(dataX + 13, sbY + 4); ctx.stroke();
    for (const r of [6, 13, 20]) { ctx.beginPath(); ctx.arc(wifiX, sbY + 10, r, 1.25 * Math.PI, 1.75 * Math.PI); ctx.stroke(); }
    const sl = (cx, k) => { if (k <= 0) return; ctx.strokeStyle = C.coral; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 16, sbY + 14); ctx.lineTo(cx - 16 + 32 * k, sbY + 14 - 30 * k); ctx.stroke(); };
    sl(dataX, clamp((t - T.data) / 0.2)); sl(wifiX, clamp((t - T.wifi) / 0.2));
    // the alert on screen (generic, no real alert text)
    const ab = 1;
    roundRect(ctx, PX + 20, PY + 100, PW - 40, 150, 18); ctx.fillStyle = hexA(C.coral, ab); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(PX + 58, PY + 124); ctx.lineTo(PX + 78, PY + 160); ctx.lineTo(PX + 38, PY + 160); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.coral; ctx.fillRect(PX + 56, PY + 135, 4, 14); ctx.fillRect(PX + 56, PY + 152, 4, 4);
    ctx.fillStyle = C.ink; ctx.font = '23px EBold'; ctx.textAlign = 'left'; ctx.fillText('Emergency', PX + 84, PY + 132); ctx.fillText('alert', PX + 84, PY + 160);
    ctx.fillStyle = hexA(C.ink, 0.55); for (const [yy, ww] of [[214, 150], [232, 110]]) roundRect(ctx, PX + 44, PY + yy, ww, 9, 4), ctx.fill();
    ctx.fillStyle = hexA(C.ink, 0.12); for (const yy of [290, 330, 370]) { roundRect(ctx, PX + 30, PY + yy, PW - 60, 24, 8); ctx.fill(); }
    // not needed: sign-up, mobile data, Wi-Fi (each struck on its word)
    ctx.textAlign = 'left'; ctx.font = '30px ESemi'; ctx.fillStyle = GREY; ctx.fillText('not needed', 450, 566);
    const chip = (y, txt, tw) => { const k = env(t, tw - 0.05, tw + 0.2); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - ease.outBack(k)) * 16);
      ctx.font = '44px EBold'; const w = ctx.measureText(txt).width; roundRect(ctx, 446, y - 40, w + 48, 80, 24); ctx.fillStyle = '#141B18'; ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.25); ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = C.ink; ctx.fillText(txt, 470, y + 2); const s = clamp((t - tw - 0.15) / 0.25); ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(462, y + 2); ctx.lineTo(462 + (w + 16) * s, y + 2); ctx.stroke(); ctx.restore(); };
    chip(660, 'sign-up', T.signup); chip(770, 'mobile data', T.data); chip(880, 'Wi-Fi', T.wifi);
    ctx.font = '22px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'center'; ctx.fillText('gov.uk, “How emergency alerts work”', 480, Y1 - 26);
    ctx.restore();
  }
  if (m2 > 0) {                                                                // l5: the UK national test (UK Parliament statement HCWS740)
    ctx.save(); ctx.globalAlpha *= m2;
    ctx.textAlign = 'left'; ctx.font = '30px ESemi'; ctx.fillStyle = GREY; ctx.fillText('UK national test · 23 April 2023', 132, 540);
    const COLS = 20, ROWS = 5, PX0 = 150, PY0 = 590, DX = 34, DY = 56, order = [...Array(100).keys()].sort((i, j) => hash(i * 7.7 + 1) - hash(j * 7.7 + 1)), dark = new Set(order.slice(0, 20));
    for (let i = 0; i < 100; i++) { const c = i % COLS, r = Math.floor(i / COLS), x = PX0 + c * DX, y = PY0 + r * DY, on = !dark.has(i), k = on ? env(t, T.wave + c * 0.022, T.wave + c * 0.022 + 0.1) : 0;
      if (k > 0) { ctx.fillStyle = hexA(C.coral, 0.22 * k); ctx.beginPath(); ctx.arc(x + 11, y + 19, 20, 0, TAU); ctx.fill(); }
      roundRect(ctx, x, y, 22, 38, 5); ctx.fillStyle = k > 0 ? hexA(C.coral, 0.25 + 0.75 * k) : '#18211D'; ctx.fill(); ctx.strokeStyle = hexA(on ? C.ink : GREY, on ? 0.6 : 0.35); ctx.lineWidth = 2; ctx.stroke(); }
    const n = Math.round(80 * ease.out(clamp((t - T.count[0]) / (T.count[1] - T.count[0]))));
    ctx.font = '104px EDisplay'; ctx.fillStyle = C.coral; ctx.textAlign = 'left'; ctx.fillText(`${n}%`, 128, 924);
    ctx.font = '34px EBold'; ctx.fillStyle = C.ink; ctx.fillText('of all UK mobile phones', 390, 902);
    ctx.font = '28px ESemi'; ctx.fillStyle = GREY; ctx.fillText('received it (estimated)', 390, 944);
    ctx.font = '22px ESemi'; ctx.textAlign = 'center'; ctx.fillText('UK Parliament written statement HCWS740', 480, Y1 - 26);
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, F = fz(t);
  streets(ctx, fa);
  const hexA_ = Math.max(F * 0.8, 0.55) * (1 - 0.6 * v), fill = Math.max(F * 0.6, env(t, T.area - 0.1, T.area + 0.3) * (1 - env(t, T.card[0], T.card[1]) * 0.6)) * (1 - v);
  hexCell(ctx, t, hexA_, fill);
  // broadcasts: frame zero, hook, l3 onward (cyclic repeats while the alert is live)
  const bA = Math.max(F, env(t, T.bc1, T.bc1 + 0.05) * (1 - env(t, ...T.reset))) * (1 - v);
  broadcastRings(ctx, t, F > 0.01 ? -1 : T.bc1, bA);
  broadcastRings(ctx, t, T.bc2, env(t, T.bc2, T.bc2 + 0.05) * (1 - v));
  if (F > 0.01) { ctx.save(); ctx.globalAlpha *= F; ctx.strokeStyle = hexA(C.blueSoft, 0.85); ctx.lineWidth = 0.16 * G; ctx.beginPath(); ctx.arc(MT[0] * G, MT[1] * G, 3.3 * G, 0, TAU); ctx.stroke(); ctx.restore(); }   // frame zero: the broadcast front mid-sweep
  // l2: one text, one route, one phone; a delivery report comes back
  const ra = env(t, T.text - 0.05, T.text + 0.1) * (1 - env(t, ...T.textOff)) * (1 - v), Lr = len(ROUTE);
  if (ra > 0) { ctx.save(); ctx.globalAlpha *= ra; strokePath(ctx, ROUTE, Lr * clamp((t - T.text) / 0.45), 0.12 * G, C.blue, true); ctx.restore();
    const ek = clamp((t - (T.text + 0.25)) / (T.arrive - T.text - 0.25)); if (ek < 1) { const p = at(ROUTE, Lr * ease.inOut(ek)); envelope(ctx, p[0] * G, (p[1] - 0.42) * G, 0.5 * G, ra); }
    const rk = clamp((t - T.report) / (T.reportBack - T.report)); if (rk > 0 && rk < 1) { const p = at(ROUTE, Lr * (1 - ease.inOut(rk))); tick(ctx, p[0] * G, (p[1] + 0.4) * G, 0.2 * G, ra); } }
  tag(ctx, 'to: one number', (ROUTE[1][0] + ROUTE[2][0]) / 2 + 0.5, ROUTE[1][1] + 1.0, 0.42, C.blue, env(t, T.text + 0.2, T.text + 0.45) * (1 - env(t, T.report - 0.2, T.report)) * (1 - env(t, ...T.textOff)) * (1 - v));
  tag(ctx, 'delivery report ✓', (ROUTE[1][0] + ROUTE[2][0]) / 2 + 0.5, ROUTE[1][1] + 1.0, 0.42, C.blueSoft, env(t, T.report + 0.15, T.report + 0.4) * (1 - env(t, ...T.textOff)) * (1 - v));
  const lit = Math.max(F, env(t, T.bc1 - 0.15, T.bc1) * (1 - env(t, ...T.reset)), env(t, T.text - 0.15, T.text) * (1 - env(t, ...T.textOff)), env(t, T.bc2 - 0.15, T.bc2)) * (1 - 0.7 * v);
  mast(ctx, t, lit, fa);
  // phones
  for (let i = 0; i < PH.length; i++) {
    const al = alertLevel(i, t) * (1 - 0.55 * v), tx = i === PT ? env(t, T.arrive, T.arrive + 0.15) * (1 - env(t, ...T.textOff)) * (1 - v) : 0;
    const lt = Math.max(t - litAt(i, T.bc1), -1) , l2 = t - litAt(i, T.bc2), bz = Math.max(lt >= 0 && lt < 0.45 && t < T.reset[0] ? 1 - lt / 0.45 : 0, l2 >= 0 && l2 < 0.45 ? 1 - l2 / 0.45 : 0, i === PT && t > T.arrive && t < T.arrive + 0.45 ? 1 - (t - T.arrive) / 0.45 : 0);
    phone(ctx, PH[i], t, { alert: al, text: tx, buzz: bz * (1 - v), off: i === PC && t > T.off + 0.1, plane: i === PB ? env(t, T.plane, T.plane + 0.2) * (1 - v) : 0, a: fa });
  }
  // l1: nobody texted them
  const nt = env(t, T.noText, T.noText + 0.25) * (1 - env(t, ...T.reset)) * (1 - v);
  if (nt > 0) { envelope(ctx, (MT[0] + 1.25) * G, (MT[1] - 0.9) * G, 0.55 * G, nt * 0.8, C.blue); cross(ctx, [MT[0] + 1.25, MT[1] - 0.9], 0.28, nt * env(t, T.noText + 0.15, T.noText + 0.3)); }
  tag(ctx, 'no texts sent', M[0], 24.35, 0.44, C.ink, nt);
  // l3: an area, not a number
  tag(ctx, 'to: everyone in this area', M[0], 24.35, 0.44, C.blueSoft, env(t, T.area, T.area + 0.25) * (1 - env(t, T.card[0] - 0.2, T.card[0])) * (1 - v));
  // l6: practical payoff on three phones
  const pa = (1 - env(t, T.cta - 0.4, T.cta)) * (1 - v);
  tag(ctx, 'on + updated ✓', PH[PA][0], PH[PA][1] + 0.86, 0.42, C.blueSoft, env(t, T.updated - 0.15, T.updated + 0.1) * pa);
  tag(ctx, 'off: no alerts', PH[PC][0], PH[PC][1] + 0.86, 0.42, GREY, env(t, T.off + 0.1, T.off + 0.35) * pa);
  tag(ctx, 'airplane mode: may miss', PH[PB][0] - 0.3, PH[PB][1] + 0.86, 0.42, C.coral, env(t, T.plane + 0.1, T.plane + 0.35) * pa);
}

// ------------------------------------------------------------------ screen-space instrument (left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, 5.0, 5.35) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  const m1 = 1 - env(t, 13.7, 14.0), m2 = env(t, 13.7, 14.0) * (1 - env(t, 20.7, 21.0)), m3 = env(t, 20.7, 21.0);
  ctx.textBaseline = 'middle';
  const head = (l, r) => { ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText(l, 132, 1450); ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(r, 830, 1450); };
  const row = (y, name, col, mid, right, a1, a2, a3) => { if (a1 <= 0) return; ctx.save(); ctx.globalAlpha *= a1; ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = col; ctx.fillText(name, 132, y);
    ctx.globalAlpha *= 1; if (a2 > 0) { ctx.save(); ctx.globalAlpha *= a2; ctx.fillStyle = C.ink; ctx.font = '26px EBold'; ctx.fillText(mid, 262, y); ctx.restore(); }
    if (a3 > 0 && right) { ctx.save(); ctx.globalAlpha *= a3; ctx.textAlign = 'right'; ctx.fillStyle = col; ctx.font = '26px EBold'; ctx.fillText(right, 830, y); ctx.restore(); } ctx.restore(); };
  if (m1 > 0) { ctx.save(); ctx.globalAlpha *= m1;                             // how each is addressed (3GPP TS 23.040 vs 23.041)
    head('how it is addressed', '3GPP TS 23.040 · 23.041');
    row(1494, 'text', C.blueSoft, '→ one phone', 'delivery report ✓', env(t, 5.0, 5.35), env(t, T.text + 0.3, T.text + 0.6), env(t, T.report + 0.2, T.report + 0.45));
    row(1542, 'alert', C.coral, '→ an area, not a number', 'no report', env(t, T.hex, T.hex + 0.3), env(t, T.area, T.area + 0.3), env(t, T.bc2 + 0.3, T.bc2 + 0.6));
    ctx.restore(); }
  if (m2 > 0) { ctx.save(); ctx.globalAlpha *= m2;                             // where alerts work (gov.uk)
    head('where alerts work (UK)', 'gov.uk');
    row(1494, 'networks', C.coral, '', '4G and 5G', 1, 0, 1);
    row(1542, 'phones', C.coral, '', 'iOS 14.5+ · Android 11+', 1, 0, 1);
    ctx.restore(); }
  if (m3 > 0) { ctx.save(); ctx.globalAlpha *= m3;                             // practical: what stops an alert (gov.uk)
    head('no alert if your phone is', 'gov.uk');
    row(1494, 'off', C.coral, '', 'or on 2G/3G, or Wi-Fi only', 1, 0, 1);
    row(1542, 'maybe not', GREY, '', 'in airplane mode', env(t, T.plane, T.plane + 0.3), 0, env(t, T.plane, T.plane + 0.3));
    ctx.restore(); }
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
  drawScene(ctx, t, cm);
  const v = veil(t);                                                         // paper veil for the CTA
  if (v > 0) { ctx.fillStyle = hexA(C.bg, 0.7 * v); ctx.fillRect(0, 0, SHEET.w * G, SHEET.h * G); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const vg = ctx.createRadialGradient(540, 1000, 560, 540, 1000, 1260); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const tg = ctx.createLinearGradient(0, 0, 0, 320); tg.addColorStop(0, 'rgba(8,11,10,0.82)'); tg.addColorStop(1, 'rgba(8,11,10,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 320);
  const bg = ctx.createLinearGradient(0, 1640, 0, 1920); bg.addColorStop(0, 'rgba(8,11,10,0)'); bg.addColorStop(1, 'rgba(8,11,10,0.9)'); ctx.fillStyle = bg; ctx.fillRect(0, 1640, W, 280);
}
// frame-zero title: truthful curiosity words in the caption band, handing over to the first caption at ~0.55 s
// candidate A "EVERY PHONE / AT ONCE" (wide: the mast's broadcast lighting every phone in its cell)
// vs B "NO NUMBER / NEEDED" (close: the lit mast and a few alerted phones)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['EVERY PHONE', 'AT ONCE'] : ['NO NUMBER', 'NEEDED'];
  let sz = big ? 168 : 104; ctx.font = `${sz}px EDisplay`;                   // fit the wider line inside x 100–900
  const wmax = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width); if (wmax > 790) sz = Math.floor(sz * 790 / wmax);
  const line = (s, y, col) => { ctx.font = `${sz}px EDisplay`; ctx.lineWidth = big ? 22 : 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  if (big) { line(l1, 330, C.ink); line(l2, 330 + sz * 1.02, C.blueSoft); }
  else { line(l1, 366, C.ink); line(l2, 366 + Math.max(84, sz * 0.9), C.blueSoft); }
  ctx.restore();
}
export function drawFrame(ctx, t, assets) {
  const cm = cam(t);
  drawWorld(ctx, t, cm);
  card(ctx, t, env(t, ...T.card) * (1 - env(t, ...T.cardOut)) * (1 - veil(t)), cm);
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
  add(0.02, 'chime', 0.1); add(T.bc1, 'sweep', 0.12, { dur: 0.5 }); add(T.bc1 + 0.22, 'buzz', 0.14); add(T.noText + 0.15, 'stamp', 0.1);
  add(T.text, 'pen', 0.1, { dur: 0.45 }); add(T.text + 0.25, 'zip', 0.12); add(T.arrive, 'buzz', 0.1); add(T.report, 'click', 0.12); add(T.reportBack, 'stop', 0.12);
  add(T.area, 'land', 0.07); add(T.bc2, 'sweep', 0.08, { dur: 0.5 }); add(T.bc2 + 0.22, 'buzz', 0.09);
  add(T.card[0], 'callout', 0.14); for (const w of [T.signup, T.data, T.wifi]) add(w + 0.15, 'pen', 0.08, { dur: 0.25 });
  add(T.swap[0], 'callout', 0.1); add(T.wave, 'dots', 0.12, { dur: 0.5 }); add(T.count[1], 'bar', 0.12, { step: 3 }); add(T.cardOut[0], 'callout', 0.1);
  add(T.off + 0.1, 'offline', 0.1); add(T.updated, 'click', 0.12); add(T.plane + 0.1, 'turn', 0.12); add(T.block, 'retry', 0.1);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
