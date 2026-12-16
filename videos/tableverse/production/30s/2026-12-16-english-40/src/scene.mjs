// "Colder Than Zero!" (negative numbers: counting back through zero) — Pop-up Counting Storybook (english-40).
// Entertainment first: on a sunny snow island six little penguins' ice stage is melting — the slab sags and cracks, and
// their ice bricks are slushy and dripping. The big thermometer says 3 °C: too warm. They tickle a sleepy snow cloud with
// a feather on a fishing rod, and every sneeze makes it one degree colder: 2, 1, 0 — cheers — "Is zero the bottom?" —
// no: minus 1, minus 2, minus 3. The bricks freeze hard; six penguins carry two ice bricks each (six columns of two) and
// the stage springs level. Showtime. Payoff on the thermometer: 0 is not the bottom; below zero come −1, −2, −3.
// Beat-synced cuts (100 bpm).
// Frame 0 / thumbnail: two candidates (THUMB_CAND=A the little penguin in tears under a dripping slushy brick, the
// stage sagging behind: "IT'S MELTING!"; THUMB_CAND=B the sweating sun beside the thermometer at 3 °C: "TOO WARM!"); the
// winner is the default (see qa/QA.md).
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawPenguin, drawBrick, drawJelly, drawCloud, drawSun, drawFlake, headTop, flipperTip, cloudNose, cloudMouth, SCARVES, SCARF_RGB, BRICK } from './penguin.mjs';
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
const CAND = process.env.THUMB_CAND || 'B';
const HIDE = !!process.env.HIDE_SUBJECT; // QA only: frame 0 without the cover subject (tonal-separation measurement)

// ------------------------------------------------------------------ layout (world px)
const CX = 500; // caption centre (captions live in x 100–900)
const CAP_Y = 372; // caption centre: the upper band y ≈ 280–460
const BOOK = { x: 30, y: 448, w: 1020, bot: 1500 }; // backdrop page
const BAR_Y = 412;
const RES = 2; // cached page texture at 2× so the close-ups stay sharp
const BAKER = { x: 250, y: 1690, s: 0.74 };
// the thermometer: a board on the left; T °C sits at y = Y0 − STEP·T (5 … −5), the zero line at Y0
const TH = { x: 185, y0: 920, step: 54, tubeTop: 628, bulbY: 1290, bulbR: 40, tagX: 266, bx0: 88, bx1: 318, by0: 584, by1: 1344 };
const tY = (t) => TH.y0 - TH.step * t;
const SUN = [430, 684, 60];
const CLOUD_HOME = [508, 748], CLOUD_S = 0.95;
// the ice stage: six columns of two bricks under a snow slab, between two ice pillars and an arch
const WALL = { x0: 400, col: 100, base: 1262, row: 48, s: 1.6 };
const brickPt = (k, j) => [WALL.x0 + WALL.col / 2 + WALL.col * k, WALL.base - WALL.row / 2 - WALL.row * j];
const SLAB = { x0: 384, x1: 1016, top: 1116, h: 50, crack: 700 };
const ARCH = { x0: 362, x1: 1038, y: 880, pillarW: 34 };
const FEET = 1468, PEN_S = 1.12;
const PX = (k) => 450 + 100 * k;
const HERO = 2; // the yellow-scarfed penguin on the cover
const HERO_FWD = { s: 1.34, dy: 24 }; // in the hook it stands one step in front of the others
const ROD_P = 1; // the orange-scarfed penguin holds the tickle rod
const SAG0 = 74; // how far the cracked slab sags at the crack before the rebuild
const COLD_SKY = 0.85;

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
const sf = (f) => f; // both candidates show the film's own opening state (nothing is staged for the cover)
const STEPS = [...T.DOWN, ...T.MINUS];

/** the temperature in °C (3 → 2 → 1 → 0 → −1 → −2 → −3, one step per sneeze) */
function temp(f) {
  let t = T.TEMP0;
  for (const s of STEPS) t -= E.inOutSine(prog(s - T.STEP, s, f));
  return t;
}
const cold = (f) => clamp((T.TEMP0 - temp(f)) / 6);
/** how soft the bricks are (1 slushy … 0 hard) and how hard/shiny (0 … 1) */
const slushAt = (f) => 1 - 0.45 * prog(294, 420, f) - 0.55 * prog(T.FREEZE[0], T.FREEZE[1] - 10, f);
const hardAt = (f, k = 0) => E.outCubic(prog(T.FREEZE[0] + 6 * k, T.FREEZE[0] + 6 * k + 16, f));
const sneezeFrames = STEPS.map((t) => t - T.STEP);

