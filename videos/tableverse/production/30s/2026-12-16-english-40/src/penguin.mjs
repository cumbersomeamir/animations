// Cut-paper puppets for "Colder Than Zero!" (new for english-40), built like the approved puppets: white cut margins,
// soft offset layer shadows, paper grain. Everything faces the viewer.
// drawPenguin(ctx, q): a little round penguin, (x, y) = feet. q = { x, y, s, scarf (colour), eyes: open|teary|happy|
//   closed|wide|squeeze, look: [dx, dy], flipL, flipR (deg: 0 down, 90 sideways, 160 up), hop (px), lean (deg),
//   shiver (px), mouth: smile|open, tears (0..1) }. headTop(q) gives the point where bricks sit on its head.
// drawBrick(ctx, x, y, o): one ice brick centred on (x, y); o = { s, slush (0..1 soft and dripping), hard (0..1 crisp
//   and shiny), rot, glow (0..1), glowCol ('r,g,b'), tag (scarf colour of its penguin, 0..1 alpha) }
// drawJelly(ctx, x, y, s, u): a slushy brick flopped over a penguin's face like jelly (u = 0..1 how far it has slumped)
// drawCloud(ctx, x, y, s, q): a puffy snow cloud with a face; q = { face: sleep|awake|ah|choo|happy, puff (0..1), squash }
// drawSun(ctx, x, y, r, q): a paper sun; q = { rot, sweat (0..1), mood: hot|smile, dim (0..1) }
// drawFlake(ctx, x, y, r, rot, a): a six-armed snowflake
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, roundRectPts } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

const INK = C.ink;
export const SCARVES = ['#FF5C9A', '#FF8A1E', '#FFC21A', '#17C3B2', '#3F8CFF', '#8E5CFF']; // pink orange yellow teal blue purple
export const SCARF_RGB = ['255,92,154', '255,138,30', '255,194,26', '23,195,178', '63,140,255', '142,92,255'];
export const BRICK = { w: 60, h: 28 };
const BODY = '#1F2A62', BODY_HI = '#34458E';

