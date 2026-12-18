// "Not Ivy, IV!" (Roman numerals: IV and VI) — Pop-up Counting Storybook (english-41).
// Entertainment first: at a moonlit station the night train has no lights. Every carriage's brass plaque asks for IV
// lanterns. The red raccoon reads "Ivy?" and stuffs an armful of ivy into his carriage (leaves everywhere, an ivy crown);
// the teal raccoon sees VI — "Six?" — and tosses six lanterns onto four hooks: the rail snaps, bonk. A pop-up card
// shows how to read it: V is five (five lanterns); the I hops in FRONT of the V and takes one away — 1, 2, 3, 4 — IV is
// four. Three raccoons hang four lanterns each (three groups of four), the windows glow, all aboard, the train rolls.
// Payoff: two cards, IV (I before V: one less, four lanterns) and VI (I after V: one more, six lanterns).
// Beat-synced cuts (100 bpm).
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A close on the red raccoon scratching his head under the IV plaque:
// "WHAT'S IV?"; THUMB_CAND=B the dark train and the three raccoons holding unlit lanterns: "NO LIGHTS!"); the winner is
// the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawRaccoon, drawLantern, drawIvyLeaf, drawIvyBunch, drawWheel, drawPuff, pawTip, headTopR, SCARVES, SCARF_RGB, LANTERN_LIT } from './raccoon.mjs';
import * as T from './timeline.mjs';
import { W, H } from './timeline.mjs';
import {
  C, FONT, applyGrain, cutPoly, cutCircle, roundRectPts, pathFrom, piece, withShadow, noShadow,
  sparkle, label, measure, spacedText,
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

const RAIL_Y = 1232; // top of the rails (wheels sit on it)
const PLAT_Y = 1244; // the platform edge
const FEET = 1440;
const CAR = [{ x0: 60, x1: 300 }, { x0: 310, x1: 550 }, { x0: 560, x1: 800 }]; // three carriages
const CAR_TOP = 1030, CAR_BOT = 1206, ROOF = 1012;
const HOOK_Y = 1036; // the lantern rail under the eave
const hookX = (k, j) => CAR[k].x0 + 36 + 56 * j;
const WIN_Y = [1088, 1134];
const winX = (k, i) => CAR[k].x0 + 48 + 72 * i;
const PLAQUE = (k) => ({ x: CAR[k].x0 + 120, y: 1170, w: 124, h: 50 });
const ENG = { x0: 808, x1: 1040 };
const R_X = [185, 430, 680]; // raccoon k stands under carriage k
const R_S = 1.05;
const CRATE = (k) => [R_X[k] + 78, FEET];
const PLANTER = [86, 1318]; // the ivy planter at the foot of the station lamp post
const CARD = { x: 540, y: 760, w: 600, h: 400 }; // the proof card (centre)
const LET_Y = 700; // letter centre on the proof card
const V_X = 600, I_X = 446; // where the V and (after its hop) the I stand
const FIVE_X = (i) => 360 + 90 * i; // the five lanterns under the letters
const CARD_HOOK = 850;
const PAY = [{ x: 540, y: 625 }, { x: 540, y: 862 }]; // payoff cards IV (top) and VI (below), over the night sky
const PAY_W = 780, PAY_H = 210;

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
function starShape(ctx, x, y, r, col, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
function badge(ctx, x, y, r, text, s = 1, col = C.violet) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  withShadow(ctx, 5, 0.3);
  piece(ctx, cutCircle(0, 0, r, r, 7000 + text.length, 0.6, 30), col, { margin: 3, grainA: 0.05 });
  noShadow(ctx);
  label(ctx, text, 0, 2, r * 1.25, { fill: '#FFFFFF' });
  ctx.restore();
}
/** a big pop-up letter with a white cut outline */
function bigLetter(ctx, ch, x, y, size, col, rot = 0, sc = 1, sq = 1) {
  if (sc <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc / Math.sqrt(sq), sc * sq);
  ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(40,20,70,0.3)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 6;
  ctx.lineWidth = size * 0.1; ctx.strokeStyle = '#FFFFFF'; ctx.strokeText(ch, 0, 0);
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = col; ctx.fillText(ch, 0, 0);
  ctx.restore();
}

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) {
    // candidate B: the dark train and the three raccoons with unlit lanterns
    const u = E.inOutSine(prog(30, 54, f));
    if (f < 30) return { z: 1.3, fx: 445, fy: 1150 };
    return { z: lerp(1.3, 1.15, u), fx: lerp(445, 500, u), fy: lerp(1150, 1060, u) };
  }
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  // keep the close shots inside the page; continuous in z (the bounds meet at 540 when the page just fills the frame)
  const lo = BOOK.x + 540 / z, hi = BOOK.x + BOOK.w - 540 / z;
  fx = lo <= hi ? clamp(fx, lo, hi) : 540;
  return { z, fx, fy: lerp(s.f[0][1], s.f[1][1], u) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ the train
const trainDX = (f) => 1120 * E.inQuad(prog(T.ROLL, T.TRAIN_GONE, f)); // it rolls slowly off to the right under the payoff cards
/** how many lanterns hang (lit) on carriage k at frame f, and the window light */
const hungAt = (k, j, f) => f >= T.HANG[k] + 5 * j;
const winLit = (k, f) => E.outCubic(prog(T.HANG[k] + 16, T.HANG[k] + 26, f));
function ivyOn(f) { return f >= T.IVY.burst; } // after the burst an ivy garland stays on carriage 0
/** the broken lantern rail on carriage 1 during the six gag: rotation (rad) about its left end */
function railBreak(f) {
  if (f < T.SIX.snap || f >= T.LOAD_CUT) return 0;
  const u = prog(T.SIX.snap, T.SIX.snap + 8, f);
  return 0.62 * E.outBack(u);
}
const railSag = (f) => (f >= T.LOAD_CUT ? 0 : 5 * prog(T.SIX.hang[4], T.SIX.hang[5] + 2, f) + 3 * Math.sin((f - T.SIX.hang[4]) * 0.9) * pulse(f, T.SIX.hang[4], 12));

function drawCarriage(ctx, k, f, dx, hidePlaque = false) {
  const { x0, x1 } = CAR[k];
  const X0 = x0 + dx, X1 = x1 + dx, cx = (X0 + X1) / 2;
  // wheels
  const rot = dx / 16;
  for (const wx of [X0 + 40, X0 + 78, X1 - 78, X1 - 40]) drawWheel(ctx, wx, RAIL_Y - 16, 16, rot, '#7E2B4E');
  // body + roof
  ctx.save(); withShadow(ctx, 8, 0.3, '10,8,40');
  piece(ctx, cutPoly(roundRectPts(X0, CAR_TOP, X1 - X0, CAR_BOT - CAR_TOP, 14), 7100 + k, 0.8, 14), '#8A3A6E', { margin: 3, grainA: 0.07 });
  ctx.restore();
  piece(ctx, cutPoly(roundRectPts(X0 - 8, ROOF, X1 - X0 + 16, CAR_TOP - ROOF + 6, 9), 7110 + k, 0.6, 12), '#2E2460', { margin: 2.5, grainA: 0.06 });
  ctx.fillStyle = SCARVES[k]; ctx.fillRect(X0 + 6, CAR_BOT - 16, X1 - X0 - 12, 9); // trim in its raccoon's colour
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(X0 + 6, CAR_TOP + 8, X1 - X0 - 12, 5);
  // windows: dark until its lanterns are lit
  const wl = winLit(k, f);
  for (let i = 0; i < 3; i++) {
    const wx = winX(k, i) + dx;
    const g = ctx.createLinearGradient(0, WIN_Y[0], 0, WIN_Y[1]);
    g.addColorStop(0, wl > 0 ? `rgba(${lerp(27, 255, wl) | 0},${lerp(33, 214, wl) | 0},${lerp(80, 120, wl) | 0},1)` : '#1B2150');
    g.addColorStop(1, wl > 0 ? `rgba(${lerp(27, 255, wl) | 0},${lerp(33, 170, wl) | 0},${lerp(80, 80, wl) | 0},1)` : '#141A40');
    piece(ctx, cutPoly(roundRectPts(wx - 22, WIN_Y[0], 44, WIN_Y[1] - WIN_Y[0], 9), 7120 + 3 * k + i, 0.4, 8), g, { margin: 2.5, grainA: 0.04 });
    if (wl <= 0) { ctx.strokeStyle = 'rgba(150,170,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wx - 12, WIN_Y[0] + 30); ctx.lineTo(wx + 2, WIN_Y[0] + 10); ctx.stroke(); }
  }
  if (k === 0 && f >= T.IVY.burst && f < T.LOAD_CUT) {
    const u = E.outBack(prog(T.IVY.burst, T.IVY.burst + 6, f));
    const r = rng(7150);
    for (let i = 0; i < 3; i++) {
      const wx = winX(0, i) + dx, wy = (WIN_Y[0] + WIN_Y[1]) / 2;
      for (let q = 0; q < 7; q++) { const a = r() * Math.PI * 2, d = r() * 22 * u; drawIvyLeaf(ctx, wx + Math.cos(a) * d, wy + Math.sin(a) * d * 1.1, (8 + r() * 4) * u, a + 0.3 * Math.sin(f * 0.2 + q), q % 3 ? '#4FA34A' : '#3C8E3F'); }
    }
  }
  // a raccoon waving from the middle window once aboard
  if (f >= T.BOARD[0] + 12 + 5 * k) {
    const wx = winX(k, 1) + dx;
    const u = E.outBack(prog(T.BOARD[0] + 12 + 5 * k, T.BOARD[0] + 20 + 5 * k, f));
    ctx.save(); ctx.beginPath(); ctx.rect(wx - 20, WIN_Y[0] + 2, 40, WIN_Y[1] - WIN_Y[0] - 2); ctx.clip();
    drawRaccoon(ctx, { x: wx, y: WIN_Y[1] + 34 + 30 * (1 - u), s: 0.42, scarf: SCARVES[k], eyes: 'happy', mouth: 'open', armR: 150 + 20 * Math.sin(f * 0.5 + k), armL: 20, ivy: k === 0 ? 1 : 0 });
    ctx.restore();
  }
  // the brass plaque: a little lantern and IV
  if (!hidePlaque) {
    const P = PLAQUE(k), px = P.x + dx;
    const gl = pulse(f, T.PLAQUE_GLOW + 6 * k, 24);
    if (gl > 0) { const rg = ctx.createRadialGradient(px, P.y, 10, px, P.y, 110); rg.addColorStop(0, `rgba(255,220,120,${0.6 * gl})`); rg.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(px, P.y, 110, 0, Math.PI * 2); ctx.fill(); }
    withShadow(ctx, 4, 0.3, '10,8,40');
    const bg = ctx.createLinearGradient(0, P.y - P.h / 2, 0, P.y + P.h / 2); bg.addColorStop(0, '#F6D774'); bg.addColorStop(1, '#C9952C');
    piece(ctx, cutPoly(roundRectPts(px - P.w / 2, P.y - P.h / 2, P.w, P.h, 10), 7130 + k, 0.4, 10), bg, { margin: 2.5, grainA: 0.05, edge: 'rgba(110,70,10,0.6)' });
    noShadow(ctx);
    for (const sx of [-1, 1]) { ctx.fillStyle = '#8C6418'; ctx.beginPath(); ctx.arc(px + sx * (P.w / 2 - 9), P.y, 3, 0, Math.PI * 2); ctx.fill(); }
    drawLantern(ctx, px - 30, P.y - 20, 0.62, { col: LANTERN_LIT[k], lit: 0.6 });
    label(ctx, 'IV', px + 18, P.y + 2, 40, { fill: C.deep });
  }
  // the lantern rail and its hooks (carriage 1's rail snaps in the six gag)
  const brk = k === 1 ? railBreak(f) : 0, sag = k === 1 ? railSag(f) : 0;
  const railPt = (x) => {
    const u = (x - X0) / (X1 - X0);
    if (brk > 0) { const r = x - (X0 + 14); return [X0 + 14 + r * Math.cos(brk), HOOK_Y + r * Math.sin(brk)]; }
    return [x, HOOK_Y + sag * Math.sin(Math.PI * u)];
  };
  ctx.strokeStyle = '#D9A93B'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  const a = railPt(X0 + 14), b = railPt(X1 - 14);
  ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...railPt(cx), ...b); ctx.stroke();
  // lanterns on the hooks
  for (let j = 0; j < 4; j++) {
    if (!hungAt(k, j, f)) continue;
    const [hx, hy] = railPt(hookX(k, j) + dx);
    const t = f - (T.HANG[k] + 5 * j);
    const swing = 0.25 * Math.exp(-t / 12) * Math.sin(t * 0.6) + 0.03 * Math.sin(f * 0.08 + j);
    drawLantern(ctx, hx, hy, 1.0, { col: LANTERN_LIT[k], lit: E.outCubic(clamp(t / 6)), rot: swing });
  }
  // ivy garland on carriage 0 after the burst
  if (k === 0 && ivyOn(f)) {
    const u = E.outCubic(prog(T.IVY.burst, T.IVY.burst + 8, f));
    const r = rng(7140);
    ctx.save(); ctx.globalAlpha *= u;
    ctx.strokeStyle = '#2F7A34'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(X0 - 4, ROOF + 10); for (let x = X0; x <= X1; x += 20) ctx.lineTo(x, ROOF + 12 + 10 * Math.sin(x * 0.07)); ctx.stroke();
    for (let q = 0; q < 16; q++) { const x = X0 + 8 + q * 15 + r() * 6; drawIvyLeaf(ctx, x, ROOF + 14 + 10 * Math.sin(x * 0.07) + r() * 6, 8 + r() * 3, (r() - 0.5) * 2.2, q % 3 ? '#4FA34A' : '#3C8E3F'); }
    for (let q = 0; q < 3; q++) { const x = X0 + 40 + q * 80; ctx.beginPath(); ctx.moveTo(x, ROOF + 18); ctx.quadraticCurveTo(x + 8, ROOF + 40, x - 2, ROOF + 60); ctx.stroke(); drawIvyLeaf(ctx, x - 2, ROOF + 62, 8, 0.3, '#4FA34A'); }
    ctx.restore();
  }
}
function drawEngine(ctx, f, dx) {
  const X = ENG.x0 + dx;
  const rot = dx / 22;
  // coupling to the last carriage
  ctx.fillStyle = '#2B2540'; ctx.fillRect(CAR[2].x1 + dx - 2, CAR_BOT - 14, X - CAR[2].x1 + 6, 8);
  for (let k = 0; k < 2; k++) { ctx.fillRect(CAR[k].x1 + dx - 2, CAR_BOT - 14, CAR[k + 1].x0 - CAR[k].x1 + 4, 8); }
  for (const [wx, r] of [[X + 36, 16], [X + 98, 26], [X + 156, 26], [X + 206, 16]]) drawWheel(ctx, wx, RAIL_Y - r, r, rot, '#C23B4E');
  ctx.strokeStyle = '#D9A93B'; ctx.lineWidth = 5; // coupling rod between the drivers
  ctx.beginPath(); ctx.moveTo(X + 98 + 14 * Math.cos(rot), RAIL_Y - 26 + 14 * Math.sin(rot)); ctx.lineTo(X + 156 + 14 * Math.cos(rot), RAIL_Y - 26 + 14 * Math.sin(rot)); ctx.stroke();
  ctx.save(); withShadow(ctx, 8, 0.3, '10,8,40');
  // cab
  piece(ctx, cutPoly(roundRectPts(X + 4, 1000, 74, 196, 10), 7200, 0.6, 12), '#2C3E9E', { margin: 3, grainA: 0.07 });
  // boiler
  piece(ctx, cutPoly(roundRectPts(X + 72, 1080, 140, 112, 30), 7201, 0.6, 12), '#3550B8', { margin: 3, grainA: 0.07 });
  ctx.restore();
  piece(ctx, cutPoly(roundRectPts(X - 6, 988, 94, 18, 8), 7202, 0.4, 10), '#1E2A6E', { margin: 2.5, grainA: 0.06 });
  // cab window
  const lamp = E.outCubic(prog(T.HEADLAMP, T.HEADLAMP + 6, f));
  piece(ctx, cutPoly(roundRectPts(X + 20, 1022, 42, 46, 8), 7203, 0.4, 8), lamp > 0 ? '#FFD36B' : '#1B2150', { margin: 2.5, grainA: 0.04 });
  // gold bands, dome, chimney, smokebox
  ctx.fillStyle = '#D9A93B'; for (const bx of [X + 112, X + 160]) ctx.fillRect(bx, 1080, 8, 112);
  piece(ctx, cutCircle(X + 130, 1080, 18, 16, 7204, 0.3, 20), '#D9A93B', { margin: 2, grainA: 0.05 });
  piece(ctx, cutPoly([[X + 172, 1080], [X + 196, 1080], [X + 200, 1032], [X + 168, 1032]], 7205, 0.4, 8), '#1E2A6E', { margin: 2.5, grainA: 0.05 });
  piece(ctx, cutPoly(roundRectPts(X + 160, 1018, 48, 16, 6), 7206, 0.3, 8), '#1E2A6E', { margin: 2.5, grainA: 0.05 });
  piece(ctx, cutPoly(roundRectPts(X + 200, 1076, 26, 118, 8), 7207, 0.4, 8), '#232F78', { margin: 2.5, grainA: 0.05 });
  // cow-catcher
  piece(ctx, cutPoly([[X + 200, 1194], [X + 228, 1194], [X + 244, RAIL_Y - 2], [X + 196, RAIL_Y - 2]], 7208, 0.3, 8), '#C23B4E', { margin: 2.5, grainA: 0.05 });
  // headlamp: dark, then on (with a beam)
  if (lamp > 0) {
    ctx.save(); ctx.globalAlpha *= lamp;
    const bm = ctx.createLinearGradient(X + 226, 0, X + 520, 0); bm.addColorStop(0, 'rgba(255,236,150,0.55)'); bm.addColorStop(1, 'rgba(255,236,150,0)');
    ctx.fillStyle = bm; ctx.beginPath(); ctx.moveTo(X + 226, 1088); ctx.lineTo(X + 520, 1040); ctx.lineTo(X + 520, 1170); ctx.lineTo(X + 226, 1112); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  piece(ctx, cutCircle(X + 222, 1100, 13, 13, 7209, 0.3, 18), lamp > 0 ? '#FFF3B0' : '#3A3F6A', { margin: 2.5, grainA: 0.04 });
}
function drawSteam(ctx, f, dx) {
  // soft puffs from the chimney: a lazy idle trickle, a big burst for the whistle and while rolling
  const X = ENG.x0 + dx + 184;
  const emit = [];
  for (let t0 = -60; t0 < 900; t0 += 22) emit.push([t0, 0.7]);
  for (const t0 of [T.WHISTLE, T.WHISTLE + 4, T.WHISTLE + 8]) emit.push([t0, 1.3]);
  for (let t0 = T.ROLL; t0 < T.TRAIN_GONE; t0 += 7) emit.push([t0, 1.1]);
  for (const [t0, big] of emit) {
    const t = f - t0;
    if (t < 0 || t > 50) continue;
    const u = t / 50;
    drawPuff(ctx, X - 30 * u - (trainDX(f) - trainDX(t0)), 1010 - 120 * u * big, (10 + 26 * u) * big, (1 - u) * 0.9);
  }
}

// ------------------------------------------------------------------ the raccoons
function lanternToss(from, to, t0, t1, f) {
  const u = E.inOutSine(prog(t0, t1, f));
  return arcPt(from, to, u, 140);
}
function raccoonState(k, f) {
  const q = { x: R_X[k], y: FEET, s: R_S, scarf: SCARVES[k], eyes: 'open', look: [0, -1], armL: 15, armR: 15, mouth: 'smile', hold: null };
  if (f > 30 && (f + 23 * k) % 97 < 3) q.eyes = 'closed';
  // the opening: the red raccoon scratches his head at the plaque; the others hold an unlit lantern
  if (f < T.IVY.idea) {
    if (k === 0) { q.armR = 150 + 12 * Math.sin(f * 0.6); q.armL = 20; q.brow = 1; q.headTilt = 8; q.look = [0.6, -1]; q.mouth = 'o'; }
    else { q.armL = 35; q.hold = 'lantern'; q.look = [k === 1 ? 0 : -0.3, -1]; q.brow = 1; }
    if (f >= 96 && f < 122) { q.armL = q.armR = 70; q.look = [k === 0 ? 1 : -1, 0]; q.mouth = 'o'; } // a shrug: "what's IV?"
  }
  if (k === 0) Object.assign(q, ivyGag(q, f));
  if (k === 1) Object.assign(q, sixGag(q, f));
  if (k === 2 && f >= T.IVY.idea && f < 306) { q.armL = 35; q.hold = 'lantern'; q.look = [-1, -0.5]; if (f >= T.SIX.snap && f < T.SIX.snap + 20) { q.eyes = 'squint'; q.armL = q.armR = 150; q.hold = null; } }
  if (k === 1 && f >= T.IVY.laugh[0] && f < T.IVY.laugh[1]) { q.eyes = 'happy'; q.mouth = 'open'; q.hop = 5 * Math.abs(Math.sin(f * 0.5)); q.armL = 35; q.hold = 'lantern'; q.look = [-1, 0]; }
  // the proof: everyone watches the card
  if (f >= 306 && f < T.LOAD_CUT) {
    q.look = [(540 - R_X[k]) / 400, -1]; q.armL = q.armR = 15; q.hold = null; q.brow = 0; q.eyes = q.eyes === 'closed' ? 'closed' : 'open'; q.mouth = 'smile';
    if (k === 1 && f < 330) { q.eyes = 'dizzy'; q.spin = f * 0.5; }
    const c = T.COUNT.findIndex((t) => f >= t && f < t + 10);
    if (c >= 0) q.hop = 6 * Math.sin(Math.PI * (f - T.COUNT[c]) / 10);
    if (f >= T.FOUR_TAG) { q.eyes = 'happy'; q.mouth = 'open'; q.armL = q.armR = 140; }
    if (k === 1 && f >= T.TAKE + 18) { q.hold = 'lantern-hug'; q.armL = q.armR = 60; q.eyes = 'happy'; q.mouth = 'grin'; }
  }
  // loading: four tosses each, then a cheer
  if (f >= T.LOAD_CUT && f < T.BOARD[0]) {
    q.look = [0, -1]; q.brow = 0; q.mouth = 'smile';
    const h = T.HANG[k];
    if (f >= h - 12 && f < h + 16) { const j = Math.floor((f - h + 12) / 5) % 2; q.armR = j ? 160 : 60; q.armL = j ? 60 : 160; q.mouth = 'open'; }
    if (f >= h + 16) { q.eyes = 'happy'; q.mouth = 'open'; q.armL = q.armR = 150; q.hop = 7 * Math.abs(Math.sin((f - h) * 0.3)); }
  }
  // all aboard: a hop up into the carriage
  if (f >= T.BOARD[0]) {
    const t0 = T.BOARD[0] + 5 * k, t1 = t0 + 12;
    const u = prog(t0, t1, f);
    const p = arcPt([R_X[k], FEET], [winX(k, 1), WIN_Y[1] + 40], E.inOutSine(u), 160);
    q.x = p[0]; q.y = p[1]; q.s = R_S * lerp(1, 0.5, u); q.armL = q.armR = 160; q.eyes = 'happy'; q.mouth = 'open';
    if (f >= t1) q.gone = true;
  }
  if (k === 0) q.ivy = f >= T.IVY.burst + 4 ? 1 : 0;
  return q;
}
function ivyGag(q, f) {
  const I = T.IVY, o = {};
  if (f < I.idea || f >= 306) return o;
  o.brow = 0; o.headTilt = 0;
  if (f < I.run[0]) { o.eyes = 'wide'; o.mouth = 'grin'; o.armR = 120; o.armL = 15; o.look = [0, -1]; }
  else if (f < I.run[1]) { const u = prog(I.run[0], I.run[1], f); o.x = lerp(R_X[0], PLANTER[0] + 20, u); o.hop = 10 * Math.abs(Math.sin(f * 0.7)); o.lean = -10; o.armL = 60; o.armR = 60; o.look = [-1, 0]; o.mouth = 'grin'; }
  else if (f < I.back[0]) { o.x = PLANTER[0] + 20; o.lean = 12 * Math.sin(f * 0.9); o.armL = o.armR = 120; o.look = [-1, -0.5]; o.mouth = 'open'; }
  else if (f < I.back[1]) { const u = prog(I.back[0], I.back[1], f); o.x = lerp(PLANTER[0] + 20, R_X[0], u); o.hop = 10 * Math.abs(Math.sin(f * 0.7)); o.armL = o.armR = 165; o.hold = 'ivy'; o.look = [1, 0]; o.mouth = 'grin'; }
  else if (f < I.burst) { o.armL = o.armR = 172; o.look = [0, -1]; o.mouth = 'open'; o.hop = 14 * Math.sin(Math.PI * prog(I.stuff[0], I.burst, f)); }
  else if (f < I.laugh[1] + 2) { o.eyes = f < I.burst + 8 ? 'wide' : 'squint'; o.mouth = 'grin'; o.armL = 20; o.armR = 150 + 10 * Math.sin(f * 0.6); o.look = [0, -1]; o.headTilt = -8; }
  else { o.look = [0.5, -1]; o.mouth = 'smile'; }
  return o;
}
function sixGag(q, f) {
  const S = T.SIX, o = {};
  if (f < S.think[0] || f >= 306) return o;
  o.brow = 0; o.look = [0, -1];
  if (f < S.hang[0] - 10) { o.eyes = f >= S.swap[1] ? 'wide' : 'open'; o.mouth = f >= S.swap[1] ? 'grin' : 'o'; o.armR = 130; o.armL = 15; o.headTilt = f < S.swap[0] ? 10 : 0; }
  else if (f < S.snap) { const j = Math.floor((f - S.hang[0] + 10) / 5) % 2; o.armR = j ? 165 : 70; o.armL = j ? 70 : 165; o.mouth = 'open'; o.eyes = 'happy'; }
  else if (f < S.bonk) { o.eyes = 'wide'; o.mouth = 'o'; o.armL = o.armR = 100; }
  else { o.eyes = 'dizzy'; o.spin = f * 0.5; o.mouth = 'o'; o.armL = o.armR = 25; o.lean = 6 * Math.sin(f * 0.4); }
  return o;
}
function drawRaccoons(ctx, f, hide = []) {
  for (let k = 0; k < 3; k++) {
    if (hide.includes(k)) continue;
    const q = raccoonState(k, f);
    if (q.gone) continue;
    drawRaccoon(ctx, q);
    if (q.hold === 'lantern') { const [px, py] = pawTip(q, -1); drawLantern(ctx, px, py - 6, 0.85, { col: LANTERN_LIT[k], lit: 0, rot: 0.1 * Math.sin(f * 0.1 + k) }); }
    if (q.hold === 'lantern-hug') drawLantern(ctx, q.x, q.y - (q.hop || 0) - 74 * R_S, 0.8, { col: LANTERN_LIT[1], lit: 1, rot: 0.06 * Math.sin(f * 0.2) });
    if (q.hold === 'ivy') { const [px, py] = pawTip(q, 1); drawIvyBunch(ctx, (px + pawTip(q, -1)[0]) / 2, py - 10, 0.85, 7300, 20); }
    // the light-bulb moment
    if (k === 0 && f >= T.IVY.idea && f < T.IVY.run[0] + 2) {
      const s = E.outBack(prog(T.IVY.idea, T.IVY.idea + 6, f));
      const [hx, hy] = headTopR(q);
      ctx.save(); ctx.translate(hx + 30, hy - 40); ctx.scale(s, s);
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 40); g.addColorStop(0, 'rgba(255,240,150,0.9)'); g.addColorStop(1, 'rgba(255,240,150,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
      piece(ctx, cutCircle(0, 0, 16, 18, 7400, 0.4, 20), '#FFE680', { margin: 2.5, grainA: 0.03 });
      ctx.fillStyle = '#B8B6C8'; ctx.fillRect(-7, 16, 14, 10);
      ctx.restore();
    }
    // dizzy stars after the bonk
    if (k === 1 && f >= T.SIX.bonk && f < 330) {
      const [hx, hy] = headTopR(q);
      for (let i = 0; i < 3; i++) { const a = f * 0.25 + (i * Math.PI * 2) / 3; starShape(ctx, hx + 34 * Math.cos(a), hy - 4 + 10 * Math.sin(a), 9, C.yellow, a); }
    }
  }
}

// ------------------------------------------------------------------ props on the platform
function drawCrate(ctx, k, f) {
  const [x, y] = CRATE(k);
  // lanterns poking out (unlit); they leave the crate as they are used
  let left = 4;
  if (f >= T.HANG[k] - 10) left = 4 - Math.min(4, Math.floor((f - T.HANG[k] + 10) / 5) + 1);
  if (k === 1 && f >= T.SIX.hang[0] - 10 && f < T.LOAD_CUT) left = 0;
  for (let j = 0; j < left; j++) drawLantern(ctx, x - 24 + 16 * j, y - 74 + (j % 2) * 6, 0.7, { col: LANTERN_LIT[k], lit: 0, rot: (j - 1.5) * 0.12 });
  ctx.save(); withShadow(ctx, 6, 0.3, '10,8,40');
  piece(ctx, cutPoly(roundRectPts(x - 38, y - 46, 76, 46, 6), 7500 + k, 0.5, 10), '#B9863F', { margin: 2.5, grainA: 0.1 });
  ctx.restore();
  ctx.strokeStyle = 'rgba(90,55,20,0.6)'; ctx.lineWidth = 2.5;
  for (const yy of [y - 30, y - 14]) { ctx.beginPath(); ctx.moveTo(x - 36, yy); ctx.lineTo(x + 36, yy); ctx.stroke(); }
}
/** the six gag: six lanterns tossed onto carriage 1, then they tumble to the platform when the rail snaps */
const SIX_SPOTS = [0, 1, 2, 3, 0.5, 2.5]; // hook positions (the 5th and 6th squeeze in between)
const SIX_REST = [[360, 1430, 0.5], [404, 1436, -0.9], [470, 1432, 1.4], [520, 1436, -0.4], [560, 1428, 2.0], [430, 1300, 0]]; // where they end up
function drawSixLanterns(ctx, f) {
  const S = T.SIX;
  if (f < S.hang[0] - 10 || f >= T.LOAD_CUT) return;
  const brk = railBreak(f), sag = railSag(f);
  const X0 = CAR[1].x0, X1 = CAR[1].x1;
  for (let i = 0; i < 6; i++) {
    const land = S.hang[i], t0 = land - 10;
    if (f < t0) continue;
    const hx = X0 + 36 + 56 * SIX_SPOTS[i];
    const u = (hx - X0) / (X1 - X0);
    let p, rot = 0, lit = 0;
    if (f < land) { p = lanternToss([R_X[1] - 20, FEET - 140], [hx, HOOK_Y], t0, land, f); rot = (f - t0) * 0.3; }
    else if (f < S.snap) { p = [hx, HOOK_Y + sag * Math.sin(Math.PI * u)]; rot = 0.2 * Math.sin((f - land) * 0.7) * Math.exp(-(f - land) / 10); lit = 0.6; }
    else {
      // slide down the broken rail and fall
      const r = hx - (X0 + 14);
      const top = [X0 + 14 + r * Math.cos(brk), HOOK_Y + r * Math.sin(brk)];
      const t = f - S.snap - 4 - 2 * (5 - i);
      if (t < 0) { p = top; rot = brk; }
      else {
        const [rx, ry, rr] = SIX_REST[i];
        if (i === 5) { // the last one bonks the teal raccoon's head, then rolls off
          const head = [R_X[1], FEET - 150 * R_S - 10];
          if (f < T.SIX.bonk) p = arcPt(top, head, E.inQuad(prog(S.snap + 2, T.SIX.bonk, f)), -20);
          else p = arcPt(head, [600, 1432], E.outQuad(prog(T.SIX.bonk, T.SIX.bonk + 14, f)), 60);
          rot = (f - S.snap) * 0.35;
        } else {
          const v = E.outBounce ? E.outBounce(clamp(t / 14)) : E.outQuad(clamp(t / 14));
          p = [lerp(top[0], rx, clamp(t / 14)), lerp(top[1], ry - 30, v)]; rot = lerp(brk, rr, clamp(t / 14));
        }
      }
    }
    drawLantern(ctx, p[0], p[1], 0.9, { col: LANTERN_LIT[1], lit, rot });
  }
}
function drawFlyingIvy(ctx, f) {
  const I = T.IVY;
  // the armful tossed up at the carriage
  if (f >= I.stuff[0] && f < I.burst) {
    const p = arcPt([R_X[0], FEET - 190], [CAR[0].x0 + 120, ROOF + 40], E.inOutSine(prog(I.stuff[0], I.burst, f)), 60);
    drawIvyBunch(ctx, p[0], p[1], 0.85 + 0.2 * prog(I.stuff[0], I.burst, f), 7300, 20);
  }
  // the burst: leaves fly out and flutter down
  if (f >= I.burst && f < I.burst + 50) {
    const r = rng(7310), t = f - I.burst;
    for (let q = 0; q < 34; q++) {
      const a = -Math.PI * (0.05 + 0.9 * r()), sp = 6 + r() * 9;
      const x = CAR[0].x0 + 120 + Math.cos(a) * sp * t + 6 * Math.sin(t * 0.3 + q);
      const y = ROOF + 40 + Math.sin(a) * sp * t * 0.8 + 0.28 * t * t;
      if (y > FEET) continue;
      drawIvyLeaf(ctx, x, y, 9 + r() * 4, t * 0.2 + q, q % 3 ? '#4FA34A' : '#3C8E3F');
    }
  }
  // the crown falls onto the raccoon's head
  if (f >= I.burst && f < I.burst + 6) {
    const u = prog(I.burst, I.burst + 6, f);
    const q = raccoonState(0, f), [hx, hy] = headTopR(q);
    drawIvyBunch(ctx, hx, lerp(ROOF + 60, hy + 10, u), 0.4, 7320, 10);
  }
}
function drawThought(ctx, f) {
  const S = T.SIX;
  if (f < S.think[0] || f >= S.hang[0] - 10) return;
  const s = E.outBack(prog(S.think[0], S.think[0] + 6, f)) * (1 - prog(S.hang[0] - 14, S.hang[0] - 10, f));
  const q = raccoonState(1, f), [hx, hy] = headTopR(q);
  const bx = hx + 70, by = hy - 92;
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
  withShadow(ctx, 5, 0.3, '10,8,40');
  for (const [dx, dy, r] of [[-56, 70, 7], [-44, 50, 11]]) piece(ctx, cutCircle(dx, dy, r, r, 7600 + r, 0.3, 14), '#FFFDF8', { margin: 0, grainA: 0.03 });
  piece(ctx, cutCircle(0, 0, 76, 52, 7610, 1.4, 30), '#FFFDF8', { margin: 0, grainA: 0.04, edge: 'rgba(57,12,214,0.35)' });
  noShadow(ctx);
  // the letters swap places: I V  ->  V I
  const u = E.inOutSine(prog(S.swap[0], S.swap[1], f));
  const iX = lerp(-22, 26, u), vX = lerp(14, -16, u);
  const iY = -26 * Math.sin(Math.PI * u);
  bigLetter(ctx, 'V', vX, 4, 58, C.deep);
  bigLetter(ctx, 'I', iX, 4 + iY, 58, '#FF4D5E');
  ctx.restore();
}

// ------------------------------------------------------------------ the proof card (S5) and the payoff cards (S8)
function cardBase(ctx, cx, cy, w, h, s, seed) {
  ctx.save(); ctx.translate(cx, cy + h / 2); ctx.scale(s, s); ctx.translate(0, -h / 2);
  withShadow(ctx, 14, 0.4, '10,8,40');
  piece(ctx, cutPoly(roundRectPts(-w / 2, -h / 2, w, h, 30), seed, 1.2, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
  noShadow(ctx);
  ctx.fillStyle = C.violet; ctx.fillRect(-w / 2 + 20, -h / 2 + 18, 10, h - 36);
}
function ghostSlot(ctx, x, y, s, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(57,12,214,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(x, y + 30 * s, 19 * s, 21 * s, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}
function drawProofCard(ctx, f) {
  if (f < T.CARD_IN[0] || f >= T.LOAD_CUT) return;
  const s = E.outBack(prog(T.CARD_IN[0], T.CARD_IN[1], f));
  cardBase(ctx, CARD.x, CARD.y, CARD.w, CARD.h, s, 7700);
  ctx.translate(-CARD.x, -CARD.y); // card-local -> world
  // V (and the I once it has hopped in)
  const vPulse = pulse(f, T.VO.v07 + 4, 20);
  bigLetter(ctx, 'V', V_X, LET_Y, 230, C.deep, 0, 1 + 0.08 * vPulse);
  if (f >= T.I_HOP[0]) {
    const u = prog(T.I_HOP[0], T.I_HOP[1], f);
    const p = arcPt([150, 980], [I_X, LET_Y], E.inOutSine(u), 220);
    const land = pulse(f, T.I_HOP[1], 10);
    const kick = f >= T.TAKE - 6 && f < T.TAKE + 10 ? Math.sin(Math.PI * prog(T.TAKE - 6, T.TAKE + 10, f)) : 0;
    bigLetter(ctx, 'I', p[0], p[1], 230, '#FF4D5E', u < 1 ? (1 - u) * -6.3 : -0.35 * kick, 1, 1 - 0.18 * land);
  }
  // five lanterns pop in under the letters; the fifth is taken away; then 1, 2, 3, 4 glow in turn
  for (let i = 0; i < 5; i++) {
    const t = T.FIVE[i];
    if (f < t) continue;
    const ps = E.outBack(prog(t, t + 6, f));
    if (i === 4 && f >= T.TAKE) { ghostSlot(ctx, FIVE_X(i), CARD_HOOK, 1, prog(T.TAKE, T.TAKE + 8, f)); continue; }
    const ci = T.COUNT[i] ?? 1e9;
    const g = i < 4 ? pulse(f, ci, 16) : 0;
    drawLantern(ctx, FIVE_X(i), CARD_HOOK - 6 * g, ps * (1 + 0.15 * g), { col: LANTERN_LIT[i % 3], lit: 1, glow: g });
    if (i < 4 && f >= ci) badge(ctx, FIVE_X(i), CARD_HOOK + 92, 18, String(i + 1), E.outBack(prog(ci, ci + 6, f)), C.purple);
  }
  // "IV is four!": a big 4 badge beside the letters
  if (f >= T.FOUR_TAG) badge(ctx, 762, LET_Y - 10, 50, '4', E.outBack(prog(T.FOUR_TAG, T.FOUR_TAG + 8, f)), C.violet);
  ctx.restore();
  // the fifth lantern flies off to the teal raccoon (who got bonked)
  if (f >= T.TAKE && f < T.TAKE + 18) {
    const p = arcPt([FIVE_X(4), CARD_HOOK], [R_X[1], FEET - 100], E.inOutSine(prog(T.TAKE, T.TAKE + 18, f)), 120);
    drawLantern(ctx, p[0], p[1], 1, { col: LANTERN_LIT[1], lit: 1, rot: (f - T.TAKE) * 0.4 });
  }
}
function drawPayoffCards(ctx, f) {
  if (f < T.CARD_IV || f >= T.PAGE_TURN[1]) return;
  const LX = (x) => x - 92; // the first lantern; then every 72 px
  const LS = 1.12;
  // IV: I before V, one less — four lanterns (the fifth floats away and leaves an empty slot)
  {
    const s = E.outBack(prog(T.CARD_IV, T.CARD_IV + 10, f));
    const { x, y } = PAY[0];
    cardBase(ctx, x, y, PAY_W, PAY_H, s, 7800);
    ctx.translate(-x, -y);
    bigLetter(ctx, 'I', x - 292, y + 6, 150, '#FF4D5E');
    bigLetter(ctx, 'V', x - 200, y + 6, 150, C.deep);
    for (let i = 0; i < 5; i++) {
      const lx = LX(x) + 72 * i;
      if (i === 4) {
        const u = prog(T.IV_LESS, T.IV_LESS + 10, f);
        if (u < 1) drawLantern(ctx, lx, y - 40 - 70 * u, LS * (1 - 0.6 * u), { col: LANTERN_LIT[i % 3], lit: 1 - u });
        ghostSlot(ctx, lx, y - 40, LS, u);
        continue;
      }
      drawLantern(ctx, lx, y - 40, LS, { col: LANTERN_LIT[i % 3], lit: 1, glow: pulse(f, T.IV_TAG + 2 * i, 14) });
    }
    if (f >= T.IV_TAG) badge(ctx, x + 352, y, 38, '4', E.outBack(prog(T.IV_TAG, T.IV_TAG + 8, f)), C.violet);
    ctx.restore();
  }
  // VI: I after V, one more — the sixth lantern pops in
  if (f >= T.CARD_VI) {
    const s = E.outBack(prog(T.CARD_VI, T.CARD_VI + 10, f));
    const { x, y } = PAY[1];
    cardBase(ctx, x, y, PAY_W, PAY_H, s, 7810);
    ctx.translate(-x, -y);
    bigLetter(ctx, 'V', x - 286, y + 6, 150, C.deep);
    bigLetter(ctx, 'I', x - 194, y + 6, 150, '#22B573', 0, 1 + 0.12 * pulse(f, T.VI_MORE - 4, 14));
    for (let i = 0; i < 6; i++) {
      const lx = LX(x) + 72 * i;
      if (i === 5) {
        if (f < T.VI_MORE) { ghostSlot(ctx, lx, y - 40, LS, 0.8); continue; }
        drawLantern(ctx, lx, y - 40, LS * E.outBack(prog(T.VI_MORE, T.VI_MORE + 8, f)), { col: LANTERN_LIT[i % 3], lit: 1, glow: pulse(f, T.VI_MORE, 16) });
        continue;
      }
      drawLantern(ctx, lx, y - 40, LS, { col: LANTERN_LIT[i % 3], lit: 1, glow: pulse(f, T.VI_TAG + 2 * i, 14) });
    }
    if (f >= T.VI_TAG) badge(ctx, x + 352, y, 38, '6', E.outBack(prog(T.VI_TAG, T.VI_TAG + 8, f)), C.violet);
    ctx.restore();
  }
}
function drawConfetti(ctx, f) {
  if (f < T.CHEER[0]) return;
  const r = rng(7901);
  const cols = [...LANTERN_LIT, C.lilac, '#FFFFFF'];
  for (let k = 0; k < 44; k++) {
    const x0 = 50 + r() * 980, sp = 3 + r() * 4, ph = r() * 6.28, d0 = r() * 40;
    const t = f - T.CHEER[0] - d0;
    if (t < 0) continue;
    const y = BOOK.y - 20 + t * sp;
    if (y > BOOK.bot + 20) continue;
    const x = x0 + 24 * Math.sin(t * 0.12 + ph);
    const onCard = PAY.some((p) => Math.abs(x - p.x) < PAY_W / 2 + 10 && Math.abs(y - p.y) < PAY_H / 2 + 10);
    if (onCard) continue; // never over the IV / VI cards
    starShape(ctx, x, y, 8 + (k % 3) * 2, cols[k % cols.length], t * 0.1 + ph);
  }
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.CHEER[0] && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f) {
  const cover = f < 54;
  const hideA = HIDE && cover && CAND === 'A'; // the cover subject: the red raccoon and his IV plaque (A)
  const hideB = HIDE && cover && CAND === 'B'; // the dark train and the three raccoons (B)
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  ctx.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
  const dx = trainDX(f);
  if (!hideB && dx < 1100) {
    drawSteam(ctx, f, dx);
    for (let k = 0; k < 3; k++) drawCarriage(ctx, k, f, dx, hideA && k === 0);
    drawEngine(ctx, f, dx);
  }
  if (!hideB) for (let k = 0; k < 3; k++) {
    const t4 = T.HANG[k] + 18;
    if (f < t4 || f >= T.ROLL + 8) continue;
    const s = E.outBack(prog(t4, t4 + 8, f)) * (1 - prog(T.ROLL, T.ROLL + 8, f));
    const cx = (CAR[k].x0 + CAR[k].x1) / 2 + dx;
    const gl = ctx.createRadialGradient(cx, 930, 10, cx, 930, 90); gl.addColorStop(0, `rgba(${SCARF_RGB[k]},${0.45 * s})`); gl.addColorStop(1, `rgba(${SCARF_RGB[k]},0)`);
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, 930, 90, 0, Math.PI * 2); ctx.fill();
    badge(ctx, cx, 930 - 6 * pulse(f, t4 + 8, 16), 44, '4', s, SCARVES[k]);
  }
  ctx.drawImage(platformArt(), 0, 0, W, BOOK.bot + 4);
  if (f < T.BOARD[1] + 20) for (let k = 0; k < 3; k++) drawCrate(ctx, k, f);
  else for (let k = 0; k < 3; k++) drawCrate(ctx, k, 1e9);
  if (!hideB) drawRaccoons(ctx, f, hideA ? [0] : []);
  drawSixLanterns(ctx, f);
  drawFlyingIvy(ctx, f);
  // the four lanterns of each carriage tossed up from the raccoons' paws in the loading scene
  for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) {
    const land = T.HANG[k] + 5 * j, t0 = land - 10;
    if (f < t0 || f >= land) continue;
    const p = lanternToss([R_X[k] + (j % 2 ? 26 : -26), FEET - 150], [hookX(k, j), HOOK_Y], t0, land, f);
    drawLantern(ctx, p[0], p[1], 0.9, { col: LANTERN_LIT[k], lit: 0.3, rot: (f - t0) * 0.35 });
  }
  drawThought(ctx, f);
  drawProofCard(ctx, f);
  drawPayoffCards(ctx, f);
  drawConfetti(ctx, f);
  ctx.restore();
}

// ------------------------------------------------------------------ the night-station page (static, 2×)
const hillY = (x) => 986 - 22 * Math.sin(x / 140 + 0.6) - 8 * Math.sin(x / 47);
let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: night sky, moon and stars, far hills, the lamp post with its ivy planter, the rails
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 8011, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const sky = x.createLinearGradient(0, BOOK.y, 0, 1010);
  sky.addColorStop(0, '#0F1646'); sky.addColorStop(0.55, '#22307A'); sky.addColorStop(1, '#4253A6');
  x.fillStyle = sky; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  const r = rng(8012);
  for (let k = 0; k < 60; k++) { const sx = BOOK.x + r() * BOOK.w, sy = BOOK.y + 20 + r() * 480; if (Math.hypot(sx - 880, sy - 560) < 80) continue; sparkle(x, sx, sy, 2.5 + r() * 5, k % 5 ? 'rgba(255,250,220,0.85)' : 'rgba(249,227,14,0.9)'); }
  // the moon
  const mg = x.createRadialGradient(880, 560, 40, 880, 560, 150); mg.addColorStop(0, 'rgba(255,245,200,0.35)'); mg.addColorStop(1, 'rgba(255,245,200,0)');
  x.fillStyle = mg; x.beginPath(); x.arc(880, 560, 150, 0, Math.PI * 2); x.fill();
  x.save(); withShadow(x, 6, 0.25, '10,8,40');
  piece(x, cutCircle(880, 560, 54, 54, 8013, 0.8, 40), '#FFF4C8', { margin: 3, grainA: 0.06 });
  x.restore();
  x.fillStyle = 'rgba(220,200,140,0.45)'; for (const [mx, my, mr] of [[862, 545, 10], [898, 576, 13], [890, 540, 6]]) { x.beginPath(); x.arc(mx, my, mr, 0, Math.PI * 2); x.fill(); }
  // far hills (a pale rim along the front ridge)
  const hill = (fy, col, seed, amp) => {
    const hp = [[BOOK.x - 10, 1260]];
    for (let xx = BOOK.x - 10; xx <= BOOK.x + BOOK.w + 10; xx += 16) hp.push([xx, fy(xx)]);
    hp.push([BOOK.x + BOOK.w + 10, 1260]);
    x.save(); withShadow(x, 8, 0.2, '10,8,40'); piece(x, cutPoly(hp, seed, 1, 16), col, { margin: 0, grainA: 0.06 }); x.restore();
  };
  hill((xx) => 930 - 40 * Math.sin(xx / 210 + 1.7), '#1E2A66', 8014);
  hill(hillY, '#2A3A84', 8015);
  x.strokeStyle = 'rgba(200,210,255,0.35)'; x.lineWidth = 2; x.beginPath(); for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 8) (xx === BOOK.x ? x.moveTo(xx, hillY(xx) - 2) : x.lineTo(xx, hillY(xx) - 2)); x.stroke();
  // little lit cottages on the far hills
  for (const hx of [220, 610, 960]) { const hy = hillY(hx); x.fillStyle = '#1A2252'; x.fillRect(hx - 10, hy - 4, 20, 16); x.fillStyle = '#FFD36B'; x.fillRect(hx - 4, hy + 1, 7, 6); }
  // the ground behind the track and the ballast
  x.fillStyle = '#1C2458'; x.fillRect(BOOK.x, 1010, BOOK.w, RAIL_Y - 1010 + 10);
  x.fillStyle = '#3A3560'; x.fillRect(BOOK.x, RAIL_Y, BOOK.w, PLAT_Y - RAIL_Y);
  x.fillStyle = '#5E6690'; for (let xx = BOOK.x + 10; xx < BOOK.x + BOOK.w; xx += 34) x.fillRect(xx, RAIL_Y + 2, 20, 6);
  x.fillStyle = '#B7C0E0'; x.fillRect(BOOK.x, RAIL_Y - 1, BOOK.w, 4);
  // the station lamp post on the left, with the ivy planter at its foot (ivy climbs the post)
  x.save(); withShadow(x, 6, 0.3, '10,8,40');
  piece(x, cutPoly(roundRectPts(48, 930, 12, PLANTER[1] - 930, 5), 8016, 0.3, 10), '#2B2540', { margin: 2.5, grainA: 0.05 });
  x.restore();
  const lg = x.createRadialGradient(54, 920, 6, 54, 920, 110); lg.addColorStop(0, 'rgba(255,220,130,0.7)'); lg.addColorStop(1, 'rgba(255,220,130,0)');
  x.fillStyle = lg; x.beginPath(); x.arc(54, 920, 110, 0, Math.PI * 2); x.fill();
  piece(x, cutPoly([[38, 900], [70, 900], [64, 938], [44, 938]], 8017, 0.3, 8), '#FFE79A', { margin: 2.5, grainA: 0.04 });
  piece(x, cutPoly([[34, 894], [74, 894], [54, 876]], 8018, 0.3, 8), '#2B2540', { margin: 2, grainA: 0.03 });
  x.strokeStyle = '#2F7A34'; x.lineWidth = 3;
  x.beginPath(); for (let yy = PLANTER[1]; yy > 1010; yy -= 6) x.lineTo(54 + 9 * Math.sin(yy * 0.05), yy); x.stroke();
  for (let yy = PLANTER[1] - 20; yy > 1020; yy -= 22) drawIvyLeaf(x, 54 + 11 * Math.sin(yy * 0.05) + (yy % 44 ? 9 : -9), yy, 9, yy % 44 ? 0.8 : -0.8, '#4FA34A');
  x.restore();
  PAGEPRINT = c;
  return c;
}
let PLATFORM = null;
function platformArt() {
  // the platform in front of the train, the ivy planter (static, 2×)
  if (PLATFORM) return PLATFORM;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 8011, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  x.save(); withShadow(x, 10, 0.35, '10,8,40');
  const pg = x.createLinearGradient(0, PLAT_Y, 0, BOOK.bot);
  pg.addColorStop(0, '#6E5F99'); pg.addColorStop(1, '#4F4380');
  piece(x, cutPoly([[BOOK.x - 10, PLAT_Y], [BOOK.x + BOOK.w + 10, PLAT_Y], [BOOK.x + BOOK.w + 10, BOOK.bot + 10], [BOOK.x - 10, BOOK.bot + 10]], 8020, 0.8, 18), pg, { margin: 0, grainA: 0.08 });
  x.restore();
  x.fillStyle = '#8D7FBE'; x.fillRect(BOOK.x, PLAT_Y, BOOK.w, 10);
  x.fillStyle = '#F2CB61'; x.fillRect(BOOK.x, PLAT_Y + 22, BOOK.w, 6); // the yellow line
  x.strokeStyle = 'rgba(30,20,70,0.25)'; x.lineWidth = 2;
  for (let yy = PLAT_Y + 60; yy < BOOK.bot; yy += 48) { x.beginPath(); x.moveTo(BOOK.x, yy); x.lineTo(BOOK.x + BOOK.w, yy); x.stroke(); }
  const r = rng(8021);
  for (let yy = PLAT_Y + 60, row = 0; yy < BOOK.bot; yy += 48, row++) for (let xx = BOOK.x + (row % 2) * 60; xx < BOOK.x + BOOK.w; xx += 120) { x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 48); x.stroke(); }
  // light pools from the lamp
  const lp = x.createRadialGradient(80, 1330, 10, 80, 1330, 220); lp.addColorStop(0, 'rgba(255,220,130,0.22)'); lp.addColorStop(1, 'rgba(255,220,130,0)');
  x.fillStyle = lp; x.fillRect(BOOK.x, PLAT_Y, 320, BOOK.bot - PLAT_Y);
  // the ivy planter
  x.save(); withShadow(x, 6, 0.3, '10,8,40');
  piece(x, cutPoly(roundRectPts(PLANTER[0] - 44, PLANTER[1] - 4, 88, 50, 8), 8022, 0.5, 10), '#B9863F', { margin: 2.5, grainA: 0.1 });
  x.restore();
  drawIvyBunch(x, PLANTER[0], PLANTER[1] - 14, 0.75, 8023, 18);
  for (let k = 0; k < 4; k++) drawIvyLeaf(x, PLANTER[0] - 40 + k * 26, PLANTER[1] + 40 + (k % 2) * 8, 9, 2.6 + k * 0.3, '#4FA34A');
  for (let k = 0; k < 12; k++) sparkle(x, BOOK.x + r() * BOOK.w, PLAT_Y + 60 + r() * 200, 2 + r() * 3, 'rgba(255,240,200,0.5)');
  applyGrain(x, BOOK.x, PLAT_Y, BOOK.w, BOOK.bot - PLAT_Y, 0.05);
  x.restore();
  PLATFORM = c;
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
  x.fillStyle = 'rgba(52,62,150,0.92)'; x.fillRect(820, 260, 360, 520); // the window shows the night outside
  for (let k = 0; k < 10; k++) { x.fillStyle = 'rgba(255,240,190,0.9)'; x.beginPath(); x.arc(840 + r() * 320, 280 + r() * 480, 10, 0, Math.PI * 2); x.fill(); }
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
const HEADLINES = { A: ["WHAT'S", 'IV?'], B: ['NO', 'LIGHTS!'] };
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
  const line = (t, y, col) => { x.save(); x.font = `700 ${size}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = '#FFFFFF'; spacedText(x, t, w / 2 + 12, y, size, 'stroke'); x.fillStyle = col; spacedText(x, t, w / 2 + 12, y, size); x.restore(); };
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
  // out-of-focus lantern glows and paper stars at the bottom (closest depth layer)
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  for (const [mx, my, rr, col] of [[40, 1900, 120, '255,190,110'], [1050, 1930, 130, '255,120,110'], [180, 1990, 90, '120,230,210']]) { const g = x.createRadialGradient(mx, my, 0, mx, my, rr); g.addColorStop(0, `rgba(${col},0.85)`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.beginPath(); x.arc(mx, my, rr, 0, Math.PI * 2); x.fill(); }
  for (const [fx, fy, fr, col] of [[70, 1800, 30, '#F9E30E'], [990, 1770, 26, '#FFFFFF'], [150, 1880, 18, '#D198FA']]) starShape(x, fx, fy, fr, col);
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
