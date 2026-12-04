// V2.2 synthetic owner rehearsal. Install this file ALONE in fresh standalone project.
// Source Phase1D-Bundle.gs blob ea484595e03e641710bad1f1ad4a6f2b56f4f4de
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

// Source BackendEvidenceV21.gs blob 11ca99e9e77ead2280f7852b63083aaf10ccba4a
/* VT-IAM V2.1 staging: schema normalization, evidence validation and scoped release.
 * No Google token verification, HTTP routes, production writes or real assessment inference.
 * All arguments must come from owner-reviewed trusted sources; reviewStatus is not proof by itself.
 */
function vtNormalize21(tables){
 const schema={STUDENTS:["student_id","Họ tên đầy đủ","Trường","Khối","Chương trình","Trạng thái"],CLASSES:["class_id","Tên lớp","Môn","Level","Lịch","Bắt đầu","Kết thúc dự kiến","Số buổi kế hoạch","Trạng thái"],ENROLLMENTS:["enrollment_id","student_id","class_id","Ngày tham gia","Ngày kết thúc","Mục tiêu","Trạng thái"],REGISTRATIONS:["Registration ID","Received at (VN)","Contact name","Email","Phone / Zalo","Role","Level","Service code","Learning language","Format","Delivery","Message","Topic code","Page language","Consent","Gmail message ID","Status","Assigned to","Follow-up date","Internal notes","First contact (VN)","Last interaction (VN)","Next action","Appointment start (VN)","Duration (min)","Calendar action","Calendar event ID","Calendar status","Parent confirmation"]};
 const id=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(x);
 const get=n=>{const t=tables[n];if(!Array.isArray(t)||JSON.stringify(t[0])!==JSON.stringify(schema[n])||t.length>10000)throw Error("SCHEMA:"+n);if(t.slice(1).some(x=>!Array.isArray(x)))throw Error("SCHEMA:"+n);const r=t.slice(1).filter(x=>x.some(v=>v!==""&&v!=null));if(r.some(x=>x.length!==schema[n].length||!id(x[0]))||new Set(r.map(x=>x[0])).size!==r.length)throw Error("ID_OR_ROW:"+n);return r;};
 const students=get("STUDENTS").map(x=>({id:x[0],displayName:String(x[1]||""),status:x[5]}));
 const classes=get("CLASSES").map(x=>({id:x[0],course:String(x[1]||""),status:x[8]}));
 const enrollments=get("ENROLLMENTS").map(x=>({id:x[0],studentId:x[1],classId:x[2],status:x[6]}));
 const registrations=get("REGISTRATIONS").map(x=>({id:x[0]}));
 if(enrollments.some(x=>!students.some(s=>s.id===x.studentId)||!classes.some(c=>c.id===x.classId)))throw Error("ORPHAN_ENROLLMENT");
 const keys=enrollments.filter(x=>x.status==="ACTIVE").map(x=>x.studentId+":"+x.classId);if(new Set(keys).size!==keys.length)throw Error("DUPLICATE_ACTIVE");
 return {students,classes,enrollments,registrations,evidence:[]};
}
function vtGraph21(g){
 if(!g||!Array.isArray(g.nodes)||!Array.isArray(g.edges)||!Array.isArray(g.tasks))throw Error("GRAPH_SCHEMA");
 const ids=g.nodes.map(n=>n.id);if(ids.some(x=>typeof x!=="string"||!x)||new Set(ids).size!==ids.length)throw Error("GRAPH_NODE");
 const pre=new Map(ids.map(x=>[x,[]])),keys=new Set();
 for(const e of g.edges){if(!pre.has(e.from)||!pre.has(e.to)||e.from===e.to||!["PREREQUISITE","CONNECTION"].includes(e.type))throw Error("GRAPH_EDGE");const k=JSON.stringify([e.from,e.to,e.type]);if(keys.has(k))throw Error("GRAPH_DUPLICATE");keys.add(k);if(e.type==="PREREQUISITE")pre.get(e.to).push(e.from);}
 const stack=new Set(),done=new Set();function visit(n){if(stack.has(n))throw Error("GRAPH_CYCLE");if(done.has(n))return;stack.add(n);pre.get(n).forEach(visit);stack.delete(n);done.add(n);}ids.forEach(visit);
 const ts=new Set();for(const t of g.tasks){const k=JSON.stringify([t.id,t.version]);if(!t.id||!t.version||!pre.has(t.skillId)||ts.has(k)||!["PUBLIC_WORKED","PRIVATE_APPROVED","DRAFT"].includes(t.kind))throw Error("TASK_SCHEMA");ts.add(k);}
 return {nodes:ids.length,edges:g.edges.length,tasks:g.tasks.length};
}
function vtEvidence21(rows,db,graph,today){
 vtGraph21(graph);
 const day=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+"T00:00:00Z"))&&new Date(x+"T00:00:00Z").toISOString().slice(0,10)===x;
 if(!Array.isArray(rows)||!day(today)||!db||!Array.isArray(db.enrollments))throw Error("EVIDENCE_SCHEMA");
 const seen=new Set(),accepted=[],rejected=[];
 for(const [i,x] of rows.entries()){
 const bad=reason=>rejected.push({row:i+1,reason});
 if(!x||typeof x.id!=="string"||!x.id||seen.has(x.id)){bad("ID");continue;}seen.add(x.id);
 if(rows.filter(r=>r&&r.id===x.id).length!==1){bad("DUPLICATE");continue;}
 const e=db.enrollments.filter(y=>y.id===x.enrollmentId);if(e.length!==1){bad("ENROLLMENT");continue;}
 const t=graph.tasks.find(y=>y.id===x.taskId&&y.version===x.taskVersion&&y.skillId===x.skillId);
 if(!t||t.kind!=="PRIVATE_APPROVED"){bad("TASK_NOT_ASSESSMENT_APPROVED");continue;}
 if(!day(x.date)||x.date>today||typeof x.rubricVersion!=="string"||!x.rubricVersion||typeof x.reviewerId!=="string"||!x.reviewerId||!["NO_AI","AI_ASSISTED","UNKNOWN"].includes(x.mode)||!["SUPPORTED","GUIDED","INDEPENDENT","TRANSFER","NE"].includes(x.level)||!Number.isInteger(x.hintLevel)||x.hintLevel<0||x.hintLevel>4){bad("PROVENANCE");continue;}
 if(["INDEPENDENT","TRANSFER"].includes(x.level)&&(x.mode!=="NO_AI"||x.hintLevel!==0)){bad("INDEPENDENCE_CONFLICT");continue;}
 if(x.reviewStatus!=="VERIFIED"||!["PRIVATE","LEARNER_ONLY","GUARDIAN_ONLY","LEARNER_AND_GUARDIAN"].includes(x.release)){bad("REVIEW_RELEASE");continue;}
 accepted.push({id:x.id,enrollmentId:x.enrollmentId,skillId:x.skillId,taskId:x.taskId,taskVersion:x.taskVersion,date:x.date,level:x.level,mode:x.mode,hintLevel:x.hintLevel,rubricVersion:x.rubricVersion,release:x.release});
 }
 return {accepted,rejected};
}
function vtPassportEvidence21(ctx,studentId,db,validated,now,authorize){
 // Deny unless the individual role has a valid grant. Audience-specific releases never bleed across roles.
 if(!ctx||!Array.isArray(ctx.roles)||!Array.isArray(validated?.accepted)||validated.rejected?.length!==0)throw Error("RECONCILE");
 const target={type:"STUDENT",id:studentId};const audiences=["STUDENT","PARENT"].filter(r=>ctx.roles.includes(r)&&authorize({...ctx,roles:[r]},"report.read",target,now));
 if(!audiences.length)throw Error("DENIED");
 const es=db.enrollments.filter(e=>e.studentId===studentId);if(db.students.filter(s=>s.id===studentId&&s.status==="ACTIVE").length!==1)throw Error("RECONCILE");
 return validated.accepted.filter(e=>es.some(x=>x.id===e.enrollmentId)&&(e.release==="LEARNER_AND_GUARDIAN"||(e.release==="LEARNER_ONLY"&&audiences.includes("STUDENT"))||(e.release==="GUARDIAN_ONLY"&&audiences.includes("PARENT")))).map(({enrollmentId,skillId,taskId,taskVersion,date,level,mode,rubricVersion})=>({enrollmentId,skillId,taskId,taskVersion,date,level,mode,rubricVersion}));
}
if(typeof module!=="undefined")module.exports={vtNormalize21,vtGraph21,vtEvidence21,vtPassportEvidence21};

