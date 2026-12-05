// Cut-paper croc (new for english-32): a goofy purple crocodile head in profile, built like the approved puppets —
// layered paper with white cut margins, soft offset shadows, a brass split pin at the jaw hinge. Big round eyes on top,
// rounded teeth in a friendly zig-zag, nostril bumps, back ridges trailing in the water.
// drawCroc(ctx, c) with c = { x, y (waterline under the head), s, dir (1 faces right, −1 faces left), open (0..1 jaw),
//   rise (0 = only the eyes above the water, 1 = the whole head up), eyes: open|wide|sly|closed|happy|dizzy|ouch, look [dx, dy],
//   chip (a chipped tooth), ridges (bool), tilt (rad, nose up), t (frame, for the dizzy spirals and water bob) }
// Everything below the waterline is clipped away, so the croc really sits in the river.
import { C, cutPoly, cutCircle, piece, withShadow, noShadow, splitPin } from './craft.mjs';
import { clamp, lerp } from './util.mjs';

export const CROC = '#7B4BDC', CROC_LT = '#A47CF2', CROC_DK = '#4E2AA8', CROC_BELLY = '#CDB2FF';

function teeth(ctx, x0, x1, y, down, chip = -1) {
  // rounded paper teeth along a jaw edge (down: pointing down from the upper jaw)
  let i = 0;
  for (let x = x0; x <= x1; x += 34, i++) {
    const h = i === chip ? 8 : 20;
    const pts = down ? [[x - 11, y], [x + 11, y], [x + 1, y + h]] : [[x - 11, y], [x + 11, y], [x - 1, y - h]];
    piece(ctx, cutPoly(pts, 4700 + i + (down ? 0 : 50), 0.3, 6), '#FFFDF8', { margin: 0, grainA: 0.02, edge: 'rgba(60,30,90,0.35)' });
    if (i === chip) { ctx.strokeStyle = 'rgba(60,30,90,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 9, y + 6); ctx.lineTo(x - 3, y + 3); ctx.lineTo(x + 3, y + 8); ctx.lineTo(x + 9, y + 4); ctx.stroke(); }
  }
}

function eye(ctx, ex, ey, r, kind, look, t, far) {
  withShadow(ctx, 5, 0.25);
  piece(ctx, cutCircle(ex, ey, r + 12, r + 10, 4800 + (far ? 1 : 0), 0.6, 28), far ? CROC_DK : CROC, { margin: 2.5, grainA: 0.06 });
  noShadow(ctx);
  ctx.lineCap = 'round'; ctx.strokeStyle = C.ink;
  if (kind === 'closed' || kind === 'happy') {
    ctx.lineWidth = 5; ctx.beginPath();
    if (kind === 'happy') ctx.arc(ex, ey + 6, r * 0.7, Math.PI * 1.15, Math.PI * 1.85); else ctx.arc(ex, ey - 4, r * 0.7, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke(); return;
  }
  if (kind === 'ouch') {
    // squeezed shut: a '>' chevron pointing forward
    ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(ex - r * 0.55, ey - r * 0.5); ctx.lineTo(ex + r * 0.45, ey); ctx.lineTo(ex - r * 0.55, ey + r * 0.5); ctx.stroke(); return;
  }
  const big = kind === 'wide' ? 1.15 : 1;
  ctx.beginPath(); ctx.arc(ex, ey, r * big, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
  if (kind === 'dizzy') {
    ctx.lineWidth = 3.5; ctx.beginPath();
    for (let a = 0; a < Math.PI * 5; a += 0.2) { const rr = (a / (Math.PI * 5)) * r * 0.8, aa = a + t * 0.5 * (far ? -1 : 1); const px = ex + Math.cos(aa) * rr, py = ey + Math.sin(aa) * rr; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); return;
  }
  const [lx, ly] = look;
  const pr = kind === 'wide' ? r * 0.32 : r * 0.46;
  ctx.beginPath(); ctx.arc(ex + clamp(lx, -1, 1) * r * 0.4, ey + clamp(ly, -1, 1) * r * 0.4, pr, 0, Math.PI * 2); ctx.fillStyle = C.ink; ctx.fill();
  ctx.beginPath(); ctx.arc(ex + clamp(lx, -1, 1) * r * 0.4 + pr * 0.35, ey + clamp(ly, -1, 1) * r * 0.4 - pr * 0.35, pr * 0.35, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  if (kind === 'sly') { ctx.fillStyle = far ? CROC_DK : CROC_LT; ctx.beginPath(); ctx.ellipse(ex, ey - r * 0.25, r * 1.08, r * 0.8, 0, Math.PI, 0); ctx.fill(); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(ex - r, ey - r * 0.2); ctx.lineTo(ex + r, ey - r * 0.25); ctx.stroke(); }
}

export function drawCroc(ctx, c) {
  const s = c.s ?? 1, dir = c.dir ?? 1, open = clamp(c.open ?? 0), rise = clamp(c.rise ?? 1), t = c.t ?? 0;
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.scale(s * dir, s);
  // back ridges trailing behind the head, always at the waterline
  if (c.ridges !== false) {
    for (let k = 0; k < 4; k++) {
      const bx = -210 - 64 * k, bob = 3 * Math.sin(t * 0.12 + k);
      piece(ctx, cutPoly([[bx - 26, 4], [bx - 6, -20 + bob - 4 * (k === 0)], [bx + 4, -24 + bob], [bx + 22, 4]], 4900 + k, 0.4, 6), CROC_DK, { margin: 2, grainA: 0.05 });
    }
  }
  // clip to above the water
  ctx.beginPath(); ctx.rect(-700, -900, 1500, 900 + 4); ctx.clip();
  ctx.translate(0, lerp(118, -62, rise) + 2 * Math.sin(t * 0.1));
  ctx.rotate(-(c.tilt || 0));
  const hinge = [-112, -6];
  const upA = -open * 0.62, loA = open * 0.1;
  // lower jaw (behind) — rotates down a little
  ctx.save(); ctx.translate(...hinge); ctx.rotate(loA); ctx.translate(-hinge[0], -hinge[1]);
  withShadow(ctx, 6, 0.28);
  piece(ctx, cutPoly([[-140, 6], [-100, -2], [290, 4], [306, 14], [292, 30], [240, 40], [-60, 46], [-130, 28]], 4601, 0.8, 12), CROC_DK, { margin: 3, grainA: 0.06 });
  noShadow(ctx);
  piece(ctx, cutPoly([[-60, 26], [240, 24], [230, 36], [-50, 40]], 4602, 0.5, 10), CROC_BELLY, { grainA: 0.04, edge: null });
  // mouth inside + tongue (visible when open)
  teeth(ctx, 10, 270, 0, false);
  ctx.restore();
  // mouth: a rounded pink throat between the jaws; the front stays open between the teeth
  if (open > 0.05) {
    ctx.save();
    const L = 240, tipU = [hinge[0] + Math.cos(upA) * L, hinge[1] + Math.sin(upA) * L];
    const tipL = [hinge[0] + Math.cos(loA) * L, hinge[1] + Math.sin(loA) * L + 4];
    const mid = [hinge[0] + Math.cos((upA + loA) / 2) * L * 1.12, hinge[1] + Math.sin((upA + loA) / 2) * L * 1.12];
    ctx.fillStyle = '#8E1E57';
    ctx.beginPath(); ctx.moveTo(hinge[0] - 6, hinge[1] + 2); ctx.lineTo(...tipU); ctx.quadraticCurveTo(mid[0], mid[1], ...tipL); ctx.closePath(); ctx.fill();
    // tongue
    const tg = [hinge[0] + Math.cos(loA) * 150, hinge[1] + Math.sin(loA) * 150 - 6];
    ctx.fillStyle = '#FF7FA8'; ctx.beginPath(); ctx.ellipse(tg[0], tg[1] - 4, 70, 16 + 8 * open, loA - 0.1 * open, Math.PI, Math.PI * 2.0); ctx.fill();
    ctx.restore();
  }
  // upper jaw + skull — rotates up around the hinge
  ctx.save(); ctx.translate(...hinge); ctx.rotate(upA); ctx.translate(-hinge[0], -hinge[1]);
  teeth(ctx, 14, 280, -2, true, c.chip ? 3 : -1);
  withShadow(ctx, 8, 0.3);
  const g = ctx.createLinearGradient(0, -110, 0, 0);
  g.addColorStop(0, CROC_LT); g.addColorStop(1, CROC);
  piece(ctx, cutPoly([[-150, 10], [-158, -40], [-128, -84], [-70, -96], [40, -78], [200, -58], [262, -60], [306, -40], [312, -14], [300, 0], [-110, 0]], 4603, 1, 14), g, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  // scales (lighter paper dots) and nostril bumps
  for (const [dx, dy, r] of [[-90, -54, 10], [-40, -60, 8], [20, -52, 9], [80, -44, 8], [140, -38, 7], [-60, -26, 7], [50, -22, 6], [190, -26, 6]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(205,178,255,0.45)'; ctx.fill(); }
  piece(ctx, cutCircle(262, -62, 18, 13, 4604, 0.4, 16), CROC, { margin: 2, grainA: 0.05 });
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(266, -66, 5, 3.5, 0.3, 0, Math.PI * 2); ctx.fill();
  // smile line at the back of the mouth + blush
  ctx.strokeStyle = 'rgba(42,22,80,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-104, -4); ctx.quadraticCurveTo(-128, -16, -124, -30); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-84, -30, 14, 8, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,120,170,0.45)'; ctx.fill();
  // eyes on top of the head (far eye first)
  const ek = c.eyes || 'open', lk = c.look || [0, 0];
  eye(ctx, -88, -110, 26, ek, lk, t, true);
  eye(ctx, -44, -104, 30, ek, lk, t, false);
  ctx.restore();
  splitPin(ctx, hinge[0] + 6, hinge[1] - 4, 6);
  ctx.restore();
  if (rise > 0.4) {
    ctx.save(); ctx.translate(c.x, c.y); ctx.scale(s * dir, s);
    ctx.fillStyle = 'rgba(240,253,255,0.95)';
    for (let k = 0; k < 11; k++) { const fx = -150 + k * 42, r = 13 + 6 * Math.sin(k * 1.7 + t * 0.4); ctx.beginPath(); ctx.arc(fx, 2 + 3 * Math.sin(k * 2.3), r * (0.6 + 0.4 * rise), 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
}
