// "Along, Then Up!" (coordinates in the first quadrant) — Pop-up Counting Storybook (english-39). Entertainment first: on a
// moonlit night a little owl sits lost at the corner of a big wooden nest-box frame — 20 dark nest boxes, numbers 0–5
// along the bottom and 1–4 up the side. Her home is at (4, 3). She flies UP 4 and ALONG 3 and knocks at a grumpy
// squirrel's box — wrong house! — acorn, bonk, tumble. Four mice sew three stars each on a big kite (four groups of
// three, one panel per mouse) and fly it for her: from the corner ALONG 1, 2, 3, 4, then UP 1, 2, 3, with the owl one
// step behind. The box at (4, 3) lights up, Mum pops out — a big hug. Payoff: the gold path and the card (4, 3): "The
// first number goes along. The second goes up!" Beat-synced cuts (100 bpm).
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A the lost, teary owl at the corner of the dark frame: "WHICH HOUSE?";
// THUMB_CAND=B the grumpy squirrel leaning out of the wrong box, acorn raised: "WRONG HOUSE!"); the winner is the default
// (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawOwl, drawNestBox, drawSquirrel, drawAcorn, drawMouse, drawKite, drawStar, kitePanelStar, MICE, KITE_BOT } from './owl.mjs';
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
// the nest-box frame is the coordinate grid: column i (along) at GX(i), row j (up) at GY(j); the origin is its corner
const GX = (i) => 230 + 145 * i;
const GY = (j) => 1250 - 150 * j;
const PLAQUE_X = 160; // the "up" numbers 1–4 hang on the left of the side post
const STUMP = { top: 1336, bot: 1402, w: 64, labelY: 1371 }; // the "along" numbers 0–5 are painted on tree stumps
const FEET = 1462; // the meadow line where the mice and the owl stand
const OWL_S = 1.0, MUM_S = 1.25;
const OWL_UP = 58 * OWL_S; // body centre above the feet
const PERCH = [GX(0), GY(0) - OWL_UP]; // perched on the corner of the frame (the origin)
const SIT = [330, FEET - OWL_UP]; // where she lands after the tumble
const KNOCK = [GX(3) - 100, GY(4)]; // hovering beside the squirrel's box
const HOVER_HOME = [742, 772];
const HUG_AT = [788, 728];
const MUM_AT = [815, 700];
const KITE_SEW = { x: 560, y: 1290, s: 0.8 }; // the kite propped up on the meadow while the mice sew
const KITE_FLY_S = 0.48;
const KITE_PARK = [958, 540];
const MOON = [118, 516, 44];
const SQ_S = 1.1; // the squirrel leaning out of its hole
const HOME_PT = [GX(T.HOME[0]), GY(T.HOME[1])];
const WRONG_PT = [GX(T.WRONG[0]), GY(T.WRONG[1])];
const NEIGHBOURS = [[1, 3, 0], [5, 2, 21], [2, 1, 43]]; // sleepy eyes blinking in these holes [i, j, phase]
const MOUSE_HOME = [[440, 1], [680, -1], [485, 1], [635, -1]]; // pink, orange, teal, purple (= kite panels 0–3)
const GOLD = '#FFD84A', ALONG_COL = '#FF8A1E', UP_COL = '#13BFAE', WRONG_COL = '#FF6F91';

/** the correct path: s = 0 … 4 along the bottom, then 4 … 7 up column 4 (s < 0 = left of the corner) */
const pathPt = (s) => (s <= 4 ? [GX(0) + 145 * s, GY(0)] : [GX(4), GY(0) - 150 * (s - 4)]);
/** the owl's wrong path: up the side post 0 … 4, then along the top row 4 … 7 */
const wrongPt = (s) => (s <= 4 ? [GX(0), GY(0) - 150 * s] : [GX(0) + 145 * (s - 4), GY(4)]);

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
const lerpPt = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const COVER_B = 222; // candidate B's frame 0 shows the squirrel leaning out of the wrong box, acorn raised
const sf = (f) => (CAND === 'B' && f < 54 ? COVER_B : f);

// the kite's progress along the path (0 = the corner, 4 = four along, 7 = four along and three up)
function kiteS(f) {
  let s = 0;
  for (const t of T.ALONG) s += E.inOutSine(prog(t + T.STEP[0], t + T.STEP[1], f));
  for (const t of T.UP) s += E.inOutSine(prog(t + T.STEP[0], t + T.STEP[1], f));
  return s;
}
// the owl's wrong flight: up 4 (one row per wing-beat), then along 3
function wrongS(f) {
  let s = 0;
  for (let k = 0; k < 4; k++) s += E.inOutSine(prog(T.MISTAKE.up[0] + 9 * k, T.MISTAKE.up[0] + 9 * k + 6, f));
  for (let k = 0; k < 3; k++) s += E.inOutSine(prog(T.MISTAKE.along[0] + 8 * k, T.MISTAKE.along[0] + 8 * k + 6, f));
  return s;
}

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 1.7, fx: 628, fy: 700 }; // candidate B: the squirrel at the wrong box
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

