// Entry: the low-poly café + performer from feedback round 01 (E13 legs) clicking a small lime mechanical pencil, and the giant clutch
// cut-away (pencil.js) (english-29). Frame 0 = the thumbnail composition (the chosen candidate: the glowing graphite point framed by the
// three jaws, end-on, + title). Renders any frame deterministically, plus the thumbnail ("sheet" pose = frame 0 + Recall pill). Frames
// are written from an explicit composite of the 3D and overlay canvases (english-09 renderer note).
import * as THREE from 'three';
import { buildCafe, buildPerson, flat, buildArrow } from './lowpoly.js';
import { buildGiantPencil, buildSmallPencil, PC } from './pencil.js';
import { makeChoreo, PN, ROOT } from './choreo.js';
import { drawOverlay, drawThumbnail } from './overlay.js';

const S = {};
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const col = c => new THREE.Color(c);

window.__setup = async (d) => {
  S.d = d; S.W = d.width; S.H = d.height;
  await Promise.all(['600 56px Fredoka', '700 38px Fredoka', '700 46px Fredoka', '700 36px Fredoka', '600 52px Fredoka', '700 78px Fredoka', '700 110px Fredoka'].map(f => document.fonts.load(f)));
  const texts = d.timeline.captions.flatMap(c => c.lines.map(l => l.map(s => s[0]).join('')));
  const fontCheck = texts.every(s => document.fonts.check('600 56px Fredoka', s));
  const gl = document.getElementById('gl'), ov = document.getElementById('ov');
  for (const c of [gl, ov]) { c.width = S.W; c.height = S.H; c.style.width = S.W + 'px'; c.style.height = S.H + 'px'; }
  S.octx = ov.getContext('2d', { willReadFrequently: true });
  const R = new THREE.WebGLRenderer({ canvas: gl, antialias: d.aa !== false, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(S.W, S.H, false); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; S.R = R;
  const scene = new THREE.Scene(); scene.background = col('#2A1E15'); scene.fog = new THREE.Fog('#3A2A1D', 3.2, 9); S.scene = scene;
  S.cam = new THREE.PerspectiveCamera(34, S.W / S.H, 0.005, 120);
  S.icon = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = '/app-assets/icon.png'; });
  S.key = new THREE.DirectionalLight('#FFD3A0', 3.2); S.key.castShadow = true; S.key.shadow.mapSize.set(1536, 1536); S.key.shadow.bias = -0.0006; S.key.shadow.normalBias = 0.02;
  Object.assign(S.key.shadow.camera, { left: -2.2, right: 2.2, top: 2.2, bottom: -2.2, near: 0.5, far: 14 });
  scene.add(S.key, S.key.target);
  S.hemi = new THREE.HemisphereLight('#FFE9CC', '#4A3424', 0.75); scene.add(S.hemi);
  const fill = new THREE.DirectionalLight('#9FB8D8', 0.45); fill.position.set(3, 2, 4); scene.add(fill);
  S.faceLight = new THREE.PointLight('#FFE2BF', 0.9, 1.6, 1.5); S.faceLight.position.set(0.3, 1.75, 0.0); scene.add(S.faceLight);
  S.cafe = buildCafe(scene); S.person = buildPerson(scene);
  { const trou = flat('#3E4A57'), shoe = flat('#2B2722', { roughness: 0.6 }), L = new THREE.Group(); S.person.root.add(L);   // legs + shoes (english-13)
    const hip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.2), trou); hip.position.set(0, 0.93, 0); hip.castShadow = true; L.add(hip);
    for (const sx of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.84, 7), trou); leg.position.set(sx * 0.085, 0.5, 0); leg.castShadow = true; L.add(leg);
      const sh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.075, 0.22), shoe); sh.position.set(sx * 0.09, 0.04, 0.035); sh.castShadow = true; L.add(sh);
    } }
  S.cafe.coffee.visible = true;
  S.Gp = buildGiantPencil(scene, PN); S.sp = buildSmallPencil(scene);
  S.back = new THREE.DirectionalLight('#FFE8C0', 0); scene.add(S.back, S.back.target);   // rim light behind the clutch (tonal separation)
  S.arrows = { a: buildArrow(scene, '#C7F36B', 0.05), b: buildArrow(scene, '#9FD8F0', 0.05) };
  for (const a of Object.values(S.arrows)) a.visible = false;
  S.giantLight = new THREE.PointLight('#FFE2B8', 0, 30, 1.0); scene.add(S.giantLight);
  S.choreo = makeChoreo(d.timeline);
  S.capCache = {};
  R.compile(scene, S.cam);
  return { ok: true, fontCheck };
};

const project = v => { const p = v.clone().project(S.cam); return { x: (p.x * 0.5 + 0.5) * 1080, y: (-p.y * 0.5 + 0.5) * 1920 }; };
const GIANT_SHOTS = ['hook_giant', 'giant_jaws', 'giant_ring', 'giant_press', 'giant_open', 'giant_return', 'payoff'];

