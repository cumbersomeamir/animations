// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene). usage: node fitcam.mjs ['{"build1":[dx,dy,dz],...}']
import { camera, project } from './stage3d.mjs';
import { frame } from './toy3d.mjs';
import { DEV } from './scene.mjs';
const { SV, RC, RC_H, PH, PH_H, CR, HOOK_PH, HB, phX, BUB_AT } = DEV;
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const rect = (p, w, h, yaw = 0, d = 0.1, pitch = 0) => { const X = frame({ p, yaw, pitch }); const P = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.push(X([sx * w / 2, sy * h / 2, sz * d / 2])); return P; };
function fit(name, dir, P, box) {
  dir = norm(dir); let at = P.reduce((a, p) => a.map((v, i) => v + p[i] / P.length), [0, 0, 0]), d = 4;
  const cy = (box.y0 + box.y1) / 2, cx = (box.x0 + box.x1) / 2;
  for (let it = 0; it < 160; it++) {
    const eye = at.map((v, i) => v + dir[i] * d), cam = camera(eye, at, 46, 510, cy);
    const S = P.map((p) => project(cam, p)); const xs = S.map((s) => s.x), ys = S.map((s) => s.y);
    const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
    const s = Math.max((bx1 - bx0) / (box.x1 - box.x0), (by1 - by0) / (box.y1 - box.y0));
    const ox = (bx0 + bx1) / 2 - cx, oy = (by0 + by1) / 2 - cy;
    at = at.map((v, i) => v + cam.r[i] * ox * d / cam.focal * 0.7 - cam.u[i] * oy * d / cam.focal * 0.7);
    d *= Math.pow(s, 0.7);
    if (it === 159) { const r = (v) => +v.toFixed(3); console.log(`  ${name}: { eye: [${eye.map(r)}], at: [${at.map(r)}], cy: ${Math.round(cy)} },   // box x ${bx0.toFixed(0)}-${bx1.toFixed(0)} y ${by0.toFixed(0)}-${by1.toFixed(0)} d ${d.toFixed(2)}`); }
  }
}
const dirs = JSON.parse(process.argv[2] || '{}');
// hook: the two bubbles and the phone's top (the phone may run off the bottom: nothing vital there)
const HX = frame({ p: HOOK_PH.p, yaw: HOOK_PH.yaw }), HH = HOOK_PH.w * 1640 / 800;
const hookP = [...rect(HX([0.1, 0.46, 0.14]), HB, 0.8 * HB, HOOK_PH.yaw), ...rect(HX([0.1, -0.5, 0.14]), HB, 0.3 * HB, HOOK_PH.yaw), ...rect(HX([-0.52, 0.94, 0.22]), 0.32, 0.32, HOOK_PH.yaw),
  ...rect(HX([0, HH / 2 - 0.05, 0]), HOOK_PH.w, 0.1, HOOK_PH.yaw)];
const receipt = rect(RC.p, RC.w, RC_H, RC.yaw, 0.02, RC.pitch), server = rect(SV.p, SV.w, SV.h, SV.yaw, SV.d);
const phoneTop = rect(phX([0, PH_H / 4, 0]), PH.w, PH_H / 2, PH.yaw), phone = rect(PH.p, PH.w, PH_H, PH.yaw), crate = rect(CR.p, CR.s, CR.s, CR.yaw, CR.s);
fit('hookA0', dirs.hookA0 || [-0.2, 0.24, 1], hookP, { x0: 170, x1: 870, y0: 830, y1: 1500 });
fit('hookA1', dirs.hookA1 || [-0.1, 0.2, 1], hookP, { x0: 150, x1: 890, y0: 820, y1: 1520 });
fit('build0', dirs.build0 || [0.22, 0.3, 1], [...receipt, ...phoneTop], { x0: 130, x1: 900, y0: 720, y1: 1480 });
fit('build1', dirs.build1 || [0.12, 0.34, 1], [...receipt, ...server, ...phone, ...crate], { x0: 130, x1: 900, y0: 720, y1: 1500 });
fit('nojs', dirs.nojs || [0.0, 0.4, 1], [...receipt, ...server, ...crate, ...phoneTop], { x0: 130, x1: 900, y0: 720, y1: 1500 });
fit('pay', dirs.pay || [0.06, 0.34, 1], [...receipt, ...server, ...phone, ...crate], { x0: 130, x1: 900, y0: 720, y1: 1500 });
fit('phone', dirs.phone || [-0.45, 0.28, 1], [...phoneTop, ...rect(BUB_AT, 0.82, 0.66, PH.yaw)], { x0: 200, x1: 860, y0: 760, y1: 1460 });
