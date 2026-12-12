// Cut-paper puppets for "The Mirror Path" (new for english-36), built like the approved puppets: white cut margins,
// soft offset layer shadows, paper grain.
// drawMoth(ctx, q): a fluffy little moth seen from the front — round cream body with a fluffy white collar, big eyes,
//   feathery antennae, four soft wings (lilac upper wings with an eye-spot, pink lower wings), all mirror-symmetric.
//   q = { x, y (base of the body), s, flap (0..1, 1 = wings up), eyes: open|sad|happy|closed|wide|dizzy, mouth:
//   smile|sad|o|open|wobble, look: [dx, dy], tear (0..1), droop (0..1 antennae), rot (deg), blush }
// drawFirefly(ctx, q): a round little firefly — dark plum head and body, big eyes, two dotted antennae, a scarf in its
//   pair colour, see-through wings and a glowing yellow-green tail.
//   q = { x, y (centre), s, col, flap (0..1), eyes: open|happy|closed|wide, mouth: smile|open|o, look, glow (0..1),
//   armL, armR (deg: 0 down, 90 out, 160 up), rot (deg), glasses }
// drawLantern(ctx, x, y, s, col, o): a round paper lantern (top and bottom caps, ribs, tassel) on an optional garden
//   stake; o = { lit 0..1, alpha, swing (rad), stake: ground y | null, ghost (dashed outline only), pulse 0..1 }
// lanternGlow(ctx, x, y, s, col, lit): the additive halo + the pool of light it throws on the grass.
// drawMark(ctx, x, y, s, ok): a green tick or a red cross on a white paper disc.
// drawCountTag(ctx, x, y, text, s): a cream number tag.
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, label } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const PAIRS = [
  { name: 'pink', col: '#FF6FA8', lt: '#FFC2DA', dk: '#C93F7A' },
  { name: 'orange', col: '#FF9436', lt: '#FFD2A3', dk: '#C25E12' },
  { name: 'yellow', col: '#FFD23A', lt: '#FFF0A6', dk: '#C29A0E' },
  { name: 'lilac', col: '#B58CFF', lt: '#E2D2FF', dk: '#7A4FD0' },
  { name: 'mint', col: '#4FDDB0', lt: '#BDF7E3', dk: '#1F9C77' },
];
const INK = C.ink;

