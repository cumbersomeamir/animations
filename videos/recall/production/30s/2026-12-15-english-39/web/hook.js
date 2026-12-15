// english-39 props: the giant tape-measure end hook in cut-away (the front half of the blade, the hook and its rivets removed along the
// blade's centre line, cut faces lime), a wooden board for the "hook over an edge and pull" case, a wall for the "push against a wall"
// case, the dashed lime zero line, pull/push arrows, and the small lime tape measure the performer uses in the café.
//
// Mechanism (see docs/SOURCES.md): the hook is one bent piece of steel (a flat tab riveted to the blade + the lip). Its rivet holes are
// slotted, so the hook slides along the blade by about its own thickness. Pulled against an edge, the hook slides out and the scale's
// zero sits at the lip's inside face; pushed against a wall, it slides in and the zero sits at the lip's outside face.
// Drawn sizes are illustrative: the hook thickness (and so the slide) is exaggerated, the lip and tab are shortened and the blade is drawn
// flat (real blades are curved across).
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);

// ---------------------------------------------------------------- constants (giant units; blade-local x: the scale's zero at x = 0)
export const HK = {
  T: 0.28,         // hook steel thickness (= the slide)
  bt: 0.07,        // blade thickness
  bw: 1.6,         // blade width (z); only the back half z in [-bw/2, 0] is drawn
  tabL: 1.15,      // tab length along the blade (from the lip's inside face)
  lipDown: 0.75,   // lip reaches this far below the blade top
  lipW: 1.72,      // lip width (z), a bit wider than the blade
  sw: 0.24,        // slot width (z)
  d: 0.15,         // rivet shaft diameter
  hd: 0.34,        // rivet head diameter
  rv: [0.62],      // rivet position(s) on the cut line (blade-local x)
  xEnd: 16,        // blade drawn to here
  tick: 0.25,      // graduation spacing (illustrative)
};
HK.xb = HK.T;      // blade end (the lip's inside face touches it when pushed in)

function glowTex() {
  if (glowTex.t) return glowTex.t;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); glowTex.t = new THREE.CanvasTexture(c); return glowTex.t;
}
export function glowSprite(color, size) {
  const m = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const sp = new THREE.Sprite(m); sp.scale.set(size, size, 1); sp.renderOrder = 6; return sp;
}

