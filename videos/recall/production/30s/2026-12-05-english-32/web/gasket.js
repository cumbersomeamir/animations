// english-32 props: the giant fridge-door gasket cut-away. A gasket strip runs vertically (along y) between the door's inner liner and the
// steel cabinet face; its top end is cut so the profile shows (x–z plane): the mounting dart in the door, the hollow flexible bellows, the
// magnet pocket and the flexible magnet strip inside it (with alternating pole stripes on its face), plus short field-line arcs between
// neighbouring stripes, the steel cabinet face, the door (lime outer skin, foam, liner), cold air particles inside; and the small lime
// fridge the performer opens in the café.
//
// Mechanism: see web/choreo.js and docs/SOURCES.md. Proportions, pole count, gaps and speeds are illustrative.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

export const GK = {
  y0: -7.0, y1: 2.6,              // gasket strip length (cut end at y1)
  doorShut: 1.62,                 // door liner face z when shut (gasket compressed against the cabinet)
  bellowsZ: 0.62,                 // bellows nominal height (z) when relaxed
  pocketH: 0.5, pocketW: 1.25,    // magnet pocket (z height, x width)
  magW: 1.05, magH: 0.26, poles: 4,
  cabinetW: 4.0,
};

/** gasket profile (outer closed path, x–z) for a given gap g between the pocket face and the cabinet (0 = touching) and door z */
function profilePts(doorZ, pocketZ) {
  // pocket bottom at z = pocketZ (>= 0); bellows between pocket top (pocketZ + pocketH) and the mount (doorZ - 0.18)
  const pw = GK.pocketW / 2, top = pocketZ + GK.pocketH, mount = doorZ - 0.18, span = Math.max(0.15, mount - top);
  const bw = 0.78 + 0.22 * Math.min(1, 0.55 / span);   // bellows bulges wider when squashed
  const P = [];
  P.push([-pw, pocketZ + 0.06], [-pw + 0.06, pocketZ], [pw - 0.06, pocketZ], [pw, pocketZ + 0.06], [pw, top]);
  P.push([bw, top + span * 0.35], [0.5, mount - 0.02], [0.3, mount], [0.3, doorZ + 0.25], [0.12, doorZ + 0.4]);   // right wall up into the dart
  P.push([-0.12, doorZ + 0.4], [-0.3, doorZ + 0.25], [-0.3, mount], [-0.5, mount - 0.02], [-bw, top + span * 0.35], [-pw, top]);
  return { P, top, mount, span, bw };
}
function profileHolePts(doorZ, pocketZ) {   // the bellows' hollow (inside wall, ~0.07 thick)
  const { top, mount, span, bw } = profilePts(doorZ, pocketZ), t = 0.07;
  return [[-GK.pocketW / 2 + t, top + 0.02], [GK.pocketW / 2 - t, top + 0.02], [bw - t, top + span * 0.35], [0.45, mount - 0.08], [-0.45, mount - 0.08], [-bw + t, top + span * 0.35]];
}

