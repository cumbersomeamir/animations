// Tensorblue 30s english-41 · episode 01 — "Typed JavaScript. Got Java?" (how an app stops a slow, older search
// response from replacing newer results: two requests go out, #1 "java" then #2 "javascript"; #2 comes back first, the
// slow #1 lands last and wins. Fix 1: number each request and ignore any answer that isn't the latest. Fix 2: cancel the
// old request with AbortController. React's docs: "network responses may arrive in a different order than you sent
// them." MDN: abort() "Aborts an asynchronous operation before it has completed. This is able to abort fetch requests".)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-38, unchanged).
// Every order of events on screen comes from our own test (demo/search.mjs, demo/out/search-test.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, frame, squash } from './toy3d.mjs';
import { CATALOG, PLAN } from './demo/search.mjs';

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

// ---- the real test: the order of events the video shows must be the order the test recorded ----
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/search-test.json'), 'utf8'));
const seq = (r) => r.client.map((e) => `${e.ev}#${e.id}`).join(' ');
const RN = TEST.runs.naive, RI = TEST.runs.ids, RA = TEST.runs.abort;
if (seq(RN) !== 'send#1 send#2 arrive#2 show#2 arrive#1 show#1') throw new Error('naive order changed');
if (seq(RI) !== 'send#1 send#2 arrive#2 show#2 arrive#1 ignore#1') throw new Error('ids order changed');
if (seq(RA) !== 'send#1 abort#1 send#2 rejected#1 arrive#2 show#2') throw new Error('abort order changed');
if (RA.client.find((e) => e.ev === 'rejected').error !== 'AbortError') throw new Error('abort: expected AbortError');
if (RN.screen.field !== 'javascript' || RN.screen.resultsFor !== 'java') throw new Error('hook: typed javascript, got java');
if (RI.screen.resultsFor !== 'javascript' || RA.screen.resultsFor !== 'javascript') throw new Error('fixes: javascript results');
if (RI.client.find((e) => e.ev === 'ignore').latest !== 2) throw new Error('fix 1: latest id 2');
const Q1 = PLAN.typed[0].q, Q2 = PLAN.typed[1].q;                         // java, javascript
if (Q1 !== 'java' || Q2 !== 'javascript' || !(PLAN.delayMs.java > PLAN.delayMs.javascript)) throw new Error('plan changed');
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  amber: '#FFB900', amberDeep: '#A77A06', slab: '#0C1834', frame: '#1A2A4A', frameSide: '#101C33', mute: '#4E5868' };
const T = {
  searched: VW('L1', 'searched'), js1: VW('L1', 'javascript'), so1: VW('L1', 'so'), java1: VW('L1', 'java'), results1: VW('L1', 'results'),
  two: VW('L2', 'two'), requests2: VW('L2', 'requests'), out2: VW('L2', 'out'), java2: VW('L2', 'java'), then2: VW('L2', 'then'), js2: VW('L2', 'javascript'),
  newer: VW('L3', 'newer'), back3: VW('L3', 'back'), first: VW('L3', 'first'), older: VW('L3', 'older'), slow: VW('L3', 'slow'),
  landed: VW('L4', 'landed'), top: VW('L4', 'top'), responses: VW('L4', 'responses'), order: VW('L4', 'order'),
  fix5: VW('L5', 'fix'), number: VW('L5', 'number'), each: VW('L5', 'each'), and5: VW('L5', 'and'), ignore: VW('L5', 'ignore'), answers: VW('L5', 'answers'), latest: VW('L5', 'latest'),
  fix6: VW('L6', 'fix'), cancel: VW('L6', 'cancel'), old6: VW('L6', 'old'), request6: VW('L6', 'request'), abort: VW('L6', 'abort'), stops: VW('L6', 'stops'), fetch: VW('L6', 'fetch'),
  building: VW('L7', 'building'), search7: VW('L7', 'search'), only: VW('L7', 'only'), newest: VW('L7', 'newest'), update: VW('L7', 'update'), screen: VW('L7', 'screen'),
  follow: VW('L8', 'follow'), tb: VW('L8', 'tensorblue'),
};
const CTA_AT = VL('L8').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, req: 1, first: 2, landed: 3, ids: 4, abort: 5, pay: 6, cta: 7 };
const WIPES = [SHOTS[SH.req], SHOTS[SH.pay]];                             // req → … → abort is one continuous stage (with two rewinds)
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.pay);

