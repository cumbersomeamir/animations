// english-34 props: the giant bike-pump barrel cut-away (axis along y; the front half of the barrel is cut away so the air shows): the barrel
// (lime cut edges, dark inner wall split into heat bands), the base with the outlet, the piston with its cup seal, rod and T-handle, the air
// as molecules (instanced dots coloured by speed: cool blue → orange → hot yellow), a warm tint inside, one featured molecule with a trail
// and a speed arrow, a fuel injector + spray + flame for the diesel shot; and the small lime hand pump (with a tyre) used in the café.
//
// The molecules are a small deterministic simulation (simulate()): diffuse, energy-keeping bounces off the walls and floor (optionally
// trading energy with a cooler wall), and elastic bounces off the moving piston (v' = 2·v_piston − v), which is where compression adds
// speed. Each giant shot runs its own simulation at load from a fixed seed, so every frame is a pure function of t.
// Mechanism: see web/choreo.js and docs/SOURCES.md. Sizes, molecule count and speeds are illustrative (real air: ~10^22 molecules).
import * as THREE from 'three';
import { PAL, flat } from './lowpoly.js';
import { rng } from './anim.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };

export const PM = { Rb: 1.3, Ro: 1.45, yTop: 7.6, pistonH: 0.42, rodR: 0.13, N: 72, mr: 0.075, s0: 3.2 };

/** speed ratio → colour (cool blue → orange → hot yellow-white) */
const C0 = new THREE.Color('#7FC8F0'), C1 = new THREE.Color('#F59A3C'), C2 = new THREE.Color('#FFE48A');
export function heatColor(r, out = new THREE.Color()) {
  const u = Math.max(0, Math.min(1, (r - 1.02) / 0.3)), w = Math.max(0, Math.min(1, (r - 1.4) / 0.45));
  return out.copy(C0).lerp(C1, u).lerp(C2, w);
}

/** run the molecule simulation for one shot. cfg: { t0, t1, pre, yp(t), seed, s0, cool, wallS } → { at(t) → {pos, spd, mean} } */
export function simulate(cfg) {
  const { N, Rb, mr } = PM, R = rng(cfg.seed || 1), s0 = cfg.s0 || PM.s0, dt = 1 / 600, fps = 30;
  const rr = Rb - mr - 0.02, y0 = mr + 0.02;
  const p = new Float32Array(N * 3), v = new Float32Array(N * 3);
  const tStart = cfg.t0 - (cfg.pre || 0), ypS = cfg.yp(tStart);
  const randDir = () => { let x, y, z, d; do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; d = x * x + y * y + z * z; } while (d > 1 || d < 1e-3); d = Math.sqrt(d); return [x / d, y / d, z / d]; };
  for (let i = 0; i < N; i++) {
    let x, z; do { x = (R() * 2 - 1) * rr; z = (R() * 2 - 1) * rr; } while (x * x + z * z > rr * rr);
    p[3 * i] = x; p[3 * i + 1] = y0 + R() * (ypS - mr - 0.02 - y0); p[3 * i + 2] = z;
    const d = randDir(), s = s0 * (0.88 + 0.24 * R());
    v[3 * i] = d[0] * s; v[3 * i + 1] = d[1] * s; v[3 * i + 2] = d[2] * s;
  }
  const frames = [], nF = Math.round((cfg.t1 - cfg.t0) * fps) + 2;
  let t = tStart, nextF = cfg.t0, step = 0;
  const cool = cfg.cool || 0, wallS = (cfg.wallS || 1) * s0;
  const bounceDiffuse = (i, nx, ny, nz) => {   // new random direction into the hemisphere around the inward normal; speed kept (or cooled)
    let s = Math.hypot(v[3 * i], v[3 * i + 1], v[3 * i + 2]);
    if (cool > 0) s += cool * (wallS - s);
    let d = randDir(); const dot = d[0] * nx + d[1] * ny + d[2] * nz;
    if (dot < 0) d = [d[0] - 2 * dot * nx, d[1] - 2 * dot * ny, d[2] - 2 * dot * nz];
    v[3 * i] = d[0] * s; v[3 * i + 1] = d[1] * s; v[3 * i + 2] = d[2] * s;
  };
  while (frames.length < nF) {
    if (t >= nextF - 1e-9) {
      const spd = new Float32Array(N); let m = 0;
      for (let i = 0; i < N; i++) { spd[i] = Math.hypot(v[3 * i], v[3 * i + 1], v[3 * i + 2]) / s0; m += spd[i] * spd[i]; }
      frames.push({ pos: p.slice(), spd, mean: Math.sqrt(m / N) });   // mean = rms speed ratio (temperature ∝ mean²)
      nextF += 1 / fps;
    }
    const yp = cfg.yp(t), yp2 = cfg.yp(t + dt), vp = (yp2 - yp) / dt, top = yp2 - mr - 0.02;
    for (let i = 0; i < N; i++) {
      const k = 3 * i;
      p[k] += v[k] * dt; p[k + 1] += v[k + 1] * dt; p[k + 2] += v[k + 2] * dt;
      const r = Math.hypot(p[k], p[k + 2]);
      if (r > rr) { const nx = -p[k] / r, nz = -p[k + 2] / r; p[k] = -nx * rr; p[k + 2] = -nz * rr; bounceDiffuse(i, nx, 0, nz); }
      if (p[k + 1] < y0) { p[k + 1] = y0; bounceDiffuse(i, 0, 1, 0); }
      if (p[k + 1] > top) { p[k + 1] = top; if (v[k + 1] > vp) v[k + 1] = 2 * vp - v[k + 1]; }   // elastic bounce off the moving piston
    }
    if (++step % 10 === 0) {   // stand-in for molecule–molecule collisions: speeds relax toward the rms, total energy kept
      let E = 0; const sp = new Float32Array(N);
      for (let i = 0; i < N; i++) { sp[i] = Math.hypot(v[3 * i], v[3 * i + 1], v[3 * i + 2]); E += sp[i] * sp[i]; }
      const rms = Math.sqrt(E / N); let E2 = 0; const ns = new Float32Array(N);
      for (let i = 0; i < N; i++) { ns[i] = sp[i] + 0.12 * (rms - sp[i]); E2 += ns[i] * ns[i]; }
      const k = Math.sqrt(E / E2);
      for (let i = 0; i < N; i++) { const f = (ns[i] * k) / Math.max(1e-6, sp[i]); v[3 * i] *= f; v[3 * i + 1] *= f; v[3 * i + 2] *= f; }
    }
    t += dt;
  }
  return { at(tt) { const f = Math.max(0, Math.min(frames.length - 1, Math.round((tt - cfg.t0) * fps))); return frames[f]; } };
}

