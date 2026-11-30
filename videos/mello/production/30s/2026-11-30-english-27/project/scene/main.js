// Mello 30 s english27-01 (English): "treat yourself, or someone else?" (prosocial spending). The brief's subject (giving a
// worry a specific time to return to the present) overlaps english12-01 (park it: a specific time quiets an intruding thought)
// and round02-01 (grounding: back to the present), so a substantially different question in the same genre was chosen
// (context/37). Sources: Dunn, Aknin & Norton 2008, Science (random assignment: spending on others -> greater happiness);
// Aknin et al. 2020, JPSP registered replication (Exp 1, 712 students: greater momentary happiness; Exp 2, 1,950 adults: null;
// Exp 3, 5,199 adults: small difference); Aknin et al. 2013, JPSP (survey data from 136 countries: prosocial spending is
// associated with greater happiness). Rules retained: context/10 sections 8-10, store palette (context/22), soothing bed.
// New: a cafe corner with a small round table; him and a friend (the english21 second rig); two coffees; a small globe.
// Deterministic: window.renderAt(t) draws the frame at time t.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 1080, H = 1920;
const TL = Object.fromEntries((await (await fetch('../generated/timeline.json')).json()).lines.map(l => [l.id, l]));

// ------------------------------------------------------------------ timing helpers
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const remap = (t, a, b) => (b === a ? (t >= b ? 1 : 0) : clamp((t - a) / (b - a)));
const sm = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };     // smootherstep
const eio = x => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eout = x => 1 - Math.pow(1 - clamp(x), 3);
const ein = x => Math.pow(clamp(x), 2.2);
const lerp = (a, b, t) => a + (b - a) * t;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const vl = (a, b, t) => a.clone().lerp(b, t);
// keyframe track: [[t, value(number|Vector3)], ...] with smootherstep between keys
function track(t, keys, ease = sm) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, v0] = keys[i - 1], [t1, v1, ez] = keys[i];
      const x = (ez || ease)(remap(t, t0, t1));
      return v0.isVector3 ? vl(v0, v1, x) : lerp(v0, v1, x);
    }
  }
  return keys[keys.length - 1][1];
}







// ------------------------------------------------------------------ shot list (7 distinct shots) and beats
const PS = l => TL[l].pauses;
// word starts measured with faster-whisper word timestamps on generated/narration.wav (about 0.1 s early; see notes):
// "treat yourself" 0.05, "someone else" 0.97, "lifts your mood" 2.63, "one experiment" 4.47, "spend money on others" 6.35,
// "happier" 8.07, "on themselves" 9.57, "larger replication" 11.05, "found it again" 12.01, "small lift" 14.59, "or none" 15.35,
// "more than a hundred countries" 17.69, "same link" 19.75, "spend a little on someone else" 21.72, "a coffee counts" 23.18
const S = { s1: 0.0, s2: 1.95, s3: 4.15, s4: 10.75, s5: 16.75, s6: 20.85, s7: 24.7, end: 30.0 };
const T = {
  weigh: 2.7,                                                   // S2: he looks from one cup to the other
  self: 6.0, others: 6.95, happier: 8.15,                       // S3: on yourself vs on others; others grows
  exp1: 12.1, exp3: 14.65, exp2: 15.45,                         // S4: replication: 712 (lift), 5,199 (small), 1,950 (none)
  dots: 17.75, link: 19.8,                                      // S5: the globe lights up; settles
  hand: 21.75, take: 22.55, glow: 23.3,                         // S6: he hands her the coffee; she takes it; warmth
  lockA: TL.cta.start - 0.3,
};
window.__T = T; window.__S = S;

// ------------------------------------------------------------------ renderer / scene
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.VSMShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const STAGE = '#F5F4F7';
scene.background = new THREE.Color(STAGE);
const camera = new THREE.PerspectiveCamera(30, W / H, 0.05, 80);

const hemi = new THREE.HemisphereLight('#ffffff', '#e4dfda', 2.0);
scene.add(hemi);
const key = new THREE.DirectionalLight('#fff6ec', 1.9);
key.position.set(2.2, 4.8, 3.0);
key.target.position.set(0, 0.6, 0.2);
const LIGHT_DIR = key.target.position.clone().sub(key.position).normalize();
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -5.5; key.shadow.camera.right = 5.5;
key.shadow.camera.top = 5.5; key.shadow.camera.bottom = -5.5;
key.shadow.camera.near = 0.5; key.shadow.camera.far = 20;
key.shadow.radius = 9; key.shadow.blurSamples = 16; key.shadow.bias = -0.0004;
scene.add(key, key.target);
const fill = new THREE.DirectionalLight('#eef0ff', 0.45);
fill.position.set(3.0, 1.6, 1.0);
scene.add(fill);
const front = new THREE.DirectionalLight('#ffffff', 0.9);   // lifts the back wall to an airy near-white
front.position.set(0.3, 1.2, 4.0);
scene.add(front);

const std = (c, r = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, dithering: true, ...extra });
const M = {
  stage: std('#F7F6F8', 0.95), rug: std('#ECE9E5', 1.0), desk: std('#E7D9C6', 0.72), leg: std('#D6C7B2', 0.7),
  stool: std('#FBFAF8', 0.6), fig: std('#7E7A9C', 0.8), hair: std('#55507A', 0.88),
  cover: std('#D6A452', 0.7), pages: std('#FBF8F0', 0.92), mug: std('#FFFFFF', 0.45), pencil: std('#F1C76A', 0.6),
  lead: std('#3A3550', 0.6), lamp: std('#FAFAF8', 0.5), pot: std('#ECE7E1', 0.85), leaf: std('#A7BBA5', 0.85),
  mull: std('#E3E0E7', 0.8),
  slab: std('#1C1733', 0.55, { transparent: true }),
  rim: std('#D9BCF5', 0.42, { transparent: true, emissive: new THREE.Color('#D9BCF5'), emissiveIntensity: 0.12 }),
  tab: std('#D9BCF5', 0.5, { transparent: true }),
};

function mesh(geo, mat, cast = true, recv = true) {
  const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv; return m;
}

