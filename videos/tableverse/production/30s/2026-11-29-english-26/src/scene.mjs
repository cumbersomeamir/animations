// "How Many Costumes?" (a penguin star has 4 hats and 5 scarves; one costume = one hat + one scarf; each hat goes with
// every scarf, so each hat makes a row of 5 costumes and the 4 hats make 4 rows of 5 = 20 — not 4 + 5 = 9) — Pop-up
// Counting Storybook (english-26). Entertainment first: a penguin star on a revolving stage tries the top hat with each
// scarf; every spin ends in a camera flash from the tiny penguin crew and the photo flies to the costume board, where
// the hat's row meets the scarf's column. Beat-synced cuts; sharp close-ups.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawPenguin, drawHat, drawScarfHanging, drawMini, drawCamera, BODY } from './penguin.mjs';
import * as T from './timeline.mjs';
import { W, H } from './timeline.mjs';
import {
  C, FONT, applyGrain, cutPoly, cutCircle, roundRectPts, pathFrom, piece, withShadow, noShadow, splitPin,
  sparkle, label, measure, scoreLine,
} from './craft.mjs';
import { drawBaker } from './baker.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
let ICON = null;
export async function init() {
  ICON = await loadImage(path.join(HERE, '..', '..', '..', '..', 'assets', 'icon.png'));
}

// ------------------------------------------------------------------ layout (world px)
const CX = 500; // caption centre (captions live in x 100–900)
const CAP_Y = 372; // caption centre: the upper band y ≈ 280–460
const BOOK = { x: 30, y: 448, w: 1020, bot: 1500 }; // backdrop page
const BAR_Y = 412;
const RES = 2; // cached page texture at 2× so the close-ups stay sharp
const BOARD = { x0: 120, x1: 960, y0: 668, y1: 1292 }; // the costume board on the upright page
const RAIL_Y = 704; // scarf hooks
const colX = (j) => 338 + 136 * j; // scarf j = column j
const HAT_X = 200;
const rowY = (i) => 884 + 110 * i; // hat i = row i
const CELL = { w: 118, h: 98 };
// the revolving stage, the star, the crew camera and the placard stand on the flat (floor) page in front of the book
const TT = { x: 560, y: 1606, rx: 250, ry: 48, side: 24 };
const STAR = { x: 560, y: 1600, s: 1.2 };
const CAM = { x: 884, y: 1546, s: 0.85 }; // crew camera (lens faces the star)
const CREW = { x: 962, y: 1652, s: 0.56 };
const PLACARD = { x: 560, w: 360, h: 110, hinge: 1622 };
const BAKER = { x: 150, y: 1730, s: 0.7 };

// ------------------------------------------------------------------ helpers
const TEX = {};
function texCanvas(key, w, h) {
  if (!TEX[key]) TEX[key] = createCanvas(w, h);
  const c = TEX[key];
  const x = c.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, w, h);
  return c;
}
function pulse(f, f0, len = 18) {
  const t = f - f0;
  return t >= 0 && t < len ? Math.sin((Math.PI * t) / len) : 0;
}
function decay(f, f0, len) {
  const t = f - f0;
  return t >= 0 && t < len ? 1 - t / len : 0;
}
function cardTex(key, w, h, draw, fill = C.cream, border = C.violet) {
  const c = texCanvas(key, w, h);
  const x = c.getContext('2d');
  piece(x, cutPoly(roundRectPts(3, 3, w - 6, h - 6, 26), key.length * 7, 1.1, 14), border, { grainA: 0.06 });
  piece(x, cutPoly(roundRectPts(10, 10, w - 20, h - 20, 20), key.length * 7 + 1, 0.9, 14), fill, { grainA: 0.06 });
  draw(x);
  return c;
}
function eqText(x, parts, cx, cy, size) {
  x.save();
  x.font = `700 ${size}px ${FONT}`;
  const ws = parts.map(([t]) => x.measureText(t).width);
  let px = cx - ws.reduce((a, b) => a + b, 0) / 2;
  x.textBaseline = 'middle';
  parts.forEach(([t, col], i) => { x.fillStyle = col; x.fillText(t, px, cy); px += ws[i]; });
  x.restore();
}

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = E.inOutSine(prog(s.from, s.to, f));
  return { z: lerp(s.z[0], s.z[1], u), fx: lerp(s.f[0][0], s.f[1][0], u), fy: lerp(s.f[0][1], s.f[1][1], u) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ states
/** turntable spins [start, end]: one full turn each (row-1 snaps, the three row fills, the bow) */
const SPINS = [
  ...T.SNAP.map((t) => [t - T.SPIN, t]),
  ...T.ROWS.slice(1).map((t) => [t - T.SPIN, t]), // every spin ends facing front on its beat
  [T.SHOWTIME - T.SPIN, T.SHOWTIME],
];
function turns(f) { return SPINS.reduce((a, [s0, s1]) => a + clamp((f - s0) / (s1 - s0)), 0); }
function spinPhase(f) {
  for (const [s0, s1] of SPINS) if (f >= s0 && f < s1) return E.inOutSine((f - s0) / (s1 - s0));
  return 0;
}
/** the star's costume at frame f: hat index (or null) and scarf index (or null) */
function costume(f) {
  let hat = null, scarf = null;
  if (f >= T.TOPHAT_ON) hat = 0;
  for (let j = 0; j < 5; j++) if (f >= T.SNAP[j] - T.SPIN * 0.75) scarf = j; // swaps edge-on, a quarter into the spin
  for (let i = 1; i < 4; i++) {
    if (f >= T.ROWS[i] - T.SPIN * 0.75) hat = i; // swaps edge-on, a quarter into the spin
    for (let j = 0; j < 5; j++) if (f >= T.landAt(i, j) - 1 && f >= T.ROWS[i] - 5) scarf = j;
  }
  return { hat, scarf };
}
function starState(f) {
  const { hat, scarf } = costume(f);
  const p = { x: STAR.x, y: STAR.y, s: STAR.s, hat, scarf, spin: spinPhase(f), eyes: 'open', mouth: 'smile', flipL: 16, flipR: 16, lookX: 0, lookY: 0 };
  p.hop = 3 * Math.abs(Math.sin(f * 0.16));
  if (f > 40 && f % 77 < 3) p.eyes = 'closed';
  if (f < T.HEADLINE_OUT[1]) { p.lookY = -1; p.lookX = -0.6; p.mouth = 'o'; p.flipR = 120; p.flipL = 10; } // puzzled, looking up at the board
  if (f >= T.HATS_GLOW[0] && f < T.SCARVES_GLOW[0]) { p.lookX = -1; p.lookY = -1; }
  if (f >= T.SCARVES_GLOW[0] && f < 104) { p.lookX = 0.6; p.lookY = -1; }
  if (f >= T.GUESS && f < T.SHAKE[0]) { p.flipR = 140; p.mouth = 'open'; p.eyes = 'wide'; p.lookY = -0.5; } // "Nine?"
  if (f >= T.SHAKE[0] && f < T.SHAKE[1]) { p.lean = 12 * Math.sin(((f - T.SHAKE[0]) / (T.SHAKE[1] - T.SHAKE[0])) * Math.PI * 4); p.eyes = 'closed'; p.mouth = 'smile'; }
  if (f >= T.ITEM_BOUNCE0 && f < 198) { p.lookY = -1; p.lookX = f < T.ITEM_BOUNCE0 + 4 * T.ITEM_GAP ? -1 : 0.6; }
  if (f >= T.TOPHAT_ON && f < T.TOPHAT_ON + 10) { p.squash = 1 - 0.08 * pulse(f, T.TOPHAT_ON, 10); p.eyes = 'happy'; }
  // a beaming pose at each snap (the flash)
  for (const t of T.SNAP) { const d = decay(f, t, 14); if (d > 0) { p.eyes = 'happy'; p.mouth = 'open'; p.flipL = p.flipR = 16 + 70 * d; } }
  for (let i = 1; i < 4; i++) { const d = decay(f, T.ROWS[i], 14); if (d > 0) { p.eyes = 'happy'; p.mouth = 'open'; p.flipL = p.flipR = 16 + 70 * d; } }
  if (f >= T.SIGN[0] && f < T.SHOWTIME - 10) { p.flipL = p.flipR = 70; p.eyes = 'happy'; p.mouth = 'smile'; } // holding the placard
  if (f >= T.NOT_NINE && f < T.WAVE) { p.lean = 6 * Math.sin(f * 0.9); }
  if (f >= T.SHOWTIME + 4) { const b = pulse(f, T.SHOWTIME + 6, 30); p.lean = 0; p.squash = 1 - 0.12 * b; p.flipL = p.flipR = lerp(16, 120, Math.min(1, (f - T.SHOWTIME - 4) / 6)); p.eyes = 'happy'; p.mouth = 'open'; p.hop = 4 + 10 * Math.abs(Math.sin((f - T.SHOWTIME) * 0.3)); p.bowing = b; }
  return p;
}
function flashAmt(f) {
  let a = 0;
  for (const t of [...T.SNAP, T.SHOWTIME]) a = Math.max(a, decay(f, t, 9));
  return a;
}
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.27) st.rise = 0; // the pop-up baker lies folded flat during the closer shots
  if (f >= T.SHOWTIME && f < T.SHOWTIME + 50) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.SHOWTIME) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}

