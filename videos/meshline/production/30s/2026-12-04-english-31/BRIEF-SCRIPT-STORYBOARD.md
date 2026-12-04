# 44: Production 30s, batch 2026-12-04-english-31 (English): "How a train underground gets radio from a leaky cable"

## Status: COMPLETE
- **Output:** `videos/meshline/production/30s/2026-12-04-english-31/meshline-30s-english31-01.mp4`, sha256 `754e09c5f56bf1d4c55e6bd259cf2e7792c468e9a3557d4f77f92928dc80bf07`.
- **Thumbnail:** `…/meshline-30s-english31-01-thumbnail.png`, the winning frame-zero candidate A ("THE CABLE IS / AN ANTENNA"), sha256 `5bfb24e0e41824a813753542b814bfb78f4ec85301c211008b172d98de20d03c`.
- **Format:** 30.000 s, 900 frames, 1080x1920, 30 fps, H.264 High yuv420p + AAC LC 48 kHz stereo.
- **Checks:**
  - full decode OK; no black or freeze;
  - −15.2 LUFS, −4.1 dBTP; voice/bed +21.3 to +24.2 dB;
  - ASR on the final MP4: number-normalised WER 0.0 (base.en and small);
  - captions inside x 100–900 and y 280–460;
  - two frame-zero candidates compared at 160 px in a phone feed grid; only the winner exported.
- No human watch-through or listen-through. All earlier outputs are untouched.

## Pre-flight
- **Repo, branch, account:** repo `cumbersomeamir/animations`, branch `claude-video/meshline`, synced (`3c82f75`, batch 30, was the latest). This is the existing Meshline Code chat.
- **Disk and active work:** 58 GB free; no render active. The batch-30 toolchain was still in the scratchpad.

## Topic (actual history checked; kept)
- **Requested:** why an underground train can receive radio through a cable that deliberately leaks signal, with a sourced leaky-feeder cutaway.
- **History:** never covered. Nothing on "leaky", "feeder" or "tunnel" appears in any earlier context or research file.
- **Example:**
  - London Underground sources (TfL, Science Museum, Boldyn) were refused (403) or did not describe a leaky feeder, so they were not used.
  - The example is the US Bureau of Mines 1980 report, whose most common leaky-feeder use was directing underground rail traffic with dispatchers.
- **Sources** (full quotes are in `research/claims.md`):
  - RFS RLK114-50CPR datasheet: slotted copper outer conductor, "distributed antenna".
  - US Bureau of Mines J0199048 (1980): poor tunnel propagation, bend losses, "a very long antenna system", rail dispatch.
  - ITU-R M.1075 (withdrawn; principle only).
  - NIOSH 2018 (background only).

## Feedback applied
- **CTA:** spoken "Download Meshline for private nearby messages, even offline." plus the "Download free · Android" button. Listing facts only; no claim that Meshline uses any cable or radio.
- **Thumbnail art direction:**
  - One dominant subject: an illuminated slotted cable radiating arcs above a dark train.
  - High contrast, depth from the tunnel rings, halo and vignette, brand palette only, and a 168 px hook.
  - A "THE CABLE IS / AN ANTENNA" won over B "IT LEAKS / ON PURPOSE" at 160 px: it has a larger subject, and its hook needs no context.
- **Payoff of the cover in the opening shot:** the cable dims ("no signal"), then relights on "The cable is the antenna" (2.6 s, "signal ✓").
- **Visual identity kept.** New choreography:
  - a scrolling rock tunnel with lining rings and rail;
  - a two-car train with a roof antenna;
  - a glowing slotted cable whose slot groups scroll past;
  - leak arcs and reply envelopes;
  - an outside-antenna wave that decays into the tunnel;
  - a cable cutaway callout;
  - a "signal along the tunnel" sketch.

