
/* ===== EDIT HERE =====
   Use "mux" for a public Mux playback ID, "stream" for a Cloudflare Stream URL, or "mp4" for a direct HTTPS file.
   Use "poster" for a dedicated cover image. Existing Drive entries use their public file IDs. */
var fontsLink=document.getElementById("brand-fonts");if(fontsLink)fontsLink.media="all";
var EMAIL="erev@eliawais.website";
var PHOTO=""; /* your photo: a file name next to index.html (for example "eli.jpg"). Empty shows the EA monogram. */
var LONG=[
 {drive:"1PIg_GuGOqCUq0bYlao7j7nxEgbckIc-E",title:"Is Paraguay South America’s most stable country?",meta:"YouTube documentary"},
 {drive:"1nUHcNYYFRb3zmSbRjiqarTCT1cxvqAF6",title:"The hidden truth behind America’s debt",meta:"YouTube documentary"},
 {drive:"1BSn0bQ7uiPO7ZD3a-bob-f-o1OzkcU95",title:"Elon Musk reveals cheap energy",meta:"Motion-led explainer"},
 {drive:"1WSzQoUv6mvDVZsx67VWR8d7HP32IQBIo",title:"I tried faceless YouTube automation for 200 days",meta:"Creator story"},
 {drive:"1YQv46Q1pbmbOttQJUmOBKb6CUPygDaqQ",title:"How I closed $500K",meta:"Founder talking head"},
 {drive:"1S0JjaZdcoPjq6uKzbSTrpzxM9yUuQEkj",title:"Drive a beater",meta:"Talking head with b-roll"},
 {drive:"1sYhExG8cbe87hgSxq37JuqyosrX0sLBy",title:"I tried YouTube Shorts for 7 days",meta:"YouTube explainer"},
 {drive:"10Lxb5dIl4z9j__aYsqXy8LPabG4A7DV1",title:"How I booked 200+ meetings",meta:"Founder talking head"},
 {featured:true,drive:"1Nnm8yAXGh4CdIyi7SMr_Sj8rLthBZagI",title:"Sales video with kinetic type",meta:"VSL edit"}
];
var SHORTS=[
 {drive:"1KjnY9j_EumXioYtbPKacZNPOv6POxuzn",title:"Overhead cooking setup",meta:"Creator short"},
 {featured:true,drive:"1G0CUU5F0P4kmpukw2XN0a9ekUhfpKrc-",title:"Peptide science explainer",meta:"Health creator"},
 {drive:"1wCqxWru-qGhPJtAzj3kfvSKRJxEygz_-",title:"Podcast clip",meta:"Podcast to shorts"},
 {drive:"18Mlpw94BccSgzl1wjf--dqgLo7qvtvSv",title:"AI UGC short",meta:"AI presenter"},
 {drive:"1VWYBTm7zCLDg4wjnJbyVBFN9gOHBSpGz",title:"Lifestyle short",meta:"AI presenter"},
 {drive:"1KwzdrzX32pR_mEDCv2U4QlQXkZ23YMn7",title:"Direct-to-camera short",meta:"AI presenter"}
];
var ADS=[
 {drive:"1AGpuyAcouS8hw3Qhf7THpbjDVg6sElL1",title:"Collagen ad",meta:"Supplement brand"},
 {drive:"1188xqlBUj-HovMgOGtLMrD0Q1ndnVgHh",title:"Lip care ad",meta:"Skincare"},
 {featured:true,drive:"1WCcjq7TJWrUedOsi5fUmCKL0zEyrmAxL",title:"Beauty UGC ad",meta:"Product demo"},
 {drive:"15xpQXSQQi5W7imM51Dz1TvY_IYmz6egT",title:"In-car UGC ad",meta:"Testimonial style"},
 {drive:"1eqdpCS5UMjnn60IhdCV2W3BsmAfAk67E",title:"Usecaller app ad",meta:"App install"},
 {drive:"1s4yzCDyJ3gLagSjLKnNnsamEmOhnJQOv",title:"SFX Funded ad",meta:"Talking head"},
 {drive:"1g61nvpSbWqjXMVwLVIB23uvewGhd-JCi",title:"SFX Funded sale",meta:"Motion promo"},
 {drive:"1R_ewvI3P_ehhkJk3wYFlZ8pi8esLmyyq",title:"Lip care, second cut",meta:"Skincare"},
 {drive:"1RZH9jSMXmYV2erSGHb424FttWYZYvkcO",title:"Brick UGC, part 1",meta:"UGC series"},
 {drive:"1EVvSaPq5WEWz7saBxMH0tPScLhmAwVWl",title:"Brick UGC, part 2",meta:"UGC series"},
 {drive:"1fOmBWC2I1Y2zpBYfP_J6GspYF9N0Zot-",title:"Brick UGC, part 3",meta:"UGC series"},
 {drive:"1u1tBN9eRejhMSpE_s5EO0L2pzky_sLK0",title:"Brick UGC, part 4",meta:"UGC series"}
];
/* Testimonials: real client reviews only. Each entry takes name, role, quote, rating (0 to 5, partial stars supported) and photo (optional image).
   While this list is empty, the section and its menu link stay hidden. Example:
   {name:"Client name",role:"Founder, Brand",quote:"What they said about working with you.",rating:"5.0",photo:""} */
var TESTIMONIALS=[];

var $=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(hover: hover) and (pointer: fine)").matches;

function streamBase(v){
 if(!v.stream)return "";
 try{
  var url=new URL(v.stream);
  if(url.protocol==="https:"&&/^customer-[a-z0-9]+\.cloudflarestream\.com$/i.test(url.hostname)&&/^\/[a-f0-9]{32}\/?$/i.test(url.pathname))return url.origin+url.pathname.replace(/\/$/,"")
 }catch(e){}
 return ""}
