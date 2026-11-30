// "Can We Reach Pip?" (one lantern chain of 7 reaches the first ledge; baby bat Pip is 3 times as far down, so the rescue
// line is 3 chains of 7 — 3 times as many lanterns: 3 × 7 = 21) — Pop-up Counting Storybook (english-27). Entertainment
// first: a cave cut-away; the bat family hangs under the rim; the test chain stops at the first ledge; the first span
// copies itself down twice to Pip's ledge; three little bats fly in three chains (7, 14, 21); Pip climbs the lanterns
// to safety. Beat-synced cuts; sharp close-ups; a tracking shot up the rescue line.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { E, clamp, lerp, prog, rng, D2R } from './util.mjs';
import { drawBat, drawLantern } from './bat.mjs';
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

// ------------------------------------------------------------------ layout (world px)
const CX = 500; // caption centre (captions live in x 100–900)
const CAP_Y = 372; // caption centre: the upper band y ≈ 280–460
const BOOK = { x: 30, y: 448, w: 1020, bot: 1500 }; // backdrop page
const BAR_Y = 412;
const RES = 2; // cached page texture at 2× so the close-ups stay sharp
const RIM = 600; // underside of the rock rim; hooks hang from it
const HOOK_L = 330, HOOK_R = 690, HOOK_Y = 606;
const D = 270; // one chain = one span = hook → first ledge
const SPAN = (k) => HOOK_Y + D * k; // top of span k (0-based)
const LEDGE1 = { x0: 30, x1: 300, y: HOOK_Y + D }; // first ledge (left wall)
const PIPLEDGE = { x0: 600, x1: 1050, y: HOOK_Y + 3 * D }; // Pip's ledge, 3 spans down
const lanternY = (y0, i) => y0 + 22 + 37.5 * i; // lantern i (0..6) of a chain hanging from y0
const PIP_HOME = [770, PIPLEDGE.y - 40];
const BAKER = { x: 250, y: 1690, s: 0.74 };
// the family: Mum and Dad stay; three kids fetch the rescue chains
const HANG = [[170, 'Mum', '#B07CF5', 1.25], [455, 'k1', '#C59BFF', 1.0], [570, 'k2', '#A67CFF', 1.0], [835, 'k3', '#9A6BF5', 1.0], [940, 'Dad', '#8F5CF0', 1.25]];
const KIDS = [1, 2, 3]; // index into HANG for rescue chains 1–3
const hangY = (s) => RIM + 34 * s;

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
function glowDisc(ctx, x, y, r, a, col = '255,236,130') {
  if (a < 0.02) return;
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, `rgba(${col},${0.85 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

// ------------------------------------------------------------------ camera: one shot per beat-synced cut (the climb shot tracks Pip)
function camera(f) {
  const s = T.SHOTS.find((sh) => f >= sh.from && f < sh.to) || T.SHOTS[T.SHOTS.length - 1];
  if (s.track) {
    const p = pipState(f);
    const u = prog(T.CLIMB[0], T.CLIMB[1], f);
    return { z: s.z[0], fx: lerp(s.f[0][0], s.f[1][0], E.inOutSine(u)), fy: clamp(p.y - 40, s.f[1][1], s.f[0][1]) };
  }
  const u = E.inOutSine(prog(s.from, s.to, f));
  return { z: lerp(s.z[0], s.z[1], u), fx: lerp(s.f[0][0], s.f[1][0], u), fy: lerp(s.f[0][1], s.f[1][1], u) };
}
function applyCam(ctx, cam, factor) {
  const z = 1 + (cam.z - 1) * factor;
  const fx = 540 + (cam.fx - 540) * factor, fy = 960 + (cam.fy - 960) * factor;
  ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-fx, -fy);
}

// ------------------------------------------------------------------ states
function kidPath(k, f) {
  // kid k fetches rescue chain k: leaves its hang spot, flies off to the right, flies the chain in, clips it, flies home
  const [hx, , , s] = HANG[KIDS[k]];
  const home = [hx, hangY(s)], exit = [1180, 470], t = T.CHAIN_CLIP[k];
  const attach = [HOOK_R, SPAN(k) - 40 * s];
  const l0 = 268 + 6 * k, l1 = l0 + 22;
  if (f < l0) return { x: home[0], y: home[1], hang: true, fly: 0 };
  if (f < l1) { const u = E.inOutSine((f - l0) / (l1 - l0)); return { x: lerp(home[0], exit[0], u), y: lerp(home[1], exit[1], u) - 60 * Math.sin(Math.PI * u), hang: false, fly: 1 }; }
  if (f < t - T.FLY) return null; // off the page, fetching
  if (f < t) { const u = E.outCubic((f - (t - T.FLY)) / T.FLY); return { x: lerp(exit[0], attach[0], u) + 80 * Math.sin(Math.PI * u), y: lerp(exit[1], attach[1], u), hang: false, fly: 1, carry: true, swing: 0.5 * (1 - u) * Math.sin(f * 0.6) }; }
  const r0 = t + 6, r1 = t + 34;
  if (f < r0) return { x: attach[0], y: attach[1], hang: false, fly: 1 };
  if (f < r1) { const u = E.inOutSine((f - r0) / (r1 - r0)); return { x: lerp(attach[0], home[0], u), y: lerp(attach[1], home[1], u) - 40 * Math.sin(Math.PI * u), hang: false, fly: 1 }; }
  return { x: home[0], y: home[1], hang: true, fly: 0 };
}
function partyPos(idx, f, base) {
  // hooray: everyone gathers round Pip at the top centre, hugs, loops the cave together, then hangs up again
  const s = HANG[idx] ? HANG[idx][3] : 0.95;
  const home = HANG[idx] ? [HANG[idx][0], hangY(s)] : [372, hangY(s)]; // Pip hangs up next to Mum afterwards
  const hugAt = [[400, 730], [610, 770], [690, 700], [470, 780], [770, 740], [545, 700]][idx];
  const a0 = T.HOORAY, a1 = T.HOORAY + 16, l0 = T.LOOP[0], l1 = T.LOOP[1], b1 = l1 + 30;
  if (f < a0) return null;
  if (f < a1) { const u = E.outCubic((f - a0) / (a1 - a0)); return { x: lerp(base[0], hugAt[0], u), y: lerp(base[1], hugAt[1], u), fly: 1 }; }
  if (f < l0) return { x: hugAt[0], y: hugAt[1], fly: 0.5, hug: true };
  if (f < l1) {
    const u = (f - l0) / (l1 - l0), ph = idx * 0.22;
    const a = -Math.PI / 2 + Math.PI * 2 * clamp(u * 1.15 - ph * 0.5) ;
    const p = [540 + 300 * Math.cos(a), 1010 + 330 * Math.sin(a)];
    const w = clamp(u * 6) * clamp((1 - u) * 6);
    return { x: lerp(hugAt[0], p[0], w), y: lerp(hugAt[1], p[1], w), fly: 1 };
  }
  if (f < b1) { const u = E.inOutSine((f - l1) / (b1 - l1)); return { x: lerp(hugAt[0], home[0], u), y: lerp(hugAt[1], home[1], u), fly: 1 }; }
  return { x: home[0], y: home[1], hang: true, fly: 0 };
}
function famState(idx, f) {
  const [hx, name, col, s] = HANG[idx];
  let p = { x: hx, y: hangY(s), hang: true, fly: 0 };
  const k = KIDS.indexOf(idx);
  if (k >= 0) { p = kidPath(k, f); if (!p) return null; }
  const pp = partyPos(idx, f, [p.x, p.y]);
  if (pp) p = { ...p, ...pp, hang: !!pp.hang, carry: false };
  const b = { x: p.x, y: p.y, s, col, hang: p.hang, wing: p.hang ? 0.25 : 1, flap: p.fly ? Math.sin(f * 1.1 + idx) : 0, eyes: 'open', mouth: 'smile', look: [0, 1] };
  if (p.hang) b.look = [0, -1]; // (face is turned upright: looking down into the cave)
  if (f < T.SPAN1 && idx !== 2) { b.eyes = 'sad'; b.mouth = 'o'; }
  if (f >= T.LEDGE_HIT && f < T.LEDGE_HIT + 30) { b.eyes = 'wide'; b.mouth = 'o'; }
  if (f >= T.PIP_LEVEL && f < 270) { b.eyes = 'wide'; b.mouth = 'open'; }
  for (const t of T.CHAIN_CLIP) if (f >= t && f < t + 16) { b.eyes = 'happy'; b.mouth = 'open'; }
  if (f >= T.CLIMB[0] && f < T.CLIMB[1]) { b.eyes = 'wide'; b.mouth = 'open'; b.wing = p.hang ? 0.6 + 0.3 * Math.sin(f * 0.8 + idx) : b.wing; }
  if (pp) { b.eyes = 'happy'; b.mouth = 'open'; if (pp.hug) { b.squash = 1 - 0.08 * Math.abs(Math.sin(f * 0.5)); b.wing = 0.7; } }
  if (f > 40 && (f + idx * 23) % 83 < 3 && b.eyes === 'open') b.eyes = 'closed';
  b.carry = p.carry; b.swing = p.swing || 0;
  return b;
}
function pipState(f) {
  const home = PIP_HOME;
  const b = { x: home[0], y: home[1], s: 0.95, col: '#D9B8FF', bow: C.orange, hang: false, wing: 0.2, flap: 0, eyes: 'sad', mouth: 'sad', look: [-0.3, -1] };
  b.y -= 2 * Math.abs(Math.sin(f * 0.15));
  const wave = (t0, len) => { const p = pulse(f, t0, len); if (p > 0) { b.wing = 1; b.flap = Math.sin((f - t0) * 0.9); b.y -= 10 * p; b.mouth = 'open'; b.eyes = 'wide'; } };
  wave(T.SQUEAK - 2, 28); wave(T.PIP_LEVEL, 24);
  if (f >= T.CHAIN_CLIP[2] && f < T.GRAB - 8) { b.eyes = 'happy'; b.mouth = 'open'; b.look = [-1, -1]; wave(T.CHAIN_CLIP[2], 22); }
  const top = [HOOK_R + 30, lanternY(SPAN(0), 0) + 6], bottom = [HOOK_R + 30, lanternY(SPAN(2), 6) + 6];
  if (f >= T.GRAB - 8) {
    const u = clamp((f - (T.GRAB - 8)) / 10);
    b.x = lerp(home[0], bottom[0], E.inOutSine(u)); b.y = lerp(home[1], bottom[1], E.inOutSine(u)) - 40 * Math.sin(Math.PI * u);
    b.eyes = 'happy'; b.mouth = 'open'; b.wing = 0.5; b.tilt = -10;
  }
  if (f >= T.CLIMB[0]) {
    const u = clamp((f - T.CLIMB[0]) / (T.CLIMB[1] - T.CLIMB[0]));
    b.y = lerp(bottom[1], top[1], E.inOutSine(u)) - 6 * Math.abs(Math.sin(f * 0.52));
    b.x = top[0] + 4 * Math.sin(f * 0.52); b.wing = 0.4 + 0.3 * Math.abs(Math.sin(f * 0.52)); b.tilt = -8 + 8 * Math.sin(f * 0.52); b.look = [0, -1];
  }
  const pp = partyPos(5, f, [top[0], top[1]]);
  if (pp) { b.x = pp.x; b.y = pp.y; b.hang = !!pp.hang; b.wing = pp.hang ? 0.25 : 1; b.flap = pp.fly ? Math.sin(f * 1.2) : 0; b.tilt = 0; b.eyes = 'happy'; b.mouth = 'open'; if (pp.hug) b.squash = 1 - 0.08 * Math.abs(Math.sin(f * 0.5)); }
  return b;
}
function bakerState(f) {
  const st = { x: BAKER.x, y: BAKER.y, s: BAKER.s, rise: 1, lean: 0, aL: 14, fL: 10, aR: 14, fR: 10, head: 0, hop: 0, eyes: 'happy', mouth: 'smile' };
  if (f > 40 && f % 80 < 3) st.eyes = 'closed'; else if (f > 40) st.eyes = 'open';
  if (camera(f).z > 1.3) st.rise = 0; // the pop-up baker lies folded flat during the close shots
  if (f >= T.HOORAY && f < T.HOORAY + 40) { st.aL = st.aR = 150; st.hop = 8 * Math.abs(Math.sin((f - T.HOORAY) * 0.3)); st.eyes = 'happy'; st.mouth = 'open'; }
  if (f >= 836) { const w = prog(836, 844, f); st.aR = lerp(14, 150, w); st.fR = lerp(10, 22 + 26 * Math.sin(f * 0.45), w); st.eyes = 'happy'; st.mouth = 'open'; }
  return st;
}

// ------------------------------------------------------------------ stage pieces
function drawChain(ctx, x, y0, f, o = {}) {
  // a rope with 7 paper lanterns, a brass ring at each end; o.lit(i) → 0..1, o.swing (rad), o.flash(i), o.glow
  ctx.save(); ctx.translate(x, y0); ctx.rotate(o.swing || 0);
  if (o.glow > 0.02) { ctx.save(); ctx.globalAlpha = o.glow; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.strokeStyle = o.glowCol || 'rgba(255,214,110,0.55)'; ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, D - 8); ctx.stroke(); ctx.restore(); }
  ctx.strokeStyle = '#8A5A24'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, o.len ?? D); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const ly = lanternY(0, i);
    if (o.len != null && ly > o.len) continue;
    if (o.hide && o.hide(i)) continue;
    drawLantern(ctx, 0, ly, 0.9, o.lit ? o.lit(i) : 1, { flash: o.flash && o.flash(i) });
  }
  if (o.len == null || o.len >= D - 2) { ctx.lineWidth = 3; ctx.strokeStyle = C.brassDk; ctx.beginPath(); ctx.arc(0, D - 2, 6, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
}
function drawGhost(ctx, x, y0, a) {
  ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([6, 6]); ctx.strokeStyle = 'rgba(255,214,120,0.9)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + D); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 7; i++) drawLantern(ctx, x, lanternY(y0, i), 0.9, 0, { ghost: a });
}
function bracket(ctx, x, y0, y1, col, a, tag) {
  if (a < 0.03) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 10, y0 + 8); ctx.lineTo(x, y0 + 8); ctx.lineTo(x, y1 - 8); ctx.lineTo(x - 10, y1 - 8); ctx.stroke();
  if (tag) {
    const cy = (y0 + y1) / 2;
    withShadow(ctx, 4, 0.3); piece(ctx, cutCircle(x - 34, cy, 22, 22, 9900 + tag, 0.5, 20), '#FFFDF8', { grainA: 0.03, edge: col }); noShadow(ctx);
    label(ctx, String(tag), x - 34, cy + 2, 32, { fill: C.deep });
  }
  ctx.restore();
}
function dashed(ctx, x0, y, x1, a) {
  if (a < 0.03) return;
  ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([12, 9]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,236,130,0.95)';
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore();
}
function drawHook(ctx, x) {
  ctx.save(); ctx.strokeStyle = C.brassDk; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, RIM - 6); ctx.lineTo(x, HOOK_Y - 4); ctx.arc(x - 6, HOOK_Y - 4, 6, 0, Math.PI * 0.9); ctx.stroke();
  splitPin(ctx, x, RIM - 8, 6); ctx.restore();
}
function testChain(ctx, f) {
  if (f < T.TEST_DROP[0]) return;
  const L = D * E.outCubic(prog(T.TEST_DROP[0], T.TEST_DROP[1], f)) + 6 * pulse(f, T.LEDGE_HIT, 10);
  const shift = D - L; // the chain feeds down out of the rim
  const glow = Math.max(pulse(f, T.UNIT_PULSE, 22), pulse(f, T.SPAN1, 20) * 0.8);
  ctx.save(); ctx.beginPath(); ctx.rect(0, HOOK_Y - 2, W, 2000); ctx.clip();
  drawChain(ctx, HOOK_L, HOOK_Y - shift, f, { glow, glowCol: 'rgba(248,111,3,0.5)', lit: (i) => (lanternY(HOOK_Y - shift, i) > HOOK_Y + 4 ? 1 : 0), flash: (i) => pipFlash(f, -1, i) });
  ctx.restore();
}
function pipFlash(f, chain, i) {
  if (chain < 0 || f < T.CLIMB[0] || f >= T.CLIMB[1] + 4) return false;
  return Math.abs(pipState(f).y - (lanternY(SPAN(chain), i))) < 22;
}
function rescueChains(ctx, f, kids) {
  for (let k = 0; k < 3; k++) {
    const t = T.CHAIN_CLIP[k];
    const glow = Math.max(pulse(f, T.SEG_PULSE[k], 22), decay(f, t, 14) * 0.8);
    if (f >= t) {
      drawChain(ctx, HOOK_R, SPAN(k), f, { glow, glowCol: 'rgba(6,242,249,0.45)', lit: (i) => (f >= t + 2 * i ? 1 : 0.15), flash: (i) => pipFlash(f, k, i) });
    } else if (kids[k] && kids[k].carry) {
      const b = kids[k];
      drawChain(ctx, b.x, b.y + 40 * b.s, f, { swing: b.swing, lit: () => 0.15 });
    }
  }
}
function drawSign(ctx, f) {
  if (f < T.SIGN[0]) return;
  const u = E.outBack(prog(T.SIGN[0], T.SIGN[1], f)) * (1 - E.inCubic(prog(528, 540, f))); // folds away before the cut to the rescue close-up (f540)
  const theta = (Math.PI / 2) * (1 - u);
  const tex = cardTex('sign', 290, 100, (x) => eqText(x, [['3 × 7 = ', C.ink], ['21', C.purple]], 145, 53, 66), '#FFF6C9');
  if (Math.cos(theta) > 0.03) drawPlane(ctx, tex, { x: 510 - 145, w: 290, hingeY: 1040, h: 100, theta, dir: 1, F: 1600, shadow: 0.8, warm: 0.3 * pulse(f, T.SIGN[1], 20) });
  for (const sx of [-1, 1]) splitPin(ctx, 510 + sx * 110, 1046, 5);
}
function drawStage(ctx, f) {
  // twinkling crystals + mushrooms (the cave brightens when Pip is safe)
  const bright = clamp((f - T.HOORAY) / 20);
  const r = rng(301);
  for (let k = 0; k < 26; k++) {
    const x = BOOK.x + 30 + r() * (BOOK.w - 60), y = 640 + r() * 820, ph = r() * 6.28;
    const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(f * 0.08 + ph)) + 0.4 * bright;
    sparkle(ctx, x, y, 5 + 4 * a, `rgba(180,250,255,${a})`);
  }
  // first span + "three times as far" copies
  bracket(ctx, 296, SPAN(0), SPAN(1), C.orange, Math.max(clamp((f - T.SPAN1) / 6) * (1 - prog(T.GHOST_OUT[0], T.GHOST_OUT[1], f)), pulse(f, T.UNIT_PULSE, 22)), f < T.GHOST_OUT[1] ? 1 : 0);
  for (let k = 1; k <= 2; k++) {
    const t = T.GHOSTS[k - 1];
    if (f < t) continue;
    const u = E.outCubic(clamp((f - t) / 12));
    const a = 0.9 * (1 - prog(T.GHOST_OUT[0], T.GHOST_OUT[1], f));
    if (a <= 0.02) continue;
    drawGhost(ctx, HOOK_L, lerp(SPAN(k - 1), SPAN(k), u), a);
    if (u >= 1) bracket(ctx, 296, SPAN(k), SPAN(k + 1), C.orange, a, k + 1);
  }
  dashed(ctx, 300, LEDGE1.y, HOOK_R - 20, pulse(f, T.LEDGE_GLOW, 40));
  dashed(ctx, HOOK_L, PIPLEDGE.y, PIPLEDGE.x0 + 30, clamp((f - T.PIP_LEVEL) / 6) * (1 - prog(T.GHOST_OUT[0], T.GHOST_OUT[1], f)));
  // first ledge rim glow
  const lg = pulse(f, T.LEDGE_GLOW, 40);
  if (lg > 0.02) { ctx.save(); ctx.globalAlpha = lg; ctx.lineWidth = 6; ctx.strokeStyle = C.yellow; ctx.beginPath(); ctx.moveTo(LEDGE1.x0 + 10, LEDGE1.y); ctx.lineTo(LEDGE1.x1, LEDGE1.y); ctx.stroke(); ctx.restore(); }
  // payoff brackets: one span (orange) vs three spans (cyan)
  for (let k = 0; k < 3; k++) bracket(ctx, 650, SPAN(k), SPAN(k + 1), '#06BEE6', Math.max(pulse(f, T.SEG_PULSE[k], 22), f >= T.SEG_PULSE[k] && f < T.GRAB - 10 ? 0.55 : 0), 0);
  testChain(ctx, f);
  const fam = HANG.map((_, i) => famState(i, f));
  rescueChains(ctx, f, KIDS.map((i) => fam[i]));
  drawHook(ctx, HOOK_L); drawHook(ctx, HOOK_R);
  drawSign(ctx, f);
  drawBat(ctx, pipState(f));
  for (const b of fam) if (b) drawBat(ctx, b);
  // hooray: the lanterns and crystals glow brighter
  if (bright > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,214,120,${0.08 * bright})`; ctx.fillRect(BOOK.x, BOOK.y, BOOK.w, BOOK.bot - BOOK.y); ctx.restore(); }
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
  // the upright backdrop page: a cave cut-away at night — a strip of starry sky and grass at the top, the rock rim with
  // stalactites, violet rock walls with cyan crystals and glowing mushrooms, the first ledge on the left wall, a dark
  // drop below it, and Pip's ledge at the bottom right (2× texture for the close-ups)
  if (PAGEPRINT) return PAGEPRINT;
  const c = createCanvas(W * RES, (BOOK.bot + 4) * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const pts = cutPoly([[BOOK.x, BOOK.y], [BOOK.x + BOOK.w, BOOK.y], [BOOK.x + BOOK.w, BOOK.bot], [BOOK.x, BOOK.bot]], 900, 0.8, 18);
  x.save(); pathFrom(x, pts); x.clip();
  // sky strip + moon + grass
  const sky = x.createLinearGradient(0, BOOK.y, 0, 540); sky.addColorStop(0, '#24107E'); sky.addColorStop(1, '#4A2BB0');
  x.fillStyle = sky; x.fillRect(BOOK.x, BOOK.y, BOOK.w, 100);
  const r = rng(95);
  for (let k = 0; k < 18; k++) sparkle(x, BOOK.x + 20 + r() * (BOOK.w - 40), BOOK.y + 10 + r() * 70, 3 + r() * 4, 'rgba(255,253,230,0.8)');
  piece(x, cutCircle(930, 488, 26, 26, 9951, 0.8, 30), '#FFF1B8', { margin: 2, grainA: 0.04 });
  // cave interior
  const g = x.createLinearGradient(0, 540, 0, BOOK.bot);
  g.addColorStop(0, '#5E43B8'); g.addColorStop(0.55, '#46309E'); g.addColorStop(1, '#2C1C78');
  x.fillStyle = g; x.fillRect(BOOK.x, 540, BOOK.w, BOOK.bot - 540);
  // soft rock texture
  for (let k = 0; k < 60; k++) { const rx = BOOK.x + r() * BOOK.w, ry = 620 + r() * 860, rr = 20 + r() * 60; x.fillStyle = `rgba(${r() > 0.5 ? '120,95,210' : '40,24,110'},${0.18 + r() * 0.15})`; x.beginPath(); x.ellipse(rx, ry, rr, rr * 0.6, r() * 3, 0, Math.PI * 2); x.fill(); }
  // the dark drop below the first ledge (depth)
  const dg = x.createLinearGradient(0, 900, 0, BOOK.bot); dg.addColorStop(0, 'rgba(20,8,60,0)'); dg.addColorStop(1, 'rgba(20,8,60,0.45)');
  x.fillStyle = dg; x.fillRect(BOOK.x, 900, 600, BOOK.bot - 900);
  // side walls
  const wall = (pts2, col, seed) => { x.save(); withShadow(x, 10, 0.3); piece(x, cutPoly(pts2, seed, 1.6, 16), col, { margin: 0, grainA: 0.08, edge: 'rgba(20,8,60,0.4)' }); x.restore(); };
  wall([[BOOK.x, 560], [110, 560], [96, 760], [120, 880], [BOOK.x + 60, 1100], [86, 1300], [BOOK.x, 1500]], '#3A2690', 960);
  wall([[BOOK.x + BOOK.w, 560], [960, 560], [990, 760], [962, 980], [1000, 1200], [BOOK.x + BOOK.w, 1300]], '#3A2690', 961);
  // the rim (rock layer under the grass) with stalactites
  x.save(); withShadow(x, 12, 0.35);
  const rim = [[BOOK.x, 530], [BOOK.x + BOOK.w, 530], [BOOK.x + BOOK.w, RIM - 6]];
  for (let xx = BOOK.x + BOOK.w; xx >= BOOK.x; xx -= 30) rim.push([xx, RIM - 6 + 8 * Math.sin(xx * 0.07)]);
  piece(x, cutPoly(rim, 962, 1.2, 14), '#2E1B78', { grainA: 0.1 });
  x.restore();
  x.fillStyle = '#3FB06E'; x.fillRect(BOOK.x, 524, BOOK.w, 12);
  x.strokeStyle = '#3FB06E'; x.lineWidth = 3; for (let xx = BOOK.x + 6; xx < BOOK.x + BOOK.w; xx += 14) { x.beginPath(); x.moveTo(xx, 526); x.lineTo(xx + 4, 512 - (xx % 3) * 3); x.stroke(); }
  for (const [sx, sl] of [[120, 50], [250, 38], [400, 56], [520, 34], [620, 48], [760, 40], [880, 58], [990, 36]]) {
    piece(x, cutPoly([[sx - 14, RIM - 8], [sx + 14, RIM - 8], [sx + 2, RIM - 8 + sl]], 963 + sx, 0.5, 6), '#2E1B78', { margin: 0, grainA: 0.06, edge: 'rgba(160,140,240,0.4)' });
  }
  // crystals on the walls
  const crystal = (cx, cy, sc, rot) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(sc, sc); for (const [dx, h, w] of [[-10, 46, 12], [4, 64, 14], [18, 40, 11]]) { piece(x, cutPoly([[dx - w / 2, 0], [dx + w / 2, 0], [dx + w / 2, -h + 10], [dx, -h], [dx - w / 2, -h + 10]], 970 + dx + Math.round(cx), 0.3, 6), dx === 4 ? '#7FF6FA' : '#B9F7FA', { margin: 1.5, grainA: 0.02, edge: 'rgba(20,120,140,0.5)' }); } x.restore(); };
  crystal(120, 1110, 1.1, 0.5); crystal(955, 860, 1.0, -0.5); crystal(980, 1290, 1.2, -0.4); crystal(150, 760, 0.8, 0.6); crystal(470, 1480, 1.0, 0);
  // glowing mushrooms
  const shroom = (mx, my, sc) => { const gg = x.createRadialGradient(mx, my - 14 * sc, 2, mx, my - 14 * sc, 40 * sc); gg.addColorStop(0, 'rgba(120,255,240,0.5)'); gg.addColorStop(1, 'rgba(120,255,240,0)'); x.fillStyle = gg; x.beginPath(); x.arc(mx, my - 14 * sc, 40 * sc, 0, Math.PI * 2); x.fill(); x.fillStyle = '#E8FFF9'; x.fillRect(mx - 3 * sc, my - 14 * sc, 6 * sc, 14 * sc); x.fillStyle = '#5FF2E0'; x.beginPath(); x.ellipse(mx, my - 14 * sc, 14 * sc, 9 * sc, 0, Math.PI, 0); x.fill(); };
  // the first ledge (left wall) and Pip's ledge (bottom right)
  x.save(); withShadow(x, 10, 0.35);
  piece(x, cutPoly([[BOOK.x, LEDGE1.y], [LEDGE1.x1, LEDGE1.y], [LEDGE1.x1 - 20, LEDGE1.y + 26], [200, LEDGE1.y + 46], [BOOK.x, LEDGE1.y + 60]], 965, 1.2, 12), '#7A5FD0', { margin: 0, grainA: 0.1, edge: 'rgba(230,220,255,0.6)' });
  piece(x, cutPoly([[PIPLEDGE.x0, PIPLEDGE.y], [BOOK.x + BOOK.w, PIPLEDGE.y - 4], [BOOK.x + BOOK.w, BOOK.bot + 4], [PIPLEDGE.x0 + 30, BOOK.bot + 4], [PIPLEDGE.x0 - 10, PIPLEDGE.y + 14]], 966, 1.2, 12), '#7A5FD0', { margin: 0, grainA: 0.1, edge: 'rgba(230,220,255,0.6)' });
  x.restore();
  shroom(90, LEDGE1.y, 1.0); shroom(150, LEDGE1.y, 0.7); shroom(900, PIPLEDGE.y, 1.0); shroom(960, PIPLEDGE.y, 0.7);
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



