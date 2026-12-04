// english-31 props: the giant emergency-locking seat-belt retractor cut-away (spool axis along z): rear steel side plate and base, the
// spool carrying the wound webbing (roll radius and rotation follow the pay-out), the toothed lock (ratchet) wheel on the spool end, the
// big locking pawl on a pin, the belt-sensitive inertia disc (lags behind the spool on a sudden pull and cams the pawl in), the
// vehicle-sensitive ball sensor (a ball in a cup that tips a small lever), the rewind spring behind, the webbing up to the guide slot;
// plus the small desk demo retractor the performer tugs in the café.
//
// Mechanism: see web/choreo.js and docs/SOURCES.md. Generic and simplified; proportions, tooth counts, angles and speeds are illustrative.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

export const RT = {
  hub: 0.62, Rf: 1.5, Lmax: 9.0, webW: 1.1, webT: 0.05,
  wheelR: 1.78, teeth: 20, toothH: 0.24, wheelZ: 0.72,
  pawlPivot: [2.05, -1.45], pawlLen: 1.4, pawlRest: 0.0, pawlLock: 0.42,   // pawl rotates about z (rad, + = tip up into the teeth)
  discR: 0.9, discZ: 0.98, discTeeth: 24,
  slotY: 3.6, sensor: [-0.55, -1.75],
};
RT.k = (RT.Rf * RT.Rf - RT.hub * RT.hub) / RT.Lmax;
RT.R = L => Math.sqrt(Math.max(RT.hub * RT.hub, RT.Rf * RT.Rf - RT.k * Math.max(0, L)));
RT.rho = L => (2 / RT.k) * (RT.Rf - RT.R(L));   // spool rotation (rad, +) after L of webbing has been paid out

