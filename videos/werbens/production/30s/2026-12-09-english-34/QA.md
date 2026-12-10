# QA — Werbens English-34 30 s #01 "WHO'S RIGHT?" (final export = render 4)

**File:** `videos/werbens/production/30s/2026-12-09-english-34/werbens-30s-english34-01.mp4`
**sha256:** `91e1a8997c68e1506a06f1fd2bca1e58d25dfa2bd270f8a9111d3542cedca1c9` · 9,385,194 bytes · checked 2026-12-10
**Thumbnail (= frame 0 + logo row):**
- `werbens-30s-english34-01-thumbnail.png` (1080×1920; sha256 `ead2c4ecda88254b77cf5f90e0068c940cd8e981dd0d4971893776a63775f7d0`)
- `.jpg` (sha256 `2f46bb23e8367ae579fb31e57908603dc77745a2a1429b71bc5c7aa307dbd10c`)
- Re-rendered after render 4 (`build/thumb/t_0.00.png`); byte-identical to the exported PNG and to the candidate-A render
  used in the 160 px comparison.

**Rules checked against:** `context/27-approved-feedback-rules-2026-11-11.md`, including §5 (first-frame rule) and §6 (caption
band y 280–460), and the batch34 brief (verify the history; check past deliveries for repeats; two truthful frame-0 thumbnails
compared at 160 px; hook, visual proof, payoff, relevant CTA).
**Topic:** the brief named the Michelin Guide (encouraging motorists to travel farther). That repeats #28 English-26 "WHY GIVE IT
AWAY?" (2026-11-29, same angle), so it was replaced by a same-genre brand-made-book topic not covered before: how the Guinness Book of
Records began as a brewery promotion to settle pub arguments. See `context/50` §2.
**Sources:** cited and quoted in `context/50` §4 — Guinness World Records' own "Our story" page and its timeline.

## 1. Streams / duration (`qa/ffprobe.json`, `qa/*-stream.txt`, `qa/format.txt`, `qa/decode.log`)
| Check | Required | Measured | Result |
|---|---|---|---|
| Duration (format / video / audio) | exactly 30.000 s | 30.000000 / 30.000000 / 30.000000 | PASS |
| Frames (decoded count) | 900 | nb_read_frames = 900 | PASS |
| Video | 1080×1920, 30 fps, H.264, yuv420p | h264 High, 1080×1920, yuv420p, r/avg 30/1 | PASS |
| Audio | AAC | AAC-LC, 48000 Hz, 2 ch, ~193 kb/s | PASS |
| Full decode | 0 errors | `ffmpeg -xerror … -f null -` OK (0 errors) | PASS |
| Render log | no page errors | `build/render4.log`: video written in 641.1 s, EXIT 0, "PAGE ERRORS/WARNINGS:" empty; the only console lines are 4 Chromium driver performance notices ("GPU stall due to ReadPixels"), as in earlier batches | PASS |

## 2. Thumbnail and first frame (context/27 §5; batch34 brief)
**Frame 0** (`qa/frames/f000.jpg`): two pints of stout stand on teal mats on a dark pub table. Over them, two speech bubbles press
together — a game bird and "?" against a game bird and "!" — over an amber clash spark. "WHO'S / RIGHT?" is set large on clear dark
navy above. There is no intro and no fade. The same image is the thumbnail, with the app logo row added below.

**Art direction:**
- one strong focal point: the spark where the two bubbles meet, centred between the two pints;
- immediate visual tension: two sides of an argument pushing against each other;
- spare large text: 2 words, white + mint, with nothing behind them;
- palette: navy, teal, mint, white; amber only in the spark; dark wood and stout as natural materials.

**Two candidates, compared at 160 px:**
- **The candidates:** A was frontal: both pints and both bubbles clashing over the spark. B was a high three-quarter view from the
  right, closer on the clash. Both were rendered (`CAND=A|B`, with the logo row) and placed at 160 px wide in a phone grid. A first
  pass had a glossy teal-tinted table, grey-looking stout and a thin line burst that read as stray marks, and B's bubbles sat behind the
  headline; the table was made matte, the glass thinner, the burst became one solid spark and both cameras were re-solved before the
  comparison.