// ---------------------------------------------------------------- stage: floor sweeping into a back wall
function sweepGeometry() {
  const R = 1.7, zWall = -2.7, pts = [];   // accepted room depth (hindi03's deeper wall was episode-specific)
  for (let i = 0; i <= 24; i++) pts.push([0, lerp(14, zWall + R, i / 24)]);
  for (let i = 1; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; pts.push([R - R * Math.cos(a), zWall + R - R * Math.sin(a)]); }
  for (let i = 1; i <= 16; i++) pts.push([R + (12 - R) * (i / 16), zWall]);
  const xs = 2, X0 = -16, X1 = 16, pos = [], nrm = [], idx = [];
  for (let i = 0; i < pts.length; i++) {
    const [y, z] = pts[i];
    const [yp, zp] = pts[Math.max(0, i - 1)], [yn, zn] = pts[Math.min(pts.length - 1, i + 1)];
    const ty = yn - yp, tz = zn - zp, l = Math.hypot(ty, tz);
    const ny = -tz / l, nz = ty / l;            // normal pointing up / toward +z
    for (let j = 0; j < xs; j++) {
      pos.push(j ? X1 : X0, y, z); nrm.push(0, ny < 0 ? -ny : ny, ny < 0 ? -nz : nz);
    }
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, b, c, b, d, c);   // counter-clockwise seen from above / from the front
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
  g.setIndex(idx);
  return g;
}
const sweep = mesh(sweepGeometry(), M.stage, false, true);
scene.add(sweep);

// soft contact-shadow blobs (in addition to the VSM key shadow)
const blobTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let i = 0; i <= 10; i++) { const x = i / 10; gr.addColorStop(x, `rgba(34,28,56,${Math.exp(-4.2 * x * x) * (1 - x)})`); }
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
function blob(w, d, op, y = 0.002) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = 1; scene.add(m); return m;
}

// rug, window, plant
const rug = mesh(new RoundedBoxGeometry(2.3, 0.012, 1.9, 2, 0.006), M.rug, false, true);
rug.position.set(0, 0.006, 0.25); scene.add(rug);
const plant = new THREE.Group();
const pot = mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.32, 40), M.pot); pot.position.y = 0.16; plant.add(pot);
const leafGeo = new THREE.SphereGeometry(0.1, 24, 16);
[[0, 0.55, 0, 0, 0.9], [0.09, 0.5, 0.03, -0.5, 0.75], [-0.1, 0.48, -0.02, 0.55, 0.8], [0.02, 0.47, 0.1, -0.2, 0.7], [-0.03, 0.5, -0.1, 0.3, 0.75]]
  .forEach(([x, y, z, rz, s]) => { const l = mesh(leafGeo, M.leaf); l.scale.set(0.45 * s, 1.6 * s, 0.3 * s); l.position.set(x, y, z); l.rotation.z = rz; plant.add(l); });
plant.position.set(-1.45, 0, -1.45); scene.add(plant);
blob(0.6, 0.6, 0.55).position.set(-1.45, 0.002, -1.45);

// desk
const DESK_Y = 0.76;
const deskTop = mesh(new RoundedBoxGeometry(1.3, 0.045, 0.7, 3, 0.014), M.desk);
deskTop.position.set(0, DESK_Y - 0.0225, 0); scene.add(deskTop);
for (const [x, z] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) {
  const l = mesh(new THREE.CylinderGeometry(0.018, 0.015, DESK_Y - 0.045, 16), M.leg); l.position.set(x, (DESK_Y - 0.045) / 2, z); scene.add(l);
  blob(0.16, 0.16, 0.6).position.set(x, 0.013, z);
}
blob(1.7, 1.05, 0.28).position.set(0, 0.013, 0);
// mug
const mug = new THREE.Group();
mug.add(mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.095, 32), M.mug));
const handle = mesh(new THREE.TorusGeometry(0.026, 0.008, 10, 24), M.mug); handle.position.x = 0.046; mug.add(handle);
mug.position.set(0.47, DESK_Y + 0.0475, 0.06); mug.rotation.y = -2.2; scene.add(mug);
blob(0.16, 0.16, 0.5, DESK_Y + 0.002).position.set(0.47, DESK_Y + 0.002, 0.06);
// lamp
const lamp = new THREE.Group();
lamp.add(mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.018, 32), M.lamp));
const stem = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 12), M.lamp); stem.position.set(0, 0.18, 0); lamp.add(stem);
const arm = mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.2, 12), M.lamp); arm.position.set(0.08, 0.37, 0); arm.rotation.z = -1.2; lamp.add(arm);
const shade = mesh(new THREE.ConeGeometry(0.075, 0.1, 32, 1, true), M.lamp); shade.position.set(0.17, 0.36, 0); shade.rotation.z = 0.35; lamp.add(shade);
shade.material = M.lamp.clone(); shade.material.side = THREE.DoubleSide;
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 12), new THREE.MeshBasicMaterial({ color: '#FFE7B8', toneMapped: false }));
bulb.position.set(0.165, 0.33, 0); lamp.add(bulb);
lamp.position.set(0.5, DESK_Y + 0.009, -0.22); lamp.rotation.y = 2.6; scene.add(lamp);
blob(0.22, 0.22, 0.5, DESK_Y + 0.002).position.set(0.5, DESK_Y + 0.002, -0.22);
const lampLight = new THREE.PointLight('#ffd9a0', 0.0, 1.4, 2);
lampLight.position.set(0.36, DESK_Y + 0.32, -0.12); scene.add(lampLight);
// pencil
const pencil = new THREE.Group();
const pb = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6), M.pencil); pencil.add(pb);
const ptip = mesh(new THREE.ConeGeometry(0.006, 0.02, 6), M.pages); ptip.position.y = 0.09; pencil.add(ptip);
const plead = mesh(new THREE.ConeGeometry(0.002, 0.007, 6), M.lead); plead.position.y = 0.1; pencil.add(plead);
scene.add(pencil);

// stool
const STOOL = V(0, 0.53, 0.7);
const seat = mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.05, 40), M.stool); seat.position.copy(STOOL); scene.add(seat);
const ped = mesh(new THREE.CylinderGeometry(0.025, 0.03, STOOL.y - 0.03, 16), M.stool); ped.position.set(STOOL.x, (STOOL.y - 0.03) / 2, STOOL.z); scene.add(ped);
const base = mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.02, 32), M.stool); base.position.set(STOOL.x, 0.01, STOOL.z); scene.add(base);
blob(0.6, 0.6, 0.55).position.set(STOOL.x, 0.013, STOOL.z);

// ---------------------------------------------------------------- notebook
const NB = { w: 0.22, d: 0.3, h: 0.018 };
const notebook = new THREE.Group();
const pages = mesh(new RoundedBoxGeometry(NB.w - 0.008, NB.h - 0.006, NB.d - 0.01, 2, 0.003), M.pages); notebook.add(pages);
const back = mesh(new RoundedBoxGeometry(NB.w, 0.004, NB.d, 2, 0.0018), M.cover); back.position.y = -NB.h / 2 + 0.002; notebook.add(back);
const coverPivot = new THREE.Group(); coverPivot.position.set(-NB.w / 2, NB.h / 2 - 0.002, 0); notebook.add(coverPivot);
const cover = mesh(new RoundedBoxGeometry(NB.w, 0.004, NB.d, 2, 0.0018), M.cover); cover.position.set(NB.w / 2, 0, 0); coverPivot.add(cover);
const band = mesh(new THREE.BoxGeometry(0.006, 0.0045, NB.d + 0.002), M.lead); band.position.set(NB.w * 0.34, 0.0004, 0); cover.add(band);
// written lines that appear on the right page while writing (S5)
const ink = [];
for (let i = 0; i < 5; i++) {
  const ln = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.0045), new THREE.MeshBasicMaterial({ color: '#4A4466', transparent: true, opacity: 0.85 }));
  ln.rotation.x = -Math.PI / 2; ln.position.set(0, NB.h / 2 - 0.002 + 0.0012, -0.09 + i * 0.03); ln.scale.x = 0.0001; notebook.add(ln); ink.push(ln);
}
scene.add(notebook);
const nbBlob = blob(0.34, 0.42, 0.0, DESK_Y + 0.003);




