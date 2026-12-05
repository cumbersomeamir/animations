// River props for english-32 (new): cut-paper stepping stones (grey, with a painted dot in the colour of the frog whose
// share they are), water ripples, plop splashes, the hollow-log frog house on the far bank and the stacked fraction tag.
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, label } from './craft.mjs';
import { clamp, lerp } from './util.mjs';

export const STONE = '#9AA2B6', STONE_LT = '#C9CFDD', STONE_DK = '#6E7690';

/** a flat stepping stone seen from slightly above: oval, cut-paper margin, a lit top face, an optional painted dot */
export function drawStone(ctx, x, y, r, tint = null, seed = 1, opts = {}) {
  const ry = r * 0.5;
  ctx.save();
  ctx.translate(x, y);
  if (opts.wet) {
    // darker wet rim where the stone meets the water
    ctx.fillStyle = 'rgba(16,70,100,0.35)'; ctx.beginPath(); ctx.ellipse(0, ry * 0.45, r * 1.12, ry * 0.9, 0, 0, Math.PI * 2); ctx.fill();
  }
  withShadow(ctx, opts.lift ?? 5, 0.3);
  piece(ctx, cutCircle(0, 0, r, ry * 1.25, 4000 + seed, 0.9, 30), STONE_DK, { margin: 2.5, grainA: 0.08 });
  noShadow(ctx);
  piece(ctx, cutCircle(-r * 0.04, -ry * 0.22, r * 0.9, ry * 0.9, 4100 + seed, 0.7, 28), STONE, { grainA: 0.08, edge: null });
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -ry * 0.5, r * 0.34, ry * 0.26, -0.2, 0, Math.PI * 2); ctx.fill();
  if (tint) {
    ctx.beginPath(); ctx.ellipse(r * 0.08, -ry * 0.18, r * 0.36, ry * 0.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDF8'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.08, -ry * 0.18, r * 0.27, ry * 0.38, 0, 0, Math.PI * 2);
    ctx.fillStyle = tint; ctx.fill();
  }
  if (opts.glow > 0.01) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `rgba(255,226,120,${0.45 * opts.glow})`; ctx.beginPath(); ctx.ellipse(0, -ry * 0.1, r * 1.05, ry * 1.2, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/** expanding water ring(s) */
export function drawRipple(ctx, x, y, u, r0 = 30, alpha = 0.8) {
  if (u <= 0 || u >= 1) return;
  ctx.save();
  for (const [k, d] of [[1, 0], [0.7, 0.18]]) {
    const v = clamp((u - d) / (1 - d));
    if (v <= 0) continue;
    ctx.globalAlpha = alpha * (1 - v) * k;
    ctx.lineWidth = 4 * (1 - v) + 1.5; ctx.strokeStyle = '#E6FBFF';
    ctx.beginPath(); ctx.ellipse(x, y, r0 + 70 * v, (r0 + 70 * v) * 0.36, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

/** a plop: a crown of white drops that rises and falls */
export function drawPlop(ctx, x, y, u, size = 1) {
  if (u <= 0 || u >= 1) return;
  ctx.save();
  for (let k = 0; k < 9; k++) {
    const a = Math.PI * (1.08 + 0.84 * (k / 8));
    const h = Math.sin(Math.PI * u) * (40 + 18 * Math.sin(k * 2.1)) * size;
    const px = x + Math.cos(a) * (18 + 40 * u) * size, py = y + Math.sin(a) * h;
    ctx.fillStyle = `rgba(240,253,255,${1 - u * 0.8})`;
    ctx.beginPath(); ctx.arc(px, py, (6 - 3 * u) * size, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  drawRipple(ctx, x, y + 4, u, 26 * size, 0.9);
}

/** the frogs' home: a hollow log lying on the far bank, a round door with a warm light, a little flag */
export function drawHomeLog(ctx, o) {
  const { x, y, glow = 0, flagT = 0 } = o; // (x, y) = centre of the log's front face line
  ctx.save();
  ctx.translate(x, y);
  withShadow(ctx, 8, 0.3);
  piece(ctx, cutPoly(roundRectPts(-130, -44, 250, 88, 40), 4301, 1, 12), '#A8693A', { margin: 3, grainA: 0.12 });
  noShadow(ctx);
  // bark lines
  ctx.strokeStyle = 'rgba(80,40,20,0.45)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const [x0, y0, l] of [[-100, -22, 70], [-40, 8, 90], [10, -26, 60], [-90, 22, 50]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + l, y0 + 2); ctx.stroke(); }
  // moss on top
  piece(ctx, cutPoly([[-110, -40], [-60, -50], [0, -46], [40, -52], [90, -42], [80, -34], [-100, -32]], 4302, 0.8, 8), '#5DB86A', { grainA: 0.06, edge: null });
  // round end with rings + the door
  withShadow(ctx, 5, 0.25);
  piece(ctx, cutCircle(120, 0, 40, 46, 4303, 0.8, 30), '#E3B47A', { margin: 3, grainA: 0.1 });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(150,90,40,0.5)'; ctx.lineWidth = 2.5;
  for (const r of [12, 22, 32]) { ctx.beginPath(); ctx.ellipse(120, 0, r * 0.88, r, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#4A2A14'; ctx.beginPath(); ctx.ellipse(120, 8, 20, 26, 0, Math.PI, 0); ctx.lineTo(140, 34); ctx.lineTo(100, 34); ctx.closePath(); ctx.fill();
  if (glow > 0.01) {
    const g = ctx.createRadialGradient(120, 14, 2, 120, 14, 70);
    g.addColorStop(0, `rgba(255,214,110,${0.95 * glow})`); g.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(120, 14, 70, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = glow > 0.01 ? `rgba(255,${200 + 30 * glow},${110 + 40 * glow},1)` : '#6B3E1E';
  ctx.beginPath(); ctx.ellipse(120, 10, 15, 20, 0, Math.PI, 0); ctx.lineTo(135, 32); ctx.lineTo(105, 32); ctx.closePath(); ctx.fill();
  // flag
  ctx.strokeStyle = '#6B3E1E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -46); ctx.lineTo(-60, -126); ctx.stroke();
  const wv = Math.sin(flagT * 0.2) * 6;
  piece(ctx, cutPoly([[-58, -126], [-8, -116 + wv], [-58, -98]], 4304, 0.4, 8), C.purple, { margin: 2, grainA: 0.04 });
  ctx.restore();
}

/** a small card with a stacked fraction (numerator over denominator) */
export function drawFracTag(ctx, x, y, num, den, col, s = 1, alpha = 1) {
  if (s <= 0.01 || alpha <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  withShadow(ctx, 6, 0.3);
  piece(ctx, cutPoly(roundRectPts(-38, -54, 76, 108, 18), 4400 + num * 7 + den, 0.6, 10), '#FFFDF8', { margin: 0, grainA: 0.05, edge: null });
  noShadow(ctx);
  ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.beginPath(); ctx.roundRect(-31, -47, 62, 94, 13); ctx.stroke();
  label(ctx, String(num), 0, -22, 40, { fill: C.ink });
  ctx.fillStyle = C.ink; ctx.fillRect(-18, -2.5, 36, 5);
  label(ctx, String(den), 0, 24, 40, { fill: C.ink });
  ctx.restore();
}

/** a small number tag (count on a share or a row) */
export function drawNumTag(ctx, x, y, text, col, s = 1, alpha = 1) {
  if (s <= 0.01 || alpha <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= alpha;
  withShadow(ctx, 5, 0.3);
  piece(ctx, cutCircle(0, 0, 32, 32, 4500 + text.length, 0.6, 26), col, { margin: 3, grainA: 0.05 });
  noShadow(ctx);
  label(ctx, text, 0, 2, 38, { fill: '#FFFFFF' });
  ctx.restore();
}

export { lerp };
