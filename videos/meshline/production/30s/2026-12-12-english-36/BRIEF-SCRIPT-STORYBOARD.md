# 49: Production 30s, batch 2026-12-12-english-36 (English): "Why a running microwave can break up a nearby voice"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-12-english-36/meshline-30s-english36-01.mp4`, sha256 `9b5e78729c8e0f5917bcf2b09d03eb170e5e8e9a8b23917ee7d08b0dee9ae988`.
- **Thumbnail:** `…/meshline-30s-english36-01-thumbnail.png`, the winning frame-zero candidate B ("BREAKING / UP?"), sha256 `85155c25a388def61e272c7f35df2ea371c39d3e85f6ff347f486bdd57360c95`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.2 LUFS, −3.7 dBTP; voice/bed +20.7 to +25.5 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small);
  - captions match the script and sit inside x 100–900 and y 280–460;
  - bright content x 7–874 on all 900 frames;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`cecfb09`, batch 35, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-36 folder.

## Topic (actual history checked; requested topic replaced)
- **Requested:** "Why radio speech grows choppy as you cross a room: direct and reflected signals can cancel."
- **History:** that is multipath cancellation, the core of english-14 (row 16). The same request was already rejected once in english-27 (row 29). The rules file marks multipath dead spots as taken, so the topic was replaced.
- **Replacement (same genre, one motion experiment):** a running microwave oven leaks a little of its 2.45 GHz energy (FCC OET Bulletin 56) into the 2.400–2.4835 GHz band that Bluetooth and Wi-Fi use (NIST SP 800-121; Apple Support).
  - Metal walls reflect it, but the federal standard allows a small leak (FDA; 21 CFR 1030.10).
  - The leak falls fast with distance: 10× farther ≈ 1/100 (FDA).
  - Walking away clears the voice, and so does waiting for the oven to stop (Apple Support; FDA interlocks).
- **Not a repeat:** "microwave" and "magnetron" had no hits anywhere in context, research or briefs.
  - english-07 used a router as background noise next to a wall, and english-16 hopped around busy Wi-Fi channels.
  - Here, a named non-radio appliance shares the band, the leak is legally allowed, and it falls with distance from the source. The talkers' distance is held equal, and stopping the source clears the voice.

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses Bluetooth, Wi-Fi or any band or range.
- **Thumbnail:**
  - One focal point: the glowing oven with your speaker's coral static beside it (camera z 2.4).
  - Immediate tension: a voice breaking up.
  - Spare large text: "BREAKING / UP?", 2 words.
  - B won over A "SAME BAND / AS THE OVEN" (longer line forces smaller text; station labels add clutter) at 160 px.
  - A first framing (z 1.45/1.65) was too small at 160 px and was re-framed before the choice.
  - The hook pays it off by 3.9 s (walking away clears the voice).
- **Visual identity kept.** New choreography:
  - a kitchen counter and an unbranded microwave with a running timer;
  - coral leak rings and blue ripples from the friend;
  - the walk drawn as a transit line with stations "1×" and "10×";
  - the band drawn as a line with the oven's hump, Bluetooth dots and Wi-Fi arcs;
  - a close-up with the microwaves bouncing inside and a tiny leak at the door seam;
  - a two-row readout ("oven leak" on a log bar against the friend's mark, "voice" as a live waveform) computed from the same model as the picture.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "BREAKING / UP?"; the running oven and your speaker breaking up.
- **Hook:** "Microwave on, and your friend's voice breaks up. Walk away, and it's clear."
- **Build:** "The oven cooks with microwaves at two point four five gigahertz." / "Bluetooth and Wi-Fi use that same band." / "Metal walls keep it in, but a tiny leak is allowed."
- **Proof:** "Up close, that leak can drown your friend. Ten times farther, it's about a hundredth." Drowned at 16.9 s; 1/100 and clear at 19.7 s.
- **Payoff:** "So if a voice breaks up, step away from the oven, or wait till it stops." Stepped away at 23.0 s; the oven stops on "stops" at 24.33 s.
- **CTA:** "Download Meshline for private nearby messages, even offline." plus the button.

## Final script (73 words before the CTA)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–4.41 | Microwave on, and your friend's voice breaks up. Walk away, and it's clear. |
| l2 | 5.02–8.77 | The oven cooks with microwaves at two point four five gigahertz. (caption: "at 2.45 GHz.") |
| l3 | 9.38–11.64 | Bluetooth and Wi-Fi use that same band. |
| l4 | 12.25–15.21 | Metal walls keep it in, but a tiny leak is allowed. |
| l5 | 15.81–20.39 | Up close, that leak can drown your friend. Ten times farther, it's about a hundredth. |
| l6 | 20.99–25.01 | So if a voice breaks up, step away from the oven, or wait till it stops. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.4 | Hook + immediate payoff | Frame-zero cover (close on the oven, speaker static). Pull back: leak rings, the friend's ripples and link line. "oven on" (0.87 s), "breaking up" (1.97 s); you walk from 1× to 10× (2.93–3.85 s), "clear ✓" (3.91 s). |
| 5.0–8.8 | 2.45 GHz | Camera rises to the "2.4 GHz band" line; a dashed coral route runs from the oven to a hump at 2.45 ("oven 2.45"). Readout "ovens run at 2450 MHz: FCC OET Bulletin 56". |
| 9.4–11.6 | Same band | Bluetooth dots fill the line, three Wi-Fi arcs under it, "same band". Readout "Bluetooth 2.400–2.4835 GHz: NIST SP 800-121". |
| 12.2–15.2 | Metal walls, tiny leak | Close-up: outline lights ("metal walls"), zigzag bouncing inside, small arcs at the door seam ("tiny leak"). Readout "leak ≤ 5 mW/cm² at 5 cm: 21 CFR 1030.10". |
| 15.8–20.4 | Proof | Back at 1×: leak bar past the friend mark, "drowned out". Walk to 10×: 1/100, "≈ 1/100 of the leak", "clear ✓". Readout "20 in ≈ 1/100 of 2 in: FDA". |
| 21.0–25.0 | Payoff | Back at 1×: "breaks up"; step to 7×: "stepped away ✓" (1/49); timer 0:00: "oven stopped", "oven off"; walk back close, still clear. |
| 25.6–30 | CTA | Veil, push; icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **A repeat request can keep its format.** The user asked for choppy speech and one motion experiment; the replacement keeps both and swaps the mechanism (a same-band leak falling with distance from the source).
- **Hold the confounder fixed.** The friend is equally far from both ends of the walk, so walking away from the oven does not also mean walking toward the friend.
- **Readout = picture.** One function (`leakAt`, `choppy`) drives the bar, the waveform drop-outs, the speaker, the broken link line and the tags.
- **Scan every frame for the right edge.** The stills looked clean, but a full-frame scan found transient cuts during zooms (friend, band label, tags). Fade elements across camera moves rather than relying on key frames.
- **Covers need the focal object large.** At 160 px, z 1.5 on a small appliance was too small; z 2.4 worked.

## Reproduce
From `production/30s/2026-12-12-english-36/` (`$S` = the scratchpad with the venvs and models; rebuild with the `project/scripts/setup.sh` steps if it is empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table: l1 0.25, equal gaps to l6 end 25.01, l7 = 29.55 − duration)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `cp build/voice_balance.json qa/ && bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english36-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english36-01-thumbnail.png`, then convert to RGB
  - candidate A: `FZ=A node src/render.mjs --thumb <file>`
  - grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`

## Next
Await review. Nothing else is queued. No automation was created, and nothing was uploaded or published.
