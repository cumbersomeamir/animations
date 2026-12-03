# Assemble src/scene.js (english-30) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-30 — "WILL IT BLEND?" (Blendtec's Will It Blend? series: begun in 2006 with its founder blending odd
// things on camera; the first five videos cost $50; six days later, six million views; six years on, 120+ videos and 219 million
// views — Blendtec's About page and its Jan. 2013 Q&A with Tom Dickson), in the accepted 'Satisfying Product Theatre' style on the
// live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-03). Original props; no Blendtec logo, colours or jar shape.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "WILL IT BLEND? $50 6M VIEWS SAME QUESTION 219M VIEWS REPEATABLE 2006 TAKE 1 0123456789 Werbens")', header)
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29/30: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
