"""Read-only V-TALENT browser acceptance test.
Run from repo root: python -m pip install playwright; python -m playwright install chromium
python tainangviet/qa/browser_acceptance.py --base http://127.0.0.1:8000
Serve repo root separately: python -m http.server 8000
No contact submissions, no learner data. Reports actual checks; exit 1 on failure.
"""
import argparse, json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument("--base",default="http://127.0.0.1:8000")
ap.add_argument("--report",default="vt-browser-report.json")
args=ap.parse_args()
base=args.base.rstrip("/")
checks=[]
def check(name,condition):
    checks.append({"check":name,"pass":bool(condition)})
def safe(name,fn):
    try: check(name,fn())
    except Exception as ex: checks.append({"check":name,"pass":False,"error":str(ex)})
portal=["","v1.2b/overview.html","v1.2b/pathways.html","v1.2b/library.html","v1.2b/programme.html","v1.2b/assessment.html","v1.2b/handbook.html","v1.2b/diagrams.html","v1.2b/energy.html","v1.2b/microclimate.html","v1.2b/labs.html","v1.2b/curriculum-alignment.html"]+["v1.2b/lesson-%02d.html"%i for i in range(1,13)]+["v1.2b/index.html"]
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    version=browser.version
    for width in (360,768,1440):
        ctx=browser.new_context(viewport={"width":width,"height":900})
        page=ctx.new_page()
        page.set_default_timeout(5000)
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        for path in portal:
            for lang in ("vi","en"):
                tag=f"{width}:{lang}:{path or 'home'}"
                try:
                    response=page.goto(base+"/tainangviet/"+path+"?lang="+lang,wait_until="load",timeout=15000)
                    check(tag+":HTTP",response is not None and response.ok)
                    check(tag+":lang",page.locator("html").get_attribute("lang")==lang)
                    check(tag+":paired visibility",page.locator("[data-"+lang+"]:visible").count()>0 and page.locator("[data-"+("vi" if lang=="en" else "en")+"]:visible").count()==0)
                    check(tag+":overflow",page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"))
                    check(tag+":lang button",page.locator('[data-language="'+lang+'"]').get_attribute("aria-pressed")=="true")
                except Exception as ex: checks.append({"check":tag,"pass":False,"error":str(ex)})
        try:
            page.goto(base+"/tainangviet/?lang=vi")
            page.locator('[data-language="en"]').click()
            check(f"{width}:toggle URL","lang=en" in page.url)
            page.reload()
            check(f"{width}:reload EN",page.locator("html").get_attribute("lang")=="en")
            page.locator('nav a[href*="library.html"]').first.click()
            check(f"{width}:library EN","lang=en" in page.url and page.locator("html").get_attribute("lang")=="en")
            page.locator('a[href*="lesson-01.html"]').first.click()
            check(f"{width}:lesson EN","lang=en" in page.url and page.locator("html").get_attribute("lang")=="en")
            page.goto(base+"/tainangviet/v1.2b/labs.html?lang=en")
            def fill(d):
                for k,v in d.items(): page.locator("#"+k).fill(str(v))
            check(f"{width}:energy default","5.714" in page.locator("#eo").inner_text())
            check(f"{width}:thermal default","1.896 K" in page.locator("#ho").inner_text())
            fill({"cap":24,"eta":1,"days":1,"pa":0.5,"ps":2})
            check(f"{width}:negative slope","16.000 ≤ t ≤ 24.000" in page.locator("#eo").inner_text())
            fill({"cap":10,"eta":0.8,"days":3,"pa":0.5,"ps":0.15})
            check(f"{width}:infeasible",page.locator("#eo").inner_text()=="No feasible schedule")
            page.locator("#cap").fill("")
            check(f"{width}:invalid",page.locator("#eo").inner_text()=="Invalid input")
            page.locator('[data-language="vi"]').click()
            check(f"{width}:localized invalid",page.locator("#eo").inner_text()=="Dữ liệu không hợp lệ")
            fill({"q":0.12,"g":0.04,"c":4,"t":100,"x0":5})
            check(f"{width}:nonzero initial bias","3.736 K" in page.locator("#ho").inner_text())
            fill({"q":0,"x0":0})
            check(f"{width}:equilibrium","không áp dụng" in page.locator("#ho").inner_text())
            check(f"{width}:paired mean","2.333 K" in page.locator("#paired-result").inner_text())
            page.locator("#sun1").fill("")
            check(f"{width}:paired missing","n = 2/3" in page.locator("#paired-result").inner_text())
            page.locator("#logic-rh").fill("150")
            check(f"{width}:logic invalid",page.locator("#logic-result").inner_text().startswith("INVALID"))
            page.locator("#logic-rh").fill("69")
            page.locator("#logic-op").select_option("OR")
            check(f"{width}:logic OR",page.locator("#logic-result").inner_text().startswith("FLAG"))
            check(f"{width}:prediction default","MAE = 1.000" in page.locator("#prediction-result").inner_text())
            page.locator("#obs0").fill("")
            check(f"{width}:prediction missing",page.locator("#prediction-result").inner_text()=="Dữ liệu không hợp lệ")
            check(f"{width}:water default","Thiếu: 7.000 L" in page.locator("#water-result").inner_text())
            page.locator("#rain2").fill("25")
            check(f"{width}:water overflow","Tràn: 5.000 L" in page.locator("#water-result").inner_text())
            page.locator("#water-start").fill("25")
            check(f"{width}:water invalid",page.locator("#water-result").inner_text()=="Dữ liệu không hợp lệ")
            check(f"{width}:contact contract","topic=TAINANGVIET&lang=vi#inquiry" in page.locator("[data-contact]").first.get_attribute("href"))
        except Exception as ex: checks.append({"check":f"{width}:flow","pass":False,"error":str(ex)})
        check(f"{width}:no JS page errors",not errors)
        if errors: checks.append({"check":f"{width}:error details","pass":False,"errors":errors})
        ctx.close()
    browser.close()
report={"browser":version,"base":base,"passed":sum(c["pass"] for c in checks),"total":len(checks),"checks":checks}
Path(args.report).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
print(json.dumps({k:v for k,v in report.items() if k!="checks"},ensure_ascii=False))
sys.exit(0 if report["passed"]==report["total"] else 1)
