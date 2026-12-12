# Assemble src/scene.js (english-36) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-36 — "WHICH IS HER?" (Dove Real Beauty Sketches, 2013: an FBI-trained forensic artist drew women he
// couldn't see — sketch one from each woman's own description, sketch two from a stranger she had met briefly; per Dove's release,
// most of the strangers' sketches were more beautiful, happier and frequently more accurate; per AFP, May 2013, Unilever said the film
// had been seen more than 114 million times — Dove press release, PR Newswire, 16 April 2013; AFP via phys.org, 20 May 2013), in the
// accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-12). Original
// generic props and an invented illustrated face; no Dove logo, wordmark, campaign art, real person or real sketch.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "WHICH IS HER? UNSEEN HERSELF A STRANGER MORE BEAUTIFUL OFTEN ACCURATE 114,000,000+ COMPARE DOVE · 2013 UNILEVER · MAY 2013 ! 0123456789")', header)
assert 'import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";' in header and 'WHICH IS HER?' in header
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–36: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
