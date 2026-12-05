#!/usr/bin/env python3
"""Sound for "Escape the Croc!" (Pop-up Counting Storybook, english-32).

Everything here is synthesised from oscillators and filtered noise (no samples, no third-party audio):
- a through-composed jungle-river tune at 100 bpm (one beat = 0.6 s = 18 frames), E minor turning to G major: a sneaky
  croc figure (E–D#–E–B) for the hook, a bouncy figure for "build a path home", a counting figure that climbs one step
  for every dealing round (1 … 5 lands on the tonic G), bell-like notes for the three equal shares and "one third",
  a rising run for "three rows of five", staccato hops for "Jump! Jump! Jump!", one held note for the lunge, silence
  for the crunch, then a bright G-major tune for the laugh; soft bass + plucked marimba-like melody, a new figure
  every bar, no short loop, a soft low pulse on every beat; far below the voice and ducked −11 dB under narration;
- foley: the river babbling under the whole story, the croc's jaw snapping, a boing and a flop for the leap, pops as
  the frogs wave, a stone clack for every stone dealt, chimes for the shares, pops for the 1/3 tags, the sign flap,
  plops as the stones land in the river, the frogs' hopping patter, a splash as the croc lunges, a big chomp and a
  stone crunch, a dizzy boing, blub-blub bubbles as the croc sinks, the page turn.
Timing comes from ../timeline.json (node src/render.mjs --timeline) so sound is locked to picture.

Usage (from the episode folder): <venv>/bin/python -I audio/build_audio.py
Outputs: build/mix.wav (48 kHz stereo float32), build/stems/{music,sfx,vo}.wav, build/vo_spans.json
"""
import json
import os

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, resample_poly, sosfilt

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
TL = json.load(open(os.path.join(ROOT, "timeline.json")))
FPS = TL["fps"]
N = int(round(TL["frames"] / FPS * SR))
rng = np.random.default_rng(1205)


def fr(f):
    return f / FPS


def tt(d):
    return np.arange(int(d * SR)) / SR


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def noise(n):
    return rng.standard_normal(n)


def filt(x, kind, fc, order=2):
    return sosfilt(butter(order, fc, kind, fs=SR, output="sos"), x)


def fade(x, a=0.002, r=0.01):
    na, nr = min(len(x), int(a * SR)), min(len(x), int(r * SR))
    if na:
        x[:na] *= np.linspace(0, 1, na)
    if nr:
        x[-nr:] *= np.linspace(1, 0, nr)
    return x


class Bus:
    def __init__(self):
        self.b = np.zeros((N, 2))

    def add(self, x, t, gain=1.0, pan=0.0):
        i = int(round(t * SR))
        if i >= N:
            return
        if i < 0:  # clip anything that would start before 0 s
            x, i = x[-i:], 0
        x = x[: N - i] * gain
        l, r = np.cos((pan + 1) * np.pi / 4) * np.sqrt(2), np.sin((pan + 1) * np.pi / 4) * np.sqrt(2)
        self.b[i:i + len(x), 0] += x * l
        self.b[i:i + len(x), 1] += x * r


# ----------------------------------------------------------------------------- instruments
def felt_piano(m, d=2.2, v=0.5):
    """soft felted piano: slightly inharmonic partials, gentle hammer, long soft decay, low-passed"""
    f = mtof(m)
    t = tt(d)
    x = np.zeros(len(t))
    for k, (amp, dec) in enumerate([(1.0, 1.4), (0.42, 0.8), (0.2, 0.5), (0.09, 0.3), (0.05, 0.2)], start=1):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        x += amp * np.sin(2 * np.pi * fk * t + rng.random()) * np.exp(-t / dec)
    x += 0.04 * filt(noise(len(t)), "bandpass", [300, 1800]) * np.exp(-t / 0.012)
    x *= np.minimum(1, t / 0.006)
    x = filt(x, "lowpass", 2600)
    return fade(x * v * 0.45, 0.001, 0.25)


def bell(m, d=1.6, v=1.0):
    f = mtof(m)
    t = tt(d)
    parts = [(1.0, 1.0, 1.0), (2.0, 0.25, 0.5), (2.76, 0.3, 0.32), (5.4, 0.1, 0.12)]
    x = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / dec) for r, a, dec in parts)
    return fade(x * v / 1.6, 0.001, 0.08)


def woodtok(f0=520, v=1.0):
    t = tt(0.16)
    x = np.sin(2 * np.pi * f0 * t) * np.exp(-t / 0.035) + 0.5 * np.sin(2 * np.pi * f0 * 2.3 * t) * np.exp(-t / 0.012)
    x += 0.25 * filt(noise(len(t)), "bandpass", [f0, f0 * 4]) * np.exp(-t / 0.006)
    return fade(x * v, 0.0005, 0.02)


def paper_noise(d, lo, hi):
    n = int(d * SR)
    x = filt(noise(n), "bandpass", [lo, hi])
    # crinkle: sparse sharp grains
    grains = np.zeros(n)
    for _ in range(int(d * 140)):
        p = int(rng.random() * (n - 300))
        g = filt(noise(300), "highpass", 2500) * np.exp(-np.arange(300) / SR / 0.002)
        grains[p:p + 300] += g * rng.random()
    return x, grains


# ----------------------------------------------------------------------------- sound effects
def sfx_rise(p):
    # tray springs up on its hinge: soft paper whoosh + low thump at the end
    d = fr(p.get("dur", 18)) + 0.2
    t = tt(d)
    x, gr = paper_noise(d, 300, 3000)
    env = np.sin(np.pi * np.clip(t / (d - 0.1), 0, 1)) ** 1.5
    thump = np.sin(2 * np.pi * 85 * t) * np.exp(-np.clip(t - (d - 0.22), 0, None) / 0.06) * (t > d - 0.22)
    return fade((x * env * 0.3 + gr[: len(t)] * env * 0.25 + 0.4 * thump) * 0.8, 0.005, 0.05)


def sfx_pop(p):
    t = tt(0.2)
    pitch = p.get("pitch", 1.0)
    body = filt(noise(len(t)), "bandpass", [200 * pitch, 1000 * pitch]) * np.exp(-t / 0.025)
    snap = filt(noise(len(t)), "highpass", 3000) * np.exp(-t / 0.004)
    tone = np.sin(2 * np.pi * np.cumsum(260 * pitch * (1 + 0.5 * np.exp(-t / 0.02))) / SR) * np.exp(-t / 0.045)
    return fade((body * 0.5 + snap * 0.3 + tone * 0.3) * 0.6, 0.0005, 0.03)