function muxPlayback(v){return typeof v.mux==="string"&&/^[A-Za-z0-9_-]{8,100}$/.test(v.mux)?v.mux:""}
var warmOrigins=new Set();
function preconnect(origin){
 if(!origin||warmOrigins.has(origin))return;
 var hint=document.createElement("link");hint.rel="preconnect";hint.href=origin;document.head.appendChild(hint);warmOrigins.add(origin)
}
function thumb(b,v){
 var stream=streamBase(v),mux=muxPlayback(v);
 var cover=v.poster||(mux?"https://image.mux.com/"+mux+"/thumbnail.webp?width=720":stream?stream+"/thumbnails/thumbnail.jpg?width=720":"");
 if(cover){
  var image=new Image(),frame=b.querySelector(".frame");
  image.onload=function(){if(b.classList.contains("lift"))return;frame.style.backgroundImage='url("'+cover+'")';frame.classList.add("has-thumb")};
  image.src=cover;return}
 if(v.drive){
  /* Google sometimes refuses a cover request; try other sizes and hosts before giving up */
  var f0=b.querySelector(".frame"),w0=b.classList.contains("short")||innerWidth<640?480:800,id0=v.drive,tries=[
   "/covers/"+id0+"/"+w0,
   "https://drive.google.com/thumbnail?id="+id0+"&sz=w"+w0,"https://lh3.googleusercontent.com/d/"+id0+"=w"+w0,
   "https://drive.google.com/thumbnail?id="+id0+"&sz=w480","https://lh3.googleusercontent.com/d/"+id0+"=w480"],n0=0;
  (function next(){if(n0>=tries.length)return;var u0=tries[n0++],i0=new Image();
   i0.onload=function(){if(b.classList.contains("lift"))return;f0.style.backgroundImage='url("'+u0+'")';f0.classList.add("has-thumb")};
   i0.onerror=next;i0.fetchPriority="low";i0.decoding="async";i0.src=u0})();
  return}
 if(!v.vimeo||!window.fetch)return;
 fetch("https://vimeo.com/api/oembed.json?width=960&url="+encodeURIComponent("https://vimeo.com/"+v.vimeo)).then(function(r){return r.json()}).then(function(d){
  var u=d&&d.thumbnail_url;if(!u||b.classList.contains("lift"))return;var f=b.querySelector(".frame");
  var im=new Image();im.onload=function(){if(b.classList.contains("lift"))return;f.style.backgroundImage='url("'+u+'")';f.classList.add("has-thumb")};im.src=u}).catch(function(){})}
var FS_IN='<svg class="i-in" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
FS_OUT='<svg class="i-out" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
var XS=null;
function fsOn(fr){return fr.classList.contains("xp")}
function xpLock(on){document.documentElement.classList.toggle("lb-lock",on)}
function xpOpen(fr,b){
 var r0=fr.getBoundingClientRect(),ox=document.createElement("div"),xb=document.createElement("button");
 ox.className="xbk";xb.type="button";xb.className="lb-b lb-x xx";xb.setAttribute("aria-label","Close");
 xb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 document.body.appendChild(ox);document.body.appendChild(xb);
 b.style.height=b.offsetHeight+"px";b.classList.add("xpc");fr.classList.add("xp","fs");xpLock(true);
 var r1=fr.getBoundingClientRect();
 requestAnimationFrame(function(){ox.classList.add("open");xb.classList.add("open")});
 if(!reduced&&fr.animate)fr.animate([{transformOrigin:"0 0",transform:"translate("+(r0.left-r1.left)+"px,"+(r0.top-r1.top)+"px) scale("+(r0.width/r1.width)+","+(r0.height/r1.height)+")"},{transformOrigin:"0 0",transform:"none"}],{duration:420,easing:"cubic-bezier(.22,.8,.2,1)"});
 ox.addEventListener("click",function(){xpClose()});xb.addEventListener("click",function(){xpClose()});
 XS={fr:fr,b:b,ox:ox,xb:xb}}
function xpClose(){
 if(!XS)return;var s=XS;XS=null;var fr=s.fr,b=s.b,r1=fr.getBoundingClientRect();
 s.ox.classList.remove("open");s.xb.classList.remove("open");
 fr.classList.remove("xp","fs");b.classList.remove("xpc");
 var r0=fr.getBoundingClientRect();
 if(!reduced&&fr.animate)fr.animate([{transformOrigin:"0 0",transform:"translate("+(r1.left-r0.left)+"px,"+(r1.top-r0.top)+"px) scale("+(r1.width/r0.width)+","+(r1.height/r0.height)+")"},{transformOrigin:"0 0",transform:"none"}],{duration:380,easing:"cubic-bezier(.22,.8,.2,1)"});
 setTimeout(function(){b.style.height="";if(s.ox.parentNode)s.ox.parentNode.removeChild(s.ox);if(s.xb.parentNode)s.xb.parentNode.removeChild(s.xb);xpLock(false)},reduced?0:400);
 var f=fr.querySelector(".fsb");if(f)f.focus({preventScroll:true})}
function fsToggle(fr,b){fsOn(fr)?xpClose():xpOpen(fr,b)}
function fsButton(fr,b){
 var s=document.createElement("span");s.className="fsb";s.setAttribute("role","button");s.tabIndex=0;s.setAttribute("aria-label","Expand video");s.title="Expand";s.innerHTML=FS_IN+FS_OUT;
 s.addEventListener("click",function(e){e.stopPropagation();fsToggle(fr,b)});
 s.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();fsToggle(fr,b)}});
 fr.appendChild(s)}
