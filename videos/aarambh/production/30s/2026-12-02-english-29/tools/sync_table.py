"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate B): dark glider silhouette, warped gold tips, bright sky field, buzzard, his portrait + "THE TWIST / THAT FLEW"; wind from 0.00 s, narration 0.05 s', 0.0),
 (1, 'a gust tips the glider further (gust lines)', Q['gust'][0]),
 (9, 'the wingtips twist harder and the glider rolls level; the buzzard flexes its tips', Q['twist']),
 (12, 'HARD CUT (flash) to his portrait and a stiff wing frame', T['cut']),
 (12, 'light sweep across the portrait', Q['sweep']),
 (18, 'the stiff wing rattles; "STIFF"', Q['stiff']),
 (20, '"?"', Q['qmark']),
 (21, 'PUSH -> the empty box (cream page)', T['push'][0]),
 (22, 'gold arrows press two corners', Q['press']),
 (25, 'stamp "1899 / SUMMER"', Q['s99']),
 (29, 'the box twists', Q['move'][0]),
 (34, 'up arrow on the rising corner', Q['up']),
 (36, 'down arrow on the falling corner', Q['down']),
 (37, 'PAGE TURN -> their real patent drawing; the box opens into two wings', Q['morph'][0]),
 (45, 'the side angled up lifts (arrow, "lifts")', Q['lift']),
 (49, 'the glider rolls level; "LEVEL"', Q['level4'][0]),
 (52, 'PUSH -> cream page', T['push2'][0]),
 (52, 'a biplane kite on a string (from the push); stamp "1899 / KITE"', Q['kite']),
 (59, 'the real 1902 Kitty Hawk glider photograph; stamp "1902 / KITTY HAWK"', Q['kittyHawk']),
 (63, 'SLIDE -> the lesson page; a small box in a palm (placed S6)', T['slide'][0]),
 (65, 'the big glider appears ("big ideas")', Q['big']),
 (69, '"small"; card "test it small first"', Q['small']),
 (70, 'CTA SLIDE (26.70-27.10) (placed S7 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
