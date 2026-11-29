"""Build 60 review PDFs from the 15 current assessment papers.
Source HTML remains authoritative. Unicode equations are preserved as text,
not automatically converted into mathematical LaTeX. Fail closed on count mismatch.
"""
from pathlib import Path
from bs4 import BeautifulSoup
import subprocess, tempfile, shutil, html
ROOT=Path("truongchuyen/physics")
OUT=ROOT/"assessment-pdfs"
OUT.mkdir(exist_ok=True)
codes=[f"AT{i:02}" for i in range(1,12)]+["AM20","TH20","EM20","RL20"]
legacy=BeautifulSoup((ROOT/"physics-assessment-advanced-v723m.html").read_text(),"html.parser")
def bilingual(node,lang):
    if node is None: raise ValueError("Missing source node")
    el=node.select_one(f'[lang="{lang}"], [data-{lang}]')
    if el is None: raise ValueError("Missing language")
    return el.get_text(" ",strip=True)
def esc(s):
    return "".join({"\\":r"\textbackslash{}", "{":r"\{","}":r"\}","%":r"\%","&":r"\&","#":r"\#","_":r"\_","$":r"\$","^":r"\textasciicircum{}","~":r"\textasciitilde{}"}.get(c,c) for c in s)
def get(code):
    sec=legacy.find("section",id=code)
    if sec is not None: return sec
    return BeautifulSoup((ROOT/f"assessment-{code.lower()}.html").read_text(),"html.parser").main
manifest=[]
with tempfile.TemporaryDirectory() as tmp:
    work=Path(tmp)
    for code in codes:
        sec=get(code)
        articles=sec.select("article")
        if len(articles)!=20: raise ValueError((code,len(articles)))
        for lang in ("vi","en"):
            title=bilingual(sec.find(["h1","h2"]),lang)
            author="TS. Đặng Minh Tuấn" if lang=="vi" else "Dr. Dang Minh Tuan"
            for key in (False,True):
                kind=("Lời giải và rubric" if key else "Đề kiểm tra") if lang=="vi" else ("Solutions and marking scheme" if key else "Examination paper")
                note="Bản thảo thẩm định; 20 câu, 100 điểm, 120 phút gợi ý." if lang=="vi" else "Review draft; 20 questions, 100 marks, suggested 120 minutes."
                lines=[r"\documentclass[11pt,a4paper]{article}",r"\usepackage[margin=22mm]{geometry}",r"\usepackage{fontspec}",r"\setmainfont{DejaVu Serif}",r"\usepackage{needspace}",r"\setlength{\parindent}{0pt}",r"\setlength{\parskip}{6pt}",r"\begin{document}",r"{\small V-TALENT 2045 / PHYSICS}\par",r"{\Large\bfseries "+esc(code+" — "+title)+r"}\par",r"{\large "+esc(kind)+r"}\par",esc(author)+r"\par",esc(note)+r"\par\hrule"]
                for i,a in enumerate(articles,1):
                    stem=a.select_one(".stem") or a.find("p")
                    lines += [r"\Needspace{5\baselineskip}",r"\textbf{"+code+f"-{i:02} (5)"+r"}\par",esc(bilingual(stem,lang))+r"\par"]
                    if key:
                        ans=a.select_one(".answer") or a.select_one("details p")
                        rub=a.select_one(".rubric")
                        if rub is None:
                            rub=next((p for p in a.select("details p") if p.find("strong") and "Rubric" in p.find("strong").get_text()),None)
                        lines += [esc(bilingual(ans,lang))+r"\par",r"\textit{Rubric:} "+esc(bilingual(rub,lang))+r"\par"]
                    else: lines += [r"\vspace{8mm}"]
                lines += [r"\end{document}"]
                name=f"{code}-{lang}-{'solutions' if key else 'paper'}"
                tex=work/(name+".tex");tex.write_text("\n".join(lines),encoding="utf-8")
                proc=subprocess.run(["xelatex","-interaction=nonstopmode","-halt-on-error",tex.name],cwd=work,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
                log=(work/(name+".log")).read_text(errors="replace") if (work/(name+".log")).exists() else proc.stdout
                if proc.returncode or "Missing character:" in log: raise RuntimeError(name+"\n"+log[-4000:])
                pdf=work/(name+".pdf")
                extracted=subprocess.check_output(["pdftotext",str(pdf),"-"],text=True)
                for i in range(1,21):
                    if f"{code}-{i:02}" not in extracted: raise ValueError((name,i))
                shutil.copy2(pdf,OUT/pdf.name)
                manifest.append((code,lang,kind,pdf.name))
if len(manifest)!=60: raise ValueError(len(manifest))
index=ROOT/"assessment-pdf-library.html"
index.write_text('<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Assessment PDF library</title><link rel="stylesheet" href="./portal.css"><main style="max-width:850px;margin:auto;padding:16px"><a href="./assessment-series.html">Assessment Center</a><h1 style="font-size:clamp(24px,4vw,32px)">Assessment PDF Library</h1><p>60 review-draft PDFs / 60 PDF bản thảo thẩm định. Independent academic and visual review pending.</p>'+''.join(f'<p><a href="./assessment-pdfs/{name}">{code} · {lang.upper()} · {html.escape(kind)}</a></p>' for code,lang,kind,name in manifest)+'</main></html>',encoding="utf-8")
print("Built and checked",len(manifest),"PDFs")