// ---------------------------------------------------------------- text texture (accepted helper)
// ---------------------------------------------------------------- text texture (accepted helper)
// ---------------------------------------------------------------- text texture (accepted helper)
function textTexture(text, { font, w, h, color = '#ffffff', size, italic = false, align = 'center', pad = 0 }) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = align;
  let s = size;
  do { g.font = `${italic ? 'italic ' : ''}400 ${s}px ${font}`; s -= 2; } while (g.measureText(text).width > w - 2 * pad - 8 && s > 10);
  g.fillText(text, align === 'left' ? pad : w / 2, h * 0.54);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { tex: t, canvas: c, g };
}

// ---------------------------------------------------------------- abstract figure (faceless, no character likeness) - accepted rig
// ---------------------------------------------------------------- abstract figure (faceless, no character likeness) - accepted rig
// ---------------------------------------------------------------- abstract figure (faceless, no character likeness) - accepted rig
// ---------------------------------------------------------------- abstract figure (faceless, no character likeness)
const fig = new THREE.Group(); scene.add(fig);
const torso = new THREE.Group(); fig.add(torso);
const torsoMesh = mesh(new THREE.CapsuleGeometry(0.12, 0.2, 8, 28), M.fig);
torsoMesh.scale.set(1.15, 1, 0.82); torsoMesh.position.y = 0.2; torso.add(torsoMesh);
const neckG = new THREE.Group(); neckG.position.y = 0.4; torso.add(neckG);
const neck = mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.1, 16), M.fig); neck.position.y = 0.03; neckG.add(neck);
const head = new THREE.Group(); head.position.y = 0.14; neckG.add(head);
const skull = mesh(new THREE.SphereGeometry(0.104, 40, 28), M.fig); skull.scale.set(0.94, 1.1, 1.0); head.add(skull);
// hair cap covers the back and top: gives the faceless head a readable facing direction
const hair = mesh(new THREE.SphereGeometry(0.109, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), M.hair);
hair.scale.set(0.95, 1.1, 1.02); hair.rotation.x = 0.7; hair.position.set(0, 0.008, 0.006); head.add(hair);
for (const sx of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.018, 12, 10), M.fig); e.position.set(sx * 0.097, 0, 0.01); e.scale.set(0.6, 1, 1); head.add(e); }
const jointGeo = r => new THREE.SphereGeometry(r, 20, 14);
const segGeo = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true);
function makeLimb(r0, r1) {
  const m = mesh(new THREE.CylinderGeometry(r1, r0, 1, 20, 1, true), M.fig); fig.add(m); return { m, r0, r1 };
}
const Yup = V(0, 1, 0);
function setLimb(L, a, b) {
  const d = b.clone().sub(a), len = d.length();
  L.m.position.copy(a).add(b).multiplyScalar(0.5);
  L.m.quaternion.setFromUnitVectors(Yup, d.normalize());
  L.m.scale.set(1, len, 1);
}
function joint(r) { const m = mesh(jointGeo(r), M.fig); fig.add(m); return m; }
const limbs = {
  uaL: makeLimb(0.04, 0.036), faL: makeLimb(0.035, 0.031), uaR: makeLimb(0.04, 0.036), faR: makeLimb(0.035, 0.031),
  thL: makeLimb(0.058, 0.05), shL: makeLimb(0.047, 0.039), thR: makeLimb(0.058, 0.05), shR: makeLimb(0.047, 0.039),
};
const J = {
  shL: joint(0.043), elL: joint(0.036), haL: joint(0.04), shR: joint(0.043), elR: joint(0.036), haR: joint(0.04),
  hiL: joint(0.06), knL: joint(0.05), anL: joint(0.04), hiR: joint(0.06), knR: joint(0.05), anR: joint(0.04),
};
const feet = [0, 1].map(() => { const f = mesh(new RoundedBoxGeometry(0.085, 0.05, 0.16, 3, 0.022), M.fig); fig.add(f); return f; });
const footBlobs = [0, 1].map(() => blob(0.22, 0.28, 0.6));
J.haL.scale.set(1, 0.8, 1.15); J.haR.scale.set(1, 0.8, 1.15);

function ik(root, target, l1, l2, pole) {
  const d = target.clone().sub(root);
  const dist = clamp(d.length(), Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.999);
  const dir = d.normalize();
  const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(l1 * l1 - a * a, 0));
  const p = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  return { mid: root.clone().add(dir.clone().multiplyScalar(a)).add(p.multiplyScalar(h)), end: root.clone().add(dir.multiplyScalar(dist)) };
}






// ---------------------------------------------------------------- episode props: store palette, the progress tube, the tag, the cards
// palette sampled 2026-11-11 from the current Play listing (context/22): stage #EDE8FE, ink #191632, violet #633BFE,
// lilac #E6D2FC, deep violet #5B45A3, dark UI #060513, gold #FEC357.
const PAL = { bg: '#EDE8FE', ink: '#191632', violet: '#633BFE', lilac: '#E6D2FC', deep: '#5B45A3', dark: '#060513', gold: '#FEC357' };
M.stage.color.set('#F8F6FF'); M.rug.color.set('#ECE6FB'); hemi.color.set('#F6F3FF'); hemi.groundColor.set('#DCD3F2');
scene.background.set('#EAE4F4');   // = the back wall as rendered
const INK = PAL.ink, UI = '"Inter", sans-serif', SERIF = '"Instrument Serif", serif';
function rr(g, x, y, w, h, r, fill, stroke, lw = 4) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } }
function makeCard(w, h, panelCol = PAL.dark, rimCol = PAL.deep) {
  const g = new THREE.Group();
  const border = mesh(new RoundedBoxGeometry(w + 0.024, h + 0.024, 0.01, 3, 0.024), new THREE.MeshBasicMaterial({ color: rimCol, transparent: true, toneMapped: false }), false, false);
  border.position.z = -0.006; g.add(border);
  const panel = mesh(new RoundedBoxGeometry(w, h, 0.012, 3, 0.02), new THREE.MeshBasicMaterial({ color: panelCol, transparent: true, toneMapped: false }), false, false); g.add(panel);
  g.userData = { border, panel }; scene.add(g); return g;
}
function cardCanvas(card, w, h, cw, ch) {
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
  m.position.z = 0.0075; m.renderOrder = 5; card.add(m); return { c, g: c.getContext('2d'), t, m, key: '' };
}
const LABELS = [];


