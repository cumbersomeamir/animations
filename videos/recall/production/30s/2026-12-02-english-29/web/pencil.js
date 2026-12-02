// english-29 props: the giant mechanical-pencil cut-away along the x axis (tip toward +x): an oversized graphite lead with a glowing
// lime rim at its point, the chuck (clutch) whose head is split into three jaws and tapered wider toward the front, the clamp ring
// that slides on that taper, the stop shoulder in the sleeve, the return spring around the chuck, a rubber lead retainer in the tip,
// the metal tip cone/pipe and the lime barrel cut in half; plus the small lime pencil the performer clicks in the café.
//
// Mechanism: see web/choreo.js and docs/SOURCES.md. Proportions are compressed (the real clutch sits much further from the tip),
// sizes, speeds and colours are illustrative, and makers vary (two-, three- or four-jaw chucks).
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };

export const PC = {
  leadR: 0.34,
  headX0: -1.7, headX1: 0.0, headR0: 0.82, headR1: 1.16,   // jaw head: tapered, wider at the front (x1)
  tubeX0: -7.0, tubeR: 0.62, tubeIn: 0.4,                  // chuck body
  slit: 0.16,                                             // slit between jaws (rad)
  ringL: 0.55, ringR: 1.42, ringIn: null,                 // clamp ring (inner radius follows the taper where it sits)
  gap: 0.55,                                              // ring-to-stop gap at rest (= lead advance per click, illustrative)
  over: 0.5,                                              // chuck over-travel after the ring stops (jaws open)
  springX0: -6.4, springSeat: -2.7,                       // spring between a collar on the chuck (rear) and a fixed seat
  barrelIn: 1.75, barrelOut: 1.95, barrelX0: -8.5, barrelX1: 2.2,
  retainerX: 2.75, tipX0: 2.0, tipX1: 4.2,                // rubber retainer; metal tip cone/pipe
};
PC.ringRest = PC.headX1 - PC.ringL / 2 - 0.12;   // ring centre on the chuck at rest (on the wide part: jaws squeezed shut)
PC.stopX = PC.ringRest + PC.ringL / 2 + PC.gap;   // stop shoulder: the ring's front face reaches it after `gap` of travel

