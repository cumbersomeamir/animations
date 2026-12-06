// english-33 props: the giant pin-tumbler lock cut-away (key along +x into the plug; section plane z = 0, back half of shell and plug
// kept): the fixed shell with five pin chambers, the rotatable plug with its keyway, stacks of key pins (brass, different lengths) and
// driver pins (steel) pushed down by springs, the shear line (lime, between plug and shell), the key with its cuts (lime blade for the
// right key, grey for a wrong one), the plug's front face with the keyway slot and an index mark (rotates when the plug turns), the cam
// behind; plus the small lime lock box with a key the performer turns in the café.
//
// Mechanism: see web/choreo.js and docs/SOURCES.md. Generic and simplified; pin count, lengths, cut depths and speeds are illustrative.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

export const LK = {
  R: 1.0,                 // plug radius (shear line at y = R in the section)
  plugX0: -3.2, plugX1: 3.4,
  pins: [-2.2, -1.1, 0.0, 1.1, 2.2], pinR: 0.22,
  keyPin: [0.95, 0.6, 1.15, 0.75, 0.5],          // key pin lengths (bottom tip to top)
  driver: 0.85, chamberTop: 3.35,                // driver pin length; chamber top (spring seat) in the shell
  floor: -0.55,                                  // keyway floor (key pins rest here with no key; lowest cut level)
  bladeTop: 0.62,                                // uncut key blade top
  wrongCuts: [0.05, 0.1, -0.15, -0.05, 0.5],      // a wrong key's cut heights under each chamber (two pins off)
};
LK.rightCuts = LK.keyPin.map(L => LK.R - L);    // the right key lifts each key pin's top exactly to the shear line
LK.copyCuts = LK.rightCuts.map((c, i) => (i === 3 ? c - 0.28 : c));   // a badly cut copy: one cut too deep

/** key blade top height at world x for a key whose tip is at xTip (cuts centred under the chambers when fully inserted, tip at tipIn) */
export const TIP_IN = LK.plugX1 - 0.35;
export function keyTop(x, xTip, cuts) {
  const dx = TIP_IN - xTip;   // how far the key still has to go
  let top = LK.bladeTop;
  LK.pins.forEach((p, i) => { const c = p - dx; top = Math.min(top, cuts[i] + Math.max(0, Math.abs(x - c) - 0.12) * 1.25); });
  top = Math.min(top, LK.floor + 0.05 + Math.max(0, xTip - x) * 1.6);   // tip ramp
  return x > xTip ? -9 : top;
}

