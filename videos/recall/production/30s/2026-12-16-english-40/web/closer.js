// english-40: the café back-room door with a small top-jamb door closer (body on the wall over the opening, two-link arm to the door),
// and (buildCloser) the giant horizontal cut-away of the closer body. Both are pure functions of the state passed to set().
import * as THREE from 'three';
import { PAL, flat, box, shadow } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
function glowTex() {
  if (glowTex.t) return glowTex.t;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); glowTex.t = new THREE.CanvasTexture(c); return glowTex.t;
}
export function glowSprite(color, size) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const sp = new THREE.Sprite(m); sp.scale.set(size, size, 1); sp.renderOrder = 6; return sp;
}

/** two-link arm: shoulder S, target Q (both {x,z}), lengths a, b; returns the elbow on the +side (toward the café, +z) */
export function elbow(S, Q, a, b, side = 1) {
  const dx = Q.x - S.x, dz = Q.z - S.z, d = Math.min(a + b - 1e-4, Math.max(Math.abs(a - b) + 1e-4, Math.hypot(dx, dz)));
  const k = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - k * k)), ux = dx / Math.hypot(dx, dz), uz = dz / Math.hypot(dx, dz);
  const ex = S.x + ux * k - uz * h * side, ez = S.z + uz * k + ux * h * side;
  return { x: ex, z: ez };
}

// ---------------------------------------------------------------- café door (opening x 1.95..2.95, y 0..2.15 in the back wall z = -1.6)
export const CD = { x0: 1.95, x1: 2.95, h: 2.15, z: -1.6, hinge: 2.93, w: 0.96, t: 0.045 };
export function buildCafeDoor(scene) {
  const g = new THREE.Group(); scene.add(g);
  const add = (m, x, y, z) => { m.position.set(x, y, z); g.add(shadow(m)); return m; };
  // dim back room behind the opening
  const roomM = flat('#4A3B2E'), roomD = flat('#3A2E24');
  add(box(2.4, 0.02, 2.2, roomD), 2.45, -0.009, -2.72);
  add(box(2.4, 2.6, 0.04, roomM), 2.45, 1.3, -3.82);
  for (const s of [-1, 1]) add(box(0.04, 2.6, 2.2, roomM), 2.45 + s * 1.2, 1.3, -2.72);
  add(box(2.4, 0.04, 2.2, roomD), 2.45, 2.6, -2.72);
  const shelfB = add(box(0.9, 0.04, 0.3, flat('#6B4E36')), 2.3, 1.2, -3.62); shelfB.castShadow = false;
  // casing (trim) around the opening
  const trim = flat('#5B3E2A');
  for (const x of [CD.x0 - 0.035, CD.x1 + 0.035]) add(box(0.07, CD.h + 0.07, 0.05, trim), x, (CD.h + 0.07) / 2, CD.z + 0.02);
  add(box(CD.x1 - CD.x0 + 0.14, 0.07, 0.05, trim), (CD.x0 + CD.x1) / 2, CD.h + 0.035, CD.z + 0.02);
  // door slab on a hinge pivot at the right jamb; it swings into the back room (-z)
  const pv = new THREE.Group(); pv.position.set(CD.hinge, 0, CD.z - 0.005); g.add(pv);
  const doorM = flat('#7E9A86'), doorD = flat('#6C8775');
  const slab = shadow(box(CD.w, 2.11, CD.t, doorM)); slab.position.set(-CD.w / 2, 2.11 / 2 + 0.01, 0); pv.add(slab);
  for (const [w, h, x, y] of [[0.62, 0.7, -0.48, 1.5], [0.62, 0.7, -0.48, 0.6]]) { const p = box(w, h, 0.012, doorD); p.position.set(x, y, CD.t / 2 + 0.004); pv.add(p); }
  const plate = box(0.1, 0.34, 0.008, flat('#C9CDD0', { metalness: 0.5, roughness: 0.3 })); plate.position.set(-CD.w + 0.1, 1.15, CD.t / 2 + 0.006); pv.add(plate);
  for (const y of [0.25, 1.05, 1.85]) { const hg = box(0.03, 0.1, 0.05, flat('#9AA1A6', { metalness: 0.5 })); hg.position.set(0.0, y, 0); pv.add(hg); }
  // closer: body on the wall over the opening (café side), spindle at the hinge end, main arm + forearm to a shoe on the door face
  const bodyM = flat('#B9C0C5', { roughness: 0.35, metalness: 0.45 }), armM = flat('#9AA1A6', { roughness: 0.35, metalness: 0.5 });
  const BX = 2.58, BY = 2.28, BZ = CD.z + 0.045;
  add(box(0.34, 0.085, 0.07, bodyM), BX, BY, BZ);
  add(box(0.36, 0.02, 0.075, flat(PAL.lime)), BX, BY - 0.05, BZ);
  const S = { x: BX + 0.12, z: BZ + 0.02 }, a = 0.3, b = 0.42, armY = BY - 0.075;
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 8), armM), S.x, armY + 0.015, S.z);
  const arm1 = shadow(box(1, 0.018, 0.026, armM)), arm2 = shadow(box(1, 0.014, 0.02, armM)); g.add(arm1, arm2);
  const shoe = shadow(box(0.05, 0.05, 0.02, armM)); pv.add(shoe); shoe.position.set(-0.62, armY - 0.012, CD.t / 2 + 0.01);
  const link = (m, A, B, y) => { const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz); m.scale.set(L, 1, 1); m.position.set((A.x + B.x) / 2, y, (A.z + B.z) / 2); m.rotation.set(0, -Math.atan2(dz, dx), 0); };
  return {
    group: g,
    /** theta: door angle (rad, 0 = shut, + = open into the back room) */
    set(theta) {
      pv.rotation.y = -theta;
      const c = Math.cos(theta), s = Math.sin(theta); pv.updateMatrixWorld(true);
      const w = shoe.getWorldPosition(V(0, 0, 0)), Q = { x: w.x, z: w.z }, E = elbow(S, Q, a, b, -1);
      link(arm1, S, E, armY); link(arm2, E, Q, armY - 0.012);
      return { spindle: V(S.x, armY, S.z), elbowP: V(E.x, armY, E.z), shoe: V(Q.x, armY, Q.z), body: V(BX, BY, BZ), edge: V(CD.hinge - CD.w * c, 1.15, CD.z - CD.w * s) };
    },
  };
}

