// Tensorblue 30s english-32 · episode 01 — "Pan back. 0 downloads?" (how a map app reuses the tiles it already has while
// you pan: the map is cut into 256 px square tiles with a zoom/column/row address; a pan only fetches the tiles that newly
// come into view, and tiles you have seen stay cached, so panning back downloads nothing)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// The map is our own procedural city (demo/citymap.mjs); every tile on screen is the exact tile the real Leaflet test
// requested from our local server. Every count comes from demo/out/tile-test.json, and the proof shot asserts that the
// tiles this scene drops in at each step are exactly the tiles the real test downloaded at that step.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, lightPool } from './toy3d.mjs';
import { tileCanvas, Z, TILE, CENTER_TILE } from './demo/citymap.mjs';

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

// ---- the real test ------------------------------------------------------------------------------------
const TT = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/tile-test.json'), 'utf8'));
const RC = TT.runs.cached, RN = TT.runs.no_cache;
const stepOf = (run, name) => run.steps.find((s) => s.step === name);
if (TT.zoom !== Z || TT.tile_px !== TILE || TT.center.tile[0] !== CENTER_TILE[0] || TT.center.tile[1] !== CENTER_TILE[1]) throw new Error('test map changed');
if (stepOf(RC, 'open').downloads !== 12 || stepOf(RC, 'right').downloads !== 4 || stepOf(RC, 'back left').downloads !== 0) throw new Error('test steps changed');
if (RC.pan_path.downloads !== 30 || RN.pan_path.downloads !== 76) throw new Error('test totals changed (narration says thirty and seventy-six)');
const NEW_COL = stepOf(RC, 'right').downloads;
const C0 = CENTER_TILE[0], R0 = CENTER_TILE[1];
const VWT = TT.viewport_css_px.width / TILE, VHT = TT.viewport_css_px.height / TILE;           // the phone viewport in tiles
const U0 = TT.center.global_px[0] / TILE - C0, V0 = TT.center.global_px[1] / TILE - R0;       // its centre, relative to the centre tile
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'B';           // B won the 160 px comparison (see context file)

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E', paper: '#F4F7FC',
  board: '#0A1328', boardSide: '#070E1F', slot: '#0E1B38' };
const T = {
  pan1: VW('L1', 'pan'), back1: VW('L1', 'back'), already: VW('L1', 'already'), there: VW('L1', 'there'), how: VW('L1', 'how'),
  cut: VW('L2', 'cut'), square: VW('L2', 'square'), tiles2: VW('L2', 'tiles'), each: VW('L2', 'each'), address: VW('L2', 'address'),
  pan3: VW('L3', 'pan'), right3: VW('L3', 'right'), only3: VW('L3', 'only'), new3: VW('L3', 'new'), column: VW('L3', 'column'), downloads3: VW('L3', 'downloads'),
  pan4: VW('L4', 'pan'), back4: VW('L4', 'back'), nothing: VW('L4', 'nothing'), tiles4: VW('L4', 'tiles'), seen: VW('L4', 'seen'), cached4: VW('L4', 'cached'),
  test: VW('L5', 'test'), leaflet: VW('L5', 'leaflet'), twice: VW('L5', 'twice'), block: VW('L5', 'block'), caching: VW('L5', 'caching'), seventy6: VW('L5', 'seventy-six'),
  downloads5: VW('L5', 'downloads'), on5: VW('L5', 'on'), thirty: VW('L5', 'thirty'),
  open6: VW('L6', 'open'), rules: VW('L6', 'rules'), require: VW('L6', 'require'), cache6: VW('L6', 'cache'), tiles6: VW('L6', 'tiles'),
  building: VW('L7', 'building'), fetch: VW('L7B', 'fetch'), edge: VW('L7B', 'edge'), keep: VW('L7B', 'keep'), rest: VW('L7B', 'rest'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, tiles: 1, right: 2, back: 3, proof: 4, policy: 5, payoff: 6, cta: 7 };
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
const TILES = new Map();
const tileTex = (c, r) => { const k = `${c},${r}`; if (!TILES.has(k)) TILES.set(k, tileCanvas(C0 + c, R0 + r, 256)); return TILES.get(k); };
// the tile's address card: zoom / column / row (the {z}/{x}/{y} the test requested)
const addrTex = cached('addr', 1500, 330, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.white; g.font = '120px JBM'; g.fillText(`${Z} / ${C0} / ${R0}`, w / 2, 150);
  g.fillStyle = K.gray; g.font = '74px InterSB'; g.fillText('zoom  ·  column  ·  row', w / 2, 270);
});
// the policy slip: OpenStreetMap tile usage policy, verbatim
const POLICY = ['You must:', 'Cache tiles locally according', 'to HTTP caching headers', '(or at least 7 days if your', 'cache cannot read them).'];
function policyTex(hl) {
  return cached(`policy|${hl}`, 1400, 760, (g, w, h) => {
    g.fillStyle = K.paper; g.fillRect(0, 0, w, h); g.textAlign = 'left';
    g.fillStyle = K.grayDark; g.font = '70px InterSB'; g.fillText(POLICY[0], 70, 130);
    if (hl) { g.fillStyle = 'rgba(59,130,246,0.16)'; g.fillRect(40, 175, w - 80, 4 * 118 + 40); }
    g.font = '82px InterSB';
    POLICY.slice(1).forEach((s, i) => { g.fillStyle = hl ? (i < 2 ? K.blue : K.blueDeep) : K.ink; g.fillText(s, 70, 265 + i * 118); });
  });
}
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});

