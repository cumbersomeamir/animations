"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate B): her patent\'s finished bag (Fig. 9, kraft-coloured) lit + "HER IDEA. / HIS CLAIM."; glow and rustle from 0.00 s, narration 0.05 s', 0.0),
 (0, 'her portrait (1912 photo) pops in', Q['portrait']),
 (2, 'the claimant\'s name tag lands (pencil "Chas. F. Annan", from her drawing sheet)', Q['claimed']),
 (3, 'her name tag lands (inked "Margaret E. Knight", sheet 1)', Q['knight']),
 (9, 'his name highlighted; the bag pulled toward it', Q['his']),
 (11, 'HARD CUT (flash) to the envelope bag; stamp "1860s"', T['cut']),
 (17, 'the V-shaped envelope seam traced in gold', Q['envelope']),
 (19, 'the bag tips over and lands flat', Q['tip']),
 (22, 'PUSH -> her patent sheet 3: Fig. 10 (the paper tube)', T['push'][0]),
 (24, 'knife line across the tube', Q['cut3']),
 (25, 'Fig. 11 (second fold)', Q['fold']),
 (27, 'Fig. 12 (third fold) + paste glow', Q['glue']),
 (28, 'the finished bag (Fig. 9) rises', Q['flat']),
 (32, 'the tube highlighted', Q['tube']),
 (34, 'SLIDE -> her drawing sheet 1 (NARA)', T['slide'][0]),
 (35, 'the pencil note ringed and enlarged', Q['prove']),
 (37, '"Chas. F. Annan" highlighted, then "Sep. 13 1870"; stamp "1870"', Q['annan']),
 (42, 'sheets 2 and 3 fan out; pill "drawings"', Q['drawings']),
 (43, 'pill "models"', Q['models']),
 (45, 'pill "witnesses"', Q['witnesses']),
 (50, 'PAGE TURN -> the printed patent (turn ends 18.65)', T['turn'][0]),
 (51, '"July 11, 1871." highlighted', Q['y1871']),
 (53, 'the PATENTED JUL 11 1871 stamp slams in', Q['won']),
 (56, '"MARGARETT E. KNIGHT," clipping + her portrait', Q['hers']),
 (59, 'SLIDE -> the lesson page (placed S6)', T['slide2'][0]),
 (62, 'her drawing ringed ("record")', Q['record']),
 (68, 'arrow to the PATENTED stamp ("prove")', Q['prove6']),
 (70, 'card "keep a record"', Q['card']),
 (71, 'CTA SLIDE (26.65-27.05) (placed S7 27.05; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
