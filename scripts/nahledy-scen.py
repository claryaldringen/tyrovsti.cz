#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["playwright>=1.49", "pillow>=10"]
# ///
"""Náhledy scén pro sociální sítě – obrázky 1200 × 630 pro og:image.

Vyfotí každou scénu Vlčkova řádu (všechny klíče, i neschválené – Martin je sdílí s ?vse) v pohledu, ve kterém
se scéna otevře, jen bez panelu s ovládáním (skryje ho jen při focení, stránku nemění); animace hned na začátku.
Velké situace se otevřou tak zdaleka, že formace skoro není vidět – ty mají v POHLEDY vlastní záběr zblízka (a u
animací okamžik, kdy je formace nejlépe čitelná).
Uloží:
  public/animace/vlckuv-rad/nahledy/<klíč>.jpg   scéna ?scena=<klíč> (scény jiné sbírky do nahledy/ jejího adresáře –
                                                 Žižkovo tažení do public/animace/zizkovo-tazeni-do-uher/nahledy/)
  public/animace/vlckuv-rad/nahledy/vychozi.jpg  stránka bez ?scena (výchozí scéna)
  public/animace/heerzug/nahled.jpg              Heerzug
S --lang <jazyk> (en) fotí stránku v tom jazyce (?lang=, popisky ve scéně v tom jazyce) do nahledy/<jazyk>/ – Heerzug
jen česky.
JPEG kolem 150 kB. Stránky s og tagy, které na obrázky odkazují, vyrábí scripts/og-sceny.mjs (při buildu).

Spuštění z kořene repa (potřebuje uv, Node a Google Chrome – fotí se s grafickou kartou, trvá to pár minut):
    uv run scripts/nahledy-scen.py                       # všechno
    uv run scripts/nahledy-scen.py 300 hradba vychozi    # jen vybrané (klíče scén, vychozi, heerzug)
    uv run scripts/nahledy-scen.py --lang en             # anglické náhledy všech scén (nahledy/en/)
Nová scéna: vyfotit její klíč, obrázek prohlédnout a commitnout. Klíče a sbírky bere z node scripts/og-sceny.mjs --sbirky.
Bez Chromu zkusí Chromium z Playwrightu (uv run --with playwright playwright install chromium), bývá ale bez GPU.
"""

import functools
import http.server
import io
import json
import subprocess
import sys
import threading
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

KOREN = Path(__file__).resolve().parent.parent
PUBLIC = KOREN / "public"
NAHLEDY = PUBLIC / "animace/vlckuv-rad/nahledy"
SIRKA, VYSKA = 1200, 630
CIL_KB = 150
NASOBEK = 2  # fotí se ve dvojnásobném rozlišení a zmenší – ostřejší hrany a písmo

