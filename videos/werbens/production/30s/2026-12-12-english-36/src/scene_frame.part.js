// ------------------------------------------------------------------ camera: the sketch studio (this episode's choreography): the two
// finished sketches side by side → they rewind to blank paper as the camera pulls back to the studio (two easels in front of a curtain)
// → the curtain opens on the woman and closes again → in on easel 1 as her own description is drawn → up over the curtain: a stranger
// meets her briefly and takes her seat → down to easel 2 as the stranger's description is drawn → the two hung side by side → crane up
// over a field of phone screens → down to the pair for the payoff → CTA. Frame 0 has two art-directed candidates (A: wider studio, both
// easels + curtain; B: tight frontal pair); ?cand=B renders B for the comparison; the delivered video and thumbnail use the winner (FRAME0).
const K = (p, t) => [p, t];
const push = (k, f, dy = 0) => K(k[0].map((v, i) => k[1][i] + (v - k[1][i]) * f + (i === 1 ? dy : 0)), k[1].map((v, i) => v + (i === 1 ? dy : 0)));
const CAND = { A: K([0.1, 0.62, 2.2], [0, 0.44, -0.1]), B: K([0, 0.46, 1.6], [0, 0.47, 0]) };
const FRAME0 = "B";
const CANDK = Q.get("cand") || FRAME0, F0 = CAND[CANDK];
const H0 = push(F0, 0.94);
const ST = K([0.25, 0.98, 2.4], [0, 0.31, -0.2]), STb = push(ST, 0.95);
const B1 = K([-0.24, 0.66, 1.22], [-0.15, 0.46, -0.12]), B1b = push(B1, 0.94);
const HI = K([0.05, 1.35, 0.55], [0, 0, -1.0]), HIb = push(HI, 0.97);
const B2 = K([0.24, 0.66, 1.22], [0.15, 0.46, -0.12]), B2b = push(B2, 0.95);
const SB = K([0, 0.5, 1.85], [0, 0.48, 0]), SBb = push(SB, 0.93);
const CR = K([0, 1.9, 2.3], [0, 0.1, -0.4]), CRb = K([0, 2.1, 2.45], [0, 0.08, -0.45]);
const PO = K([0, 0.5, 1.85], [0, 0.48, 0]), POb = push(PO, 0.94);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [0.3, ...F0], [2.95, ...H0], [3.95, ...ST], [7.55, ...STb], [8.45, ...B1], [10.95, ...B1b], [11.9, ...HI], [13.2, ...HIb],
  [13.95, ...B2], [15.0, ...B2b], [15.7, ...SB], [19.25, ...SBb], [21.0, ...CR], [23.9, ...CRb], [24.6, ...PO], [26.6, ...POb], [26.8, ...POb], [27.12, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB || t <= 0) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const TANF = Math.tan((camera.fov * Math.PI) / 360);
const camAt = (x, y, d) => camera.localToWorld(v3(((x / 1080) * 2 - 1) * d * TANF * (1080 / 1920), (1 - (y / 1920) * 2) * d * TANF, -d));
const show = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.001, s)); };
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const hop = (t, t0, d) => (t < t0 || t > t0 + d ? 0 : Math.sin(Math.PI * ((t - t0) / d)));
const wig = (t, t0, f = 28, d = 5) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f));
const face = (g, th) => g.rotation.set(0, th, 0);

