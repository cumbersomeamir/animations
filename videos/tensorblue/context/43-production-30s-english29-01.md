# 43 — Batch `2026-12-02-english-29` (batch29) · 30s · episode 01 (English)

**Status:** delivered — see QA. Output: `videos/tensorblue/production/30s/2026-12-02-english-29/tensorblue-30s-english29-01.mp4`, thumbnail `…/tensorblue-30s-english29-01-thumbnail.png`.
This file is copied to `production/30s/2026-12-02-english-29/production-notes.md`. All earlier MP4s are preserved unchanged.

**Pre-flight (2 Dec):**
- **No prior work was active:** no render, TTS, mix or ASR process was running.
- **Batch 28 was complete:** pushed as `26fe481`, its MP4 hash matches its notes (`b6c79246…`), and the working tree was clean.
- **No batch-29 duplicate:** no `*english-29*` folder existed locally or remotely.
- **Disk:** 26 GB free. Frames stream into ffmpeg, so no frame files are written.

## Brief (user-authorised, 2 Dec 2026)
- **Proposed topic:** "How undo works after deleting an email". Use a verified delayed-send or soft-delete case and one mechanism.
- **Proposed thumbnail:** "An envelope halfway through a luminous trapdoor. UNDO THAT?"
- **Thumbnail art direction:**
  - one dominant subject with a bold silhouette;
  - tonal separation and strong depth;
  - a restrained brand palette;
  - a very large 2–5 word hook, readable at 160 px.
- **Process asked for:** two frame-zero candidates, compared at phone-grid size, exporting only the winner. The opening scene must pay off the thumbnail.
- **Rule:** "If repeated, choose a materially different verified subject within the same genre, including a fresh truthful thumbnail."
- **Kept:** the visual style, branding, sparse upper captions, English VO, original music and app CTA; one idea per shot; hook 0–3 s, proof by 21 s, payoff by 27 s.

## Topic decision (why the proposal was replaced)
- **Both mechanisms are already delivered:**
  - **Delayed send — english-13** (`26-production-30s-english13-01.md`, "how an app can undo a mistake after the screen has changed"). Its L6 is "Actions that leave the app are harder: Gmail's Undo Send lasts seconds." Its storyboard shows an email envelope waiting at an OUT door while a "send window" drains. That is the delayed-send undo, including the envelope image.
  - **Soft delete — english-08** (`21-production-30s-english08-01.md`). A deleted item waits in a trash for ~30 days and can be restored: the soft-delete mechanism.
- The proposed trapdoor envelope would therefore be a third version of these, so the thumbnail was replaced as well.
- **Chosen instead:** *Why didn't the whole file get sent when you changed one sentence?* The **rsync algorithm** (Tridgell & Mackerras, 1996):
  - fingerprint the old copy's blocks;
  - slide a window over the new file byte by byte, using a rolling checksum;
  - reuse matches and send only the rest.
- It fits the genre as an explained research paper and something cool software did. Builder payoff: **fingerprints first, then only what's new**.
- **New to the channel:**
  - english-08 *ran* rsync commands to demo device-only vs synced deletes; it never explained rsync's transfer algorithm.
  - english-28 (Bloom filters) and english-23 (k-anonymity) used hashing for membership and privacy, not for finding moved data.
  - No episode covers delta sync, rolling checksums or block matching.
- **Different from batch28:**
  - question: send less, not avoid a disk read;
  - setting: two rows of file blocks, fingerprint tags, a sliding glass window, a phone and server — not a disk cabinet and bit array;
  - mechanism: any-offset block matching, not probabilistic membership.

