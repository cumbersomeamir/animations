// Mello 30 s english26-01 (English): "forgot the library book again?" (a reminder in the path of the action: cognitive
// offloading of intentions). Topic as requested; not covered in context 11-35 (context/36 records the distinction from
// english11 friction, english12 park-it and hindi04 if-then plans). Sources: Gilbert 2015, QJEP (four online experiments,
// N = 1196: setting external reminders improved performance; people place reminders in noticeable places); Rogers & Milkman
// 2016, Psychological Science (people often forget to act when the opportunity arises; distinctive cues met at the moment
// of action are potent); limit: Grinschgl, Papenmeier & Meyerhoff 2021, QJEP (offloading boosts performance but can
// diminish memory of the offloaded information). Rules retained: context/10 sections 8-10, store palette (context/22) and
// a soothing original bed. New: an entryway (door, console with a key bowl, a side table with the library book).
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
// "library book" 0.61, "not the task" 2.68, "forget" 3.44, "the moment" 4.26, "experiments" 5.52, "over a thousand people" 6.40,
// "setting reminders" 8.02, "helped people" 8.82, "do what they'd planned" 9.66, "distinctive cues" 11.70, "met right when
// you can act" 12.90, "worked especially well" 14.48, "remember less" 16.52, "the task gets done" 18.00, "put the book" 21.02,
// "on top of your keys" 21.40
const S = { s1: 0.0, s2: 1.95, s3: 5.15, s4: 11.6, s5: 16.0, s6: 19.95, s7: 23.2, end: 30.0 };
const T = {
  ghostIn: 2.3, moment: 4.4,                                   // S2: the intention (a ghost book) by his head; the door opens and it fades
  memOnly: 7.95, withRem: 8.9, grow: 9.75,                     // S3: memory only vs with a reminder; the reminder bar grows
  distinct: 11.85, act: 13.0, well: 14.6,                      // S4: a distinctive cue among plain ones; met where you act
  less: 16.6, done: 18.15,                                     // S5: the ghost fades (remember less); book + keys in hand, a check
  put: 21.05, onKeys: 21.95,                                   // S6: evening; the book goes on top of the keys
  grab: 23.75, lift: 24.1, turn: 24.6, open: 25.0,             // S7: morning; keys and book come up together; the door opens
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






// ---------------------------------------------------------------- episode props: store palette, the entryway, the library book, the cards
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


// ---- the room: an entryway (no desk, lamp, mug, pencil, notebook or stool); the rug and the plant stay
for (const o of [deskTop, mug, lamp, lampLight, pencil, seat, ped, base, notebook]) o.visible = false;
for (const o of scene.children) if (o.isMesh && o.material === M.leg) o.visible = false;
for (const o of scene.children) if (o.isMesh && o.material && o.material.map === blobTex && o !== footBlobs[0] && o !== footBlobs[1]) o.visible = false;
plant.position.set(-0.55, 0, -1.25); blob(0.6, 0.6, 0.5).position.set(-0.55, 0.002, -1.25);

// ---- the approved performer (store-palette tones)
M.fig.color.set('#8270C4'); M.hair.color.set(PAL.deep);

// ---- the front door (back right): frame, panel on a hinge, morning light behind it
const DOOR = V(0.72, 0, -1.15);
const door = new THREE.Group(); door.position.copy(DOOR); scene.add(door);
const doorHinge = new THREE.Group(); doorHinge.position.set(-0.42, 0, 0.0); door.add(doorHinge);
{ const fr = std('#D6C8F5', 0.6);
  for (const [x, y, w, h] of [[-0.47, 1.0, 0.07, 2.0], [0.47, 1.0, 0.07, 2.0], [0, 2.03, 1.01, 0.07]]) { const b = mesh(new RoundedBoxGeometry(w, h, 0.1, 2, 0.01), fr); b.position.set(x, y, 0); door.add(b); }
  const panel = mesh(new RoundedBoxGeometry(0.84, 1.98, 0.045, 2, 0.01), std('#F4F0FF', 0.55)); panel.position.set(0.42, 0.99, 0); doorHinge.add(panel);
  for (const [y, h] of [[1.45, 0.7], [0.55, 0.75]]) { const ins = mesh(new RoundedBoxGeometry(0.6, h, 0.012, 2, 0.006), std('#E6DCFB', 0.6)); ins.position.set(0.42, y, 0.026); doorHinge.add(ins); }
  const knob = mesh(new THREE.SphereGeometry(0.03, 20, 14), std(PAL.gold, 0.35, { emissive: new THREE.Color(PAL.gold), emissiveIntensity: 0.2 })); knob.position.set(0.76, 1.0, 0.05); doorHinge.add(knob); }
const doorLight = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.98), new THREE.MeshBasicMaterial({ color: '#FFF6DA', toneMapped: false }));
doorLight.position.set(0, 0.99, -0.04); door.add(doorLight);

