// Shots, acting, the café wall switch and the giant cut-away rocker switch for "Why won't it stay halfway?" (Recall, english-38).
// Everything is a pure function of t.
//
// Mechanism (see docs/SOURCES.md): a spring-loaded plunger hangs from the rocker and presses on a rocking contact bar pivoted on a fulcrum.
// Pushing the rocker slides the plunger tip toward the fulcrum and squeezes the spring; once the tip passes the middle, the spring flips
// the bar over and the contacts close (or open) fast, whatever the finger's speed. Released before the middle, it falls back. The rocker
// and bar angles, the sizes and the spark's length are illustrative (a real switch moves a few degrees and a break spark lasts milliseconds).
import * as THREE from 'three';
import { E, key, seg, pulse, win, clamp, wobble } from './anim.js';
import { SW, plungerL, springLen } from './switch.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const PX = [30, 0, 0];
const TM = SW.thMax;

export function makeChoreo(tl) {
  const C = tl.cues;
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0), lt: t - x.t0 }; };
  const SH = id => tl.shots.find(q => q.id === id);
  const blinks = [2.4, 5.4, 27.9, 29.4];

  // ---------------------------------------------------------------- key times
  const T_HOOK = 1.62;                                  // the hook's slow press passes the middle → snap (ON)
  const T_CAFE = C.jumps2 - 0.06;                       // café switch snaps (click, lamp on)
  const P0 = C.press4 + 0.2, P1 = SH('giant_snap').t0 + 0.25;   // slow press toward the middle
  const T_ON = C.snaps5 - 0.04;                         // passes the middle → snap ON
  const R0 = SH('giant_tip').t0 + 0.15, R1 = C.tipping6 - 0.05, T_LET = C.rest6 - 0.12;   // press back to the middle, hold, let go
  const T_OFF = C.spark7 - 0.25;                        // firm press: passes the middle → snap OFF (break spark)
  const SNAP = 0.07;                                    // snap duration (drawn; real switches are faster)

  // rocker angle th (CCW +): OFF = -TM (left side raised), ON = +TM (right side raised). Pressing the raised side swings it toward 0.
  function rocker(t, id) {
    if (id === 'hook_giant') return t < T_HOOK ? key(t, [[0, -0.085], [T_HOOK, 0, E.in]]) : TM * E.out3(clamp((t - T_HOOK) / SNAP)) + wobble(t, T_HOOK + SNAP, 0.015, 9, 14);
    if (id === 'giant_parts') return -TM;
    if (id === 'giant_press' || (id === 'giant_snap' && t < T_ON)) return key(t, [[P0, -TM], [P1, -0.03, E.io], [T_ON, 0, E.in]]);
    if (id === 'giant_snap') return TM * E.out3(clamp((t - T_ON) / SNAP)) + wobble(t, T_ON + SNAP, 0.015, 9, 14);
    if (id === 'giant_tip') {
      if (t < T_LET) return key(t, [[R0, TM], [R1, 0.035, E.io], [T_LET, 0.03, E.lin]]) + 0.006 * Math.sin(2 * Math.PI * 3.1 * (t - R1)) * win(t, R1, T_LET, 0.1, 0.05);
      return 0.03 + (TM - 0.03) * E.out3(clamp((t - T_LET) / 0.1)) + wobble(t, T_LET + 0.1, 0.012, 9, 14);
    }
    if (id === 'giant_off') {
      if (t < T_OFF) return key(t, [[SH(id).t0, TM], [T_OFF - 0.18, TM], [T_OFF, 0, E.in]]);
      return -TM * E.out3(clamp((t - T_OFF) / SNAP)) - wobble(t, T_OFF + SNAP, 0.015, 9, 14);
    }
    return -TM;
  }
  // bar angle ph: tipped toward the side the plunger tip is on; it flips as the tip passes the middle (with a tiny contact bounce on make)
  function bar(th, t, tOn) {
    const s = clamp(th / 0.012, -1, 1);                    // flips within ~1 frame of the tip crossing the fulcrum
    let ph = -SW.ph0 * s;
    if (tOn != null && th > 0) ph += -Math.abs(wobble(t, tOn + 0.03, 0.03, 18, 30));   // bounce lifts the contact slightly (drawn)
    return ph;
  }

  function mech(t, id) {
    const th = rocker(t, id);
    const tOn = id === 'hook_giant' ? T_HOOK : id === 'giant_snap' ? T_ON : null;
    const ph = id === 'giant_snap' || id === 'hook_giant' || id === 'giant_tip' || id === 'giant_off' ? bar(th, t, tOn) : bar(th, t, null);
    const st = { th, ph, fingerSide: -1, fingerOn: 0, fingerLift: 0, midA: 0, tipHi: 0, barHi: 0, springHi: 0, sparkA: 0, sparkK: t, lamp: th > 0.006 ? 1 : 0 };
    const L = plungerL(th, ph), sl = springLen(L), sl0 = springLen(plungerL(-TM, SW.ph0)), sl1 = springLen(plungerL(0, SW.ph0));
    const squeeze = clamp((sl0 - sl) / (sl0 - sl1));
    const lag = (tt) => { const d = rocker(Math.max(SH(id).t0, tt - 0.06), id); return d; };
    if (id === 'hook_giant') {
      st.fingerOn = 0;
      st.midA = 1; st.tipHi = 0.8 * (1 - seg(t, T_HOOK, T_HOOK + 0.3)); st.springHi = 0.9 * squeeze;
      st.sparkA = pulse(t, T_HOOK + 0.02, T_HOOK + 0.13) * 0.7;
    }
    if (id === 'giant_parts') {
      st.springHi = pulse(t, C.spring3 - 0.15, C.spring3 + 1.1); st.tipHi = pulse(t, C.presses3 - 0.1, C.down3 + 0.8);
      st.barHi = pulse(t, C.rocking3 - 0.15, C.bar3 + 0.8);
    }
    if (id === 'giant_press' || (id === 'giant_snap')) {
      const tIn = SH('giant_press').t0;
      st.fingerOn = 1; st.fingerTh = lag(t);
      st.fingerLift = id === 'giant_press' ? 1 - seg(t, tIn, P0 - 0.05, E.out) : 0.3 * seg(t, T_ON + 0.04, T_ON + 0.4, E.out) + 0.9 * seg(t, C.contacts5 - 0.2, C.contacts5 + 0.3, E.io);
      st.midA = Math.max(win(t, C.middle4 - 0.15, T_ON + 0.6, 0.25, 0.3), 0);
      st.tipHi = id === 'giant_press' ? win(t, C.spring4 - 0.1, SH(id).t1 + 1, 0.2, 0.1) : 1 - seg(t, T_ON, T_ON + 0.4);
      st.springHi = id === 'giant_press' ? squeeze * seg(t, C.squeezes4 - 0.4, C.squeezes4) : squeeze;
      if (id === 'giant_snap') { st.sparkA = 0.7 * pulse(t, T_ON + 0.02, T_ON + 0.12); st.barHi = pulse(t, T_ON, T_ON + 0.5); }
    }
    if (id === 'giant_tip') {
      st.fingerSide = 1; st.fingerOn = 1; st.fingerTh = t < T_LET ? th : 0.03;
      st.fingerLift = 1 - seg(t, SH(id).t0, R0, E.out) + seg(t, T_LET, T_LET + 0.35, E.out) * 0.8;
      st.midA = win(t, R0, SH(id).t1, 0.3, 0.2); st.tipHi = win(t, C.tipping6 - 0.25, T_LET + 0.3, 0.2, 0.2); st.springHi = squeeze;
    }
    if (id === 'giant_off') {
      st.fingerSide = 1; st.fingerOn = 1; st.fingerTh = lag(t);
      st.fingerLift = 0.8 * (1 - seg(t, SH(id).t0 + 0.1, T_OFF - 0.2, E.io)) + 0.35 * seg(t, T_OFF + 0.05, T_OFF + 0.4, E.out);
      st.springHi = squeeze; st.sparkA = t >= T_OFF ? Math.min(1, Math.exp(-(t - T_OFF - 0.03) / 0.09)) * clamp((t - T_OFF) / 0.02) * (1 - seg(t, T_OFF + 0.3, T_OFF + 0.4, E.lin)) : 0;
    }
    return st;
  }

  // ---------------------------------------------------------------- café wall switch + lamp
  const cafeSwitch = t => ({ tilt: t < T_CAFE ? key(t, [[2.15, 0.16], [2.4, 0.15], [T_CAFE, 0.02, E.in]]) : -0.16 * E.out3(clamp((t - T_CAFE) / 0.06)), lamp: t >= T_CAFE + 0.02 ? 1 : 0 });

  // ---------------------------------------------------------------- performer
  const CAFE_P = [1.96, 0, -1.2];
  function person(t, shot) {
    const q = { yaw: 0, legs: [0, 0] };
    let bl = 0; for (const x of blinks) bl = Math.max(bl, pulse(t, x, x + 0.14));
    q.blink = bl; q.pole = [[-0.8, -0.4, -0.5], [0.8, -0.5, -0.4]];
    const local = (p, yaw, x, y, z) => V(p[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1] + y, p[2] - x * Math.sin(yaw) + z * Math.cos(yaw));
    if (shot === 'cafe_react') {
      // slowly, carefully presses the wall switch (concentrating), it snaps with a click and the lamp comes on; surprise, then to us
      const sw = cafeSwitch(t), care = key(t, [[2.15, 0.6], [2.5, 1], [T_CAFE, 1], [T_CAFE + 0.15, 0, E.out]]);
      const wow = key(t, [[T_CAFE, 0], [T_CAFE + 0.25, 1, E.out], [C.click2 + 0.6, 0.85], [6, 0.7]]);
      const toUs = key(t, [[C.click2 + 0.1, 0], [C.click2 + 0.6, 1, E.io]]);
      q.pos = CAFE_P; q.yaw = 0.55 - 0.05 * toUs; q.twist = -0.1 + 0.08 * toUs;
      q.lean = 0.04 - 0.03 * pulse(t, T_CAFE, T_CAFE + 0.5); q.tilt = 0;
      q.headYaw = 0.95 * (1 - toUs) + 0.27 * toUs + 0.12 * key(t, [[T_CAFE + 0.05, 0], [T_CAFE + 0.3, 1], [C.click2 + 0.1, 1], [C.click2 + 0.5, 0]]);
      q.headPitch = 0.12 * (1 - toUs) - 0.12 * pulse(t, T_CAFE + 0.05, C.click2 + 0.3); q.headRoll = 0.04 * (1 - toUs);
      q.look = [0.7 * (1 - toUs) + 0.1 * toUs, -0.35 * (1 - toUs) + 0.6 * pulse(t, T_CAFE + 0.05, C.click2 + 0.3)];
      q.browL = 0.15 + 0.25 * care + 0.7 * wow; q.browR = 0.1 + 0.2 * care + 0.7 * wow; q.browAngle = -0.15 * care - 0.25 * wow + 0.1;
      q.smile = 0.1 + 0.15 * (1 - care) + 0.55 * wow * toUs; q.open = 0.45 * pulse(t, T_CAFE + 0.05, T_CAFE + 0.6) + 0.1 * wow; q.frown = 0; q.squint = 0.35 * care;
      // the wall-side hand presses the switch (fingertip at the rocker's top), the other rests
      const press = V(2.3 - 0.01, 1.22 + 0.03, -1.6 + 0.045 + 0.012 * sw.tilt);
      const away = key(t, [[C.click2 + 0.2, 0], [C.click2 + 0.75, 1, E.io]]);
      q.handR = press.clone().lerp(local(CAFE_P, q.yaw, 0.27, 0.86, 0.04), away);
      q.handL = local(CAFE_P, q.yaw, -0.27, 0.86, 0.04).lerp(local(CAFE_P, q.yaw, -0.3, 1.0, 0.25), 0.6 * wow * toUs);
      q.pole = [[-0.8, -0.4, -0.5], [0.9, -0.6, 0.2]];
      return q;
    }
    // CTA behind the counter (as E35–E37)
    q.pos = ROOT; q.twist = 0; q.lean = 0.04; q.tilt = key(t, [[0, 0], [26.45, 0.02], [30, 0.03]]);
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
    const CLOSE = orbit(0.05, 0.98, -0.2, 3.9, -0.3, 0.1), MID = orbit(0.05, 0.8, -0.2, 4.8, -0.3, 0.1), WIDE = orbit(0.05, 0.3, -0.2, 7.2, -0.32, 0.1);
    switch (sh.id) {
      case 'hook_giant': return mixC(orbit(0.0, 0.9, -0.2, 3.3, -0.3, 0.1), orbit(0.0, 0.9, -0.2, 3.15, -0.29, 0.1), ee);
      case 'cafe_react': return mixC({ pos: V(3.3, 1.52, 0.45), target: V(2.07, 1.45, -1.4), fov: 42 }, { pos: V(3.16, 1.5, 0.2), target: V(2.08, 1.45, -1.4), fov: 42 }, ee);
      case 'giant_parts': return mixC(WIDE, MID, seg(t, sh.t0, C.rocking3 + 0.2));
      case 'giant_press': return mixC(MID, CLOSE, seg(t, sh.t0, C.tilts4 + 0.3));
      case 'giant_snap': return mixC(CLOSE, WIDE, seg(t, C.contacts5 - 0.3, C.light5 + 0.1));
      case 'giant_tip': return mixC(MID, CLOSE, seg(t, sh.t0, C.tipping6 - 0.1));
      case 'giant_off': return mixC(CLOSE, orbit(0.2, 0.9, -0.2, 3.8, -0.3, 0.1), seg(t, sh.t0, T_OFF - 0.2));
      case 'cafe_cta': return { pos: V(0.0, 1.72, 2.4).lerp(V(0.02, 1.82, 2.8), ee), target: V(-0.02, 1.36, -0.35).lerp(V(0.0, 1.4, -0.42), ee), fov: 46 };
      default: return { pos: V(0, 1.5, 1.5), target: V(0, 1.2, 0), fov: 35 };
    }
  }

  function overlay(t, shot) {
    const W = (id, t0, t1) => (shot === id ? win(t, t0, t1 ?? SH(id).t1, 0.2, 0.05) : 0);
    return {
      springTag: W('giant_parts', C.spring3 - 0.1, C.rocking3 - 0.1), barTag: W('giant_parts', C.rocking3 - 0.1), pivotTag: W('giant_parts', C.bar3 - 0.1),
      squeezeTag: W('giant_press', C.squeezes4 - 0.1), middleTag: W('giant_press', C.middle4 - 0.15),
      snapTag: W('giant_snap', T_ON + 0.02, C.contacts5 - 0.25), touchTag: W('giant_snap', C.contacts5 - 0.05, C.light5 - 0.1), lightTag: W('giant_snap', C.light5 - 0.05),
      tipTag: W('giant_tip', C.tipping6 - 0.1, T_LET + 0.05), backTag: W('giant_tip', T_LET + 0.05),
      sparkTag: W('giant_off', T_OFF + 0.02, C.contacts7 - 0.1), lastTag: W('giant_off', C.contacts7 - 0.1),
      brand: seg(t, C.cta + 0.25, C.cta + 0.7, E.io),
    };
  }

  const events = { T_HOOK, T_CAFE, P0, P1, T_ON, R0, R1, T_LET, T_OFF, SNAP };
  return { shotAt, mech, cafeSwitch, person, camera, overlay, cues: C, events };
}