// ------------------------------------------------------------------ frame-0 headline (hook words, folds away)
function drawHeadline(ctx, f) {
  if (f >= T.HEADLINE_OUT[1]) return;
  const th = (Math.PI / 2) * E.inCubic(prog(T.HEADLINE_OUT[0], T.HEADLINE_OUT[1], f));
  const tex = texCanvas('headline', 820, 196);
  const x = tex.getContext('2d');
  piece(x, cutPoly(roundRectPts(6, 6, 808, 184, 32), 1501, 1.4, 16), '#FFFDF8', { margin: 0, grainA: 0.05, edge: 'rgba(57,12,214,0.45)' });
  x.fillStyle = C.violet; x.fillRect(26, 20, 8, 156);
  const line = (t, y, col) => { x.save(); x.font = `700 84px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 8; x.strokeStyle = '#FFFFFF'; x.strokeText(t, 420, y); x.fillStyle = col; x.fillText(t, 420, y); x.restore(); };
  line('PIP IS', 58, C.deep);
  line('STUCK!', 140, C.purple);
  drawPlane(ctx, tex, { x: CX - 410, w: 820, hingeY: 278, h: 196, theta: th, dir: 1, F: 2200, shadow: 0.8, shade: 0.3 * Math.sin(th) });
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
    const count = (l) => /^7(!|,)/.test(l[0]); // the growing count captions '7!' … '7, 14, 21!'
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
  // out-of-focus stalagmites at the bottom corners (closest depth layer)
  if (FG) return FG;
  const c = createCanvas(W, H), x = c.getContext('2d');
  x.filter = 'blur(9px)';
  for (const [bx, w, h, col] of [[20, 170, 330, 'rgba(58,38,144,0.96)'], [150, 110, 220, 'rgba(46,27,120,0.96)'], [1060, 190, 360, 'rgba(58,38,144,0.96)'], [930, 110, 210, 'rgba(46,27,120,0.96)']]) {
    x.fillStyle = col; x.beginPath(); x.moveTo(bx - w / 2, H + 40); x.quadraticCurveTo(bx - w * 0.1, H - h * 0.6, bx, H - h); x.quadraticCurveTo(bx + w * 0.1, H - h * 0.6, bx + w / 2, H + 40); x.closePath(); x.fill();
  }
  x.fillStyle = 'rgba(127,246,250,0.8)'; x.beginPath(); x.moveTo(1000, H); x.lineTo(1020, H - 120); x.lineTo(1040, H); x.fill();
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