function ratchetShape(R, n, h) {   // saw-tooth wheel: steep face against pay-out rotation (+)
  const s = new THREE.Shape();
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    const p0 = [Math.cos(a0) * (R - h), Math.sin(a0) * (R - h)], p1 = [Math.cos(a1) * R, Math.sin(a1) * R];
    if (i === 0) s.moveTo(...p0); else s.lineTo(...p0);
    s.lineTo(...p1); s.lineTo(Math.cos(a1) * (R - h), Math.sin(a1) * (R - h));
  }
  s.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, RT.hub * 0.5, 0, Math.PI * 2, true); s.holes.push(hole);
  return s;
}
function spiralGeom(rho, rIn, rOut, n0, w) {
  const N = n0 + rho / (Math.PI * 2), segs = Math.ceil(N * 56), pos = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const s = i / segs, rr = rIn + (rOut - rIn) * Math.pow(s, 1 + 0.3 * Math.min(1, rho / 6)), a = Math.PI / 2 + s * (Math.PI * 2 * n0 + rho);
    for (const z of [-w / 2, w / 2]) pos.push(rr * Math.cos(a), rr * Math.sin(a), z);
    if (i < segs) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

export function buildGiantRetractor(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const steel = flat('#B9BEC2', { metalness: 0.55, roughness: 0.35 }), steelDark = flat('#6E767D', { metalness: 0.5, roughness: 0.4 });
  const plateM = flat('#2B3237', { metalness: 0.4, roughness: 0.55 }), ink = flat(PAL.ink);
  const webM = flat('#7D8A96', { roughness: 0.85, side: THREE.DoubleSide }), webEdge = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false });
  const wheelM = flat('#D9DDE0', { metalness: 0.6, roughness: 0.28, emissive: PAL.lime, emissiveIntensity: 0 });
  const pawlM = flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0 });
  const discM = flat('#E7B04A', { metalness: 0.35, roughness: 0.4, emissive: PAL.lime, emissiveIntensity: 0 });
  const springM = flat('#5C6670', { metalness: 0.6, roughness: 0.35, emissive: PAL.lime, emissiveIntensity: 0, side: THREE.DoubleSide });
  const ballM = flat('#D9DDE0', { metalness: 0.8, roughness: 0.15, emissive: PAL.lime, emissiveIntensity: 0 });

  // frame: rear side plate (x-y plane), base plate, guide slot bar at the top
  const plate = shadow(box(5.2, 7.6, 0.16, plateM)); plate.position.set(0.15, 0.4, -1.05); G.add(plate);
  const base = shadow(box(5.2, 0.16, 2.2, plateM)); base.position.set(0.15, -3.42, 0); G.add(base);
  const slot = shadow(box(2.2, 0.28, 1.6, flat('#1E2328', { metalness: 0.3, roughness: 0.6 }))); slot.position.set(RT.Rf + 0.15, RT.slotY, 0); G.add(slot);
  // rewind spring cover (behind) + spiral spring (visible through a window in the cover)
  // rewind spring cassette on the OUTSIDE of the far side plate (seen from behind): dark backing disc + spiral spring
  const cup = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.06, 40), ink)); cup.rotation.x = Math.PI / 2; cup.position.z = -1.18; G.add(cup);
  const cupRim = shadow(new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.06, 6, 40), steelDark)); cupRim.position.z = -1.26; G.add(cupRim);
  const spring = shadow(new THREE.Mesh(new THREE.BufferGeometry(), springM)); spring.position.z = -1.32; G.add(spring); let springKey = '';
  // spool + roll (rotate with rho)
  const spool = new THREE.Group(); G.add(spool);
  const core = shadow(new THREE.Mesh(new THREE.CylinderGeometry(RT.hub, RT.hub, RT.webW + 0.1, 32), steelDark)); core.rotation.x = Math.PI / 2; spool.add(core);
  const axle = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.4, 12), steel)); axle.rotation.x = Math.PI / 2; G.add(axle);
  const roll = new THREE.Group(); G.add(roll);
  const rollSide = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, RT.webW, 48, 1, true), webM)); rollSide.rotation.x = Math.PI / 2; roll.add(rollSide);
  const rollFace = new THREE.Mesh(new THREE.RingGeometry(0.4, 1, 48, 1), flat('#2F373F', { side: THREE.DoubleSide })); rollFace.position.z = RT.webW / 2 + 0.002; roll.add(rollFace);
  const rings = [0, 1, 2, 3, 4].map(() => { const t = new THREE.Mesh(new THREE.TorusGeometry(1, 0.008, 3, 48), new THREE.MeshBasicMaterial({ color: '#59646E' })); t.position.z = RT.webW / 2 + 0.004; roll.add(t); return t; });
  // lock (ratchet) wheel on the spool end + a lime index mark
  const wheel = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(ratchetShape(RT.wheelR, RT.teeth, RT.toothH), { depth: 0.18, bevelEnabled: false, curveSegments: 4 }), wheelM));
  wheel.position.z = RT.wheelZ - 0.09; spool.add(wheel);
  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.02), webEdge); mark.position.set(RT.wheelR - 0.55, 0, RT.wheelZ + 0.1); spool.add(mark);
  // belt-sensitive inertia disc (rotates with the spool minus a lag), with its cam pin and a marker
  const disc = new THREE.Group(); disc.position.z = RT.discZ; G.add(disc);
  const discMesh = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(ratchetShape(RT.discR, RT.discTeeth, 0.13), { depth: 0.14, bevelEnabled: false, curveSegments: 4 }), discM)); discMesh.position.z = -0.07; disc.add(discMesh);   // the toothed sensor (inertia) wheel
  const discMark = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.07, 0.02), new THREE.MeshBasicMaterial({ color: PAL.ink })); discMark.position.set(RT.discR - 0.36, 0, 0.08); disc.add(discMark);
  const camPin = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 10), steelDark)); camPin.rotation.x = Math.PI / 2; disc.add(camPin);
  // pawl on its pin
  const pawlG = new THREE.Group(); pawlG.position.set(RT.pawlPivot[0], RT.pawlPivot[1], RT.wheelZ); G.add(pawlG);
  { const s = new THREE.Shape(); const L = RT.pawlLen;
    s.moveTo(0.22, -0.2); s.lineTo(-L + 0.1, -0.12); s.lineTo(-L - 0.12, 0.2); s.lineTo(-L + 0.18, 0.2); s.lineTo(0.22, 0.22); s.closePath();
    const pm = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: false }), pawlM)); pm.position.z = -0.1; pawlG.add(pm); }
  const pivot = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.9, 12), steelDark)); pivot.rotation.x = Math.PI / 2; pivot.position.set(RT.pawlPivot[0], RT.pawlPivot[1], 0); G.add(pivot);
  // cam link: from the disc's cam pin to the pawl tail (drawn as a short bar)
  const link = shadow(box(1, 0.08, 0.08, steelDark)); G.add(link);
  // vehicle-sensitive sensor: cup + ball + lever
  const sens = new THREE.Group(); sens.position.set(RT.sensor[0], RT.sensor[1], RT.discZ); G.add(sens);
  const cupS = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.3, 20, 1, true), flat('#8A9298', { side: THREE.DoubleSide }))); cupS.position.y = -0.1; sens.add(cupS);
  const ball = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 12), ballM)); sens.add(ball);
  const lever = new THREE.Group(); lever.position.set(-0.45, 0.32, 0); sens.add(lever);
  const leverM = shadow(box(0.9, 0.1, 0.3, steel)); leverM.position.x = 0.45; lever.add(leverM);
  const leverTip = shadow(box(0.12, 0.34, 0.3, steel)); leverTip.position.set(0.86, 0.15, 0); lever.add(leverTip);
  // webbing: from the roll tangent up to the slot and beyond (with lime edge lines)
  const web = new THREE.Group(); G.add(web);
  const webStrip = shadow(new THREE.Mesh(new THREE.BoxGeometry(RT.webT, 1, RT.webW), webM)); web.add(webStrip);
  const e1 = new THREE.Mesh(new THREE.BoxGeometry(RT.webT + 0.01, 1, 0.04), webEdge), e2 = e1.clone(); e1.position.z = RT.webW / 2 - 0.06; e2.position.z = -RT.webW / 2 + 0.06; web.add(e1, e2);
  // above the guide slot the belt is turned flat to the viewer (as a belt turns at a guide) and leans toward the camera
  const webTopG = new THREE.Group(); G.add(webTopG);
  const webTop = shadow(new THREE.Mesh(new THREE.BoxGeometry(RT.webW, 7, RT.webT), webM)); webTop.position.y = 3.5; webTopG.add(webTop);
  const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 7, RT.webT + 0.02), webEdge), t2 = t1.clone(); t1.position.set(RT.webW / 2 - 0.07, 3.5, 0); t2.position.set(-RT.webW / 2 + 0.07, 3.5, 0); webTopG.add(t1, t2);
  // contact glow at the pawl tip
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c2 = cv.getContext('2d'); const gr = c2.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, 'rgba(240,255,190,1)'); gr.addColorStop(0.3, 'rgba(199,243,107,0.55)'); gr.addColorStop(1, 'rgba(199,243,107,0)'); c2.fillStyle = gr; c2.fillRect(0, 0, 128, 128);
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }));
  flash.scale.set(1.3, 1.3, 1); flash.renderOrder = 30; G.add(flash);

  const P = {};
  function set(st) {
    const L = st.L ?? 0, R = RT.R(L), rho = RT.rho(L) + (st.back || 0);
    spool.rotation.z = rho; roll.scale.set(R, R, 1);
    rollFace.geometry.dispose(); rollFace.geometry = new THREE.RingGeometry(RT.hub / R, 1, 48, 1);
    rings.forEach((t, i) => { const rr = RT.hub + (R - RT.hub) * (i + 1) / 6; t.scale.set(rr / R, rr / R, 1); });
    const key = rho.toFixed(3);
    if (key !== springKey) { springKey = key; spring.geometry.dispose(); spring.geometry = spiralGeom(rho, 0.2, 1.15, 4, 0.12); }
    disc.rotation.z = rho - (st.lag || 0);
    const pa = RT.pawlRest + (RT.pawlLock - RT.pawlRest) * (st.pawl || 0); pawlG.rotation.z = -pa;   // tip swings up toward the wheel
    // cam pin at the disc rim (angle -40° in the disc frame) and link to the pawl tail
    const pinA = disc.rotation.z - 0.7, pinP = V(Math.cos(pinA) * (RT.discR - 0.18), Math.sin(pinA) * (RT.discR - 0.18), RT.discZ);
    camPin.position.set(Math.cos(-0.7) * (RT.discR - 0.18), Math.sin(-0.7) * (RT.discR - 0.18), 0.1);
    const tail = V(RT.pawlPivot[0] - 0.55 * Math.cos(pa), RT.pawlPivot[1] + 0.55 * Math.sin(pa) + 0.1, RT.discZ);
    const d = tail.clone().sub(pinP); link.scale.x = d.length(); link.position.copy(pinP.clone().add(tail).multiplyScalar(0.5)); link.rotation.z = Math.atan2(d.y, d.x);
    link.visible = st.link !== false;
    // vehicle sensor: ball rolls (offset) and lifts the lever
    ball.position.set(0.2 * (st.ballRoll || 0), 0.06 + 0.12 * Math.abs(st.ballRoll || 0), 0); lever.rotation.z = 0.32 * (st.lever || 0);
    // webbing: tangent from the roll's right side to the slot
    const tx = R, ty = 0, sy = RT.slotY;
    webStrip.scale.y = sy - ty; web.position.set(tx + RT.webT / 2, (sy + ty) / 2, 0);
    webTopG.position.set(tx + 0.1, sy + 0.1, 0); webTopG.rotation.set(st.lean ?? 0.42, 0, -0.12);   // leans toward the camera (+z)
    wheelM.emissiveIntensity = st.glowWheel || 0; pawlM.emissiveIntensity = st.glowPawl || 0; discM.emissiveIntensity = st.glowDisc || 0;
    springM.emissiveIntensity = st.glowSpring || 0; ballM.emissiveIntensity = st.glowBall || 0;
    const tipA = Math.PI - pa, tip = V(RT.pawlPivot[0] + RT.pawlLen * Math.cos(tipA) * 1.05, RT.pawlPivot[1] + RT.pawlLen * Math.sin(tipA) * 1.05 + 0.25, RT.wheelZ + 0.3);
    flash.position.copy(tip); flash.material.opacity = st.flash || 0; flash.scale.setScalar(1.0 + 0.9 * (st.flash || 0));
    sens.visible = st.sensor !== false; base.visible = st.base !== false; G.rotation.z = st.tilt || 0;
    Object.assign(P, { L, R, rho, tip, pawl: V(RT.pawlPivot[0] - 0.6, RT.pawlPivot[1] + 0.1, RT.wheelZ + 0.2), disc: V(0, 0, RT.discZ + 0.1), wheel: V(-RT.wheelR + 0.1, 0.5, RT.wheelZ + 0.1),
      ball: V(RT.sensor[0] + 0.2 * (st.ballRoll || 0), RT.sensor[1] + 0.1, RT.discZ + 0.3), arm: V(RT.sensor[0] + 0.1, RT.sensor[1] + 0.62, RT.discZ + 0.2), lagA: rho, lagB: rho - (st.lag || 0), web: V(tx, 2.4, 0.6), spring: V(-0.5, 0.6, -0.5) });
  }
  return { group: G, set, P };
}

