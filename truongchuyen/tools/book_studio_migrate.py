"""Add a shared reader to existing public educational pages without changing source content."""
from pathlib import Path
from html import escape, unescape
import hashlib, json, re
ROOT=Path("truongchuyen")
BOOK=ROOT/"books"
RULES=[
("math",r"maths/series-v727/learn/[^/]+\.html"),
("math",r"maths/(?:foundations-reader|invariants|circle-advanced-proofs|circle-workbook|triangle-workbook|similarity-workbook|transformation-workbook)\.html"),
("junior",r"maths/vtalent-junior/c\d+-(?:EN|VIE)\.html"),
("amc",r"maths/America/AMC(?:8|10|12)/(?!index\.html$).+\.html"),
("physics",r"physics/(?:topic-[^/]+|physics-volume\d+-[^/]+|foundations-cluster[^/]+|kin-01|physics-(?:mathematical-foundations|mathematical-methods|mechanics-foundations|thermal-foundations|electromagnetism|electrostatics|oscillations-waves|optics-photonics|modern-physics|experimental-computational|integrated-olympiad|mechanics-workshop|scaling|asymptotics)[^/]*)\.html"),
("physics",r"physics-volume\d+-[^/]+\.html"),
("ib",r"quocte/(?:myp-[mp]\d+|ibdp-(?!(?:bridge|curriculum|diagnostic)\.html$)[^/]+|ib-ai-ch[^/]+|ib-ai-course)\.html"),
("ib",r"quocte/assets/ib-ai/[^/]+\.html"),
("cambridge",r"quocte/quadratics\.html"),
("singapore",r"Singapore/Scholarship/library/(?:S\d-C\d+|SG-EXT-\d+)\.html"),
]
GROUPS={
"math":("Chuyên Toán","Olympiad Mathematics"),
"junior":("Toán Junior","Junior Mathematics"),
"amc":("AMC 8 / 10 / 12","AMC 8 / 10 / 12"),
"physics":("Chuyên Lý","Olympiad Physics"),
"ib":("IB MYP / Diploma","IB MYP / Diploma"),
"cambridge":("Cambridge IGCSE / A Level","Cambridge IGCSE / A Level"),
"singapore":("Toán học bổng Singapore","Singapore Scholarship Mathematics"),
}
LINK='<link rel="stylesheet" href="/truongchuyen/books/book-studio.css">'
SCRIPT='<script defer src="/truongchuyen/books/book-studio.js"></script>'
ENTRY='<div class="bs-entry"><a href="chapters.html"><span data-bs-vi>Đọc theo từng chương</span><span data-bs-en>Browse chapters</span> →</a></div>'
def sha(s):return hashlib.sha256(s).hexdigest()
def selected(p):
    rel=p.relative_to(ROOT).as_posix()
    return next((key for key,pattern in RULES if re.fullmatch(pattern,rel)),None)
def read(p):return p.read_bytes().decode("utf-8")
def title(s,p):
    m=re.search(r"<title\b[^>]*>(.*?)</title>",s,re.I|re.S)
    return unescape(re.sub(r"<[^>]+>","",m[1])).strip() if m else p.stem
def language(s,p):
    vi=bool(re.search(r"\bdata-vi(?:\s|=|>)|<(?:(?:article)|(?:section)|(?:div)|(?:span))\b[^>]*\blang\s*=\s*['\"]vi(?:-VN)?['\"]",s,re.I))
    en=bool(re.search(r"\bdata-en(?:\s|=|>)|<(?:(?:article)|(?:section)|(?:div)|(?:span))\b[^>]*\blang\s*=\s*['\"]en(?:-[A-Z]{2})?['\"]",s,re.I))
    if vi and en:return "embedded"
    m=re.search(r"<html\b[^>]*\blang\s*=\s*['\"](vi|en)(?:-[A-Z]{2})?['\"]",s,re.I)
    return m[1].lower() if m else "unknown"
def counterpart(p,candidates):
    stem=p.stem
    pair={"-en":"-vi","-vi":"-en","-EN":"-VIE","-VIE":"-EN"}
    for suffix,other in pair.items():
        if stem.endswith(suffix):
            peer=p.with_name(stem[:-len(suffix)]+other+p.suffix)
            if peer in candidates:return peer
    return None