function bladeTexture() {   // graduations along the back edge of the blade top (illustrative spacing, no numbers)
  const pxu = 200, w = Math.round((HK.xEnd - HK.xb) * pxu), h = Math.round(HK.bw / 2 * pxu);
  const c = document.createElement('canvas'); c.width = Math.min(w, 4096); c.height = h; const g = c.getContext('2d');
  const sx = c.width / w;
  g.fillStyle = '#F3E6B3'; g.fillRect(0, 0, c.width, h);
  g.fillStyle = PAL.ink;
  for (let i = 1; HK.tick * i < HK.xEnd; i++) {
    const x = (HK.tick * i - HK.xb) * pxu * sx; if (x < 0) continue;
    const big = i % 4 === 0, L = (big ? 0.42 : 0.22) * pxu;
    g.fillRect(x - 3 * sx, 0, Math.max(2, 6 * sx), L);
    g.fillRect(x - 3 * sx, h - L * 0.8, Math.max(2, 6 * sx), L * 0.8);
    if (big) { g.font = `700 ${Math.round(0.36 * pxu)}px Fredoka`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.save(); g.translate(x + 0.16 * pxu * sx, h * 0.55); g.scale(sx, 1); g.fillText(String(i / 4), 0, 0); g.restore(); }
  }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildHook(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const { T, bt, bw, tabL, lipDown, lipW, sw, d, hd, rv, xEnd, xb } = HK;
  const steel = flat('#B4BBC1', { metalness: 0.55, roughness: 0.32 }), steelDark = flat('#3A4148', { metalness: 0.3, roughness: 0.5 });
  const rivetM = flat('#6F7880', { metalness: 0.6, roughness: 0.3 }), rivetCut = new THREE.MeshBasicMaterial({ color: '#E6EAED' });
  const lime = new THREE.MeshBasicMaterial({ color: PAL.lime }), bladeM = flat('#F3E6B3'), bladeSide = flat('#D9CB93');
  const hookHi = flat('#A7B0B7', { metalness: 0.3, roughness: 0.4, emissive: PAL.lime, emissiveIntensity: 0 });

  // ---- blade (moves along x by st.X; blade-local zero at x = 0)
  const blade = new THREE.Group(); G.add(blade);
  const bl = shadow(box(xEnd - xb, bt, bw / 2, [bladeSide, bladeSide, bladeM, bladeSide, bladeSide, bladeSide]));
  bl.position.set((xb + xEnd) / 2, -bt / 2, -bw / 4); blade.add(bl);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(xEnd - xb, bw / 2), new THREE.MeshStandardMaterial({ map: bladeTexture(), roughness: 0.8 }));
  top.rotation.x = -Math.PI / 2; top.position.set((xb + xEnd) / 2, 0.0015, -bw / 4); top.receiveShadow = true; blade.add(top);
  const bladeCut = new THREE.Mesh(new THREE.PlaneGeometry(xEnd - xb, bt), lime); bladeCut.position.set((xb + xEnd) / 2, -bt / 2, 0.002); blade.add(bladeCut);
  // rivets: fixed in the blade (the slots are in the hook's tab); half cylinders cut on z = 0 with a bright section
  const rivets = rv.map(x => {
    const r = new THREE.Group(); r.position.set(x, 0, 0); blade.add(r);
    const shaft = shadow(new THREE.Mesh(new THREE.CylinderGeometry(d / 2, d / 2, T + bt + 0.06, 12, 1, false, Math.PI / 2, Math.PI), rivetM));
    shaft.position.y = (T - bt) / 2; r.add(shaft);
    const head = shadow(new THREE.Mesh(new THREE.SphereGeometry(hd / 2, 14, 6, Math.PI / 2, Math.PI, 0, Math.PI / 2), rivetM));
    head.scale.y = 0.42; head.position.y = T; r.add(head);
    const foot = shadow(new THREE.Mesh(new THREE.CylinderGeometry(hd / 2 * 0.9, hd / 2 * 0.9, 0.05, 14, 1, false, Math.PI / 2, Math.PI), rivetM));
    foot.position.y = -bt - 0.025; r.add(foot);
    // section face: shaft rectangle + head half-ellipse + foot
    const s = new THREE.Shape(); s.moveTo(-d / 2, -bt - 0.05); s.lineTo(-hd / 2 * 0.9, -bt - 0.05); s.lineTo(-hd / 2 * 0.9, -bt); s.lineTo(-d / 2, -bt); s.lineTo(-d / 2, T);
    for (let i = 0; i <= 10; i++) { const a = Math.PI - Math.PI * i / 10; s.lineTo(hd / 2 * Math.cos(a), T + hd / 2 * 0.42 * Math.sin(a)); }
    s.lineTo(d / 2, T); s.lineTo(d / 2, -bt); s.lineTo(hd / 2 * 0.9, -bt); s.lineTo(hd / 2 * 0.9, -bt - 0.05); s.closePath();
    const sec = new THREE.Mesh(new THREE.ShapeGeometry(s), rivetCut); sec.position.z = 0.004; r.add(sec);
    const glow = glowSprite(PAL.lime, 0.55); glow.position.set(0, T / 2, 0.05); r.add(glow);
    return { r, glow };
  });

  // ---- hook (moves with the blade + slide h; lip inside face at blade-local x = h)
  const hook = new THREE.Group(); blade.add(hook);
  const secM = new THREE.MeshBasicMaterial({ color: '#DCE1E4' }), edgeM = new THREE.MeshBasicMaterial({ color: PAL.lime });
  const section = (parent, pts, z = 0.003, fill = secM) => {   // cut face: light-steel fill + lime outline (axis-aligned polygon, CCW)
    const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const f = new THREE.Mesh(new THREE.ShapeGeometry(sh), fill); f.position.z = z; parent.add(f);
    const e = 0.024;
    pts.forEach(([x0, y0], i) => {
      const [x1, y1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, y1 - y0);
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 !== x0 ? L + e : e, y1 !== y0 ? L + e : e, 0.012), edgeM);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, z + 0.004); parent.add(m);
    });
  };
  // the lip hangs from its outer top corner (pivot) so the payoff can show a bent hook
  const lipP = new THREE.Group(); lipP.position.set(-T, T, 0); hook.add(lipP);
  const lipM = flat('#A7B0B7', { metalness: 0.3, roughness: 0.4, emissive: PAL.lime, emissiveIntensity: 0 });
  const lip = shadow(box(T, lipDown + T, lipW / 2, lipM)); lip.position.set(T / 2, -(lipDown + T) / 2, -lipW / 4); lipP.add(lip);
  const lipSec = new THREE.Group(); lipSec.position.set(T, -T, 0); lipP.add(lipSec);
  // tab: back strip (z < -sw/2) continuous; front strip (-sw/2 < z < 0) broken by the two slots; slots run from (rv - T - d/2) to (rv + d/2)
  //   in tab coordinates (tab x = blade x - h), so the rivet sits at the slot's inner end when pulled out (h = 0) and at the outer end when
  //   pushed in (h = T)
  const back = shadow(box(tabL, T, bw / 2 - sw / 2, hookHi)); back.position.set(tabL / 2, T / 2, -(bw / 2 + sw / 2) / 2); hook.add(back);
  const slots = rv.map(x => [x - T - d / 2, x + d / 2]);
  const pieces = []; let x0 = 0;
  for (const [a, b] of slots) { pieces.push([x0, a]); x0 = b; }
  pieces.push([x0, tabL]);
  const lipSecM = new THREE.MeshBasicMaterial({ color: '#DCE1E4' });
  section(lipSec, [[-T, -lipDown], [0, -lipDown], [0, T], [-T, T]], 0.003, lipSecM);
  pieces.forEach(([a, b], i) => {
    const p = shadow(box(b - a, T, sw / 2, hookHi)); p.position.set((a + b) / 2, T / 2, -sw / 4); hook.add(p);
    section(hook, [[a, 0], [b, 0], [b, T], [a, T]]);
  });
  // dark slot walls (the back wall of each slot) so the gap reads
  const slotWalls = slots.map(([a, b]) => { const m = box(b - a, T * 0.98, 0.01, steelDark); m.position.set((a + b) / 2, T / 2, -sw / 2 + 0.006); hook.add(m); return m; });
  // gap glows: at the blade end (between the lip's inside face and the blade end) and in each slot (on the free side of the rivet)
  const gapM = new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const endGap = new THREE.Mesh(new THREE.BoxGeometry(1, bt + 0.04, bw / 2 + 0.02), gapM); endGap.renderOrder = 4; G.add(endGap);
  const slotGaps = rv.map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, T * 0.9, sw / 2 + 0.01), gapM); m.renderOrder = 4; G.add(m); return m; });

  // ---- props: board (pull case) and wall (push case), positioned in the parent group (world-fixed)
  const wood = flat('#B9824F'), woodEnd = flat('#9C6A3E'), plaster = flat('#D8D1C2');
  const board = new THREE.Group(); G.add(board);
  { const b = shadow(new THREE.Mesh(new THREE.BoxGeometry(14, 1.6, 2.4), [woodEnd, wood, wood, wood, wood, wood])); b.position.set(7, -bt - 0.8, -1.2); board.add(b);
    for (let i = 0; i < 6; i++) { const g = box(14, 0.012, 0.01, woodEnd); g.position.set(7, -bt - 0.25 - i * 0.22, 0.006); board.add(g); } }
  const wall = new THREE.Group(); G.add(wall);
  { const w = shadow(new THREE.Mesh(new THREE.BoxGeometry(3, 7, 3.2), plaster)); w.position.set(-1.5, 0, -1.6); wall.add(w); }
  // ---- the tape measure's case (context, carried by the blade; the blade leaves it through the mouth at the bottom left)
  const caseG = new THREE.Group(); blade.add(caseG);
  { const limeM = flat(PAL.lime), inkM = flat(PAL.ink), cx0 = 4.6, cx1 = 8.4, cy0 = -0.75, cy1 = 2.95, r = 0.55;
    const sh = new THREE.Shape(); sh.moveTo(cx0 + r, cy0); sh.lineTo(cx1 - r, cy0); sh.quadraticCurveTo(cx1, cy0, cx1, cy0 + r); sh.lineTo(cx1, cy1 - r); sh.quadraticCurveTo(cx1, cy1, cx1 - r, cy1);
    sh.lineTo(cx0 + r, cy1); sh.quadraticCurveTo(cx0, cy1, cx0, cy1 - r); sh.lineTo(cx0, cy0 + r); sh.quadraticCurveTo(cx0, cy0, cx0 + r, cy0);
    const body = shadow(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 2.0, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1 }), limeM)); body.position.z = -1.9; caseG.add(body);
    const face = new THREE.Mesh(new THREE.CircleGeometry(1.15, 24), inkM); face.position.set((cx0 + cx1) / 2, (cy0 + cy1) / 2 + 0.2, 0.19); caseG.add(face);
    const lock = shadow(box(0.7, 0.35, 0.8, inkM)); lock.position.set(cx0 + 1.0, cy1 + 0.12, -0.9); caseG.add(lock);
    const mouth = box(0.25, 0.28, bw / 2 + 0.12, inkM); mouth.position.set(cx0 - 0.02, -bt / 2, -bw / 4); caseG.add(mouth); }
  // ---- zero line: a dashed lime vertical line at the scale's zero (moves with the blade)
  const zero = new THREE.Group(); blade.add(zero);
  const dashM = new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true, opacity: 0, toneMapped: false, depthTest: false });
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.13, 0.028), dashM); m.position.set(0, 0.95 - i * 0.24, 0.02); m.renderOrder = 7; zero.add(m); }
  // ---- arrows (pull to +x / push to -x), lime with an ink backing, carried by the blade
  const mkArrow = () => {
    const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: PAL.lime, transparent: true, opacity: 0, toneMapped: false }), mb = new THREE.MeshBasicMaterial({ color: PAL.ink, transparent: true, opacity: 0 });
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.36, 3), m); head.rotation.z = -Math.PI / 2; head.position.x = 0.62; g.add(head);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.04), m); shaft.position.x = 0.05; g.add(shaft);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.2, 0.02), mb); bk.position.set(0.18, 0, -0.03); g.add(bk);
    g.set = a => { m.opacity = a; mb.opacity = 0.6 * a; g.visible = a > 0.01; };
    g.set(0); return g;
  };
  const pullA = mkArrow(); blade.add(pullA);
  const pushA = mkArrow(); pushA.rotation.z = Math.PI; blade.add(pushA);

  const W = (x, y, z = 0) => G.localToWorld(V(x, y, z));
  const P = {};
  function set(st) {
    const h = Math.min(T, Math.max(0, st.h));
    blade.position.x = st.X; hook.position.x = h;
    hookHi.emissiveIntensity = st.hookHi || 0; lipM.emissiveIntensity = st.hookHi || 0;
    lipP.rotation.z = -(st.bend || 0); lipM.color.set(st.bend > 0.01 ? '#C9765A' : '#A7B0B7'); lipSecM.color.set(st.bend > 0.01 ? '#F2B39B' : '#DCE1E4');
    board.visible = !!st.board; board.position.x = st.boardX ?? 0;
    wall.visible = !!st.wall; wall.position.x = st.wallX ?? 0;
    dashM.opacity = st.zeroA || 0; zero.visible = (st.zeroA || 0) > 0.01;
    // gaps (in G coordinates)
    const ga = st.gapA || 0; gapM.opacity = 0.8 * ga;
    const gw = Math.max(0.0001, xb - h); endGap.visible = ga > 0.01 && xb - h > 0.01; endGap.scale.x = gw; endGap.position.set(st.X + h + gw / 2, -bt / 2, -bw / 4);
    slotGaps.forEach((m, i) => { const w = Math.max(0.0001, T - h); m.visible = ga > 0.01 && T - h > 0.01; m.scale.x = w; m.position.set(st.X + rv[i] - d / 2 - w / 2, T / 2, -sw / 4); });
    rivets.forEach(o => { o.glow.material.opacity = 0.8 * (st.rivetHi || 0); });
    pullA.set(st.pullA || 0); pullA.position.set(st.arrowX ?? 3.2, 0.45, 0.05); pullA.scale.setScalar(0.7);
    pushA.set(st.pushA || 0); pushA.position.set(st.arrowX ?? 3.2, 0.45, 0.05); pushA.scale.setScalar(0.7);
    Object.assign(P, {
      h, lipIn: W(st.X + h, -0.45, 0.02), lipOut: W(st.X + h - T, -0.45, 0.02), lipMid: W(st.X + h - T / 2, -0.7, 0.02),
      bladeEnd: W(st.X + xb, 0.0, 0.02), rivet: W(st.X + rv[0], T + 0.1, 0.02), slot: W(st.X + rv[0] - d / 2 - T / 2, T * 0.5, 0.02), lipTop: W(st.X + h - T / 2, T + 0.05, 0.02), lipTip: lipP.localToWorld(V(T * 0.5, -(lipDown + T) + 0.05, 0.03)),
      zeroTop: W(st.X, 0.95, 0.02), zeroLow: W(st.X, -0.9, 0.02),
    });
    return P;
  }
  return { group: G, set, P, W, parts: { blade, hook } };
}

