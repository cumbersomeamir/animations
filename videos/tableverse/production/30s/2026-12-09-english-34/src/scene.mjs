// "Light the Bridge!" (counting in twos on a number line — jumps and posts: a 14 m bridge with a post every 2 m is
// 7 jumps of 2 m, 7 × 2 = 14, but it has 8 posts, 0 to 14: always one more post than jumps) — Pop-up Counting Storybook
// (english-34). Entertainment first: a fox must take its four wagons of kits across a pitch-dark bridge; two eyes glow
// in the dark (only a sleepy owl). The four wagons carry two lanterns each: eight. The fox hops the bridge in twos,
// hanging a lantern on every landing post — 2, 4 … 14: seven jumps, done! — but one lantern is left and the start is
// still dark. Count the posts: eight! The eighth lantern goes on post 0 and the wagons roll across the glowing bridge.
// Beat-synced cuts (100 bpm); sharp close-ups.
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A close on the frightened fox at the mouth of the dark bridge, two
// glowing eyes ahead: "TOO DARK!"; THUMB_CAND=B the wide bridge at the uh-oh moment, seven lanterns lit, the start
// dark: "1 LANTERN LEFT?"); the winner is the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawFox, drawKit } from './fox.mjs';
import { drawLantern, lanternHalo, drawPost, drawTag, drawWagon, drawOwl, WOOD, WOOD_DK, WOOD_LT } from './bridge.mjs';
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
const DECK = 1100; // deck top: feet stand here
const PX = (k) => 296 + 99 * k; // posts at 0, 2, 4 … 14 m (k = 0..7): 99 px = 2 m
const POST_H = 128;
const HOOK = (k) => [PX(k) + 24, DECK - POST_H + 18]; // lantern ring hangs here
const LAN_S = 0.85;
const TAG_Y = 1162, PCOUNT_Y = 1216, JCOUNT_Y = 1078, ARROW_Y = 1266, BRACKET_Y = 1216;
const FOX_S = 0.58;
const FOX_AT = (k) => PX(k) - 36; // where the fox stands to hang lantern k
const OWL_POST = [PX(0), DECK - POST_H - 8];
const OWL_DARK = [PX(1), DECK - POST_H - 8]; // the glowing eyes in the hook: the owl sits on post 1, in the dark
// the wagon queue on the cliff path (receding), and where each one rolls to on the bridge
const WAGONS = [
  { x: 186, y: 1102, s: 0.6, col: '#911FF9', to: 790 },
  { x: 128, y: 1063, s: 0.5, col: '#F86F03', to: 665 },
  { x: 84, y: 1031, s: 0.42, col: '#17AFA3', to: 540 },
  { x: 52, y: 1005, s: 0.35, col: '#E8B400', to: 415 },
];
const ARC_H = 40; // jump-arc height above the deck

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
const sf = (f) => (CAND === 'B' && f < 54 ? 532 : f); // candidate B's frame 0 shows the story at the uh-oh moment

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 1.08, fx: 540, fy: 1004 }; // candidate B: the wide bridge, start still dark
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  if (z > 1.06) fx = clamp(fx, BOOK.x + 540 / z, BOOK.x + BOOK.w - 540 / z); // keep the close shots inside the page
  const sh = 5 * Math.max(0, 1 - Math.abs(f - T.HOOT1 - 1) / 8) * (f >= T.HOOT1 ? 1 : 0); // the hoot jolts the camera
  return { z, fx: fx + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ lantern bookkeeping
// lantern i (0..7) starts on wagon floor(i/2) (front pole for even i, back pole for odd i); it hops onto the fox's stick at
// LOAD + 3i; lanterns 1..7 (the k-th hang) leave the stick in the hops; the last one goes on post 0 at HANG8.
const loadT = (i) => T.LOAD + 3 * i;
const FLY = 7;
function stickCount(f) {
  let n = 0;
  for (let i = 0; i < 8; i++) if (f >= loadT(i) + FLY) n++;
  for (let k = 1; k <= 7; k++) if (f >= T.HANG(k) - FLY) n--;
  if (f >= T.HANG8 - FLY) n--;
  return Math.max(0, n);
}
const postLit = (k, f) => (k === 0 ? E.outCubic(prog(T.HANG8, T.HANG8 + 8, f)) : E.outCubic(prog(T.HANG(k), T.HANG(k) + 8, f)));
const onPost = (k, f) => (k === 0 ? f >= T.HANG8 : f >= T.HANG(k));

// ------------------------------------------------------------------ the fox
function foxState(f) {
  const q = { x: FOX_AT(0), y: DECK, s: FOX_S, dir: 1, eyes: 'open', mouth: 'smile', armL: 15, armR: 15, look: [0.6, 0], t: f };
  if (f < T.FRIGHT[0]) { Object.assign(q, { bristle: 0.85, eyes: 'wide', mouth: 'wobble', look: [1, -0.2], rot: -5, armL: 40, armR: 40, squashX: 1.03 }); q.rot += 1.2 * Math.sin(f * 1.9); }
  else if (f < T.FRIGHT[1]) {
    const u = prog(T.FRIGHT[0] + 2, T.FRIGHT[1] - 2, f);
    Object.assign(q, { bristle: 1, eyes: 'wide', mouth: 'o', look: [1, -0.4], armL: 150, armR: 150, hop: 64 * Math.sin(Math.PI * u), rot: -8 * Math.sin(Math.PI * u) });
    if (f > T.FRIGHT[1] - 3) { q.squashY = 0.9; q.squashX = 1.08; }
  } else if (f < 54) {
    Object.assign(q, { bristle: clamp(1 - (f - T.FRIGHT[1]) / 10), eyes: f > 44 ? 'happy' : 'wide', mouth: 'grin', look: [0.6, -0.8], armL: 30, armR: 30 });
  } else if (f < 162) {
    q.look = [1, 0.1]; q.mouth = 'smile';
    if (f >= T.BRACKET2 - 6 && f < 160) { q.armR = 95; q.look = [1, 0.2]; }
    if (f % 70 < 3) q.eyes = 'closed';
  } else if (f < 252) {
    q.dir = f < 246 ? -1 : 1; q.look = [0.5, -0.4]; q.mouth = 'grin'; q.eyes = 'happy';
    if (f >= 206) { q.stick = stickCount(f); q.mouth = f >= T.LOAD ? 'open' : 'grin'; q.eyes = f >= T.LOAD ? 'open' : 'happy'; q.look = [0.6, -0.8]; q.stickRaise = 0.3 * pulse(f, loadT(0), 30); }
  } else if (f < 288) {
    q.stick = stickCount(f); q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, 0];
    q.armL = f >= T.POINT ? lerp(15, 100, E.outBack(prog(T.POINT, T.POINT + 6, f))) : 15;
    if (f >= T.CROUCH[0]) { const u = prog(T.CROUCH[0], T.CROUCH[1], f); q.squashY = 1 - 0.1 * Math.sin(Math.PI * u); q.squashX = 1 + 0.06 * Math.sin(Math.PI * u); q.armL = 30; }
  } else if (f < 432) {
    q.stick = stickCount(f); q.eyes = 'happy'; q.mouth = 'open';
    let k = 0; for (let j = 1; j <= 7; j++) if (f >= T.LAND(j) - T.HOP_LEN) k = j;
    if (k === 0) { q.x = FOX_AT(0); q.eyes = 'determined'; q.mouth = 'grin'; }
    else {
      const t0 = T.LAND(k) - T.HOP_LEN, t1 = T.LAND(k);
      if (f < t1) { const u = E.inOutSine(prog(t0, t1, f)); q.x = lerp(FOX_AT(k - 1), FOX_AT(k), u); q.hop = 50 * Math.sin(Math.PI * u); q.rot = 8 * Math.sin(Math.PI * u) - 4; q.armL = 140; }
      else { q.x = FOX_AT(k); const s = f - t1; if (s < 4) { q.squashY = 0.9 + 0.025 * s; q.squashX = 1.06 - 0.015 * s; } q.stickRaise = pulse(f, t1 - 2, 12); }
    }
  } else if (f < 486) {
    q.x = FOX_AT(7); q.stick = stickCount(f); q.eyes = 'happy'; q.mouth = 'grin'; q.look = [-0.5, 0];
    if (f >= T.DONE - 4) { q.eyes = 'closed'; q.mouth = 'grin'; q.armL = 60 + 50 * Math.sin((f - T.DONE) * 0.9); q.rot = -3; }
  } else if (f < 576) {
    q.x = FOX_AT(7); q.stick = stickCount(f); q.eyes = f >= T.UHOH ? 'wide' : 'happy'; q.mouth = f >= T.UHOH ? 'o' : 'grin';
    q.look = f >= T.UHOH ? [-1, -0.8] : [0, 0];
    if (f >= T.UHOH) q.stickRaise = E.outBack(prog(T.UHOH, T.UHOH + 8, f)) * (1 - prog(T.UHOH + 40, T.UHOH + 50, f));
    if (f >= T.UHOH + 30) { q.dir = -1; q.eyes = 'worried'; q.mouth = 'wobble'; q.look = [1, 0]; }
  } else if (f < T.ZIP[0]) {
    q.x = FOX_AT(7); q.dir = -1; q.stick = stickCount(f); q.eyes = f >= T.EIGHT ? 'wide' : 'worried'; q.mouth = f >= T.EIGHT ? 'open' : 'wobble'; q.look = [1, 0.3];
    if (f >= T.EIGHT) q.armL = 150;
  } else if (f < 720) {
    const u = E.inOutCubic(prog(T.ZIP[0], T.ZIP[1], f));
    q.x = lerp(FOX_AT(7), FOX_AT(0), u); q.dir = -1; q.stick = stickCount(f); q.eyes = 'determined'; q.mouth = 'grin';
    q.rot = -10 * Math.sin(Math.PI * u); q.hop = 8 * Math.abs(Math.sin(f * 0.9)) * (u < 1 ? 1 : 0); q.armL = 160;
    if (f >= T.ZIP[1]) { q.dir = 1; q.rot = 0; q.hop = 0; }
  } else if (f < 756) {
    q.x = FOX_AT(0); q.stick = f < T.HANG8 + 10 ? stickCount(f) : undefined; q.eyes = f >= T.HANG8 ? 'happy' : 'determined'; q.mouth = f >= T.HANG8 ? 'laugh' : 'grin'; q.look = [0.8, -0.6];
    if (f < T.HANG8 + 10) q.stickRaise = pulse(f, T.HANG8 - 8, 16);
    if (f >= T.HANG8 + 10) { q.armL = q.armR = 150; q.hop = 16 * Math.abs(Math.sin((f - T.HANG8) * 0.3)); }
  } else {
    const u = E.inOutSine(prog(T.CROSS[0], T.CROSS[1], f));
    q.x = lerp(FOX_AT(0), 905, u); q.eyes = 'happy'; q.mouth = 'laugh'; q.armL = 140; q.armR = 30;
    q.hop = 14 * Math.abs(Math.sin(f * 0.45)) * (u > 0 && u < 1 ? 1 : 0);
  }
  if (q.stick === 1 && f >= T.UHOH - 4) q.stickLanternS = 0.6 + 0.35 * E.outBack(prog(T.UHOH - 4, T.UHOH + 4, f)) + 0.12 * pulse(f, T.LEFT1, 16);
  if (CAND === 'B' && f === 532) Object.assign(q, { x: FOX_AT(7), dir: -1, eyes: 'worried', mouth: 'wobble', look: [1, 0], stick: 1 });
  q.tailSwish = 0.3 * Math.sin(f * 0.12);
  return q;
}

