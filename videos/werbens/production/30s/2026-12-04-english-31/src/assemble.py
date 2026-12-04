# Assemble src/scene.js (english-31) = the accepted Werbens framework (header / CTA tile + motion helpers + captions / tail, taken unchanged from
# english-28's committed scene.js) + this episode's scene_props.part.js and scene_frame.part.js. Run: python3 -I src/assemble.py
import os, re
here = os.path.dirname(os.path.abspath(__file__))
base = os.path.join(here, '../../2026-12-01-english-28/src/scene.js')
s = open(base).read()
i_v3e = s.index('\n', s.index('const v3 = ')) + 1
header = s[:i_v3e]
mid = s[s.index('// ------------------------------------------------------------------ CTA tile'):s.index('// ------------------------------------------------------------------ camera:')].rstrip('\n') + '\n\n'
tail = s[s.index('{ // headline lines'):]
header = '''// Werbens · 30 s English-31 — "DON'T BUY THIS?" (Patagonia's "Don't Buy This Jacket" ad, The New York Times, Black Friday
// 2011: the ad's own figures — 135 liters of water to make the jacket, two-thirds its weight in waste on the way to the warehouse —
// and its Common Threads pledge: we help you repair your gear, you fix what's broken; no price, no discount: buy less), in the accepted
// 'Satisfying Product Theatre' style on the live app.werbens.com dark-navy theme (context/17 re-checked 2026-12-04). Original props;
// no Patagonia logo, label or jacket design; no newspaper masthead.
''' + header[header.index('import * as THREE'):]
header = re.sub(r'document\.fonts\.load\(f, "[^"]*"\)', 'document.fonts.load(f, "DON\'T BUY THIS JACKET? 135 LITERS 2/3 ITS WEIGHT NO DISCOUNT $ % OFF PROMISE THE REPAIR SALE FRI · NOV 25 2011 0123456789 Werbens")', header)
tail = tail.replace('let fs = 150;', 'let fs = 210; for (const e of ls) { e.style.fontSize = fs + "px"; e.style.lineHeight = fs + "px"; } /* english-29/30/31: very large 2–3-word hook, readable at 160 px */')
assert 'let fs = 210;' in tail
out = header + '\n' + open(os.path.join(here, 'scene_props.part.js')).read() + '\n' + mid + open(os.path.join(here, 'scene_frame.part.js')).read() + tail
open(os.path.join(here, 'scene.js'), 'w').write(out); print('assembled', len(out))
