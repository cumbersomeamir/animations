// Entry: the low-poly café + performer from feedback round 01 (E13 legs), a restroom where the performer flushes a small low-level
// cistern (lid off), and the giant float-valve cistern cut-away (cistern.js) (english-27). Frame 0 = the thumbnail composition (the
// giant cut-away with the stream still running + title). Renders any frame deterministically, plus the thumbnail ("sheet" pose =
// frame 0 + Recall pill). Frames are written from an explicit composite of the 3D and overlay canvases (english-09 renderer note).
import * as THREE from 'three';
import { buildCafe, buildPerson, flat, buildArrow } from './lowpoly.js';
import { buildCistern, buildRestroom, CS, shutLevel } from './cistern.js';
import { makeChoreo, TANK, RR, SMALL, LEVER_AT, BEND } from './choreo.js';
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
  S.Ct = buildCistern(scene, TANK, { scale: 1, cut: true });
  S.rest = buildRestroom(scene, RR); S.small = buildCistern(scene, SMALL, { scale: 0.1, cut: false });
  S.rest.leverG.position.set(LEVER_AT[0] - RR[0], LEVER_AT[1] - RR[1], LEVER_AT[2] - RR[2]);
  S.arrows = { lift: buildArrow(scene, '#C7F36B', 0.06), push: buildArrow(scene, '#C7F36B', 0.08), press: buildArrow(scene, '#4FC3F7', 0.08) };
  for (const a of Object.values(S.arrows)) a.visible = false;
  S.giantLight = new THREE.PointLight('#FFE2B8', 0, 30, 1.0); scene.add(S.giantLight);
  S.choreo = makeChoreo(d.timeline);
  S.capCache = {};
  R.compile(scene, S.cam);
  return { ok: true, fontCheck };
};

const project = v => { const p = v.clone().project(S.cam); return { x: (p.x * 0.5 + 0.5) * 1080, y: (-p.y * 0.5 + 0.5) * 1920 }; };
const GIANT_SHOTS = ['hook_giant', 'giant_float', 'giant_arm', 'valve_cut', 'valve_seal', 'leverage', 'flush_drop', 'adjust'];

