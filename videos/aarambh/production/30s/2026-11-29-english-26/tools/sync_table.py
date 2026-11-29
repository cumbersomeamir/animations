"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail): real portrait + the real 1895 radiograph of a hand, glowing + "INVISIBLE RAYS / VISIBLE BONES"; coil buzz from 0.00 s, narration 0.05 s', 0.0),
 (0, 'light sweep across the portrait on his name', Q['sweep']),
 (5, 'the green glow swells and sweeps the radiograph ("glow")', Q['glow']),
 (10, 'HARD CUT (flash) to his real lab; the lights dim', T['cut']),
 (13, 'the black card slides over the tube; its light disappears, the far screen keeps glowing', Q['wrap']),
 (18, 'a dashed path and "?" between the tube and the screen', Q['qmark']),
 (21, 'PUSH -> the test rig; a paper sheet slides into the beam; his 1895 sentence appears, "Papier ist sehr durchlässig" highlighted', Q['objs']['paper']),
 (23, 'a thick book replaces the paper; "Buch von ca. 1000 Seiten" highlighted; the screen still glows', Q['objs']['book']),
 (27, 'a wood block; the screen dims slightly but glows', Q['objs']['wood']),
 (32, 'a lead block: a dark shadow on the screen', Q['objs']['lead']),
 (35, 'a hand: the screen shows the hand faintly and its bones dark', Q['objs']['hand']),
 (38, 'PAGE TURN -> a dark photographic plate; exposure flash; the real print develops', T['turn'][0]),
 (42, 'stamp "1895 / 22 DEC"', Q['st95']),
 (46, 'a light sweep over the bones', Q['bone'][0]),
 (49, 'a gold circle around her ring', Q['ring']),
 (50, 'PUSH -> his real pamphlet "Eine neue Art von Strahlen" ("A new kind of rays")', T['push2'][0]),
 (53, 'a glowing gold "X" and "X-RAYS"', Q['xname']),
 (59, 'his portrait chip and stamp "1901 NOBEL · PHYSICS"; "the first one"', Q['nobel']),
 (63, 'SLIDE -> the lesson notebook page (placed S7; ASR stamps "Lesson" late)', T['slide'][0]),
 (66, 'a glowing screen with "!" (surprise)', Q['surp']),
 (68, 'the notebook rows fill in one result at a time (first row)', Q['rows'][0]),
 (73, 'gold tick; card "one change at a time"', Q['ok']),
 (74, 'CTA SLIDE (26.70-27.10) (placed S8 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