// ---- the room: a cafe corner (no desk, lamp, mug, pencil, notebook or stool); the rug and the plant stay
for (const o of [deskTop, mug, lamp, lampLight, pencil, seat, ped, base, notebook]) o.visible = false;
for (const o of scene.children) if (o.isMesh && o.material === M.leg) o.visible = false;
for (const o of scene.children) if (o.isMesh && o.material && o.material.map === blobTex && o !== footBlobs[0] && o !== footBlobs[1]) o.visible = false;
plant.position.set(-1.0, 0, -1.1); blob(0.6, 0.6, 0.5).position.set(-1.0, 0.002, -1.1);
M.fig.color.set('#8270C4'); M.hair.color.set(PAL.deep);

// ---- the two people: him (the approved rig) and a friend (the english21 second rig: lighter, gold hair)
function makeRig(mb, mh) {
  const fig2 = new THREE.Group(); scene.add(fig2);
  const tor = new THREE.Group(); fig2.add(tor);
  const tm = mesh(new THREE.CapsuleGeometry(0.12, 0.2, 8, 28), mb); tm.scale.set(1.15, 1, 0.82); tm.position.y = 0.2; tor.add(tm);
  const nk = new THREE.Group(); nk.position.y = 0.4; tor.add(nk);
  const nm = mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.1, 16), mb); nm.position.y = 0.03; nk.add(nm);
  const hd = new THREE.Group(); hd.position.y = 0.14; nk.add(hd);
  const sk = mesh(new THREE.SphereGeometry(0.104, 40, 28), mb); sk.scale.set(0.94, 1.1, 1.0); hd.add(sk);
  const hr = mesh(new THREE.SphereGeometry(0.109, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), mh); hr.scale.set(0.95, 1.1, 1.02); hr.rotation.x = 0.7; hr.position.set(0, 0.008, 0.006); hd.add(hr);
  for (const sx of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.018, 12, 10), mb); e.position.set(sx * 0.097, 0, 0.01); e.scale.set(0.6, 1, 1); hd.add(e); }
  const limb = (r0, r1) => { const m = mesh(new THREE.CylinderGeometry(r1, r0, 1, 20, 1, true), mb); fig2.add(m); return { m, r0, r1 }; };
  const jnt = r => { const m = mesh(new THREE.SphereGeometry(r, 20, 14), mb); fig2.add(m); return m; };
  const L = { uaL: limb(0.04, 0.036), faL: limb(0.035, 0.031), uaR: limb(0.04, 0.036), faR: limb(0.035, 0.031), thL: limb(0.058, 0.05), shL: limb(0.047, 0.039), thR: limb(0.058, 0.05), shR: limb(0.047, 0.039) };
  const Jn = { shL: jnt(0.043), elL: jnt(0.036), haL: jnt(0.04), shR: jnt(0.043), elR: jnt(0.036), haR: jnt(0.04), hiL: jnt(0.06), knL: jnt(0.05), anL: jnt(0.04), hiR: jnt(0.06), knR: jnt(0.05), anR: jnt(0.04) };
  Jn.haL.scale.set(1, 0.8, 1.15); Jn.haR.scale.set(1, 0.8, 1.15);
  const ft = [0, 1].map(() => { const f = mesh(new RoundedBoxGeometry(0.085, 0.05, 0.16, 3, 0.022), mb); fig2.add(f); return f; });
  const fb = [0, 1].map(() => blob(0.22, 0.28, 0.6));
  return { group: fig2, torso: tor, neckG: nk, head: hd, limbs: L, J: Jn, feet: ft, footBlobs: fb };
}
const M_FR = std('#C7B8F5', 0.75, { emissive: new THREE.Color('#9E8BE6'), emissiveIntensity: 0.06 }), M_FRH = std(PAL.gold, 0.6);
const R_FR = makeRig(M_FR, M_FRH);

// ---- a small round cafe table between them, a small globe on it (S5)
const TABLE = V(0.06, 0, 0.12), TAB_H = 0.74;
const table = new THREE.Group(); table.position.copy(TABLE); scene.add(table);
{ const top = mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.035, 48), std('#F3EEFF', 0.5)); top.position.y = TAB_H - 0.0175; table.add(top);
  const stem = mesh(new THREE.CylinderGeometry(0.03, 0.035, TAB_H - 0.05, 16), std('#5B45A3', 0.5)); stem.position.y = (TAB_H - 0.05) / 2 + 0.02; table.add(stem);
  const foot = mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.025, 36), std('#5B45A3', 0.5)); foot.position.y = 0.0125; table.add(foot);
  blob(0.7, 0.7, 0.45).position.set(TABLE.x, 0.004, TABLE.z); }
const globe = new THREE.Group(); globe.position.set(TABLE.x - 0.02, TAB_H + 0.19, TABLE.z); scene.add(globe);
{ const st = mesh(new THREE.CylinderGeometry(0.012, 0.05, 0.06, 20), std('#5B45A3', 0.5)); st.position.y = -0.16; globe.add(st);
  const ring = mesh(new THREE.TorusGeometry(0.15, 0.006, 8, 48, Math.PI), std(PAL.gold, 0.4)); ring.rotation.z = Math.PI / 2 + 0.4; globe.add(ring); }
const orb = mesh(new THREE.SphereGeometry(0.13, 40, 28), std('#CDBEF6', 0.55, { emissive: new THREE.Color('#B9A4FF'), emissiveIntensity: 0.12 })); globe.add(orb);
const DOTN = 44, dotMat = new THREE.MeshBasicMaterial({ color: PAL.gold, toneMapped: false });
const gdots = [...Array(DOTN)].map((_, i) => { const y = 1 - 2 * (i + 0.5) / DOTN, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), dotMat); d.position.set(Math.cos(a) * r * 0.132, y * 0.132, Math.sin(a) * r * 0.132); orb.add(d); return d; });
const dotOrder = gdots.map((_, i) => i).sort((a, b) => ((a * 37) % DOTN) - ((b * 37) % DOTN));

// ---- the coffees: lilac cups, white lids, gold sleeves
function cup() { const g = new THREE.Group(); scene.add(g);
  const body = mesh(new THREE.CylinderGeometry(0.043, 0.035, 0.12, 28), std('#E6D2FC', 0.5)); g.add(body);
  const sleeve = mesh(new THREE.CylinderGeometry(0.0435, 0.039, 0.05, 28), std(PAL.gold, 0.45)); sleeve.position.y = -0.005; g.add(sleeve);
  const lid = mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.012, 28), std('#FFFFFF', 0.5)); lid.position.y = 0.066; g.add(lid);
  return g; }
