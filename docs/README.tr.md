<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Web için Morse Code Translator</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/tr/services/morse-code-translator/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Metni Mors koduna, Mors kodunu da yeniden metne çeviren, onu ses olarak çalan, bu sesi WAV dosyası olarak kaydeden ve
Mors kodunu tuşlardan, basılı tutulan bir telgraf anahtarından, bir ses dosyasından veya mikrofondan okuyan bir web
bileşeni. Uluslararası kodun yanı sıra 16 dilin daha — Korece, Japonca, Çince (iki kod kitabı), Rusça, Arapça, Tayca,
Vietnamca ve Latin harfleriyle yazılan sekiz dilin — Mors kodunu yazar ve okur; her biri, araçta ve
[aşağıda](#mors-kodu-dilleri-ve-kaynakları) adı verilen bir standarttaki, yönetmelikteki veya el kitabındaki bir
tablodan alınır. Her şey tarayıcıda olur: yazılanlar, seçilen ses dosyaları ve mikrofonun duydukları hiçbir yere
gönderilmez.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Translate sekmesinde Morse Code Translator: Text kutusunda “KOREA 한국”, Morse code kutusunda onun Mors kodu; başlama işareti -.-.- Latin harflerinden önce ve bir kez daha Hangul'dan önce. Text kutusunun altında Mors kodu dili, 한국어 (Korece), ve kaynağı, Kore'nin telsiz istasyonlarının işletilmesine ilişkin yönetmeliği, Ek 1; Morse code kutusunun altında Notation, Play, WAV ve çalma hızı. Aşağıda Mors kodu girme yolları — Keys, Telegraph key, Audio file, Microphone — ve tuşlar: nokta, çizgi, harf arası boşluk, hece arası boşluk, kelime arası boşluk ve geri silme">
  </picture>
</p>

| Yazılan       | Mors kodu dili           | Mors kodu                                                     | Geri okunan    |
| ------------- | ------------------------ | ------------------------------------------------------------- | -------------- |
| SOS           | Uluslararası (Latin)     | `... --- ...`                                                 | SOS            |
| Hello, world! | Uluslararası (Latin)     | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Korece                   | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Korece                   | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japonca                  | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japonca                  | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Rusça                    | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arapça                   | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Tayca                    | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Çince (Basitleştirilmiş) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Çince (Geleneksel)       | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamca                | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Almanca                  | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | İspanyolca               | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Lehçe                    | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Türkçe                   | `---- . -.- . .-.`                                            | ŞEKER          |

- **İki yönlü** — bir metin kutusu ve bir Mors kodu kutusu; birine yazın, diğeri hemen ona uyar. İşareti olmayan bir
  karakter Mors kodu kutusunda `#` olarak görünür (yukarıdaki `!`), hiçbir karaktere karşılık gelmeyen bir işaret de
  metin kutusunda `#` olarak görünür. Metin karakter karakter, her karakter içinde bulunduğu tabloya göre Mors koduna
  çevrilir; bu yüzden farklı yazı sistemlerini karıştıran bir metin de çevrilir.
- **Ses** — **Play** (çal), Mors kodu kutusunu çalma hızında 600 Hz'lik bir tonla seslendirir (dakikada 5 ile 40 kelime
  arası, başta 20). **WAV** (Download WAV — WAV indir) aynı sesi `morse-code.wav` olarak kaydeder: 16 bit PCM, tek
  kanal, 8.000 Hz, önünde ve arkasında 0,2 saniyelik sessizlikle. Araç örnekleri kendisi hesaplar; bu yüzden dosya her
  tarayıcıda aynıdır.
- **Keys** (tuşlar) — kutuların altında, Mors kodu giren tuşlar. **What the keys hold** (tuşlarda ne olduğu): **Dot and
  dash** (nokta ve çizgi; boşluklar ve bir geri silme tuşuyla), **Per character** (karakter başına: Mors kodu dilinin
  her karakteri için, üzerinde işareti yazılı bir tuş) veya **Both** (ikisi). Korecede hece arası boşluk eklenir. Per
  character seçiliyken geçiş işareti olan dillerde bu işaret için bir tuş bulunur: **Hangul/Latin**, **To Latin**, **To
  kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (telgraf anahtarı) — tek bir büyük tuş: basılı tuttuğunuz sürece ses çıkarır; kısa basış nokta, uzun
  basış çizgidir. Seçiliyken boşluk tuşu da çalışır. Elinizin hızında (**Follow the hand** — “eli izle”, başta dakikada
  12 kelime) veya çalma hızından ayrı tutulan sabit bir hızda (**Set speed**) okur.
- **Audio file** (ses dosyası) — bir Mors kodu kaydı seçin: araç tonu (200 ile 3.000 Hz arasında) ve hızı kaydın
  tamamından kendisi bulur ve neyi okuduğunu söyler (“Read at 600 Hz, 20 words a minute.” — “600 Hz'de, dakikada 20
  kelimeyle okundu.”). Tarayıcının açabildiği her sesi okur; Chrome WAV, MP3, M4A (AAC), Ogg (Opus) ve FLAC dosyalarını
  açtı. Aracın kaydettiği bir dosya, dakikada 5 ile 40 kelime arasında, olduğu gibi geri okunur.
- **Microphone** (mikrofon) — mikrofonun duydukları geldikçe Mors kodu kutusuna girer. Bulduğu hızda (**Follow the
  sender** — “göndereni izle”) veya sabit bir hızda (**Set speed**, başta dakikada 20 kelime) okur: duyduğunu geldikçe
  okuduğu için, bir dosyada olduğu gibi hızı bulmak üzere mesajın tamamını bekleyemez ve dakikada 10 kelimenin altında
  göndereni izlemek ilk harfleri yanlış okur. Ses çalındığında dinleme durur, dinleme başladığında da çalma durur.
- **Morse code language** (Mors kodu dili) — metin kutusunun altında: Mors kodunun geri okunduğu tablo; çünkü bir
  işaret, hangi yazı sisteminde gönderildiği hakkında hiçbir şey söylemez — `.-` uluslararası kodda A, Korecede ㅗ,
  Japoncada イ, Rusçada А, Arapçada ا ve Taycada า demektir. Başta, tablosu varsa sayfanın dilidir, yoksa uluslararası
  koddur; seçili dilin geri okuyamadığı bir metin yazdığınızda, okuyabilen dile geçer. Altındaki satır tablonun
  kaynağını belirtir ve rehberdeki sayfasını açar.
- **Layout** ve **Notation** (yerleşim ve yazım) — iki kutu yan yana veya biri diğerinin üstünde, hangisi isterseniz
  önce; noktalar ve çizgiler `.` `-` veya `·` `−` olarak yazılır. Kutular aynı yüksekliktedir ve Mors kodu girdikçe
  sonları görünür kalır.
- **Guide** (rehber) — ikinci sekme: her dil için bir sayfa; tablosunun neye dayandığı, aracın kullandığı tablonun
  kendisinden çizilen tablo, hiçbir belgenin bir şey söylemediği yerlerde aracın neye karar verdiği ve kaynaklar.

