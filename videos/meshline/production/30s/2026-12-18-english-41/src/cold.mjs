// Meshline production 30s, batch 2026-12-18-english-41: "Why a radio battery sags in the cold".
// Same Transit-Map world as english-06..40 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: the requested subject (a handheld radio
// battery sagging in cold weather) is new; english-24 (row 26) covered battery drain from a weak signal (airtime, resends,
// transmit power), not temperature or battery chemistry. Mechanism (Energizer Alkaline Handbook, 2018): cold slows the
// electrochemical reactions and ion mobility, so effective internal resistance rises; "High drain rates in cold
// environments will cause a large voltage drop due to the higher battery Ri"; "No capacity is actually lost due to cold
// temperatures"; warmed up, "its performance would return to normal". Fig. 11: a fresh AA's total effective resistance is
// about 0.16 ohm at 20 C and about 0.4 ohm at -20 C (read from the graph: more than double). A 2xAA two-way radio headset
// datasheet (3M PELTOR LiteCom BRS): receiving < 85 mA, transmitting < 210 mA. The gauge scale, the "radio needs" line and
// the cut-out are illustrative. No claim that Meshline uses any particular radio, battery or range.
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
// ------------------------------------------------------------------ diagram: an AA cell (left) wired to a walkie-talkie (right), a thermometer between them, a voltage gauge underneath
const BX0 = 4.3, BX1 = 6.9, BY0 = 12.6, BY1 = 19.4, BC = 5.6;                  // the battery body (upright AA) and its centre line
const RX0 = 9.4, RX1 = 11.8, RY0 = 12.8, RY1 = 19.4, ANT = 11.2;               // the radio body and antenna x
const TX_ = 7.55, TY0 = 13.2, TY1 = 18.4;                                      // thermometer
const GX0 = 4.3, GX1 = 11.8, GYB = 21.05, GN = 0.5;                            // voltage gauge (left = 0, right = no-load voltage) and the "radio needs" line (illustrative)
const KV = 120;                                                                // gauge scale: drop fraction = current (mA) x resistance (ohm) / KV (illustrative amplification)
const I_RX = 85, I_TX = 210;                                                   // 3M PELTOR LiteCom BRS datasheet maxima: receiving < 85 mA, transmitting < 210 mA
const Rof = tc => tc <= 0 ? lerp(0.40, 0.23, (tc + 20) / 20) : lerp(0.23, 0.16, tc / 20);   // fresh AA total effective resistance (ohm) vs temperature, read from Energizer fig. 11
const T = {                                                                    // beats on the ASR word times of the narration
  full: 0.25, battery: 0.43, indoors: 0.67, in1: 1.89, cold1: 2.03, it1: 2.53, cut: 2.73, out: 2.97, talk: 3.47,
  cold2: 4.39, slows: 4.59, chemistry: 5.19, so: 6.17, internal: 6.25, resistance2: 6.57, rises: 6.93,
  talking: 8.36, draws: 8.62, more: 8.82, current: 9.26, that: 10.22, drops: 10.58, voltage3: 11.40,
  chill: 12.50, fresh: 12.78, aa: 13.04, minus: 13.78, twenty: 13.96, its: 15.10, more4: 15.38, doubles: 16.06,
  voltage5: 17.05, sags: 17.41, below: 17.83, needs: 18.81, charge: 19.97, lost: 20.65,
  keep: 21.65, spares: 21.83, inner: 22.47, pocket: 22.57, warm: 23.51, work: 24.29, again: 24.45,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const mod = (a, n) => ((a % n) + n) % n;
// one temperature track: indoors (warm) -> the cold; a zoomed replay of the cooling on line 2; warmed in a pocket on line 6
function temp(t) {
  if (t < 0.35) return -20;
  const k = [[0.35, -20], [0.7, 20], [1.85, 20], [2.45, -20], [4.15, -20], [4.6, 20], [4.9, 20], [6.9, -20], [22.6, -20], [23.5, 20], [30, 20]];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return lerp(k[i - 1][1], k[i][1], ease.inOut(inv(k[i - 1][0], k[i][0], t)));
  return 20;
}
// one radio-state track: 'rx' listening (85 mA), 'tx' talking (210 mA), 'cut' cut out (no load)
const STATES = [[0.35, 'rx'], [2.55, 'tx'], [2.85, 'cut'], [4.3, 'rx'], [T.talking, 'tx'], [T.voltage3, 'cut'], [16.9, 'rx'], [T.sags, 'tx'], [T.needs, 'cut'], [23.6, 'rx'], [T.work - 0.32, 'tx'], [25.2, 'rx']];
function state(t) {
  if (t < 0.35) return 'fz';
  let s = 'rx'; for (const [a, v] of STATES) if (t >= a) s = v; return s;
}
function current(t) {                                                          // a short ramp between states (no instant jumps in the dots)
  const f = s => s === 'tx' || s === 'fz' ? I_TX : s === 'rx' ? I_RX : 0;
  return 0.5 * (f(state(t)) + f(state(Math.max(0, t - 0.08))));
}
const R = t => Rof(temp(t));
const volt = t => clamp(1 - current(t) * R(t) / KV, 0, 1);                     // voltage at the radio as a fraction of no-load voltage
const vTalk = t => clamp(1 - I_TX * R(t) / KV, 0, 1);                          // what talking would do at this temperature (readout)
const cold = t => clamp(-temp(t) / 20);
const dipShown = t => (t < 0.35) || (t > 2.6 && t < 4.3) || (t > T.talking + 0.05 && t < 16.9) || (t > T.sags + 0.05 && t < 23.6);

// ------------------------------------------------------------------ camera (each key inside the sheet; content left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 8.2, y: 16.4, z: 1.5 } : { x: 5.6, y: 15.6, z: 2.1 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 8.05, y: 16.75, z: 1.25 }], [4.0, { x: 8.05, y: 16.8, z: 1.27 }],     // hook: warm indoors, then the cold cuts it out
    [4.6, { x: 6.6, y: 15.9, z: 1.75 }], [8.0, { x: 6.6, y: 15.95, z: 1.78 }],                        // inside the cell: ions slow, resistance rises
    [8.6, { x: 8.05, y: 16.75, z: 1.25 }], [12.2, { x: 8.05, y: 16.8, z: 1.27 }],                         // talking: more current, a bigger drop
    [12.8, { x: 6.6, y: 15.9, z: 1.75 }], [16.7, { x: 6.6, y: 15.95, z: 1.78 }],                      // 0.16 ohm -> 0.4 ohm
    [17.3, { x: 8.05, y: 16.75, z: 1.25 }], [21.5, { x: 8.05, y: 16.8, z: 1.27 }],                       // sags below what the radio needs; charge still there
    [22.0, { x: 8.0, y: 16.4, z: 1.35 }], [25.1, { x: 8.0, y: 16.45, z: 1.37 }],                      // inner pocket: warm again, works again
    [26.0, { x: 8.05, y: 16.75, z: 1.25 }], [30, { x: 8.05, y: 16.85, z: 1.28 }],                          // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (colours stay under the edge-scan threshold)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function snow(ctx, t, a) {                                                     // falling flakes while it is cold (dim ink, under the scan threshold)
  if (a <= 0.01) return; ctx.save();
  for (let i = 0; i < 70; i++) { const x = 1.5 + 15 * hash(i * 3.1), sp = 0.5 + 0.5 * hash(i * 7.7), y = 8.5 + mod(hash(i * 1.7) * 14 + t * sp * 1.2, 14), dx = 0.15 * Math.sin(t * 1.3 + i);
    ctx.globalAlpha = a * (0.16 + 0.16 * hash(i * 5.3)); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc((x + dx) * G, y * G, (0.035 + 0.035 * hash(i * 9.1)) * G, 0, TAU); ctx.fill(); }
  ctx.restore();
}
const WIRE_TOP = [[BC, BY0 - 0.4], [BC, 11.6], [8.6, 11.6], [8.6, 13.6], [RX0 - 0.08, 13.6]];   // wires stop just short of the radio outline (no bright overlap)
const WIRE_BOT = [[RX0 - 0.08, 18.6], [8.6, 18.6], [8.6, 19.9], [BC, 19.9], [BC, BY1]];
function wires(ctx, t, a) {
  ctx.save(); ctx.globalAlpha *= a;
  for (const w of [WIRE_TOP, WIRE_BOT]) strokePath(ctx, w, 99, 0.1 * G, hexA(C.ink, 0.5), true);
  const I = current(t), on = I / I_TX;                                         // moving charge: more and faster dots with more current
  if (on > 0.01) for (const w of [WIRE_TOP, WIRE_BOT]) {
    let L = 0; for (let i = 1; i < w.length; i++) L += Math.hypot(w[i][0] - w[i - 1][0], w[i][1] - w[i - 1][1]);
    const n = 9, sp = 0.6 + 2.6 * on;
    for (let k = 0; k < n; k++) { const p = at(w, mod(t * sp + k * L / n, L)); ctx.globalAlpha = a * (0.35 + 0.65 * on); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(p[0] * G, p[1] * G, (0.07 + 0.06 * on) * G, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
function battery(ctx, t, a, pocket) {
  const tc = temp(t), r = Rof(tc), mob = 0.16 / r, cd = cold(t), I = current(t);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (pocket > 0.01) {                                                         // a jacket's inner pocket: stitched outline + a little body warmth
    ctx.save(); ctx.globalAlpha *= pocket; const g = ctx.createRadialGradient(BC * G, 16.2 * G, 0.5 * G, BC * G, 16.2 * G, 4.2 * G); g.addColorStop(0, hexA(C.coral, 0.16)); g.addColorStop(1, hexA(C.coral, 0));
    ctx.fillStyle = g; ctx.fillRect(1.4 * G, 11.6 * G, 8.4 * G, 9.2 * G);
    roundRect(ctx, 3.75 * G, 12.95 * G, 3.7 * G, 7.1 * G, 0.5 * G); ctx.fillStyle = 'rgba(20,24,26,0.85)'; ctx.fill(); ctx.setLineDash([10, 8]); ctx.strokeStyle = hexA(C.ink, 0.45); ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, BX0 * G + 5, BY0 * G + 8, (BX1 - BX0) * G, (BY1 - BY0) * G, 0.3 * G); ctx.fill();
  ctx.fillStyle = '#121917'; roundRect(ctx, BX0 * G, BY0 * G, (BX1 - BX0) * G, (BY1 - BY0) * G, 0.3 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.7); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#121917'; roundRect(ctx, (BC - 0.4) * G, (BY0 - 0.4) * G, 0.8 * G, 0.45 * G, 0.08 * G); ctx.fill(); ctx.stroke();   // + nub
  label(ctx, '+', BX0 + 0.35, BY0 + 0.5, 0.42, GREY, 'center', 'EBold', 1); label(ctx, '−', BX0 + 0.35, BY1 - 0.45, 0.42, GREY, 'center', 'EBold', 1);
  // ions in the electrolyte: their jiggle and drift slow down with the cold (ion mobility)
  for (let i = 0; i < 40; i++) {
    const col = i % 5, row = Math.floor(i / 5), zone = row < 3 ? [14.05, 15.75] : [16.85, 19.05], rr = row < 3 ? row : row - 3, nr = row < 3 ? 3 : 5;
    const drift = I > 1 ? t * mob * (0.15 + 0.9 * I / I_TX) : 0, x = BX0 + 0.45 + col * 0.42 + 0.08 * mob * Math.sin(t * 9 * mob + i * 2.1);
    const y = zone[0] + mod((rr + 0.5) / nr * (zone[1] - zone[0]) - drift * 0.6 + 0.07 * mob * Math.cos(t * 8 * mob + i), zone[1] - zone[0]);
    ctx.globalAlpha = a * (0.45 + 0.35 * mob); ctx.fillStyle = i % 2 ? C.blueSoft : hexA(C.ink, 0.55); ctx.beginPath(); ctx.arc(x * G, y * G, 0.065 * G, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = a;
  // the label band: four charge segments (charge stays full: cold hides it, it is not lost)
  ctx.fillStyle = 'rgba(8,11,10,0.95)'; ctx.fillRect((BX0 + 0.05) * G, 15.95 * G, (BX1 - BX0 - 0.1) * G, 0.75 * G); ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; ctx.strokeRect((BX0 + 0.05) * G, 15.95 * G, (BX1 - BX0 - 0.1) * G, 0.75 * G);
  for (let k = 0; k < 4; k++) { ctx.fillStyle = C.blue; roundRect(ctx, (BX0 + 0.35 + k * 0.52) * G, 16.1 * G, 0.42 * G, 0.45 * G, 4); ctx.fill(); }
  // internal resistance: a zigzag on the cell's own current path; its width follows R (0.16 ohm warm, about 0.4 ohm at -20 C)
  const amp = 0.18 * r / 0.16, y0 = 13.85, y1 = 12.75, n = 6;
  ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(BC * G, 14.0 * G); ctx.lineTo(BC * G, y0 * G); ctx.moveTo(BC * G, y1 * G); ctx.lineTo(BC * G, BY0 * G); ctx.stroke();
  const zig = (am, col, wd, dash) => { ctx.beginPath(); ctx.moveTo(BC * G, y0 * G); for (let k = 1; k <= n; k++) { const yy = lerp(y0, y1, (k - 0.5) / n); ctx.lineTo((BC + (k % 2 ? am : -am)) * G, yy * G); } ctx.lineTo(BC * G, y1 * G);
    ctx.strokeStyle = col; ctx.lineWidth = wd; if (dash) ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]); };
  const gh = env(t, T.twenty - 0.2, T.twenty + 0.2) * (1 - env(t, 16.7, 17.0));   // ghost of the warm resistor for comparison (line 4)
  if (gh > 0.01) { ctx.save(); ctx.globalAlpha *= gh; zig(0.18, hexA(GREY, 0.9), 3, [6, 5]); ctx.restore(); }
  zig(amp, C.coral, 3 + 3 * (r - 0.16) / 0.24, null);
  // frost on the casing while cold
  if (cd > 0.01) { ctx.save(); ctx.globalAlpha *= cd; ctx.strokeStyle = hexA(C.blueSoft, 0.75); ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) { const side = i % 4, u = hash(i * 4.7), x = side === 0 ? BX0 + 0.05 : side === 1 ? BX1 - 0.05 : lerp(BX0 + 0.3, BX1 - 0.3, u), y = side < 2 ? lerp(BY0 + 0.4, BY1 - 0.4, u) : side === 2 ? BY0 + 0.05 : BY1 - 0.05, s = 0.12 + 0.1 * hash(i * 2.3);
      for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo((x - Math.cos(an) * s) * G, (y - Math.sin(an) * s) * G); ctx.lineTo((x + Math.cos(an) * s) * G, (y + Math.sin(an) * s) * G); ctx.stroke(); } }
    ctx.restore(); }
  ctx.restore();
}
function thermometer(ctx, t, a) {
  const tc = temp(t), f = clamp((tc + 30) / 60), cd = cold(t);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.fillStyle = '#121917'; roundRect(ctx, (TX_ - 0.17) * G, TY0 * G, 0.34 * G, (TY1 - TY0) * G, 0.17 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(TX_ * G, (TY1 + 0.25) * G, 0.32 * G, 0, TAU); ctx.fill(); ctx.stroke();
  const col = cd > 0.5 ? C.blueSoft : C.coral, top = lerp(TY1 - 0.1, TY0 + 0.2, f);
  ctx.fillStyle = col; roundRect(ctx, (TX_ - 0.08) * G, top * G, 0.16 * G, (TY1 + 0.1 - top) * G, 0.08 * G); ctx.fill(); ctx.beginPath(); ctx.arc(TX_ * G, (TY1 + 0.25) * G, 0.22 * G, 0, TAU); ctx.fill();
  ctx.strokeStyle = hexA(GREY, 0.5); ctx.lineWidth = 1.5; for (let k = 0; k <= 6; k++) { const yy = lerp(TY1 - 0.1, TY0 + 0.2, k / 6); ctx.beginPath(); ctx.moveTo((TX_ + 0.2) * G, yy * G); ctx.lineTo((TX_ + 0.32) * G, yy * G); ctx.stroke(); }
  ctx.restore();
  const txt = `${tc < -0.5 ? '−' : tc > 0.5 ? '+' : ''}${Math.abs(Math.round(tc))} °C`;
  label(ctx, txt, TX_, TY1 + 0.95, 0.4, cd > 0.5 ? C.blueSoft : C.ink, 'center', 'EBold', a);
}
function radio(ctx, t, a) {                                                    // a generic walkie-talkie (no brand)
  const s = state(t), on = s !== 'cut', tx = s === 'tx', fz = s === 'fz';
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.strokeStyle = hexA(C.ink, 0.75); ctx.lineWidth = 0.13 * G; ctx.beginPath(); ctx.moveTo(ANT * G, RY0 * G); ctx.lineTo(ANT * G, 10.75 * G); ctx.stroke();
  ctx.fillStyle = '#121917'; ctx.beginPath(); ctx.arc(ANT * G, 10.7 * G, 0.13 * G, 0, TAU); ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, RX0 * G + 5, RY0 * G + 8, (RX1 - RX0) * G, (RY1 - RY0) * G, 0.35 * G); ctx.fill();
  ctx.fillStyle = '#121917'; roundRect(ctx, RX0 * G, RY0 * G, (RX1 - RX0) * G, (RY1 - RY0) * G, 0.35 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.8); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#121917'; roundRect(ctx, 9.85 * G, (RY0 - 0.35) * G, 0.4 * G, 0.38 * G, 0.06 * G); ctx.fill(); ctx.stroke();                 // knob
  const pd = tx || fz ? 0.08 : 0; ctx.fillStyle = tx ? hexA(C.blue, 0.9) : fz ? hexA(C.coral, 0.9) : '#1A2220';                                 // push-to-talk
  roundRect(ctx, (RX0 - 0.22 + pd) * G, 15.0 * G, 0.24 * G, 1.4 * G, 0.08 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 2; ctx.stroke();
  const sx0 = 9.75, sx1 = 11.45, sy0 = 13.4, sy1 = 14.75;                                                                                     // screen
  ctx.fillStyle = on && !fz ? (tx ? hexA(C.blue, 0.5) : hexA(C.blueSoft, 0.22)) : '#050707'; roundRect(ctx, sx0 * G, sy0 * G, (sx1 - sx0) * G, (sy1 - sy0) * G, 0.12 * G); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.45); ctx.lineWidth = 2; ctx.stroke();
  if (on && !fz) label(ctx, tx ? 'TX' : 'RX', (sx0 + sx1) / 2, (sy0 + sy1) / 2 + 0.02, 0.5, C.ink, 'center', 'EBold', 0.9);
  else cross(ctx, [(sx0 + sx1) / 2, (sy0 + sy1) / 2], 0.32, fz ? 1 : 0.95);
  ctx.strokeStyle = hexA(C.ink, 0.3); ctx.lineWidth = 3; for (let k = 0; k < 6; k++) { const yy = 15.45 + k * 0.38; ctx.beginPath(); ctx.moveTo(9.95 * G, yy * G); ctx.lineTo(11.25 * G, yy * G); ctx.stroke(); }
  ctx.fillStyle = hexA(C.ink, 0.35); roundRect(ctx, 10.3 * G, 18.45 * G, 0.8 * G, 0.16 * G, 3); ctx.fill();                                   // mic slot
  if (tx) { ctx.strokeStyle = C.blue; ctx.lineWidth = 3.2; for (let i = 0; i < 3; i++) { const k = mod(t * 1.1 + i / 3, 1); ctx.globalAlpha = a * (1 - k); ctx.beginPath(); ctx.arc(11.5 * G, 16.3 * G, (0.5 + 0.55 * k) * G, -0.6, 0.6); ctx.stroke(); } }
  ctx.restore();
}
function gauge(ctx, t, a) {                                                    // voltage at the radio vs the level it needs (illustrative scale)
  const v = volt(t), x = lerp(GX0, GX1, v), xn = lerp(GX0, GX1, GN), ok = v >= GN;
  ctx.save(); ctx.globalAlpha *= a;
  roundRect(ctx, GX0 * G, (GYB - 0.2) * G, (GX1 - GX0) * G, 0.4 * G, 0.2 * G); ctx.fillStyle = hexA(C.ink, 0.1); ctx.fill();
  roundRect(ctx, GX0 * G, (GYB - 0.2) * G, Math.max(0.3, x - GX0) * G, 0.4 * G, 0.2 * G); ctx.fillStyle = ok ? C.blue : C.coral; ctx.fill();
  ctx.setLineDash([8, 6]); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xn * G, (GYB - 0.45) * G); ctx.lineTo(xn * G, (GYB + 0.45) * G); ctx.stroke(); ctx.setLineDash([]);
  if (dipShown(t)) { const xm = lerp(GX0, GX1, 1 - I_TX * 0.40 / KV); ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xm * G, (GYB - 0.38) * G); ctx.lineTo(xm * G, (GYB + 0.38) * G); ctx.stroke(); }
  ctx.restore();
  label(ctx, 'voltage', GX0, GYB - 0.55, 0.36, GREY, 'left', 'EBold', a);
  label(ctx, 'radio needs', xn, GYB - 0.55, 0.36, GREY, 'center', 'EBold', a);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, pa = 1 - v, cd = cold(t);
  const sxR = (RX1 - cm.x) * G * cm.z + 540, rDim = 1 - 0.75 * clamp((sxR - 872) / 12), gDim = 1 - clamp((sxR - 872) / 20);   // zoomed on the cell: the radio dims, the gauge hides (nothing bright right of x 880)
  const pk = env(t, T.pocket - 0.1, T.pocket + 0.3) * (1 - env(t, 25.1, 25.6));
  snow(ctx, t, fa * cd);
  wires(ctx, t, fa);
  battery(ctx, t, fa, pk);
  thermometer(ctx, t, fa);
  radio(ctx, t, fa * rDim);
  gauge(ctx, t, fa * gDim);
  const vS = volt(t), xV = lerp(GX0, GX1, vS);
  // hook
  tag(ctx, 'full ✓', BC, 11.15, 0.44, C.blueSoft, pa * env(t, T.indoors, T.indoors + 0.25) * (1 - env(t, 1.85, 2.1)));
  tag(ctx, 'cut out ✗', 10.6, 20.0, 0.44, C.coral, pa * env(t, T.cut + 0.1, T.cut + 0.35) * (1 - env(t, 4.0, 4.3)));
  // line 2: inside the cell
  tag(ctx, 'ions slow down', BC, 11.15, 0.4, C.blueSoft, pa * env(t, T.slows + 0.3, T.slows + 0.6) * (1 - env(t, T.internal - 0.25, T.internal)));
  tag(ctx, 'internal resistance ↑', BC, 11.15, 0.4, C.coral, pa * env(t, T.internal, T.internal + 0.3) * (1 - env(t, 7.9, 8.2)));
  // line 3: more current, bigger drop (drop = current × resistance)
  tag(ctx, 'more current', 8.6, 11.0, 0.42, C.blueSoft, pa * env(t, T.more, T.more + 0.25) * (1 - env(t, 12.0, 12.3)));
  const dr = env(t, T.drops, T.drops + 0.3) * (1 - env(t, 12.0, 12.3));
  if (dr > 0.01) { ctx.save(); ctx.globalAlpha = dr * pa; ctx.strokeStyle = C.coral; ctx.lineWidth = 3; ctx.lineCap = 'round'; const xm = lerp(GX0, GX1, 1 - I_TX * 0.40 / KV), y = GYB + 0.38;
    ctx.beginPath(); ctx.moveTo(xm * G, (y - 0.1) * G); ctx.lineTo(xm * G, (y + 0.08) * G); ctx.lineTo(GX1 * G, (y + 0.08) * G); ctx.lineTo(GX1 * G, (y - 0.1) * G); ctx.stroke(); ctx.restore();
    tag(ctx, 'drop = current × resistance', (xm + GX1) / 2, GYB + 0.85, 0.38, C.coral, pa * dr); }
  tag(ctx, 'too low ✗', 10.6, 20.0, 0.42, C.coral, pa * env(t, T.voltage3 - 0.3, T.voltage3) * (1 - env(t, 12.0, 12.3)));
  // line 4: about 0.16 ohm warm vs about 0.4 ohm at -20 C (Energizer fig. 11)
  tag(ctx, '20 °C: ≈0.16 Ω', BC, 14.55, 0.36, GREY, pa * env(t, T.twenty, T.twenty + 0.3) * (1 - env(t, 16.7, 17.0)));
  tag(ctx, '−20 °C: ≈0.4 Ω', BC, 15.25, 0.36, C.coral, pa * env(t, T.twenty + 0.3, T.twenty + 0.6) * (1 - env(t, 16.7, 17.0)));
  tag(ctx, 'more than 2×', BC, 11.15, 0.42, C.coral, pa * env(t, T.doubles, T.doubles + 0.25) * (1 - env(t, 16.7, 17.0)));
  // line 5: below what the radio needs; the charge is still there
  tag(ctx, 'below what it needs ✗', 9.9, 20.0, 0.4, C.coral, pa * env(t, T.below, T.below + 0.25) * (1 - env(t, 19.7, 20.0)));
  tag(ctx, 'charge still there ✓', BC, 11.15, 0.42, C.blueSoft, pa * env(t, T.charge, T.charge + 0.25) * (1 - env(t, 21.4, 21.7)));
  // line 6: warm again, works again
  tag(ctx, 'inner pocket', BC, 11.15, 0.42, GREY, pa * env(t, T.pocket, T.pocket + 0.25) * (1 - env(t, T.warm - 0.2, T.warm)));
  tag(ctx, 'warm again ✓', BC, 11.15, 0.42, C.blueSoft, pa * env(t, T.warm, T.warm + 0.25) * (1 - env(t, 25.1, 25.4)));
  tag(ctx, 'works again ✓', 10.6, 20.0, 0.42, C.blueSoft, pa * env(t, T.work, T.work + 0.25) * (1 - env(t, 25.2, 25.5)));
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
// mode 1 (hook, line 2): battery check; mode 2 (line 3): radio current; mode 3 (line 4): resistance vs temperature; mode 4 (lines 5-6): battery check again
function drawInstrument(ctx, t) {
  const A = env(t, 1.3, 1.65) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  const e2 = env(t, 8.2, 8.5), e3 = env(t, 12.4, 12.7), e4 = env(t, 16.9, 17.2);
  const m1 = 1 - e2, m2 = e2 * (1 - e3), m3 = e3 * (1 - e4), m4 = e4;
  const head = (txt, src, a) => { if (a <= 0.01) return; ctx.globalAlpha = A * a; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText(txt, 132, 1450); ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450); };
  const bar = (y, f, col) => { roundRect(ctx, X0, y - 9, XW, 18, 9); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill(); if (f > 0) { roundRect(ctx, X0, y - 9, Math.max(8, XW * f), 18, 9); ctx.fillStyle = col; ctx.fill(); } };
  const row = (y, name, ncol, f, bcol, val, vcol) => { ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = ncol; ctx.fillText(name, 132, y); bar(y, f, bcol); ctx.textAlign = 'right'; ctx.font = '25px EBold'; ctx.fillStyle = vcol; ctx.fillText(val, 830, y); };
  const X0 = 400, XW = 230;
  const tc = temp(t), tt = `${tc < -0.5 ? '−' : tc > 0.5 ? '+' : ''}${Math.abs(Math.round(tc))} °C`, vt = vTalk(t), ok = vt >= GN;
  const check = (a, src) => { if (a <= 0.01) return; head('battery check · ' + tt, src, a); ctx.globalAlpha = A * a;
    row(1494, 'charge', GREY, 1, C.blue, 'full ✓', C.blueSoft); row(1546, 'voltage on talk', GREY, vt, ok ? C.blue : C.coral, ok ? 'enough ✓' : 'too low ✗', ok ? C.blueSoft : C.coral); };
  check(m1, t < 4.3 ? 'illustrative scale' : 'Energizer Alkaline Handbook');
  if (m2 > 0.01) { head('radio current (max)', '2×AA radio headset: 3M PELTOR LiteCom', m2); ctx.globalAlpha = A * m2;
    row(1494, 'receive', GREY, I_RX / I_TX, C.blue, '< 85 mA', C.blueSoft); row(1546, 'transmit', GREY, env(t, T.more, T.more + 0.4), C.blue, t > T.more ? '< 210 mA' : '', C.blueSoft); }
  if (m3 > 0.01) { head('fresh AA resistance', 'Energizer Alkaline Handbook, fig. 11', m3); const g1 = env(t, T.twenty, T.twenty + 0.4), g2 = env(t, T.twenty + 0.3, T.twenty + 0.7);
    ctx.globalAlpha = A * m3; row(1494, '20 °C', GREY, g1 * 0.4, C.blue, g1 > 0.5 ? '≈ 0.16 Ω' : '', C.blueSoft); row(1546, '−20 °C', GREY, g2, C.coral, g2 > 0.5 ? (t > T.doubles ? '≈ 0.4 Ω · >2×' : '≈ 0.4 Ω') : '', C.coral); }
  check(m4, 'Energizer Alkaline Handbook');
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
// candidate A "TOO COLD / TO TALK?" (the frosted battery and the radio at the moment it cuts out: screen ✗, voltage below the line)
// vs B "FULL, / YET DEAD?" (close on the frosted cell: four full charge segments, a wide coral resistor)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['TOO COLD', 'TO TALK?'] : ['FULL,', 'YET DEAD?'];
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
  ctx.fillStyle = hexA(C.ink, 0.5); ctx.font = '22px EMed'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('Illustrative · not to scale · generic principle, not a product feature', 96, 1612);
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
  add(0.02, 'chime', 0.1); add(1.5, 'click', 0.06); add(1.72, 'sweep', 0.05, { dur: 0.6 });   // both in the pause after "indoors" (kept off the word)
  add(2.55, 'ptt', 0.08); add(2.85, 'fizz', 0.06);
  add(4.2, 'sweep', 0.05, { dur: 0.6 }); add(T.rises, 'click', 0.07);
  add(8.3, 'sweep', 0.04, { dur: 0.5 }); add(T.talking, 'ptt', 0.08); add(T.drops, 'stop', 0.06); add(T.voltage3, 'fizz', 0.06);
  add(12.6, 'sweep', 0.04, { dur: 0.5 }); add(T.twenty, 'thunk', 0.08); add(T.doubles, 'thunk', 0.07);
  add(T.sags, 'ptt', 0.08); add(T.needs, 'fizz', 0.06); add(T.charge, 'land', 0.07);
  add(T.pocket, 'sweep', 0.05, { dur: 0.8 }); add(T.work - 0.32, 'ptt', 0.08); add(T.work, 'relay', 0.1);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
