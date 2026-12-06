// Shots, acting, the café fridge and the giant fridge-door gasket cut-away for "A magnet in the seal." (Recall, english-32).
// Everything is a pure function of t.
//
// Mechanism (Baermann US 3,400,964 and US 2,959,832; B.F. Goodrich US 3,184,807; Cowles US 3,159,885; GE US 3,359,053 and US 4,653,819;
// Westinghouse US 3,132,386; RJF International US 5,428,332; 15 U.S.C. 1211; 16 CFR 1750; CPSC #5072): a flexible ferrite magnet strip in
// a pocket of a hollow PVC gasket holds the door to the steel cabinet; its poles alternate in stripes across the strip, so the pull is strong
// at contact and falls off within a fraction of a millimetre; just before the door is fully closed the magnet reaches out to the cabinet; the
// flexible bellows lets it follow irregularities and stops air passing; the law requires the door to open from the inside (≤ 15 lb at the
// latch edge), and a magnetic gasket is seal and latch in one. Gaps, wobble and speeds are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { GK } from './gasket.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const GX = [30, 0, 0];
export const FRIDGE = [-0.02, 0.95, -0.2];   // café: small fridge on the counter, door facing the performer's right
const S0 = GK.doorShut;
const relaxed = door => Math.max(0, door - S0 + 0.1);   // where the pocket hangs when not attracted

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.5, 5.0, 27.9, 29.4];
  const spike = (t, t0, d = 0.5) => (t < t0 ? 0 : Math.exp(-(t - t0) / (d / 3)) * clamp((t - t0) / 0.03));

  /** giant gasket state for a shot */
  function gas(t, shot) {
    const s = { door: S0, pocket: 0, field: 1, poles: 0, glowMag: 0.15, cold: 0.55, leak: 0, interior: 1, t, push: 0 };
    switch (shot) {
      case 'hook_giant':   // frame 0 = the cover: door ajar, the gasket stretched toward the steel; then it clamps on
        s.door = key(t, [[0, S0 + 0.5], [0.55, S0 + 0.5], [C.hookSnap + 0.1, S0, E.in], [2.15, S0]]);
        s.pocket = key(t, [[0, 0.32], [0.55, 0.32], [C.hookSnap - 0.12, 0, E.in], [2.15, 0]]);
        s.leak = key(t, [[0, 1], [C.hookSnap - 0.2, 1], [C.hookSnap, 0]]); s.glowMag = 0.25 + 0.6 * spike(t, C.hookSnap - 0.12, 0.8); break;
      case 'giant_strip': s.glowMag = 0.15 + 0.6 * win(t, C.magnet3 - 0.15, 8.75, 0.2, 0.1); s.field = 0.6; s.doorVis = false; s.ghost = 1; break;   // door cut away, rubber ghosted: the magnet strip shows
      case 'giant_poles': {
        const lift = key(t, [[8.75, 0], [C.so4, 0], [C.grips4 - 0.1, 0.5, E.io], [C.close4, 0.5], [12.05, 0.0, E.io]]);
        s.pocket = lift; s.door = S0 + lift; s.poles = win(t, C.stripes4 - 0.2, 12.05, 0.3, 0.05); s.field = clamp(1 - lift / 0.42); s.glowMag = 0.3 * s.field; break; }
      case 'giant_reach':
        s.door = key(t, [[12.05, S0 + 0.7], [C.reaches5 - 0.2, S0 + 0.45, E.out], [C.clamps5 + 0.4, S0, E.io], [14.9, S0]]);
        s.pocket = Math.min(relaxed(s.door), key(t, [[12.05, 9], [C.reaches5 - 0.05, 0.55], [C.reaches5 + 0.35, 0, E.in], [14.9, 0]]));
        s.leak = key(t, [[12.05, 1], [C.reaches5 + 0.2, 1], [C.reaches5 + 0.35, 0]]); s.glowMag = 0.15 + 0.5 * spike(t, C.reaches5 + 0.35, 0.8); break;
      case 'giant_seal': s.door = S0 + 0.16 * Math.sin((t - 15.0) * 6.0) * win(t, C.flexes6 - 0.1, 17.4, 0.3, 0.4); break;   // door wobbles, the bellows flexes, the seal holds
      case 'giant_why': s.push = 0.7 * seg(t, C.open7 - 0.2, C.inside7 + 0.3, E.out); break;
      case 'giant_pop':
        s.push = key(t, [[22.9, 0.7], [C.push8, 1.0], [C.pops8 + 0.2, 1.0], [26.45, 0.6]]);
        s.door = key(t, [[22.9, S0], [C.push8 - 0.05, S0], [C.pops8, S0 + 0.22, E.in], [C.pops8 + 0.5, S0 + 1.0, E.out], [26.45, S0 + 1.1]]);
        s.pocket = t < C.pops8 ? 0 : relaxed(s.door);
        s.leak = seg(t, C.pops8, C.pops8 + 0.3) * (1 - seg(t, 25.8, 26.4)); s.glowMag = 0.15; break;
      default: break;
    }
    return s;
  }

  // ---------------------------------------------------------------- café: shut the fridge, then pull it open (no latch)
  function fridge(t) {
    return key(t, [[2.15, 0.95], [2.6, 0.95], [C.shut2 - 0.05, 0, E.in], [C.no2 - 0.1, 0], [C.latch2 + 0.4, 1.0, E.out], [5.2, 1.05]]);
  }
  function person(t, shot, handleW) {
    const q = { yaw: 0 }, react = shot === 'cafe_react', look = react && t < C.latch2 + 0.3;
    q.pos = ROOT; q.lean = react ? 0.06 : 0.04; q.twist = 0;
    q.tilt = key(t, [[0, 0], [4.8, 0], [5.1, 0.06], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = look ? 0.24 : -0.02; q.headYaw = look ? 0.2 : 0; q.headRoll = 0.02;
    q.look = look ? [0.3, -0.6] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    q.squint = 0; q.browL = 0.5 + (react && t > C.latch2 ? 0.5 : 0); q.browR = 0.5 + (react && t > C.latch2 ? 0.5 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [C.shut2, 0.5], [C.latch2, 0.6], [5.2, 0.55], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = react ? 0.15 * pulse(t, C.latch2, C.latch2 + 0.5) : 0; q.frown = 0;
    q.handR = react && handleW ? handleW.clone() : V(0.24, 0.97, -0.33);
    q.handL = V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    return q;
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...GX), g = (x, y, z) => Gw.clone().add(V(x, y, z)), Y = GK.y1;
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k, up: A.up || B.up });
    const sec = (h, tz = 1.25, tx = 0) => ({ pos: g(tx, Y + 18, tz), target: g(tx, Y, tz), fov: 2 * Math.atan(h * 0.364 / 18) * 180 / Math.PI, up: V(0, 0, 1) });   // near-orthographic section view (framing of a 40° lens at height h)
    switch (sh.id) {
      case 'hook_giant': return mixC(sec(6.2), sec(5.8), ee);
      case 'cafe_react': return mixC({ pos: V(-0.5, 1.55, 1.25), target: V(0.0, 1.32, -0.35), fov: 52 }, { pos: V(-0.45, 1.56, 1.12), target: V(0.0, 1.34, -0.37), fov: 52 }, ee);
      case 'giant_strip': return mixC({ pos: g(2.2, Y + 2.6, 3.0), target: g(0, Y - 2.6, 0.45), fov: 40 }, { pos: g(2.0, Y + 2.2, 2.7), target: g(0, Y - 3.0, 0.45), fov: 40 }, ee);
      case 'giant_poles': return mixC({ pos: g(-0.4, Y + 3.3, -1.0), target: g(0.05, Y - 0.1, 1.05), fov: 40, up: V(0, 0, 1) }, { pos: g(-0.35, Y + 3.0, -0.9), target: g(0.05, Y - 0.1, 1.05), fov: 40, up: V(0, 0, 1) }, ee);
      case 'giant_reach': return mixC(sec(7.2, 1.45), sec(6.6, 1.35), ee);
      case 'giant_seal': return mixC(sec(7.6, 0.9, -0.5), sec(7.0, 0.9, -0.5), ee);
      case 'giant_why': return mixC(sec(8.6, 0.9, -0.7), sec(8.0, 0.9, -0.7), ee);
      case 'giant_pop': return mixC(sec(8.2, 1.3, -0.5), sec(8.8, 1.5, -0.5), ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      magTag: W('giant_strip', C.magnet3), nTag: W('giant_poles', C.stripes4), sTag: W('giant_poles', C.stripes4 + 0.15),
      bellowsTag: W('giant_seal', C.bellows6), steelTag: W('giant_reach', C.steel5), insideTag: W('giant_why', C.inside7 - 0.1), pushTag: W('giant_pop', C.push8 - 0.1, C.pops8 + 0.9),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  return { shotAt, gas, fridge, person, camera, overlay, cues: C };
}
