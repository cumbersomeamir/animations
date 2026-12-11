// Props for "Who Can Pay 40?" (english-35): the glowstone machine (arched sign with bulbs, glass window with the
// glowstone, a "40" price medallion, coin slot, paid-amount display, a 0–40 fill bar with marks at 10, 20, 30, 40, and
// a tray), the parade float (wheeled platform, pedestal with a glass socket, striped paper balloon on ropes), the
// glowstone crystal and round number tags. Built like the approved puppets: white cut margins, soft offset shadows.
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin, label, sparkle } from './craft.mjs';
import { clamp, lerp } from './util.mjs';

export const M = { x0: 740, x1: 990, top: 800, base: 1335 }; // machine body
export const WIN = { x: 790, y: 830, w: 150, h: 130, cx: 865, cy: 902 }; // glass window (glowstone at cx, cy)
export const PRICE = [865, 1022];
export const SLOT = [800, 1142]; // coins drop in here
export const DISP = [906, 1142];
export const BAR = { x0: 772, x1: 958, y: 1200, h: 28 };
export const MCOL = '#139C9A', MCOL_DK = '#0B6765', MCOL_LT = '#4FD1C5';

export const FLOAT = { x0: 40, x1: 360, deck: 1210, cx: 200, socket: [200, 1060], balloon: [200, 838], brx: 122, bry: 142 };

/** glowstone crystal cluster centred at (x, y); lit 0..1 */
export function drawGlowstone(ctx, x, y, s = 1, lit = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (lit > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const h = ctx.createRadialGradient(0, 0, 6, 0, 0, 90);
    h.addColorStop(0, `rgba(160,255,250,${0.55 * lit})`); h.addColorStop(0.4, `rgba(120,240,255,${0.22 * lit})`); h.addColorStop(1, 'rgba(120,240,255,0)');
    ctx.fillStyle = h; ctx.beginPath(); ctx.arc(0, 0, 90, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  const shard = (cx, cy, w, h, a, seed, col) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    const pts = [[0, -h], [w, -h * 0.55], [w * 0.9, h * 0.5], [0, h * 0.62], [-w * 0.9, h * 0.5], [-w, -h * 0.55]];
    const g = ctx.createLinearGradient(-w, -h, w, h);
    g.addColorStop(0, '#F2FFFF'); g.addColorStop(0.45, col); g.addColorStop(1, '#2A8FC0');
    piece(ctx, cutPoly(pts, seed, 0.3, 6), g, { margin: 2.5, grainA: 0.03, edge: 'rgba(20,80,120,0.5)' });
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -h + 4); ctx.lineTo(0, h * 0.55); ctx.stroke();
    ctx.restore();
  };
  withShadow(ctx, 4, 0.25);
  shard(-16, 6, 11, 24, -0.4, 8101, '#7FE9F2');
  shard(17, 8, 10, 22, 0.42, 8102, '#8FD8FF');
  noShadow(ctx);
  shard(0, -2, 15, 34, 0, 8103, '#A6F7FF');
  if (lit > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 0.55 * lit;
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, -2, 6, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    for (let k = 0; k < 3; k++) { const a = (o.t || 0) * 0.12 + k * 2.1; sparkle(ctx, Math.cos(a) * 34, Math.sin(a) * 30 - 6, 4 + 2 * lit, 'rgba(255,255,255,0.9)'); }
  }
  ctx.restore();
}

/** round number tag */
export function drawTag(ctx, x, y, text, col, scale = 1, big = false, o = {}) {
  if (scale <= 0.01) return;
  const r = o.r || (big ? 30 : 21), fs = o.fs || (big ? 32 : 23);
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutCircle(0, 0, r, r, 3500 + text.length * 7 + (big ? 1 : 0), 0.4, 26), o.fill || '#FFFDF8', { margin: 2.5, grainA: 0.04, edge: col });
  noShadow(ctx);
  ctx.lineWidth = big ? 4 : 3; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, Math.PI * 2); ctx.stroke();
  label(ctx, text, 0, 2, fs, { fill: o.ink || col });
  ctx.restore();
}

