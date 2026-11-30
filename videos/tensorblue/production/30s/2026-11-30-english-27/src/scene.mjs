// Tensorblue 30s english-27 · episode 01 — "Outage over. Swamped again?" (why apps wait longer, and randomly, before
// retrying: exponential backoff with jitter, as described by Amazon's Builders' Library and used by the AWS SDKs)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// A toy plaza: a crowd of phones in front of a server tower fires request tokens in synchronized waves and swamps it; one
// phone hops across stepping stones whose gaps double (backoff); five lanes with equal stones land together (collide);
// a die shifts each lane's stones at random (jitter) and the landings spread; a standing board shows our test's real
// histograms (no jitter: spikes of 1,000, 160 served in a minute; jitter: at most 35 per 100 ms, all served by 21 s).
// Colours: Tensorblue palette + tensorblue.com's own red-500 (busy / collision) and green-400 (served / spread).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, lightPool, squash, hop } from './toy3d.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
GlobalFonts.registerFromPath(path.resolve(HERE, '../../../../assets/fonts/jetbrains-mono/JetBrainsMono-Bold.ttf'), 'JBM');
const TIMING = JSON.parse(fs.readFileSync(path.resolve(HERE, '../audio/voice-timing.json'), 'utf8'));
const LINE = Object.fromEntries(TIMING.lines.map((l) => [l.id, l]));
function VW(id, word, n = 1) {
  let k = 0;
  for (const w of LINE[id].words) if (w.w.toLowerCase().replace(/[^a-z0-9'-]/g, '') === word) { k++; if (k === n) return w.t0; }
  throw new Error(`cue word not found: ${id}/${word}`);
}
const VL = (id) => LINE[id];

// ---- the real simulation ------------------------------------------------------------------------------
const DEMO = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/retry-test.json'), 'utf8'));
const NJ = DEMO.backoff, JT = DEMO.jitter;
if (DEMO.phones !== 1000 || NJ.peak_per_100ms_after_recovery !== 1000 || NJ.served_by_horizon !== 160 || JT.peak_per_100ms_after_recovery !== 35
  || JT.all_served_at_s !== 21 || JT.served_by_horizon !== 1000) throw new Error('demo result changed');
const fmt = (n) => Number(n).toLocaleString('en-US');
const bins = (arr, k) => { const out = []; for (let i = 0; i < arr.length; i += k) out.push(arr.slice(i, i + k).reduce((a, b) => a + b, 0)); return out; };
const FROM = Math.round(DEMO.server_back_at_s / DEMO.tick_s);              // show from the moment the server is back (5 s) to 30 s
const HIST_NJ = bins(NJ.per_100ms_first_30s.slice(FROM), 10), HIST_JT = bins(JT.per_100ms_first_30s.slice(FROM), 10);   // requests per second

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E' };
const T = {
  outage: VW('L1', 'outage'), ended: VW('L1', 'ended'), why: VW('L1', 'why'), swamped: VW('L1', 'swamped'),
  every: VW('L2', 'every'), tried: VW('L2', 'tried'), once: VW('L2', 'once'),
  amazons: VW('L3', "amazon's"), wait3: VW('L3', 'wait'), longer: VW('L3', 'longer'), each: VW('L3', 'each'), failure: VW('L3', 'failure'),
  everyone: VW('L4', 'everyone'), same: VW('L4', 'same'), collide: VW('L4', 'collide'),
  jitter5: VW('L5', 'jitter'), random5: VW('L5', 'random'), retries: VW('L5', 'retries'), spread: VW('L5', 'spread'),
  test: VW('L6', 'test'), thousand: VW('L6', 'thousand'), without: VW('L6', 'without'), only: VW('L6', 'only'), minute: VW('L6', 'minute'),
  with7: VW('L7', 'with'), all7: VW('L7', 'all'), twentyone: VW('L7', 'twenty-one'),
  building: VW('L8', 'building'), back8: VW('L8B', 'back'), add8: VW('L8B', 'add'), randomness: VW('L8B', 'randomness'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, once: 1, backoff: 2, collide: 3, jitter: 4, nojit: 5, withjit: 6, payoff: 7, cta: 8 };
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.payoff);

// ================================= textures =================================
const TEXC = new Map();
function cached(key, w, h, draw) {
  if (TEXC.has(key)) return TEXC.get(key);
  const cv = createCanvas(w, h), g = cv.getContext('2d');
  const ft = g.fillText.bind(g);                                         // every texture line must fit its face
  g.fillText = (str, x, y) => { const m = g.measureText(str), a = g.textAlign; const x0 = a === 'center' ? x - m.width / 2 : a === 'right' ? x - m.width : x;
    if (x0 < 6 || x0 + m.width > w - 6) throw new Error(`texture text overflows ${key}: "${str}"`); ft(str, x, y); };
  draw(g, w, h); TEXC.set(key, cv); return cv;
}
const labelTex = (str, bg, fg, w = 900, h = 220, size = 110, font = 'IDXB') => cached(`lab|${str}|${bg}|${fg}|${w}x${h}|${size}|${font}`, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${size}px ${font}`; g.textAlign = 'center'; g.fillText(str, w / 2, h / 2 + size * 0.36);
});
const miniScreen = (lit) => cached(`ms|${lit}`, 120, 220, (g, w, h) => {
  g.fillStyle = lit ? K.blue : '#101B30'; g.fillRect(0, 0, w, h);
  g.fillStyle = lit ? K.white : '#2A3A58'; rr(g, 24, 80, 72, 60, 14); g.fill();
});
const serverTex = (state) => cached(`srv|${state}`, 700, 1400, (g, w, h) => {   // 'busy' | 'ok' | 'idle'
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#E4ECF8'); gr.addColorStop(1, K.gray); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = K.ink; g.font = '96px IDXB'; g.textAlign = 'center'; g.fillText('SERVER', w / 2, 140);
  const col = state === 'busy' ? K.red : state === 'ok' ? K.green : K.grayDark;
  g.fillStyle = col; rr(g, 90, 210, w - 180, 220, 40); g.fill();
  g.fillStyle = state === 'idle' ? K.white : K.ink; g.font = '120px IDXB'; g.fillText(state === 'busy' ? 'BUSY' : state === 'ok' ? 'OK' : '…', w / 2, 360);
  for (let r = 0; r < 5; r++) { g.fillStyle = 'rgba(3,6,16,0.12)'; rr(g, 90, 520 + r * 160, w - 180, 110, 22); g.fill(); g.fillStyle = 'rgba(3,6,16,0.3)'; rr(g, 130, 565 + r * 160, 160, 22, 11); g.fill(); }
});
const tokenTex = cached('token', 300, 200, (g, w, h) => { g.fillStyle = K.blue; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '110px IDXB'; g.textAlign = 'center'; g.fillText('↻', w / 2, 140); });
const stoneTex = (s) => cached(`stone|${s}`, 400, 400, (g, w, h) => { g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.fillStyle = K.pale; g.font = '150px JBM'; g.textAlign = 'center'; g.fillText(s, w / 2, 250); });
const dieFace = cached('die', 300, 300, (g, w, h) => {
  g.fillStyle = K.pale; g.fillRect(0, 0, w, h); g.fillStyle = K.blueDeep;
  for (const [x, y] of [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]]) { g.beginPath(); g.arc(x * w, y * h, 32, 0, Math.PI * 2); g.fill(); }
});
const rowLabelTex = (str, col) => cached(`rl|${str}`, 900, 200, (g, w, h) => { g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.fillStyle = col; g.font = '120px IDXB'; g.textAlign = 'left'; g.fillText(str, 20, 142); });

// ================================= world helpers =================================
function paint(ctx, cam, L) { for (const d of L) if (d.base) d.f(ctx); const R = L.filter((d) => !d.base); R.sort((a, b) => project(cam, b.p).z - project(cam, a.p).z); for (const d of R) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, backC, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, pts, sortP } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, f: (ctx) => { if (shadowK > 0 && p[1] < 3) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.2));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.16, 3), depth, color, side, back: backC, tex, texW: w, texH: h, gloss, alpha, edge }); } });
}
const SERVER = { p: [0, 0, -3.0], w: 1.25, h: 2.5 };
function server(L, cam, state, punch = 0) {
  const [sx, sy] = squash(punch);
  L.push({ p: [SERVER.p[0], 1.2, SERVER.p[2]], f: (ctx) => {
    dropShadow(ctx, cam, [SERVER.p[0], 0, SERVER.p[2] + 0.2], 1.0, 0.6, 0.7);
    if (state !== 'idle') lightPool(ctx, cam, [SERVER.p[0], 0.01, SERVER.p[2] + 1.0], 1.6, state === 'busy' ? '251,44,54' : '5,223,114', 0.2);
    extrude(ctx, cam, { p: [SERVER.p[0], SERVER.h / 2 * sy, SERVER.p[2]], sx, sy, pts: rrectPts(SERVER.w, SERVER.h, 0.12, 4), depth: 1.0, color: '#E2EAF6', side: K.gray, tex: serverTex(state), texW: SERVER.w, texH: SERVER.h, gloss: 0.2, ambient: 0.6 });
  } });
}
// the crowd: 8 x 6 mini phones facing the server
const CROWD = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) CROWD.push({ x: (c - 3.5) * 0.44, z: 2.0 - r * 0.5, k: r * 8 + c });
function crowdPhone(L, cam, ph, lift, lit) {
  const p = [ph.x, 0.22 + lift, ph.z];
  box(L, cam, p, { w: 0.24, h: 0.42, depth: 0.05, tex: miniScreen(lit), color: '#101B30', side: lit ? K.blueDeep : '#1A2740', backC: lit ? K.blue : '#22324F', yaw: Math.PI, pitch: 0.12, shadowK: 0.35, gloss: 0.15 });   // backs face us; they light up when a phone fires
}
// a wave: every phone fires a token at time tw (+ a tiny per-phone delay if jittered)
function crowdScene(L, cam, t, mode) {      // mode: 'sync' (waves) | 'jitter' (random twinkles)
  const waves = mode === 'sync' ? [-0.35, 1.45, T.tried - 0.05] : [];
  let load = 0;
  CROWD.forEach((ph) => {
    let fires = [];
    if (mode === 'sync') fires = waves;
    else { const rnd = (n) => ((Math.sin((ph.k + 1) * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1; for (let n = 0; n < 4; n++) fires.push(SHOTS[SH.payoff] + 0.2 + n * 1.0 + rnd(n) * 1.0); }
    let lift = 0, lit = false;
    for (const f of fires) {
      const k = (t - f) / 0.9;
      if (k > -0.02 && k < 0.25) lift = Math.max(lift, 0.12 * Math.sin(Math.PI * clamp(k / 0.25)));
      if (k > -0.02 && k < 0.7) lit = true;                               // the back glows while its request is in flight
      if (k > 0 && k < 1) {
        const dst = [SERVER.p[0] + (ph.x * 0.25), 1.1 + (ph.z - 0.75) * 0.1, SERVER.p[2] + 0.55];
        box(L, cam, hop([ph.x, 0.45, ph.z - 0.05], dst, 0.6, easeIn(k) * 0.7 + k * 0.3), { w: 0.14, h: 0.1, depth: 0.08, tex: tokenTex, color: K.blue, side: K.blueDeep, scale: 1 - 0.4 * k, shadowK: 0, gloss: 0.4 });
      }
      if (k > 0.85 && k < 1.15) load += 1;
    }
    crowdPhone(L, cam, ph, lift, lit);
  });
  const busy = mode === 'sync' && load > 10;
  const hits = mode === 'sync' ? waves.map((w) => w + 0.9) : [];
  const punch = Math.max(0, ...hits.map((hT) => ev(t, hT - 0.02, 0.06) * (1 - ev(t, hT + 0.04, 0.25))));
  server(L, cam, mode === 'sync' ? (busy || t < SHOTS[SH.backoff] ? 'busy' : 'idle') : 'ok', punch);
  // load column beside the server: overflows red on a wave, stays green and low with jitter
  const cap = 1.4, lvl = mode === 'sync' ? Math.min(2.4, load / CROWD.length * 2.4) + 0.15 : 0.35 + 0.12 * Math.sin(t * 5);
  box(L, cam, [1.3, cap / 2 + 0.02, -2.6], { w: 0.42, h: cap, depth: 0.42, color: K.surface, side: K.surface2, shadowK: 0.4, gloss: 0.05, edge: 'rgba(183,199,223,0.5)', alpha: 0.9 });
  box(L, cam, [1.3, cap + 0.2, -2.6], { w: 0.5, h: 0.2, depth: 0.03, tex: labelTex('LOAD', K.surface, K.gray, 500, 200, 120), color: K.surface, side: K.surface2, shadowK: 0 });   // above the column, clear of the tokens
  box(L, cam, [1.3, Math.min(lvl, 2.6) / 2 + 0.02, -2.6 + 0.02], { w: 0.34, h: Math.max(0.05, Math.min(lvl, 2.6)), depth: 0.34, color: lvl > cap ? K.red : K.green, side: lvl > cap ? K.redDeep : K.greenDeep, shadowK: 0, gloss: 0.3 });
}
// stepping stones: the gaps grow 1 s, 2 s, 4 s (0.45 units per second)
const UNIT = 0.3;
const STONES = (offs = 0) => { const xs = [0]; let x = 0; for (const g of [1, 2, 4]) { x += g * UNIT; xs.push(x); } return xs.map((x) => x - 1.45 + offs); };
function hopper(L, cam, z, xs, tStart, dur, t, o = {}) {           // a phone hopping stone to stone; returns landing times
  const { color = '#101B30', landColor = K.blue } = o;
  const lands = [];
  let p = [xs[0], 0.35, z];
  for (let i = 0; i < xs.length - 1; i++) {
    const t0 = tStart + i * dur, k = ev(t, t0, dur * 0.8);
    lands.push(t0 + dur * 0.8);
    if (k > 0 && k < 1) p = hop([xs[i], 0.35, z], [xs[i + 1], 0.35, z], 0.25 + 0.12 * (xs[i + 1] - xs[i]), easeOut(k));
    else if (k >= 1) p = [xs[i + 1], 0.35, z];
  }
  box(L, cam, p, { w: 0.26, h: 0.46, depth: 0.05, tex: miniScreen(true), color, side: '#0A1222', yaw: -0.25, shadowK: 0.45, gloss: 0.15, edge: 'rgba(216,227,245,0.5)' });
  return lands;
}
function stonesRow(L, cam, z, xs, labels, t, appear, glowAt = []) {
  xs.forEach((x, i) => {
    const g = glowAt.some((gT) => t > gT && t < gT + 0.35) && i === xs.length - 1;
    box(L, cam, [x, 0.06, z], { w: 0.34, h: 0.34, depth: 0.12, pitch: -Math.PI / 2, color: g ? K.green : K.blueDeep, side: K.surface2, scale: appear, shadowK: 0, gloss: 0.25, edge: 'rgba(216,227,245,0.55)', edgeW: 2 });
  });
  if (labels) for (let i = 0; i < xs.length - 1; i++) box(L, cam, [(xs[i] + xs[i + 1]) / 2, 0.62, z], { w: 0.42, h: 0.26, depth: 0.03, tex: stoneTex(labels[i]), color: K.surface, side: K.surface2, scale: appear, shadowK: 0 });
}
function buildBackoff(L, cam, t) {
  const appear = back(ev(t, SHOTS[SH.backoff] + 0.02, 0.4)), xs = STONES(-0.2);
  stonesRow(L, cam, 0.6, xs, ['1s', '2s', '4s'], t, appear);
  // hops start on "wait longer": each hop takes longer (time-lapse of 1 s, 2 s, 4 s waits)
  const t0 = T.wait3 - 0.1; let tt = t0;
  let p = [xs[0], 0.35, 0.6];
  [0.45, 0.65, 0.95].forEach((d, i) => { const k = ev(t, tt, d); if (k > 0 && k < 1) p = hop([xs[i], 0.35, 0.6], [xs[i + 1], 0.35, 0.6], 0.25 + 0.15 * (i + 1), easeOut(k)); else if (k >= 1) p = [xs[i + 1], 0.35, 0.6]; tt += d + 0.05; });
  box(L, cam, p, { w: 0.26, h: 0.46, depth: 0.05, tex: miniScreen(true), color: '#101B30', side: '#0A1222', yaw: -0.25, scale: appear, shadowK: 0.45, gloss: 0.15, edge: 'rgba(216,227,245,0.5)' });
  serverPad(L, cam, xs[xs.length - 1] + 0.36, 0.6, t, appear * 0.8, [], 'idle', 0.9);
}
function serverPad(L, cam, x, z, t, appear, hits, mode, depth = 1.6) {   // a small server block at the end of the lanes
  const busy = mode === 'busy' && hits.some((hT) => t > hT - 0.05 && t < hT + 0.45);
  const ok = mode === 'ok' && hits.some((hT) => t > hT - 0.02 && t < hT + 0.3);
  const punch = Math.max(0, ...hits.map((hT) => ev(t, hT - 0.02, 0.06) * (1 - ev(t, hT + 0.04, 0.25))));
  const [sx, sy] = squash(punch * (mode === 'busy' ? 1 : 0.4));
  box(L, cam, [x, 0.6 * sy * appear, z - 0.3], { w: 0.62, h: 1.2, depth, tex: serverTex(busy ? 'busy' : ok ? 'ok' : 'idle'), color: '#E2EAF6', side: K.gray, scale: appear, sx, sy, shadowK: 0.5, gloss: 0.2, sortP: [x, 0.6, z - 1.0] });
}
const LANES = [-0.7, -0.2, 0.3, 0.8, 1.3];
function buildLanes(L, cam, t, i) {
  const appear = back(ev(t, SHOTS[i] + 0.02, 0.4));
  const jit = i === SH.jitter;
  const shift = jit ? ease(ev(t, T.random5 - 0.15, 0.5)) : 0;
  const rnd = (n) => [0.0, 0.55, -0.35, 0.9, 0.25][n];
  const starts = LANES.map((_, n) => (jit ? T.random5 + 0.45 + rnd(n) * 0.9 * shift : T.everyone - 0.05));
  const hits = [];
  LANES.forEach((z, n) => {
    const xs = STONES(jit ? rnd(n) * 0.25 * shift : 0).map((x) => x - 0.2);
    stonesRow(L, cam, z, xs, null, t, appear);
    const lands = hopper(L, cam, z, xs, starts[n], 0.42, t);
    hits.push(lands[lands.length - 1]);
  });
  serverPad(L, cam, 0.78, 0.3, t, appear, jit ? hits : [Math.max(...hits)], jit ? 'ok' : 'busy');
  if (jit) {   // the die rolls in on "random"
    const r = ev(t, T.random5 - 0.35, 0.7);
    if (r > 0) box(L, cam, hop([-2.4, 0.3, 1.6], [-1.65, 0.3, 1.25], 0.6, easeOut(r)), { w: 0.5, h: 0.5, depth: 0.5, tex: dieFace, color: K.pale, side: K.gray, yaw: (1 - easeOut(r)) * 5 + 0.5, roll: (1 - easeOut(r)) * 4, pitch: -0.25, shadowK: 0.6 });
  }
}
// proof board: real histograms (requests per 0.5 s, 0..30 s), capacity slab, result tags
const BD = { c: [0, 1.25, 0], w: 3.3, h: 2.0 }, BX0 = -1.15, BW = 2.6 / HIST_NJ.length;
const ROW_NJ = 1.05, ROW_JT = 0.35, CAPH = 0.3, CAPV = DEMO.capacity_per_100ms * 10;     // capacity per second (400) -> 0.3 units
function hist(L, cam, data, y0, grow, colorOver, colorUnder, maxH) {
  data.forEach((v, n) => {
    if (v <= 0) return;
    const h = Math.min(maxH, v / CAPV * CAPH) * grow; if (h < 0.004) return;
    const over = v > CAPV;
    box(L, cam, [BX0 + n * BW + BW / 2, y0 + h / 2, 0.08], { w: BW * 0.78, h, depth: 0.06, color: over ? colorOver : colorUnder, side: over ? K.redDeep : K.greenDeep, shadowK: 0, gloss: 0.3, pts: rrectPts(BW * 0.78, h, Math.min(0.006, h / 2), 1), sortP: [0, y0, 0.1] });
  });
}
function buildProof(L, cam, t, i) {
  const up = back(ev(t, SHOTS[SH.nojit] + 0.02, 0.45)); if (up <= 0.01) return;
  box(L, cam, BD.c, { w: BD.w, h: BD.h, depth: 0.06, color: K.surface, side: K.surface2, scale: up, shadowK: 0.5, gloss: 0.06, edge: 'rgba(59,130,246,0.45)' });
  const lab = (str, y, col, s) => box(L, cam, [-1.05, y, 0.08], { w: 1.0, h: 0.2, depth: 0.03, tex: rowLabelTex(str, col), color: K.surface, side: K.surface2, scale: s, shadowK: 0 });
  // capacity slabs (translucent) on each row
  const slab = (y, s, label = true) => { box(L, cam, [BX0 + 1.3, y + CAPH, 0.12], { w: 2.6, h: 0.035, depth: 0.12, color: K.pale, side: K.gray, alpha: 0.6 * s, shadowK: 0, gloss: 0 });
    if (label) box(L, cam, [0.55, y + CAPH + 0.1, 0.12], { w: 0.42, h: 0.12, depth: 0.03, tex: labelTex('capacity', K.surface, K.pale, 600, 170, 110), color: K.surface, side: K.surface2, scale: s, shadowK: 0 }); };
  const gNJ = ease(ev(t, T.without - 0.1, 1.0));
  lab('no jitter', ROW_NJ + 0.9, K.red, up); slab(ROW_NJ, up);
  hist(L, cam, HIST_NJ, ROW_NJ, gNJ, K.red, K.green, 0.8);           // true height: 1,000 = 2.5x capacity, no clipping
  const ph = back(ev(t, T.thousand - 0.1, 0.35)) * (1 - ev(t, T.without - 0.25, 0.25));
  if (ph > 0.01) box(L, cam, [0.1, ROW_NJ + 0.35, 0.14], { w: 1.4, h: 0.3, depth: 0.06, tex: labelTex(`${fmt(DEMO.phones)} phones`, K.blue, K.white, 950, 200, 120), color: K.blue, side: K.blueDeep, scale: ph, shadowK: 0 });
  const tagNJ = back(ev(t, T.only - 0.05, 0.35));
  if (tagNJ > 0) box(L, cam, [0.66, ROW_NJ + 0.9, 0.12], { w: 1.0, h: 0.22, depth: 0.05, tex: labelTex(`${NJ.served_by_horizon} of ${fmt(DEMO.phones)}`, K.red, K.white, 950, 200, 120), color: K.red, side: K.redDeep, scale: tagNJ, shadowK: 0 });
  if (i >= SH.withjit) {
    const gJT = ease(ev(t, T.with7 - 0.05, 1.0));
    lab('jitter', ROW_JT + 0.48, K.green, 1); slab(ROW_JT, 1, false);
    hist(L, cam, HIST_JT, ROW_JT, gJT, K.red, K.green, 0.8);
    const tagJT = back(ev(t, T.all7 - 0.05, 0.35));
    if (tagJT > 0) box(L, cam, [0.66, ROW_JT + 0.48, 0.12], { w: 1.0, h: 0.22, depth: 0.05, tex: labelTex(`${fmt(JT.served_by_horizon)} by ${JT.all_served_at_s}s`, K.green, K.ink, 950, 200, 120), color: K.green, side: K.greenDeep, scale: tagJT, shadowK: 0 });
  }
}

// ================================= cameras =================================
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k) });
const CAM = {
  hook0: { eye: [0.0, 2.55, 5.0], at: [0.0, 0.7, -1.3] }, hook1: { eye: [0.15, 2.4, 4.7], at: [0.0, 0.75, -1.3] },
  once: { eye: [-0.7, 1.35, 3.6], at: [0.05, 0.9, -1.6] },
  backoff: { eye: [-0.28, 1.65, 4.7], at: [-0.28, 0.4, 0.3] },
  collide: { eye: [-0.25, 2.7, 4.7], at: [0.0, 0.25, 0.2] },
  jitter: { eye: [-0.22, 2.7, 4.7], at: [0.0, 0.25, 0.2] },
  pay0: { eye: [0.3, 2.5, 5.0], at: [0.0, 0.7, -1.3] }, pay1: { eye: [0.1, 2.35, 4.7], at: [0.0, 0.75, -1.3] },
  nojit: { eye: [0.0, 1.35, 4.6], at: [0.0, 1.2, 0.0] }, withjit: { eye: [0.05, 1.3, 4.5], at: [0.0, 1.15, 0.0] },
};
const CAM_CY = 1250;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c, fov = 44;
  if (i === SH.hook) c = mixCam(CAM.hook0, CAM.hook1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.once) c = mixCam(CAM.hook1, CAM.once, ease(ev(t, SHOTS[i], 0.8)));
  else if (i === SH.backoff) c = CAM.backoff;
  else if (i === SH.collide) c = mixCam(CAM.backoff, CAM.collide, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.jitter) c = CAM.jitter;
  else if (i === SH.nojit) c = CAM.nojit;
  else if (i === SH.withjit) c = mixCam(CAM.nojit, CAM.withjit, ease(ev(t, SHOTS[i], 1.0)));
  else c = mixCam(CAM.pay0, CAM.pay1, ease(ev(t, SHOTS[i], CTA_AT - SHOTS[i])));
  return camera(c.eye, c.at, fov, 540, CAM_CY);
}
const FLOOR = { x: 0, y: -0.6, z: -2.5, w: 40, h: 0.6, d: 40, colors: { top: K.desk, front: K.surface2, left: K.surface2, right: K.surface2 }, color: K.surface2 };
function horizonFog(ctx, cam) {
  const far = project(cam, [cam.eye[0] + cam.f[0] * 18, 0, cam.eye[2] + cam.f[2] * 18]), mid = project(cam, [cam.eye[0] + cam.f[0] * 9, 0, cam.eye[2] + cam.f[2] * 9]);
  if (far.z < 0.2 || mid.z < 0.2) return;
  const g = ctx.createLinearGradient(0, far.y - 60, 0, mid.y); g.addColorStop(0, 'rgba(3,6,16,1)'); g.addColorStop(1, 'rgba(3,6,16,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, mid.y));
}
function world(ctx, t) {
  const i = wShot(t), cam = camAt(t);
  floor(ctx, cam, FLOOR, { at: [0, 0, 0], radius: 7, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i <= SH.once) crowdScene(L, cam, t, 'sync');
  else if (i === SH.backoff) buildBackoff(L, cam, t);
  else if (i <= SH.jitter) buildLanes(L, cam, t, i);
  else if (i <= SH.withjit) buildProof(L, cam, t, i);
  else crowdScene(L, cam, t, 'jitter');
  paint(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
function headlines(ctx, t) {
  if (t < SHOTS[SH.once] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.once] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4;
    text(ctx, 'OUTAGE OVER.', HEAD_CX, 600, { size: 106, font: 'IDXB', alpha: k });
    text(ctx, 'SWAMPED AGAIN?', HEAD_CX, 712, { size: 100, font: 'IDXB', color: K.red, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('ALL AT ONCE', 620, 110, VL('L2').t0 - 0.04, { t1: SHOTS[SH.backoff] - HEAD_OUT, color: K.red });
  hl('WAIT LONGER', 620, 110, T.wait3 - 0.06, { t1: SHOTS[SH.collide] - HEAD_OUT, color: K.blue });
  hl('COLLIDE AGAIN', 620, 104, T.same - 0.06, { t1: SHOTS[SH.jitter] - HEAD_OUT, color: K.red });
  hl('ADD JITTER', 620, 116, VL('L5').t0 - 0.04, { t1: SHOTS[SH.nojit] - HEAD_OUT, color: K.green });
  hl(`${NJ.served_by_horizon} OF ${fmt(DEMO.phones)}`, 620, 110, T.only - 0.06, { t1: SHOTS[SH.withjit] - HEAD_OUT, color: K.red });
  hl(`ALL IN ${JT.all_served_at_s} S`, 620, 110, T.all7 - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.green });
  hl('BACK OFF + JITTER', 612, 96, T.back8 - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['The outage ended.'] },
  { t0: T.why, lines: ['Why was the server', 'swamped again?'] },
  { t0: VL('L2').t0, lines: ['Every app tried', 'again at once.'] },
  { t0: VL('L3').t0, lines: ['Amazon’s answer: wait', 'longer after each failure.'] },
  { t0: VL('L4').t0, lines: ['But if everyone waits the', 'same, they collide again.'] },
  { t0: VL('L5').t0, lines: ['Jitter adds a random wait,', 'so retries spread out.'] },
  { t0: VL('L6').t0, lines: ['Our test: a thousand phones.'] },
  { t0: T.without, lines: ['Without jitter, only 160', 'got through in a minute.'] },
  { t0: VL('L7').t0, lines: ['With jitter, all of them,', 'in twenty-one seconds.'] },
  { t0: VL('L8').t0, lines: ['Building an app?'] },
  { t0: VL('L8B').t0, lines: ['Back off, then', 'add randomness.'], tEnd: VL('L9').t0 - 0.05 },
  { t0: VL('L9').t0, lines: ['Follow Tensorblue for', 'software explained simply.'], tEnd: 29.7 },
];
for (const c of CAPS) c.t0 -= 0.06;
for (let i = 0; i < CAPS.length; i++) if (!CAPS[i].tEnd) CAPS[i].tEnd = CAPS[i + 1].t0;
export const CAPTIONS = CAPS;
export const CAPTION_SIZE = 54, CAPTION_LH = 64, CAPTION_TOP = 284, CAPTION_BOTTOM = 456, CAPTION_MAXW = 760, CAPTION_CX = 500;
const CAPTION_PAD = 8;
export function captionLayout(ctx, cap) {
  ctx.save(); ctx.font = `${CAPTION_SIZE}px InterSB`; const ms = cap.lines.map((s) => ctx.measureText(s)); ctx.restore();
  for (let i = 0; i < ms.length; i++) if (ms[i].width > CAPTION_MAXW) throw new Error('caption too wide: ' + cap.lines[i]);
  const asc = Math.max(...ms.map((m) => m.actualBoundingBoxAscent)), desc = Math.max(...ms.map((m) => m.actualBoundingBoxDescent));
  const blockH = asc + (cap.lines.length - 1) * CAPTION_LH + desc;
  const top = CAPTION_TOP + CAPTION_PAD + (CAPTION_BOTTOM - CAPTION_TOP - 2 * CAPTION_PAD - blockH) / 2;
  return cap.lines.map((s, i) => ({ text: s, baseline: top + asc + i * CAPTION_LH }));
}
function drawCaption(ctx, t) {
  const cap = CAPS.find((c) => t >= c.t0 && t < c.tEnd); if (!cap) return;
  const a = clamp((t - cap.t0) / 0.1) * clamp((cap.tEnd - t) / 0.12);
  for (const L of captionLayout(ctx, cap)) text(ctx, L.text, CAPTION_CX, L.baseline, { size: CAPTION_SIZE, font: 'InterSB', alpha: a });
}

// ---- CTA — the accepted English end card, unchanged ----
function cta(ctx, t) {
  const lk = back(ev(t, CTA_AT + 0.05, 0.5));
  if (lk > 0) {
    const h = 300 * lk, w = h * 200 / 260;
    shadow(ctx, 540, 1020, 120 * lk, 18, 0.5);
    ctx.save(); ctx.globalAlpha = clamp(lk); ctx.drawImage(LOGO, 540 - w / 2, 690 + (300 - h), w, h); ctx.restore();
  }
  const size = 128, w1 = textW(ctx, 'Tensor', size, 'IDXB', -2), w2 = textW(ctx, 'blue', size, 'IDXB', -2);
  const x0 = 540 - (w1 + w2) / 2;
  kword(ctx, 'Tensor', x0, 1160, size, t, T.tb - 0.1, { align: 'left' });
  kword(ctx, 'blue', x0 + w1, 1160, size, t, T.tb - 0.02, { align: 'left', color: C.blue });
  kword(ctx, 'software explained simply', 540, 1250, 50, t, T.tb + 0.5, { font: 'IDB', color: C.gray });
  const fk = back(ev(t, T.follow - 0.05, 0.35));
  if (fk > 0) {
    ctx.save(); ctx.translate(540, 1370); ctx.scale(fk, fk); ctx.translate(-540, -1370);
    ctx.fillStyle = C.blue; rr(ctx, 540 - 150, 1370 - 50, 300, 100, 50); ctx.fill();
    text(ctx, 'Follow', 540, 1388, { size: 50, font: 'IDXB' });
    ctx.restore();
  }
}

// ---- SFX (impacts kept off the tails of words) ----
export function sfxEvents() {
  const e = []; const add = (t, type, o = {}) => e.push({ t: +t.toFixed(3), type, ...o });
  add(0.0, 'blip', { lo: true });
  for (const w of [-0.35, 1.45, T.tried - 0.05]) { if (w >= 0) add(w, 'slide', { soft: true }); if (w + 0.9 >= 0) add(w + 0.9, 'reject'); }
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  let tt = T.wait3 - 0.1; for (const d of [0.45, 0.65, 0.95]) { add(tt, 'hop'); add(tt + d, 'tap'); tt += d + 0.05; }
  add(T.everyone - 0.05, 'hop', { hi: true }); add(T.everyone - 0.05 + 3 * 0.42 - 0.08, 'reject');
  add(T.random5 - 0.35, 'clack'); [0.0, 0.55, -0.35, 0.9, 0.25].forEach((r) => add(T.random5 + 0.45 + r * 0.9 + 3 * 0.42 - 0.08, 'pop'));
  add(T.without - 0.1, 'slide', { soft: true }); add(T.only - 0.05, 'reject');
  add(T.with7 - 0.05, 'slide', { soft: true }); add(T.all7 - 0.05, 'confirm');
  add(VL('L8B').t1 + 0.03, 'chime');
  add(CTA_AT + 0.05, 'clack', { soft: true }); add(T.tb - 0.1, 'type', { soft: true }); add(T.follow - 0.05, 'tap');
  return e.filter((x) => x.t >= 0).sort((a, b) => a.t - b.t);
}

// ---- frame ----
const STAGE_TOP = 480, WIPE = 0.5;
const bg = makeBackground();
function wipeBetween(ctx, t, tw, drawA, drawB) {
  const k = (t - (tw - WIPE / 2)) / WIPE;
  if (k < 0) { drawA(); return; }
  if (k >= 1) { drawB(); return; }
  const e = ease(k), band = 220, edge = lerp(H + band, STAGE_TOP - band, e);
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, Math.max(0, edge - STAGE_TOP)); ctx.clip(); drawA(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, edge + band, W, H); ctx.clip(); drawB(); ctx.restore();
  ctx.fillStyle = C.blue; ctx.fillRect(0, edge, W, band);
}
function scene(ctx, t) { const info = world(ctx, t); if (!process.env.NO_HEADLINE) headlines(ctx, t, info); }
export function drawFrame(ctx, f) {
  const t = f / FPS;
  S.alpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.drawImage(bg, 0, 0);
  if (process.env.ONLY_BG) return;
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, H - STAGE_TOP); ctx.clip();
  if (t < CTA_AT - WIPE / 2) scene(ctx, t);
  else wipeBetween(ctx, t, CTA_AT, () => scene(ctx, t), () => cta(ctx, t));
  ctx.restore();
  if (!process.env.NO_CAPTION) drawCaption(ctx, t);
}

// ---- thumbnail: frame zero + the wordmark ----
export function drawThumbnail(ctx) {
  const prev = process.env.NO_CAPTION; process.env.NO_CAPTION = '1';
  drawFrame(ctx, 0);
  if (prev === undefined) delete process.env.NO_CAPTION; else process.env.NO_CAPTION = prev;
  const wT = textW(ctx, 'Tensor', 48, 'IDXB'), wB = textW(ctx, 'blue', 48, 'IDXB'), x0 = 540 - (54 + 16 + wT + wB) / 2;
  ctx.drawImage(LOGO, x0, 330, 54, 70);
  text(ctx, 'Tensor', x0 + 70, 382, { size: 48, font: 'IDXB', align: 'left' });
  text(ctx, 'blue', x0 + 70 + wT, 382, { size: 48, font: 'IDXB', color: C.blue, align: 'left' });
}
