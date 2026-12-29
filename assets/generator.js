
const BANKS={
 general:{adj:["Weekly","Honest","Curious","Second","Open","Everyday","Unscripted","Practical","Quiet","Bright"],noun:["Signal","Table","Notebook","Compass","Window","Circuit","Ledger","Garden","Frequency","Workshop"],fmt:["The {A} {N}","{A} {N}","{K} & {N}","The {K} {N}","{N} Club","Talking {K}","{K}, Weekly","Beyond {K}","The {A} {K} Show","{K} Notes"]},
 funny:{adj:["Slightly","Mostly","Accidentally","Professionally","Barely","Technically","Emotionally","Casually"],noun:["Nonsense","Tangent","Group Chat","Side Quest","Hot Takes","Cold Coffee","Bad Ideas","Plot Twist"],fmt:["{A} {N}","{N} & {K}","The {K} {N}","{A} {K}","{K} Made Me Do It","Two {K}, One Mic","{N} Department","Oops, {K}"]},
 comedy:{adj:["Slightly","Mostly","Accidentally","Professionally","Barely","Technically","Emotionally","Casually"],noun:["Nonsense","Tangent","Group Chat","Side Quest","Hot Takes","Cold Coffee","Bad Ideas","Plot Twist"],fmt:["{A} {N}","{N} & {K}","The {K} {N}","{A} {K}","{K} Made Me Do It","Two {K}, One Mic","{N} Department","Oops, {K}"]},
 professional:{adj:["Clear","Steady","Modern","Focused","Trusted","Practical","Weekly","Direct"],noun:["Brief","Review","Playbook","Report","Session","Roundtable","Digest","Exchange"],fmt:["The {K} {N}","{K} {N}","{A} {K}","{K}, Explained","The {A} {N}","{N}: {K} Edition","Inside {K}","{K} in Practice"]},
 clever:{adj:["Second","Quiet","Small","Hidden","Double","Plain","Odd","Late"],noun:["Signal","Static","Footnote","Margin","Echo","Interval","Bookmark","Undertow"],fmt:["{A} {N}","{N} & {K}","The {A} {K}","{K}, in the Margins","{N} Theory","After {K}","The {N} Hour","{A} Takes on {K}"]},
 "true-crime":{adj:["Cold","Quiet","Missing","Last","Open","Buried","Silent","Final"],noun:["File","Trail","Witness","Timeline","Evidence","Verdict","Archive","Signal"],fmt:["{A} {N}","The {K} {N}","{N}: {K}","{A} {K}","Case Notes: {K}","The {N} Room","{K}, Unsolved","Following the {N}"]},
 business:{adj:["Lean","Modern","Founder","Operator","Weekly","Practical","Quiet","Bold"],noun:["Playbook","Ledger","Brief","Pipeline","Margin","Boardroom","Growth Notes","Workshop"],fmt:["The {K} {N}","{K} {N}","{A} {K}","Building {K}","The {A} {N}","{K}, in Practice","Inside {K}","{N} for {K}"]},
 tech:{adj:["Open","Weekly","Practical","Modern","Quiet","Second","Daily","Plain"],noun:["Stack","Circuit","Kernel","Protocol","Terminal","Deploy","Interface","Runtime"],fmt:["The {K} {N}","{K} {N}","{A} {K}","Shipping {K}","The {A} {N}","{K}, Compiled","Inside the {N}","{N} Notes: {K}"]},
 history:{adj:["Forgotten","Quiet","Second","Open","Buried","Everyday","Distant","Written"],noun:["Archive","Chronicle","Footnote","Letters","Timeline","Record","Atlas","Ledger"],fmt:["The {K} {N}","{K} {N}","{A} {K}","The {A} {N}","{N}: {K}","{K}, Retold","Inside the {N}","{A} Pages of {K}"]},
 sports:{adj:["Weekly","Full","Second","Open","Daily","Honest","Loud","Steady"],noun:["Scoreboard","Playbook","Huddle","Recap","Lineup","Whistle","Season","Bench"],fmt:["The {K} {N}","{K} {N}","{A} {K}","The {A} {N}","{K}, Recapped","Inside the {N}","{N} Talk: {K}","After the {N}"]}
};
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function titleCase(s){return s.replace(/\w\S*/g,w=>w[0].toUpperCase()+w.slice(1));}
function generate(genre,topic,keyword,count){
 const bank=BANKS[genre]||BANKS.general;
 let k=(keyword||topic||"").trim();
 if(!k){k={general:"Stories",funny:"Chaos",comedy:"Chaos",professional:"Work",clever:"Ideas","true-crime":"Cases",business:"Startups",tech:"Software",history:"The Past",sports:"The Game"}[genre]||"Stories";}
 k=titleCase(k);
 const out=new Set(); let guard=0;
 while(out.size<count&&guard++<600){
   let name=pick(bank.fmt).replace("{A}",pick(bank.adj)).replace("{N}",pick(bank.noun)).replace("{K}",k);
   if(name.length<=42) out.add(name);
 }
 return [...out];
}
function initGenerator(){
 const box=document.querySelector("[data-generator]"); if(!box) return;
 const preset=box.getAttribute("data-generator")||"general";
 const topic=box.querySelector("#topic"), keyword=box.querySelector("#keyword"),
       style=box.querySelector("#style"), list=box.querySelector("#results"),
       short=box.querySelector("#shortlist");
 if(style&&BANKS[preset]) style.value=preset;
 let favorites=[];
 try{favorites=JSON.parse(localStorage.getItem("podcast-name-shortlist")||"[]");}catch(e){favorites=[];}
 function saveFavs(){try{localStorage.setItem("podcast-name-shortlist",JSON.stringify(favorites));}catch(e){} renderFavs();}
 function renderFavs(){
   if(!short) return;
   short.innerHTML=favorites.length?favorites.map(n=>"<li><span class='nm'>"+n+"</span></li>").join(""):"<li><span class='nm'>No favorites yet — tap ☆ on any name.</span></li>";
 }
 function run(){
   const names=generate(style?style.value:preset, topic?topic.value:"", keyword?keyword.value:"", 18);
   list.innerHTML=names.map(n=>{
     const fav=favorites.includes(n)?"★":"☆";
     return "<li><span class='nm'>"+n+"<small>"+n.length+" characters</small></span><span>"+
       "<button class='iconbtn' data-copy='"+n.replace(/'/g,"&#39;")+"' title='Copy name'>Copy</button>"+
       "<button class='iconbtn' data-fav='"+n.replace(/'/g,"&#39;")+"' title='Save to shortlist'>"+fav+"</button></span></li>";
   }).join("");
   list.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(b.getAttribute("data-copy"));b.textContent="Copied";setTimeout(()=>b.textContent="Copy",1200);});
   list.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
     const n=b.getAttribute("data-fav");
     favorites=favorites.includes(n)?favorites.filter(x=>x!==n):[...favorites,n];
     b.textContent=favorites.includes(n)?"★":"☆"; saveFavs();
   });
 }
 const btn=box.querySelector("#generate"); if(btn) btn.onclick=run;
 const dl=box.querySelector("#download");
 if(dl) dl.onclick=()=>{
   const blob=new Blob([favorites.join("\n")+"\n"],{type:"text/plain"});
   const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="podcast-name-shortlist.txt";a.click();
 };
 renderFavs(); run();
}
document.addEventListener("DOMContentLoaded",initGenerator);