// ------------------------------------------------------------------ stage pieces
function drawPolaroid(ctx, x, y, i, j, o = {}) {
  const s = o.s ?? 1;
  ctx.save(); ctx.translate(x, y - (o.bob || 0)); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  withShadow(ctx, 5, 0.28);
  piece(ctx, cutPoly(roundRectPts(-CELL.w / 2, -CELL.h / 2, CELL.w, CELL.h, 4), 9600 + i * 5 + j, 0.4, 10), '#FFFDF8', { grainA: 0.04, edge: 'rgba(42,22,80,0.3)' });
  noShadow(ctx);
  const px = -CELL.w / 2 + 6, py = -CELL.h / 2 + 6, pw = CELL.w - 12, ph = CELL.h - 24;
  ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
  const g = ctx.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, '#E9DBFF'); g.addColorStop(1, '#C9F4F6');
  ctx.fillStyle = g; ctx.fillRect(px, py, pw, ph);
  drawMini(ctx, 0, py + ph * 0.56, 0.58, i, j, { blink: o.blink });
  ctx.restore();
  if (o.glow > 0.02) { ctx.save(); ctx.globalAlpha = o.glow; ctx.lineWidth = 6; ctx.strokeStyle = C.yellow; ctx.strokeRect(-CELL.w / 2 - 3, -CELL.h / 2 - 3, CELL.w + 6, CELL.h + 6); ctx.restore(); }
  splitPin(ctx, 0, -CELL.h / 2 + 2, 4);
  ctx.restore();
}
function itemPulse(f, k) {
  // k = 0..3 hats, 4..8 scarves: glow 0..1 and hop px for the many little cues
  let glow = 0, hop = 0;
  if (k < 4) glow = Math.max(glow, pulse(f, T.HATS_GLOW[0] + 3 * k, 16)); else glow = Math.max(glow, pulse(f, T.SCARVES_GLOW[0] + 4 * (k - 4), 16));
  const b = pulse(f, T.ITEM_BOUNCE0 + T.ITEM_GAP * k, 10);
  hop += 18 * b; glow = Math.max(glow, b);
  if (k === 0) glow = Math.max(glow, pulse(f, T.TOPHAT_ON - 8, 20));
  for (let j = 0; j < 5; j++) {
    const on = f >= T.SNAP[j] - T.SPIN && f < T.SNAP[j] + T.FLY + 4 ? 1 : 0;
    if (on && (k === 0 || k === 4 + j)) glow = Math.max(glow, 0.9);
  }
  for (let i = 1; i < 4; i++) if (k === i) glow = Math.max(glow, f >= T.ROWS[i] - 8 && f < T.ROWS[i] + 8 ? 0.9 : 0);
  if (k < 4) glow = Math.max(glow, pulse(f, T.HATS_PULSE + 4 * k, 16)); else glow = Math.max(glow, pulse(f, T.SCARVES_PULSE + 4 * (k - 4), 16));
  const wig = f >= T.NOT_NINE && f < T.NOT_NINE + 12 ? 0.12 * Math.sin((f - T.NOT_NINE) * 1.6) * (1 - (f - T.NOT_NINE) / 12) : 0;
  return { glow, hop, wig };
}
function glowDisc(ctx, x, y, r, a) {
  if (a < 0.02) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(255,236,130,${0.85 * a})`); g.addColorStop(1, 'rgba(255,236,130,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function slotVisible(f, i) { return f >= (i === 0 ? T.ROW1_SLOTS : T.ALL_SLOTS); }
function drawBoard(ctx, f) {
  // empty photo slots (dashed), shown once the try-ons start
  for (let i = 0; i < 4; i++) {
    if (!slotVisible(f, i)) continue;
    const a = clamp((f - (i === 0 ? T.ROW1_SLOTS : T.ALL_SLOTS)) / 8);
    for (let j = 0; j < 5; j++) {
      if (f >= T.landAt(i, j)) continue;
      ctx.save(); ctx.globalAlpha = 0.7 * a; ctx.setLineDash([9, 7]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(57,12,214,0.7)';
      ctx.beginPath(); ctx.roundRect(colX(j) - CELL.w / 2, rowY(i) - CELL.h / 2, CELL.w, CELL.h, 6); ctx.stroke(); ctx.restore();
    }
  }
  // the active hat → row and scarf → column guide lines while a costume is being made
  const guides = [];
  for (let j = 0; j < 5; j++) if (f >= T.SNAP[j] - T.SPIN && f < T.landAt(0, j) + 8) guides.push([0, j, clamp((f - (T.SNAP[j] - T.SPIN)) / 6)]);
  for (let i = 1; i < 4; i++) if (f >= T.ROWS[i] - 8 && f < T.ROWS[i] + 10) for (let j = 0; j < 5; j++) if (f >= T.landAt(i, j) - 4) guides.push([i, j, 0.8]);
  for (const [i, j, a] of guides) {
    ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([12, 8]); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(248,111,3,0.9)';
    ctx.beginPath(); ctx.moveTo(HAT_X + 46, rowY(i)); ctx.lineTo(colX(j) - CELL.w / 2 - 4, rowY(i)); ctx.stroke();
    ctx.strokeStyle = 'rgba(6,190,230,0.95)';
    ctx.beginPath(); ctx.moveTo(colX(j), RAIL_Y + 108); ctx.lineTo(colX(j), rowY(i) - CELL.h / 2 - 4); ctx.stroke();
    ctx.restore();
  }
  // hats on their pegs (rows) and scarves on their hooks (columns)
  for (let i = 0; i < 4; i++) {
    const p = itemPulse(f, i);
    glowDisc(ctx, HAT_X, rowY(i) - 4, 78, p.glow);
    ctx.save(); ctx.translate(HAT_X, rowY(i) + 32 - p.hop); ctx.rotate(p.wig); drawHat(ctx, i, 0, 0, 0.8 * (1 + 0.15 * p.glow)); ctx.restore();
    splitPin(ctx, HAT_X, rowY(i) + 38, 5);
  }
  for (let j = 0; j < 5; j++) {
    const p = itemPulse(f, 4 + j);
    glowDisc(ctx, colX(j), RAIL_Y + 48, 78, p.glow);
    drawScarfHanging(ctx, j, colX(j), RAIL_Y - p.hop, 1.08 * (1 + 0.12 * p.glow), 0.05 * Math.sin(f * 0.06 + j) + p.wig);
  }
  // the photos on the board
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) {
    const tl = T.landAt(i, j);
    if (f < tl) continue;
    const land = E.outBack(clamp((f - tl) / 6));
    const bob = 12 * pulse(f, T.WAVE + 3 * j + 2 * i, 14) + 8 * pulse(f, T.SHOWTIME + 10 + 2 * (i + j), 16);
    const glow = Math.max(pulse(f, tl, 12), (i === 0 ? Math.max(pulse(f, T.ROW1_PULSE, 22), pulse(f, T.ROWS[0], 18)) : 0),
      pulse(f, T.HATS_PULSE + 4 * i, 16), pulse(f, T.SCARVES_PULSE + 4 * j, 16), pulse(f, T.WAVE + 3 * j + 2 * i, 14));
    const blink = f >= T.WAVE && f < T.WAVE + 40 && pulse(f, T.WAVE + 3 * j + 2 * i, 14) > 0.3;
    drawPolaroid(ctx, colX(j), rowY(i), i, j, { s: lerp(0.86, 1, land), bob, glow, blink, rot: (((i * 5 + j) * 37) % 7 - 3) * 0.008 });
  }
  // row / column outlines: "one hat makes a row" and the 4 × 5 pulses
  const outline = (x0, y0, x1, y1, col, a) => { if (a < 0.03) return; ctx.save(); ctx.globalAlpha = a; ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.beginPath(); ctx.roundRect(x0, y0, x1 - x0, y1 - y0, 18); ctx.stroke(); ctx.restore(); };
  for (let i = 0; i < 4; i++) {
    const a = Math.max(i === 0 ? Math.max(pulse(f, T.ROW1_PULSE, 24), pulse(f, T.ROWS[0], 18)) : decay(f, T.ROWS[i] + 2, 16), pulse(f, T.HATS_PULSE + 4 * i, 16));
    outline(HAT_X - 56, rowY(i) - CELL.h / 2 - 6, colX(4) + CELL.w / 2 + 8, rowY(i) + CELL.h / 2 + 6, C.orange, a);
  }
  for (let j = 0; j < 5; j++) outline(colX(j) - CELL.w / 2 - 6, RAIL_Y - 14, colX(j) + CELL.w / 2 + 6, rowY(3) + CELL.h / 2 + 6, '#06BEE6', pulse(f, T.SCARVES_PULSE + 4 * j, 16));
}
function drawFlights(ctx, f) {
  // each row-1 photo pops out of the crew's camera and flies to its slot
  for (let j = 0; j < 5; j++) {
    const t0 = T.SNAP[j], t1 = T.landAt(0, j);
    if (f < t0 || f >= t1) continue;
    const u = (f - t0) / (t1 - t0);
    const sx = CAM.x - 4, sy = CAM.y - 70, ex = colX(j), ey = rowY(0);
    const x = lerp(sx, ex, E.inOutSine(u)), y = lerp(sy, ey, E.inOutSine(u)) - 140 * Math.sin(Math.PI * u);
    drawPolaroid(ctx, x, y, 0, j, { s: lerp(0.55, 1.05, u), rot: lerp(-0.7, 0.05, u) });
  }
}
function drawTurntable(ctx, f) {
  const rot = turns(f) * Math.PI * 2;
  const { x, y, rx, ry, side } = TT;
  ctx.save(); withShadow(ctx, 12, 0.32);
  // side band
  ctx.beginPath(); ctx.ellipse(x, y + side, rx, ry, 0, 0, Math.PI); ctx.lineTo(x - rx, y); ctx.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); ctx.closePath();
  ctx.fillStyle = C.violet; ctx.fill();
  ctx.restore();
  // rim lights (little lanterns) travel round as it turns
  for (let k = 0; k < 24; k++) {
    const a = rot * 0.5 + (k / 24) * Math.PI * 2;
    if (Math.sin(a) < 0.05) continue;
    const bx = x + Math.cos(a) * rx * 0.985, by = y + side * 0.55 + Math.sin(a) * ry;
    const on = (k + Math.floor(f / 6)) % 2 === 0;
    ctx.beginPath(); ctx.arc(bx, by, 5.5, 0, Math.PI * 2); ctx.fillStyle = on ? '#FFF3B0' : C.yellow; ctx.fill();
    if (on) glowDisc(ctx, bx, by, 16, 0.6);
  }
  // top with turning wedges
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = C.purple; ctx.fill();
  ctx.clip();
  for (let k = 0; k < 12; k += 2) {
    const a0 = rot + (k / 12) * Math.PI * 2, a1 = rot + ((k + 1) / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let t = 0; t <= 8; t++) { const a = lerp(a0, a1, t / 8); ctx.lineTo(x + Math.cos(a) * rx * 1.02, y + Math.sin(a) * ry * 1.02); }
    ctx.closePath(); ctx.fillStyle = 'rgba(209,152,250,0.55)'; ctx.fill();
  }
  ctx.restore();
  ctx.lineWidth = 4; ctx.strokeStyle = '#FFFDF8'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  piece(ctx, cutCircle(x, y, 26, 6, 9700, 0.3, 16), C.yellow, { grainA: 0 });
}
function drawCrew(ctx, f) {
  const fl = flashAmt(f);
  const crew = { x: CREW.x, y: CREW.y, s: CREW.s, beret: true, eyes: fl > 0.3 ? 'closed' : 'open', mouth: 'smile', flipL: 30, flipR: 60, lookX: -1, hop: 2 * Math.abs(Math.sin(f * 0.2 + 1)) };
  for (const t of T.SNAP) if (f >= t - 6 && f < t) { crew.flipL = 90; }
  if (f >= T.SHOWTIME && f < T.SHOWTIME + 40) { crew.eyes = 'happy'; crew.mouth = 'open'; crew.hop = 8 * Math.abs(Math.sin((f - T.SHOWTIME) * 0.35)); }
  drawPenguin(ctx, crew);
  drawCamera(ctx, CAM.x, CAM.y, CAM.s, fl);
}
function drawPlacard(ctx, f) {
  if (f < T.SIGN[0]) return;
  const s = E.outBack(prog(T.SIGN[0], T.SIGN[1], f));
  const tex = cardTex('placard', PLACARD.w, PLACARD.h, (x) => eqText(x, [['4 × 5 = ', C.ink], ['20', C.purple]], PLACARD.w / 2, PLACARD.h / 2 + 3, 70), '#FFF6C9');
  if (s > 0.02) drawPlane(ctx, tex, { x: PLACARD.x - PLACARD.w / 2, w: PLACARD.w, hingeY: PLACARD.hinge, h: PLACARD.h, theta: -(Math.PI / 2) * (1 - s), dir: -1, F: 1600, shadow: 0.8, warm: 0.3 * pulse(f, T.SIGN[1], 20) });
}
function drawQuestion(ctx, f) {
  // frame 0: a paper "?" by the star's head (pops away with the headline)
  if (f >= T.HEADLINE_OUT[1]) return;
  const s = 1 - E.inBack(prog(T.HEADLINE_OUT[0], T.HEADLINE_OUT[1], f));
  if (s <= 0.02) return;
  ctx.save(); ctx.translate(700, 1330 + 4 * Math.sin(f * 0.2)); ctx.rotate(0.15); ctx.scale(s, s);
  ctx.font = `700 96px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  withShadow(ctx, 5, 0.3); ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#FFFDF8'; ctx.strokeText('?', 0, 0); noShadow(ctx);
  ctx.fillStyle = C.orange; ctx.fillText('?', 0, 0);
  ctx.restore();
}
function drawShowtime(ctx, f) {
  if (f < T.SHOWTIME - 2) return;
  const a = clamp((f - T.SHOWTIME + 2) / 6) * (1 - prog(T.PAGE_TURN[0] - 12, T.PAGE_TURN[0] + 4, f));
  // spotlight cone onto the star
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, BOOK.y, 0, TT.y);
  g.addColorStop(0, `rgba(255,236,160,${0.05 * a})`); g.addColorStop(1, `rgba(255,236,160,${0.22 * a})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(500, BOOK.y); ctx.lineTo(620, BOOK.y); ctx.lineTo(TT.x + 260, TT.y + 10); ctx.lineTo(TT.x - 260, TT.y + 10); ctx.closePath(); ctx.fill();
  ctx.restore();
  // confetti
  const r = rng(77);
  const cols = [C.orange, C.yellow, C.cyan, C.purple, C.lilac, '#EF4A5A', '#3FC977'];
  for (let k = 0; k < 90; k++) {
    const x0 = BOOK.x + 20 + r() * (BOOK.w - 40), y0 = BOOK.y - 40 - r() * 300, sp = 7 + r() * 6, ph = r() * 6.28, col = cols[k % cols.length];
    const t = f - T.SHOWTIME - 4;
    if (t < 0) continue;
    const y = y0 + sp * t, x = x0 + 26 * Math.sin(t * 0.12 + ph);
    if (y > TT.y + 120) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.15 + ph); ctx.scale(Math.cos(t * 0.25 + ph), 1);
    ctx.fillStyle = col; ctx.fillRect(-7, -4, 14, 8); ctx.restore();
  }
}
function drawStage(ctx, f) {
  // the upright page: the costume board (turns with the page at the CTA)
  drawBoard(ctx, f);
  const fl = flashAmt(f);
  if (fl > 0.02) { ctx.fillStyle = `rgba(255,255,240,${0.2 * fl})`; ctx.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); }
}
function drawFloor(ctx, f) {
  // the flat page in front: revolving stage, crew + camera, the star, placard; flying photos and confetti on top.
  // As the page turns to the end card the pop-up puppets fold flat onto the floor page (like the baker in close shots).
  const rise = 1 - E.inOutSine(prog(T.PAGE_TURN[0], T.PAGE_TURN[0] + 16, f));
  drawTurntable(ctx, f);
  if (rise > 0.02) {
    ctx.save(); ctx.translate(0, TT.y); ctx.scale(1, rise); ctx.translate(0, -TT.y);
    drawCrew(ctx, f);
    drawPenguin(ctx, starState(f));
    drawPlacard(ctx, f);
    ctx.restore();
  }
  drawQuestion(ctx, f);
  drawFlights(ctx, f);
  if (f < T.PAGE_TURN[0] + 6) drawShowtime(ctx, f);
}

// ------------------------------------------------------------------ perspective hinge renderer
/**
 * Draw `tex` as a rigid card hinged on a horizontal line at hingeY.
 * dir +1: card hangs below the hinge; dir -1: card stands above it. theta: rotation toward the viewer (rad).
 * Pinhole projection about (x + w/2, hingeY) with focal length F. Returns the far edge {y, k}.
 */
function drawPlane(ctx, tex, o) {
  const { x, w, hingeY, h, theta, dir = 1, F = 1500, n = 64, shade = 0, warm = 0, shadow = 0, sx = 0, sy = 0 } = o;
  const sw = o.sw ?? tex.width, sh = o.sh ?? tex.height;
  const cx = x + w / 2;
  const c = Math.cos(theta), s = Math.sin(theta);
  const proj = (d) => { const k = F / (F - d * s); return [hingeY + dir * d * c * k, k]; };
  const far = proj(h);
  if (Math.abs(far[0] - hingeY) < 0.5 && Math.abs(c) < 0.02) return { y: far[0], k: far[1] };
  const quad = [[cx - w / 2, hingeY], [cx + w / 2, hingeY], [cx + (w * far[1]) / 2, far[0]], [cx - (w * far[1]) / 2, far[0]]];
  if (shadow > 0) {
    ctx.save();
    ctx.filter = `blur(${Math.round(10 + shadow * 10)}px)`;
    ctx.fillStyle = `rgba(40,16,60,${0.32 * shadow})`;
    ctx.beginPath();
    quad.forEach((p, i) => (i ? ctx.lineTo(p[0] + 10 * shadow, p[1] + 18 * shadow) : ctx.moveTo(p[0] + 10 * shadow, p[1] + 18 * shadow)));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  let prev = proj(0);
  for (let i = 0; i < n; i++) {
    const p1 = proj((h * (i + 1)) / n);
    const km = (prev[1] + p1[1]) / 2;
    const ww = w * km;
    const srcH = sh / n;
    const srcY = dir > 0 ? sy + srcH * i : sy + sh - srcH * (i + 1);
    const top = Math.min(prev[0], p1[0]);
    const hh = Math.abs(p1[0] - prev[0]);
    if (hh > 0.05) ctx.drawImage(tex, sx, srcY, sw, srcH, cx - ww / 2, top - 0.3, ww, hh + 0.8);
    prev = p1;
  }
  if (shade > 0 || warm > 0) {
    ctx.save();
    ctx.beginPath(); quad.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath();
    ctx.clip();
    if (shade > 0) { ctx.fillStyle = `rgba(30,12,50,${shade})`; ctx.fillRect(0, Math.min(hingeY, far[0]) - 5, W, Math.abs(far[0] - hingeY) + 10); }
    if (warm > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,214,120,${warm})`; ctx.fillRect(0, Math.min(hingeY, far[0]) - 5, W, Math.abs(far[0] - hingeY) + 10); }
    ctx.restore();
  }
  return { y: far[0], k: far[1] };
}

