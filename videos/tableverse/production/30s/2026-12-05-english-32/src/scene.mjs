// "Escape the Croc!" (fractions of a set: 15 stones shared fairly between 3 frogs give three equal shares of 5 — one
// third of 15 is 5; each frog lays its third as one row of the path: 3 rows of 5, 3 × 5 = 15) — Pop-up Counting
// Storybook (english-32). Entertainment first: three frogs on a sandy island need a stepping-stone path home across a
// river with a goofy purple croc in it. The leader deals the 15 stones one at a time — one each, again and again — so the
// shares stay fair: 5 each, one third each. Each frog throws its five into the river as one row; three rows of five make
// the fifteen-stone path. The frogs jump home; the croc lunges and bites a stone — crunch, ouch! Beat-synced cuts
// (100 bpm); sharp close-ups.
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A close on the frog and the croc's open jaws: "ESCAPE THE CROC!";
// THUMB_CAND=B wide on the river, the island and the croc's eyes: "CROC ALERT!"); the winner is the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawFrog } from './frog.mjs';
import { drawCroc } from './croc.mjs';
import { drawStone, drawRipple, drawPlop, drawHomeLog, drawFracTag, drawNumTag } from './river.mjs';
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
const CAND = process.env.THUMB_CAND || 'A';

// ------------------------------------------------------------------ layout (world px)
const CX = 500; // caption centre (captions live in x 100–900)
const CAP_Y = 372; // caption centre: the upper band y ≈ 280–460
const BOOK = { x: 30, y: 448, w: 1020, bot: 1500 }; // backdrop page
const BAR_Y = 412;
const RES = 2; // cached page texture at 2× so the close-ups stay sharp
const BANK = { top: 662, lip: 748 }; // far bank (grass) — the river starts at the lip
const ISL = { cx: 560, cy: 1262, rx: 410, ry: 84, face: 46 }; // the sandy island (top surface ellipse + front face)
const FCOL = [C.violet, C.orange, '#00B8C8']; // each frog's colour (its share's painted dots, its tags)
const FROGS = [{ tie: C.violet }, { cap: true }, { scarf: C.cyan }];
const F_X = [490, 660, 830], F_Y = 1236; // frogs' places on the island
const FROG_S = 0.55, SR = 34; // frog scale; stone radius
const PILE_Y = 1322, PILE_DY = 13; // each frog's share: a little stack in front of it
const HEAP = { x: 300, y: 1300, dx: 46, dy: 17 }; // the heap of 15 stones: rows of 5, 4, 3, 2, 1
const ROW_Y = [1090, 968, 846], ROW_X = [230, 385, 540, 695, 850]; // the path: three rows of five (a winding route)
const Q = [[245, 1206], [352, 1214], [455, 1224]]; // the queue at the start of the path
const LOG = { x: 850, y: 708 }; // the frogs' home on the far bank
const SEAT = [[775, 668], [850, 662], [925, 668]];
const SIGN_HINGE = 742, SIGN_X = 300;
const BAKER = { x: 250, y: 1690, s: 0.74 };
const CROSS_START = [T.CROSS0, T.CROSS0 + 7, T.CROSS0 + 18]; // the last frog leaves the last stone just as the croc bites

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
  if (CAND === 'B' && f < 54) return { z: 1.22, fx: 540, fy: 1110 }; // candidate B: the river, the island, the croc's eyes
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const sh = 7 * Math.max(0, 1 - Math.abs(f - T.CHOMP - 1) / 10) * (f >= T.CHOMP ? 1 : 0); // the crunch jolts the camera
  return { z: lerp(s.z[0], s.z[1], u), fx: lerp(s.f[0][0], s.f[1][0], u) + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ stones: heap → shares → path
const CROC_S = 0.56;
const arcPt = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(Math.PI * u)];
/** heap stone i (0 = top): rows of 5, 4, 3, 2, 1 */
function heapPos(i) {
  let r = 4, n = 1, k = i;
  while (k >= n) { k -= n; r -= 1; n += 1; }
  return [HEAP.x + (k - (n - 1) / 2) * HEAP.dx, HEAP.y - r * HEAP.dy];
}
const dealOf = (i) => ({ r: Math.floor(i / 3), j: i % 3 });
const dealLand = (i) => { const { r, j } = dealOf(i); return T.ROUNDS[r] + 3 * j; };
const dealLaunch = (i) => dealLand(i) - T.DEAL_FLIGHT;
const pilePos = (j, lvl) => [F_X[j], PILE_Y - lvl * PILE_DY];
const rowSlot = (j, k) => [j === 1 ? ROW_X[4 - k] : ROW_X[k], ROW_Y[j]];
const throwT = (k) => T.THROW0 + 9 * k; // frog j throws its k-th stone (from the top of its share)
const throwLand = (k) => throwT(k) + T.THROW_FLIGHT;
// the cover stone (heap stone 0) is in the leader's hands at frame 0 and flies back onto the heap as it leaps
const COVER_TOSS = [T.LEAP[0] + 1, 40];
function coverHold() { return [Q[2][0] - 10 + 0, 1196 - 26]; }

