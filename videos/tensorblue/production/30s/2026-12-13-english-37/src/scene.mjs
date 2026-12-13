// Tensorblue 30s english-37 · episode 01 — "Wi-Fi died at 75%. No restart." (how a big upload resumes after the
// connection drops: the file goes up in chunks and the server confirms each one; when the link dies mid-chunk, the app's
// own byte counter is ahead of what the server kept, so the app asks the server for its offset (tus: HEAD → Upload-Offset)
// and sends from there. Resuming from the app's own count is refused with 409 Conflict.)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every number on screen comes from demo/out/upload-test.json (our test).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, hop, frame } from './toy3d.mjs';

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
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/upload-test.json'), 'utf8'));
const MB = 1e6;
const NCH = TEST.file.chunks, CH_MB = TEST.file.chunkBytes / MB, TOTAL_MB = TEST.file.bytes / MB;
const DROP = TEST.drop.chunk, APP_MB = TEST.drop.appCounterBytes / MB, SRV_MB = TEST.drop.serverConfirmedBytes / MB;
if (NCH !== 10 || CH_MB !== 4 || TOTAL_MB !== 40) throw new Error('test file changed (narration: chunks)');
if (DROP !== 8 || APP_MB !== 30 || SRV_MB !== 28 || TEST.drop.appCounterPercent !== 75 || TEST.drop.serverKeptFromBrokenChunk !== 0) throw new Error('drop changed (narration: 75 %, thirty, twenty-eight)');
if (TEST.receiptsBeforeDrop.map((r) => r.uploadOffset / MB).join() !== '4,8,12,16,20,24,28') throw new Error('receipts changed');
if (TEST.wrongResume.status !== 409 || TEST.wrongResume.uploadOffsetSent !== APP_MB * MB || TEST.wrongResume.serverOffsetAfter !== SRV_MB * MB) throw new Error('wrong resume changed (narration: conflict)');
if (TEST.rightResume.headUploadOffset !== SRV_MB * MB || TEST.rightResume.patches.map((p) => p.uploadOffset / MB).join() !== '32,36,40') throw new Error('right resume changed');
if (!TEST.result.matchesOriginal || TEST.result.bytesSentTwice !== 2 * MB || TEST.result.restartFromZeroWouldResend !== 30 * MB) throw new Error('result changed (narration: two, not thirty, matches)');
const TWICE_MB = TEST.result.bytesSentTwice / MB, RESTART_MB = TEST.result.restartFromZeroWouldResend / MB;
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  amber: '#FFB900', amberDeep: '#A77A06', slab: '#0C1834' };
const T = {
  wifi: VW('L1', 'wi-fi'), drops: VW('L1', 'drops'), seventy: VW('L1', 'seventy-five'), no1: VW('L1', 'no'), restart: VW('L1', 'restart'), how: VW('L1', 'how'),
  each: VW('L2', 'each'), chunk2: VW('L2', 'chunk'), up: VW('L2', 'up'), server2: VW('L2', 'server'), confirms: VW('L2', 'confirms'),
  chunk3: VW('L3', 'chunk'), breaks: VW('L3', 'breaks'), app3: VW('L3', 'app'), counted: VW('L3', 'counted'), thirty3: VW('L3', 'thirty'),
  server3: VW('L3', 'server'), kept: VW('L3', 'kept'), twenty3: VW('L3', 'twenty-eight'),
  resume4: VW('L4', 'resume'), from4: VW('L4', 'from'), count4: VW('L4', 'count'), rejected: VW('L4', 'rejected'), conflict: VW('L4', 'conflict'),
  asks: VW('L5', 'asks'), server5: VW('L5', 'server'), then5: VW('L5', 'then'), sends: VW('L5', 'sends'), twenty5: VW('L5', 'twenty-eight'),
  test: VW('L6', 'test'), two: VW('L6', 'two'), twice: VW('L6', 'twice'), not6: VW('L6', 'not'), thirty6: VW('L6', 'thirty'), file: VW('L6', 'file'), matches: VW('L6', 'matches'),
  building: VW('L7', 'building'), resume7: VW('L7', 'resume'), servers7: VW('L7', "server's"), offset: VW('L7', 'offset'), not7: VW('L7', 'not'), counter: VW('L7', 'counter'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0, VL('L7').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, send: 1, drop: 2, wrong: 3, ask: 4, proof: 5, pay: 6, cta: 7 };
const WIPES = [SHOTS[SH.send], SHOTS[SH.proof], SHOTS[SH.pay]];       // send → drop → wrong → ask is one continuous bench
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.pay);

