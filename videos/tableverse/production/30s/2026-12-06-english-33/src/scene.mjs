// "Come Back, Kite!" (repeating-pattern prediction with the 3 times table: the kite tail's bows go orange, purple, blue,
// again and again — every third bow is blue, so the blue bows sit at 3, 6, 9, 12, 15, 18, the 3 times table; 18 is blue,
// so 19 is orange and 20 is purple; the squirrel holding the tail end is number 21 = 3 × 7: blue) — Pop-up Counting
// Storybook (english-33). Entertainment first: a grinning runaway kite drags a squirrel off its feet; the squirrel yanks
// it back and pegs it down, then races to tie 20 bows on the long tail before the kite escapes. It predicts bow 20 from
// the pattern, ties them all in a whirl — bow 20 is purple: yes! — and the kite pops its peg and flies, squirrel and all.
// Beat-synced cuts (100 bpm); sharp close-ups.
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A close on the squirrel clinging to the runaway kite's string:
// "COME BACK, KITE!"; THUMB_CAND=B the tail on the meadow with a big "?" at knot 20: "BOW 20?"); the winner is the
// default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawSquirrel } from './squirrel.mjs';
import { drawKite, drawBow, drawTag, drawPeg, drawString, BOW_COL, ORANGE, PURPLE, BLUE, shade } from './kite.mjs';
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
const hillY = (x) => 846 + 14 * Math.sin(x * 0.007 + 0.6) - 12 * Math.exp(-(((x - 680) / 170) ** 2));
const KITE_REST = [680, 880], KITE_HOOK = [640, 884], KITE_AIR = [880, 572];
const PEG_AT = [500, 1172];
const SQ_S = 0.62, BOW_S = 0.9;
const HOOK_BASE = [455, 1172];
const BAKER = { x: 250, y: 1690, s: 0.74 };
const SIGN_HINGE = 864, SIGN_X = 320;
const BCOL = (i) => BOW_COL(i); // 1 orange, 2 purple, 3 blue, …
const TAG_SMALL = '#9C86D6';

