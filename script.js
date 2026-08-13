/*=========================================
  PORTFOLIO JAVASCRIPT
=========================================*/

// ================= Loader =================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);
});

// ================= Mobile Menu =================

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ================= Dark Mode =================

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }else{

        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});

// ================= Scroll Reveal =================

const reveals = document.querySelectorAll("section");

function revealSections(){

    const trigger = window.innerHeight * 0.8;

    reveals.forEach(sec=>{

        const top = sec.getBoundingClientRect().top;

        if(top < trigger){

            sec.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();

// ================= Scroll Progress =================

const progress = document.createElement("div");

progress.id="progress";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const totalHeight =
document.documentElement.scrollHeight -
window.innerHeight;

const progressHeight =
(window.pageYOffset/totalHeight)*100;

progress.style.width = progressHeight+"%";

});

// ================= Active Nav =================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ================= Counter Animation =================

const counters = document.querySelectorAll(".stat h2");

let counted = false;

window.addEventListener("scroll",()=>{

const stats = document.querySelector(".stats");

if(!stats) return;

const top = stats.offsetTop-400;

if(window.scrollY>top && !counted){

counted=true;

counters.forEach(counter=>{

const target=parseInt(counter.innerText);

let value=0;

const speed=target/100;

const update=()=>{

if(value<target){

value+=speed;

counter.innerText=Math.ceil(value)+"+";

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

}

update();

});

}

});

// ================= Floating Effect =================

const cards=document.querySelectorAll(".project-card,.skill-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.transform=
`rotateX(${-(y-rect.height/2)/18}deg)
 rotateY(${(x-rect.width/2)/18}deg)
 translateY(-12px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});

// ================= Smooth Buttons =================

document.querySelectorAll("a[href^='#']").forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))

.scrollIntoView({

behavior:"smooth"

});

});

});

// ================= Custom Cursor =================

const cursor=document.createElement("div");

cursor.classList.add("cursor");

document.body.appendChild(cursor);

window.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button").forEach(item=>{

item.addEventListener("mouseenter",()=>{

cursor.classList.add("cursor-grow");

});

item.addEventListener("mouseleave",()=>{

cursor.classList.remove("cursor-grow");

});

});

// ================= Back To Top =================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.style.cssText=`
position:fixed;
bottom:30px;
right:30px;
width:55px;
height:55px;
border:none;
border-radius:50%;
background:#6d5dfc;
color:#fff;
font-size:24px;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 10px 25px rgba(0,0,0,.3);
`;

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

console.log("🚀 Portfolio Loaded Successfully");