// ------------------------------------------------------------------ cached layers
let BG = null;
function background() {
  // blurred bakery interior behind the book (depth of field); oversize for parallax
  if (BG) return BG;
  const bw = 1300, bh = 2140;
  const c = createCanvas(bw, bh), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, bh);
  g.addColorStop(0, '#F7E3EE'); g.addColorStop(0.5, '#EED7F2'); g.addColorStop(1, '#D9B98F');
  x.fillStyle = g; x.fillRect(0, 0, bw, bh);
  const r = rng(13);
  x.filter = 'blur(14px)';
  // window light
  x.fillStyle = 'rgba(255,250,235,0.9)'; x.fillRect(820, 260, 360, 520);
  x.fillStyle = 'rgba(200,170,230,0.7)'; x.fillRect(990, 260, 18, 520); x.fillRect(820, 510, 360, 16);
  // shelves with bread loaves, jars, rolling pins (no cookies: counted objects stay in the boxes only)
  for (const sy of [700, 1080]) {
    x.fillStyle = '#B98A56'; x.fillRect(0, sy, 760, 26);
    for (let k = 0; k < 6; k++) {
      const px = 40 + k * 120 + r() * 30;
      if (k % 3 === 0) { x.fillStyle = '#D79A55'; x.beginPath(); x.ellipse(px, sy - 34, 52, 34, 0, Math.PI, 0); x.fill(); }
      else if (k % 3 === 1) { x.fillStyle = 'rgba(185,150,240,0.85)'; x.fillRect(px - 26, sy - 90, 52, 90); x.fillStyle = '#7E5BD8'; x.fillRect(px - 28, sy - 100, 56, 16); }
      else { x.fillStyle = '#E8C08A'; x.fillRect(px - 60, sy - 26, 120, 22); }
    }
  }
  // warm string-light bokeh
  for (let k = 0; k < 16; k++) {
    const px = 40 + k * 80 + r() * 20, py = 120 + Math.sin(k * 0.8) * 40 + r() * 30;
    const rg = x.createRadialGradient(px, py, 0, px, py, 46);
    rg.addColorStop(0, 'rgba(255,214,140,0.95)'); rg.addColorStop(1, 'rgba(255,214,140,0)');
    x.fillStyle = rg; x.beginPath(); x.arc(px, py, 46, 0, Math.PI * 2); x.fill();
  }
  x.filter = 'none';
  // tabletop
  const t = x.createLinearGradient(0, 1540, 0, bh);
  t.addColorStop(0, '#E9C79A'); t.addColorStop(1, '#D3A673');
  x.fillStyle = t; x.fillRect(0, 1560, bw, bh - 1560);
  applyGrain(x, 0, 0, bw, bh, 0.05);
  BG = c;
  return c;
}

