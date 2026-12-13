# 51 — English-37 30 s #01: Chien-Shiung Wu and the fall of parity (cover "MIRROR / BROKEN") (eighteenth episode under the 2026-11-17 feedback addendum in `25`)

- **Batch folder:** `videos/aarambh/production/30s/2026-12-13-english-37/`
- **Final file:** `aarambh-30s-english37-01.mp4`
- **Thumbnail:** `aarambh-30s-english37-01-thumbnail.png` (= frame 0)
- **Hashes:** `qa/sha256.txt`

Facts, creative decisions and verification results are kept in separate sections below.

## The brief (persisted so future iterations can follow it)
"Batch 37 • 2026-12-13-english-37 • aarambh. Produce one fresh English 30-second app video. Chien-Shiung Wu and the experiment that overturned a symmetry assumption in physics. Use a cleared portrait and distinct VOX scrapbook transitions. Check delivered episode history and substitute a substantially different verified same-genre subject if this repeats one. Keep the approved creative format and feedback. Compare two truthful thumbnail options at 160px and use the clearer as frame zero, with one strong focal point, visual tension and minimal large text. Build the hook, animated proof, useful payoff and short app CTA. English narration and upper safe-area English captions only, original or licensed music below speech. Render exactly 30.000s vertical 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and push the finished MP4 and frame-zero thumbnail on cumbersomeamir/animations branch claude-video/aarambh, preserving previous outputs."

## Pre-flight (2026-12-13)
- No active work; batch 36 complete and pushed (`4407408`; record 50); no batch-37 folder existed (`test ! -e`).
- 56 GB free disk; the environment survived (CTA take md5 `611764a9c0d221296c83fac17f219cd4` unchanged).

## Topic check (no repeat; topic kept)
- Episodes 01–38 in `11-production-format.md` and records 26–50: no Wu, parity, cobalt, beta decay, symmetry or mirror episode (grep clean). The briefed topic was kept.

## Verification (what is documented)
- **NIST SP 958 pp. 111–115** (R. P. Hudson, "Reversal of the Parity Conservation Law in Nuclear Physics"):
  - "In late 1956, experiments at the National Bureau of Standards demonstrated that … parity does not hold in the beta decay of 60Co nuclei"; carried out by "C. S. Wu of Columbia University in collaboration with NBS staff members Ernest Ambler, Raymond W. Hayward, Dale D. Hoppes, and Ralph P. Hudson".
  - Parity conservation: "two physical systems, one of which is a mirror image of the other, must behave in identical fashion"; "Since 1925, physicists had accepted the principle that parity is conserved".
  - Lee and Yang proposed the 60Co test; "Yang and Lee had turned to … Chien-Shiung Wu".
  - Method: 60Co in a thin surface layer of a cerous magnesium nitrate crystal; adiabatic demagnetization; "temperature fell to about 0.003 K"; a solenoid polarized the nuclei; anthracene counter about 2 cm above the source; field reversed.
  - Result: "the emission of beta particles is greater in the direction opposite to that of the nuclear spin. Thus, a spinning 60Co nucleus has a beta emission distribution that is not the same as that of its mirror image."
  - Fig. 1: "The page of Ernest Ambler's notebook recording the first definitive evidence that parity is not conserved. The comment to that effect at the top left of the page was added by Ralph Hudson."
  - Paper: Phys. Rev. 105, 1413–1415 (1957).
- **NIST "The Fall of Parity"** pages: results "between Christmas of 1956 and New Year's Day"; "Physicists had long assumed the opposite"; photo captions (team at the apparatus; sketch of the apparatus).
- **OSTI 4358546:** the paper's record (authors, title, published Feb. 15, 1957).
- **Mirror physics used in the cover:** spin is an axial vector; in a mirror parallel to the spin axis the spin reverses while the electrons' up/down direction does not (NMAH/Forman explanation summarised on NIST's pages). The cover's reflection is drawn that way.

