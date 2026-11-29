"""Export *separate* Vietnamese and English student PDFs for every published Maths chapter.

Only finished PDF files are committed. Student-facing pages do not expose
print/save controls or TeX sources. Verifies each chapter's practice and complete
solutions before rendering both language editions.

Run from the checked-out site root through the dedicated GitHub Actions job.
"""
from __future__ import annotations

from functools import partial
from http.server import SimpleHTTPRequestHandler
from pathlib import Path
from socketserver import ThreadingTCPServer
import threading

import fitz
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
BOOKS = ROOT / "truongchuyen" / "maths" / "books"
PORT = 18746
CHAPTERS = {
    "G01": 12, "G02": 12, "G03": 12, "G04": 12, "G05": 12, "G06": 12,
    "A01-C01": 8, "A01-C02": 8, "A01-C03": 8, "A01-C04": 8, "A01-C05": 8, "A01-C06": 4,
    "INV-CH": 24,
}
LANGUAGES = (("vi", "VIE"), ("en", "EN"))


def create_one(browser, code: str, count: int, lang: str, suffix: str) -> tuple[str, int, int]:
    page = browser.new_page(viewport={"width": 1100, "height": 830}, locale="vi-VN" if lang == "vi" else "en-US")
    try:
        path = ("invariants.html" if code == "INV-CH"
                else "foundations-reader.html?id=" + code)
        joiner = "&" if "?" in path else "?"
        url = f"http://127.0.0.1:{PORT}/truongchuyen/maths/{path}{joiner}lang={lang}"
        errors: list[str] = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(url, wait_until="domcontentloaded", timeout=45000)
        if code == "INV-CH":
            page.locator("#solutionList .solution").last.wait_for(timeout=18000)
            practice = page.locator("#practice .problem").count()
            solutions = page.locator("#solutionList .solution").count()
            first_title = page.locator("main h1").inner_text()
        else:
            page.locator("#solutions .solution").last.wait_for(timeout=18000)
            practice = page.locator("#practice .exercise").count()
            solutions = page.locator("#solutions .solution").count()
            first_title = page.locator("#content h1").inner_text()
        if errors:
            raise RuntimeError(f"{code}/{suffix}: JS errors: {errors[:3]}")
        if practice != count or solutions != count:
            raise RuntimeError(f"{code}/{suffix}: expected {count} practice & solutions, got {practice}/{solutions}")
        if page.locator("button[id=printBook],button[id=print]").count():
            raise RuntimeError(f"{code}/{suffix}: legacy browser print control was not removed")
        if page.locator('a[href$=".tex"]').count():
            raise RuntimeError(f"{code}/{suffix}: TeX download link is present")
        if page.locator(f'a[href$="_{suffix}.pdf"]').count() != 1:
            raise RuntimeError(f"{code}/{suffix}: missing exact language PDF link")
        if page.locator("html").get_attribute("lang") != lang:
            raise RuntimeError(f"{code}/{suffix}: HTML lang is inconsistent")
        if code.startswith("A01-") and page.locator(".m-geometry-figure svg").count() != 1:
            raise RuntimeError(f"{code}/{suffix}: expected original SVG geometry diagram")
        if lang == "vi" and code.startswith("A01-") and first_title.startswith(("Advanced", "Circle", "Similarity")):
            raise RuntimeError(f"{code}/{suffix}: failed to select Vietnamese title")
        if lang == "en" and code.startswith("A01-") and first_title.startswith(("Hình", "Đồng")):
            raise RuntimeError(f"{code}/{suffix}: failed to select English title")
        page.wait_for_function(
            "() => !!(window.MathJax && window.MathJax.startup && window.MathJax.startup.promise)",
            timeout=30000
        )
        page.evaluate("async () => {await MathJax.startup.promise; await MathJax.typesetPromise();}")
        page.evaluate("() => document.fonts.ready")
        page.emulate_media(media="print")
        destination = BOOKS / f"VTalent_Maths_Online_{code}_{suffix}.pdf"
        raw = page.pdf(
            path=str(destination), format="A4", scale=0.94,
            print_background=True, prefer_css_page_size=False,
            margin={"top": "15mm", "right": "15mm", "bottom": "17mm", "left": "15mm"},
        )
        if not raw.startswith(b"%PDF") or len(raw) < 16000:
            raise RuntimeError(f"{code}/{suffix}: PDF is empty or invalid")
        with fitz.open(destination) as doc:
            pages = len(doc)
            extracted = "\n".join(p.get_text() for p in doc)
            if pages < 2 or pages > 70 or len(extracted.strip()) < 250:
                raise RuntimeError(f"{code}/{suffix}: suspicious PDF pagination or text ({pages} pages, {len(extracted)} chars)")
        print(f"OK | {code:8} | {suffix} | {count:2} problems + full solutions | "
              f"{pages:2} pages | {len(raw):7} bytes | {first_title[:60]}", flush=True)
        return (destination.name, len(raw), pages)
    finally:
        page.close()


def main() -> None:
    BOOKS.mkdir(parents=True, exist_ok=True)
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))

    class ReusableServer(ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    with ReusableServer(("127.0.0.1", PORT), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(headless=True, args=["--no-sandbox"])
                try:
                    completed = []
                    for chapter, count in CHAPTERS.items():
                        for lang, suffix in LANGUAGES:
                            completed.append(create_one(browser, chapter, count, lang, suffix))
                    assert len(completed) == 2 * len(CHAPTERS)
                    print(f"PASS: generated {len(completed)} language-specific PDFs for "
                          f"{len(CHAPTERS)} chapters.", flush=True)
                finally:
                    browser.close()
        finally:
            server.shutdown()


if __name__ == "__main__":
    main()
