// Cut-paper squirrel puppet (new for english-33): chestnut paper body with a cream belly and muzzle, tufted ears, big
// eyes, buck teeth, split-pin arms, and a huge bushy tail curling up behind the back (layered paper with a lighter inner
// stripe). Built like the approved puppets: white cut margins, soft offset layer shadows, brass split pins.
// drawSquirrel(ctx, q) with q = { x, y (feet), s, dir (1 faces right, −1 left), hop, rot (deg), squashX, squashY,
//   eyes: open|happy|wide|closed|determined, look: [dx, dy], mouth: smile|open|o|grin|laugh,
//   armL, armR (deg: 0 = down, 90 = out, 160 = up), reach (both paws forward, tying), hold: null|'bow'|'up' (paws up
//   holding a string / tail end), holdCol (bow colour), dangle (0..1 feet hang loose when lifted), tailBow (colour of a
//   bow tied on its own tail, or null), tailBowPop (0..1 pop-in), scale (pop-in) }
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';
import { drawBow } from './kite.mjs';

export const FUR = '#C8692E', FUR_DK = '#9A4A1E', FUR_LT = '#E9A066', BELLY = '#FBE3C2';

function tailShape(curl) {
  // the bushy tail: a fat curve from the rump up behind the back, curling forward at the top; returns [outer, inner]
  const spine = [];
  for (let k = 0; k <= 24; k++) {
    const u = k / 24;
    const a = lerp(-0.2, 3.9 + 0.5 * curl, u); // angle along the curl
    const r = lerp(70, 42, u);
    spine.push([-58 - 40 * Math.sin(u * 2.2) + r * Math.cos(a) * 0.5 * u, -40 - u * 150 - r * Math.sin(a) * 0.35 * u]);
  }
  const outer = [], inner = [], back = [], iback = [];
  for (let k = 0; k < spine.length; k++) {
    const p = spine[k], q = spine[Math.min(spine.length - 1, k + 1)], o = spine[Math.max(0, k - 1)];
    const dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, u = k / (spine.length - 1);
    const w = 36 * Math.sin(Math.PI * Math.min(1, 0.12 + u)) + 10;
    const fluff = 1 + 0.12 * Math.sin(k * 2.1);
    outer.push([p[0] + nx * w * fluff, p[1] + ny * w * fluff]);
    back.push([p[0] - nx * w * fluff, p[1] - ny * w * fluff]);
    inner.push([p[0] + nx * w * 0.45, p[1] + ny * w * 0.45]);
    iback.push([p[0] - nx * w * 0.15, p[1] - ny * w * 0.15]);
  }
  return [[...outer, ...back.reverse()], [...inner.slice(3, 21), ...iback.slice(3, 21).reverse()], spine[spine.length - 1]];
}

function arm(ctx, sx, ang, len = 40) {
  const sh = [sx * 28, -92];
  const a = ang * D2R;
  const el = [sh[0] + sx * Math.sin(a) * len * 0.55, sh[1] + Math.cos(a) * len * 0.55];
  const a2 = a + 0.3;
  const hd = [el[0] + sx * Math.sin(a2) * len * 0.5, el[1] + Math.cos(a2) * len * 0.5];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
  ctx.strokeStyle = FUR; ctx.lineWidth = 13; ctx.stroke();
  ctx.beginPath(); ctx.arc(hd[0], hd[1], 7.5, 0, Math.PI * 2); ctx.fillStyle = FUR_DK; ctx.fill();
  splitPin(ctx, sh[0], sh[1], 3.6);
  return hd;
}

