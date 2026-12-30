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
    for p in sorted(web.glob(f"{kind}-??.html")):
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
        id_list=re.findall(r'\bid="([^"]+)"',text)
        ids=set(id_list)
        assert len(id_list)==len(ids),(p,"duplicate IDs")
        section_ids=re.findall(r'<article class="page" id="([^"]+)"',text)
        toc=re.search(r'<nav aria-label="Contents">([\s\S]*?)</nav>',text)[1]
        assert re.findall(r'href="#([^"]+)"',toc)==section_ids,(p,"TOC targets")
        assert all(a in ids for a in re.findall(r'href="#([^"]+)"',text)),p
    assert actual==expected,(kind,len(actual),len(expected))
assert tot=={"sections":324,"math":3014,"figures":179},tot
for topic, kind, n_sections, n_math in (("02","guide",17,129),("02","workbook",12,8),("03","guide",23,160),("03","workbook",18,2),("04","guide",29,457),("04","workbook",24,101)):
    en=(web/f"{kind}-{topic}.html").read_text()
    vi=(web/f"{kind}-{topic}-vi.html").read_text()
    extract=lambda x:[html.unescape(t) for t in re.findall(r'data-tex="([^"]*)"',x)]
    assert len(extract(vi))==n_math and extract(vi)==extract(en),kind
    section_ids=re.findall(r'<article class="page" id="([^"]+)"',vi)
    assert len(section_ids)==n_sections,kind
    ids=re.findall(r'\bid="([^"]+)"',vi)
    assert len(ids)==len(set(ids)),kind
    toc=re.search(r'<nav aria-label="Mục lục">([\s\S]*?)</nav>',vi)[1]
    assert re.findall(r'href="#([^"]+)"',toc)==section_ids,kind
    assert all(a in ids for a in re.findall(r'href="#([^"]+)"',vi)),kind
    assert f'href="{kind}-{topic}-vi.html"' in en and f'href="{kind}-{topic}.html"' in vi
    tot["vi_sections"]+=n_sections;tot["vi_math"]+=n_math
assert tot["vi_sections"]==123 and tot["vi_math"]==857,tot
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
                if not p.name.endswith("-vi.html"):
                    assert page.locator("article.page details summary").first.is_visible()
                if p.name=="guide-02.html":
                    assert page.locator('a[href="guide-02-vi.html"]').first.is_visible()
                    page.screenshot(path=str(out/f"cambridge-{width}.png"))
                if p.name=="guide-02-vi.html":
                    assert page.locator("article.page").count()==17
                    page.locator('nav[aria-label="Mục lục"] a[href="#p17"]').click()
                    assert page.evaluate("location.hash")== "#p17"
                    page.screenshot(path=str(out/f"cambridge-vi-{width}.png"))
                if p.name=="workbook-02-vi.html":
                    assert page.locator("textarea").count()==11
                if p.name=="workbook-03-vi.html":
                    assert page.locator("textarea").count()==17
                if p.name=="workbook-04-vi.html":
                    assert page.locator("textarea").count()==23
                if p.name=="guide-04-vi.html":
                    assert page.locator("article.page").count()==29
                    page.wait_for_function("window.MathJax && MathJax.startup && MathJax.startup.document && document.querySelector('mjx-container')",timeout=30000)
                    page.evaluate("MathJax.startup.promise")
                    assert page.locator("mjx-merror").count()==0,(p,width,"MathJax error")
                    assert page.locator("mjx-container").count()>=457,(p,width,"formula rendering")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(p,width,"after math rendering")
                    page.locator('nav[aria-label="Mục lục"] a[href="#p29"]').click()
                    assert page.evaluate("location.hash")=="#p29"
                    page.screenshot(path=str(out/f"cambridge-04-vi-{width}.png"))
                if p.name in ("guide-03.html","guide-03-vi.html"):
                    page.wait_for_function("window.MathJax && MathJax.startup && MathJax.startup.document && document.querySelector('mjx-container')",timeout=30000)
                    page.evaluate("MathJax.startup.promise")
                    assert page.locator("mjx-merror").count()==0,(p,width,"MathJax error")
                    assert page.locator("mjx-container").count()>=160,(p,width,"formula rendering")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(p,width,"after math rendering")
                    if "-vi" in p.name:
                        assert page.locator("article.page").count()==23
                        page.locator('nav[aria-label="Mục lục"] a[href="#p23"]').click()
                        assert page.evaluate("location.hash")=="#p23"
                        page.screenshot(path=str(out/f"cambridge-03-vi-{width}.png"))
                    else:
                        image=page.locator(".diagram img").first
                        image.scroll_into_view_if_needed()
                        page.wait_for_function("document.querySelector('.diagram img')?.complete && document.querySelector('.diagram img').naturalWidth > 0",timeout=10000)
            assert not errors,errors
        browser.close()
finally:server.shutdown()
(out/"cambridge-v21.json").write_text(json.dumps(dict(tot),indent=2))
print("Cambridge V2.1 source, formula, figure, anchor and responsive layout checks passed",tot)
