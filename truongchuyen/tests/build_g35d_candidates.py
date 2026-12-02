#!/usr/bin/env python3
"""Build review-only XeLaTeX candidates from a pinned HTML snapshot.
No website deployment, and no TeX sources are committed or uploaded."""
import argparse, csv, hashlib, html, re, subprocess
from pathlib import Path
from bs4 import BeautifulSoup
from xml.etree import ElementTree as ET
import cairosvg
from PIL import Image, ImageOps, ImageDraw

SNAPSHOT = "de8ef5acce0a99a3a683cffdf754cd46d8d22d5b"
ROOT = "truongchuyen/maths/series-v727/learn/"
GROUPS = {
    "combinatorics-foundation": (["comb-01a","comb-01b","comb-02","comb-03","comb-04a","comb-04b"],30,"Foundations of Combinatorics","Tổ hợp nền tảng"),
    "combinatorics-advanced": (["adv-comb-0"+str(i) for i in range(1,7)],24,"Advanced Combinatorics","Tổ hợp nâng cao"),
    "graph-theory": (["graph-g0"+str(i) for i in range(1,8)],35,"Graph Theory","Lý thuyết đồ thị"),
    "sequences": (["seq-01a","proof-02a","proof-02b","seq-02a","seq-02b","seq-02c","seq-02d"],28,"Sequences and Mathematical Induction","Dãy số và quy nạp toán học"),
}
PREAMBLE = r"""\documentclass[11pt,a4paper]{article}
\usepackage[margin=22mm,headheight=15pt]{geometry}
\usepackage{fontspec,amsmath,amssymb,unicode-math,graphicx,float,xcolor,booktabs,longtable,array,hyperref,xurl,fancyhdr,titlesec}
\setmainfont{DejaVu Serif}
\setsansfont{DejaVu Sans}
\setmathfont{latinmodern-math.otf}
\setkeys{Gin}{width=.86\linewidth,keepaspectratio}
\floatplacement{figure}{H}
\definecolor{accent}{HTML}{285F56}
\hypersetup{colorlinks=true,linkcolor=accent,urlcolor=accent}
\pagestyle{fancy}\fancyhf{}\lhead{V-TALENT 2045}\rhead{G.3.5D.2}\cfoot{\thepage}
\setlength{\parindent}{0pt}\setlength{\parskip}{3pt}
\titlespacing*{\section}{0pt}{16pt}{6pt}
\titlespacing*{\subsection}{0pt}{9pt}{3pt}
\titlespacing*{\subsubsection}{0pt}{6pt}{2pt}
\raggedbottom
\setlength{\emergencystretch}{3em}
\providecommand{\tightlist}{\setlength{\itemsep}{0pt}\setlength{\parskip}{0pt}}
\providecommand{\pandocbounded}[1]{#1}
\setcounter{secnumdepth}{0}
\begin{document}
"""
def run(cmd, **kwargs):
    return subprocess.run(cmd,check=True,text=True,capture_output=True,**kwargs).stdout
def convert(fragment):
    result=run(["pandoc","-f","html+tex_math_dollars+tex_math_single_backslash","-t","latex","--wrap=none"],input=fragment)
    # Allow line breaks after commas in the unspaced text-only induction example.
    # This changes typography only, not mathematical values.
    result=result.replace("12=3·4,13=2·4+5,14=4+2·5,15=3·5", "12=3·4, 13=2·4+5, 14=4+2·5, 15=3·5")
    # Add discretionary breaks in long plain-text symbolic chains; leave TeX math intact.
    chunks=re.split(r"(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\))",result)
    for i in range(0,len(chunks),2):
        chunks[i]=re.sub(r"(?<=[0-9₀-₉A-Za-z)])[,;](?=[0-9₀-₉A-Za-z])",lambda m:m.group()+r"\allowbreak{}",chunks[i])
    return "".join(chunks)
def h(tag,s):
    return "<"+tag+">"+html.escape(s)+"</"+tag+">"
