# Sokrat — glazbena podloga za kratke videe. Sintetizirano u cijelosti ovdje (bez tuđih uzoraka) → nema licence.
#
# Pokreni (Python s numpy + soundfile, izvan repozitorija), pa pretvori u mp3:
#   python scripts/video-glazba.py /tmp/podloga.wav
#   ffmpeg -i /tmp/podloga.wav -ac 1 -codec:a libmp3lame -b:a 80k assets/video-glazba/podloga.mp3
# ZAŠTO tako tiho (RMS ≈ -30 dBFS): glas je ≈ -20, a iOS ne dopušta mijenjati glasnoću <audio> iz JS-a —
# omjer glas/glazba mora biti zapečen u datoteci. Petlja je bez šava (rep reverba vraćen na početak).
import numpy as np, soundfile as sf, sys
SR = 44100; BPM = 82; BEAT = 60 / BPM; BAR = 4 * BEAT
rng = np.random.default_rng(7)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
# Fmaj7 – Em7 – Dm7 – Cmaj7 (silazno, mirno), svaki 2 takta; 2 prolaza = 16 taktova
AK = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]
TAKTOVA = 16; L = TAKTOVA * BAR; N = int(L * SR); REP = int(3.0 * SR)
out = np.zeros(N + REP)
def dodaj(sig, t0):
    i = int(t0 * SR); j = min(len(out), i + len(sig)); out[i:j] += sig[: j - i]
def env(n, a, r, sustain=1.0):
    e = np.ones(n) * sustain; na = int(a * SR); nr = int(r * SR)
    e[:na] = np.linspace(0, sustain, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    for k in range(len(x)): s = (1 - a) * x[k] + a * s; y[k] = s
    return y
for b in range(TAKTOVA // 2):
    akord = AK[b % 4]; t0 = b * 2 * BAR; dur = 2 * BAR + 1.2; n = int(dur * SR); t = np.arange(n) / SR
    # PAD: dva malo raštimana trokuta po tonu, spori napad
    pad = np.zeros(n)
    for m in akord:
        for det in (-0.12, 0.12):
            f = hz(m) * 2 ** (det / 12); ph = (f * t) % 1
            pad += (2 * np.abs(2 * ph - 1) - 1) * 0.5
    pad = lp(pad, 900) * env(n, 0.9, 1.4) * 0.045
    dodaj(pad, t0)
    # BAS: korijen na 1 i 3
    for kor in range(4):
        tb = t0 + kor * 2 * BEAT; nb = int(1.6 * BEAT * SR); tt = np.arange(nb) / SR
        bas = np.sin(2 * np.pi * hz(akord[0] - 12) * tt) * np.exp(-tt * 1.6) * env(nb, 0.02, 0.2)
        dodaj(bas * 0.16, tb)
    # RHODES-arpeggio: osmine po tonovima akorda, oktavu više, s malo ljudskog odstupanja
    uzorak = [0, 2, 1, 3, 2, 1, 3, 2]
    for k in range(16):
        if k % 8 == 7 and b % 2: continue
        m = akord[uzorak[k % 8]] + 12; tn = t0 + k * BEAT / 2 + rng.normal(0, 0.008)
        nn = int(1.4 * SR); tt = np.arange(nn) / SR; f = hz(m)
        ton = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.4)
        ton *= 1 + 0.08 * np.sin(2 * np.pi * 5.2 * tt)
        dodaj(ton * env(nn, 0.004, 0.3) * (0.05 + rng.uniform(-0.012, 0.012)), tn)
    # mekani shaker na neparne osmine
    for k in range(1, 16, 2):
        ns = int(0.09 * SR); sh = lp(rng.normal(0, 1, ns), 6000) - lp(rng.normal(0, 1, ns), 1500)
        dodaj(sh * np.exp(-np.arange(ns) / SR * 45) * 0.018, t0 + k * BEAT / 2 + rng.normal(0, 0.006))
# REVERB: konvolucija s eksponencijalno gasnućim šumom
nr = int(1.8 * SR); ir = rng.normal(0, 1, nr) * np.exp(-np.arange(nr) / SR * 3.2); ir /= np.sqrt(np.sum(ir ** 2))
mokro = np.convolve(out, ir)[: len(out)]
mix = out + 0.35 * mokro
# petlja bez šava: rep preko kraja vrati na početak
petlja = mix[:N].copy(); petlja[:REP] += mix[N:N + REP]
# blagi zvučni „vinil" šum za toplinu
petlja += lp(rng.normal(0, 1, N), 3000) * 0.0025
# glasnoća: RMS ≈ -30 dBFS (glas je oko -20), vrh ispod -10
rms = np.sqrt(np.mean(petlja ** 2)); petlja *= 10 ** (-30 / 20) / rms
pk = np.max(np.abs(petlja)); print('vrh dBFS', round(20 * np.log10(pk), 1), 'trajanje', round(L, 1))
if pk > 10 ** (-10 / 20): petlja *= 10 ** (-10 / 20) / pk
sf.write(sys.argv[1], petlja.astype(np.float32), SR)