def sfx_swing(p):
    t = tt(0.35)
    x = filt(noise(len(t)), "bandpass", [500, 2500]) * np.sin(np.pi * t / 0.35) ** 2
    return fade(x * 0.12, 0.003, 0.03)


def sfx_score(p):
    # pencil-on-paper scratch as the score line draws
    d = fr(p.get("dur", 26))
    t = tt(d)
    x = filt(noise(len(t)), "bandpass", [2500, 7500]) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t) ** 2)
    return fade(x * 0.06, 0.02, 0.05)


def sfx_glint(p):
    out = np.zeros(int(1.2 * SR))
    for k, m in enumerate([88, 91, 96]):
        x = bell(m, 0.8, 0.3)
        pos = int(k * 0.06 * SR)
        out[pos:pos + len(x)] += x[: len(out) - pos]
    return out * 0.28


def sfx_tick(p):
    return woodtok(900 * p.get("pitch", 1.0), 0.28)


def sfx_light(p):
    # gentle rising note per row found (C major pentatonic), soft
    m = [72, 74, 76, 79, 81][p.get("step", 0)]
    t = tt(0.6)
    f = mtof(m)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.25) + 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.1)
    return fade(x * 0.14, 0.002, 0.05)


def sfx_slide(p):
    d = fr(p.get("dur", 20))
    t = tt(d)
    x = filt(noise(len(t)), "bandpass", [600, 3000]) * np.sin(np.pi * t / d) ** 2
    return fade(x * 0.09, 0.005, 0.02)


def sfx_hinge(p):
    # soft wooden hinge creak: slowly gliding narrow resonance over grainy noise
    d = fr(p.get("dur", 30))
    t = tt(d)
    f0 = 420 + 140 * np.sin(np.pi * t / d)
    tone = np.sin(2 * np.pi * np.cumsum(f0) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 38 * t) ** 8)
    grain = filt(noise(len(t)), "bandpass", [800, 2400]) * 0.4
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.2
    g = 0.05 if p.get("soft") else 0.09
    return fade((tone * 0.6 + grain) * env * g, 0.01, 0.03)


def sfx_flap(p):
    t = tt(0.25)
    x = filt(noise(len(t)), "bandpass", [300, 2200]) * np.sin(np.pi * np.clip(t / 0.18, 0, 1)) ** 2
    x += 0.3 * np.sin(2 * np.pi * 140 * p.get("pitch", 1) * t) * np.exp(-np.clip(t - 0.15, 0, None) / 0.03) * (t > 0.15)
    return fade(x * 0.4, 0.002, 0.03)


def sfx_chime(p):
    m = [76, 79, 84][min(2, p.get("step", 0))]
    x = bell(m, 1.8, 0.8)
    hi = bell(m + 12, 0.8, 0.25)
    x[: len(hi)] += hi
    if p.get("step", 0) == 2:  # the combined total gets a little chord
        x2 = bell(m - 5, 1.6, 0.5)
        x[: len(x2)] += x2
    return x * 0.3


def sfx_click(p):
    t = tt(0.12)
    x = woodtok(700, 0.6)[: len(t)] + 0.4 * filt(noise(len(t)), "highpass", 2000) * np.exp(-t / 0.005)
    return fade(x * (0.35 if p.get("soft") else 0.6), 0.0003, 0.02)


def sfx_whoosh(p):
    d = fr(p.get("dur", 22)) + 0.1
    t = tt(d)
    x = filt(noise(len(t)), "bandpass", [700, 3500]) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    return fade(x * 0.08, 0.005, 0.02)


def sfx_sparkle(p):
    out = np.zeros(int(1.6 * SR))
    for k, m in enumerate([84, 88, 91, 96, 91]):
        x = bell(m, 0.9, 0.3)
        pos = int(k * 0.07 * SR)
        out[pos:pos + len(x)] += x[: len(out) - pos]
    return out * 0.28


def sfx_page(p):
    d = fr(p.get("dur", 24)) + 0.25
    t = tt(d)
    x, gr = paper_noise(d, 500, 5000)
    env = np.sin(np.pi * np.clip(t / (d - 0.15), 0, 1)) ** 1.4
    return fade((x * env * 0.3 + gr[: len(t)] * env * 0.35) * 0.75, 0.01, 0.05)


def sfx_boing(p):
    # cartoon spring: a pitch-wobbling tone that settles, plus a soft thump
    t = tt(0.45)
    pitch = p.get("pitch", 1.0)
    f = 180 * pitch * (1 + 0.9 * np.exp(-t / 0.08)) * (1 + 0.12 * np.sin(2 * np.pi * 14 * t) * np.exp(-t / 0.2))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18)
    x += 0.4 * np.sin(2 * np.pi * 70 * t) * np.exp(-t / 0.04)
    return fade(x * (0.13 if p.get("soft") else 0.22), 0.001, 0.05)


