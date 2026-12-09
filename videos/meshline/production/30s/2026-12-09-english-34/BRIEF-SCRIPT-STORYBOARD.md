# 47: Production 30s, batch 2026-12-09-english-34 (English): "Why squelch makes weak calls disappear"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-09-english-34/meshline-30s-english34-01.mp4`, sha256 `3f78e8eb37ca03892de0aa527fa49dc231612bb22b60ed5c93ed9a4dfc79cf76`.
- **Thumbnail:** `…/meshline-30s-english34-01-thumbnail.png`, the winning frame-zero candidate B ("HEARD / NOTHING?"), sha256 `0636c74b52399f4d334e0d74f08e7495c293e66eff60a17da310647498c25d7d`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.2 LUFS, −4.3 dBTP; voice/bed +20.4 to +28.2 dB;
  - ASR on the final MP4: normalised WER 0.0 (base.en and small);
  - captions match the script and sit inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`fed23e9`, batch 33, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-34 folder.

## Topic (actual history checked; kept)
- **Requested:** why squelch makes weak radio signals disappear; show the receive threshold.
- **History:** "squelch" appears only as a push-to-talk sound effect in batch 02. No episode explained the threshold, so the topic was kept.
- **Content:** squelch suppresses a receiver's audio unless the desired signal is strong enough (ATIS glossary, NTIA definition). Raising it removes background hiss but also weak calls; lowering it lets weak calls through; owner's manuals set it by turning down until audio is heard, then up until the background noise stops (Garmin Rino 750, VHF 315, VHF 115/215, Signal VHF).
- **Neighbours kept distinct:** english-30 (narrower bandwidth lets in less noise) and english-25 (coding gain at lower SNR). Here nothing about the signal changes, only the listener's gate.

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses radio squelch or any receive feature.
- **Thumbnail:**
  - One focal point: your radio, close, with a coral × on its speaker.
  - Immediate tension: a call token is arriving on the route and nothing is heard.
  - Spare large text: "HEARD / NOTHING?", 2 words.
  - B won over A "SILENCED BY / SQUELCH" (radio plus meter, smaller subjects and text) at 160 px.
  - The opening shot pays it off by 2.67 s ("and still make no sound").
- **Visual identity kept.** New choreography:
  - a top-down street map with faint transit lines;
  - three unbranded handheld radios as stations ("you", "near friend", "far friend") with dashed call routes and voice tokens;
  - a speaker icon that shows voice arcs, jagged hiss arcs or a coral ×;
  - a signal-strength meter (strong call, faint call, hiss) with a dashed squelch line and knob that the story moves;
  - a two-row readout ("squelch" slider and word; "speaker" result).

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "HEARD / NOTHING?"; your radio with a crossed-out speaker while a call arrives.
- **Hook:** "Your friend's faint call can reach your radio and still make no sound."
- **Build:** "Squelch keeps the speaker muted until a signal is strong enough to cross its threshold." / "That way, you don't hear the steady hiss between calls." / "But set it too high, and weak calls vanish along with the hiss."
- **Proof:** "Lower it below the faint call, and your friend's call breaks through." The same faint call opens the speaker at 19.86 s.
- **Payoff:** "So turn it down until you hear hiss, then up just until it stops." Ends at 25.0 s.
- **CTA:** "Download Meshline for private nearby messages, even offline." plus the button.

## Final script (85 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–3.99 | Your friend's faint call can reach your radio and still make no sound. |
| l2 | 4.63–9.43 | Squelch keeps the speaker muted until a signal is strong enough to cross its threshold. |
| l3 | 10.07–12.67 | That way, you don't hear the steady hiss between calls. |
| l4 | 13.31–16.66 | But set it too high, and weak calls vanish along with the hiss. |
| l5 | 17.30–20.69 | Lower it below the faint call, and your friend's call breaks through. |
| l6 | 21.33–25.01 | So turn it down until you hear hiss, then up just until it stops. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.0 | Hook + immediate payoff | Frame-zero cover (close on your radio, × on the speaker, call token on the route). Title clears as the camera pulls back; meter and friends fade in by 1.35 s; the far friend's faint call arrives at 1.55 s, its bar stops under the squelch line ("call arrives"), "no sound" at 2.67 s. |
| 4.6–9.4 | Threshold | Knob lands on the line ("muted"). The near friend's strong bar rises through it on "cross"; the speaker opens ("heard ✓"; readout "near friend ✓"). Readout header "squelch defined: ATIS / NTIA". |
| 10.1–12.7 | Hiss | Close-up: grey hiss level under the line, "hiss: muted ✓", speaker "silence". |
| 13.3–16.7 | Too high | Line rises ("too high"); the far friend's faint call stops under it ("squelch: closed", "no sound"; readout "nothing (call held back)"). Header "setting: radio owner's manuals". |
| 17.3–20.7 | Breaks through | Line drops below the faint level ("lower"); the same call opens the speaker with blue arcs ("far friend ✓"). |
| 21.3–25.0 | Payoff | Close-up: line below the hiss, speaker hisses ("hiss"); then up just above it, click, silence ("set: just above hiss ✓"). |
| 25.6–30 | CTA | Veil, push; icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Close cover again won.** The radio-only crop (B, z 2.2) beat the radio-plus-meter explanation (A) at 160 px; the meter arrives by 1.1 s instead.
- **Fade secondary subjects in after the pull-back.** Labels mid-move were cut by the frame edge and the caption plate; callers and meter now fade in once the camera has widened (0.7–1.35 s).
- **Keep callers out of close-ups.** The friends sit low on the map and fade out during the two meter close-ups so nothing hides behind the captions.
- **Hiss SFX only while the squelch is open.** A quiet synthetic hiss (22.1–24.05 s) under l6 kept voice/bed at +22.0 dB.

## Reproduce
From `production/30s/2026-12-09-english-34/` (`$S` = the scratchpad with the venvs and models; rebuild with the `project/scripts/setup.sh` steps if it is empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table: l1 0.25, equal gaps to l6 end 25.01, l7 = 29.55 − duration)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `cp build/voice_balance.json qa/ && bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english34-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english34-01-thumbnail.png`, then convert to RGB
  - candidate A: `FZ=A node src/render.mjs --thumb <file>`
  - grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`

## Next
Await review. Nothing else is queued. No automation was created, and nothing was uploaded or published.
