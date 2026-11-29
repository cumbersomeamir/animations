// ------------------------------------------------------------------ camera: map-table macro (this episode's choreography): 3/4 on
// tyre + guide → close on the cover → pull back as the map unfolds → low 3/4 along the road → top-down laps → tread macro →
// overview to the far star → payoff on the tyre, pull back → CTA
const K = (p, t) => [p, t];
const F0 = K([0.12, 0.62, 1.62], [0.2, 0.13, 0.25]), H1 = K([0.13, 0.61, 1.56], [0.2, 0.13, 0.25]);
const C1 = K([-0.04, 0.42, 0.56], [0.0, 0.0, 0.2]), C1b = K([-0.04, 0.4, 0.53], [0.0, 0.0, 0.2]);
const C2 = K([0.0, 0.88, 0.85], [0.0, 0, -0.22]);
const CU = K([-0.02, 0.68, 1.12], [-0.03, 0.1, 0.12]); // the open guide and the first map panel swinging up out of it, both in frame
const B1 = K([-0.1, 0.62, 0.8], [0.0, 0.0, -0.22]), B1b = K([0.06, 0.6, 0.78], [0.0, 0.0, -0.22]);
const O1 = K([0.0, 1.45, 0.06], [0.0, 0, -0.26]), O1b = K([0.0, 1.4, 0.05], [0.0, 0, -0.26]);
const TY = K([0.76, 0.62, 0.88], [0.3, 0.12, 0.27]), TYb = K([0.74, 0.6, 0.85], [0.3, 0.12, 0.27]);
const O2 = K([-0.05, 0.95, 0.7], [0.05, 0, -0.45]), O2b = K([-0.04, 0.93, 0.67], [0.05, 0, -0.45]);
const P1 = K([0.52, 0.52, 1.1], [0.28, 0.12, 0.25]), P1b = K([0.16, 1.15, 1.5], [0.12, 0.02, -0.1]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [2.8, ...H1], [3.6, ...C1], [6.15, ...C1b], [6.9, ...CU], [7.6, ...C2], [8.4, ...B1], [12.2, ...B1b], [12.9, ...O1], [14.3, ...O1b],
  [15.0, ...TY], [18.4, ...TYb], [19.2, ...O2], [21.9, ...O2b], [22.6, ...P1], [23.8, ...P1], [25.6, ...P1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
// car positions along the loop (u in laps); car 0 also drives the extension to the star
function carU(k, t) { if (k === 0) { if (t < T.lap1[0]) return 0; if (t < T.lap1[1]) return (t - T.lap1[0]) / (T.lap1[1] - T.lap1[0]); if (t < T.laps[0]) return 1;
    if (t < 18.3) return 1 + (t - T.laps[0]) / 1.0; return EXT_U; }
  return (t - T.laps[0]) / 1.0 + k / 3; }
const placeCar = (car, p, tn) => { car.position.set(p.x, 0.003, p.z); car.rotation.y = Math.atan2(-tn.z, tn.x); };
const tmpV = new THREE.Vector3();

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999;
  const alone = win(t, T.alone[0], T.reason + 0.1, 0.35, 0.45); key_.intensity = 11 * (1 - 0.6 * alone);
  hero.intensity = 3.4 * alone; hero.position.set(TYRE_AT.x + 0.15, 0.95, TYRE_AT.z + 0.45); hero.target.position.copy(TYRE_AT); hero.target.updateMatrixWorld(); heroC.intensity = 0;

  // --- guide: hop on "guidebook"; "1900" glows; FREE tag; cover opens
  guide.position.y = 0.02 * pulse(t, T.guideHop, 0.35); coverHinge.userData.face.material.emissiveIntensity = 0.35 * win(t, T.year, T.year + 1.0, 0.2, 0.5);
  coverHinge.rotation.z = Math.PI * E.inOut(ramp(t, ...T.open));
  { const tp = E.outBack(ramp(t, T.free, T.free + 0.3)), off = ramp(t, T.open[0] - 0.1, T.open[0] + 0.3, E.inOut); tagG.visible = tp > 0.01; tagG.scale.setScalar(Math.max(0.001, tp));
    tagG.position.set(GB.x + 0.02 + 0.08 * off, lerp(GB.T + 0.006, 0.0025, off) + 0.006 * pulse(t, T.free, 0.4), GB.z + 0.03 + 0.06 * off); tagG.rotation.y = 0.25 - 0.4 * off; }
  // --- map: accordion unfold out of the open guide
  { const u0 = E.inOut(ramp(t, T.unfold[0], T.unfold[0] + 0.4)), u1 = E.inOut(ramp(t, T.unfold[0] + 0.3, T.unfold[0] + 0.7)), u2 = E.inOut(ramp(t, T.unfold[0] + 0.6, T.unfold[1]));
    const ms = (0.3 + 0.7 * E.inOut(ramp(t, T.unfold[0], T.unfold[0] + 0.75))) * clamp((t - (T.unfold[0] - 0.15)) / 0.15); // folded map tucked in the guide, grows as it opens
    hinge0.visible = ms > 0.001; hinge0.scale.setScalar(Math.max(0.001, ms)); hinge0.rotation.x = Math.PI * (1 - u0); hinge0.position.y = (GB.T + 0.004) * (1 - u0); hinge1.rotation.x = -Math.PI * (1 - u1); hinge1.position.y = 0.002 * (1 - u1); hinge2.rotation.x = Math.PI * (1 - u2); hinge2.position.y = 0.002 * (1 - u2); }
  // --- road draws itself; lane line; posts rise blank and flip to icons as the car passes
  { const rp = ramp(t, ...T.road, E.inOut), n = Math.floor(rp * ROAD_N) * 6; roadMesh.geometry.setDrawRange(0, n); lane.geometry.setDrawRange(0, n); roadMesh.visible = lane.visible = n > 0;
    const ep = ramp(t, ...T.ext, E.inOut), en = Math.floor(ep * EXT_N) * 6; extMesh.geometry.setDrawRange(0, en); extLane.geometry.setDrawRange(0, en); extMesh.visible = extLane.visible = en > 0;
    laneMat.opacity = 0.85 * (1 - 0.6 * alone); }
  const flipT = [T.fuel, T.garage, T.food, T.beds];
  POSTS.forEach((p, i) => { const rise = E.outBack(ramp(t, T.posts[0] + i * 0.15, T.posts[0] + i * 0.15 + 0.35)); p.visible = rise > 0.01; p.scale.set(1, Math.max(0.001, rise), 1);
    const fl = E.inOut(ramp(t, flipT[i], flipT[i] + 0.3)); p.userData.disc.rotation.set(-0.45, Math.PI * (1 - fl), 0); p.userData.disc.scale.setScalar(1 + 0.25 * pulse(t, flipT[i], 0.45)); });
  // --- cars: car 0 appears at the start, laps once past the posts, laps faster with two more cars, then drives to the star
  CARS.forEach((car, k) => { let vis, u = carU(k, t);
    if (k === 0) { vis = t >= T.carIn; const s = E.outBack(ramp(t, T.carIn, T.carIn + 0.3)); car.scale.setScalar(Math.max(0.001, s));
      if (t >= T.ext[0] - 0.2 && t < T.alone[0] + 0.4) { const e = ramp(t, ...T.drive, E.inOut); placeCar(car, EXT.getPointAt(Math.max(0.001, e * 0.97)), EXT.getTangentAt(Math.min(0.999, Math.max(0.001, e * 0.97)))); }
      else placeCar(car, LOOP.getPointAt(((u % 1) + 1) % 1), LOOP.getTangentAt(((u % 1) + 1) % 1)); }
    else { const pin = T.carsMore[0] + (k - 1) * 0.35, s = E.outBack(ramp(t, pin, pin + 0.3)); vis = t >= pin; car.scale.setScalar(Math.max(0.001, s)); const uu = ((u % 1) + 1) % 1; placeCar(car, LOOP.getPointAt(uu), LOOP.getTangentAt(uu)); }
    car.visible = vis && cl < 1; car.position.y = 0.003 + (vis ? 0.002 * Math.abs(Math.sin(t * 22 + k)) : 0); });
  // --- trip trail: brightens with each lap; a glow follows each car
  { const col = trailGeo.attributes.color.array, base = 0.08 + 0.5 * ramp(t, ...T.laps) + 0.2 * ramp(t, T.reason, T.reason + 0.6) - 0.25 * alone, on = t >= T.lap1[0] ? 1 : 0;
    const us = CARS.map((car, k) => (car.visible ? ((carU(k, t) % 1) + 1) % 1 : -9));
    for (let i = 0; i < TRAIL_N; i++) { const s = i / TRAIL_N; let g = 0; for (const u of us) { const d = Math.min(Math.abs(s - u), 1 - Math.abs(s - u)); g = Math.max(g, Math.exp(-(d * d) / 0.0012)); }
      const b = on * Math.max(0, Math.min(1, base * (t < T.laps[0] ? clamp((carU(0, t) - s) * 4 + 0.2) : 1) + 0.8 * g)); col[i * 3] = 0.5 * b; col[i * 3 + 1] = 0.9 * b; col[i * 3 + 2] = 0.86 * b; }
    trailGeo.attributes.color.needsUpdate = true; trail.visible = on > 0 && cl < 1; }
  // --- star over the far restaurant
  { const sp = E.outBack(ramp(t, T.star, T.star + 0.35)); starPin.visible = sp > 0.01 || t >= T.star; starPin.scale.setScalar(Math.max(0.001, sp)); starPin.userData.star.rotation.y = 0.6 * Math.sin(t * 1.5);
    M.star.emissiveIntensity = 0.4 + 0.6 * pulse(t, T.star, 0.6) + 0.5 * pulse(t, T.reason, 0.8); starGlow.material.opacity = (0.5 + 0.3 * pulse(t, T.star, 0.6)) * sp * (1 - 0.6 * alone); starGlow.visible = sp > 0.01; }
  // --- tyres: nudge on "tyre company"; spins as the miles roll; tread wears; the worn tyre rolls out to the right while the new one drops in
  // from just above the frame (no empty plinth; centres stay > 2 outer radii apart), landing with a squash on T.swap[1]
  { const sw = ramp(t, T.swap[0], T.swap[0] + 0.4, E.inOut), wear = ramp(t, ...T.wear, E.inOut), roll = ramp(t, ...T.spin);
    const spinA = -(0.25 * pulse(t, T.tyreNudge, 0.5) + 26 * roll * roll + (t > T.spin[1] ? 0 : 0)), outX = 0.6 * sw;
    tyre.position.set(TYRE_AT.x + outX + 0.012 * pulse(t, T.tyreNudge, 0.5), TYRE_AT.y, TYRE_AT.z); tyre.userData.spin.rotation.z = spinA - outX / (TY_R + TY_TUBE); tyre.visible = sw < 0.999;
    tyre.userData.blocks.forEach((b) => { const s = 1 - 0.85 * wear; b.scale.y = Math.max(0.05, s); b.position.y = TY_R + TY_TUBE + 0.002 - 0.01 * (1 - s); });
    const d0 = T.swap[0] + 0.15, DH = 0.34, dropT = clamp((t - d0) / (T.swap[1] - d0)), dropY = t < d0 ? DH : (dropT < 1 ? DH * (1 - dropT * dropT) : 0) + 0.02 * squash(t, T.swap[1], 0.6); spare.position.set(TYRE_AT.x, TYRE_AT.y + dropY, TYRE_AT.z); spare.userData.spin.rotation.z = 0; spare.visible = t >= d0;
    placeShadow(tyreSh, tyre.position.x, TYRE_AT.z, 0, 0.11, 0.04, tyre.visible ? 0.9 : 0); placeShadow(spareSh, spare.position.x, TYRE_AT.z, 0, 0.11, 0.04, spare.visible ? 0.9 : 0); }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lTrips", T.tripsLab); lab("lWear", T.wearLab); lab("lJourney", T.journeyLab); lab("lReason", T.reasonLab);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

