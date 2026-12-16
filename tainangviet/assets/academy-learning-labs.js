
(function(){

function paired(rows){
  if(!Array.isArray(rows)||rows.some(r=>!Array.isArray(r)||r.length!==2||r.some(v=>v!==null&&!Number.isFinite(v))))return null;
  const diffs=rows.map(r=>r.some(v=>v===null)?null:r[0]-r[1]),d=diffs.filter(v=>v!==null),n=d.length;
  if(!n)return {diffs,n,mean:null,median:null,sd:null,se:null};
  const mean=d.reduce((a,b)=>a+b,0)/n,s=[...d].sort((a,b)=>a-b),median=(s[Math.floor((n-1)/2)]+s[Math.floor(n/2)])/2;
  const sd=n>1?Math.sqrt(d.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)):null;
  return {diffs,n,mean,median,sd,se:sd===null?null:sd/Math.sqrt(n)};
}
function parseDecimal(raw){
  const s=String(raw).trim();
  if(s===""||s.toUpperCase()==="NA")return {kind:"missing"};
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)||!Number.isFinite(Number(s)))return {kind:"invalid"};
  return {kind:"number",value:Number(s)};
}
function classify(t,rh,op){
  if(!["AND","OR"].includes(op))return "INVALID";
  const a=parseDecimal(t),b=parseDecimal(rh);
  if(a.kind==="missing"||b.kind==="missing")return "MISSING";
  if(a.kind!=="number"||b.kind!=="number"||b.value<0||b.value>100)return "INVALID";
  const x=a.value>=30,y=b.value>=70;
  return (op==="AND"?x&&y:x||y)?"FLAG":"NO FLAG";
}
function metrics(obs,pred){
  if(!Array.isArray(obs)||!Array.isArray(pred)||!obs.length||obs.length!==pred.length||![...obs,...pred].every(Number.isFinite))return null;
  const errors=obs.map((v,i)=>v-pred[i]);
  return {mae:errors.reduce((s,v)=>s+Math.abs(v),0)/errors.length,rmse:Math.sqrt(errors.reduce((s,v)=>s+v*v,0)/errors.length)};
}
function waterBalance(cap,start,demand,rain){
  if(!Array.isArray(rain)||!rain.length||![cap,start,demand,...rain].every(v=>Number.isFinite(v)&&v>=0)||start>cap)return null;
  let s=start;
  const rows=rain.map((r,i)=>{const before=s,overflow=Math.max(0,s+r-cap),available=Math.min(cap,s+r),served=Math.min(demand,available),unmet=demand-served;s=available-served;return {day:i+1,start:before,rain:r,overflow,served,unmet,end:s}});
  const total=k=>rows.reduce((a,r)=>a+r[k],0);
  return {rows,overflow:total("overflow"),served:total("served"),unmet:total("unmet"),end:s,residual:start+total("rain")-total("overflow")-total("served")-s};
}

const $=id=>document.getElementById(id), vi=()=>document.documentElement.lang!=="en", tr=(v,en)=>vi()?v:en, fmt=v=>v===null?"NA":v.toFixed(3), invalid=()=>tr("Dữ liệu không hợp lệ","Invalid input");
function number(id,allowMissing=false){const el=$(id);if(el.validity.badInput||!el.validity.valid)return NaN;if(el.value==="")return allowMissing?null:NaN;return el.valueAsNumber}
function render(){
  const pairs=Array.from({length:3},(_,i)=>[number("sun"+i,true),number("shade"+i,true)]),r=paired(pairs);
  for(let i=0;i<3;i++)$("diff"+i).textContent=r?fmt(r.diffs[i]):"—";
  $("paired-result").textContent=r?"n = "+r.n+"/3; mean = "+fmt(r.mean)+" K; median = "+fmt(r.median)+" K; SD = "+fmt(r.sd)+" K; SE = "+fmt(r.se)+" K":invalid();
  const result=classify($("logic-t").value,$("logic-rh").value,$("logic-op").value);
  $("logic-result").textContent=result+" — "+({MISSING:tr("Thiếu dữ liệu","Missing input"),INVALID:invalid(),FLAG:tr("Thỏa quy tắc giả lập","Simulated rule met"),"NO FLAG":tr("Không thỏa quy tắc giả lập","Simulated rule not met")}[result]);
  const obs=Array.from({length:3},(_,i)=>number("obs"+i)),a=metrics(obs,Array.from({length:3},(_,i)=>number("preda"+i))),b=metrics(obs,Array.from({length:3},(_,i)=>number("predb"+i)));
  $("prediction-result").textContent=a&&b?"A: MAE = "+fmt(a.mae)+"; RMSE = "+fmt(a.rmse)+" | B: MAE = "+fmt(b.mae)+"; RMSE = "+fmt(b.rmse):invalid();
  const w=waterBalance(number("water-cap"),number("water-start"),number("water-demand"),Array.from({length:5},(_,i)=>number("rain"+i)));
  $("water-result").textContent=w?tr("Thiếu: ","Unmet: ")+fmt(w.unmet)+" L; "+tr("Tràn: ","Overflow: ")+fmt(w.overflow)+" L; "+tr("Cuối kỳ: ","Final: ")+fmt(w.end)+" L; "+tr("Sai số bảo toàn: ","Conservation residual: ")+fmt(w.residual)+" L":invalid();
  $("water-rows").replaceChildren();
  if(w)for(const row of w.rows){const el=document.createElement("tr");for(const k of ["day","start","rain","overflow","served","unmet","end"]){const cell=document.createElement(k==="day"?"th":"td");if(k==="day")cell.scope="row";cell.textContent=k==="day"?String(row[k]):fmt(row[k]);el.append(cell)}$("water-rows").append(el)}
}
const defaults={paired:{sun0:29,shade0:27,sun1:32,shade1:29,sun2:30,shade2:28},logic:{"logic-t":30,"logic-rh":70,"logic-op":"AND"},prediction:{obs0:21,preda0:20,predb0:22,obs1:22,preda1:22,predb1:22,obs2:26,preda2:24,predb2:22},water:{"water-cap":20,"water-start":8,"water-demand":5,rain0:0,rain1:0,rain2:10,rain3:0,rain4:0}};
document.querySelectorAll(".lab-panel input,.lab-panel select").forEach(el=>el.addEventListener("input",render));
document.querySelectorAll("[data-lab-reset]").forEach(el=>el.addEventListener("click",()=>{for(const [id,v] of Object.entries(defaults[el.dataset.labReset]))$(id).value=String(v);render()}));
document.addEventListener("vt-language-change",render);
render();
})();
