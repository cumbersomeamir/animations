// english-35 props: the giant hook-and-loop cut-away (side view of two tapes; the interface runs along x): the hook tape at the bottom with
// columns of stiff J-shaped hooks (3 across the width, alternating direction), the loop tape on top with soft U-shaped loops (each loop's
// plane is across the hook's plane, so a hook's crook threads through it), and the small two-strip strap used in the café.
//
// Every frame is a pure function of a state object: the loop tape's lift, sideways shift and peel front; each hook's opening s (0 = J,
// 1 = bent open) comes from the pull on its loop; past s = 1 the loop slips off the tip and springs back with the tape (release times are
// solved analytically, so audio ticks can be locked to them). Hook shapes are cached for 51 opening steps.
// Mechanism: see web/choreo.js and docs/SOURCES.md. Hook size, spacing and count are illustrative (real tape: hundreds per square inch).
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';
import { rng } from './anim.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };

export const HL = {
  rows: [0.5, -0.5], pitch: 0.8, n: 21, D: 2.2, tapeH: 0.3, loopH: 0.26, G: 1.08,   // G: loop tape underside when pressed together
  stem: 0.66, r0: 0.17, tube: 0.045, loopR: 0.032, loopLen: 0.5, legZ: 0.19, zFront: 0.78, zBack: -1.1, peelR: 1.0, peelMax: 0.62, seg: 0.2,
};
HL.x0 = -HL.pitch * (HL.n - 1) / 2;
HL.Larc = HL.r0 * (Math.PI + 1.05);
const NQ = 50;

/** hook centre-line for opening s (hook-local: base at origin, crook toward +x, in the x-y plane) */
export function hookShape(s) {
  const aEnd = -1.05 + s * 2.45, r = HL.Larc / (Math.PI - aEnd), st = HL.stem, pts = [];
  for (let k = 0; k <= 5; k++) { const u = k / 5; pts.push(V(0.025 * Math.sin(Math.PI * u), st * u, 0)); }
  for (let k = 1; k <= 14; k++) { const a = Math.PI + (aEnd - Math.PI) * k / 14; pts.push(V(r + r * Math.cos(a), st + r * Math.sin(a), 0)); }
  // where a caught loop's bottom rests: the crook's inside top, sliding to the tip as the hook opens
  const ab = Math.PI / 2 + (aEnd - Math.PI / 2) * sm(0.5, 1, s), ri = r - HL.tube - HL.loopR;
  return { pts, contact: V(r + ri * Math.cos(ab), st + ri * Math.sin(ab), 0), tip: pts[pts.length - 1] };
}

/** loop tape centre path: tape coordinate u → bottom-surface point, angle (peel bends it up past the front) */
export function tapeAt(u, st) {
  const lift = st.lift || 0, dx = st.shift || 0, uf = (st.front ?? 99) - dx, R = HL.peelR, A = HL.peelMax;
  if (u <= uf) return { p: V(u + dx, HL.G + lift, 0), a: 0 };
  const w = u - uf, ox = uf + dx, oy = HL.G + lift;
  if (w <= R * A) { const a = w / R; return { p: V(ox + R * Math.sin(a), oy + R * (1 - Math.cos(a)), 0), a }; }
  const ex = ox + R * Math.sin(A), ey = oy + R * (1 - Math.cos(A)), rest = w - R * A;
  return { p: V(ex + rest * Math.cos(A), ey + rest * Math.sin(A), 0), a: A };
}