// ------------------------------------------------------------------ camera: one shot per beat-synced cut
function camera(f) {
  if (CAND === 'A' && f < 54) {
    // candidate A: close on the crying penguin standing in front of the line
    const u = E.inOutSine(prog(30, 54, f));
    if (f < 30) return { z: 3.9, fx: 650, fy: 1268 };
    return { z: lerp(3.9, 1.0, u), fx: lerp(650, 540, u), fy: lerp(1268, 960, u) };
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

// ------------------------------------------------------------------ the thermometer
const numStr = (t) => (t < 0 ? '−' + Math.abs(t) : String(t));
function tagStyle(t) {
  if (t > 0) return { fill: '#FFF1E8', ink: '#C93A16', ring: '#E9875E', glow: '255,140,90' };
  if (t === 0) return { fill: '#FFFFFF', ink: C.deep, ring: '#5D6BB0', glow: '255,250,220' };
  return { fill: '#EAF5FF', ink: '#1C5DB8', ring: '#6AA7E8', glow: '110,190,255' };
}
function numberTag(ctx, x, y, t, o = {}) {
  const { glow = 0, scale = 1, w = 74, h = 42, seed = 0, size = 30 } = o;
  const st = tagStyle(t);
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, w * 1.1);
    g.addColorStop(0, `rgba(${st.glow},${0.85 * glow})`); g.addColorStop(1, `rgba(${st.glow},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 1.1, 0, Math.PI * 2); ctx.fill();
  }
  piece(ctx, cutPoly(roundRectPts(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 14), 6100 + seed, 0.5, 10), st.ring, { margin: 1.5, grainA: 0.05, edge: 'rgba(30,30,80,0.35)' });
  piece(ctx, cutPoly(roundRectPts(-w / 2, -h / 2, w, h, 11), 6150 + seed, 0.4, 10), st.fill, { margin: 0, grainA: 0.04, edge: null });
  label(ctx, numStr(t), 0, 2, size, { fill: st.ink });
  ctx.restore();
}
/** highlight of tag t: [pulse 0–1, persist 0–1] */
function tagHi(t, f) {
  let p = 0, keep = 0;
  if (t === T.TEMP0) { p = Math.max(p, pulse(f, 70, 20)); if (f < 252) keep = 0.6; }
  STEPS.forEach((s, k) => {
    const nt = T.TEMP0 - 1 - k;
    if (nt !== t) return;
    if (f >= s - 2) { p = Math.max(p, pulse(f, s, 18)); keep = t < 0 ? 0.6 : f < STEPS[k + 1] - T.STEP || k === 5 ? 0.45 : 0; }
    if (t >= 0 && k < 5 && f >= STEPS[k + 1] - T.STEP) keep = t === 0 ? 0.35 : 0;
  });
  if (t === 0 && f >= T.ZERO_FLASH) { p = Math.max(p, pulse(f, T.ZERO_FLASH, 22)); keep = Math.max(keep, 0.55); }
  const ti = -t - 1;
  if (t < 0 && ti < 3 && f >= T.TILES[ti] - 2) { p = Math.max(p, 1.6 * pulse(f, T.TILES[ti] - 2, 20)); keep = 0.9; }
  return [p, keep];
}
function drawThermoLive(ctx, f, hideLiquid = false) {
  const t = temp(f);
  // the liquid: the bulb and a column up to the current temperature
  if (!hideLiquid) {
    const ly = tY(t);
    ctx.save();
    const lg = ctx.createLinearGradient(TH.x - 9, 0, TH.x + 9, 0);
    lg.addColorStop(0, '#D8261F'); lg.addColorStop(0.45, '#FF5A4A'); lg.addColorStop(1, '#C81E18');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.roundRect(TH.x - 9, ly, 18, TH.bulbY - ly, 9); ctx.fill();
    ctx.beginPath(); ctx.arc(TH.x, TH.bulbY, TH.bulbR - 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(TH.x - 10, TH.bulbY - 10, 7, 11, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(TH.x - 5, ly + 6, 3, TH.bulbY - ly - 30);
    // the level marker: a little arrow pointing at the top of the liquid
    const st = tagStyle(Math.round(t));
    ctx.translate(TH.x - 30, ly);
    ctx.globalAlpha *= 1 - prog(T.TILES[0] - 16, T.TILES[0] - 6, f);
    piece(ctx, [[-14, -11], [6, 0], [-14, 11]], t < -0.5 ? '#2F7BE0' : t < 0.5 ? '#4A4F9C' : '#F2553A', { margin: 2, grainA: 0, edge: 'rgba(30,30,80,0.4)' });
    ctx.restore();
    void st;
  }
  // the tags light up as the level passes them
  for (let k = 5; k >= -5; k--) {
    const [p, keep] = tagHi(k, f);
    if (p <= 0.01 && keep <= 0) continue;
    const big = k < 0 && f >= T.TILES[-k - 1] - 2 ? 0.12 : 0;
    numberTag(ctx, TH.tagX, tY(k), k, { glow: Math.min(1, Math.max(p, keep)), scale: 1 + big + 0.3 * p, seed: k + 6 });
  }
}
function drawSweep(ctx, f) {
  // payoff: a blue arrow runs down from 0 through −1, −2, −3 as they are spoken
  if (f < T.TILES[0] - 14) return;
  const u = clamp(lerp(0, 1, prog(T.TILES[0] - 14, T.TILES[2] + 4, f)));
  const x = TH.bx0 + 34, y0 = tY(0) + 6, y1 = lerp(y0, tY(-3) + 6, E.inOutSine(u));
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(60,150,255,0.35)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
  ctx.strokeStyle = '#2F86F0'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
  ctx.translate(x, y1 + 4); withShadow(ctx, 4, 0.3);
  piece(ctx, [[-14, -8], [14, -8], [0, 14]], '#2F86F0', { margin: 2, grainA: 0, edge: 'rgba(20,40,90,0.35)' });
  ctx.restore();
}
let THERMO = null;
function thermoArt() {
  // the board (warm above zero, icy below), the °C label, the glass tube and bulb, the ticks and the number tags
  if (THERMO) return THERMO;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const { bx0, bx1, by0, by1 } = TH;
  x.save(); withShadow(x, 10, 0.3, '20,40,80');
  piece(x, cutPoly(roundRectPts(bx0, by0, bx1 - bx0, by1 - by0, 40), 6001, 1, 14), '#FFFDF8', { margin: 3, grainA: 0.06, edge: 'rgba(40,40,90,0.4)' });
  x.restore();
  x.save(); pathFrom(x, roundRectPts(bx0 + 8, by0 + 8, bx1 - bx0 - 16, by1 - by0 - 16, 34)); x.clip();
  const warm = x.createLinearGradient(0, by0, 0, TH.y0); warm.addColorStop(0, '#FFE3D2'); warm.addColorStop(1, '#FFF0E4');
  x.fillStyle = warm; x.fillRect(bx0, by0, bx1 - bx0, TH.y0 - by0);
  const icy = x.createLinearGradient(0, TH.y0, 0, by1); icy.addColorStop(0, '#E6F3FF'); icy.addColorStop(1, '#C9E4FF');
  x.fillStyle = icy; x.fillRect(bx0, TH.y0, bx1 - bx0, by1 - TH.y0);
  x.restore();
  // the zero line across the board
  x.strokeStyle = C.deep; x.lineWidth = 4; x.setLineDash([10, 7]); x.beginPath(); x.moveTo(bx0 + 14, TH.y0); x.lineTo(bx1 - 14, TH.y0); x.stroke(); x.setLineDash([]);
  label(x, '°C', TH.x + 2, by0 + 30, 30, { fill: C.deep });
  // glass tube + bulb
  x.save(); withShadow(x, 5, 0.25, '20,40,80');
  piece(x, cutPoly(roundRectPts(TH.x - 18, TH.tubeTop, 36, TH.bulbY - TH.tubeTop, 18), 6002, 0.4, 10), '#F4FBFF', { margin: 2.5, grainA: 0.03, edge: 'rgba(40,60,110,0.45)' });
  piece(x, cutCircle(TH.x, TH.bulbY, TH.bulbR, TH.bulbR, 6003, 0.5, 30), '#F4FBFF', { margin: 2.5, grainA: 0.03, edge: 'rgba(40,60,110,0.45)' });
  x.restore();
  x.fillStyle = 'rgba(200,225,245,0.8)'; x.fillRect(TH.x - 10, TH.tubeTop + 10, 20, TH.bulbY - TH.tubeTop - 10);
  // ticks + tags
  for (let t = 5; t >= -5; t--) {
    const y = tY(t);
    x.strokeStyle = t === 0 ? C.deep : 'rgba(40,40,90,0.7)'; x.lineWidth = t === 0 ? 5 : 3;
    x.beginPath(); x.moveTo(TH.x + 20, y); x.lineTo(TH.x + (t === 0 ? 44 : 36), y); x.stroke();
    numberTag(x, TH.tagX, y, t, { seed: t + 6 });
  }
  THERMO = c;
  return c;
}

// ------------------------------------------------------------------ the stage
/** how far each half of the slab still sags at the crack (0 = level) */
function slabSag(f) {
  const l = SAG0 * (1 - E.outBack(prog(T.PLACE[0] - 4, T.PLACE[0] + 4, f)));
  const r = SAG0 * (1 - E.outBack(prog(T.PLACE[3] - 4, T.PLACE[3] + 4, f)));
  const wob = f < T.PLACE[0] - 4 ? 2 * Math.sin(f * 0.11) : 0;
  return [Math.max(-6, l + wob), Math.max(-6, r + wob)];
}
function drawSlab(ctx, f) {
  const [sl, sr] = slabSag(f);
  const heal = E.outCubic(prog(T.SLAB_POP, T.SLAB_POP + 10, f));
  const half = (x0, x1, dy0, dy1, seed) => {
    const pts = [[x0, SLAB.top + dy0], [x1, SLAB.top + dy1], [x1, SLAB.top + SLAB.h + dy1], [x0, SLAB.top + SLAB.h + dy0]];
    ctx.save(); withShadow(ctx, 8, 0.28, '20,50,90');
    const g = ctx.createLinearGradient(0, SLAB.top, 0, SLAB.top + SLAB.h);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.35, '#EEF7FD'); g.addColorStop(1, '#BCDDF0');
    piece(ctx, cutPoly(pts, seed, 0.6, 12), g, { margin: 2.5, grainA: 0.05, edge: 'rgba(40,90,140,0.45)' });
    ctx.restore();
  };
  // the crack: two halves meeting at x = crack, each pivoting at its pillar
  half(SLAB.x0, SLAB.crack + 3, 0, sl, 6201);
  half(SLAB.crack - 3, SLAB.x1, sr, 0, 6202);
  // the crack line (heals with a sparkle at SLAB_POP)
  if (heal < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - heal;
    ctx.strokeStyle = 'rgba(40,80,130,0.75)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    const y0 = SLAB.top + Math.max(sl, sr);
    ctx.beginPath(); ctx.moveTo(SLAB.crack - 2, y0 - 2); ctx.lineTo(SLAB.crack + 6, y0 + 14); ctx.lineTo(SLAB.crack - 5, y0 + 26); ctx.lineTo(SLAB.crack + 4, y0 + 38); ctx.lineTo(SLAB.crack - 1, y0 + SLAB.h); ctx.stroke();
    ctx.restore();
  }
  if (f >= T.SLAB_POP && f < T.SLAB_POP + 20) {
    const u = prog(T.SLAB_POP, T.SLAB_POP + 20, f);
    for (let k = 0; k < 4; k++) sparkle(ctx, SLAB.crack + 8 * Math.sin(k * 2.1), SLAB.top + 10 + 12 * k, 22 * Math.sin(Math.PI * u), 'rgba(255,255,255,0.95)');
  }
  // drips from the soft slab edge while it is warm
  if (f < 300) {
    ctx.fillStyle = 'rgba(120,200,235,0.85)';
    for (let k = 0; k < 7; k++) {
      const x = SLAB.x0 + 40 + k * 92;
      const dip = x < SLAB.crack ? sl * (x - SLAB.x0) / (SLAB.crack - SLAB.x0) : sr * (SLAB.x1 - x) / (SLAB.x1 - SLAB.crack);
      const u = (f * 0.035 + k * 0.37) % 1;
      const y = SLAB.top + SLAB.h + dip + 4 + 70 * u * u;
      ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(x, y, 3.5, 5 + 3 * u, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
function drawPuddle(ctx, f) {
  // the old bricks melted into a puddle and two slushy lumps under the slab; they freeze into a shiny sheet of ice
  const fr = E.outCubic(prog(T.FREEZE[0], T.FREEZE[1], f));
  ctx.save();
  const g = ctx.createLinearGradient(0, WALL.base - 10, 0, WALL.base + 26);
  g.addColorStop(0, fr > 0.5 ? '#E8F6FD' : '#9FD9F0'); g.addColorStop(1, fr > 0.5 ? '#BFE3F4' : '#6FBEE0');
  ctx.fillStyle = g; ctx.globalAlpha = 0.92;
  ctx.beginPath(); ctx.ellipse(700, WALL.base + 6, 330, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  if (fr < 1) {
    ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - fr)})`; ctx.lineWidth = 2;
    for (let k = 0; k < 3; k++) { const r = ((f * 0.6 + k * 30) % 90) / 90; ctx.beginPath(); ctx.ellipse(560 + 140 * k, WALL.base + 6, 18 + 40 * r, 4 + 6 * r, 0, 0, Math.PI * 2); ctx.globalAlpha = 1 - r; ctx.stroke(); }
    ctx.globalAlpha = 1;
  } else {
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(460, WALL.base); ctx.lineTo(540, WALL.base - 4); ctx.moveTo(800, WALL.base + 4); ctx.lineTo(900, WALL.base + 1); ctx.stroke();
  }
  // slushy lumps (they flatten into the ice as it freezes)
  const lump = (cx, w, h, seed) => {
    const hh = h * (1 - 0.8 * fr);
    piece(ctx, cutPoly([[cx - w, WALL.base + 4], [cx - w * 0.6, WALL.base - hh * 0.8], [cx, WALL.base - hh], [cx + w * 0.55, WALL.base - hh * 0.7], [cx + w, WALL.base + 4]], seed, 1, 8), fr > 0.5 ? '#D9F1FB' : '#A8DDF1', { margin: 1.5, grainA: 0.04, edge: 'rgba(40,110,150,0.4)' });
  };
  if (f < T.PLACE[2]) { lump(620, 60, 30, 6211); lump(800, 48, 24, 6212); }
  ctx.restore();
}
function drawWall(ctx, f) {
  for (let k = 0; k < 6; k++) for (let j = 0; j < 2; j++) {
    const land = T.PLACE[k] + 4 * j;
    if (f < land) continue;
    const [x, y] = brickPt(k, j);
    const g = pulse(f, land, 20);
    const tag = clamp(prog(land, land + 6, f));
    drawBrick(ctx, x, y + 4 * pulse(f, land, 6), { s: WALL.s, hard: 1, glow: Math.max(g, f >= 526 && f < 612 ? 0.25 : 0), glowCol: SCARF_RGB[k], tag, tagCol: SCARVES[k], seed: k * 2 + j });
  }
}
let STAGEART = null;
function stageArt() {
  // the ice pillars and the arch with a garland of paper snowflakes (static)
  if (STAGEART) return STAGEART;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pw = ARCH.pillarW;
  x.save(); withShadow(x, 8, 0.28, '20,50,90');
  for (const px of [ARCH.x0 + 6, ARCH.x1 - 6 - pw]) {
    const g = x.createLinearGradient(px, 0, px + pw, 0); g.addColorStop(0, '#DDF3FC'); g.addColorStop(1, '#A9D8EE');
    piece(x, cutPoly(roundRectPts(px, ARCH.y + 10, pw, WALL.base - ARCH.y - 6, 8), 6300 + px, 0.6, 12), g, { margin: 2.5, grainA: 0.05, edge: 'rgba(40,90,140,0.45)' });
  }
  piece(x, cutPoly(roundRectPts(ARCH.x0 - 10, ARCH.y - 16, ARCH.x1 - ARCH.x0 + 20, 32, 14), 6310, 0.8, 14), '#FFFFFF', { margin: 2.5, grainA: 0.05, edge: 'rgba(40,90,140,0.45)' });
  x.restore();
  // garland: a string with coloured paper snowflakes
  x.strokeStyle = 'rgba(40,60,110,0.5)'; x.lineWidth = 2;
  const gy = (gx) => ARCH.y + 18 + 26 * Math.sin(Math.PI * (gx - ARCH.x0) / (ARCH.x1 - ARCH.x0));
  x.beginPath(); for (let gx = ARCH.x0 + 20; gx <= ARCH.x1 - 20; gx += 10) (gx === ARCH.x0 + 20 ? x.moveTo(gx, gy(gx)) : x.lineTo(gx, gy(gx))); x.stroke();
  for (let k = 0; k < 9; k++) {
    const gx = ARCH.x0 + 60 + k * ((ARCH.x1 - ARCH.x0 - 120) / 8);
    drawFlake(x, gx, gy(gx) + 14, 12, k * 0.4, 1, SCARVES[k % 6], 3.4);
  }
  STAGEART = c;
  return c;
}
function drawIcicles(ctx, f) {
  // icicles under the arch grow as it gets colder
  const c = cold(f);
  if (c <= 0.02) return;
  ctx.fillStyle = 'rgba(225,245,255,0.95)';
  ctx.strokeStyle = 'rgba(80,140,190,0.5)'; ctx.lineWidth = 1.5;
  for (let k = 0; k < 15; k++) {
    const x = ARCH.x0 + 20 + k * 46;
    const len = c * (14 + 16 * ((k * 7) % 3));
    ctx.beginPath(); ctx.moveTo(x - 6, ARCH.y + 15); ctx.lineTo(x + 6, ARCH.y + 15); ctx.lineTo(x, ARCH.y + 15 + len); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
}

// ------------------------------------------------------------------ the snow cloud, the sun, snow
function cloudState(f) {
  const q = { x: CLOUD_HOME[0], y: CLOUD_HOME[1], s: CLOUD_S, face: 'sleep', puff: 0, squash: 0, look: [0, 0] };
  if (f < T.CLOUD_IN[0]) { q.x = 1260; return q; }
  if (f < T.CLOUD_IN[1]) {
    const u = E.inOutSine(prog(T.CLOUD_IN[0], T.CLOUD_IN[1], f));
    q.x = lerp(1260, CLOUD_HOME[0], u); q.y = CLOUD_HOME[1] - 30 * Math.sin(Math.PI * u);
  }
  q.y += 5 * Math.sin(f * 0.06);
  if (f >= T.TICKLE[0] && f < T.AH[0]) { q.squash = 0.5 * Math.abs(Math.sin(f * 0.6)); q.face = 'happy'; }
  if (f >= T.AH[0] && f < T.AH[1]) { q.face = 'ah'; q.puff = prog(T.AH[0], T.AH[1], f); }
  // each sneeze: an "ah" just before (quick ones), then "choo" with a recoil
  sneezeFrames.forEach((t, k) => {
    if (k > 0 && f >= t - 6 && f < t) { q.face = 'ah'; q.puff = prog(t - 6, t, f); }
    if (f >= t && f < t + 7) { q.face = 'choo'; q.puff = 0; q.squash = -0.8 * pulse(f, t, 7); q.y -= 10 * pulse(f, t, 8); }
  });
  if (f >= T.ZERO_CHEER[0] && f < sneezeFrames[3] - 6) { q.face = 'awake'; q.look = [-0.6, 0.6]; }
  if (f >= sneezeFrames[5] + 7) { q.face = 'happy'; q.y -= 14 * prog(sneezeFrames[5] + 7, sneezeFrames[5] + 30, f); }
  return q;
}
function drawSneezes(ctx, f, cq) {
  // a burst of snow from the cloud's mouth, down over the thermometer and the stage
  sneezeFrames.forEach((t, k) => {
    const a = f - t;
    if (a < 0 || a > 26) return;
    const [mx, my] = cloudMouth(cq.x, cq.y, cq.s);
    const r = rng(6400 + k);
    for (let i = 0; i < 26; i++) {
      const ang = Math.PI / 2 + 0.35 + (r() - 0.5) * 1.6, sp = 10 + r() * 9;
      const x = mx + Math.cos(ang) * sp * a * 1.6 - 4 * a, y = my + Math.sin(ang) * sp * a + 0.15 * a * a;
      drawFlake(ctx, x, y, 5 + r() * 6, a * 0.2 + i, (1 - a / 26) * 0.95);
    }
    if (a < 8) {
      ctx.save(); ctx.globalAlpha *= 0.55 * (1 - a / 8);
      const g = ctx.createRadialGradient(mx, my + 30, 10, mx, my + 30, 150);
      g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(mx, my + 30, 150, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  });
}
function drawSnowfall(ctx, f) {
  const c = cold(f);
  if (c <= 0.01) return;
  const r = rng(6501);
  const n = Math.round(46 * Math.min(1, c * 1.6));
  for (let k = 0; k < n; k++) {
    const x0 = BOOK.x + r() * BOOK.w, sp = 1.2 + r() * 1.6, ph = r() * 6.28, rr = 3 + r() * 5, y0 = r() * 1100;
    const y = BOOK.y + ((y0 + f * sp * 2.2) % (BOOK.bot - BOOK.y));
    drawFlake(ctx, x0 + 18 * Math.sin(f * 0.04 + ph), y, rr, f * 0.02 + ph, 0.75);
  }
}
function drawFrost(ctx, f) {
  // frost crystals creep in from the corners of the thermometer board and the pillars
  const fr = E.outCubic(prog(T.FREEZE[0] - 30, T.FREEZE[1], f));
  if (fr <= 0) return;
  const r = rng(6601);
  for (let k = 0; k < 26; k++) {
    const corner = [[TH.bx0 + 8, TH.by1 - 8], [TH.bx1 - 8, TH.by1 - 8], [ARCH.x0 + 20, WALL.base - 20], [ARCH.x1 - 20, WALL.base - 20], [TH.bx0 + 8, TH.by0 + 30]][k % 5];
    const a = r() * Math.PI * 2, d = r() * 70 * fr;
    drawFlake(ctx, corner[0] + Math.cos(a) * d, corner[1] + Math.sin(a) * d * 0.7, (4 + r() * 7) * fr, r() * 3, 0.85 * fr);
  }
}

// ------------------------------------------------------------------ the penguins
function penguinState(k, f) {
  const q = { x: PX(k), y: FEET, s: PEN_S, scarf: SCARVES[k], eyes: 'open', look: [0, -0.4], flipL: 150, flipR: 150, hop: 0, lean: 0, shiver: 0, mouth: 'smile', tears: 0, bricks: 2 };
  const hero = k === HERO;
  const sway = Math.sin(f * 0.07 + k * 1.3);
  if (f < 144) {
    q.lean = 3 * sway;
    if (hero) {
      q.eyes = 'teary'; q.look = [0, -0.5]; q.tears = 0.8 + 0.2 * Math.sin(f * 0.15); q.hop = 5 * pulse(f, 18, 8); q.mouth = 'open';
      // in the hook it stands one step in front of the line, then hops back into place
      const back = E.inOutSine(prog(62, 76, f));
      q.s = lerp(HERO_FWD.s, PEN_S, back); q.y = lerp(FEET + HERO_FWD.dy, FEET, back); q.hop += 16 * Math.sin(Math.PI * back);
    }
    else { q.eyes = 'open'; q.look = [Math.sign(HERO - k), 0.2]; q.lean = 5 * Math.sign(HERO - k) + 2 * sway; }
    if (f >= 54) { q.look = [-1, -0.4]; if (hero) q.mouth = 'smile'; }
  } else if (f < 252) {
    q.eyes = 'open'; q.look = [0.2, -1]; q.lean = 2 * sway;
    if (hero && f < 198) {
      q.look = [0, -1];
      if (f >= T.SLUSH.droop[0] && f < T.SLUSH.shake[0]) { q.eyes = 'closed'; q.mouth = 'open'; q.flipL = 120; q.flipR = 120; }
      if (f >= T.SLUSH.shake[0] && f < T.SLUSH.shake[1]) { q.shiver = 6 * Math.sin(f * 1.6); q.eyes = 'squeeze'; q.flipL = 130; q.flipR = 130; }
    }
    if (f >= 198) q.look = [-0.3, -1];
    if (k === ROD_P && f >= T.ROD[0]) { q.flipR = lerp(150, 120, prog(T.ROD[0], T.ROD[1], f)); q.eyes = 'happy'; q.look = [-0.5, -1]; }
    if (f >= T.AH[0]) { q.eyes = 'wide'; }
  } else if (f < T.FREEZE[0]) {
    const c = cold(f);
    q.look = [-1, -0.5]; q.eyes = 'open';
    q.shiver = 2.5 * c * Math.sin(f * 1.9 + k);
    sneezeFrames.forEach((t) => { if (f >= t && f < t + 8) { q.eyes = 'closed'; q.lean = 5 * pulse(f, t, 8); } });
    if (f >= T.ZERO_CHEER[0] && f < T.PUZZLE[0]) { q.eyes = 'happy'; q.mouth = 'open'; q.hop = 14 * Math.abs(Math.sin((f - T.ZERO_CHEER[0]) * 0.28 + k * 0.5)); q.flipL = q.flipR = 165; }
    if (f >= T.PUZZLE[0] && f < sneezeFrames[3]) { q.eyes = 'open'; q.look = [-1, -0.2]; q.lean = -6 * E.inOutSine(prog(T.PUZZLE[0], T.PUZZLE[0] + 8, f)) * (k % 2 ? 1 : -1); }
    if (f >= sneezeFrames[3] + 4) { q.eyes = f < T.MINUS[2] + 10 ? 'wide' : 'squeeze'; q.mouth = 'open'; }
    if (k === ROD_P && f < 300) q.flipR = 120;
  } else if (f < T.PLACE[k] - 10) {
    const h = hardAt(f, k);
    q.eyes = h > 0.5 ? 'happy' : 'squeeze'; q.shiver = 2 * (1 - h) * Math.sin(f * 1.9 + k);
    q.look = [0, -1]; q.mouth = h > 0.5 ? 'open' : 'smile';
    if (h > 0.5) q.hop = 6 * Math.abs(Math.sin((f - 460) * 0.2 + k));
  } else if (f < T.HOP_ON + 3 * k) {
    // lift the two bricks up into column k
    const P = T.PLACE[k];
    q.hop = 30 * Math.sin(Math.PI * prog(P - 10, P + 2, f));
    q.flipL = q.flipR = f < P + 2 ? 170 : 160 - 20 * prog(P + 2, P + 12, f);
    q.eyes = 'happy'; q.mouth = 'open'; q.look = [0, -1];
    q.bricks = f < P - 8 ? 2 : 0;
    if (f >= P + 12) { q.flipL = q.flipR = 140 + 20 * Math.sin(f * 0.3 + k); q.hop = 6 * Math.abs(Math.sin(f * 0.25 + k)); }
    if (f >= T.SLAB_POP) { q.flipL = q.flipR = 165; q.hop = 10 * Math.abs(Math.sin((f - T.SLAB_POP) * 0.3 + k)); }
  } else {
    // showtime: hop up onto the stage and dance
    q.bricks = 0;
    const h0 = T.HOP_ON + 3 * k;
    const u = E.inOutSine(prog(h0, h0 + 12, f));
    q.y = lerp(FEET, SLAB.top, u) - 60 * Math.sin(Math.PI * u);
    q.eyes = 'happy'; q.mouth = 'open';
    if (f >= h0 + 12) {
      const d = f - h0 - 12;
      q.hop = 8 * Math.abs(Math.sin(d * 0.22 + k * 0.6));
      q.lean = 8 * Math.sin(d * 0.18 + (k % 2) * Math.PI);
      q.flipL = 120 + 50 * Math.max(0, Math.sin(d * 0.18 + k));
      q.flipR = 120 + 50 * Math.max(0, Math.sin(d * 0.18 + k + Math.PI));
    }
    if (f >= T.ZERO_FLASH - 4) { q.look = [-1, -0.2]; }
  }
  if (q.eyes === 'open' && (f + 11 * k) % 61 < 3) q.eyes = 'closed';
  return q;
}
function headBrickPts(q) {
  const [hx, hy] = headTop(q);
  const k = q.s ?? 1;
  return [[hx, hy - (BRICK.h / 2 - 3) * k], [hx, hy - (BRICK.h * 1.5 - 4) * k]];
}
function drawPenguinWithBricks(ctx, k, f) {
  const q = penguinState(k, f);
  const hero = k === HERO;
  drawPenguin(ctx, q);
  const slush = slushAt(f), hard = hardAt(f, k);
  const drip = (f * 0.05 + k * 0.31) % 1;
  if (q.bricks === 2) {
    const [b0, b1] = headBrickPts(q);
    const wob = slush > 0.5 ? Math.sin(f * 0.2 + k) * 0.04 : 0;
    drawBrick(ctx, b0[0], b0[1], { s: q.s, slush, hard, rot: wob, seed: 20 + k, drip });
    // the hero's top brick flops over its face (the slush gag), then it shakes it back on top
    if (hero && f >= T.SLUSH.droop[0] && f < T.SLUSH.shake[1]) {
      const u = f < T.SLUSH.shake[0] ? E.outBack(prog(T.SLUSH.droop[0], T.SLUSH.droop[1], f)) : 1 - E.inOutSine(prog(T.SLUSH.shake[0] + 6, T.SLUSH.shake[1], f));
      const [hx, hy] = headTop(q);
      drawJelly(ctx, hx, hy + 30 * PEN_S * u - 4, PEN_S, u, f >= T.SLUSH.shake[0] ? Math.sin(f * 1.6) : 0);
    } else {
      drawBrick(ctx, b1[0], b1[1], { s: q.s, slush, hard, rot: -wob * 1.4, seed: 40 + k, drip: (drip + 0.5) % 1 });
    }
    if (hard > 0 && hard < 1) { const p = Math.sin(Math.PI * hard); sparkle(ctx, b1[0] + 20, b1[1] - 10, 22 * p, 'rgba(255,255,255,0.95)'); }
  } else if (f >= T.PLACE[k] - 8 && f < T.PLACE[k] + 6) {
    // the two bricks fly up from its head into column k (bottom slot first)
    const qStart = penguinState(k, T.PLACE[k] - 9);
    const starts = headBrickPts(qStart);
    for (let j = 0; j < 2; j++) {
      const land = T.PLACE[k] + 4 * j;
      if (f >= land) continue;
      const u = E.inOutSine(prog(T.PLACE[k] - 8 + 2 * j, land, f));
      const p = arcPt(starts[j], brickPt(k, j), u, 40);
      drawBrick(ctx, p[0], p[1], { s: lerp(PEN_S, WALL.s, u), hard: 1, glow: 0.6, glowCol: SCARF_RGB[k], seed: 60 + k * 2 + j });
    }
  }
  return q;
}
function drawRod(ctx, f, cq) {
  if (f < T.ROD[0] || f >= 300) return;
  const q = penguinState(ROD_P, f);
  const hand = [q.x + 34 * PEN_S, q.y - 80 * PEN_S];
  const u = E.outCubic(prog(T.ROD[0], T.ROD[1], f)) * (1 - prog(290, 300, f));
  const [nx, ny] = cloudNose(cq.x, cq.y, cq.s);
  const tip = lerpPt([hand[0] + 40, hand[1] - 60], [nx + 18, ny + 26], u);
  const wig = f >= T.TICKLE[0] && f < T.AH[1] ? 9 * Math.sin(f * 1.3) : 0;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#8A5A36'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hand[0], hand[1]); ctx.lineTo(tip[0] + wig * 0.3, tip[1]); ctx.stroke();
  ctx.strokeStyle = '#C08A5A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hand[0], hand[1] - 2); ctx.lineTo(tip[0] + wig * 0.3, tip[1] - 2); ctx.stroke();
  // the feather
  ctx.translate(tip[0] + wig, tip[1]); ctx.rotate(-0.7 + 0.25 * Math.sin(f * 1.1));
  withShadow(ctx, 3, 0.25);
  piece(ctx, cutPoly([[0, 0], [10, -18], [12, -42], [4, -62], [-4, -44], [-8, -20]], 6701, 0.6, 6), '#FF8FB6', { margin: 2, grainA: 0.04, edge: 'rgba(120,30,80,0.35)' });
  noShadow(ctx);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(1, -4); ctx.lineTo(4, -58); ctx.stroke();
  ctx.restore();
}
function drawSpotlights(ctx, f) {
  if (f < T.SPOT) return;
  const a = E.outCubic(prog(T.SPOT, T.SPOT + 8, f)) * (f >= T.PAGE_TURN[0] ? 1 : 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [sx, tx] of [[ARCH.x0 + 20, 640], [ARCH.x1 - 20, 760]]) {
    const sw = 30 * Math.sin(f * 0.05 + sx);
    const g = ctx.createLinearGradient(sx, ARCH.y, tx, SLAB.top);
    g.addColorStop(0, `rgba(255,245,200,${0.32 * a})`); g.addColorStop(1, `rgba(255,245,200,${0.12 * a})`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(sx - 8, ARCH.y + 10); ctx.lineTo(sx + 8, ARCH.y + 10); ctx.lineTo(tx + sw + 120, SLAB.top + 4); ctx.lineTo(tx + sw - 120, SLAB.top + 4); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function drawConfetti(ctx, f) {
  if (f < T.CHEER[0]) return;
  const r = rng(4001);
  const cols = [...SCARVES, '#FFFFFF', '#BFE9FF'];
  for (let k = 0; k < 56; k++) {
    const x0 = 50 + r() * 980, sp = 4 + r() * 4, ph = r() * 6.28, d0 = r() * 40;
    const t = f - T.CHEER[0] - d0;
    if (t < 0) continue;
    const y = BOOK.y - 20 + t * sp;
    if (y > BOOK.bot + 20) continue;
    const x = x0 + 26 * Math.sin(t * 0.12 + ph);
    if (x > TH.bx0 - 12 && x < TH.bx1 + 12 && y > TH.by0 - 12 && y < TH.by1 + 12) continue; // falls behind the thermometer: never over the -1, -2, -3 tags
    if (k % 2 === 0) drawFlake(ctx, x, y, 9, t * 0.12 + ph, 1, cols[k % cols.length], 3.2);
    else { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.2 + ph); ctx.fillStyle = cols[k % cols.length]; ctx.fillRect(-7, -4, 14, 8); ctx.restore(); }
  }
}

// ------------------------------------------------------------------ stage
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.CLOUD_IN[0] && f < T.FREEZE[0]) { st.aL = 40 + 10 * Math.sin(f * 0.5); st.fL = 60; st.eyes = 'open'; } // a shiver
  if (f >= T.CHEER[0] && f < 812) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.CHEER[0]) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}
function drawStage(ctx, f0) {
  const f = sf(f0);
  const cover = f0 < 54;
  const hideHero = HIDE && cover && CAND === 'A'; // the cover subject: the teary penguin and its bricks (A)
  const hideSun = HIDE && cover && CAND === 'B'; // the sun and the red liquid (B)
  ctx.save();
  ctx.beginPath(); ctx.rect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.clip(); // nothing pokes out past the page
  ctx.drawImage(pagePrint(false), 0, 0, W, BOOK.bot + 4);
  const c = cold(f) * COLD_SKY;
  if (c > 0.005) { ctx.save(); ctx.globalAlpha = c; ctx.drawImage(pagePrint(true), 0, 0, W, BOOK.bot + 4); ctx.restore(); }
  if (!hideSun) drawSun(ctx, SUN[0], SUN[1], SUN[2], { rot: f * 0.01, sweat: 1 - cold(f), mood: 'hot', dim: cold(f) });
  drawSnowfall(ctx, f);
  const cq = cloudState(f);
  drawCloud(ctx, cq.x, cq.y, cq.s, cq);
  ctx.drawImage(thermoArt(), 0, 0, W, BOOK.bot + 4);
  drawThermoLive(ctx, f, hideSun);
  drawSweep(ctx, f);
  ctx.drawImage(stageArt(), 0, 0, W, BOOK.bot + 4);
  drawIcicles(ctx, f);
  drawPuddle(ctx, f);
  drawWall(ctx, f);
  drawSlab(ctx, f);
  drawSpotlights(ctx, f);
  drawFrost(ctx, f);
  // penguins: in front of the stage until they hop onto it (then on top of the slab)
  const order = f < 80 ? [0, 1, 3, 4, 5, HERO] : [0, 1, 2, 3, 4, 5]; // the hero in front while it stands forward
  for (const k of order) {
    if (hideHero && k === HERO) continue;
    drawPenguinWithBricks(ctx, k, f);
  }
  drawRod(ctx, f, cq);
  drawSneezes(ctx, f, cq);
  drawConfetti(ctx, f);
  ctx.restore();
}

// ------------------------------------------------------------------ the snow-island page (static, 2×; warm and cold versions)
const PAGEPRINT = {};
function pagePrint(isCold) {
  // the upright backdrop page: sky, a strip of sea with icebergs, and the snow island
  const key = isCold ? 'cold' : 'warm';
  if (PAGEPRINT[key]) return PAGEPRINT[key];
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d');
  x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 4011, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  const sky = x.createLinearGradient(0, BOOK.y, 0, 1090);
  if (isCold) { sky.addColorStop(0, '#6E80C0'); sky.addColorStop(0.6, '#A7B6E2'); sky.addColorStop(1, '#DCE4F6'); }
  else { sky.addColorStop(0, '#2F95E0'); sky.addColorStop(0.45, '#6CBDF2'); sky.addColorStop(0.8, '#B5E2FB'); sky.addColorStop(1, '#FFE6BE'); }
  x.fillStyle = sky; x.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y);
  const r = rng(4012);
  // soft far clouds
  for (let k = 0; k < 5; k++) {
    const cx = BOOK.x + 120 + k * 210 + r() * 60, cy = 520 + r() * 140;
    x.fillStyle = isCold ? 'rgba(235,240,252,0.55)' : 'rgba(255,255,255,0.6)';
    for (let q = 0; q < 4; q++) { x.beginPath(); x.ellipse(cx + q * 30 - 45, cy - (q % 2) * 12, 40, 22, 0, 0, Math.PI * 2); x.fill(); }
  }
  // the sea and icebergs at the horizon
  const seaY = 1036;
  const sea = x.createLinearGradient(0, seaY, 0, seaY + 70);
  sea.addColorStop(0, isCold ? '#4C6FA8' : '#2E8FC8'); sea.addColorStop(1, isCold ? '#6A8BC0' : '#55B4DE');
  x.fillStyle = sea; x.fillRect(BOOK.x, seaY, BOOK.w, 80);
  for (const [bx, bw, bh, sd] of [[100, 120, 70, 4021], [330, 90, 46, 4022], [820, 150, 90, 4023], [980, 80, 40, 4024]]) {
    x.save(); withShadow(x, 6, 0.2, '20,50,90');
    piece(x, cutPoly([[bx - bw / 2, seaY + 8], [bx - bw * 0.3, seaY - bh * 0.7], [bx - bw * 0.05, seaY - bh], [bx + bw * 0.2, seaY - bh * 0.8], [bx + bw / 2, seaY + 8]], sd, 1, 12), isCold ? '#E4ECFA' : '#F4FBFF', { margin: 2, grainA: 0.05, edge: 'rgba(40,90,140,0.4)' });
    x.restore();
    x.fillStyle = isCold ? 'rgba(150,170,215,0.45)' : 'rgba(150,200,235,0.5)';
    x.beginPath(); x.moveTo(bx + bw * 0.2, seaY - bh * 0.8); x.lineTo(bx + bw / 2, seaY + 8); x.lineTo(bx + bw * 0.05, seaY + 8); x.closePath(); x.fill();
  }
  // the snow island: a far drift, then the near snow
  const drift = (base, amp, fr, ph, col, seed) => {
    const hp = [[BOOK.x - 10, BOOK.bot + 10]];
    for (let xx = BOOK.x - 10; xx <= BOOK.x + BOOK.w + 10; xx += 20) hp.push([xx, base - amp * Math.sin(xx / fr + ph)]);
    hp.push([BOOK.x + BOOK.w + 10, BOOK.bot + 10]);
    x.save(); withShadow(x, 8, 0.18, '20,50,90');
    piece(x, cutPoly(hp, seed, 1, 18), col, { margin: 0, grainA: 0.06 });
    x.restore();
  };
  drift(1104, 22, 150, 0.8, isCold ? '#D5DFF3' : '#E3F2FB', 4031);
  const snow = x.createLinearGradient(0, 1250, 0, BOOK.bot);
  snow.addColorStop(0, isCold ? '#F2F5FC' : '#FFFFFF'); snow.addColorStop(1, isCold ? '#CCD7EE' : '#D9EEF9');
  drift(1250, 10, 210, 2.2, snow, 4032);
  // blue shadows and sparkles in the snow
  x.fillStyle = isCold ? 'rgba(150,170,220,0.3)' : 'rgba(140,195,230,0.3)';
  for (let k = 0; k < 9; k++) { x.beginPath(); x.ellipse(BOOK.x + 60 + r() * 900, 1330 + r() * 150, 50 + r() * 40, 7, 0, 0, Math.PI * 2); x.fill(); }
  for (let k = 0; k < 30; k++) sparkle(x, BOOK.x + r() * BOOK.w, 1300 + r() * 190, 3 + r() * 4, 'rgba(255,255,255,0.9)');
  applyGrain(x, BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y, 0.07);
  x.restore();
  PAGEPRINT[key] = c;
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
const HEADLINES = { A: ["IT'S", 'MELTING!'], B: ['TOO', 'WARM!'] };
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
  // out-of-focus paper snowflakes and soft snow mounds at the bottom (closest depth layer)
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(10px)';
  for (const [mx, my, rx, ry] of [[40, 1960, 230, 120], [1060, 1990, 220, 130]]) { x.fillStyle = 'rgba(250,252,255,0.95)'; x.beginPath(); x.ellipse(mx, my, rx, ry, 0, 0, Math.PI * 2); x.fill(); }
  for (const [fx, fy, fr, col] of [[70, 1800, 34, 'rgba(255,255,255,0.95)'], [990, 1770, 30, 'rgba(191,233,255,0.95)'], [150, 1880, 20, 'rgba(209,152,250,0.9)']]) drawFlake(x, fx, fy, fr, 0.3, 1, col, 9);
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
