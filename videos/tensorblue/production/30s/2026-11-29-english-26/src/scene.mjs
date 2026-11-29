// Tensorblue 30s english-26 · episode 01 — "Phone died. Still typing?" (why a "typing…" indicator disappears by itself:
// Discord's API has a Typing Start event but no stop event, and the indicator expires after 10 seconds unless re-sent)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-20, unchanged).
// A toy chat desk: the friend's phone dies mid-sentence while your phone still shows a bouncing typing bubble; a real
// "TYPING START" event card lands next to a ghost "TYPING STOP" slot that does not exist; the bubble rides a 10-second
// timer block that signal tokens refill; with no refill it runs out; a 3D timeline replays our test; three status chips
// on their own timers show the builder pattern. Numbers come from demo/out/typing-test.json (our own model).
// Colours: Tensorblue palette + tensorblue.com's own red-500 (dead / does not exist) and green-400 (cleared / fresh).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, circlePts, dropShadow, lightPool, squash, hop } from './toy3d.mjs';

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
const DEMO = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/typing-test.json'), 'utf8'));
if (DEMO.expires_after_s !== 10 || DEMO.signals_sent !== 2 || DEMO.expiring.stale_after_phone_died_s !== 4 || DEMO.phone_dies_s !== 14
  || DEMO.expiring.cleared_at_s !== 18 || !DEMO.on_off_switch.still_showing_at_horizon) throw new Error('demo result changed');
