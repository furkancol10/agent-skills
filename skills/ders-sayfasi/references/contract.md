# Bileşen sözleşmesi

Projeye `CONTRACT.md` olarak kopyalanır; her bölüm ajanı uyar. Canlı örnek: `assets/ornek-bolum.html`.

## Dosyalar
- `src/sections/NN-ad.html`, `src/css/ad.css`, `src/js/ad.js`. Sıra dosya adından gelir (`base.css` ve `app.js` hep başta).
- `meta.json`: `{"title": "Ders adı", "subtitle": "Final Rehberi", "description": "...", "output": "../Ders.html"}`
- Sayfa offline çalışır: CDN, dış font, dış görsel yok; diyagramlar satır içi SVG.

## Bölüm
- `<section class="bolum" id="..." data-title="3. Konu">`, içinde bir `h2`, alt konular `h3` ("Bu bölümde" listesi `h3`'lerden üretilir).
- Bölüm numarası yalnız `data-title`'da (yan menü) durur; `h2`/`h3` metni numarasız başlar.

## Kutular
`<div class="kutu TÜR"><p class="kutu-baslik">...</p>...</div>`

| Tür | Başlık | Kullanım |
|---|---|---|
| `not-al` | 📝 Burayı not al | **En önemli öğe.** Her alt konunun sonunda, deftere yazılacak kısa maddeler |
| `benzetme` | 💡 Benzetme | Günlük hayattan örnek |
| `sinav` | ✍️ Sınavda böyle yaz | Hocanın soru tarzında örnek cevap |
| `dikkat` | ⚠️ Dikkat | Tuzak, karıştırılan ikililer |

## Test
- Soru: `<details class="soru"><summary>Soru?</summary><div class="cevap">...</div></details>`
- Flashcard: `<div class="kartlar"><div class="kart"><div class="on">Ön</div><div class="arka">Arka</div></div></div>`

## Animasyon
- Basit akış: `<div class="anim">` içinde `[data-adim="açıklama"]` öğeleri. Oynat/Adım/Sıfırla `app.js`'ten gelir, JS yazılmaz.
- Özel animasyon veya simülatör: `src/js/ad.js` IIFE, bölüm kökü yoksa hemen döner; `src/css/ad.css` her seçici `#id` kapsamlı; renkler `base.css` değişkenlerinden.
  Üç düğme (Oynat, Adım, Sıfırla) ve `prefers-reduced-motion` zorunlu. Düğmeler `.kontrol` içinde.
- Hesap: DOM'suz saf çekirdek ayrı dosyada (`src/js/0-ad-core.js`, tarayıcıda global + node'da `module.exports`).

## İlerleme
Sayfa okunur, işaretlenmez: checkbox, "Bitirdim" düğmesi ve ilerleme sayacı yoktur (`build.py` checkbox'ta durur).
Çalışma planı: tarih aralıklı kısa dönemler, her biri bir `.kutu` içinde birkaç madde.
