// Cut-paper puppets for "Drum It Around!" (new for english-37), built like the approved puppets: white cut margins, soft
// offset layer shadows, paper grain. The river page is seen from above (a map page), so every puppet is drawn top-down.
// drawOtter(ctx, q): an otter floating on its back (head up the page), looking up at us, with a bandana in its colour
//   and up to three little drums on its tummy. q = { x, y (tummy centre), s, rot (deg), col: OTTERS[k], drums (0..3),
//   armL, armR (deg: 0 resting on the tummy, 150 raised high), eyes: open|happy|closed|wide|squeeze, mouth:
//   smile|open|o|puff|grin, look: [dx, dy], bob (0..1 ripple), hidden (0..1 under water), hit (0..1 drum shake) }
// drawDrum(ctx, x, y, r, col, o): a drum seen from above (coloured shell rim with white lacing, cream drum head);
//   o = { tilt (0..1, floating: the shell shows below), hit (0..1 head ripples), alpha }
// drawDuckBoat(ctx, q): the parade's drum boat seen from above — a red hull with a cream deck, a striped round canopy
//   and a big yellow duck figurehead at the bow; q = { x, y (hull centre), s, heading (deg, canvas: 0 → right, 90 →
//   down; the bow points along it), eyes: open|worried|happy|dizzy|wide|closed, beak (0..1 open), look, blush }
// drawMiniBoat(ctx, q): a small parade boat (swan / frog / fish figurehead) seen from above; q = { x, y, s, heading, kind }
// drawDial(ctx, cx, cy, R, o): the turn dial — a dashed circle, the quarter lines, a wedge per quarter turn (filled
//   clockwise from the start heading, one colour per drummer), optional numbers and the rim pointer;
//   o = { alpha, start (deg), fill (0..4 quarters, fractional), wedgeA [4 alphas], nums (bool), pointer (deg | null), glow }
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, label } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const OTTERS = [
  { name: 'pink', col: '#FF5C9A', lt: '#FFC2DA', dk: '#C2336C' },
  { name: 'orange', col: '#FF8A1E', lt: '#FFD2A3', dk: '#C25E12' },
  { name: 'teal', col: '#17C3B2', lt: '#B5F2EA', dk: '#0E8478' },
  { name: 'purple', col: '#8E5CFF', lt: '#D9C8FF', dk: '#5B30C4' },
];
const INK = C.ink;
const FUR = { main: '#9A6440', dk: '#6E4227', lt: '#B98058', belly: '#F4DDBC', bellyDk: '#E2C298', nose: '#3A2418' };