function applyFrame(f, forceT) {
  const t = forceT != null ? forceT : f / 30, ch = S.choreo, shot = ch.shotAt(t), id = shot.id;
  const set = GIANT_SHOTS.includes(id) ? 'giant' : id === 'flush_react' ? 'rest' : 'cafe';
  const P = {}, G = V(...TANK);
  // ---------------- performer (café or restroom)
  const q = ch.person(t, id); S.person.apply(q);
  S.cafe.group.visible = set === 'cafe'; S.person.root.visible = set !== 'giant';
  S.rest.group.visible = S.small.group.visible = set === 'rest';
  S.rest.leverG.rotation.z = 0.6 * ch.leverPull(t);
  // ---------------- cisterns
  S.Ct.group.visible = set === 'giant';
  const ts = ch.tank(t, id);
  if (set === 'giant') S.Ct.set(ts);
  if (set === 'rest') S.small.set(ts);
  const fx = ch.fx(t, id), Cp = S.Ct.P;
  const arrow = (a, len, at, dir) => { a.visible = set === 'giant' && len > 0.02; if (!a.visible) return; a.position.copy(G.clone().add(at)); a.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); a.userData.setLength(len); };
  if (set === 'giant') {
    arrow(S.arrows.lift, fx.lift, V(Cp.float.x, Cp.float.y + CS.floatR + 0.08, CS.leverZ), V(0, 1, 0));
    arrow(S.arrows.push, fx.push, V(CS.seatX - 0.3 - fx.push, CS.valveY + 0.34, 0.45), V(1, 0, 0));       // lever pushes the washer shut
    arrow(S.arrows.press, fx.press, V(CS.seatX + 0.3 + fx.press, CS.valveY - 0.3, 0.45), V(-1, 0, 0));   // supply pressure pushes it open
  } else for (const a of Object.values(S.arrows)) a.visible = false;
  // ---------------- camera + lights
  const cam = ch.camera(t);
  S.cam.up.set(0, 1, 0); S.cam.position.copy(cam.pos); S.cam.lookAt(cam.target); S.cam.fov = cam.fov; S.cam.aspect = S.W / S.H; S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  const focus = set === 'cafe' ? V(0, 1.0, -0.3) : set === 'rest' ? V(RR[0] + 0.05, 1.0, -0.1) : V(G.x, cam.target.y, G.z);
  S.key.target.position.copy(focus); S.key.position.copy(focus.clone().add(set === 'giant' ? V(-3.5, 6.0, 7.0) : V(-2.6, 3.4, set === 'rest' ? 2.2 : -1.4)));
  S.key.intensity = set === 'giant' ? 2.3 : set === 'rest' ? 2.6 : 3.2;
  const ext = set === 'giant' ? 7 : 2.2;
  if (S.key.shadow.camera.right !== ext) { Object.assign(S.key.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: set === 'giant' ? 40 : 14 }); S.key.shadow.camera.updateProjectionMatrix(); }
  S.scene.fog.near = set === 'giant' ? 30 : 3.2; S.scene.fog.far = set === 'giant' ? 90 : 9;
  S.scene.background = col(set === 'cafe' ? '#2A1E15' : set === 'rest' ? '#3B4440' : '#141A1F');
  S.hemi.intensity = set === 'giant' ? 0.7 : set === 'rest' ? 0.85 : 0.75;
  S.giantLight.intensity = set === 'giant' ? 1.5 : 0; S.giantLight.position.copy(focus.clone().add(V(2.5, 1.5, 5.5)));
  S.faceLight.intensity = set === 'giant' ? 0 : 0.9;
  S.faceLight.position.copy(V(...q.pos).add(V(0.25, 1.75, 0.55)));
  // ---------------- overlay anchors
  const pin = (k, pt, tg) => { P[k] = project(pt); P[k + 'T'] = project(tg); };
  const g = (x, y, z) => G.clone().add(V(x, y, z)), L = shutLevel(BEND);
  if (id === 'flush_react') pin('line', V(SMALL[0] + 0.1, SMALL[1] + 0.1 * shutLevel(0), SMALL[2] - 0.08), V(SMALL[0] + 0.14, SMALL[1] + 0.5, SMALL[2]));
  if (id === 'giant_float') pin('hollow', G.clone().add(Cp.float), G.clone().add(Cp.float).add(V(-0.3, 1.0, 0.4)));
  if (id === 'giant_arm') { pin('arm', G.clone().add(Cp.joint), G.clone().add(Cp.joint).add(V(0.2, 0.75, 0))); pin('hinge', g(CS.pivot[0], CS.pivot[1], CS.leverZ), g(CS.pivot[0] - 0.1, CS.pivot[1] + 0.7, CS.leverZ)); }
  if (id === 'valve_cut') { pin('plunger', g(Cp.tip.x, CS.valveY, 0.2), g(Cp.tip.x - 0.15, CS.valveY - 0.55, 0.3)); pin('washer', g(Cp.tip.x + 0.2, CS.valveY, 0.2), g(Cp.tip.x + 0.4, CS.valveY + 0.5, 0.3)); }
  if (id === 'valve_seal') pin('inlet', g(CS.seatX + 0.05, CS.valveY, 0.1), g(CS.seatX + 0.45, CS.valveY + 0.5, 0.3));
  if (id === 'leverage') { pin('lift', G.clone().add(Cp.float).add(V(0, 1.1, 0)), G.clone().add(Cp.float).add(V(0, 1.3, 0))); pin('push', g(CS.seatX - 1.0, CS.valveY + 0.34, 0.45), g(CS.seatX - 0.85, CS.valveY + 0.78, 0.45)); pin('press', g(CS.seatX + 0.8, CS.valveY - 0.3, 0.45), g(CS.seatX + 0.9, CS.valveY - 0.72, 0.45)); }
  if (id === 'adjust') pin('lower', g(1.2, L, -0.8), g(1.3, L - 0.45, 0.3));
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