// ================================= the map board =================================
// An inclined board (a drafting table). (u, v) are tile units from the top-left corner of the centre tile; h is height
// above the board along its normal. North (the texture's top) points up the slope, away from the camera.
const TS = 0.56, PITCH = -1.0;
const XD = [1, 0, 0], DD = [0, -Math.cos(PITCH), -Math.sin(PITCH)], ND = [0, -Math.sin(PITCH), Math.cos(PITCH)];
const ANCHOR = [0, 1.0, 0];                                              // the viewport's starting centre
const mapPt = (u, v, h = 0) => [0, 1, 2].map((i) => ANCHOR[i] + (u - U0) * TS * XD[i] + (v - V0) * TS * DD[i] + h * ND[i]);
const COLS = [-1, 4], ROWS = [-2, 4];                                      // board extent (inclusive start, exclusive end): every tile the test path visits
const range = (u, v) => [Math.floor(u - VWT / 2), Math.floor(v - VHT / 2), Math.ceil(u + VWT / 2) - 1, Math.ceil(v + VHT / 2) - 1];   // as Leaflet's _pxBoundsToTileRange
const inRange = (rg, c, r) => c >= rg[0] && c <= rg[2] && r >= rg[1] && r <= rg[3];
const tilesIn = (rg) => { const o = []; for (let c = rg[0]; c <= rg[2]; c++) for (let r = rg[1]; r <= rg[3]; r++) o.push([c, r]); return o; };
const key = (c, r) => `${c},${r}`;
// test check: the opening range is the test's opening range
{ const rg = range(U0, V0), tr = stepOf(RC, 'open').visible_range; if (rg[0] + C0 !== tr[0] || rg[1] + R0 !== tr[1] || rg[2] + C0 !== tr[2] || rg[3] + R0 !== tr[3]) throw new Error(`opening range ${rg} vs test ${tr}`); }

