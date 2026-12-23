/* Ortak davranış: tema, menü, flashcard, tüm cevaplar, adımlı animasyon, "Bu bölümde". */
/* app.js */
(function(){
'use strict';
var doc=document, root=doc.documentElement;
function $(s,c){return (c||doc).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

// Tema
var tb=$('#temaBtn');
var AY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z"/></svg>';
var GUNES='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>';
function temaYaz(){var d=root.getAttribute('data-theme')==='dark';tb.innerHTML=d?GUNES:AY;tb.setAttribute('aria-label',d?'Açık temaya geç':'Koyu temaya geç')}
tb.addEventListener('click',function(){
  var n=root.getAttribute('data-theme')==='dark'?'light':'dark';
  root.setAttribute('data-theme',n);store('ders-tema',n);temaYaz();
});
temaYaz();

// Mobil menü
var menu=$('#menu'), mb=$('#menuBtn');
mb.addEventListener('click',function(){
  var a=menu.classList.toggle('acik');mb.setAttribute('aria-expanded',a?'true':'false');
});
function menuKapat(){menu.classList.remove('acik');mb.setAttribute('aria-expanded','false')}
menu.addEventListener('click',function(e){if(e.target.tagName==='A')menuKapat()});
doc.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&menu.classList.contains('acik')){menuKapat();mb.focus()}
});

// Flashcard
doc.addEventListener('click',function(e){
  var k=e.target.closest&&e.target.closest('.kart');
  if(k)k.classList.toggle('cevrildi');
});
$$('.kart').forEach(function(k){k.setAttribute('tabindex','0');k.setAttribute('role','button');
  k.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();k.classList.toggle('cevrildi')}})});

// Aktif menü
var links=$$('#menu a');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){
      links.forEach(function(a){a.classList.toggle('aktif',a.getAttribute('href')==='#'+e.target.id)});
    }});
  },{rootMargin:'-20% 0px -70% 0px'});
  $$('.bolum').forEach(function(s){io.observe(s)});
}

// Tüm cevapları aç/kapat
var ak=$('#acKapa'), hepsiAcik=false;
ak.addEventListener('click',function(){
  hepsiAcik=!hepsiAcik;ak.setAttribute('aria-pressed',hepsiAcik?'true':'false');
  $$('details.soru').forEach(function(d){d.open=hepsiAcik});
  $$('.kart').forEach(function(k){k.classList.toggle('cevrildi',hepsiAcik)});
});

// Bildirimsel adımlı animasyon: .anim içindeki [data-adim="açıklama"] öğeleri sırayla görünür.
// Oynat / Adım / Sıfırla kendiliğinden eklenir; hareket azaltmada Oynat her şeyi birden gösterir.
$$('.anim').forEach(function(box){
  var adim=$$('[data-adim]',box);if(!adim.length)return;
  var i=-1,tm=null;
  var bar=doc.createElement('div');bar.className='kontrol';
  function dugme(ad,fn){var b=doc.createElement('button');b.type='button';b.textContent=ad;b.addEventListener('click',fn);bar.appendChild(b);return b}
  var cap=doc.createElement('div');cap.className='aciklama';cap.setAttribute('aria-live','polite');
  function git(k){
    i=k;
    adim.forEach(function(a,j){a.classList.toggle('gorunur',j<=i);a.classList.toggle('simdi',j===i)});
    cap.textContent=i<0?'Başlangıç':(i+1)+'/'+adim.length+': '+adim[i].getAttribute('data-adim');
  }
  function dur(){clearInterval(tm);tm=null;oynat.textContent='▶ Oynat'}
  var oynat=dugme('▶ Oynat',function(){
    if(tm){dur();return}
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){git(adim.length-1);return}
    if(i>=adim.length-1)git(-1);
    oynat.textContent='⏸ Duraklat';git(i+1);
    tm=setInterval(function(){if(i<adim.length-1)git(i+1);else dur()},1500);
  });
  dugme('⏭ Adım',function(){dur();git(i<adim.length-1?i+1:-1)});
  dugme('↺ Sıfırla',function(){dur();git(-1)});
  box.appendChild(bar);box.appendChild(cap);git(-1);
});