- **Why A won:**
  - A reads as one shape (two pints, two bubbles, one spark); in B the bubbles overlap so the "?" is hidden, and the logo row covers
    the right pint;
  - A shows the whole argument at once (two drinkers, two answers, one clash);
  - both headlines read at 160 px.
- **Evidence:** `qa/thumbnail-phone-grid.png`. Only the winner is exported.

**Payoff of the thumbnail in the opening shot:**
- the headline clears at 0.42 s;
- the bubbles butt on "Why", "brewery" and "publish" (0.15, 0.6, 1.11 s) while the camera pushes in;
- they part, and a thick book drops between the pints on "book" (1.36–1.66 s) and glows on "records" (1.95 s).

## 3. Story structure + pacing
| Part | Required | As built (narration on air) |
|---|---|---|
| Hook | 0–2.6 s | L1 "Why would a brewery publish a book of records?" 0.15–2.21 s. Butts; the bubbles part; the book drops between the pints and glows. |
| Super hook | 2.6–7.1 s | L2 "Guinness's managing director argued about Europe's fastest game bird." 2.68–6.71 s. EARLY 1950s chip; butts on "argued" and "about"; two game birds race over the table, swapping the lead on "fastest" and "bird" (FASTEST BIRD?). |
| Build-up | 7.1–14.5 s | **L3 (7.18–8.73 s):** three reference books pop up, open on blank question pages, NO ANSWER, shut and topple. **L4 (9.18–14.21 s):** 1954 chip; crane up as seven pub tables pop in with a question over each; the book glows on "idea", opens on "book"; the questions fly into it (PUB ARGUMENTS). |
| Proof | 14.5–22.9 s | **L5 (14.68–18.02 s):** twin card boxes slide in on "twins", light on "Norris" and "Ross"; 8 fact cards fly into the book; it shuts; 1955 stamp (FACT-FINDERS). **L6 (18.48–22.70 s):** crane back as 23 copies stack into a tower (BY 1974; 23,950,000); the tower clears. |
| Payoff | 22.9–26.5 s | L7 "Find what your customers argue about. Publish the answer." 23.18–26.35 s. The two pints and bubbles return and butt on "argue"; the book opens on "Publish"; an answer card pops up on "answer" and both bubbles flip to a check (THE ANSWER). |
| CTA | 26.5–30 s | L8 "Follow Werbens to decode how brands sell." 27.03–29.29 s. The stage clears at 26.5 s; the logo tile pops up 26.62–26.98 s; the wordmark appears at 27.53 s. |

**Claims** (tagged in `context/50` §4):
- **Documented ("Our story"):** Sir Hugh Beaver, "Managing Director of the Guinness Brewery"; "argued about the fastest game bird in
  Europe and failed to find an answer in any reference book"; "In 1954 … the idea for a Guinness promotion based on the idea of
  settling pub arguments"; the twins Norris and Ross McWhirter, "fact-finding researchers from Fleet Street", compiled it; the idea
  "came about in the early 1950's" (EARLY 1950s chip).