// ================================= the race in "demo time" τ (ms) =================================
// Request #1 (java) leaves at τ 0, waits at the server, then crawls home and arrives at τ 900.
// Request #2 (javascript) leaves at τ 300 and is home at τ 500. (Arrival order and the 300 ms typing gap are the test's;
// the delays are the test server's settings, java 900 ms and javascript 200 ms; travel/wait splits are illustration.)
const R = {
  1: { q: Q1, send: PLAN.typed[0].at, outEnd: 150, back0: 300, arrive: PLAN.typed[0].at + PLAN.delayMs.java },
  2: { q: Q2, send: PLAN.typed[1].at, outEnd: 400, back0: 420, arrive: PLAN.typed[1].at + PLAN.delayMs.javascript },
};
if (R[1].arrive !== 900 || R[2].arrive !== 500) throw new Error('timeline: #2 home at 500, #1 at 900');
function blk(id, tau) {
  const r = R[id];
  if (tau < r.send) return null;
  if (tau < r.outEnd) return { u: (tau - r.send) / (r.outEnd - r.send), phase: 'out', ans: false };
  if (tau < r.back0) return { u: 1, phase: 'server', ans: false };
  if (tau < r.arrive) return { u: 1 - (tau - r.back0) / (r.arrive - r.back0), phase: 'back', ans: true };
  return { u: 0, phase: 'home', ans: true, since: tau - r.arrive };
}
// what the app shows at τ under each strategy (the field types "java" during τ −300…0, then "script" during 0…300)
function fieldAt(tau) {
  if (tau < -300) return '';
  if (tau < 0) return Q1.slice(0, Math.ceil(4 * (tau + 300) / 300));
  if (tau < 300) return Q1 + Q2.slice(4, 4 + Math.floor(6 * tau / 300));
  return Q2;
}
function resultsAt(tau, strat) {
  if (strat === 'naive' && tau >= R[1].arrive) return 1;
  if (tau >= R[2].arrive) return 2;
  return tau >= 0 ? 'loading' : null;
}
// per-shot τ keyframes (real time → τ)
const KF = {
  [SH.req]: [[SHOTS[SH.req] + 0.3, -300], [T.java2 - 0.06, 0], [T.js2 - 0.06, 300], [SHOTS[SH.first], 400]],
  [SH.first]: [[SHOTS[SH.first], 400], [T.first - 0.08, 500], [T.older - 0.1, 560], [SHOTS[SH.landed], 760]],
  [SH.landed]: [[SHOTS[SH.landed], 760], [T.landed + 0.06, 900], [T.landed + 0.5, 990]],
  [SH.ids]: [[SHOTS[SH.ids] + 0.08, 990], [SHOTS[SH.ids] + 0.62, 620], [T.ignore - 0.62, 620], [T.answers, 900], [T.answers + 0.9, 1100]],
  [SH.abort]: [[SHOTS[SH.abort] + 0.08, 990], [T.cancel - 0.28, 220], [T.cancel - 0.02, 300], [T.abort - 0.25, 500], [T.abort + 0.2, 560]],
};
const STRAT = { [SH.hook]: 'naive', [SH.req]: 'naive', [SH.first]: 'naive', [SH.landed]: 'naive', [SH.ids]: 'ids', [SH.abort]: 'abort', [SH.pay]: 'ids' };
// while a fix shot rewinds the tape (τ running backwards), it replays the broken timeline; the fix applies from the replay on
function stratAt(t, i) {
  const k = KF[i];
  if (k && k[1][1] < k[0][1] && t < k[1][0]) return 'naive';
  return STRAT[i];
}
function tauAt(t, i) {
  if (i === SH.hook) return HOOK_VARIANT === 'B' ? 700 : 900;
  if (i === SH.pay) return 1200;
  const k = KF[i];
  if (t <= k[0][0]) return k[0][1];
  for (let j = 0; j + 1 < k.length; j++) if (t < k[j + 1][0]) return lerp(k[j][1], k[j + 1][1], (t - k[j][0]) / (k[j + 1][0] - k[j][0]));
  return k[k.length - 1][1];
}
const rewinding = (t, i) => (i === SH.ids || i === SH.abort) && t >= SHOTS[i] + 0.08 && t < SHOTS[i] + (i === SH.ids ? 0.62 : 0.7);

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
const fitFont = (g, s, font, size, maxW) => { g.font = `${size}px ${font}`; const w = g.measureText(s).width; const z = w > maxW ? Math.floor(size * maxW / w) : size; g.font = `${z}px ${font}`; return z; };
const ID_COL = { 1: [K.amber, K.ink], 2: [K.blue, K.white] };
// the app's search screen (field + results)
const APP_TW = 820, APP_TH = 1160;
const appTex = (field, res) => cached(`app|${field}|${res}`, APP_TW, APP_TH, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
  g.fillStyle = K.ink; rr(g, 40, 50, w - 80, 150, 40); g.fill(); g.strokeStyle = K.blue; g.lineWidth = 5; rr(g, 40, 50, w - 80, 150, 40); g.stroke();
  g.strokeStyle = K.gray; g.lineWidth = 9; g.beginPath(); g.arc(108, 118, 24, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(126, 136); g.lineTo(146, 156); g.stroke();
  g.textAlign = 'left'; g.fillStyle = K.white; g.font = '76px IDB'; if (field) g.fillText(field, 172, 152);
  const cx = 172 + (field ? g.measureText(field).width : 0) + 8; g.fillStyle = K.blue; g.fillRect(cx, 82, 7, 86);
  if (res === null || res === 'null') return;
  g.fillStyle = K.gray; g.font = '46px InterSB'; g.fillText(res === 'loading' ? 'Searching…' : 'Results', 52, 296);
  if (res === 1 || res === 2 || res === '1' || res === '2') {
    const id = Number(res), [bg, fg] = ID_COL[id];
    g.fillStyle = bg; rr(g, w - 52 - 176, 240, 176, 84, 42); g.fill();
    g.fillStyle = fg; g.textAlign = 'center'; g.font = '60px IDXB'; g.fillText(`#${id}`, w - 52 - 88, 304); g.textAlign = 'left';
  }
  for (let r = 0; r < 3; r++) {
    const y = 352 + r * 256;
    g.fillStyle = K.navy; rr(g, 40, y, w - 80, 230, 30); g.fill();
    if (res === 'loading') { g.fillStyle = K.frame; rr(g, 80, y + 60, 460, 48, 24); g.fill(); rr(g, 80, y + 140, 300, 28, 14); g.fill(); continue; }
    const title = CATALOG[R[Number(res)].q][r];
    g.fillStyle = K.white; fitFont(g, title, 'IDB', 66, w - 180); g.fillText(title, 80, y + 112);
    g.fillStyle = K.frame; rr(g, 80, y + 150, 360, 28, 14); g.fill();
  }
});
// a request block: its id in a coloured square, the query beside it (answers get three result stripes)
const BLK_TW = 800, BLK_TH = 400;
const blkTex = (id, ans) => cached(`blk|${id}|${ans}`, BLK_TW, BLK_TH, (g, w, h) => {
  const [bg, fg] = ID_COL[id];
  g.fillStyle = K.pale; g.fillRect(0, 0, w, h);
  g.fillStyle = bg; g.fillRect(0, 0, 330, h);
  g.textAlign = 'center'; g.fillStyle = fg; g.font = '210px IDXB'; g.fillText(`#${id}`, 165, h / 2 + 76);
  const q = R[id].q; g.fillStyle = K.ink; fitFont(g, q, 'IDXB', 112, 430);
  if (!ans) { g.fillText(q, 565, h / 2 + 38); return; }
  g.fillText(q, 565, 168);
  g.fillStyle = K.grayDark; for (let r = 0; r < 3; r++) { rr(g, 380, 222 + r * 52, 370 - r * 70, 28, 14); g.fill(); }
});
// the server's face (toward the app)
const SRV_TW = 950, SRV_TH = 850;
const srvTex = cached('srv', SRV_TW, SRV_TH, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = K.pale; g.font = '128px IDXB'; g.fillText('SERVER', w / 2, 190);
  for (let r = 0; r < 3; r++) { const y = 290 + r * 170; g.fillStyle = K.slab; rr(g, 80, y, w - 160, 110, 22); g.fill(); g.fillStyle = K.green; for (let d = 0; d < 3; d++) { g.beginPath(); g.arc(w - 140 - d * 50, y + 55, 13, 0, Math.PI * 2); g.fill(); } }
});
// a floating tag
const tagTex = (s, bg, fg, wpx = 600, hpx = 220, size = 140) => cached(`tag|${s}|${bg}|${wpx}`, wpx, hpx, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = fg; g.font = `${size}px IDXB`; g.fillText(s, w / 2, h / 2 + size * 0.36);
});
const TAG_LATEST = tagTex('LATEST #2', K.blue, K.white, 820, 220, 128), TAG_IGN = tagTex('IGNORED', K.red, K.white, 720, 220, 130), TAG_ABORT = tagTex('ABORTED', K.red, K.white, 720, 220, 130);
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
// docs cards (quoted verbatim)
const DOC_TW = 1000;
const docTex = (key, src, title, lines, mono = true) => cached(key, DOC_TW, 300 + lines.length * 72, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '46px InterSB'; g.fillText(src, 56, 88);
  g.fillStyle = K.ink; rr(g, 40, 122, w - 80, 108, 24); g.fill();
  g.font = mono ? '58px JBM' : '56px IDB'; g.fillStyle = K.blue; g.fillText(title, 76, 198);
  g.fillStyle = K.pale; g.font = '50px InterSB';
  lines.forEach((s, i) => g.fillText(s, 56, 316 + i * 72));
});
const REACT_LINES = ['“…network responses may arrive', 'in a different order than you', 'sent them.”'];
const reactTex = docTex('react', 'React docs', 'useEffect', REACT_LINES);
const MDN_LINES = ['“Aborts an asynchronous operation', 'before it has completed. This is', 'able to abort fetch requests…”'];
const mdnTex = docTex('mdn', 'MDN Web Docs', 'AbortController.abort()', MDN_LINES);
// payoff: the two fixes as code (our own illustration)
const CODE = [['// fix 1: request IDs', K.gray], ['if (id !== latestId) return;', K.pale], ['// fix 2: cancellation', K.gray], ['controller.abort();', K.pale]];
const CODE_TH = 120 + CODE.length * 84;
const codeTex = cached('code', DOC_TW, CODE_TH, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.font = '50px JBM'; const adv = g.measureText('M').width;            // one glyph per cell: no ligatures (keeps "!==" as three characters)
  CODE.forEach(([s, c], i) => { g.fillStyle = c; [...s].forEach((ch, j) => g.fillText(ch, 60 + j * adv, 104 + i * 84)); });
});

