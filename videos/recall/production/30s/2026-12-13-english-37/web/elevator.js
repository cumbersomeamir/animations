// english-37: a cut-away elevator shaft (car, guide rails, hoist ropes, landing sills, numbered landings) with the landing system that tells
// the car where it is: a steel vane fixed in the shaft at every landing and a two-beam slot sensor on the car top that the vanes pass through
// (photoelectric: a vane in the slot breaks a beam). Plus the café's lift doors (landing doors, car interior, indicator, call button).
// Car-local origin: the centre of the car floor's top. Sizes in metres; the sensor and vane are drawn about 2x real size (illustrative).
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const sh = (m, c = true, r = true) => { m.castShadow = c; m.receiveShadow = r; return m; };
const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o });
function canvasTex(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { c, ctx: c.getContext('2d'), tex };
}
function numberPlate(n, size = 0.5, bg = PAL.ink, fg = PAL.paper, ring = PAL.lime) {
  const t = canvasTex(192, 192), g = t.ctx;
  g.fillStyle = ring; g.beginPath(); g.arc(96, 96, 94, 0, Math.PI * 2); g.fill();
  g.fillStyle = bg; g.beginPath(); g.arc(96, 96, 84, 0, Math.PI * 2); g.fill();
  g.fillStyle = fg; g.font = '700 118px Fredoka'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 96, 104);
  return new THREE.Mesh(new THREE.PlaneGeometry(size, size), basic('#FFFFFF', { map: t.tex, transparent: true }));
}

export const EL = {
  W: 1.7, D: 1.5, H: 2.35, FH: 3.2, floors: 4,
  sX: -0.25, sY: 2.95, sZ: -1.1,     // slot centre (car-local): where both beams cross the vane's plane
  d: 0.16,                            // the two beams sit d above and d below the slot centre
  vHalf: 0.175,                       // vane half-length: both beams on the vane only while |car - level| <= vHalf - d (1.5 cm)
  vZ0: -1.3, vZ1: -0.98,              // vane extent in z (fixed to the back wall by a bracket)
  back: -1.42,                        // shaft back wall face
  railX: 0.62, railZ: -1.32,          // guide rails on the back wall (cantilevered "rucksack" car), the sling runs up the back of the car
  slingZ: -0.8,
};
EL.tol = EL.vHalf - EL.d;
export const landingY = f => (f - 1) * EL.FH;          // landing f (1..floors): top of its floor
/** beam states for a car floor at y: which beams a vane is in, and which landing's vane (0 = none) */
export function beams(y) {
  let up = 0, lo = 0, f = 0;
  for (let k = 1; k <= EL.floors; k++) {
    const e = y - landingY(k);
    if (Math.abs(e + EL.d) <= EL.vHalf) { up = 1; f = k; }
    if (Math.abs(e - EL.d) <= EL.vHalf) { lo = 1; f = k; }
  }
  return { up, lo, f };
}

