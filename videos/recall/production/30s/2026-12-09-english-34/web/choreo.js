// Shots, acting, the café pump and the giant pump-barrel cut-away for "Why so hot?" (Recall, english-34). Everything is a pure function
// of t (each giant shot's molecule simulation is precomputed from a fixed seed on first use).
//
// Physics (UVA Fowler & Xiong "1D One-Atom Gas"; Feynman Lectures I-39; NASA Glenn kinetic theory + first law; OpenStax University Physics 2
// §2.2, 3.4, 3.6; UCSB demo 52.24; U. Sydney "Bicycle Pump"; UMD/Stony Brook demo I5-21; US DOE EERE "Just the Basics: Diesel Engine"; DOE
// AFDC): air is a huge number of molecules bouncing off the walls; temperature measures their mean kinetic energy; a molecule bouncing off
// an incoming piston leaves faster (speed after = speed before + 2 × piston speed), so compressing heats the gas — the work becomes internal
// energy; pressed quickly there is no time for the heat to flow into the walls (adiabatic); diesel engines ignite fuel with this heat, with
// no spark. Piston speeds, molecule count and compression ratios are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { PM, simulate } from './pump.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
export const PUMPP = [0.0, 0.95, -0.2];   // café: small pump standing on the counter in front of the performer

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.6, 4.9, 27.9, 29.4];
  const lin = (t, t0, t1, a, b) => a + (b - a) * clamp((t - t0) / (t1 - t0));

  // ---------------------------------------------------------------- piston paths (barrel y; floor 0, top 7.6)
  const YP = {
    hook_giant: t => (t < 0 ? 3.0 - 3.2 * t : key(t, [[0, 3.0], [0.9, 2.0, E.out], [2.2, 2.0]])),
    giant_air: () => 6.4,
    giant_bounce: t => key(t, [[9.0, 6.4], [C.push4 + 0.1, 6.4], [13.9, 3.2, E.io], [14.3, 3.2]]),
    giant_heat: t => key(t, [[14.0, 6.4], [14.4, 6.4], [17.2, 2.3, E.io], [18.1, 2.3]]),
    giant_fast: t => key(t, [[17.8, 6.4], [C.fast6 - 0.1, 6.4], [C.fast6 + 0.45, 2.0, E.in], [21.0, 2.0]]),
    giant_diesel: t => key(t, [[20.5, 6.4], [C.squeeze7 - 0.2, 6.4], [C.hot7 + 0.1, 1.5, E.io], [C.fuel7 + 0.1, 1.5], [C.fuel7 + 0.7, 4.6, E.out], [26.6, 5.0]]),
  };
  const SIMCFG = {
    hook_giant: { pre: 1.3, seed: 7 }, giant_air: { seed: 3 }, giant_bounce: { seed: 11 }, giant_heat: { seed: 5 },
    giant_fast: { seed: 9, cool: 0.01 }, giant_diesel: { seed: 13, s0x: 1.0 },
  };
  const sims = {};
  const simFor = id => { if (!sims[id]) { const sh = SH(id); sims[id] = simulate({ t0: sh.t0, t1: sh.t1, yp: YP[id], ...SIMCFG[id] }); } return sims[id]; };

  // ---------------------------------------------------------------- the featured molecule: scripted 2D bounces (z fixed), specular walls
  // and floor, elastic bounce off the moving piston (v' = 2·v_piston − v). Integrated from its start each frame (pure function of t).
  const FZ = 0.8, FX = Math.sqrt(PM.Rb * PM.Rb - FZ * FZ) - 0.2, FR = PM.mr * 1.9;
  function featAt(t, start, yp, opts = {}) {
    let [x, y] = start.p, [vx, vy] = start.v, tt = start.t, hits = 0;
    const dt = 1 / 600, tr = [], s0 = Math.hypot(vx, vy);
    while (tt < t) {
      const h = Math.min(dt, t - tt), top = yp(tt + h) - FR - 0.03, vp = (yp(tt + h) - yp(tt)) / Math.max(1e-6, h);
      x += vx * h; y += vy * h;
      if (Math.abs(x) > FX) { x = Math.sign(x) * FX; vx = -vx; }
      if (y < FR + 0.03) { y = FR + 0.03; vy = Math.abs(vy); }
      if (y > top) { y = top; if (vy > vp) { vy = 2 * vp - vy; hits++; } }
      tt += h;
      if (opts.trail && t - tt < opts.trail) tr.push([x, y, FZ]);
    }
    const step = Math.max(1, Math.floor(tr.length / 24)), trail = tr.filter((_, i) => i % step === 0); if (tr.length) trail.push([x, y, FZ]);
    return { p: [x, y, FZ], v: [vx, vy, 0], speedR: Math.hypot(vx, vy) / s0, trail, hits };
  }
  // bounce shot: the molecule meets the piston at the "hits" cue; back-solve its straight-line start
  const FB = (() => { const th = C.hits4 + 0.04, yh = YP.giant_bounce(th) - FR - 0.03, vy = 2.4, vx = -0.12, t0 = 11.1; return { t: t0, p: [0.35 - vx * (th - t0), yh - vy * (th - t0)], v: [vx, vy] }; })();
  const FA = { t: 5.25, p: [-0.6, 1.2], v: [1.5, 1.9] };   // air shot: wall bouncer

  const heatOf = fr => clamp((fr.mean * fr.mean - 1) / 1.1);   // temperature ratio − 1 (T ∝ mean²), mapped to the warm tint

  /** giant pump state for a shot */
  function pump(t, shot) {
    const yp = YP[shot] ? YP[shot](t) : 5.5, fr = YP[shot] ? simFor(shot).at(t) : null;
    const s = { yp, mol: fr, heat: fr ? heatOf(fr) : 0, wallHeat: 0, t };
    switch (shot) {
      case 'hook_giant': s.wallHeat = 0.4 + 0.4 * seg(t, 0.2, 1.2); break;   // frame 0 = the cover; the push continues and the heat flares
      case 'giant_air': s.feat = featAt(t, FA, YP.giant_air, { trail: 0.6 }); s.feat.arrow = false; s.dim = 0.25 * seg(t, C.bouncing3 - 0.2, C.bouncing3 + 0.2); break;
      case 'giant_bounce': s.dim = 0.65 * seg(t, C.each4 - 0.4, C.each4); if (t >= FB.t) { s.feat = featAt(t, FB, YP.giant_bounce, { trail: 0.55 }); s.feat.arrow = true; s.feat.arrowScale = 0.32; }
        s.pistonGlow = 0.55 * pulse(t, C.hits4, C.hits4 + 0.5); break;
      case 'giant_heat': s.wallHeat = 0.15 * seg(t, 15.5, 17.9); break;
      case 'giant_fast': s.wallHeat = 0.08 + 0.22 * seg(t, C.heat6, 20.7); s.slowLeak = seg(t, C.escape6 - 0.2, C.escape6 + 0.3); break;
      case 'giant_diesel': s.handle = false; s.diesel = true; s.wallHeat = 0.02 + 0.16 * seg(t, C.until7, C.hot7 + 0.3);   // walls warm with the squeeze (cool air stays blue)
        s.spray = win(t, C.light7 - 0.15, C.fuel7 + 0.35, 0.12, 0.15); s.flame = seg(t, C.fuel7 + 0.08, C.fuel7 + 0.35, E.out) * (1 - seg(t, C.fuel7 + 1.6, C.fuel7 + 2.6));
        s.flameFade = seg(t, C.fuel7 + 0.5, C.fuel7 + 1.6); break;
      default: break;
    }
    return s;
  }

  // ---------------------------------------------------------------- café: four quick strokes, then a touch on the barrel's warm lower end
  const strokes = [2.3, 2.75, 3.2, 3.65];
  function small(t) {
    let stroke = 0;
    for (const s0 of strokes) stroke = Math.max(stroke, pulse(t, s0, s0 + 0.45));
    const heat = seg(t, 2.4, 4.0) * (t < 26 ? 1 : 0);
    const touch = key(t, [[0, 0], [C.barrel2 - 0.15, 0], [C.warms2 + 0.05, 1, E.out], [C.warms2 + 0.3, 1], [C.warms2 + 0.55, 0.35, E.out], [5.3, 0.35]]);
    return { stroke, heat, touch };
  }
  function person(t, shot, hands) {
    const q = { yaw: 0 }, react = shot === 'cafe_react', look = react;
    q.pos = ROOT; q.lean = react ? 0.08 : 0.04; q.twist = 0;
    q.tilt = key(t, [[0, 0], [4.5, 0], [4.8, -0.05], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = look ? 0.3 : -0.02; q.headYaw = look ? 0.05 : 0; q.headRoll = 0.02;
    q.look = look ? [0.05, -0.7] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const ouch = react ? pulse(t, C.warms2, C.warms2 + 0.8) : 0;
    q.squint = 0.5 * ouch; q.browL = 0.5 + 0.5 * ouch; q.browR = q.browL; q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [3.0, 0.45], [C.warms2, 0.2], [5.2, 0.55], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = 0.35 * ouch; q.frown = 0;
    q.handR = react && hands ? hands.R : V(0.24, 0.97, -0.33);
    q.handL = react && hands ? hands.L : V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    return q;
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k, up: A.up || B.up });
    const front = (y, d, x = 0, up) => ({ pos: g(x, y, d), target: g(x, y, 0), fov: 40, up });
    switch (sh.id) {
      case 'hook_giant': return mixC(front(3.0, 11.6), front(2.7, 10.6), ee);   // = chosen frame-0 candidate A
      case 'cafe_react': return mixC({ pos: V(-0.3, 1.66, 1.22), target: V(0.0, 1.45, -0.25), fov: 50 }, { pos: V(-0.27, 1.65, 1.12), target: V(0.0, 1.44, -0.25), fov: 50 }, ee);
      case 'giant_air': return mixC(front(3.7, 14.2), front(3.6, 13.2), ee);
      case 'giant_bounce': return mixC(front(3.9, 12.6, 0.1), front(3.2, 11.0, 0.1), ee);
      case 'giant_heat': return mixC(front(3.6, 13.0), front(3.0, 12.0), ee);
      case 'giant_fast': return mixC(front(3.3, 12.4, 0.2), front(3.0, 11.6, 0.2), ee);
      case 'giant_diesel': return mixC(front(2.45, 14.6, 0, V(0, -1, 0)), front(2.15, 12.5, 0, V(0, -1, 0)), ee);   // head kept below the caption band   // rolled 180°: the base becomes the cylinder head
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      molTag: W('giant_air', C.molecules3), fastTag: W('giant_bounce', C.hits4 + 0.15), pushTag: W('giant_heat', C.push5 - 0.05), heatTag: W('giant_heat', C.heat5 - 0.05),
      wallTag: W('giant_fast', C.escape6 - 0.05), dieselTag: W('giant_diesel', C.diesel7, C.light7 - 0.2), fuelTag: W('giant_diesel', C.fuel7 - 0.05, C.with7), sparkTag: W('giant_diesel', C.spark7 - 0.1),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  return { shotAt, pump, small, person, camera, overlay, cues: C, YP };
}
