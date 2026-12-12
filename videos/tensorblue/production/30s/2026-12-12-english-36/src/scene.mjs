// Tensorblue 30s english-36 · episode 01 — "Airplane mode. Code works?" (how an authenticator app makes the right
// sign-in code with no signal: at setup the phone and the server store the same secret key; every 30 seconds both
// compute HOTP(key, time slot) — RFC 6238 TOTP — so they get the same six digits without talking. Builder payoff
// from RFC 6238 §5.2: accept at most one slot back, and never accept the same code twice.)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// Every code, clock reading and count on screen comes from demo/out/totp-test.json (our test).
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
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/totp-test.json'), 'utf8'));
const SLOTS = TEST.demo.slots;                                          // four 30 s slots from 09:00:00 (demo clock), one code each
if (SLOTS.length !== 4 || !TEST.demo.all_same || TEST.demo.rows.length !== 11) throw new Error('demo result changed (narration: same codes)');
if (TEST.rfc6238.matched !== 18 || TEST.rfc6238.of !== 18 || TEST.rfc4226.matched !== 10) throw new Error('RFC vectors changed (narration: eighteen of eighteen)');
const CHK = Object.fromEntries(TEST.server_check.checks.map((c) => [c.case, c]));
const LATE = CHK['code from one slot back (shown at 09:00:58, arrives 09:01:10)'], AGAIN = CHK['that late code again'];
if (!LATE.ok || LATE.delta !== -1 || AGAIN.ok || AGAIN.reason !== 'already used' || LATE.code !== SLOTS[1].code) throw new Error('server check changed (narration: one slot back, never twice)');
if (TEST.server_check.server_clock !== '09:01:10') throw new Error('server clock changed');
const NOW_SLOT = 2, LATE_SLOT = 1;                                      // server clock 09:01:10 is in slot 2; the late code is slot 1's
const fmt = (c) => `${c.slice(0, 3)} ${c.slice(3)}`;                    // "129 480"
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  paper: '#F4F7FC', amber: '#FFB900', amberDeep: '#A77A06', logo: '#0A6CFF', slab: '#0C1834' };
const T = {
  airplane: VW('L1', 'airplane'), code1: VW('L1', 'code'), works: VW('L1', 'works'), how: VW('L1', 'how'),
  setup: VW('L2', 'setup'), phone: VW('L2', 'phone'), server: VW('L2', 'server'), save: VW('L2', 'save'), same2: VW('L2', 'same'), secret: VW('L2', 'secret'), key2: VW('L2', 'key'),
  every: VW('L3', 'every'), thirty: VW('L3', 'thirty'), seconds: VW('L3', 'seconds'), both: VW('L3', 'both'), mix: VW('L3', 'mix'), key3: VW('L3', 'key'), clock: VW('L3', 'clock'),
  same4: VW('L4', 'same'), slot4: VW('L4', 'slot'), six: VW('L4', 'six'), digits: VW('L4', 'digits'), no: VW('L4', 'no'), signal: VW('L4', 'signal'),
  test: VW('L5', 'test'), two: VW('L5', 'two'), never5: VW('L5', 'never'), talk: VW('L5', 'talk'), same5: VW('L5', 'same'), codes5: VW('L5', 'codes'),
  standards: VW('L5', "standard's"), values: VW('L5', 'values'), eighteen: VW('L5', 'eighteen'), eighteen2: VW('L5', 'eighteen', 2),
  building: VW('L6', 'building'), accept: VW('L6', 'accept'), one6: VW('L6', 'one'), back6: VW('L6', 'back'), late: VW('L6', 'late'), codes6: VW('L6', 'codes'),
  but: VW('L7', 'but'), never7: VW('L7', 'never'), same7: VW('L7', 'same'), code7: VW('L7', 'code'), twice: VW('L7', 'twice'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, key: 1, mix: 2, same: 3, proof: 4, pay: 5, cta: 6 };
const WIPES = [SHOTS[SH.key], SHOTS[SH.proof], SHOTS[SH.pay]];         // key → mix → same is one continuous bench
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.pay);

