const button=document.querySelector("#theme");
let theme="emerald";
try { theme=localStorage.getItem("clipmaster-theme")==="copper"?"copper":"emerald"; } catch {}
function apply(){document.documentElement.dataset.theme=theme;button.textContent=theme==="emerald"?"Copper Edition":"Emerald Edition";button.setAttribute("aria-pressed",String(theme==="copper"));}
button.addEventListener("click",()=>{theme=theme==="emerald"?"copper":"emerald";try{localStorage.setItem("clipmaster-theme",theme);}catch{}apply();});
apply();