def bi(v,e):
    return '<span data-bs-vi>'+escape(v)+'</span><span data-bs-en>'+escape(e)+'</span>'
def url(p):return "/"+p.as_posix()
def card(t,description,links,meta):
    return '<article class="bs-card"><small>'+escape(meta)+'</small><h3>'+t+'</h3><p>'+description+'</p>'+''.join('<a href="'+escape(h,quote=True)+'">'+label+'</a>' for h,label in links)+'</article>'
def fkey(p):
    return re.sub(r"-(?:en|vi|EN|VIE)$","",p.stem)
def transform(path,s,peer):
    if 'data-bs-chapter="true"' in s: return s, []
    changes=[]
    m=re.search(r"<html\b[^>]*>",s,re.I)
    if not m: raise ValueError(f"Missing html: {path}")
    tag=m[0]
    extra=' data-bs-chapter="true"'
    if 'data-bs-reader=' not in s:extra+=' data-bs-reader="true"'
    if peer:extra+=' data-bs-peer="'+escape(url(peer),quote=True)+'"'
    newtag=tag[:-1]+extra+'>'
    s=s[:m.start()]+newtag+s[m.end():]
    changes.append((newtag,tag))
    add=('' if LINK in s else LINK)+('' if SCRIPT in s else SCRIPT)
    if add:
        end=re.search(r"</head\s*>",s,re.I)
        if end:s=s[:end.start()]+add+s[end.start():]
        else:
            at=s.index(newtag)+len(newtag)
            s=s[:at]+add+s[at:]
        changes.append((add,""))
    return s,changes
