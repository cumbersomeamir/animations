// Cut-paper giant + bell sticks (new for english-30), built like the approved puppets: layered paper with white cut
// margins, brass split pins, soft offset shadows. The giant is a friendly slate-blue grandpa asleep in bed (not any
// existing character): nightcap, bushy white brows and beard, a round pink nose, a snore bubble.
// drawGiant(ctx, g) — g = { x, y (face centre), s, wake (0 asleep … 1 eyes open), smile (0 … 1), snore (0..1 bubble
//   size), pop (0..1 bubble burst), bob }
// drawBellStick(ctx, x, y, o) — a handle at (x, y) with 5 bells above it; o = { tilt (rad), lit: [5 × 0..1], shake }
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin, sparkle } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

const SKIN = '#5B6FC2', SKIN_LT = '#7C8FDA', SKIN_DK = '#3F4FA0', NOSE = '#F08DB4', BEARD = '#F7F3FF';
export const BELL = '#F9C80E', BELL_DK = '#B88600';
export const STICK_LEN = 150; // handle to the top bell
export const bellOffset = (i) => -30 - 28 * i; // bell i (0 = lowest) above the handle

export function drawGiant(ctx, g) {
  const s = g.s ?? 1;
  ctx.save(); ctx.translate(g.x, g.y - (g.bob || 0)); ctx.scale(s, s);
  // ears
  withShadow(ctx, 8, 0.3);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 232, 10, 40, 62, 9600 + sx, 0.8, 24), SKIN, { margin: 3, grainA: 0.06 });
  // face
  const fg = ctx.createRadialGradient(-60, -80, 20, 0, 0, 280);
  fg.addColorStop(0, SKIN_LT); fg.addColorStop(1, SKIN);
  piece(ctx, cutCircle(0, 0, 236, 226, 9610, 1.2, 60), fg, { margin: 4, grainA: 0.07 });
  noShadow(ctx);
  // cheeks
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 140, 54, 46, 30, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(240,141,180,0.45)'; ctx.fill(); }
  // eyes: closed arcs → open
  const w = clamp(g.wake ?? 0);
  for (const sx of [-1, 1]) {
    const ex = sx * 92, ey = -30;
    if (w < 0.5) { ctx.strokeStyle = '#1C1846'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey - 6, 34, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke(); for (const lx of [-20, 0, 20]) { ctx.beginPath(); ctx.moveTo(ex + lx, ey + 24); ctx.lineTo(ex + lx * 1.2, ey + 36); ctx.lineWidth = 5; ctx.stroke(); } }
    else { const o = (w - 0.5) * 2; ctx.beginPath(); ctx.ellipse(ex, ey, 34, 34 * o, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1C1846'; ctx.stroke(); ctx.beginPath(); ctx.arc(ex + sx * 4, ey + 2, 16 * o, 0, Math.PI * 2); ctx.fillStyle = '#1C1846'; ctx.fill(); ctx.beginPath(); ctx.arc(ex + sx * 4 + 6, ey - 4, 5 * o, 0, Math.PI * 2); ctx.fillStyle = '#FFF'; ctx.fill(); }
  }
  // bushy brows (rise on waking)
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 50, -86 - 18 * w], [sx * 136, -96 - 22 * w], [sx * 150, -76 - 16 * w], [sx * 60, -66 - 12 * w]], 9620 + sx, 1.0, 8), BEARD, { margin: 2, grainA: 0.04, edge: 'rgba(60,40,120,0.4)' });
  // moustache + beard (the beard hangs over the blanket)
  withShadow(ctx, 6, 0.25);
  piece(ctx, cutPoly([[-190, 70], [-130, 150], [-60, 196], [0, 206], [60, 196], [130, 150], [190, 70], [176, 200], [110, 290], [0, 330], [-110, 290], [-176, 200]], 9630, 2.0, 12), BEARD, { margin: 3, grainA: 0.06, edge: 'rgba(60,40,120,0.35)' });
  noShadow(ctx);
  // mouth: snoring "o" → smile
  const sm = clamp(g.smile ?? 0);
  if (sm < 0.05) { ctx.beginPath(); ctx.ellipse(0, 150, 26, 16, 0, 0, Math.PI * 2); ctx.fillStyle = '#2A1650'; ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(-110 * sm - 20, 128); ctx.quadraticCurveTo(0, 128 + 120 * sm, 110 * sm + 20, 128); ctx.quadraticCurveTo(0, 128 + 50 * sm, -110 * sm - 20, 128); ctx.fillStyle = '#2A1650'; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 150 + 30 * sm, 40 * sm, 12 * sm, 0, 0, Math.PI); ctx.fillStyle = '#FF8FB8'; ctx.fill(); }
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 8, 104], [sx * 70, 96], [sx * 120, 116], [sx * 96, 132], [sx * 40, 126]], 9640 + sx, 0.8, 8), BEARD, { margin: 2, grainA: 0.04, edge: 'rgba(60,40,120,0.35)' });
  // nose
  withShadow(ctx, 8, 0.3);
  piece(ctx, cutCircle(0, 40, 58, 52, 9650, 0.8, 32), NOSE, { margin: 3, grainA: 0.05 });
  noShadow(ctx);
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-18, 18, 16, 10, -0.5, 0, Math.PI * 2); ctx.fill();
  // nightcap flopping to the left
  withShadow(ctx, 8, 0.3);
  piece(ctx, cutPoly([[-210, -150], [-120, -214], [20, -232], [150, -200], [214, -140], [120, -150], [-40, -150], [-160, -120], [-250, -60], [-300, -10], [-280, -70]], 9660, 1.2, 12), C.violet, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  piece(ctx, cutPoly([[-226, -136], [210, -146], [214, -116], [-226, -106]], 9661, 0.8, 12), C.lilac, { grainA: 0.04, edge: null });
  piece(ctx, cutCircle(-294, -4, 30, 30, 9662, 0.8, 22), C.yellow, { margin: 2.5, grainA: 0.04 });
  // snore bubble from the nose
  const sn = clamp(g.snore ?? 0), pop = clamp(g.pop ?? 0);
  if (sn > 0.03 && pop < 0.02) {
    const r = 18 + 60 * sn;
    ctx.beginPath(); ctx.arc(52 + r * 0.7, 66 + r * 0.2, r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,240,255,0.35)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(52 + r * 0.45, 66 - r * 0.15, r * 0.25, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 5; ctx.stroke();
  }
  if (pop > 0.02 && pop < 1) for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2; sparkle(ctx, 110 + Math.cos(a) * 70 * pop, 80 + Math.sin(a) * 70 * pop, 10 * (1 - pop) + 2, 'rgba(200,240,255,0.95)'); }
  ctx.restore();
}

