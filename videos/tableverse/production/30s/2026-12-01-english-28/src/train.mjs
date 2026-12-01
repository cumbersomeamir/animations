// Cut-paper toy train + square cushion (new for english-28), built like the approved props: layered paper with white cut
// margins, brass split pins at the wheel hubs, soft offset shadows. The engine has no face (a plain toy engine); the
// approved robot rides in the open cab as the driver.
// drawTrain(ctx, t, rider) — t = { x (front), y (rail), dir (+1 faces right, −1 faces left), tilt (rad, about the front),
//   wheel (rad), squashX (impact), smoke: [{x, y, r, a}] in world coords, lever (0 = brake lever on, 1 = snapped off) };
//   rider(ctx) draws the driver in local coords (cab floor at (−158, −46), facing +x)
// drawCushion(ctx, cx, cy, size, o) — o = { squash, glow, rot }
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const TRAIN_LEN = 340;

function wheel(ctx, x, y, r, rot, col) {
  ctx.save(); ctx.translate(x, y);
  withShadow(ctx, 3, 0.25);
  piece(ctx, cutCircle(0, 0, r, r, 9500 + Math.round(x), 0.4, 22), col, { margin: 2.5, grainA: 0.04 });
  noShadow(ctx);
  ctx.rotate(rot); ctx.strokeStyle = 'rgba(255,253,248,0.75)'; ctx.lineWidth = 3;
  for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75); ctx.lineTo(-Math.cos(a) * r * 0.75, -Math.sin(a) * r * 0.75); ctx.stroke(); }
  ctx.restore();
  splitPin(ctx, x, y, 4.5);
}

export function drawTrain(ctx, t, rider) {
  ctx.save();
  ctx.translate(t.x, t.y);
  ctx.rotate(t.tilt || 0);
  ctx.scale((t.dir || 1) * (t.squashX ?? 1), 1);
  const wr = t.wheel || 0;
  // wagon (behind the engine), carrying a jar of glowworms
  withShadow(ctx, 6, 0.28);
  piece(ctx, cutPoly(roundRectPts(-340, -86, 132, 64, 10), 9601, 0.5, 10), C.lilac, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  piece(ctx, cutPoly(roundRectPts(-340, -40, 132, 12, 4), 9602, 0.3, 8), C.yellow, { grainA: 0.03, edge: null });
  const g = ctx.createRadialGradient(-274, -104, 2, -274, -104, 40);
  g.addColorStop(0, 'rgba(210,255,150,0.65)'); g.addColorStop(1, 'rgba(210,255,150,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(-274, -104, 40, 0, Math.PI * 2); ctx.fill();
  piece(ctx, cutPoly(roundRectPts(-292, -128, 36, 44, 10), 9603, 0.3, 8), 'rgba(220,255,240,0.85)', { margin: 2, grainA: 0 });
  ctx.fillStyle = C.ink; ctx.fillRect(-294, -134, 40, 8);
  for (const [gx, gy] of [[-282, -112], [-268, -102], [-277, -95], [-264, -118]]) { ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, Math.PI * 2); ctx.fillStyle = '#D6FF7A'; ctx.fill(); }
  wheel(ctx, -312, -18, 17, wr, C.deep); wheel(ctx, -236, -18, 17, wr, C.deep);
  // coupling
  ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-208, -34); ctx.lineTo(-190, -34); ctx.stroke();
  // engine: cab (open, the driver stands in it), boiler, stack, cowcatcher
  if (rider) rider(ctx);
  withShadow(ctx, 6, 0.28);
  piece(ctx, cutPoly([[-192, -104], [-122, -104], [-122, -28], [-192, -28]], 9610, 0.4, 8), C.violet, { margin: 3, grainA: 0.06 });
  piece(ctx, cutPoly(roundRectPts(-130, -84, 112, 56, 26), 9611, 0.5, 10), C.orange, { margin: 3, grainA: 0.06 });
  piece(ctx, cutPoly([[-56, -84], [-34, -84], [-30, -112], [-24, -124], [-66, -124], [-60, -112]], 9612, 0.4, 8), C.deep, { margin: 2.5, grainA: 0.05 });
  piece(ctx, cutPoly([[-20, -46], [10, -12], [-20, -12]], 9613, 0.3, 6), C.deep, { margin: 2.5, grainA: 0.04 });
  noShadow(ctx);
  for (const bx of [-104, -78]) piece(ctx, cutPoly(roundRectPts(bx, -84, 8, 56, 3), 9614 + bx, 0.2, 6), C.yellow, { grainA: 0.02, edge: null });
  piece(ctx, cutCircle(-18, -58, 10, 10, 9616, 0.3, 14), '#FFF1B8', { margin: 2, grainA: 0 }); // headlamp
  piece(ctx, cutPoly(roundRectPts(-186, -100, 58, 10, 3), 9617, 0.2, 6), C.yellow, { grainA: 0.02, edge: null });
  // brake lever on the cab side (snaps off in the hook)
  if ((t.lever ?? 0) < 0.5) { ctx.save(); ctx.translate(-130, -44); ctx.rotate(-0.5); ctx.strokeStyle = '#8A5A24'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -40); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -44, 7, 0, Math.PI * 2); ctx.fillStyle = C.orange; ctx.fill(); ctx.restore(); }
  // wheels + connecting rod
  const ws = [[-160, -20, 22], [-102, -18, 18], [-52, -18, 18]];
  for (const [x, y, r] of ws) wheel(ctx, x, y, r, wr, C.purple);
  ctx.strokeStyle = '#FFF1B8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-160 + Math.cos(wr) * 12, -20 + Math.sin(wr) * 12); ctx.lineTo(-52 + Math.cos(wr) * 12, -18 + Math.sin(wr) * 12); ctx.stroke();
  ctx.restore();
  // smoke puffs (world coords)
  for (const p of t.smoke || []) {
    if (p.a <= 0.02) continue;
    ctx.save(); ctx.globalAlpha = p.a; withShadow(ctx, 3, 0.15);
    piece(ctx, cutCircle(p.x, p.y, p.r, p.r * 0.85, 9620 + (p.seed || 0), 0.8, 18), '#FFFDF8', { grainA: 0.03, edge: 'rgba(150,130,200,0.5)' });
    ctx.restore();
  }
}

export function drawCushion(ctx, cx, cy, size, o = {}) {
  const sq = o.squash ?? 1;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.rot || 0); ctx.scale(1 / sq, sq);
  const h = size / 2 - 2;
  if (o.glow > 0.02) { ctx.save(); ctx.globalAlpha = o.glow; ctx.fillStyle = 'rgba(249,227,14,0.55)'; ctx.beginPath(); ctx.roundRect(-h - 8, -h - 8, 2 * h + 16, 2 * h + 16, 18); ctx.fill(); ctx.restore(); }
  withShadow(ctx, 4, 0.25);
  piece(ctx, cutPoly(roundRectPts(-h, -h, 2 * h, 2 * h, 14), 9700, 0.6, 10), C.lilac, { margin: 2.5, grainA: 0.05 });
  noShadow(ctx);
  const g = ctx.createRadialGradient(-h * 0.3, -h * 0.35, 2, 0, 0, h * 1.3);
  g.addColorStop(0, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(120,40,200,0.12)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-h, -h, 2 * h, 2 * h, 14); ctx.fill();
  ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(145,31,249,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-h + 8, -h + 8, 2 * h - 16, 2 * h - 16, 9); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fillStyle = C.purple; ctx.fill();
  ctx.restore();
}
