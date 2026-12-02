// Tensorblue 30s english-29 · episode 01 — "Not the whole file." (how rsync sends only the changes after you insert one
// sentence: fingerprint the old copy's blocks, slide a window over the new file byte by byte with a rolling checksum,
// reuse matches, send only the rest — Tridgell & Mackerras, "The rsync algorithm", 1996)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// A toy sync bench: the receiver's OLD COPY on a back platform and YOUR NEW FILE in front, as the 9 real blocks (240-248)
// around the insertion; real fingerprints (weak checksums) fly forward as tags; a glass window slides over the new file,
// its readout ticking through real rolling-checksum values; matches turn green (reused), the block holding the new
// sentence (244, amber band) is the only file data that travels. Numbers from demo/out/rsync-test.json.
// Colours: Tensorblue palette + tensorblue.com's own amber-400 (new / changed data) and green-400 (matched / reused).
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

// ---- the real test ------------------------------------------------------------------------------------
const DEMO = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/rsync-test.json'), 'utf8'));
const RS = DEMO.rsync, BLK = DEMO.shown_blocks, ROLL = DEMO.rolling_from_insert_block;
if (BLK.length !== 9 || BLK[4].reused || BLK.filter((b) => b.reused).length !== 8 || !RS.rebuilt_identical || RS.total_bytes > 15000
  || RS.total_bytes < 14000 || DEMO.whole_file_bytes < 1e6 || ROLL.length < 20) throw new Error('demo result changed');
const kb = (n) => (n / 1000).toFixed(1).replace(/\.0$/, '');
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';      // the frame-zero candidate (A won the 160 px comparison; see notes)

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', amber: '#FFB900', amberDeep: '#B07F00', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E' };
const T = {
  sentence: VW('L1', 'sentence'), added: VW('L1', 'added'), why: VW('L1', 'why'), whole: VW('L1', 'whole'), sent1: VW('L1', 'sent'),
  y1996: VW('L2', '1996'), rsync: VW('L2', 'rsync'), solved: VW('L2', 'solved'),
  cut: VW('L3', 'cut'), blocks: VW('L3', 'blocks'), fingerprint: VW('L3', 'fingerprint'), each: VW('L3', 'each'),
  slide: VW('L4', 'slide'), window: VW('L4', 'window'), byte1: VW('L4', 'byte'), byte2: VW('L4', 'byte', 2),
  rolling: VW('L5', 'rolling'), checksum: VW('L5', 'checksum'), every: VW('L5', 'every'), instant: VW('L5', 'instant'),
  matches: VW('L6', 'matches'), reused: VW('L6', 'reused'), only6: VW('L6', 'only'), rest: VW('L6', 'rest'), sent6: VW('L6', 'sent'),
  test: VW('L7', 'test'), megabyte: VW('L7', 'megabyte'), newS: VW('L7', 'new'), fourteen: VW('L7', 'fourteen'), total: VW('L7', 'total'),
  building: VW('L8', 'building'), fingerprints: VW('L8B', 'fingerprints'), then: VW('L8B', 'then'), changes: VW('L8B', "what's"),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, intro: 1, prints: 2, slide: 3, rolling: 4, reuse: 5, proof: 6, payoff: 7, cta: 8 };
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
// a file block: pale page with text lines and its real block number; the changed block carries the amber new sentence
const blockTex = (idx, kind) => cached(`blk|${idx}|${kind}`, 400, 520, (g, w, h) => {
  g.fillStyle = kind === 'new' ? '#FFF6DC' : K.pale; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blueDeep; g.font = '76px JBM'; g.textAlign = 'center'; g.fillText(`#${idx}`, w / 2, 92);
  for (let r = 0; r < 7; r++) {
    const y = 150 + r * 50, amber = kind === 'new' && (r === 3 || r === 4);
    g.fillStyle = amber ? K.amber : 'rgba(3,6,16,0.22)'; rr(g, 40, y, amber ? w - 80 : (w - 80) * (0.55 + 0.4 * ((r * 37) % 10) / 10), amber ? 36 : 24, 12); g.fill();
  }
});
const tagTex = (hex, state) => cached(`tag|${hex}|${state}`, 520, 170, (g, w, h) => {
  g.fillStyle = state === 'match' ? K.green : K.surface; g.fillRect(0, 0, w, h);
  g.fillStyle = state === 'match' ? K.ink : K.pale; g.font = '96px JBM'; g.textAlign = 'center'; g.fillText(hex, w / 2, 120);
});
const readoutTex = (hex, match) => cached(`ro|${hex}|${match}`, 620, 200, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h); g.fillStyle = match ? K.green : K.white; g.font = '112px JBM'; g.textAlign = 'center'; g.fillText(hex, w / 2, 138);
});
const reuseTex = cached('reuse', 520, 170, (g, w, h) => { g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.fillStyle = K.ink; g.font = '100px IDXB'; g.textAlign = 'center'; g.fillText('reuse', w / 2, 120); });
const phoneScr = cached('phone', 520, 1020, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '52px IDXB'; g.textAlign = 'left'; g.fillText('notes.txt', 50, 120);
  for (let r = 0; r < 12; r++) { const y = 210 + r * 62, amber = r === 6; g.fillStyle = amber ? K.amber : 'rgba(216,227,245,0.28)'; rr(g, 50, y, amber ? w - 100 : (w - 100) * (0.5 + 0.45 * ((r * 29) % 10) / 10), 28, 14); g.fill(); }
});
const serverTex = cached('server', 700, 1100, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#E4ECF8'); gr.addColorStop(1, K.gray); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = K.ink; g.font = '104px IDXB'; g.textAlign = 'center'; g.fillText('SERVER', w / 2, 150); g.fillStyle = K.grayDark; g.font = '64px IDXB'; g.fillText('old copy', w / 2, 240);
  for (let r = 0; r < 5; r++) { g.fillStyle = 'rgba(3,6,16,0.12)'; rr(g, 80, 330 + r * 140, w - 160, 100, 20); g.fill(); }
});

