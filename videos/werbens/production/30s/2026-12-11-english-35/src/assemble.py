# Assemble src/scene.js (english-35) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-35 — "WHY GROW THIS?" (Movember's mechanism: start clean-shaven on 1 November and grow a moustache all
// month; a new moustache gets questions, and each answer is a men's-health conversation and a reason to donate; Movember's report on
// its 2006 campaign: growers explained their new look on average twice a day, and by its count the message reached over 3 million
// people first hand — per movember.com / us.movember.com FAQ and Movember's Annual Report FY2006-2007), in the accepted 'Satisfying
// Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-11). Original generic props; no
// Movember logo, wordmark or campaign art; no real person.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "WHY GROW THIS? CLEAN-SHAVEN MEN’S HEALTH TWICE A DAY 3,000,000+ MAKE IT VISIBLE OCT NOV DAY 2006 REPORT MOVEMBER’S COUNT ?! 0123456789:")', header)
header = header.replace('import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";', 'import { T, CAPTIONS, HIGHLIGHT, WALK } from "./timeline.js";')
assert 'HIGHLIGHT, WALK }' in header
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–35: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