// ---- the upload timeline (bench shots) ----
// first pass: chunks 1-7 fly to the server and land; chunk 8 leaves and breaks halfway (on "breaks").
// resume: chunks 8, 9, 10 fly on "sends".
const FLY = [];
for (let k = 1; k <= 7; k++) FLY.push({ k, t0: T.chunk2 - 0.04 + (k - 1) * 0.27, d: 0.5 });
const BREAK_AT = T.breaks, B_T0 = T.chunk3 - 0.05;
FLY.push({ k: DROP, t0: B_T0, d: 2 * (BREAK_AT - B_T0), breaks: true });
for (let k = DROP; k <= NCH; k++) FLY.push({ k, t0: T.sends - 0.08 + (k - DROP) * 0.25, d: 0.45, resend: true });
const WIFI_BACK = T.resume4 - 0.12;                                     // the link comes back as the app tries to resume
const ASK_GO = T.asks - 0.06, ASK_D = 0.5, ANS_GO = T.server5 + 0.05, ANS_D = 0.5, ANS_LAND = ANS_GO + ANS_D;
const WRONG_GO = T.from4 - 0.05, WRONG_D = T.rejected - 0.02 - WRONG_GO;
// the app's own byte counter (bytes written so far) and the server's confirmed offset, in MB
function appMB(t) {
  if (t < SHOTS[SH.send]) return APP_MB;                                // the hook shows the moment of the drop
  if (t >= ANS_LAND) return SRV_MB + FLY.filter((f) => f.resend).reduce((s, f) => s + CH_MB * clamp((t - f.t0) / f.d), 0);
  return FLY.filter((f) => !f.resend).reduce((s, f) => s + CH_MB * (f.breaks ? Math.min(0.5, clamp((t - f.t0) / f.d)) : clamp((t - f.t0) / f.d)), 0);
}
const landed = (f, t) => t >= f.t0 + f.d;
function srvMB(t) {
  if (t < SHOTS[SH.send]) return SRV_MB;
  return FLY.filter((f) => !f.breaks && landed(f, t)).length * CH_MB;
}
const wifiOn = (t) => t >= SHOTS[SH.send] && (t < BREAK_AT || t >= WIFI_BACK);
if (Math.round(appMB(BREAK_AT + 0.01)) !== APP_MB || srvMB(BREAK_AT + 0.01) !== SRV_MB || srvMB(29) !== TOTAL_MB || Math.round(appMB(ANS_LAND + 0.01)) !== SRV_MB) throw new Error('bench counters disagree with the test');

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
// our own Wi-Fi glyph (three arcs and a dot), optionally struck through
function wifiGlyph(g, cx, cy, s, col, off = false) {
  g.save(); g.translate(cx, cy); g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round'; g.lineWidth = s * 0.13;
  for (const r of [0.34, 0.62, 0.9]) { g.beginPath(); g.arc(0, s * 0.42, r * s, -Math.PI * 0.75, -Math.PI * 0.25); g.stroke(); }
  g.beginPath(); g.arc(0, s * 0.42, s * 0.1, 0, Math.PI * 2); g.fill();
  if (off) { g.lineWidth = s * 0.14; g.beginPath(); g.moveTo(-s * 0.62, -s * 0.5); g.lineTo(s * 0.62, s * 0.56); g.stroke(); }
  g.restore();
}
// the upload screen (our generic design, no real app's UI): status pill, "Uploading", the counter plate, the bar, the chunk tray
const PHONE_TW = 800, PHONE_TH = 1640, PLATE_Y = 575, BAR_Y = 782, GRID_Y = [1080, 1250], GRID_X = [160, 280, 400, 520, 640];
const upTex = cached('up', PHONE_TW, PHONE_TH, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h);
  g.fillStyle = K.white; g.font = '64px IDXB'; g.textAlign = 'left'; g.fillText('Uploading', 46, 262);
  g.fillStyle = K.surface; rr(g, 30, 310, w - 60, 520, 40); g.fill();
  g.fillStyle = K.gray; g.font = '44px InterSB'; g.fillText('trip-video.mp4', 70, 382);
  g.textAlign = 'right'; g.fillText(`${TOTAL_MB} MB`, w - 70, 382);
  g.fillStyle = K.surface2; rr(g, 70, BAR_Y - 16, w - 140, 32, 16); g.fill();
  g.fillStyle = K.surface; rr(g, 30, 870, w - 60, 560, 40); g.fill();
  g.fillStyle = K.gray; g.font = '44px InterSB'; g.textAlign = 'left'; g.fillText(`${NCH} chunks × ${CH_MB} MB`, 70, 950);
  for (const y of GRID_Y) for (const x of GRID_X) { g.fillStyle = K.surface2; rr(g, x - 52, y - 52, 104, 104, 14); g.fill(); }
});
const wifiTex = (on) => cached(`wifi|${on}`, 860, 208, (g, w, h) => {
  g.fillStyle = on ? K.blue : K.red; g.fillRect(0, 0, w, h); wifiGlyph(g, 130, 86, 112, K.white, !on);
  g.fillStyle = K.white; g.font = '88px IDB'; g.textAlign = 'left'; g.fillText(on ? 'Wi-Fi on' : 'No Wi-Fi', 236, 136);
});
const plateTex = (label, value, col = K.white) => cached(`plate|${label}|${value}|${col}`, 900, 330, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
  g.fillStyle = K.gray; g.font = '60px InterSB'; g.textAlign = 'center'; g.fillText(label, w / 2, 82);
  g.fillStyle = col; g.font = '188px JBM'; g.fillText(value, w / 2, h - 52);
});
// the server: a status band and ten bays, laid out like the phone's chunk tray
const SV = { p: [0.46, 0.42, -1.0], w: 1.1, h: 0.84, d: 0.8, yaw: -0.26 };
const SV_PX = 1000 / SV.w, BAY_DX = 0.19, BAY_Y = [0.04, -0.2], BAY_S = 0.17;
const serverTex = cached('server', 1000, Math.round(SV.h * SV_PX), (g, w, h) => {
  g.fillStyle = K.slab; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) { g.fillStyle = i === 0 ? K.green : K.blueDeep; g.beginPath(); g.arc(80 + i * 56, 96, 18, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = K.pale; g.font = '92px IDXB'; g.textAlign = 'right'; g.fillText('server', w - 60, 126);
  for (const ly of BAY_Y) for (let c = 0; c < 5; c++) {
    const cx = w / 2 + (c - 2) * BAY_DX * SV_PX, cy = h / 2 - ly * SV_PX, s = BAY_S * SV_PX;
    g.fillStyle = K.surface2; rr(g, cx - s / 2, cy - s / 2, s, s, 16); g.fill();
  }
});
const cubeTex = (k, mode) => cached(`cube|${k}|${mode}`, 200, 200, (g, w, h) => {
  g.fillStyle = mode === 'ok' ? K.green : K.blue; g.fillRect(0, 0, w, h);
  g.fillStyle = mode === 'ok' ? K.ink : K.white; g.font = `${k > 9 ? 96 : 118}px JBM`; g.textAlign = 'center'; g.fillText(String(k), w / 2, 142);
});
const tokenTex = (str, bg, fg) => cached(`tok|${str}|${bg}`, 640, 170, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = '86px IDXB'; g.textAlign = 'center'; g.fillText(str, w / 2, 116);
});
const stampTex = cached('409', 620, 170, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '88px IDXB'; g.textAlign = 'center'; g.fillText('409 Conflict', w / 2, 116);
});
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
const crossTex = cached('cross', 300, 300, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.strokeStyle = K.white; g.lineWidth = 40; g.lineCap = 'round';
  g.beginPath(); g.moveTo(85, 85); g.lineTo(215, 215); g.moveTo(215, 85); g.lineTo(85, 215); g.stroke();
});
// proof cards
const testTex = cached('test', 1200, 250, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.blue; g.font = '72px IDXB'; g.fillText('our test', w / 2, 96);
  g.fillStyle = K.pale; g.font = '62px InterSB'; g.fillText(`${TOTAL_MB} MB · ${NCH} chunks · cut in chunk ${DROP}`, w / 2, 190);
});
const tagTex = (l1, l2, col) => cached(`tag|${l1}|${l2}`, 720, 260, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.pale; g.font = '64px InterSB'; g.fillText(l1, w / 2, 92);
  g.fillStyle = col; g.font = '104px IDXB'; g.fillText(l2, w / 2, 214);
});
const shaTex = cached('sha', 760, 330, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.pale; g.font = '56px InterSB'; g.fillText('server copy vs original', w / 2, 82);
  g.fillStyle = K.gray; g.font = '58px JBM'; g.fillText(`SHA-256 ${TEST.result.serverFileSha256.slice(0, 8)}…`, w / 2, 168);
  g.fillStyle = K.green; g.font = '108px IDXB'; g.fillText('match', w / 2, 290);
});
// payoff cards
const ruleTex = (label, value, sub, col) => cached(`rule|${label}|${value}`, 900, 420, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  g.fillStyle = K.pale; g.font = '64px InterSB'; g.fillText(label, w / 2, 96);
  g.fillStyle = col; g.font = '176px JBM'; g.fillText(value, w / 2, 280);
  g.fillStyle = K.gray; g.font = '50px JBM'; g.fillText(sub, w / 2, 372);
});
const srcTex = cached('src', 1100, 130, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h); g.fillStyle = K.gray; g.font = '54px InterSB'; g.textAlign = 'center';
  g.fillText('rule: tus 1.0.0 · Google Drive upload docs', w / 2, 86);
});