// ================================= world helpers =================================
function paintList(ctx, cam, L) { L.sort((a, b) => (a.layer || 0) - (b.layer || 0) || project(cam, b.p).z - project(cam, a.p).z); for (const d of L) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0, shadowY } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * alpha * Math.max(0, 1 - (shadowY ?? p[1]) / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const refCam = (c) => camera(c.eye, c.at, 46, CX, c.cy);
const pulse = (t, t0, d = 0.6) => Math.sin(Math.PI * ev(t, t0, d));
const glowEdge = (k, rgb = '255,255,255') => (k > 0.04 ? `rgba(${rgb},${k.toFixed(3)})` : null);
const FACE = { pitch: -0.3, yaw: -0.42 };                                 // tags and labels turn toward the cameras (from the front left)

// ---- the stage pieces ----
const APP_W = 0.82, APP_H = 1.16, APP_D = 0.07, APP_YAW = -0.42, APP_PITCH = -0.1;
const APP_P = [-0.52, 0.66, 0.04];
const LANE_X0 = -0.04, LANE_X1 = 1.46, LANE_W = 0.34, LANE_T = 0.05, Z1 = -0.21, Z2 = 0.27;
const ZL = { 1: Z1, 2: Z2 };
const BLK_W = 0.46, BLK_H = 0.23, BLK_D = 0.26;
const UX = (u) => lerp(0.24, 1.13, u);
const blkPos = (id, u) => [UX(u), LANE_T + BLK_H / 2, ZL[id]];
const SRV_P = [1.74, 0.43, 0.03], SRV_W = 0.98, SRV_H = 0.86, SRV_D = 0.56;
const LATEST_P = [0.34, 0.92, Z1], IGN_P = (p) => [p[0] + 0.05, p[1] + 0.3, p[2] + 0.05];
const TICK_P = [APP_P[0] + 0.33, APP_P[1] + 0.62, APP_P[2] + 0.2];
function app(L, cam, field, res, edge) {
  box(L, cam, [APP_P[0], 0.03, APP_P[2]], { w: 0.62, h: 0.06, depth: 0.36, yaw: APP_YAW, color: K.frame, side: K.frameSide, shadowK: 0.5, gloss: 0.05, layer: 1 });
  box(L, cam, APP_P, { w: APP_W, h: APP_H, depth: APP_D, yaw: APP_YAW, pitch: APP_PITCH, tex: appTex(field, res), color: K.surface, side: K.frame, shadowK: 0, gloss: 0.12, layer: 2,
    pts: rrectPts(APP_W, APP_H, 0.07, 4), edge, edgeW: 9 });
}
function lanes(L, cam) {
  for (const z of [Z1, Z2]) box(L, cam, [(LANE_X0 + LANE_X1) / 2, LANE_T / 2, z], { w: LANE_X1 - LANE_X0, h: LANE_W, depth: LANE_T, pitch: -Math.PI / 2, color: K.slab, side: K.frame, shadowK: 0, gloss: 0.05, layer: 1, pts: rrectPts(LANE_X1 - LANE_X0, LANE_W, 0.03, 3) });
}
function server(L, cam, edge) {
  box(L, cam, SRV_P, { w: SRV_W, h: SRV_H, depth: SRV_D, yaw: -Math.PI / 2, tex: srvTex, color: K.navy, side: K.frame, shadowK: 0.5, gloss: 0.1, layer: 1.5, edge, edgeW: 6 });
}
function block(L, cam, id, p, ans, o = {}) {
  const [qx, qy] = squash(o.impact || 0);
  box(L, cam, [p[0], p[1] - (1 - qy) * BLK_H / 2 * (o.scale ?? 1), p[2]], { w: BLK_W, h: BLK_H, depth: BLK_D, tex: blkTex(id, ans), color: K.pale, side: K.gray, sx: qx, sy: qy, scale: o.scale ?? 1,
    shadowK: o.shadowK ?? 0.35, gloss: 0.25, layer: o.layer ?? 3, edge: o.edge, edgeW: 6, roll: o.roll || 0, shadowY: o.shadowY });
}
function tag(L, cam, p, tex, w, h, k, layer = 6, edge = null) {
  if (k <= 0.01) return;
  box(L, cam, p, { w, h, depth: 0.04, tex, color: K.white, side: K.gray, pitch: FACE.pitch, yaw: FACE.yaw, scale: k, shadowK: 0, gloss: 0.18, layer, edge, edgeW: 6, pts: rrectPts(w, h, Math.min(w, h) * 0.18, 3) });
}
function tick(L, cam, p, k, layer = 7) { if (k > 0.01) box(L, cam, p, { w: 0.24, h: 0.24, depth: 0.05, tex: tickTex, color: K.green, side: K.greenDeep, pitch: FACE.pitch, yaw: FACE.yaw, scale: k, shadowK: 0, layer }); }
function screenCard(L, cam, ref, tex, sx, sy, pxW, k, edge) {
  if (k <= 0.01) return;
  const z = 2.6, w = pxW * z / ref.focal, fc = facing(ref);
  box(L, cam, atScreen(ref, sx, sy, z), { w, h: w * tex.height / tex.width, depth: 0.05, tex, color: K.surface, side: K.slab, scale: k, shadowK: 0, gloss: 0.2, layer: 8, pitch: fc.pitch, yaw: fc.yaw + 0.12, edge, edgeW: 7 });
}

// ================================= the shots =================================
// one function draws the whole race at τ under a strategy; `t` drives only pulses and pops
function race(L, cam, t, i, tau, strat) {
  const field = fieldAt(tau), res = resultsAt(tau, strat);
  const wrong = res === 1 && field === Q2;
  let appEdge = wrong ? glowEdge(0.55 + 0.45 * pulse(t, i === SH.hook ? T.java1 - 0.06 : T.landed + 0.06, 0.8), '251,44,54') : null;
  if (i === SH.ids && t >= T.latest - 0.06) appEdge = glowEdge(0.5 + 0.5 * pulse(t, T.latest - 0.06, 0.9), '5,223,114');
  if (i === SH.abort && tau >= R[2].arrive && t > T.cancel) appEdge = glowEdge(0.45 + 0.5 * pulse(t, T.abort - 0.3, 0.9), '5,223,114');
  if (i === SH.first && res === 2) appEdge = glowEdge(pulse(t, T.first - 0.08, 0.7), '59,130,246');
  app(L, cam, field, res, appEdge);
  lanes(L, cam);
  server(L, cam, null);
  for (const id of [1, 2]) {
    const b = blk(id, tau); if (!b) continue;
    let p = blkPos(id, b.u), k = 1, impact = 0, edge = null, roll = 0, shadowY;
    if (b.phase === 'out') k = easeOut(clamp(b.u / 0.18));                                  // pops out of the app
    if (b.phase === 'server') p = [p[0], p[1] + 0.04 * Math.sin((tau - R[id].outEnd) / 40), p[2]];
    if (id === 1 && b.phase === 'back' && (i === SH.first || i === SH.ids)) edge = glowEdge(0.35 + 0.4 * pulse(t, (i === SH.first ? T.older : T.ignore) - 0.1, 0.9), '255,185,0');
    if (b.phase === 'home') {
      if (strat === 'ids' && id === 1) {                                                    // fix 1: not the latest → bounced off
        const u = clamp(b.since / 200);
        p = [p[0] + 0.32 * easeOut(u), LANE_T + BLK_H / 2 + 0.38 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - 0.9 * Math.max(0, u - 0.6) ** 2 * 4, p[2] - 0.45 * u];
        roll = -1.4 * easeIn(u); k = 1 - easeIn(clamp((u - 0.55) / 0.45)); shadowY = p[1];
        edge = glowEdge(0.9, '251,44,54');
      } else { k = 1 - clamp((b.since - 20) / 60); impact = pulse(clamp(b.since / 40), 0, 1) * 0.6; }   // plugs into the app
    }
    if (strat === 'abort' && id === 1 && tau >= R[2].send) {                                  // fix 2: cancelled when #2 starts
      const u = clamp((tau - R[2].send) / 90); impact = Math.sin(Math.PI * Math.min(1, u * 2)) * 0.8; k = 1 - easeIn(clamp((u - 0.35) / 0.65)); edge = glowEdge(0.9, '251,44,54');
    }
    if (i === SH.ids && id === 1 && b.phase !== 'home') impact = Math.max(impact, 0.5 * pulse(t, T.each - 0.05, 0.35));
    if (i === SH.req) impact = Math.max(impact, 0.6 * pulse(t, (id === 1 ? T.java2 : T.js2) - 0.06 + 0.12, 0.25));
    if (k > 0.01) block(L, cam, id, p, b.ans, { scale: k, impact, edge, roll, shadowY, layer: id === 2 ? 3.2 : 3 });
    // fix 1: the stale answer is tagged as it bounces
    if (strat === 'ids' && id === 1 && b.phase === 'home') tag(L, cam, IGN_P(blkPos(1, 0)), TAG_IGN, 0.58, 0.177, back(clamp(b.since / 60)) * (1 - easeIn(clamp((b.since - 170) / 30))), 6.5);
    if (strat === 'abort' && id === 1 && tau >= R[2].send) {
      const u = (tau - R[2].send); tag(L, cam, [blkPos(1, 1)[0] - 0.05, 0.5, Z1 + 0.05], TAG_ABORT, 0.58, 0.177, back(clamp(u / 30)) * (1 - easeIn(clamp((u - 200) / 40))), 6.5);
    }
  }
  if (i === SH.ids) {
    const lk = back(ev(t, T.number - 0.06, 0.38));
    tag(L, cam, LATEST_P, TAG_LATEST, 0.64, 0.172, lk * (1 + 0.08 * pulse(t, T.answers + 0.05, 0.4)), 6, glowEdge(pulse(t, T.answers + 0.05, 0.6), '255,255,255'));
    tick(L, cam, TICK_P, back(ev(t, T.latest - 0.06, 0.34)));
  }
  if (i === SH.abort) tick(L, cam, TICK_P, back(ev(t, T.abort - 0.32, 0.34)));
}
function buildHook(L, cam, t) {
  race(L, cam, t, SH.hook, tauAt(t, SH.hook), 'naive');
}
function buildPay(L, cam, t) {
  const ref = refCam(CAM.pay);
  app(L, cam, Q2, 2, glowEdge(0.4 + 0.6 * pulse(t, T.screen - 0.06, 0.9), '5,223,114'));
  tag(L, cam, LATEST_P, TAG_LATEST, 0.64, 0.172, back(ev(t, SHOTS[SH.pay] + 0.15, 0.38)) * (1 + 0.1 * pulse(t, T.newest - 0.06, 0.4)), 6, glowEdge(pulse(t, T.newest - 0.06, 0.7)));
  tick(L, cam, TICK_P, back(ev(t, T.screen - 0.08, 0.34)));
  screenCard(L, cam, ref, codeTex, 520, 1352, 700, back(ev(t, T.only - 0.12, 0.4)), glowEdge(pulse(t, T.update - 0.05, 0.9), '59,130,246'));
}

// ---- key points for fitting the cameras (fitcam.mjs) ----
const boxPts = (p, w, h, d, o = {}) => { const F = frame({ p, pitch: o.pitch || 0, yaw: o.yaw || 0 }); const P = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.push(F([sx * w / 2, sy * h / 2, sz * d / 2])); return P; };
const appPts = () => boxPts(APP_P, APP_W, APP_H, APP_D, { yaw: APP_YAW, pitch: APP_PITCH });
const blkPts = (id, u) => boxPts(blkPos(id, u), BLK_W, BLK_H, BLK_D);
const tagPts = (p, w, h) => boxPts(p, w, h, 0.04, FACE);
const lanePts = (x1 = LANE_X1) => [...boxPts([(LANE_X0 + x1) / 2, LANE_T / 2, Z1], x1 - LANE_X0, LANE_T, LANE_W), ...boxPts([(LANE_X0 + x1) / 2, LANE_T / 2, Z2], x1 - LANE_X0, LANE_T, LANE_W)];
const srvPts = () => boxPts(SRV_P, SRV_W, SRV_H, SRV_D, { yaw: -Math.PI / 2 });
export const KEYS = {
  card: [...appPts(), ...blkPts(1, 0)],
  wide: [...appPts(), ...lanePts(), ...srvPts()],
  mid: [...appPts(), ...lanePts(0.95), ...blkPts(1, 0.6), ...tagPts(LATEST_P, 0.64, 0.172)],
  pay: [...appPts(), ...tagPts(LATEST_P, 0.64, 0.172), ...boxPts(TICK_P, 0.24, 0.24, 0.05, FACE)],
};

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const pushCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, ease(k)), at: mix3(a.at, b.at, ease(clamp(k * 1.7))), cy: lerp(a.cy, b.cy, ease(k)) });   // the aim leads the dolly
const CAM = {                                                           // fitted with fitcam.mjs (key points fill the stage box below the headline)
  hookA: [{ eye: [-1.146,1.429,1.837], at: [-0.286,0.569,-0.212], cy: 1145 }, { eye: [-1.039,1.41,1.895], at: [-0.284,0.572,-0.201], cy: 1145 }],
  hookB: [{ eye: [-2.394,2.78,2.21], at: [0.534,0.291,-0.132], cy: 1135 }, { eye: [-2.348,2.901,2.458], at: [0.543,0.315,-0.129], cy: 1135 }],
  card: { eye: [-1.116,1.44,1.869], at: [-0.285,0.568,-0.208], cy: 1143 },
  cardUp: { eye: [-1.623,2.002,3.255], at: [-0.246,0.556,-0.188], cy: 960 },
  wide: { eye: [-2.394,2.78,2.21], at: [0.534,0.291,-0.132], cy: 1135 },
  wideUp: { eye: [-3.688,4.446,3.371], at: [0.627,0.347,-0.082], cy: 960 },
  mid: { eye: [-1.54,2.022,2.495], at: [0.086,0.396,-0.215], cy: 1135 },
  pay: { eye: [-1.417,2.027,3.328], at: [-0.245,0.724,0.071], cy: 965 },
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(...(HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA), ease(ev(t, ...span(i))));
  else if (i === SH.req) c = orbit(CAM.wide, lerp(0.05, 0.0, ease(ev(t, ...span(i)))));
  else if (i === SH.first) c = t < T.older - 0.2 ? orbit(CAM.wide, lerp(0.0, -0.03, ease(ev(t, SHOTS[i], T.older - 0.2 - SHOTS[i])))) : pushCam(orbit(CAM.wide, -0.03), CAM.mid, ev(t, T.older - 0.2, 1.0));
  else if (i === SH.landed) c = t < T.responses - 0.5 ? pushCam(CAM.mid, CAM.card, ev(t, SHOTS[i], 0.6)) : pushCam(CAM.card, CAM.cardUp, ev(t, T.responses - 0.5, 0.6));
  else if (i === SH.ids) c = orbit(pushCam(CAM.cardUp, CAM.mid, ev(t, SHOTS[i], 0.7)), lerp(0, 0.03, ease(ev(t, SHOTS[i] + 0.7, 3))));
  else if (i === SH.abort) c = t < T.abort - 0.55 ? pushCam(orbit(CAM.mid, 0.03), CAM.wide, ev(t, SHOTS[i], 0.75)) : pushCam(CAM.wide, CAM.wideUp, ev(t, T.abort - 0.55, 0.6));
  else c = orbit(CAM.pay, lerp(0.05, -0.03, ease(ev(t, ...span(i)))));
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
  floor(ctx, cam, FLOOR, { at: [0.6, 0, 0.1], radius: 6, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.pay) buildPay(L, cam, t);
  else {
    race(L, cam, t, i, tauAt(t, i), stratAt(t, i));
    if (i === SH.landed) screenCard(L, cam, refCam(CAM.cardUp), reactTex, 520, 1315, 700, back(ev(t, T.responses - 0.1, 0.4)), glowEdge(pulse(t, T.order - 0.05, 0.9), '255,185,0'));
    if (i === SH.abort) screenCard(L, cam, refCam(CAM.wideUp), mdnTex, 520, 1322, 700, back(ev(t, T.abort - 0.1, 0.4)), glowEdge(pulse(t, T.fetch - 0.05, 0.9), '59,130,246'));
  }
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;
const WIPE_END = (j) => SHOTS[j] + 0.25 + 0.02;                        // a headline never rises while the blue wipe band crosses it
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['2 REQUESTS', 'OLD ONE WINS?'] : ['TYPED JAVASCRIPT', 'GOT JAVA?'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.req] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.req] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z1 = fit(HOOK_LINES[0], 150), z2 = Math.min(fit(HOOK_LINES[1], 150), z1 * 1.35);
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z1, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z1 * 0.5 + z2 * 0.62, { size: z2, font: 'IDXB', color: K.amber, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('2 REQUESTS', 620, 124, Math.max(T.two - 0.06, WIPE_END(SH.req)), { t1: SHOTS[SH.first] - HEAD_OUT, color: K.white });
  hl('#2 BACK FIRST', 620, 120, T.back3 - 0.06, { t1: T.older - 0.4, color: K.blue });
  hl('#1 IS SLOW', 620, 124, T.older - 0.06, { t1: SHOTS[SH.landed] - HEAD_OUT, color: K.amber });
  hl('OLD ANSWER WINS', 620, 112, T.landed - 0.02, { t1: T.responses - 0.4, color: K.red });
  hl('OUT OF ORDER', 620, 122, T.responses - 0.06, { t1: SHOTS[SH.ids] - HEAD_OUT, color: K.amber });
  hl('FIX 1: REQUEST IDS', 620, 108, T.fix5 - 0.06, { t1: T.ignore - 0.4, color: K.blue });
  hl('IGNORE OLD ANSWERS', 620, 106, T.ignore - 0.06, { t1: SHOTS[SH.abort] - HEAD_OUT, color: K.green });
  hl('FIX 2: CANCEL IT', 620, 112, T.fix6 - 0.06, { t1: T.abort - 0.4, color: K.blue });
  hl('ABORTCONTROLLER', 620, 112, T.abort - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.white });
  hl('BUILDING SEARCH?', 620, 112, Math.max(T.building - 0.06, WIPE_END(SH.pay)), { t1: T.only - 0.4, color: K.white });
  hl('ONLY THE NEWEST', 620, 118, T.only - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['You searched for JavaScript.'] },
  { t0: T.so1, lines: ['So why are these', 'Java results?'] },
  { t0: VL('L2').t0, lines: ['Two requests went out:', 'java, then JavaScript.'] },
  { t0: VL('L3').t0, lines: ['The newer one', 'came back first.'] },
  { t0: T.older - 0.14, lines: ['The older one was slow,'] },
  { t0: VL('L4').t0, lines: ['and landed on top.'] },
  { t0: T.responses, lines: ['Responses can arrive', 'out of order.'] },
  { t0: VL('L5').t0, lines: ['Fix one:', 'number each request,'] },
  { t0: T.and5, lines: ['and ignore answers', "that aren't the latest."] },
  { t0: VL('L6').t0, lines: ['Fix two:', 'cancel the old request.'] },
  { t0: T.abort, lines: ['AbortController', 'stops the fetch.'] },
  { t0: VL('L7').t0, lines: ['Building search?'] },
  { t0: T.only, lines: ['Only the newest request', 'may update the screen.'], tEnd: VL('L8').t0 - 0.05 },
  { t0: VL('L8').t0, lines: ['Follow Tensorblue for', 'software explained simply.'], tEnd: 29.7 },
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
  add(T.java1 - 0.06, 'reject');
  add(SHOTS[SH.req] + 0.35, 'type', { soft: true });
  add(T.java2 - 0.06, 'slide', { soft: true }); add(T.then2, 'type', { soft: true }); add(T.js2 - 0.06, 'slide', { soft: true });
  add(T.first - 0.08, 'pop');
  add(T.older - 0.1, 'slide', { soft: true });
  add(T.landed + 0.06, 'drop'); add(T.landed + 0.12, 'reject');
  add(T.responses - 0.1, 'paper');
  add(SHOTS[SH.ids] + 0.08, 'rewind');
  add(T.number - 0.06, 'pop'); add(T.each - 0.05, 'tick');
  add(T.ignore - 0.62, 'slide', { soft: true });
  add(T.answers, 'reject'); add(T.answers + 0.5, 'fall', { soft: true });
  add(T.latest - 0.06, 'confirm');
  add(SHOTS[SH.abort] + 0.08, 'rewind');
  add(T.cancel - 0.25, 'type', { soft: true }); add(T.cancel - 0.02, 'stamp'); add(T.cancel + 0.25, 'unpop');
  add(T.abort - 0.32, 'pop'); add(T.abort - 0.1, 'paper');
  add(SHOTS[SH.pay] + 0.15, 'slide', { soft: true });
  add(T.only - 0.12, 'paper'); add(T.screen - 0.08, 'confirm');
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
export const DEV = { CAM, camAt, SHOTS, SH, T, KEYS, refCam, atScreen, tauAt };
