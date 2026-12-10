// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene). usage: node fitcam.mjs ['{"saved":[dx,dy,dz],...}']
import { camera, project } from './stage3d.mjs';
import { frame } from './toy3d.mjs';
import { DEV } from './scene.mjs';
const { PHONE, FILE_P, GSCR, PR_W, PR_H, TAG_ON, TAG_W, TAG_H, SCR_W, scrH, PAY_P, UPL_A, UPL_B, GAL_A, GAL_B } = DEV;
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const rect = (p, w, h, yaw = 0, d = 0.1) => { const X = frame({ p, yaw }); const P = []; for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.push(X([sx * w / 2, sy * h / 2, sz * d / 2])); return P; };
function fit(name, dir, P, box) {
  dir = norm(dir); let at = P.reduce((a, p) => a.map((v, i) => v + p[i] / P.length), [0, 0, 0]), d = 4;
  const cy = (box.y0 + box.y1) / 2, cx = (box.x0 + box.x1) / 2;
  for (let it = 0; it < 120; it++) {
    const eye = at.map((v, i) => v + dir[i] * d), cam = camera(eye, at, 46, 510, cy);
    const S = P.map((p) => project(cam, p)); const xs = S.map((s) => s.x), ys = S.map((s) => s.y);
    const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
    const s = Math.max((bx1 - bx0) / (box.x1 - box.x0), (by1 - by0) / (box.y1 - box.y0));
    const ox = (bx0 + bx1) / 2 - cx, oy = (by0 + by1) / 2 - cy;
    at = at.map((v, i) => v + cam.r[i] * ox * d / cam.focal * 0.7 - cam.u[i] * oy * d / cam.focal * 0.7);
    d *= Math.pow(s, 0.7);
    if (it === 119) { const r = (v) => +v.toFixed(3); console.log(`  ${name}: { eye: [${eye.map(r)}], at: [${at.map(r)}], cy: ${Math.round(cy)} },   // box x ${bx0.toFixed(0)}-${bx1.toFixed(0)} y ${by0.toFixed(0)}-${by1.toFixed(0)} d ${d.toFixed(2)}`); }
  }
}
const dirs = JSON.parse(process.argv[2] || '{}');
const phone = rect(PHONE.p, PHONE.w, PHONE.h, PHONE.yaw), file = rect(FILE_P, PR_W, PR_H, -0.12), tagP = rect(TAG_ON(FILE_P), TAG_W, TAG_H, -0.12);
const gal = rect(GSCR.p, SCR_W * GSCR.size, scrH('Gallery') * GSCR.size, GSCR.yaw);
const upA = rect(UPL_A.p, SCR_W * UPL_A.size, scrH('Uploaded') * UPL_A.size, UPL_A.yaw), upA2 = rect([UPL_A.p[0] + 0.32, UPL_A.p[1] - 0.04, UPL_A.p[2] + 0.05], SCR_W * 1.1, scrH('Uploaded') * 1.1, UPL_A.yaw);
const galA = rect(GAL_A.p, SCR_W * GAL_A.size, scrH('Gallery') * GAL_A.size, GAL_A.yaw);
const D = { x0: 140, x1: 900, y0: 760, y1: 1480 };
fit('hookA0', dirs.hookA || [-0.24, 0.24, 1], upA, { x0: 170, x1: 870, y0: 860, y1: 1490 });
fit('hookA1', dirs.hookA1 || [-0.15, 0.22, 1], [...upA2, ...galA], { x0: 140, x1: 900, y0: 860, y1: 1490 });
fit('hookB', dirs.hookB || [-0.2, 0.24, 1], [...rect(UPL_B.p, SCR_W * UPL_B.size, scrH('Uploaded') * UPL_B.size, UPL_B.yaw), ...rect(GAL_B.p, SCR_W * GAL_B.size, scrH('Gallery') * GAL_B.size, GAL_B.yaw)], { x0: 140, x1: 900, y0: 860, y1: 1490 });
fit('saved', dirs.saved || [-0.62, 0.34, 1], [...phone, ...file], D);
fit('tag', dirs.tag || [-0.42, 0.3, 1], [...file, ...tagP], { x0: 150, x1: 890, y0: 800, y1: 1470 });
fit('gallery', dirs.gallery || [-0.42, 0.3, 1], [...gal, ...file, ...tagP], D);
fit('lose', dirs.lose || [-0.3, 0.3, 1], [...gal, ...file], D);
const payP = [...rect(PAY_P, PR_W, PR_W, 0), ...rect([PAY_P[0] + PR_W * 0.36, PAY_P[1] + PR_H * 0.44, PAY_P[2]], TAG_W, TAG_H), ...rect([PAY_P[0] + PR_H * 0.44, PAY_P[1] - PR_W * 0.36, PAY_P[2]], TAG_W, TAG_H)];
fit('pay0', dirs.pay0 || [-0.36, 0.28, 1], payP, { x0: 150, x1: 880, y0: 780, y1: 1440 });
fit('pay1', dirs.pay1 || [-0.24, 0.25, 1], rect(PAY_P, PR_H, PR_W, 0), { x0: 250, x1: 770, y0: 1035, y1: 1460 });
