# Assemble src/scene.js (english-38) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-38 — "18 MILLION RETWEETS?" (Wendy's #NuggsForCarter, 2017: in April 2017 a 16-year-old asked Wendy's on Twitter
// how many retweets he would need for a year of free chicken nuggets; Wendy's replied "18 Million" (Guinness World Records, TechCrunch,
// Fortune, NRN, 9 May 2017; NRN, 6 Apr 2017). Wendy's cheered him on (its 14 Apr 2017 tweet, via NRN) and other brands joined in (NRN;
// TechCrunch). On 9 May 2017 his tweet passed the record for the most-retweeted tweet, 3,430,249 (Ellen DeGeneres's 2014 Oscars selfie),
// with 3,430,500 (Guinness World Records); he missed 18 million and Wendy's gave him the year of nuggets anyway (NRN; Wendy's), in the
// accepted 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-14). Original
// generic toy props; no Wendy's or Twitter logo, mascot, colours, packaging or post art; no real person, handle or likeness.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "18 MILLION RETWEETS? RECORD: 3.4M NEW RECORD NUGGETS ANYWAY A NUMBER CHEER REWARD TWITTER · APRIL 2017 RECORD SINCE 2014 MAY 2017 18M ? 0123456789")', header)
assert 'import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";' in header and '18 MILLION RETWEETS?' in header
header = header.replace('import { T, CAPTIONS, HIGHLIGHT } from "./timeline.js";', 'import { T, CAPTIONS, HIGHLIGHT, REC_M, PASS_DRAW } from "./timeline.js";')
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29–38: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
