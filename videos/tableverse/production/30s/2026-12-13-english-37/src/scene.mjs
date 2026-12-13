// "Drum It Around!" (quarter, half and whole turns) — Pop-up Counting Storybook (english-37). Entertainment first: the
// river parade is about to start, but the big duck boat faces the wrong way — its worried figurehead points down the
// river, against the parade arrows, and its drums float in the water. Four otters pop up and grab three floating drums
// each. Every drum BOOM turns the duck boat a quarter turn clockwise (the turn dial fills one quarter per BOOM, one colour
// per drummer). BOOM: a quarter turn. BOOM: a half turn — it faces the parade! But teal and purple are too excited:
// BOOM … "Stop!" … BOOM — a whole turn, back where it started, and a dizzy duck. The dial shows why: 1, 2, 3, 4 quarter
// turns make a whole turn; a half turn is just two. Pink and orange BOOM once each while teal and purple sit on their
// paws — the duck faces the parade, which sets off under the bridge in a shower of confetti; the payoff card shows a
// half turn (two quarters) and a whole turn (four quarters). Beat-synced cuts (100 bpm). The page is a river map seen
// from above, so every turn reads as a clean rotation.
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A the worried duck figurehead facing the wrong way: "WRONG WAY!";
// THUMB_CAND=B the dizzy duck after the whole turn, the full dial and the shocked otters: "TOO FAR!"); the winner is the
// default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawOtter, drawDrum, drawDuckBoat, drawMiniBoat, drawDial, drawBoomRings, OTTERS, OTTER_SLOTS, hexA } from './otter.mjs';
import * as T from './timeline.mjs';
import { W, H } from './timeline.mjs';
import {
  C, FONT, applyGrain, cutPoly, cutCircle, roundRectPts, pathFrom, piece, withShadow, noShadow,
  sparkle, label, measure,
} from './craft.mjs';
import { drawBaker } from './baker.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
let ICON = null;
export async function init() {
  ICON = await loadImage(path.join(HERE, '..', '..', '..', '..', 'assets', 'icon.png'));
}
const CAND = process.env.THUMB_CAND || 'A';
const HIDE = !!process.env.HIDE_SUBJECT; // QA only: frame 0 without the cover subject (tonal-separation measurement)

