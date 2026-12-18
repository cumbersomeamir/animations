// english-41: the giant cut-away automatic (self-winding) watch, seen from the back, and the small café wrist-watch.
// Movement plane = local XY (the back, rotor side, faces +z). Everything is a pure function of the state passed to set().
//
// Drawn winding train (one common layout; ratios far lower than real so the motion can be seen):
//   rotor pinion P0 (on the rotor, centre) -> reversing wheel A (upper level) -> reversing wheel B (meshes A, so it turns the other way)
//   -> each reversing wheel's pinion has a one-way clutch: only the wheel turning the "winding" way drives its pinion; both pinions mesh
//   the reduction wheel R, so R always turns one way -> R's pinion -> ratchet wheel W on the barrel arbor -> mainspring wound tighter.
import * as THREE from 'three';
import { PAL, flat, shadow } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const basic = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- layout (movement units)
export const WT = {
  Rc: 3.6, Rci: 3.18, zF: -1.0, zB: 1.85, Rm: 3.1,      // case outer/inner radius, front/back faces; movement (plate) radius
  cutA0: -0.95, cutA1: 0.15,                              // case wedge cut away between these angles (rad)
  rotorR: 2.95, rotorZ: 1.18,
};
// gears: z teeth, module m (pitch radius r = m z / 2)
const G = {
  P0: { z: 12, m: 0.036 }, A: { z: 18, m: 0.036 }, B: { z: 18, m: 0.036 }, pA: { z: 12, m: 0.04 }, R: { z: 18, m: 0.04 },
  pR: { z: 10, m: 0.05 }, W: { z: 20, m: 0.05 },
};
for (const k in G) G[k].r = G[k].m * G[k].z / 2;
const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const add2 = (p, q) => [p[0] + q[0], p[1] + q[1]];
// positions
const P0 = [0, 0];
const aA = 60 * Math.PI / 180, A = pol(G.P0.r + G.A.r, aA);
const aAB = 170 * Math.PI / 180, B = add2(A, pol(G.A.r + G.B.r, aAB));
const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], uAB = [Math.cos(aAB), Math.sin(aAB)], nAB = [-uAB[1], uAB[0]];   // n points away from the centre
const hR = Math.sqrt((G.pA.r + G.R.r) ** 2 - ((G.A.r + G.B.r) / 2) ** 2), R = [M[0] + nAB[0] * hR, M[1] + nAB[1] * hR];
const aRW = 30 * Math.PI / 180, W = add2(R, pol(G.pR.r + G.W.r, aRW));
export const POS = { P0, A, B, R, W, BAL: [-1.78, 1.18] };
export const BARREL = { r: 1.0, ri: 0.92, r0: 0.2, g: 0.062, N0: 5.2, dN: 1.1, z0: 0.17, z1: 0.46 };
const ang = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
// levels (z of the bottom face, thickness)
const Z = { plate: [-0.5, 0.5], barrel: [0.02, 0.48], W: [0.6, 0.09], pR: [0.6, 0.09], R: [0.8, 0.08], pA: [0.8, 0.08], A: [0.98, 0.08], P0: [0.98, 0.08] };

/** angle of gear 2 meshing gear 1 (teeth at theta + 2*pi*i/z), a = direction from gear 1 to gear 2 */
export function mesh(th1, z1, z2, a) { return a + Math.PI - Math.PI / z2 - (th1 - a) * z1 / z2; }
/** drawn reduction from the rotor's relative turn (cumulative |d beta|) to the reduction wheel R */
export const K_R = (G.P0.z / G.A.z) * (G.pA.z / G.R.z);
export const K_W = K_R * G.pR.z / G.W.z;   // ... to the ratchet wheel (≈ 1 : 4.5 as drawn; real trains reduce far more)

