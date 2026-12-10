// Cut-paper fox puppet (new for english-34): orange paper body with a cream bib and cheek ruffs, tall ears with dark
// tips, dark "sock" feet, a huge white-tipped brush tail, split-pin arms and a lantern stick carried over the shoulder.
// Built like the approved puppets: white cut margins, soft offset layer shadows, brass split pins.
// drawFox(ctx, q) with q = { x, y (feet), s, dir (1 faces right, −1 left), hop, rot (deg), squashX, squashY,
//   eyes: open|happy|wide|closed|determined|worried, look: [dx, dy], mouth: smile|open|o|grin|laugh|worried|wobble,
//   armL, armR (deg: 0 = down, 90 = out, 160 = up), stick (lanterns on the stick, 0..8; undefined = no stick),
//   stickRaise (0..1 the stick is lifted toward a hook), bristle (0..1 fright: fur spikes + ears up), tailSwish }
// drawKit(ctx, x, y, s, q): a fox kit peeking over a wagon rim (head + paws).
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';
import { drawLantern } from './bridge.mjs';

export const FOX = '#F0781E', FOX_DK = '#B4520F', FOX_LT = '#FFA552', CREAM = '#FFF3DE', SOCK = '#4A2A1E';

export function drawFoxHead(ctx, q, seed = 0) {
  // head centred near (0, -150) in body coords; returns nothing
  const ey = q.eyes || 'open', m = q.mouth || 'smile';
  const [lx, ly] = q.look || [0, 0];
  const br = clamp(q.bristle || 0);
  // ears
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) {
    const tilt = sx * (0.05 - 0.12 * br) + (q.earDroop || 0) * sx * 0.35;
    ctx.save(); ctx.translate(sx * 30, -176); ctx.rotate(tilt);
    piece(ctx, cutPoly([[-sx * 16, 6], [sx * 6, -52], [sx * 20, 4]], 9801 + seed + sx, 0.5, 8), FOX, { margin: 2.5, grainA: 0.06 });
    ctx.restore();
  }
  noShadow(ctx);
  for (const sx of [-1, 1]) {
    const tilt = sx * (0.05 - 0.12 * br) + (q.earDroop || 0) * sx * 0.35;
    ctx.save(); ctx.translate(sx * 30, -176); ctx.rotate(tilt);
    piece(ctx, cutPoly([[-sx * 6, 0], [sx * 5, -36], [sx * 12, 0]], 9805 + seed + sx, 0.3, 6), '#FFC7A8', { grainA: 0, edge: null });
    piece(ctx, cutPoly([[-sx * 3, -34], [sx * 6, -52], [sx * 14, -32]], 9807 + seed + sx, 0.3, 6), SOCK, { grainA: 0, edge: null });
    ctx.restore();
  }
  // head: wide cheeks, pointed muzzle
  const head = [[-54, -150], [-46, -178], [-24, -194], [0, -197], [24, -194], [46, -178], [54, -150], [36, -128], [14, -110], [0, -104], [-14, -110], [-36, -128]];
  const hg = ctx.createRadialGradient(-10, -170, 6, 0, -150, 70);
  hg.addColorStop(0, FOX_LT); hg.addColorStop(0.6, FOX); hg.addColorStop(1, FOX_DK);
  withShadow(ctx, 5, 0.25);
  piece(ctx, cutPoly(head, 9810 + seed, 0.7, 10), hg, { margin: 3, grainA: 0.07 });
  noShadow(ctx);
  // cheek ruffs + muzzle (cream)
  for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 56, -150], [sx * 64, -140], [sx * 44, -132], [sx * 52, -124], [sx * 30, -120], [sx * 12, -108], [0, -104], [sx * 4, -126], [sx * 22, -142]], 9812 + seed + sx, 0.4, 6), CREAM, { grainA: 0.03, edge: null });
  if (br > 0.05) {
    // fright: fur spikes on the cheeks
    ctx.fillStyle = CREAM;
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(sx * 54, -150 + k * 10); ctx.lineTo(sx * (64 + 10 * br), -156 + k * 12); ctx.lineTo(sx * 50, -142 + k * 10); ctx.fill(); }
  }
  // eyes
  for (const sx of [-1, 1]) {
    const ex = sx * 20, eyY = -156;
    ctx.lineCap = 'round'; ctx.strokeStyle = C.ink;
    if (ey === 'happy') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY + 5, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (ey === 'closed') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, eyY - 3, 9, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const big = ey === 'wide' ? 1.3 : 1;
    ctx.beginPath(); ctx.ellipse(ex, eyY, 10 * big, 12 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 2.2; ctx.stroke();
    const pr = ey === 'wide' ? 4.5 : 6.5;
    const px = ex + clamp(lx, -1, 1) * 4, py = eyY + clamp(ly, -1, 1) * 5;
    ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
    ctx.beginPath(); ctx.arc(px + 2, py - 2.2, pr * 0.36, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    if (ey === 'determined') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex - sx * 12, eyY - 18); ctx.lineTo(ex + sx * 10, eyY - 13); ctx.stroke(); }
    if (ey === 'worried') { ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(ex - sx * 10, eyY - 13); ctx.lineTo(ex + sx * 12, eyY - 20); ctx.stroke(); }
  }
  // nose + mouth
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -112, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-2, -114, 2.5, 1.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.lineCap = 'round';
  if (m === 'open' || m === 'laugh') {
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-12, -104); ctx.quadraticCurveTo(0, m === 'laugh' ? -80 : -86, 12, -104); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FF8FB8'; ctx.beginPath(); ctx.ellipse(0, -92, 5.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
  } else if (m === 'o') { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -98, 5, 6, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-13, -104); ctx.quadraticCurveTo(0, -93, 13, -104); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-9, -102); ctx.lineTo(9, -102); ctx.lineTo(0, -97); ctx.fill(); }
  else if (m === 'worried' || m === 'wobble') { ctx.beginPath(); ctx.moveTo(-10, -98); for (let k = 0; k <= 4; k++) ctx.lineTo(-10 + k * 5, -98 + (k % 2 ? -3 : 0)); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-9, -104); ctx.quadraticCurveTo(-4, -99, 0, -104); ctx.quadraticCurveTo(4, -99, 9, -104); ctx.stroke(); }
}

