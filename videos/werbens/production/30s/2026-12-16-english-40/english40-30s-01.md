# 56 — English-40 (batch40, 2026-12-16) 30 s #01: "SOAP / OPERA?" (why TV dramas are called soap operas — replacing the repeated Guinness Book of Records topic)

App Werbens · com.werbens.app · repo cumbersomeamir/animations · branch `claude-video/werbens` · assigned account
info@tensorblue.com (CLAUDE.md) · batch `2026-12-16-english-40`.

Pre-edit checks:
- No earlier work was still running when the brief arrived. Batch 39 had already been delivered and pushed (b41cba5); local and
  origin `claude-video/werbens` were both at b41cba5 with a clean tree.
- No batch 40 existed: no `2026-12-16-english-40` folder and no context/56.
- CLAUDE.md, `05-progress.md`, all topic records (`context/11` rows 01–41) and the app notes (context/17, 27) were read.
- The project was created from the english-39 skeleton (including `.gitignore` and `src/assemble.py`); `node_modules` is a gitignored
  symlink to english-31's install.

Output:
- Video: `videos/werbens/production/30s/2026-12-16-english-40/werbens-30s-english40-01.mp4`.
- Thumbnail: `werbens-30s-english40-01-thumbnail.png` (and `.jpg`) = **frame 0 plus the app.werbens.com logo/wordmark**. It is the
  winner of a two-candidate comparison (§7).

## 1. Brief (batch40, authorised 16 December 2026)
- **Topic:** how the Guinness Book of Records turned pub arguments into brand recall. Verify origins; use the exact app.werbens.com
  branding.
- **Check:** the actual delivered history; if the topic repeats one, substitute a verified same-genre topic. Keep the approved
  app-specific format and feedback.
- **Cover:** two truthful thumbnails compared at 160 px; the stronger is frame zero. A strong focal point, sparse large text, a hook,
  animated proof, a payoff and a relevant CTA.
- **Sound and type:** English narration and upper safe-area English captions only; original or licensed music below speech.
- **Deliver:** exactly 30.000 s, vertical 1080×1920, H.264/yuv420p with AAC. Verify full decode, frames, captions and audio. Commit
  and push the MP4 and frame-zero thumbnail on `claude-video/werbens`, preserving prior outputs. MP4 path:
  `videos/werbens/production/30s/2026-12-16-english-40/werbens-30s-english40-01.mp4`.
- **Live feedback (standing):** "No, only color theme and logo needs to be changed, take from app.werbens.com" — applied (§3).

## 2. Topic check against the actual delivered history → repeat; replaced by a same-genre topic
**The brief's topic is a repeat.** **#36 English-34** (`production/30s/2026-12-09-english-34/`, context/50, "WHO'S RIGHT?",
delivered 2026-12-09) is exactly this story: the Guinness Book of Records began as a brewery promotion to settle pub arguments (the
brewery's managing director, the McWhirter twins, the 1955 first edition). That episode was itself the replacement for a repeated
Michelin Guide brief (#28 English-26). Making it again would duplicate a delivered episode, so the brief's own rule applies.

**Replacement (same genre: content a brand makes so that people keep coming back to it, and remember who made it):** why TV dramas
are called **soap operas**. In the 1930s soap makers paid for daily radio dramas; the shows carried the sponsor's name (Ma Perkins was
"sometimes called Oxydol's Own Ma Perkins"), the commercials repeated the product name over and over, each episode ended "to be
continued", and Procter & Gamble's Guiding Light ran on radio and TV for 72 years. The genre kept the soap makers' name.
- Like the Guinness book, it is sponsor-made content whose subject is not the product, built to be returned to; the mechanism is
  different (a never-ending daily story rather than a reference book that settles arguments), and so is the payoff.
- **Search for overlap:** `git grep -i` over the whole Werbens workspace for soap opera, procter, P&G, Ma Perkins, Guiding Light,
  Oxydol, Irna Phillips, radio serial and daytime serial; plus the episode log `context/11` rows 01–41. The only hit is English-27's
  Old Spice record mentioning "P&G" as Old Spice's owner (a different topic). No delivered episode covers soap operas, radio serials or
  sponsor-owned shows.
- Nothing from another episode's sources, lines, visuals or camera grammar is reused. The camera grammar is new: "the set" (§7).

## 3. Brand re-check (facts; 2026-12-16, batch40)
- **Live site down again today.** `https://app.werbens.com/` was re-checked with the batch-31 check script (scratchpad
  `appweb-dl-1216`) and once with curl: **HTTP 402**, `x-vercel-error: DEPLOYMENT_DISABLED`, body "Payment required
  DEPLOYMENT_DISABLED" (2026-12-16 08:49 GMT). The check script's colour and font readout is of that error page (black/grey text,
  system fonts, no logo), not the app, so nothing could be re-measured. It was not retried and no workaround was used.