# přehrává se, když tlačítko ukazuje ikonu pozastavení (dva obdélníky) – popisek tlačítka je podle jazyka stránky
HRAJE = """const hraje = (b) => !!b.querySelector("rect");"""
# panel a načítání skrýt jen při focení; třída „sbaleny“ = stránka rámuje scénu na celý obraz (jako se skrytým ovládáním)
SKRYT_PANEL = """addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = "#panel, #nacitani, #predloha, #cas_sceny { display: none !important; }";
  document.head.appendChild(st);
  document.getElementById("panel")?.classList.add("sbaleny");
});"""
# Vlčkův řád je hotový, když stojí stavba a zmizelo načítání (situace si po startu ještě donačítají modely)
HOTOVO_RAD = """() => window.HOTOVO && window.LADENI && window.LADENI.stavba && document.getElementById("nacitani").hidden"""
# animace hned zastavit (stav na začátku) a scénu znovu zarámovat aktuálním pohledem
ZASTAVIT_RAD = """() => {
  """ + HRAJE + """
  const prehrat = document.getElementById("k_prehrat");
  if (!document.getElementById("kazeta").hidden && hraje(prehrat)) prehrat.click();
  document.querySelector("[data-pohled].aktivni").click();
  return { scena: String(window.LADENI.sik.pocet), animace: !document.getElementById("kazeta").hidden };
}"""
# animaci nechat doběhnout do okamžiku cas (s; nebo výraz nad stavbou st, např. "st.plan.T_F + 18") zrychleně a pak zastavit
DO_CASU_RAD = """async ({ cas: cas0, rychlost }) => {
  """ + HRAJE + """
  const L = window.LADENI, prehrat = document.getElementById("k_prehrat");
  const cas = typeof cas0 === "string" ? new Function("st", `return ${cas0}`)(L.stavba) : cas0;
  const zrychlit = document.getElementById("k_rychlost");
  // rychlost hlídat pořád – scéna ji umí sama vrátit na 1× (Vozy k boji: výjezd Turků)
  const zrychli = () => { for (let i = 0; i < 4 && zrychlit.querySelector(".nasobek").textContent !== `${rychlost}×`; i++) zrychlit.click(); };
  zrychli();
  const cekej = (hotovo) => new Promise((ok) => {
    const dal = () => (hotovo() ? ok() : requestAnimationFrame(dal));
    dal();
  });
  await cekej(() => L.pochod.t < cas);                  // už je dál – počkat, až animace začne znovu
  await cekej(() => { zrychli(); return L.pochod.t >= cas; });
  if (hraje(prehrat)) prehrat.click();
  return L.pochod.t;
}"""
# vlastní záběr: kamera ze směru azimut (° od čela +x k divákovi −z) a výška (° nad obzorem) tak blízko, aby se vybrané
# kusy (podmínka kusy) právě vešly do obrazu, výběr uprostřed; zaber > 1 přiblíží (okraje výběru pak jsou mimo obraz)
POHLED_RAD = """(p) => {
  const L = window.LADENI, cam = L.camera, V = cam.position.constructor, st = L.stavba;
  const vyber = p.kusy ? new Function("k", "st", `return ${p.kusy}`) : () => true;
  const ks = st.kusy.filter((k) => vyber(k, st));
  if (!ks.length) throw new Error(`pohled: podmínce ${p.kusy} neodpovídá žádný kus`);
  const krok = Math.max(1, Math.floor(ks.length / 4000)), kraj = (f) => ks.reduce((a, k) => (f(k) > f(a) ? k : a));
  const krajni = [kraj((k) => k.px), kraj((k) => -k.px), kraj((k) => k.pz), kraj((k) => -k.pz)];
  const body = [...ks.filter((k, i) => i % krok === 0), ...krajni].map((k) => new V(k.px, (k.py || 0) + 1, k.pz));
  const stred = (a) => (Math.max(...a) + Math.min(...a)) / 2;
  const az = (p.azimut * Math.PI) / 180, el = (p.vyska * Math.PI) / 180;
  const smer = new V(Math.cos(el) * Math.cos(az), Math.sin(el), -Math.cos(el) * Math.sin(az));
  const vyskaZeme = body.reduce((a, b) => a + b.y, 0) / body.length - 1;
  const cil = new V(stred(body.map((b) => b.x)), vyskaZeme, stred(body.map((b) => b.z)));
  const postav = (D) => {
    cam.position.copy(cil).addScaledVector(smer, D);
    cam.lookAt(cil);
    cam.updateMatrixWorld();
    return body.map((b) => b.clone().project(cam));
  };
  const vejde = (q) => q.z < 1 && Math.abs(q.x) <= 0.94 && Math.abs(q.y) <= 0.9;
  let D = 0;
  for (let kolo = 0; kolo < 4; kolo++) {                // nejmenší vzdálenost, kdy se výběr vejde; pak výběr do středu
    let od = 5, d0 = 20000;
    for (let i = 0; i < 40; i++) { const m = (od + d0) / 2; if (postav(m).every(vejde)) d0 = m; else od = m; }
    D = d0;
    const q = postav(D), sx = stred(q.map((a) => a.x)), sy = stred(q.map((a) => a.y));
    const paprsek = new V(sx, sy, 0.5).unproject(cam).sub(cam.position);   // střed výběru v obraze → bod na zemi
    const t = (cil.y - cam.position.y) / paprsek.y;
    cil.copy(cam.position).addScaledVector(paprsek, t);
  }
  cam.position.copy(cil).addScaledVector(smer, D / (p.zaber || 1));
  L.controls.target.copy(cil);
  L.controls.update();
  return { cil: cil.toArray().map(Math.round), kamera: cam.position.toArray().map(Math.round) };
}"""