def sfx_saw(p):
    # rasping saw strokes: one bright noise burst every 4 frames, alternating pitch (push / pull)
    d = fr(p.get("dur", 10)) + 0.08
    n = int(d * SR)
    out = np.zeros(n)
    stroke = int(SR * 4 / FPS)
    for k, i in enumerate(range(0, n - stroke // 2, stroke)):
        L = min(stroke, n - i)
        tt_ = np.arange(L) / SR
        lo, hi = (1800, 6000) if k % 2 else (1200, 4200)
        b = filt(noise(L), "bandpass", [lo, hi]) * np.sin(np.pi * np.clip(tt_ / (L / SR), 0, 1)) ** 0.7
        b *= 0.6 + 0.4 * (np.sin(2 * np.pi * 110 * tt_) > 0)  # teeth "chatter"
        out[i:i + L] += b
    return fade(out * 0.16, 0.003, 0.03)


def sfx_crack(p):
    # cardboard snap as a box splits
    t = tt(0.3)
    x = filt(noise(len(t)), "bandpass", [500, 3000]) * np.exp(-t / 0.03)
    x += 0.5 * filt(noise(len(t)), "highpass", 3500) * np.exp(-t / 0.008)
    x += 0.35 * np.sin(2 * np.pi * 120 * p.get("pitch", 1.0) * t) * np.exp(-t / 0.05)
    return fade(x * 0.5, 0.0005, 0.04)


def sfx_thud(p):
    t = tt(0.35)
    x = np.sin(2 * np.pi * 65 * t) * np.exp(-t / 0.07) + 0.3 * filt(noise(len(t)), "lowpass", 600) * np.exp(-t / 0.03)
    return fade(x * (0.35 if p.get("soft") else 0.55), 0.001, 0.05)


def sfx_drumroll(p):
    # soft snare roll that swells, ending on a tiny cymbal-less hit
    d = fr(p.get("dur", 40))
    n = int(d * SR)
    out = np.zeros(n)
    hits = np.arange(0, d - 0.05, 1 / 22)
    for h in hits:
        i = int(h * SR)
        L = int(0.06 * SR)
        tt_ = np.arange(L) / SR
        g = 0.3 + 0.7 * (h / d) ** 1.5
        out[i:i + L] += filt(noise(L), "bandpass", [900, 5000]) * np.exp(-tt_ / 0.018) * g * rng.uniform(0.8, 1.0)
    return fade(out * 0.12, 0.01, 0.05)


def sfx_take(p):
    # slide-whistle up: the cartoon "what?!"
    t = tt(0.42)
    f = 700 * 2 ** (1.3 * np.clip(t / 0.3, 0, 1))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - np.exp(-t / 0.02)) * np.exp(-np.clip(t - 0.3, 0, None) / 0.05)
    x += 0.05 * filt(noise(len(t)), "bandpass", [1000, 4000])
    return fade(x * 0.16, 0.002, 0.04)


def sfx_slidedown(p):
    t = tt(0.55)
    f = 1500 * 2 ** (-1.6 * np.clip(t / 0.5, 0, 1))
    vib = 1 + 0.02 * np.sin(2 * np.pi * 7 * t)
    x = np.sin(2 * np.pi * np.cumsum(f * vib) / SR) * (1 - np.exp(-t / 0.02))
    return fade(x * 0.13, 0.002, 0.06)


def sfx_whirl(p):
    # dizzy spin: a wobbling whoosh
    d = fr(p.get("dur", 24))
    t = tt(d)
    x = filt(noise(len(t)), "bandpass", [600, 2600]) * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * t)) * np.sin(np.pi * t / d)
    return fade(x * 0.08, 0.01, 0.03)


def sfx_tok(p):
    return woodtok(380 * p.get("pitch", 1.0), 0.32)


def sfx_roll(p):
    # oranges rolling off the blanket: a low, bumpy rumble
    d = fr(p.get("dur", 20))
    t = tt(d)
    x = filt(noise(len(t)), "lowpass", 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t) ** 2) * np.sin(np.pi * t / d)
    return fade(x * 0.25, 0.01, 0.05)


def sfx_bonk(p):
    # hollow wicker "bonk" on the head + a little spring wobble
    t = tt(0.6)
    x = np.sin(2 * np.pi * 240 * t) * np.exp(-t / 0.06) + 0.6 * np.sin(2 * np.pi * 410 * t) * np.exp(-t / 0.035)
    x += 0.3 * filt(noise(len(t)), "bandpass", [300, 1500]) * np.exp(-t / 0.02)
    f = 300 * (1 + 0.25 * np.sin(2 * np.pi * 11 * t) * np.exp(-t / 0.25))
    x += 0.35 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.2) * (t > 0.05)
    return fade(x * 0.32, 0.001, 0.06)


def sfx_stretch(p):
    # rubbery arm stretch: a rising squeak with vibrato
    t = tt(0.32)
    pitch = p.get("pitch", 1.0)
    f = 380 * pitch * 2 ** (0.9 * t / 0.32) * (1 + 0.04 * np.sin(2 * np.pi * 18 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.32) ** 1.5
    x += 0.3 * np.sin(2 * np.pi * np.cumsum(2 * f) / SR) * np.sin(np.pi * t / 0.32) ** 2
    return fade(filt(x, "lowpass", 2500) * 0.07, 0.005, 0.03)


def sfx_plop(p):
    t = tt(0.22)
    pitch = p.get("pitch", 1.0)
    f = 520 * pitch * (1 - 0.45 * np.clip(t / 0.08, 0, 1))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.05) + 0.3 * filt(noise(len(t)), "lowpass", 900) * np.exp(-t / 0.02)
    return fade(x * 0.22, 0.001, 0.03)


def sfx_hmm(p):
    # a soft thinking hum (closed-mouth "mmm"), very quiet, under the question pause
    d = fr(p.get("dur", 26))
    t = tt(d)
    f = 196 * (1 + 0.03 * np.sin(2 * np.pi * 0.8 * t)) * (1 + 0.06 * t / d)
    x = sum((0.6 ** k) * np.sin(2 * np.pi * np.cumsum(f * k) / SR) for k in range(1, 5))
    x = filt(x, "lowpass", 900) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 0.8
    return fade(x * 0.035, 0.05, 0.1)


def sfx_squeak(p):
    # straining lift doors: a wobbling rubbery squeak
    d = fr(p.get("dur", 30))
    t = tt(d)
    f = 900 * (1 + 0.15 * np.sin(2 * np.pi * 5 * t)) * (1 + 0.05 * np.sin(2 * np.pi * 23 * t))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.4 + 0.6 * np.sin(2 * np.pi * 3 * t) ** 2) * np.sin(np.pi * t / d)
    return fade(filt(x, "lowpass", 3000) * 0.05, 0.02, 0.05)


def sfx_squish(p):
    t = tt(0.3)
    f = 260 * (1 - 0.4 * np.clip(t / 0.25, 0, 1))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12) + 0.4 * filt(noise(len(t)), "lowpass", 1200) * np.exp(-t / 0.06)
    return fade(x * 0.22, 0.003, 0.04)


def sfx_clunk(p):
    t = tt(0.3)
    x = np.sin(2 * np.pi * 110 * t) * np.exp(-t / 0.05) + 0.5 * np.sin(2 * np.pi * 330 * t) * np.exp(-t / 0.02)
    x += 0.4 * filt(noise(len(t)), "bandpass", [400, 2500]) * np.exp(-t / 0.012)
    return fade(x * (0.22 if p.get("soft") else 0.36), 0.0005, 0.04)


def sfx_twang(p):
    # the caught antenna springs free
    t = tt(0.7)
    f = 330 * (1 + 0.5 * np.exp(-t / 0.05)) * (1 + 0.06 * np.sin(2 * np.pi * 9 * t) * np.exp(-t / 0.3))
    x = sum((0.55 ** k) * np.sin(2 * np.pi * np.cumsum(f * k) / SR) for k in range(1, 5)) * np.exp(-t / 0.22)
    return fade(x * 0.2, 0.001, 0.06)


