// Shots, acting, the café tape measure and the giant tape-hook cut-away for "Why is the hook loose?" (Recall, english-39).
// Everything is a pure function of t.
//
// Mechanism (see docs/SOURCES.md): the hook is riveted through slotted holes, so it slides along the blade by about its own thickness.
// Hooked over an edge and pulled, it slides out and the zero sits at the lip's inside face; pushed against a wall, it slides in and the
// zero sits at the lip's outside face. The hook's thickness (and so the slide), the speeds and the café wiggle are drawn larger than real.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { HK } from './hook.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
export const CASE_AT = [0.16, 1.3, -0.2];   // small tape measure held in the right hand (world)
const T = HK.T;

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.6, 5.0, 27.9, 29.4];

  // ---------------------------------------------------------------- key times
  const W_HOOK = [0.5, 1.05, 1.5];                       // hook shot: slides in, out, in (clicks)
  const P_GO = C.pull5 - 0.05, P_TOUCH = C.slides5 - 0.02, P_STOP = C.out5 + 0.16;   // pull: start, the lip meets the edge, slid fully out
  const Q_GO = C.push6 + 0.25, Q_TOUCH = C.slides6 - 0.02, Q_STOP = C.in6 + 0.16;    // push: start, the lip meets the wall, slid fully in
  const B_OUT = [C.either7 + 0.15], B_IN = [C.reading7 + 0.3];   // payoff: pulled then pushed, zero fixed
  const CAFE_W = [2.25, 2.55, 2.85, 3.15, 3.45], PA_S = C.slide3 - 0.05, TH_S = C.slides4 - 0.02, BW = C.wiggle7 - 0.05, BEND = C.bent7 - 0.05;

  /** giant state: blade offset X (world x of the scale's zero), slide h (0 = out .. T = in), props, glows */
  function giant(t, id) {
    const s = { X: 0, h: T, bend: 0, board: 0, wall: 0, zeroA: 0, gapA: 0, rivetHi: 0, hookHi: 0, pullA: 0, pushA: 0, arrowX: 2.6 };
    if (id === 'hook_giant') {
      s.h = key(t, [[0, 0], [W_HOOK[0], 0], [W_HOOK[0] + 0.13, T, E.in], [W_HOOK[1], T], [W_HOOK[1] + 0.13, 0, E.in], [W_HOOK[2], 0], [W_HOOK[2] + 0.13, T, E.in]]);
      s.gapA = 1;
    }
    if (id === 'giant_parts') {
      const tS = PA_S;
      s.h = key(t, [[SH(id).t0, 0], [tS, 0], [tS + 0.18, T, E.in], [tS + 0.55, T], [tS + 0.73, 0, E.in]]);
      s.rivetHi = win(t, C.riveted3 - 0.1, C.so3, 0.15, 0.2); s.gapA = win(t, C.slots3 - 0.1, SH(id).t1 + 1, 0.15, 0.1);
    }
    if (id === 'giant_thick') {   // on "slides" the hook slides in and back out (showing its travel), then the brackets compare
      s.h = key(t, [[SH(id).t0, 0], [TH_S, 0], [TH_S + 0.2, T, E.in], [TH_S + 0.45, T], [TH_S + 0.65, 0, E.in]]);
      s.gapA = 1; s.hookHi = 0.35 * win(t, C.hook4 - 0.1, SH(id).t1 + 1, 0.15, 0.1);
    }
    if (id === 'giant_pull') {
      s.board = 1;
      s.X = key(t, [[SH(id).t0, -1.25], [P_GO, -1.25], [P_TOUCH, -T, E.io], [P_STOP, 0, E.out]]);
      s.h = clamp(-s.X, 0, T);
      s.pullA = win(t, C.pull5 - 0.2, C.measure5, 0.15, 0.2); s.arrowX = 0.55;
      s.gapA = seg(t, P_TOUCH - 0.1, P_STOP); s.zeroA = win(t, C.so5 - 0.05, SH(id).t1 + 1, 0.2, 0.1);
      s.hookHi = 0.3 * pulse(t, P_TOUCH - 0.05, P_STOP + 0.3);
    }
    if (id === 'giant_push') {
      s.wall = 1;
      s.X = key(t, [[SH(id).t0, 1.25], [Q_GO, 1.25], [Q_TOUCH, T, E.io], [Q_STOP, 0, E.out]]);
      s.h = clamp(T - s.X, 0, T);
      s.pushA = win(t, C.push6 + 0.05, C.measure6, 0.15, 0.2); s.arrowX = 0.55;
      s.gapA = 1 - seg(t, Q_TOUCH - 0.05, Q_STOP); s.zeroA = win(t, C.so6 - 0.05, SH(id).t1 + 1, 0.2, 0.1);
      s.hookHi = 0.3 * pulse(t, Q_TOUCH - 0.05, Q_STOP + 0.3);
    }
    if (id === 'giant_both') {
      // pulled out, then pushed in: the zero line never moves (the face that touches is always at zero); a quick wiggle; then a bent lip
      const w0 = BW;
      s.h = key(t, [[SH(id).t0, T], [B_OUT[0], T], [B_OUT[0] + 0.2, 0, E.in], [B_IN[0], 0], [B_IN[0] + 0.2, T, E.in], [w0, T], [w0 + 0.12, 0, E.in], [w0 + 0.3, 0],
        [w0 + 0.42, T, E.in], [w0 + 0.6, T], [w0 + 0.72, 0, E.in]]);
      s.zeroA = 1; s.gapA = 0.8 * (1 - seg(t, C.a7 - 0.2, C.a7)); s.hookHi = 0.3 * pulse(t, w0 - 0.1, w0 + 0.9);
      s.bend = 0.2 * seg(t, BEND, BEND + 0.35, E.out);
    }
    return s;
  }

  /** café tape: length (m), hook slide 0 (out) .. 1 (in), hook glow */
  function small(t, id) {
    if (id === 'cafe_react') {
      const w = CAFE_W;   // little wiggles on "wiggles"
      const ks = [[2.0, 0]]; w.forEach((x, i) => ks.push([x, i % 2 ? 0 : 1, E.in], [x + 0.13, i % 2 ? 0 : 1]));
      return { len: 0.24, slide: key(t, ks), hi: 0.35 * win(t, 2.15, C.its2 + 0.2, 0.15, 0.3), holding: t < C.its2 + 0.25 };
    }
    return { len: 0, slide: 0, hi: 0, holding: false };
  }

  // ---------------------------------------------------------------- performer
  function person(t, id, hookW) {
    const q = { yaw: 0, legs: [0, 0] };
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14));
    q.blink = bl; q.pole = [[-0.8, -0.5, -0.4], [0.8, -0.5, -0.5]];
    q.pos = ROOT; q.twist = 0;
    if (id === 'cafe_react') {
      const sm = small(t, id), toUs = key(t, [[C.its2 - 0.1, 0], [C.its2 + 0.35, 1, E.io]]);
      const doubt = key(t, [[2.1, 0], [2.4, 1], [C.its2 - 0.1, 1], [C.its2 + 0.2, 0]]);
      q.lean = 0.06 - 0.02 * toUs; q.tilt = 0.02 * toUs;
      q.headPitch = 0.24 * (1 - toUs) - 0.02 * toUs; q.headYaw = -0.15 * (1 - toUs); q.headRoll = 0.07 * doubt + 0.02 * toUs;
      q.look = [-0.3 * (1 - toUs), -0.6 * (1 - toUs) + 0.05 * toUs];
      q.browL = 0.35 + 0.35 * doubt * 0 + 0.55 * toUs; q.browR = 0.2 + 0.5 * doubt + 0.5 * toUs; q.browAngle = -0.2 * doubt + 0.15 * toUs;
      q.smile = 0.25 + 0.05 * doubt + 0.5 * toUs; q.open = 0.15 * pulse(t, C.broken2 - 0.1, C.broken2 + 0.4); q.frown = 0.25 * doubt; q.squint = 0.3 * doubt;
      const caseW = V(...CASE_AT);
      q.handR = caseW.clone().add(V(0.035, -0.035, -0.02));
      q.handL = sm.holding && hookW ? hookW.clone().add(V(-0.012, -0.012, 0.0)) : V(-0.24, 0.97, -0.33).lerp(V(-0.2, 1.08, -0.2), 0.6 * toUs);
      return { q, caseW, cafe: true };
    }
    // CTA behind the counter (as E35–E38)
    q.lean = 0.04; q.tilt = key(t, [[0, 0], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = -0.02; q.headYaw = 0; q.headRoll = 0.02; q.look = [0, 0.05];
    q.browL = 0.4; q.browR = 0.4; q.browAngle = 0.15; q.smile = key(t, [[26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]); q.open = 0; q.frown = 0; q.squint = 0;
    q.handR = V(0.17, 0.965, -0.37); q.handL = V(-0.24, 0.97, -0.33);
    return { q, caseW: null, cafe: id.startsWith('cafe') };
  }

  // ---------------------------------------------------------------- cameras
  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const orbit = (tx, ty, tz, d, yaw, pitch, fov = 40) => { const tg = g(tx, ty, tz); return { pos: tg.clone().add(V(d * Math.sin(yaw) * Math.cos(pitch), d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch))), target: tg, fov }; };
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(0.36, 0.42, -0.3, 3.2, -0.85, 0.36, 54), orbit(0.36, 0.42, -0.3, 3.05, -0.82, 0.36, 54), ee);
      case 'cafe_react': return mixC({ pos: V(0.0, 1.55, 0.9), target: V(0.0, 1.51, -0.3), fov: 44 }, { pos: V(0.0, 1.55, 0.84), target: V(0.0, 1.52, -0.3), fov: 44 }, ee);
      case 'giant_parts': return mixC(orbit(1.4, 0.3, -0.3, 8.5, 0.32, 0.36), orbit(0.55, 0.0, -0.3, 5.4, 0.24, 0.36), seg(t, sh.t0, C.riveted3 + 0.3));
      case 'giant_thick': return mixC(orbit(0.15, -0.2, -0.1, 4.0, 0.06, 0.08), orbit(0.15, -0.2, -0.1, 3.7, 0.05, 0.08), ee);
      case 'giant_pull': return mixC(orbit(-0.05, -0.25, -0.3, 6.8, 0.14, 0.16), orbit(-0.05, -0.25, -0.3, 6.0, 0.12, 0.16), seg(t, sh.t0, P_STOP));
      case 'giant_push': return mixC(orbit(0.75, -0.15, -0.3, 6.8, 0.16, 0.16), orbit(0.2, -0.15, -0.3, 6.0, 0.14, 0.16), seg(t, sh.t0, Q_STOP));
      case 'giant_both': return mixC(orbit(0.35, -0.1, -0.3, 6.0, 0.16, 0.24), orbit(0.3, -0.15, -0.3, 5.4, 0.12, 0.22), ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      rivetTag: W('giant_parts', C.riveted3 - 0.1), slotTag: W('giant_parts', C.slots3 - 0.1),
      slideBr: W('giant_thick', C.slides4 - 0.1), thickBr: W('giant_thick', C.hook4 - 0.15), sameTag: W('giant_thick', C.thick4 - 0.05),
      edgeTag: 0, zeroIn: W('giant_pull', C.inside5 - 0.1), zeroOut: W('giant_push', C.outside6 - 0.1),
      trueTag: W('giant_both', C.true7 - 0.1, C.a7 - 0.1), bentTag: W('giant_both', C.bent7 + 0.15),
      wiggle: shot === 'cafe_react' ? win(t, 2.15, 3.72, 0.12, 0.2) : 0, hookArrow: shot === 'hook_giant' ? 1 : 0,
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  const events = { W_HOOK, CAFE_W, PA_S, TH_S, P_GO, P_TOUCH, P_STOP, Q_GO, Q_TOUCH, Q_STOP, B_OUT, B_IN, BW, BEND };
  return { shotAt, giant, small, person, camera, overlay, cues: C, events };
}