// ------------------------------------------------------------------ layout (world px)
const CX = 500; // caption centre (captions live in x 100–900)
const CAP_Y = 372; // caption centre: the upper band y ≈ 280–460
const BOOK = { x: 30, y: 448, w: 1020, bot: 1500 }; // backdrop page
const BAR_Y = 412;
const RES = 2; // cached page texture at 2× so the close-ups stay sharp
const BAKER = { x: 250, y: 1690, s: 0.74 };
const BOAT0 = [540, 1075]; // the duck boat's hull centre (it turns about this point)
const BOAT_S = 0.85;
const DIAL_R = 290;
const BRIDGE = [465, 585]; // the bridge across the river (top-down), drawn over the boats that pass under it
const O = [[165, 915], [915, 915], [915, 1235], [165, 1235]]; // the four otters: pink, orange, teal, purple (clockwise)
const FLOAT = [ // where each otter's three drums float before it grabs them
  [[262, 820], [300, 960], [228, 1060]],
  [[818, 805], [785, 955], [860, 1050]],
  [[720, 1330], [822, 1330], [880, 1420]],
  [[370, 1360], [262, 1330], [200, 1430]],
];
const MINIS = [['swan', 320, 690], ['frog', 540, 668], ['fish', 760, 690]];
const MINI_S = 0.38;
const CARD = { x: 540, y: 1360, w: 560, h: 220 };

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
const arcPt = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(Math.PI * u)];
const COVER_B = 366; // candidate B's frame 0 shows the story right after the whole turn (dizzy duck, full dial)
const sf = (f) => (CAND === 'B' && f < 54 ? COVER_B : f);

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 1.5, fx: 540, fy: 1110 }; // candidate B: the dizzy duck in its full dial
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  if (z > 1.06) fx = clamp(fx, BOOK.x + 540 / z, BOOK.x + BOOK.w - 540 / z); // keep the close shots inside the page
  // each BOOM jolts the camera a little
  let sh = 0;
  for (const b of [...T.BOOMS, ...T.FIX]) if (f >= b && f < b + 8) sh = Math.max(sh, 5 * (1 - (f - b) / 8));
  return { z, fx: fx + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ the duck boat
const TURNS = [...T.BOOMS, ...T.FIX];
/** heading in degrees (canvas convention: 90 = bow pointing down the page); +90 per BOOM = a quarter turn clockwise */
function heading(f) {
  let h = 90;
  for (const b of TURNS) h += 90 * E.outBack(prog(b + 1, b + 1 + T.TURN_LEN, f));
  return h;
}
// the dial fills without the boat's outBack wobble, so a turn never flashes the next wedge's colour
function dialFill(list, f) {
  let n = 0;
  for (const b of list) n += E.outCubic(prog(b + 1, b + 1 + T.TURN_LEN, f));
  return n;
}
function boatPos(f) {
  const u = E.inOutSine(prog(T.PARADE[0], T.PARADE[1], f));
  return [BOAT0[0] + 3 * Math.sin(f * 0.07), BOAT0[1] - 295 * u + 4 * Math.sin(f * 0.09)];
}
function duckState(f) {
  const [x, y] = boatPos(f);
  const q = { x, y, s: BOAT_S, heading: heading(f), eyes: 'worried', beak: 0, look: [0, 0], blush: 0 };
  const B = T.BOOMS;
  if (f < B[0]) {
    q.look = f < T.LOOK[0] ? [0.3, 0] : f < 14 ? [0, 1] : f < T.LOOK[1] ? [0, -1] : f < 64 ? [0.3, 0] : [0, Math.sin(f * 0.08)];
    q.beak = 0.6 * pulse(f, 10, 8) + 0.6 * pulse(f, 150, 8);
  } else if (f < B[1]) q.eyes = f < B[0] + 20 ? 'wide' : 'open';
  else if (f < T.CHEER[0]) q.eyes = 'wide';
  else if (f < T.CHEER[1]) { q.eyes = 'happy'; q.beak = 0.8 * (pulse(f, 252, 8) + pulse(f, 264, 8)); q.blush = 1; }
  else if (f < B[2]) q.eyes = 'open';
  else if (f < T.DIZZY[0]) q.eyes = 'wide';
  else if (f < T.DIZZY[1]) { q.eyes = 'dizzy'; q.beak = 0.25 + 0.15 * Math.sin(f * 0.5); }
  else if (f < T.FIX[0]) { q.eyes = 'open'; q.blush = 0.6; q.look = [0, 0]; }
  else if (f < T.FIX[1] + T.TURN_LEN + 2) q.eyes = 'wide';
  else { q.eyes = 'happy'; q.blush = 1; q.beak = 0.8 * (pulse(f, T.HOORAY + 2, 8) + pulse(f, T.HOORAY + 14, 8) + pulse(f, 740, 8)); }
  if (q.eyes === 'open' && f % 70 < 3) q.eyes = 'closed';
  return q;
}

// ------------------------------------------------------------------ the otters and their drums
const HITS = [[T.BOOMS[0], T.FIX[0]], [T.BOOMS[1], T.FIX[1]], [T.BOOMS[2]], [T.BOOMS[3]]];
const grabT = (k, j) => T.POP[k] + T.GRAB0 + 6 * j;
function otterBase(k, f) {
  const dy = boatPos(f)[1] - BOAT0[1];
  return [O[k][0] + 3 * Math.sin(f * 0.05 + k), O[k][1] + dy + 4 * Math.sin(f * 0.08 + k * 1.7)];
}
function slotWorld(k, j, f) {
  const [x, y] = otterBase(k, f);
  return [x + OTTER_SLOTS[j][0], y + OTTER_SLOTS[j][1]];
}
function drumArm(t, side) {
  // t = frames since the hit: wind up (−9…−2), slam (−2…+1), settle
  const tt = t + side; // the right paw lands a frame later
  if (tt < -9 || tt > 12) return null;
  if (tt < -2) return lerp(10, 135, E.outCubic(prog(-9, -2, tt)));
  if (tt < 1) return lerp(135, -8, prog(-2, 1, tt));
  return lerp(-8, 10, E.outCubic(prog(1, 12, tt)));
}
function otterState(k, f) {
  const [x, y] = otterBase(k, f);
  const [bx, by] = boatPos(f);
  const d = Math.hypot(bx - x, by - y) || 1;
  const q = {
    x, y, s: 1, rot: 3 * Math.sin(f * 0.06 + k), col: OTTERS[k], armL: 10, armR: 10, eyes: 'open', mouth: 'smile',
    look: [(bx - x) / d, (by - y) / d], bob: 0.5 + 0.5 * Math.sin(f * 0.1 + k), hit: 0,
    hidden: 1 - clamp(E.outBack(prog(T.POP[k], T.POP[k] + 7, f)), 0, 1.2),
  };
  q.drums = [0, 1, 2].filter((j) => f >= grabT(k, j) + T.GRAB_LEN).length;
  if (f < T.POP[k] + 20) q.eyes = 'wide';
  // reactions by story phase
  const eager = (k === 2 || k === 3) && f >= T.CHEER[0] && f < HITS[k][0] - 9;
  if (f >= T.CHEER[0] && f < T.CHEER[1] && k < 2) { q.armL = 130 + 18 * Math.sin(f * 0.5 + k); q.armR = 130 + 18 * Math.sin(f * 0.5 + k + 1.4); q.eyes = 'happy'; q.mouth = 'open'; }
  if (eager) { q.armL = 70 + 30 * Math.sin(f * 0.6 + k); q.armR = 70 + 30 * Math.sin(f * 0.6 + k + 1.5); q.eyes = 'wide'; q.mouth = 'grin'; }
  if (f >= T.BOOMS[3] + 14 && f < T.DIZZY[1]) { q.eyes = 'wide'; q.mouth = 'o'; q.armL = q.armR = 40; }
  if ((k === 2 || k === 3) && f >= 612 && f < T.HOORAY) { q.armL = q.armR = -38; q.eyes = 'squeeze'; q.mouth = 'puff'; }
  if (f >= T.HOORAY) { q.armL = 140 + 20 * Math.sin(f * 0.45 + k); q.armR = 140 + 20 * Math.sin(f * 0.45 + k + 1.3); q.eyes = 'happy'; q.mouth = 'open'; }
  // drumming
  for (const b of HITS[k]) {
    const aL = drumArm(f - b, 0), aR = drumArm(f - b, 1);
    if (aL != null) q.armL = aL;
    if (aR != null) q.armR = aR;
    if (f >= b && f < b + 12) { q.hit = 1 - (f - b) / 12; q.eyes = f < b + 6 ? 'squeeze' : 'happy'; q.mouth = 'open'; }
  }
  if (q.eyes === 'open' && (f + 23 * k) % 80 < 3) q.eyes = 'closed';
  return q;
}
function drawFloatingDrums(ctx, f) {
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) {
    if (f >= grabT(k, j)) continue;
    const [px, py] = FLOAT[k][j];
    drawDrum(ctx, px + 4 * Math.sin(f * 0.07 + j + k), py + 5 * Math.sin(f * 0.09 + 2 * j + k), 23, OTTERS[k], { tilt: 0.55 + 0.15 * Math.sin(f * 0.11 + j) });
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(px, py + 18, 34, 12, 0, 0, Math.PI * 2); ctx.stroke();
  }
}
function drawFlyingDrums(ctx, f) {
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) {
    const t0 = grabT(k, j);
    if (f < t0 || f >= t0 + T.GRAB_LEN) continue;
    const u = E.inOutSine(prog(t0, t0 + T.GRAB_LEN, f));
    const p = arcPt(FLOAT[k][j], slotWorld(k, j, f), u, 90);
    drawDrum(ctx, p[0], p[1], lerp(23, 19, u) * (1 + 0.25 * Math.sin(Math.PI * u)), OTTERS[k], { tilt: 0.55 * (1 - u) });
  }
}
function drawSplashes(ctx, f) {
  T.POP.forEach((t, k) => {
    const u = (f - t) / 16;
    if (u < 0 || u > 1) return;
    const [x, y] = otterBase(k, f);
    ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; ctx.lineWidth = 6 * (1 - u) + 1;
    ctx.beginPath(); ctx.ellipse(x, y, 60 + 90 * u, 80 + 100 * u, 0, 0, Math.PI * 2); ctx.stroke();
    for (let d = 0; d < 10; d++) {
      const a = (d / 10) * Math.PI * 2 + k;
      const r = 50 + 110 * u;
      ctx.fillStyle = `rgba(230,250,255,${0.95 * (1 - u)})`;
      ctx.beginPath(); ctx.arc(x + r * Math.cos(a), y + r * 1.2 * Math.sin(a) - 30 * Math.sin(Math.PI * u), 7 * (1 - u) + 2, 0, Math.PI * 2); ctx.fill();
    }
  });
}
function drawBooms(ctx, f) {
  HITS.forEach((hs, k) => hs.forEach((b) => {
    const [x, y] = otterBase(k, f);
    drawBoomRings(ctx, x, y + 14, f - b, OTTERS[k].col);
    if (f >= b && f < b + 10) for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2 + 0.4, r = 46 + 9 * (f - b);
      sparkle(ctx, x + r * Math.cos(a), y + 14 + r * Math.sin(a), 13 * (1 - (f - b) / 10) + 3, s % 2 ? '#FFFDF8' : OTTERS[k].col);
    }
  }));
}