<p align="center"><img src="../.github/keys.png" width="720" alt="Text kutusunda “NHKテレビ”, Mors kodu dili 日本語 (Japonca) ve What the keys hold ayarı Per character olan Translate sekmesi: rakamların, gojūon tablosu sırasındaki kanaların, ötümlülük ve yarı ötümlülük işaretlerinin ve noktalama işaretlerinin tuşları, her birinin altında işareti; ardından To Latin, Word space ve geri silme"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Japonca açık olan Guide sekmesi: solda diller listesi, her birinin altında kaynağı; sağda tablonun dayandığı belge — Japonya'nın Telsiz İstasyonu İşletme Kuralları'nın Ek Tablo 1'i — ve kana çizelgesi, her biri işaretiyle ve aynı işarete sahip uluslararası harfle birlikte"></p>

Aracın arayüzü ve rehberi 22 dilde sunulur ve içinde bulundukları sayfanın dilini izler; diğer dillerde İngilizce
gösterilir. Renkleri cihazın açık veya koyu tema ayarına, sayfa kendi ayarını aktarıyorsa sayfanınkine uyar.

Bu depodaki kaynak kod MIT lisanslıdır. `src/data/codebook-tables.ts` içindeki iki Çince kod kitabının numaraları,
Unicode Han Database'den (Unicode License v3) ve CNS 11643 eşleme tablolarından (Open Government Data License, sürüm
1.0) alınmış verilerdir — bkz. [`licenses/data.txt`](../licenses/data.txt). En üstteki simge tanıtım amacıyla
gösterilir: MIT lisansıyla değil CC BY-SA 4.0 ile lisanslanmıştır
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)) ve bu depodan yapılan derlemelerde bulunmaz.

## Mors kodu dilleri ve kaynakları

Aracın kullandığı her tablo, aslından okunmuş bir belgeden — bir standarttan, bir kanun veya yönetmelikten ya da bir el
kitabından — alınmıştır; hiçbir işaret ezberden yazılmamıştır. Belgelerin bir şeyin nasıl yapılacağını söylemediği
yerlerde (bir tabloda olmayan bir harfin nasıl gönderileceği, tek bir metinde iki tablo arasında nasıl geçileceği) araç
karar verir ve rehberi bu kararı aracın verdiğini belirtir. Araçtaki rehberde her dil için aynı kaynakları ve tabloların
tamamını içeren bir sayfa vardır.

| Mors kodu dili                                       | Tablo                                                                                            | Latin harflerine geçiş ve geri dönüş |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------ |
| Uluslararası (Latin)                                 | ITU-R M.1677-1 Tavsiyesi (2009)                                                                  | —                                    |
| Korece                                               | 「무선국의 운용 등에 관한 규정」 (Kore Cumhuriyeti), Ek 1                                        | iki yönde de `-.-.-`                 |
| Japonca                                              | 「無線局運用規則」 (Japonya), Ek Tablo 1, 和文                                                   | ラタ `...-.` ve ホレ `-..---`        |
| Çince (Basitleştirilmiş)                             | 「标准电码本（修订本）」 kitabının dört haneli numaraları (1983)                                 | — (rakamlar uluslararasıdır)         |
| Çince (Geleneksel)                                   | 「電碼新編」 kitabının dört haneli numaraları (1976)                                             | — (rakamlar uluslararasıdır)         |
| Rusça                                                | SSCB Sivil Havacılık Bakanlığı, uluslararası havacılık telekomünikasyonu kılavuzu (1974)         | iki yönde de `-.-.-`                 |
| Arapça                                               | ABD Savaş Bakanlığı, TM 11-459 (1943), Ek VII                                                    | iki yönde de `-.-.-`                 |
| Tayca                                                | Tayland Kraliyet Donanması, deniz kuvvetleri haberleşme usulleri el kitabı (2012), 203.2         | EG EG ve ท ท                         |
| Vietnamca                                            | 44-CP sayılı Kararname'nin (1961) 30. maddesindeki telgraf yazımı, uluslararası kodla gönderilir | —                                    |
| İspanyolca, Portekizce, Almanca, Felemenkçe, İsveççe | ITU Telgraf Tüzüğü (Cenevre, 1958), no. 131                                                      | —                                    |
| Türkçe                                               | ITU Telgraf Tüzüğü (1958), no. 131 ve Millî Eğitim Bakanlığının modülü (2012)                    | —                                    |
| Lehçe                                                | Polonya Posta ve Telgraf Bakanlığı, 12 Eylül 1919 tarihli emir                                   | —                                    |
| Fransızca                                            | Polonya Askerî İşler Bakanlığı, Mors gönderme ve alma talimatı (1928), § 6                       | —                                    |

### Süre, hız ve yazım

- **Süre** — ITU-R M.1677-1 Tavsiyesi'nin 2. bölümündeki uzunluklar: bir çizgi üç nokta uzunluğundadır; bir harfin
  parçaları arasındaki boşluk bir nokta, harfler arasındaki üç, kelimeler arasındaki yedi noktadır. Ses bu uzunluklarla
  çalınır; ses dosyası, mikrofon ve telgraf anahtarı da aynı oranlarla okunur.
- **Hız** — Tavsiye bir hız belirlemez. “Dakikada kelime”, PARIS kelimesinin bir dakikada kaç kez gönderileceğini sayar:
  PARIS, ardındaki boşlukla birlikte 50 nokta uzunluğundadır; bu yüzden dakikada 20 kelimede bir nokta 60 milisaniye
  sürer.
- **Yazım** — Tavsiye, Mors kodunun nasıl yazıya geçirileceğini söylemez. Araç noktayı `.`, çizgiyi `-` (veya `·` `−`)
  olarak, harflerin arasına bir boşluk ve kelimelerin arasına `/` koyarak yazar. Mors kodu kutusunda `·` veya `•` olarak
  yazılmış noktaları, `−`, `–` veya `_` olarak yazılmış çizgileri ve `|` ya da üç veya daha fazla boşlukla ayrılmış
  kelimeleri de kabul eder.

### Uluslararası (Latin)

- **Tablo** — ITU-R M.1677-1 Tavsiyesi'nin 1.1 bölümündeki harfler, rakamlar, noktalama işaretleri ve sinyaller; onda
  bulunmayan hiçbir şey eklenmez. Çarpma işareti ×, X olarak gönderilir (3.2) ve “göndermeye davet” K harfinin
  işaretidir; ikisi de harf olarak geri okunur.