addEventListener("keydown",function(e){if(e.key==="Escape"&&XS)xpClose()});
var stopCurrent=null,coverJobs=new WeakMap();
var coverObserver=window.IntersectionObserver?new IntersectionObserver(function(entries){
 entries.forEach(function(entry){if(!entry.isIntersecting)return;coverObserver.unobserve(entry.target);coverJobs.get(entry.target)();coverJobs.delete(entry.target)})
},{rootMargin:"240px"}):null;
function card(v,cls){
 var b=document.createElement("article"),stream=streamBase(v),mux=muxPlayback(v),has=!!(mux||stream||v.mp4||v.vimeo||v.id||v.drive);
 b.className="vid "+cls;b.dataset.cur=has?"Play":"Soon";
 b.innerHTML='<div class="frame"><span class="play"></span>'+(has?'':'<small>Video link to be added</small>')+'</div><div class="cap"></div>';
 var cap=b.querySelector(".cap");cap.textContent=v.title;
 if(v.meta){var tag=document.createElement("span");tag.textContent=v.meta;cap.appendChild(tag)}
 var fr=b.querySelector(".frame"),trigger=document.createElement("button");
 if(has){
  var playerOrigin=mux?"https://player.mux.com":stream?new URL(stream).origin:v.mp4?"":v.drive?"https://drive.google.com":v.vimeo?"https://player.vimeo.com":"https://www.youtube.com";
  ["pointerenter","focus","touchstart"].forEach(function(event){trigger.addEventListener(event,function(){preconnect(playerOrigin)},{once:true,passive:true})});
  trigger.className="vid-trigger";trigger.type="button";trigger.setAttribute("aria-label","Play "+v.title);fr.appendChild(trigger);
  trigger.onclick=function(){
   if(stopCurrent)stopCurrent();
   b.classList.add("lift");b.removeAttribute("data-cur");
   var placeholder=Array.from(fr.childNodes),oldBackground=fr.style.backgroundImage,hadCover=fr.classList.contains("has-thumb");
   var player=document.createElement(v.mp4&&!stream&&!mux?"video":"iframe");
   if(player.tagName==="VIDEO"){
    player.controls=true;player.playsInline=true;player.preload="metadata";player.autoplay=true;
    player.src=v.mp4;player.setAttribute("aria-label",v.title);
   }else{
    player.src=mux?"https://player.mux.com/"+mux+"?autoplay=1":stream?stream+"/iframe?autoplay=true":v.drive?"https://drive.google.com/file/d/"+v.drive+"/preview":v.vimeo?"https://player.vimeo.com/video/"+v.vimeo+"?autoplay=1&title=0&byline=0&portrait=0&dnt=1":"https://www.youtube.com/embed/"+v.id+"?rel=0&modestbranding=1&playsinline=1&autoplay=1";
    player.title=v.title;player.allow="autoplay; fullscreen; picture-in-picture; encrypted-media";
    player.referrerPolicy="strict-origin-when-cross-origin";player.allowFullscreen=true;
   }
   fr.classList.remove("has-thumb");fr.style.backgroundImage="none";fr.replaceChildren(player);
   fr.classList.add("fsable");fsButton(fr,b);
   if(player.tagName==="IFRAME"){fr.querySelector(".fsb").focus({preventScroll:true})}
   var fallback;
   if(v.drive){
    fallback=document.createElement("a");fallback.className="video-source";
    fallback.href="https://drive.google.com/file/d/"+v.drive+"/view";
    fallback.target="_blank";fallback.rel="noopener noreferrer";fallback.textContent="Open in Drive";
    fallback.setAttribute("aria-label","Open "+v.title+" in Drive");b.appendChild(fallback);
   }
   stopCurrent=function(){
    if(fallback)fallback.remove();
    if(XS&&XS.b===b)xpClose();
    if(player.tagName==="VIDEO")player.pause();
    fr.replaceChildren.apply(fr,placeholder);fr.classList.remove("fsable");fr.style.backgroundImage=oldBackground;
    fr.classList.toggle("has-thumb",hadCover);b.classList.remove("lift");b.dataset.cur="Play";stopCurrent=null
   }
  }
 }
 if(coverObserver){coverJobs.set(b,function(){if(!b.classList.contains("lift"))thumb(b,v)});coverObserver.observe(b)}
 else thumb(b,v);
 return b}
[[LONG,"long","long"],[SHORTS,"short","short"],[ADS,"ads","short"]].forEach(function(group){
 group[0].forEach(function(v){
  $("#g-"+group[1]).appendChild(card(v,group[2]));
  if(v.featured)$("#g-featured").appendChild(card(v,group[2]));
 });
});
if(window.IntersectionObserver){
 var featuredObserver=new IntersectionObserver(function(entries){
  if(!entries.some(function(entry){return entry.isIntersecting}))return;
  featuredObserver.disconnect();preconnect("https://drive.google.com");
 },{rootMargin:"400px"});
 featuredObserver.observe($("#work"));
}
if(PHOTO){$("#pic").innerHTML='<img src="'+PHOTO+'" alt="Eli Awais">'}

/* results: numbers count up once when they scroll into view */
(function(){
 var els=[].slice.call(document.querySelectorAll(".stat b[data-n]"));
 function show(el,v){var d=+el.dataset.d;el.innerHTML=v.toFixed(d)+"<i>"+el.dataset.s+"</i>"}
 if(reduced||!window.IntersectionObserver)return;
 els.forEach(function(el){show(el,0)});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
  var el=e.target,n=+el.dataset.n,t0=null;(function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1),k=1-Math.pow(1-p,3);show(el,n*k);if(p<1)requestAnimationFrame(step)})(performance.now())})},{threshold:.6});
 els.forEach(function(el){io.observe(el)})
})();

var workTabs=Array.from($$(".tabs button"));
function activateWorkTab(tab){
 if(tab.getAttribute("aria-selected")!=="true"&&stopCurrent)stopCurrent();
 workTabs.forEach(function(item){
  var chosen=item===tab;
  item.setAttribute("aria-selected",chosen);item.tabIndex=chosen?0:-1;
  $("#g-"+item.dataset.t).hidden=!chosen;
 });
 placeTab(tab);
}
workTabs.forEach(function(tab,index){
 tab.addEventListener("click",function(){activateWorkTab(tab)});
 tab.addEventListener("keydown",function(e){
  var next={ArrowLeft:(index+workTabs.length-1)%workTabs.length,ArrowRight:(index+1)%workTabs.length,Home:0,End:workTabs.length-1}[e.key];
  if(typeof next!=="number")return;
  e.preventDefault();activateWorkTab(workTabs[next]);workTabs[next].focus();
 });
});


var bg=$(".burger"),mn=$("#menu");
bg.onclick=function(){var o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
document.addEventListener("click",function(e){if(mn.classList.contains("open")&&!e.target.closest(".nav")){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}});

$$('a[href^="#"]').forEach(function(a){a.addEventListener("click",function(){
 mn.classList.remove("open");bg.setAttribute("aria-expanded","false")})});

/* scroll progress */
function prog(){var h=document.documentElement.scrollHeight-innerHeight;$("#bar").style.transform="scaleX("+(h>0?scrollY/h:0)+")"}
addEventListener("scroll",prog,{passive:true});prog();

/* hero timecode, in step with the playhead */
function pad(n){return(n<10?"0":"")+n}
function tcs(s){return"00:"+pad(Math.floor(s/60))+":"+pad(Math.floor(s)%60)+":"+pad(Math.floor((s%1)*24))}
var END=5.5;
if(reduced)$("#tc").textContent=tcs(END);
else{var t0=null;(function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/2600,1),e=1-Math.pow(1-p,3);$("#tc").textContent=tcs(END*e);if(p<1)requestAnimationFrame(step)})(performance.now())}

