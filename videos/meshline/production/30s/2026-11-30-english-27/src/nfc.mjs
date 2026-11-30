// Meshline production 30s, batch 2026-11-30-english-27: "Why tap to pay only works when you almost touch".
// Same Transit-Map world as english-06..26 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). NFC: short range by design (Android: "typically
// requiring a distance of 4 cm or less"; NFC Forum: "typical range of up to 2cm"); inductive coupling between coils
// via a magnetic field (ITU-R SM.2153-9 §3.11) whose near-field strength rolls off at 60 dB/decade (CEPT ECC Report 208),
// i.e. 1/distance^3: each doubling leaves about an eighth (beyond the coil's own size). Cm scale exaggerated; the field
// lines are a dipole sketch. No Meshline NFC, payment or radio claims (listing facts only in the CTA).
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { W, H, C, clamp, lerp, inv, TAU, ease, env, hash, hexA, roundRect, K } from '../../../../education/pilot-01/src/core.mjs';

export const DURATION = 30;
const G = 60, SHEET = { w: 18, h: 40 };
const CAPS = JSON.parse(fs.readFileSync(new URL('../captions.json', import.meta.url)));
CAPS[0].a = Math.max(CAPS[0].a, 0.55);                                       // the frame-zero title words hand over to the first caption
const SCREEN_CY = 1000, CAP_CX = 500;                                      // captions centred in x 100..900 (2026-11-11 brief)
const GREY = '#B5BDB8';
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
// ------------------------------------------------------------------ cross-section: a card reader on a table, a phone hovering above it (side view, cm scale exaggerated)
const RX = 9.0, RT = 21.0, KCM = 0.36;                                       // reader centre x, reader top y, cells per cm
const C0 = [RX, RT + 0.18];                                                   // reader coil centre (just under its top)
const yOf = cm => RT - cm * KCM;                                              // phone bottom height for a gap in cm
const T = {
  why: 2.4, zone: 4.9, few: 6.0,
  coils: 8.6, coilP: 9.5,
  field: 11.9, link: [12.75, 13.5], fade: 14.4,
  up8: [17.0, 17.8], eighth: 19.2, up16: [19.95, 20.6], sixty: 20.4,
  close: [22.25, 23.0], tap: 24.4,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
// the phone's gap in cm: 8 (hook, too far) → 4 (linked) → 8 → 16 (each doubling) → 1 (payoff)
function gapCm(t) {
  const k = [[0, 8], [T.link[0], 8], [T.link[1], 4], [T.up8[0], 4], [T.up8[1], 8], [T.up16[0], 8], [T.up16[1], 16], [T.close[0], 16], [T.close[1], 1]];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const [t0, a] = k[i - 1], [t1, b] = k[i]; return lerp(a, b, ease.inOut(inv(t0, t1, t))); } return 1;
}
// relative field at the phone (near-field magnetic dipole: falls as 1/distance^3, i.e. 60 dB per decade), normalised to 1 at 4 cm
const fieldAt = cm => Math.min(4, (4 / Math.max(cm, 1)) ** 3);

