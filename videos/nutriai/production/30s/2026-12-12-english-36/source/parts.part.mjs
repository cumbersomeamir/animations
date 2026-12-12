// ---------------- broccoli character / vitamin C orb / glass pot / steamer basket / test tube / burner parts (original drawings)
const BR = { raw: ['#9BE36A', '#4DB848', '#1E7A34'], boiled: ['#6FD982', '#1F9F55', '#0B5C30'] }, ST1 = '#DDF29C', ST2 = '#9FCF5C', OR1 = '#FFE39A', OR2 = '#FFA42B', OR3 = '#D9590A';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
// crown bump layout (relative to s): rows from the back/top to the front/bottom so lower bumps overlap upper ones
const CROWN = [[-0.2, -0.86, 0.15], [0.02, -0.9, 0.16], [0.24, -0.85, 0.15], [-0.34, -0.72, 0.15], [-0.12, -0.74, 0.17], [0.12, -0.75, 0.17], [0.35, -0.71, 0.15], [-0.4, -0.56, 0.13], [-0.2, -0.57, 0.15], [0.0, -0.58, 0.15], [0.2, -0.57, 0.15], [0.41, -0.56, 0.13]];
// a broccoli floret standing on its stalk: base at (x, y), height s; returns the crown centre/size in local units for orb placement
function broccoli(g, x, y, s, rot = 0, o = {}) {
  const [c1, c2, c3] = BR[o.boiled ? 'boiled' : 'raw'], sag = o.sag ?? 0, q = rng(o.seed ?? 1), lw = Math.max(3, s * 0.012);
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  softShadow(g, 0, 4, s * 0.22, s * 0.035, 0.2);
  // stalk: flares from a rounded foot into three branches under the crown
  g.beginPath(); g.moveTo(-s * 0.15, 0); g.quadraticCurveTo(-s * 0.13, -s * 0.28, -s * 0.24, -s * 0.5); g.lineTo(s * 0.24, -s * 0.5); g.quadraticCurveTo(s * 0.13, -s * 0.28, s * 0.15, 0); g.quadraticCurveTo(0, s * 0.04, -s * 0.15, 0); g.closePath();
  const sg = g.createLinearGradient(-s * 0.2, 0, s * 0.2, 0); sg.addColorStop(0, ST2); sg.addColorStop(0.45, ST1); sg.addColorStop(1, mix(ST2, '#6E9E3A', 0.4)); g.fillStyle = sg; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(60,110,30,0.45)'; g.lineWidth = lw * 0.8; g.lineCap = 'round'; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(k * s * 0.03, -s * 0.36); g.quadraticCurveTo(k * s * 0.06, -s * 0.44, k * s * 0.16, -s * 0.52); g.stroke(); }
  // crown: overlapping bumps, each with tiny bud dots; boiled = deeper, glossier green and a slight droop at the sides
  CROWN.forEach(([bx, by, br], i) => {
    const jx = (q() - 0.5) * 0.02, jy = (q() - 0.5) * 0.02, cx = (bx + jx) * s, cy = (by + jy + sag * Math.abs(bx) * 0.35) * s, r = br * s * (1 + (q() - 0.5) * 0.08);
    const gr = g.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r * 1.05); gr.addColorStop(0, c1); gr.addColorStop(0.55, c2); gr.addColorStop(1, c3);
    g.fillStyle = gr; g.beginPath(); for (let k = 0; k <= 18; k++) { const a = (k / 18) * 6.283, rr = r * (1 + 0.06 * Math.sin(a * 5 + i)); k ? g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
    for (let k = 0; k < 7; k++) { const a = q() * 6.283, d = Math.sqrt(q()) * r * 0.72; g.fillStyle = k % 2 ? mix(c1, '#FFFFFF', 0.25) : mix(c3, c2, 0.4); g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * (0.1 + q() * 0.06), 0, 7); g.fill(); }
    if (o.boiled) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(cx - r * 0.35, cy - r * 0.45, r * 0.22, r * 0.12, -0.5, 0, 7); g.fill(); }
  });
  if (o.arms) { const [la, ra] = o.arms; armAt(g, -s * 0.15, -s * 0.24, -s * 0.15 - s * 0.2, -s * 0.24 - s * 0.22 * la + s * 0.05, lw * 2.2); armAt(g, s * 0.15, -s * 0.24, s * 0.15 + s * 0.2, -s * 0.24 - s * 0.22 * ra + s * 0.05, lw * 2.2); }
  if (o.face) faceOn(g, 0, -s * 0.3, s * 0.042, o.face);
  g.restore(); return { cx: x, cy: y - s * 0.72, rx: s * 0.42, ry: s * 0.2 };
}
// orb slots inside the crown (local units of s), front-most last
const ORB_SLOTS = [[-0.22, -0.84], [0.04, -0.9], [0.25, -0.82], [-0.33, -0.68], [-0.1, -0.72], [0.14, -0.73], [0.34, -0.67], [-0.38, -0.55], [-0.18, -0.58], [0.02, -0.6], [0.21, -0.57], [0.4, -0.55]];
// a vitamin C orb: orange bead with a white "C" (drawn as an arc, not text); faces on big orbs; halo = dissolving in water
function orb(g, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y);
  if (o.halo > 0) { softGlow(g, 0, 0, r * 2.2, '200,235,255', 0.7 * o.halo); g.strokeStyle = `rgba(230,248,255,${0.8 * o.halo})`; g.lineWidth = Math.max(2, r * 0.1); g.beginPath(); g.arc(0, 0, r * (1.35 + 0.1 * Math.sin((o.t ?? 0) * 0.3)), 0, 7); g.stroke(); }
  const w = o.wob ?? 0; g.scale(1 + w, 1 - w);
  const gr = g.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05); gr.addColorStop(0, OR1); gr.addColorStop(0.5, OR2); gr.addColorStop(1, OR3);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.13); g.stroke();
  const big = o.face && r >= 24, cy = big ? r * 0.22 : 0, cr = big ? r * 0.36 : r * 0.52;
  g.lineCap = 'round'; g.strokeStyle = 'rgba(120,40,0,0.35)'; g.lineWidth = Math.max(2, r * (big ? 0.2 : 0.26)); g.beginPath(); g.arc(r * 0.03, cy + r * 0.04, cr, 0.8, 6.283 - 0.8); g.stroke();
  g.strokeStyle = '#FFFFFF'; g.lineWidth = Math.max(1.6, r * (big ? 0.15 : 0.2)); g.beginPath(); g.arc(0, cy, cr, 0.8, 6.283 - 0.8); g.stroke();
  if (big) eyes(g, 0, -r * 0.3, r * 0.17, o.face.look ?? [0, 0], o.face.blink ?? 0, o.face.mood ?? 0);
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-r * 0.45, -r * 0.5, r * 0.18, r * 0.1, -0.6, 0, 7); g.fill();
  g.restore();
}
// stove burner with a ring of flames (heat 0..1)
function burner(g, x, y, w, heat, f) {
  g.fillStyle = '#2B2F36'; g.beginPath(); g.ellipse(x, y + 30, w * 0.62, 34, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  if (heat <= 0) return; for (let i = 0; i < 7; i++) { const fx = x - w * 0.42 + i * w * 0.14, fl = (30 + 16 * Math.sin(f * 0.5 + i * 2)) * heat; g.fillStyle = i % 2 ? '#FF8A3D' : '#4FA8FF'; g.beginPath(); g.moveTo(fx - 20, y + 26); g.quadraticCurveTo(fx - 16, y + 26 - fl, fx, y + 26 - fl * 1.6); g.quadraticCurveTo(fx + 16, y + 26 - fl, fx + 20, y + 26); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3; g.stroke(); }
}
// glass pot, drawn in two passes around its contents: back (rim, back wall, water body) and front (water veil, surface, bubbles, glass, handles)
function potBack(g, x, yb, w, h, level) {
  const r = w * 0.12; g.save(); g.beginPath(); g.roundRect(x - w / 2, yb - h, w, h, [0, 0, r, r]); g.clip();
  g.fillStyle = 'rgba(225,240,255,0.22)'; g.fillRect(x - w / 2, yb - h, w, h);
  const wy = yb - h * level, wg = g.createLinearGradient(0, wy, 0, yb); wg.addColorStop(0, '#7CC4FF'); wg.addColorStop(1, '#2A78D8'); g.fillStyle = wg; g.fillRect(x - w / 2, wy, w, h * level + 4); g.restore();
  g.fillStyle = 'rgba(40,50,70,0.35)'; g.beginPath(); g.ellipse(x, yb - h, w / 2, w * 0.07, 0, Math.PI, 0); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yb - h, w / 2, w * 0.07, 0, Math.PI, 0); g.stroke();
}
function potFront(g, x, yb, w, h, level, f, boil = 1, seed = 5) {
  const r = w * 0.12, wy = yb - h * level; g.save(); g.beginPath(); g.roundRect(x - w / 2, yb - h, w, h, [0, 0, r, r]); g.clip();
  const vg = g.createLinearGradient(0, wy, 0, yb); vg.addColorStop(0, 'rgba(110,190,255,0.42)'); vg.addColorStop(1, 'rgba(30,100,210,0.5)'); g.fillStyle = vg; g.fillRect(x - w / 2, wy, w, h * level + 4);
  if (boil > 0) for (let i = 0; i < 16; i++) { const q = rng(seed * 100 + i), t = (f * (0.012 + q() * 0.01) + q()) % 1, bx = x - w * 0.42 + q() * w * 0.84 + Math.sin(f * 0.2 + i) * 6, by = lerp(yb - 16, wy + 8, t), br = (5 + q() * 9) * (0.6 + 0.4 * t);
    g.globalAlpha = boil * Math.min(1, (1 - t) * 4); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2.5; g.beginPath(); g.arc(bx, by, br, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill(); }
  g.globalAlpha = 1; g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x - w / 2 + w * 0.07, yb - h + 10, w * 0.05, h - 30); g.fillRect(x - w / 2 + w * 0.15, yb - h + 30, w * 0.018, h - 70); g.restore();
  g.fillStyle = 'rgba(200,235,255,0.55)'; g.beginPath(); g.ellipse(x, wy, w / 2 - 3, w * 0.05, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k <= 30; k++) { const u = k / 30, px = x - w / 2 + 6 + u * (w - 12), py = wy + Math.sin(u * 14 + f * 0.25) * 3 * boil; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
  for (const sd of [-1, 1]) { g.fillStyle = '#3E4450'; g.beginPath(); g.roundRect(x + sd * (w / 2 + 2) - (sd > 0 ? 0 : 66), yb - h * 0.82, 66, 30, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.roundRect(x - w / 2, yb - h, w, h, [0, 0, r, r]); g.stroke();
  g.strokeStyle = '#EAF4FF'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, yb - h, w / 2 - 4, w * 0.07 - 3, 0, 0, Math.PI); g.stroke(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(x, yb - h, w / 2, w * 0.07, 0, 0, Math.PI); g.stroke();
}
// steamer basket (perforated steel bowl) that sits in the pot mouth, above the water
function basketBack(g, x, y, w) { g.fillStyle = '#8D97A5'; g.beginPath(); g.ellipse(x, y, w / 2, w * 0.1, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
function basketFront(g, x, y, w) {
  const d = w * 0.3; g.beginPath(); g.ellipse(x, y, w / 2, w * 0.1, 0, 0, Math.PI); g.lineTo(x - w / 2, y); g.ellipse(x, y, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, '#9AA4B2'); gr.addColorStop(0.4, '#F4F7FA'); gr.addColorStop(1, '#7C8696'); g.fillStyle = gr; g.fill();
  g.fillStyle = '#4A5260'; for (let row = 0; row < 3; row++) { const n = 9 - row * 2; for (let k = 0; k < n; k++) { const u = (k + 0.5) / n - 0.5; g.beginPath(); g.arc(x + u * w * (0.86 - row * 0.2), y + w * 0.13 + row * d * 0.24 + (0.25 - u * u) * d * 0.25, 5.5, 0, 7); g.fill(); } }
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, w / 2, d, 0, 0, Math.PI); g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, w / 2 - 4, w * 0.1 - 3, 0, 0, Math.PI); g.stroke(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, w / 2, w * 0.1, 0, 0, Math.PI); g.stroke();
}
function steamPuffs(g, x, y, w, f, a, seed = 3, rise = 240) { if (a <= 0) return; for (let i = 0; i < 5; i++) { const q = rng(seed * 50 + i), t = (f * 0.014 + q()) % 1; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t) * 0.85; g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round'; const sx = x - w * 0.36 + i * w * 0.18, sy = y - 20 - t * rise; g.beginPath(); g.moveTo(sx, sy + 60); g.bezierCurveTo(sx + 30, sy + 30, sx - 30, sy, sx + 12 * Math.sin(f * 0.08 + i), sy - 50); g.stroke(); g.restore(); } }
// test tube of orange "vitamin C" liquid on a 0-100 mg scale; ghost = a dashed mark at a reference level
function testTube(g, x, ytop, w, h, val, f, o = {}) {
  const inner = h - w * 0.5, base = ytop + h - w * 0.5, lvl = base - inner * clamp(val / 100);
  const tubePath = () => { g.beginPath(); g.moveTo(x - w / 2, ytop); g.lineTo(x - w / 2, base); g.arc(x, base, w / 2, Math.PI, 0, true); g.lineTo(x + w / 2, ytop); g.closePath(); };
  g.save(); tubePath();
  g.fillStyle = 'rgba(235,248,255,0.35)'; g.fill(); g.save(); g.clip();
  if (val > 0) { const lg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); lg.addColorStop(0, OR3); lg.addColorStop(0.4, OR2); lg.addColorStop(1, '#E87412'); g.fillStyle = lg; g.fillRect(x - w / 2, lvl, w, ytop + h - lvl + 4);
    g.fillStyle = OR1; g.beginPath(); g.ellipse(x, lvl, w / 2, 7, 0, 0, 7); g.fill();
    for (let i = 0; i < 5; i++) { const q = rng(400 + i + (o.seed ?? 0)), t = (f * 0.02 + q()) % 1, by = lerp(ytop + h - 20, lvl + 10, t); if (by > lvl + 6) { g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2; g.beginPath(); g.arc(x - w * 0.3 + q() * w * 0.6, by, 4 + q() * 4, 0, 7); g.stroke(); } } }
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x - w * 0.34, ytop + 14, w * 0.12, h - w * 0.7); g.restore();
  tubePath(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.restore(); /* rebuild the tube path: the bubbles replaced it */
  g.strokeStyle = 'rgba(25,6,24,0.75)'; g.lineWidth = 3; for (let k = 1; k < 5; k++) { const yy = base - inner * k * 0.2; g.beginPath(); g.moveTo(x + w / 2 - 22, yy); g.lineTo(x + w / 2 - 4, yy); g.stroke(); }
  g.fillStyle = '#E7ECF2'; g.beginPath(); g.roundRect(x - w / 2 - 12, ytop - 14, w + 24, 22, 10); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  if (o.ghost != null && o.ghostA > 0) { const gy = base - inner * clamp(o.ghost / 100); g.save(); g.globalAlpha *= o.ghostA; g.setLineDash([16, 12]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - w / 2 - 26, gy); g.lineTo(x + w / 2 + 26, gy); g.stroke(); g.setLineDash([]);
    if (o.gapA > 0) { g.globalAlpha = o.ghostA * o.gapA; g.strokeStyle = RED; g.lineWidth = 8; g.lineCap = 'round'; const bx = x - w / 2 - 40; g.beginPath(); g.moveTo(bx + 14, gy); g.lineTo(bx, gy); g.lineTo(bx, lvl); g.lineTo(bx + 14, lvl); g.stroke(); } g.restore(); }
}
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