let BOOKART = null;
function bookArt() {
  // backdrop page print + page stack; floor page with perspective checker (static)
  if (BOOKART) return BOOKART;
  const c = createCanvas(W, H), x = c.getContext('2d');
  // page stack + violet boards
  x.save(); withShadow(x, 24, 0.3);
  x.fillStyle = C.violet; x.fillRect(BOOK.x - 14, BAR_Y + 10, BOOK.w + 28, BOOK.bot - BAR_Y);
  x.restore();
  for (let k = 3; k >= 1; k--) { x.fillStyle = k % 2 ? '#EFE3CF' : '#FFF8EC'; x.fillRect(BOOK.x - 3 * k, BOOK.y + 2, BOOK.w + 6 * k, BOOK.bot - BOOK.y + k); }
  // floor page (perspective)
  const fq = [[BOOK.x, BOOK.bot], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x + BOOK.w + 90, H + 40], [BOOK.x - 90, H + 40]];
  x.save(); withShadow(x, 18, 0.25);
  pathFrom(x, fq.map((p, i) => [p[0] + (i < 2 ? 0 : (i === 2 ? 12 : -12)), p[1]])); x.fillStyle = C.violet; x.fill();
  x.restore();
  pathFrom(x, fq); x.fillStyle = C.cream; x.fill();
  x.save(); pathFrom(x, fq); x.clip();
  const vx = CX, vy = BOOK.bot - 1500;
  const rows = [];
  for (let k = 0; k <= 6; k++) rows.push(BOOK.bot + (H + 40 - BOOK.bot) * Math.pow(k / 6, 1.3));
  for (let k = 0; k < 6; k++) for (let q = -10; q < 10; q++) {
    if ((q + k) % 2 === 0) continue;
    const pts = [[q, rows[k]], [q + 1, rows[k]], [q + 1, rows[k + 1]], [q, rows[k + 1]]].map(([qq, yy]) => {
      const xb = CX + qq * 130; const u = (yy - vy) / (H + 40 - vy); return [vx + (xb - vx) * u, yy];
    });
    pathFrom(x, pts); x.fillStyle = 'rgba(209,152,250,0.26)'; x.fill();
  }
  const gg = x.createLinearGradient(0, BOOK.bot, 0, BOOK.bot + 60);
  gg.addColorStop(0, 'rgba(60,30,80,0.35)'); gg.addColorStop(1, 'rgba(60,30,80,0)');
  x.fillStyle = gg; x.fillRect(0, BOOK.bot, W, 60);
  applyGrain(x, 0, BOOK.bot, W, H - BOOK.bot, 0.08);
  x.restore();
  BOOKART = c;
  return c;
}