// ------------------------------------------------------------------ the tail path on the meadow (Catmull-Rom, sampled)
const CTRL = [[680, 974], [715, 1030], [800, 1052], [895, 1068], [955, 1108], [962, 1178], [915, 1232], [790, 1250], [540, 1256], [290, 1260], [70, 1264]];
const SAMPLES = (() => {
  const P = [CTRL[0], ...CTRL, CTRL[CTRL.length - 1]], out = [];
  for (let i = 1; i < P.length - 2; i++) {
    for (let k = 0; k < 40; k++) {
      const t = k / 40, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0]), f(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1])]);
    }
  }
  out.push(CTRL[CTRL.length - 1]);
  let L = 0; const S = [0];
  for (let i = 1; i < out.length; i++) { L += Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]); S.push(L); }
  return { pts: out, S, L };
})();
function pathAt(s) {
  const { pts, S } = SAMPLES;
  s = clamp(s, 0, SAMPLES.L);
  let lo = 0, hi = S.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
  const u = (s - S[lo]) / Math.max(1e-6, S[hi] - S[lo]);
  const a = pts[lo], b = pts[hi], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return { p: [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], t: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] };
}
const KS0 = 70, KDS = 62, S_END = KS0 + 19 * KDS + 34;
const knotS = (i) => KS0 + (i - 1) * KDS; // i = 1..20; 0.5 = the helper point between the kite and knot 1
const GK = [], GT = [];
for (let i = 1; i <= 20; i++) { const a = pathAt(knotS(i)); GK[i] = a.p; GT[i] = a.t; }
function spot(i) {
  // where the squirrel stands to tie bow i: beside the knot, facing it
  const k = GK[i], t = GT[i];
  // (it stands just behind the tail line, so the bows in front of it stay in view)
  if (Math.abs(t[0]) < 0.55) return { x: k[0] - 50, y: k[1] - 8, dir: 1 };
  const d = t[0] > 0 ? 1 : -1;
  return { x: k[0] - d * 44, y: k[1] - 8, dir: d };
}
function tagOff(i) {
  // ground tag position: below the tail line (to its right on the U-turn), away from the squirrel standing behind it
  const t = GT[i];
  return Math.abs(t[0]) > 0.55 ? [0, 50] : [44, 0];
}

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
function cardTex(key, w, h, draw, fill = C.cream, border = C.violet) {
  const c = texCanvas(key, w, h);
  const x = c.getContext('2d');
  piece(x, cutPoly(roundRectPts(3, 3, w - 6, h - 6, 26), key.length * 7, 1.1, 14), border, { grainA: 0.06 });
  piece(x, cutPoly(roundRectPts(10, 10, w - 20, h - 20, 20), key.length * 7 + 1, 0.9, 14), fill, { grainA: 0.06 });
  draw(x);
  return c;
}
const popIn = (f, t0, len = 7) => E.outBack(prog(t0, t0 + len, f));
const arcPt = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(Math.PI * u)];
const sf = (f) => (CAND === 'B' && f < 54 ? 240 : f); // candidate B's frame 0 shows the story at the question ("bow 20?")

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 1.34, fx: 433, fy: 1150 }; // candidate B: the tail on the meadow, "?" at knot 20
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  if (z > 1.06) fx = clamp(fx, BOOK.x + 540 / z, BOOK.x + BOOK.w - 540 / z); // keep the close shots inside the page
  const sh = 6 * Math.max(0, 1 - Math.abs(f - T.PEG - 1) / 8) * (f >= T.PEG ? 1 : 0); // the peg thunk jolts the camera
  return { z, fx: fx + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ the kite
function kiteState(f) {
  const k = { x: KITE_REST[0], y: KITE_REST[1], s: 1, rot: 0, t: f, eyes: 'sly', look: [-0.6, 0.4], mouth: 'grin' };
  const bob = (amp = 1) => { k.x += 5 * amp * Math.sin(f * 0.11); k.y += 8 * amp * Math.sin(f * 0.13 + 1); k.rot += 8 * amp * Math.sin(f * 0.09); };
  if (f < T.YANK) { // flying off with the squirrel
    k.x = KITE_HOOK[0] + 3 * Math.sin(f * 1.3); k.y = KITE_HOOK[1] + 4 * Math.sin(f * 0.9); k.rot = 16 + 3 * Math.sin(f * 0.7);
    k.look = [-1, 0.7]; return k;
  }
  if (f < 44) { // yanked back: a jolt toward the squirrel, then it settles on its tether
    const j = E.outCubic(prog(T.YANK, T.YANK + 4, f)), s2 = E.inOutSine(prog(T.YANK + 4, 44, f));
    const jolt = [KITE_HOOK[0] - 40, KITE_HOOK[1] + 30];
    const p = f < T.YANK + 4 ? [lerp(KITE_HOOK[0], jolt[0], j), lerp(KITE_HOOK[1], jolt[1], j)] : [lerp(jolt[0], KITE_REST[0], s2), lerp(jolt[1], KITE_REST[1], s2)];
    k.x = p[0]; k.y = p[1]; k.rot = lerp(f < T.YANK + 4 ? 16 : -14, 0, f < T.YANK + 4 ? j : s2) + (f < T.YANK + 4 ? -30 * j : 0);
    k.eyes = 'oops'; k.mouth = 'o'; k.look = [-1, 0.8];
    if (f >= 36) { k.eyes = 'sly'; k.mouth = 'grin'; }
    bob(prog(36, 44, f));
    return k;
  }
  if (f < T.PEG_POP) {
    bob(1 + 0.6 * pulse(f, T.YES, 18));
    k.look = [0.4 * Math.sin(f * 0.03), 0.8];
    if (f >= 300 && f < 414) k.look = [-0.8, 1]; // watches the count
    if (f >= T.TIE20 && f < T.PEG_POP) { k.eyes = 'sly'; k.mouth = 'grin'; k.rot += 10 * Math.sin(f * 0.6) * prog(T.YES, T.PEG_POP, f); } // tugging harder…
    if ((f + 13) % 97 < 3 && k.eyes === 'sly') k.eyes = 'closed';
    return k;
  }
  // free! up, up and away
  const u = E.outCubic(prog(T.LAUNCH[0], T.LAUNCH[1], f));
  const pre = prog(T.PEG_POP, T.LAUNCH[0], f);
  k.x = lerp(KITE_REST[0] + 20 * pre, KITE_AIR[0], u); k.y = lerp(KITE_REST[1] - 40 * pre, KITE_AIR[1], u);
  k.rot = 10 * Math.sin(f * 0.12) + 14 * pulse(f, T.LAUNCH[0], 30);
  k.x += 6 * Math.sin(f * 0.07) * u; k.y += 10 * Math.sin(f * 0.09 + 2) * u;
  k.eyes = 'happy'; k.mouth = 'laugh';
  if (f >= T.N21 && f < T.BLUE21) { k.eyes = 'open'; k.mouth = 'grin'; k.look = [-1, 1]; }
  return k;
}

// ------------------------------------------------------------------ the tail: kite attach → helper → knots 1–20 → end
function tailEndGround(f) { return pathAt(S_END - slide(f)).p; }
function slide(f) { return 18 * E.outBack(prog(T.PEG_POP, T.PEG_POP + 8, f)); } // the kite tugs the tail as the peg pops
const LIFT = (i) => [T.LAUNCH[0] + (i - 1) * 1.0, T.LAUNCH[0] + (i - 1) * 1.0 + 22];
/** squirrel paws when it holds the tail end (on the ground at spot 20, then airborne) */
function endPoint(f, sq) {
  return sq.paw;
}
function tailPoints(f, kite, sq) {
  // returns { A, pts: [helper, K1..K20, end], lift: [..] }
  const A = kite.tail;
  const held = f >= T.GRAB + 2;
  const Eend = held ? sq.paw : tailEndGround(f);
  // the airborne layout: a sagging, rippling curve from the kite to the end
  const Cc = [(A[0] + Eend[0]) / 2 - 30, (A[1] + Eend[1]) / 2 + 70];
  const air = (u) => {
    const v = 1 - u;
    const p = [v * v * A[0] + 2 * v * u * Cc[0] + u * u * Eend[0], v * v * A[1] + 2 * v * u * Cc[1] + u * u * Eend[1]];
    const tx = 2 * v * (Cc[0] - A[0]) + 2 * u * (Eend[0] - Cc[0]), ty = 2 * v * (Cc[1] - A[1]) + 2 * u * (Eend[1] - Cc[1]);
    const L = Math.hypot(tx, ty) || 1, w = 26 * Math.sin(u * Math.PI * 3 - f * 0.25) * Math.sin(Math.PI * u);
    return { p: [p[0] - (ty / L) * w, p[1] + (tx / L) * w], t: [tx / L, ty / L] };
  };
  const pts = [], tan = [], lifts = [];
  const items = [[0.5, KS0 / 2], ...Array.from({ length: 20 }, (_, k) => [k + 1, knotS(k + 1)])];
  for (const [i, s] of items) {
    const g = pathAt(s - slide(f));
    const [l0, l1] = LIFT(i);
    const lu = f >= l0 ? E.inOutSine(prog(l0, l1, f)) : 0;
    if (lu <= 0) { pts.push(g.p); tan.push(g.t); lifts.push(0); continue; }
    const a = air(1 - Math.pow(1 - i / 21, 0.75)); // the tail hangs looser towards its end
    pts.push([lerp(g.p[0], a.p[0], lu), lerp(g.p[1], a.p[1], lu)]);
    tan.push([lerp(g.t[0], a.t[0], lu), lerp(g.t[1], a.t[1], lu)]);
    lifts.push(lu);
  }
  pts.push(Eend);
  return { A, pts, tan, lifts, Eend };
}
function drawTailString(ctx, A, pts) {
  const P = [A, ...pts];
  const curve = () => {
    ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length - 1; i++) { const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; ctx.quadraticCurveTo(P[i][0], P[i][1], m[0], m[1]); }
    ctx.lineTo(P[P.length - 1][0], P[P.length - 1][1]);
  };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(42,22,80,0.55)'; ctx.lineWidth = 8; curve(); ctx.stroke();
  ctx.strokeStyle = '#FFF6E6'; ctx.lineWidth = 5; curve(); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ bows, ghosts, tags
const tieT = (i) => (i <= 6 ? T.TIES1[i - 1] : i <= 19 ? T.tie2(i) : T.TIE20);
const COUNTED = [3, 6, 9, 12, 15, 18];
function ghostT(i) {
  const k = COUNTED.indexOf(i);
  if (k >= 2) return T.COUNTS[k];
  if (i === 19) return T.G19;
  if (i === 20) return T.G20;
  return Infinity;
}
function hiT(i) { // when knot i's tag turns big and coloured
  const k = COUNTED.indexOf(i);
  if (k >= 0) return T.COUNTS[k];
  if (i === 19) return T.N19;
  if (i === 20) return T.N20;
  return Infinity;
}
function drawBows(ctx, f, tp, keep = () => true) {
  for (let i = 1; i <= 20; i++) {
    const p = tp.pts[i], tg = tp.tan[i], lu = tp.lifts[i];
    if (!keep(p)) continue;
    const rot = Math.atan2(tg[1], tg[0]) * 0.25 * (Math.abs(tg[0]) > 0.5 ? 1 : 0) * (tg[0] < 0 ? -1 : 1) + lu * 0.25 * Math.sin(f * 0.3 + i);
    const s = BOW_S * lerp(1, 0.82, lu);
    const t0 = tieT(i);
    if (f >= t0) {
      const sc = popIn(f, t0, 6);
      const k = COUNTED.indexOf(i);
      const glow = Math.max(k >= 0 && k < 2 ? pulse(f, T.COUNTS[k], 20) : 0, COUNTED.includes(i) ? 0.8 * pulse(f, T.SIGN[1] + 8, 22) : 0,
        i === 20 ? pulse(f, T.TIE20 + 2, 22) : 0, pulse(f, t0, 10), lu > 0 ? 0 : 0.5 * pulse(f, T.YES, 16));
      const wig = 0.2 * pulse(f, T.YES, 16) * Math.sin(f * 1.3 + i);
      drawBow(ctx, p[0], p[1] - 2, s * sc, BCOL(i), { glow, rot: rot + wig });
      continue;
    }
    const g0 = ghostT(i);
    if (f >= g0) {
      const sc = popIn(f, g0, 7);
      const glow = Math.max(pulse(f, g0, 18), 0.8 * pulse(f, T.SIGN[1] + 8, 22) * COUNTED.includes(i));
      if (glow > 0.01) drawBow(ctx, p[0], p[1] - 2, s * sc, BCOL(i), { glow, ghost: true, rot });
      else drawBow(ctx, p[0], p[1] - 2, s * sc, BCOL(i), { ghost: true, rot });
    }
  }
}
function drawTags(ctx, f, tp) {
  if (f < T.TAGS) return;
  for (let i = 1; i <= 20; i++) {
    const t0 = T.TAGS + i - 1;
    const lu = tp.lifts[i];
    const keep = i >= 18; // in the air only 18, 19, 20 keep their tags (then 21 joins at the squirrel)
    const out = keep ? 1 : 1 - clamp((f - T.LAUNCH[0]) / 6);
    let sc = popIn(f, t0, 6) * out * (1 + 0.5 * pulse(f, t0, 8) * (i === 20));
    if (sc <= 0.01) continue;
    const p = tp.pts[i], tg = tp.tan[i];
    const go = tagOff(i), air = [tg[1] * 46, -tg[0] * 46];
    const off = [lerp(go[0], air[0], lu), lerp(go[1], air[1], lu)];
    const h0 = hiT(i);
    const big = f >= h0 && lu < 0.5; // in the air the tags shrink back (coloured rims stay) so 18, 19, 20 fit
    const col = f >= h0 ? BCOL(i) : TAG_SMALL;
    if (big) sc *= 1 + 0.4 * pulse(f, h0, 12) + (COUNTED.includes(i) ? 0.25 * pulse(f, T.SIGN[1] + 8, 22) : 0);
    const bo = big ? (Math.abs(GT[i][0]) > 0.55 ? 1.35 : 1.2) : 1;
    drawTag(ctx, p[0] + off[0] * bo, p[1] + off[1] * bo, String(i), col, sc * (lu > 0 ? lerp(1, 0.85, lu) : 1), big);
  }
}
function drawQuestion(ctx, f) {
  // "…for bow twenty?": a big "?" over knot 20 (until the purple prediction replaces it)
  if (f < T.QMARK || f >= T.G20 + 6) return;
  if (HIDE && CAND === 'B') return;
  const sc = popIn(f, T.QMARK, 8) * (1 - clamp((f - T.G20) / 6));
  if (sc <= 0.01) return;
  const k = GK[20];
  const x = k[0] - 22, y = k[1] - 112 + 4 * Math.sin(f * 0.15);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(0.08 * Math.sin(f * 0.11));
  withShadow(ctx, 6, 0.3);
  piece(ctx, cutCircle(0, 0, 40, 40, 9101, 0.6, 30), C.violet, { margin: 3, grainA: 0.04 });
  noShadow(ctx);
  label(ctx, '?', 0, 4, 62, { fill: '#FFFDF8' });
  ctx.restore();
}
function drawTag21(ctx, f, sq) {
  if (f < T.N21) return;
  const sc = popIn(f, T.N21, 7) * (1 - clamp((f - 806) / 4));
  if (sc <= 0.01) return;
  const big = f >= T.BLUE21;
  const p = sq.paw;
  const x = p[0] + 66, y = p[1] + 92; // just after 20, beside the squirrel's body
  drawTag(ctx, x, y, '21', big ? BLUE : TAG_SMALL, sc * (1 + 0.4 * pulse(f, T.BLUE21, 12)) * (big ? 1 : 1.25), big);
}

// ------------------------------------------------------------------ the squirrel
function spotPose(i) { const s = spot(i); return { x: s.x, y: s.y, dir: s.dir }; }
/** hop through spots iFrom → iTo between t0 and t1 (one hop per knot) */
function run(f, t0, t1, iFrom, iTo, h = 26) {
  const n = Math.abs(iTo - iFrom), d = Math.sign(iTo - iFrom), dur = (t1 - t0) / n;
  const k = clamp(Math.floor((f - t0) / dur), 0, n - 1), u = clamp((f - t0 - k * dur) / dur);
  const a = spot(iFrom + d * k), b = spot(iFrom + d * (k + 1));
  const p = arcPt([a.x, a.y], [b.x, b.y], u, 0);
  return { x: p[0], y: p[1], hop: h * Math.sin(Math.PI * u), dir: b.x >= a.x ? 1 : -1, air: u > 0.05 && u < 0.95 };
}
function hopTo(f, t0, t1, a, b, h = 50) {
  const u = prog(t0, t1, f);
  const p = arcPt([a.x, a.y], [b.x, b.y], E.inOutSine(u), 0);
  return { x: p[0], y: p[1], hop: h * Math.sin(Math.PI * u), dir: Math.abs(b.x - a.x) < 4 ? b.dir : (b.x > a.x ? 1 : -1), air: u > 0 && u < 1 };
}
function sqState(f) {
  const q = { x: HOOK_BASE[0], y: HOOK_BASE[1], s: SQ_S, dir: 1, hop: 0, rot: 0, eyes: 'open', look: [0.6, -0.3], mouth: 'smile', armL: 15, armR: 15, dangle: 0, curl: 0.2 * Math.sin(f * 0.15) };
  const set = (p) => { q.x = p.x; q.y = p.y; q.dir = p.dir ?? q.dir; q.hop = p.hop || 0; if (p.air) { q.armL = q.armR = 110; } };
  const at = (i) => set(spotPose(i));
  const blink = () => { if ((f + 7) % 83 < 3 && q.eyes === 'open') q.eyes = 'closed'; };
  // ---- the hook: yanked off its feet, yank back, drop, peg
  if (f < T.YANK) {
    q.hop = 70 + 5 * Math.sin(f * 0.9); q.rot = 22 + 3 * Math.sin(f * 0.8); q.hold = 'up'; q.dangle = 1;
    q.eyes = 'wide'; q.mouth = 'open'; q.look = [1, -0.6]; q.curl = 0.3 + 0.2 * Math.sin(f * 0.5);
    q.x += 2 * Math.sin(f * 1.7);
    return q;
  }
  if (f < T.DROP[1]) {
    const u = prog(T.DROP[0], T.DROP[1], f);
    q.hop = f < T.DROP[0] ? 74 : 74 * (1 - E.inQuad(u)); q.rot = lerp(22, -8, E.outCubic(prog(T.YANK, T.YANK + 4, f))) * (1 - u);
    q.hold = 'up'; q.dangle = 1 - u; q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, -0.6];
    if (f < T.DROP[0]) { q.squashY = 1.06; q.squashX = 0.95; }
    return q;
  }
  if (f < 44) { // landed: drives the peg in
    q.reach = true; q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, 0.8];
    q.squashY = 1 - 0.14 * pulse(f, T.DROP[1], 6) - 0.1 * pulse(f, T.PEG - 1, 6); q.squashX = 1 + 0.1 * pulse(f, T.DROP[1], 6) + 0.08 * pulse(f, T.PEG - 1, 6);
    q.hop = 10 * pulse(f, T.PEG - 6, 5);
    if (f >= T.PEG + 4) { q.reach = false; q.armL = 15; q.armR = 140; q.eyes = 'happy'; q.mouth = 'open'; }
    return q;
  }
  // ---- the tail on the meadow: 20 knots; ties bows 1–6
  if (f < 96) { q.look = f < T.TAGS ? [1, -0.8] : [clamp((f - T.TAGS) / 20) * 2 - 1, 0.6]; blink(); return q; }
  if (f < T.TIES1[5] + 3) {
    const arrive = (i) => T.TIES1[i - 1] - 3;
    let i = 1; while (i < 6 && f >= T.TIES1[i - 1] + 2) i++;
    const from = i === 1 ? { x: HOOK_BASE[0], y: HOOK_BASE[1], dir: 1 } : spotPose(i - 1);
    const dep = i === 1 ? 96 : T.TIES1[i - 2] + 2;
    if (f < arrive(i)) set(hopTo(f, dep, arrive(i), from, spotPose(i), i === 1 ? 46 : 26));
    else at(i);
    q.eyes = 'determined'; q.mouth = 'grin'; q.look = [q.dir, 0.6];
    if (f < T.TIES1[i - 1]) { q.hold = 'bow'; q.holdCol = BCOL(i); }
    if (f >= arrive(i) && f < T.TIES1[i - 1] + 2) { q.reach = true; q.hold = f < T.TIES1[i - 1] ? 'bow' : null; }
    return q;
  }
  if (f < T.RUN[0]) { at(6); q.eyes = 'happy'; q.mouth = 'open'; q.armL = q.armR = 150; q.hop = 10 * pulse(f, 168, 10); return q; }
  // ---- races down the tail to knot 20 with a bow that changes colour on each word
  if (f < T.RUN_BACK[0]) {
    if (f < T.RUN[1]) set(run(f, T.RUN[0], T.RUN[1], 6, 20, 22)); else at(20);
    q.hold = 'bow';
    q.holdCol = f < T.SAY[1] ? ORANGE : f < T.SAY[2] ? PURPLE : BLUE;
    if (f >= T.RUN[1]) q.holdCol = [ORANGE, PURPLE, BLUE][Math.floor((f - T.RUN[1]) / 4) % 3]; // which one?!
    q.eyes = f < T.RUN[1] ? 'determined' : 'wide'; q.mouth = f < T.RUN[1] ? 'grin' : 'o'; q.look = f < T.RUN[1] ? [q.dir, 0.4] : [-0.4, -1];
    if (f >= T.QMARK) { q.hold = null; q.armL = q.armR = 100 + 10 * Math.sin(f * 0.5); q.mouth = 'o'; q.look = [-0.3, -1]; q.rot = 6 * Math.sin(f * 0.2); }
    return q;
  }
  // ---- races back up to bow 3, then hops the count: 3, 6, 9, 12, 15, 18
  if (f < T.COUNTS[0]) { if (f < T.RUN_BACK[1]) set(run(f, T.RUN_BACK[0], T.RUN_BACK[1], 20, 3, 18)); else at(3); q.eyes = 'determined'; q.mouth = 'grin'; q.look = [q.dir, 0.4]; return q; }
  for (let k = 1; k < 6; k++) {
    const land = T.COUNTS[k], dep = land - 11;
    if (f < land) {
      if (f < dep) at(COUNTED[k - 1]); else set(hopTo(f, dep, land, spotPose(COUNTED[k - 1]), spotPose(COUNTED[k]), 70));
      q.eyes = 'happy'; q.mouth = 'open'; q.look = [q.dir, 0.6];
      if (f < dep) { q.armR = 150; q.armL = 30; q.eyes = 'open'; q.look = [q.dir, 0.9]; }
      return q;
    }
  }
  if (f < T.N19 - 7) {
    at(18); q.armR = f < T.COUNTS[5] + 10 ? 150 : 15; q.look = [q.dir, 0.8];
    if (f >= T.SIGN[0]) { q.look = [-0.6, -1]; q.armR = 140; q.armL = 20; q.mouth = 'grin'; }
    if (f >= T.SIGN[1] + 6 && f < T.SIGN[1] + 22) { q.eyes = 'happy'; q.mouth = 'open'; q.hop = 10 * pulse(f, T.SIGN[1] + 6, 12); }
    blink(); return q;
  }
  // ---- 18 is blue, so 19 is orange and 20 is purple
  if (f < T.ZIP[0]) {
    if (f < T.N19) set(hopTo(f, T.N19 - 7, T.N19, spotPose(18), spotPose(19), 40));
    else if (f < T.N20 - 7) at(19);
    else if (f < T.N20) set(hopTo(f, T.N20 - 7, T.N20, spotPose(19), spotPose(20), 40));
    else at(20);
    q.look = [q.dir, 0.7]; q.mouth = 'grin';
    if (f >= T.G19 - 2 && f < T.G19 + 18) { q.armR = 150; q.eyes = 'happy'; q.mouth = 'open'; }
    if (f >= T.G20 - 2) { q.armR = q.armL = 150; q.eyes = 'happy'; q.mouth = 'open'; q.hop = 8 * pulse(f, T.G20, 12); }
    blink(); return q;
  }
  // ---- "Tie them all, quick!": zip back to knot 7 and tie 7–19 in a whirl
  if (f < 612) {
    if (f < T.ZIP[1]) { const u = E.inOutCubic(prog(T.ZIP[0], T.ZIP[1], f)); const a = spot(20), b = spot(7); set({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) - 30 * Math.sin(Math.PI * u), dir: 1 }); q.zip = true; q.eyes = 'determined'; q.mouth = 'grin'; q.armL = q.armR = 160; return q; }
    let i = 7; while (i < 19 && f >= T.tie2(i) + 1) i++;
    const arr = T.tie2(i) - 1.5, dep = i === 7 ? T.ZIP[1] : T.tie2(i - 1) + 1;
    if (f < arr) set(hopTo(f, dep, arr, i === 7 ? spotPose(7) : spotPose(i - 1), spotPose(i), 14)); else at(i);
    q.reach = f >= arr; q.eyes = 'determined'; q.mouth = 'grin'; q.look = [q.dir, 0.6]; q.zip = f < arr;
    if (f >= T.tie2(19) + 1) { at(19); q.reach = false; q.armL = q.armR = 130; q.eyes = 'happy'; q.mouth = 'open'; }
    return q;
  }
  // ---- bow 20: purple — yes! The peg pops; grab the tail end
  if (f < T.LAUNCH[0] + 16) {
    if (f < 617) set(hopTo(f, 612, 617, spotPose(19), spotPose(20), 30)); else at(20);
    q.look = [q.dir, 0.6]; q.eyes = 'determined'; q.mouth = 'grin';
    if (f < T.TIE20) { q.hold = 'bow'; q.holdCol = PURPLE; q.reach = f >= 617; }
    else if (f < T.YES) { q.eyes = 'happy'; q.mouth = 'open'; q.armL = q.armR = lerp(20, 120, prog(T.TIE20, T.TIE20 + 6, f)); }
    else if (f < T.PEG_POP) { q.eyes = 'happy'; q.mouth = 'open'; q.hop = 44 * Math.sin(Math.PI * prog(T.YES, T.YES + 14, f)); q.armL = q.armR = 160; q.rot = 10 * pulse(f, T.YES, 14); }
    else if (f < T.GRAB) { q.eyes = 'wide'; q.mouth = 'o'; q.look = [1, -1]; q.armL = q.armR = 90; q.hop = 12 * pulse(f, T.PEG_POP, 6); }
    else { q.hold = 'up'; q.eyes = 'wide'; q.mouth = 'open'; q.look = [1, -1]; q.squashY = 1 + 0.06 * pulse(f, T.GRAB, 8); }
    return q;
  }
  // ---- lifted: dangling from the tail end as number 21
  q.hold = 'up'; at(20);
  const u = E.inOutSine(prog(T.LAUNCH[0] + 16, T.LAUNCH[0] + 44, f));
  const base = spot(20);
  const airX = 300 + 14 * Math.sin(f * 0.08), airFeet = 1210 + 10 * Math.sin(f * 0.1 + 1);
  q.x = lerp(base.x, airX, u); q.y = base.y; q.hop = lerp(0, base.y - airFeet, u); q.dir = 1; q.dangle = u;
  q.rot = lerp(0, 16 + 6 * Math.sin(f * 0.1), u);
  q.eyes = 'wide'; q.mouth = 'open'; q.look = [1, -1];
  if (f >= T.LAUNCH[0] + 44) { q.eyes = 'happy'; q.mouth = 'laugh'; }
  if (f >= T.N21 && f < T.BLUE21) { q.eyes = 'open'; q.mouth = 'grin'; q.look = [-1, 0.6]; }
  if (f >= T.BLUE21) { q.tailBow = BLUE; q.tailBowPop = popIn(f, T.BLUE21, 7); q.tailBowT = f - T.BLUE21; q.eyes = f < T.BLUE21 + 8 ? 'wide' : 'happy'; q.mouth = 'laugh'; q.look = [-1, 0.2]; q.curl = 0.4 * Math.sin(f * 0.3); }
  return q;
}