/** every stone this frame: { x, y, tint, key, fly, wet, glow } */
function stones(f) {
  const out = [];
  for (let i = 0; i < 15; i++) {
    const { r, j } = dealOf(i);
    const L = dealLaunch(i), Ld = dealLand(i);
    if (i === 0 && f < COVER_TOSS[1]) {
      if (f < COVER_TOSS[0]) continue; // held by the frog (drawn with it)
      const u = E.inOutSine(prog(COVER_TOSS[0], COVER_TOSS[1], f));
      const p = arcPt(coverHold(), heapPos(0), u, 150);
      out.push({ x: p[0], y: p[1], key: 3000, fly: true });
      continue;
    }
    if (f < L) { const p = heapPos(i); out.push({ x: p[0], y: p[1], key: p[1] }); continue; }
    if (f < Ld) {
      const u = E.inOutSine(prog(L, Ld, f));
      const p = arcPt(heapPos(i), pilePos(j, r), u, 90 + 30 * j);
      out.push({ x: p[0], y: p[1], key: 3000, fly: true });
      continue;
    }
    // in frog j's share (level r) until thrown: stone k = 4 − r goes first-from-the-top
    const k = 4 - r, tT = throwT(k), tL = throwLand(k);
    const glow = Math.max(pulse(f, T.SHARES + 6 * j, 22), 0.8 * pulse(f, T.FIVE_EACH, 20), j === 0 ? pulse(f, T.FIVE, 22) : 0);
    if (f < tT) { const p = pilePos(j, r); out.push({ x: p[0], y: p[1], key: p[1] + 0.01 * r, tint: FCOL[j], pop: f - Ld, glow }); continue; }
    const s = rowSlot(j, k);
    if (f < tL) {
      const u = E.inOutSine(prog(tT, tL, f));
      const p = arcPt(pilePos(j, r), s, u, 150 + 40 * j);
      out.push({ x: p[0], y: p[1], key: 3000, tint: FCOL[j], fly: true });
      continue;
    }
    const rg = Math.max(pulse(f, T.ROWS_GLOW + 6 * j, 24), 0.8 * pulse(f, T.FIFTEEN, 22));
    out.push({ x: s[0], y: s[1], key: s[1], tint: FCOL[j], wet: true, glow: rg, landed: f - tL, slot: [j, k] });
  }
  return out;
}
function shareCount(j, f) { let n = 0; for (let r = 0; r < 5; r++) if (f >= T.ROUNDS[r] + 3 * j) n++; return n; }

