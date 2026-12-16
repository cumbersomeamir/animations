# Assemble src/scene.js (english-40) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-40 — "SOAP / OPERA?" (why TV dramas are called soap operas: the term comes from radio dramas' original
// sponsorship by soap manufacturers (Wikipedia "Soap opera", citing Oxford Reference); in the 1930s daily daytime radio serials were
// paid for by soap makers — Ma Perkins, "sometimes called Oxydol's Own Ma Perkins", 1933–1960, sponsored for most of its run by
// Procter & Gamble's Oxydol (Wikipedia "Ma Perkins"; St. James Encyclopedia of Popular Culture); its commercials usually repeated the
// product name at least two dozen times per episode (St. James Encyclopedia); each episode ended with the story to be continued
// (Wikipedia "Soap opera"); P&G's Guiding Light ran on radio from 1937 and on TV from 1952 to 2009, 72 years (Wikipedia "Guiding
// Light")), in the accepted 'Satisfying Product Theatre' style on the app.werbens.com dark-navy theme (context/17; live site down
// 2026-12-16, last verified snapshot 2026-12-14). Original generic radio, TV, soap bars and pawns; no Oxydol, P&G or other logo, box
// or packaging; no real actor or person.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "SOAP OPERA? ×0123456789 24+ TIMES 72 YEARS COME BACK SIGN IT 1930s 1933–1960 OXYDOL\'S OWN MA PERKINS P&G\'S GUIDING LIGHT TO BE CONTINUED… MTWF")', header)
assert 'import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";' in header and 'OXYDOL\'S OWN' in header
header = header.replace('import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";', 'import { T, CAPTIONS, HIGHLIGHT, NAMES, NAME_TIMES, YEARS } from "./timeline.js";')
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–40: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
