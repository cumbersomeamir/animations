# 42 — English-29 (2026-12-02 batch 29): "One click. How?" (how a mechanical pencil advances just a sliver of lead)

**Output:** `videos/recall/production/30s/2026-12-02-english-29/recall-30s-english29-01.mp4` + separate vertical thumbnail
`recall-30s-english29-01-thumbnail.png` (= frame 0 + Recall pill; pill placed above the hook this time).

**Format:** 11 with the 2026-11-13 and 2026-11-15 batch notes. **Style:** 15, unchanged (same performer with the E13 legs, café,
palette, Fredoka caption pill, English voice, score engine and CTA). **Language:** English only. Earlier MP4s preserved; no automation.

## Request essentials (user; facts about the brief)
- "NEXT EPISODE — English batch 29, authorized 2 December … Create exactly one new episode and preserve earlier outputs. If prior work is
  active let it finish first."
- Topic: "How a mechanical pencil advances just a sliver of lead. Use a cutaway of the clutch and spring."
- **Thumbnail and truthful frame-zero direction:** "An oversized glowing graphite tip framed by three metal jaws. ONE CLICK. HOW?"
  Deliberate art direction (one dominant subject, bold silhouette, tonal separation, strong depth, restrained brand palette, very large
  2–5 word hook readable at 160 px); "Make two frame-zero candidates, compare at phone-grid size and export only the winner. The opening
  scene must pay off the thumbnail promise."
- If repeated, choose a materially different verified subject with a fresh truthful thumbnail; keep style, branding, sparse upper
  safe-zone English captions, English VO, original music, app-relevant CTA; hook 0–3, proof by 21, payoff by 27; verify claims from
  primary sources; 30.000 s 1080x1920 H.264/yuv420p AAC; full decode; check captions, cuts, thumbnail and audio; push MP4 + thumbnail;
  no paid APIs, Blender or social publishing.

## Order of work (facts)
- No prior render active (E28 complete and pushed, 11762b5). Disk checked first (58 GB free). Sources researched by a sub-agent while
  the folder and geometry were built; checkpoint pushed before the full render.

## Topic check → topic kept (why)
No delivered episode (F01–E28) covers mechanical pencils, lead clutches or lead retainers. E26 (click pen) is the nearest but used a
rotating cam stepping into ledges/long channels; this is a gripping clutch ratcheting the lead by the clamp ring's free travel — a
materially different mechanism, question and visual.

## Final script (84 words incl. the CTA, 24.5 s of speech; voice af_bella 0.7 + am_puck 0.3, en-us, 0.98; per-line ASR matched)
| id | start (s) | text | dur (s) |
|---|---|---|---|
| l01 | 0.05 | One click. How? | 0.90 |
| l02 | 2.60 | Each click feeds out the same tiny length of lead. | 2.64 |
| l03 | 5.70 | Inside, little jaws grip the lead. | 1.85 |
| l04 | 7.95 | A spring pulls them back into a ring that squeezes them shut. | 3.07 |
| l05 | 11.40 | Click: jaws, ring and lead slide forward until the ring hits a stop. | 4.00 |
| l06 | 15.75 | The jaws keep going, spring open and let go. | 2.73 |
| l07 | 18.90 | A rubber grip holds the lead while the spring pulls the jaws back. | 3.65 |
| l08 | 23.00 | That short ring travel is the sliver you get. | 2.36 |
| l09 | 26.45 | Download Recall to turn your study material into lessons. | 3.28 |

## Sources (quotes, claim map and facts vs assumptions in the output folder's `docs/SOURCES.md`; read 2026-12-02)
- **Pentel, US 4,140,408:** spring keeps the chuck's conical members squeezed in the clamping ring; knock advances ring, chuck and lead "a
  predetermined distance, while tightly engaging the lead"; ring "stopped by a stepped portion"; chuck goes on, "releases the lead", members
  "spread apart … due to their own elasticity"; on release the ring re-engages and is retracted; firm grip again at the rear stop;
  "resilient gasket … preventing retracting movement of the lead".
- **Sailor, US 4,976,560:** three extensions at 120°, expanding toward their forward ends when free; ring stopped by the tip's step → lead released.
- **Kotobuki, US 4,386,865:** soft rubber stops the lead moving back while the chuck returns; length per knock "determined by the movable
  distance C of the chuck ring". **Kotobuki, US 4,714,365:** ≈ the distance from the ring's front end to the shoulder.
- **Mitsubishi Pencil, US 2015/0314632, US 5,033,894:** two or three sections; spring biases the chuck rearward; holding member keeps the lead
  from retracting; lead fed by the ring–step distance every knock.
- **Facts vs assumptions:** jaw count and materials vary; no primary source gives a per-click number (none stated); proportions
  compressed and steps exaggerated; the jaws sliding along the lead on return is an inference (drawn, not narrated).

## CTA
Same verified wording as E13–E28: "Download Recall to turn your study material into lessons."

## Creative decisions (choices, not facts)
- **Thumbnail / frame 0:** two candidates (A diagonal profile; B end-on glowing point framed by three jaws) compared at 160 px in a phone
  grid beside E26–E28 (`qa/frame0_candidates_phone_grid.png`); **B** chosen and exported (rationale in `docs/STORYBOARD.md`). The Recall
  pill moved above the hook so it never touches the subject. The hook animates exactly that framing: one click, the jaws spread, the point
  moves a sliver.
- **Proof:** diagonal profile shots (rolled camera fits the long axis into the portrait frame): jaws, spring + ring, slow press to the stop,
  jaws opening close-up, return with the rubber grip. **Payoff:** the ring's free travel glows lime, then the same length glows lime at the
  point ("ring travel" = "sliver").
- **Preview fixes:** cluttered first candidates (barrel/tip hidden for the hook, glow halo, front key + back rim light), candidate A losing
  the tip (rolled diagonal), profile shots off-axis/too tight (axis-centred, wider), payoff bracket unreadable (lime bands instead), café
  close-up dominated by the boxy hand (back to E26's approved framing + a lime flash at the lead point per click), café caption touching
  the hair.

## Skill adjustments learned this round
- Thumbnail art direction: render two frame-0 candidates and judge them at 160 px in a grid with recent thumbnails; keep the brand pill off
  the dominant subject.
- A rolled camera (tilted up vector) turns a long horizontal mechanism into a portrait-friendly diagonal.

## Progress
- 2026-12-02: topic kept; sources verified; two frame-0 candidates (B chosen); narration; scene + choreography; preview passes; mix
  −14.6 LUFS, −1.6 dBTP, voice +16.2…+19.9 dB; checkpoint pushed; full render.

## QA summary (verification results; details in the output folder's qa/QA.md)
- (filled in after the full render)

## Publishing caption
`production/30s/2026-12-02-english-29/publishing-caption.txt` (from `script.json`; exact transcript + illustration note + 3 sources +
hashtags). Not published anywhere.

## Exact commands
`cd videos/recall/production/30s/2026-12-02-english-29 && WORKERS=3 ./build.sh`; `TTS=1 ./build.sh` also regenerates narration, word
timings and timeline; `python3 make_caption.py` regenerates the post copy.

## Next
Only on user request.
