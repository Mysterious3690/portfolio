const root=document.documentElement;
const themeBtn=document.getElementById('themeToggle');
const saved=localStorage.getItem('np-theme');
if(saved) root.setAttribute('data-theme',saved);
if(themeBtn){themeBtn.textContent=root.getAttribute('data-theme')==='light'?'☾':'☼';themeBtn.addEventListener('click',()=>{const next=root.getAttribute('data-theme')==='light'?'dark':'light';if(next==='dark')root.removeAttribute('data-theme');else root.setAttribute('data-theme','light');localStorage.setItem('np-theme',next);themeBtn.textContent=next==='light'?'☾':'☼';});}
const menuBtn=document.getElementById('menuToggle'), dropdown=document.getElementById('dropdown');
if(menuBtn&&dropdown){menuBtn.addEventListener('click',e=>{e.stopPropagation();dropdown.classList.toggle('open');menuBtn.setAttribute('aria-expanded',dropdown.classList.contains('open'));});document.addEventListener('click',e=>{if(!dropdown.contains(e.target)){dropdown.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}});dropdown.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>dropdown.classList.remove('open')));}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
