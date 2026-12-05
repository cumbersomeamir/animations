// (temporary preview choreography for the frame-0 candidates; replaced by the episode choreography)
import * as THREE from 'three';
import { GK } from './gasket.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const GX = [30, 0, 0];
export function makeChoreo(tl) {
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0) }; };
  const gas = t => ({ door: GK.doorShut + 0.5, pocket: 0.32, field: 1, poles: 0, glowMag: 0.25, cold: 0, leak: 0, t: 0 });
  function camera(t) {
    const G = V(...GX), g = (x, y, z) => G.clone().add(V(x, y, z)), id = shotAt(t).id;
    if (id === 'candA') return { pos: g(0.0, GK.y1 + 6.2, 1.25), target: g(0.0, GK.y1, 1.25), fov: 40, up: V(0, 0, 1) };
    if (id === 'candB') return { pos: g(-0.4, GK.y1 + 3.3, -1.0), target: g(0.05, GK.y1 - 0.1, 1.05), fov: 40, up: V(0, 0, 1) };
    return { pos: V(0, 1.72, 2.4), target: V(0, 1.36, -0.35), fov: 46 };
  }
  return { shotAt, gas, camera, cues: tl.cues, person: () => ({ yaw: 0, pos: ROOT, handR: V(0.24, 0.97, -0.33), handL: V(-0.24, 0.97, -0.33) }), overlay: () => ({ brand: 0 }) };
}
