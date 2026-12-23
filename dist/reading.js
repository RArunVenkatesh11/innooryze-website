// Article contents. Beside the text the list stays open; stacked above the text it starts closed so the article
// begins on the first screens. The section being read is marked with aria-current.
export function initReading(){
 const toc=document.querySelector('.article-toc'),disclosure=toc?.querySelector('.toc-disclosure');
 if(!disclosure)return;
 const stacked=()=>getComputedStyle(toc).position==='static';
 let wasStacked=stacked();disclosure.open=!wasStacked;
 addEventListener('resize',()=>{const now=stacked();if(now!==wasStacked){wasStacked=now;disclosure.open=!now;}});
 const links=[...disclosure.querySelectorAll('a[href^="#"]')];
 const targets=links.map(link=>document.getElementById(link.hash.slice(1))).filter(Boolean);
 // Following a link closes the stacked list; the browser then positions the section with the list already collapsed.
 links.forEach(link=>link.addEventListener('click',()=>{if(stacked())disclosure.open=false;}));
 const mark=()=>{
  const line=innerHeight*.35,current=targets.filter(target=>target.getBoundingClientRect().top<=line).at(-1);
  links.forEach(link=>{if(current&&link.hash==='#'+current.id)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');});
 };
 new IntersectionObserver(mark,{rootMargin:'0px 0px -65% 0px'}).observe(targets[0]||toc);
 let queued=false;
 addEventListener('scroll',()=>{if(queued||stacked())return;queued=true;requestAnimationFrame(()=>{queued=false;mark();});},{passive:true});
 mark();
}
