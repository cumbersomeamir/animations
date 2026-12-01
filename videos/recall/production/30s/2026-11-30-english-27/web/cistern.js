// english-27 props: a classic float-arm cistern valve. The giant cut-away (ceramic tank open at the front, water whose level is set
// per shot, the inlet riser and a brass valve body cut in half with the nozzle seat, a plunger with a black washer, the pivoted lever:
// a short end on the plunger and a long brass arm with a joint to a lime hollow float; the falling stream with ripples; an overflow
// pipe; the flush flapper; the lime fill line) and a restroom (tiled wall, bowl, a small low-level cistern with its lid off, lime lever).
//
// Mechanism (ball-cock patents: Circle Valve Co. US 2,756,769; W. S. Rice US 1,067,273; J. H. McPartland US 1,839,042; E. S. Stack
// US 1,038,014; Super Star Toilet System US 8,276,610; E. W. Flieder US 3,024,799; US EPA WaterSense at Work 3.1): a float at the end of
// an arm pivoted to the valve housing; the other end of the arm presses a small plunger with a sealing washer against the valve seat;
// the float rises with the water and the valve gradually closes, against the inlet pressure; leverage reduces the force needed; when the
// level falls the float drops and the valve opens; a jointed arm (or adjusting the float lower) sets a lower level. Sizes, speeds and
// colours are illustrative; modern float-cup and diaphragm valves differ.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

// ---------------------------------------------------------------- mechanism constants (giant units)
export const CS = {
  W: 4.2, H: 3.8, D: 1.7, wall: 0.16,
  pivot: [-1.272, 3.32],       // lever pivot (x, y)
  shortL: 0.4,                 // pivot -> plunger pin (points down when the arm is level)
  jointL: 1.35, armL: 2.6,     // pivot -> arm joint; pivot -> float centre (along a straight arm)
  floatR: 0.42, ride: 0.12,    // float radius; its centre rides this far above the surface
  valveY: 2.95, seatX: -1.17,  // valve axis height; nozzle mouth (faces -x)
  bodyX0: -1.98, bodyX1: -0.98, bodyR: 0.22,
  plungerR: 0.17, plungerL: 0.34, washerT: 0.05,
  thMin: -0.85,                // arm stop (float hanging when the tank is low)
  riserX: -0.95, overflowX: 1.8, overflowTop: 3.15, flapX: 0.15, spoutX: -1.72, leverZ: 0.2,
};
CS.thShut = -0.3;              // the washer meets the seat with the arm sloping down to the float (valve above the water)
CS.gapAt = th => Math.max(0, CS.shortL * (Math.sin(CS.thShut) - Math.sin(Math.min(th, CS.thShut))));
CS.gapMax = CS.gapAt(CS.thMin);
/** float centre for arm angle th (rad, + = float end up) and joint bend (rad, + = outer arm bent down) */
export function floatCentre(th, bend = 0) {
  const [px, py] = CS.pivot, jx = px + CS.jointL * Math.cos(th), jy = py + CS.jointL * Math.sin(th), L2 = CS.armL - CS.jointL;
  return [jx + L2 * Math.cos(th - bend), jy + L2 * Math.sin(th - bend), jx, jy];
}
/** arm angle for a water level h: the float rides on the water until the washer seats (then the arm stops) */
export function armForLevel(h, bend = 0) {
  const want = h + CS.ride, y = th => floatCentre(th, bend)[1];
  if (y(CS.thMin) >= want) return CS.thMin;
  if (y(CS.thShut) <= want) return CS.thShut;
  let a = CS.thMin, b = CS.thShut;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (y(m) < want) a = m; else b = m; }
  return (a + b) / 2;
}
/** water level at which the valve shuts for a given bend */
export const shutLevel = (bend = 0) => floatCentre(CS.thShut, bend)[1] - CS.ride;