// ------------------------------------------------------------------ penguin
export const headTop = (q) => [q.x + (q.shiver || 0), q.y - (q.hop || 0) - 100 * (q.s ?? 1)];
function flipper(ctx, side, deg) {
  ctx.save(); ctx.translate(side * 35, -66); ctx.rotate(-side * deg * D2R);
  piece(ctx, cutPoly([[-9, -2], [9, -2], [11, 26], [2, 46], [-6, 28]], 5100 + side, 0.4, 8), BODY, { margin: 2.5, grainA: 0.05 });
  ctx.restore();
}
/** where the tip of a flipper is (world coords), for things held */
export function flipperTip(q, side) {
  const s = q.s ?? 1, deg = side < 0 ? (q.flipL ?? 18) : (q.flipR ?? 18);
  const a = deg * D2R;
  const lx = side * 35 + side * 44 * Math.sin(a), ly = -66 + 44 * Math.cos(a);
  return [q.x + (q.shiver || 0) + lx * s, q.y - (q.hop || 0) + ly * s];
}
export function drawPenguin(ctx, q) {
  const s = q.s ?? 1;
  const eyes = q.eyes || 'open';
  ctx.save();
  ctx.translate(q.x + (q.shiver || 0), q.y - (q.hop || 0));
  ctx.rotate((q.lean || 0) * D2R);
  ctx.scale(s * (q.squashX ?? 1), s * (q.squash ?? 1));
  withShadow(ctx, 5, 0.25);
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 15, -3, 15, 7, 5110 + sx, 0.4, 16), '#FF9A1F', { margin: 2, grainA: 0.04 });
  flipper(ctx, -1, q.flipL ?? 18); flipper(ctx, 1, q.flipR ?? 18);
  const g = ctx.createRadialGradient(-14, -78, 6, 0, -50, 62);
  g.addColorStop(0, BODY_HI); g.addColorStop(1, BODY);
  piece(ctx, cutCircle(0, -50, 40, 50, 5120, 0.6, 40), g, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  // head tuft
  ctx.strokeStyle = BODY; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [dx, a] of [[-5, -0.5], [0, 0], [5, 0.5]]) { ctx.beginPath(); ctx.moveTo(dx, -96); ctx.lineTo(dx + 9 * Math.sin(a), -108 + 2 * Math.abs(a)); ctx.stroke(); }
  // belly + face mask
  piece(ctx, cutCircle(0, -30, 29, 28, 5121, 0.4, 28), '#FFFDF8', { grainA: 0.03, edge: null });
  for (const sx of [-1, 1]) piece(ctx, cutCircle(sx * 12, -72, 16, 15, 5122 + sx, 0.4, 22), '#FFFDF8', { grainA: 0.03, edge: null });
  piece(ctx, cutCircle(0, -62, 18, 9, 5125, 0.3, 18), '#FFFDF8', { grainA: 0.03, edge: null });
  // eyes
  const [lx, ly] = q.look || [0, 0];
  ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    const ex = sx * 12 + lx * 3, ey = -74 + ly * 3;
    ctx.strokeStyle = INK; ctx.fillStyle = INK;
    if (eyes === 'happy') { ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(ex, ey + 4, 6, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); continue; }
    if (eyes === 'closed') { ctx.lineWidth = 3.6; ctx.beginPath(); ctx.arc(ex, ey - 2, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    if (eyes === 'squeeze') {
      ctx.lineWidth = 3.4; ctx.beginPath();
      ctx.moveTo(ex - sx * 6, ey - 5); ctx.lineTo(ex + sx * 3, ey); ctx.lineTo(ex - sx * 6, ey + 5); ctx.stroke(); continue;
    }
    const r = eyes === 'wide' ? 7 : 5.6;
    ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex + 2, ey - 2.2, r * 0.38, 0, Math.PI * 2); ctx.fill();
    if (eyes === 'teary') {
      ctx.fillStyle = 'rgba(160,220,255,0.9)'; ctx.beginPath(); ctx.ellipse(ex, ey + 4.5, 6.5, 2.6, 0, 0, Math.PI); ctx.fill();
      // sad brows: inner end high
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(ex - sx * 4, ey - 12); ctx.lineTo(ex + sx * 7, ey - 9); ctx.stroke();
    }
  }
  if ((q.tears || 0) > 0) {
    // two little streams down the cheeks, with a drop at the end
    ctx.save(); ctx.globalAlpha *= clamp(q.tears);
    ctx.fillStyle = 'rgba(140,210,255,0.95)';
    for (const sx of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sx * 14 - 3, -70); ctx.quadraticCurveTo(sx * 21, -60, sx * 19, -48); ctx.lineTo(sx * 15, -48); ctx.quadraticCurveTo(sx * 16, -60, sx * 11 - 3, -70); ctx.fill();
      ctx.beginPath(); ctx.arc(sx * 17, -46 + 4 * q.tears, 4.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  // cheeks + beak
  ctx.fillStyle = 'rgba(255,120,170,0.5)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 25, -62, 6, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  const open = q.mouth === 'open';
  piece(ctx, cutPoly([[-7, -67], [7, -67], [0, open ? -61 : -58]], 5126, 0.2, 6), '#FF9A1F', { margin: 1.5, grainA: 0 });
  if (open) piece(ctx, cutPoly([[-6, -60], [6, -60], [0, -53]], 5127, 0.2, 6), '#E0620A', { margin: 1.5, grainA: 0 });
  // knitted scarf: a band round the neck with white stripes, and one tail
  if (q.scarf) {
    withShadow(ctx, 3, 0.22);
    piece(ctx, cutPoly([[-37, -52], [-18, -56], [18, -56], [37, -52], [36, -42], [18, -38], [-18, -38], [-36, -42]], 5130, 0.4, 8), q.scarf, { margin: 2, grainA: 0.05 });
    piece(ctx, cutPoly([[14, -44], [28, -46], [32, -16], [20, -14]], 5131, 0.3, 6), q.scarf, { margin: 2, grainA: 0.05 });
    noShadow(ctx);
    ctx.strokeStyle = 'rgba(255,253,248,0.8)'; ctx.lineWidth = 3.5;
    for (const dx of [-22, -8, 8, 22]) { ctx.beginPath(); ctx.moveTo(dx, -55); ctx.lineTo(dx, -39); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(20, -26); ctx.lineTo(31, -27); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ ice bricks
export function drawBrick(ctx, x, y, o = {}) {
  const { s = 1, slush = 0, hard = 0, rot = 0, glow = 0, glowCol = '190,240,255', tag = 0, tagCol = '#FFFFFF', seed = 0, drip = 0 } = o;
  const w = BRICK.w, h = BRICK.h;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, w * 1.05);
    g.addColorStop(0, `rgba(${glowCol},${0.7 * glow})`); g.addColorStop(1, `rgba(${glowCol},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 1.05, 0, Math.PI * 2); ctx.fill();
  }
  // a slushy brick sags: the top dips, the bottom bulges, the corners round off
  const pts = [];
  const N = 10;
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([lerp(-w / 2, w / 2, u), -h / 2 + slush * 9 * Math.sin(Math.PI * u)]); }
  for (let i = 0; i <= 4; i++) { const u = i / 4; pts.push([w / 2 + slush * 3 * Math.sin(Math.PI * u), lerp(-h / 2, h / 2, u)]); }
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([lerp(w / 2, -w / 2, u), h / 2 + slush * 9 * Math.sin(Math.PI * u)]); }
  for (let i = 0; i <= 4; i++) { const u = i / 4; pts.push([-w / 2 - slush * 3 * Math.sin(Math.PI * u), lerp(h / 2, -h / 2, u)]); }
  const rounded = roundRectPts(-w / 2, -h / 2, w, h, 6 + 6 * slush);
  const shape = slush > 0.05 ? pts : rounded;
  withShadow(ctx, 4, 0.22, '20,60,90');
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, slush > 0.5 ? '#C7EEF8' : '#E4F7FD'); g.addColorStop(1, slush > 0.5 ? '#86CDE6' : '#A9DDF0');
  piece(ctx, cutPoly(shape, 5200 + seed, 0.4, 8), g, { margin: 2.2 * (1 - 0.6 * slush), grainA: 0.04, edge: 'rgba(40,110,150,0.45)' });
  noShadow(ctx);
  if (tag > 0) {
    // a little snowflake sticker in its penguin's scarf colour (whose pair it is)
    ctx.save(); ctx.globalAlpha *= tag; drawFlake(ctx, w / 2 - 12, -h / 2 + 10, 7, 0.3, 1, tagCol, 2.6); ctx.restore();
  }
  // shine: crisp white streaks when frozen hard
  ctx.save(); ctx.globalAlpha *= 0.35 + 0.65 * hard;
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-w / 2 + 8, -h / 2 + 7 + slush * 4); ctx.lineTo(-w / 2 + 24, -h / 2 + 7 + slush * 5); ctx.stroke();
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w / 2 + 8, -h / 2 + 13 + slush * 4); ctx.lineTo(-w / 2 + 14, -h / 2 + 13 + slush * 4); ctx.stroke();
  ctx.restore();
  if (hard > 0.6) {
    ctx.strokeStyle = `rgba(255,255,255,${0.6 * hard})`; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(w / 2 - 6, h / 2 - 5); ctx.lineTo(w / 2 - 18, h / 2 - 5); ctx.stroke();
  }
  // drips hanging under a slushy brick
  if (slush > 0.2) {
    ctx.fillStyle = 'rgba(120,200,235,0.9)';
    for (const [dx, ph] of [[-16, 0], [10, 0.45], [22, 0.8]]) {
      const u = (drip + ph) % 1;
      const len = 5 + 14 * u;
      ctx.beginPath(); ctx.ellipse(dx, h / 2 + 4 * slush + len * 0.5, 3, len * 0.5 + 2, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}
/** a slushy brick flopped over the penguin's head (u = 0 on top, 1 slumped over the eyes) */
export function drawJelly(ctx, x, y, s, u, wob = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + 0.08 * wob), s * (1 - 0.06 * wob));
  const sag = 26 * u;
  const pts = [];
  for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI; pts.push([Math.cos(a) * (36 + 4 * u), -12 + Math.sin(a) * (20 - 6 * u)]); }
  pts.push([38, -6 + sag], [30, 6 + sag * 1.1], [18, 2 + sag * 0.9], [6, 10 + sag * 1.15], [-8, 4 + sag], [-22, 12 + sag * 1.05], [-34, 2 + sag * 0.9], [-39, -6 + sag * 0.6]);
  withShadow(ctx, 4, 0.22, '20,60,90');
  const g = ctx.createLinearGradient(0, -34, 0, 20 + sag);
  g.addColorStop(0, '#C7EEF8'); g.addColorStop(1, '#86CDE6');
  ctx.globalAlpha *= 0.94;
  piece(ctx, cutPoly(pts, 5250, 0.3, 6), g, { margin: 1.4, grainA: 0.03, edge: 'rgba(40,110,150,0.4)' });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -22); ctx.quadraticCurveTo(-10, -28, 4, -27); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ snowflake
export function drawFlake(ctx, x, y, r, rot = 0, a = 1, col = '#FFFFFF', lw = null) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  ctx.strokeStyle = col; ctx.lineWidth = lw ?? Math.max(1.2, r * 0.22); ctx.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    ctx.save(); ctx.rotate((k * Math.PI) / 3);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.28, -r * 0.8); ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.28, -r * 0.8); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ snow cloud
const CLOUD_BUMPS = [[-118, 14, 56], [-70, -26, 68], [-6, -50, 80], [66, -30, 70], [118, 8, 58], [-40, 22, 70], [44, 24, 72]];
export function drawCloud(ctx, x, y, s, q = {}) {
  const { face = 'sleep', puff = 0, squash = 0, look = [0, 0] } = q;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + 0.1 * puff + 0.06 * squash), s * (1 + 0.08 * puff - 0.08 * squash));
  withShadow(ctx, 10, 0.25, '40,60,110');
  // underside (grey-blue), then the white puffs on top
  piece(ctx, cutPoly(roundRectPts(-160, 10, 320, 62, 31), 5301, 0.8, 12), '#C5D3EE', { margin: 3, grainA: 0.05, edge: 'rgba(60,80,130,0.35)' });
  noShadow(ctx);
  CLOUD_BUMPS.forEach(([bx, by, br], k) => piece(ctx, cutCircle(bx, by, br, br * 0.92, 5310 + k, 0.8, 30), k > 4 ? '#F7FAFF' : '#EEF4FF', { margin: k > 4 ? 0 : 3, grainA: 0.04, edge: k > 4 ? null : 'rgba(60,80,130,0.3)' }));
  // face
  ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineCap = 'round';
  const ey = -6;
  for (const sx of [-1, 1]) {
    const ex = sx * 34 + look[0] * 4;
    if (face === 'sleep') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, ey - 3, 10, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); }
    else if (face === 'happy') { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(ex, ey + 5, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    else if (face === 'ah' || face === 'choo') {
      // squeezed shut: > <
      ctx.lineWidth = 4.5; ctx.beginPath();
      ctx.moveTo(ex - sx * 10, ey - 8); ctx.lineTo(ex + sx * 5, ey); ctx.lineTo(ex - sx * 10, ey + 8); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(ex, ey + look[1] * 3, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex + 3, ey - 3 + look[1] * 3, 3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = INK;
    }
  }
  ctx.fillStyle = 'rgba(255,150,190,0.55)'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 58, 14, 12, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  // nose (the tickle target) and mouth
  ctx.fillStyle = '#DCE6FA'; ctx.beginPath(); ctx.arc(0, 10, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(60,80,130,0.5)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#5A2A5E';
  if (face === 'choo') { ctx.beginPath(); ctx.ellipse(0, 40, 22, 17, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (face === 'ah') { ctx.beginPath(); ctx.ellipse(0, 38, 13, 10 + 4 * puff, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (face === 'sleep') { ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 30, 8, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
  else { ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 28, 13, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); }
  ctx.restore();
}
/** the point of the cloud's nose and mouth in world coords */
export const cloudNose = (x, y, s) => [x, y + 10 * s];
export const cloudMouth = (x, y, s) => [x, y + 40 * s];

// ------------------------------------------------------------------ sun
export function drawSun(ctx, x, y, r, q = {}) {
  const { rot = 0, sweat = 0, mood = 'hot', dim = 0 } = q;
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha *= 1 - 0.55 * dim;
  const gl = ctx.createRadialGradient(0, 0, r * 0.8, 0, 0, r * 2.6);
  gl.addColorStop(0, `rgba(255,214,90,${0.5 * (1 - dim)})`); gl.addColorStop(1, 'rgba(255,214,90,0)');
  ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, r * 2.6, 0, Math.PI * 2); ctx.fill();
  withShadow(ctx, 6, 0.22);
  ctx.save(); ctx.rotate(rot);
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI * 2) / 12;
    const rr = r * (k % 2 ? 1.32 : 1.48);
    piece(ctx, [[Math.cos(a - 0.13) * r * 0.92, Math.sin(a - 0.13) * r * 0.92], [Math.cos(a) * rr, Math.sin(a) * rr], [Math.cos(a + 0.13) * r * 0.92, Math.sin(a + 0.13) * r * 0.92]], '#FFB12E', { margin: 2, grainA: 0.04, edge: 'rgba(170,90,10,0.35)' });
  }
  ctx.restore();
  piece(ctx, cutCircle(0, 0, r, r, 5401, 0.8, 40), '#FFD24A', { margin: 3, grainA: 0.06, edge: 'rgba(170,90,10,0.4)' });
  noShadow(ctx);
  // face: hot (a cheeky grin, squinting) or smile
  ctx.strokeStyle = '#8A4B10'; ctx.lineWidth = r * 0.07; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * r * 0.32, -r * 0.1, r * 0.13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
  const hot = mood === 'hot' ? sweat : 0;
  if (hot > 0.5) {
    // panting: an open mouth with a little tongue out
    ctx.fillStyle = '#8A2E1A';
    ctx.beginPath(); ctx.moveTo(-r * 0.3, r * 0.22); ctx.quadraticCurveTo(0, r * 0.78, r * 0.3, r * 0.22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FF7A8A';
    ctx.beginPath(); ctx.ellipse(r * 0.04, r * 0.5, r * 0.15, r * 0.12, 0, 0, Math.PI * 2); ctx.fill();
  } else { ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.36, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke(); }
  ctx.fillStyle = `rgba(255,90,70,${0.45 + 0.3 * hot})`; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * r * 0.55, r * 0.2, r * 0.16, r * 0.1, 0, 0, Math.PI * 2); ctx.fill(); }
  if (mood === 'hot' && sweat > 0) {
    ctx.fillStyle = `rgba(120,200,255,${0.95 * sweat})`; ctx.strokeStyle = `rgba(40,110,190,${0.6 * sweat})`; ctx.lineWidth = r * 0.03;
    for (const [dx, dy, k] of [[0.66, -0.46, 1.25], [-0.74, -0.32, 1.0], [0.82, 0.1, 0.8]]) {
      const px = dx * r, py = dy * r, d = r * k;
      ctx.beginPath(); ctx.moveTo(px, py - d * 0.2); ctx.quadraticCurveTo(px + d * 0.13, py + d * 0.03, px, py + d * 0.08); ctx.quadraticCurveTo(px - d * 0.13, py + d * 0.03, px, py - d * 0.2); ctx.fill(); ctx.stroke();
    }
  }
  ctx.restore();
}
