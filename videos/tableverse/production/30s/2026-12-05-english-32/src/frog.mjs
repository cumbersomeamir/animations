// Cut-paper frog puppet — the approved english-25 frog (same body, belly, spots, eyes, grin, blush, bow tie and cap),
// rebuilt standing up for english-32: split-pin arms that wave, hold or toss a stone, legs that stretch out on a jump,
// and a third accessory (a cyan neckerchief) so the three frogs read as three different characters.
// drawFrog(ctx, f) with f = { x, y (feet), s, hop, rot (deg), squashX, squashY, eyes: open|happy|wide|closed|wink|determined,
//   look: [dx, dy], mouth: smile|open|o|grin|laugh|frown, armL, armR (deg: 0 = down, 90 = out, 150 = up),
//   hold: null|'chest'|'up' (a stone held in both hands), holdTint, holdR (stone radius in local units), legs (0 = standing, 1 = stretched in a jump),
//   tie (bow tie colour), cap (bool), scarf (neckerchief colour), scale (pop-in) }
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';
import { drawStone } from './river.mjs';

export const SKIN = '#58C98B', SKIN_DK = '#2E9A63', BELLY = '#E9F7D8';

function arm(ctx, sx, ang, len = 44) {
  // a two-segment paper arm on a split pin at the shoulder; ang in degrees (0 = hanging down, 90 = straight out, 150 = up)
  const sh = [sx * 56, -80];
  const a = ang * D2R;
  const el = [sh[0] + sx * Math.sin(a) * len * 0.55, sh[1] + Math.cos(a) * len * 0.55];
  const a2 = a + 0.35;
  const hd = [el[0] + sx * Math.sin(a2) * len * 0.5, el[1] + Math.cos(a2) * len * 0.5];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
  ctx.strokeStyle = SKIN; ctx.lineWidth = 15; ctx.stroke();
  // webbed hand: three round fingertips
  for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.arc(hd[0] + k * 7 * Math.cos(a2), hd[1] - k * 7 * Math.sin(a2) * sx + 3, 6.5, 0, Math.PI * 2); ctx.fillStyle = SKIN_DK; ctx.fill(); }
  splitPin(ctx, sh[0], sh[1], 4);
  return hd;
}

function holdArms(ctx, up, stone, tint, r = 40) {
  // both hands round one stone: in front of the chest, or lifted over the head
  const hy = up ? -214 : -52;
  if (up) drawStone(ctx, 0, hy - 6, r, tint, 77);
  for (const sx of [-1, 1]) {
    const sh = [sx * 56, -80], hd = [sx * 36, hy];
    const el = up ? [sx * 74, -150] : [sx * 70, -54];
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
    ctx.strokeStyle = SKIN; ctx.lineWidth = 15; ctx.stroke();
    splitPin(ctx, sh[0], sh[1], 4);
  }
  if (!up && stone) drawStone(ctx, 0, hy + 4, r, tint, 77);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 36, hy + (up ? 0 : -6), 9, 0, Math.PI * 2); ctx.fillStyle = SKIN_DK; ctx.fill(); }
}

