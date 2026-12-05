(()=>{
 const $=s=>document.querySelector(s); const body=document.body;
 const year=$('#year'); if(year) year.textContent=new Date().getFullYear();
 const hamburger=$('#hamb'); if(hamburger) hamburger.addEventListener('click',()=>$('#nav')?.classList.toggle('open'));
 const theme=$('#theme');
 try { if(localStorage.getItem('mt-theme')==='dark') body.classList.add('dark'); } catch(e){}
 if(theme){theme.textContent=body.classList.contains('dark')?'☀':'☾';theme.addEventListener('click',()=>{body.classList.toggle('dark');theme.textContent=body.classList.contains('dark')?'☀':'☾';try{localStorage.setItem('mt-theme',body.classList.contains('dark')?'dark':'light')}catch(e){}})}
 const filters=$('.filters'); if(filters) filters.addEventListener('click',e=>{const f=e.target.dataset.filter;if(!f)return;filters.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===e.target));document.querySelectorAll('[data-type]').forEach(c=>c.hidden=f!=='all'&&c.dataset.type!==f)});
 let language='fa'; const langButton=$('#language');
 function setLanguage(next){language=next;document.documentElement.lang=next;document.documentElement.dir=next==='fa'?'rtl':'ltr';document.querySelectorAll('[data-fa][data-en]').forEach(el=>{el.textContent=el.dataset[next]});document.querySelectorAll('[data-fa-html][data-en-html]').forEach(el=>{el.innerHTML=el.dataset[next+'Html']});if(langButton)langButton.textContent=next==='fa'?'EN':'FA';document.title=next==='fa'?'رضا فاریابی | MacTavish':'Reza Faryabi | MacTavish'}
 if(langButton)langButton.addEventListener('click',()=>setLanguage(language==='fa'?'en':'fa'));
 const print=$('#print-cv');if(print)print.addEventListener('click',()=>window.print());
 window.addEventListener('scroll',()=>{const p=$('#progress');if(p){const max=document.documentElement.scrollHeight-innerHeight;p.style.width=(max>0?scrollY/max*100:0)+'%'}},{passive:true});
 document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav')?.classList.remove('open')));
})();
