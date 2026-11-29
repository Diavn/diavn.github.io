(function(){
"use strict";
var d=window.VTALENT_KNOWLEDGE_GRAPH;if(!d)return;
var grade=document.getElementById("kmGrade"),level=document.getElementById("kmLevel"),search=document.getElementById("kmSearch"),svg=document.getElementById("kmDiagram");
var lang="vi";
for(var i=4;i<=12;i++){var o=document.createElement("option");o.value=i;o.textContent="Grade "+i;grade.appendChild(o);}
d.levels.forEach(function(l){var o=document.createElement("option");o.value=l.id;o.textContent="Level "+l.id;level.appendChild(o);});
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");};
function render(){
var q=search.value.toLowerCase();
var a=d.concepts.filter(function(c){return (grade.value==="all"||c.grades.indexOf(+grade.value)>=0)&&(level.value==="all"||c.level===+level.value)&&(!q||(c.code+" "+c.titleEn+" "+c.titleVi).toLowerCase().indexOf(q)>=0);});
var g={};a.forEach(function(c){(g[c.level]||(g[c.level]=[])).push(c);});
var lev=Object.keys(g),n=Math.max(1,...lev.map(function(k){return g[k].length;}));
svg.setAttribute("viewBox","0 0 1450 "+(120+n*96));
var s="",pos={};
lev.forEach(function(k,j){s+='<text x="'+(40+j*350)+'" y="25" fill="#315a52" font-size="18">LEVEL '+k+'</text>';g[k].forEach(function(c,i){var x=40+j*350,y=55+i*96;pos[c.code]=[x,y];s+='<rect x="'+x+'" y="'+y+'" width="290" height="70" rx="7" fill="'+(c.status==="online"?"#e3f0e9":"#f6f0e4")+'" stroke="#99b5aa"/><text x="'+(x+8)+'" y="'+(y+20)+'" fill="#26483e" font-size="12">'+esc((lang==="vi"?c.titleVi:c.titleEn).slice(0,37))+'</text><text x="'+(x+8)+'" y="'+(y+45)+'" fill="#866b48" font-size="11">'+c.code+'</text>';});});
svg.innerHTML=s;
document.getElementById("kmSummary").textContent=a.length+" / 27 concepts";
document.getElementById("kmCards").innerHTML=a.map(function(c){var u=c.lessonRef?"./foundations-reader.html?id="+c.lessonRef.slice(0,7)+"#"+c.lessonRef:"";return '<article class="m-feature-card"><div class="m-feature-meta">'+c.code+' · L'+c.level+' · Grade '+c.grades.join(",")+'</div><h3>'+esc(lang==="vi"?c.titleVi:c.titleEn)+'</h3><p>'+esc(lang==="vi"?c.descriptionVi:c.descriptionEn)+'</p><p>'+esc(c.formula)+'</p><p>'+esc(c.prereqs.join(" → "))+'</p>'+(u?'<a href="'+u+'">Theory →</a>':'<small>Full lesson pending</small>')+'</article>';}).join("");
document.getElementById("kmSources").innerHTML=d.sources.map(function(x){return '<article class="m-feature-card"><h3>'+esc(x.title)+'</h3><p>'+esc(x.status)+'</p></article>';}).join("");
}
grade.addEventListener("change",render);level.addEventListener("change",render);search.addEventListener("input",render);
document.getElementById("vi").addEventListener("click",function(){lang="vi";render();});
document.getElementById("en").addEventListener("click",function(){lang="en";render();});
render();
})();