export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// ------------------------------------------------------------------ shared face parts
function eye(ctx, ex, ey, kind, lx, ly, r) {
  ctx.lineCap = 'round'; ctx.strokeStyle = INK;
  if (kind === 'happy') { ctx.lineWidth = r * 0.42; ctx.beginPath(); ctx.arc(ex, ey + r * 0.45, r * 0.8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); return; }
  if (kind === 'closed') { ctx.lineWidth = r * 0.4; ctx.beginPath(); ctx.arc(ex, ey - r * 0.2, r * 0.8, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); return; }
  if (kind === 'squeeze') { ctx.lineWidth = r * 0.4; ctx.beginPath(); ctx.moveTo(ex - r * 0.8, ey - r * 0.5); ctx.lineTo(ex + r * 0.3, ey); ctx.lineTo(ex - r * 0.8, ey + r * 0.5); ctx.stroke(); return; }
  if (kind === 'dizzy') {
    ctx.lineWidth = r * 0.26; ctx.beginPath();
    for (let k = 0; k <= 26; k++) { const a = k * 0.55, rr = r * (0.08 + k * 0.036); const px = ex + rr * Math.cos(a), py = ey + rr * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); return;
  }
  const big = kind === 'wide' ? 1.2 : 1;
  ctx.beginPath(); ctx.ellipse(ex, ey, r * big, r * 1.12 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = r * 0.17; ctx.stroke();
  const pr = kind === 'wide' ? r * 0.42 : r * 0.6;
  const px = ex + clamp(lx, -1, 1) * r * 0.36, py = ey + clamp(ly, -1, 1) * r * 0.42;
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(px + pr * 0.35, py - pr * 0.4, pr * 0.38, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
}

// ------------------------------------------------------------------ drum (seen from above)
export function drawDrum(ctx, x, y, r, col, o = {}) {
  const { tilt = 0, hit = 0, alpha = 1 } = o;
  if (alpha <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y);
  const P = typeof col === 'string' ? { col, dk: col, lt: '#FFFFFF' } : col;
  withShadow(ctx, 4, 0.25);
  if (tilt > 0.01) {
    // floating, tipped toward us: the shell shows below the head
    const d = r * 0.55 * tilt;
    piece(ctx, cutPoly([[-r, 0], [r, 0], [r, d], [r * 0.7, d + r * 0.7], [0, d + r], [-r * 0.7, d + r * 0.7], [-r, d]], 4400 + Math.round(r), 0.6, 8), P.dk, { margin: 2, grainA: 0.06 });
    noShadow(ctx);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = Math.max(1.5, r * 0.08);
    ctx.beginPath();
    for (let k = 0; k <= 8; k++) { const px = -r * 0.9 + (k * r * 1.8) / 8, py = d * 0.5 + (k % 2 ? r * 0.35 : 0); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
    withShadow(ctx, 3, 0.2);
  }
  piece(ctx, cutCircle(0, 0, r, r, 4410 + Math.round(r), 0.8, 30), P.col, { margin: 2, grainA: 0.06 });
  noShadow(ctx);
  // lacing on the rim
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = Math.max(1.4, r * 0.07); ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let k = 0; k <= 16; k++) { const a = (k / 16) * Math.PI * 2, rr = k % 2 ? r * 0.94 : r * 0.8; const px = rr * Math.cos(a), py = rr * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke();
  // drum head
  const g = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.05, 0, 0, r * 0.75);
  g.addColorStop(0, '#FFFDF4'); g.addColorStop(1, '#F1DFC0');
  ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(120,80,40,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = hexA(P.col, 0.45); ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
  if (hit > 0.01) {
    ctx.strokeStyle = `rgba(255,255,255,${0.9 * hit})`; ctx.lineWidth = 2;
    for (const k of [0.35, 0.55]) { ctx.beginPath(); ctx.arc(0, 0, r * k * (1 + 0.15 * hit), 0, Math.PI * 2); ctx.stroke(); }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ otter (floating on its back, seen from above)
const SLOTS = [[-20, 32], [20, 32], [0, -2]]; // the three drums on the tummy
export const OTTER_SLOTS = SLOTS;
const DRUM_R = 19;
function paw(ctx, sx, ang, stick) {
  // shoulder at (sx*38, -30); the arm swings from resting on the tummy (0) to raised high (150)
  ctx.save(); ctx.translate(sx * 38, -30); ctx.rotate(sx * (-(ang - 20)) * D2R);
  withShadow(ctx, 3, 0.2);
  piece(ctx, cutPoly([[-9, 0], [9, 0], [8, 38], [-8, 38]], 4500 + (sx > 0 ? 1 : 0), 0.5, 6), FUR.main, { margin: 1.5, grainA: 0.06 });
  noShadow(ctx);
  if (stick) {
    ctx.strokeStyle = '#C98B4A'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(-sx * 10, 70); ctx.stroke();
    ctx.fillStyle = '#FFF4DE'; ctx.beginPath(); ctx.arc(-sx * 10, 72, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(90,50,20,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
  }
  ctx.fillStyle = FUR.dk; ctx.beginPath(); ctx.ellipse(0, 38, 10, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function drawOtter(ctx, q) {
  const s = q.s || 1;
  const hidden = clamp(q.hidden || 0);
  if (hidden >= 0.999) return;
  const P = q.col;
  const [lx, ly] = q.look || [0, 0];
  ctx.save();
  ctx.translate(q.x, q.y); ctx.rotate((q.rot || 0) * D2R);
  const sc = s * (1 - 0.35 * hidden);
  ctx.scale(sc, sc);
  ctx.globalAlpha *= 1 - hidden;
  // water ring round the floating body
  const bob = q.bob ?? 0.5;
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 6, 72 + 6 * bob, 96 + 6 * bob, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 6, 84 + 8 * bob, 110 + 8 * bob, 0, 0, Math.PI * 2); ctx.stroke();
  // tail + hind feet
  withShadow(ctx, 4, 0.22);
  piece(ctx, cutPoly([[-16, 58], [16, 58], [10, 112], [0, 140], [-10, 112]], 4520, 0.6, 8), FUR.dk, { margin: 2, grainA: 0.06 });
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 32, 74, 17, 13, 4522 + sx, 0.8, 18), FUR.dk, { margin: 2, grainA: 0.06 });
  // body
  const bg = ctx.createLinearGradient(-50, 0, 50, 0);
  bg.addColorStop(0, FUR.dk); bg.addColorStop(0.3, FUR.main); bg.addColorStop(0.7, FUR.main); bg.addColorStop(1, FUR.dk);
  piece(ctx, cutCircle(0, 12, 50, 68, 4530, 1.2, 40), bg, { margin: 2.5, grainA: 0.07 });
  noShadow(ctx);
  ctx.fillStyle = FUR.belly; ctx.beginPath(); ctx.ellipse(0, 18, 36, 52, 0, 0, Math.PI * 2); ctx.fill();
  // drums on the tummy
  const nd = q.drums ?? 3;
  const hit = q.hit || 0;
  for (let k = 0; k < nd; k++) drawDrum(ctx, SLOTS[k][0] + hit * 1.5 * Math.sin(k * 2.1), SLOTS[k][1] + hit * 2, DRUM_R, P, { hit });
  // head
  withShadow(ctx, 4, 0.22);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 33, -98, 11, 11, 4540 + sx, 0.6, 14), FUR.dk, { margin: 2, grainA: 0.05 });
  const hg = ctx.createRadialGradient(-8, -78, 6, 0, -66, 48);
  hg.addColorStop(0, FUR.lt); hg.addColorStop(1, FUR.main);
  piece(ctx, cutCircle(0, -68, 44, 40, 4544, 1.2, 36), hg, { margin: 2.5, grainA: 0.07 });
  noShadow(ctx);
  ctx.fillStyle = '#E8A0A0'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 33, -98, 5, 0, Math.PI * 2); ctx.fill(); }
  // bandana in the otter's colour across the top of the head
  piece(ctx, cutPoly([[-40, -86], [-30, -104], [-10, -111], [10, -111], [30, -104], [40, -86], [20, -92], [0, -94], [-20, -92]], 4550, 0.6, 8), P.col, { margin: 1.5, grainA: 0.05 });
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (const [dx, dy] of [[-22, -99], [0, -105], [22, -99]]) { ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, Math.PI * 2); ctx.fill(); }
  // muzzle, nose, whiskers
  ctx.fillStyle = FUR.belly; ctx.beginPath(); ctx.ellipse(0, -50, 27, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(60,35,20,0.55)'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(sx * 16, -50 + k * 4); ctx.lineTo(sx * 42, -54 + k * 9); ctx.stroke(); }
  ctx.fillStyle = FUR.nose; ctx.beginPath(); ctx.moveTo(-9, -60); ctx.quadraticCurveTo(0, -64, 9, -60); ctx.quadraticCurveTo(4, -51, 0, -50); ctx.quadraticCurveTo(-4, -51, -9, -60); ctx.fill();
  const mk = q.mouth || 'smile';
  ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
  if (mk === 'open' || mk === 'grin') {
    ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-11, -46); ctx.quadraticCurveTo(0, mk === 'grin' ? -28 : -30, 11, -46); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, -38, 5, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  } else if (mk === 'o') { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(0, -41, 5.5, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (mk === 'puff') {
    ctx.fillStyle = 'rgba(255,150,170,0.55)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 22, -46, 10, 0, Math.PI * 2); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-5, -43); ctx.lineTo(5, -43); ctx.stroke();
  } else { ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(0, -46); ctx.moveTo(-8, -44); ctx.quadraticCurveTo(-4, -40, 0, -46); ctx.quadraticCurveTo(4, -40, 8, -44); ctx.stroke(); }
  const ek = q.eyes || 'open';
  for (const sx of [-1, 1]) eye(ctx, sx * 17, -76, ek, lx, ly, 8.5);
  ctx.fillStyle = 'rgba(255,120,150,0.35)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 30, -60, 6, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  // arms with drumsticks
  paw(ctx, -1, q.armL ?? 10, nd > 0 || q.sticks);
  paw(ctx, 1, q.armR ?? 10, nd > 0 || q.sticks);
  ctx.restore();
}

// ------------------------------------------------------------------ the duck boat (seen from above, bow along +x)
const HULL = (() => {
  const pts = [];
  for (let k = 0; k <= 10; k++) { const a = Math.PI / 2 + (k / 10) * Math.PI; pts.push([-150 + 62 * Math.cos(a), 74 * Math.sin(a)]); } // round stern
  pts.push([60, -78]);
  for (let k = 1; k <= 8; k++) { const u = k / 8; pts.push([60 + 150 * u, -78 * Math.cos((u * Math.PI) / 2) * (1 - 0.1 * u)]); }
  for (let k = 7; k >= 1; k--) { const u = k / 8; pts.push([60 + 150 * u, 78 * Math.cos((u * Math.PI) / 2) * (1 - 0.1 * u)]); }
  pts.push([60, 78]);
  return pts;
})();
const inset = (pts, k) => pts.map(([x, y]) => [x * k + (1 - k) * -10, y * (k - 0.1)]);
export function drawDuckBoat(ctx, q) {
  const s = q.s || 1;
  const [lx, ly] = q.look || [0, 0];
  ctx.save();
  ctx.translate(q.x, q.y); ctx.rotate((q.heading ?? 90) * D2R); ctx.scale(s, s);
  // wake ripples behind the stern
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
  for (const k of [0, 1]) { ctx.beginPath(); ctx.ellipse(-10, 0, 250 + 18 * k, 108 + 14 * k, 0, 0, Math.PI * 2); ctx.globalAlpha = 0.6 - 0.25 * k; ctx.stroke(); }
  ctx.globalAlpha = 1;
  // tail feathers at the stern
  withShadow(ctx, 5, 0.25);
  for (const [a, len] of [[-0.55, 62], [0.55, 62], [0, 72]]) { // a fan of three rounded tail feathers
    ctx.save(); ctx.translate(-196, 0); ctx.rotate(Math.PI + a);
    piece(ctx, cutCircle(len * 0.55, 0, len * 0.55, 19, 4600 + Math.round(a * 10), 0.7, 20), a ? '#FFC92E' : '#FFD23A', { margin: 2.5, grainA: 0.06 });
    ctx.restore();
  }
  // hull
  const hg = ctx.createLinearGradient(0, -80, 0, 80);
  hg.addColorStop(0, '#E8473C'); hg.addColorStop(0.5, '#F2643C'); hg.addColorStop(1, '#C8352E');
  piece(ctx, cutPoly(HULL, 4610, 1.0, 14), hg, { margin: 3.5, grainA: 0.07 });
  noShadow(ctx);
  // cream gunwale stripe + wooden deck with planks
  piece(ctx, cutPoly(inset(HULL, 0.9), 4612, 0.6, 12), '#FFF1D6', { margin: 0, grainA: 0.04 });
  piece(ctx, cutPoly(inset(HULL, 0.8), 4614, 0.6, 12), '#E9C48E', { margin: 0, grainA: 0.08 });
  ctx.save(); ctx.beginPath(); inset(HULL, 0.8).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.clip();
  ctx.strokeStyle = 'rgba(150,100,50,0.35)'; ctx.lineWidth = 2;
  for (let y = -54; y <= 54; y += 18) { ctx.beginPath(); ctx.moveTo(-220, y); ctx.lineTo(200, y); ctx.stroke(); }
  ctx.restore();
  // bunting along both rails
  const bcols = ['#FF5C9A', '#FFD23A', '#17C3B2', '#8E5CFF', '#FF8A1E'];
  for (const sy of [-1, 1]) for (let k = 0; k < 9; k++) {
    const x0 = -170 + k * 34;
    ctx.fillStyle = bcols[k % 5];
    ctx.beginPath(); ctx.moveTo(x0, sy * 66); ctx.lineTo(x0 + 24, sy * 66); ctx.lineTo(x0 + 12, sy * 50); ctx.closePath(); ctx.fill();
  }
  // round striped canopy (shows the turn clearly)
  withShadow(ctx, 7, 0.3);
  piece(ctx, cutCircle(-40, 0, 66, 66, 4620, 1.0, 36), '#FFFDF8', { margin: 2, grainA: 0.05 });
  noShadow(ctx);
  for (let k = 0; k < 8; k++) {
    if (k % 2) continue;
    ctx.fillStyle = k % 4 ? '#8E5CFF' : '#FF5C9A';
    ctx.beginPath(); ctx.moveTo(-40, 0); ctx.arc(-40, 0, 63, (k * Math.PI) / 4, ((k + 1) * Math.PI) / 4); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(42,22,80,0.25)'; ctx.lineWidth = 1.5;
  for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-40 + 63 * Math.cos((k * Math.PI) / 4), 63 * Math.sin((k * Math.PI) / 4)); ctx.stroke(); }
  ctx.fillStyle = '#FFD23A'; ctx.beginPath(); ctx.arc(-40, 0, 11, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(160,110,10,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  // the duck figurehead: neck, head, beak
  withShadow(ctx, 6, 0.28);
  piece(ctx, cutCircle(150, 0, 44, 40, 4630, 0.8, 24), '#FFC92E', { margin: 2.5, grainA: 0.05 });
  const dg = ctx.createRadialGradient(176, -18, 8, 190, 0, 70);
  dg.addColorStop(0, '#FFF0A0'); dg.addColorStop(1, '#FFC21E');
  piece(ctx, cutCircle(192, 0, 62, 58, 4632, 1.0, 36), dg, { margin: 3, grainA: 0.06 });
  const beakOpen = clamp(q.beak || 0);
  piece(ctx, cutPoly([[236, -30], [272, -32], [298, -18], [302, 0], [298, 18], [272, 32], [236, 30]], 4634, 0.6, 8), '#FF8A1E', { margin: 2, grainA: 0.05 });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(160,70,0,0.6)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(244, 0); ctx.lineTo(296, 0); ctx.stroke();
  if (beakOpen > 0.05) { ctx.fillStyle = '#B5300F'; ctx.beginPath(); ctx.ellipse(272, 0, 22, 7 * beakOpen, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(160,70,0,0.55)'; for (const sy of [-1, 1]) { ctx.beginPath(); ctx.ellipse(282, sy * 9, 3.5, 2.2, 0, 0, Math.PI * 2); ctx.fill(); }
  // eyes (looking up at us), brows, blush
  const ek = q.eyes || 'open';
  const eyeKind = ek === 'worried' ? 'open' : ek;
  for (const sy of [-1, 1]) eye(ctx, 204, sy * 27, eyeKind, lx, ly, 15);
  if (ek === 'worried') {
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const sy of [-1, 1]) { ctx.beginPath(); ctx.moveTo(ek === 'worried' ? 168 : 170, sy * 16); ctx.lineTo(ek === 'worried' ? 182 : 170, sy * 44); ctx.stroke(); }
  }
  ctx.fillStyle = `rgba(255,110,140,${0.3 + 0.4 * clamp(q.blush || 0)})`;
  for (const sy of [-1, 1]) { ctx.beginPath(); ctx.ellipse(222, sy * 46, 8, 11, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ mini parade boats
const MINI = {
  swan: { hull: '#7FB8FF', dk: '#4F86D6', head: '#FFFFFF', beak: '#FF8A1E' },
  frog: { hull: '#FFD23A', dk: '#C29A0E', head: '#5BC85A', beak: null },
  fish: { hull: '#B58CFF', dk: '#7A4FD0', head: '#FF8A1E', beak: null },
};
export function drawMiniBoat(ctx, q) {
  const M = MINI[q.kind] || MINI.swan;
  ctx.save();
  ctx.translate(q.x, q.y); ctx.rotate((q.heading ?? -90) * D2R); ctx.scale(q.s || 0.6, q.s || 0.6);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-20, 0, 190, 90, 0, 0, Math.PI * 2); ctx.stroke();
  withShadow(ctx, 6, 0.28);
  piece(ctx, cutPoly(HULL, 4700 + q.kind.length, 1.0, 14), M.hull, { margin: 3.5, grainA: 0.07 });
  noShadow(ctx);
  piece(ctx, cutPoly(inset(HULL, 0.82), 4702, 0.6, 12), '#FFF1D6', { margin: 0, grainA: 0.05 });
  ctx.fillStyle = M.dk; for (const xx of [-110, -40, 30]) { ctx.beginPath(); ctx.arc(xx, 0, 20, 0, Math.PI * 2); ctx.fill(); }
  withShadow(ctx, 5, 0.25);
  piece(ctx, cutCircle(180, 0, 52, 48, 4710 + q.kind.length, 1.0, 30), M.head, { margin: 2.5, grainA: 0.05 });
  noShadow(ctx);
  if (q.kind === 'swan') { piece(ctx, cutPoly([[220, -16], [262, 0], [220, 16]], 4712, 0.5, 6), M.beak, { margin: 1.5 }); }
  if (q.kind === 'frog') { for (const sy of [-1, 1]) { ctx.fillStyle = '#5BC85A'; ctx.beginPath(); ctx.arc(200, sy * 34, 18, 0, Math.PI * 2); ctx.fill(); } }
  if (q.kind === 'fish') { ctx.fillStyle = '#FFB35C'; ctx.beginPath(); ctx.moveTo(140, -46); ctx.lineTo(170, -70); ctx.lineTo(176, -40); ctx.closePath(); ctx.fill(); }
  for (const sy of [-1, 1]) eye(ctx, q.kind === 'frog' ? 202 : 196, sy * (q.kind === 'frog' ? 34 : 22), q.eyes || 'open', 1, 0, q.kind === 'frog' ? 11 : 10);
  ctx.restore();
}

// ------------------------------------------------------------------ the turn dial
export function drawDial(ctx, cx, cy, R, o = {}) {
  const a = o.alpha ?? 1;
  if (a <= 0.01) return;
  const start = (o.start ?? 90) * D2R;
  const fill = clamp(o.fill ?? 0, 0, 4);
  const wa = o.wedgeA || [1, 1, 1, 1];
  ctx.save(); ctx.globalAlpha *= a;
  // wedges, clockwise from the start heading, one colour per quarter (per drummer)
  for (let i = 0; i < 4; i++) {
    const amt = clamp(fill - i, 0, 1);
    if (amt <= 0 || wa[i] <= 0.01) continue;
    ctx.save(); ctx.globalAlpha *= wa[i];
    const a0 = start + (i * Math.PI) / 2, a1 = a0 + (amt * Math.PI) / 2;
    const g = ctx.createRadialGradient(cx, cy, R * 0.25, cx, cy, R);
    g.addColorStop(0, hexA(OTTERS[i].col, 0.3)); g.addColorStop(1, hexA(OTTERS[i].col, 0.72));
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath();
    ctx.fillStyle = 'rgba(255,253,248,0.42)'; ctx.fill(); // cream underlay keeps the colours clean on the blue water
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = hexA(OTTERS[i].dk, 0.95); ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke();
    ctx.restore();
  }
  // dashed circle + quarter lines
  ctx.setLineDash([16, 12]); ctx.strokeStyle = 'rgba(255,253,248,0.9)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) { const an = start + (i * Math.PI) / 2; ctx.beginPath(); ctx.moveTo(cx + R * 0.32 * Math.cos(an), cy + R * 0.32 * Math.sin(an)); ctx.lineTo(cx + R * Math.cos(an), cy + R * Math.sin(an)); ctx.stroke(); }
  ctx.setLineDash([]);
  // start marker on the rim (a star) and numbers
  if (o.startMark) {
    ctx.save(); ctx.translate(cx + R * Math.cos(start), cy + R * Math.sin(start));
    ctx.fillStyle = '#FFFDF8'; ctx.strokeStyle = C.ink; ctx.lineWidth = 3;
    ctx.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 9 : 22, an = -Math.PI / 2 + (k * Math.PI) / 5; ctx.lineTo(rr * Math.cos(an), rr * Math.sin(an)); } ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  if (o.nums) for (let i = 0; i < 4; i++) {
    const amt = clamp(fill - i, 0, 1);
    if (amt < 0.98 || wa[i] <= 0.01) continue;
    const an = start + ((i + 0.5) * Math.PI) / 2;
    const px = cx + R * 0.8 * Math.cos(an), py = cy + R * 0.8 * Math.sin(an);
    ctx.save(); ctx.globalAlpha *= wa[i];
    withShadow(ctx, 5, 0.3);
    piece(ctx, cutCircle(px, py, 30, 30, 4800 + i, 0.8, 22), '#FFFDF8', { margin: 0, grainA: 0.04, edge: hexA(OTTERS[i].dk, 0.8) });
    noShadow(ctx);
    label(ctx, String(i + 1), px, py + 2, 40, { fill: OTTERS[i].dk });
    ctx.restore();
  }
  // rim pointer (where the bow points)
  if (o.pointer != null) {
    const an = o.pointer * D2R;
    ctx.save(); ctx.translate(cx + R * Math.cos(an), cy + R * Math.sin(an)); ctx.rotate(an);
    if (o.glow) { const gg = ctx.createRadialGradient(0, 0, 4, 0, 0, 70); gg.addColorStop(0, `rgba(255,240,150,${0.85 * o.glow})`); gg.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fill(); }
    withShadow(ctx, 5, 0.3);
    piece(ctx, cutPoly([[-20, -26], [34, 0], [-20, 26], [-8, 0]], 4820, 0.5, 6), '#FF8A1E', { margin: 3, grainA: 0.04 });
    noShadow(ctx);
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ BOOM rings
export function drawBoomRings(ctx, x, y, t, col) {
  // t: frames since the hit
  if (t < 0 || t > 20) return;
  for (let k = 0; k < 3; k++) {
    const u = clamp((t - k * 3) / 16);
    if (u <= 0 || u >= 1) continue;
    ctx.strokeStyle = k === 1 ? hexA(col, 0.8 * (1 - u)) : `rgba(255,253,248,${0.9 * (1 - u)})`;
    ctx.lineWidth = 10 * (1 - u) + 2;
    ctx.beginPath(); ctx.arc(x, y, 40 + 130 * u, 0, Math.PI * 2); ctx.stroke();
  }
}
