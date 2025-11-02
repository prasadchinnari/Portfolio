// scripts.js - small interactions and typing effect
const typedPhrases = ["Full Stack Projects", "AI Experiments", "Responsive UI", "Clean Code"];
let idx = 0, char = 0, forward = true;
const typedEl = document.getElementById('typed');

function typeLoop(){
  const text = typedPhrases[idx];
  if(forward){
    char++;
    if(char > text.length){ forward=false; setTimeout(typeLoop,800); return; }
  } else {
    char--;
    if(char < 0){ forward=true; idx=(idx+1)%typedPhrases.length; setTimeout(typeLoop,300); return; }
  }
  typedEl.textContent = text.slice(0,char);
  setTimeout(typeLoop, 80);
}
document.addEventListener('DOMContentLoaded', ()=>{
  typeLoop();
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
    });
  });
});

function openDemo(url){
  // Attempt to open demo; if it 404s user can replace with actual URL
  window.open(url, '_blank');
}

function submitForm(e){
  e.preventDefault();
  alert('Thanks — message sent! (This is a demo contact form.)');
}
