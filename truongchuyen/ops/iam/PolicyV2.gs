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
