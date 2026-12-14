// Giant cut-away of a rocker wall switch (english-38) and the small café wall switch + lamp.
// Mechanism shown (see docs/SOURCES.md): a spring-loaded plunger hangs from the rocker and presses on a rocking (see-saw) contact bar that
// pivots on a fulcrum. While the plunger tip is on one side of the fulcrum the spring holds the bar tipped that way; pushing the rocker
// slides the tip toward the middle and squeezes the spring; once the tip passes the middle the spring flips the bar over, so the contacts
// close (or open) fast, whatever the finger's speed. Angles, sizes and the spark are drawn larger than life.
import * as THREE from 'three';
import { flat, PAL } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const sh = (m, c = true, r = true) => { m.castShadow = c; m.receiveShadow = r; return m; };
const clamp01 = x => Math.min(1, Math.max(0, x));

// geometry constants (scene units; the section plane is z = 0, parts sit behind it)
export const SW = {
  pivot: [0, 1.1], F: [0, 0.38], barT: 0.06, barL: 0.7, r: 0.055, Lp: 0.36, tubeTop: 0.05, tubeLen: 0.34,
  thMax: 0.33, ph0: 0.2, cx: 0.55, zc: -0.22, depth: 0.3,
};

/** Plunger length (pivot → tip centre) for rocker angle th (CCW +) and bar angle ph (CCW +). */
export function plungerL(th, ph) {
  const d = [Math.sin(th), -Math.cos(th)], n = [-Math.sin(ph), Math.cos(ph)];
  const pf = [SW.pivot[0] - SW.F[0], SW.pivot[1] - SW.F[1]];
  return (SW.barT + SW.r - (n[0] * pf[0] + n[1] * pf[1])) / (n[0] * d[0] + n[1] * d[1]);
}
/** Spring length inside the tube for a given plunger length. */
export const springLen = L => L - SW.Lp - SW.tubeTop;

function helix(len, R, turns, r) {
  const pts = []; for (let i = 0; i <= turns * 16; i++) { const a = i / 16 * Math.PI * 2; pts.push(V(R * Math.cos(a), -i / (turns * 16), R * Math.sin(a))); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 16, r, 5, false);
}

let GLOWTEX = null;
function glowTex() {
  if (GLOWTEX) return GLOWTEX;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.55)'); r.addColorStop(0.6, 'rgba(255,255,255,0.12)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); GLOWTEX = new THREE.CanvasTexture(c); return GLOWTEX;
}
export function glowSprite(color, size) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const sp = new THREE.Sprite(m); sp.scale.set(size, size, 1); sp.renderOrder = 6; return sp;
}

function spark(color = '#FFE7A0') {   // additive star burst for the contact spark
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), m); g.add(core);
  const glow = glowSprite('#FFC86A', 0.95); g.add(glow);
  const rays = [];
  for (let i = 0; i < 7; i++) { const ray = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.2 + 0.07 * (i % 3), 0.016), m.clone()); ray.rotation.z = i * 0.9 + 0.3; ray.rotation.x = (i % 2) * 0.6; g.add(ray); rays.push(ray); }
  g.renderOrder = 5;
  g.set = (a, k = 0) => { core.material.opacity = a; glow.material.opacity = 0.9 * a; rays.forEach((ry, i) => { ry.material.opacity = a * 0.9; ry.scale.y = 0.6 + 0.6 * Math.abs(Math.sin(k * 7 + i)); }); g.visible = a > 0.01; };
  g.set(0);
  return g;
}

