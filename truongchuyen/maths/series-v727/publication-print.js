const BOOKS=[{"key":"nt-foundation","vi":"Số học nền tảng","en":"Fundamental Number Theory","rev":"F.3","count":42,"ids":["num-01","num-02","num-03","num-04","num-05","num-06","num-07"]},{"key":"nt-advanced","vi":"Số học nâng cao","en":"Advanced Number Theory","rev":"F.2","count":24,"ids":["nt-advanced-01","nt-advanced-02","nt-advanced-03","nt-advanced-04","nt-advanced-05","nt-advanced-06"]},{"key":"algebra-foundation","vi":"Đại số nền tảng","en":"Fundamental Algebra","rev":"F.3","count":35,"ids":["alg-01","alg-02","alg-03","alg-04","alg-05","alg-06","alg-07"]},{"key":"algebra-advanced","vi":"Đại số nâng cao","en":"Advanced Algebra","rev":"F.2","count":24,"ids":["adv-alg-01","adv-alg-02","adv-alg-03","adv-alg-04","adv-alg-05","adv-alg-06"]},{"key":"combinatorics-foundation","vi":"Tổ hợp nền tảng","en":"Fundamental Combinatorics","rev":"F.4","count":30,"ids":["comb-01a","comb-01b","comb-02","comb-03","comb-04a","comb-04b"]},{"key":"combinatorics-advanced","vi":"Tổ hợp nâng cao","en":"Advanced Combinatorics","rev":"F.4","count":24,"ids":["adv-comb-01","adv-comb-02","adv-comb-03","adv-comb-04","adv-comb-05","adv-comb-06"]},{"key":"graph-theory","vi":"Lý thuyết đồ thị","en":"Graph Theory","rev":"F.4","count":35,"ids":["graph-g01","graph-g02","graph-g03","graph-g04","graph-g05","graph-g06","graph-g07"]},{"key":"sequences","vi":"Dãy số và Quy nạp","en":"Sequences and Induction","rev":"F.5","count":28,"ids":["seq-01a","proof-02a","proof-02b","seq-02a","seq-02b","seq-02c","seq-02d"]},{"key":"geometry-advanced","vi":"Đường tròn nâng cao","en":"Advanced Circular Geometry","rev":"F.6","count":20,"ids":["geo-circle-segments"]},{"key":"geometry-other","vi":"Hình học tam giác, đồng dạng và biến hình","en":"Triangle Geometry, Similarity and Transformations","rev":"HTML F.6","count":80,"ids":["geo-triangle-stewart","geo-ceva-menelaus","geo-similarity","geo-transformations"]},{"key":"geo-triangle-stewart","vi":"Đường phân giác, trung tuyến và Stewart","en":"Angle Bisectors, Medians and Stewart","rev":"F.6 HTML / G.2 PDF candidate","count":20,"ids":["geo-triangle-stewart"]},{"key":"geo-ceva-menelaus","vi":"Ceva, Menelaus và tỉ số diện tích","en":"Ceva, Menelaus and Area Ratios","rev":"F.6 HTML / G.2 PDF candidate","count":20,"ids":["geo-ceva-menelaus"]},{"key":"geo-similarity","vi":"Đồng dạng và quy luật tỉ lệ","en":"Similarity and Scaling Laws","rev":"F.6 HTML / G.2 PDF candidate","count":20,"ids":["geo-similarity"]},{"key":"geo-transformations","vi":"Vị tự, phép quay và biến hình","en":"Homothety, Rotation and Transformations","rev":"F.6 HTML / G.2 PDF candidate","count":20,"ids":["geo-transformations"]}];
(async function(){
"use strict";
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search), lang=params.get("lang")==="en"?"en":"vi", vi=lang==="vi";
document.documentElement.lang=lang;
const book=BOOKS.find(b=>b.key===params.get("book"));
const status=$("status"), root=$("content"), print=$("print"), sol=$("solutions");
const message=(a,b)=>vi?a:b;
if(!book){status.textContent=message("Chọn tập từ trang đồng bộ xuất bản.","Choose a volume from the publication register.");return;}
$("title").textContent=book[lang];document.title=book[lang]+" | V-TALENT G.1";
$("subtitle").textContent=message("TS. Đặng Minh Tuấn · Bản in từ HTML đã rà soát · ","Dr. Dang Minh Tuan · Print edition of reviewed HTML · ")+book.rev;
$("toggle").href="?book="+book.key+"&lang="+(vi?"en":"vi");
$("toggle").textContent=vi?"English":"Tiếng Việt";
$("print").textContent=message("In / Lưu PDF","Print / Save PDF");$("solution-label").textContent=message("Hiện lời giải","Show solutions");
status.textContent=message("Đang tải các chương…","Loading chapters…");
try{
let total=0, items=[];
for(const id of book.ids){
const url=new URL("learn/"+id+"-"+lang+".html",location.href);
const response=await fetch(url,{credentials:"same-origin"});if(!response.ok)throw Error(id+" HTTP "+response.status);
const doc=new DOMParser().parseFromString(await response.text(),"text/html");
if(doc.documentElement.lang!==lang)throw Error(id+" language");
const article=doc.querySelector("main article.lesson"),heading=doc.querySelector(".hero h1");
if(!article||!heading)throw Error(id+" structure");
const problems=[...article.querySelectorAll("li[id^='p']")];
if(!problems.length||problems.some((p,i)=>p.id!=="p"+(i+1)||p.querySelectorAll("details").length!==1))throw Error(id+" problem anchors");
total+=problems.length;
article.querySelectorAll("script,iframe,object,embed,form,nav,label,textarea,button,.lab").forEach(e=>e.remove());
const lab=article.querySelector("#lab");if(lab)lab.remove();
const localIds=new Set([...article.querySelectorAll("[id]")].map(e=>e.id));
for(const e of article.querySelectorAll("*")){
for(const at of [...e.attributes]){
if(/^on/i.test(at.name))e.removeAttribute(at.name);
else if(at.name==="href"||at.name==="src"||at.name==="xlink:href"){
if(at.value.startsWith("#")){if(localIds.has(at.value.slice(1)))e.setAttribute(at.name,"#"+id+"-"+at.value.slice(1));}
else {const u=new URL(at.value,url);if(!["https:","http:"].includes(u.protocol))e.removeAttribute(at.name);else e.setAttribute(at.name,u.href);}
}else if(at.value.includes("url(#"))e.setAttribute(at.name,at.value.replace(/url\(#([^)]+)\)/g,(m,k)=>localIds.has(k)?"url(#"+id+"-"+k+")":m));
}
if(e.id)e.id=id+"-"+e.id;
}
article.querySelectorAll("details").forEach(d=>d.open=true);
const section=document.createElement("section");section.className="print-chapter";
const h=document.createElement("h2");h.textContent=id.toUpperCase()+" · "+heading.textContent;
const p=document.createElement("p"),a=document.createElement("a");p.className="source-link";a.href=url.href;a.textContent=message("Bài học tương tác gốc / ","Original interactive lesson / ")+id;p.append(a);
section.append(h,p,document.importNode(article,true));items.push(section);
}
if(total!==book.count)throw Error("Expected "+book.count+" problem IDs, found "+total);
root.replaceChildren(...items);
status.textContent=message("Đang định dạng công thức…","Typesetting equations…");
if(!window.MathJax?.startup?.promise)throw Error("MathJax unavailable");
await window.MathJax.startup.promise;await window.MathJax.typesetPromise([root]);
status.textContent=total+message(" mã bài · "+book.ids.length+" chuyên đề · Bản in sẵn sàng."," problem IDs · "+book.ids.length+" modules · Ready to print.");
print.disabled=false;print.addEventListener("click",()=>window.print());
sol.disabled=false;sol.addEventListener("change",()=>root.classList.toggle("hide-solutions",!sol.checked));
}catch(err){status.textContent=message("Chưa thể in an toàn: ","Print not ready: ")+err.message;print.disabled=true;}
})();