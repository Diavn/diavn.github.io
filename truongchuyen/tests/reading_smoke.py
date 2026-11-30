"""Browser smoke tests for V-TALENT reader pages.
Tests actual HTML/CSS/JS served from the repository, with mobile and desktop
screenshots. This is a UI integration test, not a mathematical proof audit.
"""
from __future__ import annotations
import contextlib
import functools
import http.server
import json
from pathlib import Path
import socketserver
import threading
from playwright.sync_api import sync_playwright

REPO = Path(__file__).resolve().parents[2]
OUT = REPO / "reading-qa-artifacts"
OUT.mkdir(parents=True, exist_ok=True)
PORT = 18734
PAGES = {
    "g05": "truongchuyen/maths/foundations-reader.html?id=G05",
    "g06": "truongchuyen/maths/foundations-reader.html?id=G06",
    "triangle": "truongchuyen/maths/foundations-reader.html?id=A01-C01",
    "triangle-workbook-s2": "truongchuyen/maths/triangle-workbook.html?part=A01-C01-S2",
    "triangle-workbook-s3": "truongchuyen/maths/triangle-workbook.html?part=A01-C01-S3",
    "circle-workbook-s3": "truongchuyen/maths/circle-workbook.html?part=A01-C02-S3",
    "transformation-workbook-s2": "truongchuyen/maths/transformation-workbook.html?part=A01-C03-S2",
    "circle-advanced": "truongchuyen/maths/circle-advanced-proofs.html?lang=vi",
    "triangle-assess-1": "truongchuyen/maths/assessments.html?part=A01-C01-S1",
    "triangle-assess-2": "truongchuyen/maths/assessments.html?part=A01-C01-S2",
    "triangle-assess-3": "truongchuyen/maths/assessments.html?part=A01-C01-S3",
    "knowledge-map": "truongchuyen/maths/knowledge-map.html",
    "geometry-diagrams": "truongchuyen/maths/geometry-diagrams.html",
    "circle": "truongchuyen/maths/foundations-reader.html?id=A01-C02",
    "circle-assess-1": "truongchuyen/maths/assessments.html?part=A01-C02-S1",
    "circle-assess-2": "truongchuyen/maths/assessments.html?part=A01-C02-S2",
    "circle-assess-3": "truongchuyen/maths/assessments.html?part=A01-C02-S3",
    "transform-assess-2": "truongchuyen/maths/assessments.html?part=A01-C03-S2",
    "similarity": "truongchuyen/maths/foundations-reader.html?id=A01-C03",
    "similarity-workbook-s1": "truongchuyen/maths/similarity-workbook.html?part=A01-C03-S1",
    "similarity-assess-s1": "truongchuyen/maths/assessments.html?part=A01-C03-S1",
    "analytic": "truongchuyen/maths/foundations-reader.html?id=A01-C04",
    "integrated": "truongchuyen/maths/foundations-reader.html?id=A01-C05",
    "stem": "truongchuyen/maths/foundations-reader.html?id=A01-C06",
    "stem-assess-1": "truongchuyen/maths/assessments.html?part=A01-C06-S1",
    "stem-assess-2": "truongchuyen/maths/assessments.html?part=A01-C06-S2",
    "stem-assess-3": "truongchuyen/maths/assessments.html?part=A01-C06-S3",
    "stem-assess-4": "truongchuyen/maths/assessments.html?part=A01-C06-S4",
    "stem-assess-5": "truongchuyen/maths/assessments.html?part=A01-C06-S5",
    "assess-1": "truongchuyen/maths/assessments.html?part=A01-C05-S1",
    "assess-2": "truongchuyen/maths/assessments.html?part=A01-C05-S2",
    "assess-3": "truongchuyen/maths/assessments.html?part=A01-C05-S3",
    "competitions": "truongchuyen/maths/competitions.html",
    "invariants": "truongchuyen/maths/invariants.html",
    "physics-v04": "truongchuyen/physics/physics-volume04-v63.html",
}
VIEWPORTS = {"desktop": (1440, 900), "mobile": (390, 844)}
RESULTS: list[dict] = []


