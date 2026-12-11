// ---------------- spinach leaf / cooked spinach clump / glass measuring cup / top-pan balance / pot / leaf cross-section parts (original drawings)
const LF1 = '#A6EB6A', LF2 = '#4DBA3E', LF3 = '#1F7A2C', VEIN = '#D6F7B0', CK1 = '#4F8A2E', CK2 = '#2A5A1E', CK3 = '#14351A', BRASS1 = '#FFE08A', BRASS2 = '#E0A532', BRASS3 = '#9A6512';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
// a spinach leaf grown along a (bendable) midrib: base at (0,0), tip towards -y. bend > 0 curls the tip to the right and down (limp)
function leafRib(s, bend, u) { const a = bend * u * u * 2.2; return [Math.sin(a) * s * u * 0.55 * (bend > 0 ? 1 : 0) + Math.sin(a) * s * 0.18 * u, -s * u * Math.cos(a * 0.9)]; }
function leafPts(s, bend, wav, seed) {
  const q = rng(seed), L = [], R = [], n = 28, ph = q() * 6;
  for (let i = 0; i <= n; i++) {
    const u = i / n, [x, y] = leafRib(s, bend, u), [x2, y2] = leafRib(s, bend, Math.min(1, u + 0.01)); let nx = -(y2 - y), ny = x2 - x; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const hw = s * 0.36 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.04)), 0.75) * (u < 0.12 ? 0.55 + u * 3.6 : 1) * (1 + wav * 0.07 * Math.sin(u * 17 + ph));
    L.push([x + nx * hw, y + ny * hw]); R.push([x - nx * hw, y - ny * hw]);
  }
  return [L, R];
}
function leaf(g, x, y, s, rot, o = {}) {
  /* o: bend (0 crisp .. 1 limp), cooked (0..1 colour), face {look, blink, mood}, seed, stem */
  const bend = o.bend ?? 0.08, ck = o.cooked ?? 0, seed = o.seed ?? 3, lw = Math.max(2.4, s * 0.022);
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.stem !== false) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = s * 0.075 + 4; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-s * 0.04, s * 0.14, -s * 0.02, s * 0.28); g.stroke(); g.strokeStyle = mix('#9BD65C', CK1, ck); g.lineWidth = s * 0.075; g.stroke(); }
  const [L, R] = leafPts(s, bend, 1 - 0.5 * ck, seed); const pts = [...L, ...R.reverse()];
  poly(g, pts); const tip = leafRib(s, bend, 1); const gr = g.createLinearGradient(-s * 0.3, 0, tip[0] + s * 0.3, tip[1]);
  gr.addColorStop(0, mix(LF2, CK2, ck)); gr.addColorStop(0.55, mix(LF2, CK1, ck)); gr.addColorStop(1, mix(LF1, CK1, ck)); g.fillStyle = gr; g.fill();
  g.save(); poly(g, pts); g.clip(); g.fillStyle = `rgba(255,255,255,${0.22 * (1 - ck) + 0.12})`; const [mx, my] = leafRib(s, bend, 0.45); g.beginPath(); g.ellipse(mx - s * 0.12, my, s * 0.08, s * 0.24, 0.2 + bend, 0, 7); g.fill();
  g.strokeStyle = mix(VEIN, '#6E9E4C', ck); g.lineCap = 'round';
  for (let i = 1; i < 7; i++) { const u = 0.1 + i * 0.12, [ax, ay] = leafRib(s, bend, u), [bx, by] = leafRib(s, bend, Math.min(1, u + 0.16)); for (const sd of [-1, 1]) { g.lineWidth = Math.max(1.5, s * 0.012); g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo(ax + sd * s * 0.12, ay - s * 0.02, bx + sd * s * 0.24 * Math.sin(Math.PI * u), by + s * 0.02); g.stroke(); } }
  g.lineWidth = Math.max(2, s * 0.03); g.beginPath(); for (let i = 0; i <= 20; i++) { const [px, py] = leafRib(s, bend, i / 22); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore();
  poly(g, pts); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  if (o.face) { const [fx, fy] = leafRib(s, bend, 0.42); faceOn(g, fx, fy, s * 0.055, o.face); }
  if (o.arms) { const [ax, ay] = leafRib(s, bend, 0.3), lw = Math.max(5, s * 0.035), hw = s * 0.3; armAt(g, ax - hw, ay, ax - hw - s * 0.2, ay - s * 0.05 - s * 0.35 * o.arms[0], lw); armAt(g, ax + hw, ay, ax + hw + s * 0.2, ay - s * 0.05 - s * 0.35 * o.arms[1], lw); }
  g.restore();
}
// cooked spinach: a dense dark-green heap of limp folded leaves
function clumpPath(g, w, h, wob) { g.beginPath(); g.moveTo(-w * 0.5, 0); for (let i = 0; i <= 12; i++) { const u = i / 12, a = Math.PI * (1 - u); const r = 1 + 0.06 * Math.sin(u * 19 + wob) + 0.04 * Math.sin(u * 7); g.lineTo(Math.cos(a) * w * 0.5 * r, -Math.sin(a) * h * r * (0.85 + 0.15 * Math.sin(Math.PI * u))); } g.lineTo(w * 0.5, 0); g.quadraticCurveTo(0, h * 0.12, -w * 0.5, 0); g.closePath(); }
function clump(g, x, y, w, h, f, o = {}) {
  const wob = (o.seed ?? 1) * 1.7; g.save(); g.translate(x, y); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.glow) softGlow(g, 0, -h * 0.5, w * 0.9, '190,255,140', o.glow);
  clumpPath(g, w, h, wob); const gr = g.createRadialGradient(-w * 0.15, -h * 0.75, w * 0.05, 0, -h * 0.3, w * 0.65); gr.addColorStop(0, CK1); gr.addColorStop(0.6, CK2); gr.addColorStop(1, CK3); g.fillStyle = gr; g.fill();
  g.save(); clumpPath(g, w, h, wob); g.clip(); const q = rng(o.seed ?? 1);
  for (let i = 0; i < 11; i++) { const fx = -w * 0.45 + q() * w * 0.9, fy = -h * 0.1 - q() * h * 0.85, L = w * (0.12 + q() * 0.16); g.strokeStyle = 'rgba(8,30,10,0.55)'; g.lineWidth = Math.max(2.5, w * 0.014); g.lineCap = 'round'; g.beginPath(); g.moveTo(fx, fy); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.25, fx + L * 0.6, fy + L * 0.2, fx + L, fy - L * 0.05); g.stroke();
    g.strokeStyle = 'rgba(170,220,120,0.35)'; g.lineWidth = Math.max(1.5, w * 0.008); g.beginPath(); g.moveTo(fx, fy - 4); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.25 - 4, fx + L * 0.6, fy + L * 0.2 - 4, fx + L, fy - L * 0.05 - 4); g.stroke(); }
  g.fillStyle = 'rgba(230,255,210,0.28)'; g.beginPath(); g.ellipse(-w * 0.18, -h * 0.7, w * 0.16, h * 0.09, -0.3, 0, 7); g.fill(); g.restore();
  clumpPath(g, w, h, wob); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(3, w * 0.016); g.lineJoin = 'round'; g.stroke();
  if (o.face) faceOn(g, 0, -h * 0.52, Math.max(7, w * 0.045), o.face);
  if (o.arms) { const lw = Math.max(5, w * 0.03); armAt(g, -w * 0.42, -h * 0.35, -w * 0.62 - 10 * o.arms[0], -h * 0.35 - h * 0.6 * o.arms[0], lw); armAt(g, w * 0.42, -h * 0.35, w * 0.62 + 10 * o.arms[1], -h * 0.35 - h * 0.6 * o.arms[1], lw); }
  g.restore();
}
// glass measuring cup (1 cup line near the rim); content: 'raw' (loose leaves with air gaps) or 'cooked' (packed); yb = bottom
const cupBody = (w) => { const h = w * 0.92; return [[-w * 0.5, -h], [w * 0.5, -h], [w * 0.43, 0], [-w * 0.43, 0]]; };
function mcup(g, x, yb, w, f, o = {}) {
  const h = w * 0.92, body = cupBody(w), lw = Math.max(3, w * 0.02); g.save(); g.translate(x, yb); if (o.sx) { g.scale(o.sx, o.sy ?? 1); }
  softShadow(g, 0, 6, w * 0.55, w * 0.06, 0.25);
  /* handle */ g.strokeStyle = OUTLINE; g.lineWidth = w * 0.11 + lw * 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(w * 0.47, -h * 0.82); g.bezierCurveTo(w * 0.8, -h * 0.82, w * 0.8, -h * 0.3, w * 0.45, -h * 0.28); g.stroke(); g.strokeStyle = '#DDEFF7'; g.lineWidth = w * 0.11; g.stroke();
  /* back glass */ poly(g, body); g.fillStyle = 'rgba(214,238,250,0.55)'; g.fill();
  g.save(); poly(g, body); g.clip();
  if (o.content === 'cooked') { const top = -h * 0.84 + (o.settle ?? 0); g.fillStyle = CK2; g.fillRect(-w, top, 2 * w, h * 2); const q = rng(o.seed ?? 5); for (let i = 0; i < 14; i++) { const fx = -w * 0.45 + q() * w * 0.9, fy = top + 10 + q() * (h * 0.8), L = w * (0.15 + q() * 0.2); g.strokeStyle = 'rgba(6,26,8,0.6)'; g.lineWidth = Math.max(2.5, w * 0.016); g.lineCap = 'round'; g.beginPath(); g.moveTo(fx, fy); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.2, fx + L * 0.6, fy + L * 0.2, fx + L, fy); g.stroke(); g.strokeStyle = 'rgba(160,215,110,0.35)'; g.lineWidth = Math.max(1.5, w * 0.01); g.beginPath(); g.moveTo(fx, fy - 4); g.bezierCurveTo(fx + L * 0.3, fy - L * 0.2 - 4, fx + L * 0.6, fy + L * 0.2 - 4, fx + L, fy - 4); g.stroke(); }
    g.fillStyle = CK1; g.beginPath(); g.moveTo(-w, top); for (let i = 0; i <= 10; i++) g.lineTo(-w * 0.5 + i * w * 0.1, top - 6 + Math.sin(i * 1.9) * 6); g.lineTo(w, top); g.lineTo(w, top + 14); g.lineTo(-w, top + 14); g.fill(); }
  if (o.content === 'raw') { const q = rng(o.seed ?? 9); for (let i = 0; i < 6; i++) leaf(g, -w * 0.32 + q() * w * 0.64, -h * (0.05 + q() * 0.35), w * (0.5 + q() * 0.15), (q() - 0.5) * 2.4, { bend: 0.1, seed: 20 + i, stem: false }); }
  g.restore();
  if (o.content === 'raw') { const q = rng((o.seed ?? 9) + 50); const n = o.leaves ?? 5; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - 0.5) * 1.3 + (q() - 0.5) * 0.2; leaf(g, (i / (n - 1) - 0.5) * w * 0.55, -h * 0.55, w * (0.78 + q() * 0.18), a + (o.sway ?? 0) * Math.sin(f * 0.12 + i), { bend: 0.06 + q() * 0.08, seed: 30 + i + (o.seed ?? 0), face: o.face && i === Math.floor(n / 2) ? o.face : null }); } }
  /* front glass, marks, rim */
  poly(g, body); g.fillStyle = 'rgba(235,248,255,0.16)'; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.moveTo(-w * 0.4, -h * 0.9); g.lineTo(-w * 0.31, -h * 0.9); g.lineTo(-w * 0.27, -h * 0.08); g.lineTo(-w * 0.34, -h * 0.08); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(30,60,90,0.75)'; g.lineWidth = Math.max(2, w * 0.012); for (const [u, L] of [[0.84, 0.3], [0.63, 0.16], [0.42, 0.22], [0.21, 0.16]]) { const yy = -h * u, xr = lerp(w * 0.43, w * 0.5, u); g.beginPath(); g.moveTo(xr - w * L, yy); g.lineTo(xr - 4, yy); g.stroke(); }
  g.fillStyle = '#FFFFFF'; g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, -h, w * 0.5, w * 0.07, 0, Math.PI, 0); g.stroke(); g.beginPath(); g.ellipse(0, -h, w * 0.5, w * 0.07, 0, 0, Math.PI); g.stroke();
  g.restore();
}
// top-pan (Roberval) balance: tilt > 0 = left side down; returns the two platform top centres
function balance(g, cx, py, span, tilt, f, jit) {
  const dy = tilt * 60, pw = span * 0.72, by = py + 70; softShadow(g, cx, by + 150, span * 0.95, 30, 0.3);
  /* base */ const bw = span * 1.25; g.fillStyle = BRASS2; poly(g, [[cx - bw / 2, by + 140], [cx + bw / 2, by + 140], [cx + bw / 2 - 30, by + 40], [cx - bw / 2 + 30, by + 40]]); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  g.fillStyle = BRASS1; g.fillRect(cx - bw / 2 + 40, by + 52, bw - 80, 18); g.fillStyle = BRASS3; g.fillRect(cx - bw / 2 + 10, by + 120, bw - 20, 14);
  /* dial + needle */ g.fillStyle = '#FFFDF6'; g.beginPath(); g.arc(cx, by + 40, 62, Math.PI, 0); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.strokeStyle = 'rgba(40,30,10,0.6)'; g.lineWidth = 3; for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.32; g.beginPath(); g.moveTo(cx + Math.cos(a) * 46, by + 40 + Math.sin(a) * 46); g.lineTo(cx + Math.cos(a) * 56, by + 40 + Math.sin(a) * 56); g.stroke(); }
  const na = -Math.PI / 2 + clamp(tilt, -1, 1) * 0.9; g.strokeStyle = RED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, by + 40); g.lineTo(cx + Math.cos(na) * 52, by + 40 + Math.sin(na) * 52); g.stroke(); g.fillStyle = OUTLINE; g.beginPath(); g.arc(cx, by + 40, 9, 0, 7); g.fill();
  const P = [[cx - span / 2, py + dy], [cx + span / 2, py - dy]];
  for (const [x, y] of P) { g.fillStyle = BRASS3; g.fillRect(x - 14, y, 28, by + 44 - y); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(x - 14, y, 28, by + 44 - y);
    g.fillStyle = '#C8CDD3'; g.beginPath(); g.ellipse(x, y + 8, pw / 2, 22, 0, 0, 7); g.fill(); g.fillStyle = '#F4F6F8'; g.beginPath(); g.ellipse(x, y, pw / 2, 20, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
  return P;
}
// six cups stacked as a pyramid (3-2-1) on a platform; k(i) = appear progress for cup i
function cupPyramid(g, x, y, cw, f, k = () => 1, face = null) {
  const pos = [[-1, 0], [0, 0], [1, 0], [-0.5, 1], [0.5, 1], [0, 2]], h = cw * 0.92;
  pos.forEach(([c, r], i) => { const a = k(i); if (a <= 0) return; const yy = y - r * (h + 8) - (1 - eo(clamp(a))) * 160; g.save(); g.globalAlpha *= clamp(a * 2); mcup(g, x + c * (cw + 10), yy, cw, f, { content: 'raw', leaves: 3, seed: 7 * i + 1, face: i === 5 ? face : null, sway: 0.03 }); g.restore(); });
}
// a stock pot with steam
function pot(g, x, y, w, f, steam = 1, heat = 0) {
  const h = w * 0.62; if (heat > 0) { for (let i = 0; i < 5; i++) { const fx = x - w * 0.3 + i * w * 0.15, fl = 30 + 18 * Math.sin(f * 0.5 + i * 2); g.save(); g.globalAlpha *= heat; g.fillStyle = i % 2 ? '#FF8A3D' : '#FFB347'; g.beginPath(); g.moveTo(fx - 22, y + 46); g.quadraticCurveTo(fx - 18, y + 46 - fl, fx, y + 46 - fl * 1.6); g.quadraticCurveTo(fx + 18, y + 46 - fl, fx + 22, y + 46); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3; g.stroke(); g.restore(); } }
  g.fillStyle = '#3A3F48'; g.fillRect(x - w * 0.62, y + 40, w * 1.24, 26); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.strokeRect(x - w * 0.62, y + 40, w * 1.24, 26);
  for (const sd of [-1, 1]) { g.fillStyle = '#5B6270'; g.beginPath(); g.roundRect(x + sd * w * 0.5 - (sd > 0 ? 0 : w * 0.14), y - h * 0.8, w * 0.14, 34, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); }
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, '#9AA3AF'); gr.addColorStop(0.35, '#F2F5F8'); gr.addColorStop(0.7, '#C3CAD3'); gr.addColorStop(1, '#7D8693'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y - h); g.lineTo(x + w / 2, y - h); g.lineTo(x + w * 0.47, y + 36); g.quadraticCurveTo(x, y + 52, x - w * 0.47, y + 36); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  for (let i = 0; i < 4; i++) { const q = rng(77 + i), t = ((f * 0.012 + q()) % 1); g.save(); g.globalAlpha *= steam * Math.sin(Math.PI * t) * 0.8; g.strokeStyle = '#FFFFFF'; g.lineWidth = 12; g.lineCap = 'round'; const sx = x - w * 0.3 + i * w * 0.2, sy = y - h - 30 - t * 260; g.beginPath(); g.moveTo(sx, sy + 60); g.bezierCurveTo(sx + 30, sy + 30, sx - 30, sy, sx + 10 * Math.sin(f * 0.08 + i), sy - 50); g.stroke(); g.restore(); }
}
const potRim = (g, x, y, w) => { const h = w * 0.62; g.fillStyle = '#2A2F38'; g.beginPath(); g.ellipse(x, y - h, w / 2, w * 0.08, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#E8EEF4'; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y - h, w / 2 - 6, w * 0.08 - 5, 0, Math.PI, 0); g.stroke(); };
function flame(g, x, y, sc, n, a) {
  /* a calorie flame badge with a whole number */
  if (a <= 0 || sc <= 0) return; g.save(); g.translate(x, y); g.scale(sc, sc); g.globalAlpha *= clamp(a * 1.5);
  g.fillStyle = '#FF8A3D'; g.strokeStyle = OUTLINE; g.lineWidth = 7; g.beginPath(); g.moveTo(0, -120); g.bezierCurveTo(70, -60, 110, 0, 95, 50); g.bezierCurveTo(80, 110, -80, 110, -95, 50); g.bezierCurveTo(-110, 0, -60, -50, 0, -120); g.fill(); g.stroke();
  g.fillStyle = '#FFD84D'; g.beginPath(); g.moveTo(0, -40); g.bezierCurveTo(40, 0, 60, 30, 50, 60); g.bezierCurveTo(40, 90, -40, 90, -50, 60); g.bezierCurveTo(-60, 30, -40, 0, 0, -40); g.fill();
  const s = String(n); text(g, s, 0, 62, `900 ${s.length > 2 ? 62 : 70}px NDisplay`, OUTLINE, 'center', 0, 'fig'); g.restore();
}
// leaf cross-section (cutaway): p = heat progress 0..1 (cells sag, air escapes, the section thins)
function cellSection(g, f, p, air, jit) {
  const x0 = 70, x1 = 1010, top0 = 840, bot = 1320, th = lerp(bot - top0, (bot - top0) * 0.5, eio(p)), top = bot - th, k = th / (bot - top0);
  /* cuticle + upper epidermis */
  const ep = (yy, hh, seed) => { const q = rng(seed); for (let x = x0; x < x1; x += 94) { const wv = 90 + q() * 6; g.fillStyle = mix('#E9FFD6', '#9FC48A', p); g.beginPath(); g.roundRect(x, yy, wv, hh, 16); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); } };
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x0 - 10, top - 10, x1 - x0 + 20, th + 20);
  ep(top, 44 * lerp(1, 0.8, p), 11);
  /* palisade: tall cells */
  const q = rng(21); const palH = 170 * k, pY = top + 48 * lerp(1, 0.8, p);
  for (let x = x0 + 4; x < x1 - 40; x += 64) { const wob = p * 6 * Math.sin(x * 0.07 + f * 0.1); const cw = 56 * lerp(1, 0.9, p); g.save(); g.translate(x + 28, pY + palH / 2); g.fillStyle = mix('#7ED957', '#3E7A2A', p); g.beginPath(); g.roundRect(-cw / 2, -palH / 2 + 4, cw + wob * 0.3, palH - 8, 24 * lerp(1, 0.6, p)); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
    g.fillStyle = mix('#3FA535', '#1E4A18', p); for (let c = 0; c < 4; c++) { g.beginPath(); g.ellipse(((c % 2) - 0.5) * cw * 0.42, -palH * 0.3 + c * palH * 0.2, 9, 6 * lerp(1, 0.7, p), 0.4, 0, 7); g.fill(); }
    const pr = 1 - seg(p, 0, 0.35); if (pr > 0.05) { g.strokeStyle = `rgba(255,255,255,${0.9 * pr})`; g.lineWidth = 4; g.lineCap = 'round'; for (const sd of [-1, 1]) { const ax = sd * (cw / 2 + 4); g.beginPath(); g.moveTo(ax, 0); g.lineTo(ax + sd * 14, 0); g.moveTo(ax + sd * 14, 0); g.lineTo(ax + sd * 8, -6); g.moveTo(ax + sd * 14, 0); g.lineTo(ax + sd * 8, 6); g.stroke(); } }
    g.restore(); }
  /* spongy layer: round cells with air spaces between them */
  const sY = pY + palH + 6, sH = (bot - 44 * lerp(1, 0.8, p)) - sY; const q2 = rng(31);
  const cells = []; for (let i = 0; i < 15; i++) cells.push([x0 + 40 + (i % 8) * 120 + (Math.floor(i / 8) ? 60 : 0) + (q2() - 0.5) * 20, sY + (Math.floor(i / 8) ? 0.7 : 0.28) * sH + (q2() - 0.5) * 10, 48 + q2() * 10]);
  cells.forEach(([cx, cy, r], i) => { const rr = r * lerp(1, 0.78, eio(p)); g.save(); g.translate(cx, cy); g.scale(1, lerp(1, 0.75, eio(p))); g.fillStyle = mix('#9BE070', '#477F31', p); g.beginPath(); for (let a = 0; a <= 24; a++) { const an = a / 24 * 6.283, w = 1 + p * 0.1 * Math.sin(an * 5 + i); g.lineTo(Math.cos(an) * rr * w, Math.sin(an) * rr * w); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); g.fillStyle = mix('#3FA535', '#1E4A18', p); g.beginPath(); g.arc(-rr * 0.3, -rr * 0.2, 7, 0, 7); g.arc(rr * 0.25, rr * 0.2, 6, 0, 7); g.fill(); g.restore(); });
  /* air pockets: bubbles that rise out as p grows */
  const q3 = rng(41); for (let i = 0; i < 12; i++) { const bx = x0 + 90 + q3() * (x1 - x0 - 180), by0 = sY + q3() * sH, r = 19 + q3() * 14, d = q3(); const t = clamp((air - d * 0.5) / 0.5), by = lerp(by0, top - 260 - d * 120, eio(t)); if (t >= 1) continue; g.save(); g.globalAlpha *= 1 - t * t; g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.arc(bx + Math.sin(f * 0.2 + i) * 8 * t, by, r, 0, 7); g.fill(); g.strokeStyle = '#4A6FA5'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(bx - r * 0.35, by - r * 0.35, r * 0.25, 0, 7); g.fill(); g.restore(); }
  ep(bot - 44 * lerp(1, 0.8, p), 44 * lerp(1, 0.8, p), 12);
}
