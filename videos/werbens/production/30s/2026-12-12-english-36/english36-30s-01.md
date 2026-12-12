# 52 — English-36 (batch36, 2026-12-12) 30 s #01: "WHICH IS HER?" (Dove Real Beauty Sketches: the two-drawing mechanism)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-12-english-36`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 35 had already been delivered and pushed (4319ab3); local and
  origin `claude-video/werbens` were both at 4319ab3 with a clean tree.
- No batch 36 existed: no `2026-12-12-english-36` folder and no context/52.
- CLAUDE.md, `05-progress.md`, ALL topic records (`context/11` rows 01–37) and the app notes (context/17, 27) were read.
- The project was created from the english-35 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-12-english-36/werbens-30s-english36-01.mp4`.
- Thumbnail: `werbens-30s-english36-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch36, authorised 12 December 2026)
- **Topic:** Dove Real Beauty Sketches and the two-drawing mechanism. Verify the original campaign details; use exact current
  app.werbens.com branding.
- **Check:** actual delivered topics for repeats; substitute a fresh same-genre angle if repeated. Keep the approved format and feedback.
- **Cover:** two truthful 160 px thumbnails compared; the strongest is frame zero. Then an immediate hook, animated visual proof, payoff
  and a short relevant CTA.
- **Sound and type:** English narration and upper safe-area English captions only; original or licensed music under the voice.
- **Deliver:** exactly 30.000 s vertical 1080×1920 H.264/yuv420p with AAC. Verify full decode, frames, audio and captions. Commit and
  push the MP4 and the first-frame thumbnail to `claude-video/werbens` without overwriting past work. MP4 path:
  `videos/werbens/production/30s/2026-12-12-english-36/werbens-30s-english36-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against ALL prior records → not a repeat; the brief's topic is kept
**Search:** `git grep -i` over the whole Werbens workspace (context, production, briefs) for dove, real beauty, sketch, beauty,
unilever, forensic and artist; and the episode log `context/11` rows 01–37.

**Result:** no earlier episode covers Dove, Real Beauty or a sketch/portrait experiment. The nearest record is #06 Hindi-04 (an
honest before/after for a lint roller — same frame, same light, no beauty filter; its sources mention the UK ASA on beauty filters),
which is a different mechanism (a product's own before/after), not an outside observer's description compared with a self-description. "Unilever", "forensic" and "artist" appear in no earlier record. So
the brief's topic is fresh and is made as asked; nothing from another episode's sources, lines, visuals or camera grammar is reused.

## 3. Brand re-check (facts; 2026-12-12, batch36)
Live `https://app.werbens.com/` was re-checked with the batch-31 check script (HTTP 200 → `/app`; scratchpad `appweb-dl-1212`):
- The saved `app-info.json` (status, computed-colour table, fonts Manrope / Space Grotesk, logo URL) is byte-identical to the
  2026-12-11 snapshot (`appweb-dl-1211`).
- The logo `werbens-logo.svg` (sha256 816c1761…) was downloaded again (HTTP 200) and is byte-identical to the committed
  `assets/brand/app-werbens-logo.svg`.

## 4. Facts used (verified 2026-12-12) — tagged
1. **Dove press release, PR Newswire** — "FBI-Trained Forensic Artist Conducts a Social Experiment to Illustrate the Ongoing Struggle
   Women Have with Recognizing Their Own Beauty", dateline "ENGLEWOOD CLIFFS, N.J., April 16, 2013 /PRNewswire/", SOURCE Dove
   (https://www.prnewswire.com/news-releases/fbi-trained-forensic-artist-conducts-a-social-experiment-to-illustrate-the-ongoing-struggle-women-have-with-recognizing-their-own-beauty-203274031.html,
   HTTP 200, saved and read as text). Verbatim:
   - "The Real Beauty Sketches film features Gil Zamora, an FBI trained forensic artist who has used his trademark Compositure™
     Methodology to draw over 3,000 sketches during his 28-year career."
   - "The film documented Zamora creating composite sketches of seven women who were hidden behind a curtain and he used their
     self-descriptions as the basis of his drawings."
   - "Prior to their session with the forensic artist, each of the women were unexpectedly asked to spend a short period of time with
     a stranger without being told why. Zamora then drafted sketches from the stranger's depictions."
   - **"Most of the sketches drafted from the stranger's point of view showed a more beautiful, happier and frequently more accurate
     portrayal of the women"**.
   - Zamora: "the emotional reactions the women had when they viewed the composite sketches hung side by side".
