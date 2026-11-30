// Cut-paper bat puppets + paper lanterns (new for english-27), built like the approved puppets: layered paper with white
// cut margins, brass split pins at the wing joints, soft offset shadows.
// drawBat(ctx, b): b = { x, y (body centre), s, col (body), hang (true = hanging upside down by the feet), wing (0 = wings
//   folded round the body, 1 = spread), flap (−1..1 wing beat), eyes: open|happy|wide|closed|sad, mouth: smile|open|o|sad,
//   look: [dx, dy], bow (colour of an ear bow, Pip), tilt (degrees), squash }
// drawLantern(ctx, x, y, s, lit (0..1), o) — a paper lantern hanging from its top at (x, y − 18 s)
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export function drawBat(ctx, b) {
  const s = b.s ?? 1;
  const col = b.col || C.purple;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(((b.tilt || 0) + (b.hang ? 180 : 0)) * D2R);
  ctx.scale(s * (b.squashX ?? 1), s * (b.squash ?? 1));
  const wing = clamp(b.wing ?? 1), flap = b.flap || 0;
  // wings: scalloped membranes on split pins at the shoulders
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.translate(sx * 22, -6); ctx.rotate(sx * (lerp(-70, 8, wing) + 26 * flap) * D2R);
    const span = lerp(26, 74, wing);
    const pts = [[0, -8], [sx * span * 0.55, -26], [sx * span, -14], [sx * span * 0.92, 6], [sx * span * 0.7, 2], [sx * span * 0.56, 18], [sx * span * 0.36, 10], [sx * span * 0.2, 24], [0, 14]];
    piece(ctx, cutPoly(pts, 9800 + sx, 0.4, 8), C.violet, { margin: 2.5, grainA: 0.06 });
    noShadow(ctx);
    ctx.strokeStyle = 'rgba(209,152,250,0.55)'; ctx.lineWidth = 2;
    for (const [tx, ty] of [[span * 0.92, 6], [span * 0.56, 18], [span * 0.2, 24]]) { ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(sx * tx, ty); ctx.stroke(); }
    withShadow(ctx, 5, 0.25);
    ctx.restore();
  }
  // ears
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 8, -24], [sx * 26, -50], [sx * 28, -18]], 9810 + sx, 0.3, 6), col, { margin: 2.5, grainA: 0.05 });
  // body
  const g = ctx.createRadialGradient(-8, -12, 4, 0, 0, 36);
  g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  piece(ctx, cutCircle(0, 0, 28, 30, 9820, 0.6, 32), col, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 28, 30, 0, 0, Math.PI * 2); ctx.fill();
  piece(ctx, cutCircle(0, 10, 15, 15, 9821, 0.4, 20), C.lilac, { grainA: 0.03, edge: null });
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 16, -16, 4, 6, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,160,210,0.5)'; ctx.fill(); }
  // feet (tiny hooks at the bottom; at the top when hanging)
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 8, 28); ctx.lineTo(sx * 8, 36); ctx.lineTo(sx * 4, 38); ctx.stroke(); }
  // face (drawn upright even when hanging, like a pop-up puppet that turns its face piece)
  ctx.save();
  if (b.hang) { ctx.translate(0, -2); ctx.rotate(Math.PI); }
  const ey = b.eyes || 'open';
  const [lx, ly] = b.look || [0, 0];
  ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    const ex = sx * 11, eyY = -6;
    if (ey === 'happy') { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(ex, eyY + 3, 6, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (ey === 'closed') { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(ex, eyY - 2, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const r = ey === 'wide' ? 9 : 7.5;
    ctx.beginPath(); ctx.arc(ex, eyY, r, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(ex + lx * 3, eyY + ly * 3, ey === 'wide' ? 3.5 : 4.5, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + lx * 3 + 1.5, eyY + ly * 3 - 1.5, 1.4, 0, Math.PI * 2); ctx.fillStyle = '#FFF'; ctx.fill();
    if (ey === 'sad') { ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ex - sx * 8, eyY - 12); ctx.lineTo(ex + sx * 4, eyY - 9); ctx.stroke(); }
  }
  const m = b.mouth || 'smile';
  ctx.lineWidth = 3;
  if (m === 'open') { ctx.beginPath(); ctx.moveTo(-8, 6); ctx.quadraticCurveTo(0, 18, 8, 6); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill(); }
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, 9, 4, 5, 0, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill(); }
  else if (m === 'sad') { ctx.beginPath(); ctx.arc(0, 14, 6, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(0, 4, 7, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); }
  // two tiny white fangs
  if (m !== 'o') { ctx.fillStyle = '#FFFFFF'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 4 - 1.5, 8); ctx.lineTo(sx * 4 + 1.5, 8); ctx.lineTo(sx * 4, 12); ctx.closePath(); ctx.fill(); } }
  ctx.restore();
  if (b.bow) { // an ear bow (Pip)
    const bx = b.hang ? -16 : 16, by = b.hang ? 40 : -40;
    piece(ctx, cutPoly([[bx, by], [bx - 12, by - 8], [bx - 12, by + 8], [bx, by], [bx + 12, by - 8], [bx + 12, by + 8]], 9830, 0.3, 6), b.bow, { margin: 2, grainA: 0.03 });
    ctx.beginPath(); ctx.arc(bx, by, 3.5, 0, Math.PI * 2); ctx.fillStyle = C.yellow; ctx.fill();
  }
  ctx.restore();
}

/** paper lantern hanging from (x, y − 18 s): body centre (x, y). lit 0..1 (glow); o.ghost = dashed outline only */
export function drawLantern(ctx, x, y, s = 1, lit = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.ghost) {
    ctx.globalAlpha *= o.ghost; ctx.setLineDash([5, 4]); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,214,120,0.95)';
    ctx.beginPath(); ctx.roundRect(-14, -15, 28, 30, 10); ctx.stroke(); ctx.restore(); return;
  }
  if (lit > 0.02) {
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 40);
    g.addColorStop(0, `rgba(255,214,110,${0.75 * lit})`); g.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
  }
  const body = lit > 0.5 ? (o.flash ? '#FFF3B0' : C.orange) : '#B86A38';
  piece(ctx, cutPoly(roundRectPts(-15, -15, 30, 30, 11), 9840, 0.3, 8), body, { margin: 2, grainA: 0.04 });
  if (lit > 0.02) { ctx.globalAlpha *= lit; const gg = ctx.createRadialGradient(-3, -3, 1, 0, 0, 14); gg.addColorStop(0, 'rgba(255,250,200,0.95)'); gg.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.strokeStyle = 'rgba(120,50,10,0.45)'; ctx.lineWidth = 1.5;
  for (const dx of [-7, 0, 7]) { ctx.beginPath(); ctx.moveTo(dx, -13); ctx.quadraticCurveTo(dx * 1.3, 0, dx, 13); ctx.stroke(); }
  ctx.fillStyle = C.deep; ctx.fillRect(-9, -19, 18, 6); ctx.fillRect(-9, 13, 18, 6);
  ctx.restore();
}
