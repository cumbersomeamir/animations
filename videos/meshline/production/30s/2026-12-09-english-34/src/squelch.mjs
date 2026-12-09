// Meshline production 30s, batch 2026-12-09-english-34: "Why squelch makes weak calls disappear".
// Same Transit-Map world as english-06..33 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). History: squelch was never a topic (batch 02 only used
// a squelch burst as a sound effect); english-30 covered noise bandwidth, english-25 coding gain, so the angle here is the
// receive threshold itself. ATIS Telecom Glossary (from NTIA): squelch is "A circuit function that acts to suppress the
// audio output of a receiver"; it "is activated in the absence of a sufficiently strong desired input signal, in order to
// exclude undesired lower-power input signals". Radio owner's manuals (Garmin Rino 750, VHF 315, VHF 115/215, Signal VHF):
// squelch filters out background noise; "When you increase the squelch level, fewer weak background signals are heard";
// "weak VHF signals that might not break squelch"; set it by turning down "until you hear audio", then up "until there
// is no background noise". Levels on the meter are illustrative. No claim that Meshline uses squelch or any radio.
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
// ------------------------------------------------------------------ map: a near friend and a far friend call your radio; a signal-level meter shows the squelch threshold
const YOU = [5.2, 22.6], KY = 1.7;                                             // your radio (bottom centre, scale)
const YT = [YOU[0] + 0.23 * KY, YOU[1] - 1.95 * KY];                           // your antenna tip
const SPK = [YOU[0] - 1.25, 21.15];                                            // speaker (sound comes out to the left)
const NF = [2.9, 13.6], FF = [12.9, 12.9];                                     // near friend, far friend (radio bottoms)
const R_NF = [[NF[0], NF[1] + 0.1], [NF[0], 16.4], [YT[0], 16.4 + YT[0] - NF[0]], [YT[0], YT[1] + 0.1]];
const R_FF = [[FF[0] - 0.35, FF[1] - 0.5], [7.8, FF[1] - 0.5], [YT[0], FF[1] - 0.5 + 7.8 - YT[0]], [YT[0], YT[1] + 0.1]];
const MX = 10.0, MTOP = 14.6, MBOT = 23.4, MW = 1.3;                           // meter (world cells)
const lvlY = f => MBOT - f * (MBOT - MTOP);
const LV = { strong: 0.82, faint: 0.36 };
const CALLS = [                                                                // [token leaves, level rises, level falls, who, amplitude]
  { go: 0.45, t0: 1.55, t1: 3.8, who: 'far', A: LV.faint },
  { go: 6.85, t0: 7.4, t1: 9.3, who: 'near', A: LV.strong },
  { go: 13.95, t0: 14.65, t1: 16.45, who: 'far', A: LV.faint },
  { go: 19.0, t0: 19.7, t1: 21.0, who: 'far', A: LV.faint },
];
const T = {                                                                    // beats on the ASR word times of the narration
  fzOut: [0.35, 0.6], noSound: 2.67, squelch: 4.63, muted: 5.67, strong: 7.43, cross: 8.17, thr: 8.63,
  hiss: 11.35, between: 11.73, high: 13.69, vanish: 15.17, lower: 17.3, faint: 18.1, breaks: 19.86,
  down: 21.45, hearHiss: 22.45, up: 23.35, stops: 24.31,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const fz = t => 1 - env(t, ...T.fzOut);
const mod = (a, n) => ((a % n) + n) % n;
const hissLvl = t => 0.11 + 0.034 * (0.5 * Math.sin(t * 23.1) + 0.3 * Math.sin(t * 37.7 + 1) + 0.2 * Math.sin(t * 61.3 + 2));   // ~0.077..0.144
function callLvl(t) {                                                          // the strongest call arriving now, 0 if none
  let v = 0, who = null;
  for (const c of CALLS) { const k = env(t, c.t0, c.t0 + 0.22) * (1 - env(t, c.t1 - 0.22, c.t1)); if (k > 0 && c.A * k > v) { v = c.A * k * (1 + 0.03 * Math.sin(t * 17)); who = c.who; } }
  return { v, who };
}
const level = t => (fz(t) > 0.5 ? LV.faint : Math.max(hissLvl(t), callLvl(t).v));
const thr = t => fz(t) > 0.5 ? 0.48 : K(t, [[0, { v: 0.48 }], [T.high - 0.05, { v: 0.48 }], [T.high + 0.5, { v: 0.62 }], [T.lower, { v: 0.62 }], [T.lower + 0.7, { v: 0.27 }],
  [T.down, { v: 0.27 }], [T.hearHiss + 0.05, { v: 0.075 }], [T.up, { v: 0.075 }], [T.stops - 0.1, { v: 0.19 }], [30, { v: 0.19 }]]).v;
function heard(t) {                                                            // what the speaker plays: 'voice' | 'hiss' | 'muted' (call below threshold) | 'quiet'
  if (fz(t) > 0.5) return 'muted';
  const c = callLvl(t), L = level(t), th = thr(t);
  if (c.v > 0.2) return c.v > th ? 'voice' : 'muted';
  return L > th ? 'hiss' : 'quiet';
}

// ------------------------------------------------------------------ camera (each key inside the sheet; tags left of x ≈ 880, above the readout)
function cam(t) {
  const z0 = FZ === 'A' ? { x: 7.2, y: 19.3, z: 1.35 } : { x: 5.6, y: 21.0, z: 2.2 };
  return K(t, [
    [0, z0], [0.35, z0], [1.25, { x: 9, y: 18.4, z: 1.0 }], [3.9, { x: 9, y: 18.5, z: 1.04 }],   // hook: the far friend's faint call arrives silently
    [5.0, { x: 9.2, y: 19.0, z: 1.08 }], [9.4, { x: 9.2, y: 19.05, z: 1.11 }],                    // squelch: muted until strong enough
    [10.3, { x: 9.4, y: 20.0, z: 1.3 }], [12.8, { x: 9.4, y: 20.1, z: 1.34 }],                   // the hiss between calls stays muted
    [13.6, { x: 9, y: 18.6, z: 1.04 }], [16.7, { x: 9, y: 18.7, z: 1.07 }],                      // too high: the weak call vanishes
    [17.5, { x: 8.9, y: 18.9, z: 1.06 }], [21.0, { x: 8.9, y: 19.0, z: 1.09 }],                  // lower: it breaks through
    [21.6, { x: 8.55, y: 19.9, z: 1.25 }], [25.2, { x: 8.55, y: 20.0, z: 1.29 }],                  // down until hiss, up until it stops
    [26.2, { x: 9, y: 19.0, z: 1.0 }], [30, { x: 9, y: 19.1, z: 1.03 }],                         // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function streets(ctx, a) {                                                     // faint transit lines (map texture)
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const lines = [[[-1, 9.6], [6.2, 9.6], [8.6, 12.0], [19, 12.0]], [[1.4, 8], [1.4, 18.6], [-1, 21]], [[19, 17.2], [14.2, 17.2], [13.2, 18.2], [13.2, 28]], [[-1, 25.0], [7.4, 25.0], [9.0, 26.6], [19, 26.6]]];
  for (const L of lines) { ctx.beginPath(); L.forEach((p, k) => k ? ctx.lineTo(p[0] * G, p[1] * G) : ctx.moveTo(p[0] * G, p[1] * G)); ctx.strokeStyle = hexA(C.ink, 0.07); ctx.lineWidth = 0.16 * G; ctx.stroke(); }
  for (let i = 0; i < 24; i++) { const x = 0.6 + hash(i * 2.9) * 16.8, y = 8 + hash(i * 4.7) * 20, w = 0.5 + hash(i * 6.1) * 0.9; ctx.fillStyle = hexA(C.ink, 0.035); roundRect(ctx, x * G, y * G, w * G, w * 0.7 * G, 4); ctx.fill(); }
  ctx.restore();
}
function radioK(ctx, base, k, a, talking = 0, t = 0) {                         // a generic hand-held radio (no brand), scaled
  if (a <= 0.01) return; const [x, y] = base, w = 0.75 * k, h = 1.25 * k;
  ctx.save(); ctx.globalAlpha *= a;
  if (talking > 0) { for (let i = 0; i < 2; i++) { const ph = mod(t * 1.6 + i / 2, 1); ctx.strokeStyle = hexA(C.blueSoft, talking * (1 - ph) * 0.8); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x * G, (y - h / 2) * G, (0.45 + 0.55 * ph) * k * G, 0, TAU); ctx.stroke(); } }
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, (x - w / 2) * G + 4, (y - h) * G + 6, w * G, h * G, 0.1 * k * G); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.07 * k * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo((x + 0.23 * k) * G, (y - h) * G); ctx.lineTo((x + 0.23 * k) * G, (y - h - 0.7 * k) * G); ctx.stroke();
  ctx.fillStyle = '#0D1311'; roundRect(ctx, (x - w / 2) * G, (y - h) * G, w * G, h * G, 0.1 * k * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.75); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = hexA(C.blueSoft, 0.3 + 0.5 * talking); roundRect(ctx, (x - 0.24 * k) * G, (y - h + 0.18 * k) * G, 0.48 * k * G, 0.3 * k * G, 0.05 * k * G); ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; for (let j = 0; j < 3; j++) { const yy = y - h + (0.68 + j * 0.15) * k; ctx.beginPath(); ctx.moveTo((x - 0.22 * k) * G, yy * G); ctx.lineTo((x + 0.22 * k) * G, yy * G); ctx.stroke(); }
  ctx.restore();
}
function voiceToken(ctx, x, y, s, a, col = C.blue) {                           // a short burst of speech (three bars)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x - s / 2 + 3, y - s * 0.32 + 4, s, s * 0.64, s * 0.3); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x - s / 2, y - s * 0.32, s, s * 0.64, s * 0.3); ctx.fill();
  ctx.fillStyle = col; for (const [dx, hh] of [[-0.22, 0.2], [0, 0.36], [0.22, 0.26]]) ctx.fillRect(x + dx * s - s * 0.05, y - hh * s / 2, s * 0.1, hh * s);
  ctx.restore();
}
function tag(ctx, txt, x, y, size, col, a) {                                  // a label on a dark plate (legible over glow)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size * G}px EBold`; const w = ctx.measureText(txt).width + 0.5 * G, h = size * G * 1.45;
  roundRect(ctx, x * G - w / 2, y * G - h / 2, w, h, h / 2.4); ctx.fillStyle = 'rgba(8,11,10,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(col, 0.45); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x * G, y * G + 1); ctx.restore();
}
function speaker(ctx, t, a) {                                                  // speaker glyph + what comes out of it
  if (a <= 0.01) return; const [x, y] = SPK, st = heard(t), F = fz(t);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.moveTo((x + 0.42) * G + 3, (y - 0.5) * G + 5); ctx.lineTo((x + 0.42) * G + 3, (y + 0.5) * G + 5); ctx.lineTo((x + 0.12) * G + 3, (y + 0.24) * G + 5); ctx.lineTo((x - 0.12) * G + 3, (y + 0.24) * G + 5); ctx.lineTo((x - 0.12) * G + 3, (y - 0.24) * G + 5); ctx.lineTo((x + 0.12) * G + 3, (y - 0.24) * G + 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo((x + 0.42) * G, (y - 0.5) * G); ctx.lineTo((x + 0.42) * G, (y + 0.5) * G); ctx.lineTo((x + 0.12) * G, (y + 0.24) * G); ctx.lineTo((x - 0.12) * G, (y + 0.24) * G); ctx.lineTo((x - 0.12) * G, (y - 0.24) * G); ctx.lineTo((x + 0.12) * G, (y - 0.24) * G); ctx.closePath(); ctx.fill();
  ctx.lineCap = 'round';
  if (st === 'voice') for (let i = 0; i < 3; i++) { const ph = mod(t * 1.8 + i / 3, 1); ctx.strokeStyle = hexA(C.blue, 1 - ph); ctx.lineWidth = 0.11 * G; ctx.beginPath(); ctx.arc((x - 0.2) * G, y * G, (0.35 + 0.9 * ph) * G, 0.72 * Math.PI, 1.28 * Math.PI); ctx.stroke(); }
  if (st === 'hiss') { ctx.strokeStyle = hexA(GREY, 0.85); ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const r = 0.45 + i * 0.32; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const an = 0.74 * Math.PI + k / 12 * 0.52 * Math.PI, rr = r + (hash(k * 3.1 + i + Math.floor(t * 18)) - 0.5) * 0.14; const px = (x - 0.2 + Math.cos(an) * rr) * G, py = (y + Math.sin(an) * rr) * G; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } }
  ctx.restore();
  if (st === 'muted') cross(ctx, [x - 0.75, y], 0.3 + 0.12 * F, a);
}
function meter(ctx, t, a) {                                                    // the receive-strength meter with the squelch line
  if (a <= 0.01) return; const L = level(t), th = thr(t), st = heard(t), F = fz(t), c = callLvl(t);
  ctx.save(); ctx.globalAlpha *= a;
  const x0 = MX - MW / 2;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x0 * G + 5, MTOP * G + 7, MW * G, (MBOT - MTOP) * G, 0.3 * G); ctx.fill();
  ctx.fillStyle = '#0B100E'; roundRect(ctx, x0 * G, MTOP * G, MW * G, (MBOT - MTOP) * G, 0.3 * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.6); ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = hexA(C.ink, 0.15); ctx.lineWidth = 2; for (let k = 1; k < 10; k++) { const y = lvlY(k / 10); ctx.beginPath(); ctx.moveTo((x0 + 0.12) * G, y * G); ctx.lineTo((x0 + 0.32) * G, y * G); ctx.stroke(); }
  // fill: blue when the speaker plays it, coral when a call is held back, grey for hiss
  const col = st === 'voice' ? C.blue : st === 'muted' ? C.coral : GREY;
  const yT = lvlY(L);
  ctx.save(); roundRect(ctx, (x0 + 0.16) * G, MTOP * G, (MW - 0.32) * G, (MBOT - MTOP - 0.14) * G, 0.2 * G); ctx.clip();
  const gr = ctx.createLinearGradient(0, yT * G, 0, MBOT * G); gr.addColorStop(0, hexA(col, 0.95)); gr.addColorStop(1, hexA(col, 0.45)); ctx.fillStyle = gr; ctx.fillRect((x0 + 0.16) * G, yT * G, (MW - 0.32) * G, (MBOT - yT) * G);
  ctx.restore();
  if (st !== 'quiet') { const g = ctx.createRadialGradient(MX * G, yT * G, 0, MX * G, yT * G, 1.1 * G); g.addColorStop(0, hexA(col, 0.4)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(MX * G, yT * G, 1.1 * G, 0, TAU); ctx.fill(); }
  // the squelch threshold line + knob (left)
  const yh = lvlY(th), glow = 0.6 + 0.4 * Math.max(F, env(t, T.squelch, T.squelch + 0.2) * (1 - env(t, T.squelch + 1.2, T.squelch + 1.6)), env(t, T.thr, T.thr + 0.2) * (1 - env(t, T.thr + 0.8, T.thr + 1.2)));
  ctx.strokeStyle = hexA(C.blueSoft, 0.35 * glow); ctx.lineWidth = 0.26 * G; ctx.beginPath(); ctx.moveTo((x0 - 0.9) * G, yh * G); ctx.lineTo((x0 + MW + 0.3) * G, yh * G); ctx.stroke();
  ctx.setLineDash([16, 10]); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 0.1 * G; ctx.beginPath(); ctx.moveTo((x0 - 0.9) * G, yh * G); ctx.lineTo((x0 + MW + 0.3) * G, yh * G); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = C.ink; ctx.strokeStyle = C.blue; ctx.lineWidth = 0.07 * G; ctx.beginPath(); ctx.arc((x0 - 0.95) * G, yh * G, 0.2 * G, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.restore();
  label(ctx, 'signal strength', MX, MTOP - 0.5, 0.42, GREY, 'center', 'EBold', a);
  tag(ctx, st === 'muted' && c.v > 0.2 ? 'squelch: closed' : 'squelch', x0 - 2.35, yh, 0.44, st === 'muted' && c.v > 0.2 ? C.coral : C.blueSoft, a * Math.max(F, env(t, T.squelch, T.squelch + 0.25)));
  // level names on the right
  label(ctx, 'strong call', x0 + MW + 0.3, lvlY(LV.strong), 0.4, C.blue, 'left', 'EBold', a * env(t, T.strong, T.strong + 0.3));
  label(ctx, 'faint call', x0 + MW + 0.3, lvlY(LV.faint), 0.4, C.coral, 'left', 'EBold', a * Math.max(F, env(t, 1.6, 1.9)));
  label(ctx, 'hiss', x0 + MW + 0.3, lvlY(0.11), 0.4, GREY, 'left', 'EBold', a * env(t, T.hiss, T.hiss + 0.3));
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t, cm) {
  const v = veil(t), fa = 1 - 0.65 * v, F = fz(t);
  const cv = env(t, 0.9, 1.35) * (1 - env(t, 9.6, 10.2) * (1 - env(t, 12.9, 13.4))) * (1 - env(t, 21.0, 21.5));   // callers: hidden in frame zero and in the two meter close-ups
  streets(ctx, fa);
  // routes: the near friend's is short and bright; the far friend's is long and faint
  const nTalk = CALLS.filter(c => c.who === 'near').reduce((m, c) => Math.max(m, env(t, c.go - 0.2, c.go) * (1 - env(t, c.t1 - 0.3, c.t1))), 0);
  const fTalk = Math.max(F, CALLS.filter(c => c.who === 'far').reduce((m, c) => Math.max(m, env(t, c.go - 0.2, c.go) * (1 - env(t, c.t1 - 0.3, c.t1))), 0));
  ctx.save(); ctx.globalAlpha *= (0.25 + 0.6 * nTalk) * fa * cv; strokePath(ctx, R_NF, len(R_NF), 0.11 * G, C.blue, true); ctx.restore();
  ctx.save(); ctx.globalAlpha *= (0.22 + 0.45 * fTalk) * fa * cv; strokePath(ctx, R_FF, len(R_FF), 0.06 * G, C.blueSoft, false, [10, 12]); ctx.restore();
  // voice tokens riding the routes
  for (const c of CALLS) { const P = c.who === 'near' ? R_NF : R_FF, Lr = len(P), sp = Lr / (c.t0 - c.go);
    for (let k = 0; k < 6; k++) { const s0 = c.go + k * 0.28; if (s0 > c.t1 - 0.6) break; const d = (t - s0) * sp; if (d < 0 || d > Lr) continue; const p = at(P, d);
      voiceToken(ctx, p[0] * G, (p[1] - 0.4) * G, (c.who === 'near' ? 0.6 : 0.42) * G, (c.who === 'near' ? 1 : 0.6) * fa * (1 - v) * clamp(d / 0.6) * clamp((Lr - d) / 0.5), c.who === 'near' ? C.blue : C.blueSoft); } }
  if (F > 0.01) { const P2 = R_FF.slice(2); ctx.save(); ctx.globalAlpha *= F * 0.7; strokePath(ctx, P2, len(P2), 0.07 * G, C.blueSoft, false, [10, 12]); ctx.restore(); const p = at(P2, len(P2) - 1.3); voiceToken(ctx, p[0] * G, (p[1] - 0.4) * G, 0.55 * G, F * 0.9, C.blueSoft); }
  // vanish: the held-back faint call fizzles at your antenna (l4)
  fizz(ctx, [YT[0], YT[1] - 0.2], t, T.vanish);
  radioK(ctx, [NF[0], NF[1]], 1.0, fa * cv, nTalk * (1 - v), t);
  radioK(ctx, [FF[0], FF[1]], 0.8, fa * 0.9 * cv, fTalk * (1 - v) * 0.7, t);
  label(ctx, 'near friend', NF[0] + 0.65, NF[1] - 0.62, 0.4, GREY, 'left', 'EBold', fa * (1 - v) * cv);
  label(ctx, 'far friend', FF[0], FF[1] + 0.45, 0.4, GREY, 'center', 'EBold', fa * (1 - v) * cv);
  radioK(ctx, YOU, KY, fa, 0, t);
  label(ctx, 'you', YOU[0], YOU[1] + 0.55, 0.44, GREY, 'center', 'EBold', fa * (1 - v));
  speaker(ctx, t, fa * (1 - 0.6 * v));
  meter(ctx, t, fa * (1 - 0.5 * v) * (FZ === 'B' ? env(t, 0.7, 1.1) : 1));                   // candidate B's close-up leaves the meter for the story
  // state tags at the speaker
  const st = heard(t), pa = (1 - v);
  tag(ctx, 'no sound', SPK[0] - 0.1, SPK[1] - 1.05, 0.44, C.coral, Math.max(env(t, T.noSound, T.noSound + 0.25) * (1 - env(t, 4.3, 4.6)), env(t, T.vanish, T.vanish + 0.25) * (1 - env(t, 16.6, 16.9))) * pa);
  tag(ctx, 'heard ✓', SPK[0] - 0.1, SPK[1] - 1.05, 0.44, C.blueSoft, Math.max(env(t, T.strong + 0.1, T.strong + 0.35) * (1 - env(t, 9.2, 9.5)), env(t, T.breaks, T.breaks + 0.25) * (1 - env(t, 20.9, 21.2))) * pa);
  tag(ctx, 'hiss', SPK[0] - 0.1, SPK[1] - 1.05, 0.44, GREY, (st === 'hiss' && t > 21 ? 1 : 0) * env(t, T.hearHiss - 0.3, T.hearHiss) * pa);
  tag(ctx, 'set: just above hiss ✓', MX - 1.6, lvlY(thr(t)) - 0.9, 0.42, C.blueSoft, env(t, T.stops, T.stops + 0.25) * (1 - env(t, T.cta - 0.4, T.cta)) * pa);
  tag(ctx, 'too high', MX - 2.35, lvlY(thr(t)) - 0.75, 0.42, C.coral, env(t, T.high + 0.2, T.high + 0.45) * (1 - env(t, T.lower, T.lower + 0.3)) * pa);
  tag(ctx, 'muted', SPK[0] - 0.1, SPK[1] - 1.05, 0.44, GREY, env(t, T.muted - 0.1, T.muted + 0.15) * (1 - env(t, CALLS[1].t0 - 0.2, CALLS[1].t0)) * pa);
  tag(ctx, 'hiss: muted ✓', MX - 2.5, lvlY(0.11), 0.44, C.blueSoft, env(t, T.between, T.between + 0.25) * (1 - env(t, 12.9, 13.2)) * pa);
  tag(ctx, 'call arrives', YT[0] + 1.55, YT[1] - 0.1, 0.4, C.blueSoft, env(t, 1.45, 1.7) * (1 - env(t, 3.9, 4.2)) * pa);
}

// ------------------------------------------------------------------ screen-space instrument: what the speaker plays (left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, 4.4, 4.75) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle';
  ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'left'; ctx.fillText('what you hear', 132, 1450);
  const src = t < 12.9 ? 'squelch defined: ATIS / NTIA' : 'setting: radio owner’s manuals';
  ctx.textAlign = 'right'; ctx.font = '22px ESemi'; ctx.fillText(src, 830, 1450);
  // row 1: squelch setting (slider)
  const th = thr(t), word = th > 0.55 ? 'too high' : th > 0.42 ? 'high' : th > 0.22 ? 'lower' : th > 0.15 ? 'just above hiss' : 'below hiss';
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = C.blueSoft; ctx.fillText('squelch', 132, 1494);
  ctx.strokeStyle = hexA(C.ink, 0.15); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, 1494); ctx.lineTo(560, 1494); ctx.stroke();
  const kx = 300 + 260 * clamp(th / 0.7); ctx.strokeStyle = hexA(C.blueSoft, 0.8); ctx.beginPath(); ctx.moveTo(300, 1494); ctx.lineTo(kx, 1494); ctx.stroke();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(kx, 1494, 11, 0, TAU); ctx.fill();
  ctx.textAlign = 'right'; ctx.font = '26px EBold'; ctx.fillStyle = th > 0.55 ? C.coral : C.blueSoft; ctx.fillText(word, 830, 1494);
  // row 2: what the speaker plays
  const st = heard(t), c = callLvl(t), who = c.who === 'near' ? 'near friend' : 'far friend';
  const [txt, col] = st === 'voice' ? [`${who} ✓`, C.blue] : st === 'muted' ? ['nothing (call held back)', C.coral] : st === 'hiss' ? ['hiss', GREY] : ['silence', GREY];
  ctx.font = '28px EBold'; ctx.textAlign = 'left'; ctx.fillStyle = GREY; ctx.fillText('speaker', 132, 1542);
  ctx.textAlign = 'right'; ctx.font = '26px EBold'; ctx.fillStyle = col; ctx.fillText(txt, 830, 1542);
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
// candidate A "SILENCED BY / SQUELCH" (radio + meter: the faint call's level held just under the lit squelch line)
// vs B "HEARD / NOTHING?" (close: your radio with a crossed-out speaker while the faint call arrives)
function drawTitle(ctx, a, big = false) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const [l1, l2] = FZ === 'A' ? ['SILENCED BY', 'SQUELCH'] : ['HEARD', 'NOTHING?'];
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
  add(0.02, 'chime', 0.1); add(CALLS[0].go, 'ptt', 0.05); add(CALLS[0].t0, 'stop', 0.08); add(T.noSound, 'thunk', 0.1);
  add(T.squelch + 0.05, 'land', 0.08); add(CALLS[1].go, 'ptt', 0.12); add(CALLS[1].t0, 'relay', 0.12); add(CALLS[1].t1 - 0.05, 'tail', 0.06);
  add(T.hiss, 'tick', 0.1); add(T.high, 'sweep', 0.07, { dur: 0.5 }); add(CALLS[2].go, 'ptt', 0.05); add(T.vanish, 'fizz', 0.1);
  add(T.lower, 'sweep', 0.07, { dur: 0.7 }); add(CALLS[3].go, 'ptt', 0.06); add(T.breaks, 'relay', 0.12); add(CALLS[3].t1 - 0.05, 'tail', 0.05);
  add(T.down, 'sweep', 0.05, { dur: 1.0 }); add(22.1, 'hiss', 0.035, { dur: 1.95 }); add(T.stops, 'click', 0.12);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
