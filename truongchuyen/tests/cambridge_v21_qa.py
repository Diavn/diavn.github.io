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
# V2.1d: complete Topic 05: exact source, formula, figure and table parity.
for kind,n_sections,n_math,n_fig in (("guide",61,1073,61),("workbook",56,451,43)):
    en=(web/f"{kind}-05.html").read_text()
    vi=(web/f"{kind}-05-vi.html").read_text()
    extract=lambda x:[html.unescape(t) for t in re.findall(r'data-tex="([^"]*)"',x)]
    source=lambda x:re.findall(r'<summary>Exact original LaTeX / LaTeX gốc</summary><pre>([\s\S]*?)</pre>',x)
    assert len(extract(vi))==n_math and extract(vi)==extract(en)
    assert len(source(vi))==n_sections and source(vi)==source(en)
    ids=re.findall(r'\bid="([^"]+)"',vi)
    sections=re.findall(r'<article class="page" id="([^"]+)"',vi)
    assert len(ids)==len(set(ids)) and len(sections)==n_sections
    assert all(a in ids for a in re.findall(r'href="#([^"]+)"',vi))
    toc=re.search(r'<nav aria-label="Mục lục">([\s\S]*?)</nav>',vi)[1]
    assert re.findall(r'href="#([^"]+)"',toc)==sections
    images=re.findall(r'<img src="(figures/[^"]+)"',vi)
    assert len(images)==n_fig and all((web/x).is_file() for x in images)
    assert images==re.findall(r'<img src="(figures/[^"]+)"',en)
    assert f'href="{kind}-05-vi.html"' in en and f'href="{kind}-05.html"' in vi
    assert re.findall(r"<table[\s\S]*?</table>",vi)==re.findall(r"<table[\s\S]*?</table>",en)
    assert "qa-note" in en and "qa-note" in vi
    tot["vi_topic05_sections"]+=n_sections;tot["vi_topic05_math"]+=n_math;tot["vi_topic05_figures"]+=n_fig

# V2.1e: complete Topic 06: exact source, formula, figure and table parity.
for kind,n_sections,n_math,n_fig in (("guide",15,144,10),("workbook",10,17,9)):
    en=(web/f"{kind}-06.html").read_text()
    vi=(web/f"{kind}-06-vi.html").read_text()
    extract=lambda x:[html.unescape(t) for t in re.findall(r'data-tex="([^"]*)"',x)]
    source=lambda x:re.findall(r'<summary>Exact original LaTeX / LaTeX gốc</summary><pre>([\s\S]*?)</pre>',x)
    assert len(extract(vi))==n_math and extract(vi)==extract(en)
    assert len(source(vi))==n_sections and source(vi)==source(en)
    ids=re.findall(r'\bid="([^"]+)"',vi)
    sections=re.findall(r'<article class="page" id="([^"]+)"',vi)
    assert len(ids)==len(set(ids)) and len(sections)==n_sections
    assert all(a in ids for a in re.findall(r'href="#([^"]+)"',vi))
    toc=re.search(r'<nav aria-label="Mục lục">([\s\S]*?)</nav>',vi)[1]
    assert re.findall(r'href="#([^"]+)"',toc)==sections
    images=re.findall(r'<img src="(figures/[^"]+)"',vi)
    assert len(images)==n_fig and all((web/x).is_file() for x in images)
    assert images==re.findall(r'<img src="(figures/[^"]+)"',en)
    assert f'href="{kind}-06-vi.html"' in en and f'href="{kind}-06.html"' in vi
    assert re.findall(r"<table[\s\S]*?</table>",vi)==re.findall(r"<table[\s\S]*?</table>",en)
    tot["vi_topic06_sections"]+=n_sections;tot["vi_topic06_math"]+=n_math;tot["vi_topic06_figures"]+=n_fig