const cupMe = cup(), cupFr = cup();
const warmTx = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(254,195,87,0.6)'); gr.addColorStop(1, 'rgba(254,195,87,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const warm = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: warmTx, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); warm.renderOrder = 3; scene.add(warm);
LABELS.length = 0;

// ---- S3-S4: the dark in-app card (direction only; the replication's sample sizes are from its abstract)
const CARD_POS = V(0.1, 1.55, 0.5);
const card = makeCard(0.7, 0.62); const cardTx = cardCanvas(card, 0.68, 0.605, 1220, 1086);
function drawCard(t) {
  const m = sm(remap(t, S.s3 - 0.05, S.s3 + 0.3)), a1 = sm(remap(t, T.self - 0.1, T.self + 0.3)), a2 = sm(remap(t, T.others - 0.1, T.others + 0.3)), hp = eio(remap(t, T.happier - 0.1, T.happier + 0.8));
  const e1 = sm(remap(t, T.exp1 - 0.1, T.exp1 + 0.4)), e3 = sm(remap(t, T.exp3 - 0.1, T.exp3 + 0.4)), e2 = sm(remap(t, T.exp2 - 0.1, T.exp2 + 0.4)), res = t >= S.s4;
  const key = [m, a1, a2, hp, e1, e3, e2, res ? 1 : 0].map(x => (+x).toFixed(3)).join('|'); if (key === cardTx.key) return; cardTx.key = key;
  const { c, g, t: tex } = cardTx; g.clearRect(0, 0, c.width, c.height); g.textBaseline = 'middle'; g.textAlign = 'left';
  g.globalAlpha = m; g.fillStyle = '#B9A4FF'; g.font = `600 52px ${UI}`; g.fillText(res ? 'A LARGER REPLICATION' : 'ONE EXPERIMENT', 60, 86);
  g.fillStyle = '#8E86AE'; g.font = `500 44px ${UI}`; g.fillText(res ? 'three registered experiments' : 'money to spend, assigned at random', 60, 148);
  if (!res) { const X = 60, Wb = 1100;
    const row = (y, lab, a, v, col, solid) => { if (a <= 0) return; g.globalAlpha = m * a; g.fillStyle = '#FFFFFF'; g.font = `400 92px ${SERIF}`; g.textAlign = 'left'; g.fillText(lab, X, y);
      rr(g, X, y + 80, Wb, 60, 30, '#1B1640'); const w = Math.max(60, Wb * v); if (solid) rr(g, X, y + 80, w, 60, 30, col); else rr(g, X + 4, y + 84, w - 8, 52, 26, null, col, 8); };
    row(330, 'on yourself', a1, 0.45, '#B9A4FF', false);
    row(600, 'on others', a2, 0.45 + 0.28 * hp, PAL.gold, true);
    g.globalAlpha = m * a1; g.fillStyle = '#8E86AE'; g.font = `500 40px ${UI}`; g.fillText('happiness afterwards', X, 900);
  } else {
    const base = 820, H = 460, bw = 110;
    const grp = (cx, n, who, a, vs, vo) => { if (a <= 0) return; g.globalAlpha = m * a;
      const hs = H * vs, ho = H * vo; rr(g, cx - bw - 8 + 4, base - hs + 4, bw - 8, hs - 8, 20, null, '#B9A4FF', 8); rr(g, cx + 8, base - ho, bw, ho, 22, PAL.gold);
      g.fillStyle = '#FFFFFF'; g.font = `400 80px ${SERIF}`; g.textAlign = 'center'; g.fillText(n, cx, base + 70); g.fillStyle = '#8E86AE'; g.font = `500 36px ${UI}`; g.fillText(who, cx, base + 130); g.textAlign = 'left'; };
    g.globalAlpha = m; g.fillStyle = '#2A2450'; g.fillRect(60, base, 1100, 6);
    grp(250, '712', 'students', e1, 0.42, 0.62);
    grp(610, '5,199', 'adults', e3, 0.42, 0.49);
    grp(970, '1,950', 'adults', e2, 0.42, 0.42);
    g.globalAlpha = m * e1; rr(g, 70, 990, 44, 30, 8, null, '#B9A4FF', 6); g.fillStyle = '#B9A4FF'; g.font = `500 40px ${UI}`; g.fillText('on yourself', 130, 1006);
    rr(g, 430, 990, 44, 30, 8, PAL.gold); g.fillStyle = PAL.gold; g.fillText('on others', 490, 1006);
  }
  g.globalAlpha = 1; g.textAlign = 'left'; tex.needsUpdate = true;
}

// ---- his pose
const R_ME = { group: fig, torso, neckG, head, limbs, J, feet, footBlobs };
function poseStanding(R, p) {
  const { pel, yaw, lean, headPitch, headYaw, hL, hR, br, gy } = p;
  R.torso.position.copy(pel); R.torso.rotation.set(-lean, yaw + headYaw * 0.15, 0, 'YXZ');
  R.torso.scale.set(1 + 0.006 * br, 1 + 0.01 * br, 1 + 0.008 * br);
  R.neckG.rotation.set(0, 0, 0); R.head.rotation.set(headPitch + lean * 0.45, headYaw, 0, 'YXZ');
  R.torso.updateMatrixWorld(true);
  const fwd = V(-Math.sin(yaw), 0, -Math.cos(yaw)), lat = V(Math.cos(yaw), 0, -Math.sin(yaw));
  const base2 = V(pel.x, gy, pel.z);
  for (const [i, sx] of [[0, -1], [1, 1]]) {
    const hip = R.torso.localToWorld(V(sx * 0.085, 0.02, 0.0));
    const ank = base2.clone().add(lat.clone().multiplyScalar(sx * 0.1)).add(V(0, 0.075, 0));
    const r = ik(hip, ank, 0.4, 0.43, fwd.clone().multiplyScalar(0.9).add(V(0, 0.15, 0)).add(lat.clone().multiplyScalar(sx * 0.1)));
    const [th, sh, hi, kn, an] = i === 0 ? [R.limbs.thL, R.limbs.shL, R.J.hiL, R.J.knL, R.J.anL] : [R.limbs.thR, R.limbs.shR, R.J.hiR, R.J.knR, R.J.anR];
    hi.position.copy(hip); kn.position.copy(r.mid); an.position.copy(r.end); setLimb(th, hip, r.mid); setLimb(sh, r.mid, r.end);
    R.feet[i].position.copy(r.end).add(fwd.clone().multiplyScalar(0.045)); R.feet[i].position.y = r.end.y - 0.047; R.feet[i].rotation.set(0, yaw + sx * -0.08, 0);
    R.footBlobs[i].position.set(R.feet[i].position.x, gy + 0.013, R.feet[i].position.z); R.footBlobs[i].material.opacity = 0.6;
  }
  const shL = R.torso.localToWorld(V(-0.15, 0.315, 0.0)), shR = R.torso.localToWorld(V(0.15, 0.315, 0.0));
  const hang = sx => (sx < 0 ? shL : shR).clone().add(V(0, -0.46, 0)).add(fwd.clone().multiplyScalar(0.05)).add(lat.clone().multiplyScalar(sx * 0.07));
  const tL = hL || hang(-1), tR = hR || hang(1);
  const pole = sx => lat.clone().multiplyScalar(sx * 0.7).add(V(0, -0.6, 0)).sub(fwd.clone().multiplyScalar(0.3));
  const aL = ik(shL, tL, 0.25, 0.235, pole(-1)), aR = ik(shR, tR, 0.25, 0.235, pole(1));
  R.J.shL.position.copy(shL); R.J.shR.position.copy(shR); R.J.elL.position.copy(aL.mid); R.J.elR.position.copy(aR.mid);
  R.J.haL.position.copy(aL.end); R.J.haR.position.copy(aR.end);
  setLimb(R.limbs.uaL, shL, aL.mid); setLimb(R.limbs.faL, aL.mid, aL.end); setLimb(R.limbs.uaR, shR, aR.mid); setLimb(R.limbs.faR, aR.mid, aR.end);
  R.J.haL.lookAt(aL.mid); R.J.haR.lookAt(aR.mid);
  return { fwd, lat, handL: aL.end.clone(), handR: aR.end.clone(), headP: R.head.getWorldPosition(V(0, 0, 0)) };
}