// ------------------------------------------------------------------ drawing
function drawWind(ctx, f, strong = 0) {
  // wind swooshes drifting across the sky and the meadow
  const r = rng(61);
  ctx.save(); ctx.lineCap = 'round';
  const n = 12 + Math.round(strong * 8);
  for (let k = 0; k < n; k++) {
    const y = BOOK.y + 60 + r() * (BOOK.bot - BOOK.y - 120), sp = 4 + 4 * r() + strong * 6, len = 70 + 60 * r();
    const x = BOOK.x + ((r() * BOOK.w + f * sp) % (BOOK.w + 240)) - 120;
    const a = (0.35 + 0.3 * r()) * (y < 860 ? 1 : 0.7);
    ctx.strokeStyle = `rgba(255,253,248,${a})`; ctx.lineWidth = 4 + 2 * strong;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + len * 0.4, y - 12, x + len * 0.7, y + 8, x + len, y - 4);
    if (k % 3 === 0) ctx.arc(x + len - 2, y - 14, 10, Math.PI * 0.5, Math.PI * 2.1, true);
    ctx.stroke();
  }
  // a few dandelion seeds
  for (let k = 0; k < 7; k++) {
    const y0 = 600 + r() * 700, sp = 2.2 + 1.5 * r();
    const x = BOOK.x + ((r() * BOOK.w + f * sp) % (BOOK.w + 80)) - 40, y = y0 + 20 * Math.sin(f * 0.05 + k);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5;
    for (let a = 0; a < 6; a++) { const an = (a / 6) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * 7, y + Math.sin(an) * 7); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 12); ctx.stroke();
  }
  ctx.restore();
}
function shadowAt(ctx, x, y, w, a) {
  ctx.save(); ctx.fillStyle = `rgba(40,70,30,${a})`; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.22, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function pegState(f) {
  // lying on the grass in the hook; driven in on the thunk; tugged out when the kite escapes
  if (f < T.DROP[1]) return { x: 522, y: 1200, rot: Math.PI / 2 - 0.2, lying: true };
  if (f < T.PEG) { // the squirrel flips it upright, string and all…
    const u = prog(T.DROP[1], T.PEG, f);
    return { x: lerp(522, PEG_AT[0], u), y: lerp(1200, PEG_AT[1], u) - 46 * Math.sin(Math.PI * u), rot: lerp(Math.PI / 2 - 0.2, 0, E.outCubic(u)), flying: true };
  }
  if (f < T.PEG_POP) return { x: PEG_AT[0], y: PEG_AT[1], rot: 0.08 * Math.sin(f * 0.13) * (f > 44 ? 1 : 0), drive: pulse(f, T.PEG, 6) };
  const u = prog(T.PEG_POP, T.PEG_POP + 20, f);
  return { x: PEG_AT[0] + 330 * u, y: PEG_AT[1] - 420 * u + 120 * u * u, rot: 9 * u, flying: true, gone: f >= T.PEG_POP + 20 };
}
function drawSign(ctx, f) {
  if (f < T.SIGN[0]) return;
  const out = E.inCubic(prog(456, 466, f)); // folds away before the close-up on the tail end
  const u = E.outBack(prog(T.SIGN[0], T.SIGN[1], f)) * (1 - out);
  if (u <= 0.01) return;
  const tex = cardTex('sign', 540, 196, (x) => {
    label(x, '3 times table', 270, 56, 56, { fill: C.deep });
    x.save(); x.font = `700 62px ${FONT}`; x.textBaseline = 'middle';
    const parts = ['3', '6', '9', '12', '15', '18'];
    const ws = parts.map((t) => x.measureText(t).width), gap = 30;
    let px = 270 - (ws.reduce((a, b) => a + b, 0) + gap * 5) / 2;
    parts.forEach((t, i) => { x.fillStyle = shade(BLUE, -0.2); x.fillText(t, px, 134); px += ws[i] + gap; });
    x.restore();
  }, '#FFF6C9');
  const warm = 0.35 * pulse(f, T.SIGN[1] + 8, 22);
  drawPlane(ctx, tex, { x: SIGN_X - 270, w: 540, hingeY: SIGN_HINGE, h: 196, theta: -(Math.PI / 2) * (1 - u), dir: -1, F: 1600, shadow: 0.8, warm });
}
function drawSpeed(ctx, f, q) {
  if (!q.zip) return;
  ctx.save(); ctx.strokeStyle = 'rgba(255,253,248,0.85)'; ctx.lineCap = 'round'; ctx.lineWidth = 5;
  for (let k = 0; k < 4; k++) {
    const y = q.y - q.hop - 30 - k * 24, x = q.x - q.dir * (40 + 8 * k);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - q.dir * (50 + 20 * ((k + f) % 2)), y); ctx.stroke();
  }
  ctx.restore();
}
function drawPopFx(ctx, f, tp) {
  // a little star burst on every tie / prediction
  for (let i = 1; i <= 20; i++) {
    for (const t0 of [tieT(i), ghostT(i)]) {
      const u = (f - t0) / 10;
      if (u < 0 || u > 1 || !isFinite(t0)) continue;
      const p = tp.pts[i];
      for (let k = 0; k < 5; k++) { const an = (k / 5) * Math.PI * 2 + i; sparkle(ctx, p[0] + Math.cos(an) * 46 * u, p[1] + Math.sin(an) * 40 * u, 9 * (1 - u), k % 2 ? C.yellow : '#FFFFFF'); }
    }
  }
}
function drawThunk(ctx, f) {
  const u = (f - T.PEG) / 10;
  if (u < 0 || u > 1) return;
  ctx.save(); ctx.globalAlpha = 1 - u;
  for (let k = 0; k < 6; k++) {
    const an = Math.PI + (k / 5) * Math.PI;
    ctx.fillStyle = '#E9D7B0'; ctx.beginPath(); ctx.arc(PEG_AT[0] + Math.cos(an) * 50 * u, PEG_AT[1] + 4 + Math.sin(an) * 24 * u, 8 * (1 - u * 0.5), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawBurst21(ctx, f, sq) {
  const u = (f - T.BLUE21) / 12;
  if (u < 0 || u > 1 || !sq.tailTip) return;
  const [x, y] = sq.tailTip;
  for (let k = 0; k < 8; k++) { const an = (k / 8) * Math.PI * 2; sparkle(ctx, x + Math.cos(an) * 60 * u, y + Math.sin(an) * 60 * u, 12 * (1 - u), k % 2 ? C.yellow : '#FFFFFF'); }
}
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.LAUNCH[0] + 6 && f < T.LAUNCH[0] + 40) { st.aL = st.aR = 120; st.eyes = 'happy'; st.mouth = 'open'; st.head = -8; }
  if (f >= T.LAUGH && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.LAUGH) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  drawSign(ctx, f);
  drawWind(ctx, f, f0 < 30 && CAND !== 'B' ? 1 : f >= T.LAUNCH[0] ? 0.6 : 0);
  const kite = kiteState(f);
  const kq = { ...kite };
  const hideA = HIDE && CAND !== 'B' && f0 < T.YANK;
  // pre-compute the kite attach points without drawing
  const ka = (() => { const r = kite.rot * D2R, s = kite.s; const tf = ([px, py]) => [kite.x + (px * Math.cos(r) - py * Math.sin(r)) * s, kite.y + (px * Math.sin(r) + py * Math.cos(r)) * s]; return { bridle: tf([0, 10]), tail: tf([0, 94]) }; })();
  const q = sqState(f);
  const r = (q.rot || 0) * D2R, L = 214 * q.s * (q.squashY ?? 1);
  q.paw = [q.x + Math.sin(r) * L, q.y - q.hop - Math.cos(r) * L];
  const tp = tailPoints(f, ka, q);
  // ---- ground layer: the tail string, bows, tags
  drawTailString(ctx, ka.tail, tp.pts);
  const behind = (p) => p[1] <= q.y + 2, front = (p) => p[1] > q.y + 2; // bows in front of the squirrel are drawn after it
  drawBows(ctx, f, tp, behind);
  // ---- the peg and the kite string
  const pg = pegState(f);
  if (!pg.gone) {
    if (pg.lying) drawPeg(ctx, pg.x, pg.y, 0.95, pg.rot);
    else { shadowAt(ctx, pg.x, pg.y + 14, 22, pg.flying ? 0 : 0.25); drawPeg(ctx, pg.x, pg.y - 10 * (pg.drive || 0), 0.95, pg.rot); }
  }
  if (!hideA) {
    let a;
    if (f < T.DROP[1] + 2) a = q.paw; // the squirrel holds the string
    else if (!pg.gone) a = [pg.x + Math.sin(pg.rot) * 44, pg.y - Math.cos(pg.rot) * 44 - 6];
    else a = [ka.bridle[0] - 50, ka.bridle[1] + 110 + 10 * Math.sin(f * 0.2)];
    const sag = f < T.PEG_POP ? (f < T.YANK ? 4 : 10) : 30;
    drawString(ctx, ka.bridle, a, sag, 3);
    if (pg.gone) drawPeg(ctx, a[0], a[1] + 40, 0.7, 0.3 * Math.sin(f * 0.2));
  }
  // ---- the kite
  if (!hideA) {
    const sh = clamp(1 - (hillY(kite.x) + 60 - kite.y) / 600);
    shadowAt(ctx, kite.x + 20, Math.max(kite.y + 150, 1010), 60, 0.12 * sh);
    drawKite(ctx, kq);
  }
  // ---- the squirrel (+ its ground shadow)
  const hideSq = HIDE && f0 < T.YANK;
  if (!hideSq) {
    shadowAt(ctx, q.x, q.y + 2, 34 * clamp(1 - q.hop / 260, 0.4, 1), 0.28 * clamp(1 - q.hop / 200, 0.25, 1));
    drawSpeed(ctx, f, q);
    if (f0 < T.YANK && CAND !== 'B') {
      // fright marks either side of the clinging squirrel
      ctx.save(); ctx.strokeStyle = C.ink; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const bx = q.x + sx * (62 + 4 * Math.sin(f * 2 + k)), by = q.y - q.hop - 110 + k * 20; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + sx * 14, by - 6); ctx.stroke(); }
      ctx.restore();
    }
    q.tailTip = drawSquirrel(ctx, q).tailTip;
    drawBurst21(ctx, f, q);
  }
  drawBows(ctx, f, tp, front);
  drawQuestion(ctx, f);
  drawTags(ctx, f, tp);
  drawPopFx(ctx, f, tp);
  drawTag21(ctx, f, q);
  drawThunk(ctx, f);
  ctx.restore();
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
  // shelves with bread loaves, jars, rolling pins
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

