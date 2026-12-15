// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene). usage: node fitcam.mjs ['{"board":[dx,dy,dz],...}']
// The key points come from scene.mjs (KEYS), so the fit always matches the geometry that is drawn.
import { camera, project } from './stage3d.mjs';
import { KEYS } from './scene.mjs';
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
function fit(name, dir, P, box) {
  dir = norm(dir); let at = P.reduce((a, p) => a.map((v, i) => v + p[i] / P.length), [0, 0, 0]), d = 4;
  const cy = (box.y0 + box.y1) / 2, cx = (box.x0 + box.x1) / 2;
  for (let it = 0; it < 200; it++) {
    const eye = at.map((v, i) => v + dir[i] * d), cam = camera(eye, at, 46, 510, cy);
    const S = P.map((p) => project(cam, p)); const xs = S.map((s) => s.x), ys = S.map((s) => s.y);
    const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
    const s = Math.max((bx1 - bx0) / (box.x1 - box.x0), (by1 - by0) / (box.y1 - box.y0));
    const ox = (bx0 + bx1) / 2 - cx, oy = (by0 + by1) / 2 - cy;
    at = at.map((v, i) => v + cam.r[i] * ox * d / cam.focal * 0.7 - cam.u[i] * oy * d / cam.focal * 0.7);
    d *= Math.pow(s, 0.7);
    if (it === 199) { const r = (v) => +v.toFixed(3); console.log(`  ${name}: { eye: [${eye.map(r)}], at: [${at.map(r)}], cy: ${Math.round(cy)} },   // box x ${bx0.toFixed(0)}-${bx1.toFixed(0)} y ${by0.toFixed(0)}-${by1.toFixed(0)} d ${d.toFixed(2)}`); }
  }
}
const dirs = JSON.parse(process.argv[2] || '{}');
const B = { x0: 130, x1: 890, y0: 770, y1: 1500 };
fit('hookA0', dirs.hookA0 || [0.38, 0.42, 1], KEYS.hookA, { x0: 150, x1: 870, y0: 800, y1: 1500 });
fit('hookA1', dirs.hookA1 || [0.32, 0.41, 1], KEYS.hookA, { x0: 145, x1: 875, y0: 795, y1: 1505 });
fit('hookB0', dirs.hookB0 || [0.1, 0.45, 1], KEYS.hookB, B);
fit('hookB1', dirs.hookB1 || [0.14, 0.45, 1], KEYS.hookB, B);
fit('ny', dirs.ny || [-0.25, 0.42, 1], KEYS.ny, { x0: 150, x1: 870, y0: 790, y1: 1490 });
fit('rule', dirs.rule || [0.15, 0.3, 1], KEYS.rule, { x0: 140, x1: 880, y0: 800, y1: 1440 });
fit('column', dirs.column || [-0.12, 0.42, 1], KEYS.column, B);
fit('board', dirs.board || [0.08, 0.45, 1], KEYS.board, B);
fit('boardL', dirs.boardL || [0.2, 0.45, 1], KEYS.board, B);
fit('pay', dirs.pay || [0.1, 0.2, 1], KEYS.pay, { x0: 160, x1: 860, y0: 720, y1: 1080 });