// ================================= world helpers =================================
function paint(ctx, cam, L) { for (const d of L) if (d.base) d.f(ctx); const R = L.filter((d) => !d.base); R.sort((a, b) => project(cam, b.p).z - project(cam, a.p).z); for (const d of R) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, noFog } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, f: (ctx) => { if (shadowK > 0 && p[1] < 3) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.2));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.12, 3), depth, color, side, tex, texW: w, texH: h, gloss, alpha, edge, edgeW, noFog }); } });
}
// rows: index k = 0..8 is real block 240..248; block 4 (244) holds the inserted sentence
const BW = 0.34, BH = 0.44, GAP = 0.04;
const NEW_Z = 0.9, OLD_Z = -1.0, OLD_Y = 0.62;
const NX = (k) => -1.5 + k * (BW + GAP) + (k > 4 ? 0.08 : 0) + (k === 4 ? 0.04 : 0);   // later blocks pushed right by the insertion
const OX = (k) => -1.5 + k * (BW + GAP) + 0.04;
const NEW_P = (k) => [NX(k), BH / 2 + 0.02, NEW_Z], OLD_P = (k) => [OX(k), OLD_Y + BH / 2 + 0.02, OLD_Z];
function fileBlock(L, cam, p, k, o = {}) {
  const { kind = 'plain', scale = 1, state = '', yaw = 0, roll = 0, alpha = 1, glow = 0 } = o;
  const changed = kind === 'new';
  const side = state === 'match' ? K.greenDeep : changed ? K.amberDeep : K.gray;
  box(L, cam, p, { w: changed ? BW + 0.08 : BW, h: BH, depth: 0.12, tex: blockTex(BLK[k].index, changed ? 'new' : 'plain'), color: K.pale, side, scale, yaw, roll, alpha, shadowK: 0.35, gloss: 0.35,
    edge: state === 'match' ? 'rgba(5,223,114,0.95)' : changed ? 'rgba(255,185,0,0.95)' : null, edgeW: 3 });
  if (glow > 0.01) L.push({ p: [p[0], 0.01, p[2]], base: true, f: (ctx) => lightPool(ctx, cam, [p[0], 0.01, p[2] + 0.2], 0.6 * scale, changed ? '255,185,0' : '5,223,114', 0.25 * glow) });
}
function platform(L, cam, z, y, w, label, appear = 1) {
  if (appear <= 0.01) return;
  L.push({ p: [0, y / 2, z], base: true, f: (ctx) => extrude(ctx, cam, { p: [-0.02, y / 2, z], pts: rrectPts(w * appear, Math.max(0.04, y), 0.03, 2), depth: 0.7, color: K.surface, side: K.surface2, gloss: 0.06, edge: 'rgba(59,130,246,0.5)', edgeW: 2 }) });
  if (label) box(L, cam, [-1.32, y + 0.08, z + 0.42], { w: 0.95, h: 0.16, depth: 0.03, pitch: -1.1, tex: labelTex(label, K.surface, K.gray, 950, 160, 96), color: K.surface, side: K.surface2, scale: appear, shadowK: 0 });
}