export function buildGiantFastener(scene, origin) {
  const g = new THREE.Group(); g.position.set(...origin); scene.add(g);
  const W = HL.n * HL.pitch + 6;
  // hook tape (woven base, a few weave ridges on top)
  // cut-away: both tapes end just in front of the front row (lime cut edges, which cast but never receive shadows)
  const zc = (HL.zFront + HL.zBack) / 2, dz = HL.zFront - HL.zBack, edgeM = flat(PAL.lime, { emissive: new THREE.Color(PAL.lime), emissiveIntensity: 0.25 });
  const base = shadow(new THREE.Mesh(new THREE.BoxGeometry(W, HL.tapeH, dz), flat('#39424D'))); base.position.set(0, -HL.tapeH / 2, zc); g.add(base);
  const bEdge = shadow(new THREE.Mesh(new THREE.BoxGeometry(W, 0.05, 0.05), edgeM), true, false); bEdge.position.set(0, -0.02, HL.zFront); g.add(bEdge);
  const ridgeM = flat('#444E5A');
  for (let k = 0; k < 4; k++) { const r = shadow(new THREE.Mesh(new THREE.BoxGeometry(W, 0.03, 0.12), ridgeM), false, true); r.position.set(0, 0.012, HL.zFront - 0.25 - k * 0.48); g.add(r); }
  // hooks: cached geometries per opening step; one material per hook (load glow)
  const hookGeo = [];
  for (let q = 0; q <= NQ; q++) hookGeo.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hookShape(q / NQ).pts), 30, HL.tube, 5, false));
  const footGeo = new THREE.CylinderGeometry(0.075, 0.09, 0.06, 6);
  const hooks = [];
  HL.rows.forEach((z, j) => {
    for (let i = 0; i < HL.n; i++) {
      const x = HL.x0 + i * HL.pitch, dir = (i + j) % 2 ? -1 : 1;
      const mat = flat('#DCE3EA', { roughness: 0.55, emissive: new THREE.Color(PAL.lime), emissiveIntensity: 0 });
      const holder = new THREE.Group(); holder.position.set(x, 0, z); g.add(holder);
      const m = shadow(new THREE.Mesh(hookGeo[0], mat)); m.scale.x = dir; holder.add(m);
      const foot = shadow(new THREE.Mesh(footGeo, mat), false, true); foot.position.y = 0.03; holder.add(foot);
      hooks.push({ i, j, x, z, dir, holder, m, mat, foot });
    }
  });
  // loop tape: a chain of short slabs (so it can peel); loops hang from it
  const tapeM = flat('#2A5F7C'), tapeGeo = new THREE.BoxGeometry(HL.seg * 1.06, HL.loopH, dz), tEdgeGeo = new THREE.BoxGeometry(HL.seg * 1.06, 0.05, 0.05);
  const nSeg = Math.ceil(W / HL.seg), tape = [];
  for (let k = 0; k < nSeg; k++) { const m = new THREE.Group(), slab = shadow(new THREE.Mesh(tapeGeo, tapeM)), e = shadow(new THREE.Mesh(tEdgeGeo, edgeM), true, false);
    slab.position.z = zc; e.position.set(0, -HL.loopH / 2 + 0.02, HL.zFront); m.add(slab, e); g.add(m); tape.push({ m, u: -W / 2 + (k + 0.5) * HL.seg }); }
  const R = rng(35), loops = hooks.map(h => {
    const mat = flat('#4FB2EA', { roughness: 0.8, transparent: true, opacity: 1 });
    const m = shadow(new THREE.Mesh(new THREE.BufferGeometry(), mat), true, false); g.add(m);
    return { h, u: h.x + h.dir * HL.r0, mat, m, len: HL.loopLen * (0.9 + 0.2 * R()), wob: R() * 6.28 };
  });
  // pull arrows (shear: loop tape → +x, hook tape → −x; close-up: up on one loop)
  const mkArrow = (color) => {
    const a = new THREE.Group(), mat = flat(color, { emissive: new THREE.Color(color), emissiveIntensity: 0.35 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 7), mat), head = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.32, 7), mat);
    a.add(shaft, head); g.add(a); a.visible = false;
    a.userData.set = (from, dirV, len) => {
      const d = dirV.clone().normalize(); a.visible = len > 0.03; if (!a.visible) return;
      a.position.copy(from); a.quaternion.setFromUnitVectors(V(0, 1, 0), d);
      shaft.scale.y = Math.max(0.01, len - 0.32); shaft.position.y = (len - 0.32) / 2; head.position.y = len - 0.16;
    };
    return a;
  };
  const arrowTop = mkArrow(PAL.lime), arrowBot = mkArrow('#F8FAF3'), arrowUp = mkArrow(PAL.lime);

  const tmpA = V(0, 0, 0), up = V(0, 1, 0);
  function loopCurve(L, A1, A2, n, B) {
    const d = A1.clone().add(A2).multiplyScalar(0.5).sub(B), dl = d.length(); d.normalize();
    const z0 = L.h.z, lz = HL.legZ;
    const pts = [A1.clone(), A1.clone().addScaledVector(n, 0.08), B.clone().addScaledVector(d, Math.min(0.22, dl * 0.5)).setZ(z0 - lz * 0.95),
      B.clone().addScaledVector(d, 0.045).setZ(z0 - lz * 0.55), B.clone().setZ(z0), B.clone().addScaledVector(d, 0.045).setZ(z0 + lz * 0.55),
      B.clone().addScaledVector(d, Math.min(0.22, dl * 0.5)).setZ(z0 + lz * 0.95), A2.clone().addScaledVector(n, 0.08), A2.clone()];
    L.m.geometry.dispose();
    L.m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, HL.loopR, 5, false);
  }

  /** state: { lift, shift, front, tilt, sAll, glowAll, caught(L)→0..1, focus (hook index), focusPull, dimOthers, arrows{top,bot,up} } */
  function set(st) {
    const tf = u => tapeAt(u, st);
    for (const T of tape) { const { p, a } = tf(T.u); T.m.position.set(p.x - Math.sin(a) * HL.loopH / 2, p.y + Math.cos(a) * HL.loopH / 2, 0); T.m.rotation.z = a; T.m.visible = st.tape !== false; }
    for (const L of loops) {
      const h = L.h, ls = st.loop ? st.loop(L) : { mode: 'caught', s: 0 };
      // hook pose
      const s = cl(ls.s || 0), q = Math.round(s * NQ);
      h.m.geometry = hookGeo[q]; h.holder.rotation.z = -(st.tilt || 0) * (ls.tiltK ?? 1);
      const glow = ls.glow ?? 0, dim = st.dimOthers && !ls.focus ? st.dimOthers : 0;
      h.mat.emissiveIntensity = 0.75 * glow; h.mat.color.set('#DCE3EA').lerp(new THREE.Color(PAL.lime), 0.75 * glow).lerp(new THREE.Color('#2A3038'), dim);
      // loop
      const { p, a } = tf(L.u); const n = V(Math.sin(a), -Math.cos(a), 0);   // tape normal toward the hooks
      const A1 = p.clone().setZ(h.z - HL.legZ), A2 = p.clone().setZ(h.z + HL.legZ);
      if (ls.top) { A1.copy(ls.top).setZ(h.z - HL.legZ * 0.6); A2.copy(ls.top).setZ(h.z + HL.legZ * 0.6); n.set(0, -1, 0); }
      let B;
      const sh = hookShape(s), cw = sh.contact.clone(); cw.x *= h.dir;
      cw.applyAxisAngle(V(0, 0, 1), h.holder.rotation.z).add(V(h.x, 0, h.z));
      const free = p.clone().addScaledVector(n, L.len); if (ls.top) free.copy(ls.top).add(V(0, -L.len, 0));
      free.x += 0.04 * Math.sin(L.wob);
      if (ls.mode === 'free') B = free;
      else if (ls.mode === 'catching') B = free.clone().lerp(cw, ls.k);
      else if (ls.mode === 'released') { const tp = sh.tip.clone(); tp.x *= h.dir; tp.applyAxisAngle(V(0, 0, 1), h.holder.rotation.z).add(V(h.x, 0, h.z)); B = tp.lerp(free, ls.k); B.y += 0.08 * Math.sin(9 * ls.k) * (1 - ls.k); }
      else B = cw;
      B.setZ(h.z);
      loopCurve(L, A1, A2, n, B);
      L.mat.opacity = 1 - 0.85 * dim; L.m.visible = ls.mode !== 'hidden';
      L.mat.color.set(glow > 0.02 ? new THREE.Color('#4FB2EA').lerp(new THREE.Color('#A8E2FF'), 0.6 * glow) : '#4FB2EA');
    }
    const A = st.arrows || {};
    arrowTop.userData.set(V(A.topX ?? -0.7, HL.G + HL.loopH + 0.45, 0.3), V(1, 0, 0), A.top || 0);
    arrowBot.userData.set(V(A.botX ?? 0.7, -HL.tapeH - 0.35, HL.zFront), V(-1, 0, 0), A.bot || 0);
    if (A.upFrom) arrowUp.userData.set(A.upFrom, V(0, 1, 0), A.up || 0); else arrowUp.visible = false;
  }
  return { group: g, set, hooks, loops, tape };
}