// ------------------------------------------------------------------ frogs
/** crossing path for frog j: queue → 15 stones (3 rows of 5, winding) → its seat on the home log */
function pathPts(j) {
  const P = [Q[j]];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) { const s = rowSlot(r, k); P.push([s[0], s[1] - 6]); }
  P.push(SEAT[j]);
  return P;
}
const QUEUE_T = [560, 565, 570];
function frogPos(j, f) {
  let x = F_X[j], y = F_Y, hop = 0, air = 0, key = F_Y, onLog = false;
  if (j === 0 && f < T.LEAP[1]) {
    // the hook: at the back edge, then the big leap clear of the jaws
    const a = [Q[2][0] - 10, 1196], b = [F_X[0], F_Y];
    if (f < T.LEAP[0]) { x = a[0]; y = a[1]; }
    else { const u = prog(T.LEAP[0], T.LEAP[1], f); const p = arcPt(a, b, E.outSine(u), 120); x = p[0]; y = p[1]; air = u < 0.92 ? 1 : 0; }
    key = 2000;
  }
  if (f >= QUEUE_T[j]) {
    const u = prog(QUEUE_T[j], QUEUE_T[j] + 9, f);
    const p = arcPt([F_X[j], F_Y], Q[j], E.inOutSine(u), 50); x = p[0]; y = p[1]; air = u > 0 && u < 1 ? 1 : 0; key = y;
  }
  const st = CROSS_START[j];
  if (f >= st) {
    const P = pathPts(j), n = P.length - 1;
    const h = (f - st) / T.HOP, i = Math.floor(h);
    if (i >= n) { x = P[n][0]; y = P[n][1]; onLog = true; key = LOG.y + 2 + j * 0.1; }
    else { const u = h - i; const p = arcPt(P[i], P[i + 1], u, i === n - 1 ? 70 : 44); x = p[0]; y = p[1]; air = u > 0.08 && u < 0.92 ? 1 : 0; key = Math.max(P[i][1], P[i + 1][1]) + 1; if (i === n - 1) key = LOG.y + 2; }
  }
  return { x, y, hop, air, key, onLog };
}
function frogState(j, f) {
  const p = frogPos(j, f);
  const st = { j, x: p.x, y: p.y, s: FROG_S, key: p.key, legs: p.air, eyes: 'open', look: [0, 0], mouth: 'smile', armL: 20, armR: 20, ...FROGS[j] };
  if ((f + 31 * j) % 89 < 3) st.eyes = 'closed';
  const look = (tx, ty) => [clamp((tx - p.x) / 160, -1, 1), clamp((ty - (p.y - 150)) / 160, -1, 1)];
  // ---- hook
  if (f < 54) {
    if (j === 0) {
      if (f < T.LEAP[0]) { st.hold = 'chest'; st.holdR = SR / FROG_S; st.eyes = 'wide'; st.look = [-1, -0.8]; st.mouth = 'o'; st.x += 1.5 * Math.sin(f * 2.4); }
      else if (f < T.LEAP[1]) { st.eyes = 'wide'; st.mouth = 'open'; st.armL = st.armR = 150; }
      else { st.eyes = 'wide'; st.look = [-1, -0.4]; st.mouth = 'o'; st.armL = 40; st.armR = 40; st.squashY = 1 - 0.12 * pulse(f, T.LEAP[1], 8); st.squashX = 1 + 0.1 * pulse(f, T.LEAP[1], 8); }
    } else if (f >= T.LEAP[0]) { st.eyes = 'wide'; st.mouth = 'o'; st.look = [-1, -0.3]; st.armL = st.armR = lerp(20, 140, E.outBack(prog(T.LEAP[0], T.LEAP[0] + 6, f))); st.hop = 8 * pulse(f, T.SNAP, 10); }
    else { st.eyes = 'wide'; st.look = [-1, -0.5]; st.mouth = 'o'; }
    if (CAND === 'B' && f < T.SNAP) { st.x = F_X[j]; st.y = F_Y; st.key = F_Y; st.hold = null; st.eyes = 'wide'; st.look = [-1, -0.2]; st.mouth = 'o'; st.armL = st.armR = 60; }
    return st;
  }
  // ---- the river: home, the heap, three frogs
  if (f < 144) {
    st.look = f < T.HEAP_TAG ? [0.6, -1] : look(HEAP.x, HEAP.y);
    const t0 = T.FROGS_WAVE + 6 * j;
    if (f >= t0 && f < t0 + 20) { st.hop = 16 * pulse(f, t0, 12); st.armR = 150 + 10 * Math.sin((f - t0) * 0.9); st.eyes = 'happy'; st.mouth = 'open'; }
    return st;
  }
  // ---- dealing: the leader tosses one stone to each frog, five rounds
  if (f < 288) {
    if (j === 0) {
      st.eyes = 'determined'; st.mouth = 'grin'; st.look = look(HEAP.x, HEAP.y);
      for (let i = 0; i < 15; i++) { const L = dealLaunch(i); if (f >= L - 3 && f < L + 4) { st.armL = 150; st.armR = lerp(150, 60, prog(L, L + 4, f)); st.look = look(pilePos(dealOf(i).j, 0)[0], 1200); } }
    } else { st.armL = st.armR = 80; st.look = look(HEAP.x, HEAP.y - 60); }
    for (let r = 0; r < 5; r++) { const ld = T.ROUNDS[r] + 3 * j; if (f >= ld && f < ld + 8) { st.hop = 7 * pulse(f, ld, 8); st.eyes = 'happy'; st.mouth = 'open'; } }
    if (f >= 266) { st.eyes = 'happy'; st.mouth = 'open'; st.armL = st.armR = 120; }
    return st;
  }
  // ---- three equal shares, one third each
  if (f < 450) {
    st.look = [0, 0.8];
    const t0 = T.SHARES + 6 * j;
    if (f >= t0 && f < t0 + 16) { st.hop = 12 * pulse(f, t0, 12); st.armL = st.armR = 130; st.eyes = 'happy'; st.mouth = 'open'; }
    if (f >= T.FIVE_EACH && f < T.FIVE_EACH + 14) { st.eyes = 'happy'; st.mouth = 'open'; }
    const t3 = T.THIRD + 4 * j;
    if (f >= t3 && f < t3 + 30) { st.armR = 150; st.look = [0.3, -1]; st.mouth = 'grin'; }
    if (f >= T.SIGN[0]) st.look = look(SIGN_X, 680);
    if (f >= T.FIVE && f < T.FIVE + 14) { st.eyes = 'happy'; st.mouth = 'open'; st.hop = 8 * pulse(f, T.FIVE + 2 * j, 10); }
    return st;
  }
  // ---- building: each frog throws its five into the river
  if (f < 504) {
    st.eyes = 'determined'; st.mouth = 'grin'; st.look = look(ROW_X[2], ROW_Y[j]);
    for (let k = 0; k < 5; k++) { const t = throwT(k); if (f >= t - 4 && f < t + 4) { st.armL = st.armR = lerp(150, 70, prog(t, t + 4, f)); st.squashY = 1 + 0.05 * pulse(f, t - 4, 8); } }
    return st;
  }
  // ---- three rows of five: cheer, then queue up at the start of the path
  if (f < CROSS_START[j]) {
    st.look = look(540, ROW_Y[1]);
    const t0 = T.ROWS_GLOW + 6 * j;
    if (f >= t0 && f < t0 + 16) { st.hop = 10 * pulse(f, t0, 12); st.armL = st.armR = 130; st.eyes = 'happy'; st.mouth = 'open'; }
    if (f >= T.FIFTEEN && f < T.FIFTEEN + 16) { st.eyes = 'happy'; st.mouth = 'open'; st.armL = st.armR = 150; }
    if (f >= QUEUE_T[j] + 9) { st.eyes = 'determined'; st.mouth = 'grin'; st.look = [0, -1]; }
    return st;
  }
  // ---- jump! jump! jump! home!
  if (!p.onLog) { st.eyes = 'determined'; st.mouth = 'grin'; st.look = [0, -1]; st.armL = st.armR = p.air ? 120 : 60; if (!p.air) { st.squashY = 0.9; st.squashX = 1.08; } return st; }
  const pathEnd = CROSS_START[j] + (pathPts(j).length - 1) * T.HOP;
  if (f < pathEnd + 8) { st.squashY = 1 - 0.14 * pulse(f, pathEnd, 8); st.squashX = 1 + 0.1 * pulse(f, pathEnd, 8); st.armL = st.armR = 150; st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= T.CHOMP - 2 && f < T.CHOMP + 18) { st.eyes = 'wide'; st.mouth = 'o'; st.look = [1, 1]; st.armL = st.armR = 100; }
  if (f >= T.CHOMP + 18) {
    st.eyes = 'happy'; st.mouth = 'laugh'; st.look = [1, 1];
    st.hop = 6 * Math.abs(Math.sin((f - T.CHOMP) * 0.35 + j));
    st.armL = 40 + 20 * Math.sin(f * 0.5 + j); st.armR = j === 0 ? 105 : 40 + 20 * Math.sin(f * 0.5 + j + 1.5);
    st.rot = 5 * Math.sin((f - T.CHOMP) * 0.35 + j);
  }
  return st;
}

