// Entry: the low-poly café + performer from feedback round 01 (E13 legs) clicking a small lime pen (english-26), plus the giant click-pen
// cut-away (pen.js: ridged cam sleeve with ledges and long channels, lime cam with lugs, push button with slanted teeth, ink tube,
// return spring, the traced path). Frame 0 = the thumbnail composition (the giant mechanism + title). Renders any frame
// deterministically, plus the thumbnail ("sheet" pose = frame 0 + Recall pill). Frames are written from an explicit composite of the
// 3D and overlay canvases (english-09 renderer note).
import * as THREE from 'three';
import { buildCafe, buildPerson, flat, buildArrow } from './lowpoly.js';
import { buildGiantPen, buildSmallPen, PN } from './pen.js';
import { makeChoreo, ROOT, PEN } from './choreo.js';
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
  S.pen = buildSmallPen(scene);
  S.Gp = buildGiantPen(scene, PEN);
  S.arrow = buildArrow(scene, '#C7F36B', 0.07); S.arrow.visible = false;
  S.giantLight = new THREE.PointLight('#FFE2B8', 0, 30, 1.0); scene.add(S.giantLight);
  S.choreo = makeChoreo(d.timeline);
  S.Gp.setTrailPath(S.choreo.trailPoly());
  S.capCache = {};
  R.compile(scene, S.cam);
  return { ok: true, fontCheck };
};

const project = v => { const p = v.clone().project(S.cam); return { x: (p.x * 0.5 + 0.5) * 1080, y: (-p.y * 0.5 + 0.5) * 1920 }; };
const GIANT_SHOTS = ['hook_giant', 'giant_spring', 'giant_press', 'giant_turn', 'giant_ledge', 'tip_out', 'giant_channel', 'giant_retract', 'path_trail'];

function applyFrame(f, forceT) {
  const t = forceT != null ? forceT : f / 30, ch = S.choreo, shot = ch.shotAt(t), id = shot.id;
  const set = GIANT_SHOTS.includes(id) ? 'giant' : 'cafe';
  const P = {}, G = V(...PEN);
  // ---------------- café: performer holding the small lime pen
  const pp = ch.penPos(t), q = ch.person(t, pp); q.pos = ROOT; S.person.apply(q);
  const sp = ch.smallPen(t); S.pen.position.copy(pp); S.pen.rotation.set(0.12, 0, -0.18); S.pen.userData.set(sp.out, sp.press);
  S.cafe.group.visible = S.person.root.visible = S.pen.visible = set === 'cafe';
  // ---------------- giant pen
  S.Gp.group.visible = set === 'giant';
  const gs = ch.giant(t), fx = ch.fx(t, id);
  if (set === 'giant') S.Gp.set({ a: gs.A, y: gs.y, btn: gs.btn, ghost: fx.ghost, glowCam: fx.glowCam, glowSpring: fx.glowSpring, trail: fx.trail });
  S.arrow.visible = set === 'giant' && fx.arrowUp > 0.01;
  if (S.arrow.visible) {
    const base = id === 'giant_spring' ? V(1.75, -2.6, 0.4) : V(2.0, -2.2, 0.4);
    S.arrow.position.copy(G.clone().add(base)); S.arrow.userData.setLength(1.6 * fx.arrowUp); S.arrow.userData.mat.opacity = 1;
  }
  // ---------------- camera + lights
  const cam = ch.camera(t);
  S.cam.up.set(0, 1, 0); S.cam.position.copy(cam.pos); S.cam.lookAt(cam.target); S.cam.fov = cam.fov; S.cam.aspect = S.W / S.H; S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  const focus = set === 'cafe' ? V(0, 1.0, -0.3) : V(G.x, cam.target.y, G.z);
  S.key.target.position.copy(focus); S.key.position.copy(focus.clone().add(set === 'cafe' ? V(-2.6, 3.4, -1.4) : V(-3.5, 6.0, 7.0)));
  S.key.intensity = set === 'cafe' ? 3.2 : 2.3;
  const ext = set === 'cafe' ? 2.2 : 7;
  if (S.key.shadow.camera.right !== ext) { Object.assign(S.key.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: set === 'cafe' ? 14 : 40 }); S.key.shadow.camera.updateProjectionMatrix(); }
  S.scene.fog.near = set === 'cafe' ? 3.2 : 30; S.scene.fog.far = set === 'cafe' ? 9 : 90;
  S.scene.background = col(set === 'cafe' ? '#2A1E15' : '#141A1F');
  S.hemi.intensity = set === 'cafe' ? 0.75 : 0.65;
  S.giantLight.intensity = set === 'cafe' ? 0 : 1.5; S.giantLight.position.copy(focus.clone().add(V(2.5, 1.5, 5.5)));
  S.faceLight.intensity = set === 'cafe' ? 0.9 : 0;
  // ---------------- overlay anchors
  const pin = (k, pt, tg) => { P[k] = project(pt); P[k + 'T'] = project(tg); };
  const g = (x, y, z) => G.clone().add(V(x, y, z)), cyl = (r, a, y) => g(r * Math.sin(a), y, r * Math.cos(a));
  const hero = gs.A - PN.p;
  if (id === 'giant_spring') pin('spring', g(0.3, (PN.shoulderY + gs.y + PN.collarAt) / 2, 0.32), g(-1.7, -0.9, 0.5));
  if (id === 'giant_press') { pin('cam', cyl(0.97, hero, gs.y - 0.22), g(1.5, 2.2, 0.6)); pin('ridge', cyl(1.0, -0.42, 0.55), g(-1.6, -0.4, 0.6)); }
  if (id === 'giant_turn') pin('teeth', cyl(0.8, hero + 0.05, gs.btn - 0.12), cyl(1.2, -1.0, gs.btn + 0.3));
  if (id === 'giant_ledge') pin('ledge', cyl(1.0, 0, PN.yLedge + 0.04), cyl(1.25, 0.35, 1.75));
  if (id === 'giant_channel') pin('channel', cyl(1.0, PN.p, 1.35), g(1.7, 2.3, 0.6));
  if (id === 'path_trail') { pin('ledge2', cyl(1.04, 0, PN.yLedge - 0.18), g(-1.0, 2.0, 1.0)); pin('channel2', cyl(1.04, PN.p, PN.yLong - 0.18), g(1.5, 2.6, 0.8)); }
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
