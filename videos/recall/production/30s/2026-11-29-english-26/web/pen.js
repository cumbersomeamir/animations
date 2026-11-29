// english-26 props: the giant click-pen cut-away (a ridged cam sleeve with alternating ledges and long channels, a lime rotating cam
// with four lugs, a non-rotating push button with slanted teeth, the ink tube with its collar and return spring, the lime barrel cut in
// half), the lug's traced path, and the small lime pen the performer clicks in the café.
//
// Mechanism (K. Weisser, US Patent 3,137,276 "Protract-retract mechanism and writing instrument including same", filed 1955):
// a non-rotating push member with downwardly inclined teeth; a rotating lug member seated on the ink cartridge (the cartridge moves
// with it); a cam inside the barrel made of downward teeth with inclined lower ends, deep channels and shallow channels between them;
// one spring urging the lugs up toward the push button. Pressing drives the lugs down and the inclined teeth turn the lug member;
// on release the inclined tooth bottoms turn it on into the next channel; "locked in a protracted position by the lower face of the
// shallow channel"; in the deep channel the lug rises to the "retracted position". Mitsubishi Pencil, US 5,918,993: the axial force "is
// converted into a rotating force in the circumferential direction" and a return spring urges the writing member rearward.
// Drawn here as ledges (short notches) and long channels; counts, sizes, angles and travel are illustrative, and makers vary.
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };

// ---------------------------------------------------------------- mechanism constants (giant units; angles in radians)
export const PN = {
  p: Math.PI / 4,      // spacing between channel positions (ledge, long, ledge, long ... = 8 around)
  cw: 0.34,            // channel / notch width (angle)
  w: 0.3,              // lug width (angle)
  s: 0.78,             // slope of every inclined face (rise per radian)
  delta: 0.38,         // turn given by the button's slanted teeth during a press
  yLedge: 0.75,        // lug-top height when caught on a ledge (tip out)
  yLong: 1.65,         // lug-top height at the top of a long channel (tip in)
  yClear: -0.16,       // below this the lugs are clear of the ridges
  yB: -0.46,           // bottom of the press
  crownTop: 2.15, rIn: 0.82, rOut: 1.0,       // ridged sleeve
  camR: 0.6, lugR: 1.1, lugH: 0.5,          // cam body and lugs
  btnIn: 0.6, btnOut: 0.8, btnLen: 1.9,      // push button tube; its teeth hang 0.61 below the tooth tops
  barrelR: 1.27, barrelIn: 1.15, barrelTop: 2.7, barrelBot: -3.8, coneBot: -5.0,
  refillR: 0.26, refillLen: 6.45, collarAt: -1.65, shoulderY: -2.9,
};
const { p, cw, w, s, delta } = PN;
PN.ySlideStart = s * (delta - cw / 2);      // lug top meets a ridge's slanted end
PN.ySlideEnd = s * (p - cw / 2);            // lug enters the next channel
PN.btnRest = y => y + s * (delta + w / 2);  // button tooth-top height when resting on a lug sitting in a channel (lug top y)
PN.lugBase = j => -p + j * 2 * p;           // lug angles on the cam (cam angle 0 = lugs in the long channels at ±45°, ±135°)
export const isLedge = a => { const k = Math.round(a / p); return ((k % 2) + 2) % 2 === 0; };   // ledges at 0, 90, 180, 270°

/** bottom of the ridged sleeve at angle x (sleeve material spans b(x)..crownTop); periodic over 2p */
function sleeveBottom(x) {
  const L = -p, period = 2 * p;
  let u = ((x - L) % period + period) % period;                       // 0 at a long-channel centre
  if (u < cw / 2) return PN.yLong + s * u;                             // long channel (right half): its top face
  if (u < p - cw / 2) return s * (u - cw / 2);                         // tooth A: slanted end rising to the right
  if (u < p + cw / 2) return PN.yLedge + s * (u - p);                  // ledge notch: its top face
  if (u < 2 * p - cw / 2) return s * (u - p - cw / 2);                 // tooth B
  return PN.yLong + s * (u - 2 * p);                                   // long channel (left half)
}
function sleeveProfile(x0, x1) {   // samples with duplicated x at the vertical walls
  const pts = [], period = 2 * p, walls = [];
  for (let k = Math.floor((x0 + p) / period) - 1; k <= Math.ceil((x1 + p) / period) + 1; k++) {
    const L = -p + k * period;
    walls.push(L + cw / 2, L + p - cw / 2, L + p + cw / 2, L + 2 * p - cw / 2);
  }
  const xs = [];
  for (let x = x0; x <= x1 + 1e-9; x += 0.035) xs.push(x);
  for (const wx of walls) if (wx > x0 && wx < x1) xs.push(wx - 1e-4, wx + 1e-4);
  xs.sort((a, b) => a - b);
  for (const x of xs) pts.push([x, sleeveBottom(x), PN.crownTop]);
  return pts;
}