export function buildGiantPump(scene, origin) {
  const G = new THREE.Group(); G.position.set(...origin); scene.add(G);
  const { Rb, Ro, yTop } = PM;
  const lime = flat(PAL.lime), dark = flat('#262C33', { side: THREE.DoubleSide }), ink = flat(PAL.ink);
  const steel = flat('#B9C0C6', { metalness: 0.55, roughness: 0.35 }), rubber = flat('#2B2622', { roughness: 0.9 });
  // barrel: back half (open side faces +z), as heat bands so the wall can warm from the bottom up
  const bands = [], nB = 8;
  for (let b = 0; b < nB; b++) {
    const h = yTop / nB, m = flat('#2E363E', { side: THREE.DoubleSide, emissive: '#FF7A2A', emissiveIntensity: 0 });
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(Rb, Rb, h, 40, 1, true, Math.PI / 2, Math.PI), m); inner.position.y = h * (b + 0.5); G.add(shadow(inner, false, true));
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(Ro, Ro, h, 40, 1, true, Math.PI / 2, Math.PI), m); outer.position.y = h * (b + 0.5); G.add(outer);
    bands.push(m);
  }
  for (const sx of [-1, 1]) {   // lime cut edges
    const e = shadow(new THREE.Mesh(new THREE.BoxGeometry(Ro - Rb, yTop, 0.03), lime), true, false); e.position.set(sx * (Rb + Ro) / 2, yTop / 2, 0.0); G.add(e);
  }
  const cap = shadow(new THREE.Mesh(new THREE.CylinderGeometry(Ro + 0.05, Ro + 0.05, 0.25, 40, 1, false, Math.PI / 2, Math.PI), lime)); cap.position.y = yTop + 0.12; G.add(cap);
  // base: block with the outlet channel to +x and a hose stub
  const base = shadow(new THREE.Mesh(new THREE.CylinderGeometry(Ro + 0.25, Ro + 0.45, 0.7, 40, 1, false, Math.PI / 2, Math.PI), ink)); base.position.y = -0.35; G.add(base);
  const baseCut = new THREE.Mesh(new THREE.BoxGeometry(2 * (Ro + 0.35), 0.7, 0.02), flat('#3A4048')); baseCut.position.set(0, -0.35, 0.0); G.add(baseCut);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(Ro + 0.6, 0.16, 0.025), flat('#11151A')); ch.position.set((Ro + 0.6) / 2, -0.18, 0.012); G.add(ch);
  const hose = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.2, 16), rubber)); hose.rotation.z = Math.PI / 2; hose.position.set(Ro + 0.9, -0.18, -0.2); G.add(hose);
  const floor = shadow(new THREE.Mesh(new THREE.CylinderGeometry(Rb, Rb, 0.02, 40), flat('#1C2228'))); floor.position.y = 0.0; G.add(floor);
  // piston (whole) + cup seal + rod + T-handle
  const piston = new THREE.Group(); G.add(piston);
  const pd = shadow(new THREE.Mesh(new THREE.CylinderGeometry(Rb - 0.06, Rb - 0.06, PM.pistonH * 0.6, 40), steel)); pd.position.y = PM.pistonH * 0.7; piston.add(pd);
  const seal = shadow(new THREE.Mesh(new THREE.CylinderGeometry(Rb - 0.01, Rb - 0.12, PM.pistonH * 0.4, 40), rubber)); seal.position.y = PM.pistonH * 0.2; piston.add(seal);
  const faceM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0 });
  const face = new THREE.Mesh(new THREE.CircleGeometry(Rb - 0.12, 40), faceM); face.rotation.x = Math.PI / 2; face.position.y = -0.005; piston.add(face);
  const rod = shadow(new THREE.Mesh(new THREE.CylinderGeometry(PM.rodR, PM.rodR, 12, 16), steel)); rod.position.y = PM.pistonH + 6; piston.add(rod);
  const handle = new THREE.Group(); handle.position.y = PM.pistonH + 12; piston.add(handle);
  const hb = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.6, 16), lime)); hb.rotation.z = Math.PI / 2; handle.add(hb);
  // molecules
  const molM = new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 1 });
  const mols = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(PM.mr, 1), molM, PM.N); mols.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(PM.N * 3), 3); G.add(mols);
  const tintM = new THREE.MeshBasicMaterial({ color: '#FF8A3A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const tint = new THREE.Mesh(new THREE.CylinderGeometry(Rb - 0.02, Rb - 0.02, 1, 40, 1, true, Math.PI / 2, Math.PI), tintM); G.add(tint);
  // featured molecule + trail + speed arrow
  const featM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false });
  const feat = new THREE.Mesh(new THREE.IcosahedronGeometry(PM.mr * 1.9, 1), featM); G.add(feat);
  const trailN = 40, trailM = new THREE.MeshBasicMaterial({ color: PAL.lime, toneMapped: false, transparent: true, opacity: 0.55 });
  const trail = new THREE.Mesh(new THREE.BufferGeometry(), trailM); G.add(trail);
  const arrM = new THREE.MeshBasicMaterial({ color: '#FFE48A', toneMapped: false });
  const arr = new THREE.Group(); G.add(arr);
  const ash = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 10), arrM); ash.position.y = 0.5; arr.add(ash);
  const ahd = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 14), arrM); arr.add(ahd);
  // diesel: injector nozzle in the base, fuel spray cone, flame
  const inj = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.5, 12), steel)); inj.position.y = 0.15; G.add(inj);
  const sprayM = new THREE.MeshBasicMaterial({ color: '#E8C25A', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const spray = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.1, 24, 1, true), sprayM); spray.rotation.x = Math.PI; spray.position.y = 0.95; G.add(spray);
  const flameM = new THREE.MeshBasicMaterial({ color: '#FFB347', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  const flame = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), flameM); flame.position.y = 0.8; G.add(flame);
  const flameCore = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), new THREE.MeshBasicMaterial({ color: '#FFF3B0', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); flameCore.position.y = 0.8; G.add(flameCore);

  const m4 = new THREE.Matrix4(), cc = new THREE.Color(), P = {};
  function set(st) {
    const yp = st.yp ?? 5.5;
    piston.position.y = yp; handle.visible = st.handle !== false; faceM.opacity = st.pistonGlow || 0;
    const fr = st.mol, dim = st.dim || 0;
    mols.visible = !!fr;
    if (fr) {
      for (let i = 0; i < PM.N; i++) {
        m4.makeTranslation(fr.pos[3 * i], fr.pos[3 * i + 1], fr.pos[3 * i + 2]); mols.setMatrixAt(i, m4);
        heatColor(fr.spd[i] * (st.colorGain || 1), cc); if (dim) cc.lerp(new THREE.Color('#3A4650'), dim);
        mols.setColorAt(i, cc);
      }
      mols.instanceMatrix.needsUpdate = true; mols.instanceColor.needsUpdate = true;
    }
    const heat = st.heat || 0;
    tint.scale.y = Math.max(0.01, yp); tint.position.y = yp / 2; tintM.opacity = 0.22 * heat;
    bands.forEach((m, b) => { m.emissiveIntensity = (st.wallHeat || 0) * Math.max(0, 1 - (b * (PM.yTop / nB)) / Math.max(0.5, yp + 0.6)) * 0.9; });
    // featured molecule
    const F = st.feat;
    feat.visible = trail.visible = !!F; arr.visible = !!(F && F.arrow);
    if (F) {
      feat.position.set(...F.p); featM.color.copy(heatColor(F.speedR || 1)).lerp(new THREE.Color(PAL.lime), F.speedR > 1.2 ? 0 : 0.6);
      if (F.trail && F.trail.length > 1) {
        const pts = F.trail.map(q => V(...q));
        trail.geometry.dispose(); trail.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), Math.min(trailN, pts.length * 2), 0.03, 6, false);
      } else trail.visible = false;
      if (F.arrow) {
        const d = V(...F.v), L = d.length() * (F.arrowScale || 0.45);
        arr.position.copy(feat.position); arr.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
        ash.scale.y = Math.max(0.01, L - 0.25); ash.position.y = Math.max(0.01, L - 0.25) / 2 + PM.mr * 1.9; ahd.position.y = Math.max(0.01, L - 0.25) + PM.mr * 1.9 + 0.16;
        arrM.color.copy(heatColor(F.speedR || 1));
      }
    }
    inj.visible = !!st.diesel; sprayM.opacity = 0.55 * (st.spray || 0); spray.scale.setScalar(0.4 + 0.6 * (st.spray || 0));
    const fl = st.flame || 0; flameM.opacity = 0.75 * fl * (1 - 0.4 * (st.flameFade || 0)); flame.scale.setScalar(0.4 + 1.1 * Math.sqrt(fl)); flameCore.material.opacity = 0.9 * fl * (1 - (st.flameFade || 0)); flameCore.scale.setScalar(0.4 + 0.9 * Math.sqrt(fl));
    Object.assign(P, { piston: V(0.75, yp + 0.25, 0.9), air: V(-0.5, yp * 0.45, 0.6), wall: V(-PM.Rb, Math.min(1.2, yp * 0.4), 0.0), fuel: V(0.3, 1.0, 0.6) });
  }
  return { group: G, set, P };
}

