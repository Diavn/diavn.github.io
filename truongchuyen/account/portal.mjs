// Staging adapter; no service role, no secrets, no live resource URLs.
const config = Object.freeze({ url:"https://ueayrksfbqwwokchzmes.supabase.co", publishableKey:"", enabled:false, learningEnabled:false });
const $=id=>document.getElementById(id);
let lang="vi", client, account=null, offset=0, rows=0, aal2=false, factorId=null, syncEpoch=0;
const tr=(vi,en)=>lang==="vi"?vi:en;
const msg=(vi,en)=>{$("message").textContent=tr(vi,en)};
const resource=new URLSearchParams(location.search).get("resource");
const safeResource=resource&&/^[A-Za-z0-9][A-Za-z0-9._:-]{0,180}$/.test(resource)?resource:null;
$("language").onclick=()=>{lang=lang==="vi"?"en":"vi";document.documentElement.lang=lang;document.querySelectorAll("[data-vi]").forEach(e=>e.textContent=e.dataset[lang]);$("language").textContent=lang==="vi"?"English":"Tiếng Việt";if(!client)msg("Chưa mở staging; không thu thập tài khoản.","Staging is not enabled; no account data is collected.");else renderAccount();};
const rpc=async(name,args={})=>{const {data,error}=await client.rpc(name,args);if(error)throw error;return data;};
function fail(){msg("Không hoàn tất yêu cầu. Vui lòng kiểm tra kết nối và quyền.","Request could not be completed. Check connection and permissions.");}
function clearLearning(){$("learning").hidden=true;$("heatmap").replaceChildren();$("history").replaceChildren();$("learning-message").textContent="";$("history-count").textContent="";}
function clearMfa(){factorId=null;$("mfa-code").value="";$("mfa-setup").replaceChildren();$("mfa-verify").disabled=true;}
function renderAccount(){if(!account)return;$("account-status").textContent=tr("Vai trò: ","Role: ")+account.role+" · "+tr("Trạng thái: ","Status: ")+account.status;$("register").hidden=account.status!=="unregistered";$("download").hidden=!(account.pdf_access&&safeResource);$("admin").hidden=!(account.role==="admin"&&account.status==="active"&&aal2);$("mfa").hidden=!(account.role==="admin"&&account.status==="active"&&!aal2);if($("admin").hidden)$("users").replaceChildren();$("learning").hidden=!(config.learningEnabled&&account.role==="student"&&account.status==="active");$("resource-message").textContent=safeResource?tr("Tài liệu: ","Resource: ")+safeResource:"";}
async function sync(){const epoch=++syncEpoch;aal2=false;$("admin").hidden=true;$("mfa").hidden=true;$("users").replaceChildren();clearMfa();clearLearning();const {data,error}=await client.auth.getUser();if(epoch!==syncEpoch)return;if(error||!data.user){account=null;$("account").hidden=true;$("admin").hidden=true;$("users").replaceChildren();$("signout").hidden=true;$("email-form").hidden=false;$("google").hidden=false;return;}const next=await rpc("vt_library_me")||{role:"reader",status:"unregistered",pdf_access:false};if(epoch!==syncEpoch)return;account=next;if(account.role==="admin"&&account.status==="active"){const assurance=await client.auth.mfa.getAuthenticatorAssuranceLevel();if(epoch!==syncEpoch)return;aal2=!assurance.error&&assurance.data.currentLevel==="aal2";if(!aal2)await prepareMfa();if(epoch!==syncEpoch)return;}$("account").hidden=false;$("signout").hidden=false;$("email-form").hidden=true;$("google").hidden=true;msg("Đã xác thực tài khoản.","Identity verified.");renderAccount();}
async function loadUsers(){if(!account||account.role!=="admin"||account.status!=="active"||!aal2)return;const epoch=syncEpoch;const data=await rpc("vt_library_admin_accounts",{p_offset:offset});if(epoch!==syncEpoch||!aal2)return;rows=data.length;$("users").replaceChildren();for(const a of data){const row=document.createElement("tr");for(const val of [a.email,a.role,a.status]){const cell=document.createElement("td");cell.textContent=String(val??"");row.append(cell);}const cell=document.createElement("td");if(a.role!=="admin"){const btn=document.createElement("button");const next=a.status==="active"?"suspended":"active";btn.textContent=next==="active"?tr("Duyệt","Approve"):tr("Tạm khóa","Suspend");btn.onclick=async()=>{if(!confirm(tr("Xác nhận thay đổi trạng thái?","Confirm account status change?")))return;try{await rpc("vt_library_admin_status",{p_uid:a.uid,p_status:next});await loadUsers();}catch{fail();}};cell.append(btn);}row.append(cell);$("users").append(row);}$("previous").disabled=offset===0;$("next").disabled=rows<100;}
async function prepareMfa(){
 const {data,error}=await client.auth.mfa.listFactors();if(error)throw error;
 if(!account||account.role!=="admin"||account.status!=="active")return;
 const verified=data.totp.find(f=>f.status==="verified");factorId=verified?.id??null;
 $("mfa-enroll").hidden=!!factorId;$("mfa-verify").disabled=!factorId;
}
async function enrollMfa(){
 if(!account||account.role!=="admin"||account.status!=="active"||aal2||factorId)return;
 $("mfa-enroll").disabled=true;
 try{const {data,error}=await client.auth.mfa.enroll({factorType:"totp",friendlyName:"V-TALENT administrator"});if(error)throw error;
 factorId=data.id;
 // Secret is rendered only into the current page; never persisted or logged.
 const label=document.createElement("p");label.textContent=tr("Nhập khóa này vào ứng dụng Authenticator:","Enter this key in your Authenticator app:");
 const code=document.createElement("code");code.textContent=data.totp.secret;
 $("mfa-setup").replaceChildren(label,code);$("mfa-enroll").hidden=true;$("mfa-verify").disabled=false;
 }catch{fail();}finally{$("mfa-enroll").disabled=false;}
}
async function verifyMfa(e){
 e.preventDefault();const code=$("mfa-code").value.trim();$("mfa-code").value="";
 if(!factorId||!/^\d{6}$/.test(code))return;
 $("mfa-verify").disabled=true;
 try{const {error}=await client.auth.mfa.challengeAndVerify({factorId,code});if(error)throw error;await sync();}
 catch{fail();$("mfa-verify").disabled=!factorId;}
}
async function loadLearning(){
 if(!config.learningEnabled||!account||account.role!=="student"||account.status!=="active")return;
 const epoch=syncEpoch;clearLearning();$("learning").hidden=false;
 try{
 const status=await rpc("vtalent_status");
 if(epoch!==syncEpoch)return;
 if(status.status!=="enrolled"||status.role!=="student"||status.consent_status!=="granted"||status.consent_version!=="pilot-v1"){
 $("learning-message").textContent=tr("Chưa đủ điều kiện hoặc chưa có đồng thuận học tập.","Enrollment or learning consent is not complete.");return;}
 const program=$("program").value==="AMC10"?"AMC10":"AMC8";
 const source=$("score-source").value==="teacher"?"teacher":"self";
 const [hm,sessions]=await Promise.all([rpc("vtalent_heatmap",{p_program:program,p_revision:program==="AMC8"?"1.2":"1.4",p_scope:"all",p_source:source,p_student_alias:null}),rpc("vtalent_sessions_page",{p_program:program,p_student_alias:null,p_offset:0,p_limit:25})]);
 if(epoch!==syncEpoch)return;
 $("learning-message").textContent=tr("Chỉ báo mô tả, chưa hiệu chuẩn; ô trống là chưa có minh chứng.","Descriptive, uncalibrated indicators; empty cells mean no evidence.");
 for(const c of hm.cells??[]){const row=document.createElement("tr");for(const v of [lang==="vi"?c.title_vi:c.title_en,c.competency,String(c.n),c.mean==null?"—":Number(c.mean).toFixed(2),c.category]){const td=document.createElement("td");td.textContent=String(v??"");row.append(td);} $("heatmap").append(row);}
 $("history-count").textContent=tr("Số phiên đã lưu: ","Saved sessions: ")+String(sessions.total??0);
 for(const s of sessions.sessions??[]){const li=document.createElement("li");li.textContent=[s.form_id??s.formId??"",s.started_at??s.startedAt??"",s.submitted_at??s.submittedAt??""].filter(Boolean).join(" · ");$("history").append(li);}
 }catch{if(epoch===syncEpoch)$("learning-message").textContent=tr("Không thể truy xuất hồ sơ; không có dữ liệu được hiển thị.","Profile unavailable; no data displayed.");}
}
async function init(){if(!config.enabled||!config.publishableKey){msg("Chưa mở staging; không thu thập tài khoản.","Staging is not enabled; no account data is collected.");return;}if(location.protocol!=="https:"&&location.hostname!=="localhost")throw Error("HTTPS required");const {createClient}=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm");client=createClient(config.url,config.publishableKey,{auth:{flowType:"pkce",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});for(const id of ["google","signin","signup"])$(id).disabled=false;const redirectTo=new URL("./",location.href);if(safeResource)redirectTo.searchParams.set("resource",safeResource);$("google").onclick=async()=>{try{const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:redirectTo.href}});if(error)throw error;}catch{fail();}};$("email-form").onsubmit=async e=>{e.preventDefault();try{const {error}=await client.auth.signInWithPassword({email:$("email").value,password:$("password").value});$("password").value="";if(error)throw error;await sync();}catch{fail();}};$("signup").onclick=async()=>{if(!$("email-form").reportValidity())return;try{const {error}=await client.auth.signUp({email:$("email").value,password:$("password").value,options:{emailRedirectTo:redirectTo.href}});$("password").value="";if(error)throw error;msg("Kiểm tra email xác thực, sau đó đăng nhập.","Verify your email, then sign in.");}catch{fail();}};$("register").onclick=async()=>{try{await rpc("vt_library_register");await sync();}catch{fail();}};$("signout").onclick=async()=>{try{const {error}=await client.auth.signOut();if(error)throw error;location.replace(redirectTo.href);}catch{fail();}};$("download").onclick=async()=>{try{if(!safeResource)return;const path=await rpc("vt_library_pdf_path",{p_resource_id:safeResource});if(!path)throw Error("not found");const {data,error}=await client.storage.from("vtalent-pdf-staging").download(path);if(error||!data||data.type!=="application/pdf")throw Error("not available");const url=URL.createObjectURL(data);const a=document.createElement("a");a.href=url;a.download=path.split("/").pop();a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}catch{fail();}};$("learning-load").onclick=loadLearning;$("mfa-enroll").onclick=()=>enrollMfa();$("mfa-form").onsubmit=verifyMfa;$("refresh").onclick=()=>{offset=0;loadUsers().catch(fail);};$("previous").onclick=()=>{offset=Math.max(0,offset-100);loadUsers().catch(fail);};$("next").onclick=()=>{offset+=100;loadUsers().catch(fail);};await sync();client.auth.onAuthStateChange((event)=>{if(event==="SIGNED_OUT"){++syncEpoch;aal2=false;account=null;clearMfa();clearLearning();$("admin").hidden=true;$("mfa").hidden=true;$("users").replaceChildren();$("account").hidden=true;$("signout").hidden=true;$("email-form").hidden=false;$("google").hidden=false;}else if(event==="TOKEN_REFRESHED"){setTimeout(()=>sync().catch(fail),0);}});}
init().catch(fail);
