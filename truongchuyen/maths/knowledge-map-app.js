(function(){
"use strict";
var d=window.VTALENT_KNOWLEDGE_GRAPH;if(!d)return;
var grade=document.getElementById("kmGrade"),level=document.getElementById("kmLevel"),search=document.getElementById("kmSearch"),svg=document.getElementById("kmDiagram");
var lang=new URLSearchParams(location.search).get("lang")==="en"?"en":"vi";
for(var i=4;i<=12;i++){var o=document.createElement("option");o.value=i;o.textContent="Grade "+i;grade.appendChild(o);}
var requestedGrade=new URLSearchParams(location.search).get("grade");if(requestedGrade&&+requestedGrade>=4&&+requestedGrade<=12)grade.value=requestedGrade;else grade.value=(new URLSearchParams(location.search).has("code")?"all":"8");
d.levels.forEach(function(l){var o=document.createElement("option");o.value=l.id;o.textContent="Level "+l.id;level.appendChild(o);});
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
function render(){
document.documentElement.lang=lang;
document.querySelectorAll("[data-vi]").forEach(function(el){el.hidden=lang!=="vi";});
document.querySelectorAll("[data-en]").forEach(function(el){el.hidden=lang!=="en";});
document.getElementById("vi").setAttribute("aria-pressed",lang==="vi"?"true":"false");
document.getElementById("en").setAttribute("aria-pressed",lang==="en"?"true":"false");
d.levels.forEach(function(l){var opt=level.querySelector('option[value="'+l.id+'"]');opt.textContent="Level "+l.id+" · "+(lang==="vi"?l.nameVi:l.nameEn);});

var q=search.value.toLowerCase().trim();
var a=d.concepts.filter(function(c){return (grade.value==="all"||c.grades.indexOf(+grade.value)>=0)&&(level.value==="all"||c.level===+level.value)&&(!q||(c.code+" "+c.titleEn+" "+c.titleVi+" "+(c.aliasCodes||[]).join(" ")+" "+(c.sourceNotes||[]).join(" ")).toLowerCase().indexOf(q)>=0);});
var g={};a.forEach(function(c){(g[c.level]||(g[c.level]=[])).push(c);});
var lev=Object.keys(g),n=Math.max(1,...lev.map(function(k){return g[k].length;}));
svg.setAttribute("viewBox","0 0 1450 "+(120+n*96));
var s="",pos={};
lev.forEach(function(k,j){s+='<text x="'+(40+j*350)+'" y="25" fill="#315a52" font-size="18">LEVEL '+k+'</text>';g[k].forEach(function(c,i){var x=40+j*350,y=55+i*96;pos[c.code]=[x,y];s+='<rect x="'+x+'" y="'+y+'" width="290" height="70" rx="7" fill="'+(c.status==="online"?"#e3f0e9":"#f6f0e4")+'" stroke="#99b5aa"/><text x="'+(x+8)+'" y="'+(y+20)+'" fill="#26483e" font-size="12">'+esc((lang==="vi"?c.titleVi:c.titleEn).slice(0,37))+'</text><text x="'+(x+8)+'" y="'+(y+45)+'" fill="#866b48" font-size="11">'+c.code+'</text>';});});
var edges='<defs><marker id="km-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#789B8F"/></marker></defs>';
var visible=0;
a.forEach(function(c){c.prereqs.forEach(function(pre){var p=pos[pre],t=pos[c.code];if(!p||!t)return;
visible++;
var x1=p[0]+290,y1=p[1]+34,x2=t[0],y2=t[1]+34;
if(x1<x2)edges+='<path d="M'+x1+' '+y1+' C'+(x1+28)+' '+y1+' '+(x2-28)+' '+y2+' '+x2+' '+y2+'" fill="none" stroke="#91AFA4" stroke-width="1.6" opacity=".65" marker-end="url(#km-arrow)"/>';
else edges+='<path d="M'+(x1-10)+' '+y1+' Q'+(x1+30)+' '+(y1+y2)/2+' '+(x1-10)+' '+y2+'" fill="none" stroke="#A9BDB1" stroke-width="1.2" opacity=".5" marker-end="url(#km-arrow)"/>';
});});
svg.innerHTML=edges+s;
document.getElementById("kmSummary").textContent=a.length+" / "+d.concepts.length+" concepts · "+visible+" visible prerequisite links";
var alignedCircleWorkbook={"GEO-CIRC-BAS-01":"A01-C02-S3"};
var alignedWorkbook={"GEO-TRI-BIS-01":"A01-C01-S2","GEO-TRI-MED-01":"A01-C01-S2","GEO-TRI-STEW-01":"A01-C01-S2","GEO-TRI-CENT-01":"A01-C01-S3","GEO-TRI-AREA-01":"A01-C01-S3","GEO-TRI-CEVA-01":"A01-C01-S3","GEO-TRI-MEN-01":"A01-C01-S3"};
var alignedAssessment={
"GEO-AREA-01":"A01-C01-S1","GEO-TRI-BASE-01":"A01-C01-S1",
"GEO-TRI-MED-01":"A01-C01-S2","GEO-TRI-BIS-01":"A01-C01-S2","GEO-TRI-STEW-01":"A01-C01-S2",
"GEO-TRI-CENT-01":"A01-C01-S3","GEO-TRI-AREA-01":"A01-C01-S3","GEO-TRI-CEVA-01":"A01-C01-S3","GEO-TRI-MEN-01":"A01-C01-S3",
"GEO-CIRC-BAS-01":"A01-C02-S1","GEO-CIRC-PTOLEMY-01":"A01-C02-S1","GEO-CIRC-POWER-01":"A01-C02-S2",
"GEO-SIM-01":"A01-C03-S1","GEO-COORD-01":"A01-C06-S2","GEO-TRANS-ROT-01":"A01-C06-S2"};
document.getElementById("kmCards").innerHTML=a.map(function(c){
 var child=(c.aliasCodes||[]).find(function(code){return code.toLowerCase()===q;});
 var theory=c.lessonRef?"./foundations-reader.html?id="+c.lessonRef.slice(0,7)+"#"+(child||c.lessonRef):"";
 var checkId=child&&child.startsWith("GEO-TRF-")?"A01-C03-S2":child&&child.startsWith("GEO-SIM-")?"A01-C03-S1":(child&&child.startsWith("GEO-CIRC-")?"A01-C02-S3":alignedAssessment[c.code]);
 var test=checkId?"./assessments.html?part="+checkId+"&lang="+lang:"";
 var practice=alignedWorkbook[c.code]?"./triangle-workbook.html?part="+alignedWorkbook[c.code]+"&lang="+lang:"";
 var circlePractice=alignedCircleWorkbook[c.code]?"./circle-workbook.html?part="+alignedCircleWorkbook[c.code]+"&lang="+lang:"";
 var status=c.status==="online"?(lang==="vi"?"Đã có bài đọc":"Online chapter"):(lang==="vi"?"Bản đồ / chưa có toàn văn":"Curriculum map / pending");
 var prereq=c.prereqs.length?(lang==="vi"?"Học trước: ":"Prerequisites: ")+c.prereqs.join(" → "):(lang==="vi"?"Không có tiên quyết trong sơ đồ":"No charted prerequisites");
 var src=c.sourceNotes&&c.sourceNotes.length?(lang==="vi"?"Gợi ý nguồn: ":"Reference topics: ")+c.sourceNotes.join("; "):"";
 return '<article class="m-feature-card"><div class="m-feature-meta">'+esc(c.code)+' · L'+c.level+' · Grade '+c.grades.join(",")+'</div><h3>'+esc(lang==="vi"?c.titleVi:c.titleEn)+'</h3>'+
 '<p>'+esc(lang==="vi"?c.descriptionVi:c.descriptionEn)+'</p><p><strong>'+esc(c.formula)+'</strong></p>'+
 '<p class="m-overline">'+esc(status)+'</p><p>'+esc(prereq)+'</p><p>'+esc(src)+'</p>'+
 (theory?'<a href="'+theory+'">'+(lang==="vi"?"Đọc lý thuyết":"Read theory")+' ↗</a>':"<small>"+(lang==="vi"?"Toàn văn đang biên soạn":"Full text pending")+"</small>")+
 (practice?'<p><a href="'+practice+'">'+(lang==="vi"?"20 bài chứng minh, lời giải cuối phần":"20 original proof tasks, end solutions")+' ↗</a></p>':"")+(circlePractice?'<p><a href="'+circlePractice+'">'+(lang==="vi"?"20 bài về tiếp tuyến và viên phân":"20 tangent/chord/segment tasks") +' ↗</a></p>':"")+
 (test?'<p><a href="'+test+'">'+(lang==="vi"?"20 câu đánh giá + lời giải":"20-item test and explanations")+' ↗</a></p>':"")+
 '</article>';
}).join("");
document.getElementById("kmSources").innerHTML=d.sources.map(function(x){var link=x.access.indexOf("https://")===0?'<a href="'+esc(x.access)+'" target="_blank" rel="noopener noreferrer">Source ↗</a>':'<small>'+esc(x.access)+'</small>';return '<article class="m-feature-card"><h3>'+esc(x.title)+'</h3><p>'+esc(x.status)+'</p><p>'+esc(x.rights||"Index and source metadata only")+'</p>'+link+'</article>';}).join("");
}
var initial=new URLSearchParams(location.search).get("code");
if(initial)search.value=initial;
grade.addEventListener("change",render);level.addEventListener("change",render);search.addEventListener("input",render);
document.getElementById("vi").addEventListener("click",function(){lang="vi";render();});
document.getElementById("en").addEventListener("click",function(){lang="en";render();});
render();
})();