// ---- poses
const ME = V(-0.36, 0.9, -0.3), YAW_ME = Math.PI - 0.35, FR = V(0.46, 0.9, -0.38), YAW_FR = Math.PI + 0.55;
const figRef = {};
function pose(t) { return { br: Math.sin(t * 2 * Math.PI / 4.2) }; }
function placeFigure(t, P) {
  // at yaw ~pi his left is world +x (toward her)
  let hL, hR, headYaw = 0, headPitch = -0.1, lean = 0.04;
  const give = t >= S.s6 ? sm(remap(t, T.hand - 0.3, T.take)) * (1 - sm(remap(t, T.take + 0.3, T.take + 0.9))) : 0;
  const handTo = FR.clone().add(V(-0.3, 0.2, 0.12));
  hR = V(-0.36, 1.12, -0.12); hL = vl(V(-0.14, 1.12, -0.12), handTo, give);
  if (t < S.s3) { const w = sm(remap(t, T.weigh - 0.2, T.weigh + 0.5)); headYaw = lerp(0.35, -0.25, w) + 0.25 * sm(remap(t, T.weigh + 0.9, T.weigh + 1.4)); headPitch = -0.2; }
  if (t >= S.s5 && t < S.s6) { headPitch = -0.3; headYaw = -0.2; }
  if (t >= S.s6) { headYaw = -0.35; lean = 0.04 + 0.08 * give; }
  if (t >= S.s7) { hL = V(-0.16, 1.1, -0.14); }
  const p = poseStanding(R_ME, { pel: ME, yaw: YAW_ME, lean, headPitch, headYaw, hL, hR, br: P.br, gy: 0 });
  figRef.p = p; figRef.headP = p.headP;
  // her: hands relaxed; reaches for the coffee as he offers it; then holds it at her chest and brightens
  const reach = t >= S.s6 ? sm(remap(t, T.hand, T.take)) : 0, hold = t >= S.s6 ? sm(remap(t, T.take, T.take + 0.5)) : 0;
  const offer = handTo.clone();
  let fL = null, fR = null;
  if (t >= S.s6) { fR = vl(V(0.34, 0.98, -0.2), offer.clone().add(V(0.03, 0, 0)), reach); fR = vl(fR, V(0.4, 1.1, -0.2), hold); }
  const bright = t >= S.s6 ? sm(remap(t, T.glow - 0.2, T.glow + 0.6)) : 0;
  const pf = poseStanding(R_FR, { pel: FR, yaw: YAW_FR, lean: 0.04, headPitch: -0.12 + 0.18 * bright + (t >= S.s5 && t < S.s6 ? -0.15 : 0), headYaw: t < S.s3 ? 0.1 : 0, hL: fL, hR: fR, br: Math.sin(t * 2 * Math.PI / 4.6 + 1), gy: 0 });
  figRef.pf = pf;
}
function setProps(t) { nbBlob.material.opacity = 0; ink.forEach(ln => { ln.visible = false; }); }
function setEpisode(t) {
  const camYaw = p => Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
  const cardShot = t >= S.s3 && t < S.s5, sceneShot = !cardShot;
  for (const o of [fig, R_FR.group, table, globe, cupMe, cupFr, plant]) o.visible = sceneShot;
  footBlobs.forEach(b => { b.visible = sceneShot; }); R_FR.footBlobs.forEach(b => { b.visible = sceneShot; });
  const p = figRef.p, pf = figRef.pf;
  if (p) { cupMe.position.copy(p.handR).add(V(0, 0.05, 0.03)); cupMe.rotation.set(0, 0, 0); }
  const take = t >= S.s6 ? t >= T.take : false;
  if (take && pf) cupFr.position.copy(pf.handR).add(V(0, 0.05, 0.03)); else if (p) cupFr.position.copy(p.handL).add(V(0, 0.05, 0.03));
  cupFr.rotation.set(0, 0, 0);
  // the globe: dots light up across it (S5); it turns slowly
  orb.rotation.y = 0.35 * t; const dl = remap(t, T.dots, T.link);
  gdots.forEach((d, i) => { d.visible = t >= S.s5 && dotOrder.indexOf(i) / DOTN <= dl; });
  // warmth around her cup once she has it (S6-S7)
  const wv = t >= S.s6 ? sm(remap(t, T.glow - 0.2, T.glow + 0.6)) : 0;
  warm.visible = sceneShot && wv > 0.01; warm.material.opacity = 0.75 * wv * (1 - 0.5 * sm(remap(t, T.lockA, T.lockA + 0.8)));
  warm.position.copy(cupFr.position).add(V(0, 0.02, 0.05)); warm.quaternion.copy(camera.quaternion);
  // the card (S3-S4): no fade-out before its cut
  const v = sm(remap(t, S.s3 - 0.05, S.s3 + 0.25));
  card.visible = cardShot && v > 0.003; card.position.copy(CARD_POS); card.rotation.set(0, camYaw(CARD_POS), 0);
  card.userData.border.material.opacity = v; card.userData.panel.material.opacity = v; cardTx.m.material.opacity = v;
  if (card.visible) drawCard(t);
}


