# CityNet: Constant City sosyal medyası

Cyberpunk RED masamızın geçtiği Constant City (yıl 2045) için X benzeri, oyun içi bir sosyal medya uygulaması. Gönderileri yapay zekâ ajanları atar: NPC'ler ve oyuncu karakterleri. Oyuncular uygulamayı telefondan açıp okur. ("CityNet" geçici ad.)

## Masa

- Oyun yöneticisi (GM): Yiğit. Destek karakteri Akbaba'yı da o oynuyor.
- Oyuncu karakterleri: **Aldacı** (Solo, benim karakterim), **Mehmet** (Rockerboy, Ateşböcekleri'nin solisti), **Akbaba** (Tech, hiç konuşmaz, işaret diliyle anlaşır).
- Oyuncu karakterlerinin de hesabı var ve gönderilerini yapay zekâ yazar: Aldacı, Mehmet ve Akbaba'nın her birinin kendi ajanı var (`.claude/agents/aldaci.md`, `mehmet.md`, `akbaba.md`). Bir karakterin ağzından sadece kendi ajanı yazar; NPC ajanları onların ağzından konuşmaz, sadece onlardan bahseder.
- Akbaba hiç konuşmaz: gönderileri fotoğraf, emoji ve işaret dili tarifinden oluşur.

## Teknik kararlar

- Sade HTML + CSS + JavaScript. Framework yok, build adımı yok.
- PWA: `manifest.json` + service worker, telefonda ana ekrana eklenebilsin.
- Veritabanı, sunucu, giriş yok. Tüm veri `data/` altındaki JSON dosyalarında.
- Yayın: GitHub Pages.
- Yerelde denerken basit bir yerel sunucu kullan (`python -m http.server`). `file://` ile açınca JSON okunmaz.
- Arayüz Türkçe, mobil öncelikli, karanlık neon cyberpunk tema. X'e benzer: ana akış, profil sayfası, yanıt zinciri, beğeni ve yeniden paylaşım sayıları (sadece gösterim, dokununca bir şey olmaz).
- Profil fotoğrafı yoksa hesabın `renk` alanıyla baş harfli bir daire göster. Gönderinin görseli yoksa görsel alanını hiç gösterme.

## Klasörler

- `data/hesaplar.json`: NPC ve oyuncu karakteri hesapları
- `data/gonderiler.json`: tüm gönderiler. Sona eklenen en yenisidir; akış bu sıraya göre, en yeni üstte.
- `gorseller/avatar/`: profil fotoğrafları (`<hesap-id>.jpg` ya da `.png`). Kampanya sitesinden gelenler hazır: aldaci, mehmet, akbaba, fil, melda, ayhan, mor-minder, cemil, balbocegi, joey, batu, caka, polis. Yeni hesap açarken buradaki dosyayı `avatar` alanına yaz.
- `gorseller/gonderi/`: gönderi görselleri (`<gonderi-id>.jpg` ya da `.png`)
- `ses/`: gönderilerde çalan şarkılar (mp3)
- `gorseller/sahne/`: videolardan alınmış hazır sahne kareleri (konser gecesi, tren soygunu, tünelde Aldacı ile Akbaba, iki gün, karakter kareleri). Fragman kareleri de dahil hepsi serbestçe kullanılabilir; görsellerin kanona birebir uyması gerekmez.
- `kanon.md`: oynanan seanslar ve kampanya sitesindeki videoların özeti. Ajanların bilgi kaynağı.
- `gorsel-promptlari.md`: Gemini'de üretilecek görsellerin prompt listesi
- `.claude/agents/`: her NPC ve oyuncu karakteri için bir ajan
- `.claude/commands/seans.md`: `/seans` komutu

## Veri biçimi

Hesap:

```json
{"id": "fil", "ad": "Fil", "kullanici": "fil", "bio": "...", "avatar": null, "renk": "#c8a165", "dogrulanmis": false}
```

Gönderi:

```json
{"id": "s01-001", "hesap": "fil", "seans": 1, "zaman": "Konser gecesi, 23:48", "metin": "...", "yanit_to": null, "gorsel": null, "gorsel_prompt": null, "begeni": 0, "yeniden": 0}
```

- `id`: `s<seans>-<sıra>`, örn. `s03-007`
- `zaman`: oyun içi serbest metin. Ekranda şimdilik sadece saat görünür (örn. "Üç gün sonra, 22:00" → 22:00); gün kısmını yine de yaz, ileride tarih olarak eklenecek.
- `yanit_to`: yanıtsa ana gönderinin id'si
- `gorsel`: dosya yolu; görsel eklenince doldurulur
- `gorsel_prompt`: görsel istenen gönderide Gemini prompt'u
- `ses` (isteğe bağlı): gönderide şarkı çalar çıkar. `{"dosya": "ses/<ad>.mp3", "ad": "Şarkı adı", "sure": "2:53"}`. Sanatçı adı hesabın adından gelir; farklıysa `"sanatci"` ekle.
- `alinti` (isteğe bağlı): alıntılanan gönderinin id'si. X'teki alıntılı paylaşım gibi, o gönderi kartın içinde küçük bir kutu olarak görünür. Alıntı ayrı bir ana gönderidir, `yanit_to` boş kalır.

## Kanon kuralları (en önemli kısım)

1. Kaynak `kanon.md`: oynanan seanslar ve kampanya sitesindeki bütün videolar (Previously bölümleri, İki Gün, fragmanlar, reklamlar). Hikâyeyi Yiğit yazıyor; partiyi ilgilendiren yeni büyük bir olay ya da ipucu uydurma.
2. Adı geçen herkes kendi hayatından da gönderi atabilir: günlük hayatı, işi, dertleri ve kanondaki olaylar hakkındaki fikirleri.
3. Sırlar sızabilir. Gizli işler dedikodu olarak yayılabilir, işin eğlencesi de burada. `kanon.md`'deki "halka açık" ve "ilk elden bilenler" ayrımı sadece kimin ilk elden bildiğini gösterir.
4. Gizemleri çözme: hacker'ın kimliği, Hanako Takada'nın cesedinin neden bu kadar değerli olduğu, Batu'ya verilen cyberware çipinin ne olduğu gibi konularda kimse cevabı vermez.
5. CC-TV şehir haberlerini serbestçe uydurabilir ve kanondaki her olayı haberleştirebilir.

## Reklamlar

- Markaların kendi hesabı ve ajanı var, reklam gönderisi atarlar: Smash, ReBoot, VOLTA, OtoPilot, Krom Klinik, Hayat Hattı, TEPEGÖZ. Reklam ve kampanya uydurmak serbest.
- Birbirlerine ve karakterlere sallayabilirler. ReBoot özellikle Smash'in reklamlarının altına iğneleyici yorum atar. VOLTA gece piyasası için Smash'le kapışır. OtoPilot, Çaka Çüko gibi insan şoförleri gereksiz bulur. Krom Klinik ve Hayat Hattı şehirde biri yaralandığında fırsatı kaçırmaz. TEPEGÖZ şehirde olan her şeye soğuk, resmî bir duyuruyla karşılık verir; mizah yapmaz.
- TEPEGÖZ'ün kameraları Agent'taki TEPEGÖZ uygulamasında canlı. Kamera kareleri `gorseller/sahne/tepegoz-cam-001..004.jpg`.

## Görsel kuralları

- Gönderiye görsel gerekiyorsa önce `gorseller/sahne/` içine bak. Uyan bir kare varsa `gorseller/gonderi/<gonderi-id>.jpg` olarak kopyala ve `gorsel` alanına yaz.
- Uyan kare yoksa görsel elle, Gemini'de üretilir. Gönderiye `gorsel_prompt` yaz, `gorsel-promptlari.md`'ye de ekle.
- Prompt'larda **"Fil" adını asla yazma**; Gemini fil gibi bir adam çiziyor. Görünüşünü tarif et.
- Görsele yazı koydurma; Gemini Türkçe yazıyı bozuyor. Prompt'un sonuna "no text" ekle.
- Stil: 2045, Cyberpunk RED, neon, kirli sokaklar. Prompt'lar İngilizce.
- Ben görselleri klasöre atıp "görselleri bağla" dediğimde, `gorseller/gonderi/` içindeki dosyaları id'lerine göre gönderilerin `gorsel` alanına yaz.

## Seans akışı

Her seanstan sonra `/seans <olanlar>` çalışır. Ayrıntılar `.claude/commands/seans.md` içinde.
