// ================= english-38 parts: kidney-bean characters, salt cubes (1 cube ~ 100 mg), a steel can with a plain label, brine stream, colander, tap and water, catch bowl, protein bars
// shared from english-37: arms, catch bowl, scale readout
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function cBowlBack(g, cx, cy, w) { const h = w * 0.14; g.fillStyle = '#E6EEF6'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#B9C9DA'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); }
function cBowlFront(g, cx, cy, w, col = '#3E7CC4') {
  const h = w * 0.14, d = w * 0.36; g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.6, '#EEF3F9'); gr.addColorStop(1, '#B8C6D8'); g.fillStyle = gr; g.fill(); g.clip();
  g.fillStyle = col; g.fillRect(cx - w / 2, cy + d * 0.42, w, d * 0.16); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(cx - w * 0.3, cy + d * 0.38, w * 0.05, d * 0.22, 0.3, 0, 7); g.fill();
}
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
// ---------------- kidney bean character: an arched oval with a hilum notch on the concave side (units of s = length)
const BEAN = { hi: '#EE6272', mid: '#A81D35', lo: '#560818', hil: '#F7E6D6' };
const BEAN_PTS = (() => { const out = []; for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; const x = 0.5 * Math.cos(a), y0 = 0.29 * Math.sin(a); const bend = 0.13 * (2 * x) ** 2 - 0.05; const notch = Math.sin(a) > 0 ? 0.075 * Math.exp(-((x / 0.17) ** 2)) * Math.sin(a) : 0; out.push([x, y0 + bend - notch]); } return out; })();
function beanFace(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0; g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = '#2A0410'; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.42, r * 0.5, 0, 0, 7); g.fill(); g.strokeStyle = '#FFD9CF'; g.lineWidth = Math.max(2, r * 0.18); g.stroke(); }
  else if (m > 0.6) { g.fillStyle = '#2A0410'; g.beginPath(); g.arc(x, y + r * 1.45, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 2.05, r * 0.42, r * 0.22, 0, 0, 7); g.fill(); g.strokeStyle = '#FFD9CF'; g.lineWidth = Math.max(2, r * 0.2); g.beginPath(); g.arc(x, y + r * 1.45, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.stroke(); }
  else { g.strokeStyle = '#FFD9CF'; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.4, r * (0.7 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,140,160,0.6)'; g.beginPath(); g.ellipse(x - r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
/* o: rot, flip, squish 0..1, a, noShadow, face {look, blink, mood}, arms [la, ra] (0 down .. 1 up), wet (water beads), plain (no face) */
function bean(g, x, y, s, o = {}) {
  const sq = o.squish ?? 0; g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.globalAlpha *= o.a ?? 1;
  if (!o.noShadow) softShadow(g, 0, s * 0.3, s * 0.42, s * 0.06, 0.2);
  g.scale((1 + 0.22 * sq) * (o.flip ? -1 : 1), 1 - 0.26 * sq);
  const lw = Math.max(2.2, s * 0.022);
  const path = () => { g.beginPath(); BEAN_PTS.forEach(([u, v], i) => (i ? g.lineTo(u * s, v * s) : g.moveTo(u * s, v * s))); g.closePath(); };
  path(); const gr = g.createRadialGradient(-s * 0.12, -s * 0.2, s * 0.03, 0, -s * 0.02, s * 0.6); gr.addColorStop(0, BEAN.hi); gr.addColorStop(0.5, BEAN.mid); gr.addColorStop(1, BEAN.lo); g.fillStyle = gr; g.fill();
  g.save(); path(); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = s * 0.045; g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 0.32, -s * 0.06); g.quadraticCurveTo(-s * 0.16, -s * 0.3, s * 0.12, -s * 0.31); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(s * 0.25, -s * 0.24, s * 0.04, s * 0.024, 0.4, 0, 7); g.fill(); g.restore();
  g.fillStyle = BEAN.hil; g.beginPath(); g.ellipse(0, s * 0.16, s * 0.055, s * 0.02, 0, 0, 7); g.fill();
  path(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  if (o.wet) { const q = rng(77 + (o.seed ?? 0)); for (let i = 0; i < 5; i++) { const u = (q() - 0.5) * s * 0.7, v = -s * 0.25 + q() * s * 0.25; g.fillStyle = 'rgba(220,244,255,0.9)'; g.beginPath(); g.ellipse(u, v, s * 0.025, s * 0.032, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(30,60,120,0.5)'; g.lineWidth = 1.5; g.stroke(); } }
  if (o.face && !o.plain) { g.save(); if (o.flip) g.scale(-1, 1); beanFace(g, 0, -s * 0.1, s * 0.072, o.face); g.restore(); }
  if (o.arms) { const [la, ra] = o.arms, aw = lw * 2.2; armAt(g, -s * 0.44, s * 0.0, -s * 0.62, -s * 0.3 * la + s * 0.08, aw); armAt(g, s * 0.44, s * 0.0, s * 0.62, -s * 0.3 * ra + s * 0.08, aw); }
  g.restore();
}
// ---------------- salt cube (white crystal, 3D top and side)
function saltCube(g, x, y, s, a = 1, rot = 0, glow = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(rot); if (glow > 0) softGlow(g, 0, 0, s * 1.5, '255,255,255', 0.7 * glow);
  const d = s * 0.28, h = s / 2;
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-h, -h); g.lineTo(-h + d, -h - d); g.lineTo(h + d, -h - d); g.lineTo(h, -h); g.closePath(); g.fill();
  g.fillStyle = '#AFC0D8'; g.beginPath(); g.moveTo(h, -h); g.lineTo(h + d, -h - d); g.lineTo(h + d, h - d); g.lineTo(h, h); g.closePath(); g.fill();
  const gr = g.createLinearGradient(0, -h, 0, h); gr.addColorStop(0, '#F8FBFF'); gr.addColorStop(1, '#D5E0F0'); g.fillStyle = gr; g.fillRect(-h, -h, s, s);
  g.strokeStyle = 'rgba(130,155,195,0.55)'; g.lineWidth = Math.max(1, s * 0.035); g.lineCap = 'round'; g.beginPath(); g.moveTo(-s * 0.3, -s * 0.12); g.lineTo(-s * 0.08, s * 0.24); g.moveTo(s * 0.04, -s * 0.3); g.lineTo(s * 0.3, -s * 0.02); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.055); g.lineJoin = 'round'; g.strokeRect(-h, -h, s, s);
  g.beginPath(); g.moveTo(-h, -h); g.lineTo(-h + d, -h - d); g.lineTo(h + d, -h - d); g.lineTo(h + d, h - d); g.lineTo(h, h); g.moveTo(h, -h); g.lineTo(h + d, -h - d); g.stroke();
  g.restore();
}
// ---------------- steel can, plain label (a bean icon, no brand). Local frame upright and centred; o.rot tilts (clockwise +). o.inner(top, ry) draws what peeks out of the open mouth.
function canLip(x, y, w, h, rot) { /* lowest world point of the open mouth (where brine leaves when tilted) */
  const ry = w * 0.17; let best = null; for (let k = 0; k < 64; k++) { const p = (k / 64) * Math.PI * 2, lx = (w / 2) * Math.cos(p), ly = -h / 2 + ry * Math.sin(p); const wx = x + lx * Math.cos(rot) - ly * Math.sin(rot), wy = y + lx * Math.sin(rot) + ly * Math.cos(rot); if (!best || wy > best[1]) best = [wx, wy]; } return best; }
function tinCan(g, x, y, w, h, o = {}) {
  const ry = w * 0.17, lw = Math.max(3, w * 0.017), top = -h / 2, bot = h / 2;
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.globalAlpha *= o.a ?? 1;
  // the lid, peeled back and standing behind the mouth (jagged edge); hidden while pouring
  if (!o.noLid) { g.save(); g.translate(w * 0.06, top - ry - w * 0.3); g.rotate(-0.18); const lg = g.createLinearGradient(-w / 2, 0, w / 2, 0); lg.addColorStop(0, '#8C96A3'); lg.addColorStop(0.45, '#F2F5F9'); lg.addColorStop(1, '#7A8491'); g.fillStyle = lg;
  g.beginPath(); for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI * 2, j = k % 2 ? 0.97 : 1; const px = Math.cos(a) * w * 0.46 * j, py = Math.sin(a) * w * 0.34 * j; k ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(60,70,85,0.45)'; g.lineWidth = lw * 0.7; g.beginPath(); g.ellipse(0, 0, w * 0.34, w * 0.25, 0, 0, 7); g.stroke(); g.restore(); }
  // body
  const body = () => { g.beginPath(); g.moveTo(-w / 2, top); g.lineTo(-w / 2, bot); g.ellipse(0, bot, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(w / 2, top); g.closePath(); };
  body(); const sg = g.createLinearGradient(-w / 2, 0, w / 2, 0); sg.addColorStop(0, '#6E7886'); sg.addColorStop(0.3, '#EEF2F7'); sg.addColorStop(0.62, '#B4BEC9'); sg.addColorStop(1, '#5C6573'); g.fillStyle = sg; g.fill();
  // label band between two front arcs
  const y1 = top + h * 0.15, y2 = bot - h * 0.12;
  g.save(); body(); g.clip(); g.beginPath(); g.moveTo(-w / 2, y1); g.ellipse(0, y1, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(w / 2, y2); g.ellipse(0, y2, w / 2, ry, 0, 0, Math.PI, false); g.closePath();
  g.fillStyle = '#FFF2DA'; g.fill(); g.clip();
  g.fillStyle = '#E0472F'; g.fillRect(-w, y1 + (y2 - y1) * 0.34, 2 * w, (y2 - y1) * 0.5);
  g.fillStyle = '#F6B73C'; g.fillRect(-w, y1 + (y2 - y1) * 0.3, 2 * w, (y2 - y1) * 0.05); g.fillRect(-w, y1 + (y2 - y1) * 0.85, 2 * w, (y2 - y1) * 0.05);
  bean(g, -w * 0.02, y1 + (y2 - y1) * 0.6 + ry * 0.6, w * 0.5, { noShadow: true, plain: true, rot: -0.15 });
  bean(g, w * 0.3, y1 + (y2 - y1) * 0.55 + ry * 0.5, w * 0.3, { noShadow: true, plain: true, rot: 0.5 });
  const sh = g.createLinearGradient(-w / 2, 0, w / 2, 0); sh.addColorStop(0, 'rgba(20,20,40,0.35)'); sh.addColorStop(0.28, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(20,20,40,0.38)'); g.fillStyle = sh; g.fillRect(-w, top - ry, 2 * w, h + 2 * ry);
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.8; g.beginPath(); g.ellipse(0, y1, w / 2, ry, 0, 0, Math.PI); g.stroke(); g.beginPath(); g.ellipse(0, y2, w / 2, ry, 0, 0, Math.PI); g.stroke();
  // ridges near the ends
  g.strokeStyle = 'rgba(40,48,60,0.45)'; g.lineWidth = lw * 0.6; for (const yy of [top + h * 0.05, top + h * 0.09, bot - h * 0.06]) { g.beginPath(); g.ellipse(0, yy, w / 2, ry, 0, 0.05, Math.PI - 0.05); g.stroke(); }
  body(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  // open mouth: dark inside, brine surface, then whatever peeks out, then the front lip
  g.fillStyle = '#3B2A22'; g.beginPath(); g.ellipse(0, top, w / 2, ry, 0, 0, 7); g.fill();
  g.fillStyle = '#E2B865'; g.beginPath(); g.ellipse(0, top + ry * 0.2, w * 0.44, ry * 0.7, 0, 0, 7); g.fill();
  if (o.inner) { g.save(); g.beginPath(); g.rect(-w * 3, top - h * 3, w * 6, h * 3); g.ellipse(0, top, w / 2, ry, 0, 0, 7); g.clip('nonzero'); o.inner(top, ry); g.restore(); }
  g.strokeStyle = '#E6EBF1'; g.lineWidth = lw * 2.2; g.beginPath(); g.ellipse(0, top, w / 2 - lw, ry - lw * 0.6, 0, 0, Math.PI); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, top, w / 2, ry, 0, 0, 7); g.stroke();
  g.restore();
}
// ---------------- brine: an arcing stream from (x0, y0) leaving along (dx, dy), landing at (x1, y1)
function arcPts(x0, y0, dx, dy, x1, y1, n = 28) {
  const L = Math.hypot(dx, dy); dx /= L; dy /= L; const G = 1; const ex = Math.abs(dx) < 0.08 ? 0.08 * Math.sign(dx || 1) : dx;
  const T = (x1 - x0) / ex; const drop = y1 - y0 - dy * T; const v = Math.sqrt(Math.max(1, (0.5 * G * T * T) / Math.max(20, drop)));
  return Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * T / v; return [x0 + ex * v * t, y0 + dy * v * t + 0.5 * G * t * t]; });
}
function brine(g, pts, wd, f, a = 1, col = '226,184,101') {
  if (a <= 0 || pts.length < 2) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  const wob = pts.map(([x, y], k) => [x + Math.sin(k * 0.9 - f * 0.5) * 3 * (k / pts.length), y]);
  poly(g, wob, false); g.strokeStyle = OUTLINE; g.lineWidth = wd + 8; g.stroke();
  poly(g, wob, false); g.strokeStyle = `rgba(${col},1)`; g.lineWidth = wd; g.stroke();
  g.setLineDash([26, 38]); g.lineDashOffset = -f * 7; poly(g, wob.map(([x, y]) => [x - wd * 0.18, y - wd * 0.12]), false); g.strokeStyle = 'rgba(255,250,232,0.85)'; g.lineWidth = wd * 0.22; g.stroke(); g.setLineDash([]);
  const [ex, ey] = wob[wob.length - 1]; const q = rng(Math.floor(f / 3)); for (let i = 0; i < 6; i++) { const an = -Math.PI * (0.15 + q() * 0.7), r = wd * (0.5 + q() * 1.3); g.fillStyle = `rgba(${col},0.95)`; g.beginPath(); g.arc(ex + Math.cos(an) * r, ey + Math.sin(an) * r * 0.7, 4 + q() * 6, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.stroke(); }
  g.restore();
}
const along = (pts, u) => { const t = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(t)), r = t - i; return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)]; };
// ---------------- colander (sunny yellow enamel, holes in rows) and its drips
function colBack(g, cx, cy, w) { const ry = w * 0.16; g.fillStyle = '#C98A10'; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.fill(); g.fillStyle = '#A86F06'; g.beginPath(); g.ellipse(cx, cy + 6, w / 2 - 16, ry - 10, 0, 0, 7); g.fill(); }
function colFront(g, cx, cy, w) {
  const ry = w * 0.16, d = w * 0.4;
  for (const sd of [-1, 1]) { g.strokeStyle = OUTLINE; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(cx + sd * (w / 2 + 12), cy + 4, 22, sd > 0 ? -1.3 : Math.PI - 1.7, sd > 0 ? 1.3 : Math.PI + 1.7); g.stroke(); g.strokeStyle = '#FFC93C'; g.lineWidth = 9; g.stroke(); }
  g.fillStyle = '#E8A817'; g.beginPath(); g.ellipse(cx, cy + d + 4, w * 0.2, w * 0.045, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFE58A'); gr.addColorStop(0.45, '#FFC93C'); gr.addColorStop(1, '#D18F0E'); g.fillStyle = gr; g.fill(); g.clip();
  g.fillStyle = '#6E4204'; for (let j = 0; j < 3; j++) { const v = 0.3 + 0.22 * j, n = 9 - j * 2; for (let i = 0; i < n; i++) { const u = -0.78 + (1.56 * i) / (n - 1); const xx = cx + u * (w / 2) * (1 - 0.3 * v), yy = cy + (ry + (d - ry) * v) * Math.sqrt(1 - u * u) * 0.96; g.beginPath(); g.ellipse(xx, yy, w * 0.016 * (1 - 0.35 * Math.abs(u)), w * 0.012, 0, 0, 7); g.fill(); } }
  g.restore();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(cx - w * 0.3, cy + d * 0.36, w * 0.04, d * 0.2, 0.35, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke();
  g.lineWidth = 12; g.strokeStyle = OUTLINE; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.stroke(); g.lineWidth = 6; g.strokeStyle = '#FFD860'; g.stroke();
}
function drips(g, cx, y, w, dist, f, a, col = '226,184,101', seed = 3) { if (a <= 0) return; const q = rng(seed); for (let i = 0; i < 9; i++) { const x = cx + (q() - 0.5) * w, t = (f * (0.045 + q() * 0.02) + q()) % 1, yy = y + t * dist; g.save(); g.globalAlpha *= a * (1 - t * 0.6); g.fillStyle = `rgba(${col},0.95)`; g.beginPath(); g.moveTo(x, yy - 16); g.quadraticCurveTo(x + 8, yy, x, yy + 7); g.quadraticCurveTo(x - 8, yy, x, yy - 16); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.stroke(); g.restore(); } }
// a dome of plain beans (no faces) inside a colander or bowl; n beans scattered under a parabola (no towers)
function beanDome(g, cx, cy, w, n, seed = 1, s = 70) { const q = rng(seed * 13 + 1), half = w * 0.36, top = w * 0.16, spots = []; for (let k = 0; k < n; k++) { const u = (q() * 2 - 1), lim = top * (1 - u * u); spots.push({ x: cx + u * half, y: cy + w * 0.04 - lim * Math.sqrt(q()), rot: (q() - 0.5) * 2.4, fl: q() < 0.5 }); } spots.sort((a, b) => a.y - b.y).forEach((p) => bean(g, p.x, p.y, s, { noShadow: true, plain: true, rot: p.rot, flip: p.fl })); }
// ---------------- catch bowl with brine
function brineBowl(g, cx, cy, w, lvl, f, cubes = [], col = '#3E7CC4') {
  cBowlBack(g, cx, cy, w); const h = w * 0.14;
  if (lvl > 0) { g.save(); g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.clip(); g.fillStyle = 'rgba(226,184,101,0.95)'; g.fillRect(cx - w, cy - h * 2 + (1 - lvl) * h * 2, w * 2, h * 4); g.strokeStyle = 'rgba(255,248,225,0.8)'; g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(cx + Math.sin(f * 0.07 + k) * 20, cy + 4, (w / 2 - 40) * (0.4 + 0.25 * k), (h - 14) * (0.4 + 0.25 * k), 0, 3.6, 5.8); g.stroke(); } g.restore(); }
  cubes.forEach((c) => saltCube(g, c[0], c[1] + Math.sin(f * 0.12 + c[0]) * 4, c[2], c[3] ?? 1, Math.sin(f * 0.05 + c[1]) * 0.15, c[4] ?? 0));
  cBowlFront(g, cx, cy, w, col);
}
// ---------------- tap: a chrome pipe coming in from the right; the spout points down at (x, y); turn 0..1 turns the cross handle
function tap(g, x, y, s, turn = 0) {
  const r = s * 0.16, py = y - s * 0.55; g.save(); g.lineCap = 'butt';
  const chrome = (x0, y0, x1, y1) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, '#6F7A88'); gr.addColorStop(0.35, '#F4F7FB'); gr.addColorStop(0.6, '#B7C1CD'); gr.addColorStop(1, '#5D6775'); return gr; };
  g.fillStyle = chrome(0, py - r, 0, py + r); g.beginPath(); g.roundRect(x - r, py - r, 1400, 2 * r, r); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.fillStyle = chrome(x - r, 0, x + r, 0); g.beginPath(); g.roundRect(x - r * 0.85, py, r * 1.7, y - py, [0, 0, 8, 8]); g.fill(); g.stroke();
  g.fillStyle = '#C9D2DD'; g.beginPath(); g.ellipse(x, y, r * 0.85, r * 0.3, 0, 0, 7); g.fill(); g.stroke();
  const hx = x + s * 0.75; g.fillStyle = chrome(hx - 14, 0, hx + 14, 0); g.fillRect(hx - 12, py - r - 40, 24, 40); g.strokeRect(hx - 12, py - r - 40, 24, 40);
  g.save(); g.translate(hx, py - r - 46); g.scale(Math.cos(turn * Math.PI * 0.5) * 0.7 + 0.3, 1); g.fillStyle = '#E2473A'; g.beginPath(); g.roundRect(-70, -16, 140, 32, 16); g.fill(); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.stroke(); g.restore();
  g.restore();
}
function water(g, x, y0, y1, wd, f, a) { if (a <= 0) return; g.save(); g.globalAlpha *= a; const L = (y1 - y0);
  g.fillStyle = 'rgba(190,232,255,0.88)'; g.beginPath(); g.moveTo(x - wd / 2, y0); for (let k = 0; k <= 12; k++) { const yy = y0 + (L * k) / 12; g.lineTo(x - wd / 2 - Math.sin(k + f * 0.6) * 3 - k * 0.8, yy); } for (let k = 12; k >= 0; k--) { const yy = y0 + (L * k) / 12; g.lineTo(x + wd / 2 + Math.sin(k * 1.3 + f * 0.5) * 3 + k * 0.8, yy); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(30,70,140,0.7)'; g.lineWidth = 3; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([30, 46]); g.lineDashOffset = -f * 14; g.beginPath(); g.moveTo(x - wd * 0.2, y0); g.lineTo(x - wd * 0.2, y1); g.stroke(); g.lineDashOffset = -f * 14 + 30; g.beginPath(); g.moveTo(x + wd * 0.18, y0); g.lineTo(x + wd * 0.18, y1); g.stroke(); g.setLineDash([]);
  const q = rng(Math.floor(f / 2) + 5); for (let i = 0; i < 9; i++) { const an = -Math.PI * (0.1 + q() * 0.8), r = 20 + q() * 70; g.fillStyle = 'rgba(214,242,255,0.95)'; g.beginPath(); g.arc(x + Math.cos(an) * r * 1.3, y1 + Math.sin(an) * r * 0.6, 4 + q() * 6, 0, 7); g.fill(); g.strokeStyle = 'rgba(30,70,140,0.6)'; g.lineWidth = 2; g.stroke(); }
  g.restore(); }
function bubbles(g, cx, cy, w, f, a, seed = 4) { if (a <= 0) return; for (let i = 0; i < 10; i++) { const q = rng(seed * 40 + i), t = (f * (0.02 + q() * 0.015) + q()) % 1; const x = cx + (q() - 0.5) * w, y = cy - t * 160; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t); g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.beginPath(); g.arc(x + Math.sin(f * 0.1 + i) * 8, y, 8 + q() * 14, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill(); g.restore(); } }
// ---------------- protein bar (orange gradient, dumbbell glyph); t 0..1 grows it from the base
function pBar(g, x, base, hh, bw, t) { if (t <= 0) return; const h = hh * eo(clamp(t)), y = base - h; const gr = g.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0); gr.addColorStop(0, '#FFB08A'); gr.addColorStop(0.5, '#F0663A'); gr.addColorStop(1, '#B8401C'); g.fillStyle = gr; g.beginPath(); g.roundRect(x - bw / 2, y, bw, h, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x - bw / 2 + 10, y + 8, 8, Math.max(0, h - 16));
  if (h > 60) { const cy = y + 34; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 18, cy); g.lineTo(x + 18, cy); g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(x - 28, cy - 12, 10, 24); g.fillRect(x + 18, cy - 12, 10, 24); } }
