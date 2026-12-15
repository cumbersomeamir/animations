// Cut-paper puppets for "Along, Then Up!" (new for english-39), built like the approved puppets: white cut margins,
// soft offset layer shadows, paper grain. The nest-box frame is seen from the front, so the owls, the kite and the boxes
// face the viewer; the mice are drawn in profile.
// drawOwl(ctx, q): a round owl facing us, (x, y) = body centre. q = { x, y, s, col (body), dk (wings), eyes:
//   open|teary|happy|closed|wide|dizzy, look: [dx, dy], flap (0..1 wing-beat phase, -1 = wings folded), hug (0..1 wings
//   wrap forward), rot (rad), tears (0..1), scarf (colour or null) }
// drawNestBox(ctx, x, y, o): a wooden nest box whose round hole is centred on (x, y) (the grid point); o = { tone, lit
//   (0..1 warm light inside), shake }
// drawSquirrel(ctx, x, y, s, q): a grumpy squirrel in a nightcap leaning out of a nest-box hole at (x, y); q = { out
//   (0..1), arm (0..1 throwing), mood: 'grumpy'|'smile' }
// drawMouse(ctx, q): a little mouse in profile; q = { x, y (feet), s, dir, col (scarf), arm (deg: 0 down, 90 forward,
//   160 up), hop, eyes: open|happy|closed, needle (bool) }
// drawKite(ctx, q): a diamond kite with four panels (one per mouse) and up to three stars sewn on each; q = { x, y
//   (spar crossing), s, rot, stars: [[n, glow] × 4] , lit (0..1), tail (px), tailSway }
// kitePanelStar(k, j, s): local position of star j on panel k (for the sewing thread)
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, roundRectPts, sparkle } from './craft.mjs';
import { clamp, lerp } from './util.mjs';

const INK = C.ink;
export const MICE = [
  { name: 'pink', col: '#FF5C9A', star: '#FF8FB6' },
  { name: 'orange', col: '#FF8A1E', star: '#FFB15C' },
  { name: 'teal', col: '#17C3B2', star: '#5EE6D6' },
  { name: 'purple', col: '#8E5CFF', star: '#B79BFF' },
];

// ------------------------------------------------------------------ shared bits
function starPts(cx, cy, r, rot = -Math.PI / 2, inner = 0.48) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = rot + (i * Math.PI) / 5, rr = i % 2 ? r * inner : r;
    p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  return p;
}
export function drawStar(ctx, x, y, r, col, o = {}) {
  const { glow = 0, rot = -Math.PI / 2, margin = 2.5 } = o;
  if (glow > 0) {
    const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.6);
    g.addColorStop(0, `rgba(255,236,150,${0.75 * glow})`); g.addColorStop(1, 'rgba(255,236,150,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill();
  }
  piece(ctx, starPts(x, y, r, rot), col, { margin, grainA: 0.04, edge: 'rgba(40,20,60,0.35)' });
}

