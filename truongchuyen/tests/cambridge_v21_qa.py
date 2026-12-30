from pathlib import Path
import html,re,json,threading
from collections import Counter
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path("truongchuyen/quocte/topics-v3"); web=root/"web"
sources={"guide":"IGCSE_0580_Topics_02_07_V3.tex","workbook":"IGCSE_0580_Workbook_02_07_V3.tex"}
tot=Counter()
def maths(s):
    s=re.sub(r"\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}","",s)
    out=[]; start=None
    for i,c in enumerate(s):
        if c!="$": continue
        k=i-1
        while k>=0 and s[k]=="\\":k-=1
        if (i-k-1)%2:continue
        if start is None:start=i
        else:out.append(s[start+1:i]);start=None
    assert start is None
    return out
for kind,source in sources.items():
    original=(root/source).read_text()
    original=original[original.index(r"\begin{document}")+len(r"\begin{document}"):original.rindex(r"\end{document}")]
    source_sections=re.split(r"(?=\\pg\{)",original)[1:]
    expected=source_sections[1:] # cover remains in original downloadable files
    actual=[]
    for p in sorted(web.glob(f"{kind}-*.html")):
        text=p.read_text()
        sections=[html.unescape(x) for x in re.findall(r"<summary>Exact original LaTeX / LaTeX gốc</summary><pre>([\s\S]*?)</pre>",text)]
        actual.extend(sections)
        formulas=[html.unescape(t) for t in re.findall(r'data-tex="([^"]*)"',text)]
        assert formulas==maths("".join(sections)),p
        tot["sections"]+=len(sections);tot["math"]+=len(formulas)
        diagrams=re.findall(r'<img src="(figures/[^"]+)"',text)
        assert len(diagrams)==sum(x.count(r"\begin{tikzpicture}") for x in sections),p
        assert all((web/x).is_file() for x in diagrams)
        tot["figures"]+=len(diagrams)
        ids=set(re.findall(r'\bid="([^"]+)"',text))
        assert all(a in ids for a in re.findall(r'href="#([^"]+)"',text)),p
    assert actual==expected,(kind,len(actual),len(expected))
assert tot=={"sections":324,"math":3014,"figures":179},tot
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{server.server_port}/"+web.as_posix()+"/"
out=Path("book-studio-qa");out.mkdir(exist_ok=True)
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        page=browser.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        for width in (390,768,1365):
            page.set_viewport_size({"width":width,"height":900})
            assert page.goto(base+"index.html",wait_until="domcontentloaded").ok
            assert page.locator("main .page").count()==6
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            for p in sorted(web.glob("guide-*.html"))+sorted(web.glob("workbook-*.html")):
                assert page.goto(base+p.name,wait_until="domcontentloaded").ok
                assert page.locator("article.page").count()>0
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(p,width)
                assert page.locator("article.page details summary").first.is_visible()
                if p.name=="guide-02.html":
                    assert page.locator("section[lang=vi]").count()==1
                    page.screenshot(path=str(out/f"cambridge-{width}.png"))
            assert not errors,errors
        browser.close()
finally:server.shutdown()
(out/"cambridge-v21.json").write_text(json.dumps(dict(tot),indent=2))
print("Cambridge V2.1 source, formula, figure, anchor and responsive layout checks passed",tot)
