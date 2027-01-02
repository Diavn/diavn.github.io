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


// V-TALENT: canonical inquiry destination (including legacy and dynamically generated links).
(() => {
  if (location.pathname.startsWith('/truongchuyen/lienhe/')) return;
  const rewrite = a => {
    const raw=a.getAttribute('href'); if(!raw) return;
    let u; try {u=new URL(raw,location.href)} catch {return}
    const legacy=u.origin===location.origin && u.pathname.match(/^\/truongchuyen\/(maths\/classes|physics\/classes|Singapore\/contact)\/(?:index\.html)?$/i);
    const central=u.origin===location.origin && /^\/truongchuyen\/lienhe\/(?:index\.html)?$/.test(u.pathname);
    const mail=u.protocol==='mailto:' && /^(minhtuan\.dang@gmail\.com|tuandang@vnu\.edu\.vn)$/i.test(u.pathname);
    if(!legacy&&!central&&!mail) return;
    if(mail && !/liên hệ|tư vấn|hỏi|đăng ký|contact|inquiry|ask|email|guidance|support/i.test(a.textContent)) return;
    const p=location.pathname, origin=legacy?legacy[1]:p;
    const service=/maths/i.test(origin)?'MATH-SPECIAL':/physics/i.test(origin)?'PHYSICS-SPECIAL':/Singapore/i.test(origin)?'SINGAPORE-MATH':'';
    const v=new URL('/truongchuyen/lienhe/',location.origin);
    const lang=document.documentElement.lang==='en'?'en':'vi';
    v.searchParams.set('lang',lang);
    if(u.searchParams.get('service')||service)v.searchParams.set('service',u.searchParams.get('service')||service);
    const topic=u.searchParams.get('topic');
    if(topic&&/^[A-Za-z0-9_-]{1,60}$/.test(topic))v.searchParams.set('topic',topic);
    v.hash='inquiry';
    if(a.href!==v.href)a.href=v.href;
  };
  const scan=()=>document.querySelectorAll('a[href]').forEach(rewrite);
  document.addEventListener('DOMContentLoaded',scan);
  if(document.readyState!=='loading')scan();
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)rewrite(a)},true);
  document.addEventListener('physics-language',scan);
})();


// V-TALENT consultation: independent paid booking route, not a learning inquiry.
(() => {
  const path='/truongchuyen/lienhe/tuvan/';
  if(location.pathname.startsWith('/truongchuyen/lienhe/')) return;
  const navSelector= '#mPrimaryNav';
  const sync=()=>{
    const enButton=document.getElementById('en'), viButton=document.getElementById('vi');
    const lang=enButton?.getAttribute('aria-pressed')==='true'?'en':viButton?.getAttribute('aria-pressed')==='true'?'vi':document.documentElement.lang==='en'?'en':'vi';
    const nav=document.querySelector(navSelector);
    if(nav && ![...nav.querySelectorAll('a[href]')].some(a=>{try{return new URL(a.href,location.href).pathname.replace(/index\.html$/,'')===path}catch{return false}})){
      const a=document.createElement('a'); a.href=path; a.setAttribute('data-vt-consult','');
      for(const [l,t] of [['vi','Tư vấn 1–1'],['en','1–1 consultation']]){const s=document.createElement('span');s.setAttribute('data-'+l,'');s.textContent=t;a.append(s)}
      nav.append(a);
    }
    document.querySelectorAll('a[data-vt-consult]').forEach(a=>{
      const u=new URL(path,location.origin);u.searchParams.set('lang',lang);a.href=u.href;
      a.querySelectorAll('[data-vi],[data-en]').forEach(s=>s.hidden=!s.hasAttribute('data-'+lang));
    });
  };
  const init=()=>{sync();const mo=new MutationObserver(sync);mo.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});for(const id of ['vi','en']){const b=document.getElementById(id);if(b)mo.observe(b,{attributes:true,attributeFilter:['aria-pressed']})}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