// ================================= world helpers =================================
function paintList(ctx, cam, L) { L.sort((a, b) => (a.layer || 0) - (b.layer || 0) || project(cam, b.p).z - project(cam, a.p).z); for (const d of L) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0, shadowY } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * Math.max(w * Math.abs(Math.cos(roll)), h * Math.abs(Math.sin(roll))) * scale * sx, 0.16 * scale + 0.04, shadowK * alpha * Math.max(0, 1 - (shadowY ?? p[1]) / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const refCam = (c) => camera(c.eye, c.at, 46, CX, c.cy);
function card(L, cam, ref, sx, sy, z, pxW, tex, o = {}) {
  const k = o.scale ?? 1; if (k <= 0.01) return;
  const w = pxW * z / ref.focal, h = w * tex.height / tex.width, fc = facing(ref);
  box(L, cam, atScreen(ref, sx, sy, z), { w, h, depth: o.depth ?? 0.05, tex, color: o.color ?? K.surface, side: o.side ?? K.surface2, scale: k, shadowK: 0, gloss: o.gloss ?? 0.2,
    layer: o.layer ?? 8, pitch: fc.pitch + (o.pitch || 0), yaw: fc.yaw + (o.yaw || 0), roll: o.roll || 0, sx: o.sx ?? 1, sy: o.sy ?? 1, edge: o.edge, edgeW: o.edgeW, alpha: o.alpha ?? 1 });
}
const chip = (L, cam, p, ok, s, k, o = {}) => box(L, cam, p, { w: s, h: s, depth: 0.06, tex: ok ? tickTex : crossTex, color: ok ? K.green : K.red, side: ok ? K.greenDeep : K.redDeep,
  scale: k, shadowK: 0, layer: o.layer ?? 6, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0 });
const pulse = (t, t0, d = 0.6) => Math.sin(Math.PI * ev(t, t0, d));
const glowEdge = (k, rgb = '255,255,255') => (k > 0.04 ? `rgba(${rgb},${k.toFixed(3)})` : null);

// ---- the objects ----
// the phone: upload screen + status pill + counter plate + progress bar + the chunk tray (cubes still to send)
const PH = { p: [-0.58, 0.62, 0.5], w: 0.6, yaw: 0.24 };
const PH_H = PH.w * PHONE_TH / PHONE_TW;
const scr = (w, h) => (tx, ty, z) => [(tx / PHONE_TW - 0.5) * w * 0.92, (0.5 - ty / PHONE_TH) * h * 0.95, z];
const PLATE_K = 0.98, PLATE_Z = 0.09, CUBE_PH = 0.085, CUBE_SV = 0.15, ARC_H = 0.72;
const gridAt = (k) => [GRID_X[(k - 1) % 5], GRID_Y[Math.floor((k - 1) / 5)]];
function phone(L, cam, p, o) {
  const k = o.scale ?? 1; if (k <= 0.01) return null;
  const w = o.w, h = w * PHONE_TH / PHONE_TW, yaw = o.yaw || 0, roll = o.roll || 0, lay = o.layer ?? 2;
  box(L, cam, p, { w, h, depth: 0.1, tex: upTex, color: K.ink, side: '#1A2A48', yaw, roll, scale: k, shadowK: 0.45, gloss: 0.25,
    layer: lay, edge: '#2A3A58', edgeW: 3, pts: rrectPts(w, h, w * 0.12, 5), texW: w * 0.92, texH: h * 0.95 });
  const X = frame({ p, yaw, roll, sx: k, sy: k }), at = scr(w, h);
  // status pill (raised): blue "Wi-Fi on" / red "No Wi-Fi"; it lifts when the status changes
  const pw2 = w * 0.92 * 430 / 800, ph2 = h * 0.95 * 104 / 1640, gl = o.pillGlow || 0;
  box(L, cam, X(at(255, 92, lerp(0.06, 0.12, gl))), { w: pw2, h: ph2, depth: 0.03, tex: wifiTex(o.wifi), color: o.wifi ? K.blue : K.red, side: o.wifi ? K.blueDeep : K.redDeep, yaw, roll,
    scale: k * (1 + 0.14 * gl), shadowK: 0, gloss: 0.3, layer: lay + 1, edge: glowEdge(gl), edgeW: 7, pts: rrectPts(pw2, ph2, ph2 / 2 * 0.98, 6) });
  // the app's counter plate
  const pw = w * PLATE_K, ph = pw * 330 / 900;
  box(L, cam, X(at(400, PLATE_Y, PLATE_Z)), { w: pw, h: ph, depth: 0.05, tex: plateTex(`sent · ${Math.round(o.mb / TOTAL_MB * 100)}%`, `${Math.floor(o.mb + 1e-6)} MB`, o.plateCol || K.white),
    color: K.surface, side: K.slab, yaw, roll, scale: k, sy: o.flip ?? 1, shadowK: 0, gloss: 0.3, layer: lay + 1, edge: o.plateEdge, edgeW: 8 });
  // progress bar (the app's own count)
  const bw = w * 0.92 * (660 / PHONE_TW), bh = w * 0.034, f = clamp(o.mb / TOTAL_MB);
  if (f > 0.01) { const c = at(400, BAR_Y, 0.065); box(L, cam, X([c[0] - bw * (1 - f) / 2, c[1], c[2]]), { w: bw * f, h: bh, depth: 0.02, color: o.wifi ? K.blue : K.amber, side: o.wifi ? K.blueDeep : K.amberDeep,
    yaw, roll, scale: k, shadowK: 0, gloss: 0.2, layer: lay + 1, pts: rrectPts(bw * f, bh, Math.min(bh / 2, bw * f / 2) * 0.98, 3) }); }
  // the chunk tray: cubes not yet sent sit on the screen
  for (let c = 1; c <= NCH; c++) {
    const s = o.tray ? o.tray(c) : 0; if (s <= 0.01) continue;
    const [tx, ty] = gridAt(c);
    box(L, cam, X(at(tx, ty, 0.05 + CUBE_PH / 2)), { w: CUBE_PH, h: CUBE_PH, depth: CUBE_PH * 0.8, tex: cubeTex(c, 'send'), color: K.blue, side: K.blueDeep, yaw, roll, scale: k * s, shadowK: 0, gloss: 0.3, layer: lay + 1 });
  }
  return { X, at };
}
const phX = frame({ p: PH.p, yaw: PH.yaw });
const PH_AT = scr(PH.w, PH_H);
const PHONE_PLATE = phX(PH_AT(400, PLATE_Y, PLATE_Z + 0.1));
const trayP = (k) => phX(PH_AT(...gridAt(k), 0.05 + CUBE_PH / 2));
// the server with its bays and its "confirmed" panel (the Upload-Offset it would report)
const svX = frame({ p: SV.p, yaw: SV.yaw });
const bayP = (k) => svX([((k - 1) % 5 - 2) * BAY_DX, BAY_Y[Math.floor((k - 1) / 5)], SV.d / 2 + 0.06]);
const PANEL = { w: 0.86, h: 0.86 * 330 / 900 };
const PANEL_AT = svX([0, SV.h / 2 + PANEL.h / 2 + 0.05, 0.08]);
const PANEL_FRONT = svX([0, SV.h / 2 + PANEL.h / 2 + 0.05, 0.25]);
function server(L, cam, o = {}) {
  box(L, cam, SV.p, { w: SV.w, h: SV.h, depth: SV.d, tex: serverTex, color: K.slab, side: K.surface2, yaw: SV.yaw, shadowK: 0.5, gloss: 0.2, layer: 1,
    edge: o.edge || '#1F3050', edgeW: o.edge ? 9 : 3, texW: SV.w, texH: SV.h });
  box(L, cam, PANEL_AT, { w: PANEL.w, h: PANEL.h, depth: 0.05, tex: plateTex('confirmed', `${o.mb} MB`, o.panelCol || K.green), color: K.surface, side: K.slab, yaw: SV.yaw,
    sy: o.flip ?? 1, shadowK: 0, gloss: 0.3, layer: 2, edge: o.panelEdge, edgeW: 8 });
}
const cube = (L, cam, p, k, mode, o = {}) => box(L, cam, p, { w: o.s ?? CUBE_SV, h: o.s ?? CUBE_SV, depth: (o.s ?? CUBE_SV) * 0.8, tex: cubeTex(k, mode), color: mode === 'ok' ? K.green : K.blue,
  side: mode === 'ok' ? K.greenDeep : K.blueDeep, yaw: o.yaw ?? 0, roll: o.roll || 0, pitch: o.pitch || 0, scale: o.scale ?? 1, shadowK: o.shadowK ?? 0.3, gloss: 0.3, layer: o.layer ?? 4,
  edge: o.edge, edgeW: o.edgeW ?? 6, alpha: o.alpha ?? 1, sx: o.sx ?? 1, texW: o.texW, pts: o.pts });
// a flying chunk: grows from tray size to bay size along a hop
function flight(L, cam, f, t) {
  const u = clamp((t - f.t0) / f.d); if (u <= 0 || u >= 1) return;
  const a = trayP(f.k), b = bayP(f.k);
  cube(L, cam, hop(a, b, ARC_H, ease(u)), f.k, 'send', { s: lerp(CUBE_PH, CUBE_SV, ease(u)), yaw: lerp(PH.yaw, SV.yaw, u), roll: -0.5 * Math.sin(Math.PI * u), layer: 5, shadowK: 0.25 });
}
// the broken chunk: one cube cracked into a left and a right half (each half keeps its half of the number)
const halfPts = (s, sgn) => (sgn < 0 ? [[-s / 2, -s / 2], [0, -s / 2], [0, s / 2], [-s / 2, s / 2]] : [[0, -s / 2], [s / 2, -s / 2], [s / 2, s / 2], [0, s / 2]]);
function halves(L, cam, c, s, o) {
  for (const sgn of [-1, 1]) {
    const p = [c[0] + sgn * (o.gap + (o.drift || 0)), c[1] - (o.down?.[sgn] || 0), c[2] + (o.dz || 0)];
    box(L, cam, p, { w: s, h: s, depth: s * 0.8, tex: cubeTex(DROP, 'send'), color: K.blue, side: K.blueDeep, roll: -sgn * o.tilt, yaw: o.yaw || 0,
      shadowK: o.shadowK ?? 0.3, gloss: 0.25, layer: 5, edge: K.red, edgeW: 6, alpha: o.alpha ?? 1, pts: halfPts(s, sgn) });
  }
}
const BREAK_P = (() => hop(trayP(DROP), bayP(DROP), ARC_H, ease(0.5)))();
function brokenHalves(L, cam, t, o = {}) {
  const s = CUBE_SV * 1.05;
  const split = o.frozen != null ? o.frozen : ev(t, BREAK_AT - 0.02, 0.3);
  const fall = o.frozen != null ? 0 : ev(t, BREAK_AT + 0.2, 0.6);
  const gone = o.frozen != null ? 0 : ev(t, BREAK_AT + 1.4, 0.5);
  if (gone >= 1) return;
  const y = lerp(BREAK_P[1], s * 0.5, easeIn(fall));
  halves(L, cam, [BREAK_P[0], y, BREAK_P[2]], s, { gap: 0.012 + 0.03 * easeOut(split), drift: 0.1 * fall, dz: 0.05 * fall, tilt: 0.3 * easeOut(split) + 1.1 * easeIn(fall), yaw: SV.yaw * 0.5, alpha: 1 - gone });
}

// ================================= shots =================================
// 0 hook (frame 0 = the thumbnail). A: the phone close-up at the moment of the drop: "No Wi-Fi", 30 MB / 75 % sent,
// chunk 8 broken in the air. B: the whole bench: the phone, chunk 8 broken mid-air, the server with 7 chunks confirmed.
const HOOK_PH = { p: [0.0, 0.66, 0.0], w: 0.64, yaw: 0.16 };
const HOOK_BREAK = [0.47, 1.06, 0.14];
function buildHook(L, cam, t) {
  const pg = pulse(t, T.wifi - 0.05, 0.5), pc = pulse(t, T.seventy - 0.05, 0.6);
  const wob = t > T.how - 0.05 ? Math.sin(clamp((t - T.how + 0.05) / 0.6) * Math.PI * 3) * 0.045 * (1 - ev(t, T.how + 0.15, 0.5)) : 0;
  const tray = (c) => (c > DROP ? 1 : 0);
  if (HOOK_VARIANT === 'B') {
    phone(L, cam, PH.p, { w: PH.w, yaw: PH.yaw, wifi: false, mb: APP_MB, tray, pillGlow: pg, plateEdge: glowEdge(pc, '255,185,0') });
    server(L, cam, { mb: SRV_MB });
    for (let k = 1; k < DROP; k++) cube(L, cam, bayP(k), k, 'ok', { yaw: SV.yaw, shadowK: 0 });
    brokenHalves(L, cam, t, { frozen: 0.55 + 0.25 * ev(t, 0, 3.5) });
    return;
  }
  const P = phone(L, cam, HOOK_PH.p, { w: HOOK_PH.w, yaw: HOOK_PH.yaw, roll: wob, wifi: false, mb: APP_MB, tray, pillGlow: pg, plateEdge: glowEdge(pc, '255,185,0') });
  // chunk 8, just broken, beside the phone
  const sp = 0.6 + 0.4 * ev(t, 0, 3.5);
  halves(L, cam, HOOK_BREAK, 0.2, { gap: 0.012 + 0.035 * sp, tilt: 0.32 * sp - wob, yaw: -0.25, shadowK: 0.25 });
  return P;
}
// 1-4: the bench (one continuous set)
function buildBench(L, cam, t, i) {
  const wifi = wifiOn(t);
  const pg = Math.max(pulse(t, BREAK_AT - 0.05, 0.6), pulse(t, WIFI_BACK - 0.05, 0.6));
  // the app's plate: amber glow on "thirty"; after the server's answer lands it shows the server's number (green flash)
  const ansFlip = ev(t, ANS_LAND - 0.1, 0.3);
  const plateEdge = glowEdge(Math.max(pulse(t, T.thirty3 - 0.05, 0.8)), '255,185,0') || glowEdge(pulse(t, ANS_LAND - 0.1, 0.8), '5,223,114');
  const flipK = (f) => Math.max(0.02, Math.abs(Math.cos(Math.PI * clamp(f))));
  // tray: cube c sits on the phone until it leaves; chunk 8 pops back after the break ("the app still has the file")
  const back8 = back(ev(t, BREAK_AT + 1.0, 0.35));
  const tray = (c) => {
    const fs = FLY.filter((f) => f.k === c), first = fs[0], again = fs.find((f) => f.resend);
    if (t < first.t0) return 1;
    if (c === DROP) return t < (again?.t0 ?? 1e9) ? back8 : 0;
    if (again) return t < again.t0 ? 1 : 0;
    return 0;
  };
  phone(L, cam, PH.p, { w: PH.w, yaw: PH.yaw, wifi, mb: appMB(t), tray, pillGlow: pg, plateEdge, flip: ansFlip > 0 && ansFlip < 1 ? flipK(ansFlip) : 1 });
  // the server: confirmed offset on its panel (green flash on each landing, on "confirms" and on "twenty-eight")
  const lastLand = FLY.filter((f) => !f.breaks && landed(f, t)).map((f) => f.t0 + f.d).pop() ?? -9;
  const pe = Math.max(pulse(t, lastLand - 0.02, 0.35) * 0.8, pulse(t, T.confirms - 0.05, 0.7), pulse(t, T.twenty3 - 0.05, 0.8), pulse(t, ANS_GO - 0.1, 0.6));
  const red = pulse(t, T.rejected - 0.05, 0.9);
  server(L, cam, { mb: srvMB(t), panelEdge: red > 0.05 ? glowEdge(red, '251,44,54') : glowEdge(pe, '5,223,114') });
  // confirmed cubes in their bays (blue on landing, turning green = confirmed)
  for (const f of FLY) {
    if (f.breaks || !landed(f, t)) continue;
    const g = ev(t, f.t0 + f.d, 0.18);
    cube(L, cam, bayP(f.k), f.k, g > 0.5 ? 'ok' : 'send', { yaw: SV.yaw, shadowK: 0, scale: 1 + 0.18 * Math.sin(Math.PI * g), layer: 3 });
  }
  for (const f of FLY) if (!f.breaks) flight(L, cam, f, t);
  // chunk 8, first try: flies up to the middle and breaks there
  const b = FLY.find((f) => f.breaks);
  if (t >= b.t0 && t < BREAK_AT) flight(L, cam, b, t);
  if (t >= BREAK_AT - 0.02) brokenHalves(L, cam, t);
  if (t >= BREAK_AT - 0.02 && t < BREAK_AT + 1.2) chip(L, cam, [BREAK_P[0], BREAK_P[1] + 0.24, BREAK_P[2] + 0.1], false, 0.16, back(ev(t, BREAK_AT, 0.25)) * (1 - ev(t, BREAK_AT + 0.9, 0.3)), { layer: 7 });
  // "Resume from the app's count?": an amber "from 30 MB" token hops to the server and is refused (409)
  const TOK_W = 0.5, TOK_H = TOK_W * 170 / 640;
  const uw = ev(t, WRONG_GO, WRONG_D), bounce = ev(t, T.rejected - 0.02, 0.55), wgone = ev(t, T.rejected + 0.45, 0.3);
  if (uw > 0 && wgone < 1) {
    let p = hop(PHONE_PLATE, PANEL_FRONT, 0.35, ease(uw));
    if (bounce > 0) p = hop(PANEL_FRONT, [PANEL_FRONT[0] - 0.45, 0.12, PANEL_FRONT[2] + 0.35], 0.2, easeIn(bounce));
    box(L, cam, p, { w: TOK_W, h: TOK_H, depth: 0.05, tex: tokenTex(`from ${APP_MB} MB`, K.amber, K.ink), color: K.amber, side: K.amberDeep, roll: 0.3 * Math.sin(Math.PI * uw) + 1.2 * bounce,
      yaw: SV.yaw * uw, shadowK: 0.25, gloss: 0.3, layer: 8, alpha: 1 - wgone });
  }
  const stK = back(ev(t, T.conflict - 0.06, 0.3)) * (1 - ev(t, SHOTS[SH.ask] + 0.15, 0.25));
  if (stK > 0.01) box(L, cam, svX([0.02, SV.h / 2 + PANEL.h * 0.12, 0.32]), { w: 0.62, h: 0.62 * 170 / 620, depth: 0.04, tex: stampTex, color: K.red, side: K.redDeep, yaw: SV.yaw, roll: 0.1,
    scale: stK * (1 + 0.4 * (1 - easeOut(ev(t, T.conflict - 0.06, 0.3)))), shadowK: 0, layer: 9 });
  // "So it asks the server": a blue "how much?" token goes up; the server answers with a green "28 MB" token
  const ua = ev(t, ASK_GO, ASK_D), un = ev(t, ANS_GO, ANS_D);
  if (ua > 0 && ua < 1) box(L, cam, hop(PHONE_PLATE, PANEL_FRONT, 0.35, ease(ua)), { w: TOK_W, h: TOK_H, depth: 0.05, tex: tokenTex('how much?', K.blue, K.white), color: K.blue, side: K.blueDeep,
    roll: 0.25 * Math.sin(Math.PI * ua), yaw: lerp(PH.yaw, SV.yaw, ua), shadowK: 0.25, gloss: 0.3, layer: 8, scale: 1 - 0.3 * easeIn(ev(t, ASK_GO + ASK_D * 0.8, ASK_D * 0.2)) });
  if (un > 0 && un < 1) box(L, cam, hop(PANEL_FRONT, PHONE_PLATE, 0.35, ease(un)), { w: TOK_W, h: TOK_H, depth: 0.05, tex: tokenTex(`${SRV_MB} MB`, K.green, K.ink), color: K.green, side: K.greenDeep,
    roll: -0.25 * Math.sin(Math.PI * un), yaw: lerp(SV.yaw, PH.yaw, un), shadowK: 0.25, gloss: 0.3, layer: 8 });
  // done: a green check over the server when the last chunk lands
  const last = FLY[FLY.length - 1], dk = back(ev(t, last.t0 + last.d, 0.3));
  if (dk > 0.01) chip(L, cam, svX([-PANEL.w / 2 - 0.02, SV.h / 2 + PANEL.h + 0.1, 0.12]), true, 0.2, dk, { yaw: SV.yaw, layer: 7 });
}
// 5 proof: what had to be sent twice. Right: our resume (2 MB, one brick). Left: starting over (30 MB, 15 bricks of 2 MB).
const BRICK = { w: 0.6, h: 0.084, d: 0.38 }, TOWER_X = [-0.52, 0.52], TOWER_Z = 0;
const N_RESTART = RESTART_MB / TWICE_MB;                                // 15 bricks of 2 MB
function buildProof(L, cam, t) {
  const ref = refCam(CAM.proof);
  card(L, cam, ref, 510, 812, 3.2, 700, testTex, { scale: back(ev(t, T.test - 0.15, 0.35)), color: K.navy, side: K.surface2, layer: 8 });
  // right: one green brick drops in on "two"
  const d1 = ev(t, T.two - 0.08, 0.35);
  if (d1 > 0) box(L, cam, [TOWER_X[1], BRICK.h / 2 + (1 - easeIn(d1)) * 1.2, TOWER_Z], { w: BRICK.w, h: BRICK.h, depth: BRICK.d, color: K.green, side: K.greenDeep, shadowK: 0.5, gloss: 0.3, layer: 2,
    edge: glowEdge(pulse(t, T.twice - 0.05, 0.6)), edgeW: 6, scale: 1 });
  // left: 15 grey bricks stack up fast on "not thirty"
  for (let j = 0; j < N_RESTART; j++) {
    const dj = ev(t, T.not6 - 0.1 + j * 0.045, 0.22); if (dj <= 0) continue;
    box(L, cam, [TOWER_X[0], BRICK.h / 2 + j * BRICK.h + (1 - easeIn(dj)) * 0.22, TOWER_Z], { w: BRICK.w, h: BRICK.h * 0.96, depth: BRICK.d, color: K.grayDark, side: '#4E5868', shadowK: j === 0 ? 0.5 : 0, alpha: clamp(dj * 3),
      gloss: 0.2, layer: 2, sortP: [TOWER_X[0], j * BRICK.h, TOWER_Z] });
  }
  card(L, cam, ref, 300, 1438, 3.0, 340, tagTex('start over', `${RESTART_MB} MB again`, K.red), { scale: back(ev(t, T.not6 + 0.1, 0.35)), color: K.navy, side: K.surface2, layer: 8, yaw: 0.15 });
  card(L, cam, ref, 720, 1438, 3.0, 340, tagTex('ask the server', `${TWICE_MB} MB again`, K.green), { scale: back(ev(t, T.two + 0.1, 0.35)), color: K.navy, side: K.surface2, layer: 8, yaw: -0.15 });
  // "File matches": the server's copy hashes the same as the original
  const mk = back(ev(t, T.file - 0.1, 0.35));
  card(L, cam, ref, 705, 1080, 2.9, 350, shaTex, { scale: mk, color: K.navy, side: K.surface2, layer: 9, yaw: -0.12, edge: glowEdge(pulse(t, T.matches - 0.05, 0.7), '5,223,114'), edgeW: 7 });
  if (mk > 0.01) chip(L, cam, atScreen(ref, 852, 986, 2.8), true, 0.12, back(ev(t, T.matches - 0.05, 0.3)), { ...facing(ref), layer: 10 });
}
// 6 payoff: the builder's rule. Two cards: the server's offset (✓) and the app's own counter (✗, it tips over and falls).
function buildPay(L, cam, t) {
  const ref = refCam(CAM.pay);
  const inA = ev(t, SHOTS[SH.pay] + 0.15, 0.45), inB = ev(t, SHOTS[SH.pay] + 0.3, 0.45);
  const okK = back(ev(t, T.offset - 0.05, 0.3)), xK = back(ev(t, T.counter - 0.06, 0.3)), tip = ev(t, T.counter + 0.35, 0.7);
  const ga = pulse(t, T.servers7 - 0.05, 0.9);
  card(L, cam, ref, lerp(560, 470, easeOut(inA)), 900, 3.0, 560, ruleTex("server's offset", `${SRV_MB} MB`, 'HEAD → Upload-Offset', K.green), { color: K.surface, side: K.slab, layer: 6, yaw: 0.18, scale: back(inA),
    edge: glowEdge(Math.max(ga, okK > 0.5 ? 0.85 : 0), '5,223,114'), edgeW: 8 });
  if (okK > 0.01) chip(L, cam, atScreen(ref, 820, 900, 2.8), true, 0.2, okK, { ...facing(ref), layer: 9 });
  const fall = easeIn(tip);
  card(L, cam, ref, lerp(380, 470, easeOut(inB)), 1215 + 260 * fall, 3.0, 560, ruleTex('your counter', `${APP_MB} MB`, 'bytes you wrote', K.amber), { color: K.surface, side: K.slab, layer: 5, yaw: -0.18, scale: back(inB),
    pitch: -1.3 * fall, roll: 0.25 * fall, alpha: 1 - ev(t, T.counter + 0.8, 0.3), edge: xK > 0.5 ? glowEdge(0.9 * (1 - tip), '251,44,54') : null, edgeW: 8 });
  if (xK > 0.01 && tip < 1) chip(L, cam, atScreen(ref, 820, 1215 + 200 * fall, 2.8), false, 0.2, xK * (1 - tip), { ...facing(ref), layer: 9 });
  card(L, cam, ref, 510, 1452, 3.2, 620, srcTex, { scale: back(ev(t, T.offset + 0.3, 0.35)), color: K.navy, side: K.surface2, layer: 4 });
}

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const pushCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, ease(k)), at: mix3(a.at, b.at, ease(clamp(k * 1.7))), cy: lerp(a.cy, b.cy, ease(k)) });   // the aim leads the dolly
const look = (at, dir, d, cy) => { const l = Math.hypot(...dir); return { eye: at.map((v, i) => v + dir[i] / l * d), at, cy }; };
const CAM = {                                                           // fitted with fitcam.mjs (key points fill the stage box below the headline)
  hookA: [{ eye: [-0.074, 1.17, 1.983], at: [0.154, 0.79, 0.086], cy: 1165 }, { eye: [0.085, 1.126, 1.918], at: [0.158, 0.797, 0.089], cy: 1165 }],
  hookB: [{ eye: [-0.169, 2.057, 2.778], at: [-0.169, 0.552, -0.232], cy: 1165 }, { eye: [-0.04, 2.049, 2.858], at: [-0.164, 0.564, -0.234], cy: 1165 }],
  bench: { eye: [-0.171, 2.071, 2.729], at: [-0.171, 0.585, -0.244], cy: 1135 },
  drop: { eye: [-0.095, 2.107, 2.73], at: [-0.186, 0.743, -0.3], cy: 1125 },
  wrong: { eye: [-0.338, 2.093, 2.58], at: [-0.158, 0.651, -0.423], cy: 1135 },
  ask: { eye: [-0.109, 2.1, 2.771], at: [-0.172, 0.531, -0.366], cy: 1135 },
  proof: { eye: [-0.041, 1.653, 3.412], at: [-0.041, 0.606, -0.081], cy: 1135 },
  pay: look([0, 1.0, 0], [0, 0.2, 1], 4.0, 1110),
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(...(HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA), ease(ev(t, ...span(i))));
  else if (i === SH.send) c = orbit(CAM.bench, lerp(-0.04, 0.02, ease(ev(t, ...span(i)))));
  else if (i === SH.drop) c = pushCam(orbit(CAM.bench, 0.02), CAM.drop, ev(t, SHOTS[i], 1.0));
  else if (i === SH.wrong) c = pushCam(CAM.drop, CAM.wrong, ev(t, SHOTS[i], 0.8));
  else if (i === SH.ask) c = pushCam(CAM.wrong, CAM.ask, ev(t, SHOTS[i], 0.8));
  else if (i === SH.proof) c = orbit(CAM.proof, lerp(0.05, -0.04, ease(ev(t, ...span(i)))));
  else c = orbit(CAM.pay, lerp(0.03, -0.03, ease(ev(t, ...span(i)))));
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
  else if (i === SH.proof) buildProof(L, cam, t);
  else if (i === SH.pay) buildPay(L, cam, t);
  else buildBench(L, cam, t, i);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;
const WIPE_END = (j) => SHOTS[j] + 0.25 + 0.02;                        // a headline never rises while the blue wipe band crosses it
const HOOK_MAXW = 800;
export const HOOK_LINES = ['WI-FI DIED AT 75%', 'NO RESTART'];
if (TEST.drop.appCounterPercent !== 75) throw new Error('hook percent');
function headlines(ctx, t) {
  if (t < SHOTS[SH.send] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.send] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.green, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl(`${NCH} CHUNKS`, 620, 124, Math.max(T.each - 0.06, WIPE_END(SH.send)), { t1: T.server2 - 0.4, color: K.blue });
  hl('SERVER CONFIRMS', 620, 120, T.server2 - 0.06, { t1: SHOTS[SH.drop] - HEAD_OUT, color: K.green });
  hl(`CHUNK ${DROP} BREAKS`, 620, 120, T.chunk3 - 0.06, { t1: T.counted - 0.4, color: K.red });
  hl(`${APP_MB} MB ≠ ${SRV_MB} MB`, 620, 124, T.counted - 0.06, { t1: SHOTS[SH.wrong] - HEAD_OUT, color: K.white });
  hl(`RESUME AT ${APP_MB}?`, 620, 124, T.resume4 - 0.06, { t1: T.rejected - 0.4, color: K.amber });
  hl('409 CONFLICT', 620, 124, T.rejected - 0.06, { t1: SHOTS[SH.ask] - HEAD_OUT, color: K.red });
  hl('ASK FIRST', 620, 124, T.asks - 0.06, { t1: T.then5 - 0.4, color: K.blue });
  hl(`SEND FROM ${SRV_MB}`, 620, 124, T.then5 - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.green });
  hl('OUR TEST', 620, 124, Math.max(T.test - 0.1, WIPE_END(SH.proof)), { t1: T.two - 0.4, color: K.white });
  hl(`${TWICE_MB} MB, NOT ${RESTART_MB}`, 620, 124, T.two - 0.06, { t1: T.file - 0.4, color: K.green });
  hl('FILE MATCHES', 620, 124, T.file - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.green });
  hl('BUILDING UPLOADS?', 620, 116, Math.max(T.building - 0.06, WIPE_END(SH.pay)), { t1: T.resume7 - 0.4, color: K.white });
  hl("SERVER'S OFFSET", 620, 120, T.resume7 - 0.06, { t1: T.not7 - 0.4, color: K.green });
  hl('NOT YOUR COUNTER', 620, 116, T.not7 - 0.06, { t1: CTA_AT, color: K.red });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Wi-Fi drops at 75%.'] },
  { t0: T.no1, lines: ['No restart. How?'] },
  { t0: VL('L2').t0, lines: ['Each chunk goes up,'] },
  { t0: VW('L2', 'and'), lines: ['and the server', 'confirms it.'] },
  { t0: VL('L3').t0, lines: ['Chunk 8 breaks.'] },
  { t0: VW('L3', 'the'), lines: ['The app counted', '30 megabytes;'] },
  { t0: VW('L3', 'the', 2), lines: ['the server kept 28.'] },
  { t0: VL('L4').t0, lines: ['Resume from the', 'app’s count?'] },
  { t0: T.rejected, lines: ['Rejected: conflict.'] },
  { t0: VL('L5').t0, lines: ['So it asks the server,'] },
  { t0: T.then5, lines: ['then sends from 28.'] },
  { t0: VL('L6').t0, lines: ['Our test: 2 megabytes', 'sent twice, not 30.'] },
  { t0: T.file, lines: ['File matches.'] },
  { t0: VL('L7').t0, lines: ['Building uploads?'] },
  { t0: T.resume7, lines: ['Resume from the', 'server’s offset,'] },
  { t0: T.not7, lines: ['not your own counter.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(SHOTS[SH.send] - 0.3, 'rewind');
  add(T.wifi - 0.05, 'unpop'); add(T.seventy - 0.05, 'tick'); add(T.how - 0.05, 'tap');
  FLY.filter((f) => !f.resend && !f.breaks).forEach((f, j) => { if (j % 2 === 0) add(f.t0, 'hop', { hi: j % 4 === 0 }); add(f.t0 + f.d - 0.02, 'tick'); });
  add(T.confirms - 0.05, 'confirm');
  const b = FLY.find((f) => f.breaks); add(b.t0, 'hop'); add(BREAK_AT - 0.03, 'strike'); add(BREAK_AT + 0.75, 'fall', { soft: true }); add(BREAK_AT + 1.0, 'pop');
  add(T.thirty3 - 0.05, 'blip', { hi: true }); add(T.twenty3 - 0.05, 'blip');
  add(WIFI_BACK - 0.03, 'pop'); add(WRONG_GO, 'hop'); add(T.rejected - 0.04, 'reject'); add(T.conflict - 0.06, 'stamp');
  add(ASK_GO, 'hop', { hi: true }); add(ANS_GO, 'hop'); add(ANS_LAND - 0.05, 'match');
  FLY.filter((f) => f.resend).forEach((f) => { add(f.t0, 'hop', { hi: true }); add(f.t0 + f.d - 0.02, 'tick'); });
  const last = FLY[FLY.length - 1]; add(last.t0 + last.d + 0.02, 'chime');
  add(T.test - 0.15, 'slide', { soft: true }); add(T.two - 0.08 + 0.3, 'drop');
  for (let j = 0; j < N_RESTART; j += 3) add(T.not6 - 0.1 + j * 0.045 + 0.2, 'type', { soft: true });
  add(T.file - 0.1, 'pop'); add(T.matches - 0.05, 'confirm');
  add(SHOTS[SH.pay] + 0.15, 'slide', { soft: true }); add(SHOTS[SH.pay] + 0.3, 'slide', { soft: true });
  add(T.offset - 0.05, 'confirm'); add(T.counter - 0.06, 'reject'); add(T.counter + 0.6, 'fall', { soft: true });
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
export const DEV = { CAM, camAt, SHOTS, SH, T, FLY, PH, PH_H, PH_AT, phX, SV, svX, PANEL, PANEL_AT, PANEL_FRONT, PHONE_PLATE, bayP, trayP, BREAK_P, HOOK_PH, HOOK_BREAK, CUBE_SV,
  BRICK, TOWER_X, TOWER_Z, N_RESTART, scr, PLATE_Y };
