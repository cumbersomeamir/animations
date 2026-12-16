// Shots, acting, the café door and the giant cut-away door closer for "Why does it slow at the end?" (Recall, english-40).
// Everything is a pure function of t.
//
// Mechanism (see docs/SOURCES.md): opening the door turns the pinion, the rack piston squeezes the spring and oil crosses the piston
// freely through a one-way (check) valve. Let go: the spring pushes the piston back, the check valve shuts, and the oil in front of the
// piston must leave through ports in the cylinder wall, past needle valves, back behind the piston. In the last few degrees the piston
// covers the main (sweep) port, so the oil can only leave through the second (latch) valve, here set tighter: the door eases in.
// Closing is integrated from that model: d(xl)/dt = -K * (A_latch + A_sweep * open(xl)) * sqrt(spring force(xl)).
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp } from './anim.js';
import { CL, sweepOpen, thetaOfXl, xlOf } from './closer.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
const CAFE_P = [1.62, 0, -1.2];
const DEG = Math.PI / 180, OPEN = 85 * DEG;

/** closing run from door angle th0 at time t0, with latch:sweep valve areas 1:r, scaled so that the sweep port is half covered at
 *  tCover and the door is shut at tShut. Returns theta(t) and the cumulative oil volumes through each path (for the flow dots). */
