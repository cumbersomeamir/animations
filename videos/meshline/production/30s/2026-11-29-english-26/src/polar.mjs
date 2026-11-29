// Meshline production 30s, batch 2026-11-29-english-26: "Why a sideways antenna can make someone harder to hear".
// Same Transit-Map world as english-06..25 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). Polarization: the wave's electric field points one
// way, set by the transmitting antenna; a linear receive antenna catches cos^2 of the misalignment plus a small leak set by
// its imperfect polarization purity (ITU-R S.736-3 eq. 1); indoors, reflection and diffraction scatter energy into the
// orthogonal polarization, which helps randomly oriented portable radios (ITU-R P.1238-13 §5.1.2, §5.3; XPR ~4-8 dB).
// The leak and the reflected share are illustrative. No Meshline antenna, range or radio claims (listing facts only).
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
// ------------------------------------------------------------------ the wave comes toward us: a far transmitter (small, upper left) and a near receiver (big, foreground)
const F = [5.4, 13.6], N = [9.4, 20.0], ROD = 3.2, D2R = Math.PI / 180;
const W_REFL = [13.4, 15.6];                                                  // where a reflected path bounces (indoors beat)
const T = {
  why: 3.6, barely: 2.6,
  wiggle: 5.3, setBy: 6.66,
  align: [8.5, 9.4], full: 9.9, to45: [10.75, 11.55], half: 12.2,
  to90: [13.5, 14.3], leak: 14.9,
  room: [16.9, 17.6], refl: 17.8, some: 20.5,
  turn: [23.6, 24.5], better: 24.5,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
// receiver angle from vertical (degrees): crossed in the hook, aligned, 45°, crossed again, crossed indoors, then turned
function rxAngle(t) {
  const segs = [[0, 90], [T.align[0], 90], [T.align[1], 0], [T.to45[0], 0], [T.to45[1], 45], [T.to90[0], 45], [T.to90[1], 90], [T.turn[0], 90], [T.turn[1], 20]];
  for (let i = 1; i < segs.length; i++) if (t <= segs[i][0]) { const [t0, a0] = segs[i - 1], [t1, a1] = segs[i]; return lerp(a0, a1, ease.inOut(inv(t0, t1, t))); }
  return 20;
}
// what fraction is caught (illustrative model): cos² of the misalignment plus a small antenna leak; indoors, part arrives twisted 45° by reflections
const LEAK = 0.03, R_IN = 0.45;
const indoor = t => env(t, T.refl, T.refl + 1.2) * (1 - veil(t));
const caughtOpen = phi => Math.cos(phi * D2R) ** 2 + LEAK * Math.sin(phi * D2R) ** 2;
const caught = t => { const p = rxAngle(t), r = R_IN * indoor(t); return (1 - r) * caughtOpen(p) + r * Math.cos((p - 45) * D2R) ** 2; };
// words are derived from the same value the bar shows (blank while the antenna is between states)
function stateOf(t) {
  const c = caught(t);
  if (t >= T.room[0]) return t < T.turn[0] ? (c < 0.4 ? ['hears some', 'some'] : ['', '']) : (c > 0.7 ? ['better', 'more'] : ['', '']);
  if (t < T.align[0]) return ['barely hears', 'small leak'];
  if (c >= 0.97) return ['catches it all', 'all'];
  if (c > 0.45 && c < 0.55) return ['about half', 'about half'];
  if (c < 0.06) return ['small leak', 'small leak'];
  return ['', ''];
}

// ------------------------------------------------------------------ camera (each key inside the sheet: left/right edges and the top edge)
function cam(t) {
  return K(t, [
    [0, { x: 8.4, y: 18.0, z: 1.3 }], [4.2, { x: 8.4, y: 18.0, z: 1.33 }],              // hook: crossed, barely heard
    [4.9, { x: 7.6, y: 17.0, z: 1.5 }], [7.9, { x: 7.6, y: 17.0, z: 1.52 }],            // the wave wiggles one way, set by the antenna
    [8.5, { x: 9.2, y: 19.2, z: 1.35 }], [16.3, { x: 9.2, y: 19.2, z: 1.37 }],          // aligned, 45°, 90°
    [16.9, { x: 9.0, y: 17.2, z: 1.0 }], [21.4, { x: 9.0, y: 17.2, z: 1.02 }],          // indoors: reflections twist the wave
    [22.0, { x: 9.2, y: 18.6, z: 1.25 }], [25.3, { x: 9.2, y: 18.6, z: 1.27 }],         // payoff: try turning your device
    [26.2, { x: 9.0, y: 17.2, z: 1.0 }], [30, { x: 9.0, y: 17.3, z: 1.1 }],             // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
const wPos = u => { const w = u ** 1.5; return [lerp(F[0], N[0], w), lerp(F[1], N[1], w), lerp(0.4, 1.15, w)]; };
function dipole(ctx, p, ang, len, glow, a = 1, col = C.ink) {              // a dipole: two rods and a feed point; glow shows what it catches
  if (a <= 0.01) return; const dx = Math.sin(ang * D2R) * len / 2, dy = -Math.cos(ang * D2R) * len / 2, x = p[0] * G, y = p[1] * G;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  if (glow > 0.01) { ctx.strokeStyle = hexA(C.blueSoft, 0.55 * glow); ctx.lineWidth = (0.22 + 0.4 * glow) * G; ctx.beginPath(); ctx.moveTo(x - dx * G, y - dy * G); ctx.lineTo(x + dx * G, y + dy * G); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 0.12 * G; ctx.beginPath(); ctx.moveTo(x - dx * G + 4, y - dy * G + 6); ctx.lineTo(x + dx * G + 4, y + dy * G + 6); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 0.12 * G; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 0.06 * dx / (len / 2) * G * 0, y); ctx.moveTo(x + s * dx * 0.08 * G, y + s * dy * 0.08 * G); ctx.lineTo(x + s * dx * G, y + s * dy * G); ctx.stroke(); }
  ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(x, y, 0.13 * G, 0, TAU); ctx.fill(); ctx.restore();
}
function radioBox(ctx, p, s, a) {                                           // the small radio the dipole sits on
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const w = 1.6 * s * G, h = 1.0 * s * G, x = p[0] * G, y = (p[1] + 1.9 * s) * G;
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x - w / 2 + 4, y - h / 2 + 6, w, h, 0.16 * s * G); ctx.fill();
  ctx.fillStyle = '#1C2521'; roundRect(ctx, x - w / 2, y - h / 2, w, h, 0.16 * s * G); ctx.fill(); ctx.strokeStyle = hexA(C.ink, 0.4); ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - h / 2); ctx.lineTo(x, (p[1] + 0.25 * s) * G); ctx.stroke(); ctx.restore();
}
// the wave: a smooth ribbon for the electric field (along its polarization), with stems from the travel axis; it shrinks with distance
function wave(ctx, t, polAng, a, path = null, twistAt = -1, twist = 0) {
  if (a <= 0.01) return; const P = path || wPos;
  const at = u => { const [x, y, s] = P(u), ang = polAng + (twistAt >= 0 && u > twistAt ? twist * clamp((u - twistAt) / 0.06) : 0); const amp = Math.sin(TAU * (u * 2.6 - t * 1.1)) * 1.45 * s; return [x, y, x + Math.sin(ang * D2R) * amp, y - Math.cos(ang * D2R) * amp, s]; };
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.setLineDash([6, 10]); ctx.strokeStyle = hexA(C.ink, 0.18); ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = at(i / 40); i ? ctx.lineTo(x * G, y * G) : ctx.moveTo(x * G, y * G); } ctx.stroke(); ctx.setLineDash([]);
  for (let k = 0; k <= 26; k++) { const [x, y, tx, ty, s] = at(k / 26); ctx.strokeStyle = hexA(C.blueSoft, 0.25 + 0.35 * Math.min(1, s)); ctx.lineWidth = Math.max(2, 0.045 * s * G); ctx.beginPath(); ctx.moveTo(x * G, y * G); ctx.lineTo(tx * G, ty * G); ctx.stroke(); }
  ctx.strokeStyle = C.blue; ctx.lineWidth = 0.09 * G; ctx.beginPath(); for (let i = 0; i <= 160; i++) { const [, , tx, ty] = at(i / 160); i ? ctx.lineTo(tx * G, ty * G) : ctx.moveTo(tx * G, ty * G); } ctx.stroke();
  ctx.restore();
}
function dial(ctx, p, ang, a) {                                             // angle dial around the receiver
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const r = (ROD / 2 + 0.55) * G, x = p[0] * G, y = p[1] * G;
  ctx.strokeStyle = hexA(C.ink, 0.18); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + ang * D2R, ang < 0); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t) {
  const v = veil(t), phi = rxAngle(t), c = caught(t), ind = indoor(t);
  // indoors: a perspective room (floor and walls converge toward the far transmitter)
  const ra = env(t, T.room[0], T.room[1]) * (1 - v);
  if (ra > 0) { ctx.save(); ctx.globalAlpha *= ra; ctx.strokeStyle = hexA(C.ink, 0.22); ctx.lineWidth = 3;
    const far = [[3.6, 12.4], [7.4, 12.4], [7.4, 15.2], [3.6, 15.2]], near = [[1.2, 10.6], [14.4, 10.6], [14.4, 22.6], [1.2, 22.6]];
    ctx.beginPath(); far.forEach(([x, y], i) => i ? ctx.lineTo(x * G, y * G) : ctx.moveTo(x * G, y * G)); ctx.closePath(); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(far[i][0] * G, far[i][1] * G); ctx.lineTo(near[i][0] * G, near[i][1] * G); ctx.stroke(); }
    ctx.fillStyle = hexA(C.ink, 0.03); ctx.beginPath(); ctx.moveTo(far[1][0] * G, far[1][1] * G); ctx.lineTo(near[1][0] * G, near[1][1] * G); ctx.lineTo(near[2][0] * G, near[2][1] * G); ctx.lineTo(far[2][0] * G, far[2][1] * G); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // the direct wave (vertical polarization, set by the transmitter's vertical antenna)
  wave(ctx, t, 0, 1 - 0.7 * v);
  // the reflected wave: bounces off the right wall and arrives twisted (illustrative 45°)
  const rw = ind * env(t, T.refl, T.refl + 0.4);
  if (rw > 0) {
    const path = u => { if (u < 0.5) { const w = u / 0.5; return [lerp(F[0], W_REFL[0], w), lerp(F[1], W_REFL[1], w), lerp(0.28, 0.6, w)]; } const w = (u - 0.5) / 0.5; return [lerp(W_REFL[0], N[0], w), lerp(W_REFL[1], N[1], w), lerp(0.6, 0.95, w)]; };
    ctx.save(); ctx.globalAlpha *= rw * 0.5; ctx.setLineDash([8, 10]); ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(F[0] * G, F[1] * G); ctx.lineTo(W_REFL[0] * G, W_REFL[1] * G); ctx.lineTo(N[0] * G, N[1] * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    wave(ctx, t + 0.3, 0, rw * 0.85, path, 0.5, 45);
    label(ctx, 'reflection', W_REFL[0] - 0.2, W_REFL[1] - 0.75, 0.56, GREY, 'right', 'EBold', rw);
    label(ctx, 'twisted', 12.0, 16.75, 0.6, C.blueSoft, 'left', 'EBold', rw * env(t, T.refl + 0.3, T.refl + 0.6));
  }
  // transmitter (far, small, vertical antenna) and its label
  radioBox(ctx, F, 0.45, 1 - 0.6 * v); dipole(ctx, F, 0, 1.5, 0.6 * (1 - v), 1 - 0.6 * v);
  const sb = env(t, T.setBy, T.setBy + 0.25) * (1 - env(t, 8.2, 8.5));
  label(ctx, 'set by the antenna', F[0] + 0.9, F[1] - 0.4, 0.42, C.blueSoft, 'left', 'EBold', sb);
  // "wiggles one way" marker at the wave's middle
  const wg = env(t, T.wiggle, T.wiggle + 0.25) * (1 - env(t, 8.2, 8.5));
  if (wg > 0) { const [x, y] = wPos(0.55); ctx.save(); ctx.globalAlpha *= wg; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo((x + 1.25) * G, (y - 0.9) * G); ctx.lineTo((x + 1.25) * G, (y + 0.9) * G); ctx.moveTo((x + 1.05) * G, (y - 0.65) * G); ctx.lineTo((x + 1.25) * G, (y - 0.9) * G); ctx.lineTo((x + 1.45) * G, (y - 0.65) * G); ctx.moveTo((x + 1.05) * G, (y + 0.65) * G); ctx.lineTo((x + 1.25) * G, (y + 0.9) * G); ctx.lineTo((x + 1.45) * G, (y + 0.65) * G); ctx.stroke(); ctx.restore();
    label(ctx, 'up and down', x + 1.6, y, 0.5, C.ink, 'left', 'EBold', wg); }
  // receiver (near, big), its angle dial and state label
  radioBox(ctx, N, 1.0, 1 - 0.6 * v); dipole(ctx, N, phi, ROD, c * (1 - v), 1 - 0.6 * v);
  const da = env(t, T.align[0] - 0.2, T.align[0]) * (1 - env(t, 21.6, 21.9)) * (1 - v);
  dial(ctx, N, phi, da);
  label(ctx, `${Math.round(phi)}°`, N[0] + ROD / 2 + 0.95, N[1] - 1.55, 0.62, C.blueSoft, 'left', 'EBold', da);
  const state = stateOf(t)[0];
  const stA = (t < T.align[0] ? env(t, T.barely, T.barely + 0.25) : 1) * (1 - env(t, T.cta - 0.4, T.cta));
  label(ctx, state, N[0], N[1] + 2.75, 0.66, state === 'barely hears' || state === 'small leak' ? C.coral : C.blueSoft, 'center', 'EBold', stA);
  label(ctx, '?', N[0] + 2.4, N[1] - 1.9, 1.1 * ease.outBack(clamp((t - T.why) / 0.35)), C.coral, 'center', 'EDisplay', clamp((t - T.why) / 0.2) * (1 - env(t, 4.3, 4.6)));
  // payoff: a turning arrow around the receiver
  const ta = env(t, T.turn[0] - 0.5, T.turn[0] - 0.2) * (1 - v);
  if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; const r = (ROD / 2 + 1.0) * G; ctx.beginPath(); ctx.arc(N[0] * G, N[1] * G, r, -Math.PI * 0.05, -Math.PI * 0.4, true); ctx.stroke();
    const ex = N[0] * G + r * Math.cos(-Math.PI * 0.4), ey = N[1] * G + r * Math.sin(-Math.PI * 0.4); ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + 22, ey - 6); ctx.moveTo(ex, ey); ctx.lineTo(ex + 8, ey + 20); ctx.stroke(); ctx.restore();
    label(ctx, 'turn it', N[0] - 2.6, N[1] - 1.9, 0.62, C.ink, 'center', 'EBold', ta); }
  label(ctx, 'far radio', F[0], F[1] + 1.25, 0.42, GREY, 'center', 'EBold', (1 - v) * (1 - env(t, 4.8, 5.1) * (1 - env(t, 8.3, 8.6))));
}

