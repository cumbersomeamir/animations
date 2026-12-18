// ================= english-41 parts: canned peach-half characters (cut side up, pit hollow, syrup gloss and drips), tin cans (open and closed),
// glass dessert bowls with water or heavy syrup, a mesh strainer, a glass tumbler, syrup strands and drops; shared from english-37..40: arms, scale readout, face
function armAt(g, ax, ay, hx, hy, lw) { g.strokeStyle = OUTLINE; g.lineCap = 'round'; g.lineWidth = lw; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + hx) / 2 + (hx - ax) * 0.1, ay + 10, hx, hy); g.stroke(); g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(hx, hy, lw * 1.25, 0, 7); g.fill(); g.lineWidth = lw * 0.45; g.stroke(); }
function scaleText(g, cx, top, w, s) { const h = w * 0.44, dh = h * 0.56, dy = top + 22 + (h - 22 - dh) / 2 + 2; text(g, s, cx, dy + dh * 0.8, `900 ${Math.round(dh * 0.72)}px NDisplay`, INK, 'center', 0, 'fig'); }
const blinkAt = (f, p, o = 0) => ((f + o) % p > p - 5 ? 1 : 0);
const LIQ = {
  water: { body: 'rgba(160,215,255,0.38)', top: 'rgba(222,244,255,0.78)', tint: 'rgba(140,200,250,0.2)', line: 'rgba(255,255,255,0.85)' },
  syrup: { body: 'rgba(255,168,28,0.8)', top: 'rgba(255,214,104,0.95)', tint: 'rgba(255,158,18,0.36)', line: 'rgba(255,240,180,0.95)' },
};