/* custom cursor and magnetic buttons (mouse devices only) */
if(fine&&!reduced){
 var root=document.documentElement,cd=$("#cd"),cr=$("#cr"),crI=cr.firstChild.nextSibling||cr.querySelector("i"),mx=-100,my=-100,rx=-100,ry=-100;
 var raf=0;
 var own=new Set(Array.prototype.slice.call(document.body.children).concat(Array.prototype.slice.call(root.children)));
 root.classList.add("cc");
 addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;root.classList.remove("out");if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
 document.addEventListener("mouseleave",function(){root.classList.add("out")});
 document.addEventListener("mouseover",function(e){
  var t=e.target;
  var top=t,fx=false;while(top&&top.parentElement&&top.parentElement!==document.body&&top.parentElement!==root)top=top.parentElement;
  if(top&&top!==document.body&&top!==root)fx=!own.has(top);
  root.classList.toggle("ext",fx||!!t.closest(".vid.lift"));
  root.classList.toggle("txt",!!t.closest("input,textarea")||t.tagName==="IFRAME");
  var lab=t.closest("[data-cur]");
  root.classList.toggle("lbl",!!lab);crI.textContent=lab?lab.dataset.cur:"";
  root.classList.toggle("hov",!!t.closest("a,button,summary,select,label,.plan,.dd-list li")&&!lab)});
 addEventListener("mousedown",function(){root.classList.add("dn")});
 addEventListener("mouseup",function(){root.classList.remove("dn")});
 function loop(){
  rx+=(mx-rx)*.18;ry+=(my-ry)*.18;
  cd.style.transform="translate3d("+mx+"px,"+my+"px,0)";cr.style.transform="translate3d("+rx+"px,"+ry+"px,0)";
  raf=Math.abs(mx-rx)+Math.abs(my-ry)>.25?requestAnimationFrame(loop):0;
 }
 if(!reduced)$$(".btn").forEach(function(b){
  b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.22)+"px,"+((e.clientY-r.top-r.height/2)*.3)+"px)"});
  b.addEventListener("mouseleave",function(){b.style.transform=""})})
}

/* theme toggle (dark / light), remembered between visits */
var rt=document.documentElement;
function setTheme(t,save){rt.setAttribute("data-theme",t);$("#tg").setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");if(save){try{localStorage.setItem("theme",t)}catch(e){}}}
setTheme(rt.getAttribute("data-theme")||"dark");
$("#tg").onclick=function(){
 var next=rt.getAttribute("data-theme")==="dark"?"light":"dark",r=$("#tg").getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(reduced){setTheme(next,true);return}
 if(document.startViewTransition){
  var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(function(){setTheme(next,true)}).ready.then(function(){
   rt.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+rad+"px at "+x+"px "+y+"px)"]},{duration:700,easing:"cubic-bezier(.4,0,.2,1)",pseudoElement:"::view-transition-new(root)"})}).catch(function(){})
 }else{rt.classList.add("tt");setTheme(next,true);setTimeout(function(){rt.classList.remove("tt")},650)}
};

/* work tabs: sliding indicator */
var tind=$(".tind"),tabsPlaced=false;
function placeTab(b,inst){
 if(!b)return;
 var jump=inst||!tabsPlaced;if(jump)tind.style.transition="none";
 tind.style.width=b.offsetWidth+"px";tind.style.height=b.offsetHeight+"px";tind.style.top=b.offsetTop+"px";tind.style.transform="translateX("+b.offsetLeft+"px)";
 if(jump){tind.getBoundingClientRect();tind.style.transition="";tabsPlaced=true}}
function curTab(){return $('.tabs button[aria-selected="true"]')}

placeTab(curTab());
addEventListener("resize",function(){placeTab(curTab(),true)});
addEventListener("load",function(){placeTab(curTab(),true)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){placeTab(curTab(),true)});

/* nav: sliding indicator that glides to the active link */
var ind=$(".ind"),spyLock=false,curAct=null,indPlaced=false;
function placeInd(a){
 if(!a||innerWidth<=860){ind.style.opacity=0;return}
 if(!indPlaced)ind.style.transition="none";
 ind.style.width=a.offsetWidth+"px";ind.style.height=a.offsetHeight+"px";ind.style.top=a.offsetTop+"px";ind.style.transform="translateX("+a.offsetLeft+"px)";ind.style.opacity=1;
 if(!indPlaced){ind.getBoundingClientRect();ind.style.transition="";indPlaced=true}}
function setActive(a){$$("nav ul a.act").forEach(function(x){x.classList.remove("act")});curAct=a||null;if(a)a.classList.add("act");placeInd(a)}
addEventListener("resize",function(){placeInd(curAct)});
addEventListener("load",function(){placeInd(curAct)});
addEventListener("scroll",function(){if(!spyLock&&scrollY<120&&curAct)setActive(null)},{passive:true});
$$('nav ul a[href^="#"]').forEach(function(a){a.addEventListener("click",function(){spyLock=true;setActive(a);clearTimeout(window._sl);window._sl=setTimeout(function(){spyLock=false},1600)})});

/* nav: stronger frost after scrolling, and the current section is highlighted */
addEventListener("scroll",function(){$(".nav").classList.toggle("scrolled",scrollY>12)},{passive:true});
var spy={};$$('nav ul a[href^="#"]').forEach(function(a){spy[a.getAttribute("href")]=a});
var spyIO=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
 if(spyLock)return;setActive(spy["#"+e.target.id])})},{rootMargin:"-45% 0px -50% 0px"});
$$("section[id]").forEach(function(s){spyIO.observe(s)});

/* floating WhatsApp button: flies into the footer, next to the social icons, at the very bottom of the page */
var wf=$("#wf"),dock=$("#dock"),docked=false;
setTimeout(function(){wf.classList.add("show")},700);
function wfMove(on){
 if(docked===on)return;docked=on;
 var a=wf.getBoundingClientRect();
 (on?dock:document.body).appendChild(wf);
 wf.classList.toggle("docked",on);
 var b=wf.getBoundingClientRect();
 if(reduced)return;
 wf.style.transition="none";wf.style.transform="translate("+(a.left-b.left)+"px,"+(a.top-b.top)+"px)";
 wf.getBoundingClientRect();
 wf.style.transition="transform .75s cubic-bezier(.22,.8,.2,1)";wf.style.transform="translate(0px,0px)";
 setTimeout(function(){wf.style.transition="";wf.style.transform=""},800)}