function gearShape(z, r, m, { spokes = 0, hub = 0.3, rim = 0.22 } = {}) {
  const s = new THREE.Shape(), ro = r + 0.95 * m, rr = r - 1.15 * m, p = TAU / z;
  for (let i = 0; i < z; i++) {
    const c = i * p, pts = [[rr, c - 0.5 * p], [rr, c - 0.27 * p], [ro, c - 0.13 * p], [ro, c + 0.13 * p], [rr, c + 0.27 * p]];
    pts.forEach(([q, a], j) => (i === 0 && j === 0 ? s.moveTo(q * Math.cos(a), q * Math.sin(a)) : s.lineTo(q * Math.cos(a), q * Math.sin(a))));
  }
  s.closePath();
  if (spokes) {
    const r1 = hub * r, r2 = rr - rim * r, sw = 0.16 * r;   // window between hub and rim, spokes of width sw
    for (let k = 0; k < spokes; k++) {
      const a0 = k * TAU / spokes + sw / r1 * 0.6, a1 = (k + 1) * TAU / spokes - sw / r1 * 0.6;
      const b0 = k * TAU / spokes + sw / r2 * 0.5, b1 = (k + 1) * TAU / spokes - sw / r2 * 0.5;
      const h = new THREE.Path(); const n = 10;
      for (let j = 0; j <= n; j++) { const a = b0 + (b1 - b0) * j / n; j ? h.lineTo(r2 * Math.cos(a), r2 * Math.sin(a)) : h.moveTo(r2 * Math.cos(a), r2 * Math.sin(a)); }
      for (let j = n; j >= 0; j--) { const a = a0 + (a1 - a0) * j / n; h.lineTo(r1 * Math.cos(a), r1 * Math.sin(a)); }
      h.closePath(); s.holes.push(h);
    }
  }
  return s;
}
function gearMesh(spec, depth, mat, opts) {
  const geo = new THREE.ExtrudeGeometry(gearShape(spec.z, spec.r, spec.m, opts), { depth, bevelEnabled: false, curveSegments: 6 });
  return shadow(new THREE.Mesh(geo, mat));
}
function annSector(r0, r1, a0, a1, n = 48) {
  const s = new THREE.Shape();
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; i ? s.lineTo(r1 * Math.cos(a), r1 * Math.sin(a)) : s.moveTo(r1 * Math.cos(a), r1 * Math.sin(a)); }
  for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; s.lineTo(r0 * Math.cos(a), r0 * Math.sin(a)); }
  s.closePath(); return s;
}
function polyTube(pts, r, mat) {
  const cp = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) cp.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
  return new THREE.Mesh(new THREE.TubeGeometry(cp, 12 * (pts.length - 1), r, 4), mat);
}
function glowTex() {
  if (glowTex.t) return glowTex.t;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); glowTex.t = new THREE.CanvasTexture(c); return glowTex.t;
}
function glowSprite(color, size) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const sp = new THREE.Sprite(m); sp.scale.set(size, size, 1); sp.renderOrder = 6; return sp;
}

