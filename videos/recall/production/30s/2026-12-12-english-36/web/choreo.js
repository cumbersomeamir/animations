// Shots, acting, the café sink and the giant drain-trap cut-away for "Why is this pipe bent?" (Recall, english-36). Everything is a pure
// function of t; the sewer-gas puffs are simulated once (fixed step, seeded) at setup and looked up per frame, so every frame agrees.
//
// Mechanism (IPC 2024 §1002.2–1002.4 and ch. 2; City of Phoenix Water Services Guidance Supplement 9; University of Pittsburgh EH&S 03-010;
// see docs/SOURCES.md): the U-bend holds water up to the weir (where the outlet spills into the trap arm); water poured in pushes the old water
// on over the weir; when the flow stops the dip stays full; that water is the seal that sewer gas cannot pass; if the trap is not used the water
// can evaporate, and below the top of the dip air (sewer gas) passes; running water refills it. Speeds, sizes and colours are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp, wobble, rng } from './anim.js';
import { TR, sLeft, sRight, GAS_MAIN, GAS_VENT, GAS_ARM_S } from './trap.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
const W0 = TR.weir;

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.5, 6.2, 27.9, 29.4];

  // ---------------------------------------------------------------- water (global time)
  const FALL = 12, SPOUT = TR.spout[1];
  const P_ON = C.pour3 - 0.1, P_HIT = P_ON + (SPOUT - W0) / FALL, P_OFF = C.stops4;          // pour: tap on, stream reaches the water, tap off
  const R_ON = C.tap7 - 0.05, R_LOW = 0.1, R_HIT = R_ON + (SPOUT - R_LOW) / FALL, R_FULL = C.refill7 + 0.75, R_OFF = R_FULL + 0.2;   // refill
  const D0 = C.unused7 - 0.12, D1 = C.dry7 + 0.12;                                               // drying: level falls from the weir to the dip
  const hPour = t => key(t, [[P_HIT, W0], [P_HIT + 0.75, 2.45, E.out], [P_OFF + 0.28, 2.52], [P_OFF + 1.05, W0, E.io]]) + wobble(t, P_OFF + 1.05, 0.05, 1.3, 2.6);
  const hDry = t => key(t, [[D0, W0], [D1, TR.dip - 0.02, E.in], [D1 + 0.5, R_LOW, E.out]]);
  const hRefill = t => key(t, [[R_HIT, R_LOW], [R_FULL, W0 + 0.12, E.io], [R_OFF + 0.35, W0, E.out]]) + wobble(t, R_OFF + 0.35, 0.035, 1.3, 2.6);
  const sb = t => key(t, [[P_HIT, sLeft(W0)], [C.pushes3, 3.1, E.in], [C.out3 + 0.15, sRight(W0 + 0.15) + 0.05, E.lin], [C.out3 + 0.7, 7.6, E.out]]);   // old/new boundary
  const T_CLEAR = (() => { let a = P_HIT, b = P_OFF; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (sb(m) < sRight(W0 + 0.15) + 0.04) a = m; else b = m; } return b; })();
  const ARMV = 6, armLen = TR.armEnd - TR.eX;

  function water(t) {
    const st = { hL: W0, hR: W0, sb: 99, stream: null, arm: { d: 0, xb: TR.eX }, fall: {}, seal: 0, lever: 0, wisps: 0 };
    if (t >= SH('giant_pour').t0 && t < SH('giant_seal').t0) {
      const hL = t < P_HIT ? W0 : hPour(t), q = clamp((hL - W0) / 0.9);
      st.hL = hL; st.hR = W0 + 0.17 * q - (t > P_OFF + 1.05 ? 0.7 * wobble(t, P_OFF + 1.05, 0.05, 1.3, 2.6) : 0); st.sb = t < P_HIT ? sLeft(W0) : sb(t);
      st.lever = key(t, [[P_ON - 0.2, 0], [P_ON, 1], [P_OFF - 0.08, 1], [P_OFF + 0.08, 0]]);
      if (t >= P_ON && t < P_OFF + (SPOUT - W0) / FALL) st.stream = { top: Math.min(SPOUT, SPOUT - FALL * (t - P_OFF)), bot: Math.max(hL, SPOUT - FALL * (t - P_ON)) };
      // spill over the weir along the arm, then down the stack; old water first, then fresh water
      const tS = P_HIT + 0.08, front = clamp((t - tS) * ARMV / armLen);
      st.arm.d = 0.13 * clamp(q * 1.4) * (front > 0 ? 1 : 0); st.arm.front = front;
      st.arm.xb = t < T_CLEAR ? TR.eX : TR.eX + ARMV * (t - T_CLEAR);
      if (front < 1 && st.arm.d > 0) st.arm.xb = Math.max(st.arm.xb, TR.eX);   // the sheet's leading edge (old water)
      st.arm.x1 = TR.eX + front * armLen;
      const tF = tS + armLen / ARMV, top = TR.weir - 0.12, tEnd = P_OFF + 1.05;
      const col = (t0, t1) => (t < t0 ? null : (() => { const bot = Math.max(TR.yLow, top - FALL * (t - t0)), tp = t1 == null ? top : Math.min(top, top - FALL * (t - t1)); return tp > bot + 0.02 ? [bot, tp] : null; })());
      st.fall.old = col(tF, T_CLEAR + armLen / ARMV + 0.25); st.fall.fresh = col(T_CLEAR + armLen / ARMV, tEnd);
    } else if (t >= D0 && t < R_HIT) {
      st.hL = st.hR = hDry(t); st.wisps = win(t, D0, D1 + 0.4, 0.3, 0.4);
    }
    if (t >= R_HIT - 0.5) {
      if (t >= R_HIT) { const h = hRefill(t); st.hL = h + 0.05 * pulse(t, R_HIT, R_FULL); st.hR = Math.min(h, W0 + 0.06); }
      else st.hL = st.hR = R_LOW;
      if (t >= R_ON && t < R_OFF + (SPOUT - W0) / FALL) st.stream = { top: Math.min(SPOUT, SPOUT - FALL * (t - R_OFF)), bot: Math.max(st.hL, SPOUT - FALL * (t - R_ON)) };
      st.lever = key(t, [[C.run7 - 0.05, 0], [C.run7 + 0.15, 1], [R_OFF - 0.08, 1], [R_OFF + 0.08, 0]]);
    }
    st.seal = Math.max(win(t, C.seal6 - 0.15, SH('giant_seal').t1, 0.3, 0.1), win(t, R_OFF + 0.3, 26.45, 0.3, 0.05));
    return st;
  }

  // ---------------------------------------------------------------- sewer gas (seeded, fixed-step simulation; looked up per frame)
  const NMAIN = 34, NVENT = 12, NG = NMAIN + NVENT, VFAST = 4.6, SPAWN = 1.6;
  const pts = []; for (let s = GAS_ARM_S - 2; s <= GAS_ARM_S + 1.6; s += 0.005) pts.push([s, GAS_MAIN.at(s).p[1]]);
  const barrier = t => {   // gas stops this far along GAS_MAIN (just above the outlet's water); Infinity when the dip is uncovered
    const w = water(t); if (Math.min(w.hL, w.hR) < TR.dip + 0.02) return Infinity;
    const yb = w.hR + 0.17; for (const [s, y] of pts) if (s > GAS_ARM_S - 0.6 && y <= yb) return s; return GAS_ARM_S + 1.6;
  };
  const S_REST = (() => { const yb = W0 + 0.17; for (const [s, y] of pts) if (s > GAS_ARM_S - 0.6 && y <= yb) return s; return 0; })();
  const R = rng(3601), puffs = Array.from({ length: NG }, (_, i) => ({
    vent: i >= NMAIN, v0: 0.85 + 0.35 * R(), off: (R() - 0.5) * 0.36, z: -0.08 - 0.26 * R(), size: 0.2 + 0.12 * R(), ph: R() * 6.28,
    stall: 0.05 + 0.75 * R(), linger: 2.6 + 2.4 * R(), d: 0, a: 0, mode: 'wait', timer: R() * 14, fast: false,
  }));
  const FR = tl.frames, DT = 1 / 60, table = new Float32Array(FR * NG * 2);
  {
    let t = -24, f = 0;
    while (f < FR) {
      const b = barrier(t), w = water(t), refill = t > R_HIT - 0.2;
      for (const p of puffs) {
        const path = p.vent ? GAS_VENT : GAS_MAIN;
        if (p.mode === 'wait') { p.timer -= DT; if (p.timer <= 0) { p.mode = 'move'; p.d = SPAWN + R() * 0.5; p.a = 0; p.fast = false; p.stall = 0.05 + 0.75 * R(); p.linger = 2.6 + 2.4 * R(); } continue; }
        if (p.mode === 'move' || p.mode === 'stall') p.a = Math.min(1, p.a + DT / 0.5);
        if (p.mode === 'move') {
          if (!p.vent && p.d > S_REST + 0.05) p.fast = true;
          p.d += (p.fast ? VFAST : p.v0) * DT;
          if (!p.vent && !p.fast && isFinite(b) && p.d >= b - p.stall) { p.d = b - p.stall; p.mode = 'stall'; p.timer = p.linger; }
          if (p.d >= path.L) p.mode = 'fade';
        } else if (p.mode === 'stall') {
          if (!isFinite(b)) { p.mode = 'move'; p.fast = true; } else { p.d = Math.min(p.d, b - p.stall) + 0.0 * DT; p.timer -= DT; if (p.timer <= 0) p.mode = 'fade'; }
        } else if (p.mode === 'fade') { p.a -= DT / 0.6; if (p.a <= 0) { p.a = 0; p.mode = 'wait'; p.timer = 0.2 + 1.2 * R(); } }
        if (refill && !p.vent && p.mode !== 'wait' && p.mode !== 'fade') {   // puffs caught by the refilling water leave (pushed up and out)
          const q = GAS_MAIN.at(p.d).p; if (Math.abs(q[0]) < 1.45 && q[1] < Math.max(w.hL, w.hR) + 0.15 && p.d > S_REST - 0.2) p.mode = 'fade';
        }
      }
      if (t >= f / 30 - 1e-9) { for (let i = 0; i < NG; i++) { table[(f * NG + i) * 2] = puffs[i].d; table[(f * NG + i) * 2 + 1] = puffs[i].mode === 'wait' ? 0 : puffs[i].a; } f++; }
      t += DT;
    }
  }
  /** gas puffs at time t: [{p: Vector3 (local), a, size}] */
  function gas(t) {
    const f = clamp(Math.round(t * 30), 0, FR - 1), out = [];
    puffs.forEach((p, i) => {
      const d = table[(f * NG + i) * 2], a = table[(f * NG + i) * 2 + 1];
      if (a <= 0.01) { out.push(null); return; }
      const path = p.vent ? GAS_VENT : GAS_MAIN, { p: q, t: tg } = path.at(d), N = [-tg[1], tg[0]];
      const wig = Math.sin(1.7 * t + p.ph), off = p.off * (1 + 0.25 * wig);
      let x = q[0] + N[0] * off, y = q[1] + N[1] * off; if (y > 4.3) x -= 0.9 * (y - 4.3) * (0.5 + p.off);   // past the drain: spill out of the basin and drift
      const fadeTop = p.vent ? 1 - clamp((y - 5.6) / 1.4) : 1 - clamp((y - 4.9) / 1.6);
      out.push({ x, y, z: p.z + 0.04 * Math.sin(1.3 * t + 2 * p.ph), a: a * fadeTop * clamp((y - TR.yLow) / 0.6), size: p.size * (0.9 + 0.12 * Math.sin(2.1 * t + p.ph)) * (1 + 0.6 * clamp((y - 3.4) / 0.9)) });
    });
    return out;
  }
  const T_BREAK = (() => { let a = D0, b = D1 + 0.5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (hDry(m) >= TR.dip + 0.02) a = m; else b = m; } return b; })();

  // ---------------------------------------------------------------- café: the sink runs, the sniff, then a look at the bend under it
  const sink = t => ({ flow: key(t, [[0, 1], [C.stink2 - 0.45, 1], [C.stink2 - 0.2, 0], [30, 0]]), lever: key(t, [[0, 1], [C.stink2 - 0.5, 1], [C.stink2 - 0.3, 0], [30, 0]]) });
  function person(t, shot) {
    const q = { yaw: 0 }, react = shot === 'cafe_react' || shot === 'cafe_trap';
    q.pos = ROOT; q.twist = react ? 0.12 : 0;
    const sniff = react ? key(t, [[0, 0], [C.stink2 - 0.35, 0], [C.stink2 - 0.05, 1, E.out], [C.stink2 + 0.45, 1], [C.stink2 + 0.8, 0]]) : 0;
    const down = react ? seg(t, C.secret2 - 0.35, C.secret2 + 0.3) : 0;
    q.lean = react ? 0.1 + 0.16 * sniff + 0.06 * down : 0.04;
    q.tilt = key(t, [[0, 0], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = react ? 0.36 + 0.14 * sniff + 0.12 * down : -0.02; q.headYaw = react ? 0.28 - 0.1 * down : 0; q.headRoll = react ? -0.04 : 0.02;
    q.look = react ? [0.25, -0.7] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = Math.max(bl, 0.85 * sniff);
    const wow = react ? key(t, [[0, 0], [C.stink2 + 0.4, 0], [C.stink2 + 0.65, 1, E.out], [C.secret2, 0.7], [6.75, 0.4]]) : 0;
    q.browL = 0.4 + 0.55 * wow - 0.2 * sniff; q.browR = q.browL; q.browAngle = 0.15 - 0.3 * wow;
    q.smile = react ? 0.35 + 0.45 * wow - 0.2 * sniff : key(t, [[26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]);
    q.open = 0.35 * wow; q.frown = 0; q.squint = 0.3 * sniff;
    if (react) {
      const wash = 1 - seg(t, C.stink2 - 0.4, C.stink2 - 0.1), rub = 0.012 * Math.sin(2 * Math.PI * 2.2 * t) * wash;
      q.handR = V(0.35 + rub, 0.99 + 0.02 * wash, -0.17).lerp(V(0.2, 0.965, -0.36), 1 - wash);
      q.handL = V(-0.12, 0.965, -0.34);
    } else { q.handR = V(0.17, 0.965, -0.37); q.handL = V(-0.24, 0.97, -0.33); }
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    return q;
  }

  // ---------------------------------------------------------------- cameras
  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const orbit = (tx, ty, d, yaw, pitch, fov = 40) => { const tg = g(tx, ty, 0); return { pos: tg.clone().add(V(d * Math.sin(yaw) * Math.cos(pitch), d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch))), target: tg, fov }; };
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(0.7, 1.55, 10.6, 0.3, 0.13), orbit(0.7, 1.5, 10.1, 0.28, 0.13), ee);   // = chosen frame-0 candidate
      case 'cafe_react': return mixC({ pos: V(0.56, 1.66, 1.34), target: V(0.22, 1.5, -0.3), fov: 50 }, { pos: V(0.57, 1.64, 1.24), target: V(0.23, 1.49, -0.3), fov: 50 }, ee);
      case 'cafe_trap': return mixC({ pos: V(0.68, 0.9, 1.08), target: V(0.44, 0.63, -0.19), fov: 44 }, { pos: V(0.64, 0.85, 0.94), target: V(0.44, 0.61, -0.19), fov: 44 }, ee);   // cut under the sink
      case 'giant_pour': return mixC(mixC(orbit(-0.4, 3.0, 10.5, 0.3, 0.1), orbit(0.4, 2.2, 10.0, 0.3, 0.12), seg(t, sh.t0, C.old3 + 0.2)), orbit(0.35, 1.9, 9.0, 0.3, 0.13), seg(t, C.stops4, sh.t1));
      case 'giant_gas': return mixC(orbit(2.2, 1.7, 11.0, 0.28, 0.1), orbit(1.5, 2.0, 7.6, 0.3, 0.12), seg(t, C.but5 - 0.3, C.past5 + 0.4));
      case 'giant_seal': return mixC(orbit(0.3, 1.85, 9.4, 0.16, 0.1), orbit(0.3, 1.8, 8.8, 0.12, 0.08), ee);
      case 'giant_dry': return mixC(orbit(-0.2, 2.3, 12.0, 0.3, 0.1), orbit(-0.3, 2.35, 12.4, 0.3, 0.1), ee);
      case 'giant_refill': return mixC(orbit(-0.3, 2.35, 12.4, 0.3, 0.1), orbit(0.1, 1.9, 9.6, 0.3, 0.12), seg(t, R_FULL - 0.3, sh.t1));
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      bendTag: W('cafe_trap', C.bend2 - 0.25), oldTag: W('giant_pour', C.old3 - 0.15, T_CLEAR + 0.2), fullTag: W('giant_pour', C.full4 - 0.15),
      gasTag: W('giant_gas', C.gas5 - 0.05, C.past5 - 0.15), blockTag: W('giant_gas', C.past5 - 0.1), sealTag: W('giant_seal', C.seal6 - 0.1),
      depth: W('giant_seal', C.seal6 + 0.1), unusedTag: W('giant_dry', C.unused7 - 0.1, T_BREAK - 0.1), smellTag: W('giant_dry', C.smell7 - 0.15),
      againTag: W('giant_refill', R_OFF + 0.3), brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  const events = { P_ON, P_HIT, P_OFF, T_CLEAR, D0, T_BREAK, R_ON, R_HIT, R_FULL, R_OFF, arrivals: [] };
  return { shotAt, water, gas, sink, person, camera, overlay, cues: C, events, S_REST };
}
