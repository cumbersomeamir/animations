// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene). usage: node fitcam.mjs ['{"bench":[dx,dy,dz],...}']
import { camera, project } from './stage3d.mjs';
import { frame } from './toy3d.mjs';
import { DEV } from './scene.mjs';
const { PH, PH_H, PH_AT, phX, SV, PANEL, PANEL_AT, BREAK_P, HOOK_PH, HOOK_BREAK, CUBE_SV, BRICK, TOWER_X, TOWER_Z, N_RESTART, scr, PLATE_Y } = DEV;
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const rect = (p, w, h, yaw = 0, d = 0.1, pitch = 0) => { const X = frame({ p, yaw, pitch }); const P = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.push(X([sx * w / 2, sy * h / 2, sz * d / 2])); return P; };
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
// a phone's upper part (status pill .. ty1) for any pose
const phoneTop = (o, ty1 = 830) => { const h = o.w * 1640 / 800, at = scr(o.w, h), X = frame({ p: o.p, yaw: o.yaw }), y0 = at(0, 0, 0)[1], y1 = at(0, ty1, 0)[1];
  return rect(X([0, (y0 + y1) / 2, 0]), o.w, y0 - y1, o.yaw); };
const server = [...rect(SV.p, SV.w, SV.h, SV.yaw, SV.d), ...rect(PANEL_AT, PANEL.w, PANEL.h, SV.yaw, 0.05)];
const panel = rect(PANEL_AT, PANEL.w, PANEL.h, SV.yaw, 0.05);
const brk = rect(BREAK_P, 0.36, CUBE_SV + 0.3, 0, CUBE_SV);           // the broken halves and their ✗ chip
const hookA = [...phoneTop(HOOK_PH, 1330), ...rect(HOOK_BREAK, 0.34, 0.24, -0.25, 0.2)];
fit('hookA0', dirs.hookA0 || [-0.12, 0.2, 1], hookA, { x0: 160, x1: 880, y0: 830, y1: 1500 });
fit('hookA1', dirs.hookA1 || [-0.04, 0.18, 1], hookA, { x0: 150, x1: 890, y0: 820, y1: 1510 });
const hookB = [...phoneTop(PH, 1400), ...server, ...brk];
fit('hookB0', dirs.hookB0 || [0.0, 0.3, 1], hookB, { x0: 130, x1: 900, y0: 830, y1: 1500 });
fit('hookB1', dirs.hookB1 || [0.04, 0.28, 1], hookB, { x0: 125, x1: 905, y0: 825, y1: 1505 });
fit('bench', dirs.bench || [0.0, 0.3, 1], [...phoneTop(PH, 1290), ...server, ...brk], { x0: 125, x1: 905, y0: 770, y1: 1500 });
fit('drop', dirs.drop || [0.03, 0.28, 1], [...phoneTop(PH, 830), ...panel, ...brk, ...rect(SV.p, SV.w, SV.h * 0.4, SV.yaw, SV.d)], { x0: 125, x1: 905, y0: 770, y1: 1480 });
fit('wrong', dirs.wrong || [-0.06, 0.3, 1], [...phoneTop(PH, 830), ...server], { x0: 125, x1: 905, y0: 770, y1: 1500 });
fit('ask', dirs.ask || [0.02, 0.32, 1], [...phoneTop(PH, 1290), ...server], { x0: 125, x1: 905, y0: 770, y1: 1500 });
const tower = rect([TOWER_X[0], BRICK.h * N_RESTART / 2, TOWER_Z], BRICK.w, BRICK.h * N_RESTART, 0, BRICK.d);
const brick = rect([TOWER_X[1], BRICK.h / 2, TOWER_Z], BRICK.w, BRICK.h, 0, BRICK.d);
fit('proof', dirs.proof || [0, 0.3, 1], [...tower, ...brick], { x0: 170, x1: 850, y0: 900, y1: 1370 });