// a camera path for the viewport: list of [t0, dur, du, dv] glides; returns the centre at time t
function pathAt(start, moves, t) { let u = start[0], v = start[1]; for (const [t0, d, du, dv] of moves) { const k = ease(ev(t, t0, d)); u += du * k; v += dv * k; } return [u, v]; }
// simulate which tiles load when (first time inside the viewport) and when kept tiles come back into view
function simulate(start, moves, preloaded, t0, t1) {
  const load = new Map(), back = new Map();
  for (const [c, r] of preloaded) load.set(key(c, r), -1e9);
  let prev = new Set(tilesIn(range(...pathAt(start, moves, t0))).map(([c, r]) => key(c, r)));
  for (const k of prev) if (!load.has(k)) load.set(k, t0);
  for (let t = t0; t <= t1; t += 1 / 120) {
    const now = new Set(tilesIn(range(...pathAt(start, moves, t))).map(([c, r]) => key(c, r)));
    for (const k of now) { if (!load.has(k)) load.set(k, t); else if (!prev.has(k) && !back.has(k)) back.set(k, t); }
    prev = now;
  }
  return { load, back };
}

// ---- shot plans (viewport moves in whole tiles, like the test's panBy steps) ----
const START = [U0, V0];
const PLAN = {};
PLAN.hook = { start: [U0 + 1, V0], moves: [[T.pan1 - 0.04, 0.62, -1, 0]], pre: [...tilesIn(range(U0, V0)), ...tilesIn(range(U0 + 1, V0))] };
PLAN.right = { start: START, moves: [[T.pan3 + 0.05, 1.15, 1, 0]], pre: tilesIn(range(U0, V0)) };
PLAN.back = { start: [U0 + 1, V0], moves: [[T.pan4 + 0.02, 0.7, -1, 0]], pre: [...tilesIn(range(U0, V0)), ...tilesIn(range(U0 + 1, V0))] };
// proof: the test's whole pan path, step by step (right, back left, then twice around the block)
const STEPS = RC.steps.filter((s) => s.part === 'pan' && s.step !== 'open');
const P0 = VL('L5').t0 + 0.4, P1 = T.seventy6 - 0.1, PDT = (P1 - P0) / STEPS.length;
PLAN.proof = { start: START, moves: STEPS.map((s, i) => [P0 + i * PDT, PDT * 0.82, s.dx / TILE, s.dy / TILE]), pre: tilesIn(range(U0, V0)) };
// payoff: one step right and one down: only the new L-shaped edge loads
PLAN.payoff = { start: START, moves: [[T.fetch - 0.05, 0.75, 1, 1]], pre: tilesIn(range(U0, V0)) };
for (const [name, sh] of [['hook', SH.hook], ['right', SH.right], ['back', SH.back], ['proof', SH.proof], ['payoff', SH.payoff]]) {
  const p = PLAN[name]; p.sim = simulate(p.start, p.moves, p.pre, SHOTS[sh], SHOTS[sh + 1]);
}
// the proof shot must drop exactly the tiles the real test downloaded, step by step
{ const sim = PLAN.proof.sim;
  STEPS.forEach((s, i) => {
    const a = P0 + i * PDT - 1e-6, b = P0 + (i + 1) * PDT - 1e-6;
    const got = [...sim.load].filter(([, t]) => t >= a && t < b).map(([k]) => k.split(',').map(Number)).map(([c, r]) => `${c + C0}/${r + R0}`).sort();
    const want = [...s.downloaded].sort();
    if (got.join() !== want.join()) throw new Error(`proof step ${i} (${s.step}): scene drops ${got} but the test downloaded ${want}`);
  });
  if (PLAN.right.sim.load.size - 12 !== NEW_COL) throw new Error('right shot should load one column');
}
const cum = (run) => { let n = stepOf(run, 'open').downloads; return [n, ...run.steps.filter((s) => s.part === 'pan' && s.step !== 'open').map((s) => (n += s.downloads))]; };
const CUM_ON = cum(RC), CUM_OFF = cum(RN);
if (CUM_ON[CUM_ON.length - 1] !== 30 || CUM_OFF[CUM_OFF.length - 1] !== 76) throw new Error('cumulative counts');

