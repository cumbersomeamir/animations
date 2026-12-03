// english-30 props: the giant click torque wrench cut-away in the x-y plane (head toward +x, pivot axes along z, the tube's front half
// removed): ratchet head with its square drive into a socket on a bolt in a steel block, the head's lever reaching into the tube on a pivot
// pin, a toggle (cam block) between the lever and a plunger, the main coil spring, the adjuster (threaded seat) and the handle with a
// lime scale; plus the small lime torque wrench the performer uses in the café.
//
// Mechanism: see web/choreo.js and docs/SOURCES.md. Proportions are compressed; angles, sizes and speeds are illustrative.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

export const TW = {
  tubeX0: -10.2, tubeX1: 0.9, tubeR: 0.95, tubeIn: 0.78,
  pivotX: 0.55,                  // head pivot pin (inside the tube end)
  leverX1: -1.75,                // lever tip (inside the tube)
  togL: 0.8, togH: 0.62,          // toggle (cam block): between the lever tip and the plunger
  plungerL: 0.9, plungerR: 0.66,
  springX1base: -8.2,            // spring rear seat at preload 0 (moves toward +x as the handle is screwed in)
  headX: 1.85, headR: 0.95,      // ratchet head centre (drive axis along -z)
  breakDeg: 4.5,                 // head swing at the click: the striker (half-height 0.6) meets the tube wall (0.78); illustrative
};
TW.togX0 = TW.leverX1 - TW.togL;           // toggle rear end (at rest)
TW.plungerX0 = TW.togX0 - TW.plungerL;    // plunger rear face (at rest)

function helixX(x0, x1, R, turns, wire) {
  const pts = [], N = Math.round(turns * 24);
  for (let i = 0; i <= N; i++) { const u = i / N, a = u * turns * Math.PI * 2; pts.push(V(x0 + (x1 - x0) * u, R * Math.cos(a), R * Math.sin(a))); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, wire, 7, false);
}