def check(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def horizontal_overflow(page) -> int:
    return page.evaluate("Math.max(0, document.documentElement.scrollWidth - window.innerWidth)")


def run_case(browser, label: str, target: str, device: str, viewport: tuple[int, int]):
    context = browser.new_context(viewport={"width": viewport[0], "height": viewport[1]}, locale="en-US")
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    url = f"http://127.0.0.1:{PORT}/{target}"
    try:
        page.goto(url, wait_until="domcontentloaded", timeout=45000)
        if label in {"g05", "g06", "triangle", "circle", "similarity", "analytic", "integrated", "stem"}:
            page.locator("#mReaderTools").wait_for(timeout=30000)
            page.locator("#practice .exercise").first.wait_for(timeout=15000)
            expected = 4 if label == "stem" else (8 if label in {"triangle", "circle", "similarity", "analytic", "integrated"} else 12)
            check(page.locator("#practice .exercise").count() == expected,
                  f"{label}: expected {expected} source-grounded practice items")
            check(page.locator("#solutions .solution").count() == expected,
                  f"{label}: expected {expected} complete solutions")
            check(page.locator("#theory svg").count() >= 1,
                  f"{label}: expected original explanatory vector diagram")
            check(page.locator('a[href$=".tex"]').count() == 0,
                  f"{label}: public LaTeX link remains")
            check(page.locator('a[href$="_VIE.pdf"]').count() == 1,
                  f"{label}: missing separate VIE PDF link")
            check(page.locator('a[href$="_EN.pdf"]').count() == 1,
                  f"{label}: missing separate EN PDF link")
            check(page.locator('#printBook').count() == 0 and page.locator('#print').count() == 0,
                  f"{label}: legacy Print / Save PDF control remains")
            check(horizontal_overflow(page) <= 4, f"{label}/{device}: overflow at normal text size")
            page.screenshot(path=str(OUT / f"{label}-{device}-top.png"))
            page.locator("#mReaderSize").select_option("xl")
            font = page.locator("#content").evaluate("(e) => parseFloat(getComputedStyle(e).fontSize)")
            check(font >= 19.5, f"{label}: A++ did not increase body text to 20px (got {font})")
            page.locator("#mReaderPaper").select_option("warm")
            bg = page.locator("body").evaluate("(e) => getComputedStyle(e).backgroundColor")
            check(bg == "rgb(238, 234, 224)", f"{label}: unexpected warm paper {bg}")
            page.locator("#mReaderFocus").click()
            check(page.locator("body").evaluate("(e) => e.classList.contains('m-reading-focus')"),
                  f"{label}: focus mode not activated")
            check(page.locator(".layout aside").evaluate("(e) => getComputedStyle(e).display") == "none",
                  f"{label}: focus mode did not hide TOC sidebar")
            check(horizontal_overflow(page) <= 4, f"{label}/{device}: overflow after A++ focus")
            page.screenshot(path=str(OUT / f"{label}-{device}-focus.png"))
            page.keyboard.press("Escape")
            check(page.locator("body").evaluate("(e) => !e.classList.contains('m-reading-focus')"),
                  f"{label}: Escape did not exit focus")
            page.locator("#en").click()
            check(page.locator("html").get_attribute("lang") == "en",
                  f"{label}: English switch failed")
            check(page.locator("#mReaderSizeLabel").inner_text() == "Text size",
                  f"{label}: toolbar label not translated")
            check(page.locator("#practice .exercise").count() == expected and
                  page.locator("#solutions .solution").count() == expected,
                  f"{label}: missing content after language switch")
            page.locator("#practice").scroll_into_view_if_needed()
            page.screenshot(path=str(OUT / f"{label}-{device}-problems.png"))
            page.locator("#mReaderReset").click()
            check(page.locator("#mReaderSize").input_value() == "normal", f"{label}: reset size failed")
            check(page.locator("#mReaderPaper").input_value() == "soft", f"{label}: reset paper failed")
            check(page.locator("#mReaderFocus").get_attribute("aria-pressed") == "false",
                  f"{label}: reset focus failed")
        elif label.startswith("assess-") or label.startswith("stem-assess-") or label.startswith("triangle-assess-") or label.startswith("circle-assess-"):
            page.locator("#mQuizQuestions fieldset").last.wait_for(timeout=18000)
            check(page.locator("#mQuizQuestions fieldset").count()==20,
                  f"{label}: expected 20 separate assessment questions")
            check(page.locator("#mQuizForm input[type=radio]").count()==80,
                  f"{label}: four options per assessment item required")
            check(horizontal_overflow(page)<=4, f"{label}/{device}: horizontal overflow")
            page.screenshot(path=str(OUT / f"{label}-{device}-questions.png"))
            page.evaluate("""() => document.querySelectorAll('#mQuizForm input[value="0"]')
                .forEach(input => input.checked=true)""")
            page.locator("#mQuizSubmit").click()
            check("100/100" in page.locator("#mQuizFeedback").inner_text(),
                  f"{label}: full-score grading failed")
            check(page.locator(".m-item-feedback.correct").count()==20,
                  f"{label}: missing complete explanations")
            check(page.locator("#mWrittenTask").is_visible(),
                  f"{label}: independent written transfer prompt is missing")
            check(page.locator("#mWrittenTask li").count()==3,
                  f"{label}: written transfer rubric should have three criteria")
            page.locator("#en").click()
            check(page.locator("html").get_attribute("lang")=="en",
                  f"{label}: failed to switch to English")
            check(page.locator("#mQuizQuestions fieldset").count()==20,
                  f"{label}: English selection lost assessment items")
            page.screenshot(path=str(OUT / f"{label}-{device}-en.png"))
        elif label == "competitions":
            page.locator(".m-competition-card").last.wait_for(timeout=18000)
            check(page.locator(".m-competition-card").count()==12, "expected 12 indexed competitions including VMO and TST")
            page.locator("#compLevel").select_option("3")
            check(page.locator(".m-competition-card").count()<12, "level filter is not operational")
            page.locator("#compLevel").select_option("all")
            page.locator("#compSearch").fill("IMO")
            check(page.locator(".m-competition-card").count()>=1, "search failed")
            page.locator("#compYear").select_option("2025")
            check(page.locator(".m-year-resource").count()==4,
                  "year-index expected four verified 2025 source links")
            page.locator("#compYear").select_option("2026")
            check(page.locator(".m-year-resource").count()==8,
                  "year-index expected eight 2026 source links including VMO and TST index")
            check(page.locator(".m-year-resource a[href^='https://']").count()==8,
                  "every 2026 year entry requires an external source URL")
            page.screenshot(path=str(OUT / f"{label}-{device}.png"))
            check(horizontal_overflow(page)<=4, f"competitions/{device}: overflow")
        elif label=="circle-advanced":
            page.locator("#prItems article").first.wait_for(timeout=20000)
            check(page.locator("#prItems article").count()==20,"advanced circle: 20 source-authored questions")
            check(page.locator("#prSolutions details").count()==20,"advanced circle: 20 end solutions")
            check(page.locator('a[href$=".tex"]').count()==0,"student website must not expose LaTeX source")
            check("PA=9" in page.locator("#prItems").inner_text(),"corrected physically feasible secant datum")
            page.locator("#prShow").click()
            check(page.locator("#prSolutions details[open]").count()==20,"expand-all solutions")
            page.locator("#prLevel").select_option("4")
            check(0<page.locator("#prItems article").count()<20,"level 4 filter")
            page.locator("#prLevel").select_option("all")
            page.locator("#prEn").click()
            check(page.locator("html").get_attribute("lang")=="en","EN toggle")
            check(page.locator("#prItems article").count()==20,"EN preserved 20 exercises")
            check(horizontal_overflow(page)<=4,"advanced circle overflows "+device)
            page.screenshot(path=str(OUT / f"{label}-{device}.png"))
        elif label.startswith("triangle-workbook-") or label.startswith("circle-workbook-") or label.startswith("similarity-workbook-") or label.startswith("transformation-workbook-"):
            page.locator("#pwQuestionList article").first.wait_for(timeout=18000)
            check(page.locator("#pwQuestionList article").count()==20, "workbook must have 20 open-ended exercises")
            check(page.locator("#pwSolutionList details").count()==20, "workbook must have 20 complete end-of-book solutions")
            check(page.locator('a[href$=".tex"]').count()==0, "workbook must not link LaTeX source")
            page.locator("#pwToggleSolutions").click()
            check(page.locator("#pwSolutionList details[open]").count()==20, "expand-all solutions broken")
            page.locator("#pwLevel").select_option("4")
            check(0<page.locator("#pwQuestionList article").count()<20, "Level 4 filtering broken")
            page.locator("#pwLevel").select_option("all")
            page.locator("#pwEn").click()
            check(page.locator("html").get_attribute("lang")=="en", "workbook EN language toggle broken")
            check(page.locator("#pwQuestionList article").count()==20, "language toggle removed workbook questions")
            check(page.locator('a[href$="_VIE.pdf"]').count()==1, "VIE workbook PDF link absent")
            check(page.locator('a[href$="_EN.pdf"]').count()==1, "EN workbook PDF link absent")
            page.locator("#pwScale").select_option("2")
            page.locator("#pwFocus").click()
            check(page.locator("body").evaluate("(x) => x.classList.contains('pw-focus')"), "workbook focus mode inactive")
            over=horizontal_overflow(page)
            if over>4:
                offenders=page.evaluate("""() => Array.from(document.querySelectorAll('body *')).map(el=>{
                  const r=el.getBoundingClientRect();
                  return {tag:el.tagName,cls:String(el.className?.baseVal??el.className).slice(0,65),
                    width:Math.round(r.width),left:Math.round(r.left),right:Math.round(r.right),
                    scrollWidth:el.scrollWidth,text:(el.textContent||'').trim().slice(0,65)};
                }).filter(o=>o.right>innerWidth+4&&o.width>0)
                  .sort((a,b)=>b.right-a.right).slice(0,12)""")
                raise AssertionError(f"workbook horizontal overflow on {device}: {over}px offenders={offenders}")

            page.screenshot(path=str(OUT / f"{label}-{device}.png"))
        elif label == "knowledge-map":
            page.locator("#kmCards article").first.wait_for(timeout=18000)
            check(0<page.locator("#kmCards article").count()<57, "Grade 8 default should filter the 57 nodes")
            page.locator("#kmGrade").select_option("all")
            check(page.locator("#kmCards article").count()==57, "knowledge map should have 57 concept cards")
            check(page.locator("#kmDiagram path[marker-end]").count()>=20, "prerequisite graph needs visible dependency arrows")
            page.locator("#kmGrade").select_option("6")
            check(0<page.locator("#kmCards article").count()<57, "grade filtering not effective")
            page.locator("#kmGrade").select_option("all")
            page.locator("#kmLevel").select_option("3")
            check(0<page.locator("#kmCards article").count()<57, "level filtering not effective")
            page.locator("#kmLevel").select_option("all")
            page.locator("#kmGrade").select_option("all")
            page.locator("#kmSearch").fill("GEO-TRI-STEW-01")
            check(page.locator("#kmCards article").count()==1, "concept-code lookup failed")
            check(page.locator("#kmCards a[href*='foundations-reader.html'][href*='A01-C01-S2']").count()==1, "missing concept-to-theory link")
            page.locator("#en").click()
            check(page.locator("html").get_attribute("lang")=="en", "knowledge-map language switch failed")
            check(horizontal_overflow(page)<=4, "knowledge map horizontal overflow outside its scroll container")
            page.screenshot(path=str(OUT / f"{label}-{device}.png"))
        elif label == "geometry-diagrams":
            check(page.locator("svg[role=img]").count()==3, "Stewart/Ceva/Menelaus diagrams absent")
            check(page.locator("#stewart").count()==1 and page.locator("#ceva").count()==1 and page.locator("#menelaus").count()==1, "missing diagram section")
            check(page.locator("a[href*='A01-C01-S2']").count()>=1, "no theory-to-practice link")
            check(horizontal_overflow(page)<=4, "diagram layout overflows screen")
            page.screenshot(path=str(OUT / f"{label}-{device}.png"))
        elif label == "invariants":
            page.locator("#mReaderTools").wait_for(timeout=30000)
            check(page.locator(".problem").count() >= 24,
                  "invariants: exercise corpus unexpectedly missing")
            check(page.locator("#solutionList .solution").count() == 24,
                  "invariants: full solutions must be gathered at chapter end")
            check(page.locator('a[href$="_VIE.pdf"]').count() == 1 and
                  page.locator('a[href$="_EN.pdf"]').count() == 1,
                  "invariants: missing VIE/EN PDF pair")
            check(page.locator('#print').count() == 0,
                  "invariants: obsolete Print / Save PDF button remains")
            page.locator("#mReaderFocus").click()
            check(page.locator(".layout aside").evaluate("(e) => getComputedStyle(e).display") == "none",
                  "invariants: focus did not hide sidebar")
            check(horizontal_overflow(page) <= 4, f"invariants/{device}: horizontal overflow")
            page.screenshot(path=str(OUT / f"{label}-{device}-focus.png"))
        elif label == "physics-v04":
            page.locator(".pr-reading .pr-settings").wait_for(state="attached", timeout=30000)
            if device == "mobile":
                page.locator(".pr-mobile-menu > summary").click()
            page.locator(".pr-settings").wait_for(state="visible", timeout=10000)
            h = page.locator("main > h1")
            box = h.bounding_box()
            check(bool(box), "physics-v04: main heading not visible")
            check(box["x"] >= -4 and box["x"] + box["width"] <= viewport[0] + 5,
                  f"physics-v04/{device}: title element wider than viewport: {box}")
            check(h.evaluate("(e) => getComputedStyle(e).whiteSpace") != "nowrap",
                  "physics-v04: heading has nowrap style")
            check(page.locator("main > #vi").evaluate("(e) => getComputedStyle(e).display") == "none",
                  "physics-v04: duplicate VI button still visible")
            check(page.locator("main > #en").evaluate("(e) => getComputedStyle(e).display") == "none",
                  "physics-v04: duplicate EN button still visible")
            check(page.locator(".pr-settings [data-setting=size]").count() == 1,
                  "physics-v04: missing size preference")
            check(page.locator(".pr-settings [data-setting=paper]").count() == 1,
                  "physics-v04: missing paper preference")
            overflow = horizontal_overflow(page)
            if overflow > 4:
                offenders = page.evaluate("""() => [...document.querySelectorAll('body *')]
                    .map(el => {
                      const r = el.getBoundingClientRect();
                      return {tag:el.tagName.toLowerCase(), id:el.id,
                              cls:String(el.className?.baseVal ?? el.className).slice(0,90),
                              right:Math.round(r.right), left:Math.round(r.left),
                              width:Math.round(r.width), scrollWidth:el.scrollWidth,
                              text:(el.textContent || '').slice(0,70)};
                    })
                    .filter(o => o.right > window.innerWidth + 4 && o.width > 0)
                    .sort((a,b) => b.right - a.right).slice(0,12)""")
                raise AssertionError(f"physics-v04/{device}: overflow {overflow}px; offenders={offenders}")
            page.screenshot(path=str(OUT / f"{label}-{device}-top.png"))
        check(not errors, f"{label}/{device}: JavaScript page errors: {errors[:3]}")
        RESULTS.append({"page": label, "viewport": device, "status": "pass",
                        "horizontal_overflow_px": horizontal_overflow(page),
                        "js_errors": errors})
    finally:
        context.close()


def main():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(REPO))
    class ReuseTCPServer(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
    with ReuseTCPServer(("127.0.0.1", PORT), handler) as httpd:
        worker = threading.Thread(target=httpd.serve_forever, daemon=True)
        worker.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(headless=True, args=["--no-sandbox"])
                try:
                    for name, target in PAGES.items():
                        for device, dimensions in VIEWPORTS.items():
                            try:
                                run_case(browser, name, target, device, dimensions)
                            except Exception as error:
                                RESULTS.append({"page": name, "viewport": device, "status": "fail",
                                                "error": str(error)})
                    print(json.dumps(RESULTS, ensure_ascii=False, indent=2))
                finally:
                    browser.close()
        finally:
            httpd.shutdown()
    (OUT / "reading-qa-results.json").write_text(json.dumps(RESULTS, indent=2), encoding="utf-8")
    failures = [row for row in RESULTS if row["status"] != "pass"]
    if failures:
        raise SystemExit(f"{len(failures)} out of {len(RESULTS)} reading UI checks failed")


if __name__ == "__main__":
    main()
