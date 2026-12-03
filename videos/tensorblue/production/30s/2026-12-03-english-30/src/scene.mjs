// Tensorblue 30s english-30 · episode 01 — "Typo. Still found." (how a shop search still finds "chocolate" when you type
// "choclate": PostgreSQL's pg_trgm cuts words into three-letter pieces, counts the shared pieces, and matches above a
// threshold; plain exact search finds nothing)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// A toy shop counter: a big search bar slab with the typo; a shelf of real catalogue cards that all reject the exact
// letters; the typo and "chocolate" split into real pg_trgm trigram tiles (show_trgm output, spaces shown as dots);
// the 7 shared tiles turn green; a similarity meter fills to 0.58 past the 0.3 threshold; a proof board with our real run
// (1,025 typos: exact ILIKE found 1, trigram top-1 found 902); a payoff with three real typos finding their products.
// Every value comes from demo/out/trgm-test.json (real PostgreSQL 16.15 + pg_trgm 1.6 on a throwaway local cluster).
// Colours: Tensorblue palette + tensorblue.com's own red-500 (no match / typo) and green-400 (shared / found).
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
const DEMO = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/trgm-test.json'), 'utf8'));
const EX = DEMO.example;
if (DEMO.queries !== 1025 || DEMO.plain_ilike_found !== 1 || DEMO.trigram_top1_found !== 902 || DEMO.similarity_threshold !== '0.3'
  || EX.typed !== 'choclate' || EX.plain_hits !== 0 || Math.abs(EX.similarity - 7 / 12) > 1e-6) throw new Error('demo result changed');