// ------------------------------------------------------------------ the turn dial(s)
function drawDials(ctx, f) {
  const [bx, by] = boatPos(f);
  const B = T.BOOMS;
  const wob = (f0) => (f >= f0 ? 0.55 + 0.45 * Math.sin((f - f0) * 0.35) : 0);
  // 1) live, while the otters drum the boat round (one wedge per BOOM, in the drummer's colour)
  if (f >= B[0] - 12 && f < 424) {
    const a = prog(B[0] - 12, B[0] - 2, f) * (1 - prog(404, 424, f));
    const h = heading(f);
    drawDial(ctx, bx, by, DIAL_R, { alpha: a, start: 90, fill: dialFill(T.BOOMS, f), pointer: h, startMark: true, glow: f >= B[3] + 15 ? 0.7 : 0 });
  }
  // 2) the proof: 1, 2, 3, 4 quarter turns = a whole turn (the pointer goes all the way round)
  if (f >= 428 && f < 594) {
    const a = prog(428, 434, f) * (1 - prog(586, 594, f));
    let fill = 0;
    T.COUNTS.forEach((c) => { fill += E.outCubic(prog(c, c + 6, f)); });
    drawDial(ctx, bx, by, DIAL_R, { alpha: a, start: 90, fill, nums: true, pointer: 90 + 90 * fill, startMark: true, glow: wob(T.WHOLE[0]) });
  }
  // 3) a half turn is just two quarter turns: the pointer ends pointing at the parade
  if (f >= 592 && f < 630) {
    const a = prog(592, 598, f) * (1 - prog(622, 630, f));
    const fill = E.outCubic(prog(T.HALF[0] + 12, T.HALF[0] + 18, f)) + E.outCubic(prog(T.HALF[0] + 24, T.HALF[0] + 30, f));
    drawDial(ctx, bx, by, DIAL_R, { alpha: a, start: 90, fill, nums: true, pointer: 90 + 90 * fill, startMark: true, glow: wob(T.HALF[0] + 30) });
  }
  // 4) live again for the fix: two BOOMs
  if (f >= T.FIX[0] - 2 && f < 706) {
    const a = prog(T.FIX[0] - 2, T.FIX[0] + 2, f) * (1 - prog(690, 704, f));
    const h = heading(f);
    drawDial(ctx, bx, by, DIAL_R, { alpha: a, start: 90, fill: dialFill(T.FIX, f), pointer: h, startMark: true, glow: wob(T.FIX[1] + 15) });
  }
}