/** Closed band between radii rIn..rOut built from a profile [[angle, yBottom, yTop], ...] (angle increasing). */
function bandGeometry(pts, rIn, rOut, closed = false) {
  const pos = [], P = (r, x, y) => [r * Math.sin(x), y, r * Math.cos(x)];
  const quad = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  const n = pts.length, last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const A = pts[i], B = pts[(i + 1) % n];
    if (Math.abs(B[0] - A[0]) > 1e-6 || closed) {
      quad(P(rOut, A[0], A[1]), P(rOut, B[0], B[1]), P(rOut, B[0], B[2]), P(rOut, A[0], A[2]));   // outer face
      quad(P(rIn, A[0], A[1]), P(rIn, A[0], A[2]), P(rIn, B[0], B[2]), P(rIn, B[0], B[1]));       // inner face
    }
    quad(P(rIn, A[0], A[1]), P(rIn, B[0], B[1]), P(rOut, B[0], B[1]), P(rOut, A[0], A[1]));       // underside (slopes and walls)
    quad(P(rIn, A[0], A[2]), P(rOut, A[0], A[2]), P(rOut, B[0], B[2]), P(rIn, B[0], B[2]));       // top
  }
  if (!closed) for (const [E, sgn] of [[pts[0], 1], [pts[n - 1], -1]]) {
    const q = [P(rIn, E[0], E[1]), P(rOut, E[0], E[1]), P(rOut, E[0], E[2]), P(rIn, E[0], E[2])];
    if (sgn > 0) quad(q[0], q[3], q[2], q[1]); else quad(...q);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  return g;
}

function helixGeometry(y0, y1, R, turns, wire) {
  const pts = [], N = Math.round(turns * 28);
  for (let i = 0; i <= N; i++) { const u = i / N, a = u * turns * Math.PI * 2; pts.push(V(R * Math.sin(a), y0 + (y1 - y0) * u, R * Math.cos(a))); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, wire, 6, false);
}

// ---------------------------------------------------------------- the lug's path through one click (pure)
/** One click starting with a lug at angle c (channel centre) and top height y0; returns the polyline [[a, y], ...] */
export function clickPolyline(c, y0) {
  const to = c + p, y1 = isLedge(to) ? PN.yLedge : PN.yLong;
  return {
    press: [[c, y0], [c, PN.yClear], [c + delta, PN.yB]],
    release: [[c + delta, PN.yB], [c + delta, PN.ySlideStart], [c + p, PN.ySlideEnd], [c + p, y1]],
    to, y1,
  };
}
export function along(poly, u) {   // point at fraction u of the polyline's (a, y) length
  const L = []; let tot = 0;
  for (let i = 1; i < poly.length; i++) { const d = Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]); L.push(d); tot += d; }
  let r = Math.min(1, Math.max(0, u)) * tot;
  for (let i = 0; i < L.length; i++) {
    if (r <= L[i] || i === L.length - 1) { const f = L[i] ? Math.min(1, r / L[i]) : 1; return [poly[i][0] + (poly[i + 1][0] - poly[i][0]) * f, poly[i][1] + (poly[i + 1][1] - poly[i][1]) * f, i]; }
    r -= L[i];
  }
  return poly[poly.length - 1];
}

