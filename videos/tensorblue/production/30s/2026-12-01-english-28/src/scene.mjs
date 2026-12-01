// Tensorblue 30s english-28 · episode 01 — "Not stored. Disk untouched." (how a database answers "not here" without
// opening a file: the Bloom filter, as used by Google's Bigtable (OSDI 2006) and documented by Apache Cassandra)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// A toy database room: a DISK cabinet with a "files opened" counter; a 20-bit memory row receding in depth; key cards
// that split into three hash chips which flip their bits on; a query "dev?" whose chips hit two 0 bits (definitely not
// stored, disk stays shut); a query "ana?" whose bits are all on (maybe, so the drawer opens); a proof board with our
// measured run (1,000 keys in 1,200 bytes; 9,909 of 10,000 missing keys never reach the disk); a "filter first" payoff.
// Every bit position comes from demo/out/bloom-test.json (real SHA-256 positions, m = 20, k = 3).
// Colours: Tensorblue palette + tensorblue.com's own red-500 (definitely not), amber-400 (maybe), green-400 (found / no-disk).
import fs from 'node:fs';
import { createHash } from 'node:crypto';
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

// ---- the real test ------------------------------------------------------------------------------------
const DEMO = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/bloom-test.json'), 'utf8'));
const SM = DEMO.small_model, MS = DEMO.measured;
if (SM.m !== 20 || SM.k !== 3 || SM.absent_query.key !== 'dev' || SM.absent_query.zero_bits.length < 1 || !SM.present_query.maybe
  || MS.stored_missed !== 0 || MS.absent_said_no !== 9909 || MS.absent_false_maybe !== 91 || MS.bytes !== 1200) throw new Error('demo result changed');