/* Redesign layer (2026-12-29): segmented style picker + reveal motion.
   Word banks and generation logic above are untouched. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function buildSegmented(){
    var select=document.querySelector("[data-generator] #style");
    if(!select||select.dataset.segBuilt) return;
    select.dataset.segBuilt="1";
    var seg=document.createElement("div");
    seg.className="seg"; seg.setAttribute("role","radiogroup");
    seg.setAttribute("aria-label",select.getAttribute("aria-label")||"Name style");
    var thumb=document.createElement("span"); thumb.className="seg-thumb"; seg.appendChild(thumb);
    var buttons=[];
    Array.prototype.forEach.call(select.options,function(opt){
      var b=document.createElement("button");
      b.type="button"; b.textContent=opt.textContent; b.dataset.value=opt.value;
      b.setAttribute("role","radio");
      b.addEventListener("click",function(){ choose(opt.value,true); });
      seg.appendChild(b); buttons.push(b);
    });
    select.parentNode.insertBefore(seg,select.nextSibling);
    select.classList.add("seg-native"); select.setAttribute("aria-hidden","true"); select.tabIndex=-1;
    function move(){
      var active=seg.querySelector('[aria-checked="true"]'); if(!active) return;
      thumb.style.width=active.offsetWidth+"px";
      thumb.style.transform="translateX("+active.offsetLeft+"px)";
    }
    function choose(value,focus){
      select.value=value;
      buttons.forEach(function(b){
        var on=b.dataset.value===value;
        b.setAttribute("aria-checked",on?"true":"false");
        b.tabIndex=on?0:-1;
        if(on&&focus) b.scrollIntoView({block:"nearest",inline:"nearest",behavior:reduce?"auto":"smooth"});
      });
      requestAnimationFrame(move);
      select.dispatchEvent(new Event("change",{bubbles:true}));
    }
    seg.addEventListener("keydown",function(e){
      var i=buttons.findIndex(function(b){return b.getAttribute("aria-checked")==="true";});
      var j=null;
      if(e.key==="ArrowRight"||e.key==="ArrowDown") j=Math.min(buttons.length-1,i+1);
      if(e.key==="ArrowLeft"||e.key==="ArrowUp") j=Math.max(0,i-1);
      if(e.key==="Home") j=0;
      if(e.key==="End") j=buttons.length-1;
      if(j!==null){ e.preventDefault(); choose(buttons[j].dataset.value,false); buttons[j].focus(); }
    });
    choose(select.value,false);
    window.addEventListener("resize",move);
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(move);
    if(window.ResizeObserver) new ResizeObserver(move).observe(seg);
  }
  function reveal(){
    if(reduce||!("IntersectionObserver" in window)) return;
    var els=document.querySelectorAll("main h2,main h3,.tile,.tldr,main table");
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    },{rootMargin:"0px 0px -8% 0px"});
    els.forEach(function(el,i){
      if(el.closest&&el.closest(".card")) return;
      el.classList.add("reveal");
      if(el.classList.contains("tile")) el.style.transitionDelay=((i%4)*70)+"ms";
      io.observe(el);
    });
    /* safety net: never leave content hidden */
    setTimeout(function(){
      document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.top<window.innerHeight) el.classList.add("in");
      });
    },2500);
  }
  function anchorFlash(){
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener("click",function(){
        var t=document.querySelector(a.getAttribute("href"));
        if(t&&!reduce){ setTimeout(function(){ t.classList.remove("flash"); void t.offsetWidth; t.classList.add("flash"); },450); }
      });
    });
  }
  document.addEventListener("DOMContentLoaded",function(){ buildSegmented(); reveal(); anchorFlash(); });
})();