// ---------------------------------------------------------------- the car (E13 design; front and left walls open in the cut-away)
function buildCar() {
  const g = new THREE.Group(), { W, D, H } = EL;
  const wood = flat('#B98557'), woodD = flat('#9C6E46'), metal = flat('#AEB4B8', { roughness: 0.35, metalness: 0.3 }), dark = flat('#2B2722'), steel = flat('#5D666E', { roughness: 0.5, metalness: 0.3 });
  const add = (m, x, y, z) => { m.position.set(x, y, z); g.add(sh(m)); return m; };
  add(box(W, 0.08, D, flat('#3B3530')), 0, -0.04, 0);                                  // floor (top at y 0)
  add(box(W, 0.14, D, steel), 0, -0.15, 0);                                             // platform frame under the floor
  for (let i = 0; i < 4; i++) add(box(W - 0.1, 0.004, 0.012, flat('#4A433D')), 0, 0.003, -D / 2 + 0.3 + i * 0.32);
  add(box(W, 0.03, 0.05, flat('#C9CDD0', { metalness: 0.4, roughness: 0.3 })), 0, -0.012, D / 2 - 0.02);   // car sill (front)
  add(box(W, H, 0.06, wood), 0, H / 2, -D / 2);                                         // back wall
  for (let i = -2; i <= 2; i++) add(box(0.02, H - 0.1, 0.008, woodD), i * 0.33, H / 2, -D / 2 + 0.034);
  add(box(W - 0.04, 0.05, 0.01, flat(PAL.lime)), 0, 1.32, -D / 2 + 0.036);                // lime accent stripe
  const rail = add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, W - 0.3, 8), metal), 0, 0.95, -D / 2 + 0.12); rail.rotation.z = Math.PI / 2;
  add(box(0.06, H, D, wood), W / 2, H / 2, 0);                                          // right wall (left and front are cut away)
  add(box(0.008, H - 0.1, D - 0.1, woodD), W / 2 - 0.034, H / 2, 0);
  add(box(W, 0.08, D, flat('#E9E2D2')), 0, H, 0);                                       // ceiling / car top
  const light = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.7, D * 0.6), basic('#FFF1D2')); light.rotation.x = Math.PI / 2; light.position.set(0, H - 0.045, 0); g.add(light);
  const lamp = new THREE.PointLight('#FFE6BE', 2.0, 4.5, 1.6); lamp.position.set(0, H - 0.3, 0.1); g.add(lamp);
  for (const [x, z] of [[-W / 2, D / 2], [W / 2, D / 2], [-W / 2, -D / 2]]) add(box(0.07, H, 0.07, metal), x, H / 2, z);   // corner posts
  add(box(W, 0.07, 0.07, metal), 0, H, D / 2); add(box(0.07, 0.07, D, metal), -W / 2, H, 0); add(box(0.07, 0.07, D, metal), -W / 2, 0, 0);
  // sling at the back of the car: two stiles, a crosshead over the back, guide shoes on the back-wall rails
  for (const s of [-1, 1]) {
    add(box(0.09, H + 0.7, 0.08, steel), s * EL.railX, (H + 0.7) / 2 - 0.26, EL.slingZ);
    for (const y of [-0.2, H + 0.3]) add(box(0.14, 0.12, EL.slingZ - EL.railZ - 0.08, dark), s * EL.railX, y, (EL.slingZ + EL.railZ) / 2 - 0.02);
  }
  add(box(2 * EL.railX + 0.2, 0.16, 0.08, steel), 0, H + 0.36, EL.slingZ);             // crosshead
  add(box(0.06, 0.32, 0.4, steel), 0.25, H + 0.18, -D / 2 + 0.16 - 0.2);               // bracket from the car top to the crosshead
  add(box(0.24, 0.12, 0.16, dark), 0.25, H + 0.5, EL.slingZ);                          // rope hitch
  const ropes = []; for (const x of [0.18, 0.25, 0.32]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 5), dark); c.position.set(x, H + 0.56, EL.slingZ); g.add(c); ropes.push(c); }
  return { group: g, ropes };
}

