/* === og-live-extra: نافذة اللعبة الثانية علينا (للرجوع: امسح من هنا لاخر الملف) === */
/* نافذة "اللعبة الثانية علينا": تطلع لما تنضاف لعبة او بكج اوفلاين للسلة.
   الحساب كله من رد السلة نفسه (نفس عرض سلة "لعبة اوفلاين والثانية بلاش")، فما توعد العميل بشي ما ينحسب له.
   PICKS: العاب مفردة داخلة في تصنيف "عرض 1+1"، والاسعار والصور والتوفر تنجاب من المتجر وقت الفتح. */
(function(){
'use strict';
if(/\/(cart|checkout|payments?|thank|orders?|login)(\/|$|\?)/.test(location.pathname))return;
var G='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@dc9b6cfe913eb1b1c4a64d7ea6d3b6e2f0233bef/promo/gift-case.webp',G2='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@dc9b6cfe913eb1b1c4a64d7ea6d3b6e2f0233bef/promo/gift-win.webp',ALL='/offline-games/c365938331';
/* ما تطلع لها النافذة: بكج اوشن (فيه كل الالعاب اصلا) */
var NO={1940328167:1},pick=0;
var PICKS=[1034698475,1673994218,547900117,1319956741,1058291939,979148857,770344825,260660724,1711730235,986583940,831674322,872096069,1365696704,298271437,2067785509,1724874433];
var S='ogx_free',box=null,cache=null,anchor=0,lastF=null;
function off(i){return !NO[+i.product_id]&&(/أوفلاين|المحاكاة/.test(i.category||'')||/أوفلاين/.test(i.product_name||'')||/OFFLINE/.test(i.product_sku||''))}
function calc(c){var P=0,F=0,free=[],paid=[];(c&&c.items||[]).forEach(function(i){if(!off(i))return;var q=+i.quantity||1,p=+i.product_price||0,f=i.offer&&i.offer.is_free&&p?Math.min(q,Math.round((p*q-(+i.total||0))/p)):0;F+=f;P+=q-f;if(f)free.push(i);if(q-f>0)paid.push(i)});return{P:P,F:F,free:free,paid:paid,open:P-F}}
function getF(){if(lastF!==null)return lastF;try{return +sessionStorage.getItem(S)||0}catch(e){return 0}}
function setF(n){lastF=n;try{sessionStorage.setItem(S,n)}catch(e){}}
function short(n){return String(n||'').split('|')[0].replace(/\s*[-–—]\s*حساب.*$/,'').trim()}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function img(p){return typeof p.image==='string'?p.image:(p.image&&p.image.url)||p.product_image||''}
function money(n){return String(Math.round(n*100)/100)+' ريال'}
function path(u){try{return new URL(u,location.href).pathname}catch(e){return u}}
function base(){var m=location.hostname==='salla.sa'&&location.pathname.match(/^\/[^\/]+/);return m?m[0]:''}
var X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
function shell(){
 if(box)return box;
 var d=document.createElement('div');d.className='ogx';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','اللعبة الثانية علينا');
 d.innerHTML='<div class="ogx__bg"></div><div class="ogx__card" tabindex="-1"><img class="ogx__gift" src="'+G+'" alt="" width="116" height="164"><button type="button" class="ogx__x" aria-label="اغلاق">'+X+'</button><div class="ogx__top"><p class="ogx__h" role="heading" aria-level="2"></p><p class="ogx__p"></p></div><div class="ogx__body"></div></div>';
 document.body.appendChild(d);
 d.querySelector('.ogx__bg').addEventListener('click',close);d.querySelector('.ogx__x').addEventListener('click',close);
 d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-x]');if(t){e.preventDefault();close();return}var a=e.target.closest&&e.target.closest('a[href]');if(a&&path(a.href)===location.pathname){e.preventDefault();close()}});
 document.addEventListener('keydown',key,true);
 box=d;d.offsetWidth;d.classList.add('is-on');document.body.classList.add('ogx-lock');
 try{d.querySelector('.ogx__card').focus({preventScroll:true})}catch(e){}
 return d;
}
function key(e){if(!box)return;if(e.key==='Escape'){close();return}
 if(e.key==='Tab'){var f=[].slice.call(box.querySelectorAll('button,a[href]')).filter(function(n){return n.offsetParent});if(!f.length)return;var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}}
function close(){if(!box)return;var d=box;box=null;d.classList.remove('is-on');document.body.classList.remove('ogx-lock');document.removeEventListener('keydown',key,true);setTimeout(function(){d.remove()},320)}
function load(){if(cache)return Promise.resolve(cache);return salla.product.api.fetch({source:'selected',source_value:PICKS,per_page:20}).then(function(r){var m={};(r.data||[]).forEach(function(p){m[+p.id]=p});cache=PICKS.map(function(i){return m[i]}).filter(function(p){return p&&p.is_available!==false&&!p.is_out_of_stock&&+p.price>0});return cache})}
function prompt(c,st,id){
 var it=st.paid.filter(function(i){return +i.product_id===+id})[0]||st.paid[st.paid.length-1];anchor=+it.product_price||0;
 var d=shell(),b=d.querySelector('.ogx__body');
 d.querySelector('.ogx__h').innerHTML='اللعبة الثانية <b>علينا</b>';
 d.querySelector('.ogx__p').textContent='ضفت '+short(it.product_name)+'، اختر لعبتك الثانية مجانا';
 var foot='<div class="ogx__f"><a class="is-p" href="'+base()+ALL+'">شوف كل الألعاب</a><a href="'+base()+'/cart">روح للسلة</a></div>';
 b.innerHTML='<div class="ogx__r"><div class="ogx__list" data-lenis-prevent>'+'<i class="ogx__sk"></i>'.repeat(4)+'</div><button type="button" class="ogx__n" aria-label="العاب اكثر" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button></div>'+foot;
 load().then(function(L){
  if(box!==d)return;var inC={};c.items.forEach(function(i){inC[+i.product_id]=1});
  L=L.filter(function(p){return !inC[+p.id]&&+p.price<=anchor+.001}).slice(0,8);
  var l=b.querySelector('.ogx__list');if(!L.length){l.parentNode.remove();return}
  l.innerHTML=L.map(function(p){return '<button type="button" class="ogx__g" data-id="'+p.id+'"><img src="'+esc(img(p))+'" alt="" loading="lazy" width="148" height="148"><strong>'+esc(short(p.name))+'</strong><span>اخترها مجانا</span></button>'}).join('');
  var nx=b.querySelector('.ogx__n'),ck=function(){nx.hidden=l.scrollWidth-l.clientWidth-Math.abs(l.scrollLeft)<12};ck();l.addEventListener('scroll',ck,{passive:true});nx.addEventListener('click',function(){l.scrollBy({left:-Math.max(300,l.clientWidth*.7),behavior:'smooth'})});
  l.addEventListener('click',function(e){var g=e.target.closest('.ogx__g');if(!g||d.classList.contains('is-busy'))return;d.classList.add('is-busy');g.setAttribute('aria-busy','true');
   var er=b.querySelector('.ogx__e');er&&er.remove();pick=+g.dataset.id;
   Promise.resolve(salla.cart.api.addItem({id:+g.dataset.id,quantity:1})).catch(function(){pick=0;note('ما انضافت، جرب لعبة ثانية')}).then(function(){d.classList.remove('is-busy');g.removeAttribute('aria-busy')})});
 }).catch(function(){var l=b.querySelector('.ogx__r');l&&l.remove()});
}
function note(t){var r=box&&box.querySelector('.ogx__r');if(!r)return;var o=box.querySelector('.ogx__e');o&&o.remove();var p=document.createElement('p');p.className='ogx__e';p.setAttribute('role','status');p.textContent=t;r.insertAdjacentElement('afterend',p)}
/* حماية: لو اختار لعبة من النافذة وما انحسبت مجانا، تنشال وما يدفع شي ما توقعه */
function undo(it){var g=box&&box.querySelector('.ogx__g[data-id="'+(+it.product_id)+'"]');salla.cart.api.deleteItem(it.id);g&&g.remove();note('هذي اللعبة ما تدخل في العرض مع طلبك، جرب غيرها')}
function win(c,st,id){
 var f=st.free.filter(function(i){return +i.product_id===+id})[0]||st.free[st.free.length-1];
 var p=st.paid.filter(function(i){return +i.product_id!==+f.product_id}).sort(function(a,b){return (+b.product_id===+id)-(+a.product_id===+id)})[0];
 var d=shell(),b=d.querySelector('.ogx__body'),im=function(i){return esc(i.product_image||'')};
 d.querySelector('.ogx__gift').src=G2;
 d.querySelector('.ogx__h').innerHTML='مبروك، لعبتك الثانية <b>علينا</b>';
 d.querySelector('.ogx__p').textContent='وفرت '+money(+f.product_price||0);
 b.innerHTML='<div class="ogx__w">'+(p?'<div><img src="'+im(p)+'" alt=""><strong>'+esc(short(p.product_name))+'</strong><em>'+money(+p.product_price)+'</em></div>':'')+'<div class="is-free"><img src="'+im(f)+'" alt=""><strong>'+esc(short(f.product_name))+'</strong><em>مجانا</em></div></div><div class="ogx__f"><a class="is-p" href="'+base()+'/cart">كمل طلبك</a><button type="button" data-x>كمل تسوق</button></div>';
 var card=d.querySelector('.ogx__card'),C=['#FFC820','#2FA4F5','#fff','#0F80DB','#F7A823'];
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(var i=0;i<34;i++){var s=document.createElement('i'),a=-Math.PI*(.08+.84*Math.random()),r=120+Math.random()*230;s.className='ogx__c';s.style.cssText='background:'+C[i%5]+';--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r*.75+190*Math.random())+'px;--r:'+Math.round(Math.random()*900-450)+'deg;animation-delay:'+(Math.random()*.18).toFixed(2)+'s';card.appendChild(s);setTimeout(function(n){n.remove()},1900,s)}
}
function added(res,id){try{
 var c=res&&res.data&&res.data.cart;if(!c||!c.items)return;var it=c.items.filter(function(i){return +i.product_id===+id})[0];var st=calc(c),pf=getF(),w=pick===+id;pick=0;setF(st.F);
 if(!it||!off(it))return;
 if(st.F>pf)win(c,st,id);else if(w)undo(it);else if(st.open>0)prompt(c,st,id);
}catch(e){}}
function start(){salla.cart.event.onItemAdded(added);if(salla.cart.event.onUpdated)salla.cart.event.onUpdated(function(c){if(c&&c.items&&!box)setTimeout(function(){if(!box)setF(calc(c).F)},900)});new Image().src=G;new Image().src=G2}
var n=0,t=setInterval(function(){if(window.salla&&salla.cart&&salla.cart.event&&salla.cart.event.onItemAdded&&salla.product&&salla.product.api){clearInterval(t);start()}else if(++n>80)clearInterval(t)},250);
})();
