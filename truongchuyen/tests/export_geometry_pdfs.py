"""Export the published author-created Advanced Geometry web editions to A4 PDF.
Only the final PDF is published; no LaTeX source is exposed by this workflow.
The underlying author manuscript is the AMC12 Preparation Volume I chapter corpus.
"""
from __future__ import annotations
import functools
import http.server
from pathlib import Path
import socketserver
import threading
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parents[2]
PORT = 18745
TARGET = REPO / "truongchuyen" / "maths" / "books"
CHAPTERS = ("A01-C01", "A01-C02")


def main() -> None:
    TARGET.mkdir(parents=True, exist_ok=True)
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(REPO))

    class Server(socketserver.ThreadingTCPServer):
        allow_reuse_address = True

    with Server(("127.0.0.1", PORT), handler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(headless=True, args=["--no-sandbox"])
                try:
                    for chapter in CHAPTERS:
                        page = browser.new_page(viewport={"width": 1120, "height": 850}, locale="en-US")
                        url = f"http://127.0.0.1:{PORT}/truongchuyen/maths/foundations-reader.html?id={chapter}&lang=en"
                        page.goto(url, wait_until="domcontentloaded", timeout=35000)
                        page.locator("#solutions .solution").first.wait_for(timeout=20000)
                        actual_practice = page.locator("#practice .exercise").count()
                        actual_solutions = page.locator("#solutions .solution").count()
                        if actual_practice != 8 or actual_solutions != 8:
                            raise RuntimeError(f"{chapter}: expected 8 original exercises and 8 solutions; got {actual_practice}/{actual_solutions}")
                        if page.locator(".m-geometry-figure svg").count() != 1:
                            raise RuntimeError(f"{chapter}: vector diagram is missing")
                        page.wait_for_function(
                            "() => !!(window.MathJax && window.MathJax.startup && window.MathJax.startup.promise)",
                            timeout=30000
                        )
                        page.evaluate("async () => {await MathJax.startup.promise; await MathJax.typesetPromise();}")
                        count = page.locator("mjx-container").count()
                        if count < 3:
                            raise RuntimeError(f"{chapter}: formulas not typeset by MathJax (count {count})")
                        page.evaluate("() => document.fonts.ready")
                        page.emulate_media(media="print")
                        destination = TARGET / f"VTalent_Maths_Online_{chapter}.pdf"
                        pdf = page.pdf(
                            path=str(destination), format="A4",
                            print_background=True, prefer_css_page_size=False,
                            margin={"top":"15mm","right":"16mm","bottom":"16mm","left":"16mm"},
                            scale=0.94
                        )
                        if len(pdf) < 20000 or not pdf.startswith(b"%PDF"):
                            raise RuntimeError(f"{chapter}: output is not a valid nontrivial PDF")
                        print(f"Exported {chapter}: {len(pdf)} bytes, 8 practice questions, 8 solutions and {count} typeset formula containers")
                        page.close()
                finally:
                    browser.close()
        finally:
            server.shutdown()


if __name__ == "__main__":
    main()
