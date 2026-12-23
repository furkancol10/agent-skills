# Tasarım geçişi

**Varsayılan yön:** sakin "çalışma defteri". Soluk açık zemin, sıcak koyu tema, serif okuma fontu, ~42rem satır. Sayfadaki en belirgin öğe "Burayı not al" kutusu (sarı yapışkan not, bant, fosforlu başlık; koyuda koyu kehribar). Mobilde dokunma hedefi 44px. `assets/base.css` bu yönü zaten kurar; geçiş onu rafine eder.

**Kaçın (AI-slop):** mor/mavi gradyan, cam efekti, her şeyi kart yapmak, kart içinde kart, renkli sol kenar şeridi, büyük istatistik blokları, gradyan metin, süs animasyonu.

## Impeccable
1. Kurmadan önce paketin deposunu, `SKILL.md`'sini ve kuracağı hook'ları oku; ne çalıştıracağını kullanıcıya bir satırda söyle.
2. Proje klasöründe: `npx impeccable install --project --providers=claude -y`
3. `init` → `document` → `critique` → `typeset` / `layout` / `colorize` / `polish` → `critique`.
4. Düzeltmeler `src/` dosyalarına yazılır (üretilen HTML'e değil), sonra `python3 build.py`.

**Puan (isteğe bağlı):** `/jury` geçişten önce ve sonra; bitince bıraktığı sunucuları kontrol et.