// Source ReadOnlySchemaV21.gs blob b9efcbc3abd61386b2deb131f885c03f49291200
/* Owner-only read-only schema rehearsal. Add BackendEvidenceV21.gs in a standalone project.
 * Use only fresh, restricted synthetic/schema copies named with VT-IAM V2.1 QA prefix.
 * No web deployment, triggers, permission changes, or data writes. Do not configure production IDs.
 */
function vtSchemaReadiness21(){
 const p=PropertiesService.getScriptProperties(),email=(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
 if(p.getProperty('IAM_ENV')!=='SANDBOX'||!email||email!==(p.getProperty('IAM_OWNER_EMAIL')||'').trim().toLowerCase())throw Error('DENIED');
 const ids=[p.getProperty('IAM_QA_DAYHOC_ID'),p.getProperty('IAM_QA_CRM_ID')];
 if(ids.some(x=>!x)||ids[0]===ids[1])throw Error('CONFIG');
 const books=ids.map((id,i)=>{const s=SpreadsheetApp.openById(id),f=DriveApp.getFileById(id);
 if(s.getName()!==['VT-IAM V2.1 QA DAYHOC','VT-IAM V2.1 QA CRM'][i]||f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error('QA_ONLY');return s;});
 const read=(s,n,w,limit)=>{const sh=s.getSheetByName(n);if(!sh||sh.getLastRow()<1||sh.getLastRow()>limit||sh.getMaxColumns()<w)throw Error('SCHEMA:'+n);return sh.getRange(1,1,sh.getLastRow(),w).getValues();};
 const tables={STUDENTS:read(books[0],'STUDENTS',6,500),CLASSES:read(books[0],'CLASSES',9,500),ENROLLMENTS:read(books[0],'ENROLLMENTS',7,500),REGISTRATIONS:read(books[1],'REGISTRATIONS',29,10000)};
 // Only synthetic rows may be processed. Read header and opaque ID columns before normalization.
 if(tables.STUDENTS.slice(1).some(r=>r[0]&&!String(r[0]).startsWith('QA-'))||tables.CLASSES.slice(1).some(r=>r[0]&&!String(r[0]).startsWith('QA-'))||tables.ENROLLMENTS.slice(1).some(r=>r[0]&&!String(r[0]).startsWith('QA-'))||tables.REGISTRATIONS.slice(1).some(r=>r[0]&&!/^VT-9\d{3,}$/.test(r[0])))throw Error('SYNTHETIC_ONLY');
 const db=vtNormalize21(tables);
 const result={status:'SCHEMA_CHECKED',students:db.students.length,classes:db.classes.length,enrollments:db.enrollments.length,registrations:db.registrations.length,evidence:0};console.log(JSON.stringify(result));return result;
}

// Source PublicGraphV21.gs blob af8c4365ccaff35daf34f8201288711a4ecd3ec6
/* Public-source concept crosswalk, proposed relations only. No learner data or protected task catalog. */
function vtPublicGraph21(){return {
  "version": "VT-KG-IR-2.1",
  "status": "PROPOSED_CROSSWALK",
  "nodes": [
    {
      "id": "VT-SCALE",
      "labelVI": "Đồng dạng và tỉ lệ",
      "labelEN": "Similarity and scaling",
      "source": "IR-01"
    },
    {
      "id": "IR02-C01",
      "labelVI": "Tỉ lệ và affine",
      "labelEN": "Proportion and affine"
    },
    {
      "id": "IR02-C02",
      "labelVI": "Nhận dạng tham số",
      "labelEN": "Parameter identification"
    },
    {
      "id": "IR02-C03",
      "labelVI": "Mô hình cạnh tranh",
      "labelEN": "Rival models"
    },
    {
      "id": "IR02-C04",
      "labelVI": "Thiết kế phép thử",
      "labelEN": "Experiment design"
    },
    {
      "id": "IR02-C05",
      "labelVI": "Độ nhạy",
      "labelEN": "Sensitivity"
    },
    {
      "id": "IR02-C06",
      "labelVI": "Kiểm chứng",
      "labelEN": "Validation"
    },
    {
      "id": "EXP-04",
      "labelVI": "Phân biệt mô hình vật lý",
      "labelEN": "Physical model discrimination",
      "source": "Physics knowledge map"
    }
  ],
  "edges": [
    {
      "from": "VT-SCALE",
      "to": "IR02-C01",
      "type": "CONNECTION"
    },
    {
      "from": "IR02-C01",
      "to": "IR02-C02",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C02",
      "to": "IR02-C03",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C03",
      "to": "IR02-C04",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C02",
      "to": "IR02-C05",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C04",
      "to": "IR02-C06",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C05",
      "to": "IR02-C06",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C04",
      "to": "EXP-04",
      "type": "CONNECTION"
    },
    {
      "from": "IR02-C06",
      "to": "EXP-04",
      "type": "CONNECTION"
    }
  ],
  "tasks": [
    {
      "id": "IR-01-W01",
      "version": "1.0",
      "skillId": "VT-SCALE",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/index.html"
    },
    {
      "id": "IR-01-W02",
      "version": "1.0",
      "skillId": "VT-SCALE",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/index.html"
    },
    {
      "id": "IR-01-R01",
      "version": "1.0",
      "skillId": "VT-SCALE",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/index.html"
    },
    {
      "id": "IR-02-W01",
      "version": "1.0",
      "skillId": "IR02-C03",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/ir-02.html"
    }
  ],
  "provenance": [
    {
      "path": "truongchuyen/teaching-studio/index.html",
      "blob": "f9b208682f66178c5ae4ba6bab895a11e36de9e1"
    },
    {
      "path": "truongchuyen/teaching-studio/ir-02.html",
      "blob": "d2cf6843bcab75919caf4ed70ec2eabf5778ce43"
    },
    {
      "path": "truongchuyen/physics/physics-knowledge-map-v723w.html",
      "blob": "e79ca6dc757cf2aac0f1257ff86400259e3dc44f"
    }
  ],
  "note": "Curated proposed relations, not a validated learning progression. Public tasks cannot certify independent capability. Private assessment catalog remains in private storage; no private task contents or IDs committed."
};}
if(typeof module!=="undefined")module.exports={vtPublicGraph21};

/* V2.2 owner-only one-entry-point rehearsal. All data generated locally in a fresh standalone project. */
function vtFixtureTables22_(){
 const h=["Registration ID","Received at (VN)","Contact name","Email","Phone / Zalo","Role","Level","Service code","Learning language","Format","Delivery","Message","Topic code","Page language","Consent","Gmail message ID","Status","Assigned to","Follow-up date","Internal notes","First contact (VN)","Last interaction (VN)","Next action","Appointment start (VN)","Duration (min)","Calendar action","Calendar event ID","Calendar status","Parent confirmation"];
 return [{STUDENTS:[["student_id","Họ tên đầy đủ","Trường","Khối","Chương trình","Trạng thái"],["QA-A","Synthetic learner A","","","","ACTIVE"],["QA-B","Synthetic learner B","","","","ACTIVE"]],CLASSES:[["class_id","Tên lớp","Môn","Level","Lịch","Bắt đầu","Kết thúc dự kiến","Số buổi kế hoạch","Trạng thái"],["QA-MATH","Math","Mathematics","","","","","","ACTIVE"],["QA-PHYS","Physics","Physics","","","","","","ACTIVE"]],ENROLLMENTS:[["enrollment_id","student_id","class_id","Ngày tham gia","Ngày kết thúc","Mục tiêu","Trạng thái"],["QA-E1","QA-A","QA-MATH","","","","ACTIVE"],["QA-E2","QA-A","QA-PHYS","","","","ACTIVE"],["QA-E3","QA-B","QA-MATH","","","","ACTIVE"]]},{REGISTRATIONS:[h,["VT-9001",...Array(28).fill("")],["VT-9002",...Array(28).fill("")]]}];
}
function vtSetupSchema22(){
 const p=vtOwner2_(),lock=LockService.getScriptLock();lock.waitLock(15000);
 try{
  const tables=vtFixtureTables22_(),spec=[["IAM_QA_DAYHOC_ID","VT-IAM V2.1 QA DAYHOC"],["IAM_QA_CRM_ID","VT-IAM V2.1 QA CRM"]];
  const out=[];
  for(let i=0;i<spec.length;i++){
   const [key,title]=spec[i];const existing=p.getProperty(key);
   if(existing){out.push({fixture:title,status:"EXISTS"});continue;}
   const ss=SpreadsheetApp.create(title),f=DriveApp.getFileById(ss.getId());
   if(f.getSharingAccess()!==DriveApp.Access.PRIVATE||f.getEditors().length||f.getViewers().length)throw Error("NEW_FIXTURE_NOT_PRIVATE");
   Object.entries(tables[i]).forEach(([name,rows],j)=>{const sh=j===0?ss.getSheets()[0].setName(name):ss.insertSheet(name);sh.getRange(1,1,rows.length,rows[0].length).setValues(rows);sh.setFrozenRows(1);sh.getRange(1,1,1,rows[0].length).setFontWeight("bold").setBackground("#e5efea");});
   SpreadsheetApp.flush();p.setProperty(key,ss.getId());out.push({fixture:title,status:"CREATED"});
  }
  return out;
 }finally{lock.releaseLock();}
}
function vtRunOwnerAcceptance22(){
 vtOwner2_();
 // Each component acquires/releases its own lock; no nested lock.
 const setup=vtSetupPhase1D(),links=vtRunPhase1D();
 const schemaSetup=vtSetupSchema22(),schema=vtSchemaReadiness21(),graph=vtGraph21(vtPublicGraph21());
 if(links.ledgerRows!==3||schema.students!==2||schema.classes!==2||schema.enrollments!==3||schema.registrations!==2||schema.evidence!==0||graph.nodes!==8||graph.edges!==9||graph.tasks!==4)throw Error("UNEXPECTED_REHEARSAL_RESULT");
 const out={status:"OWNER_RUNTIME_REHEARSAL_PASS",linkFixture:setup.status,links:links.ledgerRows,schemaSetup,schema,graph,googleMultiAccount:"PENDING",production:"BLOCKED"};
 console.log(JSON.stringify(out,null,2));return out;
}
