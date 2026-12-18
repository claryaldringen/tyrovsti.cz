#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "scipy", "scikit-image", "tifffile", "pyproj", "requests"]
# ///
"""Reliéf Vydřiduchu pro scénu Položení u vrchu (Vlčkův řád, public/animace/vlckuv-rad/relief.js).

Martin 2026-12-18: hřbet Vydřiduch (513 m) u Svojkovic mezi Rokycany a Mýtem – místo bitvy u Rokycan / Mýta 1450.
1. stáhne DMR 5G (ČÚZK ImageServer, UTM 33N, 5 m/px, 9 × 9 km) a z OpenStreetMap (Overpass) vodní toky, II/605, D5,
   železnici a lomy;
2. novodobé zásahy vyhladí (biharmonické doplnění z okolí): náspy a zářezy D5 (±45 m), železnice (±22 m), II/605
   (±14 m), lomy z OSM a lom s ostrými stěnami na menším hřbítku na východě;
3. převzorkuje do sítě ve světových souřadnicích scény po 8 m (= síť terénu v krajina.js): x k JZ podél hřebene
   jihozápadní poloviny (azimut AZIMUT), z k SZ, bod KOTVA → (X_KOTVA, Z_KOTVA), výšky nad H0;
4. potoky (Chejlava, Holoubkovský potok) položí na dno údolí (nejnižší místo napříč ±20 m, vyhlazeno) a vyhloubí
   koryto (1 m, břehy do 9 m), cestu II/605 vyhladí;
5. zapíše public/animace/vlckuv-rad/teren/vydriduch.json (síť, cesta a potoky po 10 m) a vydriduch-vysky.bin (výšky
   v decimetrech jako Int16 – zbytky po 2D předpovědi a + b − c, gzip).

Spuštění z kořene repa:  uv run scripts/relief-vydriduch.py [--data ADRESÁŘ]
(--data: stažené dem5.tif, meta5.json a osm5.json z dřívějška; jinak se stáhnou do dočasného adresáře)
Výškopis © ČÚZK (DMR 5G), cesta a potoky © přispěvatelé OpenStreetMap (ODbL).
"""

import gzip, json, math, sys, tempfile, time
from pathlib import Path

import numpy as np, requests, tifffile
from pyproj import Transformer
from scipy import ndimage
from scipy.spatial import cKDTree
from skimage.draw import polygon as kresli_polygon
from skimage.restoration import inpaint_biharmonic

KOREN = Path(__file__).resolve().parent.parent
VYSTUP = KOREN / "public/animace/vlckuv-rad/teren"
STRED, R_DEM, N_DEM = (403700, 5513800), 4500, 1800            # UTM 33N – výřez DMR 5G (5 m/px)
AZIMUT, KOTVA, X_KOTVA, Z_KOTVA = 36.84, (403667.0, 5513819.3), 800.0, 48.5   # osa světa: hřeben JZ poloviny
KROK, H0 = 8.0, 430.0
XMIN, XMAX, ZMIN, ZMAX = -2200.0, 3800.0, -3000.0, 3000.0
LOM_VYCHOD = (405428, 405728, 5513719, 5514119)                 # UTM – okno lomu na hřbítku na východě
UA = {"User-Agent": "relief-skript/1.0 (python-requests)"}


def stahni(adr):
    url = "https://ags.cuzk.cz/arcgis2/rest/services/dmr5g/ImageServer/exportImage"
    bbox = f"{STRED[0] - R_DEM},{STRED[1] - R_DEM},{STRED[0] + R_DEM},{STRED[1] + R_DEM}"
    p = dict(bbox=bbox, bboxSR=32633, imageSR=32633, size=f"{N_DEM},{N_DEM}", format="tiff", pixelType="F32",
             interpolation="RSP_BilinearInterpolation", f="json")
    j = requests.get(url, params=p, timeout=120, headers=UA).json()
    (adr / "meta5.json").write_text(json.dumps(j))
    (adr / "dem5.tif").write_bytes(requests.get(j["href"], timeout=300, headers=UA).content)
    t = Transformer.from_crs(32633, 4326, always_xy=True)
    e = j["extent"]
    rohy = [t.transform(x, y) for x in (e["xmin"] - 100, e["xmax"] + 100) for y in (e["ymin"] - 100, e["ymax"] + 100)]
    s, w, n, v = min(r[1] for r in rohy), min(r[0] for r in rohy), max(r[1] for r in rohy), max(r[0] for r in rohy)
    q = f"""[out:json][timeout:90];(way["waterway"]({s},{w},{n},{v});way["highway"="secondary"]({s},{w},{n},{v});
way["highway"="motorway"]({s},{w},{n},{v});way["highway"="motorway_link"]({s},{w},{n},{v});
way["railway"="rail"]({s},{w},{n},{v});way["landuse"="quarry"]({s},{w},{n},{v}););out geom;"""
    for url in ["https://overpass-api.de/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
                "https://overpass.private.coffee/api/interpreter"] * 3:
        try:
            r = requests.post(url, data={"data": q}, timeout=180, headers={**UA, "Accept": "application/json"})
            (adr / "osm5.json").write_text(json.dumps(r.json()))
            return
        except Exception as ex:  # přetížený server – zkusit jiný
            print("Overpass:", url, ex.__class__.__name__, file=sys.stderr)
            time.sleep(10)
    sys.exit("OpenStreetMap (Overpass) nejde stáhnout")


