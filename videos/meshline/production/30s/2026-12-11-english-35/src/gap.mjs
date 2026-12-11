// Meshline production 30s, batch 2026-12-11-english-35: "How a gap between hills brings a radio call back".
// Same Transit-Map world as english-06..34 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: no episode explained terrain shielding; hills
// appeared only as a setting (batch 02 "hills can weaken the signal", english-32's ridge for a repeater) and english-28 raised
// an antenna over an edge (Fresnel zone). New angle: a hill's radio shadow, and how a gap between hills lets a strip of
// direct signal through, so moving sideways (not up) changes reception. Garmin Rino 120 manual (FRS limitations): UHF FRS is
// "line of sight", signals "radiate in a straight line from the transmitting antenna"; "If there is an obstruction between
// the transmitting FRS radio and the receiving FRS radio, the signal will not be received." NTIA Report 86-200 (Dougherty &
// Dutton, 1986): "terrain can shield a system's terminal", by "the diffraction losses caused by the intervening terrain";
// it "can often be achieved by site selection and the positioning of the terminal's antenna". ATIS Telecom Glossary, shadow
// loss: "The attenuation caused to a radio signal by obstructions in the propagation path." Map, hills and distances are
// illustrative. No claim that Meshline uses any radio band or range.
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
// ------------------------------------------------------------------ map: your friend beyond two hills; a gap between them
const F = [8.6, 10.5], KF = 1.0, O = [F[0] + 0.23 * KF, F[1] - 1.95 * KF];   // friend's radio (bottom centre) and its antenna tip = ray origin
function blob(cx, cy, rx, ry, s) {                                             // organic massif outline (closed polygon; i/160 of a turn, canvas y down)
  const pts = [];
  for (let i = 0; i < 160; i++) { const p = i / 160 * TAU, w = 0.06 * Math.sin(3 * p + s) + 0.035 * Math.sin(5 * p + 2 * s); pts.push([cx + rx * (1 + w) * Math.cos(p), cy + ry * (1 + w) * Math.sin(p)]); }
  return pts;
}
const HL = blob(3.2, 16.0, 5.0, 2.35, 0.7), HR = blob(15.2, 15.9, 4.6, 2.45, 2.1);
const PEAK = [[2.9, 15.9], [14.0, 15.9]];
const ang = p => Math.atan2(p[0] - O[0], p[1] - O[1]);                         // 0 = straight down the sheet, + = toward the right
function tangent(Hh, side) { let b = 0; for (let i = 1; i < Hh.length; i++) if (side > 0 ? ang(Hh[i]) > ang(Hh[b]) : ang(Hh[i]) < ang(Hh[b])) b = i; return b; }
const iTL = tangent(HL, +1), iTR = tangent(HR, -1), TL = HL[iTL], TR = HR[iTR];  // the gap's two edges as seen from the friend
const FAR = 33;
const rayAt = (P, y) => [O[0] + (P[0] - O[0]) * (y - O[1]) / (P[1] - O[1]), y];
function segX(a, b, c, d) { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0]; if (Math.abs(den) < 1e-12) return null;
  const u = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, v = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den; return (u >= 0 && u <= 1 && v >= 0 && v <= 1) ? u : null; }
function firstHit(a, b) { let best = null; for (const Hh of [HL, HR]) for (let i = 0; i < Hh.length; i++) { const u = segX(a, b, Hh[i], Hh[(i + 1) % Hh.length]); if (u !== null && (best === null || u < best)) best = u; } return best; }
function shadowPoly(Hh, iT, side) {                                            // the hill plus everything behind it as seen from the friend (straight lines)
  const pts = [Hh[iT], rayAt(Hh[iT], FAR)], N = Hh.length;
  pts.push(side < 0 ? [-3, FAR] : [21, FAR], side < 0 ? [-3, Hh[0][1]] : [21, Hh[0][1]]);
  let iE = 0; for (let i = 1; i < N; i++) if (side < 0 ? Hh[i][0] < Hh[iE][0] : Hh[i][0] > Hh[iE][0]) iE = i;
  let i = iE; for (let n = 0; n <= N; n++) { pts.push(Hh[i]); if (i === iT) break; i = side < 0 ? (i + 1) % N : (i - 1 + N) % N; }   // over the friend-facing side
  return pts;
}
const SHL = shadowPoly(HL, iTL, -1), SHR = shadowPoly(HR, iTR, +1);
const FAN = [TL, rayAt(TL, FAR), rayAt(TR, FAR), TR];
const poly = (ctx, P) => { ctx.moveTo(P[0][0] * G, P[0][1] * G); for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0] * G, P[i][1] * G); ctx.closePath(); };

