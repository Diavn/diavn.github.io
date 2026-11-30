"""Render four distinct bilingual open-response S2/S3 student PDFs from the online
original workbook. End-of-chapter solutions are expanded for print; no tex source
or print control appears on the student website. Used by GitHub Actions.
"""
from __future__ import annotations
import functools
import http.server
import pathlib
import socketserver
import threading
import fitz
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[2]
BOOKS=ROOT/"truongchuyen"/"maths"/"books"
PORT=18766
PARTS=("A01-C01-S2","A01-C01-S3")
LANGUAGES=(("vi","VIE"),("en","EN"))

class ThreadedServer(socketserver.ThreadingMixIn,http.server.HTTPServer):
    allow_reuse_address=True
    daemon_threads=True

def build(browser,part,lang,suffix):
    page=browser.new_page(viewport={"width":1100,"height":850},locale="vi-VN" if lang=="vi" else "en-US")
    errors=[]
    page.on("pageerror",lambda error:errors.append(str(error)))
    try:
        page.goto(f"http://127.0.0.1:{PORT}/truongchuyen/maths/triangle-workbook.html?part={part}&lang={lang}",
                  wait_until="domcontentloaded",timeout=45000)
        page.locator("#pwQuestionList .pw-ex").last.wait_for(timeout=20000)
        assert page.locator("#pwQuestionList .pw-ex").count()==20,part
        assert page.locator("#pwSolutionList details").count()==20,part
        page.locator("#pwToggleSolutions").click()
        assert page.locator("#pwSolutionList details[open]").count()==20,part
        # Wait for math to be rendered when CDN is accessible. Failing CDN is a
        # publication error rather than silently publishing raw TeX.
        page.wait_for_function("() => Boolean(document.querySelector('mjx-container'))",timeout=45000)
        page.evaluate("""() => {
          document.querySelectorAll('#pwSolutionList details').forEach(x=>x.open=true);
          document.querySelectorAll('.pw-hero, .pw-theory, .pw-ex, .pw-sol')
            .forEach(x=>{x.style.breakInside='avoid';});
        }""")
        if errors:raise RuntimeError(f"{part}/{suffix}: JS exceptions: {errors[:5]}")
        BOOKS.mkdir(parents=True,exist_ok=True)
        dest=BOOKS/f"VTalent_Geometry_Workbook_{part}_{suffix}.pdf"
        page.pdf(path=str(dest),format="A4",print_background=True,
                 margin={"top":"18mm","right":"18mm","bottom":"18mm","left":"18mm"},
                 display_header_footer=True,
                 header_template="<div></div>",
                 footer_template='<div style="width:100%;font:9px Arial;color:#57716e;text-align:center;">V-TALENT • Advanced Triangle Geometry • <span class="pageNumber"></span> / <span class="totalPages"></span></div>')
        doc=fitz.open(dest)
        assert len(doc)>=3,(part,lang,len(doc))
        alltext="\n".join(p.get_text() for p in doc)
        for i in range(1,21):
            code=part[-2:]+f"-Q{i:02d}"
            if alltext.count(code)<2:
                raise RuntimeError(f"{dest.name}: expected problem and solution for {code}, got {alltext.count(code)}")
        assert doc[0].get_text().strip(),dest
        print(f"PASS {dest.name}: {len(doc)} pages, complete 20 questions and 20 full solutions")
        return dest
    finally:
        page.close()

def main():
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT))
    with ThreadedServer(("127.0.0.1",PORT),handler) as server:
        t=threading.Thread(target=server.serve_forever,daemon=True)
        t.start()
        with sync_playwright() as p:
            browser=p.chromium.launch(headless=True,args=["--no-sandbox"])
            try:
                for part in PARTS:
                    for lang,suffix in LANGUAGES:
                        build(browser,part,lang,suffix)
            finally:
                browser.close()
        server.shutdown()

if __name__=="__main__":main()