var wfMob=matchMedia("(max-width:560px)");
function wfCheck(){if(wfMob.matches){if(docked)wfMove(false);return}var r=dock.getBoundingClientRect();wfMove(docked?!(r.top<20||r.bottom>innerHeight+10):(r.top>=70&&r.bottom<=innerHeight-40))}
addEventListener("scroll",wfCheck,{passive:true});addEventListener("resize",wfCheck);wfCheck();

/* liquid glass: builds a refraction map that matches the nav's exact size, so the edges bend what is behind them.
   Works in Chrome, Edge and Brave. Safari and Firefox keep the clear glass look without the bending. */
if(!!window.chrome&&/Chrome\//.test(navigator.userAgent)){
 var lensBusy=false;
 var buildLens=function(){
  lensBusy=false;
  var n=$(".nav"),w=Math.round(n.offsetWidth),h=Math.round(n.offsetHeight);if(w<20||h<20)return;
  var c=document.createElement("canvas");c.width=w;c.height=h;
  var g=c.getContext("2d"),im=g.createImageData(w,h),d=im.data,r=h/2,bz=Math.min(20,r*.75),i,j,k=0;
  for(j=0;j<h;j++)for(i=0;i<w;i++){
   var px=i+.5,py=j+.5,cx=Math.min(Math.max(px,r),w-r),dx=px-cx,dy=py-r,dist=Math.sqrt(dx*dx+dy*dy)||.001,depth=r-dist,m=0;
   if(depth>=0&&depth<bz){var t=1-depth/bz;m=t*t*(3-2*t)}
   d[k]=Math.round(127.5-(dx/dist)*m*127.5);d[k+1]=Math.round(127.5-(dy/dist)*m*127.5);d[k+2]=128;d[k+3]=255;k+=4}
  g.putImageData(im,0,0);
  var f=document.getElementById("lg"),fi=document.getElementById("lgmap");
  f.setAttribute("width",w);f.setAttribute("height",h);fi.setAttribute("width",w);fi.setAttribute("height",h);
  fi.setAttribute("href",c.toDataURL());
  document.documentElement.classList.add("lens")};
 buildLens();
 if(window.ResizeObserver)new ResizeObserver(function(){if(!lensBusy){lensBusy=true;requestAnimationFrame(buildLens)}}).observe($(".nav"));
}

/* liquid glass on buttons, cards and the floating WhatsApp button */
$$(".hero .btn.ghost,.plan:not(.plain) .btn,.tl,.facts,.stat,.plan:not(.plain),.tabs,.vf").forEach(function(el){el.classList.add("lg")});
if(fine&&!!window.chrome&&/Chrome\//.test(navigator.userAgent)){
 var NS="http://www.w3.org/2000/svg",lgSvg=document.createElementNS(NS,"svg"),lgN=0;
 lgSvg.setAttribute("width","0");lgSvg.setAttribute("height","0");lgSvg.setAttribute("aria-hidden","true");lgSvg.style.position="absolute";
 var lgDefs=document.createElementNS(NS,"defs");lgSvg.appendChild(lgDefs);document.body.appendChild(lgSvg);
 var mk=function(tag,attrs,parent){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e};
 var setLens=function(el){
  var w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight);if(w<24||h<24)return;
  var isBtn=el.classList.contains("btn")||el.classList.contains("tabs")||el.classList.contains("vf"),r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2),bz=Math.min(r*.85,isBtn?14:22),S=isBtn?9:14;
  var c=document.createElement("canvas");c.width=w;c.height=h;
  var g=c.getContext("2d"),im=g.createImageData(w,h),d=im.data,hx=w/2,hy=h/2,i,j,k=0;
  for(j=0;j<h;j++)for(i=0;i<w;i++){
   var ux=i+.5-hx,uy=j+.5-hy,qx=Math.abs(ux)-(hx-r),qy=Math.abs(uy)-(hy-r),ox=Math.max(qx,0),oy=Math.max(qy,0),out=Math.sqrt(ox*ox+oy*oy),depth=r-(out+Math.min(Math.max(qx,qy),0)),nx=0,ny=0,m=0;
   if(depth>=0&&depth<bz){var t=1-depth/bz;m=t*t*(3-2*t);
    if(out>0){nx=ox/out*(ux<0?-1:1);ny=oy/out*(uy<0?-1:1)}else if(qx>qy){nx=ux<0?-1:1}else{ny=uy<0?-1:1}}
   d[k]=Math.round(127.5-nx*m*127.5);d[k+1]=Math.round(127.5-ny*m*127.5);d[k+2]=128;d[k+3]=255;k+=4}
  g.putImageData(im,0,0);
  var id=el._lg||(el._lg="lgx"+(++lgN)),old=document.getElementById(id);if(old)old.remove();
  var f=mk("filter",{id:id,filterUnits:"userSpaceOnUse",x:0,y:0,width:w,height:h,"color-interpolation-filters":"sRGB"},lgDefs);
  mk("feImage",{x:0,y:0,width:w,height:h,preserveAspectRatio:"none",href:c.toDataURL(),result:"m"},f);
  mk("feDisplacementMap",{"in":"SourceGraphic",in2:"m",scale:S*2,xChannelSelector:"R",yChannelSelector:"G"},f);
  var v="url(#"+id+") blur(1px) saturate(1.7) brightness(1.12)";el.style.webkitBackdropFilter=v;el.style.backdropFilter=v};
 var ro=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){var el=e.target;if(el._q)return;el._q=1;requestAnimationFrame(function(){el._q=0;setLens(el)})})}):null;
 $$(".lg").forEach(function(el){setLens(el);if(ro)ro.observe(el)});
}

/* WhatsApp: put the number here, digits only with country code and no plus or zeros, for example 923001234567.
   While it is empty, the button opens WhatsApp and lets the visitor pick a contact. */