// ------------------------------------------------------------------ the owl
function owlState(f) {
  const o = { x: OWL_POST[0], y: OWL_POST[1], s: 0.62, eyes: 'half', flap: 0, dir: 1, look: [0.5, 0.3] };
  if (f < T.OWL_FLY[0]) {
    Object.assign(o, { x: OWL_DARK[0], y: OWL_DARK[1], eyes: f >= T.BLINK && f < T.BLINK + 3 ? 'closed' : 'open', look: [-1, 0.1], hoot: f >= T.HOOT1 && f < T.HOOT1 + 10, dark: true });
  } else if (f < T.OWL_FLY[1]) {
    const u = E.inOutSine(prog(T.OWL_FLY[0], T.OWL_FLY[1], f));
    const p = arcPt(OWL_DARK, OWL_POST, u, 40);
    Object.assign(o, { x: p[0], y: p[1], flap: 0.5 + 0.5 * Math.sin(f * 1.6), eyes: 'open', dir: -1, look: [-0.5, 0.5] });
  } else {
    if (f % 60 < 3) o.eyes = 'closed';
    if (f >= T.DARK && f < 600) { o.eyes = f >= T.HOOT2 - 2 && f < T.HOOT2 + 10 ? 'wide' : 'open'; o.hoot = f >= T.HOOT2 && f < T.HOOT2 + 12; o.look = [0.8, 0.2]; }
    if (f >= 600 && f < T.HANG8) { o.eyes = 'open'; o.look = [0.8, 0.4]; }
    if (f >= T.HANG8 && f < 800) { o.eyes = 'closed'; o.flap = f < T.HANG8 + 20 ? 0.5 + 0.5 * Math.sin(f * 1.2) : 0; o.hoot = f >= 772 && f < 784; }
  }
  return o;
}