## Licences and image choices
- **Portrait:** AIP ESVA "Informal portrait of Chien-shiung Wu" via Commons, CC BY 4.0 with AIP's credit line. Licence read from Commons; `repository.aip.org` returned 403 (not worked around).
- **NBS images:** team photo, apparatus sketch and Ambler's notebook p. 90 are NBS (U.S. government) works published by NIST.
- **Not used:** the 1976 White House medal photo (PD, downloaded as a backup only); Smithsonian Institution Archives Flickr photos (weaker statement); the NMAH mirror illustration (copyright unclear); the APS paper scan (APS showed a browser check, not worked around). The paper's header is typeset.

## Thumbnail art direction (two candidates, phone-grid comparison)
- A "MIRROR / BROKEN": a spinning cobalt-60 nucleus, a cracked standing mirror, the reflection spinning the other way with electrons still going down.
- B "SHE TESTED / THE MIRROR": her portrait as hero print with a mirror shard.
- Compared at 160 px beside ep36, ep35, ep34, ep33 (`qa/thumbnail_phone_grid.png`); A chosen: one lit focal point (the glowing crack), visible tension (the reflection disagrees), two 6-letter words at full 168 px versus B's two 10-letter lines at 137–139 px, distinct from the last two portrait covers. Details: `qa/thumbnail_candidates.txt`.

## First frame (rule)
- Frame 0 is the finished candidate-A composition, no caption, no fade (mean luminance 72.9/255); frame 0 vs thumbnail 1.61/255 (H.264 only).
- Audio from 0.00 s (bell and shimmer); narration placed at 0.05 s (first window above −34 dBFS at 0.08 s).

## Story structure
| time (s) | narration | picture | transition in |
|---|---|---|---|
| 0.00–1.88 | Does nature care about left and right? | cover animates: nucleus and reflection spin, electrons stream, light runs down the cracked glass; headline fades at 1.55 | — (frame 0) |
| 2.22–5.79 | Physicists assumed not: a mirror world would work the same. | two spinning tops either side of a mirror; MIRROR RULE; two check marks | mirror flip (1.88–2.22) |
| 6.10–9.70 | In 1956, Chien-Shiung Wu and colleagues tested it. | her portrait; "1956"; the 1957 paper header with her name, then the colleagues highlighted; NBS team print | slide (5.79–6.10) |
| 10.00–12.57 | They chilled cobalt-60 near absolute zero, | NBS sketch; ring on the specimen, COBALT-60; camera in; readout 300 K → 0.003 K | page turn (9.70–10.00) |
| 13.02–21.48 | lining up its spinning nuclei. The rule said electrons should fly out equally both ways. Instead, more shot out opposite the spin. | 12 nuclei align; one nucleus with UP/DOWN counters; equal bars, PREDICTED: EQUAL; reset (prediction kept dashed); lopsided run, OPPOSITE THE SPIN; the glass cracks | dive into the specimen (12.57–13.02) |
| 21.95–23.75 | The mirror rule, parity, was broken. | Ambler's notebook p. 90; camera in; "Dec 27. 1956." then "PARITY NOT CONSERVED!" highlighted | shatter (21.48–21.95) |
| 24.08–26.65 | Lesson: test the rules everyone trusts. | portrait; TRUSTED struck through; TESTED stamp | slide (23.75–24.08) |
| 27.05–30.00 | Download Aarambh to support livelihood tools. | CTA card | slide (26.65–27.05) |

## Final script (English; 71 words)
S1 0.05 "Does nature care about left and right?" · S2 2.22 "Physicists assumed not: a mirror world would work the same." · S3 6.12 "In 1956, Chien-Shiung Wu and colleagues tested it." (TTS "In nineteen fifty-six, Chen-Shoong Woo and colleagues tested it.") · S4 10.00 "They chilled cobalt-60 near absolute zero, lining up its spinning nuclei." (TTS "cobalt sixty") · S5 15.25 "The rule said electrons should fly out equally both ways." · S6 19.08 "Instead, more shot out opposite the spin." · S7 21.80 "The mirror rule, parity, was broken." · S8 24.10 "Lesson: test the rules everyone trusts." · S9 27.05 "Download Aarambh to support livelihood tools." (approved CTA take, byte-identical).