// ---------------------------------------------------------------- the small lime tape measure (café); local origin at the case centre
// The café hook's wiggle is exaggerated (drawn ~4 mm) so it reads at this distance.
export function buildSmallTape(scene) {
  const g = new THREE.Group(); scene.add(g);
  const s = 0.017;   // case ~7.5 cm
  const cas = shadow(new THREE.Mesh(new THREE.BoxGeometry(4.4 * s, 4.3 * s, 1.9 * s), flat(PAL.lime))); g.add(cas);
  const face = new THREE.Mesh(new THREE.CylinderGeometry(1.3 * s, 1.3 * s, 0.02 * s + 0.001, 24), flat(PAL.ink)); face.rotation.x = Math.PI / 2; face.position.z = 0.95 * s + 0.0006; g.add(face);
  const btn = shadow(box(0.6 * s, 0.25 * s, 0.6 * s, flat(PAL.ink))); btn.position.set(-1.2 * s, 2.15 * s + 0.12 * s - 0.15 * s, 0); g.add(btn);
  const tape = shadow(new THREE.Mesh(new THREE.BoxGeometry(1, 0.0012, 0.6 * s), flat('#F3E6B3'))); g.add(tape);
  const hookG = new THREE.Group(); g.add(hookG);
  const hm = flat('#C3C9CE', { metalness: 0.5, roughness: 0.3, emissive: PAL.lime, emissiveIntensity: 0 });
  const lipS = shadow(box(0.0022, 0.016, 0.6 * s + 0.003, hm)); lipS.position.set(-0.0011, -0.006, 0); hookG.add(lipS);
  const tabS = shadow(box(0.014, 0.0018, 0.6 * s - 0.001, hm)); tabS.position.set(0.007, 0.0015, 0); hookG.add(tabS);
  const yT = -2.15 * s + 0.64 * s;
  g.userData.set = (len, slide = 0, hi = 0) => {   // tape extends toward -x (the performer's left hand); slide 0 = out .. 1 = in
    const L = Math.max(0.002, len); tape.scale.x = L; tape.position.set(-2.2 * s - L / 2, yT, 0);
    hookG.position.set(-2.2 * s - L - 0.006 + 0.006 * slide, yT, 0); hm.emissiveIntensity = hi;
  };
  g.userData.hookLocal = len => new THREE.Vector3(-2.2 * s - len - 0.002, yT, 0);
  g.userData.set(0.25, 0);
  return g;
}
