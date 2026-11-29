# Source — Tensorblue 30s english-26 · episode 01 (PHONE DIED. STILL TYPING? why "typing…" expires)

Original code. Format: Blue Receipt Theatre (`brt.mjs`, unchanged), `stage3d.mjs` (unchanged) and `toy3d.mjs` (from english-20, unchanged). English narration and captions. Notes: `../production-notes.md`.

| file | role |
|---|---|
| `demo/typing_test.py` | Our own Python stdlib model of Discord's documented rule (typing indicator expires after 10 s; Typing Start event only). It compares an expiring signal re-sent every 8 s (our choice) against an on/off switch when the phone dies at 14 s. Writes `demo/out/typing-test.json`; the renderer reads it and throws if the results change. |
| `script.json` | English lines; voice `af_bella`×0.7 + `am_puck`×0.3, en-us, speed 0.98, lead 0.1 s. "Building chat?" (L8) is its own line so the question pauses before "Make status…" (L8B); override `[Tensorblue](/tˈɛnsəɹblˌu/)`. |
| `scene.mjs` | The toy chat desk and its objects. **Props:** the dead/live phones and the typing bubble, the TYPING START card and the ghost TYPING STOP slot with a drawn ✕, the 10-second timer block refilled by tokens, the standing test board, the three status chips on their own timers. **Text and output:** one headline at a time, captions at y 280–460, CTA, SFX list, thumbnail. Every texture line throws if it overflows. |
| `qa.mjs` | caption bounds, clean top, caption band, headline vs props |
| `amber-extent.mjs` | dev helper from english-25 (the rightmost amber pixel per time) |
| `mix.py` | SFX plus a per-scene score (seed 20261129, 9 chords); TP ceiling −3.0 dBTP; unknown SFX types raise |
| `render.mjs`, `export-qa.sh`, `transitions.mjs`, `asr.py`, `thumb.mjs`, `dump-events.mjs`, `tts.py` | as in earlier rounds |

## Rebuild
```bash
npm ci
python3 demo/typing_test.py demo/out      # deterministic
python3.12 -m venv venv && . venv/bin/activate
pip install torch==2.15.0 --index-url https://download.pytorch.org/whl/cpu && pip install -r requirements-audio.txt
HF_HUB_OFFLINE=1 python tts.py script.json ../audio
node dump-events.mjs ../audio/sfx-events.json && python mix.py ../audio
node render.mjs video /tmp/silent.mp4      # streams frames into ffmpeg; check 900 frames before muxing
./export-qa.sh /tmp/silent.mp4 ../audio/mix.wav ../tensorblue-30s-english26-01.mp4 ../qa
node qa.mjs ../qa/caption-qa.json && python asr.py ../tensorblue-30s-english26-01.mp4 ../audio/voice-timing.json ../qa/asr.json
node transitions.mjs ../tensorblue-30s-english26-01.mp4 ../qa/transitions.png && node thumb.mjs ../tensorblue-30s-english26-01-thumbnail.png
ffmpeg -i ../tensorblue-30s-english26-01.mp4 -vf "drawtext=fontfile=../../../../assets/fonts/Inter-SemiBold.otf:text='%{pts\:hms}':x=6:y=6:fontsize=40:fontcolor=yellow,select='not(mod(n\,15))',scale=270:480,tile=10x3" -fps_mode vfr /tmp/sheet-%d.png
```