// ================================= shots =================================
const HERO_A = [-0.42, 0.78, 2.25], HERO_B = [-0.02, 1.25, 0.95];
function buildHook(L, cam, t) {
  platform(L, cam, OLD_Z, OLD_Y, 3.6, 'OLD COPY');
  for (let k = 0; k < 9; k++) if (k !== 4) fileBlock(L, cam, OLD_P(k), k, { alpha: 0.9 });
  for (let k = 0; k < 9; k++) if (k !== 4) fileBlock(L, cam, NEW_P(k), k);
  // the hero: the changed block, lifted big toward the camera at frame 0, then flying into the old copy's slot
  const hero = HOOK_VARIANT === 'A' ? HERO_A : HERO_B;
  const fly = ease(ev(t, 0.55, 2.2)), p = hop(hero, OLD_P(4), 0.35, fly);
  const sc = lerp(HOOK_VARIANT === 'A' ? 2.1 : 1.7, 1, fly);
  fileBlock(L, cam, p, 4, { kind: 'new', scale: sc, yaw: HOOK_VARIANT === 'A' ? 0.35 * (1 - fly) : 0, roll: -0.08 * (1 - fly), glow: 1 - 0.5 * fly });
  if (fly >= 1) fileBlock(L, cam, OLD_P(4), 4, { kind: 'new' });
}
function rows(L, cam, t, o = {}) {           // both copies in their resting state (old copy still has the old block 244)
  const { matched = [], hideNew4 = false, oldNew4 = false, appear = 1, showOld = true } = o;
  if (showOld) {
    platform(L, cam, OLD_Z, OLD_Y, 3.6, 'OLD COPY', appear);
    for (let k = 0; k < 9; k++) fileBlock(L, cam, OLD_P(k), k, { kind: k === 4 && oldNew4 ? 'new' : 'plain', scale: appear });
  }
  for (let k = 0; k < 9; k++) if (!(k === 4 && hideNew4)) fileBlock(L, cam, NEW_P(k), k, { kind: k === 4 ? 'new' : 'plain', state: matched.includes(k) ? 'match' : '', scale: appear });
  L.push({ p: [0, 0.01, NEW_Z], base: true, f: () => {} });
}
function buildIntro(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.intro] + 0.02, 0.5));
  rows(L, cam, t, { appear: a });
  const tag = back(ev(t, T.rsync - 0.05, 0.35));
  if (tag > 0) box(L, cam, [0.0, 1.45, -0.4], { w: 1.4, h: 0.34, depth: 0.08, tex: labelTex('rsync · 1996', K.blue, K.white, 1000, 240, 140), color: K.blue, side: K.blueDeep, scale: tag, shadowK: 0.3 });
}
// fingerprint tags: pop above each old block, fly forward and hover above the same position in the new file
const TAG_Y = 0.98;
function tagPos(k, t) {
  const pop = ev(t, T.fingerprint - 0.1 + k * 0.05, 0.3), fly = ease(ev(t, T.each + 0.05 + k * 0.04, 0.55));
  const a = [OX(k), OLD_Y + BH + 0.28, OLD_Z], b = [NX(k), TAG_Y, NEW_Z];
  return { p: hop(a, b, 0.25, fly), pop };
}
function tags(L, cam, t, i, matched, flash = -1) {
  for (let k = 0; k < 9; k++) {
    let p, pop;
    if (i === SH.prints) ({ p, pop } = tagPos(k, t)); else { p = [NX(k), TAG_Y, NEW_Z]; pop = 1; }
    if (pop <= 0) continue;
    const m = matched.includes(k);
    box(L, cam, p, { w: 0.36, h: 0.12, depth: 0.04, tex: tagTex(BLK[k].weak.slice(0, 4), m ? 'match' : ''), color: m ? K.green : K.surface, side: m ? K.greenDeep : K.surface2, scale: back(pop) * (k === flash ? 1.2 : 1), shadowK: 0, gloss: 0.3 });
  }
}
function buildPrints(L, cam, t) {
  const cut = ease(ev(t, T.cut - 0.05, 0.4));
  platform(L, cam, OLD_Z, OLD_Y, 3.6, 'OLD COPY');
  for (let k = 0; k < 9; k++) { const p = OLD_P(k); fileBlock(L, cam, [p[0] + (k - 4) * 0.03 * cut, p[1] + 0.06 * cut * Math.sin(k), p[2]], k); }
  for (let k = 0; k < 9; k++) fileBlock(L, cam, NEW_P(k), k, { kind: k === 4 ? 'new' : 'plain' });
  tags(L, cam, t, SH.prints, []);
}
// the sliding window: block-sized glass frame over the new file; its position over time
function windowAt(t) {          // returns { x, k, steps } (k = block whose position it covers, steps = byte steps into block 244)
  const t0 = T.slide, jumps = [0, 1, 2, 3].map((k) => t0 + 0.15 + k * 0.42);
  let k = 0; for (let j = 0; j < 4; j++) if (t >= jumps[j]) k = j;
  if (t < jumps[3] + 0.42) return { x: NX(k), k, steps: 0, matchK: t >= jumps[k] + 0.12 ? k : -1 };
  const s0 = jumps[3] + 0.42, s1 = T.instant + 0.35, prog = clamp((t - s0) / (s1 - s0));
  if (prog < 1) { const steps = Math.floor(prog * (ROLL.length - 1)); return { x: NX(4) - 0.04 + prog * (NX(5) - NX(4)), k: 4, steps, matchK: -1 }; }
  return { x: NX(5), k: 5, steps: ROLL.length - 1, matchK: 5 };
}
function matchedAt(t, i) {
  if (i < SH.slide) return [];
  if (i >= SH.reuse) return [0, 1, 2, 3, 5, 6, 7, 8];
  const w = windowAt(t), m = [];
  for (let k = 0; k <= 3; k++) if (w.k > k || (w.k === k && w.matchK === k)) m.push(k);
  if (w.matchK === 5) m.push(5);
  return m;
}
function buildScan(L, cam, t, i) {
  const matched = matchedAt(t, i), w = windowAt(t);
  rows(L, cam, t, { matched, showOld: false });              // one idea: the scan happens on the new file
  tags(L, cam, t, i, matched, w.matchK);
  const wp = [w.x, BH / 2 + 0.02, NEW_Z + 0.16];
  box(L, cam, wp, { w: BW + 0.12, h: BH + 0.12, depth: 0.03, color: K.blue, side: K.blueDeep, alpha: 0.3, shadowK: 0, gloss: 0.6, edge: 'rgba(255,255,255,0.98)', edgeW: 6, sortP: [w.x, 0.3, NEW_Z + 0.45] });
  L.push({ p: [w.x, 0.01, NEW_Z], base: true, f: (ctx) => lightPool(ctx, cam, [w.x, 0.01, NEW_Z + 0.25], 0.45, '59,130,246', 0.3) });
  const hex = w.k === 4 ? ROLL[w.steps] : BLK[Math.min(8, w.k)].weak;
  const isMatch = w.matchK >= 0;
  box(L, cam, [w.x, TAG_Y + 0.26, NEW_Z + 0.14], { w: 0.52, h: 0.17, depth: 0.04, tex: readoutTex(hex, isMatch), color: K.ink, side: K.surface2, shadowK: 0, gloss: 0.15, edge: isMatch ? 'rgba(5,223,114,0.9)' : 'rgba(216,227,245,0.6)', edgeW: 2, sortP: [w.x, 0.6, NEW_Z + 0.5] });
  // rolling shot: one byte leaves the window on the left as one enters on the right, every step
  if (i === SH.rolling && w.k === 4) {
    const ph = (t * 9) % 1;
    box(L, cam, [w.x - (BW + 0.12) / 2 - 0.12 * ph, 0.26 + 0.12 * ph, NEW_Z + 0.24], { w: 0.09, h: 0.09, depth: 0.09, color: K.gray, side: K.grayDark, alpha: 1 - ph, shadowK: 0, edge: 'rgba(255,255,255,0.8)', edgeW: 2 });   // a byte leaves
    box(L, cam, [w.x + (BW + 0.12) / 2 + 0.12 * (1 - ph), 0.26 + 0.12 * (1 - ph), NEW_Z + 0.24], { w: 0.09, h: 0.09, depth: 0.09, color: K.blue, side: K.blueDeep, alpha: ph, shadowK: 0, edge: 'rgba(255,255,255,0.8)', edgeW: 2 });   // a byte enters
  }
}
function buildReuse(L, cam, t) {
  const fly = ease(ev(t, T.rest - 0.25, 0.8)), landed = fly >= 1;
  rows(L, cam, t, { matched: [0, 1, 2, 3, 5, 6, 7, 8], oldNew4: landed });     // the sender keeps its block 244; a copy travels
  for (let k = 0; k < 9; k++) if (k !== 4) { const r = back(ev(t, T.reused - 0.1 + Math.abs(k - 4) * 0.04, 0.3)); if (r > 0) box(L, cam, [NX(k), TAG_Y, NEW_Z], { w: 0.36, h: 0.12, depth: 0.04, tex: reuseTex, color: K.green, side: K.greenDeep, scale: r, shadowK: 0 }); }
  if (fly > 0 && !landed) fileBlock(L, cam, hop([NX(4), BH / 2 + 0.3, NEW_Z + 0.2], OLD_P(4), 0.6, fly), 4, { kind: 'new', scale: 1 + 0.7 * Math.sin(Math.PI * fly), glow: 1 });
}
// proof board: bars to scale (1 KB = 2.6/1000 units)
const BD = { c: [0, 1.25, 0], w: 3.2, h: 1.7 };
function buildProof(L, cam, t) {
  const up = back(ev(t, SHOTS[SH.proof] + 0.02, 0.45)); if (up <= 0.01) return;
  box(L, cam, BD.c, { w: BD.w, h: BD.h, depth: 0.06, color: K.surface, side: K.surface2, scale: up, shadowK: 0.5, gloss: 0.06, edge: 'rgba(59,130,246,0.45)' });
  const FULL = 2.7, x0 = -1.35, unit = FULL / DEMO.whole_file_bytes;
  const bar = (y, bytes, k, color, side, label, labColor) => {
    if (k <= 0.005) return;
    const w = Math.max(0.035, bytes * unit) * k;
    box(L, cam, [x0 + w / 2, y, 0.08], { w, h: 0.26, depth: 0.08, color, side, shadowK: 0, gloss: 0.35, pts: rrectPts(w, 0.26, Math.min(0.04, w / 2), 2), sortP: [0, y, 0.1] });
    box(L, cam, [x0 + 0.78, y + 0.3, 0.08], { w: 1.56, h: 0.25, depth: 0.03, tex: labelTex(label, K.surface, labColor, 1250, 200, 104), color: K.surface, side: K.surface2, scale: clamp(k * 3), shadowK: 0 });
  };
  bar(1.55, DEMO.whole_file_bytes, ease(ev(t, SHOTS[SH.proof] + 0.15, 0.7)), '#2A3A58', K.surface2, `whole file · ${Math.round(DEMO.whole_file_bytes / 1000).toLocaleString('en-US')} KB`, K.gray);   // starts at the cut: no empty board
  const rk = ease(ev(t, T.fourteen - 0.1, 0.35));
  bar(0.95, RS.total_bytes, rk, K.green, K.greenDeep, `rsync · ${kb(RS.total_bytes)} KB`, K.green);
  const big = back(ev(t, T.fourteen + 0.1, 0.35));
  if (big > 0) box(L, cam, [0.55, 0.95, 0.1], { w: 1.3, h: 0.36, depth: 0.05, tex: labelTex(`${kb(RS.total_bytes)} KB`, K.green, K.ink, 900, 260, 190, 'JBM'), color: K.green, side: K.greenDeep, scale: big, shadowK: 0 });
  const brk = back(ev(t, T.total - 0.05, 0.3));
  if (brk > 0) box(L, cam, [0.0, 0.58, 0.08], { w: 2.9, h: 0.17, depth: 0.03, tex: labelTex(`${kb(RS.signature_bytes)} KB fingerprints · ${kb(RS.literal_bytes)} KB new data · ${kb(RS.reference_bytes)} KB refs`, K.surface, K.pale, 2900, 170, 92), color: K.surface, side: K.surface2, scale: brk, shadowK: 0 });
}
// payoff: phone (new file) and server (old copy); fingerprints flow down, only the change flows up
const PHONE = [-0.85, 1.0, 0.75], SERVER = [0.95, 0, -1.2];
function buildPayoff(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.payoff] + 0.02, 0.45));
  L.push({ p: PHONE, f: (ctx) => { dropShadow(ctx, cam, [PHONE[0], 0, PHONE[2]], 0.5 * a, 0.3 * a, 0.6);
    extrude(ctx, cam, { p: PHONE, yaw: 0.25, pitch: -0.15, sx: a, sy: a, pts: rrectPts(0.75, 1.45, 0.11, 6), depth: 0.08, color: '#101B30', side: '#0A1222', tex: phoneScr, texW: 0.68, texH: 1.34, gloss: 0.14, edge: 'rgba(216,227,245,0.3)' }); } });
  L.push({ p: [SERVER[0], 1.0, SERVER[2]], f: (ctx) => { dropShadow(ctx, cam, [SERVER[0], 0, SERVER[2] + 0.2], 0.8 * a, 0.5 * a, 0.7);
    extrude(ctx, cam, { p: [SERVER[0], 1.0, SERVER[2]], sx: a, sy: a, pts: rrectPts(1.1, 2.0, 0.1, 4), depth: 0.9, color: '#E2EAF6', side: K.gray, tex: serverTex, texW: 1.1, texH: 1.75, gloss: 0.2, ambient: 0.6 }); } });
  for (let n = 0; n < 6; n++) {                                         // fingerprints first: server -> phone
    const k = ev(t, T.fingerprints - 0.15 + n * 0.12, 0.6); if (k <= 0 || k >= 1) continue;
    box(L, cam, hop([SERVER[0] - 0.3, 1.5, SERVER[2] + 0.5], [PHONE[0] + 0.3, 1.2 + n * 0.05, PHONE[2]], 0.4, easeOut(k)), { w: 0.44, h: 0.15, depth: 0.05, tex: tagTex(BLK[n + 1].weak.slice(0, 4), ''), color: K.surface, side: K.surface2, shadowK: 0 });
  }
  const up = ev(t, T.changes - 0.25, 0.75);                             // then only the change: phone -> server
  if (up > 0 && up < 1) fileBlock(L, cam, hop([PHONE[0] + 0.2, 1.2, PHONE[2] + 0.1], [SERVER[0] - 0.2, 1.3, SERVER[2] + 0.5], 0.5, easeOut(up)), 4, { kind: 'new', scale: 0.8 });
  if (up >= 1) L.push({ p: [SERVER[0], 0.01, SERVER[2]], base: true, f: (ctx) => lightPool(ctx, cam, [SERVER[0], 0.01, SERVER[2] + 0.7], 1.0, '5,223,114', 0.25 * (1 - ev(t, T.changes + 1.2, 0.6))) });
}

