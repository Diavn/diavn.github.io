"use strict";
(() => {
 const db=window.VTALENT_COMPETITIONS,grid=document.getElementById("compGrid");
 if(!db||!grid)return;
 let lang=new URLSearchParams(location.search).get("lang")==="en"?"en":"vi";
 const esc=x=>String(x??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]));
 const rel=' target="_blank" rel="noopener noreferrer"';
 function renderYears(){
   const year=document.getElementById("compYear").value;
   const rows=(db.yearResources||[]).filter(r=>year==="all"||String(r.year)===year);
   const to=lang==="vi"?"VI":"EN";
   document.getElementById("yearArchiveGrid").innerHTML=rows.map(r=>
     '<article class="m-feature-card m-year-resource"><div class="m-feature-meta">'+esc(r.competition)+' · '+r.year+'</div>'+
     '<h3>'+esc(r.paper)+'</h3>'+
     '<p>'+esc(r.release)+'</p>'+
     '<p class="m-comp-status">'+esc(r.provenance)+'</p>'+
     '<p class="m-comp-tags">'+r.topic.map(t=>'<span>'+esc(t)+'</span>').join("")+'</p>'+
     '<div class="m-comp-links"><a href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer">'+
       (lang==="vi"?"Mở nguồn gốc":"Open source")+' ↗</a></div>'+
     '</article>').join("");
   document.getElementById("yearArchiveSummary").textContent=
     (lang==="vi"?"Đã xác minh ":"Verified ")+rows.length+" / "+(db.yearResources||[]).length+
     (lang==="vi"?" đường dẫn theo năm":" year-specific links");
 }
 function refresh(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-vi]").forEach(e=>e.hidden=lang!=="vi");
  document.querySelectorAll("[data-en]").forEach(e=>e.hidden=lang!=="en");
  document.getElementById("vi").setAttribute("aria-pressed",String(lang==="vi"));
  document.getElementById("en").setAttribute("aria-pressed",String(lang==="en"));
  const level=document.getElementById("compLevel").value;
  const type=document.getElementById("compType").value;
  const q=document.getElementById("compSearch").value.trim().toLowerCase();
  const items=db.entries.filter(e=>{
    if(level!=="all"&&!e.level.includes(Number(level)))return false;
    if(type!=="all"&&e.category!==type)return false;
    const corpus=[e.code,e.name,e.country,...e.topic,e.vi,e.en].join(" ").toLowerCase();
    return !q||corpus.includes(q);
  });
  grid.innerHTML=items.map(e=>'<article class="m-feature-card m-competition-card">'+
    '<div class="m-feature-meta">'+esc(e.code)+' · '+esc(e.category.toUpperCase())+'</div>'+
    '<h3>'+esc(e.name)+'</h3><p>'+esc(lang==="vi"?e.vi:e.en)+'</p>'+
    '<p class="m-comp-meta">'+esc(e.country)+' · '+e.level.map(x=>"L"+x).join(" / ")+'</p>'+
    '<p class="m-comp-tags">'+e.topic.map(t=>'<span>'+esc(t)+'</span>').join(" ")+'</p>'+
    '<p class="m-comp-status">'+esc(e.status)+'</p>'+
    '<div class="m-comp-links">'+(e.official?'<a href="'+esc(e.official)+'"'+rel+'>'+ (lang==="vi"?"Nguồn tổ chức":"Organizer source")+' ↗</a>':"")+
      '<a href="'+esc(e.archive)+'"'+rel+'>'+ (lang==="vi"?"Kho tham khảo":"Reference archive")+' ↗</a></div>'+
    '</article>').join("")||'<p>'+ (lang==="vi"?"Không tìm thấy mục phù hợp.":"No matching competitions.")+'</p>';
  document.getElementById("compSummary").textContent=(lang==="vi"?"Hiển thị ":"Showing ")+items.length+" / "+db.entries.length+(lang==="vi"?" kỳ thi":" competitions");
  renderYears();
  const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState(null,"",url);
 }
 document.getElementById("vi").addEventListener("click",()=>{lang="vi";refresh()});
 document.getElementById("en").addEventListener("click",()=>{lang="en";refresh()});
 for(const id of ["compLevel","compType","compSearch"]){document.getElementById(id).addEventListener(id==="compSearch"?"input":"change",refresh);}
 document.getElementById("compYear").addEventListener("change",renderYears);
 refresh();
})();
