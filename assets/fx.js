/* fx: immersive layer for every page — scroll parallax, reveals, tilt, play cursor, kinetic band */
(function(){
var d=document,root=d.documentElement,W=window;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var narrow=function(){return innerWidth<=700};
if(still)return;
root.classList.add('fx');if(fine)root.classList.add('fxt');
var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};

/* progress line */
var bar=d.createElement('div');bar.className='fxbar';bar.setAttribute('aria-hidden','true');d.body.appendChild(bar);

/* 1. hero layers: background drifts slowly, text rises and fades, both follow the pointer a little */
var heroes=[];
$$('.hero,.phead,.resec').forEach(function(h){
 var bg=h.querySelector('.hposter,.pbg,.reimg'),vid=h.querySelector('.hvid'),fg=h.querySelector('.hin,.pin,.rein');
 [bg,vid].forEach(function(x){if(x)x.classList.add('fxbg')});if(fg)fg.classList.add('fxfg');
 heroes.push({el:h,bg:bg,vid:vid,fg:fg,mx:0,my:0})});

/* 2. pictures that drift inside their frames */
var frames=[];
$$('.xcover,.xfmedia,.xffilm,.xfport,.vtile,.card .media,.cover,.stillstrip>img,.edi>img,.lay .media,.aimedia').forEach(function(f){
 if(f.closest('.hero,.phead')||f.classList.contains('fxp'))return;
 var img=f.tagName==='IMG'?f:f.querySelector('img');if(!img)return;
 if(f.tagName==='IMG'){var w=d.createElement('div');w.className='fxp fxwrap';w.style.cssText='position:relative;border-radius:inherit';f.parentNode.insertBefore(w,f);w.appendChild(f);f=w}
 f.classList.add('fxp');img.classList.add('fxi');frames.push({f:f,img:img})});

/* 3. reveals */
$$('.rv').forEach(function(x){x.classList.remove('rv')});
var rev=[];
function mark(sel,cls){$$(sel).forEach(function(el){if(el.closest('.hero,.phead,.top,.dock,dialog,.fxband')||el.classList.contains('fxr')||el.classList.contains('fxh')||el.classList.contains('fxz'))return;
 if(el.offsetParent===null)return;if(el.getBoundingClientRect().top<innerHeight*.92)return;el.classList.add(cls);rev.push(el)})}
mark('main h2,main h1,.xserif','fxh');
mark('.xfeat,.featbox,.pmedia,.stillstrip,.xffilm,.edi','fxz');
mark('main .eyebrow,main .lead,main .prose>*,.xcard,.card,.xlogo,.wall>*,.pillar,.drow,.aisteps li,.fnums>div,.xcred li,.xrows li,.xbrief,.xchips,.ptext,.phd,.tl li,.faq dt,.faq dd,main dl>div,.related,.nextp,.cta-band .cta,.fgrid>div,.us,.cmp,.grphead,.pline,.tagl,.story','fxr');
/* stagger siblings */
var groups=new Map();rev.forEach(function(el){var p=el.parentNode;var n=groups.get(p)||0;el.style.setProperty('--d',Math.min(n,8)*70+'ms');groups.set(p,n+1)});
if('IntersectionObserver' in W){
 /* clipped elements are watched through their parent, which is never clipped */
 var watch=new Map();rev.forEach(function(el){var t=el.classList.contains('fxr')?el:el.parentNode;var l=watch.get(t)||[];l.push(el);watch.set(t,l)});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){(watch.get(e.target)||[]).forEach(function(x){x.classList.add('fxin')});io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:0});watch.forEach(function(l,t){io.observe(t)})}else rev.forEach(function(el){el.classList.add('fxin')});
/* never leave anything hidden: filtered or late content shows anyway */
function sweep(){rev.forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add('fxin')})}setTimeout(sweep,2500);addEventListener('scroll',function(){clearTimeout(sweep.t);sweep.t=setTimeout(sweep,400)},{passive:true});

/* 4. kinetic band before the footer */
var foot=d.querySelector('.foot');
if(foot&&!d.querySelector('.fxband')){var band=d.createElement('section');band.className='fxband';band.setAttribute('aria-hidden','true');
 var t='<span>From the first frame</span><em>to the final cut</em><span>ARMS Media Solutions</span><em>Film &amp; video</em>';
 band.innerHTML='<div class="fxrow">'+t+t+t+'</div><div class="fxrow">'+t+t+t+'</div>';foot.parentNode.insertBefore(band,foot)}
var rows=$$('.fxrow');

