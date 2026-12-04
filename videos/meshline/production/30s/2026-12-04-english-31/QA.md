# QA: meshline-30s-english31-01.mp4 (batch 2026-12-04-english-31)

**MP4 SHA-256:** `754e09c5f56bf1d4c55e6bd259cf2e7792c468e9a3557d4f77f92928dc80bf07`

**Thumbnail:** `meshline-30s-english31-01-thumbnail.png`
- 1080x1920 RGB.
- The frame-zero composition with the larger hook ("THE CABLE IS / AN ANTENNA") plus the signature.
- SHA-256 `5bfb24e0e41824a813753542b814bfb78f4ec85301c211008b172d98de20d03c`.

| Check | Result | Evidence |
|---|---|---|
| Disk / prior work | 58 GB free. No render was active. Branch synced at `3c82f75` (batch 30). Earlier outputs untouched. | `df -h`, `pgrep`, `git log` |
| Topic history | Kept. Leaky feeder / tunnel radio was never covered. The London Underground example was dropped (no readable primary source, HTTP 403); the US mine-railway example from the 1980 Bureau of Mines report is used instead. | `research/claims.md` |
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps, **900 frames** (counted by decode) | `qa/ffprobe-summary.txt`, `qa/frames.txt` |
| Audio | AAC LC, 48 kHz, stereo | `qa/ffprobe.json` |
| Duration | **30.000000 s** (format, video and audio) | `qa/ffprobe-summary.txt` |
| Full decode | No errors | `qa/decode.log` |
| Black / freeze | None (thresholds: black ≥ 0.25 s, freeze ≥ 2 s) | `qa/black_freeze.txt` |
| Loudness / clipping | Read from the final MP4: **−15.2 LUFS**, LRA 2.2 LU, **true peak −4.1 dBTP** (no clipping) | `qa/loudness.txt` |
| Voice clarity (speech-band voice vs bed) | +21.3 to +24.2 dB on all 7 lines | `qa/voice_balance.json` |
| ASR per line (base.en) | All 7 lines match. The only differences are punctuation and "U.S." for "US". | `asr_words.json` |
| ASR on the **final MP4** | See the ASR detail below the table. | `qa/asr_final.json`, `qa/asr_crosscheck_small.json` |
| Frame-zero candidates | See the frame-zero detail below the table. | `qa/frame0-candidates-phone-grid.png`, `thumb_grid.py`; reproduce B with `FZ=B node src/render.mjs --thumb <file>` |
| Art direction (thumbnail) | See the thumbnail detail below the table. | thumbnail, `qa/boundaries/b00.00.png` |
| First frame and immediate payoff | See the payoff detail below the table. | `qa/boundaries/b00.00–b04.40.png` |
| Caption sync / bounds | 11 chunks, no overlap. Each chunk starts at the ASR time of its anchor word (−0.05 s). Ink: y 332–440, x 179–819. Plate: y 306–458 (inside y 280–460), x 146–854 (inside x 100–900). | `captions.json`, `qa/caption_bounds.json` |
| Right-side / bottom controls | Every label and tag sits left of x ≈ 880. The cutaway footnote was moved to the top centre and "jacket" was moved inward (it now ends at x ≈ 860). The instrument plate is x 96–864; the state word is right-aligned at 830. The train sits above the instrument at every camera key. | stills at 9.6 s and 11.4 s checked against an 880 px guide; `src/feeder.mjs` |
| Framing | No camera key shows the sheet's left, right, top or bottom edge (checked numerically) | `src/feeder.mjs` |
| Missing assets | None: the official icon renders in the CTA and on the thumbnail | `qa/boundaries/b26.40.png`, thumbnail |
| Representative sheet | 30 frames, 1 per second | `qa/contact-sheet.png` |
| Transition sheet | 23 frames, at every beat and camera move | `qa/boundary-sheet.png` |

**ASR on the final MP4:**
- Raw WER: 0.027 with base.en. Both differences come from "U.S." being tokenised differently from "US".
- Number-normalised WER is **0.0** for both base.en and whisper-small. "MeshLine" casing is ignored.
- The scored take is decoded audio PCM sha256 `3ec179c1…`.

