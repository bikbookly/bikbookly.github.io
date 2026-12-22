document.addEventListener("DOMContentLoaded",()=>{const menu=document.querySelector(".menu-toggle"), nav=document.querySelector(".navlinks");if(menu&&nav){menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open")}))}const buttons=document.querySelectorAll("[data-filter]"),cards=document.querySelectorAll("[data-group]");buttons.forEach(btn=>btn.addEventListener("click",()=>{buttons.forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn))});cards.forEach(c=>c.hidden=btn.dataset.filter!=="all"&&c.dataset.group!==btn.dataset.filter)}))});
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-gallery]").forEach(g=>{
    const slides=Array.from(g.querySelectorAll("[data-slide]")),thumbs=Array.from(g.querySelectorAll("[data-thumb]")),count=g.querySelector("[data-gallery-count]"),bar=g.querySelector("[data-gallery-bar]"),status=g.querySelector("[data-gallery-status]");let current=0,start=null;
    const show=(i,scroll=true)=>{current=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.hidden=j!==current);thumbs.forEach((t,j)=>t.setAttribute("aria-pressed",String(j===current)));count.textContent=(current+1)+" / "+slides.length;bar.style.width=((current+1)/slides.length*100)+"%";status.textContent="Photograph "+(current+1)+" of "+slides.length+": "+slides[current].querySelector("h3").textContent;if(scroll){const thumb=thumbs[current],row=g.querySelector(".gallery-thumbs");row.scrollTo({left:Math.max(0,thumb.offsetLeft-(row.clientWidth-thumb.offsetWidth)/2),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}};
    g.querySelector("[data-prev]").addEventListener("click",()=>show(current-1));
    g.querySelector("[data-next]").addEventListener("click",()=>show(current+1));
    thumbs.forEach((t,i)=>t.addEventListener("click",()=>show(i)));
    g.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();show(current+(e.key==="ArrowRight"?1:-1))}});
    const stage=g.querySelector(".gallery-stage");stage.addEventListener("touchstart",e=>start=e.touches[0].clientX,{passive:true});stage.addEventListener("touchend",e=>{if(start===null)return;const dx=e.changedTouches[0].clientX-start;start=null;if(Math.abs(dx)>50)show(current+(dx<0?1:-1))},{passive:true});
    show(0,false);
  });
  const audios=Array.from(document.querySelectorAll("audio"));audios.forEach(a=>a.addEventListener("play",()=>audios.forEach(other=>{if(other!==a)other.pause()})));
});