// ================================= world helpers =================================
function paintList(ctx, cam, L) { L.sort((a, b) => (a.layer || 0) - (b.layer || 0) || project(cam, b.p).z - project(cam, a.p).z); for (const d of L) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0 } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
const BOARD_C = mapPt((COLS[0] + COLS[1]) / 2, (ROWS[0] + ROWS[1]) / 2, -0.05);
function board(L, cam, k = 1) {
  box(L, cam, BOARD_C, { w: (COLS[1] - COLS[0]) * TS + 0.2, h: (ROWS[1] - ROWS[0]) * TS + 0.2, depth: 0.1, pitch: PITCH, color: K.board, side: K.boardSide, shadowK: 0, gloss: 0.05, scale: k, layer: 0 });
  for (let c = COLS[0]; c < COLS[1]; c++) for (let r = ROWS[0]; r < ROWS[1]; r++)
    box(L, cam, mapPt(c + 0.5, r + 0.5, 0.006), { w: TS * 0.94, h: TS * 0.94, depth: 0.01, pitch: PITCH, color: K.slot, side: K.slot, shadowK: 0, gloss: 0, layer: 1, alpha: k });
}
// one map tile. lift = height above the board; dim = kept but off screen
function tile(L, cam, c, r, o = {}) {
  const { lift = 0, alpha = 1, edge = null, edgeW = 4, gap = 0.94, scale = 1, layer = 2, yaw = 0, pitch = PITCH, p = null } = o;
  box(L, cam, p || mapPt(c + 0.5, r + 0.5, 0.03 + lift), { w: TS * gap, h: TS * gap, depth: 0.05, pitch, yaw, tex: tileTex(c, r), color: K.slot, side: '#1A2B52', shadowK: 0, gloss: 0.12, alpha, edge, edgeW, scale, layer: layer + (lift > 0.01 ? 1 : 0) });
}
// draw the board's tiles for a planned shot at time t
function planTiles(L, cam, plan, t, o = {}) {
  const [u, v] = pathAt(plan.start, plan.moves, t), rg = range(u, v);
  for (const [k, tl] of plan.sim.load) {
    if (t < tl) continue;
    if (k === o.skip) continue;
    const [c, r] = k.split(',').map(Number);
    if (c < COLS[0] || c >= COLS[1] || r < ROWS[0] || r >= ROWS[1]) continue;
    const stag = tl > -1e8 ? (r - ROWS[0]) * 0.045 : 0, kd = tl > -1e8 ? clamp((t - tl - stag) / 0.3) : 1;
    if (kd <= 0) continue;
    const lift = 0.25 * (1 - kd * kd), fl = tl > -1e8 ? 1 - ev(t, tl + stag + 0.3, 0.45) : 0;
    const bk = plan.sim.back.get(k), gb = bk !== undefined ? ev(t, bk, 0.12) * (1 - ev(t, bk + 0.5, 0.5)) : 0;
    const vis = inRange(rg, c, r);
    let edge = null;
    if (fl > 0.02) edge = `rgba(59,130,246,${0.95 * fl})`;
    else if (gb > 0.02) edge = `rgba(5,223,114,${0.95 * gb})`;
    if (o.greenAt !== undefined && t >= o.greenAt + (c - COLS[0] + r - ROWS[0]) * 0.03) edge = 'rgba(5,223,114,0.9)';
    tile(L, cam, c, r, { lift, alpha: (vis ? 1 : 0.3) * clamp(kd * 3), edge, edgeW: 5 });
  }
  return [u, v];
}
// the phone viewport: a blue bezel floating just above the board, drawn to the test's 390 x 844 px viewport scale
function viewport(L, cam, u, v, k = 1) {
  if (k <= 0.01) return;
  const b = 0.05, hgt = 0.14, w = VWT * TS, hh = VHT * TS, o = { depth: 0.04, pitch: PITCH, color: K.blue, side: K.blueDeep, shadowK: 0, gloss: 0.35, layer: 5, alpha: clamp(k) };
  box(L, cam, mapPt(u, v - VHT / 2 - b / 2 / TS, hgt), { ...o, w: w + 2 * b, h: b });
  box(L, cam, mapPt(u, v + VHT / 2 + b / 2 / TS, hgt), { ...o, w: w + 2 * b, h: b });
  box(L, cam, mapPt(u - VWT / 2 - b / 2 / TS, v, hgt), { ...o, w: b, h: hh });
  box(L, cam, mapPt(u + VWT / 2 + b / 2 / TS, v, hgt), { ...o, w: b, h: hh });
  box(L, cam, mapPt(u, v - VHT / 2 + 0.12 / TS, hgt), { ...o, w: 0.22, h: 0.045, layer: 6 });          // a speaker slot: it reads as a phone
}
// a world point that projects to screen (sx, sy) at distance z from a reference camera (chips stay in 3D and keep parallax)
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const chip = (L, cam, p, str, bg, fg, side, k, w = 1.2, h = 0.27, tw = 1100, th = 240, size = 120) =>
  k > 0.01 && box(L, cam, p, { w, h, depth: 0.05, tex: labelTex(str, bg, fg, tw, th, size), color: bg, side, scale: k, shadowK: 0, layer: 8, ...facing(cam) });
