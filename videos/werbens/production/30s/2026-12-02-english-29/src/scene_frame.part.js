// ------------------------------------------------------------------ camera: the splash (this episode's choreography): the frozen moment
// → impact → pull back to the nominees → in on one nominee (clock + choice) → the named tag and the clock → the wall of public videos →
// the donation columns → crane over the nomination tree → CTA. Frame 0 has two art-directed candidates (A: low 3/4 hero shot; B: worm's-
// eye under the sheet); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const CAND = { A: K([0.16, 0.16, 0.62], [0.0, 0.215, 0.0]), B: K([0.04, 0.05, 0.36], [0.0, 0.27, -0.02]), A2: K([0.15, 0.2, 0.74], [0.0, 0.29, 0.0]), A3: K([0.14, 0.22, 0.82], [0.0, 0.31, 0.0]) };
const FRAME0 = "A3"; // winner of the phone-grid comparison (A refined: hook over clean dark, liquid leading edge) — context/45 §7
const F0 = CAND[Q.get("cand") || FRAME0], H1 = K([F0[0][0] * 0.9, F0[0][1] + 0.01, F0[0][2] * 0.92], F0[1]);
const P1 = K([0.05, 0.42, 0.95], [0.0, 0.12, -0.3]), P1b = K([0.04, 0.4, 0.9], [0.0, 0.12, -0.32]);
const N0 = K([-0.26, 0.25, 0.78], [-0.26, 0.11, -0.36]), N0b = K([-0.24, 0.16, 0.2], [-0.26, 0.11, -0.42]), N0c = K([-0.25, 0.155, 0.17], [-0.26, 0.11, -0.42]);
const V1 = K([0.0, 0.33, -0.2], [0.0, 0.32, -0.95]), V1b = K([0.0, 0.33, -0.24], [0.0, 0.32, -0.95]);
const C1 = K([0.75, 0.33, 0.78], [0.75, 0.27, -0.35]), C1b = K([0.74, 0.34, 0.74], [0.75, 0.28, -0.35]);
const T1 = K([0.75, 1.25, -0.61], [0.75, 0.0, -1.25]), T1b = K([0.75, 1.18, -0.65], [0.75, 0.0, -1.25]); // the fan runs up the portrait frame
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [1.2, ...H1], [2.6, ...H1], [4.6, ...P1], [7.0, ...P1b], [8.2, ...N0], [11.2, ...N0], [12.0, ...N0b], [14.7, ...N0c], [15.75, ...V1], [17.4, ...V1b],
  [18.2, ...C1], [21.6, ...C1b], [22.45, ...T1], [26.0, ...T1b], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), ID_Q = new THREE.Quaternion();
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const sheetFrame = (t) => { const f = ramp(t, ...T.fall, E.in); return { drop: 0.02 * f, on: t < T.impact }; };
BK.updateMatrixWorld(); shapeSheet(0, 1);

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- hook: the sheet falls the last few centimetres and lands on "bucket"; splash ring, puddle, droplets; the hero gets wet
  { const fall = ramp(t, ...T.fall, E.in), hit = t >= T.impact; const off = ramp(t, T.impact + 0.05, T.impact + 0.75, E.in); BK.position.copy(BK_AT).add(v3(0.32 * off, 0.006 * fall + 0.5 * off, 0.05 * off)); BK.rotation.set(1.95 + 0.25 * fall + 1.4 * off, 0.6 * off, 0.35 - 0.8 * off); BK.visible = off < 0.999; BK.updateMatrixWorld(); // the empty bucket flies off
    { const cu = ramp(t, T.impact, T.impact + 0.35, E.out), co = 0.75 * win(t, T.impact, T.impact + 0.38, 0.03, 0.22); crown.visible = co > 0.01; crown.material.opacity = co; crown.scale.set(0.034 + 0.05 * cu, 0.045 + 0.02 * cu, 0.034 + 0.05 * cu); crown.position.set(0, HEAD_Y - 0.005 + 0.02 * cu, 0);
      flash.position.set(0, HEAD_Y + 0.02, 0.02); flash.material.opacity = 0.9 * win(t, T.impact, T.impact + 0.35, 0.02, 0.3); flash.visible = flash.material.opacity > 0.01; }
    sheet.visible = !hit; if (!hit) shapeSheet(0.045 * fall, 1 + 0.25 * fall);
    const pos = sheetGeo.attributes.position; cubes.forEach((cu, i) => { const d = cu.userData; if (!hit) { const vi = Math.round((d.vx / (0.036 + 0.06 * d.u) + 1) / 2 * SHEET_V), ui = Math.round(d.u * SHEET_U), idx = ui * (SHEET_V + 1) + Math.max(0, Math.min(SHEET_V, vi));
        cu.position.set(pos.getX(idx), pos.getY(idx), pos.getZ(idx) + 0.004); cu.rotation.set(d.rot.x + t * 0.4, d.rot.y + t * 0.3, d.rot.z); cu.visible = true; }
      else { const dt = t - T.impact, a = i * 1.7; cu.position.set(Math.cos(a) * (0.03 + 0.18 * dt), Math.max(0.017, HEAD_Y + 0.02 + 0.25 * dt - 1.2 * dt * dt), Math.sin(a) * (0.03 + 0.15 * dt)); cu.rotation.x += 0.2; cu.visible = dt < 1.6 && cl < 1; } });
    for (let i = 0; i < NDROP; i++) { const d = DROP[i]; let p;
      if (!hit) { const u = 0.15 + 0.85 * ((i * 0.37) % 1), vv = ((i * 0.53) % 1) * 2 - 1, edge = Math.sign(vv) * (0.036 + 0.06 * u) * (1.05 + 0.15 * ((i * 0.29) % 1)); const mouth = BK.localToWorld(BK.userData.mouth.clone());
        p = v3(mouth.x + edge, mouth.y - 0.01 - (0.135 + 0.045 * fall) * u - 0.01 * ((i * 0.71) % 1), mouth.z + 0.045 * u - 0.03 * u * u + 0.02 * (((i * 0.43) % 1) - 0.5)); if (i > 60) p = null; }
      else { const dt = t - T.impact, sc = 1 + 2.2 * ramp(t, ...T.scatter, E.inOut); p = v3(d.v.x * dt * sc * 0.75, Math.max(0.014, HEAD_Y + 0.01 + d.v.y * 1.2 * dt - 1.1 * dt * dt + 0.3 * ramp(t, ...T.scatter) * d.r), d.v.z * dt * sc * 0.75); } // crown spray, then it scatters outward
      const vis = p && cl < 1 && (!hit || t < T.scatter[1] + 0.4); const s = vis ? d.s * (hit ? (1.9 - 0.7 * ramp(t, T.impact, T.impact + 0.8)) * (1 - 0.7 * ramp(t, T.scatter[0], T.scatter[1] + 0.4)) : 1) : 0.0001; tmpM.compose(p || v3(0, -1, 0), ID_Q, tmpS.set(s, s, s)); drops.setMatrixAt(i, tmpM); }
    drops.instanceMatrix.needsUpdate = true;
    splashRing.material.opacity = 0.8 * win(t, T.impact, T.impact + 0.7, 0.05, 0.5); splashRing.scale.setScalar(1 + 1.6 * ramp(t, T.impact, T.impact + 0.7, E.out)); splashRing.visible = splashRing.material.opacity > 0.01;
    puddle.material.opacity = 0.75 * ramp(t, T.impact, T.impact + 0.3) * (1 - ramp(t, 24, 26)); puddle.scale.setScalar(0.6 + 0.5 * ramp(t, T.impact, T.impact + 0.6, E.out));
    const wet = hit; heroP.userData.body.material = heroP.userData.head.material = wet ? M.heroWet : M.hero;
    heroP.scale.set(1 + 0.08 * squash(t, T.impact, 0.6) / 0.6, 1 - 0.12 * squash(t, T.impact, 0.6) / 0.6, 1 + 0.08 * squash(t, T.impact, 0.6) / 0.6);
    heroP.rotation.y = 0.35 * Math.sin((t - T.shake) * 30) * win(t, T.shake, T.shake + 0.5, 0.05, 0.3);
    fgDrops.forEach((s, i) => { s.material.opacity = 0.35 * (1 - ramp(t, 0.6, 1.6)); s.visible = s.material.opacity > 0.01; });
    backGlow.material.opacity = 0.22 * (1 - 0.5 * ramp(t, 3, 5)); }

  // --- nominees: ? marks glow in the dark at frame 0 (faint), name tags fly from the hero on "named", buckets appear on "who was next"
  NOM_AT.forEach((p, i) => { const q = 0.35 + 0.65 * win(t, T.whoNext + i * 0.1, 7.6, 0.2, 0.4); qMarks[i].material.opacity = THUMB || t < 0.5 ? 0.45 : q * (1 - ramp(t, 7.4, 7.8)) ; qMarks[i].visible = qMarks[i].material.opacity > 0.01 && cl < 1;
    qGlow[i].material.opacity = 0.25 * win(t, T.whoNext + i * 0.1, 7.8, 0.2, 0.4) + (t < 0.5 ? 0.08 : 0); qGlow[i].visible = qGlow[i].material.opacity > 0.01;
    const tu = ramp(t, T.named + i * 0.15, T.named + 0.5 + i * 0.15, E.inOut), src = v3(0.0, HEAD_Y, 0.03), dst = p.clone().add(v3(0, 0.072, 0.03));
    tags[i].visible = tu > 0.001 && cl < 1; tags[i].position.copy(arc(src, dst, tu, 0.12)); tags[i].scale.setScalar(Math.max(0.001, lerp(0.4, 1, tu) * (1 + (i === 0 ? 0.35 * pulse(t, T.nameGlow, 0.6) + 0.25 * pulse(t, T.personal, 0.5) : 0))));
    const bu = E.outBack(ramp(t, T.nomBuckets + i * 0.1, T.nomBuckets + 0.35 + i * 0.1)); nomBuckets[i].visible = bu > 0.01 && cl < 1 && t < 15.3; nomBuckets[i].scale.setScalar(Math.max(0.001, bu)); nomBuckets[i].position.copy(p).add(v3(0, 0.25 + 0.006 * Math.sin(t * 3 + i), 0)); });
  // --- the 24-hour ring around nominee 0; the choice pedestals
  { const rp = E.outBack(ramp(t, T.ring - 0.2, T.ring + 0.15)); ringG.visible = rp > 0.01 && cl < 1 && t < 15.3; ringG.scale.setScalar(Math.max(0.001, rp * (1 - 0.18 * ramp(t, T.deadline, T.urgent + 0.3, E.inOut))));
    const sw = clamp((t - T.ring) / (T.ringEnd - T.ring)), fast = ramp(t, T.deadline, T.urgent + 0.3); const ang = Math.PI * 2 * Math.min(0.999, sw * (0.55 + 0.45 * fast) + 0.4 * fast * ramp(t, T.deadline, T.ringEnd));
    sweep.geometry.dispose(); sweep.geometry = new THREE.RingGeometry(0.1, 0.117, 96, 1, HALF - ang, Math.max(0.0001, ang)); sweepMat.color.set(C.mint).lerp(new THREE.Color("#FFFFFF"), 0.6 * pulse(t, T.urgent, 0.5) + 0.3 * fast); }
  { const cp = E.outBack(ramp(t, T.choice, T.choice + 0.35)); for (const g of [pedL, pedR]) { g.visible = cp > 0.01 && cl < 1 && t < 12.2; g.scale.setScalar(Math.max(0.001, cp)); }
    choiceBucket.rotation.z = 0.25 * Math.sin((t - T.takeB) * 9) * win(t, T.takeB, T.takeB + 0.8, 0.05, 0.4); choiceGlow[0].material.opacity = 0.6 * win(t, T.takeB - 0.05, T.donate, 0.15, 0.3); choiceGlow[1].material.opacity = 0.6 * win(t, T.donate - 0.05, 12.0, 0.15, 0.4);
    choiceGlow.forEach((g) => (g.visible = g.material.opacity > 0.01 && t < 12.2)); const cd = ramp(t, T.donate, T.donate + 0.45, E.in); coinJ.position.y = lerp(0.16, 0.1, cd); coinJ.visible = cd < 0.999 && cp > 0.01; }

  // --- public video tiles rise into a wall; the next names pop under each
  vids.forEach((g, i) => { const u = ramp(t, T.vids[0] + i * 0.06, T.vids[0] + 0.6 + i * 0.06, E.inOut), src = NOM_AT[i % 3].clone().add(v3(0, 0.1, 0)); g.visible = u > 0.001 && cl < 1 && t < 18.3; // rise while the camera turns to the wall; gone before the columns
    g.position.copy(arc(src, VID_AT(i), u, 0.15)); g.scale.setScalar(Math.max(0.001, lerp(0.3, 1, u))); g.userData.mini.forEach((m, j) => { const s = E.outBack(ramp(t, T.nextNames[0] + i * 0.06 + j * 0.05, T.nextNames[0] + 0.25 + i * 0.06 + j * 0.05)); m.visible = s > 0.01; m.scale.setScalar(Math.max(0.001, s)); }); });

  // --- donation columns (same four weeks, a year apart; heights in proportion)
  { const on = ramp(t, 17.6, 18.2), sink = ramp(t, 21.95, 22.5, E.inOut); colG.visible = on > 0.001 && cl < 1 && sink < 0.999; colG.position.y = -0.55 * sink; // sinks as the fan grows behind it colG.scale.setScalar(Math.max(0.001, E.out(on)));
    const ha = COLMAX * (2.6 / 88.5) * E.outBack(ramp(t, T.colA, T.colA + 0.3)), hb = COLMAX * E.inOut(ramp(t, ...T.colB)); colA.scale.y = Math.max(0.001, ha); colA.position.y = 0.012 + ha / 2; colB.scale.y = Math.max(0.001, hb); colB.position.y = 0.012 + hb / 2;
    plateA.position.set(-0.08, 0.05 + ha, 0.0); plateA.visible = t >= T.colA; plateB.position.set(0.08, 0.05 + hb, 0.0); plateB.visible = t >= T.colB[0] + 0.1; datePlate.visible = t >= T.weeks - 0.1; }

  // --- payoff: the nomination tree grows by generation; links pulse on "every share"; a name tag and a clock at the root
  { const gen = (d) => ramp(t, T.tree[0] + (d - 1) * 0.42, T.tree[0] + (d - 1) * 0.42 + 0.45, E.out); const any = t >= 21.95 && cl < 1; // the root appears on "So"
    TREE.forEach((n, i) => { const s = (n.d === 0 ? (any ? 1 : 0) : gen(n.d)) * (n.d === 3 ? 0.6 : 1); tmpM.compose(n.p.clone().add(v3(0, 0.025 * Math.max(0.0001, s), 0)), ID_Q, tmpS.set(1, Math.max(0.0001, s), 1).multiplyScalar(Math.max(0.0001, s))); treePeople.setMatrixAt(i, tmpM); });
    treePeople.instanceMatrix.needsUpdate = true; treePeople.visible = any; links.visible = any; const lp = ramp(t, T.tree[0], T.tree[1]); links.geometry.setDrawRange(0, Math.floor(lp * (TREE.length - 1)) * 2); linkMat.opacity = 0.75 + 0.25 * pulse(t, T.share, 0.6);
    treeBuckets.forEach((b, i) => { b.visible = false; });
    const tg = E.outBack(ramp(t, T.tagT, T.tagT + 0.3)), ck = E.outBack(ramp(t, T.clockT, T.clockT + 0.3)); treeTag.visible = tg > 0.01 && any; treeTag.scale.setScalar(Math.max(0.001, tg * 1.6)); treeTag.position.copy(TREE_G).add(v3(-0.085, 0.06, 0.0)); treeTag.lookAt(camera.position);
    treeClock.visible = ck > 0.01 && any; treeClock.scale.setScalar(Math.max(0.001, ck * 1.6)); treeClock.position.copy(TREE_G).add(v3(0.085, 0.06, 0.0)); treeClock.lookAt(camera.position); treeClock.userData.hand.rotation.z = -(t - T.clockT) * 6; }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lHours", T.hoursLab); lab("lNamed", T.namedLab); lab("lTimes", T.timesLab); lab("lNext", T.payLab);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

