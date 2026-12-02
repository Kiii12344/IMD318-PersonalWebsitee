document.getElementById("year").textContent=new Date().getFullYear();
const btn=document.getElementById("menuBtn"),menu=document.getElementById("menu");
btn.addEventListener("click",()=>{const o=menu.classList.toggle("open");btn.setAttribute("aria-expanded",o)});
const g=document.getElementById("greeting");
if(g){const h=new Date().getHours();g.textContent=(h<12?"Good morning":h<18?"Good afternoon":"Good evening")+", and welcome"}
const box=document.getElementById("lightbox");
if(box){const img=box.querySelector("img");
document.querySelectorAll(".thumb").forEach(b=>b.addEventListener("click",()=>{img.src=b.dataset.src;img.alt=b.dataset.alt;box.hidden=false}));
const close=()=>box.hidden=true;document.getElementById("closeBox").addEventListener("click",close);
box.addEventListener("click",e=>{if(e.target===box)close()});document.addEventListener("keydown",e=>{if(e.key==="Escape")close()})}