function closingRun(th0, t0, tCover, tShut) {
  const F = xl => 0.5 + (xl - CL.xl0), xC = CL.pS, x0 = xlOf(th0);
  const sim = (r, keep) => {
    const dt = 1 / 1200; let xl = x0, t = 0, vL = 0, vS = 0, tc = null; const T = keep ? [[0, xl, 0, 0]] : null;
    while (xl > CL.xl0 && t < 60) {
      const so = sweepOpen(xl), q = Math.sqrt(F(xl)), rate = (1 + r * so) * q;
      xl -= rate * dt; vL += q * dt; vS += r * so * q * dt; t += dt;
      if (tc === null && xl <= xC) tc = t;
      if (keep) T.push([t, Math.max(xl, CL.xl0), vL, vS]);
    }
    return { tc, ts: t, T };
  };
  const want = (tCover - t0) / (tShut - tCover);
  let a = 0.5, b = 40;
  for (let i = 0; i < 50; i++) { const m = Math.sqrt(a * b), s = sim(m, false); if (s.tc / (s.ts - s.tc) > want) a = m; else b = m; }
  const r = Math.sqrt(a * b), S = sim(r, true), k = (tShut - t0) / S.ts, T = S.T, n = T.length;
  const at = t => { const u = (t - t0) / k; if (u <= 0) return T[0]; if (u >= T[n - 1][0]) return T[n - 1]; const i = Math.min(n - 2, Math.floor(u * 1200)); const f = (u - T[i][0]) * 1200; return T[i].map((v, j) => v + (T[i + 1][j] - v) * f); };
  return {
    r, k,
    state(t) { const [, xl, vL, vS] = at(t); const go = t > t0 && t < tShut + 0.05; const so = sweepOpen(xl), q = Math.sqrt(F(xl));
      return { theta: thetaOfXl(xl), xl, vL, vS, rateL: go ? q / k : 0, rateS: go ? r * so * q / k : 0, closing: go }; },
  };
}

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.0, 4.0, 27.9, 29.4];

  // ---------------------------------------------------------------- key times
  const O_GO = C.door4 - 0.05, O_END = C.spring4 + 0.25;                  // giant: pushed open
  const R_GO = C.go5 + 0.08, R_COVER = C.covers6 + 0.12, R_SHUT = C.in6 + 0.12;   // giant: released, main port covered, shut
  const RUN = closingRun(OPEN, R_GO, R_COVER, R_SHUT);
  const th18 = xlOf(18 * DEG);
  // hook shot replays the same run from about 16.5 degrees (frame 0: the piston just short of the main port)
  let tH = R_GO; for (let t = R_GO; t < R_SHUT; t += 0.005) if (RUN.state(t).xl <= xlOf(16.5 * DEG)) { tH = t; break; }
  const H_OFF = tH;
  // café: already swinging at the cut (70°), fast to the latch zone, then it creeps; shut with a soft click
  const CF_GO = 1.2, CF_COVER = C.then2 + 0.05, CF_SHUT = C.inches2 + 0.45;
  const CAFE = closingRun(70 * DEG, CF_GO, CF_COVER, CF_SHUT);
  const SPIN_S = C.swing7 - 0.1, SPIN_L = C.last7 - 0.1;
  const COVER_UP = C.closer3 - 0.05;

  /** giant state: door angle, cover, flows (dot phases + visibility), needles, glows */
  function giant(t, id) {
    const s = { theta: 0, cover: 1, flowL: 0, flowS: 0, flowC: 0, uL: 0, uS: 0, uC: 0, needle: [0.58, 0.42], spin: [0, 0], ballOpen: 0, glowL: 0, glowS: 0 };
    const run = (st, tt) => {
      s.theta = st.theta; s.uL = 6 * st.vL; s.uS = 6 * st.vS;
      s.flowL = st.closing ? 1 : 0.0; s.flowS = st.closing ? 1 : 0;
      s.glowL = st.closing ? clamp(0.45 + 5 * st.rateL) : 0; s.glowS = st.closing ? clamp(7 * st.rateS) : 0;
      const fadeIn = seg(tt, R_GO - 0.05, R_GO + 0.35); s.flowL *= fadeIn; s.flowS *= fadeIn;
    };
    if (id === 'hook_giant') { const st = RUN.state(t + H_OFF); run(st, t + H_OFF); }
    if (id === 'giant_parts') s.cover = seg(t, COVER_UP, COVER_UP + 0.8, E.io);   // cover: 0 = on .. 1 = lifted away
    if (id === 'giant_open' || id === 'giant_sweep' || id === 'giant_latch') {
      if (t < R_GO) {
        s.theta = OPEN * seg(t, O_GO, O_END, E.io);
        const xl = xlOf(s.theta); s.uC = 1.2 * (xl - CL.xl0); s.flowC = win(t, O_GO, O_END + 0.15, 0.1, 0.25); s.ballOpen = seg(t, O_GO, O_GO + 0.12) * (1 - seg(t, O_END, O_END + 0.15));
      } else run(RUN.state(t), t);
    }
    if (id === 'giant_screws') {
      s.spin = [2.2 * Math.PI * seg(t, SPIN_L, SPIN_L + 0.7, E.io) - 0, 2.2 * Math.PI * seg(t, SPIN_S, SPIN_S + 0.7, E.io)];
      s.needle = [0.58 - 0.12 * Math.sin(Math.PI * seg(t, SPIN_L, SPIN_L + 0.7, E.lin)), 0.42 + 0.12 * Math.sin(Math.PI * seg(t, SPIN_S, SPIN_S + 0.7, E.lin))];
      s.glowL = 0.8 * win(t, SPIN_L - 0.1, SH(id).t1 + 1, 0.15, 0.1); s.glowS = 0.8 * win(t, SPIN_S - 0.1, SH(id).t1 + 1, 0.15, 0.1);
    }
    return s;
  }

  /** café door angle */
  const cafeDoor = (t, id) => (id === 'cafe_react' ? CAFE.state(t).theta : 0);

  // ---------------------------------------------------------------- performer
  function person(t, id) {
    const q = { yaw: 0, legs: [0, 0] };
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14));
    q.blink = bl; q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    const local = (p, yaw, x, y, z) => V(p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw));
    if (id === 'cafe_react') {
      // watches the door swing shut, leans in as it creeps, then turns to us
      const look = key(t, [[1.5, 1], [C.inches2 - 0.1, 1], [C.inches2 + 0.3, 0, E.io]]);
      const lean = key(t, [[1.5, 0], [C.creeps2 - 0.1, 0], [C.creeps2 + 0.4, 1, E.io], [C.inches2, 1], [C.inches2 + 0.35, 0.2, E.io]]);
      const wow = key(t, [[1.5, 0.1], [C.creeps2, 0.2], [C.inches2 + 0.1, 1, E.out], [4.45, 0.9]]);
      q.pos = CAFE_P; q.yaw = 0.62 + 0.5 * look; q.twist = 0.06 * look;
      q.lean = 0.03 + 0.07 * lean; q.tilt = 0;
      q.headYaw = 0.05 + 0.5 * look; q.headPitch = 0.04 + 0.08 * lean; q.headRoll = 0.03 * look + 0.04 * wow * (1 - look);
      q.look = [0.6 * look - 0.1, 0.05 - 0.1 * lean];
      q.browL = 0.3 + 0.6 * wow; q.browR = 0.3 + 0.5 * wow; q.browAngle = 0.12 - 0.3 * wow;
      q.smile = 0.25 + 0.5 * wow * (1 - look); q.open = 0.25 * pulse(t, C.inches2 + 0.15, C.inches2 + 0.8); q.frown = 0.15 * lean * look; q.squint = 0.25 * lean * look;
      q.handL = local(CAFE_P, q.yaw, -0.27, 0.86, 0.04);
      q.handR = local(CAFE_P, q.yaw, 0.27, 0.86, 0.04);
      return q;
    }
    // CTA behind the counter (as E35–E39)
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
      case 'hook_giant': return mixC(orbit(-3.4, 0.9, 0.3, 7.5, -0.65, 0.7, 40), orbit(-3.45, 0.85, 0.3, 7.1, -0.63, 0.7, 40), ee);
      case 'cafe_react': return mixC({ pos: V(4.3, 2.0, 1.6), target: V(2.1, 1.78, -1.4), fov: 48 }, { pos: V(4.2, 1.99, 1.48), target: V(2.1, 1.78, -1.4), fov: 48 }, ee);
      case 'giant_parts': return mixC(orbit(0.0, -1.4, 0, 30, -0.72, 0.42), orbit(-0.3, -0.7, 0, 21, -0.95, 0.68), seg(t, sh.t0, C.spring3 + 0.2));
      case 'giant_open': return mixC(orbit(-0.3, -0.7, 0, 21, -0.95, 0.68), orbit(-0.4, -0.8, 0, 20, -1.0, 0.7), ee);
      case 'giant_sweep': return mixC(orbit(-0.4, -0.8, 0, 20, -1.0, 0.7), orbit(-2.0, -0.5, 0.2, 13, -0.85, 0.75), seg(t, C.but5 - 0.4, C.narrow5 + 0.3));
      case 'giant_latch': return mixC(orbit(-3.8, -0.3, 0.3, 5.6, -0.6, 0.95), orbit(-2.4, -0.6, 0.2, 12, -0.8, 0.8), seg(t, C.set6 - 0.4, C.door6 + 0.3));
      case 'giant_screws': return mixC(orbit(-4.3, -0.35, 1.7, 4.8, -0.35, 0.42), orbit(-4.3, -0.35, 1.7, 4.3, -0.38, 0.4), ee);
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      springTag: W('giant_parts', C.spring3 - 0.1), pistonTag: W('giant_parts', C.piston3 - 0.1), oilTag: W('giant_parts', C.oil3 - 0.1),
      squeezeTag: W('giant_open', C.squeezes4 - 0.05),
      valvesTag: W('giant_sweep', C.narrow5 - 0.15),
      portTag: W('giant_latch', C.main6 - 0.1, C.so6 + 0.3), coveredA: shot === 'giant_latch' ? seg(t, R_COVER - 0.3, R_COVER + 0.2) : 0,
      secondTag: W('giant_latch', C.second6 - 0.1), easeTag: W('giant_latch', C.ease6 - 0.1),
      swingTag: W('giant_screws', C.swing7 - 0.1), lastTag: W('giant_screws', C.last7 - 0.1),
      pushArrow: shot === 'hook_giant' ? 1 : 0,
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  const ev = t => RUN.state(t);
  const events = { O_GO, O_END, R_GO, R_COVER, R_SHUT, H_OFF, CF_GO, CF_COVER, CF_SHUT, SPIN_S, SPIN_L, COVER_UP, r: RUN.r, rCafe: CAFE.r, th18 };
  return { shotAt, giant, cafeDoor, person, camera, overlay, cues: C, events, ev };
}
