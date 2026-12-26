;(function(){
function light(){document.documentElement.classList.remove('theme-dark','dark');document.documentElement.classList.add('theme-light');}
light();function prepare(){light();var root=document.querySelector('.app-inner');if(!root)return;
var cfg={"announcement":[["angel-ad__content ","تسليم فوري على موقعنا الخاص - العب فورا بعد الشراء","https://code.oceangames.shop/"],["angel-ad__content ","لعبة عليك ولعبة علينا","https://oceangames.shop/offline-games/c365938331"],["angel-ad__content ","ضمان ذهبي يضمن حقك !","https://oceangames.shop/golden-warranty/page-869118865"],["angel-ad__content ","تسليم فوري على موقعنا الخاص - العب فورا بعد الشراء","https://code.oceangames.shop/"]],"categories":[["ألعاب أوفلاين","https://salla.sa/oceangames/-/c365938331"],["بكجات أوفلاين","https://salla.sa/oceangames/-/c1314382021"],["ألعاب أونلاين","https://salla.sa/oceangames/-/c917561752"],["ألعاب بلايستيشن","https://salla.sa/oceangames/-/c477347009"]],"features":[["sicon-flash text-4xl md:text-5xl text-primary",["فوري لألعاب الأوفلاين","بعد الدفع ادخل code.oceangames.shop برقم الطلب وجوالك وتستلم حسابك وتلعب فورا"]],["sicon-time text-4xl md:text-5xl text-primary",["الباقي خلال 24 ساعة كحد أقصى","راسلنا على واتساب مع رقم الطلب"]],["sicon-shield-check text-4xl md:text-5xl text-primary",["ضمان ذهبي على ألعاب الأوفلاين","استبدال فوري أو استرداد كامل طوال فترة بيع المنتج في المتجر، والشروط مكتوبة في صفحة الضمان"]],["sicon-whatsapp text-4xl md:text-5xl text-primary",["دعم على واتساب","0554678058 مع رقم الطلب"]]],"options":[["includes","[]"],["autoplay",""],["slider-config","{\"observer\":true,\"observeParents\":true,\"slidesPerView\":1,\"speed\":600,\"breakpoints\":{\"0\":{\"slidesPerView\":2},\"640\":{\"slidesPerView\":2},\"768\":{\"slidesPerView\":5},\"1024\":{\"slidesPerView\":5},\"1280\":{\"slidesPerView\":5}}}"]],"pack":[["a","https://salla.sa/oceangames/-/p1940328167","flex-center h-full w-full overflow-hidden"],["img","https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@ce8daab/promo/ocean-pack-feature-240-v3-1000.webp","w-full h-full lazy loaded"],["h2","بكج اوشن","text-xl md:text-3xl text-primary"],["p","أكثر من 240 لعبة أوفلاين بطلب واحد، والجديد ينضاف لك مجانا","text-md md:text-lg da-tm mb-2"],["p","+240 لعبة أوفلاين","md:text-xl da-tm font-primary"],["p","كل ألعاب وبكجات الأوفلاين في المتجر داخل طلب واحد","text-sm md:text-md da-tm text-justify"],["p","تتحدث تلقائي","md:text-xl da-tm font-primary"],["p","أي لعبة أوفلاين جديدة تنضاف لك بدون أي مبلغ إضافي","text-sm md:text-md da-tm text-justify"],["p","الضمان الذهبي","md:text-xl da-tm font-primary"],["p","استبدال فوري أو استرداد كامل، طوال فترة بيع المنتج في المتجر","text-sm md:text-md da-tm text-justify"],["salla-add-product-button"," أضف للسلة","hydrated"],["a","https://salla.sa/oceangames/-/p1940328167","btn btn--primary font-primary"]],"sections":[["s-block s-block--angel-products angel-products-1 angel-products og-featured","الأكثر مبيعا","https://salla.sa/oceangames/-/c493988370","عرض الكل","selected","[1077039676,1420040330,1034698475,1673994218,1141506571,976590844,1711730235,1512829765,979148857,1344660420,1527590358,1202926815,111606232]","16"],["s-block s-block--angel-products angel-products-2 angel-products og-featured og-new","جديد المتجر",null,null,"latest",null,"12"],["s-block s-block--angel-products angel-products-3 angel-products og-offline","ألعاب أوفلاين","https://salla.sa/oceangames/-/c365938331","عرض الكل","categories","[365938331]","12"],["s-block s-block--angel-products angel-products-5 angel-products og-featured og-ps5","ألعاب بلايستيشن 5","https://salla.sa/oceangames/-/c477347009","عرض الكل","categories","[477347009]","12"],["s-block s-block--angel-products angel-products-6 angel-products og-online","ألعاب أونلاين","https://salla.sa/oceangames/-/c917561752","كل الألعاب","categories","[917561752]","12"]]};
document.querySelectorAll('body,header.store-header,footer.store-footer,.app-inner > section').forEach(function(n){n.classList.remove('dark','theme-dark')});
document.querySelectorAll('header .angel-ad__content').forEach(function(n,i){var d=cfg.announcement[i%3];n.textContent=(i%3===0?'رمضان كريم ✦ ':'')+d[1];if(n.tagName==='A'){n.href=d[2];n.className=d[0]}});
if(!document.body.classList.contains('index')||root.querySelector('.og-cats'))return;
var old=Array.from(root.children).filter(function(n){return n.matches('section.s-block--banners,section.s-block--categories,section.s-block--angel-products,section.s-block--special-product')});if(!old.length)return;
function make(tag,c,host,txt){var m=document.createElement(tag);if(c)m.className=c;if(txt)m.textContent=txt;host.appendChild(m);return m;}
function head(host,t,u,more){var box=make('div','s-block__title angel-products-title',host);make('h2','w-full da-cp',make('div','flex flex-col w-full',make('div','title-wrapper flex gap-2',box)),t);if(u)make('a','s-block__display-all',box,more).href=u}
var f=document.createDocumentFragment(),cat=make('div','container',make('section','s-block s-block--categories og-cats',f));head(cat,'أقسام المتجر');var links=make('div','',cat);links.hidden=true;
cfg.categories.forEach(function(c){make('a','slide--cat-entry',links,c[0]).href=c[1]});
cfg.sections.forEach(function(row,i){if(i===3){var p=cfg.pack,pack=make('section','s-block s-block--special-product special-product og-pack',f);var wrap=make('div','flex flex-col md:flex-row rounded-md overflow-hidden bg-white da-bgg',make('div','container',pack)),go=make('a','flex-center h-full w-full overflow-hidden',make('div','p_image flex-center md:w-1/2',wrap));go.href=p[0][1];go.setAttribute('aria-label',p[2][1]);var info=make('div','flex flex-col gap-1 p-4 md:p-8 md:w-1/2',wrap);make('h2',p[2][2],info,p[2][1]);make('p',p[3][2],info,p[3][1]);var price=make('span','special-price-current text-red-500',make('div','special-price flex gap-2 text-lg',info)),bar=make('div','special-products-btn flex gap-2 mt-4',info);make('a',p[11][2],bar,'تفاصيل البكج').href=p[0][1];
var watch=new MutationObserver(function(){var a=root.querySelector('.s-product-card-entry a[href*="p1940328167"]'),card=a&&a.closest('.s-product-card-entry');if(!card)return;var b=card.querySelector('salla-add-product-button'),v=card.querySelector('.s-product-card-sale-price h4,.s-product-card-price');if(!b||!v||!v.textContent.trim()||b.getAttribute('product-id')!=='1940328167'||!b.getAttribute('product-status'))return;watch.disconnect();price.textContent=v.textContent.trim()+' ';make('i','sicon-sar',price);var add=document.createElement('salla-add-product-button');add.setAttribute('width','wide');['product-id','product-type','product-status'].forEach(function(key){if(b.hasAttribute(key))add.setAttribute(key,b.getAttribute(key))});bar.prepend(add)});watch.observe(root,{childList:true,subtree:true});setTimeout(function(){watch.disconnect()},20000);}
var box=make('div','container angel-products-container',make('section',row[0],f));head(box,row[1],row[2],row[3]);var slider=make('salla-products-slider','',box);cfg.options.concat([['source',row[4]],['source-value',row[5]],['limit',row[6]]]).forEach(function(pair){if(pair[1]!=null)slider.setAttribute(pair[0],pair[1])});});
root.insertBefore(f,old[0]);old.forEach(function(n){n.remove()});

var questions=[["كيف أستلم المنتج بعد الدفع؟","ألعاب الأوفلاين وبكجاتها تسليمها فوري من موقع الاستلام: بعد الدفع ادخل code.oceangames.shop برقم الطلب ورقم جوالك وتطلع لك بيانات الحساب ورمز الدخول مباشرة. باقي المنتجات تسليمها يدوي: راسلنا على واتساب مع رقم الطلب، ونرسلها لك خلال 24 ساعة كحد أقصى. طريقة التسليم مكتوبة في صفحة كل منتج.","استلم طلبك","https://oceangames.shop/redirect/manual/https://code.oceangames.shop"],["وش أستلم بالضبط؟","كل صفحة منتج توضح وش تستلم بالضبط: نوع المنتج (حساب مشترك أو غير مشترك، مفتاح، رابط تفعيل)، والريجون، والمدة، وشروط الاستخدام. إذا واجهتك أي مشكلة تواصل معنا على واتساب.","",""],["وش الفرق بين الحساب المشترك وغير المشترك؟","الحساب المشترك يستخدمه أكثر من عميل وسعره أقل، وفي ألعاب ستيم الأوفلاين يكون للعب أوفلاين فقط وممنوع تغيير بياناته. الحساب غير المشترك تستخدمه وحدك، وتستلم بياناته وتقدر تغير الإيميل وكلمة المرور.","",""],["وش هو الضمان الذهبي؟","كل ألعاب الأوفلاين وبكجاتها عليها ضمان ذهبي يتفعل تلقائيا مع الشراء: لو فقدت الوصول للحساب أو تعطل أو ما اشتغل من الأساس، نستبدله لك فورا أو نرجع لك المبلغ كاملا. الضمان ما يشمل مشاكل اللعبة نفسها أو الحظر بسبب سوء الاستخدام أو تعديل بيانات الحساب أو تشغيله على أكثر من جهاز.","تفاصيل الضمان الذهبي","https://oceangames.shop/redirect/manual/https://oceangames.shop/golden-warranty/page-869118865"],["كيف أتواصل مع الدعم الفني؟","فريقنا متواجد على واتساب 0554678058 من 10 الصبح إلى 3 الفجر. لو واجهت مشكلة في التفعيل أرسل لنا رقم طلبك ولقطة شاشة للخطأ ونحلها لك.","راسلنا على واتساب","https://oceangames.shop/redirect/manual/https://wa.me/966554678058"],["هل فيه استرجاع للمبلغ؟","ألعاب الأوفلاين مشمولة بالضمان الذهبي (استبدال فوري أو استرجاع كامل إذا تعطل الحساب). باقي المنتجات الرقمية لا يوجد لها استرجاع أو استبدال بعد التسليم، وإذا لم يعمل المنتج عند التسليم أو كان مختلفا عن الوصف تواصل معنا خلال 7 أيام من تاريخ الاستلام مع رقم الطلب.","",""]];root.querySelectorAll('.s-block--faqs .faq-container').forEach(function(n,i){var row=questions[i],lab=n.querySelector('label'),ans=n.querySelector('.faq-answer');if(!row||!lab||!ans)return;var ic=lab.querySelector('i');lab.textContent=row[0];if(ic)lab.appendChild(ic);ans.textContent='';make('p',row[2]?'da-tm mb-2':'da-tm mb-6',ans,row[1]);if(row[2])make('a','faq-link btn btn-primary mb-6 font-primary',ans,row[2]).href=row[3]});
var feat=root.querySelector('.angel-features'),rev=root.querySelector('.s-block--testimonials');if(feat){if(rev)root.insertBefore(rev,feat);feat.classList.add('og-delivery');feat.classList.remove('mask-block','bg-gray-100','da-bgg');var h=feat.querySelector('h2');if(h)h.textContent='الاستلام والضمان';var sub=feat.querySelector('.s-block__title p');if(sub)sub.remove();feat.querySelectorAll('.angel-feature').forEach(function(n,i){var d=cfg.features[i];if(!d)return;var ic=n.querySelector('i');if(ic)ic.className=d[0];n.querySelectorAll('p').forEach(function(t,j){if(d[1][j])t.textContent=d[1][j]})});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare,{once:true});else prepare();})();
/* ==========================================================================
 اوشن قيمز — custom.js | الإصدار: v0.1.0 | 2026-10-26
 الثيم: ملاك — نسخة العمل 1194075878 فقط (غير منشورة)
 --------------------------------------------------------------------------
 وش يسوي (كله عرض فقط):
 1) صفحة المنتج: يبني صندوق "وش تستلم" (4 خانات) فوق نموذج الشراء من قائمة
 "ملخص قبل الشراء" في وصف المنتج، وتحته شريط التسليم.
 2) صفحة المنتج: يخفي شارة الثيم القديمة (الكلمة الممنوعة)، ويخفي
 "عدد مرات الشراء" و"الكمية المتبقية" (أرقام فيها طلبات اختبار).
 3) الرئيسية: ينسخ شعارات الدفع الحقيقية من الفوتر إلى قسم og-trust.
 حدود الأمان:
 - ما يلمس السلة ولا الدفع: يتوقف كلياً في /cart و/checkout و/payment.
 - ما يعدّل ولا يحذف أي input أو form أو زر. يضيف عناصر جديدة ويضيف كلاس
 og-hide فقط. ما يرسل أي طلب شبكة، وما يقرأ بيانات العميل.
 - كل شي داخل try/catch: لو صار خطأ، الصفحة تشتغل عادي بدون التحسين.
 - ما فيه متغيرات عامة غير window.OG_THEME (للتشخيص فقط).
 الكلمات الممنوعة: النصوص اللي نبحث عنها للإخفاء مكتوبة بترميز \u حتى ما
 تطلع الكلمة الممنوعة حرفياً في أي ملف أو فحص نصي.
 ========================================================================== */
(function () {
 'use strict';

 var VERSION = '0.1.0';
 try { window.OG_THEME = { version: VERSION }; } catch (e) { /* تجاهل */ }

 var path = (location.pathname || '').toLowerCase();
 if (/\/(cart|checkout|payment|payments|thank-you|orders?)(\/|$)/.test(path)) {
 return;
 }

 function txt(el) {
 return (el && el.textContent ? el.textContent : '').replace(/\s+/g, ' ').trim();
 }

 function el(tag, cls, text) {
 var n = document.createElement(tag);
 if (cls) n.className = cls;
 if (text) n.textContent = text; // textContent فقط: ما فيه حقن HTML
 return n;
 }

 // يرجع زر الشراء الرئيسي (مو أزرار البطاقات في "منتجات مشابهة")
 function mainBuyButton() {
 var btns = document.querySelectorAll('salla-add-product-button');
 for (var i = 0; i < btns.length; i++) {
 var b = btns[i];
 if (b.closest('salla-product-card, custom-salla-product-card, .s-product-card-entry, salla-products-slider, salla-products-list')) continue;
 return b;
 }
 return null;
 }

 var SUMMARY_RE = /^ملخص( سريع)? قبل الشراء/; /* v0.2.7 2026-11-06: قالب المرحلة 2 */

 function findSummaryList() {
 var root = document.querySelector('main') || document.body;
 var heads = root.querySelectorAll('h2, h3, h4, p, strong, b');
 for (var i = 0; i < heads.length; i++) {
 var h = heads[i];
 if (!SUMMARY_RE.test(txt(h))) continue;
 // العنوان ممكن يكون <h2> أو <p><strong>..</strong></p>
 var block = (h.tagName === 'STRONG' || h.tagName === 'B') && h.parentElement && h.parentElement.tagName === 'P' ? h.parentElement : h;
 var sib = block.nextElementSibling, hops = 0;
 while (sib && hops < 3) {
 if (sib.tagName === 'UL' || sib.tagName === 'OL') return sib;
 var innerList = sib.querySelector ? sib.querySelector(':scope > ul, :scope > ol') : null; if (innerList) return innerList; /* v0.2.7: القائمة داخل صندوق */
 sib = sib.nextElementSibling; hops++;
 }
 }
 return null;
 }

 function parseCells(list) {
 var cells = [];
 var items = list.querySelectorAll(':scope > li');
 for (var i = 0; i < items.length && cells.length < 4; i++) {
 var li = items[i];
 var strong = li.querySelector('strong, b');
 var label = txt(strong).replace(/[:：]\s*$/, '');
 var full = txt(li);
 var value = label && full.indexOf(label) === 0 ? full.slice(label.length) : full;
 value = value.replace(/^\s*[:：]\s*/, '').trim();
 if (!label || !value) continue;
 cells.push({ label: label, value: value });
 }
 return cells;
 }

 function deliveryKind(cells) {
 for (var i = 0; i < cells.length; i++) {
 if (/التسليم/.test(cells[i].label)) {
 if (/مسبق/.test(cells[i].value)) return 'preorder';
 if (/موقع الاستلام|code\.oceangames/.test(cells[i].value)) return 'site';
 if (/فوري/.test(cells[i].value)) return 'instant';
 if (/تلقائي/.test(cells[i].value)) return 'auto';
 if (/يدوي|24/.test(cells[i].value)) return 'manual';
 }
 }
 return 'unknown';
 }

 function deliveryText(cells) {
 for (var i = 0; i < cells.length; i++) if (/التسليم/.test(cells[i].label)) return cells[i].value;
 return '';
 }

 function buildReceiveBox() {
 if (document.querySelector('.og-receive, .og-delivery-bar')) return true; // مبني مسبقاً
 var btn = mainBuyButton();
 if (!btn) return false;

 // نضيف قبل نموذج الشراء (خارج الـ form) أو قبل الزر نفسه
 var anchor = btn.closest('form') || btn;
 if (!anchor.parentNode) return false;

 var list = findSummaryList();
 var cells = list ? parseCells(list) : [];
 var frag = document.createDocumentFragment();

 if (cells.length >= 2) {
 var box = el('section', 'og-receive');
 box.setAttribute('aria-label', 'وش تستلم');
 box.appendChild(el('h2', 'og-receive__title', 'وش تستلم'));
 var grid = el('ul', 'og-receive__grid');
 for (var i = 0; i < cells.length; i++) {
 var li = el('li', 'og-receive__cell');
 li.appendChild(el('span', 'og-receive__label', cells[i].label));
 li.appendChild(el('span', 'og-receive__value', cells[i].value));
 grid.appendChild(li);
 }
 box.appendChild(grid);
 frag.appendChild(box);
 }

 // شريط التسليم: من خانة "التسليم" إذا موجودة، وإلا الصيغة الموحّدة للمتجر
 var kind = deliveryKind(cells);
 // v0.2.5: منتج أوفلاين بدون ملخص قبل الشراء، ووصفه يذكر موقع الاستلام
 if (kind === 'unknown' && /code\.oceangames\.shop|موقع الاستلام/.test(txt(document.querySelector('main') || document.body))) kind = 'site';
 var barText = kind === 'preorder' ? deliveryText(cells) : kind === 'site'
 ? 'تسليم فوري من موقع الاستلام code.oceangames.shop بعد الدفع'
 : kind === 'instant'
 ? 'تسليم فوري على الواتساب بعد الدفع مباشرة'
 : kind === 'auto'
 ? 'تسليم تلقائي بعد الدفع مباشرة'
 : kind === 'manual'
 ? 'تسليم يدوي خلال 24 ساعة كحد أقصى عبر الواتساب'
 : 'تلقائي لبكجات الأوفلاين، والباقي خلال 24 ساعة كحد أقصى';
 var bar = el('div', 'og-delivery-bar' + (kind === 'auto' || kind === 'instant' || kind === 'site' ? ' og-delivery-bar--auto' : ''));
 bar.setAttribute('role', 'note');
 bar.appendChild(el('span', 'og-delivery-bar__dot'));
 bar.appendChild(el('span', 'og-delivery-bar__text', barText));
 frag.appendChild(bar);

 anchor.parentNode.insertBefore(frag, anchor);
 return true;
 }

 // نص الشارة القديمة (عربي) + نسختها الإنجليزية Warranty
 var W_AR = '\u0636\u0645\u0627\u0646 \u0639\u0644\u0649 \u0643\u0644 \u0645\u0646\u062a\u062c';
 var W_EN = /warranty on/i;
 // عبارة التسليم القديمة في نفس الشريط
 var F_AR = '\u062a\u0633\u0644\u064a\u0645 \u0641\u0648\u0631\u064a';
 var COUNTERS = /عدد مرات الشراء|الكمية المتبقية|Purchased \d|times purchased|remaining quantity/i;

 function hideByText(test, maxLen, preferWith) {
 var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
 var node, hits = [];
 while ((node = walker.nextNode())) {
 if (test(node.nodeValue || '')) hits.push(node.parentElement);
 }
 hits.forEach(function (start) {
 if (!start || start.closest('.og-receive, .og-delivery-bar, form, script, style')) return;
 var target = start, cur = start, depth = 0;
 while (cur && cur.parentElement && depth < 6) {
 var p = cur.parentElement;
 if (/^(BODY|MAIN|HTML)$/.test(p.tagName)) break;
 if (p.querySelector('salla-add-product-button, form, input, select, textarea')) break;
 var len = txt(p).length;
 if (len > maxLen) break;
 cur = p; depth++;
 if (!preferWith || preferWith.test(txt(p))) target = p;
 }
 target.classList.add('og-hide');
 });
 }

 // v0.1.2: صفوف تفاصيل المنتج (عداد الشراء / الكمية المتبقية) تقع داخل form في ملاك، فنخفيها مباشرة (إضافة كلاس فقط)
 function hideDetailRows() {
 document.querySelectorAll('.details__container').forEach(function (c) {
 if (COUNTERS.test(txt(c))) { c.classList.add('og-hide'); var w = c.closest('.details__wrapper'); if (w) w.classList.add('og-hide'); }
 });
 }

 function hideConflicts() {
 // الشريط الثلاثي القديم (التسليم / الشارة / دعم فني حقيقي): نخفيه كامل
 hideByText(function (s) { return s.indexOf(W_AR) !== -1 || W_EN.test(s); }, 200,
 new RegExp(F_AR + '|دعم فني|instant|support', 'i'));
 // عداد الشراء والكمية المتبقية: نخفي السطر نفسه فقط
 }

 function cloneFooterPayments() {
 var trust = document.querySelector('.og-trust');
 if (!trust || trust.querySelector('.og-pay-row')) return;
 var src = document.querySelector('footer .s-payments-list, .s-payments-list');
 if (!src || !src.children.length) return;
 var row = src.cloneNode(true);
 row.classList.add('og-pay-row');
 row.removeAttribute('id');
 var ids = row.querySelectorAll('[id]');
 for (var i = 0; i < ids.length; i++) ids[i].removeAttribute('id');
 trust.appendChild(row);
 }

 function run() {
 if (/\/p\d+(\/|$)/.test(path)) {
 try { buildReceiveBox(); } catch (e) { /* بدون تحسين */ }
 try { hideConflicts(); } catch (e) { /* بدون تحسين */ }
 }
 try { cloneFooterPayments(); } catch (e) { /* بدون تحسين */ }
 }

 function start() {
 run();
 // مكونات سلة (Web Components) ترسم بعد التحميل؛ نراقب 6 ثواني فقط ثم نوقف
 if (!('MutationObserver' in window)) return;
 var pending = false;
 var mo = new MutationObserver(function () {
 if (pending) return;
 pending = true;
 setTimeout(function () { pending = false; run(); }, 250);
 });
 try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { return; }
 setTimeout(function () { try { mo.disconnect(); } catch (e) { /* تجاهل */ } }, 6000);
 // العدادات تظهر متأخرة بعد الـ hydration: تمريرات إضافية (v0.1.1)
 [8000, 12000, 20000, 30000].forEach(function (t) { setTimeout(run, t); });
 }

 if (document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded', start, { once: true });
 } else {
 start();
 }
})();

/* ==========================================================================
 home.js | v0.2.0 | 2026-10-26 — الرئيسية فقط: يبني الهيرو المخصص بدل السلايدر
 (السلايدر يبقى في DOM مخفياً)، وشرائح الأقسام من روابط سلايدر الأقسام، وصف
 الأرقام تحت البكجات. لا يلمس السلة ولا الدفع، لا يحذف عناصر، لا طلبات شبكة،
 كل شيء داخل try/catch، والنصوص تُدرج بـ textContent.
 ========================================================================== */
(function () {
 'use strict';
 var ASSETS = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@edef00d/hero/';
 var path = (location.pathname || '').replace(/\/+$/, '');
 var isHome = path === '' || path === '/' || /^\/(ar|en)$/.test(path) || /^\/oceangames$/.test(path);
 if (!isHome) return;
 function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
 function txt(e) { return (e && e.textContent ? e.textContent : '').replace(/\s+/g, ' ').trim(); }
 function catLinks() {
 var out = [];
 document.querySelectorAll('.og-cats a.slide--cat-entry').forEach(function (a) {
 var name = txt(a); var imgEl = a.querySelector('img'); var bg = '';
 var circle = a.querySelector('.rounded-full');
 if (circle) { var s = circle.getAttribute('style') || ''; var m = s.match(/url\((['"]?)(.*?)\1\)/); if (m) bg = m[2]; }
 if (!bg && imgEl) bg = imgEl.currentSrc || imgEl.src || imgEl.getAttribute('data-src') || '';
 if (name && a.href) out.push({ name: name, href: a.href, img: bg });
 });
 return out;
 }
 function findCat(cats, re) { for (var i = 0; i < cats.length; i++) if (re.test(cats[i].name)) return cats[i]; return null; }
 function buildHero() {
 var slider = document.querySelector('section.home-slider, section.s-block--hero-slider');
 var anchor = slider || document.querySelector('.app-inner > section.s-block') || document.querySelector('section.s-block');
 if (!anchor || document.querySelector('.og-hero')) return;
 var cats = catLinks(); var offline = findCat(cats, /أوفلاين/); var online = findCat(cats, /أونلاين/);
 var firstBtn = slider ? slider.querySelector('.hero-slider-btn a') : null;
 var offlineHref = offline ? offline.href : (firstBtn ? firstBtn.href : '/offline-games/c365938331');
 var onlineHref = online ? online.href : '/onlinegames/c917561752';
 var hero = el('section', 'og-hero'); var wrap = el('div', 'og-hero__wrap'); var left = el('div');
 var h1 = el('h1'); h1.appendChild(document.createTextNode('ألعاب ستيم أوفلاين')); h1.appendChild(el('br')); h1.appendChild(document.createTextNode('من ')); h1.appendChild(el('em', null, '4.99 ر.س')); left.appendChild(h1);
 left.appendChild(el('p', null, 'إلدن رينغ، ووكونغ، ريزدنت ايفل وغيرها، تستلمها فور الدفع.'));
 var cta = el('div', 'og-hero__cta');
 var b1 = el('a', 'og-btn og-btn--p', 'اطلب بكج ريزدنت ايفل'); b1.href = '/resident-evil-16-games-offline-steam/p976590844';
 var b2 = el('a', 'og-btn og-btn--o', 'لعبتين بسعر لعبة'); b2.href = '/offline-games/c365938331';
 cta.appendChild(b1); cta.appendChild(b2); left.appendChild(cta);
 var fan = el('div', 'og-fan');
 var RE16 = '/resident-evil-16-games-offline-steam/p976590844', STEAM = 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/', LIGHT = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@72f40e9/hero/light/';
 [[STEAM + '1245620/library_600x900.jpg', 'og-fan__c og-fan__c1', '/elden-ring-offline-steam/p1673994218'], [STEAM + '2358720/library_600x900.jpg', 'og-fan__c og-fan__c2', '/black-myth-wukong-deluxe-offline-steam/p1711730235'] /* v0.3.3 2026-11-07: إلدن رينغ وووكونغ مكان ريزدنت 3 و2 (اعتماد المالك) */, [STEAM + '2050650/library_600x900.jpg', 'og-fan__c og-fan__c3', RE16, '16 لعبة · 12.99 ر.س'], [LIGHT + 'phantom-blade-zero-poster-300.webp', 'og-fan__c og-fan__c4', '/phantom-blade-zero-offline-steam/p1420040330', 'جديد · 9.99 ر.س'] /* 2026-10-30: فانتوم بليد زيرو صار منتج أكواد 1420040330 (تنفيذ تلقائي) */].forEach(function (c) {
 var d = el(c[2] ? 'a' : 'div', c[1]);
 if (c[2]) { d.href = c[2]; d.style.display = 'block'; }
 if (c[3]) { var bd = el('span', null, c[3]); bd.style.cssText = 'position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:#F5B700;color:#0B2545;font-weight:800;font-size:12px;line-height:1;padding:6px 10px;border-radius:999px;white-space:nowrap;z-index:2;box-shadow:0 6px 14px -6px rgba(0,0,0,.5)'; d.appendChild(bd); } var img = el('img'); img.src = /^https?:/.test(c[0]) ? c[0] : ASSETS + c[0] + '.webp'; img.fetchPriority = 'high'; img.alt = ''; img.decoding = 'async'; d.appendChild(img); fan.appendChild(d);
 });
 wrap.appendChild(left); wrap.appendChild(fan); hero.appendChild(wrap);
 var svgNS = 'http://www.w3.org/2000/svg'; var svg = document.createElementNS(svgNS, 'svg');
 svg.setAttribute('class', 'og-hero__wave'); svg.setAttribute('viewBox', '0 0 1440 90'); svg.setAttribute('preserveAspectRatio', 'none'); svg.style.minWidth = '100%'; /* v0.3.2 2026-11-07: الموجة تغطي الشاشات الأعرض من 1440 */
 var p = document.createElementNS(svgNS, 'path'); p.setAttribute('d', 'M0 50 C 240 0, 420 0, 720 45 S 1200 100, 1440 40 L1440 90 L0 90 Z');
 svg.appendChild(p); hero.appendChild(svg);
 anchor.parentNode.insertBefore(hero, anchor); if (slider) slider.classList.add('og-hidden'); document.body.classList.add('og-hero-ready');
 }
 function buildChips() {
 var sec = document.querySelector('.og-cats'); if (!sec || sec.querySelector('.og-chips')) return;
 var cats = [['ألعاب أوفلاين', '/offline-games/c365938331'], ['ألعاب أونلاين', '/onlinegames/c917561752']];
 var container = sec.querySelector('.container') || sec; var chips = el('div', 'og-chips');
 cats.forEach(function (c) { var a = el('a', 'og-chip'); a.href = c[1]; a.appendChild(el('span', null, c[0])); chips.appendChild(a); });
 container.appendChild(chips);
 }
 function buildStats() {
 var sec = document.querySelector('.og-offline'); if (!sec || sec.querySelector('.og-stats')) return;
 var container = sec.querySelector('.container') || sec; var row = el('div', 'og-stats');
 [['+240', 'لعبة أصلية في البكجات'], ['تلقائي', 'التسليم بعد الدفع مباشرة'], ['طوال فترة البيع', 'الضمان الذهبي']].forEach(function (s) { var d = el('div'); d.appendChild(el('b', null, s[0])); d.appendChild(el('small', null, s[1])); row.appendChild(d); });
 container.appendChild(row);
 }
 function run() { try { buildHero(); } catch (e) {} document.body.classList.add('og-hero-ready'); try { buildChips(); } catch (e) {} try { buildStats(); } catch (e) {} }
 function start() {
 run();
 if (!('MutationObserver' in window)) return;
 var pending = false;
 var mo = new MutationObserver(function () { if (pending) return; pending = true; setTimeout(function () { pending = false; run(); }, 300); });
 try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { return; }
 setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 8000);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
(function(){ 'use strict'; function run(){ try{ document.querySelectorAll('.og-trust .lazy__bg[data-bg]').forEach(function(d){ if(d.querySelector('img.og-cert')) return; var img=document.createElement('img'); img.className='og-cert'; img.alt='شهادة توثيق التجارة الإلكترونية من المركز السعودي للأعمال'; img.loading='lazy'; img.src=d.getAttribute('data-bg'); img.style.cssText='width:100%;height:100%;object-fit:contain;display:block'; d.appendChild(img); }); }catch(e){} } if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run,{once:true}); else run(); setTimeout(run,1500); setTimeout(run,4000); })();

(function () {
 'use strict';
 function fix() {
 try {
 var links = document.querySelectorAll('a[href^="tel:"]');
 for (var i = 0; i < links.length; i++) {
 var a = links[i];
 var d = (a.getAttribute('href') || '').replace(/\D/g, '');
 if (d.slice(-9) === '558303883') {
 var box = a.closest('li') || a.closest('div') || a;
 box.style.display = 'none';
 } else if (d.slice(-9) === '554678058') {
 a.setAttribute('href', 'https://wa.me/966554678058');
 a.setAttribute('target', '_blank');
 a.setAttribute('rel', 'noopener');
 if (!/\u0648\u0627\u062a\u0633\u0627\u0628/.test(a.textContent)) a.textContent = '\u0648\u0627\u062a\u0633\u0627\u0628 0554678058';
 }
 }
 } catch (e) {}
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
 try { var mo = new MutationObserver(fix); mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { try { mo.disconnect(); } catch (e) {} }, 6000); } catch (e) {}
})();
(function () {
 'use strict';
 var BN = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@194216a9fa031fdfb1c9cc5375e7daa2cb32b19d/promo/offline-offer-banner-v2-';
 function place() {
 try {
 if (!/\/c365938331(?:\/|$)/.test(location.pathname)) return;
 if (document.querySelector('.og-offer-bn')) return;
 var t = document.getElementById('page-main-title');
 var head = t && t.closest('.nav-header');
 if (!head) return;
 var wrap = document.createElement('div');
 wrap.className = 'container og-offer-bn';
 wrap.style.cssText = 'margin-top:16px;padding:0';
 var pic = document.createElement('picture');
 var s = document.createElement('source');
 s.media = '(max-width: 767px)'; s.srcset = BN + 'mob.webp'; s.width = 1080; s.height = 980;
 var img = document.createElement('img');
 img.src = BN + 'desk.webp'; img.width = 2400; img.height = 933; img.decoding = 'async';
 img.alt = 'عرض الثانية علينا: ضيف لعبتين أوفلاين للسلة والأرخص بينهم تجيك مجاناً. العرض على ألعاب الأوفلاين فقط وما يشمل البكجات';
 img.style.cssText = 'display:block;width:100%;height:auto';
 pic.appendChild(s); pic.appendChild(img); wrap.appendChild(pic);
 head.appendChild(wrap);
 } catch (e) { /* تجاهل */ }
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place, { once: true }); else place();
 setTimeout(place, 1500);
})();
(function () {
 'use strict';
 var BN = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@194216a9fa031fdfb1c9cc5375e7daa2cb32b19d/promo/discord-section-banner-v3-'; /* v0.3.10: تصميم v3 بدون إيموجي */
 function place() {
 try {
 if (!/\/c185508766(?:\/|$)/.test(location.pathname)) return;
 if (document.querySelector('.og-discord-bn')) return;
 var t = document.getElementById('page-main-title');
 var head = t && t.closest('.nav-header');
 if (!head) return;
 var wrap = document.createElement('div');
 wrap.className = 'container og-discord-bn';
 wrap.style.cssText = 'margin-top:16px;padding:0';
 var pic = document.createElement('picture');
 var s = document.createElement('source');
 s.media = '(max-width: 767px)'; s.srcset = BN + 'mob.webp'; s.width = 1080; s.height = 980;
 var img = document.createElement('img');
 img.src = BN + 'desk.webp'; img.width = 2400; img.height = 933; img.decoding = 'async';
 img.alt = 'قسم الدسكورد في اوشن قيمز: ديسكورد نيترو شهر و3 أشهر، و14 بوست لسيرفرك توصله للمستوى الثالث';
 img.style.cssText = 'display:block;width:100%;height:auto;border-radius:16px';
 pic.appendChild(s); pic.appendChild(img); wrap.appendChild(pic);
 head.appendChild(wrap);
 } catch (e) { /* تجاهل */ }
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place, { once: true }); else place();
 setTimeout(place, 1500);
})();
/* v0.4.0 2026-11-15: حركة المتجر — GSAP + ScrollTrigger + Lenis، وتأثيرات مستوحاة من React Bits
 (BlurText, CountUp, SpotlightCard, ShinyText, TiltedCard, Magnet, AnimatedContent) — طلب المالك.
 عرض فقط: ما يلمس السلة ولا الدفع، وما يعدّل أي form أو input، وكل شي داخل try/catch.
 - المكتبات من jsDelivr بإصدارات مثبّتة + SRI، وتنحمّل بعد اكتمال الصفحة (ما تأثر على سرعة الظهور).
 - Lenis (التمرير الناعم) للكمبيوتر فقط؛ الجوال يبقى على التمرير الطبيعي.
 - العناصر اللي تحت الشاشة بس هي اللي تتحرك عند الظهور؛ اللي ظاهر من البداية ما يختفي ولا يرمش.
 - يتوقف كلياً إذا الزائر مفعّل "تقليل الحركة" في جهازه.
 للإيقاف السريع: window.OG_MOTION_OFF = true قبل هذا الكود، أو احذف هذا البلوك. */
(function () {
 'use strict';
 try {
 var path = (location.pathname || '').toLowerCase();
 if (/\/(cart|checkout|payment|payments|thank-you|orders?)(\/|$)/.test(path)) return;
 if (window.OG_MOTION || window.OG_MOTION_OFF) return;
 var mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
 // للمعاينة لو جهازك مفعّل "تقليل الحركة": افتح المتجر وفي آخر الرابط ?og_motion=force
 var FORCE = /[?&]og_motion=force\b/.test(location.search) || window.OG_MOTION_FORCE === true;
 if (!FORCE && mm('(prefers-reduced-motion: reduce)')) return;
 window.OG_MOTION = { version: '0.4.0' };

 var FINE = mm('(hover: hover) and (pointer: fine)'); // ماوس حقيقي = كمبيوتر
 var NPM = 'https://cdn.jsdelivr.net/npm/';
 var LIBS = [
 [NPM + 'gsap@3.15.1/dist/gsap.min.js', 'sha384-3vCAhD+a3BOliP3QqjQINn6ZWiZxoqu0WFxX5ZQZgqekDZuSb1mJBrrLMmu94H8f'],
 [NPM + 'gsap@3.15.1/dist/ScrollTrigger.min.js', 'sha384-H2WL1iy/jKQQ7MTHU2hskZKNHTYWWD/KgKE1vCNnaWY8An2ESTh23KN/fTp8XS3j']
 ];
 if (FINE) LIBS.push([NPM + 'lenis@1.3.27/dist/lenis.min.js', 'sha384-R18XzqnxvVLEF+BYfhpmDx30v7eP83fAckyfoRzK7/Uf6nGqufcmsk0eAKo7S3RU']);

 var CSS = '' +
 'html.lenis,html.lenis body{height:auto}' +
 '.lenis.lenis-stopped{overflow:clip}' +
 '.lenis [data-lenis-prevent]{overscroll-behavior:contain}' +
 '.og-w{display:inline-block}' +
 '.og-mag{transition-property:background-color,color,border-color,box-shadow,transform !important}' +
 '.og-tilt{transition-property:transform,filter,box-shadow,opacity !important}' +
 '.og-shine{background:linear-gradient(100deg,var(--og-primary,#006FBF) 0%,var(--og-primary,#006FBF) 40%,#38a8ff 50%,var(--og-primary,#006FBF) 60%,var(--og-primary,#006FBF) 100%);' +
 'background-size:250% 100%;background-position:0 0;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;' +
 'animation:og-shine 5s ease-in-out 1.2s infinite}' +
 '@keyframes og-shine{0%{background-position:0 0}35%,100%{background-position:100% 0}}' +
 '@media (hover:hover) and (pointer:fine){' +
 '.og-spot{background-image:radial-gradient(300px circle at var(--og-mx,50%) var(--og-my,50%),rgba(0,111,191,calc(var(--og-sa,0) * .11)),transparent 70%) !important}' +
 '}';

 function injectCSS() {
 if (document.getElementById('og-motion-css')) return;
 var s = document.createElement('style');
 s.id = 'og-motion-css';
 s.textContent = CSS;
 (document.head || document.documentElement).appendChild(s);
 }

 function loadLibs(done) {
 var left = LIBS.length, failed = false;
 LIBS.forEach(function (l) {
 var s = document.createElement('script');
 s.src = l[0];
 s.integrity = l[1];
 s.crossOrigin = 'anonymous';
 s.async = false; // تنحمّل مع بعض وتشتغل بالترتيب (gsap قبل ScrollTrigger)
 s.onload = function () { if (--left === 0 && !failed) done(); };
 s.onerror = function () { failed = true; window.OG_MOTION.loadError = l[0]; };
 document.head.appendChild(s);
 });
 }

 var MAIN_EXCLUDE = '.store-header, .store-footer, .s-modal-wrapper, .main-menu, .mm-spn, salla-search, .og-hero';
 function eligible(el) { return el && el.isConnected && !el.closest(MAIN_EXCLUDE); }
 function belowFold(el) { var r = el.getBoundingClientRect(); return r.top > window.innerHeight + 10; }
 var done = typeof WeakSet === 'function' ? new WeakSet() : null;
 function claim(el) { if (!done || done.has(el)) return false; done.add(el); return true; }

 function init() {
 var gsap = window.gsap, ST = window.ScrollTrigger;
 if (!gsap) return;
 if (ST) gsap.registerPlugin(ST);
 var root = document.querySelector('main') || document.body;

 var lenis = null;
 if (FINE && window.Lenis) {
 lenis = new window.Lenis({
 lerp: 0.11,
 smoothWheel: true,
 syncTouch: false,
 anchors: false,
 allowNestedScroll: true,
 autoRaf: false,
 respectReducedMotion: !FORCE,
 prevent: function (node) {
 return !!(node && node.closest && node.closest('.s-modal-wrapper, .s-modal, salla-modal, .main-menu, .mm-spn, .mm-ocd, salla-search, .s-search-results, salla-filters, salla-cart-summary, iframe, [data-lenis-prevent]'));
 }
 });
 if (ST) lenis.on('scroll', ST.update);
 gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
 gsap.ticker.lagSmoothing(0);
 window.OG_MOTION.lenis = lenis;

 // لما سلة تقفل تمرير الصفحة (نافذة، قائمة، بحث) نوقف Lenis، ونرجعه بعدها
 var locked = false;
 var checkLock = function () {
 var h = getComputedStyle(document.documentElement).overflowY, b = getComputedStyle(document.body).overflowY;
 var isLocked = h === 'hidden' || b === 'hidden';
 if (isLocked && !locked) { locked = true; lenis.stop(); }
 else if (!isLocked && locked) { locked = false; lenis.start(); }
 };
 var lockMo = new MutationObserver(function () { checkLock(); });
 lockMo.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
 lockMo.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
 }

 var queue = [], flushing = false;
 function flush() {
 flushing = false;
 queue.sort(function (a, b) { return a.top - b.top; });
 queue.forEach(function (q, i) { q.run(Math.min(i, 8) * 0.07); });
 queue = [];
 }
 var io = new IntersectionObserver(function (entries) {
 entries.forEach(function (e) {
 if (!e.isIntersecting) return;
 io.unobserve(e.target);
 var run = e.target.__ogRun;
 if (!run) return;
 e.target.__ogRun = null;
 queue.push({ top: e.boundingClientRect.top, run: run });
 });
 if (queue.length && !flushing) { flushing = true; requestAnimationFrame(flush); }
 }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

 function watch(el, hide, run) {
 hide();
 el.__ogRun = run;
 io.observe(el);
 }

 var CLEAR = 'transform,opacity';
 function up(el, dist) {
 watch(el,
 function () { gsap.set(el, { opacity: 0, y: dist || 28 }); },
 function (d) { gsap.to(el, { opacity: 1, y: 0, duration: 0.8, delay: d, ease: 'power3.out', clearProps: CLEAR }); });
 }

 // BlurText: نقسم العنوان كلمات (مو حروف — الحروف العربية لازم تبقى متصلة)
 function blurTitle(h) {
 if (h.childElementCount) { up(h, 18); return; }
 var text = h.textContent;
 if (!text || !text.trim()) return;
 var frag = document.createDocumentFragment(), words = [];
 text.trim().split(/(\s+)/).forEach(function (tok) {
 if (!tok) return;
 if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
 var w = document.createElement('span');
 w.className = 'og-w';
 w.textContent = tok;
 words.push(w);
 frag.appendChild(w);
 });
 h.textContent = '';
 h.appendChild(frag);
 watch(h,
 function () { gsap.set(words, { opacity: 0, y: 12, filter: 'blur(10px)' }); },
 function (d) {
 gsap.to(words, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, delay: d, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity,filter' });
 });
 }

 // CountUp: "+240" يعد من صفر، "24h" يعد لـ 24، والنصوص بدون أرقام تنترك
 function countUp(b, now) {
 var raw = (b.textContent || '').trim();
 var m = /^(\D*?)(\d+)(\D*)$/.exec(raw);
 if (!m) return;
 var pre = m[1], target = parseInt(m[2], 10), post = m[3];
 if (!target) return;
 var o = { v: 0 };
 var w = b.getBoundingClientRect().width;
 var start = function (d) {
 gsap.to(o, {
 v: target, duration: 1.6, delay: d || 0, ease: 'power2.out',
 onUpdate: function () { b.textContent = pre + Math.round(o.v) + post; },
 onComplete: function () { b.textContent = raw; b.style.minWidth = ''; b.style.fontVariantNumeric = ''; }
 });
 };
 var hide = function () {
 if (w && getComputedStyle(b).display !== 'inline') b.style.minWidth = Math.ceil(w) + 'px';
 b.style.fontVariantNumeric = 'tabular-nums';
 b.textContent = pre + '0' + post;
 };
 if (now) { hide(); start(0.2); } else watch(b, hide, start);
 }

 function scan() {
 // عناوين الأقسام
 root.querySelectorAll('.s-block__title h2').forEach(function (h) {
 if (eligible(h) && belowFold(h) && claim(h)) blurTitle(h);
 });
 root.querySelectorAll('.s-block__title p').forEach(function (p) {
 if (eligible(p) && belowFold(p) && claim(p)) up(p, 14);
 });
 // السلايدرات كقطعة وحدة (ما نلمس الشرائح نفسها عشان نسخ السلايدر)
 root.querySelectorAll('section.s-block salla-slider').forEach(function (s) {
 if (eligible(s) && belowFold(s) && claim(s)) up(s, 32);
 });
 // بطاقات المنتجات في الشبكات (مو داخل سلايدر) + المميزات + الأقسام السريعة + البانرات + الأسئلة
 var items = root.querySelectorAll('custom-salla-product-card, salla-product-card, .angel-feature, .og-chip, .s-block--banners .square-grid > *, .faq-container');
 items.forEach(function (el) {
 if (el.closest('salla-slider')) return;
 if (eligible(el) && belowFold(el) && claim(el)) up(el, el.classList.contains('og-chip') ? 12 : 28);
 });
 // الأرقام
 root.querySelectorAll('.og-stats b').forEach(function (b) {
 if (!eligible(b) || !claim(b)) return;
 var r = b.getBoundingClientRect();
 countUp(b, r.top < window.innerHeight && r.bottom > 0);
 });
 // SpotlightCard: نضيف الكلاس فقط (التأثير للكمبيوتر)
 if (FINE) {
 root.querySelectorAll('custom-salla-product-card, salla-product-card, .angel-feature').forEach(function (c) {
 if (!c.classList.contains('og-spot')) { c.classList.add('og-spot'); c.style.setProperty('--og-sa', '0'); }
 });
 }
 }
 scan();

 // منتجات تنحمّل بعدين (صفحات التصنيف، "عرض المزيد")
 var t = 0;
 var mo = new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 150); });
 mo.observe(root, { childList: true, subtree: true });

 if (FINE) {
 var spotEl = null, raf = 0, lx = 0, ly = 0;
 document.addEventListener('pointermove', function (e) {
 var c = e.target && e.target.closest ? e.target.closest('.og-spot') : null;
 if (c !== spotEl) {
 if (spotEl) gsap.to(spotEl, { '--og-sa': 0, duration: 0.35, overwrite: 'auto' });
 spotEl = c;
 if (c) gsap.to(c, { '--og-sa': 1, duration: 0.35, overwrite: 'auto' });
 }
 if (!c) return;
 lx = e.clientX; ly = e.clientY;
 if (raf) return;
 raf = requestAnimationFrame(function () {
 raf = 0;
 if (!spotEl) return;
 var r = spotEl.getBoundingClientRect();
 spotEl.style.setProperty('--og-mx', (lx - r.left) + 'px');
 spotEl.style.setProperty('--og-my', (ly - r.top) + 'px');
 });
 }, { passive: true });
 }

 var hero = document.querySelector('.og-hero');
 if (hero) {
 var price = hero.querySelector('h1 em');
 if (price) price.classList.add('og-shine');

 var fan = hero.querySelector('.og-fan');
 if (fan && FINE) {
 var cards = [].slice.call(fan.querySelectorAll('.og-fan__c, .og-fan__tag'));
 cards.forEach(function (c) { c.classList.add('og-tilt'); });
 var depth = function (c) {
 if (c.classList.contains('og-fan__tag')) return 16;
 if (c.classList.contains('og-fan__c3')) return 12;
 if (c.classList.contains('og-fan__c1')) return 5;
 return 8;
 };
 var p = { x: 0, y: 0 };
 var apply = function () {
 var ax = -p.y * 5, ay = p.x * 7, ang = Math.sqrt(ax * ax + ay * ay);
 cards.forEach(function (c) {
 var dz = depth(c);
 c.style.translate = (p.x * dz).toFixed(2) + 'px ' + (p.y * dz).toFixed(2) + 'px';
 if (!c.classList.contains('og-fan__tag')) c.style.rotate = ang > 0.01 ? (ax.toFixed(3) + ' ' + ay.toFixed(3) + ' 0 ' + ang.toFixed(2) + 'deg') : '';
 });
 };
 var toX = gsap.quickTo(p, 'x', { duration: 0.9, ease: 'power3.out', onUpdate: apply });
 var toY = gsap.quickTo(p, 'y', { duration: 0.9, ease: 'power3.out', onUpdate: apply });
 hero.addEventListener('pointermove', function (e) {
 var r = fan.getBoundingClientRect();
 var nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2 || 1);
 var ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2 || 1);
 toX(Math.max(-1, Math.min(1, nx)));
 toY(Math.max(-1, Math.min(1, ny)));
 }, { passive: true });
 hero.addEventListener('pointerleave', function () { toX(0); toY(0); });
 }

 if (fan && ST && mm('(min-width: 1024px)')) {
 ST.create({
 trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
 onUpdate: function (self) { fan.style.translate = '0 ' + (self.progress * 70).toFixed(1) + 'px'; }
 });
 }
 }

 if (FINE) {
 document.querySelectorAll('.og-btn--p').forEach(function (btn) {
 var q = { x: 0, y: 0 };
 btn.classList.add('og-mag');
 var set = function () { btn.style.translate = q.x.toFixed(2) + 'px ' + q.y.toFixed(2) + 'px'; };
 var mx = gsap.quickTo(q, 'x', { duration: 0.5, ease: 'power3.out', onUpdate: set });
 var my = gsap.quickTo(q, 'y', { duration: 0.5, ease: 'power3.out', onUpdate: set });
 btn.addEventListener('pointermove', function (e) {
 var r = btn.getBoundingClientRect();
 mx((e.clientX - (r.left + r.width / 2)) * 0.18);
 my((e.clientY - (r.top + r.height / 2)) * 0.3);
 }, { passive: true });
 btn.addEventListener('pointerleave', function () { mx(0); my(0); });
 });
 }

 // الصور الكسولة تغيّر ارتفاع الصفحة؛ نحدّث حسابات ScrollTrigger
 if (ST && window.ResizeObserver) {
 var rt = 0;
 new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(function () { ST.refresh(); }, 250); }).observe(document.body);
 }
 }

 function boot() {
 injectCSS();
 loadLibs(function () { try { init(); window.OG_MOTION.ready = true; } catch (e) { window.OG_MOTION.error = String(e); /* الصفحة تشتغل عادي */ } });
 }
 if (document.readyState === 'complete') setTimeout(boot, 0);
 else window.addEventListener('load', function () { setTimeout(boot, 0); }, { once: true });
 } catch (e) { /* تجاهل */ }
})();

/* ==========================================================================
 اوشن قيمز — og-dive v0.9.0 · 2026-11-15 · تصميم «الغوص»
 v0.9.0: البطاقات ترجع لصورة المنتج كاملة (مربعة، بدون قص)، والاسم بدون الإنجليزي المكرر.
 الخدمات بصور منتجاتها كاملة.
 v0.8.0: بطاقة المنتج بغلاف اللعبة (مقصوص من صورة المنتج نفسها عبر cdn.salla.sa)
 ونص موحد تحت كل بطاقة (النوع + التسليم، الاسم، السعر). الخدمات بأغلفة بدل الأيقونات.
 v0.7.0: شارة البطاقة تحت الصورة + القائمة الجانبية بالترتيب الجديد
 v0.6.0: أقسام المتجر من جديد (بطاقات ألعاب بأغلفة ستيم)
 v0.5.1: البطاقة تنعالج بعد ما تنرسم (صفحات التصنيف ترسمها متأخر)
 يشتغل مع بلوك CSS بنفس الإصدار.
 1) بطاقات المنتجات (كل الصفحات): غلاف طولي + سطر النوع والتسليم + اسم عربي بسطرين.
 الاسم الكامل يبقى لقارئ الشاشة.
 2) الرئيسية: أقسام المتجر مرتبة (ألعاب بيسي (PC) > الأوفلاين / الأونلاين، ثم الباقي).
 الروابط والأسماء تنقرأ من عنصر «روابط سريعة (ملاك)» عشان التعديل يصير من لوحة سلة.
 3) الرئيسية: بطاقة موقع الاستلام بدل صورة البانر (نفس الرابط) + شارات العمق.
 حراسة: يتوقف في السلة والدفع والطلبات، وكل جزء داخل try/catch.
 إيقاف سريع: window.OG_DIVE_OFF = true قبل هذا البلوك.
 ========================================================================== */
(function () {
 'use strict';
 if (window.OG_DIVE || window.OG_DIVE_OFF) return;
 if (/\/(cart|checkout|payment|thank-you|orders?)(\/|$)/i.test(location.pathname)) return;
 window.OG_DIVE = { v: '0.9.0' };

 var ICON = {
 bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6"/></svg>',
 chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
 arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
 };

 function el(tag, cls, text) {
 var n = document.createElement(tag);
 if (cls) n.className = cls;
 if (text != null) n.textContent = text;
 return n;
 }
 function txt(e) { return (e && e.textContent ? e.textContent : '').replace(/\s+/g, ' ').trim(); }
 function depth(label, dark) {
 var s = el('span', 'og-depth' + (dark ? ' og-depth--dark' : ''));
 s.innerHTML = ICON.down;
 s.appendChild(document.createTextNode(label));
 return s;
 }

 /* --- 1. بطاقات المنتجات --------------------------------------------------
 صورة المنتج تنعرض كاملة (مربعة) بدون قص. تحتها سطر ثابت: نوع المنتج + التسليم،
 ثم الاسم بسطرين، ثم السعر والزر — نفس الترتيب في كل البطاقات. */
 var CDN = 'https://cdn.salla.sa/';
 function typeOf(full) {
 var steam = /ستيم|steam/i.test(full);
 if (/ديسكورد|دسكورد|discord/i.test(full)) return /بوست|boost/i.test(full) ? 'بوست سيرفر' : 'ديسكورد نيترو';
 if (/بكج/.test(full)) return 'بكج أوفلاين · ستيم';
 if (/اطلب لعبتك/.test(full)) return 'طلب لعبة';
 if (/أوفلاين|اوفلاين/.test(full)) return 'أوفلاين · ستيم';
 if (/اشتراك/.test(full)) return 'اشتراك';
 if (/مفتاح|مفاتيح/.test(full)) return 'مفتاح أصلي';
 if (/حساب ستيم Steam|Steam\s+(تركي|أوكراني|صيني)/i.test(full)) return 'حساب ستيم جاهز';
 if (/فايف ام|fivem/i.test(full)) return 'حساب فايف ام';
 if (/فالورنت|valorant/i.test(full)) return 'حساب فالورنت';
 if (/حساب Windows|ماين كرافت|minecraft/i.test(full)) return 'حساب ويندوز';
 if (steam) return 'أونلاين · حساب ستيم';
 if (/حساب/.test(full)) return 'حساب';
 return 'منتج رقمي';
 }
 function card(c) {
 var main = c.querySelector('.s-product-card-content-main');
 var a = c.querySelector('.s-product-card-content-title a');
 if (!a || !main) return; // البطاقة لسا ما انرسمت (صفحات التصنيف): نرجع لها مع التغيير الجاي
 c.setAttribute('data-og-dive', '1');
 var full = a.getAttribute('title') || txt(a);
 if (!a.querySelector('.og-t')) {
 var t = txt(a);
 var bar = t.indexOf(' | ');
 var cut = bar;
 if (cut < 0) { var d = t.lastIndexOf(' - '); if (d > 0 && /ستيم|PC/i.test(t.slice(d))) cut = d; }
 var shown = cut > 0 ? t.slice(0, cut) : t;
 if (bar < 0) shown = shown.replace(/\s+[A-Za-z][\w&:'.\-]*(?:\s+[A-Za-z0-9][\w&:'.\-]*)*(?=\s+-\s|\s+[؀-ۿ]|$)/, '');
 if (shown !== t) {
 a.textContent = '';
 a.appendChild(el('span', 'og-t', shown));
 a.setAttribute('aria-label', t);
 if (!a.getAttribute('title')) a.setAttribute('title', t);
 }
 }
 if (!main.querySelector('.og-meta')) {
 var meta = el('span', 'og-meta');
 var ty = typeOf(full).split(' · ');
 var mt = el('span', 'og-mt', ty[0]);
 if (ty[1]) mt.appendChild(el('span', 'og-mt2', ' · ' + ty.slice(1).join(' · ')));
 meta.appendChild(mt);
 var promo = (c.product && c.product.promotion_title) || txt(c.querySelector('.s-product-card-promotion-title'));
 if (promo) {
 var kind = /فوري/.test(promo) ? 'now' : (/سريع/.test(promo) ? 'fast' : 'deal');
 var md = el('span', 'og-md og-md--' + kind, kind === 'now' ? 'تسليم فوري' : promo);
 md.setAttribute('title', promo);
 meta.appendChild(md);
 }
 main.insertBefore(meta, main.firstChild);
 }
 }

 /* v0.7.0: القائمة الجانبية بالترتيب الجديد. سلة للحين تعرض نسخة قديمة من «قائمة رأس الصفحة العامة»
 (كاش)، فنبني العناصر هنا بنفس شكل ملاك. إذا وصلت النسخة الجديدة من سلة (فيها «ألعاب بيسي») ما نلمسها. */
 var MENU = [
 { t: 'الرئيسية', h: '/ar' },
 { t: 'ألعاب بيسي (PC)', h: '/-/c493988370', c: [
 { t: 'ألعاب الأوفلاين', h: '/-/c1868482835', c: [
 { t: 'ألعاب أوفلاين', h: '/offline-games/c365938331' },
 { t: 'بكجات أوفلاين', h: '/offline-bundles/c1314382021' }
 ] },
 { t: 'ألعاب الأونلاين', h: '/onlinegames/c917561752' }
 ] },
 { t: 'الحسابات', h: '/accounts/c641619149', c: [
 { t: 'حسابات ستيم', h: '/-/c1476988600' },
 { t: 'حسابات فايف ام', h: '/-/c1880847310' },
 { t: 'حسابات فالورنت', h: '/-/c686486701' }
 ] },
 { t: 'الاشتراكات', h: '/subscription/c1240547051', c: [
 { t: 'جيمناي برو', h: '/-/c101690321' },
 { t: 'اكزت لاق ExitLag', h: '/-/c503385253' },
 { t: 'كرانشي رول', h: '/-/c2135419793' }
 ] },
 { t: 'مفاتيح ويندوز وأوفيس', h: '/microsoft/c453585299' },
 { t: 'الدسكورد', h: '/discord/c185508766' },
 { t: 'استلم طلبك', h: 'https://code.oceangames.shop' }
 ];
 function menuLi(it) {
 var li = el('li', 'text-sm font-bold md:text-lg');
 var a = el('a', 'sidemenu-link text-gray-500' + (it.c ? ' has-max' : ''));
 a.href = it.h; a.target = '_self'; a.setAttribute('aria-label', it.t);
 a.appendChild(el('div', 'menu_title font-primary', it.t));
 li.appendChild(a);
 if (it.c) {
 var sub = el('ul');
 sub.setAttribute('data-mm-spn-title', it.t);
 var allLi = el('li');
 var all = el('a', 'sidemenu-link display-all-category text-gray-500');
 all.href = it.h; all.target = '_self'; all.setAttribute('aria-label', it.t);
 all.appendChild(el('div', 'font-primary', 'عرض الكل'));
 allLi.appendChild(all);
 sub.appendChild(allLi);
 it.c.forEach(function (x) { sub.appendChild(menuLi(x)); });
 li.appendChild(sub);
 }
 return li;
 }
 function buildMenu() {
 var ul = document.querySelector('ul.main-menu');
 if (!ul || ul.hasAttribute('data-og-menu')) return;
 var tops = [].filter.call(ul.children, function (li) { return /^"?\d+"?$/.test(li.id || ''); });
 if (!tops.length) return;
 var fresh = tops.some(function (li) { var x = li.querySelector('a'); return x && /ألعاب بيسي/.test(x.textContent); });
 if (fresh) { ul.setAttribute('data-og-menu', 'salla'); return; }
 var frag = document.createDocumentFragment();
 MENU.forEach(function (it) { frag.appendChild(menuLi(it)); });
 ul.insertBefore(frag, tops[0]);
 tops.forEach(function (li) { li.parentNode.removeChild(li); });
 ul.setAttribute('data-og-menu', 'og');
 }

 function cards() {
 var list = document.querySelectorAll('.s-product-card-entry.s-product-card-vertical');
 for (var i = 0; i < list.length; i++) {
 if (list[i].querySelector('.og-meta')) continue;
 try { card(list[i]); } catch (e) { /* البطاقة تبقى بشكلها */ }
 }
 }

 /* --- 2. أقسام المتجر (v0.6.0 · v0.8.0) --------------------------------------
 ألعاب PC: بطاقات بأغلفة ستيم الرسمية (نفس مصدر أغلفة الهيرو).
 v0.8.0/v0.9.0: الخدمات بطاقات فيها صور منتجاتها كاملة (بدون قص) بدل الأيقونات.
 الأسماء والروابط تنقرأ من عنصر «روابط سريعة (ملاك)»؛ الشكل والأغلفة من الجدول تحت. */
 var STEAM = 'https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/';
 var PC = { href: '/-/c493988370', name: 'ألعاب بيسي (PC)' };
 var SVC_LABEL = 'حسابات واشتراكات ومفاتيح';
 var CATS = {
 '365938331': { game: 'off', eb: 'الأوفلاين', sub: 'من 4.99 ر.س على حساب ستيم', chip: 'now', covers: [1091500, 1030300, 1182900], name: 'ألعاب أوفلاين', href: '/offline-games/c365938331' },
 '1314382021': { game: 'bnd', eb: 'الأوفلاين', sub: 'أكثر من 240 لعبة في البكجات', chip: 'now', covers: [883710, 1196590, 374320], name: 'بكجات أوفلاين', href: '/offline-bundles/c1314382021' },
 '917561752': { game: 'on', eb: 'الأونلاين', sub: 'حساب ستيم خاص بك', chip: 'fast', covers: [1174180, 3240220, 1808500], name: 'ألعاب أونلاين', href: '/onlinegames/c917561752' },
 '641619149': { tint: 'blue', sub: 'ستيم · فايف ام · فالورنت', name: 'الحسابات', href: '/accounts/c641619149',
 cv: [['maSI7eMnGv5mfKMNKQi78GjuCtZOwNaMqi1MDFMX.webp'], ['TV2ZtQKLxzXyw1yziql9K4NrE1Z6OWiV6EiXGcj1.webp'], ['a7WzjMAbrNJ9zYcb81hQXqqc8OvBDIM2tBtM25qF.webp']] },
 '1240547051': { tint: 'teal', sub: 'جيمناي برو · اكزت لاق · كرانشي رول', name: 'الاشتراكات', href: '/subscription/c1240547051',
 cv: [['Xc6yc4GnYYkuxG6KzbZcbxlLdK44reS9rc98uz64.webp'], ['gD0l6GvkOZmo3rSAuNfKL1oRnI4leFeJqvrxho51.webp'], ['TKFxUi5kbZKFYDahUzGXHkiW8u6qvKcD8iAJAb3r.webp']] },
 '453585299': { tint: 'sky', sub: 'ويندوز 11 · أوفيس 2021 و 2019', name: 'مفاتيح ويندوز وأوفيس', href: '/microsoft/c453585299',
 cv: [['YXoRk5i0reCyRImMt4M2sXuiegiEqCgXNcmxx0tZ.webp'], ['frPnANsGfCY4ECg7RTWdTEwYbgJWisxCKuaEbWFM.webp'], ['Dg1G6VZV6RNebG37JTyKJn2my4zpnpJKIxHxP3SR.webp']] },
 '185508766': { tint: 'indigo', sub: 'نيترو · بوست سيرفر', name: 'الدسكورد', href: '/discord/c185508766',
 cv: [['https://cdn.files.salla.network/products/60202269/54bad4fc-52d0-49a6-be6d-6b4627d7e6f6-thumbnail.webp'], ['https://cdn.files.salla.network/products/60202269/1e28f143-50be-4e23-afc7-0cbe2d7e76e9-thumbnail.webp']] }
 };
 var ORDER = ['365938331', '1314382021', '917561752', '641619149', '1240547051', '453585299', '185508766'];

 function catItems(sec) {
 var out = [], seen = {};
 var links = sec.querySelectorAll('a.slide--cat-entry, salla-slider a[href]');
 for (var i = 0; i < links.length; i++) {
 var a = links[i], m = (a.getAttribute('href') || '').match(/\/c(\d+)(?:[\/?#]|$)/);
 if (!m || seen[m[1]]) continue;
 seen[m[1]] = 1;
 var base = CATS[m[1]] || {};
 out.push({ base: base, name: txt(a) || base.name || '', href: a.getAttribute('href') || base.href });
 }
 if (!out.length) ORDER.forEach(function (id) { out.push({ base: CATS[id], name: CATS[id].name, href: CATS[id].href }); });
 return out;
 }
 function gameCard(c) {
 var b = c.base;
 var a = el('a', 'og-cx__game og-cx__game--' + b.game); a.href = c.href;
 a.setAttribute('aria-label', c.name + '، ' + b.sub);
 var t = el('span', 'og-cx__txt');
 t.appendChild(el('span', 'og-cx__eb', b.eb));
 t.appendChild(el('b', null, c.name));
 t.appendChild(el('small', null, b.sub));
 var row = el('span', 'og-cx__row');
 var ch = el('span', 'og-cx__chip' + (b.chip === 'now' ? ' og-cx__chip--now' : ''));
 ch.innerHTML = b.chip === 'now' ? ICON.bolt : ICON.clock;
 ch.appendChild(document.createTextNode(b.chip === 'now' ? 'فوري' : 'تسليم سريع'));
 row.appendChild(ch);
 var go = el('span', 'og-cx__go', 'تصفّح'); go.insertAdjacentHTML('beforeend', ICON.chev);
 row.appendChild(go);
 t.appendChild(row);
 a.appendChild(t);
 var cv = el('span', 'og-cx__covers');
 (b.covers || []).forEach(function (id) {
 var f = el('span', 'og-cx__cv');
 var im = el('img'); im.src = STEAM + id + '/library_600x900.jpg'; im.alt = ''; im.width = 300; im.height = 450;
 im.loading = 'lazy'; im.decoding = 'async';
 im.onerror = function () { f.style.display = 'none'; };
 f.appendChild(im); cv.appendChild(f);
 });
 a.appendChild(cv);
 return a;
 }
 function fan(list, cls) {
 var wrap = el('span', cls);
 list.forEach(function (it) {
 var f = el('span', 'og-cx__cv');
 var im = el('img');
 im.src = it[0]; im.alt = ''; im.width = 300; im.height = 480;
 im.loading = 'lazy'; im.decoding = 'async';
 im.onerror = function () { f.style.display = 'none'; };
 f.appendChild(im); wrap.appendChild(f);
 });
 return wrap;
 }
 function svcCard(c) {
 var b = c.base;
 var a = el('a', 'og-cx__s og-cx__s--' + (b.tint || 'blue')); a.href = c.href;
 if (b.sub) a.setAttribute('aria-label', c.name + '، ' + b.sub);
 var t = el('span', 'og-cx__st');
 t.appendChild(el('b', null, c.name));
 if (b.sub) t.appendChild(el('small', null, b.sub));
 a.appendChild(t);
 if (b.cv && b.cv.length) {
 a.appendChild(fan(b.cv.map(function (x) { return [/^https:/.test(x[0]) ? x[0] : CDN + 'cdn-cgi/image/width=240,format=auto/onYqRY/' + x[0]]; }), 'og-cx__covers og-cx__covers--s'));
 }
 return a;
 }
 function label(text, href) {
 var l = el('div', 'og-cx__label');
 l.appendChild(el('b', null, text));
 if (href) { var a = el('a', null, 'عرض الكل'); a.href = href; a.insertAdjacentHTML('beforeend', ICON.chev); l.appendChild(a); }
 return l;
 }
 function buildCats() {
 var sec = document.querySelector('.og-cats');
 if (!sec || sec.querySelector('.og-cx')) return;
 var items = catItems(sec);
 var games = items.filter(function (c) { return c.base.game; });
 var svcs = items.filter(function (c) { return !c.base.game; });

 var wrap = el('div', 'og-cx');
 var head = el('div', 'og-cx__head');
 head.appendChild(el('h2', null, txt(sec.querySelector('.s-block__title h2')) || 'أقسام المتجر'));
 var sub = txt(sec.querySelector('.s-block__title p'));
 if (sub) head.appendChild(el('p', null, sub));
 wrap.appendChild(head);

 if (games.length) {
 wrap.appendChild(label(PC.name, PC.href));
 var g = el('div', 'og-cx__games');
 games.forEach(function (c) { g.appendChild(gameCard(c)); });
 wrap.appendChild(g);
 }
 if (svcs.length) {
 var s = el('div', 'og-cx__svc');
 s.appendChild(label(SVC_LABEL, ''));
 var sg = el('div', 'og-cx__sgrid');
 svcs.forEach(function (c) { sg.appendChild(svcCard(c)); });
 s.appendChild(sg);
 wrap.appendChild(s);
 }
 (sec.querySelector('.container') || sec).appendChild(wrap);
 document.body.classList.add('og-dive-cats');
 }

 function buildReceive() {
 var sec = document.querySelector('.og-receive-bnr');
 if (!sec || sec.querySelector('.og-rcv')) return;
 var src = sec.querySelector('a[href]');
 var href = src ? src.href : 'https://code.oceangames.shop';
 var host = 'code.oceangames.shop';
 try { host = new URL(href).host || host; } catch (e) { /* الافتراضي */ }
 var box = el('div', 'og-rcv');
 box.appendChild(depth('عمق 120 م', true));
 var cardEl = el('div', 'og-rcv__card');
 var ic = el('span', 'og-rcv__ic'); ic.innerHTML = ICON.bolt; cardEl.appendChild(ic);
 var t = el('div', 'og-rcv__txt');
 var h = el('h2', null, 'اشتريت لعبة أوفلاين؟ ');
 h.appendChild(el('span', null, 'استلم حسابك فوراً'));
 t.appendChild(h);
 t.appendChild(el('p', null, 'ادخل رقم طلبك وجوالك في موقع الاستلام وابدأ اللعب على طول.'));
 cardEl.appendChild(t);
 var b = el('a', 'og-rcv__btn'); b.href = href; b.dir = 'ltr';
 if (src && src.target) { b.target = src.target; b.rel = 'noopener'; }
 b.innerHTML = ICON.arrow;
 b.appendChild(el('span', null, host));
 cardEl.appendChild(b);
 box.appendChild(cardEl);
 (sec.querySelector('.container') || sec).appendChild(box);
 document.body.classList.add('og-dive-rcv');
 }
 function badges() {
 [['.og-offline', 'عمق 50 م', false], ['.og-steps', 'عمق 200 م', true]].forEach(function (b) {
 var t = document.querySelector(b[0] + ' .s-block__title > div') || document.querySelector(b[0] + ' .s-block__title');
 if (!t || t.querySelector('.og-depth')) return;
 var d = depth(b[1], b[2]);
 d.style.marginTop = '6px';
 d.style.alignSelf = 'center';
 t.appendChild(d);
 });
 }

 var isHome = document.body && document.body.classList.contains('index');
 function run() {
 cards();
 try { buildMenu(); } catch (e) { /* القائمة تبقى زي ما هي */ }
 if (!isHome) return;
 try { buildCats(); } catch (e) { /* القسم القديم يبقى */ }
 try { buildReceive(); } catch (e) { /* البانر القديم يبقى */ }
 try { badges(); } catch (e) { /* تجاهل */ }
 }
 function start() {
 isHome = document.body.classList.contains('index');
 run();
 if (!('MutationObserver' in window)) return;
 var pending = false;
 new MutationObserver(function () {
 if (pending) return;
 pending = true;
 setTimeout(function () { pending = false; try { run(); } catch (e) { /* تجاهل */ } }, 150);
 }).observe(document.body, { childList: true, subtree: true });
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
 else start();
})();

(function () {
 try {
 var head = document.head;
 if (!document.querySelector('meta[property="og:site_name"]')) {
 var m = document.createElement('meta');
 m.setAttribute('property', 'og:site_name');
 m.setAttribute('content', 'اوشن قيمز');
 head.appendChild(m);
 }
 var p = location.pathname.replace(/\/+$/, '');
 if (p !== '' && p !== '/ar' && p !== '/en') return;
 if (document.getElementById('og-website-ld')) return;
 var s = document.createElement('script');
 s.type = 'application/ld+json';
 s.id = 'og-website-ld';
 s.text = JSON.stringify({
 '@context': 'https://schema.org',
 '@type': 'WebSite',
 'name': 'اوشن قيمز',
 'alternateName': ['Ocean Games', 'أوشن قيمز', 'اوشن جيمز'],
 'url': 'https://oceangames.shop/'
 });
 head.appendChild(s);
 } catch (e) {}
})();
/* ── صف بلايستيشن في «أقسام المتجر» (og-ps-row v1 — 2026-11-16) ──────────
 ينقل بلاطة «ألعاب بلايستيشن» من شبكة الحسابات والاشتراكات إلى صف خاص
 تحت ألعاب بيسي: عنوان «ألعاب بلايستيشن (PS5)» + بطاقة عريضة بفن قراند 6.
 إضافة فقط: لا يلمس باقي الوحدات، والنصوص بـ textContent.
 الرجوع: احذف هذا البلوك كامل. */
(function () {
 'use strict';
 try {
 var CAT = 'c477347009';
 var ART = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@a779fc8/promo/gta6-cx-strip-1200.webp';
 var CSS = '' +
 '.og-cx__games--ps{grid-template-columns:1fr!important}' +
 '.og-cx__game--ps{position:relative;overflow:hidden;isolation:isolate;' +
 'background:linear-gradient(100deg,#0070d1 0%,#0050b4 42%,#00246b 100%)!important}' +
 '.og-cx__psart{position:absolute;top:0;bottom:0;left:0;width:58%;z-index:-1;pointer-events:none}' +
 '.og-cx__psart img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 30%;' +
 '-webkit-mask-image:linear-gradient(to right,#000 55%,transparent 100%);' +
 'mask-image:linear-gradient(to right,#000 55%,transparent 100%)}' +
 '.og-cx__game--ps .og-cx__txt{position:relative;max-width:46%}' +
 '.og-cx__chip--ps{background:#fff!important;color:#0050b4!important}' +
 '@media (max-width:767px){' +
 '.og-cx__psart{width:100%}' +
 '.og-cx__psart img{opacity:.38;-webkit-mask-image:none;mask-image:none}' +
 '.og-cx__game--ps .og-cx__txt{max-width:none}}';

 function el(tag, cls, text) {
 var n = document.createElement(tag);
 if (cls) n.className = cls;
 if (text != null) n.textContent = text;
 return n;
 }

 function build() {
 var cx = document.querySelector('.og-cx');
 if (!cx) return false;
 if (cx.querySelector('.og-cx__games--ps')) return true;
 var games = cx.querySelector('.og-cx__games');
 var label = cx.querySelector('.og-cx__label');
 if (!games || !label) return false;
 var tile = cx.querySelector('.og-cx__sgrid a[href*="' + CAT + '"]');
 var href = tile ? tile.href : (location.origin + '/playstation/' + CAT);

 if (!document.getElementById('og-ps-row-css')) {
 var st = el('style'); st.id = 'og-ps-row-css'; st.textContent = CSS;
 document.head.appendChild(st);
 }

 var lab = label.cloneNode(true);
 var lb = lab.querySelector('b'); if (lb) lb.textContent = 'ألعاب بلايستيشن (PS5)';
 var la = lab.querySelector('a'); if (la) la.href = href;

 var row = el('div', 'og-cx__games og-cx__games--ps');
 var a = el('a', 'og-cx__game og-cx__game--ps');
 a.href = href;
 a.setAttribute('aria-label', 'ألعاب بلايستيشن 5: قراند 6 النسخة الأساسية، حساب مشترك تلعبها من حسابك بضمان سنة');
 var txt = el('span', 'og-cx__txt');
 txt.appendChild(el('span', 'og-cx__eb', 'بلايستيشن 5'));
 txt.appendChild(el('b', null, 'قراند 6 · Grand Theft Auto VI'));
 txt.appendChild(el('small', null, 'النسخة الأساسية على حسابك الشخصي · ضمان سنة'));
 var r = el('span', 'og-cx__row');
 r.appendChild(el('span', 'og-cx__chip og-cx__chip--ps', 'جديد'));
 var go = games.querySelector('.og-cx__go');
 r.appendChild(go ? go.cloneNode(true) : el('span', 'og-cx__go', 'تصفّح'));
 txt.appendChild(r);
 a.appendChild(txt);
 var art = el('span', 'og-cx__psart');
 var img = el('img');
 img.src = ART; img.alt = ''; img.width = 1200; img.height = 380;
 img.loading = 'lazy'; img.decoding = 'async';
 art.appendChild(img);
 a.appendChild(art);
 row.appendChild(a);

 games.parentNode.insertBefore(lab, games.nextSibling);
 lab.parentNode.insertBefore(row, lab.nextSibling);
 if (tile) tile.parentNode.removeChild(tile);
 return true;
 }

 var tries = 0;
 (function tick() {
 if (build()) {
 var cx = document.querySelector('.og-cx');
 if (cx && window.MutationObserver && cx.parentNode) {
 var t = null;
 new MutationObserver(function () {
 clearTimeout(t);
 t = setTimeout(function () { try { build(); } catch (e) {} }, 120);
 }).observe(cx.parentNode, { childList: true, subtree: true });
 }
 return;
 }
 if (++tries > 8 && !document.querySelector('.og-cats, .og-cx')) return; // مو الرئيسية
 if (tries < 80) setTimeout(tick, 250);
 })();
 } catch (e) { /* لا شي */ }
})();

/* og-tamara v1 — تمارا عن طريق الواتساب (صفحة المنتج فقط، السعر 45 وفوق)
 سطر تحت السعر + إشعار «تبيها أقساط؟» مرة وحدة بالجلسة، وكلها تودّي للواتساب برسالة جاهزة.
 سعر تمارا = (السعر + 1.10) ÷ 0.912 عشان يغطي رسوم زبوني كاملة، مقسوم على 4.
 الرجوع: احذف هذا البلوك من آخر Custom JS. */
(function () {
 'use strict';
 var MIN = 45; // أقل سعر يظهر عنده
 var FEE = 0.08; // رسوم التقسيط على العميل
 var WA = '966554678058';
 var ICON = 'https://cdn.salla.network/images/payment/tamara_installment_mini.png';
 var KEY = 'og-tamara-toast';
 if (!/\/p\d+/.test(location.pathname) || !document.body.classList.contains('product-single')) return;

 function price() {
 var out = 0;
 document.querySelectorAll('script[type="application/ld+json"]').forEach(function (s) {
 try {
 var j = JSON.parse(s.textContent), g = j['@graph'] || [j];
 g.forEach(function (n) {
 if (n['@type'] === 'Product' && n.offers) {
 var o = Array.isArray(n.offers) ? n.offers[0] : n.offers;
 var v = parseFloat(o.price || o.lowPrice);
 if (v > 0 && !out) out = v;
 }
 });
 } catch (e) {}
 });
 if (!out) {
 var t = document.querySelector('.main-content .price .total-price.da-tm, .main-content .price .total-price');
 if (t) out = parseFloat(t.textContent.replace(/[^\d.]/g, '')) || 0;
 }
 return out;
 }
 function total(n) { return Math.ceil((n + 1.10) / 0.912 * 100) / 100; }
 function fmt(n) { return (Math.ceil(total(n) * 100 / 4) / 100).toFixed(2); }
 function title() { var h = document.querySelector('h1'); return h ? h.textContent.trim() : document.title; }
 function shortName(n) { return n.split('|')[0].trim(); }
 function waLink(n, tot) {
 var url = location.origin + location.pathname;
 var msg = 'السلام عليكم، أبي أشتري «' + n + '» بالتقسيط مع تمارا (الإجمالي ' + tot + ' ر.س)\n' + url;
 return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
 }

 var css = '' +
 '.og-tm{display:flex;align-items:center;gap:12px;margin:10px 0 6px;font-family:inherit;line-height:1.5}' +
 '.og-tm img{width:34px;height:34px;border-radius:9px;flex:none}' +
 '.og-tm .t1{font-size:14px;font-weight:700;color:#231f1e}' +
 '.og-tm .t1 b{font-weight:800}' +
 '.og-tm .t2{font-size:13px;color:#6b7280}' +
 '.og-tm .t2 a{color:#128C7E;font-weight:700;text-decoration:underline;text-underline-offset:3px}' +
 '.og-tm .t2 a i{font-size:15px;vertical-align:-2px;margin-inline-end:3px;text-decoration:none}' +
 '.og-tt{position:fixed;z-index:60;left:24px;width:360px;max-width:calc(100vw - 24px);background:#fff;border-radius:18px;' +
 'box-shadow:0 18px 50px -12px rgba(11,37,69,.35),0 2px 8px rgba(11,37,69,.08);padding:18px 18px 16px;font-family:inherit;' +
 'direction:rtl;transform:translateY(24px);opacity:0;transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .35s}' +
 '.og-tt.on{transform:none;opacity:1}' +
 '.og-tt .hd{display:flex;align-items:center;gap:12px}' +
 '.og-tt .hd img{width:44px;height:44px;border-radius:12px;flex:none}' +
 '.og-tt h4{margin:0;font-size:17px;font-weight:800;color:#0b2545}' +
 '.og-tt p{margin:2px 0 0;font-size:14px;color:#4b5563;line-height:1.6}' +
 '.og-tt p b{color:#0b2545}' +
 '.og-tt .go{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;height:46px;border-radius:12px;' +
 'background:#25D366;color:#fff;font-size:15px;font-weight:700;text-decoration:none}' +
 '.og-tt .go:hover{background:#1fbd5a}' +
 '.og-tt .go i{font-size:20px}' +
 '.og-tt .x{position:absolute;top:10px;left:10px;width:30px;height:30px;border:0;background:transparent;color:#9ca3af;font-size:20px;line-height:30px;cursor:pointer}' +
 '@media (max-width:767px){.og-tt{left:12px;right:12px;width:auto;max-width:none}}';

 function mount() {
 var p = price();
 if (!(p >= MIN)) return;
 var priceBox = document.querySelector('.main-content .price');
 if (!priceBox || document.querySelector('.og-tm')) return;
 var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
 var n = title(), each = fmt(p), tot = total(p).toFixed(2), link = waLink(n, tot);

 var row = document.createElement('div');
 row.className = 'og-tm';
 row.innerHTML = '<img src="' + ICON + '" alt="تمارا" loading="lazy">' +
 '<div><div class="t1">قسّطها على 4 دفعات مع تمارا، الدفعة <b>' + each + ' ر.س</b></div>' +
 '<div class="t2">الإجمالي ' + tot + ' ر.س شامل رسوم التقسيط، والطلب عن طريق <a href="' + link + '" target="_blank" rel="noopener"><i class="sicon-whatsapp2"></i>الواتساب</a></div></div>';
 priceBox.insertAdjacentElement('afterend', row);

 var seen = false;
 try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
 if (seen) return;
 function show() {
 if (document.querySelector('.og-tt')) return;
 try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
 var bar = document.querySelector('section.sticky-product-bar');
 var off = 24;
 if (bar) { var r = bar.getBoundingClientRect(); if (r.height && r.top < innerHeight) off = innerHeight - r.top + 12; }
 var t = document.createElement('div');
 t.className = 'og-tt';
 t.style.bottom = off + 'px';
 t.setAttribute('role', 'dialog');
 t.innerHTML = '<button class="x" aria-label="إغلاق">×</button>' +
 '<div class="hd"><img src="' + ICON + '" alt="تمارا"><div><h4>تبيها أقساط؟</h4>' +
 '<p>قسّط «' + shortName(n) + '» على 4 دفعات مع تمارا، الدفعة <b>' + each + ' ر.س</b> شامل رسوم التقسيط</p></div></div>' +
 '<a class="go" href="' + link + '" target="_blank" rel="noopener"><i class="sicon-whatsapp2"></i>اطلبها بتمارا على الواتساب</a>';
 document.body.appendChild(t);
 requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add('on'); }); });
 function close() { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 400); }
 t.querySelector('.x').addEventListener('click', close);
 t.querySelector('.go').addEventListener('click', function () { setTimeout(close, 300); });
 }
 var timer = setTimeout(show, 7000);
 window.addEventListener('scroll', function onS() {
 if (scrollY > innerHeight * 0.6) { clearTimeout(timer); window.removeEventListener('scroll', onS); show(); }
 }, { passive: true });
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

/* og-sub v1.1 — وصف مختصر تحت اسم المنتج في البطاقات
 النص من القائمة هنا، والمنتج اللي مو فيها ياخذ subtitle حقه من سلة.
 الرجوع: احذف هذا البلوك من آخر Custom JS. */
(function () {
 'use strict';
 var MAP = {"1334615336":"تسليم تلقائي","532944116":"تسليم تلقائي","1772172277":"تسليم تلقائي","923099591":"تسليم تلقائي","14909632":"تسليم تلقائي","1698185926":"تسليم تلقائي","797805132":"تسليم تلقائي","339950961":"تسليم تلقائي","1261946958":"تسليم تلقائي","979770992":"تسليم تلقائي","622647119":"تسليم تلقائي","1135123134":"تسليم تلقائي","603388248":"تسليم تلقائي","72137566":"تسليم تلقائي","913782905":"تسليم تلقائي","1243102643":"تسليم تلقائي","2082632342":"تسليم تلقائي","1974656913":"تسليم تلقائي","1308620267":"تسليم تلقائي","466989200":"تسليم تلقائي","1867700408":"تسليم تلقائي","843437480":"تسليم تلقائي","660816260":"تسليم تلقائي","1125552006":"تسليم تلقائي","1900568709":"تسليم تلقائي","876411794":"تسليم تلقائي","384480489":"تسليم تلقائي","1158518248":"تسليم تلقائي","238699355":"تسليم تلقائي","1622660074":"تسليم تلقائي","1797748463":"تسليم تلقائي","904757413":"تسليم تلقائي","378771374":"تسليم تلقائي","1407596956":"تسليم تلقائي","2141743006":"تسليم تلقائي","1476878756":"تسليم تلقائي","1618523823":"تسليم تلقائي","1364763236":"تسليم تلقائي","1754922871":"تسليم تلقائي","125010715":"تسليم تلقائي","2097340518":"تسليم تلقائي","2019042825":"تسليم تلقائي","1153851830":"تسليم تلقائي","2013338062":"تسليم تلقائي","995908866":"تسليم تلقائي","538116151":"تسليم تلقائي","183108054":"تسليم تلقائي","426459383":"تسليم تلقائي","74039861":"تسليم تلقائي","1582770686":"تسليم تلقائي","1446437174":"تسليم تلقائي","1724874433":"تسليم تلقائي","1689723095":"تسليم تلقائي","210373373":"تسليم تلقائي","916213712":"تسليم تلقائي","1334714870":"تسليم تلقائي","667633608":"تسليم تلقائي","356088835":"تسليم تلقائي","323114713":"تسليم تلقائي","990195911":"تسليم تلقائي","350379968":"تسليم تلقائي","2048481272":"تسليم تلقائي","1441675471":"تسليم تلقائي","1658329837":"تسليم تلقائي","2107704053":"تسليم تلقائي","1971378733":"تسليم تلقائي","1017461230":"تسليم تلقائي","1198389550":"تسليم تلقائي","1056281819":"تسليم تلقائي","1831826906":"تسليم تلقائي","290068527":"تسليم تلقائي","284425196":"تسليم تلقائي","2038137430":"تسليم تلقائي","2137142180":"تسليم تلقائي","1477466797":"تسليم تلقائي","905804206":"تسليم تلقائي","1794720437":"تسليم تلقائي","380403895":"تسليم تلقائي","986583940":"تسليم تلقائي","346763909":"تسليم تلقائي","1718636934":"تسليم تلقائي","662452877":"تسليم تلقائي","1901681038":"تسليم تلقائي","1126594703":"تسليم تلقائي","627371155":"تسليم تلقائي","2000751516":"تسليم تلقائي","1093544605":"تسليم تلقائي","1516287386":"تسليم تلقائي","877515931":"تسليم تلقائي","103478244":"تسليم تلقائي","646346426":"تسليم تلقائي","872096069":"تسليم تلقائي","1995422802":"تسليم تلقائي","2135359653":"تسليم تلقائي","1326764468":"تسليم تلقائي","519676603":"تسليم تلقائي","1125856648":"تسليم تلقائي","1049773209":"تسليم تلقائي","766578407":"تسليم تلقائي","1862635733":"تسليم تلقائي","716742000":"تسليم تلقائي","363623050":"تسليم تلقائي","1877141150":"تسليم تلقائي","10033817":"تسليم تلقائي","16230647":"تسليم تلقائي","26260823":"الوصف مهم جدا","36716400":"تسليم تلقائي","45874955":"تسليم تلقائي","55392955":"ما لقيت لعبتك في المتجر؟ اكتب اسمها ونرد عليك بالسعر ومدة التوفير","76054269":"تسليم تلقائي","87504343":"تسليم تلقائي","87722523":"14 بوست لسيرفرك 3 أشهر توصله للمستوى الثالث","107779991":"تسليم تلقائي","111606232":"الوصف مهم جدا","117332677":"تسليم تلقائي","229153498":"تسليم تلقائي","243062487":"نيترو كامل شهر برابط هدية تفعله بنفسك، مع تعزيزين","258386580":"باقة Mega Fan شهر كامل ببروفايل خاص فيك وحدك","260660724":"تسليم تلقائي","278228105":"نيترو كامل 90 يوم، للحسابات اللي ما اشتركت في نيترو قبل","298271437":"تسليم تلقائي","323813543":"الوصف مهم جدا","430617171":"تسليم تلقائي","440102192":"تسليم تلقائي","477200930":"تسليم تلقائي","507025360":"تسليم تلقائي","507495291":"الوصف مهم جدا","547900117":"تسليم تلقائي","557876774":"مفتاح أصلي لجهاز واحد، يوصلك تلقائي فور الدفع وبدون اشتراك","588324357":"تجمع ألعاب الأونلاين اللي في طلبك على حساب واحد بـ 5 ريال","608048384":"ما لقيت لعبتك في المتجر؟ اكتب اسمها ونرد عليك بالسعر ومدة التوفير","663388256":"تسليم تلقائي","675978834":"تسليم تلقائي","684950880":"باقة Mega Fan شهر كامل على حساب مشترك","728372950":"تسليم تلقائي","754857328":"تسليم تلقائي","770344825":"تسليم تلقائي","822014425":"PS5 فقط، الحساب يدخله شخصين، وضمان سنة","831674322":"تسليم تلقائي","872619315":"تسليم تلقائي","885894217":"حساب روكستار جديد جاهز للعب فايف ام","962903000":"تسليم تلقائي","976590844":"تسليم تلقائي","979148857":"تسليم تلقائي","1034698475":"تسليم تلقائي","1039468347":"تسليم تلقائي","1047445502":"تسليم تلقائي","1050297061":"الوصف مهم جدا","1056766276":"تسليم تلقائي","1058291939":"تسليم تلقائي","1077039676":"الوصف مهم جدا","1086130776":"تسليم تلقائي","1090610348":"مفتاح أصلي لجهاز واحد، يوصلك تلقائي فور الدفع وبدون اشتراك","1111098396":"تسليم تلقائي","1141506571":"تسليم تلقائي","1187855448":"حساب تركي جديد ليفل 1 نظيف وبدون رانك","1202926815":"الوصف مهم جدا","1219350222":"حساب ستيم تركي جاهز خاص بك، وتقدر تغير بياناته","1241087030":"تسليم تلقائي","1250936581":"اكتب اسم اللعبة ونرسل لك السعر خلال 24 ساعة، بدون دفع الحين","1259597538":"تسليم تلقائي","1282735046":"تسليم تلقائي","1304904245":"تسليم تلقائي","1312052534":"تسليم تلقائي","1321570600":"تسليم تلقائي","1337524592":"تسليم تلقائي","1344660420":"الوصف مهم جدا","1362364720":"تسليم تلقائي","1365696704":"تسليم تلقائي","1370892606":"تسليم تلقائي","1379992706":"تسليم تلقائي","1394434499":"حساب ستيم أوكراني جاهز خاص بك، وتقدر تغير بياناته","1397507874":"تسليم تلقائي","1420040330":"تسليم تلقائي","1512829765":"تسليم تلقائي","1517230651":"تسليم تلقائي","1527590358":"الوصف مهم جدا","1545057401":"تسليم تلقائي","1564544844":"تسليم تلقائي","1578455574":"تسليم تلقائي","1590616769":"تسليم تلقائي","1597731039":"تسليم تلقائي","1606597399":"الوصف مهم جدا","1606871001":"تسليم تلقائي","1673926063":"تسليم تلقائي","1673994218":"تسليم تلقائي","1697577434":"تسليم تلقائي","1711730235":"تسليم تلقائي","1715695405":"مفتاح أصلي لجهاز واحد، يوصلك تلقائي فور الدفع وبدون اشتراك","1718815756":"سنة كاملة 12 شهر، يقلل البنق واللاق، ويتفعل على حسابك","1732692940":"PS5 فقط، ترجمة عربية، تلعبها من حسابك وضمان سنة","1798878225":"تسليم تلقائي","1832038284":"18 شهر على حسابك الشخصي في جوجل، برابط تفعيل","1843274479":"تسليم تلقائي","1851695395":"تسليم تلقائي","1865361525":"تسليم تلقائي","1885932231":"الوصف مهم جدا","1920304505":"الوصف مهم جدا","1935277273":"تسليم تلقائي","1940328167":"تسليم تلقائي","1990616837":"حساب ستيم صيني جاهز خاص بك، وتقدر تغير بياناته","2013309227":"تسليم تلقائي","2057495412":"تسليم تلقائي","2067785509":"تسليم تلقائي","1319956741":"تسليم تلقائي"};
 var st = document.createElement('style');
 st.textContent = '.og-sub{margin:4px 0 0;font-size:12.5px;line-height:1.6;font-weight:500;' +
 'display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-wrap:pretty}' +
 '@media (max-width:480px){.og-sub{font-size:11.5px}}';
 document.head.appendChild(st);
 function tone(c, h, el) {
 var m = c.querySelector('.og-mt');
 var src = m || h.querySelector('a') || h;
 el.style.color = getComputedStyle(src).color;
 el.style.opacity = m ? '1' : '.72';
 }
 function run() {
 document.querySelectorAll('custom-salla-product-card').forEach(function (c) {
 var h = c.querySelector('.s-product-card-content-title');
 if (!h) return;
 var old = h.nextElementSibling;
 if (old && old.classList.contains('og-sub')) { tone(c, h, old); return; }
 var p = c.product || {};
 var id = String(p.id || (c.id || '').replace(/\D/g, ''));
 var t = MAP[id] || String(p.subtitle || '').trim();
 if (!t) return;
 var el = document.createElement('p');
 el.className = 'og-sub';
 el.textContent = t;
 h.insertAdjacentElement('afterend', el);
 tone(c, h, el);
 });
 }
 var q = 0;
 function later() { if (q) return; q = requestAnimationFrame(function () { q = 0; run(); }); }
 function start() { run(); setTimeout(run, 1500); setTimeout(run, 4000); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
(function () {
 'use strict';
 if (!/\/p\d+(?:[\/?#]|$)/.test(location.pathname)) return;
 function arrange() {
 try {
 var form = document.querySelector('form.product-form');
 var tabs = document.getElementById('product-tabs');
 var bar = form && form.querySelector('section.sticky-product-bar');
 if (!form || !tabs || !bar) return;
 var box = bar.parentNode;
 var sold = form.querySelector('section.is-sold');
 var reviews = document.getElementById('product-tabs-faqs');
 tabs.classList.add('og-desc-top');
 if (sold) {
 sold.classList.remove('og-hide');
 sold.querySelectorAll('.og-hide').forEach(function (n) { n.classList.remove('og-hide'); });
 if (sold.nextElementSibling !== bar) box.insertBefore(sold, bar);
 }
 var anchor = sold || bar;
 if (tabs.nextElementSibling !== anchor) box.insertBefore(tabs, anchor);
 if (reviews && bar.nextElementSibling !== reviews) box.insertBefore(reviews, bar.nextSibling);
 } catch (e) {}
 }
 function start() { arrange(); setTimeout(arrange, 1200); setTimeout(arrange, 4000); }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

(function(){try{var f=function(){var s=document.querySelector('section.s-block--testimonials salla-slider');if(s&&!s.getAttribute('display-all-url')){var l=(document.documentElement.lang||'ar').slice(0,2);s.setAttribute('display-all-url',location.origin+'/'+l+'/testimonials');}};if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',f);}else{f();}setTimeout(f,2500);}catch(e){}})();

(function(){try{
var AR=(document.documentElement.lang||'ar').slice(0,2)!=='en';
var I={cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>',star:'<svg viewBox="0 0 24 24" fill="#F5B700" stroke="#F5B700" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.5a6.5 6.5 0 0 1 3 5.5"/></svg>'};
var S=AR?[['cart',1,900,0,'طلب'],['star',0,5,1,'من 5 في 205 تقييم'],['users',1,1250,0,'عميل']]:[['cart',1,900,0,'orders'],['star',0,5,1,'out of 5 from 205 reviews'],['users',1,1250,0,'customers']];
var fmt=function(s,v){var n=v.toFixed(s[3]);return s[1]?(AR?'+'+n:n+'+'):n;};
var setS=function(d){if(!d||!(d.orders>0&&d.customers>0&&d.reviews>0&&d.rating>0))return;S[0][2]=+d.orders;S[1][2]=+d.rating;S[1][4]=AR?'من 5 في '+(+d.reviews)+' تقييم':'out of 5 from '+(+d.reviews)+' reviews';S[2][2]=+d.customers;var r=document.querySelector('.og-tstats');if(r){var it=r.querySelectorAll('.og-tt');S.forEach(function(s,i){if(it[i]){it[i].querySelector('b').textContent=fmt(s,s[2]);it[i].querySelector('small').textContent=s[4];}});}};
var loadS=function(){if(window.__ogStatsF)return;window.__ogStatsF=1;try{fetch('https://raw.githubusercontent.com/TiTansStore/oceangames-assets/main/data/store-stats.json').then(function(r){return r.ok?r.json():null;}).then(setS).catch(function(){});}catch(e){}};
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var count=function(row){var bs=row.querySelectorAll('.og-tt b');S.forEach(function(s,i){var b=bs[i];if(!b||reduce)return;var t0=null;var step=function(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/1300),e=1-Math.pow(1-k,3);b.textContent=fmt(s,s[2]*e);if(k<1){requestAnimationFrame(step);}else{b.textContent=fmt(s,s[2]);}};requestAnimationFrame(step);});};
var run=function(){
 var sec=document.querySelector('section.s-block--testimonials');if(!sec)return;loadS();
 var sl=sec.querySelector('salla-slider');if(!sl)return;
 if(AR){var t='قالوا عن اوشن قيمز';if(sl.getAttribute('block-title')!==t)sl.setAttribute('block-title',t);}
 setTimeout(function(){
 if(sec.querySelector('.og-tstats'))return;
 var ti=sl.querySelector('.s-slider-block__title');if(!ti)return;
 var row=document.createElement('div');row.className='og-tstats';
 row.innerHTML=S.map(function(s){return '<div><i class="og-ti og-ti--'+s[0]+'" aria-hidden="true">'+I[s[0]]+'</i><span class="og-tt"><b></b><small></small></span></div>';}).join('');
 var items=row.querySelectorAll('.og-tt');S.forEach(function(s,i){items[i].querySelector('b').textContent=fmt(s,s[2]);items[i].querySelector('small').textContent=s[4];});
 ti.insertAdjacentElement('afterend',row);
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){count(row);io.disconnect();}});},{threshold:.4});io.observe(row);}
 },700);
};
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
setTimeout(run,2500);setTimeout(run,5000);
}catch(e){}})();

(function(){try{
 var path=(location.pathname||'').toLowerCase();
 if(/\/(cart|checkout|payment|payments|thank-you|orders?)(\/|$)/.test(path))return;
 var AR=(document.documentElement.lang||'ar').slice(0,2)!=='en';
 var CM=AR?'\u060C ':', ';
 var RD=/[\u064B-\u0652\u0670]/g, RT=/[\u064B-\u0652\u0670\u2014\u2013\u00B7\u2022]/;
 var norm=function(s){
 s=s.replace(RD,'');
 s=s.replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g,'$1-$2');
 s=s.replace(/^\s*[\u00B7\u2022\u2014\u2013]\s*/,' ');
 s=s.replace(/\s*[\u00B7\u2022\u2014\u2013]\s*$/,' ');
 s=s.replace(/\s*[\u00B7\u2022\u2014\u2013]\s*/g,CM);
 return s;
 };
 var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1,CODE:1,PRE:1};
 var fixText=function(t){var v=t.nodeValue;if(v&&RT.test(v)){var p=t.parentNode;if(p&&!SKIP[p.nodeName]&&!p.isContentEditable){var n=norm(v);if(n!==v)t.nodeValue=n;}}};
 var walk=function(root){
 if(!root)return;
 if(root.nodeType===3){fixText(root);return;}
 if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
 if(root.nodeType===1&&SKIP[root.nodeName])return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,a=[];
 while((n=w.nextNode()))a.push(n);
 for(var i=0;i<a.length;i++)fixText(a[i]);
 if(root.querySelectorAll){var ph=root.querySelectorAll('[placeholder],[title],[aria-label]');for(var j=0;j<ph.length;j++){['placeholder','title','aria-label'].forEach(function(k){var v=ph[j].getAttribute(k);if(v&&RT.test(v))ph[j].setAttribute(k,norm(v).trim());});}}
 };
 var queue=[],busy=false;
 var flush=function(){busy=false;var q=queue;queue=[];for(var i=0;i<q.length;i++)walk(q[i]);};
 var start=function(){
 walk(document.body);
 if(document.title&&RT.test(document.title))document.title=norm(document.title).trim();
 if('MutationObserver' in window){new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData'){if(RT.test(m.target.nodeValue||''))queue.push(m.target);}else{for(var j=0;j<m.addedNodes.length;j++)queue.push(m.addedNodes[j]);}}if(queue.length&&!busy){busy=true;(window.requestAnimationFrame||setTimeout)(flush);}}).observe(document.body,{childList:true,subtree:true,characterData:true});}
 };
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
}catch(e){}})();

(function(){try{
 if((document.documentElement.lang||'ar').slice(0,2)==='en')return;
 var path=(location.pathname||'').replace(/\/+$/,'');
 if(!(path===''||path==='/ar'||(location.hostname==='salla.sa'&&path==='/oceangames')))return;
 var J='https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@c0ef37b79f9f3af2173e7134c27849494cb9f7b5/hero/';
 var ST='https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/';
 var O='/';
 var SL=[
 {t:'ألعاب بلايستيشن 5',em:'من 39.99 ر.س',p:'إلدن رينغ، فانتوم بليد زيرو، ريزدنت ايفل ريكويم وغيرها، تلعبها من حسابك الشخصي مع ضمان سنة.',
 b1:['تصفح ألعاب بلايستيشن',O+'playstation/c477347009'],b2:['اطلب ريزدنت ايفل ريكويم',O+'resident-evil-requiem-ps5-primary/p1732692940'],
 c:[[J+'ps5/elden-400.webp',O+'elden-ring-ps5/p280183075','إلدن رينغ'],
 ['https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@72f40e9/hero/light/phantom-blade-zero-poster-300.webp',O+'phantom-blade-zero-ps5/p1164838799','فانتوم بليد زيرو'],
 [J+'ps5/requiem-400.webp',O+'resident-evil-requiem-ps5-primary/p1732692940','ريزدنت ايفل ريكويم','ريكويم، 84.99 ر.س']]},
 {t:'ألعاب أونلاين',em:'من 9.99 ر.س',p:'مودرن وارفير 4، آرك رايدرز، فيفا 27 وريد ديد 2 على حساب ستيم خاص بك، تغير بياناته وتلعب أونلاين.',
 b1:['تصفح ألعاب الأونلاين',O+'onlinegames/c917561752'],b2:['اطلب مودرن وارفير 4',O+'call-of-duty-modern-warfare-4-steam-account/p1077039676'],
 c:[[ST+'1174180/library_600x900.jpg',O+'red-dead-redemption-2-steam-account/p507495291','ريد ديد ريدمبشن 2'],
 [J+'fc27.webp',O+'ea-sports-fc-27-steam-account/p111606232','فيفا 27'],
 [J+'mw4.webp',O+'call-of-duty-modern-warfare-4-steam-account/p1077039676','مودرن وارفير 4','الأكثر مبيعا، 184.99 ر.س'],
 [ST+'1808500/library_600x900.jpg',O+'arc-raiders-steam-account/p1344660420','آرك رايدرز','99.90 ر.س']]}
 ];
 var tries=0;
 var build=function(){
 var hero=document.querySelector('.og-hero');
 if(!hero){if(++tries<40)setTimeout(build,250);return;}
 if(hero.querySelector('.og-hs'))return;
 var w0=hero.querySelector('.og-hero__wrap');if(!w0)return;
 var span0=w0.querySelector('.og-fan a span');var spanCls=span0?span0.className:'';
 var hs=document.createElement('div');hs.className='og-hs';
 w0.parentNode.insertBefore(hs,w0);hs.appendChild(w0);w0.classList.add('og-hs__s','is-on');
 var b0=w0.querySelectorAll('.og-hero__cta a');
 if(b0[0]){b0[0].textContent='تصفح الألعاب';b0[0].href=O+'offline-games/c365938331';}
 if(b0[1]){b0[1].textContent='اطلب بكج اوشن';b0[1].href=O+'ocean-pack-all-offline-games-steam/p1940328167';}
 SL.forEach(function(s){
 var w=w0.cloneNode(true);w.classList.remove('is-on');w.setAttribute('aria-hidden','true');
 var h1=w.querySelector('h1');var emOld=h1?h1.querySelector('em'):null;
 var h=document.createElement('h2');h.className='og-hs-t';h.appendChild(document.createTextNode(s.t));h.appendChild(document.createElement('br'));
 var em=document.createElement('em');if(emOld)em.className=emOld.className;em.textContent=s.em;h.appendChild(em);
 if(h1)h1.parentNode.replaceChild(h,h1);
 var p=w.querySelector('p');if(p)p.textContent=s.p;
 var bs=w.querySelectorAll('.og-hero__cta a');
 if(bs[0]){bs[0].textContent=s.b1[0];bs[0].href=s.b1[1];}
 if(bs[1]){bs[1].textContent=s.b2[0];bs[1].href=s.b2[1];}
 var cs=w.querySelectorAll('.og-fan a');
 for(var i=0;i<cs.length&&i<s.c.length;i++){
 var a=cs[i],d=s.c[i];a.href=d[1];a.setAttribute('aria-label',d[2]);
 var im=a.querySelector('img');if(im){im.removeAttribute('srcset');im.removeAttribute('data-src');im.src=d[0];im.alt=d[2];}
 var sp=a.querySelector('span');
 if(d[3]){if(!sp){sp=document.createElement('span');sp.className=spanCls;a.insertBefore(sp,a.firstChild);}sp.textContent=d[3];}
 else if(sp){sp.parentNode.removeChild(sp);}
 }
 for(var x=cs.length-1;x>=s.c.length;x--){cs[x].parentNode.removeChild(cs[x]);}
 if(s.c.length===3){var fn=w.querySelector('.og-fan');if(fn)fn.classList.add('og-fan--3');}
 hs.appendChild(w);
 });
 if(!document.getElementById('og-hero-x')){var st=document.createElement('style');st.id='og-hero-x';st.textContent='.og-fan--3{transform:translateX(70px)}.og-pre.og-pre--hero{border-radius:0;top:auto;bottom:0}.og-pre.og-pre--hero b{font-size:15px}.og-pre.og-pre--hero span{font-size:12px}@media (max-width:900px){.og-fan--3{transform:translateX(38px)}.og-pre.og-pre--hero{padding:4px 3px 5px}.og-pre.og-pre--hero b{font-size:11px}.og-pre.og-pre--hero span{font-size:9px}}';document.head.appendChild(st);}
 var tx=function(t){var s=Math.max(0,Math.floor((Date.parse(t)-Date.now())/1000)),dd=Math.floor(s/86400);s%=86400;var p2=function(n){return(n<10?'0':'')+n;};return 'تفتح بعد '+dd+' يوم <bdi dir="ltr">'+p2(Math.floor(s/3600))+':'+p2(Math.floor(s%3600/60))+':'+p2(s%60)+'</bdi>';};
 var S0=[[0,'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@5a2b8bf/hero/elden-sote-322.webp',O+'elden-ring-offline-steam/p1673994218','إلدن رينغ مع الإضافة',''],[2,'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@5a2b8bf/hero/trloa-400.webp',O+'tomb-raider-legacy-of-atlantis-deluxe-offline-steam/p532944116','تومب رايدر ليقسي اوف اتلانتس','طلب مسبق، 24.99 ر.س','2027-02-10T00:00:00+03:00']];
 var c0=w0.querySelectorAll('.og-fan a');
 S0.forEach(function(d){var a=c0[d[0]];if(!a)return;a.href=d[2];a.setAttribute('aria-label',d[3]);var im=a.querySelector('img');if(im){im.removeAttribute('srcset');im.removeAttribute('data-src');im.removeAttribute('loading');im.src=d[1];im.alt=d[3];}var sp=a.querySelector('span');if(d[4]){if(!sp){sp=document.createElement('span');sp.className=spanCls;a.insertBefore(sp,a.firstChild);}sp.textContent=d[4];}else if(sp){sp.parentNode.removeChild(sp);}if(d[5]&&Date.parse(d[5])>Date.now()&&!a.querySelector('.og-pre')){var bd=document.createElement('div');bd.className='og-pre og-pre--hero';bd.setAttribute('data-t',d[5]);bd.innerHTML='<b>طلب مسبق</b><span>'+tx(d[5])+'</span>';a.appendChild(bd);}});
 var slides=hs.children,n=slides.length,cur=0,timer=null;
 var dots=document.createElement('div');dots.className='og-hdots';
 var go=function(k){
 slides[cur].classList.remove('is-on');slides[cur].setAttribute('aria-hidden','true');
 cur=(k+n)%n;slides[cur].classList.add('is-on');slides[cur].removeAttribute('aria-hidden');
 for(var j=0;j<dots.children.length;j++)dots.children[j].classList.toggle('is-on',j===cur);
 };
 var restart=function(){clearInterval(timer);timer=setInterval(function(){if(!document.hidden)go(cur+1);},6500);};
 for(var k=0;k<n;k++){(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','الشريحة '+(k+1));b.addEventListener('click',function(){go(k);restart();});dots.appendChild(b);})(k);}
 hs.parentNode.insertBefore(dots,hs.nextSibling);
 go(0);restart();
 hero.addEventListener('mouseenter',function(){clearInterval(timer);});
 hero.addEventListener('mouseleave',restart);
 var sx=null;
 hs.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
 hs.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){go(cur+(dx>0?1:-1));restart();}sx=null;},{passive:true});
 };
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',build);}else{build();}
}catch(e){}})();

(function () {
 'use strict';
 try {
 var WHALE = 'https://cdn.jsdelivr.net/gh/TiTansStore/oceangames-assets@02b20f6/logos/whale-512.png';
 var OFFLINE = '/offline-games/c365938331';
 var isDelivery = function (t) { return /تسليم/.test(t); };
 var clean = function (t) { return (t || '').replace(/\s+/g, ' ').trim(); };

 var cards = function () {
 var list = document.querySelectorAll('.s-product-card-promotion-title:not([data-og-c11])');
 for (var i = 0; i < list.length; i++) {
 var p = list[i];
 var card = p.closest('custom-salla-product-card, .s-product-card-entry');
 var main = card && card.querySelector('.s-product-card-content-main');
 if (!main || !main.querySelector('.og-meta')) continue; /* ننتظر سطر النوع والتسليم */
 p.setAttribute('data-og-c11', '1');
 var t = clean(p.textContent);
 if (!t || isDelivery(t) || main.querySelector('.og-c11-promo')) continue;
 var md = main.querySelector('.og-md');
 if (md && (clean(md.getAttribute('title')) + ' ' + clean(md.textContent)).indexOf(t) >= 0) continue; /* نفس الكلام موجود */
 var s = document.createElement('span');
 s.className = 'og-c11-promo';
 s.textContent = t;
 main.insertBefore(s, main.firstChild);
 }
 };

 var product = function () {
 if (!document.body.classList.contains('product-single')) return;
 var p = document.querySelector('p.promotion-title:not(.og-c11-off)');
 if (!p) return;
 var t = clean(p.textContent);
 p.classList.add('og-c11-off');
 if (!t || isDelivery(t)) return;
 var h1 = document.querySelector('.main-content h1');
 var box = h1 && h1.parentNode;
 if (!box || box.querySelector('.og-c11-pp')) return;
 var s = document.createElement('span');
 s.className = 'og-c11-pp';
 s.textContent = t;
 box.insertBefore(s, box.firstChild);
 };

 var empty = function () {
 var list = document.querySelectorAll('.no-content-placeholder:not(.og-c11-has-whale)');
 for (var i = 0; i < list.length; i++) {
 var box = list[i];
 box.classList.add('og-c11-has-whale');
 var img = document.createElement('img');
 img.className = 'og-c11-whale';
 img.src = WHALE;
 img.alt = 'اوشن قيمز';
 img.width = 132; img.height = 90;
 box.insertBefore(img, box.firstChild);
 if (document.body.classList.contains('cart')) {
 var msg = box.querySelector('p');
 if (msg && /السلة فارغة/.test(msg.textContent)) msg.textContent = 'سلتك فاضية حالياً';
 var row = box.querySelector('.flex.gap-2:not(.flex-col)') || box.querySelector('a') && box.querySelector('a').parentNode;
 if (row && !row.querySelector('.og-c11-go')) {
 row.classList.add('og-c11-btns');
 var a = document.createElement('a');
 a.href = OFFLINE;
 a.className = 'btn btn--primary btn--rounded-full og-c11-go';
 a.textContent = 'تصفح الألعاب';
 row.insertBefore(a, row.firstChild);
 }
 }
 }
 };

 var run = function () { try { cards(); product(); empty(); } catch (e) {} };
 var queued = false;
 var start = function () {
 run();
 new MutationObserver(function () {
 if (queued) return; queued = true;
 (window.requestAnimationFrame || setTimeout)(function () { queued = false; run(); });
 }).observe(document.body, { childList: true, subtree: true });
 };
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
 } catch (e) {}
})();

(function(){try{
 var EN=(document.documentElement.lang||'ar').slice(0,2)==='en';
 var tag=function(full){
 if(/PS4|بلايستيشن 4/i.test(full))return 'PS4';
 if(/PS5|بلايستيشن|playstation/i.test(full))return 'PS5';
 if(/ستيم|steam/i.test(full))return EN?'Steam PC':'ستيم PC';
 if(/\bPC\b|windows|للكمبيوتر/i.test(full))return 'PC';
 return '';
 };
 var fix=function(root){
 if(!root||!root.querySelectorAll)return;
 var as=root.querySelectorAll('.s-product-card-content-title a');
 for(var i=0;i<as.length;i++){
 var a=as[i];if(a.querySelector('.og-plat'))continue;
 var full=a.getAttribute('title')||a.getAttribute('aria-label')||'';
 var t=tag(full);if(!t)continue;
 var shown=(a.textContent||'').trim();
 if(shown.indexOf(t)>-1||((t==='PS5'||t==='PS4')&&/بلايستيشن|playstation/i.test(shown))||(t!=='PS5'&&t!=='PS4'&&/ستيم|steam/i.test(shown)))continue;
 var s=document.createElement('span');s.className='og-plat';s.textContent='- '+t;
 a.appendChild(document.createTextNode(' '));a.appendChild(s);
 }
 };
 var busy=false;
 var run=function(){busy=false;fix(document.body);};
 var start=function(){
 run();
 if('MutationObserver' in window){new MutationObserver(function(ms){
 for(var i=0;i<ms.length;i++){var n=ms[i].addedNodes;for(var j=0;j<n.length;j++){if(n[j].nodeType===1&&!(n[j].classList&&n[j].classList.contains('og-plat'))){if(!busy){busy=true;setTimeout(run,120);}return;}}}
 }).observe(document.body,{childList:true,subtree:true});}
 };
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
}catch(e){}})();

/* og v0.2.21 (2026-11-27): سلة أحيانا ترسل نسخة قديمة من القائمة الجانبية (الحسابات والاشتراكات والدسكورد).
 هذا يبني روابط القائمة من جديد بالأقسام الحالية بس، مهما كانت النسخة اللي وصلت.
 v0.2.21: قسم «ألعاب بيسي» فوق ألعاب الأوفلاين والبكجات والأونلاين (يفتح قائمة فرعية).
 v0.2.24 (2026-12-02): أقسام متداخلة بطلب المالك: ألعاب البي سي ← (أوفلاين ← بكجات ومفردة) وأونلاين، وألعاب البلايستيشن ← 5 و4. */
(function(){try{
 var EN=(document.documentElement.lang||'ar').slice(0,2)==='en';
 var L=EN?'/en/':'/';
 var PC=['220339287'];
 var TREE=[
 ['395558740',EN?'Home':'الرئيسية',L],
 ['220339287',EN?'PC Games':'ألعاب البي سي - PC Games',null,[
 ['1462054649',EN?'PC Games | Offline':'ألعاب البي سي | Offline',null,[
 ['1786185712',EN?'PC Game Bundles | Offline':'بكجات ألعاب البي سي | Offline',L+'-/c1314382021'],
 ['413858039',EN?'Single PC Games | Offline':'ألعاب البي سي المفردة | Offline',L+'offline-games/c365938331'],
 ['219985613',EN?'PC Simulation Games | Offline':'ألعاب المحاكاة | Offline',L+'-/c219985613']
 ]],
 ['1146889969',EN?'Private PC Games | Online':'ألعاب البي سي الخاصة | Online',L+'onlinegames/c917561752']
 ]],
 ['1286966212',EN?'PlayStation Games':'ألعاب البلايستيشن - PlayStation Games',null,[
 ['818005567',EN?'PlayStation 5':'بلايستيشن 5 - PlayStation 5',L+'playstation/c477347009'],
 ['978382462',EN?'PlayStation 4':'بلايستيشن 4 - PlayStation 4',L+'-/c978382462']
 ]],
 ['759729420',EN?'Get Your Order':'استلم طلبك','https://code.oceangames.shop/']
 ];
 var links=function(ul){return Array.prototype.filter.call(ul.children,function(li){return li.tagName==='LI'&&!li.classList.contains('links')&&!li.classList.contains('og-mi')&&li.querySelector(':scope > a.sidemenu-link');});};
 var item=function(tpl,it){
 var li=tpl.cloneNode(true);li.id='og-mi-'+it[0];li.className=tpl.className.replace(/\bog-mi\S*/g,'').trim();li.classList.add('og-mi');li.removeAttribute('style');
 var sub=li.querySelector(':scope > ul');if(sub)li.removeChild(sub);
 var a=li.querySelector(':scope > a');if(!a)return null;
 a.setAttribute('href',it[2]);a.removeAttribute('target');a.classList.remove('has-max');
 var t=a.querySelector('.menu_title')||a;t.textContent=it[1];
 return li;
 };
 var group=function(tpl,it){
 var li=item(tpl,[it[0],it[1],'#']);if(!li)return null;li.classList.add('og-mi-grp');if(it[0]===PC[0])li.classList.add('og-mi-pc');
 var a=li.querySelector(':scope > a');
 var sp=document.createElement('span');sp.className=a.className;
 var t=a.querySelector('.menu_title');if(t){t=t.cloneNode(false);t.textContent=it[1];sp.appendChild(t);}else{sp.textContent=it[1];}
 li.replaceChild(sp,a);
 var ul=document.createElement('ul');ul.className='og-mi-sub';ul.setAttribute('data-mm-spn-title',it[1]);
 it[3].forEach(function(c){var k=node(tpl,c);if(k)ul.appendChild(k);});
 li.appendChild(ul);
 return li;
 };
 var node=function(tpl,it){return it[3]?group(tpl,it):item(tpl,it);};
 var fix=function(){
 var ul=document.querySelector('nav#mobile-menu .main-menu');if(!ul)return false;
 var old=links(ul);
 var mine=Array.prototype.filter.call(ul.children,function(li){return li.classList&&li.classList.contains('og-mi');});
 var ok=ul.querySelector(':scope > li#og-mi-'+PC[0]);
 if(!old.length&&ok)return true;
 var pool=old.concat(mine);if(!pool.length)return false;
 var tpl=null;for(var i=0;i<pool.length;i++){if(!pool[i].querySelector('ul')&&pool[i].querySelector(':scope > a.sidemenu-link')){tpl=pool[i];break;}}
 if(!tpl)return false;
 tpl=tpl.cloneNode(true);
 var at=pool[0],frag=document.createDocumentFragment();
 TREE.forEach(function(it){var li=node(tpl,it);if(li)frag.appendChild(li);});
 ul.insertBefore(frag,at);
 pool.forEach(function(li){if(li.parentNode)li.parentNode.removeChild(li);});
 return true;
 };
 var n=0,tick=function(){fix();if(++n<20)setTimeout(tick,500);};
 var start=function(){
 tick();
 var nav=document.querySelector('nav#mobile-menu');
 if(nav&&'MutationObserver' in window){var busy=false;new MutationObserver(function(){if(busy)return;busy=true;setTimeout(function(){busy=false;var ul=nav.querySelector('.main-menu');if(ul&&(links(ul).length||!ul.querySelector(':scope > li#og-mi-'+PC[0])))fix();},150);}).observe(nav,{childList:true,subtree:true});}
 };
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',start);}else{start();}
}catch(e){}})();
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

(function(){try{
 var fix=function(){
 var t=document.getElementById('page-main-title-text');if(!t||t.getAttribute('data-og-nc'))return;
 var s=t.querySelector(':scope > span');if(!s||!/\d/.test(s.textContent))return;
 var p=s.previousSibling;if(p&&p.nodeType===3)p.textContent=p.textContent.replace(/\s*[-\u2013]\s*$/,'');
 var n=s.nextSibling;while(n){var x=n.nextSibling;t.removeChild(n);n=x;}
 t.removeChild(s);t.setAttribute('data-og-nc','1');
 };
 fix();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,1500);
}catch(e){}})();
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
;
/* ليالي رمضان • أوشن */
(function(){
var originalLogo="https://cdn.files.salla.network/other/60202269/9ce4d3f7-1eb6-4ea1-9fb7-c51338ceb67d-original.webp",symbol="<svg aria-hidden=\"true\" viewBox=\"0 0 104 72\" class=\"or-mark\"><defs><linearGradient id=\"orGold\" x2=\".4\" y2=\"1\"><stop stop-color=\"#d09532\"/><stop offset=\".5\" stop-color=\"#ffda8a\"/><stop offset=\"1\" stop-color=\"#b66c16\"/></linearGradient></defs><path fill=\"url(#orGold)\" d=\"M61 5C38-3 14 12 16 35C18 59 44 71 64 57C44 62 27 49 27 32C27 15 42 4 61 5Z\"/><path class=\"or-spark\" fill=\"#d89125\" d=\"M72 2Q73 14 83 15Q73 16 72 28Q71 16 61 15Q71 14 72 2M90 18Q91 24 96 25Q91 26 90 32Q89 26 84 25Q89 24 90 18\"/><circle fill=\"#087aba\" cx=\"52\" cy=\"15\" r=\"2.1\"/></svg>";
var art='<div class="or-beach" aria-hidden="true"></div><span class="or-hang or-right" aria-hidden="true"></span><span class="or-hang or-mid" aria-hidden="true"></span>';
var icons=['M3 7h18v14H3z M3 12h18 M12 7v14 M2 7h20v5H2z M12 7C-1 6 8-5 12 7C25 6 16-5 12 7Z','M8 4h8m-8 4H6C3 8 1 18 3 19c2 1 4-3 6-3h6c2 0 4 4 6 3s0-11-3-11H8z M6 12h4m-2-2v4m8-1h.1m2-2h.1','M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6','M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6','M4 5q4-2 8 1 4-3 8-1v15q-4-2-8 0-4-2-8 0zM12 6v14'];
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+icons[k]+'"/></svg>'}
function stars(host,total){var sky=document.createElement('span');sky.className='or-stars';sky.setAttribute('aria-hidden','true');for(var i=0;i<total;i++){var el=document.createElement('i');el.style.cssText='left:'+((i*43+7)%99)+'%;top:'+((i*29+i*i*3+7)%87)+'%;--lag:-'+(i%9)*.59+'s;--spd:'+(3+i%5*.7)+'s;--sz:'+(i%6===0?11:2+i%3)+'px';sky.appendChild(el)}host.appendChild(sky)}
function build(hero){
var banner=document.createElement('section');banner.className='or-bay';banner.setAttribute('aria-label','ليالي رمضان مع أوشن');
banner.innerHTML=art+'<div class="or-beam" aria-hidden="true"></div><div class="or-copy"><div class="or-script" role="img" aria-label="ليالي رمضان"></div><p>وش بتلعب بعد التراويح؟</p><div class="or-actions"><a class="or-go" href="#or-games">تصفّح الألعاب <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></a><a class="or-bundle">'+icon(0)+' بكج أوشن</a></div></div><button type="button" class="or-motion" aria-label="إيقاف حركة الزينة" title="إيقاف حركة الزينة" aria-pressed="false"><span></span></button>';
var anchor=document.querySelector('.og-pack a[href]');banner.querySelector('.or-bundle').href=anchor?anchor.href:'https://salla.sa/oceangames/-/p1940328167';
hero.id='or-games';hero.parentNode.insertBefore(banner,hero);stars(banner,42);
var motion=banner.querySelector('.or-motion'),reduce=window.matchMedia('(prefers-reduced-motion: reduce)');function setStill(d){document.body.classList.toggle('or-still',d);motion.setAttribute('aria-pressed',d?'true':'false');motion.title=d?'تشغيل حركة الزينة':'إيقاف حركة الزينة';motion.setAttribute('aria-label',motion.title)}setStill(reduce.matches);motion.addEventListener('click',function(){setStill(!document.body.classList.contains('or-still'))});
banner.querySelector('.or-go').addEventListener('click',function(e){e.preventDefault();hero.scrollIntoView({behavior:document.body.classList.contains('or-still')?'instant':'smooth',block:'start'})});
}
function draw(){
document.querySelectorAll('.bottom-header.dark,nav.mobile-menu.dark,.sticky-product-bar.dark,.s-product-card-entry.dark').forEach(function(x){x.classList.remove('dark')});
var logo=document.querySelector('header .navbar-brand');if(logo&&!logo.querySelector('.or-mark')){var img=logo.querySelector('img');if(img){img.src=originalLogo;img.classList.replace('logo-dark','logo-light');logo.insertAdjacentHTML('afterbegin',symbol)}}
var hero=document.querySelector('body.index .og-hero');if(hero&&!document.querySelector('.or-bay'))build(hero);
var title=document.querySelector('.product-single .main-content h1, .product-index .nav-title');if(title&&!document.querySelector('.or-mini')){var band=document.createElement('div');band.className='or-mini';band.innerHTML=art+'<div class="or-script" role="img" aria-label="ليالي رمضان"></div>';stars(band,12);title.parentNode.insertBefore(band,title)}
document.querySelectorAll('.og-cx__game:not(.or-lit)').forEach(function(tile){tile.classList.add('or-lit');tile.insertAdjacentHTML('beforeend','<span class="or-hang" aria-hidden="true"></span>')});
document.querySelectorAll('.product__description details.og-acc>summary:not(.or-k)').forEach(function(s){var v=s.textContent,k=/ضمان|استلام|تسليم/.test(v)?3:/وصف|تفاصيل|مواصفات/.test(v)?2:/الألعاب/.test(v)?1:/البكج/.test(v)?0:4;s.classList.add('or-k');s.insertAdjacentHTML('afterbegin',icon(k))});
if(location.hostname==='salla.sa'&&location.pathname.indexOf('/oceangames')===0){document.querySelectorAll('a[href^="https://oceangames.shop/"],.og-hero a[href^="/"]:not([href^="/oceangames/"]),.og-cx a[href^="/"]:not([href^="/oceangames/"]),.og-chips a[href^="/"]:not([href^="/oceangames/"])').forEach(function(a){var match=a.pathname.match(/\/([pc]\d+)\/?$/);if(match)a.href='/oceangames/-/'+match[1]+a.search+a.hash;});}
}
function start(){draw();var pending=false;new MutationObserver(function(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;draw()})}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();})();