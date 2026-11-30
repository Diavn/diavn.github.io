from pathlib import Path
import json, re, shutil, html, os
root=Path("truongchuyen/physics")
out=Path("/tmp/vtalent-pdf-review")
dest=root/"physics-pdfs"
manifest=json.loads((out/"public-manifest.json").read_text())
reg=json.loads((root/"physics-resources-v3.json").read_text())
catalog=root/"physics-pdf-library.html"
page=catalog.read_text()
assert len(manifest)==114
assert set(manifest)=={x["id"]+"-"+l for x in reg["modules"]+reg["master_series"]["volumes"] for l in ("vi","en")} | {c+"-"+l for c in ("ENG-MAT01","ENG-MAT02") for l in ("vi","en")}
for key,v in manifest.items():
    src=out/v["file"]
    assert src.is_file() and src.stat().st_size>1024
    shutil.copy2(src,dest/(key+".pdf"))
# Engineering PDFs are now compiled and checked with the other books.
rows=[]
for kind,items in [("volume",reg["master_series"]["volumes"]),("topic",reg["modules"]),("legacy",[
    {"id":"ENG-MAT01","title":{"vi":"Cơ sở cơ học vật liệu","en":"Foundations of mechanics of materials"}},
    {"id":"ENG-MAT02","title":{"vi":"Uốn dầm và năng lượng biến dạng","en":"Beam bending and strain energy"}}])]:
    for x in items:
        code=x["id"]
        row=f'<tr data-kind="{kind}"><td>{code}</td><td><span lang="vi">{html.escape(x["title"]["vi"])}</span><span lang="en">{html.escape(x["title"]["en"])}</span>'
        if kind=="legacy":
            row+=f'<a class="online-link" href="./topic-{code.lower()}.html"><span lang="vi">Đọc online</span><span lang="en">Read online</span></a>'
        else:
            row+=f'<a class="online-link" href="./{x.get("topic_page",x.get("candidate_page"))}"><span lang="vi">Đọc online</span><span lang="en">Read online</span></a>'
        row+='</td>'
        for l in ("vi","en"):
            key=code+"-"+l
            v=manifest[key]
            author="TS. Đặng Minh Tuấn" if l=="vi" else "Dr. Dang Minh Tuan"
            row+=f'<td><a href="./physics-pdfs/{key}.pdf">PDF {l.upper()} · {v["pages"]} p.</a><br><small>{author}</small>'
            row+=f'<br><small>{v["ids"]} IDs · {v["figures"]} diagrams</small>'
            row+='</td>'
        rows.append(row+'</tr>')
page,n=re.subn(r'<tbody>[\s\S]*?</tbody>',lambda m:'<tbody>'+''.join(rows)+'</tbody>',page,count=1)
assert n==1
rev=os.environ["GITHUB_SHA"][:12]
page,n=re.subn(r'<p\b[^>]*\bid="pdf-note"[^>]*>[\s\S]*?</p>',lambda m:f'<p id="pdf-note" data-pdf-state="built">114 PDF bản thảo đã vượt kiểm tra tự động từ mã nguồn {rev}. Chưa thẩm định độc lập. / 114 automatically checked review PDFs from {rev}. Independent review pending.</p>',page,count=1)
assert n==1
page=page.replace('data-pdf-state="pending"','data-pdf-state="built"')
split=json.loads((out/"supplement-manifest.json").read_text())
assert set(split)=={f"{volume}-{kind}-supplement-{l}" for volume in ("V01","V02","V03","V04","V05","V06","V07","V08","V09","V10","V11") for kind in ("theory","workbook") for l in ("vi","en")}
links=[]
for key,v in split.items():
    src=out/v["file"]
    assert src.is_file() and src.stat().st_size>1024
    shutil.copy2(src,dest/(key+".pdf"))
    links.append(f'<a href="./physics-pdfs/{key}.pdf">{html.escape(key)} ({v["pages"]} p.)</a>')
insert='<p id="v03-supplement-pdfs">V01–V11 · 44 PDF bổ sung / supplement PDFs · '+' · '.join(links)+'</p>'
if 'id="v03-supplement-pdfs"' in page:
    page=re.sub(r'<p id="v03-supplement-pdfs">[\s\S]*?</p>',lambda m:insert,page,count=1)
else:
    page=page.replace('</main>',insert+'</main>',1)
catalog.write_text(page,encoding="utf-8")
print("Prepared 114 updated PDFs",rev)