// ---------------------------------------------------------------- the cistern (giant cut-away, or small and closed)
export function buildCistern(scene, origin, { scale = 1, cut = true } = {}) {
  const G = new THREE.Group(); G.position.set(...origin); G.scale.setScalar(scale); scene.add(G);
  const { W, H, D, wall } = CS;
  const ceramic = flat('#EEF0EA'), ceramicIn = flat('#DCE2DC'), cutM = flat('#C9CFC9');
  const brass = flat('#C9A25A', { metalness: 0.45, roughness: 0.4 }), brassDark = flat('#9C7A3C', { metalness: 0.4, roughness: 0.45 });
  const pvc = flat('#B9C2C7'), rubber = flat('#1E2124', { roughness: 0.6 }), limeM = flat(PAL.lime), limeIn = flat('#7F9C3C', { side: THREE.BackSide });
  const waterM = new THREE.MeshStandardMaterial({ color: '#6FB7D9', transparent: true, opacity: 0.4, roughness: 0.15, depthWrite: false, side: THREE.DoubleSide });
  const surfM = new THREE.MeshStandardMaterial({ color: '#A8DAF0', transparent: true, opacity: 0.55, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide });
  const streamM = new THREE.MeshStandardMaterial({ color: '#D2F0FB', transparent: true, opacity: 0.85, roughness: 0.1, depthWrite: false, emissive: '#7CC6E6', emissiveIntensity: 0.45 });

  // tank: floor, back, sides (+ front wall when closed); cut faces drawn slightly darker
  const add = (m, x, y, z) => { m.position.set(x, y, z); G.add(shadow(m)); return m; };
  add(box(W + 2 * wall, wall, D + wall, ceramic), 0, -wall / 2, -wall / 2);
  add(box(W + 2 * wall, H, wall, ceramic), 0, H / 2, -D / 2 - wall / 2);
  for (const sx of [-1, 1]) add(box(wall, H, D + wall, ceramic), sx * (W / 2 + wall / 2), H / 2, -wall / 2);
  const inner = add(box(W - 0.02, H - 0.02, 0.01, ceramicIn), 0, H / 2, -D / 2 + 0.005); inner.receiveShadow = true;
  if (cut) {
    for (const sx of [-1, 1]) add(box(wall, H, 0.012, cutM), sx * (W / 2 + wall / 2), H / 2, D / 2 + 0.006);
    add(box(W + 2 * wall, wall, 0.012, cutM), 0, -wall / 2, D / 2 + 0.006);
    add(box(W + 2 * wall + 0.1, 0.2, D / 2 + wall + 0.05, ceramic), 0, H + 0.1, -D / 4 - wall / 2);   // lid, back half
  } else {
    add(box(W + 2 * wall, H, wall, ceramic), 0, H / 2, D / 2 + wall / 2);
  }
  // fill lines (lime dashes on the back wall): the shut level, and a lower one for the adjusted float
  const mkLine = (y, color) => { const g = new THREE.Group(); for (let x = -W / 2 + 0.15; x < W / 2 - 0.1; x += 0.3) { const d = box(0.18, 0.05, 0.02, new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: 1 })); d.position.set(x + 0.09, y, -D / 2 + 0.02); g.add(d); } G.add(g); return g; };
  const line1 = mkLine(shutLevel(0), PAL.lime), line2 = mkLine(shutLevel(0.36), PAL.lime); line2.visible = false;

  // water + surface + stream + ripples
  const water = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 1, D - 0.02), waterM); water.renderOrder = 10; G.add(water);
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.02, D - 0.02), surfM); surf.rotation.x = -Math.PI / 2; surf.renderOrder = 11; G.add(surf);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 12, 1, true), streamM); stream.renderOrder = 12; G.add(stream);
  const ripples = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.015, 4, 24), new THREE.MeshBasicMaterial({ color: '#D8F1FB', transparent: true, opacity: 0.6, depthWrite: false })); r.rotation.x = Math.PI / 2; r.renderOrder = 13; G.add(r); return r; });

  // inlet riser (through the floor) + elbow into the valve's right end + nozzle
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, CS.valveY + 0.75, 14), pvc), CS.riserX, (CS.valveY - 0.75) / 2, 0);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), pvc), CS.riserX, CS.valveY, 0);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, CS.riserX - CS.seatX, 14), brassDark); nozzle.rotation.z = Math.PI / 2; add(nozzle, (CS.riserX + CS.seatX) / 2, CS.valveY, 0);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.045, 12), rubber); mouth.rotation.y = -Math.PI / 2; add(mouth, CS.seatX - 0.002, CS.valveY, 0);
  // valve body: brass tube along x, cut in half (back half) when cut-away
  const bodyLen = CS.bodyX1 - CS.bodyX0, brassDS = brass.clone(), brassDarkDS = brassDark.clone(); brassDS.side = brassDarkDS.side = THREE.DoubleSide;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(CS.bodyR, CS.bodyR, bodyLen, 24, 1, true, cut ? Math.PI / 2 : 0, cut ? Math.PI : Math.PI * 2), brassDS);
  body.rotation.z = Math.PI / 2; add(body, (CS.bodyX0 + CS.bodyX1) / 2, CS.valveY, 0);
  const capL = new THREE.Mesh(new THREE.CircleGeometry(CS.bodyR, 24, cut ? Math.PI / 2 : 0, cut ? Math.PI : Math.PI * 2), brassDarkDS); capL.rotation.y = -Math.PI / 2; add(capL, CS.bodyX0, CS.valveY, 0);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.22, 12), brassDark), CS.spoutX, CS.valveY - CS.bodyR - 0.08, 0);
  // plunger + washer (move along x), pivot pin, lever (short end + long arm with a joint), float
  const plunger = new THREE.Group(); G.add(plunger);
  { const p = shadow(new THREE.Mesh(new THREE.CylinderGeometry(CS.plungerR, CS.plungerR, CS.plungerL, 18), brassDark)); p.rotation.z = Math.PI / 2; plunger.add(p);
    const wsh = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, CS.washerT, 18), rubber)); wsh.rotation.z = Math.PI / 2; wsh.position.x = CS.plungerL / 2 + CS.washerT / 2; plunger.add(wsh);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.12), rubber); slot.position.y = CS.plungerR; plunger.add(slot); }
  const pin = add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 12), brassDark), CS.pivot[0], CS.pivot[1], 0.1); pin.rotation.x = Math.PI / 2;
  const lever = new THREE.Group(); lever.position.set(CS.pivot[0], CS.pivot[1], CS.leverZ); G.add(lever);
  const shortBar = shadow(box(0.08, CS.shortL, 0.07, brass)); shortBar.position.y = -CS.shortL / 2; lever.add(shortBar);
  const hub = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.1, 14), brass)); hub.rotation.x = Math.PI / 2; lever.add(hub);
  const armIn = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, CS.jointL, 8), brass)); armIn.rotation.z = -Math.PI / 2; armIn.position.x = CS.jointL / 2; lever.add(armIn);
  const outer = new THREE.Group(); outer.position.x = CS.jointL; lever.add(outer);
  const knuckleM = flat('#C9A25A', { metalness: 0.45, roughness: 0.4, emissive: PAL.lime, emissiveIntensity: 0 });
  outer.add(shadow(new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), knuckleM)));
  const L2 = CS.armL - CS.jointL - CS.floatR + 0.05;
  const armOut = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, L2, 8), brass)); armOut.rotation.z = -Math.PI / 2; armOut.position.x = L2 / 2; outer.add(armOut);
  const flt = new THREE.Group(); flt.position.x = CS.armL - CS.jointL; outer.add(flt);
  const fltFront = shadow(new THREE.Mesh(new THREE.SphereGeometry(CS.floatR, 20, 12, 0, Math.PI), limeM));          // z > 0 half
  const fltBack = shadow(new THREE.Mesh(new THREE.SphereGeometry(CS.floatR, 20, 12, Math.PI, Math.PI), limeM));     // z < 0 half
  const fltIn = new THREE.Mesh(new THREE.SphereGeometry(CS.floatR - 0.03, 20, 12, Math.PI, Math.PI), limeIn);
  const fltRim = new THREE.Mesh(new THREE.RingGeometry(CS.floatR - 0.03, CS.floatR, 24), flat('#A6CC52', { side: THREE.DoubleSide }));
  flt.add(fltFront, fltBack, fltIn, fltRim); fltIn.visible = fltRim.visible = false;
  // overflow pipe + flush flapper over the outlet
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, CS.overflowTop + 0.6, 14, 1, true), pvc), CS.overflowX, (CS.overflowTop - 0.6) / 2, -0.35);
  const ofRim = add(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 6, 16), pvc), CS.overflowX, CS.overflowTop, -0.35); ofRim.rotation.x = Math.PI / 2;
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20), pvc), CS.flapX, 0.04, -0.1);
  const flapHinge = new THREE.Group(); flapHinge.position.set(CS.flapX, 0.1, -0.52); G.add(flapHinge);
  const flap = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.07, 20), flat('#7A2E2A', { roughness: 0.6 }))); flap.position.set(0, 0, 0.42); flapHinge.add(flap);

  const P = {};   // last applied state (for anchors)
  function set(st) {
    const h = Math.max(0.02, st.level), bend = st.bend || 0, th = armForLevel(h, bend), gap = CS.gapAt(th);
    water.scale.y = h; water.position.set(0, h / 2, 0); surf.position.set(0, h + 0.003, 0);
    lever.rotation.z = th; outer.rotation.z = -bend; knuckleM.emissiveIntensity = st.glowJoint || 0;
    const tipX = CS.pivot[0] + CS.shortL * Math.sin(th);
    plunger.position.set(tipX, CS.valveY, 0);   // pin in the plunger's slot; washer face at tipX + plungerL/2 + washerT
    const flow = st.flow != null ? st.flow : Math.sqrt(Math.min(1, gap / (CS.gapMax * 0.8)));
    const y0 = CS.valveY - CS.bodyR - 0.19, len = Math.max(0.01, y0 - h);
    stream.visible = flow > 0.01 && len > 0.02; stream.scale.set(0.11 * flow + 0.006, len, 0.11 * flow + 0.006); stream.position.set(CS.spoutX, y0 - len / 2, 0);
    ripples.forEach((r, i) => { const ph = ((st.t || 0) * 1.4 + i / 3) % 1; r.visible = stream.visible; r.scale.setScalar(0.12 + 0.6 * ph); r.material.opacity = 0.6 * (1 - ph) * flow; r.position.set(CS.spoutX, h + 0.01, 0); });
    flapHinge.rotation.x = -(st.flap || 0) * 1.1;
    fltFront.visible = !st.hollow; fltIn.visible = fltRim.visible = !!st.hollow;
    line1.visible = (st.line1 ?? 1) > 0.01; line1.children.forEach(d => { d.material.opacity = st.line1 ?? 1; });
    line2.visible = (st.line2 || 0) > 0.01; line2.children.forEach(d => { d.material.opacity = st.line2 || 0; });
    const fc = floatCentre(th, bend);
    Object.assign(P, { th, gap, flow, float: V(fc[0], fc[1], CS.leverZ), joint: V(fc[2], fc[3], CS.leverZ), tip: V(tipX, CS.valveY + CS.plungerR, 0.1) });
  }
  return { group: G, set, P };
}