// ---------------------------------------------------------------- cameras
const D2R = Math.PI / 180;
const SHOTS = [
  // S1 frame 0 = the thumbnail: two coffees in his hands; his friend beside him
  { a: S.s1, b: S.s2, k0: [V(0.05, 1.22, -0.25), 4, 6, 4.2, 30], k1: [V(0.05, 1.22, -0.25), 2, 6, 4.05, 30] },
  // S2 close from the left: he weighs the two cups
  { a: S.s2, b: S.s3, k0: [V(-0.15, 1.3, -0.2), -26, 10, 3.5, 30], k1: [V(-0.15, 1.3, -0.2), -20, 10, 3.4, 30] },
  // S3 the card: on yourself vs on others
  { a: S.s3, b: S.s4, k0: [V(0.14, 1.6, 0.5), 4, 4, 3.4, 30], k1: [V(0.14, 1.6, 0.5), 0, 4, 3.3, 30] },
  // S4 the card from a low angle: three registered experiments
  { a: S.s4, b: S.s5, k0: [V(0.17, 1.65, 0.5), -30, -5, 3.35, 30], k1: [V(0.17, 1.65, 0.5), -24, -5, 3.3, 30] },
  // S5 on the little globe: dots light up around it
  { a: S.s5, b: S.s6, k0: [V(0.04, 1.02, 0.1), 18, 16, 1.7, 30], k1: [V(0.04, 1.02, 0.1), 8, 16, 1.6, 30] },
  // S6 three-quarter from the right: he hands her the coffee; warmth
  { a: S.s6, b: S.s7, k0: [V(0.1, 1.28, -0.3), 26, 8, 3.7, 30], k1: [V(0.1, 1.28, -0.3), 18, 8, 3.55, 30] },
  // S7 wide: both with coffees; lock-up
  { a: S.s7, b: S.end, m: [S.s7 + 0.4, 27.2], ease: 'sine', k0: [V(0.05, 1.3, -0.3), -8, 8, 3.8, 30], k1: [V(0.05, 1.47, -0.3), 0, 5, 4.6, 30], k2: [V(0.05, 1.47, -0.3), 0, 5, 4.7, 30] },
];
window.__SHOTS = SHOTS;

function camFrom([tg, az, el, d, fov]) {
  const p = tg.clone().add(V(Math.sin(az * D2R) * Math.cos(el * D2R), Math.sin(el * D2R), Math.cos(az * D2R) * Math.cos(el * D2R)).multiplyScalar(d));
  return { p, tg, fov };
}
function setCamera(t) {
  const s = SHOTS.find(x => t >= x.a && t < x.b) || SHOTS[SHOTS.length - 1];
  const [ma, mb] = s.m || [s.a, s.b];
  const sine = x => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));   // gentler peak speed than smootherstep
  const ez = s.ease === 'sine' ? sine : sm;
  const u = s.m ? ez(remap(t, ma, mb)) : sm(remap(t, s.a, s.b)) * 0.5 + remap(t, s.a, s.b) * 0.5;
  // optional "lead": the aim point arrives early so the subject stays low in frame during a crane
  const ut = s.lead ? ez(remap(t, ma, ma + (mb - ma) * s.lead)) : u;
  // optional "kp": a slow push from k0 to kp while the shot holds before its move window; the move then starts from kp
  const k0 = s.kp ? (t < ma ? s.k0.map((v, i) => { const w = remap(t, s.a, ma); return v.isVector3 ? vl(v, s.kp[i], w) : lerp(v, s.kp[i], w); }) : s.kp) : s.k0;
  let k = t < ma && s.kp ? k0 : k0.map((v, i) => (v.isVector3 ? vl(v, s.k1[i], ut) : lerp(v, s.k1[i], u)));
  if (s.k2 && t > mb) { const u2 = sm(remap(t, mb, s.b)); k = s.k1.map((v, i) => (v.isVector3 ? vl(v, s.k2[i], u2) : lerp(v, s.k2[i], u2))); }
  const c = camFrom(k);
  camera.position.copy(c.p); camera.lookAt(c.tg);
  camera.fov = c.fov; camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);   // so projections made before render() (label edge fade) use this frame's view
}

