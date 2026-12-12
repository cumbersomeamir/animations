// dev helper: fit a camera (fixed viewing direction) so a shot's key points fill a target screen box; the results are
// pasted into CAM in scene.mjs (principal point x 510, as in the scene). usage: node fitcam.mjs ['{"key":[dx,dy,dz],...}']
import { camera, project } from './stage3d.mjs';
import { frame } from './toy3d.mjs';
import { DEV } from './scene.mjs';
const { PH, PH_H, SV, PANEL_AT, PANEL, RAIL, SLOT_W, SLOT_H, SLOT_PITCH, slotP, secX, MARK, KEY_HI, KEY_W, KEY_H, KEY_BIG, HOOK_PH, phX, scr, CODE_Y, HOVER, TILE_W, TILE_H, PAY_SEC, HOOK_B_CHIP, PANEL_L, PLATE_R, EQ_AT } = DEV;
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
// the phone's upper part (status pill .. slot bar) for any phone pose
const phoneTop = (o, ty1 = 780) => { const h = o.w * 1640 / 800, at = scr(o.w, h), X = frame({ p: o.p, yaw: o.yaw }), y0 = at(0, 0, 0)[1], y1 = at(0, ty1, 0)[1];
  return rect(X([0, (y0 + y1) / 2, 0]), o.w, y0 - y1, o.yaw); };
const phone = rect(PH.p, PH.w, PH_H, PH.yaw);
const server = [...rect(SV.p, SV.w, SV.h, SV.yaw, SV.d), ...rect(PANEL_AT, PANEL.w, PANEL.h, SV.yaw, 0.05)];
const slots = (a, b) => { const P = []; for (let k = a; k <= b; k++) P.push(...rect(slotP(k), SLOT_W, SLOT_H, 0, 0.05, SLOT_PITCH)); return P; };
const rail = rect(RAIL.p, RAIL.len, RAIL.h, 0, RAIL.d);
const marker = (sec, th = 190) => rect([secX(sec), RAIL.p[1] + RAIL.h / 2 + MARK.h + 0.02 + MARK.w * th / 1120, MARK.z], MARK.w, MARK.w * th / 560, 0, 0.04);
const HX = frame({ p: HOOK_PH.p, yaw: HOOK_PH.yaw }), hat = scr(HOOK_PH.w, HOOK_PH.w * 1640 / 800);
const hookA = [...phoneTop(HOOK_PH, 820), ...rect(HX(hat(735, CODE_Y - 128, 0.2)), 0.24, 0.24, HOOK_PH.yaw)];
fit('hookA0', dirs.hookA0 || [-0.12, 0.2, 1], hookA, { x0: 160, x1: 880, y0: 820, y1: 1500 });
fit('hookA1', dirs.hookA1 || [-0.04, 0.18, 1], hookA, { x0: 150, x1: 890, y0: 810, y1: 1510 });
fit('hookB0', dirs.hookB0 || [0.0, 0.28, 1], [...phoneTop(PH, 900), ...server, ...rect(HOOK_B_CHIP, 0.5, 0.15, 0)], { x0: 130, x1: 900, y0: 820, y1: 1500 });
fit('hookB1', dirs.hookB1 || [0.04, 0.27, 1], [...phoneTop(PH, 900), ...server, ...rect(HOOK_B_CHIP, 0.5, 0.15, 0)], { x0: 125, x1: 905, y0: 815, y1: 1505 });
fit('keyA', dirs.keyA || [0.15, 0.3, 1], phoneTop(PH, 1100), { x0: 220, x1: 800, y0: 780, y1: 1480 });
fit('key', dirs.key || [0.04, 0.3, 1], [...phoneTop(PH, 1300), ...server, ...rect(KEY_HI, KEY_W * KEY_BIG, KEY_H * KEY_BIG, 0, 0.06)], { x0: 130, x1: 900, y0: 770, y1: 1490 });
fit('mix', dirs.mix || [0.0, 0.42, 1], [...phoneTop(PH, 800), ...server, ...slots(0, 2), ...marker(16)], { x0: 125, x1: 905, y0: 760, y1: 1500 });
fit('same', dirs.same || [-0.05, 0.4, 1], [...phoneTop(PH, 760), ...rect(PANEL_AT, PANEL.w, PANEL.h, SV.yaw, 0.05), ...rect(EQ_AT, 0.24, 0.24, 0), ...slots(0, 1), ...marker(30)], { x0: 125, x1: 905, y0: 760, y1: 1500 });
fit('pay', dirs.pay || [0.0, 0.36, 1], [...slots(1, 2), ...rect(HOVER, TILE_W, TILE_H, 0, 0.06), ...marker(PAY_SEC, 260).map((p) => [p[0] + MARK.w / 2 - 0.05, p[1], p[2]])], { x0: 140, x1: 890, y0: 780, y1: 1470 });
