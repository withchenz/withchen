
(()=>{'use strict';
const article=document.querySelector('.essay'); const root=document.documentElement;
if(article){
 let size=19;
 try {const saved=Number(localStorage.getItem('odyssey-font'));if(saved>=17&&saved<=23)size=saved;}catch(e){}
 const minus=document.querySelector('[data-font="down"]'),plus=document.querySelector('[data-font="up"]'),status=document.getElementById('font-status');
 function setSize(){root.style.setProperty('--body-size',size+'px');minus.disabled=size<=17;plus.disabled=size>=23;status.textContent='正文字号 '+size+' 像素';try{localStorage.setItem('odyssey-font',size)}catch(e){} updateProgress();}
 minus.addEventListener('click',()=>{size=Math.max(17,size-1);setSize()});plus.addEventListener('click',()=>{size=Math.min(23,size+1);setSize()});
 function updateProgress(){const start=article.offsetTop;const total=article.offsetHeight-innerHeight;const progress=Math.max(0,Math.min(1,(scrollY-start)/Math.max(1,total)));document.querySelector('.progress').style.width=progress*100+'%';}
 setSize();addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('.toc a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}})},{rootMargin:'-15% 0px -65% 0px'});
 document.querySelectorAll('.essay h2').forEach(h=>observer.observe(h));
}
function revealHash(){if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target&&target.tagName==='DETAILS')target.open=true;}}
revealHash();addEventListener('hashchange',revealHash);
})();