export function buildGiantGasket(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const steel = flat('#EEF2F5', { metalness: 0.5, roughness: 0.3, emissive: '#9FB0BA', emissiveIntensity: 0.25 }), steelEdge = flat('#8F979D', { metalness: 0.5, roughness: 0.4 });
  const lime = flat(PAL.lime), foam = flat('#3F3A32'), liner = flat('#C9CCC4');
  const rubber = flat('#EEF0EA', { roughness: 0.75, side: THREE.DoubleSide, transparent: true, opacity: 1 }), rubberCut = flat('#D6D9D2', { roughness: 0.8, side: THREE.DoubleSide });
  const magM = flat('#3A4046', { roughness: 0.6, emissive: PAL.lime, emissiveIntensity: 0 });
  const nM = new THREE.MeshBasicMaterial({ color: '#F06A5B', toneMapped: false }), sM = new THREE.MeshBasicMaterial({ color: '#5BA8F0', toneMapped: false });
  const L = GK.y1 - GK.y0, yc = (GK.y0 + GK.y1) / 2;

  // cabinet: steel front flange (front surface z = 0) only from x = -0.95 outward; behind it the insulated wall; x < -0.95 is the cold
  // interior (open). All parts are cut at the same plane y = y1 so the section reads as one drawing.
  const cab = new THREE.Group(); G.add(cab);
  const cx0 = -0.95, cx1 = 2.2, cw = cx1 - cx0, ccx = (cx0 + cx1) / 2;
  const face = shadow(box(cw, L, 0.12, steel)); face.position.set(ccx, yc, -0.06); cab.add(face);
  const wrap = shadow(box(0.12, L, 1.5, steel)); wrap.position.set(cx0 + 0.06, yc, -0.75); cab.add(wrap);   // flange folding back into the cabinet
  const cabFoam = shadow(box(cw - 0.12, L, 1.38, foam)); cabFoam.position.set(ccx + 0.06, yc, -0.81); cab.add(cabFoam);
  const inLiner = shadow(box(0.08, L, 1.5, liner)); inLiner.position.set(cx0 - 0.04, yc, -0.75); cab.add(inLiner);
  // door (moves along z): liner face at z = door, foam, lime outer skin; spans the opening
  const door = new THREE.Group(); G.add(door);
  const dx0 = -2.4, dx1 = 2.2, dw = dx1 - dx0, dcx = (dx0 + dx1) / 2;
  const dl = shadow(box(dw, L, 0.1, liner)); dl.position.set(dcx, yc, 0.05); door.add(dl);
  const df = shadow(box(dw, L, 1.0, foam)); df.position.set(dcx, yc, 0.6); door.add(df);
  const ds = shadow(box(dw, L, 0.1, lime)); ds.position.set(dcx, yc, 1.15); door.add(ds);
  const dEdge = shadow(box(0.1, L, 1.2, lime)); dEdge.position.set(dx1 - 0.05, yc, 0.6); door.add(dEdge);
  // gasket: extruded profile (rebuilt when the shape changes); magnet strip inside the pocket
  const gasket = shadow(new THREE.Mesh(new THREE.BufferGeometry(), rubber)); G.add(gasket);
  const cap = new THREE.Mesh(new THREE.BufferGeometry(), rubberCut); G.add(cap);   // cut face drawn slightly darker
  const magnet = new THREE.Group(); G.add(magnet);
  const mag = shadow(box(GK.magW, L - 0.04, GK.magH, magM)); mag.position.y = yc; magnet.add(mag);
  // pole stripes on the cut end of the magnet (alternating across its width) + thin stripes on its cabinet-facing face
  const stripes = [];
  for (let i = 0; i < GK.poles; i++) {
    const w = GK.magW / GK.poles, x = -GK.magW / 2 + w * (i + 0.5);
    const sEnd = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, 0.012, GK.magH - 0.02), i % 2 ? sM : nM); sEnd.position.set(x, GK.y1 - 0.01, 0); magnet.add(sEnd);
    const sFace = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, L - 0.1, 0.012), (i % 2 ? sM : nM).clone()); sFace.material.transparent = true; sFace.material.opacity = 0; sFace.position.set(x, yc, -GK.magH / 2 - 0.007); magnet.add(sFace);
    stripes.push(sFace);
  }
  // field-line arcs between neighbouring stripes, on the cut plane (top), dipping into the steel
  const arcM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0, depthTest: false });
  const arcs = [];
  for (let i = 0; i < GK.poles - 1; i++) {
    const w = GK.magW / GK.poles, xa = -GK.magW / 2 + w * (i + 0.5), xb = xa + w;
    const pts = []; for (let k = 0; k <= 16; k++) { const u = k / 16, a = Math.PI * u; pts.push(V(xa + (xb - xa) * u, 0, -Math.sin(a) * w * 0.55)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.025, 6, false), arcM); tube.renderOrder = 40; arcs.push(tube); magnet.add(tube);
  }
  // cold air particles (inside the cabinet opening, x < -1) and leak particles through the gap
  const coldM = new THREE.MeshBasicMaterial({ color: '#BFE6FA', transparent: true, opacity: 0.0, toneMapped: false, depthWrite: false });
  const interior = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ color: '#2F5A73', transparent: true, opacity: 0.0, depthWrite: false })); interior.rotation.x = -Math.PI / 2; interior.position.set(-1.75, GK.y1 + 0.003, -0.55); G.add(interior);
  const cold = []; for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), coldM); G.add(p); cold.push(p); }

  let geoKey = '';
  const P = {};
  function set(st) {
    const doorZ = st.door ?? GK.doorShut, pocketZ = Math.max(0, st.pocket ?? 0);
    door.position.z = doorZ;
    const key = doorZ.toFixed(3) + '|' + pocketZ.toFixed(3);
    if (key !== geoKey) {
      geoKey = key;
      const { P: outer } = profilePts(doorZ, pocketZ), hole = profileHolePts(doorZ, pocketZ);
      const sh = new THREE.Shape(outer.map(([x, z]) => new THREE.Vector2(x, -z)));
      const h = new THREE.Path(hole.map(([x, z]) => new THREE.Vector2(x, -z))); sh.holes.push(h);
      const mp = new THREE.Path(); const mw = GK.magW / 2 + 0.03, mz0 = pocketZ + 0.1, mz1 = mz0 + GK.magH + 0.06;
      mp.moveTo(-mw, -mz0); mp.lineTo(-mw, -mz1); mp.lineTo(mw, -mz1); mp.lineTo(mw, -mz0); mp.closePath(); sh.holes.push(mp);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: L, bevelEnabled: false, curveSegments: 6 });
      geo.rotateX(-Math.PI / 2); geo.translate(0, GK.y0, 0);   // shape (x, -z) extruded along +y
      gasket.geometry.dispose(); gasket.geometry = geo;
      const cg = new THREE.ShapeGeometry(sh, 6); cg.rotateX(-Math.PI / 2); cg.translate(0, GK.y1 + 0.004, 0);
      cap.geometry.dispose(); cap.geometry = cg;
    }
    magnet.position.set(0, 0, pocketZ + 0.13 + GK.magH / 2);
    magM.emissiveIntensity = st.glowMag || 0;
    for (const s of stripes) s.material.opacity = st.poles || 0;
    arcs.forEach((a, i) => { a.material.opacity = (st.field || 0); a.position.y = GK.y1 + 0.02; });
    arcM.opacity = st.field || 0;
    // cold air: drifts out through the gap (x from inside to outside along +x at z ~ gap) when leaking, else swirls inside
    const leak = st.leak || 0, t = st.t || 0;
    cold.forEach((p, i) => {
      const ph = (t * 0.6 + i / cold.length) % 1, yy = GK.y1 - 0.6 - (i % 7) * 0.9;
      if (leak > 0.01) { p.position.set(-2.0 + 4.0 * ph, yy, Math.max(0.08, pocketZ * 0.5)); p.material.opacity = 0.75 * leak; }
      else { p.position.set(-1.9 + 0.25 * Math.sin(t * 2 + i), yy, 0.5 + 0.2 * Math.cos(t * 1.7 + i)); }
    });
    coldM.opacity = st.cold || 0; interior.material.opacity = 0.55 * (st.interior ?? 1);
    cab.visible = st.cabinet !== false; door.visible = st.doorVis !== false;
    rubber.opacity = 1 - 0.8 * (st.ghost || 0); rubber.depthWrite = (st.ghost || 0) < 0.05;
    Object.assign(P, { interior: V(-1.75, GK.y1, -0.55), magnet: V(0, GK.y1, pocketZ + 0.25), bellows: V(0.75, GK.y1, pocketZ + GK.pocketH + 0.3), face: V(-1.4, GK.y1 + 0.3, 0), door: V(0, GK.y1, doorZ + 0.6), gap: V(0, GK.y1, pocketZ / 2) });
  }
  return { group: G, set, P };
}