function applyFrame(f, forceT) {
  const t = forceT != null ? forceT : f / 30, ch = S.choreo, shot = ch.shotAt(t), id = shot.id;
  const set = GIANT_SHOTS.includes(id) ? 'giant' : 'cafe', P = {}, G = V(...PN);
  // ---------------- café: performer holding the small pencil
  const pp = ch.penPos(t), q = ch.person(t, id); q.handR = pp.clone().add(V(0.012, -0.045, -0.015)); S.person.apply(q);
  const sm = ch.small(t); S.sp.position.copy(pp); S.sp.rotation.set(0.12, 0, -0.18); S.sp.userData.set(sm.out, sm.press, sm.glow);
  S.cafe.group.visible = S.person.root.visible = S.sp.visible = set === 'cafe';
  // ---------------- giant pencil
  S.Gp.group.visible = set === 'giant';
  const ps = ch.pencil(t, id); if (set === 'giant') S.Gp.set(ps);
  // ---------------- camera + lights
  const cam = ch.camera(t);
  S.cam.up.copy(cam.up || V(0, 1, 0)); S.cam.position.copy(cam.pos); S.cam.lookAt(cam.target); S.cam.fov = cam.fov; S.cam.aspect = S.W / S.H; S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  const focus = set === 'cafe' ? V(0, 1.0, -0.3) : V(G.x + 0.5, 0, G.z);
  S.key.target.position.copy(focus); S.key.position.copy(focus.clone().add(set === 'giant' ? V(7.0, 5.5, 4.5) : V(-2.6, 3.4, -1.4)));
  S.key.intensity = set === 'giant' ? 2.0 : 3.2;
  const ext = set === 'giant' ? 9 : 2.2;
  if (S.key.shadow.camera.right !== ext) { Object.assign(S.key.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: set === 'giant' ? 40 : 14 }); S.key.shadow.camera.updateProjectionMatrix(); }
  S.scene.fog.near = set === 'giant' ? 30 : 3.2; S.scene.fog.far = set === 'giant' ? 90 : 9;
  S.scene.background = col(set === 'cafe' ? '#2A1E15' : '#141A1F');
  S.hemi.intensity = set === 'giant' ? 0.6 : 0.75;
  S.giantLight.intensity = set === 'giant' ? 1.6 : 0; S.giantLight.position.copy(G.clone().add(V(PC.tipX1 + 2, 1.5, 3)));
  S.faceLight.intensity = set === 'giant' ? 0 : 0.9; S.faceLight.position.set(0.3, 1.75, 0.0);
  S.back.intensity = set === 'giant' ? 2.4 : 0; S.back.target.position.copy(G); S.back.position.copy(G.clone().add(V(-6, 3.5, -5)));
  // ---------------- overlay anchors
  const pin = (k, pt, tg) => { P[k] = project(pt); P[k + 'T'] = project(tg); };
  const g = (x, y, z) => G.clone().add(V(x, y, z));
  if (id === 'giant_jaws') pin('jaws', g(-0.6 + ps.chuck, 1.0, 0.6), g(-1.4, 2.7, 0.6));
  if (id === 'giant_ring') { pin('spring', g(-4.6, 0.95, 0.6), g(-5.6, 2.5, 0.6)); pin('ring', g(ps.ring, 1.45, 0.6), g(ps.ring + 0.6, 2.9, 0.6)); }
  if (id === 'giant_press') pin('stop', g(PC.stopX + 0.15, 1.55, -0.3), g(PC.stopX + 1.6, 2.6, 0.3));
  if (id === 'giant_return') pin('rubber', g(PC.retainerX, 0.5, 0.3), g(PC.retainerX + 1.4, 2.2, 0.3));
  if (id === 'payoff') {
    const rf = PC.ringRest + PC.ringL / 2;
    P.b1a = project(g(rf, 2.05, 0.6)); P.b1b = project(g(PC.stopX, 2.05, 0.6)); pin('travel', g((rf + PC.stopX) / 2, 2.05, 0.6), g((rf + PC.stopX) / 2 + 0.9, 3.0, 0.6));
    P.b2a = project(g(ch.TIP0 + 0.35 - PC.gap, -0.75, 0.6)); P.b2b = project(g(ch.TIP0 + 0.35, -0.75, 0.6)); pin('sliver', g(ch.TIP0 + 0.1, -0.75, 0.6), g(ch.TIP0 + 0.9, -1.9, 0.6));
  }
  const safe = { shot: id };
  if (id === 'cafe_cta') safe.head = project(S.person.head.localToWorld(V(0, 0.11, 0.02))).y;
  return { t, shot, P, safe };
}

window.__renderFrame = async (f) => {
  const { t, shot, P, safe } = applyFrame(f);
  S.R.render(S.scene, S.cam);
  const boxes = drawOverlay(S.octx, S.W, S.H, t, S.choreo.overlay(t, shot.id), P, S.d.timeline, S.icon, S.capCache, shot.id);
  S.octx.getImageData(0, 0, 1, 1);   // flush the overlay's draws before the frame is captured (english-09 fix)
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  return { boxes, safe, shot: shot.id };
};
// The thumbnail is frame 0 itself (the giant slider + the title words) with the Recall pill added.
window.__sheetPoses = () => ['thumbnail'];
window.__renderSheetPose = async () => {
  const { t, shot, P } = applyFrame(0);
  S.R.render(S.scene, S.cam);
  drawOverlay(S.octx, S.W, S.H, t, S.choreo.overlay(t, shot.id), P, S.d.timeline, S.icon, S.capCache, shot.id);
  drawThumbnail(S.octx, S.W, S.H, S.icon);
  S.octx.getImageData(0, 0, 1, 1);
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r())));
};
window.__composite = () => {
  if (!S.comp) { S.comp = document.createElement('canvas'); S.comp.width = S.W; S.comp.height = S.H; S.cctx = S.comp.getContext('2d'); }
  S.cctx.clearRect(0, 0, S.W, S.H);
  S.cctx.drawImage(document.getElementById('gl'), 0, 0); S.cctx.drawImage(document.getElementById('ov'), 0, 0);
  return S.comp.toDataURL('image/png');
};