# V2.1f: complete Topic 07: exact source, formula, figure and table parity.
for kind,n_sections,n_math,n_fig in (("guide",32,364,27),("workbook",27,108,26)):
    en=(web/f"{kind}-07.html").read_text()
    vi=(web/f"{kind}-07-vi.html").read_text()
    extract=lambda x:[html.unescape(t) for t in re.findall(r'data-tex="([^"]*)"',x)]
    source=lambda x:re.findall(r'<summary>Exact original LaTeX / LaTeX gốc</summary><pre>([\s\S]*?)</pre>',x)
    assert len(extract(vi))==n_math and extract(vi)==extract(en)
    assert len(source(vi))==n_sections and source(vi)==source(en)
    ids=re.findall(r'\bid="([^"]+)"',vi)
    sections=re.findall(r'<article class="page" id="([^"]+)"',vi)
    assert len(ids)==len(set(ids)) and len(sections)==n_sections
    assert all(a in ids for a in re.findall(r'href="#([^"]+)"',vi))
    toc=re.search(r'<nav aria-label="Mục lục">([\s\S]*?)</nav>',vi)[1]
    assert re.findall(r'href="#([^"]+)"',toc)==sections
    images=re.findall(r'<img src="(figures/[^"]+)"',vi)
    assert len(images)==n_fig and all((web/x).is_file() for x in images)
    assert images==re.findall(r'<img src="(figures/[^"]+)"',en)
    assert f'href="{kind}-07-vi.html"' in en and f'href="{kind}-07.html"' in vi
    assert re.findall(r"<table[\s\S]*?</table>",vi)==re.findall(r"<table[\s\S]*?</table>",en)
    tot["vi_topic07_sections"]+=n_sections;tot["vi_topic07_math"]+=n_math;tot["vi_topic07_figures"]+=n_fig


# V2.2a: per-section source parity, exact figures, and bidirectional navigation.
from urllib.parse import urlsplit
def sections(value):
    return dict(re.findall(r'<article class="page" id="(p\d+)">([\s\S]*?)</article>',value))
def extracts(value):
    return (
        re.findall(r'<summary>Exact original LaTeX / LaTeX gốc</summary><pre>([\s\S]*?)</pre>',value),
        re.findall(r'data-tex="([^"]*)"',value),
        re.findall(r'<img src="(figures/[^"]+)"',value),
    )
def action(body,role):
    return re.search(r'<a href="([^"]+)"[^>]* data-role="'+role+r'"',body)[1]
readers={p.name:p.read_text() for p in [*web.glob("guide-*.html"),*web.glob("workbook-*.html")]}
assert len(readers)==24
for name,value in readers.items():
    pages=sections(value)
    vi=name.endswith("-vi.html")
    counterpart=name.replace("-vi.html",".html") if vi else name.replace(".html","-vi.html")
    companion=name.replace("guide-","workbook-") if name.startswith("guide-") else name.replace("workbook-","guide-")
    opposite=sections(readers[counterpart])
    assert list(pages)==list(opposite),name
    for i,(pid,body) in enumerate(pages.items(),1):
        assert extracts(body)==extracts(opposite[pid]),(name,pid,"section parity")
        assert len(extracts(body)[0])==1,(name,pid,"exact source")
        assert action(body,"language")==counterpart+"#"+pid
        assert action(body,"contents")=="#reader-contents"
        assert action(body,"previous")==f"#p{i-1}" if i>1 else 'data-role="previous"' not in body
        assert action(body,"next")==f"#p{i+1}" if i<len(pages) else 'data-role="next"' not in body
        anchor=next((x for x in re.findall(r'<span id="((?:case|ix)[^"]+)"',body) if f'id="{x}"' in readers[companion]),None)
        assert action(body,"companion")==companion+("#"+anchor if anchor else "")
    for href in re.findall(r'href="([^"]*#[^"]+)"',value):
        target=urlsplit(href)
        if not target.path or target.path in readers:
            dest=readers[target.path] if target.path else value
            assert target.fragment in re.findall(r'\bid="([^"]+)"',dest),(name,href)
print("V2.2a exact source, formula, figure and navigation parity: 324 bilingual section pairs")


# V2.2b: glossary provenance and self-study acceptance.
glossary=(web/"glossary.html").read_text()
catalog=json.loads((web/"glossary-data.json").read_text())
assert len(catalog["topics"])==6
terms=[(topic["id"],term) for topic in catalog["topics"] for term in topic["terms"]]
assert len(terms)==58 and len({term["id"] for _,term in terms})==58
for topic,term in terms:
    assert f'id="{term["id"]}"' in glossary
    for lang in ("","-vi"):
        target=f'guide-{topic}{lang}.html#{term["section"]}'
        assert f'href="{target}"' in glossary
        file,anchor=target.split("#")
        assert anchor in sections(readers[file])
    for key in ("english","vietnamese","definitionEn","definitionVi"):
        assert term[key].strip()
