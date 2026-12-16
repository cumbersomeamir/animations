// Meshline production 30s, batch 2026-12-16-english-40: "Why they hear you less than you hear them".
// Same Transit-Map world as english-06..39 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: the requested subject (clear in one spot,
// noisy a few steps away in a narrow street) is multipath (english-14), already requested and replaced three times.
// New, same-genre subject: link asymmetry. ITU-R P.1812-8: the propagation model "is symmetric in the sense that it
// treats both radio terminals in the same manner ... it does not matter which terminal is the transmitter and which is
// the receiver"; ITU-R P.341-7 defines loss as the ratio of power sent to power arriving, so the same loss with less
// power sent means less power arriving. US limits: GMRS base stations up to 50 W transmitter output (47 CFR 95.1767(a)(1));
// FRS ("family") radios up to 2 W ERP on channels 1-7 and 15-22 (47 CFR 95.567); GMRS stations and FRS units may talk
// to each other (95.1731, 95.531(c)). Level curves, the "just audible" line and distances are illustrative.
// No claim that Meshline uses any particular radio, band, power or range.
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
// ------------------------------------------------------------------ side view: a base station with a tall mast (left) and a walkie-talkie user down the street (right); one path, both ways
const GY = 20.3;                                                               // ground
const MX = 3.0, MTOP = 11.0, ROOF = 17.0, BX0 = 1.6, BX1 = 4.4;                // mast x, mast top, base building roof and sides
const X0 = 11.6, X1 = 6.4;                                                     // the walkie-talkie user: start, after moving closer
const PB = 47, PY = 33, TH = 11.5;                                             // illustrative levels (dB scale): base sends more, walkie less; "just audible" line
const Lf = d => 20 * Math.log10(1 + Math.max(0, d) / 0.5);                     // the same path loss for either direction (illustrative curve, grows with distance)
const LP = { x0: 0.9, x1: 14.1, y0: 20.95, y1: 30.4 };                         // panel: signal level along the path
const AX = 28.9, LMIN = 4, DBU = 0.15;
const yL = lv => AX - (lv - LMIN) * DBU;
const T = {                                                                    // beats on the ASR word times of the narration
  base: 0.31, loud: 1.35, clear: 1.91, you: 2.89, answer: 2.97, barely: 3.65, hears: 3.85,
  path2: 5.20, same2: 6.26, both: 6.52, ways: 6.78,
  same3: 7.94, path3: 8.16, same3b: 8.72, loss: 8.84, what: 9.76, differs: 9.86, power: 10.56, sent: 10.74,
  rules: 12.15, base4: 12.99, fifty: 13.55, watts: 13.79, family: 14.77, walkie: 15.03, two: 16.07, watts2: 16.21,
  quiet: 17.59, direction: 17.85, isnt: 18.29, path5: 18.83, weaker: 19.89, sender: 20.07,
  cant: 21.31, heard: 21.61, move: 22.07, closer: 22.13, weaker6: 23.25, radio6: 23.39, sets: 23.79, range: 24.41,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const mod = (a, n) => ((a % n) + n) % n;
const labOn = t => env(t, 7.45, 7.95) * (1 - env(t, T.cta - 0.4, T.cta + 0.1));
const walk = t => ease.inOut(inv(21.95, 23.6, t));                             // "move closer"
const Xy = t => lerp(X0, X1, walk(t));
const dist = t => Xy(t) - MX;
const outEnd = t => PB - Lf(dist(t)), retEnd = t => PY - Lf(dist(t));
const P0 = () => [MX, MTOP - 0.45];                                            // base antenna
const P1 = t => [Xy(t) - 0.31, GY - 1.6];                                      // walkie antenna tip (figure faces left)
// pulse trains: emitted every GAP s while a direction is talking (one direction at a time, as with walkie-talkies)
const GAP = 0.367, TR = 1.1;
const OUTW = [[-2.403, 2.55], [25.75, 29.2]];                                  // base talks: hook, CTA
const RETW = [[-2.058, 0.0], [2.95, 4.45], [21.5, 24.9], [25.95, 29.4]];       // you talk: frame zero, "you answer", "move closer", CTA

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 10.3, y: 17.6, z: 2.4 } : { x: 5.0, y: 13.6, z: 1.9 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 7.6, y: 16.2, z: 1.2 }], [4.7, { x: 7.6, y: 16.25, z: 1.22 }],    // hook: loud one way, barely the other
    [5.2, { x: 7.6, y: 16.1, z: 1.26 }], [7.4, { x: 7.6, y: 16.15, z: 1.28 }],                       // the same path both ways
    [8.0, { x: 9, y: 24.6, z: 1.0 }], [14.5, { x: 8.9, y: 24.6, z: 1.03 }],                          // panel: same loss, different power sent
    [20.8, { x: 9, y: 24.62, z: 1.02 }], [25.1, { x: 9, y: 24.55, z: 1.02 }],                        // payoff + move closer
    [26.0, { x: 7.6, y: 16.3, z: 1.2 }], [30, { x: 7.6, y: 16.4, z: 1.23 }],                         // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function sky(ctx, a) {
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, 6 * G, 0, GY * G); g.addColorStop(0, 'rgba(18,24,38,0.0)'); g.addColorStop(0.45, 'rgba(18,24,38,0.4)'); g.addColorStop(1, 'rgba(26,32,44,0.55)');
  ctx.fillStyle = g; ctx.fillRect(-2 * G, 6 * G, 22 * G, (GY - 6) * G); ctx.restore();
}
function tree(ctx, x, s, a) {
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = hexA(GREY, 0.45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x * G, GY * G); ctx.lineTo(x * G, (GY - 0.9 * s) * G); ctx.stroke();
  ctx.fillStyle = '#16211C'; ctx.beginPath(); ctx.arc(x * G, (GY - 1.35 * s) * G, 0.55 * s * G, 0, TAU); ctx.fill(); ctx.strokeStyle = hexA(GREY, 0.42); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
function building(ctx, x0, x1, top, a, lit, seed) {                            // plain block with a window grid
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#121917'; ctx.fillRect(x0 * G, top * G, (x1 - x0) * G, (GY - top) * G); ctx.strokeStyle = hexA(C.ink, 0.42); ctx.lineWidth = 2.5;   // sides stop short of the ground line (no stacked strokes at the corners)
  ctx.beginPath(); ctx.moveTo(x0 * G, (GY - 0.1) * G); ctx.lineTo(x0 * G, top * G); ctx.lineTo(x1 * G, top * G); ctx.lineTo(x1 * G, (GY - 0.1) * G); ctx.stroke();
  for (let y = top + 0.35; y < GY - 0.9; y += 0.62) for (let x = x0 + 0.22; x < x1 - 0.3; x += 0.42) { const h = hash(x * 3.1 + y * 7.7 + seed);
    ctx.fillStyle = h < lit ? hexA(C.blueSoft, 0.16 + 0.1 * h) : 'rgba(255,255,255,0.035)'; ctx.fillRect(x * G, y * G, 0.2 * G, 0.28 * G); }
  ctx.restore();
}
function baseStation(ctx, t, a, tx) {                                          // a small radio building with a lattice mast and a whip antenna (generic, no brand)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = '#131A18'; ctx.fillRect(BX0 * G, ROOF * G, (BX1 - BX0) * G, (GY - ROOF) * G); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 2.5; ctx.strokeRect(BX0 * G, ROOF * G, (BX1 - BX0) * G, (GY - ROOF) * G);
  ctx.fillStyle = '#0D1311'; ctx.fillRect(2.0 * G, 18.75 * G, 0.6 * G, (GY - 18.75) * G); ctx.strokeRect(2.0 * G, 18.75 * G, 0.6 * G, (GY - 18.75) * G);   // door
  ctx.fillStyle = hexA(C.blueSoft, 0.2); ctx.fillRect(3.1 * G, 17.6 * G, 0.9 * G, 0.55 * G); ctx.strokeStyle = hexA(C.ink, 0.4); ctx.lineWidth = 2; ctx.strokeRect(3.1 * G, 17.6 * G, 0.9 * G, 0.55 * G);
  const top = MTOP + 0.35, half = y => lerp(0.32, 0.07, (ROOF - y) / (ROOF - top));
  ctx.strokeStyle = hexA(C.ink, 0.62); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo((MX - 0.32) * G, ROOF * G); ctx.lineTo((MX - 0.07) * G, top * G); ctx.moveTo((MX + 0.32) * G, ROOF * G); ctx.lineTo((MX + 0.07) * G, top * G); ctx.stroke();
  ctx.lineWidth = 1.8; ctx.strokeStyle = hexA(C.ink, 0.38); ctx.beginPath();
  for (let y = ROOF, k = 0; y > top + 0.3; y -= 0.6, k++) { const y2 = Math.max(top, y - 0.6), s = k % 2 ? 1 : -1; ctx.moveTo((MX - s * half(y)) * G, y * G); ctx.lineTo((MX + s * half(y2)) * G, y2 * G); }
  ctx.stroke();
  ctx.strokeStyle = hexA(C.ink, 0.8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(MX * G, top * G); ctx.lineTo(MX * G, (MTOP - 0.9) * G); ctx.stroke();
  if (tx > 0.01) { const p = P0(), g = ctx.createRadialGradient(p[0] * G, p[1] * G, 0, p[0] * G, p[1] * G, 0.9 * G); g.addColorStop(0, hexA(C.blue, 0.55 * tx)); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, 0.9 * G, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function baseSpeaker(ctx, t, a, faint, clear) {                                // what the base hears: broken coral hiss (faint) or calm blue arcs (clear)
  if (a <= 0.01) return; const sx = 4.05, sy = 18.9; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (sx - 0.22) * G, (sy - 0.2) * G, 0.3 * G, 0.4 * G, 4); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 2; ctx.stroke();
  if (faint > 0.01) { ctx.strokeStyle = C.coral; ctx.lineWidth = 2.4; const fr = Math.floor(t * 12);
    for (let i = 0; i < 4; i++) { const h = hash(fr * 5 + i * 3.1), x = sx + 0.2 + 0.35 * h, y = sy - 0.25 + 0.5 * hash(fr * 3 + i * 7.7); ctx.globalAlpha = a * faint * (0.3 + 0.4 * hash(fr + i));
      ctx.beginPath(); ctx.moveTo((x - 0.07) * G, y * G); ctx.lineTo(x * G, (y - 0.05) * G); ctx.lineTo((x + 0.07) * G, y * G); ctx.stroke(); } }
  if (clear > 0.01) { ctx.strokeStyle = C.blue; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) { const k = mod(t * 0.9 + i / 3, 1), r = 0.18 + 0.34 * k; ctx.globalAlpha = a * clear * (1 - k); ctx.beginPath(); ctx.arc((sx - 0.05) * G, sy * G, r * G, -0.7, 0.7); ctx.stroke(); } }
  ctx.restore();
}
function person(ctx, x, s, a, face, t, hiss, voice, by = GY) {                // a simple figure holding a handheld radio; its speaker shows hiss (coral) or a clear voice (blue)
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(x * G + 4, by * G + 2, 0.32 * s * G, 0.06 * s * G, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#121917'; ctx.strokeStyle = hexA(C.ink, 0.88); ctx.lineWidth = 3;
  roundRect(ctx, (x - 0.24 * s) * G, (by - 1.36 * s) * G, 0.48 * s * G, 0.86 * s * G, 0.18 * s * G); ctx.fill(); ctx.stroke();
  const st = Math.sin(t * 9) * 0.1 * s * (walking(t) ? 1 : 0);                  // a small stride while walking
  ctx.beginPath(); ctx.moveTo((x - 0.11 * s) * G, (by - 0.52 * s) * G); ctx.lineTo((x - 0.13 * s + st) * G, by * G); ctx.moveTo((x + 0.11 * s) * G, (by - 0.52 * s) * G); ctx.lineTo((x + 0.13 * s - st) * G, by * G); ctx.stroke();
  ctx.beginPath(); ctx.arc(x * G, (by - 1.63 * s) * G, 0.21 * s * G, 0, TAU); ctx.fill(); ctx.stroke();
  const rx = x + 0.36 * s * face, ry = by - 1.08 * s;                          // the radio, held up in front
  ctx.beginPath(); ctx.moveTo((x + 0.18 * s * face) * G, (by - 1.0 * s) * G); ctx.lineTo(rx * G, (ry + 0.12 * s) * G); ctx.stroke();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (rx - 0.11 * s) * G, (ry - 0.22 * s) * G, 0.22 * s * G, 0.42 * s * G, 0.05 * s * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.9); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo((rx + 0.05 * s) * G, (ry - 0.22 * s) * G); ctx.lineTo((rx + 0.05 * s) * G, (ry - 0.55 * s) * G); ctx.stroke();
  const sy = ry - 0.05 * s;
  if (hiss > 0.01) {
    ctx.strokeStyle = C.coral; ctx.lineWidth = 2.6; const fr = Math.floor(t * 14), sx = rx + 0.2 * s * face;
    for (let i = 0; i < 7; i++) { const h = hash(fr * 7 + i * 3.3 + x), an = (-0.95 + 1.9 * hash(fr * 3 + i * 5.1 + x)), d0 = (0.14 + 0.32 * h) * s, L = 0.16 * s;
      const cx = sx + face * Math.cos(an) * d0, cy = sy + Math.sin(an) * d0; ctx.globalAlpha = a * hiss * (0.45 + 0.55 * hash(fr + i * 9.7));
      ctx.beginPath(); ctx.moveTo((cx - L / 2) * G, cy * G); ctx.lineTo((cx - L / 6) * G, (cy - 0.07 * s) * G); ctx.lineTo((cx + L / 6) * G, (cy + 0.07 * s) * G); ctx.lineTo((cx + L / 2) * G, cy * G); ctx.stroke(); }
  }
  if (voice > 0.01) {                                                          // a loud, clear voice: calm blue arcs
    ctx.strokeStyle = C.blue; ctx.lineWidth = 3.2;
    for (let i = 0; i < 3; i++) { const k = mod(t * 0.9 + i / 3, 1), r = (0.14 + 0.36 * k) * s; ctx.globalAlpha = a * voice * (1 - k);
      ctx.beginPath(); face > 0 ? ctx.arc(rx * G, sy * G, (r + 0.1 * s) * G, -0.7, 0.7) : ctx.arc(rx * G, sy * G, (r + 0.1 * s) * G, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); }
  }
  ctx.restore();
}
const walking = t => t > 21.95 && t < 23.6;
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (colours stay under the edge-scan threshold)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function earth(ctx, a) {                                                       // ground line + faint map lines beneath
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(6,9,8,0.55)'; ctx.fillRect(-2 * G, GY * G, 22 * G, (40 - GY + 2) * G);
  ctx.lineCap = 'round'; ctx.strokeStyle = hexA(C.ink, 0.06); ctx.lineWidth = 0.16 * G;
  for (const L of [[[-1, 31.6], [5.4, 31.6], [7.0, 33.2], [19, 33.2]], [[16.4, 20], [16.4, 36]], [[-1, 35.4], [8.2, 35.4], [9.8, 37], [19, 37]]]) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.stroke(); }
  ctx.strokeStyle = hexA(C.ink, 0.4); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-2 * G, GY * G); ctx.lineTo(20 * G, GY * G); ctx.stroke();
  ctx.restore();
}
// ------------------------------------------------------------------ the radio path: two lanes (base → you above, you → base below), pulses sized by signal level
function laneGeom(t) {
  const p0 = P0(), p1 = P1(t), dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], n = [-u[1], u[0]];
  return { p0, p1, n };
}
const pR = lv => 0.06 + 0.011 * lv;                                            // pulse radius from level (same mapping both ways)
function lanes(ctx, t, a, hi) {
  if (a <= 0.01) return; const { p0, p1, n } = laneGeom(t); ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (const s of [-1, 1]) { const o = 0.2 * s; ctx.setLineDash([0.16 * G, 0.16 * G]); ctx.strokeStyle = hexA(GREY, 0.28); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo((p0[0] + n[0] * o) * G, (p0[1] + n[1] * o) * G); ctx.lineTo((p1[0] + n[0] * o) * G, (p1[1] + n[1] * o) * G); ctx.stroke(); }
  ctx.setLineDash([]);
  if (hi > 0.01) {                                                             // "the same path both ways": one highlighted path with arrowheads at both ends
    ctx.globalAlpha = a * hi; ctx.strokeStyle = hexA(C.blueSoft, 0.75); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(p0[0] * G, p0[1] * G); ctx.lineTo(p1[0] * G, p1[1] * G); ctx.stroke();
    const d = [p1[0] - p0[0], p1[1] - p0[1]], L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L];
    for (const [p, s] of [[p0, 1], [p1, -1]]) { const b = [p[0] + u[0] * 0.45 * s, p[1] + u[1] * 0.45 * s]; ctx.fillStyle = hexA(C.blueSoft, 0.9); ctx.beginPath(); ctx.moveTo((p[0] + u[0] * 0.1 * s) * G, (p[1] + u[1] * 0.1 * s) * G);
      ctx.lineTo((b[0] + n[0] * 0.22) * G, (b[1] + n[1] * 0.22) * G); ctx.lineTo((b[0] - n[0] * 0.22) * G, (b[1] - n[1] * 0.22) * G); ctx.closePath(); ctx.fill(); }
  }
  ctx.restore();
}
function pulses(ctx, t, a, dir) {                                              // dir +1: base → you (blue), -1: you → base (coral)
  if (a <= 0.01) return; const { p0, p1, n } = laneGeom(t), d = dist(t), P = dir > 0 ? PB : PY, W = dir > 0 ? OUTW : RETW, o = -0.2 * dir, col = dir > 0 ? C.blue : C.coral;
  ctx.save();
  for (const [w0, w1] of W) for (let te = w0; te <= w1 + 1e-6; te += GAP) {
    const u = (t - te) / TR; if (u < 0 || u > 1.45) continue;
    const end = P - Lf(d);
    if (u > 1) {                                                               // arrival ring (blue when it is loud enough to hear)
      const k = (u - 1) / 0.45; ctx.globalAlpha = a * (1 - k) * (end >= TH ? 0.9 : 0.3); ctx.strokeStyle = end >= TH ? C.blueSoft : C.coral; ctx.lineWidth = 3;
      const q = dir > 0 ? p1 : p0; ctx.beginPath(); ctx.arc(q[0] * G, q[1] * G, (0.2 + 0.5 * k) * G, 0, TAU); ctx.stroke(); continue;
    }
    const s = dir > 0 ? u : 1 - u, x = lerp(p0[0], p1[0], s) + n[0] * o, y = lerp(p0[1], p1[1], s) + n[1] * o, lv = P - Lf(u * d), r = pR(lv), al = clamp((lv - 2) / 12, 0.25, 1);
    const g = ctx.createRadialGradient(x * G, y * G, 0, x * G, y * G, r * 2.0 * G); g.addColorStop(0, hexA(col, 0.4 * al)); g.addColorStop(1, hexA(col, 0));
    ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * G, y * G, r * 2.0 * G, 0, TAU); ctx.fill();
    ctx.globalAlpha = a * al; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x * G, y * G, r * G, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
const talking = (t, W) => W.some(([a, b]) => t >= a - 0.05 && t <= b + 0.15);
const arriving = (t, W) => W.some(([a, b]) => t >= a + TR && t <= b + TR + 0.3);

// ------------------------------------------------------------------ panel: signal level along the same path, each way, on one dB scale (illustrative)
function bracket(ctx, x, y0, y1, col, a, dir = -1) {                           // vertical dimension bracket, ticks pointing to dir
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo((x + 0.16 * dir) * G, y0 * G); ctx.lineTo(x * G, y0 * G); ctx.lineTo(x * G, y1 * G); ctx.lineTo((x + 0.16 * dir) * G, y1 * G); ctx.stroke(); ctx.restore();
}
function guide(ctx, x0, x1, y, col, a) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([6, 8]); ctx.strokeStyle = hexA(col, 0.6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 * G, y * G); ctx.lineTo(x1 * G, y * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
function curve(ctx, t, a, dir, rv, glow) {                                     // dir +1: from the base (MX) toward you; -1: from you toward the base
  if (a <= 0.01 || rv <= 0.002) return; const xs = dir > 0 ? MX : Xy(t), xe = dir > 0 ? Xy(t) : MX, P = dir > 0 ? PB : PY, col = dir > 0 ? C.blue : C.coral;
  const pts = []; for (let k = 0; k <= 90; k++) { const f = k / 90 * rv, x = lerp(xs, xe, f); pts.push([x, yL(P - Lf(Math.abs(x - xs)))]); }
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], k) => k ? ctx.lineTo(x * G, y * G) : ctx.moveTo(x * G, y * G)); };
  if (glow > 0.01) { path(); ctx.strokeStyle = hexA(col, 0.35 * glow); ctx.lineWidth = 18; ctx.stroke(); }
  path(); ctx.save(); ctx.translate(3, 5); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  path(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
  const s = pts[0], e = pts[pts.length - 1];
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(s[0] * G, s[1] * G, 0.17 * G, 0, TAU); ctx.fill();
  if (rv > 0.98) { ctx.fillStyle = '#0A0F0E'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(e[0] * G, e[1] * G, 0.15 * G, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function lab(ctx, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, LP.x0 * G + 5, LP.y0 * G + 8, (LP.x1 - LP.x0) * G, (LP.y1 - LP.y0) * G, 0.3 * G); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
  roundRect(ctx, LP.x0 * G, LP.y0 * G, (LP.x1 - LP.x0) * G, (LP.y1 - LP.y0) * G, 0.3 * G); ctx.fillStyle = 'rgba(10,15,14,0.94)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.4); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
  label(ctx, 'signal level along the path', LP.x0 + 0.45, LP.y0 + 0.5, 0.38, GREY, 'left', 'EBold', a);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.blue; ctx.fillRect(8.15 * G, (LP.y0 + 0.36) * G, 0.28 * G, 0.28 * G); ctx.fillStyle = C.coral; ctx.fillRect(10.95 * G, (LP.y0 + 0.36) * G, 0.28 * G, 0.28 * G); ctx.restore();
  label(ctx, 'base → you', 8.55, LP.y0 + 0.5, 0.36, C.blueSoft, 'left', 'EBold', a); label(ctx, 'you → base', 11.35, LP.y0 + 0.5, 0.36, C.coral, 'left', 'EBold', a);
  const x = Xy(t), oE = outEnd(t), rE = retEnd(t);
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = hexA(GREY, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1.6 * G, AX * G); ctx.lineTo(13.7 * G, AX * G); ctx.stroke();
  ctx.setLineDash([4, 7]); ctx.strokeStyle = hexA(GREY, 0.22); for (const px of [MX, x]) { ctx.beginPath(); ctx.moveTo(px * G, AX * G); ctx.lineTo(px * G, (yL(PB) - 0.1) * G); ctx.stroke(); } ctx.setLineDash([]); ctx.restore();
  label(ctx, 'base', MX, AX + 0.42, 0.36, GREY, 'center', 'EBold', a); label(ctx, 'you', x, AX + 0.42, 0.36, GREY, 'center', 'EBold', a);
  // "just audible": the level a receiver needs (illustrative)
  ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([12, 9]); ctx.strokeStyle = hexA(GREY, 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(1.6 * G, yL(TH) * G); ctx.lineTo(13.7 * G, yL(TH) * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  label(ctx, 'just audible', 13.7, yL(TH) + 0.38, 0.34, GREY, 'right', 'EBold', a);
  // the two directions: the same loss curve, different starting power
  const rvO = ease.inOut(inv(7.95, 8.55, t)), rvR = ease.inOut(inv(8.2, 8.8, t)), wk = env(t, T.quiet, T.quiet + 0.3) * (1 - env(t, T.isnt, T.isnt + 0.3));
  curve(ctx, t, a, 1, rvO, 0); curve(ctx, t, a, -1, rvR, wk);
  // same loss both ways
  const sl = env(t, T.loss, T.loss + 0.3) * (1 - env(t, 21.0, 21.3)), fl = 1 + 0.6 * env(t, T.isnt, T.isnt + 0.3) * (1 - env(t, 19.4, 19.7));
  guide(ctx, MX, 13.55, yL(PB), C.blueSoft, a * sl); guide(ctx, x, 13.55, yL(oE), C.blueSoft, a * sl); bracket(ctx, 13.55, yL(PB), yL(oE), C.blueSoft, a * sl * Math.min(1, fl), -1);
  guide(ctx, 2.3, x, yL(PY), C.coral, a * sl); guide(ctx, 2.3, MX, yL(rE), C.coral, a * sl); bracket(ctx, 2.3, yL(PY), yL(rE), C.coral, a * sl * Math.min(1, fl), 1);
  tag(ctx, 'same loss, both ways', 6.6, 26.4, 0.42, C.ink, a * sl);
  if (fl > 1.01) { ctx.save(); ctx.globalAlpha *= a * sl * (fl - 1) / 0.6; ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 2; roundRect(ctx, 3.9 * G, 25.95 * G, 5.4 * G, 0.9 * G, 0.4 * G); ctx.stroke(); ctx.restore(); }
  // power sent at each start
  ring(ctx, [MX, yL(PB)], t - T.power, C.blueSoft, 0.5); ring(ctx, [x, yL(PY)], t - T.sent, C.coral, 0.5);
  ring(ctx, [MX, yL(PB)], t - T.fifty, C.blueSoft, 0.6); ring(ctx, [x, yL(PY)], t - T.two, C.coral, 0.6); ring(ctx, [x, yL(PY)], t - T.weaker, C.coral, 0.8);
  tag(ctx, 'power sent', 5.0, yL(PB), 0.4, C.blueSoft, a * env(t, T.power, T.power + 0.25) * (1 - env(t, T.fifty - 0.25, T.fifty)));
  tag(ctx, 'up to 50 W', 5.0, yL(PB), 0.42, C.blueSoft, a * env(t, T.fifty, T.fifty + 0.25));
  tag(ctx, 'power sent', x + 1.05, yL(PY) + 0.75, 0.4, C.coral, a * env(t, T.sent, T.sent + 0.25) * (1 - env(t, T.two - 0.25, T.two)));
  tag(ctx, '2 W', x + 0.95, yL(PY), 0.42, C.coral, a * env(t, T.two, T.two + 0.25));
  tag(ctx, 'weaker sender', x - 0.35, yL(PY) - 0.85, 0.42, C.coral, a * env(t, T.weaker, T.weaker + 0.25) * (1 - env(t, 22.0, 22.3)));
  // what arrives at each end
  const res = a * env(t, 9.05, 9.35);
  tag(ctx, 'loud ✓', x + 0.95, yL(oE) + 0.62, 0.42, C.blueSoft, res);
  const hv = clamp((rE - TH + 0.4) / 0.8);
  tag(ctx, 'faint ✗', MX + 1.35, yL(rE), 0.42, C.coral, res * (1 - hv));
  tag(ctx, 'heard ✓', MX + 1.35, yL(rE) - 0.2, 0.42, C.blueSoft, res * hv);
  ring(ctx, [MX, yL(rE)], t - T.cant, C.coral, 0.6);
  // the weaker radio sets the two-way range
  const rg = a * env(t, T.sets, T.sets + 0.3);
  if (rg > 0.01) { ctx.save(); ctx.globalAlpha = rg; ctx.strokeStyle = hexA(C.blueSoft, 0.85); ctx.lineWidth = 3; ctx.lineCap = 'round'; const y = 29.85;
    ctx.beginPath(); ctx.moveTo(MX * G, (y - 0.16) * G); ctx.lineTo(MX * G, (y + 0.16) * G); ctx.moveTo(MX * G, y * G); ctx.lineTo(x * G, y * G); ctx.moveTo(x * G, (y - 0.16) * G); ctx.lineTo(x * G, (y + 0.16) * G); ctx.stroke(); ctx.restore();
    tag(ctx, 'two-way range', (MX + x) / 2, 29.85, 0.38, C.blueSoft, rg); }
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, pa = 1 - v, la = labOn(t);
  const sf = 1 - 0.72 * la * (1 - env(t, 21.2, 21.6)), lb = env(t, 1.0, 1.35) * (1 - env(t, 7.2, 7.4));
  sky(ctx, fa);
  building(ctx, 12.6, 13.8, 15.6, fa * sf * 0.8, 0.3, 4); building(ctx, 14.2, 15.8, 14.6, fa * sf * 0.7, 0.25, 5);
  building(ctx, 4.8, 6.2, 16.0, fa * sf, 0.35, 1); building(ctx, 6.6, 7.8, 17.2, fa * sf, 0.4, 2); building(ctx, 8.2, 9.3, 18.2, fa * sf, 0.3, 3);
  for (const [x, s] of [[0.7, 0.85], [16.6, 0.9]]) tree(ctx, x, s, fa * sf);
  const txB = talking(t, OUTW) ? 1 : 0;
  baseStation(ctx, t, fa * sf, txB * (0.6 + 0.4 * Math.sin(t * 6) ** 2));
  earth(ctx, fa);
  const hi = env(t, T.path2, T.path2 + 0.35) * (1 - env(t, 7.3, 7.6));
  lanes(ctx, t, fa * sf * (1 - 0.6 * la * (1 - env(t, 21.2, 21.6))), hi);
  pulses(ctx, t, fa * sf, 1); pulses(ctx, t, fa * sf, -1);
  const rE = retEnd(t), heardB = clamp((rE - TH + 0.4) / 0.8), arrR = arriving(t, RETW) ? 1 : 0;
  baseSpeaker(ctx, t, fa * sf, arrR * (1 - heardB), arrR * heardB);
  const x = Xy(t), voiceY = arriving(t, OUTW) ? 1 : 0;
  person(ctx, x, 1.0, fa * sf, -1, t, 0, voiceY);
  label(ctx, 'base station', MX, GY + 0.62, 0.4, GREY, 'center', 'EBold', fa * pa * (1 - la) * lb);
  label(ctx, 'you', x, GY + 0.62, 0.4, GREY, 'center', 'EBold', fa * pa * (1 - la) * lb);
  // hook tags + the same path (coral / blue only: under the scan threshold)
  const hk = 1 - env(t, 4.45, 4.75);
  tag(ctx, 'loud ✓', 10.25, 19.45, 0.44, C.blueSoft, pa * env(t, T.loud, T.loud + 0.25) * hk);
  tag(ctx, 'barely ✗', 4.85, 10.9, 0.44, C.coral, pa * env(t, T.barely, T.barely + 0.25) * hk);
  tag(ctx, 'same path, both ways', 8.35, 14.35, 0.42, C.blueSoft, pa * env(t, T.same2, T.same2 + 0.3) * (1 - env(t, 7.3, 7.6)));
  lab(ctx, t, la * fa);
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
// mode 1 (hook to l3): who hears whom; mode 2 (from l4): power sent under US limits; mode 3 (from l6): the two-way link as you move closer
const fOf = lv => clamp((lv - 4) / 24);                                       // arriving level -> bar fill (same mapping as the panel)
function drawInstrument(ctx, t) {
  const A = env(t, 1.3, 1.65) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  const m2 = env(t, 11.75, 12.05) * (1 - env(t, 21.3, 21.6)), m3 = env(t, 21.3, 21.6), m1 = 1 - env(t, 11.75, 12.05);
  const head = (txt, src, a) => { if (a <= 0.01) return; ctx.globalAlpha = A * a; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText(txt, 132, 1450); ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450); };
  const bar = (y, f, col) => { roundRect(ctx, X0, y - 9, XW, 18, 9); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill(); if (f > 0) { roundRect(ctx, X0, y - 9, Math.max(8, XW * f), 18, 9); ctx.fillStyle = col; ctx.fill(); } };
  const row = (y, name, ncol, f, bcol, val, vcol) => { ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = ncol; ctx.fillText(name, 132, y); bar(y, f, bcol); ctx.textAlign = 'right'; ctx.font = '25px EBold'; ctx.fillStyle = vcol; ctx.fillText(val, 830, y); };
  const X0 = 345, XW = 250;
  if (m1 > 0.01) {
    head('who hears whom', t < 4.9 ? 'same two radios' : t < 7.7 ? 'path: same both ways · ITU-R P.1812-8' : 'loss = sent ÷ arriving · ITU-R P.341-7', m1);
    ctx.globalAlpha = A * m1; row(1494, 'base → you', GREY, fOf(outEnd(t)), C.blue, 'loud ✓', C.blueSoft);
    const r = env(t, 2.95, 3.3); ctx.globalAlpha = A * m1 * (0.35 + 0.65 * r);
    row(1546, 'you → base', GREY, r * fOf(retEnd(t)), C.coral, r > 0.5 ? 'faint ✗' : '', C.coral);
  }
  if (m2 > 0.01) {
    head('power sent · US limits', t < 15.9 ? 'base: 47 CFR 95.1767' : 'walkie-talkie: 47 CFR 95.567', m2);
    const g1 = env(t, T.fifty, T.fifty + 0.5), g2 = env(t, T.two, T.two + 0.4);
    ctx.globalAlpha = A * m2; row(1494, 'base station', GREY, g1, C.blue, g1 > 0.5 ? 'up to 50 W' : '', C.blueSoft);
    ctx.globalAlpha = A * m2 * (0.35 + 0.65 * g2); row(1546, 'walkie-talkie', GREY, g2 * 0.04, C.coral, g2 > 0.5 ? '2 W' : '', C.coral);
  }
  if (m3 > 0.01) {
    head('two-way link', t < 23.2 ? 'move closer: less loss' : 'the weaker radio sets the range', m3);
    const rE = retEnd(t), hv = clamp((rE - TH + 0.4) / 0.8);
    ctx.globalAlpha = A * m3; row(1494, 'base → you', GREY, fOf(outEnd(t)), C.blue, 'loud ✓', C.blueSoft);
    row(1546, 'you → base', GREY, fOf(rE), hv > 0.5 ? C.blue : C.coral, hv > 0.5 ? 'heard ✓' : 'faint ✗', hv > 0.5 ? C.blueSoft : C.coral);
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
// candidate A "LOUD IN, / FAINT OUT" (close on the walkie-talkie user: a big blue pulse arrives, a small coral one leaves)
// vs B "CAN YOU / HEAR ME?" (close on the base mast: a big blue pulse leaves, a small faint coral one arrives)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['LOUD IN,', 'FAINT OUT'] : ['CAN YOU', 'HEAR ME?'];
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
  add(0.02, 'chime', 0.1); add(0.08, 'ptt', 0.07); add(T.loud, 'relay', 0.09);
  add(T.you, 'ptt', 0.08); add(T.barely, 'hiss', 0.03, { dur: 1.0 }); add(T.hears, 'fizz', 0.05);
  add(4.75, 'sweep', 0.05, { dur: 0.6 }); add(T.same2, 'click', 0.07); add(T.both, 'click', 0.06);
  add(7.45, 'sweep', 0.05, { dur: 0.6 }); add(T.same3b, 'click', 0.07); add(T.loss, 'stop', 0.06);
  add(T.power, 'click', 0.07); add(T.sent, 'click', 0.06);
  add(T.fifty, 'thunk', 0.08); add(T.two, 'slot', 0.07);
  add(T.isnt, 'stop', 0.06); add(T.weaker, 'thunk', 0.07);
  add(T.cant, 'fizz', 0.05); add(T.move, 'ptt', 0.07); add(22.95, 'relay', 0.1); add(T.sets, 'land', 0.07);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
