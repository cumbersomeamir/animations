"""Word-to-event sync table (QA): narration-pass ASR word starts vs export ASR vs the event times in src/cues.json -> qa/sync.txt."""
import json
W = json.load(open('qa/asr_words_narration.json'))['words']; F = json.load(open('qa/asr_words_final.json'))['words']; Q = json.load(open('src/cues.json')); T = Q['T']
def near(i):
    w = W[i]; f = min(F, key=lambda x: abs(x['start'] - w['start'])); return f"{w['start']:.2f} ({w['w']})", f"{f['start']:.2f} ({f['w']})"
rows = [(0, 'FRAME 0 (complete, = thumbnail = candidate A): a bound forearm, a finger pressing a vein, the stretch emptied, gold valve knots, his portrait + "ONE WAY / ONLY"; heartbeat from 0.00 s, narration 0.05 s', 0.0),
 (2, 'the finger presses', Q['press']),
 (4, 'a gold pulse runs along the vein toward the heart', Q['flow'][0]),
 (10, 'a gold bracket marks the empty stretch; the valves glow', Q['empty']),
 (13, 'HARD CUT (flash) to the top valve, close', T['cut']),
 (17, 'a red bead pushes back toward the empty stretch and is stopped at the valve', Q['back']),
 (18, '"?"', Q['qmark']),
 (19, 'PUSH -> his real 1628 figures (Figurae 1-2); stamp "1628 / DE MOTU CORDIS"', T['push'][0]),
 (20, 'gold rings on the knots B, C, D, D; "valves"', Q['valves']),
 (23, 'DIVE into knot C -> a valve cut open; cells pass up ("OPEN")', Q['open']),
 (26, 'a push back down: the flaps shut ("SHUT")', Q['shut']),
 (27, 'the heart at the top; "toward the heart"', Q['heart']),
 (30, 'PAGE TURN -> the math page', T['turn'][0]),
 (36, '"HALF AN HOUR"; the beat counter runs 0 -> 1,000+', Q['half']),
 (42, 'the jar passes the whole-body line; "MORE"', Q['over']),
 (48, 'PUSH -> the circulation loop', T['push2'][0]),
 (56, '"A CIRCLE"', Q['circle']),
 (57, 'SLIDE -> the lesson page (placed S6)', T['slide'][0]),
 (58, 'the arm test with a gold tick ("tested")', Q['trust']),
 (63, 'a book with "?" ("written")', Q['written']),
 (67, 'card "test what\'s written"', Q['card']),
 (68, 'CTA SLIDE (26.70-27.10) (placed S7 27.10; ASR stamps "Download" early)', T['cta'][0])]
out = ['word | narration-pass start | export ASR nearest | event | event time']
for i, ev, tt in rows:
    a, b = near(i); out.append(f"{W[i]['w']} | {a} | {b} | {ev} | {tt:.2f}")
open('qa/sync.txt', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out))
