// Kite, paper bows, number tags and the tent peg for "Come Back, Kite!" (english-33, new).
// drawKite(ctx, k): a cut-paper diamond kite with a cheeky face (four brand-colour panels, kraft spars, fluttering edges);
//   k = { x, y (centre), s, rot (deg), t (frame, for the flutter), eyes: sly|wide|happy|closed|oops, look: [dx, dy],
//   mouth: grin|o|laugh|smile }. Returns { bridle: [x, y], tail: [x, y] } in the caller's coordinates.
// drawBow(ctx, x, y, s, colour, { ghost, glow, rot }): a paper bow (two loops, knot, two ribbon ends). ghost = the
//   predicted bow: dashed outline + pale fill.
// drawTag(ctx, x, y, text, colour, scale, big): a numbered knot tag (cream disc, coloured rim).
// drawPeg(ctx, x, y, s, rot): a wooden tent peg (the kite's tether).
import { C, FONT, cutPoly, cutCircle, piece, withShadow, noShadow, splitPin, label } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const ORANGE = '#F86F03', PURPLE = '#911FF9', BLUE = '#0E9BF5';
export const BOW_COL = (i) => (i % 3 === 1 ? ORANGE : i % 3 === 2 ? PURPLE : BLUE); // 1 orange, 2 purple, 3 blue, again…
const DARK = { [ORANGE]: '#C24F00', [PURPLE]: '#5E0FB0', [BLUE]: '#0A66B8' };
const LIGHT = { [ORANGE]: '#FFB067', [PURPLE]: '#C98BFF', [BLUE]: '#7CCBFF' };

export function drawKite(ctx, k) {
  const s = k.s ?? 1, t = k.t ?? 0;
  ctx.save();
  ctx.translate(k.x, k.y);
  ctx.rotate((k.rot || 0) * D2R);
  ctx.scale(s, s);
  const T = [0, -98], R = [72, -26], B = [0, 96], L = [-72, -26], O = [0, -26];
  // fluttering edges: each edge bulges a little, out of phase
  const edge = (a, b, ph, amt = 5) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8, bul = Math.sin(Math.PI * u) * amt * Math.sin(t * 0.55 + ph);
      const dx = b[0] - a[0], dy = b[1] - a[1], L2 = Math.hypot(dx, dy);
      pts.push([a[0] + dx * u - (dy / L2) * bul, a[1] + dy * u + (dx / L2) * bul]);
    }
    return pts;
  };
  const panels = [
    [T, R, C.violet, 0.0], [R, B, C.orange, 1.3], [B, L, C.yellow, 2.4], [L, T, C.purple, 3.6],
  ];
  // white backing (cut margin) + shadow
  withShadow(ctx, 9, 0.28);
  const outline = [...edge(T, R, 0), ...edge(R, B, 1.3), ...edge(B, L, 2.4), ...edge(L, T, 3.6)];
  piece(ctx, cutPoly(outline, 8801, 0.6, 12), '#FFFDF8', { margin: 4, grainA: 0, edge: null });
  noShadow(ctx);
  for (const [a, b, col, ph] of panels) {
    const pts = [O, ...edge(a, b, ph)];
    const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
    g.addColorStop(0, col); g.addColorStop(1, shade(col, -0.12));
    piece(ctx, cutPoly(pts, 8810 + Math.round(ph * 10), 0.5, 12), g, { grainA: 0.07, edge: 'rgba(40,20,60,0.2)' });
  }
  // kraft spars
  ctx.lineCap = 'round';
  ctx.strokeStyle = C.kraftDk; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(...T); ctx.lineTo(...B); ctx.moveTo(...L); ctx.lineTo(...R); ctx.stroke();
  ctx.strokeStyle = C.kraftLt; ctx.lineWidth = 2.5; ctx.stroke();
  splitPin(ctx, 0, -26, 5);
  // face: a cream patch with big eyes and a cheeky mouth
  piece(ctx, cutCircle(0, 4, 42, 36, 8820, 0.6, 30), C.cream, { grainA: 0.04, edge: 'rgba(40,20,60,0.25)' });
  const ey = k.eyes || 'sly';
  const [lx, ly] = k.look || [0, 0];
  for (const sx of [-1, 1]) {
    const ex = sx * 17, eyY = -6;
    ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    if (ey === 'happy') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY + 5, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (ey === 'closed') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY - 3, 9, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const big = ey === 'wide' || ey === 'oops' ? 1.2 : 1;
    ctx.beginPath(); ctx.ellipse(ex, eyY, 11 * big, 12.5 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.lineWidth = 2.4; ctx.stroke();
    const px = ex + clamp(lx, -1, 1) * 4.5, py = eyY + clamp(ly, -1, 1) * 5;
    ctx.beginPath(); ctx.arc(px, py, ey === 'oops' ? 4.5 : 6.5, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(px + 2, py - 2.2, 2.2, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    if (ey === 'sly') { ctx.fillStyle = C.cream; ctx.fillRect(ex - 13, eyY - 15, 26, 9); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(ex - 12, eyY - 6); ctx.lineTo(ex + 12, eyY - 6); ctx.stroke(); }
  }
  const m = k.mouth || 'grin';
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5;
  if (m === 'o') { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, 22, 6, 8, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'laugh' || m === 'grin') {
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-19, 14); ctx.quadraticCurveTo(0, m === 'laugh' ? 44 : 38, 19, 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-12, 14, 24, 5);
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, m === 'laugh' ? 30 : 27, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
  } else { ctx.beginPath(); ctx.moveTo(-14, 16); ctx.quadraticCurveTo(0, 28, 14, 16); ctx.stroke(); }
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 31, 14, 7, 4.5, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,110,150,0.5)'; ctx.fill(); }
  ctx.restore();
  const rot = (k.rot || 0) * D2R, cs = Math.cos(rot), sn = Math.sin(rot);
  const tf = ([px, py]) => [k.x + (px * cs - py * sn) * s, k.y + (px * sn + py * cs) * s];
  return { bridle: tf([0, 10]), tail: tf([0, 94]) };
}

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt);
  r = f(r); g = f(g); b = f(b);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