/** paper pill label (e.g. "4 × 2 = 8") */
export function drawPill(ctx, x, y, text, size, scale, o = {}) {
  if (scale <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.font = `700 ${size}px Fredoka`;
  const w = ctx.measureText(text).width + size * 0.9, h = size * 1.45;
  withShadow(ctx, 5, 0.3);
  piece(ctx, cutPoly(roundRectPts(-w / 2, -h / 2, w, h, h * 0.42), o.seed || 8200, 0.5, 10), o.fill || '#FFFDF8', { margin: 3, grainA: 0.04, edge: o.edge || C.violet });
  noShadow(ctx);
  label(ctx, text, 0, 2, size, { fill: o.ink || C.deep });
  ctx.restore();
}

/**
 * The glowstone machine. st = { t (frame), paid (number shown), fill (0..1 of the bar), buzz (0..1), win (0..1),
 *   pricePulse (0..1), slotPulse (0..1), stone (glowstone still in the window), hatch (0..1 window open), shake }
 */
export function drawMachine(ctx, st) {
  const { x0, x1, top, base } = M;
  const t = st.t || 0;
  ctx.save();
  if (st.shake) ctx.translate(st.shake * Math.sin(t * 2.7), 0);
  // legs
  ctx.fillStyle = MCOL_DK;
  for (const lx of [x0 + 24, x1 - 40]) { ctx.beginPath(); ctx.rect(lx, base - 18, 16, 20); ctx.fill(); }
  // body
  withShadow(ctx, 12, 0.32);
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, MCOL_LT); g.addColorStop(0.35, MCOL); g.addColorStop(1, MCOL_DK);
  piece(ctx, cutPoly(roundRectPts(x0, top, x1 - x0, base - 16 - top, 26), 8301, 0.8, 14), g, { margin: 3.5, grainA: 0.08 });
  noShadow(ctx);
  // cream trim panel
  piece(ctx, cutPoly(roundRectPts(x0 + 16, top + 16, x1 - x0 - 32, base - 48 - top, 18), 8302, 0.5, 14), 'rgba(255,253,248,0.16)', { grainA: 0, edge: 'rgba(255,253,248,0.5)' });
  // arched sign with bulbs
  const ax = (x0 + x1) / 2, ay = top + 8;
  withShadow(ctx, 6, 0.3);
  const arch = [];
  for (let k = 0; k <= 24; k++) { const a = Math.PI + (Math.PI * k) / 24; arch.push([ax + Math.cos(a) * 142, ay + Math.sin(a) * 74]); }
  piece(ctx, cutPoly([...arch, [ax + 142, ay + 12], [ax - 142, ay + 12]], 8303, 0.6, 12), C.orange, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  label(ctx, 'GLOWSTONE', ax, ay - 30, 30, { fill: '#FFFDF8' });
  for (let k = 1; k < 12; k++) {
    const a = Math.PI + (Math.PI * k) / 12, bx = ax + Math.cos(a) * 128, by = ay + Math.sin(a) * 62;
    const on = st.win > 0 ? ((Math.floor(t / 3) + k) % 2 === 0 ? 1 : 0.35) : ((Math.floor(t / 9) + k) % 3 === 0 ? 1 : 0.55);
    ctx.fillStyle = `rgba(255,236,120,${on})`; ctx.beginPath(); ctx.arc(bx, by, 6.5, 0, Math.PI * 2); ctx.fill();
    if (on > 0.9) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,220,90,0.35)'; ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  }
  // window
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutPoly(roundRectPts(WIN.x - 8, WIN.y - 8, WIN.w + 16, WIN.h + 16, 22), 8304, 0.5, 10), '#FFFDF8', { margin: 0, grainA: 0.04 });
  noShadow(ctx);
  const wg = ctx.createLinearGradient(0, WIN.y, 0, WIN.y + WIN.h);
  wg.addColorStop(0, '#1E2F63'); wg.addColorStop(1, '#2B4C86');
  piece(ctx, cutPoly(roundRectPts(WIN.x, WIN.y, WIN.w, WIN.h, 16), 8305, 0.3, 10), wg, { grainA: 0.03, edge: null });
  if (st.stone) drawGlowstone(ctx, WIN.cx, WIN.cy + 4, 1.05, 0.8 + 0.2 * Math.sin(t * 0.15), { t });
  // glass hatch (slides up when the glowstone pops out)
  const hy = WIN.y - (st.hatch || 0) * (WIN.h + 10);
  ctx.save(); ctx.beginPath(); ctx.rect(WIN.x - 10, WIN.y - 12, WIN.w + 20, WIN.h + 24); ctx.clip();
  ctx.fillStyle = 'rgba(200,240,255,0.16)'; ctx.fillRect(WIN.x, hy, WIN.w, WIN.h);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(WIN.x + 26, hy + 22); ctx.lineTo(WIN.x + 56, hy + 22 - 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WIN.x + 22, hy + 40); ctx.lineTo(WIN.x + 36, hy + 40); ctx.stroke();
  ctx.restore();
  // price medallion
  const pp = clamp(st.pricePulse || 0);
  ctx.save(); ctx.translate(PRICE[0], PRICE[1]); ctx.scale(1 + 0.14 * pp, 1 + 0.14 * pp); ctx.rotate(0.05 * Math.sin(t * 0.06));
  withShadow(ctx, 6, 0.32);
  const pg = ctx.createRadialGradient(-14, -16, 4, 0, 0, 48);
  pg.addColorStop(0, '#FFF6B0'); pg.addColorStop(0.6, '#F9D23A'); pg.addColorStop(1, '#D9A010');
  const star = []; for (let k = 0; k < 28; k++) { const a = (k / 28) * Math.PI * 2, r = k % 2 ? 44 : 52; star.push([Math.cos(a) * r, Math.sin(a) * r]); }
  piece(ctx, cutPoly(star, 8306, 0.4, 6), pg, { margin: 3, grainA: 0.04, edge: '#B88A10' });
  noShadow(ctx);
  ctx.strokeStyle = '#B88A10'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.stroke();
  label(ctx, '40', 0, 3, 44, { fill: C.deep });
  ctx.restore();
  // coin slot: a brass disc with a dark slot, a little coin + arrow above it ("coins in here")
  const sp = clamp(st.slotPulse || 0);
  withShadow(ctx, 4, 0.3);
  const bg = ctx.createRadialGradient(SLOT[0] - 8, SLOT[1] - 10, 3, SLOT[0], SLOT[1], 30);
  bg.addColorStop(0, '#FFF1B8'); bg.addColorStop(0.55, C.brass); bg.addColorStop(1, C.brassDk);
  piece(ctx, cutCircle(SLOT[0], SLOT[1], 28, 28, 8307, 0.3, 30), bg, { margin: 2.5, grainA: 0.04, edge: 'rgba(80,50,10,0.6)' });
  noShadow(ctx);
  ctx.fillStyle = '#1A1240'; ctx.beginPath(); ctx.rect(SLOT[0] - 17, SLOT[1] - 4.5, 34, 9); ctx.fill();
  ctx.fillStyle = '#F9D23A'; ctx.strokeStyle = '#B88A10'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(SLOT[0], SLOT[1] - 64, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFDF8'; ctx.beginPath(); ctx.moveTo(SLOT[0] - 9, SLOT[1] - 48); ctx.lineTo(SLOT[0] + 9, SLOT[1] - 48); ctx.lineTo(SLOT[0], SLOT[1] - 36); ctx.closePath(); ctx.fill();
  if (sp > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,230,120,${0.6 * sp})`; ctx.beginPath(); ctx.arc(SLOT[0], SLOT[1], 40, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  // display
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutPoly(roundRectPts(DISP[0] - 56, DISP[1] - 38, 112, 76, 14), 8308, 0.4, 10), '#FFFDF8', { margin: 0, grainA: 0.03 });
  noShadow(ctx);
  const red = clamp(st.buzz || 0), win = clamp(st.win || 0);
  ctx.fillStyle = red > 0.05 ? `rgb(${Math.round(lerp(26, 200, red))},${Math.round(lerp(18, 30, red))},${Math.round(lerp(64, 50, red))})` : '#1A1240';
  ctx.beginPath(); ctx.rect(DISP[0] - 48, DISP[1] - 30, 96, 60); ctx.fill();
  label(ctx, String(st.paid ?? 0), DISP[0], DISP[1] + 3, 46, { fill: win > 0.05 && Math.floor(t / 3) % 2 ? '#FFFFFF' : '#FFE45A' });
  // fill bar with marks 10, 20, 30, 40
  const { x0: bx0, x1: bx1, y: by, h: bh } = BAR;
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutPoly(roundRectPts(bx0 - 8, by - 8, bx1 - bx0 + 16, bh + 16, 14), 8309, 0.4, 10), '#FFFDF8', { margin: 0, grainA: 0.03 });
  noShadow(ctx);
  ctx.fillStyle = '#1A1240'; ctx.fillRect(bx0, by, bx1 - bx0, bh);
  const fw = (bx1 - bx0) * clamp(st.fill || 0);
  if (fw > 0.5) {
    const fg = ctx.createLinearGradient(0, by, 0, by + bh);
    fg.addColorStop(0, red > 0.05 ? '#FF8A8A' : '#FFF07A'); fg.addColorStop(1, red > 0.05 ? '#D93030' : '#F8A10E');
    ctx.fillStyle = fg; ctx.fillRect(bx0, by, fw, bh);
    if (win > 0.05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,255,200,${0.45 * win * (0.5 + 0.5 * Math.sin(t * 0.9))})`; ctx.fillRect(bx0, by, fw, bh); ctx.restore(); }
  }
  for (let k = 1; k <= 4; k++) {
    const mx = bx0 + ((bx1 - bx0) * k) / 4;
    ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx, by - 2); ctx.lineTo(mx, by + bh + 2); ctx.stroke();
    label(ctx, String(10 * k), mx - (k === 4 ? 14 : 0), by + bh + 24, 24, { fill: '#FFFDF8' });
  }
  // tray
  ctx.fillStyle = '#1A1240'; ctx.beginPath(); ctx.rect(M.x0 + 70, base - 50, 110, 24); ctx.fill();
  ctx.fillStyle = 'rgba(255,253,248,0.6)'; ctx.fillRect(M.x0 + 66, base - 28, 118, 5);
  ctx.restore();
}

