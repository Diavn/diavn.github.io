(()=>{
 const buttons={vi:document.getElementById('vi'),en:document.getElementById('en')};
 const reader=document.getElementById('reader'),status=document.getElementById('sg-math-status');
 let current='vi',queue=Promise.resolve(),failed=false;
 function visibleMath(){return [...document.querySelectorAll('[data-'+current+']')].filter(x=>!x.hidden&&!x.closest('[hidden]'))}
 function mathStatus(ok){failed=!ok;status.hidden=ok;reader.dataset.mathStatus=ok?'ready':'error'}
 function markOverflow(){
   for(const m of reader.querySelectorAll('mjx-container')){
     if(!m.getClientRects().length)continue;
     const wide=m.scrollWidth>m.clientWidth+1;
     m.classList.toggle('sg-overflow',wide);
     if(wide){m.tabIndex=0;m.title=current==='en'?'Scroll formula horizontally':'Vuốt ngang để xem hết công thức';}else{m.removeAttribute('tabindex');m.removeAttribute('title');}
     const wrapper=m.closest('.sg-math');
     if(wrapper)wrapper.classList.toggle('sg-overflow',wide);
   }
 }
 window.addEventListener('resize',markOverflow);
 if(document.fonts)document.fonts.ready.then(markOverflow);
 function typeset(){
   if(!window.MathJax?.startup?.promise)return;
   queue=queue.catch(()=>{}).then(()=>MathJax.startup.promise).then(()=>MathJax.typesetPromise(visibleMath())).then(()=>{
      const err=visibleMath().some(n=>n.querySelector('mjx-merror'));
      mathStatus(!err);requestAnimationFrame(markOverflow);
   }).catch(e=>{mathStatus(false);console.error('Math rendering:',e)});
 }
 function setLang(l,update=true){
  current=l;document.documentElement.lang=l;
  document.querySelectorAll('[data-vi]').forEach(x=>x.hidden=l!=='vi');
  document.querySelectorAll('[data-en]').forEach(x=>x.hidden=l!=='en');
  for(const k of ['vi','en'])buttons[k].setAttribute('aria-pressed',String(k===l));
  const url=new URL(location.href);if(update){url.searchParams.set('lang',l);history.replaceState(null,'',url)}
  document.querySelectorAll('[data-guide-link]').forEach(a=>{const u=new URL(a.href,location.href);u.searchParams.set('lang',l);a.href=u.href});
  const back=new URL('index.html',location.href);back.searchParams.set('lang',l);document.getElementById('back').href=back.href;
  if(failed)status.hidden=false;typeset();
 }
 buttons.vi.addEventListener('click',()=>setLang('vi'));buttons.en.addEventListener('click',()=>setLang('en'));
 document.getElementById('size').addEventListener('change',e=>{reader.dataset.size=e.target.value;requestAnimationFrame(markOverflow)});
 document.getElementById('print').addEventListener('click',()=>window.print());
 document.querySelectorAll('details').forEach(x=>x.addEventListener('toggle',()=>{if(x.open&&!x.closest('[hidden]'))typeset()}));
 setLang(new URLSearchParams(location.search).get('lang')==='en'?'en':'vi');
 function start(){if(!window.MathJax?.startup?.promise){mathStatus(false);return;}typeset();}
 if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true});
})();