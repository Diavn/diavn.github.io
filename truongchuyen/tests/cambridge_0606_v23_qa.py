from pathlib import Path
from fractions import Fraction
import html,re,json,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path("truongchuyen/quocte/add-math-v23")
src=json.loads((root/"chapter-source.json").read_text())["sections"]
assert len(src)==6
def tokens(s): return re.findall(r"\$([^$]+)\$",s)
def extract(s): return [html.unescape(x) for x in re.findall(r'data-tex="([^"]*)"',s)]
for section in src:
    for kind,en,vi in section["blocks"]:
        assert tokens(en)==tokens(vi),section["id"]
for mode in ("guide","workbook"):
    sections=src if mode=="guide" else src[1:]
    for lang,idx in (("en",1),("vi",2)):
        name=mode+"-14"+("-vi" if lang=="vi" else "")+".html"
        h=(root/name).read_text()
        expected=[t for s in sections for b in s["blocks"] if mode=="guide" or b[0]=="question" for t in tokens(b[idx])]
        assert extract(h)==expected,name
        ids=re.findall(r'\bid="([^"]+)"',h)
        assert len(ids)==len(set(ids)),name
        assert all(t in ids for t in re.findall(r'href="#([^"]+)"',h)),name
        assert re.findall(r'<article class="page" id="([^"]+)"',h)==["p"+str(i+1) for i in range(len(sections))]
        for uri in re.findall(r'href="([^"]+)"',h):
            target,sep,anchor=uri.partition("#")
            if target:
                p=root/target
                assert p.is_file(),(name,uri)
                if anchor: assert 'id="'+anchor+'"' in p.read_text(),(name,uri)
        for section in sections:
            if "case" in section: assert 'id="'+section["case"]+'"' in h
        assert h.count("class=\"practice-solutions\"")== (5 if mode=="guide" else 0)
assert "add-math-v23/index.html" in (root.parent/"igcse-add-math.html").read_text()
manifest=json.loads(Path("truongchuyen/books/chapter-manifest.json").read_text())
assert manifest["revision"]=="2.3"
assert manifest["pilot_0606"]["readers"]==4
assert len(manifest["derived_web_readers"])==12
# Independently evaluate exact mathematical results in the five authored cases.
s=lambda t:t**3-6*t**2+9*t
d=lambda t:3*t*t-12*t+9
dd=lambda t:6*t-12
assert [(x,s(x),d(x),dd(x)) for x in (1,3)]==[(1,4,0,-6),(3,0,0,6)]
assert [d(x)>0 for x in (0,2,4)]==[True,False,True]
assert 1**2+2*1==3 and 2*1+2==4 and 4*Fraction(-1,4)==-1
assert 4*1-1==3 and 3-Fraction(1,4)*(1-1)==3
assert all(3*x*x>0 for x in (-1,1)) and 4*(-1)**3<0<4*1**3
assert 6*(-1)<0<6*1 and 0**4<1**4
assert [s(t) for t in (0,1,3,4)]==[0,4,0,4]
assert sum(abs(s(b)-s(a)) for a,b in zip((0,1,3),(1,3,4)))==12
assert s(4)-s(0)==4
assert [(x,x**3-3*x,3*x*x-3,6*x) for x in (-1,1)]==[(-1,2,0,-6),(1,-2,0,6)]
assert -4*(-2)-4==(-2)**2 and 2*(-2)==-4
# Targeted independent checks of bounds and growth examples.
assert Fraction("146.25")/Fraction("6.5")==Fraction("22.5")
assert Fraction("13.5")/Fraction("12.5")==Fraction("1.08")
assert 790-505==285
out=Path("book-studio-qa");out.mkdir(exist_ok=True)
server=ThreadingHTTPServer(("127.0.0.1",0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
actual=[]
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        for width in (390,768,1365):
            for name in ("guide-14.html","guide-14-vi.html","workbook-14.html","workbook-14-vi.html"):
                url=f"http://127.0.0.1:{server.server_port}/{root.as_posix()}/{name}"
                page=browser.new_page(viewport={"width":width,"height":900})
                errors=[]
                page.on("pageerror",lambda error:errors.append(str(error)))
                assert page.goto(url).ok
                page.wait_for_function("window.MathJax && MathJax.startup && document.querySelector('mjx-container')",timeout=30000)
                page.evaluate("MathJax.startup.promise")
                assert page.locator("mjx-merror").count()==0,name
                assert page.locator("textarea").count()==5
                page.locator("textarea").first.fill("QA working")
                assert page.locator("textarea").first.input_value()=="QA working"
                if name.startswith("guide"):
                    solution=page.locator(".practice-solutions").first
                    assert solution.get_attribute("open") is None
                    solution.locator("summary").click()
                    assert solution.get_attribute("open") is not None
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(name,width)
                search=page.locator("#reader-search")
                search.fill("not-a-real-heading-123")
                assert page.locator("nav li:visible").count()==0
                search.fill("")
                assert page.locator("nav li:visible").count()==(6 if name.startswith("guide") else 5)
                page.locator("nav li a").last.click()
                assert page.evaluate("location.hash")==("#p6" if name.startswith("guide") else "#p5")
                page.screenshot(path=str(out/f"0606-v23-{name[:-5]}-{width}.png"))
                companion=page.locator("article.page").last.locator('[data-role="companion"]')
                companion.click()
                assert page.evaluate("location.hash")=="#case0606d05"
                assert page.locator("#case0606d05").count()==1
                assert not errors,errors
                actual.append([name,width])
                page.close()
        browser.close()
finally: server.shutdown()
(out/"0606-v23.json").write_text(json.dumps({"responsive_cases":actual,"authoring_sections":6,"practice_cases":5,"status":"passed"},indent=2))
print("0606 V2.3 bilingual formula, arithmetic, navigation and responsive checks passed")