// ---- the console (in front of him) with a key bowl and keys; a side table (far left) with the library book
const CONSOLE = V(0.06, 0, -0.06), CON_H = 0.8;
const consoleT = new THREE.Group(); consoleT.position.copy(CONSOLE); scene.add(consoleT);
{ const wood = std('#E7D9C6', 0.7), legM = std('#D6C7B2', 0.7);
  const top = mesh(new RoundedBoxGeometry(0.78, 0.04, 0.28, 3, 0.012), wood); top.position.y = CON_H - 0.02; consoleT.add(top);
  for (const [x, z] of [[-0.35, -0.11], [0.35, -0.11], [-0.35, 0.11], [0.35, 0.11]]) { const l = mesh(new THREE.CylinderGeometry(0.014, 0.012, CON_H - 0.04, 12), legM); l.position.set(x, (CON_H - 0.04) / 2, z); consoleT.add(l); }
  blob(0.95, 0.45, 0.35).position.set(CONSOLE.x, 0.004, CONSOLE.z); }
const BOWL = V(CONSOLE.x + 0.18, CON_H, CONSOLE.z + 0.02);
const bowl = mesh(new THREE.CylinderGeometry(0.1, 0.07, 0.035, 36), std(PAL.deep, 0.45)); bowl.position.copy(BOWL).add(V(0, 0.0175, 0)); scene.add(bowl);
const keys = new THREE.Group(); scene.add(keys);
{ const ring = mesh(new THREE.TorusGeometry(0.022, 0.0045, 10, 28), std('#C9C2DC', 0.3, { metalness: 0.4 })); ring.rotation.x = Math.PI / 2; keys.add(ring);
  const kM = [std(PAL.gold, 0.35, { metalness: 0.35 }), std('#B9A4FF', 0.35, { metalness: 0.3 })];
  [[0.5, 0], [-0.7, 1]].forEach(([a, m]) => { const k = new THREE.Group(); k.rotation.y = a; keys.add(k);
    const bow = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.005, 20), kM[m]); bow.position.set(0.032, 0, 0); k.add(bow);
    const blade = mesh(new RoundedBoxGeometry(0.06, 0.005, 0.012, 1, 0.002), kM[m]); blade.position.set(0.075, 0, 0); k.add(blade);
    const tooth = mesh(new RoundedBoxGeometry(0.012, 0.005, 0.01, 1, 0.002), kM[m]); tooth.position.set(0.095, 0, 0.01); k.add(tooth); }); }
const SIDE = V(-0.6, 0, -0.78);
{ const st = new THREE.Group(); st.position.copy(SIDE); scene.add(st);
  const top = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.03, 36), std('#DCCFF7', 0.6)); top.position.y = 0.6; st.add(top);
  const stem = mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.58, 12), std('#CDBEF0', 0.6)); stem.position.y = 0.3; st.add(stem);
  const foot = mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.02, 30), std('#CDBEF0', 0.6)); foot.position.y = 0.01; st.add(foot);
  blob(0.45, 0.45, 0.45).position.set(SIDE.x, 0.004, SIDE.z); }