// ------------------------------------------------------------------ the croc
function crocState(f) {
  const c = { x: 215, y: 1172, s: CROC_S, dir: 1, open: 0, rise: 0.15, eyes: 'sly', look: [1, 0], t: f, chip: false, key: 1172, visible: true };
  if (f < 54) {
    if (CAND === 'B' && f < T.SNAP) { Object.assign(c, { x: 230, y: 1040, rise: 0.18, open: 0, eyes: 'sly', look: [1, 0.6], key: 1040 }); return c; }
    c.rise = 1; c.tilt = 0.12 * (1 - prog(T.SNAP, T.SNAP + 6, f)); c.open = 1 - E.inCubic(prog(T.SNAP, T.SNAP + 3, f)); c.eyes = 'open'; c.look = [1, 0.5];
    if (f >= T.SNAP + 3) { c.eyes = 'wide'; c.look = [1, 0.2]; }
    if (f >= 26) { c.rise = lerp(1, 0.15, E.inOutSine(prog(26, 46, f))); c.eyes = f < 40 ? 'wide' : 'sly'; }
    return c;
  }
  if (f < 144) { const u = prog(54, 144, f); Object.assign(c, { x: lerp(120, 880, u), y: 1004, rise: 0.16, look: [1, 0.4], key: 1004 }); return c; }
  if (f < 288) { const u = prog(144, 288, f); Object.assign(c, { x: lerp(770, 600, u), y: 1452, dir: -1, rise: 0.13, look: [0, -1], key: 1452 }); return c; }
  if (f < 450) { const u = prog(288, 450, f); Object.assign(c, { x: lerp(600, 380, u), y: 1452, dir: -1, rise: 0.13, look: [0, -1], key: 1452 }); if (f >= T.FIVE && f < T.FIVE + 12) c.eyes = 'wide'; return c; }
  if (f < 504) {
    Object.assign(c, { x: 990, y: 1028, dir: -1, rise: 0.15, eyes: 'wide', look: [-1, 0], key: 1028 });
    for (let k = 0; k < 5; k++) if (f >= throwLand(k) && f < throwLand(k) + 4) c.eyes = 'closed';
    return c;
  }
  if (f < 594) { Object.assign(c, { x: 108, y: 906, rise: 0.15, look: [1, 0.2], key: 906 }); return c; }
  // the lunge at the far end of the top row
  Object.assign(c, { x: 930, y: 882, dir: -1, key: 882, eyes: 'wide', look: [-1, -0.3], tilt: 0.1 });
  if (f < T.LUNGE[0]) { c.rise = 0; c.visible = false; return c; }
  if (f < T.CHOMP) { c.rise = E.outBack(prog(T.LUNGE[0], T.LUNGE[0] + 8, f)); c.open = E.outCubic(prog(T.LUNGE[0] + 4, T.LUNGE[1], f)); return c; }
  c.rise = 1; c.open = 1 - E.inCubic(prog(T.CHOMP, T.CHOMP + 2, f));
  if (f >= T.CHOMP + 2) { c.chip = true; c.eyes = 'ouch'; }
  if (f >= T.DIZZY[0]) {
    // lets go of the stone (it is still there), sinks a little behind it, dizzy; then a sheepish grin, and away
    c.eyes = 'dizzy'; c.tilt = 0; c.x = lerp(930, 943, prog(T.DIZZY[0], T.DIZZY[0] + 10, f)); c.rise = lerp(1, 0.78, prog(T.DIZZY[0], T.DIZZY[0] + 10, f)); c.key = 840;
    c.open = 0.1 * pulse(f, T.DIZZY[0], 14);
  }
  if (f >= T.LAUGH + 26) { c.eyes = 'happy'; c.open = 0.18; }
  if (f >= T.SINK[0]) { c.rise = lerp(0.78, -0.25, E.inCubic(prog(T.SINK[0], T.SINK[1], f))); c.eyes = 'happy'; c.open = 0.18 * (1 - prog(T.SINK[0], T.SINK[0] + 8, f)); }
  if (f >= T.SINK[1]) c.visible = false;
  return c;
}