// ================================= cameras =================================
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k) });
const CAM = {
  hookA0: { eye: [-1.6, 0.75, 4.3], at: [0.25, 0.65, -0.6] }, hookA1: { eye: [-1.2, 1.05, 4.6], at: [0.2, 0.55, -0.7] },
  hookB0: { eye: [0.0, 2.6, 4.9], at: [0.0, 0.7, -0.3] }, hookB1: { eye: [0.0, 2.5, 5.0], at: [0.0, 0.6, -0.4] },
  intro: { eye: [0.08, 1.85, 4.6], at: [0.08, 0.62, -0.15] },
  prints: { eye: [0.08, 1.7, 4.5], at: [0.08, 0.7, -0.05] },
  slide: { eye: [-0.85, 1.15, 3.6], at: [-0.85, 0.6, 0.6] },
  rolling: { eye: [0.15, 1.05, 2.85], at: [0.15, 0.62, 0.7] },
  reuse: { eye: [0.0, 1.8, 5.2], at: [0.0, 0.64, -0.15] },
  proof0: { eye: [0.0, 1.4, 4.6], at: [0.0, 1.2, 0.0] }, proof1: { eye: [0.05, 1.35, 4.4], at: [0.0, 1.18, 0.0] },
  pay0: { eye: [0.05, 1.6, 4.6], at: [0.05, 0.95, -0.3] }, pay1: { eye: [0.1, 1.55, 4.35], at: [0.08, 0.95, -0.3] },
};
const CAM_CY = 1250;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c, fov = [SH.intro, SH.prints, SH.reuse].includes(wShot(t)) ? 52 : 46;
  const h0 = HOOK_VARIANT === 'A' ? CAM.hookA0 : CAM.hookB0, h1 = HOOK_VARIANT === 'A' ? CAM.hookA1 : CAM.hookB1;
  if (i === SH.hook) c = mixCam(h0, h1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.intro) c = mixCam(h1, CAM.intro, ease(ev(t, SHOTS[i], 0.9)));
  else if (i === SH.prints) c = mixCam(CAM.intro, CAM.prints, ease(ev(t, SHOTS[i], 0.7)));
  else if (i === SH.slide) {                                            // pans with the window: #240 at the start, #244 by the end
    c = mixCam(CAM.prints, CAM.slide, ease(ev(t, SHOTS[i], 0.7)));
    const dx = 0.78 * ease(ev(t, T.slide, SHOTS[i + 1] - T.slide));
    c = { eye: [c.eye[0] + dx, c.eye[1], c.eye[2]], at: [c.at[0] + dx, c.at[1], c.at[2]] };
  }
  else if (i === SH.rolling) { const se = { eye: [CAM.slide.eye[0] + 0.78, CAM.slide.eye[1], CAM.slide.eye[2]], at: [CAM.slide.at[0] + 0.78, CAM.slide.at[1], CAM.slide.at[2]] }; c = mixCam(se, CAM.rolling, ease(ev(t, SHOTS[i], 0.6))); }   // continues from the panned slide camera
  else if (i === SH.reuse) c = mixCam(CAM.rolling, CAM.reuse, ease(ev(t, SHOTS[i], 0.8)));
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
  else if (i === SH.intro) buildIntro(L, cam, t);
  else if (i === SH.prints) buildPrints(L, cam, t);
  else if (i <= SH.rolling) buildScan(L, cam, t, i);
  else if (i === SH.reuse) buildReuse(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else buildPayoff(L, cam, t);
  paint(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;                                    // frame-zero hook: very large, ends by x 900 (right-side controls)
function headlines(ctx, t) {
  if (t < SHOTS[SH.intro] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.intro] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit('NOT THE', 170), fit('WHOLE FILE.', 170));
    text(ctx, 'NOT THE', HEAD_CX, 625, { size: z, font: 'IDXB', alpha: k });
    text(ctx, 'WHOLE FILE.', HEAD_CX, 625 + z * 1.02, { size: z, font: 'IDXB', alpha: k });   // white: amber is reserved for the one changed block
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('RSYNC, 1996', 620, 116, T.y1996 - 0.06, { t1: SHOTS[SH.prints] - HEAD_OUT, color: K.blue });
  hl('FINGERPRINT EACH BLOCK', 620, 88, T.fingerprint - 0.06, { t1: SHOTS[SH.slide] - HEAD_OUT });
  hl('SLIDE BYTE BY BYTE', 620, 100, T.slide - 0.04, { t1: SHOTS[SH.rolling] - HEAD_OUT });
  hl('ROLLING CHECKSUM', 620, 100, T.rolling - 0.06, { t1: SHOTS[SH.reuse] - HEAD_OUT, color: K.blue });
  hl('REUSE · SEND THE REST', 620, 92, T.matches - 0.04, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.green });
  hl(`${kb(RS.total_bytes)} KB, NOT 1 MB`, 620, 104, T.fourteen - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.green });
  hl('FINGERPRINTS FIRST', 612, 100, T.fingerprints - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['One sentence added.'] },
  { t0: T.why, lines: ['Why wasn’t the', 'whole file sent?'] },
  { t0: VL('L2').t0, lines: ['In 1996, rsync solved it.'] },
  { t0: VL('L3').t0, lines: ['Cut the old copy into', 'blocks, and fingerprint each.'] },
  { t0: VL('L4').t0, lines: ['Slide a window over the', 'new file, byte by byte.'] },
  { t0: VL('L5').t0, lines: ['A rolling checksum', 'makes every step instant.'] },
  { t0: VL('L6').t0, lines: ['Matches are reused;', 'only the rest is sent.'] },
  { t0: VL('L7').t0, lines: ['Our test: one megabyte,', 'one new sentence.'] },
  { t0: T.fourteen, lines: ['Fourteen kilobytes in total.'] },
  { t0: VL('L8').t0, lines: ['Building sync?'] },
  { t0: VL('L8B').t0, lines: ['Fingerprints first,', 'then only what’s new.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(0.0, 'blip', { hi: true }); add(0.55, 'hop', { hi: true }); add(2.75, 'slot');
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  add(T.rsync - 0.05, 'pop');
  add(T.cut - 0.05, 'stamp'); for (let k = 0; k < 9; k += 2) add(T.fingerprint - 0.1 + k * 0.05, 'tap'); add(T.each + 0.05, 'slide', { soft: true });
  [0, 1, 2, 3].forEach((k) => add(T.slide + 0.15 + k * 0.42 + 0.12, 'clack', { soft: true }));
  for (let s = 0; s < 10; s++) add(T.slide + 1.83 + s * ((T.instant + 0.35 - T.slide - 1.83) / 10), 'tick');
  add(T.instant + 0.4, 'confirm');
  add(T.reused - 0.1, 'pop'); add(T.rest - 0.25, 'hop'); add(T.rest + 0.55, 'slot');
  add(T.megabyte - 0.1, 'slide', { soft: true }); add(T.fourteen + 0.1, 'pop');
  add(T.fingerprints - 0.15, 'slide', { soft: true }); add(T.changes - 0.25, 'hop', { hi: true });
  add(VL('L8B').t1 + 0.08, 'chime');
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
