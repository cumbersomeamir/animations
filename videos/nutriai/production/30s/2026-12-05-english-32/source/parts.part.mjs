// ---------------- soybean / tofu / fibre / protein parts (original drawings)
const SOY = '#F4D47C', SOY_D = '#B9892F', SOY_L = '#FFF3C4', HIL = '#7A4A1E', TOFU_T = '#F1E9D2', TOFU_S = '#D7C8A2', FIB = '#62C04A', FIB_D = '#2E7D2C', PROT = '#B07CFF', PROT_D = '#6A3DC8', MILK = '#FFF9EC', CLOTH = '#F3ECDA', CLOTH_D = '#CDBF9E', OKA = '#E9D7A2';
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function soyM(g, x, y, s, rot, f, o = {}) {
  /* a soybean character: plump oval, brown hilum seam on the upper rim; o.arms [l, r] 0 (down) .. 1 (up) */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  if (o.glow) softGlow(g, 0, 0, s * 1.7, '255,230,150', 0.45 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd * s * 0.92, s * 0.1, sd * s * (o.reach ?? 1.45), lerp(s * 0.55, -s * 0.75, o.arms[i]), s * 0.09));
  g.fillStyle = SOY_D; g.beginPath(); g.ellipse(0, s * 0.08, s, s * 0.8, 0, 0, 7); g.fill();
  const gr = g.createRadialGradient(-s * 0.35, -s * 0.35, s * 0.05, 0, 0, s * 1.1); gr.addColorStop(0, SOY_L); gr.addColorStop(0.55, SOY); gr.addColorStop(1, '#D9A945'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, s, s * 0.8, 0, 0, 7); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.06); g.stroke();
  g.fillStyle = HIL; g.beginPath(); g.ellipse(s * 0.05, -s * 0.6, s * 0.3, s * 0.075, 0.04, 0, 7); g.fill(); g.fillStyle = '#D2AE72'; g.beginPath(); g.ellipse(s * 0.05, -s * 0.6, s * 0.21, s * 0.026, 0.04, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(-s * 0.45, -s * 0.28, s * 0.22, s * 0.1, -0.5, 0, 7); g.fill();
  if (o.face !== false) faceOn(g, 0, s * 0.06, s * 0.13, o);
  g.restore();
}
function tofuM(g, x, y, s, rot, f, o = {}) {
  /* a firm-tofu block character: cream front face with tiny pores, lit top, shaded side; o.arms */
  g.save(); g.translate(x, y); g.rotate(rot); if (o.sx) g.scale(o.sx, o.sy ?? 1);
  const w = s, h = s * 0.8, dx = s * 0.26, dy = -s * 0.2;
  if (o.glow) softGlow(g, dx / 2, 0, s * 1.2, '255,250,225', 0.5 * o.glow);
  if (o.arms) [-1, 1].forEach((sd, i) => armAt(g, sd > 0 ? w / 2 + dx * 0.5 : -w / 2, s * 0.08, sd > 0 ? w / 2 + dx * 0.5 + s * 0.3 : -w / 2 - s * 0.3, lerp(s * 0.42, -s * 0.5, o.arms[i]), s * 0.055));
  poly(g, [[-w / 2, -h / 2], [-w / 2 + dx, -h / 2 + dy], [w / 2 + dx, -h / 2 + dy], [w / 2, -h / 2]]); g.fillStyle = TOFU_T; g.fill();
  poly(g, [[w / 2, -h / 2], [w / 2 + dx, -h / 2 + dy], [w / 2 + dx, h / 2 + dy], [w / 2, h / 2]]); const sg = g.createLinearGradient(w / 2, 0, w / 2 + dx, 0); sg.addColorStop(0, TOFU_S); sg.addColorStop(1, '#BFAE84'); g.fillStyle = sg; g.fill();
  const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#F0E7CF'); g.fillStyle = gr; g.fillRect(-w / 2, -h / 2, w, h);
  const q = rng(77); g.fillStyle = 'rgba(176,152,100,0.32)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.ellipse((q() - 0.5) * w * 0.88, (q() - 0.5) * h * 0.86, s * 0.012 + q() * s * 0.01, s * 0.008, 0, 0, 7); g.fill(); }
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2.5, s * 0.028); g.lineJoin = 'round'; g.strokeRect(-w / 2, -h / 2, w, h);
  poly(g, [[-w / 2, -h / 2], [-w / 2 + dx, -h / 2 + dy], [w / 2 + dx, -h / 2 + dy], [w / 2 + dx, h / 2 + dy], [w / 2, h / 2]], false); g.stroke(); g.beginPath(); g.moveTo(w / 2, -h / 2); g.lineTo(w / 2 + dx, -h / 2 + dy); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.roundRect(-w / 2 + s * 0.07, -h / 2 + s * 0.07, w * 0.28, s * 0.045, s * 0.02); g.fill();
  if (o.face !== false) faceOn(g, 0, s * 0.02, s * 0.075, o);
  g.restore();
}
function rope(g, x, y, len, ang, f, o = {}) {
  /* a braided green fibre rope (straight, gently swaying; 1 rope = 1 g where stated); o.t reveal; o.w width */
  const t = clamp(o.t ?? 1); if (t <= 0) return; const w = o.w ?? 34, L = Math.max(2, len * t);
  g.save(); g.translate(x, y); g.rotate(ang + Math.sin(f * 0.07 + (o.seed ?? 0)) * 0.025); if (o.glow) { g.save(); g.shadowColor = 'rgba(190,255,120,0.9)'; g.shadowBlur = 30 * o.glow; g.strokeStyle = 'rgba(190,255,120,0.6)'; g.lineWidth = w + 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.restore(); }
  g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = w + 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.strokeStyle = FIB; g.lineWidth = w; g.stroke();
  g.save(); g.beginPath(); g.rect(-w / 2, -w / 2, L + w, w); g.clip(); g.strokeStyle = FIB_D; g.lineWidth = w * 0.2; for (let u = -w; u < L + w; u += w * 0.6) { g.beginPath(); g.moveTo(u, -w / 2); g.lineTo(u + w * 0.5, w / 2); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = w * 0.13; g.beginPath(); g.moveTo(0, -w * 0.24); g.lineTo(L, -w * 0.24); g.stroke(); g.restore();
  if (t >= 1 && o.fray !== false) { g.strokeStyle = OUTLINE; g.lineWidth = 7; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(L + w * 0.3, k * w * 0.2); g.lineTo(L + w * 0.75, k * w * 0.42); g.stroke(); } g.strokeStyle = FIB; g.lineWidth = 3.5; for (const k of [-1, 0, 1]) { g.beginPath(); g.moveTo(L + w * 0.3, k * w * 0.2); g.lineTo(L + w * 0.75, k * w * 0.42); g.stroke(); } }
  g.restore();
}
function pBlock(g, x, y, s, rot = 0, a = 1) {
  /* a protein block (1 block = 1 g where stated): violet cube with a lit top */
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); const d = s * 0.25;
  poly(g, [[-s / 2, -s / 2], [-s / 2 + d, -s / 2 - d], [s / 2 + d, -s / 2 - d], [s / 2, -s / 2]]); g.fillStyle = '#DCC8FF'; g.fill();
  poly(g, [[s / 2, -s / 2], [s / 2 + d, -s / 2 - d], [s / 2 + d, s / 2 - d], [s / 2, s / 2]]); g.fillStyle = PROT_D; g.fill();
  g.fillStyle = PROT; g.fillRect(-s / 2, -s / 2, s, s);
  g.strokeStyle = OUTLINE; g.lineWidth = Math.max(2, s * 0.07); g.lineJoin = 'round'; g.strokeRect(-s / 2, -s / 2, s, s); poly(g, [[-s / 2, -s / 2], [-s / 2 + d, -s / 2 - d], [s / 2 + d, -s / 2 - d], [s / 2 + d, s / 2 - d], [s / 2, s / 2]], false); g.stroke(); g.beginPath(); g.moveTo(s / 2, -s / 2); g.lineTo(s / 2 + d, -s / 2 - d); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(-s / 2 + s * 0.12, -s / 2 + s * 0.12, s * 0.32, s * 0.11); g.restore();
}
function mCup(g, cx, base, w, h, frac, content) {
  /* a glass measuring cup with fill marks; content(level) draws inside the glass below the fill line */
  const top = base - h, tw = w / 2, bw = w * 0.42; softShadow(g, cx, base + 8, w * 0.62, 18, 0.28);
  const body = () => { g.beginPath(); g.moveTo(cx - tw, top); g.lineTo(cx + tw, top); g.lineTo(cx + bw, base); g.lineTo(cx - bw, base); g.closePath(); };
  g.save(); body(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fill(); g.clip(); const lvl = base - h * frac; g.save(); g.beginPath(); g.rect(cx - w, lvl, 2 * w, base - lvl + 4); g.clip(); content(lvl); g.restore(); g.restore();
  g.strokeStyle = 'rgba(50,30,50,0.55)'; g.lineWidth = 5; g.lineCap = 'round'; for (const fr of [1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4]) { const yy = base - h * fr, xl = lerp(cx - bw, cx - tw, fr) + 14; g.beginPath(); g.moveTo(xl, yy); g.lineTo(xl + (Math.abs(fr - 0.5) < 0.01 ? 60 : 38), yy); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; body(); g.stroke();
  g.beginPath(); g.moveTo(cx + tw * 0.97, top + h * 0.14); g.quadraticCurveTo(cx + tw + 95, top + h * 0.2, cx + tw + 62, top + h * 0.58); g.quadraticCurveTo(cx + tw + 36, top + h * 0.82, cx + bw + 8, base - h * 0.14); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - tw * 0.72, top + 28); g.lineTo(cx - bw * 0.72, base - 28); g.stroke();
}
function okaraHeap(g, cx, cy, w, f, glow = 0) {
  /* okara: a crumbly cream pulp with short green fibre ropes through it */
  const q = rng(41); for (let i = 0; i < 40; i++) { const a = q() * Math.PI, r = Math.sqrt(q()); const x = cx + Math.cos(a) * r * w * 0.5 * (q() < 0.5 ? -1 : 1), y = cy - Math.abs(Math.sin(a)) * r * w * 0.28 + 10; g.fillStyle = q() < 0.5 ? OKA : '#F6EACB'; g.strokeStyle = 'rgba(80,50,20,0.55)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 16 + q() * 14, 11 + q() * 8, q() * 3, 0, 7); g.fill(); g.stroke(); }
  for (let i = 0; i < 5; i++) { const q2 = rng(60 + i); rope(g, cx - w * 0.36 + q2() * w * 0.5, cy - 30 - q2() * w * 0.16, 80 + q2() * 50, (q2() - 0.5) * 0.9, f, { w: 16, seed: i, glow }); }
}
function bag(g, cx, top, w, h, f, o = {}) {
  /* an open cheesecloth bundle: four corners gathered up loosely, okara pulp heaped in the mouth, fibre ropes sticking out; o.sq squeeze; o.ropes 0..1 */
  const sq = o.sq ?? 0, bw = w * (1 - 0.14 * sq), bh = h * (1 + 0.05 * sq), my = top + h * 0.28; // mouth line
  softShadow(g, cx, top + bh + 26, bw * 0.45, 16, 0.25);
  const body = () => { g.beginPath(); g.moveTo(cx - bw * 0.42, my); g.bezierCurveTo(cx - bw * 0.62, my + bh * 0.25, cx - bw * 0.58, top + bh, cx, top + bh); g.bezierCurveTo(cx + bw * 0.58, top + bh, cx + bw * 0.62, my + bh * 0.25, cx + bw * 0.42, my); g.closePath(); };
  // back flaps (behind the pulp)
  const flap = (x0, x1, tipx, tipy, shade) => { g.beginPath(); g.moveTo(x0, my + 6); g.quadraticCurveTo((x0 + tipx) / 2 - 10, (my + tipy) / 2, tipx, tipy); g.quadraticCurveTo((x1 + tipx) / 2 + 10, (my + tipy) / 2 + 10, x1, my + 6); g.closePath(); g.fillStyle = shade; g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.lineJoin = 'round'; g.stroke(); };
  const wob = Math.sin(f * 0.08) * 6;
  flap(cx - bw * 0.3, cx + bw * 0.02, cx - bw * 0.22 + wob, my - h * 0.36, '#E4D9BE'); flap(cx - bw * 0.02, cx + bw * 0.3, cx + bw * 0.2 - wob, my - h * 0.4, '#E4D9BE');
  // pulp heaped in the mouth with fibre ropes poking out
  const qq = rng(52); for (let i = 0; i < 16; i++) { const x = cx + (qq() - 0.5) * bw * 0.72, y = my - 6 - qq() * h * 0.1; g.fillStyle = qq() < 0.5 ? OKA : '#F6EACB'; g.strokeStyle = 'rgba(80,50,20,0.6)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 20 + qq() * 14, 14 + qq() * 8, qq() * 3, 0, 7); g.fill(); g.stroke(); }
  if (o.ropes > 0) for (let i = 0; i < 4; i++) rope(g, cx + (i - 1.5) * bw * 0.16, my - 10, h * 0.42 + i * 12, -Math.PI / 2 + (i - 1.5) * 0.42, f, { w: Math.max(14, w * 0.065), t: seg(o.ropes, i * 0.1, 0.6 + i * 0.1), seed: i * 1.7 });
  // cloth body
  body(); const gr = g.createRadialGradient(cx - bw * 0.2, my + bh * 0.3, 20, cx, my + bh * 0.4, bw * 0.8); gr.addColorStop(0, '#FFFCF3'); gr.addColorStop(1, CLOTH_D); g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip(); g.strokeStyle = 'rgba(140,120,80,0.16)'; g.lineWidth = 2; for (let i = -30; i < 30; i++) { g.beginPath(); g.moveTo(cx + i * 14, my); g.lineTo(cx + i * 14, top + bh); g.stroke(); }
  g.strokeStyle = 'rgba(120,96,60,0.4)'; g.lineWidth = 4; g.lineCap = 'round'; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * bw * 0.16, my + 8); g.quadraticCurveTo(cx + k * bw * 0.22, my + bh * 0.35, cx + k * bw * 0.12, top + bh - 16); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(cx - bw * 0.26, my + bh * 0.3, bw * 0.08, bh * 0.16, 0.2, 0, 7); g.fill(); g.restore();
  body(); g.strokeStyle = OUTLINE; g.lineWidth = 7; g.lineJoin = 'round'; g.stroke();
  // front flaps (corners flopping outward)
  flap(cx - bw * 0.46, cx - bw * 0.12, cx - bw * 0.62 - wob, my - h * 0.2, CLOTH); flap(cx + bw * 0.12, cx + bw * 0.46, cx + bw * 0.62 + wob, my - h * 0.22, CLOTH);
}
function stream(g, x0, y0, x1, y1, f, w, col = MILK, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.strokeStyle = OUTLINE; g.lineWidth = w + 8; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + (x1 - x0) * 0.2, (y0 + y1) / 2, x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = w * 0.25; g.setLineDash([22, 30]); g.lineDashOffset = -f * 9; g.stroke(); g.setLineDash([]); g.restore(); }
function pot(g, cx, rim, w, f, fill = 0.7, back = true) {
  /* a steel pot seen from the front, soy milk inside up to `fill` of the visible inner depth */
  const rx = w / 2, ry = w * 0.12, h = w * 0.62;
  if (back) { g.fillStyle = '#5E6B78'; g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = MILK; g.beginPath(); g.ellipse(cx, rim + ry * 0.35 + (1 - fill) * 30, rx * 0.92, ry * 0.8, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(200,180,140,0.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx + Math.sin(f * 0.1) * 20, rim + ry * 0.35 + (1 - fill) * 30, rx * 0.5, ry * 0.32, 0, 0, 7); g.stroke(); return; }
  const gr = g.createLinearGradient(cx - rx, 0, cx + rx, 0); gr.addColorStop(0, '#8D9AA8'); gr.addColorStop(0.35, '#E6ECF2'); gr.addColorStop(0.6, '#B5C0CC'); gr.addColorStop(1, '#6E7B89'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(cx - rx, rim); g.lineTo(cx - rx * 0.94, rim + h); g.ellipse(cx, rim + h, rx * 0.94, ry, 0, Math.PI, 0, true); g.lineTo(cx + rx, rim); g.ellipse(cx, rim, rx, ry, 0, 0, Math.PI); g.closePath(); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 7; g.stroke(); g.beginPath(); g.ellipse(cx, rim, rx, ry, 0, 0, 7); g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx + sd * rx, rim + 40); g.lineTo(cx + sd * (rx + 60), rim + 34); g.lineTo(cx + sd * (rx + 60), rim + 70); g.lineTo(cx + sd * rx, rim + 76); g.fillStyle = '#3B4652'; g.fill(); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(cx - rx * 0.62, rim + 30, 18, h - 60);
}
