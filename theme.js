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
 if(menu&&nav){
   const setMenuOpen=(open)=>{
     nav.classList.toggle("open",open);
     menu.setAttribute("aria-expanded",String(open));
     menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
   };
   menu.addEventListener("click",()=>{
     setMenuOpen(menu.getAttribute("aria-expanded")!=="true");
   });
   nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenuOpen(false)));
   document.addEventListener("keydown",event=>{
     if(event.key==="Escape")setMenuOpen(false);
   });
   document.addEventListener("click",event=>{
     if(menu.getAttribute("aria-expanded")==="true" &&
        !nav.contains(event.target) && !menu.contains(event.target)) setMenuOpen(false);
   });
 }
 refresh();
})();