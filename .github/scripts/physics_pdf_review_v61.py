from pathlib import Path
from html.parser import HTMLParser
import re, subprocess, unicodedata, sys, json, os
PUBLIC='--public' in sys.argv
REV=os.environ.get('GITHUB_SHA','local')[:12]


ROOT=Path("truongchuyen/physics")
OUT=Path("/tmp/vtalent-pdf-review")
OUT.mkdir(parents=True,exist_ok=True)
SPECS=[
("physics-math-level1-v51.html","V51",4),
("physics-mechanics-level1-v52.html","V52",8),
("physics-math-level2-v53.html","V53",6),
("physics-volume01-v61.html","V62",2),
("physics-mechanics-level2-v54.html","V54",10),
("physics-volume02-v62.html","V62",2),
("physics-volume03-v62.html","V62",2),
("physics-thermal-level2-v55.html","V55",12),
("physics-volume04-v63.html","V63",2),
("physics-electromagnetism-v56.html","V56",12),
("physics-volume05-v63.html","V63",2),
("physics-volume06-v63.html","V63",2),
("physics-waves-optics-v57.html","V57",12),
("physics-volume07-v64.html","V64",2),
("physics-volume08-v64.html","V64",2),
("physics-modern-experimental-v58.html","V58",20),
("physics-volume09-v65.html","V65",2),
("physics-volume10-v65.html","V65",2),
("physics-olympiad-compendium-v59.html","V59",6),
("physics-volume11-v66.html","V66",2)]
if PUBLIC:
    reg=json.loads((ROOT/"physics-resources-v3.json").read_text(encoding="utf-8"))
    SPECS=[(m["topic_page"],"V724N",2) for m in reg["modules"]]+[(v["candidate_page"],"V724N",2) for v in reg["master_series"]["volumes"]]
    SPECS += [("topic-eng-mat01.html","V724N",2),("topic-eng-mat02.html","V724N",2)]
    assert len(SPECS)==57 and len({x[0] for x in SPECS})==57
