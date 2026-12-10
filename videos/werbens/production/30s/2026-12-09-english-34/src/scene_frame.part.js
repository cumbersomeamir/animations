// ------------------------------------------------------------------ camera: the pub table (this episode's choreography): close on two
// pints whose speech bubbles clash → a thick book drops between them → wide and low as two game birds race over the table → up over
// three reference books that open blank and topple → crane up over a room of pub tables, a question over each; down to the record book
// as the questions fly into it → push in: twin card boxes feed it fact cards; it shuts with a 1955 stamp → crane back as copies stack
// into a tower → back to the two pints: the book opens, the answer card pops up, both bubbles turn to a check → CTA. Frame 0 has two
// art-directed candidates (A: frontal, both pints and the clash between their bubbles; B: high 3/4 from the right, closer on the clash);
// ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0 below).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0, 0.55, 1.312], [0, 0.28, 0.04]), B: K([0.631, 0.695, 0.975], [0, 0.285, 0.04]) };
const FRAME0 = "A";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(CAND.A, 0.95), H1 = push(CAND.A, 1.12, 0.03), S1 = push(CAND.A, 0.9), S1b = push(CAND.A, 0.86);
const BR = K([0, 0.45, 1.35], [0, 0.24, 0]), BRb = push(BR, 0.97);
const RF = K([0, 0.782, 1.144], [0, 0.195, -0.06]), RFb = push(RF, 0.96);
const CR = K([0, 3.4, 1.25], [0, 0, -0.95]), CRb = push(CR, 0.95);
const CR2 = K([0, 1.293, 0.819], [0, 0.05, -0.02]), CR2b = push(CR2, 0.95);
const PI = K([0, 0.918, 1.149], [0, 0.13, -0.02]), PIb = push(PI, 0.94);
const TW = K([0.631, 1.22, 2.997], [0, 0.685, 0.03]), TWb = K([0.317, 1.22, 3.047], [0, 0.685, 0.03]);
const PO = K([-0.245, 0.579, 1.427], [0, 0.28, 0.04]), POb = push(PO, 0.95);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.45, ...F0], [1.3, ...H0], [1.62, ...H0], [2.5, ...H1], [2.75, ...H1], [4.0, ...S1], [4.6, ...S1b], [5.3, ...BR], [7.0, ...BRb], [7.6, ...RF], [9.1, ...RFb],
  [10.2, ...CR], [11.9, ...CRb], [12.7, ...CR2], [14.3, ...CR2b], [15.0, ...PI], [18.1, ...PIb], [19.4, ...TW], [22.5, ...TWb], [23.5, ...PO], [26.3, ...POb], [26.9, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const bez = (a, c, b, u) => a.clone().multiplyScalar((1 - u) ** 2).add(c.clone().multiplyScalar(2 * (1 - u) * u)).add(b.clone().multiplyScalar(u * u));
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));

