/** Owner-only SANDBOX adapter. No public doGet/doPost or google.script.run functions.
 * Install separately from CRM or DayHoc production. All IDs in private Script Properties.
 * Requires policy-core.js pasted as Policy.gs; use an isolated synthetic DayHoc copy and
 * isolated synthetic CRM fixture (29-column schema). Never bind to a live source.
 */
function iamSandbox_(){
 const p=PropertiesService.getScriptProperties(),email=(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
 if(!email||email!==(p.getProperty('IAM_OWNER_EMAIL')||'').trim().toLowerCase()||p.getProperty('IAM_ENV')!=='SANDBOX')throw Error('DENIED');
 const ids=['IAM_SANDBOX_ID','IAM_CRM_FIXTURE_ID'].map(k=>p.getProperty(k));
 if(ids.some(x=>!x)||ids[0]===ids[1])throw Error('INVALID_CONFIG');
 const d=SpreadsheetApp.openById(ids[0]),c=SpreadsheetApp.openById(ids[1]);
 if(!d.getName().includes('SANDBOX')||!c.getName().includes('SYNTHETIC'))throw Error('SANDBOX_ONLY');
 for(const ss of [d,c]){
  const f=DriveApp.getFileById(ss.getId());
  if(f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error('OWNER_ONLY_FIXTURES_REQUIRED');
 }
 return {d,c,email};
}
function iamRows_(ss,tab,headers,max){
 const s=ss.getSheetByName(tab);
 if(!s||s.getLastRow()>max||s.getMaxColumns()<headers.length)throw Error('SCHEMA_OR_CAPACITY');
 const h=s.getRange(1,1,1,headers.length).getDisplayValues()[0];
 if(headers.some((v,i)=>v!==h[i]))throw Error('HEADER_MISMATCH:'+tab);
 return s.getLastRow()<2?[]:s.getRange(2,1,s.getLastRow()-1,headers.length).getValues().filter(r=>r[0]!=='');
}
function iamPlanSandbox_(registrationId,studentId,classId,review){
 const {d,c}=iamSandbox_();
 const h=['Registration ID','Received at (VN)','Contact name','Email','Phone / Zalo','Role','Level','Service code','Learning language','Format','Delivery','Message','Topic code','Page language','Consent','Gmail message ID','Status','Assigned to','Follow-up date','Internal notes','First contact (VN)','Last interaction (VN)','Next action','Appointment start (VN)','Duration (min)','Calendar action','Calendar event ID','Calendar status','Parent confirmation'];
 const rr=iamRows_(c,'REGISTRATIONS',h,10000).filter(r=>r[0]===registrationId);
 if(rr.length!==1||!rr[0][15])throw Error('INTAKE_NOT_UNIQUE');
 // Only synthetic IDs in this release. No PII returned or copied.
 if(!/^VT-9\d{3,}$/.test(registrationId)||!/^QA-/.test(studentId)||!/^QA-/.test(classId))throw Error('SYNTHETIC_ONLY');
 const students=iamRows_(d,'STUDENTS',['student_id','Họ tên đầy đủ','Trường','Khối','Chương trình','Trạng thái'],500);
 const enroll=iamRows_(d,'ENROLLMENTS',['enrollment_id','student_id','class_id','Ngày tham gia','Ngày kết thúc','Mục tiêu','Trạng thái'],500);
 const classes=iamRows_(d,'CLASSES',['class_id','Tên lớp','Môn','Level','Lịch','Bắt đầu','Kết thúc dự kiến','Số buổi kế hoạch','Trạng thái'],500);
 if(students.filter(r=>r[0]===studentId).length!==1||students.filter(r=>r[0]===studentId&&r[5]==='ACTIVE').length!==1||classes.filter(r=>r[0]===classId).length!==1||classes.filter(r=>r[0]===classId&&r[8]==='ACTIVE').length!==1||enroll.filter(r=>r[1]===studentId&&r[2]===classId).length!==1||enroll.filter(r=>r[1]===studentId&&r[2]===classId&&r[6]==='ACTIVE').length!==1)throw Error('TARGET_NOT_UNIQUE_OR_INACTIVE');
 const links=iamRows_(d,'IAM_LINKS',['registration_id','request_key','student_id','class_id','linked_at','actor'],500).map(r=>({registrationId:r[0],requestKey:r[1],studentId:r[2],classId:r[3]}));
 // review is supplied by owner in editor, not by public registration or client.
 return vtPlanIntake({registrationId:rr[0][0],requestKey:String(rr[0][15])},links,{...review,studentId,classId});
}
function iamLinkSandbox_(registrationId,studentId,classId,review){
 const lock=LockService.getScriptLock();lock.waitLock(15000);
 try{
  const {d,email}=iamSandbox_(),plan=iamPlanSandbox_(registrationId,studentId,classId,review);
  if(plan.status==='ALREADY_LINKED')return {status:plan.status};
  const sh=d.getSheetByName('IAM_LINKS');if(sh.getLastRow()>=500)throw Error('CAPACITY');
  const x=plan.link;const values=[x.registrationId,x.requestKey,x.studentId,x.classId,new Date().toISOString(),email];
  // Reject formula-leading values rather than execute formulas from imported keys.
  if(values.some(v=>/^[\s]*[=+\-@]/.test(String(v))))throw Error('UNSAFE_CELL');
  sh.appendRow(values);SpreadsheetApp.flush();
  return {status:'LINKED_SANDBOX'};
 }finally{lock.releaseLock();}
}
function iamRehearsal(){
 // Run manually in isolated project after configuring exact synthetic fixtures.
 // Do not run against production; no form, email, calendar, or permission changes.
 const review={identityVerified:true,consentConfirmed:true,status:'APPROVED'};
 const first=iamLinkSandbox_('VT-9001','QA-DH-A','QA-PILOT',review);
 const second=iamLinkSandbox_('VT-9001','QA-DH-A','QA-PILOT',review);
 if(!['LINKED_SANDBOX','ALREADY_LINKED'].includes(first.status)||second.status!=='ALREADY_LINKED')throw Error('RETRY_FAILED');
 console.log(JSON.stringify({first:first.status,second:second.status}));
}
