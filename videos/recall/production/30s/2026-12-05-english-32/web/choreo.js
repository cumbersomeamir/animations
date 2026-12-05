// Shots, acting, the café demo retractor and the giant emergency-locking retractor for "Why it locks!" (Recall, english-31).
// Everything is a pure function of t.
//
// Mechanism (NSK Autoliv US 6,726,141; TRW US 5,014,926; Key Safety US 7,384,014 and EP 1714843; Katsuyama US 4,485,986; FMVSS No. 209
// S3/S4.3(j); EU Directive 2000/3/EC Annex I = UN R16 values): the webbing winds on a spool kept snug by a rewind spring; a toothed sensor
// (ratchet) wheel normally turns with the spool; belt-sensitive: on a fast pay-out its inertia makes it lag; vehicle-sensitive: on hard
// deceleration or tilt a steel ball rolls and its sensor arm catches the wheel; either way the wheel's slip relative to the spool swings the
// lock pawl into the spool's teeth; when tension eases the spool turns slightly in the take-up direction and the pawl comes free. Pay-out
// speeds, angles and the drawn linkage are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { RT } from './retractor.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const RX = [30, 0, 0];
export const BOX = [0.08, 0.95, -0.22];   // café: desk demo retractor on the counter

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.5, 5.0, 27.9, 29.4];
  const spike = (t, t0, d = 0.5) => (t < t0 ? 0 : Math.exp(-(t - t0) / (d / 3)) * clamp((t - t0) / 0.03));

  /** giant retractor state for a shot */
  function retr(t, shot) {
    const s = { L: 2.0, back: 0, lag: 0, pawl: 0, flash: 0, ballRoll: 0, lever: 0, tilt: 0, glowWheel: 0, glowPawl: 0, glowDisc: 0, glowSpring: 0, glowBall: 0, sensor: true, base: true };
    switch (shot) {
      case 'hook_giant': {   // frame 0 = locked (the cover); it lets go, pays out slowly, then a sharp tug locks it again
        s.sensor = false; s.base = false;
        s.pawl = key(t, [[0, 1], [0.12, 1], [0.42, 0], [C.hookTug, 0], [C.hookLock, 1, E.in], [2.15, 1]]);
        s.lag = key(t, [[0, 0.42], [0.42, 0], [C.hookTug, 0], [C.hookLock, 0.42, E.out], [2.15, 0.42]]);
        s.back = -0.06 * key(t, [[0, 0], [0.1, 1], [0.42, 1]]);
        s.L = key(t, [[0, 2.0], [0.45, 2.0], [C.hookTug, 2.35, E.lin], [C.hookLock, 2.75, E.in], [2.15, 2.75]]);
        s.flash = Math.max(key(t, [[0, 1], [0.3, 0]]), spike(t, C.hookLock)); s.glowPawl = 0.35 * Math.max(key(t, [[0, 1], [0.4, 0]]), spike(t, C.hookLock, 1.0)); break; }
      case 'giant_spool': s.L = key(t, [[5.3, 1.0], [7.59, 2.2, E.io]]); s.sensor = false; break;
      case 'giant_spring': s.L = key(t, [[7.59, 2.2], [9.25, 1.6, E.io]]); s.glowSpring = 0.6 * win(t, C.spring3 - 0.1, 9.25, 0.2, 0.1); break;   // the spring winds the belt back in
      case 'giant_wheel': s.L = key(t, [[9.25, 1.6], [10.85, 2.2, E.lin]]); s.glowDisc = 0.6 * win(t, C.toothed4 - 0.1, 10.85, 0.2, 0.1); break;
      case 'giant_tug':
        s.L = key(t, [[10.85, 2.2], [C.tug5, 2.45, E.lin], [C.fast5 + 0.35, 3.3, E.in], [14.4, 3.42, E.out]]);
        s.lag = key(t, [[10.85, 0], [C.tug5 + 0.05, 0], [C.behind5 + 0.2, 0.42, E.io], [14.4, 0.42]]);
        s.pawl = key(t, [[0, 0], [C.behind5, 0], [14.4, 0.25]]); s.glowDisc = 0.6 * win(t, C.tug5, 14.4, 0.2, 0.1); break;
      case 'giant_lock':
        s.L = key(t, [[14.4, 3.42], [C.lock6, 3.5, E.out], [17.05, 3.5]]); s.lag = 0.42;
        s.pawl = key(t, [[14.4, 0.25], [C.swings6, 0.25], [C.lock6, 1, E.in], [17.05, 1]]);
        s.flash = spike(t, C.lock6, 0.8); s.glowPawl = 0.6 * win(t, C.swings6, 17.05, 0.2, 0.1); break;
      case 'giant_vehicle':
        s.tilt = -0.22 * seg(t, C.brake7 - 0.1, C.tilt7 + 0.5, E.io);
        s.ballRoll = seg(t, C.rolls7 - 0.4, C.rolls7 + 0.3, E.io); s.lever = seg(t, C.rolls7, C.catches7, E.io); s.glowBall = 0.6 * win(t, C.ball7 - 0.2, 22.95, 0.2, 0.1);
        s.L = key(t, [[17.05, 2.0], [C.catches7, 2.1, E.lin], [C.lock7, 2.3, E.in], [22.95, 2.3]]);
        s.lag = key(t, [[0, 0], [C.catches7, 0], [C.lock7 - 0.1, 0.42, E.io], [22.95, 0.42]]);   // the arm holds the wheel while the spool turns on
        s.pawl = key(t, [[0, 0], [C.catches7 + 0.1, 0], [C.lock7, 1, E.in], [22.95, 1]]); s.flash = spike(t, C.lock7, 0.7); break;
      case 'giant_release':
        s.L = key(t, [[22.95, 2.3], [C.ease8 + 0.1, 2.3], [C.ease8 + 0.6, 2.22, E.io], [C.lets8 + 0.3, 2.22], [26.45, 2.75, E.io]]);   // free again: pays out slowly
        s.back = 0; s.lag = key(t, [[0, 0.42], [C.ease8 + 0.15, 0.42], [C.ease8 + 0.8, 0, E.io]]);
        s.pawl = key(t, [[0, 1], [C.ease8 + 0.2, 1], [C.lets8 + 0.2, 0, E.io], [26.45, 0]]);
        s.glowPawl = 0.4 * win(t, 22.95, C.ease8, 0.1, 0.2); break;
      default: break;
    }
    return s;
  }

  // ---------------------------------------------------------------- café: the desk demo retractor
  function small(t) {
    const len = key(t, [[2.15, 0.04], [2.35, 0.04], [3.6, 0.2, E.io], [C.tug2 - 0.05, 0.205], [C.tug2 + 0.05, 0.212, E.out], [5.3, 0.212]]);
    const jerk = 0.012 * pulse(t, C.tug2 - 0.04, C.tug2 + 0.16);   // the hand jerks; the belt does not follow
    return { len, jerk };
  }
  function person(t, shot, latchW) {
    const q = { yaw: 0 }, react = shot === 'cafe_react', look = react && t < C.stops2 + 0.4;
    q.pos = ROOT; q.lean = react ? 0.06 : 0.04; q.twist = 0;
    q.tilt = key(t, [[0, 0], [C.stops2 + 0.5, 0], [C.stops2 + 0.8, 0.08], [5.3, 0.08], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = look ? 0.26 : -0.02; q.headYaw = look ? 0.05 : 0; q.headRoll = react && !look ? 0.1 : 0.02;
    q.look = look ? [0.1, -0.6] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const surprised = react && t >= C.tug2 && t < C.tug2 + 0.6, puzzled = react && !look;
    q.squint = puzzled ? 0.2 : 0; q.browL = 0.5 + (puzzled || surprised ? 0.6 : 0); q.browR = 0.5 + (puzzled ? -0.1 : surprised ? 0.6 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [3.5, 0.45], [C.tug2, 0.2], [5.3, 0.3], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = react ? 0.2 * pulse(t, C.tug2, C.tug2 + 0.5) : 0; q.frown = 0;
    q.handR = react && latchW ? latchW.clone().add(V(0.0, -0.01, 0.0)) : V(0.24, 0.97, -0.33);
    q.handL = react ? V(BOX[0] - 0.06, BOX[1] + 0.1, BOX[2] + 0.01) : V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.5]];
    return q;
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...RX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k, up: A.up || B.up });
    const cam = (p, tg, fov = 44) => ({ pos: g(...p), target: g(...tg), fov });
    switch (sh.id) {
      case 'hook_giant': return mixC(cam([1.2, 0.9, 11.0], [0.7, 1.1, 0]), cam([1.15, 0.85, 10.2], [0.7, 1.0, 0]), ee);   // = chosen frame-0 candidate B
      case 'cafe_react': return mixC({ pos: V(-0.5, 1.55, 1.25), target: V(0.0, 1.32, -0.35), fov: 52 }, { pos: V(-0.45, 1.56, 1.12), target: V(0.0, 1.34, -0.37), fov: 52 }, ee);
      case 'giant_spool': return mixC(cam([5.6, 1.6, 8.6], [0.6, 0.6, 0]), cam([5.0, 1.5, 8.0], [0.6, 0.6, 0]), ee);
      case 'giant_spring': return mixC(cam([-3.4, 0.9, -6.6], [0.0, 0.3, -1.2]), cam([-3.0, 0.8, -6.0], [0.0, 0.3, -1.2]), ee);
      case 'giant_wheel': return mixC(cam([1.4, 0.2, 6.2], [0.2, -0.2, 0.9]), cam([1.2, 0.2, 5.6], [0.2, -0.2, 0.9]), ee);
      case 'giant_tug': return mixC(cam([1.3, 0.3, 7.6], [0.25, -0.35, 0.6]), cam([1.2, 0.2, 6.8], [0.25, -0.45, 0.6]), ee);
      case 'giant_lock': return mixC(cam([2.8, -0.7, 5.6], [1.15, -0.7, 0.7]), cam([2.6, -0.7, 4.9], [1.2, -0.75, 0.7]), seg(t, 14.4, C.lock6, E.io));
      case 'giant_vehicle': return mixC(cam([-0.1, -0.9, 7.4], [-0.45, -0.85, 0.8]), cam([-0.05, -0.95, 6.6], [-0.45, -0.95, 0.8]), ee);
      case 'giant_release': return mixC(cam([2.4, -0.1, 8.8], [0.55, -0.35, 0]), cam([2.2, -0.1, 8.2], [0.55, -0.35, 0]), ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      spoolTag: W('giant_spool', C.spool3), springTag: W('giant_spring', C.spring3), lagTag: W('giant_tug', C.lags5), lagArc: shot === 'giant_tug' ? win(t, C.tug5 + 0.3, 14.4, 0.2, 0.05) : 0,
      pawlTag: W('giant_lock', C.pawl6), ballTag: W('giant_vehicle', C.ball7), armTag: W('giant_vehicle', C.arm7),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  return { shotAt, retr, small, person, camera, overlay, cues: C };
}