// ---------------------------------------------------------------- the slot sensor (car-local, on a bracket behind the car top)
function buildSensor() {
  const g = new THREE.Group(), { sX, sY, sZ, d } = EL;
  const body = flat('#2E3338', { roughness: 0.5 }), limeM = flat(PAL.lime), steel = flat('#5D666E', { roughness: 0.5, metalness: 0.3 });
  const add = (m, x, y, z, p = g) => { m.position.set(x, y, z); p.add(sh(m)); return m; };
  const gap = 0.26, pw = 0.07, zf = sZ + 0.2, zb = sZ - 0.16, hh = 0.3;
  add(box(0.1, 0.07, zf - 0.04 - EL.slingZ < 0 ? EL.slingZ - zf + 0.04 : 0.06, steel), sX, EL.H + 0.36, (EL.slingZ + zf) / 2);   // arm off the crosshead
  // the housing is drawn cut away on the camera side: the left prong and the bridge are clear, so both beams show through
  const clear = new THREE.MeshStandardMaterial({ color: '#9FB4C0', transparent: true, opacity: 0.16, roughness: 0.2, metalness: 0, depthWrite: false });
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(gap + 2 * pw, 2 * hh, 0.08), clear); bridge.position.set(sX, sY, zf); bridge.renderOrder = 2; g.add(bridge);
  const lp = new THREE.Mesh(new THREE.BoxGeometry(pw, 2 * hh, zf - zb), clear); lp.position.set(sX - (gap / 2 + pw / 2), sY, (zf + zb) / 2); lp.renderOrder = 2; g.add(lp);
  add(box(pw, 2 * hh, zf - zb, body), sX + (gap / 2 + pw / 2), sY, (zf + zb) / 2);   // right prong (receivers)
  const edgeL = flat(PAL.lime);
  for (const [w, h, d, x, y, z] of [[0.016, 2 * hh, 0.016, sX - gap / 2 - pw, sY, zf + 0.04], [0.016, 2 * hh, 0.016, sX + gap / 2 + pw, sY, zf + 0.04]]) add(box(w, h, d, edgeL), x, y, z);   // lime edges of the clear housing
  for (const s of [-1, 1]) for (const y of [sY - hh, sY + hh]) add(box(pw + 0.012, 0.02, zf - zb + 0.08, limeM), sX + s * (gap / 2 + pw / 2), y, (zf + zb) / 2 - 0.04);   // lime caps: the U reads from above
  for (const y of [sY - hh, sY + hh]) add(box(gap + 2 * pw + 0.012, 0.02, 0.092, limeM), sX, y, zf);
  const inner = flat('#121417', { roughness: 0.9 });
  add(box(0.004, 2 * hh - 0.04, zf - zb - 0.08, inner), sX + (gap / 2 + 0.002), sY, (zf + zb) / 2 - 0.04);   // dark slot wall behind the beams
  add(box(0.03, 2 * hh - 0.06, 0.03, body), sX - gap / 2 - 0.016, sY, sZ);   // emitter strip on the clear prong
  // emitters (left prong) and receivers (right prong), one pair per beam, plus status lamps on the bridge
  const em = [], rc = [], beam = [], lamp = [];
  for (const k of [1, -1]) {
    const y = sY + k * d;
    em.push(add(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.012, 14), basic('#FFB09C')), sX - gap / 2 + 0.006, y, sZ)); em[em.length - 1].rotation.z = Math.PI / 2;
    rc.push(add(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.012, 14), basic('#5A2A24')), sX + gap / 2 - 0.006, y, sZ)); rc[rc.length - 1].rotation.z = Math.PI / 2;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 8), basic('#FF6B57', { transparent: true, opacity: 0.95, depthWrite: false }));
    b.rotation.z = Math.PI / 2; b.position.set(sX, y, sZ); g.add(b); beam.push(b);
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 10), basic('#FF6B57', { transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.rotation.z = Math.PI / 2; b.userData.glow = glow; glow.position.copy(b.position); g.add(glow);
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), basic('#FFD2C4', { transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); hit.position.set(sX - 0.014, y, sZ); g.add(hit); b.userData.hit = hit;
    lamp.push(add(new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), basic('#3C4A2A')), sX + gap / 2 + pw + 0.02, y, zf - 0.02));
  }
  return { group: g, em, rc, beam, lamp, gap };
}

