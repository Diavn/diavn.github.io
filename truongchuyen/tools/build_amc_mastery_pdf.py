#!/usr/bin/env python3
"""Build six bilingual Mastery & Proof PDFs from the actual reviewed public HTML.
Generated TeX is local only; CI publishes candidate PDFs, public HTML snapshots and QA metadata."""
import argparse, re, html, hashlib, json, subprocess, shutil, os
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
AMC=ROOT/'maths/America'
PARSER=re.compile(r'<span data-vi>(.*?)</span><span data-en hidden>(.*?)</span>',re.S)
UNITS=re.compile(r'<section class="vt-unit" id="([^"]+)">(.*?)</section>',re.S)
IDS=['NT-M1','LP01','LP02','LP03']
def pairs(s): return [(html.unescape(v),html.unescape(e)) for v,e in PARSER.findall(s)]
ESC={'\\':r'\textbackslash{}','{':r'\{','}':r'\}','%':r'\%','&':r'\&','#':r'\#','_':r'\_','^':r'\textasciicircum{}','~':r'\textasciitilde{}'}
def tex(s):
    # Preserve authored inline LaTeX, escape prose separately. Unicode text is rendered by XeLaTeX.
    parts=re.split(r'(\$[^$]+\$)',s)
    return ''.join(p if i%2 else ''.join(ESC.get(c,c) for c in p) for i,p in enumerate(parts))
PRE=r"""\documentclass[11pt,a4paper]{article}
\usepackage[margin=19mm,headheight=16pt]{geometry}
\usepackage{fontspec,amsmath,amssymb,xcolor,tcolorbox,hyperref,fancyhdr}
\tcbuselibrary{breakable}
\setmainfont{DejaVu Serif}
\setsansfont{DejaVu Sans}
\definecolor{ink}{HTML}{173D38}
\definecolor{gold}{HTML}{A7814D}
\hypersetup{colorlinks=true,linkcolor=ink,urlcolor=ink}
\pagestyle{fancy}
\fancyhf{}
\fancyhead[L]{\sffamily\small V-TALENT 2045}
\fancyhead[R]{\sffamily\small AMC LEVEL / LANG}
\fancyfoot[L]{\sffamily\footnotesize V2.1A.2 + V2.1B / Pilot 01}
\fancyfoot[R]{\thepage}
\renewcommand{\headrulewidth}{0.4pt}
\setlength{\parindent}{0pt}
\setlength{\parskip}{4pt}
\setlength{\emergencystretch}{3em}
\newtcolorbox{learning}[3]{breakable,colback=#2,colframe=#3,boxrule=.45pt,leftrule=2pt,arc=1.5mm,left=3mm,right=3mm,top=2mm,bottom=2mm, before skip=5pt,after skip=5pt,title={#1},colbacktitle=#2,coltitle=#3,fonttitle=\sffamily\bfseries\small, titlerule=0pt}
"""
colors={'theory':('EAF2EC','285F56'),'key':('EDE8F6','635080'),'pitfall':('F9E8E5','984C40'),'question':('FFF3DA','896320'),'solution':('E8F0FA','335D85'),'lab':('E3F1F0','246A70')}
def box(kind,title,body):
    bg,fg=colors[kind]
    return r'\begin{learning}{'+tex(title)+'}{bg'+kind+'}{fg'+kind+'}\n'+tex(body)+'\n'+r'\end{learning}'+'\n'
def read_units(path):
    raw=path.read_text(encoding='utf-8')
    units=[(uid,pairs(s)) for uid,s in UNITS.findall(raw)]
    assert [u[0] for u in units]==IDS and all(len(u[1])==16 for u in units), [(i,len(p)) for i,p in units]
    for uid,p in units:
        assert '-'+uid+'-E01' in p[7][0] and '-'+uid+'-P01' in p[12][0],uid
    return raw,units