// ---------------------------------------------------------------- giant pen
export function buildGiantPen(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const lime = flat(PAL.lime), limeDark = flat('#93B84A'), inner = flat('#4A5638', { side: THREE.BackSide }), cutM = flat('#B5D95E');
  const sleeveM = flat('#D8C7A0', { side: THREE.DoubleSide, transparent: true, opacity: 1 });
  const camM = flat('#C7F36B', { emissive: '#C7F36B', emissiveIntensity: 0.0, side: THREE.DoubleSide });
  const btnM = flat('#8FB3C9', { side: THREE.DoubleSide }), inkM = flat(PAL.ink), metal = flat('#B9BEC2', { metalness: 0.6, roughness: 0.35 });
  const springM = flat('#C9CED2', { metalness: 0.7, roughness: 0.3, emissive: '#C7F36B', emissiveIntensity: 0 });

  // barrel: back half only (cut-away), lime outside, dark olive inside, pale cut faces
  const half = { a0: Math.PI / 2, len: Math.PI };
  const hB = PN.barrelTop - PN.barrelBot, yB = (PN.barrelTop + PN.barrelBot) / 2;
  const outer = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.barrelR, PN.barrelR, hB, 40, 1, true, half.a0, half.len), lime)); outer.position.y = yB; G.add(outer);
  const innerS = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.barrelIn, PN.barrelIn, hB, 40, 1, true, half.a0, half.len), inner), false, true); innerS.position.y = yB; G.add(innerS);
  for (const sx of [-1, 1]) { const f = shadow(new THREE.Mesh(new THREE.BoxGeometry(PN.barrelR - PN.barrelIn, hB, 0.02), cutM)); f.position.set(sx * (PN.barrelIn + PN.barrelR) / 2, yB, 0); G.add(f); }
  const cone = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.barrelR, 0.3, PN.barrelBot - PN.coneBot, 40, 1, true), lime));
  cone.position.y = (PN.barrelBot + PN.coneBot) / 2; G.add(cone);
  const coneIn = new THREE.Mesh(new THREE.CylinderGeometry(PN.barrelIn, 0.2, PN.barrelBot - PN.coneBot, 40, 1, true), inner); coneIn.position.y = cone.position.y; G.add(coneIn);
  const lip = shadow(new THREE.Mesh(new THREE.TorusGeometry(PN.barrelR - 0.06, 0.07, 6, 40, Math.PI), limeDark)); lip.rotation.set(Math.PI / 2, 0, Math.PI / 2 * 0 + Math.PI); lip.position.y = PN.barrelTop; G.add(lip);
  const shoulder = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.barrelIn, PN.barrelIn, 0.16, 40, 1, false, half.a0, half.len), limeDark)); shoulder.position.y = PN.shoulderY - 0.08; G.add(shoulder);
  const shoulderHole = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.17, 20), inkM); shoulderHole.position.y = PN.shoulderY - 0.08; G.add(shoulderHole);

  // ridged sleeve (full circle; the barrel in front of it is cut away)
  const sleeve = shadow(new THREE.Mesh(bandGeometry(sleeveProfile(-Math.PI, Math.PI), PN.rIn, PN.rOut, false), sleeveM)); G.add(sleeve);

  // cam: lime body + 4 lugs with slanted tops (lug top centre at cam-local y 0)
  const cam = new THREE.Group(); G.add(cam);
  const body = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.camR, PN.camR, 0.4, 32), camM)); body.position.y = -0.32; cam.add(body);
  for (let j = 0; j < 4; j++) {
    const b = PN.lugBase(j), prof = [];
    for (let i = 0; i <= 6; i++) { const x = -w / 2 + (w * i) / 6; prof.push([b + x, -PN.lugH, s * x]); }
    cam.add(shadow(new THREE.Mesh(bandGeometry(prof, PN.camR - 0.03, PN.lugR), camM)));
  }
  // push button: tube with slanted teeth (sawtooth: rising flank over the full period, vertical drop) + ink cap; tooth tops at local y 0
  const btn = new THREE.Group(); G.add(btn);
  { const prof = []; const x1 = delta + w / 2;   // tooth tops at channel centre + delta + w/2
    const toothY = x => { const u = (((x - x1) % p) + p) % p; return -s * (p - u); };   // 0 at the top, -s*p just after the drop
    const xs = []; for (let x = -Math.PI; x <= Math.PI + 1e-9; x += 0.03) xs.push(x);
    for (let k = -9; k <= 9; k++) { const wx = x1 + k * p; if (wx > -Math.PI && wx < Math.PI) xs.push(wx - 1e-4, wx + 1e-4); }
    xs.sort((a, b) => a - b);
    for (const x of xs) prof.push([x, Math.abs(((x - x1) % p + p) % p) < 2e-4 ? -s * p : toothY(x), PN.btnLen]);
    btn.add(shadow(new THREE.Mesh(bandGeometry(prof, PN.btnIn, PN.btnOut), btnM)));
    const cap = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.36, 32), inkM)); cap.position.y = PN.btnLen + 0.16; btn.add(cap);
    const capTop = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.84, 32, 6, 0, Math.PI * 2, 0, Math.PI / 2), inkM)); capTop.scale.y = 0.28; capTop.position.y = PN.btnLen + 0.34; btn.add(capTop);
  }
  // ink tube (refill) moving with the cam (not turning): translucent tube, ink column, collar, metal tip + ball
  const refill = new THREE.Group(); G.add(refill);
  const tubeM = flat('#EDE6D6', { transparent: true, opacity: 0.6 }), inkCol = flat('#2E3D63');
  const tubeLen = PN.refillLen - 1.35;
  const tube = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.refillR, PN.refillR, tubeLen, 16), tubeM)); tube.position.y = -0.5 - tubeLen / 2; refill.add(tube);
  const ink = new THREE.Mesh(new THREE.CylinderGeometry(PN.refillR * 0.6, PN.refillR * 0.6, tubeLen * 0.62, 12), inkCol); ink.position.y = -0.5 - tubeLen + tubeLen * 0.31 + 0.02; refill.add(ink);
  const collar = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.14, 24), metal)); collar.position.y = PN.collarAt; refill.add(collar);
  const tipC = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PN.refillR, 0.05, 0.9, 16), flat('#D3D7DA', { metalness: 0.5, roughness: 0.3 }))); tipC.position.y = -PN.refillLen + 0.5; refill.add(tipC);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), flat('#1E2430', { metalness: 0.4, roughness: 0.3 })); ball.position.y = -PN.refillLen + 0.04; refill.add(ball);
  // return spring (rebuilt when its length changes)
  const spring = shadow(new THREE.Mesh(new THREE.BufferGeometry(), springM)); G.add(spring); let springKey = '';

  // traced path of one lug (lime tube; revealed with drawRange)
  const trailM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false });
  const trail = new THREE.Mesh(new THREE.BufferGeometry(), trailM); trail.renderOrder = 5; trail.visible = false; G.add(trail);
  let trailSegs = 0;
  function setTrailPath(poly) {   // poly: [[a, y], ...] of the lug's centre (top height y); drawn just outside the sleeve
    const pts = [];
    for (let i = 1; i < poly.length; i++) {
      const [a0, y0] = poly[i - 1], [a1, y1] = poly[i], n = Math.max(2, Math.ceil(Math.hypot(a1 - a0, y1 - y0) / 0.03));
      for (let k = (i === 1 ? 0 : 1); k <= n; k++) { const f = k / n, a = a0 + (a1 - a0) * f, y = y0 + (y1 - y0) * f - PN.lugH * 0.45; pts.push(V(1.035 * Math.sin(a), y, 1.035 * Math.cos(a))); }
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.0);
    trailSegs = pts.length * 2;
    trail.geometry.dispose(); trail.geometry = new THREE.TubeGeometry(curve, trailSegs, 0.04, 6, false);
  }

  function set(st) {
    cam.position.y = st.y; cam.rotation.y = st.a;
    refill.position.y = st.y;
    btn.position.y = st.btn;
    camM.emissiveIntensity = st.glowCam || 0; springM.emissiveIntensity = st.glowSpring || 0;
    const ghost = st.ghost || 0; sleeveM.opacity = 1 - 0.88 * ghost; sleeveM.depthWrite = ghost < 0.05;
    const top = st.y + PN.collarAt - 0.07, key = top.toFixed(3);
    if (key !== springKey) { springKey = key; spring.geometry.dispose(); spring.geometry = helixGeometry(PN.shoulderY, top, 0.42, 6, 0.05); }
    trail.visible = (st.trail || 0) > 0.001;
    if (trail.visible) trail.geometry.setDrawRange(0, Math.floor(trailSegs * Math.min(1, st.trail)) * 6 * 6);
  }
  return { group: G, cam, btn, refill, sleeve, sleeveM, camM, springM, setTrailPath, set };
}

// ---------------------------------------------------------------- the small lime pen (café); local origin at the barrel's middle, tip toward -y
export function buildSmallPen(scene) {
  const g = new THREE.Group(); scene.add(g);
  const L = 0.14, r = 0.0058;
  const barrel = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 12), flat(PAL.lime))); g.add(barrel);
  const cone = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, 0.0016, 0.018, 12), flat(PAL.lime))); cone.position.y = -L / 2 - 0.009; g.add(cone);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.0012, 0.0005, 0.009, 8), flat('#B9BEC2', { metalness: 0.6, roughness: 0.35 })); g.add(tip);
  const clip = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.05, 0.0025), flat('#F3EEE2'))); clip.position.set(0, L / 2 - 0.03, r + 0.0018); g.add(clip);
  const btn = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.016, 12), flat(PAL.ink))); g.add(btn);
  g.userData.set = (out, press) => {   // out 0..1 (tip shown), press 0..1 (button pushed in)
    tip.position.y = -L / 2 - 0.0135 - (out * 0.009 + press * 0.003);
    btn.position.y = L / 2 + 0.008 - 0.004 * out - 0.005 * press;
  };
  g.userData.set(0, 0);
  return g;
}
