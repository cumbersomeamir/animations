// Shots, acting, the café lock box and the giant pin-tumbler cut-away for "Why only this key?" (Recall, english-33).
// Everything is a pure function of t.
//
// Mechanism (L. Yale Jr. US 31,278 (1861) and US 48,475 (1865); Dolev US 8,950,226; Newfrey US 7,104,098; Sloth US 8,646,299; ALOA): a plug
// turns inside a fixed shell; springs force stacks of pins (key pins below, drivers above) across the joint so the plug cannot turn; the key
// pins differ in length; the right key lifts every split flush with the plug's surface (the shear line) and the plug — with its cam — can
// turn; if one cut is wrong, a pin crosses the shear line and blocks it. Insert speed, turn angle and sizes are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { LK, TIP_IN } from './lock.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const LX = [30, 0, 0];
export const BOXP = [0.0, 0.95, -0.2];   // café: small lock box on the counter, keyhole facing the camera
const UP = V(-0.55, 0.835, 0);
const OUT = TIP_IN - 7.6;                // key tip fully withdrawn

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.5, 4.7, 27.9, 29.4];

  /** giant lock state for a shot */
  function lock(t, shot) {
    const s = { key: 'none', xTip: TIP_IN, turn: 0, shear: 0, showBlock: 0, glowKeyPins: 0, glowDrivers: 0, glowKey: 0, t };
    switch (shot) {
      case 'hook_giant': s.key = 'right'; s.shear = 1 - 0.5 * seg(t, 1.4, 2.0); s.glowKeyPins = 0.2;
        s.turn = key(t, [[0, 0], [1.0, 0], [1.75, Math.PI / 2, E.io], [2.15, Math.PI / 2]]); break;   // frame 0 = the cover; it turns once the camera has swung round
      case 'giant_shell': s.key = 'none'; break;
      case 'giant_springs': s.key = 'none'; s.showBlock = win(t, C.across4 - 0.1, 11.0, 0.25, 0.1); s.shear = 0.6 * win(t, C.gap4 - 0.1, 11.0, 0.2, 0.1); break;
      case 'giant_lengths': s.key = 'none'; s.glowKeyPins = 0.5 * win(t, C.bottom5 - 0.1, 14.95, 0.25, 0.1); break;
      case 'giant_insert': s.key = 'right';
        s.xTip = key(t, [[14.95, OUT], [15.25, OUT], [C.exactly6 + 0.1, TIP_IN, E.io], [18.3, TIP_IN]]);
        s.shear = win(t, C.gap6 - 0.15, 18.3, 0.2, 0.05); s.glowKey = 0.25 * win(t, C.right6 - 0.1, 18.3, 0.2, 0.05); break;
      case 'giant_turn': s.key = 'right'; s.shear = 1 - seg(t, C.so7, C.turn7);
        s.turn = key(t, [[18.3, 0], [C.so7 - 0.05, 0], [C.turn7 + 0.5, Math.PI / 2, E.io], [21.2, Math.PI / 2]]); break;
      case 'giant_copy': s.key = 'copy';
        s.xTip = key(t, [[21.2, OUT + 3.0], [C.bad8 - 0.3, TIP_IN, E.io], [26.45, TIP_IN]]);
        s.showBlock = win(t, C.across8 - 0.15, 26.45, 0.2, 0.05); s.shear = 0.5 * s.showBlock;
        s.turn = t > C.and8 - 0.05 ? 0.04 : 0; break;   // tries to turn: it jams (a small wiggle in lock.js)
      default: break;
    }
    return s;
  }

  // ---------------------------------------------------------------- café: wrong key won't budge, the right key turns
  function small(t) {
    const right = t >= C.this2 - 0.25;
    const turn = right ? key(t, [[0, 0], [C.turns2 - 0.1, 0], [C.turns2 + 0.4, Math.PI / 2, E.io], [5, Math.PI / 2]])
      : 0.12 * Math.sin(Math.max(0, t - C.wrong2) * 26) * win(t, C.wrong2, C.this2 - 0.3, 0.1, 0.1);
    const lid = right ? seg(t, C.turns2 + 0.4, C.turns2 + 0.8, E.out) * 0.5 : 0;
    return { right, turn, lid };
  }
  function person(t, shot, keyW) {
    const q = { yaw: 0 }, react = shot === 'cafe_react', look = react && t < C.turns2 + 0.5;
    q.pos = ROOT; q.lean = react ? 0.08 : 0.04; q.twist = 0;
    q.tilt = key(t, [[0, 0], [4.4, 0], [4.7, 0.05], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = look ? 0.3 : -0.02; q.headYaw = look ? 0.05 : 0; q.headRoll = 0.02;
    q.look = look ? [0.1, -0.7] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const annoyed = react && t > C.budge2 - 0.2 && t < C.this2;
    q.squint = annoyed ? 0.3 : 0; q.browL = 0.5 + (annoyed ? -0.2 : react && t > C.turns2 ? 0.5 : 0); q.browR = q.browL; q.browAngle = annoyed ? 0.4 : 0.1;
    q.smile = key(t, [[0, 0.35], [C.wrong2, 0.3], [C.budge2, 0.1], [C.this2, 0.2], [C.turns2 + 0.4, 0.75], [4.95, 0.7], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = 0; q.frown = annoyed ? 0.4 : 0;
    q.handR = react && keyW ? keyW.clone().add(V(0.0, 0.0, 0.02)) : V(0.24, 0.97, -0.33);
    q.handL = react ? V(BOXP[0] - 0.13, BOXP[1] + 0.07, BOXP[2] + 0.02) : V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    return q;
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...LX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k, up: A.up || B.up });
    const sec = (x, y, d) => ({ pos: g(x, y, d), target: g(x, y, 0), fov: 40, up: UP });   // section view, rolled diagonal
    switch (sh.id) {
      case 'hook_giant': return mixC(sec(0.6, 2.0, 16.5), { pos: g(-10.5, 2.6, 5.4), target: g(-1.6, 0.4, 0), fov: 40, up: V(0, 1, 0) }, seg(t, 0.35, 1.25, E.io));   // starts on the chosen frame-0 candidate A, swings to the front to show the turn
      case 'cafe_react': return mixC({ pos: V(-0.28, 1.56, 0.98), target: V(0.0, 1.33, -0.25), fov: 50 }, { pos: V(-0.24, 1.56, 0.88), target: V(0.0, 1.34, -0.25), fov: 50 }, ee);
      case 'giant_shell': return mixC(sec(0.2, 1.4, 18.5), sec(0.2, 1.4, 17.5), ee);
      case 'giant_springs': return mixC(sec(0.3, 2.6, 12.5), sec(0.4, 2.5, 11.5), ee);
      case 'giant_lengths': return mixC(sec(0.3, 1.2, 11.5), sec(0.3, 1.1, 10.8), ee);
      case 'giant_insert': return mixC(sec(-0.6, 1.7, 17.5), sec(0.2, 1.8, 16.0), ee);
      case 'giant_turn': return mixC({ pos: g(-9.5, 4.0, 7.5), target: g(0.4, 0.6, 0), fov: 40 }, { pos: g(-8.8, 3.6, 7.0), target: g(0.4, 0.6, 0), fov: 40 }, ee);
      case 'giant_copy': return mixC(sec(0.5, 2.0, 16.5), sec(1.2, 2.0, 12.5), seg(t, 21.2, C.across8 + 0.4, E.io));
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      plugTag: W('giant_shell', C.plug3), shellTag: W('giant_shell', C.shell3), springTag: W('giant_springs', C.springs4),
      splitTag: W('giant_lengths', C.split5), shearTag: W('giant_insert', C.gap6 - 0.05), camTag: W('giant_turn', C.turn7), jamTag: W('giant_copy', C.jams8 - 0.05),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  return { shotAt, lock, small, person, camera, overlay, cues: C };
}