## Sources (accessed 2026-12-13)
- https://nvlpubs.nist.gov/nistpubs/sp958-lide/html/111-115.html (and the PDF, Fig. 1)
- https://www.nist.gov/pml/fall-parity and subpages (reversal-parity-law-nuclear-physics, parity-whats-not-conserved, photo gallery)
- https://www.osti.gov/biblio/4358546
- https://commons.wikimedia.org/wiki/File:Informal_portrait_of_Chien-shiung_Wu.jpg

## Claim map (documented, interpretive, illustrative)
- Documented: physicists assumed mirror symmetry (parity) in all interactions; 1956 NBS experiment by Wu with Ambler, Hayward, Hoppes, Hudson; cobalt-60 cooled to about 0.003 K; nuclei polarized ("lining up"); more beta electrons emitted opposite the spin; parity not conserved; the notebook page and its date.
- Interpretive: "The rule said electrons should fly out equally both ways" (what parity conservation predicts for this setup, per NIST's explanation); "Lesson: test the rules everyone trusts" (the episode's takeaway).
- Illustrative: nuclei, spin rings, electron streams, the two counters and bars (the real set-up used one counter and reversed the field), the 22/78 split drawn, the tops and mirrors, the shatter.

## Style (rule `25` incl. both addenda; approved animation-direction skill, editorial "Vox scrapbook" mode)
- One idea per scene, at most one short label (pill or readout) per scene; real portrait and NBS documents as taped prints; distinct pages (cool grey tops page, cream document page, lab page, dark nuclei scene, notebook, lesson page).
- Six distinct transitions: mirror flip, slide, page turn, dive, shatter, slide (+ CTA slide).
- Captions: Inter 800 54 px plates at y 300–460, x 143–857; 13 groups.
- Music: original procedural pads + sparse plucks, ducked under speech; SFX per action, counter clicks from exported arrival times.

## QA (final export)
- ffprobe: H.264 High yuv420p 1080x1920 30/1, 900 frames, 30.000000 s; AAC LC 48 kHz stereo 30.000000 s; 900 frames decoded; full decode with `-xerror`: no errors.
- Loudness −15.0 LUFS, true peak −2.0 dBTP, LRA 3.1 LU; peak −2.01 dB, flat factor 0 (no clipping).
- ASR: tiny.en word for word apart from "Chen Xung -Wu", "cobalt 16 -year" (for "cobalt-60 near"), "rules", "RM"; small.en without a prompt word for word apart from "Chen Shung-woo" and "R.U.M.B"; with a name prompt word for word, no prompt echo (`qa/asr_small_crosscheck.txt`).
- Sync table (`qa/sync.txt`): 27 events; the 17 word-tied cues lead their words by 0.08–0.31 s; transitions end at the placed sentence starts.
- Caption bounds (`qa/caption_bounds.txt`): widest 654 px, plate 714 px, inside x 100–900.
- Contact sheets reviewed (`qa/contact_representative.jpg`, `qa/contact_transitions.jpg`). One fix after the first full render: the nuclei grid did not fade while zooming into the counter scene (the nucleus helper sets its own alpha), so it overlapped the counters around 15.4 s; the fade now goes through the helper's alpha, re-rendered and re-checked.

## Remaining limits
- No human listening (ASR checks only); her name is approximated by TTS ("Chen-Shoong Woo").
- AIP licence verified via Commons only (AIP site 403). APS paper text not read directly (bot check); facts from NIST and OSTI.
- NIST images are low resolution (sketch upscaled 2x; team photo 379x501, shown small).
- Wikimedia API and originals returned HTTP 429 at times; only standard thumbnail sizes were fetched, with waits.
