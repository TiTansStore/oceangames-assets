/* ==========================================================================
   2026-11-29: بانر العرض داخل المكان المحجوز (CLS)
   الـCSS يحجز مكان البانر من أول تحميل (.app-inner > .nav-header::after).
   هذا الكود يحط البانر في نفس المكان المحجوز (آخر عنصر في .nav-header بعد
   .sub-nav-header)، والحجز يتقفل في نفس اللحظة، فما تنزل شبكة المنتجات.
   لو ما انحط البانر لأي سبب يقفل الحجز عشان ما يبقى فراغ.
   الأقسام: نفس الأرقام اللي في الـCSS. لإضافة قسم: أضف رقمه هنا وفي الـCSS.
   الكود القديم (v0.3.7) يقدر يبقى: لو حط البانر قبل هذا، هذا يشوفه ويتركه.
   ========================================================================== */
(function () {
  'use strict';
  var OG_OFFER_CATS = ['365938331', '219985613'];
  var BN = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@194216a9fa031fdfb1c9cc5375e7daa2cb32b19d/promo/offline-offer-banner-v2-';
  var ALT = 'عرض الثانية علينا: ضيف لعبتين أوفلاين للسلة والأرخص بينهم تجيك مجاناً. العرض على ألعاب الأوفلاين فقط وما يشمل البكجات';

  function catId() {
    var l = document.querySelector('salla-products-list[source="product.index"][source-value]');
    if (l) return l.getAttribute('source-value') || '';
    var m = (location.pathname || '').match(/\/c(\d+)(?:\/|$)/);
    return m ? m[1] : '';
  }
  function isOfferCat() { return OG_OFFER_CATS.indexOf(catId()) !== -1; }
  function slot() {
    var t = document.getElementById('page-main-title');
    return (t && t.closest('.nav-header')) || document.querySelector('.app-inner > .nav-header');
  }
  function build() {
    var wrap = document.createElement('div');
    wrap.className = 'container og-offer-bn';
    wrap.style.marginTop = '16px';
    wrap.style.padding = '0';
    var pic = document.createElement('picture');
    var s = document.createElement('source');
    s.media = '(max-width: 767px)';
    s.srcset = BN + 'mob.webp';
    s.width = 1080;
    s.height = 980;
    var img = document.createElement('img');
    img.src = BN + 'desk.webp';
    img.width = 2400;
    img.height = 933;
    img.decoding = 'async';
    img.alt = ALT;
    img.style.display = 'block';
    img.style.width = '100%';
    img.style.height = 'auto';
    pic.appendChild(s);
    pic.appendChild(img);
    wrap.appendChild(pic);
    return wrap;
  }
  function place() {
    try {
      if (!isOfferCat()) return;
      if (document.querySelector('.og-offer-bn')) return;
      var head = slot();
      if (!head) return;
      /* المكان المحجوز هو آخر الـnav-header، فنحط البانر هناك */
      head.appendChild(build());
    } catch (e) { /* تجاهل */ }
  }
  function closeIfEmpty() {
    try {
      if (!isOfferCat() || document.querySelector('.og-offer-bn')) return;
      var head = slot();
      if (head) head.classList.add('og-offer-off');
    } catch (e) { /* تجاهل */ }
  }
  place();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place, { once: true });
  setTimeout(place, 1500);
  setTimeout(closeIfEmpty, 4000);
})();
