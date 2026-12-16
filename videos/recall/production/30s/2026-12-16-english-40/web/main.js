// Entry: the low-poly café + performer from feedback round 01 (E13 legs, hinged at the hip) beside a back-room door with a small door
// closer, and the giant horizontal cut-away of the closer (closer.js) over a giant door and its slide-track arm (english-40). Frame 0 =
// the thumbnail composition (the chosen candidate) + title. Renders any frame deterministically, plus the thumbnail ("sheet" pose = frame 0
// + Recall pill). Frames are written from an explicit composite of the 3D and overlay canvases (english-09 renderer note).
import * as THREE from 'three';
import { buildCafe, buildPerson, flat } from './lowpoly.js';
import { buildCafeDoor, buildCloser, CL, CD } from './closer.js';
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
  S.cam = new THREE.PerspectiveCamera(34, S.W / S.H, 0.005, 160);
  S.icon = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = '/app-assets/icon.png'; });
  S.key = new THREE.DirectionalLight('#FFD3A0', 3.2); S.key.castShadow = true; S.key.shadow.mapSize.set(1536, 1536); S.key.shadow.bias = -0.0006; S.key.shadow.normalBias = 0.02;
  Object.assign(S.key.shadow.camera, { left: -2.2, right: 2.2, top: 2.2, bottom: -2.2, near: 0.5, far: 14 });
  scene.add(S.key, S.key.target);
  S.hemi = new THREE.HemisphereLight('#FFE9CC', '#4A3424', 0.75); scene.add(S.hemi);
  const fill = new THREE.DirectionalLight('#9FB8D8', 0.45); fill.position.set(3, 2, 4); scene.add(fill);
  S.faceLight = new THREE.PointLight('#FFE2BF', 0.9, 1.6, 1.5); S.faceLight.position.set(0.3, 1.75, 0.0); scene.add(S.faceLight);
  S.cafe = buildCafe(scene); S.person = buildPerson(scene);
  { const trou = flat('#3E4A57'), shoe = flat('#2B2722', { roughness: 0.6 }), L = new THREE.Group(); S.person.root.add(L);   // legs + shoes (english-13), hinged at the hip
    const hip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.14, 0.2), trou); hip.position.set(0, 0.93, 0); hip.castShadow = true; L.add(hip);
    S.legs = [-1, 1].map(sx => {
      const pv = new THREE.Group(); pv.position.set(sx * 0.085, 0.93, 0); L.add(pv);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.84, 7), trou); leg.position.set(0, -0.43, 0); leg.castShadow = true; pv.add(leg);
      const sh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.075, 0.22), shoe); sh.position.set(sx * 0.005, -0.89, 0.035); sh.castShadow = true; pv.add(sh);
      return pv;
    }); }
  S.cafe.coffee.visible = true;
  S.door = buildCafeDoor(scene); S.cafe.group.add(S.door.group);
  S.cl = buildCloser(scene, PX);
  S.back = new THREE.DirectionalLight('#FFE8C0', 0); scene.add(S.back, S.back.target);
  S.choreo = makeChoreo(d.timeline);
  S.capCache = {};
  R.compile(scene, S.cam);
  return { ok: true, fontCheck, events: S.choreo.events };
};

const project = v => { const p = v.clone().project(S.cam); return { x: (p.x * 0.5 + 0.5) * 1080, y: (-p.y * 0.5 + 0.5) * 1920 }; };