def sfx_ding(p):
    # lift chime, tuned to A-flat major: lift 1 = A-flat, lift 2 = C, lift 3 = E-flat (rising)
    m = [80, 84, 87][min(2, p.get("step", 0))]
    x = bell(m, 1.6, 0.8)
    hi = bell(m + 12, 0.7, 0.2)
    x[: len(hi)] += hi
    return x * 0.3


def sfx_clockjump(p):
    # the big hand springs forward five minutes: a hollow clock "tock" with a short metal ring
    t = tt(0.5)
    x = np.zeros(len(t))
    w = woodtok(620, 0.6)
    x[: len(w)] += w
    x = x + 0.25 * np.sin(2 * np.pi * 1760 * t) * np.exp(-t / 0.12) * (1 + 0.3 * np.sin(2 * np.pi * 9 * t))
    return fade(x * 0.55, 0.0005, 0.05)


def sfx_snore(p):
    # a soft cartoon snore: breathy in-breath with a low rattle, then a little whistle out
    d = fr(p.get("dur", 30))
    t = tt(d)
    half = d * 0.6
    inb = filt(noise(len(t)), "bandpass", [150, 700]) * (0.5 + 0.5 * np.sin(2 * np.pi * 32 * t) ** 2) * np.sin(np.pi * np.clip(t / half, 0, 1))
    outb = np.sin(2 * np.pi * np.cumsum(900 - 300 * np.clip((t - half) / (d - half), 0, 1)) / SR) * (t > half) * np.sin(np.pi * np.clip((t - half) / (d - half), 0, 1))
    return fade((inb * 0.12 + outb * 0.04), 0.01, 0.04)


def sfx_yawn(p):
    d = fr(p.get("dur", 20))
    t = tt(d)
    f = 260 + 120 * np.sin(np.pi * t / d)
    x = sum((0.5 ** k) * np.sin(2 * np.pi * np.cumsum(f * k) / SR) for k in range(1, 4)) * np.sin(np.pi * t / d) ** 1.2
    x += 0.15 * filt(noise(len(t)), "bandpass", [300, 1500]) * np.sin(np.pi * t / d)
    return fade(filt(x, "lowpass", 1800) * 0.06, 0.02, 0.05)


def sfx_flop(p):
    t = tt(0.4)
    x = filt(noise(len(t)), "lowpass", 500) * np.exp(-t / 0.08) + 0.4 * np.sin(2 * np.pi * 80 * t) * np.exp(-t / 0.06)
    return fade(x * 0.3, 0.002, 0.05)


def sfx_whistle(p):
    # little train whistle: two soft steam tones with breath noise, rising then holding
    t = tt(0.9)
    env = np.minimum(1, t / 0.05) * np.exp(-np.clip(t - 0.6, 0, None) / 0.12)
    x = np.zeros(len(t))
    for fr0 in (740, 932):
        f = fr0 * (1 + 0.03 * np.minimum(1, t / 0.15))
        x += np.sin(2 * np.pi * np.cumsum(f) / SR)
    x += 0.35 * filt(noise(len(t)), "bandpass", [600, 2400])
    return fade(x * env * 0.06, 0.005, 0.06)


def sfx_cork(p):
    t = tt(0.35)
    f = 900 * (1 - 0.6 * np.clip(t / 0.05, 0, 1))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.04) + 0.6 * filt(noise(len(t)), "highpass", 2000) * np.exp(-t / 0.008)
    return fade(x * 0.32, 0.0005, 0.04)


def sfx_chug(p):
    # steam puffs speeding up as the train leaves, with a soft clickety-clack
    d = fr(p.get("dur", 50))
    n = int(d * SR)
    out = np.zeros(n)
    t0, gap = 0.0, 0.32
    k = 0
    while t0 < d - 0.1:
        i = int(t0 * SR); L = int(0.16 * SR)
        tt_ = np.arange(L) / SR
        L2 = min(L, n - i)
        out[i:i + L2] += (filt(noise(L), "bandpass", [300, 2000]) * np.exp(-tt_ / 0.05))[:L2] * (0.6 if k % 2 else 1.0)
        if k % 2 == 0 and i + int(0.05 * SR) < n:
            c = woodtok(1200, 0.2); j = i + int(0.05 * SR); out[j:j + len(c)] += c[: n - j]
        t0 += gap; gap = max(0.16, gap * 0.9); k += 1
    return fade(out * 0.12, 0.01, 0.08)


def sfx_hop(p):
    # a light spring hop: quick upward chirp + soft paper landing
    t = tt(0.22)
    pitch = p.get("pitch", 1.0)
    f = 420 * pitch * (1 + 0.8 * np.clip(t / 0.08, 0, 1))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.07)
    x += 0.3 * filt(noise(len(t)), "bandpass", [800, 3000]) * np.exp(-np.clip(t - 0.12, 0, None) / 0.02) * (t > 0.12)
    return fade(x * 0.14, 0.002, 0.03)


def sfx_puff(p):
    t = tt(0.5)
    x = filt(noise(len(t)), "bandpass", [300, 1400]) * np.sin(np.pi * np.clip(t / 0.45, 0, 1)) ** 1.5
    return fade(x * 0.12, 0.01, 0.05)


def sfx_zoom(p):
    # speed lap: a whoosh that rises and loops round four times
    d = fr(p.get("dur", 96))
    t = tt(d)
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * (4 / d) * t - np.pi / 2)
    x = filt(noise(len(t)), "bandpass", [700, 4000]) * (0.3 + 0.7 * lfo)
    x += 0.25 * np.sin(2 * np.pi * np.cumsum(500 + 500 * lfo) / SR)
    return fade(x * 0.07, 0.03, 0.08)


def sfx_beat(p):
    # the firefly lands on the next numbered pad: a soft, high wooden "tik"
    return woodtok(1250 * p.get("pitch", 1.0), 0.16)


def _tom(t, f0, bend, tau, v):
    f = f0 * (1 + bend * np.exp(-t / 0.03))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / tau) * v


def sfx_bigdrum(p):
    # Big Frog's drum: a round low tom (pitch drops onto ~95 Hz) + skin slap + stick click
    t = tt(0.6)
    x = _tom(t, 95, 0.6, 0.18, 1.0) + 0.35 * filt(noise(len(t)), "bandpass", [150, 1200]) * np.exp(-t / 0.02)
    x += 0.25 * filt(noise(len(t)), "highpass", 3000) * np.exp(-t / 0.003)
    return fade(x * 0.45, 0.0005, 0.05)


