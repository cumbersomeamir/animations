// ------------------------------------------------------------------ camera: the packing bench (this episode's choreography): close on the
// clamshell pack with the scissors stuck in its sealed rim → pull back as an open cardboard box rises beside it → crane up over 19 small
// boxes → push in: the clamshell splits off and the wire ties snap → high over the box: the product lies down, the lid closes, tear strip,
// recycling mark → seal and shipping label on the box; an extra box drops, stops and folds flat → crane back over a wall of shipping boxes
// that folds flat → close on your own taped package; the scissors fold away and the pull tab opens it → CTA. Frame 0 has two
// art-directed candidates (A: frontal, the whole pack with the scissors jammed in its rim; B: low 3/4 close-up from the right on the
// blades biting the rim); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.03, 0.492, 1.297], [0.03, 0.31, 0]), B: K([0.651, 0.395, 0.879], [0.05, 0.34, 0.02]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = K([0.025, 0.452, 1.2], [0.025, 0.24, 0]), H0b = push(H0, 0.97);
const H1 = K([0.05, 0.574, 1.497], [0.05, 0.26, 0.02]), H1b = push(H1, 0.98);
const S1 = K([0.03, 0.61, 1.411], [0.03, 0.24, 0.03]), S1b = push(S1, 0.96);
const CR = K([0.06, 2.474, 1.163], [0.06, 0.385, -0.3]), CRb = push(CR, 0.97);
const PC = K([-0.17, 0.421, 1.068], [-0.06, 0.235, 0.02]), PCb = push(PC, 0.95);
const BX1 = K([0.17, 1.092, 0.843], [0.17, 0.2, 0.04]), BX1b = push(BX1, 0.93);
const BXC = K([0.17, 0.893, 0.696], [0.17, 0.135, 0.06]), BXCb = push(BXC, 0.97); // closer once the lid is shut
const BX2 = push(BXC, 0.92), BX2b = push(BX2, 0.98);
const OV = K([0.17, 0.906, 0.97], [0.17, 0.23, 0.04]), OVb = push(OV, 0.98);
const WL = K([0.17, 1.583, 2.718], [0.17, 0.55, -0.12]), WLb = push(WL, 0.96);
const PKc = K([0.18, 0.779, 0.771], [0.18, 0.13, 0.05]), PKcb = push(PKc, 1.06); // eases back so the opened lid stays under the label
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.25, ...H0], [1.75, ...H0b], [2.75, ...H1], [3.9, ...H1b], [5.0, ...S1], [7.4, ...S1b], [8.55, ...CR], [9.3, ...CRb], [10.05, ...PC], [11.2, ...PCb],
  [12.35, ...BX1], [12.75, ...BX1b], [13.35, ...BXC], [15.0, ...BXCb], [15.7, ...BX2], [16.85, ...BX2b], [17.35, ...OV], [18.9, ...OVb], [20.1, ...WL], [22.15, ...WLb], [23.35, ...PKc], [26.2, ...PKcb], [26.9, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const qE = (x, y, z, o = "XYZ") => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
const qBasis = (d, n) => { const x = d.clone().normalize(), z = n.clone().sub(x.clone().multiplyScalar(n.dot(x))).normalize(), y = z.clone().cross(x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };

// ------------------------------------------------------------------ places and poses
const PK = v3(-0.06, 0.012, 0), PK_LEAN = -0.05;
const BXP = v3(0.17, 0, 0.06);
const PACK_REF = new THREE.Object3D(); // the pack's place without the sink, so the freed product does not follow the card down
const PROD_IN_BOX = v3(BXP.x, WT + PD / 2 + 0.001, BXP.z + 0.004);
const LID_OPEN = -1.9;
// scissors: jammed in the rim (blades pointing up-left into the right edge of the flange, rolled about the blade axis so the blades
// straddle the plastic); thrown onto the bench on "wrap"; back over your own package in the payoff
const SC_S = 1.1, SC_JAM_TIP = v3(PK.x + 0.1, PK.y + 0.21, 0.006), SC_JAM_G = Math.PI - 0.8, SC_JAM_Q = qE(0.9, 0, SC_JAM_G, "ZYX");
const SC_JAM_P = SC_JAM_TIP.clone().sub(v3(0.15 * SC_S * Math.cos(SC_JAM_G), 0.15 * SC_S * Math.sin(SC_JAM_G), 0));
const SC_FLOOR_P = v3(0.36, 0.006, 0.16), SC_FLOOR_Q = qE(-HALF, 0.5, 0, "ZYX");
const SC_HOV_P = v3(BXP.x + 0.115, BY + 0.105, BXP.z + 0.075), SC_HOV_Q = qBasis(v3(-0.11, -0.07, 0.025), v3(0, 0.67, 0.74));
const tmpQ = new THREE.Quaternion(), tmpV1 = v3(0, 0, 0);

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;

  // --- the pack: bites and slips shake it a little; "rage" shakes it hard; the shell splits off; the card sinks once the product is free
  const snipC = Math.max(...T.snips.map((s) => ramp(t, s, s + 0.1, E.in) * (1 - ramp(t, s + 0.16, s + 0.36, E.out))));
  const slip = T.snips.reduce((a, s) => a + pulse(t, s + 0.1, 0.22), 0), rg = t > T.rage ? Math.exp(-(t - T.rage) * 4.5) * Math.sin((t - T.rage) * 44) : 0;
  const cardOut = E.in(ramp(t, ...T.minisOut));
  { PACK.visible = cardOut < 1 && cl < 1; PACK.position.set(PK.x, PK.y - 0.45 * cardOut, PK.z - 0.1 * cardOut); PACK.rotation.set(PK_LEAN, 0, 0.012 * slip + 0.05 * rg); PACK.scale.setScalar(Math.max(0.001, 1 - 0.3 * cardOut));
    const s1 = ramp(t, T.split[0], T.split[0] + 0.24, E.out), s2 = ramp(t, T.split[0] + 0.14, T.split[1] + 0.12, E.in);
    SHELL.visible = s2 < 1; SHELL.rotation.set(1.15 * s1, 0.4 * s2, 0); SHELL.position.set(-0.2 * s2, (CB_H - FL_H) / 2 - 0.14 * s2, 0.0045 + 0.22 * s2); SHELL.scale.setScalar(Math.max(0.001, 1 - s2));
    const b2 = ramp(t, T.split[0] + 0.06, T.split[1] + 0.12, E.in); BACKP.visible = b2 < 1; BACKP.position.set(0.22 * b2, (CB_H - FL_H) / 2 - 0.1 * b2, -0.0045 - 0.14 * b2); BACKP.rotation.set(0, -0.7 * b2, 0); BACKP.scale.setScalar(Math.max(0.001, 1 - b2));
    PACK.updateMatrixWorld(); }

  // --- the product: in the pack → freed (pops forward) → lies down in the box → rides with the box until the lid is shut
  const freed = E.outBack(ramp(t, T.ties[1] + 0.04, T.ties[1] + 0.3)), ib = ramp(t, ...T.intoBox, E.inOut);
  PACK_REF.position.copy(PK); PACK_REF.rotation.set(PK_LEAN, 0, 0.012 * slip + 0.05 * rg); PACK_REF.updateMatrixWorld();
  const pIn = PACK_REF.localToWorld(PROD_IN_PACK.clone()).add(v3(0, 0, 0.05 * freed)), boxY = { y: 0 };
  { const hu = ramp(t, ...T.hop, E.lin); boxY.y = 0.065 * Math.sin(Math.PI * hu); }
  { const pb = PROD_IN_BOX.clone().add(v3(0, boxY.y, 0)), p = ib > 0 ? arc(pIn, pb, ib, 0.14) : pIn; PROD.position.copy(p);
    PROD.rotation.set(lerp(PK_LEAN, -HALF, ib), 0, 0.012 * slip + 0.05 * rg * (1 - ib)); PROD.visible = t < T.lid[1] + 0.05 && cl < 1; PROD.updateMatrixWorld();
    const pg = 0.7 * pulse(t, T.ties[1] + 0.04, 0.6); prodGlow.position.copy(p).add(v3(0, 0, -0.04)); prodGlow.material.opacity = pg; prodGlow.visible = pg > 0.01; }

  // --- wire ties: follow the product; each snaps at the front on "wire" / "ties" and its halves spring apart and drop
  ties.forEach((pair, k) => { const ts = T.ties[k], u = ramp(t, ts, ts + 0.42); pair.forEach((g, h) => { const sg = h ? 1 : -1; g.visible = u < 1 && PROD.visible && cl < 1; if (!g.visible) return;
    g.position.copy(PROD.localToWorld(v3(sg * 0.07 * E.out(u), g.userData.dy + 0.03 * Math.sin(Math.PI * Math.min(1, u * 1.4)) - 0.16 * u * u, 0.02 * u)));
    g.quaternion.copy(PROD.quaternion).multiply(qE(0, 0, -sg * 1.3 * u)); g.scale.setScalar(Math.max(0.001, 1 - ramp(u, 0.6, 1))); }); });

  // --- "rage": burst lines around the pack (camera-facing)
  { const ru = ramp(t, T.rage - 0.03, T.rage + 0.5, E.lin), o = THUMB ? 0 : Math.min(1, ru * 6) * (1 - ramp(ru, 0.45, 1)); burst.visible = o > 0.01 && cl < 1; if (burst.visible) { burst.position.copy(PACK.localToWorld(v3(0, 0.19, 0.06))); burst.quaternion.copy(camera.quaternion);
    burst.scale.setScalar(0.95 + 0.25 * E.out(ru)); burst.material.opacity = o; } }

  // --- scissors
  { let p, q = new THREE.Quaternion(), a = 0.55, vis = true;
    if (t < T.jam) { const sx = 0.012 * slip; p = SC_JAM_P.clone().add(v3(sx, -0.004 * slip, 0)); q.copy(SC_JAM_Q); a = 0.55 - 0.36 * snipC; }
    else if (t < T.scOut[1]) { const u = ramp(t, T.jam, T.jam + 0.5, E.out), o = E.in(ramp(t, ...T.scOut)); p = arc(SC_JAM_P, SC_FLOOR_P, u, 0.12).add(v3(0.6 * o, 0, 0)); q.copy(SC_JAM_Q).slerp(SC_FLOOR_Q, u); a = lerp(0.55, 0.9, u) - 0.5 * o;
      q.multiply(qE(0, 0, 2.2 * Math.sin(Math.PI * u) * (1 - u))); vis = o < 1; }
    else if (t >= T.scIn[0]) { const u = ramp(t, ...T.scIn, E.out), ex = ramp(t, T.fix + 0.1, T.fix + 0.48, E.in); p = arc(SC_HOV_P.clone().add(v3(0.5, 0.2, 0)), SC_HOV_P, u, 0.05).add(v3(0.32 * ex, -0.3 * ex * ex, 0.05 * ex)).add(v3(0, 0.006 * Math.sin(t * 7) * (1 - ex), 0));
      q.copy(SC_HOV_Q).multiply(qE(0, 0, 0.5 * (1 - u) - 1.8 * ex)); a = 0.7 * (1 - ramp(t, T.fix, T.fix + 0.12, E.in)); vis = ex < 1; }
    else vis = false;
    SC.visible = vis && cl < 1; if (SC.visible) { SC.position.copy(p); SC.quaternion.copy(q); SC.scale.setScalar(SC_S); scOpen(Math.max(0, a)); } }

  // --- the product's box: rises open on "launched"; glows; lid closes on "easy"; tear strip; recycling mark; hop; seal; label; slides out
  { const bi = ramp(t, ...T.boxIn), sw = E.in(ramp(t, ...T.swap)); BOX.visible = bi > 0 && sw < 1 && cl < 1;
    const lsq = squash(t, T.hop[1], 0.12) + squash(t, T.seal + 0.06, 0.06);
    BOX.position.set(BXP.x + 0.75 * sw, lerp(-0.1, 0, E.outBack(bi)) + boxY.y, BXP.z); BOX.scale.set(Math.max(0.001, E.outBack(bi)) * (1 + lsq * 0.4), Math.max(0.001, E.outBack(bi)) * (1 - lsq), Math.max(0.001, E.outBack(bi)) * (1 + lsq * 0.4));
    BOX.rotation.set(0, -0.12 * pulse(t, T.hop[0], 0.5) + 0.05 * sw, 0);
    BOX.userData.lid.rotation.x = lerp(LID_OPEN, 0, ramp(t, ...T.lid, E.inOut)) + 0.08 * squash(t, T.lid[1], 1);
    const tz = ramp(t, ...T.tear, E.inOut); BOX_TEAR.s.visible = tz > 0.001; BOX_TEAR.s.scale.x = Math.max(0.001, tz); BOX_TEAR.tab.visible = tz > 0.95; BOX_TEAR.s.material.emissiveIntensity = 0.9 + 1.2 * pulse(t, T.tear[1], 0.4); BOX_TEAR.tab.material.emissiveIntensity = BOX_TEAR.s.material.emissiveIntensity;
    show(recyMark, E.outBack(ramp(t, T.recycle, T.recycle + 0.22)) * (1 + 0.6 * (1 - ramp(t, T.recycle, T.recycle + 0.12))));
    const se = ramp(t, T.seal - 0.06, T.seal + 0.06, E.in); show(sealMark, se > 0 ? lerp(1.8, 1, se) : 0); sealMark.material.opacity = se;
    const la = ramp(t, T.label - 0.1, T.label + 0.12, E.in); shipLabel.visible = la > 0; shipLabel.position.y = WT + 0.001 + 0.07 * (1 - la); shipLabel.rotation.z = 0.6 * (1 - la); shipLabel.material.opacity = Math.min(1, la * 3);
    BOX.updateMatrixWorld();
    const bg = 0.8 * pulse(t, T.boxGlow - 0.05, 0.8) + 0.35 * pulse(t, T.boxIn[1] - 0.1, 0.4) + 0.6 * pulse(t, T.collapse[1] - 0.05, 0.7); boxGlow.position.copy(BOX.localToWorld(v3(0, 0.05, 0))); boxGlow.material.opacity = bg; boxGlow.visible = bg > 0.01 && BOX.visible;
    const rgw = 0.8 * pulse(t, T.recycle, 0.4); recyGlow.position.copy(recyMark.getWorldPosition(tmpV1)); recyGlow.material.opacity = rgw; recyGlow.visible = rgw > 0.01 && BOX.visible;
    const sgw = 0.9 * pulse(t, T.seal, 0.45); sealGlow.position.copy(sealMark.getWorldPosition(tmpV1)); sealGlow.material.opacity = sgw; sealGlow.visible = sgw > 0.01 && BOX.visible; }

  // --- 19 small boxes pop up in rows behind the bench on "19 products"; they sink when the product goes into its box
  { const mo = E.in(ramp(t, ...T.minisOut)); minis.forEach((m, i) => { const ts = T.minis[0] + i * 0.044, u = E.outBack(ramp(t, ts, ts + 0.26)); m.visible = u > 0.002 && mo < 1 && cl < 1;
    m.position.copy(MINI_POS[i]).add(v3(0, -0.12 * mo, 0)); m.scale.setScalar(Math.max(0.001, u * (1 - 0.4 * mo))); m.rotation.y = 0.08 * Math.sin(i * 1.7); }); }

  // --- the extra shipping box: swings in over the box, stops on "No", folds flat on "extra box" and slides away
  { const ui = ramp(t, ...T.overIn, E.out), fo = ramp(t, ...T.overFold, E.inOut), oo = E.in(ramp(t, ...T.overOut)); OVER.visible = ui > 0 && oo < 1 && cl < 1;
    const hov = arc(v3(BXP.x + 0.5, 0.2, BXP.z - 0.05), v3(BXP.x, 0.105, BXP.z), ui, 0.03), dn = t > T.overNo ? Math.exp(-(t - T.overNo) * 6) * Math.sin((t - T.overNo) * 30) : 0;
    const flat = v3(BXP.x - 0.3, 0.004, BXP.z - 0.04); OVER.position.copy(hov.clone().lerp(flat, fo)).add(v3(-0.4 * oo, 0, 0)); OVER.rotation.set(0, 0.4 * (1 - ui) + 0.25 * fo, 0.07 * dn * (1 - fo));
    const osq = squash(t, T.overNo, 0.1); OVER.scale.set(lerp(1, 1.3, fo) * (1 - oo) * (1 + osq * 0.3), Math.max(0.001, lerp(1, 0.05, fo) * (1 - osq) * (1 - oo)), Math.max(0.001, (1 - oo) * (1 + osq * 0.3))); }

  // --- the wall of shipping boxes: rises row by row on "counted"; folds flat on "avoided"
  { const span = T.wall[1] - T.wall[0] - 0.3, co = ramp(t, T.collapse[1] - 0.12, T.collapse[1] + 0.08); WALL.visible = t > T.wall[0] && co < 1 && cl < 1;
    if (WALL.visible) { const m4 = new THREE.Matrix4(), sc = v3(1, 1, 1), ps = v3(0, 0, 0), qq = new THREE.Quaternion();
      WALL_AT.forEach((w, i) => { const ts = T.wall[0] + (w.r / (WROWS - 1)) * span + w.c * 0.025, u = ramp(t, ts, ts + 0.28, E.out), cu = ramp(t, T.collapse[0] + (WROWS - 1 - w.r) * 0.018, T.collapse[0] + 0.3 + (WROWS - 1 - w.r) * 0.018, E.in);
        ps.copy(w.p).add(v3(0, 0.16 * (1 - u), 0)); ps.y = lerp(ps.y, 0.003 + w.r * 0.004, cu); ps.x += (w.c - 2) * 0.05 * cu; qq.setFromEuler(new THREE.Euler(0, w.ry * (1 - cu), 0));
        const s = Math.max(0.001, u * (1 - co)); sc.set(s * (1 + 0.3 * cu), Math.max(0.001, s * lerp(1, 0.05, cu)), s * (1 + 0.15 * cu)); m4.compose(ps, qq, sc); WALL.setMatrixAt(i, m4); });
      WALL.instanceMatrix.needsUpdate = true; } }

  // --- your own package: slides in taped shut; on "fix it" the tape peels off, the pull tab is pulled and the lid opens
  { const si = E.out(ramp(t, ...T.swap)); PKG.visible = si > 0 && cl < 1; PKG.position.set(lerp(BXP.x - 0.7, BXP.x, si), 0, BXP.z); PKG.rotation.set(0, 0.1 * (1 - si), 0);
    const to = ramp(t, ...T.tapeOff, E.in); pkgTape.forEach((m, k) => { m.visible = to < 1; m.scale.setScalar(Math.max(0.001, 1 - to)); m.userData.base ??= m.position.clone(); m.position.copy(m.userData.base).add(v3((k - 1) * 0.05 * to, 0.08 * to, 0.03 * to)); m.rotation.set(0.9 * to, 0, (k - 1) * 0.8 * to); });
    const ap = ramp(t, T.tapeOff[0] + 0.04, T.tapeOff[0] + 0.14), pu = ramp(t, ...T.pull, E.inOut), L = BX * 0.9; PKG_TEAR.s.visible = ap > 0 && pu < 0.98; PKG_TEAR.tab.visible = ap > 0 && pu < 1;
    PKG_TEAR.s.position.x = -BX * 0.45 + L * pu; PKG_TEAR.s.scale.set(Math.max(0.001, 1 - pu), Math.max(0.001, ap), 1); PKG_TEAR.tab.position.set(-BX * 0.45 - 0.02 + (L + 0.02) * pu, BY - 0.015, BZ / 2 + 0.0016 + 0.03 * pu); PKG_TEAR.tab.scale.setScalar(Math.max(0.001, ap));
    PKG.userData.lid.rotation.x = lerp(0, LID_OPEN * 0.6, ramp(t, ...T.lidOpen, E.outBack)); /* opens partway, tipped toward the camera: stays under the label and the caption band */ PKG.updateMatrixWorld();
    const pg = 0.85 * ramp(t, T.lidOpen[0], T.lidOpen[1]) * (1 - cl); pkgGlow.position.copy(PKG.localToWorld(v3(0, 0.06, 0))); pkgGlow.material.opacity = pg; pkgGlow.visible = pg > 0.01 && PKG.visible; }

  // --- 2008 / BY 2017 chips (camera space, under the subject)
  [[T.chip08, T.boxGlow + 1.2], [T.chip17, T.collapse[0] + 0.3]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, k ? 1690 : 1555, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("l19", T.lab19); lab("lNo", T.labNo); lab("l307", T.lab307); lab("lSc", T.labSc);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
