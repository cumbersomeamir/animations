// "Seven Crabs Save the Castle" (prime numbers: 7 crabs cannot stand in equal rows of 2, 3, 4, 5 or 6 — only one long
// row of 7 works, so 7 = 1 × 7 is a prime number) — Pop-up Counting Storybook (english-31). Entertainment first: a big
// wave is coming for the sandcastle; the captain crab orders seven crabs into equal rows; two in each row leaves one crab
// over, three in each row leaves it over again, four, five and six fail too — only one long row of seven works, and that
// long row is exactly the crab wall the beach needs. The wave crashes, the castle is saved, and a fish lands on the
// captain's head. Beat-synced cuts (100 bpm); sharp close-ups.
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A close on the captain in front of the wave: "SAVE THE CASTLE!";
// THUMB_CAND=B medium on the castle, the wave and the crab: "BIG WAVE, TINY CRAB!"); the winner is the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawCrab, drawFish, clawTip } from './crab.mjs';
import { drawCastle, drawWave, drawSplash, drawFoamWash, waveCrest, SAND_DK } from './beach.mjs';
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
const HORIZON = 690; // sea meets sky on the backdrop page
const WATER_Y = 960; // waterline
const WAVE_BASE = 952;
const CASTLE = { x: 862, y: 1452, s: 0.9 };
// formations: k crabs in each row, rows from the back (near the sea) to the front
const FXC = 390, SPX = 118, ROW0 = 1086, SPY = 92;
// the one long row (the crab wall) near the water; the captain stands in the middle
const LINE_Y = 1040, LINE_X0 = 120, LINE_DX = 140, LINE_SLOT = [3, 0, 1, 2, 4, 5, 6];
// where the crabs start: the captain at the water's edge, right in front of the wave; six crabs under the sand (they pop out on "Seven crabs")
const JUMBLE = [[440, 962], [210, 1120], [600, 1100], [330, 1262], [500, 1196], [180, 1334], [590, 1352]];
const CRAB_S = [0.9, 0.62, 0.62, 0.62, 0.62, 0.62, 0.6]; // the captain is the biggest
const LEFTOVER = 6; // the crab that is always left over
const SIGN_HINGE = 1330, SIGN_X = 370;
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

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 72) return { z: 1.45, fx: 650, fy: 1120 }; // candidate B: castle, wave and crab
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const sh = 9 * Math.max(0, 1 - Math.abs(f - T.CRASH - 2) / 14) * (f >= T.CRASH ? 1 : 0); // the crash shakes the camera
  return { z: lerp(s.z[0], s.z[1], u), fx: lerp(s.f[0][0], s.f[1][0], u) + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ states
const STAGES = [2, 3, 4, 5, 6, 7]; // formation order: k crabs in each row (7 = one long row)
function formPos(k, j) {
  if (k === 7) return [LINE_X0 + LINE_DX * LINE_SLOT[j], LINE_Y];
  const r = Math.floor(j / k), c = j % k;
  return [FXC + (c - (k - 1) / 2) * SPX, ROW0 + r * SPY];
}
/** the empty places a last row would need to be equal (k crabs in each row, 7 crabs) */
function gapSpots(k) {
  const rl = Math.floor(6 / k), filled = 7 - rl * k, out = [];
  for (let c = filled; c < k; c++) out.push([FXC + (c - (k - 1) / 2) * SPX, ROW0 + rl * SPY]);
  return out;
}
/** frames during which formation k stands still (its gaps are shown) */
function formHold(k) {
  const next = { 2: 3, 3: 4, 4: 5, 5: 6, 6: 7 }[k];
  return [T.FORM[k][1] + 4, T.FORM[next][0]];
}
function crabPos(j, f) {
  let pos = JUMBLE[j], moving = 0, hop = 0;
  if (f >= T.CHAOS[0] && f < T.CHAOS[1] && j > 0) {
    // scurrying about: out and back along a loop, never far from the start
    const u = (f - T.CHAOS[0]) / (T.CHAOS[1] - T.CHAOS[0]), a = j * 1.9, amp = 64 * Math.sin(Math.PI * u);
    pos = [pos[0] + amp * Math.sin(u * 6.3 + a), pos[1] + 0.35 * amp * Math.cos(u * 5 + a)];
    moving = 1; hop = 6 * Math.abs(Math.sin(f * 0.6 + j));
  }
  let prev = JUMBLE[j];
  for (const k of STAGES) {
    const a = T.FORM[k][0] + 0.6 * j, b = T.FORM[k][1] + 0.4 * j;
    if (f < a) break;
    const tgt = formPos(k, j), u = clamp((f - a) / (b - a)), e = E.inOutSine(u);
    pos = [lerp(prev[0], tgt[0], e), lerp(prev[1], tgt[1], e)];
    moving = u < 1 ? 1 : 0; hop = u < 1 ? 7 * Math.abs(Math.sin(u * Math.PI * 3)) : 0;
    prev = tgt;
  }
  return { x: pos[0], y: pos[1], moving, hop };
}
function crabState(j, f) {
  const p = crabPos(j, f);
  const c = { j, x: p.x, y: p.y, s: CRAB_S[j], hop: p.hop, armL: 40, armR: 40, openL: 0.25, openR: 0.25, eyes: 'open', look: [0, 0], mouth: 'smile', leg: f * 1.3 + j, legAmp: p.moving, hat: j === 0 };
  const idle = Math.max(0, Math.sin(f * 0.13 + j * 1.7));
  c.openL = 0.2 + 0.3 * idle; c.openR = 0.2 + 0.3 * Math.max(0, Math.sin(f * 0.11 + j));
  if ((f + 23 * j) % 97 < 3) c.eyes = 'closed';
  // six crabs pop out of the sand on "Seven crabs"
  if (j > 0) { const t0 = T.POP + 3 * (j - 1); c.scale = f < t0 ? 0 : E.outBack(clamp((f - t0) / 8)); if (f < t0 + 12) { c.eyes = 'wide'; c.mouth = 'open'; } }
  const L = LEFTOVER;
  const lookAt = (tx) => [clamp((tx - c.x) / 120, -1, 1), 0.3];
  if (j === 0 && f < T.POP) {
    // the hook: the captain snaps both pincers at the wave, then looks back up at it — and blows the whistle
    if (f < T.LOOK_BACK) {
      c.eyes = 'determined'; c.mouth = 'grin'; c.armL = c.armR = 150;
      c.openL = c.openR = 1 - Math.max(pulse(f, T.SNAPS[0], 6), pulse(f, T.SNAPS[1], 6));
      c.hop = 5 * Math.max(pulse(f, T.SNAPS[0], 6), pulse(f, T.SNAPS[1], 6));
    } else if (f < T.WHISTLE) {
      c.eyes = 'wide'; c.look = [0.3, -1]; c.mouth = 'gasp'; c.armL = c.armR = lerp(150, 100, E.outBack(prog(T.LOOK_BACK, T.LOOK_BACK + 6, f)));
      c.openL = c.openR = 0.9; c.squash = 1 + 0.06 * pulse(f, T.LOOK_BACK, 8);
    } else { c.eyes = 'determined'; c.mouth = 'whistle'; c.armR = 150; c.openR = 1; c.armL = 60; }
  }
  if (j === 0 && f >= T.POP && f < T.CHAOS[0]) { c.armR = 150; c.openR = 1; c.mouth = 'open'; c.eyes = 'determined'; }
  if (f >= T.CHAOS[0] && f < T.CHAOS[1]) {
    if (j > 0) { c.eyes = 'wide'; c.mouth = 'open'; c.armL = 90 + 50 * Math.sin(f * 0.5 + j); c.armR = 90 + 50 * Math.sin(f * 0.5 + j + 2); }
    else { c.armR = 150; c.openR = 1 - pulse(f, T.CHAOS[0] + 18 * Math.floor((f - T.CHAOS[0]) / 18), 6); c.mouth = 'open'; c.eyes = 'determined'; c.look = [-0.5, 0.5]; }
  }
  // two in each row: one crab is left over — it looks at the gap and shrugs
  const [h2a, h2b] = formHold(2);
  if (f >= h2a && f < h2b) {
    if (j === L) {
      if (f >= T.LEFT1 - 6 && f < T.LEFT1 + 14) { c.look = [1, 0.4]; c.eyes = 'open'; }
      if (f >= T.LEFT1 + 14) { const u = E.outBack(prog(T.LEFT1 + 14, T.LEFT1 + 22, f)); c.armL = c.armR = lerp(40, 125, u); c.openL = c.openR = 0.9; c.mouth = 'flat'; c.eyes = 'open'; c.look = [0, 0]; c.hop = 4 * pulse(f, T.LEFT1 + 14, 10); }
    } else if (f >= T.LEFT1) c.look = lookAt(formPos(2, L)[0]);
  }
  // three in each row: left over again — a little rain cloud of gloom
  const [h3a, h3b] = formHold(3);
  if (f >= h3a && f < h3b) {
    if (j === L && f >= T.LEFT2 - 2) { c.cloud = E.outBack(prog(T.LEFT2 - 2, T.LEFT2 + 8, f)); c.cloudT = f; c.droop = prog(T.LEFT2, T.LEFT2 + 10, f); c.eyes = 'closed'; c.mouth = 'frown'; }
    else if (j !== L && f >= T.LEFT2) { c.look = lookAt(formPos(3, L)[0]); c.mouth = 'flat'; }
  }
  // four, five, six: the X lands on the gap — "Nope!"
  for (const k of [4, 5, 6]) {
    const [ha, hb] = formHold(k);
    if (f < ha || f >= hb) continue;
    if (f >= T.NOPE[k] && f < T.NOPE[k] + 10) { c.eyes = 'wide'; c.mouth = 'gasp'; c.hop += 3 * pulse(f, T.NOPE[k], 8); }
    if (j === L) { c.droop = 0.8; c.mouth = 'frown'; }
  }
  // one long row works: a ripple of cheers along the row
  if (f >= T.WORKS && f < 522) {
    const t0 = T.WORKS + 2 * LINE_SLOT[j], u = E.outBack(prog(t0, t0 + 6, f));
    c.armL = c.armR = lerp(40, 150, u); c.openL = c.openR = 1; c.eyes = 'happy'; c.mouth = 'open'; c.hop = 12 * pulse(f, t0, 12);
  }
  if (f >= 522 && f < 600) { c.look = [clamp((SIGN_X - c.x) / 300, -1, 1), 1]; if (f >= T.STAMP && f < T.STAMP + 10) { c.eyes = 'wide'; } if (f >= T.ONE_TIMES && f < T.ONE_TIMES + 20) { c.eyes = 'happy'; c.mouth = 'open'; c.hop = 6 * pulse(f, T.ONE_TIMES + LINE_SLOT[j], 12); } }
  // the wave towers: look back, link claws, hold on
  if (f >= 600 && f < T.LINK) { c.look = [0, -1]; c.eyes = 'wide'; c.mouth = 'gasp'; }
  if (f >= T.LINK && f < T.CRASH + 24) {
    const u = E.outBack(prog(T.LINK, T.LINK + 10, f));
    c.armL = c.armR = lerp(40, 84, u); c.openL = c.openR = lerp(0.4, 0.15, u);
    c.eyes = j === 0 ? 'determined' : 'open'; c.mouth = j === 0 ? 'grin' : 'flat'; c.look = [0, -0.6];
    if (f >= T.HOLD) { c.eyes = 'squint'; c.mouth = 'flat'; c.squash = 0.92; c.x += 1.5 * Math.sin(f * 2.1 + j); }
    if (f >= T.CRASH) { c.squash = 0.86 + 0.06 * prog(T.CRASH, T.CRASH + 20, f); c.rot = 4 * Math.sin(f * 1.3 + j) * (1 - prog(T.CRASH, T.CRASH + 24, f)); }
  }
  if (f >= T.CRASH + 4) { c.wet = 1 - prog(780, 820, f); c.wetT = f; }
  if (f >= T.CRASH + 24 && f < T.SAVED) { c.eyes = (f - j) % 12 < 2 ? 'closed' : 'open'; c.look = [0, -0.4]; c.mouth = 'flat'; c.rot = 5 * Math.sin((f - 700) * 1.4) * pulse(f, 700 + j, 14); }
  // castle saved! everyone cheers; then the fish lands on the captain's head
  if (f >= T.SAVED) {
    c.armL = c.armR = 150; c.openL = c.openR = 0.9 + 0.1 * Math.sin(f * 0.5 + j); c.eyes = 'happy'; c.mouth = 'open';
    c.hop = 12 * Math.abs(Math.sin((f - T.SAVED) * 0.28 + j));
    if (j === 0 && f >= T.FISH[0] + 10) {
      c.hop = 0; c.armL = c.armR = lerp(150, 60, prog(T.FISH[0] + 10, T.FISH[0] + 18, f)); c.eyes = 'open'; c.look = [0, -1]; c.mouth = 'gasp';
      if (f >= T.FISH[1]) { c.fish = 1; c.fishT = (f - T.FISH[1]) * 0.7; c.squash = 1 - 0.1 * pulse(f, T.FISH[1], 8); c.mouth = f >= T.FISH[1] + 10 ? 'grin' : 'gasp'; }
    }
    if (j > 0 && f >= T.FISH[1] + 4) { c.armL = c.armR = 60; c.hop = 6 * Math.abs(Math.sin(f * 0.45 + j)); c.look = [clamp((LINE_X0 + LINE_DX * 3 - c.x) / 100, -1, 1), -0.3]; c.eyes = 'happy'; c.mouth = 'open'; }
  }
  return c;
}
function waveState(f) {
  let Hh = 330 + 70 * prog(0, 612, f) + 6 * Math.sin(f * 0.09);
  if (f >= 612) Hh = 400 + 70 * E.outCubic(prog(612, 646, f));
  const lip = 0.85 + 0.15 * prog(0, 612, f); // long foam fingers reach over the beach from the first frame
  return { base: WAVE_BASE, H: Hh, lip, topple: prog(T.TOPPLE[0], T.TOPPLE[1], f), t: f };
}
function drawDanger(ctx, f) {
  // the sky darkens as the wave grows, and clears after the crash
  const a = 0.2 * prog(60, 640, f) * (1 - prog(T.CRASH + 10, T.SAVED + 10, f));
  if (a <= 0.005) return;
  ctx.fillStyle = `rgba(30,18,90,${a})`; ctx.fillRect(BOOK.x, BOOK.y, BOOK.w, HORIZON - BOOK.y + 6);
}
function drawSea(ctx, f) {
  if (f < T.CRASH) {
    // the wave never reaches past the crab wall: clip it just above the crabs' feet
    ctx.save(); ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, LINE_Y - 30 - BOOK.y); ctx.clip();
    drawWave(ctx, waveState(f));
    ctx.restore();
  }
  const u = (f - T.CRASH + 3) / 56; // already bursting on the cut to the crash
  drawSplash(ctx, u, WATER_Y);
  // the foam runs up to the crabs' feet and no further, then slides back
  let edge = WATER_Y, al = 0;
  if (f >= T.CRASH) {
    edge = lerp(WATER_Y, LINE_Y + 16, E.outCubic(prog(T.CRASH, T.CRASH + 12, f)));
    edge = lerp(edge, WATER_Y + 10, E.inOutSine(prog(T.RECEDE[0], T.RECEDE[1], f)));
    al = 1 - 0.6 * prog(T.RECEDE[0], T.RECEDE[1] + 30, f) - 0.4 * prog(T.RECEDE[1], T.RECEDE[1] + 40, f);
  }
  // darker wet sand where the foam was
  if (f >= T.CRASH + 6) {
    const wa = 0.3 * (1 - prog(760, 880, f));
    ctx.fillStyle = `rgba(150,95,40,${wa})`; ctx.beginPath(); ctx.moveTo(BOOK.x, WATER_Y);
    for (let x = BOOK.x; x <= BOOK.x + BOOK.w; x += 20) ctx.lineTo(x, LINE_Y + 18 + 8 * Math.sin(x * 0.045));
    ctx.lineTo(BOOK.x + BOOK.w, WATER_Y); ctx.closePath(); ctx.fill();
  }
  drawFoamWash(ctx, edge, al, WATER_Y, f);
}
function drawHoles(ctx, f) {
  // sand holes the crabs pop out of, with a little puff of sand
  for (let j = 1; j < 7; j++) {
    const t0 = T.POP + 3 * (j - 1);
    if (f < t0 - 6 || f > t0 + 40) continue;
    const [x, y] = JUMBLE[j], a = clamp((f - t0 + 6) / 4) * (1 - clamp((f - t0 - 24) / 16));
    ctx.fillStyle = `rgba(110,70,30,${0.55 * a})`; ctx.beginPath(); ctx.ellipse(x, y + 2, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
    const u = (f - t0) / 12;
    if (u > 0 && u < 1) for (let k = 0; k < 7; k++) { const an = Math.PI * (1.1 + 0.8 * (k / 6)); ctx.fillStyle = `rgba(214,170,100,${1 - u})`; ctx.beginPath(); ctx.arc(x + Math.cos(an) * 60 * u, y + Math.sin(an) * 40 * u + 10, 7 * (1 - u) + 2, 0, Math.PI * 2); ctx.fill(); }
  }
}
function drawGaps(ctx, f) {
  // dashed places in the sand where a crab is missing from the last row; they flash red, and an X lands on "Nope!"
  for (const k of [2, 3, 4, 5, 6]) {
    const [ha, hb] = formHold(k);
    if (f < ha || f >= hb) continue;
    const a = clamp((f - ha) / 6) * (1 - clamp((f - hb + 4) / 4));
    const flash = k === 2 ? pulse(f, T.LEFT1, 20) + pulse(f, T.LEFT1 + 14, 16) : k === 3 ? pulse(f, T.LEFT2, 20) : pulse(f, T.NOPE[k] - 4, 16);
    for (const [x, y] of gapSpots(k)) {
      ctx.save(); ctx.globalAlpha = a;
      ctx.setLineDash([12, 9]); ctx.lineWidth = 5 + 3 * flash; ctx.strokeStyle = flash > 0.05 ? '#E8344A' : 'rgba(255,253,248,0.95)';
      ctx.beginPath(); ctx.ellipse(x, y - 4, 40, 15, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      if (k >= 4 && f >= T.NOPE[k]) {
        const s = 1 + 0.6 * (1 - E.outBack(prog(T.NOPE[k], T.NOPE[k] + 6, f)));
        ctx.translate(x, y - 30); ctx.scale(s, s); ctx.lineCap = 'round';
        for (const [w, col] of [[22, '#FFFDF8'], [13, '#E8344A']]) { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(-24, -24); ctx.lineTo(24, 24); ctx.moveTo(24, -24); ctx.lineTo(-24, 24); ctx.stroke(); }
      }
      ctx.restore();
    }
  }
  // "One crab is left over!": a little spotlight on the crab that is left over
  const sp = Math.max(f >= T.LEFT1 && f < formHold(2)[1] ? clamp((f - T.LEFT1) / 6) * (1 - clamp((f - formHold(2)[1] + 6) / 6)) : 0,
    f >= T.LEFT2 && f < formHold(3)[1] ? clamp((f - T.LEFT2) / 6) * (1 - clamp((f - formHold(3)[1] + 6) / 6)) : 0);
  if (sp > 0.01) {
    const [x, y] = f < formHold(2)[1] ? formPos(2, LEFTOVER) : formPos(3, LEFTOVER);
    const g = ctx.createRadialGradient(x, y - 20, 10, x, y - 20, 110);
    g.addColorStop(0, `rgba(255,236,150,${0.55 * sp})`); g.addColorStop(1, 'rgba(255,236,150,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - 20, 110, 70, 0, 0, Math.PI * 2); ctx.fill();
  }
}
function drawRowGlow(ctx, f) {
  // "…of seven works!": one long row, glowing
  const g = Math.max(pulse(f, T.WORKS, 30), 0.5 * pulse(f, T.ONE_TIMES, 24), 0.6 * pulse(f, T.REVEAL, 20));
  if (g <= 0.02) return;
  ctx.save(); ctx.globalAlpha = g; ctx.lineWidth = 8; ctx.strokeStyle = C.yellow; ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(540, LINE_Y - 6, 470, 34, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  for (let k = 0; k < 7; k++) sparkle(ctx, LINE_X0 + LINE_DX * k, LINE_Y - 130 - 20 * Math.sin(f * 0.3 + k), 10 * g, C.yellow);
}
function drawSign(ctx, f) {
  if (f < T.SIGN[0]) return;
  const out = E.inCubic(prog(T.SAVED + 14, T.SAVED + 26, f));
  const u = E.outBack(prog(T.SIGN[0], T.SIGN[1], f)) * (1 - out);
  if (u <= 0.01) return;
  const tex = cardTex('sign', 400, 112, (x) => eqText(x, [['7 = ', C.ink], ['1 × 7', C.purple]], 200, 60, 72), '#FFF6C9');
  drawPlane(ctx, tex, { x: SIGN_X - 200, w: 400, hingeY: SIGN_HINGE, h: 112, theta: -(Math.PI / 2) * (1 - u), dir: -1, F: 1600, shadow: 0.8, warm: 0.35 * Math.max(pulse(f, T.ONE_TIMES, 22), pulse(f, T.REVEAL, 18)) });
  if (f < T.STAMP) return;
  // the PRIME! stamp slams onto the sign's top right corner (clear of the numbers)
  const s = (1 + 0.7 * (1 - E.outBack(prog(T.STAMP, T.STAMP + 6, f)))) * 0.86;
  ctx.save(); ctx.translate(SIGN_X + 196, SIGN_HINGE - 112 * u - 34); ctx.rotate(-0.16); ctx.scale(s, s);
  ctx.globalAlpha = clamp((f - T.STAMP) / 3) * clamp(1 - out * 1.5);
  withShadow(ctx, 6, 0.3);
  piece(ctx, cutPoly(roundRectPts(-110, -36, 220, 72, 16), 3201, 0.6, 10), '#FFFDF8', { margin: 0, grainA: 0.04, edge: null });
  noShadow(ctx);
  ctx.lineWidth = 6; ctx.strokeStyle = '#E8344A'; ctx.beginPath(); ctx.roundRect(-100, -27, 200, 54, 12); ctx.stroke();
  label(ctx, 'PRIME!', 0, 2, 46, { fill: '#E8344A' });
  ctx.restore();
}
function fishFlight(ctx, f) {
  if (f < T.FISH[0] || f >= T.FISH[1]) return;
  const u = prog(T.FISH[0], T.FISH[1], f);
  const capt = crabState(0, f), s = CRAB_S[0];
  const x1 = capt.x, y1 = capt.y - (capt.hop || 0) - 134 * s;
  const x = lerp(700, x1, u), y = lerp(WATER_Y + 20, y1, u) - 230 * Math.sin(Math.PI * u);
  drawFish(ctx, x, y, 0.9 * s, Math.PI * 4 * u, f * 0.8);
}
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.SAVED && f < T.SAVED + 60) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.SAVED) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f) {
  drawDanger(ctx, f);
  drawSea(ctx, f);
  drawHoles(ctx, f);
  drawGaps(ctx, f);
  drawRowGlow(ctx, f);
  const crabs = [0, 1, 2, 3, 4, 5, 6].map((j) => crabState(j, f)).sort((a, b) => a.y - b.y);
  for (const c of crabs) {
    if (process.env.HIDE_SUBJECT && c.j === 0 && f < T.POP) continue; // QA only: frame 0 without the cover subject (tonal-separation measurement)
    drawCrab(ctx, { ...c, cloud: 0 });
  }
  for (const c of crabs) if (c.cloud > 0) drawCrab(ctx, { ...c, onlyCloud: true }); // the rain cloud floats above the row in front
  fishFlight(ctx, f);
  drawSign(ctx, f);
  drawCastle(ctx, { x: CASTLE.x, y: CASTLE.y, s: CASTLE.s, flagT: f, flagAmp: f >= T.SAVED ? 3 : 1 });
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
  // the upright backdrop page: a sunny beach — a pale lilac-to-peach sky with a paper sun, clouds and two gulls, the sea
  // with paper wave strips, a foam line, wet and dry sand, a starfish, shells and a seaweed tuft (2× texture)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, HORIZON);
  g.addColorStop(0, '#CBB8FF'); g.addColorStop(1, '#FFE3CC');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, HORIZON - BOOK.y + 4);
  // paper sun with rays (top left)
  x.save(); x.translate(170, 560);
  for (let k = 0; k < 12; k++) { x.save(); x.rotate((k * Math.PI) / 6); piece(x, cutPoly([[-10, -64], [10, -64], [0, -96]], 910 + k, 0.4, 6), k % 2 ? C.orange : C.yellow, { grainA: 0.04, edge: null }); x.restore(); }
  withShadow(x, 6, 0.2); piece(x, cutCircle(0, 0, 56, 56, 909, 0.8, 34), C.yellow, { margin: 3, grainA: 0.05 }); noShadow(x);
  x.restore();
  // paper clouds + gulls
  for (const [cx, cy, s] of [[470, 540, 1], [850, 600, 0.8]]) {
    withShadow(x, 6, 0.18);
    piece(x, cutPoly([[cx - 90 * s, cy + 20 * s], [cx - 80 * s, cy - 10 * s], [cx - 40 * s, cy - 30 * s], [cx, cy - 44 * s], [cx + 50 * s, cy - 30 * s], [cx + 90 * s, cy - 6 * s], [cx + 96 * s, cy + 20 * s]], 920 + cx, 1.2, 12), '#FFFDF8', { margin: 0, grainA: 0.05 });
    noShadow(x);
  }
  x.strokeStyle = C.ink; x.lineWidth = 4; x.lineCap = 'round';
  for (const [gx, gy, s] of [[640, 520, 1], [700, 548, 0.8]]) { x.beginPath(); x.moveTo(gx - 18 * s, gy); x.quadraticCurveTo(gx - 9 * s, gy - 12 * s, gx, gy); x.quadraticCurveTo(gx + 9 * s, gy - 12 * s, gx + 18 * s, gy); x.stroke(); }
  // the sea (paper strips)
  const sg = x.createLinearGradient(0, HORIZON, 0, WATER_Y);
  sg.addColorStop(0, '#2F56C4'); sg.addColorStop(1, '#3D7CE2');
  x.fillStyle = sg; x.fillRect(BOOK.x, HORIZON, BOOK.w, WATER_Y - HORIZON + 10);
  for (const [yy, col, ph] of [[740, '#3A6AD2', 0.4], [810, '#4683E4', 1.7], [880, '#58A0EE', 2.9]]) {
    const line = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 20) line.push([xx, yy + 8 * Math.sin(xx * 0.02 + ph)]);
    piece(x, cutPoly([...line, [BOOK.x + BOOK.w, WATER_Y + 10], [BOOK.x, WATER_Y + 10]], 930 + yy, 0.8, 14), col, { grainA: 0.05, edge: 'rgba(6,242,249,0.25)' });
  }
  // sand: wet band, dry sand
  const dg = x.createLinearGradient(0, WATER_Y, 0, BOOK.bot);
  dg.addColorStop(0, '#F4D69C'); dg.addColorStop(1, '#E8BF7B');
  x.fillStyle = dg; x.fillRect(BOOK.x, WATER_Y, BOOK.w, BOOK.bot - WATER_Y + 4);
  x.fillStyle = '#DDB47A'; x.beginPath(); x.moveTo(BOOK.x, WATER_Y);
  for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 20) x.lineTo(xx, WATER_Y + 30 + 6 * Math.sin(xx * 0.03)); x.lineTo(BOOK.x + BOOK.w, WATER_Y); x.closePath(); x.fill();
  // foam line at the waterline
  x.fillStyle = '#FFFFFF'; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 26) { x.beginPath(); x.arc(xx, WATER_Y + 2 + 3 * Math.sin(xx * 0.3), 10, 0, Math.PI * 2); x.fill(); }
  const r = rng(61);
  for (let k = 0; k < 260; k++) { x.fillStyle = `rgba(160,110,50,${0.12 + 0.15 * r()})`; x.beginPath(); x.arc(BOOK.x + r() * BOOK.w, WATER_Y + 40 + r() * (BOOK.bot - WATER_Y - 40), 1 + 2 * r(), 0, Math.PI * 2); x.fill(); }
  // starfish (bottom left), shells, seaweed — decoration only
  x.save(); x.translate(100, 1440); x.rotate(0.3); withShadow(x, 5, 0.25);
  const star = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 16 : 40; star.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  piece(x, cutPoly(star, 940, 0.6, 8), C.orange, { margin: 2.5, grainA: 0.06 }); noShadow(x); x.restore();
  for (const [sx, sy, col, rot] of [[590, 1468, '#FFC4D6', -0.2], [70, 1180, '#FFFFFF', 0.4]]) {
    x.save(); x.translate(sx, sy); x.rotate(rot); withShadow(x, 4, 0.2);
    x.fillStyle = col; x.beginPath(); x.moveTo(0, 10); x.arc(0, 10, 18, Math.PI * 1.1, Math.PI * 1.9); x.closePath(); x.fill(); noShadow(x);
    x.strokeStyle = 'rgba(150,80,90,0.5)'; x.lineWidth = 1.5; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(0, 10); x.lineTo(k * 7, -6); x.stroke(); } x.restore();
  }
  x.strokeStyle = '#3E9B5A'; x.lineWidth = 7; x.lineCap = 'round';
  for (const [a, l] of [[-0.5, 50], [-0.1, 64], [0.4, 46]]) { x.beginPath(); x.moveTo(1010, 1180); x.quadraticCurveTo(1010 + Math.sin(a) * l * 0.5 + 12, 1180 - l * 0.6, 1010 + Math.sin(a) * l, 1180 - l); x.stroke(); }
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
const HEADLINES = { A: ['SAVE THE', 'CASTLE!'], B: ['BIG WAVE,', 'TINY CRAB!'] };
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
  // out-of-focus beach toys at the bottom (closest depth layer): a violet bucket and an orange spade
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  x.fillStyle = 'rgba(57,12,214,0.92)'; x.beginPath(); x.moveTo(-40, 1730); x.lineTo(150, 1730); x.lineTo(130, 1960); x.lineTo(-20, 1960); x.closePath(); x.fill();
  x.fillStyle = 'rgba(209,152,250,0.95)'; x.fillRect(-46, 1716, 202, 24);
  x.strokeStyle = 'rgba(248,111,3,0.95)'; x.lineWidth = 26; x.beginPath(); x.moveTo(1120, 1660); x.lineTo(1010, 1820); x.stroke();
  x.fillStyle = 'rgba(248,111,3,0.95)'; x.beginPath(); x.ellipse(990, 1860, 60, 80, 0.6, 0, Math.PI * 2); x.fill();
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
