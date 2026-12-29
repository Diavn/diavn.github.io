/* Existing textbook content is never rewritten. Only native solution disclosures are controlled. */
(() => {
'use strict';
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
const en=()=>document.documentElement.lang.toLowerCase().startsWith('en');
const tr=(vi,eng)=>en()?eng:vi;
const lang=()=>document.documentElement.lang;
const normalized=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().trim();
function initCatalog(){
 const root=q('.book-studio');if(!root)return;
 const search=q('#bs-search'),buttons=qa('[data-bs-filter]',root),groups=qa('.bs-section',root);let filter='all';
 const setLang=l=>{document.documentElement.lang=l;const url=new URL(location.href);url.searchParams.set('lang',l);history.replaceState(null,'',url);qa('[data-bs-lang]',root).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bsLang===l)));run()};
 const run=()=>{let n=0;groups.forEach(g=>{let count=0;qa('.bs-card',g).forEach(c=>{let show=(filter==='all'||g.dataset.group===filter)&&normalized(c.textContent).includes(normalized(search.value));c.hidden=!show;if(show){count++;n++}});g.hidden=!count});q('#bs-count').textContent=tr(n+' mục phù hợp',n+' matching titles');search.placeholder=tr('Tìm sách hoặc chuyên đề','Search books or topics')};
 buttons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.bsFilter;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));run()}));
 qa('[data-bs-lang]',root).forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.bsLang)));
 search.addEventListener('input',run);setLang(new URLSearchParams(location.search).get('lang')==='en'?'en':'vi');
}
function initReader(){
 if(!document.body.dataset.bsReader&&!document.documentElement.dataset.bsReader)return;
 const main=q('main');if(!main||q('.bs-reader'))return;
 const controls=document.createElement('section');controls.className='bs-reader';controls.setAttribute('aria-label','Reading tools / Công cụ đọc');
 const tools=document.createElement('div');tools.className='bs-tools';const home=document.createElement('a');home.href='/truongchuyen/books/';const counterpart=document.createElement('a');counterpart.hidden=true;const peer=document.body.dataset.bsPeer||document.documentElement.dataset.bsPeer;if(peer){counterpart.href=peer;counterpart.hidden=false;counterpart.hreflang=en()?'vi':'en';counterpart.textContent=en()?'Tiếng Việt':'English';}const reveal=document.createElement('button');reveal.type='button';const toc=document.createElement('details');const summary=document.createElement('summary');const list=document.createElement('ol');toc.append(summary,list);tools.append(home,counterpart,reveal);controls.append(tools,toc);(main.closest('.layout') || main).before(controls);
 const bar=document.createElement('div');bar.className='bs-reading-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 const progress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0)+'%'};window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);progress();
 const visible=e=>!e.closest('[hidden]')&&e.getClientRects().length>0;
 const solutions=()=>qa('details',main).filter(d=>{const s=q('summary',d);return d.classList.contains('bs-solution')||d.classList.contains('am-sol')||d.classList.contains('solution')||!!(s&&/lời giải|solution|đáp án|answer/i.test(s.textContent))}).filter(visible);
 const labels=()=>{const ds=solutions();home.textContent=tr('← Thư viện sách','← Book library');home.href='/truongchuyen/books/'+(document.documentElement.dataset.bsChapter?'chapters.html':'')+'?lang='+ (en()?'en':'vi');summary.textContent=tr('Mục lục chương','Chapter contents');reveal.hidden=!ds.length;reveal.textContent=ds.length&&ds.every(d=>d.open)?tr('Ẩn lời giải','Hide solutions'):tr('Mở lời giải','Show solutions')};
 reveal.addEventListener('click',()=>{const ds=solutions();const open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);labels()});
 const foldSections=()=>{qa('section.solutions,section#solutions',main).forEach(section=>{if(section.closest('details'))return;const heading=q('h2,h3,h4',section);if(!heading||!/lời giải|solutions/i.test(heading.textContent))return;const d=document.createElement('details'),s=document.createElement('summary');d.className='bs-solution';s.textContent=(heading.innerText||heading.textContent).trim();section.before(d);d.append(s,section)})};
 const openHash=()=>{let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(!id)return;const target=document.getElementById(id),d=target?.closest('details.bs-solution');if(d)d.open=true};
 window.addEventListener('hashchange',openHash);let printClosed=[];window.addEventListener('beforeprint',()=>{printClosed=qa('details.bs-solution',main).filter(d=>!d.open);printClosed.forEach(d=>d.open=true)});window.addEventListener('afterprint',()=>{printClosed.forEach(d=>d.open=false);printClosed=[]});
 const render=()=>{foldSections();openHash();const all=qa('h2,h3,h4',main);const hs=all.filter(visible);const used=new Set(qa('[id]').map(e=>e.id));list.replaceChildren();hs.forEach((h,i)=>{if(!h.id){let id='bs-section-'+(all.indexOf(h)+1);while(used.has(id))id+='-x';h.id=id;used.add(id)}h.classList.add('bs-reader-target');const li=document.createElement('li'),a=document.createElement('a');a.href='#'+encodeURIComponent(h.id);a.addEventListener('click',event=>{event.preventDefault();h.scrollIntoView({block:'start'});history.replaceState(null,'',a.href)});a.textContent=(h.innerText||h.textContent).trim().replace(/\s+/g,' ');if(a.textContent){li.append(a);list.append(li)}});toc.hidden=!list.children.length;labels();progress()};
 let job;const later=()=>{clearTimeout(job);job=setTimeout(render,100)};
 new MutationObserver(later).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','lang']});
 new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 main.addEventListener('toggle',later,true);render();window.addEventListener('load',later,{once:true});
}
function init(){initCatalog();initReader()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();