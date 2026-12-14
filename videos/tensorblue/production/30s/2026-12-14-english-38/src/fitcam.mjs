// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene). usage: node fitcam.mjs ['{"squeeze":[dx,dy,dz],...}']
import { camera, project } from './stage3d.mjs';
import { frame } from './toy3d.mjs';
import { DEV } from './scene.mjs';
const { PX, TILE_H, TILE_D, TILE_Y, PLINTH_H, W0, NSEAM, CARVED_P, SCALED_P, PAY_O, PAPER_P, PAPER_W, PAPER_TW, PAPER_TH, JAW, TAG2_W, TAG2_H, HOOK_LIFT, HOOK_GAP, SEAM_LIFT } = DEV;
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
// a tile `cols` wide (with its plinth), optionally with tags above it
const tileP = (o, cols, tags = false) => [...rect([o.x ?? 0, TILE_Y, o.z ?? 0], cols * PX, TILE_H, 0, TILE_D), ...rect([o.x ?? 0, PLINTH_H / 2, o.z ?? 0], cols * PX + 0.16, PLINTH_H, 0, 0.5),
  ...(tags ? rect([o.x ?? 0, TILE_Y + TILE_H / 2 + TAG2_H / 2 + 0.07, o.z ?? 0], TAG2_W, TAG2_H, 0, 0.04) : [])];
// the hook close-up: the tile split open (left half moved by -gap/2) up to the boat's stern (column 68), and the seam cubes in the gap
const hookA = [...rect([(-W0 / 2 + 34) * PX - HOOK_GAP / 2, TILE_Y, 0], 68 * PX + HOOK_GAP, TILE_H, 0, TILE_D), ...rect([(-W0 / 2 + 11) * PX, TILE_Y, TILE_D / 2 + HOOK_LIFT], 10 * PX, TILE_H, 0, 0.04)];
fit('hookA0', dirs.hookA0 || [0.42, 0.18, 1], hookA, { x0: 140, x1: 880, y0: 800, y1: 1500 });
fit('hookA1', dirs.hookA1 || [0.36, 0.17, 1], hookA, { x0: 135, x1: 885, y0: 795, y1: 1505 });
const hookB = [...tileP(SCALED_P, W0 - NSEAM, true), ...tileP(CARVED_P, W0 - NSEAM, true)];
fit('hookB0', dirs.hookB0 || [0.05, 0.3, 1], hookB, { x0: 130, x1: 890, y0: 800, y1: 1500 });
fit('hookB1', dirs.hookB1 || [0.1, 0.29, 1], hookB, { x0: 125, x1: 895, y0: 795, y1: 1505 });
const jaws = [-1, 1].flatMap((s) => rect([s * (W0 * PX / 2 + JAW.w / 2 + 0.13), PLINTH_H + JAW.h / 2 + 0.12, 0], JAW.w, JAW.h, 0, JAW.d));
fit('squeeze', dirs.squeeze || [0.12, 0.3, 1], [...tileP({}, W0), ...jaws], { x0: 130, x1: 890, y0: 790, y1: 1500 });
const paper = rect(PAPER_P, PAPER_W, PAPER_W * PAPER_TH / PAPER_TW, 0.32, 0.03);
fit('paper', dirs.paper || [0.2, 0.28, 1], [...tileP({}, W0), ...paper], { x0: 130, x1: 890, y0: 790, y1: 1500 });
fit('energy', dirs.energy || [-0.18, 0.22, 1], tileP({}, W0), { x0: 130, x1: 890, y0: 790, y1: 1500 });
const seamL = rect([(-W0 / 2 + 11) * PX, TILE_Y, TILE_D / 2 + SEAM_LIFT], 10 * PX, TILE_H, 0, 0.04);
fit('seam', dirs.seam || [0.4, 0.2, 1], [...rect([0, TILE_Y, 0], W0 * PX, TILE_H, 0, TILE_D), ...seamL], { x0: 130, x1: 890, y0: 790, y1: 1480 });
fit('carve', dirs.carve || [0.12, 0.26, 1], tileP({}, W0), { x0: 140, x1: 880, y0: 800, y1: 1490 });
fit('compare', dirs.compare || [0.05, 0.32, 1], [...tileP(CARVED_P, W0 - NSEAM, true), ...tileP(SCALED_P, W0 - NSEAM, true)], { x0: 125, x1: 895, y0: 790, y1: 1500 });
fit('pay', dirs.pay || [0.1, 0.2, 1], tileP(PAY_O, W0 - NSEAM), { x0: 130, x1: 600, y0: 800, y1: 1380 });