// ------------------------------------------------------------------ places
const HB_AT = v3(0, TOP, 0.03), HB_OPEN = 1.75; // the cover opens to just past upright (clear of the left pint)
const PAGE_AT = v3(0.004, TOP + HT + 0.004, 0.03);
const BUB_X = 0.078, BUB_Y = 0.305, BUB_Z = 0.075;
const tmpV1 = v3(0, 0, 0), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0);

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  { const fw = win(t, 18.5, 23.0, 0.6, 0.5); scene.fog.near = 2.2 + 1.5 * fw; scene.fog.far = 6.0 + 2.0 * fw; } // the tower shot sits further back

  // --- the pints: a hop when the book lands; a small rock on every butt of the bubbles
  const allBumps = [...T.bumps, ...T.bumps2, ...T.bumps3], bumpP = Math.max(0, ...allBumps.map((s) => pulse(t, s - 0.1, 0.34)));
  glasses.forEach((g, i) => { g.visible = cl < 1; g.userData.inner.position.y = 0.003 + 0.014 * hop(t, T.drop[1], 0.26); g.rotation.z = (i ? -1 : 1) * 0.03 * bumpP; });

  // --- the speech bubbles: pressed together; butt on the beats; part for the falling book; fade out for the birds; return for the payoff
  { const sep = 0.8 * E.out(ramp(t, T.drop[0] - 0.14, T.drop[0] + 0.08)) * (1 - E.inOut(ramp(t, 2.25, 2.75))), sep2 = 0.5 * E.out(ramp(t, T.open2[0] - 0.05, T.open2[0] + 0.25));
    const outS = 1 - E.in(ramp(t, ...T.bubOut)), inS = E.outBack(ramp(t, ...T.bubIn)), s = THUMB || t < T.bubIn[0] ? outS : inS, calm = ramp(t, ...T.calm, E.inOut);
    bubbles.forEach((g, i) => { const sg = i ? 1 : -1; g.visible = s > 0.002 && cl < 1; if (!g.visible) return;
      const x = sg * (BUB_X + 0.1 * sep + 0.05 * sep2 + 0.025 * calm - 0.016 * bumpP), y = BUB_Y + 0.05 * hop(t, T.drop[1], 0.3) + 0.006 * Math.sin(t * 2.2 + i * 2) * (1 - bumpP) + 0.012 * calm * Math.sin(t * 5 + i);
      g.position.set(x, y, BUB_Z); g.quaternion.copy(camera.quaternion); g.rotateZ(-sg * (0.05 + 0.08 * bumpP - 0.05 * calm)); g.scale.setScalar(Math.max(0.001, s * (1 + 0.07 * bumpP)));
      const fl = calm < 0.5 ? 1 - 2 * calm : 2 * calm - 1; g.scale.x *= Math.max(0.02, fl); g.userData.a.visible = calm < 0.5; g.userData.b.visible = calm >= 0.5; g.userData.b.material.opacity = 1; }); // a card flip from the argument to a check
    const bo = (t < 0.12 ? 0.85 : 0.95 * bumpP) * (t >= T.bubOut[0] && t < T.bubIn[0] ? 0 : 1) * (1 - calm); burst.visible = (THUMB || bo > 0.01) && cl < 1;
    if (burst.visible) { burst.position.set(0, BUB_Y + 0.004, BUB_Z + 0.03); burst.quaternion.copy(camera.quaternion); burst.material.opacity = THUMB ? 0.85 : bo; burst.scale.setScalar(1 + 0.45 * bumpP); burst.rotateZ(0.4 * bumpP); } }

  // --- the two game birds race over the table; the lead swaps on "fastest" and on "bird"
  { const u = ramp(t, ...T.birds, E.lin), on = t > T.birds[0] && t < T.birds[1] && cl < 1, lead = 0.045 * (1 - 2 * ramp(t, T.swaps[0] - 0.1, T.swaps[0] + 0.25, E.inOut) + 2 * ramp(t, T.swaps[1] - 0.1, T.swaps[1] + 0.25, E.inOut));
    birds.forEach((g, k) => { g.visible = on; if (!on) return; const x = lerp(-0.5, 0.52, u) + (k ? -lead : lead);
      g.position.set(x, 0.235 + (k ? 0.04 : 0) + 0.012 * Math.sin(t * 9 + k * 2), k ? -0.07 : 0.02); g.rotation.set(0, 0, 0.06 * Math.sin(t * 9 + k * 2 + 1)); g.scale.setScalar(1.4);
      g.userData.wing.rotation.x = 1.3 + 1.15 * Math.sin(t * 26 + k * 1.7); g.userData.st.material.opacity = 0.7 * Math.min(1, u * 8) * (1 - ramp(u, 0.9, 1)); }); }

  // --- three reference books: pop up on "reference", open on a blank question page, close and topple
  refs.forEach((g, i) => { const pin = E.outBack(ramp(t, T.refIn[0] + i * 0.08, T.refIn[0] + 0.26 + i * 0.08)), fall = E.in(ramp(t, T.refFall[0] + 0.1 + i * 0.06, T.refFall[0] + 0.38 + i * 0.06)), gone = ramp(t, T.refFall[1] - 0.05, T.refFall[1] + 0.25);
    g.visible = pin > 0.002 && gone < 1 && cl < 1; if (!g.visible) return; g.position.copy(REF_POS[i]).add(v3(0, -0.06 * gone, 0)); g.scale.setScalar(Math.max(0.001, pin * (1 - gone)));
    g.rotation.set(-HALF * fall * 0.98, (i - 1) * -0.18, 0); const op = E.out(ramp(t, T.refOpen[i], T.refOpen[i] + 0.22)) * (1 - E.in(ramp(t, T.refFall[0] - 0.08 + i * 0.04, T.refFall[0] + 0.1 + i * 0.04)));
    g.userData.hinge.rotation.y = -1.95 * op; });

  // --- the record book: drops between the pints on "book"; glows on "records" / "idea"; opens; fills; shuts; 1955 stamp; opens again
  { const dr = ramp(t, ...T.drop, E.in), lsq = squash(t, T.drop[1], 0.16) + squash(t, T.close1[1], 0.08) + squash(t, T.idea + 0.25, 0.06);
    HB.visible = t >= T.drop[0] && cl < 1; HB.position.copy(HB_AT).add(v3(0, 0.4 * (1 - dr) + 0.05 * hop(t, T.idea, 0.25), 0)); HB.rotation.set(0.9 * (1 - dr), 0, -0.55 * (1 - dr));
    const hin = E.out(ramp(t, T.drop[0], T.drop[0] + 0.1)); HB.scale.set((1 + lsq * 0.4) * hin, Math.max(0.001, (1 - lsq) * hin), (1 + lsq * 0.4) * hin); // appears below the caption band, then drops
    const o1 = E.outBack(ramp(t, ...T.open1)) * (1 - E.in(ramp(t, ...T.close1))), o2 = E.outBack(ramp(t, ...T.open2)); HB_COVER.rotation.z = HB_OPEN * Math.max(o1, o2);
    const fill = ramp(t, T.cards[0] + 0.2, T.cards[1] + 0.1); HB_PAGE[1].material.opacity = fill; HB_PAGE[1].visible = fill > 0; HB_PAGE[0].material.opacity = 1;
    const st = ramp(t, T.stamp - 0.06, T.stamp + 0.06, E.in); HB_STAMP.visible = st > 0; HB_STAMP.scale.setScalar(lerp(1.8, 1, st)); HB_STAMP.material.opacity = st;
    HB.updateMatrixWorld();
    const g = 0.75 * pulse(t, T.recGlow - 0.05, 0.6) + 0.9 * pulse(t, T.idea - 0.05, 0.7) + 0.35 * pulse(t, T.suck[1] - 0.15, 0.6) + 0.6 * pulse(t, T.stamp, 0.5) + 0.5 * pulse(t, T.open2[0], 0.5);
    hbGlow.position.copy(HB.localToWorld(v3(0, 0.05, 0))); hbGlow.material.opacity = g; hbGlow.visible = g > 0.01 && HB.visible;
    const a = E.outBack(ramp(t, ...T.ans)); ANS.visible = a > 0.002 && cl < 1; if (ANS.visible) { ANS.position.copy(PAGE_AT).add(v3(0, 0.004 + 0.07 * a + 0.004 * Math.sin(t * 4), 0.01)); ANS.quaternion.copy(camera.quaternion); ANS.rotateZ(0.05 * Math.sin(t * 3)); ANS.scale.setScalar(Math.max(0.001, a)); }
    const ag = 0.8 * pulse(t, T.ans[0], 0.6); ansGlow.position.copy(PAGE_AT).add(v3(0, 0.08, 0.01)); ansGlow.material.opacity = ag; ansGlow.visible = ag > 0.01 && cl < 1; }

  // --- a room of pub tables pops in around the hero table; a question over each; the questions fly into the open book (far tables' questions swing in round the sides: a straight zip from the top of the frame crossed the caption pill)
  { const out = E.in(ramp(t, ...T.tablesOut)); let any = false;
    PUB_AT.forEach((p, i) => { const ts = T.tables[0] + i * 0.09, u = E.outBack(ramp(t, ts, ts + 0.3)), s = Math.max(0.001, u * (1 - out)); if (u > 0.002 && out < 1) any = true;
      ps3.set(p.x, TOP / 2 - 0.05 * out, p.z); qq.identity(); sc3.set(s, s, s); m4.compose(ps3, qq, sc3); PUB_TOPS.setMatrixAt(i, m4);
      [-1, 1].forEach((sg, j) => { ps3.set(p.x + sg * 0.065 * s, TOP - 0.05 * out, p.z + 0.02 * sg); sc3.set(s * 0.8, s * 0.8, s * 0.8); m4.compose(ps3, qq, sc3); PUB_ST.setMatrixAt(i * 2 + j, m4); PUB_HD.setMatrixAt(i * 2 + j, m4); });
      const qb = qBubs[i], qu = E.outBack(ramp(t, T.qs[0] + i * 0.06, T.qs[0] + 0.26 + i * 0.06)), su0 = T.suck[0] + i * 0.05, su = ramp(t, su0, su0 + 0.42, E.inOut);
      qb.visible = qu > 0.002 && su < 1 && cl < 1; if (qb.visible) { const home = v3(p.x, 0.36 + 0.01 * Math.sin(t * 3 + i), p.z); qb.position.copy(p.z < 0 ? bez(home, v3((p.x > 0 ? 1 : -1) * 0.9, 0.4, -0.1), PAGE_AT, su) : arc(home, PAGE_AT, su, 0.25)); qb.quaternion.copy(camera.quaternion); qb.rotateZ(0.1 * Math.sin(i * 1.9)); qb.scale.setScalar(Math.max(0.001, qu * (1 - su * 0.85) * 1.9)); } });
    for (const im of [PUB_TOPS, PUB_ST, PUB_HD]) { im.visible = any && cl < 1; im.instanceMatrix.needsUpdate = true; } }

  // --- twin card boxes slide in on "twins"; one lights on "Norris", the other on "Ross"; fact cards fly into the book; out after the stamp
  { const ii = E.outBack(ramp(t, ...T.idxIn)), io = E.in(ramp(t, ...T.idxOut));
    idx.forEach((g, i) => { const sg = i ? 1 : -1; g.visible = ii > 0.002 && io < 1 && cl < 1; const lt = i ? T.idxR : T.idxN; if (!g.visible) { g.userData.glow.visible = false; return; }
      g.position.copy(IDX_POS[i]).add(v3(sg * (0.45 * (1 - ii) + 0.5 * io), 0.02 * hop(t, lt, 0.3), 0)); g.rotation.set(0, sg * 0.25, 0); g.scale.setScalar(Math.max(0.001, Math.min(1, ii) * (1 - io)));
      const gl = 0.85 * pulse(t, lt - 0.05, 0.7); g.userData.glow.position.copy(g.position).add(v3(0, 0.06, 0)); g.userData.glow.material.opacity = gl; g.userData.glow.visible = gl > 0.01; });
    cards.forEach((cd, j) => { const i = j % 2, ts = T.cards[0] + j * 0.14, u = ramp(t, ts, ts + 0.42, E.inOut); cd.visible = u > 0 && u < 1 && cl < 1; if (!cd.visible) return;
      const from = IDX_POS[i].clone().add(v3(0, 0.075, 0)), to = PAGE_AT.clone().add(v3((i ? 1 : -1) * 0.012, 0.002, 0.01 * (j % 3 - 1)));
      cd.position.copy(arc(from, to, u, 0.21)); cd.quaternion.copy(camera.quaternion); cd.rotateZ((i ? -1 : 1) * 0.5 * (1 - u)); cd.rotateX(-1.2 * ramp(u, 0.6, 1)); cd.scale.setScalar(Math.max(0.001, 1 - ramp(u, 0.85, 1))); }); }

  // --- copies stack into a tower on the record book from "1974" through "24 million"; they clear as the payoff starts
  { const span = T.tower[1] - T.tower[0], clr = t > T.towerOut[0]; let any = false;
    for (let i = 0; i < COPIES; i++) { const tl = T.tower[0] + span * Math.pow((i + 1) / COPIES, 0.7), u = ramp(t, tl - 0.24, tl, E.in), ou = ramp(t, T.towerOut[0] + (COPIES - 1 - i) * 0.008, T.towerOut[0] + 0.3 + (COPIES - 1 - i) * 0.008, E.in);
      const yl = TOP + HT * (i + 1) + HT / 2, ry = (hash(i, 51) - 0.5) * 0.3, dx = (hash(i, 52) - 0.5) * 0.012, dz = (hash(i, 53) - 0.5) * 0.01, lsq = squash(t, tl, 0.08);
      const s = u > 0 && ou < 1 ? 1 - ou : 0; if (s > 0) any = true; const dir = hash(i, 54) * 2 * Math.PI;
      ps3.set(HB_AT.x + dx + Math.cos(dir) * 0.5 * ou, yl + 0.2 * (1 - u) - 0.2 * ou * ou, HB_AT.z + dz + Math.sin(dir) * 0.3 * ou); qq.setFromEuler(new THREE.Euler(0.4 * ou, ry + 1.5 * ou, 0.6 * ou));
      sc3.set(Math.max(0.001, s * (1 + lsq * 0.3)), Math.max(0.001, s * (1 - lsq)), Math.max(0.001, s * (1 + lsq * 0.3))); m4.compose(ps3, qq, sc3); COPY.setMatrixAt(i, m4); }
    COPY.visible = any && cl < 1; COPY.instanceMatrix.needsUpdate = true; }

  // --- EARLY 1950s / 1954 / BY 1974 chips (camera space, under the subject)
  [[T.chip50, T.bubOut[0]], [T.chip54, T.qs[1] + 0.1], [T.chip74, T.lab24[1] - 0.1]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, k === 2 ? 1775 : 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } }); // BY 1974 sits under the tower's base

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lBird", T.labBird); lab("lNo", T.labNo); lab("lPub", T.labPub); lab("lTw", T.labTw); lab("l24", T.lab24); lab("lAns", T.labAns);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
