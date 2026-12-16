// ================= english-40 parts: banana slice ("coin") characters in 3/4 view, a mashed-banana blob character, a whole banana, a fork,
// coral bowls, a glass measuring cup (slices with air gaps vs packed mash), banana chips; shared from english-37..39: arms, scale readout
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
const blinkAt = (f, p, o = 0) => ((f + o) % p > p - 5 ? 1 : 0);

// ---------------- face for the banana characters (eyes + mouth + cheeks); mood < -0.2 = worried "o", > 0.6 = open grin
function bFace(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0, ink = '#3A1E06'; g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.45, r * 0.58, 0, 0, 7); g.fill(); }
  else if (m > 0.6) { g.fillStyle = ink; g.beginPath(); g.arc(x, y + r * 1.4, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 1.95, r * 0.42, r * 0.2, 0, 0, 7); g.fill(); }
  else { g.strokeStyle = ink; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.3, r * (0.65 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,120,110,0.5)'; g.beginPath(); g.ellipse(x - r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
// ---------------- banana slice (coin), 3/4 view. (x, y) = centre of the top face, r = horizontal radius.
/* o: a, rot, face {look, blink, mood} (null = plain), arms [la, ra] (0 down .. 1 up), squish [sx, sy], noShadow, seed */
function coin(g, x, y, r, o = {}) {
  const A = o.a ?? 1; if (A <= 0 || r < 2) return; const ry = r * 0.52, th = r * 0.3, lw = Math.max(2, r * 0.035), seed = o.seed ?? 3;
  g.save(); g.globalAlpha *= clamp(A); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  if (o.squish) { const [sx, sy] = o.squish; g.translate(0, ry + th); g.scale(sx, sy); g.translate(0, -(ry + th)); }
  if (!o.noShadow) softShadow(g, 0, ry + th + 4, r * 1.05, r * 0.16, 0.26);
  // side band (peel-side flesh), front half dropped by th
  g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, Math.PI); g.lineTo(-r, th); g.ellipse(0, th, r, ry, 0, Math.PI, 0, true); g.closePath();
  const sg = g.createLinearGradient(0, 0, 0, ry + th); sg.addColorStop(0, '#F5DB8C'); sg.addColorStop(1, '#CFA44A'); g.fillStyle = sg; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  // top face: cream flesh, a faint inner ring, the three-part seed star with tiny dark seeds
  const tg = g.createRadialGradient(-r * 0.2, -ry * 0.3, r * 0.05, 0, 0, r * 1.05); tg.addColorStop(0, '#FFF8D8'); tg.addColorStop(0.7, '#FCE7A6'); tg.addColorStop(1, '#F1D07A'); g.fillStyle = tg; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(214,180,96,0.7)'; g.lineWidth = Math.max(1.2, r * 0.025); g.beginPath(); g.ellipse(0, 0, r * 0.8, ry * 0.8, 0, 0, 7); g.stroke();
  const sy0 = o.face ? -ry * 0.42 : 0, ss = r * (o.face ? 0.2 : 0.28);
  g.fillStyle = 'rgba(205,170,92,0.85)'; for (let k = 0; k < 3; k++) { const an = -Math.PI / 2 + k * 2.094; g.beginPath(); g.ellipse(Math.cos(an) * ss * 0.55, sy0 + Math.sin(an) * ss * 0.55 * 0.52, ss * 0.55, ss * 0.2, an, 0, 7); g.fill(); }
  g.fillStyle = '#5A3A14'; for (let k = 0; k < 6; k++) { const an = k * 1.047 + seed; g.beginPath(); g.arc(Math.cos(an) * ss * 0.75, sy0 + Math.sin(an) * ss * 0.75 * 0.52, Math.max(1, r * 0.028), 0, 7); g.fill(); }
  softGlow(g, -r * 0.35, -ry * 0.35, r * 0.4, '255,255,255', 0.35);
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.stroke();
  if (o.arms) { const lwA = Math.max(4, r * 0.06), L = r * 0.5, ay = ry * 0.3 + th * 0.5;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = s * r * 0.97, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) bFace(g, 0, ry * 0.12, Math.max(4, r * 0.12), o.face);
  g.restore();
}
// ---------------- mashed banana blob character: lumpy cream mound with fork-tine grooves and seed flecks. (x, y) = base centre, w = width
/* o: a, h (height factor), face, arms, squish, noShadow, seed, wob (0..1 wobble of the outline) */
function mashBlob(g, x, y, w, o = {}) {
  const A = o.a ?? 1; if (A <= 0 || w < 4) return; const h = w * 0.5 * (o.h ?? 1), seed = o.seed ?? 9, q0 = rng(seed), k = [q0() * 6, q0() * 6, q0() * 6], wob = o.wob ?? 0, lw = Math.max(2.5, w * 0.012);
  g.save(); g.globalAlpha *= clamp(A); const GA = g.globalAlpha; g.translate(x, y);
  if (o.squish) { const [sx, sy] = o.squish; g.scale(sx, sy); }
  if (!o.noShadow) softShadow(g, 0, 4, w * 0.56, w * 0.07, 0.28);
  const pts = []; const by = w * 0.1;
  for (let i = 0; i <= 60; i++) { const t = Math.PI + (i / 60) * Math.PI, rn = 1 + 0.05 * Math.sin(5 * t + k[0] + wob * 2) + 0.035 * Math.sin(9 * t + k[1]) + 0.02 * Math.sin(15 * t + k[2]); pts.push([Math.cos(t) * w / 2 * rn, Math.sin(t) * h * rn]); }
  for (let i = 0; i <= 24; i++) { const t = (i / 24) * Math.PI; pts.push([Math.cos(t) * w / 2, Math.sin(t) * by]); }
  const gr = g.createLinearGradient(0, -h, 0, by); gr.addColorStop(0, '#FFF6D2'); gr.addColorStop(0.6, '#F7E2A0'); gr.addColorStop(1, '#DDBE6C'); g.fillStyle = gr; poly(g, pts); g.fill();
  g.save(); poly(g, pts); g.clip(); const q = rng(seed + 50);
  for (let i = 0; i < 26; i++) { const px = (q() - 0.5) * w * 0.9, py = -q() * h * 0.9, rr = w * (0.03 + q() * 0.04); g.fillStyle = q() < 0.5 ? 'rgba(255,253,236,0.75)' : 'rgba(214,176,92,0.45)'; g.beginPath(); g.ellipse(px, py, rr, rr * 0.6, q() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(190,150,70,0.6)'; g.lineWidth = Math.max(2, w * 0.012); g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const ox = -w * 0.32 + i * w * 0.07; g.beginPath(); g.moveTo(ox, -h * 0.82); g.quadraticCurveTo(ox + w * 0.05, -h * 0.6, ox + w * 0.02, -h * 0.4); g.stroke(); }
  for (let i = 0; i < 4; i++) { const ox = w * 0.14 + i * w * 0.06; g.beginPath(); g.moveTo(ox, -h * 0.75); g.quadraticCurveTo(ox + w * 0.04, -h * 0.55, ox + w * 0.06, -h * 0.35); g.stroke(); }
  g.fillStyle = '#5A3A14'; for (let i = 0; i < 18; i++) { const px = (q() - 0.5) * w * 0.85, py = -q() * h * 0.85; g.globalAlpha = GA * (0.5 + 0.5 * q()); g.beginPath(); g.arc(px, py, Math.max(1, w * 0.006), 0, 7); g.fill(); } g.globalAlpha = GA;
  softGlow(g, -w * 0.18, -h * 0.7, w * 0.2, '255,255,255', 0.4);
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; poly(g, pts); g.stroke();
  if (o.arms) { const lwA = Math.max(4, w * 0.022), L = w * 0.22, ay = -h * 0.3;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = s * w * 0.46, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) bFace(g, 0, -h * 0.5, Math.max(5, w * 0.055), o.face);
  g.restore();
}
// ---------------- whole banana: a curved crescent, peel yellow, brown tips. (x, y) = centre, L = length
function banana(g, x, y, L, rot = 0, o = {}) {
  const A = o.a ?? 1; if (A <= 0) return; g.save(); g.globalAlpha *= clamp(A); g.translate(x, y); g.rotate(rot);
  const T = L * 0.17, bend = L * 0.2, P = (u, side) => { const px = (u - 0.5) * L, py = -bend * (1 - Math.pow(2 * u - 1, 2)), wdt = T * Math.pow(Math.sin(Math.PI * u), 0.6); return [px, py + side * wdt * 0.5 + bend * 0.5]; };
  const top = Array.from({ length: 41 }, (_, i) => P(0.04 + 0.92 * i / 40, -1)), bot = Array.from({ length: 41 }, (_, i) => P(0.96 - 0.92 * i / 40, 1));
  const gr = g.createLinearGradient(0, -bend, 0, bend * 0.6 + T); gr.addColorStop(0, '#FFE873'); gr.addColorStop(0.55, '#FFD42E'); gr.addColorStop(1, '#D9A40F'); g.fillStyle = gr; poly(g, [...top, ...bot]); g.fill();
  g.strokeStyle = 'rgba(176,128,10,0.75)'; g.lineWidth = Math.max(1.5, L * 0.01); poly(g, Array.from({ length: 30 }, (_, i) => P(0.1 + 0.8 * i / 29, 0.25)), false); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.55)'; poly(g, [...Array.from({ length: 20 }, (_, i) => P(0.2 + 0.5 * i / 19, -0.62)), ...Array.from({ length: 20 }, (_, i) => P(0.7 - 0.5 * i / 19, -0.35))]); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, L * 0.016); g.lineJoin = 'round'; poly(g, [...top, ...bot]); g.stroke();
  const [sx, sy] = P(0.04, 0), [tx, ty] = P(0.96, 0);
  g.fillStyle = '#6B4A1F'; g.beginPath(); g.ellipse(tx, ty, L * 0.025, L * 0.03, 0, 0, 7); g.fill(); g.stroke();
  g.save(); g.translate(sx, sy); g.rotate(-0.5); g.fillStyle = '#8A7A2A'; g.beginPath(); g.roundRect(-L * 0.08, -L * 0.022, L * 0.09, L * 0.044, L * 0.012); g.fill(); g.stroke(); g.restore();
  if (o.face) bFace(g, 0, bend * 0.15, Math.max(4, L * 0.035), o.face);
  g.restore();
}
// ---------------- fork: (x, y) = tine tips; rot turns it about the tips (0 = tines pointing straight down, handle up)
function fork(g, x, y, s, rot = 0, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.rotate(rot);
  const tw = s * 0.26, tl = s * 0.32, gr = g.createLinearGradient(-tw, 0, tw, 0); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(0.5, '#D6DEE6'); gr.addColorStop(1, '#8D9AA8');
  g.fillStyle = gr; g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, s * 0.018); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-tw / 2, -tl); for (let k = 0; k < 4; k++) { const x0 = -tw / 2 + k * tw / 3.4, x1 = x0 + tw * 0.13; g.lineTo(x0, -s * 0.02); g.quadraticCurveTo((x0 + x1) / 2, s * 0.02, x1, -s * 0.02); g.lineTo(x1, -tl * 0.55); if (k < 3) { const x2 = -tw / 2 + (k + 1) * tw / 3.4; g.quadraticCurveTo((x1 + x2) / 2, -tl * 0.62, x2, -tl * 0.55); } }
  g.lineTo(tw / 2, -tl); g.quadraticCurveTo(tw * 0.45, -tl - s * 0.12, tw * 0.13, -tl - s * 0.2); g.lineTo(tw * 0.2, -s * 1.12); g.quadraticCurveTo(tw * 0.36, -s * 1.32, 0, -s * 1.42); g.quadraticCurveTo(-tw * 0.36, -s * 1.32, -tw * 0.2, -s * 1.12); g.lineTo(-tw * 0.13, -tl - s * 0.2); g.quadraticCurveTo(-tw * 0.45, -tl - s * 0.12, -tw / 2, -tl); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = Math.max(2, s * 0.012); g.beginPath(); g.moveTo(-tw * 0.02, -tl - s * 0.24); g.lineTo(-tw * 0.02, -s * 1.1); g.stroke();
  g.restore();
}
// ---------------- coral bowl (3/4 view): back (inside) and front (outside wall); (cx, cy) = rim centre, w = rim width
function dishBack(g, cx, cy, w) { const h = w * 0.13; g.fillStyle = '#FFE6D8'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.fillStyle = '#F6BCA4'; g.beginPath(); g.ellipse(cx, cy + 4, w / 2 - 14, h - 8, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, Math.PI, Math.PI * 2); g.stroke(); }
function dishFront(g, cx, cy, w, shadow = true) {
  const h = w * 0.13, d = w * 0.33; if (shadow) softShadow(g, cx, cy + d + 8, w * 0.42, w * 0.05, 0.3);
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, '#FFC3A6'); gr.addColorStop(0.55, '#FF8F66'); gr.addColorStop(1, '#D9573A'); g.fillStyle = gr; g.fill(); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(cx - w * 0.28, cy + d * 0.45, w * 0.05, d * 0.28, 0.3, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.stroke(); /* front half only: the back rim is drawn behind the contents */
}
// slices piled in a bowl (deterministic heap); n coins, faces on the listed indices
function slicePile(g, cx, cy, w, n, f, o = {}) {
  const q = rng(o.seed ?? 21), r = o.r ?? w * 0.12, A = o.a ?? 1, spots = [];
  const rows = [[0.0, 0.62], [-0.55, 0.42], [-1.05, 0.22]]; let i = 0;
  for (const [dy, span] of rows) { const c = Math.max(1, Math.round((w * span * 2) / (r * 1.75))); for (let k = 0; k < c && i < n; k++, i++) spots.push({ x: cx + (c === 1 ? 0 : -w * span + (k / (c - 1)) * w * span * 2) + (q() - 0.5) * r * 0.4, y: cy + dy * r + (q() - 0.5) * r * 0.2, rot: (q() - 0.5) * 0.5, k: i }); }
  spots.sort((a, b) => a.y - b.y).forEach((s) => { const fc = (o.faces ?? []).indexOf(s.k); const drop = o.drop ? o.drop(s.k) : 0; if (drop < 0) return;
    coin(g, s.x, s.y - drop, r, { a: A, rot: s.rot, seed: s.k, noShadow: true, face: fc >= 0 ? { look: [Math.sin(f * 0.05 + s.k) * 0.5, -0.4], blink: blinkAt(f, 71 + s.k * 7, s.k * 11), mood: (o.mood ?? 0.5) } : null }); });
}
// ---------------- glass measuring cup (3/4 view): (cx, base) = bottom centre, w = width, h = height. Contents are drawn between back and front.
function cupBack(g, cx, base, w, h) {
  const ry = w * 0.14, top = base - h; softShadow(g, cx, base + 6, w * 0.62, w * 0.07, 0.25);
  g.fillStyle = 'rgba(225,250,255,0.42)'; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, Math.PI, 0); g.lineTo(cx + w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(34,8,30,0.45)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0); g.stroke();
}
function cupClip(g, cx, base, w, h) { const ry = w * 0.14, top = base - h; g.beginPath(); g.ellipse(cx, top, w / 2 - 6, ry - 3, 0, Math.PI, 0); g.lineTo(cx + w / 2 - 6, base); g.ellipse(cx, base, w / 2 - 6, ry - 3, 0, 0, Math.PI); g.closePath(); }
function cupFront(g, cx, base, w, h, o = {}) {
  const ry = w * 0.14, top = base - h;
  g.save(); g.fillStyle = 'rgba(235,252,255,0.14)'; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.ellipse(cx, top, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - w * 0.4, top + ry + 10, w * 0.05, h - ry - 26); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(cx - w * 0.31, top + ry + 16, w * 0.02, h - ry - 40);
  // measure marks on the right side, the top mark labelled "1 CUP"
  g.strokeStyle = '#E2463B'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = 0; k < 4; k++) { const my = top + ry + 8 + k * (h - ry - 20) / 4, L = k === 0 ? w * 0.2 : w * 0.11; g.beginPath(); g.moveTo(cx + w * 0.38 - L, my); g.lineTo(cx + w * 0.38, my); g.stroke(); }
  if (o.mark !== false) text(g, '1 CUP', cx + w * 0.18, top + ry + 2, `900 ${Math.round(w * 0.1)}px NDisplay`, '#E2463B', 'center', 0, 'fig');
  // handle on the left
  g.lineCap = 'round'; for (const [st, lw] of [[OUTLINE, w * 0.11], ['rgba(232,250,255,0.95)', w * 0.06]]) { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.moveTo(cx - w / 2, top + h * 0.2); g.bezierCurveTo(cx - w * 0.85, top + h * 0.2, cx - w * 0.85, top + h * 0.72, cx - w / 2, top + h * 0.72); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.stroke();
  g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke(); g.restore();
}
// slices in the cup: three per row, tilted, with air gaps between them; fill = 0..1 how many have dropped in
const CUPS = (() => { const q = rng(404), out = []; for (let row = 0; row < 5; row++) for (let k = 0; k < 3; k++) out.push({ u: (k - 1) * 0.3 + (row % 2 ? 0.08 : -0.04) + (q() - 0.5) * 0.06, v: row, rot: (q() - 0.5) * 1.3, k: row * 3 + k }); return out; })();
function cupSlices(g, cx, base, w, h, f, t, faces = []) {
  const r = w * 0.15, rowH = (h - w * 0.1) / 5.2;
  g.save(); cupClip(g, cx, base, w, h); g.clip();
  CUPS.forEach((s) => { const d = seg(t, s.k / 15 * 0.85, s.k / 15 * 0.85 + 0.15); if (d <= 0) return; const y1 = base - r * 0.55 - s.v * rowH, y = lerp(base - h - 140, y1, eo(d)) + (d >= 1 ? Math.sin(f * 0.12 + s.k) * 1.5 : 0); const fi = faces.indexOf(s.k);
    coin(g, cx + s.u * w, y, r, { rot: s.rot, seed: s.k, noShadow: true, face: fi >= 0 ? { look: [0.3 * Math.sin(f * 0.06 + s.k), -0.5], blink: blinkAt(f, 67 + s.k, s.k * 9), mood: 0.5 } : null }); });
  g.restore();
}
// packed mash in the cup up to level 0..1; a face on the front near the top
function cupMash(g, cx, base, w, h, f, lvl, face = null) {
  if (lvl <= 0) return; const ry = w * 0.14, top = base - h, sy = lerp(base, top + 4, lvl);
  g.save(); cupClip(g, cx, base, w, h); g.clip();
  const gr = g.createLinearGradient(0, sy, 0, base); gr.addColorStop(0, '#FFF3C8'); gr.addColorStop(1, '#E2C273'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx - w, base + ry); g.lineTo(cx - w, sy);
  for (let i = 0; i <= 20; i++) { const xx = cx - w / 2 + (i / 20) * w; g.lineTo(xx, sy + Math.sin(i * 1.7 + f * 0.05) * 5 + ry * 0.3 * Math.sin(Math.PI * i / 20)); } g.lineTo(cx + w, sy); g.lineTo(cx + w, base + ry); g.closePath(); g.fill();
  const q = rng(515); for (let i = 0; i < 30; i++) { const px = cx + (q() - 0.5) * w * 0.9, py = lerp(sy + 14, base, q()); g.fillStyle = q() < 0.5 ? 'rgba(255,252,232,0.7)' : 'rgba(200,160,80,0.4)'; g.beginPath(); g.ellipse(px, py, w * 0.04, w * 0.022, q() * 3, 0, 7); g.fill(); }
  g.fillStyle = '#5A3A14'; for (let i = 0; i < 16; i++) { const px = cx + (q() - 0.5) * w * 0.85, py = lerp(sy + 10, base, q()); g.beginPath(); g.arc(px, py, 2, 0, 7); g.fill(); }
  g.fillStyle = '#FFF6D6'; g.beginPath(); g.ellipse(cx, sy + ry * 0.3, w / 2 - 6, ry * 0.7, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(190,150,70,0.6)'; g.lineWidth = 3; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx - w * 0.25 + k * w * 0.12, sy + ry * 0.1); g.lineTo(cx - w * 0.2 + k * w * 0.12, sy + ry * 0.6); g.stroke(); }
  g.restore();
  if (face) bFace(g, cx, sy + ry + w * 0.12, Math.max(5, w * 0.07), face);
}
// white chip with a small banana icon and a value ("≈ 1.3")
function bananaChip(g, cx, cy, s, a, px = 58) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 1.5); const sc = 0.7 + 0.3 * back(clamp(a)); g.translate(cx, cy); g.scale(sc, sc); g.font = `900 ${px}px NDisplay`;
  const tw = g.measureText(s).width, iw = px * 1.25, w = tw + iw + px * 0.9, hh = px * 1.25; g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(-w / 2, -hh * 0.63, w, hh, hh * 0.33); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 6; g.stroke();
  banana(g, -w / 2 + px * 0.35 + iw / 2, -px * 0.12, iw, -0.35); text(g, s, -w / 2 + px * 0.55 + iw + tw / 2, px * 0.18, `900 ${px}px NDisplay`, INK, 'center', 0, 'fig'); g.restore();
}
// mash splat specks (fly out when the fork presses)
function splat(g, x, y, t, n, spread, seed) { if (t <= 0 || t >= 1) return; const q = rng(seed); for (let i = 0; i < n; i++) { const an = -Math.PI * (0.1 + 0.8 * q()), sp = spread * (0.5 + 0.5 * q()), px = x + Math.cos(an) * sp * eo(t), py = y + Math.sin(an) * sp * eo(t) + 200 * t * t, rr = 6 + q() * 10;
  g.save(); g.globalAlpha *= 1 - t; g.fillStyle = '#FBEAB0'; g.strokeStyle = OUTLINE; g.lineWidth = 2; g.beginPath(); g.ellipse(px, py, rr, rr * 0.75, q() * 3, 0, 7); g.fill(); g.stroke(); g.restore(); } }
