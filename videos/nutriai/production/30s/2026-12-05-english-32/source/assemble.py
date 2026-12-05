"""Assemble render.mjs from the shared engine head, parts and scenes (english-32)."""
S = '../../2026-12-04-english-31/source/render.mjs'
L = open(S).read().split('\n')
grain = [l for l in L if l.startswith('const grain = createCanvas') or l.startswith('{ const g = grain.getContext')]
assert len(grain) == 2
tail = L[L.index([l for l in L if l.startswith('const args = process.argv')][0]):]
out = open('render.head.mjs').read() + open('parts.part.mjs').read() + open('scenes.part.mjs').read().replace('GRAIN_PLACEHOLDER', '\n'.join(grain)) + '\n' + '\n'.join(tail).rstrip() + '\n'
open('render.mjs', 'w').write(out); print('assembled', len(out))