function arm(ctx, sx, ang, len = 44) {
  const sh = [sx * 30, -88];
  const a = ang * D2R;
  const el = [sh[0] + sx * Math.sin(a) * len * 0.55, sh[1] + Math.cos(a) * len * 0.55];
  const a2 = a + 0.3;
  const hd = [el[0] + sx * Math.sin(a2) * len * 0.5, el[1] + Math.cos(a2) * len * 0.5];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
  ctx.strokeStyle = FOX; ctx.lineWidth = 13; ctx.stroke();
  ctx.beginPath(); ctx.arc(hd[0], hd[1], 8, 0, Math.PI * 2); ctx.fillStyle = SOCK; ctx.fill();
  splitPin(ctx, sh[0], sh[1], 3.6);
  return hd;
}

function tailShape(swish) {
  // brush tail from the rump sweeping out behind (−x) and up, white tip
  const spine = [];
  for (let k = 0; k <= 20; k++) {
    const u = k / 20;
    spine.push([-30 - 120 * u + 10 * Math.sin(u * 3) , -36 - 70 * u + 70 * u * u - (swish || 0) * 30 * u * u]);
  }
  const outer = [], back = [];
  for (let k = 0; k < spine.length; k++) {
    const p = spine[k], q = spine[Math.min(spine.length - 1, k + 1)], o = spine[Math.max(0, k - 1)];
    const dx = q[0] - o[0], dy = q[1] - o[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L, u = k / (spine.length - 1);
    const w = 32 * Math.sin(Math.PI * Math.min(1, 0.15 + u * 0.95)) + 6;
    outer.push([p[0] + nx * w, p[1] + ny * w]); back.push([p[0] - nx * w, p[1] - ny * w]);
  }
  return { poly: [...outer, ...back.reverse()], spine };
}

export function drawFox(ctx, q) {
  const s = (q.s ?? 1) * (q.scale ?? 1);
  if (s <= 0.001) return {};
  const dir = q.dir ?? 1;
  ctx.save();
  ctx.translate(q.x, q.y - (q.hop || 0));
  ctx.rotate((q.rot || 0) * D2R);
  ctx.scale(s * dir * (q.squashX ?? 1), s * (q.squashY ?? 1));
  const br = clamp(q.bristle || 0);
  // tail (behind everything)
  const t = tailShape(q.tailSwish || 0);
  withShadow(ctx, 7, 0.26);
  piece(ctx, cutPoly(t.poly, 9820, 0.9, 10), FOX_DK, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  // inner stripe + white tip
  const n = t.spine.length;
  const tipPoly = [];
  for (let k = n - 6; k < n; k++) tipPoly.push([t.poly[k][0], t.poly[k][1]]);
  for (let k = 2 * n - n; k < 2 * n - (n - 6); k++) tipPoly.push(t.poly[k]);
  piece(ctx, cutPoly(t.poly.slice(n - 6, n + 6), 9821, 0.6, 8), CREAM, { grainA: 0.03, edge: null });
  ctx.strokeStyle = 'rgba(255,190,120,0.55)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); t.spine.slice(1, n - 5).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke();
  if (br > 0.05) { ctx.strokeStyle = FOX_DK; ctx.lineWidth = 4; for (let k = 3; k < n - 4; k += 2) { const p = t.poly[k]; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(p[0] - 6, p[1] - 12 * br); ctx.stroke(); } }
  // feet (dark socks)
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 17 + 6, -4, 17, 9, 9830 + sx, 0.5, 18), SOCK, { margin: 2.5, grainA: 0.05 });
  // body
  const g = ctx.createRadialGradient(-10, -90, 6, 0, -60, 80);
  g.addColorStop(0, FOX_LT); g.addColorStop(0.55, FOX); g.addColorStop(1, FOX_DK);
  piece(ctx, cutCircle(0, -54, 38, 50, 9832, 0.8, 40), g, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  piece(ctx, cutPoly([[-18, -96], [18, -96], [20, -60], [8, -30], [-8, -30], [-20, -60]], 9833, 0.5, 8), CREAM, { grainA: 0.04, edge: null });
  // lantern stick behind the head (held in the right paw, over the shoulder)
  let stickPts = null;
  if (q.stick !== undefined) {
    const rz = clamp(q.stickRaise || 0);
    const paw = [lerp(26, 34, rz), lerp(-104, -150, rz)];
    const end = [lerp(-150, -60, rz), lerp(-196, -290, rz)];
    stickPts = { paw, end };
    ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(paw[0] + 10, paw[1] + 4); ctx.lineTo(...end); ctx.stroke();
    ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = 6; ctx.stroke();
    for (let k = 0; k < q.stick; k++) {
      const u = 0.92 - k * 0.1; // slot 0 at the far end of the stick (the last lantern left stays in view)
      const hx = lerp(paw[0], end[0], u), hy = lerp(paw[1], end[1], u);
      ctx.save(); ctx.translate(hx, hy); ctx.scale(dir, 1); // keep the lanterns upright (unmirrored)
      drawLantern(ctx, 0, 0, q.stickLanternS ?? 0.6, q.stickLit ?? 1, { rot: 0.08 * Math.sin((q.t || 0) * 0.3 + k) });
      ctx.restore();
    }
  }
  drawFoxHead(ctx, q, 0);
  // arms
  if (q.stick !== undefined) {
    const rz = clamp(q.stickRaise || 0);
    // right paw holds the stick
    const sh = [30, -88], hd = [lerp(26, 34, rz), lerp(-104, -150, rz)], el = [lerp(44, 46, rz), lerp(-84, -120, rz)];
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(...sh); ctx.lineTo(...el); ctx.lineTo(...hd); ctx.stroke();
    ctx.strokeStyle = FOX; ctx.lineWidth = 13; ctx.stroke();
    ctx.beginPath(); ctx.arc(hd[0], hd[1], 8, 0, Math.PI * 2); ctx.fillStyle = SOCK; ctx.fill();
    splitPin(ctx, sh[0], sh[1], 3.6);
    arm(ctx, -1, q.armL ?? 15);
  } else { arm(ctx, -1, q.armL ?? 15); arm(ctx, 1, q.armR ?? 15); }
  ctx.restore();
  // stick tip (for lanterns leaving the stick), in caller coords
  const out = {};
  if (stickPts) {
    const r = (q.rot || 0) * D2R;
    const tf = ([px, py]) => { const X = px * s * dir * (q.squashX ?? 1), Y = py * s * (q.squashY ?? 1); return [q.x + X * Math.cos(r) - Y * Math.sin(r), q.y - (q.hop || 0) + X * Math.sin(r) + Y * Math.cos(r)]; };
    out.slot = (k) => tf([lerp(stickPts.paw[0], stickPts.end[0], 0.92 - k * 0.1), lerp(stickPts.paw[1], stickPts.end[1], 0.92 - k * 0.1)]);
  }
  return out;
}

/** a fox kit peeking over the rim of a wagon: head centre at (x, y) (wagon coords), scale s; paws on the rim */
export function drawKit(ctx, x, y, s, q = {}) {
  ctx.save(); ctx.translate(x, y - (q.hop || 0)); ctx.rotate((q.rot || 0) * D2R); ctx.scale(s, s); ctx.translate(0, 150);
  drawFoxHead(ctx, q, 40 + (q.seed || 0));
  ctx.restore();
  const up = q.pawsUp || 0;
  for (const sx of [-1, 1]) {
    ctx.save(); withShadow(ctx, 3, 0.25);
    piece(ctx, cutCircle(x + sx * 30 * s, y + 60 * s - up * 70 * s - (q.hop || 0) * 0.5, 11 * s, 9 * s, 9850 + sx, 0.3, 14), SOCK, { margin: 2, grainA: 0.03 });
    ctx.restore();
  }
}
