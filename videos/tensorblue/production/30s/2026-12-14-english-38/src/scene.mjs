// Tensorblue 30s english-38 · episode 01 — "Shrink it. Keep the tower." (seam carving, Avidan & Shamir, SIGGRAPH 2007:
// score every pixel with an energy function, find the cheapest 8-connected top-to-bottom path (a seam) with dynamic
// programming, remove it, repeat. Plain scaling squeezes everything; carving removes sky and sea and keeps the lighthouse.)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every picture, seam and number on screen comes from our own test (demo/seam.mjs, demo/out/seam-test.json).
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, hop, frame } from './toy3d.mjs';
import { W0, H as IH, makeImage, energy, carve, scaleWidth, widthInRow } from './demo/seam.mjs';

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
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/seam-test.json'), 'utf8'));
const NSEAM = TEST.seamsRemoved;
const IMG = makeImage();
const { steps: STEPS, seams: SEAMS } = carve(IMG, NSEAM);
const SCALED = scaleWidth(IMG, W0 - NSEAM);
const sha = (u8) => createHash('sha256').update(u8).digest('hex');
if (W0 !== 80 || IH !== 60 || NSEAM !== 32 || TEST.widthAfter !== 48 || TEST.narrowerPercent !== 40) throw new Error('test changed (narration: thirty-two seams, forty percent)');
if (sha(STEPS[NSEAM].rgb) !== TEST.sha256.seamCarved || sha(SCALED.rgb) !== TEST.sha256.plainScaled || sha(IMG.rgb) !== TEST.sha256.original) throw new Error('pictures differ from the test');
if (TEST.widths.original.lighthouse !== 8 || TEST.widths.seamCarved.lighthouse !== 8 || TEST.widths.plainScaled.lighthouse !== 5) throw new Error('widths changed (narration: still eight, scaling left five)');
if (TEST.removedPixelsByLabel.lighthouse !== 0 || TEST.removedPixelsByLabel.boat !== 0) throw new Error('a seam touched the lighthouse or the boat');
if (Math.round(TEST.energy.skyMean) !== 7 || Math.round(TEST.energy.towerMax) !== 682) throw new Error('energy numbers changed');
if (SEAMS[0].path.join() !== TEST.firstSeam.path.join()) throw new Error('first seam differs');
const ROW_TOWER = TEST.rows.tower;
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  amber: '#FFB900', amberDeep: '#A77A06', slab: '#0C1834', frame: '#1A2A4A', frameSide: '#101C33' };
const T = {
  shrink: VW('L1', 'shrink'), photo: VW('L1', 'photo'), keep: VW('L1', 'keep'), lighthouse1: VW('L1', 'lighthouse'),
  normal: VW('L2', 'normal'), squeezes: VW('L2', 'squeezes'), everything: VW('L2', 'everything'), thin: VW('L2', 'thin'),
  twenty: VW('L3', 'twenty'), paper: VW('L3', 'paper'), cut3: VW('L3', 'cut'), seam3: VW('L3', 'seam'), carving: VW('L3', 'carving'),
  score: VW('L4', 'score'), pixel: VW('L4', 'pixel'), flat: VW('L4', 'flat'), cheap: VW('L4', 'cheap'), edges: VW('L4', 'edges'), costly: VW('L4', 'costly'),
  cheapest: VW('L5', 'cheapest'), top: VW('L5', 'top'), bottom: VW('L5', 'bottom'), is5: VW('L5', 'is'), seam5: VW('L5', 'seam'),
  remove: VW('L6', 'remove'), repeat: VW('L6', 'repeat'), thirty: VW('L6', 'thirty-two'), seams6: VW('L6', 'seams'), forty: VW('L6', 'forty'), narrower: VW('L6', 'narrower'),
  lighthouse7: VW('L7', 'lighthouse'), still: VW('L7', 'still'), eight: VW('L7', 'eight'), wide: VW('L7', 'wide'), scaling: VW('L7', 'scaling'), five: VW('L7', 'five'),
  cut8: VW('L8', 'cut'), nobody: VW('L8', 'nobody'), miss: VW('L8', 'miss'), magick: VW('L8', 'imagemagick'), liquid: VW('L8', 'liquid'), rescale: VW('L8', 'rescale'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, squeeze: 1, paper: 2, energy: 3, seam: 4, carve: 5, compare: 6, pay: 7, cta: 8 };
const WIPES = [SHOTS[SH.squeeze], SHOTS[SH.pay]];                         // squeeze → … → compare is one continuous stage
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.pay);

