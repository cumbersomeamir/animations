// Cut-paper raccoon puppets + party props (new for english-29), built like the approved puppets: layered paper with white
// cut margins, brass split pins at the shoulders, soft offset shadows.
// drawRaccoon(ctx, r) — Rocco the chef: r = { x, y (feet), s, eyes: open|happy|wide|closed, mouth: smile|open|o|gulp,
//   look: [dx, dy], armL, armR (deg, 0 = down, + = raised outward), hold (0..1: paws together in front holding the tiny
//   cake), hop, lean (deg), squash, sweat (0..1), tailWag }
// drawGuest(ctx, x, y, s, o) — a guest raccoon head with a party hat (the counted guests; all identical)
// drawBalloon(ctx, x, y, s, o) — the chart's balloon icon; drawTinyCake / drawGiantCake
import { C, cutPoly, cutCircle, roundRectPts, pathFrom, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

const FUR = '#6E6889', FUR_LT = '#857FA0', FUR_DK = '#47415E', MASK = '#221D36', MUZZLE = '#F4F1FA';

function face(ctx, cx, cy, R, o) {
  // head with ears, black mask, white muzzle, nose; o = { eyes, mouth, look }
  for (const sx of [-1, 1]) {
    piece(ctx, cutPoly([[cx + sx * R * 0.35, cy - R * 0.7], [cx + sx * R * 0.9, cy - R * 1.12], [cx + sx * R * 1.0, cy - R * 0.45]], 9900 + sx, 0.4, 6), FUR, { margin: 2.5, grainA: 0.05 });
    ctx.beginPath(); ctx.moveTo(cx + sx * R * 0.5, cy - R * 0.72); ctx.lineTo(cx + sx * R * 0.86, cy - R * 0.98); ctx.lineTo(cx + sx * R * 0.9, cy - R * 0.56); ctx.closePath(); ctx.fillStyle = MASK; ctx.fill();
  }
  piece(ctx, cutCircle(cx, cy, R, R * 0.92, 9910, 0.6, 32), FUR_LT, { margin: 2.5, grainA: 0.05 });
  piece(ctx, cutCircle(cx, cy + R * 0.28, R * 0.7, R * 0.5, 9911, 0.4, 24), MUZZLE, { grainA: 0.02, edge: null });
  // the mask: two lobes joined over the nose
  ctx.fillStyle = MASK; ctx.beginPath();
  ctx.ellipse(cx - R * 0.42, cy - R * 0.12, R * 0.42, R * 0.26, -0.18, 0, Math.PI * 2);
  ctx.ellipse(cx + R * 0.42, cy - R * 0.12, R * 0.42, R * 0.26, 0.18, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - R * 0.2, cy - R * 0.22, R * 0.4, R * 0.16);
  ctx.fillStyle = MUZZLE; ctx.beginPath(); ctx.moveTo(cx - R * 0.12, cy - R * 0.62); ctx.lineTo(cx + R * 0.12, cy - R * 0.62); ctx.lineTo(cx, cy - R * 0.2); ctx.closePath(); ctx.fill();
  const ey = o.eyes || 'open', [lx, ly] = o.look || [0, 0];
  for (const sx of [-1, 1]) {
    const ex = cx + sx * R * 0.4, eyY = cy - R * 0.12;
    ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
    if (ey === 'happy') { ctx.lineWidth = R * 0.09; ctx.beginPath(); ctx.arc(ex, eyY + R * 0.06, R * 0.16, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (ey === 'closed') { ctx.lineWidth = R * 0.08; ctx.beginPath(); ctx.arc(ex, eyY - R * 0.04, R * 0.15, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const r = R * (ey === 'wide' ? 0.22 : 0.18);
    ctx.beginPath(); ctx.arc(ex, eyY, r, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + lx * r * 0.35, eyY + ly * r * 0.35, r * (ey === 'wide' ? 0.42 : 0.55), 0, Math.PI * 2); ctx.fillStyle = MASK; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + lx * r * 0.35 + r * 0.18, eyY + ly * r * 0.35 - r * 0.18, r * 0.18, 0, Math.PI * 2); ctx.fillStyle = '#FFF'; ctx.fill();
  }
  ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.14, R * 0.15, R * 0.1, 0, 0, Math.PI * 2); ctx.fillStyle = MASK; ctx.fill();
  const m = o.mouth || 'smile';
  ctx.strokeStyle = MASK; ctx.fillStyle = MASK; ctx.lineWidth = R * 0.06; ctx.lineCap = 'round';
  if (m === 'open') { ctx.beginPath(); ctx.moveTo(cx - R * 0.2, cy + R * 0.3); ctx.quadraticCurveTo(cx, cy + R * 0.62, cx + R * 0.2, cy + R * 0.3); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.45, R * 0.09, R * 0.05, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.38, R * 0.08, R * 0.11, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'gulp') { ctx.beginPath(); ctx.moveTo(cx - R * 0.2, cy + R * 0.38); for (let k = 0; k <= 4; k++) ctx.lineTo(cx - R * 0.2 + k * R * 0.1, cy + R * (k % 2 ? 0.32 : 0.4)); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(cx, cy + R * 0.2, R * 0.2, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
}

export function drawRaccoon(ctx, r) {
  const s = r.s ?? 1;
  ctx.save();
  ctx.translate(r.x, r.y - (r.hop || 0));
  ctx.rotate((r.lean || 0) * D2R);
  ctx.scale(s * (r.squashX ?? 1), s * (r.squash ?? 1));
  // striped bushy tail (behind)
  withShadow(ctx, 6, 0.28);
  ctx.save(); ctx.translate(40, -70); ctx.rotate((-20 + 8 * Math.sin(r.tailWag || 0)) * D2R);
  const tail = [[-14, 14], [34, -2], [78, -40], [108, -92], [118, -146], [104, -178], [76, -170], [70, -128], [52, -84], [20, -46], [-18, -20]];
  piece(ctx, cutPoly(tail, 9920, 0.8, 10), FUR, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  ctx.save(); pathFrom(ctx, tail); ctx.clip(); ctx.fillStyle = MASK;
  for (const [tx, ty, ang] of [[22, -12, -0.5], [62, -50, -0.8], [92, -100, -1.15], [106, -150, -1.4]]) { ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang); ctx.fillRect(-40, -9, 80, 18); ctx.restore(); }
  ctx.restore();
  ctx.restore();
  withShadow(ctx, 6, 0.28);
  // feet
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 26, -8, 24, 11, 9925 + sx, 0.5, 18), FUR_DK, { margin: 2.5, grainA: 0.04 });
  // body + apron
  piece(ctx, cutCircle(0, -96, 64, 84, 9930, 0.8, 40), FUR, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  piece(ctx, cutPoly([[-44, -132], [44, -132], [52, -30], [-52, -30]], 9931, 0.5, 10), C.violet, { margin: 2, grainA: 0.05 });
  piece(ctx, cutPoly([[-44, -148], [44, -148], [44, -132], [-44, -132]], 9932, 0.3, 8), C.violet, { grainA: 0.04, edge: null });
  ctx.fillStyle = C.yellow; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 7 : 16; const px = Math.cos(a) * rr, py = -82 + Math.sin(a) * rr; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fill();
  // arms (shoulders on split pins); hold → paws meet in front at chest height
  const hold = clamp(r.hold ?? 0);
  for (const [sx, a] of [[-1, r.armL ?? 10], [1, r.armR ?? 10]]) {
    const sh = [sx * 56, -146];
    const free = [sh[0] + sx * Math.sin(a * D2R) * 78, sh[1] + Math.cos(a * D2R) * 78];
    const paw = [lerp(free[0], sx * 26, hold), lerp(free[1], -96, hold)];
    ctx.lineCap = 'round'; ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...paw); ctx.stroke();
    ctx.strokeStyle = FUR; ctx.lineWidth = 24; ctx.stroke();
    ctx.beginPath(); ctx.arc(paw[0], paw[1], 14, 0, Math.PI * 2); ctx.fillStyle = FUR_DK; ctx.fill();
    splitPin(ctx, sh[0], sh[1], 5);
  }
  // head + chef hat
  ctx.save(); ctx.translate(0, -214);
  withShadow(ctx, 6, 0.28);
  face(ctx, 0, 0, 66, r);
  noShadow(ctx);
  withShadow(ctx, 4, 0.25);
  piece(ctx, cutPoly([[-44, -46], [44, -46], [40, -64], [58, -92], [30, -118], [0, -104], [-30, -118], [-58, -92], [-40, -64]], 9940, 0.8, 10), '#FFFDF8', { margin: 2, grainA: 0.05, edge: 'rgba(42,22,80,0.35)' });
  noShadow(ctx);
  ctx.fillStyle = 'rgba(42,22,80,0.15)'; ctx.fillRect(-44, -62, 88, 8);
  ctx.restore();
  if (r.sweat > 0.05) { ctx.save(); ctx.globalAlpha = r.sweat; ctx.fillStyle = '#7DD8FF'; ctx.beginPath(); ctx.moveTo(74, -268); ctx.quadraticCurveTo(88, -244, 74, -236); ctx.quadraticCurveTo(60, -244, 74, -268); ctx.fill(); ctx.restore(); }
  ctx.restore();
}

/** the world position of Rocco's held plate (cake sits on it) */
export function plateAt(r) {
  const s = r.s ?? 1;
  return [r.x + Math.sin((r.lean || 0) * D2R) * 96 * s, r.y - (r.hop || 0) - 96 * s * (r.squash ?? 1)];
}

export function drawGuest(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y - (o.bob || 0)); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  withShadow(ctx, 4, 0.25);
  face(ctx, 0, 0, 28, { eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', look: [0, 0] });
  noShadow(ctx);
  // party hat
  piece(ctx, cutPoly([[-15, -22], [15, -22], [2, -58], [-2, -58]], 9950, 0.3, 6), C.orange, { margin: 2, grainA: 0.03 });
  ctx.beginPath(); ctx.arc(0, -59, 5.5, 0, Math.PI * 2); ctx.fillStyle = C.yellow; ctx.fill();
  ctx.restore();
}

export function drawBalloon(ctx, x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.squashX ?? 1), s * (o.squashY ?? 1));
  if (o.glow > 0.02) { const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 70); g.addColorStop(0, `rgba(249,227,14,${0.7 * o.glow})`); g.addColorStop(1, 'rgba(249,227,14,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(42,22,80,0.6)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(-8, 56, 0, 70); ctx.stroke();
  withShadow(ctx, 4, 0.25);
  piece(ctx, cutCircle(0, 0, 30, 38, 9960, 0.5, 26), C.purple, { margin: 2.5, grainA: 0.04 });
  noShadow(ctx);
  ctx.beginPath(); ctx.moveTo(-6, 36); ctx.lineTo(6, 36); ctx.lineTo(0, 44); ctx.closePath(); ctx.fillStyle = C.purple; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-11, -14, 6, 11, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawTinyCake(ctx, x, y, s = 1, lit = 1) {
  // a very small one-layer cake on a plate (base centre at x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  withShadow(ctx, 4, 0.25);
  piece(ctx, cutCircle(0, 2, 44, 8, 9970, 0.3, 20), '#FFFDF8', { margin: 1.5, grainA: 0.02, edge: 'rgba(42,22,80,0.35)' });
  piece(ctx, cutPoly(roundRectPts(-26, -30, 52, 30, 8), 9971, 0.3, 8), '#F7C9E0', { margin: 2, grainA: 0.04 });
  noShadow(ctx);
  ctx.fillStyle = '#FFFDF8'; ctx.beginPath(); ctx.moveTo(-26, -24); for (let k = 0; k <= 6; k++) ctx.quadraticCurveTo(-26 + k * 8.7 + 4, -16 + (k % 2 ? 4 : 0), -26 + (k + 1) * 8.7, -24); ctx.lineTo(26, -30); ctx.lineTo(-26, -30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.orange; ctx.fillRect(-2, -46, 4, 16);
  if (lit > 0.02) { ctx.fillStyle = `rgba(249,227,14,${lit})`; ctx.beginPath(); ctx.ellipse(0, -52, 4, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

export function drawGiantCake(ctx, x, y, s = 1, o = {}) {
  // a three-tier birthday cake on a wheeled trolley (base centre at x, y); o.wheel (rad), o.candles (0..1 lit)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  withShadow(ctx, 10, 0.3);
  piece(ctx, cutPoly(roundRectPts(-130, -46, 260, 22, 6), 9980, 0.4, 10), C.kraft, { margin: 2.5, grainA: 0.08 });
  noShadow(ctx);
  for (const wx of [-96, 96]) { ctx.save(); ctx.translate(wx, -14); ctx.rotate(o.wheel || 0); piece(ctx, cutCircle(0, 0, 16, 16, 9981 + wx, 0.3, 16), C.deep, { margin: 2, grainA: 0 }); ctx.strokeStyle = '#FFF1B8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke(); ctx.restore(); splitPin(ctx, wx, -14, 4); }
  const tiers = [[-110, -150, 220, 104, '#F7C9E0'], [-80, -240, 160, 90, C.lilac], [-52, -312, 104, 72, '#F7C9E0']];
  for (const [tx, ty, tw, th, col] of tiers) {
    withShadow(ctx, 6, 0.25);
    piece(ctx, cutPoly(roundRectPts(tx, ty, tw, th, 14), 9985 + tw, 0.5, 10), col, { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    ctx.fillStyle = '#FFFDF8'; ctx.beginPath(); ctx.moveTo(tx, ty + 10);
    const n = Math.round(tw / 20); for (let k = 0; k < n; k++) ctx.quadraticCurveTo(tx + (k + 0.5) * (tw / n), ty + 28 + (k % 2 ? 6 : 0), tx + (k + 1) * (tw / n), ty + 10);
    ctx.lineTo(tx + tw, ty); ctx.lineTo(tx, ty); ctx.closePath(); ctx.fill();
    for (let k = 0; k < n; k += 2) { ctx.beginPath(); ctx.arc(tx + (k + 0.5) * (tw / n), ty + th * 0.62, 5, 0, Math.PI * 2); ctx.fillStyle = k % 4 ? C.orange : C.cyan; ctx.fill(); }
  }
  for (const cx of [-30, 0, 30]) { ctx.fillStyle = C.orange; ctx.fillRect(cx - 3, -344, 6, 32); if ((o.candles ?? 0) > 0.02) { const g = ctx.createRadialGradient(cx, -352, 1, cx, -352, 22); g.addColorStop(0, `rgba(255,236,130,${0.9 * o.candles})`); g.addColorStop(1, 'rgba(255,236,130,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, -352, 22, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.ellipse(cx, -352, 4.5, 8, 0, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore();
}
