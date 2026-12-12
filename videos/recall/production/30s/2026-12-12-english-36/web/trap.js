// english-36 props: the sink drain trap (P-trap). The giant cut-away (front half removed, lime cut edges): a basin with a tap above,
// the tailpiece, the U-bend that holds water, the outlet rising to the weir, the trap arm and the drain stack (sewer below, vent above).
// Water is drawn per leg with clipping planes (left and right levels), a colour boundary along the pipe (old vs new water), a stream
// from the tap, the spill over the weir down the arm and the stack; and the café counter sink with a small chrome trap under it.
//
// Facts (IPC 2024 §1002.2–1002.4, §901.2, ch. 2 definitions; City of Phoenix Water Services Guidance Supplement 9; University of Pittsburgh
// EH&S 03-010; see docs/SOURCES.md): a trap holds a liquid seal that keeps sewer gas out; the seal is the depth between the weir (where water
// leaves) and the top of the dip; traps that rely on moving parts are prohibited; unused traps can dry out by evaporation and let sewer gas
// in; running or pouring water refills the seal. Sizes, speeds and colours are illustrative.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

// ---------------------------------------------------------------- dimensions (giant units; group origin = PX)
export const TR = { r: 0.42, th: 0.08, xL: -1, xR: 1, yB: 0.9, Rb: 1.0, yTop: 3.5, Re: 0.55, yE: 1.45, xS: 3.9, sR: 0.46, yLow: -3.6, yHigh: 6.8 };
TR.armY = TR.yE + TR.Re;              // trap-arm centreline (2.0)
TR.weir = TR.armY - TR.r;             // crown weir: the lowest point of the arm's channel = rest level (1.58)
TR.dip = TR.yB - TR.Rb + TR.r;        // top of the dip: the inner wall's lowest point (0.32)
TR.eX = TR.xR + TR.Re;                // elbow centre x (1.55)
TR.armEnd = TR.xS - TR.sR + 0.2;    // the arm's half-pipe reaches a little into the open stack (no see-through gap at the joint)
TR.basinY = TR.yTop + 0.8;            // basin rim height
TR.spout = [TR.xL, 5.2, -0.26];       // tap outlet (the stream falls from here into the drain)

// ---------------------------------------------------------------- 2D paths (xy plane): lines, arcs, polylines with arc length
const line = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { len: L, at: u => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], tan: () => [(b[0] - a[0]) / L, (b[1] - a[1]) / L] }; };
const arc = (c, R, a0, a1) => { const sg = Math.sign(a1 - a0); return { len: Math.abs(a1 - a0) * R, at: u => { const a = a0 + (a1 - a0) * u; return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]; }, tan: u => { const a = a0 + (a1 - a0) * u; return [-Math.sin(a) * sg, Math.cos(a) * sg]; } }; };
export function makePath(segs) {
  const L = segs.reduce((s, q) => s + q.len, 0);
  const at = s => { s = Math.min(Math.max(s, 0), L); for (const q of segs) { if (s <= q.len + 1e-9) { const u = q.len ? s / q.len : 0; return { p: q.at(u), t: q.tan(u) }; } s -= q.len; } const q = segs[segs.length - 1]; return { p: q.at(1), t: q.tan(1) }; };
  return { L, at, segs };
}
export const polyline = pts => makePath(pts.slice(1).map((p, i) => line(pts[i], p)));
const { r, xL, xR, yB, Rb, yTop } = TR;
// the U that holds water: inlet (down) → bend → outlet (up); the water strip runs straight up past the elbow (spill levels stay < 2.1)
export const UPATH = makePath([line([xL, yTop], [xL, yB]), arc([0, yB], Rb, Math.PI, 2 * Math.PI), line([xR, yB], [xR, 2.1])]);
export const S_BOT = (yTop - yB) + Math.PI * Rb / 2;                          // s at the bottom of the bend (left/right split)
export const sLeft = h => yTop - h;                                            // s of a level h in the inlet leg (h ≥ yB)
export const sRight = h => (yTop - yB) + Math.PI * Rb + (h - yB);              // s of a level h in the outlet leg (h ≥ yB)
const PIPE = makePath([line([xL, yTop], [xL, yB]), arc([0, yB], Rb, Math.PI, 2 * Math.PI), line([xR, yB], [xR, TR.yE]), arc([TR.eX, TR.yE], TR.Re, Math.PI, Math.PI / 2), line([TR.eX, TR.armY], [TR.armEnd, TR.armY])]);
// sewer gas: up the stack, along the arm, down the outlet to the water; past a broken seal: through the bend, up the tailpiece and out of the drain
export const GAS_MAIN = polyline([[TR.xS, -4.2], [TR.xS, 1.72], [3.42, 2.06], [1.62, 2.1], [1.1, 1.86], [1.0, 1.4], [1.0, 0.9], [0.86, 0.56], [0.55, 0.36], [0.2, 0.27], [-0.2, 0.27], [-0.55, 0.36], [-0.86, 0.56], [-1.0, 0.9], [-1.0, 3.4], [-1.05, 3.95], [-1.7, 4.12], [-3.3, 4.2]]);   // out of the drain and sideways over the rim (below the caption band)
export const GAS_VENT = polyline([[TR.xS, -4.2], [TR.xS, 7.6]]);
export const GAS_ARM_S = (() => { let s = 0; const segs = GAS_MAIN.segs; for (let i = 0; i < 4; i++) s += segs[i].len; return s; })();   // s where the gas reaches (1.1, 1.86)
export const GAS_DRAIN_S = (() => { let s = 0; const segs = GAS_MAIN.segs; for (let i = 0; i < 14; i++) s += segs[i].len; return s; })(); // s at the drain hole (-1.0, 3.4)