// screen-space layout report for QA (safe zones)
function screenBox(obj) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj, true);
  if (box.isEmpty()) return null;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < 8; i++) {
    const v = V(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(camera);
    const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return [x0, y0, x1, y1].map(Math.round);
}


// oriented box: projects the 8 corners of a mesh's own (local) bounding box, so camera-facing labels and cards are
// measured as drawn instead of by their inflated world-axis box
function screenBoxOriented(m) {
  m.updateMatrixWorld(true);
  if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
  const bb = m.geometry.boundingBox;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < 8; i++) {
    const v = V(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).applyMatrix4(m.matrixWorld).project(camera);
    const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return [x0, y0, x1, y1].map(Math.round);
}
const textBox = o => screenBoxOriented(o.userData.body || o.userData.border);
// head as a sphere: exact projected circle (world-axis boxes of a head right next to the camera are hugely inflated)
function sphereBox(obj, r) {
  const c = obj.getWorldPosition(V(0, 0, 0)), pc = c.clone().applyMatrix4(camera.matrixWorldInverse);
  if (pc.z > -camera.near) return null;   // behind the camera: not in the frame
  const v = c.clone().project(camera), R = r / (-pc.z * Math.tan(camera.fov * D2R / 2)) * (H / 2);
  const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
  return [x - R, y - R, x + R, y + R].map(Math.round);
}

function unionBox(objs) {
  const bs = objs.filter(o => o.visible).map(screenBox).filter(Boolean);
  if (!bs.length) return null;
  return [Math.min(...bs.map(b => b[0])), Math.min(...bs.map(b => b[1])), Math.max(...bs.map(b => b[2])), Math.max(...bs.map(b => b[3]))];
}

window.layoutReport = t => {
  renderAt(t);
  // crucial: the study card (the only in-scene text), audited by its own oriented box; his head
  const onScreen = b => b && b[2] > 0 && b[0] < W && b[3] > 0 && b[1] < H;
  const keep = b => (onScreen(b) ? b : null);
  const crucial = { card: card.visible ? keep(textBox(card)) : null };
  for (const L of LABELS) crucial[L.userData.label] = L.visible ? keep(textBox(L)) : null;
  const r = { t, card: null, crucial, head: fig.visible ? sphereBox(head, 0.12) : null, mateHead: R_FR.group.visible ? sphereBox(R_FR.head, 0.12) : null, desk: null };
  const cb = capEl.getBoundingClientRect();
  r.caption = capEl.innerHTML && +capEl.style.opacity > 0.02 ? [cb.left, cb.top, cb.right, cb.bottom].map(Math.round) : null;
  const spans = [...capEl.querySelectorAll('.ln')].map(e => e.getBoundingClientRect());
  r.captionText = spans.length && r.caption ? [Math.min(...spans.map(b => b.left)), Math.min(...spans.map(b => b.top)), Math.max(...spans.map(b => b.right)), Math.max(...spans.map(b => b.bottom))].map(Math.round) : null;
  r.captionLines = spans.length;
  r.shot = SHOTS.findIndex(x => t >= x.a && t < x.b) + 1 || 7;
  return r;
};


// ---------------------------------------------------------------- captions (Instrument Serif; store ink #191632, key words in store violet #633BFE)
// captions inside y 280-460 (context/10 section 10)
const hl = s => `<span class="hl">${s}</span>`;
const sg = (html, t = null) => ({ html, t });
const C2 = 88, C1 = 96, C0 = 100;
const p1P = PS('p1')[0][1], p2P = PS('p2')[0][1], payP = PS('payoff')[0][1];
const CAPS = [
  // frame 0: the curiosity words are the first caption, already fully on screen
  { a: -1, b: TL.super.start - 0.12, size: C0, lines: [[sg('Treat yourself,')], [sg(`${hl('or someone else?')}`)]] },
  { a: TL.super.start - 0.06, b: TL.p1.start - 0.12, size: C2, lines: [[sg('Which one lifts')], [sg(`your ${hl('mood')} more?`, 2.95)]] },
  { a: TL.p1.start - 0.06, b: p1P - 0.12, size: C1, lines: [[sg('In one experiment,')]] },
  { a: p1P - 0.06, b: 7.95, size: C2, lines: [[sg('people told to spend')], [sg(`money ${hl('on others')}`, 6.5)]] },
  { a: 8.01, b: 9.1, size: C1, lines: [[sg(`ended up ${hl('happier')}`)]] },
  { a: 9.16, b: TL.p2.start - 0.12, size: C2, lines: [[sg('than those who spent')], [sg('it on themselves.', 9.5)]] },
  { a: TL.p2.start - 0.06, b: p2P - 0.12, size: C2, lines: [[sg('A larger replication')], [sg(`${hl('found it again')},`, 11.95)]] },
  { a: p2P - 0.06, b: TL.p3.start - 0.12, size: C2, lines: [[sg('though some versions showed')], [sg(`a ${hl('small lift')}, or none.`, 14.45)]] },
  { a: TL.p3.start - 0.06, b: 19.18, size: C2, lines: [[sg('Surveys across more than')], [sg(`a hundred ${hl('countries')}`, 18.3)]] },
  { a: 19.24, b: TL.payoff.start - 0.12, size: C1, lines: [[sg(`show ${hl('the same link')}.`)]] },
  { a: TL.payoff.start - 0.06, b: payP - 0.12, size: C2, lines: [[sg('So today, spend a little')], [sg(`on ${hl('someone else')}.`, 22.2)]] },
  { a: payP - 0.06, b: TL.payoff.end + 0.4, size: C1, lines: [[sg(`A ${hl('coffee')} counts.`)]] },
  { a: TL.cta.start - 0.1, b: 99, size: C2, lines: [[sg('Take a mindful break')], [sg('with Mello.')]] },
];



const capEl = document.getElementById('cap'), lockEl = document.getElementById('lock');
let capIdx = -2;
function setCaption(t) {
  const i = CAPS.findIndex(c => t >= c.a && t < c.b);
  if (i !== capIdx) {
    capIdx = i;
    if (i >= 0) {
      const c = CAPS[i];
      capEl.style.fontSize = c.size + 'px';
      capEl.innerHTML = c.lines.map((l, k) => `<span class="ln ln${k + 1}">${l.map((s, j) => `<span class="sg" data-k="${k}-${j}">${s.html}</span>`).join('')}</span>`).join('');
      // fit: never wider than the 800 px caption zone (x 100-900, 2026-11-11 rule) (all segments laid out from the start, so nothing reflows)
      let fs = c.size;
      for (const ln of capEl.querySelectorAll('.ln')) while (ln.scrollWidth > 796 && fs > 56) { fs -= 2; capEl.style.fontSize = fs + 'px'; }
    } else capEl.innerHTML = '';
  }
  if (i < 0) { capEl.style.opacity = 0; } else {
    const c = CAPS[i];
    const fin = sm(remap(t, c.a, c.a + 0.22)), fout = 1 - sm(remap(t, c.b - 0.14, c.b));
    capEl.style.opacity = Math.min(fin, fout);
    capEl.style.transform = `scale(${lerp(0.985, 1, fin)})`;
    c.lines.forEach((l, k) => l.forEach((s, j) => {
      const el = capEl.querySelector(`[data-k="${k}-${j}"]`);
      if (el) el.style.opacity = s.t === null ? 1 : sm(remap(t, s.t, s.t + 0.2));
    }));
  }
  // end lockup (accepted)
  const lk = sm(remap(t, T.lockA, T.lockA + 0.6));
  lockEl.style.opacity = lk; lockEl.style.transform = `translateY(${(1 - lk) * 16}px) scale(${lerp(0.96, 1, lk)})`;
}




// ---------------------------------------------------------------- frame
function renderAt(t) {
  const P = pose(t);
  setProps(t);
  placeFigure(t, P);
  setCamera(t);
  setEpisode(t);
  lampLight.intensity = 0.0;
  setCaption(t);
  renderer.render(scene, camera);
}
window.renderAt = renderAt;
window.projectPoints = (t, pts) => { renderAt(t); return pts.map(([x, y, z]) => { const v = V(x, y, z).project(camera); return [Math.round((v.x + 1) / 2 * W), Math.round((1 - v.y) / 2 * H)]; }); };
window.showGuides = on => { document.getElementById('guides').style.display = on ? 'block' : 'none'; };

await document.fonts.load('400 100px "Instrument Serif"');
await document.fonts.load('italic 400 100px "Instrument Serif"');
await document.fonts.load('500 30px "Inter"');
await document.fonts.load('600 30px "Inter"');
await document.fonts.ready;
await new Promise(r => { const im = document.getElementById('icon'); if (im.complete) r(); else im.onload = r; });
window.__fontCheck = { instrument: document.fonts.check('400 100px "Instrument Serif"'), inter: document.fonts.check('600 30px "Inter"') };
// redraw canvas textures now that the fonts are present
cardTx.key = '';
// redraw the label textures now that the fonts are present
for (const lab of LABELS) { const { canvas: c, g: ctx } = lab.userData.tx; ctx.clearRect(0, 0, c.width, c.height); let s = 170; ctx.font = `400 ${s}px ${SERIF}`;
  while (ctx.measureText(lab.userData.label).width > c.width - 60) { s -= 4; ctx.font = `400 ${s}px ${SERIF}`; }
  ctx.fillStyle = '#191632'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lab.userData.label, c.width / 2, c.height * 0.54); lab.userData.tx.tex.needsUpdate = true; }
renderAt(0);
window.ready = true;