export function buildGiantLock(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const shellM = flat('#8C6E3C', { metalness: 0.4, roughness: 0.45 }), shellCut = flat('#B8975C', { metalness: 0.25, roughness: 0.55 });
  const plugM = flat('#7A5E30', { metalness: 0.4, roughness: 0.45 }), plugCut = flat('#9E8048', { metalness: 0.25, roughness: 0.55 });
  const dark = flat('#2A2118'), brass = flat('#E2C062', { metalness: 0.55, roughness: 0.3, emissive: PAL.lime, emissiveIntensity: 0 });
  const steel = flat('#C3C8CC', { metalness: 0.6, roughness: 0.3, emissive: '#F06A5B', emissiveIntensity: 0 });
  const springM = flat('#8E969C', { metalness: 0.7, roughness: 0.3 });
  const keyRight = flat(PAL.lime, { emissive: PAL.lime, emissiveIntensity: 0 }), keyWrong = flat('#9AA2A8', { metalness: 0.5, roughness: 0.35 });
  const { R, plugX0, plugX1 } = LK, D = 1.6, sTop = LK.chamberTop + 0.35, sBot = -R - 0.55;

  // shell: back half block with the plug bore cut out of its section face (drawn as two blocks above/below + an end wall)
  const shell = new THREE.Group(); G.add(shell);
  const sx0 = plugX0 - 0.2, sx1 = plugX1 + 0.6;
  const top = shadow(box(sx1 - sx0, sTop - R, D, shellM)); top.position.set((sx0 + sx1) / 2, (sTop + R) / 2, -D / 2); shell.add(top);
  const bot = shadow(box(sx1 - sx0, -R - sBot, D, shellM)); bot.position.set((sx0 + sx1) / 2, (sBot - R) / 2, -D / 2); shell.add(bot);
  const back = shadow(box(sx1 - plugX1, 2 * R, D, shellM)); back.position.set((plugX1 + sx1) / 2, 0, -D / 2); shell.add(back);
  const topCut = box(sx1 - sx0, sTop - R, 0.01, shellCut); topCut.position.set((sx0 + sx1) / 2, (sTop + R) / 2, 0.003); shell.add(topCut);
  const botCut = box(sx1 - sx0, -R - sBot, 0.01, shellCut); botCut.position.set((sx0 + sx1) / 2, (sBot - R) / 2, 0.003); shell.add(botCut);
  // plug: half cylinder (z < 0) along x + its cut face; rotates about x
  const plug = new THREE.Group(); G.add(plug);
  const pc = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R - 0.01, R - 0.01, plugX1 - plugX0, 40, 1, false, Math.PI / 2, Math.PI), plugM));
  pc.rotation.z = -Math.PI / 2; pc.position.x = (plugX0 + plugX1) / 2; plug.add(pc);
  const pcut = box(plugX1 - plugX0, 2 * R - 0.02, 0.01, plugCut); pcut.position.set((plugX0 + plugX1) / 2, 0, 0.002); plug.add(pcut);
  const keyway = box(plugX1 - plugX0 - 0.3, LK.bladeTop - LK.floor + 0.12, 0.012, dark); keyway.position.set((plugX0 + plugX1) / 2 - 0.15, (LK.bladeTop + LK.floor) / 2 + 0.02, 0.006); plug.add(keyway);
  // chambers drawn on the cut faces (dark strips): plug part (floor..R) and shell part (R..chamberTop)
  for (const p of LK.pins) {
    const cp = box(2 * LK.pinR + 0.06, R - LK.bladeTop, 0.012, dark); cp.position.set(p, (R + LK.bladeTop) / 2, 0.007); plug.add(cp);
    const cs = box(2 * LK.pinR + 0.06, LK.chamberTop - R, 0.012, dark); cs.position.set(p, (LK.chamberTop + R) / 2, 0.007); shell.add(cs);
  }
  // front face of the plug (disk with keyway slot + lime index mark) and the shell's front rim
  const face = new THREE.Group(); face.position.x = plugX0; plug.add(face);
  const disk = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R - 0.01, R - 0.01, 0.12, 40), plugM)); disk.rotation.z = Math.PI / 2; face.add(disk);
  const slot = box(0.14, 0.08 + LK.bladeTop - LK.floor, 0.5, dark); slot.position.set(-0.065, (LK.bladeTop + LK.floor) / 2, 0); slot.rotation.x = Math.PI / 2; slot.scale.set(1, 1, 1); face.add(slot);
  const slotV = box(0.14, LK.bladeTop - LK.floor + 0.1, 0.16, dark); slotV.position.set(-0.065, (LK.bladeTop + LK.floor) / 2, 0); face.add(slotV);
  const idx = box(0.14, 0.16, 0.5, new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false })); idx.position.set(-0.07, 0, 0.55); face.add(idx);
  const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(R + 0.12, 0.12, 8, 40), shellM)); rim.rotation.y = Math.PI / 2; rim.position.x = plugX0 - 0.02; shell.add(rim);
  // cam behind the plug (rotates with it)
  const cam = shadow(box(0.3, 1.6, 0.5, flat('#7E868C', { metalness: 0.5 }))); cam.position.set(sx1 + 0.25, -0.5, 0); plug.add(cam);
  // pins + springs (per chamber)
  const stacks = LK.pins.map((p, i) => {
    const kp = shadow(new THREE.Group()); plug.add(kp);
    const kb = shadow(new THREE.Mesh(new THREE.CylinderGeometry(LK.pinR, LK.pinR, LK.keyPin[i] - 0.18, 16), brass)); kb.position.y = (LK.keyPin[i] + 0.18) / 2; kp.add(kb);
    const kt = shadow(new THREE.Mesh(new THREE.ConeGeometry(LK.pinR, 0.18, 16), brass)); kt.rotation.x = Math.PI; kt.position.y = 0.09; kp.add(kt);
    const dp = shadow(new THREE.Mesh(new THREE.CylinderGeometry(LK.pinR, LK.pinR, LK.driver, 16), steel.clone())); G.add(dp);
    const sp = shadow(new THREE.Mesh(new THREE.BufferGeometry(), springM)); G.add(sp);
    return { p, i, kp, dp, sp, key: '' };
  });
  // shear line (lime), glow controlled
  const shearM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0 });
  const shear = new THREE.Mesh(new THREE.BoxGeometry(plugX1 - plugX0, 0.06, 0.02), shearM); shear.position.set((plugX0 + plugX1) / 2, R, 0.03); shear.renderOrder = 20; G.add(shear);
  // blocking marker (red glow) on driver pins that straddle the shear line
  const blockM = new THREE.MeshBasicMaterial({ color: '#F06A5B', toneMapped: false, transparent: true, opacity: 0, depthTest: false });
  const blocks = LK.pins.map(p => { const b = new THREE.Mesh(new THREE.BoxGeometry(2 * LK.pinR + 0.3, 0.16, 0.02), blockM.clone()); b.position.set(p, R, 0.05); b.renderOrder = 22; G.add(b); return b; });
  // keys: one group per key (blade profile rebuilt per frame from the cuts) + bow
  function makeKey(mat, cuts) {
    const g = new THREE.Group(); G.add(g);
    const blade = shadow(new THREE.Mesh(new THREE.BufferGeometry(), mat)); g.add(blade);
    const bow = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.18, 24), mat)); bow.rotation.x = Math.PI / 2; g.add(bow);
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 12), dark); hole.rotation.x = Math.PI / 2; g.add(hole);
    return { g, blade, bow, hole, cuts, last: '' };
  }
  const keys = { right: makeKey(keyRight, LK.rightCuts), wrong: makeKey(keyWrong, LK.wrongCuts), copy: makeKey(flat('#A9C95C'), LK.copyCuts) };
  function placeKey(k, xTip) {
    const keyStr = xTip.toFixed(3);
    if (keyStr !== k.last) {
      k.last = keyStr;
      const s = new THREE.Shape(), x0 = xTip - (plugX1 - plugX0) - 0.6, N = 120;
      s.moveTo(x0, LK.floor); s.lineTo(xTip, LK.floor);
      for (let j = 0; j <= N; j++) { const x = xTip - (xTip - x0) * (j / N); s.lineTo(x, Math.max(LK.floor + 0.04, keyTop(x - 1e-6, xTip, k.cuts))); }
      s.lineTo(x0, LK.floor);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: false }); geo.translate(0, 0, -0.12);
      k.blade.geometry.dispose(); k.blade.geometry = geo;
      k.bow.position.set(x0 - 0.75, (LK.floor + LK.bladeTop) / 2, 0); k.hole.position.copy(k.bow.position).add(V(-0.3, 0, 0));
    }
  }

  const P = {};
  function set(st) {
    const which = st.key || 'none', xTip = st.xTip ?? TIP_IN, cuts = which === 'right' ? LK.rightCuts : which === 'copy' ? LK.copyCuts : LK.wrongCuts;
    for (const k of Object.keys(keys)) keys[k].g.visible = which === k;
    if (which !== 'none') placeKey(keys[which], xTip);
    // stack heights: key pin bottom rides the key top edge (or the floor); driver on top; spring above
    let blocked = 0;
    stacks.forEach(s => {
      const keyH = which === 'none' ? -9 : keyTop(s.p, xTip, cuts);
      const bottom = Math.max(LK.floor, keyH) + (st.lift && st.lift[s.i] ? st.lift[s.i] : 0);
      s.kp.position.set(s.p, bottom, 0);
      const joint = bottom + LK.keyPin[s.i];
      s.dp.position.set(s.p, joint + LK.driver / 2, 0);
      const across = Math.abs(joint - LK.R) > 0.03;
      if (across) blocked++;
      blocks[s.i].material.opacity = across ? (st.showBlock || 0) : 0; s.dp.material.emissiveIntensity = across ? 0.55 * (st.showBlock || 0) : (st.glowDrivers || 0);
      blocks[s.i].position.y = joint > LK.R ? LK.R + 0.0 : LK.R;   // marks the shear line crossing
      const top = joint + LK.driver, k2 = top.toFixed(3);
      if (k2 !== s.key) { s.key = k2; s.sp.geometry.dispose(); const pts = []; const n = 7 * 20;
        for (let j = 0; j <= n; j++) { const u = j / n, a = u * 7 * Math.PI * 2; pts.push(V(s.p + 0.17 * Math.cos(a), top + (LK.chamberTop - top) * u, 0.17 * Math.sin(a))); }
        s.sp.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, 0.035, 5, false); }
    });
    // plug turn: only the right key with all joints at the shear line can turn it fully; otherwise a small jam wiggle
    const turn = st.turn || 0, ang = blocked === 0 ? turn : Math.min(turn, 0.04) * Math.sin((st.t || 0) * 30);
    plug.rotation.x = -ang;
    if (which !== 'none') keys[which].g.rotation.x = -ang;
    shearM.opacity = st.shear || 0;
    brass.emissiveIntensity = st.glowKeyPins || 0; keyRight.emissiveIntensity = st.glowKey || 0;
    Object.assign(P, { blocked, shear: V(LK.plugX1 - 0.6, LK.R, 0.1), keyPin: V(LK.pins[2], (Math.max(LK.floor, which === 'none' ? -9 : keyTop(LK.pins[2], xTip, cuts)) + LK.keyPin[2] / 2), 0.3),
      driver: V(LK.pins[3], LK.R + 0.9, 0.3), spring: V(LK.pins[4], LK.chamberTop - 0.4, 0.3), plug: V(-1.6, -0.4, 0.2), shell: V(-1.6, LK.chamberTop - 0.2, 0.2), face: V(plugX0 - 0.1, 0, 0.4) });
  }
  return { group: G, set, P };
}