// trigrams in reading order (the padded word, as pg_trgm describes), checked against the real show_trgm() sets
const triOrder = (w) => { const p = `  ${w} `, out = []; for (let i = 0; i + 3 <= p.length; i++) if (!out.includes(p.slice(i, i + 3))) out.push(p.slice(i, i + 3)); return out; };
const TYPED = triOrder(EX.typed), WANT = triOrder(EX.want);
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
if (!sameSet(TYPED, EX.trigrams_typed) || !sameSet(WANT, EX.trigrams_want)) throw new Error('trigram order does not match show_trgm');
const SHARED = TYPED.filter((x) => WANT.includes(x)), UNION = new Set([...TYPED, ...WANT]).size;
if (SHARED.length !== 7 || UNION !== 12) throw new Error('expected 7 shared of 12');
const SAMPLE = (typed) => { const s = DEMO.samples.find((x) => x.typed === typed); if (!s || !s.found) throw new Error(`sample ${typed} missing or not found`); return s; };
const PAY = [SAMPLE('aples'), SAMPLE('apircots'), { typed: EX.typed, want: EX.want, top: EX.top_matches }];
// the test's five real typos of 'apples' (one per kind), shown on the proof board while 'a thousand typos' is said
const TYPO_CHIPS = DEMO.samples.filter((x) => x.want === 'apples').map((x) => x.typed);
if (TYPO_CHIPS.length !== 5 || new Set(DEMO.samples.filter((x) => x.want === 'apples').map((x) => x.kind)).size !== 5) throw new Error('apples typo samples changed');
const CHIP_T0 = () => SHOTS[SH.proof] + 0.3, CHIP_STEP = 0.12;
const fmt = (n) => Number(n).toLocaleString('en-US');
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E' };
const T = {
  misspelled: VW('L1', 'misspelled'), shop: VW('L1', 'shop'), found1: VW('L1', 'found'), how: VW('L1', 'how'),
  exact: VW('L2', 'exact'), letters: VW('L2', 'letters'), typo2: VW('L2', 'typo'), nothing: VW('L2', 'nothing'),
  postgres: VW('L3', 'postgres'), trigram: VW('L3', 'trigram'), cuts: VW('L3', 'cuts'), pieces3: VW('L3', 'pieces'),
  typo4: VW('L4', 'typo'), real: VW('L4', 'real'), share: VW('L4', 'share'), seven: VW('L4', 'seven'), twelve: VW('L4', 'twelve'),
  close: VW('L5', 'close'), count: VW('L5', 'count'), match: VW('L5', 'match'),
  test: VW('L6', 'test'), thousand: VW('L6', 'thousand'), exact6: VW('L6', 'exact'), one6: VW('L6', 'one'), trigrams6: VW('L6', 'trigrams'), nine: VW('L6', 'nine'), ten: VW('L6', 'ten'),
  building: VW('L7', 'building'), matchP: VW('L7B', 'match'), typos7: VW('L7B', 'typos'), way: VW('L7B', 'way'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, exact: 1, pieces: 2, shared: 3, meter: 4, proof: 5, payoff: 6, cta: 7 };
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
function magnifier(g, x, y, r, col, lw) { g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(x + r * 0.72, y + r * 0.72); g.lineTo(x + r * 1.45, y + r * 1.45); g.stroke(); }
// the search bar: magnifier + typed text + caret; `mark` draws a red tick where the missing letter belongs
const searchTex = (q, mark = false, caret = true) => cached(`sb|${q}|${mark}|${caret}`, 1300, 250, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h);
  magnifier(g, 120, 110, 44, K.grayDark, 18);
  g.fillStyle = K.ink; g.font = '150px JBM'; g.textAlign = 'left'; g.fillText(q, 230, 178);
  const tw = g.measureText(q).width;
  if (caret) { g.fillStyle = K.blue; g.fillRect(240 + tw, 52, 12, 150); }
  if (mark) {                                                            // the missing "o" (between "choc" and "late")
    const x = 230 + g.measureText(q.slice(0, 4)).width; g.fillStyle = K.red; g.beginPath(); g.moveTo(x - 26, 236); g.lineTo(x + 26, 236); g.lineTo(x, 196); g.closePath(); g.fill();
  }
});
// a product card: a pale tile with a big initial (brand-free) and the real catalogue name
const cardTex = (name, state) => cached(`card|${name}|${state}`, 700, 470, (g, w, h) => {
  g.fillStyle = state === 'found' ? '#E8FFF2' : K.pale; g.fillRect(0, 0, w, h);
  g.fillStyle = state === 'found' ? K.green : state === 'no' ? '#9AA9C2' : K.blue; rr(g, 40, 40, 240, 240, 44); g.fill();
  g.fillStyle = state === 'found' ? K.ink : K.white; g.font = '190px IDXB'; g.textAlign = 'center'; g.fillText(name[0].toUpperCase(), 160, 228);
  g.fillStyle = K.ink; g.font = `${name.length > 8 ? 96 : 110}px IDXB`; g.textAlign = 'left'; g.fillText(name, 40, 410);
});
const tileTex = (tri, state) => cached(`tri|${tri}|${state}`, 320, 320, (g, w, h) => {   // state: '' | 'shared' | 'dim'
  g.fillStyle = state === 'shared' ? K.green : state === 'dim' ? '#1A2740' : K.white; g.fillRect(0, 0, w, h);
  g.font = '128px JBM'; g.textAlign = 'center';
  const cw = 92, x0 = w / 2 - cw;
  [...tri].forEach((c, i) => { const x = x0 + i * cw;
    if (c === ' ') { g.fillStyle = state === 'dim' ? '#3A4A66' : state === 'shared' ? K.greenDeep : K.gray; g.beginPath(); g.arc(x, 186, 13, 0, Math.PI * 2); g.fill(); }
    else { g.fillStyle = state === 'dim' ? K.grayDark : K.ink; g.fillText(c, x, 205); } });
});
const crossTex = cached('cross', 300, 300, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.fillStyle = K.white;
  for (const a of [Math.PI / 4, -Math.PI / 4]) { g.save(); g.translate(w / 2, h / 2); g.rotate(a); rr(g, -110, -22, 220, 44, 22); g.fill(); g.restore(); }
});
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
const phoneScr = cached('phoneB', 520, 1020, (g, w, h) => {              // candidate B: a generic shop search screen
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '50px IDXB'; g.textAlign = 'left'; g.fillText('Search', 40, 120);
  g.fillStyle = K.white; rr(g, 30, 170, w - 60, 110, 30); g.fill(); magnifier(g, 85, 220, 20, K.grayDark, 8); g.fillStyle = K.ink; g.font = '58px JBM'; g.fillText(EX.typed, 130, 245);
  g.fillStyle = '#E8FFF2'; rr(g, 30, 330, w - 60, 150, 26); g.fill(); g.fillStyle = K.green; rr(g, 50, 350, 110, 110, 22); g.fill();
  g.fillStyle = K.ink; g.font = '76px IDXB'; g.textAlign = 'center'; g.fillText('C', 105, 432); g.textAlign = 'left'; g.font = '54px IDXB'; g.fillText(EX.want, 185, 428);
});