// ------------------------------------------------------------------ places
const GAP = v3(0, 0.37, -0.12); // the voice through the curtain: description bubbles sit between the parted easels
const SEAT = v3(STOOL_AT.x, STOOL_H, STOOL_AT.z), MEET = v3(0.2, 0, -0.66), ASIDE = v3(-0.17, 0, -0.76), FRONT = v3(0, 0, 0.25), VIEW_AT = v3(0, 0, 0.32);
const tmpV1 = v3(0, 0, 0), m4 = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc3 = v3(1, 1, 1), ps3 = v3(0, 0, 0), col = new THREE.Color(), eu = new THREE.Euler(-0.55, 0, 0, "YXZ");
const prog = (t, i) => { const d = i ? T.draw2 : T.draw1; return t < T.rewind[0] ? 1 : t < d[0] ? 1 - ramp(t, ...T.rewind, E.inOut) : ramp(t, ...d, E.lin); };
const tipW = (i, p) => { const P = PORT[i], o = v3(0, 0, 0); for (let j = 0; j < 6; j++) { const [u, v] = tipAt(P, p * P.L - j * 0.006 * P.L); o.add(paperPt(i, u, v, 0.002)); } return o.multiplyScalar(1 / 6); };

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.7 * cl; stage.visible = cl < 0.999; stage.updateMatrixWorld();
  key_.intensity = 9; hero.intensity = 0; heroC.intensity = 0;
  // the crane shot: fog starts just behind the easels, so the far screens fade into the navy before they reach the caption band
  { const fw = win(t, 19.4, 24.4, 0.8, 0.3), dB = c.pos.distanceTo(v3(0, 0.3, 0)); scene.fog.near = lerp(2.2, dB + 0.15, fw); scene.fog.far = lerp(6.0, dB + 1.4, fw); }

  // --- the easels: part for the studio, slide back together to hang side by side; sketch 2 hops on "happier"
  const bx = 0.16 + 0.1 * ramp(t, ...T.part) - 0.1 * ramp(t, ...T.hang);
  easels.forEach((g, i) => { g.position.set((i ? 1 : -1) * bx, 0.016 * hop(t, T.happy, 0.3) * i, 0); g.updateMatrixWorld(true); setSketch(i, prog(t, i)); });

  // --- the curtain: closed at first; opens on "a forensic" (the woman is behind it); closes on "couldn't see"
  CURTAIN.scale.x = 1 - 0.8 * ramp(t, ...T.curtainOpen, E.inOut) + 0.8 * ramp(t, ...T.curtainClose, E.inOut);

  // --- the woman: on the stool behind the curtain; hops on "women"; turns to the stranger, steps aside for them; steps out in front of
  // the sketches on "accurate"; away for the payoff
  { const sw = ramp(t, ...T.swap, E.inOut), fr = t >= T.womanFront[0] - 0.05, s = fr ? E.outBack(ramp(t, ...T.womanFront)) * (1 - E.in(ramp(t, ...T.screensOut))) : t >= 3.4 ? 1 : 0;
    show(woman, s * (cl < 1 ? 1 : 0));
    if (woman.visible) { if (fr) { woman.position.copy(FRONT); face(woman, 0); }
      else { woman.position.copy(arc(SEAT, ASIDE, sw, 0.08)).add(v3(0, 0.025 * hop(t, T.womanHop, 0.3) + 0.015 * hop(t, T.meet, 0.25), 0)); face(woman, lerp(0, HALF, ramp(t, T.stranger[0] + 0.2, T.meet, E.inOut)) * (1 - sw) + 0.5 * sw); } } }
  // --- the stranger: pops up beside her on "stranger"; they meet; takes the stool and describes her
  { const s = E.outBack(ramp(t, ...T.stranger)) * (1 - E.in(ramp(t, ...T.screensOut))); show(stranger, s * (cl < 1 ? 1 : 0));
    if (stranger.visible) { const sw = ramp(t, ...T.swap, E.inOut); stranger.position.copy(arc(MEET, SEAT, sw, 0.1)).add(v3(0, 0.015 * hop(t, T.meet, 0.25), 0)); face(stranger, -HALF * (1 - sw)); } }
  // --- the quick clock on "briefly"
  { const s = E.outBack(ramp(t, T.clock[0], T.clock[0] + 0.15)) * (1 - E.in(ramp(t, T.clock[1] - 0.12, T.clock[1]))); show(CLOCK, 1.6 * s);
    if (CLOCK.visible) { CLOCK.position.set(0.02, 0.36, -0.72); CLOCK.quaternion.copy(camera.quaternion); CLOCK.userData.hand.rotation.z = -2 * Math.PI * ramp(t, T.clock[0] + 0.05, T.clock[1] - 0.1, E.inOut); } }

  // --- description bubbles: hers on "each woman", the stranger's on "described"
  [[T.bub1, T.bub1Out], [T.bub2, T.bub2Out]].forEach(([a, b], i) => { const s = E.outBack(ramp(t, ...a)) * (1 - E.in(ramp(t, ...b))), p = bubbles[i]; show(p, s);
    if (p.visible) { p.position.copy(GAP).add(v3(0, 0.006 * Math.sin(t * 3 + i), 0)); p.quaternion.copy(camera.quaternion); } });

  // --- the pencil: flies in on "artist", taps on "drew"; draws sketch 1 then sketch 2 (tip on the line being drawn); flies off
  { const rest = paperPt(0, 474, 600, 0.004), rest2 = paperPt(1, 474, 600, 0.004), inU = E.out(ramp(t, ...T.pencilIn)), offU = E.in(ramp(t, 15.0, 15.35));
    PENCIL.visible = inU > 0.001 && offU < 1 && cl < 1;
    if (PENCIL.visible) { let p;
      if (t < T.draw1[0] - 0.25) p = rest.clone().add(v3(0, 0.012 * hop(t, T.pencilTap - 0.1, 0.2), 0));
      else if (t < T.draw1[0]) p = rest.clone().lerp(tipW(0, 0.0001), ramp(t, T.draw1[0] - 0.25, T.draw1[0]));
      else if (t < T.draw1[1]) p = tipW(0, prog(t, 0));
      else if (t < T.draw2[0] - 0.3) p = tipW(0, 1).lerp(rest, ramp(t, T.draw1[1], T.draw1[1] + 0.25));
      else if (t < T.draw2[0]) p = arc(rest, tipW(1, 0.0001), ramp(t, T.draw2[0] - 0.3, T.draw2[0]), 0.05);
      else if (t < T.draw2[1]) p = tipW(1, prog(t, 1));
      else p = tipW(1, 1).lerp(rest2, ramp(t, T.draw2[1], T.draw2[1] + 0.2));
      p.add(v3(0.35, 0.3, 0.3).multiplyScalar(1 - inU)).add(v3(0.3, 0.4, 0.25).multiplyScalar(offU)); PENCIL.position.copy(p);
      const dr = (t > T.draw1[0] && t < T.draw1[1]) || (t > T.draw2[0] && t < T.draw2[1]) ? 1 : 0; PENCIL.rotation.set(0, 0, 0); PENCIL.quaternion.setFromUnitVectors(v3(0, 1, 0), PEN_DIR);
      PENCIL.rotateY(0.3 * Math.sin(t * 7) * dr); } }

  // --- number badges over the boards (hook, then on "Sketch one" / "Sketch two"); the ≠ sign on "different"
  badges.forEach((b, i) => { const tb = i ? T.badge2 : T.badge1, tb2 = i ? T.badge2b[0] : T.badge1b[0];
    const s = t < tb2 ? E.outBack(ramp(t, tb, tb + 0.25)) * (1 - E.in(ramp(t, ...T.badgesOut))) : E.outBack(ramp(t, tb2, tb2 + 0.25)) * (1 - E.in(ramp(t, 26.62, 26.8))); show(b, s * (1 + 0.12 * pulse(t, tb2 + 0.2, 0.3)) * (cl < 1 ? 1 : 0));
    if (b.visible) { b.position.copy(easels[i].position).add(v3(0, BY + PH / 2 + 0.05, 0.01)); b.quaternion.copy(camera.quaternion); } });
  { const s = E.outBack(ramp(t, ...T.neq)) * (1 - E.in(ramp(t, ...T.badgesOut))); show(NEQ, s * (1 + 0.1 * wig(t, T.neq[1], 30, 6))); if (NEQ.visible) { NEQ.position.set(0, BY, 0.05); NEQ.quaternion.copy(camera.quaternion); } }

  // --- proof: sketch 2 glows and sparkles on "more beautiful" (again on "happier"); a check on "accurate"
  { const g = 1.0 * win(t, T.sparkle[0], T.happy + 0.6, 0.2, 0.5) + 0.4 * pulse(t, T.happy, 0.5); sk2Glow.visible = g > 0.01 && cl < 1; sk2Glow.material.opacity = g;
    sk2Glow.position.copy(easels[1].position).add(v3(0, BY, -0.06));
    stars.forEach((st, j) => { const t0 = T.sparkle[0] + 0.07 * j + (j % 2) * 0.9, u = clamp((t - t0) / 0.55); show(st, u > 0 && u < 1 ? Math.sin(Math.PI * u) * (1.3 + 0.6 * hash(j, 2)) : 0);
      if (st.visible) { const a = (j / 9) * 2 * Math.PI + 0.4; st.position.copy(easels[1].position).add(v3(0.15 * Math.cos(a), BY + 0.17 * Math.sin(a), 0.03)); st.quaternion.copy(camera.quaternion); st.rotateZ(u * 1.5); } });
    const ck = E.outBack(ramp(t, ...T.check)) * (1 - E.in(ramp(t, ...T.screensOut))); show(CHECK, ck * (cl < 1 ? 1 : 0));
    if (CHECK.visible) { CHECK.position.copy(easels[1].position).add(v3(0.09, BY + 0.11, 0.03)); CHECK.quaternion.copy(camera.quaternion); } }

  // --- the views: phones pop up round the easels from "reported"; a wave lights them on "114 million views"; they sink for the payoff
  { const out = E.in(ramp(t, ...T.screensOut)), on = t > T.screens[0] && out < 1 && cl < 1, rw = T.wave[1] - T.wave[0];
    for (const im of [SCR_BODY, SCR_FACE]) im.visible = on;
    if (on) { SCR.forEach((p, i) => { const rn = clamp((p.r - 0.5) / 2.2), tc = T.screens[0] + (T.screens[1] - T.screens[0] - 0.3) * rn, s = Math.max(0.001, E.outBack(ramp(t, tc, tc + 0.3)) * (1 - out)) * p.s;
        const tl = T.wave[0] + rw * rn, lu = ramp(t, tl, tl + 0.2), y = -0.05 * out + 0.015 * hop(t, tl, 0.3);
        eu.y = p.ry; qq.setFromEuler(eu); ps3.set(p.x, y + 0.064 * s * Math.cos(0.55), p.z); sc3.set(s, s, s); m4.compose(ps3, qq, sc3); SCR_BODY.setMatrixAt(i, m4); SCR_FACE.setMatrixAt(i, m4);
        const v = 0.14 + 0.86 * lu; col.setRGB(v, v, v); SCR_FACE.setColorAt(i, col); });
      SCR_BODY.instanceMatrix.needsUpdate = true; SCR_FACE.instanceMatrix.needsUpdate = true; SCR_FACE.instanceColor.needsUpdate = true; } }

  // --- payoff: a "!" claim bursts on "claim it"; a viewer steps up and looks from one sketch to the other; compare arrows on "compare"
  { const s = E.outBack(ramp(t, ...T.claim)), bu = ramp(t, ...T.claimOut, E.lin), bs = bu < 0.35 ? 1 + 0.3 * E.out(bu / 0.35) : 1.3 * (1 - E.in((bu - 0.35) / 0.65)); // the claim swells, then bursts
    show(CLAIM, s * bs * (1 + 0.06 * wig(t, T.claim[1], 34, 7))); if (CLAIM.visible) { CLAIM.position.set(0, 0.585, 0.12); CLAIM.quaternion.copy(camera.quaternion); }
    puffs.forEach((pf, j) => { const u = ramp(t, T.claimOut[0] + 0.08, T.claimOut[0] + 0.5, E.out); show(pf, u > 0 && u < 1 ? 1 - u : 0);
      if (pf.visible) { const a = (j / 8) * 2 * Math.PI; pf.position.set(0.2 * u * Math.cos(a), 0.585 + 0.2 * u * Math.sin(a), 0.12); pf.scale.setScalar(Math.max(0.001, 1.6 * (1 - u))); pf.quaternion.copy(camera.quaternion); } });
    const v = E.outBack(ramp(t, ...T.viewer)); show(viewer, v * (cl < 1 ? 1 : 0));
    if (viewer.visible) { viewer.position.copy(VIEW_AT).add(v3(0, 0.014 * hop(t, T.arrows[0], 0.25), 0)); face(viewer, Math.PI + 0.46 * Math.cos(2 * Math.PI * ramp(t, ...T.look, E.lin)) * ramp(t, T.look[0] - 0.1, T.look[0] + 0.05)); }
    const a = E.outBack(ramp(t, ...T.arrows)) * (1 - ramp(t, T.ctaClear[0] - 0.1, T.ctaClear[0] + 0.1)); show(ARROWS, a);
    if (ARROWS.visible) { ARROWS.position.set(0.012 * Math.sin(t * 9), 0.545, 0.03); ARROWS.quaternion.copy(camera.quaternion); } }

  // --- DOVE · 2013 / UNILEVER · MAY 2013 chips (camera space, under the subject)
  [[T.chip13, 6.95], [T.chipMay, T.screensOut[0]]].forEach(([a, b], k) => { const s = E.outBack(ramp(t, a - 0.05, a + 0.22)) * (1 - E.in(ramp(t, b - 0.25, b)));
    const ch = chips[k]; show(ch, s * (1 + 0.1 * pulse(t, a + 0.25, 0.35))); if (ch.visible) { ch.position.copy(camAt(540, 1690, 1.0)); ch.quaternion.copy(camera.quaternion); } });

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lUnseen", T.labUnseen); lab("lHerself", T.labHerself); lab("lStranger", T.labStranger); lab("lBeaut", T.labBeaut); lab("lAcc", T.labAcc, 660); { const n = Math.round((114e6 * ramp(t, ...T.count, E.out)) / 1e5) * 1e5; $("l114").textContent = n.toLocaleString("en-US") + (t >= T.count[1] ? "+" : ""); } lab("l114", T.lab114); lab("lCompare", T.labCompare);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}
