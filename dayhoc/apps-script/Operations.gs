// DayHoc V1.4 — internal audit and monthly draft. No external sends/shares.
function audit14_(sessions,enrollments,attendance,from,to){
 const result=[];
 const validDate=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x);
 const byKey=new Map();
 for(const a of attendance){const k=JSON.stringify([a.sessionId,a.enrollmentId]);const xs=byKey.get(k)||[];xs.push(a);byKey.set(k,xs);}
 for(const e of enrollments){
  if(!validDate(e.start)|| (e.end&&!validDate(e.end))){result.push({type:"ENROLLMENT_DATE",enrollmentId:e.id,sessionId:"",date:"",detail:"Thiếu ngày đăng ký hợp lệ"});continue;}
  // Historical pauses cannot be reconstructed from current status. Audit ACTIVE only.
  if(e.status!=="ACTIVE")continue;
  const held=sessions.filter(s=>s.classId===e.classId&&s.status==="HELD"&&validDate(s.date)&&s.date>=from&&s.date<=to&&s.date>=e.start&&(!e.end||s.date<=e.end)).sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
  let streak=0;
  for(const s of held){
   const records=byKey.get(JSON.stringify([s.id,e.id]))||[];
   if(records.length!==1||records[0].check!=="OK"||records[0].status==="PD"){
    result.push({type:records.length===0?"MISSING_ATTENDANCE":"REVIEW_ATTENDANCE",enrollmentId:e.id,sessionId:s.id,date:s.date,detail:"Cần xác minh; không suy ra nghỉ"});streak=0;continue;
   }
   const a=records[0]; if(a.status==="MU")continue;
   if(["AE","AU"].includes(a.status)){streak++;if(streak===2)result.push({type:"TWO_ABSENCES",enrollmentId:e.id,sessionId:s.id,date:s.date,detail:"Hai buổi chính liên tiếp nghỉ trong kỳ"});}
   else streak=0;
  }
 }
 return result;
}
function period14_(month){
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))throw Error('Nhập tháng YYYY-MM.');
 const [y,m]=month.split('-').map(Number);if(y<2000||y>2100)throw Error('Năm không hợp lệ.');
 return {from:month+'-01',to:month+'-'+String(new Date(Date.UTC(y,m,0)).getUTCDate()).padStart(2,'0')};
}
function auditInputs14_(d){
 return {sessions:[...d.sessions.entries()].map(([id,x])=>({id,classId:String(x[1]),date:day_(x[2]),status:x[6]})),enrollments:[...d.enrollments.entries()].map(([id,x])=>({id,classId:String(x[2]),start:day_(x[3]),end:day_(x[4]),status:x[6]}))};
}
function previewMonthlyAudit14(month){
 actor_(true);const d=db_(book_()),p=period14_(String(month)),i=auditInputs14_(d);
 return audit14_(i.sessions,i.enrollments,d.history,p.from,p.to);
}
function monthlyDraft14(studentId,month){
 actor_(true);const d=db_(book_()),p=period14_(String(month)),id=String(studentId||'').trim(),st=d.students.get(id);
 if(!st||!st[1])throw Error('Không tìm thấy hồ sơ.');
 const es=[...d.enrollments.entries()].filter(([eid,e])=>String(e[1])===id);
 const i=auditInputs14_(d),ids=new Set(es.map(([eid])=>eid));
 const warnings=audit14_(i.sessions,i.enrollments.filter(x=>ids.has(x.id)),d.history,p.from,p.to);
 const invalid=d.history.filter(h=>ids.has(h.enrollmentId)&&(!h.date||(h.date>=p.from&&h.date<=p.to&&(h.check!=='OK'||h.status==='PD'))));
 if(invalid.length||warnings.some(w=>w.type!=='TWO_ABSENCES'))throw Error('Còn bản ghi cần đối soát trước khi lập báo cáo.');
 if(es.some(([eid,e])=>e[6]!=='ACTIVE'))throw Error('Có đăng ký không ACTIVE: cần đối soát lịch sử trạng thái thủ công trước khi lập báo cáo tháng.');
 const lines=['BÁO CÁO HỌC TẬP THÁNG '+month,'Học sinh: '+String(st[1]),''];
 for(const [eid,e] of es){
  const c=d.classes.get(String(e[2]))||[],h=d.history.filter(x=>x.enrollmentId===eid&&x.date>=p.from&&x.date<=p.to&&x.check==='OK');
  const count=s=>h.filter(x=>x.status===s).length,P=count('P'),M=count('MU'),A=count('AE')+count('AU');
  const rate=P+A?Math.round(1000*P/(P+A))/10+'%':'Chưa đủ dữ liệu';
  lines.push(String(c[1]||e[2])+' — '+String(c[2]||'')+' / '+String(c[3]||''),'Học chính: '+P+'; học bù: '+M+'; nghỉ: '+A,'Chuyên cần buổi chính: '+rate,'Minh chứng và nhận xét: [Giáo viên bổ sung]','Mục tiêu tháng tiếp theo: [Giáo viên bổ sung]','');
 }
 lines.push('Báo cáo dự thảo nội bộ; giáo viên kiểm tra và bổ sung nhận xét trước khi gửi.');
 return lines.join('\n');
}
function monthlyAuditMenu14(){
 owner13_();const ui=SpreadsheetApp.getUi(),p=ui.prompt('Kiểm tra tháng','Nhập YYYY-MM',ui.ButtonSet.OK_CANCEL);if(p.getSelectedButton()!==ui.Button.OK)return;
 const rows=previewMonthlyAudit14(p.getResponseText().trim());
 const counts={};rows.forEach(x=>counts[x.type]=(counts[x.type]||0)+1);
 ui.alert('Tổng '+rows.length+' cảnh báo\n'+Object.entries(counts).map(([k,v])=>k+': '+v).join('\n')+'\nChi tiết: chạy previewMonthlyAudit14 trong giao diện nội bộ được cấp quyền hoặc dùng sổ đối soát.');
}
