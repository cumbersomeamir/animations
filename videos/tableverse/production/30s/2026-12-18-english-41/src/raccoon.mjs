// Cut-paper puppets for "Not Ivy, IV!" (new for english-41), built like the approved puppets: white cut margins, soft
// offset layer shadows, paper grain. Everything faces the viewer.
// drawRaccoon(ctx, q): a round little raccoon, (x, y) = feet. q = { x, y, s, scarf (neckerchief colour), eyes:
//   open|happy|closed|wide|dizzy|squint, look: [dx, dy], armL, armR (deg: 0 down, 90 sideways, 170 up), hop (px),
//   lean (deg), mouth: smile|open|grin|o, brow: 0|1 (puzzled), ivy (0..1: a crown of ivy on its head), tail (deg) }
//   pawTip(q, side) gives the world point of a paw, for things held.
// drawLantern(ctx, x, y, s, o): a round paper lantern hanging from (x, y) (the top of its handle);
//   o = { col, lit (0..1), rot, glow (0..1 extra halo) }
// drawIvyLeaf / drawIvyBunch: heart-shaped ivy leaves on curly stems
// drawWheel(ctx, x, y, r, rot, col): a spoked train wheel
// drawPuff(ctx, x, y, r, a): a soft paper steam puff
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, roundRectPts } from './craft.mjs';
import { clamp, lerp, rng, D2R } from './util.mjs';

const INK = C.ink;
export const SCARVES = ['#FF4D5E', '#14BFAE', '#FFC21A']; // red, teal, yellow (one per raccoon, one per carriage)
export const SCARF_RGB = ['255,77,94', '20,191,174', '255,194,26'];
export const LANTERN_LIT = ['#FF6A5E', '#3FE0C8', '#FFD43B'];
const FUR = '#8E8AA6', FUR_DK = '#6C6886', FUR_LT = '#C9C6D8', MASK = '#2B2540';

