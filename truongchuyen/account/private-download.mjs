// Fresh access check and cache-bypassing request; does not revoke downloaded copies.
export async function privatePdf(client, config, resource) {
 const lookup=async()=>{const {data,error}=await client.rpc("vt_library_pdf_path",{p_resource_id:resource});if(error||typeof data!=="string"||!data)throw Error("PDF denied");return data;};
 const path=await lookup();
 const {data,error}=await client.auth.getSession(); const token=data?.session?.access_token;
 if(error||!token)throw Error("No verified session");
 const parts=path.split("/");if(parts.some(x=>!x||x==="."||x===".."))throw Error("Invalid object path");
 const url=new URL("/storage/v1/object/authenticated/vtalent-pdf-staging/"+parts.map(encodeURIComponent).join("/"),config.url);
 url.searchParams.set("cacheNonce",crypto.randomUUID());
 const res=await fetch(url,{cache:"no-store",headers:{Authorization:"Bearer "+token,apikey:config.publishableKey},redirect:"error",referrerPolicy:"no-referrer"});
 if(!res.ok||!/^application\/pdf(?:;|$)/i.test(res.headers.get("Content-Type")??""))throw Error("PDF denied");
 const blob=await res.blob();
 if(await lookup()!==path)throw Error("PDF permission changed");
 return {blob,path};
}