// ------------------------------------------------------------------ number discs (the axes)
function numberDisc(ctx, x, y, n, o = {}) {
  const { r = 24, fill = '#FFF6E6', ink = C.ink, ring = '#8A5A36', glow = 0, glowCol = '255,216,74', scale = 1, seed = 0 } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 2.6);
    g.addColorStop(0, `rgba(${glowCol},${0.8 * glow})`); g.addColorStop(1, `rgba(${glowCol},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 2.6, 0, Math.PI * 2); ctx.fill();
  }
  piece(ctx, cutCircle(0, 0, r + 4, r + 4, 4100 + seed, 0.6, 26), ring, { margin: 2, grainA: 0.06, edge: 'rgba(40,20,8,0.4)' });
  piece(ctx, cutCircle(0, 0, r, r, 4150 + seed, 0.5, 26), fill, { margin: 0, grainA: 0.04, edge: null });
  label(ctx, String(n), 0, 2, Math.round(r * 1.55), { fill: ink });
  ctx.restore();
}
const stumpLabel = (i) => [GX(i), STUMP.labelY];
const plaquePt = (j) => [PLAQUE_X, GY(j)];
// highlight state of the along numbers (stumps 0–5) and the up numbers (plaques 1–4): [pulse 0–1, persist 0–1, colour]
function stumpHi(i, f) {
  let p = 0.55 * pulse(f, 58 + 5 * i, 14), keep = 0, col = '255,216,74';
  if (i >= 1 && i <= 3) { const a = T.MISTAKE.along[0] + 8 * (i - 1) + 6; p = Math.max(p, pulse(f, a, 16)); if (f >= a && f < 252) { col = '255,111,145'; } }
  if (i >= 1 && i <= 4) {
    const a = T.ALONG[i - 1] + T.STEP[1];
    if (f >= a - 2 && f < 684) { p = Math.max(p, pulse(f, a, 18)); keep = 0.55; col = '255,216,74'; }
    const b = T.FIRST + 8 * (i - 1);
    if (f >= b) { p = Math.max(p, pulse(f, b, 16)); keep = 0.7; col = '255,138,30'; }
  }
  return [p, keep, col];
}
function plaqueHi(j, f) {
  let p = 0.55 * pulse(f, 86 + 5 * j, 14), keep = 0, col = '255,216,74';
  const a = T.MISTAKE.up[0] + 9 * (j - 1) + 6;
  p = Math.max(p, pulse(f, a, 16)); if (f >= a - 2 && f < 252 && p > 0) col = '255,111,145';
  if (j <= 3) {
    const u = T.UP[j - 1] + T.STEP[1];
    if (f >= u - 2 && f < 684) { p = Math.max(p, pulse(f, u, 18)); keep = 0.55; col = '255,216,74'; }
    const b = T.SECOND + 8 * (j - 1);
    if (f >= b) { p = Math.max(p, pulse(f, b, 16)); keep = 0.7; col = '19,191,174'; }
  }
  return [p, keep, col];
}
function drawNumberHighlights(ctx, f) {
  for (let i = 0; i <= 5; i++) {
    const [p, keep, col] = stumpHi(i, f);
    if (p <= 0.01 && keep <= 0) continue;
    const [x, y] = stumpLabel(i);
    numberDisc(ctx, x, y, i, { glow: Math.max(p, keep), glowCol: col, scale: 1 + 0.28 * p, seed: i });
  }
  for (let j = 1; j <= 4; j++) {
    const [p, keep, col] = plaqueHi(j, f);
    if (p <= 0.01 && keep <= 0) continue;
    const [x, y] = plaquePt(j);
    numberDisc(ctx, x, y, j, { glow: Math.max(p, keep), glowCol: col, scale: 1 + 0.28 * p, seed: 10 + j });
  }
}
// reading the axes: a line flashes from the point to its number (down to the stump, or across to the plaque)
function drawFlashes(ctx, f) {
  const flash = (x0, y0, x1, y1, t0, col) => {
    const a = 1 - prog(t0, t0 + 22, f);
    if (f < t0 || a <= 0) return;
    const g = E.outCubic(prog(t0, t0 + 6, f));
    ctx.save(); ctx.globalAlpha *= a * 0.8;
    ctx.strokeStyle = `rgba(${col},0.35)`; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, g), lerp(y0, y1, g)); ctx.stroke();
    ctx.strokeStyle = `rgba(${col},0.95)`; ctx.lineWidth = 5; ctx.setLineDash([2, 12]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, g), lerp(y0, y1, g)); ctx.stroke();
    ctx.restore();
  };
  for (let i = 1; i <= 3; i++) flash(GX(i), GY(4) + 30, GX(i), STUMP.top - 4, T.MISTAKE.along[0] + 8 * (i - 1) + 6, '255,111,145');
  for (let j = 1; j <= 3; j++) flash(GX(4) - 52, GY(j), PLAQUE_X + 30, GY(j), T.UP[j - 1] + T.STEP[1], '255,216,74');
}

// ------------------------------------------------------------------ trails
function dotted(ctx, pts, col, width, alpha, glow = 0.35) {
  if (pts.length < 2 || alpha <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const line = () => { ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
  ctx.strokeStyle = col; ctx.globalAlpha *= glow; ctx.lineWidth = width * 3.2; line(); ctx.stroke();
  ctx.globalAlpha /= glow; ctx.lineWidth = width; ctx.setLineDash([0.1, width * 2.1]); line(); ctx.stroke();
  ctx.restore();
}
function pathPts(s0, s1, fn) {
  const pts = [fn(s0)];
  if (s0 < 4 && s1 > 4) pts.push(fn(4));
  pts.push(fn(s1));
  return pts;
}
function drawTrails(ctx, f) {
  // the wrong flight (fades once she has tumbled down)
  if (f >= T.MISTAKE.up[0] && f < 252) {
    const sw = wrongS(f);
    if (sw > 0.02) dotted(ctx, pathPts(0, sw, wrongPt), WRONG_COL, 9, 1 - prog(236, 252, f));
  }
  // the kite's path (gold), kept to the end; in the payoff the along part turns orange, the up part teal
  if (f >= T.ALONG[0] + T.STEP[0]) {
    const s = kiteS(f);
    if (s > 0.02) dotted(ctx, pathPts(0, s, pathPt), GOLD, 10, 1);
  }
}
function drawSweeps(ctx, f) {
  const sweep = (s0, s1, t0, col) => {
    if (f < t0) return;
    const u = E.inOutSine(prog(t0, t0 + 22, f));
    const s = lerp(s0, s1, u);
    const pts = pathPts(s0, s, pathPt);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = col; ctx.globalAlpha = 0.35; ctx.lineWidth = 34;
    ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke();
    ctx.globalAlpha = 1; ctx.lineWidth = 12;
    ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke();
    // arrowhead at the tip
    const a = pts[pts.length - 2], b = pts[pts.length - 1];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1) {
      ctx.translate(b[0], b[1]); ctx.rotate(ang);
      withShadow(ctx, 5, 0.3);
      piece(ctx, [[18, 0], [-14, -20], [-6, 0], [-14, 20]], col, { margin: 2.5, grainA: 0, edge: 'rgba(40,20,8,0.35)' });
    }
    ctx.restore();
  };
  sweep(0, 4, T.FIRST, ALONG_COL);
  sweep(4, 7, T.SECOND, UP_COL);
}

// ------------------------------------------------------------------ characters
function owlState(f) {
  const q = { x: PERCH[0], y: PERCH[1], s: OWL_S, eyes: 'open', look: [0.5, -0.9], flap: -1, tears: 0, rot: 0 };
  const M = T.MISTAKE;
  if (f < 126) {
    if (f < 54) {
      q.eyes = 'teary'; q.tears = 0.55 + 0.25 * Math.sin(f * 0.12); q.look = [0.55, -1];
      q.y -= 7 * pulse(f, 20, 8); // a sniff
      if (f >= 26 && f < 40) q.flap = ((f - 26) / 7) % 1; // a hopeless little flap
    } else {
      q.look = f < 100 ? [0.7, -0.6] : [0.3, -1];
      if (f >= 98 && f < 114) { q.y -= 9 * pulse(f, 98, 16); q.eyes = 'wide'; } // the hoot
      if (f >= 114) { q.eyes = 'open'; q.look = [0, -1]; q.y -= 6 * prog(114, 126, f); }
    }
  } else if (f < 200) {
    const sw = wrongS(f);
    const p = sw < 1 ? lerpPt(PERCH, wrongPt(1), sw) : wrongPt(sw);
    q.x = p[0]; q.y = p[1];
    if (f < M.up[0]) { q.y = PERCH[1] - 6; }
    q.flap = (Math.max(0, f - M.up[0]) / (f < M.along[0] ? 9 : 8)) % 1;
    q.eyes = 'open'; q.look = f < M.up[1] + 4 ? [0.1, -1] : [1, -0.1];
  } else if (f < M.fall[0]) {
    const u = E.inOutSine(prog(200, 206, f));
    q.x = lerp(WRONG_PT[0], KNOCK[0], u); q.y = lerp(WRONG_PT[1], KNOCK[1], u);
    q.flap = (f / 7) % 1; q.look = [1, -0.2];
    q.x += 10 * (pulse(f, M.knock[0], 6) + pulse(f, M.knock[1], 6)); // knock, knock
    q.rot = 0.12 * (pulse(f, M.knock[0], 6) + pulse(f, M.knock[1], 6));
    if (f >= M.squirrel) { q.eyes = 'wide'; q.look = [1, -0.5]; q.x -= 8 * prog(M.squirrel, M.squirrel + 6, f); }
    if (f >= M.bonk) { q.eyes = 'dizzy'; q.y += 6; q.rot = -0.2; }
  } else if (f < 252) {
    const u = prog(M.fall[0], M.fall[1], f);
    const start = [KNOCK[0] - 8, KNOCK[1] + 6];
    q.x = lerp(start[0], SIT[0], E.inOutSine(u)); q.y = lerp(start[1], SIT[1], E.inQuad(u));
    q.rot = -0.2 - Math.PI * 4 * E.inQuad(u); q.eyes = 'dizzy'; q.flap = (f / 4) % 1;
  } else if (f < T.LAUNCH[0]) {
    q.x = SIT[0]; q.y = SIT[1];
    if (f < 252 + 5) { q.y += 10 * pulse(f, 252, 10); }
    if (f < 296) { q.eyes = 'dizzy'; q.rot = 0.08 * Math.sin(f * 0.3); }
    else if (f < T.KITE_GLOW) { q.eyes = 'open'; q.look = [1, -0.3]; }
    else { q.eyes = f < 346 ? 'wide' : 'happy'; q.look = [1, -0.5]; q.y -= 10 * Math.abs(Math.sin((f - T.KITE_GLOW) * 0.2)) * (f < 380 ? 1 : 0); }
  } else if (f < T.ALONG[0] + T.STEP[0]) {
    // up to the corner: she waits one step behind the kite
    const u = E.inOutSine(prog(T.LAUNCH[0], T.LAUNCH[1], f));
    const p = arcPt(SIT, pathPt(-1), u, 90);
    q.x = p[0]; q.y = p[1]; q.flap = (f / 6) % 1; q.eyes = 'happy'; q.look = [1, -0.3];
  } else if (f < T.OWL_GO[0]) {
    // follow the kite: always one step behind it
    const s = Math.min(6, kiteS(f - 3) - 1);
    const p = pathPt(s);
    q.x = p[0]; q.y = p[1] + 4 * Math.sin(f * 0.35); q.flap = (f / 6) % 1;
    q.eyes = 'open'; q.look = s < 3.2 ? [1, -0.2] : [0.2, -1];
    if (f >= T.HOME_LIGHT) { q.eyes = 'wide'; q.look = [0, -1]; }
  } else if (f < 594) {
    const s = 6 + E.inOutSine(prog(T.OWL_GO[0], T.OWL_GO[1], f));
    let p = pathPt(s);
    p = lerpPt(p, HOVER_HOME, E.inOutSine(prog(580, 594, f)));
    q.x = p[0]; q.y = p[1] + 4 * Math.sin(f * 0.35); q.flap = (f / 6) % 1; q.eyes = 'happy'; q.look = [0.6, -0.4];
  } else {
    const u = E.inOutSine(prog(T.HUG, T.HUG + 10, f));
    const p = lerpPt(HOVER_HOME, HUG_AT, u);
    q.x = p[0]; q.y = p[1] + (u < 1 ? 4 * Math.sin(f * 0.35) : 3 * Math.sin(f * 0.12));
    q.flap = u < 1 ? (f / 6) % 1 : -1;
    q.eyes = f < T.MUM ? 'open' : f < T.HUG ? 'wide' : 'happy'; q.look = [1, -0.4];
    if (f >= T.CHEER[0] && f < 810) q.y -= 8 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.2));
  }
  if (q.eyes === 'open' && f % 57 < 3) q.eyes = 'closed';
  return q;
}
function mumState(f) {
  if (f < T.MUM) return null;
  const u = E.outBack(prog(T.MUM, T.MUM + 9, f));
  const q = { x: MUM_AT[0], y: lerp(MUM_AT[1] + 95, MUM_AT[1], u), s: MUM_S, col: '#A0714D', dk: '#734B2E', belly: '#EBD2AE', eyes: f < T.HUG ? 'wide' : 'happy', look: [-0.8, 0.3], flap: -1 };
  q.hug = E.outCubic(prog(T.HUG + 2, T.HUG + 12, f));
  if (f >= T.CHEER[0] && f < 810) q.y -= 5 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.2 + 0.6));
  return q;
}
function squirrelState(f) {
  const M = T.MISTAKE;
  if (f >= M.squirrel && f < 258) {
    return { out: E.outBack(prog(M.squirrel, M.squirrel + 6, f)) * (1 - prog(250, 258, f)), arm: f < M.throw ? prog(M.squirrel, M.throw - 1, f) : 1, mood: 'grumpy' };
  }
  if (f >= 640) return { out: E.outBack(prog(640, 648, f)), arm: 0.55 + 0.35 * Math.sin(f * 0.45), mood: 'smile', acorn: false };
  return null;
}
function drawAcornFlight(ctx, f) {
  const M = T.MISTAKE;
  if (f < M.throw || f >= M.bonk + 14) return;
  const from = [WRONG_PT[0] - 40 * SQ_S, WRONG_PT[1] - 48 * SQ_S], to = [KNOCK[0] + 4, KNOCK[1] - 46];
  if (f < M.bonk) {
    const p = arcPt(from, to, prog(M.throw, M.bonk, f), 46);
    drawAcorn(ctx, p[0], p[1], 1.1, f * 0.9);
  } else {
    const t = f - M.bonk; // bounces off
    drawAcorn(ctx, to[0] - 4 * t, to[1] - 14 * t + 1.6 * t * t, 1.1, f * 0.9);
    // bonk star
    if (t < 6) sparkle(ctx, to[0] + 6, to[1] - 6, 26 * Math.sin((Math.PI * t) / 6), 'rgba(255,240,140,0.95)');
  }
}
function drawDizzy(ctx, f, q) {
  if (f < T.MISTAKE.bonk || f >= 296) return;
  for (let k = 0; k < 3; k++) {
    const a = f * 0.25 + (k * Math.PI * 2) / 3;
    const x = q.x + Math.cos(a) * 46, y = q.y - 74 + Math.sin(a) * 12;
    drawStar(ctx, x, y, 11, '#FFE27A', { margin: 2 });
  }
}
// ------------------------------------------------------------------ the kite
function kiteStars(f) {
  const glow = f >= T.KITE_GLOW ? 0.35 + 0.65 * pulse(f, T.KITE_GLOW, 26) : 0;
  return [0, 1, 2, 3].map((k) => [3, glow, [0, 1, 2].map((j) => E.outBack(prog(T.SEW[k][j], T.SEW[k][j] + 6, f)))]);
}
function kiteState(f) {
  if (f < 252) return null;
  const q = { x: KITE_SEW.x, y: KITE_SEW.y, s: KITE_SEW.s, rot: 0, stars: kiteStars(f), lit: 0, tail: 70, tailSway: 10 * Math.sin(f * 0.15) };
  if (f >= T.KITE_GLOW) q.lit = 0.55 + 0.45 * pulse(f, T.KITE_GLOW, 26);
  if (f < T.LAUNCH[0]) { q.tailEnd = [KITE_SEW.x + 70, FEET - 6]; return q; }
  if (f < T.LAUNCH[1]) {
    const u = E.inOutSine(prog(T.LAUNCH[0], T.LAUNCH[1], f));
    const p = arcPt([KITE_SEW.x, KITE_SEW.y], pathPt(0), u, 170);
    q.x = p[0]; q.y = p[1]; q.s = lerp(KITE_SEW.s, KITE_FLY_S, u); q.rot = -0.35 * Math.sin(Math.PI * u);
    return q;
  }
  q.s = KITE_FLY_S;
  if (f < T.HOME_LIGHT) {
    const p = pathPt(kiteS(f));
    q.x = p[0]; q.y = p[1]; q.rot = 0.05 * Math.sin(f * 0.13);
    // the tail streams back and down-left, clear of the number stumps below the rail
    const b = kiteBottom(q);
    q.tailEnd = [b[0] - 62 + 6 * Math.sin(f * 0.2), b[1] + 16 + 4 * Math.sin(f * 0.17)];
    return q;
  }
  const u = E.inOutSine(prog(T.HOME_LIGHT, T.HOME_LIGHT + 16, f));
  const p = arcPt(HOME_PT, KITE_PARK, u, 40);
  q.x = p[0]; q.y = p[1] + 6 * Math.sin(f * 0.08) * u; q.rot = 0.08 * Math.sin(f * 0.07) * u;
  if (f >= T.CARD) q.lit = Math.max(q.lit, 0.55 + 0.45 * pulse(f, T.CHEER[0], 30));
  return q;
}
const kiteBottom = (q) => [q.x - KITE_BOT * q.s * Math.sin(q.rot), q.y + KITE_BOT * q.s * Math.cos(q.rot)];
function drawMarker(ctx, f, q) {
  // a ring on the exact grid point under the kite's spar crossing
  if (f < T.LAUNCH[1] || f >= T.HOME_LIGHT + 8) return;
  const a = f >= T.HOME_LIGHT ? 1 - prog(T.HOME_LIGHT, T.HOME_LIGHT + 8, f) : 1;
  const p = 1 + 0.15 * Math.sin(f * 0.4);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = 'rgba(255,216,74,0.45)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(q.x, q.y, 30 * p, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#FFF3B0'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(q.x, q.y, 30 * p, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ mice
const SEW_ARM = 125; // the sewing arm angle; the needle tip sits at (43.1, -51.8) × s from the feet (dir +1)
function mouseState(k, f) {
  if (f < 252) return null;
  const [hx, dir0] = MOUSE_HOME[k];
  const q = { x: hx, y: FEET, s: 0.95, dir: dir0, col: MICE[k].col, arm: 25, hop: 0, eyes: 'open', needle: true };
  if (f < T.LAUNCH[0]) {
    const t = T.SEW[k];
    if (f >= t[0] - 8 && f < t[2] + 10) {
      const feetAt = (j) => {
        const [sx, sy] = kitePanelStar(k, j, KITE_SEW.s);
        return [KITE_SEW.x + sx - dir0 * q.s * 43.1, KITE_SEW.y + sy + q.s * 51.8];
      };
      const keys = [[t[0] - 8, [hx, FEET]], [t[0], feetAt(0)], [t[1], feetAt(1)], [t[2], feetAt(2)], [t[2] + 10, [hx, FEET]]];
      let n = 0; while (n < keys.length - 2 && f >= keys[n + 1][0]) n++;
      const [a, pa] = keys[n], [b, pb] = keys[n + 1];
      const u = prog(a, b, f);
      const p = arcPt(pa, pb, n === 0 ? E.outQuad(u) : n === 3 ? E.inQuad(u) : E.inOutSine(u), n === 0 || n === 3 ? 40 : 18);
      q.x = p[0]; q.y = p[1]; q.arm = SEW_ARM; q.eyes = 'happy';
    } else if (f < t[0] - 8) { q.look = 1; q.arm = 25 + 10 * Math.sin(f * 0.2 + k); }
    if (f >= T.KITE_GLOW && f < 344) { q.arm = 165; q.hop = 12 * Math.abs(Math.sin((f - T.KITE_GLOW) * 0.25 + k)); q.eyes = 'happy'; }
    if (f >= 344) {
      // "Along the corridor, then up the stairs!" — everyone points right, then up
      q.dir = 1; q.eyes = 'happy';
      q.arm = f < 370 ? 92 : 172; q.hop = 6 * pulse(f, 370, 8);
    }
    return q;
  }
  // the troop: the mice fly the kite from the meadow, pink at the front holding the string
  const troopX = (ff) => pathPt(Math.min(4, Math.max(0, kiteS(ff))))[0] - 46 - 42 * k;
  q.s = 0.85; q.dir = 1; q.needle = false; q.arm = k === 0 ? 150 : 120; q.eyes = 'happy';
  if (f < T.LAUNCH[1] + 2) {
    const u = E.inOutSine(prog(T.LAUNCH[0], T.LAUNCH[1] + 2, f));
    q.x = lerp(hx, troopX(T.LAUNCH[1]), u); q.hop = 22 * Math.sin(Math.PI * u); q.s = lerp(0.95, 0.85, u);
    return q;
  }
  if (f < 684) {
    q.x = troopX(f);
    for (const t of T.ALONG) q.hop = Math.max(q.hop, 14 * Math.sin(Math.PI * prog(t + T.STEP[0], t + T.STEP[1], f)));
    for (const t of T.UP) q.hop = Math.max(q.hop, 8 * Math.sin(Math.PI * prog(t + T.STEP[0], t + T.STEP[1], f)));
    if (f >= T.HOME_LIGHT) { q.arm = k === 0 ? 150 : 170; q.hop = 12 * Math.abs(Math.sin((f - T.HOME_LIGHT) * 0.22 + k)); }
    return q;
  }
  // the payoff: one mouse on each of the stumps 1–4; they hop along in turn on "the first number goes along"
  q.x = GX(k + 1); q.y = STUMP.top; q.s = 0.8; q.arm = 160;
  q.hop = 22 * pulse(f, T.FIRST + 8 * k, 12);
  if (f >= T.SECOND + 30 && f < 810) q.hop = 12 * Math.abs(Math.sin((f - T.SECOND) * 0.22 + k));
  return q;
}
function drawMice(ctx, f, ks) {
  let paw = null;
  for (let k = 3; k >= 0; k--) {
    const q = mouseState(k, f);
    if (!q) continue;
    const tip = drawMouse(ctx, q);
    if (k === 0 && f >= T.LAUNCH[0] && f < 684) paw = tip;
  }
  return paw;
}
function drawString(ctx, f, paw, ks) {
  if (!paw || !ks) return;
  const b = kiteBottom(ks);
  ctx.strokeStyle = 'rgba(255,246,230,0.85)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(paw[0], paw[1]);
  const sag = Math.min(60, Math.hypot(b[0] - paw[0], b[1] - paw[1]) * 0.12);
  ctx.quadraticCurveTo((paw[0] + b[0]) / 2 + sag * 0.4, (paw[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke();
}

// ------------------------------------------------------------------ home: Mum behind the box, the box lights up
function drawHome(ctx, f) {
  const lit = E.outCubic(prog(T.HOME_LIGHT, T.HOME_LIGHT + 8, f));
  const mq = mumState(f);
  if (mq) {
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, HOME_PT[1] - 8); ctx.clip(); // she rises from behind the box
    drawOwl(ctx, mq);
    ctx.restore();
  }
  drawNestBox(ctx, HOME_PT[0], HOME_PT[1], { tone: 2, lit, seed: 43 });
  if (lit > 0) {
    // rays of warm light
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(HOME_PT[0], HOME_PT[1], 20, HOME_PT[0], HOME_PT[1], 200);
    g.addColorStop(0, `rgba(255,200,90,${0.35 * lit * (0.8 + 0.2 * Math.sin(f * 0.2))})`); g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(HOME_PT[0], HOME_PT[1], 200, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}
function drawNeighbours(ctx, f) {
  // sleepy neighbours: two little eyes blink in a few dark holes
  NEIGHBOURS.forEach(([i, j, ph]) => {
    const x = GX(i), y = GY(j);
    const open = (f + ph) % 70 > 4;
    ctx.fillStyle = 'rgba(255,236,170,0.9)';
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(x + sd * 7, y - 2, 4, open ? 4.5 : 0.8, 0, 0, Math.PI * 2); ctx.fill();
    }
  });
}
function drawHearts(ctx, f) {
  if (f < T.HUG + 4 || f >= 700) return;
  for (let k = 0; k < 5; k++) {
    const t = f - T.HUG - 4 - k * 9;
    if (t < 0 || t > 50) continue;
    const x = HUG_AT[0] + 10 + (k - 2) * 26 + 10 * Math.sin(t * 0.2 + k), y = HUG_AT[1] - 70 - t * 2.4;
    const s = 0.6 + 0.4 * E.outBack(clamp(t / 8)), a = 1 - prog(36, 50, t);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = ['#FF5C9A', '#FF8FB6', '#FF6F91'][k % 3];
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-22, -6, -10, -22, 0, -10); ctx.bezierCurveTo(10, -22, 22, -6, 0, 10); ctx.fill();
    ctx.restore();
  }
}

// ------------------------------------------------------------------ payoff card "(4, 3)"
function drawCard(ctx, f) {
  if (f < T.CARD) return;
  const s = E.outBack(prog(T.CARD, T.CARD + 10, f));
  const cx = 532, cy = 1450, w = 380, h = 98;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  withShadow(ctx, 10, 0.4, '5,0,30');
  piece(ctx, cutPoly(roundRectPts(-w / 2, -h / 2, w, h, 40), 4301, 1, 14), '#FFFDF8', { margin: 3, marginColor: GOLD, grainA: 0.05, edge: 'rgba(57,12,214,0.4)' });
  noShadow(ctx);
  const size = 84;
  const parts = [['(', C.ink], ['4', f >= T.FIRST ? ALONG_COL : C.ink], [', ', C.ink], ['3', f >= T.SECOND ? UP_COL : C.ink], [')', C.ink]];
  const ws = parts.map(([t]) => measure(ctx, t, size));
  let x = -ws.reduce((a, b) => a + b, 0) / 2;
  parts.forEach(([t, col], k) => {
    const bump = k === 1 ? pulse(f, T.FIRST, 18) : k === 3 ? pulse(f, T.SECOND, 18) : 0;
    ctx.save(); ctx.translate(x + ws[k] / 2, 4); ctx.scale(1 + 0.3 * bump, 1 + 0.3 * bump);
    if (bump > 0 || (k === 1 && f >= T.FIRST) || (k === 3 && f >= T.SECOND)) {
      const gc = k === 1 ? '255,138,30' : '19,191,174';
      const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 62);
      g.addColorStop(0, `rgba(${gc},${0.25 + 0.4 * bump})`); g.addColorStop(1, `rgba(${gc},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();
    }
    ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = '#FFFDF8'; ctx.strokeText(t, 0, 0);
    ctx.fillStyle = col; ctx.fillText(t, 0, 0);
    ctx.restore();
    x += ws[k];
  });
  ctx.restore();
}
function drawConfetti(ctx, f) {
  if (f < T.CHEER[0]) return;
  const r = rng(3901);
  const cols = ['#FF5C9A', '#FF8A1E', '#17C3B2', '#8E5CFF', '#FFD23A', '#FFFDF8'];
  for (let k = 0; k < 60; k++) {
    const x0 = 50 + r() * 980, sp = 4 + r() * 4, ph = r() * 6.28, d0 = r() * 40;
    const t = f - T.CHEER[0] - d0;
    if (t < 0) continue;
    const y = BOOK.y - 20 + t * sp;
    if (y > BOOK.bot + 20) continue;
    const x = x0 + 26 * Math.sin(t * 0.12 + ph);
    if (k % 3 === 0) drawStar(ctx, x, y, 9, cols[k % cols.length], { margin: 0, rot: t * 0.15 + ph });
    else { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.2 + ph); ctx.fillStyle = cols[k % cols.length]; ctx.fillRect(-7, -4, 14, 8); ctx.restore(); }
  }
}
function drawFireflies(ctx, f) {
  const r = rng(3902);
  for (let k = 0; k < 9; k++) {
    const x0 = 60 + r() * 960, y0 = 1300 + r() * 160, ph = r() * 6.28;
    const x = x0 + 30 * Math.sin(f * 0.03 + ph), y = y0 + 16 * Math.sin(f * 0.05 + ph * 2);
    const a = 0.35 + 0.35 * Math.sin(f * 0.11 + ph);
    const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
    g.addColorStop(0, `rgba(230,255,150,${a})`); g.addColorStop(1, 'rgba(230,255,150,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
  }
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.MISTAKE.squirrel && f < 252) { st.eyes = 'open'; st.mouth = 'open'; }
  if (f >= T.CHEER[0] && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  const cover = f0 < 54;
  const hideOwl = HIDE && cover; // the cover subject: the owl (A), the owl and the squirrel (B)
  const hideSq = HIDE && cover && CAND === 'B';
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  ctx.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
  drawSkyLive(ctx, f);
  ctx.drawImage(gridArt(), 0, 0, W, BOOK.bot + 4);
  drawNeighbours(ctx, f);
  drawHome(ctx, f);
  drawFlashes(ctx, f);
  drawTrails(ctx, f);
  drawSweeps(ctx, f);
  drawNumberHighlights(ctx, f);
  const sq = squirrelState(f);
  if (sq && !hideSq) drawSquirrel(ctx, WRONG_PT[0], WRONG_PT[1], SQ_S, sq);
  const ks = kiteState(f);
  if (ks) drawMarker(ctx, f, ks);
  if (ks && f < T.LAUNCH[0]) { drawKite(ctx, ks); drawMice(ctx, f, ks); } // the mice sew in front of the kite
  else {
    const paw = drawMice(ctx, f, ks);
    drawString(ctx, f, paw, ks);
    if (ks) drawKite(ctx, ks);
  }
  if (!hideOwl) {
    const oq = owlState(f);
    drawOwl(ctx, oq);
    drawDizzy(ctx, f, oq);
  }
  if (!hideSq) drawAcornFlight(ctx, f);
  drawHearts(ctx, f);
  drawCard(ctx, f);
  drawFireflies(ctx, f);
  drawConfetti(ctx, f);
  ctx.restore();
}
function drawSkyLive(ctx, f) {
  // stars twinkle in the night sky behind the frame
  const r = rng(3903);
  for (let k = 0; k < 34; k++) {
    const x = 50 + r() * 980, y = BOOK.y + 14 + r() * 700, ph = r() * 6.28;
    const a = 0.3 + 0.4 * Math.sin(f * 0.09 + ph);
    if (a > 0.05) sparkle(ctx, x, y, 5 + r() * 6, `rgba(255,250,220,${a})`);
  }
}

// ------------------------------------------------------------------ the moonlit page (static, 2×)
let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a night sky (deep blue to violet), a sleepy paper moon, dark hills and the meadow
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 3911, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const sky = x.createLinearGradient(0, BOOK.y, 0, 1300);
  sky.addColorStop(0, '#141B5C'); sky.addColorStop(0.5, '#2A2A7E'); sky.addColorStop(1, '#4E3A8E');
  x.fillStyle = sky; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  const r = rng(3912);
  for (let k = 0; k < 60; k++) { x.fillStyle = `rgba(255,250,220,${0.25 + r() * 0.35})`; x.beginPath(); x.arc(BOOK.x + r() * BOOK.w, BOOK.y + r() * 760, 1.2 + r() * 1.6, 0, Math.PI * 2); x.fill(); }
  // the moon: glow, disc, a sleepy smile
  const [mx, my, mr] = MOON;
  const mg = x.createRadialGradient(mx, my, mr * 0.8, mx, my, mr * 3.2);
  mg.addColorStop(0, 'rgba(255,240,190,0.45)'); mg.addColorStop(1, 'rgba(255,240,190,0)');
  x.fillStyle = mg; x.beginPath(); x.arc(mx, my, mr * 3.2, 0, Math.PI * 2); x.fill();
  x.save(); withShadow(x, 6, 0.25);
  piece(x, cutCircle(mx, my, mr, mr, 3913, 0.8, 34), '#FFF1BE', { margin: 2.5, grainA: 0.08, edge: 'rgba(160,120,40,0.4)' });
  x.restore();
  x.fillStyle = 'rgba(220,190,120,0.45)'; for (const [cx, cy, cr] of [[mx - 18, my + 14, 7], [mx + 14, my - 18, 5], [mx + 20, my + 16, 4]]) { x.beginPath(); x.arc(cx, cy, cr, 0, Math.PI * 2); x.fill(); }
  x.strokeStyle = '#8A6A2E'; x.lineWidth = 3; x.lineCap = 'round';
  for (const sd of [-1, 1]) { x.beginPath(); x.arc(mx + sd * 13, my - 4, 7, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); }
  x.beginPath(); x.arc(mx, my + 10, 9, Math.PI * 0.2, Math.PI * 0.8); x.stroke();
  x.fillStyle = 'rgba(255,140,140,0.35)'; for (const sd of [-1, 1]) { x.beginPath(); x.arc(mx + sd * 24, my + 8, 6, 0, Math.PI * 2); x.fill(); }
  // hills: far violet, near blue-green
  const hill = (base, amp, fr, ph, col, seed) => {
    const hp = [[BOOK.x - 10, BOOK.bot + 10]];
    for (let xx = BOOK.x - 10; xx <= BOOK.x + BOOK.w + 10; xx += 20) hp.push([xx, base - amp * Math.sin(xx / fr + ph) - amp * 0.5 * Math.sin(xx / (fr * 0.43) + ph * 2)]);
    hp.push([BOOK.x + BOOK.w + 10, BOOK.bot + 10]);
    x.save(); withShadow(x, 8, 0.2);
    piece(x, cutPoly(hp, seed, 1.2, 18), col, { margin: 0, grainA: 0.08 });
    x.restore();
  };
  hill(1120, 50, 170, 0.6, '#3C2E78', 3914);
  hill(1210, 36, 210, 2.1, '#24486A', 3915);
  // the meadow
  const mgr = x.createLinearGradient(0, 1290, 0, BOOK.bot);
  mgr.addColorStop(0, '#2F6B55'); mgr.addColorStop(1, '#1F4A3F');
  x.save(); withShadow(x, 10, 0.25);
  const mp = [[BOOK.x - 10, BOOK.bot + 10]];
  for (let xx = BOOK.x - 10; xx <= BOOK.x + BOOK.w + 10; xx += 20) mp.push([xx, 1296 + 8 * Math.sin(xx / 110)]);
  mp.push([BOOK.x + BOOK.w + 10, BOOK.bot + 10]);
  piece(x, cutPoly(mp, 3916, 1.2, 18), mgr, { margin: 0, grainA: 0.1 });
  x.restore();
  x.strokeStyle = 'rgba(120,190,140,0.45)'; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < 80; k++) { const px = BOOK.x + r() * BOOK.w, py = 1310 + r() * 185; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 4 + r() * 8, py - 10 - r() * 10); x.stroke(); }
  // little night flowers
  for (let k = 0; k < 22; k++) {
    const px = BOOK.x + 20 + r() * (BOOK.w - 40), py = 1420 + r() * 70;
    x.fillStyle = ['#C9A6FF', '#FFF6E6', '#9FD8FF'][k % 3];
    for (let q = 0; q < 5; q++) { const a = (q * Math.PI * 2) / 5; x.beginPath(); x.arc(px + Math.cos(a) * 5, py + Math.sin(a) * 5, 4, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#FFD84A'; x.beginPath(); x.arc(px, py, 3, 0, Math.PI * 2); x.fill();
  }
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.08);
  x.restore();
  PAGEPRINT = c;
  return c;
}
let GRIDART = null;
function gridArt() {
  // the wooden nest-box frame: posts (columns) and rails (rows), the two axes in pale wood, 19 nest boxes (the home box
  // is drawn live so it can light up), the "along" stumps 0–5 and the "up" plaques 1–4
  if (GRIDART) return GRIDART;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const top = GY(4) - 52, right = GX(5) + 40;
  const beam = (pts, col, seed, w) => { x.save(); withShadow(x, 6, 0.3); piece(x, cutPoly(pts, seed, 0.6, 16), col, { margin: 0, grainA: 0.12, edge: 'rgba(30,15,8,0.45)' }); x.restore(); };
  for (let i = 1; i <= 5; i++) beam([[GX(i) - 5, top], [GX(i) + 5, top], [GX(i) + 5, GY(0)], [GX(i) - 5, GY(0)]], '#6B4A33', 3920 + i);
  for (let j = 1; j <= 4; j++) beam([[GX(0), GY(j) - 5], [right, GY(j) - 5], [right, GY(j) + 5], [GX(0), GY(j) + 5]], '#6B4A33', 3930 + j);
  // the axes: the side post (up) and the bottom rail (along), pale and thick, with arrow tips
  beam([[GX(0) - 9, top - 20], [GX(0) + 9, top - 20], [GX(0) + 9, GY(0) + 9], [GX(0) - 9, GY(0) + 9]], '#E3AE6E', 3941);
  beam([[GX(0) - 9, GY(0) - 9], [right + 24, GY(0) - 9], [right + 24, GY(0) + 9], [GX(0) - 9, GY(0) + 9]], '#E3AE6E', 3942);
  piece(x, [[GX(0) - 22, top - 16], [GX(0), top - 46], [GX(0) + 22, top - 16]], '#E3AE6E', { margin: 2, grainA: 0.08, edge: 'rgba(30,15,8,0.45)' });
  piece(x, [[right + 20, GY(0) - 22], [right + 50, GY(0)], [right + 20, GY(0) + 22]], '#E3AE6E', { margin: 2, grainA: 0.08, edge: 'rgba(30,15,8,0.45)' });
  // the corner joint (the origin) — a brass bolt
  x.fillStyle = '#D9A93B'; x.beginPath(); x.arc(GX(0), GY(0), 9, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#9C7420'; x.lineWidth = 2; x.stroke();
  // nest boxes on every crossing (i 1–5, j 1–4)
  for (let j = 4; j >= 1; j--) for (let i = 1; i <= 5; i++) {
    if (i === T.HOME[0] && j === T.HOME[1]) continue;
    drawNestBox(x, GX(i), GY(j), { tone: (i * 3 + j) % 5, seed: i * 10 + j });
  }
  // the up numbers: plaques on short pegs left of the side post
  for (let j = 1; j <= 4; j++) {
    x.strokeStyle = '#6B4A33'; x.lineWidth = 6; x.beginPath(); x.moveTo(PLAQUE_X + 20, GY(j)); x.lineTo(GX(0) - 8, GY(j)); x.stroke();
    numberDisc(x, PLAQUE_X, GY(j), j, { seed: 10 + j });
  }
  // the along numbers: stumps under each column
  for (let i = 0; i <= 5; i++) {
    const sx = GX(i), hw = STUMP.w / 2;
    x.save(); withShadow(x, 7, 0.3);
    piece(x, cutPoly([[sx - hw, STUMP.top + 6], [sx + hw, STUMP.top + 6], [sx + hw + 4, STUMP.bot], [sx - hw - 4, STUMP.bot]], 3950 + i, 0.8, 10), '#7A5234', { margin: 0, grainA: 0.12, edge: 'rgba(30,15,8,0.45)' });
    x.restore();
    piece(x, cutCircle(sx, STUMP.top + 6, hw, 9, 3960 + i, 0.5, 22), '#E8C28E', { margin: 0, grainA: 0.06, edge: 'rgba(90,50,20,0.5)' });
    x.strokeStyle = 'rgba(150,100,50,0.6)'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(sx, STUMP.top + 6, hw * 0.55, 5, 0, 0, Math.PI * 2); x.stroke();
    numberDisc(x, sx, STUMP.labelY, i, { seed: i });
  }
  GRIDART = c;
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
const HEADLINES = { A: ['WHICH', 'HOUSE?'], B: ['WRONG', 'HOUSE!'] };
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
  // out-of-focus grass blades at the bottom (closest depth layer): tall blades on the left, a flower cluster right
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