def sfx_smalldrum(p):
    # Little Frog's drum: a bright little bongo (~330 Hz) + slap
    t = tt(0.35)
    x = _tom(t, 330, 0.25, 0.07, 1.0) + 0.45 * filt(noise(len(t)), "bandpass", [800, 5000]) * np.exp(-t / 0.008)
    return fade(x * 0.31, 0.0005, 0.04)


def sfx_boom(p):
    # both drums at once + a deep thump + a soft cymbal wash: the big boom
    t = tt(1.4)
    x = np.zeros(len(t))
    b = sfx_bigdrum({}); x[: len(b)] += b * 1.2
    s = sfx_smalldrum({}); x[: len(s)] += s
    x += np.sin(2 * np.pi * 55 * t) * np.exp(-t / 0.25) * 0.32
    x += filt(noise(len(t)), "highpass", 5000) * np.exp(-t / 0.5) * 0.12
    return fade(x * 0.85, 0.0005, 0.1)


def _bubble(f0, d=0.05, v=1.0):
    t = tt(d)
    f = f0 * (1 + 1.2 * np.clip(t / d, 0, 1))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (d * 0.5)) * v


def sfx_splash(p):
    # water splash: a burst of broadband noise with droplets
    t = tt(0.8)
    x = filt(noise(len(t)), "bandpass", [500, 6000]) * np.minimum(1, t / 0.01) * np.exp(-t / 0.16)
    for _ in range(9):
        i = int(rng.uniform(0.03, 0.5) * SR)
        bb = _bubble(rng.uniform(700, 1600), 0.04, rng.uniform(0.3, 0.6))
        x[i:i + len(bb)] += bb[: len(x) - i]
    return fade(x * (0.11 if p.get("small") else 0.24), 0.001, 0.08)


def sfx_gurgle(p):
    # the stage sinks: a stream of bubbles over a low watery rumble
    d = fr(p.get("dur", 30)) + 0.3
    t = tt(d)
    x = filt(noise(len(t)), "lowpass", 400) * 0.5 * np.sin(np.pi * np.clip(t / d, 0, 1))
    tb = 0.0
    while tb < d - 0.1:
        i = int(tb * SR)
        bb = _bubble(rng.uniform(250, 650), rng.uniform(0.03, 0.07), rng.uniform(0.5, 1.0))
        x[i:i + len(bb)] += bb[: len(x) - i]
        tb += rng.uniform(0.025, 0.07)
    return fade(x * 0.22, 0.01, 0.08)


def sfx_shutter(p):
    # box-camera shutter: two quick mechanical clicks + a short bright flash "fizz"
    t = tt(0.45)
    x = np.zeros(len(t))
    for d0, g in ((0.0, 1.0), (0.045, 0.7)):
        i = int(d0 * SR)
        c = filt(noise(int(0.02 * SR)), "bandpass", [1500, 7000]) * np.exp(-np.arange(int(0.02 * SR)) / SR / 0.003)
        x[i:i + len(c)] += c * g
    fz = filt(noise(len(t)), "highpass", 4000) * np.exp(-t / 0.12) * 0.25
    x += fz + 0.15 * np.sin(2 * np.pi * np.cumsum(2400 + 1600 * np.exp(-t / 0.05)) / SR) * np.exp(-t / 0.08)
    return fade(x * 0.32, 0.0005, 0.04)


def sfx_zip(p):
    # a row of photos zips onto the board: a quick rising swish with five tiny paper taps
    t = tt(0.4)
    pitch = p.get("pitch", 1.0)
    x = filt(noise(len(t)), "bandpass", [900 * pitch, 4200 * pitch]) * np.sin(np.pi * np.clip(t / 0.3, 0, 1)) ** 2 * 0.5
    for k in range(5):
        i = int((0.04 + k * 0.066) * SR)
        c = filt(noise(int(0.03 * SR)), "bandpass", [600, 3000]) * np.exp(-np.arange(int(0.03 * SR)) / SR / 0.006)
        x[i:i + len(c)] += c * 0.8
    return fade(x * 0.18, 0.002, 0.04)


def sfx_confetti(p):
    # a shower of paper confetti: dense soft crinkle grains that thin out, plus a little party-popper burst
    d = fr(p.get("dur", 60)) + 0.2
    t = tt(d)
    x = np.zeros(len(t))
    n = int(d * 160)
    for k in range(n):
        i = int(rng.uniform(0, 1) ** 1.6 * (len(t) - 600))
        g = filt(noise(500), "bandpass", [2000, 9000]) * np.exp(-np.arange(500) / SR / 0.002)
        x[i:i + 500] += g * rng.uniform(0.2, 0.7)
    x += filt(noise(len(t)), "bandpass", [600, 5000]) * np.exp(-t / 0.05) * 0.8
    return fade(x * 0.12, 0.002, 0.1)


def sfx_clink(p):
    # a small metal ring / lantern clink: two inharmonic partials, very short
    t = tt(0.25)
    f0 = 1900 * p.get("pitch", 1.0)
    x = np.sin(2 * np.pi * f0 * t) * np.exp(-t / 0.05) + 0.6 * np.sin(2 * np.pi * f0 * 2.76 * t) * np.exp(-t / 0.025)
    x += 0.2 * filt(noise(len(t)), "highpass", 4000) * np.exp(-t / 0.004)
    return fade(x * 0.06, 0.0005, 0.03)


def sfx_flutter(p):
    # little bat wings: fast amplitude-modulated soft paper noise
    d = fr(p.get("dur", 20)) + 0.1
    t = tt(d)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * 14 * t)
    x = filt(noise(len(t)), "bandpass", [500, 2600]) * am ** 2 * np.sin(np.pi * np.clip(t / d, 0, 1))
    return fade(x * 0.09, 0.01, 0.04)


def sfx_uphill(p):
    # a toy engine labouring uphill: slow, steady steam puffs (one per 0.5 s) with a soft clickety-clack
    d = fr(p.get("dur", 300))
    n = int(d * SR)
    out = np.zeros(n)
    t0, k = 0.05, 0
    while t0 < d - 0.2:
        i = int(t0 * SR); L = int(0.22 * SR)
        tt_ = np.arange(L) / SR
        L2 = min(L, n - i)
        out[i:i + L2] += (filt(noise(L), "bandpass", [250, 1600]) * np.exp(-tt_ / 0.07))[:L2] * (0.7 if k % 2 else 1.0)
        if k % 2 == 0 and i + int(0.08 * SR) < n:
            c = woodtok(1000, 0.15); j = i + int(0.08 * SR); out[j:j + len(c)] += c[: n - j]
        t0 += 0.5; k += 1
    return fade(out * 0.08, 0.05, 0.2)


