# Progress

## Verified facts
- App: Meshline, `com.cumbersomeamir.meshline`, Android, Communication, free (0 INR), rated 12+, by Tensorblue AI (`assets/listing.json`).
- Listing description (the only feature source): "Private nearby messaging that keeps moving, even when the internet does not."
- Asset hashes match `03-assets.json`: icon `c80e7c20…23ef`, listing `b3df4726…f55f`.
- Icon palette (sampled pixels): background `#111714`, wave `#3157FF`, node `#F7F7F2`. Wave stroke width is 56/512 and node radius 21/512.
- Unknown and not claimed: transport tech, relay/multi-hop, encryption standard, metrics, pricing beyond free, testimonials.

## Creative decisions (30s production video)
- Stickman story: a Wi‑Fi sign physically breaks → two nearby people → short-range discovery rings → a thrown mesh line (icon geometry) → bubbles ride it → they walk while still linked → a high-five node becomes the logo → end card with the real icon and the CTA "Explore on Google Play".
- Coral only for offline. Blue only for Meshline.
- Phones are stylised glyph screens (no product UI claimed).
- Narration: local Kokoro-82M `af_heart` (Apache-2.0). Music and SFX are synthesised originals.
- Renderer: Node 22 + `@napi-rs/canvas` 1.0.11 → raw RGBA → FFmpeg libx264 (CRF 17). Remotion was avoided to sidestep company-license ambiguity.

## Completed (30s)
- Output: `videos/meshline/output/meshline-30s.mp4`, 30.000 s, 1080x1920, 30 fps, H.264 + AAC. sha256 `dbffaa2f8fb6dfe8e5f87f59a378b4964b41bf1933631c2ee81cfabe69c415e8`.
- Source: `videos/meshline/project/`. Docs: `storyboard.md`, `QA.md`, `LICENSES.md`. Evidence: `qa/`.
- Commands (from `videos/meshline/project`):
  - `scripts/setup.sh` (npm ci, venv, Kokoro download with sha256 check)
  - `PY=.cache/venv/bin/python scripts/build.sh`
  - `PY=python3 scripts/qa.sh`
- Checks: 900 frames, full decode clean, −15.7 LUFS, −1.6 dBTP, speech-band voice/bed ≥ +11 dB. Contact and boundary sheets inspected. 9 defects fixed (see `QA.md`).

## Unresolved
- Narration was not listened to by a human. It was verified by phonemes and level metrics only.

## Next
- 30s is delivered. The 15s text-message style test is tracked separately in `07-test-progress.md`.

## Production round 2026-11-03-round-02 (direct radio vs network route)
- Done. Output `production/30s/2026-11-03-round-02/meshline-30s-round02-01.mp4`, sha256 `365aa20e…f64c`. Details, sources, QA and next step are in `15-production-30s-round02-01.md`.

## Production 2026-11-03 Hindi batch 03 (airplane mode, Hindi)
- Done. Output `production/30s/2026-11-03-hindi-03/meshline-30s-hindi03-01.mp4`, sha256 `3fcc05cb…650a`. Details, the topic-swap reason, the Hindi voice decision, sources, QA and next step are in `16-production-30s-hindi03-01.md`.

## Production 2026-11-04 Hindi batch 04 (GPS without mobile data, offline maps)
- Done. Output `production/30s/2026-11-04-hindi-04/meshline-30s-hindi04-01.mp4`, sha256 `5239f66a…6a25`. Details, sources, QA and next step are in `17-production-30s-hindi04-01.md`.

## Production 2026-11-05-feedback-05 (Hindi, headphones behind a wall)
- Done. Output `production/30s/2026-11-05-feedback-05/meshline-30s-feedback05-01.mp4`, sha256 `7ba35b64…c5099`. Details in `18-production-30s-feedback05-01.md`.

## Production 2026-11-06-english-06 (English, sent vs delivered)
- Done. Output `production/30s/2026-11-06-english-06/meshline-30s-english06-01.mp4`, sha256 `336c3ff6…d5b5`. Details in `19-production-30s-english06-01.md`.