for name,value in readers.items():
    topic=name.split("-")[1].split(".")[0]
    assert f'href="glossary.html#topic-{topic}"' in value
    if name.startswith("guide-"):
        p4=sections(value)["p4"]
        assert '<details class="practice-solutions">' in p4 and '<textarea ' in p4
    else:
        for body in sections(value).values():
            if re.search(r'<span id="case[^"]+"',body):
                assert '<textarea ' in body and ("not saved" in body or "không tự lưu" in body),name
print("V2.2b glossary: 58 entries, 116 valid section links; practice and workbook fields verified")

# Recompute the 18 independent practice answers (one check per question).
from fractions import Fraction as Q
from math import acos,asin,cos,radians,degrees,isclose
practice_checks = [
    ("02.1", Q("6.40")-Q(".005")==Q("6.395") and Q("6.40")+Q(".005")==Q("6.405")),
    ("02.2",Q("7.5")*Q("4.5")==Q("33.75") and Q("8.5")*Q("5.5")==Q("46.75")),
    ("02.3",Q(125)/Q("1.95")==Q(2500,39) and round(float(Q(2500,39)),5)==64.10256),
    ("03.1",800*Q("1.05")**2-800==82),
    ("03.2",1452/Q("1.1")**2==1200),
    ("03.3",1000*Q("1.1")**3==1331),
    ("04.1",Q(1,3)**2==Q(1,9) and 3**3==27),
    ("04.2",all((2*Q(a)**3/Q(b))**2==4*Q(a)**6/Q(b)**2 for a in (-2,0,3) for b in (-3,2))),
    ("04.3",4**6==8**4 and 2*5+2==3*5-3),
    ("05.1",2*4-7==1),
    ("05.2",all(x*x-6*x+5==(x-3)**2-4 for x in range(-10,11))),
    ("05.3",all(x*x-6*x+5==5 for x in (0,6))),
    ("06.1",180-Q(360,10)==144),
    ("06.2",Q(360,180-155)==Q(72,5) and Q(72,5).denominator!=1),
    ("06.3",180*(5-2)-sum([100,110,95,125])==110),
    ("07.1",isclose(5**2+8**2-2*5*8*cos(radians(60)),49)),
    ("07.2",round(degrees(acos((7**2+8**2-9**2)/(2*7*8))),1)==73.4),
    ("07.3",round(degrees(asin(.8)),2)==53.13 and 180-30-(180-degrees(asin(.8)))>0)
]
assert len(practice_checks)==18
for name,passed in practice_checks: assert passed,name
print("V2.2b independent practice: 18 recalculated checks passed")

from fractions import Fraction as F
def line(p,q):
    m=F(q[1]-p[1],q[0]-p[0]); return m,p[1]-m*p[0]
def at(l,x): return l[0]*x+l[1]
def mid(p,q): return tuple(F(a+b,2) for a,b in zip(p,q))
def norm(p,m): return -1/m,p[1]+p[0]/m
def intersect(a,b):
    x=(b[1]-a[1])/(a[0]-b[0]); return x,at(a,x)