// ---------------------------------------------------------------- giant cut-away closer (giant units; body length 10.4 ≈ 28 cm)
// Horizontal section through the bore axis (y = 0): the top half of the body is removed. Door shut = piston at the left; opening the door
// turns the pinion, which drives the rack piston right and squeezes the spring. Closing, the spring drives the piston left and the oil
// in the left chamber must leave through the ports into the passage in the front wall, past the needle valves, back to the spring side.
export const CL = {
  bx0: -5.2, bx1: 5.2, bh: 1.3, bz0: -1.6, bz1: 1.6,
  e0: -4.7, e1: 4.7,            // bore ends (end-cap inner faces)
  zb: -0.35, rb: 0.85,          // bore axis z, radius
  zc: 1.02, rc: 0.17,           // passage axis z, radius (drilled in the front wall)
  pL: -4.56, pS: -4.05, pR: 4.3, ph: 0.09,   // port centres x: latch (never covered), sweep (covered in about the last 9-16 degrees), return
  sr: 0.12,                     // needle-valve screw radius
  Lp: 4.4, head: 0.5,           // piston length, end-head length (rack window between the heads)
  xl0: -4.35,                   // piston left face when the door is shut
  rp: 0.72, pinX: -1.27,        // pinion radius, x
  hinge: [4.0, -3.4], doorTop: -1.5, doorT: 1.4, armA: 6.0, trackY: -1.86, armY: -1.72, headY: -1.4,
};
/** slide-track arm: door angle theta -> arm (= pinion) angle psi in the x-z plane; the slider rides a track on the door's café face */
export function armKin(theta) {
  const [hx, hz] = CL.hinge, fz = CL.doorT + 0.2, c = Math.cos(theta), s = Math.sin(theta), ux = -c, uz = -s, px0 = hx - s * fz, pz0 = hz + c * fz;
  const Sx = CL.pinX, Sz = CL.zb, dx = px0 - Sx, dz = pz0 - Sz, b = dx * ux + dz * uz, cq = dx * dx + dz * dz - CL.armA * CL.armA, d = -b + Math.sqrt(Math.max(0, b * b - cq));
  const Ex = px0 + d * ux, Ez = pz0 + d * uz;
  return { psi: Math.atan2(Ez - Sz, Ex - Sx), d, Ex, Ez };
}
const PSI0 = armKin(0).psi;
/** piston left face for a door angle (the rack moves rp per radian of pinion turn) */
export const xlOf = theta => CL.xl0 + CL.rp * (armKin(theta).psi - PSI0);
export function thetaOfXl(xl) { let a = 0, b = 1.75; if (xl <= CL.xl0) return 0; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (xlOf(m) < xl) a = m; else b = m; } return (a + b) / 2; }
/** fraction of the sweep port left uncovered for a piston left face at xl */
export const sweepOpen = xl => Math.min(1, Math.max(0, (xl - (CL.pS - CL.ph)) / (2 * CL.ph)));

