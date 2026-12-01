// Shots, acting, the café tape measure and the giant tape-measure cut-away for "What pulls it back in?" (Recall, english-28).
// Everything is a pure function of t.
//
// Mechanism (Milwaukee US 11,092,418; Cooper/Apex US 7,555,845; Stanley US 3,942,738; Stanley-Mabo US 4,131,244): pulling the tape turns
// the reel and tensions the spring (anchored to the drum and to a fixed post); the lock wedges a shoe onto the tape against a wall of the
// casing so friction holds it against the spring; released, the spring drives the reel and recoils the tape. Lengths and speeds are
// illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win } from './anim.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const TM = [30, 0, 0];
export const CASE_AT = [0.16, 1.3, -0.2];   // small tape measure held in the right hand (world)
const LOUT = 5.6;                            // giant tape out when locked

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.2, 5.2, 25.6, 27.9, 29.4];

  /** giant state per shot: tape out L, lock 0..1, glows */
  function giant(t, shot) {
    const s = { L: 0, lock: 0, glowSpring: 0, glowShoe: 0 };
    switch (shot) {
      case 'hook_giant': s.lock = key(t, [[0, 1], [0.5, 1], [0.62, 0]]); s.L = key(t, [[0, 3.4], [0.64, 3.4], [1.5, 0, E.in]]);
        s.glowSpring = 0.35 * key(t, [[0, 1], [0.64, 1], [1.55, 0]]); break;
      case 'giant_reel': s.L = key(t, [[5.6, 1.0], [8.4, 2.2, E.io]]); break;
      case 'giant_spring': s.L = key(t, [[8.4, 2.2], [11.0, 2.6, E.lin]]); s.glowSpring = 0.14 + 0.2 * win(t, C.spring4 - 0.1, 11.0, 0.25, 0.1); break;
      case 'giant_pull': s.L = key(t, [[11.0, 0.6], [11.35, 0.6], [13.7, LOUT, E.io]]); s.glowSpring = 0.6 * seg(t, C.and5 - 0.1, C.spring5); break;
      case 'giant_lock': s.L = LOUT; s.lock = key(t, [[14.4, 0], [14.85, 0], [15.3, 1]]); s.glowShoe = 0.6 * win(t, C.shoe - 0.1, 18.0, 0.2, 0.1); s.glowSpring = 0.4; break;
      case 'friction': s.L = LOUT; s.lock = 1; s.glowSpring = 0.4; break;
      case 'giant_release': s.lock = key(t, [[20.6, 1], [20.82, 1], [21.0, 0]]); s.L = key(t, [[20.6, LOUT], [21.15, LOUT], [23.9, 0, E.io]]);
        s.glowSpring = 0.4 * key(t, [[20.6, 1], [21.15, 1], [23.9, 0]]); break;
      default: break;
    }
    return s;
  }
  /** café tape: length (m), lock, left hand on the hook? */
  function small(t, shot) {
    if (shot === 'cafe_react') {
      const len = key(t, [[2.1, 0], [2.2, 0], [2.75, 0.27, E.out], [C.unlock2 + 0.15, 0.27], [C.unlock2 + 0.5, 0, E.in]]);
      return { len, lock: key(t, [[2.2, 0], [2.78, 0], [2.88, 1], [C.unlock2 + 0.05, 1], [C.unlock2 + 0.15, 0]]), holding: t < 3.05 };
    }
    if (shot === 'cafe_zip') {
      const tu = 25.0;
      return { len: key(t, [[24.75, 0.27], [tu + 0.08, 0.27], [tu + 0.42, 0, E.in]]), lock: key(t, [[24.75, 1], [tu - 0.05, 1], [tu + 0.05, 0]]), holding: false };
    }
    return { len: 0, lock: 0, holding: false };
  }

  function person(t, shot, hookW) {
    const q = { yaw: 0 }, cafe = shot === 'cafe_react' || shot === 'cafe_zip' || shot === 'cafe_cta';
    const sm = small(t, shot), lookTape = (shot === 'cafe_react' && t < C.unlock2 + 0.6) || (shot === 'cafe_zip' && t < 25.5);
    q.pos = ROOT;
    q.lean = 0.04 + 0.03 * (lookTape ? 1 : 0); q.twist = 0;
    q.tilt = key(t, [[0, 0], [4.4, 0], [4.7, 0.08], [5.6, 0.08], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = lookTape ? 0.22 : -0.02; q.headYaw = lookTape ? -0.15 : 0; q.headRoll = shot === 'cafe_react' && t >= 4.6 ? 0.1 : 0.02;
    q.look = lookTape ? [-0.3, -0.6] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const wow = shot === 'cafe_react' && t >= 4.55;
    q.squint = 0; q.browL = 0.5 + (wow ? 0.5 : 0); q.browR = 0.5 + (wow ? 0.5 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [2.9, 0.45], [4.5, 0.4], [4.8, 0.6], [5.6, 0.55], [24.75, 0.5], [25.4, 0.85], [C.smile2, 0.95], [30, 0.9]]);
    q.open = shot === 'cafe_react' ? 0.25 * pulse(t, 4.5, 5.1) : 0; q.frown = 0;
    const held = V(...CASE_AT), low = V(0.14, 1.06, -0.2), k = key(t, [[0, 1], [26.45, 1], [27.3, 0.3, E.io], [30, 0.3]]);
    const caseW = low.clone().lerp(held, k);
    q.handR = caseW.clone().add(V(0.035, -0.035, -0.02));
    q.handL = sm.holding && hookW ? hookW.clone().add(V(-0.02, -0.02, 0.0)) : V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.5, -0.4], [0.8, -0.5, -0.5]];
    return { q, caseW, cafe };
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), G = V(...TM);
    const g = (x, y, z) => G.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    const orb = (tg, az, d, dy, fov = 44) => ({ pos: tg.clone().add(V(d * Math.sin(az), dy, d * Math.cos(az))), target: tg, fov });
    switch (sh.id) {
      case 'hook_giant': return mixC(orb(g(1.3, 2.75, 0.3), 0.55, 10.6, 0.9, 46), orb(g(1.0, 2.75, 0.2), 0.48, 10.1, 0.85, 46), ee);
      case 'cafe_react': return mixC({ pos: V(0.05, 1.66, 0.98), target: V(0.04, 1.58, -0.3), fov: 46 }, { pos: V(0.05, 1.66, 0.88), target: V(0.04, 1.59, -0.3), fov: 46 }, ee);
      case 'giant_reel': return mixC(orb(g(-0.2, 2.15, 0), 0.3, 8.0, 0.8), orb(g(-0.2, 2.15, 0), 0.22, 7.4, 0.7), ee);
      case 'giant_spring': return mixC(orb(g(-0.35, 2.3, 0), 0.18, 3.8, 0.35), orb(g(-0.35, 2.3, 0), 0.12, 3.4, 0.3), ee);
      case 'giant_pull': return mixC(orb(g(0.7, 1.9, 0), 0.55, 9.0, 1.0), orb(g(0.9, 1.8, 0), 0.62, 8.6, 0.9), ee);
      case 'giant_lock': return mixC(orb(g(1.65, 1.05, 0), -0.25, 4.0, 0.6), orb(g(1.7, 1.0, 0), -0.2, 3.6, 0.5), ee);
      case 'friction': return mixC(orb(g(1.55, 0.85, 0), -0.3, 3.2, 0.45), orb(g(1.55, 0.85, 0), -0.26, 2.9, 0.4), ee);
      case 'giant_release': return mixC(orb(g(0.9, 1.9, 0), 0.58, 9.4, 1.1, 46), orb(g(0.5, 1.9, 0), 0.48, 8.8, 1.0, 46), ee);
      case 'cafe_zip': return mixC({ pos: V(0.05, 1.66, 0.9), target: V(0.04, 1.59, -0.3), fov: 46 }, { pos: V(0.05, 1.66, 0.82), target: V(0.04, 1.6, -0.3), fov: 46 }, ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      reelTag: W('giant_reel', C.reel3), springTag: W('giant_spring', C.spring4), postTag: W('giant_spring', C.case4),
      lockTag: W('giant_lock', C.lock6), shoeTag: W('giant_lock', C.shoe), pullTag: W('friction', C.springs), frictionTag: W('friction', C.friction + 0.05),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }
  function fx(t, shot) {   // arrows in the friction shot (giant units)
    return {
      pull: shot === 'friction' ? 0.55 * seg(t, C.springs - 0.15, C.springs + 0.35) : 0,
      fric: shot === 'friction' ? 0.55 * seg(t, C.friction - 0.05, C.friction + 0.45) : 0,
    };
  }

  return { shotAt, person, giant, small, camera, overlay, fx, cues: C };
}
