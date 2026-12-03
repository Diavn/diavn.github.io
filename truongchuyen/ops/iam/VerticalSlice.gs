/* VT-IAM parallel vertical slice, staging only. No authentication provider or write endpoint.
 * All inputs must originate from a trusted server. Never accept verifiedByTrustedAdapter,
 * roles, grants, release status, or review approval from client.
 * PolicyV2.gs supplies vtScopedPolicy2; no live integration or production mutations. */
function vtAccountContext3(claim,registry){
 // Claim must be produced by a verified server-side provider adapter, NEVER a browser payload.
 if(!claim||claim.verifiedByTrustedAdapter!==true||claim.provider!=="google"||typeof claim.subject!=="string"||!claim.subject.trim()||!registry||!Array.isArray(registry.accounts))throw Error("UNAUTHENTICATED");
 const matches=registry.accounts.filter(a=>a&&a.provider==="google"&&a.subject===claim.subject);
 if(matches.length!==1||matches[0].status!=="ACTIVE"||!matches[0].id||!matches[0].personId)throw Error("ACCOUNT_NOT_ACTIVE");
 const a=matches[0];if(registry.accounts.filter(x=>x.id===a.id).length!==1)throw Error("ACCOUNT_CONFLICT");
 for(const key of ["roles","grants","guardianLinks","assignments"])if(!Array.isArray(registry[key]))throw Error("REGISTRY_INVALID");
 return {identityVerified:true,account:{id:a.id,status:a.status,studentId:a.studentId},roles:registry.roles.filter(x=>x.accountId===a.id&&x.status==="ACTIVE").map(x=>x.role),grants:registry.grants.filter(x=>x.accountId===a.id),guardianLinks:registry.guardianLinks.filter(x=>x.accountId===a.id),assignments:registry.assignments.filter(x=>x.accountId===a.id)};
}
function vtEnrollmentPreview3(db,proposal){
 // Owner-approved dry-run only; does not create people, accounts, enrollment, or payment.
 if(!db||!proposal||proposal.status!=="APPROVED"||proposal.identityVerified!==true||proposal.consentConfirmed!==true||!Array.isArray(proposal.targets)||!proposal.targets.length||proposal.targets.length>50)throw Error("REVIEW_REQUIRED");
 const id=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(x);
 const exact=(rs,k)=>{if(!Array.isArray(rs))throw Error("SCHEMA");const xs=rs.filter(x=>x&&x.id===k);if(xs.length!==1)throw Error("MISSING_OR_DUPLICATE");return xs[0]};
 if(!id(proposal.registrationId))throw Error("INVALID_REGISTRATION");exact(db.registrations,proposal.registrationId);
 if(!Array.isArray(db.enrollments))throw Error("SCHEMA");
 const seen=new Set(),ids=new Set();
 return proposal.targets.map(t=>{
  if(!t||![t.studentId,t.classId,t.proposedEnrollmentId].every(id))throw Error("INVALID_TARGET");
  const s=exact(db.students,t.studentId),c=exact(db.classes,t.classId);
  if(s.status!=="ACTIVE"||c.status!=="ACTIVE")throw Error("INACTIVE_TARGET");
  const k=JSON.stringify([s.id,c.id]);if(seen.has(k)||ids.has(t.proposedEnrollmentId))throw Error("DUPLICATE_TARGET");seen.add(k);ids.add(t.proposedEnrollmentId);
  const current=db.enrollments.filter(e=>e.studentId===s.id&&e.classId===c.id&&e.status==="ACTIVE");
  if(current.length>1)throw Error("DUPLICATE_ENROLLMENT");
  if(current.length===1){
    if(!id(current[0].id)||db.enrollments.filter(e=>e.id===current[0].id).length!==1)throw Error("ID_CONFLICT");
    return {status:"REUSE_EXISTING",studentId:s.id,classId:c.id,enrollmentId:current[0].id};
  }
  if(db.enrollments.some(e=>e.id===t.proposedEnrollmentId))throw Error("ID_CONFLICT");
  return {status:"OWNER_REVIEW_NEW",studentId:s.id,classId:c.id,enrollmentId:t.proposedEnrollmentId};
 });
}
function vtPassport3(ctx,studentId,db,now,authorize){
 if(typeof authorize!=="function"||!authorize(ctx,"report.read",{type:"STUDENT",id:studentId},now))throw Error("DENIED");
 if(!db||!["students","classes","enrollments","evidence"].every(k=>Array.isArray(db[k])))throw Error("SCHEMA");
 const exact=(rs,k)=>{const a=rs.filter(x=>x&&x.id===k);if(a.length!==1)throw Error("RECONCILE");return a[0]};
 const s=exact(db.students,studentId);
 const es=db.enrollments.filter(e=>e.studentId===s.id);
 if(new Set(es.map(e=>e.id)).size!==es.length||es.some(e=>db.enrollments.filter(x=>x.id===e.id).length!==1))throw Error("RECONCILE");
 const day=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x+"T00:00:00Z"))&&new Date(x+"T00:00:00Z").toISOString().slice(0,10)===x;
 const eligible=db.evidence.filter(x=>es.some(e=>e.id===x.enrollmentId)&&x.reviewStatus==="VERIFIED"&&x.releaseStatus==="APPROVED_FOR_LEARNER"&&day(x.date)&&["SUPPORTED","GUIDED","INDEPENDENT","TRANSFER","NE"].includes(x.level)&&typeof x.skillId==="string"&&typeof x.taskId==="string"&&typeof x.taskVersion==="string"&&["NO_AI","AI_ASSISTED","UNKNOWN"].includes(x.mode));
 if(new Set(eligible.map(x=>x.id)).size!==eligible.length||eligible.some(x=>typeof x.id!=="string"||!x.id||db.evidence.filter(y=>y.id===x.id).length!==1))throw Error("RECONCILE");
 return {studentId:s.id,displayName:String(s.displayName||""),pathways:es.map(e=>{const c=exact(db.classes,e.classId);return {enrollmentId:e.id,course:String(c.course||""),status:e.status}}),evidence:eligible.map(x=>({enrollmentId:x.enrollmentId,skillId:x.skillId,taskId:x.taskId,taskVersion:x.taskVersion,date:x.date,level:x.level,mode:x.mode}))};
}
function vtNextLearning3(passport,skillCatalog){
 // Transparent teacher-review proposals, no psychometric or mastery claim.
 if(!passport||!Array.isArray(passport.evidence)||!Array.isArray(skillCatalog))throw Error("SCHEMA");
 const active=new Set((passport.pathways||[]).filter(x=>x.status==="ACTIVE").map(x=>x.enrollmentId));
 const out=[];
 for(const item of skillCatalog){
  if(!item||!active.has(item.enrollmentId)||typeof item.skillId!=="string"||typeof item.practiceTaskId!=="string"||typeof item.transferTaskId!=="string")continue;
  const evidence=passport.evidence.filter(x=>x.enrollmentId===item.enrollmentId&&x.skillId===item.skillId&&x.level!=="NE").sort((a,b)=>b.date.localeCompare(a.date));
  const latest=evidence[0],independent=evidence.filter(x=>x.mode==="NO_AI"&&["INDEPENDENT","TRANSFER"].includes(x.level));
  const unique=new Set(independent.map(x=>x.taskId));
  let action,reason,taskId;
  if(!latest){action="DIAGNOSTIC";reason="Chưa có minh chứng đủ điều kiện";taskId=item.practiceTaskId;}
  else if(latest.mode!=="NO_AI"||["SUPPORTED","GUIDED"].includes(latest.level)){action="INDEPENDENT_CHECK";reason="Cần kiểm tra lại không hỗ trợ/không AI";taskId=item.practiceTaskId;}
  else if(unique.size<2||!independent.some(x=>x.level==="TRANSFER")){action="TRANSFER_CHECK";reason="Cần nhiệm vụ mới, khác nhiệm vụ đã làm";taskId=item.transferTaskId;}
  else{action="TEACHER_REVIEW_EXTENSION";reason="Có minh chứng độc lập trên nhiều nhiệm vụ; giáo viên duyệt bước tiếp";taskId=item.transferTaskId;}
  if(evidence.some(x=>x.taskId===taskId)){taskId=null;reason+="; cần chọn nhiệm vụ mới chưa làm";}
  out.push({enrollmentId:item.enrollmentId,skillId:item.skillId,action,reason,taskId,reviewRequired:true});
 }
 return out;
}
if(typeof module!=="undefined")module.exports={vtAccountContext3,vtEnrollmentPreview3,vtPassport3,vtNextLearning3};