// ================================= world helpers =================================
function paint(ctx, cam, L) { for (const d of L) if (d.base) d.f(ctx); const R = L.filter((d) => !d.base); R.sort((a, b) => project(cam, b.p).z - project(cam, a.p).z); for (const d of R) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, f: (ctx) => { if (shadowK > 0 && p[1] < 3) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.2));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.12, 3), depth, color, side, tex, texW: w, texH: h, gloss, alpha, edge, edgeW }); } });
}
const SB_W = 2.4, SB_H = 0.46;
function searchBar(L, cam, p, q, o = {}) {
  const { scale = 1, yaw = 0, pitch = 0, mark = false, caret = true, red = 0, green = 0 } = o;
  const edge = red > 0.01 ? `rgba(251,44,54,${0.95 * red})` : green > 0.01 ? `rgba(5,223,114,${0.95 * green})` : 'rgba(216,227,245,0.6)';
  box(L, cam, p, { w: SB_W, h: SB_H, depth: 0.16, tex: searchTex(q, mark, caret), color: K.white, side: K.gray, scale, yaw, pitch, shadowK: 0.45, gloss: 0.35, edge, edgeW: 4 });
}
const CARD_W = 0.9, CARD_H = 0.6;
function card(L, cam, p, name, o = {}) {
  const { state = '', scale = 1, yaw = 0, glow = 0, roll = 0 } = o;
  box(L, cam, p, { w: CARD_W, h: CARD_H, depth: 0.1, tex: cardTex(name, state), color: K.pale, side: state === 'found' ? K.greenDeep : K.gray, scale, yaw, roll, shadowK: 0.4, gloss: 0.3,
    edge: state === 'found' ? 'rgba(5,223,114,0.95)' : state === 'no' ? 'rgba(251,44,54,0.7)' : null, edgeW: 4 });
  if (glow > 0.01) L.push({ p: [p[0], 0.01, p[2]], base: true, f: (ctx) => lightPool(ctx, cam, [p[0], 0.01, p[2] + 0.3], 0.9 * scale, '5,223,114', 0.3 * glow) });
}
const stamp = (L, cam, p, tex, color, side, k, size = 0.24) => { if (k > 0.01) box(L, cam, p, { w: size, h: size, depth: 0.06, tex, color, side, scale: back(k), shadowK: 0, gloss: 0.3 }); };