// ------------------------------------------------------------------ drawing
function drawFlow(ctx, f) {
  // the river flows: short pale dashes drifting to the right (skipping the island)
  const r = rng(77);
  ctx.save(); ctx.lineCap = 'round';
  for (let k = 0; k < 46; k++) {
    const y = BANK.lip + 24 + r() * (BOOK.bot - BANK.lip - 30), sp = 0.8 + 0.8 * r(), len = 24 + 30 * r();
    const x = BOOK.x + ((r() * BOOK.w + f * sp * 1.6) % (BOOK.w + 80)) - 40;
    const dx = (x - ISL.cx) / (ISL.rx + 30), dy = (y - ISL.cy) / (ISL.ry + 70);
    if (dx * dx + dy * dy < 1) continue;
    ctx.strokeStyle = `rgba(230,252,255,${0.25 + 0.25 * r()})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len / 2, y - 3, x + len, y); ctx.stroke();
  }
  ctx.restore();
}
let ISLAND = null;
function island() {
  // the sandy island (cached at 2×): a pale sand top, a darker sandy front face, a foam ring, pebbles and two reed tufts
  if (ISLAND) return ISLAND;
  const x0 = ISL.cx - ISL.rx - 40, y0 = ISL.cy - ISL.ry - 60, w = 2 * ISL.rx + 80, h = 2 * ISL.ry + ISL.face + 110;
  const c = createCanvas(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES); x.translate(-x0, -y0);
  // foam ring on the water
  x.fillStyle = 'rgba(236,252,255,0.9)';
  for (let a = 0; a < Math.PI * 2; a += 0.09) { const px = ISL.cx + Math.cos(a) * (ISL.rx + 8), py = ISL.cy + ISL.face * 0.6 + Math.sin(a) * (ISL.ry + 14); x.beginPath(); x.arc(px, py, 9 + 3 * Math.sin(a * 7), 0, Math.PI * 2); x.fill(); }
  // front face
  withShadow(x, 10, 0.3);
  piece(x, cutCircle(ISL.cx, ISL.cy + ISL.face, ISL.rx, ISL.ry, 5101, 1.2, 70), '#C99A5B', { margin: 3, grainA: 0.1 });
  noShadow(x);
  x.fillStyle = '#C99A5B'; x.fillRect(ISL.cx - ISL.rx + 3, ISL.cy, 2 * ISL.rx - 6, ISL.face);
  // top
  const g = x.createLinearGradient(0, ISL.cy - ISL.ry, 0, ISL.cy + ISL.ry);
  g.addColorStop(0, '#F8E3B4'); g.addColorStop(1, '#ECCB8C');
  piece(x, cutCircle(ISL.cx, ISL.cy, ISL.rx, ISL.ry, 5102, 1.2, 70), g, { margin: 3, grainA: 0.08 });
  const r = rng(91);
  for (let k = 0; k < 180; k++) { const a = r() * Math.PI * 2, rr = Math.sqrt(r()); x.fillStyle = `rgba(160,110,50,${0.12 + 0.12 * r()})`; x.beginPath(); x.arc(ISL.cx + Math.cos(a) * rr * (ISL.rx - 20), ISL.cy + Math.sin(a) * rr * (ISL.ry - 10), 1 + 2 * r(), 0, Math.PI * 2); x.fill(); }
  // reed tufts at the ends
  x.lineCap = 'round';
  for (const [bx, by, sgn] of [[ISL.cx - ISL.rx + 40, ISL.cy + 10, -1], [ISL.cx + ISL.rx - 34, ISL.cy + 4, 1]]) {
    for (const [a, l] of [[-0.35, 70], [0, 92], [0.3, 64]]) {
      x.strokeStyle = '#3E9B5A'; x.lineWidth = 7; x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + sgn * Math.sin(a) * l * 0.5 + 8 * sgn, by - l * 0.6, bx + Math.sin(a) * l * sgn, by - l); x.stroke();
    }
    x.fillStyle = '#8A5A2B'; x.beginPath(); x.ellipse(bx + 2 * sgn, by - 84, 6, 16, 0, 0, Math.PI * 2); x.fill();
  }
  ISLAND = { c, x0, y0, w, h };
  return ISLAND;
}
function drawPathHint(ctx, f) {
  const a = clamp((f - T.PATH_HINT) / 8) * (1 - clamp((f - 128) / 12));
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([4, 20]); ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = '#FFFDF8';
  const grow = E.outCubic(prog(T.PATH_HINT, T.PATH_HINT + 24, f));
  ctx.beginPath(); ctx.moveTo(300, 1180);
  const pts = []; for (let k = 0; k <= 40 * grow; k++) { const u = k / 40; pts.push([lerp(300, 760, u) + 150 * Math.sin(u * Math.PI * 2.2), lerp(1180, 712, u)]); }
  pts.forEach((p) => ctx.lineTo(...p)); ctx.stroke(); ctx.setLineDash([]);
  if (grow > 0.98) { const p = pts[pts.length - 1]; ctx.translate(p[0], p[1]); ctx.rotate(-0.4); ctx.fillStyle = '#FFFDF8'; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-12, -16); ctx.lineTo(-12, 16); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function drawTags(ctx, f) {
  // the heap's 15
  const ht = E.outBack(prog(T.HEAP_TAG, T.HEAP_TAG + 8, f)) * (1 - clamp((f - 150) / 8));
  if (ht > 0.01) drawNumTag(ctx, HEAP.x, HEAP.y - 120, '15', C.deep, ht * 1.15);
  // each frog's count (dealing), then its one-third tag
  for (let j = 0; j < 3; j++) {
    const n = shareCount(j, f);
    const out = 1 - clamp((f - T.THIRD - 4 * j) / 4);
    if (n > 0 && out > 0.01 && f < 450) {
      const ld = T.ROUNDS[n - 1] + 3 * j;
      const pop = 1 + 0.35 * pulse(f, ld, 8) + 0.25 * pulse(f, T.FIVE_EACH, 16);
      drawNumTag(ctx, F_X[j], 1090, String(n), FCOL[j], pop * out);
    }
    const t3 = T.THIRD + 4 * j;
    const fs = E.outBack(prog(t3, t3 + 8, f)) * (1 - clamp((f - 444) / 6));
    if (fs > 0.01) drawFracTag(ctx, F_X[j], 1074, 1, 3, FCOL[j], fs * (1 + 0.15 * pulse(f, T.FIVE, 16) * (j === 0)));
  }
  // a 5 at the end of each row of the path
  for (let j = 0; j < 3; j++) {
    const t0 = T.ROWS_GLOW + 6 * j;
    const rs = E.outBack(prog(t0, t0 + 8, f)) * (1 - clamp((f - 592) / 6));
    if (rs > 0.01) drawNumTag(ctx, 952, ROW_Y[j] - 4, '5', FCOL[j], rs * (1 + 0.2 * pulse(f, T.FIFTEEN, 16)));
  }
}
function drawShareRings(ctx, f) {
  // "Three equal shares": a dashed ring round each share, lit in turn
  for (let j = 0; j < 3; j++) {
    const t0 = T.SHARES + 6 * j;
    const a = clamp((f - t0) / 5) * (1 - clamp((f - 440) / 8));
    if (a <= 0.01 || f >= 450) continue;
    ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([10, 9]); ctx.lineWidth = 5 + 3 * pulse(f, t0, 18); ctx.strokeStyle = FCOL[j];
    ctx.beginPath(); ctx.ellipse(F_X[j], PILE_Y - 26, 58, 52, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
}
function drawRowGlow(ctx, f) {
  for (let j = 0; j < 3; j++) {
    const g = Math.max(pulse(f, T.ROWS_GLOW + 6 * j, 26), 0.7 * pulse(f, T.FIFTEEN, 24));
    if (g <= 0.02) continue;
    ctx.save(); ctx.globalAlpha = g; ctx.lineWidth = 7; ctx.strokeStyle = FCOL[j]; ctx.setLineDash([2, 15]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(540, ROW_Y[j], 360, 44, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
}
function fracCard(x, cx, cy, size, col) {
  label(x, '1', cx, cy - size * 0.44, size, { fill: col });
  x.fillStyle = col; x.fillRect(cx - size * 0.32, cy - 3, size * 0.64, 6);
  label(x, '3', cx, cy + size * 0.5, size, { fill: col });
}
function drawSign(ctx, f) {
  if (f < T.SIGN[0]) return;
  const flip = f >= T.FLIP[0] && f < T.FLIP[1] ? Math.sin(Math.PI * prog(T.FLIP[0], T.FLIP[1], f)) : 0;
  const second = f >= (T.FLIP[0] + T.FLIP[1]) / 2;
  const out = E.inCubic(prog(T.CROSS0 - 2, T.CROSS0 + 8, f)); // folds away before the crossing caption
  const u = E.outBack(prog(T.SIGN[0], T.SIGN[1], f)) * (1 - out) * (1 - flip);
  if (u <= 0.01) return;
  const tex = second
    ? cardTex('sign2', 460, 128, (x) => eqText(x, [['3 × 5 = ', C.ink], ['15', C.purple]], 230, 66, 74), '#FFF6C9')
    : cardTex('sign1', 460, 128, (x) => { fracCard(x, 92, 62, 46, C.purple); eqText(x, [['of 15 = ', C.ink], ['5', C.purple]], 270, 66, 70); }, '#FFF6C9');
  const warm = second ? 0.35 * pulse(f, T.FIFTEEN, 22) : 0.35 * pulse(f, T.FIVE, 22);
  drawPlane(ctx, tex, { x: SIGN_X - 230, w: 460, hingeY: SIGN_HINGE, h: 128, theta: -(Math.PI / 2) * (1 - u), dir: -1, F: 1600, shadow: 0.8, warm });
}
function drawCrunch(ctx, f) {
  // the bite: a jagged paper starburst on the stone, with two tooth chips flying off
  const u = (f - T.CHOMP) / 12;
  if (u < 0 || u > 1) return;
  const sc = E.outBack(clamp(u * 3)) * (1 - clamp((u - 0.6) / 0.4)), cx = ROW_X[4], cy = ROW_Y[2] - 18;
  if (sc > 0.01) {
    const pts = [];
    for (let k = 0; k < 18; k++) { const a = (k * Math.PI) / 9 + 0.2, r = (k % 2 ? 34 : 78) * sc; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8]); }
    piece(ctx, cutPoly(pts, 5100, 0.5, 8), C.yellow, { margin: 4, grainA: 0.04 });
  }
  for (let k = 0; k < 2; k++) {
    const t = clamp(u * 1.4), dx = (k ? 1 : -0.6) * 120 * t, dy = -150 * t + 260 * t * t;
    ctx.save(); ctx.translate(cx + 40 + dx, cy - 10 + dy); ctx.rotate(t * 7 * (k ? 1 : -1));
    piece(ctx, cutPoly([[-9, -6], [9, -6], [2, 10]], 5110 + k, 0.3, 6), '#FFFDF8', { margin: 0, grainA: 0.02, edge: 'rgba(60,30,90,0.5)' });
    ctx.restore();
  }
}
function drawDizzy(ctx, f, c) {
  if (f < T.DIZZY[0] || f >= T.SINK[0] + 6 || !c.visible) return;
  const a = clamp((f - T.DIZZY[0]) / 6) * (1 - clamp((f - T.SINK[0]) / 6));
  const cx = c.x + 40, cy = c.y - 118;
  for (let k = 0; k < 4; k++) {
    const an = f * 0.16 + (k * Math.PI) / 2;
    sparkle(ctx, cx + Math.cos(an) * 70, cy + Math.sin(an) * 18, 13 * a, k % 2 ? C.yellow : '#FFFFFF');
  }
}
function drawBubbles(ctx, f, c) {
  if (f < T.SINK[0] + 6 || f > T.SINK[1] + 30) return;
  for (let k = 0; k < 6; k++) {
    const t0 = T.SINK[0] + 6 + 5 * k, u = (f - t0) / 18;
    if (u < 0 || u > 1) continue;
    const bx = c.x - 60 + 26 * Math.sin(k * 2.3), by = c.y - 10 - 40 * u;
    ctx.strokeStyle = `rgba(240,253,255,${1 - u})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, 7 + 5 * u, 0, Math.PI * 2); ctx.stroke();
  }
}
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.LAUGH && f < T.LAUGH + 60) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.LAUGH) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f) {
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  drawFlow(ctx, f);
  drawPathHint(ctx, f);
  // the home log's door lights up on "home"
  const glow = Math.max(pulse(f, T.HOME_GLOW, 50), 0.8 * pulse(f, 625, 40), f >= 660 ? 0.6 : 0);
  const items = [];
  items.push({ key: LOG.y, draw: () => drawHomeLog(ctx, { x: LOG.x, y: LOG.y, glow, flagT: f }) });
  const isl = island();
  items.push({ key: ISL.cy - ISL.ry, draw: () => ctx.drawImage(isl.c, isl.x0, isl.y0, isl.w, isl.h) });
  for (const s of stones(f)) {
    items.push({ key: s.key, draw: () => {
      if (s.landed !== undefined && s.landed < 22) drawPlop(ctx, s.x, s.y + 6, s.landed / 22, 0.9);
      if (s.wet) drawRipple(ctx, s.x, s.y + 10, ((f * 0.02 + s.x * 0.003) % 1), 30, 0.35);
      const pop = s.pop !== undefined && s.pop < 8 ? 1 + 0.25 * Math.sin((Math.PI * s.pop) / 8) : 1;
      drawStone(ctx, s.x, s.y, SR * pop, s.tint && (s.pop === undefined || s.pop >= 2) ? s.tint : s.tint && s.fly ? s.tint : null, Math.round(s.x + s.y), { wet: s.wet, glow: s.glow, lift: s.fly ? 14 : 5 });
    } });
  }
  const frogs = [0, 1, 2].map((j) => frogState(j, f));
  for (const st of frogs) {
    if (process.env.HIDE_SUBJECT && st.j === 0 && f < T.SNAP) continue; // QA only: frame 0 without the cover subject
    items.push({ key: st.key, draw: () => {
      drawFrog(ctx, st);
      if (st.j === 0 && f < T.LEAP[0] && CAND !== 'B') {
        // fright marks: little shake lines either side of the frog
        ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineCap = 'round';
        for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const bx = st.x + sx * (70 + 4 * Math.sin(f * 2 + k)), by = st.y - 120 + k * 22; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + sx * 16, by - 6); ctx.stroke(); }
        ctx.restore();
      }
    } });
  }
  const c = crocState(f);
  if (c.visible && !(process.env.HIDE_SUBJECT && f < T.SNAP)) {
    items.push({ key: c.key, draw: () => {
      if (f < 30 && CAND !== 'B') drawPlop(ctx, c.x + 60, c.y + 6, 0.32 + f / 46, 2.4); // it has just burst out of the water
      if (f >= T.LUNGE[0] && f < T.LUNGE[0] + 20) drawPlop(ctx, c.x - 60, c.y + 4, (f - T.LUNGE[0]) / 20, 2.2);
      if (c.rise < 0.3) drawRipple(ctx, c.x - 20 * c.dir, c.y + 4, (f * 0.025) % 1, 40, 0.5);
      drawCroc(ctx, c);
    } });
  }
  items.sort((a, b) => a.key - b.key).forEach((it) => it.draw());
  drawShareRings(ctx, f);
  drawRowGlow(ctx, f);
  drawTags(ctx, f);
  drawSign(ctx, f);
  drawCrunch(ctx, f);
  drawDizzy(ctx, f, c);
  drawBubbles(ctx, f, c);
  ctx.restore();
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
  // the upright backdrop page: a jungle river at noon — a pale lilac-to-butter sky, layered paper jungle leaves, a little
  // waterfall, the far bank (grass, reeds, flowers) and the teal river with paper ripple strips (2× texture)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, BANK.top);
  g.addColorStop(0, '#D4C4FF'); g.addColorStop(1, '#FFF0C2');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BANK.top - BOOK.y + 4);
  // paper sun (top right, behind the leaves)
  x.save(); x.translate(860, 548);
  for (let k = 0; k < 12; k++) { x.save(); x.rotate((k * Math.PI) / 6); piece(x, cutPoly([[-9, -56], [9, -56], [0, -84]], 910 + k, 0.4, 6), k % 2 ? C.orange : C.yellow, { grainA: 0.04, edge: null }); x.restore(); }
  withShadow(x, 6, 0.2); piece(x, cutCircle(0, 0, 48, 48, 909, 0.8, 34), C.yellow, { margin: 3, grainA: 0.05 }); noShadow(x);
  x.restore();
  // jungle: three layers of paper leaves along the far bank
  const leaf = (lx, ly, l, w, a, col, seed) => {
    x.save(); x.translate(lx, ly); x.rotate(a);
    piece(x, cutPoly([[0, 0], [w * 0.5, -l * 0.3], [w * 0.35, -l * 0.75], [0, -l], [-w * 0.35, -l * 0.75], [-w * 0.5, -l * 0.3]], seed, 0.8, 10), col, { margin: 0, grainA: 0.06, edge: 'rgba(20,60,30,0.25)' });
    x.strokeStyle = 'rgba(255,255,255,0.25)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(0, -4); x.lineTo(0, -l * 0.9); x.stroke();
    x.restore();
  };
  const r = rng(52);
  for (const [base, col, n, L] of [[640, '#8FD19A', 16, 120], [664, '#5DB86A', 18, 104], [684, '#3E9B5A', 20, 84]]) {
    for (let k = 0; k < n; k++) { const lx = BOOK.x + (k + r()) * (BOOK.w / n); leaf(lx, base + 10 * r(), L * (0.8 + 0.4 * r()), L * 0.55, (r() - 0.5) * 1.1, col, 950 + Math.round(base) + k); }
  }
  // vines from the top corners
  x.lineCap = 'round';
  for (const [vx, dir] of [[BOOK.x + 30, 1], [BOOK.x + BOOK.w - 40, -1]]) {
    x.strokeStyle = '#3E9B5A'; x.lineWidth = 6; x.beginPath(); x.moveTo(vx, BOOK.y); x.quadraticCurveTo(vx + dir * 60, BOOK.y + 90, vx + dir * 20, BOOK.y + 170); x.stroke();
    for (let k = 0; k < 4; k++) leaf(vx + dir * (30 + 10 * Math.sin(k)), BOOK.y + 40 + k * 36, 46, 30, dir * (0.9 + 0.2 * k), '#5DB86A', 990 + k + (dir > 0 ? 0 : 10));
  }
  // a little waterfall (left) falling into the river
  x.fillStyle = '#9EE6F0'; x.fillRect(110, 560, 86, BANK.lip - 560);
  x.fillStyle = 'rgba(255,255,255,0.8)'; for (const sx of [122, 146, 170, 186]) x.fillRect(sx, 566, 6, BANK.lip - 572);
  piece(x, cutPoly([[90, 548], [214, 548], [222, 574], [82, 574]], 996, 0.8, 10), '#8C8478', { margin: 2, grainA: 0.08 });
  // far bank: grass with a lip, reeds and flowers
  piece(x, cutPoly([[BOOK.x, BANK.top + 20], [300, BANK.top], [620, BANK.top + 12], [BOOK.x + BOOK.w, BANK.top - 4], [BOOK.x + BOOK.w, BANK.lip + 4], [BOOK.x, BANK.lip + 4]], 997, 1.2, 14), '#7BCB6A', { margin: 0, grainA: 0.06, edge: 'rgba(20,60,30,0.3)' });
  x.fillStyle = '#5DB86A'; x.beginPath(); x.moveTo(BOOK.x, BANK.lip - 10);
  for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 20) x.lineTo(xx, BANK.lip - 14 + 5 * Math.sin(xx * 0.05)); x.lineTo(BOOK.x + BOOK.w, BANK.lip + 4); x.lineTo(BOOK.x, BANK.lip + 4); x.closePath(); x.fill();
  for (let k = 0; k < 14; k++) { const fx = BOOK.x + 40 + k * 72 + 20 * r(), fy = BANK.top + 30 + 30 * r(); x.fillStyle = k % 3 ? C.yellow : C.orange; x.beginPath(); x.arc(fx, fy, 6, 0, Math.PI * 2); x.fill(); x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(fx, fy, 2.5, 0, Math.PI * 2); x.fill(); }
  // the river
  const rg = x.createLinearGradient(0, BANK.lip, 0, BOOK.bot);
  rg.addColorStop(0, '#5FD0D6'); rg.addColorStop(0.5, '#33AFC6'); rg.addColorStop(1, '#2287AE');
  x.fillStyle = rg; x.fillRect(BOOK.x, BANK.lip, BOOK.w, BOOK.bot - BANK.lip + 4);
  for (const [yy, col, ph] of [[800, 'rgba(120,226,232,0.55)', 0.4], [930, 'rgba(80,200,220,0.5)', 1.7], [1060, 'rgba(60,180,210,0.5)', 2.9], [1400, 'rgba(40,150,200,0.55)', 0.9]]) {
    const line = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 20) line.push([xx, yy + 10 * Math.sin(xx * 0.016 + ph)]);
    piece(x, cutPoly([...line, [BOOK.x + BOOK.w, yy + 46], [BOOK.x, yy + 46]], 930 + yy, 0.8, 14), col, { grainA: 0.04, edge: null });
  }
  // shadow line under the bank lip
  const sh = x.createLinearGradient(0, BANK.lip, 0, BANK.lip + 30);
  sh.addColorStop(0, 'rgba(10,60,80,0.35)'); sh.addColorStop(1, 'rgba(10,60,80,0)');
  x.fillStyle = sh; x.fillRect(BOOK.x, BANK.lip, BOOK.w, 30);
  // water lilies (decoration only, away from the path)
  for (const [lx, ly, s] of [[118, 1205, 1], [990, 1305, 0.9], [960, 790, 0.7]]) {
    x.save(); x.translate(lx, ly); x.scale(s, s); withShadow(x, 4, 0.2);
    piece(x, cutPoly([[0, 0], [40, -8], [44, 10], [10, 24], [-34, 20], [-46, 0], [-30, -16]], 999 + lx, 0.5, 8), '#4FB36A', { margin: 2, grainA: 0.06 });
    noShadow(x); x.fillStyle = '#FFB3D1'; x.beginPath(); x.arc(6, -2, 9, 0, Math.PI * 2); x.fill(); x.restore();
  }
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



