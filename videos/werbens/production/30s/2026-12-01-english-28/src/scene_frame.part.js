// ------------------------------------------------------------------ camera: the street (this episode's choreography): low 3/4 on the
// shuttered store → rise for the 143-store panel → over the roof to the back-door trail → down to the date rail on the road → lateral
// dolly along the busy shopfronts to the closed door → behind the press → up over the roof to the mountains → the CLOSED sign → overview
const K = (p, t) => [p, t];
const F0 = K([0.03, 0.27, 1.25], [0.0, 0.135, -0.2]), H1 = K([0.03, 0.26, 1.12], [0.0, 0.13, -0.2]); // the dark store between lit neighbours, clear sky for the headline
const P1 = K([0.0, 0.42, 1.0], [0.0, 0.5, -0.25]), P2 = K([0.06, 0.85, 0.3], [0.02, 0.05, -0.72]), P2b = K([0.06, 0.83, 0.27], [0.02, 0.05, -0.72]); // high enough to see the staff on the trail past the roofs // panel below the label band; behind the store: back door, trail, rising range
const T1 = K([0.08, 0.36, 0.72], [0.0, 0.04, 0.12]), T1b = K([0.08, 0.35, 0.7], [0.0, 0.04, 0.12]); // the rail runs up the frame from OCT 26 to the closed door
const S1 = K([-0.48, 0.12, 0.36], [-0.36, 0.12, -0.22]), S2 = K([0.06, 0.13, 0.45], [0.0, 0.13, -0.22]), S2b = K([0.06, 0.13, 0.43], [0.0, 0.13, -0.22]);
const N1 = K([0.1, 0.38, 0.85], [0.0, 0.1, 0.05]), N1b = K([0.1, 0.37, 0.82], [0.0, 0.1, 0.05]);
const M1 = K([0.32, 0.62, 0.3], [0.04, 0.16, -0.8]), M2 = K([0.3, 0.6, 0.22], [0.05, 0.18, -0.82]); // over the roofs: trailhead sign, trail, people on the slope
const Q1 = K([0.05, 0.16, 0.38], [0.0, 0.14, -0.18]), Q1b = K([0.05, 0.17, 0.4], [0.0, 0.14, -0.18]);
const OV = K([0.0, 0.95, 1.05], [0.0, 0.15, -0.55]), OVb = K([0.0, 0.92, 1.0], [0.0, 0.15, -0.55]);
const CTAV = K([0, 0.28, 1.3], [0, 0.098, 0]), CTAV2 = K([0, 0.28, 1.26], [0, 0.098, 0]);
const CAMS = [[0, ...F0], [3.6, ...H1], [5.3, ...P1], [6.7, ...P1], [7.7, ...P2], [8.6, ...P2b], [9.3, ...T1], [11.25, ...T1b], [11.9, ...S1], [14.15, ...S2], [14.6, ...S2b],
  [15.5, ...N1], [17.4, ...N1b], [18.5, ...M1], [22.3, ...M2], [23.0, ...Q1], [23.9, ...Q1b], [25.4, ...OV], [26.2, ...OVb], [26.75, ...CTAV], [30, ...CTAV2]];
function cameraAt(t) { if (THUMB) return { pos: v3(...F0[0]), tgt: v3(...F0[1]) };
  let i = CAMS.findIndex((k) => k[0] > t); if (i < 0) i = CAMS.length; if (i === 0) i = 1;
  const a = CAMS[Math.min(i - 1, CAMS.length - 1)], b = CAMS[Math.min(i, CAMS.length - 1)], u = a === b ? 0 : E.inOut(clamp((t - a[0]) / (b[0] - a[0])));
  return { pos: v3(...a[1].map((v, k) => lerp(v, b[1][k], u))), tgt: v3(...a[2].map((v, k) => lerp(v, b[2][k], u))) }; }
const tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3(), ID_Q = new THREE.Quaternion();
const arc = (a, b, u, h) => a.clone().lerp(b, u).add(v3(0, h * Math.sin(Math.PI * u), 0));
const swing = (t, t0, a = 0.3) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 3) * Math.sin((t - t0) * 9));
const staffU = (i, t) => 0.5 * E.inOut(clamp((t - T.walk[0] - i * 0.25) / (T.walk[1] - T.walk[0] - 0.75))) + 0.12 * ramp(t, T.people[0], T.people[1] + 1.5) ;

