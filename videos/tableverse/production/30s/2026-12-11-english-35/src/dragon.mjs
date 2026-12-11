// Cut-paper baby dragon puppets (new for english-35): a round, nearly frontal little dragon with a big head, a pale
// muzzle, two cream horns and a crest of three spikes, ear fins, tiny bat wings behind the shoulders, a pale plated
// belly, stubby split-pin arms, round feet and a curling tail with a spade tip. Three colourways: Moss (green), Sky
// (blue), Ruby (red). Built like the approved puppets: white cut margins, soft offset layer shadows, brass split pins.
// drawDragon(ctx, q) with q = { x, y (feet), s, dir (tail side: 1 = tail to the left, faces right), hop, rot (deg),
//   squashX, squashY, col: DRAGONS.moss|sky|ruby, eyes: open|happy|wide|closed|determined|worried|dizzy|smug,
//   look: [dx, dy], mouth: smile|open|o|grin|laugh|wobble|smug|giggle, armL, armR (deg: 0 down, 90 out, 160 up),
//   flap (0..1 wing beat), puff (0..1 proud chest puff), blush (0..1), tailSwish, seed }
// drawCoin(ctx, x, y, r, value, o): a festival coin stamped with its value (2 = copper, 5 = silver, 10 = gold).
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, splitPin, label } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const DRAGONS = {
  moss: { body: '#43B04F', dk: '#257A33', lt: '#93DB6E', belly: '#F2EBA8', wing: '#2E8E44', seed: 0 },
  sky: { body: '#3F8FE8', dk: '#2357A8', lt: '#93C8FF', belly: '#E2F1FF', wing: '#2C6DC4', seed: 20 },
  ruby: { body: '#E8453C', dk: '#A82A25', lt: '#FF8E77', belly: '#FFE3C9', wing: '#C22F2B', seed: 40 },
};
const HORN = '#FFF0C2', HORN_DK = '#E3C178';

function wing(ctx, sx, flap, col, seed) {
  // a tiny bat wing hinged behind the shoulder at (sx*26, -96)
  ctx.save(); ctx.translate(sx * 26, -96); ctx.rotate(sx * lerp(0.35, -0.55, flap));
  const pts = [[0, 0], [sx * 20, -26], [sx * 46, -38], [sx * 52, -20], [sx * 44, -12], [sx * 46, 2], [sx * 34, 0], [sx * 32, 12], [sx * 16, 8]];
  withShadow(ctx, 4, 0.22);
  piece(ctx, cutPoly(pts, 7700 + seed + sx, 0.5, 8), col, { margin: 2.5, grainA: 0.06 });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (const [ex, ey] of [[46, -36], [50, -18], [44, 0]]) { ctx.beginPath(); ctx.moveTo(sx * 4, -3); ctx.lineTo(sx * ex * 0.9, ey * 0.9); ctx.stroke(); }
  ctx.restore();
}

function tailShape(swish) {
  const spine = [];
  for (let k = 0; k <= 18; k++) {
    const u = k / 18;
    spine.push([-24 - 70 * u - 10 * Math.sin(u * 4), -18 - 40 * u * u + 18 * Math.sin(u * Math.PI) - (swish || 0) * 24 * u * u]);
  }
  const a = [], b = [];
  for (let k = 0; k < spine.length; k++) {
    const p = spine[k], q = spine[Math.min(spine.length - 1, k + 1)], o = spine[Math.max(0, k - 1)];
    const dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, w = lerp(15, 4, k / (spine.length - 1));
    a.push([p[0] + nx * w, p[1] + ny * w]); b.push([p[0] - nx * w, p[1] - ny * w]);
  }
  return { poly: [...a, ...b.reverse()], tip: spine[spine.length - 1], dir: [spine[spine.length - 1][0] - spine[spine.length - 3][0], spine[spine.length - 1][1] - spine[spine.length - 3][1]] };
}

function eye(ctx, ex, eyY, ey, lx, ly, sx) {
  ctx.lineCap = 'round'; ctx.strokeStyle = C.ink;
  if (ey === 'happy') { ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex, eyY + 6, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); return; }
  if (ey === 'closed' || ey === 'smug') {
    ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex, eyY - 3, 10, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    if (ey === 'smug') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex - sx * 12, eyY - 16); ctx.lineTo(ex + sx * 10, eyY - 20); ctx.stroke(); }
    return;
  }
  if (ey === 'dizzy') {
    ctx.lineWidth = 3.2; ctx.beginPath();
    for (let k = 0; k <= 26; k++) { const a = k * 0.55, r = 1 + k * 0.42; const px = ex + r * Math.cos(a), py = eyY + r * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); return;
  }
  const big = ey === 'wide' ? 1.25 : 1;
  ctx.beginPath(); ctx.ellipse(ex, eyY, 12 * big, 14 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 2.4; ctx.stroke();
  const pr = ey === 'wide' ? 5 : 8;
  const px = ex + clamp(lx, -1, 1) * 4.5, py = eyY + clamp(ly, -1, 1) * 5.5;
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
  ctx.beginPath(); ctx.arc(px + 2.5, py - 2.8, pr * 0.38, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  if (ey === 'determined') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(ex - sx * 14, eyY - 21); ctx.lineTo(ex + sx * 12, eyY - 15); ctx.stroke(); }
  if (ey === 'worried') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex - sx * 12, eyY - 16); ctx.lineTo(ex + sx * 14, eyY - 24); ctx.stroke(); }
}