const counterTex = (label, n, bg, fg, sub) => cached(`ctr|${label}|${n}|${bg}`, 900, 560, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = sub; g.font = '108px InterSB'; g.fillText(label, w / 2, 140);
  g.fillStyle = fg; g.font = '290px IDXB'; g.fillText(String(n), w / 2, 465);
});

// ================================= shots =================================
// 1 hook: frame 0 = the thumbnail. The phone viewport sits one tile right of the start, the kept column dim on the left.
//   "You pan back": it glides back; the kept tiles light up green (already there, nothing downloaded).
function buildHook(L, cam, t) {
  board(L, cam);
  let skip = null;
  if (HOOK_VARIANT === 'B') {                                            // candidate B: the kept tile held up to the lens, ticked; it drops back as you pan
    const ref = camera(CAM.hookA0.eye, CAM.hookA0.at, 46, 540, CAM.hookA0.cy), fc = facing(ref), tw = 520 * 2.6 / ref.focal / TS;
    const k = ease(ev(t, T.pan1 - 0.04, 0.7));
    if (k < 1) {
      skip = key(-1, 0);
      tile(L, cam, -1, 0, { p: mix3(atScreen(ref, 520, 1120, 2.6), mapPt(-0.5, 0.5, 0.03), k), pitch: lerp(fc.pitch, PITCH, k), yaw: lerp(fc.yaw + 0.2, 0, k), gap: lerp(tw, 0.94, k), edge: 'rgba(5,223,114,0.95)', edgeW: 8, layer: 7 });
      const bw = 150 * 2.3 / ref.focal;
      box(L, cam, atScreen(ref, 770, 880, 2.3), { w: bw, h: bw, depth: 0.05, tex: tickTex, color: K.green, side: K.greenDeep, scale: clamp(1 - 1.7 * k), shadowK: 0, layer: 9, ...fc });
    }
  }
  const [u, v] = planTiles(L, cam, PLAN.hook, t, { skip });
  viewport(L, cam, u, v);
}
// 2 tiles: the map is one picture, then it is cut into squares; one tile lifts with its address
const TILE_REG = [[-1, 3], [-2, 3]];                                      // columns -1..2, rows -2..2 shown here
function buildTiles(L, cam, t) {
  board(L, cam);
  const cut = ease(ev(t, T.cut - 0.05, 0.5)), lift = ease(ev(t, T.address - 0.35, 0.6));
  for (let c = TILE_REG[0][0]; c <= TILE_REG[0][1]; c++) for (let r = TILE_REG[1][0]; r <= TILE_REG[1][1]; r++) {
    if (c === 0 && r === 0 && lift > 0) continue;
    const rip = ev(t, T.cut + 0.05 + (c + r + 4) * 0.04, 0.25), up = 0.12 * Math.sin(Math.PI * rip);
    tile(L, cam, c, r, { gap: lerp(1.0, 0.92, cut), lift: up });
  }
  if (lift > 0) {                                                        // tile 16390/16380 comes up to the lens with its address
    const ref = camera(CAM.tiles1.eye, CAM.tiles1.at, 46, 540, CAM.tiles1.cy), fc = facing(ref);
    const p0 = mapPt(0.5, 0.5, 0.03), p1 = atScreen(ref, 500, 985, 2.7), tw = 430 * 2.7 / ref.focal / TS;
    tile(L, cam, 0, 0, { p: mix3(p0, p1, lift), pitch: lerp(PITCH, fc.pitch, lift), yaw: lerp(0, fc.yaw - 0.2, lift), gap: lerp(0.92, tw, lift), edge: `rgba(216,227,245,${0.8 * lift})`, edgeW: 5, layer: 6 });
    const ak = back(ev(t, T.address - 0.05, 0.4)), aw = 700 * 2.5 / ref.focal;
    if (ak > 0) box(L, cam, atScreen(ref, 500, 1300, 2.5), { w: aw, h: aw * 330 / 1500, depth: 0.05, tex: addrTex, color: K.surface, side: K.surface2, scale: ak, shadowK: 0, layer: 9, ...fc });
  }
}
// 3 pan right: only the new column drops in
function buildRight(L, cam, t) {
  board(L, cam);
  const [u, v] = planTiles(L, cam, PLAN.right, t);
  viewport(L, cam, u, v);
}
// 4 pan back: nothing downloads; then every tile it has seen shows green (kept)
function buildBack(L, cam, t) {
  board(L, cam);
  const [u, v] = planTiles(L, cam, PLAN.back, t, { greenAt: T.seen - 0.2 });
  viewport(L, cam, u, v);
}
// 5 proof: the test's real pan path, twice around the block; counters from the real test runs
function buildProof(L, cam, t) {
  board(L, cam);
  const [u, v] = planTiles(L, cam, PLAN.proof, t);
  viewport(L, cam, u, v);
  const i = clamp(Math.floor((t - P0) / PDT + 1e-6), 0, STEPS.length), on = CUM_ON[i], off = CUM_OFF[i];   // counts completed steps
  const ref = camera(CAM.proof.eye, CAM.proof.at, 46, 540, CAM.proof.cy), fc = facing(ref);
  const ck = back(ev(t, SHOTS[SH.proof] + 0.42, 0.4)), po = ev(t, T.seventy6 - 0.05, 0.1) * (1 - ev(t, T.seventy6 + 0.1, 0.35)), pn = ev(t, T.thirty - 0.05, 0.1) * (1 - ev(t, T.thirty + 0.1, 0.35));
  const cw = 330 * 2.4 / ref.focal, chh = cw * 560 / 900;
  if (ck > 0.01) {
    box(L, cam, atScreen(ref, 322, 655, 2.4), { w: cw, h: chh, depth: 0.05, tex: counterTex('caching off', off, K.red, K.white, 'rgba(255,255,255,0.86)'), color: K.red, side: K.redDeep, scale: ck * (1 + 0.1 * po), shadowK: 0, layer: 8, ...fc, yaw: fc.yaw + 0.12 });
    box(L, cam, atScreen(ref, 678, 655, 2.4), { w: cw, h: chh, depth: 0.05, tex: counterTex('caching on', on, K.green, K.ink, 'rgba(3,6,16,0.75)'), color: K.green, side: K.greenDeep, scale: ck * (1 + 0.1 * pn), shadowK: 0, layer: 8, ...fc, yaw: fc.yaw - 0.12 });
  }
  chip(L, cam, atScreen(ref, 500, 820, 2.6), 'Leaflet · open-source maps · our test', K.surface, K.pale, K.surface2, back(ev(t, VL('L5').t0 + 0.4, 0.35)), 1.62, 0.14, 2700, 233, 120);
}
// 6 policy: OpenStreetMap's tile usage policy says apps must cache tiles
function buildPolicy(L, cam, t) {
  const a = easeOut(ev(t, SHOTS[SH.policy] + 0.02, 0.45));               // no overshoot: the slip's right edge stays inside x 920
  box(L, cam, [-0.05, 1.0, 0.2], { w: 2.25, h: 2.25 * 760 / 1400, depth: 0.03, tex: policyTex(t >= T.require - 0.1), color: K.paper, side: K.gray, scale: a, shadowK: 0.35, gloss: 0.15, yaw: -0.08 });
  chip(L, cam, [-0.1, 1.78, 0.35], 'OpenStreetMap tile usage policy', K.blue, K.white, K.blueDeep, back(ev(t, T.open6 - 0.05, 0.35)), 1.95, 0.25, 2050, 260, 112);
  const ck = back(ev(t, T.cache6 - 0.1, 0.35));
  if (ck > 0) box(L, cam, [0.0, 0.42, 0.6], { w: 0.4, h: 0.4, depth: 0.06, tex: tickTex, color: K.green, side: K.greenDeep, scale: ck, shadowK: 0, layer: 9 });
}
// 7 payoff: one step right and down: only the new L-shaped edge drops in; then everything it kept turns green
function buildPayoff(L, cam, t) {
  board(L, cam);
  const [u, v] = planTiles(L, cam, PLAN.payoff, t, { greenAt: T.keep - 0.15 });
  viewport(L, cam, u, v);
}

