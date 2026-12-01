// "Stop That Train!" (area by tiling: the crash frame is 6 cushions long and 5 rows tall; square cushions cover it with no
// gaps or overlaps, so its area is 5 rows of 6 = 5 × 6 = 30 squares) — Pop-up Counting Storybook (english-28).
// Entertainment first: a runaway toy train (the approved robot as driver) labours up a hill with broken brakes; the
// approved mouse crew throws square cushions from a toy box into the frame at the end of the lower track, row by row;
// the train tips over the top, races round and bonks into the soft wall. Beat-synced cuts; sharp close-ups.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawTrain, drawCushion, TRAIN_LEN } from './train.mjs';
import { drawMouse } from './mouse.mjs';
import { drawRobot } from './robot.mjs';
import * as T from './timeline.mjs';
import { W, H } from './timeline.mjs';
import {
  C, FONT, applyGrain, cutPoly, cutCircle, roundRectPts, pathFrom, piece, withShadow, noShadow, splitPin,
  sparkle, label, measure,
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
const FRAME = { x0: 110, x1: 542, y0: 1040, y1: 1400 }; // the crash frame: 6 cushions long, 5 rows tall
const CELL = 72;
const cellX = (j) => FRAME.x0 + CELL / 2 + CELL * j;
const cellY = (i) => FRAME.y1 - CELL / 2 - CELL * i; // row 0 = bottom
const LOW = 1400; // lower rail
const MOUTH = 196; // tunnel mouth (upper track)
const SUMMIT_X = 930;
const railUp = (x) => (x <= SUMMIT_X ? 830 - ((x - 190) * 110) / 740 : 720 + (x - SUMMIT_X) * 0.55);
const SLOPE = Math.atan(110 / 740);
const BOX = { x: 750, y: 1062 }; // the cushion box on the shelf (launch point)
const SHELF_Y = 1140;
const MICE = [{ x: 872, s: 0.9 }, { x: 628, s: 0.9 }]; // thrower, helper (both face the frame)
const BAKER = { x: 250, y: 1690, s: 0.74 };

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

// ------------------------------------------------------------------ camera: one shot per beat-synced cut (a small shake on the bonk)
function camera(f) {
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = E.inOutSine(prog(s.from, s.to, f));
  const shake = decay(f, T.BONK, 12);
  return { z: lerp(s.z[0], s.z[1], u), fx: lerp(s.f[0][0], s.f[1][0], u) + 7 * shake * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + 5 * shake * Math.cos(f * 2.9) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ states
function trainState(f) {
  const t = { dir: 1, lever: f >= T.BRAKE_SNAP ? 1 : 0, squashX: 1 };
  if (f < T.SUMMIT[0]) {
    t.x = lerp(420, 905, f / T.SUMMIT[0]) + 2 * Math.sin(f * 0.42); t.y = railUp(t.x); t.tilt = -SLOPE;
  } else if (f < T.RACE[0]) {
    const u = E.inQuad(prog(T.SUMMIT[0], T.SUMMIT[1], f));
    t.x = lerp(905, 1420, u); t.y = railUp(t.x); t.tilt = lerp(-SLOPE, 0.5, clamp((t.x - SUMMIT_X + 40) / 120));
  } else {
    t.dir = -1; t.y = LOW; t.tilt = 0;
    const u = E.inQuad(prog(T.RACE[0], T.RACE[1], f));
    t.x = lerp(1420, FRAME.x1 + 1, u);
    if (f >= T.BONK) { const b = f - T.BONK; t.x = FRAME.x1 + 1 + 46 * Math.sin(Math.PI * clamp(b / 14)) * (b < 14 ? 1 : 0) + 10 * clamp(b / 14); t.squashX = 1 - 0.08 * decay(f, T.BONK, 10); }
  }
  // wheels turn with the distance travelled
  t.wheel = f < T.RACE[0] ? f * 0.09 : f < T.BONK ? -(f - T.RACE[0]) * 0.6 : 0;
  return t;
}
function stackWorld(t) {
  const lx = -45 * t.dir, ly = -126, c = Math.cos(t.tilt), s = Math.sin(t.tilt);
  return [t.x + lx * c - ly * s, t.y + lx * s + ly * c];
}
function smokeAt(f) {
  const puffs = [];
  for (let te = Math.max(0, Math.floor((f - 60) / 15) * 15); te <= f; te += 15) {
    if (te >= T.SUMMIT[0] && te < T.BONK + 20) continue;
    const ts = trainState(te), [sx, sy] = stackWorld(ts), a = f - te;
    puffs.push({ x: sx - 0.6 * a * ts.dir, y: sy - 1.3 * a, r: 13 + 0.45 * a, a: 0.9 * (1 - a / 60), seed: te % 7 });
  }
  return puffs;
}
function robotRider(f) {
  const r = { x: -158, y: -46, s: 0.32, hat: 'conductor', face: 'open', armL: 140, armR: 150, elbL: 40, elbR: 40, look: 0.5, t: f, sweat: 1, bob: 0 };
  r.armL = 120 + 30 * Math.sin(f * 0.5); r.armR = 130 + 30 * Math.sin(f * 0.5 + 1.5); // panic waving
  if (f >= T.BRAKE_SNAP - 10 && f < T.BRAKE_SNAP + 2) { r.armR = 70; r.elbR = 10; r.face = 'think'; r.sweat = 0.5; }
  if (f >= T.BRAKE_SNAP + 2 && f < T.BRAKE_SNAP + 20) { r.armR = 60; r.face = 'dizzy'; }
  if (f >= T.SUMMIT[0] - 20 && f < T.BONK) { r.face = 'open'; r.armL = r.armR = 155; r.sweat = 1; }
  if (f >= T.BONK) { const b = f - T.BONK; r.face = b < 26 ? 'dizzy' : 'happy'; r.sweat = 0; r.armL = r.armR = b < 26 ? 40 : 150 + 15 * Math.sin(f * 0.6); r.elbL = r.elbR = 30; }
  return r;
}
function launchAt(i, j) { return T.landAt(i, j) - 12; }
function mouseState(k, f) {
  const M = MICE[k];
  const m = { x: M.x, y: SHELF_Y, s: M.s, hop: 0, arm: 30, arm2: 20, tail: Math.sin(f * 0.22 + k) * 14, eyes: 'open', mouth: 'smile' };
  if (f > 40 && (f + 31 * k) % 90 < 3) m.eyes = 'closed';
  if (k === 0) {
    // the thrower: one swing per cushion
    let sw = 0;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) sw = Math.max(sw, pulse(f, launchAt(i, j) - 4, 8));
    m.arm = lerp(40, 165, sw); m.arm2 = lerp(20, 100, sw * 0.5);
    if (f >= T.ROW0 - 14 && f < T.ROWS[4] + 8) { m.eyes = 'happy'; m.mouth = 'grin'; }
  } else {
    if (f >= T.FRAME_GLOW - 6 && f < 214) { m.arm = 95; m.eyes = 'open'; m.mouth = 'open'; } // points at the frame
    for (const t of T.ROWS) { const p = pulse(f, t, 12); if (p > 0) { m.hop = 10 * p; m.arm = 150; m.eyes = 'happy'; } }
  }
  if (f >= T.FRAME_GLOW && f < T.FRAME_GLOW + 20) { m.eyes = 'wide'; m.earsUp = 0.6; }
  if (f >= T.RACE[0] && f < T.BONK) { m.eyes = 'wide'; m.mouth = 'gasp'; m.earsUp = 1; }
  if (f >= T.BONK && f < T.BONK + 12) { m.eyes = 'wide'; m.mouth = 'gasp'; m.earsUp = 1; m.hop = 6; }
  if (f >= T.BONK + 12 && f < 800) { m.eyes = 'happy'; m.mouth = 'open'; m.arm = 160; m.arm2 = 150; m.hop = 12 * Math.abs(Math.sin((f - T.BONK) * 0.3 + k)); }
  return m;
}
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.BONK + 10 && f < T.BONK + 60) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.BONK) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}

