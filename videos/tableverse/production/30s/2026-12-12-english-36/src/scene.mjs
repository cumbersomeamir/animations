// "The Mirror Path" (line symmetry: every lantern needs a mirror twin across the middle line — same height, same
// distance from the line; five pairs, ten lanterns: 5 × 2 = 10) — Pop-up Counting Storybook (english-36). Entertainment
// first: a little moth is lost in the dark meadow. Five fireflies zoom in with two lanterns each and toss them down in a
// hurry — a wobbly path: the moth zigzags after the lights and BONKS into a lantern standing on the path. Yellow draws
// the middle line with its glowing tail and the pop-up page folds on it: only the lilac pair matches. The pink pair shows
// the rule (the mirror twin spot: same height, same distance from the line); each firefly moves its stray lantern to the
// twin spot: 2, 4, 6, 8, 10. Fold again: a perfect match. The moth flies straight up the mirror path to the moon festival
// (banner 5 × 2 = 10, fireworks). Beat-synced cuts (100 bpm).
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A the lost moth close up, a tear on its cheek: "LOST IN THE DARK!";
// THUMB_CAND=B the folded page, crosses and the one tick: "DO THEY MATCH?"); the winner is the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawMoth, drawFirefly, drawLantern, lanternGlow, drawMark, drawCountTag, PAIRS, hexA } from './moth.mjs';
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
const MID = 540; // the middle line (the line of symmetry, the fold)
const PAGE_CY = (BOOK.y + BOOK.bot) / 2;
const HORIZON = 770; // the far end of the path (the moon gate)
const MOTH_HOME = [540, 1452]; // the moth's leaf at the near end of the path
const GATE = { x: 540, y: 600 }; // the moon gate (top beam centre)
const MOON = [540, 668, 78];
const FOLD_F = 2600; // focal length of the folding flap
// the ten lanterns: per firefly pair k: anchor (already in its final spot), stray (tossed in a hurry) and the stray's
// mirror-twin spot T (same height as the anchor, same distance from the middle line, the other side)
const LAY = [
  { A: [214, 1300], S: [920, 1185], T: [866, 1300] }, // pink
  { A: [812, 1170], S: [392, 1170], T: [268, 1170] }, // orange
  { A: [320, 1050], S: [838, 1000], T: [760, 1050] }, // yellow
  { A: [363, 945], S: [717, 945], T: [717, 945] }, // lilac: already a mirror pair
  { A: [678, 850], S: [438, 900], T: [402, 850] }, // mint
];
const LS = (gy) => 0.8 + (0.5 * (gy - HORIZON + 10)) / 680; // lantern scale with depth
const LIFT_H = 74; // lantern centre above its ground point (× scale)
const centerOf = (g) => [g[0], g[1] - LIFT_H * LS(g[1])];
const ROWPOS = [0, 1, 2, 3, 4].map((k) => [220 + 160 * k, 980 + 18 * Math.abs(k - 2)]);
const HOME = [[170, 705], [300, 612], [540, 520], [780, 612], [910, 705]];
const FF_S = 0.9;
const GRIP = { top: 780, bot: 1290 }; // where the fold helpers hold the page edge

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
const popIn = (f, t0, len = 7) => E.outBack(prog(t0, t0 + len, f));
const arcPt = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * Math.sin(Math.PI * u)];
const COVER_B = 340; // candidate B's frame 0 shows the story at the first fold (crosses + the one tick)
const sf = (f) => (CAND === 'B' && f < 54 ? COVER_B : f);

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 1.7, fx: 348, fy: 1040 }; // candidate B: the folded page, close
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  if (z > 1.06) fx = clamp(fx, BOOK.x + 540 / z, BOOK.x + BOOK.w - 540 / z); // keep the close shots inside the page
  let sh = 4 * Math.max(0, 1 - Math.abs(f - T.BONK - 1) / 8) * (f >= T.BONK ? 1 : 0); // the bonk jolts the camera
  sh += 3 * Math.max(0, 1 - Math.abs(f - T.FALL[1] - 1) / 6) * (f >= T.FALL[1] ? 1 : 0);
  return { z, fx: fx + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ the fold
function foldTheta(f) {
  const a = (r) => E.inOutCubic(prog(r[0], r[1], f));
  if (f >= T.UNFOLD2[0] - 30) return Math.PI * (a(T.FOLD2) - a(T.UNFOLD2));
  return Math.PI * (a(T.FOLD1) - a(T.UNFOLD1));
}
/** a point at distance d from the hinge on the folding flap (world y = py), projected */
function flapPt(theta, d, py) {
  const k = FOLD_F / (FOLD_F - d * Math.sin(theta));
  return [MID + d * Math.cos(theta) * k, PAGE_CY + (py - PAGE_CY) * k, k];
}

// ------------------------------------------------------------------ the fireflies
const flyTo = (a, b, t0, t1, f, h = 60) => arcPt(a, b, E.inOutSine(prog(t0, t1, f)), h);
const handOff = (k) => (LAY[k].A[0] < LAY[k].S[0] ? ['A', 'S'] : ['S', 'A']); // [left hand, right hand]
const pluckT = (k) => (k === 0 ? T.PLUCK : T.COUNT[k] - T.CARRY - 4);
function ffBase(k, f) {
  // returns [x, y] (body centre) for firefly k at frame f
  const bob = (ph = 0) => 6 * Math.sin(f * 0.33 + k * 1.3 + ph);
  const home = [HOME[k][0], HOME[k][1] + bob()];
  const a0 = T.ARRIVE[0] + 5 * k, a1 = a0 + 46;
  const from = [-90, 560 + 50 * k];
  if (f < a0) return from;
  if (f < a1) return flyTo(from, ROWPOS[k], a0, a1, f, 90);
  if (f < T.TOSS[k] + 4) {
    const hop = 18 * pulse(f, T.SHOWOFF[k], 12);
    return [ROWPOS[k][0], ROWPOS[k][1] + bob() - hop];
  }
  if (f < T.TOSS[k] + 26) return flyTo(ROWPOS[k], home, T.TOSS[k] + 4, T.TOSS[k] + 26, f, 80);
  // yellow draws the middle line
  if (k === 2 && f >= T.LINE[0] - 12 && f < T.LINE[1] + 16) {
    if (f < T.LINE[0]) return flyTo(home, [MID, HORIZON + 6], T.LINE[0] - 12, T.LINE[0], f, 20);
    if (f < T.LINE[1]) return [MID + 4 * Math.sin(f * 0.7), Math.min(lineEnd(f) - 34, 1170)];
    return flyTo([MID, 1170], home, T.LINE[1], T.LINE[1] + 16, f, 40);
  }
  // lilac + mint fold the page (both folds)
  if (k === 3 || k === 4) {
    const ey = k === 3 ? GRIP.top : GRIP.bot;
    for (const [fo, un] of [[T.FOLD1, T.UNFOLD1], [T.FOLD2, T.UNFOLD2]]) {
      if (f >= fo[0] - 14 && f < (fo === T.FOLD2 ? T.FLY_UP[0] : un[1] + 16)) {
        const edge = (ff) => { const th = foldTheta(ff); const p = flapPt(th, 510, ey); return [p[0] - 22 * Math.cos(th), p[1] - 30]; };
        if (f < fo[0]) return flyTo(home, edge(fo[0]), fo[0] - 14, fo[0], f, 50);
        if (f < un[1]) { const p = edge(f); return [p[0], p[1] + 0.6 * bob()]; }
        if (fo === T.FOLD2) return flyTo(edge(un[1]), escStart(k), un[1], T.FLY_UP[0], f, 50);
        return flyTo(edge(un[1]), home, un[1], un[1] + 16, f, 50);
      }
    }
  }
  // pink: the mirror-twin demo
  if (k === 0 && f >= T.UNFOLD1[1] - 8 && f < T.COUNT[0] + 26) {
    const sc = centerOf(LAY[0].S), tc = centerOf(LAY[0].T);
    const grab = [sc[0], sc[1] - 70], hold = [sc[0] + 8, sc[1] - 92], put = [tc[0], tc[1] - 70];
    if (f < T.PLUCK - 4) return flyTo(home, grab, T.UNFOLD1[1] - 8, T.PLUCK - 4, f, 60);
    if (f < T.PLUCK + 6) return [grab[0], lerp(grab[1], hold[1], E.outBack(prog(T.PLUCK, T.PLUCK + 6, f)))];
    if (f < T.COUNT[0] - T.CARRY) return [hold[0], hold[1] + bob()];
    if (f < T.COUNT[0]) return flyTo(hold, put, T.COUNT[0] - T.CARRY, T.COUNT[0], f, 30);
    if (f < T.COUNT[0] + 6) return put;
    return flyTo(put, home, T.COUNT[0] + 6, T.COUNT[0] + 26, f, 60);
  }
  // the count: fetch the stray, carry it to its twin spot (lilac just bows between its pair)
  if (k !== 0) {
    const c = T.COUNT[k];
    if (k === 3) {
      const mid = [MID, centerOf(LAY[3].A)[1] - 74];
      if (f >= c - 26 && f < c + 28) {
        if (f < c - 6) return flyTo(home, mid, c - 26, c - 6, f, 40);
        if (f < c + 8) return mid;
        return flyTo(mid, home, c + 8, c + 28, f, 40);
      }
    } else if (f >= c - T.CARRY - 24 && f < c + 22) {
      const sc = centerOf(LAY[k].S), tc = centerOf(LAY[k].T);
      const grab = [sc[0], sc[1] - 70], put = [tc[0], tc[1] - 70];
      if (f < pluckT(k)) return flyTo(home, grab, c - T.CARRY - 24, pluckT(k), f, 50);
      if (f < c - T.CARRY) return [grab[0], grab[1] - 14 * E.outBack(prog(pluckT(k), c - T.CARRY, f))];
      if (f < c) return flyTo([grab[0], grab[1] - 14], put, c - T.CARRY, c, f, 30);
      if (f < c + 6) return put;
      return flyTo(put, home, c + 6, c + 22, f, 60);
    }
  }
  // the escort: mirror pairs around the moth
  if (f >= T.UNFOLD2[1]) {
    const m = mothPos(f);
    // at the gate the ring opens out below the banner (mirror pairs bob together)
    const g = E.inOutSine(prog(T.FLY_UP[1] - 6, T.FLY_UP[1] + 14, f));
    const wig = lerp(6 * Math.sin(f * 0.4 + Math.abs(k - 2)), 9 * Math.sin(f * 0.3 + Math.abs(k - 2) * 1.4), g);
    const fl = [m.x + ESC[k][0] * m.s, m.y + ESC[k][1] * m.s];
    const gt = [m.x + GATE_ESC[k][0], m.y + GATE_ESC[k][1]];
    const swing = k === 2 ? 150 * m.s * Math.sin(Math.PI * g) : 0; // yellow loops round the moth, not through it
    const tgt = [lerp(fl[0], gt[0], g) + swing, lerp(fl[1], gt[1], g) + wig];
    if (f < T.FLY_UP[0]) return flyTo(home, escStart(k), T.UNFOLD2[1], T.FLY_UP[0], f, 50);
    return tgt;
  }
  return home;
}
const ESC = [[-150, -50], [-110, -165], [0, -262], [110, -165], [150, -50]];
const GATE_ESC = [[-190, -14], [-132, -96], [0, 84], [132, -96], [190, -14]];
const escStart = (k) => [MID + ESC[k][0], MOTH_HOME[1] + ESC[k][1]];
function lineEnd(f) { return lerp(HORIZON + 6, BOOK.bot, E.inOutSine(prog(T.LINE[0], T.LINE[1], f))); }
function ffState(k, f) {
  const [x, y] = ffBase(k, f);
  const P = PAIRS[k];
  const q = { x, y, s: FF_S, col: P, flap: 0.5 + 0.5 * Math.sin(f * 2.1 + k), eyes: 'open', mouth: 'smile', look: [0, 0], glow: 1, armL: 40, armR: 40, rot: 0, glasses: k === 3 };
  const blink = (f + [7, 31, 52, 18, 66][k]) % 70 < 3;
  // carrying two lanterns in
  if (f < T.TOSS[k]) {
    q.armL = q.armR = 35; q.look = [0.3, 0.6]; q.mouth = 'open'; q.eyes = 'happy';
    if (f >= T.ARRIVE[0] + 5 * k + 46) { q.eyes = 'open'; q.mouth = 'smile'; q.look = [0, 0.8]; }
    const so = pulse(f, T.SHOWOFF[k], 12);
    if (so > 0) { q.armL = q.armR = 35 + 90 * so; q.eyes = 'happy'; q.mouth = 'open'; }
  } else if (f < T.TOSS[k] + 8) { const u = prog(T.TOSS[k], T.TOSS[k] + 6, f); q.armL = q.armR = lerp(35, 130, E.outCubic(u)); q.eyes = 'happy'; q.mouth = 'open'; }
  // moving direction tilt
  const [px] = ffBase(k, f - 1);
  q.rot = clamp((x - px) * 0.6, -18, 18);
  // watching the moth's wobbly flight + bonk
  if (f >= T.TAKEOFF && f < T.LINE[0] - 12) { const m = mothPos(f); q.look = [clamp((m.x - x) / 200, -1, 1), clamp((m.y - 100 - y) / 300, -1, 1)]; if (f >= T.BONK && f < T.BONK + 20) { q.eyes = 'wide'; q.mouth = 'o'; } }
  // the fold helpers pull
  for (const [fo, un] of [[T.FOLD1, T.UNFOLD1], [T.FOLD2, T.UNFOLD2]]) {
    if ((k === 3 || k === 4) && f >= fo[0] && f < un[1]) { q.armL = q.armR = 150; q.mouth = f < fo[1] || f >= un[0] ? 'open' : 'smile'; q.look = [-0.8, 0]; q.rot = 0; }
  }
  if (f >= T.MARKS && f < T.UNFOLD1[0] && k !== 3) { q.eyes = 'wide'; q.mouth = 'o'; }
  if (f >= T.MARKS && f < T.UNFOLD1[0] && k === 3) { q.eyes = 'happy'; q.mouth = 'open'; }
  // holding a lantern
  if (k === 0 && f >= T.PLUCK && f < T.COUNT[0]) { q.armL = q.armR = 12; q.look = [-0.4, 0.8]; }
  if (k !== 0 && k !== 3 && f >= pluckT(k) && f < T.COUNT[k]) { q.armL = q.armR = 12; q.look = [0, 0.8]; q.mouth = 'open'; }
  if (f >= T.COUNT[k] && f < T.COUNT[k] + 14) { q.eyes = 'happy'; q.mouth = 'open'; q.armL = q.armR = 150; }
  if (k === 3) { const c = T.COUNT[3]; if (f >= c - 6 && f < c + 8) { q.rot = -24 * Math.sin(Math.PI * prog(c - 6, c + 8, f)); q.eyes = 'happy'; q.mouth = 'open'; q.armL = 110; q.armR = 110; } }
  if (f >= T.CHECKS && f < T.UNFOLD2[0] + 8) { q.eyes = 'happy'; q.mouth = 'open'; }
  if (f >= T.UNFOLD2[1]) { q.eyes = 'happy'; q.mouth = f >= T.FLY_UP[1] ? 'open' : 'smile'; q.armL = q.armR = f >= T.FLY_UP[1] ? 120 + 30 * Math.sin(f * 0.4 + k) : 60; q.look = [0, -0.5]; }
  if (blink && q.eyes === 'open') q.eyes = 'closed';
  return q;
}

// ------------------------------------------------------------------ the lanterns
function heldPos(k, side, f) {
  // a lantern hanging from firefly k's hand while it carries both in
  const [x, y] = ffBase(k, f);
  const sx = side === 0 ? -1 : 1;
  const lift = 26 * pulse(f, T.SHOWOFF[k], 12);
  return [x + sx * 36, y + 66 - lift];
}
function lanternState(k, which, f) {
  const L = LAY[k], g = L[which];
  const hands = handOff(k), side = hands.indexOf(which);
  const land = T.TOSS[k] + T.TOSS_LEN;
  const st = { x: 0, y: 0, s: 0.92, lit: 0, stake: null, swing: 0.08 * Math.sin(f * 0.25 + k + side), seed: k * 2 + side };
  if (f < T.TOSS[k]) {
    const [x, y] = heldPos(k, side, f);
    return { ...st, x, y };
  }
  if (f < land) {
    const u = prog(T.TOSS[k], land, f);
    const a = heldPos(k, side, T.TOSS[k]), b = [g[0], g[1] - 16];
    const sk = which === 'S' ? 1.25 : 1; // the stray flies higher (a wild toss)
    const p = arcPt(a, b, E.inOutSine(u), (120 + 30 * k) * sk);
    return { ...st, x: p[0], y: p[1], s: lerp(0.92, LS(g[1]), u), swing: (side ? 1 : -1) * 6 * u };
  }
  const rest = (gp, t0, swing0 = 0.25, fromY = null) => {
    const s = LS(gp[1]);
    const r = E.outBack(prog(t0, t0 + 6, f));
    const sw = swing0 * Math.exp(-Math.max(0, f - t0) / 12) * Math.sin((f - t0) * 0.6);
    return { ...st, x: gp[0], y: lerp(fromY ?? gp[1] - 16, gp[1] - LIFT_H * s, r), s, lit: prog(t0, t0 + 6, f), stake: gp[1], swing: sw + 0.03 * Math.sin(f * 0.11 + k * 2 + side) };
  };
  if (which === 'A' || k === 3) {
    const r = rest(g, land);
    if (k === 3 && f >= T.COUNT[3] - 2) r.pulse = pulse(f, T.COUNT[3] - 2, 16);
    return r;
  }
  // the stray: lands, then is carried to its mirror-twin spot on the count
  if (f < pluckT(k)) {
    const r = rest(g, land);
    if (k === 4 && f >= T.BONK) r.swing += 0.6 * Math.exp(-(f - T.BONK) / 10) * Math.sin((f - T.BONK) * 0.7); // the moth bonks into it
    return r;
  }
  const c = T.COUNT[k];
  if (f < c) {
    const [x, y] = ffBase(k, f);
    const s = lerp(LS(g[1]), LS(L.T[1]), prog(c - T.CARRY, c, f));
    return { ...st, x, y: y + 70, s, lit: 1, stake: null, swing: 0.12 * Math.sin(f * 0.5) };
  }
  const r = rest(L.T, c, 0.18, centerOf(L.T)[1] - 10);
  r.lit = 1;
  return r;
}
function allLanterns(f) {
  const out = [];
  for (let k = 0; k < 5; k++) for (const w of ['A', 'S']) out.push({ k, w, ...lanternState(k, w, f) });
  return out;
}
const planted = (l) => l.stake !== null && l.stake !== undefined;
function drawLanternOne(ctx, l, f, extra = {}) {
  const P = PAIRS[l.k];
  const flick = 0.92 + 0.08 * Math.sin(f * 0.5 + l.k * 3 + (l.w === 'S' ? 1 : 0));
  if (l.lit > 0) lanternGlow(ctx, l.x, l.y, l.s * (1 + 0.25 * (extra.boost || 0)), P.col, l.lit * flick * (1 + (extra.boost || 0)), l.stake);
  drawLantern(ctx, l.x, l.y, l.s, P, { lit: l.lit * flick, stake: l.stake, swing: l.swing, seed: l.seed, pulse: Math.max(l.pulse || 0, extra.ring || 0) });
}

// ------------------------------------------------------------------ the moth
const MOTH_WAY = [[T.TAKEOFF, MOTH_HOME], [210, [420, 1250]], [220, [800, 1080]], [229, [570, 962]], [T.BONK, [474, 934]]];
function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return [0, 1].map((i) => 0.5 * (2 * p1[i] + (-p0[i] + p2[i]) * t + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * t2 + (-p0[i] + 3 * p1[i] - 3 * p2[i] + p3[i]) * t3));
}
function wobblePath(f) {
  const W_ = MOTH_WAY;
  let i = 0; while (i < W_.length - 2 && f >= W_[i + 1][0]) i++;
  const u = prog(W_[i][0], W_[i + 1][0], f);
  const p0 = W_[Math.max(0, i - 1)][1], p1 = W_[i][1], p2 = W_[i + 1][1], p3 = W_[Math.min(W_.length - 1, i + 2)][1];
  return catmull(p0, p1, p2, p3, u);
}
const GATE_SPOT = [MID, 782];
function mothPos(f) {
  // { x, y (feet), s, flying, rot }
  const home = { x: MOTH_HOME[0], y: MOTH_HOME[1], s: 1, flying: false, rot: 0 };
  if (f < T.TAKEOFF) return home;
  if (f < T.BONK) {
    const p = wobblePath(f), q = wobblePath(f + 1);
    const lift = E.outCubic(prog(T.TAKEOFF, T.TAKEOFF + 6, f));
    return { x: p[0], y: p[1], s: lerp(1, 0.86, lift), flying: true, rot: clamp((q[0] - p[0]) * 1.6, -26, 26) };
  }
  if (f < T.FALL[0]) return { x: 474, y: 934, s: 0.86, flying: true, rot: -10 };
  if (f < T.FALL[1]) {
    const u = prog(T.FALL[0], T.FALL[1], f);
    return { x: lerp(474, MOTH_HOME[0], u), y: lerp(934, MOTH_HOME[1], E.inQuad(u)), s: lerp(0.86, 1, u), flying: true, rot: -360 * E.inOutSine(u) - 10 * (1 - u) };
  }
  if (f < T.FLY_UP[0]) return home;
  if (f < T.FLY_UP[1]) {
    const u = E.inOutSine(prog(T.FLY_UP[0], T.FLY_UP[1], f));
    return { x: MID + 8 * Math.sin(f * 0.3) * (1 - u), y: lerp(MOTH_HOME[1], GATE_SPOT[1], u), s: lerp(1, 0.7, u), flying: true, rot: 0 };
  }
  return { x: MID, y: GATE_SPOT[1] - 10 + 8 * Math.sin(f * 0.3), s: 0.7, flying: true, rot: 8 * Math.sin(f * 0.25) };
}
function mothState(f) {
  const p = mothPos(f);
  const q = { x: p.x, y: p.y, s: p.s, rot: p.rot, flap: p.flying ? 0.5 + 0.5 * Math.sin(f * 1.9) : 0.08 * Math.sin(f * 0.12), eyes: 'open', mouth: 'smile', look: [0, -0.4], tear: 0, droop: 0.2, blush: 0 };
  const blink = (f + 17) % 76 < 3;
  if (f < 64) {
    // the hook: alone in the dark, sniffling
    q.eyes = 'sad'; q.mouth = 'sad'; q.droop = 0.85; q.look = [0, 0.5];
    q.tear = ((f + 12) % 34) / 34;
    const sn = Math.max(pulse(f, T.SNIFF[0], 8), pulse(f, T.SNIFF[0] + 22, 8));
    q.y -= 5 * sn; q.flap = 0.12 * sn;
  } else if (f < T.ARROW[0]) {
    // the fireflies arrive: a glimmer of hope
    q.eyes = 'open'; q.mouth = 'o'; q.droop = lerp(0.85, 0.2, prog(64, 80, f)); q.look = [0.2, -0.9];
  } else if (f < T.TAKEOFF) {
    q.eyes = 'wide'; q.mouth = 'open'; q.look = [0, -1]; q.blush = 1;
    if (f >= T.TOSS[0]) { const l = allLanterns(f).filter((x) => x.lit > 0.5); if (l.length) { const t = l[l.length - 1]; q.look = [clamp((t.x - q.x) / 250, -1, 1), -0.8]; } q.eyes = 'happy'; }
    if (f >= 190) q.y -= 10 * Math.abs(Math.sin((f - 190) * 0.5));
  } else if (f < T.BONK) {
    q.eyes = f < 228 ? 'happy' : 'wide'; q.mouth = f < 228 ? 'open' : 'o'; q.look = [-0.6, -0.5];
  } else if (f < T.FALL[0]) {
    q.eyes = 'closed'; q.mouth = 'wobble'; q.flap = 0.9;
  } else if (f < T.DIZZY[1]) {
    q.eyes = 'dizzy'; q.mouth = 'wobble'; q.droop = 0.7;
    if (f >= T.FALL[1]) q.rot = 7 * Math.sin((f - T.FALL[1]) * 0.35);
  } else if (f < T.FLY_UP[0]) {
    q.look = [0, -0.7]; q.eyes = 'open'; q.mouth = 'smile';
    if (f >= T.MARKS && f < T.UNFOLD1[1]) { q.eyes = 'sad'; q.mouth = 'wobble'; q.look = [-0.6, -0.6]; }
    if (f >= T.UNFOLD1[1] && f < T.COUNT[0]) { q.look = [0.5, -0.5]; }
    for (const c of T.COUNT) if (f >= c && f < c + 12) { q.eyes = 'happy'; q.mouth = 'open'; q.y -= 12 * Math.sin(Math.PI * (f - c) / 12); q.flap = 0.6; }
    if (f >= T.COUNT[4] && f < T.FOLD2[0]) { q.eyes = 'happy'; q.mouth = 'open'; q.blush = 1; }
    if (f >= T.CHECKS && f < T.FLY_UP[0]) { q.eyes = 'happy'; q.mouth = 'open'; q.blush = 1; q.flap = 0.4 + 0.4 * Math.sin(f * 0.8); }
  } else {
    q.eyes = 'happy'; q.mouth = 'open'; q.blush = 1; q.look = [0, -1];
  }
  if (blink && q.eyes === 'open') q.eyes = 'closed';
  return q;
}