// ------------------------------------------------------------------ frame
function frame(t) {
  if (THUMB) t = 0; // the thumbnail IS frame 0
  const c = cameraAt(t); camera.position.copy(c.pos); camera.lookAt(c.tgt); camera.updateMatrixWorld();
  key_.position.set(c.tgt.x - 0.95, 2.35, c.tgt.z + 1.75); key_.target.position.set(c.tgt.x, 0.05, c.tgt.z); key_.target.updateMatrixWorld();
  const cl = ramp(t, ...T.ctaClear, E.inOut); stage.position.y = -0.4 * cl; stage.visible = cl < 0.999;
  key_.intensity = 8; hero.intensity = 0; heroC.intensity = 0;

  // --- shopfronts: SALE signs blink on "Black Friday" and flash during the surge; the queues surge toward the doors
  const surge = win(t, T.surge[0], T.spot + 0.4, 0.3, 0.5);
  saleMats.forEach((m, i) => { m.opacity = 0.75 + 0.25 * Math.max(pulse(t, T.blackFriday + i * 0.05, 0.35), surge * (0.5 + 0.5 * Math.sin(t * 14 + i * 2))); });
  shops.forEach((g) => { if (g.userData.glow) g.userData.glow.material.opacity = 0.3 + 0.25 * surge; });
  queues.forEach((p, k) => { const b = p.userData.base, q = p.userData.k; p.position.set(b.x + 0.004 * Math.sin(t * 2 + k), b.y + 0.004 * Math.abs(Math.sin(t * (surge > 0.01 ? 16 : 3) + k)) * (0.3 + surge), b.z - 0.022 * surge * (1 - q * 0.12)); });
  // --- the shuttered store: the CLOSED sign swings on "close"; the shutter drops its last bit on "shut"; spotlight on "closed";
  // the sign turns to show the mountain on "say why"
  signG.rotation.z = swing(t, T.closeT, 0.25) + swing(t, T.why, 0.12); signBody.rotation.y = Math.PI * E.inOut(ramp(t, T.why, T.why + 0.5));
  shutter.position.y = 0.0675 + 0.012 * (1 - ramp(t, T.shut - 0.12, T.shut, E.in)) + 0.003 * squash(t, T.shut, 0.6);
  { const sp = ramp(t, T.spot, T.spot + 0.35, E.out2) * (1 - ramp(t, 25.2, 26.0)); spotMat.opacity = 0.12 * sp; spotCone.visible = sp > 0.01; spotPool.material.opacity = 0.55 * sp; spotPool.visible = sp > 0.01; }

  // --- 143-store panel: rises on "143", every store goes dark on "stores", then sinks into the shuttered store
  { const up = 0.12 + 0.88 * E.outBack(ramp(t, ...T.panel)) * (t >= T.panel[0] ? 1 : 0), away = ramp(t, ...T.panelAway, E.inOut), s = Math.max(0.001, up * (1 - away)); PANEL.visible = t >= T.panel[0] && t < T.panelAway[1];
    PANEL.scale.setScalar(s); PANEL.position.y = lerp(lerp(0.28, 0.46, E.out(ramp(t, ...T.panel))), 0.27, away); // grows up out of the roof
    for (let j = 0; j < NSTORE; j++) { const p = iconPos(j), d = Math.hypot(j % 13 - 6, Math.floor(j / 13) - 5) / 8.5, off = ramp(t, T.panelOff[0] + d * 0.55, T.panelOff[0] + d * 0.55 + 0.12);
      tmpM.compose(p, ID_Q, tmpS.set(1, 1, 1)); storeIcons.setMatrixAt(j, tmpM); storeIcons.setColorAt(j, tmpCol.copy(ICON_ON).lerp(ICON_OFF, off));
      tmpM.compose(p.clone().add(v3(0, 0.012, 0)), ID_Q, tmpS.set(1, 1, 1)); roofIcons.setMatrixAt(j, tmpM); }
    storeIcons.instanceMatrix.needsUpdate = true; storeIcons.instanceColor.needsUpdate = true; roofIcons.instanceMatrix.needsUpdate = true; }

  { const ru = E.out(ramp(t, 7.35, 8.35)); range.position.y = -0.62 * (1 - ru); range.visible = ru > 0.001; } // the range rises on "go outside"
  // --- staff: out of the back door, coins on "paid", up the trail; the trail draws ahead of them
  { let lead = 0;
    staff.forEach((p, i) => { const out = ramp(t, 6.55 + i * 0.12, 6.85 + i * 0.12), u = staffU(i, t); lead = Math.max(lead, u); const pt = TRAIL.getPointAt(Math.max(0.0005, u)), tn = TRAIL.getTangentAt(Math.max(0.0005, u));
      p.visible = out > 0.01 && cl < 1; p.scale.setScalar(Math.max(0.001, out)); p.position.set(pt.x + (u < 0.01 ? (i - 1.5) * 0.03 : 0), pt.y + 0.004 * Math.abs(Math.sin(t * 12 + i)) * (u > 0.005 && u < 0.6 ? 1 : 0), pt.z); p.rotation.y = Math.atan2(tn.x, tn.z) + Math.PI;
      const co = coins[i], cp = pop(t, T.paid + i * 0.07, 0.25), cf = 1 - ramp(t, 7.45 + i * 0.04, 7.8 + i * 0.04); co.visible = cp > 0.01 && cf > 0.01 && cl < 1; // "paid": coins rise over the shuttered store's roof (the staff are inside)
      co.position.set((i - 1.5) * 0.045, 0.31 + 0.05 * ramp(t, T.paid + i * 0.07, T.paid + 0.9, E.out2), FRONT - SD / 2); co.scale.setScalar(0.04 * Math.min(1, cp)); co.material.opacity = cf; });
    const draw = Math.min(1, Math.max(ramp(t, T.walk[0] - 0.2, T.walk[0] + 0.3) * (lead + 0.12), ramp(t, T.people[0] - 0.5, T.people[0] + 0.9))); const n = Math.floor(draw * TRAIL_SEG) * 8 * 6;
    trailTube.geometry.setDrawRange(0, n); trailTube.visible = n > 0 && cl < 1; trailMat.opacity = 0.85 + 0.15 * pulse(t, T.join[0], 0.8); }

  // --- date rail: draws on the road; OCT 26 pops on "said"; the fill runs to NOV 27 on "a month ahead"; OCT 26 glows on "October"
  { const r = ramp(t, ...T.rail, E.out); railG.visible = r > 0.01 && cl < 1; railG.scale.set(1, 1, 1); railG.position.z = 0; ticks.forEach((tk, i) => { tk.visible = i / RL.n <= r + 0.001; });
    const oc = E.outBack(ramp(t, T.oct, T.oct + 0.3)), nc = E.outBack(ramp(t, T.nov, T.nov + 0.3)); octCard.scale.setScalar(Math.max(0.001, oc) * (1 + 0.08 * pulse(t, T.octGlow, 0.5))); novCard.scale.setScalar(Math.max(0.001, nc));
    const f = ramp(t, ...T.month, E.inOut), w = Math.max(0.0005, (RL.z0 - RL.z1) * f); railFill.scale.z = w; railFill.position.z = RL.z0 - w / 2; railFill.visible = f > 0.001;
    railMarker.position.set(RL.x, 0.012, RL.z0 - w); railMarker.material.opacity = 0.9 * win(t, T.month[0], T.month[1] + 0.3, 0.1, 0.3); railMarker.visible = railMarker.material.opacity > 0.01;
    ticks[1].scale.y = 1 + 1.5 * win(t, T.cards[0] - 0.3, 26, 0.2, 0.3); }

  // --- press: arrive from both sides on "national news"; camera flashes on "news"; news cards fly from the press to OCT 27 on "picked it up"
  press.forEach((p, i) => { const u = ramp(t, T.press[0] + i * 0.1, T.press[0] + 0.7 + i * 0.1, E.inOut); p.visible = u > 0.001 && cl < 1; p.position.copy(p.userData.from.clone().lerp(p.userData.to, u)); p.position.y += 0.004 * Math.abs(Math.sin(t * 14 + i)) * (u > 0 && u < 1 ? 1 : 0);
    p.rotation.y = 0; const fl = pulse(t, T.flash + i * 0.11, 0.18); p.userData.flash.material.opacity = fl; p.userData.flash.visible = fl > 0.01; });
  newsCards.forEach((g, i) => { const t0 = T.cards[0] + i * 0.12, u = ramp(t, t0, t0 + 0.42, E.inOut), src = press[i % press.length].position.clone().add(v3(0, 0.07, 0)), dst = v3(RL.x - 0.055 + (i % 2) * 0.11, 0.04 + Math.floor(i / 2) * 0.06, tickZ(1) - 0.012);
    g.visible = u > 0.001 && cl < 1; g.position.copy(arc(src, dst, u, 0.08)); g.rotation.set(-0.2 * u, 0.15 * (i % 2 ? -1 : 1) * u, 0.05 * (i % 2 ? 1 : -1)); g.scale.setScalar(Math.max(0.001, lerp(0.4, 1, u))); });

  // --- mountain: people appear along the trail on "people"; plan bubbles pop on "share their plans"; they hop on "a way to join"
  { for (let i = 0; i < NPEOPLE; i++) { const pp = peoplePos[i], at = T.people[0] + ((pp.u - 0.18) / 0.8) * (T.people[1] - T.people[0]), s = Math.min(1, pop(t, at, 0.25)), hop = 0.012 * Math.max(0, Math.sin(Math.PI * clamp((t - T.join[0] - pp.u * 0.9) / 0.35)));
      tmpM.compose(v3(pp.p.x, pp.p.y + hop, pp.p.z), ID_Q, tmpS.set(1, 1, 1).multiplyScalar(Math.max(0.0001, s))); people.setMatrixAt(i, tmpM); }
    people.instanceMatrix.needsUpdate = true; people.visible = t >= T.people[0] && cl < 1;
    bubbles.forEach((b, i) => { const s = Math.min(1, pop(t, T.plans[0] + i * 0.2, 0.3)) * (1 - ramp(t, 25.6, 26.1)); b.visible = s > 0.01 && cl < 1; b.position.copy(b.userData.at).add(v3(0, 0.006 * Math.sin(t * 3 + i), 0)); b.scale.setScalar(0.05 * s); });
    const tg = ramp(t, T.tag - 0.05, T.tag + 0.2); tagMat.color.set("#6B7C8C").lerp(new THREE.Color("#FFFFFF"), tg); tagGlow.material.opacity = 0.7 * tg * (0.6 + 0.4 * pulse(t, T.tag, 0.8)); tagGlow.visible = tg > 0.01 && cl < 1; }

  // --- CTA tile (app.werbens.com logo): pops up as the stage sinks
  const tu = clamp((t - T.tile[0]) / (T.tile[1] - T.tile[0])), ty = t < T.tile[0] ? 6 : tu < 1 ? lerp(0.03, 0, tu * tu) : 0, tg = Math.max(0.001, E.outBack(tu));
  tileCTA.visible = t >= T.tile[0]; tileCTA.position.set(0, ty, 0.05); const tsq = squash(t, T.tile[1], -0.14); tileCTA.scale.set(tg * (1 - tsq * 0.5), tg * (1 + tsq), tg * (1 - tsq * 0.5));
  for (const m of tileCTA.children) m.castShadow = ty < 0.25; placeShadow(tileSh, 0, 0.05, ty, 0.2, 0.06, tileCTA.visible ? 1 : 0);

  renderer.render(scene, camera);

  // ------------------------------------------------------------------ HUD: frame-0 headline, then one big brief label at a time
  { const o = THUMB ? 1 : 1 - ramp(t, ...T.headline, E.in); $("thumb").style.display = o > 0.01 ? "block" : "none"; $("thumb").style.opacity = String(o); }
  const lab = (id, w, y = 630) => hudAt($(id), [500, y], THUMB ? 0 : win(t, ...w, 0.18, 0.15), 0.85 + 0.15 * Math.min(1, pop(t, w[0], 0.3)));
  lab("lStores", [5.2, 7.05]); lab("lMonth", T.monthLab); lab("lNews", T.newsLab); lab("lOpp", T.payLab);
  const wd = THUMB ? 0 : ramp(t, T.lockup - 0.35, T.lockup + 0.15); $("lockup").style.opacity = String(wd); $("lockup").style.transform = `translate(-50%, ${(1 - E.out(wd)) * 20}px)`;
  const tgl = THUMB ? 0 : ramp(t, T.lockup + 0.1, T.lockup + 0.5); $("tagline").style.opacity = String(tgl); $("tagline").style.transform = `translate(-50%, ${(1 - E.out(tgl)) * 14}px)`;
  captions(t);
}

