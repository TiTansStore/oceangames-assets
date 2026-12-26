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
