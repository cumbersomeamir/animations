// english-28 props: the giant tape-measure cut-away (lime case with its front plate removed, a fixed post, a reel (drum) carrying the
// wound steel tape, the flat spiral return spring between post and drum, the tape running over an anvil at the mouth and out to the
// hook, the lock: a slide on the case's front edge linked to a rubber shoe that pinches the tape against the anvil) and the small lime
// tape measure the performer uses in the café.
//
// Mechanism (Milwaukee US 11,092,418; Cooper/Apex US 7,555,845; Stanley US 3,942,738 (Rutty); Stanley-Mabo US 4,131,244): the tape is
// wound on a reel; a spring is anchored at one end to the drum and at the other to a post fixed to the case; extending the tape rotates
// the reel and tensions the spring, storing energy; the spring then drives the reel to retract the tape; a lock wedges a shoe onto the
// tape, forcing it against a wall of the casing so friction holds it against the return spring; releasing lets the spring recoil it.
// Sizes, turns, speeds and colours are illustrative; some designs brake the drum instead, or put the spring beside the reel.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

// ---------------------------------------------------------------- constants (giant units)
export const TP = {
  x0: -2.2, x1: 2.2, y0: 0, y1: 4.3, r: 0.45, wall: 0.2, zb: -0.9, zf: 0.9,   // case
  mouthA: 0.5, mouthB: 0.82, tapeY: 0.64,                                      // mouth slot in the right wall; tape height through it
  axis: [-0.35, 2.3], post: 0.2, hub: 0.95, Rf: 1.7, Lmax: 7.5,              // reel
  spIn: 0.27, spOut: 0.84, n0: 3,                                              // spiral spring (turns at rest)
  tapeW: 0.6, anvilX0: 1.35, shoeX0: 1.55, shoeX1: 1.98, shoeUp: 0.2,
};
TP.k = (TP.Rf * TP.Rf - TP.hub * TP.hub) / TP.Lmax;
TP.R = L => Math.sqrt(Math.max(TP.hub * TP.hub, TP.Rf * TP.Rf - TP.k * L));
TP.rho = L => (2 / TP.k) * (TP.Rf - TP.R(L));   // reel rotation (rad, CCW) after L of tape has come off

