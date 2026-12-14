// Cut-paper puppets for "Level the Feast!" (new for english-38), built like the approved puppets: white cut margins,
// soft offset layer shadows, paper grain. The clearing is seen from the side, so every puppet is drawn in profile.
// drawHedgehog(ctx, q): a hedgehog in profile, standing on (x, y) (the ground point under its body). q = { x, y, s, dir
//   (1 faces right, -1 left), col (scarf colour), hat ('bow' | 'leaf' | null), eyes: open|happy|closed|wide|worried,
//   mouth: smile|open|o|grin|flat, look: [dx, dy], armF / armB (deg: 0 hanging down, 90 forward, 160 raised), blush,
//   curl (0..1: rolls into a spiky ball), spin (rad, ball rotation), squash (0..1), berries ([[x, y], …] on its spines,
//   local coords) }
// drawBerry(ctx, x, y, r, o): one round red berry with a green star cap; o = { glow (0..1 ring), alpha, rot }
// drawTray(ctx, q): a wooden feast tray seen slightly from above (an ellipse); q = { r: rx, berries: [{u, w, glow}] }
//   — u along the tray (px), w across it (-1 back … 1 front); drawn back to front
// drawLantern(ctx, x, y, r, col, lit, sway): a round paper lantern with ribs; lit (0..1) glows from inside
// drawMouse(ctx, q): a little mouse guest in profile with a lantern pole; q = { x, y, s, dir, arms (0..1 cheer), lit }
import { C, cutPoly, cutCircle, piece, withShadow, noShadow } from './craft.mjs';
import { clamp, lerp } from './util.mjs';

const INK = C.ink;
export const HOGS = [
  { name: 'Bramble', col: '#FF8A1E', dk: '#C25E12', s: 1.12, hat: null },
  { name: 'Hazel', col: '#FF5C9A', dk: '#C2336C', s: 0.98, hat: 'bow' },
  { name: 'Sprout', col: '#17C3B2', dk: '#0E8478', s: 0.8, hat: 'leaf' },
];
const SPINE = { dk: '#4E3426', mid: '#6E4A35', lt: '#9C7254', tip: '#E8D3B4' };
const FACE = { main: '#EDC9A0', dk: '#D5A877', belly: '#F7E2C4', nose: '#2B1A14', pink: '#F59BAE' };

