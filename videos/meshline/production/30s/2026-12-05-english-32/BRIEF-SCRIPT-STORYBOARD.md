# 45: Production 30s, batch 2026-12-05-english-32 (English): "How a mountain repeater hears and talks at once"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-05-english-32/meshline-30s-english32-01.mp4`, sha256 `21c013245f7694331922588b4d48a6b366338a64ca1afa35e3abf0025c192265`.
- **Thumbnail:** `…/meshline-30s-english32-01-thumbnail.png`, the winning frame-zero candidate A ("OVER THE / RIDGE"), sha256 `c5c6e8f0772da7376ad9edd0ae4eb6cf3dd0ed2f44cb89dd28bc206eb50dd28d`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.3 LUFS, −4.2 dBTP; voice/bed +21.6 to +26.3 dB;
  - ASR on the final MP4: number-normalised WER 0.0 (base.en and small);
  - captions match the script and sit inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`970d829`, batch 31, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-32 folder.

## Topic (actual history checked; repeat → materially different angle)
- **Requested:** how a mountain radio repeater relays a message past an obstructing ridge.
- **Repeat:**
  - Batch 02 (`13-production-30s-02.md`) showed "a hill blocks a route, and a repeater station extends it" ("Some radio systems use repeaters to reach farther").
  - Relays (english-22) and hill clearance (english-28) were covered too.
- **Angle used:** how the repeater relays.
  - It receives on one channel and *simultaneously* retransmits on another (47 CFR §95.303).
  - A duplexer filter keeps its loud output from deafening its receiver on one antenna (EMR datasheet: ≥ 80 dB Tx–Rx isolation; Decibel Products 1970: "severely desensitized").
  - US GMRS: hand-helds send on the 467 MHz main channels only through a repeater, and repeaters transmit on the 462 MHz main channels (47 CFR §95.1763).
- **Setting:** the ridge, sourced to the US Forest Service (2006): line of sight "more than 50 miles", but "a steep ridge… can cut operating distances down to a few miles".

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses repeaters or any radio.
- **Thumbnail:**
  - One focal point: the lit tower on the summit.
  - Immediate tension: a coral × stopped by the ridge, against relay lines over it.
  - Spare large text: "OVER THE / RIDGE", 3 words.
  - A won over B "IN AND OUT / AT ONCE" (close on the tower) at 160 px.
  - The opening shot pays it off by 3.9 s.
- **Visual identity kept.** New choreography:
  - an inked ridge with distant ranges;
  - a lattice tower and hut;
  - two hand-held radios;
  - a straight-line radio shadow behind the ridge;
  - in-ripples and out-rings;
  - a duplexer cutaway in screen space;
  - a readout that turns from a range comparison into two channel lanes.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "OVER THE / RIDGE"; the blocked straight path, and the lit repeater relaying over the peak.
- **Hook:** "A ridge blocks your radio. The repeater on the peak hears and talks at once."
- **Superhook:** "A steep ridge can cut a fifty-mile link to a few miles."
- **Build:** "So it hears on one channel and resends on another." / "A filter stops its loud output from deafening its receiver."
- **Proof:** "In US GMRS, radios send on four sixty-seven, repeaters on four sixty-two." Spoken by 20.8 s.
- **Payoff:** "So your words cross the ridge while you're still talking." Ends at 25.0 s.
- **CTA:** "Download Meshline for private nearby messages, even offline." plus the button.

## Final script (77 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–4.56 | A ridge blocks your radio. The repeater on the peak hears and talks at once. |
| l2 | 5.07–8.26 | A steep ridge can cut a fifty-mile link to a few miles. |
| l3 | 8.77–11.61 | So it hears on one channel and resends on another. |
| l4 | 12.11–15.44 | A filter stops its loud output from deafening its receiver. |
| l5 | 15.94–22.01 | In US GMRS, radios send on four sixty-seven, repeaters on four sixty-two. |
| l6 | 22.51–25.01 | So your words cross the ridge while you're still talking. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.6 | Hook + immediate payoff | Frame-zero cover. The straight path stops at the ridge (×, "no signal"). The tower lights; the in-path climbs ("hears") and the out-path descends ("talks"); "heard ✓". |
| 5.1–8.3 | Range | Relay off. The caller's rings miss the valley behind the ridge. Readout: line of sight 50+ miles vs steep ridge a few miles (US Forest Service, 2006). |
| 8.8–11.6 | Channels | "in: one channel", "out: another". Readout lanes "hearing" and "talking" busy together. |
| 12.1–15.4 | Duplexer | Cutaway above the tower: one antenna, duplexer (filter), transmitter, receiver. "loud output"; a coral leak stopped at "≥ 80 dB isolation"; receiver ✓. |
| 15.9–22.0 | GMRS proof | "US GMRS rules", "467 MHz in", "462 MHz out"; readout "in · 467 MHz", "out · 462 MHz". |
| 22.5–25.0 | Payoff | Voice tokens stream over the peak to "friend" ("heard ✓") while "you" keeps talking. |
| 25.6–30 | CTA | Veil, push; icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Repeat → mechanism.** When a requested subject was shown before as "it extends range", take the *how* (channel pair, simultaneity, duplexer) and keep the old setting only as context.
- **Check the drawing's geometry.** The relay paths must visibly clear the ridge and the summit must be the highest point. Verify numerically against the profile function.
- **Run whisper-small per line, not only base.en.** "peak's repeater hears" fused into "peaks repeat her"; rephrasing fixed it.
- **Numbers in speech:** say "four sixty-seven" rather than "four hundred sixty-seven megahertz" to save time. Units go on screen.

## Reproduce
From `production/30s/2026-12-05-english-32/` (`$S` = the scratchpad with the venvs and models; rebuild with the `project/scripts/setup.sh` steps if it is empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table: l1 0.25, equal gaps to l6 end 25.01, l7 = 29.55 − duration)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `cp build/voice_balance.json qa/ && bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english32-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english32-01-thumbnail.png`, then convert to RGB
  - candidate B: `FZ=B node src/render.mjs --thumb <file>`
  - grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`

## Next
Await review. Nothing else is queued. No automation was created, and nothing was uploaded or published.
