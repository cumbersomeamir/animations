// Tensorblue 30s english-40 · episode 01 — "1 second of data. Radio on for 18." (why an app groups its background
// requests: on the radio state machine Android Developers describes for a typical 3G radio, every transfer keeps the
// radio at full power for 5 s more, then 12 s at low power. Three 1-second requests a minute keep it awake 54 of 60 s
// with 3 wake-ups; queued and sent together, the radio is on 20 s and in standby 40 s, with 1 wake-up. Android's
// JobScheduler "will be intelligent about when it executes jobs, and attempt to batch and defer them as much as possible".)
// Blue Receipt Theatre kit (`brt.mjs`, unchanged) + `stage3d.mjs` (unchanged) + `toy3d.mjs` (english-38, unchanged).
// Every bar on screen is a segment of our own test's timeline (demo/radio.mjs, demo/out/radio-test.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { W, H, FPS, C, S, LOGO, clamp, lerp, ease, easeOut, easeIn, back, ev, rr, text, textW, shadow, kword, makeBackground } from './brt.mjs';
import { camera, project, floor, mix3 } from './stage3d.mjs';
import { extrude, rrectPts, dropShadow, frame, squash } from './toy3d.mjs';
import { DOC, simulate, totals, repeat } from './demo/radio.mjs';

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

// ---- the real test: recomputed here and compared with demo/out/radio-test.json; narration numbers asserted ----
const TEST = JSON.parse(fs.readFileSync(path.resolve(HERE, 'demo/out/radio-test.json'), 'utf8'));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const runOf = (reqs) => { const sim = simulate(repeat(reqs, 60, 3)); return sim.seg.filter((s) => s.t1 > 60 && s.t0 < 120).map((s) => ({ state: s.state, t0: Math.max(60, s.t0) - 60, t1: Math.min(120, s.t1) - 60, ...(s.label ? { label: s.label } : {}) })); };
const SEP = runOf(TEST.requests.separate), BAT = runOf(TEST.requests.batched);
if (!same(SEP, TEST.perMinute.separate.timeline) || !same(BAT, TEST.perMinute.batched.timeline)) throw new Error('recomputed timeline differs from the test');
const one = totals(simulate([{ t: 0, dur: 1, label: 'x' }], { from: 0 }).seg, 0, 60);
const PS = TEST.perMinute.separate, PB = TEST.perMinute.batched;
if (DOC.fullTail !== 5 || DOC.lowTail !== 12) throw new Error('narration: five seconds at full power, then twelve at low');
if (one.awake !== 18 || TEST.oneTransfer.awakeSeconds !== 18) throw new Error('narration: one second of data, radio on for eighteen');
if (PS.wakeups !== 3 || PS.awake !== 54 || PS.standby !== 6) throw new Error('on screen: 3 wake-ups, awake 54 of 60 s');
if (PB.wakeups !== 1 || PB.awake !== 20 || PB.standby !== 40) throw new Error('narration: one wake-up, twenty seconds on, forty asleep');
if (PS.data !== PB.data) throw new Error('same data either way');
// the bars: data (full power, sending), tail (full power, nothing to send), low; standby draws nothing
const kindOf = (s) => (s.state === 'full' ? (s.label ? 'data' : 'tail') : s.state === 'low' ? 'low' : null);
const humps = (run) => { const H = []; for (const s of run) { const k = kindOf(s); if (!k) continue; if (k === 'data') H.push([]); H[H.length - 1].push({ kind: k, t0: s.t0, t1: s.t1, label: s.label }); } return H; };
const SEP_H = humps(SEP), BAT_H = humps(BAT);
if (SEP_H.length !== 3 || BAT_H.length !== 1 || SEP_H.some((h) => h.length !== 3) || BAT_H[0].length !== 3) throw new Error('hump shapes changed');
const REQ = TEST.requests.separate.map((r) => r.label);                    // analytics, logs, headlines
export const HOOK_VARIANT = process.env.HOOK_VARIANT || 'A';

// ---- colours / cues ----
const K = { surface: '#0B1423', surface2: '#08101F', navy: '#0A152C', blue: '#3B82F6', blueDeep: '#2757A6', pale: '#D8E3F5', gray: '#B7C7DF',
  grayDark: '#788396', white: '#FFFFFF', ink: '#030610', red: '#FB2C36', redDeep: '#A11A22', green: '#05DF72', greenDeep: '#039752', desk: '#0E1A2E',
  amber: '#FFB900', amberDeep: '#A77A06', slab: '#0C1834', frame: '#1A2A4A', frameSide: '#101C33', mute: '#4E5868' };