// ---------------------------------------------------------------- café: a small lime lock box with a key in its keyhole (facing +z)
export function buildSmallLock(scene) {
  const g = new THREE.Group(); scene.add(g);
  const bx = shadow(box(0.2, 0.13, 0.14, flat(PAL.lime))); bx.position.y = 0.065; g.add(bx);
  const lid = shadow(box(0.205, 0.02, 0.145, flat(PAL.ink))); lid.position.y = 0.14; g.add(lid);
  const cyl = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 20), flat('#C9A25A', { metalness: 0.5 }))); cyl.rotation.x = Math.PI / 2; cyl.position.set(0, 0.08, 0.075); g.add(cyl);
  const keyG = new THREE.Group(); keyG.position.set(0, 0.08, 0.08); g.add(keyG);
  const shaft = shadow(box(0.006, 0.012, 0.03, flat('#C3C8CC', { metalness: 0.6 }))); shaft.position.z = 0.015; keyG.add(shaft);
  const bowM = flat('#9AA2A8', { metalness: 0.5 }); const bow = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.005, 16), bowM)); bow.position.z = 0.04; keyG.add(bow);
  const latch = shadow(box(0.04, 0.012, 0.012, flat('#C3C8CC', { metalness: 0.6 }))); latch.position.set(0.06, 0.13, 0.072); g.add(latch);
  g.userData.set = (turn, right, lidOpen) => { keyG.rotation.z = -turn; bowM.color.set(right ? PAL.lime : '#9AA2A8'); lid.rotation.x = -lidOpen; lid.position.set(0, 0.14 + 0.03 * lidOpen, -0.07 * lidOpen); };
  g.userData.keyLocal = () => V(0, 0.08, 0.12);
  g.userData.set(0, false, 0);
  return g;
}
