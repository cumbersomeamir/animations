# Werbens · English-38 30 s #01 — "18 MILLION RETWEETS?" (Wendy's, 2017: a teen's question, a number to chase, and a reward anyway)

The brief asked for "how the Old Spice response campaign used personalized video replies". That repeats a delivered episode:
English-27 (#29, context/43, "THE AD REPLIED?") already explained the Old Spice response campaign: writers picked fans' comments, the
ad's star read the answers on camera, and 186 replies went out in two and a half days. As the brief allows, this episode substitutes a
substantially different, verified case from the same genre (a brand replying to one fan in public and turning it into a campaign):
Wendy's answer of "18 million" to a teen's retweet question on Twitter in April 2017. No earlier episode covers Wendy's, a retweet
goal or a brand setting a fan a public target. See `english38-30s-01.md` §2.

- **Final video:** `werbens-30s-english38-01.mp4`.
  - 1080×1920, 30 fps, 900 frames, H.264 yuv420p + AAC 48 kHz stereo, 30.000 s.
  - English narration + English captions in the upper safe band (y 280–460).
  - Frame 0 is the whole goal meter: a glass tube drawn to scale up to an "18M" flag, filled only to the crowned record line
    (3.4M, about a fifth of the way), with a small nugget carton at its foot, under "18 MILLION / RETWEETS?" (first-frame rule,
    context/27 §5).
  - The opening pays it off: the fill drains to zero and the flag folds away (the challenge starts from nothing; no goal yet), and the
    carton lid pops on "nuggets". The flag pops back up on Wendy's "18 million".
- **Separate vertical thumbnail:** `werbens-30s-english38-01-thumbnail.png` (+ `.jpg`) = frame 0 + app.werbens.com logo/wordmark.
  - Two frame-0 candidates were compared at 160 px; only the winner (A) is exported.
  - See context/54 §7, QA.md §2 and `qa/thumbnail-phone-grid.png`.
- **Rules applied:** `../../../context/27-approved-feedback-rules-2026-11-11.md` (incl. §5 first frame, §6 caption band y 280–460).
- **Brief, topic check and replacement, brand re-check, tagged sources, script, decisions, storyboard:** `english38-30s-01.md` (copy
  of `../../../context/54-english38-30s-01.md`).
- **Brand source:** live app.werbens.com, re-checked 2026-12-14 (batch38), unchanged; dark-navy theme.
  See `../../../context/17-brand-app-werbens-2026-11-03.md`.
- **Accepted style recipe + episode log:** `../../../context/11-production-format.md`.
- **English voice (Meshline/Recall):** context/11, context/16.
- **QA report + evidence:** `QA.md`, `qa/`.
- **Rights/licenses:** `LICENSES.md`.
- **Post caption** (= final transcript) with sources and a no-affiliation note: `publishing-caption.txt`.
- **Source:** `src/`.
  - `scene.html`.
  - `scene.js`, assembled by `src/assemble.py` from the english-28 framework + `scene_props.part.js` + `scene_frame.part.js`.
  - `scene_props.part.js`: a glass goal meter to scale (full = 18 million, a ring every million), an 18M flag, a dashed record ring
    with a crown, generic retweet tokens, a teen pawn and a brand pawn with a megaphone, speech bubbles, an instanced crowd, four
    brand pawns with geometric heads, a nugget carton with lumpy procedural nuggets, confetti and three date chips.
  - `scene_frame.part.js`: the fill follows the story (drain to 0, climb to the 3.4M record line, pass it); the pass margin is drawn
    as 0.09M so it can be seen (the real margin was a few hundred to about 2,000 retweets); the flag folds whenever the camera leaves
    it (`flagVis`), so it never crosses the caption band; the stage sinks before the CTA.
  - `timeline.js`, `narration.js` (new override: "retweets" `ɹˌiːtwˈiːts`), `tts.mjs`, `words.mjs`, `words_fix.mjs`, `asr_mix.mjs`,
    `audio.mjs` (new foley: `horn`, `flagSnap`), `qa_dom.mjs`, `qa_caption_cover.mjs`.
  - `render.mjs` (`CAND=B` renders the losing frame-0 candidate for comparison).
- **Setup:** `node_modules` is gitignored (here a symlink to english-31's install); a fresh checkout runs
  `npm ci --onnxruntime-node-install-cuda=skip`.
- **Before a render:** `grep -n "//.*);" src/*.part.js | grep -v ":\s*//"` must print nothing. A mid-line `//` comment swallows the
  rest of the line; put comments on their own line or use `/* */`.
- **Rebuild:** `bash build.sh`
