// Shots, acting, the café wrench and the giant click-torque-wrench cut-away for "Why the click?" (Recall, english-30).
// Everything is a pure function of t.
//
// Mechanism (Snap-on US 7,174,818; CDI US 4,207,783; Tohnichi US 5,617,766; Livermont US 2,887,921; Snap-on/CDI/Tohnichi instructions;
// ISO 6789-1:2017): an adjustable spring drives a plunger that traps a trip block against the inner end of the head's pivot arm, holding
// the arm in line with the tube; when the applied torque overcomes the spring, the arm pivots, tips the block, cams the plunger back and
// strikes the inside of the tube — the click and a felt impulse; turning the handle changes the spring's pre-compression and so the click
// torque; released, the spring drives the parts back. Swing angle, speeds and sizes are illustrative (no source gives the angle).
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { TW } from './wrench.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const WR = [30, 0, 0];
export const BOLT = [-0.12, 0.95, -0.25];   // café: small block + bolt on the counter
const UP = V(-0.6, 0.8, 0);

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.4, 5.3, 27.9, 29.4];
  const spike = (t, t0, d = 0.5) => (t < t0 ? 0 : Math.exp(-(t - t0) / (d / 3)) * clamp((t - t0) / 0.03));

  /** giant wrench state for a shot */
  function wrench(t, shot) {
    const s = { preload: 0.5, brk: 0, flash: 0, flashSize: 1, glowSpring: 0, glowToggle: 0, base: true, tube: true, axis: 0 };
    switch (shot) {
      case 'hook_giant':   // frame 0 = the click itself; it resets, then clicks again (payoff), then the camera pulls back
        s.brk = key(t, [[0, 1], [0.12, 1], [0.48, 0], [1.0, 0], [C.hookClick, 1, E.in], [2.15, 1]]);
        s.flash = Math.max(key(t, [[0, 1], [0.32, 0]]), spike(t, C.hookClick)); s.flashSize = 1.35;
        s.glowSpring = 0.35 * key(t, [[0, 1], [0.5, 0.4], [C.hookClick, 0.6], [2.15, 0.3]]); s.glowToggle = 0.3; s.base = false; break;
      case 'giant_spring': s.glowSpring = 0.6 * win(t, C.spring3 - 0.1, 8.65, 0.2, 0.1); break;
      case 'giant_block': s.glowToggle = 0.7 * win(t, C.block4 - 0.1, 12.0, 0.2, 0.1); break;
      case 'giant_straight': s.axis = win(t, C.straight5 - 0.1, 14.7, 0.25, 0.1); s.turn = 0.16 * seg(t, 12.0, 14.7, E.io); break;   // pulled: the bolt turns, the head stays in line
      case 'giant_break':
        s.brk = key(t, [[0, 0], [C.arm6, 0], [C.arm6 + 0.4, 0.08], [C.tips6, 0.1], [C.pivots6 + 0.3, 0.55, E.io], [C.strike - 0.06, 0.6], [C.strike, 1, E.in], [20, 1]]);
        s.flash = spike(t, C.strike, 0.7); s.flashSize = 1.2; s.glowToggle = 0.6 * win(t, C.tips6 - 0.2, 20.0, 0.2, 0.1); break;
      case 'giant_adjust': s.preload = key(t, [[0, 0.5], [C.handle7 - 0.05, 0.5], [C.spring7 + 0.4, 0.92, E.io], [24, 0.92]]);
        s.glowSpring = 0.6 * win(t, C.squeezes7 - 0.1, 24.0, 0.2, 0.1); break;
      case 'giant_reset': s.preload = 0.92;
        s.brk = key(t, [[0, 1], [C.spring8 - 0.1, 1], [C.resets8 + 0.4, 0, E.io], [26.45, 0]]);
        s.flash = 0.6 * key(t, [[24.0, 1], [24.3, 0]]); s.glowSpring = 0.6 * win(t, C.spring8 - 0.1, 26.45, 0.2, 0.1); break;
      default: break;
    }
    return s;
  }

  // ---------------------------------------------------------------- café: turning the small wrench on a bolt
  function small(t) {
    const yaw = key(t, [[2.15, 0], [2.45, 0], [C.clicks2 - 0.02, -0.3, E.io], [C.clicks2 + 0.06, -0.36, E.out], [5.6, -0.36]]);
    return { yaw, spark: spike(t, C.clicks2, 0.45) };
  }
  function person(t, shot, gripW) {
    const q = { yaw: 0 }, react = shot === 'cafe_react', lookW = react && t < C.stop2 + 0.15;
    q.pos = ROOT; q.lean = react ? 0.07 + 0.04 * (lookW ? 1 : 0) : 0.04; q.twist = 0;
    q.tilt = key(t, [[0, 0], [C.stop2 + 0.2, 0], [C.stop2 + 0.5, 0.08], [5.6, 0.08], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = lookW ? 0.3 : -0.02; q.headYaw = lookW ? 0.1 : 0; q.headRoll = react && !lookW ? 0.1 : 0.02;
    q.look = lookW ? [0.2, -0.7] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const puzzled = react && !lookW;
    q.squint = puzzled ? 0.2 : 0; q.browL = 0.5 + (puzzled ? 0.6 : 0); q.browR = 0.5 + (puzzled ? -0.1 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [C.clicks2, 0.5], [C.stop2, 0.3], [5.6, 0.3], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = react ? 0.18 * pulse(t, C.clicks2, C.clicks2 + 0.35) : 0; q.frown = 0;
    q.handR = react && gripW ? gripW.clone().add(V(0, 0.02, 0)) : V(0.24, 0.97, -0.33);
    q.handL = react ? V(BOLT[0] - 0.06, 0.99, BOLT[2] - 0.04) : V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.5]];
    return q;
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...WR), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k, up: A.up || B.up });
    const prof = (ax, d, k = 1.4, fov = 40) => { const tg = g(ax + UP.x * k, UP.y * k, 0); return { pos: tg.clone().add(V(0, 0, d)), target: tg, fov, up: UP }; };
    switch (sh.id) {
      case 'hook_giant': return mixC(mixC(prof(-2.2, 7.2, 1.5), prof(-2.2, 6.9, 1.5), seg(t, 0, 1.15)), prof(-4.3, 33.0, 0.3), seg(t, 1.3, 2.15, E.io));
      case 'cafe_react': return mixC({ pos: V(-0.5, 1.55, 1.25), target: V(0.0, 1.32, -0.35), fov: 52 }, { pos: V(-0.45, 1.56, 1.12), target: V(0.0, 1.34, -0.37), fov: 52 }, ee);
      case 'giant_spring': return mixC(prof(-5.6, 9.6, 1.5), prof(-5.3, 9.0, 1.45), ee);
      case 'giant_block': return mixC(prof(-2.0, 6.4, 1.25), prof(-1.9, 5.8, 1.2), ee);
      case 'giant_straight': return mixC(prof(-4.3, 34.0, 0.3), prof(-4.0, 29.5, 0.3), ee);
      case 'giant_break': return mixC(prof(-1.7, 5.6, 1.1), prof(-1.6, 4.8, 1.0), seg(t, 14.7, C.strike, E.io));
      case 'giant_adjust': return mixC(prof(-7.2, 8.2, 1.4), prof(-6.9, 7.6, 1.35), ee);
      case 'giant_reset': return mixC(prof(-2.4, 7.0, 1.3), prof(-2.3, 6.5, 1.25), ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      springTag: W('giant_spring', C.spring3), plungerTag: W('giant_spring', C.plunger3), blockTag: W('giant_block', C.block4), armTag: W('giant_block', C.pivot4),
      clickTag: W('giant_break', C.strike + 0.05), handleTag: W('giant_adjust', C.handle7), moreTag: W('giant_adjust', C.more7), axis: shot === 'giant_straight' ? win(t, C.straight5 - 0.1, 14.7, 0.25, 0.1) : 0,
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  return { shotAt, wrench, small, person, camera, overlay, cues: C };
}
