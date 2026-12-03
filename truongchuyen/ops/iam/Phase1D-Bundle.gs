// Generated Phase 1D standalone sandbox bundle.
// Policy source blob: 3f05c53cd9008dc9f1104a328cd10d262d7dbfe3
// Rehearsal source blob: c32b03597f558a507d314c8c3dc5db9680b1fd79
/* VT-IAM Phase 1D. Pure server-side policy and multi-enrollment linkage.
 * Trusted context only; not authentication, not an HTTP endpoint. */
function vtPlanLinks2(registrations, students, classes, enrollments, ledger, proposal) {
  const okId = (v, pattern) => typeof v === "string" && v.length <= 100 && pattern.test(v);
  const validId = v => okId(v,/^[A-Za-z0-9][A-Za-z0-9_-]*$/);
  const fail = s => {throw Error(s)};
  if (![registrations,students,classes,enrollments,ledger].every(Array.isArray) || !proposal || proposal.status!=="APPROVED" || proposal.identityVerified!==true || proposal.consentConfirmed!==true) fail("REVIEW_REQUIRED");
  const rid=proposal.registrationId;
  if(!okId(rid,/^VT-\d{4,}$/)||!Array.isArray(proposal.enrollmentIds)||!proposal.enrollmentIds.length||proposal.enrollmentIds.length>50||!proposal.enrollmentIds.every(validId)||new Set(proposal.enrollmentIds).size!==proposal.enrollmentIds.length)fail("INVALID_PROPOSAL");
  const exact=(rows,id)=>{const matches=rows.filter(r=>r&&r.id===id);if(matches.length!==1)fail("NON_UNIQUE_OR_MISSING");return matches[0]};
  exact(registrations,rid);
  const key=(r,e)=>r+":"+e;
  const seen=new Set();
  for(const x of ledger){
    if(!x||!okId(x.registrationId,/^VT-\d{4,}$/)||![x.enrollmentId,x.studentId,x.classId].every(validId)||x.linkId!==key(x.registrationId,x.enrollmentId)||seen.has(x.linkId))fail("LEDGER_INVALID");
    seen.add(x.linkId);
    const e=exact(enrollments,x.enrollmentId);
    if(e.studentId!==x.studentId||e.classId!==x.classId)fail("LEDGER_CONFLICT");
  }
  return proposal.enrollmentIds.map(id=>{
    const e=exact(enrollments,id);
    if(e.status!=="ACTIVE"||!validId(e.studentId)||!validId(e.classId)||exact(students,e.studentId).status!=="ACTIVE"||exact(classes,e.classId).status!=="ACTIVE")fail("INACTIVE_OR_INVALID_TARGET");
    if(enrollments.filter(x=>x&&x.studentId===e.studentId&&x.classId===e.classId&&x.status==="ACTIVE").length!==1)fail("DUPLICATE_ACTIVE_ENROLLMENT");
    const link={linkId:key(rid,id),registrationId:rid,enrollmentId:id,studentId:e.studentId,classId:e.classId};
    const previous=ledger.find(x=>x.linkId===link.linkId);
    return {status:previous?"ALREADY_LINKED":"READY",link};
  });
}
function vtScopedPolicy2(ctx, action, target, now) {
  const id=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(x);
  const arr=x=>Array.isArray(x)&&x.every(v=>v&&typeof v==="object"&&!Array.isArray(v));
  if(!ctx||ctx.identityVerified!==true||!ctx.account||ctx.account.status!=="ACTIVE"||!id(ctx.account.id)||!Number.isFinite(now)||!Array.isArray(ctx.roles)||!ctx.roles.every(x=>typeof x==="string")||!arr(ctx.grants)||!arr(ctx.guardianLinks)||!arr(ctx.assignments))return false;
  const roles={OWNER:["iam.review","crm.preview","class.read","attendance.write","report.read","fee.read","resource.read"],ADMIN:["crm.preview","class.read","attendance.write","report.read","fee.read","resource.read"],TEACHER:["class.read","attendance.write","resource.read"],TA:["class.read","attendance.write"],PARENT:["report.read","fee.read"],STUDENT:["report.read","resource.read"]};
  const types={"iam.review":"SYSTEM","crm.preview":"SYSTEM","class.read":"CLASS","attendance.write":"CLASS","report.read":"STUDENT","fee.read":"STUDENT","resource.read":"RESOURCE"};
  if(typeof action!=="string"||!Object.prototype.hasOwnProperty.call(types,action)||!target||target.type!==types[action]||!id(target.id))return false;
  const matching=ctx.grants.filter(g=>g.accountId===ctx.account.id&&g.action===action&&g.targetType===target.type&&g.targetId===target.id);
  // Duplicate grants for the same role/target/action are ambiguous; require reconciliation.
  if(new Set(matching.map(g=>g.role)).size!==matching.length)return false;
  return matching.some(g=>{
    if(g.status!=="ACTIVE"||!ctx.roles.includes(g.role)||!Object.prototype.hasOwnProperty.call(roles,g.role)||!roles[g.role].includes(action)||!Number.isFinite(g.startsAt)||!Number.isFinite(g.expiresAt)||g.startsAt>now||g.expiresAt<=now)return false;
    if(g.role==="PARENT"){const a=ctx.guardianLinks.filter(x=>x.accountId===ctx.account.id&&x.studentId===target.id);return a.length===1&&a[0].status==="VERIFIED";}
    if(g.role==="STUDENT"&&action==="report.read")return ctx.account.studentId===target.id;
    if(["TEACHER","TA"].includes(g.role)&&target.type==="CLASS"){const a=ctx.assignments.filter(x=>x.accountId===ctx.account.id&&x.classId===target.id&&x.role===g.role);return a.length===1&&a[0].status==="ACTIVE";}
    return true;
  });
}
if(typeof module!=="undefined")module.exports={vtPlanLinks2,vtScopedPolicy2};

