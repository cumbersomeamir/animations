// Shots, acting, the restroom flush and the giant float-valve cistern for "Who turns the water off?" (Recall, english-27).
// Everything is a pure function of t.
//
// Mechanism (ball-cock patents US 2,756,769, US 1,067,273, US 1,839,042, US 1,038,014, US 8,276,610, US 3,024,799; US EPA WaterSense):
// the float rides up with the water; the arm, pivoted at the valve, turns; its other (short) end pushes a plunger whose washer closes
// on the inlet seat, gradually, against the inlet pressure; leverage reduces the force needed; flushing drops the level and the float,
// which opens the valve; a lower float setting shuts the valve at a lower level. Water levels per shot and speeds are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win } from './anim.js';
import { shutLevel } from './cistern.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const TANK = [30, 0, 0];
export const RR = [-20, 0, 0];                       // restroom origin
export const SMALL = [RR[0] + 0.25, 0.75, -0.199];   // the small low-level cistern (scale 0.1)
export const LEVER_AT = [RR[0] + 0.09, 1.07, -0.085];
export const ROOT_R = [RR[0] - 0.27, 0, 0.06];       // performer in the restroom
export const BEND = 0.36;
const SHUT = shutLevel(0), SHUT2 = shutLevel(BEND);

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.2, 4.1, 27.9, 29.4];

  /** cistern state for a shot: water level, flapper, float bend, hollow reveal, fill lines */
  function tank(t, shot) {
    const s = { level: SHUT, flap: 0, bend: 0, hollow: false, line1: 1, line2: 0, glowJoint: 0, t };
    switch (shot) {
      case 'hook_giant': s.level = key(t, [[0, SHUT - 0.55], [1.5, SHUT - 0.001, E.out]]); break;
      case 'flush_react': s.level = key(t, [[2.1, SHUT], [2.42, SHUT], [3.05, 0.35, E.in], [3.25, 0.4], [4.7, SHUT - 0.001, E.out]]);
        s.flap = key(t, [[2.38, 0], [2.48, 1], [3.0, 1], [3.15, 0]]); break;
      case 'giant_float': s.level = key(t, [[5.4, SHUT - 1.08], [8.4, SHUT - 0.8, E.lin]]); s.hollow = t >= C.hollow - 0.1; break;
      case 'giant_arm': s.level = key(t, [[8.4, SHUT - 0.8], [11.05, SHUT - 0.56, E.lin]]); break;
      case 'valve_cut': s.level = key(t, [[11.05, SHUT - 0.56], [14.25, SHUT - 0.36, E.lin]]); break;
      case 'valve_seal': s.level = key(t, [[14.25, SHUT - 0.36], [C.closes + 0.25, SHUT - 0.001, E.out]]); break;
      case 'leverage': s.level = SHUT; break;
      case 'flush_drop': s.level = key(t, [[21.05, SHUT], [21.25, SHUT], [21.95, 0.4, E.in], [22.25, 0.42], [T1('flush_drop'), SHUT - 1.1, E.lin]]);
        s.flap = key(t, [[21.22, 0], [21.32, 1], [21.9, 1], [22.05, 0]]); break;
      case 'adjust': s.bend = key(t, [[0, 0], [C.set, 0], [C.lower + 0.35, BEND]]); s.glowJoint = 0.8 * pulse(t, C.set - 0.05, C.lower + 0.7);
        s.level = key(t, [[23.9, SHUT - 1.1], [25.75, SHUT2 - 0.001, E.out]]); s.line1 = key(t, [[0, 1], [C.tank, 1], [C.tank + 0.3, 0.3]]); s.line2 = seg(t, C.tank - 0.1, C.tank + 0.2); break;
      default: break;
    }
    return s;
  }

  const leverPull = t => key(t, [[2.1, 0], [2.25, 0], [2.42, 1], [2.75, 1], [2.95, 0]]);
  function person(t, shot) {
    const q = { yaw: 0 };
    const inRest = shot === 'flush_react', lookTank = inRest && t < C.then + 0.4;
    q.pos = inRest ? ROOT_R : ROOT;
    q.lean = inRest ? 0.1 + 0.08 * leverPull(t) : 0.04; q.twist = inRest ? -0.12 : 0;
    q.tilt = inRest ? key(t, [[C.then + 0.4, 0], [C.then + 0.8, 0.09], [5.4, 0.09]]) : key(t, [[26.45, 0.02], [30, 0.03]]);
    q.headPitch = lookTank ? 0.42 : -0.02; q.headYaw = lookTank ? 0.5 : 0; q.headRoll = inRest && !lookTank ? 0.1 : 0.02;
    q.look = lookTank ? [0.6, -0.8] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const puzzled = inRest && !lookTank;
    q.squint = puzzled ? 0.2 : 0; q.browL = 0.5 + (puzzled ? 0.6 : 0); q.browR = 0.5 + (puzzled ? -0.1 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [C.then, 0.4], [C.then + 0.5, 0.25], [5.4, 0.3], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = inRest ? 0.12 * pulse(t, C.same, C.same + 0.5) : 0; q.frown = 0;
    if (inRest) {
      q.handR = V(LEVER_AT[0] - 0.05, LEVER_AT[1] + 0.02 - 0.05 * leverPull(t), LEVER_AT[2] + 0.02);
      q.handL = V(ROOT_R[0] - 0.2, 0.95, ROOT_R[2] + 0.1);
    } else { q.handR = V(0.24, 0.97, -0.33); q.handL = V(-0.24, 0.97, -0.33); }
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.5]];
    return q;
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), G = V(...TANK), R = V(...RR);
    const g = (x, y, z) => G.clone().add(V(x, y, z)), r = (x, y, z) => R.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    const orb = (tg, az, d, dy, fov = 44) => ({ pos: tg.clone().add(V(d * Math.sin(az), dy, d * Math.cos(az))), target: tg, fov });
    switch (sh.id) {
      case 'hook_giant': return mixC(orb(g(-0.1, 2.3, 0), 0.62, 7.6, 1.4, 46), orb(g(-0.1, 2.3, 0), 0.52, 7.0, 1.3, 46), ee);
      case 'flush_react': return mixC({ pos: r(0.27, 2.12, 0.2), target: r(0.24, 1.0, -0.19), fov: 40 }, { pos: r(0.26, 2.02, 0.16), target: r(0.24, 1.0, -0.19), fov: 40 }, ee);
      case 'giant_float': return mixC(orb(g(0.75, 1.6, 0.2), 0.8, 4.4, 1.0), orb(g(0.8, 1.75, 0.2), 0.72, 3.9, 0.9), ee);
      case 'giant_arm': return mixC(orb(g(0.4, 2.4, 0.2), 0.8, 4.8, 0.9), orb(g(-1.0, 3.05, 0.2), 0.42, 4.2, 0.8), ee);
      case 'valve_cut': return mixC(orb(g(-1.38, 3.0, 0.1), 0.42, 2.5, 0.42), orb(g(-1.38, 3.0, 0.1), 0.36, 2.2, 0.38), ee);
      case 'valve_seal': return mixC(orb(g(-0.2, 2.45, 0.1), 0.6, 7.0, 1.0), orb(g(-1.34, 2.98, 0.1), 0.42, 2.6, 0.4), seg(t, C.washer6 - 0.4, C.closes + 0.3, E.io));
      case 'leverage': return mixC(orb(g(-0.2, 2.62, 0.1), -0.3, 8.0, 0.7), orb(g(-0.2, 2.62, 0.1), -0.26, 7.6, 0.65), ee);
      case 'flush_drop': return mixC(orb(g(0, 1.75, 0), 0.4, 10.2, 0.9, 46), orb(g(0, 1.75, 0), 0.34, 9.6, 0.9, 46), ee);
      case 'adjust': return mixC(orb(g(0.1, 2.25, 0), 0.45, 8.4, 0.9, 46), orb(g(0.1, 2.25, 0), 0.4, 7.8, 0.9, 46), ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      lineTag: W('flush_react', C.line - 0.1), hollowTag: W('giant_float', C.hollow), armTag: W('giant_arm', C.long4), hingeTag: W('giant_arm', C.hinged),
      plungerTag: W('valve_cut', C.plunger), washerTag: W('valve_cut', C.washer5), inletTag: W('valve_seal', C.inlet - 0.05),
      liftTag: W('leverage', C.long7 + 0.4), pushTag: W('leverage', C.leverage), pressTag: W('leverage', C.water7), lowerTag: W('adjust', C.lower + 0.1),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }
  function fx(t, shot) {   // arrows in the leverage shot (lengths in giant units)
    return {
      lift: shot === 'leverage' ? 0.55 * seg(t, C.long7 + 0.3, C.long7 + 0.8) : 0,
      push: shot === 'leverage' ? 0.95 * seg(t, C.leverage - 0.1, C.leverage + 0.5) : 0,
      press: shot === 'leverage' ? 0.9 * seg(t, C.water7 - 0.1, C.water7 + 0.4) : 0,
    };
  }

  return { shotAt, person, tank, leverPull, camera, overlay, fx, cues: C };
}
