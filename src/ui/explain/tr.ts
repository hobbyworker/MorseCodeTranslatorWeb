import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmü şu harflerin ve sinyallerin “bunları kabul eden ülkeler arasındaki ilişkilerde” kullanılmasına izin verir: ä veya æ `.-.-`, á veya å `.--.-`, ch `----`, ñ `--.--`, ö veya ø `---.`, ü `..--`. “Veya” ile bağlanan iki harf tek bir sinyaldir; alıcı hangisinin gönderildiğini ayırt edemez.",
    },
    {
        p: "1928 Brüksel tüzüğünde bu harfler Mors harfleri tablosunda yer alıyordu. 1958 Cenevre tüzüğünde bunları kabul eden ülkeler içindir; CCITT’nin F.1 Tavsiyesi (1980) ise bunlara “bazı aksanlı harflerin kullanımına İdareler arasında özel anlaşmayla izin verilmiş ilişkilerde” yer verir. Bugünkü standart ITU-R M.1677-1’de bunların hiçbiri yoktur; yalnızca aksanlı e (É) vardır. Çeviricinin bulduğu ITU belgeleri arasında bunları veren en son belge F.1’dir (1980).",
    },
    {
        p: "Bunların sinyalleri uluslararası kodun hiçbir harfine ait değildir, ama çevirici bunları her dilin kendi harfleri olarak okur: `---.` Almancada Ö, Lehçede Ó; `.--.-` İspanyolcada Á, İsveççede Å’dır. Bu yüzden Mors kodunu metne geri çevirirken, hangi dilde okunacağını “Mors kodu dili” ayarından seçin.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH, c ve h harflerinin tek bir sinyalle gönderilmesidir. Çevirici metin kutusundaki ch’yi c ve h olarak gönderir — İngilizcede ve başka dillerde ch, `----` hâline gelmesin diye — ve Mors kodundaki `----` sinyalini CH olarak okur. “Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda CH tuşu da tuşlar arasında yer alır.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Tabloda sinyali olmayan bir harfi işaretleri olmadan göndermek çeviricinin kendi seçimidir. ITU tüzükleri yalnızca tablodaki harflere izin verir ve diğerlerinin nasıl gönderileceğini söylemez. Polonya’nın 1931 telgraf kuralları (§ 88), işaretli Latin harflerinin telgrafta yazılmasına, ancak gönderilmeleri zor olduğunda işaretsiz aktarılmasına izin veriyordu; Brezilya’nın 1951 posta ve telekomünikasyon tüzüğü (Madde 161), cihazın aktaramadığı aksanların atılmasını öngörüyordu; ITU’nun 1958 tüzüğü (89 numaralı hüküm) ise aksanlı e’nin Mors kodunda değil, yazıcı telgraflarda e olarak gönderilmesini öngörür. Çevirici bunu işaretli her harf için yapar. Seçilen dilin tablosunda olmayan bir harf, başka bir dilin tablosunda sinyali olsa bile işaretsiz gönderilir — İspanyolcada Ó, Lehçede Ó için bir sinyal olduğu hâlde O olarak gider. Ł gibi, üzerine işaret konmuş bir harf değil de başlı başına bir harf olan harf ise korunur: böyle bir harf yazmak, “Mors kodu dili” ayarını o harfin bulunduğu bir dile çevirir.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Uluslararası Telekomünikasyon Birliği (ITU), 1959 — ITU Kütüphane ve Arşivi",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Madde 16, No. 131 (s. 21), kabul eden ülkeler arasındaki harfler ve sinyaller; No. 89 (s. 15), yazıcı telgraflarda aksanlı e",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Uluslararası Telgraf Birliği Bürosu (Bern), 1928 — ITU Kütüphane ve Arşivi",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Kısım A, “Signaux du code Morse” (s. 41) — harf tablosunda ä, á veya å, ch, é, ñ, ö, ü",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Uluslararası Telgraf ve Telefon Danışma Komitesi (CCITT), 1980 — ITU Kütüphane ve Arşivi",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, “Aksanlı harflerin (e dışında) iletimi” (s. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Uluslararası Telekomünikasyon Birliği (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "a–z harfleri ve aksanlı e; rakamlar, noktalama işaretleri ve süreler",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Polonya Posta ve Telgraf Bakanı, Dziennik Ustaw 1931 No. 36, kayıt 275 — Sejm’in mevzuat veri tabanı",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — işaretli Latin harfleri, gönderilmeleri zor olduğunda işaretsiz",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Brezilya Cumhurbaşkanı kararnamesi, 1979’da yürürlükten kaldırıldı — Brezilya Cumhurbaşkanlığı (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Madde 161 — telgrafın harfleri A’dan Z’ye; cihazın aktaramadığı aksanlar atılır (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Turkish, made from the English.
export const tr: Explanation = {
    list: "Dillere göre açıklamalar",
    pages: {
        international: {
            title: "Uluslararası (Latin)",
            summary: "ITU-R M.1677-1 standardı",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Uluslararası Telekomünikasyon Birliği’nin (ITU) “Uluslararası Mors kodu” başlıklı ITU-R M.1677-1 Tavsiyesi (Ekim 2009): bugün kullanılan uluslararası Mors kodunu tanımlayan standart. Aşağıdaki tablolardaki harfler, rakamlar, noktalama işaretleri ve sinyaller bu tavsiyenin 1.1 bölümünden alınmıştır; onda olmayan hiçbir şey eklenmemiştir.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "İki çift bir sinyali paylaşır. Çarpma işareti ×, Tavsiye’nin dediği gibi (3.2) X harfi olarak gönderilir; bu yüzden `-..-` geri X olarak okunur. “Gönderme daveti” K’nin sinyalidir ve geri K olarak okunur.",
                },
                {
                    p: "Tavsiye’de olmayan bir karakter (! & $ ; % ve diğerleri) Mors koduna çevrilmez; Mors kodu kutusunda `#` olarak görünür. Hiçbir karaktere karşılık gelmeyen bir sinyal, metin kutusunda `#` olarak görünür.",
                },
                {
                    p: "Tavsiye’de olmayan işaretli bir Latin harfi (à, ç, ñ, ö ve diğerleri) işaretleri olmadan gönderilir ve o harf olarak geri okunur — ß ss olarak (Almanca yazım kuralı), đ d olarak, œ o ve e olarak. Bu, çeviricinin kendi seçimidir. “Mors kodu dili” ayarında o harf için sinyali olan bir dil (Almanca, İspanyolca, Lehçe ve diğerleri) seçilirse harf o sinyalle gönderilir. Ł gibi, üzerine işaret konmuş bir harf değil de başlı başına bir harf olan harf, “Mors kodu dili” ayarını o harfin bulunduğu bir dile çevirir.",
                },
                { h: "Süreler" },
                {
                    p: "Tavsiye’nin 2. bölümü bütün süreleri nokta cinsinden belirler. Bir çizgi üç noktadır; bir harfin parçaları arasındaki boşluk bir nokta, harfler arasındaki üç, kelimeler arasındaki yedi noktadır. Çevirici sesi bu sürelerle çalar; ses dosyasını, mikrofonu veya telgraf anahtarını okurken de noktayı çizgiden, harfi kelimeden aynı oranlarla ayırır.",
                },
                { h: "Hız" },
                {
                    p: "Tavsiye bir hız belirlemez. Çeviricinin “dakikada kelime” cinsinden hızı, PARIS kelimesinin bir dakikada kaç kez gönderileceğini sayar. Yukarıdaki sürelere göre PARIS, ardındaki boşluk dâhil 50 nokta uzunluğundadır; bu yüzden dakikada 20 kelimede bir nokta 60 milisaniye sürer.",
                },
                { h: "Nasıl yazılır" },
                {
                    p: "Tavsiye, Mors kodunun metin olarak nasıl yazılacağını söylemez. Çevirici noktayı `.`, çizgiyi `-` olarak yazar (“Gösterim” bunları `·` `−` yapar), harflerin arasına bir boşluk, kelimelerin arasına `/` koyar.",
                },
                {
                    p: "Mors kodu kutusuna girilen Mors kodu başka biçimlerde de yazılabilir: noktalar `.` `·` `•`, çizgiler `-` `−` `–` `_` olarak; kelimeler `/`, `|` veya üç ya da daha fazla boşlukla ayrılarak.",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uluslararası Telekomünikasyon Birliği (ITU), Ekim 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 harfler, rakamlar, noktalama işaretleri ve sinyaller; 2 süreler; 3.2 çarpma işareti",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Korece",
            summary: "Kore’nin telsiz istasyonu düzenlemesi, Ek 1",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Hangul harflerinin sinyalleri, Kore Cumhuriyeti’nin 「무선국의 운용 등에 관한 규정」 (Telsiz İstasyonlarının İşletilmesine İlişkin Düzenleme, Merkezî Telsiz Yönetim Ofisi tebliği) Ek 1’indeki “Radyotelgraf için Mors kodu — A. Korece” bölümünü izler: 14 ünsüz ve 12 ünlü, toplam 26 harf.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "26 sinyalin her biri uluslararası kodda bir Latin harfinin sinyalidir: `.-` uluslararası kodda A, Korecede ㅗ’dur. Sinyal tek başına hangisi olduğunu söyleyemez; bu yüzden Mors kodunu metne geri çevirmek için okunacak dili “Mors kodu dili” ayarından seçersiniz.",
                },
                { h: "Çift ünsüzler, birleşik ünlüler, son ünsüz kümeleri" },
                {
                    p: "Düzenlemenin tablosunda ㄲ ㄸ ㅃ ㅆ ㅉ için de, ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ için de sinyal yoktur. Kore Yazım Kuralları (한글 맞춤법), madde 4, not 1, bunları “iki veya daha fazla harfin birleştirilmesiyle yazılan” harfler olarak sayar. Bu yüzden çevirici her birini, onu oluşturan harfler olarak yazılış sırasıyla gönderir. Son ünsüz kümesi (ㄳ ㄺ ve benzerleri) birlikte yazılmış iki ünsüzdür ve aynı şekilde gönderilir.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ ve ㅔ için düzenlemede sinyal vardır; bu yüzden ㅙ, ㅗ ㅐ olarak, ㅞ de ㅜ ㅔ olarak gönderilir.",
                },
                { h: "Heceler arası" },
                {
                    p: "Düzenleme heceler arasındaki boşluğu belirlemez. Uluslararası Amatör Radyo Birliği’nin (IARU) “Ethics and Operating Procedures for the Radio Amateur” adlı yayınının Korece baskısı bir çevirmen notu ekler: “Hangul için bir karakterle sonraki arasında beş nokta bırakın”. Çevirici buna uyar: harfler arasında, uluslararası kodun harfleri arasındaki gibi üç nokta; heceler arasında beş; kelimeler arasında yedi. Yazıda heceler iki boşlukla ayrılır.",
                },
                {
                    p: "Heceler arasında boşluk olmayan Mors kodu, Korece klavyenin art arda yazılan harfleri birleştirmesi gibi, harf harf hecelere toplanır. Bu durumda çift ünsüzlü bir kelime başka türlü çıkabilir: `-.- . .-- .-- .`, 아빠 da olabilir 압바 da. Heceleri ayrılmış Mors kodu ise tahmine gerek kalmadan olduğu gibi geri gelir.",
                },
                { h: "Latin harfleriyle karışık Korece" },
                {
                    p: "Düzenlemede bir mesaj içinde Korece harflerden Latin harflerine geçmek için bir sinyal yoktur. Aynı sinyal her tabloda farklı bir harf olduğundan, işaretsiz gönderilen karışık metinde alıcı Latin harflerinin nerede başladığını anlayamaz.",
                },
                {
                    p: "Bu yüzden çevirici, metnin Hangul’den Latin harflerine ya da tersine geçtiği yere `-.-.-` koyar ve Mors kodunu okurken bu sinyale rastladığı yerde tablo değiştirir. ITU-R M.1677-1’de bu, “her iletimden önce” gönderilen başlangıç sinyalidir; düzenlemenin Ek 1’inde ise “iletişimi başlatma sinyali”dir. İki tablodan hiçbirinin harfi değildir, bu yüzden bir harfle karıştırılamaz. Düzenleme böyle bir işaret belirlemez: bu, çeviricinin kendi yöntemidir.",
                },
                {
                    p: "Rakamların ve noktalama işaretlerinin iki tabloda da sinyalleri aynıdır; bu yüzden tablo değişikliği gerekmez. “Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda tuşlar arasında yer alan “Hangul/Latin” tuşu bu sinyali ekler ve tuşları öteki harflere çevirir.",
                },
                { h: "Rakamlar ve noktalama işaretleri" },
                {
                    p: "Korece okunduğunda rakamlar ve noktalama işaretleri uluslararası standardınkilerdir (ITU-R M.1677-1). Her biri beş veya altı sinyal uzunluğundadır; bu yüzden hiçbiri, dört veya daha az sinyal uzunluğundaki bir Hangul harfiyle karıştırılmaz.",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Telsiz İstasyonlarının İşletilmesine İlişkin Düzenleme)",
                            by: "Merkezî Telsiz Yönetim Ofisi, Kore Cumhuriyeti — Kore Hukuk Bilgi Merkezi",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Ek 1, “1. Radyotelgraf için Mors kodu”, A. Korece; işaretleri arasında “iletişimi başlatma sinyali”",
                        },
                        {
                            title: "한글 맞춤법 (Kore Yazım Kuralları)",
                            by: "Kültür, Spor ve Turizm Bakanlığı tebliği 2017-12 — Ulusal Kore Dili Enstitüsü",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Madde 4, not 1: iki veya daha fazla harfin birleştirilmesiyle yazılan harfler",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, Korece baskı)",
                            by: "Uluslararası Amatör Radyo Birliği (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "s. 25, Hangul karakterleri arasındaki boşluğa ilişkin çevirmen notu",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uluslararası Telekomünikasyon Birliği (ITU), Ekim 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Başlangıç sinyali; rakamlar ve noktalama işaretleri",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japonca",
            summary: "Telsiz İstasyonu İşletme Kuralları, Ek Tablo 1",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Kana sinyalleri Japonya’nın 「無線局運用規則」 (Telsiz İstasyonu İşletme Kuralları, Telsiz Düzenleme Komisyonu’nun 1950 tarihli 17 numaralı kuralı) metnini izler. Kuralların 12. maddesi Ek Tablo 1’deki Mors kodunu Mors telsiz haberleşmesinin kodu olarak belirler; tablonun “1 和文” (Japonca metin) bölümü 48 kanaya, ötümlülük işaretine (゛) ve yarı ötümlülük işaretine (゜), rakamlara ve beş işarete sinyal verir.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Kanalar da sinyallerini uluslararası kodla paylaşır: `.-` uluslararası kodda A, Japoncada イ’dir. Bu yüzden Mors kodunu metne geri çevirmek için okunacak dili “Mors kodu dili” ayarından seçersiniz.",
                },
                {
                    p: "Rakamların sinyalleri uluslararası koddakilerdir. Tablo bunları 一 … 〇 olarak yazar; çevirici 一 … 〇 ile 1 … 0’ı aynı şekilde gönderir ve geri 1 … 0 olarak okur.",
                },
                { h: "Ötümlü kana, küçük kana, hiragana" },
                {
                    p: "Tabloda ötümlülük işareti (゛) ve yarı ötümlülük işareti (゜) kendi sinyalleri olan karakterlerdir. Bu yüzden çevirici ガ’yı カ ve ゛, パ’yı ハ ve ゜ olarak gönderir; Mors kodunu geri okurken ゛ veya ゜ işaretini önündeki kanaya ekler. Unicode da ガ’yı カ ve ötümlülük işaretine ayrıştırır (kanonik ayrıştırma).",
                },
                { chart: "voiced" },
                {
                    p: "Tablodaki kanalar katakanadır ve tabloda küçük kana (ッ ャ ュ ョ ve benzerleri) yoktur. Çevirici hiraganayı katakana olarak, küçük kanaları normal boyutlu olarak gönderir; bu yüzden がっこう geri ガツコウ olarak okunur.",
                },
                {
                    p: "Kanji, nokta `。` ve açılış ayracı `「` tabloda yoktur ve `#` olarak görünür. Kanji, okunduğu kana ile yazılmalıdır.",
                },
                { h: "Latin harfleriyle karışık Japonca" },
                {
                    p: "Kuralların Ek Tablo 2’si, yalnızca yurt içinde kullanılan kısaltmalar arasında ホレ (“本文”, metin) ve ラタ (“和文通報の終了又は訂正”, Japonca bir mesajın sonu veya düzeltme) kısaltmalarını verir ve üzerinde çizgi olan bir kısaltmanın tek sinyal olarak gönderileceğini söyler. 29. madde Japonca bir mesajın ラタ ile bitmesini öngörür.",
                },
                {
                    p: "Bu yüzden çevirici, metnin kanadan Latin harflerine geçtiği yere ラタ `...-.`, geri döndüğü yere ホレ `-..---` koyar ve Mors kodunu okurken bunlara rastladığı yerde tablo değiştirir. Korecedekinin aksine bunlar Kuralların sinyalleridir; bunları bir metin içinde yazı değiştirmek için kullanmak çeviricinin kendi yöntemidir. Çevirici mesajın sonuna ラタ eklemez.",
                },
                {
                    p: "Kuralların 1950’de ilk yayımlanan hâlinde, Japonca ile Avrupa metni arasında geçiş için kendine ait bir kısaltma vardı: ツツ (「和欧文切替符号」). Yürürlükteki Kurallarda artık bu yoktur; bu yüzden çevirici Kurallarda bulunan ラタ ve ホレ kısaltmalarını kullanır.",
                },
                {
                    p: "Rakamlar ve sinyalleri hiçbir kanaya ait olmayan uluslararası noktalama işaretleri (, : ? ' - @) tablo değişikliği gerektirmez. Sinyalini bir kana veya bir işaretle paylaşan noktalama işareti ラタ’dan sonra gönderilir: uluslararası nokta `.-.-.-`, Japoncada 、 işaretidir.",
                },
                {
                    p: "“Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda tuşlar arasında yer alan “Latin harflerine” ve “Kanaya” tuşları bu sinyalleri ekler. Kana tuşları hece tablosunun (gojūon) sırasıyla dizilmiştir.",
                },
                { h: "Süreler" },
                {
                    p: "Ek Tablo 1’in notları uluslararası standartla aynı süreleri belirler: bir çizgi üç noktadır; bir sinyalin parçaları arasındaki boşluk bir nokta, sinyaller arasındaki üç, kelimeler arasındaki yedi noktadır.",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Telsiz İstasyonu İşletme Kuralları)",
                            by: "Telsiz Düzenleme Komisyonu’nun 1950 tarihli 17 numaralı kuralı — e-Gov Law Search, Japonya",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Madde 12; Ek Tablo 1, “1 和文” ve notları; Ek Tablo 2, “2 (2) yalnızca yurt içinde kullanılan kısaltmalar”, ホレ ve ラタ; Madde 29, fıkra 3",
                        },
                        {
                            title: "官報 号外第126号 (Resmî Gazete, olağanüstü sayı 126, 30 Kasım 1950)",
                            by: "Maliye Bakanlığı Basım Bürosu — Ulusal Diyet Kütüphanesi Dijital Koleksiyonları",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Kuralların yayımlandığı hâli: Ek Tablo 2’de ツツ kısaltması, 「和欧文切替符号」 (s. 42). Ek Tablo 1’in 和文 tablosu (s. 32–33) bugünküyle aynıdır",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Konsorsiyumu",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, 30AB (カ) 3099 (ötümlülük işareti) olarak ayrıştırılır",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Çince (Basitleştirilmiş)",
            summary: "Dört rakamlı numaralar — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Çince bir telgraf Han karakterlerini sayı olarak gönderir. Bir kod kitabı her karaktere dört rakamlı bir numara verir ve karakterin yerine bu dört rakam gönderilir. ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 142 numaralı hükmü, Çin’den çıkan veya Çin’e giden bir telgrafın metninin tamamen resmî telgraf sözlüğünden alınmış dört rakamlı gruplarla ifade edilmesine izin verir. Çevirici bir Han karakterini numarasının dört rakamına çevirir ve bunları uluslararası standardın (ITU-R M.1677-1) rakam sinyalleriyle gönderir.",
                },
                { chart: "figures" },
                {
                    p: "Numaralar 标准电码本 (修订本) kitabınınkilerdir (人民邮电出版社, 1983). Kitabın her hücresinde dört rakamlı bir numara ve bir Han karakteri vardır. Hücrelerde basitleştirilmiş biçimler bulunur (电 7193, 报 1032); ancak bazılarında 並 (0017) gibi basitleştirilmemiş bir biçim vardır. Çeviricinin tablosunda 7.078 karakter vardır.",
                },
                {
                    p: "Bir karakterin dört rakamı, önünde ve ardında kelime aralığı bulunan ayrı bir kelime olarak gönderilir. 电报 7193 1032’dir; bu da Mors kodunda `--... .---- ----. ...--` ve `.---- ----- ...-- ..---` olmak üzere iki kelimedir.",
                },
                { h: "Numaralar nereden geliyor" },
                {
                    p: "Numaralar Unicode Han Veritabanı’nın (Unihan, Unicode 18.0) kMainlandTelegraph özelliğinden alınmıştır. Bu, Unicode Standardı’nın normatif bir parçası değil, geçici (Provisional) bir özelliktir. Unicode’un açıklamasına göre (UAX #38) değerleri 1984’te yayımlanan bir dönüşüm tablosundan gelir ve 2018’de bu kitapla karşılaştırılarak düzeltilmiştir (Unicode belgesi L2/18-096). Çevirici, o belgede yer alan kitabın iki sayfasını (0000–0099 ve 3200–3299) kendi tablosuyla hücre hücre karşılaştırmış ve aynı bulmuştur. Kitabın tamamını karşılaştırmamıştır.",
                },
                { h: "Kod kitabı" },
                {
                    p: "Bu, çeviricinin kullandığı tablodur. Biner numara hâlinde katlanmıştır; açıldığında her yüzlük tablo kitabın bir sayfasıdır. Bir satırın üç rakamı ile bir hücrenin üstündeki rakam, o hücrenin numarasını oluşturur.",
                },
                { codebook: true },
                { h: "Çeviricinin kararları" },
                {
                    list: [
                        "Geri okuma — yalnızca dört rakamdan oluşan bir kelime, kitapta o numarada bulunan karakter olarak okunur; kitapta o numarada karakter yoksa rakam olarak kalır. Metne yazılmış dört rakamlı bir sayı da, kitapta o numarada bir karakter varsa karakter olarak okunur: çeviricinin okuduğu belgelerin hiçbirinde bir sayıyı bir karakterin numarasından ayıran bir sinyal yoktur.",
                        "Han karakterinin yanındaki boşluklar — geri okunduğunda bir Han karakteri, önündekine ve ardındakine bitişik yazılır. Bir Han karakterinin yanına yazılan boşluk geri gelmez.",
                        "Latin harfleri, rakamlar ve noktalama işaretleri — uluslararası standardın sinyalleriyle gönderilir. 。 nokta, 、 virgül, 「」 『』 tırnak işareti olarak gider (aşağıdaki tablo) ve uluslararası işaretler olarak geri okunur.",
                        "Kitapta olmayan karakterler — numarası olmayan bir Han karakteri `#` olur. Basitleştirilmiş ve geleneksel biçimler birbirinin yerine gönderilmez. Metinde bu kitapta olmayan karakterler varsa ve “繁體中文” kitabı metnin daha çoğunu okuyorsa “Mors kodu dili” ona geçer.",
                        "Japonca veya Korece metin — “Mors kodu dili” Japonca veya Korece iken ve metinde kana veya Hangul varken Han karakterleri bu numaralarla gönderilmez: bunlar o dillerin de karakterleridir.",
                        "Üç harfli kodlar ve kısaltılmış rakamlar — kitap her hücreye üç Latin harfinden oluşan bir kod da verir; ITU Telgraf Tüzüğü’nün (1958) 125–126 numaralı hükümleri de yalnızca rakamlardan oluşan bir telgrafta kısaltılmış rakam sinyallerine izin veriyordu. Çevirici ikisini de kullanmaz: Han karakteri dört rakamlı numarasıyla, rakam ise yukarıdaki tablodaki sinyallerle gider.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Madde 19, No. 142 — Çin’den çıkan veya Çin’e giden telgraflarda dört rakamlı gruplar; Madde 16, No. 124–126 — rakamlar ve kısaltılmış rakam sinyalleri",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Konsorsiyumu (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — her karakterin numarası",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Konsorsiyumu, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "kMainlandTelegraph’ın açıklaması — 1984 tarihli bir dönüşüm tablosundan (漢字電報コード変換表) türetilmiş geçici bir özellik",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, Unicode Teknik Komitesi belgesi L2/18-096, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Kitapla karşılaştırılarak düzeltilen değerler ve kitabın sayfalarının görüntüleri",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — Japonya Ulusal Diyet Kütüphanesi katalog kaydı",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Kitabın kaydı — derleyeni, yayıncısı ve yılı",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Çince (Geleneksel)",
            summary: "Dört rakamlı numaralar — 電碼新編, 1976",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Çince bir telgraf Han karakterlerini sayı olarak gönderir. Bir kod kitabı her karaktere dört rakamlı bir numara verir ve karakterin yerine bu dört rakam gönderilir. ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 142 numaralı hükmü, Çin’den çıkan veya Çin’e giden bir telgrafın metninin tamamen resmî telgraf sözlüğünden alınmış dört rakamlı gruplarla ifade edilmesine izin verir. Çevirici bir Han karakterini numarasının dört rakamına çevirir ve bunları uluslararası standardın (ITU-R M.1677-1) rakam sinyalleriyle gönderir.",
                },
                { chart: "figures" },
                {
                    p: "Numaralar 電碼新編 (1976) kitabınınkilerdir. Unicode belgeleri kitabı bu adla anar; çevirici kitabın yayıncısını tespit edemedi. Kitabın her hücresinde dört rakamlı bir numara ve bir Han karakteri vardır. Hücrelerde geleneksel biçimler bulunur (電 7193, 報 1032). Çeviricinin tablosunda 9.026 karakter vardır.",
                },
                {
                    p: "Bir karakterin dört rakamı, önünde ve ardında kelime aralığı bulunan ayrı bir kelime olarak gönderilir. 電報 7193 1032’dir; bu da Mors kodunda `--... .---- ----. ...--` ve `.---- ----- ...-- ..---` olmak üzere iki kelimedir.",
                },
                { h: "Numaralar nereden geliyor" },
                {
                    p: "Numaralar Unicode Han Veritabanı’nın (Unihan, Unicode 18.0) kTaiwanTelegraph özelliğinden alınmıştır. Bu, Unicode Standardı’nın normatif bir parçası değil, geçici (Provisional) bir özelliktir. Unicode’un açıklamasına göre (UAX #38) değerleri 1984’te yayımlanan bir dönüşüm tablosundan gelir ve 2018’de bu kitapla karşılaştırılarak düzeltilmiştir (Unicode belgesi L2/18-289). Çevirici, o belgede yer alan kitabın iki sayfasını (0000–0099 ve 3900–3999) kendi tablosuyla hücre hücre karşılaştırmış ve aynı bulmuştur. Kitabın tamamını karşılaştırmamıştır.",
                },
                { h: "Kod kitabı" },
                {
                    p: "Bu, çeviricinin kullandığı tablodur. Biner numara hâlinde katlanmıştır; açıldığında her yüzlük tablo kitabın bir sayfasıdır. Bir satırın üç rakamı ile bir hücrenin üstündeki rakam, o hücrenin numarasını oluşturur.",
                },
                { codebook: true },
                { h: "Çeviricinin kararları" },
                {
                    list: [
                        "Geri okuma — yalnızca dört rakamdan oluşan bir kelime, kitapta o numarada bulunan karakter olarak okunur; kitapta o numarada karakter yoksa rakam olarak kalır. Metne yazılmış dört rakamlı bir sayı da, kitapta o numarada bir karakter varsa karakter olarak okunur: çeviricinin okuduğu belgelerin hiçbirinde bir sayıyı bir karakterin numarasından ayıran bir sinyal yoktur.",
                        "Han karakterinin yanındaki boşluklar — geri okunduğunda bir Han karakteri, önündekine ve ardındakine bitişik yazılır. Bir Han karakterinin yanına yazılan boşluk geri gelmez.",
                        "Latin harfleri, rakamlar ve noktalama işaretleri — uluslararası standardın sinyalleriyle gönderilir. 。 nokta, 、 virgül, 「」 『』 tırnak işareti olarak gider (aşağıdaki tablo) ve uluslararası işaretler olarak geri okunur.",
                        "Kitabın biçimleri ve bugünküler — 61 hücrede kitabın bastığı biçim bugün yazılan biçim değildir (爲 3634, 説 6141, 戸 2073 ve diğerleri). Bu hücreler bugünkü biçim olarak okunur (為, 說, 戶); kitabın biçimi de aynı numarayla gönderilir. Bugünkü biçim, CNS 11643 eşleme tablolarının o hücrede verdiği karakterdir. 0066 ve 2210 hücreleri, kendi hücresi olan bir karakterin başka bir biçimini taşır (况 0400, 拼 2178): bunlar o karakter olarak okunur; o karakter de 0400 ve 2178 olarak gönderilir.",
                        "Kitapta olmayan karakterler — numarası olmayan bir Han karakteri `#` olur. Basitleştirilmiş ve geleneksel biçimler birbirinin yerine gönderilmez. Metinde bu kitapta olmayan karakterler varsa ve “简体中文” kitabı metnin daha çoğunu okuyorsa “Mors kodu dili” ona geçer.",
                        "Japonca veya Korece metin — “Mors kodu dili” Japonca veya Korece iken ve metinde kana veya Hangul varken Han karakterleri bu numaralarla gönderilmez: bunlar o dillerin de karakterleridir.",
                        "Üç harfli kodlar ve kısaltılmış rakamlar — kitap her hücreye üç Latin harfinden oluşan bir kod da verir; ITU Telgraf Tüzüğü’nün (1958) 125–126 numaralı hükümleri de yalnızca rakamlardan oluşan bir telgrafta kısaltılmış rakam sinyallerine izin veriyordu. Çevirici ikisini de kullanmaz: Han karakteri dört rakamlı numarasıyla, rakam ise yukarıdaki tablodaki sinyallerle gider.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Madde 19, No. 142 — Çin’den çıkan veya Çin’e giden telgraflarda dört rakamlı gruplar; Madde 16, No. 124–126 — rakamlar ve kısaltılmış rakam sinyalleri",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Konsorsiyumu (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — her karakterin numarası",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Konsorsiyumu, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "kTaiwanTelegraph’ın açıklaması — 1984 tarihli bir dönüşüm tablosundan (漢字電報コード変換表) türetilmiş geçici bir özellik",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, Unicode Teknik Komitesi belgesi L2/18-289, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Kitapla karşılaştırılarak düzeltilen değerler ve kitabın sayfalarının görüntüleri",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Dijital İşler Bakanlığı), 2026 — Açık Hükûmet Verisi Lisansı (Open Government Data License) sürüm 1.0 ile açık veri",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "0000–7902 hücrelerinde bugün yazılan biçimler — 61 hücre bu biçimlerle okunur",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Rusça",
            summary: "SSCB sivil havacılık kılavuzu (1974), Ek 4",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Kiril sinyalleri, SSCB Sivil Havacılık Bakanlığı’nın 1973’te onaylayıp 1974’te yayımladığı uluslararası havacılık telekomünikasyonu kılavuzunun (Методические указания по вопросам международной авиационной электросвязи) Ek 4’ünü, “Uluslararası Mors kodunun sinyalleri” tablosunu izler. Tablo her Rus harfini aynı sinyale sahip Latin harfinin yanına yazar ve 31 Rus harfine sinyal verir.",
                },
                {
                    p: "Rus sinyalleri, 21 Haziran 1856 tarihli bir imparatorluk emriyle Latin sinyalleriyle uyumlu hâle getirildi. Emir, telgraf işaretleri tablosunun o yılın 1 Eylül’ünden itibaren yenisiyle değiştirilmesini öngörüyordu; emrin ifadesine göre yeni tabloda Latin harfleriyle aynı olan Rus harfleri mümkün olduğunca aynı işaretlerle gösterilir. O tabloda ve kılavuzun tablosunda birlikte bulunan otuz harfin sinyalleri aynıdır. 1856 tablosunda `..-..` Ѣ harfine aittir ve Э yoktur.",
                },
                { chart: "letters" },
                {
                    p: "Rusya’nın yürürlükteki mevzuatında Kiril sinyallerinin bir tablosunu bulamadık. Rusya Spor Bakanlığı’nın radyo sporu kuralları (2022) Mors kodunu ITU-R M.1677-1’e uygun noktalar ve çizgiler olarak tanımlar ve radyogramların Latin veya Kiril harfleriyle yazılmasına izin verir, ama Kiril için bir tablo vermez. Bu yüzden harfler kılavuzun tablosunu izler.",
                },
                {
                    p: "Rus harflerinin sinyalleri Latin harflerinin sinyalleridir. `.--` uluslararası kodda W, Rusçada В’dir. Bu yüzden Mors kodunu metne geri çevirirken, hangi dilde okunacağını “Mors kodu dili” ayarından seçin.",
                },
                { h: "Tabloda olmayan harfler — Ё ve Ъ" },
                {
                    p: "Kılavuzun tablosunda Ё ve Ъ yoktur. Çevirici Ё’yi Е’nin sinyaliyle gönderir ve geri okurken Е yazar. Bu, çeviricinin kendi seçimidir.",
                },
                {
                    p: "1856 tablosunda da Ъ yoktur. Silahlı kuvvetlerin yayınevinden çıkan bir Sovyet Donanması ders kitabı, “Наблюдение и связь на военном корабле” (bir savaş gemisinde gözlem ve haberleşme, 1949), ile ABD Savaş Bakanlığı’nın TM 11-459 el kitabı (1943), Rus Mors tablolarında Ъ’yi `.--.-.` olarak yazar; çevirici bunları izler. Bu sinyal uluslararası kodda @’dir; bu yüzden Rusçada @ tablo değişikliğinden sonra gönderilir.",
                },
                { h: "Rakamlar ve noktalama işaretleri" },
                {
                    p: "Rakamlar uluslararası rakamlardır. Kılavuzun tablosu noktayı `......`, virgülü `.-.-.-`, ünlem işaretini `--..--`, ayraçları `-.--.-`, noktalı virgülü `-.-.-.` olarak yazar ve bu beşini “yalnızca SSCB’de kullanılır” diye işaretler. Bu virgül uluslararası noktadır, bu ünlem işareti de uluslararası virgüldür.",
                },
                {
                    p: "Çevirici noktalama işaretlerini uluslararası standarttaki (ITU-R M.1677-1) gibi gönderir, çünkü bugünkü radyo sporu kuralları Mors kodunu bu standartla tanımlar. Bu yüzden `.-.-.-` Rusçada da noktadır.",
                },
                { h: "Latin harfleriyle karışık Rusça" },
                {
                    p: "Okuduğumuz belgelerin hiçbirinde, bir mesaj içinde Rus ve Latin harfleri arasında geçiş için bir sinyal yoktur. Çevirici Korecede yaptığını yapar: metnin Kiril ve Latin harfleri arasında geçtiği yere `-.-.-` koyar ve Mors kodunu okurken bu sinyalde tablo değiştirir. Bu, uluslararası standardın başlangıç sinyalidir ve iki tablodan hiçbirinin harfi değildir. Bu, çeviricinin kendi yöntemidir. Rakamlar ve noktalama işaretleri tablo değişikliği gerektirmez.",
                },
                {
                    p: "“Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda tuşlar arasında yer alan “Latin harflerine” ve “Kiril harflerine” tuşları bu sinyali ekler. Rus harf tuşları Rusça klavyedeki gibi (ЙЦУКЕН) dizilmiştir.",
                },
                { h: "Süreler" },
                {
                    p: "Radyo sporu kurallarının 18.1.2.4 kuralı uluslararası standartla aynı süreleri belirler: nokta ile çizgi 1’e 3’tür; bir sinyalin içindeki boşluk bir nokta, sinyaller arasındaki üç, kelimeler arasındaki yedi noktadır.",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "SSCB Sivil Havacılık Bakanlığı, 1974 — Internet Archive’daki tarama",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Ek 4, “Сигналы международного кода Морзе” (s. 94) — 31 Rus harfi ve “yalnızca SSCB’de kullanılan” noktalama işaretleri",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Rus İmparatorluğu Kanunlarının Tam Külliyatı, 2. seri, cilt 31, kısım 1)",
                            by: "Rus İmparatorluğu, 1856 — Rusya Devlet Halk Tarih Kütüphanesi’nin elektronik kütüphanesi",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "21 Haziran 1856 tarihli 30631 numaralı kanun, “О введении в Русской телеграфной азбуке единообразных знаков с иностранною” (s. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (aynı cilt, kısım 2)",
                            by: "Rus İmparatorluğu, 1856 — Rusya Devlet Halk Tarih Kütüphanesi’nin elektronik kütüphanesi",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "30631 numaralı kanunun tablosu, “Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук” (s. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Radyo sporu kuralları)",
                            by: "Rusya Spor Bakanlığı’nın 28 Mart 2022 tarihli 230 sayılı emri",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24 Mors kodunun tanımı; 18.1.2.4 süreler; 18.2.4.29 Kiril harfleriyle radyogramlar",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "ABD Savaş Bakanlığı, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Ek VII, 2 “Russian Morse characters” (s. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3. baskı)",
                            by: "S. N. Arhipov — SSCB Silahlı Kuvvetler Bakanlığı Askerî Yayınevi, 1949 — Internet Archive’daki tarama",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Ek II, “Азбука Морзе” (s. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arapça",
            summary: "ABD Savaş Bakanlığı el kitabı TM 11-459 (1943)",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Arap devletlerinin kanunlarında, yönetmeliklerinde veya standartlarında ya da Uluslararası Telekomünikasyon Birliği’nin (ITU) belgelerinde Arapça Mors tablosu bulamadık. ITU-R M.1677-1, Arapça baskısı da dâhil, yalnızca Latin harflerini içerir. Bu yüzden Arapça sinyaller, ABD Savaş Bakanlığı’nın 1943’te yayımladığı TM 11-459 “Instructions for Learning International Morse Characters” el kitabının Ek VII, 3 “Arabic Morse characters” bölümünü izler.",
                },
                {
                    p: "Bu tablo, elle çizilmiş harflerinin biçimlerine kadar, W. H. Worrell’in Amerikan Radyo Röle Birliği’nin (ARRL) dergisi QST’nin Ocak 1943 sayısındaki “The Arabic Telegraphic Alphabet” makalesinde yer alan tabloyla aynı çizimdir — birbirini doğrulayan iki tablo değil, tek bir tablonun iki baskısıdır. Makaleye göre tablo, 1936 baharında Yukarı Mısır’daki bir telgraf ofisinin telgrafçısından alınmıştır. Bir Arap devletinin belgesiyle karşılaştırılmış bir tablo değildir.",
                },
                {
                    p: "Bu tablonun dışında, dilbilimci A. N. Tucker’ın Bantu Studies dergisinin Mart 1936 sayısındaki makalesi, “Mısır’da ve Sudan’da Arapça iletme sistemi”ne örnek olarak sekiz harfin — ا ء ي خ ط ث ص ض — sinyallerini verir. Sekizi de bu tablodakiyle aynıdır. Bu bir yönetmelik veya el kitabı değil, bilimsel bir dergideki makaledir.",
                },
                { chart: "letters" },
                {
                    p: "Tablo 28 Arap harfine ve hemzeye ء sinyal verir. ز `---.`, ش `----` ve ع `.-.-` dışında hepsi sinyallerini uluslararası harflerle paylaşır. `.-` uluslararası kodda A, Arapçada ا harfidir. Bu yüzden Mors kodunu metne geri çevirirken, hangi dilde okunacağını “Mors kodu dili” ayarından seçin.",
                },
                { p: "Tablo y, ī harfini ى olarak basar. Çevirici bunu ي olarak yazar." },
                {
                    p: "`...-` hücresinde iki baskı da harfi noktasız ص olarak çizer ve yanına Latin harfleriyle ḍ yazar. QST bunu Mart 1943’te düzeltti: harfin üzerinde, baskıya giderken bir yerde kaybolmuş bir nokta olmalıdır. El kitabı bu noktayı Arap harfinin değil, harfin yanındaki d’nin üzerine basar. Bu yüzden çevirici bu hücreyi ض olarak yazar — Tucker’ın makalesinin `...-` için yaptığı gibi.",
                },
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Tabloda ة, hemze taşıyan harfler (أ إ آ ؤ ئ) ve sondaki ى yoktur. Çevirici her birini üzerine yazıldığı harf olarak gönderir: ة, ه olarak; أ إ آ, ا olarak; ؤ, و olarak; ئ ve ى, ي olarak. Geri okurken o harf yazılır. Bu, çeviricinin kendi seçimidir.",
                },
                { chart: "sentAs" },
                {
                    p: "Kısa ünlü işaretleri (ـَ ـُ ـِ ve benzerleri) ve uzatma çizgisi ـ gönderilmez. QST makalesine göre kısa ünlüler anlam için gerekli olsa da, dili okuyan kişi bunları bağlamdan tamamladığı için yazılmaz.",
                },
                { h: "Rakamlar ve noktalama işaretleri" },
                {
                    p: "İki belge de rakamları ve noktalama işaretlerini ele almaz. Çevirici bunları uluslararası standarttaki (ITU-R M.1677-1) gibi gönderir. Arap-Hint rakamları (٠ … ٩), 0 … 9’un sinyalleriyle gönderilir ve geri 0 … 9 olarak okunur. Arapça virgül ، ve soru işareti ؟, uluslararası virgül ve soru işareti olarak gönderilir ve geri , ve ? olarak okunur. Uluslararası kodda olmayan ؛ ise `#` olarak görünür. Bu, çeviricinin kendi seçimidir.",
                },
                { chart: "figures" },
                { h: "Latin harfleriyle karışık Arapça" },
                {
                    p: "İki belgede de bir mesaj içinde Arap ve Latin harfleri arasında geçiş için bir sinyal yoktur. QST makalesine göre Arapça telgraflar Arapça kodla, Avrupa dillerindeki telgraflar uluslararası kodla gönderilir: her telgraf için tek kod.",
                },
                {
                    p: "Çevirici Korecede ve Rusçada yaptığını yapar: metnin Arap ve Latin harfleri arasında geçtiği yere `-.-.-` koyar ve Mors kodunu okurken bu sinyalde tablo değiştirir. Bu, uluslararası standardın başlangıç sinyalidir ve iki tablodan hiçbirinin harfi değildir. Bu, çeviricinin kendi yöntemidir. Rakamlar ve noktalama işaretleri tablo değişikliği gerektirmez.",
                },
                {
                    p: "“Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda tuşlar arasında yer alan “Latin harflerine” ve “Arap harflerine” tuşları bu sinyali ekler. Arap harf tuşları Arapça klavyedeki gibi dizilmiştir.",
                },
                { h: "Süreler" },
                {
                    p: "İki belge de Arapça için ayrı süreler belirlemez. Çevirici uluslararası standardınkileri kullanır.",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "ABD Savaş Bakanlığı, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Ek VII, 3 “Arabic Morse characters” (s. 72)",
                        },
                        {
                            title: "QST, Ocak 1943",
                            by: "Amerikan Radyo Röle Birliği (ARRL) — Internet Archive’daki tarama",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, “The Arabic Telegraphic Alphabet” (s. 34) ve s. 16’daki yazar notu — tablonun kaynağı, kısa ünlüler, Arapça ve Avrupa dillerindeki telgraflar",
                        },
                        {
                            title: "QST, Mart 1943",
                            by: "Amerikan Radyo Röle Birliği (ARRL) — Internet Archive’daki tarama",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "“Feed Back” (s. 90) — Ocak sayısındaki tabloda ḍ harfinin üzerinde eksik olan nokta",
                        },
                        {
                            title: "Bantu Studies, cilt 10, sayı 1 (Mart 1936)",
                            by: "A. N. Tucker, “African Alphabets and the Telegraph Problem” — bilimsel bir dergide makale, Internet Archive’daki tarama",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "s. 67–68 — Mısır’da ve Sudan’da Arapça iletme sisteminin sekiz harfi",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uluslararası Telekomünikasyon Birliği (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Arapça baskısı da dâhil yalnızca Latin harfleri, rakamlar ve noktalama işaretleri",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Tayca",
            summary: "Tayland Kraliyet Donanması, deniz haberleşme usulleri el kitabı (2012)",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Tayland’ın kanunlarında veya telekomünikasyon düzenleyicisinin (NBTC) belgelerinde Tayca Mors tablosu bulamadık. Bu yüzden Tayca sinyaller, Tayland Kraliyet Donanması Deniz Haberleşme ve Bilgi Teknolojileri Dairesi’nin 2012’de yayımladığı “หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี” (deniz haberleşme usulleri) el kitabının 203.2 “สัญญาณมอร์สไทย” (Tayca Mors) bölümünü izler. Daire, Tayca Mors’un 1 Kasım 1912’den beri resmî olarak kullanıldığını yazar. O tarihte ilk yayımlanan tabloyu bulamadık.",
                },
                {
                    p: "Aynı tablo, Tayland Kraliyet Hava Kuvvetleri Haberleşme ve Elektronik Müdürlüğü’nün “ตำราวิชาปฏิบัติการสื่อสาร” (haberleşme uygulamaları, 2024) ders kitabında ve kraliyet emriyle hazırlanan Tay Gençlik Ansiklopedisi “สารานุกรมไทยสำหรับเยาวชนฯ”nin 7. cildinde de basılmıştır. Üçü her ünsüzde ve ünlüde uyuşur. Ton işaretlerinin ve diğer işaretlerin birkaç hücresinde ayrılırlar. Çevirici Donanmanın el kitabını izler; diğer ikisinin birlikte başka bir şey bastığı bir hücrede ise o ikisini izler. Bu hücrelerin her biri aşağıda belirtilmiştir.",
                },
                { chart: "consonants" },
                {
                    p: "Tablo, ค ve ฆ gibi aynı sesi veren ünsüzleri tek sinyalli tek bir hücreye koyar: ค ฆ için `-.-`, ส ศ ษ için `...`. Geri okumada hücrenin ilk harfi yazılır: ฆ, ค olarak; ศ ve ษ, ส olarak geri gelir. İlk harfi yazmak çeviricinin kendi seçimidir.",
                },
                {
                    p: "Birçok Tayca sinyal aynı zamanda uluslararası harflerin sinyalidir. `--.` uluslararası kodda G, Taycada ก harfidir. Bu yüzden Mors kodunu metne geri çevirirken, hangi dilde okunacağını “Mors kodu dili” ayarından seçin.",
                },
                { h: "Ünlüler, ton işaretleri ve diğer işaretler" },
                {
                    p: "Tablo her ünlü işaretine, ton işaretine ve diğer işaretlere de bir sinyal verir. Bir hecenin işaretlerinin hangi sırayla gönderileceğini söylemez. Çevirici bunları yazılış sırasıyla gönderir: ที่, ท, ี, ่ olarak.",
                },
                { chart: "vowels" },
                { p: "ใ ile ไ bir hücreyi ve `.-..-` sinyalini paylaşır. Geri okumada ใ yazılır." },
                { chart: "tones" },
                {
                    p: "Tablo, ั้ (ไม้ทั้ง, ทั้ง kelimesindeki iki işaret) için kendine ait bir sinyal verir: `.---.`. Bu yüzden çevirici ั ve ardından gelen ้ işaretini bu tek sinyalle gönderir. Hava Kuvvetlerinin ders kitabı bu hücreyi, kendi 1 rakamı olan `.----` olarak basar. Ansiklopedinin tablosu Donanmanın el kitabıyla uyuşur.",
                },
                {
                    p: "Donanmanın el kitabı ็ (ไม้ไต่คู้) için แ harfinin sinyalini verir: `.-.-`. Hava Kuvvetlerinin ders kitabı `---..` verir; ansiklopedinin tablosunun altındaki bir not da ไม้ตรี için 7 rakamının, ไม้ไต่คู้ için 8 rakamının kullanıldığını söyler; `---..` 8 rakamının sinyalidir. El kitabı aynı bölümdeki uluslararası tabloda F’yi `-.`, U’yu `--.-` olarak da yanlış basar. Bu yüzden çevirici bu hücreyi de baskı hatası sayar ve ็ işaretini `---..` olarak gönderir.",
                },
                {
                    p: "๊ işaretinin sinyali 7 rakamının sinyali olan `--...`, ็ işaretininki de 8 rakamının sinyali olan `---..` sinyalidir. ๊ yalnızca bir ünsüzün ya da bir ünsüzün üstündeki veya altındaki bir ünlü işaretinin hemen ardından, ็ ise yalnızca bir ünsüzün hemen ardından gelir. Çevirici o konumda `--...` sinyalini ๊, `---..` sinyalini ็ olarak okur; başka her yerde 7 ve 8 olarak okur. Böyle bir konumdaki 7 veya 8 rakamı, Latin harflerine geçildikten sonra gönderilir. Bunları bu şekilde ayırmak çeviricinin kendi seçimidir.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ için de kendine ait bir sinyal vardır ve tek sinyal olarak gönderilir. Donanmanın el kitabı ๆ için `-.---`, ฯลฯ için `---.-` verir; Hava Kuvvetlerinin ders kitabında ise tersidir. Ansiklopedinin tablosu, Hava Kuvvetlerinin ders kitabı gibi ๆ için `---.-` verir; bu yüzden çevirici ๆ işaretini `---.-`, ฯลฯ işaretini `-.---` olarak gönderir. Tırnak işaretleri tablonun bir işaretidir ve sinyali uluslararası tırnak işaretlerininkiyle aynıdır.",
                },
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Tabloda artık yazılmayan ฃ ve ฅ harfleri ile ฤๅ yazımındaki ๅ yoktur. Çevirici bunları aynı sesi veren harfler olarak gönderir: ฃ, ข olarak; ฅ, ค olarak; ๅ, า olarak. Bu, çeviricinin kendi seçimidir.",
                },
                { chart: "sentAs" },
                {
                    p: "Tablo ฤ, ฤา, ฦ ve ฦา yazımlarını tek sinyalli tek bir hücreye koyar: `.-.--`. Bu tek sinyalle gönderilirse ฤา geri ฤ olarak okunurdu; bu yüzden çevirici ฤา yazımını ฤ ve า olarak gönderir. ฦ, ฤ olarak geri gelir. ฺ ve ํ gibi Pali ve Sanskrit yazımına ait işaretler ile ฿ tabloda yoktur ve `#` olarak görünür.",
                },
                { h: "Rakamlar ve noktalama işaretleri" },
                {
                    p: "El kitabı rakamların uluslararası rakamlar olduğunu söyler (2.5). Tayca rakamlar (๐ … ๙), 0 … 9’un sinyalleriyle gönderilir ve geri 0 … 9 olarak okunur. Bu, çeviricinin kendi seçimidir.",
                },
                { chart: "figures" },
                {
                    p: "Diğer noktalama işaretleri uluslararası standardınkilerdir (ITU-R M.1677-1). Sinyalleri Tay harflerine veya işaretlerine ait olan / ( = + işaretleri, Latin harflerine geçildikten sonra gönderilir.",
                },
                { h: "Latin harfleriyle karışık Tayca" },
                {
                    p: "El kitabının 2.7 bölümü, “karışık dillerde mesaj gönderme”, Latin harfli metinden önce “EG EG”, Tayca metinden önce “ท ท” gönderilmesini, Tayca başlayan bir mesajın ilk harfinden önce ise “ท ท” gönderilmemesini öngörür. Çevirici bu sinyalleri kullanır: bunları metnin Tayca ile Latin harfleri arasında geçtiği yere koyar ve Mors kodunu okurken bunlarda tablo değiştirir. “EG EG” yalnızca Tayca okunurken, “ท ท” yalnızca uluslararası kod okunurken sinyal olarak okunur; öbür tarafta bunlar harftir. Rakamlar ve sinyali hiçbir Tay harfine ait olmayan noktalama işaretleri tablo değişikliği gerektirmez.",
                },
                {
                    p: "El kitabı bunu mesaj metinleriyle ve Tayland Kraliyet Donanmasının kendi haberleşmesiyle sınırlar. Bunu her metin için kullanmak çeviricinin kendi seçimidir. El kitabı “EG EG” veya “ท ท” işaretinin iki grubu arasındaki boşluğu belirlemez; çevirici bunları bir harf aralığıyla ayırarak gönderir: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "“Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda tuşlar arasında yer alan “Latin harflerine” ve “Tay harflerine” tuşları bu sinyalleri ekler. Tay tuşlarında ünsüzler ก … ฮ sırasıyla, ünlü işaretleri, ton işaretleri ve diğer işaretler de onların altında yer alır: Tay klavyesi ünsüzleri iki katmana dağıtır.",
                },
                { h: "Süreler ve boşluklar" },
                {
                    p: "El kitabı Tayca Mors’un sürelerini ve aralıklarını belirlemediğini söyler (2.8.1). Çevirici uluslararası standardınkileri kullanır.",
                },
                {
                    p: "Kelimelerin veya cümlelerin ayrılması gereken yerde el kitabı boşluk işareti `.--.--` gönderilmesini öngörür (2.8.2). Çevirici Tayca kelimeler arasındaki boşluğu bu işaretle gönderir; Mors kodunu okurken hem bu işareti hem de kelime aralığını boşluk olarak okur. “Tuş içeriği” “Karakterler” veya “İkisi de” olduğunda tuşlar arasında yer alan ␣ tuşu bu işareti ekler.",
                },
                {
                    p: "Hava Kuvvetlerinin ders kitabı boşluk işaretini, Donanmanınkinden bir öğe farklı olarak `.-..--` biçiminde basar. Hangisinin doğru olduğuna karar verecek üçüncü bir belge bulamadık. Çevirici Donanmanınkini gönderir; Mors kodunu okurken ikisini de boşluk olarak okur.",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Tayland Kraliyet Donanması, Deniz Haberleşme ve Bilgi Teknolojileri Dairesi, 2012 — Donanmanın Filo Eğitim Komutanlığı sitesi",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (s. 39–42): tablo, rakamlar, karışık mesajlar, süreler, boşluk işareti",
                        },
                        {
                            title: "ยุคแรก (İlk dönem)",
                            by: "Tayland Kraliyet Donanması, Deniz Haberleşme ve Bilgi Teknolojileri Dairesi",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Tayca Mors’un 1 Kasım 1912’den (B.E. 2455) beri resmî kullanımı",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Tayland Kraliyet Hava Kuvvetleri, Haberleşme ve Elektronik Müdürlüğü, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "“ประมวลสัญญาณมอร์สไทย” (s. 27–29): ็, ั้, ๆ, ฯลฯ ve boşluk işaretinin sinyalleri",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Tay Gençlik Ansiklopedisi Vakfı — bir yönetmelik veya el kitabı değil, kraliyet emriyle hazırlanmış bir ansiklopedi",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "“โทรคมนาคม (ภาคแรก)”, s. 269: “รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455” tablosu ve notu — ั้ ve ๆ işaretlerinin sinyalleri ve 8 rakamı olarak ไม้ไต่คู้",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uluslararası Telekomünikasyon Birliği (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Rakamlar ve noktalama işaretleri",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "İspanyolca",
            summary: "ITU Telgraf Tüzüğü (1958), No. 131",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Uluslararası standartta (ITU-R M.1677-1) bulunmayan İspanyolca harflerin — Á, Ñ, Ü ve CH — sinyalleri, Uluslararası Telekomünikasyon Birliği’nin (ITU) Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünü izler. É ve diğer harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir. İspanya’nın mevzuatında Mors harfleri tablosu bulamadık.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Bunlardan çevirici İspanyolca harfler Á, Ñ, Ü ve CH’yi İspanyolca tabloya koyar. 131 numaralı hüküm á ve å harflerine tek sinyal verir; İspanyolca okunduğunda `.--.-` Á’dır.",
                },
                CH,
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Í, Ó ve Ú’nun sinyali yoktur; işaretleri olmadan I, O ve U olarak gönderilir ve öyle geri okunur.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ ve ¡ gönderilmez: hiçbir tabloda yoktur ve cümlenin sonundaki ? veya ! aynı şeyi söyler. Bu, çeviricinin kendi seçimidir. Uluslararası standartta olmayan ! işaretinin kendisi ise Mors kodu kutusunda `#` olarak görünür.",
                },
                { h: "Kaynaklar" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Fransızca",
            summary: "Polonya Askerî İşler Bakanlığı, Mors talimatı (1928), Fransız alfabesi",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Uluslararası standartta (ITU-R M.1677-1) bulunmayan Fransızca harflerin, À ve Ç’nin, sinyalleri Polonya Askerî İşler Bakanlığı’nın 1928’de yayımladığı “Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a” (Mors işaretlerini gönderme ve alma eğitimi talimatı, Łącz. 59) adlı talimatın § 6’sını izler. Talimatın tablosu Lehçe, Fransızca, Almanca ve Rusça alfabeleri yan yana koyar; “Fransız alfabesi” (Alfabet francuski) sütununda à ve â `.--.-`, ç `-.-..`, ch `----` ve é, è ve ê `..-..` vardır.",
                },
                {
                    p: "Fransız Devleti’nin À ve Ç’ye sinyal veren bir belgesini bulamadık; bu yüzden çevirici başka bir hükûmetin belgesini kullanır. Fransız askerî yayınevi Charles-Lavauzelle’in iki el kitabı aynı sinyalleri verir: “Manuel du gradé du génie” (1931) ç `-.-..` ve tek satırda é è ê `..-..`; Yüzbaşı Robert ve Yüzbaşı Dain’in “Manuel du personnel des transmissions des corps de troupe” (1935) adlı kitabı à `.--.-`, ç `-.-..` ve é `..-..` verir. İkisi de Fransız Savaş Bakanlığı tarafından yayımlanmamıştır. Fransız Ordusunun okunabilen bir işaret yönetmeliğini bulamadık.",
                },
                {
                    p: "Bunlar, iki dünya savaşı arasında Fransız Ordusunun kullandığı sinyallerdir; yürürlükteki bir kurala göre doğrulanmış bir tablo değildir. Telgraf kurallarında bunlar yoktur: uluslararası Telgraf Tüzüğü’nün (1928, 1958) harf tablolarında à da ç de yoktur.",
                },
                { chart: "letters" },
                {
                    p: "Talimat à ve â harflerini bir hücreye, é, è ve ê harflerini bir hücreye koyar. Çevirici Â’yı À’nın sinyaliyle, È ve Ê’yi É’nin sinyaliyle gönderir ve bunları hücrenin ilk harfi olarak, À ve É olarak geri okur: TRÈS geri TRÉS olarak gelir. İlk harfi geri okumak çeviricinin kendi seçimidir.",
                },
                {
                    p: "Ü `..--` talimatın Fransızca sütununda yoktur. ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünün “bunları kabul eden ülkeler arasındaki ilişkilerde” kullanılmasına izin verdiği harflerden biridir ve iki Fransız el kitabında da vardır. Fransızcada yazıldığı için tabloda yer alır. El kitaplarındaki ä ve ö Fransızca harfler değildir ve dışarıda bırakılmıştır.",
                },
                {
                    p: "À’nın sinyali `.--.-`, ITU’nun isteğe bağlı Á ve Å harflerinin sinyalidir; Ç’nin sinyali `-.-..` ise Lehçedeki Ć’nin sinyalidir. Bu yüzden Mors kodunu metne geri çevirirken, hangi dilde okunacağını “Mors kodu dili” ayarından seçin. Rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir (ITU-R M.1677-1). El kitaplarındaki bazı noktalama işaretleri bugünkü standarda uymaz — nokta `......` olarak verilir — ve kullanılmaz.",
                },
                CH,
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û ve Ÿ’nin sinyali yoktur; işaretleri olmadan, Œ de OE olarak gönderilir ve o harfler olarak geri okunur.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Polonya Askerî İşler Bakanlığı (Ministerstwo Spraw Wojskowych), Varşova, 1928 — İkinci Bakan Yardımcısı tarafından resmî kullanım için onaylanmıştır, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 “Znaki Morse'a wg. kolejności alfabetycznej” (s. 6–7) — “Alfabet francuski” sütunu",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — bir Fransız askerî yayınevinin el kitabı, Internet Archive’daki tarama",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "“Suppléments. I. Signaux Morse. 1° Alphabet Morse” (s. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Yüzbaşı Robert ve Yüzbaşı Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — bir Fransız askerî yayınevinin el kitabı, Internet Archive’daki tarama",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "“1re partie. Étude du Morse. 4° Lettres avec accent ou signe” (s. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portekizce",
            summary: "ITU Telgraf Tüzüğü (1958), No. 131",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Uluslararası standartta (ITU-R M.1677-1) bulunmayan Portekizce harfin, Á’nın, sinyali ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünü izler. Portekiz bu tüzüğü 1960 tarihli 43:367 sayılı Kararname ile Portekizce olarak yayımladı; 131 numaralı hükmünde aynı tablo vardır. É ve diğer harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Bunlardan çevirici Portekizce harf Á’yı Portekizce tabloya koyar. 131 numaralı hüküm á ve å harflerine tek sinyal verir; Portekizce okunduğunda `.--.-` Á’dır.",
                },
                { h: "Tabloda olmayan harfler" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ ve Ú’nun sinyali yoktur; işaretleri olmadan gönderilir ve o harfler olarak geri okunur. Portekiz’de veya Brezilya’da yürürlükteki mevzuatta bunlar için sinyal bulamadık.",
                },
                { chart: "sentAs" },
                {
                    p: "Brezilya’nın 1901 telgraf tüzüğü (4.053 sayılı Kararname, Madde 138), uluslararası kodun harflerinin altında “yurt içi hizmette” iki harf daha veriyordu: ç `-.-..` ve ão `..-.-`. Sonraki tüzüklerde bunlar yoktur. 1951 posta ve telekomünikasyon tüzüğü (29.151 sayılı Kararname, Madde 161; 1979’da yürürlükten kaldırıldı) telgrafın harflerini A’dan Z’ye sayar ve cihazın aktaramadığı aksanların atılmasını öngörür. Portekiz’in 1922 telgraf tüzüğü (8.069 sayılı Kararname, Madde 195) yalnızca uluslararası hizmet için onaylanmış sinyallere izin verir; bunların değiştirilmesine veya başka sinyallerle yer değiştirmesine izin vermez. Bu yüzden çevirici 1901 sinyallerini dışarıda bırakır ve Ç’yi C, Ã’yı A olarak gönderir.",
                },
                PLAIN,
                { h: "Kaynaklar" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Portekiz Haberleşme Bakanlığı, Diário do Governo, 30 Kasım 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "No. 131 (s. 2628) — kabul eden ülkeler arasındaki harfler ve sinyaller",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Brezilya Cumhurbaşkanı kararnamesi — Federal Senato’nun mevzuat portalı. Tablo, “Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901” taramasından okunmuştur, II. kısım, s. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Madde 138 — Mors cihazının sinyalleri; “No serviço interior tem mais”, ç ve ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Portekiz Ticaret ve Haberleşme Bakanlığı, Diário do Govêrno, I. seri, No. 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Madde 195 (s. 280) — yalnızca uluslararası hizmet için onaylanmış sinyaller, değiştirme veya yer değiştirme olmadan",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Almanca",
            summary: "ITU Telgraf Tüzüğü (1958), No. 131",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Uluslararası standartta (ITU-R M.1677-1) bulunmayan Almanca harflerin — Ä, Ö, Ü ve CH — sinyalleri ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünü izler. Diğer harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir. Almanya’nın mevzuatında Mors harfleri tablosu bulamadık.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Bunlardan çevirici Almanca harfler Ä, Ö, Ü ve CH’yi Almanca tabloya koyar. Æ ve Ø, 131 numaralı hükmün onlara verdiği Ä ve Ö sinyalleriyle gönderilir ve Ä ve Ö olarak geri okunur.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Okuduğumuz Mors belgelerinin hiçbirinde ß için sinyal yoktur. Almanca yazımın resmî kuralları (“Amtliches Regelwerk der deutschen Rechtschreibung”, 2024), § 25 E2, ß kullanılamadığında ss yazılacağını söyler. Çevirici buna uyarak ß’yi iki s olarak gönderir ve SS olarak geri okur. SS’nin büyük harflerle yazılabileceği aynı kuralların E3’ünde yer alır.",
                },
                { chart: "sentAs" },
                { h: "Tabloda olmayan harfler" },
                { p: "Almanca tabloda olmayan Á ve Ñ gibi işaretli harfler işaretleri olmadan gönderilir." },
                PLAIN,
                { h: "Kaynaklar" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Alman Yazım Konseyi (Rat für deutsche Rechtschreibung) — Aşağı Saksonya Eğitim Bakanlığı’nın kopyası",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ß kullanılamadığında ss; E3, büyük harflerle SS",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Lehçe",
            summary: "Polonya Posta ve Telgraf Bakanlığı, 1919 tarihli emir",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Lehçe Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż ve Ź harflerinin sinyalleri, Polonya Posta ve Telgraf Bakanlığı’nın 12 Eylül 1919 tarihli “Mors cihazları için telgraf alfabesine ek” (No. 22515/265/VIII) emrini izler. Emir, uluslararası telgraf tüzüğünün Mors alfabesinde bu dokuz Lehçe harfin bulunmamasının telgraf kelimelerini bozduğunu tespit ederek, bunların sinyallerinin yurt içi telgraflarda kullanılmasını öngördü. Yurt dışına giden Lehçe telgraflar yine uluslararası alfabeyle gönderilecekti.",
                },
                { chart: "letters" },
                {
                    p: "W. Jasiński’nin Varşova Posta ve Telgraf Müdürlüğü tarafından 1929 civarında yayımlanan telgrafçılık el kitabı bu emre atıf yapar ve bir “Mors telgraf işaretlerinin Lehçe-Latin alfabesi (37)” basar: uluslararası harfler, bu dokuz harf ve CH ile Ü; Ą ile Ä, Ę ile É, Ó ile Ö ikişer ikişer aynı yerde yazılmıştır. Çeviricinin Lehçe tablosu bu 37’yi izler: Ä, É ve Ö, Ą, Ę ve Ó’nun sinyalleriyle gönderilir ve Ą, Ę ve Ó olarak geri okunur.",
                },
                {
                    p: "Ą, Ń ve Ó’nun sinyalleri ITU’nun isteğe bağlı Ä, Ñ ve Ö harflerinin sinyalleridir; Ę’ninki ise uluslararası É’ninkidir. Ć, Ł, Ś, Ż ve Ź’nin sinyalleri başka hiçbir tabloda yoktur. Bu yüzden Mors kodunu metne geri çevirirken, hangi dilde okunacağını “Mors kodu dili” ayarından seçin. Rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir (ITU-R M.1677-1).",
                },
                CH,
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Her Lehçe harfin bir sinyali vardır. Başka dillerin Lehçe tabloda olmayan Á ve Ñ gibi işaretli harfleri işaretleri olmadan gönderilir.",
                },
                PLAIN,
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Polonya Posta ve Telgraf Bakanlığı, 12 Eylül 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Madde 4 (s. 7) — dokuz harfin yurt içi trafik için sinyalleri",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Varşova Posta ve Telgraf Müdürlüğü, 1929 civarı — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "s. 7, 1919 tarihli emir; s. 9, “Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Felemenkçe",
            summary: "ITU Telgraf Tüzüğü (1958), No. 131",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Uluslararası standartta (ITU-R M.1677-1) bulunmayan Felemenkçe harflerin — Ä, Ö ve Ü — sinyalleri ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünü izler. Hollanda bu tüzüğü Fransızca aslı ve Felemenkçe çevirisiyle Antlaşmalar Dizisi’nde (Tractatenblad) 1959 No. 190 olarak yayımladı; 131 numaralı hükmünde aynı tablo vardır. É ve diğer harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Bunlardan çevirici Ä, Ö ve Ü’yü Felemenkçe tabloya koyar. Æ ve Ø, 131 numaralı hükmün onlara verdiği Ä ve Ö sinyalleriyle gönderilir ve Ä ve Ö olarak geri okunur.",
                },
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Ë ve Ï’nin sinyali yoktur; işaretleri olmadan E ve I olarak gönderilir ve öyle geri okunur. È ve Ê gibi diğer aksanlı harfler de öyle.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Kaynaklar" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Hollanda Krallığı, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "No. 131 (s. 211) — Fransızca aslı ve Felemenkçe çevirisi",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "İsveççe",
            summary: "ITU Telgraf Tüzüğü (1958), No. 131",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "İsveççe Å, Ä ve Ö harflerinin sinyalleri ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünü izler. É ve diğer harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir (ITU-R M.1677-1). İsveç’in mevzuatında Mors harfleri tablosu bulamadık.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Bunlardan çevirici Å, Ä ve Ö’yü İsveççe tabloya koyar. 131 numaralı hüküm á ve å harflerine tek sinyal verir; İsveççe okunduğunda `.--.-` Å’dır. Æ ve Ø, 131 numaralı hükmün onlara verdiği Ä ve Ö sinyalleriyle gönderilir ve Ä ve Ö olarak geri okunur.",
                },
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Her İsveççe harfin bir sinyali vardır. İsveççe tabloda olmayan Á ve Ü gibi işaretli harfler işaretleri olmadan gönderilir.",
                },
                PLAIN,
                { h: "Kaynaklar" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Türkçe",
            summary: "ITU Telgraf Tüzüğü (1958), No. 131; Millî Eğitim Bakanlığı modülü (2012)",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Türkçe Ö ve Ü harflerinin sinyalleri ITU Telgraf Tüzüğü’nün (Cenevre, 1958) 131 numaralı hükmünü izler. Türkiye bu tüzüğü 29 Kasım 1965 tarihli ve 12163 sayılı Resmî Gazete’de, Fransızca metnin yanında Türkçe olarak yayımladı; 131 numaralı hükmünde aynı tablo vardır. Diğer harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir (ITU-R M.1677-1).",
                },
                {
                    p: "Ş harfinin sinyali olan `----`, Türkiye Millî Eğitim Bakanlığı’nın (MEB) meslek okulları için hazırladığı “Mors Kodlu Haberleşme” (2012) modülünü izler. Modül, ülkelerin yerel trafikleri için kendi alfabelerinin harflerini Mors alfabesine eklediğini ve Türkiye’de Ş, Ö ve Ü gibi harflerin eklendiğini söyler. Modülün şekil 1.2’sindeki tabloda Ş `----`, Ö `---.` ve Ü `..--` vardır. Bakanlığın “Haberleşme Teknikleri” (2015) modülünde de aynı şekil vardır. Şekil, tablonun nereden alındığını söylemez. Türkiye’nin mevzuatında veya Resmî Gazete’de Ş için bir sinyal bulamadık.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Bunlardan çevirici Ö ve Ü’yü Türkçe tabloya koyar. Ø, 131 numaralı hükmün ona verdiği Ö sinyaliyle gönderilir ve Ö olarak geri okunur.",
                },
                {
                    p: "`----`, 131 numaralı hükümde CH’nin sinyalidir; Resmî Gazete’deki tabloda da ch olarak yer alır. Türkçede ch yazılmaz. Türkçe okunduğunda `----` Ş’dir.",
                },
                { h: "Tabloda olmayan harfler" },
                {
                    p: "Ç ve Ğ’nin sinyali yoktur; işaretleri olmadan C ve G olarak gönderilir ve öyle geri okunur. Bakanlığın tablosunda da Ç, Ğ veya İ için bir satır yoktur. Noktasız ı, I’nın sinyaliyle, `..` ile gönderilir. Türkçede ı’nın büyüğü I, i’nin büyüğü İ’dir; ikisi de `..` olarak gönderilir ve I olarak geri okunur. Bu, çeviricinin kendi seçimidir.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Kaynaklar" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Türkiye Cumhuriyeti Resmî Gazetesi — Uluslararası Telekomünikasyon Sözleşmesine ekli Telgraf ve Telefon Tüzüklerinin onaylanmasına ilişkin Kararname",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "No. 131 (s. 11) — kabul eden ülkeler arasındaki harfler ve sinyaller, Fransızca metnin yanında Türkçe",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Millî Eğitim Bakanlığı, Ankara, 2012 — meslek okulları için bir modül",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "s. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; s. 6, şekil 1.2 “Mors alfabesi”",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Millî Eğitim Bakanlığı, Ankara, 2015 — meslek okulları için bir modül",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Şekil 2.2 “Mors alfabesi” — aynı tablo",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamca",
            summary: "Telgraf yazımı — Vietnam Hükûmet Konseyi’nin 44-CP sayılı Kararnamesi (1961), Madde 30",
            blocks: [
                { h: "Neye dayanır" },
                {
                    p: "Vietnamca için Mors tablosu belirleyen bir belge bulamadık. Vietnam’ın telgraf yönetmelikleri, işaretlerini yazmayan bir telgrafın işaretli harfleri ve ton işaretlerini A’dan Z’ye harflerle açarak yazmasını öngörüyordu. Çevirici bu yazım biçimine telgraf yazımı der. Vietnamca harfleri telgraf yazımıyla açar ve uluslararası standardın (ITU-R M.1677-1) sinyalleriyle gönderir. Harfler, rakamlar, noktalama işaretleri ve süreler uluslararası standardınkilerdir.",
                },
                {
                    p: "Bu yazım, Vietnam Hükûmet Konseyi’nin (Hội đồng Chính phủ) 24 Nisan 1961 tarihli 44-CP sayılı Kararnamesi ile çıkarılan telgraf ve telefonun işletilmesi ve kullanılmasına ilişkin yönetmeliğin 30. maddesindekidir. Madde, Vietnamca yazılmış bir telgrafın işaretlerini açıkça taşımasını ya da işaretlerin yerine aşağıdaki harfleri kullanmasını öngörür.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "đ, D olarak yazıldığından işaretsiz d, Z olarak yazılır. Ư W, ơ OW’dur; ama ikisi bir arada, ươ, WO’dur. Böylece Việt Nam VIEETJ NAM, Đức DWCS, du lịch ZU LICHJ, người de NGWOIF olarak gider.",
                },
                { h: "Yönetmelik bugün" },
                {
                    p: "Bu yönetmelik, 94-CP sayılı Kararnamenin (1973) yönetmelikleriyle değiştirildi. Yenisinin 32. maddesi yalnızca Vietnamca bir telgrafın işaretli olması ya da işaretlerin yerine harf kullanması gerektiğini söyler, harfleri vermez. Çevirici iki kararnameyi de özel bir hukuk veri tabanının aktardığı biçimiyle okudu; resmî gazetenin bir görüntüsünü bulamadık. Bu yazımı belirleyen yürürlükte bir kural da bulamadık: bu, telgraf döneminde metnin nasıl gönderildiğidir, yürürlükte bir kural değildir.",
                },
                { h: "Çeviricinin kararları" },
                {
                    p: "Yönetmeliğin söylemediklerine çevirici karar verdi.",
                },
                {
                    list: [
                        "Ton harfinin yeri — yönetmelik yalnızca bir harfin ton işaretinin yerine geçtiğini söyler, harfin nereye konacağını söylemez. Çevirici onu kelimenin sonuna koyar: kelimenin harfleri yazıldıkları sırada kalır, tonun harfi onlardan sonra gelir (Hoàng, HOANGF olarak). Kısa çizgiyle bağlanmış kelimelerde her parçanın sonuna gelir (Tổng-chủ-giáo, TOONGR-CHUR-GIAOS olarak).",
                        "Başka dilden kelimeler içeren metin — yönetmelik Vietnamca yazılmış bir telgraftan söz eder; başka dilden kelimelerle ne yapılacağını söylemez. Bir metinde hiç Vietnamca işaret yoksa çevirici açılacak bir şey olmadığını kabul eder ve metni yazıldığı gibi, d’yi D olarak gönderir (radio, RADIO olarak). Tek bir işaret bile varsa çevirici metni Vietnamca kabul eder ve her d’yi, başka dilden bir kelimedekini de, Z olarak gönderir (đài radio, DAIF RAZIO olarak).",
                        "Mors koduna giden bütün metinler — yönetmelik telgraflarla ilgilidir. Bu yazımı Mors koduna giden bütün metinler için kullanmak çeviricinin kendi seçimidir.",
                    ],
                },
                {
                    p: "Mors kodu, yazımın harfleri olarak geri okunur: `...- .. . . - .---` VIEETJ’dir. Yazımı işaretli harflere geri çevirmenin kurallarını belirleyen bir belge bulamadık. OO’nun Ô mu yoksa iki O harfi mi olduğu, kelime sonundaki bir S’nin ton mu harf mi olduğu ancak kelimeyi bilerek anlaşılabilir; bu yüzden çevirici yazımı geri çevirmez.",
                },
                {
                    p: "Harfler, “Mors kodu dili” Vietnamca olduğunda telgraf yazımıyla açılır. Başka bir dilde okunduğunda Vietnamca harfler işaretleri olmadan gider (Việt, VIET olarak). Vietnamcada É, sắc tonlu E’dir; bu yüzden uluslararası standardın É’si `..-..` olarak değil, E ve kelime sonunda bir S olarak gider. Vietnamcada yazılmayan bir işarete sahip harf (Ñ, Ü) işareti olmadan gönderilir.",
                },
                {
                    p: "Çevirici art arda gelen Latin harflerini tek bir kelime sayar. Kelimeler ayrı yazılmadığında ve birinde iki ton işareti olduğunda, iki harf de sırayla onun sonuna gelir (Hànội, HANOOIFJ olarak).",
                },
                { h: "Kaynaklar" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Vietnam Demokratik Cumhuriyeti Hükûmet Konseyi (Hội đồng Chính phủ); 1973’te yerine yenisi çıkarıldı — özel hukuk veri tabanı caselaw.vn’nin aktardığı biçimiyle",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Yönetmeliğin 30. maddesi — işaretlerin yerine kullanılan harfler",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Vietnam Demokratik Cumhuriyeti Hükûmet Konseyi (Hội đồng Chính phủ) — özel hukuk veri tabanı caselaw.vn’nin aktardığı biçimiyle",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Madde 2 — 1961 yönetmeliğinin yerine geçer; telgraf yönetmeliğinin 32. maddesi, “phải đánh dấu hoặc dùng chữ cái thay dấu”",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Harfler",
        figures: "Rakamlar",
        marks: "Noktalama işaretleri ve işaretler",
        signals: "Sinyaller",
        consonants: "Ünsüzler",
        vowels: "Ünlüler",
        joined: "Oluşturdukları harflerle gönderilen harfler",
        kana: "Kana",
        voiced: "゛ veya ゜ ile gönderilen kana",
        sentAs: "Tabloda olmayan, başka harf olarak gönderilen harfler",
        tones: "Ton işaretleri",
        signs: "İşaretler",
    },
    signals: {
        understood: "Anlaşıldı",
        error: "Hata",
        invitationToTransmit: "Gönderme daveti",
        wait: "Bekle",
        endOfWork: "İşin sonu",
        starting: "Başlangıç sinyali",
    },
    code: "Sinyal",
    sameAs: "Uluslararası kodda",
    madeOf: "Gönderilişi",
};