export function buildSwitch(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const cream = flat('#E9E2D3'), inner = flat('#2C333B'), cut = flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0.25 });
  const zc = SW.zc, dep = SW.depth;
  // ---- housing (cut away at z = 0): back, sides, floor; lime cut edges on the section faces
  const back = sh(box(2.1, 1.3, 0.05, inner), false, true); back.position.set(0, 0.36, -0.47); G.add(back);
  const walls = [[-1.05, 0.36, 0.06, 1.3], [1.05, 0.36, 0.06, 1.3], [0, -0.26, 2.16, 0.06]];
  for (const [x, y, w, h] of walls) {
    const m = sh(box(w, h, 0.47, cream)); m.position.set(x, y, -0.235); G.add(m);
    const e = box(w + 0.006, h + 0.006, 0.012, cut); e.position.set(x, y, 0.001); G.add(e);
  }
  // wall plate on top with the rocker opening (x ±0.64)
  for (const [x0, x1] of [[-1.5, -0.64], [0.64, 1.5]]) {
    const p = sh(box(x1 - x0, 0.09, 0.5, cream)); p.position.set((x0 + x1) / 2, 1.045, -0.24); G.add(p);
    const e = box(x1 - x0 + 0.006, 0.096, 0.012, cut); e.position.set((x0 + x1) / 2, 1.045, 0.012); G.add(e);
  }
  const plateBack = sh(box(1.28, 0.09, 0.04, cream)); plateBack.position.set(0, 1.045, -0.47); G.add(plateBack);
  // ---- fulcrum terminal (brass, common terminal) with a V seat
  const brass = flat('#C9A24A', { metalness: 0.35, roughness: 0.45 }), copper = flat('#D58A4E', { metalness: 0.4, roughness: 0.4 });
  const silver = flat('#EEF0F2', { metalness: 0.6, roughness: 0.25 }), steel = flat('#C3CAD1', { metalness: 0.55, roughness: 0.35 });
  const ful = sh(box(0.14, 0.58, dep, brass)); ful.position.set(0, -0.23 + 0.29 + 0.0, zc); G.add(ful);   // y -0.23 .. 0.35
  const seat = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, dep, 3), brass)); seat.rotation.set(Math.PI / 2, 0, Math.PI); seat.position.set(0, 0.36, zc); G.add(seat);
  // fixed contact terminal (brass post + silver contact dome) under the right end
  const cyTop = 0.38 - SW.cx * Math.tan(SW.ph0) - 0.03;   // where the moving contact's dome meets it when the bar is tipped right
  const post = sh(box(0.12, cyTop - 0.03 - (-0.23), dep * 0.8, brass)); post.position.set(SW.cx, (-0.23 + cyTop - 0.03) / 2, zc); G.add(post);
  const fixedC = sh(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), silver)); fixedC.scale.set(1, 0.6, 1); fixedC.position.set(SW.cx, cyTop - 0.03, zc); G.add(fixedC);
  // insulating stop under the left end
  const stopTop = 0.38 - SW.cx * Math.tan(SW.ph0);
  const stop = sh(box(0.1, stopTop + 0.23, dep * 0.7, flat('#7A6E5E'))); stop.position.set(-SW.cx, (stopTop - 0.23) / 2, zc); G.add(stop);
  // terminal screws + wires out of the floor, down to a lamp (schematic)
  for (const x of [0, SW.cx]) { const s = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 8), steel)); s.rotation.x = Math.PI / 2; s.position.set(x, -0.12, zc + dep / 2 + 0.02); G.add(s); }
  const wireM = flat('#8A4B2B', { roughness: 0.6 });
  const tube = (pts, r = 0.035) => { const m = sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), 40, r, 6), wireM)); G.add(m); return m; };
  tube([[0, -0.23, zc], [0, -0.42, zc], [-0.3, -0.62, zc + 0.05], [-0.9, -0.72, zc + 0.1], [-1.8, -0.76, zc + 0.1]]);
  tube([[SW.cx, -0.23, zc], [SW.cx, -0.36, zc], [0.68, -0.48, zc + 0.05], [0.72, -0.56, zc + 0.05]]);
  // lamp below the switch (lights when the contacts close)
  const lamp = new THREE.Group(); lamp.position.set(0.72, -0.58, zc + 0.05); G.add(lamp);
  const sock = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.14, 8), flat('#3A3F45'))); sock.position.y = -0.04; lamp.add(sock);
  const bulbM = new THREE.MeshStandardMaterial({ color: '#E8E2D2', emissive: '#FFD27A', emissiveIntensity: 0, roughness: 0.3, transparent: true, opacity: 0.92 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), bulbM); bulb.position.y = -0.24; lamp.add(bulb);
  const halo = glowSprite('#FFD27A', 1.1); halo.position.y = -0.24; lamp.add(halo);
  const lampLight = new THREE.PointLight('#FFD9A0', 0, 3.5, 1.6); lampLight.position.y = -0.24; lamp.add(lampLight);
  // ---- middle line (dashed, lime) through the fulcrum, on the section plane
  const midM = new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const mid = new THREE.Group(); G.add(mid);
  for (let y = 0.3; y < 1.25; y += 0.08) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.045, 0.004), midM); d.position.set(0, y, 0.03); mid.add(d); }
  mid.renderOrder = 4;
  // ---- rocking bar (copper) pivoting at F, with the moving contact under its right end
  const bar = new THREE.Group(); bar.position.set(SW.F[0], SW.F[1], zc); G.add(bar);
  const barM = sh(box(2 * SW.barL, SW.barT, dep, copper)); barM.position.y = SW.barT / 2; bar.add(barM);
  const barE = box(2 * SW.barL + 0.006, SW.barT + 0.006, 0.01, cut); barE.position.set(0, SW.barT / 2, dep / 2 + 0.006); bar.add(barE);
  const movC = sh(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), silver)); movC.scale.set(1, 0.6, 1); movC.rotation.x = Math.PI; movC.position.set(SW.cx, 0, 0); bar.add(movC);
  const barHi = new THREE.Mesh(new THREE.BoxGeometry(2 * SW.barL + 0.05, SW.barT + 0.05, dep + 0.05), new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  barHi.position.y = SW.barT / 2; bar.add(barHi);
  // ---- rocker (pivots at the top), with the plunger tube, spring and plunger hanging under it
  const rocker = new THREE.Group(); rocker.position.set(SW.pivot[0], SW.pivot[1], zc); G.add(rocker);
  const prof = new THREE.Shape([[-0.58, 0.0], [-0.58, 0.13], [0, 0.2], [0.58, 0.13], [0.58, 0.0], [0.12, -0.07], [-0.12, -0.07]].map(([x, y]) => new THREE.Vector2(x, y)));
  const rg = new THREE.ExtrudeGeometry(prof, { depth: 0.42, bevelEnabled: false }); rg.translate(0, 0, -0.21);
  const rockM = sh(new THREE.Mesh(rg, flat('#F3EFE6'))); rocker.add(rockM);
  const rockE = new THREE.Mesh(new THREE.ShapeGeometry(prof), cut); rockE.position.z = 0.212; rockE.scale.set(1.0, 1.0, 1); rocker.add(rockE);
  const rockFace = new THREE.Mesh(new THREE.ShapeGeometry(prof), flat('#E2DCCF')); rockFace.position.z = 0.214; rockFace.scale.set(0.985, 0.95, 1); rocker.add(rockFace);
  const axle = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 10), steel)); axle.rotation.x = Math.PI / 2; G.add(axle); axle.position.set(SW.pivot[0], SW.pivot[1], zc);
  const axCap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.01, 12), cut); axCap.rotation.x = Math.PI / 2; axCap.position.set(SW.pivot[0], SW.pivot[1], zc + 0.256); G.add(axCap);
  // tube: back half only (cut away), so the spring shows
  const tubeG = new THREE.CylinderGeometry(0.075, 0.075, SW.tubeLen, 14, 1, true, Math.PI / 2, Math.PI); tubeG.translate(0, -SW.tubeLen / 2 - 0.04, 0);
  const tubeM = sh(new THREE.Mesh(tubeG, flat('#E6DFD0', { side: THREE.DoubleSide }))); rocker.add(tubeM);
  for (const s of [-1, 1]) { const e = box(0.012, SW.tubeLen, 0.012, cut); e.position.set(s * 0.075, -SW.tubeLen / 2 - 0.04, 0.0); rocker.add(e); }
  const tubeCap = sh(box(0.16, 0.03, 0.16, flat('#E6DFD0'))); tubeCap.position.y = -0.055; rocker.add(tubeCap);
  const springG = helix(1, 0.05, 7, 0.011), spring = sh(new THREE.Mesh(springG, flat('#E9EDF0', { metalness: 0.5, roughness: 0.3, emissive: PAL.lime, emissiveIntensity: 0 })));
  rocker.add(spring);
  const plunger = new THREE.Group(); rocker.add(plunger);
  const pBody = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, SW.Lp, 10), steel)); pBody.position.y = SW.Lp / 2; plunger.add(pBody);   // from tip (0) up to the top (Lp)
  const pHead = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.03, 12), steel)); pHead.position.y = SW.Lp; plunger.add(pHead);
  const pTip = sh(new THREE.Mesh(new THREE.SphereGeometry(SW.r, 12, 8), steel)); plunger.add(pTip);
  const tipHi = new THREE.Mesh(new THREE.SphereGeometry(SW.r + 0.03, 12, 8), new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); plunger.add(tipHi);
  // ---- press arrow (lime, pushes the rocker's raised side; drawn instead of a finger)
  const finger = new THREE.Group(); G.add(finger);
  const arM = flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0.35 }), arInk = flat(PAL.ink);
  const head = sh(new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 4), arM)); head.rotation.x = Math.PI; head.rotation.y = Math.PI / 4; head.position.y = 0.11; finger.add(head);
  const shaftA = sh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.38, 0.1), arM)); shaftA.position.y = 0.4; finger.add(shaftA);
  const headO = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.25, 4), arInk); headO.rotation.copy(head.rotation); headO.position.set(0, 0.115, -0.02); finger.add(headO);
  const shaftO = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.4, 0.06), arInk); shaftO.position.set(0, 0.4, -0.04); finger.add(shaftO);
  finger.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; } });
  finger.scale.setScalar(0.48);
  const sp = spark(); G.add(sp);

  /** st: { th, ph, fingerOn, fingerLift, midA, tipHi, barHi, springHi, sparkA, sparkK, lamp } */
  function set(st) {
    rocker.rotation.z = st.th; bar.rotation.z = st.ph;
    const L = plungerL(st.th, st.ph), sl = springLen(L);
    plunger.position.y = -L; plunger.rotation.set(0, 0, 0);
    spring.position.y = -SW.tubeTop - 0.015; spring.scale.set(1, Math.max(0.04, sl - 0.02), 1);
    spring.material.emissiveIntensity = 0.55 * (st.springHi || 0);
    tipHi.material.opacity = 0.6 * (st.tipHi || 0); barHi.material.opacity = 0.35 * (st.barHi || 0);
    midM.opacity = 0.9 * (st.midA || 0); mid.visible = (st.midA || 0) > 0.01;
    // finger: tip on the rocker's raised side (left = -1, right = +1), following a slightly lagged rocker angle; lifts along its own axis
    const side = st.fingerSide || -1, fa = st.fingerTh ?? st.th, top = V(side * 0.42, 0.17, 0).applyAxisAngle(V(0, 0, 1), fa);
    const fo = (st.fingerOn || 0) * (1 - clamp01(((st.fingerLift || 0) - 0.15) / 0.45));
    finger.visible = fo > 0.01; finger.traverse(o => { if (o.material) o.material.opacity = fo; });
    const lift = st.fingerLift || 0, rz = -side * 0.15;
    finger.position.set(SW.pivot[0] + top.x - Math.sin(rz) * 0.5 * lift, SW.pivot[1] + top.y + Math.cos(rz) * 0.5 * lift, zc + 0.1);
    finger.rotation.set(0, 0, rz);
    // spark between the contacts
    const cPos = V(SW.cx, 0, 0).applyAxisAngle(V(0, 0, 1), st.ph).add(V(SW.F[0], SW.F[1], zc));
    sp.position.set(SW.cx, (cPos.y - 0.03 + cyTop - 0.03) / 2 + 0.0, zc + dep / 2 + 0.02);
    sp.set(st.sparkA || 0, st.sparkK || 0);
    bulbM.emissiveIntensity = 2.2 * (st.lamp || 0); halo.material.opacity = 0.85 * (st.lamp || 0); lampLight.intensity = 3 * (st.lamp || 0);
    return { L, sl, gap: cPos.y - 0.03 * Math.cos(st.ph) - cyTop };
  }
  // anchors for labels (local → world)
  const W = (x, y, z = zc) => G.localToWorld(V(x, y, z));
  return { group: G, set, W, parts: { rocker, plunger, spring, bar } };
}