def main():
    candidates={}
    for p in sorted(ROOT.rglob("*.html")):
        group=selected(p)
        if not group:continue
        s=read(p)
        # Exclude nonreading redirect/placeholder pages. No source conversion.
        if not re.search(r"<main\b",s,re.I) or re.search(r'<meta[^>]+http-equiv\s*=\s*["\']refresh',s,re.I):continue
        candidates[p]=(group,s)
    manifest=[]; seen=set(); groups={k:[] for k in GROUPS}
    for p,(group,s) in candidates.items():
        peer=counterpart(p,candidates)
        output,changes=transform(p,s,peer)
        reconstructed=output
        for new,old in reversed(changes):
            assert reconstructed.count(new)==1,(p,new)
            reconstructed=reconstructed.replace(new,old,1)
        assert reconstructed==s,p
        oldbytes=s.encode("utf-8")
        assert oldbytes==p.read_bytes(),p
        if output!=s:p.write_bytes(output.encode("utf-8"))
        entry=dict(path=p.as_posix(),group=group,title=title(s,p),language=language(s,p),peer=peer.as_posix() if peer else None,original_sha256=sha(oldbytes),updated_sha256=sha(output.encode("utf-8")),source_preserved=True)
        manifest.append(entry)
        if p in seen:continue
        seen.add(p)
        if peer:
            seen.add(peer)
            other=candidates[peer][1]
            a,b=(p,peer) if language(s,p)=="vi" or p.stem.endswith(("-vi","-VIE")) else (peer,p)
            ta=title(candidates[a][1],a);tb=title(candidates[b][1],b)
            entry_card=card(bi(ta,tb),bi("Hai bản gốc riêng biệt","Two existing language editions"),[(url(a),"VI / VIE"),(url(b),"EN")],fkey(p).upper())
        else:
            status=language(s,p)
            description={"embedded":bi("Trang có nội dung đánh dấu EN/VI; dùng nút ngôn ngữ gốc.","Page has EN/VI content markers; use its existing language control."),"vi":bi("Trang tiếng Việt theo bản gốc.","Vietnamese source page."),"en":bi("Trang tiếng Anh theo bản gốc.","English source page."),"unknown":bi("Ngôn ngữ theo bản gốc; chưa xác nhận cặp bản dịch.","Original language; paired translation not verified.")}[status]
            entry_card=card(escape(title(s,p)),description,[(url(p),bi("Đọc chương →","Read chapter →"))],p.stem)
        groups[group].append(entry_card)
    # Cambridge study guides remain PDF/LaTeX, not falsely presented as chapter HTML.
    for name,relative in [
        ("IGCSE 0580 · Topics 02–07 · V3","quocte/topics-v3/IGCSE_0580_Topics_02_07_V3.pdf"),
        ("IGCSE 0580 · Workbook 02–07 · V3","quocte/topics-v3/IGCSE_0580_Workbook_02_07_V3.pdf"),
        ("Circle Theorems · V2","quocte/circle-theorems/Circle_Theorems_V2.pdf")]:
        p=ROOT/relative
        assert p.is_file(),p
        groups["cambridge"].append(card(escape(name),bi("Bản PDF đã xuất bản; không chuyển đổi nội dung.","Existing PDF edition; no content conversion."),[(url(p),"PDF")],"PDF"))
    for name,relative in [("IGCSE Additional Mathematics 0606","quocte/igcse-add-math.html"),("AS & A Level Mathematics 9709","quocte/alevel-math.html"),("Further Mathematics 9231","quocte/further-math.html"),("AS & A Level Physics","quocte/alevel-physics.html")]:
        p=ROOT/relative;assert p.is_file()
        groups["cambridge"].append(card(escape(name),bi("Lộ trình và học liệu hiện có; không phải chương đã chuyển đổi.","Existing pathway and resources; not a converted chapter."),[(url(p),bi("Mở học liệu","Open resources"))],"PATHWAY"))
    # Existing indexed/dynamic chapter reader has its own chapter selector; no fake links.
    assert len(manifest)>250
    root=read(BOOK/"index.html")
    if ENTRY not in root: (BOOK/"index.html").write_bytes(root.replace('<div class="bs-filter"',ENTRY+'<div class="bs-filter"',1).encode("utf-8"))
    filters=''.join('<button type="button" data-bs-filter="'+k+'" aria-pressed="false">'+bi(*GROUPS[k])+'</button>' for k in groups)
    sections=''.join('<section class="bs-section" data-group="'+k+'"><h2>'+bi(*GROUPS[k])+'</h2><div class="bs-grid">'+''.join(v)+'</div></section>' for k,v in groups.items() if v)
    doc='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chapter library | V-TALENT</title><link rel="stylesheet" href="book-studio.css"><script defer src="book-studio.js"></script></head><body class="book-studio"><header class="bs-mast"><div class="bs-wrap"><a href="./">V-TALENT 2045 · '+bi("Thư viện sách","Book library")+'</a><div><button type="button" data-bs-lang="vi" aria-pressed="true">VI</button> <button type="button" data-bs-lang="en" aria-pressed="false">EN</button></div></div></header><main><section class="bs-hero"><div class="bs-wrap"><h1>'+bi("Đọc theo từng chương","Chapter library")+'</h1><p>'+bi("Tất cả liên kết dẫn đến học liệu gốc đang có trong repository. Các cặp EN/VIE được ghép theo tên file; trang đơn giữ nguyên ngôn ngữ và công thức hiện có.","Links point to existing original resources in the repository. Paired EN/VIE pages are grouped by filename; standalone pages retain their original language and equations.")+'</p><p>TS. Đặng Minh Tuấn / Dr. Dang Minh Tuan</p></div></section><div class="bs-wrap"><div class="bs-filter"><button type="button" data-bs-filter="all" aria-pressed="true">'+bi("Tất cả","All")+'</button>'+filters+'<input type="search" id="bs-search" aria-label="Tìm chương / Search chapters"><span id="bs-count" aria-live="polite"></span></div>'+sections+'</div></main><footer class="bs-foot"><div class="bs-wrap"><a href="./">'+bi("Về thư viện sách","Back to book library")+'</a></div></footer></body></html>'
    (BOOK/"chapters.html").write_bytes(doc.encode("utf-8"))
    from collections import Counter
    report={"source_pages":len(manifest),"catalog_entries":sum(map(len,groups.values())),"by_group":dict(Counter(e["group"] for e in manifest)),"language_status":dict(Counter("paired" if e["peer"] else e["language"] for e in manifest)),"all_source_bytes_reversible":all(e["source_preserved"] for e in manifest),"pages":manifest}
    (BOOK/"chapter-manifest.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({k:v for k,v in report.items() if k!="pages"},ensure_ascii=False))
if __name__=="__main__":main()