const T = {
  one1: VW('L1', 'one'), second1: VW('L1', 'second'), data1: VW('L1', 'data'), kept: VW('L1', 'kept'), radio1: VW('L1', 'radio'), on1: VW('L1', 'on'), eighteen: VW('L1', 'eighteen'),
  phones: VW('L2', "phone's"), radio2: VW('L2', 'radio'), doesnt: VW('L2', "doesn't"), off: VW('L2', 'off'), away: VW('L2', 'away'),
  androids3: VW('L3', "android's"), g: VW('L3', 'g'), five: VW('L3', 'five'), full: VW('L3', 'full'), then3: VW('L3', 'then'), twelve: VW('L3', 'twelve'), low: VW('L3', 'low'),
  so: VW('L4', 'so'), three4: VW('L4', 'three'), tiny: VW('L4', 'tiny'), requests: VW('L4', 'requests'), keep: VW('L4', 'keep'), awake: VW('L4', 'awake'), almost: VW('L4', 'almost'), whole: VW('L4', 'whole'),
  better: VW('L5', 'better'), queue: VW('L5', 'queue'), and5: VW('L5', 'and'), send: VW('L5', 'send'), together: VW('L5', 'together'),
  one6: VW('L6', 'one'), wakeup: VW('L6', 'wake-up'), twenty: VW('L6', 'twenty'), on6: VW('L6', 'on'), forty: VW('L6', 'forty'), asleep: VW('L6', 'asleep'),
  androids7: VW('L7', "android's"), job: VW('L7', 'job'), tries: VW('L7', 'tries'), batch7: VW('L7', 'batch'), defer: VW('L7', 'defer'),
  building: VW('L8', 'building'), app: VW('L8', 'app'), if8: VW('L8', 'if'), request: VW('L8', 'request'), wait: VW('L8', 'wait'), batch8: VW('L8', 'batch'),
  follow: VW('L9', 'follow'), tb: VW('L9', 'tensorblue'),
};
const CTA_AT = VL('L9').t0 - 0.4;
const SHOTS = [0, VL('L2').t0 - 0.12, VL('L3').t0 - 0.12, VL('L4').t0 - 0.12, VL('L5').t0 - 0.12, VL('L6').t0 - 0.12, VL('L7').t0 - 0.12, VL('L8').t0 - 0.12, CTA_AT, 30.01];
const SH = { hook: 0, radio: 1, example: 2, minute: 3, queue: 4, one: 5, sched: 6, pay: 7, cta: 8 };
const WIPES = [SHOTS[SH.radio], SHOTS[SH.pay]];                           // radio → … → sched is one continuous stage
export const CUES = { ...T, scenes: SHOTS, ctaAt: CTA_AT };
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1]) i++; return i; };
const wShot = (t) => Math.min(shotAt(t), SH.pay);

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
// ---- the timeline track: 60 s of radio time along +x; its top face is a ruler ----
const U = 0.06, X = (s) => s * U;                                         // 1 s = 0.06 units
const TR_X0 = -0.08, TRACK_W = X(60) + 0.16, TRACK_D = 0.62, TRACK_T = 0.06, PXU = 500;
const BAR_D = 0.36, BAR_DZ = -0.1, FULL_H = 0.7, LOW_H = FULL_H / 2;     // low power ≈ half (the page: "cuts battery power consumption by around 50%")
const ZB = 0, ZF = 0.9;                                                  // back track (one by one), front track (batched)
const rulerTex = cached('ruler', Math.round(TRACK_W * PXU), Math.round(TRACK_D * PXU), (g, w, h) => {
  g.fillStyle = K.slab; g.fillRect(0, 0, w, h);
  const px = (s) => (X(s) - TR_X0) * PXU;
  g.fillStyle = K.mute; for (let s = 0; s <= 60; s += 5) g.fillRect(px(s) - 3, 200, 6, s % 10 ? 18 : 30);
  g.fillStyle = K.gray; g.font = '58px InterSB'; g.textAlign = 'center';
  for (let s = 0; s <= 60; s += 10) { const str = s === 60 ? '60 s' : String(s); g.textAlign = s === 60 ? 'right' : s === 0 ? 'left' : 'center'; g.fillText(str, s === 60 ? px(s) + 12 : s === 0 ? px(s) - 14 : px(s), 290); }
});
// a background request: a pale block with its name
const CUBE_W = 0.36, CUBE_H = 0.19, CUBE_D = 0.24;
const cubeTex = (s) => cached(`cube|${s}`, 640, 340, (g, w, h) => {
  g.fillStyle = K.pale; g.fillRect(0, 0, w, h);
  g.fillStyle = K.blue; g.fillRect(0, 0, 22, h);
  g.textAlign = 'center'; g.fillStyle = K.ink; g.font = '92px IDXB'; g.fillText(s, w / 2 + 10, h / 2 + 33);
});
// a floating tag
const tagTex = (s, bg, fg, wpx = 600, hpx = 220, size = 140) => cached(`tag|${s}|${bg}|${wpx}`, wpx, hpx, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.textAlign = 'center'; g.fillStyle = fg; g.font = `${size}px IDXB`; g.fillText(s, w / 2, h / 2 + size * 0.36);
});
// the queue tray's front wall
const queueTex = cached('queue', 920, 300, (g, w, h) => {
  g.fillStyle = K.blue; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.fillStyle = K.white; g.font = '170px IDXB'; g.fillText('QUEUE', w / 2, h / 2 + 62);
});
// Android Developers, JobScheduler reference (quoted verbatim)
const DOC_TW = 1000, DOC_TH = 600;
const schedTex = cached('sched', DOC_TW, DOC_TH, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '46px InterSB'; g.fillText('Android Developers docs', 56, 88);
  g.fillStyle = K.ink; rr(g, 40, 122, w - 80, 108, 24); g.fill();
  g.font = '60px JBM'; g.fillStyle = K.blue; g.fillText('JobScheduler', 76, 198);
  g.fillStyle = K.pale; g.font = '48px InterSB';
  ['“The framework will be intelligent', 'about when it executes jobs, and', 'attempt to batch and defer them', 'as much as possible.”'].forEach((s, i) => g.fillText(s, 56, 316 + i * 70));
});
// Android Developers, "Minimize the effect of regular updates" → Batch network requests (quoted verbatim)
const PAYDOC_TH = 440;
const payDocTex = cached('paydoc', DOC_TW, PAYDOC_TH, (g, w, h) => {
  g.fillStyle = K.surface; g.fillRect(0, 0, w, h); g.textAlign = 'left';
  g.fillStyle = K.gray; g.font = '46px InterSB'; g.fillText('Android Developers docs', 56, 88);
  g.fillStyle = K.ink; rr(g, 40, 122, w - 80, 108, 24); g.fill();
  g.font = '56px IDB'; g.fillStyle = K.blue; g.fillText('Batch network requests', 76, 196);
  g.fillStyle = K.pale; g.font = '50px InterSB';
  ['“…queue a set of network requests', 'and process them together.”'].forEach((s, i) => g.fillText(s, 56, 316 + i * 72));
});
const tickTex = cached('tick', 300, 300, (g, w, h) => {
  g.fillStyle = K.green; g.fillRect(0, 0, w, h); g.strokeStyle = K.ink; g.lineWidth = 40; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(70, 160); g.lineTo(130, 220); g.lineTo(235, 90); g.stroke();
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
function track(L, cam, z, layer, k = 1) {
  if (k <= 0.01) return;
  box(L, cam, [TR_X0 + TRACK_W / 2, TRACK_T / 2 + (1 - k) * 0.6, z], { w: TRACK_W, h: TRACK_D, depth: TRACK_T, pitch: -Math.PI / 2, tex: rulerTex, color: K.slab, side: K.frame, shadowK: 0, gloss: 0.05, layer,
    pts: rrectPts(TRACK_W, TRACK_D, 0.03, 3), alpha: clamp(k * 1.5) });
}
const BAR_COL = { data: [K.blue, K.blueDeep], tail: [K.amber, K.amberDeep], low: [K.amberDeep, '#6E5004'] };
const barH = (kind) => (kind === 'low' ? LOW_H : FULL_H);
// one hump: segments clipped to `now` (seconds after the hump's start); `rise` lifts the data block
function hump(L, cam, z, layer, segs, now, rise = 1, edge = null) {
  const s0 = segs[0].t0;
  for (const s of segs) {
    const t1 = Math.min(s.t1, s0 + now); if (t1 <= s.t0 + 0.02) continue;
    const h = barH(s.kind) * (s.kind === 'data' ? rise : 1); if (h < 0.005) continue;
    const [c, sd] = BAR_COL[s.kind];
    box(L, cam, [X((s.t0 + t1) / 2), TRACK_T + h / 2, z + BAR_DZ], { w: X(t1 - s.t0), h, depth: BAR_D, color: c, side: sd, shadowK: 0, gloss: 0.22, layer,
      pts: rrectPts(X(t1 - s.t0), h, Math.min(0.012, X(t1 - s.t0) / 3), 2), edge, edgeW: 5 });
  }
}
// a request block resting on (or flying to) the top of its hump's full-power section
const cubeRest = (z, tStart, level = 0, rise = 1) => [X(tStart) + CUBE_W / 2 + 0.005, TRACK_T + FULL_H * rise + CUBE_H / 2 + level * CUBE_H, z + BAR_DZ];
function cube(L, cam, p, label, layer, o = {}) {
  const [qx, qy] = squash(o.impact || 0);
  box(L, cam, [p[0], p[1] - (1 - qy) * CUBE_H / 2, p[2]], { w: CUBE_W, h: CUBE_H, depth: CUBE_D, tex: cubeTex(label), color: K.pale, side: K.gray, sx: qx, sy: qy, scale: o.scale ?? 1, shadowK: o.shadowK ?? 0, gloss: 0.25, layer, edge: o.edge, edgeW: 5, yaw: o.yaw || 0 });
}
const dropTo = (p, t, t0, d = 0.38, hgt = 0.9) => { const u = ev(t, t0, d); return { p: [p[0], p[1] + hgt * (1 - easeIn(u)), p[2]], impact: pulse(t, t0 + d, 0.22), k: t >= t0 ? 1 : 0 }; };
const hopTo = (a, b, t, t0, d = 0.42, hgt = 0.35) => { const u = ease(ev(t, t0, d)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 4 * hgt * u * (1 - u), lerp(a[2], b[2], u)]; };
function tag(L, cam, p, tex, w, h, k, layer = 6, edge = null) {
  if (k <= 0.01) return;
  box(L, cam, p, { w, h, depth: 0.04, tex, color: K.white, side: K.gray, pitch: FACE.pitch, yaw: FACE.yaw, scale: k, shadowK: 0, gloss: 0.18, layer, edge, edgeW: 6, pts: rrectPts(w, h, Math.min(w, h) * 0.18, 3) });
}
const TAG_DATA = tagTex('1 s', K.blue, K.white, 360, 220), TAG_18 = tagTex('18 s ON', K.amber, K.ink, 720, 240, 150);
const TAG_5 = tagTex('+5 s', K.amber, K.ink, 420, 200, 130), TAG_12 = tagTex('+12 s', K.amberDeep, K.white, 480, 200, 130);
const wakeTex = (n, ok) => tagTex(`WAKE-UP ${n}`, ok ? K.green : K.red, ok ? K.ink : K.white, 760, 200, 118);
const WAKE_W = 0.66, WAKE_H = WAKE_W * 200 / 760, WAKE_Y = LOW_H + 0.27, WAKE_DX = 12.5;
const ASLEEP = tagTex('40 s ASLEEP', K.green, K.ink, 920, 220, 132);
const tagAbove = (z, ts, y = FULL_H + 0.3) => [X(ts), y, z + BAR_DZ];
const tagFront = (z, ts, y) => [X(ts), y, z + 0.22];
// the queue tray (an open box) on the floor
const TRAY_W = 0.46, TRAY_D = 0.34, TRAY_WALL = 0.15;
function tray(L, cam, p, k, layer, edge = null) {
  if (k <= 0.01) return;
  const s = k, P = (dx, dy, dz) => [p[0] + dx * s, p[1] + dy * s, p[2] + dz * s];
  box(L, cam, P(0, 0.02, 0), { w: TRAY_W, h: TRAY_D, depth: 0.04, pitch: -Math.PI / 2, color: K.blueDeep, side: K.navy, scale: s, shadowK: 0.5, gloss: 0.05, layer, sortP: P(0, 0, -0.3) });
  box(L, cam, P(0, TRAY_WALL / 2, -TRAY_D / 2), { w: TRAY_W, h: TRAY_WALL, depth: 0.03, color: K.blueDeep, side: K.navy, scale: s, shadowK: 0, gloss: 0.1, layer, sortP: P(0, 0, -0.3) });
  for (const sx of [-1, 1]) box(L, cam, P(sx * TRAY_W / 2, TRAY_WALL / 2, 0), { w: TRAY_D, h: TRAY_WALL, depth: 0.03, yaw: Math.PI / 2, color: K.blueDeep, side: K.navy, scale: s, shadowK: 0, gloss: 0.1, layer, sortP: P(sx * 0.1, 0, -0.2) });
  L.push({ p: P(0, 0, 0.3), layer: layer + 0.6, f: (ctx) => extrude(ctx, cam, { p: P(0, TRAY_WALL / 2, TRAY_D / 2), sx: s, sy: s, pts: rrectPts(TRAY_W, TRAY_WALL, 0.02, 2), depth: 0.03, color: K.blue, side: K.blueDeep, tex: queueTex, texW: TRAY_W, texH: TRAY_WALL, gloss: 0.15, edge, edgeW: 6 }) });
}
const inTray = (p, j, s = 1) => [p[0], p[1] + (0.04 + CUBE_H / 2 + j * CUBE_H) * s, p[2]];

// ================================= the shots =================================
const HUMP = (H, j) => H[j];
const SEP_T0 = SEP_H.map((h) => h[0].t0);                                 // 0, 20, 40
// separate track, hump j at time t: [now, rise, cube position/impact]
function sepState(t, j, i) {
  if (i === SH.hook) return { now: 18, rise: 1, cube: { p: cubeRest(ZB, 0), impact: 0 } };
  if (j === 0) {
    const d = dropTo(cubeRest(ZB, 0, 0, 0), t, T.phones - 0.1);
    const rise = easeOut(ev(t, T.radio2 - 0.05, 0.25));
    let now = 1 + 5 * ease(ev(t, T.doesnt, T.away + 0.3 - T.doesnt));
    now += 12 * ease(ev(t, T.twelve - 0.05, 0.6));
    return { now, rise, cube: { p: rise > 0 ? cubeRest(ZB, 0, 0, rise) : d.p, impact: d.impact, k: d.k } };
  }
  const t0 = j === 1 ? T.tiny - 0.12 : T.requests - 0.12, land = t0 + 0.38;
  const d = dropTo(cubeRest(ZB, SEP_T0[j], 0, 0), t, t0);
  const rise = easeOut(ev(t, land, 0.2));
  return { now: 1 + 17 * ease(ev(t, land + 0.12, 0.55)), rise, cube: { p: rise > 0 ? cubeRest(ZB, SEP_T0[j], 0, rise) : d.p, impact: d.impact, k: d.k } };
}
const TRAY_P = [TR_X0 - 0.36, 0, ZF];
function buildHook(L, cam, t) {
  if (HOOK_VARIANT === 'B') { buildBoard(L, cam, 99, SH.one, true); return; }
  track(L, cam, ZB, 1);
  const s = sepState(t, 0, SH.hook);
  hump(L, cam, ZB, 2, SEP_H[0], s.now, 1, glowEdge(0.3 + 0.5 * pulse(t, T.eighteen - 0.06, 0.8), '255,185,0'));
  cube(L, cam, s.cube.p, REQ[0], 2.5, { impact: 0.5 * pulse(t, T.second1 - 0.05, 0.3) });
  tag(L, cam, [X(0) - 0.22, TRACK_T + FULL_H * 0.55, ZB + 0.14], TAG_DATA, 0.29, 0.177, 1 + 0.12 * pulse(t, T.data1 - 0.06, 0.4));
  tag(L, cam, tagAbove(ZB, 13, LOW_H + 0.27), TAG_18, 0.72, 0.24, 1 + 0.1 * pulse(t, T.eighteen - 0.06, 0.4), 6, glowEdge(pulse(t, T.eighteen - 0.06, 0.8)));
}
// shots 1-6: one continuous stage (the separate track, then the batched track in front of it)
function buildBoard(L, cam, t, i, still = false) {
  track(L, cam, ZB, 1);
  const awakeK = pulse(t, T.awake - 0.06, 0.9);
  for (let j = 0; j < 3; j++) {
    const s = still ? { now: 18, rise: 1, cube: null } : sepState(t, j, i);
    if (j > 0 && i < SH.minute) continue;
    if (!still && s.now <= 1.01 && s.rise <= 0 && !(s.cube.k)) continue;
    hump(L, cam, ZB, 2, SEP_H[j], s.now, s.rise, i === SH.minute ? glowEdge(0.85 * awakeK, '255,185,0') : null);
    // the request blocks: on their humps until "queue", then hop into the tray, then onto the batched track
    if (!still) {
      const qt = T.queue - 0.04 + j * 0.15, ot = T.one6 - 0.06 + j * 0.09;
      const trayP = inTray(TRAY_P, j);
      let p = s.cube.p, impact = s.cube.impact, k = s.cube.k ?? 1;
      if (t >= qt) p = hopTo(s.cube.p, trayP, t, qt, 0.42, 0.4), impact = pulse(t, qt + 0.42, 0.2);
      if (t >= ot) { const r = batRise(t); p = hopTo(trayP, cubeRest(ZF, 0, j, r), t, ot, 0.36, 0.3); impact = pulse(t, ot + 0.36, 0.2); }
      const sent = 1 - easeIn(ev(t, T.twenty - 0.36 + j * 0.06, 0.26));           // the batched transfer is done: the requests leave
      if (k && sent > 0.01) cube(L, cam, p, REQ[j], t >= ot ? 4.5 : t >= qt ? 4.3 : 2.5, { impact, scale: sent });
    }
    // wake-up counters
    // (they step aside for the queue and front close-ups, then return for the wide comparison on "twenty")
    const aside = still ? 1 : 1 - easeIn(ev(t, SHOTS[SH.queue] + 0.12, 0.22)) + back(ev(t, T.twenty + 0.15 + j * 0.06, 0.35));
    const wk = still ? 1 : back(ev(t, j === 0 ? T.three4 + 0.1 : (j === 1 ? T.tiny : T.requests) + 0.26, 0.35)) * aside;
    if (i >= SH.minute && wk > 0.01) tag(L, cam, tagAbove(ZB, SEP_T0[j] + WAKE_DX, WAKE_Y), wakeTex(j + 1, false), WAKE_W, WAKE_H, wk, 2.7);
  }
  // shot 2 tags: +5 s at full power, +12 s at low, then the 18 s total
  if (i === SH.example || (i === SH.minute && t < SHOTS[SH.minute] + 0.35)) {
    const out = 1 - easeIn(ev(t, SHOTS[SH.minute] + 0.02, 0.3));
    tag(L, cam, tagFront(ZB, 3.5, 0.26), TAG_5, 0.31, 0.148, back(ev(t, T.five - 0.06, 0.35)) * out, 6, glowEdge(pulse(t, T.full - 0.05, 0.7)));
    tag(L, cam, tagFront(ZB, 12, 0.18), TAG_12, 0.35, 0.146, back(ev(t, T.twelve + 0.2, 0.35)) * out);
    tag(L, cam, tagAbove(ZB, 13, LOW_H + 0.27), TAG_18, 0.72, 0.24, back(ev(t, T.low + 0.1, 0.38)) * out);
  }
  if (i < SH.queue && !still) return;
  // the batched track and its queue tray drop in on "Better"
  const fk = still ? 1 : back(ev(t, T.better - 0.08, 0.45));
  track(L, cam, ZF, 3, fk);
  tray(L, cam, TRAY_P, still ? 0 : back(ev(t, T.better + 0.02, 0.4)) * (1 - easeIn(ev(t, T.one6 + 0.18, 0.2))), 4.1, glowEdge(pulse(t, T.together - 0.05, 0.7), '59,130,246'));
  if (i >= SH.one || still) {
    const r = still ? 1 : batRise(t);
    let now = 3 + 5 * ease(ev(t, T.wakeup + 0.2, 0.45)); now += 12 * ease(ev(t, T.twenty - 0.06, 0.55));
    if (still) now = 20;
    hump(L, cam, ZF, 4, BAT_H[0], now, r, glowEdge(pulse(t, T.on6 - 0.05, 0.8), '255,185,0'));
    if (still) for (let j = 0; j < 3; j++) cube(L, cam, cubeRest(ZF, 0, j), REQ[j], 4.5);
    const wk = still ? 1 : back(ev(t, T.wakeup + 0.08, 0.35));
    if (wk > 0.01) tag(L, cam, tagAbove(ZF, WAKE_DX + 1.5, WAKE_Y), wakeTex(1, true), WAKE_W, WAKE_H, wk, 4.7);
    const ak = still ? 1 : back(ev(t, T.forty - 0.06, 0.4));
    if (ak > 0.01) tag(L, cam, [X(40), 0.32, ZF + BAR_DZ], ASLEEP, 1.25, 0.3, ak, 4.7, glowEdge(pulse(t, T.asleep - 0.05, 0.8), '5,223,114'));
  }
  // shot 6: the JobScheduler reference card, in front of the board
  if (i === SH.sched && !still) {
    const dk = back(ev(t, T.job - 0.1, 0.42));
    if (dk > 0.01) {
      const ref = refCam(CAM.board), z = 2.6, pxW = 760, w = pxW * z / ref.focal, fc = facing(ref);
      box(L, cam, atScreen(ref, 520, 1250, z), { w, h: w * DOC_TH / DOC_TW, depth: 0.05, tex: schedTex, color: K.surface, side: K.slab, scale: dk, shadowK: 0, gloss: 0.2, layer: 8,
        pitch: fc.pitch, yaw: fc.yaw + 0.12, edge: glowEdge(pulse(t, T.batch7 - 0.05, 0.9), '59,130,246'), edgeW: 7 });
    }
  }
}
const batRise = (t) => easeOut(ev(t, T.wakeup - 0.04, 0.25));
// 7 payoff: the queue tray fills; it can wait → batch it ✓; Android's documented advice
const PAY_P = [0, 0, 0], PAY_S = 2.1;
function buildPay(L, cam, t) {
  const ref = refCam(CAM.pay);
  const tk = back(ev(t, SHOTS[SH.pay] + 0.1, 0.42));
  const edge = t >= T.batch8 - 0.05 ? glowEdge(0.5 + 0.5 * pulse(t, T.batch8 - 0.05, 0.9), '5,223,114') : glowEdge(pulse(t, T.wait - 0.05, 0.7), '255,185,0');
  tray(L, cam, PAY_P, tk * PAY_S, 2, edge);
  for (let j = 0; j < 3; j++) {
    const t0 = T.app - 0.1 + j * 0.16, d = dropTo(inTray(PAY_P, j, PAY_S), t, t0, 0.32, 0.42);
    if (!d.k) continue;
    const [qx, qy] = squash(d.impact);
    box(L, cam, [d.p[0], d.p[1] - (1 - qy) * CUBE_H * PAY_S / 2, d.p[2]], { w: CUBE_W, h: CUBE_H, depth: CUBE_D, tex: cubeTex(REQ[j]), color: K.pale, side: K.gray, sx: qx, sy: qy, scale: PAY_S, shadowK: 0, gloss: 0.25, layer: 2.3 + j * 0.01 });
  }
  const ck = back(ev(t, T.batch8 - 0.04, 0.32));
  if (ck > 0.01) box(L, cam, [TRAY_W * PAY_S / 2 + 0.1, (0.04 + CUBE_H * 2.6) * PAY_S, TRAY_D * PAY_S / 2], { w: 0.3, h: 0.3, depth: 0.05, tex: tickTex, color: K.green, side: K.greenDeep, pitch: FACE.pitch, yaw: FACE.yaw, scale: ck, shadowK: 0, layer: 7 });
  const dk = back(ev(t, T.if8 - 0.1, 0.4));
  if (dk > 0.01) {
    const z = 2.6, pxW = 640, w = pxW * z / ref.focal, fc = facing(ref);
    box(L, cam, atScreen(ref, 520, 1335, z), { w, h: w * PAYDOC_TH / DOC_TW, depth: 0.05, tex: payDocTex, color: K.surface, side: K.slab, scale: dk, shadowK: 0, gloss: 0.2, layer: 8,
      pitch: fc.pitch, yaw: fc.yaw + 0.12, edge: glowEdge(pulse(t, T.batch8 - 0.05, 0.9), '59,130,246'), edgeW: 7 });
  }
}

// ---- key points for fitting the cameras (fitcam.mjs) ----
const boxPts = (p, w, h, d, o = {}) => { const F = frame({ p, pitch: o.pitch || 0, yaw: o.yaw || 0 }); const P = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.push(F([sx * w / 2, sy * h / 2, sz * d / 2])); return P; };
const spanPts = (z, s0, s1, h) => boxPts([X((s0 + s1) / 2), TRACK_T + h / 2, z + BAR_DZ], X(s1 - s0), h, BAR_D);
const trackPts = (z, s0 = -1.3, s1 = 61.3) => boxPts([X((s0 + s1) / 2), TRACK_T / 2, z], X(s1 - s0), TRACK_T, TRACK_D);
const cubePts = (z, ts, lv = 0) => boxPts(cubeRest(z, ts, lv), CUBE_W, CUBE_H, CUBE_D);
const tagPts = (p, w, h) => boxPts(p, w, h, 0.04, FACE);
export const KEYS = {
  hookA: [...spanPts(ZB, 0, 18, FULL_H), ...cubePts(ZB, 0), ...tagPts([X(0) - 0.22, TRACK_T + FULL_H * 0.55, ZB + 0.14], 0.29, 0.177), ...tagPts(tagAbove(ZB, 13, LOW_H + 0.27), 0.72, 0.24), ...trackPts(ZB, -2, 19)],
  hump: [...spanPts(ZB, 0, 18, FULL_H), ...cubePts(ZB, 0), ...trackPts(ZB, -3, 21), ...tagPts(tagAbove(ZB, 13, LOW_H + 0.27), 0.72, 0.24), ...tagPts(tagFront(ZB, 12, 0.18), 0.35, 0.146)],
  minute: [...trackPts(ZB), ...spanPts(ZB, 0, 58, FULL_H), ...cubePts(ZB, 0), ...cubePts(ZB, 40), ...tagPts(tagAbove(ZB, 40 + WAKE_DX, WAKE_Y), WAKE_W, WAKE_H)],
  queue: [...spanPts(ZB, 0, 26, FULL_H), ...trackPts(ZB, -8, 26), ...trackPts(ZF, -8, 14), ...boxPts(inTray(TRAY_P, 1), TRAY_W, CUBE_H * 3 + 0.04, TRAY_D), ...cubePts(ZB, 0), ...cubePts(ZB, 20)],
  front: [...spanPts(ZF, 0, 20, FULL_H), ...cubePts(ZF, 0, 2), ...trackPts(ZF, -3, 24), ...tagPts(tagAbove(ZF, WAKE_DX + 1.5, WAKE_Y), WAKE_W, WAKE_H)],
  board: [...trackPts(ZB), ...trackPts(ZF), ...spanPts(ZB, 0, 58, FULL_H), ...cubePts(ZF, 0, 2), ...boxPts(TRAY_P, TRAY_W, TRAY_WALL, TRAY_D), ...tagPts([X(40), 0.32, ZF + BAR_DZ], 1.25, 0.3), ...tagPts(tagAbove(ZB, 40 + WAKE_DX, WAKE_Y), WAKE_W, WAKE_H)],
  pay: [...boxPts([0.03 * PAY_S, (0.04 + CUBE_H * 1.6) * PAY_S, 0], (TRAY_W + 0.2) * PAY_S, (0.04 + CUBE_H * 3.2) * PAY_S, TRAY_D * PAY_S)],
};

// ================================= cameras =================================
const CX = 510;                                                         // lens shift: the stage centres on x 510 (content box x 120-900)
const orbit = (c, a) => { const dx = c.eye[0] - c.at[0], dz = c.eye[2] - c.at[2], ca = Math.cos(a), sa = Math.sin(a);
  return { ...c, eye: [c.at[0] + dx * ca + dz * sa, c.eye[1], c.at[2] - dx * sa + dz * ca] }; };
const mixCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, k), at: mix3(a.at, b.at, k), cy: lerp(a.cy, b.cy, k) });
const pushCam = (a, b, k) => ({ eye: mix3(a.eye, b.eye, ease(k)), at: mix3(a.at, b.at, ease(clamp(k * 1.7))), cy: lerp(a.cy, b.cy, ease(k)) });   // the aim leads the dolly
const CAM = {                                                           // fitted with fitcam.mjs (key points fill the stage box below the headline)
  hookA: [{ eye: [-0.668,1.432,2.121], at: [0.381,0.383,0.023], cy: 1145 }, { eye: [-0.567,1.424,2.18], at: [0.384,0.387,0.019], cy: 1145 }],
  hookB: [{ eye: [-2.355,3.119,3.653], at: [1.294,0.018,0.552], cy: 1135 }, { eye: [-2.239,3.243,3.966], at: [1.336,0.044,0.579], cy: 1135 }],
  hump: { eye: [-0.466,1.399,2.125], at: [0.528,0.342,0.011], cy: 1140 },
  minute: { eye: [-1.636,2.222,1.961], at: [1.457,0.057,-0.204], cy: 1135 },
  queue: { eye: [-2.138,2.026,2.397], at: [0.335,0.204,0.314], cy: 1135 },
  front: { eye: [-1.034,1.876,3.195], at: [0.581,0.491,0.887], cy: 1140 },
  board: { eye: [-2.355,3.119,3.653], at: [1.294,0.018,0.552], cy: 1135 },
  boardUp: { eye: [-3.273,5.723,7.496], at: [1.547,0.213,0.609], cy: 925 },
  pay: { eye: [-1.493,2.467,4.495], at: [0.073,0.678,0.021], cy: 955 },
};
function camAt(t, i) {
  let c; const span = (j) => [SHOTS[j], SHOTS[j + 1] - SHOTS[j]];
  if (i === SH.hook) c = mixCam(...(HOOK_VARIANT === 'B' ? CAM.hookB : CAM.hookA), ease(ev(t, ...span(i))));
  else if (i === SH.radio) c = orbit(CAM.hump, lerp(0.05, 0.0, ease(ev(t, ...span(i)))));
  else if (i === SH.example) c = orbit(CAM.hump, lerp(0.0, -0.05, ease(ev(t, ...span(i)))));
  else if (i === SH.minute) c = pushCam(orbit(CAM.hump, -0.05), CAM.minute, ev(t, SHOTS[i], 0.75));
  else if (i === SH.queue) c = pushCam(CAM.minute, CAM.queue, ev(t, SHOTS[i] - 0.05, 0.9));
  else if (i === SH.one) c = t < T.twenty - 0.3 ? pushCam(CAM.queue, CAM.front, ev(t, SHOTS[i], 0.7)) : pushCam(CAM.front, CAM.board, ev(t, T.twenty - 0.3, 1.1));
  else if (i === SH.sched) c = orbit(CAM.board, lerp(0.03, 0.06, ease(ev(t, ...span(i)))));
  else c = orbit(CAM.pay, lerp(0.06, -0.03, ease(ev(t, ...span(i)))));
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
  floor(ctx, cam, FLOOR, { at: [1.2, 0, 0.4], radius: 6, strength: 0.2 });
  horizonFog(ctx, cam);
  const L = [];
  if (i === SH.hook) buildHook(L, cam, t);
  else if (i === SH.pay) buildPay(L, cam, t);
  else buildBoard(L, cam, t, i);
  paintList(ctx, cam, L);
  return { cam, i };
}