let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a little penguin theatre — warm back wall with paper stars, violet velvet curtains and a
  // scalloped valance with gold fringe, the costume board (kraft panel, violet frame, brass rail and hat pegs) and the
  // wooden stage floor with footlights (2× texture for the close-ups)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const FLOOR = 1306;
  const g = x.createLinearGradient(0, BOOK.y, 0, FLOOR);
  g.addColorStop(0, '#FFE6D2'); g.addColorStop(1, '#F7CFE2');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, FLOOR - BOOK.y);
  const r = rng(95);
  for (let k = 0; k < 40; k++) sparkle(x, BOOK.x + 30 + r() * (BOOK.w - 60), BOOK.y + 60 + r() * (FLOOR - BOOK.y - 80), 5 + r() * 7, 'rgba(209,152,250,0.45)');
  // stage floor (planks converging to the back)
  const fg = x.createLinearGradient(0, FLOOR, 0, BOOK.bot);
  fg.addColorStop(0, '#D8A46A'); fg.addColorStop(1, '#EBC58C');
  x.fillStyle = fg; x.fillRect(BOOK.x, FLOOR, BOOK.w, BOOK.bot - FLOOR);
  x.strokeStyle = 'rgba(120,70,20,0.28)'; x.lineWidth = 2;
  for (let k = -8; k <= 8; k++) { x.beginPath(); x.moveTo(540 + k * 70, FLOOR); x.lineTo(540 + k * 150, BOOK.bot); x.stroke(); }
  for (const yy of [1350, 1410, 1470]) { x.beginPath(); x.moveTo(BOOK.x, yy); x.lineTo(BOOK.x + BOOK.w, yy); x.stroke(); }
  x.fillStyle = 'rgba(60,30,80,0.18)'; x.fillRect(BOOK.x, FLOOR, BOOK.w, 8);
  // the costume board
  x.save(); withShadow(x, 12, 0.3);
  piece(x, cutPoly(roundRectPts(BOARD.x0, BOARD.y0, BOARD.x1 - BOARD.x0, BOARD.y1 - BOARD.y0, 18), 950, 1.0, 16), C.violet, { grainA: 0.06 });
  x.restore();
  piece(x, cutPoly(roundRectPts(BOARD.x0 + 12, BOARD.y0 + 12, BOARD.x1 - BOARD.x0 - 24, BOARD.y1 - BOARD.y0 - 24, 12), 951, 0.8, 16), C.kraftLt, { grainA: 0.12 });
  // table guide: a chalk line under the scarf row and beside the hat column
  x.setLineDash([10, 9]); x.strokeStyle = 'rgba(57,12,214,0.35)'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(BOARD.x0 + 24, 822); x.lineTo(BOARD.x1 - 24, 822); x.stroke();
  x.beginPath(); x.moveTo(266, BOARD.y0 + 24); x.lineTo(266, BOARD.y1 - 24); x.stroke();
  x.setLineDash([]);
  // brass rail for the scarves
  x.save(); withShadow(x, 4, 0.3);
  piece(x, cutPoly(roundRectPts(276, RAIL_Y - 18, 664, 10, 5), 952, 0.3, 10), C.brass, { grainA: 0.05 });
  x.restore();
  // velvet curtains with folds, gold tie-backs
  const curtain = (x0, x1, flip) => {
    const cg = x.createLinearGradient(x0, 0, x1, 0);
    for (let k = 0; k <= 6; k++) cg.addColorStop(k / 6, k % 2 ? C.purple : '#6A16C8');
    x.fillStyle = cg;
    x.beginPath(); x.moveTo(x0, BOOK.y); x.lineTo(x1, BOOK.y);
    x.quadraticCurveTo(flip ? x1 - 40 : x1 + 10, 1050, flip ? x1 - 10 : x1 - 50, 1140);
    x.quadraticCurveTo(flip ? x1 + 20 : x1 - 80, 1300, flip ? x1 : x1 - 30, BOOK.bot);
    x.lineTo(x0, BOOK.bot); x.closePath(); x.fill();
    x.fillStyle = C.yellow; x.beginPath(); x.ellipse(flip ? x1 - 14 : x0 + (x1 - x0) * 0.62, 1140, 26, 10, 0, 0, Math.PI * 2); x.fill();
  };
  curtain(BOOK.x, 112, false); curtain(968, BOOK.x + BOOK.w, true);
  // scalloped valance + fringe
  x.save(); withShadow(x, 8, 0.3);
  x.fillStyle = C.violet; x.beginPath(); x.moveTo(BOOK.x, BOOK.y); x.lineTo(BOOK.x + BOOK.w, BOOK.y); x.lineTo(BOOK.x + BOOK.w, 520);
  for (let k = 12; k >= 0; k--) { const cx2 = BOOK.x + (k + 0.5) * (BOOK.w / 13); x.quadraticCurveTo(cx2 + BOOK.w / 26, 560, cx2 - BOOK.w / 26 + 4, 520); }
  x.closePath(); x.fill(); x.restore();
  x.strokeStyle = C.yellow; x.lineWidth = 3;
  for (let xx = BOOK.x + 6; xx < BOOK.x + BOOK.w; xx += 9) { x.beginPath(); x.moveTo(xx, 520); x.lineTo(xx, 532); x.stroke(); }
  // footlight glows along the stage lip
  for (let k = 0; k < 9; k++) { const fx = 120 + k * 105; const lg = x.createRadialGradient(fx, BOOK.bot, 2, fx, BOOK.bot, 60); lg.addColorStop(0, 'rgba(255,230,150,0.6)'); lg.addColorStop(1, 'rgba(255,230,150,0)'); x.fillStyle = lg; x.beginPath(); x.arc(fx, BOOK.bot, 60, 0, Math.PI * 2); x.fill(); }
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.06);
  x.restore();
  PAGEPRINT = c;
  return c;
}

