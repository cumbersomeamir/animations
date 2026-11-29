// Cut-paper penguin puppets + costume pieces (new for english-26), built like the approved puppets: layered paper with
// white cut margins, brass split pins at the flipper joints, soft offset shadows.
// drawPenguin(ctx, p): p = { x, y (feet), s, spin (0..1: one full turn; the costume swaps edge-on), hat, scarf
//   (indices or null), eyes: open|happy|wide|closed, mouth: smile|open|o, flipL, flipR (degrees, + = raised outward),
//   hop, lean (degrees), squash, beret (crew), heldScarf (index: a scarf held up in the right flipper) }
// drawHat(ctx, i, x, y, s) — base centre at (x, y); drawScarfHanging(ctx, j, x, y, s) — hook at (x, y)
// drawMini(ctx, x, y, s, hat, scarf, o) — head-and-shoulders portrait (the photos); drawCamera(ctx, x, y, s, flash)
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const BODY = '#232052', BODY_HI = '#3A3579';
export const HAT_NAMES = ['top hat', 'crown', 'party hat', 'beanie'];
export const SCARF_COLS = ['#EF4A5A', '#F86F03', '#3FC977', '#2F7BFF', '#911FF9'];

// ------------------------------------------------------------------ hats (base centre at origin; s = 1 → ~100 px wide)
export function drawHat(ctx, i, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  withShadow(ctx, 4, 0.25);
  if (i === 0) { // top hat
    piece(ctx, cutPoly(roundRectPts(-33, -74, 66, 72, 6), 9101, 0.5, 8), C.violet, { margin: 2.5, grainA: 0.06 });
    noShadow(ctx);
    piece(ctx, cutPoly(roundRectPts(-52, -10, 104, 16, 8), 9102, 0.4, 8), '#2B0FA8', { margin: 2.5, grainA: 0.05 });
    piece(ctx, cutPoly(roundRectPts(-33, -26, 66, 13, 2), 9103, 0.3, 8), C.lilac, { grainA: 0.03, edge: null });
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(-26, -68, 9, 40);
  } else if (i === 1) { // crown
    const pts = [[-44, 0], [44, 0], [48, -50], [26, -24], [0, -60], [-26, -24], [-48, -50]];
    piece(ctx, cutPoly(pts, 9111, 0.5, 8), C.yellow, { margin: 2.5, grainA: 0.06, edge: 'rgba(160,100,0,0.5)' });
    noShadow(ctx);
    piece(ctx, cutPoly(roundRectPts(-44, -14, 88, 14, 3), 9112, 0.3, 8), '#F5C400', { grainA: 0.03, edge: null });
    for (const [gx, gy, col] of [[-24, -7, C.orange], [0, -7, C.cyan], [24, -7, C.orange]]) { ctx.beginPath(); ctx.arc(gx, gy, 5.5, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); }
    for (const [px, py] of [[-48, -50], [0, -60], [48, -50]]) { ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fillStyle = '#FFF6C9'; ctx.fill(); }
  } else if (i === 2) { // party hat
    piece(ctx, cutPoly([[-36, 0], [36, 0], [3, -82], [-3, -82]], 9121, 0.5, 8), C.orange, { margin: 2.5, grainA: 0.06 });
    noShadow(ctx);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.lineTo(0, -82); ctx.closePath(); ctx.clip();
    for (const [dx, dy] of [[-14, -14], [12, -22], [-4, -40], [6, -58], [-18, -2], [22, -4]]) { ctx.beginPath(); ctx.arc(dx, dy, 5, 0, Math.PI * 2); ctx.fillStyle = C.yellow; ctx.fill(); }
    ctx.restore();
    piece(ctx, cutCircle(0, -84, 11, 11, 9122, 0.6, 14), C.cyan, { margin: 2, grainA: 0.03 });
  } else { // beanie
    ctx.beginPath(); ctx.arc(0, -6, 42, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = '#FFFDF8'; ctx.lineWidth = 5; ctx.strokeStyle = '#FFFDF8'; ctx.stroke(); ctx.fillStyle = '#18C8D8'; ctx.fill();
    noShadow(ctx);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
    for (const dx of [-24, -8, 8, 24]) { ctx.beginPath(); ctx.moveTo(dx, -8); ctx.lineTo(dx * 0.7, -40); ctx.stroke(); }
    piece(ctx, cutPoly(roundRectPts(-46, -14, 92, 16, 7), 9131, 0.4, 8), '#FFFDF8', { grainA: 0.04 });
    piece(ctx, cutCircle(0, -50, 13, 13, 9132, 0.7, 16), '#FF7FB6', { margin: 2, grainA: 0.03 });
  }
  ctx.restore();
}

// ------------------------------------------------------------------ scarves
function stripes(ctx, x0, y0, x1, y1, w) {
  ctx.save(); ctx.strokeStyle = 'rgba(255,253,248,0.8)'; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
export function drawScarfHanging(ctx, j, x, y, s = 1, sway = 0) {
  const col = SCARF_COLS[j];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(sway);
  withShadow(ctx, 4, 0.25);
  // draped over the hook: a loop and two tails
  piece(ctx, cutPoly([[-24, 4], [-4, -4], [4, -4], [24, 4], [22, 14], [-22, 14]], 9200 + j, 0.4, 6), col, { margin: 2.5, grainA: 0.05 });
  for (const sx of [-1, 1]) {
    const pts = [[sx * 6, 8], [sx * 26, 8], [sx * 24 + sx * 2, 86], [sx * 4, 84]];
    piece(ctx, cutPoly(pts, 9210 + j * 2 + sx, 0.4, 8), col, { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    stripes(ctx, sx * 6, 52, sx * 25, 52, 5); stripes(ctx, sx * 5, 64, sx * 25, 64, 5);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { const fx = sx * (7 + k * 6); ctx.beginPath(); ctx.moveTo(fx, 84); ctx.lineTo(fx, 94); ctx.stroke(); }
    withShadow(ctx, 4, 0.25);
  }
  noShadow(ctx);
  ctx.restore();
  // the hook
  ctx.save(); ctx.strokeStyle = C.brassDk; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - 2 * s, 6 * s, Math.PI * 1.1, Math.PI * 2.1); ctx.stroke();
  splitPin(ctx, x, y - 10 * s, 4 * s); ctx.restore();
}
/** worn scarf in penguin coordinates (neck band at y ≈ −108), back = seen from behind */
function scarfWorn(ctx, j, back = false) {
  const col = SCARF_COLS[j];
  withShadow(ctx, 4, 0.25);
  piece(ctx, cutPoly([[-60, -116], [-30, -124], [30, -124], [60, -116], [58, -96], [30, -90], [-30, -90], [-58, -96]], 9300 + j, 0.5, 8), col, { margin: 2.5, grainA: 0.05 });
  noShadow(ctx);
  stripes(ctx, -20, -123, -22, -91, 5); stripes(ctx, 20, -123, 22, -91, 5);
  if (!back) {
    withShadow(ctx, 4, 0.25);
    piece(ctx, cutPoly([[22, -100], [46, -102], [54, -36], [32, -34]], 9310 + j, 0.4, 8), col, { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    stripes(ctx, 30, -60, 52, -62, 5); stripes(ctx, 31, -48, 53, -50, 5);
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { const fx = 34 + k * 5.5; ctx.beginPath(); ctx.moveTo(fx, -36); ctx.lineTo(fx + 1, -26); ctx.stroke(); }
  }
}

// ------------------------------------------------------------------ the penguin puppet
export function drawPenguin(ctx, p) {
  const s = p.s ?? 1;
  const c = Math.cos(2 * Math.PI * (p.spin || 0));
  const back = c < 0;
  ctx.save();
  ctx.translate(p.x, p.y - (p.hop || 0));
  ctx.rotate((p.lean || 0) * D2R);
  ctx.scale(s * Math.max(0.05, Math.abs(c)) * (p.squashX ?? 1), s * (p.squash ?? 1));
  // feet
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 25, -5, 21, 9, 9400 + sx, 0.5, 18), C.orange, { margin: 2, grainA: 0.04 });
  // flippers (behind the body when seen from the front)
  const flipper = (sx, a) => {
    ctx.save(); ctx.translate(sx * 58, -110); ctx.rotate(sx * a * D2R);
    piece(ctx, cutPoly([[-10, 0], [10, 0], [sx * 22, 58], [sx * 12, 70], [sx * -4, 62]].map(([px, py]) => [px, py]), 9410 + sx, 0.5, 8), BODY, { margin: 2.5, grainA: 0.05 });
    ctx.restore();
  };
  flipper(-1, p.flipL ?? 18); flipper(1, p.flipR ?? 18);
  // body
  const g = ctx.createRadialGradient(-22, -140, 8, 0, -92, 110);
  g.addColorStop(0, BODY_HI); g.addColorStop(1, BODY);
  piece(ctx, cutCircle(0, -94, 66, 92, 9420, 0.8, 48), g, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  for (const sx of [-1, 1]) splitPin(ctx, sx * 58, -110, 4.5);
  if (!back) {
    // belly and face
    piece(ctx, cutCircle(0, -58, 46, 54, 9421, 0.5, 32), '#FFFDF8', { grainA: 0.04, edge: null });
    for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 17, -140, 25, 24, 9422 + sx, 0.4, 24), '#FFFDF8', { grainA: 0.03, edge: null });
    piece(ctx, cutPoly([[-30, -138], [30, -138], [16, -112], [-16, -112]], 9424, 0.3, 8), '#FFFDF8', { grainA: 0.03, edge: null });
    const ey = p.eyes || 'open';
    ctx.strokeStyle = C.ink; ctx.fillStyle = C.ink; ctx.lineCap = 'round';
    for (const sx of [-1, 1]) {
      const ex = sx * 16 + (p.lookX || 0) * 4, eyY = -143 + (p.lookY || 0) * 4;
      if (ey === 'happy') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY + 5, 8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
      if (ey === 'closed') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY - 3, 8, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
      const r = ey === 'wide' ? 9.5 : 7.5;
      ctx.beginPath(); ctx.arc(ex, eyY, r, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
      ctx.beginPath(); ctx.arc(ex + 2.5, eyY - 2.5, r * 0.36, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    }
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 33, -124, 8, 5, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,120,170,0.55)'; ctx.fill(); }
    // beak (opens for "open"/"o")
    const m = p.mouth || 'smile';
    const open = m === 'open' ? 7 : m === 'o' ? 5 : 0;
    piece(ctx, cutPoly([[-10, -129], [10, -129], [0, -119 + (open ? -2 : 0)]], 9425, 0.2, 6), C.orange, { margin: 1.5, grainA: 0 });
    if (open) piece(ctx, cutPoly([[-8, -126 + open * 0.2], [8, -126 + open * 0.2], [0, -116 + open]], 9426, 0.2, 6), '#E05A00', { margin: 1.5, grainA: 0 });
  }
  if (p.scarf != null) scarfWorn(ctx, p.scarf, back);
  if (p.hat != null) drawHat(ctx, p.hat, 0, -176, 0.92);
  if (p.beret) {
    withShadow(ctx, 3, 0.25);
    piece(ctx, cutCircle(4, -180, 46, 16, 9430, 0.6, 22), C.purple, { margin: 2.5, grainA: 0.05 });
    noShadow(ctx);
    ctx.beginPath(); ctx.arc(4, -196, 5, 0, Math.PI * 2); ctx.fillStyle = C.purple; ctx.fill();
  }
  if (p.heldScarf != null && !back) {
    // a scarf held up in the right flipper (frame 0: "which one?")
    ctx.save(); ctx.translate(92, -150); drawScarfHanging(ctx, p.heldScarf, 0, 0, 0.8, 0.12); ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ head-and-shoulders portrait (the costume photos)
export function drawMini(ctx, x, y, s, hat, scarf, o = {}) {
  ctx.save(); ctx.translate(x, y - (o.bob || 0)); ctx.scale(s, s);
  // shoulders
  ctx.beginPath(); ctx.ellipse(0, 44, 40, 26, 0, Math.PI, 0); ctx.fillStyle = BODY; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 50, 22, 18, 0, Math.PI, 0); ctx.fillStyle = '#FFFDF8'; ctx.fill();
  // head
  ctx.beginPath(); ctx.arc(0, 2, 30, 0, Math.PI * 2); ctx.fillStyle = BODY; ctx.fill();
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 10, 2, 14, 0, Math.PI * 2); ctx.fillStyle = '#FFFDF8'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-18, 6); ctx.lineTo(18, 6); ctx.lineTo(9, 22); ctx.lineTo(-9, 22); ctx.closePath(); ctx.fillStyle = '#FFFDF8'; ctx.fill();
  for (const sx of [-1, 1]) {
    if (o.blink) { ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx * 10, 3, 5, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(sx * 10, 1, 4.5, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill(); ctx.beginPath(); ctx.arc(sx * 10 + 1.5, -0.5, 1.6, 0, Math.PI * 2); ctx.fillStyle = '#FFF'; ctx.fill(); }
  }
  ctx.beginPath(); ctx.moveTo(-6, 11); ctx.lineTo(6, 11); ctx.lineTo(0, 18); ctx.closePath(); ctx.fillStyle = C.orange; ctx.fill();
  // scarf band + knot
  const col = SCARF_COLS[scarf];
  ctx.beginPath(); ctx.moveTo(-30, 26); ctx.quadraticCurveTo(0, 36, 30, 26); ctx.lineTo(28, 38); ctx.quadraticCurveTo(0, 48, -28, 38); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#FFFDF8'; ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(12, 34, 12, 22);
  ctx.fillStyle = 'rgba(255,253,248,0.8)'; ctx.fillRect(-14, 28, 4, 14); ctx.fillRect(10, 28, 4, 14);
  // hat
  drawHat(ctx, hat, 0, -22, 0.56);
  ctx.restore();
}

// ------------------------------------------------------------------ the crew's box camera on a tripod (lens faces left)
export function drawCamera(ctx, x, y, s = 1, flash = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#8A5A24'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const dx of [-26, 0, 26]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, 96); ctx.stroke(); }
  withShadow(ctx, 5, 0.3);
  piece(ctx, cutPoly(roundRectPts(-42, -56, 84, 58, 8), 9500, 0.5, 8), C.kraftDk, { margin: 2.5, grainA: 0.08 });
  noShadow(ctx);
  piece(ctx, cutPoly(roundRectPts(-36, -50, 72, 12, 4), 9501, 0.3, 8), C.violet, { grainA: 0.03, edge: null });
  // lens (left)
  piece(ctx, cutPoly(roundRectPts(-62, -40, 24, 30, 6), 9502, 0.3, 8), C.ink, { margin: 2, grainA: 0 });
  ctx.beginPath(); ctx.arc(-62, -25, 12, 0, Math.PI * 2); ctx.fillStyle = '#5A6BD8'; ctx.fill();
  ctx.beginPath(); ctx.arc(-65, -28, 4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
  // flash bulb on a pole
  ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20, -56); ctx.lineTo(20, -80); ctx.stroke();
  piece(ctx, cutPoly([[2, -80], [38, -80], [30, -96], [10, -96]], 9503, 0.3, 6), '#E9E4F2', { margin: 2, grainA: 0 });
  ctx.beginPath(); ctx.arc(20, -88, 6, 0, Math.PI * 2); ctx.fillStyle = flash > 0.05 ? '#FFFFFF' : '#FFF1B8'; ctx.fill();
  if (flash > 0.02) {
    const r = 30 + 90 * flash;
    const fg = ctx.createRadialGradient(20, -88, 2, 20, -88, r);
    fg.addColorStop(0, `rgba(255,255,240,${0.95 * flash})`); fg.addColorStop(1, 'rgba(255,255,240,0)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(20, -88, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(255,250,200,${flash})`; ctx.lineWidth = 4;
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(20 + Math.cos(a) * 14, -88 + Math.sin(a) * 14); ctx.lineTo(20 + Math.cos(a) * (14 + 30 * flash), -88 + Math.sin(a) * (14 + 30 * flash)); ctx.stroke(); }
  }
  ctx.restore();
}