// the library book: a violet hardcover with a gold spine band and a white library label
const BOOK_W = 0.17, BOOK_D = 0.235, BOOK_H = 0.032;
const book = new THREE.Group(); scene.add(book);
{ const cov = mesh(new RoundedBoxGeometry(BOOK_W, BOOK_H, BOOK_D, 2, 0.004), std(PAL.violet, 0.5, { emissive: new THREE.Color(PAL.violet), emissiveIntensity: 0.1 })); book.add(cov);
  const pages = mesh(new THREE.BoxGeometry(BOOK_W - 0.012, BOOK_H - 0.008, BOOK_D - 0.008), std('#FBF8F0', 0.9)); pages.position.x = 0.004; book.add(pages);
  const band = mesh(new THREE.BoxGeometry(0.012, BOOK_H + 0.001, BOOK_D + 0.001), std(PAL.gold, 0.4)); band.position.x = -BOOK_W / 2 + 0.012; book.add(band);
  const label = mesh(new THREE.BoxGeometry(0.05, 0.002, 0.035), std('#FFFFFF', 0.8)); label.position.set(0.02, BOOK_H / 2 + 0.0008, 0.06); book.add(label); }
const BOOK_SIDE = V(SIDE.x, 0.615 + BOOK_D / 2 - 0.01, SIDE.z + 0.03);   // standing on the table, cover toward the room
const bookGlow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(254,195,87,0.55)'); gr.addColorStop(1, 'rgba(254,195,87,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); m.renderOrder = 2; scene.add(m); return m; })();
// the intention in his head: a lilac outline of the book that floats by his head and fades
const ghostTx = (() => { const c = document.createElement('canvas'); c.width = 400; c.height = 360; const g = c.getContext('2d');
  // a thought bubble (cloud) holding the book; small dots trail down toward his head (bottom right)
  g.fillStyle = '#FFFDFF'; g.strokeStyle = '#B9A4FF'; g.lineWidth = 10;
  const blobs = [[200, 150, 120], [110, 165, 78], [292, 160, 82], [160, 85, 72], [250, 88, 74]];
  blobs.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }); blobs.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  for (const [x, y, r] of [[318, 282, 20], [356, 330, 12]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = PAL.violet; g.beginPath(); g.roundRect(150, 90, 104, 132, 10); g.fill(); g.fillStyle = PAL.gold; g.fillRect(160, 90, 12, 132); g.fillStyle = '#FFFFFF'; g.fillRect(190, 150, 40, 24);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const ghost = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.27), new THREE.MeshBasicMaterial({ map: ghostTx, transparent: true, depthWrite: false, toneMapped: false })); ghost.renderOrder = 4; scene.add(ghost);
