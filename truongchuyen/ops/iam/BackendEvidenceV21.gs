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