- **What was used instead:** the last verified snapshot, 2026-12-14 (`appweb-dl-1214`: HTTP 200 → `/app`, colour table, fonts Manrope
  / Space Grotesk, logo URL), and the committed logo `assets/brand/app-werbens-logo.svg` (sha256 816c1761552aa2aa…, byte-identical to
  the live logo downloaded on 2026-12-14). Colour tokens are unchanged from English-39: dark navy, teal / mint / white, amber from the
  palette as an accent (the radio dial, one sponsor bar, the radio mother's apron band, coins).

## 4. Facts used (verified 2026-12-16) — tagged
Each page was saved and read as text (scratchpad `e40/dl-*`); the quotes below are verbatim.
1. **Wikipedia, "Soap opera"** (https://en.wikipedia.org/wiki/Soap_opera, read 2026-12-16):
   - "The term soap opera originated from radio dramas' original sponsorship by soap manufacturers." (cites Bowles, p. 118).
   - The first program generally considered a soap opera or daytime serial is *Painted Dreams* (WGN, 1930), written by and starring
     Irna Phillips; *Clara, Lu, 'n Em* became the first network radio serial of the type (1932). So no claim is made that any one show
     was the first soap-sponsored serial.
   - Daytime slot: "most listeners would be housewives".
   - Quoting a definition of the form: "Each episode ends with a promise that the storyline is to be continued in another episode".
2. **Wikipedia, "Ma Perkins"** (https://en.wikipedia.org/wiki/Ma_Perkins, read 2026-12-16):
   - "*Ma Perkins* (sometimes called *Oxydol's Own Ma Perkins*) is an American radio soap opera that was heard on NBC from 1933 to
     1949 and on CBS from 1942 to 1960." "On NBC and CBS the series ran for a total of 7,065 episodes."
   - "*Ma Perkins* is widely credited with giving birth to storytelling and content-based advertising." (cites the Ad Age encyclopedia
     entry on Procter & Gamble).
3. **St. James Encyclopedia of Popular Culture, "Ma Perkins"** (Ron Goulart; via encyclopedia.com, read 2026-12-16):
   - "The 15 minute show began in 1933 and did not leave the air until 1960."
   - "For most of that time it was sponsored by Procter & Gamble's Oxydol soap flakes."
   - "The commercials relied on the irritation factor, usually repeating the product name at least two dozen times per episode."
4. **Wikipedia, "Guiding Light"** (https://en.wikipedia.org/wiki/Guiding_Light, read 2026-12-16):
   - "*Guiding Light* was created by Irna Phillips and Emmons Carlson and began as an NBC Radio serial on January 25, 1937." (another
     sentence in the article gives January 19, 1937; only the year is used).
   - "It aired for 57 years on television between June 30, 1952, and September 18, 2009"; "after 57 years on television (preceded by
     15 years on radio for a total broadcast history of 72 years)"; "With 72 years of radio and television runs, it is the
     longest-running American soap opera".
   - Procter & Gamble sponsored it on radio and its Procter & Gamble Productions produced it on TV until the end; P&G announced the
     cancellation in 2009.
5. **Wikipedia, "Oxydol"** (read 2026-12-16): a laundry soap; P&G bought its maker in 1930; sponsor of *Ma Perkins*. Context only.
6. **Wikipedia, "Procter & Gamble Productions"** (read 2026-12-16): P&G's production arm for its serials. Context only.
7. **Not reachable / not used:** otrr.org (406), time.com (406) and a VOA museum PDF (404) were not readable and were not retried. A
   web-search summary repeating "helped sell over 3 billion boxes of Oxydol" is an estimate and is not used.

| Line | Claim | Tag | Source |
|---|---|---|---|
| L1 / frame 0 | "Why is a TV drama called a soap opera?" / SOAP / OPERA? | **Question**; the answer is documented (L2, L7) | 1 |
| L2 | "In the 1930s, soap makers paid for daily radio dramas." / 1930s chip | **Documented, paraphrased** ("radio dramas' original sponsorship by soap manufacturers"; daytime daily serials; Ma Perkins sponsored by Oxydol, P&G's Guiding Light) | 1, 2, 3, 4 |
| L3 | "One was even called Oxydol's Own Ma Perkins." / OXYDOL'S OWN · MA PERKINS card, 1933–1960 chip | **Documented, exact** ("sometimes called Oxydol's Own Ma Perkins"; 1933–1960) | 2, 3 |
| L4 | "Each episode usually named the soap at least two dozen times." / ×1 … 24+ TIMES | **Documented, paraphrased** ("usually repeating the product name at least two dozen times per episode") | 3 |
| L5 | "The story never ended, so listeners came back each day." / TO BE CONTINUED… | **Documented, paraphrased** (each episode ends with the storyline "to be continued"; daily daytime serials) | 1 |
| L6 | "P&G's Guiding Light ran for 72 years." / P&G'S · GUIDING LIGHT card, 1937 → 2009 chip, radio → TV in 1952, 72 YEARS | **Documented, exact** (radio from 1937, TV 1952–2009, 72 years; P&G sponsor and producer) | 4 |
| L7 | "The name stuck: soap opera." / SOAP OPERA | **Documented** (the term comes from the soap makers' sponsorship) | 1 |
| L8 | "Give people a story to come back for, and sign it." / COME BACK · SIGN IT | **Practical advice** drawn from the history — not a measured result | — |
| — | radio, TV, soap bars, coins, show card, weekday strip, pawns, bubbles, rings, ribbon, chips | **Illustration** | Original generic props (§7); no Oxydol, P&G or other logo, box or packaging; no real radio or TV model; no real actor or person (the radio mother is a generic pawn); the bubbles are illustrative — the 24 "named" bubbles stand for "at least two dozen" mentions in an episode; the weekday strip stands for "daily"; the year chip counts 1937 → 2009 as story numbers |

**Not used:** "first soap opera" claims for any one show; the 7,065-episode count; Oxydol sales estimates; actors' names; the
unsourced 1939 "75,000 protest letters" note in the Guiding Light article; any claim that the repetition worked (sales lift).

## 5. English voice + checks
Established Meshline/Recall narrator: Kokoro-82M v1.0 q8, af_bella 0.7 + am_puck 0.3, speed 0.98, en-us; newly synthesised.
- **Spoken forms (`say`):** "1930s" is read "nineteen thirties"; "P&G's" "P and G's"; "72" "seventy-two"; L3 is read "Oxydol's Own,
  Ma Perkins" (a comma before "Ma", which was otherwise heard as "mopherkins"); L7 "The name stuck. Soap opera.".
- **New phoneme override:** "P and G's" came out as `dʒˌiːtˌɪkˈɛs` ("G-tic-S") → `dʒˈiːz`. The general `ɜː → ɜɹ` and "Werbens"
  (`wˈɜːbənz → wˈɜɹbɛnz`) overrides are kept.
- **Script edits for length:** L6 "ran on radio and TV for 72 years" (4.5 s, overlapping L7) → "ran for 72 years" (3.3 s); L2
  "sponsored" → "paid for".
- **ASR of the narration only (Whisper base.en, per line):** L1, L2, L4–L8 word for word; L3 "Oxidol's own, Ma Perkins" (spelling
  only); L9 "Werbens" → "Warbins" (known).
- **Caption alignment:** `WORD_FIX` pins onsets in L2, L3, L4, L6, L8 and L9 from the pauses and stop closures of the 100 Hz envelope;
  `WORD_TEXT_FIX` relabels "Oxidol's" → "Oxydol's", "guiding light" → "Guiding Light" and "Warbins" → "Werbens" in `words.json`; the
  caption text is the script text.

## 6. Final script (= final transcript) — 78 words
| Part | Line | On air (s) | Text |
|---|---|---|---|
| Hook (frame 0: SOAP / OPERA?) | L1 | 0.12–2.53 | Why is a TV drama called a soap opera? |
| Super hook (the sponsors) | L2 | 2.85–6.90 | In the 1930s, soap makers paid for daily radio dramas. |
| Super hook (the name on the show) | L3 | 7.25–10.19 | One was even called Oxydol's Own Ma Perkins. |
| Build-up (the repetition) | L4 | 10.55–14.04 | Each episode usually named the soap at least two dozen times. |
| Proof (the habit) | L5 | 14.40–17.55 | The story never ended, so listeners came back each day. |
| Proof (the longest run) | L6 | 17.90–21.23 | P&G's Guiding Light ran for 72 years. |
| Payoff (the name) | L7 | 21.60–23.34 | The name stuck: soap opera. |
| Payoff (the lesson) | L8 | 23.70–26.31 | Give people a story to come back for, and sign it. |
| CTA | L9 | 26.95–29.27 | Follow Werbens to decode how brands sell. |

## 7. How the rules were applied (creative decisions)
**Frame 0 / thumbnail.** Two art-directed candidates were rendered (`CAND=A|B`, with the thumbnail logo row) and compared side by side
at 160 px (`qa/thumbnail-phone-grid.png`). Both show the same truthful picture: a 1930s-style radio, its grille lit, and a plain white
soap bar marked SOAP with bubbles rising, under "SOAP / OPERA?".
- **A (chosen):** the whole radio from the front, the soap bar on top of it, the headline on the dark wall above.
- **B:** low and close on the soap bar on the sideboard, the radio filling the frame behind it.

First-pass fixes before the comparison: the radio sat inside the sideboard so the soap bar floated above it (radio raised onto the
sideboard top); the word SOAP was on the bar's top face, which read as a loose sheet from B's low angle (moved to the front face); the
bright sideboard top (now matte).

Why A won:
- One strong focal point: at 160 px the radio's silhouette with the soap bar on top reads at once; in B the radio is cropped into
  big shapes (grille, dial, knobs) and the soap competes with them.
- Sparse, legible text: A's headline sits on the dark wall; B's sits over the bright grille slats.
- It sets up the hook: from A the camera pulls back while the radio turns into a TV.

After the stills passes and render 1's fixes, `qa/thumbnail-phone-grid.png` was rebuilt from the final scene. The candidates then
differed from the comparison renders only in the lower part of the frame (A: y ≥ 1505, the sideboard under the logo row; B:
y ≥ 1148). The headline and focal area are identical, and A still wins. The exported thumbnail is byte-identical to the final A
render.

**Camera grammar (new): "the set".** One sideboard, one set in the middle. The set itself changes — radio → TV on "TV", back to the
radio for "the 1930s", radio → TV again when the year count passes 1952 — and everything else arrives round it: the sponsors' soap
bars (left), a show card on an easel (right), a weekday strip (front), the listeners (front corners). The camera only trucks along
the sideboard and moves in or out: frame 0 → pull back → left for the sponsors → right to the card → in on the dial → back to a wide
shot of the whole set for the listeners → right to the card again → the same wide shot for the payoff → CTA. The two wide shots hold
the whole show card and all four listeners; anything that would be cut by a frame edge leaves the shot instead (the sponsor bars exit
left, the card slides out of the dial shot, the weekday tiles fold away under the dial label).

**Meaningful motion:**
- the radio squashes away and a TV pops up on "TV" (the soap bar hops across the swap); two figures and a heart on the screen on
  "drama"; the soap bar hops on "soap"; "?" on "opera";
- the TV swaps back to the radio on "the 1930s" (rewind sound) with the 1930s chip; three soap bars slide in on "soap makers"; a coin
  flies from each into the radio on "paid"; the weekday tiles stand up and light M → F on "daily"; rings come out of the grille on
  "radio dramas"; the sponsor bars slide back out to the left as the camera trucks right (7.0–7.6 s);
- the show card rises on "called"; OXYDOL'S OWN pops on "Oxydol's"; MA PERKINS and a generic radio-mother pawn on "Ma"; 1933–1960 chip;
- in on the dial: the card slides out to the right and the weekday tiles fold away (10.4–11.0 s; back on the pull back, 14.0–14.6 s);
  an episode ring appears round the dial on "Each" and sweeps from "episode"; a bubble carrying a soap bar leaves the grille for each
  mention — ×1 … ×24 — and the label becomes 24+ TIMES on "dozen";
- TO BE CONTINUED… slides across the set on "never ended"; four listeners pop up on "listeners", slip out on "came" and come back on
  "back"; the weekday tiles stand up and light one per day on "each day" with a hop;
- the card flips to P&G'S on "P&G's"; GUIDING LIGHT pops on "Guiding"; the chip counts 1937 → 2009 from "ran"; the radio turns into a
  TV when the count passes 1952; 72 YEARS on "72";
- the soap bar lifts and stamps down on the TV on "stuck" (bubbles); SOAP OPERA; the screen's heart beats on "story"; the listeners hop
  towards the set on "come back" (COME BACK); the card's sponsor line and the soap bar glow on "sign" (SIGN IT).

**Sparse type.** At most one big label at a time: ×N / 24+ TIMES · 72 YEARS · SOAP OPERA · COME BACK · SIGN IT (all at y 1426).
Other text: the headline (frame 0 only), one chip at a time (1930s · 1933–1960 · the year), the show card (two short lines), the soap
bar's SOAP, the weekday letters and the ribbon.

**Captions.** English, in the upper band y 280–460, with 18 groups; every script word is in a group (`src/qa_caption_cover.mjs`).

**Music.** Original, synthesised in `src/audio.mjs` with the accepted recipe: one held chord per scene (B minor for the hook, then G,
A, D for the sponsors, the name and the repetition, E minor for the habit, G add for the 72 years, A add for the payoff, D for the
CTA); event-tied piano notes (the TV comes on, MA PERKINS, 24+ TIMES, 72 YEARS, SOAP OPERA, SIGN IT, CTA spread); foley for bubbles,
zips, ticks, glow, toss and plop, bloop, rewind, settle, chips, slide and clacks, clinks, the radio being tuned, whooshes, the card,
stamps, pops, peel, steps, flip, riser, shimmer, chime and the tile; −15 LUFS. New synthesised foley types: `bubble`, `tune`. Seed
20261216.

**Brand.** Dark navy, the app palette (teal / mint / white; amber from the palette as an accent) and the unchanged logo on the CTA
tile and the thumbnail (§3: the live site was down; the 2026-12-14 snapshot and the committed logo were used).

**CTA.** "Follow Werbens to decode how brands sell." This is the same supported CTA as the series.

## 8. Storyboard (as built; `src/timeline.js`)
| Time (s) | Shot | On screen |
|---|---|---|
| 0–0.42 | frame 0 (A) | the radio with the soap bar on top, bubbles rising; SOAP / OPERA? |
| 0.25–2.95 | pull back, hold | radio → TV (0.74–1.04); drama + heart (1.09); soap hop (1.88–2.2); "?" (2.2) |
| 2.95–6.95 | truck left | TV → radio (3.16–3.46); 1930s (3.31); soap bars slide in (4.22); coins (5.13–5.75); weekday tiles M → F (5.88); rings (6.03–7.1) |
| 6.95–10.4 | truck right to the card | card rises (7.82); OXYDOL'S OWN (8.27); 1933–1960 (8.3); MA PERKINS + radio mother (9.77) |
| 10.4–14.0 | in on the dial | card slides out, tiles fold away (10.4–11.0); episode ring (10.58, sweep 11.05–13.95); 24 bubbles leave the grille (11.1–13.3), ×1 … ×24; 24+ TIMES (13.34) |
| 14.0–17.5 | pull back, wide | card slides back, tiles return (14.0–14.6); TO BE CONTINUED… (14.98–17.8); listeners pop (15.92), slip out (16.27), come back (16.62); days light one by one (16.92–17.45) |
| 17.5–21.3 | truck right to the card | card flips to P&G'S (17.8–18.16); GUIDING LIGHT (18.85); 1937 → 2009 (19.71–20.75); radio → TV (19.86–20.16); 72 YEARS (20.42) |
| 21.3–26.55 | the same wide shot | soap bar lifts and stamps (21.82–22.05); SOAP OPERA (22.54); heart beats (24.54); COME BACK (24.93); SIGN IT (25.96) |
| 26.55–30 | CTA | the stage sinks (26.55–26.85); logo tile (26.7–27.05); wordmark (27.5) + tagline |

## 9. QA (details in `production/30s/2026-12-16-english-40/QA.md`)
Final export = render 3: `werbens-30s-english40-01.mp4`, sha256 `16515196f6b1d288…`, 9,942,104 bytes.
- **Streams:** 30.000000 s (format / video / audio); 900 decoded frames; H.264 High 1080×1920 yuv420p, 30/1; AAC-LC 48 kHz stereo,
  ~192 kb/s; full decode with `-xerror`: 0 errors. The render log has no page errors (only driver performance notices).
- **Audio:** −15.0 LUFS integrated, true peak −1.8 dBFS, LRA 2.1 LU, flat factor 0; 0 NaN / 0 Inf in the float mix and stems;
  stems voice −20.9 / music −31.6 / foley −37.4 LUFS. The AAC stream is bit-identical in all three renders.
- **ASR (Whisper base.en on the final mix):** both passes match the script word for word apart from punctuation, the spelling
  "Oxidol's" and the app name ("Warbins"/"Wurbens", the known limit).
- **Captions:** coverage complete (18 groups). The DOM check found 0 issues across all 900 frames: caption lines y 309–429 inside the
  y 280–460 band; labels y 1270–1498; the headline in frames 0–12 only; one big label at a time.
- **Thumbnail:** byte-identical to the final candidate-A render in the 160 px grid; frame 0 PSNR 40.9 dB above the logo row.
- **Frame review** (transition and contact sheets, dense cut sheets, caption-band crops):
  - render 1's fixes: the wide shots now hold the whole card and all four listeners; shorter antennas; the sponsor bars exit;
    the tiles fold away and the card slides out in the dial shot; a narrower, lower spread of named bubbles;
  - render 2's fix: the caption-band guard on bubbles;
  - left as is: the soap bar's hop at 20.0 s reaches y 445 for about 3 frames, below the pill; the "M" tile touches the left edge in
    the card close-up; one near-empty navy frame at 26.70 s before the CTA tile.
- **Earlier outputs:** all 42 earlier Werbens MP4s match their committed git blobs.
- **Not done:** human listening, real-time viewing, phone playback.

## 10. Progress / provenance log (this round)
- Topic check: the Guinness Book of Records is #36 English-34 → replaced by the soap-opera origin story, a same-genre topic no
  delivered episode covers (§2).
- Sources read on 2026-12-16 and saved as text (§4). otrr.org (406), time.com (406) and a VOA museum PDF (404) were not readable and
  were not retried.
- Brand re-check: app.werbens.com served HTTP 402 DEPLOYMENT_DISABLED; the 2026-12-14 snapshot and the committed logo were used (§3).
- Narration synthesised (9 lines, 78 words, ends 29.27 s); L2, L3 and L6 rewritten for length and clarity, one new phoneme override,
  lines re-spaced; `WORD_FIX` pins applied.
- The scene was built from the english-28 framework through `src/assemble.py` with new `scene_props.part.js` and
  `scene_frame.part.js`; new `src/timeline.js`; new foley types `bubble`, `tune` in `src/audio.mjs`.
- Frame-0 candidates rendered and fixed (radio raised onto the sideboard; SOAP moved to the bar's front face; matte sideboard);
  compared at 160 px; A chosen.
- Stills passes `build/st1`–`build/st3` reviewed and fixed: bigger sponsor bars and coins; the weekday tiles lie flat when not in use
  (they had sat under the 24+ TIMES label); listeners moved in so the ROOM shot keeps them in frame; a larger radio-mother pawn that
  leaves before the dial shot; closer card framing; the payoff framed tighter and to the right so the card's sponsor line stays in
  frame for SIGN IT; the soap bar's lift before the stamp was applied twice and rose into the caption band (now one 0.08 lift).
- Render 1 (full) reviewed:
  - the card was clipped at the frame edge in the pull back and the payoff, and the outer listeners were cut. The pull back and
    payoff are now one wider shot (outer listeners ±0.24 → ±0.20);
  - the sponsor bars exit at 7.0 s;
  - the card slides out and the weekday tiles fold away in the dial shot;
  - the named bubbles have a narrower, lower spread;
  - the TV antennas are shorter (their tips had reached the caption pill);
  - stills pass `build/st4` checked these fixes;
  - the 160 px grid was rebuilt from the final scene. The candidates differ from the comparison renders only in the lower part of the
    frame, and A still wins.
- Render 2 reviewed with caption-band crops: the hook bubbles crossed the pill at 0.6–0.8 s and 3.4–3.8 s. A screen-space guard now
  fades bubbles above y 540 px from 0.3–0.5 s on; frame 0 is unchanged. Stills pass `build/st5` checked it.
- Render 3 is the delivered file; QA in §9 and `QA.md`. WIP commits pushed: 2d88e7b, fd4615e, 3bc1fac, e330913, 1b77423.
