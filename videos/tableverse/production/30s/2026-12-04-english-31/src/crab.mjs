// Cut-paper crab puppet (new for english-31), built like the approved puppets: layered paper with white cut margins,
// brass split pins at the shoulder hinges, soft offset shadows. Front view: eyes on stalks, two big pincers, three legs
// a side. A generic friendly beach crab (not any existing character).
// drawCrab(ctx, c) with c = { x, y (feet), s, hop, rot (deg, about the feet), squash,
//   armL, armR (deg: 0 = straight down, 90 = straight out, 160 = up), openL, openR (pincer 0 shut … 1 open),
//   eyes: open|wide|happy|closed|squint|determined, look [dx, dy] (-1..1), droop (0..1 eye stalks sag),
//   mouth: smile|open|gasp|grin|flat|frown|whistle, leg (scuttle phase, rad), legAmp (0..1),
//   tint (body colour), hat (the captain's cap), fish (0..1 a fish sitting on the head), fishT (tail flap phase),
//   wet (0..1 water drips), cloud (0..1 a little rain cloud of gloom), cloudT, scale (pop-in, 0..1) }
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { D2R, clamp } from './util.mjs';

export const CRAB = '#EE4B2B';
const CRAB_LT = '#FF7D57', CRAB_DK = '#B5301A', CHEEK = 'rgba(255,170,200,0.75)';
const SHOULDER = [46, -50], ARM_LEN = 30;

