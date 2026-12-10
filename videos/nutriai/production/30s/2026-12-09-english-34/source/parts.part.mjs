// ---------------- roast chicken breast with a peelable golden skin / fat cube / protein bar parts (original drawings)
const SK1 = '#FFE08A', SK2 = '#F2A23C', SK3 = '#B8611E', MT1 = '#FFF6EE', MT2 = '#F2D3B6', MT_SIDE = '#E2B994', PRO1 = '#B9D4FF', PRO2 = '#5B8FEA', GOLD_D = '#9A6A00';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function breastPath(g, w, h) {
  /* a boneless half breast fillet: plump rounded left end, sloping back to a rounded point at the right */
  g.beginPath(); g.moveTo(-w * 0.5, h * 0.1);
  g.bezierCurveTo(-w * 0.53, -h * 0.38, -w * 0.26, -h * 0.56, w * 0.02, -h * 0.5);
  g.bezierCurveTo(w * 0.25, -h * 0.45, w * 0.42, -h * 0.3, w * 0.55, -h * 0.2);
  g.bezierCurveTo(w * 0.61, -h * 0.15, w * 0.6, -h * 0.04, w * 0.53, 0);
  g.bezierCurveTo(w * 0.4, h * 0.16, w * 0.16, h * 0.38, -w * 0.12, h * 0.43);
  g.bezierCurveTo(-w * 0.36, h * 0.47, -w * 0.5, h * 0.33, -w * 0.5, h * 0.1); g.closePath();
}
const SKIN_EDGE = [[0.6, -0.08], [0.44, 0.04], [0.26, 0.11], [0.08, 0.15], [-0.1, 0.17], [-0.3, 0.17], [-0.54, 0.13]];
function skinPath(g, w, h) {
  /* the roasted skin: a cap hugging the top of the breast to its tip, with a scalloped lower edge */
  g.beginPath(); g.moveTo(-w * 0.54, h * 0.13);
  g.bezierCurveTo(-w * 0.58, -h * 0.44, -w * 0.27, -h * 0.63, w * 0.02, -h * 0.57);
  g.bezierCurveTo(w * 0.27, -h * 0.51, w * 0.45, -h * 0.35, w * 0.58, -h * 0.25);
  g.bezierCurveTo(w * 0.65, -h * 0.19, w * 0.65, -h * 0.11, w * 0.6, -h * 0.08);
  for (let k = 1; k < SKIN_EDGE.length; k++) { const [x0, y0] = SKIN_EDGE[k - 1], [x1, y1] = SKIN_EDGE[k]; g.quadraticCurveTo(((x0 + x1) / 2) * w, ((y0 + y1) / 2 + 0.075) * h, x1 * w, y1 * h); }
  g.closePath();
}
function skinPaint(g, w, h, seed) {
  const lw = Math.max(3, w * 0.012);
  g.save(); g.translate(0, h * 0.05); skinPath(g, w, h); g.fillStyle = '#FFE58C'; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.8; g.stroke(); g.restore(); /* the soft fat layer under the skin */
  skinPath(g, w, h); const gr = g.createRadialGradient(-w * 0.2, -h * 0.4, w * 0.05, 0, -h * 0.1, w * 0.62); gr.addColorStop(0, SK1); gr.addColorStop(0.5, SK2); gr.addColorStop(1, SK3); g.fillStyle = gr; g.fill();
  g.save(); skinPath(g, w, h); g.clip(); const q = rng(seed);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(150,70,20,0.28)'; g.beginPath(); g.ellipse(-w * 0.45 + q() * w * 0.95, -h * 0.5 + q() * h * 0.62, w * (0.03 + q() * 0.05), h * (0.03 + q() * 0.05), q() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 34; i++) { const bx = -w * 0.5 + q() * w * 1.05, by = -h * 0.55 + q() * h * 0.66, br = w * (0.012 + q() * 0.01); g.fillStyle = 'rgba(255,236,170,0.45)'; g.beginPath(); g.arc(bx - br * 0.3, by - br * 0.3, br, 0, 7); g.fill(); g.fillStyle = 'rgba(120,50,10,0.3)'; g.beginPath(); g.arc(bx + br * 0.35, by + br * 0.35, br * 0.6, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(110,45,10,0.5)'; g.beginPath(); g.arc(-w * 0.5 + q() * w * 1.05, -h * 0.55 + q() * h * 0.7, Math.max(1.5, w * 0.004), 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(255,250,225,0.8)'; g.lineCap = 'round'; g.lineWidth = Math.max(3, w * 0.014);
  for (const [x0, y0, x1, y1] of [[-0.36, -0.36, -0.14, -0.46], [-0.06, -0.47, 0.16, -0.42], [-0.42, -0.2, -0.36, -0.3]]) { g.beginPath(); g.moveTo(x0 * w, y0 * h); g.quadraticCurveTo(((x0 + x1) / 2) * w, ((y0 + y1) / 2 - 0.04) * h, x1 * w, y1 * h); g.stroke(); }
  g.restore();
  skinPath(g, w, h); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
}
const SKIN_PIV = (w, h) => [w * 0.5, -h * 0.16];
function skinPt(w, h, p, t, x, y) {
  /* where a skin-local point lands after the peel rotation p and the extra offset t = {dx, dy, rot} */
  const [px, py] = SKIN_PIV(w, h), a = p * 1.9, dx = x - px, dy = y - py; let X = px + dx * Math.cos(a) - dy * Math.sin(a), Y = py - p * h * 0.25 + dx * Math.sin(a) + dy * Math.cos(a);
  if (t) { const cx = 0, cy = -h * 0.2, r = t.rot ?? 0, ux = X - cx, uy = Y - cy; X = cx + (t.dx ?? 0) + ux * Math.cos(r) - uy * Math.sin(r); Y = cy + (t.dy ?? 0) + ux * Math.sin(r) + uy * Math.cos(r); }
  return [X, Y];
}
function breastM(g, x, y, w, f, o = {}) {
  /* a roasted boneless half chicken breast character standing on its base. o.skin: golden skin attached; o.peel 0..1 lifts the skin from its left edge
     (pivot at the right end); o.skinT {dx, dy, rot} moves the (peeled) skin; o.hold: the left hand grips the skin's left edge; o.arms [l, r] 0 (down) .. 1 (up); o.drips 0..1 */
  const h = w * 0.62, lw = Math.max(3, w * 0.012), al = w * 0.024; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, h * 0.55, w * 0.5, h * 0.09, 0.3);
  if (o.glow) softGlow(g, 0, -h * 0.1, w * 0.85, '255,214,110', 0.5 * o.glow);
  const arms = o.arms ?? [0.15, 0.15];
  armAt(g, w * 0.46, h * 0.1, w * 0.64, lerp(h * 0.42, -h * 0.75, arms[1]), al);
  g.save(); g.translate(0, h * 0.07); breastPath(g, w, h); g.fillStyle = MT_SIDE; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke(); g.restore();
  breastPath(g, w, h); const gr = g.createLinearGradient(0, -h * 0.5, 0, h * 0.42); gr.addColorStop(0, MT1); gr.addColorStop(1, MT2); g.fillStyle = gr; g.fill();
  g.save(); breastPath(g, w, h); g.clip(); g.strokeStyle = 'rgba(190,140,90,0.38)'; g.lineWidth = Math.max(2, w * 0.007); g.lineCap = 'round';
  { const q = rng(77); for (let i = 0; i < 26; i++) { const fx = -w * 0.46 + q() * w * 0.98, fy = -h * 0.42 + q() * h * 0.8, L = w * (0.06 + q() * 0.08); g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx + L * 0.5, fy - L * 0.12, fx + L, fy + L * 0.1); g.stroke(); } }
  g.fillStyle = 'rgba(214,150,100,0.35)'; g.beginPath(); g.ellipse(-w * 0.05, h * 0.32, w * 0.42, h * 0.14, -0.08, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-w * 0.22, -h * 0.3, w * 0.1, h * 0.05, -0.25, 0, 7); g.fill(); g.restore();
  breastPath(g, w, h); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  const p = o.peel ?? 0, t = o.skinT;
  const face = () => faceOn(g, -w * 0.05, -h * 0.08, w * 0.042, o);
  if (o.skin) {
    g.save(); if (t) { g.translate(t.dx ?? 0, t.dy ?? 0); g.translate(0, -h * 0.2); g.rotate(t.rot ?? 0); if (t.sc) g.scale(t.sc, t.sc); g.translate(0, h * 0.2); }
    const [px, py] = SKIN_PIV(w, h); g.translate(px, py - p * h * 0.25); g.rotate(p * 1.9); g.translate(-px, -py); skinPaint(g, w, h, 34); g.restore();
    if ((o.drips ?? 0) > 0) [[-0.32, 0.22], [-0.14, 0.24], [0.04, 0.23]].forEach(([u, v], i) => { const [dx, dy] = skinPt(w, h, p, t, u * w, v * h); oilDrop(g, dx, dy + w * 0.03 + (o.dripFall ?? 0) * (1 + i * 0.3), w * 0.028, o.drips); });
  }
  face(); /* the face always sits on top: on the skin while it is attached, on the meat once it lifts away */
  if (o.hold > 0 && o.skin) { const [hx, hy] = skinPt(w, h, p, t, -w * 0.5, h * 0.08), ex = lerp(-w * 0.64, hx, o.hold), ey = lerp(lerp(h * 0.42, -h * 0.75, arms[0]), hy, o.hold), ax = -w * 0.47, ay = h * 0.12;
    g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = al; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(Math.min(ax, ex) - w * 0.13, (ay + ey) / 2 + h * 0.05, ex, ey); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(ex, ey, al * 1.25, 0, 7); g.fill(); g.lineWidth = al * 0.45; g.stroke(); }
  else armAt(g, -w * 0.44, h * 0.12, -w * 0.64, lerp(h * 0.42, -h * 0.75, arms[0]), al);
  g.restore();
}
function skinM(g, x, y, w, f, o = {}) {
  /* the peeled skin on its own as a little character (centred on its middle) */
  const h = w * 0.62; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, h * 0.4, w * 0.48, h * 0.07, 0.28);
  if (o.glow) softGlow(g, 0, 0, w * 0.8, '255,214,110', 0.55 * o.glow);
  g.translate(0, h * 0.17); const al = w * 0.03, arms = o.arms ?? [0.3, 0.3];
  armAt(g, w * 0.5, -h * 0.05, w * 0.68, lerp(h * 0.25, -h * 0.85, arms[1]), al);
  skinPaint(g, w, h, 35);
  if (o.face !== false) faceOn(g, -w * 0.02, -h * 0.25, w * 0.05, o);
  armAt(g, -w * 0.5, -h * 0.02, -w * 0.68, lerp(h * 0.25, -h * 0.85, arms[0]), al);
  g.restore();
}
function pickFlag(g, x, y, s, rot = 0.12) {
  /* a cocktail-pick flag with a little hen's head (red comb, beak, eye): marks the food as chicken */
  g.save(); g.translate(x, y); g.rotate(rot); g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.09; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * 1.5); g.stroke(); g.strokeStyle = '#E9C99A'; g.lineWidth = s * 0.05; g.beginPath(); g.moveTo(0, -s * 0.05); g.lineTo(0, -s * 1.45); g.stroke();
  g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.06; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -s * 1.5); g.lineTo(s * 1.25, -s * 1.5); g.lineTo(s * 1.05, -s * 1.15); g.lineTo(s * 1.25, -s * 0.8); g.lineTo(0, -s * 0.8); g.closePath(); g.fill(); g.stroke();
  const cx = s * 0.55, cy = -s * 1.12; g.fillStyle = '#E8322F'; g.beginPath(); g.arc(cx - s * 0.12, cy - s * 0.2, s * 0.09, 0, 7); g.arc(cx, cy - s * 0.24, s * 0.1, 0, 7); g.arc(cx + s * 0.12, cy - s * 0.2, s * 0.09, 0, 7); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(cx, cy, s * 0.2, 0, 7); g.fill(); g.lineWidth = s * 0.04; g.stroke(); g.fillStyle = '#FFB020'; g.beginPath(); g.moveTo(cx + s * 0.18, cy - s * 0.04); g.lineTo(cx + s * 0.36, cy + s * 0.02); g.lineTo(cx + s * 0.18, cy + s * 0.08); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = OUTLINE; g.beginPath(); g.arc(cx + s * 0.05, cy - s * 0.04, s * 0.035, 0, 7); g.fill(); g.fillStyle = '#E8322F'; g.beginPath(); g.ellipse(cx + s * 0.1, cy + s * 0.17, s * 0.05, s * 0.08, 0, 0, 7); g.fill(); g.restore();
}
function garnish(g, x, y, s, seed) {
  /* a rosemary sprig and a lemon wedge on the plate */
  g.save(); g.translate(x, y); g.strokeStyle = '#3E6B2E'; g.lineWidth = s * 0.05; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s, s * 0.1); g.quadraticCurveTo(-s * 0.2, -s * 0.1, s * 0.5, s * 0.02); g.stroke();
  const q = rng(seed); for (let i = 0; i < 12; i++) { const u = i / 11, px = lerp(-s, s * 0.45, u), py = s * 0.1 - Math.sin(u * 3) * s * 0.06; for (const sd of [-1, 1]) { g.fillStyle = q() < 0.5 ? '#5E9C3C' : '#4C8A33'; g.beginPath(); g.ellipse(px + s * 0.04, py + sd * s * 0.11, s * 0.04, s * 0.13, sd * 0.6 + 0.3, 0, 7); g.fill(); } }
  g.translate(s * 0.95, s * 0.02); g.fillStyle = '#FFE14D'; g.strokeStyle = OUTLINE; g.lineWidth = s * 0.05; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-s * 0.32, 0); g.quadraticCurveTo(0, s * 0.42, s * 0.32, 0); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#FFF6C2'; g.beginPath(); g.moveTo(-s * 0.24, s * 0.02); g.quadraticCurveTo(0, s * 0.3, s * 0.24, s * 0.02); g.closePath(); g.fill(); g.strokeStyle = 'rgba(230,180,30,0.8)'; g.lineWidth = s * 0.025; for (const a of [-0.9, 0, 0.9]) { g.beginPath(); g.moveTo(0, s * 0.03); g.lineTo(Math.sin(a) * s * 0.2, s * 0.03 + Math.cos(a) * s * 0.2); g.stroke(); } g.restore();
}
function plate(g, cx, cy, rx) { const ry = rx * 0.22; softShadow(g, cx, cy + ry * 0.5, rx * 1.02, ry * 0.8, 0.3); g.fillStyle = '#DCE3EA'; g.beginPath(); g.ellipse(cx, cy + 8, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = 'rgba(120,140,170,0.45)'; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, rx * 0.74, ry * 0.66, 0, 0, 7); g.stroke(); }
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
function fatBox(g, x, yb, s, hgt, a = 1) {
  /* one fat cube (1 g where stated), partial cubes shortened from the top */
  if (a <= 0 || hgt <= 0) return; const d = s * 0.28, yt = yb - hgt; g.save(); g.globalAlpha *= a; g.lineJoin = 'round';
  poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2, yt]]); g.fillStyle = '#FFF9DE'; g.fill();
  poly(g, [[x + s / 2, yt], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]]); g.fillStyle = '#E2C470'; g.fill();
  g.fillStyle = '#FFEDA6'; g.fillRect(x - s / 2, yt, s, hgt); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(x - s / 2 + s * 0.12, yt + Math.min(hgt * 0.15, s * 0.12), s * 0.3, Math.min(s * 0.1, hgt * 0.3));
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.strokeRect(x - s / 2, yt, s, hgt); poly(g, [[x - s / 2, yt], [x - s / 2 + d, yt - d], [x + s / 2 + d, yt - d], [x + s / 2 + d, yb - d], [x + s / 2, yb]], false); g.stroke(); g.beginPath(); g.moveTo(x + s / 2, yt); g.lineTo(x + s / 2 + d, yt - d); g.stroke(); g.restore();
}
function fatStack2(g, cx, yb, s, n, prog, from) {
  /* fat cubes stacked two per row (1 cube = 1 g fat; the last cube clipped to its fraction); prog(i) = flight 0..1 of cube i from `from` */
  for (let i = 0; i < Math.ceil(n - 1e-6); i++) { const t = prog(i); if (t <= 0) continue; const hgt = s * Math.min(1, n - i), tx = cx + (i % 2 ? 0.56 : -0.56) * s - s * 0.1, tyb = yb - Math.floor(i / 2) * s, [x, y] = flight(from, { x: tx, y: tyb }, eio(t), 130); fatBox(g, x, y, s, hgt, 1); }
}
const fatTop = (yb, s, n) => yb - s * Math.ceil(n / 2) - s * 0.28;
function proBar(g, cx, yb, bw, hgt, ppg) {
  /* a protein bar (column) with a brick line every 5 g; ppg = pixels per gram */
  if (hgt <= 1) return; const yt = yb - hgt; g.save(); g.lineJoin = 'round';
  const gr = g.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0); gr.addColorStop(0, PRO2); gr.addColorStop(0.35, PRO1); gr.addColorStop(1, PRO2); g.fillStyle = gr; g.beginPath(); g.roundRect(cx - bw / 2, yt, bw, hgt, 16); g.fill();
  g.save(); g.beginPath(); g.roundRect(cx - bw / 2, yt, bw, hgt, 16); g.clip(); g.strokeStyle = 'rgba(30,50,110,0.45)'; g.lineWidth = 4; for (let k = 5; k * ppg < hgt; k += 5) { const yy = yb - k * ppg; g.beginPath(); g.moveTo(cx - bw / 2, yy); g.lineTo(cx + bw / 2, yy); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(cx - bw * 0.32, yt + 10, bw * 0.12, hgt - 20); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.roundRect(cx - bw / 2, yt, bw, hgt, 16); g.stroke(); g.restore();
}