/* Isolated Phase 1D rehearsal. Standalone Apps Script only. No web deployment.
 * Add PolicyV2.gs. Set IAM_ENV=SANDBOX, IAM_OWNER_EMAIL in Script Properties.
 * No production identifiers accepted; fixtures generated by this script.
 */
function vtOwner2_(){
 const p=PropertiesService.getScriptProperties(),email=(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
 if(p.getProperty('IAM_ENV')!=='SANDBOX'||!email||email!==(p.getProperty('IAM_OWNER_EMAIL')||'').trim().toLowerCase())throw Error('DENIED');
 return p;
}
function vtFixture2_(){
 const p=vtOwner2_(),id=p.getProperty('IAM_V2_FIXTURE_ID');
 if(!id)throw Error('RUN_SETUP_FIRST');
 const ss=SpreadsheetApp.openById(id),f=DriveApp.getFileById(id);
 if(ss.getName()!=='VT-IAM PHASE 1D SYNTHETIC SANDBOX'||f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error('FIXTURE_NOT_PRIVATE');
 return ss;
}
function vtSetupPhase1D(){
 const p=vtOwner2_(),lock=LockService.getScriptLock();lock.waitLock(15000);
 try{
  if(p.getProperty('IAM_V2_FIXTURE_ID'))return {status:'EXISTS',url:vtFixture2_().getUrl()};
  const ss=SpreadsheetApp.create('VT-IAM PHASE 1D SYNTHETIC SANDBOX');
  const f=DriveApp.getFileById(ss.getId());
  if(f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error('NEW_FIXTURE_NOT_PRIVATE');
  const tables={
   REGISTRATIONS:[['registration_id'],['VT-9001'],['VT-9002']],
   STUDENTS:[['student_id','status'],['QA-A','ACTIVE'],['QA-B','ACTIVE']],
   CLASSES:[['class_id','status'],['QA-MATH','ACTIVE'],['QA-PHYS','ACTIVE']],
   ENROLLMENTS:[['enrollment_id','student_id','class_id','status'],['QA-E1','QA-A','QA-MATH','ACTIVE'],['QA-E2','QA-A','QA-PHYS','ACTIVE'],['QA-E3','QA-B','QA-MATH','ACTIVE']],
   IAM_LINKS_V2:[['link_id','registration_id','enrollment_id','student_id','class_id']],
   README:[['Purpose','Synthetic-only fixture, no production access'],['Note','Do not share, do not enter real learner data']]
  };
  Object.entries(tables).forEach(([name,rows],i)=>{const sh=i===0?ss.getSheets()[0].setName(name):ss.insertSheet(name);sh.getRange(1,1,rows.length,rows[0].length).setValues(rows);sh.setFrozenRows(1);sh.getRange(1,1,1,rows[0].length).setFontWeight('bold').setBackground('#e5efea');sh.setColumnWidths(1,rows[0].length,180);});
  SpreadsheetApp.flush();p.setProperty('IAM_V2_FIXTURE_ID',ss.getId());
  return {status:'CREATED',url:ss.getUrl()};
 }finally{lock.releaseLock();}
}
function vtReadFixture2_(ss,name,header){
 const s=ss.getSheetByName(name);if(!s||s.getLastRow()>500||s.getLastRow()<1||JSON.stringify(s.getRange(1,1,1,header.length).getDisplayValues()[0])!==JSON.stringify(header))throw Error('BAD_SCHEMA:'+name);
 const rows=s.getLastRow()===1?[]:s.getRange(2,1,s.getLastRow()-1,header.length).getValues();
 if(rows.some(r=>r.some(v=>typeof v!=='string'||!v)))throw Error('INVALID_FIXTURE_ROW');
 return rows;
}
function vtRehearseLink2_(proposal){
 const lock=LockService.getScriptLock();lock.waitLock(15000);
 try{
  const ss=vtFixture2_();
  const r=vtReadFixture2_(ss,'REGISTRATIONS',['registration_id']).map(([id])=>({id}));
  const s=vtReadFixture2_(ss,'STUDENTS',['student_id','status']).map(([id,status])=>({id,status}));
  const c=vtReadFixture2_(ss,'CLASSES',['class_id','status']).map(([id,status])=>({id,status}));
  const e=vtReadFixture2_(ss,'ENROLLMENTS',['enrollment_id','student_id','class_id','status']).map(([id,studentId,classId,status])=>({id,studentId,classId,status}));
  const l=vtReadFixture2_(ss,'IAM_LINKS_V2',['link_id','registration_id','enrollment_id','student_id','class_id']).map(([linkId,registrationId,enrollmentId,studentId,classId])=>({linkId,registrationId,enrollmentId,studentId,classId}));
  if(r.some(x=>!/^VT-9\d{3,}$/.test(x.id))||[...s,...c,...e].some(x=>!/^QA-/.test(x.id))||!/^VT-9\d{3,}$/.test(proposal.registrationId)||!proposal.enrollmentIds.every(x=>/^QA-/.test(x)))throw Error('SYNTHETIC_ONLY');
  const plan=vtPlanLinks2(r,s,c,e,l,proposal),fresh=plan.filter(x=>x.status==='READY').map(x=>x.link),sh=ss.getSheetByName('IAM_LINKS_V2');
  if(sh.getLastRow()+fresh.length>500)throw Error('CAPACITY');
  if(fresh.length){sh.getRange(sh.getLastRow()+1,1,fresh.length,5).setValues(fresh.map(x=>[x.linkId,x.registrationId,x.enrollmentId,x.studentId,x.classId]));SpreadsheetApp.flush();}
  return {added:fresh.length,existing:plan.length-fresh.length};
 }finally{lock.releaseLock();}
}
function vtRunPhase1D(){
 vtOwner2_();
 const p={registrationId:'VT-9001',enrollmentIds:['QA-E1','QA-E2','QA-E3'],status:'APPROVED',identityVerified:true,consentConfirmed:true};
 const first=vtRehearseLink2_(p),second=vtRehearseLink2_(p);
 if(first.added+first.existing!==3||second.added!==0||second.existing!==3)throw Error('RETRY_FAILED');
 const ss=vtFixture2_(),n=ss.getSheetByName('IAM_LINKS_V2').getLastRow()-1;
 if(n!==3)throw Error('UNEXPECTED_LEDGER_SIZE');
 const result={first,second,ledgerRows:n,url:ss.getUrl()};console.log(JSON.stringify(result));return result;
}