// ------------------------------------------------------------------ the wagons and kits
function wagonState(i, f) {
  const w = WAGONS[i];
  const st = { x: w.x, y: w.y, s: w.s, bob: 0, wheel: 0 };
  if (f >= T.WAG_BOUNCE + 4 * i && f < T.WAG_BOUNCE + 4 * i + 10) st.bob = 12 * Math.sin(Math.PI * (f - T.WAG_BOUNCE - 4 * i) / 10);
  if (f >= T.CROSS[0]) {
    const u = E.inOutSine(prog(T.CROSS[0] + 2 * i, T.CROSS[1] - 4 + 2 * i, f));
    st.x = lerp(w.x, w.to, u); st.y = lerp(w.y, DECK + 2, Math.min(1, u * 3)); st.s = lerp(w.s, 0.6, Math.min(1, u * 3));
    st.wheel = (st.x - w.x) / 22; st.bob = u > 0 && u < 1 ? 3 * Math.abs(Math.sin(f * 0.8 + i)) : 0;
  }
  return st;
}
function kitState(i, f) {
  const q = { eyes: 'open', mouth: 'smile', look: [0.6, -0.2], seed: i };
  if (f < 54) { q.eyes = 'wide'; q.mouth = 'o'; q.look = [1, 0]; }
  else if (f >= 162 && f < 252) { q.eyes = f >= T.LANT_FLASH ? 'happy' : 'open'; q.mouth = 'open'; q.look = [0.3, -1]; }
  if (f >= T.DARK - 4 && f < 590) { q.eyes = 'wide'; q.mouth = 'wobble'; q.rot = 4 * Math.sin(f * 2.1 + i); q.look = [1, 0]; }
  if (f >= T.HANG8 && f < 812) { q.eyes = 'happy'; q.mouth = 'laugh'; q.pawsUp = f >= T.HANG8 + 2 ? 1 : 0; q.hop = 8 * Math.abs(Math.sin((f - T.HANG8) * 0.35 + i)); }
  if (i % 2 && f % 90 < 3) q.eyes = 'closed';
  return q;
}
function wagonLanterns(i, f) {
  // lantern 2i (front) and 2i + 1 (back) stay on the wagon until they hop onto the stick
  return [0, 1].map((j) => (f < loadT(2 * i + j) ? 1 : null));
}