// ------------------------------------------------------------------ owl
function owlEye(ctx, ex, ey, r, kind, lx, ly, side) {
  ctx.lineCap = 'round';
  // the pale eye disc
  ctx.fillStyle = '#FFF6E0'; ctx.beginPath(); ctx.arc(ex, ey, r * 1.38, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(120,80,40,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = INK;
  if (kind === 'happy') { ctx.lineWidth = r * 0.34; ctx.beginPath(); ctx.arc(ex, ey + r * 0.35, r * 0.75, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); return; }
  if (kind === 'closed') { ctx.lineWidth = r * 0.3; ctx.beginPath(); ctx.arc(ex, ey - r * 0.1, r * 0.72, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); return; }
  if (kind === 'dizzy') {
    ctx.lineWidth = r * 0.18; ctx.beginPath();
    for (let a = 0; a < Math.PI * 5; a += 0.2) { const rr = (r * 0.85 * a) / (Math.PI * 5); const px = ex + Math.cos(a * side) * rr, py = ey + Math.sin(a * side) * rr; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); return;
  }
  const big = kind === 'wide' ? 1.08 : 1;
  ctx.fillStyle = '#F2A81E'; ctx.beginPath(); ctx.arc(ex, ey, r * big, 0, Math.PI * 2); ctx.fill(); // amber iris
  const pr = r * (kind === 'wide' ? 0.5 : 0.66) * big;
  const px = ex + clamp(lx, -1, 1) * r * 0.28, py = ey + clamp(ly, -1, 1) * r * 0.28;
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + pr * 0.38, py - pr * 0.42, pr * 0.36, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(px - pr * 0.3, py + pr * 0.35, pr * 0.16, 0, Math.PI * 2); ctx.fill();
  if (kind === 'teary') {
    // brimming tears + sad brows
    ctx.fillStyle = 'rgba(170,225,255,0.85)'; ctx.beginPath(); ctx.ellipse(ex, ey + r * 0.78, r * 0.82, r * 0.26, 0, 0, Math.PI); ctx.fill();
    // sad brows: the inner end (towards the beak) high, the outer end low
    ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = r * 0.26;
    ctx.beginPath(); ctx.moveTo(ex - side * r * 0.45, ey - r * 1.95); ctx.lineTo(ex + side * r * 1.05, ey - r * 1.55); ctx.stroke();
  }
}
export function drawOwl(ctx, q) {
  const { x, y, s = 1, col = '#B98A62', dk = '#8C5E3C', belly = '#F3DDBB', eyes = 'open', look = [0, 0], flap = -1, hug = 0,
    rot = 0, tears = 0, scarf = null } = q;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  // wings (behind the body when folded; raised and beating when flying)
  const wing = (side) => {
    ctx.save();
    ctx.translate(side * 36, -4);
    let a;
    if (flap >= 0) a = side * (-0.35 - 1.1 * (0.5 + 0.5 * Math.sin(flap * Math.PI * 2)));
    else a = side * 0.15;
    a = lerp(a, side * 0.9, hug);
    ctx.rotate(a);
    withShadow(ctx, 5, 0.25);
    piece(ctx, cutPoly([[0, -18], [side * 26, -8], [side * 40, 18], [side * 34, 44], [side * 14, 40], [0, 20]], 3901 + side, 0.6, 10), dk, { margin: 2.5, grainA: 0.08 });
    noShadow(ctx);
    ctx.strokeStyle = 'rgba(255,240,215,0.45)'; ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(side * (10 + 8 * k), 8 + 6 * k); ctx.lineTo(side * (22 + 8 * k), 30 + 4 * k); ctx.stroke(); }
    ctx.restore();
  };
  if (hug < 0.5) { wing(-1); wing(1); }
  // body
  ctx.save(); withShadow(ctx, 7, 0.3);
  piece(ctx, cutCircle(0, 6, 44, 50, 3903, 0.8, 34), col, { margin: 3, grainA: 0.09, edge: 'rgba(60,30,10,0.35)' });
  ctx.restore();
  piece(ctx, cutCircle(0, 22, 28, 30, 3904, 0.6, 26), belly, { margin: 0, grainA: 0.05, edge: null });
  ctx.strokeStyle = 'rgba(140,94,60,0.55)'; ctx.lineWidth = 2;
  for (const [bx, by] of [[-12, 14], [6, 14], [-4, 26], [14, 26], [-14, 36], [4, 38]]) { ctx.beginPath(); ctx.arc(bx, by, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  // ear tufts
  piece(ctx, cutPoly([[-38, -34], [-30, -62], [-16, -40]], 3905, 0.4, 8), dk, { margin: 2, grainA: 0.05 });
  piece(ctx, cutPoly([[38, -34], [30, -62], [16, -40]], 3906, 0.4, 8), dk, { margin: 2, grainA: 0.05 });
  // facial disc (heart shape)
  ctx.save(); withShadow(ctx, 3, 0.18);
  piece(ctx, cutPoly([[0, -30], [-18, -42], [-38, -34], [-42, -14], [-30, 4], [-10, 10], [0, 4], [10, 10], [30, 4], [42, -14], [38, -34], [18, -42]], 3907, 0.5, 10), '#E9CBA3', { margin: 0, grainA: 0.05, edge: 'rgba(120,80,40,0.3)' });
  ctx.restore();
  owlEye(ctx, -18, -16, 11, eyes, look[0], look[1], -1);
  owlEye(ctx, 18, -16, 11, eyes, look[0], look[1], 1);
  // beak
  ctx.fillStyle = '#F2A81E'; ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(6, -4); ctx.lineTo(0, 9); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,60,10,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();
  // tears running down
  if (tears > 0) {
    ctx.fillStyle = `rgba(150,215,255,${0.9 * tears})`;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 22, 2 + 10 * tears, 3.5, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  if (scarf) {
    piece(ctx, cutPoly([[-30, 2], [30, 2], [26, 14], [-26, 14]], 3908, 0.4, 10), scarf, { margin: 2, grainA: 0.05 });
    piece(ctx, cutPoly([[14, 8], [26, 8], [24, 34], [14, 30]], 3909, 0.4, 8), scarf, { margin: 2, grainA: 0.05 });
  }
  // feet
  ctx.fillStyle = '#F2A81E';
  for (const sd of [-1, 1]) for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.ellipse(sd * 14 + k * 5, 55, 3, 6, k * 0.3, 0, Math.PI * 2); ctx.fill(); }
  if (hug >= 0.5) { wing(-1); wing(1); }
  ctx.restore();
}

// ------------------------------------------------------------------ nest box
const BOX_TONES = ['#C98B55', '#B97A47', '#D39A62', '#BE8450', '#C4905C'];
export function drawNestBox(ctx, x, y, o = {}) {
  const { tone = 0, lit = 0, seed = 0 } = o;
  const wood = BOX_TONES[tone % BOX_TONES.length];
  ctx.save(); ctx.translate(x, y);
  ctx.save(); withShadow(ctx, 7, 0.32);
  piece(ctx, cutPoly(roundRectPts(-40, -36, 80, 80, 6), 3920 + seed, 0.6, 12), wood, { margin: 2.5, grainA: 0.12, edge: 'rgba(60,30,10,0.4)' });
  piece(ctx, cutPoly([[-50, -32], [0, -74], [50, -32], [44, -24], [0, -60], [-44, -24]], 3940 + seed, 0.5, 10), '#7A4A2E', { margin: 2.5, grainA: 0.1, edge: 'rgba(40,20,8,0.45)' });
  ctx.restore();
  // plank lines
  ctx.strokeStyle = 'rgba(90,50,20,0.25)'; ctx.lineWidth = 1.5;
  for (const px of [-14, 14]) { ctx.beginPath(); ctx.moveTo(px, -30); ctx.lineTo(px, 42); ctx.stroke(); }
  // the round hole (dark, or warm light inside)
  ctx.fillStyle = '#1B1030'; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill();
  if (lit > 0) {
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 19);
    g.addColorStop(0, `rgba(255,236,160,${lit})`); g.addColorStop(1, `rgba(255,170,60,${0.9 * lit})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill();
    const gl = ctx.createRadialGradient(0, 0, 10, 0, 0, 90);
    gl.addColorStop(0, `rgba(255,220,130,${0.45 * lit})`); gl.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(60,30,10,0.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.stroke();
  // perch peg
  ctx.fillStyle = '#6B3F22'; ctx.beginPath(); ctx.arc(0, 30, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ squirrel (leaning out of a hole)
export function drawSquirrel(ctx, x, y, s, q = {}) {
  const { out = 1, arm = 0, mood = 'grumpy', acorn = true } = q;
  if (out <= 0.01) return;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.rect(-200, -200, 400, 200 + 19); ctx.clip(); // only what is out of the hole (above its bottom edge)
  ctx.translate(0, 40 * (1 - out)); ctx.scale(s, s);
  const fur = '#D9692E', furLt = '#F2A66A';
  // bushy tail curling up behind
  ctx.save(); withShadow(ctx, 5, 0.25);
  piece(ctx, cutPoly([[24, 10], [52, -20], [58, -62], [40, -86], [26, -70], [34, -40], [14, -10]], 3960, 0.8, 10), fur, { margin: 2.5, grainA: 0.08 });
  ctx.restore();
  // head
  ctx.save(); withShadow(ctx, 5, 0.28);
  piece(ctx, cutCircle(0, -14, 30, 27, 3961, 0.6, 26), fur, { margin: 2.5, grainA: 0.08 });
  ctx.restore();
  piece(ctx, cutCircle(0, -4, 17, 13, 3962, 0.5, 20), furLt, { margin: 0, grainA: 0.04, edge: null });
  // ears + nightcap
  piece(ctx, cutPoly([[-26, -30], [-22, -52], [-10, -36]], 3963, 0.4, 8), fur, { margin: 2, grainA: 0.05 });
  piece(ctx, cutPoly([[-20, -36], [24, -40], [40, -72], [52, -58], [30, -30]], 3964, 0.5, 10), '#4E6BE0', { margin: 2, grainA: 0.05 });
  ctx.fillStyle = '#FFFFFF'; for (const t of [0.3, 0.6]) { ctx.save(); ctx.globalAlpha *= 0.8; ctx.beginPath(); ctx.moveTo(lerp(-20, 40, t), lerp(-36, -72, t) + 6); ctx.lineTo(lerp(24, 52, t), lerp(-40, -58, t) + 6); ctx.lineWidth = 6; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(52, -58, 7, 0, Math.PI * 2); ctx.fill();
  // face
  ctx.strokeStyle = INK; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(sd * 11, -18, 4.5, 0, Math.PI * 2); ctx.fill();
    if (mood === 'grumpy') { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(sd * 18, -30); ctx.lineTo(sd * 5, -24); ctx.stroke(); }
  }
  ctx.fillStyle = '#5A2A1A'; ctx.beginPath(); ctx.arc(0, -6, 4, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2.5;
  if (mood === 'grumpy') { ctx.beginPath(); ctx.arc(0, 8, 7, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(0, 0, 7, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
  // paw with an acorn (raised to throw)
  const ax = lerp(-26, -40, arm), ay = lerp(6, -40, arm);
  ctx.strokeStyle = fur; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-18, 8); ctx.lineTo(ax, ay); ctx.stroke();
  if (acorn && arm < 0.95) drawAcorn(ctx, ax, ay - 8, 1);
  ctx.restore();
}
export function drawAcorn(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#C98A3E'; ctx.beginPath(); ctx.ellipse(0, 3, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7A4A22'; ctx.beginPath(); ctx.ellipse(0, -5, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7A4A22'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(2, -15); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ mouse (profile)
export function drawMouse(ctx, q) {
  const { x, y, s = 1, dir = 1, col = '#FF5C9A', arm = 20, hop = 0, eyes = 'open', needle = false } = q;
  ctx.save(); ctx.translate(x, y - hop); ctx.scale(s * dir, s);
  ctx.strokeStyle = '#C9A8B4'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-26, -14); ctx.quadraticCurveTo(-60, -6, -56, -40); ctx.stroke(); // tail
  ctx.fillStyle = '#D9B7C2'; for (const fx of [-10, 10]) { ctx.beginPath(); ctx.ellipse(fx, -2, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.save(); withShadow(ctx, 5, 0.25);
  piece(ctx, cutCircle(-2, -26, 27, 24, 3980, 0.6, 24), '#B7A9B4', { margin: 2.5, grainA: 0.08 });
  piece(ctx, cutCircle(20, -52, 19, 16, 3981, 0.5, 20), '#C6B9C3', { margin: 2.5, grainA: 0.08 });
  ctx.restore();
  for (const [ex, ey, r] of [[8, -70, 13], [24, -72, 11]]) { ctx.fillStyle = '#C6B9C3'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#F5B5C5'; ctx.beginPath(); ctx.arc(ex, ey, r * 0.55, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#F07A9A'; ctx.beginPath(); ctx.arc(39, -50, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 2.5;
  if (eyes === 'happy') { ctx.beginPath(); ctx.arc(26, -54, 4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  else if (eyes === 'closed') { ctx.beginPath(); ctx.moveTo(22, -56); ctx.lineTo(30, -56); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(26, -57, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(27.2, -58.4, 1.2, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(30, -46, 4, 0.3, 2.4); ctx.stroke();
  // scarf
  piece(ctx, cutPoly([[4, -40], [26, -38], [24, -30], [4, -32]], 3982, 0.3, 8), col, { margin: 1.5, grainA: 0.04 });
  piece(ctx, cutPoly([[6, -34], [-6, -20], [0, -18], [12, -32]], 3983, 0.3, 8), col, { margin: 1.5, grainA: 0.04 });
  // arm (+ needle)
  const a = (arm * Math.PI) / 180, sx = 12, sy = -30;
  const ex = sx + Math.sin(a) * 22, ey = sy + Math.cos(a) * 22;
  ctx.strokeStyle = '#B7A9B4'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = '#E8C9D2'; ctx.beginPath(); ctx.arc(ex, ey, 5, 0, Math.PI * 2); ctx.fill();
  if (needle) { ctx.strokeStyle = '#D8DDE6'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + Math.sin(a) * 16, ey + Math.cos(a) * 16); ctx.stroke(); }
  ctx.restore();
  return [x + dir * s * (ex + (needle ? Math.sin(a) * 16 : 0)), y - hop + s * (ey + (needle ? Math.cos(a) * 16 : 0))]; // paw / needle tip (world)
}

// ------------------------------------------------------------------ kite
export const KITE = { w: 200, h: 260 };
const kv = (w, h) => ({ T: [0, -0.38 * h], R: [0.5 * w, 0], B: [0, 0.62 * h], L: [-0.5 * w, 0], O: [0, 0] });
export const KITE_TOP = 0.38 * 260, KITE_BOT = 0.62 * 260;
// panels: 0 top-left (pink), 1 top-right (orange), 2 bottom-left (teal), 3 bottom-right (purple)
const PANELS = [['T', 'L'], ['T', 'R'], ['B', 'L'], ['B', 'R']];
const BARY = [[0.6, 0.2, 0.2], [0.2, 0.6, 0.2], [0.2, 0.2, 0.6]];
export function kitePanelStar(k, j, s = 1) {
  const v = kv(KITE.w * s, KITE.h * s);
  const [a, b] = PANELS[k];
  const [wa, wb, wo] = BARY[j];
  return [wa * v[a][0] + wb * v[b][0] + wo * v.O[0], wa * v[a][1] + wb * v[b][1] + wo * v.O[1]];
}
export function drawKite(ctx, q) {
  const { x, y, s = 1, rot = 0, stars = [[0, 0], [0, 0], [0, 0], [0, 0]], lit = 0, tail = 120, tailSway = 0, tailEnd = null } = q;
  const v = kv(KITE.w, KITE.h);
  // the tail with bows (drawn in world space so its end can sit on a grid point)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const bot = v.B;
  ctx.restore();
  const c = Math.cos(rot), sn = Math.sin(rot);
  const bx = x + s * (bot[0] * c - bot[1] * sn), by = y + s * (bot[0] * sn + bot[1] * c);
  const ex = tailEnd ? tailEnd[0] : bx + tailSway, ey = tailEnd ? tailEnd[1] : by + tail;
  ctx.strokeStyle = '#FFF3DC'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx, by);
  ctx.bezierCurveTo(bx + 18 + tailSway * 0.3, lerp(by, ey, 0.33), ex - 18, lerp(by, ey, 0.66), ex, ey); ctx.stroke();
  for (let k = 1; k <= 3; k++) {
    const u = k / 4, px = lerp(bx, ex, u) + Math.sin(u * Math.PI) * 12, py = lerp(by, ey, u);
    ctx.save(); ctx.translate(px, py);
    piece(ctx, cutPoly([[-12, -6], [0, 0], [-12, 6]], 3990 + k, 0.3, 6), MICE[k % 4].col, { margin: 1.5, grainA: 0 });
    piece(ctx, cutPoly([[12, -6], [0, 0], [12, 6]], 3994 + k, 0.3, 6), MICE[k % 4].col, { margin: 1.5, grainA: 0 });
    ctx.restore();
  }
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (lit > 0) {
    const g = ctx.createRadialGradient(0, 10, 20, 0, 10, 190);
    g.addColorStop(0, `rgba(255,230,140,${0.5 * lit})`); g.addColorStop(1, 'rgba(255,230,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 10, 190, 0, Math.PI * 2); ctx.fill();
  }
  ctx.save(); withShadow(ctx, 9, 0.35);
  piece(ctx, cutPoly([v.T, v.R, v.B, v.L], 3999, 0.8, 16), '#FFF6E6', { margin: 4, marginColor: '#FFE9A8', grainA: 0.08, edge: 'rgba(90,50,20,0.5)' });
  ctx.restore();
  // panel tints (each mouse's quarter), spars
  PANELS.forEach(([a, b], k) => {
    ctx.beginPath(); ctx.moveTo(...v[a]); ctx.lineTo(...v[b]); ctx.lineTo(...v.O); ctx.closePath();
    ctx.fillStyle = MICE[k].col; ctx.globalAlpha = 0.2; ctx.fill(); ctx.globalAlpha = 1;
  });
  ctx.strokeStyle = '#A8733E'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(...v.T); ctx.lineTo(...v.B); ctx.moveTo(...v.L); ctx.lineTo(...v.R); ctx.stroke();
  // stitches round the edge
  ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(120,70,40,0.45)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(v.T[0], v.T[1] + 10); ctx.lineTo(v.R[0] - 12, v.R[1]); ctx.lineTo(v.B[0], v.B[1] - 14); ctx.lineTo(v.L[0] + 12, v.L[1]); ctx.closePath(); ctx.stroke();
  ctx.setLineDash([]);
  // stars: n sewn per panel, each with its own pop scale
  stars.forEach(([n, glow, pops], k) => {
    for (let j = 0; j < 3; j++) {
      const sc = j < Math.floor(n) ? 1 : 0;
      const p = pops ? pops[j] : sc;
      if (p <= 0.01) continue;
      const [px, py] = kitePanelStar(k, j);
      drawStar(ctx, px, py, 16 * p, MICE[k].col, { glow: Math.max(glow, lit * 0.8), rot: -Math.PI / 2 + 0.2 * (j - 1) });
    }
  });
  ctx.restore();
  return [ex, ey];
}
