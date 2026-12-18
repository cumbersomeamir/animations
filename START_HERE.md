# START HERE — Tensorblue video channel

This branch (`claude-video/tensorblue`) of `cumbersomeamir/animations` is the **isolated workspace for the Tensorblue channel only**.
The Code chat for this work is named **Tensorblue**. Do not create or rename chats.

## Read order (and read nothing else)
1. `CLAUDE.md` (repo rules for agents)
2. `videos/tensorblue/context/00-channel.md` — genre, scope, account mapping, asset rules
3. `videos/tensorblue/context/11-production-format.md` — the recurring production format (skill, current brand-aligned software-cutaway rules, user feedback log, audio, palette, caption safe areas, QA gates). **Latest user feedback overrides older style details.**
4. The latest round file `videos/tensorblue/context/1N-production-30s-NN.md` (12 = round 01, 13 = batch 02, 14 = feedback-round 01, 15 = round-02 episode 01, 16 = Hindi batch 03 episode 01, 17 = Hindi batch 04 episode 01, 18 = feedback-05 episode 01, 19 = english-06 episode 01, 20 = english-07 episode 01, 21 = english-08 episode 01, 22 = english-09 episode 01, 23 = english-10 episode 01, 24 = english-11 episode 01, 25 = english-12 episode 01, 26 = english-13 episode 01, 27 = english-14 episode 01, 28 = english-15 episode 01, 29 = english-16 episode 01, 30 = english-17 episode 01, 31 = english-18 episode 01, 32 = english-19 episode 01, 33 = english-20 episode 01, 34 = english-21 episode 01, 35 = continuation note for the 2026-11-18 account move, 36 = english-22 episode 01, 37 = english-23 episode 01, 38 = english-24 episode 01, 39 = english-25 episode 01, 40 = english-26 episode 01, 41 = english-27 episode 01, 42 = english-28 episode 01, 43 = english-29 episode 01, 44 = english-30 episode 01, 45 = english-31 episode 01, 46 = english-32 episode 01, 47 = english-33 episode 01, 48 = english-34 episode 01, 49 = english-35 episode 01, 50 = english-36 episode 01, 51 = english-37 episode 01, 52 = english-38 episode 01, 53 = english-39 episode 01, 54 = english-40 episode 01, 55 = english-41 episode 01, …) — what was made last, its script, sources, storyboard and QA
5. The output folder of the latest round under `videos/tensorblue/production/`

Do **not** read other apps' contexts, other branches, or any other repository (including the old `abbu-kbc-gift` repo). Do not touch `main`.

## Before any new round
- `git fetch origin claude-video/tensorblue` and check `videos/tensorblue/production/` for an existing folder of the same round/date — never duplicate or overwrite a previous output; add a new dated folder or a new `-NN` number.
- Confirm the remote is `cumbersomeamir/animations` and the branch is `claude-video/tensorblue`.

## Layout
```
CLAUDE.md, START_HERE.md            channel rules / entry point
videos/tensorblue/context/          durable channel context (00 channel, 11 format, 12+ round logs)
videos/tensorblue/assets/           licensed reusable assets (fonts with licence files)
videos/tensorblue/production/<len>/<date>/   one folder per round: MP4, publishing-caption.txt, notes, src/, qa/
```