// ------------------------------------------------------------------ camera (each key inside the sheet: left/right edges and the top edge)
function cam(t) {
  return K(t, [
    [0, { x: 9.0, y: 19.6, z: 1.5 }], [3.4, { x: 9.0, y: 19.6, z: 1.53 }],              // hook: so close, no tap
    [4.0, { x: 9.0, y: 19.2, z: 1.3 }], [7.4, { x: 9.0, y: 19.2, z: 1.3 }],             // NFC reaches a few centimetres
    [8.1, { x: 9.0, y: 19.8, z: 1.75 }], [10.8, { x: 9.0, y: 19.8, z: 1.78 }],          // two coils (x-ray)
    [11.5, { x: 9.0, y: 19.5, z: 1.4 }], [16.2, { x: 9.0, y: 19.5, z: 1.42 }],          // the field links them and fades fast
    [16.8, { x: 9.0, y: 18.7, z: 1.22 }], [21.4, { x: 9.0, y: 18.7, z: 1.24 }],         // each doubling: an eighth, then a sixty-fourth
    [22.1, { x: 9.0, y: 19.7, z: 1.55 }], [25.3, { x: 9.0, y: 19.7, z: 1.58 }],         // payoff: close, right over the mark
    [26.2, { x: 9.0, y: 19.2, z: 1.3 }], [30, { x: 9.0, y: 19.3, z: 1.38 }],            // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function reader(ctx, a, mark) {                                             // a generic card reader (no logos); a ring mark shows where to tap
  if (a <= 0.01) return; const x = RX * G, y = RT * G, w = 4.6 * G, h = 1.6 * G;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = hexA(C.ink, 0.06); ctx.fillRect(0, (RT + 1.6) * G, SHEET.w * G, 0.12 * G);       // table edge
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x - w / 2 + 6, y + 8, w, h, 0.22 * G); ctx.fill();
  ctx.fillStyle = '#1C2521'; roundRect(ctx, x - w / 2, y, w, h, 0.22 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.45); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = hexA(C.ink, 0.12); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) roundRect(ctx, x + 0.7 * G + j * 0.38 * G, y + 0.5 * G + i * 0.32 * G, 0.28 * G, 0.22 * G, 4), ctx.fill();
  if (mark > 0) { ctx.globalAlpha *= mark; ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 3; for (const r of [0.18, 0.34, 0.5]) { ctx.beginPath(); ctx.ellipse(x - 0.9 * G, y + 0.02 * G, r * G, r * 0.32 * G, 0, Math.PI, 0); ctx.stroke(); } }
  ctx.restore();
}
function coil(ctx, cx, cy, w, a, col = C.blueSoft) {                        // a flat coil seen edge-on: stacked thin ellipses
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(cx * G, (cy + i * 0.035) * G, (w / 2 - i * 0.18) * G, 0.11 * G, 0, 0, TAU); ctx.stroke(); } ctx.restore();
}
function phone(ctx, gap, a, xray, lit) {                                    // a phone lying flat, side view; x-ray shows its coil
  if (a <= 0.01) return; const yb = yOf(gap), w = 3.4, h = 0.42, x0 = (RX - w / 2) * G, y0 = (yb - h) * G;
  ctx.save(); ctx.globalAlpha *= a;
  if (lit > 0) { const g = ctx.createRadialGradient(RX * G, (yb - h / 2) * G, 0, RX * G, (yb - h / 2) * G, 2.4 * G); g.addColorStop(0, hexA(C.blueSoft, 0.45 * lit)); g.addColorStop(1, hexA(C.blueSoft, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(RX * G, (yb - h / 2) * G, 2.4 * G, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x0 + 5, y0 + 8, w * G, h * G, 0.12 * G); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x0, y0, w * G, h * G, 0.12 * G); ctx.fill();
  ctx.fillStyle = '#0E1412'; roundRect(ctx, x0 + 0.06 * G, y0 + 0.07 * G, w * G - 0.12 * G, 0.14 * G, 0.05 * G); ctx.fill();
  if (xray > 0) { ctx.globalAlpha *= xray; ctx.fillStyle = hexA(C.bg, 0.85); roundRect(ctx, x0 + 0.04 * G, y0 + 0.04 * G, w * G - 0.08 * G, h * G - 0.08 * G, 0.1 * G); ctx.fill(); coil(ctx, RX - 0.9, yb - 0.15, 1.7, 1, C.blueSoft); }
  ctx.restore();
}
// field lines of a small loop (magnetic dipole): r = L·sin²θ around the coil axis; brightness falls with distance
function fieldLines(ctx, t, a) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  const g = ctx.createRadialGradient(C0[0] * G, C0[1] * G, 0, C0[0] * G, C0[1] * G, 3.2 * G); g.addColorStop(0, hexA(C.blueSoft, 0.5)); g.addColorStop(0.35, hexA(C.blueSoft, 0.12)); g.addColorStop(1, hexA(C.blueSoft, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(C0[0] * G, C0[1] * G, 3.2 * G, Math.PI, TAU); ctx.fill();
  const Ls = [2.0, 3.4, 5.2, 7.6, 10.5, 14.5];
  for (const [li, L] of Ls.entries()) {
    const la = Math.max(0.16, 1.05 - li * 0.17) * (t < T.field && li > 2 ? 0.35 : 1);   // inner lines bright, outer faint (field falls fast)
    for (const side of [-1, 1]) {
      ctx.beginPath(); let first = true;
      for (let i = 3; i <= 90; i++) { const th = i / 180 * Math.PI, r = L * Math.sin(th) ** 2, x = C0[0] + side * r * Math.sin(th), y = C0[1] - r * Math.cos(th); if (y > RT + 0.2) break; first ? ctx.moveTo(x * G, y * G) : ctx.lineTo(x * G, y * G); first = false; }
      ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 40 * side; ctx.strokeStyle = hexA(C.blueSoft, la); ctx.lineWidth = Math.max(2.5, 8 / Math.sqrt(L)); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  ctx.restore();
}
function ruler(ctx, gap, a) {                                               // a vertical cm ruler at the left, with the ≤ 4 cm tap zone
  if (a <= 0.01) return; const x = RX - 3.4;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x * G, RT * G); ctx.lineTo(x * G, yOf(16.5) * G); ctx.stroke();
  for (const cm of [2, 4, 8, 16]) { ctx.beginPath(); ctx.moveTo((x - 0.18) * G, yOf(cm) * G); ctx.lineTo((x + 0.18) * G, yOf(cm) * G); ctx.stroke(); }
  ctx.restore();
  for (const cm of [2, 4, 8, 16]) label(ctx, `${cm} cm`, x - 0.35, yOf(cm), 0.42, GREY, 'right', 'EBold', a);
  // the phone's height marker
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo((x + 0.25) * G, yOf(gap) * G); ctx.lineTo((x + 0.55) * G, (yOf(gap) - 0.16) * G); ctx.lineTo((x + 0.55) * G, (yOf(gap) + 0.16) * G); ctx.closePath(); ctx.fill(); ctx.restore();
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t) {
  const v = veil(t), gap = gapCm(t), linked = gap <= 4.05;
  // tap zone (≤ 4 cm): a soft band above the reader
  const za = env(t, T.zone, T.zone + 0.3) * (1 - v);
  if (za > 0) { ctx.save(); ctx.globalAlpha *= za; ctx.fillStyle = hexA(C.blue, 0.12); ctx.fillRect((RX - 2.6) * G, yOf(4) * G, 5.2 * G, 4 * KCM * G); ctx.strokeStyle = hexA(C.blueSoft, 0.6); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.strokeRect((RX - 2.6) * G, yOf(4) * G, 5.2 * G, 4 * KCM * G); ctx.setLineDash([]); ctx.restore();
    label(ctx, '≤ 4 cm', RX + 2.8, yOf(2), 0.52, C.blueSoft, 'left', 'EBold', za * (1 - env(t, 11.2, 11.5))); }
  // the field (from the line about the field onward; faint in the hook so frame zero shows it falling short)
  const fa = (t < T.field ? 0.35 : 0.35 + 0.65 * env(t, T.field, T.field + 0.5)) * (1 - 0.7 * v);
  reader(ctx, 1 - 0.55 * v, env(t, T.close[0] - 0.4, T.close[0]) * (1 - v));
  fieldLines(ctx, t, fa);
  coil(ctx, C0[0], C0[1], 3.0, env(t, T.coils, T.coils + 0.3) * (1 - 0.7 * v) + (t < T.coils ? 0.25 : 0));
  label(ctx, 'coil', RX + 2.6, RT + 0.62, 0.5, C.blueSoft, 'left', 'EBold', env(t, T.coils, T.coils + 0.25) * (1 - env(t, 11.0, 11.3)));
  // the phone: x-ray from the coil line; it glows when coupled
  const xr = env(t, T.coilP - 0.2, T.coilP + 0.1) * (1 - v);
  const lit = linked && t > T.link[1] - 0.2 && t < T.up8[0] + 0.4 ? 1 : (t > T.close[1] ? 1 : 0);
  phone(ctx, gap, 1 - 0.55 * v, xr, lit * (1 - v));
  label(ctx, 'coil', RX + 1.9, yOf(gap) - 0.85, 0.5, C.blueSoft, 'left', 'EBold', env(t, T.coilP, T.coilP + 0.25) * (1 - env(t, 11.0, 11.3)));
  label(ctx, 'phone', RX - 1.9, yOf(gap) - 0.82, 0.5, C.ink, 'right', 'EBold', (1 - v) * (1 - env(t, 3.4, 3.8)));
  label(ctx, 'reader', RX, RT + 2.25, 0.5, C.ink, 'center', 'EBold', (1 - v) * (1 - env(t, 3.4, 3.8)));
  // hook: so close, still no tap
  const hk = 1 - env(t, 3.5, 3.9);
  if (hk > 0) { cross(ctx, [RX + 2.3, (yOf(8) + RT) / 2], 0.32, hk); label(ctx, '8 cm', RX - 2.4, (yOf(8) + RT) / 2, 0.56, GREY, 'right', 'EBold', hk);
    ctx.save(); ctx.globalAlpha *= hk * 0.8; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo((RX - 2.15) * G, yOf(8) * G); ctx.lineTo((RX - 2.15) * G, RT * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  label(ctx, '?', RX + 2.3, yOf(8) - 0.9, 1.0 * ease.outBack(clamp((t - T.why) / 0.35)), C.coral, 'center', 'EDisplay', clamp((t - T.why) / 0.2) * hk);
  // the ruler from the "few centimetres" beat on
  ruler(ctx, gap, env(t, T.zone - 0.2, T.zone + 0.2) * (1 - env(t, 21.6, 22.0)) * (1 - v));
  // linked: a coupling arc between the coils
  const la = (linked ? 1 : 0) * env(t, T.link[1] - 0.25, T.link[1]) * (1 - env(t, T.up8[0], T.up8[0] + 0.3));
  label(ctx, 'linked', RX + 2.0, (yOf(4) + RT) / 2 - 0.05, 0.56, C.blueSoft, 'left', 'EBold', la);
  label(ctx, 'fades fast', RX + 3.3, RT - 2.6, 0.56, C.ink, 'left', 'EBold', env(t, T.fade, T.fade + 0.25) * (1 - env(t, 16.4, 16.7)));
  // payoff: the tap succeeds
  const ok = env(t, T.close[1], T.close[1] + 0.2) * (1 - v);
  check(ctx, (RX + 2.25) * G, (yOf(1) - 0.4) * G, 0.7 * G, C.blueSoft, ok);
  label(ctx, 'close, over the mark', RX, yOf(1) - 1.25, 0.56, C.blueSoft, 'center', 'EBold', ok * env(t, T.tap - 0.6, T.tap - 0.4));
}

// ------------------------------------------------------------------ screen-space instrument: field at the phone (one readout; left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, T.link[1] - 0.2, T.link[1] + 0.1) * (1 - env(t, 21.8, 22.1));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.fillText('magnetic field at the phone', 132, 1452);
  const gap = gapCm(t), f = Math.min(1, fieldAt(gap)), X0 = 132, Wd = 520;
  roundRect(ctx, X0, 1500, Wd, 40, 12); ctx.fillStyle = hexA(C.ink, 0.07); ctx.fill();
  roundRect(ctx, X0, 1500, Math.max(8, Wd * f), 40, 12); ctx.fillStyle = f < 0.05 ? C.coral : C.blue; ctx.fill();
  const word = Math.abs(gap - 4) < 0.15 ? '1×' : Math.abs(gap - 8) < 0.2 ? '1/8' : Math.abs(gap - 16) < 0.3 ? '1/64' : '';
  ctx.font = '38px EBold'; ctx.textAlign = 'right'; ctx.fillStyle = f < 0.05 ? C.coral : C.blueSoft; ctx.fillText(word, 830, 1520);
  ctx.font = '22px ESemi'; ctx.fillStyle = GREY; ctx.fillText(`${Math.round(gap)} cm`, 830, 1452);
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
// frame-zero title: 4 truthful curiosity words in the caption band, handing over to the first caption at ~0.55 s
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const line = (s, y, col, size) => { ctx.font = `${size}px EDisplay`; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  if (big) { line('SO CLOSE.', 345, C.ink, 120); line('NO TAP.', 470, C.coral, 120); }
  else { line('SO CLOSE.', 362, C.ink, 96); line('NO TAP.', 452, C.coral, 96); }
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
  add(0.02, 'offline', 0.12); add(T.why, 'retry', 0.14);
  add(T.zone, 'sweep', 0.12, { dur: 0.6 }); add(T.few, 'click', 0.14);
  add(T.coils, 'click', 0.14); add(T.coilP, 'click', 0.14);
  add(T.field, 'sweep', 0.16, { dur: 0.8 }); add(T.link[0], 'pen', 0.12, { dur: 0.7 }); add(T.link[1], 'chime', 0.16); add(T.fade, 'stop', 0.14);
  add(T.up8[0], 'pen', 0.12, { dur: 0.7 }); add(T.eighth, 'click', 0.16); add(T.up16[0], 'pen', 0.12, { dur: 0.6 }); add(T.sixty, 'offline', 0.12);
  add(T.close[0], 'zip', 0.14); add(T.close[1], 'land', 0.18); add(T.close[1] + 0.15, 'chime', 0.18);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
