# QA — Media Diet · 30 s English episode 34 · "912 miles, no refill?"

**File:** `videos/media-diet/production/30s/2026-12-09-english-34/media-diet-30s-english34-01.mp4`
**SHA-256:** `32c66d87594c87fe71ef5509a34f4e1d99dca62323179a7ea11ea80ec63e9b24` · 14,018,582 bytes · video ≈ 3.5 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english34-01.jpg` = frame 0 = frame-zero candidate A (1080×1920, JPEG q2, 317,719 bytes, SHA-256
`a31305b4846a3beb3913202514d920c40f29cfdd3dceddcd65754ab45b3091b1`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-A comparison render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 1.88/255 (lossless render vs MP4 frame 0: 1.78/255).
Hook "912 MILES," ink x 198–879, y 352–471; "NO REFILL?" x 190–894, y 497–597; chip "illustration · fuel-cell SUV, layout illustrative"
x 276–804, y 1453–1476 (`thumbnail-english34-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; three resumable chunk workers on disk, all 900 PNGs present; chunks 240–539 re-rendered
after the circuit-fade fix; continuity checked at all 14 chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame spikes,
0 large non-cut jumps), then `SKIP_FRAMES=1 bash build/build.sh`; thumbnail `node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only A exported)
| | A · glowing cutaway SUV (exported) | B · inside one cell (rejected, `?hook=B`, not exported) |
|---|---|---|
| image | translucent paper SUV on a road with three glowing H₂ tanks, fuel-cell stack, battery and vapour at the tailpipe | top view of one cell: anode, membrane, cathode, protons crossed, electrons in the wire to a spinning motor |
| hook | "912 MILES," / "NO REFILL?" | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 19.5 : 1 | 19.3 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 9.4 | ≈ 9.5 |
| edge density (clutter) | 0.15 | 0.14 |
| reads as | "a car + 912 miles": the subject is recognisable at a glance | a diagram that needs reading; close to the last four (diagram) thumbnails |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-30…33 thumbnails, inspected as an image. Metrics tie, so the choice rests on
read-at-a-glance and variety. The film opens on that exact frame; the same cutaway returns as the power-flow proof (17.37–21.62 s).
Both candidates are truthful illustrations: the record car is a hydrogen fuel-cell SUV, and the cell follows the DOE description.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s** (±1 AAC frame), container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log |
| loudness | **−15.1 LUFS** integrated, true peak **−2.0 dBTP** (limit ≤ −1.0) | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **352–597**, x **190–894** (the hook is the extreme) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **190–890**, y **1348–1478**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **8/8 cues OK** (hook cue from frame 0 to the first cut) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line (incl. the CTA), with "nine hundred twelve" ↔ "912" and the homophone "breaking" ↔ "braking" normalised; the full pass also adds a stray "You" in the music tail after the CTA | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.4…−19.4 dB RMS; music −36.8…−30.7 dB (11.0–17.1 dB under); foley −56.1…−42.6 dB | measured during QA |
| cuts | 7 cuts at 2.50 · 5.87 · 9.92 · 14.47 · 17.37 · 21.62 · 25.77 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes, 0 large non-cut jumps; 14 chunk starts continuous | scans run during QA |
| timing | hook 0–2.50 s; record named 2.50 s ("Guinness World Record" on "Guinness", 4.92 s); mechanism 5.87–17.37 s; battery 17.37–21.62 s; payoff (2× certified range, +108.55 km) on screen and spoken 21.62–25.77 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–2.50 s | glowing cutaway SUV on a road: three H₂ tanks, fuel-cell stack, labelled battery, vapour at the tailpipe; hook in two ≈ 110-px lines; "layout illustrative" chip. |
| Record 2.50–5.87 s | the solid paper SUV cruising (road dashes and trees scroll, wheels turn); "Guinness World Record" on "Guinness" + Hyundai 9 Dec 2026 chip. |
| Split 5.87–9.92 s | push from a three-cell stack into one cell; six H₂ pairs reach the anode catalyst and split into orange protons (+) and gold electrons (−); "H₂ → protons + electrons" + DOE chips. |
| Membrane 9.92–14.47 s | protons cross the membrane (it glows); electrons bounce off it with a red flash on "membrane"; the wire lights on "electrons" and electrons run through the spinning motor; "membrane: protons only" → "electrons power the motor" + DOE chip. |
| Water 14.47–17.37 s | closer on the cathode: electrons arrive, the circuit fades out, three O₂ split, and protons + electrons + O merge into six H₂O droplets that drift out; "+ oxygen → water" + DOE chip (after the fade). |
| Battery 17.37–21.62 s | side cutaway: gold chevrons fuel cell → motor ("M" symbol over the hub); cyan battery → motor during the burst (nose lifts, road speeds up); braking: wheels glow red, green chevrons motor → battery, battery level rises; labels in turn + AFDC chip. |
| Payoff 21.62–25.77 s | zero-based "DRIVING RANGE, KM" chart: certified 720; NEXO bar grows past the dashed "2 × 720 = 1,440" line to 1,468.95; old record 1,360.4 appears and the extra 108.55 km glows gold; labels in turn + chips. |
| CTA 25.77–30 s | Media Diet sign flips up; caption only. |
| Notes | the SUV, component layout, cell proportions and chart are illustrations; the "2 × 720 = 1,440" line label is small (secondary to the big label). No clipped text or missing assets. |

## Fixes during this round
1. Script: first draft 31.0 s of speech → tightened to 25.91 s; hook "912 miles without refueling?" would have rendered at ≈ 60 px at the
   720-px hook width → "912 miles, no refill?" (≈ 110 px).
2. Framing: SUV pulled back so it is never cropped (S1, S2); chart raised and pulled back so the big label no longer covers its axis
   names; S5 camera raised so the membrane tag clears the caption band and the label clears the droplets.
3. Cutaway: trees hidden when the body is translucent (they showed through as cones); motor drawn as an "M" symbol over the hub (the
   real motor sits behind the wheel); battery labelled; flow ribbons widened.
4. Continuity: chunk start 480 flagged (jump 3.16 vs 0.57/0.45 neighbours) — the circuit's opacity fade had no effect (material switched
   to transparent at run time without a recompile) so the motor vanished in one frame, and the S5 chip overlapped the motor. Fixed:
   circuit materials transparent from the start, fade 15.35–15.95 s after the last electron leaves the wire, circuit casts no shadow,
   chip shown after the fade; chunks 240–539 re-rendered; re-scan clean.

## Known limitations (honest)
- 1,468.95 km is the record drive on public roads in Japan (one of three production-spec cars); the 720 km certified range is Korea's
  standard rating — different conditions, stated on screen.
- The mechanism is the textbook PEM fuel cell from US DOE pages, illustrated generically; Hyundai's release does not describe NEXO's
  stack, membrane or power-split strategy in these terms (it says the control logic weighs fuel-cell and battery efficiency).
- All models (SUV, components, cell, chart) are illustrations without Hyundai, Toyota or Guinness artwork.
- Not listened to or watched by a human yet.
