// Meshline production 30s, batch 2026-12-05-english-32: "How a mountain repeater hears and talks at once".
// Same Transit-Map world as english-06..31 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). Angle (history: batch 02 already showed a hilltop
// repeater "reaching farther"): HOW the repeater relays. 47 CFR 95.303: a repeater station extends range "by receiving
// their signals on one channel (the input channel) and simultaneously retransmitting these signals on another channel
// (the output channel)". 47 CFR 95.1763: GMRS hand-helds transmit on the 467 MHz main channels only when communicating
// through a repeater; repeaters transmit on the 462 MHz main channels. US Forest Service MTDC 0671-2344 (2006):
// "line-of-sight communications typically permit operation for more than 50 miles, but a steep ridge between a site and
// the repeater can cut operating distances down to a few miles." EMR 65544/SNC(CT) duplexer datasheet: "simultaneous use
// of a transmitter and receiver on a single common antenna", Tx-Rx isolation 80 dB min; Decibel Products "About
// Duplexers" (1970): without isolation the receiver "would be severely desensitized". The ridge shadow is drawn with
// straight-line geometry (diffraction ignored; illustrative). No claim that Meshline uses repeaters or any radio.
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
// ------------------------------------------------------------------ side view: a steep ridge between two valleys, a radio in each, a repeater tower on the peak
const PK = [8.5, 15.8];                                                        // peak (cells)
const TP = [8.5, 13.25];                                                       // repeater antenna (paths start/end here)
const LR = [3.8, 24.75], RR = [13.2, 24.75];                                   // radios: bottom centre
const LT = [LR[0] + 0.23, LR[1] - 1.95], RT = [RR[0] + 0.23, RR[1] - 1.95];  // radio antenna tips
const HW = 4.1, BASE = 24.8, HGT = 9.0;                                        // ridge half-width, foot, height
const ridgeY = x => { const d = Math.abs(x - PK[0]); const f = Math.max(0, 1 - d / HW); return BASE - HGT * Math.pow(f, x < PK[0] ? 1.15 : 1.3) + (0.22 * Math.sin(x * 4.1 + 0.6) + 0.1 * Math.sin(x * 9.7)) * f * (1 - f) * 4; };   // steep, slightly uneven
const XHIT = (() => { let x = LT[0]; while (ridgeY(x) > LT[1] && x < PK[0]) x += 0.01; return x; })();   // where the straight path meets the flank
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], block: [0.5, 1.0], hit: 1.0, shadow: [0.7, 2.3], noSig: 1.15,
  tower: 2.2, hears: 2.95, talks: 3.58, heard: 3.9,
  off: [4.75, 5.1], range: [4.8, 5.1], cut: 5.99, cutEnd: 6.7,
  lanes: [8.6, 9.0], inOn: 9.35, outOn: 10.5, heard2: 10.85,
  callout: [12.1, 12.45], loud: 13.05, deaf: 14.21, rx: 14.75, calloutOut: [15.5, 15.85],
  gmrs: 16.7, f467: 18.66, f462: 20.82,
  stream: 22.5, still: 24.09,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);                                        // frame-zero composition fades into the story
const relayIn = t => Math.max(fz(t), K(t, [[0, { v: 0 }], [T.hears - 0.1, { v: 0 }], [T.hears + 0.25, { v: 1 }], [T.off[0], { v: 1 }], [T.off[1], { v: 0 }],
  [T.inOn - 0.1, { v: 0 }], [T.inOn + 0.25, { v: 1 }], [T.callout[0], { v: 1 }], [T.callout[1], { v: 0.4 }], [T.calloutOut[0], { v: 0.4 }], [T.calloutOut[1], { v: 1 }]]).v);
const relayOut = t => Math.max(fz(t), K(t, [[0, { v: 0 }], [T.talks - 0.1, { v: 0 }], [T.talks + 0.25, { v: 1 }], [T.off[0], { v: 1 }], [T.off[1], { v: 0 }],
  [T.outOn - 0.1, { v: 0 }], [T.outOn + 0.25, { v: 1 }], [T.callout[0], { v: 1 }], [T.callout[1], { v: 0.4 }], [T.calloutOut[0], { v: 0.4 }], [T.calloutOut[1], { v: 1 }]]).v);