// ---- the carving timeline ----
const FLIP_IN = T.score - 0.04, FLIP_D = 0.5;                             // photo → energy map
const LIGHT0 = T.cheapest - 0.04, LIGHT1 = T.bottom + 0.2;                // the cheapest path lights up row by row
const FLIP_OUT = T.is5 - 0.16, FLIP_OUT_D = 0.3;                           // back to the photo, seam still lit
const POP = T.seam5 - 0.04;                                               // seam pixels pop out of the photo
const AWAY = T.remove - 0.04, AWAY_D = 0.45, CLOSE0 = T.remove + 0.2, CLOSE_D = 0.3;   // removed; the gap closes
const REP0 = T.repeat + 0.08, REP1 = T.seams6 - 0.02;                     // seams 2..32, one after another
const SEAM_DT = (REP1 - REP0) / (NSEAM - 1);
// carving state at time t (stage shots): k = seams removed so far, lit = rows of seam k highlighted,
// hole = the picture is split open along seam 0 (from "seam" until the gap has closed after "remove")
function carveState(t) {
  if (t < POP) return { k: 0, lit: t >= LIGHT0 ? Math.round(IH * ev(t, LIGHT0, LIGHT1 - LIGHT0)) : 0, hole: false };
  if (t < CLOSE0 + CLOSE_D) return { k: 0, lit: IH, hole: true };
  if (t < REP0) return { k: 1, lit: 0, hole: false };
  const m = (t - REP0) / SEAM_DT, j = Math.floor(m);
  if (j >= NSEAM - 1) return { k: NSEAM, lit: 0, hole: false };
  return { k: 1 + j, lit: m - j < 0.6 ? IH : 0, hole: false };
}
if (carveState(T.thirty + 0.6).k !== NSEAM || carveState(REP0 - 0.01).k !== 1) throw new Error('carve timeline');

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
// picture textures are many and big: keep at most 40 (frames are drawn in order, so rebuilding is cheap)
const PICC = new Map(), PXT = 10;
function picCached(key, w, draw) {
  if (PICC.has(key)) return PICC.get(key);
  if (PICC.size >= 40) PICC.delete(PICC.keys().next().value);
  const cv = createCanvas(Math.max(1, Math.round(w)), IH * PXT), g = cv.getContext('2d'); draw(g); PICC.set(key, cv); return cv;
}
const hexRgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const RAMP = [[0, hexRgb(K.ink)], [0.35, hexRgb('#3A2A08')], [0.6, hexRgb(K.amberDeep)], [0.82, hexRgb(K.amber)], [1, hexRgb('#FFF4D6')]];
function heat(v) {
  const x = clamp(Math.sqrt(v / 420));
  for (let i = 1; i < RAMP.length; i++) if (x <= RAMP[i][0]) { const [a, ca] = RAMP[i - 1], [b, cb] = RAMP[i], u = (x - a) / (b - a); return ca.map((c, j) => Math.round(c + (cb[j] - c) * u)); }
  return RAMP[RAMP.length - 1][1];
}
const ENERGY = new Map();
const energyOf = (k) => { if (!ENERGY.has(k)) ENERGY.set(k, energy(STEPS[k])); return ENERGY.get(k); };
const BLUE = hexRgb(K.blue);
// picture after k seams; mode 'photo' | 'energy'; lit = rows of seam k drawn blue (the next seam to go)
function picTex(k, mode = 'photo', lit = 0) {
  const img = STEPS[k], seam = SEAMS[k]?.path;
  return picCached(`${k}|${mode}|${lit}`, img.w * PXT, (g) => {
    const e = mode === 'energy' ? energyOf(k) : null;
    for (let y = 0; y < IH; y++) for (let x = 0; x < img.w; x++) {
      const i = y * img.w + x; let c = e ? heat(e[i]) : [img.rgb[i * 3], img.rgb[i * 3 + 1], img.rgb[i * 3 + 2]];
      if (seam && x === seam[y] && y < lit) c = BLUE;
      g.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; g.fillRect(x * PXT, y * PXT, PXT + 1, PXT);
    }
  });
}
// plain scaling to width wc (nearest neighbour), for the squeeze
const SCALEC = new Map();
function scaledTex(wc) {
  wc = Math.round(wc);
  if (!SCALEC.has(wc)) SCALEC.set(wc, scaleWidth(IMG, wc));
  const img = SCALEC.get(wc);
  return picCached(`sc|${wc}`, wc * PXT, (g) => {
    for (let y = 0; y < IH; y++) for (let x = 0; x < wc; x++) { const i = y * wc + x; g.fillStyle = `rgb(${img.rgb[i * 3]},${img.rgb[i * 3 + 1]},${img.rgb[i * 3 + 2]})`; g.fillRect(x * PXT, y * PXT, PXT + 1, PXT); }
  });
}
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
const crossTex = cached('cross', 300, 300, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.strokeStyle = K.white; g.lineWidth = 40; g.lineCap = 'round';
  g.beginPath(); g.moveTo(85, 85); g.lineTo(215, 215); g.moveTo(215, 85); g.lineTo(85, 215); g.stroke();
});
const tagTex = (l1, l2, col) => cached(`tag|${l1}|${l2}`, 640, 250, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.pale; g.font = '60px InterSB'; g.fillText(l1, w / 2, 86);
  g.fillStyle = col; g.font = '104px IDXB'; g.fillText(l2, w / 2, 206);
});
// the paper: our own title-page card (no publisher layout imitated)
const PAPER_TW = 860, PAPER_TH = 1120;
const paperTex = cached('paper', PAPER_TW, PAPER_TH, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.blue; g.font = '50px IDB'; g.fillText('SIGGRAPH 2007', w / 2, 120);
  g.fillStyle = K.ink; g.font = '92px IDXB';
  ['Seam Carving', 'for Content-Aware', 'Image Resizing'].forEach((s, i) => g.fillText(s, w / 2, 280 + i * 104));
  g.fillStyle = '#4E5868'; g.font = '50px InterSB'; g.fillText('Shai Avidan · Ariel Shamir', w / 2, 620);
  g.fillStyle = '#C9D3E3';
  for (let i = 0; i < 6; i++) { rr(g, 90, 720 + i * 58, i === 5 ? 420 : w - 180, 24, 12); g.fill(); }
});
// payoff: ImageMagick's documented example (verbatim) and its one-line description
const DOC_TW = 1000, DOC_TH = 560;
const docTex = cached('doc', DOC_TW, DOC_TH, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '48px InterSB'; g.fillText('ImageMagick docs', 56, 90);
  g.fillStyle = K.ink; rr(g, 40, 130, w - 80, 270, 26); g.fill();
  g.font = '50px JBM'; g.fillStyle = K.pale; g.fillText('$ magick beach.jpg', 80, 210);
  g.fillStyle = K.blue; g.fillText('  -liquid-rescale 75x100%', 80, 280);
  g.fillStyle = K.pale; g.fillText('  narrower.jpg', 80, 350);
  g.fillStyle = K.pale; g.font = '50px InterSB'; g.fillText('“Rescale the image with', 56, 470); g.fillText('seam carving.”', 56, 530);
});

