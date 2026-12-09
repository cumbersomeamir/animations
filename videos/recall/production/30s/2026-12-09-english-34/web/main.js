// Entry: the low-poly café + performer from feedback round 01 (E13 legs) clicking a small lime mechanical pencil, and the giant clutch
// cut-away (pencil.js) (english-29). Frame 0 = the thumbnail composition (the chosen candidate: the glowing graphite point framed by the
// three jaws, end-on, + title). Renders any frame deterministically, plus the thumbnail ("sheet" pose = frame 0 + Recall pill). Frames
// are written from an explicit composite of the 3D and overlay canvases (english-09 renderer note).
import * as THREE from 'three';
import { buildCafe, buildPerson, flat, buildArrow } from './lowpoly.js';
import { buildGiantPump, buildSmallPump, PM } from './pump.js';
import { makeChoreo, PX, ROOT, PUMPP } from './choreo.js';
import { seg } from './anim.js';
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
  S.Gp = buildGiantPump(scene, PX); S.sp = buildSmallPump(scene); S.sp.position.set(...PUMPP);
  S.back = new THREE.DirectionalLight('#FFE8C0', 0); scene.add(S.back, S.back.target);
  S.arrow = buildArrow(scene, '#C7F36B', 0.09); S.arrow.visible = false;
  S.giantLight = new THREE.PointLight('#FFE2B8', 0, 30, 1.0); scene.add(S.giantLight);
  S.choreo = makeChoreo(d.timeline);
  S.capCache = {};
  R.compile(scene, S.cam);
  return { ok: true, fontCheck };
};

const project = v => { const p = v.clone().project(S.cam); return { x: (p.x * 0.5 + 0.5) * 1080, y: (-p.y * 0.5 + 0.5) * 1920 }; };
const GIANT_SHOTS = ['hook_giant', 'giant_air', 'giant_bounce', 'giant_heat', 'giant_fast', 'giant_diesel'];

function applyFrame(f, forceT) {
  const t = forceT != null ? forceT : f / 30, ch = S.choreo, shot = ch.shotAt(t), id = shot.id;
  const set = GIANT_SHOTS.includes(id) ? 'giant' : 'cafe', P = {}, G = V(...PX);
  // ---------------- café: performer + small pump (react shot only)
  const sm = ch.small(t), react = id === 'cafe_react';
  S.sp.userData.set(sm.stroke, sm.heat); S.sp.updateMatrixWorld(true);
  const hR = S.sp.localToWorld(S.sp.userData.handleLocal(sm.stroke, 1)), hL = S.sp.localToWorld(S.sp.userData.handleLocal(sm.stroke, -1));
  const base = S.sp.localToWorld(S.sp.userData.baseLocal());
  const q = ch.person(t, id, { R: hR.clone().lerp(base, sm.touch), L: hL }); S.person.apply(q);
  S.cafe.group.visible = S.person.root.visible = set === 'cafe'; S.sp.visible = react;
  // ---------------- giant pump
  S.Gp.group.visible = set === 'giant';
  const ps = ch.pump(t, id); if (set === 'giant') S.Gp.set(ps);
  // "your push" arrow on the rod (heat shot)
  const ov = ch.overlay(t, id);
  S.arrow.visible = id === 'giant_heat' && ov.pushTag > 0.02;
  if (S.arrow.visible) { const k = ov.pushTag, warm = seg(t, ch.cues.heat5 - 0.3, ch.cues.heat5 + 0.4); S.arrow.position.copy(G.clone().add(V(0.75, ps.yp + 2.6, 0.9))); S.arrow.quaternion.setFromUnitVectors(V(0, 1, 0), V(0, -1, 0)); S.arrow.userData.setLength(1.8 * k * (1 - 0.6 * warm)); S.arrow.userData.mat.color.set(warm > 0.5 ? '#FF9A3C' : '#C7F36B'); }
  // ---------------- camera + lights
  const cam = ch.camera(t);
  S.cam.up.copy(cam.up || V(0, 1, 0)); S.cam.position.copy(cam.pos); S.cam.lookAt(cam.target); S.cam.fov = cam.fov; S.cam.aspect = S.W / S.H; S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  const focus = set === 'cafe' ? V(0, 1.0, -0.3) : G.clone().add(V(0, 3, 0));
  S.key.target.position.copy(focus); S.key.position.copy(focus.clone().add(set === 'giant' ? V(4.0, 6.5, 6.5) : V(-2.6, 3.4, -1.4)));
  S.key.intensity = set === 'giant' ? 2.0 : 3.2;
  const ext = set === 'giant' ? 9 : 2.2;
  if (S.key.shadow.camera.right !== ext) { Object.assign(S.key.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: set === 'giant' ? 40 : 14 }); S.key.shadow.camera.updateProjectionMatrix(); }
  S.scene.fog.near = set === 'giant' ? 30 : 3.2; S.scene.fog.far = set === 'giant' ? 90 : 9;
  S.scene.background = col(set === 'cafe' ? '#2A1E15' : '#141A1F');
  S.hemi.intensity = set === 'giant' ? 0.6 : 0.75;
  S.giantLight.intensity = set === 'giant' ? 1.2 + 6 * (ps.flame || 0) : 0; S.giantLight.position.copy(G.clone().add(ps.flame ? V(0, 1.2, 2.5) : V(2, 4, 6)));
  S.giantLight.color.set(ps.flame ? '#FFB060' : '#FFE2B8');
  S.faceLight.intensity = set === 'giant' ? 0 : 0.9; S.faceLight.position.set(0.3, 1.75, 0.0);
  S.back.intensity = set === 'giant' ? 1.6 : 0; S.back.target.position.copy(G); S.back.position.copy(G.clone().add(V(-5, 6, -6)));
  // ---------------- overlay anchors
  const pin = (k, pt, tg) => { P[k] = project(pt); P[k + 'T'] = project(tg); };
  const g = (x, y, z) => G.clone().add(V(x, y, z));
  if (id === 'giant_air') pin('mol', g(-0.6, 3.2, 0.8), g(-1.9, 4.6, 0.8));
  if (id === 'giant_bounce' && ps.feat) pin('fast', g(...ps.feat.p), g(ps.feat.p[0] + 1.6, ps.feat.p[1] + 0.9, 0.8));
  if (id === 'giant_heat') { pin('push', g(0.75, ps.yp + 2.0, 0.9), g(1.9, ps.yp + 2.6, 0.9)); pin('heat', g(-0.4, ps.yp * 0.4, 0.8), g(-1.9, ps.yp * 0.4 + 0.6, 0.8)); }
  if (id === 'giant_fast') pin('wall', g(-0.5, 1.0, 0.8), g(-1.7, 2.6, 0.8));
  if (id === 'giant_diesel') { pin('diesel', g(PM.Ro, 4.5, 0), g(1.7, 6.2, 0)); pin('fuel', g(0.3, 0.9, 0.8), g(1.6, -0.3, 0.8)); pin('spark', g(-0.9, -0.3, 0.6), g(-1.4, -1.4, 0.6)); }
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