def sfx_horn(p):
    # a party blower: a buzzy rising toot with a paper rattle
    t = tt(0.7)
    f = 520 * (1 + 0.25 * np.clip(t / 0.15, 0, 1))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sign(np.sin(ph)) * 0.35 + np.sin(ph) * 0.4 + 0.2 * np.sin(2 * ph)
    x = filt(x, "lowpass", 2600) * np.minimum(1, t / 0.03) * np.exp(-np.clip(t - 0.45, 0, None) / 0.08)
    x += 0.15 * filt(noise(len(t)), "bandpass", [1500, 5000]) * np.exp(-t / 0.2)
    return fade(x * 0.09, 0.003, 0.06)


def sfx_jingle(p):
    # small handbells: n bright inharmonic bell strikes scattered over ~0.25 s (all sixty for "big")
    n = int(p.get("n", 5)); big = p.get("big", False)
    d = 1.6 if big else 0.9
    t = tt(d)
    x = np.zeros(len(t))
    pitch = p.get("pitch", 1.0)
    for k in range(n):
        f0 = rng.choice([1568, 1760, 1976, 2093, 2349]) * pitch * rng.uniform(0.99, 1.01)
        i = int(rng.uniform(0, 0.5 if big else 0.22) * SR)
        L = len(t) - i
        tt_ = np.arange(L) / SR
        b = (np.sin(2 * np.pi * f0 * tt_) * np.exp(-tt_ / 0.35) + 0.5 * np.sin(2 * np.pi * f0 * 2.76 * tt_) * np.exp(-tt_ / 0.12)
             + 0.25 * np.sin(2 * np.pi * f0 * 5.4 * tt_) * np.exp(-tt_ / 0.05))
        x[i:] += b * rng.uniform(0.5, 1.0)
    g = (0.035 if p.get("soft") else 0.06) / np.sqrt(max(1, n) / 4)
    return fade(x * g, 0.0005, 0.12)


def sfx_snap(p):
    # a crab's pincers clacking shut: two quick woody clicks, the second a little lower
    t = tt(0.16)
    x = np.zeros(len(t))
    for d, f0, v in ((0.0, 2600, 1.0), (0.045, 1900, 0.7)):
        i = int(d * SR); L = len(t) - i; tt_ = np.arange(L) / SR
        x[i:] += (np.sin(2 * np.pi * f0 * p.get("pitch", 1.0) * tt_) * np.exp(-tt_ / 0.012) + 0.5 * filt(noise(L), "bandpass", [1500, 6000]) * np.exp(-tt_ / 0.004)) * v
    return fade(x * 0.16, 0.0005, 0.02)


def sfx_surf(p):
    # the sea's rumble: low filtered noise that swells with every bar and grows towards the crash
    d = fr(p.get("dur", 600))
    t = tt(d)
    x = filt(noise(len(t)), "lowpass", 520, 3) + 0.25 * filt(noise(len(t)), "bandpass", [900, 2600])
    swell = 0.6 + 0.4 * np.sin(2 * np.pi * t / 2.4 - 1.2) ** 2
    grow = 0.35 + 0.65 * np.clip(t / d, 0, 1) ** 1.6
    return fade(x * swell * grow * 0.05, 0.5, 0.3)


def sfx_scuttle(p):
    # lots of tiny crab feet: a quick patter of light clicks
    d = fr(p.get("dur", 18)) + 0.05
    x = np.zeros(int(d * SR))
    for h in np.arange(0, d - 0.04, 0.028):
        L = int(0.02 * SR); tt_ = np.arange(L) / SR
        i = int((h + rng.uniform(0, 0.008)) * SR)
        x[i:i + L] += np.sin(2 * np.pi * rng.uniform(2200, 3600) * tt_) * np.exp(-tt_ / 0.004) * rng.uniform(0.5, 1.0)
    return fade(filt(x, "lowpass", 2500) * 0.035 if p.get("soft") else x * 0.07, 0.002, 0.03)