2. **AFP via phys.org, 20 May 2013** — "Dove 'most-watched' online ad: Unilever"
   (https://phys.org/news/2013-05-dove-most-watched-online-ad-unilever.html; read through a fetch agent with verbatim quotes).
   Unilever said on Monday the film was "the most-watched Internet commercial of all time", having "been seen more than 114 million
   times on YouTube and other video platforms", "citing data from Unruly Media"; "Released last month"; the women were "sitting behind
   a curtain out of his view"; "He then produces a second set of drawings ... based on descriptions provided by strangers."
3. **Not reachable / not used:** Dove's own campaign pages, newswire.ca and unruly.co returned HTTP 403 to the fetch (not retried, no
   workaround). Later view counts (e.g. Guinness World Records, Think with Google) and the release's survey figures ("only 4% of women
   ... consider themselves beautiful"; "Over half (54%) ... their own worst beauty critic") are true per their sources but not needed for
   the mechanism, so none are on screen.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Same woman, two sketches. Why so different?" / WHICH IS / HER? | Hook question = **rhetorical framing**; two sketches of each woman (**documented**) | 1, 2 |
| L2 | "In Dove's Real Beauty Sketches, a forensic artist drew women he couldn't see." | **Documented** ("an FBI trained forensic artist"; "women who were hidden behind a curtain"; "sitting behind a curtain out of his view"); DOVE · 2013 chip (release dated 16 April 2013) | 1, 2 |
| L3 | "Sketch one: each woman described herself." | **Documented** ("he used their self-descriptions as the basis of his drawings") | 1 |
| L4 | "Sketch two: a stranger she'd met briefly described her." | **Documented** ("spend a short period of time with a stranger"; "Zamora then drafted sketches from the stranger's depictions") | 1, 2 |
| L5 | "Most strangers' sketches were more beautiful, happier, often more accurate." | **Documented, paraphrased** ("Most of the sketches drafted from the stranger's point of view showed a more beautiful, happier and frequently more accurate portrayal"); labels MORE BEAUTIFUL / OFTEN MORE ACCURATE | 1 |
| L6 | "About a month later, Unilever reported over 114 million views." / 114,000,000+ | **Unilever's own figure, attributed** ("seen more than 114 million times on YouTube and other video platforms", said on 20 May 2013 citing Unruly Media; the film was released in April 2013 → "about a month later"); UNILEVER · MAY 2013 chip | 2 |
| L7 | "Don't just claim it. Let people compare." | **Practical advice** drawn from the case — not a measured result | — |
| — | easels, paper, two pencil portraits, pencil, curtain, stool, pawns, bubbles, badges, ≠, clock, sparkles, check, phones, "!" burst, arrows, chips | **Illustration** | Original generic props (§7): the two portraits are of one invented, illustrated woman (no real person, no real sketch); no Dove logo, wordmark or campaign art; the phones are illustrative, not one per view |

