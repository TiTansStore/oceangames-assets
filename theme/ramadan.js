(function(){
'use strict';
var B='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@8f9801ba5127383ff7fd6a15fad38770946eab9a/ramadan/';
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function orn(k,x,l,w,o){o=o||{};var m={f:'fanous',b:'fanous-blue',m:'moon',s:'star'}[k];
 return '<i class="rm-o'+(k==='f'?' rm-o--f':k==='b'?' rm-o--f rm-o--b':'')+(o.cls?' '+o.cls:'')+'" style="--x:'+x+';--l:'+l+'px;--w:'+w+'px;--c:'+(k==='m'?.592:.5)+';--t:'+(o.t||5)+'s;--a:'+(o.a||2.6)+'deg;--in:'+(o.i||0)+'s;--dl:-'+(o.d||0)+'s"><span><img src="'+B+m+'.webp" alt="" width="'+w+'"></span></i>'}
function hero(){var h=document.querySelector('.og-hero');if(!h)return;
 var w=h.clientWidth,s,k=w>=1100?'a':w>=700?'b':'c',o=h.querySelector('.rm-hang');
 if(o){if(o.getAttribute('data-k')===k)return;o.remove()}
 if(w>=1100)s=[['s','2.2%',46,34,{t:4.2,i:.1}],['f','5.4%',26,64,{t:5.6,i:.25,d:2}],['s','52.4%',34,26,{t:4,i:.55}],['b','55.9%',74,70,{t:5.8,i:.4,d:1}],['m','60.4%',10,50,{t:4.8,i:.6,d:3}],['s','90.5%',26,28,{t:3.9,i:.7}],['f','96.4%',52,72,{t:6,i:.5,d:2.4}]];
 else if(w>=700)s=[['f','5%',18,50,{i:.1}],['s','12%',34,24,{i:.3,t:4}],['b','47%',10,42,{i:.3,t:5.4}],['m','89%',6,40,{i:.45,t:4.6}],['s','96%',22,22,{i:.55,t:4.1}]];
 else s=[['f','8%',8,34,{i:.1}],['s','18%',26,17,{i:.3,t:4}],['m','83%',10,36,{i:.35,t:4.6}],['b','94%',20,30,{i:.2,t:5.6}]];
 if(!h.querySelector('.rm-sky'))h.insertBefore(el('<div class="rm-sky"></div>'),h.firstChild);
 h.appendChild(el('<div class="rm-hang" data-k="'+k+'">'+s.map(function(q){return orn.apply(0,q)}).join('')+'</div>'));
}
function run(){try{hero()}catch(e){}}
var z;addEventListener('resize',function(){clearTimeout(z);z=setTimeout(run,200)});
run();var n=0,t=setInterval(function(){run();if(++n>40)clearInterval(t)},250);
})();
/* نافذة تهنئة رمضان + كود الخصم */
(function(){
'use strict';
var B='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@8f9801ba5127383ff7fd6a15fad38770946eab9a/ramadan/',CODE='RAMADAN10',KEY='og_rm_pop2';
/* تظهر للزوار بس وقت صلاحية الكود (توقيت السعودية). لو غيرت تاريخ الكوبون في سلة غيره هنا */
var FROM=Date.parse('2027-02-07T12:00:00+03:00'),TO=Date.parse('2027-03-10T12:00:00+03:00');
var q=/[?&]preview=true/.test(location.search),top_=true;try{top_=window.top===window}catch(e){top_=false}
var pv=q||!top_||/\/theme\/\d+\/edit/.test(location.pathname);
if(/\/(cart|checkout|payments?|thank|orders?|profile|wishlist|login|notifications)(\/|$|\?)/.test(location.pathname))return;
var now=Date.now();
if(!pv&&(now<FROM||now>TO))return;
/* تطلع لحالها مرة وحدة بس لكل زائر، وبعدها من علامة الفانوس فوق */
var seen=false;try{seen=!!localStorage.getItem(KEY)}catch(e){try{seen=!!sessionStorage.getItem(KEY)}catch(x){}}
function load(s){return new Promise(function(r){var i=new Image();i.onload=i.onerror=r;i.src=B+s})}
function orn(k,x,l,w,o){var m={f:'fanous',b:'fanous-blue',m:'moon',s:'star'}[k];return '<i class="rm-o'+(k==='f'?' rm-o--f':k==='b'?' rm-o--f rm-o--b':'')+'" style="--x:'+x+';--l:'+l+'px;--w:'+w+'px;--c:'+(k==='m'?.592:.5)+';--t:'+o.t+'s;--a:'+(o.a||2.4)+'deg;--in:'+o.i+'s;--dl:-'+(o.d||0)+'s"><span><img src="'+B+m+'.webp" alt="" width="'+w+'"></span></i>'}
var CP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="3"/><path d="M15.5 8.5V6.5a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2"/></svg>',
OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
function open(){
 if(document.querySelector('.rmp'))return;
 var w=innerWidth,h=innerHeight,s,bw=Math.min(450,w*.9,(h-(h<=540?20:130))*.704),e=bw/2;
 if(w>=760)s=[['s','calc(50% - '+(e+168)+'px)',Math.round(h*.12),30,{t:4.1,i:.25}],['f','calc(50% - '+(e+92)+'px)',Math.round(h*.2),96,{t:5.6,i:.1,d:2}],['b','calc(50% + '+(e+92)+'px)',Math.round(h*.3),84,{t:5.9,i:.2,d:1}],['s','calc(50% + '+(e+166)+'px)',Math.round(h*.08),26,{t:4.4,i:.35}]];
 else{var g=Math.max(0,(h-bw/.704-62)/2),L=Math.round(g+bw*.06);s=[['f','11%',Math.max(6,L-12),42,{t:5.4,i:.15,d:2}],['s','25%',Math.max(4,Math.round(g*.45)),18,{t:4,i:.3}],['s','74%',Math.max(4,Math.round(g*.3)),16,{t:4.3,i:.35}],['b','89%',Math.max(6,L-2),38,{t:5.8,i:.2,d:1}]]}
 var d=document.createElement('div');d.className='rmp';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','تهنئة رمضان وكود خصم 10%');
 d.innerHTML='<div class="rmp__bg"></div><div class="rm-hang">'+s.map(function(a){return orn.apply(0,a)}).join('')+'</div>'+
 '<div class="rmp__box" tabindex="-1"><img class="rmp__fr" src="'+B+'arch.webp" alt=""><i class="rmp__sky"></i><div class="rmp__moon"><img src="'+B+'moon.webp" alt=""></div><div class="rmp__in">'+
 '<div class="rmp__h" style="--i:0"><img src="'+B+'mubarak.webp" alt="مبارك عليكم الشهر"></div>'+
 '<div class="rmp__d" style="--i:6"><span>الله يجعلنا واياكم<br>من صوامه وقوامه</span></div><div class="rmp__o" style="--i:7"><i></i></div>'+
 '<div class="rmp__g" style="--i:8"><span>هديتنا لك خصم <b>10%</b> على طلبك</span></div><div class="rmp__c" style="--i:9"><span>'+CODE+'</span></div>'+
 '<button type="button" class="rmp__b" style="--i:10"><span>'+CP+'نسخ الكود</span></button><div class="rmp__n" style="--i:11" aria-live="polite"><span>مرة وحدة لكل عميل، طول شهر رمضان</span></div></div></div>'+
 '<button type="button" class="rmp__x" aria-label="اغلاق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>';
 document.body.appendChild(d);
 /* القفل على body مو html: كود لينيس في المتجر يدخل في حلقة لا نهائية لو انقفل html */
 var root=document.body,last=document.activeElement,box=d.querySelector('.rmp__box'),btn=d.querySelector('.rmp__b'),x=d.querySelector('.rmp__x'),note=d.querySelector('.rmp__n span'),done=false;
 function close(){var tg=document.querySelector('.rmp-btn i');if(tg&&tg.offsetParent&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var a=box.getBoundingClientRect(),t=tg.getBoundingClientRect();box.style.transition='transform .5s cubic-bezier(.5,0,.75,.3),opacity .5s ease-in';box.style.transform='translate('+Math.round(t.left+t.width/2-a.left-a.width/2)+'px,'+Math.round(t.top+t.height/2-a.top-a.height/2)+'px) scale(.06)';box.style.opacity='.15';setTimeout(function(){tg.parentNode.classList.remove('is-hit');tg.offsetWidth;tg.parentNode.classList.add('is-hit')},430)}
  d.classList.remove('is-on');root.classList.remove('rmp-lock');document.removeEventListener('keydown',key,true);setTimeout(function(){d.remove()},560);try{last&&last.focus&&last.focus({preventScroll:true})}catch(e){}}
 function key(ev){if(ev.key==='Escape'){close();return}if(ev.key==='Tab'){ev.preventDefault();(document.activeElement===btn?x:btn).focus()}}
 function copied(){btn.querySelector('span').innerHTML=OK+'تم نسخ الكود';note.textContent='حطه في خانة كود الخصم وانت تدفع';
  if(!done){done=true;for(var i=0;i<14;i++){var p=document.createElement('i'),a=Math.PI*2*i/14,r=24+Math.random()*20;p.className='rmp__p';p.style.cssText='top:112em;--dx:'+(Math.cos(a)*r*1.25).toFixed(1)+'em;--dy:'+(Math.sin(a)*r*.8).toFixed(1)+'em;--r:'+Math.round(Math.random()*240-120)+'deg';box.appendChild(p);setTimeout(function(n){n.remove()},1000,p)}}}
 function copy(){function old(){var t=document.createElement('textarea');t.value=CODE;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0;font-size:16px';d.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();copied()}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(CODE).then(copied,old);else old()}
 btn.addEventListener('click',copy);x.addEventListener('click',close);d.querySelector('.rmp__bg').addEventListener('click',close);
 d.addEventListener('click',function(ev){if(ev.target===d)close()});
 document.addEventListener('keydown',key,true);
 d.offsetWidth;d.classList.add('is-on');root.classList.add('rmp-lock');try{box.focus({preventScroll:true})}catch(e){}
 try{localStorage.setItem(KEY,String(Date.now()))}catch(e){try{sessionStorage.setItem(KEY,'1')}catch(x){}}
}
function mark(){
 if(document.querySelector('.rmp-btn'))return true;
 var b=document.createElement('button');b.type='button';b.className='rmp-btn header-btn';b.setAttribute('aria-label','كود خصم رمضان');b.setAttribute('title','كود خصم رمضان');
 b.innerHTML='<span>كود رمضان</span><i><img src="'+B+'fanous.webp" alt="" width="17" height="40"></i>';
 b.addEventListener('click',function(){Promise.all(['arch.webp','mubarak.webp','moon.webp'].map(load)).then(open)});
 return put(b)}
function put(b){b=b||document.querySelector('.rmp-btn');if(!b)return false;
 var s=document.querySelector('.header-container .search-btn'),m=document.querySelector('.header-container .mburger');
 if(innerWidth<768&&m){if(m.nextSibling!==b)m.parentNode.insertBefore(b,m.nextSibling);return true}
 if(s){if(s.previousSibling!==b)s.parentNode.insertBefore(b,s);return true}
 return false}
addEventListener('resize',function(){put()});
var k=0,mt=setInterval(function(){if(mark()&&k>8||++k>40)clearInterval(mt)},250);mark();
if(seen)return;
function go(){Promise.all(['arch.webp','mubarak.webp','moon.webp','fanous.webp'].map(load)).then(function(){setTimeout(open,350)})}
if(document.readyState==='complete')setTimeout(go,500);else addEventListener('load',function(){setTimeout(go,500)});
})();
/* نافذة "اللعبة الثانية علينا": تطلع لما تنضاف لعبة او بكج اوفلاين للسلة.
   الحساب كله من رد السلة نفسه (نفس عرض سلة "لعبة اوفلاين والثانية بلاش")، فما توعد العميل بشي ما ينحسب له.
   PICKS: العاب مفردة داخلة في تصنيف "عرض 1+1"، والاسعار والصور والتوفر تنجاب من المتجر وقت الفتح. */
(function(){
'use strict';
if(/\/(cart|checkout|payments?|thank|orders?|login)(\/|$|\?)/.test(location.pathname))return;
var G='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@dc9b6cfe913eb1b1c4a64d7ea6d3b6e2f0233bef/promo/gift-case.webp',G2='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@dc9b6cfe913eb1b1c4a64d7ea6d3b6e2f0233bef/promo/gift-win.webp',ALL='/offline-games/c365938331';
/* ما تطلع لها النافذة: بكج اوشن (فيه كل الالعاب) وبكج تومب رايدر (مو داخل عرض سلة) */
var NO={1940328167:1,1334615336:1},pick=0;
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
