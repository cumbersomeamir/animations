// Meshline production 30s, batch 2026-12-01-english-28: "Why raising an antenna can bring a signal back".
// Same Transit-Map world as english-06..27 (charcoal printed sheet, electric-blue ink, label halos, paper veils, Inter
// labels, screen-space caption plate + one screen-space instrument). Fresnel zone: propagation is line-of-sight with
// negligible diffraction only if no obstacle is inside the first Fresnel ellipsoid (ITU-R P.526-16 §2.1); its radius
// at mid-path over 100 m at 2.4 GHz is about 1.8 m (eq. 3); an obstacle edge exactly on the line costs J(0) ≈ 6 dB
// (eq. 31: about a quarter left); about 60% clearance of the first zone gives free-space conditions (ITU-R P.530-14).
// Heights exaggerated. No Meshline antenna, range or radio claims (listing facts only in the CTA).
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
// ------------------------------------------------------------------ side profile: two radios on masts, a hill between them, the straight line and the first Fresnel zone
const GY = 23.0, XL = 3.4, XR = 14.6, XM = 9.0, HW = 2.4, R1C = 3.0;         // ground, radio x, hill centre and width, zone radius at mid-path (cells; heights exaggerated)
const T = {
  why: 3.1, zone: [7.7, 8.9], ball: 8.6,
  dims: 12.1, r18: 15.0,
  grow: [17.4, 18.5], quarter: 19.6,
  raise: [22.0, 23.2], clear: 24.4,
  cta: 25.61,
};
const veil = t => env(t, T.cta - 0.1, T.cta + 0.6);
const hillH = t => lerp(2.85, 3.45, ease.inOut(inv(...T.grow, t)));           // hill height (cells)
const mastH = t => lerp(3.45, 5.4, ease.inOut(inv(...T.raise, t)));          // antenna height above ground (cells)
const lineY = t => GY - mastH(t);
const zoneR = x => { const d1 = x - XL, d2 = XR - x, D = XR - XL; return d1 <= 0 || d2 <= 0 ? 0 : R1C * Math.sqrt(4 * d1 * d2) / D; };
const hillY = (x, t) => GY - hillH(t) * Math.exp(-(((x - XM) / HW) ** 2));
// ITU-R P.526 single knife-edge: v = sqrt(2)·h/R1, J(v) = 6.9 + 20·log10(sqrt((v−0.1)²+1) + v − 0.1) for v > −0.78, else 0
function received(t) {
  const h = (lineY(t) - (GY - hillH(t))) / R1C, v = Math.SQRT2 * h;
  const J = v > -0.78 ? 6.9 + 20 * Math.log10(Math.sqrt((v - 0.1) ** 2 + 1) + v - 0.1) : 0;
  return 10 ** (-J / 10);
}

// ------------------------------------------------------------------ camera (each key inside the sheet: left/right edges and the top edge; radios within x ≈ 204–876 px)
function cam(t) {
  return K(t, [
    [0, { x: 9.0, y: 20.4, z: 1.02 }], [3.6, { x: 9.0, y: 20.4, z: 1.04 }],             // hook: in sight, still weak
    [4.3, { x: 9.0, y: 20.2, z: 1.0 }], [11.2, { x: 9.0, y: 20.1, z: 1.02 }],           // more room than a line: the zone
    [11.9, { x: 9.0, y: 20.15, z: 1.04 }], [16.8, { x: 9.0, y: 19.8, z: 1.04 }],         // how big: 100 m, 2.4 GHz, ~1.8 m
    [17.3, { x: 9.0, y: 20.45, z: 1.04 }], [21.3, { x: 9.0, y: 19.85, z: 1.04 }],         // an edge touching the line: a quarter left
    [21.9, { x: 9.0, y: 19.4, z: 1.0 }], [25.3, { x: 9.0, y: 19.3, z: 1.02 }],          // payoff: raise the antennas
    [26.2, { x: 9.0, y: 19.8, z: 1.0 }], [30, { x: 9.0, y: 19.9, z: 1.04 }],            // CTA: slow push under the veil
  ]);
}

