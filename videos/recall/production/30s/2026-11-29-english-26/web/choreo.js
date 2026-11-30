// Shots, acting, the café pen and the giant click-pen mechanism for "One click out. Next click in." (Recall, english-26).
// Everything is a pure function of t.
//
// Mechanism (K. Weisser, US 3,137,276; Mitsubishi Pencil, US 5,918,993): pressing drives the cam's lugs down past the ridges and the
// button's slanted teeth turn the cam a step; on release the spring pushes the cam up, the ridges' slanted ends turn it on into the next
// opening — alternately a ledge (held low: tip out) and a long channel (rises all the way: tip in). Timing and travel are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { PN, clickPolyline, isLedge } from './pen.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PEN = [30, 0, 0];
const { p, s, delta, w } = PN;

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T0 = id => tl.shots.find(q => q.id === id).t0, T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.2, 4.5, 25.0, 27.9, 29.4];

  // ---------------------------------------------------------------- giant clicks: keyframes [time, index along P0..P5]
  const quick = (ta) => [[ta - 0.4, 0], [ta - 0.31, 1], [ta - 0.26, 2], [ta - 0.24, 2], [ta - 0.18, 3], [ta - 0.08, 4], [ta, 5]];
  const CLICKS = [
    [[0.08, 0], [0.17, 1], [0.24, 2], [0.27, 2], [0.33, 3], [0.43, 4], [0.53, 5]],                       // hook: out ("click out")
    [[1.04, 0], [1.12, 1], [1.19, 2], [1.22, 2], [1.28, 3], [1.38, 4], [1.56, 5]],                       // hook: in ("next click in")
    [[7.75, 0], [C.ridges - 0.05, 1], [C.turn + 0.05, 1], [C.little + 0.05, 2], [C.letgo + 0.05, 2],     // explained click: down past the
      [C.letgo + 0.35, 3], [C.catches + 0.25, 4], [C.ledge - 0.05, 5]],                                    // ridges, turn, catch on the ledge
    [[17.3, 0], [17.62, 1], [17.92, 1], [C.turns + 0.2, 2], [C.turns + 0.25, 2], [18.5, 3], [C.channel, 4], [C.channel + 0.25, 4],
      [C.in7 - 0.15, 5]],                                                                                  // into the long channel, spring returns it
    quick(C.ledgeA), quick(C.ledgeA + 0.42), quick(C.ledgeA + 0.84), quick(C.ledgeA + 1.26),             // path trace: ledge, channel, ledge, channel
  ];
  const NUDGE = { t0: 5.0, t1: 5.45, t2: C.pushes, t3: C.pushes + 0.55, depth: 0.7 };   // partial press (not past the ridges): no turn
  const idxAt = (ks, t) => {   // piecewise eased index
    if (t <= ks[0][0]) return ks[0][1];
    for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const [a, ia] = ks[i - 1], [b, ib] = ks[i]; return ia + (ib - ia) * E.io((t - a) / Math.max(1e-6, b - a)); }
    return ks[ks.length - 1][1];
  };
  const pointAt = (poly, f) => {   // f along vertex indices
    const i = Math.min(poly.length - 2, Math.floor(f)), u = f - i;
    return [poly[i][0] + (poly[i + 1][0] - poly[i][0]) * u, poly[i][1] + (poly[i + 1][1] - poly[i][1]) * u];
  };
  // precomputed polylines of every click (hero lug = cam angle - p)
  const PRE = []; { let A = 0, y = PN.yLong;
    for (const ks of CLICKS) { const c = A - p, P = clickPolyline(c, y); PRE.push({ ks, c, A0: A, y0: y, y1: P.y1, poly: [...P.press, ...P.release.slice(1)] }); A += p; y = P.y1; } }
  const segLen = (poly, i) => Math.hypot(poly[i + 1][0] - poly[i][0], poly[i + 1][1] - poly[i][1]);
  const lenTo = (poly, f) => { let L = 0; for (let i = 0; i < poly.length - 1; i++) { if (f >= i + 1) L += segLen(poly, i); else { L += segLen(poly, i) * Math.max(0, f - i); break; } } return L; };
  /** giant state: cam angle A (hero lug = A - p), lug-top height y, button tooth-top height */
  function giant(t) {
    let A = 0, y = PN.yLong, btn = PN.btnRest(PN.yLong), phase = 'rest';
    for (const K of PRE) {
      if (t < K.ks[0][0]) break;
      if (t >= K.ks[K.ks.length - 1][0]) { A = K.A0 + p; y = K.y1; btn = PN.btnRest(y); continue; }
      const f = idxAt(K.ks, t), [a, yy] = pointAt(K.poly, f), x1 = K.c + delta + w / 2;
      btn = f <= 2 ? yy + s * (x1 - a) : yy + s * w / 2 + s * delta * E.io(clamp(f - 2));
      return { A: a + p, y: yy, btn, phase: f <= 2 ? 'press' : 'release' };
    }
    if (t >= NUDGE.t0 && t < NUDGE.t3 + 0.6) {   // the partial press in the spring shot (state: tip in)
      const d = NUDGE.depth * (t < NUDGE.t2 ? seg(t, NUDGE.t0, NUDGE.t1, E.io) : 1 - seg(t, NUDGE.t2, NUDGE.t3, E.out3));
      y -= d; btn = PN.btnRest(y); phase = 'nudge';
    }
    return { A, y, btn, phase };
  }
  /** the traced path for the path_trail shot (drawn on the lug that starts at -45°) and the drawn fraction (by path length) */
  const TR = PRE.slice(4);
  function trailPoly() { const out = []; TR.forEach((K, i) => out.push(...(i ? K.poly.slice(1) : K.poly).map(([a, yy]) => [a - 4 * p, yy]))); return out; }
  function trailFrac(t) {
    const tot = TR.reduce((a, K) => a + lenTo(K.poly, K.poly.length - 1), 0); let acc = 0;
    for (const K of TR) { if (t >= K.ks[K.ks.length - 1][0]) acc += lenTo(K.poly, K.poly.length - 1); else { if (t > K.ks[0][0]) acc += lenTo(K.poly, idxAt(K.ks, t)); break; } }
    return acc / tot;
  }

  // ---------------------------------------------------------------- café pen (small): clicks toggle the tip
  const PEN_CLICKS = [2.35, 2.8, C.outA, C.inA, C.outB, C.inB, 25.25];
  function smallPen(t) {
    let out = 0, press = 0;
    PEN_CLICKS.forEach((tc, i) => { if (t >= tc + 0.04) out = (i % 2 === 0) ? 1 : 0; press = Math.max(press, pulse(t, tc - 0.04, tc + 0.1)); });
    return { out, press };
  }

  function person(t, penAt) {
    const q = { yaw: 0 };
    const lookPen = (t >= 2.1 && t < C.so) || (t >= 23.7 && t < 25.6) ? 1 : 0;
    q.lean = 0.04 + 0.03 * lookPen; q.twist = 0; q.tilt = key(t, [[0, 0], [C.so, 0], [C.so + 0.3, 0.08], [4.8, 0.08], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = 0.04 * lookPen - 0.02; q.headYaw = 0.32 * lookPen; q.headRoll = t >= C.so && t < 4.8 ? 0.1 : 0.02;
    q.look = lookPen ? [0.7, -0.1] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const puzzled = t >= C.so && t < 4.8;
    q.squint = puzzled ? 0.25 : 0;
    q.browL = 0.5 + (puzzled ? 0.6 : 0); q.browR = 0.5 + (puzzled ? -0.1 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [2.8, 0.45], [C.so, 0.2], [4.8, 0.3], [23.7, 0.45], [25.3, 0.8], [C.smile2, 0.95], [30, 0.9]]);
    q.open = 0.15 * pulse(t, C.know - 0.1, C.know + 0.4); q.frown = 0;
    q.handR = penAt.clone().add(V(0.012, -0.045, -0.015));
    q.handL = V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.9, -0.6, -0.4]];
    return q;
  }
  /** where the café pen is held (world) */
  function penPos(t) {
    const held = V(0.2, 1.47, -0.28), low = V(0.14, 1.1, -0.22);
    const k = key(t, [[0, 1], [26.45, 1], [27.3, 0.35, E.io], [30, 0.35]]);
    const bob = -0.006 * smallPen(t).press;
    return low.clone().lerp(held, k).add(V(0, bob, 0));
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, G = V(...PEN), ee = E.io(u);
    const Lp = (a, b, e = E.io) => a.clone().lerp(b, e(u)), g = (x, y, z) => G.clone().add(V(x, y, z));
    const orbit = (az, d, y, ty, fov, tx = 0) => ({ pos: g(d * Math.sin(az), y, d * Math.cos(az)), target: g(tx * Math.cos(az), ty, -tx * Math.sin(az)), fov });
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(-0.72, 7.6, 2.0, 1.5, 46), orbit(-0.35, 13.4, 0.8, -0.2, 46), seg(t, 0.55, 1.15, E.io));
      case 'pen_react': { const k = seg(t, C.so - 0.2, C.so + 0.6, E.io);
        return mixC({ pos: V(0.02, 1.62, 0.75), target: V(0.12, 1.6, -0.3), fov: 46 }, { pos: V(-0.1, 1.64, 1.0), target: V(0.08, 1.61, -0.3), fov: 46 }, k); }
      case 'giant_spring': return orbit(0.35 - 0.1 * ee, 5.6 - 0.5 * ee, -0.5, -1.3, 44);
      case 'giant_press': return orbit(-0.45, 6.4 - 0.4 * ee, 1.4, 0.7, 44);
      case 'giant_turn': return orbit(-0.4, 4.8 - 0.3 * ee, 0.5, 0.1, 44);
      case 'giant_ledge': return orbit(-0.3, 5.4 - 0.3 * ee, 1.2, 0.5, 44);
      case 'tip_out': return orbit(0.35, 5.6 - 0.5 * ee, -5.0, -4.6, 44);
      case 'giant_channel': return orbit(0.42, 5.8 - 0.3 * ee, 1.4, 0.75, 44);
      case 'giant_retract': return orbit(0.3, 11.0 - 0.6 * ee, 0.4, -0.5, 46);
      case 'path_trail': return orbit(-0.45 + 1.25 * ee, 5.4, 1.5, 0.6, 44);
      case 'pen_click': return mixC({ pos: V(0.06, 1.63, 0.84), target: V(0.14, 1.61, -0.3), fov: 46 }, { pos: V(0.06, 1.63, 0.74), target: V(0.14, 1.61, -0.3), fov: 46 }, ee);
      case 'cafe_cta': return { pos: Lp(V(0.0, 1.72, 2.4), V(0.02, 1.82, 2.8)), target: Lp(V(-0.02, 1.36, -0.35), V(0.0, 1.4, -0.42)), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      springTag: W('giant_spring', C.spring), camTag: W('giant_press', C.cam4), ridgeTag: W('giant_press', C.ridges),
      teethTag: W('giant_turn', C.slanted + 0.1), ledgeTag: W('giant_ledge', C.ledge), channelTag: W('giant_channel', C.channel),
      ledge2Tag: W('path_trail', C.ledgeA), channel2Tag: W('path_trail', C.ledgeA + 0.42),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }
  function fx(t, shot) {   // glows, ghosting, arrows, trail reveal
    return {
      ghost: shot === 'giant_turn' ? seg(t, 10.0, 10.25) : 0,
      glowCam: shot === 'giant_press' ? 0.35 * win(t, C.cam4 - 0.1, 10.0, 0.2, 0.1) : shot === 'giant_turn' ? 0.25 : 0,
      glowSpring: shot === 'giant_spring' ? 0.5 * win(t, C.spring - 0.1, 7.4, 0.2, 0.1) : shot === 'giant_retract' ? 0.45 * win(t, C.spring7 - 0.1, 21.6, 0.2, 0.1) : 0,
      arrowUp: shot === 'giant_spring' ? win(t, C.pushes, 7.3, 0.15, 0.2) : shot === 'giant_retract' ? win(t, C.spring7, 21.5, 0.15, 0.2) : 0,
      trail: shot === 'path_trail' ? Math.max(0.004, trailFrac(t)) : 0,
    };
  }

  return { shotAt, person, penPos, smallPen, giant, trailPoly, camera, overlay, fx, cues: C, isLedge };
}