/* scroll loop: only what is on screen moves */
var tick=false;
function frame(){tick=false;var vh=innerHeight,y=scrollY,max=d.documentElement.scrollHeight-vh;
 bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
 var mob=narrow();
 heroes.forEach(function(h){var r=h.el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var p=Math.max(0,-r.top);
  var k=mob?.18:.32;[h.bg,h.vid].forEach(function(x){if(x)x.style.setProperty('--py',(p*k).toFixed(1)+'px')});
  if(h.fg){h.fg.style.setProperty('--py',(-p*(mob?.08:.18)+h.my).toFixed(1)+'px');h.fg.style.setProperty('--mx',h.mx.toFixed(1)+'px');h.fg.style.setProperty('--fo',Math.max(0,1-p/(r.height*.8)).toFixed(3))}});
 frames.forEach(function(o){var r=o.f.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)return;
  var c=(r.top+r.height/2-vh/2)/(vh/2+r.height/2);c=Math.max(-1,Math.min(1,c));o.img.style.setProperty('--py',(c*(mob?-4:-7)).toFixed(2)+'%')});
 rows.forEach(function(row,i){var r=row.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var c=(r.top-vh)*(i?-.35:.35);row.style.transform='translate3d('+(c-(i?600:200)).toFixed(1)+'px,0,0)'})}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);frame();
/* pictures already in place shouldn't jump on load */
requestAnimationFrame(function(){$$('img.fxi').forEach(function(i){i.style.transitionDuration='.9s'})});

if(!fine)return;

/* 5. pointer: hero layers follow the mouse */
heroes.forEach(function(h){h.el.addEventListener('mousemove',function(e){var r=h.el.getBoundingClientRect();h.mx=((e.clientX-r.left)/r.width-.5)*-18;h.my=((e.clientY-r.top)/r.height-.5)*-12;
 [h.bg,h.vid].forEach(function(x){if(x)x.style.translate=(h.mx*-.6).toFixed(1)+'px '+(h.my*-.6).toFixed(1)+'px'});req()});
 h.el.addEventListener('mouseleave',function(){h.mx=h.my=0;[h.bg,h.vid].forEach(function(x){if(x)x.style.translate=''});req()})});

/* 6. 3D tilt */
$$('.xcard,.xfeat .xfmedia,.card .media,.vtile,.xffilm,.pillar,.xlogo,.wc .media').forEach(function(c){c.classList.add('fxtilt');var big=c.offsetWidth>700,m=big?3:7;
 c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.classList.add('fxon');
  c.style.setProperty('--ry',((x-.5)*m).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*m).toFixed(2)+'deg');c.style.setProperty('--gx',(x*100).toFixed(1)+'%');c.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
 c.addEventListener('pointerleave',function(){c.classList.remove('fxon');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});

/* 7. play cursor over anything that plays a film */
var cur=d.createElement('div');cur.className='fxcur';cur.setAttribute('aria-hidden','true');cur.textContent='Play';d.body.appendChild(cur);
function film(el){return el.querySelector('[data-v]')||(el.matches('[data-v]')?el:null)}
$$('.xcard,.xfmedia,.xffilm,.vtile,.card .media,.fmedia').forEach(function(el){var b=film(el);if(!b)return;el.classList.add('fxfilm');
 var plays=!el.querySelector('a[href]:not([data-v])')||el.matches('.xffilm');
 el.addEventListener('pointerenter',function(){cur.textContent=plays?'Play':'View';cur.classList.add('on')});
 el.addEventListener('pointerleave',function(){cur.classList.remove('on')});
 if(plays)el.addEventListener('click',function(e){if(e.target.closest('[data-v],a,button'))return;b.click()})});
$$('[data-v]').forEach(function(b){b.addEventListener('pointerenter',function(){cur.textContent='Play'});b.addEventListener('pointerleave',function(){var p=b.closest('.fxfilm');if(p&&p.querySelector('a[href]:not([data-v])')&&!p.matches('.xffilm'))cur.textContent='View'})});
addEventListener('pointermove',function(e){cur.style.setProperty('--cx',e.clientX+'px');cur.style.setProperty('--cy',e.clientY+'px')},{passive:true});

/* 8. magnetic buttons */
$$('.btn,.xplay,.xchip,.xsend').forEach(function(b){b.classList.add('fxmag');
 b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px '+((e.clientY-r.top-r.height/2)*.25).toFixed(1)+'px'});
 b.addEventListener('pointerleave',function(){b.style.translate=''})});
})();