export function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// ------------------------------------------------------------------ eyes / mouth shared by both puppets
function eye(ctx, ex, ey, kind, lx, ly, r, sx) {
  ctx.lineCap = 'round'; ctx.strokeStyle = INK;
  if (kind === 'happy') { ctx.lineWidth = r * 0.38; ctx.beginPath(); ctx.arc(ex, ey + r * 0.45, r * 0.8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); return; }
  if (kind === 'closed') { ctx.lineWidth = r * 0.36; ctx.beginPath(); ctx.arc(ex, ey - r * 0.2, r * 0.8, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); return; }
  if (kind === 'dizzy') {
    ctx.lineWidth = r * 0.24; ctx.beginPath();
    for (let k = 0; k <= 26; k++) { const a = k * 0.55, rr = r * (0.08 + k * 0.034); const px = ex + rr * Math.cos(a), py = ey + rr * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); return;
  }
  const big = kind === 'wide' ? 1.18 : 1;
  ctx.beginPath(); ctx.ellipse(ex, ey, r * big, r * 1.12 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = r * 0.17; ctx.stroke();
  const pr = kind === 'wide' ? r * 0.42 : r * 0.62;
  const px = ex + clamp(lx, -1, 1) * r * 0.36, py = ey + clamp(ly, -1, 1) * r * 0.42;
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(px + pr * 0.35, py - pr * 0.4, pr * 0.38, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  if (kind === 'sad') { ctx.lineWidth = r * 0.26; ctx.beginPath(); ctx.moveTo(ex + sx * r * 0.9, ey - r * 1.3); ctx.lineTo(ex - sx * r * 0.8, ey - r * 1.7); ctx.stroke(); }
}
function mouth(ctx, kind, y, w) {
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, w * 0.24); ctx.lineCap = 'round';
  if (kind === 'open') {
    ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(-w, y); ctx.quadraticCurveTo(0, y + w * 2.2, w, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, y + w * 0.9, w * 0.45, w * 0.28, 0, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'o') { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(0, y + w * 0.4, w * 0.45, w * 0.55, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (kind === 'sad') { ctx.beginPath(); ctx.moveTo(-w * 0.8, y + w * 0.6); ctx.quadraticCurveTo(0, y - w * 0.3, w * 0.8, y + w * 0.6); ctx.stroke(); }
  else if (kind === 'wobble') { ctx.beginPath(); ctx.moveTo(-w, y); for (let k = 0; k <= 4; k++) ctx.lineTo(-w + k * w * 0.5, y + (k % 2 ? -w * 0.3 : 0)); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-w * 0.8, y); ctx.quadraticCurveTo(0, y + w * 0.8, w * 0.8, y); ctx.stroke(); }
}

// ------------------------------------------------------------------ the moth
const MOTH = { body: '#F4E6C6', bodyDk: '#D9BE8C', fluff: '#FFFDF4', up: '#B9A2F2', upDk: '#7E64CF', upLt: '#E3D8FF', lo: '#F7A9C8', loDk: '#D06C98', spot: '#FFE58A' };
function mothWing(ctx, sx, upper, flap, seed) {
  // hinge at the shoulder; the wing folds up as flap → 1 (scale in x by cos)
  const fold = upper ? lerp(1, 0.35, flap) : lerp(1, 0.55, flap);
  const lift = upper ? lerp(0, -0.42, flap) : lerp(0, -0.2, flap);
  ctx.save(); ctx.translate(sx * 10, upper ? -72 : -46); ctx.rotate(sx * lift); ctx.scale(sx * fold, 1);
  const pts = upper
    ? [[0, 0], [18, -40], [54, -70], [92, -74], [112, -52], [108, -18], [86, 8], [48, 20], [14, 14]]
    : [[0, 0], [30, 6], [62, 22], [76, 48], [62, 70], [36, 70], [14, 46], [2, 20]];
  withShadow(ctx, 5, 0.24);
  const g = ctx.createRadialGradient(40, -20, 6, 50, -10, 110);
  if (upper) { g.addColorStop(0, MOTH.upLt); g.addColorStop(0.55, MOTH.up); g.addColorStop(1, MOTH.upDk); }
  else { g.addColorStop(0, '#FFE1EE'); g.addColorStop(0.6, MOTH.lo); g.addColorStop(1, MOTH.loDk); }
  piece(ctx, cutPoly(pts, 9100 + seed + (upper ? 0 : 4), 0.7, 8), g, { margin: 3, grainA: 0.07 });
  noShadow(ctx);
  // scalloped fringe + veins + eye spot
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  const veins = upper ? [[96, -64], [110, -34], [84, 2]] : [[66, 50], [44, 64]];
  for (const [vx, vy] of veins) { ctx.beginPath(); ctx.moveTo(6, upper ? -4 : 4); ctx.quadraticCurveTo(vx * 0.5, vy * 0.35, vx * 0.92, vy * 0.92); ctx.stroke(); }
  if (upper) {
    ctx.fillStyle = MOTH.upDk; ctx.beginPath(); ctx.arc(70, -36, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = MOTH.spot; ctx.beginPath(); ctx.arc(70, -36, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(66, -40, 3.6, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(46, 40, 8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function antenna(ctx, sx, droop) {
  // feathery antenna: a curved spine with little side combs
  const base = [sx * 12, -150];
  const tip = [sx * lerp(44, 62, droop), lerp(-214, -150, droop)];
  const ctrl = [sx * lerp(14, 52, droop), lerp(-206, -196, droop)];
  ctx.strokeStyle = MOTH.bodyDk; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(...base); ctx.quadraticCurveTo(...ctrl, ...tip); ctx.stroke();
  ctx.lineWidth = 2;
  for (let k = 2; k <= 9; k++) {
    const u = k / 10;
    const px = (1 - u) * (1 - u) * base[0] + 2 * (1 - u) * u * ctrl[0] + u * u * tip[0];
    const py = (1 - u) * (1 - u) * base[1] + 2 * (1 - u) * u * ctrl[1] + u * u * tip[1];
    const len = 9 * Math.sin(u * Math.PI) + 3;
    ctx.beginPath(); ctx.moveTo(px - len * 0.6, py - len * 0.3); ctx.lineTo(px, py); ctx.lineTo(px + len * 0.6, py - len * 0.3); ctx.stroke();
  }
}
export function drawMoth(ctx, q) {
  const s = q.s || 1;
  const [lx, ly] = q.look || [0, 0];
  ctx.save();
  ctx.translate(q.x, q.y); ctx.rotate((q.rot || 0) * D2R); ctx.scale(s, s);
  const flap = clamp(q.flap || 0);
  // wings (lower then upper, both sides)
  for (const sx of [-1, 1]) mothWing(ctx, sx, false, flap, sx > 0 ? 1 : 0);
  for (const sx of [-1, 1]) mothWing(ctx, sx, true, flap, sx > 0 ? 1 : 0);
  // body
  withShadow(ctx, 5, 0.25);
  const bg = ctx.createLinearGradient(0, -110, 0, 0);
  bg.addColorStop(0, MOTH.body); bg.addColorStop(1, MOTH.bodyDk);
  piece(ctx, cutCircle(0, -48, 30, 50, 9120, 1.6, 40), bg, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(160,120,70,0.45)'; ctx.lineWidth = 2.5;
  for (const yy of [-34, -18]) { ctx.beginPath(); ctx.moveTo(-24, yy); ctx.quadraticCurveTo(0, yy + 8, 24, yy); ctx.stroke(); }
  // antennae behind the head
  for (const sx of [-1, 1]) antenna(ctx, sx, clamp(q.droop || 0));
  // fluffy collar
  withShadow(ctx, 4, 0.2);
  piece(ctx, cutCircle(0, -96, 42, 20, 9122, 3.2, 26), MOTH.fluff, { margin: 0, grainA: 0.05 });
  noShadow(ctx);
  // head
  const hg = ctx.createRadialGradient(-8, -134, 4, 0, -124, 40);
  hg.addColorStop(0, '#FFF8E8'); hg.addColorStop(1, MOTH.body);
  piece(ctx, cutCircle(0, -124, 34, 30, 9124, 1.8, 36), hg, { margin: 2.5, grainA: 0.06 });
  // cheeks
  const bl = 0.4 + 0.6 * clamp(q.blush || 0);
  ctx.fillStyle = `rgba(255,120,150,${0.38 * bl})`;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 22, -114, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill(); }
  const ek = q.eyes || 'open';
  for (const sx of [-1, 1]) eye(ctx, sx * 13, -128, ek, lx, ly, 10, sx);
  mouth(ctx, q.mouth || 'smile', -108, 6);
  // a tear
  if ((q.tear || 0) > 0.01) {
    const t = clamp(q.tear);
    const ty = -116 + 20 * t;
    ctx.save(); ctx.translate(-22, ty); ctx.scale(1.7, 1.7);
    ctx.fillStyle = `rgba(150,215,255,${0.95 * Math.min(1, t * 3)})`; ctx.strokeStyle = `rgba(255,255,255,${0.9 * Math.min(1, t * 3)})`; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, -7); ctx.quadraticCurveTo(-6, 2, 0, 5); ctx.quadraticCurveTo(6, 2, 0, -7); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the fireflies
const FF = { head: '#FFB07A', headLt: '#FFD9B8', body: '#3B2C6E', shield: '#FF8C6B', tail: '#E8FF74', tailDk: '#B7D93A', wing: 'rgba(225,235,255,0.55)' };
export function drawFirefly(ctx, q) {
  const s = q.s || 1;
  const [lx, ly] = q.look || [0, 0];
  const P = q.col;
  const glow = clamp(q.glow ?? 1);
  ctx.save();
  ctx.translate(q.x, q.y); ctx.rotate((q.rot || 0) * D2R); ctx.scale(s, s);
  // tail glow (additive) behind everything
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const hg = ctx.createRadialGradient(0, 30, 2, 0, 30, 70);
  hg.addColorStop(0, `rgba(230,255,120,${0.55 * glow})`); hg.addColorStop(1, 'rgba(230,255,120,0)');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(0, 30, 70, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // wings (behind the body), beating
  const fl = clamp(q.flap ?? 0.5);
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.translate(sx * 10, -6); ctx.rotate(sx * lerp(0.2, 1.1, fl));
    ctx.fillStyle = FF.wing; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(sx * 22, -10, 24, 12, sx * -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // glowing tail
  withShadow(ctx, 4, 0.22);
  const tg = ctx.createRadialGradient(0, 30, 2, 0, 30, 26);
  tg.addColorStop(0, '#FFFFF0'); tg.addColorStop(0.45, FF.tail); tg.addColorStop(1, FF.tailDk);
  piece(ctx, cutCircle(0, 26, 19, 22, 9200, 0.7, 30), glow > 0.2 ? tg : '#8E9C5A', { margin: 2.5, grainA: 0.04 });
  noShadow(ctx);
  // body + shield
  piece(ctx, cutCircle(0, 2, 17, 15, 9202, 0.6, 28), FF.body, { margin: 2.5, grainA: 0.06 });
  // arms
  ctx.lineCap = 'round';
  for (const [sx, ang] of [[-1, q.armL ?? 40], [1, q.armR ?? 40]]) {
    const a = ang * D2R;
    const sh = [sx * 13, 0];
    const hd = [sh[0] + sx * Math.sin(a) * 22, sh[1] + Math.cos(a) * 22];
    ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...hd); ctx.stroke();
    ctx.strokeStyle = FF.body; ctx.lineWidth = 5.5; ctx.stroke();
  }
  // scarf in the pair colour
  piece(ctx, cutPoly([[-20, -12], [20, -12], [22, -4], [8, -2], [12, 12], [4, 12], [0, -2], [-22, -4]], 9204, 0.4, 6), P.col, { margin: 2, grainA: 0.05, edge: P.dk });
  // antennae
  ctx.strokeStyle = '#2E2357'; ctx.lineWidth = 2.6;
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sx * 8, -40); ctx.quadraticCurveTo(sx * 12, -60, sx * 22, -64); ctx.stroke();
    ctx.fillStyle = P.col; ctx.beginPath(); ctx.arc(sx * 22, -64, 4.5, 0, Math.PI * 2); ctx.fill();
  }
  // head
  withShadow(ctx, 3, 0.2);
  const fh = ctx.createRadialGradient(-6, -34, 2, 0, -28, 24);
  fh.addColorStop(0, FF.headLt); fh.addColorStop(1, FF.head);
  piece(ctx, cutCircle(0, -28, 22, 19, 9206, 0.6, 30), fh, { margin: 2.5, grainA: 0.05, edge: 'rgba(160,80,40,0.4)' });
  ctx.fillStyle = 'rgba(42,22,80,0.85)'; ctx.beginPath(); ctx.ellipse(0, -44, 9, 4, 0, Math.PI, 0); ctx.fill();
  noShadow(ctx);
  for (const sx of [-1, 1]) eye(ctx, sx * 9, -30, q.eyes || 'open', lx, ly, 7.5, sx);
  if (q.glasses) {
    ctx.strokeStyle = '#FFE58A'; ctx.lineWidth = 2.2;
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 9, -30, 10, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-1, -31); ctx.lineTo(1, -31); ctx.stroke();
  }
  ctx.save(); ctx.translate(0, 0); mouth(ctx, q.mouth || 'smile', -17, 4.2); ctx.restore();
  ctx.fillStyle = 'rgba(255,100,130,0.5)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 15, -21, 4, 2.6, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ lanterns
export function lanternGlow(ctx, x, y, s, col, lit, ground = null) {
  if (lit <= 0.01) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const r = 120 * s;
  const g = ctx.createRadialGradient(x, y, 6 * s, x, y, r);
  g.addColorStop(0, `rgba(255,236,170,${0.42 * lit})`); g.addColorStop(0.35, hexA(col, 0.22 * lit)); g.addColorStop(1, hexA(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  if (ground !== null) {
    ctx.save(); ctx.translate(x, ground); ctx.scale(1, 0.32);
    const p = ctx.createRadialGradient(0, 0, 4, 0, 0, 110 * s);
    p.addColorStop(0, `rgba(255,230,160,${0.3 * lit})`); p.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = p; ctx.beginPath(); ctx.arc(0, 0, 110 * s, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
export function drawLantern(ctx, x, y, s, P, o = {}) {
  const lit = clamp(o.lit ?? 0);
  ctx.save();
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  if (o.stake !== undefined && o.stake !== null && !o.ghost) {
    // garden stake: a thin stick from the ground up to a little hook arm over the lantern
    ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, o.stake); ctx.lineTo(x, y - 46 * s); ctx.stroke();
    ctx.strokeStyle = '#8A6238'; ctx.lineWidth = 4 * s; ctx.stroke();
  }
  ctx.translate(x, y); ctx.rotate(o.swing || 0); ctx.scale(s, s);
  if (o.ghost) {
    ctx.setLineDash([7, 6]); ctx.lineWidth = 3.5; ctx.strokeStyle = P.col;
    ctx.fillStyle = hexA(P.col, 0.16 + 0.2 * (o.pulse || 0));
    ctx.beginPath(); ctx.ellipse(0, 0, 30, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-13, -36); ctx.lineTo(13, -36); ctx.moveTo(-13, 36); ctx.lineTo(13, 36); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }
  // handle loop
  ctx.strokeStyle = '#2A1650'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, -44, 7, Math.PI, 0); ctx.stroke();
  withShadow(ctx, 4, 0.25);
  const g = ctx.createRadialGradient(-6, -6, 3, 0, 0, 38);
  const warm = lit > 0 ? `rgba(255,250,220,${0.25 + 0.75 * lit})` : P.lt;
  g.addColorStop(0, lit > 0.05 ? warm : P.lt); g.addColorStop(0.5, lit > 0.05 ? P.lt : P.col); g.addColorStop(1, P.col);
  piece(ctx, cutCircle(0, 0, 30, 34, 9300 + (o.seed || 0), 0.6, 36), g, { margin: 2.5, grainA: 0.05, edge: P.dk });
  noShadow(ctx);
  // ribs
  ctx.strokeStyle = hexA(P.dk, 0.55); ctx.lineWidth = 1.8;
  for (const k of [-0.55, 0, 0.55]) { ctx.beginPath(); ctx.ellipse(0, 0, 30 * Math.abs(k) + 0.5, 34, 0, -Math.PI / 2, Math.PI / 2, k < 0); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 10, 0, 0, Math.PI); ctx.stroke();
  // caps
  ctx.fillStyle = '#2A1650';
  ctx.fillRect(-14, -39, 28, 8); ctx.fillRect(-14, 31, 28, 8);
  // tassel
  ctx.strokeStyle = P.dk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 39); ctx.lineTo(0, 52); ctx.stroke();
  ctx.fillStyle = P.col; ctx.beginPath(); ctx.moveTo(-5, 50); ctx.lineTo(5, 50); ctx.lineTo(3, 62); ctx.lineTo(-3, 62); ctx.closePath(); ctx.fill();
  // inner flame glow
  if (lit > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const fg = ctx.createRadialGradient(0, 4, 1, 0, 4, 26);
    fg.addColorStop(0, `rgba(255,245,200,${0.85 * lit})`); fg.addColorStop(1, 'rgba(255,245,200,0)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, 4, 26, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  if ((o.pulse || 0) > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(255,255,230,${0.8 * o.pulse})`; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, 30 + 18 * o.pulse, 34 + 18 * o.pulse, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ marks + tags
export function drawMark(ctx, x, y, s, ok) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutCircle(0, 0, 25, 25, ok ? 9400 : 9401, 0.6, 26), '#FFFDF8', { margin: 0, grainA: 0.04, edge: ok ? '#1F9C55' : '#D2343A' });
  noShadow(ctx);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 7;
  if (ok) { ctx.strokeStyle = '#22A85A'; ctx.beginPath(); ctx.moveTo(-11, 1); ctx.lineTo(-3, 10); ctx.lineTo(12, -9); ctx.stroke(); }
  else { ctx.strokeStyle = '#E0393F'; ctx.beginPath(); ctx.moveTo(-9, -9); ctx.lineTo(9, 9); ctx.moveTo(9, -9); ctx.lineTo(-9, 9); ctx.stroke(); }
  ctx.restore();
}
export function drawCountTag(ctx, x, y, text, s) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  withShadow(ctx, 5, 0.3);
  const r = text.length > 1 ? 34 : 29;
  piece(ctx, cutCircle(0, 0, r, r, 9410 + text.length, 0.7, 30), '#FFFDF8', { margin: 0, grainA: 0.04, edge: 'rgba(57,12,214,0.5)' });
  noShadow(ctx);
  label(ctx, text, 0, 2, 40, { fill: C.deep });
  ctx.restore();
}
