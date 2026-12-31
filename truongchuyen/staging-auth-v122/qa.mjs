import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";
const $=id=>document.getElementById(id), returnTo="https://diavn.github.io/truongchuyen/staging-auth-v122/";
const client=createClient("https://ueayrksfbqwwokchzmes.supabase.co","sb_publishable_ulNUkD6kxA-05rpH5xR_HQ_KSnnkNkz",{auth:{flowType:"pkce",detectSessionInUrl:true,persistSession:true,storage:sessionStorage,storageKey:"vtalent-v122-qa",autoRefreshToken:true}});
const report=(label,detail)=>{const li=document.createElement("li");li.textContent=label+": "+detail;$("results").append(li)};
const action=(id,fn)=>{$(id).onclick=async()=>{try{$(id).disabled=true;await fn()}catch{report("QA","Request not completed")}finally{$(id).disabled=false}}};
let factor=null;
const clearMfa=()=>{factor=null;$("setup").textContent="";$("otp").value="";};
async function refresh(){
 const {data,error}=await client.auth.getUser(); const signed=!!data?.user&&!error;
 $("signed").textContent=signed?"Google authentication verified by Supabase":"No verified session";
 $("controls").hidden=!signed;$("signin").hidden=signed;$("signout").hidden=!signed;
 if(!signed){clearMfa();return;}
 const [profile,aal]=await Promise.all([client.rpc("vt_library_me"),client.auth.mfa.getAuthenticatorAssuranceLevel()]);
 $("account").textContent=profile.error?"Library profile unavailable":("Library role: "+(profile.data?.role??"unknown")+"; status: "+(profile.data?.status??"unknown"));
 $("aal").textContent="Session assurance: "+(aal.error?"unavailable":aal.data.currentLevel??"unknown");
}
action("signin",async()=>{const {error}=await client.auth.signInWithOAuth({provider:"google",options:{redirectTo:returnTo,queryParams:{prompt:"select_account"}}});if(error)report("OAuth","Unable to initiate");});
action("signout",async()=>{clearMfa();await client.auth.signOut({scope:"local"});$("results").replaceChildren();await refresh()});
action("refresh",refresh);
action("register",async()=>{const {error}=await client.rpc("vt_library_register");report("Register",error?"Denied or unavailable":"Request received");await refresh()});
action("adminTest",async()=>{const {error}=await client.rpc("vt_library_admin_accounts",{p_offset:0});report("Admin list",error?"DENIED (expected for reader/AAL1)":"ALLOWED (expected only for active admin AAL2)")});
action("pdfTest",async()=>{const {data,error}=await client.storage.from("vtalent-pdf-staging").download("VTALENT_STORAGE_QA_SYNTHETIC.pdf");if(error){report("Synthetic PDF","DENIED");return}const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await data.arrayBuffer()))).map(x=>x.toString(16).padStart(2,"0")).join("");report("Synthetic PDF",hash==="afa73591954080f7fb26794e0ae33503e8c01db9017f3b2598122a9524cac450"?"ALLOWED – SHA-256 MATCH":"FAIL – digest mismatch")});
action("enroll",async()=>{const {data,error}=await client.auth.mfa.listFactors();if(error){report("TOTP","List failed");return}const f=data.totp.find(x=>x.status==="verified");if(f){factor=f.id;report("TOTP","Existing factor selected");return}if(!confirm("Set up a new authenticator only for this test account?"))return;const newFactor=await client.auth.mfa.enroll({factorType:"totp",friendlyName:"V-TALENT QA"});if(newFactor.error){report("TOTP","Enrollment failed");return}factor=newFactor.data.id;$("setup").textContent="Enter this key privately in your authenticator app: "+newFactor.data.totp.secret;});
action("verify",async()=>{const otp=$("otp").value.trim();$("otp").value="";if(!factor||!/^\d{6}$/.test(otp)){report("TOTP","Select factor and enter six digits");return}const {error}=await client.auth.mfa.challengeAndVerify({factorId:factor,code:otp});report("TOTP",error?"DENIED":"VERIFIED");if(!error)clearMfa();await refresh()});
await refresh();
