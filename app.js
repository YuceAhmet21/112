import{router}from"./router.js";
window.addEventListener("hashchange",router);
document.addEventListener("click",e=>{
const route=e.target.dataset.route;
if(route){window.location.hash=route;}
});
router();