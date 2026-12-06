# 46: Production 30s, batch 2026-12-06-english-33 (English): "Why one alert reaches every phone at once"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-06-english-33/meshline-30s-english33-01.mp4`, sha256 `b561da5a39e1deab22b0130b6ab5988ad807538d607558e91f422ed9ae22c982`.
- **Thumbnail:** `…/meshline-30s-english33-01-thumbnail.png`, the winning frame-zero candidate B ("NO NUMBER / NEEDED"), sha256 `0df0c79b871b60558e9dab10a1d1e17480e68eb49e288017d08ced2060dc33ca`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.3 LUFS, −4.3 dBTP; voice/bed +20.0 to +31.3 dB;
  - ASR on the final MP4: number-normalised WER 0.0 (base.en and small);
  - captions match the script and sit inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo and branch:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`4c59d18`, batch 32, was the latest). This is the existing Meshline Code session.
- **Disk and active work:** 57 GB free; no render active; no batch-33 folder.

## Topic (actual history checked; repeat → replaced)
- **Requested:** why moving a handheld radio antenna from horizontal to vertical can change reception (polarization).
- **Repeat:** english-26 (`39-production-30s-english26-01.md`, row 28) already covered antenna polarization: aligned vs crossed, cos², half at 45°, indoor reflections.
- **Replacement (same genre, never covered):** cell broadcast emergency alerts. A text is addressed to one phone and reported back (3GPP TS 23.040); an alert is broadcast to an area, unacknowledged and repeated (3GPP TS 23.041). Every compatible phone in range receives it, with no number, sign-up, mobile data or Wi-Fi (GOV.UK). Proof: the UK test of 23 April 2023 reached an estimated 80% of all UK mobile phones (UK Parliament HCWS740).
- **Neighbours kept distinct:** english-11 (text vs call under congestion) and english-17 (mesh flooding, phone to phone).

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses cell broadcast or any network feature.
- **Thumbnail:**
  - One focal point: the lit mast with its broadcast ring.
  - Immediate tension: a ring of coral alert phones filling the frame.
  - Spare large text: "NO NUMBER / NEEDED", 3 words.
  - B won over A "EVERY PHONE / AT ONCE" (the whole cell, smaller phones and text) at 160 px.
  - The opening shot pays it off by 3.5 s ("No one texts them").
- **Visual identity kept.** New choreography:
  - a top-down town map with faint transit lines and a dashed hexagonal cell;
  - a lattice mast with panel antennas;
  - 17 unbranded phones as stations (dark, coral alert, blue text, off, airplane mode);
  - a text route with an envelope and a ✓ delivery report;
  - broadcast fronts with cyclic repeats;
  - two screen-space cards (generic phone close-up; 100-phone UK test grid);
  - a readout that changes from addressing, to where alerts work, to what stops them.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "NO NUMBER / NEEDED"; the lit mast and every phone around it alerted.
- **Hook:** "Every phone nearby can get the same alert at once. No one texts them."
- **Build:** "A text goes to one phone and a delivery report comes back." / "An alert goes to an area, not a number. Every phone in range hears it." / "No sign-up, data or Wi-Fi needed."
- **Proof:** "In a UK test about eighty percent of all phones got it." 80% reached at 18.6 s.
- **Payoff:** "So keep your phone on and updated. Airplane mode may block alerts." Ends at 25.0 s.
- **CTA:** "Download Meshline for private nearby messages, even offline." plus the button.

## Final script (79 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–4.51 | Every phone nearby can get the same alert at once. No one texts them. |
| l2 | 5.11–8.75 | A text goes to one phone and a delivery report comes back. |
| l3 | 9.35–13.42 | An alert goes to an area, not a number. Every phone in range hears it. |
| l4 | 14.02–16.36 | No sign-up, data or Wi-Fi needed. |
| l5 | 16.96–20.34 | In a UK test about eighty percent of all phones got it. |
| l6 | 20.94–25.01 | So keep your phone on and updated. Airplane mode may block alerts. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.5 | Hook + immediate payoff | Frame-zero cover (close on the lit mast, phones alerted). Alerts clear as the camera pulls back; on "alert" one front sweeps the cell and every phone lights and buzzes by 2.3 s; "no texts sent" with a crossed envelope at 3.5 s. |
| 5.1–8.8 | Text | Push in. Route to one phone, envelope ("to: one number"), phone lights blue; ✓ token back ("delivery report ✓"). Readout: "text → one phone … delivery report ✓" (3GPP TS 23.040 · 23.041). |
| 9.4–13.4 | Alert | Cell fills ("to: everyone in this area"); front sweeps on "Every phone in range hears it"; rings repeat. Readout: "alert → an area, not a number … no report". |
| 13.9–16.4 | Nothing set up | Card: generic phone close-up showing an alert, data and Wi-Fi struck out; chips "sign-up", "mobile data", "Wi-Fi" under "not needed". Readout: 4G and 5G; iOS 14.5+ · Android 11+ (gov.uk). |
| 16.7–20.9 | UK test proof | Card: "UK national test · 23 April 2023", 80 of 100 phones light, "80% of all UK mobile phones received it (estimated)", HCWS740. |
| 20.9–25.0 | Payoff | "off: no alerts", "on + updated ✓", "airplane mode: may miss" on three phones. Readout: no alert if off, on 2G/3G or Wi-Fi only; maybe not in airplane mode. |
| 25.6–30 | CTA | Veil, push; icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **Exact repeat → replace, not re-angle.** Polarization was fully covered in english-26 (including the horizontal/vertical turn), so a new mechanism in the same genre was chosen rather than a variation.
- **Close framing wins at 160 px.** A whole-cell diagram turned into tiny dots; a closer crop with fewer, bigger subjects won. Check the footer against the bottom row in frame zero.
- **Glints between lines.** A glint on a line's first word lowered voice/bed to +19.3 dB; keep story-turn glints in the gaps.
- **No alert tones.** Use a soft synthetic buzz; never imitate a real emergency-alert sound.

## Reproduce
From `production/30s/2026-12-06-english-33/` (`$S` = the scratchpad with the venvs and models; rebuild with the `project/scripts/setup.sh` steps if it is empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table: l1 0.25, equal gaps to l6 end 25.01, l7 = 29.55 − duration)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `cp build/voice_balance.json qa/ && bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english33-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english33-01-thumbnail.png`, then convert to RGB
  - candidate A: `FZ=A node src/render.mjs --thumb <file>`
  - grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`

## Next
Await review. Nothing else is queued. No automation was created, and nothing was uploaded or published.
