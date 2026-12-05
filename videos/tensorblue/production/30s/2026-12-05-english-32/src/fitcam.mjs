// dev helper: fit a camera (fixed viewing direction) so a shot's tiles + viewport positions fill a target screen box
import { camera, project } from './stage3d.mjs';
import { DEV } from './scene.mjs';
const { mapPt, VWT, VHT, PLAN, pathAt } = DEV;
const norm = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
function pts(cols, rows, plan, extra = []) {
  const P = [...extra];
  for (let c = cols[0]; c <= cols[1]; c++) for (let r = rows[0]; r <= rows[1]; r++) for (const [du, dv] of [[0, 0], [1, 0], [0, 1], [1, 1]]) P.push(mapPt(c + du, r + dv, 0.03));
  if (plan) for (let k = 0; k <= 40; k++) { const t = plan.t0 + (plan.t1 - plan.t0) * k / 40, [u, v] = pathAt(plan.start, plan.moves, t);
    for (const [du, dv] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) P.push(mapPt(u + du * (VWT / 2 + 0.1), v + dv * (VHT / 2 + 0.1), 0.14)); }
  return P;
}
function fit(name, dir, P, box) {
  dir = norm(dir); let at = P.reduce((a, p) => a.map((v, i) => v + p[i] / P.length), [0, 0, 0]), d = 4;
  const cy = (box.y0 + box.y1) / 2, cx = (box.x0 + box.x1) / 2;
  for (let it = 0; it < 60; it++) {
    const eye = at.map((v, i) => v + dir[i] * d), cam = camera(eye, at, 46, 540, cy);
    const S = P.map((p) => project(cam, p)); const xs = S.map((s) => s.x), ys = S.map((s) => s.y);
    const bx0 = Math.min(...xs), bx1 = Math.max(...xs), by0 = Math.min(...ys), by1 = Math.max(...ys);
    const s = Math.max((bx1 - bx0) / (box.x1 - box.x0), (by1 - by0) / (box.y1 - box.y0));
    const ox = (bx0 + bx1) / 2 - cx, oy = (by0 + by1) / 2 - cy;
    at = at.map((v, i) => v + cam.r[i] * ox * d / cam.focal * 0.7 - cam.u[i] * oy * d / cam.focal * 0.7);
    d *= Math.pow(s, 0.7);
    if (it === 59) { const r = (v) => +v.toFixed(3); console.log(`${name}: { eye: [${eye.map(r)}], at: [${at.map(r)}], cy: ${Math.round(cy)} }   box x ${bx0.toFixed(0)}-${bx1.toFixed(0)} y ${by0.toFixed(0)}-${by1.toFixed(0)} d ${d.toFixed(2)}`); }
  }
}
const sh = (p, t0, t1) => ({ ...p, t0, t1 });
const S = (name) => PLAN[name];
const T0 = (p) => p.moves[0][0] - 0.01, T1 = (p) => p.moves[p.moves.length - 1][0] + p.moves[p.moves.length - 1][1] + 0.01;
fit('hook', [-0.27, 0.62, 0.73], pts([-1, 2], [-2, 1], sh(S('hook'), T0(S('hook')), T1(S('hook')))), { x0: 120, x1: 900, y0: 775, y1: 1525 });
fit('tiles', [0.15, 0.62, 0.77], pts([-1, 3], [-2, 3]), { x0: 120, x1: 900, y0: 690, y1: 1525 });
fit('right', [-0.25, 0.64, 0.73], pts([-1, 2], [-2, 1], sh(S('right'), T0(S('right')), T1(S('right')))), { x0: 120, x1: 900, y0: 690, y1: 1525 });
fit('back', [-0.25, 0.64, 0.73], pts([-1, 2], [-2, 1], sh(S('back'), T0(S('back')), T1(S('back')))), { x0: 120, x1: 900, y0: 690, y1: 1525 });
fit('proof', [-0.12, 0.72, 0.68], pts([-1, 3], [-2, 3], sh(S('proof'), T0(S('proof')), T1(S('proof')))), { x0: 120, x1: 900, y0: 850, y1: 1525 });
fit('pay', [-0.22, 0.66, 0.72], pts([-1, 2], [-2, 2], sh(S('payoff'), T0(S('payoff')), T1(S('payoff')))), { x0: 120, x1: 900, y0: 690, y1: 1525 });
