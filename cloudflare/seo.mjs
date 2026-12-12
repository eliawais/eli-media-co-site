const root="https://eliawais.website";
const services=[
["short-form-video-editor","Short-form video editing","Short-Form Video Editor for Reels & Shorts | Eli Awais","I turn podcasts, interviews and talking-head footage into vertical clips with a clear point, readable captions and an opening worth watching.","One recording, several stories","Send a full episode or a folder of raw takes. I look for moments that make sense to a new viewer. If the answer needs the interviewer’s question, I keep the question or put it on screen. Each clip gets its own opening and ending.","From interview to Reel","Imagine a coach spends three minutes explaining why clients quit in week two. I’d open on the specific mistake, cut to one example from a client call with permission, then close on the change viewers can try today. The greeting and episode intro stay in the full interview.","What you get","Vertical 9:16 edits with reframed speakers, corrected captions, balanced dialogue and space for the platform controls. For recurring work, my starter plan covers 15 short videos a month for $199. Send your recording length and target clip count so I can confirm the fit.","Compare monthly plans","pricing"],
["ai-ugc-ads","AI UGC ads","AI UGC Ad Creator for TikTok & Meta Ads | Eli Awais","I create UGC-style video ads with AI presenters, real product footage and alternative openings for brands testing creative on TikTok, Facebook and Instagram.","Start with the product","Send a product page, screen recording or demo, the offer and the claims you can support. I write a short presenter script around one buyer question and use the actual product to show the answer. An AI presenter can explain a feature without pretending to be a customer.","Two hooks for the same ad","For a calendar app, one version could ask “Still copying meetings into your planner?” A second could open on a screen recording of three meetings syncing in one tap, if the app supports it. Both cuts can share the same walkthrough and offer so you can compare the openings.","What to include in the brief","Tell me where the ad will run, who it’s for, your preferred voice and how many variations you want. Include any required disclosures. I’ll quote the script, presenter, captions and edits together. For existing creator footage, I can also cut a paid social ad without an avatar.","Explore the portfolio","work"],
["ai-video-editing","AI video editing","AI Video Editing Services for Creators & Brands | Eli Awais","I edit recorded and AI-generated footage into finished videos, checking voice timing, visual continuity and captions before delivery.","Bring the rough cut","You can send a voiceover, generated scenes, screen captures or an existing edit. I map the visuals to the script, remove repeated lines and flag sections that need a new take. For an avatar video, I check mouth movement and pauses against the final audio.","Fixing an AI product explainer","Say the presenter calls a feature by the wrong name and the generated interface changes between shots. I’d correct the narration with an approved voice, cover the cut with a real screen recording and keep the feature name consistent in the captions. That gives viewers a walkthrough they can follow.","What I check before export","I review product details, pronunciation, caption spelling, cuts between scenes and audio levels. Send the approved script, original clips, brand assets and intended platform. If you need both a landscape explainer and a vertical cut, include both formats in your brief.","See selected edits","work"]
];
const org={"@type":"Organization","@id":root+"/#studio",name:"Eli Media Co.",url:root+"/",founder:{"@type":"Person",name:"Eli Awais",jobTitle:"Video Editor",sameAs:["https://www.linkedin.com/in/eli-awais/"]}};
const service=s=>({"@type":"Service",name:s[1],serviceType:s[1],description:s[3],url:root+"/"+s[0],provider:org});
const esc=t=>t.replaceAll("&","&amp;").replaceAll('"',"&quot;");
const link=s=>'<a href="/'+s[0]+'">'+s[1]+'</a>';
const clips=[["1KjnY9j_EumXioYtbPKacZNPOv6POxuzn","Overhead cooking setup"],["1G0CUU5F0P4kmpukw2XN0a9ekUhfpKrc-","Peptide science explainer"],["1wCqxWru-qGhPJtAzj3kfvSKRJxEygz_-","Podcast clip"],["18Mlpw94BccSgzl1wjf--dqgLo7qvtvSv","AI UGC short"],["1VWYBTm7zCLDg4wjnJbyVBFN9gOHBSpGz","Lifestyle short"],["1KwzdrzX32pR_mEDCv2U4QlQXkZ23YMn7","Direct-to-camera short"]];
const notes=[
 [
  "How to frame a vertical short",
  "In a vertical edit, the first decision is what needs to stay visible. Compare the space around the cooking setup with the tighter crop on the speaker in the second clip.",
  [
   0,
   "Show the whole setup",
   "The camera, worktop and lights tell the story together. The orange words pick out the subject while the smaller white type connects the sentence. A tighter crop would hide how the equipment fits together."
  ],
  [
   1,
   "Make a technical topic readable",
   "Here the speaker fills the frame. Blue blocks separate the key phrases from a busy gym background. For a technical script, I ask for a spelling list before I animate the captions."
  ],
  "A podcast or creator brief",
  "I have a 45-minute interview recorded with two cameras. I need four 30-second Reels for new viewers. Please keep the questions short, preserve the guest’s wording and send the first clip for caption approval before editing the other three."
 ],
 [
  "Choosing an AI presenter for a product ad",
  "These two AI presenter clips show how framing changes the space available for a product. Try watching each opening on mute. Where would your product appear?",
  [
   3,
   "A close-up with a gesture",
   "The presenter’s hand moves into the lower part of the frame. That makes this a useful reference for a small product or a detail shot. I’d place the offer on the next cut so it doesn’t cover the gesture."
  ],
  [
   4,
   "A wider lifestyle frame",
   "The second clip shows more of the room and clothing. That extra context suits a routine or lifestyle pitch. For a product with a small label, I’d cut to a separate close-up using the brand’s own footage."
  ],
  "A brief for testing ad hooks",
  "We’re launching a travel pouch on Meta. Please make two 20-second vertical ads. Open one with a packed bag and the other with the presenter asking what fits inside. Keep the rest of the demo and the offer identical. We’ll supply the product shots and approved copy."
 ],
 [
  "When to use a split screen",
  "Compare a two-panel transformation with a single AI presenter. The first gives the eye two places to look. The second gives it one. That difference changes where the captions belong.",
  [
   2,
   "A before and after comparison",
   "The podcast example places a muted image beside a full-colour version. The labels sit above the faces so the viewer can compare the lighting and colour directly. For a client demo, I’d line up the same action on both sides."
  ],
  [
   5,
   "One face and a short caption",
   "In the AI presenter example, the first word sits in the open space above the speaker. With a single face this prominent, I check the mouth movement against the audio at normal speed before deciding where to cut away."
  ],
  "A brief for finishing AI footage",
  "We have a 60-second AI presenter export, a separate voice track and a screen recording. Please fix repeated phrases, check the product name against our script and cover awkward pauses with the relevant screen action. We need a vertical version and a landscape version."
 ]
];
function examples(s){
const [heading,intro,a,b,brief,sample]=notes[services.indexOf(s)];
return `<article id="examples"><small>SELECTED WORK</small><h2>${heading}</h2><p>${intro}</p><div class="pairs">${[a,b].map(([i,h,copy])=>{
const [id,label]=clips[i], src='https://drive.google.com/file/d/'+id;
return `<div class="example"><iframe src="${src}/preview" title="${label}" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><div><h3>${h}</h3><p>${copy}</p><a href="${src}/view" target="_blank" rel="noopener">Watch ${label.toLowerCase()} ↗</a></div></div>`
}).join("")}</div></article><section><h2>${brief}</h2><div><small>SAMPLE BRIEF</small><p>“${sample}”</p><a href="/#contact">Send your project details</a></div></section>`
}
function page(s){
const url=root+"/"+s[0],title=esc(s[2]),desc=esc(s[3]);
return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org",...service(s)})}</script>
<style>*{box-sizing:border-box}body{background:#0a0a0a;color:#faf8f3;font:17px/1.6 Arial,sans-serif;margin:auto;width:min(1100px,88%)}nav,footer,.actions{display:flex;flex-wrap:wrap;align-items:center;gap:16px 32px}nav,section,footer{padding:30px 0;border-bottom:1px solid #363533}nav{justify-content:space-between;font-weight:bold}nav a:first-child{font-size:21px;color:white;text-decoration:none}a,small{color:#ff884b;text-underline-offset:5px}a:hover{color:white}header{padding:7vw 0 5vw;border-bottom:1px solid #363533}small{font:14px monospace;letter-spacing:2px}h1{font-size:clamp(46px,8vw,101px);letter-spacing:-.06em;line-height:1;margin:24px 0}p{color:#d0cfcc;max-width:60ch;margin:0}header p{font-size:clamp(19px,2vw,24px);margin-bottom:32px}.cta{display:inline-block;background:#ff813e;color:#111;font-weight:bold;padding:13px 22px;border-radius:40px;text-decoration:none}.cta:hover{background:white;color:black}section{display:grid;grid-template-columns:1fr 1.55fr;gap:24px}h2{font-size:28px;letter-spacing:-.04em;line-height:1.15;margin:0}footer{padding-bottom:60px}@media(max-width:700px){section{display:block}h2{margin-bottom:16px}header{padding:48px 0}nav{font-size:14px;gap:8px}}article{padding:44px 0;border-bottom:1px solid #363533}article h2{font-size:clamp(32px,4vw,48px);margin:14px 0}.pairs{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:32px}.example{display:grid;grid-template-columns:minmax(145px,42%) 1fr;align-items:start;gap:20px}.example iframe{width:100%;aspect-ratio:9/16;background:#161616;border:1px solid #393939;border-radius:16px}.example p{font-size:16px}.example h3{font-size:21px;line-height:1.2;margin:0 0 12px}.example a,section a{display:inline-block;margin-top:18px;font-size:16px}section small{display:block;margin-bottom:12px}@media(max-width:1020px){.pairs{grid-template-columns:1fr}.example{grid-template-columns:minmax(160px,220px) 1fr}}@media(max-width:580px){.example{display:block}.example iframe{display:block;max-width:270px;margin:0 auto 22px}.actions{gap:14px 22px}}</style></head>
<body><nav><a href="/">Eli Media Co.</a><a href="/#work">Portfolio</a></nav><main><header><small>ELI AWAIS / VIDEO EDITOR</small><h1>${s[1]}</h1><p>${desc}</p><div class="actions"><a class="cta" href="/#contact">Start a project</a><a href="#examples">Watch examples</a><a href="/#${s[11]}">${s[10]}</a></div></header>${examples(s)}${[4,6,8].map(i=>'<section><h2>'+s[i]+'</h2><p>'+s[i+1]+'</p></section>').join("")}</main><footer>${services.filter(x=>x!==s).map(link).join("")}<a href="/#contact">Request a quote</a></footer></body></html>`
}
function home(html){
const title="Short-Form Video Editor, AI UGC Ads &amp; AI Editing | Eli Awais",desc="Hire Eli Awais for short-form video editing, AI UGC ads and AI video editing. Explore recent work, compare monthly plans and request a quote.";
return html.replace(/<title>.*?<\/title>/,"<title>"+title+"</title>").replace(/((?:og:title|twitter:title)" content=")[^"]+/g,"$1"+title).replace(/((?:og:description|twitter:description|name="description)" content=")[^"]+/g,"$1"+desc)
.replace(/<h1>.*?<\/h1>/,"<h1>Short-form video editing <em>and AI UGC ads.</em></h1>").replace(/<p class="lead">.*?<\/p>/,'<p class="lead">I’m Eli Awais, a video editor for creators and brands. I cut Reels, TikToks and YouTube Shorts, create AI ads and edit AI-generated footage.</p>')
.replace(/<div class="svc">\s*<article>.*?<\/article>\s*<article>.*?<\/article>/,'<div class="svc">'+services.map(s=>'<article><h3><a style="text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:6px" href="/'+s[0]+'">'+s[1]+'</a></h3><p>'+s[3]+'</p></article>').join(""))
.replace(/<script type="application\/ld\+json">[^<]*<\/script>/,'<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org",...org,hasOfferCatalog:{"@type":"OfferCatalog",name:"Video editing services",itemListElement:services.map(s=>({"@type":"Offer",itemOffered:service(s)}))}})+'</script>')
.replace("Shorts and reels, UGC and paid social ads","Shorts and reels, AI video editing, AI UGC and paid social ads")
}
export default {async fetch(req){
const u=new URL(req.url),p=u.pathname;
if(!["GET","HEAD"].includes(req.method))return fetch(req);
const s=services.find(x=>"/"+x[0]===p.replace(/\/$/,""));
if(u.hostname.startsWith("www.")&&(p==="/"||s||p==="/robots.txt"||p==="/sitemap.xml"))return Response.redirect(root+p+u.search,301);
if(p==="/"){
const r=await fetch(req);
if(r.status!==200||req.method==="HEAD"||!r.headers.get("content-type")?.includes("text/html"))return r;
const h=new Headers(r.headers);for(const k of ["content-length","content-encoding","etag","last-modified"])h.delete(k);
return new Response(home(await r.text()),{headers:h})
}
const send=(body,type)=>new Response(req.method==="HEAD"?null:body,{headers:{"content-type":type+"; charset=utf-8","cache-control":"public, max-age=300","x-content-type-options":"nosniff","content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; frame-src https://drive.google.com; frame-ancestors 'none'; base-uri 'none'; form-action 'none'","strict-transport-security":"max-age=31536000"}});
if(p==="/sitemap.txt")return send([root+"/",...services.map(s=>root+"/"+s[0])].join("\n")+"\n","text/plain");
if(p==="/sitemap.xml")return send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+["",...services.map(x=>x[0])].map(k=>"<url><loc>"+root+"/"+k+"</loc></url>").join("")+"</urlset>","application/xml");
if(p==="/robots.txt")return send("User-agent: *\nAllow: /\nSitemap: "+root+"/sitemap.xml\n","text/plain");
if(s)return p.endsWith("/")?Response.redirect(root+p.slice(0,-1)+u.search,301):send(page(s),"text/html");
return fetch(req)
}}