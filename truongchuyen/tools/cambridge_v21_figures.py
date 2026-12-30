"""Render original TikZ source to standalone SVGs; never modify original LaTeX/PDF."""
from pathlib import Path
import re, html, subprocess, tempfile, xml.etree.ElementTree as ET
web=Path("truongchuyen/quocte/topics-v3/web")
figs=web/"figures"; figs.mkdir(exist_ok=True)
pattern=re.compile(r'<figure class="diagram">(.*?)<pre>(.*?)</pre></details></figure>',re.S)
pages=sorted(web.glob("guide-??.html"))+sorted(web.glob("workbook-??.html"))
items=[]
for page in pages:
    text=page.read_text()
    for idx,match in enumerate(pattern.finditer(text),1):
        code=html.unescape(match[2])
        assert code.startswith(r"\begin{tikzpicture}") and code.endswith(r"\end{tikzpicture}")
        items.append((page,idx,code))
assert len(items)==179,len(items)
with tempfile.TemporaryDirectory() as tmp:
    d=Path(tmp)
    tex=r"""\documentclass[tikz,multi=tikzpicture,border=4pt]{standalone}
\usepackage{amsmath}
\usetikzlibrary{calc}
\definecolor{ink}{HTML}{17314A}
\definecolor{sea}{HTML}{006F71}
\definecolor{rust}{HTML}{AC411A}
\newcommand{\dg}{^{\circ}}
\begin{document}
"""+"\n".join(x[2] for x in items)+"\n"+r"\end{document}"
    (d/"figs.tex").write_text(tex)
    proc=subprocess.run(["pdflatex","-interaction=nonstopmode","-halt-on-error","figs.tex"],cwd=d,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
    if proc.returncode: print(proc.stdout[-12000:]); proc.check_returncode()
    info=subprocess.check_output(["pdfinfo",str(d/"figs.pdf")],text=True)
    assert int(re.search(r"Pages:\s+(\d+)",info)[1])==len(items),info
    for n,(page,idx,_) in enumerate(items,1):
        dest=figs/f"{page.stem}-{idx:03}.svg"
        subprocess.run(["pdftocairo","-svg","-f",str(n),"-l",str(n),str(d/"figs.pdf"),str(dest.resolve())],check=True)
        root=ET.parse(dest).getroot()
        assert root.tag.endswith("svg") and dest.stat().st_size>300,dest
for page in pages:
    text=page.read_text()
    index=0
    def replace(match):
        global index
        index+=1
        name=f"{page.stem}-{index:03}.svg"
        fig=match.group(0)
        if "<img " not in fig:
            fig=fig.replace('<figure class="diagram">',f'<figure class="diagram"><img src="figures/{name}" loading="lazy" alt="Original TikZ diagram {index} — see source and PDF">',1)
        return fig
    text=pattern.sub(replace,text)
    text=text.replace("Diagrams are retained as exact TikZ source; use the original PDF to see the rendered figures.","Diagrams are rendered from exact original TikZ source; the original PDF is also available.")
    page.write_text(text)
index=web/"index.html"
index.write_text(index.read_text().replace("All original diagrams remain in the PDF.","Original TikZ diagrams are rendered in the web readers and remain in the PDF."))
css=web/"reader.css"
if ".diagram img" not in css.read_text():
    css.write_text(css.read_text()+"\n.diagram img{display:block;max-width:100%;height:auto;margin:.5rem auto;background:white}\n")
print("179 original TikZ diagrams rendered")
