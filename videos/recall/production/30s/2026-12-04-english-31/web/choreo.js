// (temporary preview choreography for the frame-0 candidates; replaced by the episode choreography)
import * as THREE from 'three';
import { RT } from './retractor.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ROOT = [0.05, 0, -0.55];
export const RX = [30, 0, 0];
export function makeChoreo(tl) {
  const shotAt = t => { const x = tl.shots.find(q => t >= q.t0 && t < q.t1) || tl.shots[tl.shots.length - 1]; return { ...x, u: (t - x.t0) / (x.t1 - x.t0) }; };
  const retr = () => ({ L: 2.0, lag: 0.35, pawl: 1, flash: 1, glowPawl: 0.35, glowWheel: 0.1 });
  function camera(t) {
    const G = V(...RX), g = (x, y, z) => G.clone().add(V(x, y, z)), id = shotAt(t).id;
    if (id === 'candA') return { pos: g(5.2, 1.2, 4.6), target: g(0.9, -0.2, 0.2), fov: 40 };
    if (id === 'candB') return { pos: g(1.6, -0.8, 5.4), target: g(1.2, -1.1, 0.5), fov: 40 };
    return { pos: V(0, 1.72, 2.4), target: V(0, 1.36, -0.35), fov: 46 };
  }
  return { shotAt, retr, camera, cues: tl.cues, person: () => ({ yaw: 0, pos: ROOT, handR: V(0.24, 0.97, -0.33), handL: V(-0.24, 0.97, -0.33) }), overlay: () => ({ brand: 0 }) };
}