// ------------------------------------------------------------------ glyphs
function mastRadio(ctx, x, top, a, bars, lit) {                             // a mast with a small radio at the top; signal bars on the radio's face
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = hexA(C.ink, 0.55); ctx.lineWidth = 0.09 * G; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x * G, GY * G); ctx.lineTo(x * G, (top + 0.5) * G); ctx.stroke();
  if (lit > 0) { const g = ctx.createRadialGradient(x * G, top * G, 0, x * G, top * G, 1.4 * G); g.addColorStop(0, hexA(C.blueSoft, 0.45 * lit)); g.addColorStop(1, hexA(C.blueSoft, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * G, top * G, 1.4 * G, 0, TAU); ctx.fill(); }
  const w = 1.0 * G, h = 1.4 * G; ctx.fillStyle = 'rgba(0,0,0,0.5)'; roundRect(ctx, x * G - w / 2 + 4, top * G - h / 2 + 6, w, h, 0.12 * G); ctx.fill();
  ctx.fillStyle = C.ink; roundRect(ctx, x * G - w / 2, top * G - h / 2, w, h, 0.12 * G); ctx.fill();
  ctx.fillStyle = '#0E1412'; roundRect(ctx, x * G - w / 2 + 0.07 * G, top * G - h / 2 + 0.1 * G, w - 0.14 * G, h - 0.2 * G, 0.05 * G); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 0.06 * G; ctx.beginPath(); ctx.moveTo((x + 0.3) * G, (top - 0.7) * G); ctx.lineTo((x + 0.3) * G, (top - 1.3) * G); ctx.stroke();
  if (bars >= 0) for (let i = 0; i < 4; i++) { const bh = (0.1 + 0.07 * i) * G; ctx.fillStyle = i < bars ? C.blueSoft : hexA(C.ink, 0.2); ctx.fillRect(x * G - 0.3 * G + i * 0.16 * G, (top + 0.4) * G - bh, 0.11 * G, bh); }
  ctx.restore();
}
function terrain(ctx, t, a) {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(0, GY * G); for (let i = 0; i <= 90; i++) { const x = i * 0.2; ctx.lineTo(x * G, hillY(x, t) * G); } ctx.lineTo(SHEET.w * G, (GY + 6) * G); ctx.lineTo(0, (GY + 6) * G); ctx.closePath();
  ctx.fillStyle = '#1B2521'; ctx.fill();
  ctx.beginPath(); for (let i = 0; i <= 90; i++) { const x = i * 0.2; i ? ctx.lineTo(x * G, hillY(x, t) * G) : ctx.moveTo(x * G, hillY(x, t) * G); } ctx.strokeStyle = hexA(C.ink, 0.35); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
function zone(ctx, t, a) {                                                  // the first Fresnel ellipsoid in profile; its overlap with the hill in coral
  if (a <= 0.01) return; const ly = lineY(t), pts = [];
  for (let i = 0; i <= 80; i++) { const x = XL + (XR - XL) * i / 80; pts.push([x, ly - zoneR(x)]); } for (let i = 80; i >= 0; i--) { const x = XL + (XR - XL) * i / 80; pts.push([x, ly + zoneR(x)]); }
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x * G, y * G) : ctx.moveTo(x * G, y * G)); ctx.closePath(); };
  ctx.save(); ctx.globalAlpha *= a; path(); ctx.fillStyle = hexA(C.blue, 0.16); ctx.fill(); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 4; ctx.stroke();
  path(); ctx.clip(); ctx.beginPath(); ctx.moveTo(0, GY * G); for (let i = 0; i <= 90; i++) { const x = i * 0.2; ctx.lineTo(x * G, hillY(x, t) * G); } ctx.lineTo(SHEET.w * G, (GY + 6) * G); ctx.lineTo(0, (GY + 6) * G); ctx.closePath();
  ctx.fillStyle = hexA(C.coral, 0.48 + 0.14 * Math.sin(t * 5)); ctx.fill(); ctx.restore();
}