var WA_NUMBER=""; /* digits only with country code, e.g. 923001234567. Empty hides the WhatsApp button. */
var WA_TEXT="Hi Eli, I found your portfolio and I’d like to talk about a video project.";
var INSTAGRAM=""; /* paste your Instagram profile link here, e.g. https://www.instagram.com/elimediaco */
/* Social links: replace each "#" with the real profile link */
var ICONS={
 instagram:"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
 facebook:"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
 linkedin:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
 tiktok:"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
 youtube:"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
 x:"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
 whatsapp:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
};
var SOCIALS=[{n:"Instagram",k:"instagram",u:INSTAGRAM,c:"#E4405F"},{n:"LinkedIn",k:"linkedin",u:"https://www.linkedin.com/in/eli-awais/",c:"#0A66C2"}].filter(function(s){return s.u});
if(!WA_NUMBER){var wfx=$("#wf");if(wfx)wfx.style.display="none"}
$$("[data-i]").forEach(function(el){el.innerHTML='<path d="'+ICONS[el.dataset.i]+'"/>'});
$$("[data-wa]").forEach(function(a){a.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(WA_TEXT)});
$$("[data-soc]").forEach(function(box){SOCIALS.forEach(function(s){
 var a=document.createElement("a");a.className="sb";a.href=s.u;a.title=s.n;a.setAttribute("aria-label",s.n);a.style.setProperty("--b",s.c);
 if(s.u==="#")a.addEventListener("click",function(e){e.preventDefault()});else{a.target="_blank";a.rel="noopener"}
 a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[s.k]+'"/></svg>';box.appendChild(a)})});

/* testimonials: keeps moving right-to-left on its own; pauses while hovered or held; drag or swipe it back and forth and it carries on from there */
(function(){
 if(!TESTIMONIALS.length){var ts=$("#testimonials"),tl=$('nav a[href="#testimonials"]');if(ts)ts.remove();if(tl)tl.parentNode.remove();return}
 var star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1z"/></svg>',track=$("#ttrack");
 function card(t,hidden){
  var c=document.createElement("article");c.className="tc";if(hidden)c.setAttribute("aria-hidden","true");
  var top="";
  if(t.rating){var rv=Math.max(0,Math.min(5,parseFloat(t.rating))),st='';for(var i=0;i<5;i++){var fr=Math.max(0,Math.min(1,rv-i));st+='<span class="tst">'+star.replace('<svg','<svg class="bg"')+'<span class="tsf" style="width:'+(fr*100)+'%">'+star+'</span></span>'}top='<div class="tc-top"><span class="tc-rate"><b>'+t.rating+'</b> / 5</span><span class="tstars" role="img" aria-label="Rated '+t.rating+' out of 5">'+st+'</span></div>'}
  c.innerHTML=(t.sample?'<span class="tsample">Sample</span>':'')+top+'<p class="tc-q">'+t.quote+'</p><div class="tc-by"><span class="tav" aria-hidden="true">'+(t.photo?'<img src="'+t.photo+'" alt="" width="56" height="56" draggable="false">':t.name.charAt(0))+'</span><span class="tnm"><b>'+t.name+'</b><small>'+t.role+'</small></span></div>';
  return c}
 TESTIMONIALS.forEach(function(t){track.appendChild(card(t,false))});
 TESTIMONIALS.forEach(function(t){track.appendChild(card(t,true))});
 var tm=$("#tmarq"),cs=[].slice.call(track.children),N=TESTIMONIALS.length,W=0,SP=0,x=0,vel=0,dragging=false,hov=false,foc=false,until=0,px=0,pt=0,last=0,vis=true;
 function measure(){W=cs[N].offsetLeft-cs[0].offsetLeft;SP=reduced?0:W/(N*9)}
 function put(){if(W){x=((x%W)+W)%W}track.style.transform="translate3d("+(-x)+"px,0,0)"}
 var framePending=false;
 function queueFrame(){if(vis&&!framePending&&!reduced){framePending=true;requestAnimationFrame(frame)}}
 function frame(t){framePending=false;if(!vis)return;
  var dt=Math.min(.05,(t-(last||t))/1000);last=t;
  if(vis&&!dragging&&W){
   var paused=hov||foc||t<until,target=paused?0:SP;
   vel+=(target-vel)*Math.min(1,dt*3.2);x+=vel*dt;put()}
  queueFrame()}
 tm.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")hov=true});
 tm.addEventListener("pointerleave",function(e){if(e.pointerType==="mouse")hov=false});
 tm.addEventListener("focusin",function(){foc=true});tm.addEventListener("focusout",function(){foc=false});
 tm.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse"&&e.button!==0)return;dragging=true;vel=0;px=e.clientX;pt=performance.now();tm.classList.add("drag");try{tm.setPointerCapture(e.pointerId)}catch(_){}});
 tm.addEventListener("pointermove",function(e){if(!dragging)return;var n=performance.now(),dx=e.clientX-px,dtm=Math.max(1,n-pt);x-=dx;put();vel=vel*.6+(-dx/dtm*1000)*.4;px=e.clientX;pt=n});
 function release(e){if(!dragging)return;dragging=false;tm.classList.remove("drag");if(performance.now()-pt>90)vel=0;if(e&&e.pointerType&&e.pointerType!=="mouse")until=performance.now()+1200}
 tm.addEventListener("pointerup",release);tm.addEventListener("pointercancel",release);tm.addEventListener("lostpointercapture",function(){release()});
 tm.addEventListener("dragstart",function(e){e.preventDefault()});
 if(window.IntersectionObserver)new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis){last=0;queueFrame()}}).observe(tm);
 addEventListener("resize",function(){var f=W?x/W:0;measure();x=f*W;put()});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){var f=W?x/W:0;measure();x=f*W});
 measure();put();queueFrame();
})();

/* FAQ accordion: opens and closes with the same smooth animation; opening one closes the other */
(function(){
 var dets=[].slice.call(document.querySelectorAll(".faq details")),ease="cubic-bezier(.2,.8,.2,1)",dur=380;
 function run(d,opening){
  var p=d.querySelector("p");
  if(reduced){d.open=opening;return}
  var cs=getComputedStyle(p),sh=p.offsetHeight,so=cs.opacity,sp=cs.paddingBottom;
  if(d._a){d._a.onfinish=null;d._a.cancel();d._a=null}
  p.style.overflow="hidden";
  var from,to;
  if(opening){
   if(!d.open){sh=0;so="0";sp="0px"}
   d.classList.remove("closing");d.open=true;
   from={height:sh+"px",opacity:so,paddingBottom:sp};
   to={height:p.offsetHeight+"px",opacity:1,paddingBottom:getComputedStyle(p).paddingBottom};
  }else{
   d.classList.add("closing");
   from={height:sh+"px",opacity:so,paddingBottom:sp};
   to={height:"0px",opacity:0,paddingBottom:"0px"};
  }
  var a=d._a=p.animate([from,to],{duration:dur,easing:ease,fill:"both"});
  a.onfinish=function(){
   a.cancel();d._a=null;p.style.overflow="";
   if(!opening){d.open=false;d.classList.remove("closing")}}}
 dets.forEach(function(d){d.querySelector("summary").addEventListener("click",function(e){
  e.preventDefault();
  if(d.open&&!d.classList.contains("closing"))run(d,false);
  else{dets.forEach(function(o){if(o!==d&&o.open&&!o.classList.contains("closing"))run(o,false)});run(d,true)}})});
})();