/** spiral mainspring as a standing strip (top face + two sides); s = 0 let down (coils against the wall) .. 1 wound (coils round the arbor) */
function springGeom(maxN) {
  const n = Math.ceil(maxN * 64) + 2, pos = new Float32Array(n * 4 * 3), idx = [];
  for (let i = 0; i < n - 1; i++) {
    const a = i * 4, b = (i + 1) * 4;   // 0 inner-bottom, 1 inner-top, 2 outer-top, 3 outer-bottom
    idx.push(a + 1, b + 1, b + 2, a + 1, b + 2, a + 2);   // top
    idx.push(a, b, b + 1, a, b + 1, a + 1);               // inner side
    idx.push(a + 3, a + 2, b + 2, a + 3, b + 2, b + 3);   // outer side
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
  geo.addGroup(0, (n - 1) * 6, 0); geo.addGroup((n - 1) * 6, (n - 1) * 12, 1);
  return { geo, n };
}

export function buildWatch(scene, origin) {
  const root = new THREE.Group(); root.position.set(...origin); scene.add(root);
  const tilt = new THREE.Group(); root.add(tilt);          // whole-watch tilt (not used for winding)
  const caseG = new THREE.Group(); tilt.add(caseG);        // turns with the wrist: case angle phi about z
  const limeM = basic(PAL.lime, { side: THREE.DoubleSide }), limeL = new THREE.LineBasicMaterial({ color: PAL.lime });
  const steel = flat('#C9D2DA', { metalness: 0.35, roughness: 0.4 }), steelD = flat('#8E9AA6', { metalness: 0.35, roughness: 0.45 });
  const secM = flat('#E6ECEF'), strapM = flat('#3F3129'), strapD = flat('#33271F');
  // ---- case: thick ring with a wedge cut away (section faces light, lime outlines), lugs, strap
  {
    const sh = annSector(WT.Rci, WT.Rc, WT.cutA1, WT.cutA0 + TAU, 96);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: WT.zB - WT.zF, bevelEnabled: false, curveSegments: 4 }); geo.translate(0, 0, WT.zF);
    const ring = shadow(new THREE.Mesh(geo, [steel, steel])); caseG.add(ring);
    for (const a of [WT.cutA0, WT.cutA1]) {   // section faces at the cut
      const pts = [[WT.Rci, WT.zF], [WT.Rc, WT.zF], [WT.Rc, WT.zB], [WT.Rci, WT.zB]].map(([r, z]) => V(r * Math.cos(a), r * Math.sin(a), z));
      const qg = new THREE.BufferGeometry().setFromPoints(pts); qg.setIndex([0, 1, 2, 0, 2, 3]); qg.computeVertexNormals();
      caseG.add(new THREE.Mesh(qg, flat('#E6ECEF', { side: THREE.DoubleSide })));
      caseG.add(polyTube([...pts, pts[0]], 0.03, limeM));
    }
    // bezel step on the back and the front
    const bz = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(annSector(WT.Rci - 0.1, WT.Rc - 0.12, WT.cutA1, WT.cutA0 + TAU, 96), { depth: 0.12, bevelEnabled: false }), steelD));
    bz.position.z = WT.zB; caseG.add(bz);
    // lugs + strap (top and bottom): show which way the case is turned
    for (const s of [1, -1]) {
      for (const x of [-1.25, 1.25]) { const lug = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.1, 1.5), steel)); lug.position.set(x, s * 3.75, 0.25); caseG.add(lug); }
      const st = shadow(new THREE.Mesh(new THREE.BoxGeometry(2.1, 4.6, 0.36), strapM)); st.position.set(0, s * (4.0 + 2.3), 0.1); caseG.add(st);
      const keeper = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.18, 0.4), strapD); keeper.position.set(0, s * 7.2, 0.12); caseG.add(keeper);
      for (const k of [0, 1, 2, 3]) { const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 8), strapD); hole.rotation.x = Math.PI / 2; hole.position.set(0, s * (5.2 + k * 0.7), 0.29); if (s < 0) caseG.add(hole); }
    }
    // dial (front) seen through the cut, with lime hour marks
    const dial = shadow(new THREE.Mesh(new THREE.CylinderGeometry(WT.Rci, WT.Rci, 0.06, 64), flat('#F1ECDF')), false, true); dial.rotation.x = Math.PI / 2; dial.position.z = -0.82; caseG.add(dial);
    const crystal = new THREE.Mesh(new THREE.CylinderGeometry(WT.Rci, WT.Rci, 0.12, 64), new THREE.MeshStandardMaterial({ color: '#CFE6F2', transparent: true, opacity: 0.25, roughness: 0.1 }));
    crystal.rotation.x = Math.PI / 2; crystal.position.z = WT.zF - 0.02; caseG.add(crystal);
    const crown = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.5, 10), steelD)); crown.rotation.z = Math.PI / 2; crown.position.set(WT.Rc + 0.22, 0, 0.2); caseG.add(crown);
  }
  // ---- movement plate (rhodium) with jewels and screws
  const mv = new THREE.Group(); caseG.add(mv);
  const plateM = flat('#A9B6C2', { metalness: 0.25, roughness: 0.5 }), jewelM = flat('#D0405E', { roughness: 0.25 }), screwM = flat('#4F6C9B', { metalness: 0.5, roughness: 0.3 });
  {
    const pl = shadow(new THREE.Mesh(new THREE.CylinderGeometry(WT.Rm, WT.Rm, Z.plate[1], 72), plateM)); pl.rotation.x = Math.PI / 2; pl.position.z = Z.plate[0] + Z.plate[1] / 2; mv.add(pl);
    for (const r of [0.8, 1.5, 2.2, 2.85]) {   // faint circular graining rings
      const rg = new THREE.Mesh(new THREE.RingGeometry(r - 0.012, r + 0.012, 72), basic('#B9C5D0')); rg.position.z = 0.002; mv.add(rg);
    }
    for (const [x, y] of [[-1.2, -1.6], [1.4, -1.5], [-2.3, -0.4], [2.35, -0.2], [0.3, -2.4]]) {
      const sc = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.08, 10), screwM)); sc.rotation.x = Math.PI / 2; sc.position.set(x, y, 0.04); mv.add(sc);
      const sl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.02), flat('#2B3A52')); sl.position.set(x, y, 0.085); sl.rotation.z = x; mv.add(sl);
    }
  }
  const arbor = (p, z0, z1, r = 0.06) => { const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, r, z1 - z0, 8), steelD)); c.rotation.x = Math.PI / 2; c.position.set(p[0], p[1], (z0 + z1) / 2); mv.add(c);
    const j = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.9, r * 1.9, 0.03, 10), jewelM); j.rotation.x = Math.PI / 2; j.position.set(p[0], p[1], 0.016); mv.add(j); };
  // ---- barrel (cover cut away) + mainspring + arbor + ratchet wheel
  const barrel = new THREE.Group(); barrel.position.set(W[0], W[1], 0); mv.add(barrel);
  const barrelM = flat('#7F8C99', { metalness: 0.4, roughness: 0.4 }), barrelIn = flat('#3B434C');
  {
    const drum = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(gearShape(56, BARREL.r, 0.035), { depth: 0.14, bevelEnabled: false }), barrelM)); drum.position.z = Z.barrel[0]; barrel.add(drum);
    const wall = shadow(new THREE.Mesh(new THREE.CylinderGeometry(BARREL.r - 0.02, BARREL.r - 0.02, Z.barrel[1], 56, 1, true), barrelM)); wall.rotation.x = Math.PI / 2; wall.position.z = Z.barrel[0] + Z.barrel[1] / 2; barrel.add(wall);
    const wallI = new THREE.Mesh(new THREE.CylinderGeometry(BARREL.ri, BARREL.ri, Z.barrel[1], 56, 1, true), new THREE.MeshStandardMaterial({ color: '#59636D', side: THREE.BackSide, flatShading: true })); wallI.rotation.x = Math.PI / 2; wallI.position.z = wall.position.z; barrel.add(wallI);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(BARREL.ri, 56), barrelIn); floor.position.z = Z.barrel[0] + 0.145; barrel.add(floor);
    const lip = new THREE.Mesh(new THREE.RingGeometry(BARREL.ri, BARREL.r - 0.02, 56), limeM); lip.position.z = Z.barrel[0] + Z.barrel[1] + 0.003; barrel.add(lip);   // cut edge of the barrel (cover removed)
    const hook = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, Z.barrel[1] - 0.06), barrelM)); hook.position.set(BARREL.ri - 0.05, 0, Z.barrel[0] + Z.barrel[1] / 2); barrel.add(hook);
  }
  const sp = springGeom(BARREL.N0 + BARREL.dN + 0.2), springM = [flat('#F2F6F8', { roughness: 0.3, side: THREE.DoubleSide }), flat('#93A6B6', { roughness: 0.4, side: THREE.DoubleSide })];
  const spring = new THREE.Mesh(sp.geo, springM); spring.castShadow = true; spring.position.set(W[0], W[1], 0); mv.add(spring);
  arbor(W, 0, Z.W[0] + 0.25, 0.2);
  const matSteelW = flat('#D9E0E6', { metalness: 0.35, roughness: 0.35 });
  const ratchet = gearMesh(G.W, Z.W[1], matSteelW, { spokes: 3, hub: 0.42, rim: 0.2 }); ratchet.position.set(W[0], W[1], Z.W[0]); mv.add(ratchet);
  // click (pawl) holding the ratchet wheel
  const click = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.08), steelD)); mv.add(click);
  { const a = -0.95, rr = G.W.r + 0.16; click.position.set(W[0] + rr * Math.cos(a) + 0.1, W[1] + rr * Math.sin(a), Z.W[0] + 0.04); click.rotation.z = a + 1.35; }
  // ---- reduction wheel R + its pinion; reversing wheels A, B + their pinions; rotor pinion P0
  const wheelM = flat('#E3C98E', { metalness: 0.3, roughness: 0.4 }), pinM = flat('#C9D2DA', { metalness: 0.4, roughness: 0.35 });
  const gR = gearMesh(G.R, Z.R[1], wheelM, { spokes: 4 }); gR.position.set(R[0], R[1], Z.R[0]); mv.add(gR);
  const gpR = gearMesh(G.pR, Z.pR[1], pinM); gpR.position.set(R[0], R[1], Z.pR[0]); mv.add(gpR);
  arbor(R, 0, Z.R[0] + 0.12);
  const rev = [A, B].map((p, i) => {
    const up = gearMesh(G.A, Z.A[1], flat('#D5DCE2', { metalness: 0.4, roughness: 0.35 }), { spokes: 3, hub: 0.45 }); up.position.set(p[0], p[1], Z.A[0]); mv.add(up);
    const pn = gearMesh(G.pA, Z.pA[1], pinM); pn.position.set(p[0], p[1], Z.pA[0]); mv.add(pn);
    arbor(p, 0, Z.A[0] + 0.12);
    const clutch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 6, 20), limeM.clone()); clutch.position.set(p[0], p[1], Z.A[0] - 0.04); clutch.material.transparent = true; mv.add(clutch);
    const gl = glowSprite(PAL.lime, 1.2); gl.position.set(p[0], p[1], Z.A[0] + 0.1); mv.add(gl);
    return { up, pn, clutch, gl };
  });
  // ---- balance wheel + hairspring + cock
  const bal = new THREE.Group(); bal.position.set(POS.BAL[0], POS.BAL[1], 0.55); mv.add(bal);
  const balM = flat('#D9B26A', { metalness: 0.4, roughness: 0.35 });
  {
    const ring = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.06, 6, 36), balM)); bal.add(ring);
    for (let k = 0; k < 3; k++) { const sp2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.05), balM); sp2.rotation.z = k * Math.PI / 3; bal.add(sp2); }
    for (let k = 0; k < 8; k++) { const sc = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), balM); const a = k * TAU / 8; sc.position.set(0.68 * Math.cos(a), 0.68 * Math.sin(a), 0); bal.add(sc); }
    const hp = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU * 5, r = 0.08 + 0.33 * i / 160; hp.push(V(r * Math.cos(a), r * Math.sin(a), 0.1)); }
    const hs = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp), 320, 0.012, 3), flat('#4E78B0', { metalness: 0.5 })); bal.add(hs);
    arbor(POS.BAL, 0, 0.75);
    const cock = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.5, 0.1), plateM)); cock.position.set(POS.BAL[0] - 0.55, POS.BAL[1] + 0.75, 0.82); cock.rotation.z = 0.7; mv.add(cock);
    const jw = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10), jewelM); jw.rotation.x = Math.PI / 2; jw.position.set(POS.BAL[0], POS.BAL[1], 0.89); mv.add(jw);
  }
  // ---- rotor (relative angle beta about the centre; heavy side toward -y at beta = 0)
  const rotorG = new THREE.Group(); rotorG.position.z = WT.rotorZ; mv.add(rotorG);
  const rotorM = flat('#C9A35C', { metalness: 0.45, roughness: 0.35, transparent: true }), rimM = flat('#A8833F', { metalness: 0.5, roughness: 0.35, transparent: true });
  const engM = basic('#E8CF95', { transparent: true }), bearM = basic(PAL.lime, { transparent: true }), capM = flat('#4F6C9B', { metalness: 0.5, roughness: 0.3, transparent: true });
  const gP0 = gearMesh(G.P0, Z.P0[1], pinM); gP0.position.z = Z.P0[0] - WT.rotorZ; rotorG.add(gP0);
  const half0 = -Math.PI, half1 = 0;   // lower half-disc
  const plateR = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(annSector(0.42, WT.rotorR - 0.55, half0 + 0.02, half1 - 0.02, 48), { depth: 0.1, bevelEnabled: false }), rotorM)); rotorG.add(plateR);
  const rimR = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(annSector(WT.rotorR - 0.6, WT.rotorR, half0, half1, 64), { depth: 0.42, bevelEnabled: false }), rimM)); rimR.position.z = -0.12; rotorG.add(rimR);
  const hubR = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.3, 24), rotorM)); hubR.rotation.x = Math.PI / 2; hubR.position.z = 0.05; rotorG.add(hubR);
  const bearing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 6, 24), bearM); bearing.position.z = 0.22; rotorG.add(bearing);
  const capR = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), capM); capR.rotation.x = Math.PI / 2; capR.position.z = 0.24; rotorG.add(capR);
  for (const a of [-2.2, -1.57, -0.94]) {   // engraved lines on the rotor plate
    const l = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.02), engM); const r = 1.35; l.position.set(r * Math.cos(a), r * Math.sin(a), 0.11); l.rotation.z = a; rotorG.add(l);
  }
  const rimEdge = []; for (let i = 0; i <= 64; i++) { const a = half0 + (half1 - half0) * i / 64; rimEdge.push(V(WT.rotorR * Math.cos(a), WT.rotorR * Math.sin(a), 0.31)); }
  const rimLine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimEdge), 64, 0.035, 4), limeM); rotorG.add(rimLine);
  const comG = new THREE.Object3D(); comG.position.set(0, -1.9, 0.2); rotorG.add(comG);   // centre of mass marker (for the gravity arrow)
  // ---- caseback ring + glass (lifted away in the parts shot)
  const back = new THREE.Group(); caseG.add(back);
  const glassM = new THREE.MeshStandardMaterial({ color: '#D7EEF8', transparent: true, opacity: 0.3, roughness: 0.05, metalness: 0.1, depthWrite: false });
  const backM = flat('#8E9AA6', { metalness: 0.35, roughness: 0.45, transparent: true }), backN = flat('#C9D2DA', { metalness: 0.35, roughness: 0.4, transparent: true });
  {
    const ring = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(annSector(WT.Rci - 0.55, WT.Rc - 0.05, 0, TAU, 96), { depth: 0.22, bevelEnabled: false }), backM)); back.add(ring);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(WT.Rci - 0.5, WT.Rci - 0.5, 0.08, 64), glassM);
    glass.rotation.x = Math.PI / 2; glass.position.z = 0.11; back.add(glass);
    for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + 0.3, n = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.06), backN); n.position.set((WT.Rc - 0.3) * Math.cos(a), (WT.Rc - 0.3) * Math.sin(a), 0.24); n.rotation.z = a; back.add(n); }
  }
  // ---- engaged-direction arrows on the ratchet wheel (lime, curved)
  const arrowG = new THREE.Group(); arrowG.position.set(W[0], W[1], Z.W[0] + Z.W[1] + 0.06); mv.add(arrowG);
  const arrowM = basic(PAL.lime, { transparent: true, opacity: 0, side: THREE.DoubleSide, depthTest: false });
  {
    const a0 = 1.0, a1 = 2.4, r = G.W.r + 0.32, pts = []; for (let i = 0; i <= 24; i++) { const a = a0 + (a1 - a0) * i / 24; pts.push(V(r * Math.cos(a), r * Math.sin(a), 0)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.06, 5), arrowM); tube.renderOrder = 8; arrowG.add(tube);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 8), arrowM); head.renderOrder = 8;
    head.position.set(r * Math.cos(a0), r * Math.sin(a0), 0); head.rotation.z = a0 + Math.PI; arrowG.add(head);   // points clockwise (the ratchet turns clockwise as drawn)
  }

  const springPos = sp.geo.attributes.position;
  function setSpring(s, psi) {
    const { r0, ri, g, N0, dN, z0, z1 } = BARREL, N = N0 + dN * s, th = 0.03, n = sp.n, kmax = N;
    const ss = s * s * (3 - 2 * s);
    for (let i = 0; i < n; i++) {
      const k = Math.min(kmax, i / 64);   // turn index from the inner end
      const rw = k <= N - 1 ? r0 + g * k : (r0 + g * (N - 1)) + (ri - th - (r0 + g * (N - 1))) * (k - (N - 1));
      const ru = k >= 1 ? ri - th - g * (N - k) : r0 + (ri - th - g * (N - 1) - r0) * k;
      const r = ru + (rw - ru) * ss, a = psi + k * TAU;
      const c = Math.cos(a), sn = Math.sin(a), b = i * 12;
      const rin = r - th / 2, rout = r + th / 2;
      springPos.array.set([rin * c, rin * sn, z0, rin * c, rin * sn, z1, rout * c, rout * sn, z1, rout * c, rout * sn, z0], b);
    }
    springPos.needsUpdate = true; sp.geo.computeVertexNormals(); sp.geo.computeBoundingSphere();
  }

  const Wd = (x, y, z) => mv.localToWorld(V(x, y, z));
  return {
    root, caseG, mv, rotorG, W: Wd,
    /** st: phi (case angle), beta (rotor angle relative to the case), wound (cumulative |d beta|), s (spring 0..1; the barrel follows),
     *  bal (balance angle), back (0 on .. 1 lifted away), ghost (rotor see-through 0..1), engaged (+1 A, -1 B, 0 none), engA (glow 0..1), arrows (0..1), tiltX */
    set(st) {
      root.updateMatrixWorld(true);
      tilt.rotation.set(st.tiltX || 0, 0, 0);
      caseG.rotation.z = st.phi;
      rotorG.rotation.z = st.beta;
      const thP0 = st.beta, thA = mesh(thP0, G.P0.z, G.A.z, aA), thB = mesh(thA, G.A.z, G.B.z, aAB);
      rev[0].up.rotation.z = thA; rev[1].up.rotation.z = thB;
      const thR = 0.2 + K_R * st.wound;
      gR.rotation.z = thR; gpR.rotation.z = thR * 1.0 + 0.1;
      rev[0].pn.rotation.z = mesh(thR, G.R.z, G.pA.z, ang(R, A)); rev[1].pn.rotation.z = mesh(thR, G.R.z, G.pA.z, ang(R, B));
      const thW = mesh(thR + 0.1, G.pR.z, G.W.z, aRW); ratchet.rotation.z = thW;
      setSpring(st.s, thW);
      barrel.rotation.z = thW + TAU * (BARREL.N0 + BARREL.dN * st.s);   // outer end hooked to the barrel wall
      const eA = st.engaged > 0 ? 1 : 0, eB = st.engaged < 0 ? 1 : 0;
      rev[0].clutch.material.opacity = 0.25 + 0.75 * eA * (st.engA ?? 1); rev[1].clutch.material.opacity = 0.25 + 0.75 * eB * (st.engA ?? 1);
      rev[0].gl.material.opacity = 0.55 * eA * (st.engA ?? 0); rev[1].gl.material.opacity = 0.55 * eB * (st.engA ?? 0);
      bal.rotation.z = st.bal || 0;
      const bk = st.back ?? 1; back.position.set(0, 9 * bk, WT.zB + 0.1 + 1.5 * bk); back.visible = bk < 0.999;
      const bo = 1 - (st.back ?? 1); backM.opacity = bo; backN.opacity = bo; glassM.opacity = 0.3 * bo;
      const gh = st.ghost || 0; rotorM.opacity = 1 - 0.93 * gh; rimM.opacity = 1 - 0.85 * gh; engM.opacity = 1 - 0.9 * gh; bearM.opacity = 1 - 0.75 * gh; capM.opacity = 1 - 0.85 * gh; rotorM.depthWrite = gh < 0.05; rimM.depthWrite = gh < 0.05; for (const m of [plateR, rimR, hubR, gP0]) m.castShadow = gh < 0.3;
      arrowM.opacity = st.arrows || 0;
      root.updateMatrixWorld(true);
      const wp = o => o.getWorldPosition(V(0, 0, 0));
      return {
        rotorHub: Wd(0, 0, WT.rotorZ + 0.3), rotorRim: rotorG.localToWorld(V(0, -WT.rotorR + 0.3, 0.3)), com: wp(comG),
        rimPt: (a, r = WT.rotorR) => rotorG.localToWorld(V(r * Math.cos(a), r * Math.sin(a), 0.31)),
        caseRim: a => caseG.localToWorld(V((WT.Rc + 0.15) * Math.cos(a), (WT.Rc + 0.15) * Math.sin(a), WT.zB)),
        caseArc: (a, r = WT.Rc + 0.55) => tilt.localToWorld(V(r * Math.cos(a), r * Math.sin(a), WT.zB)),
        revA: Wd(A[0], A[1], Z.A[0] + 0.1), revB: Wd(B[0], B[1], Z.A[0] + 0.1), redR: Wd(R[0], R[1], Z.R[0] + 0.1),
        ratchet: Wd(W[0] + 0.3, W[1] + 0.25, Z.W[0] + 0.1), barrel: Wd(W[0] - 0.55, W[1] - 0.55, 0.45), spring: Wd(W[0] + 0.62, W[1] - 0.2, 0.45),
        balance: Wd(POS.BAL[0] - 0.55, POS.BAL[1] - 0.2, 0.6), pivot: Wd(0, 0, WT.rotorZ + 0.3), centre: Wd(0, 0, 0),
      };
    },
  };
}

/** small café wrist-watch: case + dial facing local +z, strap round the wrist (local y = forearm axis) */
export function buildWristWatch() {
  const g = new THREE.Group();
  const steel = flat('#C9D2DA', { metalness: 0.4, roughness: 0.35 }), strap = flat('#3F3129');
  const cs = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.014, 20), steel)); cs.rotation.x = Math.PI / 2; g.add(cs);
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.025, 20), flat('#F1ECDF')); dial.position.z = 0.0075; g.add(dial);
  const hand1 = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.018, 0.001), basic(PAL.ink)); hand1.position.set(0, 0.008, 0.0085); g.add(hand1);
  const hand2 = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.013, 0.001), basic(PAL.ink)); hand2.position.set(0.005, -0.002, 0.0086); hand2.rotation.z = 2.0; g.add(hand2);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.004, 8), basic(PAL.lime)); dot.position.set(0, 0.019, 0.0087); g.add(dot);
  const band = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.039, 0.026, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#3F3129', side: THREE.DoubleSide, flatShading: true })));
  band.position.z = -0.036; g.add(band);   // around the wrist (axis = local y)
  return g;
}