def main():
    a=argparse.ArgumentParser();a.add_argument('--source-root',type=Path,default=AMC);a.add_argument('--out',type=Path,default=Path('amc-publication'));a.add_argument('--tex-only',action='store_true');opt=a.parse_args()
    out=opt.out.resolve();out.mkdir(parents=True,exist_ok=True);work=out/'work';work.mkdir(exist_ok=True);public=out/'pdf';public.mkdir(exist_ok=True);snap=out/'public-html';snap.mkdir(exist_ok=True);qa=out/'qa';qa.mkdir(exist_ok=True)
    records=[]
    for level in (8,10,12):
        path=opt.source_root/f'AMC{level}/logic/mastery.html';raw,units=read_units(path)
        digest=hashlib.sha256(raw.encode()).hexdigest()
        (snap/f'AMC{level}_mastery.html').write_text(raw,encoding='utf-8')
        hdr=pairs(re.search(r'<header class="vt-hero">(.*?)</header>',raw,re.S).group(1))
        tail=pairs(raw[raw.rfind('</section>'):raw.rfind('</main>')])
        assert len(hdr)>=3 and len(tail)>=6
        for i,lang in enumerate(('VI','EN')):
            bi=lambda v,e:v if i==0 else e
            pre=PRE.replace('LEVEL',str(level)).replace('LANG',lang)
            pre+=''.join('\\definecolor{bg'+k+'}{HTML}{'+v[0]+'}\n\\definecolor{fg'+k+'}{HTML}{'+v[1]+'}\n' for k,v in colors.items())
            text=pre+r'\begin{document}'+'\n'+r'{\sffamily\color{gold}\bfseries V-TALENT 2045 / AMC '+str(level)+r'}\par\bigskip'+'\n'+r'{\Huge\bfseries\color{ink} '+tex(hdr[0][i])+r'}\par\medskip'+'\n'+r'{\Large '+tex(hdr[1][i])+r'}\par\bigskip'+'\n'+tex(hdr[2][i])+r'\par\bigskip'+'\n'
            text+=r'\section*{'+tex(bi('Sơ đồ kiến thức','Knowledge pathway'))+'}\n'
            for j,(uid,p) in enumerate(units):
                text+=box('theory',uid,p[0][i])
                if j!=len(units)-1:text+=r'\centerline{\(\downarrow\)}'+'\n'
            text+=box('lab',tail[0][i],tail[1][i])+r'\url{https://diavn.github.io/truongchuyen/maths/America/proof-lab.html}'+'\n'
            text+=box('key',tail[3][i],tail[4][i])
            text+=r'\small '+tex(bi('Bài tự biên soạn. Đối chiếu phạm vi theo bản đồ nguồn; chưa kiểm định chuyên gia độc lập hoặc thử nghiệm lớp học.','Original teaching material. Scope aligned with source map; not independently expert-reviewed or classroom-tested.'))+r'\par\smallskip'+'\n'
            text+=r'\url{https://live.poshenloh.com/past-contests}\par'+'\n'+r'\url{https://diavn.github.io/truongchuyen/maths/America/source-map.html}\par'+'\n'
            text+=r'\normalsize'+'\n'
            for uid,p in units:
                t=[x[i] for x in p]
                text+=r'\newpage\section*{'+tex(uid+' / '+t[0])+'}\n'
                for kind,j in [('theory',1),('key',3),('pitfall',5),('question',7),('solution',9)]:
                    text+=box(kind,t[j],t[j+1])
                text+=r'\subsection*{'+tex(t[11])+'}\n'+box('question',t[12],t[13])
                text+=r'\vspace{3mm}\noindent\rule{\linewidth}{0.2pt}\par\vspace{3mm}\noindent\rule{\linewidth}{0.2pt}\par'+'\n'
            for j,(uid,p) in enumerate(units):
                if j%2==0:text+=r'\newpage\section*{'+tex(bi('Lời giải bài tự luyện','Independent practice solutions'))+'}\n'
                t=[x[i] for x in p]
                text+=box('question',t[12],t[13])+box('solution',t[14],t[15])
            text+=r'\end{document}'+'\n'
            name=f'AMC{level}_Mastery_Proof_P1_{lang}';f=work/(name+'.tex');f.write_text(text,encoding='utf-8')
            if opt.tex_only:continue
            env=dict(os.environ,SOURCE_DATE_EPOCH='1796342400')
            proc=subprocess.run(['xelatex','-halt-on-error','-interaction=nonstopmode','-no-shell-escape',f.name],cwd=work,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,env=env,timeout=100)
            (qa/(name+'.build.log')).write_text(proc.stdout,encoding='utf-8')
            if proc.returncode:raise RuntimeError(name+' failed: '+proc.stdout[-4000:])
            log=(work/(name+'.log')).read_text(encoding='utf-8',errors='replace')
            warnings=[ln for ln in log.splitlines() if 'Missing character:' in ln or 'Overfull \\hbox' in ln or 'Overfull \\vbox' in ln]
            if warnings:raise RuntimeError(name+' layout/glyph warnings: '+str(warnings))
            pdf=public/(name+'.pdf');shutil.copyfile(work/(name+'.pdf'),pdf)
            info=subprocess.check_output(['pdfinfo',str(pdf)],text=True);pages=int(re.search(r'^Pages:\s+(\d+)',info,re.M).group(1))
            extracted=subprocess.check_output(['pdftotext','-layout',str(pdf),'-'],text=True)
            for uid,_ in units:
                for tag in ('E01','P01'):
                    assert f'{level}-{uid}-{tag}' in extracted,(name,uid,tag)
            assert pages>=7 and pages<=12,(name,pages)
            subprocess.run(['pdftoppm','-f','1','-l',str(pages),'-r','85','-png',str(pdf),str(qa/name)],check=True,stdout=subprocess.DEVNULL)
            records.append(dict(file=pdf.name,level=level,language=lang,units=4,examples=4,practice=4,pages=pages,source_sha256=digest,pdf_sha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),layout_warnings=warnings))
    if not opt.tex_only:
        assert len(records)==6
        (qa/'publication_manifest.json').write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
        print(json.dumps(records,ensure_ascii=False))
if __name__=='__main__':main()