export function drawDragonHead(ctx, q, P) {
  const ey = q.eyes || 'open', m = q.mouth || 'smile';
  const [lx, ly] = q.look || [0, 0];
  const sd = P.seed + (q.seed || 0);
  // horns + crest (behind the head)
  withShadow(ctx, 4, 0.22);
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 16, -150], [sx * 30, -186], [sx * 38, -182], [sx * 34, -148]], 7710 + sd + sx, 0.4, 6), HORN, { margin: 2, grainA: 0.04, edge: HORN_DK });
  for (let k = -1; k <= 1; k++) piece(ctx, cutPoly([[k * 11 - 7, -158], [k * 11, -176 + Math.abs(k) * 5], [k * 11 + 7, -158]], 7714 + sd + k, 0.3, 5), P.dk, { margin: 2, grainA: 0.05 });
  // ear fins
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 44, -138], [sx * 70, -150], [sx * 62, -128], [sx * 68, -116], [sx * 46, -118]], 7718 + sd + sx, 0.4, 6), P.dk, { margin: 2, grainA: 0.05 });
  // head
  const hg = ctx.createRadialGradient(-12, -140, 6, 0, -124, 64);
  hg.addColorStop(0, P.lt); hg.addColorStop(0.6, P.body); hg.addColorStop(1, P.dk);
  piece(ctx, cutCircle(0, -124, 52, 44, 7720 + sd, 0.7, 40), hg, { margin: 3, grainA: 0.07 });
  noShadow(ctx);
  // muzzle
  piece(ctx, cutCircle(0, -100, 30, 19, 7722 + sd, 0.4, 28), P.belly, { grainA: 0.03, edge: null });
  ctx.fillStyle = P.dk;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 9, -108, 3.2, 2.4, 0, 0, Math.PI * 2); ctx.fill(); }
  // cheeks
  const bl = 0.35 + 0.65 * clamp(q.blush || 0);
  ctx.fillStyle = `rgba(255,120,150,${0.35 * bl})`;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 36, -110, 9, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  // eyes
  for (const sx of [-1, 1]) eye(ctx, sx * 21, -134, ey, lx, ly, sx);
  // mouth
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  if (m === 'open' || m === 'laugh') {
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-13, -96); ctx.quadraticCurveTo(0, m === 'laugh' ? -70 : -77, 13, -96); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, -84, 6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 9, -95); ctx.lineTo(sx * 5, -95); ctx.lineTo(sx * 7, -90); ctx.fill(); }
  } else if (m === 'o') { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -89, 6, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'grin' || m === 'smug') {
    ctx.beginPath(); ctx.moveTo(-15, -96); ctx.quadraticCurveTo(m === 'smug' ? 4 : 0, -84, 15, m === 'smug' ? -100 : -96); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 10, -93); ctx.lineTo(sx * 6, -93); ctx.lineTo(sx * 8, -88); ctx.fill(); }
  } else if (m === 'giggle') {
    ctx.beginPath(); ctx.moveTo(-10, -94); ctx.quadraticCurveTo(0, -84, 10, -94); ctx.stroke();
  } else if (m === 'wobble') { ctx.beginPath(); ctx.moveTo(-11, -90); for (let k = 0; k <= 4; k++) ctx.lineTo(-11 + k * 5.5, -90 + (k % 2 ? -3.5 : 0)); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-10, -95); ctx.quadraticCurveTo(-5, -89, 0, -94); ctx.quadraticCurveTo(5, -89, 10, -95); ctx.stroke(); }
}

