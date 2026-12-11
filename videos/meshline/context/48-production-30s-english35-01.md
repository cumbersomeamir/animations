# 48: Production 30s, batch 2026-12-11-english-35 (English): "How a gap between hills brings a radio call back"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-11-english-35/meshline-30s-english35-01.mp4`, sha256 `e2e058501fa063fd9c3389d4665fd55f6114211ad0be1ce284453baa1af82057`.
- **Thumbnail:** `…/meshline-30s-english35-01-thumbnail.png`, the winning frame-zero candidate B ("FIND THE / GAP"), sha256 `c6d2da661614fb87650539080eec6fc4f00630997f1db37caf768f38243ab849`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.1 LUFS, −3.4 dBTP; voice/bed +21.6 to +28.1 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small);
  - captions match the script and sit inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`05f6722`, batch 34, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-35 folder.

## Topic (actual history checked; kept with a new angle)
- **Requested:** terrain shielding and how a gap between hills changes offline radio reception.
- **History:** hills appeared only as a setting (batch 02: "hills can weaken the signal"; english-32: a ridge for a repeater) and english-28 covered raising an antenna to clear an edge (Fresnel zone). No episode made terrain shielding its subject or showed a gap, so the topic was kept.
- **Angle:** handheld radio signals travel in straight lines (Garmin Rino 120 manual, FRS limitations), so a hill casts a radio shadow; that is terrain shielding (NTIA Report 86-200); shadow loss is caused by obstructions in the path (ATIS). A gap leaves the straight path open, so a strip behind it gets the direct signal; moving sideways to line the gap up with your friend brings the call back. Height, Fresnel clearance and repeaters are left out on purpose.

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses any radio band or range.
- **Thumbnail:**
  - One focal point: the bright strip through the gap between two dark hills.
  - Immediate tension: your radio crossed out in the shadow right beside it.
  - Spare large text: "FIND THE / GAP", 3 words.
  - B won over A "BLOCKED BY / A HILL?" (thin-line diagram, small radio, smaller text) at 160 px.
  - The hook pays it off by 4.15 s (stepping sideways brings the friend back).
- **Visual identity kept.** New choreography:
  - a top-down map with faint transit lines and two hills drawn as contour rings with peak marks;
  - ripples from the friend's radio that pass only where a straight path exists;
  - straight rays that stop at the hills; hatched radio shadows; a lit strip through the gap;
  - your radio walking sideways (dotted trail) in and out of the strip, with the direct path drawn blue or blocked (×);
  - a two-row readout ("you are", "friend") with the source of each step.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "FIND THE / GAP"; the lit strip and your quiet radio beside it.
- **Hook:** "Behind these hills your radio goes quiet. Step sideways and your friend is back."
- **Build:** "Their signal travels in straight lines, so a hill casts a shadow." / "That's terrain shielding: the hill blocks the direct path." / "But a gap between two hills lets a strip of signal through."
- **Proof:** "Inside the strip, you hear your friend. Step out, and they're gone." Heard at 18.2 s, gone at 20.1 s.
- **Payoff:** "So when hills block you, move until the gap lines up with your friend." Lined up at 23.95 s; ends at 25.0 s.
- **CTA:** "Download Meshline for private nearby messages, even offline." plus the button.

## Final script (81 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–5.10 | Behind these hills your radio goes quiet. Step sideways and your friend is back. |
| l2 | 5.63–9.40 | Their signal travels in straight lines, so a hill casts a shadow. |
| l3 | 9.93–13.11 | That's terrain shielding: the hill blocks the direct path. |
| l4 | 13.64–16.79 | But a gap between two hills lets a strip of signal through. |
| l5 | 17.32–20.68 | Inside the strip, you hear your friend. Step out, and they're gone. |
| l6 | 21.21–25.01 | So when hills block you, move until the gap lines up with your friend. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–5.1 | Hook + immediate payoff | Frame-zero cover (close on the gap, lit strip, your radio crossed out in the shadow). Pull back to the map; ripples pass only through the gap. "quiet" at 1.97 s; you step sideways (3.19–4.04 s) and hear your friend ("friend ✓", 4.15 s). |
| 5.6–9.4 | Straight lines | 13 rays grow from the friend's antenna; rays meeting a hill stop (coral dots), those through the gap carry on. You step back behind the hill; hatched "radio shadow" on "shadow". Readout "straight lines: Garmin FRS guide". |
| 9.9–13.1 | Terrain shielding | Close-up: the direct path meets the hill ("direct path blocked", ×), hill outlined coral, "terrain shielding". Readout "terrain shielding: NTIA Report 86-200". |
| 13.6–16.8 | The gap | Bracket "gap"; the strip fills between the lines that graze the hill edges ("strip of signal"). Readout "shadow loss = obstruction in the path: ATIS". |
| 17.3–20.7 | Proof | Walk into the strip: "heard ✓"; step out to the right: the other hill blocks, "gone". |
| 21.2–25.0 | Payoff | "blocked" on the right hill; move left until the line passes the gap: "gap lined up ✓", "heard ✓". |
| 25.6–30 | CTA | Veil, push; icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **A gap is a sideways problem.** Earlier terrain episodes were about height (english-28) or a relay (english-32); keeping this one top-down made "move sideways" the clear, new payoff.
- **Geometry computed, not drawn by hand.** Shadows, the strip and every "heard / blocked" state come from the same straight-line test against the hill outlines, with a load-time check of each position.
- **Keep the second subject visible for the payoff.** "Line the gap up with your friend" needs the friend on screen: cameras that hid it under the captions were lowered.
- **Speaker states need an idle case.** When the talker stops (CTA), show nothing rather than a muted ×.

## Reproduce
From `production/30s/2026-12-11-english-35/` (`$S` = the scratchpad with the venvs and models; rebuild with the `project/scripts/setup.sh` steps if it is empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table: l1 0.25, equal gaps to l6 end 25.01, l7 = 29.55 − duration)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `cp build/voice_balance.json qa/ && bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english35-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english35-01-thumbnail.png`, then convert to RGB
  - candidate A: `FZ=A node src/render.mjs --thumb <file>`
  - grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`

## Next
Await review. Nothing else is queued. No automation was created, and nothing was uploaded or published.