// ------------------------------------------------------------------ lights + darkness
let DARKBUF = null;
function lights(f) {
  const L = []; // [x, y, r, a]
  for (let i = 0; i < 4; i++) {
    const w = wagonState(i, f), lt = wagonLanterns(i, f);
    const pts = [[w.x + 58 * w.s, w.y - (132 + w.bob) * w.s], [w.x - 42 * w.s, w.y - (132 + w.bob) * w.s]];
    lt.forEach((v, j) => { if (v) L.push([pts[j][0], pts[j][1] + 30 * w.s, 150 * w.s / 0.6, 1]); });
  }
  const q = foxState(f), n = q.stick || 0;
  if (n > 0) { const a = foxSlotPos(q, 0), b = foxSlotPos(q, n - 1); L.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 20, 110 + 10 * n, 1]); }
  for (let k = 0; k < 8; k++) { const a = postLit(k, f); if (a > 0) { const h = HOOK(k); L.push([h[0], h[1] + 34, 190, a]); } }
  // lanterns in flight
  for (const fl of flights(f)) L.push([fl.p[0], fl.p[1] + 20, 100, 1]);
  return L;
}
function drawDarkness(ctx, f) {
  if (!DARKBUF) DARKBUF = createCanvas(W, BOOK.bot + 4);
  const x = DARKBUF.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'source-over';
  x.clearRect(0, 0, W, BOOK.bot + 4);
  const g = x.createLinearGradient(0, BOOK.y, 0, BOOK.bot);
  g.addColorStop(0, 'rgba(8,4,40,0.18)'); g.addColorStop(0.36, 'rgba(8,4,40,0.52)'); g.addColorStop(0.52, 'rgba(8,4,40,0.76)'); g.addColorStop(1, 'rgba(6,3,30,0.8)');
  x.fillStyle = g; x.fillRect(0, BOOK.y, W, BOOK.bot - BOOK.y + 4);
  x.globalCompositeOperation = 'destination-out';
  for (const [lx, ly, r, a] of lights(f)) {
    const rg = x.createRadialGradient(lx, ly, 0, lx, ly, r);
    rg.addColorStop(0, `rgba(0,0,0,${a})`); rg.addColorStop(0.55, `rgba(0,0,0,${0.75 * a})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = rg; x.beginPath(); x.arc(lx, ly, r, 0, Math.PI * 2); x.fill();
  }
  x.globalCompositeOperation = 'source-over';
  ctx.drawImage(DARKBUF, 0, 0);
}

// ------------------------------------------------------------------ lanterns in flight (wagon → stick, stick → post)
// the k-th lantern slot on the fox's stick, in world coords (mirrors drawFox's stick geometry)
function foxSlotPos(q, k) {
  const s = q.s, dir = q.dir ?? 1, rz = clamp(q.stickRaise || 0), r = (q.rot || 0) * D2R;
  const paw = [lerp(26, 34, rz), lerp(-104, -150, rz)], end = [lerp(-150, -60, rz), lerp(-196, -290, rz)];
  const u = 0.92 - 0.1 * k;
  const X = lerp(paw[0], end[0], u) * s * dir * (q.squashX ?? 1), Y = lerp(paw[1], end[1], u) * s * (q.squashY ?? 1);
  return [q.x + X * Math.cos(r) - Y * Math.sin(r), q.y - (q.hop || 0) + X * Math.sin(r) + Y * Math.cos(r)];
}
function flights(f) {
  const out = [];
  const q = foxState(f);
  const foxSlot = (k) => foxSlotPos(q, k);
  for (let i = 0; i < 8; i++) {
    const t0 = loadT(i);
    if (f >= t0 && f < t0 + FLY) {
      const w = wagonState(Math.floor(i / 2), f);
      const a = i % 2 === 0 ? [w.x + 58 * w.s, w.y - 132 * w.s] : [w.x - 42 * w.s, w.y - 132 * w.s];
      const b = foxSlot(i);
      out.push({ p: arcPt(a, b, E.inOutSine(prog(t0, t0 + FLY, f)), 60), s: lerp(0.9 * w.s, 0.6 * FOX_S, prog(t0, t0 + FLY, f)) });
    }
  }
  const hangs = [1, 2, 3, 4, 5, 6, 7].map((k) => [k, T.HANG(k)]).concat([[0, T.HANG8]]);
  for (const [k, th] of hangs) {
    if (f >= th - FLY && f < th) {
      const n = stickCount(th - FLY - 1);
      const a = foxSlot(Math.max(0, n - 1)), b = HOOK(k);
      out.push({ p: arcPt(a, b, E.inOutSine(prog(th - FLY, th, f)), 50), s: lerp(0.6 * FOX_S, LAN_S, prog(th - FLY, th, f)) });
    }
  }
  return out;
}

// ------------------------------------------------------------------ number-line marks: tags, arcs, counters, arrow
function drawTags(ctx, f) {
  for (let k = 0; k < 8; k++) {
    const s = popIn(f, T.TAGS + 3 * k);
    if (s <= 0.01) continue;
    const lit = onPost(k, f);
    const hl = f >= T.PCOUNT(k) && f < T.PLUS1 + 40 ? 1 : 0;
    drawTag(ctx, PX(k), TAG_Y, String(2 * k), lit || hl ? C.violet : '#8E80C8', s * (1 + 0.15 * pulse(f, T.PCOUNT(k), 10)), true, { fill: lit ? '#FFF4C8' : '#E9E4FA', ink: lit ? C.deep : '#4A3F86' });
  }
}
function jumpDone(k, f) { return f >= T.LAND(k) - T.HOP_LEN; }
function drawArcs(ctx, f) {
  // the hop trail: one dashed arc per jump of 2 m, from landing spot to landing spot
  for (let k = 1; k <= 7; k++) {
    if (!jumpDone(k, f)) continue;
    const u = clamp(prog(T.LAND(k) - T.HOP_LEN, T.LAND(k), f));
    const a = [FOX_AT(k - 1) + 4, DECK - 6], b = [FOX_AT(k) + 4, DECK - 6];
    const glow = f >= T.JCOUNT(k - 1) && f < 760 ? 1 : 0;
    ctx.save();
    ctx.strokeStyle = glow ? '#7FF3FF' : 'rgba(220,240,255,0.85)'; ctx.lineWidth = glow ? 5.5 : 4; ctx.setLineDash([10, 9]); ctx.lineCap = 'round';
    if (glow) { ctx.shadowColor = 'rgba(80,240,255,0.9)'; ctx.shadowBlur = 14; }
    ctx.beginPath();
    for (let j = 0; j <= 30 * u; j++) { const p = arcPt(a, b, j / 30, ARC_H); j ? ctx.lineTo(...p) : ctx.moveTo(...p); }
    ctx.stroke(); ctx.setLineDash([]);
    if (u >= 1) { const e = arcPt(a, b, 0.97, ARC_H); ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(e[0] - 9, e[1] - 10); ctx.lineTo(e[0] + 4, e[1] - 12); ctx.fill(); }
    ctx.restore();
    const cs = popIn(f, T.JCOUNT(k - 1), 6);
    if (cs > 0.01 && f < 760) drawTag(ctx, (a[0] + b[0]) / 2, JCOUNT_Y - 4, String(k), '#0A93B8', cs, false, { fill: '#DDFBFF', ink: '#05607A' });
  }
}
function drawPostCounts(ctx, f) {
  for (let k = 0; k < 8; k++) {
    const s = popIn(f, T.PCOUNT(k), 6);
    if (s <= 0.01 || f >= 760) continue;
    const pp = pulse(f, T.EIGHT, 14) + pulse(f, T.POSTS_GLOW, 14);
    drawTag(ctx, PX(k), PCOUNT_Y, String(k + 1), '#C98A00', s * (1 + 0.18 * pp), false, { fill: '#FFF07A', ink: '#5A3A00' });
    // the post glows when counted
    const ga = clamp(1 - (f - T.PCOUNT(k)) / 24) * 0.8 + 0.5 * pp;
    if (ga > 0.02) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,235,110,${ga})`; ctx.lineWidth = 6; ctx.shadowColor = 'rgba(255,220,80,0.9)'; ctx.shadowBlur = 14;
      ctx.strokeRect(PX(k) - 12, DECK - POST_H - 10, 24, POST_H + 50);
      ctx.restore();
    }
  }
  // "+1": the extra post
  const ps = popIn(f, T.PLUS1, 7);
  if (ps > 0.01 && f < 760) {
    ctx.save(); ctx.translate(PX(0) - 58, PCOUNT_Y + 2); ctx.scale(ps, ps);
    withShadow(ctx, 4, 0.3);
    piece(ctx, cutPoly(roundRectPts(-34, -22, 68, 44, 14), 3901, 0.4, 8), C.orange, { margin: 2.5, grainA: 0.04 });
    noShadow(ctx); label(ctx, '+1', 0, 2, 30, { fill: '#FFFDF8' });
    ctx.restore();
  }
}
function drawMeasure(ctx, f) {
  // 14 m arrow under the bridge, and the 2 m bracket between the first two posts (S2–S3 only)
  const out = 1 - prog(156, 162, f);
  const a = E.outCubic(prog(T.ARROW14[0], T.ARROW14[1], f)) * out;
  if (a > 0.01 && f < 252) {
    const x0 = PX(0), x1 = lerp(PX(0), PX(7), a);
    ctx.save(); ctx.globalAlpha *= out;
    ctx.strokeStyle = '#FFF4C8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, ARROW_Y); ctx.lineTo(x1, ARROW_Y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, ARROW_Y - 16); ctx.lineTo(x0, ARROW_Y + 16); ctx.stroke();
    ctx.fillStyle = '#FFF4C8'; ctx.beginPath(); ctx.moveTo(x1 + 6, ARROW_Y); ctx.lineTo(x1 - 16, ARROW_Y - 12); ctx.lineTo(x1 - 16, ARROW_Y + 12); ctx.fill();
    if (a > 0.6) {
      const s = popIn(f, T.ARROW14[0] + 12, 7);
      ctx.save(); ctx.translate((PX(0) + PX(7)) / 2, ARROW_Y); ctx.scale(s, s);
      withShadow(ctx, 4, 0.3);
      piece(ctx, cutPoly(roundRectPts(-62, -26, 124, 52, 16), 3902, 0.4, 8), '#FFFDF8', { margin: 2.5, grainA: 0.04, edge: C.violet });
      noShadow(ctx); label(ctx, '14 m', 0, 2, 34, { fill: C.deep });
      ctx.restore();
    }
    ctx.restore();
  }
  const b = popIn(f, T.BRACKET2, 7) * out;
  if (b > 0.01 && f < 252) {
    ctx.save(); ctx.globalAlpha *= out;
    ctx.strokeStyle = '#7FF3FF'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const y = BRACKET_Y;
    ctx.beginPath(); ctx.moveTo(PX(0), y - 12); ctx.lineTo(PX(0), y); ctx.lineTo(PX(1), y); ctx.lineTo(PX(1), y - 12); ctx.stroke();
    ctx.translate((PX(0) + PX(1)) / 2, y + 2); ctx.scale(b, b);
    withShadow(ctx, 4, 0.3);
    piece(ctx, cutPoly(roundRectPts(-40, -6, 80, 40, 12), 3903, 0.4, 8), '#DDFBFF', { margin: 2.5, grainA: 0.04 });
    noShadow(ctx); label(ctx, '2 m', 0, 15, 27, { fill: '#05607A' });
    ctx.restore();
  }
}