// ------------------------------------------------------------------ raccoon
const SHOULDER = [30, -70];
export function pawTip(q, side) {
  const s = q.s ?? 1, deg = side < 0 ? (q.armL ?? 15) : (q.armR ?? 15);
  const a = deg * D2R;
  const lx = side * SHOULDER[0] + side * 40 * Math.sin(a), ly = SHOULDER[1] + 40 * Math.cos(a);
  return [q.x + lx * s, q.y - (q.hop || 0) + ly * s];
}
export const headTopR = (q) => [q.x, q.y - (q.hop || 0) - 150 * (q.s ?? 1)];
function arm(ctx, side, deg) {
  ctx.save(); ctx.translate(side * SHOULDER[0], SHOULDER[1]); ctx.rotate(-side * deg * D2R);
  piece(ctx, cutPoly([[-9, -4], [9, -4], [10, 30], [0, 42], [-10, 30]], 6100 + side, 0.4, 8), FUR, { margin: 2.5, grainA: 0.05 });
  piece(ctx, cutCircle(0, 38, 9, 8, 6102 + side, 0.3, 14), MASK, { margin: 0, grainA: 0 });
  ctx.restore();
}
function tail(ctx, deg) {
  // a fat striped tail curling up behind the body on the right
  ctx.save(); ctx.translate(26, -24); ctx.rotate(deg * D2R);
  const segs = 6;
  for (let i = segs - 1; i >= 0; i--) {
    const u = i / segs, a = -0.25 - 1.15 * u;
    const cx = 18 + 46 * Math.sin(-a) * u * 1.5, cy = -60 * u;
    const r = 17 - 4 * u;
    piece(ctx, cutCircle(cx, cy, r, r * 0.92, 6110 + i, 0.5, 18), i % 2 ? MASK : FUR_LT, { margin: i === segs - 1 ? 2.5 : 0, grainA: 0.05, edge: null });
  }
  ctx.restore();
}
export function drawRaccoon(ctx, q) {
  const s = q.s ?? 1;
  const eyes = q.eyes || 'open';
  ctx.save();
  ctx.translate(q.x, q.y - (q.hop || 0));
  ctx.rotate((q.lean || 0) * D2R);
  ctx.scale(s * (q.squashX ?? 1), s * (q.squash ?? 1));
  withShadow(ctx, 5, 0.28);
  tail(ctx, q.tail ?? 0);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 16, -4, 14, 8, 6120 + sx, 0.4, 16), MASK, { margin: 2, grainA: 0.04 });
  arm(ctx, -1, q.armL ?? 15); arm(ctx, 1, q.armR ?? 15);
  const g = ctx.createRadialGradient(-12, -70, 6, 0, -46, 56);
  g.addColorStop(0, '#A9A5C0'); g.addColorStop(1, FUR);
  piece(ctx, cutCircle(0, -46, 36, 44, 6130, 0.6, 40), g, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  piece(ctx, cutCircle(0, -36, 22, 28, 6131, 0.4, 26), FUR_LT, { grainA: 0.04, edge: null }); // belly
  // neckerchief: a triangle knotted at the throat
  if (q.scarf) {
    withShadow(ctx, 3, 0.22);
    piece(ctx, cutPoly([[-30, -84], [30, -84], [4, -52], [-4, -52]], 6132, 0.4, 8), q.scarf, { margin: 2, grainA: 0.05 });
    noShadow(ctx);
    ctx.fillStyle = 'rgba(255,253,248,0.75)'; for (const [dx, dy] of [[-12, -78], [10, -76], [0, -64]]) { ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, Math.PI * 2); ctx.fill(); }
  }
  // head
  ctx.save(); ctx.translate(0, -112); ctx.rotate((q.headTilt || 0) * D2R);
  withShadow(ctx, 4, 0.24);
  for (const sx of [-1, 1]) {
    piece(ctx, cutPoly([[sx * 18, -22], [sx * 40, -48], [sx * 46, -14]], 6140 + sx, 0.4, 6), FUR_DK, { margin: 2.5, grainA: 0.05 });
  }
  piece(ctx, cutCircle(0, 0, 44, 36, 6142, 0.6, 40), FUR, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 22, -26], [sx * 36, -42], [sx * 39, -18]], 6143 + sx, 0.3, 6), '#F3B6C9', { grainA: 0.02, edge: null });
  // white brow band, dark bandit mask, white muzzle
  piece(ctx, cutCircle(0, -12, 34, 12, 6145, 0.3, 26), '#F4F2FA', { grainA: 0.03, edge: null });
  ctx.fillStyle = MASK;
  ctx.beginPath(); ctx.moveTo(-42, -2); ctx.quadraticCurveTo(-30, -14, -10, -4); ctx.quadraticCurveTo(0, 0, 10, -4); ctx.quadraticCurveTo(30, -14, 42, -2);
  ctx.quadraticCurveTo(40, 14, 22, 14); ctx.quadraticCurveTo(8, 12, 0, 6); ctx.quadraticCurveTo(-8, 12, -22, 14); ctx.quadraticCurveTo(-40, 14, -42, -2); ctx.fill();
  piece(ctx, cutCircle(0, 16, 20, 15, 6146, 0.3, 22), '#F4F2FA', { grainA: 0.03, edge: null });
  // eyes inside the mask
  const [lx, ly] = q.look || [0, 0];
  ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    const ex = sx * 19, ey = 1;
    if (eyes === 'happy') { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(ex, ey + 4, 6.5, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (eyes === 'closed') { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(ex, ey - 2, 6.5, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    if (eyes === 'dizzy') {
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let t = 0; t < 14; t++) { const a = t * 0.8 + (q.spin || 0), rr = 1 + t * 0.5; const px = ex + rr * Math.cos(a), py = ey + rr * Math.sin(a); t ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke(); continue;
    }
    const r = eyes === 'wide' ? 10 : 8.5;
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(ex, ey, r, eyes === 'squint' ? r * 0.55 : r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex + lx * 3, ey + ly * 3, r * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex + lx * 3 + 1.8, ey + ly * 3 - 2, r * 0.2, 0, Math.PI * 2); ctx.fill();
    if (q.brow) { // a puzzled brow: one up, one flat
      ctx.strokeStyle = MASK; ctx.lineWidth = 3.4;
      ctx.beginPath(); if (sx < 0) { ctx.moveTo(ex - 9, ey - 16); ctx.quadraticCurveTo(ex, ey - 22, ex + 8, ey - 18); } else { ctx.moveTo(ex - 8, ey - 14); ctx.lineTo(ex + 9, ey - 15); } ctx.stroke();
    }
  }
  // nose + mouth
  ctx.fillStyle = MASK; ctx.beginPath(); ctx.ellipse(0, 10, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = MASK; ctx.lineWidth = 2.6;
  const m = q.mouth || 'smile';
  if (m === 'open' || m === 'grin') {
    ctx.fillStyle = '#7A2440';
    ctx.beginPath(); ctx.moveTo(-10, 18); ctx.quadraticCurveTo(0, m === 'grin' ? 34 : 31, 10, 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF8FA6'; ctx.beginPath(); ctx.ellipse(0, 25, 5, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  } else if (m === 'o') {
    ctx.fillStyle = '#7A2440'; ctx.beginPath(); ctx.ellipse(0, 23, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  } else { ctx.beginPath(); ctx.moveTo(-8, 18); ctx.quadraticCurveTo(0, 25, 8, 18); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,120,160,0.45)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 30, 16, 6, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  // an ivy crown (the running gag after the ivy burst)
  if ((q.ivy || 0) > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(q.ivy);
    ctx.strokeStyle = '#2F7A34'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-40, -18); ctx.quadraticCurveTo(0, -46, 40, -18); ctx.stroke();
    const r = rng(6150);
    for (let k = 0; k < 9; k++) { const u = k / 8; drawIvyLeaf(ctx, lerp(-40, 40, u), -18 - 26 * Math.sin(Math.PI * u) + (r() - 0.5) * 6, 9 + r() * 3, (r() - 0.5) * 1.6 + (u - 0.5) * 1.2, k % 3 ? '#4FA34A' : '#3C8E3F'); }
    drawIvyLeaf(ctx, 34, 6, 10, 2.4, '#4FA34A'); // one leaf dangling over an ear
    ctx.restore();
  }
  ctx.restore(); // head
  ctx.restore();
}

// ------------------------------------------------------------------ paper lantern
export function drawLantern(ctx, x, y, s = 1, o = {}) {
  const { col = '#FF6A5E', lit = 0, rot = 0, glow = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const cy = 30; // body centre below the hook
  if (lit > 0.01) {
    const gr = ctx.createRadialGradient(0, cy, 4, 0, cy, 62 + 30 * glow);
    gr.addColorStop(0, `rgba(255,214,120,${0.55 * lit})`); gr.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, cy, 62 + 30 * glow, 0, Math.PI * 2); ctx.fill();
  }
  // handle loop
  ctx.strokeStyle = '#3A2E55'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 6, 7, 7, 0, Math.PI, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -1); ctx.lineTo(0, 0); ctx.stroke();
  withShadow(ctx, 4, 0.25);
  // body: a dim paper colour that warms up when lit
  const g = ctx.createRadialGradient(-5, cy - 6, 2, 0, cy, 24);
  const dim = 'rgba(70,60,110,1)';
  g.addColorStop(0, lit > 0.01 ? '#FFF6D0' : col); g.addColorStop(0.45 + 0.2 * (1 - lit), col); g.addColorStop(1, lit > 0.01 ? col : dim);
  piece(ctx, cutCircle(0, cy, 19, 21, 6200, 0.4, 26), g, { margin: 2, grainA: 0.05 });
  noShadow(ctx);
  if (lit < 0.99) { ctx.fillStyle = `rgba(30,24,70,${0.45 * (1 - lit)})`; ctx.beginPath(); ctx.ellipse(0, cy, 19, 21, 0, 0, Math.PI * 2); ctx.fill(); }
  // ribs
  ctx.strokeStyle = 'rgba(60,30,40,0.35)'; ctx.lineWidth = 1.4;
  for (const k of [-0.6, -0.2, 0.2, 0.6]) { ctx.beginPath(); ctx.ellipse(0, cy, 19 * Math.abs(k), 20, 0, -Math.PI / 2, Math.PI / 2, k < 0); ctx.stroke(); }
  // caps + tassel
  ctx.fillStyle = '#D9A93B';
  ctx.fillRect(-9, cy - 24, 18, 6); ctx.fillRect(-9, cy + 18, 18, 6);
  ctx.strokeStyle = '#D9A93B'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, cy + 24); ctx.lineTo(0, cy + 34); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-3, cy + 33); ctx.lineTo(3, cy + 33); ctx.lineTo(4, cy + 42); ctx.lineTo(-4, cy + 42); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ ivy
export function drawIvyLeaf(ctx, x, y, r, rot = 0, col = '#4FA34A') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, r * 0.9);
  ctx.bezierCurveTo(-r * 1.3, r * 0.2, -r * 1.0, -r * 1.1, 0, -r * 0.45);
  ctx.bezierCurveTo(r * 1.0, -r * 1.1, r * 1.3, r * 0.2, 0, r * 0.9);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = Math.max(1, r * 0.1);
  ctx.beginPath(); ctx.moveTo(0, r * 0.75); ctx.lineTo(0, -r * 0.35); ctx.stroke();
  ctx.restore();
}
export function drawIvyBunch(ctx, x, y, s = 1, seed = 6300, n = 22) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const r = rng(seed);
  ctx.strokeStyle = '#2F7A34'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    const a = -Math.PI / 2 + (k - 2.5) * 0.45;
    ctx.beginPath(); ctx.moveTo(0, 20);
    ctx.quadraticCurveTo(Math.cos(a) * 40 + (r() - 0.5) * 20, 10 + Math.sin(a) * 30, Math.cos(a) * 60, Math.sin(a) * 52); ctx.stroke();
  }
  for (let k = 0; k < n; k++) {
    const a = r() * Math.PI * 2, d = r() * 48;
    drawIvyLeaf(ctx, Math.cos(a) * d * 1.1, -12 + Math.sin(a) * d * 0.8, 11 + r() * 5, (r() - 0.5) * 2.4, k % 3 ? '#4FA34A' : '#3C8E3F');
  }
  ctx.restore();
}

// ------------------------------------------------------------------ train parts
export function drawWheel(ctx, x, y, r, rot = 0, col = '#C23B4E') {
  ctx.save(); ctx.translate(x, y);
  withShadow(ctx, 3, 0.25);
  piece(ctx, cutCircle(0, 0, r, r, 6400 + Math.round(r), 0.4, 28), '#2B2540', { margin: 2, grainA: 0.04 });
  noShadow(ctx);
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2B2540'; ctx.lineWidth = Math.max(2, r * 0.12);
  for (let k = 0; k < 6; k++) { const a = rot + (k * Math.PI) / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72); ctx.stroke(); }
  ctx.fillStyle = '#F2CB61'; ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function drawPuff(ctx, x, y, r, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= clamp(a);
  ctx.fillStyle = 'rgba(236,238,252,0.95)';
  for (const [dx, dy, k] of [[0, 0, 1], [-0.7, 0.25, 0.7], [0.7, 0.2, 0.75], [0.1, -0.55, 0.65]]) { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, r * k, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}
