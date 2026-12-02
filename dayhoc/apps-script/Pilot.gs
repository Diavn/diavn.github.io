// DayHoc V1.5 — owner-only read-only preflight; no sharing, no external notifications.
// Add this file to the private bound project and run pilotPreflight15 from the editor.
function pilotPreflight15() {
 owner13_();
 const p=PropertiesService.getScriptProperties(),ss=book_(),result=[];
 const check=(name,fn)=>{try{const v=fn();result.push({name,ok:v===true,detail:v===true?'OK':String(v)});}catch(e){result.push({name,ok:false,detail:String(e.message||e)});}};
 const schema={STUDENTS:['student_id','Họ tên đầy đủ'],GUARDIANS:['guardian_id','student_id'],CLASSES:['class_id','Tên lớp'],ENROLLMENTS:['enrollment_id','student_id','class_id'],PACKAGES:['package_id','enrollment_id'],SESSIONS:['session_id','class_id','Ngày'],ATTENDANCE:['session_id','enrollment_id','package_id'],PAYMENTS:['payment_id','package_id'],REGISTRATION:['request_id'],FEE_TERMS:['package_id'],TUITION:['package_id'],SCHEDULE_PLAN:['plan_id'],OPS:['DayHoc · V1.4 — Điều hành nội bộ'],ACTION_QUEUE:['Gói cần xử lý'],CHANGE_LOG:['event_id'],START:[],DASHBOARD:[],IMPORT_QUEUE:[],LEARNING_PROGRESS:[],PARENT_EXPORT:[]};
 check('Master bound project',()=>SpreadsheetApp.getActiveSpreadsheet()?.getId()===ss.getId()||'Run from bound project');
 check('Time zone',()=>['Asia/Ho_Chi_Minh','Asia/Saigon'].includes(ss.getSpreadsheetTimeZone())&&['Asia/Ho_Chi_Minh','Asia/Saigon'].includes(Session.getScriptTimeZone())||'Check spreadsheet and project timezone');
 check('Admin in staff + report allowlists',()=>{const admin=(p.getProperty('ADMIN_EMAIL')||'').trim().toLowerCase();return ['STAFF_EMAILS','REPORT_EMAILS'].every(k=>(p.getProperty(k)||'').split(',').map(s=>s.trim().toLowerCase()).includes(admin))||'Admin must appear in both allowlists';});
 check('Master broad sharing',()=>DriveApp.getFileById(ss.getId()).getSharingAccess()===DriveApp.Access.PRIVATE||'Master must be restricted; manually verify individual ACL too');
 check('Schema / capacities',()=>{for(const [n,h] of Object.entries(schema)){const s=ss.getSheetByName(n);if(!s)return 'Missing '+n;if(h.length&&JSON.stringify(s.getRange(1,1,1,h.length).getDisplayValues()[0])!==JSON.stringify(h))return 'Header mismatch '+n;if(['STUDENTS','GUARDIANS','CLASSES','ENROLLMENTS','PACKAGES','SESSIONS','PAYMENTS','REGISTRATION','FEE_TERMS','TUITION','SCHEDULE_PLAN'].includes(n)&&(s.getMaxRows()<500||s.getLastRow()>500))return 'Capacity '+n;}const a=ss.getSheetByName('ATTENDANCE');return a.getMaxRows()>=2000&&a.getLastRow()<=2000||'Attendance capacity';});
 check('Formula coverage',()=>{for(const [n,r] of [['ATTENDANCE','H2:H2000'],['PACKAGES','F2:M500'],['PAYMENTS','G2:G500'],['TUITION','A2:K500']]){if(ss.getSheetByName(n).getRange(r).getFormulas().some(row=>row.some(x=>!x)))return 'Missing formula '+n;}return true;});
 check('Advanced Sheets service',()=>typeof Sheets!=='undefined'&&!!Sheets.Spreadsheets||'Enable Google Sheets API');
 check('Modules present',()=>[typeof validateBatch_,typeof approveSelected13,typeof audit14_,typeof monthlyDraft14].every(t=>t==='function')||'Install all source files');
 check('Source data unique IDs',()=>{db_(ss);return true;});
 check('No unreviewed attendance',()=>{const d=db_(ss);return !d.history.some(h=>h.check!=='OK'||h.status==='PD')||'Resolve attendance before parent reports';});
 const summary={checked:result.length,passed:result.filter(x=>x.ok).length,checks:result,manual:['Verify master individual ACL and staff role','Deploy only restricted user-access execution','Test denied account','Test generated report content and ACL','Back up and restore a copy','Verify real enrollment and payment sources','Test mobile display']};
 console.log(JSON.stringify(summary,null,2));return summary;
}