- **Documented (timeline):** first edition published 27 August 1955 (the stamp); 1974 "sales totalling 23,950,000" (said as "nearly 24
  million", shown exactly with a BY 1974 chip).
- **Hook question:** rhetorical framing (L1).
- **Advice:** L7.
- **Illustration:** all props. Generic pints, bubbles, birds, books, tables, card boxes, cards, tower and answer card. No Guinness harp,
  label, wordmark, real cover or book title; no person is depicted; the tower is illustrative (not one copy per million).
- **Not claimed anywhere:** that the book sold more beer, or any other marketing result for Guinness; the bird species; the page count;
  any giveaway. The sources give none of these.

## 4. English narration, intelligibility and caption timing (`qa/asr-mix.json`)
**Voice:** the established Meshline/Recall narrator (Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us), newly
synthesised. English only. Pauses between lines (`src/words.json`): 0.45–0.48 s between L1–L7; 0.68 s before the CTA.

**ASR** (Whisper base.en on the final mixed MP4, `src/asr_mix.mjs` → `qa/asr-mix.json`):
- **L1, L2, L3, L4, L6 and L7 match the script word for word** (9/9, 9/9, 6/6, 12/12, 7/7, 9/9 as the checker counts tokens;
  L4's colon is heard as a comma).
- **L5 8/9:** "McWhirter" is heard as "McWhorter", a near-homophone of the name as spoken; every other word matches. The caption
  shows the script spelling.
- **L8 6/7:** the app name "Werbens" is transcribed "Warbins" (the full-mix pass gives "Wurbans"). This is the same known ASR limit
  with the established brand pronunciation as in every earlier episode. The on-screen caption and the wordmark spell it correctly.
- Render 3's mix gave the same transcript; render 4 uses the identical sound track.

**ASR only; no human listening was performed in this cloud session.** I did not watch the video in real time; frames were inspected
as stills (§7).

**Captions:** 14 groups, each on screen for 0.90–3.28 s (the shortest are the first half of L1, 0.42–1.32 s, once the headline clears, and
"Fact-finding twins", 14.58–15.53 s); the CTA group holds from 26.93 s to the end. Words brighten at their onsets (Whisper timing plus `WORD_FIX` pins for L1–L8,
read from the voiced segments of the envelope). `src/qa_caption_cover.mjs` checks that the groups cover every script word in order,
with no gap (`qa/caption-coverage.txt`: all words covered).

**Audio:**
- final mix: −15.0 LUFS integrated, true peak −1.9 dBFS (astats peak −1.89 dBFS), LRA 2.5 LU, flat factor 0;
- float mix and stems: 0 NaN, 0 Inf;
- stems: voice −21.0, music −31.6, foley −37.4 LUFS;
- `src/audio.mjs` (seeded) was run again after the last timeline edit: all five WAVs came out byte-identical.

It is the same recipe as earlier episodes: one held chord per scene, event-tied piano notes, synthesised foley, no loops or samples.

## 5. Captions, headline, labels and safe areas (`qa/dom-bounds.json`, every frame)
`src/qa_dom.mjs 1` sampled all 900 frames and found 0 issues:
- **Captions:** the pill spans x 145–855, y 293–447; the caption lines span x 175–825, y 309–429 (inside the y 280–460 band). At most 2
  lines.
- **Headline:** the frame-0 headline appears in 13 frames only (0–0.42 s), at x 173–827, y 330–777, never with a caption or a label.
- **Labels:** the big labels (and the CTA wordmark/tagline) span x 132–868, y 562–1457. None is in y < 300, none is under the caption,
  never two at once, no overlaps.

**Scene objects near the caption band:** the DOM check does not measure these, so they were checked in the frame review (§7): the
falling book (it now drops from a lower height and scales in), the bubbles, the birds, the reference books, the room of tables (no
tables further back than z −1.3; crane target z −0.95), the questions flying into the book (the far ones swing in round the sides —
see §7), the card boxes, the tower (its top stays below the 23,950,000 label) and the payoff answer card all stay below the caption pill.

## 6. Brand (live app.werbens.com, re-checked 2026-12-10; `context/17`, `context/50` §3)
- The saved page snapshot is byte-identical to 2026-12-06.
- The dark-navy app theme and app palette are used throughout (teal / mint / white props; amber only in the clash spark; dark wood and
  stout as natural materials).
- The logo tile uses the unchanged app logo SVG (sha256 816c1761…). The wordmark is Space Grotesk 700 with the gradient.
- No Guinness harp, label, wordmark or book cover; no real people and no platform logos.

## 7. Visual review of the final MP4 (frames as stills; `qa/transition-sheet.png`, `qa/cuts*.png`, `qa/contact-sheet.png`)
Every move and the ending were inspected:
- frame 0 and the headline-to-caption handover (0.40–0.53 s); the butts and the push in (0.15–1.2 s);
- the bubbles parting and the book dropping, landing and glowing (1.3–2.6 s); the EARLY 1950s chip and the butts (3.1–4.2 s);
- the birds racing and swapping the lead (4.85–7.25 s);
- the reference books popping up, opening blank, toppling (7.5–9.3 s);
- the crane up, the 1954 chip, the tables and their questions (9.3–11.5 s);
- the book opening and the questions flying in (12.58–13.95 s); the tables sinking (14.25–14.65 s);
- the card boxes, the fact cards, the book shutting and the 1955 stamp (15.35–18.45 s);
- the crane back, the tower, 23,950,000 and BY 1974 (18.68–22.75 s); the tower clearing (22.72–23.12 s);
- the bubbles returning and butting (23.15–24.7 s); the book opening, the answer card and the flip to checks (25.37–26.4 s);
- the CTA tile (26.62 s) and the CTA hold to the last frame (27.0–29.97 s).

The dense sheets show the main transitions every 2–5 frames:
- `qa/cuts.png`: 1.30–2.60 and 5.60–7.00 s;
- `qa/cuts-b.png`: 12.90–14.90 and 22.50–23.80 s;
- `qa/cuts-c.png`: 8.60–10.10 and 25.30–26.87 s;
- `qa/cuts-zip.png`: every frame 13.17–13.73 s (the questions flying into the book), cropped to the top 1200 px.

Objects stay in frame through every move and no frame is empty. At 23.07 s the caption is between lines L6 and L7 for a few frames
while the tower's copies scatter; this is transitional.

**Reviews and fixes before the final render** (stills passes `build/s1`–`build/s4`, then renders 1–3):
- frame 0: matte table, thinner glass, one solid spark; B's bubbles moved off the headline; both cameras re-solved;
- stills pass 1: the birds were small and wide (tighter camera, 1.4× birds); the reference books hid behind the pints (higher camera);
  the shot over the open book was too far (closer); the card boxes hid behind the pints (moved to the front); the bubbles' cross-fade
  to the checks looked ghostly (now a card flip); the room's tables were dark (lit a little from within); the flying questions passed
  under the PUB ARGUMENTS label (faster stagger, label from 13.72 s); the stamp was enlarged; the tower's copies fell from lower;
- render 1's frame review: the room's farthest questions sat behind the caption pill at 11.0–11.5 s (tables beyond z −1.3 removed,
  seven remain; crane target z −0.95); the falling book passed behind the caption band at 1.5 s (it now drops from 0.4 above the table
  with a 0.1 s scale-in); the card boxes were cut by the frame edge (x ±0.17); the BY 1974 chip covered the tower's base (y 1775); the
  birds flew too close to the label (y 0.235);
- render 2 was stopped part-way: writing the docs showed that two caption groups dropped the last word of their line (L4 "arguments",
  L6 "copies"); the group ranges were fixed (L4 7–13, L6 4–9) and `src/qa_caption_cover.mjs` was added to the build so that a group
  gap fails the build;
- render 3's dense frame review: in frames 399, 404 and 406 (13.30–13.53 s) a question flying into the book from one of the five tables
  behind the hero table passed under the caption pill (the pill stayed on top and the text stayed readable, but it is a prop behind the
  pill). Those five questions now swing in round the sides of the frame on a curve (control point x ±0.9, y 0.4, z −0.1), chosen by
  projecting every path for both camera keys of the shot so that no question's projected outline comes within about 50 px of the pill; the two near
  questions keep their arc. Stills of every frame 13.17–13.73 s confirmed the band stays clear before rendering; in the final MP4 the highest point of any
  flying question in that window is y 714 (frame 406), 267 px below the pill's bottom edge (`qa/cuts-zip.png`). Compared frame by
  frame with render 3, render 4's picture changes only in frames 398–409; frames 0–363 and 619–899 are bit-identical, and the
  frames between differ only by encoder noise (MSE ≤ 0.64).

**Renders:**
- render 1: the full render; superseded after the frame review (not delivered);
- render 2: stopped part-way for the caption-group fix (not delivered);
- render 3: the full render; superseded after the dense frame review (not delivered);
- render 4: the delivered file. Its sound track is the same mix as render 3 (the fix moved only the flying questions; their zip sounds
  keep their times).

## 8. Checks not performed
- No human listening and no real-time viewing (cloud session).
- Not tested on a phone or inside a platform app (the thumbnail was judged on a 160 px phone-grid mock).

## 9. Earlier outputs
All 36 earlier Werbens MP4s (including english-33 `876b246a…`) match their committed git blobs; nothing was deleted or overwritten.
