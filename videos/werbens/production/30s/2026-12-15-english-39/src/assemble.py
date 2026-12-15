# Assemble src/scene.js (english-39) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-39 — "10,000 FANS / A NEW SET?" (LEGO Ideas: fans post their own set designs; a project supported by 10,000
// users becomes eligible for LEGO review (Wikipedia "Lego Ideas"; LEGO help page "What happens to my product idea after I reach 10,000
// supporters?"); in the third 2025 review period 3 of the 75 qualifying projects passed (Brickset, 14 Jul 2026); approved projects are
// further developed by LEGO set designers and released as official sets, and the fan designer earns a royalty (Wikipedia, citing LEGO's
// guidelines: 1% of net sales; Brickset interview, 23 Jun 2025: "royalty payments on all sales")), in the accepted 'Satisfying Product
// Theatre' style on the app.werbens.com dark-navy theme (context/17; live site down 2026-12-15, last verified snapshot 2026-12-14).
// Original generic studded bricks and pawns; no LEGO logo, minifigure, set, box art or packaging; no real fan designer or person.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "10,000 FANS A NEW SET? 3 OF 75 ROYALTY PITCH PROVE FINAL CALL LEGO IDEAS THIRD 2025 REVIEW ? 0123456789")', header)
assert 'import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";' in header and '10,000 FANS A NEW SET?' in header
header = header.replace('import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";', 'import { T, CAPTIONS, HIGHLIGHT, THRESHOLD } from "./timeline.js";')
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–39: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