// ---------------- face for the peach characters (eyes + mouth + cheeks); mood < -0.2 = worried "o", > 0.6 = open grin
function pFace(g, x, y, r, o) {
  eyes(g, x, y, r, o.look ?? [0, 0], o.blink ?? 0, Math.max(0, o.mood ?? 0));
  const m = o.mood ?? 0, ink = '#4A1606'; g.lineCap = 'round';
  if (m < -0.2) { g.fillStyle = ink; g.beginPath(); g.ellipse(x, y + r * 2.0, r * 0.45, r * 0.58, 0, 0, 7); g.fill(); }
  else if (m > 0.6) { g.fillStyle = ink; g.beginPath(); g.arc(x, y + r * 1.4, r * 0.9, 0.1, Math.PI - 0.1); g.closePath(); g.fill(); g.fillStyle = '#FF8E8E'; g.beginPath(); g.ellipse(x, y + r * 1.95, r * 0.42, r * 0.2, 0, 0, 7); g.fill(); }
  else { g.strokeStyle = ink; g.lineWidth = Math.max(2.5, r * 0.28); g.beginPath(); g.arc(x, y + r * 1.3, r * (0.65 + 0.3 * Math.max(0, m)), 0.3, Math.PI - 0.3); g.stroke(); }
  g.fillStyle = 'rgba(255,84,84,0.45)'; g.beginPath(); g.ellipse(x - r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.ellipse(x + r * 2.4, y + r * 1.0, r * 0.55, r * 0.32, 0, 0, 7); g.fill();
}
// ---------------- canned peach half, cut side up, 3/4 view. (x, y) = centre of the cut face, r = its horizontal radius; the dome hangs 0.95 r below.
/* o: a, rot, tilt (cut-face ry / r), face {look, blink, mood}, arms [la, ra] (0 down .. 1 up), squish [sx, sy], noShadow, gloss 0..1 (syrup coat + drips), ph (drip phase), soak 0..1 (sugar glow) */
function peachHalf(g, x, y, r, o = {}) {
  const A = o.a ?? 1; if (A <= 0 || r < 2) return; const ry = r * (o.tilt ?? 0.42), d = r * 0.95, lw = Math.max(2, r * 0.032), gl = clamp(o.gloss ?? 0), ph = o.ph ?? 0;
  g.save(); g.globalAlpha *= clamp(A); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  if (o.squish) { const [sx, sy] = o.squish; g.translate(0, d); g.scale(sx, sy); g.translate(0, -d); }
  if (!o.noShadow) softShadow(g, 0, d + 6, r * 0.85, r * 0.13, 0.26);
  // syrup drips hanging from the dome (behind the outline so they read as part of the coat)
  if (gl > 0) { for (const [u, L0, k] of [[-0.46, 0.17, 0], [0.1, 0.27, 1], [0.55, 0.12, 2]]) { const dx = u * r, dy = d * Math.sqrt(1 - u * u) - 4, L = r * L0 * gl * (0.75 + 0.25 * Math.sin(ph * 0.09 + k * 2)), wd = r * 0.07;
    g.fillStyle = '#FFB42A'; g.strokeStyle = OUTLINE; g.lineWidth = lw * 0.7; g.beginPath(); g.moveTo(dx - wd, dy - 6); g.quadraticCurveTo(dx - wd * 0.5, dy + L * 0.6, dx - wd * 0.8, dy + L); g.arc(dx, dy + L, wd * 0.8, Math.PI, 0, true); g.quadraticCurveTo(dx + wd * 0.5, dy + L * 0.6, dx + wd, dy - 6); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(dx - wd * 0.3, dy + L * 0.9, wd * 0.22, wd * 0.35, 0, 0, 7); g.fill(); } }
  // dome (peeled outside of the half)
  g.beginPath(); g.ellipse(0, 0, r, d, 0, 0, Math.PI); g.closePath();
  const bg = g.createRadialGradient(-r * 0.35, d * 0.2, r * 0.1, 0, d * 0.15, r * 1.25); bg.addColorStop(0, '#FFD46A'); bg.addColorStop(0.5, '#F7A031'); bg.addColorStop(1, '#C9621C'); g.fillStyle = bg; g.fill();
  if (gl > 0) { g.save(); g.clip(); g.fillStyle = `rgba(255,190,40,${0.35 * gl})`; g.fillRect(-r, 0, 2 * r, d); g.restore(); }
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  // cut face: golden flesh, a red pit hollow with fibrous rays
  const fg = g.createRadialGradient(-r * 0.25, -ry * 0.35, r * 0.05, 0, 0, r * 1.02); fg.addColorStop(0, '#FFE594'); fg.addColorStop(0.65, '#FFC04A'); fg.addColorStop(1, '#F29A2E'); g.fillStyle = fg; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.fill();
  const px = r * 0.04, pr = r * 0.34, pry = ry * 0.52;
  g.save(); g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.clip();
  g.strokeStyle = 'rgba(214,92,46,0.45)'; g.lineWidth = Math.max(1.2, r * 0.018); g.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const an = (k / 14) * 6.283 + 0.2, l0 = 1.05, l1 = 1.45 + 0.15 * Math.sin(k * 2.7); g.beginPath(); g.moveTo(px + Math.cos(an) * pr * l0, Math.sin(an) * pry * l0); g.lineTo(px + Math.cos(an) * pr * l1, Math.sin(an) * pry * l1); g.stroke(); }
  const pg = g.createRadialGradient(px, 0, pr * 0.2, px, 0, pr * 1.3); pg.addColorStop(0, 'rgba(176,52,26,0.95)'); pg.addColorStop(0.75, 'rgba(214,84,44,0.75)'); pg.addColorStop(1, 'rgba(240,140,60,0)'); g.fillStyle = pg; g.beginPath(); g.ellipse(px, 0, pr * 1.3, pry * 1.3, 0, 0, 7); g.fill();
  g.fillStyle = '#A9301A'; g.beginPath(); g.ellipse(px, pry * 0.05, pr, pry, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(90,18,8,0.55)'; g.beginPath(); g.ellipse(px, -pry * 0.12, pr * 0.92, pry * 0.78, 0, Math.PI, Math.PI * 2); g.fill(); /* shadow on the far wall */
  g.fillStyle = 'rgba(255,170,120,0.5)'; g.beginPath(); g.ellipse(px, pry * 0.45, pr * 0.6, pry * 0.25, 0, 0, 7); g.fill();
  softGlow(g, -r * 0.45, -ry * 0.35, r * 0.45, '255,255,255', 0.4 + 0.25 * gl);
  if (o.soak) softGlow(g, 0, 0, r * 1.1, '255,236,150', 0.6 * o.soak);
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = lw; g.beginPath(); g.ellipse(0, 0, r, ry, 0, 0, 7); g.stroke();
  // glossy syrup streaks
  if (gl > 0) { g.save(); g.globalAlpha *= gl; g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineCap = 'round'; g.lineWidth = Math.max(2, r * 0.035); g.beginPath(); g.ellipse(0, 0, r * 0.82, d * 0.8, 0, Math.PI * 0.72, Math.PI * 0.9); g.stroke(); g.lineWidth = Math.max(1.5, r * 0.025); g.beginPath(); g.ellipse(0, 0, r * 0.9, ry * 0.75, 0, Math.PI * 1.15, Math.PI * 1.4); g.stroke(); g.restore(); }
  if (o.arms) { const lwA = Math.max(4, r * 0.06), L = r * 0.5, ay = ry * 0.2 + r * 0.14;
    [[-1, o.arms[0]], [1, o.arms[1]]].forEach(([s, v]) => { const ax = s * r * 0.95, an = lerp(1.0, -1.05, clamp(v)); armAt(g, ax, ay, ax + s * L * Math.cos(an), ay + L * Math.sin(an), lwA); }); }
  if (o.face) pFace(g, 0, ry + (d - ry) * 0.3, Math.max(4, r * 0.1), o.face);
  g.restore();
}
// ---------------- syrup strand: a thick golden stream from (x, y0) to (x, y1) that necks in the middle and wobbles; t 0..1 how far it reaches
function syrupStrand(g, x, y0, y1, w, ph, t = 1, a = 1) {
  if (t <= 0 || a <= 0) return; const yb = lerp(y0, y1, t), n = 24, L = [], R = []; g.save(); g.globalAlpha *= clamp(a);
  const prof = (u) => 0.2 + 0.8 * Math.pow(Math.abs(2 * u - 1), 2.2), sway = (u) => Math.sin(u * 4 + ph * 0.1) * w * 0.6 * u * (1 - u);
  for (let i = 0; i <= n; i++) { const u = i / n, y = lerp(y0, yb, u); L.push([x + sway(u) - w * prof(u) / 2, y]); R.push([x + sway(u) + w * prof(u) / 2, y]); }
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, 'rgba(236,140,16,0.92)'); gr.addColorStop(0.4, 'rgba(255,200,70,0.92)'); gr.addColorStop(1, 'rgba(220,124,10,0.92)'); g.fillStyle = gr; poly(g, [...L, ...R.reverse()]); g.fill();
  g.strokeStyle = 'rgba(150,70,0,0.55)'; g.lineWidth = 1.6; g.stroke();
  const bu = ((ph * 0.02 + x * 0.003) % 1) * t, by = lerp(y0, yb, bu), bx = x + sway(bu); g.fillStyle = 'rgba(255,190,50,0.95)'; g.beginPath(); g.ellipse(bx, by, w * 0.38, w * 0.55, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(150,70,0,0.55)'; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(bx - w * 0.12, by - w * 0.15, w * 0.1, w * 0.18, 0, 0, 7); g.fill(); g.restore();
}
function syrupDrop(g, x, y, r, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.fillStyle = '#FFB42A'; g.beginPath(); g.moveTo(0, -r * 1.6); g.bezierCurveTo(r * 0.6, -r * 0.6, r, 0, r, r * 0.3); g.arc(0, r * 0.3, r, 0, Math.PI); g.bezierCurveTo(-r, 0, -r * 0.6, -r * 0.6, 0, -r * 1.6); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.ellipse(-r * 0.35, r * 0.1, r * 0.2, r * 0.32, 0.3, 0, 7); g.fill(); g.restore(); }
// ---------------- tin can (3/4 view): (cx, base) = bottom centre. o: open (no lid: interior + syrup surface; the front is drawn by canFront), col (label colour), lines [s1, s2], icon (peach on the label), a, noShadow
function canBody(g, cx, base, w, h, o = {}) {
  const ry = w * 0.16, top = base - h, l0 = top + h * 0.2, l1 = base - h * 0.13;
  g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.ellipse(cx, top, w / 2, ry, 0, 0, Math.PI); g.closePath();
  const mg = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); mg.addColorStop(0, '#8E97A2'); mg.addColorStop(0.22, '#F3F6F9'); mg.addColorStop(0.55, '#B5BEC8'); mg.addColorStop(1, '#646D78'); g.fillStyle = mg; g.fill();
  g.save(); g.beginPath(); g.moveTo(cx - w / 2, l0); g.ellipse(cx, l0, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, l1); g.ellipse(cx, l1, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.clip();
  g.fillStyle = o.col ?? '#2F8F5B'; g.fillRect(cx - w, l0 - ry, 2 * w, l1 - l0 + 3 * ry);
  const sh = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); sh.addColorStop(0, 'rgba(0,0,0,0.32)'); sh.addColorStop(0.25, 'rgba(255,255,255,0.28)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.38)'); g.fillStyle = sh; g.fillRect(cx - w, l0 - ry, 2 * w, l1 - l0 + 3 * ry);
  const midY = (l0 + l1) / 2 + ry * 0.5;
  if (o.icon !== false) peachHalf(g, cx, o.lines ? l0 + ry + (l1 - l0) * 0.12 : midY - w * 0.12, w * (o.lines ? 0.13 : 0.2), { noShadow: true, tilt: 0.5 });
  if (o.lines) { const [s1, s2] = o.lines; text(g, s1, cx, l0 + ry + (l1 - l0) * 0.42, `900 ${Math.round(w * 0.105)}px NDisplay`, WHITE, 'center', 0, 'fig'); if (s2) text(g, s2, cx, l0 + ry + (l1 - l0) * 0.62, `900 ${Math.round(w * 0.085)}px NDisplay`, o.col2 ?? '#FFE27A', 'center', 0, 'fig'); }
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 3; for (const yy of [l0, l1]) { g.beginPath(); g.ellipse(cx, yy, w / 2, ry, 0, 0, Math.PI); g.stroke(); }
  g.strokeStyle = 'rgba(40,46,56,0.45)'; g.lineWidth = 2.5; for (const yy of [top + h * 0.07, top + h * 0.12, base - h * 0.05]) { g.beginPath(); g.ellipse(cx, yy, w / 2, ry, 0, 0.1, Math.PI - 0.1); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - w / 2, base); g.ellipse(cx, base, w / 2, ry, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.stroke();
}
function can(g, cx, base, w, h, o = {}) {
  const A = o.a ?? 1; if (A <= 0) return; const ry = w * 0.16, top = base - h; g.save(); g.globalAlpha *= clamp(A);
  if (!o.noShadow) softShadow(g, cx, base + 10, w * 0.6, w * 0.08, 0.28);
  canBody(g, cx, base, w, h, o);
  const lg = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); lg.addColorStop(0, '#C9D0D8'); lg.addColorStop(0.35, '#FFFFFF'); lg.addColorStop(1, '#9AA3AE'); g.fillStyle = lg; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(60,66,76,0.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, top + 3, w * 0.4, ry * 0.78, 0, 0, 7); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = 4.5; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke(); g.restore();
}
// open can: back = inner wall + syrup surface (lvl 0..1 below the rim), front = body + front lip; contents go between
function openCanBack(g, cx, base, w, h, f, o = {}) {
  const ry = w * 0.16, top = base - h; if (!o.noShadow) softShadow(g, cx, base + 10, w * 0.6, w * 0.08, 0.3);
  g.fillStyle = '#7D8691'; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.fill();
  const sy = top + ry * 0.35, srx = w / 2 - 10, sry = ry - 8;
  g.save(); g.beginPath(); g.ellipse(cx, top, w / 2 - 6, ry - 4, 0, 0, 7); g.clip();
  const sg = g.createRadialGradient(cx - w * 0.15, sy - sry * 0.3, 10, cx, sy, srx); sg.addColorStop(0, '#FFE28C'); sg.addColorStop(0.55, '#FFB733'); sg.addColorStop(1, '#E0820C'); g.fillStyle = sg; g.beginPath(); g.ellipse(cx, sy, srx, sry, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(255,250,220,0.6)'; g.lineWidth = 3; for (let k = 0; k < 3; k++) { const u = ((f * 0.012 + k / 3) % 1); g.globalAlpha = (1 - u) * 0.8; g.beginPath(); g.ellipse(cx + (o.rx ?? 0), sy + 4, srx * (0.15 + 0.6 * u), sry * (0.15 + 0.6 * u), 0, 0, 7); g.stroke(); } g.globalAlpha = 1;
  softGlow(g, cx - w * 0.18, sy - sry * 0.2, w * 0.2, '255,255,255', 0.35);
  g.restore();
  return sy;
}
function openCanFront(g, cx, base, w, h, o = {}) {
  const ry = w * 0.16, top = base - h; canBody(g, cx, base, w, h, o);
  g.strokeStyle = OUTLINE; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, top + 2, w / 2 - 5, ry - 3, 0, 0.2, Math.PI - 0.2); g.stroke();
}
// ---------------- glass dessert bowl (3/4 view): (cx, cy) = rim centre, w = rim width; liquid in two layers around the contents
const bowlD = (w) => w * 0.36;
function gbowlBack(g, cx, cy, w) { const h = w * 0.13; g.fillStyle = 'rgba(232,244,255,0.42)'; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 3.2; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, Math.PI, Math.PI * 2); g.stroke(); }
function gbowlLiquid(g, cx, cy, w, lvl, liq, layer) {
  if (lvl <= 0) return; const d = bowlD(w), sy = cy + d * (1 - lvl), hw = (w / 2 - 6) * Math.sqrt(Math.max(0, 1 - ((sy - cy) / d) ** 2)), sry = hw * 0.26;
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2 - 5, d - 4, 0, 0, Math.PI); g.closePath(); g.clip();
  if (layer === 'back') { g.fillStyle = liq.body; g.fillRect(cx - w, sy, 2 * w, d + 10); g.fillStyle = liq.top; g.beginPath(); g.ellipse(cx, sy, hw, sry, 0, 0, 7); g.fill(); }
  else { g.fillStyle = liq.tint; g.fillRect(cx - w, sy, 2 * w, d + 10); g.strokeStyle = liq.line; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, sy, hw, sry, 0, 0.15, Math.PI - 0.15); g.stroke(); }
  g.restore();
}
function gbowlFront(g, cx, cy, w, shadow = true) {
  const h = w * 0.13, d = bowlD(w); if (shadow) softShadow(g, cx, cy + d + 10, w * 0.38, w * 0.05, 0.28);
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = 'rgba(225,240,255,0.16)'; g.fill(); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(cx - w * 0.31, cy + d * 0.38, w * 0.035, d * 0.3, 0.4, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.ellipse(cx + w * 0.32, cy + d * 0.32, w * 0.018, d * 0.22, -0.4, 0, 7); g.fill();
  g.fillStyle = 'rgba(232,244,255,0.75)'; g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy + d + 4, w * 0.2, w * 0.04, 0, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke(); g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, cy, w / 2, h, 0, 0, Math.PI); g.stroke(); /* front rim half only */
}
// a peach half sitting in a glass bowl of water or syrup
function bowlPeach(g, cx, cy, w, liq, pk, lvl = 0.62) {
  gbowlBack(g, cx, cy, w); gbowlLiquid(g, cx, cy, w, lvl, liq, 'back');
  peachHalf(g, cx, cy - w * 0.06, w * 0.32, { noShadow: true, ...pk });
  gbowlLiquid(g, cx, cy, w, lvl, liq, 'front'); gbowlFront(g, cx, cy, w, false);
}
// ---------------- mesh strainer (3/4 view): (cx, cy) = rim centre; back / front around the contents; handle to the right
function sieveBack(g, cx, cy, w, a = 1) { if (a <= 0) return; const ry = w * 0.14, d = w * 0.4; g.save(); g.globalAlpha *= clamp(a);
  g.fillStyle = 'rgba(205,212,222,0.55)'; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, Math.PI, Math.PI * 2); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.fill();
  g.strokeStyle = '#59616B'; g.lineWidth = 5; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, Math.PI, Math.PI * 2); g.stroke(); g.restore(); }
