const menu=document.querySelector('button'),nav=document.querySelector('nav')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)})
if(window.gsap && window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion:no-preference)',()=>{
   gsap.from('h1 span',{opacity:.15,y:26,stagger:.08,duration:.58,ease:'power3.out'})
   gsap.from('.portrait,.skyline',{opacity:0,y:20,duration:.72,ease:'power2.out'})
   gsap.from('.role,.position,.actions',{opacity:0,y:10,duration:.4,stagger:.06,delay:.2})
   gsap.utils.toArray('article,.story,.history li,#teaching,#honours,#languages dl div').forEach(el=>gsap.from(el,{opacity:.25,y:16,duration:.5,scrollTrigger:{trigger:el,start:'top 98%',once:true}}))
   gsap.fromTo('.film img',{scale:1.18,xPercent:-3},{scale:1,xPercent:0,ease:'none',scrollTrigger:{trigger:'.film',start:'top bottom',end:'bottom bottom',scrub:.6}})
 })
}
const links=[...nav.querySelectorAll('a[href^="#"]')]
function currentSection(){
 const active=links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<=innerHeight*.32).pop()
 links.forEach(link=>link===active&&(link.hash!=="#teaching"||document.querySelector("#honours").getBoundingClientRect().top>innerHeight*.32)?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
}
currentSection()
addEventListener('scroll',currentSection,{passive:true})
const composition=document.querySelector('#ending .composition')
if(composition && 'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return
   composition.classList.add('play')
   reveal.disconnect()
 })
 reveal.observe(composition)
}
