/* x1: homepage project filters, client wall toggle, brief form */
(function(){
var d=document;
/* project filters */
var chips=d.querySelector('.xchips'),cards=[].slice.call(d.querySelectorAll('.xgrid .xcard'));
if(chips){chips.addEventListener('click',function(e){var b=e.target.closest('.xchip');if(!b)return;var k=b.dataset.k;
 cards.forEach(function(c){var cats=(c.dataset.cat||'').split(' ');c.hidden=!(k==='all'||cats.indexOf(k)>-1||cats.indexOf('all')>-1)});
 chips.querySelectorAll('.xchip').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 d.documentElement.classList.toggle('flt',k!=='all')})}
/* clients: first 24, then all 50 */
var btn=d.getElementById('xshowall'),wall=d.getElementById('xwall');
if(btn&&wall){btn.addEventListener('click',function(){var all=!wall.classList.contains('all');wall.classList.toggle('all',all);btn.setAttribute('aria-expanded',all);btn.textContent=all?'Show fewer clients':'Show all 50 clients'})}
/* brief form: opens WhatsApp with the brief filled in */
var f=d.getElementById('xbrief');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=true;
 ['name','brief'].forEach(function(n){var el=f.elements[n];var bad=!el.value.trim();el.setAttribute('aria-invalid',bad);if(bad&&ok){el.focus();ok=false}});
 var note=d.getElementById('xnote');if(!ok){if(note)note.textContent='Please add your name and a short brief.';return}
 var v=function(n){return f.elements[n].value.trim()};
 var msg='Hello ARMS, here is a project brief.\n\nName: '+v('name')+(v('company')?'\nCompany: '+v('company'):'')+'\nMaking: '+v('kind')+'\n\nBrief: '+v('brief');
 window.open('https://wa.me/201207776619?text='+encodeURIComponent(msg),'_blank','noopener');
 if(note)note.textContent='WhatsApp opened with your brief. Press send there to reach us.'})}
})();
