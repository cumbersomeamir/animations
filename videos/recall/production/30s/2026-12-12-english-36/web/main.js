// Entry: the low-poly café + performer from feedback round 01 (E13 legs) at a counter hand sink with a chrome trap under it, and the giant
// drain-trap cut-away (trap.js) (english-36). Frame 0 = the thumbnail composition (the chosen candidate) + title. Renders any frame
// deterministically, plus the thumbnail ("sheet" pose = frame 0 + Recall pill). Frames are written from an explicit composite of the 3D and
// overlay canvases (english-09 renderer note).
import * as THREE from 'three';
import { buildCafe, buildPerson, buildPuffs, flat } from './lowpoly.js';
import { buildGiantTrap, buildCafeSink, TR, CS, UPATH, sRight } from './trap.js';
import { makeChoreo, PX } from './choreo.js';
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
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.localClippingEnabled = true; S.R = R;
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
  S.sink = buildCafeSink(scene); S.cafe.group.add(S.sink.group);
  S.Gt = buildGiantTrap(scene, PX);
  S.gasM = buildPuffs(scene, 46, '#9A62CF', 0.85); S.wispM = buildPuffs(scene, 14, '#F2FAFF', 0.55);
  S.back = new THREE.DirectionalLight('#FFE8C0', 0); scene.add(S.back, S.back.target);
  S.choreo = makeChoreo(d.timeline);
  S.capCache = {};
  R.compile(scene, S.cam);
  return { ok: true, fontCheck, events: S.choreo.events };
};

const project = v => { const p = v.clone().project(S.cam); return { x: (p.x * 0.5 + 0.5) * 1080, y: (-p.y * 0.5 + 0.5) * 1920 }; };
const GIANT_SHOTS = ['hook_giant', 'giant_pour', 'giant_gas', 'giant_seal', 'giant_dry', 'giant_refill'];
const M = new THREE.Matrix4(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0), SC = new THREE.Vector3();

function applyFrame(f, forceT) {
  const t = forceT != null ? forceT : f / 30, ch = S.choreo, shot = ch.shotAt(t), id = shot.id;
  const set = GIANT_SHOTS.includes(id) ? 'giant' : 'cafe', P = {}, G = V(...PX), g = (x, y, z = 0) => G.clone().add(V(x, y, z));
  // ---------------- café: performer + sink
  const react = id === 'cafe_react' || id === 'cafe_trap';
  S.person.apply(ch.person(t, id)); S.sink.set(react ? ch.sink(t) : { flow: 0, lever: 0 });
  S.cafe.group.visible = S.person.root.visible = set === 'cafe';
  // ---------------- camera first (puffs face it)
  const cam = ch.camera(t);
  S.cam.up.set(0, 1, 0); S.cam.position.copy(cam.pos); S.cam.lookAt(cam.target); S.cam.fov = cam.fov; S.cam.aspect = S.W / S.H; S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  // ---------------- giant cut-away: water, gas, evaporation wisps
  S.Gt.group.visible = S.gasM.visible = S.wispM.visible = set === 'giant';
  const w = ch.water(t); if (set === 'giant') S.Gt.set(w);
  if (set === 'giant') {
    ch.gas(t).forEach((p, i) => { if (!p || p.a < 0.02) { S.gasM.setMatrixAt(i, ZERO); return; } const k = p.size * Math.min(1, 0.35 + 0.65 * p.a); M.compose(g(p.x, p.y, p.z), S.cam.quaternion, SC.set(k, k, k)); S.gasM.setMatrixAt(i, M); });
    S.gasM.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 14; i++) {
      const side = i % 2 ? 1 : -1, h = side < 0 ? w.hL : w.hR, ph = ((t * 0.9 + i * 0.137) % 1), a = w.wisps * Math.sin(Math.PI * ph);
      if (a < 0.02 || h < TR.dip) { S.wispM.setMatrixAt(i, ZERO); continue; }
      const k = 0.24 + 0.14 * ph; M.compose(g(side + 0.25 * Math.sin(i * 2.3), h + 0.1 + 1.1 * ph, -0.2), S.cam.quaternion, SC.set(k * a, k * a, k * a)); S.wispM.setMatrixAt(i, M);
    }
    S.wispM.instanceMatrix.needsUpdate = true;
  }
  // ---------------- lights
  const focus = set === 'cafe' ? V(0, 1.0, -0.3) : cam.target.clone().setY(G.y + 1.6);
  S.key.target.position.copy(focus); S.key.position.copy(focus.clone().add(set === 'giant' ? V(3.0, 7.5, 6.0) : V(-2.6, 3.4, -1.4)));
  S.key.intensity = set === 'giant' ? 2.2 : 3.2; S.key.color.set(set === 'giant' ? '#FFF3E4' : '#FFD3A0');
  const ext = set === 'giant' ? 8 : 2.2;
  if (S.key.shadow.camera.right !== ext) { Object.assign(S.key.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: set === 'giant' ? 30 : 14 }); S.key.shadow.camera.updateProjectionMatrix(); }
  S.scene.fog.near = set === 'giant' ? 30 : 3.2; S.scene.fog.far = set === 'giant' ? 90 : 9;
  S.scene.background = col(set === 'cafe' ? '#2A1E15' : '#141A1F');
  S.hemi.intensity = set === 'giant' ? 0.65 : 0.75;
  S.faceLight.intensity = set === 'giant' ? 0 : 0.9;
  S.sink.light.intensity = react ? 1.6 * Math.min(1, Math.max(0, (t - (ch.cues.secret2 - 0.5)) / 0.5)) : 0;
  S.back.intensity = set === 'giant' ? 1.4 : 0; S.back.target.position.copy(focus); S.back.position.copy(focus.clone().add(V(-5, 6, -6)));
  // ---------------- overlay anchors
  const pin = (k, pt, tg) => { P[k] = project(pt); P[k + 'T'] = project(tg); };
  if (id === 'cafe_trap') pin('cbend', V(CS.x + 0.055, 0.5, CS.z + 0.02), V(CS.x - 0.22, 0.34, CS.z + 0.25));
  if (id === 'giant_pour') {
    const sMid = (w.sb + sRight(Math.max(TR.yB, w.hR))) / 2, q = UPATH.at(Math.min(sMid, sRight(w.hR) - 0.3)).p;
    pin('old', g(q[0], q[1], 0), g(q[0] - 2.2, q[1] - 1.4)); pin('full', g(0, -0.05), g(-1.8, -1.3));
  }
  if (id === 'giant_gas') { pin('gas', g(TR.xS - 0.05, 0.3, -0.2), g(TR.xS - 1.4, -1.0)); pin('block', g(TR.xR, TR.weir + 0.05), g(-0.3, 3.0)); }
  if (id === 'giant_seal') {
    pin('seal', g(0, -0.08), g(-1.6, -1.25));
    P.wA = project(g(-1.75, TR.weir)); P.wB = project(g(1.75, TR.weir)); P.dA = project(g(-1.75, TR.dip)); P.dB = project(g(1.75, TR.dip));
  }
  if (id === 'giant_dry') { pin('unused', g(0, 2.6), g(0.6, 2.9)); pin('smell', g(-1.0, 3.75, -0.2), g(0.9, 4.9)); }
  if (id === 'giant_refill') pin('again', g(0, -0.05), g(1.5, -1.25));
  const safe = { shot: id };
  if (set === 'cafe') safe.head = project(S.person.head.localToWorld(V(0, 0.11, 0.02))).y;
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
// The thumbnail is frame 0 itself (the giant cut-away + the title words) with the Recall pill added.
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
