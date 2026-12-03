(() => {
 const root=document.documentElement, saved=localStorage.getItem("ghost-theme");
 if(saved==="dark") root.dataset.theme="dark";
 const refresh=()=>document.querySelectorAll(".theme-toggle").forEach(b=>{
   const dark=root.dataset.theme==="dark"; b.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
   b.title=dark?"Switch to light mode":"Switch to dark mode"; const icon=b.querySelector(".theme-icon"); if(icon)icon.textContent=dark?"☾":"☼";
 });
 document.querySelectorAll(".theme-toggle").forEach(b=>b.addEventListener("click",()=>{
   const dark=root.dataset.theme!=="dark"; if(dark)root.dataset.theme="dark";else delete root.dataset.theme;
   localStorage.setItem("ghost-theme",dark?"dark":"light");refresh();
 }));
 const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");
 if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));}
 refresh();
})();