// ------------------------------------------------------------------ bits of acting
function drawFright(ctx, f, q) {
  if (f >= T.FRIGHT[1] || CAND === 'B') return;
  ctx.save(); ctx.strokeStyle = '#FFF4C8'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  const cy = q.y - (q.hop || 0) - 110;
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const bx = q.x + sx * (62 + 4 * Math.sin(f * 2 + k)), by = cy + k * 20; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + sx * 14, by - 6); ctx.stroke(); }
  ctx.restore();
}
function drawGhostLantern(ctx, f) {
  // the empty hook on post 0: a dashed lantern outline pulses while the start is still dark
  const a = clamp((f - T.DARK) / 6) * (1 - prog(T.HANG8 - 6, T.HANG8, f));
  if (a <= 0.01) return;
  const [hx, hy] = HOOK(0), s = LAN_S * (1 + 0.06 * Math.sin(f * 0.35));
  ctx.save(); ctx.globalAlpha *= a * (0.65 + 0.35 * Math.sin(f * 0.35)); ctx.translate(hx, hy); ctx.scale(s, s);
  ctx.strokeStyle = '#FFF4C8'; ctx.lineWidth = 3.5; ctx.setLineDash([7, 6]); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(12, 8); ctx.lineTo(17, 18); ctx.lineTo(16, 51); ctx.lineTo(10, 58); ctx.lineTo(-10, 58); ctx.lineTo(-16, 51); ctx.lineTo(-17, 18); ctx.closePath(); ctx.stroke();
  ctx.setLineDash([]); label(ctx, '?', 0, 36, 30, { fill: '#FFF4C8' });
  ctx.restore();
}
function drawLeftTag(ctx, f, q) {
  // "1 lantern left": a yellow "1" pops beside the last lantern on the stick
  const s = popIn(f, T.LEFT1, 7) * (1 - prog(T.DARK - 8, T.DARK - 2, f));
  if (s <= 0.01 || !(q.stick > 0)) return;
  const p = foxSlotPos(q, 0), side = q.dir === -1 ? 1 : -1;
  drawTag(ctx, p[0] + side * 44, p[1] + 22, '1', '#C98A00', s * (1 + 0.15 * pulse(f, T.LEFT1 + 4, 12)), true, { fill: '#FFF07A', ink: '#5A3A00' });
}
function drawZipLines(ctx, f, q) {
  if (f < T.ZIP[0] || f >= T.ZIP[1] + 2) return;
  ctx.save(); ctx.strokeStyle = 'rgba(255,244,200,0.75)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const y = q.y - 30 - k * 26; ctx.beginPath(); ctx.moveTo(q.x + 40, y); ctx.lineTo(q.x + 110 + 20 * k, y); ctx.stroke(); }
  ctx.restore();
}
function drawHoot(ctx, f, o) {
  for (const t0 of [T.HOOT1, T.HOOT2, 772]) {
    const t = f - t0;
    if (t < 0 || t > 16) continue;
    const a = Math.sin(Math.PI * t / 16);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(o.x + 50, o.y - 90 - t * 1.5);
    label(ctx, 'hoo!', 0, 0, 30, { fill: '#FFF4C8' });
    ctx.restore();
  }
}
function drawSparkles(ctx, f) {
  for (const [t0, x, y] of [[T.DONE, FOX_AT(7) + 20, 960], [T.HANG8 + 4, HOOK(0)[0], HOOK(0)[1] + 30], [T.JUST, 640, 1000]]) {
    const t = f - t0;
    if (t < 0 || t > 20) continue;
    for (let k = 0; k < 6; k++) { const an = k * 1.05 + t * 0.05, r = 20 + t * 3.2; sparkle(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r, 10 * (1 - t / 20) + 3, k % 2 ? C.yellow : '#FFFDF8'); }
  }
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.DARK && f < 600) { st.eyes = 'open'; st.mouth = 'o'; }
  if (f >= T.HANG8 + 4 && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.HANG8) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  const q = foxState(f);
  const o = owlState(f);
  const hideA = HIDE && CAND !== 'B' && f0 < T.FRIGHT[0];
  const hideB = HIDE && CAND === 'B' && f0 < 54;
  // ---- post lanterns (on their hooks)
  for (let k = 0; k < 8; k++) if (onPost(k, f)) { const h = HOOK(k); drawLantern(ctx, h[0], h[1], LAN_S, postLit(k, f), { rot: 0.05 * Math.sin(f * 0.07 + k) }); }
  // ---- wagons (far to near) with their kits
  for (let i = 3; i >= 0; i--) {
    const w = wagonState(i, f), kq = kitState(i, f);
    drawWagon(ctx, w.x, w.y, w.s, WAGONS[i].col, { bob: w.bob, wheel: w.wheel, seed: i, lanterns: wagonLanterns(i, f), kit: (x) => drawKit(x, 0, -104, 0.42, kq) });
  }
  // ---- the owl
  if (!(hideA && f < T.OWL_FLY[0])) { ctx.save(); if (o.dark) ctx.globalAlpha *= 0.22; drawOwl(ctx, o); ctx.restore(); }
  // ---- the fox
  if (!hideA && !hideB) {
    drawZipLines(ctx, f, q);
    drawFox(ctx, q);
  }
  // ---- lanterns in flight
  for (const fl of flights(f)) drawLantern(ctx, fl.p[0], fl.p[1], fl.s, 1);
  // ---- darkness, then light
  drawDarkness(ctx, f);
  for (let k = 0; k < 8; k++) if (onPost(k, f)) { const h = HOOK(k); lanternHalo(ctx, h[0], h[1], LAN_S, postLit(k, f), 150); }
  for (let i = 0; i < 4; i++) { const w = wagonState(i, f), lt = wagonLanterns(i, f); const pts = [[w.x + 58 * w.s, w.y - (132 + w.bob) * w.s], [w.x - 42 * w.s, w.y - (132 + w.bob) * w.s]]; lt.forEach((v, j) => { if (v) lanternHalo(ctx, pts[j][0], pts[j][1], 0.9 * w.s, 1 + 0.6 * pulse(f, T.LANT_FLASH + 4 * i, 12), 110); }); }
  for (let k = 0; k < (q.stick || 0); k++) { const p = foxSlotPos(q, k); lanternHalo(ctx, p[0], p[1] - 8, 0.6 * FOX_S, 0.32 + 0.9 * pulse(f, T.LEFT1, 16), 90); }
  // the owl's eyes glow when it sits in the dark
  const inDark = f < T.OWL_FLY[0] || (f >= T.DARK - 4 && f < T.HANG8);
  if (inDark && !(hideA && f < T.OWL_FLY[0])) drawOwl(ctx, { ...o, eyesOnly: true, glow: true });
  // re-draw the in-flight lanterns and the stick lanterns above the darkness (they are light sources)
  for (const fl of flights(f)) drawLantern(ctx, fl.p[0], fl.p[1], fl.s, 1);
  // ---- number-line marks (luminous paint: readable in the dark)
  drawMeasure(ctx, f);
  drawTags(ctx, f);
  drawArcs(ctx, f);
  drawPostCounts(ctx, f);
  drawGhostLantern(ctx, f);
  if (!hideB) drawLeftTag(ctx, f, q);
  if (!hideA) drawFright(ctx, f, q);
  drawHoot(ctx, f, o);
  drawSparkles(ctx, f);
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
  x.fillStyle = 'rgba(255,250,235,0.9)'; x.fillRect(820, 260, 360, 520);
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
    rg.addColorStop(0, 'rgba(255,214,140,0.95)'); rg.addColorStop(1, 'rgba(255,214,140,0)');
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

