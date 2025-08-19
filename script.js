const sidebar=document.querySelector(".sidebar");
const sidebartoggler=document.querySelector(".sidebar-toggler");
const menubartoggler=document.querySelector(".menu-toggler");


const collapsedsidebarHeight ="56px";
const fullSidebarHeight="calc(100vh - 32px)";

sidebartoggler.addEventListener("click",()=>{
    sidebar.classList.toggle("collapsed")
});

const toogleMenu=(isMenuActive) =>{
    sidebar.style.height=isMenuActive? `${sidebar.scrollHeight}px`:collapsedsidebarHeight;
    menubartoggler.querySelector("span").innerText=isMenuActive? "close":"menu";
}

menubartoggler.addEventListener("click",()=>{
   toogleMenu(sidebar.classList.toggle("menu-active"));
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
       
        sidebar.style.height = fullSidebarHeight;  
    } 
    else {
     
        sidebar.classList.remove("collapsed");    
        sidebar.style.height = "auto";            
        toggleMenu(sidebar.classList.contains("menu-active")); 
    }
});