export function drawBellStick(ctx, x, y, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
  withShadow(ctx, 4, 0.28);
  piece(ctx, cutPoly(roundRectPts(-5, -STICK_LEN - 4, 10, STICK_LEN + 22, 5), 9700, 0.3, 8), '#8A5A24', { margin: 2, grainA: 0.06 });
  noShadow(ctx);
  const lit = o.lit || [];
  for (let i = 0; i < 5; i++) {
    const by = bellOffset(i), sh = (o.shake || 0) * Math.sin((o.t || 0) * 1.7 + i * 1.3) * 0.35;
    ctx.save(); ctx.translate(0, by); ctx.rotate(sh);
    const l = clamp(lit[i] ?? 0);
    if (l > 0.02) { const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 34); g.addColorStop(0, `rgba(255,240,140,${0.85 * l})`); g.addColorStop(1, 'rgba(255,240,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); }
    withShadow(ctx, 3, 0.25);
    piece(ctx, cutPoly([[-13, 8], [-11, -6], [-6, -12], [6, -12], [11, -6], [13, 8], [16, 11], [-16, 11]], 9710 + i, 0.3, 6), l > 0.5 ? '#FFE45C' : l > 0.15 ? BELL : '#CDBB86', { margin: 2.5, grainA: 0.03, edge: 'rgba(120,80,0,0.7)' }); // unrung bells are muted
    noShadow(ctx);
    ctx.beginPath(); ctx.arc(0, 13, 3.5, 0, Math.PI * 2); ctx.fillStyle = BELL_DK; ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