checks=[
("p1 parabola crossings", all(x*x+2*x==3 for x in [-3,1]) and (-1)**2+2*(-1)==-1),
("p2 slope and intercept", line((-1,13),(3,1))==(-3,10)),
("p3 line intersection",intersect((F(-1),7),(F(2),1))==(2,5)),
("p3 parabola roots and vertex", all(x*x+3*x-4==0 for x in [-4,1]) and F(-3,2)**2+3*F(-3,2)-4==F(-25,4)),
("p4 practice line",at((2,-7),4)==1),
("p4 practice parabola",3**2-6*3+5==-4 and all(x*x-6*x+5==5 for x in [0,6])),
("p5 quadratic equivalent forms",all(2*x*x-8*x+6==2*(x-1)*(x-3)==2*(x-2)**2-2 for x in range(-4,8))),
("p7 parallelogram",mid((-7,5),(3,3))==mid((-1,1),(-3,7))),
("p8 rectangle and crossing", (4+F(7,2),5-2)==(F(15,2),3) and (F(15,2)+2,3+F(7,2))==(F(19,2),F(13,2)) and intersect((F(2),-5),(F(0),3))==(4,3)),
("p9 lines",line((-1,13),(3,1))==(-3,10) and line((5,7),(9,-1))==(-2,17)),
("p10 slopes",line((2,-2),(3,10))==(12,-26) and 3*0-8*F(5,2)+20==0),
("p11 midpoint run",F(12+27,2)==F(39,2) and F(15,5)==3 and F(-1,2)*2==-1),
("p12 perpendicular",line((3,16),(8,31))==(3,7) and F(1,2)*(-2)==-1 and F(4,3)*F(-3,4)==-1),
("p13 intercept and normal",at((5,12),F(-12,5))==0 and norm((0,6),F(-5))==(F(1,5),6)),
("p14-15 line",line((-6,5),(-2,-3))==(-2,-7) and norm((0,0),F(-2))==(F(1,2),0)),
("p16 distance and normal",(-12)**2+6**2==180 and norm((-1,3),F(-1,2))==(2,5)),
("p17 graph and normal",line((0,2),(4,-1))==(F(-3,4),2) and norm((12,-7),F(-3,4))==(F(4,3),-23)),
("p18 integer coefficients",norm((1,3),F(-5))==(F(1,5),F(14,5)) and norm(mid((6,1),(2,7)),F(-3,2))==(F(2,3),F(4,3))),
("p19 bisector",norm(mid((1,7),(4,1)),F(-2))==(F(1,2),F(11,4))),
("p20 parallel and bisector",at((F(-5,6),4),6)==-1 and norm(mid((-3,8),(9,-2)),F(-5,6))==(F(6,5),F(-3,5))),
("p21 endpoint",mid((2,3),(22,11))==(12,7) and norm((12,7),F(2,5))==(F(-5,2),37)),
("p22 bisector",norm(mid((5,-1),(13,15)),F(2))==(F(-1,2),F(23,2))),
("p23 perpendicular",norm((1,-2),F(-3,2))==(F(2,3),F(-8,3)) and norm((2,3),F(-1,2))==(2,-1)),
("p24 rhombus",line((-3,10),(4,-4))==(-2,4) and norm(mid((-3,10),(4,-4)),F(-2))==(F(1,2),F(11,4)) and 7**2+14**2==245),
("p25 kite and crossing",norm((-2,-5),F(4))==(F(-1,4),F(-11,2)) and intersect((F(1,3),1),(F(-3),9))==(F(12,5),F(9,5))),
("p26 perpendicular foot",intersect(line((2,3),(6,5)),norm((2,F(11,2)),F(1,2)))==(3,F(7,2)) and -1*4+2*2==0)]
for label,ok in checks: assert ok,label
print(f"Topic 05 theory and straight lines: {len(checks)} exact arithmetic checks passed (not visual QA)")

