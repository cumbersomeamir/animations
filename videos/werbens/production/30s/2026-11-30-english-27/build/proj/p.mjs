import * as THREE from "three";
const cam = new THREE.PerspectiveCamera(38, 1080 / 1920, 0.03, 60);
const P = (x, y, z) => new THREE.Vector3(x, y, z);
const HC = P(-0.03, 0.2, 0.31), HT = P(0.05, 0.088, 0.42);
const card = [P(HC.x - 0.12, HC.y + 0.031, HC.z), P(HC.x + 0.12, HC.y + 0.031, HC.z), P(HC.x - 0.12, HC.y - 0.031, HC.z), P(HC.x + 0.12, HC.y - 0.031, HC.z)];
const tile = [P(HT.x - 0.08, HT.y + 0.045, HT.z), P(HT.x + 0.08, HT.y - 0.045, HT.z), P(HT.x - 0.08, HT.y - 0.045, HT.z), P(HT.x + 0.08, HT.y + 0.045, HT.z)];
const far = [P(-0.345, 0.535, -0.385), P(-0.055, 0.535, -0.455), P(0.07, 0.17, -0.17), P(0.22, 0.47, -0.64), P(-0.25, 0.1, 0.1)];
const best = [];
for (const cx of [-0.02, 0.0, 0.02]) for (const cy of [0.45, 0.55, 0.65, 0.75, 0.85]) for (const cz of [0.85, 0.95, 1.05, 1.15]) for (const ty of [0.05, 0.1, 0.15]) for (const tz of [0.3, 0.36, 0.42]) {
  cam.position.set(cx, cy, cz); cam.lookAt(0.005, ty, tz); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  const scr = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * 1080, (1 - p.y) / 2 * 1920]; };
  const c = card.map(scr), tl = tile.map(scr), f = far.map(scr);
  const cTop = Math.min(...c.map((q) => q[1])), cL = Math.min(...c.map((q) => q[0])), cR = Math.max(...c.map((q) => q[0])), tB = Math.max(...tl.map((q) => q[1]));
  const farIn = f.filter((q) => q[1] > 0 && q[1] < 1920 && q[0] > 0 && q[0] < 1080).map((q) => q.map((v) => v | 0));
  if (cTop >= 690 && cTop <= 860 && cL >= 60 && cR <= 1020 && tB <= 1600) best.push({ cx, cy, cz, ty, tz, cTop: cTop | 0, cL: cL | 0, cR: cR | 0, tB: tB | 0, w: (cR - cL) | 0, farIn: JSON.stringify(farIn) });
}
best.sort((a, b) => (JSON.parse(a.farIn).length - JSON.parse(b.farIn).length) || b.w - a.w); console.log(best.slice(0, 10));
