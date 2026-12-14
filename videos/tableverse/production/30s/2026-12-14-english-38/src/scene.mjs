// "Level the Feast!" (the meaning of the equals sign) — Pop-up Counting Storybook (english-38). Entertainment first: the
// lantern feast is ready in a dusk clearing, but the feast table — a plank that hangs from the old oak branch on a rope
// bridle, like a balance — hangs tipped hard down on one side. Three hedgehogs loaded the same red berries: Bramble's 5 and
// Hazel's 3 on the left tray, little Sprout's 4 on the right. Sprout tries to fix it by hanging on the high end — the
// table swings right over — he lets go — it swings back ("Sprout, you're not a berry!"). Count each side: five (a dice
// five) … six, seven, eight; and four (a square). 8 and 4 are not the same. Sprout curls into a ball, rolls through the
// berry bush and comes back with four berries stuck on his spines; he flicks them onto the right tray one by one, and
// every berry tips the table a step closer to level (the tilt is proportional to the difference, as on a real balance).
// The fourth berry levels it: the tags read 5 + 3 = 4 + 4 across the balance, the lanterns light, the feast begins:
// "Equals means the same on both sides." Beat-synced cuts (100 bpm).
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A the table tipped hard down, the worried hedgehogs: "IT'S
// TIPPING!"; THUMB_CAND=B Sprout hanging from the high end as the table swings over: "HANG ON, SPROUT!"); the winner is
// the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawHedgehog, drawBerry, drawTray, trayPt, drawLantern, drawMouse, HOGS } from './hedgehog.mjs';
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
const RING = [540, 860]; // the bridle ring: the balance pivot (the table turns about this point)
const PLANK_Y = 1090; // plank top surface, centre (level)
const HALF = 392; // half the plank length
const TRAY_U = 290, TRAY_V = -34, TRAY_RX = 140; // trays sit on the plank at ±290 (plank frame)
const BRANCH_Y = 560;
const GROUND = 1450; // the front ground line where the hedgehogs stand
const HOG_S = 1.15;
const HOGPOS = [[180, 1442, 1], [440, 1454, 1], [806, 1452, -1]]; // Bramble, Hazel, Sprout: [x, y, dir]
const BUSH = [985, 1335];
const MICE = [[112, 1262, 1, '#FF5C9A'], [662, 1250, -1, '#17C3B2']];
const LANTERNS = [ // hanging from the oak branch: [x, string length, colour]
  [120, 120, '#FFB36B'], [235, 205, '#FF8FB6'], [350, 150, '#FFE27A'], [440, 235, '#C9A6FF'],
  [650, 230, '#FFB36B'], [745, 150, '#FF8FB6'], [860, 205, '#FFE27A'], [965, 125, '#C9A6FF'],
];
// berries (tray coords: u along the tray, w across it): the left tray holds Bramble's 5 (a dice five) + Hazel's 3;
// the right tray Sprout's 4 (a square), later + 4 more (a second square)
const L5 = [[-92, -0.9], [-32, -0.9], [-62, 0], [-92, 0.9], [-32, 0.9]];
const L3 = [[40, -0.9], [96, -0.9], [68, 0.9]];
const R4 = [[-96, -0.9], [-42, -0.9], [-96, 0.9], [-42, 0.9]];
const R4B = [[42, -0.9], [96, -0.9], [42, 0.9], [96, 0.9]];
const SPROUT_BACK = [[-40, -120], [-8, -126], [-62, -96], [-24, -100]]; // where the four berries stick on Sprout's spines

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
const COVER_B = 165; // candidate B's frame 0 shows Sprout hanging from the high end as the table swings over
const sf = (f) => (CAND === 'B' && f < 54 ? COVER_B : f);