if(window.IntersectionObserver)new IntersectionObserver(function(en){document.documentElement.classList.toggle("formview",en[0].isIntersecting)},{rootMargin:"0px 0px -10% 0px"}).observe($("#f"));
/* custom dropdown for "What do you need?" (services left, plans right, each column scrolls on its own) */
(function(){
 var dd=$("#dd"),btn=$("#ddb"),list=$("#ddl"),val=$("#ddv"),hid=$("#need"),colEls=[].slice.call(list.querySelectorAll(".dd-col")),opts=[].slice.call(list.querySelectorAll('[role="option"]')),sel=-1,act=0;
 colEls.forEach(function(c){c.addEventListener("wheel",function(e){e.stopPropagation()},{passive:true});var k=0;[].slice.call(c.querySelectorAll('[role="option"]')).forEach(function(o){o.style.setProperty("--d",(0.03+k*0.035)+"s");k++})});
 function colOf(i){return colEls.indexOf(opts[i].parentNode)}
 function firstOf(c){for(var j=0;j<opts.length;j++)if(colOf(j)===c)return j;return 0}
 function setOpen(o){dd.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);if(!o)btn.removeAttribute("aria-activedescendant")}
 function reveal(i){var li=opts[i],col=li.parentNode,hd=col.firstElementChild.offsetHeight,t=li.offsetTop,b=t+li.offsetHeight;if(t<col.scrollTop+hd)col.scrollTop=Math.max(0,t-hd-4);else if(b>col.scrollTop+col.clientHeight)col.scrollTop=b-col.clientHeight+6}
 function mark(i){act=i;opts.forEach(function(li,j){li.classList.toggle("act",j===i)});btn.setAttribute("aria-activedescendant",opts[i].id);reveal(i)}
 function pick(i,close){sel=i;opts.forEach(function(li,j){li.setAttribute("aria-selected",j===i)});hid.value=opts[i].dataset.v;val.textContent=opts[i].dataset.v;btn.classList.remove("empty");if(close)setOpen(false)}
 btn.addEventListener("click",function(){var o=!dd.classList.contains("open");setOpen(o);if(o)mark(sel<0?0:sel)});
 opts.forEach(function(li,i){li.addEventListener("click",function(){pick(i,true);btn.focus()});li.addEventListener("mousemove",function(){if(act!==i)mark(i)})});
 btn.addEventListener("keydown",function(e){
  var o=dd.classList.contains("open");
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();var d=e.key==="ArrowDown"?1:-1;if(!o){setOpen(true);mark(sel<0?0:sel)}else mark((act+d+opts.length)%opts.length)}
  else if(o&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){e.preventDefault();mark(firstOf(e.key==="ArrowRight"?1:0))}
  else if((e.key==="Enter"||e.key===" ")&&o){e.preventDefault();pick(act,true)}
  else if(e.key==="Escape"&&o){e.preventDefault();setOpen(false)}
  else if(e.key==="Tab")setOpen(false)});
 document.addEventListener("click",function(e){if(!dd.contains(e.target))setOpen(false)});
 $$("[data-plan]").forEach(function(a){a.addEventListener("click",function(){for(var j=0;j<opts.length;j++)if(opts[j].dataset.v===a.dataset.plan)pick(j,false)})});
})();

/* copy-email button */
(function(){
 var b=$("#copyMail"),lab=b.querySelector("span"),t;
 function done(ok){lab.textContent=ok?"Copied":"Copy failed";b.classList.toggle("ok",ok);clearTimeout(t);t=setTimeout(function(){lab.textContent="Copy email address";b.classList.remove("ok")},1800)}
 function legacy(){var x=document.createElement("textarea");x.value=EMAIL;x.setAttribute("readonly","");x.style.cssText="position:fixed;top:0;left:0;opacity:0;-webkit-user-select:text;user-select:text";document.body.appendChild(x);x.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}document.body.removeChild(x);done(ok)}
 b.addEventListener("click",function(){
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(EMAIL).then(function(){done(true)},legacy);else legacy()})
})();

