"use strict";const {vtAuthorize,vtPlanIntake,vtProjectParent}=require("./policy-core");
const now=1000,base={"identityVerified":true,"account":{"id":"A1","status":"ACTIVE"},"roles":["PARENT"],"guardianLinks":[{"accountId":"A1","studentId":"S1","status":"VERIFIED"}],"grants":[{"accountId":"A1","role":"PARENT","action":"report.read","targetType":"STUDENT","targetId":"S1","status":"ACTIVE","startsAt":0,"expiresAt":2000}]};
const staff={"identityVerified":true,"account":{"id":"T1","status":"ACTIVE"},"roles":["TA"],"assignments":[{"accountId":"T1","classId":"C1","role":"TA","status":"ACTIVE"}],"grants":[{"accountId":"T1","role":"TA","action":"attendance.write","targetType":"CLASS","targetId":"C1","status":"ACTIVE","startsAt":0,"expiresAt":2000}]};
const check=(x,a="report.read",t={type:"STUDENT",id:"S1"})=>vtAuthorize(x,a,t,now);
const rec={"registrationId":"VT-1001","requestKey":"WEB:synthetic"},rev={"identityVerified":true,"consentConfirmed":true,"status":"APPROVED","studentId":"S1","classId":"C1"},plan=vtPlanIntake(rec,[],rev),throws=fn=>{try{fn();return false}catch{return true}};
const cases=[["parent own",check(base)],
["parent cross child",!check(base,"report.read",{type:"STUDENT",id:"S2"})],
["unverified",!check({...base,identityVerified:false})],
["revoked account",!check({...base,account:{...base.account,status:"REVOKED"}})],
["expired grant",!check({...base,grants:[{...base.grants[0],expiresAt:now}]})],
["future grant",!check({...base,grants:[{...base.grants[0],startsAt:now+1}]})],
["revoked grant",!check({...base,grants:[{...base.grants[0],status:"REVOKED"}]})],
["wrong guardian",!check({...base,guardianLinks:[]})],
["wrong role",!check({...base,roles:["STUDENT"]})],
["forged scope",!check(base,"report.read",{type:"CLASS",id:"S1"})],
["parent write",!check(base,"attendance.write",{type:"CLASS",id:"C1"})],
["TA assigned",check(staff,"attendance.write",{type:"CLASS",id:"C1"})],
["TA cross class",!check(staff,"attendance.write",{type:"CLASS",id:"C2"})],
["TA assignment revoked",!check({...staff,assignments:[]},"attendance.write",{type:"CLASS",id:"C1"})],
["wildcard rejected",!check({...staff,grants:[{...staff.grants[0],targetId:"*"}]},"attendance.write",{type:"CLASS",id:"*"})],
["intake ready",plan.status==="READY_FOR_OWNER_LINK"],
["intake idempotent",vtPlanIntake(rec,[plan.link],rev).status==="ALREADY_LINKED"],
["intake conflict",throws(()=>vtPlanIntake(rec,[plan.link],{...rev,studentId:"S2"}))],
["intake unapproved",throws(()=>vtPlanIntake(rec,[],{...rev,status:"PENDING"}))],
["intake no consent",throws(()=>vtPlanIntake(rec,[],{...rev,consentConfirmed:false}))],
["parent minimization",JSON.stringify(vtProjectParent("S1",[{studentId:"S1",reviewStatus:"VERIFIED",date:"2026-12-01",course:"Math",attendance:"P",topic:"Ratio",remaining:2,privateNote:"internal"},{studentId:"S2",reviewStatus:"VERIFIED"},{studentId:"S1",reviewStatus:"PENDING"}]))===JSON.stringify([{date:"2026-12-01",course:"Math",attendance:"P",topic:"Ratio",remaining:2}])]];
for(const [name,pass] of cases){console.log(name,pass?"PASS":"FAIL");if(!pass)process.exitCode=1;}
console.log(cases.filter(x=>x[1]).length+"/"+cases.length);
