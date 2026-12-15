#!/usr/bin/env python3
# build-karta — karta za igru „Od Lovrana do Dubrovnika" (plan/IGRA.md §2 faza 1, t.1).
#
# ZAŠTO GENERATOR, A NE SLIKA S INTERNETA: tuđe pločice karte uživo ne smijemo (licence, tuđi
# poslužitelj u igri, CSP), a nacrtana karta „na oko" je bila odbijena (Leon 14.12.: „mapa mora
# imat detalja"). Zato se karta izvodi iz OTVORENIH podataka i rezultat se commita, kao og-cover:
#   • obala, glavne ceste, imena mjesta — OpenStreetMap preko Overpassa (ODbL → potpis na karti)
#   • reljef — AWS Terrain Tiles (terrarium), sjenčanje brda
#   • ruta — NAŠ podatak, `data/igra/ruta.json` (lon/lat točke, stanice, dionice težine)
#
# IZLAZ: `assets/igra/karta.json` (vektori u jedinicama karte + ruta s km) i `assets/igra/reljef.png`.
# Projekcija je jednostavna ekvidistantna s cos(sredina) — na ovom pojasu (≈3° širine) greška je
# ispod debljine crte, a klijent ne treba nijednu kartografsku biblioteku.
#
# Pokreni (Python s numpy + Pillow, mreža za prvo skidanje):
#   python3 scripts/build-karta.py            # koristi spremljene sirove podatke ako postoje
#   python3 scripts/build-karta.py --osvjezi  # ponovno skini OSM i reljef
# Sirovi podaci se spremaju u `_materials/igra-karta/cache/` (gitignored, desetci MB).
import json, math, os, sys, time, urllib.request, urllib.parse
import numpy as np
from PIL import Image

KORIJEN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(KORIJEN, '_materials', 'igra-karta', 'cache')
IZLAZ = os.path.join(KORIJEN, 'assets', 'igra')
RUTA = json.load(open(os.path.join(KORIJEN, 'data', 'igra', 'ruta.json'), encoding='utf-8'))
LON0, LON1, LAT0, LAT1 = RUTA['okvir']            # zapad, istok, jug, sjever
# MJERILO je stalno (350 jedinica na 4,65° dužine ≈ 1 jedinica po km), ne širina: `ZOOM_PRATI` u
# `js/igra.js` je u px po jedinici, pa bi širi okvir inače tiho odzumirao igru.
# Okvir ide do 13,45° (cijela Istra) i 45,8° (Gorski kotar): kamera na širokom ekranu centrira putnika i gleda PREKO
# zapadnog i sjevernog ruba — dok je rub bio na 13,95°/45,45°, Istra je ondje bila more, a sjever prazan.
W = 350.0 / 4.65 * (LON1 - LON0)                   # širina karte u jedinicama
K = math.cos(math.radians((LAT0 + LAT1) / 2))
H = W * (LAT1 - LAT0) / ((LON1 - LON0) * K)
OSVJEZI = '--osvjezi' in sys.argv
OVERPASS = 'https://overpass-api.de/api/interpreter'


def proj(lon, lat):
    return ((lon - LON0) / (LON1 - LON0) * W, (LAT1 - lat) / (LAT1 - LAT0) * H)


def overpass(ime, upit):
    put = os.path.join(CACHE, ime + '.json')
    if os.path.exists(put) and not OSVJEZI:
        return json.load(open(put))
    os.makedirs(CACHE, exist_ok=True)
    bbox = f'({LAT0},{LON0},{LAT1},{LON1})'
    tijelo = urllib.parse.urlencode({'data': upit.replace('BBOX', bbox)}).encode()
    for pokusaj in range(6):                       # javni Overpass zna biti pun → eksponencijalno čekanje
        try:
            req = urllib.request.Request(OVERPASS, tijelo, {'User-Agent': 'map-build-script/1.0'})
            podaci = urllib.request.urlopen(req, timeout=400).read()
            json.loads(podaci)
            open(put, 'wb').write(podaci)
            return json.loads(podaci)
        except Exception as e:  # noqa: BLE001 — svaka greška = pokušaj ponovno
            print(f'  Overpass {ime}: {e} → čekam {2 ** pokusaj * 10} s', file=sys.stderr)
            time.sleep(2 ** pokusaj * 10)
    sys.exit(f'Overpass {ime} nije odgovorio')