let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a windy hilltop meadow — a lilac-to-butter sky with paper clouds, distant lilac and teal
  // hills, the grassy crest and a long rolling meadow with mown stripes, daisies and clover (2× texture)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, 880);
  g.addColorStop(0, '#CDBEFF'); g.addColorStop(0.65, '#F3E4FF'); g.addColorStop(1, '#FFF2C4');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, 880 - BOOK.y + 4);
  // paper clouds
  const cloud = (cx, cy, s, seed) => {
    x.save(); x.translate(cx, cy); x.scale(s, s);
    const blobs = [[-70, 10, 44], [-25, -14, 56], [32, -6, 50], [76, 14, 38], [0, 18, 52]];
    withShadow(x, 6, 0.16, '90,60,140');
    for (const [bx, by, br] of blobs) piece(x, cutCircle(bx, by, br, br * 0.82, seed + bx, 0.8, 28), '#FFFDF8', { grainA: 0.04, edge: null });
    noShadow(x);
    x.fillStyle = 'rgba(209,152,250,0.28)'; x.fillRect(-110, 26, 220, 16);
    x.restore();
  };
  cloud(210, 560, 1.0, 9200); cloud(590, 520, 0.8, 9300); cloud(905, 650, 0.9, 9400); cloud(420, 700, 0.55, 9500);
  // printed wind swirls in the sky
  x.strokeStyle = 'rgba(255,253,248,0.7)'; x.lineWidth = 5; x.lineCap = 'round';
  for (const [wx, wy] of [[120, 640], [700, 610], [330, 790]]) { x.beginPath(); x.moveTo(wx, wy); x.bezierCurveTo(wx + 60, wy - 16, wx + 110, wy + 14, wx + 160, wy - 2); x.arc(wx + 160, wy - 18, 14, Math.PI * 0.5, Math.PI * 2.1, true); x.stroke(); }
  // distant hills: lilac then teal
  const band = (y0, amp, ph, col, seed) => {
    const line = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 18) line.push([xx, y0 + amp * Math.sin(xx * 0.006 + ph) + amp * 0.4 * Math.sin(xx * 0.017 + ph * 2)]);
    piece(x, cutPoly([...line, [BOOK.x + BOOK.w, 900], [BOOK.x, 900]], seed, 0.8, 14), col, { grainA: 0.05, edge: null });
  };
  band(782, 18, 0.4, '#C7B2F0', 9601);
  band(812, 14, 2.2, '#86CFB4', 9602);
  // the meadow: crest line, then stripes of green down to the page bottom
  const crest = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 14) crest.push([xx, hillY(xx)]);
  const mg = x.createLinearGradient(0, 830, 0, BOOK.bot);
  mg.addColorStop(0, '#A6DD7C'); mg.addColorStop(0.45, '#7CC764'); mg.addColorStop(1, '#58AD52');
  withShadow(x, 8, 0.18, '30,60,30');
  piece(x, cutPoly([...crest, [BOOK.x + BOOK.w, BOOK.bot + 4], [BOOK.x, BOOK.bot + 4]], 9603, 1.0, 14), mg, { grainA: 0.06, edge: 'rgba(30,70,30,0.3)' });
  noShadow(x);
  for (const [yy, col, ph] of [[960, 'rgba(255,255,220,0.16)', 0.5], [1110, 'rgba(40,110,40,0.12)', 1.8], [1320, 'rgba(255,255,220,0.12)', 3.1], [1430, 'rgba(40,110,40,0.14)', 0.9]]) {
    const line = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 20) line.push([xx, yy + 12 * Math.sin(xx * 0.008 + ph)]);
    piece(x, cutPoly([...line, [BOOK.x + BOOK.w, yy + 60], [BOOK.x, yy + 60]], 9610 + yy, 0.8, 14), col, { grainA: 0.03, edge: null });
  }
  // grass tufts, daisies and clover
  const r = rng(71);
  x.lineCap = 'round';
  for (let k = 0; k < 90; k++) {
    const gx = BOOK.x + 10 + r() * (BOOK.w - 20), gy = 870 + r() * (BOOK.bot - 880), s = 0.6 + 0.6 * ((gy - 860) / 640);
    x.strokeStyle = r() < 0.5 ? 'rgba(52,130,60,0.55)' : 'rgba(200,240,150,0.6)'; x.lineWidth = 2.5 * s;
    for (const a of [-0.4, 0, 0.35]) { x.beginPath(); x.moveTo(gx, gy); x.quadraticCurveTo(gx + a * 10 * s + 3, gy - 9 * s, gx + a * 18 * s + 4, gy - 16 * s); x.stroke(); }
  }
  for (let k = 0; k < 34; k++) {
    const fx = BOOK.x + 20 + r() * (BOOK.w - 40), fy = 880 + r() * (BOOK.bot - 900), s = 0.7 + 0.5 * ((fy - 880) / 600);
    if (k % 4 === 3) { x.fillStyle = 'rgba(70,150,70,0.8)'; for (let a = 0; a < 3; a++) { const an = (a / 3) * Math.PI * 2 - 1.57; x.beginPath(); x.arc(fx + Math.cos(an) * 5 * s, fy + Math.sin(an) * 5 * s, 4.5 * s, 0, Math.PI * 2); x.fill(); } continue; }
    x.fillStyle = '#FFFDF8';
    for (let a = 0; a < 8; a++) { const an = (a / 8) * Math.PI * 2; x.beginPath(); x.ellipse(fx + Math.cos(an) * 6 * s, fy + Math.sin(an) * 6 * s, 4 * s, 2.2 * s, an, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = k % 3 ? C.yellow : C.orange; x.beginPath(); x.arc(fx, fy, 3.5 * s, 0, Math.PI * 2); x.fill();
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
// Sized for a phone-grid thumbnail (see qa/QA.md, thumbnail check); the type is fitted to the card width.
const HEADLINES = { A: ['COME BACK,', 'KITE!'], B: ['BOW 20?'] };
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
    const contIn = prev && prev[2] === a && lines[0].startsWith(prev[0][0]);
    const contOut = next && next[1] === b && next[0][0].startsWith(lines[0]);
    const pin = contIn ? 1 : E.outBack(clamp((f - a) / 7));
    const aIn = contIn ? 1 : clamp((f - a) / 4), aOut = contOut || b >= T.FRAMES ? 1 : 1 - clamp((f - (b - 5)) / 5);
    const size = 54, lh = 64;
    const wmax = Math.max(...lines.map((l) => measure(ctx, l, size)));
    const bw = Math.min(800, wmax + 64), bh = lines.length * lh + 28;
    // a continued caption keeps its first box's cut edge (same seed)
    let seedIdx = ci; while (seedIdx > 0 && T.CAPTIONS[seedIdx - 1][2] === T.CAPTIONS[seedIdx][1] && T.CAPTIONS[seedIdx][0][0].startsWith(T.CAPTIONS[seedIdx - 1][0][0])) seedIdx--;
    ctx.save();
    ctx.globalAlpha *= aIn * aOut;
    ctx.translate(CX, CAP_Y);
    ctx.scale(0.93 + 0.07 * pin, 0.93 + 0.07 * pin);
    withShadow(ctx, 8, 0.25);
    piece(ctx, cutPoly(roundRectPts(-bw / 2, -bh / 2, bw, bh, 22), 700 + seedIdx, 1.1, 16), '#FFFDF8', { grainA: 0.05, edge: 'rgba(57,12,214,0.35)' });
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
  // out-of-focus meadow plants at the bottom (closest depth layer): tall grass on the left, a dandelion clock on the right
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  x.lineCap = 'round';
  for (const [bx, a, l, col] of [[20, -0.1, 330, 'rgba(70,160,80,0.95)'], [70, 0.12, 280, 'rgba(110,190,90,0.95)'], [120, 0.3, 230, 'rgba(70,160,80,0.95)'], [160, -0.25, 190, 'rgba(110,190,90,0.95)']]) {
    x.strokeStyle = col; x.lineWidth = 18; x.beginPath(); x.moveTo(bx, 1960); x.quadraticCurveTo(bx + Math.sin(a) * l * 0.4, 1960 - l * 0.6, bx + Math.sin(a) * l + 30, 1960 - l); x.stroke();
  }
  x.strokeStyle = 'rgba(90,170,80,0.95)'; x.lineWidth = 10; x.beginPath(); x.moveTo(1000, 1960); x.lineTo(990, 1780); x.stroke();
  x.fillStyle = 'rgba(255,255,255,0.95)'; x.beginPath(); x.arc(990, 1760, 58, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(249,227,14,0.9)'; x.beginPath(); x.arc(1060, 1880, 30, 0, Math.PI * 2); x.fill();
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