## Frame zero / thumbnail: two candidates, compared at phone-grid size
- **The fresh truthful premise:** one sentence was added, so only the block containing it — real block **#244**, the amber one — needs to travel; the rest already exists in the old copy.
- **Candidate A ("hero block"):** a low three-quarter camera.
  - Block #244 is lifted ~2× toward the lens, tilted, with its two amber lines (the new sentence) and a warm amber floor glow.
  - The other blocks (#240–248) recede on two rows (YOUR FILE in front, OLD COPY behind) into navy.
  - Hook: **NOT THE / WHOLE FILE.** in white (an amber second line was tried first, but amber is reserved for the one changed block).
- **Candidate B ("overview"):** a high camera, symmetric rows, block #244 small and centred between them, the same hook.
- **Comparison:** both rendered from the final scene and placed at 160 px wide in a 3 × 2 grid with the last five delivered thumbnails, as a phone feed would show them.
  - **A wins:** a single dominant silhouette, strong light/dark separation (pale amber page against the navy floor) and foreground-to-background depth.
  - B reads as a flat strip of small pages at 160 px, and its #244 is barely identifiable.
  - The hook is 130 px Inter Display ExtraBold, ≤ 800 px wide (ends by x 900), cap height ≈ 95 px, so ≈ 14 px at 160 px wide: readable in the grid.
  - Only A was exported. The comparison image is not part of the output. B exists only as the `HOOK_VARIANT=B` switch in `scene.mjs`, so the comparison can be reproduced.
- **The opening pays off the thumbnail:** from 0.55 s the same block #244 flies from its hero position into its slot in the OLD COPY row (2.75 s, slot sound), while the narration asks "Why wasn't the whole file sent?".
- The exported thumbnail is verified pixel-identical to candidate A rendered from the final scene.

## The test (`src/demo/rsync_test.py`; Python 3 stdlib)
- **What it is:** our own implementation of the 1996 algorithm, not rsync's code.
  - The receiver's old copy is split into S = 2,048-byte blocks.
  - Each block gets a weak rolling checksum (a, b, s = a + 2^16·b, as in the paper) and a strong 128-bit checksum: 20 bytes per block.
  - The sender slides an S-byte window over the new file one byte at a time, updating the checksum with the paper's O(1) recurrence. The script asserts every rolled value equals a fresh computation.
  - It checks weak, then strong matches at any offset, and emits block references or literal bytes. The receiver's rebuild is asserted byte-identical to the new file.
  - **MD5 stands in for the paper's MD4**, which is not in Python's default hashlib; both are 128-bit.
  - Real rsync could not be installed here: the package install was denied in this session. It is therefore not run or measured.
- **Setup:** a deterministic 1,000,003-byte plain-text file (seeded words); a 56-byte sentence inserted at byte 500,017 (in block 244 of 489).

| method | bytes sent | share of file |
|---|---|---|
| whole file | 1,000,059 | 100 % |
| fixed-position block compare (block *i* new vs block *i* old) | 500,347 (245 blocks changed: everything after the insert shifted) | 50.0 % |
| **rsync algorithm** | **14,411** = 9,780 fingerprints (489 × 20 B) + 2,683 literal bytes + 1,948 for 487 block references (our 4-byte encoding) | **1.44 %** |

- 487 of 489 blocks were reused: only block 244 and the 56 new bytes travel as data.
- The video shows the nine real blocks 240–248 with their real weak-checksum fingerprints (first 4 hex digits on tags) and real rolling-checksum values ticking in the window readout.
- `scene.mjs` reads every number from `demo/out/rsync-test.json` and stops if the results change.

## Final script (as spoken; 73 words incl. CTA, 29.55 s; first word at 0.12 s)
| id | time (s) | line |
|---|---|---|
| L1 | 0.10–2.97 | One sentence added. Why wasn't the whole file sent? |
| L2 | 3.27–5.59 | In 1996, rsync solved it. |
| L3 | 5.89–8.70 | Cut the old copy into blocks, and fingerprint each. |
| L4 | 8.90–11.48 | Slide a window over the new file, byte by byte. |
| L5 | 11.68–14.06 | A rolling checksum makes every step instant. |
| L6 | 14.26–16.65 | Matches are reused; only the rest is sent. |
| L7 | 16.95–21.54 | Our test: one megabyte, one new sentence. Fourteen kilobytes in total. |
| L8 | 21.84–22.61 | Building sync? |
| L8B | 23.01–25.08 | Fingerprints first, then only what's new. |
| L9 | 27.00–29.55 | Follow Tensorblue for software explained simply. (accepted CTA) |

**Pronunciation:**
- "rsync" is not in the misaki lexicon (❓), so it is overridden as `[rsync](/ˈɑɹsˌɪŋk/)`, "ar-sink"; ASR writes it "our sink".
- "1996" is read "nineteen ninety-six".
- `[Tensorblue](/tˈɛnsəɹblˌu/)` is the accepted override.

**Edits:**
- **Length:** the first draft ran 32.5 s of speech; every line was cut to its essentials (26.9 s).
- **Payoff ending:**
  - "…then only the changes" and "…then send what changed" were each heard by ASR with a phantom repeat of the last word (p 0.05–0.19). This happened even on `voice.wav` alone.
  - The envelope showed one word whose final consonant cluster ("-nd", then "-ts" in a third try with "edits") is released as a separate low burst before 1.7 s of silence. Whisper split that burst off as an extra word.
  - Ending on an open vowel, "…then only what's new.", gives a clean read.
- "In 1996, rsync solved it." rather than "showed how" or "invented": the claim stays to what the paper describes.

## Source → claim map (read 2026-12-02; raw pages, quotes verbatim)
| claim | kind | source and what it says |
|---|---|---|
| One sentence added; why wasn't the whole file sent? | documented behaviour + our test | **rsync(1) manual** (https://download.samba.org/pub/rsync/rsync.1): "It is famous for its delta-transfer algorithm, which reduces the amount of data sent over the network by sending only the differences between the source files and the existing files in the destination." Also: "If any of the files already exist on the remote system then the rsync remote-update protocol is used to update the file by sending only the differences in the data." |
| In 1996, rsync solved it | documented | **A. Tridgell & P. Mackerras, "The rsync algorithm", Australian National University technical report TR-CS-96-05, 1996** (https://rsync.samba.org/tech_report/): "This report presents an algorithm for updating a file on one machine to be identical to a file on another machine… The algorithm identifies parts of the source file which are identical to some part of the destination file, and only sends those parts which cannot be matched in this way." (The HTML edition is dated 1998-11-09; the report is TR-CS-96-05.) |
| Cut the old copy into blocks, and fingerprint each | documented | same, §"The rsync algorithm": "β splits the file B into a series of non-overlapping fixed-sized blocks of size S bytes… For each of these blocks β calculates two checksums: a weak 'rolling' 32-bit checksum… and a strong 128-bit MD4 checksum." |
| Slide a window over the new file, byte by byte | documented | same: "α searches through A to find all blocks of length S bytes (at any offset, not just multiples of S) that have the same weak and strong checksum as one of the blocks of B." §"Checksum searching": "If no match is found at a given offset in the file, the rolling checksum is updated to the next offset and the search proceeds." |
| A rolling checksum makes every step instant | documented | same, §"Rolling checksum": "it is very cheap to calculate the checksum of a buffer X2..Xn+1 given the checksum of buffer X1..Xn and the values of the bytes X1 and Xn+1… successive values can be computed very efficiently using the recurrence relations." ("Instant" = a constant-time update per byte, which our test asserts.) |
| Matches are reused; only the rest is sent | documented | same: "Each instruction is either a reference to a block of B, or literal data. Literal data is sent only for those sections of A which did not match any of the blocks of B." |
| Our test: one megabyte, one new sentence; fourteen kilobytes in total | measured on our model | 14,411 bytes incl. fingerprints (above) |
| Building sync? Fingerprints first, then only what's new | our advice from the documented design | the paper: "only the pieces of A that are not found in B (plus a small amount of data for checksums and block indexes) are sent over the link" |

**Illustrative, not claims:**
- the block pages (text lines drawn as bars), the OLD COPY platform, the glass window, the flying fingerprint tags (the real first 4 hex digits of each weak checksum), the "reuse" tags, the phone "notes.txt" and the SERVER;
- no rsync or Samba logo is reproduced.

**Deliberately not claimed:**
- any speed figure;
- that every sync app uses rsync;
- that today's rsync is unchanged from 1996 (it now uses MD5/xxhash and other improvements);
- that the delta algorithm is used for local copies (the manual says `--whole-file` is the default when both paths are local).

## Storyboard as built (8 shots + CTA wipe; one headline at a time; every cue keyed to word timings)
| time (s) | shot | what happens |
|---|---|---|
| 0–3.15 | **1 Hook — frame zero (candidate A)** | Block #244 (amber new sentence) is lifted big toward a low camera over two receding rows of real blocks 240–248, the OLD COPY behind. **NOT THE / WHOLE FILE.** From 0.55 s, #244 flies into its slot in the old copy (lands 2.75 s). |
| 3.15–5.77 | **2 rsync, 1996** | The camera rises to show both copies; an "rsync · 1996" tag pops. **RSYNC, 1996** |
| 5.77–8.78 | **3 Fingerprint** | The old blocks jostle ("cut"), and a fingerprint tag (the real weak checksum's first 4 hex digits) pops above each and flies forward over the matching position in your file. **FINGERPRINT EACH BLOCK** |
| 8.78–11.56 | **4 Slide** | The old copy leaves the shot. A blue glass window with a lit readout steps over blocks 240 → 243; each match turns its block and tag green. The camera pans with the window toward #244. **SLIDE BYTE BY BYTE** |
| 11.56–14.14 | **5 Rolling checksum** | A close-up continuing from the pan: the window rolls byte by byte across #244, and its readout ticks through 24 real rolling-checksum values (no match). One byte leaves on the left as one enters on the right. It lands on #245 and turns green. **ROLLING CHECKSUM** |
| 14.14–16.83 | **6 Reuse** | Wide: 8 "reuse" tags; on "rest", a copy of #244 arcs up and drops into the old copy's slot — the only file data that travels. **REUSE · SEND THE REST** |
| 16.83–21.72 | **7 Proof** | A board: the "whole file · 1,000 KB" bar grows from the cut; on "fourteen" a green "rsync · 14.4 KB" bar (to scale) and a big **14.4 KB** tag; then the breakdown "9.8 KB fingerprints · 2.7 KB new data · 1.9 KB refs". **14.4 KB, NOT 1 MB** |
| 21.72–26.60 | **8 Payoff** | A phone (notes.txt, one amber line) and a SERVER (old copy). On "Fingerprints first", fingerprint tags fly server → phone; on "what's new", only the amber block flies phone → server, which glows green. **FINGERPRINTS FIRST** |
| 26.60–30.0 | **CTA** | Blue wipe ↑ into the accepted end card. |

## Provenance and licences
New this round:
- `src/scene.mjs` (with the `HOOK_VARIANT` A/B switch);
- `src/demo/rsync_test.py` + `src/demo/out/rsync-test.json`.

Reused from english-28:
- unchanged: `brt.mjs`, `stage3d.mjs`, `toy3d.mjs`, `render.mjs`, `dump-events.mjs`, `export-qa.sh`, `tts.py`, `asr.py`, `thumb.mjs`, `transitions.mjs`, `qa.mjs`, `extent.mjs`, `color-extent.mjs`, `left-extent.mjs`, `requirements-audio.txt`;
- `mix.py`: heading, seed 20261202, a 9-scene chord list.

Licences and assets:
- Fonts: Inter / Inter Display, JetBrains Mono (SIL OFL 1.1).
- Voice: Kokoro-82M (Apache-2.0), the approved blend.
- ASR: faster-whisper base.en (MIT).
- Music and SFX: original, synthesized by `mix.py`.

The rsync manual page and technical report were only read. No paid APIs, Blender, secrets, personal data or other apps' files.

## QA (final exported MP4)
File `…/tensorblue-30s-english29-01.mp4` · SHA256 `b4f3976ba7edcff88d22b25bd83313c9f97492aa72a80be07b956b4849208684` · 5,240,991 bytes.

| gate | target | result |
|---|---|---|
| frame zero / thumbnail | one dominant subject, bold silhouette, tonal separation, depth, restrained palette, 2–5 word hook readable at 160 px; the opening pays it off | candidate A chosen over B at 160 px in a phone grid (above). Hook 4 words, cap height ≈ 14 px at 160 px. Exported thumbnail pixel-identical to candidate A from the final scene. The block flies into the old copy by 2.75 s. |
| video | 1080×1920, 30 fps, H.264 yuv420p | h264 High, 30/1, yuv420p, ~1.20 Mb/s, `+faststart` (ftyp, moov, free, mdat) |
| frames / duration | 900 / 30.000 s | silent render checked at 900 frames before muxing; final `nb_read_frames=900`; all streams 30.000000 s |
| audio | AAC 48 kHz stereo | AAC-LC 48000 Hz stereo, ~190 kb/s |
| whole-file decode | no errors | none |
| loudness / true peak | −14…−16 LUFS / ≤ −1 dBTP | **−15.3 LUFS**, LRA 2.2 LU, **−3.1 dBTP** |
| captions | ink inside x 100–900, **y 280–460**, ≤ 2 lines | all 12 groups pass: ink x 127–871, y 311–428 |
| top / caption band | no stage drawing in y 0–479 | 0 violations in 90 sampled frames |
| headline vs props | nothing from the world inside a headline's box (+12 px) | 0 prop pixels in 396 sampled frames |
| edges / right-side controls | vital labels clear of the right edge | reuse-shot green tags ≤ x 997, the proof board's green tags ≤ 894, payoff objects ≤ 896. The scan shots are deliberate close-ups of a row longer than the frame; their window and readout stay central (the camera pans with the window). |
| narration (one ASR pass on the final audio) | intelligible | Every scripted word heard, no phantom words. 71/73 matched, WER 4.1 %: "our sink" for "rsync", "sink" for "sync" (same sound), "TensorBlue". Low confidence: "why" (0.17), "Fourteen" (0.58). Mean start drift 0.10 s. |
| ASR max drift | — | 0.90 s on "Follow" is a Whisper boundary in silence: voice RMS 0.0000 at 25.08–26.95 s, speech from 27.0 s; the pause before "Fingerprints" (22.61–23.01 s) is also silent |
| audio identity | ASR-checked audio = final audio | the ASR pass ran on this exact file (audio MD5 `b563dde8…`) |
| watch-through | every second | 2 frames/s by exact frame number of the whole final file, plus `qa/transitions.png` (25 frames decoded from the MP4) and stills of every shot |

**Fixed during the build/QA:**
1. **Thumbnail.**
   - Candidate A's hero block first overlapped the second hook line at 160 px; it was lowered and moved forward.
   - The hook's second line was amber, competing with the amber block; it is now white.
2. **Clutter.** The old-copy row sat behind the new file during the scan and read as clutter. The scan shots now show only the new file. The old copy sits closer and raised in the shots that need it.
3. **Invisible window.** The window was a faint outline; it is now a tinted blue glass block with a bright edge, a floor glow and bigger entering/leaving byte cubes.
4. **Reuse shot.** The changed block vanished from the new file when its copy flew to the old copy; the sender now keeps it while a copy travels. The reuse camera was pulled back: the rows had run off both edges, with tags at x 1079.
5. **Slide shot.** The first window position and readout were clipped at the left; the camera now pans with the window, and the rolling shot continues from the panned camera (no jump at the cut).
6. **Proof board.** It was empty for ~0.9 s; the whole-file bar now starts at the cut.
7. **Phantom words.** The payoff ending was changed three times to remove an ASR-split final consonant (see Edits).

**Known limits:**
- I can't listen here. Clarity rests on one ASR pass plus loudness and true-peak metering; no listening check was performed. "Watched" means exact-frame sheets at 2 fps, stills and pixel checks, not real-time playback.
- Our test is our own implementation of the 1996 algorithm, with MD5 in place of MD4 and our own reference encoding; it does not measure the rsync program. The package install needed to run real rsync was denied in this session.
- There is no Desktop/video-review folder in this cloud container. The MP4 and thumbnail are delivered as chat attachments and on the branch.