// ================================= shots =================================
const HERO_SB = [0.12, 0.6, 1.5], HERO_CARD = [0.42, 1.5, -0.25];
function buildHook(L, cam, t) {
  if (HOOK_VARIANT === 'B') {                                            // the rejected overview candidate: a phone screen
    L.push({ p: [0, 1.1, 0.4], f: (ctx) => { dropShadow(ctx, cam, [0, 0, 0.2], 0.7, 0.4, 0.6);
      extrude(ctx, cam, { p: [0, 1.1, 0.4], yaw: -0.15, pitch: -0.1, pts: rrectPts(1.04, 2.0, 0.15, 6), depth: 0.1, color: '#101B30', side: '#0A1222', tex: phoneScr, texW: 0.94, texH: 1.84, gloss: 0.14, edge: 'rgba(216,227,245,0.3)' }); } });
    return;
  }
  const rise = back(ev(t, -0.4, 0.6)), pulse = ev(t, T.how - 0.05, 0.08) * (1 - ev(t, T.how + 0.05, 0.3));
  card(L, cam, [HERO_CARD[0], HERO_CARD[1] - 0.25 * (1 - rise), HERO_CARD[2]], EX.want, { state: 'found', scale: 1.6 * (1 + 0.08 * pulse), yaw: -0.14, glow: 1 });
  stamp(L, cam, [HERO_CARD[0] + 0.74, HERO_CARD[1] + 0.5, HERO_CARD[2] + 0.12], tickTex, K.green, K.greenDeep, ev(t, T.found1 - 0.1, 0.3), 0.36);
  searchBar(L, cam, HERO_SB, EX.typed, { yaw: 0.14, pitch: -0.08, mark: true, scale: 1.02 });
}
// a shelf of real catalogue neighbours; the exact-letters scan rejects every one
const SHELF = ['cheddar', 'chicken', 'chives', 'chocolate', 'chorizo', 'cocoa', 'coconut'];
const SHELF_P = (k) => (k < 4 ? [-1.08 + k * 0.72, 1.75, -0.5] : [-0.72 + (k - 4) * 0.72, 1.0, -0.15]);   // 4 + 3 on two tiers
function buildExact(L, cam, t) {
  searchBar(L, cam, [0, 0.42, 1.25], EX.typed, { red: ev(t, T.nothing - 0.1, 0.3), mark: true });
  const t0 = T.exact + 0.1, step = (T.nothing - 0.2 - t0) / SHELF.length;
  SHELF.forEach((nm, k) => {
    const a = back(ev(t, SHOTS[SH.exact] + 0.02 + k * 0.05, 0.35)), checked = t >= t0 + (k + 1) * step, scanning = t >= t0 + k * step && !checked;
    card(L, cam, SHELF_P(k), nm, { state: checked ? 'no' : '', scale: a * 0.72 * (scanning ? 1.12 : 1), roll: scanning ? 0.05 : 0 });
    if (checked) stamp(L, cam, [SHELF_P(k)[0] + 0.28, SHELF_P(k)[1] + 0.2, SHELF_P(k)[2] + 0.08], crossTex, K.red, K.redDeep, ev(t, t0 + (k + 1) * step, 0.2), 0.17);
  });
  const z = back(ev(t, T.nothing - 0.05, 0.35));
  if (z > 0) box(L, cam, [0.55, 0.88, 1.35], { w: 1.15, h: 0.28, depth: 0.06, tex: labelTex(`${EX.plain_hits} results`, K.red, K.white, 900, 220, 130), color: K.red, side: K.redDeep, scale: z, shadowK: 0 });
}
// trigram rows: typed (front) and real word (behind, raised)
// 10 slots; the typo row skips the slot under the real word's extra piece so shared pieces line up vertically
const TL = 0.3, SLOTS = WANT.length, TROW = (slot, z, y) => [-0.1 - ((SLOTS - 1) * (TL + 0.04)) / 2 + slot * (TL + 0.04), y, z];   // centred under the x 500 headline
const TYP_SLOT = (() => { const out = []; let s = 0; TYPED.forEach((tri) => { const j = WANT.indexOf(tri); if (j >= 0 && j > s) s = j; out.push(s); s++; }); return out; })();
if (TYP_SLOT[TYP_SLOT.length - 1] >= SLOTS || TYP_SLOT.some((v, i) => i && v <= TYP_SLOT[i - 1])) throw new Error('trigram slot layout failed');
const TYP_P = (k) => TROW(TYP_SLOT[k], 0.6, 0.36), WANT_P = (k) => TROW(k, 0.15, 0.98);   // near-equal depth: equal widths, clear of the right-hand UI
function tile(L, cam, p, tri, state, o = {}) {
  const { scale = 1, yaw = 0, pitch = 0 } = o;
  box(L, cam, p, { w: TL, h: TL, depth: 0.16, tex: tileTex(tri, state), color: state === 'shared' ? K.green : state === 'dim' ? '#1A2740' : K.white, side: state === 'shared' ? K.greenDeep : state === 'dim' ? K.surface2 : K.gray,
    scale, yaw, pitch, shadowK: 0.3, gloss: 0.35, edge: state === 'dim' ? 'rgba(120,131,150,0.5)' : null });
}
function buildPieces(L, cam, t, i) {
  const showShared = i >= SH.shared, sharedK = (tri) => showShared && SHARED.includes(tri);
  const dimK = i >= SH.shared ? ev(t, T.share - 0.1, 0.4) : 0;
  const split = ease(ev(t, T.cuts - 0.15, 0.7));
  if (i === SH.pieces && split < 1) searchBar(L, cam, [0, 0.42 + 0.3 * split, 1.25], EX.typed, { scale: 1 - 0.4 * split });
  TYPED.forEach((tri, k) => {
    const kk = ev(t, T.cuts - 0.15 + k * 0.05, 0.5); if (i === SH.pieces && kk <= 0) return;
    const p = i === SH.pieces ? hop([-0.75 + k * 0.17, 0.62, 1.2], TYP_P(k), 0.3, easeOut(kk)) : TYP_P(k);
    const st = sharedK(tri) ? 'shared' : dimK > 0.5 ? 'dim' : '';
    const lift = sharedK(tri) ? 0.12 * ev(t, T.share - 0.1 + k * 0.04, 0.3) : 0;
    tile(L, cam, [p[0], p[1] + lift, p[2]], tri, st, { scale: i === SH.pieces ? back(Math.min(1, kk * 1.4)) : 1 });
  });
  const wk = i === SH.pieces ? back(ev(t, T.pieces3 - 0.3, 0.5)) : 1;
  if (i === SH.pieces) card(L, cam, [1.05, 1.6, -0.4], EX.want, { scale: 0.8 * (1 - ev(t, T.pieces3 - 0.3, 0.4)) });
  WANT.forEach((tri, k) => {
    const kk = i === SH.pieces ? clamp(wk * 1.6 - k * 0.06) : 1; if (kk <= 0.01) return;
    const p = i === SH.pieces ? hop([1.05, 1.6, -0.4], WANT_P(k), 0.25, easeOut(kk)) : WANT_P(k);
    const st = sharedK(tri) ? 'shared' : dimK > 0.5 ? 'dim' : '';
    const lift = sharedK(tri) ? 0.12 * ev(t, T.share - 0.1 + k * 0.04, 0.3) : 0;
    tile(L, cam, [p[0], p[1] + lift, p[2]], tri, st, { scale: kk });
  });
  const tag = back(ev(t, T.postgres - 0.05, 0.35)) * (i === SH.pieces ? 1 : 0);
  if (tag > 0) box(L, cam, [-0.55, 1.85, 0.1], { w: 1.75, h: 0.28, depth: 0.06, tex: labelTex('PostgreSQL · pg_trgm', K.blue, K.white, 1200, 190, 110), color: K.blue, side: K.blueDeep, scale: tag, shadowK: 0 });
  if (i === SH.shared) {
    const c = back(ev(t, T.seven - 0.1, 0.35));
    if (c > 0) box(L, cam, [0, 1.62, 0.3], { w: 1.25, h: 0.36, depth: 0.06, tex: labelTex(`${SHARED.length} of ${UNION}`, K.green, K.ink, 900, 260, 190, 'JBM'), color: K.green, side: K.greenDeep, scale: c, shadowK: 0 });
  }
}
// the similarity meter: 0..1 track, the 0.3 threshold post, a fill to 7/12
const MT = { x0: -1.25, len: 2.5, y: 0.75, z: 0.5 };
function buildMeter(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.meter] + 0.02, 0.4));
  box(L, cam, [MT.x0 + MT.len / 2, MT.y, MT.z], { w: MT.len + 0.1, h: 0.3, depth: 0.3, color: K.surface, side: K.surface2, scale: a, shadowK: 0.45, gloss: 0.06, edge: 'rgba(183,199,223,0.55)', edgeW: 2 });
  const th = Number(DEMO.similarity_threshold), fill = ease(ev(t, T.close - 0.1, 0.8)) * EX.similarity;
  if (fill > 0.005) { const w = MT.len * fill; box(L, cam, [MT.x0 + w / 2, MT.y, MT.z + 0.17], { w, h: 0.22, depth: 0.06, color: fill >= th ? K.green : K.blue, side: fill >= th ? K.greenDeep : K.blueDeep, shadowK: 0, gloss: 0.4, pts: rrectPts(w, 0.22, Math.min(0.05, w / 2), 2), sortP: [0, MT.y, MT.z + 0.4] }); }
  const px = MT.x0 + MT.len * th;
  box(L, cam, [px, MT.y + 0.05, MT.z + 0.2], { w: 0.05, h: 0.5, depth: 0.05, color: K.white, side: K.gray, scale: a, shadowK: 0, gloss: 0.2, sortP: [px, MT.y, MT.z + 0.45] });
  box(L, cam, [px, MT.y + 0.43, MT.z + 0.2], { w: 0.95, h: 0.2, depth: 0.04, tex: labelTex(`threshold ${th}`, K.surface, K.pale, 950, 200, 110), color: K.surface, side: K.surface2, scale: a, shadowK: 0 });
  const v = back(ev(t, T.close + 0.6, 0.3));
  if (v > 0) box(L, cam, [MT.x0 + MT.len * EX.similarity + 0.38, MT.y - 0.4, MT.z + 0.2], { w: 0.72, h: 0.3, depth: 0.05, tex: labelTex(EX.similarity.toFixed(2), K.green, K.ink, 700, 290, 210, 'JBM'), color: K.green, side: K.greenDeep, scale: v, shadowK: 0 });
  const m = ev(t, T.match - 0.05, 0.35);
  card(L, cam, [0.35, 1.72, -0.4], EX.want, { state: m > 0.5 ? 'found' : '', scale: 0.95 * a * (1 + 0.12 * Math.sin(Math.PI * clamp(m))), glow: m });
  stamp(L, cam, [0.35 + 0.48, 2.0, -0.3], tickTex, K.green, K.greenDeep, m, 0.28);
}
// proof board: two bars to scale (of 1,025 typos)
function buildProof(L, cam, t) {
  const up = back(ev(t, SHOTS[SH.proof] + 0.02, 0.45)); if (up <= 0.01) return;
  box(L, cam, [0, 1.17, 0], { w: 3.2, h: 1.9, depth: 0.06, color: K.surface, side: K.surface2, scale: up, shadowK: 0.5, gloss: 0.06, edge: 'rgba(59,130,246,0.45)' });
  const tl = back(ev(t, SHOTS[SH.proof] + 0.2, 0.35));   // the test's size shows at the cut
  if (tl > 0) box(L, cam, [0.0, 1.95, 0.08], { w: 2.2, h: 0.24, depth: 0.04, tex: labelTex(`${fmt(DEMO.queries)} typos · ${DEMO.catalogue_size} products`, K.blue, K.white, 1500, 165, 100), color: K.blue, side: K.blueDeep, scale: tl, shadowK: 0 });
  const out = 1 - ease(ev(t, T.exact6 - 0.4, 0.25));                                   // chips leave just before the bars
  if (out > 0.01) TYPO_CHIPS.forEach((typed, k) => {
    const c = back(ev(t, CHIP_T0() + k * CHIP_STEP, 0.3)) * out; if (c <= 0.01) return;
    const x = k < 3 ? -0.98 + k * 0.98 : -0.49 + (k - 3) * 0.98, y = k < 3 ? 1.3 : 0.78;
    box(L, cam, [x, y, 0.12], { w: 0.88, h: 0.27, depth: 0.05, tex: labelTex(`“${typed}”`, K.white, K.ink, 900, 270, 140, 'JBM'), color: K.white, side: K.gray, scale: c, shadowK: 0.25, yaw: (k % 2 ? 1 : -1) * 0.06 });
  });
  const FULL = 2.7, x0 = -1.35, unit = FULL / DEMO.queries;
  const bar = (y, n, k, color, side, label, labColor) => {
    if (k <= 0.005) return;
    const w = Math.max(0.03, n * unit) * k;
    box(L, cam, [x0 + w / 2, y, 0.08], { w, h: 0.36, depth: 0.08, color, side, shadowK: 0, gloss: 0.35, pts: rrectPts(w, 0.36, Math.min(0.04, w / 2), 2), sortP: [0, y, 0.1] });
    box(L, cam, [x0 + 0.9, y + 0.36, 0.08], { w: 1.8, h: 0.29, depth: 0.03, tex: labelTex(label, K.surface, labColor, 1250, 200, 110), color: K.surface, side: K.surface2, scale: clamp(k * 3), shadowK: 0 });
  };
  bar(1.25, DEMO.plain_ilike_found, ease(ev(t, T.exact6 - 0.1, 0.4)), K.red, K.redDeep, `exact search · ${DEMO.plain_ilike_found} found`, K.red);
  bar(0.5, DEMO.trigram_top1_found, ease(ev(t, T.trigrams6 - 0.1, 0.9)), K.green, K.greenDeep, `trigrams · ${fmt(DEMO.trigram_top1_found)} found`, K.green);
  const pc = back(ev(t, T.nine - 0.1, 0.35));
  if (pc > 0) box(L, cam, [0.78, 0.5, 0.12], { w: 1.0, h: 0.4, depth: 0.05, tex: labelTex(`${DEMO.trigram_top1_found_pct}%`, K.ink, K.green, 700, 250, 180, 'JBM'), color: K.ink, side: K.surface2, scale: pc, shadowK: 0 });
}
// payoff: three real typos, each finds its product
function buildPayoff(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.payoff] + 0.02, 0.4));
  const slots = [SHOTS[SH.payoff] + 0.05, T.matchP - 0.05, T.typos7 - 0.05], ends = [slots[1], slots[2], CTA_AT];
  let n = 0; for (let k = 0; k < 3; k++) if (t >= slots[k]) n = k;
  const s = PAY[n], local = t - slots[n];
  const typed = s.typed.slice(0, Math.max(1, Math.round(clamp(local / 0.45) * s.typed.length)));
  searchBar(L, cam, [-0.15, 1.72, 0.4], typed, { scale: a * 0.9, caret: true, green: ev(local, 0.75, 0.2) });
  PAY.forEach((p, k) => {
    if (t < slots[k] + 0.6) return;
    const kk = back(ev(t, slots[k] + 0.6, 0.4)), x = -0.93 + k * 0.93;
    card(L, cam, [x, 0.8, 0.55], p.want, { state: 'found', scale: kk * 0.98, glow: k === n ? 0.8 : 0.25 });
    box(L, cam, [x, 0.33, 0.75], { w: 0.86, h: 0.2, depth: 0.03, tex: labelTex(`“${p.typed}”`, K.surface, K.pale, 900, 190, 110, 'JBM'), color: K.surface, side: K.surface2, scale: kk, shadowK: 0 });
  });
  void ends;
}

