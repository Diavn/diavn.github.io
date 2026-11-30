"use strict";
(() => {
 const DATA=window.VTALENT_MATH_ASSESSMENTS?.chapters;
 const chapterSelect=document.getElementById("chapterSelect");
 const select=document.getElementById("partSelect"),form=document.getElementById("mQuizForm");
 if(!DATA||!chapterSelect||!select||!form)return;
 const questions=document.getElementById("mQuizQuestions");
 const intro=document.getElementById("mQuizIntro");
 const feedback=document.getElementById("mQuizFeedback");
 const transfer=document.getElementById("mWrittenTask");
 const params=new URLSearchParams(location.search);
 let lang=params.get("lang")==="en"?"en":"vi";
 const requested=params.get("part");
 let chapterCode=requested?.match(/^A01-C0[1256](?=-S)/)?.[0] || "A01-C05";
 let db=DATA[chapterCode]||DATA["A01-C05"];
 let current=Math.max(0,db.parts.findIndex(p=>p.id===requested));
 let submitted=false;
 const escape=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
 const tr=(vi,en)=>lang==="vi"?vi:en;
 function syncLanguage(){
   document.documentElement.lang=lang;
   document.querySelectorAll("[data-vi]").forEach(x=>x.hidden=lang!=="vi");
   document.querySelectorAll("[data-en]").forEach(x=>x.hidden=lang!=="en");
   document.getElementById("vi").setAttribute("aria-pressed",String(lang==="vi"));
   document.getElementById("en").setAttribute("aria-pressed",String(lang==="en"));
 }
 function orderFor(i){const shift=(i*7+3)%4;return [0,1,2,3].map(k=>(k+shift)%4);}
 function part(){return db.parts[current];}
 function syncURL(){
   const url=new URL(location.href);url.searchParams.set("part",part().id);
   url.searchParams.set("lang",lang);history.replaceState(null,"",url);
 }
 function render(){
   chapterSelect.innerHTML=Object.keys(DATA).sort().map(code=>'<option value="'+escape(code)+'">'+escape(code+" · "+(lang==="vi"?DATA[code].titleVi:DATA[code].titleEn))+'</option>').join("");
   chapterSelect.value=chapterCode;
   select.innerHTML=db.parts.map((p,i)=>'<option value="'+i+'">'+escape(lang==="vi"?p.titleVi:p.titleEn)+'</option>').join("");
   select.value=String(current);
   intro.innerHTML='<p class="m-overline">'+escape(chapterCode)+' · '+tr("PHẦN HỌC","LEARNING PART")+' '+(current+1)+'/'+db.parts.length+'</p>'
     +'<h2>'+escape(lang==="vi"?part().titleVi:part().titleEn)+'</h2>'
     +'<p>'+tr("20 câu · 5 điểm/câu · một đáp án đúng · xem lời giải sau khi nộp","20 questions · 5 points each · one correct answer · explanations after submission")+'</p>'
     +'<div class="m-pdf-links"><a href="./books/VTalent_Maths_Assessment_'+escape(part().id)+'_VIE.pdf" lang="vi">PDF VIE · 20 '+tr("câu","items")+'</a>'
     +'<a href="./books/VTalent_Maths_Assessment_'+escape(part().id)+'_EN.pdf" lang="en">PDF EN · 20 '+tr("câu","items")+'</a></div>';
   const bank=part().questions;
   questions.innerHTML=bank.map((q,i)=>{
     const opts=orderFor(i),text=lang==="en"?(q.optionsEn||q.options):q.options;
     return '<fieldset class="m-quiz-question" id="aq-'+i+'"><legend><strong>'+(i+1)+'.</strong> '+escape(lang==="vi"?q.vi:q.en)+'</legend>'
       +(q.theoryRef?'<p class="m-quiz-theory"><a href="./foundations-reader.html?id='+escape(q.theoryRef.slice(0,7))+'#'+escape(q.theoryRef)+'">'+tr("Cần ôn tập? Xem kiến thức nền tảng","Need a reminder? Review the prerequisite theory")+' · '+escape((q.conceptCodes||[]).join(" / "))+' ↗</a></p>':"")
       +'<div class="m-choice-list">'+opts.map((k,j)=>'<label class="m-quiz-choice"><input type="radio" name="q'+i+'" value="'+k+'"><span class="m-choice-letter">'+String.fromCharCode(65+j)+'</span><span>'+escape(text[k])+'</span></label>').join("")+'</div>'
       +'<div class="m-item-feedback" id="af-'+i+'" hidden></div></fieldset>';
   }).join("");
   feedback.innerHTML="";transfer.innerHTML="";transfer.hidden=true;submitted=false;
   syncLanguage();syncURL();
 }
 function showWrittenPrompt(){
   const p=part();if(!p.writtenTaskVi&&!p.writtenTaskEn)return;
   const rubric=(p.rubric||[]).map(x=>'<li>'+escape(lang==="vi"?x.criterionVi:x.criterionEn)+' ('+x.max+' '+tr("điểm","points")+')</li>').join("");
   transfer.innerHTML='<h2>'+tr("Nhiệm vụ chuyển giao độc lập","Independent transfer task")+'</h2>'
     +'<p>'+escape(lang==="vi"?p.writtenTaskVi:p.writtenTaskEn)+'</p>'
     +'<p class="muted">'+tr("Nhiệm vụ tự luận này không được chấm tự động; giáo viên có thể đánh giá lập luận dựa trên tiêu chí dưới đây.","This written task is not machine-graded; teachers may assess reasoning against the rubric below.")+'</p>'
     +'<ul>'+rubric+'</ul>';
   transfer.hidden=false;
 }
 function score(){
   if(submitted)return;let correct=0,answered=0;const bank=part().questions;
   for(let i=0;i<bank.length;i++){
     const q=bank[i],field=document.getElementById("aq-"+i);
     const selected=field.querySelector('input[name="q'+i+'"]:checked');
     const right=selected&&Number(selected.value)===q.answer;
     if(selected)answered++;if(right)correct++;
     const result=document.getElementById("af-"+i);
     const texts=lang==="en"?(q.optionsEn||q.options):q.options;
     result.hidden=false;result.className="m-item-feedback "+(right?"correct":"incorrect");
     result.innerHTML='<strong>'+tr(right?"Đúng":"Cần xem lại",right?"Correct":"Review needed")+'</strong>'
       +'<p>'+tr("Đáp án: ","Correct answer: ")+escape(texts[q.answer])+'</p>'
       +'<p>'+escape(lang==="vi"?q.explanationVi:q.explanationEn)+'</p>'
       +(q.theoryRef?'<p class="m-theory-return"><a href="./foundations-reader.html?id='+escape(q.theoryRef.slice(0,7))+'#'+escape(q.theoryRef)+'">'+tr("Đọc lại lý thuyết gốc · ","Review prerequisite lesson · ")+escape((q.conceptCodes||[]).join(", "))+' ↗</a></p>':"");
     field.querySelectorAll("input").forEach(x=>x.disabled=true);
   }
   const points=correct*5;
   feedback.innerHTML='<div class="m-quiz-summary" tabindex="-1"><strong>'+tr("Kết quả: ","Score: ")+points+'/100</strong>'
     +'<p>'+tr("Đúng ","Correct ")+correct+'/20 · '+tr("Đã trả lời ","Answered ")+answered+'/20. '
     +tr("Xem giải thích và tự trình bày lại lập luận.","Review explanations and independently reconstruct the reasoning.")+'</p></div>';
   submitted=true;showWrittenPrompt();feedback.querySelector(".m-quiz-summary").focus({preventScroll:false});
 }
 document.getElementById("vi").addEventListener("click",()=>{lang="vi";render();});
 document.getElementById("en").addEventListener("click",()=>{lang="en";render();});
 chapterSelect.addEventListener("change",()=>{chapterCode=chapterSelect.value;db=DATA[chapterCode];current=0;render();});
 select.addEventListener("change",()=>{current=Number(select.value);render();});
 form.addEventListener("submit",e=>{e.preventDefault();score();});
 document.getElementById("mQuizReset").addEventListener("click",render);
 render();
})();