def main():
    adr = Path(sys.argv[sys.argv.index("--data") + 1]) if "--data" in sys.argv else Path(tempfile.mkdtemp())
    if not (adr / "osm5.json").exists():
        stahni(adr)
    e = json.loads((adr / "meta5.json").read_text())["extent"]
    A = tifffile.imread(adr / "dem5.tif").astype(np.float64)
    N = A.shape[0]
    PX, X0, Y1 = (e["xmax"] - e["xmin"]) / A.shape[1], e["xmin"], e["ymax"]
    ij = lambda x, y: ((Y1 - np.asarray(y)) / PX - 0.5, (np.asarray(x) - X0) / PX - 0.5)
    T = Transformer.from_crs(4326, 32633, always_xy=True)
    osm = json.loads((adr / "osm5.json").read_text())["elements"]

    def linie(pred):
        return [[T.transform(p["lon"], p["lat"]) for p in el["geometry"]] for el in osm if el.get("geometry") and pred(el.get("tags", {}))]

    def spoj(useky, tol=3.0):                                   # úseky do souvislých linií podle shodných konců
        useky, hotove = [list(u) for u in useky], []
        d = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])
        while useky:
            l, zmena = useky.pop(0), True
            while zmena:
                zmena = False
                for k, u in enumerate(useky):
                    if d(l[-1], u[0]) < tol: l = l + u[1:]
                    elif d(l[-1], u[-1]) < tol: l = l + u[::-1][1:]
                    elif d(l[0], u[-1]) < tol: l = u + l[1:]
                    elif d(l[0], u[0]) < tol: l = u[::-1] + l[1:]
                    else: continue
                    useky.pop(k); zmena = True; break
            hotove.append(l)
        return sorted(hotove, key=len, reverse=True)

    def prevzorkuj(l, krok):
        P = np.array(l, float)
        s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))])
        t = np.arange(0, s[-1], krok)
        return np.stack([np.interp(t, s, P[:, 0]), np.interp(t, s, P[:, 1])], 1)

    def vzdal(lines):
        R = np.zeros(A.shape, bool)
        for l in lines:
            if len(l) < 2: continue
            i, j = ij(*prevzorkuj(l, 2.0).T)
            i, j = np.round(i).astype(int), np.round(j).astype(int)
            ok = (i >= 0) & (i < N) & (j >= 0) & (j < N)
            R[i[ok], j[ok]] = True
        return ndimage.distance_transform_edt(~R) * PX

    def h(a, x, y):
        i, j = ij(x, y)
        return ndimage.map_coordinates(a, [np.atleast_1d(i), np.atleast_1d(j)], order=1, mode="nearest")

    # --- novodobé zásahy: maska a biharmonické doplnění z okolí
    sil = spoj(linie(lambda t: t.get("ref") == "605"), 2.0)
    maska = (vzdal(linie(lambda t: t.get("highway", "").startswith("motorway"))) < 45) | (vzdal(linie(lambda t: t.get("railway") == "rail")) < 22) | (vzdal(sil) < 14)
    lomy = np.zeros(A.shape, bool)
    for l in linie(lambda t: t.get("landuse") == "quarry"):
        P = np.array([ij(*p) for p in l])
        rr, cc = kresli_polygon(P[:, 0], P[:, 1], A.shape)
        lomy[rr, cc] = True
    (i0, j0), (i1, j1) = ij(LOM_VYCHOD[0], LOM_VYCHOD[3]), ij(LOM_VYCHOD[1], LOM_VYCHOD[2])
    okno = np.zeros(A.shape, bool); okno[int(i0):int(i1), int(j0):int(j1)] = True
    gy, gx = np.gradient(A, PX)
    lomy |= okno & (ndimage.uniform_filter((np.hypot(gx, gy) > 0.6).astype(float), 5) > 0.05)
    maska |= ndimage.binary_dilation(lomy, iterations=4)
    print("vyhlazuji", int(maska.sum()), "px (D5, železnice, II/605, lomy)…")
    Ai = inpaint_biharmonic(A, maska)

    # --- svět scény: x k JZ, z k SZ
    a = math.radians(AZIMUT)
    c, n = np.array([math.sin(a), math.cos(a)]), np.array([-math.cos(a), math.sin(a)])
    svet = lambda P: np.stack([X_KOTVA - (np.asarray(P) - KOTVA) @ c, Z_KOTVA + (np.asarray(P) - KOTVA) @ n], -1)
    utm = lambda x, z: (KOTVA[0] + (X_KOTVA - x) * c[0] + (z - Z_KOTVA) * n[0], KOTVA[1] + (X_KOTVA - x) * c[1] + (z - Z_KOTVA) * n[1])
    xs, zs = np.arange(XMIN, XMAX + 0.1, KROK), np.arange(ZMIN, ZMAX + 0.1, KROK)
    XX, ZZ = np.meshgrid(xs, zs)
    I, J = ij(*utm(XX, ZZ))
    S = ndimage.map_coordinates(Ai, [I, J], order=3, mode="nearest")
    vyskaSite = lambda x, z: ndimage.map_coordinates(S, [[(z - ZMIN) / KROK], [(x - XMIN) / KROK]], order=1)[0]

    def orez(w):                                                # jen část v síti (s okrajem 20 m)
        uvnitr = np.where((w[:, 0] > XMIN + 20) & (w[:, 0] < XMAX - 20) & (w[:, 1] > ZMIN + 20) & (w[:, 1] < ZMAX - 20))[0]
        return w[uvnitr[0]:uvnitr[-1] + 1]

    # --- potoky po dně údolí s korytem; cesta vyhlazená
    lin = {}
    for jm, kl in [("Chejlava", "potok"), ("Holoubkovský potok", "potok2")]:
        l = prevzorkuj(spoj(linie(lambda t, jm=jm: t.get("name") == jm and t.get("waterway") in ("stream", "river")))[0], 5.0)
        if h(Ai, *l[0])[0] < h(Ai, *l[-1])[0]: l = l[::-1]   # po proudu
        d = np.gradient(l, axis=0); d /= np.hypot(d[:, 0], d[:, 1])[:, None]
        nn = np.stack([-d[:, 1], d[:, 0]], 1)
        ss = np.arange(-20, 20.1, 1.0)
        off = np.array([ss[int(np.argmin(h(Ai, *(l[k] + nn[k] * ss[:, None]).T)))] for k in range(len(l))])
        l = l + nn * ndimage.gaussian_filter1d(off, 5, mode="nearest")[:, None]
        l = np.stack([ndimage.gaussian_filter1d(l[:, q], 2, mode="nearest") for q in (0, 1)], 1)
        w = orez(svet(l))
        hs = np.minimum.accumulate(np.array([vyskaSite(*p) for p in w]))   # dno jen klesá po proudu
        dd, ii = cKDTree(w).query(np.stack([XX.ravel(), ZZ.ravel()], 1), distance_upper_bound=9.0)
        ok = np.isfinite(dd)
        Sf = S.ravel()
        Sf[ok] = np.minimum(Sf[ok], hs[ii[ok]] - 1.0 * (1 - (dd[ok] / 9.0) ** 2) ** 2)
        S = Sf.reshape(S.shape)
        lin[kl] = w
    l = prevzorkuj(sil[0], 5.0)
    lin["cesta"] = orez(svet(np.stack([ndimage.gaussian_filter1d(l[:, q], 3, mode="nearest") for q in (0, 1)], 1)))

    # --- zápis
    dm = np.round((S - H0) * 10).astype(np.int32)
    pred = np.zeros_like(dm)
    pred[1:, 1:] = dm[1:, :-1] + dm[:-1, 1:] - dm[:-1, :-1]
    pred[0, 1:] = dm[0, :-1]; pred[1:, 0] = dm[:-1, 0]
    VYSTUP.mkdir(parents=True, exist_ok=True)
    (VYSTUP / "vydriduch-vysky.bin").write_bytes(gzip.compress((dm - pred).astype("<i2").tobytes(), 9, mtime=0))
    r1 = lambda w: [[round(float(p[0]), 1), round(float(p[1]), 1)] for p in w[::2]]
    vr = svet(np.array([403917.5, 5513987.5]))
    meta = {"zdroj": "Výškopis © ČÚZK (DMR 5G), cesta a potok © přispěvatelé OpenStreetMap", "x0": XMIN, "z0": ZMIN, "krok": KROK,
            "nx": len(xs), "nz": len(zs), "h0": H0, "osa": {"azimut": AZIMUT, "utm": list(KOTVA), "x": X_KOTVA, "z": Z_KOTVA},
            "cesta": r1(lin["cesta"]), "potok": r1(lin["potok"]), "potok2": r1(lin["potok2"]),
            "vrchol": [round(float(vr[0]), 1), round(float(vr[1]), 1)]}
    (VYSTUP / "vydriduch.json").write_text(json.dumps(meta, separators=(",", ":")))
    print("hotovo:", VYSTUP, (VYSTUP / "vydriduch-vysky.bin").stat().st_size, "B výšek,", (VYSTUP / "vydriduch.json").stat().st_size, "B json")


if __name__ == "__main__":
    main()