// ---------------------------------------------------------------- the small lime fridge (café): body + hinged door (hinge on the left)
export function buildSmallFridge(scene) {
  const g = new THREE.Group(); scene.add(g);
  const W = 0.24, H = 0.3, D = 0.24;
  const body = shadow(box(W, H, D, flat('#F2F3EF'))); body.position.y = H / 2; g.add(body);
  const inner = box(W - 0.03, H - 0.03, 0.01, flat('#BFD3DC')); inner.position.set(0, H / 2, D / 2 + 0.001); g.add(inner);
  const hinge = new THREE.Group(); hinge.position.set(-W / 2, 0, D / 2); g.add(hinge);
  const door = shadow(box(W, H, 0.03, flat(PAL.lime))); door.position.set(W / 2, H / 2, 0.016); hinge.add(door);
  const gasket = box(W - 0.01, H - 0.01, 0.006, flat('#EEF0EA')); gasket.position.set(W / 2, H / 2, -0.002); hinge.add(gasket);
  const handle = shadow(box(0.012, 0.12, 0.02, flat(PAL.ink))); handle.position.set(W - 0.02, H / 2, 0.042); hinge.add(handle);
  g.userData.set = (open) => { hinge.rotation.y = -open; };   // open: radians
  g.userData.handleLocal = (open) => { const a = -open, x = (W - 0.02) * Math.cos(a) + 0.042 * Math.sin(a), z = -(W - 0.02) * Math.sin(a) + 0.042 * Math.cos(a); return V(-W / 2 + x, H / 2, D / 2 + z); };
  g.userData.set(0);
  return g;
}