def dp(t, eps):
    """Douglas–Peucker bez rekurzije (obalna crta ima stotine tisuća točaka)."""
    if len(t) < 3:
        return t
    zadrzi = {0, len(t) - 1}
    stog = [(0, len(t) - 1)]
    while stog:
        a, b = stog.pop()
        (ax, ay), (bx, by) = t[a], t[b]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy) or 1e-12
        im, dm = -1, 0.0
        for j in range(a + 1, b):
            d = abs(dy * (t[j][0] - ax) - dx * (t[j][1] - ay)) / L
            if d > dm:
                im, dm = j, d
        if dm > eps:
            zadrzi.add(im)
            stog += [(a, im), (im, b)]
    return [t[i] for i in sorted(zadrzi)]


def _broj(v):
    """Najkraći zapis broja: `0.5` → `.5`, `-0.25` → `-.25`, `3.0` → `3`."""
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    if s in ('', '-0', '-'):
        return '0'
    return s.replace('0.', '.', 1) if s.startswith('0.') else s.replace('-0.', '-.', 1)


def put_svg(tocke, zatvori, q=0.01):
    """SVG put s RELATIVNIM pomacima (`m x y l dx dy…`): pomak je kraći od apsolutne koordinate.
    Točke se prvo poravnaju na mrežu `q` (jedinice karte), pa se pomaci računaju iz POravnatih
    vrijednosti → nema nakupljanja greške zaokruživanja duž dugog lanca. Na telefonu je 1 jedinica
    ≈ 7 px (ZOOM_PRATI u `js/igra.js`), pa q = 0,05 griješi najviše 0,2 px."""
    m = [(round(x / q), round(y / q)) for x, y in tocke]
    bez = [m[0]]
    for p in m[1:]:
        if p != bez[-1]:
            bez.append(p)
    m = bez
    if len(m) < 2:
        return ''
    dio = lambda v: _broj(v * q)
    spoj = lambda a, b: a + ('' if b.startswith('-') else ' ') + b
    izl = 'M' + spoj(dio(m[0][0]), dio(m[0][1])) + 'l'
    prvi = True
    for (ax, ay), (bx, by) in zip(m, m[1:]):
        par = spoj(dio(bx - ax), dio(by - ay))
        izl = izl + par if prvi or par.startswith('-') else izl + ' ' + par
        prvi = False
    return izl + ('z' if zatvori else '')