// ================================= headlines (one at a time) =================================
const HEAD_CX = 500, HEAD_MAXW = 700, HEAD_OUT = 0.32;
const WIPE_END = (j) => SHOTS[j] + 0.25 + 0.02;                        // a headline never rises while the blue wipe band crosses it
const HOOK_MAXW = 800;
export const HOOK_LINES = HOOK_VARIANT === 'B' ? ['SAME 3 REQUESTS', '3 WAKE-UPS OR 1?'] : ['1 SECOND OF DATA', 'RADIO ON FOR 18'];
function headlines(ctx, t) {
  if (t < SHOTS[SH.radio] + 0.25) {
    const k = 1 - ev(t, SHOTS[SH.radio] - HEAD_OUT, 0.3);
    ctx.save(); ctx.shadowColor = 'rgba(3,6,16,0.95)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 6;
    const fit = (s, z) => Math.min(z, z * HOOK_MAXW / textW(ctx, s, z, 'IDXB'));
    const z = Math.min(fit(HOOK_LINES[0], 150), fit(HOOK_LINES[1], 150));
    text(ctx, HOOK_LINES[0], HEAD_CX, 600, { size: z, font: 'IDXB', alpha: k });
    text(ctx, HOOK_LINES[1], HEAD_CX, 600 + z * 1.02, { size: z, font: 'IDXB', color: K.amber, alpha: k });
    ctx.restore();
  }
  const hl = (str, y, size, t0, o) => { const w = textW(ctx, str, size, 'IDXB', -1); kword(ctx, str, HEAD_CX, y, w > HEAD_MAXW ? size * HEAD_MAXW / w : size, t, t0, o); };
  hl('NO INSTANT OFF', 620, 120, Math.max(T.radio2 - 0.06, WIPE_END(SH.radio)), { t1: SHOTS[SH.example] - HEAD_OUT, color: K.white });
  hl("ANDROID'S 3G EXAMPLE", 620, 104, T.androids3 - 0.06, { t1: T.five - 0.4, color: K.blue });
  hl('5 s FULL · 12 s LOW', 620, 112, T.five - 0.06, { t1: SHOTS[SH.minute] - HEAD_OUT, color: K.amber });
  hl('3 REQUESTS A MINUTE', 620, 106, T.three4 - 0.06, { t1: T.almost - 0.4, color: K.white });
  hl('AWAKE 54 OF 60 s', 620, 112, T.almost - 0.06, { t1: SHOTS[SH.queue] - HEAD_OUT, color: K.red });
  hl('QUEUE THEM', 620, 124, T.queue - 0.06, { t1: SHOTS[SH.one] - HEAD_OUT, color: K.blue });
  hl('1 WAKE-UP', 620, 124, T.one6 - 0.06, { t1: T.twenty - 0.4, color: K.green });
  hl('20 s ON · 40 s ASLEEP', 620, 104, T.twenty - 0.06, { t1: SHOTS[SH.sched] - HEAD_OUT, color: K.green });
  hl('JOBSCHEDULER', 620, 120, T.job - 0.06, { t1: T.batch7 - 0.4, color: K.white });
  hl('BATCH AND DEFER', 620, 116, T.batch7 - 0.06, { t1: SHOTS[SH.pay] - HEAD_OUT, color: K.blue });
  hl('BUILDING AN APP?', 620, 112, Math.max(T.building - 0.06, WIPE_END(SH.pay)), { t1: T.if8 - 0.4, color: K.white });
  hl('IF IT CAN WAIT, BATCH IT', 620, 100, T.if8 - 0.06, { t1: CTA_AT, color: K.green });
}