// ---------------------------------------------------------------- restroom: tiled wall, floor, bowl, flush pipe, lid on the wall, lime lever
export function buildRestroom(scene, origin) {
  const R = new THREE.Group(); R.position.set(...origin); scene.add(R);
  const tile = flat('#D3E0D6'), grout = flat('#AFC0B4'), floorM = flat('#B7AE9F'), white = flat('#F2F3EF');
  const wallB = shadow(box(3.2, 2.6, 0.06, tile), false, true); wallB.position.set(0, 1.3, -0.33); R.add(wallB);
  for (let y = 0.15; y < 2.6; y += 0.15) { const gl = box(3.2, 0.008, 0.01, grout); gl.position.set(0, y, -0.295); R.add(gl); }
  for (let x = -1.6; x <= 1.6; x += 0.15) { const gl = box(0.008, 2.6, 0.01, grout); gl.position.set(x, 1.3, -0.295); R.add(gl); }
  const fl = shadow(box(3.2, 0.04, 2.6, floorM), false, true); fl.position.set(0, -0.02, 0.97); R.add(fl);
  const ped = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.3, 10), white)); ped.position.set(0.25, 0.15, 0.0); R.add(ped);
  const bowl = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.13, 14), white)); bowl.position.set(0.25, 0.36, 0.02); bowl.scale.z = 1.3; R.add(bowl);
  const seat = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 18), white)); seat.rotation.x = Math.PI / 2; seat.scale.y = 1.3; seat.position.set(0.25, 0.44, 0.02); R.add(seat);
  const pipe = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 8), white)); pipe.position.set(0.25, 0.6, -0.22); R.add(pipe);
  const lid = shadow(box(0.47, 0.025, 0.21, white)); lid.position.set(0.68, 0.6, -0.26); lid.rotation.set(-0.22, 0, 1.25); R.add(lid);
  const leverG = new THREE.Group(); R.add(leverG);
  const handle = shadow(box(0.08, 0.018, 0.02, flat(PAL.lime))); handle.position.x = -0.04; leverG.add(handle);
  const boss = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.02, 10), flat('#B9C2C7'))); boss.rotation.x = Math.PI / 2; leverG.add(boss);
  return { group: R, leverG };
}
