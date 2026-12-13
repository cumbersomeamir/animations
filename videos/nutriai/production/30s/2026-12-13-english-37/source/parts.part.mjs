// ================= english-37 parts: oat flakes (thick rolled / thin instant), whole groats, roller press, oat bowls, gram blocks, a flavoured packet, sugar, stopwatch
const OAT = { top0: '#FFF6DC', top1: '#EDCB86', rim: '#C08F48', rimD: '#8C622C', speck: '#C69A58' };
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
// a lumpy oval outline in units of s (deterministic per seed)
function flakePts(seed, n = 26, ry = 0.36) { const q = rng(seed); const out = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const r = 1 + (q() - 0.5) * 0.1 + 0.045 * Math.sin(a * 3 + seed); out.push([Math.cos(a) * 0.5 * r, Math.sin(a) * ry * r]); } return out; }
const FLAKE_CACHE = {};
function flakeShape(seed, ry) { const k = seed + ':' + ry; return FLAKE_CACHE[k] || (FLAKE_CACHE[k] = flakePts(seed, 26, ry)); }
/* an oat flake character. th = rim thickness (fraction of s): rolled ~0.12, instant ~0.035. squish 0..1 = being pressed (wider, flatter). */
function flake(g, x, y, s, o = {}) {
  const th = o.th ?? 0.12, seed = o.seed ?? 3, sq = o.squish ?? 0, ry = o.ry ?? 0.36;
  const pts = flakeShape(seed, ry);
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); g.scale((o.sx ?? 1) * (1 + 0.28 * sq), (o.sy ?? 1) * (1 - 0.45 * sq)); g.globalAlpha *= o.a ?? 1;
  const lw = Math.max(2.5, s * 0.016), T = th * s * (1 - 0.6 * sq);
  if (!o.noShadow) softShadow(g, 0, T + s * 0.36, s * 0.46, s * 0.07, 0.22);
  const path = (dy) => { g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u * s, v * s + dy) : g.moveTo(u * s, v * s + dy))); g.closePath(); };
  // rim (the flake's thickness): stacked copies from the bottom up
  const steps = Math.max(2, Math.ceil(T / 4)); for (let k = steps; k >= 1; k--) { path((T * k) / steps); g.fillStyle = mix(OAT.rimD, OAT.rim, 1 - k / steps); g.fill(); }
  path(T); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  path(0); const gr = g.createLinearGradient(-s * 0.4, -s * 0.3, s * 0.35, s * 0.3); gr.addColorStop(0, OAT.top0); gr.addColorStop(1, OAT.top1); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  // side walls' outline at the left and right extremes
  g.beginPath(); g.moveTo(-s * 0.5 * 1.0, 0); g.lineTo(-s * 0.5, T); g.moveTo(s * 0.5, 0); g.lineTo(s * 0.5, T); g.stroke();
  // rolling ridges and bran specks
  g.save(); path(0); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = lw * 0.8; g.lineCap = 'round';
  for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(-s * 0.4, k * s * 0.075); g.quadraticCurveTo(0, k * s * 0.075 - s * 0.03, s * 0.4, k * s * 0.075 + s * 0.01); g.stroke(); }
  g.strokeStyle = 'rgba(160,110,50,0.25)'; for (let k = -2; k <= 1; k++) { g.beginPath(); g.moveTo(-s * 0.38, k * s * 0.075 + s * 0.035); g.quadraticCurveTo(0, k * s * 0.075 + s * 0.01, s * 0.38, k * s * 0.075 + s * 0.045); g.stroke(); }
  const q = rng(seed * 7 + 1); g.fillStyle = OAT.speck; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse((q() - 0.5) * s * 0.8, (q() - 0.5) * s * ry * 1.5, s * 0.012, s * 0.007, q() * 3, 0, 7); g.fill(); }
  g.restore();
  if (o.face) faceOn(g, (o.face.dx ?? 0) * s, (o.face.dy ?? 0.0) * s, s * 0.052, o.face);
  if (o.arms) { const [la, ra] = o.arms, aw = lw * 2.4; armAt(g, -s * 0.47, s * 0.02, -s * 0.66, s * 0.02 - s * 0.32 * la + s * 0.08, aw); armAt(g, s * 0.47, s * 0.02, s * 0.66, s * 0.02 - s * 0.32 * ra + s * 0.08, aw); }
  g.restore();
}
// small faceless flake for piles in bowls
function miniFlake(g, x, y, sz, rot, th, seed) { const pts = flakeShape(seed % 9, 0.34); g.save(); g.translate(x, y); g.rotate(rot); const T = th * sz;
  g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u * sz, v * sz + T) : g.moveTo(u * sz, v * sz + T))); g.closePath(); g.fillStyle = OAT.rim; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2.2; g.stroke();
  g.beginPath(); pts.forEach(([u, v], i) => (i ? g.lineTo(u * sz, v * sz) : g.moveTo(u * sz, v * sz))); g.closePath(); g.fillStyle = (seed % 3) ? OAT.top0 : OAT.top1; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-sz * 0.3, -sz * 0.04); g.lineTo(sz * 0.3, -sz * 0.06); g.stroke(); g.restore(); }