## Production 2026-11-06-english-07 (English, upload vs download)
- Done. Output `production/30s/2026-11-06-english-07/meshline-30s-english07-01.mp4`, sha256 `6994a049…7e65`. Details in `20-production-30s-english07-01.md`.

## Production 2026-11-07-english-08 (English, latency vs bandwidth)
- Done. Output `production/30s/2026-11-07-english-08/meshline-30s-english08-01.mp4`, sha256 `3a431ac4…3c2a`. Details in `21-production-30s-english08-01.md`.

## Production 2026-11-08-english-09 (English, packet loss and jitter)
- Done. Output `production/30s/2026-11-08-english-09/meshline-30s-english09-01.mp4`, sha256 `e6e5c16b…a6db`. Details in `22-production-30s-english09-01.md`.

## Production 2026-11-09-english-10 (English, full Wi-Fi bars but no internet)
- Done. Output `production/30s/2026-11-09-english-10/meshline-30s-english10-01.mp4`, sha256 `cc71097a…f6c9`. Details in `23-production-30s-english10-01.md`.

## Production 2026-11-09-english-11 (English, why a text gets through when a call won't)
- Done. Output `production/30s/2026-11-09-english-11/meshline-30s-english11-01.mp4`, sha256 `13bc1b0b…ac3e`. Details, the topic-swap reason, sources, QA and the empty queue are in `24-production-30s-english11-01.md`.

## Production 2026-11-11-english-12 (English, why concrete walls shrink Bluetooth range)
- Done. Output `production/30s/2026-11-11-english-12/meshline-30s-english12-01.mp4`, sha256 `f5b63c6b…1698`, plus a separate thumbnail. The new standing brief (story structure, pacing, captions x 100–900 / y 230–1500, thumbnail, CTA prerequisites) is persisted in `11-production-format.md` (feedback 2026-11-11). Details are in `25-production-30s-english12-01.md`.

## Production 2026-11-13-english-13 (English, how two phones talk with no SIM card)
- Done. Output `production/30s/2026-11-13-english-13/meshline-30s-english13-01.mp4`, sha256 `a4058778…7964`, plus a thumbnail. Details, sources, production notes (ETSI mirror, TTS "sim", no-logo glyph) are in `26-production-30s-english13-01.md`.

## Production 2026-11-14-english-14 (English, multipath dead spots)
- Done. Output `production/30s/2026-11-14-english-14/meshline-30s-english14-01.mp4`, sha256 `9a9802da…5a31`, plus a thumbnail. The topic change, sources, computed signal map and QA are in `27-production-30s-english14-01.md`.

## Production 2026-11-15-english-15 (English, one channel, many routers)
- Done. Output `production/30s/2026-11-15-english-15/meshline-30s-english15-01.mp4`, sha256 `c5ee6def…5d46`, plus a thumbnail equal to frame zero. The new first-frame rule is persisted in `11-production-format.md`. Details are in `28-production-30s-english15-01.md`.

## Production 2026-11-15-english-16 (English, frequency hopping)
- Done. Output `production/30s/2026-11-15-english-16/meshline-30s-english16-01.mp4`, sha256 `6f408725…7a1d`, plus a thumbnail equal to frame zero. The worker restarted after a usage-limit pause and the job resumed from the batch folder. Details are in `29-production-30s-english16-01.md`.

## Production 2026-11-15-english-17 (English, flood control)
- Done. Output `production/30s/2026-11-15-english-17/meshline-30s-english17-01.mp4`, sha256 `7c3afa1e…3d99`, plus a thumbnail equal to frame zero. Details are in `30-production-30s-english17-01.md`.

## Production 2026-11-15-english-18 (English, route breaks and rediscovery)
- Done. Output `production/30s/2026-11-15-english-18/meshline-30s-english18-01.mp4`, sha256 `3b595083…3394`, plus a thumbnail equal to frame zero. Details are in `31-production-30s-english18-01.md`.

## Production 2026-11-17-english-19 (English, hidden-terminal collisions and turn-taking)
- Done. Output `production/30s/2026-11-17-english-19/meshline-30s-english19-01.mp4`, sha256 `504cd932…0ae4`, plus a thumbnail equal to frame zero. Details are in `32-production-30s-english19-01.md`.

