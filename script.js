const header=document.getElementById("header");function handleHeaderScroll(){window.scrollY>30?header.classList.add("scrolled"):header.classList.remove("scrolled")}window.addEventListener("scroll",handleHeaderScroll);handleHeaderScroll();

const menuToggle=document.getElementById("menuToggle"),navMenu=document.getElementById("navMenu");menuToggle.addEventListener("click",()=>{const isOpen=navMenu.classList.toggle("active");menuToggle.setAttribute("aria-expanded",isOpen);document.body.classList.toggle("menu-open",isOpen)});navMenu.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navMenu.classList.remove("active");menuToggle.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open")}));

const revealElements=document.querySelectorAll(".reveal");const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const delay=entry.target.dataset.delay||0;setTimeout(()=>entry.target.classList.add("visible"),Number(delay));revealObserver.unobserve(entry.target)}})},{threshold:.12});revealElements.forEach(element=>revealObserver.observe(element));

const faqItems=document.querySelectorAll(".faq-item");faqItems.forEach(item=>{const question=item.querySelector(".faq-question"),answer=item.querySelector(".faq-answer");question.addEventListener("click",()=>{const isActive=item.classList.contains("active");faqItems.forEach(otherItem=>{otherItem.classList.remove("active");otherItem.querySelector(".faq-answer").style.maxHeight=null});if(!isActive){item.classList.add("active");answer.style.maxHeight=answer.scrollHeight+"px"}})});

document.getElementById("currentYear").textContent=new Date().getFullYear();

const heroVisual=document.querySelector(".hero-visual");window.addEventListener("scroll",()=>{if(!heroVisual||window.innerWidth<900)return;if(window.scrollY<window.innerHeight){heroVisual.style.transform=`translateY(${window.scrollY*.05}px)`}});

document.querySelectorAll("img").forEach(image=>image.addEventListener("error",()=>{image.style.background="linear-gradient(135deg,#24272e,#0e1015)";image.style.objectFit="cover"}));
