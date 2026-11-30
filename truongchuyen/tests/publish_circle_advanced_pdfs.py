"""Generate two separated online VIE/EN PDF editions for the original 20-item A01-C02-S3
advanced proof reader. Does not distribute the author's private editable TeX source.
Run after Playwright Chromium is installed in CI.
"""
from __future__ import annotations
import functools, http.server, pathlib, socketserver, threading
import fitz
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[2]
OUT=ROOT/"truongchuyen"/"maths"/"books"
PORT=18779

class Server(socketserver.ThreadingMixIn,http.server.HTTPServer):
    allow_reuse_address=True
    daemon_threads=True

def render(browser,lang,suffix):
    page=browser.new_page(viewport={"width":1100,"height":820})
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    try:
        page.goto(f"http://127.0.0.1:{PORT}/truongchuyen/maths/circle-advanced-proofs.html?lang={lang}",
                  wait_until="domcontentloaded",timeout=50000)
        page.locator("#prItems article").last.wait_for(timeout=20000)
        assert page.locator("#prItems article").count()==20
        assert page.locator("#prSolutions details").count()==20
        page.locator("#prShow").click()
        assert page.locator("#prSolutions details[open]").count()==20
        if errors:raise RuntimeError(errors[:5])
        OUT.mkdir(parents=True,exist_ok=True)
        target=OUT/f"VTalent_A01-C02-S3_Advanced_Online_{suffix}.pdf"
        page.pdf(path=str(target),format="A4",print_background=True,
                 margin={"top":"15mm","right":"17mm","bottom":"16mm","left":"17mm"})
        pdf=fitz.open(target)
        text="\n".join(p.get_text() for p in pdf)
        for n in range(1,21):
            code=f"A01-C02-S3-P{n:02d}"
            if text.count(code)<2:raise AssertionError(f"{code} missing question or solution")
        assert ("PB=16" in text or "PB = 16" in text),"corrected P08 missing"
        print(f"PASS {target.name}: {len(pdf)} pages, 20 tasks, 20 full solutions")
    finally:page.close()

def main():
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT))
    with Server(("127.0.0.1",PORT),handler) as server:
        thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
        with sync_playwright() as playwright:
            browser=playwright.chromium.launch(headless=True,args=["--no-sandbox"])
            try:
                for lang,suffix in (("vi","VIE"),("en","EN")):render(browser,lang,suffix)
            finally:browser.close()
        server.shutdown()
if __name__=="__main__":main()