// ---------------------------------------------------------------- the shaft (world-fixed) + car + sensor
export function buildShaft(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const { W, D, FH, floors, back, railX } = EL, Hs = floors * FH + 4;
  const wallM = flat('#39414A'), bandM = flat('#2C333B'), limeM = flat(PAL.lime), railM = flat('#8D959B', { roughness: 0.35, metalness: 0.45 }), slabM = flat('#59626B');
  const wall = sh(box(W + 1.6, Hs, 0.2, wallM), false, true); wall.position.set(0, Hs / 2 - 2, back - 0.1); G.add(wall);
  for (const s of [-1, 1]) { const e = box(0.05, Hs, 0.22, limeM); e.position.set(s * (W / 2 + 0.8), Hs / 2 - 2, back - 0.1); G.add(e); }   // cut edges
  for (const s of [-1, 1]) { const r = sh(box(0.09, Hs, back - EL.railZ < 0 ? EL.railZ - back + 0.06 : 0.1, railM)); r.position.set(s * railX, Hs / 2 - 2, (back + EL.railZ) / 2 + 0.03); G.add(r); }   // guide rails on the back wall
  const vanes = [], plates = [];
  const vaneM = flat('#D7DDE2', { roughness: 0.3, metalness: 0.35 });
  for (let f = 1; f <= floors; f++) {
    const y = landingY(f);
    const band = box(W + 1.6, 0.26, 0.04, bandM); band.position.set(0, y - 0.13, back + 0.02); G.add(band);
    // landing sill + floor slab in front of the shaft, cut (lime edge) at the front
    if (f <= 3) {   // landings 1-3 (the top landing's slab is cut away so it never sits between the camera and the car top)
      const slab = sh(box(W + 1.6, 0.26, 0.5, slabM)); slab.position.set(0, y - 0.13, D / 2 + 0.29); G.add(slab);
      const lip = box(W + 1.6, 0.03, 0.06, flat('#C9CDD0', { metalness: 0.4, roughness: 0.3 })); lip.position.set(0, y - 0.012, D / 2 + 0.07); G.add(lip);
      for (const yy of [y - 0.005, y - 0.255]) { const e = box(W + 1.62, 0.03, 0.03, limeM); e.position.set(0, yy, D / 2 + 0.545); G.add(e); }
    }
    // the vane for this landing: a steel strip on a bracket from the back wall, centred where the slot sits when the car is level
    const vy = y + EL.sY, vg = new THREE.Group(); vg.position.set(EL.sX, vy, 0); G.add(vg);
    const plate = sh(box(0.02, 2 * EL.vHalf, EL.vZ1 - EL.vZ0, vaneM)); plate.position.set(0, 0, (EL.vZ0 + EL.vZ1) / 2); vg.add(plate);
    const br = sh(box(0.05, 0.12, EL.vZ0 - back + 0.02, railM)); br.position.set(0, 0, (back + EL.vZ0) / 2); vg.add(br);
    const edgeM = basic(PAL.lime, { transparent: true, opacity: 0 }), edge = new THREE.Group(), lz = EL.vZ1 - EL.vZ0, ly = 2 * EL.vHalf, ew = 0.022;
    for (const [w, h, d, yy, zz] of [[0.03, ew, lz + ew, ly / 2, 0], [0.03, ew, lz + ew, -ly / 2, 0], [0.03, ly, ew, 0, lz / 2], [0.03, ly, ew, 0, -lz / 2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), edgeM); m.position.set(0, yy, zz); edge.add(m); }
    edge.position.copy(plate.position); edge.material = edgeM; vg.add(edge);
    vanes.push({ g: vg, plate, edge, f });
    const n = numberPlate(f, 0.4); n.position.set(EL.sX + 0.5, y + EL.sY - 0.1, back + 0.06); G.add(n); plates.push(n);
  }
  const car = buildCar(); G.add(car.group);
  const sensor = buildSensor(); car.group.add(sensor.group);
  const topY = Hs - 2.2;
  return {
    group: G, car, sensor, vanes, plates,
    set(st) {
      const y = st.y; car.group.position.set(0, y, 0);
      car.ropes.forEach(r => { const L = Math.max(0.1, topY - y - EL.H - 0.56); r.scale.y = L; r.position.y = EL.H + 0.56 + L / 2; });
      const b = beams(y), on = [b.up, b.lo];
      sensor.beam.forEach((m, i) => {   // a beam runs emitter -> receiver; a vane in the slot stops it at the vane
        const x0 = EL.sX - sensor.gap / 2, x1 = on[i] ? EL.sX - 0.012 : EL.sX + sensor.gap / 2, L = x1 - x0;
        m.scale.y = L; m.position.x = (x0 + x1) / 2; m.userData.glow.scale.y = L; m.userData.glow.position.x = m.position.x;
        const k = st.beamGlow ?? 1; m.material.opacity = 0.95 * k; m.userData.glow.material.opacity = 0.22 * k * (1 + 0.6 * (st.beamPulse || 0));
        m.userData.hit.material.opacity = on[i] ? 0.9 * k : 0;
        sensor.rc[i].material.color.set(on[i] ? '#5A2A24' : '#FF8A70');
        sensor.lamp[i].material.color.set(on[i] ? PAL.lime : '#3C4A2A');
      });
      vanes.forEach(v => { v.edge.material.opacity = Math.max(st.vaneHi || 0, (st.vaneHiF && st.vaneHiF[v.f]) || 0); });
      plates.forEach((p, i) => { p.scale.setScalar(1 + 0.18 * ((st.plateHi && st.plateHi[i + 1]) || 0)); });
      return b;
    },
  };
}