// a gold check that appears on "the task gets done"
const checkTx = (() => { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d');
  g.fillStyle = PAL.gold; g.beginPath(); g.arc(80, 80, 72, 0, 7); g.fill(); g.strokeStyle = '#FFFFFF'; g.lineWidth = 18; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(44, 84); g.lineTo(70, 110); g.lineTo(118, 56); g.stroke(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const check = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.11), new THREE.MeshBasicMaterial({ map: checkTx, transparent: true, depthWrite: false, toneMapped: false })); check.renderOrder = 5; scene.add(check);
LABELS.length = 0;

// ---- S3-S4: the dark in-app card (direction only)
const CARD_POS = V(0.1, 1.55, 0.5);
const card = makeCard(0.7, 0.62); const cardTx = cardCanvas(card, 0.68, 0.605, 1220, 1086);
function bookIcon(g, x, y, s, col, a) { g.globalAlpha = a; g.fillStyle = col; rr(g, x - s * 0.36, y - s * 0.46, s * 0.72, s * 0.92, 10, col); g.fillStyle = '#FFFFFF'; g.globalAlpha = a * 0.9; g.fillRect(x - s * 0.24, y - s * 0.46, s * 0.06, s * 0.92); }
function drawCard(t) {
  const m = sm(remap(t, S.s3 - 0.05, S.s3 + 0.3)), a1 = sm(remap(t, T.memOnly - 0.1, T.memOnly + 0.3)), a2 = sm(remap(t, T.withRem - 0.1, T.withRem + 0.3)), gr = eio(remap(t, T.grow - 0.1, T.grow + 0.8));
  const d1 = sm(remap(t, T.distinct - 0.1, T.distinct + 0.4)), ac = sm(remap(t, T.act - 0.1, T.act + 0.4)), wl = sm(remap(t, T.well - 0.1, T.well + 0.4)), res = t >= S.s4;
  const key = [m, a1, a2, gr, d1, ac, wl, res ? 1 : 0].map(x => (+x).toFixed(3)).join('|'); if (key === cardTx.key) return; cardTx.key = key;
  const { c, g, t: tex } = cardTx; g.clearRect(0, 0, c.width, c.height); g.textBaseline = 'middle'; g.textAlign = 'left';
  g.globalAlpha = m; g.fillStyle = '#B9A4FF'; g.font = `600 52px ${UI}`; g.fillText(res ? 'DISTINCTIVE CUES' : 'IN EXPERIMENTS', 60, 86);
  g.fillStyle = '#8E86AE'; g.font = `500 44px ${UI}`; g.fillText(res ? 'met right when you can act' : '4 online studies, 1,196 people', 60, 148);
  if (!res) { const X = 60, Wb = 1100;
    const row = (y, lab, a, v, col, solid) => { if (a <= 0) return; g.globalAlpha = m * a; g.fillStyle = '#FFFFFF'; g.font = `400 92px ${SERIF}`; g.textAlign = 'left'; g.fillText(lab, X, y);
      rr(g, X, y + 80, Wb, 60, 30, '#1B1640'); const w = Math.max(60, Wb * v); if (solid) rr(g, X, y + 80, w, 60, 30, col); else rr(g, X + 4, y + 84, w - 8, 52, 26, null, col, 8); };
    row(330, 'memory only', a1, 0.45, '#B9A4FF', false);
    row(600, 'with a reminder', a2, 0.45 + 0.3 * gr, PAL.gold, true);
    g.globalAlpha = m * a1; g.fillStyle = '#8E86AE'; g.font = `500 40px ${UI}`; g.fillText('planned tasks done', X, 900);
  } else {
    // a row of plain things, one distinctive cue (the book) at the moment you can act (the door)
    const y = 560, xs = [130, 300, 470, 640, 810];
    xs.forEach((x, i) => { if (i === 3) return; g.globalAlpha = m * (1 - 0.35 * d1); rr(g, x - 60, y - 70, 120, 140, 22, '#3A3460'); });
    const big = 1 + 0.35 * d1; g.globalAlpha = m; bookIcon(g, 640, y, 150 * big, PAL.gold, m);
    if (d1 > 0) { g.globalAlpha = m * d1 * 0.5; g.strokeStyle = PAL.gold; g.lineWidth = 8; g.beginPath(); g.arc(640, y, 150, 0, 7); g.stroke(); }
    if (ac > 0) { g.globalAlpha = m * ac; rr(g, 900, y - 170, 190, 340, 18, null, '#B9A4FF', 10); g.fillStyle = PAL.gold; g.beginPath(); g.arc(1055, y, 12, 0, 7); g.fill();
      g.strokeStyle = '#B9A4FF'; g.lineWidth = 8; g.setLineDash([18, 14]); g.beginPath(); g.moveTo(760, y); g.lineTo(880, y); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#B9A4FF'; g.font = `400 70px ${SERIF}`; g.textAlign = 'center'; g.fillText('the door', 995, y + 250); g.textAlign = 'left'; }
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

// ---- his pose and the props in his hands
const ME = V(0.0, 0.9, -0.44), YAW_ME = Math.PI;      // at yaw pi (facing the camera) his left is world +x (toward the door)
const figRef = {};
function pose(t) { return { br: Math.sin(t * 2 * Math.PI / 4.2) }; }
function bookState(t) {
  // where the book is: on the side table (S1-S2), in his right hand with the keys (S5), carried then set on the keys (S6), lifted with them (S7)
  if (t < S.s3) return 'side';
  if (t < S.s6) return 'hand';
  if (t < S.s7) return t < T.put ? 'hand' : 'placing';
  return 'bowl';
}
function placeFigure(t, P) {
  let yaw = YAW_ME - 0.18, lean = 0.04, headPitch = -0.08, headYaw = -0.15, pel = ME.clone(), hL = null, hR = null;
  const keyHold = V(0.27, 1.02, -0.22), bookHold = V(-0.16, 1.12, -0.18);
  if (t < S.s3) {   // S1-S2: keys dangling in his left hand, about to leave; the book far behind on the side table
    yaw = YAW_ME - 0.25 + 0.15 * sm(remap(t, T.moment - 0.3, T.moment + 0.4)); headYaw = -0.35 + 0.5 * sm(remap(t, T.moment - 0.3, T.moment + 0.5));
    hL = keyHold.clone().add(V(0, 0.01 * Math.sin(t * 3), 0)); hR = null;
  } else if (t < S.s6) {   // S5: book in his right hand at his chest, keys in the left; ready to go
    hL = keyHold.clone(); hR = bookHold.clone(); headPitch = -0.12 + 0.1 * sm(remap(t, T.done, T.done + 0.5)); yaw = YAW_ME - 0.1;
  } else if (t < S.s7) {   // S6: evening; he leans over the console and sets the book on top of the keys in the bowl
    const pl = sm(remap(t, T.put - 0.2, T.onKeys)), back = sm(remap(t, T.onKeys + 0.3, T.onKeys + 0.9));
    yaw = YAW_ME; lean = 0.05 + 0.25 * pl * (1 - back); headPitch = -0.35 * pl * (1 - back) - 0.08;
    const onBowl = BOWL.clone().add(V(-0.02, 0.07, 0.0));
    hR = vl(bookHold, onBowl.clone().add(V(-0.07, 0.02, -0.02)), pl); hL = vl(V(0.26, 0.95, -0.25), onBowl.clone().add(V(0.08, 0.02, -0.02)), pl);
    if (back > 0) { hR = vl(hR, V(-0.2, 0.95, -0.3), back); hL = vl(hL, V(0.26, 0.95, -0.3), back); }
  } else {   // S7: morning; he picks up book and keys together and turns toward the door
    const gb = sm(remap(t, T.grab - 0.4, T.grab)), up = sm(remap(t, T.lift, T.lift + 0.5)), tn = sm(remap(t, T.turn, T.turn + 0.7));
    const grabAt = BOWL.clone().add(V(0, 0.06, 0)), carry = V(0.05, 1.1, -0.2);
    const c = vl(grabAt, carry, up);
    hR = vl(V(-0.22, 0.95, -0.3), c.clone().add(V(-0.08, 0, 0)), gb); hL = vl(V(0.26, 0.95, -0.3), c.clone().add(V(0.08, 0, 0)), gb);
    lean = 0.05 + 0.22 * gb * (1 - up); headPitch = lerp(-0.35, -0.05, up) * gb - 0.05 * (1 - gb); yaw = YAW_ME - 0.55 * tn; headYaw = -0.4 * tn;
  }
  const p = poseStanding(R_ME, { pel, yaw, lean, headPitch, headYaw, hL, hR, br: P.br, gy: 0 });
  figRef.p = p; figRef.headP = p.headP;
}
function setProps(t) { nbBlob.material.opacity = 0; ink.forEach(ln => { ln.visible = false; }); }
const NIGHT = new THREE.Color('#F3D9C4'), DAY = new THREE.Color('#F6F3FF');
function setEpisode(t) {
  const camYaw = p => Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
  const cardShot = t >= S.s3 && t < S.s5, sceneShot = !cardShot;
  for (const o of [fig, door, consoleT, bowl, keys, book, plant]) o.visible = sceneShot;
  for (const o of scene.children) if (o.isGroup && o.position.equals(SIDE)) o.visible = sceneShot;
  footBlobs.forEach(b => { b.visible = sceneShot; });
  // evening tint in S6, morning in S7
  hemi.color.copy(DAY).lerp(NIGHT, t >= S.s6 && t < S.s7 ? 0.55 : 0);
  const p = figRef.p;
  // keys: in his left hand (S1-S5), in the bowl (S6), lifted with the book (S7)
  const st = bookState(t);
  if (t < S.s6 && p) { keys.position.copy(p.handL).add(V(0.0, -0.045, 0.02)); keys.rotation.set(1.2, 0.3, 0.2 + 0.15 * Math.sin(t * 3)); }
  else if (t < S.s7) { keys.position.copy(BOWL).add(V(0, 0.04, 0)); keys.rotation.set(0, 0.6, 0); }
  else { const up = sm(remap(t, T.lift, T.lift + 0.5)); const base = BOWL.clone().add(V(0, 0.04, 0)); const carry = p ? p.handR.clone().lerp(p.handL, 0.5).add(V(0, -0.01, 0.02)) : base;
    keys.position.copy(vl(base, carry, up)); keys.rotation.set(0, 0.6, 0); }
  // the book
  if (st === 'side') { book.position.copy(BOOK_SIDE); book.rotation.set(Math.PI / 2 - 0.22, 0, Math.PI / 2 + 0.25, 'YXZ'); }
  else if (st === 'hand' && p) { book.position.copy(p.handR).add(V(0.02, 0.06, 0.05)); book.rotation.set(-1.2, 0.15, 0.1); }
  else if (st === 'placing' && p) { const pl = sm(remap(t, T.put - 0.2, T.onKeys)); const from = p.handR.clone().add(V(0.02, 0.06, 0.05)), to = BOWL.clone().add(V(0, 0.045 + BOOK_H / 2 + 0.012, 0));
    const rest = BOWL.clone().add(V(0, 0.045 + BOOK_H / 2 + 0.012, 0)); const k = sm(remap(t, T.put, T.onKeys));
    book.position.copy(vl(from, rest, k)); book.rotation.set(lerp(-1.2, 0, k), lerp(0.15, 0.25, k), lerp(0.1, 0, k)); }
  else { const up = sm(remap(t, T.lift, T.lift + 0.5)); const rest = BOWL.clone().add(V(0, 0.045 + BOOK_H / 2 + 0.012, 0));
    const carry = p ? p.handR.clone().lerp(p.handL, 0.5).add(V(0, 0.03, 0.03)) : rest; book.position.copy(vl(rest, carry, up)); book.rotation.set(lerp(0, -0.5, up), 0.25, 0); }
  bookGlow.visible = sceneShot && t < S.s3; bookGlow.position.copy(BOOK_SIDE).add(V(0, 0.02, -0.05)); bookGlow.quaternion.copy(camera.quaternion);
  bookGlow.material.opacity = 0.75 + 0.25 * Math.sin(t * 3);
  // the intention by his head (S2), fading at "the moment"; again in S5, fading on "remember less"
  const head = figRef.headP || V(0, 1.62, -0.44);
  let ga = 0;
  if (t >= S.s2 && t < S.s3) ga = sm(remap(t, T.ghostIn - 0.2, T.ghostIn + 0.4)) * (1 - sm(remap(t, T.moment, T.moment + 0.6)));
  if (t >= S.s5 && t < S.s6) ga = 0.85 * (1 - 0.8 * sm(remap(t, T.less, T.less + 0.9)));
  ghost.visible = sceneShot && ga > 0.01; ghost.material.opacity = ga; ghost.position.copy(head).add(V(-0.24, 0.2 + 0.015 * Math.sin(t * 2), 0.05)); ghost.quaternion.copy(camera.quaternion);
  ghost.scale.setScalar(1 + 0.15 * (1 - ga));
  // the check on "the task gets done"
  const ck = t >= S.s5 && t < S.s6 ? sm(remap(t, T.done, T.done + 0.35)) : 0;
  check.visible = sceneShot && ck > 0.01; check.material.opacity = ck; check.scale.setScalar(lerp(0.6, 1, ck));
  if (check.visible) { check.position.copy(book.position).add(V(0.1, 0.13, 0.04)); check.quaternion.copy(camera.quaternion); }
  // the door: opens on "the moment" (S2, as he leaves without the book) and in S7 (with it)
  const op = t >= S.s2 && t < S.s3 ? sm(remap(t, T.moment, T.moment + 0.7)) : t >= S.s7 ? sm(remap(t, T.open, T.open + 0.9)) : 0;
  doorHinge.rotation.y = -1.3 * op; doorLight.visible = op > 0.01;
  // the card (S3-S4): no fade-out before its cut
  const v = sm(remap(t, S.s3 - 0.05, S.s3 + 0.25));
  card.visible = cardShot && v > 0.003; card.position.copy(CARD_POS); card.rotation.set(0, camYaw(CARD_POS), 0);
  card.userData.border.material.opacity = v; card.userData.panel.material.opacity = v; cardTx.m.material.opacity = v;
  if (card.visible) drawCard(t);
}


// ---------------------------------------------------------------- cameras
const D2R = Math.PI / 180;
const SHOTS = [
  // S1 frame 0 = the thumbnail: keys in hand by the door; the library book left behind on the far table, softly lit
  { a: S.s1, b: S.s2, k0: [V(-0.1, 1.18, -0.5), 6, 6, 4.4, 30], k1: [V(-0.1, 1.18, -0.5), 4, 6, 4.25, 30] },
  // S2 three-quarter from the right: the intention by his head; the door opens and it fades ("the moment")
  { a: S.s2, b: S.s3, k0: [V(0.1, 1.25, -0.5), 30, 9, 3.9, 30], k1: [V(0.1, 1.25, -0.5), 24, 9, 3.75, 30] },
  // S3 the card: memory only vs with a reminder
  { a: S.s3, b: S.s4, k0: [V(0.14, 1.6, 0.5), 4, 4, 3.4, 30], k1: [V(0.14, 1.6, 0.5), 0, 4, 3.3, 30] },
  // S4 the card from a low angle: a distinctive cue at the door
  { a: S.s4, b: S.s5, k0: [V(0.17, 1.65, 0.5), -30, -5, 3.35, 30], k1: [V(0.17, 1.65, 0.5), -24, -5, 3.3, 30] },
  // S5 from the left: book and keys in hand; the remembered book fades; a check
  { a: S.s5, b: S.s6, k0: [V(0.0, 1.25, -0.4), -26, 10, 3.9, 30], k1: [V(0.0, 1.25, -0.4), -20, 10, 3.75, 30] },
  // S6 evening, over the console: the book goes on top of the keys
  { a: S.s6, b: S.s7, k0: [V(0.12, 1.24, -0.2), 16, 14, 3.7, 30], k1: [V(0.12, 1.24, -0.2), 10, 14, 3.55, 30] },
  // S7 morning: keys and book come up together; he turns to the opening door; pull back for the lock-up
  { a: S.s7, b: S.end, m: [T.open + 0.3, 27.2], ease: 'sine', k0: [V(0.1, 1.25, -0.4), -12, 8, 3.9, 30], k1: [V(0.08, 1.47, -0.45), 0, 5, 4.6, 30], k2: [V(0.08, 1.47, -0.45), 0, 5, 4.7, 30] },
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
  const r = { t, card: null, crucial, head: fig.visible ? sphereBox(head, 0.12) : null, mateHead: null, desk: null };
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
const superP = PS('super')[0][1], p1A = PS('p1')[1][1], limP = PS('limit')[0][1], payP = PS('payoff')[0][1];
const CAPS = [
  // frame 0: the curiosity words are the first caption, already fully on screen
  { a: -1, b: TL.super.start - 0.12, size: C0, lines: [[sg('Forgot the library book')], [sg(`${hl('again?')}`)]] },
  { a: TL.super.start - 0.06, b: superP - 0.12, size: C2, lines: [[sg("Often it's not the task")], [sg('we forget,', 3.3)]] },
  { a: superP - 0.06, b: TL.p1.start - 0.12, size: C1, lines: [[sg(`but ${hl('the moment')}.`)]] },
  { a: TL.p1.start - 0.06, b: p1A - 0.12, size: C2, lines: [[sg('In experiments with')], [sg('over a thousand people,', 6.3)]] },
  { a: p1A - 0.06, b: TL.p2.start - 0.12, size: C2, lines: [[sg(`${hl('setting reminders')} helped people`)], [sg("do what they'd planned.", 9.55)]] },
  { a: TL.p2.start - 0.06, b: 12.8, size: C2, lines: [[sg(`${hl('Distinctive')} cues,`)]] },
  { a: 12.86, b: TL.limit.start - 0.12, size: C2, lines: [[sg(`met right when ${hl('you can act')},`)], [sg('worked especially well.', 14.4)]] },
  { a: TL.limit.start - 0.06, b: limP - 0.12, size: C2, lines: [[sg('You may remember')], [sg('less yourself,', 16.8)]] },
  { a: limP - 0.06, b: TL.payoff.start - 0.12, size: C1, lines: [[sg(`but ${hl('the task gets done')}.`)]] },
  { a: TL.payoff.start - 0.06, b: TL.payoff.end + 0.5, size: C2, lines: [[sg('So tonight, put the book')], [sg(`${hl('on top of your keys')}.`, 21.3)]] },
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