function sieveFront(g, cx, cy, w, a = 1) {
  if (a <= 0) return; const ry = w * 0.14, d = w * 0.4; g.save(); g.globalAlpha *= clamp(a);
  g.lineCap = 'round'; for (const [st, lw] of [[OUTLINE, 22], ['#9AA4AF', 13]]) { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.moveTo(cx + w / 2 - 6, cy); g.lineTo(cx + w / 2 + w * 0.42, cy - w * 0.1); g.stroke(); }
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.arc(cx + w / 2 + w * 0.46, cy - w * 0.11, 12, 0, 7); g.stroke();
  g.save(); g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.lineTo(cx - w / 2, cy); g.ellipse(cx, cy, w / 2, d, 0, Math.PI, 0, true); g.closePath(); g.clip();
  g.fillStyle = 'rgba(214,222,232,0.28)'; g.fillRect(cx - w, cy - 10, 2 * w, d + 20);
  g.strokeStyle = 'rgba(70,78,90,0.55)'; g.lineWidth = 1.6; for (let k = -24; k <= 24; k++) { const xx = cx + k * w * 0.024; g.beginPath(); g.moveTo(xx - d * 0.3, cy); g.lineTo(xx + d * 0.3, cy + d); g.stroke(); g.beginPath(); g.moveTo(xx + d * 0.3, cy); g.lineTo(xx - d * 0.3, cy + d); g.stroke(); }
  g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.ellipse(cx, cy, w / 2, d, 0, 0, Math.PI); g.stroke();
  for (const [st, lw] of [[OUTLINE, 11], ['#B9C2CC', 5]]) { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.ellipse(cx, cy, w / 2, ry, 0, 0, Math.PI); g.stroke(); }
  g.restore();
}
// ---------------- glass tumbler with a liquid level: (cx, base) = bottom centre; lvl 0..1
function tumbler(g, cx, base, w, h, lvl, liq, a = 1, f = 0) {
  if (a <= 0) return; const ry = w * 0.15, top = base - h, wb = w * 0.84; g.save(); g.globalAlpha *= clamp(a);
  softShadow(g, cx, base + 6, w * 0.55, w * 0.07, 0.26);
  const side = (u) => lerp(wb / 2, w / 2, u); /* half-width at height fraction u */
  g.fillStyle = 'rgba(232,244,255,0.35)'; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, Math.PI, 0); g.lineTo(cx + wb / 2, base); g.ellipse(cx, base, wb / 2, ry * 0.84, 0, 0, Math.PI); g.closePath(); g.fill();
  if (lvl > 0) { const u = lvl * 0.92, sy = lerp(base, top, u), hw = side(u) - 5;
    g.save(); g.beginPath(); g.moveTo(cx - hw, sy); g.lineTo(cx - wb / 2 + 5, base); g.ellipse(cx, base, wb / 2 - 5, ry * 0.84 - 3, 0, Math.PI, 0, true); g.lineTo(cx + hw, sy); g.closePath(); g.fillStyle = liq.body; g.fill(); g.restore();
    g.fillStyle = liq.top; g.beginPath(); g.ellipse(cx, sy, hw, ry * (hw / (w / 2)) * 0.9, 0, 0, 7); g.fill(); g.strokeStyle = liq.line; g.lineWidth = 2.5; g.beginPath(); g.ellipse(cx, sy + Math.sin(f * 0.2) * 1.5, hw, ry * (hw / (w / 2)) * 0.9, 0, 0.2, Math.PI - 0.2); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(cx - w * 0.36, top + ry + 12); g.lineTo(cx - w * 0.3, top + ry + 12); g.lineTo(cx - wb * 0.27, base - 16); g.lineTo(cx - wb * 0.33, base - 16); g.closePath(); g.fill();
  g.strokeStyle = OUTLINE; g.lineWidth = 4; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx - wb / 2, base); g.ellipse(cx, base, wb / 2, ry * 0.84, 0, Math.PI, 0, true); g.lineTo(cx + w / 2, top); g.stroke();
  g.lineWidth = 3.4; g.beginPath(); g.ellipse(cx, top, w / 2, ry, 0, 0, 7); g.stroke(); g.restore();
}
// ---------------- ladder row: a white panel with a liquid-coloured bar sized by kcal, the pack name and the value; badge: 0 = mini can, 1 = green tick
function ladderRow(g, y, name, val, frac, col, a, hi = 0, tick = 0) {
  if (a <= 0) return; const x0 = 125, x1 = 945, hh = 112; g.save(); g.globalAlpha *= clamp(a * 1.4); const sc = (0.8 + 0.2 * back(clamp(a))) * (1 + 0.04 * hi); g.translate(540, y); g.scale(sc, sc); g.translate(-540, -y);
  if (hi > 0) softGlow(g, 540, y, 520, '255,240,160', 0.45 * hi);
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.roundRect(x0, y - hh / 2, x1 - x0, hh, 30); g.fill();
  const bw = (x1 - x0 - 12) * frac * eo(clamp(a)); g.save(); g.beginPath(); g.roundRect(x0, y - hh / 2, x1 - x0, hh, 30); g.clip(); g.fillStyle = col; g.fillRect(x0 + 6, y - hh / 2 + 6, bw, hh - 12); g.restore();
  g.strokeStyle = OUTLINE; g.lineWidth = 6 + 4 * hi; g.beginPath(); g.roundRect(x0, y - hh / 2, x1 - x0, hh, 30); g.stroke();
  if (tick > 0) { g.save(); g.translate(186, y); g.scale(0.6 + 0.4 * back(tick), 0.6 + 0.4 * back(tick)); g.fillStyle = '#2FBF62'; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = OUTLINE; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-15, 1); g.lineTo(-4, 13); g.lineTo(17, -12); g.stroke(); g.restore(); }
  else can(g, 186, y + 34, 56, 70, { col, icon: false, noShadow: true });
  text(g, name, 238, y + 20, '900 56px NDisplay', INK, 'left', 0, 'fig'); text(g, val, 895, y + 24, '900 68px NDisplay', INK, 'right', 0, 'fig');
  g.restore();
}