const NBITS = SM.m, SAVED = SM.stored, ABS = SM.absent_query, PRES = SM.present_query;
// same positions as demo/bloom_test.py (SHA-256 of "i:key", first 8 bytes, mod m); used to prove the hook's names are true "no"s
const posOf = (key) => Array.from({ length: SM.k }, (_, i) => Number(BigInt('0x' + createHash('sha256').update(`${i}:${key}`).digest('hex').slice(0, 16)) % BigInt(SM.m)));
if (posOf('ana').join() !== SAVED[0].bits.join()) throw new Error('hash positions differ from the Python test');
const HOOK_NAMES = [ABS.key, 'fay'];
for (const n of HOOK_NAMES) if (posOf(n).every((p) => SM.bits_after[p])) throw new Error(`hook name ${n} would be a maybe, not a no`);
const fmt = (n) => Number(n).toLocaleString('en-US');

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', amber: '#FFB900', amberDeep: '#B07F00', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E' };
const T = {
  said: VW('L1', 'said'), no1: VW('L1', 'no'), opening: VW('L1', 'opening'), file: VW('L1', 'file'), how: VW('L1', 'how'),
  google: VW('L2', "google's"), bigtable: VW('L2', 'bigtable'), bloom: VW('L2', 'bloom'),
  short: VW('L3', 'short'), row: VW('L3', 'row'), bits3: VW('L3', 'bits'), memory: VW('L3', 'memory'),
  saving: VW('L4', 'saving'), hashes: VW('L4', 'hashes'), flips: VW('L4', 'flips'), on4: VW('L4', 'on'),
  check: VW('L5', 'check'), any: VW('L5', 'any'), off: VW('L5', 'off'), definitely: VW('L5', 'definitely'), stored: VW('L5', 'stored'),
  all6: VW('L6', 'all'), maybe: VW('L6', 'maybe'), checks: VW('L6', 'checks'), disk6: VW('L6', 'disk'),
  test: VW('L7', 'test'), ten: VW('L7', 'ten'), missing: VW('L7', 'missing'), nine: VW('L7', 'nine'), skipped: VW('L7', 'skipped'),
  building: VW('L8', 'building'), ask: VW('L8B', 'ask'), tiny: VW('L8B', 'tiny'), before: VW('L8B', 'before'), lookup: VW('L8B', 'disk'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, filter: 1, bits: 2, save: 3, check: 4, maybe: 5, proof: 6, payoff: 7, cta: 8 };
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
const crossTex = cached('cross', 300, 300, (g, w, h) => {      // drawn, not a font glyph
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.fillStyle = K.white;
  for (const a of [Math.PI / 4, -Math.PI / 4]) { g.save(); g.translate(w / 2, h / 2); g.rotate(a); rr(g, -110, -22, 220, 44, 22); g.fill(); g.restore(); }
});
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
const bitTex = (v, state) => cached(`bit|${v}|${state}`, 200, 300, (g, w, h) => {      // state: '' | 'red'
  g.fillStyle = state === 'red' ? K.red : v ? K.blue : K.surface; g.fillRect(0, 0, w, h);
  g.fillStyle = state === 'red' ? K.white : v ? K.white : K.gray; g.font = '220px JBM'; g.textAlign = 'center'; g.fillText(String(v), w / 2, 230);
});
const keyTex = (name, q) => cached(`key|${name}|${q}`, 700, 320, (g, w, h) => {
  g.fillStyle = q ? K.pale : K.white; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blueDeep; rr(g, 34, 90, 140, 140, 30); g.fill(); g.fillStyle = K.white; g.font = '96px IDXB'; g.textAlign = 'center'; g.fillText('K', 104, 196);
  g.fillStyle = K.ink; g.font = '150px JBM'; g.textAlign = 'left'; g.fillText(q ? `${name}?` : name, 220, 210);
});
const cabTex = cached('cab', 800, 1500, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#E4ECF8'); gr.addColorStop(1, K.gray); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = K.ink; g.font = '150px IDXB'; g.textAlign = 'center'; g.fillText('DISK', w / 2, 190);
  for (let r = 0; r < 4; r++) { g.fillStyle = 'rgba(3,6,16,0.13)'; rr(g, 70, 300 + r * 290, w - 140, 240, 30); g.fill(); g.fillStyle = 'rgba(3,6,16,0.38)'; rr(g, w / 2 - 90, 405 + r * 290, 180, 34, 17); g.fill(); }
});
const counterTex = (n) => cached(`cnt|${n}`, 900, 300, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h); g.fillStyle = K.pale; g.font = '104px IDXB'; g.textAlign = 'left'; g.fillText('files opened', 36, 188);
  g.fillStyle = n ? K.amber : K.green; g.font = '200px JBM'; g.textAlign = 'right'; g.fillText(String(n), w - 36, 222);
});
const drawerTex = (found) => cached(`dr|${found}`, 700, 260, (g, w, h) => {
  g.fillStyle = found ? K.green : '#E4ECF8'; g.fillRect(0, 0, w, h); g.fillStyle = K.ink; g.font = '120px JBM'; g.textAlign = 'center'; if (found) g.fillText(`${PRES.key} found`, w / 2, 170);
});
const searchTex = cached('search', 1000, 260, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.strokeStyle = K.grayDark; g.lineWidth = 22; g.beginPath(); g.arc(120, 120, 52, 0, Math.PI * 2); g.stroke();
  g.lineCap = 'round'; g.beginPath(); g.moveTo(160, 160); g.lineTo(205, 205); g.stroke();
  g.fillStyle = K.grayDark; g.font = '110px IDXB'; g.textAlign = 'left'; g.fillText('search…', 270, 165);
});
const filterTex = cached('filt', 900, 360, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.fillStyle = K.pale; g.font = '100px IDXB'; g.textAlign = 'center'; g.fillText('FILTER', w / 2, 120);
  const bits = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0];
  bits.forEach((b, i) => { g.fillStyle = b ? K.blue : '#1A2740'; rr(g, 45 + i * 82, 180, 66, 120, 12); g.fill(); });
});