/**
 * The parade float. st = { t, lift (px), glow (0..1), stone (glowstone in the socket), sway (rad), socketHint (0..1) }
 */
export function drawFloat(ctx, st) {
  const { x0, x1, deck, cx } = FLOAT;
  const t = st.t || 0, lift = st.lift || 0, glow = clamp(st.glow || 0);
  ctx.save(); ctx.translate(0, -lift);
  ctx.translate(cx, deck); ctx.rotate(st.sway || 0); ctx.translate(-cx, -deck);
  const [bx, by] = FLOAT.balloon, rx = FLOAT.brx, ry = FLOAT.bry;
  const mouthY = by + ry - 6;
  // ropes (behind)
  ctx.strokeStyle = '#E8D2A8'; ctx.lineWidth = 3.5;
  for (const [ax, ay, ex, ey] of [[bx - rx * 0.62, by + ry * 0.72, x0 + 14, deck], [bx + rx * 0.62, by + ry * 0.72, x1 - 14, deck], [bx - 30, mouthY, cx - 40, deck - 40], [bx + 30, mouthY, cx + 40, deck - 40]]) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ex, ey); ctx.stroke(); }
  // balloon: vertical paper gores
  withShadow(ctx, 12, 0.3);
  const outline = [];
  for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI * 2; const yy = Math.sin(a); outline.push([bx + Math.cos(a) * rx * (yy > 0 ? 1 - 0.38 * yy * yy : 1), by + yy * ry]); }
  piece(ctx, cutPoly(outline, 8401, 0.8, 14), '#FFF6E6', { margin: 3.5, grainA: 0.06 });
  noShadow(ctx);
  ctx.save(); ctx.beginPath(); outline.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.clip();
  const gores = [C.purple, '#FFF6E6', C.orange, '#FFF6E6', C.violet, '#FFF6E6', C.orange, '#FFF6E6', C.purple];
  for (let k = 0; k < gores.length; k++) {
    const u0 = -1 + (2 * k) / gores.length, u1 = -1 + (2 * (k + 1)) / gores.length;
    ctx.fillStyle = gores[k]; ctx.beginPath();
    for (let j = 0; j <= 20; j++) { const v = -1 + j / 10; const w = Math.sqrt(Math.max(0, 1 - v * v)) * (v > 0 ? 1 - 0.38 * v * v : 1); ctx.lineTo(bx + Math.sin((u0 * Math.PI) / 2) * rx * w, by + v * ry); }
    for (let j = 20; j >= 0; j--) { const v = -1 + j / 10; const w = Math.sqrt(Math.max(0, 1 - v * v)) * (v > 0 ? 1 - 0.38 * v * v : 1); ctx.lineTo(bx + Math.sin((u1 * Math.PI) / 2) * rx * w, by + v * ry); }
    ctx.fill();
  }
  // a star badge on the balloon
  ctx.fillStyle = C.yellow; ctx.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 16 : 38; ctx.lineTo(bx + Math.cos(a) * r, by - 10 + Math.sin(a) * r); }
  ctx.fill(); ctx.strokeStyle = 'rgba(160,110,0,0.6)'; ctx.lineWidth = 2; ctx.stroke();
  // shading + glow
  const sh = ctx.createRadialGradient(bx - rx * 0.4, by - ry * 0.4, 10, bx, by, rx * 1.3);
  sh.addColorStop(0, 'rgba(255,255,255,0.25)'); sh.addColorStop(0.6, 'rgba(255,255,255,0)'); sh.addColorStop(1, `rgba(40,16,60,${0.32 * (1 - glow)})`);
  ctx.fillStyle = sh; ctx.fillRect(bx - rx - 4, by - ry - 4, 2 * rx + 8, 2 * ry + 8);
  if (glow > 0.01) {
    ctx.globalCompositeOperation = 'lighter';
    const gg = ctx.createRadialGradient(bx, by + ry * 0.55, 10, bx, by + ry * 0.2, ry * 1.2);
    gg.addColorStop(0, `rgba(255,230,140,${0.55 * glow})`); gg.addColorStop(1, `rgba(255,170,80,${0.1 * glow})`);
    ctx.fillStyle = gg; ctx.fillRect(bx - rx - 4, by - ry - 4, 2 * rx + 8, 2 * ry + 8);
  }
  ctx.restore();
  // mouth ring
  piece(ctx, cutPoly(roundRectPts(bx - 34, mouthY - 8, 68, 16, 7), 8402, 0.3, 8), '#8A5A33', { margin: 2, grainA: 0.08 });
  // platform: deck, skirt with scallops, wheels
  withShadow(ctx, 8, 0.32);
  for (const wx of [x0 + 52, x1 - 52]) piece(ctx, cutCircle(wx, deck + 64, 30, 30, 8403 + wx, 0.5, 28), '#5E3A1E', { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  for (const wx of [x0 + 52, x1 - 52]) {
    ctx.strokeStyle = '#E8C08A'; ctx.lineWidth = 4;
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + (st.wheel || 0); ctx.beginPath(); ctx.moveTo(wx - Math.cos(a) * 22, deck + 64 - Math.sin(a) * 22); ctx.lineTo(wx + Math.cos(a) * 22, deck + 64 + Math.sin(a) * 22); ctx.stroke(); }
    splitPin(ctx, wx, deck + 64, 6);
  }
  withShadow(ctx, 8, 0.3);
  piece(ctx, cutPoly(roundRectPts(x0, deck, x1 - x0, 22, 8), 8405, 0.5, 12), '#B07A4A', { margin: 3, grainA: 0.1 });
  noShadow(ctx);
  const sk = [[x0 + 6, deck + 20], [x1 - 6, deck + 20]];
  for (let k = 0; k <= 10; k++) { const xx = x1 - 6 - (k * (x1 - x0 - 12)) / 10; sk.push([xx, deck + 54 + (k % 2 ? 8 : 0)]); }
  piece(ctx, cutPoly(sk, 8406, 0.5, 10), C.violet, { margin: 2.5, grainA: 0.06 });
  ctx.fillStyle = C.yellow; for (let k = 0; k < 6; k++) { const xx = x0 + 34 + k * ((x1 - x0 - 68) / 5); ctx.beginPath(); ctx.arc(xx, deck + 38, 6, 0, Math.PI * 2); ctx.fill(); }
  // corner posts + little flags
  for (const px of [x0 + 12, x1 - 12]) {
    ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px, deck + 2); ctx.lineTo(px, deck - 66); ctx.stroke();
    const fx = px === x0 + 12 ? 1 : -1;
    piece(ctx, cutPoly([[px, deck - 66], [px + fx * 34, deck - 58 + 3 * Math.sin(t * 0.2)], [px, deck - 46]], 8407 + px, 0.3, 6), px === x0 + 12 ? C.orange : C.purple, { margin: 2, grainA: 0.04 });
  }
  // pedestal + glass socket
  withShadow(ctx, 6, 0.3);
  piece(ctx, cutPoly([[cx - 30, deck + 2], [cx + 30, deck + 2], [cx + 18, deck - 112], [cx - 18, deck - 112]], 8408, 0.5, 10), '#FFF6E6', { margin: 2.5, grainA: 0.06 });
  noShadow(ctx);
  ctx.fillStyle = C.purple; ctx.fillRect(cx - 24, deck - 60, 48, 12);
  piece(ctx, cutPoly(roundRectPts(cx - 34, deck - 124, 68, 16, 7), 8409, 0.3, 8), '#8A5A33', { margin: 2, grainA: 0.08 });
  const [sx, sy] = FLOAT.socket;
  if (st.stone) drawGlowstone(ctx, sx, sy, 0.9, glow, { t });
  // glass dome
  ctx.save();
  ctx.fillStyle = 'rgba(210,240,255,0.22)'; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(sx - 38, sy + 46); ctx.lineTo(sx - 38, sy - 2); ctx.arc(sx, sy - 2, 38, Math.PI, 0); ctx.lineTo(sx + 38, sy + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(sx, sy - 2, 28, Math.PI * 1.15, Math.PI * 1.45); ctx.stroke();
  const hint = clamp(st.socketHint || 0);
  if (!st.stone && hint > 0.01) { ctx.globalAlpha *= hint * (0.6 + 0.4 * Math.sin(t * 0.35)); label(ctx, '?', sx, sy + 8, 42, { fill: '#FFFDF8' }); }
  ctx.restore();
  ctx.restore();
}
