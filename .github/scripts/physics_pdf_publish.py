from pathlib import Path
import json, re, shutil, html, os
root=Path("truongchuyen/physics")
out=Path("/tmp/vtalent-pdf-review")
dest=root/"physics-pdfs"
manifest=json.loads((out/"public-manifest.json").read_text())
reg=json.loads((root/"physics-resources-v3.json").read_text())
catalog=root/"physics-pdf-library.html"
page=catalog.read_text()
assert len(manifest)==110
assert set(manifest)=={x["id"]+"-"+l for x in reg["modules"]+reg["master_series"]["volumes"] for l in ("vi","en")}
for key,v in manifest.items():
    src=out/v["file"]
    assert src.is_file() and src.stat().st_size>1024
    shutil.copy2(src,dest/(key+".pdf"))
# Keep the existing four engineering PDFs; they have not been regenerated here.
legacy={}
for code in ("ENG-MAT01","ENG-MAT02"):
    for lang in ("vi","en"):
        key=code+"-"+lang
        assert (dest/(key+".pdf")).exists()
        import subprocess
        info=subprocess.check_output(["pdfinfo",str(dest/(key+".pdf"))],text=True)
        legacy[key]={"pages":int(re.search(r"^Pages:\s+(\d+)",info,re.M).group(1))}
rows=[]
for kind,items in [("volume",reg["master_series"]["volumes"]),("topic",reg["modules"]),("legacy",[
    {"id":"ENG-MAT01","title":{"vi":"Cơ sở cơ học vật liệu","en":"Foundations of mechanics of materials"}},
    {"id":"ENG-MAT02","title":{"vi":"Uốn dầm và năng lượng biến dạng","en":"Beam bending and strain energy"}}])]:
    for x in items:
        code=x["id"]
        row=f'<tr data-kind="{kind}"><td>{code}</td><td><span lang="vi">{html.escape(x["title"]["vi"])}</span><span lang="en">{html.escape(x["title"]["en"])}</span>'
        if kind!="legacy":
            row+=f'<a class="online-link" href="./{x.get("topic_page",x.get("candidate_page"))}"><span lang="vi">Đọc online</span><span lang="en">Read online</span></a>'
        row+='</td>'
        for l in ("vi","en"):
            key=code+"-"+l
            v=(legacy if kind=="legacy" else manifest)[key]
            author="TS. Đặng Minh Tuấn" if l=="vi" else "Dr. Dang Minh Tuan"
            row+=f'<td><a href="./physics-pdfs/{key}.pdf">PDF {l.upper()} · {v["pages"]} p.</a><br><small>{author}</small>'
            if kind=="legacy":row+='<br><small>Earlier draft</small>'
            else:row+=f'<br><small>{v["ids"]} IDs · {v["figures"]} diagrams</small>'
            row+='</td>'
        rows.append(row+'</tr>')
page,n=re.subn(r'<tbody>[\s\S]*?</tbody>',lambda m:'<tbody>'+''.join(rows)+'</tbody>',page,count=1)
assert n==1
rev=os.environ["GITHUB_SHA"][:12]
page,n=re.subn(r'<p id="pdf-note">[\s\S]*?</p>',lambda m:f'<p id="pdf-note">110 PDF bản thảo đã vượt kiểm tra tự động từ mã nguồn {rev}; 4 PDF kỹ thuật là bản trước. Chưa thẩm định độc lập. / 110 automatically checked review PDFs from {rev}; 4 engineering PDFs are earlier drafts. Independent review pending.</p>',page,count=1)
assert n==1
page=page.replace('data-pdf-state="pending"','data-pdf-state="built"')
catalog.write_text(page,encoding="utf-8")
print("Prepared 110 updated PDFs and 4 preserved engineering PDFs",rev)