// ================================= world helpers =================================
function paint(ctx, cam, L) { for (const d of L) if (d.base) d.f(ctx); const R = L.filter((d) => !d.base); R.sort((a, b) => project(cam, b.p).z - project(cam, a.p).z); for (const d of R) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, backC, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, pts, sortP } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, f: (ctx) => { if (shadowK > 0 && p[1] < 3) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.2));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.16, 3), depth, color, side, back: backC, tex, texW: w, texH: h, gloss, alpha, edge }); } });
}
// the disk cabinet with its counter and one drawer
const CAB = { p: [1.05, 0, -1.9], w: 1.2, h: 2.2, d: 0.9 };
const CAB_FRONT = CAB.p[2] + CAB.d / 2;
function cabinet(L, cam, opened, drawerK = 0, found = false, glow = 0) {
  L.push({ p: [CAB.p[0], 1.1, CAB.p[2]], f: (ctx) => {
    dropShadow(ctx, cam, [CAB.p[0], 0, CAB.p[2] + 0.2], 0.9, 0.55, 0.7);
    if (glow > 0.01) lightPool(ctx, cam, [CAB.p[0], 0.01, CAB_FRONT + 0.6], 1.1, found ? '5,223,114' : '251,44,54', 0.22 * glow);
    extrude(ctx, cam, { p: [CAB.p[0], CAB.h / 2, CAB.p[2]], pts: rrectPts(CAB.w, CAB.h, 0.1, 4), depth: CAB.d, color: '#E2EAF6', side: K.gray, tex: cabTex, texW: CAB.w, texH: CAB.h, gloss: 0.2, ambient: 0.6 });
  } });
  box(L, cam, [CAB.p[0], CAB.h + 0.24, CAB.p[2] + 0.1], { w: 1.05, h: 0.35, depth: 0.08, tex: counterTex(opened), color: K.ink, side: K.surface2, shadowK: 0, gloss: 0.1 });
  if (drawerK > 0.01) box(L, cam, [CAB.p[0], 1.05, CAB_FRONT + 0.3 * drawerK], { w: 0.84, h: 0.3, depth: 0.55, tex: drawerTex(found), color: found ? K.green : '#E4ECF8', side: found ? K.greenDeep : K.gray, shadowK: 0.3, sortP: [CAB.p[0], 1.05, CAB_FRONT + 0.4] });
}
// the bit row: 20 tiles on a diagonal tray receding toward the cabinet
// the 20-bit array wrapped into two stepped rows of 10 (bits 0-9 in front, 10-19 behind and raised) so each bit is large
const ROW_YAW = 0.08, COLS = 10, TILE = (i) => { const r = Math.floor(i / COLS), c = i % COLS; return [-1.22 + c * 0.27, 0.25 + r * 0.3, 0.98 - r * 0.42 - c * 0.022]; };
function bitRow(L, cam, t, bits, o = {}) {
  const { appear = 1, red = [], flash = {} } = o;
  if (appear <= 0.01) return;
  for (let r = 0; r < 2; r++) {                                            // two stepped trays
    const mid = mix3(TILE(r * COLS), TILE(r * COLS + COLS - 1), 0.5), h = 0.08 + r * 0.3;
    L.push({ p: [mid[0], h / 2, mid[2] - 0.05], base: r === 0, f: (ctx) => extrude(ctx, cam, { p: [mid[0], h / 2, mid[2]], yaw: ROW_YAW, sx: appear, pts: rrectPts(2.85, h, 0.03, 2), depth: 0.4, color: K.surface, side: K.surface2, gloss: 0.06, edge: 'rgba(59,130,246,0.55)', edgeW: 2 }) });
  }
  for (let i = 0; i < NBITS; i++) {
    const v = bits[i] ? 1 : 0, r = red.includes(i), fk = flash[i] || 0, [sx, sy] = squash(fk);
    const p = TILE(i), lift = v ? 0.09 : 0;
    box(L, cam, [p[0], p[1] + lift, p[2]], { w: 0.23, h: 0.29, depth: 0.14, tex: bitTex(v, r ? 'red' : ''), color: r ? K.red : v ? K.blue : K.surface, side: r ? K.redDeep : v ? K.blueDeep : K.surface2, yaw: ROW_YAW, scale: back(clamp(appear * 1.6 - i * 0.03)), sx, sy, shadowK: 0, gloss: 0.35, edge: v || r ? null : 'rgba(183,199,223,0.35)' });
  }
}
// a key card and its three hash chips
function keyCard(L, cam, p, name, q, o = {}) {
  const { scale = 1, alpha = 1, color, side } = o;
  box(L, cam, p, { w: 0.62, h: 0.28, depth: 0.07, tex: keyTex(name, q), color: color || (q ? K.pale : K.white), side: side || K.gray, scale, alpha, shadowK: 0.35, gloss: 0.3, yaw: 0.15 });
}
function chips(L, cam, from, bitsIdx, t, t0, dur = 0.45) {   // returns per-bit landing progress
  const out = {};
  bitsIdx.forEach((b, n) => {
    const k = ev(t, t0 + n * 0.07, dur); out[b] = k;
    if (k <= 0 || k >= 1) return;
    const dst = TILE(b); const p = hop(from, [dst[0], dst[1] + 0.28, dst[2]], 0.35, easeOut(k));
    box(L, cam, p, { w: 0.13, h: 0.13, depth: 0.13, color: K.pale, side: K.blue, pts: rrectPts(0.13, 0.13, 0.05, 2), shadowK: 0, gloss: 0.5, roll: k * 4, edge: 'rgba(59,130,246,0.9)', edgeW: 3 });
  });
  return out;
}
const stamp = (L, cam, p, tex, color, side, k, size = 0.3) => { if (k > 0.01) box(L, cam, p, { w: size, h: size, depth: 0.06, tex, color, side, scale: back(k), shadowK: 0, gloss: 0.3 }); };