/** café prop: a short two-strip strap (hook strip dark, loop strip teal), 0.3 m long each, overlapping 0.12 m */
export function buildStrap(scene) {
  const g = new THREE.Group(); scene.add(g);
  const lower = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.008, 0.05), flat('#39424D'))); lower.position.set(-0.09, 0, 0); g.add(lower);
  const N = 15, segL = 0.3 / N, segs = [], mat = flat('#2F7A96');
  for (let k = 0; k < N; k++) { const m = shadow(new THREE.Mesh(new THREE.BoxGeometry(segL * 1.08, 0.008, 0.05), mat)); g.add(m); segs.push(m); }
  const stripe = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.0085, 0.052), flat(PAL.lime)), false, false); g.add(stripe);
  /** peel: 0 = flat on the lower strip; 1 = the free end lifted to 'hand' (group-local), front moved to the strip's left end */
  function set({ peel = 0, tug = 0, shake = 0 }) {
    const x0 = -0.06, front = 0.06 - 0.12 * peel;   // overlap spans x −0.06…0.06; the free part continues to x 0.24
    lower.position.x = -0.09 - 0.008 * tug + shake;
    const hx = 0.24 + 0.008 * tug - 0.2 * peel, hy = 0.008 + 0.19 * Math.sin(peel * Math.PI * 0.5);
    const pts = [];
    for (let k = 0; k <= N; k++) {
      const s = x0 + k * segL;
      if (s <= front) pts.push(V(s + shake * 0.5 + 0.008 * tug * (s > 0 ? 1 : 0), 0.008, 0));
      else { const w = (s - front) / (0.24 - front + 1e-6), c = V(front + 0.06, 0.008, 0), a = V(front, 0.008, 0), b = V(hx, hy, 0);
        pts.push(a.clone().multiplyScalar((1 - w) * (1 - w)).addScaledVector(c, 2 * w * (1 - w)).addScaledVector(b, w * w)); }
    }
    for (let k = 0; k < N; k++) { const a = pts[k], b = pts[k + 1]; segs[k].position.copy(a).lerp(b, 0.5); segs[k].rotation.z = Math.atan2(b.y - a.y, b.x - a.x); segs[k].scale.x = Math.max(0.3, a.distanceTo(b) / segL); }
    stripe.position.copy(pts[N]).add(V(-0.01, 0.0005, 0)); stripe.rotation.z = segs[N - 1].rotation.z;
    return { handR: pts[N].clone(), handL: V(-0.235 - 0.008 * tug + shake, 0.004, 0) };
  }
  return { group: g, set };
}