function sectionTexture() {
  const pxu = 200, W = Math.round((CL.bx1 - CL.bx0) * pxu), H = Math.round((CL.bz1 - CL.bz0) * pxu);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const X = x => (x - CL.bx0) * pxu, Z = z => (z - CL.bz0) * pxu;
  const rects = [
    [CL.e0, CL.e1, CL.zb - CL.rb, CL.zb + CL.rb],                          // bore
    [CL.pL - CL.rc, CL.pR + CL.rc, CL.zc - CL.rc, CL.zc + CL.rc],          // passage
    ...[CL.pL, CL.pS, CL.pR].map(p => [p - CL.ph, p + CL.ph, CL.zb + CL.rb - 0.05, CL.zc]),   // ports
    ...[CL.pL, CL.pS].map(p => [p - CL.sr, p + CL.sr, CL.zc, CL.bz1 + 0.01]),                 // screw bores
  ];
  g.fillStyle = '#DCE1E4'; g.fillRect(0, 0, W, H);
  g.strokeStyle = PAL.lime; g.lineWidth = 16;
  g.strokeRect(5, 5, W - 10, H - 10);
  for (const [x0, x1, z0, z1] of rects) g.strokeRect(X(x0), Z(z0), X(x1) - X(x0), Z(z1) - Z(z0));
  g.globalCompositeOperation = 'destination-out';
  for (const [x0, x1, z0, z1] of rects) g.fillRect(X(x0), Z(z0), X(x1) - X(x0), Z(z1) - Z(z0));
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}

function gearShape(r, n, depth) {
  const s = new THREE.Shape(), ri = r - depth;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, d = Math.PI * 2 / n;
    const pts = [[ri, a0], [r, a0 + d * 0.22], [r, a0 + d * 0.5], [ri, a0 + d * 0.72]];
    pts.forEach(([rr, a], k) => (i === 0 && k === 0 ? s.moveTo(rr * Math.cos(a), rr * Math.sin(a)) : s.lineTo(rr * Math.cos(a), rr * Math.sin(a))));
  }
  s.closePath();
  const hole = new THREE.Path(); const q = r * 0.28; hole.moveTo(-q, -q); hole.lineTo(q, -q); hole.lineTo(q, q); hole.lineTo(-q, q); hole.closePath(); s.holes.push(hole);
  return s;
}

/** half-cylinder (bottom half, open on top) with its axis along 'x' or 'z' */
function halfCyl(r, len, axis, mat, open = true, seg = 18) {
  const geo = axis === 'x' ? new THREE.CylinderGeometry(r, r, len, seg, 1, open, Math.PI, Math.PI) : new THREE.CylinderGeometry(r, r, len, seg, 1, open, -Math.PI / 2, Math.PI);
  const m = new THREE.Mesh(geo, mat);
  if (axis === 'x') m.rotation.z = Math.PI / 2; else m.rotation.x = Math.PI / 2;
  return m;
}
/** a flat section cap (y = 0 plane) with a lime outline */
function cap(w, d, mat, limeM, lw = 0.045) {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); p.rotation.x = -Math.PI / 2; g.add(p);
  for (const [bw, bd, x, z] of [[w, lw, 0, -d / 2 + lw / 2], [w, lw, 0, d / 2 - lw / 2], [lw, d, -w / 2 + lw / 2, 0], [lw, d, w / 2 - lw / 2, 0]]) {
    const e = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), limeM); e.rotation.x = -Math.PI / 2; e.position.set(x, 0.002, z); g.add(e);
  }
  return g;
}

