#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["playwright>=1.49", "pillow>=10"]
# ///
"""Náhledy scén pro sociální sítě – obrázky 1200 × 630 pro og:image.

Vyfotí každou scénu Vlčkova řádu (všechny klíče, i neschválené – Martin je sdílí s ?vse) v pohledu, ve kterém
se scéna otevře, jen bez panelu s ovládáním (skryje ho jen při focení, stránku nemění); animace hned na začátku.
Uloží:
  public/animace/vlckuv-rad/nahledy/<klíč>.jpg   scéna ?scena=<klíč>
  public/animace/vlckuv-rad/nahledy/vychozi.jpg  stránka bez ?scena (výchozí scéna)
  public/animace/heerzug/nahled.jpg              Heerzug
JPEG kolem 150 kB. Stránky s og tagy, které na obrázky odkazují, vyrábí scripts/og-sceny.mjs (při buildu).

Spuštění z kořene repa (potřebuje uv, Node a Google Chrome – fotí se s grafickou kartou, trvá to pár minut):
    uv run scripts/nahledy-scen.py                       # všechno
    uv run scripts/nahledy-scen.py 300 hradba vychozi    # jen vybrané (klíče scén, vychozi, heerzug)
Nová scéna: vyfotit její klíč, obrázek prohlédnout a commitnout. Klíče bere z node scripts/og-sceny.mjs --klice.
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

# panel a načítání skrýt jen při focení; třída „sbaleny“ = stránka rámuje scénu na celý obraz (jako se skrytým ovládáním)
SKRYT_PANEL = """addEventListener("DOMContentLoaded", () => {
  const st = document.createElement("style");
  st.textContent = "#panel, #nacitani, #predloha { display: none !important; }";
  document.head.appendChild(st);
  document.getElementById("panel")?.classList.add("sbaleny");
});"""
# Vlčkův řád je hotový, když stojí stavba a zmizelo načítání (situace si po startu ještě donačítají modely)
HOTOVO_RAD = """() => window.HOTOVO && window.LADENI && window.LADENI.stavba && document.getElementById("nacitani").hidden"""
# animace hned zastavit (stav na začátku) a scénu znovu zarámovat aktuálním pohledem
ZASTAVIT_RAD = """() => {
  const prehrat = document.getElementById("k_prehrat");
  if (!document.getElementById("kazeta").hidden && prehrat.title === "Pozastavit") prehrat.click();
  document.querySelector("[data-pohled].aktivni").click();
  return { scena: String(window.LADENI.sik.pocet), animace: !document.getElementById("kazeta").hidden };
}"""
# Heerzug: zastavit a vrátit pochod na začátek (kamera jede s ním)
ZASTAVIT_HEERZUG = """() => {
  const prehrat = document.getElementById("k_prehrat");
  if (prehrat.title === "Pozastavit") prehrat.click();
  document.getElementById("k_zacatek").click();
}"""


def klice_scen():
    vystup = subprocess.run(
        ["node", "scripts/og-sceny.mjs", "--klice"], cwd=KOREN, capture_output=True, text=True, check=True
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


def vyfot(kontext, url, cil, hotovo, zastavit):
    stranka = kontext.new_page()
    chyby = []
    stranka.on("pageerror", lambda e: chyby.append(str(e)))
    stranka.on("console", lambda m: chyby.append(m.text) if m.type == "error" else None)
    try:
        stranka.goto(url)
        stranka.wait_for_function(hotovo, polling="raf", timeout=240_000)
        info = stranka.evaluate(zastavit)
        stranka.evaluate("() => document.fonts.ready.then(() => true)")
        stranka.wait_for_timeout(3000)  # dotáhnout textury krajiny a podrobnosti modelů
        kb = uloz_jpeg(stranka.screenshot(type="png"), cil)
    finally:
        stranka.close()
    return kb, info, chyby


def main():
    klice = klice_scen()
    chci = sys.argv[1:] or [*klice, "vychozi", "heerzug"]
    nezname = [k for k in chci if k not in klice and k not in ("vychozi", "heerzug")]
    if nezname:
        sys.exit(f"Neznámé klíče: {', '.join(nezname)} (scény: {', '.join(klice)}, vychozi, heerzug)")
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
                url, cil, hotovo, zastavit = f"{koren}/animace/vlckuv-rad/", NAHLEDY / "vychozi.jpg", HOTOVO_RAD, ZASTAVIT_RAD
            else:  # ?vse – vývojový režim, aby šly vyfotit i neschválené scény
                url, cil, hotovo, zastavit = f"{koren}/animace/vlckuv-rad/?scena={k}&vse", NAHLEDY / f"{k}.jpg", HOTOVO_RAD, ZASTAVIT_RAD
            kb, info, chyby = vyfot(kontext, url, cil, hotovo, zastavit)
            if info and k not in ("vychozi", "heerzug") and info["scena"] != k:
                sys.exit(f"{k}: stránka otevřela scénu {info['scena']} – náhled by byl špatně")
            print(f"{k:>10}  {kb:4d} kB  {cil.relative_to(KOREN)}" + (f"  CHYBY V KONZOLI: {chyby[:3]}" if chyby else ""))
        prohlizec.close()
    srv.shutdown()


if __name__ == "__main__":
    main()