// ------------------------------------------------------------------ stage pieces
function tag(ctx, x, y, n, a, col) {
  if (a < 0.03) return;
  ctx.save(); ctx.globalAlpha = a; withShadow(ctx, 3, 0.25);
  piece(ctx, cutCircle(x, y, 17, 17, 9900 + n + Math.round(x), 0.4, 18), '#FFFDF8', { grainA: 0.02, edge: col });
  noShadow(ctx); label(ctx, String(n), x, y + 1.5, 24, { fill: C.deep }); ctx.restore();
}
function drawFrameFx(ctx, f) {
  // empty-frame glow, row guides, the length (6) and height (5) tags
  const g = pulse(f, T.FRAME_GLOW, 30) + pulse(f, T.SWEEP[1], 18);
  if (g > 0.02) { ctx.save(); ctx.globalAlpha = Math.min(1, g); ctx.lineWidth = 9; ctx.strokeStyle = C.yellow; ctx.strokeRect(FRAME.x0 - 6, FRAME.y0 - 6, FRAME.x1 - FRAME.x0 + 12, FRAME.y1 - FRAME.y0 + 6); ctx.restore(); }
  const out = 1 - prog(T.SUMMIT[0] - 10, T.SUMMIT[0], f);
  for (let i = 1; i < 5; i++) {
    const a = clamp((f - (T.SIDE_TICKS + 5 * i)) / 5) * 0.6;
    if (a <= 0.02 || f >= T.landAt(i, 5) + 2) continue;
    ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(57,12,214,0.8)';
    ctx.strokeRect(FRAME.x0 + 4, cellY(i) - CELL / 2 + 3, FRAME.x1 - FRAME.x0 - 8, CELL - 6); ctx.restore();
  }
  for (let j = 0; j < 6; j++) tag(ctx, cellX(j), FRAME.y1 + 24, j + 1, clamp((f - T.landAt(0, j)) / 4) * out, C.orange);
  for (let i = 0; i < 5; i++) tag(ctx, FRAME.x0 - 26, cellY(i), i + 1, clamp((f - (T.SIDE_TICKS + 5 * i)) / 4) * out, '#06BEE6');
}
function cushionGlow(f, i, j) {
  let g = 0;
  g = Math.max(g, decay(f, T.landAt(i, j), 10) * 0.8);
  if (i === 0) g = Math.max(g, pulse(f, T.ROWS[0], 16));
  g = Math.max(g, pulse(f, T.ROW_PULSES + 6 * i, 16));
  if (i === 0 && j === 0) g = Math.max(g, pulse(f, T.UNIT, 26));
  g = Math.max(g, pulse(f, T.SWEEP[0] + i * 6 + j, 10));
  return g;
}
function drawCushions(ctx, f) {
  for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++) {
    const L = T.landAt(i, j);
    if (f < L - 12) continue;
    if (f < L) {
      // in flight from the box
      const u = (f - (L - 12)) / 12;
      const x = lerp(BOX.x, cellX(j), E.inOutSine(u)), y = lerp(BOX.y, cellY(i), u) - 150 * Math.sin(Math.PI * u);
      drawCushion(ctx, x, y, CELL * lerp(0.7, 1, u), { rot: (1 - u) * 2.5 });
      continue;
    }
    const land = decay(f, L, 8);
    const bonk = f >= T.BONK ? decay(f, T.BONK, 26) * Math.sin((f - T.BONK) * 0.9) * (0.04 + 0.03 * j) : 0;
    drawCushion(ctx, cellX(j), cellY(i), CELL, { squash: 1 - 0.12 * land + bonk, glow: cushionGlow(f, i, j) });
  }
}
function drawSign(ctx, f) {
  if (f < T.SIGN[0]) return;
  const u = E.outBack(prog(T.SIGN[0], T.SIGN[1], f)) * (1 - E.inCubic(prog(T.SUMMIT[0] - 12, T.SUMMIT[0], f)));
  const theta = (Math.PI / 2) * (1 - u);
  const tex = cardTex('sign', 300, 100, (x) => eqText(x, [['5 × 6 = ', C.ink], ['30', C.purple]], 150, 53, 66), '#FFF6C9');
  if (Math.cos(theta) > 0.03) drawPlane(ctx, tex, { x: 326 - 150, w: 300, hingeY: 904, h: 100, theta, dir: 1, F: 1600, shadow: 0.8, warm: 0.3 * pulse(f, T.SIGN[1], 20) });
  if (u > 0.02) for (const sx of [-1, 1]) splitPin(ctx, 326 + sx * 116, 910, 5);
}
function drawTrainAll(ctx, f) {
  const t = trainState(f);
  t.smoke = smokeAt(f);
  ctx.save();
  ctx.beginPath(); ctx.rect(f < T.RACE[0] ? MOUTH - 10 : BOOK.x, BOOK.y, BOOK.x + BOOK.w - (f < T.RACE[0] ? MOUTH - 10 : BOOK.x), BOOK.bot - BOOK.y); ctx.clip();
  drawTrain(ctx, t, (c) => drawRobot(c, robotRider(f)));
  ctx.restore();
  // the snapped brake lever flies off, spinning
  if (f >= T.BRAKE_SNAP && f < T.BRAKE_SNAP + 26) {
    const t0 = trainState(T.BRAKE_SNAP), u = f - T.BRAKE_SNAP;
    const lx = -130 * t0.dir, ly = -70, c = Math.cos(t0.tilt), sn = Math.sin(t0.tilt);
    const x0 = t0.x + lx * c - ly * sn, y0 = t0.y + lx * sn + ly * c;
    ctx.save(); ctx.translate(x0 - 3.2 * u, y0 - 9 * u + 0.55 * u * u); ctx.rotate(u * 0.5);
    ctx.strokeStyle = '#8A5A24'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -18); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -22, 7, 0, Math.PI * 2); ctx.fillStyle = C.orange; ctx.fill(); ctx.restore();
    if (u < 8) sparkle(ctx, x0, y0 + 14, 16 * (1 - u / 8) + 4, C.yellow);
  }
  // the tunnel's stone arch in front of the clipped edge
  ctx.save(); withShadow(ctx, 6, 0.3);
  ctx.lineWidth = 22; ctx.strokeStyle = '#C9B8F2'; ctx.beginPath(); ctx.moveTo(MOUTH - 4, 840); ctx.lineTo(MOUTH - 4, 760); ctx.arc(MOUTH - 66, 760, 62, 0, -Math.PI / 2, true); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(57,12,214,0.35)'; ctx.lineWidth = 2; for (const yy of [800, 770]) { ctx.beginPath(); ctx.moveTo(MOUTH - 15, yy); ctx.lineTo(MOUTH + 7, yy); ctx.stroke(); }
  // bonk burst
  const b = decay(f, T.BONK, 16);
  if (b > 0.02) for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.42; sparkle(ctx, FRAME.x1 + 10 + Math.cos(a) * (40 + 70 * (1 - b)), 1330 + Math.sin(a) * (40 + 70 * (1 - b)), 18 * b + 6, k % 2 ? C.yellow : '#FFFDF8'); }
}
function drawMice(ctx, f) {
  for (let k = 0; k < 2; k++) {
    const m = mouseState(k, f);
    ctx.save(); ctx.translate(m.x, 0); ctx.scale(-1, 1); ctx.translate(-m.x, 0); // face left, towards the frame
    drawMouse(ctx, m);
    ctx.restore();
  }
}
function drawStage(ctx, f) {
  drawFrameFx(ctx, f);
  drawCushions(ctx, f);
  drawSign(ctx, f);
  drawMice(ctx, f);
  drawTrainAll(ctx, f);
  // cheer: sparkles over the wall
  if (f >= T.CHEER && f < 800) { const r = rng(55); for (let k = 0; k < 14; k++) { const ph = r() * 6.28; const a = 0.5 + 0.5 * Math.sin(f * 0.25 + ph); sparkle(ctx, FRAME.x0 + r() * (FRAME.x1 - FRAME.x0 + 300), 960 + r() * 300, 6 + 10 * a, `rgba(249,227,14,${a})`); } }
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
  // the upright backdrop page: a playroom — striped wallpaper, a felt hill with the tunnel, the wooden upper track rising
  // to the summit and leaving the page, the lower track along the bottom ending at the crash frame (with a hazard edge
  // beyond it), and the shelf with the cushion box (2× texture for the close-ups)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, BOOK.bot);
  g.addColorStop(0, '#FFF0E0'); g.addColorStop(1, '#F6DDF0');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  for (let xx = BOOK.x; xx < BOOK.x + BOOK.w; xx += 68) { x.fillStyle = 'rgba(209,152,250,0.16)'; x.fillRect(xx, BOOK.y, 30, BOOK.bot - BOOK.y); }
  const r = rng(95);
  for (let k = 0; k < 26; k++) sparkle(x, BOOK.x + 20 + r() * (BOOK.w - 40), BOOK.y + 40 + r() * 900, 4 + r() * 5, 'rgba(145,31,249,0.18)');
  // floor strip under the lower track
  x.fillStyle = '#E9C79A'; x.fillRect(BOOK.x, LOW + 8, BOOK.w, BOOK.bot - LOW);
  // hazard edge beyond the frame (the table edge)
  for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? C.yellow : C.deep; x.beginPath(); x.moveTo(BOOK.x + k * 14, LOW + 8); x.lineTo(BOOK.x + k * 14 + 14, LOW + 8); x.lineTo(BOOK.x + k * 14 - 6, BOOK.bot); x.lineTo(BOOK.x + k * 14 - 20, BOOK.bot); x.closePath(); x.fill(); }
  const dg = x.createLinearGradient(BOOK.x, 0, FRAME.x0, 0); dg.addColorStop(0, 'rgba(40,16,60,0.35)'); dg.addColorStop(1, 'rgba(40,16,60,0)');
  x.fillStyle = dg; x.fillRect(BOOK.x, FRAME.y0 - 20, FRAME.x0 - BOOK.x, LOW - FRAME.y0 + 28);
  // track helper: rails + sleepers along a polyline
  const track = (p0, p1, seed) => {
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    x.save(); withShadow(x, 6, 0.25);
    x.strokeStyle = C.kraft; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(p0[0], p0[1] + 8); x.lineTo(p1[0], p1[1] + 8); x.stroke();
    x.restore();
    x.strokeStyle = C.kraftDk; x.lineWidth = 3;
    for (let d = 8; d < L; d += 26) { const px = p0[0] + ux * d, py = p0[1] + uy * d + 8; x.beginPath(); x.moveTo(px - uy * 8, py + ux * 8 - 6); x.lineTo(px + uy * 8, py - ux * 8 + 6); x.stroke(); }
    x.strokeStyle = '#8F7BC8'; x.lineWidth = 4; x.beginPath(); x.moveTo(p0[0], p0[1] + 1); x.lineTo(p1[0], p1[1] + 1); x.stroke();
  };
  // trestle posts for the upper track
  for (const px of [620, 860]) { x.fillStyle = C.kraftDk; x.fillRect(px - 7, railUp(px) + 14, 14, SHELF_Y - railUp(px) - 14); }
  // felt hill with the tunnel (dark mouth; the stone arch is drawn on top of the train)
  x.save(); withShadow(x, 10, 0.3);
  piece(x, cutPoly([[BOOK.x, 860], [BOOK.x, 690], [70, 640], [150, 618], [230, 652], [270, 720], [290, 860]], 960, 1.4, 14), '#6CCB8E', { grainA: 0.1 });
  x.restore();
  x.fillStyle = '#2A1650'; x.beginPath(); x.moveTo(MOUTH - 4, 842); x.lineTo(MOUTH - 4, 760); x.arc(MOUTH - 66, 760, 62, 0, -Math.PI / 2, true); x.lineTo(MOUTH - 128, 842); x.closePath(); x.fill();
  for (const [tx, ty] of [[70, 680], [240, 690], [110, 650]]) { x.fillStyle = '#3FA86C'; x.beginPath(); x.arc(tx, ty, 10, 0, Math.PI * 2); x.fill(); }
  track([MOUTH - 130, 830 + (130 * 110) / 740], [SUMMIT_X, railUp(SUMMIT_X)], 970);
  track([SUMMIT_X, railUp(SUMMIT_X)], [BOOK.x + BOOK.w + 10, railUp(BOOK.x + BOOK.w + 10)], 971);
  track([FRAME.x1, LOW], [BOOK.x + BOOK.w + 10, LOW], 972);
  // the crash frame (wooden): the area to cover; buffer stop behind it
  x.save(); withShadow(x, 8, 0.3);
  piece(x, cutPoly([[FRAME.x0 - 14, FRAME.y0 - 14], [FRAME.x1 + 14, FRAME.y0 - 14], [FRAME.x1 + 14, LOW + 6], [FRAME.x0 - 14, LOW + 6]], 973, 0.6, 12), C.kraft, { grainA: 0.1 });
  x.restore();
  piece(x, cutPoly([[FRAME.x0, FRAME.y0], [FRAME.x1, FRAME.y0], [FRAME.x1, LOW], [FRAME.x0, LOW]], 974, 0.4, 12), '#FFF8EE', { grainA: 0.05, edge: 'rgba(57,12,214,0.35)' });
  for (const [px, py] of [[FRAME.x0 - 7, FRAME.y0 - 7], [FRAME.x1 + 7, FRAME.y0 - 7]]) splitPin(x, px, py, 5);
  // the shelf + the cushion box (open)
  x.save(); withShadow(x, 6, 0.3);
  piece(x, cutPoly(roundRectPts(588, SHELF_Y, 330, 16, 4), 975, 0.4, 10), C.kraft, { grainA: 0.1 });
  for (const bx of [610, 896]) piece(x, cutPoly([[bx - 6, SHELF_Y + 16], [bx + 6, SHELF_Y + 16], [bx + 6, SHELF_Y + 50], [bx - 6, SHELF_Y + 40]], 976 + bx, 0.3, 6), C.kraftDk, { grainA: 0.05 });
  piece(x, cutPoly(roundRectPts(690, SHELF_Y - 86, 120, 86, 8), 977, 0.5, 10), C.violet, { grainA: 0.08 });
  piece(x, cutPoly([[690, SHELF_Y - 86], [810, SHELF_Y - 86], [824, SHELF_Y - 120], [704, SHELF_Y - 124]], 978, 0.5, 8), C.purple, { grainA: 0.06 });
  x.restore();
  sparkle(x, 750, SHELF_Y - 44, 18, C.yellow);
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
  line('STOP THAT', 58, C.deep);
  line('TRAIN!', 140, C.purple);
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
    const count = (l) => /^6(!|,)/.test(l[0]); // the growing count captions '6!' … '6, 12, 18, 24, 30!'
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
  // out-of-focus toy blocks at the bottom corners (closest depth layer)
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(9px)';
  for (const [bx, by, s, col, rot] of [[-20, 1760, 190, 'rgba(248,111,3,0.95)', 0.12], [120, 1850, 150, 'rgba(57,12,214,0.95)', -0.1], [930, 1780, 200, 'rgba(6,190,230,0.95)', -0.15], [1040, 1700, 150, 'rgba(249,227,14,0.95)', 0.1]]) {
    x.save(); x.translate(bx + s / 2, by + s / 2); x.rotate(rot); x.fillStyle = col; x.beginPath(); x.roundRect(-s / 2, -s / 2, s, s, 22); x.fill(); x.restore();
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
  ctx.drawImage(floorProps(), 0, 0);
  drawBaker(ctx, bakerState(f));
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