// ---------------------------------------------------------------- café: wall switch (small rocker plate) + wall lamp
export const CS = { x: 2.3, y: 1.22, z: -1.6 };
export function buildCafeSwitch(scene) {
  const g = new THREE.Group(); g.position.set(CS.x, CS.y, CS.z);
  const plate = sh(box(0.1, 0.1, 0.012, flat('#F2EEE4'))); plate.position.z = 0.006; g.add(plate);
  const rocker = new THREE.Group(); rocker.position.z = 0.012; g.add(rocker);
  const rk = sh(box(0.05, 0.075, 0.016, flat('#FBF8F1'))); rk.position.z = 0.006; rocker.add(rk);
  const dot = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.002), flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0.4 })); dot.position.set(0, 0.022, 0.0151); rocker.add(dot);
  // wall lamp above the switch: a small arm and a globe
  const lamp = new THREE.Group(); lamp.position.set(0.1, 0.4, 0); g.add(lamp);
  const base = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 10), flat('#2F3A2A'))); base.rotation.x = Math.PI / 2; base.position.z = 0.01; lamp.add(base);
  const arm = sh(box(0.025, 0.025, 0.14, flat('#2F3A2A'))); arm.position.z = 0.08; lamp.add(arm);
  const bulbM = new THREE.MeshStandardMaterial({ color: '#EFE8D8', emissive: '#FFDCA0', emissiveIntensity: 0, roughness: 0.35 });
  const bulb = sh(new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 10), bulbM)); bulb.position.set(0, 0.0, 0.2); lamp.add(bulb);
  const glow = glowSprite('#FFD9A0', 0.7); glow.position.copy(bulb.position); lamp.add(glow);
  const pl = new THREE.PointLight('#FFD8A0', 0, 3.2, 1.5); pl.position.set(0, 0.0, 0.32); lamp.add(pl);
  const set = ({ tilt = 0, lamp: on = 0 }) => { rocker.rotation.x = tilt; bulbM.emissiveIntensity = 1.8 * on; glow.material.opacity = 0.7 * on; pl.intensity = 1.8 * on; };
  set({});
  return { group: g, set };
}