class Helix extends THREE.Curve {
  constructor(x0, x1, r, turns, z) { super(); Object.assign(this, { x0, x1, r, turns, z }); }
  getPoint(u, out = new THREE.Vector3()) { const a = u * this.turns * Math.PI * 2; return out.set(this.x0 + (this.x1 - this.x0) * u, this.r * Math.sin(a), this.z + this.r * Math.cos(a)); }
}

export function buildCloser(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const { bx0, bx1, bh, bz0, bz1, e0, e1, zb, rb, zc, rc, pL, pS, pR, ph, sr, Lp, head, rp, pinX } = CL;
  const clipY = new THREE.Plane(new THREE.Vector3(0, -1, 0), origin[1]);
  const steel = flat('#8D969C', { metalness: 0.45, roughness: 0.4 }), steelD = flat('#4C545A', { metalness: 0.3, roughness: 0.55, side: THREE.DoubleSide });
  const secM = new THREE.MeshBasicMaterial({ color: '#E6EAED' }), limeM = new THREE.MeshBasicMaterial({ color: PAL.lime });
  const oilWall = flat('#6B4E22', { side: THREE.DoubleSide, roughness: 0.5 }), invisible = new THREE.MeshBasicMaterial({ visible: false });
  const add = (m, x, y, z, parent = G) => { m.position.set(x, y, z); parent.add(m); return m; };
  // ---- body (lower half) + section face
  const body = add(shadow(box(bx1 - bx0, bh, bz1 - bz0, [steel, steel, invisible, steel, steel, steel])), (bx0 + bx1) / 2, -bh / 2, 0);
  const sec = new THREE.Mesh(new THREE.PlaneGeometry(bx1 - bx0, bz1 - bz0), new THREE.MeshBasicMaterial({ map: sectionTexture(), transparent: true, alphaTest: 0.5 }));
  sec.rotation.x = -Math.PI / 2; add(sec, (bx0 + bx1) / 2, 0.001, 0);
  add(halfCyl(rb, e1 - e0, 'x', oilWall), (e0 + e1) / 2, 0, zb);
  for (const x of [e0, e1]) { const d = new THREE.Mesh(new THREE.CircleGeometry(rb, 18, Math.PI, Math.PI), oilWall); d.rotation.set(0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0); add(d, x, 0, zb); d.rotation.order = 'YXZ'; d.rotation.set(0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0); }
  add(halfCyl(rc, pR - pL + 2 * rc, 'x', oilWall), (pL + pR) / 2, 0, zc);
  for (const p of [pL, pS, pR]) add(halfCyl(ph, zc - (zb + rb) + 0.05, 'z', oilWall), p, 0, (zb + rb - 0.05 + zc) / 2);
  // ---- removable cover (top half), slides up and fades for the reveal
  const coverM = flat('#9AA3A9', { metalness: 0.45, roughness: 0.38, transparent: true, opacity: 1 });
  const cover = add(shadow(box(bx1 - bx0, bh, bz1 - bz0, coverM)), (bx0 + bx1) / 2, bh / 2, 0);
  const coverStripe = add(box(bx1 - bx0 + 0.02, 0.18, bz1 - bz0 + 0.02, new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true })), (bx0 + bx1) / 2, 0.15, 0);
  // ---- oil (translucent amber top over the bore, passage and ports) + flow dots
  const oilM = new THREE.MeshStandardMaterial({ color: '#E8A23A', transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.3 });
  const oilTop = new THREE.Mesh(new THREE.PlaneGeometry(e1 - e0, 2 * rb), oilM); oilTop.rotation.x = -Math.PI / 2; add(oilTop, (e0 + e1) / 2, -0.035, zb);
  const oilP = new THREE.Mesh(new THREE.PlaneGeometry(pR - pL + 2 * rc, 2 * rc), oilM); oilP.rotation.x = -Math.PI / 2; add(oilP, (pL + pR) / 2, -0.035, zc);
  // ---- piston (rack): two heads + two rails around the window; the rack teeth on the back rail; check valve in the left head
  const pist = new THREE.Group(); G.add(pist);
  const pM = flat('#93A9B8', { metalness: 0.45, roughness: 0.35 }), pCap = new THREE.MeshBasicMaterial({ color: '#B9D0DE' }), rpst = rb - 0.03, winL = Lp - 2 * head;
  for (const x of [head / 2, Lp - head / 2]) { add(shadow(halfCyl(rpst, head, 'x', pM, false)), x, 0, zb, pist); add(cap(head, 2 * rpst, pCap, limeM), x, 0.004, zb, pist); }
  const zBack0 = zb - rpst * 0.95, zBack1 = zb - rp - 0.16, zFr0 = zb + rp + 0.1, zFr1 = zb + rpst * 0.95;
  for (const [z0, z1] of [[zBack0, zBack1], [zFr0, zFr1]]) {
    add(shadow(box(winL, 0.5, z1 - z0, pM)), Lp / 2, -0.25, (z0 + z1) / 2, pist); add(cap(winL, z1 - z0, pCap, limeM, 0.035), Lp / 2, 0.004, (z0 + z1) / 2, pist);
  }
  const rackM = flat('#C9CFD3', { metalness: 0.5, roughness: 0.3 });
  for (let x = head + 0.12; x < Lp - head - 0.05; x += 0.26) add(shadow(box(0.13, 0.48, 0.2, rackM)), x, -0.25, zBack1 + 0.09, pist);
  const ball = add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), flat('#E9EDF0', { metalness: 0.6, roughness: 0.25 })), 0.3, -0.03, zb + 0.45, pist);
  const chan = add(box(head + 0.02, 0.01, 0.13, new THREE.MeshBasicMaterial({ color: '#6B4E22' })), head / 2, 0.006, zb + 0.45, pist);
  // ---- pinion (bottom half, section on top) + spindle down to the arm
  const pin = new THREE.Group(); add(pin, pinX, 0, zb);
  const gearGeo = new THREE.ExtrudeGeometry(gearShape(rp, 12, 0.13), { depth: 0.9, bevelEnabled: false }); gearGeo.rotateX(Math.PI / 2);
  const gearM = flat('#7C858B', { metalness: 0.55, roughness: 0.35 });
  const gear = shadow(new THREE.Mesh(gearGeo, [secM, gearM])); pin.add(gear);
  const gearRim = new THREE.Mesh(new THREE.RingGeometry(rp - 0.16, rp - 0.1, 24), limeM); gearRim.rotation.x = -Math.PI / 2; gearRim.position.y = 0.003; pin.add(gearRim);
  const spindle = add(shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.6, 8), gearM)), pinX, -0.8 - 0.05, zb);   // through the body, out of the bottom to the arm
  // ---- spring (rebuilt each frame; clipped at the section plane)
  const springM = flat('#7DBBA9', { metalness: 0.3, roughness: 0.4, clippingPlanes: [clipY], side: THREE.DoubleSide });
  const spring = new THREE.Mesh(new THREE.BufferGeometry(), springM); spring.castShadow = true; G.add(spring);
  let springLen = -1;
  // ---- needle valves: screws along z, coaxial with the latch and sweep ports (heads on the front face)
  const valves = [pL, pS].map((p, i) => {
    const v = new THREE.Group(); add(v, p, 0, 0);
    const scM = flat(i ? '#C7CDD1' : '#C7CDD1', { metalness: 0.55, roughness: 0.3 });
    const shank = shadow(halfCyl(sr, bz1 - zc, 'z', scM, false)); shank.position.set(0, 0, (zc + bz1) / 2); v.add(shank);
    const shankCap = cap(2 * sr, bz1 - zc, secM, limeM, 0.03); shankCap.position.set(0, 0.003, (zc + bz1) / 2); v.add(shankCap);
    const needle = shadow(new THREE.Mesh(new THREE.ConeGeometry(ph * 1.05, zc - (zb + rb) + 0.1, 10, 1, false, 0, Math.PI), scM)); needle.rotation.set(-Math.PI / 2, 0, 0);
    needle.rotation.order = 'XYZ'; v.add(needle);
    const hd = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.22, 6), scM)); hd.rotation.x = Math.PI / 2; v.add(hd);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.02), new THREE.MeshBasicMaterial({ color: '#2A2F33' })); v.add(slot);
    const glow = glowSprite(PAL.lime, 0.5); v.add(glow); glow.position.set(0, 0.05, zb + rb + 0.05);
    return { v, needle, hd, slot, glow, p };
  });
  // ---- port rings (glow when the port is open and flowing; dim when covered)
  const portGlow = [pL, pS].map(p => { const s = glowSprite('#FFD27A', 0.42); add(s, p, 0.05, zb + rb - 0.02); return s; });
  // ---- flow dots along three paths (oil leaving through the latch port / the sweep port, and the check valve when opening)
  const dotTex = glowSprite('#FFD27A', 0.2).material.map;
  const mkDots = n => Array.from({ length: n }, () => { const m = new THREE.SpriteMaterial({ map: dotTex, color: '#FFE3A0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }); const s = new THREE.Sprite(m); s.scale.set(0.2, 0.2, 1); s.renderOrder = 7; G.add(s); return s; });
  const dotsL = mkDots(26), dotsS = mkDots(26), dotsC = mkDots(10);
  const yD = -0.012;
  const pathOut = p => [[p + 0.02, zb + 0.1], [p, zb + rb - 0.02], [p, zc], [p + 0.4, zc], [pR, zc], [pR, zb + rb - 0.02], [pR + 0.15, zb + 0.15]];
  const pathFn = pts => { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([L, l]); L += l; }
    return { L, at(u) { const s = u * L; for (let i = 0; i < seg.length; i++) if (s <= seg[i][0] + seg[i][1] || i === seg.length - 1) { const k = (s - seg[i][0]) / seg[i][1]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } } }; };
  const PLp = pathFn(pathOut(pL)), PSp = pathFn(pathOut(pS));
  // ---- giant door (shut = in the opening under the header) + slide-track arm
  const wallM = flat('#2B343B'), doorM = flat('#7E9A86'), doorEdge = flat('#6C8775');
  const wall = add(new THREE.Mesh(new THREE.PlaneGeometry(70, 30), wallM), 0, CL.headY + 15, bz0 - 0.32); wall.receiveShadow = true;
  const frameM = flat('#5B6670', { metalness: 0.2, roughness: 0.6 });
  add(shadow(box(70, 2.4, 0.3, frameM)), 0, CL.headY + 1.2, bz0 - 0.15);                  // door frame head (the closer is screwed to it)
  add(shadow(box(0.8, 40, 2.1, frameM)), CL.hinge[0] + 0.4, CL.headY - 20, bz0 - 0.95);      // hinge-side jamb
  const [hx, hz] = CL.hinge, doorP = new THREE.Group(); add(doorP, hx, 0, hz);
  const door = shadow(box(30, 30, CL.doorT, [doorEdge, doorEdge, doorEdge, doorEdge, doorM, doorM])); door.position.set(-15, CL.doorTop - 15, CL.doorT / 2); doorP.add(door);   // pivot on the back face (the door swings away, -z)
  const track = shadow(box(11.8, 0.32, 0.2, flat('#AEB5BA', { metalness: 0.5, roughness: 0.3 }))); track.position.set(-6.5, CL.trackY, CL.doorT + 0.1); doorP.add(track);
  const arm = shadow(box(1, 0.3, 0.42, flat('#B4BBC1', { metalness: 0.5, roughness: 0.3 }))); G.add(arm);
  const slider = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.5, 10), flat('#2F3539'))); G.add(slider);
  const W = (x, y, z) => G.localToWorld(V(x, y, z));
  return {
    group: G, W,
    /** st: theta (door angle, rad; the piston follows through the arm and pinion), cover (0..1 removed), flowL/flowS/flowC (0..1 visible), uL/uS/uC (dot phase),
     *  needle [latch, sweep] (0 = open .. 1 = shut), spin [latch, sweep] (screw turn, rad), ballOpen (0..1), glowL/glowS */
    set(st) {
      const xl = xlOf(st.theta || 0);
      pist.position.set(xl, 0, 0);
      pin.rotation.y = -(xl - CL.xl0) / rp;
      ball.position.x = 0.3 - 0.12 * (st.ballOpen || 0);
      // spring
      const x0 = xl + Lp, L = e1 - x0;
      if (Math.abs(L - springLen) > 1e-4) {
        springLen = L; spring.geometry.dispose();
        spring.geometry = new THREE.TubeGeometry(new Helix(x0 + 0.1, e1 - 0.06, 0.6, 6.5, zb), 260, 0.12, 7, false);
      }
      // cover
      const cv = st.cover || 0; cover.visible = cv < 0.999; coverStripe.visible = cover.visible;
      cover.position.y = bh / 2 + 3.2 * cv; coverM.opacity = 1 - cv; coverStripe.position.y = 0.15 + 3.2 * cv; coverStripe.material.opacity = 1 - cv;
      // valves
      valves.forEach((vv, i) => {
        const n = (st.needle || [0.5, 0.5])[i], tipZ = zb + rb + 0.06 + 0.22 * (1 - n);   // needle tip enters the port as n -> 1
        const hL = zc - (zb + rb) + 0.1; vv.needle.position.set(0, 0, tipZ + hL / 2);
        vv.hd.position.set(0, 0, bz1 + 0.11 + 0.22 * (1 - n)); vv.slot.position.set(0, 0, bz1 + 0.225 + 0.22 * (1 - n));
        vv.hd.rotation.set(Math.PI / 2, (st.spin || [0, 0])[i], 0); vv.slot.rotation.set(0, 0, (st.spin || [0, 0])[i]);
        vv.glow.material.opacity = 0.75 * ([st.glowL, st.glowS][i] || 0);
      });
      const so = sweepOpen(xl);
      portGlow[0].material.opacity = 0.5 * (st.flowL || 0); portGlow[1].material.opacity = 0.5 * (st.flowS || 0) * so;
      // flow dots
      const place = (dots, P, u, a) => dots.forEach((d, i) => { const k = ((i / dots.length + u) % 1 + 1) % 1, [x, z] = P.at(k); d.position.set(x, yD, z); d.material.opacity = a * Math.min(1, 4 * k, 4 * (1 - k)); });
      place(dotsL, PLp, st.uL || 0, st.flowL || 0); place(dotsS, PSp, st.uS || 0, (st.flowS || 0) * so);
      dotsC.forEach((d, i) => { const k = ((i / dotsC.length + (st.uC || 0)) % 1 + 1) % 1; d.position.set(xl + head + 0.3 - (head + 0.7) * k, yD, zb + 0.45); d.material.opacity = (st.flowC || 0) * Math.min(1, 4 * k, 4 * (1 - k)); });
      // door + arm (slide track on the door face)
      const th = st.theta || 0; doorP.rotation.y = -th;
      const c = Math.cos(th), s = Math.sin(th), Sx = pinX, Sz = zb, K = armKin(th), Ex = K.Ex, Ez = K.Ez;
      const aL = Math.hypot(Ex - Sx, Ez - Sz); arm.scale.set(aL, 1, 1); arm.position.set((Sx + Ex) / 2, CL.armY, (Sz + Ez) / 2); arm.rotation.set(0, -Math.atan2(Ez - Sz, Ex - Sx), 0);
      slider.position.set(Ex, CL.armY - 0.1, Ez);
      return { xl, so, armAngle: K.psi, slide: K.d,
        portL: W(pL, 0, zb + rb), portS: W(pS, 0, zb + rb), pistonFace: W(xl, 0, zb), spring: W((x0 + e1) / 2, 0, zb - 0.2), oil: W((e0 + xl) / 2, 0, zb),
        valveL: W(pL, 0.3, bz1 + 0.3), valveS: W(pS, 0.3, bz1 + 0.3), passage: W(-1.5, 0, zc), pinion: W(pinX, 0, zb), check: W(xl + 0.3, 0, zb + 0.45),
        doorEdge: W(hx - 30 * c, CL.doorTop, hz - 30 * s), shoe: W(Ex, CL.armY, Ez) };
    },
  };
}
