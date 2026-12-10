# Assemble src/scene.js (english-34) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-34 — "WHO'S RIGHT?" (how the Guinness Book of Records began as a brewery promotion: Guinness's managing
// director Sir Hugh Beaver argued about Europe's fastest game bird and found no answer in any reference book; in 1954 he had the idea
// for a Guinness promotion based on settling pub arguments; the McWhirter twins compiled the book of facts; first edition 27 August
// 1955; 23,950,000 sales by 1974 — all per Guinness World Records' own history pages), in the accepted 'Satisfying Product Theatre'
// style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-10). Original generic props; no Guinness harp,
// label, wordmark, book title or real cover.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "WHO’S RIGHT? FASTEST BIRD? NO ANSWER PUB ARGUMENTS FACT-FINDERS 23,950,000 THE ANSWER EARLY 1950s BY 1954 1955 1974 ?! 0123456789:")', header)
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–34: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