# Heerzug: zastavit a vrátit pochod na začátek (kamera jede s ním)
ZASTAVIT_HEERZUG = """() => {
  """ + HRAJE + """
  const prehrat = document.getElementById("k_prehrat");
  if (hraje(prehrat)) prehrat.click();
  document.getElementById("k_zacatek").click();
}"""


# Vlastní záběry náhledů (Martin 2026-12-14: u velkých situací byl náhled tak zdaleka, že formace skoro nebyla vidět –
# u Vozů k boji jen terén a popisky). Formace má být zřetelná, šikmo shora, má zabírat většinu záběru a hrany krajiny
# nemají být vidět. Klíč: kusy (JS podmínka nad kusem k a stavbou st – co rámovat; jinak všechny), azimut, vyska a
# zaber (viz POHLED_RAD), cas a rychlost (okamžik animace). Stránku samotnou to nemění.
POHLEDY = {
    # haufy 1000 a 1500, za nimi další
    "vse": {"kusy": "k.x > -2480 && k.x < -2000", "azimut": 20, "vyska": 22},
    # hauf 7000 v předním okřídlí s pěšími, krajní řady vozů
    "vozy": {"kusy": "k.x > -420 && k.x < -20", "azimut": 55, "vyska": 25, "zaber": 1.15},
    # haufy 7000 a 8000 s pěšími
    "bezvozu": {"kusy": "k.x > -2900 && k.x < -2140", "azimut": 35, "vyska": 25, "zaber": 1.3},
    # voj šiku 8000 pod tureckou korouhví u čela zavřené hradby, z vozů se střílí (dým)
    "hradba": {"cas": 3883, "rychlost": 64, "kusy": "!k.skryt && k.px > -160 && k.px < 260 && Math.abs(k.pz) < 330", "azimut": 35, "vyska": 28, "zaber": 1.25},
    # řada 40 děl za clonou střílí na švýcarský předvoj, clona už odjela do boků (Martin 2026-12-21); zezadu přes řadu děl
    # Martin 2026-12-21 (útok čtverce): předvoj narazil do tří šiků naproti, děla po stranách, záloha za nimi; Martin 2026-12-23
    # (pravidlo 30 %): obrátí-li se předvoj dřív, než narazí, chvíli po začátku ústupu
    "tazeni": {"cas": "(st.plan.T_SRAZKA ?? st.plan.T_USTUP_PREDVOJ) + 4", "rychlost": 64, "kusy": "!k.skryt && !k.typ.startsWith('vozka') && k.px > st.plan.X_K - 50 && k.px < st.plan.X_K + 70 && Math.abs(k.pz) < 115", "azimut": 165, "vyska": 22, "zaber": 1.2},
    # hauf 7000 s pěšími a za ním valný hauf s králem
    "kral": {"kusy": "k.x > -1120 && k.x < -370", "azimut": 35, "vyska": 25, "zaber": 1.2},
    # haufek vskočí nepříteli ve hřbet, haufy za ním
    "lest": {"cas": 100, "rychlost": 16, "azimut": 30, "vyska": 30, "zaber": 1.1},
    # vojsko mezi ležením a picovníky
    "picovnici": {"cas": 46, "rychlost": 16, "azimut": 30, "vyska": 32, "zaber": 1.15},
    # vozy a haufy potiskají za harcovníky
    "harc": {"cas": 30, "rychlost": 16, "azimut": 45, "vyska": 30, "zaber": 1.2},
    # fáze 1 (Martin 2026-12-19): naše hradba nad Chejlavou, nepřítel za potokem (palba); od jihovýchodu přes křížení cesty
    # (od 2026-12-20 začíná scéna o 470 s dřív – obě vojska ještě na cestě; okamžik posunutý stejně)
    "vrch": {"cas": 2620, "rychlost": 64, "kusy": "!k.skryt && k.px > 860 && k.px < 1480 && k.pz > -470 && k.pz < -200", "azimut": 70, "vyska": 32, "zaber": 1.1},
    # pěší (šik 3a) po stranách haufu
    "pesijizda": {"azimut": 35, "vyska": 30},
    # na začátku: pěší mezi haufy, před nimi střelci na koních
    "pesimezi": {"azimut": 35, "vyska": 30},
    # Žižkovo tažení, 1. den: zastavení – jízdní střelci dotírají na pravý přední roh, pavézy a vozy napříč čela
    "uhry1": {"cas": 408, "rychlost": 16, "kusy": "!k.skryt && k.px > -60 && k.px < 290 && k.pz > -40 && k.pz < 200", "azimut": -40, "vyska": 26, "zaber": 1.15},
    # Žižkovo tažení, 3. den: čelo pevnosti ve vodě, za vodou čekají vozy brány a bašta pícních vozů v zákopu
    "uhry3": {"cas": 1925, "rychlost": 64, "kusy": "!k.skryt && k.px > -40 && k.px < 240 && k.pz > -170 && k.pz < 110", "azimut": 130, "vyska": 22, "zaber": 1.15},
    # Žižkovo tažení, 6. den: vjezd do lesa – děla, pěší a první padesátky z obou řad, zeď z pícních vozů pod vrškem
    "uhry6": {"cas": "st.T.P4 + 900", "rychlost": 64, "kusy": "!k.skryt && !k.nep && k.px > -460 && k.px < 30 && k.pz > -200 && k.pz < 60", "azimut": 110, "vyska": 30, "zaber": 1.2},
}