// a whole oat groat (kernel): spindle with a crease
function groat(g, x, y, s, rot, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= o.a ?? 1; const lw = Math.max(2.5, s * 0.02);
  softShadow(g, 0, s * 0.26, s * 0.4, s * 0.06, 0.2);
  g.beginPath(); g.moveTo(-s * 0.5, 0); g.bezierCurveTo(-s * 0.35, -s * 0.25, s * 0.35, -s * 0.25, s * 0.5, 0); g.bezierCurveTo(s * 0.35, s * 0.24, -s * 0.35, s * 0.24, -s * 0.5, 0); g.closePath();
  const gr = g.createLinearGradient(0, -s * 0.22, 0, s * 0.22); gr.addColorStop(0, '#F3D9A0'); gr.addColorStop(0.6, '#D9AE66'); gr.addColorStop(1, '#A87A3C'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(120,80,30,0.55)'; g.lineWidth = lw * 0.8; g.beginPath(); g.moveTo(-s * 0.42, s * 0.02); g.quadraticCurveTo(0, s * 0.09, s * 0.42, s * 0.02); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-s * 0.12, -s * 0.11, s * 0.16, s * 0.035, -0.08, 0, 7); g.fill();
  if (o.face) faceOn(g, 0, -s * 0.03, s * 0.05, o.face);
  g.restore();
}
// steel: a pair of rollers seen end-on (side by side); the nip between them is `gap` px wide
function rollerPair(g, cx, cy, r, gap, spin, o = {}) {
  const xs = [cx - r - gap / 2, cx + r + gap / 2];
  g.fillStyle = '#3B4452'; g.beginPath(); g.roundRect(xs[0] - r * 0.5, cy - r * 0.38, xs[1] - xs[0] + r, r * 0.76, r * 0.3); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  xs.forEach((x, i) => { const gr = g.createRadialGradient(x - r * 0.35, cy - r * 0.4, r * 0.1, x, cy, r); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.45, '#C9D2DC'); gr.addColorStop(1, '#6E7A88'); g.fillStyle = gr; g.beginPath(); g.arc(x, cy, r, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
    g.save(); g.translate(x, cy); g.rotate(i ? -spin : spin); g.strokeStyle = 'rgba(40,50,62,0.55)'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3); g.lineTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); g.stroke(); }
    g.fillStyle = '#4A5563'; g.beginPath(); g.arc(0, 0, r * 0.2, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); g.restore(); });
  if (o.glow) softGlow(g, cx, cy, r * 0.9, '255,240,200', 0.35 * o.glow);
}
// a big horizontal steel press roller with its yoke (hook / thumbnail): drawn across x0..x1 at centre y
function pressRoller(g, cx, cy, w, r, spin, o = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  // yoke: two posts rising from the axle ends to a crossbar
  g.fillStyle = '#4A5563'; g.strokeStyle = OUTLINE; g.lineWidth = 6;
  for (const x of [x0 - r * 0.12, x1 + r * 0.12]) { g.beginPath(); g.roundRect(x - 20, cy - r * 3.1, 40, r * 3.1, 14); g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(x0 - r * 0.12 - 30, cy - r * 3.3, w + r * 0.24 + 60, 46, 20); g.fill(); g.stroke();
  // the cylinder body
  g.save(); g.beginPath(); g.roundRect(x0, cy - r, w, 2 * r, r * 0.25); g.clip();
  const gr = g.createLinearGradient(0, cy - r, 0, cy + r); gr.addColorStop(0, '#7C8896'); gr.addColorStop(0.22, '#FFFFFF'); gr.addColorStop(0.5, '#C5CED8'); gr.addColorStop(1, '#58636F'); g.fillStyle = gr; g.fillRect(x0, cy - r, w, 2 * r);
  g.strokeStyle = 'rgba(40,50,62,0.28)'; g.lineWidth = 5; const per = 70; for (let k = -1; k < w / per + 1; k++) { g.beginPath(); g.moveTo(x0 + k * per + ((spin * r) % per + per) % per, cy - r); g.lineTo(x0 + k * per + ((spin * r) % per + per) % per, cy + r); g.stroke(); }
  g.restore(); g.beginPath(); g.roundRect(x0, cy - r, w, 2 * r, r * 0.25); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke();
  for (const x of [x0, x1]) { g.fillStyle = '#97A3B1'; g.beginPath(); g.ellipse(x, cy, r * 0.22, r * 0.96, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = '#3B4452'; g.beginPath(); g.arc(x, cy, r * 0.18, 0, 7); g.fill(); }
}
// ceramic bowl in two passes (back rim / front wall), with a mound of mini flakes between them
function cBowlBack(g, cx, cy, w) { const h = w * 0.14; g.fillStyle = '#E6EEF6'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#B9C9DA'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); }
function cBowlFront(g, cx, cy, w, col = '#3E7CC4') {
  const h = w * 0.14, d = w * 0.36; g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.6, '#EEF3F9'); gr.addColorStop(1, '#B8C6D8'); g.fillStyle = gr; g.fill(); g.clip();
  g.fillStyle = col; g.fillRect(cx - w / 2, cy + d * 0.42, w, d * 0.16); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(cx - w * 0.3, cy + d * 0.38, w * 0.05, d * 0.22, 0.3, 0, 7); g.fill();
}
/* a bowl of dry oats: kind 'R' = rolled (bigger, thicker flakes) or 'I' = instant (smaller, thinner pieces); fill 0..1 grows the mound */
function oatBowl(g, cx, cy, w, kind, fill = 1, seed = 1, col, inner = null) {
  cBowlBack(g, cx, cy, w);
  const n = Math.round((kind === 'R' ? 24 : 46) * fill), sz = kind === 'R' ? w * 0.17 : w * 0.11, th = kind === 'R' ? 0.13 : 0.05;
  /* a low dome: x spread over the bowl mouth, height capped by a parabola (no towers) */
  if (n > 0) { const q = rng(seed * 31 + 5), half = w * 0.38, top = w * 0.17, spots = [];
    for (let k = 0; k < n; k++) { const u = (q() * 2 - 1) * (1 - 0.08 * q()), lim = top * (1 - u * u); spots.push({ x: cx + u * half, y: cy + w * 0.05 - lim * Math.sqrt(q()), rot: (q() - 0.5) * 0.9, k }); }
    spots.sort((a, b) => a.y - b.y).forEach((p) => miniFlake(g, p.x, p.y, sz, p.rot, th, seed + p.k)); }
  if (inner) inner();
  cBowlFront(g, cx, cy, w, col);
}
// gram blocks (1 block = 1 g; the top block is cut to the fraction). kind 'P' protein (orange, dumbbell glyph) or 'F' fibre (green, strand glyph)
function gramBlocks(g, x, base, val, kind, f, f0, step = 5, bw = 92, bh = 46) {
  const n = Math.floor(val + 1e-6), frac = val - n, cols = kind === 'P' ? ['#FFB08A', '#F0663A', '#B8401C'] : ['#BDF08F', '#5DBB3A', '#2E7D1E'];
  for (let i = 0; i <= n; i++) { const hh = i < n ? bh : bh * frac; if (hh < 2) continue; const t = seg(f, f0 + i * step - 6, f0 + i * step + 6); if (t <= 0) continue;
    const yTop = base - i * bh - hh, dy = lerp(-420, 0, bounce(t)), [sx, sy] = squash(t);
    g.save(); g.translate(x, yTop + hh + dy); g.scale(sx, sy); g.translate(-x, -(yTop + hh));
    const gr = g.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0); gr.addColorStop(0, cols[0]); gr.addColorStop(0.5, cols[1]); gr.addColorStop(1, cols[2]); g.fillStyle = gr; g.beginPath(); g.roundRect(x - bw / 2, yTop, bw, hh, Math.min(10, hh / 2)); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x - bw / 2 + 8, yTop + 5, bw - 16, Math.min(6, hh * 0.2));
    if (i < n) { const cy = yTop + hh / 2 + 2; g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 5; g.lineCap = 'round';
      if (kind === 'P') { g.beginPath(); g.moveTo(x - 16, cy); g.lineTo(x + 16, cy); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(x - 24, cy - 10, 8, 20); g.fillRect(x + 16, cy - 10, 8, 20); }
      else { g.beginPath(); for (let k = 0; k <= 12; k++) { const xx = x - 26 + k * (52 / 12), yy = cy + Math.sin(k * 1.1 + i) * 6; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } }
    g.restore(); }
}
// a flavoured instant-oat packet: kraft paper, crimped top, a maple-leaf mark; open 0..1 tears the top strip away
function mapleLeaf(g, x, y, s, col) { const P = [[0, -1], [0.18, -0.55], [0.5, -0.7], [0.4, -0.3], [0.85, -0.25], [0.55, 0.05], [0.7, 0.35], [0.12, 0.25], [0.08, 0.75], [-0.08, 0.75], [-0.12, 0.25], [-0.7, 0.35], [-0.55, 0.05], [-0.85, -0.25], [-0.4, -0.3], [-0.5, -0.7], [-0.18, -0.55]];
  g.fillStyle = col; g.beginPath(); P.forEach(([u, v], i) => (i ? g.lineTo(x + u * s, y + v * s) : g.moveTo(x + u * s, y + v * s))); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke(); }
function packet(g, x, y, s, o = {}) {
  const w = s * 0.66, h = s, open = o.open ?? 0, lw = Math.max(3, s * 0.014);
  g.save(); g.translate(x, y); g.rotate(o.tilt ?? 0);
  const body = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2 + s * 0.08); g.lineTo(w / 2, -h / 2 + s * 0.08); g.lineTo(w / 2 - s * 0.02, h / 2); g.lineTo(-w / 2 + s * 0.02, h / 2); g.closePath(); };
  body(); const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#F9C562'); gr.addColorStop(0.55, '#E9A23A'); gr.addColorStop(1, '#C27A22'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke();
  g.fillStyle = '#FFF4DE'; g.beginPath(); g.roundRect(-w * 0.36, -h * 0.12, w * 0.72, h * 0.5, 18); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.8; g.stroke();
  mapleLeaf(g, 0, h * 0.11, s * 0.14, '#D9452B');
  // brown-sugar swirl band
  g.strokeStyle = '#8A4B12'; g.lineWidth = lw * 1.2; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k <= 20; k++) { const xx = -w * 0.4 + k * (w * 0.8 / 20), yy = h * 0.43 + Math.sin(k * 0.9) * 6; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  if (o.face) faceOn(g, 0, -h * 0.25, s * 0.04, o.face);
  // crimped top strip (tears off when open)
  g.save(); if (open > 0) { const cy0 = -h / 2 + s * 0.04; g.translate(eo(open) * w * 0.95, cy0 - eo(open) * s * 0.16); g.rotate(0.7 * eo(open)); g.translate(0, -cy0); g.globalAlpha *= 1 - seg(open, 0.45, 1); }
  g.fillStyle = '#D18E2E'; g.beginPath(); g.moveTo(-w / 2, -h / 2 + s * 0.08); for (let k = 0; k <= 12; k++) g.lineTo(-w / 2 + k * (w / 12), -h / 2 + (k % 2 ? 0 : s * 0.025)); g.lineTo(w / 2, -h / 2 + s * 0.08); g.closePath(); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.stroke(); g.restore();
  if (open > 0.3) { g.fillStyle = '#3A1F0A'; g.beginPath(); g.ellipse(0, -h / 2 + s * 0.08, w * 0.46, s * 0.03, 0, 0, 7); g.fill(); }
  g.restore();
}
// sugar: a granular white mound (height grows with amt 0..1) and a falling stream of grains
function sugarHeap(g, x, y, w, amt, f, seed = 5) { if (amt <= 0.01) return; const hh = w * 0.42 * Math.sqrt(amt), ww = w * (0.45 + 0.55 * Math.sqrt(amt));
  g.beginPath(); g.moveTo(x - ww / 2, y); g.quadraticCurveTo(x - ww * 0.18, y - hh * 1.15, x, y - hh); g.quadraticCurveTo(x + ww * 0.18, y - hh * 1.15, x + ww / 2, y); g.closePath();
  const gr = g.createLinearGradient(0, y - hh, 0, y); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#E7E0D6'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
  const q = rng(seed); g.fillStyle = 'rgba(120,110,100,0.35)'; for (let i = 0; i < 26 * amt + 4; i++) { const u = q() - 0.5, v = q(); g.fillRect(x + u * ww * 0.8, y - v * hh * (1 - Math.abs(u) * 1.4), 4, 4); }
  for (let i = 0; i < 3; i++) sparkle(g, x + (q() - 0.5) * ww * 0.6, y - q() * hh, 8, 0.6 * Math.abs(Math.sin(f * 0.2 + i))); }
