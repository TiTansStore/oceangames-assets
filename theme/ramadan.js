(function(){
'use strict';
var B='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@cefe6d4dca7611d182b01fd7f7cfd67bd981c88b/ramadan/';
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
