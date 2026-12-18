# Assemble src/scene.js (english-41) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-41 — "LIVE FROM / 39 KM UP" (how Red Bull Stratos turned a live event into a marketing story: on 14 Oct 2012
// Felix Baumgartner jumped from a balloon capsule at about 39 km over New Mexico and broke the sound barrier in freefall (FAI-ratified
// 1,357.6 km/h; Wikipedia "Red Bull Stratos"); the mission carried the sponsor's name; Red Bull Media House produced the live show; weather
// delays (Oct 9, Oct 11) "only added to the buzz"; the feed was picked up by 80 TV outlets in 50 countries (Sports Video Group, 16 Oct
// 2012); at peak more than 8 million concurrent live streams, then the most ever on YouTube (YouTube Official Blog, 14 Oct 2012)), in
// the accepted 'Satisfying Product Theatre' style on the app.werbens.com dark-navy theme (context/17; re-checked live 2026-12-18).
// Original generic capsule, balloon, suited figure (no face, no likeness), van, TV wall, phones and a plain can; no Red Bull logo, can
// design, livery or markings; no real footage.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "LIVE FROM 39 KM UP RED BULL STRATOS IN-HOUSE OCT 0123456789 14 OCT 2012 1,357.6 KM/H M+ STREAMS YOUTUBE RECORD COUNTRIES COUNTRY AD BE THE EVENT")', header)
assert 'import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";' in header and 'YOUTUBE RECORD' in header
header = header.replace('import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";', 'import { T, CAPTIONS, HIGHLIGHT, SCREENS, WALL_COLS, PHONES } from "./timeline.js";')
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–41: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