// ================================= cameras =================================
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k) });
const CAM = {
  hookA0: { eye: [-0.5, 0.85, 4.25], at: [0.2, 1.05, -0.3] }, hookA1: { eye: [-0.38, 0.95, 4.4], at: [0.2, 1.0, -0.3] },
  hookB0: { eye: [0.0, 1.4, 4.2], at: [0.0, 1.05, 0.3] }, hookB1: { eye: [0.0, 1.4, 4.0], at: [0.0, 1.05, 0.3] },
  exact: { eye: [0.0, 1.5, 4.6], at: [0.0, 1.05, 0.0] },
  pieces: { eye: [-0.05, 1.45, 5.35], at: [-0.05, 0.88, 0.45] },
  shared: { eye: [-0.05, 1.5, 5.4], at: [-0.05, 0.9, 0.45] },
  meter: { eye: [0.0, 1.45, 4.4], at: [0.0, 1.05, 0.2] },
  proof0: { eye: [0.0, 1.4, 4.6], at: [0.0, 1.2, 0.0] }, proof1: { eye: [0.05, 1.35, 4.4], at: [0.0, 1.18, 0.0] },
  pay0: { eye: [0.0, 1.45, 4.75], at: [0.0, 1.1, 0.3] }, pay1: { eye: [0.0, 1.4, 4.5], at: [0.0, 1.1, 0.3] },
};
const CAM_CY = 1250;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c, fov = 46;
  const h0 = HOOK_VARIANT === 'A' ? CAM.hookA0 : CAM.hookB0, h1 = HOOK_VARIANT === 'A' ? CAM.hookA1 : CAM.hookB1;
  if (i === SH.hook) c = mixCam(h0, h1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.exact) c = mixCam(h1, CAM.exact, ease(ev(t, SHOTS[i], 0.8)));
  else if (i === SH.pieces) c = mixCam(CAM.exact, CAM.pieces, ease(ev(t, SHOTS[i], 0.7)));
  else if (i === SH.shared) c = mixCam(CAM.pieces, CAM.shared, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.meter) c = mixCam(CAM.shared, CAM.meter, ease(ev(t, SHOTS[i], 0.6)));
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
  else if (i === SH.exact) buildExact(L, cam, t);
  else if (i <= SH.shared) buildPieces(L, cam, t, i);
  else if (i === SH.meter) buildMeter(L, cam, t);
  else if (i === SH.proof) buildProof(L, cam, t);
  else buildPayoff(L, cam, t);
  paint(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
const HOOK_MAXW = 800;
function headlines(ctx, t) {
  if (t < SHOTS[SH.exact] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.exact] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit('TYPO.', 170), fit('STILL FOUND.', 170));
    text(ctx, 'TYPO.', HEAD_CX, 625, { size: z, font: 'IDXB', color: K.red, alpha: k });
    text(ctx, 'STILL FOUND.', HEAD_CX, 625 + z * 1.02, { size: z, font: 'IDXB', alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('EXACT: 0 RESULTS', 620, 104, T.exact - 0.04, { t1: SHOTS[SH.pieces] - HEAD_OUT, color: K.red });
  hl('3-LETTER PIECES', 620, 104, T.trigram - 0.06, { t1: SHOTS[SH.shared] - HEAD_OUT, color: K.blue });
  hl(`${SHARED.length} OF ${UNION} SHARED`, 620, 104, T.share - 0.06, { t1: SHOTS[SH.meter] - HEAD_OUT, color: K.green });
  hl('CLOSE ENOUGH', 620, 116, T.close - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.green });
  hl(`${DEMO.plain_ilike_found} VS ${fmt(DEMO.trigram_top1_found)}`, 620, 120, T.exact6 - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.green });
  hl('MATCH THE PIECES', 612, 100, T.matchP - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['You misspelled it.'] },
  { t0: T.shop - 0.1, lines: ['The shop still found it.', 'How?'] },
  { t0: VL('L2').t0, lines: ['Exact search needs', 'the exact letters,'] },
  { t0: VW('L2', 'so'), lines: ['so a typo finds nothing.'] },
  { t0: VL('L3').t0, lines: ['Postgres trigram search', 'cuts words into'] },
  { t0: VW('L3', 'three-letter'), lines: ['three-letter pieces.'] },
  { t0: VL('L4').t0, lines: ['The typo and the real word', 'still share seven of twelve.'] },
  { t0: VL('L5').t0, lines: ['That’s close enough', 'to count as a match.'] },
  { t0: VL('L6').t0, lines: ['Our test: a thousand typos.'] },
  { t0: T.exact6, lines: ['Exact search found one;', 'trigrams, almost nine in ten.'] },
  { t0: VL('L7').t0, lines: ['Building search?'] },
  { t0: VL('L7B').t0, lines: ['Match the pieces, and', 'typos find their way.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(0.0, 'blip', { hi: true }); add(T.found1 - 0.1, 'confirm');
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  const t0 = T.exact + 0.1, step = (T.nothing - 0.2 - t0) / SHELF.length;
  for (let k = 0; k < SHELF.length; k++) add(t0 + (k + 1) * step, 'tick');
  add(T.nothing - 0.05, 'reject');
  add(T.postgres - 0.05, 'pop'); add(T.cuts - 0.15, 'stamp'); for (let k = 0; k < TYPED.length; k += 2) add(T.cuts - 0.15 + k * 0.05 + 0.3, 'tap');
  add(T.pieces3 - 0.3, 'slide', { soft: true });
  add(T.share - 0.1, 'swish2', { soft: true }); add(T.seven - 0.1, 'pop');
  add(T.close - 0.1, 'slide'); add(T.match - 0.05, 'chime');
  TYPO_CHIPS.forEach((_, k) => add(CHIP_T0() + k * CHIP_STEP, 'tick'));
  add(T.thousand - 0.1, 'clack', { soft: true }); add(T.exact6 - 0.1, 'reject'); add(T.trigrams6 - 0.1, 'slide', { soft: true }); add(T.nine - 0.1, 'confirm');
  [SHOTS[SH.payoff] + 0.05, T.matchP - 0.05, T.typos7 - 0.05].forEach((s) => { add(s, 'type', { soft: true }); add(s + 0.62, 'pop'); });
  add(VL('L7B').t1 + 0.08, 'chime');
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
