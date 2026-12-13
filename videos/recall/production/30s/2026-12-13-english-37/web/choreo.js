// Shots, acting, the café lift and the cut-away elevator shaft for "How does it know it's here?" (Recall, english-37). Everything is a pure
// function of t.
//
// Mechanism (US4750592A; US4245721A; US4976338A; US5509505A; MCE VVMC-1000 manual; ASME A17.1-2004 §1.3 / 2.26.1.6; 2010 ADA §407.4.4;
// US4337846A; see docs/SOURCES.md): a metal vane is fixed in the shaft at every landing; a U-shaped sensor on the car has two beams, one
// above the other, that a vane passing through the slot cuts in turn. Near the floor the car slows to leveling speed; the vane cuts the top
// beam (car just below the floor: level up), then both (level: stop). Loading stretches the ropes and the car sinks: only the top beam stays
// cut and the car re-levels up. Speeds, sizes, timings and the sink are illustrative (the sink is drawn far larger than the real few mm).
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp, wobble } from './anim.js';
import { EL, landingY } from './elevator.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
const Y3 = landingY(3);

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.5, 5.7, 27.9, 29.4];

  // ---------------------------------------------------------------- the car's ride to landing 3 (shaft shots, global time)
  const T_TOP = C.cuts5 + 0.16, T_STOP = C.cut6 - 0.06;                 // the vane cuts the top beam / both beams (stop)
  const ERR_STOP = -(EL.tol - 0.002);                                    // stops as soon as both beams are on the vane (just inside the zone)
  const VL = (EL.d + EL.vHalf + ERR_STOP) / (T_STOP - T_TOP);            // leveling speed
  const D0 = C.slows5 - 0.1, D1 = D0 + 0.7, VC = 0.42, T0 = 6.0;          // slow-down from cruise to leveling speed
  const yD1 = Y3 + ERR_STOP - VL * (T_STOP - D1), yD0 = yD1 - (VC + VL) / 2 * (D1 - D0), yT0 = yD0 - VC * (D0 - T0);
  function ride(t) {
    if (t <= D0) return yT0 + VC * (t - T0);
    if (t <= D1) { const u = t - D0, a = (VL - VC) / (D1 - D0); return yD0 + VC * u + 0.5 * a * u * u; }
    if (t <= T_STOP) return yD1 + VL * (t - D1);
    return Y3 + ERR_STOP;
  }
  // re-level: loading sinks the car (ropes stretch), the top beam alone stays cut, the car levels up again
  const SINK = 0.12, K0 = C.sinks7 - 0.2, K1 = K0 + 0.45, N0 = C.nudges7 - 0.1, N1 = C.up7 + 0.15;
  function carY(t, id) {
    if (id === 'hook_giant') return Y3 + key(t, [[0, -0.43], [2.15, -0.37, E.lin]]);
    if (t < SH('shaft_relevel').t0) return ride(t);
    const sink = key(t, [[K0, 0], [K1, SINK, E.out]]) + wobble(t, K1, 0.008, 2.2, 3);
    const back = key(t, [[N0, 0], [N1, SINK, E.io]]);
    return Y3 + ERR_STOP - sink + back;
  }
  const T_ONLY = K0 + (EL.tol + ERR_STOP) / SINK * 0.45 * 0.5;            // ~ when the bottom beam comes clear during the sink

  // ---------------------------------------------------------------- café lift
  const lift = t => ({
    open: key(t, [[C.doors2 + 0.02, 0], [C.open2 + 0.5, 1, E.io], [30, 1]]),
    floor: t < 2.2 ? 2 : 3, arrow: true, btn: t < C.doors2,
  });

  // ---------------------------------------------------------------- performer
  const CAFE_P = [1.62, 0, -1.2];
  function person(t, shot, G) {
    const q = { yaw: 0, legs: [0, 0] };
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14));
    q.blink = bl; q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    const local = (p, yaw, x, y, z) => V(p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw));
    if (shot === 'cafe_react') {
      // waits by the lift, watches the doors open, glances down at the flush sill, then back to us: "the secret is in the shaft"
      const look = key(t, [[2.15, 0.15], [C.doors2 - 0.1, 0.15], [C.open2 + 0.1, 1, E.out], [C.the2 - 0.35, 1], [C.the2 + 0.05, 0, E.io]]);
      const down = key(t, [[C.floors2 - 0.3, 0], [C.floors2 + 0.05, 1, E.out], [C.up2 + 0.3, 1], [C.up2 + 0.65, 0]]);
      const wow = key(t, [[0, 0], [C.up2 - 0.1, 0], [C.up2 + 0.2, 1, E.out], [C.secret2 + 0.2, 0.8], [6.2, 0.6]]);
      q.pos = CAFE_P; q.yaw = 0.62 + 0.08 * look; q.twist = 0.06 * look;
      q.lean = 0.03 + 0.08 * down; q.tilt = 0;
      q.headYaw = -0.1 + 0.62 * look; q.headPitch = 0.02 + 0.42 * down; q.headRoll = 0.03 * look;
      q.look = [0.6 * look - 0.1, -0.8 * down + 0.05]; q.blink = Math.max(bl, 0.0);
      q.browL = 0.3 + 0.6 * wow; q.browR = 0.3 + 0.5 * wow; q.browAngle = 0.12 - 0.3 * wow;
      q.smile = 0.3 + 0.55 * wow; q.open = 0.3 * pulse(t, C.up2 - 0.05, C.up2 + 0.6); q.frown = 0; q.squint = 0.1 * wow;
      const point = key(t, [[C.the2 - 0.2, 0], [C.secret2 + 0.15, 1, E.out], [C.shaft2 + 0.5, 1], [6.2, 0.8]]);
      q.handL = local(CAFE_P, q.yaw, -0.27, 0.86, 0.04);
      q.handR = local(CAFE_P, q.yaw, 0.27, 0.86, 0.04).lerp(local(CAFE_P, q.yaw, 0.34, 1.12, 0.3), point);
      return q;
    }
    if (shot === 'shaft_relevel') {
      // steps in off the landing (back to us), turns round, then rides the sink and the re-level, looking down at the sill
      const yC = carY(t, shot), w0 = C.people7 - 0.1, w1 = C.step7 + 0.55, walk = seg(t, w0, w1, E.io);
      const z = 1.45 + (0.05 - 1.45) * walk, onCar = z < EL.D / 2 + 0.02, y = onCar ? yC : Y3;
      q.pos = [G.x + 0.18, G.y + y, G.z + z];
      const turn = seg(t, w1 - 0.05, w1 + 0.5, E.io); q.yaw = Math.PI - Math.PI * turn;
      const ph = 2 * Math.PI * 1.9 * (t - w0), amp = 0.38 * pulse(t, w0 - 0.05, w1 + 0.05);
      q.legs = [amp * Math.sin(ph), -amp * Math.sin(ph)];
      q.pos[1] += 0.015 * Math.abs(Math.sin(ph)) * (amp > 0.05 ? 1 : 0);
      const sinkLook = key(t, [[K0, 0], [K1 + 0.1, 1, E.out], [N1 + 0.3, 1], [N1 + 0.8, 0.3]]);
      q.twist = 0; q.lean = 0.04 + 0.05 * sinkLook; q.tilt = 0;
      q.headYaw = 0.1; q.headPitch = 0.05 + 0.35 * sinkLook; q.headRoll = 0;
      q.look = [0.1, -0.6 * sinkLook];
      const sup = key(t, [[K0, 0], [K1, 1, E.out], [K1 + 0.8, 0.4]]);
      q.browL = q.browR = 0.3 + 0.6 * sup; q.browAngle = 0.1 - 0.2 * sup; q.smile = 0.35 - 0.15 * sup + 0.4 * seg(t, N1, N1 + 0.4); q.open = 0.25 * sup; q.frown = 0; q.squint = 0;
      const P = q.pos;
      q.handL = local(P, q.yaw, -0.27, 0.86, 0.04); q.handR = local(P, q.yaw, 0.27, 0.86, 0.04);
      return q;
    }
    // CTA behind the counter (as E35/E36)
    q.pos = ROOT; q.twist = 0; q.lean = 0.04; q.tilt = key(t, [[0, 0], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = -0.02; q.headYaw = 0; q.headRoll = 0.02; q.look = [0, 0.05];
    q.browL = 0.4; q.browR = 0.4; q.browAngle = 0.15; q.smile = key(t, [[26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]); q.open = 0; q.frown = 0; q.squint = 0;
    q.handR = V(0.17, 0.965, -0.37); q.handL = V(-0.24, 0.97, -0.33);
    return q;
  }

  // ---------------------------------------------------------------- cameras
  function camera(t, yCar) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const orbit = (tx, ty, tz, d, yaw, pitch, fov = 40) => { const tg = g(tx, ty, tz); return { pos: tg.clone().add(V(d * Math.sin(yaw) * Math.cos(pitch), d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch))), target: tg, fov }; };
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    const sY = yCar + EL.sY;
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(EL.sX + 0.14, sY + 0.36, EL.sZ, 2.3, -0.62, 0.22, 40), orbit(EL.sX + 0.14, sY + 0.34, EL.sZ, 2.15, -0.6, 0.22, 40), ee);
      case 'cafe_react': return mixC({ pos: V(4.3, 1.95, 1.6), target: V(2.15, 1.22, -1.4), fov: 48 }, { pos: V(4.2, 1.93, 1.48), target: V(2.15, 1.22, -1.4), fov: 48 }, ee);
      case 'shaft_wide': return mixC(orbit(-0.1, Y3 - 0.4, 0, 10.5, -0.5, 0.12, 40), orbit(-0.1, Y3 + 0.2, 0, 9.4, -0.52, 0.14, 40), ee);
      case 'shaft_sensor': { const k = seg(t, sh.t0, C.two4); return mixC(orbit(EL.sX, sY - 0.3, EL.sZ + 0.4, 5.2, -0.6, 0.4), orbit(EL.sX + 0.04, sY + 0.12, EL.sZ, 1.9, -0.62, 0.24), k); }
      case 'shaft_slow': { const A = orbit(-0.05, sY - 0.28, -0.5, 4.6, -0.55, 0.16), B = orbit(EL.sX + 0.04, sY + 0.14, EL.sZ, 2.0, -0.62, 0.24); return mixC(A, B, seg(t, C.and5 - 0.3, C.cuts5 + 0.1)); }
      case 'shaft_level': { const A = orbit(EL.sX + 0.04, sY + 0.14, EL.sZ, 2.0, -0.62, 0.24), B = orbit(-0.1, yCar + 1.2, 0.2, 6.5, -0.48, 0.13); return mixC(A, B, seg(t, C.the6 - 0.25, C.level6 + 0.15)); }
      case 'shaft_relevel': {
        const W = orbit(-0.1, Y3 + 1.2, 0.2, 6.5, -0.48, 0.13), S = orbit(EL.sX + 0.04, Y3 + EL.sY + 0.14, EL.sZ, 2.0, -0.62, 0.24);
        return mixC(mixC(W, S, seg(t, C.only7 - 0.35, C.top7 + 0.2)), W, seg(t, C.so7 - 0.3, C.nudges7 + 0.05));
      }
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  // ---------------------------------------------------------------- shaft state: vane highlights, beams, level lines
  function shaft(t, id) {
    const y = carY(t, id), st = { y, vaneHi: 0, vaneHiF: {}, plateHi: {} };
    if (id === 'shaft_wide') { st.vaneHi = win(t, C.floor3 - 0.1, SH(id).t1, 0.3, 0.05) * (0.55 + 0.45 * Math.sin(2 * Math.PI * 1.2 * (t - C.floor3)) ** 2); st.vaneHiF[3] = win(t, C.metal3 - 0.1, SH(id).t1, 0.2, 0.05); }
    if (id === 'hook_giant') st.vaneHiF[3] = 0.85;
    if (id === 'shaft_slow' || id === 'shaft_level') st.vaneHiF[3] = win(t, C.strip5 - 0.15, SH('shaft_level').t1, 0.2, 0.05);
    st.beamPulse = id === 'shaft_sensor' ? pulse(t, C.two4 - 0.1, C.beams4 + 0.5) + pulse(t, C.one4 - 0.1, C.other4 + 0.4) : 0;
    st.plateHi[3] = id === 'shaft_level' ? pulse(t, C.level6 - 0.2, C.level6 + 0.8) : 0;
    return st;
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      stripTag: W('shaft_wide', C.metal3 - 0.15), sensorTag: W('shaft_sensor', C.sensor4 - 0.1, C.one4 - 0.1), topTag: W('shaft_sensor', C.one4 - 0.1), botTag: W('shaft_sensor', C.above4 - 0.05),
      slowTag: W('shaft_slow', C.slows5 - 0.1, C.and5 + 0.2), cutTag: W('shaft_slow', C.cuts5),
      bothTag: W('shaft_level', C.both6 - 0.1, C.the6 - 0.2), levelTag: W('shaft_level', C.level6 - 0.1),
      levelLines: shot === 'shaft_level' ? win(t, C.the6 - 0.05, SH(shot).t1, 0.3, 0.05) : shot === 'shaft_relevel' ? Math.max(win(t, SH(shot).t0, C.only7 - 0.3, 0.05, 0.25), win(t, C.so7 - 0.1, 26.45, 0.3, 0.02)) : 0,
      sinkTag: W('shaft_relevel', C.sinks7 - 0.05, C.only7 - 0.35), onlyTag: W('shaft_relevel', C.top7 - 0.1, C.so7 - 0.2), againTag: W('shaft_relevel', N1 - 0.05),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  const events = { T_TOP, T_STOP, D0, D1, K0, K1, N0, N1, VL, VC, yT0, T_ONLY, DOORS: C.doors2 + 0.02, DING: 2.2, PASS2: null };
  { // when the car passes landing 2's vane in the wide shot (beam on/off times, for the foley)
    const ev = [], prev = { up: 0, lo: 0 };
    for (let t = SH('shaft_wide').t0; t < T_STOP + 0.01; t += 1 / 600) {
      const y = ride(t);
      for (const [k, d] of [['up', EL.d], ['lo', -EL.d]]) { let on = 0; for (let f = 1; f <= EL.floors; f++) if (Math.abs(y - landingY(f) + d) <= EL.vHalf) on = 1; if (on !== prev[k]) { ev.push([+t.toFixed(3), k, on]); prev[k] = on; } }
    }
    events.beamEdges = ev;
  }
  return { shotAt, carY, lift, person, camera, shaft, overlay, cues: C, events, ride };
}
