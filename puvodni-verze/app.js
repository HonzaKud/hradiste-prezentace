"use strict";
const slides=window.SLIDES,$=id=>document.getElementById(id);
let current=0,shown=-1,generation=0,timer=null,playing=false;
const cache=new Map(),status=$("loading-status");
const compactScreen=window.matchMedia("(max-width:700px) and (orientation:portrait), (orientation:landscape) and (max-height:600px) and (max-width:1100px)");
const portraitScreen=window.matchMedia("(max-width:700px) and (orientation:portrait)");
function updateSettings(){ $("settings").open=!compactScreen.matches; }
updateSettings();compactScreen.addEventListener("change",updateSettings);
function loadPhoto(photo){
 if(!cache.has(photo.src)){
  const promise=new Promise((resolve,reject)=>{
   const img=new Image();img.alt=photo.alt;
   img.onload=async()=>{try{if(img.decode)await img.decode();resolve(img)}catch(e){reject(e)}};
   img.onerror=()=>reject(new Error("Obrázek nelze načíst"));img.src=photo.src;
  });
  cache.set(photo.src,promise);promise.catch(()=>{if(cache.get(photo.src)===promise)cache.delete(photo.src)});
 }
 return cache.get(photo.src);
}
function clearTimer(){clearTimeout(timer);timer=null}
function schedule(){clearTimer();if(!playing)return;if(current===slides.length-1){pause();return}timer=setTimeout(()=>{timer=null;current++;render()},Number($("interval").value))}
async function render(scrollToStart=false){
 clearTimer();const request=++generation,target=current,s=slides[target];status.textContent="Načítání…";$("slide").setAttribute("aria-busy","true");
 try{
  const images=await Promise.all(s.images.map(loadPhoto));if(request!==generation)return;
  // Text and decoded images commit together in one synchronous task.
  const figures=images.map((img,i)=>{const f=document.createElement("figure");img.alt=s.images[i].alt;f.append(img);return f});
  $("photos").replaceChildren(...figures);$("title").textContent=s.title;$("text").textContent=s.text;$("date").textContent=s.date;$("number").textContent=String(target+1).padStart(2,"0")+" / "+slides.length;
  $("nav-number").textContent=String(target+1)+" / "+slides.length;
  if(scrollToStart&&portraitScreen.matches)window.scrollTo({top:0,behavior:"instant"});
  $("prev").disabled=target===0;$("next").disabled=target===slides.length-1;location.hash=s.id;shown=target;status.textContent="";$("slide").setAttribute("aria-busy","false");
  const keep=new Set([...s.images,...(slides[target+1]?.images||[])].map(p=>p.src));for(const key of cache.keys())if(!keep.has(key))cache.delete(key);
  if(slides[target+1])slides[target+1].images.forEach(photo=>{loadPhoto(photo).catch(()=>{})});schedule();
 }catch(e){if(request!==generation)return;pause();if(shown>=0)current=shown;status.textContent="Fotku nelze načíst. Zkus přepnout znovu.";$("slide").setAttribute("aria-busy","false")}
}
function pause(){playing=false;clearTimer();$("play").textContent="Spustit automaticky";$("play").setAttribute("aria-pressed","false")}
function start(){playing=true;$("play").textContent="Pozastavit";$("play").setAttribute("aria-pressed","true");if(current===slides.length-1)current=0;render()}
function move(delta){pause();current=Math.max(0,Math.min(slides.length-1,current+delta));render(true)}
$("prev").onclick=()=>move(-1);$("next").onclick=()=>move(1);$("play").onclick=()=>playing?pause():start();$("interval").onchange=()=>{if(playing&&shown===current)schedule()};
$("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.body.requestFullscreen()}catch(e){alert("Použij klávesu F11 pro celou obrazovku.")}};
document.addEventListener("keydown",e=>{if(["SELECT","INPUT","TEXTAREA"].includes(e.target.tagName))return;if(e.key==="ArrowRight"){e.preventDefault();move(1)}if(e.key==="ArrowLeft"){e.preventDefault();move(-1)}if(e.code==="Space"&&!["BUTTON","SUMMARY"].includes(e.target.tagName)){e.preventDefault();playing?pause():start()}if(e.key==="Home"||e.key==="End"){pause();current=e.key==="Home"?0:slides.length-1;render(true)}});
const found=slides.findIndex(s=>"#"+s.id===location.hash);if(found>=0)current=found;render();