// ---- captions (upper safe band y 280-460) ----
const CAPS = [
  { t0: VL('L1').t0, lines: ['One second of data'] },
  { t0: T.kept, lines: ['kept the radio on for 18.'] },
  { t0: VL('L2').t0, lines: ["A phone's radio doesn't", 'switch off right away.'] },
  { t0: VL('L3').t0, lines: ["Android's 3G example:"] },
  { t0: T.five, lines: ['5 seconds at full power,'] },
  { t0: T.then3, lines: ['then 12 at low.'] },
  { t0: VL('L4').t0, lines: ['So three tiny requests', 'a minute keep it awake'] },
  { t0: T.almost, lines: ['almost the whole minute.'] },
  { t0: VL('L5').t0, lines: ['Better: queue them,'] },
  { t0: T.and5, lines: ['and send them together.'] },
  { t0: VL('L6').t0, lines: ['One wake-up.'] },
  { t0: T.twenty, lines: ['20 seconds on, 40 asleep.'] },
  { t0: VL('L7').t0, lines: ["Android's JobScheduler"] },
  { t0: T.tries, lines: ['tries to batch and defer jobs.'] },
  { t0: VL('L8').t0, lines: ['Building an app?'] },
  { t0: T.if8, lines: ['If a request can wait,', 'batch it.'], tEnd: VL('L9').t0 - 0.05 },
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
  add(T.second1 - 0.05, 'tick'); add(T.eighteen - 0.06, 'reject');
  add(T.phones - 0.1 + 0.38, 'drop'); add(T.radio2 - 0.05, 'pop');
  add(T.doesnt, 'slide', { soft: true });
  add(T.five - 0.06, 'tick'); add(T.twelve - 0.05, 'slide', { soft: true }); add(T.twelve + 0.2, 'tick'); add(T.low + 0.1, 'blip');
  add(SHOTS[SH.minute] + 0.02, 'unpop');
  add(T.three4 + 0.1, 'tick');
  add(T.tiny - 0.12 + 0.38, 'drop'); add(T.requests - 0.12 + 0.38, 'drop');
  add(T.tiny + 0.26, 'tick'); add(T.requests + 0.26, 'tick');
  add(T.awake - 0.06, 'reject');
  add(T.better - 0.08, 'clack', { soft: true });
  for (let j = 0; j < 3; j++) add(T.queue - 0.04 + j * 0.15, 'hop');
  add(T.together - 0.05, 'confirm');
  for (let j = 0; j < 3; j++) add(T.one6 - 0.06 + j * 0.09, 'hop', { hi: true });
  add(T.wakeup - 0.04, 'pop'); add(T.twenty - 0.36, 'unpop'); add(T.twenty - 0.06, 'slide', { soft: true }); add(T.forty - 0.06, 'confirm');
  add(T.job - 0.1, 'paper'); add(T.batch7 - 0.05, 'blip', { hi: true });
  add(SHOTS[SH.pay] + 0.1, 'slide', { soft: true });
  for (let j = 0; j < 3; j++) add(T.app - 0.1 + j * 0.16 + 0.32, 'drop');
  add(T.if8 - 0.1, 'type', { soft: true }); add(T.batch8 - 0.04, 'confirm');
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
export const DEV = { CAM, camAt, SHOTS, SH, T, KEYS, refCam, atScreen };