// ------------------------------------------------------------------ the balance: counts → target tilt → damped swing
const landed = (f) => T.FLICK.filter((t) => f >= t + T.FLICK_LEN).length;
const countL = () => 8;
const countR = (f) => 4 + landed(f);
const hanging = (f) => f >= T.SPROUT.grab && f < T.SPROUT.release;
function targetTilt(f) {
  if (hanging(f)) return 18; // Sprout outweighs the berries: the table swings right over the other way
  return 4 * (countR(f) - countL(f)); // degrees; + = right side down. 4° per berry of difference, 0 when the sides match
}
const TILT = (() => {
  const a = new Float64Array(T.FRAMES + 2);
  let th = -22, w = -0.5; // frame 0: the table hangs tipped hard down on the left (it bobs up to −13° and settles at −16°)
  const k = 0.03, c = 0.085;
  for (let f = 0; f < a.length; f++) {
    a[f] = th;
    const acc = -k * (th - targetTilt(f)) - c * w;
    w += acc; th += w;
  }
  return a;
})();
const tilt = (f) => TILT[Math.max(0, Math.min(TILT.length - 1, Math.round(f)))];
/** world position of a point given in the level table's world coords, after the table turns by `deg` about the ring */
function tableXY(p, deg) {
  const a = deg * D2R, dx = p[0] - RING[0], dy = p[1] - RING[1];
  return [RING[0] + dx * Math.cos(a) - dy * Math.sin(a), RING[1] + dx * Math.sin(a) + dy * Math.cos(a)];
}
const trayCentre = (side, deg) => tableXY([540 + side * TRAY_U, PLANK_Y + TRAY_V], deg);

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'B' && f < 54) return { z: 1.3, fx: 635, fy: 980 }; // candidate B: Sprout hanging from the high end
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  const u = (E[s.ease] || E.inOutSine)(prog(s.from, s.to, f));
  const z = lerp(s.z[0], s.z[1], u);
  let fx = lerp(s.f[0][0], s.f[1][0], u);
  if (z > 1.06) fx = clamp(fx, BOOK.x + 540 / z, BOOK.x + BOOK.w - 540 / z); // keep the close shots inside the page
  return { z, fx, fy: lerp(s.f[0][1], s.f[1][1], u) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ the hanging feast table
function trayBerries(side, f) {
  const out = [];
  if (side < 0) {
    const g5 = Math.max(pulse(f, T.COUNT_L[0], 22), f >= T.COUNT_L[0] && f < 360 ? 0.25 : 0);
    L5.forEach(([u, w]) => out.push({ u, w, glow: g5 }));
    L3.forEach(([u, w], k) => out.push({ u, w, glow: Math.max(pulse(f, T.COUNT_L[k + 1], 20), f >= T.COUNT_L[k + 1] && f < 360 ? 0.25 : 0) }));
  } else {
    const g4 = Math.max(pulse(f, T.COUNT_R, 22), f >= T.COUNT_R && f < 414 ? 0.25 : 0);
    R4.forEach(([u, w]) => out.push({ u, w, glow: g4 }));
    R4B.forEach(([u, w], k) => {
      const land = T.FLICK[k] + T.FLICK_LEN;
      if (f >= land) out.push({ u, w, lift: 10 * pulse(f, land, 8), glow: 0.6 * pulse(f, land, 14) });
    });
  }
  // after the payoff both sides glow together on "same on both sides"
  const gEnd = pulse(f, 764, 26);
  if (gEnd > 0) out.forEach((b) => { b.glow = Math.max(b.glow, 0.7 * gEnd); });
  return out;
}
function drawTable(ctx, f) {
  const deg = tilt(f);
  // the main rope from the branch to the ring
  ctx.strokeStyle = '#8A6A45'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(RING[0], BRANCH_Y + 10); ctx.lineTo(RING[0], RING[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,210,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(RING[0] - 2, BRANCH_Y + 10); ctx.lineTo(RING[0] - 2, RING[1]); ctx.stroke();
  ctx.save();
  ctx.translate(RING[0], RING[1]); ctx.rotate(deg * D2R); ctx.translate(-RING[0], -RING[1]);
  // the bridle: two ropes from the ring to the plank ends
  ctx.strokeStyle = '#8A6A45'; ctx.lineWidth = 5;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(RING[0], RING[1]); ctx.lineTo(540 + sd * (HALF - 14), PLANK_Y + 2); ctx.stroke(); }
  // ring
  ctx.lineWidth = 6; ctx.strokeStyle = '#C9A34A'; ctx.beginPath(); ctx.arc(RING[0], RING[1], 13, 0, Math.PI * 2); ctx.stroke();
  // the plank with a scalloped festival cloth (deep violet, yellow dots: it stands out against the sunset)
  ctx.save(); withShadow(ctx, 12, 0.32);
  piece(ctx, cutPoly([[540 - HALF, PLANK_Y], [540 + HALF, PLANK_Y], [540 + HALF, PLANK_Y + 26], [540 - HALF, PLANK_Y + 26]], 9601, 0.8, 18), '#B57A44', { margin: 2.5, grainA: 0.12, edge: 'rgba(60,30,10,0.4)' });
  ctx.restore();
  const cloth = [[540 - HALF + 10, PLANK_Y - 3], [540 + HALF - 10, PLANK_Y - 3]];
  for (let k = 0; k <= 14; k++) {
    const xx = 540 + HALF - 10 - k * ((2 * HALF - 20) / 14);
    cloth.push([xx, PLANK_Y + 40 + (k % 2 ? 0 : 12)]);
  }
  ctx.save(); withShadow(ctx, 5, 0.22);
  piece(ctx, cutPoly(cloth, 9602, 0.6, 16), C.violet, { margin: 0, grainA: 0.06, edge: 'rgba(20,6,70,0.5)' });
  ctx.restore();
  ctx.fillStyle = C.yellow;
  for (let k = 0; k < 14; k++) { const xx = 540 - HALF + 24 + k * 55; ctx.beginPath(); ctx.arc(xx, PLANK_Y + 22, 7, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#FFF3DC'; ctx.fillRect(540 - HALF + 10, PLANK_Y + 4, 2 * HALF - 20, 5);
  // trays + berries (they sit in the trays and turn with the table)
  for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(540 + side * TRAY_U, PLANK_Y + TRAY_V);
    drawTray(ctx, { r: TRAY_RX, berries: trayBerries(side, f) });
    ctx.restore();
  }
  ctx.restore();
}
// the number tags above the trays, and the "=" at the middle of the balance (screen-upright, they follow the trays)
function drawTags(ctx, f) {
  const deg = tilt(f);
  const tag = (x, y, text, s, wide, col) => {
    if (s <= 0.01) return;
    const w = wide ? 230 : 104, h = 104;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    withShadow(ctx, 8, 0.3);
    piece(ctx, cutPoly(roundRectPts(-w / 2, -h / 2, w, h, 50), 9700 + (wide ? 1 : 0), 1, 14), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
    noShadow(ctx);
    ctx.save(); ctx.font = `700 70px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(text, 0, 4); ctx.restore();
    ctx.restore();
  };
  const fade = 1 - prog(806, 812, f);
  if (fade <= 0) return;
  ctx.save(); ctx.globalAlpha *= fade;
  const [lx, ly] = trayCentre(-1, deg), [rx, ry] = trayCentre(1, deg);
  const TY = 128;
  if (f >= T.TAG_L) {
    const wide = f >= T.EQ_L;
    const s = wide ? E.outBack(prog(T.EQ_L, T.EQ_L + 8, f)) : E.outBack(prog(T.TAG_L, T.TAG_L + 8, f));
    tag(lx, ly - TY, wide ? '5 + 3' : '8', s, wide, C.deep);
  }
  if (f >= T.TAG_R) {
    const n = countR(f);
    const wide = f >= T.EQ_R;
    const last = wide ? T.EQ_R : n > 4 ? T.FLICK[n - 5] + T.FLICK_LEN : T.TAG_R;
    const s = E.outBack(prog(last, last + 8, f));
    const shake = f >= 440 && f < 462 ? 6 * Math.sin(f * 1.6) : 0; // the 4 shakes on "not the same"
    tag(rx + shake, ry - TY, wide ? '4 + 4' : String(n), s, wide, n === 8 ? C.deep : '#C2336C');
  }
  if (f >= T.EQ_MID) {
    const s = E.outBack(prog(T.EQ_MID, T.EQ_MID + 10, f));
    const gl = 0.5 + 0.5 * pulse(f, 764, 26);
    ctx.save(); ctx.translate(540, Math.min(ly, ry) - TY); ctx.scale(s, s);
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 110);
    g.addColorStop(0, `rgba(255,226,90,${0.55 * gl})`); g.addColorStop(1, 'rgba(255,226,90,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 110, 0, Math.PI * 2); ctx.fill();
    withShadow(ctx, 8, 0.3);
    piece(ctx, cutCircle(0, 0, 62, 62, 9710, 1, 30), C.purple, { margin: 4, grainA: 0.05, edge: 'rgba(30,10,60,0.4)' });
    noShadow(ctx);
    ctx.fillStyle = '#FFFDF8';
    ctx.fillRect(-34, -22, 68, 14); ctx.fillRect(-34, 8, 68, 14);
    ctx.restore();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ hedgehogs
const SPROUT_S = HOG_S * HOGS[2].s;
const HANG = [26 * SPROUT_S, 129 * SPROUT_S]; // hanging by his (stretched) paws: feet this far below the grip point
const gripPt = (deg) => tableXY([540 + HALF - 24, PLANK_Y + 26], deg); // the underside of the plank's right end
const SIT_X = () => gripPt(tilt(T.SPROUT.release))[0] + HANG[0] - 26; // where Sprout lands after letting go
function sproutState(f) {
  const [hx, hy] = HOGPOS[2];
  const q = { x: hx, y: hy, s: SPROUT_S, dir: -1, col: HOGS[2].col, hat: 'leaf', eyes: 'worried', mouth: 'o', look: [-0.3, -1], armF: 20, armB: 10 };
  const S = T.SPROUT;
  if (f < S.crouch) {
    q.eyes = f < 60 ? 'worried' : 'open'; q.look = f < 60 ? [-0.2, -1] : [-0.6, -0.6];
    if (f >= 100) { q.eyes = 'open'; q.mouth = 'smile'; q.look = [0.4, -1]; q.armF = 40 + 20 * Math.sin(f * 0.2); } // an idea…
  } else if (f < S.jump) { q.squash = 1; q.eyes = 'squeeze'; q.mouth = 'grin'; q.look = [0.3, -1]; }
  else if (f < S.grab) {
    const u = prog(S.jump, S.grab, f);
    const e = gripPt(tilt(S.grab));
    const p = arcPt([hx, hy], [e[0] + HANG[0], e[1] + HANG[1]], E.outQuad(u), 60);
    q.x = p[0]; q.y = p[1]; q.armF = q.armB = 178; q.reach = lerp(30, 95, E.outQuad(u)); q.eyes = 'wide'; q.mouth = 'grin'; q.look = [0, -1];
  } else if (f < S.release) {
    const e = gripPt(tilt(f));
    q.x = e[0] + HANG[0]; q.y = e[1] + HANG[1];
    q.armF = 180; q.armB = 176; q.reach = 95; q.eyes = 'happy'; q.mouth = 'grin'; q.blush = 1;
  } else if (f < S.land) {
    const e = gripPt(tilt(S.release));
    const u = prog(S.release, S.land, f);
    q.x = e[0] + HANG[0] - 26 * u; q.y = lerp(e[1] + HANG[1], GROUND, E.inQuad(u));
    q.armF = q.armB = 160; q.reach = lerp(95, 30, u); q.eyes = 'wide'; q.mouth = 'o';
  } else if (f < T.ROLL.curl) {
    q.x = SIT_X(); q.y = GROUND;
    if (f < S.land + 10) { q.squash = 1 - prog(S.land, S.land + 10, f); q.eyes = 'squeeze'; q.mouth = 'o'; }
    else if (f < 256) { q.eyes = 'closed'; q.mouth = 'smile'; q.blush = 1; } // sheepish
    else { q.eyes = 'open'; q.mouth = f >= 418 && f < 462 ? 'flat' : 'smile'; q.look = f < 360 ? [-1, -0.7] : [0.3, -0.8]; }
  } else {
    const sx = SIT_X();
    const R = T.ROLL;
    if (f < R.go) { q.x = sx; q.curl = prog(R.curl, R.go, f) > 0.5 ? 1 : 0; q.squash = 0.6 * pulse(f, R.curl, 6); q.eyes = 'squeeze'; }
    else if (f < R.bush) { const u = E.inQuad(prog(R.go, R.bush, f)); q.x = lerp(sx, BUSH[0] + 20, u); q.curl = 1; q.spin = (q.x - sx) / 50; }
    else if (f < R.out) { q.x = BUSH[0] + 20; q.curl = 1; q.hidden = true; }
    else if (f < R.back) { const u = E.outQuad(prog(R.out, R.back, f)); q.x = lerp(BUSH[0] + 20, sx, u); q.curl = 1; q.spin = -(BUSH[0] + 20 - q.x) / 50; q.berries = SPROUT_BACK; }
    else {
      q.x = sx; q.curl = f < R.uncurl ? 1 : 0;
      const left = T.FLICK.filter((t) => f < t).length;
      q.berries = SPROUT_BACK.slice(4 - left);
      q.eyes = 'happy'; q.mouth = 'grin'; q.blush = 1; q.look = [0, -1];
      let hop = 0; T.FLICK.forEach((t) => { hop = Math.max(hop, 16 * pulse(f, t - 2, 8)); });
      q.hop = hop; q.armF = 120 + 40 * Math.sin(f * 0.6) * (f < T.LEVEL ? 1 : 0);
      if (f >= T.LEVEL + 8) { q.eyes = 'happy'; q.mouth = 'grin'; q.armF = q.armB = 160; q.hop = f >= T.CHEER[0] ? 12 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.22)) : 0; }
    }
    if (q.curl) q.y = GROUND;
  }
  if (q.eyes === 'open' && f % 64 < 3) q.eyes = 'closed';
  return q;
}
function hogState(k, f) {
  if (k === 2) return sproutState(f);
  const [hx, hy, dir] = HOGPOS[k];
  const P = HOGS[k];
  const q = { x: hx, y: hy, s: HOG_S * P.s, dir, col: P.col, hat: P.hat, eyes: 'open', mouth: 'smile', look: [0.4, -0.8], armF: 15, armB: 10 };
  if (f < 64) { q.eyes = k ? 'worried' : 'wide'; q.mouth = k ? 'o' : 'open'; q.look = [0.2, -1]; if (k === 1) q.armF = 150; } // Hazel's paws to her cheeks
  else if (f < 144) { q.eyes = 'worried'; q.mouth = 'flat'; q.look = [0.3, -1]; }
  else if (f < 212) { q.eyes = 'wide'; q.mouth = 'o'; q.look = [1, -0.6]; q.armF = 120; }
  else if (f < 256) { q.eyes = 'happy'; q.mouth = 'grin'; q.look = [1, 0]; q.armF = k ? 150 : 60; } // giggling at Sprout
  else if (f < 414) { q.look = f < 360 ? [0.2, -1] : [1, -0.8]; q.armF = k === 1 ? 125 : 20; q.mouth = 'smile'; } // Hazel points: count!
  else if (f < 470) { q.eyes = 'worried'; q.mouth = 'flat'; q.look = [0.6, -0.8]; }
  else if (f < T.LEVEL + 8) { q.look = [1, -0.2]; q.mouth = 'o'; q.eyes = 'open'; }
  else { q.eyes = 'happy'; q.mouth = 'grin'; q.blush = 1; q.armF = q.armB = 160; q.hop = 14 * Math.abs(Math.sin((f - T.LEVEL) * 0.2 + k)); }
  if (f >= T.CHEER[0]) q.hop = 14 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.22 + k * 1.3));
  if (q.eyes === 'open' && (f + 23 * k) % 70 < 3) q.eyes = 'closed';
  return q;
}
function drawFlickBerries(ctx, f) {
  T.FLICK.forEach((t, k) => {
    if (f < t || f >= t + T.FLICK_LEN) return;
    const sq = sproutState(t);
    const b = SPROUT_BACK[k];
    const from = [sq.x - b[0] * sq.s, sq.y + b[1] * sq.s]; // dir -1 mirrors x
    const deg = tilt(t + T.FLICK_LEN);
    const [u, w] = R4B[k];
    const tp = trayPt(u, w, TRAY_RX);
    const to = tableXY([540 + TRAY_U + tp[0], PLANK_Y + TRAY_V + tp[1] - 12], deg);
    const p = arcPt(from, to, E.inOutSine(prog(t, t + T.FLICK_LEN, f)), 120);
    drawBerry(ctx, p[0], p[1], 21, { rot: f * 0.5 });
  });
}
function drawBush(ctx, f) {
  const shake = f >= T.ROLL.bush && f < T.ROLL.out + 4 ? 7 * Math.sin(f * 1.9) : 0;
  const [bx, by] = BUSH;
  ctx.save(); ctx.translate(bx + shake, by);
  withShadow(ctx, 10, 0.3);
  for (const [dx, dy, r, col, sd] of [[-70, 20, 90, '#3E8A45', 9801], [40, -40, 110, '#4CA252', 9802], [-10, 60, 95, '#3A7F40', 9803], [90, 50, 90, '#469B4C', 9804]]) {
    piece(ctx, cutCircle(dx, dy, r, r * 0.9, sd, 3, 30), col, { margin: 3, grainA: 0.08 });
  }
  noShadow(ctx);
  const r = rng(9805);
  for (let k = 0; k < 16; k++) {
    const px = -120 + r() * 230, py = -110 + r() * 200;
    drawBerry(ctx, px, py, 13, { rot: r() });
  }
  ctx.restore();
  // leaves flying out while Sprout rummages
  if (f >= T.ROLL.bush && f < T.ROLL.out + 14) {
    const r2 = rng(9806);
    for (let k = 0; k < 10; k++) {
      const t = f - T.ROLL.bush - k * 2;
      if (t < 0 || t > 20) continue;
      const a = -Math.PI / 2 + (r2() - 0.5) * 2.2, sp = 7 + r2() * 6;
      const x = bx - 40 + Math.cos(a) * sp * t, y = by - 60 + Math.sin(a) * sp * t + 0.4 * t * t;
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.3 + k);
      ctx.fillStyle = k % 2 ? '#E0752E' : '#57B84F'; ctx.beginPath(); ctx.ellipse(0, 0, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }
}
function drawLanterns(ctx, f) {
  LANTERNS.forEach(([x, len, col], k) => {
    const lit = E.outCubic(prog(T.LIGHT[0] + k * 6, T.LIGHT[0] + k * 6 + 10, f));
    const by = branchY(x);
    const sway = 0.05 * Math.sin(f * 0.05 + k * 1.3) + (f < 60 ? 0.04 * Math.sin(f * 0.3) : 0);
    ctx.strokeStyle = 'rgba(70,40,30,0.7)'; ctx.lineWidth = 2.5;
    const lx = x + Math.sin(sway) * len, ly = by + Math.cos(sway) * len;
    ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(lx, ly - 34); ctx.stroke();
    drawLantern(ctx, lx, ly, 34, col, lit, sway);
  });
}
function drawMice(ctx, f) {
  MICE.forEach(([x, y, dir, col], k) => {
    const cheer = f >= T.LEVEL + 10 ? 1 : 0;
    drawMouse(ctx, { x, y, s: 0.62, dir, col, arms: cheer, lit: E.outCubic(prog(T.LIGHT[0] + 50 + k * 8, T.LIGHT[0] + 60 + k * 8, f)), hop: cheer * 10 * Math.abs(Math.sin(f * 0.25 + k)) });
  });
}
function drawConfetti(ctx, f) {
  if (f < T.CHEER[0]) return;
  const r = rng(3801);
  const cols = ['#FF5C9A', '#FF8A1E', '#17C3B2', '#8E5CFF', '#FFD23A', '#FFFDF8'];
  for (let k = 0; k < 80; k++) {
    const x0 = 40 + r() * 1000, sp = 5 + r() * 5, ph = r() * 6.28, d0 = r() * 30;
    const t = f - T.CHEER[0] - d0;
    if (t < 0) continue;
    const y = BRANCH_Y + t * sp;
    if (y > BOOK.bot + 20) continue;
    const x = x0 + 26 * Math.sin(t * 0.12 + ph);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.2 + ph);
    ctx.fillStyle = cols[k % cols.length]; ctx.fillRect(-7, -4, 14, 8);
    ctx.restore();
  }
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.SPROUT.grab && f < T.SPROUT.land + 20) { st.eyes = 'open'; st.mouth = 'open'; }
  if (f >= T.LEVEL + 8 && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.LEVEL) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  const hideTable = HIDE && f0 < 54; // the cover subject of both candidates: the tipping table (+ Sprout hanging in B)
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  ctx.drawImage(pagePrint(), 0, 0, W, BOOK.bot + 4);
  drawSkyLive(ctx, f);
  ctx.drawImage(branchArt(), 0, 0, W, BOOK.bot + 4);
  drawLanterns(ctx, f);
  drawMice(ctx, f);
  if (!hideTable) drawTable(ctx, f);
  drawBush(ctx, f);
  for (let k = 0; k < 3; k++) {
    const q = hogState(k, f);
    if (q.hidden || (hideTable && k === 2 && CAND === 'B')) continue;
    drawHedgehog(ctx, q);
  }
  drawFlickBerries(ctx, f);
  drawTags(ctx, f);
  drawConfetti(ctx, f);
  ctx.restore();
}
function drawSkyLive(ctx, f) {
  // a few early stars twinkle at the top of the dusk sky
  const r = rng(3803);
  for (let k = 0; k < 18; k++) {
    const x = 60 + r() * 960, y = BOOK.y + 20 + r() * 170, ph = r() * 6.28;
    const a = 0.35 + 0.35 * Math.sin(f * 0.08 + ph);
    sparkle(ctx, x, y, 5 + r() * 5, `rgba(255,250,220,${a})`);
  }
}

// ------------------------------------------------------------------ the dusk clearing page (static, 2×)
const branchY = (x) => BRANCH_Y + 0.00018 * (x - 560) * (x - 560) - 0.02 * (x - 560) + 8 * Math.sin(x / 90);
let PAGEPRINT = null;
function pagePrint() {
  // the upright backdrop page: a woodland clearing at dusk, seen from the side — a peach-to-violet sky, plum and olive
  // hills, two autumn trees framing the page, a mossy meadow with fallen leaves. The oak branch, lanterns, table,
  // hedgehogs, mice and the berry bush are drawn live / on their own layers.
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 3811, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const sky = x.createLinearGradient(0, BOOK.y, 0, 1200);
  sky.addColorStop(0, '#4A3A86'); sky.addColorStop(0.35, '#9A5C9C'); sky.addColorStop(0.7, '#F08A7E'); sky.addColorStop(1, '#FFC98A');
  x.fillStyle = sky; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  const r = rng(3812);
  // a low sun glow behind the hills
  const sg = x.createRadialGradient(700, 1150, 20, 700, 1150, 420);
  sg.addColorStop(0, 'rgba(255,236,170,0.85)'); sg.addColorStop(1, 'rgba(255,200,130,0)');
  x.fillStyle = sg; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  // soft paper clouds
  for (const [cx, cy, w] of [[250, 820, 150], [820, 760, 120], [600, 900, 90]]) {
    x.save(); withShadow(x, 4, 0.12);
    piece(x, cutCircle(cx, cy, w, w * 0.32, 3813 + cx, 2, 26), 'rgba(255,214,200,0.55)', { margin: 0, grainA: 0.04, edge: null });
    x.restore();
  }
  // hills: far plum, near olive
  const hill = (base, amp, fr, ph, col, seed) => {
    const hp = [[BOOK.x - 10, BOOK.bot + 10]];
    for (let xx = BOOK.x - 10; xx <= BOOK.x + BOOK.w + 10; xx += 20) hp.push([xx, base - amp * Math.sin(xx / fr + ph) - amp * 0.5 * Math.sin(xx / (fr * 0.43) + ph * 2)]);
    hp.push([BOOK.x + BOOK.w + 10, BOOK.bot + 10]);
    x.save(); withShadow(x, 8, 0.2);
    piece(x, cutPoly(hp, seed, 1.2, 18), col, { margin: 0, grainA: 0.08 });
    x.restore();
  };
  hill(1130, 40, 170, 0.6, '#8C5A86', 3814);
  hill(1195, 30, 210, 2.1, '#6F7F4A', 3815);
  // the meadow
  const mg = x.createLinearGradient(0, 1230, 0, BOOK.bot);
  mg.addColorStop(0, '#7FA650'); mg.addColorStop(1, '#5C8A3E');
  x.save(); withShadow(x, 10, 0.25);
  const mp = [[BOOK.x - 10, BOOK.bot + 10]];
  for (let xx = BOOK.x - 10; xx <= BOOK.x + BOOK.w + 10; xx += 20) mp.push([xx, 1252 + 10 * Math.sin(xx / 120)]);
  mp.push([BOOK.x + BOOK.w + 10, BOOK.bot + 10]);
  piece(x, cutPoly(mp, 3816, 1.2, 18), mg, { margin: 0, grainA: 0.1 });
  x.restore();
  // grass tufts + fallen leaves
  x.strokeStyle = 'rgba(40,90,30,0.55)'; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < 70; k++) { const px = BOOK.x + r() * BOOK.w, py = 1270 + r() * 220; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 4 + r() * 8, py - 12 - r() * 10); x.stroke(); }
  for (let k = 0; k < 46; k++) {
    const px = BOOK.x + r() * BOOK.w, py = 1280 + r() * 210;
    x.save(); x.translate(px, py); x.rotate(r() * 6.28);
    x.fillStyle = ['#E0752E', '#C94A3A', '#F0A93A', '#B8662E'][k % 4]; x.beginPath(); x.ellipse(0, 0, 11, 5.5, 0, 0, Math.PI * 2); x.fill();
    x.restore();
  }
  // two autumn trees framing the page (trunks; their crowns are on the branch layer)
  for (const [tx, w] of [[70, 74], [1010, 70]]) {
    x.save(); withShadow(x, 12, 0.3);
    piece(x, cutPoly([[tx - w / 2, BOOK.bot + 10], [tx - w / 2 + 10, 600], [tx + w / 2 - 6, 600], [tx + w / 2, BOOK.bot + 10]], 3817 + tx, 1.5, 18), '#6B4A33', { margin: 0, grainA: 0.12 });
    x.restore();
    x.strokeStyle = 'rgba(40,24,14,0.35)'; x.lineWidth = 3;
    for (let k = 0; k < 6; k++) { const py = 700 + k * 120 + r() * 40; x.beginPath(); x.moveTo(tx - w / 3, py); x.quadraticCurveTo(tx, py + 20, tx + w / 4, py - 6); x.stroke(); }
  }
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.08);
  x.restore();
  PAGEPRINT = c;
  return c;
}
let BRANCHART = null;
function branchArt() {
  // the old oak branch across the top of the page (the table and lanterns hang from it) with autumn leaf clusters
  if (BRANCHART) return BRANCHART;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const top = [], bot = [];
  for (let xx = BOOK.x - 20; xx <= BOOK.x + BOOK.w + 20; xx += 20) {
    const th = 30 - 10 * Math.abs(xx - 560) / 560;
    top.push([xx, branchY(xx) - th]); bot.push([xx, branchY(xx) + th * 0.6]);
  }
  x.save(); withShadow(x, 12, 0.32);
  piece(x, cutPoly([...top, ...bot.reverse()], 3831, 1.4, 16), '#6B4A33', { margin: 2, grainA: 0.12, edge: 'rgba(30,15,8,0.5)' });
  x.restore();
  x.strokeStyle = 'rgba(40,24,14,0.4)'; x.lineWidth = 2.5;
  for (let xx = 60; xx < 1040; xx += 70) { x.beginPath(); x.moveTo(xx, branchY(xx) - 10); x.quadraticCurveTo(xx + 25, branchY(xx + 25) - 4, xx + 50, branchY(xx + 50) - 12); x.stroke(); }
  const r = rng(3832);
  const cols = ['#E0752E', '#C94A3A', '#F0A93A', '#D9602F'];
  for (const [cx, cy, n, rr] of [[70, 520, 9, 95], [1010, 520, 9, 95], [300, 500, 5, 60], [800, 505, 5, 60]]) {
    for (let k = 0; k < n; k++) {
      const px = cx + (r() - 0.5) * rr * 2, py = cy + (r() - 0.5) * rr;
      x.save(); withShadow(x, 8, 0.25);
      piece(x, cutCircle(px, py, 42 + r() * 26, 34 + r() * 18, 3833 + k + cx, 2.5, 24), cols[k % 4], { margin: 2, grainA: 0.08 });
      x.restore();
    }
  }
  BRANCHART = c;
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
const HEADLINES = { A: ["IT'S", 'TIPPING!'], B: ['HANG ON,', 'SPROUT!'] };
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