function sugarStream(g, x0, y0, x1, y1, a, f, seed = 9) { if (a <= 0) return; const q = rng(seed); for (let i = 0; i < 40; i++) { const t = (f * 0.06 + q()) % 1, sp = q(); const x = lerp(x0, x1, t) + (sp - 0.5) * 30 * t, y = lerp(y0, y1, t * t); g.fillStyle = `rgba(255,255,255,${a})`; g.fillRect(x, y, 6, 6); g.strokeStyle = `rgba(34,8,30,${0.6 * a})`; g.lineWidth = 1.5; g.strokeRect(x, y, 6, 6); } }
// stopwatch: t 0..1 sweeps the hand once around; sweep arc in orange
function stopwatch(g, x, y, r, t, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot ?? 0); softShadow(g, 0, r * 1.1, r * 0.8, r * 0.12, 0.2);
  g.fillStyle = '#4A5563'; g.beginPath(); g.roundRect(-r * 0.2, -r * 1.3, r * 0.4, r * 0.3, 8); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.roundRect(-r * 0.12, -r * 1.12, r * 0.24, r * 0.2, 4); g.fill(); g.stroke();
  g.fillStyle = '#F2F5F8'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(0, 0, r * 0.86, 0, 7); g.fill();
  if (t > 0) { g.fillStyle = 'rgba(255,140,60,0.5)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(t, 1)); g.closePath(); g.fill(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72); g.lineTo(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84); g.stroke(); }
  const ha = -Math.PI / 2 + Math.PI * 2 * t; g.strokeStyle = '#D92D20'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(ha) * r * 0.7, Math.sin(ha) * r * 0.7); g.stroke();
  g.fillStyle = OUTLINE; g.beginPath(); g.arc(0, 0, r * 0.08, 0, 7); g.fill();
  if (o.face) faceOn(g, 0, r * 0.32, r * 0.09, o.face);
  g.restore();
}
function steamPuffs(g, x, y, w, f, a, seed = 3, rise = 240) { if (a <= 0) return; for (let i = 0; i < 5; i++) { const q = rng(seed * 50 + i), t = (f * 0.014 + q()) % 1; g.save(); g.globalAlpha *= a * Math.sin(Math.PI * t) * 0.85; g.strokeStyle = '#FFFFFF'; g.lineWidth = 14; g.lineCap = 'round'; const sx = x - w * 0.36 + i * w * 0.18, sy = y - 20 - t * rise; g.beginPath(); g.moveTo(sx, sy + 60); g.bezierCurveTo(sx + 30, sy + 30, sx - 30, sy, sx + 12 * Math.sin(f * 0.08 + i), sy - 50); g.stroke(); g.restore(); } }
// a soft steam cloud (puffy circles) for the steaming step
function steamCloud(g, x, y, w, a, f, seed = 4) { if (a <= 0) return; const q = rng(seed); g.save(); g.globalAlpha *= a; for (let i = 0; i < 9; i++) { const u = (q() - 0.5) * w, v = (q() - 0.5) * w * 0.35, r = w * (0.12 + q() * 0.1) * (1 + 0.06 * Math.sin(f * 0.15 + i)); g.fillStyle = 'rgba(255,255,255,0.86)'; g.strokeStyle = 'rgba(120,60,20,0.28)'; g.lineWidth = 4; g.beginPath(); g.arc(x + u, y + v - Math.sin(f * 0.05 + i) * 6, r, 0, 7); g.fill(); g.stroke(); } g.restore(); }
// readout on a drawScale display with a decimal (drawScale itself prints whole grams)
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
