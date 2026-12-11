// "Who Can Pay 40?" (the value of coins: four coins each are not the same money — 4 × 2 = 8, 4 × 5 = 20,
// 4 × 10 = 40) — Pop-up Counting Storybook (english-35). Entertainment first: three tiny dragons need the 40 glowstone
// that launches their parade float. Each has four coins — "Easy!" Moss, with the biggest coins, flies up first: 2, 4, 6,
// 8 … BZZT, only 8 — the machine spits the coins back onto its head. Sky: 5, 10, 15, 20 … BZZT, only 20 — Sky backflips
// and the coins bonk Moss again. Ruby has the tiniest coins (giggles): 10, 20, 30, 40 — jackpot! The glowstone flies
// into the float, the dragons hop aboard and it lifts off. Card: 4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40 — count what each
// coin is worth. Beat-synced cuts (100 bpm); sharp close-ups.
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A the three dragons proudly holding up their four coins under the
// machine's "40": "WHO CAN PAY 40?"; THUMB_CAND=B Moss bonked by its own coins, the display at 8: "ONLY 8?!"); the
// winner is the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawDragon, drawDragonHead, drawCoin, DRAGONS } from './dragon.mjs';
import { drawMachine, drawFloat, drawGlowstone, drawTag, M, WIN, SLOT, DISP, PRICE, BAR, FLOAT } from './props.mjs';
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
const GROUND = 1335;
const NAMES = ['ruby', 'sky', 'moss'];
const QUEUE = { ruby: 365, sky: 490, moss: 615 };
const SCALE = { moss: 1.1, sky: 1.0, ruby: 0.78 };
const PAYAT = [712, 1172]; // the payer hovers here (feet), at the slot
const DECKAT = { moss: 84, sky: 318, ruby: 200 }; // places on the float (Ruby in front of the pedestal)
const COIN_R = { 2: 25, 5: 19, 10: 14.5 };
const FAN_R = { moss: 44, sky: 40, ruby: 44 }; // fan radius in dragon units
const ORDER = [3, 2, 1, 0]; // the fan coin that goes into the slot on count k
const CARD = { x: 140, y: 1090, w: 800, h: 360 };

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
const COVER_B = 336; // candidate B's frame 0 shows the story at Moss's bonk ("Only 8!")
const sf = (f) => (CAND === 'B' && f < 54 ? COVER_B : f);

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 2.1, fx: 730, fy: 1006 }; // candidate B: Moss at the slot, bonked
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  if (z > 1.06) fx = clamp(fx, BOOK.x + 540 / z, BOOK.x + BOOK.w - 540 / z); // keep the close shots inside the page
  let sh = 0;
  for (const b of [T.BUZZ.moss, T.BUZZ.sky]) sh += 4 * Math.max(0, 1 - Math.abs(f - b - 1) / 8) * (f >= b ? 1 : 0); // the buzz jolts the camera
  sh += 5 * Math.max(0, 1 - Math.abs(f - T.JACKPOT - 1) / 10) * (f >= T.JACKPOT ? 1 : 0);
  return { z, fx: fx + sh * Math.sin(f * 2.3), fy: lerp(s.f[0][1], s.f[1][1], u) + sh * Math.cos(f * 1.7) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ the float
const liftAt = (f) => 240 * E.inOutSine(prog(T.LIFT[0], T.LIFT[1], f)) + 12 * prog(T.LIFT[1], 810, f);
function floatState(f) {
  return {
    t: f, lift: liftAt(f), stone: f >= T.STONE[1], glow: E.outCubic(prog(T.STONE[1], T.STONE[1] + 12, f)),
    sway: f >= T.LIFT[0] ? 0.025 * Math.sin((f - T.LIFT[0]) * 0.09) * prog(T.LIFT[0], T.LIFT[0] + 20, f) : 0,
    socketHint: f >= T.SOCKET_HINT && f < T.STONE[1] ? prog(T.SOCKET_HINT, T.SOCKET_HINT + 6, f) : 0,
  };
}
function deckPt(name, f) {
  // a place on the float deck, following the lift + sway
  const st = floatState(f), x = DECKAT[name], y = FLOAT.deck;
  const a = st.sway, cx = FLOAT.cx, dy = FLOAT.deck;
  return [cx + (x - cx) * Math.cos(a) - (y - dy) * Math.sin(a), dy + (x - cx) * Math.sin(a) + (y - dy) * Math.cos(a) - st.lift];
}

// ------------------------------------------------------------------ coin bookkeeping
const tossT = (name, k) => T.PAY[name][k] - T.TOSS; // coin k leaves the fan
const spitT = (name, j) => T.SPIT[name] + 3 * j; // returned coin j leaves the slot
function fanCount(name, f) {
  // which fan slots hold a coin right now
  const has = [true, true, true, true];
  T.PAY[name].forEach((t, k) => { if (f >= tossT(name, k)) has[ORDER[k]] = false; });
  if (T.SPIT[name] !== undefined) for (let j = 0; j < 4; j++) if (f >= spitT(name, j) + T.SPIT_HIT + T.SPIT_RET) has[ORDER[j]] = true;
  return has;
}
function paidAt(f) {
  // the machine's display (total paid) and the target of its fill bar
  let paid = 0, who = null;
  for (const name of ['moss', 'sky', 'ruby']) T.PAY[name].forEach((t, k) => { if (f >= t) { paid = T.VAL[name] * (k + 1); who = name; } });
  if (who === 'moss' && f >= T.RESET.moss) paid = 0;
  if (who === 'sky' && f >= T.RESET.sky) paid = 0;
  return paid;
}
function fillAt(f) {
  // the bar eases to each new total over 6 frames; it drains when the coins spit back
  const step = (name) => { const k = T.PAY[name].filter((t) => f >= t).length, t = T.PAY[name][k - 1], v = T.VAL[name]; return lerp((v * (k - 1)) / 40, (v * k) / 40, E.outCubic(prog(t, t + 6, f))); };
  const drain = (name) => lerp((T.VAL[name] * 4) / 40, 0, E.inOutSine(prog(T.RESET[name] - 8, T.RESET[name], f)));
  if (f >= T.PAY.ruby[0]) return step('ruby');
  if (f >= T.SPIT.sky) return drain('sky');
  if (f >= T.PAY.sky[0]) return step('sky');
  if (f >= T.SPIT.moss) return drain('moss');
  if (f >= T.PAY.moss[0]) return step('moss');
  return 0;
}
function machineState(f) {
  const st = { t: f, paid: paidAt(f), fill: fillAt(f), stone: f < T.STONE[0], hatch: E.outCubic(prog(T.HATCH[0], T.HATCH[1], f)) };
  st.pricePulse = Math.max(pulse(f, T.PRICE_PULSE[0], 16), pulse(f, T.PRICE_PULSE[1], 16), pulse(f, T.JACKPOT, 16));
  st.slotPulse = 0;
  for (const name of ['moss', 'sky', 'ruby']) for (const t of T.PAY[name]) st.slotPulse = Math.max(st.slotPulse, pulse(f, t, 8));
  st.buzz = 0; st.shake = 0;
  for (const name of ['moss', 'sky']) {
    const b = T.BUZZ[name];
    if (f >= b && f < T.RESET[name]) { st.buzz = Math.floor((f - b) / 3) % 2 ? 0.55 : 1; st.shake = 3 * (1 - prog(b, b + 10, f)); }
  }
  st.win = f >= T.JACKPOT && f < 700 ? 1 : 0;
  if (f >= T.JACKPOT && f < T.JACKPOT + 10) st.shake = 3;
  return st;
}

// ------------------------------------------------------------------ the dragons
function hoverY(f, ph = 0) { return PAYAT[1] + 5 * Math.sin(f * 0.45 + ph); }
function dragonPos(name, f) {
  // returns { x, y, flap, flying, rot }
  const qx = QUEUE[name];
  const ground = { x: qx, y: GROUND, flap: 0, flying: false, rot: 0 };
  const fly = T.FLY[name];
  const at = (u, a, b, h) => { const p = arcPt(a, b, u, h); return { x: p[0], y: p[1], flap: 0.5 + 0.5 * Math.sin(f * 1.7), flying: true, rot: 6 * Math.sin(Math.PI * u) }; };
  const aboard = (from) => {
    if (f < T.ABOARD[0]) return null;
    const off = { moss: 0, sky: 3, ruby: 6 }[name];
    const u = E.inOutSine(prog(T.ABOARD[0] + off, T.ABOARD[1] - 6 + off, f));
    const d = deckPt(name, f);
    if (u >= 1) return { x: d[0], y: d[1], flap: 0, flying: false, rot: 0, deck: true };
    return at(u, from, d, 110);
  };
  const hov = (ph) => ({ x: PAYAT[0], y: hoverY(f, ph), flap: 0.5 + 0.5 * Math.sin(f * 1.6 + ph), flying: true, rot: 2 * Math.sin(f * 0.2) });
  if (name === 'moss') {
    const ab = aboard([qx, GROUND]); if (ab) return ab;
    if (f < fly[0]) return ground;
    if (f < fly[1]) return at(E.inOutSine(prog(fly[0], fly[1], f)), [qx, GROUND], [PAYAT[0], hoverY(fly[1])], 50);
    if (f < T.FALL[0]) return hov(0);
    if (f < T.FALL[1]) { const u = prog(T.FALL[0], T.FALL[1], f); return { x: lerp(PAYAT[0], qx, u), y: lerp(hoverY(T.FALL[0]), GROUND, E.inQuad(u)), flap: 0, flying: true, rot: -25 * Math.sin(Math.PI * u) }; }
    return ground;
  }
  if (name === 'sky') {
    const ab = aboard([qx, GROUND]); if (ab) return ab;
    if (f < fly[0]) return ground;
    if (f < fly[1]) return at(E.inOutSine(prog(fly[0], fly[1], f)), [qx, GROUND], [PAYAT[0], hoverY(fly[1], 1)], 100);
    if (f < T.DODGE[0]) return hov(1);
    if (f < T.DODGE[1]) {
      // a backflip straight up: the spat coins whizz underneath (and bonk Moss)
      const u = prog(T.DODGE[0], T.DODGE[1], f);
      return { x: PAYAT[0] - 10 * Math.sin(Math.PI * u), y: hoverY(f, 1) - 120 * Math.sin(Math.PI * u), flap: 0.5 + 0.5 * Math.sin(f * 1.9), flying: true, rot: -360 * E.inOutCubic(u) };
    }
    if (f < T.DODGE[1] + 14) return at(E.inOutSine(prog(T.DODGE[1], T.DODGE[1] + 14, f)), [PAYAT[0], hoverY(T.DODGE[1], 1)], [qx, GROUND], 60);
    return ground;
  }
  // ruby
  const ab = aboard([PAYAT[0], hoverY(T.ABOARD[0], 2)]); if (ab) return ab;
  if (f < fly[0]) return ground;
  if (f < fly[1]) return at(E.inOutSine(prog(fly[0], fly[1], f)), [qx, GROUND], [PAYAT[0], hoverY(fly[1], 2)], 120);
  return hov(2);
}
function dragonState(name, f) {
  const p = dragonPos(name, f);
  const q = { x: p.x, y: p.y, s: SCALE[name], col: DRAGONS[name], dir: 1, flap: p.flap, rot: p.rot, eyes: 'open', mouth: 'smile', look: [0.5, -0.3], armL: 40, armR: 40, t: f };
  q.tailSwish = 0.3 * Math.sin(f * 0.13 + SCALE[name] * 7);
  const blink = (f + { moss: 30, sky: 53, ruby: 12 }[name]) % 75 < 3;
  // ---- the hook + wide: eager, looking up at the price
  if (f < 126) { q.look = [0.8, -0.9]; q.mouth = name === 'ruby' ? 'open' : 'smile'; if (f >= 20 && f < 23) q.eyes = 'closed'; if (f >= 54) q.look = [0.6, -0.4]; }
  // ---- "four coins each … easy!"
  else if (f < T.PUFF[0]) {
    q.look = [0.2, -0.6]; q.mouth = 'grin'; q.eyes = 'happy';
    if (f >= T.EASY) { q.mouth = 'laugh'; q.hop = 16 * Math.abs(Math.sin((f - T.EASY + { moss: 0, sky: 3, ruby: 6 }[name]) * 0.32)) * (f < T.EASY + 20 ? 1 : 0); }
  }
  // ---- Moss puffs up: "the biggest coins!"
  else if (f < T.FLY.moss[0]) {
    if (name === 'moss') { q.puff = E.outBack(prog(T.PUFF[0], T.PUFF[0] + 8, f)); q.eyes = 'smug'; q.mouth = 'smug'; q.look = [0, -1]; }
    else { q.look = [1, -0.2]; q.eyes = 'open'; q.mouth = 'o'; }
  }
  if (name === 'moss') {
    if (f >= T.FLY.moss[0] && f < T.BUZZ.moss) { q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, 0]; q.puff = 0.6 * (1 - prog(T.FLY.moss[0], T.FLY.moss[1], f)); }
    if (f >= T.BUZZ.moss && f < T.SPIT.moss + T.SPIT_HIT) { q.eyes = 'wide'; q.mouth = 'o'; q.look = [1, 0]; }
    if (f >= T.SPIT.moss + T.SPIT_HIT && f < T.FALL[0]) { const hit = (f - T.SPIT.moss - T.SPIT_HIT) % 3 < 2; q.eyes = hit ? 'closed' : 'wide'; q.mouth = 'wobble'; q.squashY = hit ? 0.92 : 1; q.squashX = hit ? 1.05 : 1; }
    if (f >= T.FALL[0] && f < 400) { q.eyes = 'dizzy'; q.mouth = 'wobble'; q.armL = q.armR = 70; if (f >= T.FALL[1] && f < T.FALL[1] + 5) { q.squashY = 0.85; q.squashX = 1.1; } q.rot = (q.rot || 0) + (f >= T.FALL[1] ? 6 * Math.sin(f * 0.3) : 0); }
    if (f >= 400 && f < T.GIGGLE[0]) { q.eyes = 'worried'; q.mouth = 'wobble'; q.look = [1, -0.5]; }
    const hit2 = f >= T.SPIT.sky + T.SPIT_HIT && f < T.SPIT.sky + T.SPIT_HIT + 12;
    if (hit2) { const h = (f - T.SPIT.sky - T.SPIT_HIT) % 3 < 2; q.eyes = h ? 'closed' : 'dizzy'; q.mouth = 'wobble'; q.squashY = h ? 0.9 : 1; q.squashX = h ? 1.06 : 1; }
    if (f >= T.SPIT.sky + T.SPIT_HIT + 12 && f < T.GIGGLE[0]) { q.eyes = 'dizzy'; q.mouth = 'wobble'; }
  }
  if (name === 'sky') {
    if (f >= T.FLY.moss[0] && f < 360) { q.look = [1, -0.3]; q.mouth = f >= T.BUZZ.moss ? 'o' : 'smile'; q.eyes = f >= T.SPIT.moss + T.SPIT_HIT ? 'wide' : 'open'; }
    if (f >= T.FLY.sky[0] && f < T.BUZZ.sky) { q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, 0]; }
    if (f >= T.BUZZ.sky && f < T.DODGE[0]) { q.eyes = 'wide'; q.mouth = 'o'; q.look = [1, 0]; }
    if (f >= T.DODGE[0] && f < T.GIGGLE[0]) { q.eyes = 'happy'; q.mouth = 'open'; q.look = [-1, 0.5]; }
  }
  if (name === 'ruby') {
    if (f >= T.FLY.moss[0] && f < 486) { q.look = [1, -0.3]; q.mouth = f >= T.BUZZ.moss && f < T.FLY.sky[0] ? 'o' : 'smile'; q.eyes = (f >= T.SPIT.moss + T.SPIT_HIT && f < 360) || (f >= T.SPIT.sky + T.SPIT_HIT && f < 486) ? 'wide' : 'open'; }
    if (f >= 486 && f < T.FLY.ruby[0]) { q.look = [0, 0.8]; q.eyes = 'worried'; q.mouth = 'wobble'; q.blush = 1; if (f >= T.GIGGLE[0] + 2) { q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, -0.2]; } }
    if (f >= T.FLY.ruby[0] && f < T.JACKPOT) { q.eyes = 'determined'; q.mouth = 'grin'; q.look = [1, 0]; }
  }
  // ---- giggles at "the tiniest"
  if ((name === 'moss' || name === 'sky') && f >= T.GIGGLE[0] && f < T.JACKPOT) {
    if (f < T.GIGGLE[1]) { q.eyes = 'happy'; q.mouth = 'giggle'; q.armL = q.armR = 125; q.rot = 4 * Math.sin(f * 0.9 + (name === 'sky' ? 1 : 0)); q.look = [-1, 0]; }
    else { q.eyes = 'open'; q.mouth = 'smile'; q.look = [1, -0.4]; }
  }
  // ---- jackpot: jaws drop, then everyone cheers
  if (f >= T.JACKPOT && f < T.ABOARD[0]) {
    if (name === 'ruby') { q.eyes = 'happy'; q.mouth = 'laugh'; q.armL = q.armR = 150; }
    else if (f < T.JACKPOT + 8) { q.eyes = 'wide'; q.mouth = 'o'; q.look = [1, -0.4]; }
    else { q.eyes = 'happy'; q.mouth = 'laugh'; q.armL = q.armR = 150; q.hop = 14 * Math.abs(Math.sin((f - T.JACKPOT) * 0.3 + SCALE[name] * 5)); }
  }
  if (f >= T.ABOARD[0]) {
    q.eyes = 'happy'; q.mouth = 'laugh'; q.look = [0.3, -0.6];
    if (p.deck) { q.armL = 150; q.armR = 30 + 110 * (0.5 + 0.5 * Math.sin(f * 0.35 + SCALE[name] * 9)); q.flap = 0.3 + 0.3 * Math.sin(f * 0.5 + SCALE[name] * 3); }
    if (f >= T.CARD && f < T.PAGE_TURN[0]) q.look = [0.6, 0.8];
  }
  if (blink && q.eyes === 'open') q.eyes = 'closed';
  if (CAND === 'B' && f === COVER_B) Object.assign(q, {});
  return q;
}

