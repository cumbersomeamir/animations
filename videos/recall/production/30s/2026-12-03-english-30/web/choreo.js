// (temporary preview choreography for the frame-0 candidates; replaced by the episode choreography)
import * as THREE from 'three';
import { TW } from './wrench.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const WR = [30, 0, 0];
export function makeChoreo(tl) {
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0) }; };
  const wrench = () => ({ preload: 0.5, brk: 1, flash: 0.9, glowSpring: 0.35, glowToggle: 0.3 });
  function camera(t) {
    const G = V(...WR), g = (x, y, z) => G.clone().add(V(x, y, z)), id = shotAt(t).id;
    if (id === 'candA') return { pos: g(-4.0, 1.5, 17.0), target: g(-4.0, 0.2, 0), fov: 40, up: V(-0.6, 0.8, 0) };
    if (id === 'candB') return { pos: g(-1.2, 1.0, 6.5), target: g(-1.2, 0.0, 0), fov: 40, up: V(-0.6, 0.8, 0) };
    return { pos: V(0, 1.72, 2.4), target: V(0, 1.36, -0.35), fov: 46 };
  }
  return { shotAt, wrench, camera, cues: tl.cues, person: () => ({ yaw: 0, pos: ROOT, handR: V(0.24, 0.97, -0.33), handL: V(-0.24, 0.97, -0.33) }), overlay: () => ({ brand: 0 }) };
}
