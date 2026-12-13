# QA — Media Diet · 30 s English episode 37 · "Bendy beats stiff."

**File:** `videos/media-diet/production/30s/2026-12-13-english-37/media-diet-30s-english37-01.mp4`
**SHA-256:** `529e0961ec8ebb9ee46f6f09371cc7a5cf07fd771dcccd2eb1e83e906aef03e6` · 13,449,573 bytes · video ≈ 3.4 Mb/s (x264 CRF 20) ·
audio ≈ 194 kb/s, stream tagged `eng`
**Thumbnail:** `thumbnail-english37-01.jpg` = frame 0 = frame-zero candidate A (1080×1920, JPEG q2, 282,395 bytes, SHA-256
`a75b82d654c8c70f801f5f83affe7bfaab5b6334ded1da4cb31849ef953b6f00`). The thumbnail PNG is identical to the rendered frame 0 and to the
candidate-A comparison render (mean abs diff 0.0); JPEG vs the encoded MP4's frame 0: 1.90/255 (lossless render vs MP4 frame 0: 1.81/255).
Hook "BENDY" ink x 348–736, y 362–450; "BEATS STIFF" x 187–895, y 493–585; chip "illustration · wave-powered robot boat, not to scale"
x 231–850, y 1453–1476 (`thumbnail-english37-01-text-bounds.json`).
Build: dependencies symlinked from episode 29; four resumable chunk workers on disk, all 900 PNGs present (a first pass was stopped after
~200 frames and discarded, see Fixes); continuity checked at all 15 chunk starts (0 flagged) plus a full 900-frame spike scan (0 one-frame
spikes; the only large non-cut jumps are frames 547–555, the planned S6 camera pull-out 18.0–18.85 s), then `SKIP_FRAMES=1 bash
build/build.sh` (run twice: the second time after lowering one pad chord, see Fixes); thumbnail `node build/thumb.mjs <scratch>.png` → JPEG q2.

## Frame zero / thumbnail selection (two truthful candidates at 160 px; only A exported)
| | A · robot boat on a wave (exported) | B · lab-fin macro (rejected, `?hook=B`, not exported) |
|---|---|---|
| image | generic wave-powered robot boat pitched bow-up on a wave in a cutaway slice of sea; both soft orange fin tails bent; green thrust arrows; small wake swirls | the soft-tail lab foil close up in its channel: curved orange tail, swirl wake, jet dots; rail and carriage above |
| hook | "BENDY" / "BEATS STIFF" (125 px) | same |
| hook cap height at 160 px | ≈ 14.7 px | ≈ 14.7 px |
| hook contrast at 160 px (95th vs 20th pct luminance) | 19.2 : 1 | 18.3 : 1 |
| focal contrast (99th pct vs median luminance, subject zone) | ≈ 7.3 | ≈ 7.1 |
| edge density (clutter) | 0.11 | 0.05 |
| reads as | a robot boat with bent fins pushing forward: the subject and the claim in one picture | an abstract orange curve under a dark rail; needs the narration to make sense |
Grid: 3 × 2 tiles of 160 × 284 px beside the english-33…36 thumbnails, inspected as an image (after two framing passes: water darkened,
both cameras moved closer). A wins on focal and hook contrast and is recognisable at a glance; the film opens on that exact frame and the
soft-fin boat returns in S7. Both candidates are truthful, labelled illustrations.

## Automated checks (final export)
| check | result | evidence |
|---|---|---|
| H.264 High, yuv420p, 1080×1920, 30/1 fps | PASS | qa/ffprobe.json, qa/stream-checks.json |
| frame count | **900** (counted by decode) | qa/stream-checks.json |
| durations | video **30.000 s**, audio **30.000 s**, container **30.0 s** | qa/stream-checks.json |
| AAC-LC 48 kHz stereo | PASS | qa/ffprobe.json |
| full FFmpeg decode (`-xerror`, all streams) | exit 0, 0 bytes of errors | qa/full-decode.log, qa/full-decode-result.txt |
| loudness | **−15.1 LUFS** integrated, true peak **−2.0 dBTP** (limit ≤ −1.0) | qa/loudness.txt |
| captions (ink inside x 100–900, y 230–1500, ≤ 2 lines) | ink y **362–585**, x **187–895** (the hook is the extreme) | qa/text-bounds.json |
| labels (safe area; never in the caption band while a caption shows; one large label at a time) | labels x **202–877**, y **1341–1476**; **0 violations** in 900 frames | qa/text-bounds.json |
| caption ↔ speech | **10/10 cues OK** (hook cue from frame 0 to the first cut; V2 and V6 have two cues each) | qa/caption-sync.json |
| English intelligibility (Whisper medium, en) | word recall **1.0** on the full-mix single pass and **1.0** on every line (incl. the CTA); "a hundred sixty-four percent" ↔ "164%" normalised; the full pass adds a stray "You" in the music tail after the CTA | qa/asr.json |
| music beneath speech (stems, per line) | speech −21.3…−19.4 dB RMS; music −40.1…−33.6 dB (**12.6–20.7 dB under**); foley −59.6…−41.1 dB | measured during QA |
| cuts | 7 cuts at 1.39 · 5.82 · 8.75 · 13.26 · 15.96 · 22.08 · 26.06 s, each on a caption boundary; ±2 frames inspected | qa/contact-sheet-boundaries.jpg |
| motion | 0 one-frame spikes; 15 chunk starts continuous; large non-cut change only during the S6 pull-out (frames 547–555) | scans run during QA |
| timing | hook 0–1.39 s; system shown 1.39–5.82 s (bob on "bob", thrust arrows on "thrust"); test named 5.82 s; number 8.75–13.26 s (soft bar to 2.64× and counter "up to +164%" from "one hundred…", 10.23 s); mechanism 13.26–22.08 s (swirls → jet; stiff collide on "collide" 17.62 s; soft spread, "jet lasts longer" on "jet" 21.02 s); limit + payoff 22.08–26.06 s | src/timeline.json |
| contact sheets | representative (1 frame/s) + ±2 frames at all cuts, from the encoded MP4 (JPEG) | qa/contact-sheet-*.jpg |