// fan geometry: coin slot k (0..3) of a dragon, in world coords
function fanLift(name, f) {
  const i = { moss: 0, sky: 1, ruby: 2 }[name];
  let up = 22 * pulse(f, T.FANS + 4 * i, 18) + 16 * (1 - prog(30, 50, f)); // the hook: coins held up proudly
  if (f >= T.EASY && f < T.EASY + 22) up += 14 * Math.abs(Math.sin((f - T.EASY) * 0.3));
  if (name === 'moss' && f >= T.PUFF[0] && f < T.FLY.moss[0]) up += 10 * E.outBack(prog(T.PUFF[0], T.PUFF[0] + 8, f));
  return up;
}
function fanPos(name, f, k, q = dragonState(name, f)) {
  const s = q.s, a = (-45 + 30 * k) * D2R, R = FAN_R[name];
  const lx = R * Math.sin(a) * s, ly = (-10 - R * Math.cos(a)) * s - fanLift(name, f);
  const r = (q.rot || 0) * D2R;
  return [q.x + lx * Math.cos(r) - ly * Math.sin(r), q.y - (q.hop || 0) + lx * Math.sin(r) + ly * Math.cos(r)];
}
function headTop(name, f) {
  const q = dragonState(name, f);
  return [q.x, q.y - (q.hop || 0) - 176 * q.s * (q.squashY ?? 1)];
}
function drawFan(ctx, name, f, q) {
  const has = fanCount(name, f), v = T.VAL[name], r = COIN_R[v];
  const keep = 1 - prog(T.ABOARD[0], T.ABOARD[0] + 8, f);
  if (keep <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= keep;
  const glow = name === 'ruby' && f >= T.FLY.ruby[1] ? 0 : 0;
  for (let k = 0; k < 4; k++) {
    if (!has[k]) continue;
    const p = fanPos(name, f, k, q);
    drawCoin(ctx, p[0], p[1], r, v, { rot: (-45 + 30 * k) * D2R * 0.35 + ((q.rot || 0) * D2R), glow });
  }
  ctx.restore();
}

// ------------------------------------------------------------------ coins in flight
function flyingCoins(f) {
  const out = [];
  for (const name of ['moss', 'sky', 'ruby']) {
    const v = T.VAL[name];
    T.PAY[name].forEach((t, k) => {
      const t0 = t - T.TOSS;
      if (f >= t0 && f < t) {
        const u = prog(t0, t, f);
        const a = fanPos(name, t0, ORDER[k]);
        const p = arcPt(a, SLOT, E.inOutSine(u), 46);
        out.push({ p, r: COIN_R[v] * lerp(1, 0.8, u), v, rot: u * 6, sx: Math.cos(u * Math.PI * 3) });
      }
    });
    if (T.SPIT[name] === undefined) continue;
    for (let j = 0; j < 4; j++) {
      const s0 = spitT(name, j), s1 = s0 + T.SPIT_HIT, s2 = s1 + T.SPIT_RET;
      if (f < s0 || f >= s2) continue;
      const head = headTop('moss', Math.min(f, s1));
      if (f < s1) {
        const u = prog(s0, s1, f);
        out.push({ p: arcPt(SLOT, [head[0] + 6 * (j - 1.5), head[1] + 4], E.outSine(u), 70), r: COIN_R[v] * lerp(0.8, 1, u), v, rot: u * 8, sx: Math.cos(u * Math.PI * 4) });
      } else {
        const u = prog(s1, s2, f);
        const b = fanPos(name, f, ORDER[j]);
        out.push({ p: arcPt(head, b, E.inOutSine(u), 60), r: COIN_R[v], v, rot: u * 6, sx: Math.cos(u * Math.PI * 3) });
      }
    }
  }
  return out;
}

// ------------------------------------------------------------------ bits of acting + effects
function drawBzzt(ctx, f) {
  for (const name of ['moss', 'sky']) {
    const b = T.BUZZ[name], t = f - b;
    if (t < 0 || t > 18) continue;
    const s = E.outBack(clamp(t / 5)) * (1 - prog(14, 18, t));
    ctx.save(); ctx.translate(902, 976); ctx.rotate(-0.08 + 0.04 * Math.sin(t * 2)); ctx.scale(s, s);
    const pts = []; for (let k = 0; k < 22; k++) { const a = (k / 22) * Math.PI * 2, rr = k % 2 ? 46 : 64; pts.push([Math.cos(a) * rr * 1.5, Math.sin(a) * rr * 0.75]); }
    withShadow(ctx, 5, 0.3);
    piece(ctx, cutPoly(pts, 8501, 0.5, 8), '#FF4B3E', { margin: 3, grainA: 0.04 });
    noShadow(ctx); label(ctx, 'BZZT!', 0, 3, 38, { fill: '#FFFDF8' });
    ctx.restore();
  }
}
function drawDizzy(ctx, f) {
  const windows = [[T.FALL[0], 404], [T.SPIT.sky + T.SPIT_HIT, T.GIGGLE[0] - 4]];
  for (const [a, b] of windows) {
    if (f < a || f >= b) continue;
    const q = dragonState('moss', f), [hx, hy] = headTop('moss', f);
    const fade = clamp((f - a) / 4) * clamp((b - f) / 6);
    for (let k = 0; k < 3; k++) {
      const an = f * 0.25 + (k * Math.PI * 2) / 3;
      ctx.save(); ctx.globalAlpha *= fade; sparkle(ctx, hx + Math.cos(an) * 40 * q.s, hy + 6 + Math.sin(an) * 12 * q.s, 9, k === 1 ? '#FFFDF8' : C.yellow); ctx.restore();
    }
  }
}
function drawGiggles(ctx, f) {
  if (f < T.GIGGLE[0] || f >= T.GIGGLE[1] + 4) return;
  for (const [name, dy] of [['moss', 0], ['sky', 10]]) {
    const [hx, hy] = headTop(name, f), t = f - T.GIGGLE[0] - (name === 'sky' ? 4 : 0);
    if (t < 0) continue;
    const a = clamp(t / 4) * (1 - prog(T.GIGGLE[1] - 4, T.GIGGLE[1] + 4, f));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(hx + 8, hy - 26 - dy - t * 0.6);
    label(ctx, 'hee hee!', 0, 0, 26, { fill: '#FFFDF8' });
    ctx.restore();
  }
}
function drawFourTags(ctx, f) {
  ['moss', 'sky', 'ruby'].forEach((name, i) => {
    const s = popIn(f, T.FOUR_TAGS + 4 * i) * (1 - prog(T.PUFF[0] - 6, T.PUFF[0], f));
    if (s <= 0.01) return;
    const [hx, hy] = headTop(name, f);
    drawTag(ctx, hx, hy - 34, '4', C.violet, s * (1 + 0.12 * pulse(f, T.EASY, 12)), true, { fill: '#FFFDF8', ink: C.deep, r: 25, fs: 30 });
  });
}
function drawJackpot(ctx, f) {
  const t = f - T.JACKPOT;
  if (t < 0 || t > 30) return;
  const cx = DISP[0] - 40, cy = DISP[1] - 30;
  for (let k = 0; k < 14; k++) {
    const an = k * 0.449 + 0.3, r = 30 + t * 9;
    ctx.save(); ctx.globalAlpha *= 1 - t / 30;
    sparkle(ctx, cx + Math.cos(an) * r, cy + Math.sin(an) * r * 0.9, 12 * (1 - t / 34) + 4, [C.yellow, '#FFFDF8', C.cyan, C.orange][k % 4]);
    ctx.restore();
  }
}
function drawStoneFlight(ctx, f) {
  if (f < T.STONE[0] || f >= T.STONE[1]) {
    if (f >= T.HATCH[0] && f < T.STONE[0]) { const u = prog(T.HATCH[0], T.STONE[0], f); drawGlowstone(ctx, WIN.cx, WIN.cy + 4 - 30 * E.outCubic(u), 1.05, 1, { t: f }); }
    return;
  }
  const u = prog(T.STONE[0], T.STONE[1], f);
  const a = [WIN.cx, WIN.cy - 26], b = FLOAT.socket;
  const p = arcPt(a, b, E.inOutSine(u), 300);
  // sparkle trail
  for (let k = 1; k <= 5; k++) {
    const uu = Math.max(0, u - k * 0.035), pp = arcPt(a, b, E.inOutSine(uu), 300);
    sparkle(ctx, pp[0], pp[1], 10 - k * 1.4, k % 2 ? '#BFFBFF' : '#FFFDF8');
  }
  drawGlowstone(ctx, p[0], p[1], lerp(1.05, 0.9, u), 1, { t: f, rot: Math.sin(u * Math.PI * 2) * 0.4 });
}
function drawArrowHint(ctx, f) {
  // "…a glowstone for their float": a dashed arrow from the machine's window to the float's empty socket (wide shot)
  const a = E.outCubic(prog(82, 100, f)) * (1 - prog(120, 126, f));
  if (a <= 0.01 || f >= 126) return;
  const p0 = [WIN.x - 12, WIN.cy - 10], p1 = [FLOAT.socket[0] + 52, FLOAT.socket[1] - 34];
  ctx.save(); ctx.strokeStyle = '#FFFDF8'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.lineCap = 'round';
  ctx.beginPath(); const n = 30; for (let j = 0; j <= n * a; j++) { const p = arcPt(p0, p1, j / n, 120); j ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); ctx.setLineDash([]);
  if (a > 0.97) { const e = arcPt(p0, p1, 0.94, 120); ctx.fillStyle = '#FFFDF8'; ctx.beginPath(); ctx.moveTo(p1[0] - 4, p1[1] + 8); ctx.lineTo(e[0] + 10, e[1] - 16); ctx.lineTo(e[0] - 14, e[1] + 6); ctx.fill(); }
  ctx.restore();
}
function drawFireworks(ctx, f) {
  for (const [t0, x, y, col] of [[684, 760, 640, C.yellow], [700, 900, 560, C.cyan], [716, 600, 560, '#FF8FB8'], [744, 840, 700, C.orange]]) {
    const t = f - t0;
    if (t < 0 || t > 26) continue;
    const a = 1 - t / 26, r = 18 + 70 * E.outCubic(t / 18);
    for (let k = 0; k < 12; k++) {
      const an = (k / 12) * Math.PI * 2;
      ctx.save(); ctx.globalAlpha *= a;
      sparkle(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r + t * 0.8, 9 * a + 3, k % 2 ? col : '#FFFDF8');
      ctx.restore();
    }
  }
}
function drawSparkles(ctx, f) {
  for (const [t0, x, y] of [[T.STONE[1] + 1, FLOAT.socket[0], FLOAT.socket[1]], [T.EASY, 520, 1150]]) {
    const t = f - t0;
    if (t < 0 || t > 20) continue;
    const yy = t0 === T.STONE[1] + 1 ? y - liftAt(f) : y;
    for (let k = 0; k < 6; k++) { const an = k * 1.05 + t * 0.05, r = 20 + t * 3.2; sparkle(ctx, x + Math.cos(an) * r, yy + Math.sin(an) * r, 10 * (1 - t / 20) + 3, k % 2 ? C.yellow : '#FFFDF8'); }
  }
}

// ------------------------------------------------------------------ the summary card (4 × 2 = 8, 4 × 5 = 20, 4 × 10 = 40)
function drawCard(ctx, f) {
  const s = E.outBack(prog(T.CARD, T.CARD + 9, f));
  if (s <= 0.01) return;
  const { x, y, w, h } = CARD;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-(x + w / 2), -(y + h / 2));
  withShadow(ctx, 12, 0.32);
  piece(ctx, cutPoly(roundRectPts(x, y, w, h, 30), 8701, 1.0, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
  noShadow(ctx);
  ctx.fillStyle = C.violet; ctx.fillRect(x + 22, y + 22, 9, h - 44);
  const rows = [['moss', 2, '8'], ['sky', 5, '20'], ['ruby', 10, '40']];
  rows.forEach(([name, v, tot], i) => {
    const rs = popIn(f, T.CARD + 6 + 6 * i, 7);
    if (rs <= 0.01) return;
    const ry = y + 66 + i * 114;
    ctx.save(); ctx.translate(x + w / 2, ry); ctx.scale(rs, rs); ctx.translate(-(x + w / 2), -ry);
    // dragon face
    ctx.save(); ctx.translate(x + 96, ry + 86); ctx.scale(0.72, 0.72);
    drawDragonHead(ctx, { eyes: name === 'ruby' && f >= T.TOTALS ? 'happy' : 'open', mouth: name === 'ruby' ? 'laugh' : 'smile', look: [0.6, 0] }, DRAGONS[name]);
    ctx.restore();
    // four coins
    const r = COIN_R[v] * 1.15, gap = 10;
    const glow = clamp(pulse(f, T.WORTH, 24) * 1.2);
    for (let k = 0; k < 4; k++) drawCoin(ctx, x + 180 + r + k * (2 * r + gap), ry, r, v, { glow });
    // equation
    const tp = 1 + 0.25 * pulse(f, T.TOTALS + 3 * i, 14);
    const eq = `4 × ${v} = `, size = 58;
    const ew = measure(ctx, eq, size), tw = measure(ctx, tot, size);
    const ex = x + w - 60 - ew - tw;
    label(ctx, eq, ex, ry + 3, size, { fill: C.ink, align: 'left' });
    ctx.save(); ctx.translate(ex + ew + tw / 2, ry + 3); ctx.scale(tp, tp);
    label(ctx, tot, 0, 0, size + 6, { fill: name === 'ruby' ? C.orange : C.purple });
    ctx.restore();
    ctx.restore();
  });
  ctx.restore();
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.LIFT[0] && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.LIFT[0]) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  const hideA = HIDE && CAND !== 'B' && f0 < 54;
  const hideB = HIDE && CAND === 'B' && f0 < 54;
  drawFireworks(ctx, f);
  drawFloat(ctx, floatState(f));
  drawMachine(ctx, machineState(f));
  drawArrowHint(ctx, f);
  // dragons: the ones on the ground first (back to front), a flier last
  const qs = Object.fromEntries(NAMES.map((n) => [n, dragonState(n, f)]));
  const flying = (n) => dragonPos(n, f).flying;
  const order = [...NAMES.filter((n) => !flying(n)), ...NAMES.filter((n) => flying(n))];
  for (const n of order) {
    if (hideA) continue;
    if (hideB && n === 'moss') continue;
    drawDragon(ctx, qs[n]);
    drawFan(ctx, n, f, qs[n]);
  }
  for (const c of flyingCoins(f)) if (!(hideB)) drawCoin(ctx, c.p[0], c.p[1], c.r, c.v, { rot: c.rot, sx: Math.max(0.15, Math.abs(c.sx)) });
  drawStoneFlight(ctx, f);
  if (!hideA) drawFourTags(ctx, f);
  drawBzzt(ctx, f);
  if (!hideB) drawDizzy(ctx, f);
  drawGiggles(ctx, f);
  drawJackpot(ctx, f);
  drawSparkles(ctx, f);
  drawCard(ctx, f);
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
  // the upright backdrop page: a parade meadow at sunset — violet-to-peach sky with paper clouds and a few early stars,
  // the setting sun behind lilac mountains, little festival tents with flags on the far hill, the green meadow with a
  // cobbled parade road and paper flowers (2×-resolution texture). The machine and the float are drawn live.
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const g = x.createLinearGradient(0, BOOK.y, 0, 1080);
  g.addColorStop(0, '#4A2C9C'); g.addColorStop(0.36, '#8E4FC2'); g.addColorStop(0.7, '#E8709F'); g.addColorStop(1, '#FFB36A');
  x.fillStyle = g; x.fillRect(BOOK.x, BOOK.y, BOOK.w, 1080 - BOOK.y + 4);
  const r = rng(35);
  for (let k = 0; k < 18; k++) { const sx = BOOK.x + 20 + r() * (BOOK.w - 40), sy = BOOK.y + 16 + r() * 150; sparkle(x, sx, sy, 3 + r() * 5, k % 4 ? 'rgba(255,250,220,0.8)' : C.yellow); }
  // the sun, low behind the mountains, with soft rings
  for (const [rr, a] of [[230, 0.1], [170, 0.16], [125, 0.24]]) { x.fillStyle = `rgba(255,224,140,${a})`; x.beginPath(); x.arc(560, 1012, rr, 0, Math.PI * 2); x.fill(); }
  x.save(); withShadow(x, 6, 0.2, '120,40,60');
  piece(x, cutCircle(560, 1012, 96, 96, 9910, 0.7, 44), '#FFE27C', { grainA: 0.05, edge: null });
  x.restore();
  // paper clouds
  const cloud = (cx, cy, s, seed, col) => {
    x.save(); x.translate(cx, cy); x.scale(s, s);
    const blobs = [[-70, 10, 44], [-25, -14, 56], [32, -6, 50], [76, 14, 38], [0, 18, 52]];
    withShadow(x, 6, 0.18, '90,30,90');
    for (const [bx, by, br] of blobs) piece(x, cutCircle(bx, by, br, br * 0.8, seed + bx, 0.8, 28), col, { grainA: 0.04, edge: null });
    noShadow(x);
    x.restore();
  };
  cloud(210, 640, 0.8, 9200, '#F6A9CF'); cloud(640, 560, 0.62, 9300, '#FFC9B0'); cloud(930, 760, 0.66, 9400, '#F6A9CF'); cloud(420, 860, 0.5, 9500, '#FFD2A6');
  // lilac mountains (two layers)
  const ridge = (pts2, seed, col) => piece(x, cutPoly(pts2, seed, 1.0, 14), col, { grainA: 0.05, edge: null });
  ridge([[BOOK.x, 1010], [120, 930], [210, 980], [330, 900], [450, 975], [520, 1000], [640, 1010], [760, 920], [860, 965], [960, 890], [BOOK.x + BOOK.w, 950], [BOOK.x + BOOK.w, 1120], [BOOK.x, 1120]], 9601, '#9A6CCB');
  x.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [px, py] of [[330, 900], [760, 920], [960, 890]]) { x.beginPath(); x.moveTo(px - 26, py + 22); x.lineTo(px, py); x.lineTo(px + 26, py + 22); x.lineTo(px + 10, py + 16); x.lineTo(px, py + 24); x.lineTo(px - 10, py + 16); x.fill(); }
  ridge([[BOOK.x, 1050], [160, 1010], [300, 1040], [470, 1015], [600, 1045], [760, 1010], [900, 1040], [BOOK.x + BOOK.w, 1015], [BOOK.x + BOOK.w, 1130], [BOOK.x, 1130]], 9602, '#7D52B4');
  // far hill with festival tents + flags
  const hill = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 18) hill.push([xx, 1072 + 12 * Math.sin(xx * 0.008 + 0.6)]);
  piece(x, cutPoly([...hill, [BOOK.x + BOOK.w, 1200], [BOOK.x, 1200]], 9603, 0.8, 14), '#4E8E52', { grainA: 0.06, edge: null });
  const tent = (tx, ty, s, col) => {
    x.save(); x.translate(tx, ty); x.scale(s, s);
    piece(x, cutPoly([[-30, 0], [0, -40], [30, 0]], 9610 + tx, 0.4, 8), col, { margin: 1.5, grainA: 0.05 });
    x.fillStyle = 'rgba(255,255,255,0.8)'; x.beginPath(); x.moveTo(-10, 0); x.lineTo(0, -40); x.lineTo(10, 0); x.fill();
    x.strokeStyle = '#5A3A1E'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -40); x.lineTo(0, -54); x.stroke();
    x.fillStyle = C.yellow; x.beginPath(); x.moveTo(0, -54); x.lineTo(14, -50); x.lineTo(0, -46); x.fill();
    x.restore();
  };
  tent(420, 1078, 0.7, C.orange); tent(480, 1074, 0.55, C.purple); tent(880, 1070, 0.7, '#E8453C'); tent(940, 1074, 0.55, C.orange);
  // string of festival lights between the tents
  x.strokeStyle = 'rgba(60,30,40,0.5)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(420, 1040); x.quadraticCurveTo(650, 1080, 880, 1036); x.stroke();
  for (let k = 1; k < 12; k++) { const u = k / 12, px = lerp(420, 880, u), py = 1040 + 4 * 40 * u * (1 - u) * 0.95 - 4 * u; x.fillStyle = [C.yellow, '#FF8FB8', C.cyan][k % 3]; x.beginPath(); x.arc(px, py + 4, 3.5, 0, Math.PI * 2); x.fill(); }
  // the meadow
  const mg = x.createLinearGradient(0, 1100, 0, BOOK.bot);
  mg.addColorStop(0, '#6FB35E'); mg.addColorStop(1, '#4F9A4C');
  const near = []; for (let xx = BOOK.x; xx <= BOOK.x + BOOK.w; xx += 18) near.push([xx, 1112 + 8 * Math.sin(xx * 0.011 + 2)]);
  piece(x, cutPoly([...near, [BOOK.x + BOOK.w, BOOK.bot + 4], [BOOK.x, BOOK.bot + 4]], 9620, 0.8, 14), mg, { grainA: 0.06, edge: null });
  // the cobbled parade road
  piece(x, cutPoly([[BOOK.x, 1268], [BOOK.x + BOOK.w, 1262], [BOOK.x + BOOK.w, 1418], [BOOK.x, 1424]], 9621, 0.8, 14), '#E9CC9E', { grainA: 0.08, edge: 'rgba(120,80,40,0.3)' });
  for (let row = 0; row < 4; row++) for (let k = 0; k < 22; k++) {
    const px = BOOK.x + 12 + k * 48 + (row % 2) * 24 + r() * 6, py = 1286 + row * 36 + r() * 4;
    x.fillStyle = 'rgba(180,130,80,0.28)'; x.beginPath(); x.ellipse(px, py, 18, 9, 0, 0, Math.PI * 2); x.fill();
  }
  // paper flowers on the meadow
  for (let k = 0; k < 40; k++) {
    const px = BOOK.x + 10 + r() * (BOOK.w - 20), py = k % 2 ? 1130 + r() * 120 : 1440 + r() * 50;
    const col = ['#FFFDF8', C.yellow, '#FF8FB8', C.lilac][k % 4];
    for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; x.fillStyle = col; x.beginPath(); x.arc(px + Math.cos(a) * 4, py + Math.sin(a) * 4, 3.4, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = C.orange; x.beginPath(); x.arc(px, py, 2.4, 0, Math.PI * 2); x.fill();
  }
  // grass tufts
  x.strokeStyle = 'rgba(40,110,50,0.6)'; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < 50; k++) { const px = BOOK.x + r() * BOOK.w, py = k % 2 ? 1150 + r() * 100 : 1440 + r() * 55; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 4, py - 12); x.moveTo(px, py); x.lineTo(px + 5, py - 11); x.stroke(); }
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
const HEADLINES = { A: ['WHO CAN', 'PAY 40?'], B: ['ONLY 8?!'] };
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
  // out-of-focus meadow plants at the bottom (closest depth layer): tall grass on the left, a flower cluster right
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  x.lineCap = 'round';
  for (const [bx, a, l, col] of [[20, -0.1, 330, 'rgba(70,140,70,0.95)'], [70, 0.12, 280, 'rgba(90,165,80,0.95)'], [120, 0.3, 230, 'rgba(70,140,70,0.95)'], [160, -0.25, 190, 'rgba(90,165,80,0.95)']]) {
    x.strokeStyle = col; x.lineWidth = 18; x.beginPath(); x.moveTo(bx, 1960); x.quadraticCurveTo(bx + Math.sin(a) * l * 0.4, 1960 - l * 0.6, bx + Math.sin(a) * l + 30, 1960 - l); x.stroke();
  }
  x.strokeStyle = 'rgba(90,165,80,0.95)'; x.lineWidth = 10; x.beginPath(); x.moveTo(1000, 1960); x.lineTo(990, 1780); x.stroke();
  for (const [fx, fy, fr, col] of [[990, 1760, 34, 'rgba(255,143,184,0.95)'], [1050, 1840, 24, 'rgba(249,227,14,0.9)'], [940, 1860, 20, 'rgba(255,253,248,0.9)']]) { x.fillStyle = col; x.beginPath(); x.arc(fx, fy, fr, 0, Math.PI * 2); x.fill(); }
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
