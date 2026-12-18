# QA — Media Diet · 30 s English episode 41 · "Nuclear clock."

**File:** `videos/media-diet/production/30s/2026-12-18-english-41/media-diet-30s-english41-01.mp4`
- **SHA-256:** `be062882d310a7e6a8b227a414c6eab5e39341880512ee68fb6524becbd8b45b`
- **Size and bit rates:** 12,893,361 bytes. Video ≈ 3.2 Mb/s (x264 CRF 20). Audio ≈ 193 kb/s, stream tagged `eng`.

**Thumbnail:** `thumbnail-english41-01.jpg` = frame 0 = frame-zero candidate B.
- **Format:** 1080×1920, JPEG q2, 244,401 bytes, SHA-256 `740e9fbbff67147a6d4e3eecbca51e4fcd303a96923e011d4abbc80cf30290a7`.
- **Match with frame 0:**
  - The thumbnail PNG is identical to the rendered frame 0 and to the candidate-B comparison render (mean abs diff 0.0 for both).
  - JPEG vs the encoded MP4's frame 0: 1.74/255. The lossless render vs the MP4's frame 0: 1.64/255.
- **Text ink** (`thumbnail-english41-01-text-bounds.json`):
  - Hook "NUCLEAR": x 223–860, y 342–453.
  - Hook "CLOCK": x 314–773, y 501–612.
  - Chip "illustration · Physics World · 17 Dec 2026": x 300–781, y 1453–1476.

**Build:**
- Dependencies are symlinked from episode 29.
- Four resumable chunk workers rendered all 900 PNGs in one pass (about 26 minutes); no frame needed a re-render.
- Continuity was checked at all 15 chunk starts (0 flagged), plus a full 900-frame spike scan: 0 one-frame spikes. The only large
  non-cut changes (frames 392–423, 13.1–14.1 s) are the amber field ribbons sweeping across the S4 close-up on "far harder to
  nudge", checked frame by frame: smooth motion, the nucleus steady, no render faults.
- Then `SKIP_FRAMES=1 bash build/build.sh`, run once. Music levels were checked from the stems before rendering and again after.
- Thumbnail: `node build/thumb.mjs <scratch>.png`, then JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only B exported)
| | A · atom cut-away (rejected, `?hook=A`, not exported) | B · clock bench (exported) |
|---|---|---|
| image | translucent cut-away atom: electron rings, a violet beam from a small laser hits the glowing nucleus | a small bench: violet beam through a glowing crystal, a green "locked" lamp and a 24-hour dial with its green sweep just past 24 |
| hook | "NUCLEAR" / "CLOCK" (150 px, gold first line) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 17.6 : 1 | 17.8 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 6.5 | ≈ 8.9 |
| edge density (clutter) | 0.10 | 0.11 |
| reads as | soft violet sphere; the nucleus is small at phone size | one bright beam-and-crystal glow beside a clock face: "clock" reads at once |

**How the grid was judged.**
- Tiles: 3 × 2 tiles of 160 × 284 px beside the english-36…39 thumbnails, inspected as an image (`grid.py`).
- Result: B wins on focal contrast and readability; edge density is level. The film opens on that exact frame; S2–S6 build the atom and
  the laser, and S7 returns to the bench as the payoff (the dial sweeps past 24 hours).
- Both candidates are truthful, labelled illustrations ("illustration · Physics World · 17 Dec 2026" chip on frame 0).

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s**, container **30.000 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log, qa/full-decode-result.txt |
| loudness | **−15.2 LUFS** integrated, true peak **−1.8 dBTP** (limit ≤ −1.0), LRA 2.5 LU | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **342–612**, x **196–885** (the hook is the extreme) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **180–899**, y **1340–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **9/9 cues OK** (hook cue from frame 0 to the first cut; V4 and V5 have two cues each; V7 is one two-line cue) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line, CTA included; "a hundred thousand"/"twenty-four" ↔ "100,000"/"24" normalised; the full pass is word-for-word the script | qa/asr.json |
| music beneath speech (stems, per line) | speech −20.5…−19.1 dB RMS; music −37.2…−34.8 dB (**14.4–17.4 dB under**); foley −54.9…−40.8 dB | measured during QA |
| cuts | 7 cuts at 3.25 · 6.41 · 9.41 · 14.14 · 17.57 · 20.29 · 24.71 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes; 15 chunk starts continuous; the only large non-cut change is the ribbon sweep (frames 392–423) | scans run during QA |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**Timing.** Each beat is checked against its word timestamp:

| beat | time | what lands |
|---|---|---|
| hook | 0–3.25 s | the hook on screen; bench lit (beam, glowing crystal, green lock lamp, dial past 24) |
| tick | 3.97 s | "atomic clock" label; four steady ticks in the foley |
| light | 4.43 s | the orange laser beam reaches the atom |
| jump | 5.77 s | an electron jumps from the inner to the outer ring with a flash |
| nudged | 7.85 s | amber field ribbons sweep through; the "tick rate" needle wobbles; "fields shift the tick" |
| nucleus / 100,000 | 9.71 / 10.59 s | the camera dives in toward the nucleus; "≈ 100,000× smaller" |
| harder | 13.07 s | ribbons pass again; the nucleus stays steady (foley: steady ticks vs wobbling ticks) |
| thorium | 14.22–14.5 s | "thorium-229" label |
| flips | 15.36 s | the violet beam reaches the nucleus, which glows; the energy card's dot rises to the upper state |
| tuned | 17.8 s | the slider sweeps and hunts along the laser-color scale |
| millionth | 18.48 s | the slider settles in the "thorium-229" notch; lamp and notch light; "within 1 millionth eV" |
| Vienna | 20.59 s | bench beam on; "PTB + TU Wien" |
| thorium / clock | 21.53 / 21.93 s | the crystal glows; the "locked" lamp turns green |
| ran → 24 hours | 22.23–24.37 s | the dial hand sweeps once round; the green arc fills; "24 h+ on its own" at 23.53 s |
| sign | 24.71 s | the sign flips up |

