// DayHoc V1.3. Add to the same private Apps Script project as Code.gs.
// Enable Advanced Google Sheets service. No public web endpoint for these operations.
// Functions ending in _ are not callable from google.script.run.
function owner13_() {
  const email=(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
  const expected=(PropertiesService.getScriptProperties().getProperty('ADMIN_EMAIL')||'').trim().toLowerCase();
  if(!email||!expected||email!==expected)throw Error('Chỉ quản trị viên được phép.');
}
function uid13_(prefix){return prefix+'-'+Utilities.getUuid().replace(/-/g,'');}
function clean13_(v,max){const x=String(v??'').trim();if(x.length>max)throw Error('Nội dung quá dài');return x;}
function rows13_(ss,name,width){
  const sh=ss.getSheetByName(name);if(!sh||sh.getMaxRows()<500||sh.getLastRow()>500)throw Error('Sai phạm vi '+name);
  return sh.getRange(2,1,499,width).getValues();
}
function free13_(rows,n=1){for(let i=0;i+n<=rows.length;i++){if(rows.slice(i,i+n).every(r=>r.every(v=>v==='')))return i+1;}throw Error('Hết dòng trống');}
function row13_(ss,name,idx,col,values){return {updateCells:{start:{sheetId:ss.getSheetByName(name).getSheetId(),rowIndex:idx,columnIndex:col},rows:[{values:values.map(v=>({userEnteredValue:v===''?{}:typeof v==='number'?{numberValue:v}:{stringValue:String(v)}}))}],fields:'userEnteredValue'}};}
function serial13_(s){return (Date.parse(s+'T00:00:00Z')-Date.UTC(1899,11,30))/86400000;}
function atomic13_(ss,requests){Sheets.Spreadsheets.batchUpdate({requests},ss.getId());}
function withLock13_(fn){owner13_();const lock=LockService.getScriptLock();lock.waitLock(15000);try{return fn(book_());}finally{lock.releaseLock();}}
function onOpen(){SpreadsheetApp.getUi().createMenu('DayHoc V1.3').addItem('Tạo form đăng ký (một lần)','createRegistrationForm13').addItem('Đồng bộ hồ sơ form','syncRegistration13').addItem('Phê duyệt dòng đăng ký đang chọn','approveSelected13').addItem('Tạo lịch từ dòng kế hoạch đang chọn','generateSelectedSchedule13').addToUi();}
function createRegistrationForm13(){return withLock13_(ss=>{
  const p=PropertiesService.getScriptProperties();
  if(p.getProperty('REG_FORM_ID'))throw Error('Form đã được cấu hình; không tạo lại.');
  const f=FormApp.create('DayHoc — Đăng ký hồ sơ học tập',false);
  f.setDescription('Dành cho phụ huynh/người giám hộ hoặc người học trưởng thành. Thông tin chỉ dùng để xác minh đăng ký và quản lý học tập. Không gửi giấy tờ cá nhân hoặc thông tin thanh toán. Đăng ký chưa phải xác nhận chỗ học.');
  f.setCollectEmail(false).setAllowResponseEdits(false).setPublishingSummary(false);
  const fields=['Họ và tên đầy đủ của học sinh','Trường đang học','Khối lớp','Chương trình học','Họ tên phụ huynh/người liên hệ','Email phụ huynh/người liên hệ','Điện thoại/Zalo','Môn và level mong muốn','Mục tiêu học tập'];
  const ids={};
  fields.forEach((t,i)=>{const item=i===8?f.addParagraphTextItem():f.addTextItem();item.setTitle(t).setRequired(true);if(i===5)item.setValidation(FormApp.createTextValidation().requireTextIsEmail().build());ids[t]=item.getId();});
  const consent=f.addMultipleChoiceItem().setTitle('Tôi có quyền cung cấp thông tin và đồng ý xử lý dữ liệu để quản lý học tập').setChoiceValues(['YES','NO']).setRequired(true);
  ids.consent=consent.getId();p.setProperties({REG_FORM_ID:f.getId(),REG_FORM_FIELDS:JSON.stringify(ids)});
  // Unpublished initially. Owner reviews permissions, then publishes manually.
  SpreadsheetApp.getUi().alert('Form đã tạo ở trạng thái chưa xuất bản. Mở và kiểm tra: '+f.getEditUrl());
  return f.getEditUrl();
});}
function syncRegistration13(){return withLock13_(ss=>{
  const p=PropertiesService.getScriptProperties(),id=p.getProperty('REG_FORM_ID'),mapping=JSON.parse(p.getProperty('REG_FORM_FIELDS')||'{}');if(!id||!mapping.consent)throw Error('Chưa cấu hình form.');
  const f=FormApp.openById(id),queue=rows13_(ss,'REGISTRATION',19),seen=new Set(queue.map(r=>String(r[0]))),req=[];
  for(const response of f.getResponses()){
    const key='FORM-'+response.getId();if(seen.has(key))continue;
    const m=new Map(response.getItemResponses().map(x=>[x.getItem().getId(),x.getResponse()]));
    if(m.get(mapping.consent)!=='YES')continue;
    const fields=Object.keys(mapping).filter(k=>k!=='consent').map(k=>clean13_(m.get(mapping[k]),k==='Mục tiêu học tập'?1500:250));
    if(fields.length!==9||fields.some(v=>!v))continue;
    const i=free13_(queue),date=Utilities.formatDate(response.getTimestamp(),TZ,'yyyy-MM-dd');
    const row=[key,serial13_(date),...fields,'YES','PENDING'];
    queue[i-1]=row;seen.add(key);req.push(row13_(ss,'REGISTRATION',i,0,row));
  }
  if(req.length)atomic13_(ss,req);
  return 'Đã nhập '+req.length+' hồ sơ chờ xác minh.';
});}
function approveSelected13(){return withLock13_(ss=>{
  const active=SpreadsheetApp.getActiveSpreadsheet(),sh=active.getActiveSheet(),idx=sh.getActiveRange().getRow()-1;
  if(active.getId()!==ss.getId()||sh.getName()!=='REGISTRATION'||idx<1||idx>499)throw Error('Chọn một dòng trong REGISTRATION.');
  const q=rows13_(ss,'REGISTRATION',19),r=q[idx-1],students=rows13_(ss,'STUDENTS',6),guardians=rows13_(ss,'GUARDIANS',7),enroll=rows13_(ss,'ENROLLMENTS',7),packages=rows13_(ss,'PACKAGES',5),classes=rows13_(ss,'CLASSES',9);
  if(!r[0]||q.filter(x=>x[0]===r[0]).length!==1||r[11]!=='YES'||r[12]!=='VERIFIED'||r[17])throw Error('Chỉ phê duyệt hồ sơ VERIFIED, có đồng ý và chưa cấp mã.');
  if(r.slice(2,10).some(x=>!String(x).trim())||!/^\S+@\S+\.\S+$/.test(String(r[7]).trim()))throw Error('Thiếu thông tin hoặc email không hợp lệ.');
  const cls=classes.filter(x=>x[0]===r[13]&&x[8]==='ACTIVE'),date=day_(r[14]),count=Number(r[15]);if(cls.length!==1||!date||!Number.isInteger(count)||count<1||count>100)throw Error('Cần lớp ACTIVE, ngày bắt đầu, số buổi 1–100.');
  let sid=String(r[16]||'').trim(),req=[];
  if(sid){
    const matches=students.filter(x=>String(x[0])===sid && x[5]==='ACTIVE');
    if(matches.length!==1||String(matches[0][1]).normalize('NFC').trim().toLowerCase()!==String(r[2]).normalize('NFC').trim().toLowerCase())throw Error('Mã học sinh cũ không khớp tên.');
  }else{
    const norm=x=>String(x||'').normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
    if(students.some(x=>x[0]&&norm(x[1])===norm(r[2])))throw Error('Có học sinh trùng tên; cần xác minh thủ công và nhập student_id nếu đúng người.');
    sid=uid13_('DH');req.push(row13_(ss,'STUDENTS',free13_(students),0,[sid,r[2],r[3],r[4],r[5],'ACTIVE']));
  }
  const email=String(r[7]).trim().toLowerCase(),known=guardians.filter(x=>x[0]&&String(x[1])===sid&&String(x[3]).trim().toLowerCase()===email);
  if(known.length>1||(known.length===1&&known[0][6]!=='VERIFIED'))throw Error('Cần đối soát quyền phụ huynh.');
  if(!known.length)req.push(row13_(ss,'GUARDIANS',free13_(guardians),0,[uid13_('GD'),sid,r[6],email,String(r[8]),serial13_(Utilities.formatDate(new Date(),TZ,'yyyy-MM-dd')),'VERIFIED']));
  if(enroll.some(x=>String(x[1])===sid&&x[2]===r[13]&&x[6]==='ACTIVE'))throw Error('Đã có đăng ký hoạt động; gia hạn trực tiếp vào PACKAGES sau đối soát.');
  const eid=uid13_('EN'),pid=uid13_('PK');
  req.push(row13_(ss,'ENROLLMENTS',free13_(enroll),0,[eid,sid,r[13],serial13_(date),'',r[10],'ACTIVE']),row13_(ss,'PACKAGES',free13_(packages),0,[pid,eid,serial13_(date),'',count]),row13_(ss,'REGISTRATION',idx,12,['APPROVED',r[13],serial13_(date),count,sid,[sid,eid,pid].join(' | ')]));
  atomic13_(ss,req);
  return {studentId:sid,enrollmentId:eid,packageId:pid};
});}
function scheduleDates_(start,end,weekday,count,existing) {
  function parse(v) {
    if(!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw Error("Ngày phải theo yyyy-mm-dd");
    const d=new Date(v+"T00:00:00Z");if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==v)throw Error("Ngày không hợp lệ");return d;
  }
  let d=parse(start),last=parse(end);
  if(d>last||!Number.isInteger(weekday)||weekday<1||weekday>7||!Number.isInteger(count)||count<1||count>100)throw Error("Thông số lịch không hợp lệ");
  const used=new Set(existing),out=[];
  for(;d<=last&&out.length<count;d=new Date(d.getTime()+86400000)){
    const x=d.toISOString().slice(0,10);if((d.getUTCDay()||7)===weekday&&!used.has(x))out.push(x);
  }
  if(out.length!==count)throw Error("Không đủ ngày trong khoảng đã chọn");
  return out;
}
function generateSelectedSchedule13(){return withLock13_(ss=>{
 const active=SpreadsheetApp.getActiveSpreadsheet(),sh=active.getActiveSheet(),idx=sh.getActiveRange().getRow()-1;
 if(active.getId()!==ss.getId()||sh.getName()!=='SCHEDULE_PLAN'||idx<1||idx>499)throw Error('Chọn một dòng SCHEDULE_PLAN.');
 const plans=rows13_(ss,'SCHEDULE_PLAN',10),r=plans[idx-1],sessions=rows13_(ss,'SESSIONS',7),classes=rows13_(ss,'CLASSES',9);
 if(!r[0]||plans.filter(x=>x[0]===r[0]).length!==1||r[8]!=='APPROVED'||classes.filter(x=>x[0]===r[1]&&x[8]==='ACTIVE').length!==1)throw Error('Kế hoạch chưa phê duyệt hoặc lớp không hợp lệ.');
 const time=r[5] instanceof Date?Utilities.formatDate(r[5],TZ,'HH:mm'):String(r[5]),minutes=Number(r[6]);
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||!Number.isInteger(minutes)||minutes<15||minutes>300)throw Error('Giờ hoặc thời lượng không hợp lệ.');
 const dates=scheduleDates_(day_(r[2]),day_(r[3]),Number(r[4]),Number(r[7]),sessions.filter(x=>x[0]&&x[1]===r[1]).map(x=>day_(x[2])));
 const pos=free13_(sessions,dates.length),req=dates.map((date,i)=>row13_(ss,'SESSIONS',pos+i,0,[uid13_('SE'),r[1],serial13_(date),time,minutes,'','PLANNED']));
 req.push(row13_(ss,'SCHEDULE_PLAN',idx,8,['GENERATED']));
 atomic13_(ss,req);return dates;
});}
