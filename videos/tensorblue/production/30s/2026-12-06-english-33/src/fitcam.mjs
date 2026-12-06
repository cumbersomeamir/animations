// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene)
import { camera, project } from './stage3d.mjs';
import { DEV } from './scene.mjs';
const { X7, X11, UY, U_H, CHIP_Y, FALL_TO } = DEV;
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const rackPts = (xs, w, chips = true, extra = []) => {
  const P = [...extra];
  xs.forEach((x, i) => { const ww = Array.isArray(w) ? w[i] : w;
    for (const sx of [-1, 1]) { P.push([x + sx * ww / 2, 0.14, 0.08], [x + sx * ww / 2, UY + U_H / 2, -0.08]); if (chips) P.push([x + sx * 0.13, CHIP_Y + 0.13, 0.03]); } });
  return P;
};
function fit(name, dir, P, box) {
  dir = norm(dir); let at = P.reduce((a, p) => a.map((v, i) => v + p[i] / P.length), [0, 0, 0]), d = 4;
  const cy = (box.y0 + box.y1) / 2, cx = (box.x0 + box.x1) / 2;
  for (let it = 0; it < 80; it++) {
    const eye = at.map((v, i) => v + dir[i] * d), cam = camera(eye, at, 46, 510, cy);
    const S = P.map((p) => project(cam, p)); const xs = S.map((s) => s.x), ys = S.map((s) => s.y);
    const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
    const s = Math.max((bx1 - bx0) / (box.x1 - box.x0), (by1 - by0) / (box.y1 - box.y0));
    const ox = (bx0 + bx1) / 2 - cx, oy = (by0 + by1) / 2 - cy;
    at = at.map((v, i) => v + cam.r[i] * ox * d / cam.focal * 0.7 - cam.u[i] * oy * d / cam.focal * 0.7);
    d *= Math.pow(s, 0.7);
    if (it === 79) { const r = (v) => +v.toFixed(3); console.log(`${name}: { eye: [${eye.map(r)}], at: [${at.map(r)}], cy: ${Math.round(cy)} },   // box x ${bx0.toFixed(0)}-${bx1.toFixed(0)} y ${by0.toFixed(0)}-${by1.toFixed(0)} d ${d.toFixed(2)}`); }
  }
}
const W7 = [0.62, 0.3, 0.62, 0.3, 0.62, 0.3, 0.62];
const dirs = JSON.parse(process.argv[2] || '{}');
fit('rack', dirs.rack || [-1.0, 0.5, 1], rackPts(X7, W7), { x0: 135, x1: 880, y0: 820, y1: 1480 });
fit('rack2', dirs.rack2 || [-0.85, 0.5, 1], rackPts(X11, 0.3), { x0: 120, x1: 900, y0: 1010, y1: 1500 });
fit('proof', dirs.proof || [-0.75, 0.55, 1], rackPts(X11, 0.3, true, [[FALL_TO[0] + 0.2, 0, FALL_TO[2] + 0.45], [FALL_TO[0] - 0.2, 0, FALL_TO[2] - 0.45]]), { x0: 120, x1: 900, y0: 1060, y1: 1510 });
fit('close', dirs.close || [-1.25, 0.35, 1], rackPts(X7.slice(0, 2), W7.slice(0, 2), false), { x0: 150, x1: 870, y0: 900, y1: 1480 });