// ------------------------------------------------------------------ screen-space instrument: signal caught (one readout; left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, T.align[0] - 0.3, T.align[0]) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.fillText('signal the receiver catches', 132, 1452);
  const c = caught(t), X0 = 132, Wd = 520;
  roundRect(ctx, X0, 1500, Wd, 40, 12); ctx.fillStyle = hexA(C.ink, 0.07); ctx.fill();
  roundRect(ctx, X0, 1500, Math.max(10, Wd * c), 40, 12); ctx.fillStyle = c < 0.1 ? C.coral : C.blue; ctx.fill();
  ctx.strokeStyle = hexA(C.ink, 0.45); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(X0 + Wd * 0.5, 1492); ctx.lineTo(X0 + Wd * 0.5, 1548); ctx.stroke(); ctx.setLineDash([]);
  ctx.font = '22px ESemi'; ctx.fillStyle = GREY; ctx.textAlign = 'center'; ctx.fillText('half', X0 + Wd * 0.5, 1562);
  const word = stateOf(t)[1];
  ctx.font = '32px EBold'; ctx.textAlign = 'right'; ctx.fillStyle = c < 0.1 ? C.coral : C.blueSoft; ctx.fillText(word, 830, 1520);
  ctx.font = '22px ESemi'; ctx.fillStyle = GREY; ctx.fillText(ind01(t) ? 'indoors' : 'open space', 830, 1452);
  ctx.restore();
}
const ind01 = t => t >= T.room[0] && t < T.cta;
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
  if (big) { line('TURNED SIDEWAYS.', 345, C.ink, 96); line('BARELY HEARD.', 470, C.coral, 104); }
  else { line('TURNED SIDEWAYS.', 362, C.ink, 80); line('BARELY HEARD.', 452, C.coral, 86); }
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
  add(0.02, 'sweep', 0.1, { dur: 0.8 }); add(T.barely, 'offline', 0.12); add(T.why, 'retry', 0.14);
  add(4.8, 'sweep', 0.12, { dur: 0.5 }); add(T.wiggle, 'click', 0.14); add(T.setBy, 'click', 0.14);
  add(T.align[0], 'pen', 0.14, { dur: 0.8 }); add(T.align[1], 'chime', 0.16); add(T.to45[0], 'pen', 0.12, { dur: 0.7 }); add(T.half, 'click', 0.16);
  add(T.to90[0], 'pen', 0.12, { dur: 0.7 }); add(T.leak, 'offline', 0.14);
  add(T.room[0], 'sweep', 0.14, { dur: 0.7 }); add(T.refl, 'land', 0.16); add(T.some, 'chime', 0.12);
  add(T.turn[0], 'pen', 0.14, { dur: 0.8 }); add(T.better, 'chime', 0.16);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