// ------------------------------------------------------------------ face parts
function eye(ctx, ex, ey, kind, lx, ly, r) {
  ctx.lineCap = 'round'; ctx.strokeStyle = INK;
  if (kind === 'happy') { ctx.lineWidth = r * 0.42; ctx.beginPath(); ctx.arc(ex, ey + r * 0.45, r * 0.8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); return; }
  if (kind === 'closed') { ctx.lineWidth = r * 0.4; ctx.beginPath(); ctx.arc(ex, ey - r * 0.2, r * 0.8, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); return; }
  if (kind === 'squeeze') { ctx.lineWidth = r * 0.4; ctx.beginPath(); ctx.moveTo(ex - r * 0.8, ey - r * 0.5); ctx.lineTo(ex + r * 0.3, ey); ctx.lineTo(ex - r * 0.8, ey + r * 0.5); ctx.stroke(); return; }
  const big = kind === 'wide' ? 1.22 : 1;
  ctx.beginPath(); ctx.ellipse(ex, ey, r * big, r * 1.14 * big, 0, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = r * 0.17; ctx.stroke();
  const pr = kind === 'wide' ? r * 0.42 : r * 0.62;
  const px = ex + clamp(lx, -1, 1) * r * 0.36, py = ey + clamp(ly, -1, 1) * r * 0.42;
  ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(px + pr * 0.35, py - pr * 0.4, pr * 0.38, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  if (kind === 'worried') { ctx.lineWidth = r * 0.3; ctx.beginPath(); ctx.moveTo(ex - r * 1.0, ey - r * 1.35); ctx.lineTo(ex + r * 0.7, ey - r * 1.75); ctx.stroke(); }
}

// ------------------------------------------------------------------ berry
export function drawBerry(ctx, x, y, r, o = {}) {
  const { glow = 0, alpha = 1, rot = 0 } = o;
  if (alpha <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot);
  if (glow > 0.01) {
    const g = ctx.createRadialGradient(0, 0, r * 0.6, 0, 0, r * 2.1);
    g.addColorStop(0, `rgba(255,236,120,${0.75 * glow})`); g.addColorStop(1, 'rgba(255,236,120,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 2.1, 0, Math.PI * 2); ctx.fill();
  }
  withShadow(ctx, 3, 0.3);
  const bg = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.1);
  bg.addColorStop(0, '#FF6A7E'); bg.addColorStop(0.55, '#E2324E'); bg.addColorStop(1, '#A91B35');
  piece(ctx, cutCircle(0, 0, r, r, 9100 + Math.round(r), 0.6, 22), bg, { margin: r * 0.09, grainA: 0.05, edge: 'rgba(90,10,30,0.35)' });
  noShadow(ctx);
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.38, r * 0.22, r * 0.14, -0.6, 0, Math.PI * 2); ctx.fill();
  // green star cap
  ctx.fillStyle = '#3E9B4A'; ctx.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? r * 0.16 : r * 0.42; ctx.lineTo(rr * Math.cos(a), -r * 0.82 + rr * 0.55 * Math.sin(a)); }
  ctx.closePath(); ctx.fill();
  if (glow > 0.01) { ctx.lineWidth = 4; ctx.strokeStyle = `rgba(255,226,90,${glow})`; ctx.beginPath(); ctx.arc(0, 0, r + 6, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
}

// ------------------------------------------------------------------ tray (wooden, seen slightly from above)
export const TRAY_RY = 0.42; // depth squash of the tray ellipse
export function trayPt(u, w, rx) { return [u, w * rx * TRAY_RY * 0.55]; }
export function drawTray(ctx, q) {
  const { r: rx = 140, berries = [], br = 21 } = q;
  const ry = rx * TRAY_RY;
  // underside / rim (side band)
  ctx.save(); withShadow(ctx, 6, 0.3);
  piece(ctx, cutCircle(0, 8, rx, ry, 9201, 0.8, 48), '#A7703F', { margin: 2.5, grainA: 0.1, edge: 'rgba(60,30,10,0.35)' });
  noShadow(ctx);
  piece(ctx, cutCircle(0, 0, rx, ry, 9202, 0.8, 48), '#D69A5C', { margin: 0, grainA: 0.1, edge: 'rgba(60,30,10,0.3)' });
  piece(ctx, cutCircle(0, 1, rx - 14, ry - 9, 9203, 0.6, 44), '#B97E46', { margin: 0, grainA: 0.08, edge: null });
  ctx.restore();
  // leaf liner
  ctx.save(); ctx.globalAlpha *= 0.9;
  ctx.fillStyle = '#7CC25A'; ctx.beginPath(); ctx.ellipse(0, 1, rx - 26, ry - 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(40,110,40,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-rx + 30, 1); ctx.lineTo(rx - 30, 1); ctx.stroke();
  ctx.restore();
  // berries, back to front
  [...berries].sort((a, b) => a.w - b.w).forEach((b) => {
    const [px, py] = trayPt(b.u, b.w, rx);
    drawBerry(ctx, px, py - br * 0.55 - (b.lift || 0), br, { glow: b.glow || 0, alpha: b.alpha ?? 1, rot: b.rot || 0 });
  });
}

// ------------------------------------------------------------------ lantern
export function drawLantern(ctx, x, y, r, col, lit = 0, sway = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(sway);
  ctx.strokeStyle = 'rgba(42,22,80,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -r * 1.35); ctx.lineTo(0, -r * 0.95); ctx.stroke();
  if (lit > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 3.2);
    g.addColorStop(0, `rgba(255,210,120,${0.55 * lit})`); g.addColorStop(1, 'rgba(255,170,80,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  withShadow(ctx, 5, 0.25);
  const base = lit > 0.01 ? (() => {
    const g = ctx.createRadialGradient(0, -r * 0.1, r * 0.1, 0, 0, r * 1.1);
    g.addColorStop(0, mixHex('#FFF4D0', '#FFFBEA', lit)); g.addColorStop(0.6, mixHex(col, '#FFD27A', 0.55 * lit)); g.addColorStop(1, col);
    return g;
  })() : col;
  piece(ctx, cutCircle(0, 0, r, r * 0.88, 9300 + Math.round(r * 3), 0.8, 30), base, { margin: 2.5, grainA: 0.08, edge: 'rgba(60,20,40,0.35)' });
  noShadow(ctx);
  ctx.strokeStyle = lit > 0.01 ? `rgba(150,60,20,${0.35 - 0.15 * lit})` : 'rgba(80,30,50,0.35)'; ctx.lineWidth = 2;
  for (const k of [-0.55, 0, 0.55]) { ctx.beginPath(); ctx.ellipse(0, 0, Math.abs(k) * r + 2, r * 0.86, 0, -Math.PI / 2, Math.PI / 2, k < 0); ctx.stroke(); }
  ctx.fillStyle = '#3A2350'; ctx.fillRect(-r * 0.42, -r * 1.0, r * 0.84, r * 0.2); ctx.fillRect(-r * 0.42, r * 0.8, r * 0.84, r * 0.2);
  ctx.strokeStyle = '#3A2350'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, r); ctx.lineTo(0, r * 1.35); ctx.stroke();
  ctx.restore();
}
function mixHex(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, clamp(t)));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

// ------------------------------------------------------------------ hedgehog
// local coords (before scale): ground at y = 0, body centre around (-6, -58), snout to +x
const COAT_C = [-12, -60], COAT_R = [80, 64];
function coatPts(seed) {
  // the spine coat: spiky arc over the back from the forehead (front, -30°) round to the rump (200°)
  const pts = [];
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const a = (-28 + (i / n) * 226) * (Math.PI / 180); // canvas angle measured from +x, going up over the top (negative y)
    const out = i % 2 === 0 ? 1.0 : 1.2;
    const rr = out;
    pts.push([COAT_C[0] + Math.cos(a) * COAT_R[0] * rr * (i % 2 ? 1 : 0.92), COAT_C[1] - Math.sin(a) * COAT_R[1] * rr * (i % 2 ? 1 : 0.92)]);
  }
  // close along the lower body line back to the front
  pts.push([-62, -14], [-20, -10], [22, -18], [30, -46]);
  return pts;
}
const COAT = coatPts(1);
function ballPts(spin, R) {
  const pts = [];
  const n = 36;
  for (let i = 0; i < n; i++) {
    const a = spin + (i / n) * Math.PI * 2;
    const rr = i % 2 ? R * 1.22 : R;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  return pts;
}
export function drawHedgehog(ctx, q) {
  const { x, y, s = 1, dir = 1, col = '#FF8A1E', hat = null, eyes = 'open', mouth = 'smile', look = [0, 0], armF = 10, armB = 10,
    blush = 0, curl = 0, spin = 0, squash = 0, berries = [], hop = 0, reach = 30 } = q;
  ctx.save();
  ctx.translate(x, y - hop);
  ctx.scale(s * dir * (1 + 0.12 * squash), s * (1 - 0.16 * squash));
  const bodyBerries = (pts) => pts.forEach(([bx, by], k) => drawBerry(ctx, bx, by, 15, { rot: 0.3 * k }));
  if (curl > 0.5) {
    // rolled into a spiky ball (rotating), little nose and feet tucked in
    const R = 50;
    ctx.translate(0, -R - 6);
    ctx.save(); withShadow(ctx, 8, 0.3);
    piece(ctx, cutPoly(ballPts(spin, R), 9401, 0.6, 30), SPINE.mid, { margin: 3, grainA: 0.08, edge: 'rgba(30,15,10,0.4)' });
    ctx.restore();
    ctx.save(); ctx.rotate(spin);
    ctx.strokeStyle = 'rgba(232,211,180,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.45, Math.sin(a) * R * 0.45); ctx.lineTo(Math.cos(a) * R * 0.95, Math.sin(a) * R * 0.95); ctx.stroke(); }
    ctx.fillStyle = FACE.main; ctx.beginPath(); ctx.arc(R * 0.42, R * 0.3, R * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = FACE.nose; ctx.beginPath(); ctx.arc(R * 0.62, R * 0.36, R * 0.11, 0, Math.PI * 2); ctx.fill();
    // berries stuck on the spines turn with the ball
    berries.forEach(([bx, by], k) => {
      const a = Math.atan2(by + 60, bx + 6) + spin * 0, rr = R * 1.05;
      const ang = -Math.PI / 2 + (k - (berries.length - 1) / 2) * 0.62;
      drawBerry(ctx, Math.cos(ang) * rr, Math.sin(ang) * rr, 15, { rot: ang });
    });
    ctx.restore();
    ctx.restore();
    return;
  }
  // feet (back foot first)
  ctx.fillStyle = FACE.dk;
  for (const [fx, fy] of [[-34, -6], [22, -6]]) { ctx.beginPath(); ctx.ellipse(fx, fy, 15, 8, 0, 0, Math.PI * 2); ctx.fill(); }
  // back arm
  arm(ctx, -6, -34, armB, 0.85, reach);
  // belly / body fur
  ctx.save(); withShadow(ctx, 7, 0.28);
  piece(ctx, cutCircle(-4, -42, 62, 36, 9402, 0.8, 32), FACE.belly, { margin: 3, grainA: 0.06, edge: 'rgba(80,50,30,0.25)' });
  ctx.restore();
  // spine coat
  ctx.save(); withShadow(ctx, 6, 0.3);
  const cg = ctx.createLinearGradient(0, -130, 0, -10);
  cg.addColorStop(0, SPINE.lt); cg.addColorStop(0.5, SPINE.mid); cg.addColorStop(1, SPINE.dk);
  piece(ctx, cutPoly(COAT, 9403, 0.5, 40), cg, { margin: 3, grainA: 0.1, edge: 'rgba(30,15,10,0.45)' });
  ctx.restore();
  // spine strokes
  ctx.strokeStyle = 'rgba(232,211,180,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 11; k++) {
    const a = (-10 + k * 19) * (Math.PI / 180);
    const ox = COAT_C[0] + Math.cos(a) * COAT_R[0] * 0.55, oy = COAT_C[1] - Math.sin(a) * COAT_R[1] * 0.5;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(a) * 30, oy - Math.sin(a) * 24); ctx.stroke();
  }
  bodyBerries(berries);
  // head + snout (faces +x)
  ctx.save(); withShadow(ctx, 5, 0.25);
  const head = [[20, -96], [40, -94], [62, -80], [88, -60], [100, -50], [98, -40], [84, -32], [56, -24], [30, -26], [14, -44], [12, -74]];
  piece(ctx, cutPoly(head, 9404, 0.6, 14), FACE.main, { margin: 2.5, grainA: 0.06, edge: 'rgba(80,50,30,0.3)' });
  ctx.restore();
  // ear
  ctx.fillStyle = FACE.dk; ctx.beginPath(); ctx.ellipse(26, -96, 10, 12, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = FACE.pink; ctx.beginPath(); ctx.ellipse(27, -95, 5, 7, -0.3, 0, Math.PI * 2); ctx.fill();
  // nose
  ctx.fillStyle = FACE.nose; ctx.beginPath(); ctx.arc(100, -46, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(97, -49, 3, 0, Math.PI * 2); ctx.fill();
  // eye
  eye(ctx, 52, -66, eyes, look[0], look[1], 9);
  // blush
  if (blush > 0) { ctx.fillStyle = `rgba(245,120,140,${0.45 * blush})`; ctx.beginPath(); ctx.ellipse(46, -44, 11, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  // mouth
  ctx.strokeStyle = INK; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  if (mouth === 'smile') { ctx.beginPath(); ctx.arc(76, -40, 9, Math.PI * 0.25, Math.PI * 0.8); ctx.stroke(); }
  else if (mouth === 'grin') { ctx.fillStyle = '#7A2236'; ctx.beginPath(); ctx.moveTo(62, -38); ctx.quadraticCurveTo(76, -18, 90, -36); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (mouth === 'open') { ctx.fillStyle = '#7A2236'; ctx.beginPath(); ctx.ellipse(74, -32, 8, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  else if (mouth === 'o') { ctx.fillStyle = '#7A2236'; ctx.beginPath(); ctx.ellipse(74, -33, 5, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(66, -34); ctx.lineTo(84, -36); ctx.stroke(); }
  // scarf (round the neck) with a fluttering tail
  ctx.save(); withShadow(ctx, 3, 0.2);
  piece(ctx, cutPoly([[8, -80], [22, -82], [36, -26], [22, -22]], 9405, 0.5, 10), col, { margin: 2, grainA: 0.06 });
  piece(ctx, cutPoly([[14, -40], [-6, -30], [-14, -12], [2, -18], [22, -32]], 9406, 0.5, 10), col, { margin: 2, grainA: 0.06 });
  ctx.restore();
  // hat
  if (hat === 'bow') {
    ctx.save(); withShadow(ctx, 3, 0.2);
    piece(ctx, cutPoly([[10, -112], [-14, -124], [-12, -98]], 9407, 0.5, 8), col, { margin: 2, grainA: 0.05 });
    piece(ctx, cutPoly([[10, -112], [34, -126], [34, -100]], 9408, 0.5, 8), col, { margin: 2, grainA: 0.05 });
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(11, -112, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else if (hat === 'leaf') {
    ctx.save(); withShadow(ctx, 3, 0.2);
    ctx.strokeStyle = '#2F7A34'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(8, -110); ctx.quadraticCurveTo(10, -128, 2, -140); ctx.stroke();
    piece(ctx, cutPoly([[4, -136], [-22, -154], [-36, -140], [-16, -128]], 9409, 0.5, 8), '#57B84F', { margin: 2, grainA: 0.05 });
    piece(ctx, cutPoly([[6, -132], [30, -150], [42, -134], [20, -124]], 9410, 0.5, 8), '#6FCB5E', { margin: 2, grainA: 0.05 });
    ctx.restore();
  }
  // front arm
  arm(ctx, 26, -34, armF, 1, reach);
  ctx.restore();
}
function arm(ctx, sx, sy, deg, shade, len = 30) {
  const a = (deg * Math.PI) / 180;
  const ex = sx + Math.sin(a) * len, ey = sy + Math.cos(a) * len;
  ctx.strokeStyle = shade < 1 ? FACE.dk : FACE.main; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = shade < 1 ? '#C79A6B' : FACE.dk; ctx.beginPath(); ctx.arc(ex, ey, 7.5, 0, Math.PI * 2); ctx.fill();
}

// ------------------------------------------------------------------ mouse guest
export function drawMouse(ctx, q) {
  const { x, y, s = 0.6, dir = 1, arms = 0, lit = 0, col = '#8E5CFF', hop = 0 } = q;
  ctx.save(); ctx.translate(x, y - hop); ctx.scale(s * dir, s);
  // tail
  ctx.strokeStyle = '#C9A8B4'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-40, -20); ctx.quadraticCurveTo(-90, -10, -84, -60); ctx.stroke();
  // lantern pole (held up in front)
  const pa = lerp(0.15, -0.25, arms);
  ctx.save(); ctx.translate(30, -60); ctx.rotate(pa);
  ctx.strokeStyle = '#7A5634'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -120); ctx.lineTo(34, -130); ctx.stroke();
  drawLantern(ctx, 34, -96, 20, col, lit, 0.06 * Math.sin(x));
  ctx.restore();
  ctx.save(); withShadow(ctx, 5, 0.25);
  piece(ctx, cutCircle(-6, -42, 40, 34, 9501, 0.8, 26), '#B7A9B4', { margin: 2.5, grainA: 0.08 });
  piece(ctx, cutCircle(28, -78, 26, 22, 9502, 0.6, 22), '#C6B9C3', { margin: 2.5, grainA: 0.08 });
  ctx.restore();
  // ears
  for (const [ex, ey, r] of [[10, -104, 17], [30, -106, 15]]) { ctx.fillStyle = '#C6B9C3'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#F5B5C5'; ctx.beginPath(); ctx.arc(ex, ey, r * 0.55, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#F07A9A'; ctx.beginPath(); ctx.arc(54, -76, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(36, -84, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(42, -70, 5, 0.3, 2.4); ctx.stroke();
  // paws on the pole
  ctx.fillStyle = '#E8C9D2'; ctx.beginPath(); ctx.arc(28, -48 - 18 * arms, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
