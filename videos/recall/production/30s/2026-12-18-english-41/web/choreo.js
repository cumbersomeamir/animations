// Shots, acting, the café wrist swing and the giant cut-away self-winding watch for "Who winds this watch?" (Recall, english-41).
// Everything is a pure function of t (the rotor is simulated once, deterministically, at setup).
//
// Mechanism (see docs/SOURCES.md): the rotor is an off-centre (half-moon) weight on a centre pivot. Gravity pulls its heavy side down,
// so when the arm swings and the case turns in its own plane, the rotor lags behind and the case turns around it. Their relative turn
// drives the winding train; in a bi-directional design two reversing wheels with one-way clutches turn both directions into one, and
// the ratchet wheel winds the mainspring. Off the wrist the spring unwinds slowly through the going train (the balance keeps ticking).
// Rotor model (drawn slower than real): a' = w0^2 * -sin(a) - c*(a' - phi') - tau*tanh((a' - phi')/v0), a = rotor angle from straight
// down, phi = case angle (both in the watch plane).
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { K_W, BARREL } from './watch.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
const CAFE_P = [1.55, 0, 0.55], CAFE_YAW = 0.4, WALK_V = 0.45;

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.2, 27.9, 29.4];

  // ---------------------------------------------------------------- key times
  const BACK_UP = C.inside3 - 0.1;                 // caseback lifts away
  const KICK = C.turns3 - 0.15;                    // the rotor is flicked round once on "turns freely"
  const SW0 = C.swing4 - 0.35;                     // the arm starts swinging (case rocks)
  const G1 = SH('giant_rest').t0, STILL = G1 + 0.9;   // off the wrist: case comes to rest
  const UNW0 = C.spring7 - 0.2, UNW1 = SH('giant_rest').t1;

  // case angle: amplitude and frequency keyframes; the phase is integrated so phi stays smooth
  const amp = t => key(t, [[-2, 0.55], [1.3, 0.55], [2.6, 0], [SW0, 0], [SW0 + 0.6, 1.0, E.io], [SH('giant_both').t0, 1.0], [SH('giant_both').t0 + 0.4, 1.1], [G1, 1.1], [STILL, 0, E.io]]);
  const freq = t => key(t, [[-2, 0.55], [1.5, 0.55], [SW0, 0.42], [SH('giant_both').t0, 0.42], [SH('giant_both').t0 + 0.5, 0.3]]);

  // ---------------------------------------------------------------- rotor simulation (fixed step, from t = -2 s)
  const DT = 1 / 600, T0 = -2, N = Math.round((30.2 - T0) / DT);
  const sim = { phi: new Float32Array(N + 1), a: new Float32Array(N + 1), da: new Float32Array(N + 1), wound: new Float32Array(N + 1), dphi: new Float32Array(N + 1) };
  {
    const w0 = 2 * Math.PI * 0.8, c = 0.55, tau = 1.1, v0 = 0.6;
    let ph = 0.9, a = 1.55, da = 0.0, wound = 0, phiPrev = amp(T0) * Math.sin(ph);
    let kicked = false;
    for (let i = 0; i <= N; i++) {
      const t = T0 + i * DT;
      ph += 2 * Math.PI * freq(t) * DT;
      const phi = amp(t) * Math.sin(ph), dphi = (phi - phiPrev) / DT; phiPrev = phi;
      if (!kicked && t >= KICK) { da += 14.5; kicked = true; }
      const rel = da - dphi;
      const dda = -w0 * w0 * Math.sin(a) - c * rel - tau * Math.tanh(rel / v0);
      da += dda * DT; a += da * DT;
      wound += Math.abs((da - dphi) * DT);
      sim.phi[i] = phi; sim.a[i] = a; sim.da[i] = da; sim.wound[i] = wound; sim.dphi[i] = dphi;
    }
  }
  const S = (arr, t) => { const u = (t - T0) / DT, i = clamp(Math.floor(u), 0, N - 1), f = u - i; return arr[i] + (arr[i + 1] - arr[i]) * f; };
  const woundAt = t => S(sim.wound, t);
  const W_G = woundAt(SH('giant_gravity').t0);
  const S0 = 0.12;
  /** mainspring state: wound by the rotor (drawn far faster than real), let down slowly off the wrist */
  const springS = t => clamp(S0 + K_W * (woundAt(t) - W_G) / (2 * Math.PI * BARREL.dN), 0.02, 0.97) - 0.3 * seg(t, UNW0, UNW1, E.lin);

  /** giant state */
  function giant(t, id) {
    const phi = S(sim.phi, t), a = S(sim.a, t), da = S(sim.da, t), dphi = S(sim.dphi, t), rel = da - dphi;
    const st = { phi, beta: a - phi, wound: woundAt(t), s: clamp(springS(t), 0, 1), back: 1, ghost: 0, engaged: Math.abs(rel) > 0.12 ? Math.sign(rel) : 0, engA: 0, arrows: 0,
      bal: 3.7 * Math.sin(2 * Math.PI * 1.5 * t) };
    if (id === 'giant_parts') st.back = seg(t, BACK_UP, BACK_UP + 0.9, E.io);
    if (id === 'giant_wind') st.ghost = seg(t, SH(id).t0, SH(id).t0 + 0.5);
    if (id === 'giant_both') { st.ghost = 1; st.engA = seg(t, C.reversing6 - 0.3, C.reversing6 + 0.1); st.arrows = 0.95 * seg(t, C.both6 - 0.3, C.both6 + 0.1); }
    if (id === 'giant_rest') { st.ghost = 1 - seg(t, G1, G1 + 0.6); }
    return st;
  }
  const rimTrail = (t, n = 8, dt = 0.04) => { const out = []; for (let k = 0; k <= n; k++) { const tt = t - k * dt; out.push(S(sim.a, tt) - S(sim.phi, tt)); } return out; };

  // ---------------------------------------------------------------- performer
  function person(t, id) {
    const q = { yaw: 0, legs: [0, 0] };
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14));
    q.blink = bl; q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    const local = (p, yaw, x, y, z) => V(p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw));
    if (id === 'cafe_react') {
      // walks in, the left arm swinging (the watch on its wrist), smiles at us on "You do", then stops and lifts the wrist to look
      const tStop = C.arm2 + 0.05, lift = seg(t, tStop, tStop + 0.45, E.io), stepT = Math.min(t, tStop) - 1.2;
      const gait = Math.sin(2 * Math.PI * 0.95 * (t - 1.2)), damp = 1 - seg(t, tStop - 0.2, tStop + 0.3);
      const sw = 0.55 * gait * damp * (1 - lift);
      const pos = [CAFE_P[0] + Math.sin(CAFE_YAW) * WALK_V * stepT, 0, CAFE_P[2] + Math.cos(CAFE_YAW) * WALK_V * stepT];
      q.pos = pos; q.yaw = CAFE_YAW; q.twist = -0.06 * sw;
      q.lean = 0.04; q.tilt = 0.02 * gait * damp;
      q.legs = [0.55 * sw, -0.55 * sw];
      const toUs = seg(t, C.you2 - 0.25, C.you2 + 0.1) * (1 - lift);
      q.headYaw = -0.62 * toUs - 0.25 * lift; q.headPitch = 0.02 + 0.32 * lift; q.headRoll = 0.03 * toUs;
      q.look = [-0.5 * toUs - 0.3 * lift, -0.45 * lift];
      const wow = seg(t, C.do2 - 0.1, C.do2 + 0.3);
      q.browL = 0.35 + 0.35 * wow; q.browR = 0.35 + 0.35 * wow; q.browAngle = 0.1;
      q.smile = 0.35 + 0.55 * wow; q.open = 0.2 * pulse(t, C.you2, C.do2 + 0.3);
      const L = 0.5, sh = local(pos, q.yaw, -0.19, 1.42, 0);
      const swingP = sh.clone().add(local([0, 0, 0], q.yaw, -0.03, -L * Math.cos(sw), L * Math.sin(sw)));
      const liftP = local(pos, q.yaw, 0.04, 1.27, 0.27);
      q.handL = swingP.lerp(liftP, lift);
      q.handR = local(pos, q.yaw, 0.24, 0.92, 0.12 * Math.sin(-sw));
      q.pole = [[-0.4 - 0.5 * lift, -0.3 + 0.1 * lift, -0.9 + 1.0 * lift], [0.8, -0.5, -0.4]];
      q.twistL = 0.9 * lift;   // forearm roll: the watch face turns up toward the eyes when lifted
      return q;
    }
    // CTA behind the counter (as E35–E40)
    q.pos = ROOT; q.twist = 0;
    q.lean = 0.04; q.tilt = key(t, [[0, 0], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = -0.02; q.headYaw = 0; q.headRoll = 0.02; q.look = [0, 0.05];
    q.browL = 0.4; q.browR = 0.4; q.browAngle = 0.15; q.smile = key(t, [[26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]); q.open = 0; q.frown = 0; q.squint = 0;
    q.handR = V(0.17, 0.965, -0.37); q.handL = V(-0.24, 0.97, -0.33);
    return q;
  }

  // ---------------------------------------------------------------- cameras
  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const orbit = (tx, ty, tz, d, yaw, pitch, fov = 40) => { const tg = g(tx, ty, tz); return { pos: tg.clone().add(V(d * Math.sin(yaw) * Math.cos(pitch), d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch))), target: tg, fov }; };
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(0, 1.3, 0, 23, 0.28, 0.18, 40), orbit(0, 1.3, 0, 22.2, 0.26, 0.17, 40), ee);
      case 'cafe_react': { const k = clamp((Math.min(t, C.arm2 + 0.05) - 1.2) * WALK_V), px = CAFE_P[0] + Math.sin(CAFE_YAW) * k, pz = CAFE_P[2] + Math.cos(CAFE_YAW) * k;
        return { pos: V(0.35 + 0.5 * px - 0.75, 1.55, 3.7), target: V(px - 0.05, 1.4, pz), fov: 42 }; }
      case 'giant_parts': return mixC(orbit(0, -0.5, 0, 27, 0.55, 0.3), orbit(0, -1.0, 0, 18, 0.32, 0.2), seg(t, sh.t0, C.rotor3 + 0.2));
      case 'giant_gravity': return mixC(orbit(0, 0.6, 0, 24, 0.0, 0.05), orbit(0, 0.6, 0, 23, 0.05, 0.06), ee);
      case 'giant_wind': return { ...mixC(orbit(0.45, 0.95, 0.5, 8.2, 0.25, 0.25), orbit(0.45, 0.95, 0.5, 7.2, 0.2, 0.22), ee), ride: true };
      case 'giant_both': return { ...mixC(orbit(0.3, 0.85, 0.5, 7.0, 0.15, 0.25), orbit(0.3, 0.85, 0.5, 6.6, 0.1, 0.22), ee), ride: true };
      case 'giant_rest': return { ...mixC(orbit(-0.55, 0.45, 0, 12.5, 0.22, 0.22), orbit(-0.6, 0.55, 0, 11, 0.18, 0.2), ee), ride: true };
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      rotorTag: W('giant_parts', C.rotor3 - 0.1), pivotTag: W('giant_parts', C.pivot3 - 0.15),
      gravityArrow: W('giant_gravity', C.gravity4 - 0.1), turnArc: W('giant_gravity', C.turns4 - 0.15),
      gearsTag: W('giant_wind', C.gears5 - 0.1), springTag: W('giant_wind', C.mainspring5 - 0.1),
      revTag: W('giant_both', C.reversing6 - 0.1), oneWayTag: W('giant_both', C.both6 - 0.1),
      unwindTag: W('giant_rest', C.unwinds7 - 0.1), tickTag: W('giant_rest', C.ticking7 - 0.1),
      rotorTrail: shot === 'hook_giant' ? 1 : 0, wristTrail: shot === 'cafe_react' ? 1 - seg(t, C.moving2 - 0.15, C.moving2 + 0.2) : 0,
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  // audio: one click-pawl tick per ratchet tooth (20 teeth) as the drawn train turns it, and the rotor's speed relative to the case (100 Hz)
  const clicks = [], relEnv = [];
  { let last = Math.floor(K_W * woundAt(0) / (2 * Math.PI / 20));
    for (let t = 0; t <= 30; t += 0.002) { const k = Math.floor(K_W * woundAt(t) / (2 * Math.PI / 20)); if (k !== last) { clicks.push(+t.toFixed(3)); last = k; } }
    for (let i = 0; i <= 3000; i++) { const t = i / 100; relEnv.push(+Math.abs(S(sim.da, t) - S(sim.dphi, t)).toFixed(3)); } }
  const events = { BACK_UP, KICK, SW0, G1, STILL, UNW0, UNW1, W_G, clicks, relEnv };
  return { shotAt, giant, person, camera, overlay, cues: C, events, rimTrail, sim: (k, t) => S(sim[k], t), springS };
}
