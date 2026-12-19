/* ===== og-pre v1 2026-12-19: شريط أصفر «طلب مسبق» مع عداد فوق صورة ألعاب الطلب المسبق ===== */
(function(){try{
  var PRE={"532944116":"2027-02-10T00:00:00+03:00"};
  var CSS='.og-pre{position:absolute;left:0;right:0;top:0;z-index:3;background:#FFC928;color:#1d1700;text-align:center;line-height:1.3;padding:6px 8px 7px;pointer-events:none;border-radius:12px 12px 0 0}.og-pre b{display:block;font-size:14px;font-weight:700}.og-pre span{display:block;font-size:12px;font-weight:500}.og-pre bdi{font-variant-numeric:tabular-nums}.og-pre--lg{padding:10px 12px 11px;border-radius:8px 8px 0 0}.og-pre--lg b{font-size:20px}.og-pre--lg span{font-size:15px}';
  function css(){if(document.getElementById('og-pre-css'))return;var s=document.createElement('style');s.id='og-pre-css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
  function pad(n){return (n<10?'0':'')+n;}
  function left(t){var s=Math.floor((Date.parse(t)-Date.now())/1000);return s>0?s:0;}
  function txt(t){var s=left(t),d=Math.floor(s/86400);s%=86400;return 'تفتح بعد '+d+' يوم <bdi dir="ltr">'+pad(Math.floor(s/3600))+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60)+'</bdi>';}
  function band(t,lg){var b=document.createElement('div');b.className='og-pre'+(lg?' og-pre--lg':'');b.setAttribute('data-t',t);b.innerHTML='<b>طلب مسبق</b><span>'+txt(t)+'</span>';return b;}
  function run(){
    css();
    var cards=document.querySelectorAll('custom-salla-product-card, salla-product-card');
    for(var i=0;i<cards.length;i++){
      var c=cards[i];if(c.querySelector('.og-pre'))continue;
      var a=c.querySelector('a[href]');var m=a&&(a.getAttribute('href')||'').match(/\/p(\d+)/);
      if(!m||!PRE[m[1]]||!left(PRE[m[1]]))continue;
      var im=c.querySelector('.s-product-card-image');if(!im)continue;
      im.appendChild(band(PRE[m[1]],false));
    }
    var pm=location.pathname.match(/\/p(\d+)/);
    if(pm&&PRE[pm[1]]&&left(PRE[pm[1]])){
      var sl=document.querySelector('salla-slider.image-slider');var box=sl&&sl.parentElement;
      if(box&&!box.querySelector(':scope > .og-pre')){if(getComputedStyle(box).position==='static')box.style.position='relative';box.appendChild(band(PRE[pm[1]],true));}
    }
  }
  function tick(){var b=document.querySelectorAll('.og-pre[data-t]');for(var i=0;i<b.length;i++){var t=b[i].getAttribute('data-t');if(!left(t)){b[i].parentNode.removeChild(b[i]);continue;}var sp=b[i].querySelector('span');if(sp)sp.innerHTML=txt(t);}}
  var tm=null;function later(){if(tm)return;tm=setTimeout(function(){tm=null;run();},200);}
  function start(){run();setInterval(tick,1000);if('MutationObserver' in window){new MutationObserver(later).observe(document.body,{childList:true,subtree:true});}}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
}catch(e){}})();