function applyFrame(f, forceT) {
  const t = forceT != null ? forceT : f / 30, ch = S.choreo, shot = ch.shotAt(t), id = shot.id;
  const candB = S.d.cand === 'B' && id === 'hook_giant';   // candidate B (not used): the café door creeping shut, close
  const set = id.startsWith('cafe') || candB ? 'cafe' : 'giant', P = {};
  // ---------------- giant closer
  const gs = ch.giant(t, id); S.cl.group.visible = set === 'giant'; const cp = S.cl.set(gs);
  // ---------------- café door + performer
  const tB = 2.75, idP = candB ? 'cafe_react' : id, tP = candB ? tB : t;
  const dp = S.door.set(ch.cafeDoor(tP, idP));
  const q = ch.person(tP, idP);
  S.person.apply(q); S.legs.forEach((l, i) => { l.rotation.x = (q.legs || [0, 0])[i]; });
  S.cafe.group.visible = set === 'cafe'; S.person.root.visible = set === 'cafe';
  // ---------------- camera
  let cam = candB ? { pos: V(3.7, 2.05, 1.0), target: V(2.05, 1.72, -1.4), fov: 44 } : ch.camera(t);
  if (S.d.cam && id === 'hook_giant') {   // preview-only camera override: "tx,ty,tz,d,yaw,pitch,fov" (giant units)
    const [tx, ty, tz, dd, yaw, pitch, fov] = S.d.cam.split(',').map(Number), tg = V(...PX).add(V(tx, ty, tz));
    cam = { pos: tg.clone().add(V(dd * Math.sin(yaw) * Math.cos(pitch), dd * Math.sin(pitch), dd * Math.cos(yaw) * Math.cos(pitch))), target: tg, fov };
  }
  S.cam.up.set(0, 1, 0); S.cam.position.copy(cam.pos); S.cam.lookAt(cam.target); S.cam.fov = cam.fov; S.cam.aspect = S.W / S.H; S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  // ---------------- lights
  const focus = set === 'cafe' ? (idP === 'cafe_react' ? V(2.0, 1.2, -1.3) : V(0, 1.0, -0.3)) : cam.target.clone();
  S.key.target.position.copy(focus); S.key.position.copy(focus.clone().add(set === 'giant' ? V(-3.0, 7.5, 5.5) : V(-2.6, 3.4, -1.4)));
  S.key.intensity = set === 'giant' ? 2.2 : 3.2; S.key.color.set(set === 'giant' ? '#FFF3E4' : '#FFD3A0');
  const ext = set === 'giant' ? 8 : 2.6;
  if (S.key.shadow.camera.right !== ext) { Object.assign(S.key.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, far: set === 'giant' ? 40 : 14 }); S.key.shadow.camera.updateProjectionMatrix(); }
  S.scene.fog.near = set === 'giant' ? 60 : 3.2; S.scene.fog.far = set === 'giant' ? 150 : 9;
  S.scene.background = col(set === 'cafe' ? '#2A1E15' : '#141A1F');
  S.hemi.intensity = 0.75; S.faceLight.intensity = set === 'giant' ? 0 : 0.9;
  if (idP === 'cafe_react') S.faceLight.position.set(2.1, 1.75, -0.7); else S.faceLight.position.set(0.3, 1.75, 0.0);
  S.back.intensity = set === 'giant' ? 1.1 : 0; S.back.target.position.copy(focus); S.back.position.copy(focus.clone().add(V(5, 5, -6)));
  // ---------------- overlay anchors
  const pr = v => project(v), WG = S.cl.W;
  const pin = (k, pt, tg) => { P[k] = pr(pt); P[k + 'T'] = pr(tg); };
  if (id === 'giant_parts') {
    pin('spring', cp.spring, WG(2.6, 0, 2.6)); pin('piston', WG(cp.xl + 0.25, 0, CL.zb + 0.1), WG(-2.2, 0, 3.2)); pin('oil', WG(CL.e0 + 0.15, 0, CL.zb - 0.3), WG(-4.6, 0, -3.6));
  }
  if (id === 'giant_open') pin('squeeze', cp.spring, WG(2.4, 0, 2.6));
  if (id === 'giant_sweep') pin('valves', WG((CL.pL + CL.pS) / 2, 0.25, CL.bz1 + 0.2), WG(-3.4, 0, 3.6));
  if (id === 'giant_latch') {
    pin('port', cp.portS, WG(-3.0, 0, 2.6)); pin('second', cp.valveL, WG(-4.4, 0, 3.4)); pin('ease', WG(cp.xl, 0, CL.zb - 0.5), WG(-2.6, 0, -2.4));
  }
  if (id === 'giant_screws') { pin('swing', WG(CL.pS, 0.1, CL.bz1 + 0.3), WG(-3.5, 0.9, 2.6)); pin('last', WG(CL.pL, -0.1, CL.bz1 + 0.3), WG(-4.9, -1.5, 2.6)); }
  if (id === 'cafe_react' && !candB) {   // motion trail of the door's free edge over the last 0.3 s (long = fast, short = creeping)
    P.trail = []; for (let k = 0; k <= 6; k++) { const th = ch.cafeDoor(t - 0.05 * k, id); P.trail.push(pr(V(CD.hinge - CD.w * Math.cos(th), 1.2, CD.z - CD.w * Math.sin(th)))); }
  }
  if (id === 'hook_giant' && !candB) { P.parrow = pr(WG(cp.xl + 1.3, 0.05, CL.zb)); P.parrowB = pr(WG(cp.xl + 0.4, 0.05, CL.zb)); P.portS = pr(cp.portS); }
  const safe = { shot: id, mech: { theta: +(gs.theta * 180 / Math.PI).toFixed(2), xl: +cp.xl.toFixed(4), so: +cp.so.toFixed(3) } };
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
// The thumbnail is frame 0 itself (the giant closer cut-away + the title words) with the Recall pill added.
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