class Reader(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.books={}
        self.book=None
        self.tag=None
        self.buf=[]
        self.in_solutions=False
        self.section_stack=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="article" and a.get("data-book"):
            self.book=(a["data-book"],a["lang"])
            assert self.book not in self.books,self.book
            self.books[self.book]=[]
        if self.book and tag=="section":
            self.section_stack.append("solutions" in a.get("class","").split())
            self.in_solutions=any(self.section_stack)
        if self.book and tag in ("h2","h3","h4","h5","p"):
            assert self.tag is None,(self.book,tag,self.tag)
            self.tag=tag
            self.buf=[]
    def handle_data(self,data):
        if self.book and self.tag:self.buf.append(data)
    def handle_endtag(self,tag):
        if self.book and tag==self.tag:
            self.books[self.book].append((tag,"".join(self.buf).strip(),self.in_solutions))
            self.tag=None
        if self.book and tag=="section":
            assert self.section_stack
            self.section_stack.pop()
            self.in_solutions=any(self.section_stack)
        if tag=="article" and self.book:
            assert not self.section_stack
            self.book=None

SPECIAL={"&":r"\&","%":r"\%","$":r"\$","#":r"\#","_":r"\_","{":r"\{","}":r"\}","\\":r"\textbackslash{}","~":r"\textasciitilde{}","^":r"\textasciicircum{}"}
SYMBOLS={"−":"-","×":r"\ensuremath{\times}","≤":r"\ensuremath{\le}","≥":r"\ensuremath{\ge}","≈":r"\ensuremath{\approx}","≠":r"\ensuremath{\ne}","≪":r"\ensuremath{\ll}","→":r"\ensuremath{\to}","∞":r"\ensuremath{\infty}","±":r"\ensuremath{\pm}"}
for x,y in zip("⁰¹²³⁴⁵⁶⁷⁸⁹⁻","0123456789-"):SYMBOLS[x]=r"\textsuperscript{"+y+"}"
for x,y in zip("₀₁₂₃₄₅₆₇₈₉","0123456789"):SYMBOLS[x]=r"\textsubscript{"+y+"}"
SPECIAL.update(SYMBOLS)
SPECIAL.update({"⁺":r"\textsuperscript{+}","⁻":r"\textsuperscript{-}","∝":r"\ensuremath{\propto}","′":r"\ensuremath{^\prime}","ₚ":r"\textsubscript{p}","ₕ":r"\textsubscript{h}"})
SPECIAL.update({"ₓ":r"\ensuremath{_x}","ₙ":r"\ensuremath{_n}","ₖ":r"\ensuremath{_k}","ₘ":r"\ensuremath{_m}","ₛ":r"\ensuremath{_s}","ᵗ":r"\textsuperscript{t}","′":r"\ensuremath{^\prime}"})
SPECIAL.update({"≫":r"\ensuremath{\gg}","√":r"\ensuremath{\surd}","∥":r"\ensuremath{\parallel}"})
SPECIAL.update({"ℓ":r"\ensuremath{\ell}","ₜ":r"\textsubscript{t}","†":r"\ensuremath{\dagger}"})
SPECIAL.update({"∮":r"\ensuremath{\oint}"})
def prepare_figures(text, filename):
    counter=0
    def replace(m):
        nonlocal counter
        counter+=1
        svg=re.search(r"<svg\b[\s\S]*?</svg>",m[0])
        cap=re.search(r"<figcaption>([\s\S]*?)</figcaption>",m[0])
        assert svg and cap,filename
        stem=Path(filename).stem+"-figure-"+str(counter)
        src=OUT/(stem+".svg")
        dest=OUT/(stem+".pdf")
        src.write_text(svg[0],encoding="utf-8")
        subprocess.run(["rsvg-convert","-f","pdf","-o",str(dest),str(src)],check=True)
        return "<p>FIGTOKEN"+stem+"</p><p>"+cap[1]+"</p>"
    converted=re.sub(r"<figure\b[^>]*>[\s\S]*?</figure>",replace,text)
    assert counter==len(re.findall(r"<figure\b[^>]*>",text)),filename
    return converted
def fmt(s):
    # Retain authored LaTeX expressions; escape only surrounding prose.
    def prose(x):
        result=[]
        for j,piece in enumerate(re.split(r"(https?://[^\s<>]+)",x)):
            result.append(r"\url{"+piece+"}" if j%2 else "".join(SPECIAL.get(c,c) for c in piece))
        return "".join(result)
    return "".join(x if i%2 else prose(x) for i,x in enumerate(re.split(r'(\\\(.*?\\\))',s,flags=re.S)))

ID=re.compile(r"\b(?:ENG-MAT0[12]|PHY(?:104|105|(?:101|102|103|201|202|203|204|205|206|207|208|209|210)-[A-F]))-(?:(?:V\d+[A-Z]?-)?\d+\.\d+|V\d+[A-Z]-\d+)\b")
# Regression checks for legacy and lettered release IDs.
assert ID.fullmatch("PHY202-C-V722-1.1")
assert ID.fullmatch("PHY202-C-V723J-1")
assert ID.fullmatch("PHY203-B-V723L-1.1")
assert ID.fullmatch("PHY202-D-V724N-04.3")
assert ID.fullmatch("PHY202-E-V724N-03.3")
assert not ID.fullmatch("PHY203-B-V723L")
expected={}
for filename,version,num in SPECS:
    p=Reader()
    source=(ROOT/filename).read_text(encoding="utf-8")
    if PUBLIC and filename.startswith("topic-"):
        code=filename[6:-5].upper()
        def article_tag(m):
            return m[0] if "data-book=" in m[0] else m[0][:-1]+' data-book="'+code+'">'
        source=re.sub(r"<article\b[^>]*>",article_tag,source)
        # Existing topic pages put answers in details; preserve their solution status.
        source=re.sub(r"<details\b[^>]*>\s*<summary>[\s\S]*?</summary>([\s\S]*?)</details>",r'<section class="solutions">\1</section>',source)
    p.feed(prepare_figures(source,filename))
    assert len(p.books)==num,(filename,len(p.books))
    for (code,lang),parts in p.books.items():
        author="TS. Đặng Minh Tuấn" if lang=="vi" else "Dr. Dang Minh Tuan"
        title=parts[0][1]
        if PUBLIC and filename.startswith("topic-") and not code.startswith("ENG-"):
            title=next(m["title"][lang] for m in reg["modules"] if m["id"]==code)
        if PUBLIC:
            # Move answer blocks to the end; do not silently drop content.
            parts=[x for x in parts if not x[2]]+[("h3","Lời giải cuối sách" if lang=="vi" else "Full solutions",True)]+[x for x in parts if x[2]]
        question_ids=set(ID.findall(" ".join(v for t,v,s in parts if not s)))
        solution_ids=set(ID.findall(" ".join(v for t,v,s in parts if s)))
        assert question_ids==solution_ids,(code,lang,question_ids-solution_ids,solution_ids-question_ids)
        stem=code+"-"+version+"-"+lang
        figure_count=sum(v.startswith("FIGTOKEN") for t,v,z in parts)
        expected[stem]=(author,question_ids,figure_count)
        pre=r"\documentclass[11pt,a4paper,openany]{book}"+"\n"+r"\usepackage[margin=23mm]{geometry}\usepackage{fontspec}\setmainfont{DejaVu Serif}\usepackage{amsmath,amssymb,mathtools,microtype,graphicx,xurl}\usepackage[hidelinks]{hyperref}\urlstyle{same}\raggedright\sloppy\pagestyle{plain}\setlength{\parindent}{0pt}\setlength{\parskip}{5pt}\setlength{\emergencystretch}{5em}\setlength{\hfuzz}{0pt}\setcounter{secnumdepth}{0}\setcounter{tocdepth}{1}"
        if lang=="vi":pre+=r"\renewcommand{\chaptername}{Chương}\renewcommand{\contentsname}{Mục lục}"
        pre+=r"\hypersetup{pdfauthor={"+author+r"},pdftitle={V-TALENT Physics "+code+r" "+version+r"}}"
        if code=="V04" or (PUBLIC and code in ("PHY202-F","PHY203-B")):
            pre+=r"\usepackage{fancyhdr}\setlength{\footskip}{17mm}\fancypagestyle{plain}{\fancyhf{}\fancyfoot[C]{\scriptsize Download for free at \url{https://openstax.org/details/books/college-physics-ap-courses}.\par\thepage}\renewcommand{\headrulewidth}{0pt}}\pagestyle{plain}"
        pre+=r"\begin{document}\pagestyle{plain}\title{\Large V-TALENT Physics\par\medskip\large "+fmt(title)+r"}\author{"+author+r"}\date{2026 -- "+version+(" / "+REV if PUBLIC else "")+(" -- Bản thảo kiểm tra" if lang=="vi" else " -- Review candidate")+r"}\maketitle\tableofcontents"
        b=[]
        for tag,value,sol in parts[1:]:
            if not value or value==author:continue
            if value.startswith("FIGTOKEN"):
                name=value[len("FIGTOKEN"):]
                b.append(r"\begin{center}\includegraphics[width=.80\linewidth]{"+name+r".pdf}\end{center}")
            elif tag=="h3":
                b.append(r"\chapter{"+fmt(value)+"}")
            elif tag=="h4":
                b.append(r"\section{"+fmt(value)+"}")
            elif tag=="h5":
                b.append(r"\subsection{"+fmt(value)+"}")
            else:b.append(fmt(value))
        (OUT/(stem+".tex")).write_text(pre+"\n\n"+"\n\n".join(b)+r"\end{document}",encoding="utf-8")

# Cumulative supplementary theory and workbook PDFs from master volumes.
if PUBLIC:
    for volume,source,prefix,minimum in (("V01","physics-volume01-v61.html","MTH",8),("V02","physics-volume02-v62.html","KIN|DYN",6),("V03","physics-volume03-v62.html","ENE|MOM|ROT|GRV",13),("V04","physics-volume04-v63.html","FLU|THM",9),("V05","physics-volume05-v63.html","ELE",8),("V06","physics-volume06-v63.html","EMG",9),("V07","physics-volume07-v64.html","OSC|WAV",9),("V08","physics-volume08-v64.html","OPT",9),("V09","physics-volume09-v65.html","REL|QUA|MAT|SEM|NUC",12),("V10","physics-volume10-v65.html","EXP|COM|RES",10),("V11","physics-volume11-v66.html","OLY",10)):
        src=(ROOT/source).read_text(encoding="utf-8")
        for lang in ("vi","en"):
            article=re.search(r'<article\b[^>]*lang="'+lang+r'"[^>]*>[\s\S]*?</article>',src).group(0)
            modules=re.findall(r'<section class="foundation-v[0-9a-z]+" id="((?:'+prefix+r')-\d+-'+lang+r')">([\s\S]*?)</section>',article)
            assert len(modules)>=minimum and len({x[0] for x in modules})==len(modules),(lang,len(modules))
            theory=[]; questions=[]
            for mid,inner in modules:
                cut=re.search(r'<h4>(?:Bài tự luyện|Independent practice)</h4>',inner)
                assert cut,mid
                theory.append(inner[:cut.start()])
                heading=re.search(r'<h3>[\s\S]*?</h3>',inner).group(0)
                questions.append(heading+inner[cut.start():])
                deep_chapters={"OLY-01":6,"OLY-02":7}
                chapter=mid.rsplit("-",1)[0]
                if volume=="V11" and chapter in deep_chapters:
                    assert len(ID.findall(inner[cut.start():]))==20,(mid,"Chapter must have 20 questions")
                    assert len(re.findall(r'<h4 id="'+chapter+r'-T\d+-'+lang+r'">',inner))==deep_chapters[chapter],(mid,"Theory unit count mismatch")
            qids=ID.findall(" ".join(questions))
            assert len(qids)>=minimum*3 and len(set(qids))==len(qids),(lang,qids)
            answers=[]
            for para in re.findall(r'<p\b[^>]*>[\s\S]*?</p>',article):
                found=ID.findall(para)
                if found and found[0] in qids and "Rubric (5):" in para:
                    answers.append(para)
            assert sorted(ID.findall(" ".join(answers)))==sorted(qids),(lang,"solution mismatch")
            for kind,raw,ids in (
                ("theory","".join(theory),set()),
                ("workbook","".join(questions)+('<h3>Lời giải và rubric</h3>' if lang=="vi" else '<h3>Solutions and marking</h3>')+"".join(answers),set(qids))):
                author="TS. Đặng Minh Tuấn" if lang=="vi" else "Dr. Dang Minh Tuan"
                title={"theory":(volume+": Bổ sung lý thuyết",volume+": Theory supplements"),"workbook":(volume+": Bổ sung bài tập và lời giải",volume+": Workbook supplements")}[kind][lang=="en"]
                key=volume+"-"+kind+"-supplement"
                stem=key+"-V724N-"+lang
                reader=Reader()
                reader.feed(prepare_figures('<article data-book="'+key+'" lang="'+lang+'"><h2>'+title+'</h2>'+raw+'</article>',stem+".html"))
                parts=reader.books[(key,lang)]
                figure_count=sum(v.startswith("FIGTOKEN") for t,v,z in parts)
                expected[stem]=(author,ids,figure_count)
                pre=r"\documentclass[11pt,a4paper,openany]{book}\usepackage[margin=22mm]{geometry}\usepackage{fontspec}\setmainfont{DejaVu Serif}\usepackage{amsmath,amssymb,graphicx,xurl,hyperref}\hypersetup{hidelinks}\raggedright\setlength{\parindent}{0pt}\setlength{\parskip}{5pt}\setlength{\emergencystretch}{5em}\setcounter{secnumdepth}{0}"
                pre+=r"\begin{document}\title{V-TALENT Physics\\ "+fmt(title)+r"}\author{"+author+r"}\date{V7.2.4N / "+REV+r"}\maketitle\tableofcontents"
                b=[fmt("Phần bổ sung từ quyển "+volume+", không phải toàn bộ giáo trình. Chưa thẩm định độc lập." if lang=="vi" else "Supplements from "+volume+", not the entire textbook. Independent review pending.")]
                for tag,value,sol in parts[1:]:
                    if not value:continue
                    if value.startswith("FIGTOKEN"):
                        b.append(r"\begin{center}\includegraphics[width=.80\linewidth]{"+value[len("FIGTOKEN"):]+r".pdf}\end{center}")
                    elif tag=="h3":b.append(r"\chapter{"+fmt(value)+"}")
                    elif tag=="h4":b.append(r"\section{"+fmt(value)+"}")
                    else:b.append(fmt(value))
                (OUT/(stem+".tex")).write_text(pre+"\n\n"+"\n\n".join(b)+r"\end{document}",encoding="utf-8")

assert len(expected)==(158 if PUBLIC else 112)
if '--preflight-only' in sys.argv:
    print(f'Source preflight passed: {len(expected)} planned PDF targets; no PDFs compiled.')
    sys.exit(0)
report=["V-TALENT Physics PDF review: candidate builds, not independently validated textbooks.","Existing published PDFs (page counts and extracted IDs; not proof of correctness):"]
for code in ([] if PUBLIC else ["PHY101-A","PHY101-B","PHY102-A","PHY102-B","PHY102-C","PHY102-D"]):
    for lang in ["vi","en"]:
        pdf=ROOT/"physics-pdfs"/(code+"-"+lang+".pdf")
        info=subprocess.check_output(["pdfinfo",str(pdf)],text=True)
        txt=subprocess.check_output(["pdftotext",str(pdf),"-"],text=True)
        pages=re.search(r"^Pages:\s+(\d+)",info,re.M).group(1)
        report.append(f"{pdf.name}: {pages} pages, {len(set(ID.findall(txt)))} recognizable question IDs")
report.append("New candidate checks:")
errors=[]
for stem,(author,ids,figure_count) in expected.items():
    tex=OUT/(stem+".tex")
    with (OUT/(stem+".build.txt")).open("w") as log:
        run=subprocess.run(["latexmk","-xelatex","-interaction=nonstopmode","-halt-on-error","-file-line-error",tex.name],cwd=OUT,stdout=log,stderr=subprocess.STDOUT)
    if run.returncode:
        errors.append(stem+" compilation failed")
        continue
    pdf=OUT/(stem+".pdf")
    info=subprocess.check_output(["pdfinfo",str(pdf)],text=True)
    extracted=subprocess.check_output(["pdftotext",str(pdf),"-"],text=True)
    normalized=" ".join(unicodedata.normalize("NFC",extracted).split())
    compact=re.sub(r"\s+","",normalized)
    missing=[x for x in sorted(ids) if x not in compact]
    log=(OUT/(stem+".log")).read_text(errors="replace")
    glyphs=[s for s in log.splitlines() if "Missing character:" in s]
    overfull=re.findall(r"Overfull \\hbox \(([0-9.]+)pt too wide\)",log)
    severe=[float(x) for x in overfull if float(x)>5]
    pages=re.search(r"^Pages:\s+(\d+)",info,re.M).group(1)
    if author not in normalized:errors.append(stem+" author missing")
    if missing:errors.append(stem+" missing IDs "+str(missing))
    if glyphs:errors.append(stem+" missing glyphs "+str(glyphs[:5]))
    if severe:
        errors.append(stem+" overfull >5pt "+str(severe[:5]))
        for match in re.finditer(r"Overfull[^\n]*(?:\n[^\n]*){0,3}",log):
            report.append(match.group(0))
    report.append(f"{stem}: {pages} pages; {len(ids)} IDs expected, {len(missing)} missing; {figure_count} vector diagrams included by generator; {len(glyphs)} glyph warnings; {len(severe)} severe overfull boxes")
    # Rasterize title and first content page for human review.
    subprocess.run(["pdftoppm","-f","1","-l","1","-r","95","-png",str(pdf),str(OUT/(stem+"-cover"))],check=True)
    if int(pages)>=4:
        subprocess.run(["pdftoppm","-f","4","-l","4","-r","95","-png",str(pdf),str(OUT/(stem+"-sample"))],check=True)
report+=["Errors: "+str(errors),"Manual visual inspection and independent solution review are required before publication."]
(OUT/"quality-report.txt").write_text("\n".join(report),encoding="utf-8")
print("\n".join(report))
if errors:sys.exit(1)
if PUBLIC:
    manifest={}
    supplement_manifest={}
    for stem,(author,ids,figures) in expected.items():
        code,version,lang=stem.rsplit("-",2)
        pdf=OUT/(stem+".pdf")
        info=subprocess.check_output(["pdfinfo",str(pdf)],text=True)
        target=supplement_manifest if code.startswith(("V01-","V02-","V03-","V04-","V05-","V06-","V07-","V08-","V09-","V10-","V11-")) else manifest
        target[code+"-"+lang]={"file":pdf.name,"pages":int(re.search(r"^Pages:\s+(\d+)",info,re.M).group(1)),"ids":len(ids),"figures":figures}
    assert len(manifest)==114 and len(supplement_manifest)==44
    (OUT/"public-manifest.json").write_text(json.dumps(manifest),encoding="utf-8")
    (OUT/"supplement-manifest.json").write_text(json.dumps(supplement_manifest),encoding="utf-8")