- **Aracın kararları** — Tavsiye'de olmayan bir karakter (`!` `&` `$` `;` `%` ve diğerleri) `#` olur. Tavsiye'de
  bulunmayan aksanlar taşıyan bir Latin harfi (à, ç, ñ, ö ve diğerleri) aksansız gönderilir — ß, ss olarak (resmî
  Almanca yazım kurallarının § 25 E2'si); đ, d olarak; œ, o ve e olarak. Ł gibi, aksanlı bir harf değil de başlı başına
  bir harf olan bir harf, Mors kodu dilini o harfe sahip bir dile değiştirir.
- **Kaynak** —
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  Uluslararası Telekomünikasyon Birliği (ITU), Ekim 2009: 1.1 harfler, rakamlar, noktalama işaretleri ve sinyaller; 2
  süre; 3.2 çarpma işareti.

### Korece

- **Tablo** — 「무선국의 운용 등에 관한 규정」 (Telsiz İstasyonlarının İşletilmesine İlişkin Yönetmelik, Kore Merkezî Telsiz Yönetim
  Ofisi'nin bir tebliği) Ek 1, “1. Radyotelgraf için Mors kodu — A. Korece”: 14 ünsüz ve 12 ünlü. Her biri uluslararası
  koddaki bir Latin harfinin işaretidir (`.-` orada A, burada ㅗ). Rakamlar ve noktalama işaretleri uluslararasıdır.
- **Aracın kararları**
  - Çizelgede ㄲ ㄸ ㅃ ㅆ ㅉ çift ünsüzleri ve ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ ünlüleri için işaret yoktur; Korece Yazım Kuralları, madde
    4, not 1, bunları “iki veya daha fazla harfin birleştirilmesiyle yazılan” harfler olarak sayar. Her biri, yazılış
    sırasıyla, kendisini oluşturan harfler olarak gönderilir (ㅙ, ㅗ ㅐ olarak); hece sonundaki ünsüz kümeleri de (ㄳ ㄺ …)
    öyle.
  - Yönetmelik heceler arasındaki boşluğu belirlemez. IARU'nun “Ethics and Operating Procedures for the Radio Amateur”
    belgesinin Korece baskısı, Hangul karakterleri arasında beş nokta olduğunu not eder; araç harfler arasında üç,
    heceler arasında beş, kelimeler arasında yedi nokta bırakır ve heceleri iki boşlukla ayırarak yazar. Hece boşlukları
    olmayan Mors kodu, bir Kore klavyesinin yaptığı gibi hecelere birleştirilir; bu yüzden bir çift ünsüz başka biçimde
    çıkabilir (`-.- . .-- .-- .`, 아빠 veya 압바 olur).
  - Metnin Hangul ile Latin harfleri arasında geçtiği yerde başlama işareti `-.-.-` gönderilir — uluslararası kodun
    başlama işareti ve yönetmeliğin “iletişimi başlatma işareti” (통신개시의 신호); iki tablonun hiçbirinde bir karakter
    değildir — ve okuma bu işarette değişir. Bu, aracın kendi yoludur; yönetmeliğin bunun için belirlediği bir işaret
    değildir.
- **Kaynaklar**
  - [무선국의 운용 등에 관한 규정 (Telsiz İstasyonlarının İşletilmesine İlişkin Yönetmelik)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Merkezî Telsiz Yönetim Ofisi, Kore Cumhuriyeti — Korea Law Information Center: Ek 1, “1. Radyotelgraf için Mors
    kodu”, A. Korece; işaretleri arasında “iletişimi başlatma işareti”.
  - [한글 맞춤법 (Korece Yazım Kuralları)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    Kültür, Spor ve Turizm Bakanlığı tebliği 2017-12 — Ulusal Kore Dili Enstitüsü: madde 4, not 1.
  - [아마추어무선 운용윤리와 운용절차 (Amatör Telsizcilik İçin Etik ve İşletme Usulleri, Korece baskı)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    Uluslararası Amatör Radyo Birliği (IARU): sayfa 25, Hangul karakterleri arasındaki boşluğa ilişkin çevirmen notu.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: başlama işareti;
    rakamlar ve noktalama işaretleri.

### Japonca

- **Tablo** — 「無線局運用規則」 (Telsiz İstasyonu İşletme Kuralları) Ek Tablo 1, “1 和文” ve notları. Rakamlar ve tabloda olmayan
  noktalama işaretleri uluslararasıdır.
- **Aracın kararları**
  - Ötümlü ve yarı ötümlü kanalar, kana ve ゛ veya ゜ olarak gönderilir ve geri okunurken birleştirilir (ガ, カ ve ゛
    demektir). Hiragana katakana olarak, küçük kana büyük kana olarak, yarım genişlikli karakterler tam genişlikli
    olarak gönderilir: がっこう, ガツコウ olarak geri okunur. 一 ile 〇 arasındaki kanji rakamları 1 ile 0 olarak gönderilir ve 1
    ile 0 olarak geri okunur. Kanji, 。 ve 「 tabloda yoktur ve `#` olur.
  - Metin kanadan Latin harflerine geçerken ラタ `...-.`, geri dönerken ホレ `-..---` gönderilir — aynı Kuralların Ek Tablo
    2'sindeki yalnızca yurt içi kullanıma yönelik kısaltmalar. Bunları bir metnin içinde tablolar arasında geçmek için
    kullanmak aracın kendi yoludur ve araç bir mesajın sonuna ラタ eklemez. Kuralların ilk ilan edildiği hâlindeki (1950)
    「和欧文切替符号」 ツツ artık Kurallarda yoktur ve kullanılmaz.
  - Kana tuşları gojūon tablosunun sırasıyla dizilmiştir; oysa Kurallar kanaları iroha sırasıyla listeler.
- **Kaynaklar**
  - [無線局運用規則 (Telsiz İstasyonu İşletme Kuralları)](https://laws.e-gov.go.jp/law/325M50080000017), Telsiz Düzenleme
    Komisyonu'nun 1950 tarihli 17 sayılı Kuralı — e-Gov Law Search: madde 12; Ek Tablo 1, “1 和文” ve notları; Ek Tablo 2,
    “2 (2) yalnızca yurt içi kullanıma yönelik kısaltmalar”, ホレ ve ラタ; madde 29, fıkra 3.
  - [官報 号外第126号 (Resmî Gazete, olağanüstü sayı 126, 30 Kasım 1950)](https://dl.ndl.go.jp/pid/2963714/1/33), Maliye
    Bakanlığı Basım Bürosu — National Diet Library Digital Collections: ilan edildiği hâliyle Kurallar, Ek Tablo 2'de
    「和欧文切替符号」 ツツ ile (s. 42); 和文 tablosu (s. 32–33) bugünkünün aynısıdır.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Konsorsiyumu: 30AC KATAKANA LETTER GA, 30AB (カ) ve 3099 (ötümlülük işareti) olarak ayrıştırılır.

### Çince (Basitleştirilmiş ve Geleneksel)

- **Tablo** — bir Han karakteri, bir telgraf kod kitabındaki numarasının dört rakamı olarak, kendi başına bir kelime
  şeklinde gönderilir: Çin'e giden ve Çin'den gelen telgraflar dört rakamlı gruplar hâlinde yazılabiliyordu (ITU Telgraf
  Tüzüğü, 1958, no. 142). İki kitap ve dolayısıyla iki dil vardır: **Chinese (Simplified)** (Basitleştirilmiş Çince)
  「标准电码本（修订本）」 kitabına göre okur (人民邮电出版社, 1983; 7.078 karakter), **Chinese (Traditional)** (Geleneksel Çince) ise
  「電碼新編」 kitabına göre (1976; 9.026 karakter). `zh-hans` dilindeki bir sayfa birinci kitapla, `zh-hant` dilindeki bir
  sayfa ikinci kitapla başlar.
- **Numaraların kaynağı** — Unicode Han Database'in kMainlandTelegraph ve kTaiwanTelegraph özellikleri: 1984 tarihli bir
  dönüştürme tablosundan türetilmiş ve 2018'de iki kitapla karşılaştırılarak düzeltilmiş geçici (Provisional)
  özellikler. 電碼新編 kitabının 61 hücresi, CNS 11643 eşleme tablolarının bugün o hücrede gösterdiği biçimle okunur (爲, 為
  olarak); basılı biçim de aynı numarayla gönderilir. Tabloyu `scripts/make-codebooks.mjs` üretir; elle yazılmaz.
- **Aracın kararları**
  - Latin harfleri, rakamlar ve noktalama işaretleri uluslararasıdır. 。 nokta, 、 virgül, 「」『』 tırnak işareti olarak
    gönderilir. Kitapların üç harfli işaretleri, Han dışındaki karakterler için verdikleri numaralar ve ITU'nun
    kısaltılmış rakamları kullanılmaz.
  - Kitapta olmayan bir karakter `#` olur; basitleştirilmiş ve geleneksel biçimler birbirinin yerine kullanılmaz — diğer
    kitabın daha iyi okuduğu bir metin yazmak dili o kitaba geçirir.
  - Geri okunurken yalnızca dört rakamdan oluşan bir kelime, kitapta o numaraya sahip karakterdir ve Han karakterleri
    bitişik yazılır. Metindeki dört haneli bir sayı da karakter olarak geri okunur.
  - Han karakterleri aynı zamanda Japonca ve Korece harflerdir: Mors kodu dili Japonca veya Korece olduğunda ya da
    metinde kana veya Hangul bulunduğunda Han karakterleri numaralanmaz (`#`). Başka bir dilde Han karakterleri yazmak
    dili Çinceye geçirir.
  - İki kitap, yaklaşık 60 kB'lık ayrı bir dosyadır; bir Çince dil ilk kez seçildiğinde, Han karakterleri yazıldığında
    veya rehberin bir Çince sayfası açıldığında yüklenir; o zamana kadar bir Han karakteri `#` olarak görünür.
- **Kaynaklar**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: madde 19, no. 142, Çin'den çıkan veya Çin'e gönderilen telgraflarda dört rakamlı
    gruplar; madde 16, no. 124–126, rakamlar ve kısaltılmış rakam işaretleri.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Konsorsiyumu, 2026: kMainlandTelegraph ve kTaiwanTelegraph, her karakterin numarası.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Konsorsiyumu, 2026: iki özelliğin açıklaması — geçici (Provisional), 1984 tarihli bir dönüştürme tablosundan
    (漢字電報コード変換表) türetilmiş.
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    Unicode Teknik Komitesi belgesi L2/18-096, 2018 ve
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    kitaplarla karşılaştırılarak düzeltilen değerler, kitapların sayfalarının görüntüleriyle.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社, 1983 — Japonya Ulusal
    Diyet Kütüphanesi'nin katalog kaydı.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Dijital İşler Bakanlığı),
    2026 — Open Government Data License, sürüm 1.0 kapsamında açık veri: 0000–7902 hücrelerinde bugün yazılan biçimler.

### Rusça

- **Tablo** — SSCB Sivil Havacılık Bakanlığının 「Методические указания по вопросам международной авиационной
  электросвязи」 (1974) belgesinin Ek 4'ündeki 31 Rus harfi. Rusya'nın yürürlükteki mevzuatında Kiril Mors tablosu
  bulunamadı: Spor Bakanlığının radyo sporu kuralları (2022) Mors kodunu ITU-R M.1677-1 olarak tanımlar ve Kiril için
  bir tablo vermez. Rakamlar ve noktalama işaretleri uluslararasıdır; kılavuzun “yalnızca SSCB'de kullanılır” diye
  işaretlediği noktalama işaretleri (nokta `......`, virgül `.-.-.-` ve diğerleri) kullanılmaz, çünkü günümüz kuralları
  Mors kodunu uluslararası kod olarak tanımlar.
- **Aracın kararları**
  - Ъ kılavuzda yoktur: S. N. Arhipov'un Sovyet deniz kuvvetleri ders kitabının (1949) ve ABD Savaş Bakanlığının TM
    11-459'unun (1943) birlikte verdiği gibi `.--.-.` işaretidir — uluslararası @; bu yüzden Rusça onu Latin harflerine
    geçerek gönderir.
  - Ё, Е olarak gönderilir.
  - Metnin Kiril ile Latin harfleri arasında geçtiği yerde, Korecede olduğu gibi başlama işareti `-.-.-` gönderilir —
    belgeler bir geçiş işareti vermez.
  - Tuşlar ЙЦУКЕН klavyesini izler.
  - Rehber sayfası, tablonun geçmişini 1856 tarihli kararnameden (Tam Kanunlar Külliyatı, No. 30631) ve onun tablosundan
    başlayarak verir.
- **Kaynaklar**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    SSCB Sivil Havacılık Bakanlığı, 1974 — Internet Archive'daki tarama: Ek 4, “Сигналы международного кода Морзе” (s.
    94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349) ve
    [отд. 2](https://elib.shpl.ru/ru/nodes/350), Rus İmparatorluğu, 1856 — Rusya Devlet Halk Tarih Kütüphanesi'nin
    elektronik kütüphanesi: 21 Haziran 1856 tarihli No. 30631 (s. 366) ve tablosu (s. 204).
  - [Правила вида спорта «радиоспорт» (Radyo sporu kuralları)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    Rusya Spor Bakanlığının 28 Mart 2022 tarihli 230 sayılı emri: 1.24, Mors kodunun tanımı; 18.1.2.4, süre; 18.2.4.29,
    Kiril harfli radyogramlar.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    ABD Savaş Bakanlığı, 1943 — govinfo.gov: Ek VII, 2 “Russian Morse characters” (s. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3. baskı)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arhipov — SSCB Silahlı Kuvvetler Bakanlığı Askerî Yayınevi, 1949 — Internet Archive'daki tarama: Ek II,
    “Азбука Морзе” (s. 89), Ъ.

### Arapça

- **Tablo** — bir Arap ülkesinin veya ITU'nun yayımladığı bir tablo bulunamadı; bu yüzden araç, ABD Savaş Bakanlığının
  TM 11-459'undaki (1943) Ek VII 3 tablosunu okur: 28 harf ve ء. Aynı çizim aynı yıl American Radio Relay League'in
  dergisi QST'de, tablonun 1936'da Yukarı Mısır'daki bir telgraf ofisinin telgrafçısından geldiğini söyleyen bir
  makalede basıldı — bunlar birbirini doğrulayan iki tablo değil, tek bir tablonun iki baskısıdır. Harflerinden sekizi,
  Mısır ve Sudan'da kullanılan sisteme dair 1936 tarihli bir makaleyle uyuşur. İki baskı da `...-` hücresini ض harfinin
  noktası olmadan çizdi; QST bunu Mart 1943'te düzeltti ve araç ض yazar.
- **Aracın kararları**
  - Tabloda olmayan bir harf, üzerine yazıldığı harf olarak gönderilir: ة, ه olarak; أ إ آ ٱ, ا olarak; ؤ, و olarak; ئ
    ى, ي olarak (tablodaki ى, ي olarak yazılır). QST'nin dediği gibi kısa ünlüler ve tatvil ـ gönderilmez.
  - Arap-Hint ve Doğu Arap-Hint rakamları 0–9 olarak, ، ؟ ise uluslararası virgül ve soru işareti olarak gönderilir; ؛
    `#` olur.
  - Metnin Arap ve Latin harfleri arasında geçtiği yerde, Korecede olduğu gibi `-.-.-` gönderilir.
  - Tuşlar Arapça klavyeyi izler. Metin kutusu, yazılan ilk harfin yönünü alır.
- **Kaynaklar**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    ABD Savaş Bakanlığı, 1943 — govinfo.gov: Ek VII, 3 “Arabic Morse characters” (s. 72).
  - [QST, Ocak 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — Internet
    Archive'daki tarama: W. H. Worrell, “The Arabic Telegraphic Alphabet” (s. 34) ve yazar hakkındaki not (s. 16).
  - [QST, Mart 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: “Feed Back” (s. 90), ḍ sesini karşılayan
    harfin üzerindeki eksik nokta.
  - [Bantu Studies, cilt 10, sayı 1 (Mart 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N.
    Tucker, “African Alphabets and the Telegraph Problem” — bilimsel bir dergide yayımlanmış bir makale: s. 67–68, Mısır
    ve Sudan'da Arapça gönderme sisteminin sekiz harfi.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: Arapça baskısı da
    dâhil, yalnızca Latin harfleri, rakamlar ve noktalama işaretleri.

### Tayca

- **Tablo** — bir Tayland kanununun veya NBTC'nin yayımladığı bir tablo bulunamadı; bu yüzden araç, Tayland Kraliyet
  Donanmasının 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) el kitabının 203.2'deki tablosunu okur. Tayland
  Kraliyet Hava Kuvvetlerinin 「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) kitabı ile Tay Gençlik Ansiklopedisi'nin (cilt 7)
  birlikte ondan ayrıldığı yerlerde araç bu ikisini izler: ็ `---..` işaretidir (donanma, แ harfinin işareti olan `.-.-`
  işaretini verir), ๆ `---.-`, ฯลฯ ise `-.---` işaretidir (donanmada bu ikisi ters verilmiştir).
- **Aracın kararları**
  - Bir hücredeki harfler o hücrenin işaretini paylaşır ve hücrenin ilk harfi olarak geri okunur (ฆ, ค olarak; ไ, ใ
    olarak). ั้ ve ฯลฯ birer işarettir. Tabloda olmayan ฃ ฅ ๅ, aynı sesi veren ข ค า olarak, ฤา da ฤ ve า olarak
    gönderilir. Tay rakamları 0–9 olarak gönderilir. Karakterler yazıldıkları sırayla gönderilir.
  - ๊ 7 rakamının, ็ de 8 rakamının işaretine sahiptir: ๊ yalnızca bir ünsüzün ya da üste veya alta yazılan bir ünlünün
    hemen ardından, ็ ise yalnızca bir ünsüzün hemen ardından kendisi olarak okunur; bu konumlardaki bir 7 veya 8, Latin
    harflerine geçilerek gönderilir.
  - Tayca kelimeler arasındaki boşluk, tablonun boşluk işareti `.--.--` olarak gönderilir (2.8.2); hava kuvvetlerinin
    verdiği `.-..--` de boşluk olarak okunur.
  - Metnin Latin harflerine geçtiği yerde EG EG, geri döndüğü yerde ท ท gönderilir (el kitabının 2.7'si, donanmanın
    kendi mesaj metinleri için), aralarında bir harf aralığıyla: `. --. . --.`, `-..-- -..--`. EG EG yalnızca Tayca
    okunurken, ท ท yalnızca uluslararası kod okunurken işaret olarak okunur. Bunları her metinde kullanmak aracın kendi
    tercihidir.
  - Ünsüz tuşları ก ile ฮ arasındaki sırayla dizilir.
- **Kaynaklar**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Tayland Kraliyet Donanması,
    Deniz Kuvvetleri Haberleşme ve Bilgi Teknolojileri Dairesi, 2012: 203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (s. 39–42)
    — tablo, rakamlar, karışık mesajlar, süre, boşluk işareti.
  - [ยุคแรก (İlk dönem)](https://www.ncit.navy.mi.th/The-first-era), Tayland Kraliyet Donanması, Deniz Kuvvetleri
    Haberleşme ve Bilgi Teknolojileri Dairesi: 1 Kasım 1912'den (Budist takvimiyle 2455) beri resmî kullanımdaki Tay
    Mors kodu.
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Tayland Kraliyet Hava Kuvvetleri, Haberleşme ve Elektronik Müdürlüğü, 2024: “ประมวลสัญญาณมอร์สไทย” (s. 27–29) — ็,
    ั้, ๆ, ฯลฯ işaretleri ve boşluk işareti.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Tay Gençlik Ansiklopedisi
    Vakfı — bir yönetmelik veya el kitabı değil, kraliyet buyruğuyla hazırlanmış bir ansiklopedi: “โทรคมนาคม (ภาคแรก)”,
    s. 269, ilk kez 1 Kasım 1912'de kullanılan Tay telgraf Mors kodu tablosu ve notu.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: rakamlar ve
    noktalama işaretleri.

### Vietnamca

- **Tablo** — Vietnamca harfler için bir Mors tablosu yoktur. Aksanlı harfler ve tonlar A–Z harfleriyle yazılır —
  Hükûmet Konseyi'nin 44-CP sayılı Kararnamesi (1961) ile çıkarılan yönetmeliğin 30. maddesindeki telgraf yazımı — ve
  uluslararası kodla gönderilir: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; tonlar sắc S, huyền F, hỏi R, ngã
  X, nặng J. Kararname yalnızca özel bir hukuk veri tabanının aktardığı metinden okunmuştur ve rehber bunu belirtir.
- **Aracın kararları** (madde bunu söylemez)
  - Tonun harfi kelimenin — Latin harflerinden oluşan kesintisiz bir dizinin — sonuna gelir (Hoàng, HOANGF olarak); kısa
    çizgiyle birleştirilmiş bir kelimenin her parçası ayrı ayrı; bir kelimedeki iki ton işareti art arda (Hànội,
    HANOOIFJ olarak). Việt Nam, VIEETJ NAM; Đức, DWCS; người, NGWOIF olarak gönderilir.
  - Vietnamca aksan içermeyen bir metin yazıldığı gibi gönderilir (d, D olarak). Tek bir aksan bile içeren bir metinde
    her d, Z olarak gönderilir — araya karışmış başka bir dildeki kelimede de.
  - Bu yalnızca Mors kodu dili Vietnamca olduğunda geçerlidir; o zaman bir ünlünün üzerindeki işaret Vietnamca olarak
    okunur (É, E ve S demektir). Başka bir dilde Vietnamca harfler aksansız hâlleriyle gönderilir ve Vietnamca metin
    dili değiştirmez.
  - Geri okunurken yazım olduğu gibi kalır (VIEETJ): hiçbir belge aksanları geri koymak için bir kural vermez. Tuşlar
    uluslararası tuşlardır.
- **Kaynaklar**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Hükûmet Konseyi (Hội đồng Chính phủ), 1973'te yerini yenisine bıraktı — özel hukuk veri tabanı caselaw.vn'nin
    aktardığı metin: yönetmeliğin 30. maddesi, aksanların yerine kullanılan harfler.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Hükûmet Konseyi — caselaw.vn'nin aktardığı metin: 1961 yönetmeliğinin yerini alan 2. madde; telgraf
    yönetmeliğinin 32. maddesi, “phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: harfler, rakamlar,
    noktalama işaretleri ve süre.

### Latin harfleriyle yazılan diller

İspanyolca, Portekizce, Almanca, Felemenkçe, İsveççe, Lehçe, Fransızca ve Türkçe, uluslararası kodu ve bir belgenin
işaretlerini verdiği kendi harflerini okur. Sayfalarında şunlar ortaktır:

- **İsteğe bağlı harfler** — ITU Telgraf Tüzüğü'nün (Cenevre, 1958) no. 131'i bunların “onları kabul eden ülkeler
  arasındaki ilişkilerde” kullanılmasına izin verir: ä veya æ `.-.-`, á veya å `.--.-`, ch `----`, ñ `--.--`, ö veya ø
  `---.`, ü `..--`. 1928 Brüksel tüzüğünde harfler tablosundaydılar; CCITT'nin F.1 Tavsiyesi (1980) bunları veren,
  bulunabilmiş en son ITU belgesidir; ITU-R M.1677-1'de bunların hiçbiri yoktur, yalnızca É vardır. İşaretleri hiçbir
  uluslararası harfe ait değildir; bu yüzden seçili dilde geri okunurlar: `---.` Almancada Ö, Lehçede Ó'dur.
- **CH** — tek bir işaret olarak gönderilen c ve h. Metin kutusundaki ch, c ve h olarak gönderilir (böylece İngilizce
  “ch” iki harf olarak kalır) ve `----`, CH olarak geri okunur.
- **Bir tabloda olmayan harfler** aksansız gönderilir ve geri okunmuş sayılır — İspanyolca yazılmış Ó, Lehçede onun için
  bir işaret olsa da O olarak gönderilir ve dili Lehçeye değiştirmez. Dili yalnızca aksanlı bir harf değil de başlı
  başına bir harf olan harfler (Ł, Æ, Ø) değiştirir. Bu, aracın kendi tercihidir; en yakın dayanaklar Polonya'nın 1931
  tarihli telgraf kuralları (§ 88), Brezilya'nın 1951 tarihli posta ve telekomünikasyon hizmetleri yönetmeliği
  (madde 161) ve 1958 ITU tüzüğüdür (no. 89).
- **Tuşlar** — bir dilin kendi harfleri, o dilin klavyesinde bulundukları yerdedir (Alman QWERTZ klavyesinin Ü Ö Ä'sı,
  Fransızca için AZERTY, İspanyolca Ñ, İsveççe Å Ö Ä, Türkçe Q klavyesinin Ü Ş Ö'sü); klavyede olmayan harfler son harf
  sırasının ardından gelir ve Lehçenin dokuz harfi tek bir sıradadır.
- **Ortak kaynaklar**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: madde 16, no. 131 (s. 21); no. 89 (s. 15), yazıcılı telgraflarda aksanlı e.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Uluslararası Telgraf Birliği Bürosu (Bern), 1928: A bölümü, “Signaux du code Morse” (s. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, “Transmission of accented letters (other than e)” (s. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: a–z harfleri ve
    aksanlı e; rakamlar, noktalama işaretleri ve süre.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 sayı 36, sıra 275 — Sejm'in mevzuat veri tabanı: § 88, aksanlı Latin harfleri; gönderilmelerinin
    zor olduğu yerlerde aksansız.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    Brezilya posta ve telekomünikasyon hizmetleri yönetmeliği, 1979'da yürürlükten kaldırıldı — Brezilya
    Cumhurbaşkanlığı: madde 161, bir telgrafın harfleri A'dan Z'ye kadardır; cihazın gösteremediği aksanlar atlanır (§
    1).

#### İspanyolca

Á Ñ Ü CH, no. 131'den. Í Ó Ú, I O U olarak gönderilir. ¿ ve ¡ gönderilmez: hiçbir tabloda yoktur ve cümlenin sonundaki ?
veya ! aynı şeyi söyler (uluslararası kodda olmayan ! de `#` olur).

#### Portekizce

Á, no. 131'den. Ç Ã Õ eklenmemiştir: Brezilya'nın 1901 tarihli 4.053 sayılı kararnamesi ç ve ão için yurt içi işaretler
veriyordu, ancak Brezilya'nın 1951 yönetmeliği aksanların atlanmasını öngördü; Portekiz'in 1922 yönetmeliği ise yalnızca
uluslararası hizmetin işaretlerine izin veriyordu.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Portekiz Haberleşme Bakanlığı, Diário do Governo, 30 Kasım 1960: no. 131 (s. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), Brezilya
  Cumhurbaşkanının kararnamesi — Federal Senato'nun mevzuat portalı (tablo, 1901 kanunlar derlemesinin taramasından
  okundu, kısım II, s. 677): madde 138, “No serviço interior tem mais”, ç ve ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Portekiz Ticaret ve
  Haberleşme Bakanlığı, Diário do Govêrno: madde 195 (s. 280), yalnızca uluslararası hizmet için izin verilen işaretler.

#### Almanca

Ä Ö Ü CH, no. 131'den; Æ Ø, Ä Ö işaretleriyle gönderilir ve Ä Ö olarak geri okunur. ß, ss olarak gönderilir — resmî
Almanca yazım kurallarının § 25 E2'si, ß'nin bulunmadığı durumlar için.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Alman Yazım Konseyi — Aşağı Saksonya Eğitim Bakanlığının kopyası: § 25 E2 ve E3.

#### Felemenkçe

Ä Ö Ü, no. 131'den; Æ Ø, Ä Ö işaretleriyle gönderilir ve Ä Ö olarak geri okunur. Ë Ï, E I olarak gönderilir.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Hollanda Krallığı, 1959: no. 131 (s. 211), Fransızca asıl metin ve Felemenkçe çevirisi.

#### İsveççe

Å Ä Ö, no. 131'den; Æ Ø, Ä Ö işaretleriyle gönderilir ve Ä Ö olarak geri okunur.

#### Türkçe

Ö Ü no. 131'den, Ş `----` ise Millî Eğitim Bakanlığının meslek okulları için hazırladığı modüllerden (2012, 2015) — no.
131'de, Türkçenin kullanmadığı CH'nin işareti. Ø, Ö işaretiyle gönderilir. İşaretleri bulunamayan Ç ve Ğ aksansız
gönderilir; ı ve İ, I olarak gönderilir.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), Türkiye'nin resmî gazetesi:
  no. 131 (s. 11), Fransızca metnin yanında Türkçe olarak.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Millî Eğitim Bakanlığı, Ankara, 2012: s. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; s. 6, şekil 1.2
  “Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf), Millî
  Eğitim Bakanlığı, Ankara, 2015: şekil 2.2 “Mors alfabesi”, aynı tablo.

#### Lehçe

Posta ve Telgraf Bakanlığının 1919 tarihli emrindeki dokuz harf (Ą Ć Ę Ł Ń Ó Ś Ź Ż), Posta ve Telgraf Müdürlüğünün el
kitabındaki (1929 civarı) 37 işarette olduğu gibi CH ve Ü ile birlikte; Ä É Ö, Ą Ę Ó'nun hücrelerini paylaşır.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Polonya Posta ve Telgraf Bakanlığı, 12 Eylül 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14,
  Polona: madde 4 (s. 7), dokuz harfin işaretleri, yurt içi trafik için.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Varşova Posta ve Telgraf Müdürlüğü, 1929 civarı — Polona: s. 7, 1919 emri; s. 9, 37 işaretlik Lehçe-Latin
  alfabesi.

#### Fransızca

Fransa'da yayımlanmış ve à ile ç için işaret veren bir belge bulunamadı; bu yüzden araç, Polonya Askerî İşler
Bakanlığının Mors gönderme ve alma talimatının (1928) § 6'sındaki “Alfabet francuski”yi okur: À Ç É — bir Fransız askerî
yayınevinin iki el kitabındakiyle aynı — ve no. 131'den Ü CH. Talimatın À'nın hücresine koyduğu Â, onun işaretiyle; È Ê
de É'nin işaretiyle gönderilir; geri okunurken bir hücre ilk harfidir (TRÈS, TRÉS olarak geri okunur). Ë Î Ï Ô Ù Û Ÿ
aksansız, Œ ise OE olarak gönderilir.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Polonya Askerî İşler Bakanlığı, Varşova, 1928 — Polona: § 6 “Znaki Morse'a wg. kolejności alfabetycznej” (s. 6–7),
  “Alfabet francuski” sütunu.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — Internet Archive'daki tarama: “Suppléments. I. Signaux Morse”
  (s. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert ve Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — Internet Archive'daki tarama: “4° Lettres avec
  accent ou signe” (s. 5), ä, à, ç, é, ö, ü.

### Uluslararası kodla okunanlar

- **İtalyanca ve Endonezce** — aksanlı harfleri için işaret veren bir belge bulunamadı; uluslararası kodu okurlar ve
  harfleri aksansız gönderilir.
- **Hintçe** — Hindistan'ın telgraf hizmeti 1949'dan itibaren Hintçe Mors çalışmasını başlattı, ancak yayımladığı bir
  tablo bulunamadı; bulunan tek tablo bir dilbilimcinin makalesindedir (A. R. Kelkar, 1969) ve geri okumak için bir
  kural vermez. Hintçe uluslararası kodu okur.

## Deneyin

Morse Code Translator, [hobbyworker.me](https://hobbyworker.me/tr/services/morse-code-translator/) adresinde çalışır.

## Gereksinimler

- Güncel bir tarayıcı: Chrome veya Edge 123 ve üzeri, Safari 17.5 ve üzeri, Firefox 125 ve üzeri — MDN'nin uyumluluk
  verilerine göre aracın kullandığı her şeye (CSS `light-dark()`, `Intl.Segmenter`) sahip ilk sürümler. Araç macOS'ta
  Chrome'da denenmiştir.
- Ses Web Audio API ile üretilir ve tarayıcıların gerektirdiği gibi yalnızca bir basıştan sonra başlar.
- Mikrofon güvenli bir sayfa (HTTPS veya `localhost`) ve ziyaretçinin iznini gerektirir; bir `<iframe>` içinde
  çerçevenin buna izin vermesi gerekir (`allow="microphone"`). Mikrofon sesi, bir `blob:` adresinden yüklenen bir
  `AudioWorklet` ile okunur.
- Hiçbir yerle bağlantı kurulmaz: Araç, kendi dosyalarını — modülü ve chunk'larını, modülün bulunduğu klasörden —
  yüklemek dışında hiçbir istek göndermez. Content Security Policy; bu dosyalara ve mikrofonun worklet'ine
  (`script-src 'self' blob:`) ve öğenin kendi shadow root'una yerleştirdiği stillere (`style-src 'unsafe-inline'`) izin
  vermelidir.

## Derleme

```sh
npm install
npm run dev     # 5198 numaralı portta demo sayfası; dil, tema ve genişlik seçicileriyle
npm test        # birim testleri (Vitest)
npm run check   # biçimlendirme, türler ve her import'un içe doğru yöneldiğinin denetimi
npm run build   # dist/morse-code-translator.js, chunk'ları ve THIRD_PARTY_LICENSES.txt
```

Derleme ve testler Node.js 24 ile doğrulanmıştır.

`dist/morse-code-translator.js`, Svelte'i içeren ve yüklendiğinde `<morse-code-translator>` öğesini kaydeden bir ES
modülüdür. Yanında, gerektiğinde yüklediği dosyalar bulunur: her dilin metinleri ve rehberi
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) ve iki Çince kod kitabı
(`morse-code-translator-codebook-tables-….js`). Bunları tek bir klasörde tutun ve `THIRD_PARTY_LICENSES.txt` dosyasını
da onlarla birlikte dağıtın.

`src/data/codebook-tables.ts` içindeki kod kitapları elle yazılmaz, üretilir:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>`, bunları `Unihan_OtherMappings.txt` dosyasından
([Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip) içinde) ve CNS 11643 eşleme tablolarından
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)) yeniden yazar.

## Kullanım

1. İlk sekme olan **Translate** (çeviri): **Text** kutusuna yazın, Mors kodu **Morse code** kutusunda görünür; ya da
   Mors kodunu kendi kutusuna girin, metin görünür.
2. Metin kutusunun altındaki **Morse code language**, Mors kodunun hangi tabloyla geri okunduğunu söyler. Mors kodu
   kutusunu başka bir dilde yeniden okumak için o dili seçin; altındaki satır tablonun kaynağını belirtir, ona basmak da
   o dilin rehber sayfasını açar.
3. Mors kodu kutusunun altında **Notation** (yazım) ve **Playback speed** (çalma hızı) ayarlarını seçin; dinlemek için
   **Play**, kaydetmek için **WAV** düğmesine basın.
4. Kutuların altında Mors kodu girmenin bir yolunu seçin: **Keys**, **Telegraph key**, **Audio file** veya
   **Microphone**. Her biri okuduğunu Mors kodu kutusunun sonuna ekler. Her birinin seçenekleri üstündedir: **What the
   keys hold**, **Telegraph key speed** (telgraf anahtarı hızı) ve mikrofonun **Listening speed** (dinleme hızı) ayarı.
5. En üstteki **Layout** (yerleşim), kutuları yan yana veya biri diğerinin üstünde olacak şekilde yerleştirir.
6. İkinci sekme olan **Guide**, dilleri listeler ve seçilen dilin sayfasını gösterir — sekme açıldığında okunmakta olan
   dilin. Translate sekmesinden ayrılmak sesi ve mikrofonu durdurur.

## Bir sayfada kullanım

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Öğenin kendine ait bir özniteliği yoktur.

- Dil, öğenin ya da en yakın üst öğenin `lang` özniteliğidir — genellikle `<html lang>` — ve onunla birlikte değişir.
  Tarayıcının dili yalnızca hiçbir öğe bir dil bildirmediğinde kullanılır. Diller şunlardır: `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (İspanya) `es-419` (Latin Amerika) `fr` `pt` (Portekiz) `pt-br` (Brezilya) `vi` `de` `it` `pl`
  `ru` `th` `ar` `nl` `sv` `tr` `hi`; `zh-TW` veya `pt-BR` gibi etiketler bunlara eşlenir. Arayüz ve rehber bu dillerin
  her birinde sunulur ve sayfanın dili başlangıçtaki Mors kodu dilini de seçer. Arapçada araç sağdan sola yerleşir; Mors
  kodu soldan sağa kalır.
- Açık veya koyu tema, CSS `color-scheme` özelliğinden gelir; varsayılan olarak cihazın ayarıdır. Sayfanın koyu modunu
  izlemek için öğeye bir değer verin: `morse-code-translator { color-scheme: inherit; }` sayfanınkini alır, ya da sayfa
  koyuyken `morse-code-translator { color-scheme: dark; }` verin.
- Öğe, kapsayıcısının ona verdiği genişliği doldurur ve bu genişlik dar olduğunda yerleşimini değiştirir.
- Hiçbir şey saklanmaz: `localStorage` yok, çerez yok, sayfanın adresinde hiçbir şey yok. Yazılanlar, seçilen ses
  dosyaları ve mikrofonun duydukları sayfa kapanana kadar sayfada kalır ve seçenekler ilk değerlerine döner.
- Ziyaretçinin yaptıkları, yukarı doğru yayılan (bubbling) ve composed bir `morse-code-translator` olayı olarak
  gönderilir. `detail` alanı türleri, dilleri, hızları ve sonuçları taşır; yazılan metni veya Mors kodunu, bir sesi, bir
  dosyanın adını veya içeriğini ya da mikrofonun duyduklarını asla taşımaz. Yazma, tuşlarla giriş ve hız kaydırıcıları
  1,5 saniye hareketsiz kaldıktan sonra gönderilir:

  | `detail.type` | Ne zaman gönderilir                                                                                              | Diğer alanlar                                                                                                                                                                                                              |
  | ------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Metin kutusuna veya Mors kodu kutusuna elle yazıldı. Boş bir kutu ve aynı dilde aynı yazının tekrarı gönderilmez | `direction` (`encode`, `decode`), `language`, `result` (`ok`; bir şeyin karşılığı yoksa `unknown`)                                                                                                                         |
  | `language`    | Mors kodu dili değişti                                                                                           | `language`, `how` (`manual`; metne uyarak değiştiyse `automatic`)                                                                                                                                                          |
  | `play`        | Çalınacak bir şey varken Play'e basıldı                                                                          | `wpm`, `result` (`playing`; tarayıcıda ses yoksa `silent`)                                                                                                                                                                 |
  | `download`    | WAV dosyası indirildi                                                                                            | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                                      |
  | `input`       | Tuşlarla veya telgraf anahtarıyla Mors kodu girildi                                                              | `way` (`keys`, `telegraph_key`), `language` ve telgraf anahtarı için okunduğu hâliyle `wpm`                                                                                                                                |
  | `recording`   | Bir ses dosyası okundu                                                                                           | `result` (`read`, `no_tone`, `unreadable`), okunduysa `wpm`, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                                |
  | `microphone`  | Mikrofon başladı veya durdu                                                                                      | `action` (`start`, `stop`); başlarken `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), dururken `wpm` (hiçbir şey duyulmadıysa `null`)                                                                 |
  | `setting`     | Bir seçenek seçildi veya bir hız ayarlandı                                                                       | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) ile `value`, yani seçimin snake case biçimindeki kimliği, örneğin `text_over_morse`; ya da `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) ile `wpm` |
  | `tab`         | Bir sekme seçildi                                                                                                | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                                         |
  | `explain`     | Rehberde bir dilin sayfası seçildi                                                                               | `language`, `from` (`list`; Mors kodu dilinin altındaki satırdan açıldıysa `basis`)                                                                                                                                        |

  `language`, `international` ya da dilin kodudur: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de` `pl`
  `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` ile `Locale`, `LanguageTag` ve `TranslatorEvent` türleri dışa aktarılır.

Kendi derlemeniz araca iki parça ekleyebilir. `buttonRowItem()`, Mors kodu girme yollarının sırasının sonunda çizilen
bir Svelte bileşeni, `footer()` ise en altta çizilen bir bileşen döndürür; her birine gösterilen dil verilir
(`{ language }`, `PartProps` türü) ve her biri aracın shadow root'unun içinde, aracın renkleriyle (`--mct-*` özel
özellikleri) yer alır:

```ts
import { defineMorseCodeTranslator, MorseCodeTranslatorElement } from "./src/app/index.ts";
import Footer from "./Footer.svelte";

class MyMorseCodeTranslator extends MorseCodeTranslatorElement {
  protected footer() {
    return Footer;
  }
}
defineMorseCodeTranslator("morse-code-translator", MyMorseCodeTranslator);
```

`src/app/index.ts` hiçbir şey kaydetmez; bu yüzden alt sınıf `morse-code-translator` adını alabilir. Kaynak kod,
`vite.config.ts` içinde ayarlanan yol takma adlarıyla (`$domain`, `$data`, `$presentation`, `$ui`) yazılmıştır ve
chunk'larını modülün yanından `import()` ile yükler; onu derleyen bir derlemenin aynı takma adlara ihtiyacı vardır.

## Yapı

```
src/
├── domain/         her dilin tabloları ve kuralları, metni Mors koduna ve geri çevirme, süre, seste ton ve hız bulma, WAV dosyasını hesaplama (girdi-çıktı yok)
├── data/           ses, mikrofon, ses dosyaları ve indirmeler, zamanlayıcılar, sayfanın dili, kod kitapları
├── presentation/   arayüzün çizdikleri: kutular, seçimler, tuşlar, telgraf anahtarı, ses dosyası, mikrofon, çalma, rehber
├── ui/             arayüz (Svelte), metinleri (words/) ve rehberin sayfaları (explain/)
└── app/            <morse-code-translator> öğesi: index.ts genel API'dir ve hiçbir şey kaydetmez, main.ts bundle'ın giriş noktasıdır
tests/              Vitest: her dilin tabloları ve kuralları, süre, sesten okunan ton ve hız (aracın kaydettiği dosyalar geri okunur), WAV dosyası, kutular, tuşlar ve girdiler, rehber
scripts/            kod kitaplarını üreten make-codebooks.mjs ve her import'un içe doğru yöneldiğinin denetimi: ui → presentation → domain ← data
licenses/           kod kitaplarının verilerine ilişkin bildirimler (Unicode, CNS 11643) ve CC BY-SA 4.0
docs/               bu README dosyaları
index.html          demo sayfası
```

Yalnızca `ui` ile `app` Svelte'i içe aktarır; `npm run check` bunu denetler. Her dilin metinleri İngilizcedekilerle aynı
anahtarlara sahiptir; bunu tür denetleyicisi denetler.

## Sınırlamalar

- Bazı mesajlar farklı hızlarda tıpatıp aynı duyulur; bu yüzden sesi hiçbir okuma yöntemi onları ayırt edemez: dakikada
  40 kelimedeki TTT, 13⅓'teki S'dir; 15'teki TTTTT de 5'teki 5 rakamıdır. Tüm işaretleri aynı uzunlukta olan bir dosya,
  dakikada 20 kelimeye daha yakın olan hızda okunur — araç yanlış tahmin ettiyse kutuyu düzeltin.
- Mikrofon bir seferde tek bir ton duyar; gürültü, başka tonlar ve titrek bir el yanlış okumalara yol açar. Mikrofon
  gerçek bir mikrofonla, Chrome ve Safari'de de mikrofon yerine verilen kayıtlarla denenmiştir; henüz bir radyoyla
  denenmemiştir.
- Geri okunduğunda Mors kodu büyük harflerle, tek bir dilde çıkar. Aralarında geçiş işareti olmayan iki yazı sistemi
  (örneğin Hangul ve kana) tek bir dilde geri okunur ve araç bunu belirtir.
- Vietnamca, aksanlarıyla değil telgraf yazımıyla (VIEETJ) geri okunur. Birden fazla harf içeren bir hücre, ilk harfi
  olarak geri okunur (Tayca ไ, ใ olarak; Fransızca È, É olarak).
- Hiçbir tabloda olmayan karakterler `#` olur; bazı operatörlerin gönderdiği standart dışı noktalama işaretleri de (`!`,
  `&`) bunlara dâhildir.
- Tonun yüksekliği ve ses düzeyi sabittir (600 Hz).

## Lisans

MIT — bkz. [LICENSE](../LICENSE). `src/data/codebook-tables.ts` içindeki iki Çince kod kitabının numaraları: Unicode
License v3 ve Open Government Data License, sürüm 1.0 — [licenses/data.txt](../licenses/data.txt) dosyasına bakın.
Derleme sırasında yazılan `THIRD_PARTY_LICENSES.txt` dosyasında Svelte'in ve kod kitaplarının verilerinin lisansları yer
alır. En üstteki simge: CC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) dosyasına bakın.