// Kaydırılabilir kod blokları ve tablolar klavyeyle odaklanabilsin; boş tablo başlıklarına gizli metin
function preOdak(){
  $$('pre,table,.tw').forEach(function(p){
    var k=p.scrollWidth>p.clientWidth+1||p.scrollHeight>p.clientHeight+1;
    if(k)p.setAttribute('tabindex','0');else if(p.getAttribute('tabindex')==='0'&&!p.classList.contains('kart'))p.removeAttribute('tabindex');
  });
}
function thAd(){$$('th').forEach(function(h){if(!h.textContent.trim()&&!h.querySelector('input,button,select')&&!h.getAttribute('aria-label')){var s=doc.createElement('span');s.className='gizli';s.textContent='İşlem';h.appendChild(s)}})}
thAd();window.addEventListener('load',thAd);
preOdak();window.addEventListener('resize',preOdak);window.addEventListener('load',preOdak);

// "Bu bölümde": geniş ekranda sağdaki yapışkan alt başlık listesi
(function(){
  var toc=doc.createElement('nav');toc.className='toc';toc.setAttribute('aria-label','Bu bölümde');toc.hidden=true;
  var bas=doc.createElement('p');bas.className='toc-baslik';bas.textContent='Bu bölümde';toc.appendChild(bas);
  var listeler={},n=0,hs=[];
  $$('.bolum').forEach(function(sec){
    var items=$$('h3',sec);if(!items.length)return;
    var ol=doc.createElement('ol');ol.hidden=true;
    items.forEach(function(h){
      if(!h.id)h.id=sec.id+'-alt-'+(++n);
      var c=h.cloneNode(true);$$('.prob-etiket',c).forEach(function(x){x.remove()});
      var li=doc.createElement('li'),a=doc.createElement('a');
      a.href='#'+h.id;a.textContent=c.textContent.replace(/\s+/g,' ').trim();
      li.appendChild(a);ol.appendChild(li);h._toc=a;h._sec=sec.id;hs.push(h);
    });
    listeler[sec.id]=ol;toc.appendChild(ol);
  });
  if(!hs.length||!('IntersectionObserver' in window))return;
  doc.body.appendChild(toc);
  var aktifSec=null,gorunen={};
  function goster(){
    var sec=aktifSec;
    Object.keys(listeler).forEach(function(k){listeler[k].hidden=k!==sec});
    toc.hidden=!sec||!listeler[sec];
    var secH=hs.filter(function(h){return h._sec===sec});
    var aktif=null;
    secH.forEach(function(h){if(gorunen[h.id]===true)aktif=h});
    if(!aktif){secH.forEach(function(h){if(h.getBoundingClientRect().top<innerHeight*.3)aktif=h})}
    hs.forEach(function(h){if(h===aktif)h._toc.setAttribute('aria-current','true');else h._toc.removeAttribute('aria-current')});
    if(aktif&&listeler[sec]){var a=aktif._toc,r=a.getBoundingClientRect(),t=toc.getBoundingClientRect();
      if(r.bottom>t.bottom||r.top<t.top+30)toc.scrollTop+=r.top-t.top-t.height/2}
  }
  var ioH=new IntersectionObserver(function(es){
    es.forEach(function(e){gorunen[e.target.id]=e.isIntersecting});goster();
  },{rootMargin:'-12% 0px -78% 0px'});
  hs.forEach(function(h){ioH.observe(h)});
  var ioS=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){aktifSec=e.target.id;goster()}});
  },{rootMargin:'-20% 0px -70% 0px'});
  $$('.bolum').forEach(function(s){ioS.observe(s)});
})();

// Yazdırma: details açılsın
var onceki=[];
window.addEventListener('beforeprint',function(){
  onceki=$$('details').map(function(d){var o=d.open;d.open=true;return o});
});
window.addEventListener('afterprint',function(){
  $$('details').forEach(function(d,i){d.open=onceki[i]});
});
})();
