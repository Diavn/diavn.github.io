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