def parse(stem,lang,build):
    path=ROOT+stem+"-"+lang+".html"
    raw=run(["git","show",SNAPSHOT+":"+path])
    soup=BeautifulSoup(raw,"html.parser")
    title=soup.h1.get_text(" ",strip=True)
    article=soup.select_one("article.lesson")
    if not article: raise ValueError(path+" missing lesson")
    practice=article.select_one("ol.practice")
    if not practice: raise ValueError(path+" missing practice")
    # Keep vector figures in static form, including original captions.
    figures=0
    article_raw=re.search(r"<article\b[^>]*>[\s\S]*?</article>",raw,re.I).group()
    original_svgs=re.findall(r"<svg\b[\s\S]*?</svg>",article_raw,re.I)
    if len(original_svgs)!=len(article.select("svg")):
        raise ValueError(path+" SVG count mismatch")
    for svg, original in zip(article.select("svg"),original_svgs):
        figures+=1
        root=ET.fromstring(original)
        vb=root.attrib.get("viewBox")
        if vb:
            dims=re.split(r"[,\s]+",vb.strip())
            root.set("width",dims[2])
            root.set("height",dims[3])
        if not root.tag.startswith("{"):
            root.set("xmlns","http://www.w3.org/2000/svg")
        else:
            ET.register_namespace("","http://www.w3.org/2000/svg")
        dest=build/(stem+"-"+lang+"-figure-"+str(figures)+".pdf")
        cairosvg.svg2pdf(bytestring=ET.tostring(root),write_to=str(dest))
        img=soup.new_tag("img",src=dest.name)
        img["alt"]=svg.get("aria-label","")
        svg.replace_with(img)
    questions=[]; answers=[]; ids=[]
    for item in practice.find_all("li",recursive=False):
        label=item.find("strong")
        details=item.find("details")
        if label is None or details is None: raise ValueError(path+" missing question or answer")
        pid=label.get_text(" ",strip=True).split(" · ")[0]
        if not re.fullmatch(r"[A-Za-z0-9.-]+",pid): raise ValueError(pid)
        ids.append(pid)
        level=label.get_text(" ",strip=True)
        label.decompose()
        summary=details.find("summary")
        if summary: summary.decompose()
        answer=details.decode_contents()
        details.decompose()
        prompt=item.decode_contents()
        if not BeautifulSoup(prompt,"html.parser").get_text(strip=True) or not BeautifulSoup(answer,"html.parser").get_text(strip=True):
            raise ValueError(path+" empty "+pid)
        questions.append(h("h3","Q-"+pid+(" · "+level.split(" · ",1)[1] if " · " in level else ""))+prompt)
        answers.append(h("h3","S-"+pid)+answer)
    practice.replace_with(BeautifulSoup("".join(questions),"html.parser"))
    for node in article.select("nav,label,textarea,script,button"): node.decompose()
    for node in article.select(".lab"):
        link=soup.new_tag("a",href="https://diavn.github.io/"+path+"#lab")
        link.string="Open the online interactive laboratory" if lang=="en" else "Mở phòng thực hành tương tác trực tuyến"
        node.replace_with(link)
    return title,article.decode_contents(),answers,ids,figures,hashlib.sha256(raw.encode()).hexdigest()