// ------------------------------------------------------------------ scene
function drawScene(ctx, t) {
  const v = veil(t), ly = lineY(t), rcv = received(t);
  terrain(ctx, t, 1 - 0.55 * v);
  const za = env(t, T.zone[0], T.zone[1]) * (1 - 0.8 * v);
  zone(ctx, t, za);
  // the straight line of sight
  ctx.save(); ctx.globalAlpha *= 1 - 0.7 * v; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 28; ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(XL * G, ly * G); ctx.lineTo(XR * G, ly * G); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  const losA = (1 - env(t, 7.4, 7.8)) * (1 - v);
  label(ctx, 'line of sight', XM, ly - 0.6, 0.66, C.ink, 'center', 'EBold', losA); check(ctx, (XM + 2.8) * G, (ly - 0.6) * G, 0.6 * G, C.blueSoft, losA);
  // radios (bars on the receiver follow the computed level)
  const bars = rcv > 0.9 ? 4 : rcv > 0.4 ? 2 : 1;
  mastRadio(ctx, XL, ly, 1 - 0.55 * v, -1, 0.6 * (1 - v)); mastRadio(ctx, XR, ly, 1 - 0.55 * v, bars, rcv > 0.9 ? 0.8 * (1 - v) : 0);
  label(ctx, 'weak', XR - 1.0, ly + 1.3, 0.66, C.coral, 'right', 'EBold', env(t, 1.6, 1.9) * (1 - env(t, 7.4, 7.8)) * (1 - v));
  label(ctx, '?', XM, ly - 1.6, 1.15 * ease.outBack(clamp((t - T.why) / 0.35)), C.coral, 'center', 'EDisplay', clamp((t - T.why) / 0.2) * (1 - env(t, 4.2, 4.5)));
  // the zone: "football-shaped zone"
  label(ctx, 'the zone radio uses', XM, ly - R1C - 0.6, 0.62, C.blueSoft, 'center', 'EBold', env(t, T.ball, T.ball + 0.25) * (1 - env(t, 11.6, 11.9)) * (1 - v));
  // dimensions: 100 m span, 2.4 GHz, radius ≈ 1.8 m at the middle (heights exaggerated)
  const dm = env(t, T.dims, T.dims + 0.3) * (1 - env(t, 16.9, 17.2)) * (1 - v);
  if (dm > 0) { ctx.save(); ctx.globalAlpha *= dm; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.lineCap = 'round';
    const yb = GY + 0.9; ctx.beginPath(); ctx.moveTo(XL * G, yb * G); ctx.lineTo(XR * G, yb * G); for (const x of [XL, XR]) { ctx.moveTo(x * G, (yb - 0.2) * G); ctx.lineTo(x * G, (yb + 0.2) * G); } ctx.stroke();
    const rk = env(t, T.r18 - 0.2, T.r18 + 0.2); ctx.strokeStyle = C.blueSoft; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo((XM + 0.3) * G, ly * G); ctx.lineTo((XM + 0.3) * G, (ly - R1C * rk) * G); ctx.stroke(); ctx.restore();
    label(ctx, '100 m at 2.4 GHz', XM, GY + 1.5, 0.6, C.ink, 'center', 'EBold', dm);
    label(ctx, '≈ 1.8 m', XM + 0.6, ly - R1C * 0.55, 0.7, C.blueSoft, 'left', 'EBold', dm * env(t, T.r18, T.r18 + 0.25));
    label(ctx, 'heights exaggerated', XM, GY + 2.25, 0.44, GREY, 'center', 'EBold', dm); }
  // an edge touching the line: about a quarter left
  const qa = env(t, T.grow[1], T.grow[1] + 0.3) * (1 - env(t, T.raise[0], T.raise[0] + 0.3)) * (1 - v);
  label(ctx, 'edge touches the line', XM, ly - 0.8, 0.62, C.coral, 'center', 'EBold', qa);
  // payoff: zone clear
  const ca = env(t, T.raise[1], T.raise[1] + 0.3) * (1 - v);
  label(ctx, 'zone clear', XM, ly - R1C - 0.6, 0.68, C.blueSoft, 'center', 'EBold', ca);
  label(ctx, 'raise the antennas', XM, GY + 1.3, 0.62, C.ink, 'center', 'EBold', env(t, T.raise[0], T.raise[0] + 0.3) * (1 - v));
}

// ------------------------------------------------------------------ screen-space instrument: signal received vs open air (one readout; left of the right-side controls)
function drawInstrument(ctx, t) {
  const A = env(t, T.zone[0], T.zone[0] + 0.3) * (1 - env(t, T.cta - 0.3, T.cta + 0.15));
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha = A;
  roundRect(ctx, 96, 1418, 768, 156, 22); ctx.fillStyle = 'rgba(10,14,12,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.blueSoft, 0.35); ctx.lineWidth = 2; ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.font = '26px ESemi'; ctx.fillStyle = GREY; ctx.fillText('signal received, vs open air', 132, 1452);
  const r = received(t), X0 = 132, Wd = 520;
  roundRect(ctx, X0, 1500, Wd, 40, 12); ctx.fillStyle = hexA(C.ink, 0.07); ctx.fill();
  roundRect(ctx, X0, 1500, Math.max(10, Wd * r), 40, 12); ctx.fillStyle = r < 0.3 ? C.coral : C.blue; ctx.fill();
  const word = r > 0.97 ? 'full' : Math.abs(r - 0.25) < 0.02 ? 'a quarter' : r < 0.5 && r > 0.38 ? 'under half' : '';
  ctx.font = '32px EBold'; ctx.textAlign = 'right'; ctx.fillStyle = r < 0.3 ? C.coral : C.blueSoft; ctx.fillText(word, 830, 1520);
  ctx.font = '22px ESemi'; ctx.fillStyle = GREY; ctx.fillText('ITU-R knife-edge model', 830, 1452);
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
  if (big) { line('IN SIGHT.', 345, C.ink, 120); line('STILL WEAK.', 470, C.coral, 120); }
  else { line('IN SIGHT.', 362, C.ink, 96); line('STILL WEAK.', 452, C.coral, 96); }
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
  add(0.02, 'offline', 0.12); add(1.6, 'tick', 0.12); add(T.why, 'retry', 0.14);
  add(T.zone[0], 'sweep', 0.16, { dur: 1.0 }); add(T.ball, 'click', 0.14);
  add(T.dims, 'pen', 0.14, { dur: 0.6 }); add(T.r18, 'click', 0.16);
  add(T.grow[0], 'pen', 0.12, { dur: 0.9 }); add(T.grow[1], 'fizz', 0.2); add(T.quarter, 'offline', 0.14);
  add(T.raise[0], 'sweep', 0.16, { dur: 1.0 }); add(T.raise[1], 'land', 0.18); add(T.clear, 'chime', 0.18);
  add(T.cta, 'chime', 0.3); add(T.cta + 0.4, 'click', 0.18);
  ev.sort((a, b) => a.t - b.t);
  return { duration: DURATION, events: ev };
}