def sfx_buzz(p):
    # a friendly "bzzt" for a leftover crab: soft square-ish tones, slightly falling, low-passed
    d = 0.22 if p.get("short") else 0.36
    t = tt(d)
    f = 170 * (1 - 0.08 * t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.tanh(3 * np.sin(ph)) + 0.5 * np.tanh(3 * np.sin(1.5 * ph))
    return fade(filt(x, "lowpass", 1400) * 0.07, 0.01, 0.05)


def sfx_crash(p):
    # the big wave crashing: a broad noise burst whose brightness sweeps down, a deep thump and a long hiss of foam
    t = tt(2.2)
    x = filt(noise(len(t)), "lowpass", 5000) * np.minimum(1, t / 0.02) * np.exp(-t / 0.5)
    x += filt(noise(len(t)), "lowpass", 900) * np.minimum(1, t / 0.05) * np.exp(-t / 0.9) * 1.2
    x += filt(noise(len(t)), "highpass", 3000) * np.exp(-t / 1.2) * 0.25
    x += np.sin(2 * np.pi * 48 * t) * np.exp(-t / 0.25) * 0.8
    return fade(x * 0.22, 0.002, 0.3)


def sfx_river(p):
    # the river babbling: soft band-passed noise with a slow random swell and sparse tiny water blips
    d = fr(p.get("dur", 800))
    t = tt(d)
    x = filt(noise(len(t)), "bandpass", [300, 2400]) * 0.7 + 0.3 * filt(noise(len(t)), "lowpass", 260)
    sw = np.interp(t, np.arange(0, d + 1.2, 0.6), rng.uniform(0.6, 1.0, len(np.arange(0, d + 1.2, 0.6))))
    x *= filt(sw, "lowpass", 2)
    tb = 0.2
    while tb < d - 0.2:
        i = int(tb * SR)
        bb = _bubble(rng.uniform(900, 2200), rng.uniform(0.02, 0.04), rng.uniform(0.2, 0.5))
        x[i:i + len(bb)] += bb[: len(x) - i] * 0.6
        tb += rng.uniform(0.15, 0.5)
    return fade(x * 0.03, 0.4, 0.4)


def sfx_chomp(p):
    # the croc's jaws snapping shut: a hard double woody clack of the two jaws + a low thud ("big" = deeper and louder)
    big = p.get("big", False)
    t = tt(0.5)
    x = np.zeros(len(t))
    for d0, f0, v in ((0.0, 900, 1.0), (0.018, 640, 0.8)):
        i = int(d0 * SR); L = len(t) - i; tt_ = np.arange(L) / SR
        x[i:] += (np.sin(2 * np.pi * f0 * tt_) * np.exp(-tt_ / 0.02) + 0.6 * filt(noise(L), "bandpass", [700, 5000]) * np.exp(-tt_ / 0.006)) * v
    x += np.sin(2 * np.pi * (70 if big else 110) * t) * np.exp(-t / (0.12 if big else 0.07)) * (1.0 if big else 0.6)
    return fade(x * (0.3 if big else 0.2), 0.0005, 0.05)


def sfx_clack(p):
    # one stone set down on another: a short stony "tock" (two inharmonic partials + grit)
    t = tt(0.14)
    f0 = 1450 * p.get("pitch", 1.0)
    x = np.sin(2 * np.pi * f0 * t) * np.exp(-t / 0.016) + 0.5 * np.sin(2 * np.pi * f0 * 2.43 * t) * np.exp(-t / 0.008)
    x += 0.5 * filt(noise(len(t)), "bandpass", [1200, 6000]) * np.exp(-t / 0.004)
    return fade(x * 0.09, 0.0005, 0.02)


def sfx_patter(p):
    # three frogs hopping across stones: a run of soft wet "plip" taps (one every ~0.12 s)
    d = fr(p.get("dur", 60)) + 0.1
    x = np.zeros(int(d * SR))
    for h in np.arange(0, d - 0.1, 0.117):
        i = int((h + rng.uniform(0, 0.01)) * SR)
        bb = _bubble(rng.uniform(500, 900), 0.035, rng.uniform(0.5, 1.0))
        L = int(0.015 * SR); tk = filt(noise(L), "bandpass", [800, 3000]) * np.exp(-np.arange(L) / SR / 0.003) * 0.6
        x[i:i + len(bb)] += bb[: len(x) - i]
        x[i:i + L] += tk[: len(x) - i]
    return fade(x * 0.06, 0.005, 0.05)


def sfx_crunch(p):
    # teeth on stone: a dense burst of gritty crackle grains over a low thump, then a tiny "tink" of a chipped tooth
    t = tt(0.6)
    x = np.zeros(len(t))
    for k in range(70):
        i = int(rng.uniform(0, 0.22) ** 1.3 * SR)
        L = int(0.006 * SR)
        x[i:i + L] += filt(noise(L), "bandpass", [900, 7000]) * np.exp(-np.arange(L) / SR / 0.0015) * rng.uniform(0.4, 1.0)
    x += np.sin(2 * np.pi * 85 * t) * np.exp(-t / 0.06) * 0.5
    i = int(0.16 * SR); L = len(t) - i; tt_ = np.arange(L) / SR
    x[i:] += np.sin(2 * np.pi * 3400 * tt_) * np.exp(-tt_ / 0.05) * 0.25
    return fade(x * 0.24, 0.0005, 0.05)


def sfx_bubbles(p):
    # blub-blub: five low, slow bubbles as the croc sinks
    t = tt(1.1)
    x = np.zeros(len(t))
    for k in range(5):
        i = int((0.04 + 0.17 * k + rng.uniform(0, 0.03)) * SR)
        bb = _bubble(rng.uniform(220, 380), rng.uniform(0.07, 0.1), rng.uniform(0.7, 1.0))
        x[i:i + len(bb)] += bb[: len(x) - i]
    return fade(filt(x, "lowpass", 1800) * 0.2, 0.002, 0.05)


SFX = {"rise": sfx_rise, "pop": sfx_pop, "swing": sfx_swing, "score": sfx_score, "glint": sfx_glint, "tick": sfx_tick,
       "light": sfx_light, "slide": sfx_slide, "hinge": sfx_hinge, "flap": sfx_flap, "chime": sfx_chime, "click": sfx_click,
       "whoosh": sfx_whoosh, "sparkle": sfx_sparkle, "page": sfx_page, "boing": sfx_boing, "saw": sfx_saw,
       "crack": sfx_crack, "thud": sfx_thud, "drumroll": sfx_drumroll, "take": sfx_take, "slidedown": sfx_slidedown,
       "whirl": sfx_whirl, "tok": sfx_tok, "roll": sfx_roll, "bonk": sfx_bonk, "stretch": sfx_stretch, "plop": sfx_plop,
       "hmm": sfx_hmm, "squeak": sfx_squeak, "squish": sfx_squish, "clunk": sfx_clunk, "twang": sfx_twang,
       "ding": sfx_ding, "clockjump": sfx_clockjump, "snore": sfx_snore, "yawn": sfx_yawn, "flop": sfx_flop,
       "whistle": sfx_whistle, "cork": sfx_cork, "chug": sfx_chug, "hop": sfx_hop, "puff": sfx_puff, "zoom": sfx_zoom,
       "beat": sfx_beat, "bigdrum": sfx_bigdrum, "smalldrum": sfx_smalldrum, "boom": sfx_boom, "splash": sfx_splash,
       "gurgle": sfx_gurgle, "shutter": sfx_shutter, "zip": sfx_zip, "confetti": sfx_confetti,
       "clink": sfx_clink, "flutter": sfx_flutter, "uphill": sfx_uphill,
       "horn": sfx_horn, "jingle": sfx_jingle, "snap": sfx_snap, "surf": sfx_surf,
       "scuttle": sfx_scuttle, "buzz": sfx_buzz, "crash": sfx_crash, "river": sfx_river, "chomp": sfx_chomp,
       "clack": sfx_clack, "patter": sfx_patter, "crunch": sfx_crunch, "bubbles": sfx_bubbles}


# ----------------------------------------------------------------------------- music (through-composed, no loop)
# 100 bpm, 4/4 (2.4 s per bar = 72 frames), E minor turning to G major (new for this episode); one new figure per bar.
# Bar downbeats fall on the cut grid (frame 0, 72, 144 …); the dealing rounds land on beats (frames 180 … 252), so the
# counting figure climbs one step per round; the music stops for the crunch (QUIET) and the CTA resolution chord
# sounds on bar CTA_BAR (26.4 s), before "Play".
BEAT = 0.6
BAR0 = 0.0
CTA_BAR = 11
QUIET = (22.15, 23.15)  # the jaws snap (22.27 s) … "Crunch! Ouch…": only the chomp, the crunch and the voice
BARS = [  # (bass, melody) — a new figure every bar
    (40, [76, 75, 76, 71]),              # Em  escape the croc! (sneaky E–D#–E–B)
    (36, [72, 76, 79, 76, 74, 72, 74, 76]),  # C   build a path home with fifteen stones (bouncy)
    (43, [67, 69, 71, 74]),              # G   share them fairly between three frogs … one, two (one step per round)
    (38, [76, 78, 79, 0]),               # D   three, four, five! (lands on G)
    (36, [76, 79, 84, 79]),              # C   three equal shares: five each (bell-like)
    (45, [81, 76, 72, 76, 81, 84, 81, 76]),  # Am  each share is one third. one third of fifteen is five
    (38, [74, 78, 81, 78]),              # D   the frogs throw their stones (plop, plop…)
    (43, [79, 83, 86, 91]),              # G   three rows of five: three times five is fifteen (rises)
    (38, [74, 0, 78, 0, 81, 0, 86, 0]),  # D   jump! jump! jump! home! (staccato hops)
    (47, [83]),                          # B   the lunge (one held note), then QUIET for the crunch
    (43, [83, 86, 91, 86, 83, 86, 91, 95]),  # G   stones are not snacks, croc! (bright)
    (43, [67, 71, 74, 79, 83]),          # G   CTA resolution
    (43, []),
]


def pluck(m, d=0.6, v=0.5):
    """soft plucked bar (marimba-ish): decaying harmonics with a woody 4th partial, low-passed"""
    f = mtof(m)
    t = tt(d)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.28) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t / 0.05)
    x += 0.2 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.12)
    x *= np.minimum(1, t / 0.002)
    return fade(filt(x, "lowpass", 3800) * v * 0.33, 0.001, 0.08)