const KY = 1.3, YY = 22.6;                                                     // your radio scale and row
const Y0 = [4.8, YY], Y1 = [9.9, YY], Y2 = [13.4, YY], Y3 = [10.5, YY];         // behind the left hill / in the strip / behind the right hill / lined up again
const tipOf = P => [P[0] + 0.23 * KY, P[1] - 1.95 * KY];
const clearAt = P => firstHit(O, tipOf(P)) === null;
for (const [n, P, want] of [['Y0', Y0, false], ['Y1', Y1, true], ['Y2', Y2, false], ['Y3', Y3, true]]) if (clearAt(P) !== want) console.warn('geometry check failed for', n);
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], quiet: 1.97, step: 3.19, friend: 4.15,
  signal: 5.73, straight: 6.71, hill: 8.07, shadow: 8.87,
  shielding: 10.33, blocks: 11.59, path: 12.41,
  gap: 13.78, strip: 15.48, through: 16.2,
  inside: 17.32, hear: 18.22, out: 19.34, gone: 20.14,
  block: 21.75, move: 22.77, linesUp: 23.95, friend2: 24.43,
  cta: 25.61,
};
const MOVES = [[T.step, T.step + 0.85, Y0, Y1], [7.25, 8.05, Y1, Y0], [T.inside, T.inside + 0.75, Y0, Y1], [T.out, T.out + 0.6, Y1, Y2], [T.move, T.linesUp, Y2, Y3]];
function you(t) {
  let P = Y0;
  for (const [a, b, A, B] of MOVES) { if (t >= b) P = B; else if (t > a) { const k = ease.inOut(inv(a, b, t)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k)]; } }
  return P;
}
const moving = t => MOVES.some(([a, b]) => t > a && t < b);
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);
const mod = (a, n) => ((a % n) + n) % n;
const talk = t => 1 - env(t, 25.2, 25.6);                                       // the friend keeps talking until the CTA

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 7.4, y: 18.6, z: 1.25 } : { x: 8.4, y: 19.6, z: 1.5 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 9, y: 17.2, z: 1.0 }], [5.2, { x: 9, y: 17.3, z: 1.02 }],      // hook: quiet behind the hill, back in line with the gap
    [5.7, { x: 9, y: 17.2, z: 1.0 }], [9.4, { x: 9, y: 17.3, z: 1.02 }],                           // straight lines, a hill casts a shadow
    [10.2, { x: 7.4, y: 18.4, z: 1.22 }], [13.2, { x: 7.5, y: 18.5, z: 1.25 }],                     // terrain shielding: the direct path hits the hill
    [14.0, { x: 9.1, y: 17.3, z: 1.06 }], [16.8, { x: 9.1, y: 17.35, z: 1.08 }],                     // the gap lets a strip through
    [17.5, { x: 9.1, y: 17.3, z: 1.03 }], [20.9, { x: 9.1, y: 17.4, z: 1.05 }],                     // inside the strip / step out
    [21.8, { x: 9.3, y: 17.3, z: 1.06 }], [25.2, { x: 9.3, y: 17.35, z: 1.08 }],                     // line the gap up with your friend
    [26.2, { x: 9, y: 17.6, z: 1.0 }], [30, { x: 9, y: 17.7, z: 1.03 }],                            // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function streets(ctx, a) {                                                     // faint transit lines (map texture)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lines = [[[-1, 6.6], [6.2, 6.6], [8.6, 9.0], [19, 9.0]], [[1.4, 5], [1.4, 11.6], [-1, 13]], [[19, 20.2], [16.4, 20.2], [15.4, 21.2], [15.4, 30]], [[-1, 25.4], [6.4, 25.4], [8.0, 27.0], [19, 27.0]]];
  for (const L of lines) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.strokeStyle = hexA(C.ink, 0.07); ctx.lineWidth = 0.16 * G; ctx.stroke(); }
  for (let i = 0; i < 26; i++) { const x = 0.6 + hash(i * 2.9) * 16.8, y = 4 + hash(i * 4.7) * 26, w = 0.5 + hash(i * 6.1) * 0.9; if (y > 13 && y < 19) continue; ctx.fillStyle = hexA(C.ink, 0.035); roundRect(ctx, x * G, y * G, w * G, w * 0.7 * G, 4); ctx.fill(); }
  ctx.restore();
}
function radioK(ctx, base, k, a, talking = 0, t = 0) {                         // a generic hand-held radio (no brand), scaled
  if (a <= 0.01) return; const [x, y] = base, w = 0.75 * k, h = 1.25 * k;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (x - w / 2) * G + 4, (y - h) * G + 6, w * G, h * G, 0.1 * k * G); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.07 * k * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo((x + 0.23 * k) * G, (y - h) * G); ctx.lineTo((x + 0.23 * k) * G, (y - h - 0.7 * k) * G); ctx.stroke();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (x - w / 2) * G, (y - h) * G, w * G, h * G, 0.1 * k * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.75); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = hexA(C.blueSoft, 0.3 + 0.5 * talking); roundRect(ctx, (x - 0.24 * k) * G, (y - h + 0.18 * k) * G, 0.48 * k * G, 0.3 * k * G, 0.05 * k * G); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; for (let j = 0; j < 3; j++) { const yy = y - h + (0.68 + j * 0.15) * k; ctx.beginPath(); ctx.moveTo((x - 0.22 * k) * G, yy * G); ctx.lineTo((x + 0.22 * k) * G, yy * G); ctx.stroke(); }
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function speaker(ctx, S, st, t, a) {                                           // speaker glyph + what comes out of it ('voice' | 'muted')
  if (a <= 0.01) return; const [x, y] = S;
  ctx.save(); ctx.globalAlpha *= a;
  const shape = (dx, dy) => { ctx.beginPath(); ctx.moveTo((x + 0.42) * G + dx, (y - 0.5) * G + dy); ctx.lineTo((x + 0.42) * G + dx, (y + 0.5) * G + dy); ctx.lineTo((x + 0.12) * G + dx, (y + 0.24) * G + dy); ctx.lineTo((x - 0.12) * G + dx, (y + 0.24) * G + dy); ctx.lineTo((x - 0.12) * G + dx, (y - 0.24) * G + dy); ctx.lineTo((x + 0.12) * G + dx, (y - 0.24) * G + dy); ctx.closePath(); };
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; shape(3, 5); ctx.fill(); ctx.fillStyle = C.ink; shape(0, 0); ctx.fill();
  ctx.lineCap = 'round';
  if (st === 'voice') for (let i = 0; i < 3; i++) { const ph = mod(t * 1.8 + i / 3, 1); ctx.strokeStyle = hexA(C.blue, 1 - ph); ctx.lineWidth = 0.11 * G; ctx.beginPath(); ctx.arc((x - 0.2) * G, y * G, (0.35 + 0.9 * ph) * G, 0.72 * Math.PI, 1.28 * Math.PI); ctx.stroke(); }
  ctx.restore();
  if (st === 'muted') cross(ctx, [x - 0.75, y], 0.3, a);
}
function hills(ctx, t, a) {                                                    // two massifs with contour rings, a peak mark each
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const hot = [Math.max(env(t, T.blocks - 0.1, T.blocks + 0.2) * (1 - env(t, 13.4, 13.8)), FZ === 'A' ? fz(t) : 0), env(t, T.gone - 0.1, T.gone + 0.2) * (1 - env(t, 21.4, 21.8))];
  [HL, HR].forEach((Hh, j) => {
    const pk = PEAK[j];
    ctx.save(); ctx.translate(5, 8); ctx.beginPath(); poly(ctx, Hh); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill(); ctx.restore();
    ctx.beginPath(); poly(ctx, Hh); ctx.fillStyle = '#18201C'; ctx.fill();
    for (let k = 0; k < 4; k++) {                                              // contour rings shrinking toward the peak
      const s = 1 - k * 0.22, P = Hh.map(p => [pk[0] + (p[0] - pk[0]) * s, pk[1] + (p[1] - pk[1]) * s]);
      ctx.beginPath(); poly(ctx, P); if (k) { ctx.fillStyle = hexA(C.ink, 0.025); ctx.fill(); }
      ctx.strokeStyle = hexA(hot[j] > 0.01 && k === 0 ? C.coral : C.ink, k === 0 ? 0.35 + 0.5 * hot[j] : 0.16); ctx.lineWidth = k === 0 ? 3 + 2 * hot[j] : 2; ctx.stroke();
    }
    ctx.fillStyle = hexA(C.ink, 0.55); ctx.beginPath(); ctx.moveTo(pk[0] * G, (pk[1] - 0.22) * G); ctx.lineTo((pk[0] + 0.2) * G, (pk[1] + 0.13) * G); ctx.lineTo((pk[0] - 0.2) * G, (pk[1] + 0.13) * G); ctx.closePath(); ctx.fill();
  });
  ctx.restore();
  label(ctx, 'hill', PEAK[0][0], PEAK[0][1] + 0.6, 0.42, GREY, 'center', 'EBold', a);
  label(ctx, 'hill', PEAK[1][0] - 0.2, PEAK[1][1] + 0.6, 0.42, GREY, 'center', 'EBold', a * (1 - fz(t)) * (1 - env(t, 9.9, 10.2) * (1 - env(t, 13.4, 13.7))));   // cut by the frame edge in both covers and the l3 close-up
}
function rings(ctx, t, a) {                                                    // the friend's signal spreading out, only where there is a straight path
  if (a <= 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.rect(-3 * G, -3 * G, 24 * G, 46 * G); poly(ctx, SHL); poly(ctx, SHR); ctx.clip('evenodd');
  const per = 0.75, v = 6.2, RMAX = 32;
  for (let n = 0; n < 40; n++) { const t0 = Math.floor(t / per) * per - n * per, r = (t - t0) * v + 0.4; if (r > RMAX) break; if (t0 < -RMAX / v) break;
    const al = a * Math.pow(1 - r / RMAX, 1.2) * 0.7; if (al < 0.01) continue;
    ctx.strokeStyle = hexA(C.blueSoft, al); ctx.lineWidth = 0.08 * G; ctx.beginPath(); ctx.arc(O[0] * G, O[1] * G, r * G, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
function shadows(ctx, a) {                                                     // hatched radio shadow behind each hill
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); poly(ctx, SHL); poly(ctx, SHR); ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fill();
  ctx.clip(); ctx.strokeStyle = hexA(C.ink, 0.07); ctx.lineWidth = 2;
  for (let k = -40; k < 60; k++) { ctx.beginPath(); ctx.moveTo(k * 0.55 * G, 0); ctx.lineTo((k * 0.55 + 20) * G, 20 * G); ctx.moveTo(k * 0.55 * G, 20 * G); ctx.lineTo((k * 0.55 + 20) * G, 40 * G); ctx.stroke(); }
  ctx.restore();
}
function fan(ctx, t, a, reveal) {                                              // the strip of direct signal through the gap (soft edges)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  const yr = lerp(Math.min(TL[1], TR[1]), FAR, reveal);
  ctx.beginPath(); ctx.rect(-3 * G, 0, 24 * G, yr * G); ctx.clip();
  const g = ctx.createLinearGradient(0, TL[1] * G, 0, 27 * G); g.addColorStop(0, hexA(C.blue, 0.34)); g.addColorStop(1, hexA(C.blue, 0.1));
  ctx.beginPath(); poly(ctx, FAN); ctx.fillStyle = g; ctx.fill();
  for (const [P, w, al] of [[TL, 0.5, 0.12], [TL, 0.25, 0.2], [TR, 0.5, 0.12], [TR, 0.25, 0.2]]) { ctx.strokeStyle = hexA(C.blueSoft, al); ctx.lineWidth = w * G; ctx.beginPath(); ctx.moveTo(P[0] * G, P[1] * G); const q = rayAt(P, FAR); ctx.lineTo(q[0] * G, q[1] * G); ctx.stroke(); }
  ctx.setLineDash([14, 10]); ctx.strokeStyle = hexA(C.blueSoft, 0.8); ctx.lineWidth = 3;
  for (const P of [TL, TR]) { ctx.beginPath(); ctx.moveTo(P[0] * G, P[1] * G); const q = rayAt(P, FAR); ctx.lineTo(q[0] * G, q[1] * G); ctx.stroke(); }
  ctx.setLineDash([]); ctx.restore();
}
const RAYS = (() => { const aL = ang(TL), aR = ang(TR), out = []; for (let k = 0; k < 11; k++) out.push(-0.85 + k * 0.17); out.push(aL + (aR - aL) * 0.3, aL + (aR - aL) * 0.7); return out.sort((p, q) => p - q); })();
function rays(ctx, t, a) {                                                     // l2: straight lines from the friend's antenna; most stop at a hill
  if (a <= 0.01) return; const g = env(t, T.signal, T.straight + 0.2);
  RAYS.forEach((th, i) => {
    const dir = [Math.sin(th), Math.cos(th)], end = [O[0] + dir[0] * 40, O[1] + dir[1] * 40], u = firstHit(O, end), Lh = u === null ? (FAR - O[1]) / dir[1] : 40 * u;
    const Ld = Lh * ease.out(clamp(g * 1.15 - i * 0.012)); if (Ld <= 0.05) return;
    const through = u === null;
    ctx.save(); ctx.globalAlpha *= a * (through ? 0.95 : 0.7);
    ctx.strokeStyle = through ? C.blueSoft : hexA(C.blueSoft, 0.75); ctx.lineWidth = (through ? 0.07 : 0.05) * G; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(O[0] * G, O[1] * G); ctx.lineTo((O[0] + dir[0] * Ld) * G, (O[1] + dir[1] * Ld) * G); ctx.stroke(); ctx.restore();
    if (!through && Ld >= Lh - 0.01) { const p = [O[0] + dir[0] * Lh, O[1] + dir[1] * Lh], k = env(t, T.hill - 0.15, T.hill + 0.15); ctx.save(); ctx.globalAlpha *= a * k; ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, 0.11 * G, 0, TAU); ctx.fill(); ctx.restore(); }
  });
}
function sightLine(ctx, P, a) {                                                // the direct path from the friend's antenna to yours
  if (a <= 0.01) return; const tip = tipOf(P), u = firstHit(O, tip);
  const hit = u === null ? tip : [lerp(O[0], tip[0], u), lerp(O[1], tip[1], u)];
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 0.12 * G; ctx.beginPath(); ctx.moveTo(O[0] * G + 3, O[1] * G + 5); ctx.lineTo(hit[0] * G + 3, hit[1] * G + 5); ctx.stroke();
  ctx.strokeStyle = C.blue; ctx.lineWidth = 0.12 * G; ctx.beginPath(); ctx.moveTo(O[0] * G, O[1] * G); ctx.lineTo(hit[0] * G, hit[1] * G); ctx.stroke();
  if (u !== null) { ctx.setLineDash([10, 12]); ctx.strokeStyle = hexA(C.coral, 0.55); ctx.lineWidth = 0.06 * G; ctx.beginPath(); ctx.moveTo(hit[0] * G, hit[1] * G); ctx.lineTo(tip[0] * G, tip[1] * G); ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
  if (u !== null) cross(ctx, hit, 0.26, a);
  return u === null ? null : hit;
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, F0 = fz(t), P = you(t), clr = clearAt(P), pa = 1 - v;
  streets(ctx, fa);
  shadows(ctx, fa * Math.max(FZ === 'B' ? F0 : 0, env(t, T.shadow - 0.1, T.shadow + 0.4)));
  fan(ctx, t, fa * Math.max(FZ === 'B' ? F0 : 0.35 * F0, env(t, T.strip - 0.2, T.strip + 0.3)), FZ === 'B' && F0 > 0.5 ? 1 : env(t, T.strip - 0.2, T.strip + 0.7));
  rings(ctx, t, fa * talk(t) * (0.5 + 0.5 * (1 - env(t, 5.4, 6.0)) + 0.4 * env(t, 17.0, 17.6)) * (1 - 0.6 * env(t, 10.0, 10.5) * (1 - env(t, 13.4, 13.9))));
  rays(ctx, t, fa * env(t, T.signal - 0.1, T.signal + 0.1) * (1 - 0.6 * env(t, 10.0, 10.5)) * (1 - env(t, 13.4, 14.0)));
  hills(ctx, t, fa);
  // gap bracket
  const gA = env(t, T.gap - 0.1, T.gap + 0.2) * (1 - env(t, T.cta - 0.4, T.cta)) * pa;
  if (gA > 0.01) { ctx.save(); ctx.globalAlpha *= gA; ctx.setLineDash([8, 8]); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(TL[0] * G, TL[1] * G); ctx.lineTo(TR[0] * G, TR[1] * G); ctx.stroke(); ctx.setLineDash([]);
    for (const Q of [TL, TR]) { ctx.fillStyle = C.blueSoft; ctx.beginPath(); ctx.arc(Q[0] * G, Q[1] * G, 0.1 * G, 0, TAU); ctx.fill(); } ctx.restore(); }
  // the friend
  const fra = 1 - F0;                                                         // frame zero leaves the friend (under the title) for the story
  radioK(ctx, F, KF, fa * fra, talk(t) * pa, t);
  label(ctx, 'friend', F[0] - 0.75, F[1] - 0.6, 0.42, GREY, 'right', 'EBold', fa * pa * fra);
  // direct path (sight line)
  const sA = Math.max(FZ === 'A' ? F0 : 0, env(t, T.blocks - 0.35, T.blocks) * (1 - env(t, 13.3, 13.7)), env(t, T.hear - 0.2, T.hear + 0.1) * (1 - env(t, 21.0, 21.4)), env(t, T.block - 0.3, T.block) * (1 - env(t, 25.1, 25.5))) * pa;
  const hit = sightLine(ctx, P, sA);
  // your walk trail
  for (const [a0, b0, A] of MOVES) { const k = env(t, a0, a0 + 0.1) * (1 - env(t, b0 + 0.5, b0 + 1.3)); if (k <= 0.01 || t < a0) continue;
    ctx.save(); ctx.globalAlpha *= k * 0.8 * pa; ctx.setLineDash([4, 12]); ctx.lineCap = 'round'; ctx.strokeStyle = GREY; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(A[0] * G, (A[1] + 0.22) * G); ctx.lineTo(P[0] * G, (P[1] + 0.22) * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
  radioK(ctx, P, KY, fa, clr ? 0.8 : 0, t);
  label(ctx, 'you', P[0], P[1] + 0.55, 0.44, GREY, 'center', 'EBold', fa * pa);
  const SP = [P[0] - 0.95, P[1] - 1.15];
  speaker(ctx, SP, !clr ? 'muted' : talk(t) > 0.5 ? 'voice' : 'idle', t, fa * (1 - 0.6 * v));   // idle once the friend stops (CTA)
  // tags
  const tx = SP[0] - 0.1, ty = SP[1] - 1.0;
  tag(ctx, 'quiet', tx, ty, 0.44, C.coral, env(t, T.quiet, T.quiet + 0.25) * (1 - env(t, T.step - 0.1, T.step + 0.15)) * pa);
  tag(ctx, 'friend ✓', tx + 0.2, ty, 0.44, C.blueSoft, env(t, T.friend, T.friend + 0.25) * (1 - env(t, 5.5, 5.8)) * pa);
  tag(ctx, 'radio shadow', 3.3, 19.4, 0.42, GREY, env(t, T.shadow, T.shadow + 0.3) * (1 - env(t, 17.0, 17.4)) * pa);
  const offR = 1 - env(t, 9.9, 10.2) * (1 - env(t, 13.4, 13.7));               // the l3 close-up crops the right side
  tag(ctx, 'shadow', 13.2, 19.4, 0.42, GREY, env(t, T.shadow + 0.1, T.shadow + 0.4) * (1 - env(t, 17.0, 17.4)) * offR * pa);
  tag(ctx, 'terrain shielding', 3.6, 17.45, 0.44, C.coral, env(t, T.shielding, T.shielding + 0.25) * (1 - env(t, 13.3, 13.6)) * pa);
  tag(ctx, 'direct path blocked', 6.0, 13.6, 0.4, C.coral, env(t, T.blocks, T.blocks + 0.25) * (1 - env(t, 13.3, 13.6)) * pa);
  tag(ctx, 'gap', (TL[0] + TR[0]) / 2, (TL[1] + TR[1]) / 2 - 0.62, 0.44, C.blueSoft, gA);
  tag(ctx, 'strip of signal', rayAt([(TL[0] + TR[0]) / 2, (TL[1] + TR[1]) / 2], 19.6)[0], 19.6, 0.42, C.blueSoft, env(t, T.strip + 0.1, T.strip + 0.4) * (1 - env(t, 17.1, 17.4)) * pa);
  tag(ctx, 'heard ✓', tx + 0.2, ty, 0.44, C.blueSoft, Math.max(env(t, T.hear, T.hear + 0.25) * (1 - env(t, T.out - 0.1, T.out + 0.1)), env(t, T.friend2, T.friend2 + 0.25) * (1 - env(t, T.cta - 0.3, T.cta))) * pa);
  tag(ctx, 'gone', tx, ty, 0.44, C.coral, env(t, T.gone, T.gone + 0.25) * (1 - env(t, 21.3, 21.6)) * pa);
  tag(ctx, 'blocked', hit ? hit[0] : 0, hit ? hit[1] - 0.6 : 0, 0.4, C.coral, (hit ? 1 : 0) * env(t, T.block, T.block + 0.25) * (1 - env(t, T.move + 0.2, T.move + 0.4)) * pa);
  tag(ctx, 'gap lined up ✓', Y3[0] + 2.1, Y3[1] - 1.6, 0.42, C.blueSoft, env(t, T.linesUp, T.linesUp + 0.25) * (1 - env(t, T.cta - 0.3, T.cta)) * pa);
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


// ------------------------------------------------------------------ screen-space instrument: where you are and whether the friend is heard (left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, 5.3, 5.65) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('your radio', 132, 1450);
  const src = t < 9.9 ? 'straight lines: Garmin FRS guide' : t < 13.6 ? 'terrain shielding: NTIA Report 86-200' : 'shadow loss = obstruction in the path: ATIS';
  ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450);
  const P = you(t), clr = clearAt(P), mv = moving(t);
  const [w1, c1] = mv ? ['moving sideways…', GREY] : clr ? ['in line with the gap', C.blue] : ['behind a hill', C.coral];
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('you are', 132, 1494);
  ctx.textAlign = 'right'; ctx.font = '26px EBold'; ctx.fillStyle = c1; ctx.fillText(w1, 830, 1494);
  const [w2, c2] = clr ? ['heard ✓ (direct path)', C.blue] : ['not heard: path blocked', C.coral];
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('friend', 132, 1542);
  ctx.textAlign = 'right'; ctx.font = '26px EBold'; ctx.fillStyle = c2; ctx.fillText(w2, 830, 1542);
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
// candidate A "BLOCKED BY / A HILL?" (your radio behind the hill, the direct path crossed out on the hill)
// vs B "FIND THE / GAP" (close: the lit strip through the gap, your radio quiet in the shadow beside it)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['BLOCKED BY', 'A HILL?'] : ['FIND THE', 'GAP'];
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
  add(0.02, 'chime', 0.1); add(T.quiet, 'thunk', 0.1); add(T.step, 'sweep', 0.05, { dur: 0.8 }); add(T.friend, 'relay', 0.12);
  add(T.signal, 'sweep', 0.05, { dur: 1.1 }); add(T.hill, 'stop', 0.07); add(T.shadow, 'land', 0.07);
  add(T.blocks, 'thunk', 0.09); add(T.gap, 'click', 0.1); add(T.strip, 'sweep', 0.06, { dur: 0.8 });
  add(T.inside, 'sweep', 0.05, { dur: 0.7 }); add(T.hear, 'relay', 0.12); add(T.out, 'sweep', 0.05, { dur: 0.6 }); add(T.gone, 'fizz', 0.09);
  add(T.move, 'sweep', 0.05, { dur: 1.1 }); add(T.linesUp, 'click', 0.12); add(T.friend2, 'relay', 0.11);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