// ---------------------------------------------------------------- café: a small lime hand pump standing on the counter, hose to a small tyre
export function buildSmallPump(scene) {
  const g = new THREE.Group(); scene.add(g);
  const H = 0.2, r = 0.022, TR = 0.1, HH = 0.12;   // barrel height, radius, rod travel, handle height above the rod base
  const foot = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.05), flat(PAL.ink))); foot.position.y = 0.006; g.add(foot);
  const hotM = flat(PAL.lime, { emissive: '#FF6A1A', emissiveIntensity: 0 });
  const lower = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, r, H * 0.35, 18), hotM)); lower.position.y = 0.012 + H * 0.175; g.add(lower);
  const upper = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r, r, H * 0.65, 18), flat(PAL.lime))); upper.position.y = 0.012 + H * 0.35 + H * 0.325; g.add(upper);
  const capM = shadow(new THREE.Mesh(new THREE.CylinderGeometry(r + 0.004, r + 0.004, 0.012, 18), flat(PAL.ink))); capM.position.y = 0.012 + H; g.add(capM);
  const rodG = new THREE.Group(); g.add(rodG);
  const rod = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, HH, 8), flat('#C3C8CC', { metalness: 0.6 }))); rod.position.y = HH / 2; rodG.add(rod);
  const th = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.14, 10), flat(PAL.ink))); th.rotation.z = Math.PI / 2; th.position.y = HH; rodG.add(th);
  const hose = shadow(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.0, 0.02, 0.02), V(0.05, 0.01, 0.06), V(0.13, 0.01, 0.06), V(0.17, 0.03, 0.03)]), 20, 0.004, 6), flat('#2B2622')));
  g.add(hose);
  const tyre = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.018, 8, 24), flat('#2B2622'))); tyre.rotation.x = Math.PI / 2; tyre.position.set(0.24, 0.02, -0.01); g.add(tyre);
  const glowM = new THREE.SpriteMaterial({ color: '#FF8A3A', transparent: true, opacity: 0, depthWrite: false });
  const glow = new THREE.Sprite(glowM); glow.scale.set(0.11, 0.11, 1); glow.position.set(0, 0.05, 0.03); g.add(glow);
  // stroke: 0 = handle up (rod out), 1 = down; heat 0..1
  g.userData.set = (stroke, heat) => { rodG.position.y = 0.012 + H - 0.02 + TR * (1 - stroke); hotM.emissiveIntensity = 0.55 * heat; glowM.opacity = 0.45 * heat; };
  g.userData.handleLocal = (stroke, side) => V(side * 0.055, 0.012 + H - 0.02 + TR * (1 - stroke) + HH, 0);
  g.userData.baseLocal = () => V(0.0, 0.05, r + 0.012);
  g.userData.set(0, 0);
  return g;
}