// ---------------------------------------------------------------- the small desk demo retractor (café): box on a stand, webbing + latch plate
export function buildSmallRetractor(scene) {
  const g = new THREE.Group(); scene.add(g);
  const boxM = shadow(box(0.07, 0.09, 0.06, flat(PAL.lime))); boxM.position.y = 0.045; g.add(boxM);
  const cap = shadow(box(0.072, 0.012, 0.062, flat(PAL.ink))); cap.position.y = 0.095; g.add(cap);
  const web = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.004, 1, 0.045), flat('#3E4852', { roughness: 0.85 }))); g.add(web);
  const latch = new THREE.Group(); g.add(latch);
  const plate = shadow(box(0.006, 0.05, 0.05, flat('#C3C8CC', { metalness: 0.6 }))); latch.add(plate);
  const grip = shadow(box(0.012, 0.03, 0.052, flat(PAL.ink))); grip.position.y = 0.03; latch.add(grip);
  g.userData.set = (len) => {   // len: webbing out of the box (m), vertical
    const L = Math.max(0.005, len); web.scale.y = L; web.position.set(0, 0.1 + L / 2, 0); latch.position.set(0, 0.1 + L + 0.02, 0);
  };
  g.userData.latchLocal = len => new THREE.Vector3(0, 0.1 + Math.max(0.005, len) + 0.04, 0);
  g.userData.set(0.03);
  return g;
}