// ------------------------------------------------------------------ camera (each key inside the sheet; radios clear of the readout, right radio left of x ≈ 880)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 8.55, y: 19.6, z: 1.12 } : { x: 8.5, y: 16.4, z: 1.75 };
  return K(t, [
    [0, z0], [0.35, z0], [1.3, { x: 8.7, y: 19.9, z: 1.04 }], [4.2, { x: 8.7, y: 19.7, z: 1.08 }],   // hook: blocked, then the peak relays
    [5.0, { x: 8.8, y: 20.0, z: 1.03 }], [8.2, { x: 8.8, y: 20.1, z: 1.05 }],                        // a steep ridge cuts the range
    [9.1, { x: 8.9, y: 19.9, z: 1.15 }], [11.7, { x: 8.9, y: 19.9, z: 1.18 }],                       // one channel in, another out
    [12.5, { x: 8.5, y: 13.3, z: 1.45 }], [15.4, { x: 8.5, y: 13.4, z: 1.5 }],                       // duplexer cutaway above the tower
    [16.1, { x: 8.8, y: 19.9, z: 1.04 }], [21.8, { x: 8.8, y: 20.0, z: 1.07 }],                      // GMRS: 467 in, 462 out
    [22.4, { x: 8.8, y: 19.8, z: 1.06 }], [25.3, { x: 8.8, y: 19.7, z: 1.12 }],                      // payoff: words cross while you talk
    [26.2, { x: 8.8, y: 20.2, z: 1.03 }], [30, { x: 8.8, y: 20.3, z: 1.06 }],                        // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
const mod = (a, n) => ((a % n) + n) % n;
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
function ranges(ctx, a) {                                                      // distant ranges for depth (behind everything)
  ctx.save(); ctx.globalAlpha *= a;
  for (const [y0, amp, fr, ph, col] of [[19.6, 2.2, 0.55, 1.3, '#141C19'], [21.6, 1.6, 0.8, 4.1, '#17201C']]) {
    ctx.beginPath(); ctx.moveTo(-1 * G, 30 * G);
    for (let x = -1; x <= 19.01; x += 0.25) ctx.lineTo(x * G, (y0 - amp * (0.55 + 0.45 * Math.sin(x * fr + ph)) * (0.7 + 0.3 * Math.sin(x * 2.1 + ph))) * G);
    ctx.lineTo(19 * G, 30 * G); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.07); ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}
function ridge(ctx, a) {                                                       // the obstructing ridge and the valley floor
  ctx.save(); ctx.globalAlpha *= a;
  const path = () => { ctx.beginPath(); ctx.moveTo(-1 * G, BASE * G); for (let x = PK[0] - HW - 0.2; x <= PK[0] + HW + 0.2; x += 0.05) ctx.lineTo(x * G, ridgeY(x) * G); ctx.lineTo(19 * G, BASE * G); ctx.lineTo(19 * G, 31 * G); ctx.lineTo(-1 * G, 31 * G); ctx.closePath(); };
  ctx.save(); ctx.translate(4, 7); path(); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill(); ctx.restore();
  path(); const g = ctx.createLinearGradient(0, PK[1] * G, 0, 27 * G); g.addColorStop(0, '#26312C'); g.addColorStop(1, '#1A231F'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); path(); ctx.clip();                                              // hatching on the shaded (right) flank
  ctx.strokeStyle = hexA(C.ink, 0.06); ctx.lineWidth = 2; for (let k = 0; k < 40; k++) { const x = PK[0] + k * 0.22; ctx.beginPath(); ctx.moveTo(x * G, (PK[1] - 0.5) * G); ctx.lineTo((x - 1.6) * G, 27 * G); ctx.stroke(); }
  for (let i = 0; i < 160; i++) { const x = PK[0] - HW + hash(i * 1.9) * 2 * HW, y = ridgeY(x) + 0.3 + hash(i * 3.1) * (BASE - ridgeY(x)); ctx.fillStyle = hexA(C.ink, 0.03 + 0.05 * hash(i * 5.3)); ctx.fillRect(x * G, y * G, 4 + 6 * hash(i), 3); }
  ctx.restore();
  ctx.beginPath(); for (let x = PK[0] - HW - 0.2; x <= PK[0] + HW + 0.2; x += 0.05) x === PK[0] - HW - 0.2 ? ctx.moveTo(x * G, ridgeY(x) * G) : ctx.lineTo(x * G, ridgeY(x) * G);
  ctx.strokeStyle = hexA(C.ink, 0.55); ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.stroke();                  // ink contour (rim light on the ridge line)
  ctx.strokeStyle = hexA(C.ink, 0.25); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-1 * G, BASE * G); ctx.lineTo((PK[0] - HW) * G, BASE * G); ctx.moveTo((PK[0] + HW) * G, BASE * G); ctx.lineTo(19 * G, BASE * G); ctx.stroke();
  ctx.restore();
}
function tower(ctx, t, lit, a) {                                               // lattice tower + equipment hut on the peak
  ctx.save(); ctx.globalAlpha *= a;
  if (lit > 0) { const g = ctx.createRadialGradient(TP[0] * G, TP[1] * G, 0, TP[0] * G, TP[1] * G, (2.4 + 1.1 * fz(t)) * G); g.addColorStop(0, hexA(C.blue, (0.42 + 0.18 * fz(t)) * lit)); g.addColorStop(0.4, hexA(C.blue, 0.14 * lit)); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(TP[0] * G, TP[1] * G, 3.2 * G, 0, TAU); ctx.fill(); }
  const xl = PK[0] - 0.32, xr = PK[0] + 0.32, yb = 15.1, yt = 13.65, xtl = PK[0] - 0.09, xtr = PK[0] + 0.09;
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.075 * G; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(xl * G, yb * G); ctx.lineTo(xtl * G, yt * G); ctx.moveTo(xr * G, yb * G); ctx.lineTo(xtr * G, yt * G); ctx.stroke();
  ctx.lineWidth = 0.04 * G; ctx.beginPath(); for (let k = 0; k < 4; k++) { const y0 = yb - k * (yb - yt) / 4, y1 = yb - (k + 1) * (yb - yt) / 4, w0 = lerp(0.32, 0.09, k / 4), w1 = lerp(0.32, 0.09, (k + 1) / 4); ctx.moveTo((PK[0] - w0) * G, y0 * G); ctx.lineTo((PK[0] + w1) * G, y1 * G); ctx.moveTo((PK[0] + w0) * G, y0 * G); ctx.lineTo((PK[0] - w1) * G, y1 * G); } ctx.stroke();
  ctx.lineWidth = 0.07 * G; ctx.beginPath(); ctx.moveTo(PK[0] * G, yt * G); ctx.lineTo(PK[0] * G, 12.95 * G); ctx.stroke();                        // whip antenna
  ctx.fillStyle = lit > 0.5 ? C.blueSoft : C.ink; ctx.beginPath(); ctx.arc(PK[0] * G, 12.92 * G, 0.1 * G, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (PK[0] - 0.62) * G + 4, 15.05 * G + 6, 1.24 * G, 0.75 * G, 0.1 * G); ctx.fill();               // hut
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (PK[0] - 0.62) * G, 15.05 * G, 1.24 * G, 0.75 * G, 0.1 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 3; ctx.stroke();
  const blink = lit > 0.5 ? 0.5 + 0.5 * Math.sin(t * 9) : 0.15; ctx.fillStyle = hexA(C.blueSoft, blink); ctx.beginPath(); ctx.arc((PK[0] + 0.32) * G, 15.33 * G, 0.07 * G, 0, TAU); ctx.fill();
  ctx.restore();
}
function radio(ctx, base, a, talking = 0, t = 0) {                             // a generic hand-held radio (no brand)
  if (a <= 0.01) return; const [x, y] = base, w = 0.75, h = 1.25;
  ctx.save(); ctx.globalAlpha *= a;
  if (talking > 0) { for (let i = 0; i < 2; i++) { const ph = mod(t * 1.6 + i / 2, 1); ctx.strokeStyle = hexA(C.blueSoft, talking * (1 - ph) * 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x * G, (y - h / 2) * G, (0.5 + 0.6 * ph) * G, 0, TAU); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (x - w / 2) * G + 4, (y - h) * G + 6, w * G, h * G, 0.1 * G); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.07 * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo((x + 0.23) * G, (y - h) * G); ctx.lineTo((x + 0.23) * G, (y - h - 0.7) * G); ctx.stroke();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (x - w / 2) * G, (y - h) * G, w * G, h * G, 0.1 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.75); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = hexA(C.blueSoft, 0.35 + 0.5 * talking); roundRect(ctx, (x - 0.24) * G, (y - h + 0.18) * G, 0.48 * G, 0.3 * G, 0.05 * G); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { const yy = y - h + 0.68 + k * 0.15; ctx.beginPath(); ctx.moveTo((x - 0.22) * G, yy * G); ctx.lineTo((x + 0.22) * G, yy * G); ctx.stroke(); }
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function linePath(ctx, a, b, k, width, col, alpha, dash = null) {             // a radio path drawn progressively (k = 0..1)
  if (alpha <= 0.01 || k <= 0) return; ctx.save(); ctx.globalAlpha *= alpha;
  strokePath(ctx, [a, b], dist(a, b) * clamp(k), width * G, col, true, dash); ctx.restore();
}
function inArcs(ctx, t, a) {                                                   // the caller's signal climbing to the repeater (ripples aimed at the peak)
  if (a <= 0.01) return; const ang = Math.atan2(TP[1] - LT[1], TP[0] - LT[0]), D = dist(LT, TP);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ph = mod(t * 0.85 + i / 4, 1), r = 0.4 + (D - 0.6) * ph; ctx.strokeStyle = hexA(C.blueSoft, 0.9 * Math.sin(Math.PI * ph)); ctx.lineWidth = (0.1 + 0.05 * fz(t)) * G; ctx.beginPath(); ctx.arc(LT[0] * G, LT[1] * G, r * G, ang - 0.2, ang + 0.2); ctx.stroke(); }
  ctx.restore();
}
function outArcs(ctx, t, a) {                                                  // the repeater's output spreading down into both valleys
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ph = mod(t * 0.7 + i / 4 + 0.13, 1), r = 0.5 + 9 * ph; ctx.strokeStyle = hexA(C.blue, 0.95 * (1 - ph)); ctx.lineWidth = (0.13 + 0.07 * fz(t)) * G * (1 - 0.5 * ph); ctx.beginPath(); ctx.arc(TP[0] * G, TP[1] * G, r * G, 0.06 * Math.PI, 0.94 * Math.PI); ctx.stroke(); }
  ctx.restore();
}
function shadowWaves(ctx, t, a) {                                              // straight-line view from the left radio: nothing reaches the valley behind the ridge
  if (a <= 0.01) return; const sl = (PK[1] - LT[1]) / (PK[0] - LT[0]), yAt = x => LT[1] + sl * (x - LT[0]);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-2 * G, -2 * G); ctx.lineTo(20 * G, -2 * G); ctx.lineTo(20 * G, yAt(20) * G); ctx.lineTo(PK[0] * G, PK[1] * G); ctx.lineTo(PK[0] * G, 31 * G); ctx.lineTo(-2 * G, 31 * G); ctx.closePath(); ctx.clip();
  ctx.globalAlpha *= a; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) { const ph = mod(t * 0.45 + i / 5, 1), r = 0.5 + 13 * ph; ctx.strokeStyle = hexA(C.blueSoft, 0.55 * (1 - ph)); ctx.beginPath(); ctx.arc(LT[0] * G, LT[1] * G, r * G, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
function voiceToken(ctx, x, y, s, a) {                                         // a short burst of speech (three bars)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x - s / 2 + 3, y - s * 0.32 + 4, s, s * 0.64, s * 0.3); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x - s / 2, y - s * 0.32, s, s * 0.64, s * 0.3); ctx.fill();
  ctx.fillStyle = C.blue; for (const [dx, hh] of [[-0.22, 0.2], [0, 0.36], [0.22, 0.26]]) ctx.fillRect(x + dx * s - s * 0.05, y - hh * s / 2, s * 0.1, hh * s);
  ctx.restore();
}

// ------------------------------------------------------------------ duplexer cutaway (screen space, above the tower; after a maker's pass-notch duplexer datasheet)
function callout(ctx, t, a, cm) {
  if (a <= 0.01) return;
  const hx = 540 + (PK[0] - cm.x) * G * cm.z, hy = 1000 + (15.05 - cm.y) * G * cm.z, ax = 540 + (PK[0] - cm.x) * G * cm.z, ay = 1000 + (12.95 - cm.y) * G * cm.z;
  const X0 = 96, X1 = 864, Y0 = 492, Y1 = 952;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = hexA(C.blueSoft, 0.5); ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(300, Y1); ctx.lineTo(hx - 20, hy); ctx.moveTo(660, Y1); ctx.lineTo(hx + 20, hy); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 3; ctx.beginPath(); roundRect(ctx, hx - 50, hy - 8, 100, 62, 12); ctx.stroke();
  roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 22); ctx.fillStyle = 'rgba(8,11,10,0.95)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.45); ctx.lineWidth = 3; ctx.stroke();
  const ANTX = 480, ANTY = 560, DX0 = 330, DX1 = 630, DY0 = 650, DY1 = 760, TXX = 250, RXX = 710, BY = 836;
  ctx.font = '30px EBold'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  // antenna
  ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ANTX, ANTY + 46); ctx.lineTo(ANTX, ANTY - 18); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ANTX, ANTY - 22, 7, 0, TAU); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ANTX, ANTY + 46); ctx.lineTo(ANTX, DY0); ctx.stroke();
  // duplexer: four cavity cans
  for (let i = 0; i < 4; i++) { const cx = DX0 + 38 + i * 75; const gr = ctx.createLinearGradient(cx - 30, 0, cx + 30, 0); gr.addColorStop(0, '#5A6560'); gr.addColorStop(0.5, '#B9C0BC'); gr.addColorStop(1, '#4A5450'); ctx.fillStyle = gr; roundRect(ctx, cx - 30, DY0, 60, DY1 - DY0, 10); ctx.fill(); ctx.strokeStyle = hexA(C.bg, 0.6); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = hexA(C.bg, 0.5); ctx.fillRect(cx - 4, DY0 - 12, 8, 14); }
  // transmitter and receiver boxes
  const box = (x, txt, col) => { roundRect(ctx, x - 105, BY, 210, 62, 14); ctx.fillStyle = '#141B18'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.7); ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = C.ink; ctx.font = '28px EBold'; ctx.fillText(txt, x, BY + 32); };
  box(TXX, 'transmitter', C.blue); box(RXX, 'receiver', C.blueSoft);
  ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(TXX, BY); ctx.lineTo(TXX, DY1 + 20); ctx.lineTo(DX0 + 38, DY1 + 20); ctx.lineTo(DX0 + 38, DY1); ctx.moveTo(RXX, BY); ctx.lineTo(RXX, DY1 + 20); ctx.lineTo(DX1 - 38, DY1 + 20); ctx.lineTo(DX1 - 38, DY1); ctx.stroke();
  // loud output: transmitter → duplexer → antenna (thick, blue)
  const lo = env(t, T.loud - 0.1, T.loud + 0.25);
  if (lo > 0) { ctx.strokeStyle = hexA(C.blue, lo); ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(TXX, BY); ctx.lineTo(TXX, DY1 + 20); ctx.lineTo(DX0 + 38, DY1 + 20); ctx.lineTo(DX0 + 38, DY0 - 30); ctx.lineTo(ANTX, DY0 - 30); ctx.lineTo(ANTX, ANTY + 30); ctx.stroke();
    for (let i = 0; i < 3; i++) { const ph = mod(t * 1.2 + i / 3, 1); ctx.strokeStyle = hexA(C.blue, lo * (1 - ph)); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(ANTX, ANTY - 22, 20 + 70 * ph, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke(); } }
  // faint incoming signal: antenna → duplexer → receiver (thin, blueSoft)
  const inn = env(t, T.callout[1], T.callout[1] + 0.3);
  if (inn > 0) { ctx.strokeStyle = hexA(C.blueSoft, inn); ctx.lineWidth = 5; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(ANTX + 16, ANTY + 30); ctx.lineTo(ANTX + 16, DY0 - 16); ctx.lineTo(DX1 - 38, DY0 - 16); ctx.lineTo(DX1 - 38, DY1 + 34); ctx.lineTo(RXX + 14, DY1 + 34); ctx.lineTo(RXX + 14, BY); ctx.stroke(); ctx.setLineDash([]); }
  // the loud output trying to reach the receiver: stopped by the filter
  const de = env(t, T.deaf - 0.1, T.deaf + 0.2);
  if (de > 0) { const k = clamp((t - T.deaf) / 0.5); ctx.strokeStyle = hexA(C.coral, de); ctx.lineWidth = lerp(14, 3, k); ctx.beginPath(); ctx.moveTo(DX0 + 120, DY1 + 50); ctx.lineTo(lerp(DX0 + 120, 560, clamp(k * 1.4)), DY1 + 50); ctx.stroke();
    ctx.fillStyle = hexA(C.coral, de); ctx.fillRect(566, DY1 + 28, 8, 46); cross(ctx, [600 / G, (DY1 + 50) / G], 0.18, de * env(t, T.deaf + 0.3, T.deaf + 0.5)); }
  ctx.restore();
  label(ctx, 'one antenna', (ANTX + 40) / G, (ANTY - 10) / G, 0.5, C.ink, 'left', 'EBold', a);
  label(ctx, 'duplexer (filter)', (DX0 - 16) / G, ((DY0 + DY1) / 2) / G, 0.46, C.ink, 'right', 'EBold', a);
  tag(ctx, 'loud output', TXX / G, (BY - 52) / G, 0.44, C.blue, a * env(t, T.loud, T.loud + 0.25));
  tag(ctx, '≥ 80 dB isolation', 690 / G, ((DY0 + DY1) / 2 - 2) / G, 0.44, C.coral, a * env(t, T.deaf + 0.2, T.deaf + 0.45));
  check(ctx, RXX + 120, BY + 31, 30, C.blueSoft, a * env(t, T.rx, T.rx + 0.25));
  label(ctx, 'after a maker’s duplexer datasheet', 480 / G, (Y1 - 22) / G, 0.36, GREY, 'center', 'EBold', a);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, F = fz(t), ri = relayIn(t) * (1 - v), ro = relayOut(t) * (1 - v);
  const lit = Math.max(F, env(t, T.tower, T.tower + 0.3) * (1 - env(t, ...T.off) * (1 - env(t, T.inOn - 0.2, T.inOn + 0.1)) * 0.75)) * (1 - 0.7 * v);
  ranges(ctx, fa);
  // straight path: blocked by the ridge (frame zero + hook + range beat)
  const bl = env(t, T.block[0], T.block[0] + 0.05) * (1 - env(t, 8.5, 8.9)) * (1 - v), bk = clamp((t - T.block[0]) / (T.block[1] - T.block[0]));
  linePath(ctx, LT, [XHIT, LT[1]], 1, 0.13, C.coral, F, [16, 12]);                                                    // frame zero
  linePath(ctx, LT, [XHIT, LT[1]], bk, 0.1, C.coral, bl * (t > T.talks + 0.4 && t < T.off[0] ? 0.5 : 1), [14, 12]);
  linePath(ctx, [XHIT + 0.3, LT[1]], RT, 1, 0.05, hexA(C.coral, 0.35), bl * env(t, T.hit, T.hit + 0.3) * (1 - F), [6, 14]);
  shadowWaves(ctx, t, (env(t, T.shadow[0], T.shadow[0] + 0.3) * (1 - env(t, T.hears - 0.4, T.hears)) + env(t, T.off[0], T.off[1]) * (1 - env(t, 8.4, 8.7))) * (1 - v));
  // relay: in (caller → peak), out (peak → both valleys)
  linePath(ctx, LT, TP, Math.max(F, clamp((t - (t < T.inOn - 0.3 ? T.hears : T.inOn) + 0.05) / 0.4)), 0.11, C.blueSoft, ri);
  linePath(ctx, TP, RT, Math.max(F, clamp((t - (t < T.outOn - 0.3 ? T.talks : T.outOn) + 0.05) / 0.4)), 0.13, C.blue, ro);
  inArcs(ctx, t, ri); outArcs(ctx, t, ro);
  ridge(ctx, fa);
  tower(ctx, t, lit, fa);
  cross(ctx, [XHIT - 0.05, LT[1]], 0.32 + 0.22 * F, Math.max(F, env(t, T.hit, T.hit + 0.12)) * (1 - env(t, 8.5, 8.9)) * (1 - v));
  fizz(ctx, [XHIT, LT[1]], t, T.hit);
  ring(ctx, TP, t - T.tower, C.blueSoft, 0.9);
  // l6: words stream over the ridge while the caller is still talking
  const sa = env(t, T.stream - 0.1, T.stream + 0.2) * (1 - v);
  if (sa > 0) { const P = [LT, TP, RT], Ltot = len(P);
    for (let k = 0; k < 8; k++) { const t0 = T.stream + k * 0.3; if (t0 > T.cta - 0.6) break; const d = (t - t0) * 16; if (d < 0 || d > Ltot) continue; const p = at(P, d); voiceToken(ctx, p[0] * G, (p[1] - 0.45) * G, 0.62 * G, sa * clamp(d / 0.8) * clamp((Ltot - d) / 0.8)); } }
  const talk = Math.max(env(t, T.hears - 0.3, T.hears) * (1 - env(t, T.off[0], T.off[1])), env(t, T.inOn - 0.2, T.inOn + 0.1) * (1 - env(t, T.callout[0], T.callout[1])), env(t, T.calloutOut[1], T.calloutOut[1] + 0.3) * (1 - env(t, T.cta - 0.4, T.cta)));
  radio(ctx, LR, fa, talk * (1 - v), t); radio(ctx, RR, fa, 0, t);
  const na = (1 - F) * (1 - env(t, T.callout[0], T.callout[0] + 0.3) * (1 - env(t, 15.95, 16.25)));   // hidden while the camera visits the tower
  label(ctx, 'you', LR[0], LR[1] + 0.6, 0.44, GREY, 'center', 'EBold', na * fa * (1 - v));
  label(ctx, 'friend', RR[0], RR[1] + 0.62, 0.44, GREY, 'center', 'EBold', na * fa * (1 - v));
  // receive state at the friend's radio
  const heard = t > T.heard && t < T.off[0] + 0.2 || t > T.heard2 && t < 12.0 || t > T.stream + 1.2 && t < T.cta;
  const noSig = t > T.noSig && t < T.heard || t > T.off[1] && t < T.outOn + 0.3;
  const ra = (heard || noSig ? 1 : 0) * env(t, 0.9, 1.15) * (1 - v);
  tag(ctx, heard ? 'heard ✓' : 'no signal', 11.35, 23.95, 0.46, heard ? C.blueSoft : C.coral, ra);
  // l3: in / out tags on the paths; l5: GMRS channels
  const la = env(t, T.inOn, T.inOn + 0.25) * (1 - env(t, T.callout[0] - 0.2, T.callout[0])) * (1 - v), lb = env(t, T.outOn, T.outOn + 0.25) * (1 - env(t, T.callout[0] - 0.2, T.callout[0])) * (1 - v);
  const g7 = env(t, T.f467, T.f467 + 0.25) * (1 - env(t, 22.1, 22.4)) * (1 - v), g2 = env(t, T.f462, T.f462 + 0.25) * (1 - env(t, 22.1, 22.4)) * (1 - v);
  tag(ctx, 'in: one channel', 4.75, 18.3, 0.46, C.blueSoft, la); tag(ctx, 'out: another', 12.0, 18.3, 0.46, C.blue, lb);
  tag(ctx, '467 MHz in', 4.9, 18.3, 0.52, C.blueSoft, g7); tag(ctx, '462 MHz out', 11.95, 18.3, 0.52, C.blue, g2);
  tag(ctx, 'US GMRS rules', PK[0], 12.0, 0.5, C.ink, env(t, T.gmrs, T.gmrs + 0.3) * (1 - env(t, 22.1, 22.4)) * (1 - v));
  // l4: duplexer cutaway is drawn in screen space (drawFrame)
}