function rrect(x0, y0, x1, y1, r, n = 7) {   // CCW points starting at the right side's lower end
  const P = [], arc = (cx, cy, a0) => { for (let i = 0; i <= n; i++) { const a = a0 + (Math.PI / 2) * (i / n); P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, Math.PI / 2); arc(x0 + r, y0 + r, Math.PI); arc(x1 - r, y0 + r, Math.PI * 1.5);
  return P;   // starts at (x1, y1 - r) after the first arc point; the right side runs from (x1, y0 + r) up to (x1, y1 - r)
}

export function buildGiantTape(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const lime = flat(PAL.lime), limeDark = flat('#93B84A'), ink = flat(PAL.ink), inkSoft = flat('#2E3428'), rubber = flat('#1E2124', { roughness: 0.7 });
  const insideM = flat('#4A5638', { side: THREE.DoubleSide }), steel = flat('#B9BEC2', { metalness: 0.55, roughness: 0.35 });
  const tapeM = flat('#F3E6B3', { side: THREE.DoubleSide }), tickM = new THREE.MeshBasicMaterial({ color: PAL.ink });
  const springM = flat('#5C6670', { metalness: 0.6, roughness: 0.35, emissive: PAL.lime, emissiveIntensity: 0, side: THREE.DoubleSide });
  const shoeM = flat('#1E2124', { roughness: 0.7, emissive: PAL.lime, emissiveIntensity: 0 });
  const { x0, y0, x1, y1, r, wall, zb, zf } = TP;

  // case: back plate (rounded rect) + C-shaped side wall with the mouth slot; front plate removed (cut-away)
  const outer = rrect(x0, y0, x1, y1, r), inner = rrect(x0 + wall, y0 + wall, x1 - wall, y1 - wall, r - 0.2 + 0.01);
  const plate = new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x, y)));
  const back = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(plate, { depth: 0.18, bevelEnabled: false }), lime)); back.position.z = zb; G.add(back);
  const backIn = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(inner.map(([x, y]) => new THREE.Vector2(x, y)))), insideM); backIn.position.z = zb + 0.185; G.add(backIn);
  { // side wall ring with a gap at the mouth (right side, y mouthA..mouthB)
    const s = new THREE.Shape();
    const oPts = [[x1, TP.mouthB], ...outer.filter(([x, y]) => !(x >= x1 - 1e-6 && y < TP.mouthB)), [x1, y0 + r], [x1, TP.mouthA]];
    const iPts = [[x1 - wall, TP.mouthA], ...inner.slice().reverse().filter(([x, y]) => !(x >= x1 - wall - 1e-6 && y < TP.mouthB)), [x1 - wall, TP.mouthB]];
    // order: outer CCW from the mouth top round to the mouth bottom; inner back the other way
    const oOrdered = oPts, iOrdered = iPts;
    s.moveTo(...oOrdered[0]); for (const p of oOrdered.slice(1)) s.lineTo(...p); for (const p of iOrdered) s.lineTo(...p); s.closePath();
    const ring = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: zf - zb - 0.18, bevelEnabled: false }), lime)); ring.position.z = zb + 0.18; G.add(ring);
  }
  // ink grip panels on the outside of the back plate edge + the cut rim highlight
  const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x * 1.0, y))), { depth: 0.01, bevelEnabled: false }), limeDark); rim.visible = false; G.add(rim);
  // anvil under the tape at the mouth (part of the case)
  const anvil = shadow(box(x1 - TP.anvilX0, TP.tapeY - 0.02 - TP.mouthA + 0.12, TP.tapeW + 0.3, limeDark)); anvil.position.set((x1 + TP.anvilX0) / 2, (TP.tapeY - 0.02 + TP.mouthA - 0.12) / 2, 0); G.add(anvil);
  // fixed post (on the back plate)
  const post = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TP.post, TP.post, zf - zb - 0.4, 16), inkSoft)); post.rotation.x = Math.PI / 2; post.position.set(TP.axis[0], TP.axis[1], 0); G.add(post);
  const postSlot = box(0.06, 0.2, 0.62, steel); postSlot.position.set(TP.axis[0], TP.axis[1] + TP.post - 0.02, 0); G.add(postSlot);
  // reel: drum barrel + back flange with marks (rotates)
  const reel = new THREE.Group(); reel.position.set(TP.axis[0], TP.axis[1], 0); G.add(reel);
  const barrel = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TP.hub, TP.hub, TP.tapeW + 0.04, 40, 1, true), flat('#3E4A57', { side: THREE.DoubleSide }))); barrel.rotation.x = Math.PI / 2; reel.add(barrel);
  const flange = shadow(new THREE.Mesh(new THREE.CylinderGeometry(TP.Rf + 0.08, TP.Rf + 0.08, 0.06, 48), flat('#2E3A46'))); flange.rotation.x = Math.PI / 2; flange.position.z = -TP.tapeW / 2 - 0.05; reel.add(flange);
  for (let i = 0; i < 3; i++) { const m = box(0.42, 0.09, 0.02, lime); const a = i * Math.PI * 2 / 3; m.position.set(Math.cos(a) * (TP.Rf - 0.1), Math.sin(a) * (TP.Rf - 0.1), -TP.tapeW / 2 - 0.015); m.rotation.z = a; reel.add(m); }
  const anchor = box(0.08, 0.14, TP.tapeW, steel); anchor.position.set(0, -TP.hub + 0.06, 0); reel.add(anchor);   // spring's outer end on the drum
  // wound tape roll (outer surface + front face with layer rings), rebuilt by scale
  const roll = new THREE.Group(); G.add(roll); roll.position.set(TP.axis[0], TP.axis[1], 0);
  const rollSide = shadow(new THREE.Mesh(new THREE.CylinderGeometry(1, 1, TP.tapeW, 48, 1, true), tapeM)); rollSide.rotation.x = Math.PI / 2; roll.add(rollSide);
  const rollFace = new THREE.Mesh(new THREE.RingGeometry(TP.hub, 1, 48, 1), flat('#E7D79A', { side: THREE.DoubleSide })); rollFace.position.z = TP.tapeW / 2 + 0.002; roll.add(rollFace);
  const layers = [0, 1, 2, 3, 4, 5].map(() => { const t = new THREE.Mesh(new THREE.TorusGeometry(1, 0.008, 3, 48), tickM); t.position.z = TP.tapeW / 2 + 0.004; roll.add(t); return t; });
  // spiral spring ribbon (rebuilt per frame)
  const spring = shadow(new THREE.Mesh(new THREE.BufferGeometry(), springM)); spring.position.set(TP.axis[0], TP.axis[1], 0); G.add(spring);
  // free tape: roll -> mouth (inside), mouth -> hook (outside), with ticks; hook
  const tapeIn = shadow(new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, TP.tapeW), tapeM)); G.add(tapeIn);
  const tapeOut = shadow(new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, TP.tapeW), tapeM)); G.add(tapeOut);
  const ticks = new THREE.Group(); G.add(ticks);
  for (let i = 0; i < 60; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.005, i % 4 === 0 ? 0.3 : 0.16), tickM); t.position.set(0.25 * i, 0.018, -TP.tapeW / 2 + (i % 4 === 0 ? 0.15 : 0.08)); ticks.add(t); }
  const hook = new THREE.Group(); G.add(hook);
  { const h1 = shadow(box(0.06, 0.42, TP.tapeW + 0.06, steel)); h1.position.set(0.03, -0.16, 0); hook.add(h1);
    const h2 = shadow(box(0.22, 0.04, TP.tapeW + 0.06, steel)); h2.position.set(-0.1, 0.03, 0); hook.add(h2); }
  // lock: slide on the right edge (outside), link through the wall, shoe above the tape at the mouth
  const lock = new THREE.Group(); G.add(lock);
  const tab = shadow(box(0.3, 0.5, 0.22, ink)); tab.position.set(x1 - 0.1, 1.55, zf + 0.1); lock.add(tab);   // slide on the case's front edge
  const tabLime = box(0.31, 0.12, 0.23, lime); tabLime.position.set(x1 - 0.1, 1.72, zf + 0.1); lock.add(tabLime);
  const link = shadow(box(0.1, 1.55 - (TP.tapeY + 0.2 + TP.shoeUp), 0.16, inkSoft)); link.position.set((TP.shoeX0 + TP.shoeX1) / 2 + 0.1, (1.55 + TP.tapeY + 0.2 + TP.shoeUp) / 2, 0); lock.add(link);
  const bridge = shadow(box(0.1, 0.1, zf + 0.05, inkSoft)); bridge.position.set(x1 - 0.1, 1.55, (zf + 0.05) / 2); lock.add(bridge);
  const cross = shadow(box(x1 - 0.1 - ((TP.shoeX0 + TP.shoeX1) / 2 + 0.1), 0.1, 0.1, inkSoft)); cross.position.set((x1 - 0.1 + (TP.shoeX0 + TP.shoeX1) / 2 + 0.1) / 2, 1.55, 0); lock.add(cross);
  const shoe = shadow(box(TP.shoeX1 - TP.shoeX0, 0.2, TP.tapeW + 0.1, shoeM)); shoe.position.set((TP.shoeX0 + TP.shoeX1) / 2, TP.tapeY + 0.015 + 0.1 + TP.shoeUp, 0); lock.add(shoe);
  const slotM = box(0.12, 0.8, 0.04, rubber); slotM.position.set(x1 - 0.1, 1.5, zf + 0.005); G.add(slotM);

  let springKey = '';
  function springGeom(rho) {
    const N = TP.n0 + rho / (Math.PI * 2), a0 = Math.PI / 2, segs = Math.ceil(N * 64), pos = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const s = i / segs, rr = TP.spIn + (TP.spOut - TP.spIn) * Math.pow(s, 1.0 + 0.35 * Math.min(1, rho / 5)), a = a0 + s * (Math.PI * 2 * TP.n0 + rho);
      for (const z of [-0.26, 0.26]) pos.push(rr * Math.cos(a), rr * Math.sin(a), z);
      if (i < segs) { const b = i * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const P = {};
  function set(st) {
    const L = Math.max(0, st.L), R = TP.R(L), rho = TP.rho(L);
    reel.rotation.z = rho;
    roll.scale.set(R, R, 1); rollFace.scale.set(1, 1, 1);
    rollFace.geometry.dispose(); rollFace.geometry = new THREE.RingGeometry(TP.hub / R, 1, 48, 1);
    layers.forEach((t, i) => { const rr = TP.hub + (R - TP.hub) * (i + 1) / 7; t.scale.set(rr / R, rr / R, 1); });
    const key = rho.toFixed(3);
    if (key !== springKey) { springKey = key; spring.geometry.dispose(); spring.geometry = springGeom(rho); }
    springM.emissiveIntensity = st.glowSpring || 0; shoeM.emissiveIntensity = st.glowShoe || 0;
    // tangent from the mouth's inner point M to the roll (lower side)
    const [ax, ay] = TP.axis, Mx = TP.anvilX0, My = TP.tapeY, dx = Mx - ax, dy = My - ay, d = Math.hypot(dx, dy);
    const beta = Math.atan2(dy, dx), alpha = Math.acos(Math.min(1, R / d)), ta = beta - alpha;
    const Tx = ax + R * Math.cos(ta), Ty = ay + R * Math.sin(ta);
    const segL = Math.hypot(Mx - Tx, My - Ty); tapeIn.scale.x = segL; tapeIn.position.set((Mx + Tx) / 2, (My + Ty) / 2, 0); tapeIn.rotation.z = Math.atan2(My - Ty, Mx - Tx);
    const out = Math.max(0.001, x1 - Mx + L); tapeOut.scale.x = out; tapeOut.position.set(Mx + out / 2, TP.tapeY, 0);
    ticks.position.set(x1 + L - 0.25 * Math.floor(L / 0.25) - 0.0, TP.tapeY, 0);
    ticks.children.forEach((t, i) => { const x = ticks.position.x + 0.25 * i; t.visible = x < x1 + L - 0.05 && x > Mx; });
    hook.position.set(x1 + L + 0.02, TP.tapeY, 0);
    const lk = st.lock || 0; lock.position.y = -TP.shoeUp * lk;
    Object.assign(P, { L, R, rho, hook: V(x1 + L, TP.tapeY, 0), shoe: V((TP.shoeX0 + TP.shoeX1) / 2, TP.tapeY + 0.2 + TP.shoeUp * (1 - lk), 0.3), tab: V(x1 - 0.1, 1.55 - TP.shoeUp * lk, zf + 0.2), tangent: V(Tx, Ty, 0.3) });
  }
  return { group: G, set, P };
}

// ---------------------------------------------------------------- the small lime tape measure (café); local origin at the case centre
export function buildSmallTape(scene) {
  const g = new THREE.Group(); scene.add(g);
  const s = 0.017;   // 1 giant unit -> 1.7 cm (case ~7.5 cm)
  const cas = shadow(new THREE.Mesh(new THREE.BoxGeometry(4.4 * s, 4.3 * s, 1.9 * s), flat(PAL.lime))); g.add(cas);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(1.3 * s, 1.3 * s, 0.02 * s + 0.001, 24), flat(PAL.ink)); face.rotation.x = Math.PI / 2; face.position.z = 0.95 * s + 0.0006; g.add(face);
  const btn = shadow(box(0.6 * s, 0.25 * s, 0.6 * s, flat(PAL.ink))); g.add(btn);
  const tape = shadow(new THREE.Mesh(new THREE.BoxGeometry(1, 0.0012, 0.6 * s), flat('#F3E6B3'))); g.add(tape);
  const hook = shadow(box(0.0015, 0.012, 0.6 * s + 0.002, flat('#B9BEC2', { metalness: 0.5 }))); g.add(hook);
  const yT = -2.15 * s + 0.64 * s;
  g.userData.set = (len, lock) => {   // tape extends toward -x (the performer's left hand)
    const L = Math.max(0.002, len); tape.scale.x = L; tape.position.set(-2.2 * s - L / 2, yT, 0); hook.position.set(-2.2 * s - L, yT - 0.004, 0);
    btn.position.set(-1.2 * s, 2.15 * s + 0.12 * s - 0.15 * s * lock, 0);
  };
  g.userData.hookLocal = len => new THREE.Vector3(-2.2 * s - len, yT, 0);
  g.userData.set(0, 0);
  return g;
}
