# Assemble src/scene.js (english-32) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-32 — "WHO POSTS RAW DATA?" (how Spotify Wrapped turned listening data into cards people share: in 2019
// Wrapped moved into the app as stories, each story with its own shareable card; about 535 million images were pre-made for launch;
// 2021's Audio Aura turned the top two moods into colours; 2026's top artists arrive as trading cards), in the accepted 'Satisfying
// Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-05). Original props; no Spotify
// logo, colours, fonts or UI; no song or artist names; no real user data.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "WHO POSTS RAW DATA? 1 STORY, 1 CARD 535 MILLION TOP 2 MOODS 1 FACT, 1 CARD 2019 2021 2026 0123456789:")', header)
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–32: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
