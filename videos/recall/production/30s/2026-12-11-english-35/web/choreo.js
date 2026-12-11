// Shots, acting, the café strap and the giant hook-and-loop cut-away for "Why does this peel?" (Recall, english-35). Everything is a pure
// function of t (peel release times are solved once from the peel-front path, so every frame and every audio tick agree).
//
// Mechanism (de Mestral, US 3,009,235 (1961); Velcro US 4,271,566 (1981) and US 4,984,339 (1991); Jeffries & Lentink 2020; see docs/SOURCES.md): one tape carries many small stiff hooks,
// the other soft loops; pressed together, hooks catch loops. A hard-pulled hook deforms until the loop slides up and slips off its end.
// Pulled sideways (shear), the pull is shared by every engaged hook at once, so it holds; peeled, only the hooks at the opening edge
// carry the pull, so they let go a row at a time. Hook size, spacing and the release threshold are illustrative.
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp, wobble } from './anim.js';
import { HL, hookShape, tapeAt } from './hookloop.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
export const STRAPP = [0.0, 1.14, -0.27];   // café: the strap held in front of the chest (group origin = the strap's centre)

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.4, 5.9, 27.9, 29.4];

  // ---------------------------------------------------------------- peel fronts (world x of the line where the loop tape leaves)
  const FRONT = {
    hook_giant: t => 1.55 - 1.0 * t,                                     // frame 0 = mid-peel; the peel runs on through the hook
    giant_peel: t => key(t, [[20.05, 5.4], [C.peel7 + 0.1, 4.9], [26.45, -3.4, E.lin]]),
  };
  // a loop lets go once its hook has opened fully: find the arc length past the front (w) where that happens, per hook direction
  const dLoop = (u, w, dir, s) => {
    const st = { front: u - w }, P = tapeAt(u, st).p, c = hookShape(s).contact; c.x = u - dir * HL.r0 + dir * c.x;
    return P.distanceTo(c);
  };
  const D0 = HL.G - (HL.stem + HL.r0 - HL.tube - HL.loopR) + 0.04, DS = 0.55;
  const sOf = (u, w, dir) => { if (w <= 0) return 0; let s = 0; for (let it = 0; it < 4; it++) s = clamp((dLoop(u, w, dir, s) - D0) / DS); return s; };
  const wRel = {};
  for (const dir of [1, -1]) { let w = 0; while (w < 4 && sOf(0, w, dir) < 1) w += 0.004; wRel[dir] = w; }
  const solve = (fn, x, a, b) => { let lo = a, hi = b; if (fn(lo) < x) return lo; if (fn(hi) > x) return Infinity; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (fn(m) > x) lo = m; else hi = m; } return (lo + hi) / 2; };
  const relT = {};   // shot → loop index → release time
  for (const id of Object.keys(FRONT)) {
    const sh = SH(id); relT[id] = [];
    HL.rows.forEach((z, j) => { for (let i = 0; i < HL.n; i++) { const x = HL.x0 + i * HL.pitch, dir = (i + j) % 2 ? -1 : 1, u = x + dir * HL.r0; relT[id].push(solve(FRONT[id], u - wRel[dir], sh.t0 - 6, sh.t1)); } });
  }
  const catchT = (i, j) => solveLift(0.32) + 0.1 * ((i * 7 + j * 3) % 5) / 4;
  const releases = Object.entries(relT).flatMap(([id, a]) => a.filter(t => t >= SH(id).t0 && t < SH(id).t1).map(t => +t.toFixed(3))).sort((a, b) => a - b);

  function peelLoop(L, t, id, front) {
    const h = L.h, k = h.j * HL.n + h.i, tr = relT[id][k], w = L.u - front;
    if (t >= tr) {
      const kk = seg(t, tr, tr + 0.22, E.out), sb = Math.max(0, 1 - seg(t, tr, tr + 0.1, E.out) + wobble(t, tr + 0.1, 0.14, 6, 9));
      return { mode: 'released', k: kk, s: sb, glow: 0.6 * (1 - seg(t, tr, tr + 0.25)) };
    }
    const s = sOf(L.u, w, h.dir);
    return { mode: 'caught', s, glow: clamp(s * 1.6) };
  }

  /** giant cut-away state for a shot */
  function fastener(t, shot) {
    const st = { lift: 0, shift: 0, tilt: 0 };
    switch (shot) {
      case 'hook_giant': case 'giant_peel': {
        const f = FRONT[shot](t); st.front = f; st.loop = L => peelLoop(L, t, shot, f); st.frontX = f; break;
      }
      case 'giant_parts': {
        st.lift = key(t, [[SH('giant_parts').t0, 2.2], [SH('giant_parts').t0 + 0.9, 1.55, E.out]]) + 0.05 * Math.sin(2.2 * t);
        const hk = pulse(t, C.hooks3 - 0.1, C.hooks3 + 0.9), lk = pulse(t, C.loops3 - 0.1, C.loops3 + 0.9);
        st.loop = () => ({ mode: 'free', s: 0, glow: hk }); st.loopGlow = lk; break;
      }
      case 'giant_press': {
        const lift = key(t, [[SH('giant_press').t0, 1.55], [C.press4 - 0.05, 1.55], [C.catch4 + 0.05, 0, E.io]]); st.lift = lift;
        st.loop = L => { const tc = catchT(L.h.i, L.h.j), k = seg(t, tc, tc + 0.16, E.out);
          return k <= 0 ? { mode: 'free', s: 0 } : k < 1 ? { mode: 'catching', k, s: 0, glow: 0.6 * k } : { mode: 'caught', s: 0, glow: 0.6 * (1 - seg(t, tc + 0.16, tc + 0.9)) }; };
        break;
      }
      case 'giant_one': {
        const F = FOCUS, tRel = C.slips5 + 0.05;
        const s = t < tRel ? key(t, [[C.hook5 - 0.2, 0], [C.open5 + 0.12, 0.78, E.io], [tRel, 1, E.in]]) : Math.max(0, 1 - seg(t, tRel, tRel + 0.12, E.out) + wobble(t, tRel + 0.12, 0.16, 6, 8));
        const sPull = t < tRel ? s : 1, top = V(F.x + F.dir * HL.r0, HL.G + 0.04 + 0.62 * sPull + 2.4 * seg(t, tRel, tRel + 0.6, E.out), F.z);
        st.tape = false; st.dimOthers = 0.7 * seg(t, SH('giant_one').t0, SH('giant_one').t0 + 0.5);
        st.loop = L => (L.h === F ? (t < tRel ? { mode: 'caught', s, glow: clamp(0.25 + s), focus: true, top } : { mode: 'released', k: seg(t, tRel, tRel + 0.25, E.out), s, glow: 0.3, focus: true, top }) : { mode: 'hidden', s: 0 });
        st.arrows = { up: 0.5 * (1 - 0.5 * sPull) * win(t, C.hook5 - 0.35, tRel + 0.4, 0.2, 0.2), upFrom: top.clone().add(V(0, 0.12, 0)) };
        st.focusTop = top; break;
      }
      case 'giant_shear': {
        const d = key(t, [[SH('giant_shear').t0, 0], [C.tug6 + 0.05, 0], [C.tug6 + 0.6, 1, E.out]]) + 0.04 * Math.sin(2 * Math.PI * 9 * t) * seg(t, C.tug6 + 0.6, C.tug6 + 0.8);
        st.shift = 0.2 * d; st.tilt = 0.2 * d;
        st.loop = () => ({ mode: 'caught', s: 0.16 * d, glow: d });
        st.arrows = { top: 1.6 * d, bot: 1.6 * d }; break;
      }
      default: break;
    }
    return st;
  }
  let FOCUS = null;   // set by main.js (the front-row hook at screen centre for the close-up)
  const setFocus = h => { FOCUS = h; };
  const solveLift = lv => { let lo = C.press4 - 0.05, hi = C.catch4 + 0.05; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; const l = key(m, [[lo, 1.55], [C.press4 - 0.05, 1.55], [C.catch4 + 0.05, 0, E.io]]); if (l > lv) lo = m; else hi = m; } return (lo + hi) / 2; };

  // ---------------------------------------------------------------- café: tug the strap sideways (it holds), then peel the edge (it rips)
  function strap(t) {
    const tug = key(t, [[0, 0], [C.tug2, 0], [C.sideways2 + 0.15, 1, E.out], [C.holds2 + 0.45, 1], [C.peel2 - 0.15, 0, E.io], [30, 0]]);
    const shake = 0.0025 * Math.sin(2 * Math.PI * 17 * t) * seg(t, C.sideways2, C.sideways2 + 0.2) * (1 - seg(t, C.holds2 + 0.3, C.holds2 + 0.5));
    const peel = key(t, [[0, 0], [C.peel2 - 0.05, 0], [C.edge2 + 0.2, 0.18, E.out], [C.rips2 + 0.2, 1, E.in], [30, 1]]);
    return { tug, shake, peel };
  }
  function person(t, shot) {
    const q = { yaw: 0 }, react = shot === 'cafe_react';
    q.pos = ROOT; q.lean = react ? 0.06 : 0.04; q.twist = 0;
    q.tilt = key(t, [[0, 0], [3.0, 0], [3.3, -0.05], [4.4, -0.05], [5.3, 0.04], [26.45, 0.02], [30, 0.03]]);
    q.headPitch = react ? 0.32 : -0.02; q.headYaw = 0; q.headRoll = 0.02;
    q.look = react ? [0.0, -0.75] : [0, 0.05];
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14)); q.blink = bl;
    const effort = react ? key(t, [[2.2, 0], [C.sideways2 + 0.1, 1], [C.holds2 + 0.4, 1], [C.peel2, 0]]) : 0;
    const wow = react ? key(t, [[0, 0], [C.rips2 - 0.05, 0], [C.rips2 + 0.15, 1, E.out], [5.9, 0.7]]) : 0;
    q.squint = 0.45 * effort; q.browL = 0.5 + 0.35 * effort - 0.2 * wow; q.browR = q.browL; q.browAngle = 0.1 + 0.2 * effort - 0.2 * wow;
    q.smile = key(t, [[0, 0.35], [C.holds2, 0.5], [C.peel2, 0.4], [5.6, 0.6], [26.45, 0.7], [C.smile2, 0.95], [30, 0.9]]) * (1 - 0.5 * effort);
    q.open = 0.15 * effort + 0.45 * wow; q.frown = 0;
    q.handR = V(0.24, 0.97, -0.33); q.handL = V(-0.24, 0.97, -0.33);
    q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    return q;
  }

  // ---------------------------------------------------------------- cameras
  function camera(t) {
    const sh = shotAt(t), u = sh.u, ee = E.io(u), Gw = V(...PX), g = (x, y, z) => Gw.clone().add(V(x, y, z));
    const orbit = (tx, ty, d, yaw, pitch, fov = 40) => { const tg = g(tx, ty, 0); return { pos: tg.clone().add(V(d * Math.sin(yaw) * Math.cos(pitch), d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch))), target: tg, fov }; };
    const mixC = (A, B, k) => ({ pos: A.pos.clone().lerp(B.pos, k), target: A.target.clone().lerp(B.target, k), fov: A.fov + (B.fov - A.fov) * k });
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(1.9, 2.0, 6.2, 0.34, 0.15), orbit(1.4, 1.95, 5.9, 0.32, 0.15), ee);   // = chosen frame-0 candidate
      case 'cafe_react': return mixC({ pos: V(-0.22, 1.66, 1.26), target: V(0.0, 1.49, -0.27), fov: 50 }, { pos: V(-0.2, 1.65, 1.18), target: V(0.0, 1.48, -0.27), fov: 50 }, ee);
      case 'giant_parts': return mixC(orbit(0.2, 1.75, 9.6, 0.42, 0.16), orbit(0.2, 1.55, 8.8, 0.38, 0.15), ee);
      case 'giant_press': return mixC(orbit(0.2, 1.4, 8.6, 0.38, 0.15), orbit(0.2, 1.2, 7.6, 0.34, 0.15), ee);
      case 'giant_one': { const F = FOCUS; const fx = F ? F.x + F.dir * 0.15 : 0, fz = F ? F.z : 0.62;
        const A = orbit(fx, 1.1, 6.0, 0.34, 0.18), B = orbit(fx, 1.62, 4.3, 0.3, 0.14); A.target.z += fz; A.pos.z += fz; B.target.z += fz; B.pos.z += fz; return mixC(A, B, seg(t, sh.t0, sh.t0 + 1.4)); }
      case 'giant_shear': return mixC(orbit(0.1, 1.2, 8.6, 0.34, 0.14), orbit(0.1, 1.15, 8.1, 0.32, 0.14), ee);
      case 'giant_peel': { const f = FRONT.giant_peel(t), cx = clamp(f + 0.35, -2.6, 3.4); return orbit(cx, 1.7, 7.6, 0.32, 0.15); }
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      hooksTag: W('giant_parts', C.hooks3 - 0.05), loopsTag: W('giant_parts', C.loops3 - 0.05), caughtTag: W('giant_press', C.catch4 + 0.1),
      oneTag: W('giant_one', C.one5 - 0.1, C.bends5 - 0.15), bendTag: W('giant_one', C.bends5 - 0.05), everyTag: W('giant_shear', C.every6 - 0.05),
      frontTag: W('giant_peel', C.front7 - 0.1), brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  const catches = [...new Set(HL.rows.flatMap((z, j) => Array.from({ length: HL.n }, (_, i) => +catchT(i, j).toFixed(3))))].sort((a, b) => a - b);
  return { shotAt, fastener, strap, person, camera, overlay, setFocus, cues: C, FRONT, releases, catches, wRel };
}