def contact_sheet(pdf,out):
    tmp=out.parent/("render-"+pdf.stem)
    tmp.mkdir(exist_ok=True)
    run(["pdftoppm","-r","85","-png",str(pdf),str(tmp/"page")])
    pages=sorted(tmp.glob("page-*.png"))
    for start in range(0,len(pages),12):
        sheet=Image.new("RGB",(4*230,3*335),"#e4e9e7")
        draw=ImageDraw.Draw(sheet)
        for j,p in enumerate(pages[start:start+12]):
            with Image.open(p) as im:
                thumb=ImageOps.contain(im.convert("RGB"),(218,305))
            x=j%4*230+6;y=j//4*335+6
            sheet.paste(thumb,(x,y));draw.text((x,y+306),str(start+j+1),fill="#102e3a")
        sheet.save(out.parent/(out.stem+"-"+str(start//12+1)+".png"))
    import shutil
    shutil.rmtree(tmp)
    return len(pages)
def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--out",default="candidate-review")
    ap.add_argument("--build",default="candidate-private-source")
    a=ap.parse_args()
    out=Path(a.out).resolve();build=Path(a.build).resolve()
    out.mkdir(parents=True,exist_ok=True);build.mkdir(parents=True,exist_ok=True)
    rows=[]; source_rows=[]; crosswalk=[]
    for slug,(stems,expected,en,vi) in GROUPS.items():
        pair={}
        for lang in ("en","vi"):
            chapter_tex=[];solution_tex=[];ids=[];nfig=0
            for stem in stems:
                title,body,answers,pids,figures,sha=parse(stem,lang,build)
                ids.extend(pids);nfig+=figures
                source_rows.append([stem,lang,len(pids),figures,sha])
                crosswalk.extend([slug,stem,lang,pid] for pid in pids)
                chapter_tex.append(convert(h("h1",title)+body))
                solution_tex.append(convert(h("h2",title)+"".join(answers)))
            if len(ids)!=expected or len(set(ids))!=expected:
                raise ValueError((slug,lang,len(ids),expected))
            pair[lang]=ids
            author="Dr. Dang Minh Tuan" if lang=="en" else "TS. Đặng Minh Tuấn"
            name=en if lang=="en" else vi
            notice=("Review candidate; reconstructed from audited HTML. Interactive labs remain online. Independent mathematical and bilingual review pending." if lang=="en" else "Bản ứng viên để rà soát; tái dựng từ HTML đã kiểm kê. Phòng thực hành tương tác ở bản trực tuyến. Chưa thẩm định toán học và song ngữ độc lập.")
            intro=convert(h("h1",name)+h("p",author)+h("p",notice)+h("p","Snapshot: "+SNAPSHOT)+h("p",str(expected)+" problem IDs"))
            tex=build/(slug+"-"+lang+".tex")
            tex.write_text(PREAMBLE+(r"\renewcommand{\figurename}{Hình}"+"\n" if lang=="vi" else "")+intro+"\n"+r"\clearpage"+"\n"+("\n"+r"\bigskip"+"\n").join(chapter_tex)+"\n"+r"\clearpage"+"\n"+convert(h("h1","Complete solutions" if lang=="en" else "Lời giải toàn tập"))+"\n".join(solution_tex)+"\n"+r"\end{document}",encoding="utf-8")
            for attempt in range(2):
                proc=subprocess.run(["xelatex","-interaction=nonstopmode","-halt-on-error",tex.name],cwd=build,text=True,capture_output=True)
                if proc.returncode: raise RuntimeError(proc.stdout[-8000:])
            log=tex.with_suffix(".log").read_text(errors="replace")
            if "Missing character:" in log: raise RuntimeError(tex.name+" missing character; review font coverage")
            overfull=len(re.findall(r"Overfull \\[hv]box",log))
            (out/(tex.stem+"-layout-warnings.txt")).write_text("\n".join(re.findall(r"Overfull[^\n]*(?:\n[^\n]*){0,2}",log)),encoding="utf-8")
            pdf=out/tex.with_suffix(".pdf").name
            pdf.write_bytes(tex.with_suffix(".pdf").read_bytes())
            extracted=run(["pdftotext","-layout",str(pdf),"-"])
            for pid in ids:
                for prefix in ("Q-","S-"):
                    if len(re.findall(r"(?<![A-Za-z0-9.-])"+re.escape(prefix+pid)+r"(?![A-Za-z0-9.-])",extracted))!=1:
                        raise RuntimeError(pdf.name+" label mismatch "+prefix+pid)
            pages=contact_sheet(pdf,out/(pdf.stem+"-contact.png"))
            rows.append([pdf.name,expected,pages,nfig,overfull,hashlib.sha256(pdf.read_bytes()).hexdigest(),SNAPSHOT,"review-only; visual and semantic review pending"])
        if pair["en"]!=pair["vi"]: raise RuntimeError(slug+" EN/VI ID mismatch")
    for name,headers,data in [
        ("manifest.csv",["pdf","ids","pages","figures","overfull_warnings","sha256","snapshot","status"],rows),
        ("sources.csv",["lesson","language","ids","figures","html_sha256"],source_rows),
        ("crosswalk.csv",["volume","lesson","language","id"],crosswalk)]:
        with (out/name).open("w",newline="",encoding="utf-8") as f:
            w=csv.writer(f);w.writerow(headers);w.writerows(data)
    print("Built",len(rows),"PDF candidates;",len(crosswalk),"language-specific IDs. No deployment.")
if __name__=="__main__":
    main()