export function drawBow(ctx, x, y, s, col, o = {}) {
  if (s <= 0.01) return;
  const dk = DARK[col] || shade(col, -0.3), lt = LIGHT[col] || shade(col, 0.4);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(o.rot || 0);
  ctx.scale(s, s);
  if (o.glow > 0.01) {
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
    g.addColorStop(0, `rgba(255,250,200,${0.85 * o.glow})`); g.addColorStop(1, 'rgba(255,250,200,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();
  }
  const loopL = [[-4, -2], [-26, -18], [-31, -6], [-29, 8], [-24, 15], [-4, 3]];
  const loopR = loopL.map(([px, py]) => [-px, py]);
  const tailL = [[-3, 2], [-15, 24], [-9, 27], [-6, 22], [1, 4]];
  const tailR = tailL.map(([px, py]) => [-px + 1, py]);
  if (o.ghost) {
    // the predicted bow: a pale paper cut-out of the right colour with a bold dotted outline (not tied yet)
    ctx.save();
    ctx.lineJoin = 'round';
    const shape = (p) => { ctx.beginPath(); p.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); };
    for (const p of [tailL, tailR, loopL, loopR]) { shape(p); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,253,248,0.9)'; ctx.stroke(); }
    for (const p of [tailL, tailR, loopL, loopR]) { shape(p); ctx.fillStyle = lt; ctx.globalAlpha = 0.75; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.setLineDash([5, 3.5]); ctx.lineWidth = 3.6; ctx.strokeStyle = dk;
    for (const p of [tailL, tailR, loopL, loopR]) { shape(p); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(0, 2, 6.5, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
    ctx.restore();
    ctx.restore();
    return;
  }
  withShadow(ctx, 4, 0.25);
  for (const [p, seed] of [[tailL, 1], [tailR, 2]]) piece(ctx, cutPoly(p, 8900 + seed, 0.3, 6), dk, { margin: 2, grainA: 0.04 });
  for (const [p, seed] of [[loopL, 3], [loopR, 4]]) {
    const g = ctx.createLinearGradient(0, -18, 0, 15);
    g.addColorStop(0, lt); g.addColorStop(0.5, col); g.addColorStop(1, dk);
    piece(ctx, cutPoly(p, 8900 + seed, 0.3, 6), g, { margin: 2.2, grainA: 0.05 });
  }
  noShadow(ctx);
  // inner loop folds
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 8, 0); ctx.quadraticCurveTo(sx * 18, -6, sx * 25, -4); ctx.stroke(); }
  piece(ctx, cutCircle(0, 2, 7.5, 7, 8905, 0.3, 14), dk, { margin: 1.8, grainA: 0.03 });
  ctx.restore();
}

export function drawTag(ctx, x, y, text, col, scale = 1, big = false) {
  if (scale <= 0.01) return;
  const r = big ? 27 : 17, size = big ? 32 : 21;
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  withShadow(ctx, big ? 5 : 3, 0.25);
  piece(ctx, cutCircle(0, 0, r, r, 8950 + text.length, 0.5, 24), col, { margin: 2, grainA: 0.03 });
  noShadow(ctx);
  piece(ctx, cutCircle(0, 0, r - (big ? 5 : 3.5), r - (big ? 5 : 3.5), 8960 + text.length, 0.4, 24), '#FFFDF8', { grainA: 0.02, edge: null });
  label(ctx, text, 0, 1.5, text.length > 1 ? size * 0.88 : size, { fill: col === C.cream ? C.ink : shade(col, -0.25) });
  ctx.restore();
}

export function drawPeg(ctx, x, y, s = 1, rot = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  withShadow(ctx, 5, 0.28);
  piece(ctx, cutPoly([[-7, -46], [7, -46], [6, 4], [0, 18], [-6, 4]], 8970, 0.4, 6), '#C9874A', { margin: 2.5, grainA: 0.12 });
  piece(ctx, cutPoly([[-16, -56], [16, -56], [16, -44], [-16, -44]], 8971, 0.4, 6), '#A9692F', { margin: 2.5, grainA: 0.1 });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(90,50,20,0.5)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-2, -40); ctx.lineTo(-1, 0); ctx.stroke();
  ctx.restore();
}

/** a kite string: a gently sagging line from a to b with a white margin */
export function drawString(ctx, a, b, sag = 18, w = 3) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(255,253,248,0.9)'; ctx.lineWidth = w + 3;
  ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(mx, my, ...b); ctx.stroke();
  ctx.strokeStyle = C.ink; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(mx, my, ...b); ctx.stroke();
  ctx.restore();
}
export { lerp };