// ------------------------------------------------------------------ frame-0 headline (the thumbnail hook; very large, folds away)
// Sized for a phone-grid thumbnail: 156 px type ≈ 23 px tall at 160 px wide (see qa/QA.md, thumbnail check).
const HEADLINES = { A: ['ESCAPE', 'THE CROC!'], B: ['CROC', 'ALERT!'] };
function drawHeadline(ctx, f) {
  if (f >= T.HEADLINE_OUT[1]) return;
  const th = (Math.PI / 2) * E.inCubic(prog(T.HEADLINE_OUT[0], T.HEADLINE_OUT[1], f));
  const [l1, l2] = HEADLINES[CAND];
  const size = CAND === 'A' ? 156 : 140, w = 900, h = CAND === 'A' ? 372 : 340;
  const tex = texCanvas('headline', w, h);
  const x = tex.getContext('2d');
  piece(x, cutPoly(roundRectPts(6, 6, w - 12, h - 12, 40), 1501, 1.4, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
  x.fillStyle = C.violet; x.fillRect(30, 26, 12, h - 52);
  const line = (t, y, col) => { x.save(); x.font = `700 ${size}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = '#FFFFFF'; x.strokeText(t, w / 2 + 12, y); x.fillStyle = col; x.fillText(t, w / 2 + 12, y); x.restore(); };
  line(l1, h * 0.29, C.deep);
  line(l2, h * 0.71, C.purple);
  drawPlane(ctx, tex, { x: 540 - w / 2, w, hingeY: 300, h, theta: th, dir: 1, F: 2400, shadow: 0.8, shade: 0.3 * Math.sin(th) });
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
    const count = () => false; // (no growing count captions in this episode)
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
  // out-of-focus river plants at the bottom (closest depth layer): cattails on the left, a big lily pad on the right
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  x.lineCap = 'round';
  for (const [bx, a, l] of [[30, -0.15, 300], [80, 0.05, 340], [130, 0.2, 260]]) {
    x.strokeStyle = 'rgba(62,155,90,0.95)'; x.lineWidth = 16; x.beginPath(); x.moveTo(bx, 1960); x.lineTo(bx + Math.sin(a) * l, 1960 - l); x.stroke();
    x.fillStyle = 'rgba(138,90,43,0.95)'; x.beginPath(); x.ellipse(bx + Math.sin(a) * l, 1960 - l + 20, 16, 46, a, 0, Math.PI * 2); x.fill();
  }
  x.fillStyle = 'rgba(79,179,106,0.95)'; x.beginPath(); x.ellipse(1010, 1880, 170, 90, -0.2, 0.3, Math.PI * 2); x.lineTo(1010, 1880); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,179,209,0.95)'; x.beginPath(); x.arc(960, 1820, 34, 0, Math.PI * 2); x.fill();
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
