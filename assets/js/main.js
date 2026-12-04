document.documentElement.classList.add('js');
const NUM='5519999990000';
document.querySelectorAll('[data-zap]').forEach(a=>{
  a.href='https://wa.me/'+NUM+'?text='+encodeURIComponent(a.dataset.zap);
  a.target='_blank';a.rel='noopener';
});
/* menu */
const burger=document.querySelector('.burger'),menu=document.getElementById('menu');
function fecha(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Abrir menu');document.body.style.overflow=''}
burger.addEventListener('click',()=>{
  const abre=!menu.classList.contains('open');
  menu.classList.toggle('open',abre);
  burger.setAttribute('aria-expanded',abre);
  burger.setAttribute('aria-label',abre?'Fechar menu':'Abrir menu');
  document.body.style.overflow=abre?'hidden':'';
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',fecha));
addEventListener('keydown',e=>{if(e.key==='Escape')fecha()});
matchMedia('(min-width:901px)').addEventListener('change',fecha);
/* entrada no scroll */
const itens=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});
  itens.forEach(i=>io.observe(i));
}else itens.forEach(i=>i.classList.add('in'));
/* garantia: depois de 4s tudo aparece, mesmo sem rolagem completa */
addEventListener('load',()=>setTimeout(()=>itens.forEach(i=>i.classList.add('in')),4000));