// ------------------------------------------------------------------ screen-space instrument: range beat, then the repeater's two channels (left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, T.range[0], T.range[1]) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  const m1 = 1 - env(t, ...T.lanes), m2 = env(t, ...T.lanes);
  ctx.textBaseline = 'middle';
  if (m1 > 0) { ctx.save(); ctx.globalAlpha *= m1;                             // range: line of sight vs a steep ridge (US Forest Service, 2006)
    ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('radio range', 132, 1450);
    ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText('US Forest Service, 2006', 830, 1450);
    const row = (y, txt, k, col, val, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = '24px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = col; ctx.fillText(txt, 132, y);
      ctx.fillStyle = hexA(C.ink, 0.08); roundRect(ctx, 312, y - 9, 330, 18, 9); ctx.fill(); ctx.fillStyle = col; roundRect(ctx, 312, y - 9, Math.max(18, 330 * k), 18, 9); ctx.fill();
      ctx.textAlign = 'right'; ctx.font = '28px EBold'; ctx.fillText(val, 830, y); ctx.restore(); };
    row(1494, 'line of sight', clamp((t - T.range[0]) / 0.6), C.blueSoft, '50+ miles', 1);
    row(1542, 'steep ridge', lerp(1, 0.06, ease.inOut(clamp((t - T.cut) / (T.cutEnd - T.cut)))), C.coral, 'a few miles', env(t, T.cut - 0.25, T.cut));
    ctx.restore(); }
  if (m2 > 0) { ctx.save(); ctx.globalAlpha *= m2;                             // the repeater's two channels: both busy at the same moment
    ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('repeater channels', 132, 1450);
    ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(t > T.gmrs ? 'US GMRS, 47 CFR 95' : 'illustrative', 830, 1450);
    const lane = (y, txt, col, act, word) => { ctx.font = '26px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = col; ctx.fillText(txt, 132, y);
      ctx.strokeStyle = hexA(col, 0.15); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(352, y); ctx.lineTo(660, y); ctx.stroke();
      if (act > 0) { ctx.strokeStyle = hexA(col, act); ctx.lineWidth = 4; ctx.beginPath(); for (let x = 352; x <= 660; x += 4) { const yy = y + Math.sin((x - t * 260) / 11) * 12 * act * (0.6 + 0.4 * Math.sin((x + t * 90) / 37)); x === 352 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
      ctx.textAlign = 'right'; ctx.font = '28px EBold'; ctx.fillStyle = hexA(col, 0.25 + 0.75 * act); ctx.fillText(word, 830, y); };
    const ai = relayIn(t) * (t > T.inOn - 0.2 ? 1 : 0), ao = relayOut(t) * (t > T.outOn - 0.2 ? 1 : 0);
    lane(1494, t > T.f467 ? 'in · 467 MHz' : 'in', C.blueSoft, Math.max(ai, 0.0), 'hearing');
    lane(1542, t > T.f462 ? 'out · 462 MHz' : 'out', C.blue, ao, 'talking');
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
// candidate A "OVER THE / RIDGE" (wide: blocked straight path, lit repeater on the peak relaying into the far valley)
// vs B "IN AND OUT / AT ONCE" (close: the lit repeater tower with the incoming and outgoing signals)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['OVER THE', 'RIDGE'] : ['IN AND OUT', 'AT ONCE'];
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
  callout(ctx, t, env(t, ...T.callout) * (1 - env(t, ...T.calloutOut)) * (1 - veil(t)), cm);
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
  add(0.02, 'chime', 0.1); add(T.block[0], 'pen', 0.1, { dur: 0.5 }); add(T.hit, 'pttFail', 0.16); add(T.hit, 'fizz', 0.12);
  add(T.tower, 'land', 0.16); add(T.hears, 'ptt', 0.16); add(T.talks, 'relay', 0.16); add(T.heard, 'click', 0.12);
  add(T.off[0], 'offline', 0.12); add(T.range[0] + 0.2, 'bar', 0.1, { step: 3 }); add(T.cut, 'offline', 0.14);
  add(T.inOn, 'ptt', 0.14); add(T.outOn, 'relay', 0.14);
  add(T.callout[0], 'callout', 0.14); add(T.loud, 'thunk', 0.16); add(T.deaf, 'fizz', 0.12); add(T.deaf + 0.35, 'stamp', 0.12); add(T.rx, 'chime', 0.12);
  add(T.calloutOut[0], 'callout', 0.1); add(T.gmrs, 'pen', 0.1, { dur: 0.5 }); add(T.f467, 'click', 0.14); add(T.f462, 'click', 0.14);
  add(T.stream, 'ptt', 0.14); add(T.stream + 1.3, 'relay', 0.14); add(T.still, 'land', 0.14);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