// ================================= world helpers =================================
function paintList(ctx, cam, L) { L.sort((a, b) => (a.layer || 0) - (b.layer || 0) || project(cam, b.p).z - project(cam, a.p).z); for (const d of L) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0, shadowY, ccw } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * Math.max(w * Math.abs(Math.cos(roll)), h * Math.abs(Math.sin(roll))) * scale * sx, 0.16 * scale + 0.04, shadowK * alpha * Math.max(0, 1 - (shadowY ?? p[1]) / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW, ccw }); } });
}
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const refCam = (c) => camera(c.eye, c.at, 46, CX, c.cy);
const chip = (L, cam, p, ok, s, k, o = {}) => box(L, cam, p, { w: s, h: s, depth: 0.05, tex: ok ? tickTex : crossTex, color: ok ? K.green : K.red, side: ok ? K.greenDeep : K.redDeep,
  scale: k, shadowK: 0, layer: o.layer ?? 6, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0 });
const pulse = (t, t0, d = 0.6) => Math.sin(Math.PI * ev(t, t0, d));
const glowEdge = (k, rgb = '255,255,255') => (k > 0.04 ? `rgba(${rgb},${k.toFixed(3)})` : null);

// ---- the objects ----
// the picture tile: one image pixel = PX world units, standing on a plinth (front face +z)
const HOOK_LIFT = 0.05, HOOK_GAP = 0.16, SEAM_LIFT = 0.07, SEAM_GAP = 0.12;
const PX = 0.02, TILE_H = IH * PX, TILE_D = 0.09, PLINTH_H = 0.08, TILE_Y = PLINTH_H + TILE_H / 2;
const tileX = (o) => frame({ p: [o.x ?? 0, TILE_Y, o.z ?? 0], yaw: o.yaw || 0 });
// local position of image pixel (x, y) on a tile `cols` wide, lifted `lift` off the front face
const pixLocal = (cols, x, y, lift = 0) => [(x + 0.5 - cols / 2) * PX, (IH / 2 - y - 0.5) * PX, TILE_D / 2 + lift];
function tile(L, cam, o) {
  const cols = o.cols, w = cols * PX, p = [o.x ?? 0, TILE_Y, o.z ?? 0];
  box(L, cam, p, { w, h: TILE_H, depth: TILE_D, tex: o.tex, color: K.ink, side: K.frame, yaw: o.yaw || 0, shadowK: 0, gloss: 0.12, layer: o.layer ?? 2, edge: o.edge, edgeW: o.edgeW,
    pts: rrectPts(w, TILE_H, 0.012, 2), scale: o.scale ?? 1, alpha: o.alpha ?? 1 });
  if (o.plinth !== false) plinth(L, cam, p, w, o);
}
function plinth(L, cam, p, w, o = {}) {
  box(L, cam, [p[0], PLINTH_H / 2, p[2]], { w: Math.max(w + 0.16, 0.5), h: PLINTH_H, depth: 0.5, color: K.slab, side: K.surface2, pitch: Math.PI / 2, shadowK: 0.5, gloss: 0.1, layer: 1,
    pts: rrectPts(Math.max(w + 0.16, 0.5), 0.5, 0.04, 3), scale: o.scale ?? 1, alpha: o.alpha ?? 1, sortP: [p[0], 0, p[2] + 0.3] });
}
// the picture split along seam k: two stair-edged halves (counter-clockwise outlines in full-tile coordinates,
// so the one texture lines up on both); the seam's own pixels belong to neither half
function simplify(P) {
  const Q = [];
  for (const q of P) if (!Q.length || Math.hypot(q[0] - Q[Q.length - 1][0], q[1] - Q[Q.length - 1][1]) > 1e-9) Q.push(q);
  if (Math.hypot(Q[0][0] - Q[Q.length - 1][0], Q[0][1] - Q[Q.length - 1][1]) < 1e-9) Q.pop();
  return Q.filter((q, i) => { const a = Q[(i + Q.length - 1) % Q.length], b = Q[(i + 1) % Q.length]; return Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) > 1e-12; });
}
const HALVES = new Map();
function seamHalves(k) {
  if (HALVES.has(k)) return HALVES.get(k);
  const path = SEAMS[k].path, cols = STEPS[k].w, u = (x) => (x - cols / 2) * PX, v = (y) => (IH / 2 - y) * PX;
  const Lp = [[u(0), v(0)], [u(0), v(IH)]];
  for (let y = IH - 1; y >= 0; y--) { Lp.push([u(path[y]), v(y + 1)]); Lp.push([u(path[y]), v(y)]); }
  const Rp = [];
  for (let y = 0; y < IH; y++) { Rp.push([u(path[y] + 1), v(y)]); Rp.push([u(path[y] + 1), v(y + 1)]); }
  Rp.push([u(cols), v(IH)]); Rp.push([u(cols), v(0)]);
  const r = { left: simplify(Lp), right: simplify(Rp), cols }; HALVES.set(k, r); return r;
}
// gap: distance between the halves; close: 0..1, the right half slides one pixel left (the seam's column is gone)
function splitTile(L, cam, o) {
  const hv = seamHalves(o.k), w = hv.cols * PX, x = o.x ?? 0, z = o.z ?? 0, tex = picTex(o.k);
  const common = { w, h: TILE_H, depth: TILE_D, tex, texW: w, texH: TILE_H, color: K.ink, side: K.frame, shadowK: 0, gloss: 0.12, layer: 2, ccw: true };
  box(L, cam, [x - o.gap / 2, TILE_Y, z], { ...common, pts: hv.left, sortP: [x - o.gap / 2 - w / 4, TILE_Y, z] });
  box(L, cam, [x + o.gap / 2 - PX * (o.close || 0), TILE_Y, z], { ...common, pts: hv.right, sortP: [x + o.gap / 2 + w / 4, TILE_Y, z] });
  plinth(L, cam, [x, TILE_Y, z], w);
}
// the lifted seam: 60 pixel cubes, one per row
function seamCubes(L, cam, o) {
  const X = tileX(o), path = SEAMS[o.k].path, cols = STEPS[o.k].w, s = PX * 0.94;
  for (let y = 0; y < IH; y++) {
    const ky = o.liftAt ? o.liftAt(y) : 1; if (ky <= 0.001) continue;
    const away = o.awayAt ? o.awayAt(y) : 0; if (away >= 1) continue;
    let p = X(pixLocal(cols, path[y], y, (o.lift ?? 0.1) * ky + s / 2));
    if (away > 0) p = hop(p, [p[0] + 0.06 + 0.004 * (y - 30), PLINTH_H + 0.02, p[2] + 0.34], 0.08, easeIn(away));   // removed pixels drop off the front
    box(L, cam, p, { w: s, h: s, depth: s, color: K.blue, side: K.blueDeep, yaw: o.yaw || 0, shadowK: 0, gloss: 0.35, layer: 4, scale: (1 - easeIn(away)) * Math.min(1, 0.4 + 0.6 * ky),
      pts: rrectPts(s, s, s * 0.12, 1), edge: o.glow ? glowEdge(o.glow, '216,227,245') : null, edgeW: 2 });
  }
}
// image column range of a label in a row (for placing the width tags)
function colsOf(img, label, y) { const xs = []; for (let x = 0; x < img.w; x++) if (img.lab[y * img.w + x] === label) xs.push(x); return [Math.min(...xs), Math.max(...xs) + 1]; }
const TOWER_O = colsOf(IMG, 2, ROW_TOWER), TOWER_C = colsOf(STEPS[NSEAM], 2, ROW_TOWER), TOWER_S = colsOf(SCALED, 2, ROW_TOWER);
if (TOWER_C[1] - TOWER_C[0] !== 8 || TOWER_S[1] - TOWER_S[0] !== 5 || widthInRow(SCALED, 2, ROW_TOWER) !== 5) throw new Error('tower columns');
const TAG_W = 0.7, TAG_H = TAG_W * 250 / 640;
const TAG2_W = 0.9, TAG2_H = TAG2_W * 250 / 640;
function towerTag(L, cam, o, cols, range, l1, l2, col, k, edgeK) {
  if (k <= 0.01) return;
  const X = tileX(o), xm = (range[0] + range[1]) / 2, lim = Math.max(0, (cols * PX - TAG2_W) / 2);
  const p = X([clamp((xm - cols / 2) * PX, -lim, lim), TILE_H / 2 + TAG2_H / 2 + 0.07, 0.06]);
  box(L, cam, p, { w: TAG2_W, h: TAG2_H, depth: 0.04, tex: tagTex(l1, l2, col), color: K.navy, side: K.surface2, yaw: o.yaw || 0, scale: k, shadowK: 0, gloss: 0.2, layer: 6,
    edge: glowEdge(edgeK, col === K.green ? '5,223,114' : '251,44,54'), edgeW: 6 });
}