let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a moonlit gorge at night — indigo sky with paper stars and a crescent moon, far pine
  // hills, the left cliff with its path (where the wagons wait), the deep gorge with a silver river, the right cliff,
  // and the wooden plank bridge with eight posts (2×-resolution texture)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, 980);
  g.addColorStop(0, '#2A1C78'); g.addColorStop(0.6, '#4B3BA6'); g.addColorStop(1, '#7A6CC8');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, 980 - BOOK.y + 4);
  // paper stars
  const r = rng(91);
  for (let k = 0; k < 46; k++) { const sx = BOOK.x + 20 + r() * (BOOK.w - 40), sy = BOOK.y + 20 + r() * 380; sparkle(x, sx, sy, 3 + r() * 7, k % 5 ? 'rgba(255,250,220,0.85)' : C.yellow); }
  // crescent moon
  x.save(); withShadow(x, 6, 0.25, '10,0,40');
  piece(x, cutCircle(862, 580, 62, 62, 9910, 0.7, 40), '#FFF1B8', { grainA: 0.05, edge: null });
  noShadow(x);
  piece(x, cutCircle(888, 562, 58, 58, 9911, 0.7, 40), '#3A2B8E', { grainA: 0.02, edge: null });
  x.restore();
  // night clouds
  const cloud = (cx, cy, s, seed) => {
    x.save(); x.translate(cx, cy); x.scale(s, s);
    const blobs = [[-70, 10, 44], [-25, -14, 56], [32, -6, 50], [76, 14, 38], [0, 18, 52]];
    withShadow(x, 6, 0.2, '10,0,40');
    for (const [bx, by, br] of blobs) piece(x, cutCircle(bx, by, br, br * 0.82, seed + bx, 0.8, 28), '#8A7AD6', { grainA: 0.04, edge: null });
    noShadow(x);
    x.restore();
  };
  cloud(220, 600, 0.8, 9200); cloud(620, 520, 0.65, 9300); cloud(960, 700, 0.6, 9400);
  // far hills with pines
  const band = (y0, amp, ph, col, seed) => {
    const line = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 18) line.push([xx, y0 + amp * Math.sin(xx * 0.006 + ph) + amp * 0.4 * Math.sin(xx * 0.017 + ph * 2)]);
    piece(x, cutPoly([...line, [BOOK.x + BOOK.w, 1200], [BOOK.x, 1200]], seed, 0.8, 14), col, { grainA: 0.05, edge: null });
    return line;
  };
  const hl = band(860, 22, 0.4, '#3B2E86', 9601);
  x.fillStyle = '#2D2270';
  for (let k = 0; k < 34; k++) { const px = BOOK.x + 10 + k * 31 + r() * 10, base = 862 + 22 * Math.sin(px * 0.006 + 0.4), h = 26 + r() * 30; x.beginPath(); x.moveTo(px - 11, base + 6); x.lineTo(px, base - h); x.lineTo(px + 11, base + 6); x.fill(); }
  band(905, 16, 2.2, '#2A2172', 9602);
  // the gorge: deep gradient, faint mist, a silver river at the bottom
  const gg = x.createLinearGradient(0, 900, 0, BOOK.bot);
  gg.addColorStop(0, '#2B2178'); gg.addColorStop(0.5, '#1B1452'); gg.addColorStop(1, '#100B36');
  x.fillStyle = gg; x.fillRect(BOOK.x, 930, BOOK.w, BOOK.bot - 930);
  for (const [yy, a] of [[1180, 0.12], [1300, 0.1]]) { x.fillStyle = `rgba(190,180,255,${a})`; x.beginPath(); for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 20) x.lineTo(xx, yy + 10 * Math.sin(xx * 0.01)); x.lineTo(BOOK.x + BOOK.w, yy + 40); x.lineTo(BOOK.x, yy + 40); x.fill(); }
  piece(x, cutPoly([[BOOK.x, 1420], [BOOK.x + BOOK.w, 1408], [BOOK.x + BOOK.w, BOOK.bot + 4], [BOOK.x, BOOK.bot + 4]], 9620, 0.8, 14), '#3A4FA8', { grainA: 0.05, edge: null });
  x.strokeStyle = 'rgba(230,240,255,0.6)'; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const wx = BOOK.x + 40 + r() * (BOOK.w - 80), wy = 1435 + r() * 50; x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + 26 + r() * 20, wy); x.stroke(); }
  // left cliff (with the path the wagons wait on) and right cliff
  const rock = (poly, seed, col) => { withShadow(x, 10, 0.3, '5,0,25'); piece(x, cutPoly(poly, seed, 1.2, 14), col, { grainA: 0.08, edge: 'rgba(10,5,40,0.4)' }); noShadow(x); };
  rock([[BOOK.x, 978], [62, 990], [100, 1018], [140, 1050], [176, 1082], [230, 1098], [288, 1100], [278, 1180], [262, 1290], [250, 1400], [236, BOOK.bot + 4], [BOOK.x, BOOK.bot + 4]], 9630, '#4A3A8A');
  rock([[1002, 1100], [BOOK.x + BOOK.w, 1096], [BOOK.x + BOOK.w, BOOK.bot + 4], [1030, BOOK.bot + 4], [1016, 1380], [1008, 1220]], 9631, '#4A3A8A');
  // the path surface on the left cliff (lighter strip)
  piece(x, cutPoly([[BOOK.x, 978], [62, 990], [100, 1018], [140, 1050], [176, 1082], [230, 1098], [288, 1100], [288, 1112], [220, 1112], [160, 1092], [120, 1062], [80, 1034], [BOOK.x, 1000]], 9632, 0.6, 10), '#6E5BB0', { grainA: 0.06, edge: null });
  x.strokeStyle = 'rgba(20,10,60,0.35)'; x.lineWidth = 3;
  for (const [ax, ay, bx, by] of [[60, 1120, 200, 1150], [50, 1220, 230, 1240], [40, 1340, 220, 1330], [1012, 1180, 1048, 1170], [1018, 1300, 1048, 1310]]) { x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke(); }
  // bridge: two sagging support ropes under the deck
  x.strokeStyle = '#C9A97A'; x.lineWidth = 4;
  for (const sag of [70, 96]) { x.beginPath(); x.moveTo(282, 1112); x.quadraticCurveTo(645, 1112 + 2 * sag, 1008, 1112); x.stroke(); }
  for (let k = 0; k < 8; k++) { x.beginPath(); x.moveTo(PX(k), 1120); const yy = 1112 + 2 * 70 * (1 - Math.pow((PX(k) - 645) / 363, 2)) * 0.5; x.lineTo(PX(k), yy); x.stroke(); }
  // deck: planks with gaps (top face + front face)
  withShadow(x, 8, 0.35, '5,0,25');
  piece(x, cutPoly([[276, 1092], [1010, 1092], [1010, 1124], [276, 1124]], 9640, 0.5, 14), WOOD, { margin: 2.5, grainA: 0.1 });
  noShadow(x);
  x.fillStyle = WOOD_LT; x.fillRect(278, 1092, 730, 8);
  x.strokeStyle = WOOD_DK; x.lineWidth = 2.5;
  for (let px = 290; px < 1008; px += 19) { x.beginPath(); x.moveTo(px, 1093); x.lineTo(px + 1, 1123); x.stroke(); }
  // rope rail between the post tops
  x.strokeStyle = '#D9B98A'; x.lineWidth = 4;
  for (let k = 0; k < 7; k++) { const a = PX(k), b = PX(k + 1), y = DECK - POST_H + 4; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo((a + b) / 2, y + 26, b, y); x.stroke(); }
  // the posts
  for (let k = 0; k < 8; k++) drawPost(x, PX(k), DECK, POST_H, k);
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
const HEADLINES = { A: ['TOO DARK!'], B: ['1 LANTERN', 'LEFT?'] };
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
    const prev = T.CAPTIONS[ci - 1], next = T.CAPTIONS[ci + 1];
    const contIn = prev && prev[2] === a && lines[0].startsWith(prev[0][0]);
    const contOut = next && next[1] === b && next[0][0].startsWith(lines[0]);
    const pin = contIn ? 1 : E.outBack(clamp((f - a) / 7));
    const aIn = contIn ? 1 : clamp((f - a) / 4), aOut = contOut || b >= T.FRAMES ? 1 : 1 - clamp((f - (b - 5)) / 5);
    const size = 54, lh = 64;
    const wmax = Math.max(...lines.map((l) => measure(ctx, l, size)));
    const bw = Math.min(800, wmax + 64), bh = lines.length * lh + 28;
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
  // out-of-focus night plants at the bottom (closest depth layer): dark reeds on the left, a glowing firefly cluster right
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  x.lineCap = 'round';
  for (const [bx, a, l, col] of [[20, -0.1, 330, 'rgba(60,50,120,0.95)'], [70, 0.12, 280, 'rgba(80,70,150,0.95)'], [120, 0.3, 230, 'rgba(60,50,120,0.95)'], [160, -0.25, 190, 'rgba(80,70,150,0.95)']]) {
    x.strokeStyle = col; x.lineWidth = 18; x.beginPath(); x.moveTo(bx, 1960); x.quadraticCurveTo(bx + Math.sin(a) * l * 0.4, 1960 - l * 0.6, bx + Math.sin(a) * l + 30, 1960 - l); x.stroke();
  }
  x.strokeStyle = 'rgba(80,70,150,0.95)'; x.lineWidth = 10; x.beginPath(); x.moveTo(1000, 1960); x.lineTo(990, 1780); x.stroke();
  for (const [fx, fy, fr] of [[990, 1760, 40], [1050, 1840, 26], [940, 1860, 20]]) { const rg = x.createRadialGradient(fx, fy, 0, fx, fy, fr); rg.addColorStop(0, 'rgba(255,240,140,0.95)'); rg.addColorStop(1, 'rgba(255,240,140,0)'); x.fillStyle = rg; x.beginPath(); x.arc(fx, fy, fr, 0, Math.PI * 2); x.fill(); }
  x.filter = 'none';
  FG = c;
  return c;
}

// ------------------------------------------------------------------ main
let PAGEBUF = null;
export function drawFrame(ctx, f) {
  if (!PAGEBUF) PAGEBUF = createCanvas(W, BOOK.bot + 4);
  const cam = camera(f);
  ctx.save(); applyCam(ctx, cam, 0.35); ctx.drawImage(background(), -110, -110); ctx.restore();
  ctx.save(); applyCam(ctx, cam, 0.6); drawBunting(ctx, f); ctx.restore();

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

  ctx.save(); applyCam(ctx, cam, 1.25); ctx.drawImage(foreground(), 0, 0); ctx.restore();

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