export function drawFrog(ctx, fr) {
  const s = (fr.s ?? 1) * (fr.scale ?? 1);
  if (s <= 0.001) return;
  ctx.save();
  ctx.translate(fr.x, fr.y - (fr.hop || 0));
  ctx.rotate((fr.rot || 0) * D2R);
  ctx.scale(s * (fr.squashX ?? 1), s * (fr.squashY ?? 1));
  const legs = clamp(fr.legs || 0);
  // back legs: folded (standing) or stretched long behind and below (mid-jump)
  withShadow(ctx, 6, 0.26);
  for (const sx of [-1, 1]) {
    if (legs < 0.5) {
      piece(ctx, cutCircle(sx * 58, -22, 34, 24, 9601 + sx, 0.6, 26), SKIN_DK, { margin: 2.5, grainA: 0.06 });
      piece(ctx, cutPoly([[sx * 62, -6], [sx * 98, 4], [sx * 104, -6], [sx * 92, -14], [sx * 70, -14]], 9603 + sx, 0.4, 8), C.orange, { margin: 2, grainA: 0.03 });
    } else {
      const k = (legs - 0.5) * 2;
      const kx = sx * lerp(70, 54, k), ky = lerp(10, 40, k), fx = sx * lerp(96, 40, k), fy = lerp(14, 84, k);
      piece(ctx, cutPoly([[sx * 30, -40], [sx * 66, -44], [kx + sx * 12, ky], [kx - sx * 8, ky + 6], [sx * 22, -10]], 9605 + sx, 0.5, 8), SKIN_DK, { margin: 2.5, grainA: 0.06 });
      piece(ctx, cutPoly([[kx - sx * 6, ky - 4], [kx + sx * 10, ky], [fx + sx * 8, fy], [fx - sx * 6, fy + 4]], 9607 + sx, 0.4, 8), SKIN_DK, { margin: 2, grainA: 0.05 });
      piece(ctx, cutPoly([[fx - sx * 16, fy], [fx + sx * 22, fy + 2], [fx + sx * 26, fy + 14], [fx - sx * 20, fy + 14]], 9609 + sx, 0.4, 8), C.orange, { margin: 2, grainA: 0.03 });
    }
  }
  // body
  const g = ctx.createRadialGradient(-20, -110, 8, 0, -80, 110);
  g.addColorStop(0, '#A6EFC4'); g.addColorStop(0.5, SKIN); g.addColorStop(1, SKIN_DK);
  piece(ctx, cutCircle(0, -78, 76, 70, 9610, 0.9, 46), g, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  piece(ctx, cutCircle(0, -56, 46, 38, 9611, 0.5, 32), BELLY, { grainA: 0.04, edge: null });
  for (const [dx, dy, r] of [[-48, -112, 8], [44, -120, 6], [56, -86, 5]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(46,154,99,0.6)'; ctx.fill(); }
  // neckerchief (third frog)
  if (fr.scarf) {
    piece(ctx, cutPoly([[-50, -44], [50, -44], [44, -30], [0, -22], [-44, -30]], 9650, 0.4, 8), fr.scarf, { margin: 2, grainA: 0.04 });
    piece(ctx, cutPoly([[-8, -34], [10, -34], [16, -6], [0, 2], [-14, -8]], 9651, 0.4, 6), fr.scarf, { margin: 2, grainA: 0.04 });
  }
  // eyes on top
  const ey = fr.eyes || 'open';
  const [lx, ly] = fr.look || [0, 0];
  for (const sx of [-1, 1]) {
    withShadow(ctx, 5, 0.25);
    piece(ctx, cutCircle(sx * 36, -146, 28, 28, 9620 + sx, 0.6, 28), SKIN, { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    const ex = sx * 36, eyY = -148;
    ctx.lineCap = 'round'; ctx.strokeStyle = C.ink;
    if (ey === 'happy' || (ey === 'wink' && sx > 0)) { ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex, eyY + 6, 13, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (ey === 'closed') { ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex, eyY - 4, 13, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const big = ey === 'wide' ? 1.2 : 1;
    ctx.beginPath(); ctx.arc(ex, eyY, 19 * big, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
    const pr = ey === 'wide' ? 6 : 9;
    ctx.beginPath(); ctx.arc(ex + clamp(lx, -1, 1) * 7, eyY + clamp(ly, -1, 1) * 7, pr, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(ex + clamp(lx, -1, 1) * 7 + 3, eyY + clamp(ly, -1, 1) * 7 - 3, pr * 0.35, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    if (ey === 'determined') { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.moveTo(ex - 22, eyY - 22); ctx.lineTo(ex + 22, eyY - 22); ctx.lineTo(ex + 22, eyY - 6 - sx * 6); ctx.lineTo(ex - 22, eyY - 6 + sx * 6); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex - 20, eyY - 8 + sx * 6); ctx.lineTo(ex + 20, eyY - 8 - sx * 6); ctx.stroke(); }
  }
  // mouth: a wide frog grin
  ctx.fillStyle = C.ink; ctx.strokeStyle = C.ink; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  const m = fr.mouth || 'smile';
  if (m === 'open' || m === 'laugh') {
    const d = m === 'laugh' ? 52 : 60;
    ctx.beginPath(); ctx.moveTo(-40, -104); ctx.quadraticCurveTo(0, d, 40, -104); ctx.quadraticCurveTo(0, -92, -40, -104); ctx.fill();
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, (d - 104) / 2 - 12, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
  } else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, -92, 10, 12, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-44, -104); ctx.quadraticCurveTo(0, -70, 44, -104); ctx.quadraticCurveTo(0, -88, -44, -104); ctx.fill(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-30, -90); ctx.quadraticCurveTo(0, -106, 30, -90); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-42, -102); ctx.quadraticCurveTo(0, -80, 42, -102); ctx.stroke(); }
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 52, -96, 9, 6, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,120,170,0.5)'; ctx.fill(); }
  // bow tie or cap
  if (fr.tie) { piece(ctx, cutPoly([[0, -66], [-24, -78], [-24, -54], [0, -66], [24, -78], [24, -54]], 9630, 0.4, 6), fr.tie, { margin: 2, grainA: 0.04 }); piece(ctx, cutCircle(0, -66, 6, 6, 9631, 0.3, 12), C.yellow, { grainA: 0 }); }
  if (fr.cap) {
    withShadow(ctx, 4, 0.25);
    piece(ctx, cutPoly([[-34, -172], [-30, -196], [0, -206], [30, -196], [34, -172]], 9640, 0.5, 8), C.orange, { margin: 2.5, grainA: 0.05 });
    piece(ctx, cutPoly([[24, -176], [64, -172], [60, -164], [24, -166]], 9641, 0.4, 6), C.orange, { margin: 2, grainA: 0.04 });
    noShadow(ctx);
  }
  // arms
  if (fr.hold) holdArms(ctx, fr.hold === 'up', true, fr.holdTint || null, fr.holdR ?? 40);
  else { arm(ctx, -1, fr.armL ?? 20); arm(ctx, 1, fr.armR ?? 20); }
  ctx.restore();
}
