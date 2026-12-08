#!/usr/bin/env python3
"""VIDEO — engleski glas za kratke videe, LOKALNO (Kokoro-82M, Apache-2.0).

Pokreni (Python s `kokoro` i `soundfile`, izvan repozitorija, npr. uv venv):
    node scripts/video-glas.js --izvoz=/tmp/tekstovi.json
    python scripts/video-glas-kokoro.py /tmp/tekstovi.json [--glas=af_heart]
    node scripts/video-glas.js --indeks

ZAŠTO: engleski predmeti (Hospitality Management) trebaju glas odmah, a Kokoro je otvoren
model s licencom koja dopušta komercijalnu upotrebu, radi bez mreže i bez troška po znaku.
Hrvatski ga NE koristi (Kokoro nema hrvatski) — ondje ide Azure/ElevenLabs/vlastiti glas.
Ime datoteke = SHA-1 teksta (isto kao `scripts/video-glas.js` i player), pa postojeći mp3
se preskače, a izmijenjena naracija dobiva novi.
"""
import json, os, subprocess, sys

import numpy as np
import soundfile as sf
from kokoro import KPipeline

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GLAS = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--glas=')), 'af_heart')
OUT = os.path.join(ROOT, 'assets', 'video-audio', 'kokoro-' + GLAS)


def main():
    tekstovi = [x for x in json.load(open(sys.argv[1])) if x.get('jezik') == 'en']
    os.makedirs(OUT, exist_ok=True)
    fali = [x for x in tekstovi if not os.path.exists(os.path.join(OUT, x['h'] + '.mp3'))]
    print(f'[kokoro] glas {GLAS} · EN tekstova {len(tekstovi)} · za sintezu {len(fali)}')
    if not fali:
        return
    pipe = KPipeline(lang_code=GLAS[0], repo_id='hexgrad/Kokoro-82M')   # a = US, b = UK engleski
    for x in fali:
        audio = np.concatenate([a for _, _, a in pipe(x['t'], voice=GLAS, speed=1.0)])
        wav = os.path.join(OUT, x['h'] + '.wav')
        sf.write(wav, audio, 24000)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', '64k',
                        wav[:-4] + '.mp3'], check=True)
        os.remove(wav)
        print('  ✓', x['h'], x['t'][:60])


if __name__ == '__main__':
    main()