# ── 1) OBALA: OSM `natural=coastline` → zatvoreni poligoni kopna, odrezani okvirom ─────────────
def obala():
    ways = [e for e in overpass('obala', '[out:json][timeout:300];way["natural"="coastline"]BBOX;out geom;')['elements'] if e['type'] == 'way']
    tocke = {w['id']: [(g['lon'], g['lat']) for g in w['geometry']] for w in ways}
    od_pocetka, od_kraja = {}, {}
    for w in ways:
        od_pocetka.setdefault(w['nodes'][0], []).append(w)
        od_kraja.setdefault(w['nodes'][-1], []).append(w)
    iskoristeno, lanci = set(), []
    for w in ways:                                  # spoji putove u lance po zajedničkim čvorovima
        if w['id'] in iskoristeno:
            continue
        cur, vidjeno = w, {w['id']}
        while True:
            pret = [p for p in od_kraja.get(cur['nodes'][0], []) if p['id'] not in iskoristeno and p['id'] not in vidjeno]
            if not pret:
                break
            cur = pret[0]
            vidjeno.add(cur['id'])
        prvi, lanac, zadnji = cur['nodes'][0], [], None
        while cur and cur['id'] not in iskoristeno:
            iskoristeno.add(cur['id'])
            g = tocke[cur['id']]
            lanac += g if not lanac else g[1:]
            zadnji = cur['nodes'][-1]
            sl = [n for n in od_pocetka.get(zadnji, []) if n['id'] not in iskoristeno]
            cur = sl[0] if sl else None
        lanci.append((lanac, zadnji == prvi))

    unutra = lambda p: LON0 <= p[0] <= LON1 and LAT0 <= p[1] <= LAT1

    def odrezi_poligon(P):                          # Sutherland–Hodgman na pravokutnik
        def rub(P, u, presjek):
            izl = []
            for i in range(len(P)):
                a, b = P[i - 1], P[i]
                if u(b):
                    if not u(a):
                        izl.append(presjek(a, b))
                    izl.append(b)
                elif u(a):
                    izl.append(presjek(a, b))
            return izl
        px = lambda x: (lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])))
        py = lambda y: (lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y))
        for u, pr in [(lambda q: q[0] >= LON0, px(LON0)), (lambda q: q[0] <= LON1, px(LON1)),
                      (lambda q: q[1] >= LAT0, py(LAT0)), (lambda q: q[1] <= LAT1, py(LAT1))]:
            if not P:
                break
            P = rub(P, u, pr)
        return P

    def presjek_ruba(a, b):
        naj = None
        for os_, gr in ((0, LON0), (0, LON1), (1, LAT0), (1, LAT1)):
            if (a[os_] - gr) * (b[os_] - gr) < 0:
                t = (gr - a[os_]) / (b[os_] - a[os_])
                p = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
                if LON0 - 1e-9 <= p[0] <= LON1 + 1e-9 and LAT0 - 1e-9 <= p[1] <= LAT1 + 1e-9 and (naj is None or t < naj[0]):
                    naj = (t, p)
        return naj[1]

    Wd, Hd = LON1 - LON0, LAT1 - LAT0
    O = 2 * (Wd + Hd)

    def t_ruba(p):                                  # položaj na rubu okvira, obrnuto od kazaljke
        x, y = p
        if abs(y - LAT0) < 1e-9: return x - LON0
        if abs(x - LON1) < 1e-9: return Wd + (y - LAT0)
        if abs(y - LAT1) < 1e-9: return Wd + Hd + (LON1 - x)
        return 2 * Wd + Hd + (LAT1 - y)
    kutovi = [(0, (LON0, LAT0)), (Wd, (LON1, LAT0)), (Wd + Hd, (LON1, LAT1)), (2 * Wd + Hd, (LON0, LAT1))]

    prsteni, dijelovi = [], []
    for lanac, zatvoren in lanci:
        if zatvoren:
            r = odrezi_poligon(lanac[:-1])
            if len(r) >= 3:
                prsteni.append(r)
            continue
        cur = None                                  # otvoren lanac (kopno izlazi iz okvira): režemo na ulaz/izlaz
        for i, p in enumerate(lanac):
            if unutra(p):
                if cur is None:
                    cur = [presjek_ruba(lanac[i - 1], p)] if i > 0 else [p]
                cur.append(p)
            elif cur is not None:
                cur.append(presjek_ruba(lanac[i - 1], p))
                dijelovi.append(cur)
                cur = None
        if cur is not None:
            dijelovi.append(cur)
    # OSM: kopno je LIJEVO od smjera obale → od izlaza idemo rubom okvira obrnuto od kazaljke do sljedećeg ulaza.
    ostali = list(range(len(dijelovi)))
    while ostali:
        i = ostali.pop(0)
        prsten, t0 = list(dijelovi[i]), t_ruba(dijelovi[i][0])
        while True:
            te = t_ruba(prsten[-1])
            d, j = min([((t_ruba(dijelovi[k][0]) - te) % O, k) for k in ostali] + [((t0 - te) % O, -1)])
            for ct, cp in sorted(kutovi, key=lambda c: (c[0] - te) % O):
                if 0 < (ct - te) % O < d:
                    prsten.append(cp)
            if j == -1:
                break
            ostali.remove(j)
            prsten += dijelovi[j]
        prsteni.append(prsten)

    putevi, n = [], 0
    for r in prsteni:
        q = [proj(*p) for p in r]
        povrsina = abs(sum(q[i - 1][0] * q[i][1] - q[i][0] * q[i - 1][1] for i in range(len(q)))) / 2
        if povrsina < 0.02:                         # hridi manje od ~0,1 km² ne crtamo
            continue
        h = len(q) // 2
        s = dp(q[:h + 1], 0.06)[:-1] + dp(q[h:] + [q[0]], 0.06)[:-1]
        if len(s) >= 3:
            n += len(s)
            putevi.append(put_svg(s, True))
    print(f'obala: {len(lanci)} lanaca → {len(putevi)} poligona, {n} točaka')
    return ''.join(putevi)


