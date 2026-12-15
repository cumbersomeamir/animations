// ================= english-39 parts: ground-beef patty characters (raw -> pan-broiled), a cast-iron skillet with a drippings pool, fat drops, steam puffs,
// a foam meat tray with a plain label (no brand), kcal blocks (1 block = 10 kcal), a plate, dashed size outline, arrows, protein bars
// shared from english-37/38: arms, scale readout, protein bar
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
function pBar(g, x, base, hh, bw, t) { if (t <= 0) return; const h = hh * eo(clamp(t)), y = base - h; const gr = g.createLinearGradient(x - bw / 2, 0, x + bw / 2, 0); gr.addColorStop(0, '#FFB08A'); gr.addColorStop(0.5, '#F0663A'); gr.addColorStop(1, '#B8401C'); g.fillStyle = gr; g.beginPath(); g.roundRect(x - bw / 2, y, bw, h, 14); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x - bw / 2 + 10, y + 8, 8, Math.max(0, h - 16));
  if (h > 60) { const cy = y + 34; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 18, cy); g.lineTo(x + 18, cy); g.stroke(); g.fillStyle = '#FFFFFF'; g.fillRect(x - 28, cy - 12, 10, 24); g.fillRect(x + 18, cy - 12, 10, 24); } }

// ---------------- ground-beef patty character, 3/4 view. (x, y) = centre of the top face; w = diameter; o.cook 0 (raw) .. 1 (pan-broiled)
const RAWC = { top: '#F08890', top2: '#C9485A', side: '#C2485A', side2: '#80202F', fleck: '#FFE9EA', strand: '#A62E46' };
const CKC = { top: '#A0603A', top2: '#5C2C17', side: '#86472A', side2: '#3E1D0E', fleck: '#D49A6A', strand: '#43200F' };
const rimFn = (seed) => { const q = rng(seed), k = [q() * 6, q() * 6, q() * 6]; return (a) => 1 + 0.025 * Math.sin(5 * a + k[0]) + 0.018 * Math.sin(9 * a + k[1]) + 0.012 * Math.sin(14 * a + k[2]); };
function pattyFace(g, x, y, r, o, c) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0, ink = mix('#3A0710', '#2A0D04', c), lip = mix('#FFD5D8', '#FFD9B8', c); g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.5, r * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = lip; g.lineWidth = Math.max(2, r * 0.18); g.stroke(); }
  else if (m > 0.6) { g.fillStyle = ink; g.beginPath(); g.arc(x, y + r * 1.4, r * 0.95, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.45, r * 0.22, 0, 0, 7); g.fill(); g.strokeStyle = lip; g.lineWidth = Math.max(2, r * 0.18); g.beginPath(); g.arc(x, y + r * 1.4, r * 0.95, 0.1, Math.PI - 0.1); g.closePath(); g.stroke(); }
  else { g.strokeStyle = lip; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.35, r * (0.7 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,120,140,0.55)'; g.beginPath(); g.ellipse(x - r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.5, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
/* o: cook, a, seed, noShadow, face {look, blink, mood} (null = plain), arms [la, ra] (0 down .. 1 up), sizzle 0..1, f (frame for sizzle), squish [sx, sy] */
function patty(g, x, y, w, o = {}) {
  const c = clamp(o.cook ?? 0), A = o.a ?? 1; if (A <= 0 || w < 4) return;
  const ry = w * 0.2, th = w * lerp(0.14, 0.18, c), rim = rimFn(o.seed ?? 7), col = (k) => mix(RAWC[k], CKC[k], c), lw = Math.max(3, w * 0.011);
  const P = (a0, a1, n = 64, dy = 0) => Array.from({ length: n + 1 }, (_, k) => { const t = a0 + (a1 - a0) * (k / n), r = rim(t); return [x + Math.cos(t) * w / 2 * r, y + dy + Math.sin(t) * ry * r]; });
  g.save(); g.globalAlpha *= clamp(A); const GA = g.globalAlpha; /* inherited alpha (scene fades) */
  if (o.squish) { const [sx, sy] = o.squish; g.translate(x, y + ry + th); g.scale(sx, sy); g.translate(-x, -(y + ry + th)); }
  if (!o.noShadow) softShadow(g, x, y + ry + th + 4, w * 0.54, w * 0.075, 0.3);
  // side band (front half of the rim dropped by th)
  const front = P(0, Math.PI), band = [...front, ...front.slice().reverse().map(([px, py]) => [px, py + th])];
  const sg = g.createLinearGradient(0, y, 0, y + ry + th); sg.addColorStop(0, col('side')); sg.addColorStop(1, col('side2')); g.fillStyle = sg; poly(g, band); g.fill();
  // band texture: crumbly ground-meat bumps
  g.save(); poly(g, band); g.clip(); const qb = rng((o.seed ?? 7) + 40);
  for (let i = 0; i < 40; i++) { const t = qb() * Math.PI, bx = x + Math.cos(t) * w / 2 * 0.98, by = y + Math.sin(t) * ry + qb() * th; g.fillStyle = qb() < 0.5 ? col('strand') : 'rgba(255,255,255,0.12)'; g.beginPath(); g.ellipse(bx, by, w * 0.012 + qb() * w * 0.01, w * 0.008, qb() * 3, 0, 7); g.fill(); }
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; poly(g, band); g.stroke();
  // top face
  const top = P(0, Math.PI * 2); const tg = g.createRadialGradient(x - w * 0.12, y - ry * 0.3, w * 0.05, x, y, w * 0.6); tg.addColorStop(0, col('top')); tg.addColorStop(1, col('top2')); g.fillStyle = tg; poly(g, top); g.fill();
  g.save(); poly(g, top); g.clip(); const q = rng(o.seed ?? 7);
  for (let i = 0; i < 70; i++) { const a = q() * 6.283, rr = Math.sqrt(q()) * 0.92, px = x + Math.cos(a) * w / 2 * rr, py = y + Math.sin(a) * ry * rr, L = w * (0.018 + q() * 0.02), an = q() * 6.283;
    g.strokeStyle = col('strand'); g.lineWidth = Math.max(1.5, w * 0.008); g.lineCap = 'round'; g.beginPath(); g.arc(px, py, L, an, an + 2.2); g.stroke(); }
  for (let i = 0; i < 34; i++) { const a = q() * 6.283, rr = Math.sqrt(q()) * 0.9, px = x + Math.cos(a) * w / 2 * rr, py = y + Math.sin(a) * ry * rr; g.fillStyle = col('fleck'); g.globalAlpha = GA * lerp(0.9, 0.6, c); g.beginPath(); g.ellipse(px, py, w * (0.008 + q() * 0.014), w * (0.005 + q() * 0.008), q() * 3, 0, 7); g.fill(); }
  g.globalAlpha = GA;
  if (c > 0) { g.strokeStyle = `rgba(40,14,4,${0.45 * c})`; g.lineWidth = w * 0.05; poly(g, P(0, Math.PI * 2, 64)); g.stroke(); } /* seared rim */
  softGlow(g, x - w * 0.16, y - ry * 0.35, w * 0.22, '255,255,255', lerp(0.3, 0.16, c));
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; poly(g, top); g.stroke();
  // sizzle: bubbles and spits around the base
  const sz = o.sizzle ?? 0;
  if (sz > 0) { const f = o.f ?? 0, qs = rng(77 + (o.seed ?? 0));
    for (let i = 0; i < 22; i++) { const t = qs() * Math.PI, ph = (f * (0.18 + qs() * 0.2) + qs() * 6) % 1, bx = x + Math.cos(t) * w / 2 * (1.0 + 0.04 * qs()), by = y + th + Math.sin(t) * ry * 1.02;
      g.save(); g.globalAlpha *= sz * (1 - ph); g.strokeStyle = '#FFF6E0'; g.lineWidth = Math.max(1.5, w * 0.006); g.beginPath(); g.arc(bx, by - ph * w * 0.05, w * (0.008 + 0.012 * ph), 0, 7); g.stroke(); g.restore(); }
    for (let i = 0; i < 6; i++) { const ph = (f * 0.07 + i / 6) % 1, sx0 = x + (qs() - 0.5) * w * 1.1, sy0 = y + ry * 0.6; g.save(); g.globalAlpha *= sz * (1 - ph); g.fillStyle = '#FFE7A8'; g.beginPath(); g.arc(sx0 + (qs() - 0.5) * 40 * ph, sy0 - ph * w * 0.28 + ph * ph * w * 0.2, w * 0.008, 0, 7); g.fill(); g.restore(); } }
  // arms and face
  if (o.arms) { const lwA = Math.max(5, w * 0.02), L = w * 0.22, ay = y + ry * 0.55 + th * 0.45;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = x + s * w * 0.49, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) pattyFace(g, x, y + ry - w * 0.01, Math.max(6, w * 0.05), o.face, c); /* eyes straddle the front edge, mouth on the band */
  g.restore();
}
// dashed ghost of a bigger (raw) patty around a smaller one
function sizeGhost(g, x, y, w, a, f = 0) {
  if (a <= 0) return; const ry = w * 0.2, th = w * 0.14; g.save(); g.globalAlpha *= clamp(a); g.setLineDash([22, 16]); g.lineDashOffset = -f * 1.5; g.lineWidth = 7; g.lineCap = 'round';
  for (const [st, lw2] of [[OUTLINE, 12], ['#FFFFFF', 6]]) { g.strokeStyle = st; g.lineWidth = lw2; g.beginPath(); g.ellipse(x, y, w / 2, ry, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(x, y + th, w / 2, ry, 0, 0, Math.PI); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y + th); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + th); g.stroke(); }
  g.restore();
}
// ---------------- cast-iron skillet (3/4 view), (cx, cy) = centre of the rim; pool = drippings level 0..1
function skilletBack(g, cx, cy, w, o = {}) {
  const ry = w * 0.27, d = w * 0.075;
  if (o.handle !== false) { g.save(); g.translate(cx + w * 0.46, cy - ry * 0.12); g.rotate(-0.14); const L = w * 0.5, Hh = w * 0.08; const gr = g.createLinearGradient(0, -Hh / 2, 0, Hh / 2); gr.addColorStop(0, '#55555E'); gr.addColorStop(1, '#141418'); g.fillStyle = gr; g.beginPath(); g.roundRect(0, -Hh / 2, L, Hh, Hh / 2); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke(); g.fillStyle = '#08080A'; g.beginPath(); g.ellipse(L - Hh * 0.95, 0, Hh * 0.3, Hh * 0.2, 0, 0, 7); g.fill(); g.restore(); }
  softShadow(g, cx, cy + ry + d + 14, w * 0.56, w * 0.07, 0.4);
  g.fillStyle = '#18181C'; g.beginPath(); g.ellipse(cx, cy + d, w / 2 * 0.95, ry * 0.95, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.lineTo(cx + w / 2, cy); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.fillStyle = '#34343C'; g.fill();
  const ig = g.createRadialGradient(cx - w * 0.1, cy - ry * 0.2, w * 0.05, cx, cy + d * 0.3, w * 0.5); ig.addColorStop(0, '#55555F'); ig.addColorStop(1, '#1E1E24'); g.fillStyle = ig; g.beginPath(); g.ellipse(cx, cy + d * 0.35, w / 2 * 0.9, ry * 0.84, 0, 0, 7); g.fill();
  const pool = clamp(o.pool ?? 0);
  if (pool > 0) { const f = o.f ?? 0, pr = w / 2 * lerp(0.35, 0.86, pool), pry = ry * lerp(0.3, 0.78, pool);
    g.save(); g.beginPath(); g.ellipse(cx, cy + d * 0.45, pr, pry, 0, 0, 7); g.clip();
    const pg = g.createRadialGradient(cx, cy + d * 0.45, 10, cx, cy + d * 0.45, pr); pg.addColorStop(0, 'rgba(214,150,62,0.92)'); pg.addColorStop(1, 'rgba(140,82,30,0.9)'); g.fillStyle = pg; g.fillRect(cx - pr, cy - pry, 2 * pr, 2 * pry + d);
    const q = rng(311); for (let i = 0; i < 26; i++) { const a = q() * 6.283, rr = Math.sqrt(q()), gx = cx + Math.cos(a) * pr * rr, gy = cy + d * 0.45 + Math.sin(a) * pry * rr; g.fillStyle = `rgba(255,226,140,${0.5 + 0.4 * Math.sin(f * 0.15 + i)})`; g.beginPath(); g.ellipse(gx, gy, 6 + q() * 12, 3 + q() * 5, 0, 0, 7); g.fill(); }
    g.restore(); g.strokeStyle = 'rgba(90,50,18,0.9)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy + d * 0.45, pr, pry, 0, 0, 7); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, Math.PI, 0); g.stroke();
}
function skilletFront(g, cx, cy, w) {
  const ry = w * 0.27, d = w * 0.075; g.lineCap = 'round';
  g.strokeStyle = '#2B2B32'; g.lineWidth = w * 0.035; g.beginPath(); g.ellipse(cx, cy, w / 2 * 0.985, ry * 0.97, 0, 0.02, Math.PI - 0.02); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy - 4, w / 2 * 0.97, ry * 0.95, 0, 0.5, 1.4); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = 6; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.stroke();
  g.beginPath(); g.ellipse(cx, cy + d, w / 2 * 0.95, ry * 0.95, 0, 0.05, Math.PI - 0.05); g.stroke(); g.beginPath(); g.moveTo(cx - w / 2, cy); g.lineTo(cx - w / 2 * 0.95, cy + d); g.moveTo(cx + w / 2, cy); g.lineTo(cx + w / 2 * 0.95, cy + d); g.stroke();
}
// ---------------- fat drop (golden), optional tiny face
function fatDrop(g, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r < 1) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(o.rot ?? 0);
  g.beginPath(); g.moveTo(0, -r * 1.75); g.bezierCurveTo(r * 0.45, -r * 0.95, r, -r * 0.25, r, r * 0.25); g.arc(0, r * 0.25, r, 0, Math.PI); g.bezierCurveTo(-r, -r * 0.25, -r * 0.45, -r * 0.95, 0, -r * 1.75); g.closePath();
  const gr = g.createRadialGradient(-r * 0.3, -r * 0.1, r * 0.1, 0, r * 0.2, r * 1.4); gr.addColorStop(0, '#FFF6CC'); gr.addColorStop(0.5, '#FFD25E'); gr.addColorStop(1, '#D68A1C'); g.fillStyle = gr; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, r * 0.13); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.1, r * 0.15, r * 0.3, 0.4, 0, 7); g.fill();
  if (o.face) { eyes(g, 0, r * 0.3, r * 0.2, o.face.look ?? [0, 0.3], o.face.blink ?? 0, Math.max(0, o.face.mood ?? 0)); if ((o.face.mood ?? 0) > 0.3) { g.strokeStyle = OUTLINE; g.lineWidth = Math.max(1.5, r * 0.1); g.beginPath(); g.arc(0, r * 0.6, r * 0.22, 0.3, Math.PI - 0.3); g.stroke(); } }
  g.restore();
}
// ---------------- steam puff: soft white cloud (t = age 0..1 -> grows and fades)
function steamPuff(g, x, y, s, a) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); for (const [dx, dy, r] of [[-0.35, 0.1, 0.42], [0.3, 0.12, 0.38], [0, -0.15, 0.5], [0.05, 0.25, 0.36]]) { const gr = g.createRadialGradient(x + dx * s, y + dy * s - r * s * 0.3, 2, x + dx * s, y + dy * s, r * s); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.7, 'rgba(240,244,250,0.75)'); gr.addColorStop(1, 'rgba(230,236,245,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); } g.restore(); }
// ---------------- foam meat tray (3/4 view) with plastic film and a plain sticker ("1/4 lb", "RAW"), no brand
function trayBack(g, cx, cy, w) {
  const h = w * 0.36, d = w * 0.08; softShadow(g, cx, cy + h / 2 + d + 6, w * 0.56, w * 0.06, 0.25);
  g.fillStyle = '#C9D4DE'; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2 + d, w, h, w * 0.09); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#F6F9FC'; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, w * 0.09); g.fill(); g.stroke();
  g.fillStyle = '#E0E9F1'; g.beginPath(); g.roundRect(cx - w * 0.43, cy - h * 0.36, w * 0.86, h * 0.72, w * 0.06); g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(34,8,30,0.5)'; g.stroke();
}
function trayFront(g, cx, cy, w, a = 1, sticker = true) {
  const h = w * 0.36; if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a);
  g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2 - w * 0.05, w, h + w * 0.05, w * 0.09); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - w * 0.38, cy - h * 0.1); g.lineTo(cx - w * 0.2, cy - h * 0.42); g.moveTo(cx - w * 0.3, cy + h * 0.12); g.lineTo(cx - w * 0.1, cy - h * 0.3); g.stroke();
  if (sticker) { const sx = cx + w * 0.24, sy = cy + h * 0.2; g.save(); g.translate(sx, sy); g.rotate(-0.06); g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w * 0.17, -w * 0.085, w * 0.34, w * 0.17, 10); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#E2463B'; g.fillRect(-w * 0.17 + 2, -w * 0.085 + 2, w * 0.34 - 4, w * 0.045); text(g, '¼ lb', 0, w * 0.06, `900 ${Math.round(w * 0.085)}px NDisplay`, INK, 'center', 0, 'fig'); g.restore(); }
  g.restore();
}
// ---------------- kcal block (1 block = 10 kcal): warm rounded square with a white flame
function kcalBlock(g, x, y, s, a = 1, glow = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); if (glow > 0) softGlow(g, 0, 0, s * 1.3, '255,220,120', 0.7 * glow);
  const gr = g.createLinearGradient(0, -s / 2, 0, s / 2); gr.addColorStop(0, '#FFD35C'); gr.addColorStop(1, '#F47C26'); g.fillStyle = gr; g.beginPath(); g.roundRect(-s / 2, -s / 2, s, s, s * 0.2); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.07); g.stroke();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(0, -s * 0.3); g.bezierCurveTo(s * 0.22, -s * 0.08, s * 0.2, s * 0.24, 0, s * 0.28); g.bezierCurveTo(-s * 0.2, s * 0.24, -s * 0.2, s * 0.02, -s * 0.06, -s * 0.06); g.bezierCurveTo(-s * 0.02, s * 0.06, s * 0.04, s * 0.04, 0, -s * 0.3); g.fill();
  g.restore();
}
// ---------------- plate and arrow
function plate(g, cx, cy, w) { const ry = w * 0.24; softShadow(g, cx, cy + ry * 0.4, w * 0.52, ry * 0.7, 0.22); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.fillStyle = '#EEF1F4'; g.beginPath(); g.ellipse(cx, cy + 4, w * 0.34, ry * 0.62, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(34,8,30,0.35)'; g.lineWidth = 3; g.stroke(); }
function arrowCurve(g, x0, y0, x1, y1, bend, t, col = '#FFFFFF') {
  if (t <= 0) return; const mx = (x0 + x1) / 2 + bend[0], my = (y0 + y1) / 2 + bend[1], n = 40, m = Math.max(2, Math.round(n * clamp(t)));
  const pt = (u) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1];
  const pts = Array.from({ length: m + 1 }, (_, k) => pt((k / n)));
  g.lineCap = 'round'; g.lineJoin = 'round'; for (const [st, lw] of [[OUTLINE, 22], [col, 12]]) { g.strokeStyle = st; g.lineWidth = lw; poly(g, pts, false); g.stroke(); }
  const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2], an = Math.atan2(ey - py, ex - px);
  for (const [st, s] of [[OUTLINE, 44], [col, 32]]) { g.fillStyle = st; g.beginPath(); g.moveTo(ex + Math.cos(an) * s * 0.6, ey + Math.sin(an) * s * 0.6); g.lineTo(ex + Math.cos(an + 2.4) * s, ey + Math.sin(an + 2.4) * s); g.lineTo(ex + Math.cos(an - 2.4) * s, ey + Math.sin(an - 2.4) * s); g.closePath(); g.fill(); }
}
