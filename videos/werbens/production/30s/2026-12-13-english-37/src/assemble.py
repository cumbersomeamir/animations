# Assemble src/scene.js (english-37) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-37 — "HOW DID IT RISE?" (Hyundai Assurance, US, 2009: buy or lease a new Hyundai and, if you lose your job
// within a year, Hyundai takes the car back. In January 2009 U.S. car and truck sales fell 37% as buyers feared for their jobs (AP,
// 3 Feb 2009); Hyundai's January sales rose 14% and Hyundai credited the program (Hyundai release, 3 Feb 2009); by Hyundai's count
// fewer than 100 cars came back in the first year (NPR via The Truth About Cars, 12 Jan 2010) of 435,064 sold in 2009 (Hyundai release,
// 5 Jan 2010)), in the accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked
// 2026-12-13). Original generic toy props; no Hyundai logo, badge, model, ad or campaign art; no real person.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "HOW DID IT RISE? −37% +14% THE PROMISE TAKE IT BACK FEWER THAN 100 435,000 SOLD OFF THE TABLE U.S. · JANUARY 2009 HYUNDAI · FEB 2009 HYUNDAI · 2009 12 MONTHS 0123456789")', header)
assert 'import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";' in header and 'HOW DID IT RISE?' in header
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–37: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