**Not used:** any claim about sales or brand results; the artist's name and career figures (background only); the survey figures; any
later or larger view count.

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Overrides:** no new ones; the general `ɜː → ɜɹ` and "Werbens" (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept.
- **Numbers:** "114" is shown as digits in the caption and spoken through the `say` field ("one hundred fourteen million").
- **Rewrites for timing (before any render):** a first draft ran L6 into L7; L2 ("In Dove's …"), L3/L4 ("Sketch one: / Sketch two:"),
  L5 (dropped "looked" and "and") and L6 ("Unilever reported", no colon) were shortened, L7 became "Don't just claim it. Let people
  compare.", and the line starts were re-spaced with a 0.42 s file gap (voiced gaps 0.49–0.73 s; 0.53 s before the CTA).
- **ASR of the narration only (Whisper base.en, per line):** L1–L3 and L5–L7 word for word; L4 "Sketch 2" (digit spelling; the caption
  keeps "two:" through `WORD_TEXT_FIX`); L8 "Werbens" → "Warbins" (known).
- **Caption alignment:** `WORD_FIX` pins onsets in L2 and L4–L8 from the voiced segments of the envelope.

## 6. Final script (= final transcript) — 69 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: WHICH IS / HER?) | L1 | 0.16–2.47 | Same woman, two sketches. Why so different? |
| Super hook (the set-up) | L2 | 3.05–7.46 | In Dove's Real Beauty Sketches, a forensic artist drew women he couldn't see. |
| Build-up (sketch 1) | L3 | 8.08–10.14 | Sketch one: each woman described herself. |
| Build-up (sketch 2) | L4 | 10.87–14.03 | Sketch two: a stranger she'd met briefly described her. |
| Proof (the result) | L5 | 14.52–18.92 | Most strangers' sketches were more beautiful, happier, often more accurate. |
| Proof (reach) | L6 | 19.40–23.94 | About a month later, Unilever reported over 114 million views. |
| Payoff | L7 | 24.43–26.60 | Don't just claim it. Let people compare. |
| CTA | L8 | 27.14–29.35 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`):
- **A:** a wider studio view — both easels in front of the teal curtain.
- **B (chosen):** a tight frontal view of the two finished sketches side by side.

A first pass drew sketch 1's shading as zigzags that read as stubble; it was redrawn with parallel hatching (outer cheeks, dark circles,
under the chin), fuller lips and lashes before the comparison.

Why B won:
- The two faces, the thing the headline asks about, are about 1.5× the size at 160 px: sketch 1 reads darker with a down-turned mouth,
  sketch 2 lighter and smiling. In A the faces are small and the curtain adds nothing the headline needs.
- One focal point: the pair; nothing competes with "WHICH IS / HER?" (3 words, the accepted very large hook).

The opening pays it off: number badges 1 and 2 pop on "two" and "sketches", and a ≠ sign pops between them on "different?".

**Camera grammar (new): "the sketch studio".**
- the two finished sketches side by side (frame 0);
- they rewind to blank paper as the camera pulls back to the studio: two easels in front of a curtain;
- the curtain opens on the woman on a stool behind it and closes again on "couldn't see";
- in on easel 1 as her own description is drawn;
- up over the curtain: a stranger meets her briefly and takes her seat;
- down to easel 2 as the stranger's description is drawn;
- the two hung side by side; crane up over a field of phone screens;
- down to the pair for the payoff; CTA.

**Meaningful motion:**
- badges 1 / 2 on "two sketches"; the ≠ sign on "different";
- DOVE · 2013 chip on "Dove's"; the sketches un-draw and the easels part; the curtain opens on "a forensic"; the pencil (standing in for
  the artist) flies in on "artist" and taps on "drew"; the woman hops on "women"; the curtain closes on "couldn't see" (UNSEEN);
- badge 1 on "Sketch one"; her description bubble (a frowning doodle and scribble lines — no invented quote) on "each woman"; the pencil
  draws sketch 1 line by line, tip on the line (HERSELF);
- badge 2 on "Sketch two"; a stranger pops up on "stranger" (A STRANGER); they meet on "met"; a clock spins once on "briefly"; she steps
  aside and the stranger takes the stool; the stranger's bubble (a smiling doodle) on "described"; the pencil draws sketch 2;
- the easels slide together; sketch 2 glows and sparkles on "more beautiful" (MORE BEAUTIFUL) and hops on "happier"; the woman steps
  out in front and a check pops on sketch 2 on "accurate" (OFTEN MORE / ACCURATE);
- UNILEVER · MAY 2013 chip on "Unilever"; phones pop up outward from "reported", each playing the two sketches; a wave lights them and
  the count runs up to 114,000,000+ on "114 million views";
- a "!" claim pops on "claim" and bursts on "it"; a viewer steps up on "let" and looks from one sketch to the other; compare arrows on
  "compare" (COMPARE).

**Sparse type.** At most one big label at a time, at y 630 (OFTEN MORE / ACCURATE: two lines at y 660): UNSEEN · HERSELF ·
A STRANGER · MORE BEAUTIFUL · OFTEN MORE ACCURATE · 114,000,000+ · COMPARE. Everything else is wordless shapes and glyphs, apart from
the badges and the two chips.

**Captions.** English, in the upper band y 280–460, with 13 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene; event-tied piano notes (the ≠
sign, the curtain closing, sketch 1 done, sketch 2 done, the sparkle, the check, the lit phones, the compare arrows, CTA spread); foley
for pops, the rewind, the curtain, pencil strokes, clacks, the clock, slides, shimmer, chips, the phones, the claim burst and the
tile; −15 LUFS. New synthesised foley types: `pencil`, `rewind`, `curtain`.

**Brand.** Dark navy, the app palette (teal / mint / white; the curtain in teal, the graphite in the app's ink navy on off-white
paper), and the unchanged logo on the CTA tile and the thumbnail.

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (B) | the two finished sketches side by side; headline WHICH IS / HER? |
| 0.42–2.95 | slow push | badges 1 / 2 (0.9, 1.14); ≠ sign (2.14–2.42) |
| 2.95–3.95 | pull back | badges and ≠ out (3.05–3.3); DOVE · 2013 (3.38); the sketches un-draw (3.12–3.95); the easels part (3.2–3.9) |
| 3.95–7.55 | the studio | the curtain opens (5.0–5.5) on the woman on her stool; the pencil flies in (5.86–6.15), taps (6.37); she hops (6.62); the curtain closes (7.0–7.45); UNSEEN |
| 7.55–10.95 | easel 1 | badge 1 (8.07); her bubble (8.97); sketch 1 drawn (9.45–10.95); HERSELF |
| 10.95–13.2 | high over the curtain | the stranger pops up (11.97); A STRANGER; they meet (12.82); the clock (12.85–13.3); the swap (13.0–13.3); the stranger's bubble (13.2) |
| 13.2–15.0 | easel 2 | sketch 2 drawn (13.5–14.8); bubble out; the pencil leaves (15.0–15.35) |
| 15.0–19.25 | side by side | the easels slide together (15.1–15.5); glow + sparkles (16.2); MORE BEAUTIFUL; hop (17.12); the woman in front (17.75); check (18.39); OFTEN MORE ACCURATE |
| 19.25–23.9 | crane up | UNILEVER · MAY 2013 (20.65); phones pop up (21.45–22.55); the wave lights them (22.2–23.55); 114,000,000+ counts up (22.22–23.0); phones and people sink (23.8–24.1) |
| 23.9–26.8 | the pair | "!" claim (25.01), bursts (25.3–25.48); the viewer (25.5) looks left and right; compare arrows (25.95); COMPARE; badges shrink (26.62–26.8) |
| 26.8–30 | CTA | the stage sinks (26.72–27.02) while the camera holds until 26.8, then moves to the tile (27.12); logo tile (26.86–27.22); wordmark (27.62) + tagline |

## 9. QA (details in `production/30s/2026-12-12-english-36/QA.md`)
- **Final file:** render 2, `werbens-30s-english36-01.mp4`, sha256 `60b1f6d55c983dda612bc1d438ac38ae4dd35a3bac3e48fa7b0447551a9e9cbb`, 8,365,668 bytes.
- **Streams:** 30.000000 s (format / video / audio); 900 decoded frames; H.264 High 1080×1920 yuv420p 30/1; AAC-LC 48 kHz stereo
  ~193 kb/s; full decode with `-xerror`: 0 errors; render log EXIT 0 with only Chromium "GPU stall due to ReadPixels" notices.
- **Audio:** −15.0 LUFS integrated, true peak −1.9 dBFS, LRA 2.4 LU; float mix and stems 0 NaN / 0 Inf; voice −20.7, music −31.6,
  foley −37.9 LUFS.
- **ASR (Whisper base.en, final MP4):** the full-mix pass hears every script word in order (the app name "Wurbans"). Per line: L1–L3
  and L5–L7 exact; L4 "two:" written as the digit "2"; L8 "Warbins" (known). No human listening was performed.
- **Captions / safe areas:** caption coverage complete (13 groups); `src/qa_dom.mjs 1` on all 900 frames: 0 issues (pill x 100–900,
  y 293–447; headline 13 frames; labels x 116–884, y 562–1457; one big label at a time).
- **Thumbnail:** `werbens-30s-english36-01-thumbnail.png` (sha256 `f9d1a1c8…`, 1080×1920) + `.jpg` (`d314584a…`); re-rendered
  after render 2 and byte-identical to the candidate-B render compared at 160 px.
- **Frame review (stills):** transition sheet (50 frames), contact sheet, dense cut sheets `qa/cuts.png`, `qa/cuts-b.png`,
  `qa/cuts-c.png`, `qa/cuts-crane.png`, `qa/cuts-d.png`. Render 1's review found badges 1 and 2 rising into the caption band beside
  the pill (26.77–26.83 s) and floating beside the logo tile (26.9 s) as the camera dropped toward the tile while the stage was still
  sinking; fixed in render 2 (the badges shrink at 26.62–26.8 s; the camera holds the payoff framing until 26.8 s, then moves to the
  tile at 27.12 s). Render 2 differs from render 1 only from frame 753 on: frames 0–752 match exactly (MSE 0.00); frames 753–798 differ by MSE ≤ 1 with no visible change, and frames 799–866 (26.63–28.87 s, the badge exit and the move to the tile) carry the fix (MSE > 1); the decoded sound track is bit-identical (same MD5).
- **Earlier outputs:** all 38 earlier Werbens MP4s match their committed git blobs.

## 10. Progress / provenance log (this round)
- Topic check: no Dove, Real Beauty, sketch or Unilever record in any context file or delivered episode → the brief's topic is kept
  (§2).
- Sources read on 2026-12-12: Dove's press release (PR Newswire, 16 April 2013) and AFP via phys.org (20 May 2013), with verbatim
  quotes (§4). newswire.ca, unruly.co and a direct phys.org request returned 403 and were not retried.
- Brand re-check `appweb-dl-1212` identical to 2026-12-11; the logo is byte-identical to the committed asset.
- Narration synthesised (8 lines; L6 says "one hundred fourteen million"); `WORD_FIX` pins and `WORD_TEXT_FIX` ("two:") applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`; new `src/timeline.js`; new foley types `pencil`, `rewind`, `curtain` in `src/audio.mjs`.
- Frame-0 candidates rendered; sketch 1's zigzag shading (read as stubble) redrawn as parallel hatching with fuller lips and lashes,
  sketch 2's target-like eyes replaced by shaded spiral irises; compared at 160 px; B chosen.
- Stills passes `build/st1`–`build/st4` reviewed and fixed: labels touching the badges (easel and side-by-side shots reframed lower),
  badge 2 cut by the frame edge in the high shot (reframed), the clock too small (1.6×), faint sparkles (stronger glow, bigger stars),
  phones reading as dark cards (mint-framed screens, bigger and fewer), the claim fading to a grey ghost (now bursts by scale), far
  phones near the caption band and lingering in the descent (fog tightened, phones beyond z −1.6 removed, earlier sink).
- `node src/qa_dom.mjs 1` before the render: 0 issues on all 900 frames; caption coverage complete.
- Render 1 (full) reviewed frame by frame as stills: badges rose into the caption band and floated beside the logo tile during the
  move into the CTA → the badges now shrink right after "compare" and the camera holds until 26.8 s; checked in stills `build/st5`.
- Render 2 (full) delivered; QA as in §9.
