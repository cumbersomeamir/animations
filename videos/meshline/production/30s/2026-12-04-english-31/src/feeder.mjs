// Meshline production 30s, batch 2026-12-04-english-31: "How a train underground gets radio from a leaky cable".
// Same Transit-Map world as english-06..30 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). Leaky feeder / radiating cable: radio propagates
// poorly in tunnels, with attenuation linear in dB with distance and very large losses at bends (US Bureau of Mines
// contract report J0199048, 1980, sec. 2.1); a coaxial cable with slots cut in its sheath leaks RF "all along its
// length", picks up mobile transmissions and "acts as a very long antenna system" (same report, 1.3-1.4); RADIAFLEX
// RLK114-50CPR datasheet (RFS, rev E 2026): copper core, foam dielectric, copper outer conductor with groups of slots,
// jacket; "functions as a distributed antenna to provide communications in tunnels". Example: in US mines, the most
// common use of leaky feeder radio was traffic on underground railways, "continuous communications between rail
// vehicles and a dispatcher" (1980 report). No claim that Meshline uses leaky cables or any radio (CTA: listing facts).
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
// ------------------------------------------------------------------ side cutaway: a tunnel in rock, a dark train, a slotted (leaky) cable along the roof; a cable cross-section callout above
const TC = 19.6, TF = 24.6, CBY = 20.2, TR0 = 21.2, TR1 = 23.9;               // tunnel ceiling/floor, cable, train body top/bottom (cells)
const ANT = [10.6, TR0];                                                       // the train's roof antenna (front car)
const T = {
  dim: [0.7, 1.3], lit: [2.55, 2.95],
  fade: [4.7, 5.1], wave: [4.9, 7.9], bend: 6.8,
  callout: [8.65, 9.1], core: 9.3, foam: 9.55, slots: 10.0, shield: 10.6, jacket: 10.95, calloutOut: [11.75, 12.1],
  leak: 12.15, reply: 14.05,
  mines: 16.1, disp: 19.4,
  follow: 21.5,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const cable = t => K(t, [[0, { v: 1 }], [T.dim[0], { v: 1 }], [T.dim[1], { v: 0.12 }], [T.lit[0], { v: 0.12 }], [T.lit[1], { v: 1 }],
  [T.fade[0], { v: 1 }], [T.fade[1], { v: 0.1 }], [8.5, { v: 0.1 }], [9.0, { v: 0.6 }], [T.leak - 0.1, { v: 0.6 }], [T.leak + 0.3, { v: 1 }]]).v;   // how strongly the cable is fed
const scroll = t => K(t, [[0, { v: 0 }], [4.3, { v: 5.16 }, 'linear'], [5.3, { v: 5.56 }, 'out'], [12.0, { v: 5.56 }], [13.0, { v: 5.96 }, 'in'], [30, { v: 5.96 + 1.2 * 17 }, 'linear']]).v;   // tunnel slides past = the train moves right
const rxState = t => cable(t) > 0.5 ? 'signal' : t > T.fade[0] && t < 8.6 ? 'fading' : 'no signal';

// ------------------------------------------------------------------ camera (each key inside the sheet: left/right/top/bottom edges; train and cable centred, clear of the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 9.0, y: 21.7, z: 1.6 } : { x: 9.0, y: 21.2, z: 1.0 };
  return K(t, [
    [0, z0], [0.35, z0], [1.4, { x: 9.0, y: 21.6, z: 1.22 }], [4.2, { x: 9.0, y: 21.7, z: 1.18 }],   // hook: the cable is the antenna
    [4.8, { x: 9.0, y: 21.5, z: 1.0 }], [8.2, { x: 9.0, y: 21.6, z: 1.03 }],                        // radio fades fast in tunnels
    [8.9, { x: 9.0, y: 18.6, z: 1.1 }], [11.9, { x: 9.0, y: 18.5, z: 1.14 }],                       // cutaway: slots in the metal shield
    [12.5, { x: 9.0, y: 21.6, z: 1.15 }], [15.7, { x: 9.0, y: 21.7, z: 1.2 }],                      // leaks out, replies leak back in
    [16.3, { x: 9.0, y: 21.4, z: 1.02 }], [21.1, { x: 9.0, y: 21.5, z: 1.05 }],                     // US mine railways and dispatchers
    [21.7, { x: 9.0, y: 21.6, z: 1.15 }], [25.3, { x: 9.0, y: 21.7, z: 1.2 }],                      // payoff: an antenna that follows the train
    [26.2, { x: 9.0, y: 21.8, z: 1.0 }], [30, { x: 9.0, y: 21.9, z: 1.04 }],                        // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
const mod = (a, n) => ((a % n) + n) % n;
function rock(ctx, t, a) {                                                     // rock around the bore (texture slides with the tunnel)
  const s = scroll(t); ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, 10.5 * G, 0, TC * G); g.addColorStop(0, hexA('#1A2420', 0)); g.addColorStop(0.35, '#1A2420'); g.addColorStop(1, '#1D2824');
  ctx.fillStyle = g; ctx.fillRect(-1 * G, 10.5 * G, 20 * G, (TC - 10.5) * G);
  ctx.fillStyle = '#1D2824'; ctx.fillRect(-1 * G, TF * G, 20 * G, 4 * G);
  for (let i = 0; i < 420; i++) { const x = mod(hash(i * 2.3) * 24 - s, 24) - 3, y = i % 3 ? 12 + hash(i * 4.1) * (TC - 12.3) : TF + 0.3 + hash(i * 4.1) * 3.4; ctx.fillStyle = hexA(C.ink, 0.04 + 0.07 * hash(i * 6.7)); const r = (0.05 + 0.12 * hash(i * 8.3)) * G; ctx.fillRect(x * G, y * G, r * 1.6, r); }
  ctx.fillStyle = '#060908'; ctx.fillRect(-1 * G, TC * G, 20 * G, (TF - TC) * G);                                   // the bore
  ctx.strokeStyle = hexA(C.ink, 0.22); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-1 * G, TC * G); ctx.lineTo(19 * G, TC * G); ctx.moveTo(-1 * G, TF * G); ctx.lineTo(19 * G, TF * G); ctx.stroke();
  ctx.strokeStyle = hexA(C.ink, 0.06); ctx.lineWidth = 2; for (let k = -1; k < 8; k++) { const x = mod(k * 3 - s, 24) - 3; ctx.beginPath(); ctx.moveTo(x * G, TC * G); ctx.lineTo(x * G, TF * G); ctx.stroke(); }   // lining rings
  ctx.strokeStyle = hexA(C.ink, 0.3); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-1 * G, 24.4 * G); ctx.lineTo(19 * G, 24.4 * G); ctx.stroke();   // rail
  ctx.restore();
}
function train(ctx, t, a) {                                                   // dark train: two cars, faint windows, a roof antenna
  ctx.save(); ctx.globalAlpha *= a;
  for (const [x0, x1, nose] of [[1.4, 7.6, false], [7.9, 13.6, true]]) {
    ctx.fillStyle = 'rgba(0,0,0,0.6)'; roundRect(ctx, x0 * G + 6, TR0 * G + 8, (x1 - x0) * G, (TR1 - TR0) * G, 0.4 * G); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x0 * G, (TR0 + 0.3) * G); ctx.quadraticCurveTo(x0 * G, TR0 * G, (x0 + 0.3) * G, TR0 * G);
    if (nose) { ctx.lineTo((x1 - 1.0) * G, TR0 * G); ctx.quadraticCurveTo((x1 + 0.1) * G, TR0 * G, (x1 + 0.2) * G, (TR0 + 1.3) * G); ctx.lineTo((x1 + 0.2) * G, TR1 * G); }
    else { ctx.lineTo((x1 - 0.3) * G, TR0 * G); ctx.quadraticCurveTo(x1 * G, TR0 * G, x1 * G, (TR0 + 0.3) * G); ctx.lineTo(x1 * G, TR1 * G); }
    ctx.lineTo(x0 * G, TR1 * G); ctx.closePath(); ctx.fillStyle = '#0B0F0E'; ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.5); ctx.lineWidth = 3; ctx.stroke();
    for (let wx = x0 + 0.5; wx < x1 - (nose ? 1.4 : 0.9); wx += 1.15) { roundRect(ctx, wx * G, (TR0 + 0.45) * G, 0.8 * G, 0.75 * G, 0.12 * G); ctx.fillStyle = hexA(C.ink, 0.09); ctx.fill(); }
    if (nose) { ctx.beginPath(); ctx.moveTo((x1 - 0.9) * G, (TR0 + 0.4) * G); ctx.lineTo((x1 - 0.05) * G, (TR0 + 0.4) * G); ctx.lineTo((x1 + 0.12) * G, (TR0 + 1.15) * G); ctx.lineTo((x1 - 0.9) * G, (TR0 + 1.15) * G); ctx.closePath(); ctx.fillStyle = hexA(C.ink, 0.12); ctx.fill(); }
    ctx.fillStyle = hexA(C.ink, 0.25); for (const wx of [x0 + 0.9, x1 - 0.9]) { ctx.beginPath(); ctx.arc(wx * G, (TR1 + 0.2) * G, 0.22 * G, 0, TAU); ctx.fill(); }
  }
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.08 * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ANT[0] * G, ANT[1] * G); ctx.lineTo(ANT[0] * G, (ANT[1] - 0.45) * G); ctx.stroke();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ANT[0] * G, (ANT[1] - 0.5) * G, 0.09 * G, 0, TAU); ctx.fill();
  ctx.restore();
}
function cableLine(ctx, t, k, a) {                                            // the slotted cable along the roof: glow ∝ feed; slot groups slide with the tunnel
  if (a <= 0.01) return; const s = scroll(t), fz = 1 - env(t, 0.3, 1.0);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (const [w, al] of [[1.5 + 0.8 * fz, 0.07], [0.95 + 0.4 * fz, 0.13], [0.55, 0.25]]) { ctx.strokeStyle = hexA(C.blue, al * k); ctx.lineWidth = w * G; ctx.beginPath(); ctx.moveTo(-1 * G, CBY * G); ctx.lineTo(19 * G, CBY * G); ctx.stroke(); }
  ctx.strokeStyle = '#1C2622'; ctx.lineWidth = 0.34 * G; ctx.beginPath(); ctx.moveTo(-1 * G, CBY * G); ctx.lineTo(19 * G, CBY * G); ctx.stroke();
  ctx.strokeStyle = hexA(C.blueSoft, 0.35 + 0.65 * k); ctx.lineWidth = 0.2 * G; ctx.beginPath(); ctx.moveTo(-1 * G, CBY * G); ctx.lineTo(19 * G, CBY * G); ctx.stroke();
  for (let i = -2; i < 30; i++) { const x = mod(i * 0.9 - s, 27) - 4; for (let j = 0; j < 3; j++) { ctx.fillStyle = hexA(C.ink, 0.25 + 0.75 * k); ctx.fillRect((x + j * 0.14) * G, (CBY + 0.02) * G, 0.07 * G, 0.15 * G); } }   // slot groups (bottom side)
  ctx.restore();
}
function leakArcs(ctx, t, k, a) {                                             // signal leaking out of every slot group, all along the cable
  if (a * k <= 0.02) return; const s = scroll(t);
  const fz = 1 - env(t, 0.3, 1.0); ctx.save(); ctx.globalAlpha *= a; ctx.lineWidth = 3 + 2 * fz;
  for (let i = -2; i < 30; i++) {
    const x = mod(i * 0.9 - s, 27) - 4 + 0.14; if (x < -1 || x > 19) continue;
    const ph = mod(t * 0.9 + hash(i * 3.3), 1), r = 0.2 + 1.3 * ph;
    ctx.strokeStyle = hexA(C.blueSoft, 0.75 * k * (1 - ph)); ctx.beginPath(); ctx.arc(x * G, (CBY + 0.1) * G, r * G, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke();
  }
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function callout(ctx, t, a) {                                                 // cutaway of a radiating cable (layers after the RFS RADIAFLEX datasheet: copper core, foam, slotted copper shield, jacket)
  if (a <= 0.01) return; const cy = 14.25, sl = env(t, T.slots - 0.15, T.slots + 0.15);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = hexA(C.blueSoft, 0.5); ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]);                      // connectors to the cable in the tunnel
  ctx.beginPath(); ctx.moveTo(4.0 * G, 16.9 * G); ctx.lineTo(8.5 * G, CBY * G); ctx.moveTo(14.0 * G, 16.9 * G); ctx.lineTo(9.5 * G, CBY * G); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(9 * G, CBY * G, 0.62 * G, 0, TAU); ctx.stroke();
  roundRect(ctx, 1.5 * G, 11.4 * G, 15 * G, 5.5 * G, 0.35 * G); ctx.fillStyle = 'rgba(8,11,10,0.94)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.45); ctx.lineWidth = 3; ctx.stroke();
  const seg = (x0, x1, r, fill, stroke) => { roundRect(ctx, x0 * G, (cy - r) * G, (x1 - x0) * G, 2 * r * G, Math.min(r, 0.25) * G); ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); } };
  seg(2.6, 15.6, 0.42, C.ink);                                                                                 // copper core (corrugated tube)
  ctx.strokeStyle = hexA(C.bg, 0.45); ctx.lineWidth = 2; for (let x = 2.8; x < 5.6; x += 0.22) { ctx.beginPath(); ctx.moveTo(x * G, (cy - 0.4) * G); ctx.lineTo(x * G, (cy + 0.4) * G); ctx.stroke(); }
  seg(5.6, 15.6, 0.82, '#3A4440');                                                                             // foam dielectric
  ctx.fillStyle = hexA(C.ink, 0.25); for (let i = 0; i < 60; i++) { const x = 5.75 + hash(i * 1.7) * 2.5, y = cy - 0.7 + hash(i * 2.9) * 1.4; ctx.beginPath(); ctx.arc(x * G, y * G, 0.04 * G, 0, TAU); ctx.fill(); }
  seg(8.3, 15.6, 0.96, '#B9C0BC');                                                                             // slotted copper shield
  for (let x = 8.6; x < 11.4; x += 0.9) for (let j = 0; j < 3; j++) { const sx = x + j * 0.17; ctx.fillStyle = sl > 0 ? hexA(C.blue, 0.4 + 0.6 * sl) : '#141A18'; ctx.fillRect(sx * G, (cy + 0.25) * G, 0.09 * G, 0.6 * G);
    if (sl > 0) { const ph = mod(t * 1.1 + x * 0.37, 1); ctx.strokeStyle = hexA(C.blueSoft, sl * 0.8 * (1 - ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc((sx + 0.05) * G, (cy + 0.95) * G, (0.15 + 0.7 * ph) * G, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); } }
  seg(11.5, 15.6, 1.1, '#26302C', hexA(C.ink, 0.35));                                                          // jacket
  ctx.restore();
  label(ctx, 'copper core', 3.9, cy - 1.15, 0.5, C.ink, 'center', 'EBold', a * env(t, T.core, T.core + 0.25));
  label(ctx, 'foam', 6.95, cy - 1.3, 0.5, C.ink, 'center', 'EBold', a * env(t, T.foam, T.foam + 0.25));
  label(ctx, 'metal shield', 9.9, cy - 1.45, 0.5, C.ink, 'center', 'EBold', a * env(t, T.shield, T.shield + 0.25));
  label(ctx, 'jacket', 13.0, cy - 1.55, 0.5, C.ink, 'center', 'EBold', a * env(t, T.jacket, T.jacket + 0.25));
  tag(ctx, 'slots', 9.9, cy + 1.95, 0.5, C.blueSoft, a * sl);
  label(ctx, 'radiating cable, after a maker’s datasheet', 8.6, 11.85, 0.36, GREY, 'center', 'EBold', a);
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t) {
  const v = veil(t), fa = 1 - 0.65 * v, k = cable(t), st = rxState(t);
  rock(ctx, t, fa);
  { const g = ctx.createRadialGradient(9 * G, CBY * G, 0.3 * G, 9 * G, CBY * G, 7 * G); g.addColorStop(0, hexA(C.blue, 0.16 * k * (1 - v))); g.addColorStop(1, hexA(C.blue, 0)); ctx.fillStyle = g; ctx.fillRect(-1 * G, TC * G, 20 * G, (TF - TC) * G); }   // cable light in the bore
  // l2: radio from a station antenna at the tunnel mouth fades along the bore
  const wa = env(t, T.wave[0], T.wave[0] + 0.3) * (1 - env(t, 8.3, 8.6)) * (1 - v);
  if (wa > 0) { ctx.save(); ctx.globalAlpha *= wa; ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) { const ph = mod((t - T.wave[0]) * 0.55 + i / 6, 1), r = 0.4 + 15 * ph; ctx.strokeStyle = hexA(C.blueSoft, Math.exp(-r / 4.0)); ctx.lineWidth = 7 * Math.exp(-r / 8) + 2; ctx.beginPath(); ctx.arc(1.3 * G, 22.0 * G, r * G, -0.3 * Math.PI, 0.3 * Math.PI); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= wa; ctx.strokeStyle = C.ink; ctx.lineWidth = 0.09 * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1.3 * G, 23.0 * G); ctx.lineTo(1.3 * G, 21.4 * G); ctx.stroke(); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(1.3 * G, 21.35 * G, 0.12 * G, 0, TAU); ctx.fill(); ctx.restore();
    tag(ctx, 'radio from outside', 2.9, TC - 0.75, 0.48, C.ink, wa); }
  cableLine(ctx, t, k, fa);
  train(ctx, t, fa);
  leakArcs(ctx, t, k, fa * (1 - env(t, 8.4, 8.7) * (1 - env(t, 11.9, 12.2))));
  // replies: the train's antenna leaks back into the cable, and the message runs along it
  const ra = env(t, T.reply, T.reply + 0.2) * (1 - env(t, 15.6, 15.9) + env(t, T.disp - 0.2, T.disp) * (1 - env(t, 20.9, 21.2))) * (1 - v);
  if (ra > 0) { ctx.save(); ctx.globalAlpha *= ra; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) { const ph = mod(t * 1.2 + i / 3, 1); ctx.strokeStyle = hexA(C.ink, 0.8 * (1 - ph)); ctx.beginPath(); ctx.arc(ANT[0] * G, (ANT[1] - 0.5) * G, (0.15 + 0.7 * ph) * G, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    for (let i = 0; i < 3; i++) { const x = ANT[0] - mod(t * 4 + i * 3.4, 11); envelope(ctx, x * G, (CBY - 0.55) * G, 0.42 * G, clamp((ANT[0] - x) / 0.6) * clamp(x - 0.2)); }
    ctx.restore(); }
  // receive state at the train antenna
  const sa = (1 - env(t, 8.4, 8.7) * (1 - env(t, 12.0, 12.3))) * (1 - env(t, T.mines - 0.3, T.mines) * (1 - env(t, T.follow - 0.2, T.follow))) * env(t, 0.5, 0.8) * (1 - v);
  tag(ctx, st === 'signal' ? 'signal ✓' : st === 'fading' ? 'fading' : 'no signal', ANT[0] + 0.15, TR0 + 1.55, 0.5, st === 'signal' ? C.blueSoft : C.coral, sa);
  // l3: cutaway
  callout(ctx, t, env(t, ...T.callout) * (1 - env(t, ...T.calloutOut)) * (1 - v));
  // l5: US mine railway, dispatcher at the far end of the cable
  const ma = env(t, T.mines, T.mines + 0.3) * (1 - env(t, 21.0, 21.3)) * (1 - v);
  tag(ctx, 'US mine railway (1980 study)', 7.6, TC - 0.75, 0.5, C.ink, ma);
  tag(ctx, '← dispatcher', 2.3, CBY + 1.0, 0.48, C.blueSoft, ma * env(t, T.disp - 0.3, T.disp));
  // l6: the antenna follows the train
  const fo = env(t, T.follow, T.follow + 0.3) * (1 - v);
  tag(ctx, 'the cable is the antenna', 9.0, TC - 0.75, 0.52, C.blueSoft, fo);
}

// ------------------------------------------------------------------ screen-space instrument: signal along the tunnel (no cable vs leaky cable), left of the right-side controls
function drawInstrument(ctx, t) {
  const A = env(t, T.wave[0] - 0.2, T.wave[0] + 0.1) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('signal along the tunnel', 132, 1450);
  ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText('illustrative', 830, 1450);                                 // the graph is a sketch; the 1980 study is cited by the scene tag, not here
  const X0 = 132, X1 = 620, Y0 = 1478, Y1 = 1556, yOf = l => lerp(Y1, Y0, l);
  ctx.strokeStyle = hexA(C.ink, 0.15); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X0, Y1); ctx.lineTo(X1, Y1); ctx.stroke();
  const pb = clamp((t - T.wave[0]) / 2.6);
  if (pb > 0) { ctx.strokeStyle = C.coral; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath(); const n = 60;
    for (let i = 0; i <= n * pb; i++) { const x = i / n, l = x < 0.62 ? 0.95 - 0.55 * x / 0.62 : 0.06; const px = lerp(X0, X1, x); i ? ctx.lineTo(px, yOf(l)) : ctx.moveTo(px, yOf(l)); } ctx.stroke();
    ctx.font = '22px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = C.coral; if (t > T.bend) { ctx.fillText('bend', lerp(X0, X1, 0.64), yOf(0.32)); ctx.fillText('no cable', lerp(X0, X1, 0.05), yOf(0.62)); } }
  const pc = clamp((t - T.leak) / 1.4);
  if (pc > 0) { ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 5; ctx.beginPath(); const n = 60;
    for (let i = 0; i <= n * pc; i++) { const x = i / n, l = 0.86 + 0.03 * Math.sin(x * 40 + t * 3); const px = lerp(X0, X1, x); i ? ctx.lineTo(px, yOf(l)) : ctx.moveTo(px, yOf(l)); } ctx.stroke(); }
  ctx.textAlign = 'right'; ctx.font = '30px EBold';
  const word = pc > 0.3 ? ['leaky cable', C.blueSoft] : pb > 0 ? ['fades fast', C.coral] : ['', GREY];
  ctx.fillStyle = word[1]; ctx.fillText(word[0], 830, 1520);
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
// candidate A "THE CABLE IS / AN ANTENNA" (close: lit cable over the dark train) vs B "IT LEAKS / ON PURPOSE" (wide: the whole lit cable)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['THE CABLE IS', 'AN ANTENNA'] : ['IT LEAKS', 'ON PURPOSE'];
  let sz = big ? 168 : 104; ctx.font = `${sz}px EDisplay`;                   // fit the wider line inside x 100–900
  const wmax = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width); if (wmax > 790) sz = Math.floor(sz * 790 / wmax);
  const line = (s, y, col) => { ctx.font = `${sz}px EDisplay`; ctx.lineWidth = big ? 22 : 16; ctx.strokeStyle = 'rgba(8,11,10,0.95)'; ctx.strokeText(s, 500, y); ctx.fillStyle = col; ctx.fillText(s, 500, y); };
  if (big) { line(l1, 330, C.ink); line(l2, 330 + sz * 1.02, C.blueSoft); }
  else { line(l1, 366, C.ink); line(l2, 366 + Math.max(84, sz * 0.9), C.blueSoft); }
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
  add(0.02, 'chime', 0.1); add(T.dim[0], 'offline', 0.13); add(T.lit[0], 'sweep', 0.14, { dur: 0.4 }); add(T.lit[1], 'land', 0.16);
  add(T.fade[0], 'offline', 0.12); add(T.wave[0], 'sweep', 0.12, { dur: 1.2 }); add(T.bend, 'fizz', 0.16);
  add(T.callout[0], 'pen', 0.12, { dur: 0.6 }); [T.core, T.foam, T.shield, T.jacket].forEach(x => add(x, 'click', 0.1)); add(T.slots, 'chime', 0.14);
  add(T.leak, 'sweep', 0.14, { dur: 0.8 }); add(T.reply, 'click', 0.14); add(T.reply + 0.5, 'tick', 0.1);
  add(T.mines, 'pen', 0.1, { dur: 0.5 }); add(T.disp, 'click', 0.14); add(T.follow, 'land', 0.16); add(23.0, 'chime', 0.14);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
