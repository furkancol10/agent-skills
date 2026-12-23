---
name: ders-sayfasi
description: Ders PDF'lerinden (slayt, problem seti, eski sorular) tek dosyalık etkileşimli çalışma sayfası (HTML) üretir veya günceller. Kullan - "/ders-sayfasi", "pdfleri anlat", "ders çalışma sayfası", "sınava hazırla html", "klasöre yeniden bak" (mevcut sayfaya yeni PDF).
---

# Ders çalışma sayfası

PDF'ler → tek, offline HTML: anlatım, "Burayı not al" kutuları, animasyonlar, kendini test.

`<S>` = bu skill klasörü, `<D>` = ders klasörü, `<P>` = `<D>/<ad>-calisma`.
Ana oturum **yönetir**: envanter, sorular, ajanlar, karar. Başlamadan [references/tercihler.md](references/tercihler.md) oku.
Mevcut sayfaya ekleme ise doğrudan 8. adım.

## 1. Envanter
`ls -R <D>`; her PDF için `pdfinfo` ve `pdftotext f.pdf - | wc -w`.
- 0'a yakın kelime = taranmış. Önce aynı destenin metinli (eski yıl) kopyasını ara; yoksa ≤70 dpi render, PIL ile contact sheet, yalnız gereken sayfaları büyük aç.
- Alt klasörlerdeki geçmiş yıl materyali ön bilgidir; öncelik bu dönemin PDF'leri.

Bitti: her PDF için sayfa, kelime sayısı, konu ve türü (slayt / problem / soru) listede.

## 2. Kullanıcıya sor
Tek `AskUserQuestion`, ≤4 soru:
- Kapsam: hangi sınav, hangi tarih?
- Hocanın soru tarzı (ör. klasik: "ne işe yarar, faydası, örnek")?
- Çizdirilen şekil var mı? Aday diyagramları slaytlardan önce sen bul ve seçenek olarak göster.
- Anlatım tarzı ve özellikler: animasyon, şekil çizme pratiği, kendini test, hesap simülatörü. Varsayılan anlatım: detaylı, her alt konu sonunda "Burayı not al".

Bitti: dört konunun cevabı var (kullanıcının zaten söylediği sorulmaz).

## 3. Proje iskeleti
```bash
mkdir -p <P>/src/{sections,css,js}
cp <S>/assets/{template.html,build.py} <P>/
cp <S>/assets/base.css <P>/src/css/ ; cp <S>/assets/app.js <P>/src/js/
cp <S>/references/contract.md <P>/CONTRACT.md
```
`<P>/meta.json` yaz (alanlar CONTRACT.md'de; `output` = `../<Ad>.html`). `assets/ornek-bolum.html` bileşen örneğidir, sayfaya kopyalanmaz.
Giriş (sınav taktiği) ve çalışma planı da birer bölümdür; plan kısa dönemler halinde.

## 4. Bölüm ajanları (paralel)
Sonnet, medium; hesap/simülatör bölümü high. Her ajan yalnız kendi section/css/js dosyalarının sahibi. Brief:
> `<P>/CONTRACT.md` oku. Kaynak: `<PDF yolları>`; sınav tarzı: `<tarz>`, örnek sorular: `<yollar>`. Sahip olduğun dosyalar: `<liste>`. Bitti: her alt konuda not kutusu; bölüm sonunda ≥12 soru ve ≥12 flashcard; istenen animasyonlar; `node --check` temiz; `python3 build.py` sonrası headless konsolda 0 hata. Rapor ≤150 kelime.

Hesap içeren konuda brief'e ekle: saf çekirdek + önce bilinen kitap örnekleriyle kırmızı testler, sonra kod.

## 5. Doğrulama (yazan kendini onaylamaz)
1. Her bölüme, onu yazmamış taze denetçi (Sonnet): kaynak PDF'e karşı olgusal kontrol; yalnız açık hataları düzeltir.
2. Bir Opus, salt okunur: hesapları elle yeniden yapar, bölümler arası tutarsızlık arar. Bulguları başka bir ajan düzeltir.
3. Çapraz model (Gem vb.) kullanıcının genel kurallarına göre; kullanıcı kapattıysa kullanılmaz.

Bitti: her bulgu ya düzeltildi ya da gerekçesiyle reddedildi.

## 6. Tasarım
[references/design.md](references/design.md) izle.

## 7. E2E
Playwright (tarayıcılar `~/.cache/ms-playwright`'ta olabilir), 1440 ve 390 genişlik: konsol 0, iç bağlantılar, tema kalıcılığı, details ve flashcard, her animasyonda Adım/Sıfırla, simülatörde bilinen sonuçlar, mobil yatay taşma, axe.
Test eden ajan yalnız raporlar; düzeltmeyi başka ajan yapar, sonra test tekrar koşar.

## 8. Yeni PDF
"Klasöre yeniden bak": `ls -R <D>` ile yeni ve silinen dosyaları envanterle karşılaştır; yeni bölüm ekle (4-5, 7), planı güncelle, derle.
`<P>` silinmişse kullanıcıya söyle: HTML'den `src/` yeniden çıkarılmalı.

## 9. Kapanış
- Başlattığın sunucu ve arka plan süreçlerini durdur; ajanlar `http.server` bırakabilir (`ps` ile bak, yalnız bu işte başlatılanları durdur).
- Sor: kaynak klasörü `<P>` kalsın mı, yalnız HTML mi? Yalnız HTML kalırsa sonradan ekleme zorlaşır. Silmeden önce açık onay al.