// ---------------------------------------------------------------- café lift: landing doors in the back wall (opening x 1.95..2.95), car behind
export const CL = { x: 2.45, z: -1.6, w: 1.0, h: 2.15 };
export function buildCafeLift(scene) {
  const g = new THREE.Group(); scene.add(g);
  const { x, z, w, h } = CL;
  const steel = flat('#B9C0C5', { roughness: 0.3, metalness: 0.45 }), trim = flat('#8E979D', { roughness: 0.35, metalness: 0.4 }), wood = flat('#B98557'), woodD = flat('#9C6E46');
  const add = (m, px, py, pz) => { m.position.set(px, py, pz); g.add(sh(m)); return m; };
  // car interior behind the opening (floor flush with the café floor)
  const cw = 1.5, cd = 1.35, ch = 2.35, cz = z - 0.08 - cd / 2;
  add(box(cw, 0.02, cd, flat('#3B3530')), x, -0.008, cz);
  add(box(cw, ch, 0.06, wood), x, ch / 2, cz - cd / 2);
  for (const s of [-1, 1]) add(box(0.06, ch, cd, wood), x + s * cw / 2, ch / 2, cz);
  for (let i = -2; i <= 2; i++) add(box(0.02, ch - 0.1, 0.008, woodD), x + i * 0.28, ch / 2, cz - cd / 2 + 0.034);
  add(box(cw - 0.04, 0.05, 0.01, flat(PAL.lime)), x, 1.32, cz - cd / 2 + 0.036);
  add(box(cw, 0.06, cd, flat('#E9E2D2')), x, ch, cz);
  const lightP = new THREE.Mesh(new THREE.PlaneGeometry(cw * 0.7, cd * 0.6), basic('#FFF1D2')); lightP.rotation.x = Math.PI / 2; lightP.position.set(x, ch - 0.035, cz); g.add(lightP);
  const lamp = new THREE.PointLight('#FFE6BE', 0, 3.2, 1.6); lamp.position.set(x, ch - 0.3, cz + 0.2); g.add(lamp);
  // sills: landing sill (café side) and car sill, flush
  add(box(w + 0.1, 0.012, 0.07, flat('#C9CDD0', { metalness: 0.4, roughness: 0.3 })), x, 0.004, z + 0.03);
  add(box(w + 0.1, 0.012, 0.06, flat('#AEB4B8', { metalness: 0.4, roughness: 0.3 })), x, 0.004, z - 0.06);
  // frame
  for (const s of [-1, 1]) add(box(0.07, h + 0.07, 0.05), x + s * (w / 2 + 0.035), (h + 0.07) / 2, z + 0.02).material = trim;
  add(box(w + 0.14, 0.07, 0.05, trim), x, h + 0.035, z + 0.02);
  // two centre-opening door panels (slide behind the wall)
  const doors = [-1, 1].map(s => add(box(w / 2, h, 0.035, steel), x + s * w / 4, h / 2, z - 0.025));
  // indicator over the door + call button beside it
  const ind = canvasTex(256, 128);
  add(box(0.36, 0.2, 0.03, flat('#22262A')), x, h + 0.25, z + 0.02);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.155), basic('#FFFFFF', { map: ind.tex })); disp.position.set(x, h + 0.25, z + 0.037); g.add(disp);
  add(box(0.12, 0.22, 0.025, trim), x + w / 2 + 0.2, 1.1, z + 0.015);
  const btn = add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 14), basic('#3C4A2A')), x + w / 2 + 0.2, 1.1, z + 0.03); btn.rotation.x = Math.PI / 2;
  let lastInd = '';
  return {
    group: g,
    set(st) {
      doors.forEach((m, i) => { const s = i ? 1 : -1; m.position.x = x + s * (w / 4 + (w / 2 - 0.01) * (st.open || 0)); });
      lamp.intensity = 1.6 * Math.min(1, (st.open || 0) * 2);
      btn.material.color.set(st.btn ? PAL.lime : '#3C4A2A');
      const key = `${st.floor}|${st.arrow}`;
      if (key !== lastInd) {
        lastInd = key; const c = ind.ctx; c.fillStyle = '#121518'; c.fillRect(0, 0, 256, 128);
        c.fillStyle = PAL.lime; c.font = '700 96px Fredoka'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(st.floor), 150, 70);
        if (st.arrow) { c.beginPath(); c.moveTo(62, 34); c.lineTo(92, 74); c.lineTo(32, 74); c.closePath(); c.fill(); c.fillRect(52, 72, 20, 30); }
        ind.tex.needsUpdate = true;
      }
    },
  };
}