let CTAPAGE = null;
function ctaPageArt() {
  if (CTAPAGE) return CTAPAGE;
  const c = createCanvas(W, BOOK.bot + 4), x = c.getContext('2d');
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 901, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, BOOK.bot);
  g.addColorStop(0, '#24107E'); g.addColorStop(1, C.deep);
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  const r = rng(41);
  for (let k = 0; k < 70; k++) sparkle(x, BOOK.x + r() * BOOK.w, BOOK.y + r() * (BOOK.bot - BOOK.y), 4 + r() * 9, k % 4 ? 'rgba(209,152,250,0.45)' : 'rgba(249,227,14,0.7)');
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.06);
  x.restore();
  CTAPAGE = c;
  return c;
}



// ------------------------------------------------------------------ frame-0 headline (hook words, folds away)
function drawHeadline(ctx, f) {
  if (f >= T.HEADLINE_OUT[1]) return;
  const th = (Math.PI / 2) * E.inCubic(prog(T.HEADLINE_OUT[0], T.HEADLINE_OUT[1], f));
  const tex = texCanvas('headline', 820, 196);
  const x = tex.getContext('2d');
  piece(x, cutPoly(roundRectPts(6, 6, 808, 184, 32), 1501, 1.4, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
  x.fillStyle = C.violet; x.fillRect(26, 20, 8, 156);
  const line = (t, y, col) => { x.save(); x.font = `700 84px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 8; x.strokeStyle = '#FFFFFF'; x.strokeText(t, 420, y); x.fillStyle = col; x.fillText(t, 420, y); x.restore(); };
  line('HOW MANY', 58, C.deep);
  line('COSTUMES?', 140, C.purple);
  drawPlane(ctx, tex, { x: CX - 410, w: 820, hingeY: 278, h: 196, theta: th, dir: 1, F: 2200, shadow: 0.8, shade: 0.3 * Math.sin(th) });
}

function drawLamp(ctx, f) {
  // hanging paper lamp, top-right (beside the window): motivates the warm key light
  const lx = 990, sw = Math.sin(f * 0.05) * 0.04;
  ctx.save(); ctx.translate(lx, BAR_Y + 38); ctx.rotate(sw);
  ctx.strokeStyle = 'rgba(42,22,80,0.6)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 64); ctx.stroke();
  const g = ctx.createRadialGradient(0, 120, 4, 0, 120, 120);
  g.addColorStop(0, 'rgba(255,224,140,0.55)'); g.addColorStop(1, 'rgba(255,224,140,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 120, 120, 0, Math.PI * 2); ctx.fill();
  withShadow(ctx, 6, 0.25);
  piece(ctx, cutPoly([[-46, 112], [46, 112], [26, 64], [-26, 64]], 1201, 0.8, 8), C.orange, { margin: 2.5, grainA: 0.06 });
  noShadow(ctx);
  ctx.fillStyle = 'rgba(255,240,180,0.95)'; ctx.beginPath(); ctx.arc(0, 118, 11, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

let FLOORPROPS = null;
function floorProps() {
  // pop-up rolling pin + flour sack on the floor page, bottom-right (decor, not counted objects)
  if (FLOORPROPS) return FLOORPROPS;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.save(); withShadow(x, 10, 0.3);
  piece(x, cutPoly([[790, 1720], [930, 1720], [950, 1590], [900, 1560], [820, 1560], [770, 1590]], 1301, 1.4, 12), '#F3E3C3', { margin: 3, grainA: 0.12 });
  x.restore();
  x.fillStyle = C.violet; x.fillRect(776, 1626, 168, 26);
  x.fillStyle = 'rgba(255,255,255,0.8)'; for (const [px, py] of [[835, 1580], [870, 1574], [852, 1592]]) { x.beginPath(); x.arc(px, py, 9, 0, Math.PI * 2); x.fill(); }
  x.save(); withShadow(x, 8, 0.3); x.translate(640, 1760); x.rotate(-0.12);
  piece(x, cutPoly(roundRectPts(-120, -20, 240, 40, 20), 1302, 0.8, 12), '#E7C38E', { margin: 2.5, grainA: 0.12 });
  piece(x, cutPoly(roundRectPts(-170, -10, 52, 20, 10), 1303, 0.5, 8), C.purple, { margin: 2, grainA: 0.05 });
  piece(x, cutPoly(roundRectPts(118, -10, 52, 20, 10), 1304, 0.5, 8), C.purple, { margin: 2, grainA: 0.05 });
  x.restore();
  FLOORPROPS = c;
  return c;
}

function drawCTA(ctx, f) {
  ctx.drawImage(ctaPageArt(), 0, 0);
  const s = E.outBack(prog(T.CTA_POP, T.CTA_POP + 14, f));
  const cx = CX, cy = 840, sz = 330;
  if (s > 0.01) {
    // icon card on a V-fold: rises from the page on its base hinge
    const tex = texCanvas('icon', sz + 24, sz + 24);
    const x = tex.getContext('2d');
    piece(x, cutPoly(roundRectPts(2, 2, sz + 20, sz + 20, 78), 12, 1, 14), '#FFFFFF', { grainA: 0.03 });
    x.save(); pathFrom(x, roundRectPts(12, 12, sz, sz, 70)); x.clip(); x.drawImage(ICON, 12, 12, sz, sz); x.restore();
    drawPlane(ctx, tex, { x: cx - (sz + 24) / 2, w: sz + 24, hingeY: cy + sz / 2 + 12, h: sz + 24, theta: -(Math.PI / 2) * (1 - s), dir: -1, shadow: 0.9 });
  }
  const word = 'TableVerse', size = 122;
  ctx.save(); ctx.font = `700 ${size}px ${FONT}`;
  const ws = [...word].map((ch) => ctx.measureText(ch).width);
  ctx.restore();
  let px = cx - ws.reduce((a, b) => a + b, 0) / 2;
  [...word].forEach((ch, i) => {
    const t = f - (T.CTA_POP + 8 + i * 2);
    const sc = t < 0 ? 0 : E.outBack(clamp(t / 8));
    if (sc > 0) {
      ctx.save(); ctx.translate(px + ws[i] / 2, 1130); ctx.scale(sc, sc);
      ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = '#FFFDF8'; ctx.strokeText(ch, 0, 0);
      const g = ctx.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, C.yellow); g.addColorStop(1, C.orange);
      ctx.fillStyle = g; ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
    px += ws[i];
  });
  const ps = E.outBack(prog(T.CTA_POP + 26, T.CTA_POP + 36, f));
  if (ps > 0.01) {
    ctx.save(); ctx.translate(cx, 1255); ctx.scale(ps, ps);
    withShadow(ctx, 8, 0.4, '5,0,30');
    piece(ctx, cutPoly(roundRectPts(-210, -38, 420, 76, 38), 13, 0.9, 12), C.cream, { margin: 3, grainA: 0.05 });
    noShadow(ctx); label(ctx, 'on Google Play', 0, 2, 48, { fill: C.deep });
    ctx.restore();
  }
}

function drawHingeBar(ctx) {
  ctx.save(); withShadow(ctx, 8, 0.3);
  piece(ctx, cutPoly(roundRectPts(BOOK.x - 20, BAR_Y, BOOK.w + 40, 40, 14), 500, 1, 16), C.violet, { grainA: 0.1 });
  ctx.restore();
  for (let k = 0; k < 8; k++) {
    const rx = BOOK.x + 70 + k * ((BOOK.w - 140) / 7);
    ctx.lineWidth = 7; ctx.strokeStyle = C.brassDk; ctx.beginPath(); ctx.ellipse(rx, BAR_Y + 34, 9, 20, 0, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = '#F2CB61'; ctx.stroke();
  }
}

function drawCaptions(ctx, f) {
  for (let ci = 0; ci < T.CAPTIONS.length; ci++) {
    const [lines, a, b] = T.CAPTIONS[ci];
    if (f < a || f >= b) continue;
    // a caption that continues the previous one (same first line, back-to-back) updates without re-popping
    const prev = T.CAPTIONS[ci - 1], next = T.CAPTIONS[ci + 1];
    const count = (l) => /^(1|5)(!|,)/.test(l[0]); // the growing count captions '1!' … '1, 2, 3, 4, 5!' and '5!' … '5, 10, 15, 20!'
    const contIn = prev && prev[2] === a && (lines[0].startsWith(prev[0][0]) || (count(lines) && count(prev[0])));
    const contOut = next && next[1] === b && (next[0][0].startsWith(lines[0]) || (count(lines) && count(next[0])));
    const pin = contIn ? 1 : E.outBack(clamp((f - a) / 7));
    const aIn = contIn ? 1 : clamp((f - a) / 4), aOut = contOut || b >= T.FRAMES ? 1 : 1 - clamp((f - (b - 5)) / 5);
    const size = 54, lh = 64;
    const wmax = Math.max(...lines.map((l) => measure(ctx, l, size)));
    const bw = Math.min(800, wmax + 64), bh = lines.length * lh + 28;
    ctx.save();
    ctx.globalAlpha *= aIn * aOut;
    ctx.translate(CX, CAP_Y);
    ctx.scale(0.93 + 0.07 * pin, 0.93 + 0.07 * pin);
    withShadow(ctx, 8, 0.25);
    piece(ctx, cutPoly(roundRectPts(-bw / 2, -bh / 2, bw, bh, 22), 700 + ci, 1.1, 16), '#FFFDF8', { grainA: 0.05, edge: 'rgba(57,12,214,0.35)' });
    noShadow(ctx);
    ctx.fillStyle = C.violet; ctx.fillRect(-bw / 2 + 16, -bh / 2 + 8, 6, bh - 16);
    lines.forEach((ln, k) => label(ctx, ln, 6, (k - (lines.length - 1) / 2) * lh + 3, size, { fill: C.ink }));
    ctx.restore();
  }
}

function drawBunting(ctx, f) {
  const cols = [C.violet, C.cream, C.purple, C.lilac, C.orange, C.cream, C.violet, C.yellow, C.purple, C.lilac, C.cream];
  const sway = Math.sin(f * 0.05) * 5;
  const yAt = (x) => 70 + 60 * (1 - Math.pow((x - 540) / 600, 2)) + sway * Math.sin((x / 1080) * Math.PI);
  ctx.strokeStyle = 'rgba(42,22,80,0.4)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); for (let x = -20; x <= 1100; x += 20) (x === -20 ? ctx.moveTo(x, yAt(x)) : ctx.lineTo(x, yAt(x))); ctx.stroke();
  for (let k = 0; k < 11; k++) {
    const x0 = 20 + k * 96, x1 = x0 + 70, y0 = yAt(x0), y1 = yAt(x1);
    ctx.save(); withShadow(ctx, 5, 0.18);
    piece(ctx, cutPoly([[x0, y0], [x1, y1], [(x0 + x1) / 2 + Math.sin(f * 0.08 + k) * 4, (y0 + y1) / 2 + 64]], 600 + k, 0.8, 9), cols[k], { margin: 2, grainA: 0.06 });
    ctx.restore();
  }
}

let FG = null;
function foreground() {
  // out-of-focus front row of theatre seats along the bottom edge (closest depth layer)
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(8px)';
  for (let k = 0; k < 7; k++) {
    const sx = -60 + k * 180, sy = 1840 + 26 * Math.abs(k - 3) ** 1.2 * 0.6;
    if (k === 2 || k === 3 || k === 4) continue; // the centre seats are empty: the view to the stage stays clear
    x.fillStyle = 'rgba(106,22,200,0.96)'; x.beginPath(); x.roundRect(sx, sy, 160, 200, [60, 60, 10, 10]); x.fill();
    x.fillStyle = 'rgba(57,12,214,0.96)'; x.beginPath(); x.roundRect(sx + 12, sy + 16, 136, 30, 14); x.fill();
  }
  x.filter = 'none';
  FG = c;
  return c;
}

// ------------------------------------------------------------------ main
let PAGEBUF = null;
export function drawFrame(ctx, f) {
  if (!PAGEBUF) PAGEBUF = createCanvas(W, BOOK.bot + 4);
  const cam = camera(f);
  // background (blurred, slow parallax)
  ctx.save(); applyCam(ctx, cam, 0.35); ctx.drawImage(background(), -110, -110); ctx.restore();
  ctx.save(); applyCam(ctx, cam, 0.6); drawBunting(ctx, f); ctx.restore();

  // book (boards, stack, floor) + pages
  ctx.save(); applyCam(ctx, cam, 1.0);
  ctx.drawImage(bookArt(), 0, 0);
  const turning = f >= T.PAGE_TURN[0];
  if (turning) drawCTA(ctx, f);
  if (f < T.PAGE_TURN[1]) {
    const b = PAGEBUF.getContext('2d');
    b.setTransform(1, 0, 0, 1, 0, 0);
    b.clearRect(0, 0, W, BOOK.bot + 4);
    if (!turning) { ctx.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4); drawStage(ctx, f); }
    else {
      b.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
      drawStage(b, f);
      const p = E.inOutSine(prog(T.PAGE_TURN[0], T.PAGE_TURN[1], f));
      const th = p * 89.5 * D2R;
      drawPlane(ctx, PAGEBUF, { x: 0, w: W, hingeY: BOOK.y, h: BOOK.bot - BOOK.y + 4, theta: th, dir: 1, F: 4000, n: 120, sy: BOOK.y, sh: BOOK.bot - BOOK.y + 4, shadow: 0.8, shade: 0.35 * p, warm: 0.15 * p });
    }
  }
  drawHingeBar(ctx);
  drawLamp(ctx, f);
  drawBaker(ctx, bakerState(f));
  drawFloor(ctx, f);
  ctx.restore();

  // closest layer
  ctx.save(); applyCam(ctx, cam, 1.25); ctx.drawImage(foreground(), 0, 0); ctx.restore();

  // warm key light from the top-right + vignette
  const lg = ctx.createRadialGradient(780, 520, 80, 640, 900, 1250);
  lg.addColorStop(0, 'rgba(255,240,205,0.16)'); lg.addColorStop(0.6, 'rgba(255,240,205,0)'); lg.addColorStop(1, 'rgba(50,20,70,0.28)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  drawCaptions(ctx, f);
  drawHeadline(ctx, f);
  applyGrain(ctx, 0, 0, W, H, 0.03, 'overlay');
}

// ------------------------------------------------------------------ thumbnail = frame 0 (the hook image)
export function drawThumbnail(ctx) {
  drawFrame(ctx, 0);
}