import runpy
runpy.run_path('truongchuyen/tests/cambridge_v21d_graph_audit.py')
runpy.run_path('truongchuyen/tests/cambridge_v21e_polygon_audit.py')
runpy.run_path('truongchuyen/tests/cambridge_v21f_trig_audit.py')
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
            assert page.goto(base+"glossary.html",wait_until="domcontentloaded").ok
            assert page.locator(".glossary-row").count()==58
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            page.locator("#glossary-search").fill("he so goc")
            assert page.locator(".glossary-row:visible").count()>=1
            assert page.get_by_text("gradient / slope",exact=True).is_visible()
            assert page.locator(".glossary-row:visible").count()<58
            page.locator("#glossary-search").fill("zzznomatchzzz")
            assert page.locator(".glossary-row:visible").count()==0
            page.locator(".reader-filter button").click()
            assert page.locator(".glossary-row:visible").count()==58
            page.screenshot(path=str(out/f"cambridge-glossary-{width}.png"))

            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
            for p in sorted(web.glob("guide-*.html"))+sorted(web.glob("workbook-*.html")):
                assert page.goto(base+p.name,wait_until="domcontentloaded").ok
                assert page.locator("article.page").count()>0
                page.locator("#reader-search").wait_for()
                assert page.locator(".section-actions").count()==page.locator("article.page").count()
                if p.name.startswith("guide-"):
                    solution=page.locator("#p4 .practice-solutions")
                    assert solution.count()==1 and solution.get_attribute("open") is None
                    field=page.locator("#p4 textarea")
                    field.fill("QA: attempted independently")
                    assert field.input_value()=="QA: attempted independently"
                    solution.locator("summary").click()
                    assert solution.get_attribute("open") is not None
                    solution.locator("summary").click()
                    assert solution.get_attribute("open") is None
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
                elif p.name.startswith("workbook-"):
                    assert page.locator("textarea").count()>0

                if p.name in ("guide-02-vi.html","guide-07-vi.html"):
                    query="r-h/2" if p.name=="guide-02-vi.html" else "goc tu"
                    target="#p1" if p.name=="guide-02-vi.html" else "#p9"
                    page.locator("#reader-search").fill(query)
                    assert page.locator(f'nav a[href="{target}"]').is_visible()
                    assert page.locator("nav li:visible").count()<page.locator("nav li").count()
                    page.locator(".reader-filter button").click()
                    assert page.locator("nav li:visible").count()==page.locator("nav li").count()
                if p.name in ("guide-02-vi.html","guide-03-vi.html","guide-04-vi.html"):
                    image=page.locator(".diagram img").first
                    image.scroll_into_view_if_needed()
                    assert image.evaluate("(img) => img.decode().then(()=>img.naturalWidth > 0)")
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
                if p.name in ("guide-05-vi.html","workbook-05-vi.html"):
                    expected=(61,1073,61) if p.name.startswith("guide") else (56,451,43)
                    assert page.locator("article.page").count()==expected[0]
                    page.wait_for_function("window.MathJax && MathJax.startup && MathJax.startup.document && document.querySelector('mjx-container')",timeout=30000)
                    page.evaluate("MathJax.startup.promise")
                    assert page.locator("mjx-merror").count()==0,(p,width)
                    assert page.locator("mjx-container").count()>=expected[1],(p,width)
                    assert page.locator(".diagram img").count()==expected[2]
                    for image in page.locator(".diagram img").all():
                        image.scroll_into_view_if_needed()
                        assert image.evaluate("(img) => img.decode().then(()=>img.naturalWidth > 0)")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(p,width)
                    if p.name.startswith("workbook"):
                        assert page.locator("textarea").count()==53
                    page.locator(f'nav[aria-label="Mục lục"] a[href="#p{expected[0]}"]').click()
                    assert page.evaluate("location.hash")==f"#p{expected[0]}"
                    page.screenshot(path=str(out/f"cambridge-05-{p.stem}-{width}.png"))
                if p.name in ("guide-06-vi.html","workbook-06-vi.html"):
                    expected=(15,144,10) if p.name.startswith("guide") else (10,17,9)
                    assert page.locator("article.page").count()==expected[0]
                    page.wait_for_function("window.MathJax && MathJax.startup && MathJax.startup.document && document.querySelector('mjx-container')",timeout=30000)
                    page.evaluate("MathJax.startup.promise")
                    assert page.locator("mjx-merror").count()==0,(p,width)
                    assert page.locator("mjx-container").count()>=expected[1],(p,width)
                    assert page.locator(".diagram img").count()==expected[2]
                    for image in page.locator(".diagram img").all():
                        image.scroll_into_view_if_needed()
                        assert image.evaluate("(img) => img.decode().then(()=>img.naturalWidth > 0)")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(p,width)
                    if p.name.startswith("workbook"):
                        assert page.locator("textarea").count()==9
                    page.locator(f'nav[aria-label="Mục lục"] a[href="#p{expected[0]}"]').click()
                    assert page.evaluate("location.hash")==f"#p{expected[0]}"
                    page.screenshot(path=str(out/f"cambridge-06-{p.stem}-{width}.png"))
                if p.name in ("guide-07-vi.html","workbook-07-vi.html"):
                    expected=(32,364,27) if p.name.startswith("guide") else (27,108,26)
                    assert page.locator("article.page").count()==expected[0]
                    page.wait_for_function("window.MathJax && MathJax.startup && MathJax.startup.document && document.querySelector('mjx-container')",timeout=30000)
                    page.evaluate("MathJax.startup.promise")
                    assert page.locator("mjx-merror").count()==0,(p,width)
                    assert page.locator("mjx-container").count()>=expected[1],(p,width)
                    assert page.locator(".diagram img").count()==expected[2]
                    for image in page.locator(".diagram img").all():
                        image.scroll_into_view_if_needed()
                        assert image.evaluate("(img) => img.decode().then(()=>img.naturalWidth > 0)")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(p,width)
                    if p.name.startswith("workbook"):
                        assert page.locator("textarea").count()==26
                    page.locator(f'nav[aria-label="Mục lục"] a[href="#p{expected[0]}"]').click()
                    assert page.evaluate("location.hash")==f"#p{expected[0]}"
                    page.screenshot(path=str(out/f"cambridge-07-{p.stem}-{width}.png"))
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

import runpy
runpy.run_path("truongchuyen/tests/cambridge_0606_v23_qa.py")