export function buildGiantWrench(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const lime = flat(PAL.lime, { side: THREE.DoubleSide }), inner = flat('#3E4A30', { side: THREE.BackSide }), limeDark = flat('#7E9C3E');
  const steel = flat('#C3C8CC', { metalness: 0.6, roughness: 0.3 }), steelDark = flat('#7D858C', { metalness: 0.55, roughness: 0.35 });
  const ink = flat(PAL.ink), rubber = flat('#23271F', { roughness: 0.75 }), brass = flat('#CDAA62', { metalness: 0.5, roughness: 0.35 });
  const springM = flat('#C9CED2', { metalness: 0.7, roughness: 0.28, emissive: PAL.lime, emissiveIntensity: 0 });
  const togM = flat('#E7B04A', { metalness: 0.4, roughness: 0.35, emissive: PAL.lime, emissiveIntensity: 0 });

  // whole wrench rotates about the bolt axis (z through the drive) while tightening
  const W = new THREE.Group(); W.position.set(TW.headX, 0, 0); G.add(W);   // pivot of the whole tool = drive centre
  const local = new THREE.Group(); local.position.set(-TW.headX, 0, 0); W.add(local);
  // tube: back half (z < 0) with dark inside; end cap rim
  const half = [Math.PI / 2, Math.PI];
  const mk = (r, x0, x1, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, x1 - x0, 40, 1, true, ...half), m); c.rotation.z = -Math.PI / 2; c.position.x = (x0 + x1) / 2; return c; };
  const tube = new THREE.Group(); local.add(tube);
  tube.add(shadow(mk(TW.tubeR, TW.tubeX0 + 2.6, TW.tubeX1, lime)), mk(TW.tubeIn, TW.tubeX0 + 2.6, TW.tubeX1, inner));
  // handle (grip, full cylinder) with a lime scale on a collar
  const grip = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TW.tubeR + 0.12, TW.tubeR + 0.12, 2.6, 24), rubber)); grip.rotation.z = -Math.PI / 2; grip.position.x = TW.tubeX0 + 1.3; local.add(grip);
  const collar = new THREE.Group(); collar.position.x = TW.tubeX0 + 2.75; local.add(collar);
  const col = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TW.tubeR + 0.06, TW.tubeR + 0.06, 0.3, 32), steel)); col.rotation.z = -Math.PI / 2; collar.add(col);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, tk = box(0.26, 0.05, i % 4 === 0 ? 0.16 : 0.08, new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false }));
    tk.position.set(0, (TW.tubeR + 0.07) * Math.cos(a), (TW.tubeR + 0.07) * Math.sin(a)); tk.rotation.x = a; collar.add(tk); }
  // adjuster: threaded rod from the handle into the tube + the spring's rear seat (moves with preload)
  const rod = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.4, 12), steelDark)); rod.rotation.z = -Math.PI / 2; local.add(rod);
  const seat = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TW.plungerR, TW.plungerR, 0.3, 24), steelDark)); seat.rotation.z = -Math.PI / 2; local.add(seat);
  // spring (rebuilt when its length changes)
  const spring = shadow(new THREE.Mesh(new THREE.BufferGeometry(), springM)); local.add(spring); let springKey = '';
  // plunger
  const plunger = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TW.plungerR, TW.plungerR, TW.plungerL, 24), steel)); plunger.rotation.z = -Math.PI / 2; local.add(plunger);
  // toggle (cam block): pivots about its rear edge centre on the plunger face
  const togG = new THREE.Group(); local.add(togG);
  const tog = shadow(box(TW.togL, TW.togH, 0.62, togM)); tog.position.x = TW.togL / 2; togG.add(tog);
  // head: ratchet head + lever on the pivot pin
  const headG = new THREE.Group(); headG.position.set(TW.pivotX, 0, 0); local.add(headG);
  const lever = shadow(box(TW.pivotX - TW.leverX1, 0.42, 0.5, steel)); lever.position.x = (TW.leverX1 - TW.pivotX) / 2; headG.add(lever);
  const striker = shadow(box(0.32, 1.2, 0.56, steelDark)); striker.position.x = TW.leverX1 - TW.pivotX + 0.16; headG.add(striker);   // inner end of the pivot arm: strikes the tube wall at the click
  const neck = shadow(box(TW.headX - TW.pivotX, 0.7, 0.62, steel)); neck.position.x = (TW.headX - TW.pivotX) / 2; headG.add(neck);
  const head = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TW.headR, TW.headR, 0.7, 32), steel)); head.rotation.x = Math.PI / 2; head.position.x = TW.headX - TW.pivotX; headG.add(head);
  const lever2 = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 10), ink)); lever2.rotation.x = Math.PI / 2; lever2.position.set(TW.headX - TW.pivotX, 0.45, 0.42); headG.add(lever2);   // ratchet direction knob
  const pin = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.3, 12), steelDark)); pin.rotation.x = Math.PI / 2; headG.add(pin);
  // socket + bolt + block (behind the head: drive along -z)
  const socket = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.2, 6), steelDark)); socket.rotation.x = Math.PI / 2; socket.position.set(TW.headX, 0, -0.95); G.add(socket);
  const bolt = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 6), steel)); bolt.rotation.x = Math.PI / 2; bolt.position.set(TW.headX, 0, -1.7); G.add(bolt);
  const block = shadow(box(7, 5, 1.2, flat('#5B636B', { metalness: 0.35, roughness: 0.55 }))); block.position.set(TW.headX - 1.5, 0, -2.55); G.add(block);
  const base = [socket, bolt, block];
  const turnWithWrench = [socket, bolt];   // socket and bolt head turn with the wrench while tightening
  // impact flash where the lever tip meets the tube wall (the click)
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c2 = cv.getContext('2d'); const gr = c2.createRadialGradient(64, 64, 2, 64, 64, 64);
  gr.addColorStop(0, 'rgba(240,255,190,1)'); gr.addColorStop(0.3, 'rgba(199,243,107,0.6)'); gr.addColorStop(1, 'rgba(199,243,107,0)'); c2.fillStyle = gr; c2.fillRect(0, 0, 128, 128);
  const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }));
  flash.scale.set(1.6, 1.6, 1); flash.renderOrder = 30; local.add(flash);

  const P = {};
  function set(st) {
    const pre = st.preload ?? 0.5;                 // 0..1 handle setting
    const brk = st.brk || 0;                       // 0..1 break-over (toggle tipped, head swung)
    const phi = -TW.breakDeg * Math.PI / 180 * brk; // head swing (lever tip moves to +y wall)
    W.rotation.z = st.turn || 0;
    for (const b of turnWithWrench) b.rotation.set(Math.PI / 2, st.turn || 0, 0);
    headG.rotation.z = phi;
    // lever tip position after swing
    const tipX = TW.pivotX + (TW.leverX1 - TW.pivotX) * Math.cos(phi), tipY = (TW.leverX1 - TW.pivotX) * Math.sin(phi);
    // toggle tips: rear edge stays on the plunger face; its front follows the lever tip; plunger pushed back slightly while it tips
    const beta = Math.atan2(tipY, TW.togL) ;
    const push = 0.2 * brk;   // the tipping block cams the plunger rearward (compressing the spring a little more)
    const plX0 = TW.plungerX0 - push;
    plunger.position.x = plX0 + TW.plungerL / 2;
    togG.position.set(plX0 + TW.plungerL, 0, 0); togG.rotation.z = beta * 2.2;
    const sx1 = TW.springX1base + 1.4 * pre, rodX = sx1 - 1.2;
    seat.position.x = sx1 - 0.15; rod.position.x = rodX;
    collar.rotation.x = pre * Math.PI * 4;
    const key = (plX0 - sx1).toFixed(3);
    if (key !== springKey) { springKey = key; spring.geometry.dispose(); spring.geometry = helixX(sx1, plX0, TW.plungerR - 0.04, 8, 0.14); }
    springM.emissiveIntensity = st.glowSpring || 0; togM.emissiveIntensity = st.glowToggle || 0;
    flash.position.set(tipX + 0.16, TW.tubeIn - 0.02, 0.32); flash.material.opacity = st.flash || 0; flash.scale.setScalar((0.9 + 0.8 * (st.flash || 0)) * (st.flashSize || 1));
    for (const b of base) b.visible = st.base !== false;
    tube.visible = st.tube !== false;
    Object.assign(P, { axA: V(TW.tubeX0 + 0.5, 0, 0.9), axB: V(TW.headX + TW.headR, 0, 0.9), plunger: V(plX0 + TW.plungerL / 2, TW.plungerR, 0.3), tip: V(tipX, tipY, 0.3), springMid: V((sx1 + plX0) / 2, 0, 0.3), toggle: V(TW.togX0 + TW.togL / 2, 0, 0.35), collar: V(TW.tubeX0 + 2.75, TW.tubeR, 0.3), pivot: V(TW.pivotX, 0, 0.4) });
  }
  return { group: G, set, P, W, local };
}