def build_music():
    m = Bus()
    bar_len = 4 * BEAT
    quiet = lambda t: QUIET[0] <= t <= QUIET[1]
    for bar, (bass, mel) in enumerate(BARS):
        t0 = BAR0 + bar * bar_len
        if t0 >= 30:
            break
        if not quiet(t0):
            m.add(felt_piano(bass, 2.4, 0.5), t0 + 0.02, 1.0, -0.15)
        if not quiet(t0 + 2 * BEAT):
            m.add(felt_piano(bass + 7, 1.1, 0.25), t0 + 2 * BEAT + 0.02, 1.0, -0.1)
        if bar == CTA_BAR:
            for k, n in enumerate(mel):
                m.add(felt_piano(n, 2.6, 0.3), t0 + k * 0.06, 1.0, 0.1 * (k - 2))
            continue
        if not mel:
            continue
        step = 4 * BEAT / len(mel)
        for k, n in enumerate(mel):
            t = t0 + k * step + rng.uniform(-0.008, 0.008)
            if quiet(t) or n == 0:
                continue
            m.add(pluck(n, 0.6, 0.55 + 0.1 * (k == 0)), t, 1.0, 0.25 if k % 2 else -0.05)
    # soft "boop" pulse on the beat (beat-synced feel), off during the taps and under the CTA
    for i in range(int(30 / BEAT)):
        t = i * BEAT
        if quiet(t) or t > 26.4:
            continue
        L = int(0.12 * SR)
        tt_ = np.arange(L) / SR
        m.add(np.sin(2 * np.pi * 90 * tt_) * np.exp(-tt_ / 0.05) * 0.12, t, 1.0, 0.0)
    return m.b


# ----------------------------------------------------------------------------- narration
def load_vo(cid):
    sr, x = wavfile.read(os.path.join(HERE, "narration", f"{cid}.wav"))
    x = x.astype(np.float64) / 32768.0
    g = np.gcd(SR, sr)
    x = resample_poly(x, SR // g, sr // g)
    x = filt(x, "highpass", 80)
    v = x[np.abs(x) > 0.02 * np.abs(x).max()]
    x *= 10 ** (-17 / 20) / np.sqrt(np.mean(v ** 2))
    pk = np.abs(x).max()
    if pk > 10 ** (-2 / 20):
        x *= 10 ** (-2 / 20) / pk
    return x


def main():
    os.makedirs(os.path.join(ROOT, "build", "stems"), exist_ok=True)
    music = build_music()
    sfx = Bus()
    for name, f, p in TL["sfx"]:
        sfx.add(SFX[name](p), fr(f), 1.0, 0.0)
    vo = Bus()
    spans = []
    clipmap = TL.get("vo_clip", {})
    for cid, f in TL["vo"].items():
        x = load_vo(clipmap.get(cid, cid))
        vo.add(x, fr(f))
        spans.append({"id": cid, "start": round(fr(f), 3), "end": round(fr(f) + len(x) / SR, 3)})
    # duck music (-11 dB) and SFX (-5 dB) under narration, smooth 60 ms / 350 ms (deeper than earlier episodes: clearer words)
    env = np.abs(vo.b).max(axis=1)
    win = int(0.03 * SR)
    env = np.convolve(env, np.ones(win) / win, mode="same")
    active = (env > 0.01).astype(float)
    k_att, k_rel = int(0.06 * SR), int(0.35 * SR)
    act = np.convolve(active, np.ones(k_rel) / k_rel, mode="same")
    act = np.clip(np.convolve(act, np.ones(k_att) / k_att, mode="same") * 2.5, 0, 1)
    g_music = 1 - (1 - 10 ** (-11 / 20)) * act
    g_sfx = 1 - (1 - 10 ** (-5 / 20)) * act
    music_d = music * g_music[:, None] * 0.42
    sfx_d = sfx.b * g_sfx[:, None] * 0.6
    mix = music_d + sfx_d + vo.b
    mix = np.tanh(mix * 1.05) / 1.05
    mix *= 10 ** (-1 / 20) / np.abs(mix).max()
    nf = int(0.04 * SR)
    mix[-nf:] *= np.linspace(1, 0, nf)[:, None]
    wavfile.write(os.path.join(ROOT, "build", "mix.wav"), SR, mix.astype(np.float32))
    for name, b in (("music", music_d), ("sfx", sfx_d), ("vo", vo.b)):
        wavfile.write(os.path.join(ROOT, "build", "stems", f"{name}.wav"), SR, b.astype(np.float32))
    json.dump(spans, open(os.path.join(ROOT, "build", "vo_spans.json"), "w"), indent=2)
    print("samples", len(mix), "dur", len(mix) / SR)
    for s in spans:
        print(f"  {s['id']}: {s['start']:6.2f} -> {s['end']:6.2f}")


if __name__ == "__main__":
    main()