// ---- the demo clock (seconds after 09:00:00 on the demo day) ----
// runs at 1x, except on "same slot" where it hurries across 09:00:30 so both devices visibly change code together
const CROSS_AT = T.slot4;                                               // the moment the clock passes 09:00:30
const C0 = 16;                                                          // 09:00:16 at t = 0 (slot 0)
function clockAt(t) {
  const tA = T.same4 - 0.1, sA = C0 + tA;                               // real time until "same"
  if (t <= tA) return C0 + t;
  if (t <= CROSS_AT) return lerp(sA, 30, easeIn((t - tA) / (CROSS_AT - tA)));
  return 30 + (t - CROSS_AT) * 1.0;
}
const slotOf = (sec) => Math.floor(sec / 30);
const hhmmss = (sec) => { const s = Math.floor(sec); return `09:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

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
// our own airplane glyph
function plane(g, cx, cy, s, col) {
  g.save(); g.translate(cx, cy); g.rotate(-Math.PI / 4); g.scale(s / 100, s / 100); g.fillStyle = col;
  rr(g, -9, -50, 18, 100, 9); g.fill();                                 // body
  g.beginPath(); g.moveTo(-6, -8); g.lineTo(-48, 14); g.lineTo(-48, 24); g.lineTo(-6, 14); g.lineTo(6, 14); g.lineTo(48, 24); g.lineTo(48, 14); g.lineTo(6, -8); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-4, 34); g.lineTo(-22, 46); g.lineTo(-22, 52); g.lineTo(0, 46); g.lineTo(22, 52); g.lineTo(22, 46); g.lineTo(4, 34); g.closePath(); g.fill();
  g.restore();
}
// the authenticator screen (our generic design, no app's UI): airplane mode on, one demo account; the code is a 3D plate on top
const PHONE_TW = 800, PHONE_TH = 1640, CODE_Y = 560, BAR_Y = 724;
const authTex = cached('auth', PHONE_TW, PHONE_TH, (g, w, h) => {
  g.fillStyle = K.ink; g.fillRect(0, 0, w, h);
  g.fillStyle = K.amber; rr(g, 40, 40, 430, 104, 52); g.fill();
  plane(g, 108, 92, 70, K.ink);
  g.fillStyle = K.ink; g.font = '44px IDB'; g.textAlign = 'left'; g.fillText('Airplane mode', 158, 108);
  g.fillStyle = K.white; g.font = '64px IDXB'; g.fillText('Authenticator', 46, 262);
  g.fillStyle = K.surface; rr(g, 30, 320, w - 60, 470, 40); g.fill();
  g.fillStyle = K.gray; g.font = '44px InterSB'; g.fillText('Demo account', 70, 392);
  g.fillStyle = K.surface2; rr(g, 70, BAR_Y - 14, w - 140, 28, 14); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = K.surface; rr(g, 30, 850 + i * 230, w - 60, 190, 36); g.fill();
    g.fillStyle = K.slab; rr(g, 70, 890 + i * 230, 300, 34, 17); g.fill(); rr(g, 70, 950 + i * 230, 460, 54, 20); g.fill(); }
});
const pillTex = cached('pill', 860, 208, (g, w, h) => {
  g.fillStyle = K.amber; g.fillRect(0, 0, w, h); plane(g, 136, 104, 140, K.ink);
  g.fillStyle = K.ink; g.font = '88px IDB'; g.textAlign = 'left'; g.fillText('Airplane mode', 236, 136);
});
const codeTex = (code, label = null) => cached(`code|${code}|${label}`, 900, label ? 330 : 240, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
  if (label) { g.fillStyle = K.gray; g.font = '60px InterSB'; g.textAlign = 'center'; g.fillText(label, w / 2, 80); }
  g.fillStyle = code ? K.white : K.grayDark; g.font = '196px JBM'; g.textAlign = 'center'; g.fillText(code ? fmt(code) : '--- ---', w / 2, h - 50);
});
const serverTex = cached('server', 1000, 520, (g, w, h) => {
  g.fillStyle = K.slab; g.fillRect(0, 0, w, h);
  g.fillStyle = K.surface2; rr(g, 60, 60, w - 120, 120, 24); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = i === 0 ? K.green : K.blueDeep; g.beginPath(); g.arc(110 + i * 70, 330, 22, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = K.pale; g.font = '104px IDXB'; g.textAlign = 'right'; g.fillText('server', w - 70, 370);
});
const keyTex = cached('key', 640, 300, (g, w, h) => {
  g.fillStyle = K.amber; g.fillRect(0, 0, w, h);
  g.strokeStyle = K.ink; g.lineWidth = 26; g.beginPath(); g.arc(120, 150, 52, 0, Math.PI * 2); g.stroke();
  g.fillStyle = K.ink; g.fillRect(168, 138, 170, 26); g.fillRect(290, 160, 22, 44); g.fillRect(322, 160, 22, 60);
  g.font = '64px IDXB'; g.textAlign = 'left'; g.fillText('secret', 380, 136); g.fillText('key', 380, 206);
});
// a 30 s slot: start time (+ the code the server expects in it, in the payoff)
const SLOT_FILL = { off: K.navy, on: K.blue, win: K.blue, dim: '#0A1222', ok: K.greenDeep };
const slotTex = (label, mode, code = null) => cached(`slot|${label}|${mode}|${code}`, 600, 330, (g, w, h) => {
  g.fillStyle = SLOT_FILL[mode]; g.fillRect(0, 0, w, h);
  const hi = mode === 'on' || mode === 'win' || mode === 'ok';
  if (code) {
    g.fillStyle = hi ? K.pale : K.grayDark; g.font = '84px JBM'; g.textAlign = 'center'; g.fillText(label, w / 2, 112);
    g.fillStyle = hi ? K.white : K.grayDark; g.font = '118px JBM'; g.fillText(fmt(code), w / 2, 260);
  } else {
    g.fillStyle = hi ? K.white : K.pale; g.font = '116px JBM'; g.textAlign = 'center'; g.fillText(label, w / 2, 160);
    g.fillStyle = hi ? K.white : K.gray; g.font = '64px InterSB'; g.fillText('30 s', w / 2, 262);
  }
});
const clockTex = (str, label = null) => cached(`clock|${str}|${label}`, 560, label ? 260 : 190, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.fillStyle = K.ink; g.textAlign = 'center';
  if (label) { g.fillStyle = K.blueDeep; g.font = '58px IDB'; g.fillText(label, w / 2, 70); g.fillStyle = K.ink; }
  g.font = '112px JBM'; g.fillText(str, w / 2, h - 56);
});
const stepTex = (label) => cached(`step|${label}`, 560, 150, (g, w, h) => {
  g.fillStyle = K.blue; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '96px JBM'; g.textAlign = 'center'; g.fillText(label, w / 2, 108);
});
// the proof: one window per program (device.mjs run twice, as separate processes)
const progTex = (role) => cached(`prog|${role}`, 760, 1000, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) { g.fillStyle = K.grayDark; g.beginPath(); g.arc(50 + i * 42, 62, 14, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = K.gray; g.font = '46px JBM'; g.textAlign = 'right'; g.fillText(`device.mjs ${role}`, w - 36, 78);
  g.fillStyle = role === 'phone' ? K.amber : K.pale; rr(g, 36, 124, w - 72, 100, 24); g.fill();
  g.fillStyle = K.ink; g.font = '58px IDXB'; g.textAlign = 'center'; g.fillText(role === 'phone' ? 'phone' : 'server', w / 2, 194);
});
const rowTex = (clock, code) => cached(`row|${clock}|${code}`, 700, 150, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h);
  g.fillStyle = K.gray; g.font = '54px JBM'; g.textAlign = 'left'; g.fillText(clock, 24, 96);
  g.fillStyle = K.white; g.font = '84px JBM'; g.textAlign = 'right'; g.fillText(fmt(code), w - 24, 104);
});
const rfcTex = cached('rfc', 1200, 330, (g, w, h) => {
  g.fillStyle = K.navy; g.fillRect(0, 0, w, h);
  g.fillStyle = K.pale; g.font = '64px InterSB'; g.textAlign = 'center'; g.fillText('RFC 6238 published test values', w / 2, 100);
  g.fillStyle = K.green; g.font = '150px IDXB'; g.fillText(`${TEST.rfc6238.matched} / ${TEST.rfc6238.of} match`, w / 2, 270);
});
const noTalkTex = cached('notalk', 560, 150, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '72px IDXB'; g.textAlign = 'center'; g.fillText('no messages', w / 2, 100);
});
const usedTex = cached('used', 420, 150, (g, w, h) => { g.fillStyle = K.grayDark; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '92px IDXB'; g.textAlign = 'center'; g.fillText('USED', w / 2, 112); });
const eqTex = cached('eq', 300, 300, (g, w, h) => {
  g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.fillStyle = K.ink; g.fillRect(70, 100, 160, 34); g.fillRect(70, 166, 160, 34);
});
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
});
const crossTex = cached('cross', 300, 300, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.strokeStyle = K.white; g.lineWidth = 40; g.lineCap = 'round';
  g.beginPath(); g.moveTo(85, 85); g.lineTo(215, 215); g.moveTo(215, 85); g.lineTo(85, 215); g.stroke();
});

// ================================= world helpers =================================
function paintList(ctx, cam, L) { L.sort((a, b) => (a.layer || 0) - (b.layer || 0) || project(cam, b.p).z - project(cam, a.p).z); for (const d of L) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, edgeW, pts, sortP, texW, texH, layer = 0, shadowY } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, layer, f: (ctx) => { if (shadowK > 0 && p[1] < 3.2) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * Math.max(w * Math.abs(Math.cos(roll)), h * Math.abs(Math.sin(roll))) * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - (shadowY ?? p[1]) / 3.4));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.08, 3), depth, color, side, tex, texW: texW || w, texH: texH || h, gloss, alpha, edge, edgeW }); } });
}
const atScreen = (cam, sx, sy, z) => [0, 1, 2].map((i) => cam.eye[i] + cam.f[i] * z + cam.r[i] * ((sx - cam.cx) / cam.focal) * z + cam.u[i] * ((cam.cy - sy) / cam.focal) * z);
const facing = (cam) => ({ pitch: -Math.asin(clamp(-cam.f[1], -1, 1)), yaw: Math.atan2(-cam.f[0], -cam.f[2]) });
const refCam = (c) => camera(c.eye, c.at, 46, CX, c.cy);
function card(L, cam, ref, sx, sy, z, pxW, tex, o = {}) {
  const k = o.scale ?? 1; if (k <= 0.01) return;
  const w = pxW * z / ref.focal, h = w * tex.height / tex.width, fc = facing(ref);
  box(L, cam, atScreen(ref, sx, sy, z), { w, h, depth: o.depth ?? 0.05, tex, color: o.color ?? K.surface, side: o.side ?? K.surface2, scale: k, shadowK: 0, gloss: o.gloss ?? 0.2,
    layer: o.layer ?? 8, pitch: fc.pitch, yaw: fc.yaw + (o.yaw || 0), roll: o.roll || 0, sx: o.sx ?? 1, sy: o.sy ?? 1, edge: o.edge, edgeW: o.edgeW, alpha: o.alpha ?? 1 });
}
const chip = (L, cam, p, ok, s, k, o = {}) => box(L, cam, p, { w: s, h: s, depth: 0.06, tex: ok ? tickTex : crossTex, color: ok ? K.green : K.red, side: ok ? K.greenDeep : K.redDeep,
  scale: k, shadowK: 0, layer: o.layer ?? 6, yaw: o.yaw || 0, pitch: o.pitch || 0, roll: o.roll || 0 });
const flipK = (f) => Math.max(0.02, Math.abs(Math.cos(Math.PI * clamp(f))));   // a split-flap turn: the plate folds to an edge and opens on the new face

// ---- the objects ----
// the phone: authenticator screen + a raised code plate + the slot bar (time left in the current 30 s slot)
const PH = { p: [-0.53, 0.84, 0.12], w: 0.8, yaw: 0.24 };
const PH_H = PH.w * PHONE_TH / PHONE_TW;
const scr = (w, h) => (tx, ty, z) => [(tx / PHONE_TW - 0.5) * w * 0.92, (0.5 - ty / PHONE_TH) * h * 0.95, z];
const PLATE_K = 0.98, PLATE_Z = 0.09;
function phone(L, cam, p, o) {
  const k = o.scale ?? 1; if (k <= 0.01) return null;
  const w = o.w, h = w * PHONE_TH / PHONE_TW, yaw = o.yaw || 0, roll = o.roll || 0, lay = o.layer ?? 2;
  box(L, cam, p, { w, h, depth: 0.1, tex: authTex, color: K.ink, side: '#1A2A48', yaw, roll, scale: k, shadowK: 0.45, gloss: 0.25,
    layer: lay, edge: o.edge ?? '#2A3A58', edgeW: o.edgeW ?? 3, pts: rrectPts(w, h, w * 0.12, 5), texW: w * 0.92, texH: h * 0.95 });
  const X = frame({ p, yaw, roll, sx: k, sy: k }), at = scr(w, h);
  const pw = w * PLATE_K, ph = pw * 240 / 900;                          // the code plate (flips like a split-flap when the slot changes)
  box(L, cam, X(at(400, CODE_Y, PLATE_Z)), { w: pw, h: ph, depth: 0.05, tex: codeTex(o.code), color: K.surface, side: K.slab, yaw, roll, scale: k, sy: o.flip ?? 1,
    shadowK: 0, gloss: 0.3, layer: lay + 1, edge: o.codeEdge, edgeW: 7 });
  const bw = w * 0.92 * (660 / PHONE_TW), bh = w * 0.03, f = clamp(o.left ?? 1);   // slot bar: amber, drains as the slot runs out
  if (f > 0.01) { const c = at(400, BAR_Y, 0.065); box(L, cam, X([c[0] - bw * (1 - f) / 2, c[1], c[2]]), { w: bw * f, h: bh, depth: 0.02, color: K.amber, side: K.amberDeep, yaw, roll,
    scale: k, shadowK: 0, gloss: 0.2, layer: lay + 1, pts: rrectPts(bw * f, bh, Math.min(bh / 2, bw * f / 2) * 0.98, 3) }); }
  if (o.planeGlow > 0.02) {                                             // the airplane-mode pill lifts out of the screen
    const pw2 = w * 0.92 * 430 / 800, ph2 = h * 0.95 * 104 / 1640, g = o.planeGlow;
    box(L, cam, X(at(255, 92, lerp(0.056, 0.13, g))), { w: pw2, h: ph2, depth: 0.03, tex: pillTex, color: K.amber, side: K.amberDeep, yaw, roll, scale: k * (1 + 0.16 * g), shadowK: 0, gloss: 0.3,
      layer: lay + 1, edge: `rgba(255,255,255,${g})`, edgeW: 7, pts: rrectPts(pw2, ph2, ph2 / 2 * 0.98, 6) });
  }
  return { X, at };
}
// the server and its display: it computes the code it expects
const SV = { p: [0.57, 0.32, -0.12], w: 1.12, h: 0.64, d: 0.8, yaw: -0.24 };
const svX = frame({ p: SV.p, yaw: SV.yaw });
const PANEL = { w: 1.02, h: 1.02 * 330 / 900 };
const PANEL_AT = svX([0, SV.h / 2 + PANEL.h / 2 + 0.05, 0.08]);
function server(L, cam, t, o = {}) {
  const k = o.drop ?? 1; if (k <= 0.001) return;                      // drop: 0..1, the server falls into place from above
  const dy = (1 - back(k)) * 1.1, p = [SV.p[0], SV.p[1] + dy, SV.p[2]];
  box(L, cam, p, { w: SV.w, h: SV.h, depth: SV.d, tex: serverTex, color: K.slab, side: K.surface2, yaw: SV.yaw, shadowK: 0.5, gloss: 0.2, layer: 1, shadowY: SV.p[1] + dy,
    edge: o.pulse > 0.02 ? `rgba(5,223,114,${o.pulse})` : '#1F3050', edgeW: lerp(3, 10, o.pulse || 0), texW: SV.w * 0.96, texH: SV.h * 0.9 });
  if (o.panel === false) return;
  box(L, cam, [PANEL_AT[0], PANEL_AT[1] + dy, PANEL_AT[2]], { w: PANEL.w, h: PANEL.h, depth: 0.05, tex: codeTex(o.code, 'expects'), color: K.surface, side: K.slab, yaw: SV.yaw,
    sy: o.flip ?? 1, shadowK: 0, gloss: 0.3, layer: 2, edge: o.codeEdge, edgeW: 7 });
}
const KEY_W = 0.62, KEY_H = KEY_W * 300 / 640;
function key(L, cam, p, o = {}) {
  box(L, cam, p, { w: KEY_W, h: KEY_H, depth: 0.06, tex: keyTex, color: K.amber, side: K.amberDeep, yaw: o.yaw || 0, roll: o.roll || 0, scale: o.scale ?? 1, shadowK: o.shadowK ?? 0,
    gloss: 0.35, layer: o.layer ?? 5, edge: o.glow > 0.05 ? `rgba(255,255,255,${o.glow})` : null, edgeW: 8 });
}
// where each device keeps its copy of the key
const phX = frame({ p: PH.p, yaw: PH.yaw });
const KEY_PHONE = phX(scr(PH.w, PH_H)(646, 226, 0.1)), KEY_SERVER = svX([-0.24, 0.02, SV.d / 2 + 0.05]);
const KEY_DOCK = 0.45;
// the timeline: four 30 s slots on a rail in front of the bench, and a clock marker that walks along it
const RAIL = { p: [0.02, 0.05, 0.98], len: 2.74, d: 0.36, h: 0.1 };
const SLOT_W = 0.62, SLOT_H = SLOT_W * 330 / 600, SLOT_DX = 0.68, SLOT_PITCH = -0.38;
const slotX = (k) => RAIL.p[0] + (k - 1.5) * SLOT_DX;
const slotP = (k) => [slotX(k), RAIL.p[1] + RAIL.h / 2 + SLOT_H / 2 * Math.cos(SLOT_PITCH) + 0.01, RAIL.p[2] - 0.04];
const secX = (sec) => slotX(0) - SLOT_DX / 2 + (sec / 30) * SLOT_DX;
const MARK = { z: RAIL.p[2] - 0.26, h: 0.52, w: 0.5 };
function timeline(L, cam, t, o = {}) {
  const rise = o.rise ?? 1; if (rise <= 0.01) return;
  const dy = (1 - easeOut(rise)) * -0.22;
  box(L, cam, [RAIL.p[0], RAIL.p[1] + dy, RAIL.p[2]], { w: RAIL.len, h: RAIL.h, depth: RAIL.d, color: K.slab, side: K.surface2, shadowK: 0.3, gloss: 0.2, layer: 1, edge: '#1F3050', edgeW: 3 });
  for (let k = 0; k < 4; k++) {
    const kin = o.slotIn ? o.slotIn(k) : 1; if (kin <= 0.01) continue;
    const p = slotP(k), mode = o.mode ? o.mode(k) : (o.on === k ? 'on' : 'off');
    box(L, cam, [p[0], p[1] + dy, p[2]], { w: SLOT_W, h: SLOT_H, depth: 0.05, tex: slotTex(SLOTS[k].starts, mode, o.codes ? SLOTS[k].code : null), color: SLOT_FILL[mode], side: K.surface2,
      pitch: SLOT_PITCH, scale: kin, shadowK: 0, gloss: 0.25, layer: 2, edge: o.edges?.[k], edgeW: 9 });
  }
  if (o.sec !== undefined && (o.marker ?? 1) > 0.01) {                  // the "now" marker: a post behind the slots with the demo clock on top
    const x = secX(o.sec), mk = o.marker ?? 1, base = RAIL.p[1] + RAIL.h / 2, top = base + MARK.h * mk;
    box(L, cam, [x, (base + top) / 2 + dy, MARK.z], { w: 0.04, h: MARK.h * mk, depth: 0.04, color: K.white, side: K.gray, shadowK: 0, gloss: 0.2, layer: 1.8 });
    const ct = clockTex(hhmmss(o.sec), o.clockLabel), chh = MARK.w * ct.height / 560;
    box(L, cam, [x + (o.labelDx || 0), top + chh / 2 + 0.02 + dy, MARK.z], { w: MARK.w, h: chh, depth: 0.04, tex: ct, color: K.white, side: K.gray, scale: mk, shadowK: 0, gloss: 0.25, layer: 4 });
  }
}
const STEP_W = 0.46, STEP_H = STEP_W * 150 / 560;
const stepToken = (L, cam, p, label, o = {}) => box(L, cam, p, { w: STEP_W, h: STEP_H, depth: 0.04, tex: stepTex(label), color: K.blue, side: K.blueDeep, scale: o.scale ?? 1, roll: o.roll || 0,
  yaw: o.yaw || 0, shadowK: 0, gloss: 0.3, layer: 7 });
// a code tile someone types into the sign-in box (the server check)
const TILE_W = 0.62, TILE_H = TILE_W * 240 / 900;
const codeTile = (L, cam, p, code, o = {}) => box(L, cam, p, { w: TILE_W, h: TILE_H, depth: 0.06, tex: codeTex(code), color: K.surface, side: K.slab, scale: o.scale ?? 1, roll: o.roll || 0,
  yaw: o.yaw || 0, pitch: o.pitch || 0, shadowK: 0, gloss: 0.3, layer: o.layer ?? 7, edge: o.edge ?? K.pale, edgeW: 6, alpha: o.alpha ?? 1 });

// ================================= shots =================================
// 0 hook (frame 0 = the thumbnail). A: one phone in airplane mode showing a code, with a green ✓ (the code works).
// B: the phone and the server side by side, the same code on both, a red "no signal" chip between them.
const HOOK_PH = { p: [0.0, 0.84, 0.0], w: 0.8, yaw: 0.2 }, HOOK_CHIP = [736, 350];
const noSignalTex = cached('nosignal', 520, 150, (g, w, h) => {
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.fillStyle = K.white; g.font = '72px IDXB'; g.textAlign = 'center'; g.fillText('no signal', w / 2, 100);
});
function buildHook(L, cam, t) {
  const sec = clockAt(t), code = SLOTS[slotOf(sec)].code, left = 1 - (sec % 30) / 30;
  const pulseA = Math.sin(Math.PI * ev(t, T.airplane - 0.05, 0.5)), pulseC = Math.sin(Math.PI * ev(t, T.code1 - 0.05, 0.45));
  const wob = t > T.how - 0.05 ? Math.sin(clamp((t - T.how + 0.05) / 0.6) * Math.PI * 3) * 0.045 * (1 - ev(t, T.how + 0.15, 0.5)) : 0;
  if (HOOK_VARIANT === 'B') {
    phone(L, cam, PH.p, { w: PH.w, yaw: PH.yaw, code, left, planeGlow: pulseA });
    server(L, cam, t, { code });
    box(L, cam, HOOK_B_CHIP, { w: 0.5, h: 0.5 * 150 / 520, depth: 0.05, tex: noSignalTex, color: K.red, side: K.redDeep, roll: -0.08, shadowK: 0, layer: 8 });
    return;
  }
  const P = phone(L, cam, HOOK_PH.p, { w: HOOK_PH.w, yaw: HOOK_PH.yaw, code, left, roll: wob, planeGlow: pulseA, codeEdge: pulseC > 0.05 ? `rgba(255,255,255,${pulseC})` : null });
  chip(L, cam, P.X(P.at(HOOK_CHIP[0], HOOK_CHIP[1], 0.2)), true, 0.24, 1 + 0.25 * pulseC, { yaw: HOOK_PH.yaw, layer: 6, roll: wob });
}
// 1-3: the bench. The key is copied into both devices; both mix it with the slot; both show the same code
const KEY_HI = [0.0, 1.62, 0.5], KEY_BIG = 1.2;
function buildBench(L, cam, t, i) {
  const sec = clockAt(t), sl = slotOf(sec), left = 1 - (sec % 30) / 30;
  // codes: blank until "clock" (both compute it), then the slot's code; the 09:00:30 change flips both plates at once
  const computed = i === SH.key ? 0 : i === SH.mix ? ev(t, T.clock - 0.05, 0.32) : 1;
  const crossF = i === SH.same ? ev(t, CROSS_AT - 0.16, 0.32) : 0;
  let code, flip = 1;
  if (computed < 1) { code = computed < 0.5 ? null : SLOTS[0].code; flip = flipK(computed); }
  else if (i === SH.same) { code = crossF < 0.5 ? SLOTS[0].code : SLOTS[1].code; flip = flipK(crossF); }
  else code = SLOTS[sl].code;
  const eqK = i === SH.same ? back(ev(t, T.six - 0.05, 0.3)) : 0;
  const glowCode = i === SH.same ? Math.sin(Math.PI * ev(t, T.six - 0.05, 0.6)) : 0;
  const edge = glowCode > 0.05 ? `rgba(5,223,114,${glowCode})` : null;
  const bob = i === SH.key ? Math.sin(Math.PI * ev(t, T.phone - 0.08, 0.35)) * 0.07 : 0;
  const pin = i === SH.key ? easeOut(ev(t, SHOTS[SH.key], 0.35)) : 1, sin = i === SH.key ? ev(t, T.server - 0.08, 0.42) : 1;
  const planeGlow = i === SH.same ? Math.sin(Math.PI * ev(t, T.no - 0.05, 0.7)) : 0;
  phone(L, cam, [PH.p[0], PH.p[1] + bob, PH.p[2]], { w: PH.w, yaw: PH.yaw, code, flip, left: computed > 0.5 ? left : 0, scale: pin, codeEdge: edge, planeGlow });
  server(L, cam, t, { code, flip, codeEdge: edge, drop: sin });
  // the key: drops in on "same", splits on "secret key", one copy hops into each device and stays docked there
  const drop = i === SH.key ? ev(t, T.same2 - 0.1, 0.4) : 1, split = i === SH.key ? ev(t, T.key2 - 0.05, 0.6) : 1;
  const glow = i === SH.mix ? Math.sin(Math.PI * ev(t, T.key3 - 0.1, 0.6)) : 0;
  if (drop > 0) {
    if (split <= 0) key(L, cam, [KEY_HI[0], KEY_HI[1] + (1 - easeOut(drop)) * 0.2, KEY_HI[2]], { scale: KEY_BIG * back(drop), glow: Math.sin(Math.PI * ev(t, T.secret - 0.05, 0.5)) });
    else {
      const s = lerp(KEY_BIG, KEY_DOCK, ease(split));
      key(L, cam, hop(KEY_HI, KEY_PHONE, 0.3, ease(split)), { scale: s, yaw: lerp(0, PH.yaw, split), roll: 0.4 * Math.sin(Math.PI * split), layer: 6, glow });
      key(L, cam, hop(KEY_HI, KEY_SERVER, 0.3, ease(split)), { scale: s, yaw: lerp(0, SV.yaw, split), roll: -0.4 * Math.sin(Math.PI * split), layer: 6, glow });
    }
  }
  if (i === SH.mix || i === SH.same) {
    // every 30 s: the slots light up one after another on "Every thirty seconds", then the marker shows the time
    const rise = i === SH.mix ? ev(t, SHOTS[SH.mix] + 0.3, 0.35) : 1;
    const wave = i === SH.mix ? (k) => Math.sin(Math.PI * ev(t, T.thirty + 0.04 + k * 0.16, 0.4)) : () => 0;
    timeline(L, cam, t, { rise, sec, on: sl, marker: i === SH.mix ? back(ev(t, T.seconds, 0.35)) : 1,
      edges: [0, 1, 2, 3].map((k) => wave(k) > 0.05 ? `rgba(255,255,255,${wave(k)})` : null) });
    // "both mix that key with the clock": the slot's start time hops from the timeline into both devices
    if (i === SH.mix) for (const [dst, d] of [[PHONE_PLATE, 0], [PANEL_AT, 0.08]]) {
      const u = ev(t, T.mix - 0.1 + d, 0.6); if (u <= 0 || u >= 1) continue;
      const src = slotP(0);
      stepToken(L, cam, hop([src[0], src[1] + 0.25, src[2] + 0.05], [dst[0], dst[1], dst[2] + 0.12], 0.5, ease(u)), SLOTS[0].starts, { scale: lerp(1, 0.55, easeIn(u)), roll: 0.3 * Math.sin(Math.PI * u) });
    }
  }
  if (eqK > 0.01) box(L, cam, EQ_AT, { w: 0.24, h: 0.24, depth: 0.05, tex: eqTex, color: K.white, side: K.gray, scale: eqK, shadowK: 0, layer: 8 });
}
const PHONE_PLATE = phX(scr(PH.w, PH_H)(400, CODE_Y, PLATE_Z));
const PLATE_R = phX([PH.w * PLATE_K / 2, PHONE_PLATE[1] - PH.p[1], PLATE_Z]), PANEL_L = svX([-PANEL.w / 2, SV.h / 2 + PANEL.h / 2 + 0.05, 0.08]);   // the gap between the two codes
const EQ_AT = [(PLATE_R[0] + PANEL_L[0]) / 2, Math.max(PLATE_R[1], PANEL_L[1]) + 0.15, (PLATE_R[2] + PANEL_L[2]) / 2 + 0.1];
const HOOK_B_CHIP = [0.06, 1.42, 0.5];
// 4 proof: two programs that never talk print the same codes; our code matches the RFC's own test values
const PROOF_COLS = [300, 720], PROOF_W = 380, ROW_Y0 = 912, ROW_DY = 88;
function buildProof(L, cam, t) {
  const ref = refCam(CAM.proof);
  const k0 = back(ev(t, T.two - 0.1, 0.4)), k1 = back(ev(t, T.two + 0.12, 0.4));
  card(L, cam, ref, PROOF_COLS[0], 1010, 3.0, PROOF_W, progTex('phone'), { scale: k0, yaw: 0.2, layer: 3 });
  card(L, cam, ref, PROOF_COLS[1], 1010, 3.0, PROOF_W, progTex('server'), { scale: k1, yaw: -0.2, layer: 3 });
  const nk = back(ev(t, T.never5 - 0.05, 0.3)) * (1 - easeIn(ev(t, T.same5 - 0.3, 0.25)));
  card(L, cam, ref, 510, 1030, 2.6, 300, noTalkTex, { scale: nk, color: K.red, side: K.redDeep, layer: 9, roll: -0.06 });
  // rows: the code each program printed at the start of each slot (demo clock), popping in pairs
  const rowsAt = SLOTS.map((s) => TEST.demo.rows.find((r) => r.clock === s.starts));
  rowsAt.forEach((r, j) => {
    const rk = back(ev(t, T.same5 - 0.1 + j * 0.18, 0.3));
    for (const [c, code] of [[0, r.phone], [1, r.server]]) card(L, cam, ref, PROOF_COLS[c], ROW_Y0 + j * ROW_DY, 2.9, 350, rowTex(r.clock, code), { scale: rk, yaw: c ? -0.2 : 0.2, color: K.navy, side: K.surface2, layer: 5 });
    if (r.same) chip(L, cam, atScreen(ref, 510, ROW_Y0 + j * ROW_DY, 2.7), true, 0.12, back(ev(t, T.codes5 - 0.05 + j * 0.18, 0.3)), { ...facing(ref), layer: 7 });
  });
  const rk = back(ev(t, T.standards - 0.2, 0.35));
  card(L, cam, ref, 510, 1392, 2.7, 640, rfcTex, { scale: rk, color: K.navy, side: K.surface2, layer: 8, edge: K.green, edgeW: lerp(2, 9, Math.sin(Math.PI * ev(t, T.eighteen2 - 0.05, 0.5))) });
}
// 5 payoff: the check on the timeline. Server clock 09:01:10 (slot 2). Each slot shows the code the server expects in it.
// The window covers this slot and one back; the late code (slot 1's, typed at 09:00:58) drops into slot 1 → ✓; slot 1 is
// stamped USED; the same code again is stopped above it → ✗ ("already used") and bounces away
const PAY_SEC = 70;
const SLOT_TOP = (k) => [slotX(k), RAIL.p[1] + RAIL.h / 2 + SLOT_H * Math.cos(SLOT_PITCH), RAIL.p[2] - 0.04 - SLOT_H * Math.sin(-SLOT_PITCH)];
const HOVER = [slotX(LATE_SLOT) - 0.08, SLOT_TOP(LATE_SLOT)[1] + 0.5, RAIL.p[2] + 0.12], TILE_FROM = [-1.75, 1.75, 1.35];
const VERDICT = [slotX(LATE_SLOT) - 0.05, SLOT_TOP(LATE_SLOT)[1] + 0.24, RAIL.p[2] + 0.1];
function buildPay(L, cam, t) {
  if (slotOf(PAY_SEC) !== NOW_SLOT || hhmmss(PAY_SEC) !== TEST.server_check.server_clock) throw new Error('pay clock');
  const win1 = ev(t, T.accept - 0.05, 0.35), win2 = ev(t, T.back6 - 0.1, 0.35);
  const land = ev(t, T.late - 0.25 + 0.45, 0.22), used = ev(t, T.never7 - 0.05, 0.3);
  const okFlash = Math.sin(Math.PI * ev(t, T.codes6 - 0.05, 0.7));
  const mode = (k) => k === NOW_SLOT ? (win1 > 0.5 ? 'win' : 'off') : k === LATE_SLOT ? (win2 > 0.5 ? 'win' : 'off') : 'dim';
  timeline(L, cam, t, { sec: PAY_SEC, mode, codes: true, clockLabel: 'server clock', labelDx: MARK.w / 2 - 0.05, marker: easeOut(ev(t, SHOTS[SH.pay] + 0.1, 0.4)),
    edges: [null, okFlash > 0.05 ? `rgba(5,223,114,${okFlash})` : win2 > 0.02 ? `rgba(255,255,255,${win2})` : null, win1 > 0.02 ? `rgba(255,255,255,${win1})` : null, null] });
  // the window: a blue slab on the rail under the accepted slots
  const wx1 = slotX(NOW_SLOT) + SLOT_W / 2 + 0.03, wx0 = slotX(NOW_SLOT) - SLOT_W / 2 - 0.03 - (slotX(NOW_SLOT) - slotX(LATE_SLOT)) * easeOut(win2);
  if (win1 > 0.01) box(L, cam, [(wx0 + wx1) / 2, RAIL.p[1] + RAIL.h / 2 + 0.012, RAIL.p[2] + 0.02], { w: wx1 - wx0, h: RAIL.d * 0.86, depth: 0.02, color: K.blue, side: K.blueDeep, pitch: -Math.PI / 2,
    sy: easeOut(win1), shadowK: 0, gloss: 0.2, layer: 1.5 });
  // the late code: hops in, drops into slot 1 (inside the window) → ✓
  const u = ev(t, T.late - 0.25, 0.45);
  if (u > 0 && land < 1) codeTile(L, cam, u < 1 ? hop(TILE_FROM, HOVER, 0.45, ease(u)) : mix3(HOVER, slotP(LATE_SLOT), easeIn(land)), LATE.code,
    { roll: 0.3 * Math.sin(Math.PI * u), scale: 1 - 0.6 * easeIn(land) });
  const okK = back(ev(t, T.codes6 - 0.05, 0.3)) * (1 - ev(t, T.never7 - 0.2, 0.2));
  if (okK > 0.01) chip(L, cam, VERDICT, true, 0.24, okK, { layer: 8 });
  if (used > 0.01) {                                                   // the stamp covers the slot's time label, not its code
    box(L, cam, frame({ p: slotP(LATE_SLOT), pitch: SLOT_PITCH })([0, SLOT_H * 0.26, 0.06]), { w: 0.4, h: 0.4 * 150 / 420, depth: 0.03, tex: usedTex, color: K.grayDark, side: K.surface2, roll: 0.12, pitch: SLOT_PITCH,
      scale: back(used) * (1 + 0.5 * (1 - easeOut(used))), shadowK: 0, layer: 9 }); }
  // the same code again: hops in on "same code", is stopped above slot 1 on "twice" with a red ✗ and bounces away
  const u2 = ev(t, T.same7 - 0.2, 0.42), bounce = ev(t, T.twice + 0.05, 0.45), xk = back(ev(t, T.twice - 0.06, 0.3)), gone = ev(t, T.twice + 0.8, 0.3);
  if (u2 > 0 && gone < 1) {
    let p = hop(TILE_FROM, HOVER, 0.45, ease(u2)); if (bounce > 0) p = hop(HOVER, [HOVER[0] - 0.55, HOVER[1] + 0.05, HOVER[2] + 0.3], 0.22, easeOut(bounce));
    codeTile(L, cam, p, AGAIN.code, { roll: -0.25 * Math.sin(Math.PI * u2) + 0.3 * bounce, edge: xk > 0.05 ? K.red : K.pale, alpha: 1 - gone });
  }
  if (xk > 0.01) chip(L, cam, VERDICT, false, 0.24, xk * (1 - gone), { layer: 9 });
}

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const pushCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, ease(k)), at: mix3(a.at, b.at, ease(clamp(k * 1.7))), cy: lerp(a.cy, b.cy, ease(k)) });   // the aim leads the dolly
const look = (at, dir, d, cy) => { const l = Math.hypot(...dir); return { eye: at.map((v, i) => v + dir[i] / l * d), at, cy }; };
const CAM = {                                                           // fitted with fitcam.mjs (key points fill the stage box below the headline)
  hookA: [{ eye: [-0.17, 1.545, 1.654], at: [0.022, 1.224, 0.049], cy: 1160 }, { eye: [-0.035, 1.513, 1.623], at: [0.028, 1.232, 0.059], cy: 1160 }],
  hookB: [{ eye: [0.024, 1.731, 3.467], at: [0.024, 0.804, 0.156], cy: 1160 }, { eye: [0.16, 1.674, 3.424], at: [0.03, 0.794, 0.163], cy: 1160 }],
  keyA: { eye: [-0.258, 1.666, 1.958], at: [-0.534, 1.114, 0.115], cy: 1130 },
  key: { eye: [0.156, 1.864, 3.419], at: [0.025, 0.881, 0.141], cy: 1130 },
  mix: { eye: [-0.219, 2.301, 4.028], at: [-0.219, 0.781, 0.41], cy: 1130 },
  same: { eye: [-0.417, 2.184, 3.968], at: [-0.242, 0.781, 0.46], cy: 1130 },
  proof: look([0, 1.0, 0], [0, 0.2, 1], 4.0, 1110),
  pay: { eye: [-0.075, 1.782, 3.19], at: [-0.075, 0.54, 0.932], cy: 1125 },
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(...(HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA), ease(ev(t, ...span(i))));
  else if (i === SH.key) c = pushCam(CAM.keyA, orbit(CAM.key, lerp(-0.03, 0.03, ease(ev(t, ...span(i))))), ev(t, T.server - 0.6, 0.8));
  else if (i === SH.mix) c = pushCam(orbit(CAM.key, 0.03), CAM.mix, ev(t, SHOTS[i], 0.65));
  else if (i === SH.same) c = mixCam(CAM.mix, CAM.same, ease(ev(t, ...span(i))));
  else if (i === SH.proof) c = orbit(CAM.proof, lerp(0.05, -0.04, ease(ev(t, ...span(i)))));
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
  else if (i === SH.proof) buildProof(L, cam, t);
  else if (i === SH.pay) buildPay(L, cam, t);
  else buildBench(L, cam, t, i);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['NO SIGNAL.', 'SAME CODE?'] : ['AIRPLANE MODE.', 'CODE WORKS?'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.key] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.key] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.green, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('SAME SECRET KEY', 620, 120, T.same2 - 0.06, { t1: SHOTS[SH.mix] - HEAD_OUT, color: K.amber });
  hl('KEY + CLOCK', 620, 124, T.mix - 0.06, { t1: SHOTS[SH.same] - HEAD_OUT, color: K.blue });
  hl('SAME 6 DIGITS', 620, 124, T.same4 - 0.06, { t1: T.no - 0.4, color: K.white });
  hl('NO SIGNAL NEEDED', 620, 120, T.no - 0.06, { t1: SHOTS[SH.proof] - HEAD_OUT, color: K.green });
  hl('NEVER TALKED', 620, 124, T.two - 0.06, { t1: T.same5 - 0.4, color: K.white });
  hl('SAME CODES', 620, 124, T.same5 - 0.06, { t1: T.standards - 0.4, color: K.white });
  hl(`${TEST.rfc6238.matched} / ${TEST.rfc6238.of} MATCH`, 620, 124, T.standards - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.green });
  hl('THE CHECK', 620, 124, T.building - 0.06, { t1: T.accept - 0.4, color: K.white });
  hl('ONE SLOT BACK', 620, 124, T.accept - 0.06, { t1: T.but - 0.4, color: K.blue });
  hl('NEVER TWICE', 620, 124, T.but - 0.06, { t1: CTA_AT, color: K.red });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Airplane mode on.'] },
  { t0: VW('L1', 'your'), lines: ['Your code still works.'] },
  { t0: T.how, lines: ['How?'] },
  { t0: VL('L2').t0, lines: ['At setup, your phone', 'and the server save'] },
  { t0: VW('L2', 'the', 2), lines: ['the same secret key.'] },
  { t0: VL('L3').t0, lines: ['Every thirty seconds,'] },
  { t0: T.both, lines: ['both mix that key', 'with the clock.'] },
  { t0: VL('L4').t0, lines: ['Same key, same slot,', 'same six digits.'] },
  { t0: T.no, lines: ['No signal needed.'] },
  { t0: VL('L5').t0, lines: ['Our test: two programs', 'that never talk,'] },
  { t0: T.same5, lines: ['same codes.'] },
  { t0: VW('L5', 'and'), lines: ['And the standard’s test', 'values: 18 of 18.'] },
  { t0: VL('L6').t0, lines: ['Building the check?'] },
  { t0: T.accept, lines: ['Accept one slot back', 'for late codes,'] },
  { t0: VL('L7').t0, lines: ['but never the same', 'code twice.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(T.airplane - 0.05, 'tick'); add(T.code1 - 0.05, 'pop'); add(T.how - 0.05, 'tap');
  add(T.phone - 0.08, 'slide', { soft: true }); add(T.server - 0.08, 'slide', { soft: true }); add(T.same2 - 0.08, 'pop'); add(T.key2 - 0.05, 'hop'); add(T.key2 + 0.5, 'slot');
  for (let k = 0; k < 4; k++) add(T.thirty + 0.04 + k * 0.16, 'tick', { soft: true });
  add(T.mix - 0.1, 'hop'); add(T.clock - 0.05, 'swish2');
  add(CROSS_AT - 0.16, 'clack'); add(T.six - 0.05, 'confirm'); add(T.no - 0.05, 'chime');
  add(T.two - 0.1, 'slide', { soft: true }); add(T.never5 - 0.05, 'pop');
  for (let j = 0; j < 4; j++) add(T.same5 - 0.1 + j * 0.18, 'tick');
  add(T.standards - 0.2, 'pop'); add(T.eighteen2 - 0.05, 'confirm');
  add(T.accept - 0.05, 'slide', { soft: true }); add(T.back6 - 0.1, 'slide', { soft: true }); add(T.late - 0.25, 'hop'); add(T.codes6 - 0.05, 'confirm');
  add(T.never7 - 0.05, 'stamp'); add(T.same7 - 0.2, 'hop'); add(T.twice - 0.06, 'reject');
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
export const DEV = { CAM, camAt, SHOTS, SH, T, PH, PH_H, SV, PANEL_AT, PANEL, RAIL, SLOT_W, SLOT_H, SLOT_PITCH, slotP, slotX, secX, MARK, KEY_PHONE, KEY_SERVER, KEY_HI, KEY_W, KEY_H, HOOK_PH, phX, svX,
  scr, CODE_Y, PHONE_PLATE, EQ_AT, HOOK_B_CHIP, HOVER, VERDICT, TILE_W, TILE_H, PAY_SEC, NOW_SLOT, LATE_SLOT, KEY_BIG, PANEL_L, PLATE_R };