const SIG = DEMO.signals_sent_at_s;                                     // [0, 8]

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', deep: '#050816', blue: '#3B82F6', blueDeep: '#2757A6', logo: '#0A6CFF', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E' };
const T = {
  died: VW('L1', 'died'), why: VW('L1', 'why'), typing1: VW('L1', 'typing'), vanish: VW('L1', 'vanish'),
  discord: VW('L2', 'discord'), started: VW('L2', 'started'), event: VW('L2', 'event'), no: VW('L2', 'no'), stopped: VW('L2', 'stopped'),
  instead: VW('L3', 'instead'), expires: VW('L3', 'expires'), ten: VW('L3', 'ten'), seconds3: VW('L3', 'seconds'),
  stay: VW('L4', 'stay'), sent: VW('L4', 'sent'), again: VW('L4', 'again'),
  stop5: VW('L5', 'stop'), crash: VW('L5', 'crash'), runs: VW('L5', 'runs'), out: VW('L5', 'out'),
  test: VW('L6', 'test'), fourteen: VW('L6', 'fourteen'), typing6: VW('L6', 'typing'), two: VW('L6', 'two'), signals: VW('L6', 'signals'),
  four: VW('L7', 'four'), died7: VW('L7', 'died'), cleared: VW('L7', 'cleared'), onoff: VW('L7', 'on-off'), never: VW('L7', 'never'),
  building: VW('L8', 'building'), make: VW('L8B', 'make'), expire8: VW('L8B', 'expire'), resend: VW('L8B', 'resend'), true8: VW('L8B', 'true'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, nostop: 1, expire: 2, refresh: 3, runout: 4, test: 5, cleared: 6, payoff: 7, cta: 8 };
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
const SCR_W = 520, SCR_H = 1020;
function battery(g, x, y, w, h, col, fill) { g.strokeStyle = col; g.lineWidth = 12; rr(g, x, y, w, h, 14); g.stroke(); g.fillStyle = col; g.fillRect(x + w, y + h * 0.3, 16, h * 0.4); if (fill > 0) { g.fillRect(x + 16, y + 16, (w - 32) * fill, h - 32); } }
function phoneScreen(mode) {   // 'friend' (typing a draft) | 'dead' | 'you' (the chat)
  return cached(`ph|${mode}`, SCR_W, SCR_H, (g, w, h) => {
    if (mode === 'dead') { g.fillStyle = '#020409'; g.fillRect(0, 0, w, h); battery(g, w / 2 - 110, h / 2 - 60, 200, 120, K.red, 0); return; }
    g.fillStyle = K.surface; g.fillRect(0, 0, w, h);
    g.fillStyle = K.blueDeep; g.beginPath(); g.arc(80, 110, 40, 0, Math.PI * 2); g.fill(); g.fillStyle = K.white; g.font = '46px IDXB'; g.textAlign = 'center'; g.fillText(mode === 'you' ? 'A' : 'S', 80, 127);
    g.textAlign = 'left'; g.font = '44px IDXB'; g.fillText(mode === 'you' ? 'Alex' : 'Sam', 140, 126);
    if (mode === 'you') { g.fillStyle = K.blue; rr(g, 150, 230, 330, 100, 40); g.fill(); g.fillStyle = K.white; g.font = '40px InterSB'; g.fillText('Where are you?', 180, 293); }
    if (mode === 'friend') {
      g.fillStyle = K.pale; rr(g, 40, 230, 320, 100, 40); g.fill(); g.fillStyle = K.ink; g.font = '40px InterSB'; g.fillText('Where are you?', 70, 293);
      g.fillStyle = '#16233A'; rr(g, 30, 800, w - 60, 120, 40); g.fill(); g.fillStyle = K.white; g.font = '40px InterSB'; g.fillText('On my way, I’ll be th', 60, 875);
      g.fillStyle = K.blue; g.fillRect(452, 838, 6, 52);
    }
  });
}
const bubbleTex = (ph) => cached(`bub|${ph}`, 500, 260, (g, w, h) => {      // three dots; one is lifted per phase
  g.fillStyle = K.pale; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3; i++) { const up = i === ph ? 26 : 0; g.fillStyle = i === ph ? K.blueDeep : K.grayDark; g.beginPath(); g.arc(130 + i * 120, h / 2 + 8 - up, 36, 0, Math.PI * 2); g.fill(); }
});
const labelTex = (str, bg, fg, w = 900, h = 220, size = 110, font = 'IDXB') => cached(`lab|${str}|${bg}|${fg}|${w}x${h}|${size}|${font}`, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${size}px ${font}`; g.textAlign = 'center'; g.fillText(str, w / 2, h / 2 + size * 0.36);
});
const ghostTex = cached('ghost', 900, 220, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(183,199,223,0.7)'; g.lineWidth = 10; g.setLineDash([34, 22]); rr(g, 14, 14, w - 28, h - 28, 30); g.stroke(); g.setLineDash([]);
  g.fillStyle = 'rgba(183,199,223,0.8)'; g.font = '104px IDXB'; g.textAlign = 'center'; g.fillText('TYPING STOP', w / 2, h / 2 + 37);
});
const countTex = (sec) => cached(`cnt|${sec}`, 520, 220, (g, w, h) => { g.fillStyle = K.ink; g.fillRect(0, 0, w, h); g.fillStyle = sec <= 0 ? K.red : K.white; g.font = '150px JBM'; g.textAlign = 'center'; g.fillText(`${sec.toFixed(1)}s`, w / 2, 165); });
const crossTex = cached('cross', 300, 300, (g, w, h) => {   // drawn, not a font glyph (IDXB has no ✕)
  g.fillStyle = K.red; g.fillRect(0, 0, w, h); g.fillStyle = K.white;
  for (const a of [Math.PI / 4, -Math.PI / 4]) { g.save(); g.translate(w / 2, h / 2); g.rotate(a); rr(g, -110, -22, 220, 44, 22); g.fill(); g.restore(); }
});
const tokenTex = cached('token', 400, 220, (g, w, h) => { g.fillStyle = K.blue; g.fillRect(0, 0, w, h); g.fillStyle = K.white; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(110 + i * 90, h / 2, 26, 0, Math.PI * 2); g.fill(); } });
const chipTex = (str, col) => cached(`chip|${str}`, 800, 220, (g, w, h) => { g.fillStyle = K.white; g.fillRect(0, 0, w, h); g.fillStyle = col; g.beginPath(); g.arc(110, h / 2, 44, 0, Math.PI * 2); g.fill(); g.fillStyle = K.ink; g.font = '96px IDXB'; g.textAlign = 'left'; g.fillText(str, 190, h / 2 + 34); });
const tickTex = (n) => cached(`tick|${n}`, 260, 150, (g, w, h) => { g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.fillStyle = K.gray; g.font = '96px JBM'; g.textAlign = 'center'; g.fillText(`${n}s`, w / 2, 112); });

// ================================= world helpers =================================
function paint(ctx, cam, L) { for (const d of L) if (d.base) d.f(ctx); const R = L.filter((d) => !d.base); R.sort((a, b) => project(cam, b.p).z - project(cam, a.p).z); for (const d of R) d.f(ctx); }
function box(L, cam, p, o) {
  const { w, h, depth = 0.1, tex = null, color = K.white, side = K.gray, yaw = 0, pitch = 0, roll = 0, scale = 1, sx = 1, sy = 1, alpha = 1, shadowK = 0.4, gloss = 0.3, edge, pts, sortP } = o;
  if (alpha <= 0.01 || scale <= 0.01) return;
  L.push({ p: sortP || p, f: (ctx) => { if (shadowK > 0 && p[1] < 3) dropShadow(ctx, cam, [p[0], 0, p[2]], 0.5 * w * scale * sx, 0.16 * scale + 0.04, shadowK * Math.max(0, 1 - p[1] / 3.2));
    extrude(ctx, cam, { p, yaw, pitch, roll, sx: scale * sx, sy: scale * sy, pts: pts || rrectPts(w, h, Math.min(w, h) * 0.16, 3), depth, color, side, tex, texW: w, texH: h, gloss, alpha, edge }); } });
}
const PH_PTS = rrectPts(1.04, 2.0, 0.15, 6);
function phone(L, cam, p, yaw, scr, o = {}) {
  const { tilt = 0, scale = 1, alpha = 1 } = o;
  L.push({ p, f: (ctx) => {
    dropShadow(ctx, cam, [p[0], 0, p[2] - 0.2], 0.75 * scale, 0.45 * scale, 0.6 * alpha);
    extrude(ctx, cam, { p: [p[0] - Math.sin(yaw) * 0.45, 0.32, p[2] - Math.cos(yaw) * 0.45], yaw, pitch: 0.5, pts: rrectPts(0.5, 0.7, 0.08, 3), depth: 0.12, color: K.surface, side: K.surface2, gloss: 0, alpha });
    extrude(ctx, cam, { p, yaw, pitch: -0.25, roll: tilt, sx: scale, sy: scale, pts: PH_PTS, depth: 0.1, color: '#101B30', side: '#0A1222', tex: scr, texW: 0.94, texH: 1.84, gloss: 0.14, edge: 'rgba(216,227,245,0.3)', alpha });
  } });
}
function bubble(L, cam, p, t, o = {}) {
  const { scale = 1, yaw = 0, alpha = 1 } = o; if (scale <= 0.01) return;
  const ph = Math.floor(t * 6) % 3;
  box(L, cam, p, { w: 0.78, h: 0.4, depth: 0.12, tex: bubbleTex(ph), color: K.pale, side: K.gray, scale, yaw, shadowK: 0.3, alpha, gloss: 0.35 });
}
// the 10-second timer block: a pale shell with a blue fill that drains from right to left
const TIMER_W = 1.5;
function timer(L, cam, c, remain, o = {}) {      // remain: seconds left (0..10)
  const { scale = 1, glow = 0 } = o; if (scale <= 0.01) return;
  const k = clamp(remain / 10), w = TIMER_W * scale;
  box(L, cam, [c[0], c[1], c[2] - 0.02], { w: TIMER_W, h: 0.36, depth: 0.3, color: K.surface, side: K.surface2, scale, shadowK: 0.5, gloss: 0.08, edge: `rgba(59,130,246,${0.5 + 0.4 * glow})`, edgeW: 2 });
  if (k > 0.005) {
    const fw = (TIMER_W - 0.08) * k, x = c[0] - (TIMER_W - 0.08) * scale / 2 + fw * scale / 2;
    box(L, cam, [x, c[1], c[2] + 0.14 * scale], { w: fw, h: 0.26, depth: 0.06, color: remain < 2.5 ? K.red : K.blue, side: remain < 2.5 ? K.redDeep : K.blueDeep, scale, shadowK: 0, gloss: 0.4, sortP: [c[0], c[1], c[2] + 0.2] });
  }
  box(L, cam, [c[0], c[1] - 0.36 * scale, c[2] + 0.18 * scale], { w: 0.62, h: 0.26, depth: 0.04, tex: countTex(Math.max(0, Math.round(remain * 10) / 10)), color: K.ink, side: K.surface2, scale, shadowK: 0, gloss: 0.1 });
  void w;
}

// ================================= story pieces =================================
const FRIEND = { p: [-1.05, 1.0, -0.6], yaw: 0.45 }, YOU = { p: [0.55, 1.0, 0.75], yaw: -0.3 };
const BUB_YOU = [0.42, 0.7, 1.25];
function buildHook(L, cam, t) {
  const slump = ease(ev(t, -0.3, 0.4));                                  // the friend's phone has just died at frame 0
  phone(L, cam, [FRIEND.p[0], FRIEND.p[1] - 0.06 * slump, FRIEND.p[2]], FRIEND.yaw, phoneScreen('dead'), { tilt: 0.12 * slump });
  L.push({ p: [FRIEND.p[0], 0.01, FRIEND.p[2]], base: true, f: (ctx) => lightPool(ctx, cam, [FRIEND.p[0], 0.01, FRIEND.p[2] + 0.3], 0.8, '251,44,54', 0.12) });
  phone(L, cam, YOU.p, YOU.yaw, phoneScreen('you'));
  const bounce = 1 + 0.06 * Math.max(0, Math.sin(t * 9));
  bubble(L, cam, BUB_YOU, t, { scale: bounce, yaw: YOU.yaw });
  L.push({ p: [BUB_YOU[0], 0.01, BUB_YOU[2]], base: true, f: (ctx) => lightPool(ctx, cam, [BUB_YOU[0], 0.01, BUB_YOU[2]], 0.6, '59,130,246', 0.16) });
}
function buildNoStop(L, cam, t) {
  const a = back(ev(t, SHOTS[SH.nostop] + 0.03, 0.45)), b = ev(t, T.no - 0.1, 0.4), x = ev(t, T.stopped + 0.05, 0.25), fall = easeIn(ev(t, T.stopped + 0.6, 0.5));
  box(L, cam, hop([-1.6, 2.2, 0.4], [0, 1.45, 0.4], 0.4, easeOut(clamp(a))), { w: 2.2, h: 0.54, depth: 0.16, tex: labelTex('TYPING START', K.blue, K.white), color: K.blue, side: K.blueDeep, scale: clamp(a) > 0 ? 1 : 0, shadowK: 0.45 });
  if (b > 0) {
    const p = [0, 0.7 - 1.6 * fall, 0.4];
    box(L, cam, p, { w: 2.2, h: 0.54, depth: 0.05, tex: ghostTex, color: K.surface, side: K.surface2, scale: back(b), alpha: 1 - fall, shadowK: 0, roll: 0.3 * fall });
    if (x > 0) box(L, cam, [1.12, p[1] + 0.27, 0.55], { w: 0.38, h: 0.38, depth: 0.08, tex: crossTex, color: K.red, side: K.redDeep, scale: back(x), alpha: 1 - fall, shadowK: 0 });
  }
}
// shots 3-5: the bubble rides the timer; tokens refill it; with no refill it runs out
const TIMER_C = [0.0, 0.95, 0.6];
const REFILLS = () => [T.sent - 0.1, T.again + 0.35];                    // two tokens arrive on "sent … again"
function timerRemain(t, i) {
  if (i === SH.expire) return 10 - Math.max(0, t - (T.expires - 0.1)) * 1.6;            // shown draining (time-lapse)
  if (i === SH.refresh) { const fills = REFILLS().filter((x) => t >= x + 0.35); const from = fills.length ? fills[fills.length - 1] + 0.35 : SHOTS[SH.refresh]; const start = fills.length ? 10 : 10 - (SHOTS[SH.refresh] - (T.expires - 0.1)) * 1.6; return Math.max(0.4, start - (t - from) * 1.6); }
  if (i === SH.runout) { const last = REFILLS()[1] + 0.35, startR = Math.max(0.4, 10 - (SHOTS[SH.runout] - last) * 1.6); return Math.max(0, startR - (t - SHOTS[SH.runout]) * 6.2); }
  return 10;
}
function buildTimer(L, cam, t, i) {
  const alive = i !== SH.runout || t < T.stop5;
  phone(L, cam, [-1.45, 1.0, -0.5], 0.5, alive ? phoneScreen('friend') : phoneScreen('dead'), { tilt: alive ? 0 : 0.12 * ease(ev(t, T.stop5, 0.3)) });
  const remain = timerRemain(t, i), appear = i === SH.expire ? back(ev(t, SHOTS[SH.expire] + 0.05, 0.4)) : 1;
  timer(L, cam, TIMER_C, remain, { scale: appear });
  const gone = i === SH.runout ? ev(t, T.out - 0.05, 0.25) : 0;
  if (gone < 1) bubble(L, cam, [TIMER_C[0], TIMER_C[1] + 0.48, TIMER_C[2] + 0.05], t, { scale: appear * (1 - gone) * (1 + 0.25 * gone) });
  if (i === SH.refresh) REFILLS().forEach((r, n) => {
    const k = ev(t, r - 0.25, 0.6); if (k <= 0 || k >= 1) return;
    box(L, cam, hop([-1.25, 1.5, -0.3], [TIMER_C[0] - 0.4, TIMER_C[1] + 0.1, TIMER_C[2] + 0.2], 0.6, easeOut(k)), { w: 0.42, h: 0.24, depth: 0.12, tex: tokenTex, color: K.blue, side: K.blueDeep, scale: 1 - 0.6 * easeIn(clamp((k - 0.7) / 0.3)), shadowK: 0.4 });
  });
  if (i === SH.runout && gone > 0.05) L.push({ p: [TIMER_C[0], 0.01, TIMER_C[2]], base: true, f: (ctx) => lightPool(ctx, cam, [TIMER_C[0], 0.01, TIMER_C[2] + 0.3], 0.9, '251,44,54', 0.14 * (1 - ev(t, T.out + 0.4, 0.4))) });
}
// shots 6-7: our test on a standing board (x = seconds; the on/off lane runs past the board's edge)
const TB = { c: [0, 1.22, 0], w: 3.2, h: 1.5 };
const TL = { x0: -0.85, sc: 0.098 };                                    // 0.098 units per second; 0 s at x -0.85
const TX = (s) => TL.x0 + s * TL.sc;
const LANE = { typing: 1.7, shown: 1.42, sw: 0.86 };
function bar(L, cam, s0, s1, y, color, side, o = {}) {
  const { h = 0.12, alpha = 1 } = o; if (s1 - s0 <= 0.01) return;
  const w = (s1 - s0) * TL.sc, x = TX(s0) + w / 2;
  box(L, cam, [x, y, 0.08], { w, h, depth: 0.08, color, side, shadowK: 0, gloss: 0.35, alpha, pts: rrectPts(w, h, Math.min(0.04, w / 2, h / 2), 2), sortP: [x, y, 0.1] });
}
function buildTimeline(L, cam, t, i) {
  const grow = (a, d) => ease(ev(t, a, d)), up = back(ev(t, SHOTS[SH.test] + 0.02, 0.45));
  if (up <= 0.01) return;
  box(L, cam, TB.c, { w: TB.w, h: TB.h, depth: 0.06, color: K.surface, side: K.surface2, scale: up, shadowK: 0.5, gloss: 0.06, edge: 'rgba(59,130,246,0.45)' });
  const lab = (str, y, col) => box(L, cam, [-1.24, y, 0.08], { w: 0.6, h: 0.22, depth: 0.03, tex: labelTex(str, K.surface, col, 600, 220, 130), color: K.surface, side: K.surface2, scale: up, shadowK: 0 });
  lab('typing', LANE.typing, K.gray); lab('shown', LANE.shown, K.blue);
  for (const sec of [0, 8, 14, 18]) box(L, cam, [TX(sec), 1.16, 0.08], { w: 0.36, h: 0.19, depth: 0.03, tex: tickTex(sec), color: K.surface, side: K.surface2, scale: grow(T.test + 0.1, 0.3), shadowK: 0 });
  // lane 1: the friend types 0..14 s; signals sent at 0 and 8 s
  const typ = grow(T.fourteen - 0.1, 0.6);
  bar(L, cam, 0, 14 * typ, LANE.typing, K.pale, K.gray, { h: 0.1 });
  SIG.forEach((sec, n) => { const k = back(ev(t, T.two - 0.05 + n * 0.25, 0.35)); if (k > 0) box(L, cam, [TX(sec) + 0.17, LANE.typing + 0.17, 0.14], { w: 0.34, h: 0.19, depth: 0.08, tex: tokenTex, color: K.blue, side: K.blueDeep, scale: k, shadowK: 0 }); });
  // lane 2: what the other person sees ("typing…" shown); after the phone dies at 14 s it lasts until 18 s
  const shown = i >= SH.cleared ? 14 + 4 * grow(T.four - 0.05, (T.cleared + 0.2) - (T.four - 0.05)) : 14 * typ;
  bar(L, cam, 0, shown, LANE.shown, K.blue, K.blueDeep, { h: 0.16 });
  if (i >= SH.cleared) {
    const dk = back(ev(t, T.died7 - 0.1, 0.3));
    if (dk > 0) box(L, cam, [TX(14), LANE.typing, 0.16], { w: 0.26, h: 0.26, depth: 0.08, tex: crossTex, color: K.red, side: K.redDeep, scale: dk, shadowK: 0 });
    const ck = back(ev(t, T.cleared + 0.15, 0.35));
    if (ck > 0) box(L, cam, [TX(18) + 0.36, LANE.shown, 0.14], { w: 0.5, h: 0.22, depth: 0.06, tex: labelTex('+4s', K.green, K.ink, 500, 220, 150, 'JBM'), color: K.green, side: K.greenDeep, scale: ck, shadowK: 0 });
    // lane 3: an on/off switch: on at 0 s, its "off" never arrives, so it runs past the board's edge
    const sw = grow(T.onoff - 0.1, 1.1);
    if (sw > 0.01) { lab('on/off', LANE.sw, K.red); bar(L, cam, 0, 4 + 26 * sw, LANE.sw, K.red, K.redDeep, { h: 0.16 }); }
    const sk = back(ev(t, T.never - 0.05, 0.35));
    if (sk > 0) box(L, cam, [TX(12), LANE.sw - 0.25, 0.12], { w: 0.72, h: 0.2, depth: 0.05, tex: labelTex('still on', K.red, K.white, 700, 190, 120), color: K.red, side: K.redDeep, scale: sk, shadowK: 0 });
  }
}
// payoff: three status chips ride their own timers; two get refreshed, one device disconnects and its chip drains away
const CHIPS = [{ s: 'typing…', col: K.blue, refresh: true }, { s: 'online', col: K.green, refresh: true }, { s: 'in a call', col: K.green, refresh: false }];
function buildPayoff(L, cam, t) {
  CHIPS.forEach((c, n) => {
    const a = back(ev(t, SHOTS[SH.payoff] + 0.01 + n * 0.15, 0.4)); if (a <= 0.01) return;
    const base = [-0.15, 1.75 - n * 0.62, 0.3 - n * 0.15];
    const pulses = c.refresh ? [T.expire8 - 0.1, T.resend - 0.05, T.true8].map((x) => x + n * 0.12) : [];
    const last = Math.max(SHOTS[SH.payoff], ...pulses.filter((x) => t >= x));
    const remain = c.refresh ? Math.max(1.5, 10 - (t - last) * 2.2) : Math.max(0, 10 - Math.max(0, t - (T.make - 0.2)) * 3.6);
    const gone = !c.refresh ? ev(t, (T.make - 0.2) + 10 / 3.6, 0.3) : 0;
    const sc = a * (1 - gone);
    if (sc <= 0.01) return;
    box(L, cam, [base[0] - 0.55, base[1] + 0.02, base[2] + 0.05], { w: 1.4, h: 0.38, depth: 0.1, tex: chipTex(c.s, c.col), color: K.white, side: K.gray, scale: sc, shadowK: 0 });
    timer(L, cam, [base[0] + 1.05, base[1], base[2]], remain, { scale: sc * 0.62 });
    pulses.forEach((pT) => { const k = ev(t, pT - 0.3, 0.32); if (k > 0 && k < 1) box(L, cam, hop([base[0] + 2.4, base[1] + 0.25, base[2] + 0.2], [base[0] + 1.05, base[1], base[2] + 0.15], 0.25, easeOut(k)), { w: 0.26, h: 0.15, depth: 0.08, tex: tokenTex, color: K.blue, side: K.blueDeep, scale: 1 - k * 0.5, shadowK: 0 }); });
  });
}

// ================================= cameras =================================
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k) });
const CAM = {
  hook0: { eye: [0.15, 1.7, 4.6], at: [-0.2, 1.05, 0.0] }, hook1: { eye: [0.3, 1.6, 4.2], at: [-0.15, 1.05, 0.1] },
  nostop: { eye: [0.0, 1.5, 4.4], at: [0.0, 1.05, 0.3] },
  expire: { eye: [-0.1, 1.55, 4.3], at: [-0.4, 1.0, 0.3] },
  refresh: { eye: [-0.35, 1.6, 4.4], at: [-0.5, 1.0, 0.2] },
  runout: { eye: [-0.15, 1.5, 4.0], at: [-0.4, 1.0, 0.3] },
  test0: { eye: [-0.7, 1.5, 4.9], at: [0.0, 1.08, 0.0] }, test1: { eye: [-0.25, 1.45, 4.55], at: [0.0, 1.08, 0.0] },
  cleared: { eye: [0.1, 1.4, 4.6], at: [0.0, 1.05, 0.0] },
  pay0: { eye: [0.15, 1.5, 4.8], at: [0.0, 1.0, 0.2] }, pay1: { eye: [0.0, 1.45, 4.5], at: [0.0, 1.05, 0.2] },
};
const CAM_CY = 1250;                                                    // content sits in the lower stage, under the headline
function camAt(t) {
  const i = wShot(t); let c, fov = 44;
  if (i === SH.hook) c = mixCam(CAM.hook0, CAM.hook1, ease(ev(t, 0, SHOTS[1])));
  else if (i === SH.nostop) c = CAM.nostop;
  else if (i === SH.expire) c = mixCam(CAM.nostop, CAM.expire, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.refresh) c = mixCam(CAM.expire, CAM.refresh, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.runout) c = mixCam(CAM.refresh, CAM.runout, ease(ev(t, SHOTS[i], 0.6)));
  else if (i === SH.test) c = mixCam(CAM.test0, CAM.test1, ease(ev(t, SHOTS[i], SHOTS[i + 1] - SHOTS[i])));
  else if (i === SH.cleared) c = mixCam(CAM.test1, CAM.cleared, ease(ev(t, SHOTS[i], 1.0)));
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
  else if (i === SH.nostop) buildNoStop(L, cam, t);
  else if (i <= SH.runout) buildTimer(L, cam, t, i);
  else if (i <= SH.cleared) buildTimeline(L, cam, t, i);
  else buildPayoff(L, cam, t);
  paint(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;   // a headline's 0.3 s exit finishes before its shot cuts
function headlines(ctx, t) {
  if (t < SHOTS[SH.nostop] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.nostop] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4;
    text(ctx, 'PHONE DIED.', HEAD_CX, 600, { size: 108, font: 'IDXB', color: K.red, alpha: k });
    text(ctx, 'STILL TYPING?', HEAD_CX, 712, { size: 108, font: 'IDXB', alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('NO STOP EVENT', 620, 104, T.no - 0.06, { t1: SHOTS[SH.expire] - HEAD_OUT, color: K.red });
  hl('EXPIRES IN 10 S', 620, 100, T.expires - 0.06, { t1: SHOTS[SH.refresh] - HEAD_OUT, color: K.blue });
  hl('RESEND TO STAY', 620, 100, T.stay - 0.06, { t1: SHOTS[SH.runout] - HEAD_OUT });
  hl('NO RESEND, GONE', 620, 100, T.stop5 - 0.04, { t1: SHOTS[SH.test] - HEAD_OUT, color: K.red });
  hl('14 S, 2 SIGNALS', 620, 100, T.fourteen - 0.06, { t1: SHOTS[SH.cleared] - HEAD_OUT });
  hl('CLEARED 4 S LATER', 620, 96, T.four - 0.06, { t1: SHOTS[SH.payoff] - HEAD_OUT, color: K.green });
  hl('EXPIRE + RESEND', 612, 96, T.make - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['Their phone died', 'mid-sentence.'] },
  { t0: T.why, lines: ['Why did “typing” vanish?'] },
  { t0: VL('L2').t0, lines: ['Discord has a', '“started typing” event,'] },
  { t0: VW('L2', 'but'), lines: ['but no “stopped” one.'] },
  { t0: VL('L3').t0, lines: ['Instead, the signal expires', 'after ten seconds.'] },
  { t0: VL('L4').t0, lines: ['To stay on, it has', 'to be sent again.'] },
  { t0: VL('L5').t0, lines: ['Stop or crash,', 'and it runs out.'] },
  { t0: VL('L6').t0, lines: ['Our test: fourteen seconds', 'of typing, two signals.'] },
  { t0: VL('L7').t0, lines: ['Four seconds after the', 'phone died, it cleared.'] },
  { t0: T.onoff - 0.25, lines: ['An on-off switch never did.'] },
  { t0: VL('L8').t0, lines: ['Building chat?'] },
  { t0: T.make, lines: ['Make status expire, and', 'resend it while it’s true.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(0.0, 'blip', { lo: true }); add(0.05, 'unpop');
  for (let i = 1; i < SHOTS.length - 1; i++) add(SHOTS[i], 'wipe');
  add(SHOTS[SH.nostop] + 0.03, 'hop', { hi: true }); add(SHOTS[SH.nostop] + 0.48, 'clack'); add(T.no - 0.1, 'pop'); add(T.stopped + 0.05, 'reject'); add(T.stopped + 0.6, 'fall', { soft: true });
  add(T.expires - 0.06, 'type'); for (let k = 0; k < 6; k++) add(T.expires + k * 0.25, 'tick');
  for (const r of REFILLS()) { add(r - 0.25, 'hop'); add(r + 0.35, 'slot'); }
  add(T.stop5, 'unpop'); add(VL('L5').t1 + 0.03, 'pop');
  add(T.fourteen - 0.1, 'slide', { soft: true }); add(T.two - 0.05, 'tap'); add(T.two + 0.2, 'tap');
  add(T.died7 - 0.1, 'reject'); add(T.cleared + 0.15, 'confirm'); add(T.onoff - 0.1, 'slide'); add(T.never - 0.05, 'clack', { soft: true });
  for (let n = 0; n < 3; n++) add(SHOTS[SH.payoff] + 0.01 + n * 0.15, 'pop');
  for (const x of [T.expire8 - 0.1, T.resend - 0.05]) add(x, 'tap');
  add(VL('L8B').t1 + 0.03, 'chime');
  add(CTA_AT + 0.05, 'clack', { soft: true }); add(T.tb - 0.1, 'type', { soft: true }); add(T.follow - 0.05, 'tap');
  return e.sort((a, b) => a.t - b.t);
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