function arm(ctx, sx, ang, col, len = 40) {
  const sh = [sx * 30, -74];
  const a = ang * D2R;
  const el = [sh[0] + sx * Math.sin(a) * len * 0.55, sh[1] + Math.cos(a) * len * 0.55];
  const a2 = a + 0.35;
  const hd = [el[0] + sx * Math.sin(a2) * len * 0.5, el[1] + Math.cos(a2) * len * 0.5];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.stroke();
  ctx.beginPath(); ctx.arc(hd[0], hd[1], 8.5, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  splitPin(ctx, sh[0], sh[1], 3.6);
  return hd;
}

export function drawDragon(ctx, q) {
  const P = q.col || DRAGONS.moss;
  const s = (q.s ?? 1) * (q.scale ?? 1);
  if (s <= 0.001) return;
  const dir = q.dir ?? 1;
  const puff = clamp(q.puff || 0);
  ctx.save();
  ctx.translate(q.x, q.y - (q.hop || 0));
  ctx.rotate((q.rot || 0) * D2R);
  ctx.scale(s * (q.squashX ?? 1) * (1 + 0.06 * puff), s * (q.squashY ?? 1) * (1 + 0.04 * puff));
  // tail (to the side away from where the dragon faces), wings
  ctx.save(); ctx.scale(dir, 1);
  const t = tailShape(q.tailSwish || 0);
  withShadow(ctx, 6, 0.25);
  piece(ctx, cutPoly(t.poly, 7730 + P.seed, 0.7, 8), P.body, { margin: 3, grainA: 0.07 });
  const [tx, ty] = t.tip, ang = Math.atan2(t.dir[1], t.dir[0]);
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang);
  piece(ctx, cutPoly([[-4, -2], [10, -14], [26, 0], [10, 14], [-4, 2]], 7732 + P.seed, 0.4, 6), P.dk, { margin: 2.5, grainA: 0.05 });
  ctx.restore();
  noShadow(ctx);
  ctx.restore();
  const fl = clamp(q.flap || 0);
  for (const sx of [-1, 1]) wing(ctx, sx, fl, P.wing, P.seed);
  // feet
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 19, -6, 17, 10, 7740 + P.seed + sx, 0.5, 18), P.dk, { margin: 2.5, grainA: 0.05 });
  // body
  const g = ctx.createRadialGradient(-12, -76, 6, 0, -50, 70);
  g.addColorStop(0, P.lt); g.addColorStop(0.55, P.body); g.addColorStop(1, P.dk);
  piece(ctx, cutCircle(0, -46, 40, 46, 7742 + P.seed, 0.8, 40), g, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  // belly plates
  piece(ctx, cutCircle(0, -40, 24, 32, 7744 + P.seed, 0.4, 28), P.belly, { grainA: 0.03, edge: null });
  ctx.strokeStyle = 'rgba(160,120,60,0.35)'; ctx.lineWidth = 2;
  for (const yy of [-58, -44, -30]) { ctx.beginPath(); ctx.moveTo(-18 + Math.abs(yy + 44) * 0.3, yy); ctx.quadraticCurveTo(0, yy + 5, 18 - Math.abs(yy + 44) * 0.3, yy); ctx.stroke(); }
  // toe claws
  ctx.fillStyle = HORN;
  for (const sx of [-1, 1]) for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.arc(sx * 19 + k * 7, 2, 2.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.save(); ctx.translate(0, -6 * puff); ctx.rotate(-0.06 * puff * dir);
  drawDragonHead(ctx, q, P);
  ctx.restore();
  arm(ctx, -1, q.armL ?? 18, P.body);
  arm(ctx, 1, q.armR ?? 18, P.body);
  ctx.restore();
}

// ------------------------------------------------------------------ coins
export const COIN = {
  2: { face: '#D9894A', hi: '#F6BE86', dk: '#9A5523', ink: '#5A2A08' },
  5: { face: '#C9D2DE', hi: '#F4F8FC', dk: '#8693A6', ink: '#33405A' },
  10: { face: '#F2C230', hi: '#FFF0A0', dk: '#B88A10', ink: '#5A3E00' },
};
export function drawCoin(ctx, x, y, r, value, o = {}) {
  const c = COIN[value];
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(o.sx ?? 1, 1);
  if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
  // glow: a warm halo BEHIND the coin + a small pop, so the stamped value stays readable (an additive halo on top washed
  // the silver / gold faces out to white on the cream card)
  if (o.glow) {
    const h = ctx.createRadialGradient(0, 0, r * 0.9, 0, 0, r * 1.9);
    h.addColorStop(0, `rgba(255,196,40,${0.75 * o.glow})`); h.addColorStop(1, 'rgba(255,196,40,0)');
    ctx.fillStyle = h; ctx.beginPath(); ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.scale(1 + 0.12 * o.glow, 1 + 0.12 * o.glow);
  }
  if (o.shadow !== false) withShadow(ctx, 3, 0.3);
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r);
  g.addColorStop(0, c.hi); g.addColorStop(0.55, c.face); g.addColorStop(1, c.dk);
  piece(ctx, cutCircle(0, 0, r, r, 7800 + value, 0.25, 30), g, { margin: Math.max(1.5, r * 0.09), grainA: 0.04, edge: c.dk });
  noShadow(ctx);
  ctx.strokeStyle = c.dk; ctx.lineWidth = Math.max(1.2, r * 0.07);
  ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2); ctx.stroke();
  if ((o.sx ?? 1) > 0.35) label(ctx, String(value), 0, r * 0.06, r * (value === 10 ? 0.92 : 1.1), { fill: c.ink });
  ctx.restore();
}
