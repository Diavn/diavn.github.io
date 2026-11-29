"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("mMenuToggle");
  const nav = document.getElementById("mPrimaryNav");
  if(!toggle || !nav) return;
  function setMenu(open){
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded")!=="true"));
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
  document.addEventListener("click",e=>{if(!toggle.contains(e.target)&&!nav.contains(e.target))setMenu(false)});
  // Preserve the chosen language when following links between Mathematics pages.
  // Does not modify links to PDF, TeX, external services, or the parent school's site.
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    let destination;
    try { destination = new URL(link.href, location.href); } catch { return; }
    if (destination.origin !== location.origin) return;
    if (!destination.pathname.includes("/truongchuyen/maths/")) return;
    if (/\.(pdf|tex|zip|csv|json)$/i.test(destination.pathname)) return;
    const targetLang = document.documentElement.lang === "en" ? "en" : "vi";
    destination.searchParams.set("lang", targetLang);
    link.href = destination.pathname + destination.search + destination.hash;
  }, true);
  const page=location.pathname;
  nav.querySelectorAll("a[href]").forEach(a=>{
    let url;
    try{url=new URL(a.href,location.href)}catch{return}
    if(url.pathname===page && !url.hash) a.setAttribute("aria-current","page");
  });
});
