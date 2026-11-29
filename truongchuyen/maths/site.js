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
  const page=location.pathname;
  nav.querySelectorAll("a[href]").forEach(a=>{
    let url;
    try{url=new URL(a.href,location.href)}catch{return}
    if(url.pathname===page && !url.hash) a.setAttribute("aria-current","page");
  });
});