function lighten(hex, k) {
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(v + (255 - v) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

/** local (unscaled, unrotated) wrist position for an arm */
function wrist(side, deg) {
  const a = deg * D2R;
  return [side * SHOULDER[0] + side * Math.sin(a) * ARM_LEN, SHOULDER[1] + Math.cos(a) * ARM_LEN];
}

function pincer(ctx, side, deg, open, tint, seed) {
  // the claw is drawn in a frame pointing along the arm; the upper jaw swings open about its pivot
  const [wx, wy] = wrist(side, deg);
  const a = deg * D2R;
  const dir = Math.atan2(Math.cos(a), side * Math.sin(a));
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(dir);
  if (side < 0) ctx.scale(1, -1);
  withShadow(ctx, 4, 0.25);
  piece(ctx, cutCircle(16, 2, 21, 17, seed, 0.6, 26), tint, { margin: 2.5, grainA: 0.06 });
  // lower (fixed) jaw
  piece(ctx, cutPoly([[24, 4], [40, 10], [54, 8], [60, 2], [46, 2], [30, -2]], seed + 1, 0.4, 6), tint, { margin: 2.5, grainA: 0.05 });
  // upper jaw on its pivot
  ctx.save(); ctx.translate(28, -6); ctx.rotate(-0.75 * clamp(open));
  piece(ctx, cutPoly([[-2, 0], [12, -10], [28, -10], [36, -4], [24, -2], [8, 4]], seed + 2, 0.4, 6), tint, { margin: 2.5, grainA: 0.05 });
  ctx.restore();
  noShadow(ctx);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(10, -4, 8, 4, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawFish(ctx, x, y, s, rot, flap) {
  // small cut-paper fish (yellow with violet stripes): it ends up as the captain's "hat"
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  withShadow(ctx, 4, 0.25);
  ctx.save(); ctx.translate(-30, 0); ctx.rotate(0.45 * Math.sin(flap));
  piece(ctx, cutPoly([[2, 0], [-22, -16], [-16, 0], [-22, 16]], 3101, 0.4, 6), C.orange, { margin: 2.5, grainA: 0.04 });
  ctx.restore();
  piece(ctx, cutCircle(0, 0, 34, 18, 3102, 0.5, 26), C.yellow, { margin: 2.5, grainA: 0.05 });
  noShadow(ctx);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = C.violet; for (const sx of [-14, 2]) ctx.fillRect(sx, -20, 7, 40);
  ctx.restore();
  ctx.beginPath(); ctx.arc(20, -4, 6, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  ctx.beginPath(); ctx.arc(21.5, -4, 3, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
  ctx.beginPath(); ctx.ellipse(32, 4, 3, 2, 0, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
  ctx.restore();
}

export function drawCrab(ctx, c) {
  const s = (c.s ?? 1) * (c.scale ?? 1), sq = c.squash ?? 1, tint = c.tint || CRAB;
  if (s < 0.01) return;
  if (c.onlyCloud) { ctx.save(); ctx.translate(c.x, c.y - (c.hop || 0)); ctx.scale(s, s); drawCloud(ctx, c); ctx.restore(); return; }
  ctx.save();
  // contact shadow on the sand (stays on the ground while the crab hops)
  ctx.fillStyle = `rgba(90,50,20,${0.22 * clamp(1 - (c.hop || 0) / 120)})`;
  ctx.beginPath(); ctx.ellipse(c.x, c.y + 2 * s, 70 * s, 12 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(c.x, c.y - (c.hop || 0));
  if (c.rot) ctx.rotate(c.rot * D2R);
  ctx.scale(s / Math.sqrt(sq), s * sq);
  const legT = c.leg || 0, legA = c.legAmp || 0;
  // legs (behind the body): three a side, hinged at the hips; they tap up and down when scuttling
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) {
    const lift = legA * Math.max(0, Math.sin(legT + i * 2.1 + (side > 0 ? Math.PI : 0))) * 12;
    const hip = [side * (24 + 8 * i), -34 + 6 * i], knee = [side * (52 + 10 * i), -36 + 8 * i - lift], foot = [side * (60 + 12 * i), -2 - lift * 0.6];
    for (const [w, col] of [[10, C.ink], [6, i === 1 ? CRAB_DK : tint]]) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...knee); ctx.lineTo(...foot); ctx.stroke();
    }
  }
  // eye stalks + eyes (behind the body top)
  const look = c.look || [0, 0], droop = clamp(c.droop || 0), ey = c.eyes || 'open';
  const eyePos = [];
  for (const side of [-1, 1]) {
    const bx = side * 16, by = -70, tx = side * (22 + 14 * droop), ty = -104 + 26 * droop;
    ctx.strokeStyle = C.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(side * 16, -92 + 10 * droop, tx, ty); ctx.stroke();
    ctx.strokeStyle = tint; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(side * 16, -92 + 10 * droop, tx, ty); ctx.stroke();
    eyePos.push([tx, ty]);
  }
  // body (carapace)
  withShadow(ctx, 6, 0.28);
  const g = ctx.createRadialGradient(-14, -64, 6, 0, -44, 60);
  g.addColorStop(0, lighten(tint, 0.2)); g.addColorStop(1, tint);
  piece(ctx, cutCircle(0, -44, 52, 34, 3001, 0.9, 40), g, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  // a scalloped carapace rim + spots
  ctx.strokeStyle = 'rgba(120,30,10,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); for (let k = 0; k < 7; k++) { const px = -42 + k * 14; ctx.moveTo(px - 6, -68 + Math.abs(k - 3) * 2); ctx.quadraticCurveTo(px, -74 + Math.abs(k - 3) * 2, px + 6, -68 + Math.abs(k - 3) * 2); } ctx.stroke();
  ctx.fillStyle = 'rgba(181,48,26,0.45)';
  for (const [px, py, r] of [[-30, -52, 4], [32, -56, 3.5], [24, -30, 3]]) { ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill(); }
  // cheeks
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 30, -36, 8, 5, 0, 0, Math.PI * 2); ctx.fillStyle = CHEEK; ctx.fill(); }
  // mouth
  const mo = c.mouth || 'smile';
  ctx.fillStyle = C.ink; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
  if (mo === 'open') { ctx.beginPath(); ctx.ellipse(0, -32, 9, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FF9EC0'; ctx.beginPath(); ctx.ellipse(0, -28.5, 5.5, 3, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (mo === 'gasp') { ctx.beginPath(); ctx.ellipse(0, -30, 8, 11, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (mo === 'grin') { ctx.beginPath(); ctx.moveTo(-16, -38); ctx.quadraticCurveTo(0, -18, 16, -38); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-8, -37, 16, 4); }
  else if (mo === 'flat') { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-9, -32); ctx.lineTo(9, -32); ctx.stroke(); }
  else if (mo === 'frown') { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, -24, 10, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
  else if (mo === 'whistle') {
    ctx.beginPath(); ctx.arc(0, -33, 5, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(4, -33); ctx.rotate(0.25);
    piece(ctx, cutPoly(roundRectPts(0, -7, 30, 14, 6), 3009, 0.3, 6), C.yellow, { margin: 2, grainA: 0.03 });
    ctx.beginPath(); ctx.arc(26, 0, 9, 0, Math.PI * 2); ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = C.brassDk; ctx.stroke();
    ctx.restore();
  } else { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, -40, 10, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
  // the captain's cap: violet with a white band and a gold star
  if (c.hat) {
    ctx.save(); ctx.translate(0, -70); ctx.rotate(-0.1); ctx.scale(0.82, 0.82);
    withShadow(ctx, 4, 0.25);
    piece(ctx, cutPoly([[-30, 0], [-26, -20], [-10, -30], [14, -30], [28, -20], [32, 0]], 3011, 0.5, 8), C.violet, { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    piece(ctx, cutPoly(roundRectPts(-36, -4, 72, 10, 5), 3012, 0.3, 8), '#FFFDF8', { grainA: 0.03 });
    ctx.fillStyle = C.yellow; ctx.beginPath();
    for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 3.5 : 8; ctx.lineTo(Math.cos(a) * rr, -17 + Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // eyes
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1, [tx, ty] = eyePos[i];
    ctx.lineWidth = 3; ctx.strokeStyle = C.ink;
    if (ey === 'happy') { ctx.beginPath(); ctx.arc(tx, ty + 4, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 4; ctx.stroke(); continue; }
    if (ey === 'closed' || ey === 'squint') {
      ctx.beginPath(); ctx.arc(tx, ty, 13, 0, Math.PI * 2); ctx.fillStyle = tint; ctx.fill(); ctx.stroke();
      ctx.lineWidth = 3.5; ctx.beginPath();
      if (ey === 'squint') { ctx.moveTo(tx - 7 * side, ty - 6); ctx.lineTo(tx + 5 * side, ty); ctx.lineTo(tx - 7 * side, ty + 6); }
      else { ctx.arc(tx, ty - 2, 8, Math.PI * 0.15, Math.PI * 0.85); }
      ctx.stroke(); continue;
    }
    const r = ey === 'wide' ? 15 : 13;
    ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
    const pr = ey === 'wide' ? 4 : 6.5;
    ctx.beginPath(); ctx.arc(tx + look[0] * 5, ty + look[1] * 5, pr, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(tx + look[0] * 5 + 2, ty + look[1] * 5 - 2.5, 1.8, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    if (ey === 'determined') {
      // a lid slanting down towards the middle: a brave, determined look
      ctx.save(); ctx.beginPath(); ctx.arc(tx, ty, r + 1.5, 0, Math.PI * 2); ctx.clip();
      ctx.beginPath(); ctx.moveTo(tx - 20, ty - 20); ctx.lineTo(tx + 20, ty - 20); ctx.lineTo(tx + 20 * -side, ty - 6 + 6); ctx.lineTo(tx + 20 * side, ty - 12); ctx.closePath();
      ctx.fillStyle = tint; ctx.fill(); ctx.restore();
      ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tx + 14 * side, ty - 12); ctx.lineTo(tx - 14 * side, ty - 2); ctx.stroke();
    }
  }
  // arms + pincers (hinged on split pins at the shoulders)
  for (const side of [-1, 1]) {
    let deg = side < 0 ? (c.armL ?? 40) : (c.armR ?? 40);
    let open = side < 0 ? (c.openL ?? 0.2) : (c.openR ?? 0.2);
    const sh = [side * SHOULDER[0], SHOULDER[1]], [wx, wy] = wrist(side, deg);
    for (const [w, col] of [[12, C.ink], [7, tint]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(wx, wy); ctx.stroke(); }
    pincer(ctx, side, deg, open, tint, side < 0 ? 3030 : 3040);
    splitPin(ctx, sh[0], sh[1], 4);
  }
  // a fish balancing on top of the eye stalks like a hat
  if (c.fish > 0) drawFish(ctx, 0, -134, 0.9, -0.08 + 0.06 * Math.sin(c.fishT || 0), c.fishT || 0);
  if (c.cloud > 0) drawCloud(ctx, c);
  // water drips
  if (c.wet > 0) {
    const t = c.wetT || 0;
    for (let k = 0; k < 6; k++) {
      const px = -44 + k * 18, ph = ((t * 0.07 + k * 0.37) % 1);
      ctx.globalAlpha = clamp(c.wet) * (1 - ph);
      ctx.fillStyle = '#BFF6FF';
      ctx.beginPath(); ctx.ellipse(px, -12 + ph * 40, 3.5, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = `rgba(255,255,255,${0.35 * clamp(c.wet)})`; ctx.beginPath(); ctx.ellipse(-18, -62, 16, 6, -0.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawCloud(ctx, c) {
  // a little rain cloud of gloom (the crab that is left over again)
  {
    const k = clamp(c.cloud), t = c.cloudT || 0;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(0, -122 + 10 * (1 - k)); ctx.scale(1.3, 1.3); // just above the drooping eyes, under the row in front
    ctx.fillStyle = 'rgba(190,215,255,0.9)';
    for (let d = 0; d < 5; d++) { const ph = (t * 0.08 + d * 0.31) % 1; ctx.beginPath(); ctx.ellipse(-24 + d * 12, 12 + ph * 20, 2.5, 5, 0, 0, Math.PI * 2); ctx.fill(); }
    withShadow(ctx, 4, 0.2);
    piece(ctx, cutPoly([[-38, 10], [-40, -2], [-26, -14], [-10, -22], [8, -20], [24, -14], [38, -4], [36, 10]], 3050, 0.8, 8), '#8E97B8', { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    ctx.restore();
  }
}

/** world position of a pincer tip (for linking claws in the crab wall) */
export function clawTip(c, side) {
  const s = (c.s ?? 1) * (c.scale ?? 1);
  const deg = side < 0 ? (c.armL ?? 40) : (c.armR ?? 40);
  const [wx, wy] = wrist(side, deg);
  const a = deg * D2R;
  const ex = wx + side * Math.sin(a) * 48, ey = wy + Math.cos(a) * 48;
  return [c.x + ex * s, c.y - (c.hop || 0) + ey * s];
}