## Production 2026-11-17-english-20 (English, how a phone picks a tower; requested crowd/full-bars topic swapped as a repeat)
- Done. Output `production/30s/2026-11-17-english-20/meshline-30s-english20-01.mp4`, sha256 `34cd0eaf…7d18`, plus a thumbnail equal to frame zero. CTA feedback applied (action verb + "Download free · Android" button). Details are in `33-production-30s-english20-01.md`.

## Production 2026-11-18-english-21 (English, Bluetooth numeric comparison; requested body-blocking topic swapped as an obstruction repeat)
- Done after batch 20 was delivered. Output `production/30s/2026-11-18-english-21/meshline-30s-english21-01.mp4`, sha256 `ef433d2c…8b03`, plus a thumbnail equal to frame zero. CTA feedback applied (action verb + button). Details are in `34-production-30s-english21-01.md`.

## Production 2026-11-19-english-22 (English, two short hops vs one long hop; kept, overlap with english-12 noted)
- Done. Output `production/30s/2026-11-19-english-22/meshline-30s-english22-01.mp4`, sha256 `16754269…d0db`, plus a thumbnail equal to frame zero. Captions raised to y 280–460 per the brief; CTA feedback applied (action verb + button). Details are in `35-production-30s-english22-01.md`.

## Production 2026-11-21-english-23 (English, Bluetooth address privacy; requested elevator topic replaced as an obstruction repeat)
- Done. Output `production/30s/2026-11-21-english-23/meshline-30s-english23-01.mp4`, sha256 `cbd8e290…f3a5`, plus a thumbnail equal to frame zero. CTA feedback applied (action verb + button). Details are in `36-production-30s-english23-01.md`.

## Production 2026-11-23-english-24 (English, weak signal drains the battery; requested collision/backoff topic replaced as a repeat of 17)
- Done. Output `production/30s/2026-11-23-english-24/meshline-30s-english24-01.mp4`, sha256 `d5e777b2…66d8`, plus a thumbnail equal to frame zero. CTA feedback applied (action verb + button). Details are in `37-production-30s-english24-01.md`.

## Production 2026-11-27-english-25 (English, slowing down to reach farther: Bluetooth LE Coded; kept, adjacency with batch 24 noted)
- Done. Output `production/30s/2026-11-27-english-25/meshline-30s-english25-01.mp4`, sha256 `f40fcc89…9f4a`, plus a thumbnail equal to frame zero. CTA format kept (action verb + button). Details are in `38-production-30s-english25-01.md`.

## Production 2026-11-29-english-26 (English, antenna polarization: aligned vs crossed, indoor reflections; kept, never covered)
- Done. Output `production/30s/2026-11-29-english-26/meshline-30s-english26-01.mp4`, sha256 `98061a18…d5bc`, plus a thumbnail equal to frame zero. CTA format kept (action verb + button). Details are in `39-production-30s-english26-01.md`.

## Production 2026-11-30-english-27 (English, NFC tap range: near-field coupling; requested multipath topic replaced as a repeat of 16)
- Done. Output `production/30s/2026-11-30-english-27/meshline-30s-english27-01.mp4`, sha256 `15a12f38…833b`, plus a thumbnail equal to frame zero. CTA format kept (action verb + button). Details are in `40-production-30s-english27-01.md`.

## Production 2026-12-01-english-28 (English, Fresnel-zone clearance: raising antennas; kept, never covered)
- Done. Output `production/30s/2026-12-01-english-28/meshline-30s-english28-01.mp4`, sha256 `d50ae97f…e245`, plus a thumbnail equal to frame zero. The toolchain was rebuilt in a new container; the voice was verified identical. CTA format kept. Details are in `41-production-30s-english28-01.md`.

