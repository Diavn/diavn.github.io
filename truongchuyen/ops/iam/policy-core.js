/* VT-IAM Phase 1: pure policy and projection core. NOT an authenticated endpoint.
 Context must originate exclusively from a trusted server/verified ACL; never accept ctx from browser.
 Deny by default. This module does not grant Drive permissions or read/write production data. */
function vtAuthorize(ctx, action, target, now) {
 const deny=()=>false;
 if(!ctx||ctx.identityVerified!==true||!ctx.account||ctx.account.status!=="ACTIVE"||typeof ctx.account.id!=="string"||!ctx.account.id||!Number.isFinite(now))return deny();
 const matrix={OWNER:["iam.review","crm.preview","class.read","attendance.write","report.read","resource.read","fee.read"],ADMIN:["crm.preview","class.read","attendance.write","report.read","resource.read","fee.read"],TEACHER:["class.read","attendance.write","resource.read"],TA:["class.read","attendance.write"],PARENT:["report.read","fee.read"],STUDENT:["report.read","resource.read"]};
 const scope={ "iam.review":"SYSTEM","crm.preview":"SYSTEM","class.read":"CLASS","attendance.write":"CLASS","report.read":"STUDENT","fee.read":"STUDENT","resource.read":"RESOURCE"};
 if(!target||target.type!==scope[action]||typeof target.id!=="string"||!target.id||target.id==="*")return deny();
 const roles=new Set(ctx.roles||[]);
 return (ctx.grants||[]).some(g=>{
   if(!g||g.accountId!==ctx.account.id||g.status!=="ACTIVE"||!roles.has(g.role)||!matrix[g.role]?.includes(action)||g.action!==action||g.targetType!==target.type||g.targetId!==target.id)return false;
   if(!Number.isFinite(g.startsAt)||!Number.isFinite(g.expiresAt)||g.startsAt>now||g.expiresAt<=now)return false;
   if(g.role==="PARENT")return (ctx.guardianLinks||[]).some(x=>x.accountId===ctx.account.id&&x.studentId===target.id&&x.status==="VERIFIED");
   if(g.role==="STUDENT"&&action==="report.read")return ctx.account.studentId===target.id;
   if(["TEACHER","TA"].includes(g.role)&&target.type==="CLASS")return (ctx.assignments||[]).some(x=>x.accountId===ctx.account.id&&x.classId===target.id&&x.role===g.role&&x.status==="ACTIVE");
   return true;
 });
}
function vtPlanIntake(record, existing, review) {
 if(!record||typeof record.registrationId!=="string"||!/^VT-\d{4,}$/.test(record.registrationId)||typeof record.requestKey!=="string"||!record.requestKey.trim())throw Error("INVALID_INTAKE");
 if(!review||review.identityVerified!==true||review.consentConfirmed!==true||review.status!=="APPROVED"||!review.studentId||!review.classId)throw Error("REVIEW_REQUIRED");
 if(!Array.isArray(existing))throw Error("INVALID_LEDGER");
 const matches=existing.filter(x=>x.registrationId===record.registrationId||x.requestKey===record.requestKey);
 const canonical={registrationId:record.registrationId,requestKey:record.requestKey,studentId:review.studentId,classId:review.classId};
 if(matches.length===1&&Object.keys(canonical).every(k=>canonical[k]===matches[0][k]))return {status:"ALREADY_LINKED",link:canonical};
 if(matches.length)throw Error("LINK_CONFLICT");
 return {status:"READY_FOR_OWNER_LINK",link:canonical};
}
function vtProjectParent(studentId, rows) {
 if(typeof studentId!=="string"||!studentId||!Array.isArray(rows))throw Error("INVALID_SCOPE");
 return rows.filter(r=>r.studentId===studentId&&r.reviewStatus==="VERIFIED").map(r=>({date:r.date,course:r.course,attendance:r.attendance,topic:r.topic,remaining:r.remaining}));
}
if(typeof module!=="undefined")module.exports={vtAuthorize,vtPlanIntake,vtProjectParent};