/** Back half of a tube of radius rad around a path (s0..s1), φ in [p0, p1] (π..2π = the back half, z ≤ 0). */
function tubeGeo(path, s0, s1, rad, nA, nS, p0 = Math.PI, p1 = 2 * Math.PI, sAttr = false) {
  const pos = [], idx = [], ss = [];
  for (let i = 0; i <= nS; i++) {
    const s = s0 + (s1 - s0) * i / nS, { p, t } = path.at(s), N = [-t[1], t[0]];
    for (let j = 0; j <= nA; j++) { const f = p0 + (p1 - p0) * j / nA; pos.push(p[0] + rad * Math.cos(f) * N[0], p[1] + rad * Math.cos(f) * N[1], rad * Math.sin(f)); ss.push(s); }
  }
  for (let i = 0; i < nS; i++) for (let j = 0; j < nA; j++) { const a = i * (nA + 1) + j, b = a + nA + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (sAttr) g.userData.s = ss;
  return g;
}
/** Flat strip in the cut plane (z = z0) between offsets o0..o1 along the path normal (s0..s1). */
function stripGeo(path, s0, s1, o0, o1, nS, z0 = 0, sAttr = false) {
  const pos = [], idx = [], ss = [];
  for (let i = 0; i <= nS; i++) {
    const s = s0 + (s1 - s0) * i / nS, { p, t } = path.at(s), N = [-t[1], t[0]];
    pos.push(p[0] + o0 * N[0], p[1] + o0 * N[1], z0, p[0] + o1 * N[0], p[1] + o1 * N[1], z0); ss.push(s, s);
  }
  for (let i = 0; i < nS; i++) { const a = 2 * i; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (sAttr) g.userData.s = ss;
  return g;
}

export const WATER = { old: new THREE.Color('#2D6F96'), fresh: new THREE.Color('#58C2F2'), surfOld: new THREE.Color('#5E97B5'), surfNew: new THREE.Color('#A9E2F7') };

// ---------------------------------------------------------------- the giant cut-away
export function buildGiantTrap(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const chrome = flat('#C3CCD2', { metalness: 0.45, roughness: 0.32 }), inner = flat('#C6CED4', { side: THREE.DoubleSide }), pvc = flat('#C9CED2', { side: THREE.DoubleSide });
  const limeEdge = flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0.35, side: THREE.DoubleSide });
  const ceramic = flat('#F2F3EF', { side: THREE.DoubleSide }), ceramicIn = flat('#E3E7E4', { side: THREE.DoubleSide });
  const addTube = (path, s0, s1, nS, mats = [chrome, inner], rad = r, p0, p1) => {
    const o = shadow(new THREE.Mesh(tubeGeo(path, s0, s1, rad + TR.th, 12, nS, p0, p1), mats[0]), true, false); G.add(o);
    const i = shadow(new THREE.Mesh(tubeGeo(path, s0, s1, rad, 12, nS, p0, p1), mats[1]), false, true); G.add(i);
  };
  const addEdges = (path, s0, s1, nS, rad = r, sides = [1, -1]) => { for (const sd of sides) { const e = new THREE.Mesh(stripGeo(path, s0, s1, sd * rad, sd * (rad + TR.th), nS, 0.001), limeEdge); e.castShadow = true; G.add(e); } };
  // the trap (tailpiece, U, outlet, elbow, arm)
  addTube(PIPE, 0, PIPE.L, 140); addEdges(PIPE, 0, PIPE.L, 140);
  // the drain stack (sewer below, vent above): open where the arm joins
  const STACK = makePath([line([TR.xS, TR.yLow], [TR.xS, TR.yHigh])]), j0 = TR.armY - r - 0.06 - TR.yLow, j1 = TR.armY + r + 0.06 - TR.yLow;
  addTube(STACK, 0, j0, 30, [pvc, inner], TR.sR); addTube(STACK, j1, STACK.L, 30, [pvc, inner], TR.sR); addTube(STACK, j0, j1, 6, [pvc, inner], TR.sR, Math.PI, 1.62 * Math.PI);
  addEdges(STACK, 0, STACK.L, 40, TR.sR, [-1]); addEdges(STACK, 0, j0, 30, TR.sR, [1]); addEdges(STACK, j1, STACK.L, 30, TR.sR, [1]);
  // basin (back half, cut at z = 0) + drain ring + counter stubs
  const prof = [[r + TR.th, yTop], [0.62, yTop + 0.05], [1.05, yTop + 0.16], [1.38, yTop + 0.42], [1.55, TR.basinY - 0.05], [1.68, TR.basinY]];
  const lathe = (pts, m) => { const o = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 24, Math.PI / 2, Math.PI), m); o.position.x = xL; G.add(o); return o; };
  shadow(lathe(prof, ceramicIn), false, true); shadow(lathe(prof.map(([x, y]) => [x + 0.1, y - 0.1]), ceramic), true, false);
  for (const sd of [1, -1]) {   // cut faces of the basin wall (lime), in the z = 0 plane
    const pos = []; prof.forEach(([x, y], i) => { if (!i) return; const [x0, y0] = prof[i - 1]; pos.push(xL + sd * x0, y0, 0.002, xL + sd * (x0 + 0.1), y0 - 0.1, 0.002, xL + sd * x, y, 0.002, xL + sd * (x0 + 0.1), y0 - 0.1, 0.002, xL + sd * (x + 0.1), y - 0.1, 0.002, xL + sd * x, y, 0.002); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); G.add(new THREE.Mesh(g, limeEdge));
  }
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.55, r + 0.06, 16, 1, Math.PI, Math.PI), flat('#4B5258', { side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(xL, yTop + 0.012, 0); ring.scale.set(1, 1, 1); G.add(ring);
  for (const sd of [-1, 1]) { const c = shadow(box(0.9, 0.14, 1.9, flat('#B98557'))); c.position.set(xL + sd * 2.12, TR.basinY - 0.07, -0.95); G.add(c); const ce = box(0.9, 0.14, 0.02, limeEdge); ce.position.set(xL + sd * 2.12, TR.basinY - 0.07, 0.0); G.add(ce); }
  // tap (behind the basin, spout over the drain) with a lime lever
  const tap = new THREE.Group(); G.add(tap);
  const yT = 5.32, zP = -1.45, zS = TR.spout[2], Rn = (zS - zP) / 2;   // post up from the counter, a half-loop neck over to the spout
  const post = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, yT - TR.basinY, 10), chrome)); post.position.set(xL, (yT + TR.basinY) / 2, zP); tap.add(post);
  const neck = shadow(new THREE.Mesh(new THREE.TorusGeometry(Rn, 0.1, 8, 18, Math.PI), chrome)); neck.rotation.y = -Math.PI / 2; neck.position.set(xL, yT, (zP + zS) / 2); tap.add(neck);
  const nose = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.16, 10), chrome)); nose.position.set(xL, yT - 0.06, zS); tap.add(nose);
  const leverG = new THREE.Group(); leverG.position.set(xL, TR.basinY + 0.62, -1.45); tap.add(leverG);
  const lever = shadow(box(0.12, 0.1, 0.62, flat(PAL.lime))); lever.position.set(0, 0.05, 0.3); leverG.add(lever);
  // ---------------- water
  const clipL = new THREE.Plane(V(0, -1, 0), TR.weir), clipR = new THREE.Plane(V(0, -1, 0), TR.weir);
  const wFace = new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.86, roughness: 0.18, depthWrite: false, side: THREE.DoubleSide });
  const wBack = new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.55, roughness: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const W = { parts: [] };
  for (const [s0, s1, plane] of [[0, S_BOT, clipL], [S_BOT, UPATH.L, clipR]]) {
    for (const [geo, mat] of [[stripGeo(UPATH, s0, s1, -r + 0.004, r - 0.004, 70, 0.006, true), wFace], [tubeGeo(UPATH, s0, s1, r - 0.01, 10, 70, Math.PI, 2 * Math.PI, true), wBack]]) {
      const m = mat.clone(); m.clippingPlanes = [plane];
      const s = geo.userData.s; geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(s.length * 3), 3));
      const mesh = new THREE.Mesh(geo, m); mesh.renderOrder = mat === wFace ? 3 : 2; G.add(mesh); W.parts.push({ mesh, s });
    }
  }
  const surfGeo = new THREE.CircleGeometry(1, 20, 0, Math.PI); surfGeo.rotateX(-Math.PI / 2);
  const mkSurf = () => { const m = new THREE.Mesh(surfGeo, new THREE.MeshStandardMaterial({ color: '#A9E2F7', transparent: true, opacity: 0.72, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 4; G.add(m); return m; };
  W.surfL = mkSurf(); W.surfR = mkSurf();
  const sealLine = () => { const m = box(1, 0.045, 0.02, flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0.6 })); m.renderOrder = 5; G.add(m); return m; };
  W.lineL = sealLine(); W.lineR = sealLine();
  const streamM = new THREE.MeshStandardMaterial({ color: WATER.fresh, transparent: true, opacity: 0.88, roughness: 0.15, depthWrite: false });
  W.stream = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 1, 10), streamM); W.stream.renderOrder = 4; G.add(W.stream);
  const sheetM = c => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.86, roughness: 0.18, depthWrite: false });
  W.armOld = box(1, 1, 1, sheetM(WATER.old)); W.armNew = box(1, 1, 1, sheetM(WATER.fresh)); W.fallOld = box(1, 1, 1, sheetM(WATER.old)); W.fallNew = box(1, 1, 1, sheetM(WATER.fresh));
  for (const m of [W.armOld, W.armNew, W.fallOld, W.fallNew]) { m.renderOrder = 3; G.add(m); }
  const tmpC = new THREE.Color();
  const colorAt = (s, sb) => { const k = Math.min(1, Math.max(0, (s - sb + 0.12) / 0.24)); return tmpC.copy(WATER.fresh).lerp(WATER.old, k); };
  // half-width of the channel's horizontal section at height h, in each leg (bend: between the walls; below the dip: one pool)
  const sectL = h => (h >= yB ? [xL, r] : h > TR.dip ? (() => { const dy = yB - h, xo = Math.sqrt(Math.max(0, (Rb + r) ** 2 - dy * dy)), xi = Math.sqrt(Math.max(0, (Rb - r) ** 2 - dy * dy)); return [-(xo + xi) / 2, (xo - xi) / 2]; })() : null);
  const setBox = (m, x0, x1, y0, y1, z0, z1) => { const on = x1 > x0 + 1e-3 && y1 > y0 + 1e-3; m.visible = on; if (!on) return; m.scale.set(x1 - x0, y1 - y0, z1 - z0); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };

  /** st: { hL, hR, sb (old/new boundary s), stream: {top, bot} | null, arm: {d, xb} (spill sheet depth, x of the old/new boundary), fall: bool, seal: 0..1, lever: 0..1 } */
  function set(st) {
    clipL.constant = st.hL; clipR.constant = st.hR;
    for (const P of W.parts) { const c = P.mesh.geometry.attributes.color; for (let i = 0; i < P.s.length; i++) { const k = colorAt(P.s[i], st.sb); c.array[3 * i] = k.r; c.array[3 * i + 1] = k.g; c.array[3 * i + 2] = k.b; } c.needsUpdate = true; }
    // free surfaces
    const place = (m, h, side) => {
      let sec = side < 0 ? sectL(h) : (() => { const q = sectL(h); return q && [-q[0], q[1]]; })();
      if (!sec) { const dy = yB - h, xo = Math.sqrt(Math.max(0, (Rb + r) ** 2 - dy * dy)); sec = side < 0 ? [0, xo] : [0, 0.001]; }
      m.position.set(sec[0], h, 0.004); m.scale.set(sec[1], 1, Math.max(0.05, Math.min(r, sec[1]))); m.visible = sec[1] > 0.01;
      const sS = side < 0 ? sLeft(Math.max(h, yB)) : sRight(Math.max(h, yB)); m.material.color.copy(WATER.surfNew).lerp(WATER.surfOld, Math.min(1, Math.max(0, (sS - st.sb + 0.12) / 0.24)));
      return sec;
    };
    const sL = place(W.surfL, st.hL, -1), sR = place(W.surfR, st.hR, 1);
    for (const [m, sec, h] of [[W.lineL, sL, st.hL], [W.lineR, sR, st.hR]]) { m.visible = (st.seal || 0) > 0.01 && sec[1] > 0.02; m.scale.x = 2 * sec[1] * Math.max(0.01, st.seal || 0); m.position.set(sec[0], h, 0.02); }
    // stream from the tap
    const s = st.stream; W.stream.visible = !!s && s.top - s.bot > 0.02;
    if (W.stream.visible) { W.stream.scale.y = s.top - s.bot; W.stream.position.set(TR.spout[0], (s.top + s.bot) / 2, TR.spout[2]); }
    // spill over the weir: a sheet along the arm, then a fall down the stack
    const a = st.arm || { d: 0, xb: 0 }, x0 = TR.eX - 0.02, x1 = Math.min(TR.armEnd, a.x1 ?? TR.armEnd), yb = TR.weir + 0.005, xb = Math.min(x1, Math.max(x0, a.xb));
    setBox(W.armNew, x0, xb, yb, yb + a.d, -0.36, 0.004); setBox(W.armOld, xb, x1, yb, yb + a.d, -0.36, 0.004);
    const f = st.fall || {}, fx0 = TR.xS - TR.sR + 0.06, fx1 = fx0 + 0.16;   // falling water in the stack: [bottom, top] per colour
    if (f.old) setBox(W.fallOld, fx0, fx1, f.old[0], f.old[1], -0.3, -0.05); else W.fallOld.visible = false;
    if (f.fresh) setBox(W.fallNew, fx0 + 0.01, fx1 - 0.01, f.fresh[0], f.fresh[1], -0.29, -0.06); else W.fallNew.visible = false;
    leverG.rotation.y = -0.7 * (st.lever || 0);
  }
  return { group: G, set, W, TR };
}