/** solid sector of a (possibly tapered) tube around the x axis: angles a0..a1, x0..x1, inner r, outer r(x) */
function sectorGeom(a0, a1, x0, x1, rIn, rOut0, rOut1, na = 10) {
  const pos = [], P = (r, a, x) => [x, r * Math.cos(a), r * Math.sin(a)];
  const quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < na; i++) {
    const u = a0 + (a1 - a0) * i / na, w = a0 + (a1 - a0) * (i + 1) / na;
    quad(P(rOut0, u, x0), P(rOut0, w, x0), P(rOut1, w, x1), P(rOut1, u, x1));   // outer (tapered)
    quad(P(rIn, u, x0), P(rIn, u, x1), P(rIn, w, x1), P(rIn, w, x0));           // inner
    quad(P(rIn, u, x1), P(rOut1, u, x1), P(rOut1, w, x1), P(rIn, w, x1));      // front face
    quad(P(rIn, u, x0), P(rIn, w, x0), P(rOut0, w, x0), P(rOut0, u, x0));      // back face
  }
  for (const [a, s] of [[a0, 1], [a1, -1]]) {
    const q = [P(rIn, a, x0), P(rOut0, a, x0), P(rOut1, a, x1), P(rIn, a, x1)];
    if (s > 0) quad(q[0], q[3], q[2], q[1]); else quad(...q);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
function helixX(x0, x1, R, turns, wire) {
  const pts = [], N = Math.round(turns * 24);
  for (let i = 0; i <= N; i++) { const u = i / N, a = u * turns * Math.PI * 2; pts.push(V(x0 + (x1 - x0) * u, R * Math.cos(a), R * Math.sin(a))); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, wire, 6, false);
}

export function buildGiantPencil(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const graphite = flat('#3B4148', { metalness: 0.35, roughness: 0.45 });
  const brass = flat('#CDAA62', { metalness: 0.55, roughness: 0.32, side: THREE.DoubleSide });
  const brassDark = flat('#9C7A3C', { metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide });
  const steel = flat('#C3C8CC', { metalness: 0.6, roughness: 0.3 });
  const ringM = flat('#D9DDE0', { metalness: 0.65, roughness: 0.25, emissive: PAL.lime, emissiveIntensity: 0, side: THREE.DoubleSide });
  const lime = flat(PAL.lime, { side: THREE.DoubleSide }), inner = flat('#3E4A30', { side: THREE.BackSide });
  const rubber = flat('#5B3A34', { roughness: 0.7, emissive: PAL.lime, emissiveIntensity: 0 });
  const springM = flat('#AEB4B9', { metalness: 0.7, roughness: 0.3, emissive: PAL.lime, emissiveIntensity: 0 });
  const glowM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0.9 });

  // barrel: back half (z < 0) + stop shoulder + spring seat
  const half = [Math.PI / 2, Math.PI];   // thetaStart/length: the z < 0 half after rotating the cylinder axis onto x
  const mkHalfTube = (r, x0, x1, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, x1 - x0, 40, 1, true, ...half), m); c.rotation.z = -Math.PI / 2; c.position.x = (x0 + x1) / 2; return c; };
  const barrel = new THREE.Group(); G.add(barrel);
  barrel.add(shadow(mkHalfTube(PC.barrelOut, PC.barrelX0, PC.barrelX1, lime)), mkHalfTube(PC.barrelIn, PC.barrelX0, PC.barrelX1, inner));
  const shoulder = shadow(new THREE.Mesh(sectorGeom(Math.PI, Math.PI * 2, PC.stopX, PC.stopX + 0.35, 1.32, PC.barrelIn, PC.barrelIn), flat('#6F8A3A', { side: THREE.DoubleSide }))); barrel.add(shoulder);
  const seat = shadow(new THREE.Mesh(sectorGeom(Math.PI, Math.PI * 2, PC.springSeat - 0.25, PC.springSeat, PC.tubeR + 0.08, PC.barrelIn, PC.barrelIn), flat('#6F8A3A', { side: THREE.DoubleSide }))); barrel.add(seat);
  // tip: cone + pipe (back half) and the rubber retainer ring (full)
  const tip = new THREE.Group(); G.add(tip);
  const cone = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PC.barrelOut, 0.62, 1.4, 40, 1, true, ...half), steel)); cone.material = steel.clone(); cone.material.side = THREE.DoubleSide; cone.rotation.z = -Math.PI / 2; cone.position.x = PC.tipX0 + 0.7; tip.add(cone);
  const pipe = shadow(mkHalfTube(0.6, PC.tipX0 + 1.4, PC.tipX1, steel)); pipe.material = steel.clone(); pipe.material.side = THREE.DoubleSide; tip.add(pipe);
  const retainer = shadow(new THREE.Mesh(new THREE.TorusGeometry(PC.leadR + 0.12, 0.14, 8, 24), rubber)); retainer.rotation.y = Math.PI / 2; retainer.position.x = PC.retainerX; tip.add(retainer);
  // lead (moves along x): long graphite rod + glowing rim at the point
  const lead = new THREE.Group(); G.add(lead);
  const rod = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PC.leadR, PC.leadR, 20, 16), graphite)); rod.rotation.z = -Math.PI / 2; rod.position.x = -10; lead.add(rod);
  const point = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PC.leadR * 0.55, PC.leadR, 0.35, 16), graphite)); point.rotation.z = -Math.PI / 2; point.position.x = 0.175; lead.add(point);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(PC.leadR * 0.55, 0.045, 6, 24), glowM); rim.rotation.y = Math.PI / 2; rim.position.x = 0.35; lead.add(rim);
  const face = new THREE.Mesh(new THREE.CircleGeometry(PC.leadR * 0.55, 16), new THREE.MeshBasicMaterial({ color: '#E9FFB0', toneMapped: false, transparent: true, opacity: 0.85 })); face.rotation.y = Math.PI / 2; face.position.x = 0.352; lead.add(face);
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c2 = cv.getContext('2d'); const gr = c2.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, 'rgba(232,255,170,0.95)'); gr.addColorStop(0.25, 'rgba(199,243,107,0.55)'); gr.addColorStop(1, 'rgba(199,243,107,0)'); c2.fillStyle = gr; c2.fillRect(0, 0, 128, 128);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    sp.scale.set(1.5, 1.5, 1); sp.position.x = 0.42; sp.renderOrder = 30; lead.add(sp); lead.userData.halo = sp; }
  // the sliver: the length fed by one click, shown as a lime band just behind the point (payoff)
  const sliverM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0, depthWrite: false });
  const sliverBand = new THREE.Mesh(new THREE.CylinderGeometry(PC.leadR + 0.03, PC.leadR + 0.03, PC.gap, 16), sliverM); sliverBand.rotation.z = -Math.PI / 2; sliverBand.position.x = -PC.gap / 2; sliverBand.renderOrder = 25; lead.add(sliverBand);
  // the ring's free travel (ring front at rest -> stop shoulder), shown as a translucent lime band (payoff)
  const gapM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const gapBand = new THREE.Mesh(new THREE.CylinderGeometry(PC.ringR + 0.02, PC.ringR + 0.02, PC.gap, 32, 1, true), gapM); gapBand.rotation.z = -Math.PI / 2;
  gapBand.position.x = PC.ringRest + PC.ringL / 2 + PC.gap / 2; gapBand.renderOrder = 24; G.add(gapBand);
  // chuck: body tube (full) + collar + three jaws (each a hinged group)
  const chuck = new THREE.Group(); G.add(chuck);
  const body = shadow(new THREE.Mesh(sectorGeom(0, Math.PI * 2, PC.tubeX0, PC.headX0, PC.tubeIn, PC.tubeR, PC.tubeR, 24), brassDark)); chuck.add(body);
  const collar = shadow(new THREE.Mesh(sectorGeom(0, Math.PI * 2, PC.springX0 - 0.3, PC.springX0, PC.tubeIn, PC.tubeR + 0.3, PC.tubeR + 0.3, 24), brassDark)); chuck.add(collar);
  const jaws = [0, 1, 2].map(j => {
    const a0 = j * Math.PI * 2 / 3 + PC.slit / 2 + Math.PI / 2, a1 = a0 + Math.PI * 2 / 3 - PC.slit;
    const hinge = new THREE.Group(); const am = (a0 + a1) / 2; hinge.position.set(PC.headX0, PC.tubeR * Math.cos(am), PC.tubeR * Math.sin(am)); chuck.add(hinge);
    const jm = shadow(new THREE.Mesh(sectorGeom(a0, a1, PC.headX0, PC.headX1, PC.leadR, PC.headR0, PC.headR1, 10), brass)); jm.position.copy(hinge.position).multiplyScalar(-1); hinge.add(jm);
    // grip ridges on the inner face (dark lines)
    return { hinge, am };
  });
  // clamp ring: full ring on the taper (moves along x)
  const ring = new THREE.Group(); G.add(ring);
  const ringMesh = shadow(new THREE.Mesh(sectorGeom(0, Math.PI * 2, -PC.ringL / 2, PC.ringL / 2, PC.headR1 + 0.02, PC.ringR, PC.ringR, 32), ringM)); ring.add(ringMesh);
  const ringCutM = flat('#9AA2A8', { side: THREE.DoubleSide });
  // spring (rebuilt when its length changes)
  const spring = shadow(new THREE.Mesh(new THREE.BufferGeometry(), springM)); G.add(spring); let springKey = '';

  const P = {};
  function set(st) {
    const cx = st.chuck, open = st.open || 0, rx = st.ring;   // chuck offset, jaw opening 0..1, ring centre (absolute x)
    chuck.position.x = cx;
    for (const j of jaws) { j.hinge.rotation.set(0, 0, 0); const ax = V(0, -Math.sin(j.am), Math.cos(j.am)); j.hinge.quaternion.setFromAxisAngle(ax, 0.075 * open); }
    ring.position.x = rx;
    lead.position.x = st.lead;
    ringM.emissiveIntensity = st.glowRing || 0; rubber.emissiveIntensity = st.glowRetainer || 0; springM.emissiveIntensity = st.glowSpring || 0;
    glowM.opacity = 0.9 * (st.tipGlow ?? 1); face.material.opacity = 0.85 * (st.tipGlow ?? 1); lead.userData.halo.material.opacity = st.halo ?? (st.tipGlow ?? 1); lead.userData.halo.scale.setScalar(st.haloSize || 1.5);
    barrel.visible = st.barrel !== false; tip.visible = st.tip !== false; sliverM.opacity = 0.75 * (st.sliver || 0); gapM.opacity = 0.55 * (st.gapGlow || 0);
    const x0 = PC.springX0 + cx, x1 = PC.springSeat - 0.25, key = (x1 - x0).toFixed(3);
    if (key !== springKey) { springKey = key; spring.geometry.dispose(); spring.geometry = helixX(x0, x1, PC.tubeR + 0.22, 7, 0.07); }
    Object.assign(P, { chuckX: cx, ringX: rx, leadX: st.lead });
  }
  return { group: G, set, P, lead, chuck, ring };
}