// ================================= shots =================================
// 0 hook (frame 0 = the thumbnail). A: the photo with its first seam lifting out as pixel cubes (the cut, close up).
// B: the result side by side: plain scaling (thin tower, ✗) behind, seam carving (tower kept, ✓) in front.
const CARVED_P = { x: -0.46, z: 0.3 }, SCALED_P = { x: 0.52, z: -0.62 };
function buildHook(L, cam, t) {
  if (HOOK_VARIANT === 'B') {
    tile(L, cam, { ...SCALED_P, cols: W0 - NSEAM, tex: scaledTex(W0 - NSEAM) });
    tile(L, cam, { ...CARVED_P, cols: W0 - NSEAM, tex: picTex(NSEAM) });
    towerTag(L, cam, SCALED_P, W0 - NSEAM, TOWER_S, 'scaled', '5 px', K.red, 1, 0.8);
    towerTag(L, cam, CARVED_P, W0 - NSEAM, TOWER_C, 'carved', '8 px', K.green, 1, 0.8);
    return;
  }
  const o = { x: 0, z: 0, k: 0 };
  splitTile(L, cam, { ...o, gap: HOOK_GAP + 0.03 * ease(ev(t, 0, 1.6)) });
  seamCubes(L, cam, { ...o, lift: HOOK_LIFT, glow: 0.75 + 0.25 * pulse(t, T.shrink - 0.05, 0.6) });
  if (t > T.lighthouse1 - 0.1) chip(L, cam, tileX(o)(pixLocal(W0, (TOWER_O[0] + TOWER_O[1]) / 2 - 0.5, 4, 0.12)), true, 0.16, back(ev(t, T.lighthouse1 - 0.06, 0.3)), { layer: 7 });
}
// 1-6: one continuous stage
const JAW = { w: 0.16, h: 0.74, d: 0.36 };
function buildStage(L, cam, t, i) {
  // squeeze: plain scaling 80 → 48 columns between two jaws; released at the paper shot
  if (i <= SH.paper) {
    const sq = ev(t, T.squeezes - 0.05, T.thin - T.squeezes + 0.1), rel = i === SH.paper ? ev(t, SHOTS[SH.paper], 0.45) : 0;
    const cols = rel > 0 ? lerp(W0 - NSEAM, W0, back(rel)) : lerp(W0, W0 - NSEAM, ease(sq));
    const red = pulse(t, T.thin - 0.05, 0.9);
    tile(L, cam, { cols, tex: rel >= 1 ? picTex(0) : scaledTex(clamp(cols, W0 - NSEAM, W0)), edge: rel > 0 ? null : glowEdge(red, '251,44,54'), edgeW: 7 });
    const jin = back(ev(t, SHOTS[SH.squeeze] + 0.25, 0.4)), jout = ev(t, SHOTS[SH.paper] - 0.02, 0.3);
    const jk = jin * (1 - jout);
    for (const sgn of [-1, 1]) {
      const gap = lerp(0.13, 0.0, ease(ev(t, T.normal + 0.3, T.squeezes - T.normal - 0.3)));
      box(L, cam, [sgn * (cols * PX / 2 + JAW.w / 2 + 0.01 + gap), PLINTH_H + JAW.h / 2 + 0.12, 0], { w: JAW.w, h: JAW.h, depth: JAW.d, color: K.grayDark, side: '#4E5868', scale: jk, shadowK: 0.4, gloss: 0.25, layer: 3,
        pts: rrectPts(JAW.w, JAW.h, 0.03, 3) });
    }
    if (i === SH.squeeze) chip(L, cam, tileX({})(pixLocal(W0 - NSEAM, (TOWER_S[0] + TOWER_S[1]) / 2 - 0.5, 3, 0.12)), false, 0.16, back(ev(t, T.thin - 0.04, 0.3)), { layer: 7 });
    if (i === SH.paper) {
      const pk = back(ev(t, T.twenty - 0.1, 0.4));
      box(L, cam, PAPER_P, { w: PAPER_W, h: PAPER_W * PAPER_TH / PAPER_TW, depth: 0.025, tex: paperTex, color: K.white, side: K.pale, yaw: 0.32, pitch: -0.08, roll: 0.05, scale: pk, shadowK: 0.35, gloss: 0.2, layer: 5,
        edge: glowEdge(pulse(t, T.seam3 - 0.05, 0.8), '59,130,246'), edgeW: 8 });
    }
    return;
  }
  // energy / seam / carve / compare
  const st = carveState(t);
  const fIn = ev(t, FLIP_IN, FLIP_D), fOut = ev(t, FLIP_OUT, FLIP_OUT_D), flip = ease(fIn) * (1 - ease(fOut));
  const cols = STEPS[st.k].w;
  let o = { x: 0, z: 0 };
  if (i === SH.compare) { const m = ease(ev(t, SHOTS[SH.compare] + 0.05, 0.6)); o = { x: lerp(0, CARVED_P.x, m), z: lerp(0, CARVED_P.z, m) }; }
  if (i === SH.energy && t < FLIP_IN + 0.02) {                            // the paper card leaves as the tile turns
    const pk = 1 - easeIn(ev(t, SHOTS[SH.energy], 0.25));
    box(L, cam, PAPER_P, { w: PAPER_W, h: PAPER_W * PAPER_TH / PAPER_TW, depth: 0.025, tex: paperTex, color: K.white, side: K.pale, yaw: 0.32, pitch: -0.08, roll: 0.05, scale: pk, shadowK: 0.35, gloss: 0.2, layer: 5 });
  }
  const energyFace = flip > 0.5;
  const tex = picTex(st.k, energyFace ? 'energy' : 'photo', st.lit);
  // the original footprint (behind), shown on "forty percent narrower"
  const gk = ev(t, T.forty - 0.08, 0.35) * (i === SH.carve ? 1 : 1 - ev(t, SHOTS[SH.compare], 0.3));
  if (gk > 0.01) box(L, cam, [o.x, TILE_Y, o.z - 0.12], { w: W0 * PX, h: TILE_H, depth: 0.03, color: K.slab, side: K.surface2, alpha: 0.75 * gk, shadowK: 0, gloss: 0, layer: 1,
    edge: glowEdge(0.9 * gk, '59,130,246'), edgeW: 4, pts: rrectPts(W0 * PX, TILE_H, 0.012, 2) });
  const narrowK = pulse(t, T.forty - 0.05, 0.9);
  if (st.hole) {                                                           // split open on "seam", closed after "remove"
    const c = ease(ev(t, CLOSE0, CLOSE_D));
    splitTile(L, cam, { ...o, k: 0, gap: SEAM_GAP * back(ev(t, POP, 0.3)) * (1 - c), close: c });
  } else tile(L, cam, { ...o, cols, tex, yaw: Math.PI * flip - (energyFace ? Math.PI : 0), edge: glowEdge(narrowK, '5,223,114'), edgeW: 7 });
  // energy tags
  if (i === SH.energy || (i === SH.seam && t < LIGHT0 + 0.3)) {
    const out = i === SH.seam ? ev(t, SHOTS[SH.seam], 0.3) : 0;
    const k1 = back(ev(t, T.flat - 0.06, 0.3)) * (1 - out), k2 = back(ev(t, T.edges - 0.06, 0.3)) * (1 - out);
    const X = tileX(o);
    if (k1 > 0.01) box(L, cam, X([0.42, 0.44, 0.14]), { w: TAG_W, h: TAG_H, depth: 0.04, tex: tagTex('flat sky', '≈ 7', K.pale), color: K.navy, side: K.surface2, scale: k1, shadowK: 0, gloss: 0.2, layer: 6, yaw: -0.1 });
    if (k2 > 0.01) box(L, cam, X([0.1, 0.12, 0.14]), { w: TAG_W, h: TAG_H, depth: 0.04, tex: tagTex('edges', 'up to 682', K.amber), color: K.navy, side: K.surface2, scale: k2, shadowK: 0, gloss: 0.2, layer: 6, yaw: -0.1,
      edge: glowEdge(pulse(t, T.costly - 0.05, 0.7), '255,185,0'), edgeW: 6 });
  }
  // the first seam's cubes: pop out on "seam", fly off on "remove"
  if (t >= POP && t < AWAY + AWAY_D + 0.4) {
    seamCubes(L, cam, { ...o, k: 0, lift: SEAM_LIFT,
      liftAt: (y) => back(ev(t, POP + y * 0.004, 0.28)),
      awayAt: (y) => ev(t, AWAY + (IH - 1 - y) * 0.005, AWAY_D), glow: 0.6 + 0.4 * pulse(t, POP, 0.8) });
  }
  // compare: the plain-scaled tile pops in behind; width tags
  if (i === SH.compare) {
    const sk = back(ev(t, SHOTS[SH.compare] + 0.2, 0.4));
    if (sk > 0.01) tile(L, cam, { ...SCALED_P, cols: W0 - NSEAM, tex: scaledTex(W0 - NSEAM), scale: sk });
    towerTag(L, cam, o, W0 - NSEAM, TOWER_C, 'carved', '8 px', K.green, back(ev(t, T.eight - 0.08, 0.3)), pulse(t, T.wide - 0.05, 0.8));
    towerTag(L, cam, SCALED_P, W0 - NSEAM, TOWER_S, 'scaled', '5 px', K.red, back(ev(t, T.scaling - 0.06, 0.3)), pulse(t, T.five - 0.05, 0.8));
  }
}
// 7 payoff: the carved picture and ImageMagick's documented command
const PAY_O = { x: -0.42, z: 0.0 };
function buildPay(L, cam, t) {
  const ref = refCam(CAM.pay);
  const inK = back(ev(t, SHOTS[SH.pay] + 0.12, 0.4));
  tile(L, cam, { ...PAY_O, cols: W0 - NSEAM, tex: picTex(NSEAM), scale: inK, edge: glowEdge(pulse(t, T.miss - 0.05, 0.9), '5,223,114'), edgeW: 7 });
  const ck = back(ev(t, T.miss - 0.05, 0.3));
  if (ck > 0.01) chip(L, cam, tileX(PAY_O)(pixLocal(W0 - NSEAM, (TOWER_C[0] + TOWER_C[1]) / 2 - 0.5, 4, 0.12)), true, 0.16, ck, { layer: 7 });
  const dk = back(ev(t, T.magick - 0.12, 0.4));
  if (dk > 0.01) {
    const z = 2.6, pxW = 620, w = pxW * z / ref.focal, fc = facing(ref);
    box(L, cam, atScreen(ref, 600, 1290, z), { w, h: w * DOC_TH / DOC_TW, depth: 0.05, tex: docTex, color: K.surface, side: K.slab, scale: dk, shadowK: 0, gloss: 0.2, layer: 8,
      pitch: fc.pitch, yaw: fc.yaw - 0.2, edge: glowEdge(pulse(t, T.liquid - 0.05, 0.9), '59,130,246'), edgeW: 7 });
  }
}
const PAPER_W = 0.78, PAPER_P = [-0.62, 0.82, 0.62];

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const pushCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, ease(k)), at: mix3(a.at, b.at, ease(clamp(k * 1.7))), cy: lerp(a.cy, b.cy, ease(k)) });   // the aim leads the dolly
const look = (at, dir, d, cy) => { const l = Math.hypot(...dir); return { eye: at.map((v, i) => v + dir[i] / l * d), at, cy }; };
const CAM = {                                                           // fitted with fitcam.mjs (key points fill the stage box below the headline)
  hookA: [{ eye: [0.849,1.072,2.311], at: [-0.143,0.647,-0.05], cy: 1150 }, { eye: [0.72,1.064,2.372], at: [-0.146,0.655,-0.036], cy: 1150 }],
  hookB: [{ eye: [0.083,1.793,3.417], at: [-0.096,0.724,-0.146], cy: 1150 }, { eye: [0.254,1.737,3.362], at: [-0.096,0.721,-0.139], cy: 1150 }],
  squeeze: { eye: [0.46,1.709,3.702], at: [0.011,0.587,-0.038], cy: 1145 },
  paper: { eye: [0.49,1.571,3.566], at: [-0.188,0.621,0.173], cy: 1145 },
  energy: { eye: [-0.526,1.226,2.918], at: [0.007,0.574,-0.046], cy: 1145 },
  seam: { eye: [1.04,1.131,2.399], at: [0.052,0.637,-0.071], cy: 1135 },
  carve: { eye: [0.359,1.373,2.996], at: [-0.007,0.579,-0.056], cy: 1145 },
  compare: { eye: [0.08,1.851,3.37], at: [-0.095,0.725,-0.146], cy: 1145 },
  pay: { eye: [0.225,1.223,3.056], at: [-0.089,0.596,-0.08], cy: 1090 },
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(...(HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA), ease(ev(t, ...span(i))));
  else if (i === SH.squeeze) c = orbit(CAM.squeeze, lerp(-0.05, 0.03, ease(ev(t, ...span(i)))));
  else if (i === SH.paper) c = pushCam(orbit(CAM.squeeze, 0.03), CAM.paper, ev(t, SHOTS[i], 0.9));
  else if (i === SH.energy) c = pushCam(CAM.paper, CAM.energy, ev(t, SHOTS[i], 0.8));
  else if (i === SH.seam) c = pushCam(CAM.energy, CAM.seam, ev(t, SHOTS[i], 1.0));
  else if (i === SH.carve) c = pushCam(CAM.seam, CAM.carve, ev(t, SHOTS[i], 0.9));
  else if (i === SH.compare) c = pushCam(CAM.carve, CAM.compare, ev(t, SHOTS[i], 0.8));
  else c = orbit(CAM.pay, lerp(0.04, -0.03, ease(ev(t, ...span(i)))));
  return camera(c.eye, c.at, 46, CX, c.cy);
}
const FLOOR = { x: 0, y: -0.6, z: -2.5, w: 40, h: 0.6, d: 40, colors: { top: K.desk, front: K.surface2, left: K.surface2, right: K.surface2 }, color: K.surface2 };
function horizonFog(ctx, cam) {
  const far = project(cam, [cam.eye[0] + cam.f[0] * 18, 0, cam.eye[2] + cam.f[2] * 18]), mid = project(cam, [cam.eye[0] + cam.f[0] * 9, 0, cam.eye[2] + cam.f[2] * 9]);
  if (far.z < 0.2 || mid.z < 0.2) return;
  const g = ctx.createLinearGradient(0, far.y - 60, 0, mid.y); g.addColorStop(0, 'rgba(3,6,16,1)'); g.addColorStop(1, 'rgba(3,6,16,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, mid.y));
}
function world(ctx, t, i) {
  const cam = camAt(t, i);
  floor(ctx, cam, FLOOR, { at: [0, 0, 0.2], radius: 6, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.pay) buildPay(L, cam, t);
  else buildStage(L, cam, t, i);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;
const WIPE_END = (j) => SHOTS[j] + 0.25 + 0.02;                        // a headline never rises while the blue wipe band crosses it
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['40% NARROWER', 'SAME TOWER'] : ['SHRINK IT', 'KEEP THE TOWER'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.squeeze] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.squeeze] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.green, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('NORMAL RESIZE', 620, 120, Math.max(T.normal - 0.06, WIPE_END(SH.squeeze)), { t1: T.thin - 0.4, color: K.white });
  hl('TOWER GOES THIN', 620, 116, T.thin - 0.06, { t1: SHOTS[SH.paper] - HEAD_OUT, color: K.red });
  hl('2007 PAPER', 620, 124, T.twenty - 0.06, { t1: T.seam3 - 0.4, color: K.white });
  hl('SEAM CARVING', 620, 124, T.seam3 - 0.06, { t1: SHOTS[SH.energy] - HEAD_OUT, color: K.blue });
  hl('SCORE EVERY PIXEL', 620, 116, T.score - 0.06, { t1: T.flat - 0.4, color: K.amber });
  hl('SKY: CHEAP', 620, 124, T.flat - 0.06, { t1: T.edges - 0.4, color: K.pale });
  hl('EDGES: COSTLY', 620, 124, T.edges - 0.06, { t1: SHOTS[SH.seam] - HEAD_OUT, color: K.amber });
  hl('CHEAPEST PATH', 620, 124, T.cheapest - 0.06, { t1: T.seam5 - 0.4, color: K.blue });
  hl('= ONE SEAM', 620, 124, T.seam5 - 0.06, { t1: SHOTS[SH.carve] - HEAD_OUT, color: K.blue });
  hl('REMOVE. REPEAT.', 620, 120, T.remove - 0.06, { t1: T.thirty - 0.4, color: K.white });
  hl(`${NSEAM} SEAMS`, 620, 124, T.thirty - 0.06, { t1: T.forty - 0.4, color: K.blue });
  hl(`${TEST.narrowerPercent}% NARROWER`, 620, 120, T.forty - 0.06, { t1: SHOTS[SH.compare] - HEAD_OUT, color: K.green });
  hl('STILL 8 PX WIDE', 620, 116, T.still - 0.06, { t1: T.scaling - 0.4, color: K.green });
  hl('SCALING: 5 PX', 620, 120, T.scaling - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.red });
  { const t0 = Math.max(T.cut8 - 0.06, WIPE_END(SH.pay)), z = Math.min(120, 120 * HOOK_MAXW / textW(ctx, 'NOBODY MISSES', 120, 'IDXB', -1));
    kword(ctx, 'CUT WHAT', HEAD_CX, 600, z, t, t0, { t1: T.magick - 0.4, color: K.white });
    kword(ctx, 'NOBODY MISSES', HEAD_CX, 600 + z * 1.02, z, t, t0 + 0.12, { t1: T.magick - 0.4, color: K.green }); }
  hl('LIQUID RESCALE', 620, 120, T.magick - 0.06, { t1: CTA_AT, color: K.blue });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Shrink this photo,'] },
  { t0: VW('L1', 'but'), lines: ['but keep the lighthouse.'] },
  { t0: VL('L2').t0, lines: ['Normal resizing squeezes', 'everything thin.'] },
  { t0: VL('L3').t0, lines: ['A 2007 paper cut smarter:'] },
  { t0: T.seam3, lines: ['seam carving.'] },
  { t0: VL('L4').t0, lines: ['Score each pixel:'] },
  { t0: T.flat, lines: ['flat sky is cheap,'] },
  { t0: T.edges, lines: ['edges are costly.'] },
  { t0: VL('L5').t0, lines: ['The cheapest path', 'from top to bottom'] },
  { t0: T.is5, lines: ['is a seam.'] },
  { t0: VL('L6').t0, lines: ['Remove it. Repeat.'] },
  { t0: T.thirty, lines: ['32 seams:', '40% narrower.'] },
  { t0: VL('L7').t0, lines: ['The lighthouse is still', '8 pixels wide;'] },
  { t0: T.scaling, lines: ['scaling left 5.'] },
  { t0: VL('L8').t0, lines: ['Cut what nobody will miss.'] },
  { t0: T.magick, lines: ['ImageMagick calls it', 'liquid rescale.'], tEnd: VL('L9').t0 - 0.05 },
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
  for (const tw of WIPES) add(tw - 0.12, 'wipe');
  add(T.shrink - 0.05, 'pop'); add(T.lighthouse1 - 0.06, 'confirm');
  add(SHOTS[SH.squeeze] + 0.25, 'clack', { soft: true }); add(T.squeezes - 0.05, 'slide'); add(T.thin - 0.04, 'reject');
  add(SHOTS[SH.paper] - 0.02, 'unpop'); add(T.twenty - 0.1, 'paper'); add(T.seam3 - 0.05, 'blip', { hi: true });
  add(SHOTS[SH.energy], 'swish2', { soft: true }); add(FLIP_IN, 'swish2'); add(T.flat - 0.06, 'pop'); add(T.edges - 0.06, 'pop');
  for (let r = 0; r < 6; r++) add(LIGHT0 + r * (LIGHT1 - LIGHT0) / 6, 'tick');
  add(FLIP_OUT, 'swish2', { soft: true }); add(POP, 'pop'); add(POP + 0.12, 'blip', { hi: true });
  add(AWAY, 'carve'); add(CLOSE0 + 0.05, 'slot');
  for (let j = 0; j < NSEAM - 1; j += 3) add(REP0 + j * SEAM_DT, 'tick');
  add(T.thirty - 0.05, 'clack'); add(T.forty - 0.08, 'confirm');
  add(SHOTS[SH.compare] + 0.2, 'pop'); add(T.eight - 0.08, 'confirm'); add(T.scaling - 0.06, 'reject');
  add(SHOTS[SH.pay] + 0.12, 'slide', { soft: true }); add(T.miss - 0.05, 'confirm'); add(T.magick - 0.12, 'type', { soft: true }); add(T.liquid - 0.05, 'blip');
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
  const e = ease(k), bandH = 220, edge = lerp(H + bandH, STAGE_TOP - bandH, e);
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, Math.max(0, edge - STAGE_TOP)); ctx.clip(); drawA(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, edge + bandH, W, H); ctx.clip(); drawB(); ctx.restore();
  ctx.fillStyle = C.blue; ctx.fillRect(0, edge, W, bandH);
}
function scene(ctx, t, i) { const info = world(ctx, t, i); if (!process.env.NO_HEADLINE) headlines(ctx, t, info); }
export function drawFrame(ctx, f) {
  const t = f / FPS;
  S.alpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.drawImage(bg, 0, 0);
  if (process.env.ONLY_BG) return;
  ctx.save(); ctx.beginPath(); ctx.rect(0, STAGE_TOP, W, H - STAGE_TOP); ctx.clip();
  const tw = WIPES.find((w) => t >= w - WIPE / 2 && t < w + WIPE / 2);
  if (t >= CTA_AT - WIPE / 2) wipeBetween(ctx, t, CTA_AT, () => scene(ctx, t, SH.pay), () => cta(ctx, t));
  else if (tw !== undefined) { const j = SHOTS.indexOf(tw); wipeBetween(ctx, t, tw, () => scene(ctx, t, j - 1), () => scene(ctx, t, j)); }
  else scene(ctx, t, wShot(t));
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

// dev: geometry for fitting cameras
export const DEV = { HOOK_LIFT, HOOK_GAP, SEAM_LIFT, SEAM_GAP, TAG2_W, TAG2_H, CAM, camAt, SHOTS, SH, T, PX, TILE_H, TILE_D, TILE_Y, PLINTH_H, W0, NSEAM, CARVED_P, SCALED_P, PAY_O, PAPER_P, PAPER_W, PAPER_TW, PAPER_TH, JAW, TAG_H, refCam, atScreen, DOC_TW, DOC_TH };
