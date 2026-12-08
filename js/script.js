(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,lenis=null;

  /* smooth scroll */
  try{if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.08,wheelMultiplier:.95});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}}catch(e){lenis=null}
  $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
    var id=a.getAttribute('href'),el=id.length>1&&$(id);if(!el)return;e.preventDefault();
    if(lenis)lenis.scrollTo(el,{offset:0,duration:1.4});else el.scrollIntoView({behavior:reduce?'auto':'smooth'});
  })});

  /* progress, timeline */
  var bar=$('.bar'),tl=$('#tl');
  function onScroll(){
    var h=document.documentElement,p=scrollY/Math.max(1,h.scrollHeight-innerHeight);
    bar.style.transform='scaleX('+p+')';
    var r=tl.getBoundingClientRect(),f=Math.min(1,Math.max(0,(innerHeight*.65-r.top)/r.height));
    tl.style.setProperty('--fill',f);
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* active menu item */
  var links=$$('.nav a[href^="#"]'),secs=$$('header[id],section[id]');
  function setActive(){
    var line=innerHeight*.4,cur=secs[0].id;
    secs.forEach(function(s){if(s.getBoundingClientRect().top<=line)cur=s.id});
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=secs[secs.length-1].id;
    links.forEach(function(l){l.setAttribute('aria-current',String(l.getAttribute('href')==='#'+cur))});
  }
  addEventListener('scroll',setActive,{passive:true});addEventListener('resize',setActive);setActive();

  /* theme */
  var mq=matchMedia('(prefers-color-scheme: dark)'),root=document.documentElement;
  $('#theme').addEventListener('click',function(){
    var cur=root.dataset.theme||(mq.matches?'dark':'light');root.dataset.theme=cur==='dark'?'light':'dark';
  });

  /* name: letter weight reacts to the cursor */
  var L=$$('.name span'),w=L.map(function(){return 300}),mx=-9999,my=-9999,moved=false;
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;moved=true},{passive:true});
  function tick(t){
    if(scrollY<innerHeight*1.2){
      L.forEach(function(s,i){
        var tg;
        if(reduce)tg=700;
        else if(moved){var r=s.getBoundingClientRect(),d=Math.hypot(mx-(r.left+r.width/2),my-(r.top+r.height/2));tg=900-Math.min(d/420,1)*650}
        else tg=580+Math.sin(t/800+i*1.1)*320;
        w[i]+=(tg-w[i])*.12;s.style.fontWeight=Math.round(w[i]);
      });
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* project preview following the cursor */
  var pv=$('#pv'),tx=0,ty=0,x=0,y=0;
  if(matchMedia('(hover:hover)').matches){
    $$('.proj').forEach(function(p){
      p.addEventListener('pointerenter',function(){pv.style.setProperty('--g',p.dataset.g);pv.textContent=p.dataset.n;pv.classList.add('on')});
      p.addEventListener('pointerleave',function(){pv.classList.remove('on')});
    });
    addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY},{passive:true});
    (function loop(){x+=(tx-x)*.14;y+=(ty-y)*.14;pv.style.transform='translate('+(x+40)+'px,'+(y-20)+'px) translate(0,-50%) rotate('+((tx-x)*.05)+'deg)';requestAnimationFrame(loop)})();
  }

  /* magnetic email link */
  var mail=$('#mail');
  if(matchMedia('(hover:hover)').matches&&!reduce){
    mail.addEventListener('pointermove',function(e){var r=mail.getBoundingClientRect();mail.style.transform='translate('+((e.clientX-r.left-r.width/2)*.08)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});
    mail.addEventListener('pointerleave',function(){mail.style.transform=''});
  }
})();
