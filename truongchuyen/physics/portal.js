(()=>{const q=new URLSearchParams(location.search);let lang=q.get('lang');if(!['vi','en'].includes(lang)){try{lang=localStorage.getItem('vt-physics-lang')}catch{}if(!['vi','en'].includes(lang))lang='vi'}function apply(){document.documentElement.lang=lang;document.querySelectorAll('[data-vi],[data-en]').forEach(n=>n.hidden=!n.hasAttribute('data-'+lang));document.querySelectorAll('[data-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.lang===lang)));document.querySelectorAll('[data-placeholder-vi]').forEach(n=>n.placeholder=n.dataset['placeholder'+(lang==='vi'?'Vi':'En')]);document.querySelectorAll('[data-label-vi]').forEach(n=>n.textContent=n.dataset['label'+(lang==='vi'?'Vi':'En')]);document.querySelectorAll('[data-lang-value]').forEach(n=>n.value=lang);document.querySelectorAll('a[href]').forEach(a=>{let raw=a.getAttribute('href');if(!raw||raw.startsWith('#')||raw.startsWith('mailto:'))return;let u=new URL(raw,location.href);if(u.origin!==location.origin||!u.pathname.includes('/truongchuyen/')||!u.pathname.includes('physics')||!u.pathname.endsWith('.html'))return;u.searchParams.set('lang',lang);a.href=u.href});document.dispatchEvent(new CustomEvent('physics-language',{detail:lang}))}document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('vt-physics-lang',lang)}catch{}let u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);apply()}));const b=document.getElementById('px-menu'),n=document.getElementById('px-links');if(b&&n){function close(){b.setAttribute('aria-expanded','false');n.classList.remove('open')}b.addEventListener('click',()=>{let on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(on));n.classList.toggle('open',on)});n.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();b.focus()}})}apply();})();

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
  const navSelector= '#px-links';
  const sync=()=>{
    const lang=document.documentElement.lang==='en'?'en':'vi';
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
  const init=()=>{sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