// ---------------------------------------------------------------- the small lime torque wrench (café): lies flat, drive axis vertical
export function buildSmallWrench(scene) {
  const outer = new THREE.Group(); scene.add(outer);            // yaw about the bolt (world y)
  const g = new THREE.Group(); g.rotation.set(-Math.PI / 2, 0, Math.PI); outer.add(g);   // local z -> up; tube toward +x of the outer group
  const s = 0.03;
  const tube = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.95 * s, 0.95 * s, 9 * s, 12), flat(PAL.lime))); tube.rotation.z = -Math.PI / 2; tube.position.x = -5 * s; g.add(tube);
  const grip = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1.07 * s, 1.07 * s, 2.6 * s, 12), flat('#23271F'))); grip.rotation.z = -Math.PI / 2; grip.position.x = -10.5 * s; g.add(grip);
  const head = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.95 * s, 0.95 * s, 0.7 * s, 16), flat('#C3C8CC', { metalness: 0.6 }))); head.rotation.x = Math.PI / 2; g.add(head);
  const block = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.03, 0.07), flat('#5B636B', { metalness: 0.35, roughness: 0.55 }))); scene.add(block);
  const bolt = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 6), flat('#C3C8CC', { metalness: 0.6 }))); scene.add(bolt);
  const spark = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0 })); g.add(spark);
  spark.position.set(-1.2 * s, 0, 0.6 * s);
  outer.userData.place = (at) => { block.position.set(at[0], at[1] + 0.015, at[2]); bolt.position.set(at[0], at[1] + 0.036, at[2]); outer.position.set(at[0], at[1] + 0.05, at[2]); };
  outer.userData.set = (yaw, sparkA) => { outer.rotation.y = yaw; spark.material.opacity = 0.9 * sparkA; spark.scale.setScalar(0.6 + 1.2 * sparkA); };
  outer.userData.gripLocal = () => new THREE.Vector3(10.5 * s, 0, 0);
  outer.userData.parts = [block, bolt];
  return outer;
}