// ---------------------------------------------------------------- the small lime pencil (café); origin at the barrel middle, tip toward -y
export function buildSmallPencil(scene) {
  const g = new THREE.Group(); scene.add(g);
  const L = 0.14, r = 0.0045;
  const barrel = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), flat(PAL.lime))); g.add(barrel);   // hex-ish barrel
  const cone = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, 0.0012, 0.016, 10), flat('#C3C8CC', { metalness: 0.5 }))); cone.position.y = -L / 2 - 0.008; g.add(cone);
  const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.00045, 0.00045, 0.01, 6), flat('#3B4148')); g.add(lead);
  const btn = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r * 0.8, 0.012, 10), flat(PAL.ink))); g.add(btn);
  const clip = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.045, 0.0022), flat('#C3C8CC', { metalness: 0.5 }))); clip.position.set(0, L / 2 - 0.028, r + 0.0015); g.add(clip);
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 10, 8), new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0 })); g.add(spark);
  g.userData.set = (out, press, glow = 0) => {   // out: lead showing beyond the tip (m); press 0..1; glow: lime flash at the lead point
    lead.position.y = -L / 2 - 0.016 - out / 2 + 0.004; lead.scale.y = Math.max(0.05, (out + 0.008) / 0.01);
    spark.position.y = -L / 2 - 0.012 - out; spark.material.opacity = 0.9 * glow; spark.scale.setScalar(0.6 + 0.8 * glow);
    btn.position.y = L / 2 + 0.006 - 0.003 * press;
  };
  g.userData.set(0.002, 0);
  return g;
}
