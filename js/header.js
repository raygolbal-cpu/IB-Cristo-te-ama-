const header=document.querySelector('.navbar');
const setHeader=()=>header.classList.toggle('scrolled',window.scrollY>10);
window.addEventListener('scroll',setHeader,{passive:true});setHeader();