## Story (Theory of Marketing)
- **Thumbnail / frame 0:** "THE CABLE IS / AN ANTENNA" over the glowing cable above the dark train.
- **Hook:** "How does a train underground get radio? The cable is the antenna."
- **Superhook:** "Radio fades fast in tunnels, and bends make it worse."
- **Build:** a cable with slots in its metal shield (cutaway). Signal leaks out all along it, and replies leak back in.
- **Proof:** US mines used leaky cables to keep underground trains talking to dispatchers. Complete by 20.9 s.
- **Payoff:** "One long cable becomes an antenna that follows the train." Complete by 25.0 s.
- **CTA:** "Download Meshline for private nearby messages, even offline." plus the button.

## Final script (73 words)
| id | time (s) | line |
|---|---|---|
| l1 | 0.25–4.08 | How does a train underground get radio? The cable is the antenna. |
| l2 | 4.67–8.05 | Radio fades fast in tunnels, and bends make it worse. |
| l3 | 8.64–11.56 | So tunnels run a cable with slots in its metal shield. |
| l4 | 12.15–15.51 | Signal leaks out all along it, and replies leak back in. |
| l5 | 16.09–20.93 | In US mines, leaky cables kept underground trains talking to dispatchers. |
| l6 | 21.52–25.01 | One long cable becomes an antenna that follows the train. |
| l7 | 25.61–29.55 | Download Meshline for private nearby messages, even offline. |

## Storyboard (as rendered)
| Time (s) | Beat | Action |
|---|---|---|
| 0–4.1 | Hook + immediate payoff | Glowing cable above the train. The cable dims ("no signal"), then relights on "the antenna" ("signal ✓"). |
| 4.7–8.1 | Fades | Cable off; "radio from outside" arcs decay; "fading". Graph: "no cable" falls, then the "bend" cliff; "fades fast". |
| 8.6–11.9 | Cutaway | Callout labels: copper core, foam, metal shield, jacket. The slots glow and leak ("slots"). Footnote: "radiating cable, after a maker's datasheet". |
| 12.1–15.8 | Leaks | Arcs leak out of every slot group; replies go up from the train and envelopes run back along the cable. Graph: "leaky cable". |
| 16.1–21.2 | Proof | "US mine railway (1980 study)", "← dispatcher"; envelopes to the dispatcher. |
| 21.5–25.3 | Payoff | "the cable is the antenna"; the tunnel scrolls and the train keeps "signal ✓". |
| 25.6–30 | CTA | Veil, push; icon + wordmark + "Download free · Android". |

## Decisions and lessons
- **When a named example can't be sourced, swap the example, not the truth.** The London Underground could not be verified, so the episode uses a primary-sourced mine railway and names no metro.
- **Don't let a header cite a report over an illustrative sketch.** The source goes on the scene tag; the graph stays "illustrative".
- **Callout boxes that span the frame:** keep footnotes and right-hand labels left of x ≈ 880. Check it with an 880 px guide line on the stills.
- **`env(t, a, b)` takes t first.** Spreading the window first (`env(...win, t)`) silently hides an element.

## Reproduce
From `production/30s/2026-12-04-english-31/` (`$S` = the scratchpad with the venvs and models; rebuild with the `project/scripts/setup.sh` steps if it is empty):
- `$S/venv/bin/python ../../../education/pilot-01/audio/voice.py $S/kokoro audio/narration.json audio/narration` (then set starts as in the table)
- `$S/asr/bin/python asr.py lines $S/whisper-base.en`
- `python3 scripts_captions.py && node captions_check.mjs`
- `PY=$S/venv/bin/python bash build.sh` (needs `node_modules` → `education/pilot-01/node_modules`)
- `cp build/voice_balance.json qa/ && bash qa.sh`
- `$S/asr/bin/python asr.py final $S/whisper-base.en meshline-30s-english31-01.mp4 qa/asr_final.json`
- `node src/render.mjs --thumb meshline-30s-english31-01-thumbnail.png`, then convert to RGB
  - candidate B: `FZ=B node src/render.mjs --thumb <file>`
  - grid: `python3 thumb_grid.py candA.png candB.png qa/frame0-candidates-phone-grid.png`

## Next
Await review. Nothing else is queued. No automation was created, and nothing was uploaded or published.