## Production 2026-12-02-english-29 (English, Wi-Fi round-trip-time ranging; requested diffraction topic replaced as a repeat of batch 30 / english-28)
- Done. Output `production/30s/2026-12-02-english-29/meshline-30s-english29-01.mp4`, sha256 `3864ffdb…7350`, plus a thumbnail equal to frame zero (winner of two candidates compared at 160 px in a phone grid, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `42-production-30s-english29-01.md`.

## Production 2026-12-03-english-30 (English, receiver noise bandwidth: a narrower slice lets in less noise; LTE 5 vs 20 MHz; kept, never a core topic)
- Done. Output `production/30s/2026-12-03-english-30/meshline-30s-english30-01.mp4`, sha256 `989b80c0…40ea`, plus a thumbnail equal to frame zero (candidate A "CUT THE NOISE", chosen at 160 px over B, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `43-production-30s-english30-01.md`.

## Production 2026-12-04-english-31 (English, leaky feeder: a slotted cable as a tunnel-long antenna; US mine railway, 1980; kept, never covered)
- Done. Output `production/30s/2026-12-04-english-31/meshline-30s-english31-01.mp4`, sha256 `754e09c5…bf07`, plus a thumbnail equal to frame zero (candidate A "THE CABLE IS AN ANTENNA", chosen at 160 px over B, `qa/frame0-candidates-phone-grid.png`). CTA format kept. The London Underground example was dropped (no readable primary source). Details are in `44-production-30s-english31-01.md`.

## Production 2026-12-05-english-32 (English, mountain repeater: one channel in, another out, at once; duplexer; GMRS 467/462 MHz; requested ridge-relay framing repeated batch 02, so a materially different angle was used)
- Done. Output `production/30s/2026-12-05-english-32/meshline-30s-english32-01.mp4`, sha256 `21c01324…2265`, plus a thumbnail equal to frame zero (candidate A "OVER THE RIDGE", chosen at 160 px over B, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `45-production-30s-english32-01.md`.

## Production 2026-12-06-english-33 (English, cell broadcast emergency alerts: a text goes to one number, an alert to an area; UK test ~80%; requested polarization topic replaced as a repeat of english-26)
- Done. Output `production/30s/2026-12-06-english-33/meshline-30s-english33-01.mp4`, sha256 `b561da5a…c982`, plus a thumbnail equal to frame zero (candidate B "NO NUMBER NEEDED", chosen at 160 px over A, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `46-production-30s-english33-01.md`.

## Production 2026-12-09-english-34 (English, squelch: the speaker stays muted until a signal crosses the threshold; too high hides weak calls; set just above hiss; kept, never covered)
- Done. Output `production/30s/2026-12-09-english-34/meshline-30s-english34-01.mp4`, sha256 `3f78e8eb…cf76`, plus a thumbnail equal to frame zero (candidate B "HEARD NOTHING?", chosen at 160 px over A, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `47-production-30s-english34-01.md`.

## Production 2026-12-11-english-35 (English, terrain shielding: a hill's radio shadow and the strip of direct signal through a gap; move sideways to line the gap up; kept, never a core topic)
- Done. Output `production/30s/2026-12-11-english-35/meshline-30s-english35-01.mp4`, sha256 `e2e05850…2057`, plus a thumbnail equal to frame zero (candidate B "FIND THE GAP", chosen at 160 px over A, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `48-production-30s-english35-01.md`.

## Production 2026-12-12-english-36 (English, microwave-oven leakage in the 2.4 GHz band: walk away and the voice clears; requested multipath topic replaced as a repeat of 16, third time)
- Done. Output `production/30s/2026-12-12-english-36/meshline-30s-english36-01.mp4`, sha256 `9b5e7872…e988`, plus a thumbnail equal to frame zero (candidate B "BREAKING UP?", chosen at 160 px over A, `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `49-production-30s-english36-01.md`.

## Production 2026-12-13-english-37 (English, sky waves: why a faraway AM station comes in after dark; requested corner-diffraction topic replaced as a repeat of 30, already swapped once in 31)
- Done. Output `production/30s/2026-12-13-english-37/meshline-30s-english37-01.mp4`, sha256 `ef14a95b…64e4`, plus a thumbnail equal to frame zero (candidate B "SKY BOUNCE", chosen at 160 px over A "SILENT AT NOON?", `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `50-production-30s-english37-01.md`.
- Checks: 30.000 s, 900 frames, full decode OK, −15.3 LUFS / −4.3 dBTP, voice/bed +20.4 to +24.7 dB, normalised WER 0.0 (base.en and small), captions ALL MATCH (12 chunks, plate y 306–458, x 144–856), bright x 7–871 on all 900 frames, 0 camera-edge violations.
- Next: await the next batch brief. `/st33` (stray stills outside the repo) is still pending deletion by the user.

## Production 2026-12-14-english-38 (English, rain fade: a downpour fades a 12 GHz satellite dish but barely touches 2.4 GHz nearby radio; requested raise-the-radio/obstruction topic replaced as a repeat of 30)
- Done. Output `production/30s/2026-12-14-english-38/meshline-30s-english38-01.mp4`, sha256 `6b40936e…4d0a`, plus a thumbnail equal to the frame-zero composition (candidate A "RAIN FADE", chosen at 160 px over B "STILL CLEAR", `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `51-production-30s-english38-01.md`.
- Checks: 30.000 s, 900 frames, full decode OK, −15.4 LUFS / −4.2 dBTP, voice/bed +21.5 to +26.2 dB, normalised WER 0.0 (base.en and small), captions ALL MATCH (10 chunks, plate y 306–458, x 128–872), bright x 64–866 on all 900 frames, 0 camera-edge violations.
- Next: await the next batch brief. `/st33` (stray stills outside the repo) is still pending deletion by the user.

## Production 2026-12-15-english-39 (English, man-made noise: the same faint call is buried downtown and clear out of town; requested bandwidth-noise topic replaced as a repeat of 32 / english-30)
- Done. Output `production/30s/2026-12-15-english-39/meshline-30s-english39-01.mp4`, sha256 `35c81f0d…4faf`, plus a thumbnail equal to the frame-zero composition (candidate B "SIGNAL BURIED", chosen at 160 px over A "CITY HISS", `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `52-production-30s-english39-01.md`.
- Checks: 30.000 s, 900 frames, full decode OK, −15.4 LUFS / −4.3 dBTP, voice/bed +20.6 to +28.1 dB, normalised WER 0.0 (base.en and small), captions ALL MATCH (13 chunks, plate y 306–458, x 134–866), bright x 16–858 on all 900 frames, 0 camera-edge violations.
- Next: await the next batch brief. `/st33` (stray stills outside the repo) is still pending deletion by the user.


## Production 2026-12-16-english-40 (English, link asymmetry: you hear the base loud and clear, it barely hears you; same path both ways, less power sent; requested narrow-street multipath topic replaced as a repeat of 16, fourth request)
- Done. Output `production/30s/2026-12-16-english-40/meshline-30s-english40-01.mp4`, sha256 `85d5d593…ac82`, plus a thumbnail equal to the frame-zero composition (candidate A "LOUD IN, FAINT OUT", chosen at 160 px over B "CAN YOU HEAR ME?", `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `53-production-30s-english40-01.md`.
- Checks: 30.000 s, 900 frames, full decode OK, −15.2 LUFS / −4.3 dBTP, voice/bed +22.4 to +27.1 dB, normalised WER 0.0 (base.en and small), captions ALL MATCH (13 chunks, plate y 306–458, x 155–845), bright x 0–870 on all 900 frames, 0 camera-edge violations.
- Next: await the next batch brief. `/st33` (stray stills outside the repo) is still pending deletion by the user.


## Production 2026-12-18-english-41 (English, cold battery sag: cold raises a cell's internal resistance, so the voltage dips below what the radio needs when it talks; requested topic kept, not a repeat)
- Done. Output `production/30s/2026-12-18-english-41/meshline-30s-english41-01.mp4`, sha256 `62584c46…5a74`, plus a thumbnail equal to the frame-zero composition (candidate B "FULL, YET DEAD?", chosen at 160 px over A "TOO COLD TO TALK?", `qa/frame0-candidates-phone-grid.png`). CTA format kept. Details are in `context/54-production-30s-english41-01.md`.
- Checks: 30.000 s, 900 frames, full decode OK, −15.2 LUFS / −4.2 dBTP, voice/bed +21.7 to +26.6 dB, normalised WER 0.0 (base.en and small), captions ALL MATCH (13 chunks, plate y 306–458, x 141–859), bright x 0–871 on all 900 frames, 0 camera-edge violations.
- Next: await the next batch brief. `/st33` (stray stills outside the repo) is still pending deletion by the user.