# ── 2) CESTE i IMENA ───────────────────────────────────────────────────────────────────────────
def ceste():
    """Glavne i brze ceste. Sirovi OSM ima ~22 000 komadića (cesta se lomi na svakom mostu,
    raskrižju, promjeni oznake), a svaki je bio zaseban `M` s ponovljenim krajem → ~650 KB.
    Dva koraka, nijedan se na 393 px ne vidi (provjereno snimkom prije/poslije, 2026-12-15):
      1. komadići iste klase SPAJAJU se u duge lance preko zajedničkog čvora, pa tek onda
         Douglas–Peucker (na lancu, ne na komadiću od tri točke);
      2. odrezak kraći od 0,4 jedinice (< 3 px) bez veze s ičim se ne crta.
    ⚠️ Izbacivanje drugog kolnika autoceste (`oneway`) je ISPROBANO i odbačeno: kolnici se lome
    na različitim mjestima, pa su na preklopu ispadala oba → autocesta isprekidana na ekranu,
    a nakon koraka 1 je ušteda bila ~2 KB."""
    el = [w for w in overpass('ceste', '[out:json][timeout:300];way["highway"~"^(motorway|trunk|primary)$"]BBOX;out geom;')['elements']
          if w.get('type') == 'way' and len(w.get('geometry', [])) >= 2]
    izl = {}
    for klasa, uvjet, eps in (('brze', lambda c: c != 'primary', 0.08), ('glavne', lambda c: c == 'primary', 0.12)):
        ways = [w for w in el if uvjet(w['tags'].get('highway'))]
        zadrzani = [(w['nodes'][0], w['nodes'][-1], [proj(g['lon'], g['lat']) for g in w['geometry']]) for w in ways]
        # spajanje u lance preko zajedničkog krajnjeg čvora (smjer nije bitan za crtanje)
        po_cvoru = {}
        for i, (a, b, _) in enumerate(zadrzani):
            po_cvoru.setdefault(a, []).append(i)
            po_cvoru.setdefault(b, []).append(i)
        iskoristeno, lanci = set(), []

        def produzi(lanac, kraj):
            while True:
                sljedeci = next((j for j in po_cvoru.get(kraj, []) if j not in iskoristeno), None)
                if sljedeci is None:
                    return lanac
                iskoristeno.add(sljedeci)
                a, b, t = zadrzani[sljedeci]
                if a == kraj:
                    lanac += t[1:]
                    kraj = b
                else:
                    lanac += list(reversed(t))[1:]
                    kraj = a
        for i, (a, b, t) in enumerate(zadrzani):
            if i in iskoristeno:
                continue
            iskoristeno.add(i)
            naprijed = produzi(list(t), b)
            natrag = produzi([], a)
            lanci.append(list(reversed(natrag)) + naprijed if natrag else naprijed)
        dijelovi, tocaka = [], 0
        for lanac in lanci:
            duljina = sum(math.dist(lanac[k - 1], lanac[k]) for k in range(1, len(lanac)))
            if duljina < 0.4:
                continue
            t = dp(lanac, eps)
            tocaka += len(t)
            dijelovi.append(put_svg(t, False, 0.05))
        izl[klasa] = ''.join(dijelovi)
        print(f'ceste/{klasa}: {len(ways)} komada → {len(dijelovi)} lanaca, {tocaka} točaka')
    return izl


