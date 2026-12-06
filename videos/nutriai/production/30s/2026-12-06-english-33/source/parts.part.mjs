// ---------------- canned fish / omega-3 drop / fat cube / brain parts (original drawings)
const SAL = '#FF9F80', SAL_D = '#D9603F', SAL_L = '#FFD0BC', TUN = '#EAD7BE', TUN_D = '#B8946C', LAB_S = '#FF6B5E', LAB_S2 = '#FFB4A0', LAB_T = '#2F86E0', LAB_T2 = '#A6D1FF', GOLD_D = '#B8740A';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function metal(g, x0, x1) { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#7D8A99'); gr.addColorStop(0.3, '#F2F5F8'); gr.addColorStop(0.55, '#B9C3CE'); gr.addColorStop(1, '#66727F'); return gr; }
function flakes(g, cx, cy, rx, ry, kind, seed) {
  /* flaked canned fish seen in the open top of the can */
  g.save(); g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.clip();
  g.fillStyle = kind === 'salmon' ? '#EE7F60' : '#CDB18C'; g.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry);
  const q = rng(seed); for (let i = 0; i < 18; i++) { const x = cx + (q() - 0.5) * rx * 1.9, y = cy + (q() - 0.5) * ry * 1.7; g.fillStyle = kind === 'salmon' ? (q() < 0.55 ? SAL : SAL_L) : (q() < 0.55 ? TUN : '#F7ECDC'); g.strokeStyle = kind === 'salmon' ? 'rgba(140,40,20,0.5)' : 'rgba(110,80,40,0.45)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, rx * (0.14 + q() * 0.12), ry * (0.28 + q() * 0.22), q() * 3, 0, 7); g.fill(); g.stroke(); }
  g.restore();
}
function canM(g, x, base, w, kind, f, o = {}) {
  /* an open food can character standing on its base: steel body, wrap-around label (coral = pink salmon, blue = light tuna) with the fish name and a face; o.arms [l, r] 0 (down) .. 1 (up) */
  const h = w * 0.8, rx = w / 2, ry = w * 0.15, top = -h;
  g.save(); g.translate(x, base); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, 6, rx * 1.15, ry * 0.75, 0.3);
  if (o.glow) softGlow(g, 0, -h * 0.55, w * 1.15, '255,214,110', 0.55 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd * rx * 0.96, -h * 0.42, sd * (rx + w * 0.22), lerp(-h * 0.1, -h * 1.0, o.arms[i]), w * 0.04));
  // body (steel), bottom front arc
  g.fillStyle = metal(g, -rx, rx); g.beginPath(); g.moveTo(-rx, top); g.lineTo(-rx, 0); g.ellipse(0, 0, rx, ry, 0, Math.PI, 0, true); g.lineTo(rx, top); g.closePath(); g.fill();
  // label band between two front arcs
  const l0 = top + h * 0.17, l1 = -h * 0.13, band = () => { g.beginPath(); g.moveTo(-rx, l0); g.ellipse(0, l0, rx, ry, 0, Math.PI, 0, true); g.lineTo(rx, l1); g.ellipse(0, l1, rx, ry, 0, 0, Math.PI, false); g.closePath(); };
  const c1 = kind === 'salmon' ? LAB_S : LAB_T, c2 = kind === 'salmon' ? LAB_S2 : LAB_T2;
  band(); const lg = g.createLinearGradient(-rx, 0, rx, 0); lg.addColorStop(0, mix(c1, '#000000', 0.25)); lg.addColorStop(0.32, c2); lg.addColorStop(0.55, c1); lg.addColorStop(1, mix(c1, '#000000', 0.35)); g.fillStyle = lg; g.fill();
  g.save(); band(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(-rx * 0.62, l0 - ry, rx * 0.16, h); g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = w * 0.018; g.beginPath(); g.ellipse(0, l0 + w * 0.035, rx, ry, 0, 0.15, Math.PI - 0.15); g.stroke(); g.beginPath(); g.ellipse(0, l1 - w * 0.035, rx, ry, 0, 0.15, Math.PI - 0.15); g.stroke(); g.restore();
  band(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, w * 0.014); g.stroke();
  // steel ridges + highlight above and below the label
  g.strokeStyle = 'rgba(40,50,60,0.45)'; g.lineWidth = Math.max(2, w * 0.01); for (const yy of [top + h * 0.07, -h * 0.05]) { g.beginPath(); g.ellipse(0, yy, rx, ry, 0, 0.05, Math.PI - 0.05); g.stroke(); }
  // body outline
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, w * 0.022); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-rx, top); g.lineTo(-rx, 0); g.ellipse(0, 0, rx, ry, 0, Math.PI, 0, true); g.lineTo(rx, top); g.stroke();
  // open top: steel rim with the flaked fish inside
  g.fillStyle = metal(g, -rx, rx); g.beginPath(); g.ellipse(0, top, rx, ry, 0, 0, 7); g.fill(); g.stroke();
  if (o.open === false) { g.strokeStyle = 'rgba(50,60,70,0.5)'; g.lineWidth = 3; for (const k of [0.82, 0.6, 0.38]) { g.beginPath(); g.ellipse(0, top, rx * k, ry * k, 0, 0, 7); g.stroke(); } }
  else { flakes(g, 0, top + 2, rx * 0.88, ry * 0.76, kind, kind === 'salmon' ? 15260 : 15121); g.strokeStyle = 'rgba(30,20,30,0.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, top + 2, rx * 0.88, ry * 0.76, 0, 0, 7); g.stroke(); }
  // name and face on the label
  const mid = (l0 + l1) / 2 + ry; const px = Math.round(w * (kind === 'salmon' ? 0.15 : 0.17));
  if (o.name !== false) { g.save(); g.lineJoin = 'round'; g.font = `900 ${px}px NDisplay`; g.textAlign = 'center'; g.strokeStyle = OUTLINE; g.lineWidth = px * 0.2; g.strokeText(kind === 'salmon' ? 'SALMON' : 'TUNA', 0, mid + h * 0.27); g.restore(); text(g, kind === 'salmon' ? 'SALMON' : 'TUNA', 0, mid + h * 0.27, `900 ${px}px NDisplay`, '#FFFFFF', 'center', 0, 'deco'); }
  if (o.face !== false) faceOn(g, 0, mid - h * 0.15, w * 0.064, o);
  g.restore();
}
function drop(g, x, y, r, o = {}) {
  /* a golden omega-3 drop (1 drop = 100 mg EPA+DHA where stated); o.glow halo; o.face tiny face; o.clip = visible fraction from the bottom */
  const a = o.a ?? 1; if (a <= 0) return; g.save();
  if (o.clip != null && o.clip < 1) { const yb = y + r * 1.4, yt = y - r * 1.6; g.beginPath(); g.rect(x - r * 2, yb - (yb - yt) * o.clip, r * 4, (yb - yt) * o.clip + 4); g.clip(); }
  if (o.glow) softGlow(g, x, y + r * 0.2, r * 2.6, '255,205,80', 0.6 * o.glow * a);
  oilDrop(g, x, y, r, a);
  if (o.face) { g.globalAlpha *= a; eyes(g, x, y + r * 0.3, r * 0.17, o.look ?? [0, 0], o.blink ?? 0, 1); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.09); g.lineCap = 'round'; g.beginPath(); g.arc(x, y + r * 0.62, r * 0.22, 0.3, Math.PI - 0.3); g.stroke(); }
  g.restore();
}
function tubeGlass(g, cx, top, bot, w, front) {
  /* a wide glass gauge tube with rounded bottom corners and one tick per row (2 drops = 200 mg a row) */
  const rx = w / 2, cr = Math.min(rx, 34), body = () => { g.beginPath(); g.moveTo(cx - rx, top); g.lineTo(cx - rx, bot - cr); g.quadraticCurveTo(cx - rx, bot, cx - rx + cr, bot); g.lineTo(cx + rx - cr, bot); g.quadraticCurveTo(cx + rx, bot, cx + rx, bot - cr); g.lineTo(cx + rx, top); };
  if (!front) { body(); g.closePath(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); return; }
  g.strokeStyle = 'rgba(40,60,90,0.5)'; g.lineWidth = 4; g.lineCap = 'round'; const row = (bot - top - 10) / 5; for (let i = 1; i <= 5; i++) { const yy = bot - 6 - i * row; g.beginPath(); g.moveTo(cx + rx - 4, yy); g.lineTo(cx + rx - 22, yy); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 9; g.beginPath(); g.moveTo(cx - rx + 13, top + 24); g.lineTo(cx - rx + 13, bot - cr - 6); g.stroke();
  body(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke(); g.beginPath(); g.ellipse(cx, top, rx, rx * 0.2, 0, 0, 7); g.lineWidth = 5; g.stroke();
}
function chunkM(g, x, y, w, kind, f, o = {}) {
  /* a 3 oz piece of fish: salmon = coral flesh with white fat lines and golden oil drops; light tuna = pale lean flakes */
  const h = w * 0.6; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.shadow !== false) softShadow(g, 0, h * 0.6, w * 0.55, 16, 0.28);
  if (o.glow) softGlow(g, 0, 0, w * 0.95, '255,214,110', 0.5 * o.glow);
  const shape = () => { g.beginPath(); g.moveTo(-w * 0.5, -h * 0.12); g.bezierCurveTo(-w * 0.5, -h * 0.52, -w * 0.25, -h * 0.5, 0, -h * 0.5); g.bezierCurveTo(w * 0.3, -h * 0.5, w * 0.52, -h * 0.45, w * 0.5, -h * 0.05); g.bezierCurveTo(w * 0.5, h * 0.35, w * 0.38, h * 0.5, 0, h * 0.5); g.bezierCurveTo(-w * 0.38, h * 0.5, -w * 0.5, h * 0.33, -w * 0.5, -h * 0.12); g.closePath(); };
  const lw = Math.max(3, w * 0.02);
  g.save(); g.translate(0, h * 0.11); shape(); g.fillStyle = kind === 'salmon' ? SAL_D : TUN_D; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke(); g.restore();
  shape(); const gr = g.createLinearGradient(0, -h * 0.5, 0, h * 0.5); gr.addColorStop(0, kind === 'salmon' ? '#FFC2A8' : '#F8EBD8'); gr.addColorStop(1, kind === 'salmon' ? '#FF8560' : '#DEC29C'); g.fillStyle = gr; g.fill();
  g.save(); shape(); g.clip(); g.lineCap = 'round';
  if (kind === 'salmon') { g.strokeStyle = 'rgba(255,250,244,0.95)'; g.lineWidth = w * 0.032; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * w * 0.15 - w * 0.07, -h * 0.6); g.quadraticCurveTo(i * w * 0.15 + w * 0.09, 0, i * w * 0.15 - w * 0.05, h * 0.6); g.stroke(); } }
  else { g.strokeStyle = 'rgba(150,110,70,0.35)'; g.lineWidth = Math.max(2, w * 0.01); for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * w * 0.15, -h * 0.6); g.quadraticCurveTo(i * w * 0.15 + w * 0.05, 0, i * w * 0.15, h * 0.6); g.stroke(); } }
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-w * 0.26, -h * 0.28, w * 0.12, h * 0.06, -0.2, 0, 7); g.fill(); g.restore();
  shape(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  // golden oil drops glistening in the flesh (o.oil 0..1 brightens them)
  const pts = kind === 'salmon' ? [[-0.33, 0.12], [-0.12, -0.22], [0.1, 0.22], [0.3, -0.12], [0.36, 0.2], [-0.3, -0.18]] : [[0.3, 0.15]];
  if (o.drops !== false) pts.forEach(([u, v], i) => { const gl = (o.oil ?? 0) * (0.7 + 0.3 * Math.sin(f * 0.25 + i)); drop(g, u * w, v * h, w * 0.042 * (1 + 0.25 * gl), { glow: gl }); });
  if (o.face !== false) faceOn(g, -w * 0.02, -h * 0.02, w * 0.045, o);
  g.restore();
}
function brainM(g, x, y, s, f, o = {}) {
  /* a pink brain character: lobed outline, folds, a centre fissure; o.mouth 0..1 opens wide */
  g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1); if (o.rot) g.rotate(o.rot);
  if (o.glow) softGlow(g, 0, 0, s * 1.5, '255,190,225', 0.55 * o.glow);
  softShadow(g, 0, s * 0.86, s * 0.7, 20, 0.25);
  const path = () => { g.beginPath(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2; const r = 1 + 0.055 * Math.sin(a * 12) + 0.03 * Math.sin(a * 5 + 1); const px = Math.cos(a) * s * r, py = Math.sin(a) * s * 0.74 * r * (Math.sin(a) > 0 ? 0.9 : 1); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); };
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd * s * 0.92, s * 0.2, sd * s * 1.32, lerp(s * 0.62, -s * 0.5, o.arms[i]), s * 0.065));
  path(); const gr = g.createRadialGradient(-s * 0.35, -s * 0.35, s * 0.1, 0, 0, s * 1.1); gr.addColorStop(0, '#FFD6E8'); gr.addColorStop(0.6, '#FF9EC6'); gr.addColorStop(1, '#E86FA2'); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.strokeStyle = 'rgba(190,60,120,0.55)'; g.lineWidth = s * 0.035; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const yy = -s * 0.5 + k * s * 0.3; for (const sd of [-1, 1]) { g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, xx = sd * (s * 0.1 + u * s * 0.85), py = yy + Math.sin(u * 9 + k * 1.7 + (sd > 0 ? 1 : 0)) * s * 0.07; i ? g.lineTo(xx, py) : g.moveTo(xx, py); } g.stroke(); } }
  g.strokeStyle = 'rgba(160,40,100,0.7)'; g.lineWidth = s * 0.045; g.beginPath(); g.moveTo(0, -s * 0.78); g.bezierCurveTo(s * 0.05, -s * 0.5, -s * 0.05, -s * 0.3, 0, -s * 0.12); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-s * 0.45, -s * 0.4, s * 0.16, s * 0.07, -0.5, 0, 7); g.fill(); g.restore();
  path(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(4, s * 0.03); g.lineJoin = 'round'; g.stroke();
  if (o.face !== false) {
    const fx = 0, fy = s * 0.2, r = s * 0.085; eyes(g, fx, fy, r, o.look ?? [0, 0], o.blink ?? 0, o.mood ?? 0);
    const m = o.mouth ?? 0; g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, r * 0.3); g.lineCap = 'round';
    if (m > 0.05) { g.fillStyle = '#7A1E3A'; g.beginPath(); g.ellipse(fx, fy + r * 2.1, r * 0.75, r * 0.75 * m, 0, 0, 7); g.fill(); g.stroke(); } else { g.beginPath(); g.arc(fx, fy + r * 1.5, r * 0.95, 0.25, Math.PI - 0.25); g.stroke(); }
    g.fillStyle = 'rgba(255,90,130,0.5)'; g.beginPath(); g.ellipse(fx - r * 2.6, fy + r * 1.0, r * 0.6, r * 0.36, 0, 0, 7); g.ellipse(fx + r * 2.6, fy + r * 1.0, r * 0.6, r * 0.36, 0, 0, 7); g.fill();
  }
  g.restore();
}
function neuron(g, x, y, r, a = 1, rot = 0) {
  /* a little golden brain cell: round body, nucleus, five branching arms */
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); const sc = 0.5 + 0.5 * back(clamp(a)); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.6); g.lineCap = 'round';
  for (const [col, lw] of [[OUTLINE, r * 0.62], ['#FFE59A', r * 0.32]]) { g.strokeStyle = col; g.lineWidth = lw; for (let i = 0; i < 5; i++) { const an = (i / 5) * Math.PI * 2 + 0.3, ex = Math.cos(an) * r * 2.3, ey = Math.sin(an) * r * 2.3; g.beginPath(); g.moveTo(Math.cos(an) * r * 0.8, Math.sin(an) * r * 0.8); g.lineTo(ex, ey); g.moveTo(ex, ey); g.lineTo(ex + Math.cos(an + 0.7) * r * 0.8, ey + Math.sin(an + 0.7) * r * 0.8); g.moveTo(ex, ey); g.lineTo(ex + Math.cos(an - 0.7) * r * 0.8, ey + Math.sin(an - 0.7) * r * 0.8); g.stroke(); } }
  g.fillStyle = '#FFD24D'; g.strokeStyle = OUTLINE; g.lineWidth = r * 0.28; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#E58A00'; g.beginPath(); g.arc(r * 0.1, r * 0.08, r * 0.4, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(-r * 0.35, -r * 0.35, r * 0.2, 0, 7); g.fill();
  g.restore();
}
function forkS(g, x, y, ang, s, f) {
  /* a steel fork, tines along +x, with a flake of salmon on the tines */
  g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = 'round';
  const hg = g.createLinearGradient(0, -s * 0.05, 0, s * 0.05); hg.addColorStop(0, '#F2F5F8'); hg.addColorStop(1, '#7D8A99'); g.fillStyle = hg;
  g.beginPath(); g.roundRect(-s, -s * 0.045, s * 0.78, s * 0.09, s * 0.045); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  g.beginPath(); g.moveTo(-s * 0.24, -s * 0.03); g.quadraticCurveTo(-s * 0.08, -s * 0.03, 0, -s * 0.11); g.lineTo(0, s * 0.11); g.quadraticCurveTo(-s * 0.08, s * 0.03, -s * 0.24, s * 0.03); g.closePath(); g.fill(); g.stroke();
  for (let k = 0; k < 4; k++) { const yy = -s * 0.09 + k * s * 0.06; g.beginPath(); g.roundRect(-s * 0.01, yy - s * 0.014, s * 0.3, s * 0.028, s * 0.014); g.fill(); g.stroke(); }
  chunkM(g, s * 0.2, -s * 0.02, s * 0.3, 'salmon', f, { face: false, shadow: false, drops: false, rot: 0.1 });
  g.restore();
}
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