export function drawSquirrel(ctx, q) {
  const s = (q.s ?? 1) * (q.scale ?? 1);
  if (s <= 0.001) return;
  const dir = q.dir ?? 1;
  ctx.save();
  ctx.translate(q.x, q.y - (q.hop || 0));
  ctx.rotate((q.rot || 0) * D2R);
  ctx.scale(s * dir * (q.squashX ?? 1), s * (q.squashY ?? 1));
  const dangle = clamp(q.dangle || 0);
  // tail (behind everything)
  const [outer, inner, tip] = tailShape(q.curl ?? 0);
  withShadow(ctx, 7, 0.26);
  piece(ctx, cutPoly(outer, 9701, 0.9, 10), FUR_DK, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  piece(ctx, cutPoly(inner, 9702, 0.6, 10), FUR_LT, { grainA: 0.05, edge: null });
  // fur strokes along the tail
  ctx.strokeStyle = 'rgba(255,240,220,0.35)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const p = outer[3 + k * 3]; if (!p) break; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 12, p[1] + 6); ctx.stroke(); }
  if (q.tailBow) {
    const pop = q.tailBowPop ?? 1;
    if (pop > 0.01) drawBow(ctx, tip[0] + 18, tip[1] + 30, 1.3 * pop, q.tailBow, { rot: -0.3, glow: 1 - clamp((q.tailBowT ?? 99) / 24) });
  }
  // feet: standing flat, or hanging loose when lifted
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) {
    const fx = sx * lerp(20, 12, dangle), fy = lerp(-6, 6, dangle), rot = dangle * sx * 0.5;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(rot);
    piece(ctx, cutCircle(8, 0, 20, 9, 9703 + sx, 0.5, 18), FUR_DK, { margin: 2.5, grainA: 0.05 });
    ctx.restore();
  }
  // body
  const g = ctx.createRadialGradient(-10, -90, 6, 0, -60, 80);
  g.addColorStop(0, FUR_LT); g.addColorStop(0.55, FUR); g.addColorStop(1, FUR_DK);
  piece(ctx, cutCircle(0, -56, 40, 50, 9705, 0.8, 40), g, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  piece(ctx, cutCircle(4, -48, 24, 32, 9706, 0.5, 30), BELLY, { grainA: 0.04, edge: null });
  // head
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) {
    // tufted ears
    piece(ctx, cutPoly([[sx * 14, -160], [sx * 22, -196], [sx * 30, -210], [sx * 36, -192], [sx * 38, -158]], 9707 + sx, 0.5, 8), FUR, { margin: 2.5, grainA: 0.06 });
  }
  const hg = ctx.createRadialGradient(-8, -150, 6, 0, -132, 56);
  hg.addColorStop(0, FUR_LT); hg.addColorStop(0.6, FUR); hg.addColorStop(1, FUR_DK);
  piece(ctx, cutCircle(0, -132, 42, 38, 9709, 0.7, 36), hg, { margin: 3, grainA: 0.07 });
  noShadow(ctx);
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 20, -164], [sx * 25, -188], [sx * 31, -164]], 9710 + sx, 0.3, 6), '#F4B98A', { grainA: 0, edge: null });
  // cheeks + muzzle
  piece(ctx, cutCircle(0, -114, 26, 17, 9712, 0.4, 26), BELLY, { grainA: 0.03, edge: null });
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 28, -118, 9, 6, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,120,150,0.45)'; ctx.fill(); }
  // eyes
  const ey = q.eyes || 'open';
  const [lx, ly] = q.look || [0, 0];
  for (const sx of [-1, 1]) {
    const ex = sx * 16, eyY = -140;
    ctx.lineCap = 'round'; ctx.strokeStyle = C.ink;
    if (ey === 'happy') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY + 5, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (ey === 'closed') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY - 3, 9, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const big = ey === 'wide' ? 1.25 : 1;
    ctx.beginPath(); ctx.ellipse(ex, eyY, 11 * big, 13 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 2.2; ctx.stroke();
    const pr = ey === 'wide' ? 5 : 7;
    const px = ex + clamp(lx, -1, 1) * 4.5, py = eyY + clamp(ly, -1, 1) * 5;
    ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(px + 2.2, py - 2.4, pr * 0.36, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    if (ey === 'determined') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex - 13 * sx * -1 - 0, eyY - 17 + 4 * sx); ctx.lineTo(ex + 13, eyY - 17 - 4 * sx); ctx.stroke(); }
  }
  // nose + mouth + buck teeth
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -122, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  const m = q.mouth || 'smile';
  const teeth = (y) => { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-6, y, 5.5, 8); ctx.fillRect(0.5, y, 5.5, 8); ctx.lineWidth = 1.5; ctx.strokeRect(-6, y, 5.5, 8); ctx.strokeRect(0.5, y, 5.5, 8); };
  if (m === 'open' || m === 'laugh') {
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-14, -112); ctx.quadraticCurveTo(0, m === 'laugh' ? -86 : -90, 14, -112); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, -98, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    teeth(-113);
  } else if (m === 'o') { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -106, 6, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-14, -113); ctx.quadraticCurveTo(0, -102, 14, -113); ctx.stroke(); teeth(-111); }
  else { ctx.beginPath(); ctx.moveTo(-10, -112); ctx.quadraticCurveTo(-5, -106, 0, -112); ctx.quadraticCurveTo(5, -106, 10, -112); ctx.stroke(); teeth(-111); }
  // arms
  if (q.hold === 'up') {
    for (const sx of [-1, 1]) {
      const sh = [sx * 28, -92], hd = [sx * 12, -214], el = [sx * 34, -150];
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
      ctx.strokeStyle = FUR; ctx.lineWidth = 13; ctx.stroke();
      ctx.beginPath(); ctx.arc(hd[0], hd[1], 8, 0, Math.PI * 2); ctx.fillStyle = FUR_DK; ctx.fill();
      splitPin(ctx, sh[0], sh[1], 3.6);
    }
  } else if (q.reach || q.hold === 'bow') {
    // both paws forward at chest height, holding (or tying) a bow
    if (q.hold === 'bow' && q.holdCol) drawBow(ctx, 44, -70, 0.85, q.holdCol, {});
    for (const sx of [-1, 1]) {
      const sh = [sx * 28, -92], el = [sx * 30 + 18, -64], hd = [36 + sx * 10, -70];
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
      ctx.strokeStyle = FUR; ctx.lineWidth = 13; ctx.stroke();
      ctx.beginPath(); ctx.arc(hd[0], hd[1], 7.5, 0, Math.PI * 2); ctx.fillStyle = FUR_DK; ctx.fill();
      splitPin(ctx, sh[0], sh[1], 3.6);
    }
  } else { arm(ctx, -1, q.armL ?? 15); arm(ctx, 1, q.armR ?? 15); }
  ctx.restore();
  // paw position for attaching a string (caller's coords, hold 'up'), following the body rotation
  const r = (q.rot || 0) * D2R, L = 214 * s * (q.squashY ?? 1);
  // the tail tip (where the 21st bow goes), through the same transform as the drawing
  const tx0 = (tip[0] + 18) * s * dir * (q.squashX ?? 1), ty0 = (tip[1] + 30) * s * (q.squashY ?? 1);
  const tailTip = [q.x + tx0 * Math.cos(r) - ty0 * Math.sin(r), q.y - (q.hop || 0) + tx0 * Math.sin(r) + ty0 * Math.cos(r)];
  return { paw: [q.x + Math.sin(r) * L, q.y - (q.hop || 0) - Math.cos(r) * L], tailTip };
}