def mjesta():
    el = overpass('mjesta', '[out:json][timeout:200];(node["place"~"^(city|town)$"]BBOX;node["place"="island"]["name"]BBOX;'
                            'way["place"="island"]["name"]BBOX;relation["place"="island"]["name"]BBOX;);out center tags;')['elements']
    zemlja = RUTA['mjesta']
    vidjeno, izl = set(), []
    for e in el:
        t = e.get('tags', {})
        ime, vrsta = t.get('name'), t.get('place')
        lon = e.get('lon', e.get('center', {}).get('lon'))
        lat = e.get('lat', e.get('center', {}).get('lat'))
        if not ime or lon is None or ime in vidjeno or not (LON0 < lon < LON1 and LAT0 < lat < LAT1):
            continue
        if ime not in (zemlja['otoci'] if vrsta == 'island' else zemlja['gradovi']):   # popis je NAŠ izbor (bez zaleđa i BiH)
            continue
        vidjeno.add(ime)
        x, y = proj(lon, lat)
        izl.append({'n': ime, 't': {'city': 'grad', 'town': 'mjesto', 'island': 'otok'}[vrsta], 'x': round(x, 2), 'y': round(y, 2)})
    return izl


# ── 3) RELJEF: terrarium pločice → sjena brda kao poluprozirni PNG preko kopna ─────────────────
def reljef(Z=11, S=6):
    OW, OH = int(W * S), int(H * S)
    tx = lambda lon: (lon + 180) / 360 * 2 ** Z
    ty = lambda lat: (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * 2 ** Z
    x0, x1, y0, y1 = int(tx(LON0)), int(tx(LON1)), int(ty(LAT1)), int(ty(LAT0))
    velika = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), dtype=np.float32)
    os.makedirs(os.path.join(CACHE, 'teren'), exist_ok=True)
    for X in range(x0, x1 + 1):
        for Y in range(y0, y1 + 1):
            f = os.path.join(CACHE, 'teren', f'{Z}_{X}_{Y}.png')
            if not os.path.exists(f) or OSVJEZI:
                urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{X}/{Y}.png', f)
            a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
            velika[(Y - y0) * 256:(Y - y0 + 1) * 256, (X - x0) * 256:(X - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    lon = LON0 + (np.arange(OW) + .5) / OW * (LON1 - LON0)
    lat = LAT1 - (np.arange(OH) + .5) / OH * (LAT1 - LAT0)
    PX, PY = np.meshgrid((((lon + 180) / 360 * 2 ** Z) - x0) * 256,
                         (((1 - np.log(np.tan(np.radians(lat)) + 1 / np.cos(np.radians(lat))) / np.pi) / 2 * 2 ** Z) - y0) * 256)
    xi = np.clip(PX.astype(int), 0, velika.shape[1] - 2)
    yi = np.clip(PY.astype(int), 0, velika.shape[0] - 2)
    fx, fy = PX - xi, PY - yi
    e = (velika[yi, xi] * (1 - fx) * (1 - fy) + velika[yi, xi + 1] * fx * (1 - fy)
         + velika[yi + 1, xi] * (1 - fx) * fy + velika[yi + 1, xi + 1] * fx * fy)
    celija = (LON1 - LON0) / OW * 111320 * K
    gy, gx = np.gradient(e, celija)
    az, alt = math.radians(315), math.radians(40)
    nagib = np.arctan(np.hypot(gx, gy) * 1.6)
    smjer = np.arctan2(-gx, gy)
    hs = np.clip(np.sin(alt) * np.cos(nagib) + np.cos(alt) * np.sin(nagib) * np.cos(az - smjer), 0, 1)
    sjena = np.clip((0.78 - hs) / 0.78, 0, 1) ** 1.2 * (e > 0.5)
    # Rub slike se ne smije vidjeti ni na kopnu: sjena blijedi do 0 na ~4 % širine/visine od SVAKOG ruba
    # (smoothstep), pa reljef na sjeveru/istoku utone u ravno kopno (`igra-kopno-van`) umjesto ravnog reza.
    def rampa(n):
        d = np.minimum(np.arange(n) + .5, n - np.arange(n) - .5) / (0.04 * n)
        d = np.clip(d, 0, 1)
        return d * d * (3 - 2 * d)
    sjena = sjena * rampa(OH)[:, None] * rampa(OW)[None, :]
    slika = np.zeros((OH, OW, 4), np.uint8)
    slika[..., 0], slika[..., 1], slika[..., 2] = 40, 48, 72
    slika[..., 3] = (sjena * 150).astype(np.uint8)
    im = Image.fromarray(slika).quantize(colors=48, method=Image.Quantize.FASTOCTREE)
    # ⚠️ quantize digne alfu 0 na ~8 (paleta) → cijeli pravokutnik dobije koprenu preko mora. Prozirno mora biti TOČNO 0.
    pal = np.array(im.getpalette('RGBA'), np.uint8).reshape(-1, 4)
    pal[pal[:, 3] < 12, 3] = 0
    im.putpalette(pal.flatten().tolist(), 'RGBA')
    izl = os.path.join(IZLAZ, 'reljef.png')
    im.save(izl, optimize=True)
    prov = np.asarray(Image.open(izl).convert('RGBA'))
    assert prov[..., 3].min() == 0 and prov[2, 500, 3] == 0, 'reljef.png: more nije posve prozirno'
    print(f'reljef: {OW}×{OH}, {os.path.getsize(izl) // 1024} KB, alfa min {prov[..., 3].min()}')


# ── 4) RUTA: naše točke → jedinice karte + km (cestovna udaljenost ≈ zračna × 1,15) ─────────────
def ruta():
    def hav(a, b):
        la1, la2 = math.radians(a[1]), math.radians(b[1])
        dl = math.radians(b[0] - a[0])
        return 2 * 6371 * math.asin(math.sqrt(math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin(dl / 2) ** 2))
    km, izl = 0.0, []
    for i, t in enumerate(RUTA['tocke']):
        if i:
            km += hav(RUTA['tocke'][i - 1]['ll'], t['ll']) * RUTA['faktor_ceste']
        x, y = proj(*t['ll'])
        izl.append({'x': round(x, 2), 'y': round(y, 2), 'km': round(km, 1), 'ime': t.get('ime', ''),
                    'trajekt': bool(t.get('trajekt')), 'cilj': bool(t.get('cilj')), 'strana': t.get('strana', 'd'), 'sitna': bool(t.get('sitna'))})
    return izl


if __name__ == '__main__':
    os.makedirs(IZLAZ, exist_ok=True)
    tocke = ruta()
    karta = {'v': 1, 'izvor': '© OpenStreetMap · reljef: AWS Terrain Tiles', 'W': W, 'H': round(H, 2),
             'obala': obala(), 'ceste': ceste(), 'mjesta': mjesta(), 'ruta': tocke,
             'dionice': RUTA['dionice']}
    json.dump(karta, open(os.path.join(IZLAZ, 'karta.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'ruta: {len(tocke)} točaka, {tocke[-1]["km"]:.0f} km · karta.json {os.path.getsize(os.path.join(IZLAZ, "karta.json")) // 1024} KB')
    reljef()