**Frame-zero candidates:**
- Both candidates were rendered from the same scene code. They were compared at **160 px-wide tiles** in a 3x2 phone feed grid, next to five earlier Meshline thumbnails.
- **A "THE CABLE IS / AN ANTENNA" won.** Its camera is z 1.6 on the glowing slotted cable above the dark train, so cable and train fill the middle of the frame.
- **B "IT LEAKS / ON PURPOSE" lost.** Its camera is z 1.0, so the subject is about 38% smaller, and "IT" needs context.
- At grid size, A's bright cable line over the dark cars reads as one bold subject, and its hook matches the requested cover.
- Only A was exported.

**Art direction (thumbnail):**
- **One dominant subject:** a bright blue slotted cable radiating arcs, above two near-black train cars.
- **Tonal separation:** dark rock, dark cars with faint windows, a white roof antenna, and the bright cable with its glow band.
- **Depth:** tunnel lining rings, glow halo, drop shadows and vignette.
- **Palette:** brand ink, blue and coral only.

**First frame and immediate payoff:**
- Frame 0 is the thumbnail composition (title 104 px, in the caption band). There is no logo intro, no fade and no empty setup.
- The opening scene pays the promise off:
  - The cable dims at 0.7–1.3 s and the train shows "no signal".
  - On the spoken "The cable is the antenna" (2.59 s), the cable relights at 2.55–2.95 s and the train shows "signal ✓".
- Hook audio starts at 0.25 s. The title hands over to the first caption at 0.55 s.

## Visual and accuracy review (frames inspected; not a human playback)
- **Hook (0–4.1 s):** "THE CABLE IS AN ANTENNA" over the glowing cable above the train. The cable dims ("no signal"), then relights on "The cable is the antenna" ("signal ✓").
- **Fades (4.7–8.1 s):** the cable is off. Arcs from a "radio from outside" antenna decay into the tunnel and the train shows "fading". The graph "signal along the tunnel" draws "no cable" falling, then a cliff at "bend", with the state word "fades fast".
- **Cutaway (8.6–11.9 s):** a ring on the cable opens a cutaway box. The labels appear on their spoken words: copper core (corrugated), foam, metal shield, jacket. The slot groups glow blue and leak arcs, tagged "slots". The footnote reads "radiating cable, after a maker's datasheet".
- **Leaks (12.1–15.8 s):** the cable lights and arcs leak downward from every slot group. On "replies", the train's antenna sends arcs up and envelopes run back along the cable. The graph adds a steady blue "leaky cable" line.
- **Proof (16.1–21.2 s):** tags "US mine railway (1980 study)" and "← dispatcher". Envelopes run along the cable to the dispatcher. Proof is complete by 20.9 s.
- **Payoff (21.5–25.3 s):** the tag "the cable is the antenna". The tunnel scrolls past while the train keeps "signal ✓" (the antenna follows the train).
- **CTA (25.6–30 s):** veil and push; icon and wordmark plus a "Download free · Android" button. Spoken: "Download Meshline for private nearby messages, even offline."

## Defects found and fixed
1. **Invisible cutaway:** the callout's envelope arguments were in the wrong order, so it never appeared. Fixed: `env(t, …)`.
2. **Thumbnail subject too small:** candidate A's frame-zero camera was raised to z 1.6.
3. **Faint outside radio:** the decaying arcs were faint and partly off screen. They are now brighter and thicker, from an antenna at x 1.3.
4. **Footnote over "slots":** the cutaway footnote overlapped the "slots" tag. It moved to the top of the box, centred, which also keeps it clear of the right-side controls. "jacket" moved inward.
5. **Misleading citation:** the graph header switched to "US Bureau of Mines report, 1980" during l5, implying the sketch came from the report. It now always reads "illustrative"; the study is cited by the scene tag.
6. **Narration too long:** the first take left 0.29 s gaps. Lines 2, 3 and 5 were trimmed, giving 0.587 s gaps.

## Honest limits
- **No human watch-through or listen-through was performed.** "Watching" means every cut and one frame per second inspected as stills. "Listening" means ASR on each line and on the final MP4, plus loudness and true-peak measurement.
- The graph is a sketch. A real leaky cable loses about 3.8 dB/100 m (at 800 MHz) and uses line amplifiers. The blue line idealises this and is labelled "illustrative".
- Slotted cable is one leaky design; the 1980 report also describes open-braided cables.
- The mine-railway example is historical (1980). No current metro system is described.