// bit state over time (saved keys flip their bits as their chips land)
const SAVE_AT = () => [T.saving - 0.05, T.flips - 0.25, T.on4 - 0.05].map((x, n) => x + (n === 2 ? 0 : 0));   // card spawn times
function bitsAt(t, i) {
  const b = new Array(NBITS).fill(0);
  if (i < SH.save) return b;
  SAVED.forEach((s, n) => { const t0 = SAVE_AT()[n] + 0.35; s.bits.forEach((x, m) => { if (i > SH.save || t >= t0 + m * 0.07 + 0.45) b[x] = 1; }); });
  return b;
}

// ================================= shots =================================
const Q_P = [-0.15, 1.15, 0.55];
function buildHook(L, cam, t) {
  cabinet(L, cam, 0, 0, false, 0.6);
  // a query card arrives and bounces off with a red cross; a second one at 1.5 s (the counter never moves)
  [[-0.9, HOOK_NAMES[0]], [1.55, HOOK_NAMES[1]]].forEach(([t0, nm]) => {
    const k = ev(t, t0, 0.55); if (k <= 0) return;
    const out = ev(t, t0 + 1.3, 0.45);
    if (out >= 1) return;
    let p = hop([-1.6, 1.7, 1.4], Q_P, 0.3, easeOut(k));
    p = mix3(p, [-2.4, 1.2, 1.6], easeIn(out));
    keyCard(L, cam, p, nm, true, { scale: 1.25 * (1 - 0.3 * out) });
    stamp(L, cam, [p[0] + 0.48, p[1] + 0.2, p[2] + 0.08], crossTex, K.red, K.redDeep, ev(t, t0 + 0.5, 0.25) * (1 - out), 0.26);
  });
}
function buildFilter(L, cam, t) {
  cabinet(L, cam, 0);
  bitRow(L, cam, t, new Array(NBITS).fill(0), { appear: ease(ev(t, T.bloom - 0.1, 0.6)) });
  const lab = back(ev(t, T.bloom + 0.2, 0.35));
  if (lab > 0) box(L, cam, [-0.8, 0.88, 0.5], { w: 1.25, h: 0.24, depth: 0.05, tex: labelTex('MEMORY', K.surface, K.blue, 900, 200, 120), color: K.surface, side: K.surface2, yaw: ROW_YAW, scale: lab, shadowK: 0 });
}
function buildBits(L, cam, t) {             // one idea: the row of bits alone (the cabinet steps out of this shot)
  const wave = (i) => { const k = (t - (T.bits3 - 0.1) - i * 0.04) / 0.18; return k > 0 && k < 1 ? Math.sin(Math.PI * k) : 0; };
  const flash = {}; for (let i = 0; i < NBITS; i++) flash[i] = wave(i) * 0.6;
  bitRow(L, cam, t, new Array(NBITS).fill(0), { flash });
  box(L, cam, [-0.8, 0.88, 0.5], { w: 1.25, h: 0.24, depth: 0.05, tex: labelTex('MEMORY', K.surface, K.blue, 900, 200, 120), color: K.surface, side: K.surface2, yaw: ROW_YAW, shadowK: 0 });
  const nb = back(ev(t, T.memory - 0.1, 0.35));
  if (nb > 0) box(L, cam, [0.75, 0.88, 0.5], { w: 0.82, h: 0.22, depth: 0.05, tex: labelTex(`${NBITS} bits`, K.blue, K.white, 700, 190, 120), color: K.blue, side: K.blueDeep, yaw: ROW_YAW, scale: nb, shadowK: 0 });
}
function buildSave(L, cam, t) {
  const stored = SAVED.filter((s, n) => t >= SAVE_AT()[n] + 1.2).length;
  cabinet(L, cam, 0);
  const flash = {};
  SAVED.forEach((s, n) => {
    const t0 = SAVE_AT()[n], k = ev(t, t0, 0.35);
    if (k <= 0) return;
    const hover = [-0.85 + n * 0.62, 1.3, 1.2];
    const away = ev(t, t0 + 0.95, 0.45);
    if (away >= 1) return;
    let p = hop([-1.9, 1.9, 1.6], hover, 0.2, easeOut(k));
    p = mix3(p, [CAB.p[0] - 0.1, 1.05, CAB_FRONT + 0.05], easeIn(away));     // the record itself goes to disk
    keyCard(L, cam, p, s.key, false, { scale: 1 - 0.6 * away });
    const land = chips(L, cam, hover, s.bits, t, t0 + 0.35);
    s.bits.forEach((b) => { const lk = land[b]; if (lk >= 1) flash[b] = Math.max(flash[b] || 0, ev(t, t0 + 0.35 + 0.45, 0.05) * (1 - ev(t, t0 + 0.85, 0.2))); });
  });
  void stored;
  bitRow(L, cam, t, bitsAt(t, SH.save), { flash });
}
function buildCheck(L, cam, t) {
  cabinet(L, cam, 0, 0, false, ev(t, T.definitely - 0.1, 0.3) * 0.8);
  const bits = bitsAt(t, SH.check), t0 = T.check - 0.1;
  const hover = [-0.45, 1.32, 1.2], k = ev(t, SHOTS[SH.check] + 0.02, 0.4);
  keyCard(L, cam, hop([-1.9, 1.9, 1.6], hover, 0.2, easeOut(k)), ABS.key, true, { scale: back(k) });
  chips(L, cam, hover, ABS.bits, t, T.any - 0.15, 0.5);
  const reveal = t >= T.off - 0.05;
  bitRow(L, cam, t, bits, { red: reveal ? ABS.zero_bits : [], flash: Object.fromEntries(ABS.bits.map((b) => [b, ev(t, T.any + 0.35, 0.05) * (1 - ev(t, T.any + 0.4, 0.2))])) });
  stamp(L, cam, [hover[0] + 0.45, hover[1] + 0.2, hover[2] + 0.1], crossTex, K.red, K.redDeep, ev(t, T.definitely - 0.05, 0.3), 0.3);
}
function buildMaybe(L, cam, t) {
  const open = ease(ev(t, T.checks - 0.1, 0.45)), found = t >= T.disk6 + 0.25;
  cabinet(L, cam, open > 0.5 ? 1 : 0, open, found, found ? 0.9 : 0);
  const bits = bitsAt(t, SH.maybe), hover = [-0.45, 1.32, 1.2], k = ev(t, SHOTS[SH.maybe] + 0.02, 0.4);
  const go = ev(t, T.checks - 0.1, 0.5);
  const p = mix3(hop([-1.9, 1.9, 1.6], hover, 0.2, easeOut(k)), [CAB.p[0] - 0.55, 1.35, CAB_FRONT + 0.55], ease(go));
  keyCard(L, cam, p, PRES.key, true, { scale: back(k) * (1 - 0.25 * go), color: t >= T.maybe - 0.05 ? K.amber : undefined, side: t >= T.maybe - 0.05 ? K.amberDeep : undefined });
  chips(L, cam, hover, PRES.bits, t, SHOTS[SH.maybe] + 0.1, 0.4);
  bitRow(L, cam, t, bits, { flash: Object.fromEntries(PRES.bits.map((b) => [b, ev(t, T.all6, 0.05) * (1 - ev(t, T.all6 + 0.05, 0.2))])) });
  if (t >= T.maybe - 0.05 && go < 0.9) box(L, cam, [p[0], p[1] + 0.32, p[2] + 0.05], { w: 0.62, h: 0.2, depth: 0.04, tex: labelTex('maybe', K.amber, K.ink, 600, 190, 130), color: K.amber, side: K.amberDeep, scale: back(ev(t, T.maybe - 0.05, 0.3)), shadowK: 0 });
  stamp(L, cam, [CAB.p[0] + 0.55, 1.35, CAB_FRONT + 0.5], tickTex, K.green, K.greenDeep, ev(t, T.disk6 + 0.25, 0.3), 0.28);
}
// proof board: 10 x 10 tiles, each = 100 missing-key lookups
const BD = { c: [0, 1.25, 0], w: 3.2, h: 2.0 };
function buildProof(L, cam, t) {
  const up = back(ev(t, SHOTS[SH.proof] + 0.02, 0.45)); if (up <= 0.01) return;
  box(L, cam, BD.c, { w: BD.w, h: BD.h, depth: 0.06, color: K.surface, side: K.surface2, scale: up, shadowK: 0.5, gloss: 0.06, edge: 'rgba(59,130,246,0.45)' });
  const filt = back(ev(t, T.test - 0.05, 0.35));
  if (filt > 0) box(L, cam, [0.62, 1.93, 0.08], { w: 1.1, h: 0.28, depth: 0.04, tex: labelTex(`${fmt(MS.stored_keys)} keys · ${fmt(MS.bytes)} B`, K.blue, K.white, 1000, 220, 92), color: K.blue, side: K.blueDeep, scale: filt, shadowK: 0 });
  const g0 = T.ten - 0.05, sweep = ease(ev(t, T.nine - 0.1, (T.skipped) - (T.nine - 0.1)));
  const greenN = Math.floor(sweep * 99 + 1e-6);
  for (let n = 0; n < 100; n++) {
    const r = Math.floor(n / 10), c = n % 10, k = back(ev(t, g0 + (r + c) * 0.025, 0.3)); if (k <= 0) continue;
    const last = n === 99, partial = last && t >= T.skipped - 0.05;
    const green = n < greenN;
    box(L, cam, [-1.32 + c * 0.145, 1.82 - r * 0.145, 0.08], { w: 0.12, h: 0.12, depth: 0.05, color: partial ? K.amber : green ? K.green : '#22324F', side: partial ? K.amberDeep : green ? K.greenDeep : K.surface2, scale: k, shadowK: 0, gloss: 0.3, pts: rrectPts(0.12, 0.12, 0.025, 2), sortP: [0, 1.2, 0.1] });
  }
  const cap = back(ev(t, T.missing - 0.05, 0.3));
  if (cap > 0) box(L, cam, [-0.62, 0.4, 0.08], { w: 1.6, h: 0.22, depth: 0.03, tex: labelTex('each square = 100 lookups', K.surface, K.gray, 1500, 180, 100), color: K.surface, side: K.surface2, scale: cap, shadowK: 0 });
  const cnt = Math.round(sweep * MS.absent_said_no), ck = back(ev(t, T.nine - 0.1, 0.3));
  if (ck > 0) box(L, cam, [0.62, 1.35, 0.08], { w: 1.0, h: 0.36, depth: 0.05, tex: labelTex(`${fmt(cnt)} no`, K.green, K.ink, 900, 320, 150, 'JBM'), color: K.green, side: K.greenDeep, scale: ck, shadowK: 0 });
  const mk = back(ev(t, T.skipped - 0.05, 0.3));
  if (mk > 0) box(L, cam, [0.62, 0.88, 0.08], { w: 1.0, h: 0.26, depth: 0.05, tex: labelTex(`${MS.absent_false_maybe} maybe`, K.amber, K.ink, 900, 230, 130, 'JBM'), color: K.amber, side: K.amberDeep, scale: mk, shadowK: 0 });
}
// payoff: search box → tiny filter → slow disk
function buildPayoff(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.payoff] + 0.02, 0.4));
  const passAt = T.lookup - 0.5, pass = ev(t, passAt + 0.45, 0.5), found = t >= passAt + 1.0;
  cabinet(L, cam, pass > 0.5 ? 1 : 0, ease(ev(t, passAt + 0.7, 0.35)), found, found ? 0.8 : 0);
  box(L, cam, [-0.48, 1.62, 0.45], { w: 1.2, h: 0.31, depth: 0.08, tex: searchTex, color: K.white, side: K.gray, scale: a, shadowK: 0.35, yaw: 0.18 });
  box(L, cam, [-0.2, 0.7, 0.15], { w: 1.3, h: 0.52, depth: 0.3, tex: filterTex, color: K.surface, side: K.surface2, scale: a, shadowK: 0.5, yaw: 0.2, edge: 'rgba(59,130,246,0.6)' });
  const shots = [SHOTS[SH.payoff] + 0.35, T.ask - 0.2, T.tiny - 0.1, T.before - 0.25, passAt];
  shots.forEach((s0, n) => {
    const k = ev(t, s0, 0.45); if (k <= 0) return;
    const isPass = n === shots.length - 1;
    let p = hop([-0.45, 1.45, 0.5], [-0.2, 1.1, 0.3], 0.25, easeOut(k));
    if (isPass && k >= 1) p = hop([-0.2, 1.1, 0.3], [CAB.p[0] - 0.4, 1.2, CAB_FRONT + 0.3], 0.35, easeOut(pass));
    const done = isPass ? ev(t, passAt + 1.0, 0.3) : ev(t, s0 + 0.75, 0.25);
    if (done >= 1) return;
    box(L, cam, p, { w: 0.28, h: 0.16, depth: 0.1, color: isPass ? K.amber : K.blue, side: isPass ? K.amberDeep : K.blueDeep, scale: 1 - done, shadowK: 0, gloss: 0.4 });
    if (!isPass && k >= 1) stamp(L, cam, [p[0] + 0.2, p[1] + 0.17, p[2] + 0.05], crossTex, K.red, K.redDeep, ev(t, s0 + 0.45, 0.15) * (1 - done), 0.2);
  });
}