# druhé interpretace ve stejném záběru jako první
POHLEDY["hradbaotevrena"] = POHLEDY["hradba"]
POHLEDY["tazenitlak"] = POHLEDY["tazeni"]


def klice_scen():
    """klíč scény → adresář její sbírky (/animace/vlckuv-rad, /animace/zizkovo-tazeni-do-uher)"""
    vystup = subprocess.run(
        ["node", "scripts/og-sceny.mjs", "--sbirky"], cwd=KOREN, capture_output=True, text=True, check=True
    )
    return json.loads(vystup.stdout)


class TichyServer(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def spust_server():
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(TichyServer, directory=str(PUBLIC)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


def uloz_jpeg(png, cil):
    """Zmenší na 1200 × 630 a uloží JPEG s nejvyšší kvalitou, která se vejde kolem CIL_KB."""
    obr = Image.open(io.BytesIO(png)).convert("RGB")
    if obr.size != (SIRKA, VYSKA):
        obr = obr.resize((SIRKA, VYSKA), Image.LANCZOS)

    def jpeg(q):
        b = io.BytesIO()
        obr.save(b, "JPEG", quality=q, optimize=True, progressive=True)
        return b.getvalue()

    nejlepsi, od, do = jpeg(40), 41, 95
    while od <= do:
        q = (od + do) // 2
        data = jpeg(q)
        if len(data) <= CIL_KB * 1024 * 1.07:
            nejlepsi, od = data, q + 1
        else:
            do = q - 1
    cil.parent.mkdir(parents=True, exist_ok=True)
    cil.write_bytes(nejlepsi)
    return len(nejlepsi) // 1024


def vyfot(kontext, url, cil, hotovo, zastavit, pohled=None):
    stranka = kontext.new_page()
    chyby = []
    stranka.on("pageerror", lambda e: chyby.append(str(e)))
    stranka.on("console", lambda m: chyby.append(m.text) if m.type == "error" else None)
    try:
        stranka.goto(url)
        stranka.wait_for_function(hotovo, polling="raf", timeout=240_000)
        if pohled and "cas" in pohled:
            stranka.evaluate(DO_CASU_RAD, {"cas": pohled["cas"], "rychlost": pohled.get("rychlost", 4)})
        info = stranka.evaluate(zastavit)
        if pohled:
            info["pohled"] = stranka.evaluate(POHLED_RAD, pohled)
        stranka.evaluate("() => document.fonts.ready.then(() => true)")
        stranka.wait_for_timeout(3000)  # dotáhnout textury krajiny a podrobnosti modelů
        kb = uloz_jpeg(stranka.screenshot(type="png"), cil)
    finally:
        stranka.close()
    return kb, info, chyby


def main():
    klice = klice_scen()
    argv = sys.argv[1:]
    jazyk = "cs"
    if "--lang" in argv:
        i = argv.index("--lang")
        jazyk = argv[i + 1] if i + 1 < len(argv) else ""
        del argv[i : i + 2]
    if not jazyk.isalpha() or len(jazyk) != 2:
        sys.exit("--lang chce kód jazyka stránky, např. en")
    cizi = jazyk != "cs"
    nahledy_sbirky = lambda k: (PUBLIC / klice[k].lstrip("/") / "nahledy" if k in klice else NAHLEDY) / (jazyk if cizi else "")
    nahledy = nahledy_sbirky("vychozi")
    lang = f"&lang={jazyk}" if cizi else ""
    chci = argv or [*klice, "vychozi", *([] if cizi else ["heerzug"])]
    nezname = [k for k in chci if k not in klice and k not in ("vychozi", "heerzug")]
    if nezname:
        sys.exit(f"Neznámé klíče: {', '.join(nezname)} (scény: {', '.join(klice)}, vychozi, heerzug)")
    if cizi and "heerzug" in chci:
        sys.exit("Heerzug je jen česky – foť ho bez --lang")
    srv = spust_server()
    koren = f"http://127.0.0.1:{srv.server_address[1]}"
    with sync_playwright() as p:
        try:
            prohlizec = p.chromium.launch(channel="chrome", headless=True)
        except Exception as e:  # bez Google Chrome: Chromium z Playwrightu
            print(f"Chrome nejde spustit ({e.__class__.__name__}), zkouším Chromium z Playwrightu", file=sys.stderr)
            prohlizec = p.chromium.launch(headless=True)
        kontext = prohlizec.new_context(viewport={"width": SIRKA, "height": VYSKA}, device_scale_factor=NASOBEK)
        kontext.add_init_script(SKRYT_PANEL)
        for k in chci:
            if k == "heerzug":
                url, cil, hotovo, zastavit = f"{koren}/animace/heerzug/", PUBLIC / "animace/heerzug/nahled.jpg", "() => window.HOTOVO", ZASTAVIT_HEERZUG
            elif k == "vychozi":
                url = f"{koren}/animace/vlckuv-rad/" + (f"?lang={jazyk}" if cizi else "")
                cil, hotovo, zastavit = nahledy / "vychozi.jpg", HOTOVO_RAD, ZASTAVIT_RAD
            else:  # ?vse – vývojový režim, aby šly vyfotit i neschválené scény (přehrávač najde sbírku podle klíče)
                url = f"{koren}/animace/vlckuv-rad/?scena={k}&vse{lang}"
                cil, hotovo, zastavit = nahledy_sbirky(k) / f"{k}.jpg", HOTOVO_RAD, ZASTAVIT_RAD
            kb, info, chyby = vyfot(kontext, url, cil, hotovo, zastavit, POHLEDY.get(k))
            if info and k not in ("vychozi", "heerzug") and info["scena"] != k:
                sys.exit(f"{k}: stránka otevřela scénu {info['scena']} – náhled by byl špatně")
            p = info.get("pohled") if info else None
            pohled = f"  kamera {p['kamera']} → {p['cil']}" if p else ""
            konzole = f"  CHYBY V KONZOLI: {chyby[:3]}" if chyby else ""
            print(f"{k:>10}  {kb:4d} kB  {cil.relative_to(KOREN)}{pohled}{konzole}")
        prohlizec.close()
    srv.shutdown()


if __name__ == "__main__":
    main()