**I cannot listen to audio in this environment;** per-take Whisper checks, the ASR passes on the final mix, caption sync and stem levels
are the proxy. No human has watched or listened to the final file yet.

## Visual inspection (contact sheets, encoded file)
| area | result |
|---|---|
| Hook 0–1.39 s | robot boat pitched on a wave, soft orange fins bent, two green thrust arrows, wake swirls; hook in two 125-px lines; "not to scale" chip. |
| System 1.39–5.82 s | wider: the boat bobs and pitches as the wave passes; grey stiff fins; gold up/down arrow by the stern with "waves lift and drop the hull", then green thrust arrows with "fins turn bobbing into thrust"; illustration chip. |
| Test 5.82–8.75 s | two glass channels on a shelf ("STIFF TAIL" grey, "SOFT TAIL" orange tags); the top foil starts heaving on "stiff", the bottom on "soft", swirls begin; "same fin · still-water tank" → "stiff tail vs soft tail" + U. Michigan · J. Fluids Eng. chip. |
| Number 8.75–13.26 s | card "THRUST PER WATT / same fin · same stroke · still water": stiff bar 1×; the soft bar rises to the 1× line, then to 2.64× ("2.64×" tag); "thrust per watt" → counter "up to +19%…+164%" + journal chip. |
| Jet 13.26–15.96 s | close on the soft-tail foil heaving: alternating cyan/magenta swirls leave the tail and a stream of jet dots runs back; "each stroke sheds a swirl" → "swirls push a jet back" + illustration chip. |
| Compare 15.96–22.08 s | close on the stiff lane: swirls pile up just behind the tail and a red collision glow pulses ("stiff: swirls bunch and collide"; the soft lane below is dimmed); pull-out to both lanes: soft swirls stay spaced and its jet runs the length of the channel, the stiff jet stays short ("soft: tail lags, swirls spread out" → "the jet lasts longer") + journal chip. |
| Payoff 22.08–26.06 s | the boat again with soft orange fins bending; thrust arrows lengthen on "push"; "tested in still water so far" → "more push from the same waves" + journal chip. |
| CTA 26.06–30 s | Media Diet sign flips up; the sea slice holds still in the background; caption only. |
| Notes | the boat, swirls, glow, jet dots, heave and bend are illustrations (stated on frame 0 and in chips). No clipped text or missing assets. |

## Fixes during this round
1. Format rule re-checked mid-render (context/11: "No decorative motion disconnected from narration … ambient dust/particles are not
   used"): drifting water specks and swaying seabed plants removed, the sea frozen behind the CTA; the first ~200 rendered frames were
   discarded and all 900 re-rendered.
2. Stem check after the first build: music only 9.0 dB under speech in V4 (two pad chords overlapping under the "164 percent" line) →
   that chord lowered (gain 0.11 → 0.07), audio rebuilt and the MP4 re-encoded from the same frames: V4 now 12.9 dB, all lines 12.6–20.7 dB.
3. Preview passes before rendering: water darkened and both frame-zero cameras moved closer (focal contrast 4.9/4.4 → 7.3/7.1); mast
   shortened to stay below the hook; boat fins enlarged and the wave lengthened so the soft tails visibly bend; thrust arrows moved below
   the fins (they crossed the bow fin); lane tags moved to the bottom of the glass (they sat under captions/labels); S4 card raised clear of
   the label band; S5 framed closer, the stiff lane's wake and tag hidden there; S6 pull-out shortened so the label clears the lower lane;
   CTA camera pulled back so the sign is not cropped.

## Known limitations (honest)
- The paper was published online 27 Nov 2026 (16 days before this batch); the news peg (New Atlas, 12 Dec 2026) is inside 72 h.
- "Up to ~164 %" is the best case of thrust per unit drive power across the tested conditions, in still water, one 77 mm foil on a
  motorised rig; not yet shown on a boat or in real waves. The half-flexible tail's higher raw thrust at big, fast strokes is not shown.
- Swirl spacing, spin, the collision glow, jet dots, heave rate and tail bend are simplified illustrations of the published wake
  description, not measured flow fields; the two stacked channels show tests run one at a time; the S7 arrow growth is not to scale.
- The boat is generic (no vendor design); no university, journal, New Atlas or vendor artwork or imagery.
- Not listened to or watched by a human yet.