// ---------------------------------------------------------------- café counter sink: basin, tap and a small chrome trap under it
export const CS = { x: 0.36, z: -0.19, bot: 0.76, spout: [0.36, 1.085, -0.12] };
export function buildCafeSink(scene) {
  const g = new THREE.Group(); scene.add(g);
  const steel = flat('#AEB7BD', { metalness: 0.45, roughness: 0.35, side: THREE.DoubleSide }), chrome = flat('#D3DADF', { metalness: 0.55, roughness: 0.28 });
  const X0 = 0.19, X1 = 0.53, Z0 = -0.35, Z1 = -0.03, yb = CS.bot, yt = 0.925;
  const bottom = shadow(box(X1 - X0, 0.012, Z1 - Z0, steel)); bottom.position.set((X0 + X1) / 2, yb, (Z0 + Z1) / 2); g.add(bottom);
  for (const [w, d, x, z] of [[X1 - X0, 0.012, (X0 + X1) / 2, Z0], [X1 - X0, 0.012, (X0 + X1) / 2, Z1], [0.012, Z1 - Z0, X0, (Z0 + Z1) / 2], [0.012, Z1 - Z0, X1, (Z0 + Z1) / 2]]) {
    const wl = shadow(box(w, yt - yb, d, steel)); wl.position.set(x, (yb + yt) / 2, z); g.add(wl);
  }
  const drain = new THREE.Mesh(new THREE.CircleGeometry(0.022, 10), flat('#3A3F44')); drain.rotation.x = -Math.PI / 2; drain.position.set(CS.x, yb + 0.007, CS.z); g.add(drain);
  const tube = (a, b, rad) => { const A = V(...a), B = V(...b), m = shadow(new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, A.distanceTo(B), 10), chrome)); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), B.clone().sub(A).normalize()); g.add(m); return m; };
  // tap on the near (customer) side, spout pointing back over the basin
  tube([CS.x, yt, 0.0], [CS.x, 1.13, 0.0], 0.014); tube([CS.x, 1.12, 0.008], [CS.x, 1.12, -0.13], 0.012); tube([CS.x, 1.125, -0.12], [CS.x, 1.08, -0.12], 0.013);
  const lever = shadow(box(0.016, 0.012, 0.07, flat(PAL.lime))); lever.position.set(CS.x, 1.14, 0.035); g.add(lever);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.009, 1, 8), new THREE.MeshStandardMaterial({ color: '#8FD8F7', emissive: '#3C8FB5', emissiveIntensity: 0.4, transparent: true, opacity: 0.9, roughness: 0.1 })); g.add(stream);
  // the trap under the basin: tailpiece, U, outlet, arm, drain pipe into the floor
  const trap = new THREE.Group(); g.add(trap);
  const tb = (a, b, rad = 0.019) => { const m = tube(a, b, rad); g.remove(m); trap.add(m); return m; };
  tb([CS.x, yb, CS.z], [CS.x, 0.57, CS.z]);
  const u = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.019, 8, 16, Math.PI), chrome)); u.rotation.z = Math.PI; u.position.set(CS.x + 0.055, 0.57, CS.z); trap.add(u);
  tb([CS.x + 0.11, 0.57, CS.z], [CS.x + 0.11, 0.64, CS.z]);
  const el = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.019, 8, 10, Math.PI / 2), chrome)); el.rotation.z = Math.PI / 2; el.position.set(CS.x + 0.14, 0.64, CS.z); trap.add(el);
  tb([CS.x + 0.14, 0.67, CS.z], [CS.x + 0.29, 0.67, CS.z]); tb([CS.x + 0.31, 0.69, CS.z], [CS.x + 0.31, 0.0, CS.z], 0.024);
  const nut = (y, x) => { const n = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 8), chrome)); n.position.set(x, y, CS.z); trap.add(n); };
  nut(0.6, CS.x); nut(0.62, CS.x + 0.11);
  const light = new THREE.PointLight('#FFE6C4', 0, 1.4, 1.6); light.position.set(CS.x + 0.1, 0.78, 0.15); g.add(light);
  return {
    group: g, trap, stream, light, lever,
    set({ flow = 0, lever: lv = 0 }) {
      stream.visible = flow > 0.01; const top = CS.spout[1], bot = top - (top - yb) * Math.min(1, flow);
      stream.scale.y = Math.max(0.001, top - bot); stream.position.set(CS.spout[0], (top + bot) / 2, CS.spout[2]);
      lever.rotation.y = -0.6 * lv;
    },
  };
}
