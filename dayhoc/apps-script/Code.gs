// DayHoc V1.2 — generic source only. Configure private script properties before deployment.
const TZ = 'Asia/Ho_Chi_Minh';
function actor_(report) {
  const p = PropertiesService.getScriptProperties();
  const email = (Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  const allowed = (p.getProperty(report ? 'REPORT_EMAILS' : 'STAFF_EMAILS') || '').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
  if (!email || !allowed.includes(email)) throw Error('Không có quyền truy cập.');
  return email;
}
function book_() {
  const id = PropertiesService.getScriptProperties().getProperty('MASTER_ID');
  if (!id) throw Error('Chưa cấu hình MASTER_ID.');
  return SpreadsheetApp.openById(id);
}
function rows_(ss,name,width,limit) {
  const sh=ss.getSheetByName(name);
  if(!sh || sh.getMaxRows()<limit) throw Error('Sai cấu trúc bảng: '+name);
  if(sh.getLastRow()>limit) throw Error('Vượt phạm vi hỗ trợ: '+name);
  return sh.getRange(2,1,limit-1,width).getValues().filter(r=>r[0] !== '');
}
function unique_(rows,label) {
  const m=new Map();
  rows.forEach(r=>{const k=String(r[0]);if(m.has(k)) throw Error('Trùng mã '+label);m.set(k,r)});
  return m;
}
function day_(v) {
  if(v instanceof Date && !isNaN(v.getTime())) return Utilities.formatDate(v,TZ,'yyyy-MM-dd');
  const x=String(v||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(x))return '';const d=new Date(x+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===x?x:'';
}
function safe_(v) {return typeof v==='string' && /^[=+\-@\t\r]/.test(v) ? "'"+v : v;}
function db_(ss) {
  const students=unique_(rows_(ss,'STUDENTS',6,500),'học sinh');
  const classes=unique_(rows_(ss,'CLASSES',9,500),'lớp');
  const enrollments=unique_(rows_(ss,'ENROLLMENTS',7,500),'đăng ký');
  const packages=unique_(rows_(ss,'PACKAGES',13,500),'gói');
  const sessions=unique_(rows_(ss,'SESSIONS',7,500),'buổi');
  const history=rows_(ss,'ATTENDANCE',8,2000).map(r=>({sessionId:String(r[0]),enrollmentId:String(r[1]),packageId:String(r[2]),status:r[3],charge:Number(r[4]),origin:String(r[5]||''),check:r[7],date:day_(sessions.get(String(r[0]))?.[2])}));
  return {students,classes,enrollments,packages,sessions,history};
}
function session_(d,id) {
  const x=d.sessions.get(id);if(!x || !day_(x[2])) throw Error('Buổi học chưa có ngày hợp lệ.');
  return {id,classId:String(x[1]),date:day_(x[2]),status:x[6]};
}
function roster_(d,s) {
  return [...d.enrollments.entries()].filter(([id,x])=>String(x[2])===s.classId && x[6]==='ACTIVE' && day_(x[3]) && day_(x[3])<=s.date && (!day_(x[4]) || day_(x[4])>=s.date)).map(([id,x])=>{
    const st=d.students.get(String(x[1])); if(!st || st[5]!=='ACTIVE' || !st[1]) throw Error('Hồ sơ học sinh chưa hợp lệ.');
    const packages=[...d.packages.entries()].filter(([pid,p])=>String(p[1])===id && day_(p[2]) && day_(p[2])<=s.date && Number.isInteger(p[4]) && p[4]>0 && typeof p[10]==='number' && p[10]>=0 && !['KIỂM TRA','TRÙNG MÃ','CHƯA CHỐT','VƯỢT GÓI'].includes(p[12])).map(([pid])=>pid);
    const remaining=Object.fromEntries(packages.map(pid=>[pid,d.packages.get(pid)[10]]));
    const origins=d.history.filter(h=>h.enrollmentId===id && h.check==='OK' && ['AE','AU'].includes(h.status) && h.date<s.date && !d.history.some(m=>m.enrollmentId===id && m.origin===h.sessionId && m.status==='MU')).map(h=>({id:h.sessionId,date:h.date,charge:h.charge}));
    return {enrollmentId:id,name:String(st[1]),packages,remaining,origins,existing:d.history.some(h=>h.sessionId===s.id && h.enrollmentId===id)};
  });
}
function doGet() {actor_(false);return HtmlService.createHtmlOutputFromFile('Index').setTitle('DayHoc · Điểm danh nội bộ');}
function getSessions() {
  actor_(false);const d=db_(book_());return [...d.sessions.entries()].filter(([id,x])=>x[6]==='HELD' && day_(x[2])).map(([id,x])=>({id,date:day_(x[2]),className:String(d.classes.get(String(x[1]))?.[1]||x[1]),topic:String(x[5]||'')})).sort((a,b)=>b.date.localeCompare(a.date));
}
function getRoster(id) {
  actor_(false);const d=db_(book_()),s=session_(d,String(id));if(s.status!=='HELD')throw Error('Chỉ điểm danh buổi đã tổ chức.');return roster_(d,s);
}
function validateBatch_(session, roster, history, entries) {
  if (!session || session.status !== "HELD" || !Array.isArray(entries) || !entries.length || entries.length > 100) throw Error("Buổi học hoặc danh sách không hợp lệ.");
  const byEnr = new Map(roster.map(r => [r.enrollmentId, r]));
  const seen = new Set();
  return entries.map(e => {
    const r = byEnr.get(e.enrollmentId);
    if (!r || seen.has(e.enrollmentId) || history.some(h => h.sessionId === session.id && h.enrollmentId === e.enrollmentId)) throw Error("Sai đăng ký hoặc trùng điểm danh.");
    seen.add(e.enrollmentId);
    if (!r.packages.includes(e.packageId)) throw Error("Gói đăng ký không hợp lệ.");
    if (!["P","AE","AU","MU","PD"].includes(e.status) || ![0,1].includes(e.charge) || (e.status === "PD" && e.charge !== 0)) throw Error("Trạng thái hoặc khấu trừ không hợp lệ.");
    if(e.charge===1&&(!r.remaining||!Number.isInteger(r.remaining[e.packageId])||r.remaining[e.packageId]<1))throw Error('Gói đã hết buổi hoặc chưa xác định số dư.');
    const origin = e.origin || "";
    if (e.status === "MU") {
      const prior = history.filter(h => h.sessionId === origin && h.enrollmentId === e.enrollmentId && h.check === "OK" && ["AE","AU"].includes(h.status));
      if (prior.length !== 1 || origin === session.id || !prior[0].date || prior[0].date >= session.date || history.some(h => h.origin === origin && h.enrollmentId === e.enrollmentId && h.status === "MU") || prior[0].charge + e.charge > 1) throw Error("Buổi gốc không hợp lệ hoặc trừ phí hai lần.");
    } else if (origin) throw Error("Chỉ học bù mới được nhập buổi gốc.");
    return [session.id,e.enrollmentId,e.packageId,e.status,e.charge,origin];
  });
}
function saveAttendance(id,entries) {
  actor_(false);const lock=LockService.getScriptLock();lock.waitLock(15000);
  try {
    const ss=book_(),d=db_(ss),s=session_(d,String(id)),r=roster_(d,s);
    const values=validateBatch_(s,r,d.history,entries);
    const sh=ss.getSheetByName('ATTENDANCE'), input=sh.getRange(2,1,1999,7).getValues(), formulas=sh.getRange(2,8,1999,1).getFormulas();
    const pos=input.findIndex((row,i)=>i+values.length<=input.length && input.slice(i,i+values.length).every((a,j)=>a.every(v=>v==='') && !!formulas[i+j][0]));
    if(pos<0)throw Error('Không đủ dòng trống có công thức kiểm tra.');
    sh.getRange(pos+2,1,values.length,6).setValues(values.map(row=>row.map(safe_)));
    SpreadsheetApp.flush();
    const checks=sh.getRange(pos+2,8,values.length,1).getDisplayValues().flat();
    if(checks.some(x=>x!=='OK')) {sh.getRange(pos+2,1,values.length,6).clearContent();SpreadsheetApp.flush();throw Error('Kiểm tra công thức chưa đạt; dữ liệu vừa ghi đã được hoàn tác.');}
    return {saved:values.length};
  } finally {lock.releaseLock();}
}
function exportParentReport(studentId) {
  actor_(true);const lock=LockService.getScriptLock();lock.waitLock(15000);
  try {
    const ss=book_(),d=db_(ss),id=String(studentId||'').trim(),st=d.students.get(id);
    if(!st || !st[1])throw Error('Không tìm thấy hồ sơ.');
    const es=[...d.enrollments.entries()].filter(([eid,e])=>String(e[1])===id);
    const eids=new Set(es.map(([eid])=>eid));
    const pkgs=[...d.packages.entries()].filter(([pid,p])=>eids.has(String(p[1])));
    if(!es.length||!pkgs.length||es.some(([eid,e])=>e[6]!=='ACTIVE'))throw Error('Chưa có đăng ký/gói hoặc cần đối soát lịch sử trạng thái.');
    const ai=auditInputs14_(d),today=Utilities.formatDate(new Date(),TZ,'yyyy-MM-dd');
    const warnings=audit14_(ai.sessions,ai.enrollments.filter(e=>eids.has(e.id)),d.history,'1900-01-01',today);
    if(warnings.some(w=>w.type!=='TWO_ABSENCES'))throw Error('Còn buổi thiếu điểm danh hoặc ngày đăng ký chưa hợp lệ.');
    if(pkgs.some(([pid,p])=>!day_(p[2])||!Number.isInteger(p[4])||p[4]<1||typeof p[10]!=='number'))throw Error('Cần xác minh ngày bắt đầu và số buổi đăng ký.');
    if(d.history.some(h=>eids.has(h.enrollmentId) && (h.check!=='OK' || h.status==='PD')) || pkgs.some(([pid,p])=>['KIỂM TRA','TRÙNG MÃ','CHƯA CHỐT','VƯỢT GÓI'].includes(p[12]))) throw Error('Cần đối soát các bản ghi trước khi xuất.');
    const report=SpreadsheetApp.create('DayHoc Report — '+id);
    const file=DriveApp.getFileById(report.getId());file.setSharing(DriveApp.Access.PRIVATE,DriveApp.Permission.NONE);
    const sh=report.getSheets()[0];sh.setName('Hồ sơ');
    const write=(sheet,rows)=>{const w=Math.max(...rows.map(r=>r.length));sheet.getRange(1,1,rows.length,w).setValues(rows.map(r=>Array.from({length:w},(_,i)=>safe_(r[i]??''))));sheet.setFrozenRows(1);sheet.getRange(1,1,1,w).setFontWeight('bold').setBackground('#e5efea');sheet.setColumnWidths(1,w,160);sheet.getDataRange().setWrap(true);};
    write(sh,[['Hồ sơ học tập','DayHoc'],['Mã học sinh',id],['Họ tên',String(st[1])],['Trường',String(st[2]||'')],['Khối',String(st[3]||'')],['Chương trình',String(st[4]||'')],['Cập nhật',Utilities.formatDate(new Date(),TZ,'dd/MM/yyyy HH:mm')],['Ghi chú','Báo cáo tại thời điểm xuất; không phải dữ liệu trực tiếp.']]);sh.setColumnWidth(2,350);
    const ps=report.insertSheet('Chu kỳ');
    write(ps,[['Lớp','Môn','Level','Bắt đầu gói','Kết thúc dự kiến','Đăng ký','Học chính','Học bù','Nghỉ','Đã trừ','Còn lại','Chuyên cần chính'],...pkgs.map(([pid,p])=>{const e=d.enrollments.get(String(p[1])),c=d.classes.get(String(e[2]))||[];return [c[1]||'',c[2]||'',c[3]||'',day_(p[2]),day_(p[3]),p[4],p[5],p[6],p[7],p[9],p[10],p[11]===''?'':Number(p[11])];})]);if(pkgs.length)ps.getRange(2,12,pkgs.length,1).setNumberFormat('0.0%');
    const hs=report.insertSheet('Lịch sử');
    const labels={P:'Đã học',AE:'Nghỉ có phép',AU:'Nghỉ không phép',MU:'Học bù'};
    write(hs,[['Ngày','Lớp','Chủ đề','Trạng thái','Trừ buổi','Buổi gốc'],...d.history.filter(h=>eids.has(h.enrollmentId)&&h.check==='OK').sort((a,b)=>a.date.localeCompare(b.date)).map(h=>{const se=d.sessions.get(h.sessionId)||[],cl=d.classes.get(String(se[1]))||[];return [h.date,cl[1]||'',se[5]||'',labels[h.status]||h.status,h.charge,h.origin?day_(d.sessions.get(h.origin)?.[2]):''];})]);hs.setColumnWidth(3,300);
    SpreadsheetApp.flush();return {url:report.getUrl(),message:'Đã tạo file riêng. Chưa chia sẻ. Xác minh email phụ huynh trước khi cấp Viewer.'};
  } finally {lock.releaseLock();}
}