// ================================= cameras =================================
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy ?? CAM_CY, b.cy ?? CAM_CY, k) });
const CAM = {                                                           // fitted with fitcam.mjs: tiles + viewport inside x 120-900, above y 1525
  hookA0: { eye: [-0.813, 3.759, 3.341], at: [0.376, 1.029, 0.127], cy: 1150 }, hookA1: { eye: [-0.74, 3.84, 3.46], at: [0.376, 1.029, 0.127], cy: 1150 },
  tiles0: { eye: [1.487, 3.949, 4.665], at: [0.679, 0.607, 0.516], cy: 1108 }, tiles1: { eye: [1.3, 4.02, 4.8], at: [0.679, 0.607, 0.516], cy: 1108 },
  right: { eye: [-0.627, 3.811, 3.282], at: [0.455, 1.039, 0.121], cy: 1108 },        // fitted, then 0.07 right so the dropping column clears x 920
  back: { eye: [-0.62, 3.86, 3.36], at: [0.385, 1.039, 0.121], cy: 1108 },
  proof: { eye: [-0.024, 5.626, 5.148], at: [0.787, 0.76, 0.552], cy: 1188 },
  policy: { eye: [0.0, 1.3, 4.0], at: [0.0, 1.05, 0.2], cy: 1120 },
  pay0: { eye: [-0.584, 3.866, 3.652], at: [0.416, 0.865, 0.378], cy: 1108 }, pay1: { eye: [-0.5, 3.95, 3.8], at: [0.416, 0.865, 0.378], cy: 1108 },
};
const CAM_CY = 1150;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c; const fov = 46;
  const h0 = CAM.hookA0, h1 = CAM.hookA1;
  if (i === SH.hook) c = mixCam(h0, h1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.tiles) c = mixCam(CAM.tiles0, CAM.tiles1, ease(ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i])));
  else if (i === SH.right) c = mixCam(CAM.tiles1, orbit(CAM.right, lerp(-0.035, 0.035, ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i]))), ease(ev(t, SHOTS[i], 0.7)));
  else if (i === SH.back) c = orbit(CAM.back, lerp(0.04, -0.04, ease(ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i]))));
  else if (i === SH.proof) c = mixCam(CAM.back, orbit(CAM.proof, lerp(-0.03, 0.03, ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i]))), ease(ev(t, SHOTS[i], 0.45)));
  else if (i === SH.policy) c = orbit(CAM.policy, lerp(0.0, -0.09, ease(ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i]))));
  else c = mixCam(CAM.pay0, CAM.pay1, ease(ev(t, SHOTS[i], CTA_AT - SHOTS[i])));
  return camera(c.eye, c.at, fov, 540, c.cy ?? CAM_CY);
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
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.tiles) buildTiles(L, cam, t);
  else if (i === SH.right) buildRight(L, cam, t);
  else if (i === SH.back) buildBack(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else if (i === SH.policy) buildPolicy(L, cam, t);
  else buildPayoff(L, cam, t);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;
function headlines(ctx, t) {
  if (t < SHOTS[SH.tiles] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.tiles] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit('PAN BACK.', 150), fit('0 DOWNLOADS?', 150));
    text(ctx, 'PAN BACK.', HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, '0 DOWNLOADS?', HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.green, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('SQUARE TILES', 620, 120, T.square - 0.06, { t1: SHOTS[SH.right] - HEAD_OUT, color: K.blue });
  hl(`ONLY ${NEW_COL} NEW`, 620, 124, T.only3 - 0.06, { t1: SHOTS[SH.back] - HEAD_OUT, color: K.blue });
  hl('0 DOWNLOADS', 620, 124, T.nothing - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.green });
  hl('CACHING REQUIRED', 620, 112, T.require - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.blue });
  hl('NEW EDGE ONLY', 620, 120, T.fetch - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['You pan back, and the map', 'is already there.'] },
  { t0: T.how, lines: ['How?'] },
  { t0: VL('L2').t0, lines: ['The map is cut into', 'square tiles,'] },
  { t0: T.each, lines: ['each with an address.'] },
  { t0: VL('L3').t0, lines: ['Pan right, and only the', 'new column downloads.'] },
  { t0: VL('L4').t0, lines: ['Pan back, and', 'nothing downloads.'] },
  { t0: T.tiles4, lines: ['Tiles you’ve seen', 'stay cached.'] },
  { t0: VL('L5').t0, lines: ['Our test in Leaflet:', 'twice around the block.'] },
  { t0: T.caching, lines: ['Caching off,', 'seventy-six downloads.'] },
  { t0: T.on5, lines: ['On, thirty.'] },
  { t0: VL('L6').t0, lines: ['OpenStreetMap’s rules even', 'require apps to cache tiles.'] },
  { t0: VL('L7').t0, lines: ['Building a map?'] },
  { t0: VL('L7B').t0, lines: ['Fetch only the new edge.', 'Keep the rest.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(0.0, 'blip', { hi: true });
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  // viewport glides and tile drops, straight from the shot plans
  for (const [name, sh] of [['hook', SH.hook], ['right', SH.right], ['back', SH.back], ['payoff', SH.payoff]]) {
    const p = PLAN[name];
    for (const [t0] of p.moves) add(t0, 'slide', { soft: true });
    const drops = [...new Set([...p.sim.load.values()].filter((t) => t > SHOTS[sh] + 0.01).map((t) => +t.toFixed(2)))];
    for (const t of drops) add(t + 0.25, 'drop');
    const backs = [...new Set([...p.sim.back.values()].map((t) => +t.toFixed(2)))];
    if (backs.length) add(Math.min(...backs) + 0.05, 'confirm');
  }
  add(T.how - 0.05, 'pop');
  add(T.cut - 0.05, 'carve'); add(T.address - 0.35, 'swish2'); add(T.address - 0.05, 'pop');
  add(T.downloads3 - 0.1, 'pop'); add(T.nothing - 0.05, 'pop'); add(T.seen - 0.2, 'chime');
  STEPS.forEach((s, i) => add(P0 + i * PDT, 'tick'));
  add(T.seventy6 - 0.05, 'stamp'); add(T.thirty - 0.05, 'confirm');
  add(SHOTS[SH.policy] + 0.05, 'paper'); add(T.open6 - 0.05, 'pop'); add(T.require - 0.1, 'tap'); add(T.cache6 - 0.1, 'stamp');
  add(T.keep - 0.15, 'chime');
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

// dev: geometry for fitcam.mjs (camera framing is fitted to the shot's tiles and viewport, then pasted into CAM)
export const DEV = { mapPt, VWT, VHT, U0, V0, TS, PLAN, pathAt };