// ================================= cameras =================================
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k) });
const CAM = {
  hook0: { eye: [-0.05, 1.3, 3.45], at: [0.35, 1.05, -0.8] }, hook1: { eye: [0.1, 1.28, 3.2], at: [0.35, 1.05, -0.8] },
  filter: { eye: [-0.55, 2.3, 4.7], at: [0.15, 0.55, -0.35] },
  bits: { eye: [-0.75, 0.95, 4.55], at: [0.18, 0.42, 0.45] },
  save: { eye: [0.12, 1.55, 4.7], at: [0.12, 0.72, 0.2] },
  check: { eye: [0.12, 1.5, 4.6], at: [0.12, 0.72, 0.2] },
  maybe: { eye: [0.22, 1.6, 4.95], at: [0.22, 0.82, -0.2] },
  proof0: { eye: [0.0, 1.4, 4.7], at: [0.0, 1.22, 0.0] }, proof1: { eye: [0.05, 1.35, 4.5], at: [0.0, 1.2, 0.0] },
  pay0: { eye: [0.05, 1.65, 4.3], at: [0.13, 0.9, -0.45] }, pay1: { eye: [0.13, 1.6, 4.05], at: [0.13, 0.92, -0.45] },
};
const CAM_CY = 1250;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c, fov = [SH.bits, SH.save, SH.check, SH.maybe].includes(i) ? 50 : 44;
  if (i === SH.hook) c = mixCam(CAM.hook0, CAM.hook1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.filter) c = mixCam(CAM.hook1, CAM.filter, ease(ev(t, SHOTS[i], 0.9)));
  else if (i === SH.bits) c = mixCam(CAM.filter, CAM.bits, ease(ev(t, SHOTS[i], 0.8)));
  else if (i === SH.save) c = mixCam(CAM.bits, CAM.save, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.check) c = mixCam(CAM.save, CAM.check, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.maybe) c = mixCam(CAM.check, CAM.maybe, ease(ev(t, SHOTS[i], 0.8)));
  else if (i === SH.proof) c = mixCam(CAM.proof0, CAM.proof1, ease(ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i])));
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
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.filter) buildFilter(L, cam, t);
  else if (i === SH.bits) buildBits(L, cam, t);
  else if (i === SH.save) buildSave(L, cam, t);
  else if (i === SH.check) buildCheck(L, cam, t);
  else if (i === SH.maybe) buildMaybe(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else buildPayoff(L, cam, t);
  paint(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
function headlines(ctx, t) {
  if (t < SHOTS[SH.filter] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.filter] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4;
    const fit = (s, z) => Math.min(z, z * HEAD_MAXW / textW(ctx, s, z, 'IDXB'));
    text(ctx, 'NOT STORED.', HEAD_CX, 600, { size: fit('NOT STORED.', 108), font: 'IDXB', color: K.red, alpha: k });
    text(ctx, 'DISK UNTOUCHED.', HEAD_CX, 712, { size: fit('DISK UNTOUCHED.', 104), font: 'IDXB', alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('BLOOM FILTER', 620, 110, T.bloom - 0.06, { t1: SHOTS[SH.bits] - HEAD_OUT, color: K.blue });
  hl('A ROW OF BITS', 620, 106, VL('L3').t0 - 0.04, { t1: SHOTS[SH.save] - HEAD_OUT });
  hl('SAVE: FLIP 3 BITS', 620, 96, T.saving - 0.06, { t1: SHOTS[SH.check] - HEAD_OUT, color: K.blue });
  hl('ANY 0 = NO', 620, 120, T.any - 0.06, { t1: SHOTS[SH.maybe] - HEAD_OUT, color: K.red });
  hl('ALL 1 = MAYBE', 620, 110, T.all6 - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.amber });
  hl(`${fmt(MS.absent_said_no)} SKIPPED DISK`, 620, 96, T.nine - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.green });
  hl('FILTER FIRST', 612, 110, T.ask - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['The database said no', 'without opening a file.'] },
  { t0: T.how, lines: ['How?'] },
  { t0: VL('L2').t0, lines: ['Google’s Bigtable used', 'a Bloom filter.'] },
  { t0: VL('L3').t0, lines: ['It’s a short row', 'of bits in memory.'] },
  { t0: VL('L4').t0, lines: ['Saving a key hashes it,', 'and flips a few bits on.'] },
  { t0: VL('L5').t0, lines: ['To check a key: any', 'of its bits off?'] },
  { t0: T.definitely, lines: ['Definitely not stored.'] },
  { t0: VL('L6').t0, lines: ['All on? Only maybe,', 'so it checks the disk.'] },
  { t0: VL('L7').t0, lines: ['Our test: ten thousand', 'missing keys;'] },
  { t0: T.nine, lines: ['9,909 skipped the disk.'] },
  { t0: VL('L8').t0, lines: ['Building search?'] },
  { t0: VL('L8B').t0, lines: ['Ask a tiny filter', 'before the slow disk.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(0.0, 'blip', { lo: true }); add(1.55, 'hop'); add(2.05, 'reject');
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  add(T.bloom - 0.1, 'slide', { soft: true }); add(T.bits3 - 0.1, 'tick');
  SAVED.forEach((s, n) => { const t0 = SAVE_AT()[n]; add(t0, 'hop', { hi: n === 1 }); add(t0 + 0.8, 'pop'); add(t0 + 1.35, 'slot'); });
  add(T.any - 0.15, 'tap'); add(T.off - 0.05, 'reject'); add(T.definitely - 0.05, 'stamp');
  add(SHOTS[SH.maybe] + 0.1, 'tap'); add(T.maybe - 0.05, 'pop'); add(T.checks - 0.1, 'slide'); add(T.disk6 + 0.3, 'confirm');
  add(T.ten - 0.05, 'clack', { soft: true }); add(T.nine - 0.1, 'slide', { soft: true }); add(T.skipped - 0.05, 'pop');
  const passAt = T.lookup - 0.5;
  for (const s0 of [SHOTS[SH.payoff] + 0.35, T.ask - 0.2, T.tiny - 0.1, T.before - 0.25]) add(s0 + 0.45, 'tap');
  add(Math.max(passAt + 0.7, VL('L8B').t1 + 0.04), 'slide', { soft: true }); add(VL('L8B').t1 + 0.35, 'chime');   // kept off the tail of "lookup"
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
