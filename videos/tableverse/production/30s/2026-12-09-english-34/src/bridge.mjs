// Props for "Light the Bridge!" (english-33 → english-34): paper lanterns (unlit / lit with a warm halo), the bridge
// posts with a hook arm, number tags, little wagons (two lantern poles each) and a sleepy cut-paper owl. Built like the
// approved puppets: white cut margins, soft offset layer shadows, brass split pins.
import { C, cutPoly, cutCircle, roundRectPts, piece, withShadow, noShadow, splitPin, label } from './craft.mjs';
import { clamp, lerp, D2R } from './util.mjs';

export const WARM = '#FFD25A', WARM_HI = '#FFF3B8', LANTERN_CAP = '#3A1F7A';
export const WOOD = '#8A5A33', WOOD_DK = '#5E3A1E', WOOD_LT = '#B07A4A';

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(clamp(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt, 0, 255));
  r = f(r); g = f(g); b = f(b);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** A paper lantern hanging from (x, y) (its ring). lit 0..1 (0 = dark glass), s = scale. */
export function drawLantern(ctx, x, y, s = 1, lit = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0)); ctx.scale(s, s);
  // ring
  ctx.strokeStyle = LANTERN_CAP; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.arc(0, 4, 5, 0, Math.PI * 2); ctx.stroke();
  withShadow(ctx, 4, 0.22);
  piece(ctx, cutPoly([[-12, 8], [12, 8], [17, 18], [-17, 18]], 3301, 0.3, 6), LANTERN_CAP, { margin: 2, grainA: 0.04 });
  // glass body
  const glass = lit > 0.02 ? (() => { const g = ctx.createRadialGradient(0, 34, 2, 0, 34, 22); g.addColorStop(0, WARM_HI); g.addColorStop(0.6, lerpCol('#5B6C9A', WARM, lit)); g.addColorStop(1, lerpCol('#46557F', '#F39A2B', lit)); return g; })() : '#4D5C88';
  piece(ctx, cutPoly(roundRectPts(-16, 17, 32, 34, 9), 3302, 0.4, 8), glass, { margin: 2, grainA: 0.05 });
  noShadow(ctx);
  // frame ribs
  ctx.strokeStyle = 'rgba(58,31,122,0.75)'; ctx.lineWidth = 2.2;
  for (const rx of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(rx, 19); ctx.lineTo(rx, 49); ctx.stroke(); }
  if (lit > 0.02) { ctx.fillStyle = `rgba(255,255,235,${0.85 * lit})`; ctx.beginPath(); ctx.ellipse(0, 36, 5, 8, 0, 0, Math.PI * 2); ctx.fill(); }
  piece(ctx, cutPoly([[-14, 50], [14, 50], [10, 58], [-10, 58]], 3303, 0.3, 6), LANTERN_CAP, { margin: 1.5, grainA: 0.04 });
  ctx.restore();
}
function lerpCol(a, b, t) {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const A = p(a), B = p(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(t)))).join(',')})`;
}
/** additive halo for a lit lantern whose ring is at (x, y) */
export function lanternHalo(ctx, x, y, s, lit, r = 120) {
  if (lit <= 0.01) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const cy = y + 34 * s;
  const g = ctx.createRadialGradient(x, cy, 4, x, cy, r * s);
  g.addColorStop(0, `rgba(255,214,110,${0.55 * lit})`); g.addColorStop(0.35, `rgba(255,170,60,${0.2 * lit})`); g.addColorStop(1, 'rgba(255,150,40,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, cy, r * s, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** A bridge post standing on the deck at (x, deckY): height h above the deck, hook arm to the right at the top. */
export function postGeom(x, deckY, h = 128) { return { top: deckY - h, hook: [x + 24, deckY - h + 14] }; }
export function drawPost(ctx, x, deckY, h = 128, seed = 1) {
  const top = deckY - h;
  withShadow(ctx, 5, 0.3);
  piece(ctx, cutPoly(roundRectPts(x - 9, top, 18, h + 46, 4), 3400 + seed, 0.6, 10), WOOD, { margin: 2.5, grainA: 0.12 });
  noShadow(ctx);
  ctx.fillStyle = 'rgba(255,220,170,0.22)'; ctx.fillRect(x - 6, top + 4, 4, h + 36);
  // cap + hook arm
  piece(ctx, cutPoly(roundRectPts(x - 13, top - 8, 26, 12, 4), 3420 + seed, 0.4, 8), WOOD_DK, { margin: 2, grainA: 0.08 });
  ctx.strokeStyle = WOOD_DK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 6, top + 10); ctx.lineTo(x + 26, top + 10); ctx.stroke();
  ctx.strokeStyle = '#2B1A55'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 24, top + 10); ctx.lineTo(x + 24, top + 16); ctx.arc(x + 21, top + 16, 3, 0, Math.PI * 0.9); ctx.stroke();
}

/** round number tag (metre marks / counters) */
export function drawTag(ctx, x, y, text, col, scale = 1, big = false, o = {}) {
  if (scale <= 0.01) return;
  const r = big ? 27 : 19, fs = big ? 31 : 22;
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutCircle(0, 0, r, r, 3500 + text.length * 7 + (big ? 1 : 0), 0.4, 26), o.fill || '#FFFDF8', { margin: 2.5, grainA: 0.04, edge: col });
  noShadow(ctx);
  ctx.lineWidth = big ? 4 : 3; ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, Math.PI * 2); ctx.stroke();
  label(ctx, text, 0, 2, fs, { fill: o.ink || col });
  ctx.restore();
}

/**
 * A little wagon whose floor sits at (x, y) (wheels on the ground at y). s = scale. col = body colour.
 * lanterns: [litFront, litBack] (null = no lantern on that pole). kit: draw callback for the passenger (in wagon coords).
 * Returns the two lantern ring positions in caller coords.
 */
export function wagonLanternPts(x, y, s, wheelRot = 0) { return [[x + 52 * s, y - 128 * s], [x - 52 * s, y - 128 * s]]; }
export function drawWagon(ctx, x, y, s, col, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = o.bob || 0;
  ctx.translate(0, -bob);
  // lantern poles (behind the body)
  ctx.strokeStyle = WOOD_DK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [1, -1]) { ctx.beginPath(); ctx.moveTo(sx * 50, -40); ctx.lineTo(sx * 50, -132); ctx.lineTo(sx * 58, -132); ctx.stroke(); }
  // passenger peeks over the rim (drawn before the front panel)
  if (o.kit) { ctx.save(); o.kit(ctx); ctx.restore(); }
  // body
  withShadow(ctx, 6, 0.3);
  piece(ctx, cutPoly([[-60, -78], [60, -78], [54, -28], [-54, -28]], 3600 + (o.seed || 0), 0.6, 10), col, { margin: 3, grainA: 0.08 });
  noShadow(ctx);
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-56, -76, 112, 8);
  ctx.strokeStyle = 'rgba(42,22,80,0.35)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-52, -52); ctx.lineTo(52, -52); ctx.stroke();
  // wheels
  const wr = (o.wheel || 0);
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.translate(sx * 34, -22); ctx.rotate(wr);
    withShadow(ctx, 4, 0.3);
    piece(ctx, cutCircle(0, 0, 22, 22, 3610 + sx, 0.4, 28), WOOD_DK, { margin: 2.5, grainA: 0.06 });
    noShadow(ctx);
    ctx.strokeStyle = WOOD_LT; ctx.lineWidth = 3;
    for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 15, Math.sin(a) * 15); ctx.lineTo(-Math.cos(a) * 15, -Math.sin(a) * 15); ctx.stroke(); }
    splitPin(ctx, 0, 0, 4.5);
    ctx.restore();
  }
  ctx.restore();
  // lanterns on the poles (caller coords so they can be lit/removed independently)
  const pts = [[x + 58 * s, y - (132 + bob) * s], [x - 42 * s, y - (132 + bob) * s]];
  (o.lanterns || []).forEach((lt, i) => { if (lt !== null && lt !== undefined) drawLantern(ctx, pts[i][0], pts[i][1], 0.9 * s, lt); });
  return pts;
}

/** sleepy cut-paper owl standing on (x, y) (feet). eyes: open|half|closed|wide|glow (only glowing eyes, in the dark) */
export function drawOwl(ctx, o) {
  const s = o.s ?? 1;
  ctx.save(); ctx.translate(o.x, o.y - (o.hop || 0)); ctx.rotate((o.rot || 0) * D2R); ctx.scale(s * (o.dir || 1), s);
  const flap = o.flap || 0; // 0 folded .. 1 wings up
  const body = '#6B4A9E', belly = '#D9C6F2', dk = '#4A2F78';
  if (!o.eyesOnly) {
    // wings
    for (const sx of [-1, 1]) {
      ctx.save(); ctx.translate(sx * 30, -52); ctx.rotate(sx * lerp(0.15, 1.9, flap));
      withShadow(ctx, 4, 0.25);
      piece(ctx, cutPoly([[0, 0], [sx * 8, 14], [sx * 6, 44], [sx * -6, 52], [sx * -10, 30]], 3700 + sx, 0.5, 8), dk, { margin: 2.5, grainA: 0.06 });
      noShadow(ctx);
      ctx.restore();
    }
    withShadow(ctx, 6, 0.3);
    piece(ctx, cutCircle(0, -48, 34, 44, 3710, 0.7, 36), body, { margin: 3, grainA: 0.08 });
    noShadow(ctx);
    piece(ctx, cutCircle(0, -34, 22, 26, 3711, 0.4, 28), belly, { grainA: 0.04, edge: null });
    ctx.strokeStyle = 'rgba(107,74,158,0.6)'; ctx.lineWidth = 2;
    for (let r = 0; r < 3; r++) for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.arc(k * 10 + (r % 2) * 5, -46 + r * 11, 5, 0.2, Math.PI - 0.2); ctx.stroke(); }
    // ear tufts
    for (const sx of [-1, 1]) piece(ctx, cutPoly([[sx * 14, -86], [sx * 30, -104], [sx * 32, -80]], 3712 + sx, 0.3, 6), dk, { margin: 2, grainA: 0.05 });
    // feet
    ctx.fillStyle = C.orange; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 10, -3, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  // face discs + eyes
  const ey = o.eyes || 'open';
  for (const sx of [-1, 1]) {
    const ex = sx * 15, eyY = -64;
    if (!o.eyesOnly) { ctx.fillStyle = '#F3E9FF'; ctx.beginPath(); ctx.arc(ex, eyY, 15, 0, Math.PI * 2); ctx.fill(); }
    if (ey === 'closed') { ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, eyY - 2, 8, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); continue; }
    const rr = ey === 'wide' ? 12 : 10.5;
    if (ey === 'glow' || o.glow) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(ex, eyY, 2, ex, eyY, 26); g.addColorStop(0, 'rgba(255,240,120,0.9)'); g.addColorStop(1, 'rgba(255,220,60,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, eyY, 26, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.arc(ex, eyY, rr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#B98A00'; ctx.lineWidth = 1.5; ctx.stroke();
    const [lx, ly] = o.look || [0, 0];
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lx * 3, eyY + ly * 3, ey === 'wide' ? 4.5 : 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(ex + lx * 3 + 2, eyY + ly * 3 - 2, 2, 0, Math.PI * 2); ctx.fill();
    if (ey === 'half') { ctx.fillStyle = o.eyesOnly ? '#2A1B55' : '#F3E9FF'; ctx.beginPath(); ctx.rect(ex - 13, eyY - 13, 26, 12); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ex - 11, eyY - 1); ctx.lineTo(ex + 11, eyY - 1); ctx.stroke(); }
  }
  if (!o.eyesOnly) {
    // beak
    piece(ctx, cutPoly([[-6, -54], [6, -54], [0, o.hoot ? -40 : -44]], 3720, 0.2, 4), C.orange, { margin: 1.5, grainA: 0.03 });
    if (o.hoot) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.ellipse(0, -46, 4, 3, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}