**I cannot listen to audio in this environment.** The proxies are:
- the per-take Whisper checks;
- the ASR passes on the final mix;
- caption sync;
- stem levels.

The foley is meant to demonstrate the mechanism: steady ticks for a good clock, wobbling ticks when fields nudge it, and 24 quick
ticks as the dial runs through a day. It was checked only as levels, not by ear. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–3.25 s | the clock bench: violet beam into a glowing crystal, green "locked" lamp, 24-hour dial fully swept green with the hand just past 24; hook in two 150-px lines (gold / white); "illustration · Physics World · 17 Dec 2026" chip. The dial's right edge runs just off frame. |
| Atom 3.25–6.41 s | translucent cut-away atom on a stand; the orange laser beam reaches it on "light"; an electron jumps outward with a flash on "jump"; "atomic clock" + "atom not to scale" chip. |
| Fields 6.41–9.41 s | amber field ribbons sweep through the atom; the "tick rate" needle wobbles; "fields shift the tick" + "stray electric and magnetic fields · illustration" chip. |
| Dive 9.41–14.14 s | the camera dives in toward the nucleus; "≈ 100,000× smaller" + Physics World chip; on "far harder to nudge" the ribbons pass again and the nucleus stays put. The ribbons run behind the caption band in this close shot (no labels there; captions stay legible on the dark band). |
| Thorium 14.14–17.57 s | the violet beam reaches the nucleus, which glows; the "two close states" card's dot rises from ground to excited; "thorium-229" + PTB chip. |
| Tuning 17.57–20.29 s | the upright "laser color · vacuum UV" scale; the gold pointer hunts, then settles in the "thorium-229" notch on "millionth" (lamp and notch light); "within 1 millionth eV" + PTB chip. The label fades in over the violet scale (18.4–18.6 s) and reads clearly once settled. |
| Vienna 20.29–24.71 s | the bench: beam on, crystal glows, the lock lamp turns green; the dial hand sweeps one full turn and the green arc fills; "PTB + TU Wien", then "24 h+ on its own" + "illustration · Nature, 7 Oct 2026 · vs an atomic clock" chip. |
| CTA 24.71–30 s | the Media Diet sign flips up in front of the atom; caption only. |
| Notes | atom, nucleus, lasers, scale, bench and dial are illustrations (stated in chips). No clipped text or missing assets. The frame before each cut shows no caption for one frame because each cue ends 0.02 s before the next begins (as in earlier episodes). |

## Fixes during this round
1. **Script timing.** The first line gaps (0.25 s) tripped the mixer's overlap guard; all gaps were set to 0.28 s and the word events
   shifted with them (speech ends 27.91 s).
2. **Preview passes before rendering.**
   - The atom's cut-away rim was redrawn as faint meridian tubes (the first version drew wrong arcs).
   - The 24-hour dial print was rebuilt as a flat disc (it was rotated); a stray second beam after the crystal was removed.
   - The atom pulled back in the hook comparison; the nucleus re-aimed in S4/S5 so the big label never covers it; the energy card
     made smaller and moved off the nucleus.
   - The tuning scale was rebuilt upright for portrait, with the pointer on a side rail and a vertical title.
   - The tick-rate gauge raised on a tall stand and moved so it is neither clipped nor behind a label; the lock lamp moved inward.
3. **Renderer.** The english-40 fix (desk mats split into 24 × 24 tiles, no bump map) is kept; the full render needed no re-renders.

## Known limitations (honest)
- **Not yet a better clock.** PTB says the thorium clock "does not yet set any world records"; the narration claims only that it is far
  less sensitive in principle and that it ran unattended for over 24 hours. It was compared with an optical atomic clock, not shown to
  beat one.
- **"A hundred thousand times smaller"** is Physics World's round figure for the nucleus versus the atom (a size ratio, not a stability
  ratio). "A millionth of an electron volt" is PTB's description of how closely the laser had to match the nuclear transition.
- **What is illustrated, not measured.** The atom (electron rings, shells, a 13-ball nucleus; thorium-229 has 229 nucleons), the field
  ribbons, the tick-rate gauge, the energy card, the laser-color scale and notch, the bench, crystal, lock lamp and dial. All are generic
  and not to scale; the scale's numbers are not plotted.
- **Teams.** Physics World's award is shared by PTB / TU Wien (Vienna) and Tsinghua University; the film shows the Vienna result for
  the 24-hour run and credits PTB + TU Wien on screen. Tsinghua is named in SOURCES.md and the publishing caption.
- **Human review.** The file has not yet been watched or listened to by a human.