/* Contact form: confirmation follows a successful server-side save. */
$("#mailtxt").textContent=EMAIL;
(function(){
 var f=$("#f"),fb=$("#fbody"),ft=$("#fthanks"),m=$("#msg"),sb=f.querySelector('button[type="submit"]');
 var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 function fld(el){return el.closest(".fld")}
 function clearBad(w){if(!w)return;w.classList.remove("bad");var e=w.querySelector(".ferr");if(e)e.remove()}
 function mark(w,text){if(!w)return;clearBad(w);w.classList.add("bad");var e=document.createElement("span");e.className="ferr";e.setAttribute("role","alert");e.textContent=text;w.appendChild(e)}
 function swap(from,to,done){
  var h0=f.offsetHeight;f.style.height=h0+"px";f.style.overflow="hidden";from.classList.add("leave");
  setTimeout(function(){
   from.hidden=true;from.classList.remove("leave","show");to.hidden=false;
   f.style.height="auto";var h1=f.offsetHeight;f.style.height=h0+"px";void f.offsetHeight;f.style.height=h1+"px";
   to.classList.add("enter");if(to===ft)to.classList.add("show");
   setTimeout(function(){f.style.height="";f.style.overflow="";to.classList.remove("enter");if(done)done()},rm?0:580)},rm?0:380)}
 ["name","email","message","phone"].forEach(function(n){var el=f.elements[n];el.addEventListener("input",function(){clearBad(fld(el));m.textContent="";m.classList.remove("err")})});
 $("#ddl").addEventListener("click",function(){setTimeout(function(){if(f.need.value){clearBad(fld(f.need));m.textContent="";m.classList.remove("err")}},0)});
 $("#again").addEventListener("click",function(){m.textContent="";m.classList.remove("err");swap(ft,fb,function(){f.name.focus({preventScroll:true})})});

 var pending=null,check=$("#contact-check"),turnstileReady=null;
 function loadTurnstile(){
  if(turnstileReady)return turnstileReady;
  turnstileReady=new Promise(function(resolve,reject){
   var script=document.createElement("script");
   var timer=setTimeout(function(){script.remove();reject(new Error("Verification timed out"))},12000);
   script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
   script.onload=function(){clearTimeout(timer);if(window.turnstile)resolve(window.turnstile);else reject(new Error("Verification unavailable"))};
   script.onerror=function(){clearTimeout(timer);script.remove();reject(new Error("Verification unavailable"))};
   document.head.appendChild(script);
  }).catch(function(error){turnstileReady=null;throw error});
  return turnstileReady;
 }
 async function completeCheck(){
  var widget=await loadTurnstile(),widgetId;
  try{
   return await new Promise(function(resolve,reject){
    var timer=setTimeout(failed,45000);
    function failed(){clearTimeout(timer);reject(new Error("Verification incomplete"))}
    try{
     widgetId=widget.render("#contact-check",{
      sitekey:check.dataset.sitekey,action:"contact",execution:"execute",appearance:"interaction-only",
      theme:document.documentElement.getAttribute("data-theme")==="light"?"light":"dark",
      "response-field":false,retry:"never",
      callback:function(token){clearTimeout(timer);resolve(token)},
      "expired-callback":failed,"timeout-callback":failed,"error-callback":function(){failed();return true}
     });
     if(!widgetId){failed();return}
     widget.execute("#contact-check");
    }catch(error){clearTimeout(timer);reject(error)}
   });
  }finally{
   if(widgetId)widget.remove(widgetId);
  }
 }
 f.addEventListener("submit",async function(e){
  e.preventDefault();
  if(sb.disabled)return;
  var list=[],first=null,name=f.name.value.trim(),email=f.email.value.trim(),phone=f.phone.value.trim(),msg=f.message.value.trim();
  ["name","email","message","phone"].forEach(function(n){clearBad(fld(f[n]))});clearBad(fld(f.need));
  if(!name){mark(fld(f.name),"Please enter your name.");list.push("Name");first=first||f.name}
  if(!email){mark(fld(f.email),"Please enter your email.");list.push("Email");first=first||f.email}
  else if(!/^\S+@\S+\.\S+$/.test(email)){mark(fld(f.email),"Please enter a valid email address.");list.push("Email");first=first||f.email}
  if(phone&&!/^\+?[\d\s().-]{6,}$/.test(phone)){mark(fld(f.phone),"Please enter a valid phone number, or leave it empty.");list.push("Phone");first=first||f.phone}
  if(!f.need.value){mark(fld(f.need),"Please choose what you need.");list.push("What you need");first=first||$("#ddb")}
  if(!msg){mark(fld(f.message),"Please tell me about your project.");list.push("Message");first=first||f.message}
  if(list.length){m.classList.add("err");m.textContent="Please fill in these fields: "+list.join(", ")+".";if(first)first.focus({preventScroll:false});return}
  m.classList.remove("err");
  var payload={name:name,email:email,phone:phone,service:f.need.value,message:msg,company:f.elements.company.value,budget:f.elements.budget.value,deadline:f.elements.deadline.value,reference_links:f.elements.reference_links.value,contact_ref:f.contact_ref.value};
  var fingerprint=JSON.stringify(payload);
  if(!pending||pending.fingerprint!==fingerprint){pending={id:crypto.randomUUID(),fingerprint:fingerprint}}
  payload.id=pending.id;
  var body="Name: "+name+"\nEmail: "+email+(phone?"\nPhone: "+phone:"")+"\nNeed: "+payload.service+(payload.company?"\nCompany: "+payload.company:"")+(payload.budget?"\nBudget: "+payload.budget:"")+(payload.deadline?"\nDeadline: "+payload.deadline:"")+(payload.reference_links?"\nReferences: "+payload.reference_links:"")+"\n\n"+msg;
  var mail="mailto:"+EMAIL+"?subject="+encodeURIComponent("New project: "+payload.service)+"&body="+encodeURIComponent(body);
  var label=sb.innerHTML;
  m.textContent="";sb.disabled=true;sb.textContent="Sending…";
  function ok(){
   pending=null;
   m.textContent="";
   swap(fb,ft,function(){f.reset();f.need.value="";$("#ddv").textContent="Select an option";$("#ddb").classList.add("empty");[].slice.call(document.querySelectorAll("#ddl [role=option]")).forEach(function(o){o.setAttribute("aria-selected","false")});ft.focus({preventScroll:true})})}
  function fail(text){
   m.classList.add("err");m.textContent=text+" ";var a=document.createElement("a");
   a.href=mail;a.textContent="Email me directly";a.style.textDecoration="underline";m.appendChild(a);
   if(m.scrollIntoView)m.scrollIntoView({block:"center",behavior:rm?"auto":"smooth"})}
  async function send(){
   var ctl=new AbortController(),timer=setTimeout(function(){ctl.abort()},15000);
   try{
    var response=await fetch(f.action,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload),signal:ctl.signal});
    return {response:response,result:await response.json()};
   }finally{clearTimeout(timer)}
  }
  try{
   var outcome=await send();
   if(outcome.result.code==="verification_required"){
    sb.textContent="Checking…";
    try{payload.turnstile_token=await completeCheck()}
    catch(error){fail("The security check couldn’t finish. Please try again.");return}
    sb.textContent="Sending…";
    outcome=await send();
   }
   if(outcome.response.ok&&outcome.result.received===true){ok();return}
   if(outcome.response.status===409)pending=null;
   fail(outcome.result.error||"The message couldn’t be sent. Please try again.");
  }catch(error){fail("I couldn’t confirm delivery. Please try again.")}
  finally{sb.disabled=false;sb.innerHTML=label}
 });
 /* phones: if the keyboard closing shifts the page so the tap never becomes a click, still send */
 (function(){var t0=0,y0=0,clicked=false;
  sb.addEventListener("touchstart",function(e){t0=Date.now();y0=e.touches[0].clientY;clicked=false},{passive:true});
  sb.addEventListener("click",function(){clicked=true});
  sb.addEventListener("touchend",function(e){var t=e.changedTouches[0];if(Date.now()-t0>700||Math.abs(t.clientY-y0)>12)return;
   setTimeout(function(){if(!clicked&&!sb.disabled){if(f.requestSubmit)f.requestSubmit();else f.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}))}},380)},{passive:true})})();
})();
