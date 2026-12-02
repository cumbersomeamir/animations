// Shots, acting, the café pencil and the giant clutch cut-away for "One click. How?" (Recall, english-29).
// Everything is a pure function of t.
//
// Mechanism (Pentel US 4,140,408; Sailor US 4,976,560; Kotobuki US 4,386,865 and US 4,714,365; Mitsubishi Pencil US 2015/0314632 and
// US 5,033,894): a spring urges the chuck rearward so its jaws are squeezed shut inside the clamp ring; a knock pushes chuck, ring and lead
// forward together until the ring is stopped; the chuck goes on, its jaws spread by their own elasticity and release the lead; a rubber
// retainer stops the lead sliding back; released, the jaws re-enter the ring and push it back, and the firm grip returns when the ring
// reaches its rear stop; the lead advances by the ring's free travel. Timings, travel and sizes are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { PC } from './pencil.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PN = [30, 0, 0];
const TIP0 = PC.tipX1 + 0.4;                 // lead point at rest (shot start)
const UP = V(-0.85, 0.53, 0);                // rolled camera for the diagonal profile shots

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const T1 = id => tl.shots.find(q => q.id === id).t1;
  const blinks = [2.5, 4.9, 27.9, 29.4];
  const G = PC.gap, O = PC.over;

  /** one click: chuck travel c(t) from keyframes; returns chuck, ring, open, lead advance (0..gap), clamp (firm grip 0..1) */
  function cycle(t, ks) {
    // ks: [tPressStart, tRingStops, tFullOpen, tReleaseStart, tJawsInRing, tRingHome]
    const [a, b, c, d, e, f] = ks;
    let cx = 0, ring = 0, open = 0, adv = 0, phase = 'rest';
    if (t <= a) { cx = 0; ring = 0; adv = 0; }
    else if (t <= b) { cx = G * E.io((t - a) / (b - a)); ring = cx; adv = cx; phase = 'press'; }
    else if (t <= c) { const u = E.out((t - b) / (c - b)); cx = G + O * u; ring = G; adv = G; open = u; phase = 'open'; }
    else if (t <= d) { cx = G + O; ring = G; adv = G; open = 1; phase = 'open'; }
    else if (t <= e) { const u = E.in((t - d) / (e - d)); cx = G + O * (1 - u); ring = G; adv = G; open = 1 - u; phase = 'return'; }
    else if (t <= f) { const u = E.io((t - e) / (f - e)); cx = G * (1 - u); ring = cx; adv = G; open = 0; phase = 'return'; }
    else { cx = 0; ring = 0; adv = G; phase = 'done'; }
    return { cx, ring, open, adv, phase, clamp: phase === 'rest' || phase === 'press' ? 1 : phase === 'done' ? 1 : 0 };
  }
  const CYC = {
    hook_giant: [0.42, 0.7, 0.86, 1.02, 1.22, 1.6],
    giant_press: [12.0, C.stop - 0.1, 99, 99, 99, 99],                     // slow: forward until the ring stops on "stop"
    giant_open: [0, 0, 0, 0, 0, 0],                                        // handled below
    giant_return: [0, 0, 0, 0, 0, 0],
  };
  /** giant pencil state for a shot */
  function pencil(t, shot) {
    const s = { chuck: 0, ring: PC.ringRest, open: 0, lead: TIP0, glowRing: 0, glowRetainer: 0, glowSpring: 0, tipGlow: 1, halo: 0.75, haloSize: 1.05, barrel: true, tip: true };
    const apply = cy => { s.chuck = cy.cx; s.ring = PC.ringRest + cy.ring; s.open = cy.open; s.lead = TIP0 + cy.adv; return cy; };
    switch (shot) {
      case 'hook_giant': apply(cycle(t, CYC.hook_giant)); s.barrel = false; s.tip = false; s.haloSize = 1.05 + 0.25 * pulse(t, 0.55, 1.1); break;
      case 'giant_jaws': s.tipGlow = 0.6; s.halo = 0.4; break;
      case 'giant_ring': s.glowRing = 0.55 * win(t, C.ring4 - 0.1, 11.2, 0.2, 0.1); s.glowSpring = 0.5 * win(t, C.spring4, C.ring4 + 0.2, 0.2, 0.2); s.tipGlow = 0.6; s.halo = 0.4;
        s.chuck = -0.08 * pulse(t, C.pulls, C.pulls + 0.7); s.ring = PC.ringRest + s.chuck; break;   // the spring tugs the jaws into the ring
      case 'giant_press': { const u = seg(t, 12.0, C.stop - 0.08, E.io); s.chuck = G * u; s.ring = PC.ringRest + G * u; s.lead = TIP0 + G * u; s.glowRing = 0.5 * seg(t, C.stop - 0.4, C.stop); s.tipGlow = 0.6; s.halo = 0.4; break; }
      case 'giant_open': { const u = seg(t, C.keep - 0.1, C.springopen + 0.3, E.io); s.chuck = G + O * u; s.ring = PC.ringRest + G; s.open = seg(t, C.springopen - 0.25, C.springopen + 0.35, E.out); s.lead = TIP0 + G; s.tipGlow = 0.6; s.halo = 0.4; break; }
      case 'giant_return': { const a = 19.3, e = 20.6, f = C.back7 + 0.2;
        if (t <= a) { s.chuck = G + O; s.ring = PC.ringRest + G; s.open = 1; }
        else if (t <= e) { const u = E.in((t - a) / (e - a)); s.chuck = G + O * (1 - u); s.ring = PC.ringRest + G; s.open = 1 - u; }
        else { const u = E.io(clamp((t - e) / (f - e))); s.chuck = G * (1 - u); s.ring = PC.ringRest + G * (1 - u); s.open = 0; }
        s.lead = TIP0 + G; s.glowRetainer = 0.7 * win(t, C.rubber - 0.05, 22.8, 0.2, 0.1); s.glowSpring = 0.5 * win(t, C.spring7 - 0.1, 22.8, 0.2, 0.1); s.tipGlow = 0.6; s.halo = 0.4; break; }
      case 'payoff': { s.lead = TIP0 + G; s.tipGlow = 0.9; s.halo = 0.6; s.sliver = seg(t, C.sliver - 0.25, C.sliver + 0.1) * (1 - 0.18 * seg(t, C.sliver + 0.2, C.sliver + 0.5) * (0.5 + 0.5 * Math.cos((t - C.sliver - 0.2) * 7))); s.glowRing = 0.35 * win(t, C.short - 0.1, C.sliver, 0.2, 0.3); s.gapGlow = win(t, C.short - 0.1, C.sliver, 0.25, 0.3); break; }
      default: break;
    }
    return s;
  }

  // ---------------------------------------------------------------- café pencil
  const PCLICKS = [C.click2, 3.25, 3.75];
  function small(t) {
    let n = 0, press = 0;
    let glow = 0;
    for (const tc of PCLICKS) { if (t >= tc + 0.05) n++; press = Math.max(press, pulse(t, tc - 0.05, tc + 0.12)); glow = Math.max(glow, pulse(t, tc, tc + 0.45)); }
    if (t >= 26.45) n = 3;
    return { out: 0.0015 + 0.0028 * n, press, glow };
  }
  function person(t, shot) {
    const q = { yaw: 0 }, react = shot === 'cafe_react', lookPen = react && t < 4.15;
    q.pos = ROOT; q.lean = 0.04 + 0.03 * (lookPen ? 1 : 0); q.twist = 0;
    q.tilt = key(t, [[0, 0], [4.15, 0], [4.45, 0.08], [5.5, 0.08], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = lookPen ? 0.04 : -0.02; q.headYaw = lookPen ? 0.32 : 0; q.headRoll = react && !lookPen ? 0.1 : 0.02;
    q.look = lookPen ? [0.7, -0.15] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const puzzled = react && !lookPen;
    q.squint = puzzled ? 0.2 : 0; q.browL = 0.5 + (puzzled ? 0.6 : 0); q.browR = 0.5 + (puzzled ? -0.1 : 0); q.browAngle = 0.1;
    q.smile = key(t, [[0, 0.35], [3.8, 0.45], [4.2, 0.25], [5.5, 0.3], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = puzzled ? 0.12 * pulse(t, 4.6, 5.1) : 0; q.frown = 0;
    q.handL = V(-0.24, 0.97, -0.33); q.pole = [[-0.8, -0.4, -0.5], [0.9, -0.6, -0.4]];
    return q;
  }
  function penPos(t) {
    const held = V(0.2, 1.47, -0.28), low = V(0.14, 1.1, -0.22), k = key(t, [[0, 1], [26.45, 1], [27.3, 0.35, E.io], [30, 0.35]]);
    return low.clone().lerp(held, k).add(V(0, -0.006 * small(t).press, 0));
  }

  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PN), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k, up: A.up || B.up });
    const prof = (ax, d, k = 1.4, fov = 40) => { const tg = g(ax + UP.x * k, UP.y * k, 0); return { pos: tg.clone().add(V(0, 0, d)), target: tg, fov, up: UP }; };   // side profile on a rolled diagonal; k pushes the axis lower on screen
    switch (sh.id) {
      case 'hook_giant': return mixC({ pos: g(PC.tipX1 + 5.9, 0.55, 0.28), target: g(0.6, 0.95, 0.02), fov: 27 }, { pos: g(PC.tipX1 + 5.3, 0.6, 0.3), target: g(0.6, 0.95, 0.02), fov: 27 }, ee);
      case 'cafe_react': return mixC({ pos: V(0.02, 1.62, 0.75), target: V(0.12, 1.6, -0.3), fov: 46 }, { pos: V(-0.1, 1.64, 1.0), target: V(0.08, 1.61, -0.3), fov: 46 }, seg(t, 4.0, 4.75, E.io));
      case 'giant_jaws': return mixC(prof(-0.4, 9.5, 1.3), prof(-0.4, 8.8, 1.25), ee);
      case 'giant_ring': return mixC(prof(-2.4, 13.5, 1.7), prof(-2.2, 12.8, 1.65), ee);
      case 'giant_press': return mixC(prof(0.3, 11.5, 1.5), prof(0.4, 10.8, 1.45), ee);
      case 'giant_open': return mixC({ pos: g(4.6, 2.0, 5.4), target: g(0.4, 0.55, 0), fov: 36 }, { pos: g(4.3, 1.9, 5.0), target: g(0.5, 0.55, 0), fov: 36 }, ee);
      case 'giant_return': return mixC(prof(-0.6, 17.5, 1.9), prof(-0.6, 16.8, 1.85), ee);
      case 'payoff': return mixC(prof(0.2, 7.5, 1.0), prof(PC.tipX1 + 0.4, 7.5 - 1.4 * seg(t, C.sliver - 0.15, 26.45, E.io), 1.0), seg(t, C.travel + 0.35, C.sliver - 0.15, E.io));   // slow push-in after the move
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? T1(id), 0.2, 0.05) : 0);
    return {
      jawsTag: W('giant_jaws', C.jaws3), springTag: W('giant_ring', C.spring4), ringTag: W('giant_ring', C.ring4), stopTag: W('giant_press', C.stop - 0.05),
      rubberTag: W('giant_return', C.rubber), travelTag: W('payoff', C.short - 0.05, C.travel + 0.45), sliverTag: W('payoff', C.sliver - 0.05),
      br1: 0, br2: 0,
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  return { shotAt, pencil, small, person, penPos, camera, overlay, cues: C, TIP0 };
}
