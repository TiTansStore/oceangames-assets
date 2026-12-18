/* ===== og-dnv v1 2026-12-18: «بدون دينوفو» على صورة كروت ألعاب دينوفو ===== */
(function(){try{
  var DNV={"1420040330":1,"1711730235":1,"979148857":1,"872096069":1,"663388256":1,"2057495412":1,"1673926063":1,"1312052534":1};
  var CSS='.og-dnv-img{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:22px 10px 8px;background:linear-gradient(to top,rgba(10,20,35,.82),rgba(10,20,35,0));color:#fff;font-size:13px;font-weight:700;line-height:1.2;display:flex;align-items:center;gap:5px;border-radius:0 0 12px 12px;pointer-events:none}.og-dnv-img svg{width:15px;height:15px;flex:none}';
  var SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  function css(){if(document.getElementById('og-dnv-css'))return;var s=document.createElement('style');s.id='og-dnv-css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
  function run(){
    css();
    var cards=document.querySelectorAll('custom-salla-product-card, salla-product-card');
    for(var i=0;i<cards.length;i++){
      var c=cards[i];if(c.querySelector('.og-dnv-img'))continue;
      var a=c.querySelector('a[href]');var m=a&&(a.getAttribute('href')||'').match(/\/p(\d+)/);
      if(!m||!DNV[m[1]])continue;
      var im=c.querySelector('.s-product-card-image');if(!im)continue;
      var t=document.createElement('div');t.className='og-dnv-img';t.innerHTML=SVG+'<span>بدون دينوفو</span>';im.appendChild(t);
    }
  }
  var tm=null;function later(){if(tm)return;tm=setTimeout(function(){tm=null;run();},200);}
  function start(){run();if('MutationObserver' in window){new MutationObserver(later).observe(document.body,{childList:true,subtree:true});}}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
}catch(e){}})();