// ------------------------------------------------------------------ parade boats, confetti, payoff card
function drawMinis(ctx, f) {
  const u = E.inOutSine(prog(T.PARADE[0] - 6, T.PARADE[1], f));
  MINIS.forEach(([kind, x, y], i) => {
    drawMiniBoat(ctx, { kind, x: x + 2 * Math.sin(f * 0.06 + i), y: y - 300 * u + 3 * Math.sin(f * 0.08 + i * 2), s: MINI_S, heading: -90 + 2 * Math.sin(f * 0.05 + i), eyes: f >= T.CHEER[0] && f < T.CHEER[1] ? 'happy' : f >= T.HOORAY ? 'happy' : 'open' });
  });
}
function drawConfetti(ctx, f) {
  if (f < T.HOORAY) return;
  const r = rng(3701);
  const cols = ['#FF5C9A', '#FF8A1E', '#17C3B2', '#8E5CFF', '#FFD23A', '#FFFDF8'];
  for (let k = 0; k < 90; k++) {
    const x0 = 40 + r() * 1000, sp = 7 + r() * 7, ph = r() * 6.28, d0 = r() * 26;
    const t = f - T.HOORAY - d0;
    if (t < 0) continue;
    const y = BRIDGE[0] + t * sp;
    if (y > BOOK.bot + 20) continue;
    const x = x0 + 26 * Math.sin(t * 0.12 + ph);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.2 + ph);
    ctx.fillStyle = cols[k % cols.length]; ctx.fillRect(-7, -4, 14, 8);
    ctx.restore();
  }
}
function drawCard(ctx, f) {
  if (f < T.CARD) return;
  const s = E.outBack(prog(T.CARD, T.CARD + 10, f));
  ctx.save(); ctx.translate(CARD.x, CARD.y); ctx.scale(s, s);
  withShadow(ctx, 10, 0.35);
  piece(ctx, cutPoly(roundRectPts(-CARD.w / 2, -CARD.h / 2, CARD.w, CARD.h, 28), 3730, 1.1, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.4)' });
  noShadow(ctx);
  ctx.fillStyle = C.violet; ctx.fillRect(-CARD.w / 2 + 18, -CARD.h / 2 + 14, 7, CARD.h - 28);
  // left: a half turn (two quarters; the duck ends up facing the other way); right: a whole turn (four; back to start)
  const g1 = prog(T.CARD + 10, T.CARD + 22, f), g2 = prog(T.CARD + 30, T.CARD + 46, f);
  for (const [dx, fill, hd] of [[-125, 2 * g1, 90 + 180 * g1], [135, 4 * g2, 90 + 360 * g2]]) {
    ctx.fillStyle = 'rgba(70,170,220,0.35)'; ctx.beginPath(); ctx.arc(dx, 0, 82, 0, Math.PI * 2); ctx.fill();
    drawDial(ctx, dx, 0, 82, { start: 90, fill, startMark: false, pointer: hd });
    drawDuckBoat(ctx, { x: dx, y: 0, s: 0.2, heading: hd, eyes: 'happy' });
  }
  ctx.restore();
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.CHEER[0] && f < T.CHEER[1]) { st.aL = st.aR = 130; st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= T.DIZZY[0] && f < T.DIZZY[1]) { st.eyes = 'open'; st.mouth = 'open'; }
  if (f >= T.HOORAY && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.HOORAY) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawWaterLive(ctx, f) {
  // twinkles on the water
  const r = rng(3702);
  for (let k = 0; k < 40; k++) {
    const x = 120 + r() * 840, y = BRIDGE[1] + 20 + r() * (BOOK.bot - BRIDGE[1] - 20), ph = r() * 6.28;
    const a = Math.max(0, Math.sin(f * 0.09 + ph));
    if (a < 0.2) continue;
    ctx.strokeStyle = `rgba(255,255,255,${0.55 * a})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y); ctx.stroke();
  }
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  const hideBoat = HIDE && f0 < 54; // the cover subject of both candidates is the duck boat
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  ctx.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
  drawWaterLive(ctx, f);
  drawMinis(ctx, f);
  drawFloatingDrums(ctx, f);
  drawDials(ctx, f);
  if (!hideBoat) drawDuckBoat(ctx, duckState(f));
  drawSplashes(ctx, f);
  for (let k = 0; k < 4; k++) drawOtter(ctx, otterState(k, f));
  drawFlyingDrums(ctx, f);
  drawBooms(ctx, f);
  ctx.drawImage(bridgeArt(), 0, 0, W, BOOK.bot + 4);
  drawConfetti(ctx, f);
  drawCard(ctx, f);
  ctx.restore();
}

// ------------------------------------------------------------------ the river page (static, 2×)
const bankL = (y) => 96 + 12 * Math.sin(y / 70) + 8 * Math.sin(y / 23);
const bankR = (y) => 984 + 12 * Math.sin(y / 80 + 1) + 6 * Math.sin(y / 29);
let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a river seen from above — grassy banks with round tree tops and flowers, the blue river
  // with paper ripples and lily pads, and the parade route painted on the water (cream chevrons pointing up the river,
  // toward the bridge). The bridge, boats, drums, otters and dials are drawn live.
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 3711, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const gg = x.createLinearGradient(0, BOOK.y, 0, BOOK.bot);
  gg.addColorStop(0, '#9BDB7A'); gg.addColorStop(1, '#6FC25E');
  x.fillStyle = gg; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  const r = rng(3712);
  for (let k = 0; k < 60; k++) { x.fillStyle = k % 2 ? 'rgba(255,255,255,0.12)' : 'rgba(40,120,50,0.12)'; x.beginPath(); x.ellipse(BOOK.x + r() * BOOK.w, BOOK.y + r() * 1052, 20 + r() * 40, 8 + r() * 14, r() * 3, 0, Math.PI * 2); x.fill(); }
  // river (with a sandy edge and a white cut margin)
  const river = [];
  for (let y = BOOK.y - 10; y <= BOOK.bot + 10; y += 10) river.push([bankL(y), y]);
  for (let y = BOOK.bot + 10; y >= BOOK.y - 10; y -= 10) river.push([bankR(y), y]);
  x.save(); withShadow(x, 0, 0); pathFrom(x, river); x.lineWidth = 22; x.strokeStyle = '#F3E2B0'; x.stroke(); x.lineWidth = 8; x.strokeStyle = '#FFFDF8'; x.stroke(); x.restore();
  const wg = x.createLinearGradient(0, BOOK.y, 0, BOOK.bot);
  wg.addColorStop(0, '#6FD3F0'); wg.addColorStop(0.5, '#4BB8E4'); wg.addColorStop(1, '#3AA0D8');
  pathFrom(x, river); x.fillStyle = wg; x.fill();
  x.save(); pathFrom(x, river); x.clip();
  // deeper middle + paper ripples
  const mg = x.createLinearGradient(100, 0, 980, 0);
  mg.addColorStop(0, 'rgba(20,90,160,0)'); mg.addColorStop(0.5, 'rgba(20,90,160,0.16)'); mg.addColorStop(1, 'rgba(20,90,160,0)');
  x.fillStyle = mg; x.fillRect(90, BOOK.y, 900, 1060);
  x.strokeStyle = 'rgba(255,255,255,0.45)'; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < 70; k++) {
    const px = 120 + r() * 840, py = BOOK.y + 40 + r() * 1000, w = 18 + r() * 26;
    x.beginPath(); x.arc(px, py + w, w, Math.PI * 1.25, Math.PI * 1.75); x.stroke();
  }
  // the parade route: cream chevrons up the middle of the river, pointing at the bridge
  for (let y = 1470; y > 600; y -= 112) {
    x.save(); x.translate(540, y);
    x.fillStyle = 'rgba(255,253,240,0.55)';
    x.beginPath(); x.moveTo(-46, 20); x.lineTo(0, -22); x.lineTo(46, 20); x.lineTo(30, 30); x.lineTo(0, 2); x.lineTo(-30, 30); x.closePath(); x.fill();
    x.restore();
  }
  // lily pads near the banks
  for (const [px, py, pr] of [[140, 690], [960, 1150], [130, 1460], [955, 700], [600, 1470]].map(([a, b]) => [a, b, 26])) {
    x.save(); withShadow(x, 3, 0.2);
    x.fillStyle = '#5DB04F'; x.beginPath(); x.moveTo(px, py); x.arc(px, py, pr, 0.4, Math.PI * 2 - 0.1); x.closePath(); x.fill();
    x.restore();
    x.fillStyle = '#FFB3D1'; x.beginPath(); x.arc(px - 6, py - 6, 7, 0, Math.PI * 2); x.fill();
  }
  x.restore();
  // shade on the water just downstream of the bridge (the bridge stands above the river)
  const sg = x.createLinearGradient(0, BRIDGE[1], 0, BRIDGE[1] + 40);
  sg.addColorStop(0, 'rgba(10,50,90,0.35)'); sg.addColorStop(1, 'rgba(10,50,90,0)');
  x.fillStyle = sg; x.fillRect(BOOK.x, BRIDGE[1], BOOK.w, 40);
  // tree tops along both banks (round paper crowns, seen from above)
  for (const side of [-1, 1]) for (let k = 0; k < 6; k++) {
    const py = 640 + k * 160 + (side > 0 ? 70 : 0) + r() * 30;
    if (py > BOOK.bot + 20) continue;
    const px = side < 0 ? BOOK.x + 8 + r() * 26 : BOOK.x + BOOK.w - 8 - r() * 26;
    const rr = 50 + r() * 16;
    x.save(); withShadow(x, 10, 0.3);
    piece(x, cutCircle(px, py, rr, rr, 3720 + k + (side > 0 ? 10 : 0), 3.4, 26), k % 2 ? '#3E9B4A' : '#4AAE52', { margin: 0, grainA: 0.08 });
    x.restore();
    x.fillStyle = 'rgba(160,230,120,0.5)'; x.beginPath(); x.arc(px - rr * 0.3, py - rr * 0.3, rr * 0.45, 0, Math.PI * 2); x.fill();
    if (k % 2 === 0) { x.fillStyle = '#FF7A8C'; for (let q = 0; q < 4; q++) { x.beginPath(); x.arc(px + (r() - 0.5) * rr, py + (r() - 0.5) * rr, 5, 0, Math.PI * 2); x.fill(); } }
  }
  // flowers on the grass
  for (let k = 0; k < 40; k++) {
    const side = k % 2 ? -1 : 1;
    const px = side < 0 ? BOOK.x + 4 + r() * 60 : BOOK.x + BOOK.w - 4 - r() * 60, py = BOOK.y + 150 + r() * 900;
    x.fillStyle = ['#FFFDF8', '#FFD23A', '#FF9FC2', '#B58CFF'][k % 4]; x.beginPath(); x.arc(px, py, 4.5, 0, Math.PI * 2); x.fill();
  }
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.08);
  x.restore();
  PAGEPRINT = c;
  return c;
}
let BRIDGEART = null;
function bridgeArt() {
  // the stone bridge across the top of the river, seen from above: paving, two parapets, bunting, and the cheering crowd
  // (little heads with hats and raised arms) along both parapets. Drawn over the boats, which pass under it.
  if (BRIDGEART) return BRIDGEART;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const [y0, y1] = BRIDGE;
  x.save(); withShadow(x, 14, 0.35);
  piece(x, cutPoly([[BOOK.x - 10, y0], [BOOK.x + BOOK.w + 10, y0], [BOOK.x + BOOK.w + 10, y1], [BOOK.x - 10, y1]], 3740, 1.2, 18), '#E8DAC2', { margin: 0, grainA: 0.1 });
  x.restore();
  x.strokeStyle = 'rgba(140,110,80,0.35)'; x.lineWidth = 2;
  for (let px = BOOK.x + 30; px < BOOK.x + BOOK.w; px += 60) for (let py = y0 + 24; py < y1 - 20; py += 26) { x.strokeRect(px + ((py / 26) % 2) * 30, py, 60, 26); }
  for (const py of [y0, y1 - 18]) { x.save(); withShadow(x, 4, 0.25); piece(x, cutPoly([[BOOK.x - 10, py], [BOOK.x + BOOK.w + 10, py], [BOOK.x + BOOK.w + 10, py + 18], [BOOK.x - 10, py + 18]], 3741 + py, 0.8, 16), '#C7AE8A', { margin: 0, grainA: 0.08 }); x.restore(); }
  // crowd along both parapets
  const r = rng(3742);
  const cols = ['#FF5C9A', '#FFD23A', '#17C3B2', '#8E5CFF', '#FF8A1E', '#7FB8FF'];
  for (const [py, sy] of [[y0 + 28, -1], [y1 - 30, 1]]) {
    for (let px = BOOK.x + 30; px < BOOK.x + BOOK.w - 10; px += 34 + r() * 12) {
      const col = cols[Math.floor(r() * cols.length)];
      x.fillStyle = col; x.beginPath(); x.ellipse(px, py - sy * 4, 15, 11, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#F2C9A0'; x.lineWidth = 4; x.lineCap = 'round';
      if (r() < 0.6) { x.beginPath(); x.moveTo(px - 10, py); x.lineTo(px - 16, py + sy * 16); x.moveTo(px + 10, py); x.lineTo(px + 16, py + sy * 16); x.stroke(); }
      x.fillStyle = ['#5B3A22', '#F2C27A', '#2A1650', '#B8662E'][Math.floor(r() * 4)]; x.beginPath(); x.arc(px, py, 9, 0, Math.PI * 2); x.fill();
    }
  }
  // bunting along the middle of the bridge
  const bc = ['#FF5C9A', '#FFD23A', '#17C3B2', '#8E5CFF', '#FF8A1E'];
  const ym = (y0 + y1) / 2;
  x.strokeStyle = 'rgba(42,22,80,0.45)'; x.lineWidth = 2; x.beginPath(); x.moveTo(BOOK.x, ym - 8); x.lineTo(BOOK.x + BOOK.w, ym - 8); x.stroke();
  for (let k = 0; k < 24; k++) { const px = BOOK.x + 10 + k * 43; x.fillStyle = bc[k % 5]; x.beginPath(); x.moveTo(px, ym - 8); x.lineTo(px + 30, ym - 8); x.lineTo(px + 15, ym + 16); x.closePath(); x.fill(); }
  BRIDGEART = c;
  return c;
}

let BG = null;
function background() {
  // blurred bakery interior behind the book (depth of field); oversize for parallax
  if (BG) return BG;
  const bw = 1300, bh = 2140;
  const c = createCanvas(bw, bh), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, bh);
  g.addColorStop(0, '#E9DCF0'); g.addColorStop(0.5, '#DCCBEE'); g.addColorStop(1, '#CFAF88');
  x.fillStyle = g; x.fillRect(0, 0, bw, bh);
  const r = rng(13);
  x.filter = 'blur(14px)';
  x.fillStyle = 'rgba(150,205,250,0.9)'; x.fillRect(820, 260, 360, 520); // the window shows a sunny day outside
  for (let k = 0; k < 10; k++) { x.fillStyle = 'rgba(255,255,255,0.9)'; x.beginPath(); x.arc(840 + r() * 320, 280 + r() * 480, 18, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = 'rgba(200,170,230,0.7)'; x.fillRect(990, 260, 18, 520); x.fillRect(820, 510, 360, 16);
  for (const sy of [700, 1080]) {
    x.fillStyle = '#B98A56'; x.fillRect(0, sy, 760, 26);
    for (let k = 0; k < 6; k++) {
      const px = 40 + k * 120 + r() * 30;
      if (k % 3 === 0) { x.fillStyle = '#D79A55'; x.beginPath(); x.ellipse(px, sy - 34, 52, 34, 0, Math.PI, 0); x.fill(); }
      else if (k % 3 === 1) { x.fillStyle = 'rgba(185,150,240,0.85)'; x.fillRect(px - 26, sy - 90, 52, 90); x.fillStyle = '#7E5BD8'; x.fillRect(px - 28, sy - 100, 56, 16); }
      else { x.fillStyle = '#E8C08A'; x.fillRect(px - 60, sy - 26, 120, 22); }
    }
  }
  for (let k = 0; k < 16; k++) {
    const px = 40 + k * 80 + r() * 20, py = 120 + Math.sin(k * 0.8) * 40 + r() * 30;
    const rg = x.createRadialGradient(px, py, 0, px, py, 46);
    rg.addColorStop(0, 'rgba(255,214,140,0.85)'); rg.addColorStop(1, 'rgba(255,214,140,0)');
    x.fillStyle = rg; x.beginPath(); x.arc(px, py, 46, 0, Math.PI * 2); x.fill();
  }
  x.filter = 'none';
  const t = x.createLinearGradient(0, 1540, 0, bh);
  t.addColorStop(0, '#E9C79A'); t.addColorStop(1, '#D3A673');
  x.fillStyle = t; x.fillRect(0, 1560, bw, bh - 1560);
  applyGrain(x, 0, 0, bw, bh, 0.05);
  BG = c;
  return c;
}

let BOOKART = null;
function bookArt() {
  // backdrop page stack + violet boards; floor page with perspective checker (static)
  if (BOOKART) return BOOKART;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.save(); withShadow(x, 24, 0.3);
  x.fillStyle = C.violet; x.fillRect(BOOK.x - 14, BAR_Y + 10, BOOK.w + 28, BOOK.bot - BAR_Y);
  x.restore();
  for (let k = 3; k >= 1; k--) { x.fillStyle = k % 2 ? '#EFE3CF' : '#FFF8EC'; x.fillRect(BOOK.x - 3 * k, BOOK.y + 2, BOOK.w + 6 * k, BOOK.bot - BOOK.y + k); }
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
// Sized for a phone-grid thumbnail (see qa/QA.md, thumbnail check); the type is fitted to the card width.
const HEADLINES = { A: ['WRONG', 'WAY!'], B: ['TOO', 'FAR!'] };
function drawHeadline(ctx, f) {
  if (f >= T.HEADLINE_OUT[1]) return;
  const th = (Math.PI / 2) * E.inCubic(prog(T.HEADLINE_OUT[0], T.HEADLINE_OUT[1], f));
  const lines = HEADLINES[CAND];
  const two = lines.length > 1;
  const w = 900, h = two ? 372 : 250;
  let size = two ? 156 : 176;
  const wmax = Math.max(...lines.map((l) => measure(ctx, l, size)));
  if (wmax > 800) size = Math.floor((size * 800) / wmax);
  const tex = texCanvas('headline' + CAND, w, h);
  const x = tex.getContext('2d');
  piece(x, cutPoly(roundRectPts(6, 6, w - 12, h - 12, 40), 1501, 1.4, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
  x.fillStyle = C.violet; x.fillRect(30, 26, 12, h - 52);
  const line = (t, y, col) => { x.save(); x.font = `700 ${size}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = '#FFFFFF'; x.strokeText(t, w / 2 + 12, y); x.fillStyle = col; x.fillText(t, w / 2 + 12, y); x.restore(); };
  if (two) { line(lines[0], h * 0.29, C.deep); line(lines[1], h * 0.71, C.purple); }
  else line(lines[0], h * 0.52, C.purple);
  drawPlane(ctx, tex, { x: 540 - w / 2, w, hingeY: 300, h, theta: th, dir: 1, F: 2400, shadow: 0.8, shade: 0.3 * Math.sin(th) });
}
// ------------------------------------------------------------------ perspective hinge renderer
/**
 * Draw `tex` as a rigid card hinged on a horizontal line at hingeY.
 * dir +1: card hangs below the hinge; dir -1: card stands above it. theta: rotation toward the viewer (rad).
 * Pinhole projection about (x + w/2, hingeY) with focal length F. Returns the far edge {y, k}.
 */
function drawPlane(ctx, tex, o) {
  const { x, w, hingeY, h, theta, dir = 1, F = 1500, n = 64, shade: shd = 0, warm = 0, shadow = 0, sx = 0, sy = 0 } = o;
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
  if (shd > 0 || warm > 0) {
    ctx.save();
    ctx.beginPath(); quad.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath();
    ctx.clip();
    if (shd > 0) { ctx.fillStyle = `rgba(30,12,50,${shd})`; ctx.fillRect(0, Math.min(hingeY, far[0]) - 5, W, Math.abs(far[0] - hingeY) + 10); }
    if (warm > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,214,120,${warm})`; ctx.fillRect(0, Math.min(hingeY, far[0]) - 5, W, Math.abs(far[0] - hingeY) + 10); }
    ctx.restore();
  }
  return { y: far[0], k: far[1] };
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
    const [lines0, a, b] = T.CAPTIONS[ci];
    if (f < a || f >= b) continue;
    const prev = T.CAPTIONS[ci - 1], next = T.CAPTIONS[ci + 1];
    const contIn = prev && prev[2] === a && lines0[0].startsWith(prev[0][0]);
    const contOut = next && next[1] === b && next[0][0].startsWith(lines0[0]);
    const pin = contIn ? 1 : E.outBack(clamp((f - a) / 7));
    const aIn = contIn ? 1 : clamp((f - a) / 4), aOut = contOut || b >= T.FRAMES ? 1 : 1 - clamp((f - (b - 5)) / 5);
    const size = 54, lh = 64;
    const wmax = Math.max(...lines0.map((l) => measure(ctx, l, size)));
    const bw = Math.min(800, wmax + 64), bh = lines0.length * lh + 28;
    let seedIdx = ci; while (seedIdx > 0 && T.CAPTIONS[seedIdx - 1][2] === T.CAPTIONS[seedIdx][1] && T.CAPTIONS[seedIdx][0][0].startsWith(T.CAPTIONS[seedIdx - 1][0][0])) seedIdx--;
    ctx.save();
    ctx.globalAlpha *= aIn * aOut;
    ctx.translate(CX, CAP_Y);
    ctx.scale(0.93 + 0.07 * pin, 0.93 + 0.07 * pin);
    withShadow(ctx, 8, 0.25);
    piece(ctx, cutPoly(roundRectPts(-bw / 2, -bh / 2, bw, bh, 22), 700 + seedIdx, 1.1, 16), '#FFFDF8', { grainA: 0.05, edge: 'rgba(57,12,214,0.35)' });
    noShadow(ctx);
    ctx.fillStyle = C.violet; ctx.fillRect(-bw / 2 + 16, -bh / 2 + 8, 6, bh - 16);
    lines0.forEach((ln, k) => { if (ln) label(ctx, ln, 6, (k - (lines0.length - 1) / 2) * lh + 3, size, { fill: C.ink }); });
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
  // out-of-focus reeds at the bottom (closest depth layer): tall reeds on the left, a flower cluster right
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  x.lineCap = 'round';
  for (const [bx, a, l, col] of [[20, -0.1, 330, 'rgba(40,100,80,0.95)'], [70, 0.12, 280, 'rgba(55,120,90,0.95)'], [120, 0.3, 230, 'rgba(40,100,80,0.95)'], [160, -0.25, 190, 'rgba(55,120,90,0.95)']]) {
    x.strokeStyle = col; x.lineWidth = 18; x.beginPath(); x.moveTo(bx, 1960); x.quadraticCurveTo(bx + Math.sin(a) * l * 0.4, 1960 - l * 0.6, bx + Math.sin(a) * l + 30, 1960 - l); x.stroke();
  }
  x.strokeStyle = 'rgba(55,120,90,0.95)'; x.lineWidth = 10; x.beginPath(); x.moveTo(1000, 1960); x.lineTo(990, 1780); x.stroke();
  for (const [fx, fy, fr, col] of [[990, 1760, 34, 'rgba(209,152,250,0.95)'], [1050, 1840, 24, 'rgba(249,227,14,0.9)'], [940, 1860, 20, 'rgba(255,253,248,0.9)']]) { x.fillStyle = col; x.beginPath(); x.arc(fx, fy, fr, 0, Math.PI * 2); x.fill(); }
  x.filter = 'none';
  FG = c;
  return c;
}

// ------------------------------------------------------------------ main
let TURNBUF = null;
export function drawFrame(ctx, f) {
  if (!TURNBUF) TURNBUF = createCanvas(W, BOOK.bot + 4);
  const cam = camera(f);
  ctx.save(); applyCam(ctx, cam, 0.35); ctx.drawImage(background(), -110, -110); ctx.restore();
  ctx.save(); applyCam(ctx, cam, 0.6); drawBunting(ctx, f); ctx.restore();

  ctx.save(); applyCam(ctx, cam, 1.0);
  ctx.drawImage(bookArt(), 0, 0);
  const turning = f >= T.PAGE_TURN[0];
  if (turning) drawCTA(ctx, f);
  if (f < T.PAGE_TURN[1]) {
    if (!turning) drawStage(ctx, f);
    else {
      const b = TURNBUF.getContext('2d');
      b.setTransform(1, 0, 0, 1, 0, 0);
      b.clearRect(0, 0, W, BOOK.bot + 4);
      drawStage(b, f);
      const p = E.inOutSine(prog(T.PAGE_TURN[0], T.PAGE_TURN[1], f));
      const th = p * 89.5 * D2R;
      drawPlane(ctx, TURNBUF, { x: 0, w: W, hingeY: BOOK.y, h: BOOK.bot - BOOK.y + 4, theta: th, dir: 1, F: 4000, n: 120, sy: BOOK.y, sh: BOOK.bot - BOOK.y + 4, shadow: 0.8, shade: 0.35 * p, warm: 0.15 * p });
    }
  }
  drawHingeBar(ctx);
  ctx.drawImage(floorProps(), 0, 0);
  drawBaker(ctx, bakerState(f));
  ctx.restore();

  ctx.save(); applyCam(ctx, cam, 1.25); ctx.drawImage(foreground(), 0, 0); ctx.restore();

  const lg = ctx.createRadialGradient(540, 560, 80, 560, 900, 1250);
  lg.addColorStop(0, 'rgba(255,250,235,0.08)'); lg.addColorStop(0.6, 'rgba(255,250,235,0)'); lg.addColorStop(1, 'rgba(30,15,60,0.22)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  drawCaptions(ctx, f);
  drawHeadline(ctx, f);
  applyGrain(ctx, 0, 0, W, H, 0.03, 'overlay');
}

// ------------------------------------------------------------------ thumbnail = frame 0 (the hook image)
export function drawThumbnail(ctx) {
  drawFrame(ctx, 0);
}