// ------------------------------------------------------------------ page-layer graphics (fold with the page)
function drawMidLine(ctx, f) {
  if (f < T.LINE[0]) return;
  const y1 = lineEnd(f);
  const pl = Math.max(pulse(f, T.LINE_PULSE, 18), 0.7 * pulse(f, T.FOLD2[0] - 10, 14));
  ctx.save();
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(255,240,150,0.9)'; ctx.shadowBlur = 14 + 16 * pl;
  ctx.strokeStyle = `rgba(255,246,200,${0.9})`; ctx.lineWidth = 5 + 3 * pl;
  ctx.setLineDash([20, 13]); ctx.lineDashOffset = -f * 0.6;
  ctx.beginPath(); ctx.moveTo(MID, HORIZON + 6); ctx.lineTo(MID, y1); ctx.stroke();
  ctx.restore();
}
function drawArrow(ctx, f) {
  // "Light a path to the moon festival!": a dashed arrow from the moth up the dark path to the moon gate
  const a = E.outCubic(prog(T.ARROW[0], T.ARROW[1], f)) * (1 - prog(186, 196, f));
  if (a <= 0.01 || f >= 196) return;
  const pts = []; const n = 40;
  for (let j = 0; j <= n; j++) { const u = j / n; pts.push([MID + 70 * Math.sin(u * Math.PI * 2) * (1 - u), lerp(1235, 820, u)]); }
  const m = Math.max(2, Math.floor(n * E.outCubic(prog(T.ARROW[0], T.ARROW[1], f))));
  ctx.save(); ctx.globalAlpha *= Math.min(1, a * 1.4);
  ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 7; ctx.setLineDash([18, 13]); ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(255,250,220,0.7)'; ctx.shadowBlur = 10;
  ctx.beginPath(); for (let j = 0; j <= m; j++) j ? ctx.lineTo(...pts[j]) : ctx.moveTo(...pts[j]); ctx.stroke(); ctx.setLineDash([]);
  if (m >= n - 1) { const e = pts[n], b = pts[n - 3]; const an = Math.atan2(e[1] - b[1], e[0] - b[0]); ctx.fillStyle = '#FFFDF8'; ctx.translate(e[0], e[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-14, -16); ctx.lineTo(-14, 16); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function drawTwinDemo(ctx, f) {
  // the pink pair: the mirror-twin spot (dashed lantern), "same height" (a dashed level line), "same distance" (arrows)
  const end = 1 - prog(T.COUNT[0] - 2, T.COUNT[0] + 4, f);
  if (f < T.GHOST || end <= 0) return;
  const ac = centerOf(LAY[0].A), tc = centerOf(LAY[0].T), s = LS(LAY[0].T[1]);
  ctx.save(); ctx.globalAlpha *= end;
  // the level line
  const hl = E.inOutSine(prog(T.HEIGHT[0], T.HEIGHT[1], f));
  if (hl > 0) {
    ctx.save(); ctx.strokeStyle = '#FFE58A'; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255,230,120,0.8)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(ac[0] + 40, ac[1]); ctx.lineTo(lerp(ac[0] + 40, tc[0] - 40, hl), tc[1]); ctx.stroke();
    ctx.restore();
  }
  // the equal distances, measured from the middle line at stake height
  const gy = centerOf(LAY[0].A)[1] + 52;
  const arrow = (x0, x1, u) => {
    if (u <= 0) return;
    const xe = lerp(x0, x1, u);
    ctx.save(); ctx.strokeStyle = PAIRS[0].lt; ctx.fillStyle = PAIRS[0].lt; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(255,120,170,0.8)'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(xe, gy); ctx.stroke();
    const dir = Math.sign(x1 - x0);
    for (const [xx, d] of [[x0, -dir], [xe, dir]]) { ctx.beginPath(); ctx.moveTo(xx + d * 4, gy); ctx.lineTo(xx - d * 14, gy - 11); ctx.lineTo(xx - d * 14, gy + 11); ctx.closePath(); ctx.fill(); }
    if (u > 0.98) { const mx = (x0 + x1) / 2; ctx.lineWidth = 4; for (const o of [-5, 5]) { ctx.beginPath(); ctx.moveTo(mx + o, gy - 13); ctx.lineTo(mx + o, gy + 13); ctx.stroke(); } }
    ctx.restore();
  };
  const dp = 1 + 0.15 * pulse(f, T.LINE_PULSE, 18);
  ctx.save(); ctx.translate(MID, gy); ctx.scale(dp, dp); ctx.translate(-MID, -gy);
  arrow(MID - 8, ac[0] + 6, E.outCubic(prog(T.DIST[0], T.DIST[0] + 9, f)));
  arrow(MID + 8, tc[0] - 6, E.outCubic(prog(T.DIST[0] + 9, T.DIST[1], f)));
  ctx.restore();
  ctx.restore();
  // the ghost twin (on the page)
  const gs = popIn(f, T.GHOST, 8);
  if (gs > 0.01 && f < T.COUNT[0] + 2) {
    ctx.save(); ctx.globalAlpha *= 1 - prog(T.COUNT[0] - 2, T.COUNT[0] + 2, f);
    drawLantern(ctx, tc[0], tc[1], s * gs, PAIRS[0], { ghost: true, pulse: 0.5 + 0.5 * Math.sin(f * 0.3) });
    ctx.save(); ctx.strokeStyle = hexA(PAIRS[0].col, 0.8); ctx.lineWidth = 4; ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.moveTo(tc[0], LAY[0].T[1]); ctx.lineTo(tc[0], tc[1] + 40 * s); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
}
function drawPageLive(ctx, f, side = 0) {
  // everything that lies on the page and folds with it; side: 0 all, 1 right half only (for the flap's back)
  if (side === 0) { drawArrow(ctx, f); drawMidLine(ctx, f); drawTwinDemo(ctx, f); }
  const L = allLanterns(f).filter(planted);
  for (const l of L) {
    if (side === 1 && l.x < MID) continue;
    let boost = 0, ring = 0;
    if (f >= T.FLY_UP[0] && f < T.FLY_UP[1] + 30) { const m = mothPos(f); ring = 0.8 * Math.exp(-Math.pow((m.y - (l.stake - 60)) / 60, 2)); boost = ring * 0.6; }
    if (f >= T.BANNER) boost = Math.max(boost, 0.25 + 0.15 * Math.sin(f * 0.3 + l.k));
    drawLanternOne(ctx, l, f, { boost, ring });
  }
}

// ------------------------------------------------------------------ puppets + effects (always in front of the page)
function drawCarried(ctx, f) {
  for (const l of allLanterns(f)) if (!planted(l)) drawLanternOne(ctx, l, f);
}
function drawDizzy(ctx, f) {
  if (f < T.FALL[1] || f >= T.DIZZY[1]) return;
  const q = mothState(f);
  const hx = q.x, hy = q.y - 200 * q.s;
  const fade = clamp((f - T.FALL[1]) / 4) * clamp((T.DIZZY[1] - f) / 8);
  for (let k = 0; k < 3; k++) {
    const an = f * 0.25 + (k * Math.PI * 2) / 3;
    ctx.save(); ctx.globalAlpha *= fade; sparkle(ctx, hx + Math.cos(an) * 46, hy + Math.sin(an) * 12, 10, k === 1 ? '#FFFDF8' : C.yellow); ctx.restore();
  }
}
function drawBonk(ctx, f) {
  const t = f - T.BONK;
  if (t < 0 || t > 14) return;
  const s = E.outBack(clamp(t / 4)) * (1 - prog(10, 14, t));
  const c = centerOf(LAY[4].S);
  ctx.save(); ctx.translate(c[0] + 34, c[1] - 6); ctx.rotate(-0.1); ctx.scale(s, s);
  const pts = []; for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2, rr = k % 2 ? 26 : 44; pts.push([Math.cos(a) * rr * 1.3, Math.sin(a) * rr * 0.9]); }
  withShadow(ctx, 4, 0.3);
  piece(ctx, cutPoly(pts, 8601, 0.5, 8), C.yellow, { margin: 3, grainA: 0.04 });
  noShadow(ctx); label(ctx, 'BONK!', 0, 2, 24, { fill: C.deep });
  ctx.restore();
}
function drawTags(ctx, f) {
  const out = 1 - prog(T.TAGS_OUT[0], T.TAGS_OUT[1], f);
  if (out <= 0) return;
  T.COUNT.forEach((c, k) => {
    const s = popIn(f, c, 8) * out;
    if (s <= 0.01) return;
    const y = centerOf(LAY[k].A)[1] - 14;
    drawCountTag(ctx, MID, y, String(2 * (k + 1)), s * LS(LAY[k].A[1]) * (1 + 0.15 * pulse(f, c, 10)));
  });
}
function drawMarks(ctx, f) {
  // on each mirrored right-hand lantern seen through the folded flap: a cross where it misses its twin, a tick on a hit
  const th = foldTheta(f);
  if (th < Math.PI * 0.97) return;
  const second = f >= T.FOLD2[0];
  const t0 = second ? T.CHECKS : T.MARKS;
  const L = allLanterns(f).filter((l) => planted(l) && l.x > MID);
  L.sort((a, b) => b.stake - a.stake);
  L.forEach((l) => {
    const s = popIn(f, t0 + 3 * l.k, 7);
    if (s <= 0.01) return;
    const ok = second || l.k === 3;
    drawMark(ctx, 2 * MID - l.x + 30 * l.s, l.y - 34 * l.s, s * 0.95 * (0.8 + 0.25 * l.s), ok);
  });
}
function drawBanner(ctx, f) {
  const s = E.outBack(prog(T.BANNER, T.BANNER + 10, f));
  if (s <= 0.01) return;
  const y = GATE.y - 52, w = 360, h = 86;
  ctx.save(); ctx.translate(GATE.x, y); ctx.scale(s, s);
  withShadow(ctx, 8, 0.35, '5,0,30');
  piece(ctx, cutPoly(roundRectPts(-w / 2, -h / 2, w, h, 20), 8801, 1.0, 14), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(224,64,48,0.6)' });
  noShadow(ctx);
  ctx.fillStyle = '#E8513F'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * w / 2, -h / 2 + 10); ctx.lineTo(sx * (w / 2 + 34), -h / 2 + 10 + h / 2 - 10); ctx.lineTo(sx * w / 2, h / 2 - 10); ctx.fill(); }
  const pp = 1 + 0.12 * pulse(f, T.BANNER + 8, 14);
  ctx.scale(pp, pp);
  label(ctx, '5 × 2 = 10', 0, 4, 60, { fill: C.deep });
  ctx.restore();
}
function drawFireworks(ctx, f) {
  const spots = [[T.FIREWORKS[0], 300, 560, C.yellow], [T.FIREWORKS[1], 790, 520, C.cyan], [T.FIREWORKS[2], 560, 500, '#FF8FB8'], [T.FIREWORKS[0] + 22, 860, 660, C.orange]];
  for (const [t0, x, y, col] of spots) {
    const t = f - t0;
    if (t < 0 || t > 26) continue;
    const a = 1 - t / 26, r = 18 + 80 * E.outCubic(t / 18);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 1.3); g.addColorStop(0, hexA(col.length === 7 ? col : '#FFFFFF', 0.35 * a)); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    for (let k = 0; k < 12; k++) {
      const an = (k / 12) * Math.PI * 2;
      ctx.save(); ctx.globalAlpha *= a;
      sparkle(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r + t * 0.8, 10 * a + 3, k % 2 ? col : '#FFFDF8');
      ctx.restore();
    }
  }
}
function drawSparkles(ctx, f) {
  // a twinkle where each tossed lantern lights, and around each lantern that lands on its twin spot
  const evs = [];
  T.TOSS.forEach((t, k) => { for (const w of ['A', 'S']) evs.push([t + T.TOSS_LEN + 1, centerOf(LAY[k][w]), 0.8]); });
  T.COUNT.forEach((c, k) => evs.push([c, centerOf(LAY[k].T), 1.2]));
  for (const [t0, [x, y], s] of evs) {
    const t = f - t0;
    if (t < 0 || t > 16) continue;
    for (let k = 0; k < 6; k++) { const an = k * 1.05 + t * 0.05, r = (20 + t * 3) * s; sparkle(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r, (9 * (1 - t / 16) + 3) * s, k % 2 ? C.yellow : '#FFFDF8'); }
  }
}
function drawPuppets(ctx, f, hide = {}) {
  drawCarried(ctx, f);
  for (let k = 0; k < 5; k++) if (!hide.ff) drawFirefly(ctx, ffState(k, f));
  if (!hide.moth) drawMoth(ctx, mothState(f));
  drawBonk(ctx, f);
  if (!hide.moth) drawDizzy(ctx, f);
  drawTags(ctx, f);
  if (!hide.marks) drawMarks(ctx, f);
  drawSparkles(ctx, f);
  drawBanner(ctx, f);
  drawFireworks(ctx, f);
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.CHECKS && f < T.UNFOLD2[1]) { st.aL = st.aR = 130; st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= T.BANNER && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.BANNER) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
let PAGEBUF = null, BACKBUF = null;
function pageBuf() {
  if (!PAGEBUF) { PAGEBUF = createCanvas(W * RES, (BOOK.bot + 4) * RES); BACKBUF = createCanvas(W * RES, (BOOK.bot + 4) * RES); }
  return PAGEBUF;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  const hideA = HIDE && CAND !== 'B' && f0 < 54;
  const hideB = HIDE && CAND === 'B' && f0 < 54;
  const th = foldTheta(f);
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  if (th <= 0.0005) {
    ctx.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
    drawFestivalLights(ctx, f);
    drawPageLive(ctx, f);
  } else {
    drawFolding(ctx, f, th, hideB);
  }
  drawPuppets(ctx, f, { moth: hideA, ff: true, marks: hideB });
  ctx.restore();
  if (!hideA) for (let k = 0; k < 5; k++) drawFirefly(ctx, ffState(k, f));
}
function drawFolding(ctx, f, th, hideB) {
  // left half: printed page + its live layer; right half: the flap (front before 90°, translucent back after)
  const pb = pageBuf();
  const b = pb.getContext('2d');
  b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, pb.width, pb.height); b.scale(RES, RES);
  b.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
  drawFestivalLights(b, f);
  if (!hideB) drawPageLive(b, f);
  // left half
  ctx.save(); ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, MID - BOOK.x, BOOK.bot - BOOK.y); ctx.clip();
  ctx.drawImage(pb, 0, 0, W, BOOK.bot + 4);
  // the flap's shadow on the left half
  const sh = 0.4 * Math.sin(th) * (th > Math.PI / 2 ? 1 : 0.5);
  if (sh > 0) { const g = ctx.createLinearGradient(MID, 0, BOOK.x, 0); g.addColorStop(0, `rgba(10,4,30,${sh})`); g.addColorStop(1, `rgba(10,4,30,${sh * 0.3})`); ctx.fillStyle = g; ctx.fillRect(BOOK.x, BOOK.y, MID - BOOK.x, BOOK.bot - BOOK.y); }
  ctx.restore();
  // under the lifted right half: the next (blank) page of the book
  ctx.save();
  const ug = ctx.createLinearGradient(MID, 0, BOOK.x + BOOK.w, 0);
  ug.addColorStop(0, '#D9C8E8'); ug.addColorStop(0.12, '#F4EADB'); ug.addColorStop(1, '#FBF3E6');
  ctx.fillStyle = ug; ctx.fillRect(MID, BOOK.y, BOOK.x + BOOK.w - MID, BOOK.bot - BOOK.y);
  applyGrain(ctx, MID, BOOK.y, BOOK.x + BOOK.w - MID, BOOK.bot - BOOK.y, 0.06);
  ctx.strokeStyle = 'rgba(57,12,214,0.25)'; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.moveTo(MID + 1, BOOK.y); ctx.lineTo(MID + 1, BOOK.bot); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  // the flap
  if (th < Math.PI / 2) {
    drawVFlap(ctx, pb, th, { shade: 0.45 * (1 - Math.cos(th)) / 2 });
  } else {
    const bb = BACKBUF.getContext('2d');
    bb.setTransform(1, 0, 0, 1, 0, 0); bb.clearRect(0, 0, BACKBUF.width, BACKBUF.height); bb.scale(RES, RES);
    // tracing-paper back: a translucent cream sheet; the right half's lanterns show through (mirrored by the fold)
    bb.save(); bb.beginPath(); bb.rect(MID, BOOK.y, BOOK.x + BOOK.w - MID, BOOK.bot - BOOK.y); bb.clip();
    bb.fillStyle = 'rgba(250,244,232,0.3)'; bb.fillRect(MID, BOOK.y, BOOK.x + BOOK.w - MID, BOOK.bot - BOOK.y);
    applyGrain(bb, MID, BOOK.y, BOOK.x + BOOK.w - MID, BOOK.bot - BOOK.y, 0.05);
    if (!hideB) drawPageLive(bb, f, 1);
    bb.restore();
    drawVFlap(ctx, BACKBUF, th, { shade: 0, back: true });
  }
}
/** draw the right half of `tex` (2× page texture) as a flap hinged on the middle line, rotated by theta toward the viewer */
function drawVFlap(ctx, tex, theta, o = {}) {
  const n = 96, w = BOOK.x + BOOK.w - MID;
  const strip = w / n;
  ctx.save();
  if (o.back) {
    // the translucent back: one mirrored affine draw about the hinge (perspective is slight past 90°)
    const k0 = flapPt(theta, 0, BOOK.y)[2], k1 = flapPt(theta, w, BOOK.y)[2], km = (k0 + k1) / 2;
    const e = flapPt(theta, w, BOOK.y);
    const wx = e[0] - MID; // negative past 90°
    ctx.save();
    ctx.translate(MID, PAGE_CY); ctx.scale(wx / w, km); ctx.translate(-MID, -PAGE_CY);
    ctx.drawImage(tex, MID * RES, BOOK.y * RES, w * RES, (BOOK.bot - BOOK.y) * RES, MID, BOOK.y, w, BOOK.bot - BOOK.y);
    ctx.restore();
    const quad = [[MID, PAGE_CY + (BOOK.y - PAGE_CY) * km], [e[0], PAGE_CY + (BOOK.y - PAGE_CY) * km], [e[0], PAGE_CY + (BOOK.bot - PAGE_CY) * km], [MID, PAGE_CY + (BOOK.bot - PAGE_CY) * km]];
    pathFrom(ctx, quad); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,253,248,0.9)'; ctx.stroke();
    ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(57,12,214,0.45)'; ctx.stroke();
    ctx.restore();
    return;
  }
  let prev = flapPt(theta, 0, BOOK.y);
  const outline = [];
  for (let i = 0; i < n; i++) {
    const d0 = i * strip, d1 = (i + 1) * strip;
    const p0 = flapPt(theta, d0, BOOK.y), p1 = flapPt(theta, d1, BOOK.y);
    const km = (p0[2] + p1[2]) / 2;
    const xl = Math.min(p0[0], p1[0]), ww = Math.abs(p1[0] - p0[0]);
    if (ww < 0.02) continue;
    const top = PAGE_CY + (BOOK.y - PAGE_CY) * km, hh = (BOOK.bot - BOOK.y) * km;
    const sx = (MID + d0) * RES, sw = strip * RES;
    if (p1[0] >= p0[0]) ctx.drawImage(tex, sx, BOOK.y * RES, sw, (BOOK.bot - BOOK.y) * RES, xl - 0.3, top, ww + 0.6, hh);
    else { ctx.save(); ctx.translate(xl + ww, 0); ctx.scale(-1, 1); ctx.drawImage(tex, sx, BOOK.y * RES, sw, (BOOK.bot - BOOK.y) * RES, -0.3, top, ww + 0.6, hh); ctx.restore(); }
    prev = p1;
  }
  // outline + shading
  const e = flapPt(theta, w, BOOK.y), eb = flapPt(theta, w, BOOK.bot);
  const quad = [[MID, BOOK.y], [e[0], e[1]], [eb[0], eb[1]], [MID, BOOK.bot]];
  if (o.shade > 0) { ctx.save(); pathFrom(ctx, quad); ctx.clip(); ctx.fillStyle = `rgba(20,8,50,${o.shade})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  ctx.save(); pathFrom(ctx, quad); ctx.lineWidth = 4; ctx.strokeStyle = o.back ? 'rgba(255,253,248,0.9)' : 'rgba(255,253,248,0.6)'; ctx.stroke();
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(57,12,214,0.45)'; ctx.stroke(); ctx.restore();
  ctx.restore();
}

// ------------------------------------------------------------------ cached layers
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
  x.fillStyle = 'rgba(70,60,140,0.85)'; x.fillRect(820, 260, 360, 520); // the window shows the night outside
  for (let k = 0; k < 10; k++) { x.fillStyle = 'rgba(255,250,220,0.9)'; x.beginPath(); x.arc(840 + r() * 320, 280 + r() * 480, 4, 0, Math.PI * 2); x.fill(); }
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

const pathHW = (y) => 52 + (170 * (y - HORIZON)) / 730;
let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a moonlit night meadow — deep violet sky with paper stars, the full moon inside the red
  // moon-festival gate at the far end of the path, festival tents with strings of little lights on the far hill, the dark
  // teal meadow, the pale moonlit path widening toward us, paper flowers, a mushroom, and the moth's leaf at the near end
  // of the path (2×-resolution texture). Lanterns, the middle line and all characters are drawn live.
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, 820);
  g.addColorStop(0, '#140E46'); g.addColorStop(0.6, '#2A2070'); g.addColorStop(1, '#43338E');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, 820 - BOOK.y + 4);
  const r = rng(36);
  for (let k = 0; k < 46; k++) { const sx = BOOK.x + 20 + r() * (BOOK.w - 40), sy = BOOK.y + 14 + r() * 300; sparkle(x, sx, sy, 2.5 + r() * 5.5, k % 5 ? 'rgba(255,250,225,0.85)' : C.yellow); }
  // moon glow rings + the moon
  for (const [rr, a] of [[210, 0.07], [160, 0.1], [118, 0.16]]) { x.fillStyle = `rgba(255,240,190,${a})`; x.beginPath(); x.arc(MOON[0], MOON[1], rr, 0, Math.PI * 2); x.fill(); }
  x.save(); withShadow(x, 6, 0.3, '10,0,40');
  const mg0 = x.createRadialGradient(MOON[0] - 20, MOON[1] - 24, 8, MOON[0], MOON[1], MOON[2]);
  mg0.addColorStop(0, '#FFFBE6'); mg0.addColorStop(1, '#FFE9A8');
  piece(x, cutCircle(MOON[0], MOON[1], MOON[2], MOON[2], 9910, 0.7, 44), mg0, { grainA: 0.05, edge: null });
  x.restore();
  x.fillStyle = 'rgba(230,200,130,0.4)';
  for (const [cx, cy, cr] of [[-26, -18, 14], [20, 10, 18], [-8, 30, 9], [30, -30, 8]]) { x.beginPath(); x.arc(MOON[0] + cx, MOON[1] + cy, cr, 0, Math.PI * 2); x.fill(); }
  // paper clouds
  const cloud = (cx, cy, s, seed, col) => {
    x.save(); x.translate(cx, cy); x.scale(s, s);
    const blobs = [[-70, 10, 44], [-25, -14, 56], [32, -6, 50], [76, 14, 38], [0, 18, 52]];
    withShadow(x, 6, 0.25, '5,0,30');
    for (const [bx, by, br] of blobs) piece(x, cutCircle(bx, by, br, br * 0.8, seed + bx, 0.8, 28), col, { grainA: 0.04, edge: null });
    noShadow(x);
    x.restore();
  };
  cloud(200, 560, 0.62, 9200, '#4B3D9C'); cloud(900, 520, 0.55, 9300, '#4B3D9C'); cloud(130, 760, 0.42, 9500, '#5A4AAE');
  // far hills
  const ridge = (pts2, seed, col) => piece(x, cutPoly(pts2, seed, 1.0, 14), col, { grainA: 0.05, edge: null });
  ridge([[BOOK.x, 790], [140, 740], [260, 770], [380, 735], [470, 765], [610, 765], [700, 728], [830, 760], [950, 732], [BOOK.x + BOOK.w, 760], [BOOK.x + BOOK.w, 900], [BOOK.x, 900]], 9601, '#3A2D82');
  // festival tents on the far hill (left + right of the gate)
  const tent = (tx, ty, s, col) => {
    x.save(); x.translate(tx, ty); x.scale(s, s);
    piece(x, cutPoly([[-34, 0], [0, -46], [34, 0]], 9610 + tx, 0.4, 8), col, { margin: 1.5, grainA: 0.05 });
    x.fillStyle = 'rgba(255,255,255,0.75)'; x.beginPath(); x.moveTo(-11, 0); x.lineTo(0, -46); x.lineTo(11, 0); x.fill();
    x.fillStyle = 'rgba(255,214,120,0.9)'; x.beginPath(); x.moveTo(-7, 0); x.lineTo(0, -14); x.lineTo(7, 0); x.fill();
    x.strokeStyle = '#2A1650'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -46); x.lineTo(0, -60); x.stroke();
    x.fillStyle = C.yellow; x.beginPath(); x.moveTo(0, -60); x.lineTo(15, -56); x.lineTo(0, -52); x.fill();
    x.restore();
  };
  tent(170, 790, 0.85, C.orange); tent(255, 782, 0.65, C.purple); tent(345, 788, 0.75, '#E8453C');
  tent(735, 788, 0.75, '#E8453C'); tent(825, 782, 0.65, C.purple); tent(910, 790, 0.85, C.orange);
  // the meadow
  const mg = x.createLinearGradient(0, 780, 0, BOOK.bot);
  mg.addColorStop(0, '#1C4250'); mg.addColorStop(1, '#2C6B5E');
  const near = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 18) near.push([xx, 792 + 6 * Math.sin(xx * 0.013 + 1)]);
  piece(x, cutPoly([...near, [BOOK.x + BOOK.w, BOOK.bot + 4], [BOOK.x, BOOK.bot + 4]], 9620, 0.8, 14), mg, { grainA: 0.06, edge: null });
  // the moonlit path (perspective trapezoid) with stepping stones
  const pth = [[MID - 60, HORIZON], [MID + 60, HORIZON], [MID + pathHW(BOOK.bot + 4), BOOK.bot + 4], [MID - pathHW(BOOK.bot + 4), BOOK.bot + 4]];
  const pg = x.createLinearGradient(0, HORIZON, 0, BOOK.bot);
  pg.addColorStop(0, '#4A3E8E'); pg.addColorStop(1, '#5E52A4');
  x.save(); withShadow(x, 4, 0.25, '5,0,30');
  piece(x, cutPoly(pth, 9630, 1.0, 14), pg, { margin: 2, marginColor: 'rgba(200,190,255,0.45)', grainA: 0.08, edge: null });
  x.restore();
  for (let row = 0; row < 9; row++) {
    const yy = HORIZON + 30 + Math.pow(row / 8, 1.35) * (BOOK.bot - HORIZON - 40);
    const hw = pathHW(yy), sc = 0.4 + 0.6 * (yy - HORIZON) / (BOOK.bot - HORIZON);
    for (const sxn of [-0.5, 0.5]) {
      if ((row % 2 === 0 && sxn < 0) || (row % 2 === 1 && sxn > 0)) continue;
      x.fillStyle = 'rgba(150,138,215,0.35)'; x.beginPath(); x.ellipse(MID + sxn * hw * 0.85, yy, 40 * sc, 12 * sc, 0, 0, Math.PI * 2); x.fill();
    }
  }
  // paper flowers + grass tufts on the meadow (muted by night)
  for (let k = 0; k < 46; k++) {
    const py = 820 + r() * (BOOK.bot - 840);
    const hw = pathHW(py) + 24;
    let px = BOOK.x + 10 + r() * (BOOK.w - 20);
    if (Math.abs(px - MID) < hw) px = px < MID ? MID - hw - r() * 40 : MID + hw + r() * 40;
    const sc = 0.5 + 0.7 * (py - 800) / 700;
    const col = ['rgba(255,253,248,0.8)', 'rgba(249,227,14,0.7)', 'rgba(255,143,184,0.75)', 'rgba(209,152,250,0.8)'][k % 4];
    for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; x.fillStyle = col; x.beginPath(); x.arc(px + Math.cos(a) * 4 * sc, py + Math.sin(a) * 4 * sc, 3.4 * sc, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = 'rgba(248,111,3,0.8)'; x.beginPath(); x.arc(px, py, 2.2 * sc, 0, Math.PI * 2); x.fill();
  }
  x.strokeStyle = 'rgba(15,40,45,0.6)'; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < 60; k++) {
    const py = 820 + r() * (BOOK.bot - 830), hw = pathHW(py) + 10;
    let px = BOOK.x + r() * BOOK.w; if (Math.abs(px - MID) < hw) continue;
    const sc = 0.5 + 0.7 * (py - 800) / 700;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px - 4 * sc, py - 12 * sc); x.moveTo(px, py); x.lineTo(px + 5 * sc, py - 11 * sc); x.stroke();
  }
  // a big spotted mushroom (left) and tall bell flowers (right), near the bottom corners
  x.save(); withShadow(x, 6, 0.3, '5,0,30');
  piece(x, cutPoly([[82, 1495], [70, 1400], [108, 1400], [100, 1495]], 9640, 0.6, 10), '#F2E6D0', { margin: 2, grainA: 0.06 });
  piece(x, cutPoly([[18, 1410], [30, 1360], [90, 1330], [150, 1360], [164, 1410]], 9641, 0.8, 10), '#D9493F', { margin: 2.5, grainA: 0.06 });
  x.restore();
  x.fillStyle = 'rgba(255,253,248,0.85)'; for (const [px, py, pr] of [[60, 1380, 9], [96, 1356, 7], [128, 1386, 8]]) { x.beginPath(); x.arc(px, py, pr, 0, Math.PI * 2); x.fill(); }
  x.strokeStyle = '#2D7A55'; x.lineWidth = 6; x.lineCap = 'round';
  for (const [bx, top] of [[985, 1330], [1020, 1380]]) { x.beginPath(); x.moveTo(bx, 1500); x.quadraticCurveTo(bx + 10, (1500 + top) / 2, bx - 14, top); x.stroke(); }
  for (const [bx, by, col] of [[971, 1340, '#B58CFF'], [1006, 1390, '#FF8FB8']]) { x.save(); withShadow(x, 4, 0.25, '5,0,30'); piece(x, cutPoly([[bx - 18, by - 10], [bx + 18, by - 10], [bx + 22, by + 22], [bx + 8, by + 14], [bx, by + 24], [bx - 8, by + 14], [bx - 22, by + 22]], 9650 + bx, 0.5, 8), col, { margin: 2, grainA: 0.05 }); x.restore(); }
  // the moth's leaf
  x.save(); withShadow(x, 6, 0.3, '5,0,30');
  piece(x, cutPoly([[MID - 128, MOTH_HOME[1] + 4], [MID - 60, MOTH_HOME[1] - 20], [MID + 40, MOTH_HOME[1] - 22], [MID + 120, MOTH_HOME[1] - 6], [MID + 150, MOTH_HOME[1] - 18], [MID + 128, MOTH_HOME[1] + 8], [MID + 30, MOTH_HOME[1] + 26], [MID - 80, MOTH_HOME[1] + 24]], 9660, 0.8, 10), '#4FA34A', { margin: 2.5, grainA: 0.07 });
  x.restore();
  x.strokeStyle = 'rgba(30,90,40,0.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(MID - 110, MOTH_HOME[1] + 6); x.quadraticCurveTo(MID, MOTH_HOME[1] - 6, MID + 120, MOTH_HOME[1] - 4); x.stroke();
  // the moon-festival gate: two red posts and a curved double beam around the moon
  x.save(); withShadow(x, 6, 0.35, '5,0,30');
  for (const sx of [-1, 1]) piece(x, cutPoly(roundRectPts(GATE.x + sx * 112 - 11, GATE.y + 10, 22, HORIZON + 22 - GATE.y - 10, 5), 9670 + sx, 0.6, 12), '#E8513F', { margin: 2.5, grainA: 0.06 });
  const beam = [];
  for (let k = 0; k <= 12; k++) { const u = k / 12; beam.push([GATE.x - 170 + 340 * u, GATE.y - 14 - 16 * Math.sin(Math.PI * u) + 18 * Math.pow(Math.abs(u - 0.5) * 2, 3)]); }
  for (let k = 12; k >= 0; k--) { const u = k / 12; beam.push([GATE.x - 160 + 320 * u, GATE.y + 12 - 12 * Math.sin(Math.PI * u) + 14 * Math.pow(Math.abs(u - 0.5) * 2, 3)]); }
  piece(x, cutPoly(beam, 9672, 0.6, 12), '#E8513F', { margin: 2.5, grainA: 0.06 });
  piece(x, cutPoly(roundRectPts(GATE.x - 138, GATE.y + 34, 276, 16, 6), 9673, 0.5, 12), '#C93F30', { margin: 2, grainA: 0.06 });
  x.restore();
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.06);
  x.restore();
  PAGEPRINT = c;
  return c;
}
function drawFestivalLights(ctx, f) {
  // strings of little lights between the festival tents; they glow brighter when the moth arrives
  const on = 0.55 + 0.45 * E.outCubic(prog(T.BANNER - 6, T.BANNER + 6, f));
  const strings = [[[150, 744], [360, 748]], [[720, 748], [930, 744]], [[GATE.x - 150, GATE.y + 2], [GATE.x + 150, GATE.y + 2]]];
  ctx.save();
  strings.forEach(([a, b], si) => {
    ctx.strokeStyle = 'rgba(20,10,40,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 26, ...b); ctx.stroke();
    for (let k = 1; k < 10; k++) {
      const u = k / 10, px = lerp(a[0], b[0], u), py = lerp(a[1], b[1], u) + 26 * 2 * u * (1 - u);
      const tw = on * (0.75 + 0.25 * Math.sin(f * 0.35 + k * 1.7 + si));
      const col = [C.yellow, '#FF8FB8', C.cyan][k % 3];
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(px, py + 4, 1, px, py + 4, 14); g.addColorStop(0, hexA(col, 0.5 * tw)); g.addColorStop(1, hexA(col, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py + 4, 14, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.fillStyle = col; ctx.globalAlpha = 0.6 + 0.4 * tw; ctx.beginPath(); ctx.arc(px, py + 4, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    }
  });
  ctx.restore();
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
const HEADLINES = { A: ['LOST IN', 'THE DARK!'], B: ['DO THEY', 'MATCH?'] };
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
  // out-of-focus night plants at the bottom (closest depth layer): tall grass on the left, a flower cluster right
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
  lg.addColorStop(0, 'rgba(235,235,255,0.10)'); lg.addColorStop(0.6, 'rgba(235,235,255,0)'); lg.addColorStop(1, 'rgba(30,15,60,0.30)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  drawCaptions(ctx, f);
  drawHeadline(ctx, f);
  applyGrain(ctx, 0, 0, W, H, 0.03, 'overlay');
}

// ------------------------------------------------------------------ thumbnail = frame 0 (the hook image)
export function drawThumbnail(ctx) {
  drawFrame(ctx, 0);
}
