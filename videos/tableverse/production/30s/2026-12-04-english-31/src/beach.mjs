// Cut-paper beach pieces (new for english-31): the sandcastle, the big wave (layered paper strips with a scalloped foam
// lip and hanging foam "fingers"), the crash splash and the foam wash. Built like the approved pieces: cut edges, white
// paper margins, soft offset shadows; restrained palette (deep blue/violet water, white foam, cyan rim, sand).
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, pathFrom } from './craft.mjs';
import { clamp, lerp, rng, E } from './util.mjs';

export const SAND = '#EFCB8A', SAND_LT = '#F7DDA8', SAND_DK = '#D2A45F';
const WAVE_TOP = '#3D7CE2', WAVE_MID = '#2851BE', WAVE_DEEP = '#1A2A8E', WAVE_SHADOW = '#101A66', FOAM = '#FFFFFF', RIM = '#06F2F9';

// ------------------------------------------------------------------ sandcastle
export function drawCastle(ctx, k) {
  // k = { x, y (base centre), s, flagT, flagAmp }
  ctx.save(); ctx.translate(k.x, k.y); ctx.scale(k.s ?? 1, k.s ?? 1);
  // cast shadow on the sand
  ctx.fillStyle = 'rgba(120,70,20,0.22)'; ctx.beginPath(); ctx.ellipse(30, 4, 230, 26, 0, 0, Math.PI * 2); ctx.fill();
  withShadow(ctx, 8, 0.3);
  piece(ctx, cutPoly([[-206, 2], [206, 2], [176, -34], [-176, -34]], 4001, 1.4, 12), SAND_DK, { margin: 0, grainA: 0.12, edge: 'rgba(110,60,20,0.3)' });
  // keep
  piece(ctx, cutPoly([[-108, -30], [108, -30], [108, -168], [-108, -168]], 4002, 1.2, 12), SAND, { margin: 3, marginColor: SAND_LT, grainA: 0.12, edge: 'rgba(110,60,20,0.3)' });
  noShadow(ctx);
  for (let m = 0; m < 5; m++) piece(ctx, cutPoly(roundRectPts(-104 + m * 46, -194, 28, 30, 4), 4003 + m, 0.6, 8), SAND, { grainA: 0.1, edge: 'rgba(110,60,20,0.3)' });
  ctx.fillStyle = 'rgba(150,95,40,0.18)'; ctx.fillRect(40, -166, 66, 134);
  // door + windows
  ctx.fillStyle = '#7A4A26';
  ctx.beginPath(); ctx.moveTo(-30, -30); ctx.lineTo(-30, -70); ctx.arc(0, -70, 30, Math.PI, 0); ctx.lineTo(30, -30); ctx.closePath(); ctx.fill();
  for (const wx of [-62, 62]) { ctx.beginPath(); ctx.moveTo(wx - 12, -110); ctx.lineTo(wx - 12, -126); ctx.arc(wx, -126, 12, Math.PI, 0); ctx.lineTo(wx + 12, -110); ctx.closePath(); ctx.fill(); }
  // shells pressed into the wall (decoration)
  for (const [sx, sy, col] of [[-74, -60, '#FFC4D6'], [70, -62, '#FFFFFF'], [0, -140, '#FFC4D6']]) {
    ctx.save(); ctx.translate(sx, sy); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 6); ctx.arc(0, 6, 11, Math.PI * 1.1, Math.PI * 1.9); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,80,90,0.5)'; ctx.lineWidth = 1.2; for (let r = -2; r <= 2; r++) { ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(r * 4.5, -4); ctx.stroke(); } ctx.restore();
  }
  // bucket towers with ridges, merlons and flags
  for (const side of [-1, 1]) {
    const tx = side * 132;
    withShadow(ctx, 8, 0.3);
    piece(ctx, cutPoly([[tx - 52, -28], [tx + 52, -28], [tx + 42, -228], [tx - 42, -228]], 4010 + side, 1.0, 12), SAND, { margin: 3, marginColor: SAND_LT, grainA: 0.12, edge: 'rgba(110,60,20,0.3)' });
    noShadow(ctx);
    for (let m = 0; m < 3; m++) piece(ctx, cutPoly(roundRectPts(tx - 42 + m * 30, -250, 22, 26, 4), 4020 + m + side * 5, 0.5, 8), SAND, { grainA: 0.1, edge: 'rgba(110,60,20,0.3)' });
    ctx.strokeStyle = 'rgba(150,95,40,0.4)'; ctx.lineWidth = 3;
    for (const ry of [-70, -120, -170]) { const hw = lerp(52, 42, (-ry - 28) / 200); ctx.beginPath(); ctx.moveTo(tx - hw + 3, ry); ctx.lineTo(tx + hw - 3, ry); ctx.stroke(); }
    ctx.fillStyle = 'rgba(150,95,40,0.16)'; ctx.fillRect(tx + 10, -226, 34, 196);
    // flag on a stick
    ctx.strokeStyle = C.kraftDk; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(tx, -248); ctx.lineTo(tx, -318); ctx.stroke();
    const amp = k.flagAmp ?? 1, t = k.flagT || 0;
    const fl = [[tx + 2, -316], [tx + 58, -302 + 6 * amp * Math.sin(t * 0.25 + side)], [tx + 2, -284]];
    piece(ctx, cutPoly(fl, 4030 + side, 0.4, 8), side < 0 ? C.violet : C.orange, { margin: 2, grainA: 0.04 });
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the wave
const X0 = 20, X1 = 1060;
export function waveCrest(w, x) {
  const prof = 0.88 + 0.12 * Math.cos(((x - 520) / 640) * Math.PI);
  const y = w.base - w.H * prof + 7 * Math.sin(x * 0.018 + w.t * 0.07);
  return lerp(y, w.base - 26, E.inCubic(clamp(w.topple || 0)));
}
function wavyLine(w, off, amp, ph) {
  const pts = [];
  for (let x = X0; x <= X1; x += 20) pts.push([x, waveCrest(w, x) + off + amp * Math.sin(x * 0.024 + ph + w.t * 0.05)]);
  return pts;
}
export function drawWave(ctx, w) {
  // w = { base, H, lip (0..1: foam fingers lengthen), topple (0..1: the lip falls), t (frame) }
  const top = wavyLine(w, 0, 0, 0);
  const base = w.base + 14;
  const face = [...top, [X1, base], [X0, base]];
  const ymin = Math.min(...top.map((p) => p[1]));
  const g = ctx.createLinearGradient(0, ymin, 0, base);
  g.addColorStop(0, WAVE_TOP); g.addColorStop(0.55, WAVE_MID); g.addColorStop(1, WAVE_DEEP);
  withShadow(ctx, 14, 0.35, '10,10,60');
  piece(ctx, cutPoly(face, 4101, 1.0, 16), g, { margin: 0, grainA: 0.07, edge: null });
  noShadow(ctx);
  // layered paper bands (deeper water lower down)
  const bands = [[0.3, WAVE_MID, 1.2], [0.55, '#2141AA', 2.3], [0.78, WAVE_DEEP, 3.1]];
  for (const [d, col, ph] of bands) {
    const line = wavyLine(w, w.H * d * (1 - clamp(w.topple || 0)), 10, ph);
    piece(ctx, cutPoly([...line, [X1, base], [X0, base]], 4110 + Math.round(ph * 10), 0.9, 16), col, { grainA: 0.06, edge: 'rgba(6,242,249,0.25)' });
  }
  // light streaks
  ctx.strokeStyle = 'rgba(160,230,255,0.35)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let k = 0; k < 7; k++) {
    const x0 = X0 + 60 + k * 150, len = 70;
    ctx.beginPath(); for (let i = 0; i <= 6; i++) { const x = x0 + (i * len) / 6; const y = waveCrest(w, x) + w.H * (0.42 + 0.1 * (k % 3)) + 6 * Math.sin(x * 0.05 + k); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  }
  // shadow under the overhanging lip
  const lipT = 30 + 26 * clamp(w.topple || 0);
  const under = wavyLine(w, lipT + 22, 3, 0.5);
  ctx.save(); pathFrom(ctx, [...top.map(([x, y]) => [x, y + lipT - 4]), ...under.reverse()]); ctx.fillStyle = 'rgba(16,26,102,0.55)'; ctx.fill(); ctx.restore();
  // foam lip: a white band with a scalloped top and foam fingers hanging over the face
  const lipBot = wavyLine(w, lipT, 4, 0.9);
  withShadow(ctx, 6, 0.3, '10,10,60');
  ctx.beginPath();
  ctx.moveTo(X0, top[0][1]);
  for (const [x, y] of top) ctx.lineTo(x, y - 6);
  for (let i = lipBot.length - 1; i >= 0; i--) ctx.lineTo(...lipBot[i]);
  ctx.closePath(); ctx.fillStyle = FOAM; ctx.fill();
  for (let x = X0 + 10; x <= X1; x += 36) { const y = waveCrest(w, x); ctx.beginPath(); ctx.arc(x, y - 4, 17 + 4 * Math.sin(x * 0.7), 0, Math.PI * 2); ctx.fill(); }
  const fl = 16 + 46 * clamp(w.lip || 0) + 30 * E.inQuad(clamp(w.topple || 0));
  for (let x = X0 + 30, i = 0; x <= X1 - 10; x += 58, i++) {
    const y = waveCrest(w, x) + lipT - 6, L = fl * (0.7 + 0.3 * Math.sin(i * 1.7)), sw = 4 * Math.sin(w.t * 0.12 + i);
    ctx.beginPath(); ctx.moveTo(x - 13, y); ctx.quadraticCurveTo(x - 12 + sw, y + L * 0.7, x + sw, y + L); ctx.quadraticCurveTo(x + 12 + sw, y + L * 0.7, x + 13, y); ctx.closePath(); ctx.fill();
  }
  noShadow(ctx);
  // cyan rim under the foam + spray flicking off the crest
  ctx.strokeStyle = RIM; ctx.lineWidth = 3; ctx.globalAlpha = 0.7;
  ctx.beginPath(); lipBot.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + 2) : ctx.moveTo(x, y + 2))); ctx.stroke(); ctx.globalAlpha = 1;
  const r = rng(77);
  for (let k = 0; k < 26; k++) {
    const x = X0 + r() * (X1 - X0), ph = (w.t * (0.018 + 0.01 * r()) + r()) % 1;
    const y = waveCrest(w, x) - 14 - ph * 60;
    ctx.globalAlpha = 0.85 * (1 - ph); ctx.fillStyle = FOAM; ctx.beginPath(); ctx.arc(x + ph * 18, y, 3 + 4 * r(), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// ------------------------------------------------------------------ the crash
export function drawSplash(ctx, u, waterY) {
  // u: 0 (impact) … 1 (spray gone). Foam towers burst up along the whole beach, then fall back
  if (u <= 0 || u >= 1) return;
  const r = rng(303);
  ctx.save();
  for (let i = 0; i < 24; i++) {
    const x = X0 + ((i + 0.5) / 24) * (X1 - X0) + (r() - 0.5) * 30;
    const d = r() * 0.12, uu = clamp((u - d) / (0.85 - d));
    if (uu <= 0) continue;
    const hm = 230 + 170 * r(), h = uu < 0.4 ? hm * E.outCubic(uu / 0.4) : hm * (1 - E.inQuad((uu - 0.4) / 0.6)); // bursts up at once, then falls
    const rad = (34 + 30 * r()) * (1 - 0.5 * uu);
    ctx.globalAlpha = clamp(1.4 - uu * 1.4);
    ctx.fillStyle = i % 3 ? FOAM : '#DFFBFF';
    ctx.beginPath(); ctx.moveTo(x - rad * 0.9, waterY); ctx.quadraticCurveTo(x - rad * 0.4, waterY - h * 0.6, x, waterY - h); ctx.quadraticCurveTo(x + rad * 0.4, waterY - h * 0.6, x + rad * 0.9, waterY); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x, waterY - h, rad, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x - rad * 0.7, waterY - h + rad * 0.5, rad * 0.7, 0, Math.PI * 2); ctx.fill();
  }
  // droplets
  for (let k = 0; k < 70; k++) {
    const x0 = X0 + r() * (X1 - X0), vx = (r() - 0.5) * 300, vy = 500 + 400 * r(), t = u * 1.1;
    const x = x0 + vx * t, y = waterY - (vy * t - 900 * t * t);
    if (y > waterY + 80) continue;
    ctx.globalAlpha = clamp(1.2 - u); ctx.fillStyle = k % 4 ? FOAM : '#BFF6FF';
    ctx.beginPath(); ctx.arc(x, y, 4 + 5 * r(), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawFoamWash(ctx, edgeY, alpha, waterY, t) {
  // the foam sheet running up the sand: scalloped edge at edgeY
  if (alpha <= 0.01 || edgeY <= waterY) return;
  ctx.save(); ctx.globalAlpha = alpha;
  const pts = [[X0, waterY - 10]];
  for (let x = X0; x <= X1; x += 18) pts.push([x, edgeY + 9 * Math.sin(x * 0.045 + t * 0.2) + 5 * Math.sin(x * 0.13)]);
  pts.push([X1, waterY - 10]);
  pathFrom(ctx, pts); ctx.fillStyle = 'rgba(223,251,255,0.92)'; ctx.fill();
  ctx.strokeStyle = FOAM; ctx.lineWidth = 7; ctx.beginPath(); pts.slice(1, -1).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  const r = rng(88);
  ctx.fillStyle = FOAM; for (let k = 0; k < 50; k++) { const x = X0 + r() * (X1 - X0), y = waterY + r() * (edgeY - waterY); ctx.beginPath(); ctx.arc(x, y, 3 + 6 * r(), 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
