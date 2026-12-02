const audio=document.getElementById("player-audio"),q=document.getElementById("q"),
rows=[...document.querySelectorAll("#songs li")],none=document.getElementById("none"),count=document.getElementById("count");
function filter(){const t=q.value.trim().toLowerCase();let n=0;
rows.forEach(r=>{const show=!t||r.dataset.search.includes(t);r.hidden=!show;if(show)n++});
none.hidden=n>0;count.textContent=t?n+" of "+rows.length+" songs shown":rows.length+" songs"}
q.addEventListener("input",filter);filter();
document.querySelectorAll("[data-play]").forEach(a=>a.addEventListener("click",e=>{
e.preventDefault();document.getElementById("player").scrollIntoView({behavior:"smooth",block:"center"});
audio.play().catch(()=>{})}));
