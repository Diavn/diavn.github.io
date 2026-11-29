"use strict";
(() => {
 const db=window.VTALENT_MATH_ASSESSMENTS?.chapters?.["A01-C05"];
 const select=document.getElementById("partSelect"),form=document.getElementById("mQuizForm");
 if(!db||!select||!form)return;
 const questions=document.getElementById("mQuizQuestions");
 const intro=document.getElementById("mQuizIntro");
 const feedback=document.getElementById("mQuizFeedback");
 let lang=new URLSearchParams(location.search).get("lang")==="en"?"en":"vi";
 let current=0;let submitted=false;
 const escape=s=>String(s).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
 const tr=(vi,en)=>lang==="vi"?vi:en;
 function syncLanguage(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-vi]").forEach(x=>x.hidden=lang!=="vi");
  document.querySelectorAll("[data-en]").forEach(x=>x.hidden=lang!=="en");
  document.getElementById("vi").setAttribute("aria-pressed",String(lang==="vi"));
  document.getElementById("en").setAttribute("aria-pressed",String(lang==="en"));
 }
 function orderFor(i){const shift=(i*7+3)%4;return [0,1,2,3].map(k=>(k+shift)%4);}
 function part(){return db.parts[current]}
 function syncURL(){
  const next=new URL(location.href);
  next.searchParams.set("part",part().id);
  next.searchParams.set("lang",lang);
  history.replaceState(null,"",next);
 }
 function render(){
  const previous=select.value;
  select.innerHTML=db.parts.map((p,i)=>'<option value="'+i+'">'+escape((lang==="vi"?p.titleVi:p.titleEn))+'</option>').join("");
  select.value=String(current);
  intro.innerHTML='<p class="m-overline">A01-C05 · '+tr("PHẦN HỌC","LEARNING PART")+' '+(current+1)+'/3</p><h2>'+escape(lang==="vi"?part().titleVi:part().titleEn)+'</h2><p>'+tr("20 câu · 5 điểm/câu · một đáp án đúng · xem giải thích sau khi nộp","20 questions · 5 points each · one correct option · explanations after submission")+'</p>'+'<div class="m-pdf-links"><a href="./books/VTalent_Maths_Assessment_'+escape(part().id)+'_VIE.pdf" lang="vi">PDF VIE · 20 '+tr('câu','items')+'</a><a href="./books/VTalent_Maths_Assessment_'+escape(part().id)+'_EN.pdf" lang="en">PDF EN · 20 '+tr('câu','items')+'</a></div>';
  const bank=part().questions;
  questions.innerHTML=bank.map((q,i)=>{
   const opts=orderFor(i),texts=lang==="en"?(q.optionsEn||q.options):q.options;
   return '<fieldset class="m-quiz-question" id="aq-'+i+'"><legend><strong>'+(i+1)+'.</strong> '+escape(lang==="vi"?q.vi:q.en)+'</legend><div class="m-choice-list">'+opts.map((k,j)=>'<label class="m-quiz-choice"><input type="radio" name="q'+i+'" value="'+k+'"><span class="m-choice-letter">'+String.fromCharCode(65+j)+'</span><span>'+escape(texts[k])+'</span></label>').join("")+'</div><div class="m-item-feedback" id="af-'+i+'" hidden></div></fieldset>';
  }).join("");
  feedback.innerHTML="";submitted=false;
  syncLanguage();syncURL();
 }
 function score(){
  if(submitted)return;
  let correct=0,answered=0;
  const bank=part().questions;
  for(let i=0;i<bank.length;i++){
   const q=bank[i],field=document.getElementById("aq-"+i);
   const selected=field.querySelector('input[name="q'+i+'"]:checked');
   const right=selected&&Number(selected.value)===q.answer;
   if(selected)answered++;
   if(right)correct++;
   const result=document.getElementById("af-"+i);
   const options=lang==="en"?(q.optionsEn||q.options):q.options;
   result.hidden=false;
   result.className="m-item-feedback "+(right?"correct":"incorrect");
   result.innerHTML='<strong>'+tr(right?"Đúng":"Cần xem lại",right?"Correct":"Review needed")+'</strong><p>'+tr("Đáp án: ","Correct answer: ")+escape(options[q.answer])+'</p><p>'+escape(lang==="vi"?q.explanationVi:q.explanationEn)+'</p>';
   field.querySelectorAll("input").forEach(input=>input.disabled=true);
  }
  const points=correct*5;
  feedback.innerHTML='<div class="m-quiz-summary" tabindex="-1"><strong>'+tr("Kết quả: ","Score: ")+points+'/100</strong><p>'+tr("Đúng ","Correct ")+correct+'/20 · '+tr("Đã trả lời ","Answered ")+answered+'/20. '+tr("Hãy đọc phần giải thích và thử lại bằng lập luận độc lập.","Review the explanations, then retry with independent reasoning.")+'</p></div>';
  submitted=true;
  feedback.querySelector(".m-quiz-summary").focus({preventScroll:false});
 }
 document.getElementById("vi").addEventListener("click",()=>{lang="vi";render();});
 document.getElementById("en").addEventListener("click",()=>{lang="en";render();});
 select.addEventListener("change",()=>{current=Number(select.value);render()});
 form.addEventListener("submit",e=>{e.preventDefault();score()});
 document.getElementById("mQuizReset").addEventListener("click",render);
 const requested=new URLSearchParams(location.search).get("part");
 const index=db.parts.findIndex(p=>p.id===requested);
 if(index>=0)current=index;
 render();
})();
