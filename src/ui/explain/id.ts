import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Nomor 131 Peraturan Telegraf ITU (Jenewa, 1958) membolehkan huruf dan sinyal berikut dipakai “dalam hubungan antarnegara yang menerimanya”: ä atau æ `.-.-`, á atau å `.--.-`, ch `----`, ñ `--.--`, ö atau ø `---.`, ü `..--`. Dua huruf yang dihubungkan dengan “atau” adalah satu sinyal; penerima tidak dapat mengetahui huruf mana yang dikirim.",
    },
    {
        p: "Dalam peraturan Brussel tahun 1928, huruf-huruf ini ada di tabel huruf Morse. Dalam peraturan Jenewa tahun 1958, huruf-huruf ini hanya untuk negara yang menerimanya, dan Rekomendasi CCITT F.1 (1980) mencantumkannya “dalam hubungan yang penggunaan huruf beraksen tertentu telah diizinkan melalui perjanjian khusus antar-Administrasi”. Standar masa kini, ITU-R M.1677-1, tidak memuat satu pun dari huruf-huruf ini, hanya e beraksen (É). Dari dokumen ITU yang ditemukan alat ini, F.1 (1980) adalah yang terbaru yang mencantumkannya.",
    },
    {
        p: "Sinyal-sinyal ini bukan sinyal huruf internasional mana pun, tetapi alat ini membacanya sebagai huruf milik masing-masing bahasa: `---.` adalah Ö dalam bahasa Jerman dan Ó dalam bahasa Polandia, dan `.--.-` adalah Á dalam bahasa Spanyol dan Å dalam bahasa Swedia. Jadi, saat kode Morse diubah kembali menjadi teks, pilih bahasa untuk membacanya di “Bahasa kode Morse”.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH adalah huruf c dan h yang dikirim sebagai satu sinyal. Alat ini mengirim ch di kotak teks sebagai c dan h — agar ch dalam bahasa Inggris dan bahasa lain tidak berubah menjadi `----` — dan membaca `----` dalam kode Morse sebagai CH. Tombol CH ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Mengirim huruf yang tidak punya sinyal di tabel sebagai huruf tanpa tandanya adalah keputusan alat ini sendiri. Peraturan ITU hanya membolehkan huruf yang ada di tabel dan tidak menyebutkan cara mengirim huruf lain. Peraturan telegraf Polandia tahun 1931 (§ 88) membolehkan huruf Latin bertanda ditulis dalam telegram, tetapi direproduksi tanpa tandanya bila sulit dikirim; peraturan pos dan telekomunikasi Brasil tahun 1951 (Pasal 161) menghilangkan aksen huruf bila perangkat tidak dapat mereproduksinya; dan peraturan ITU tahun 1958 (no. 89) mengirim e beraksen sebagai e pada telegraf cetak, bukan dalam kode Morse. Alat ini melakukannya untuk setiap huruf bertanda. Huruf yang tidak ada di tabel bahasa yang dipilih dikirim tanpa tandanya meskipun tabel bahasa lain punya sinyal untuknya — dalam bahasa Spanyol, Ó dikirim sebagai O, walaupun bahasa Polandia punya sinyal untuk Ó. Huruf yang merupakan satu huruf tersendiri, bukan huruf yang diberi tanda, seperti Ł, tetap dikirim apa adanya: menuliskannya mengubah “Bahasa kode Morse” ke bahasa yang memilikinya.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Uni Telekomunikasi Internasional (ITU), 1959 — Perpustakaan dan Arsip ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Pasal 16, no. 131 (hlm. 21), huruf dan sinyal antarnegara yang menerimanya; no. 89 (hlm. 15), e beraksen pada telegraf cetak",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Biro Uni Telegraf Internasional (Bern), 1928 — Perpustakaan dan Arsip ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Bagian A, “Signaux du code Morse” (hlm. 41) — ä, á atau å, ch, é, ñ, ö, ü dalam tabel huruf",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Komite Konsultatif Telegraf dan Telepon Internasional (CCITT), 1980 — Perpustakaan dan Arsip ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, “Transmisi huruf beraksen (selain e)” (hlm. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Uni Telekomunikasi Internasional (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Huruf a–z dan e beraksen; angka, tanda baca, dan durasi",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Menteri Pos dan Telegraf Polandia, Dziennik Ustaw 1931 No. 36 butir 275 — basis data peraturan Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — huruf Latin bertanda, tanpa tandanya bila sulit dikirim",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Dekret Presiden Brasil, dicabut pada 1979 — Kepresidenan Brasil (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Pasal 161 — huruf telegram adalah A sampai Z; aksen yang tidak dapat direproduksi perangkat dihilangkan (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Indonesian, made from the English.
export const id: Explanation = {
    list: "Penjelasan per bahasa",
    pages: {
        international: {
            title: "Internasional (Latin)",
            summary: "Standar ITU-R M.1677-1",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Rekomendasi ITU-R M.1677-1, “International Morse code” (Oktober 2009), dari Uni Telekomunikasi Internasional (ITU): standar yang menetapkan kode Morse internasional yang dipakai saat ini. Huruf, angka, tanda baca, dan sinyal pada tabel di bawah diambil dari bagian 1.1-nya, dan tidak ada yang ditambahkan di luar isinya.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Ada dua pasang yang berbagi sinyal. Tanda kali × dikirim sebagai huruf X, sesuai Rekomendasi (3.2), sehingga `-..-` dibaca kembali sebagai X. “Silakan kirim” adalah sinyal K dan dibaca kembali sebagai K.",
                },
                {
                    p: "Karakter yang tidak ada dalam Rekomendasi (! & $ ; % dan lainnya) tidak diubah menjadi kode Morse; karakter itu tampil sebagai `#` di kotak kode Morse. Sinyal yang bukan karakter apa pun tampil sebagai `#` di kotak teks.",
                },
                {
                    p: "Huruf Latin bertanda yang tidak ada dalam Rekomendasi (à, ç, ñ, ö, dan lainnya) dikirim tanpa tandanya, dan dibaca kembali sebagai huruf tanpa tanda itu — ß sebagai ss (aturan ejaan bahasa Jerman), đ sebagai d, œ sebagai o dan e. Ini adalah keputusan alat ini sendiri. Jika bahasa yang punya sinyal untuk huruf itu (Jerman, Spanyol, Polandia, dan lainnya) dipilih di “Bahasa kode Morse”, huruf itu dikirim dengan sinyal tersebut. Huruf yang merupakan satu huruf tersendiri, bukan huruf yang diberi tanda, seperti Ł, mengubah “Bahasa kode Morse” ke bahasa yang memilikinya.",
                },
                { h: "Durasi" },
                {
                    p: "Bagian 2 Rekomendasi menetapkan setiap panjang dalam satuan titik. Garis sama dengan tiga titik; jeda antarbagian dalam satu huruf adalah satu titik, antarhuruf tiga, antarkata tujuh. Alat ini memutar suara dengan panjang tersebut, dan saat membaca file audio, mikrofon, atau kunci telegraf, alat ini membedakan titik dari garis, serta huruf dari kata, dengan perbandingan yang sama.",
                },
                { h: "Kecepatan" },
                {
                    p: "Rekomendasi tidak menetapkan kecepatan. Kecepatan alat ini dalam “kata per menit” menghitung berapa kali dalam satu menit kata PARIS akan dikirim. Menurut panjang di atas, PARIS sepanjang 50 titik, termasuk jeda sesudahnya, sehingga pada 20 kata per menit satu titik berlangsung 60 milidetik.",
                },
                { h: "Cara penulisan" },
                {
                    p: "Rekomendasi tidak menyebutkan cara menuliskan kode Morse dalam teks. Alat ini menulis titik sebagai `.` dan garis sebagai `-` (“Notasi” menggantinya menjadi `·` `−`), memberi spasi di antara huruf, dan `/` di antara kata.",
                },
                {
                    p: "Kode Morse yang dimasukkan ke kotak kode Morse boleh juga ditulis dengan cara lain: titik sebagai `.` `·` `•`, garis sebagai `-` `−` `–` `_`, kata dipisahkan dengan `/`, `|`, atau tiga spasi atau lebih.",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uni Telekomunikasi Internasional (ITU), Oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 huruf, angka, tanda baca, dan sinyal; 2 durasi; 3.2 tanda kali",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Bahasa Korea",
            summary: "Peraturan stasiun radio Korea, Lampiran 1",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Hangul mengikuti Lampiran 1 「무선국의 운용 등에 관한 규정」 (Peraturan tentang Pengoperasian Stasiun Radio, pengumuman Kantor Pusat Pengelolaan Radio) Republik Korea, “Kode Morse untuk radiotelegrafi — A. Korea”: 14 konsonan dan 12 vokal, seluruhnya 26 huruf.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Setiap sinyal dari 26 sinyal itu adalah sinyal sebuah huruf Latin dalam kode internasional: `.-` adalah A dalam kode internasional dan ㅗ dalam bahasa Korea. Sinyal saja tidak dapat menunjukkan yang mana, jadi untuk mengubah kode Morse kembali menjadi teks, Anda memilih bahasa untuk membacanya di “Bahasa kode Morse”.",
                },
                { h: "Konsonan ganda, vokal majemuk, gugus konsonan akhir" },
                {
                    p: "Tabel peraturan itu tidak punya sinyal untuk ㄲ ㄸ ㅃ ㅆ ㅉ, juga untuk ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. Ejaan Korea (한글 맞춤법), pasal 4, catatan 1, menyebut huruf-huruf ini sebagai huruf yang “ditulis dengan menggabungkan dua huruf atau lebih”. Jadi alat ini mengirim masing-masing sebagai huruf-huruf pembentuknya, menurut urutan penulisan. Gugus konsonan akhir (ㄳ ㄺ dan sejenisnya) adalah dua konsonan yang ditulis bersama, dan dikirim dengan cara yang sama.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ dan ㅔ punya sinyal dalam peraturan itu, jadi ㅙ dikirim sebagai ㅗ ㅐ dan ㅞ sebagai ㅜ ㅔ.",
                },
                { h: "Di antara suku kata" },
                {
                    p: "Peraturan itu tidak menetapkan jeda antarsuku kata. Edisi bahasa Korea “Ethics and Operating Procedures for the Radio Amateur” dari International Amateur Radio Union (IARU) menambahkan catatan penerjemah: “untuk Hangul, beri jeda lima titik antara satu karakter dan karakter berikutnya”. Alat ini mengikutinya: tiga titik antarhuruf, sama seperti antarhuruf kode internasional; lima antarsuku kata; tujuh antarkata. Saat ditulis, suku kata dipisahkan dua spasi.",
                },
                {
                    p: "Kode Morse tanpa jeda antarsuku kata dirangkai menjadi suku kata huruf demi huruf, seperti papan ketik Korea menggabungkan huruf yang diketik berturut-turut. Kata yang mengandung konsonan ganda lalu bisa keluar dalam bentuk lain: `-.- . .-- .-- .` bisa menjadi 아빠 atau 압바. Kode Morse yang suku katanya diberi jeda kembali seperti semula, tanpa ada yang perlu ditebak.",
                },
                { h: "Bahasa Korea bercampur huruf Latin" },
                {
                    p: "Peraturan itu tidak punya sinyal untuk beralih dari bahasa Korea ke huruf Latin di dalam satu pesan. Karena sinyal yang sama adalah huruf yang berbeda di tiap tabel, teks campuran yang dikirim tanpa penanda membuat penerima tidak dapat mengetahui di mana huruf Latin dimulai.",
                },
                {
                    p: "Jadi alat ini menaruh `-.-.-` di tempat teks beralih dari Hangul ke huruf Latin atau sebaliknya, dan saat membaca kode Morse, alat ini berganti tabel ketika menemui sinyal itu. Dalam ITU-R M.1677-1, sinyal ini adalah sinyal mulai, yang dikirim “untuk mengawali setiap transmisi”, dan dalam Lampiran 1 peraturan itu disebut “sinyal untuk memulai komunikasi”. Sinyal ini bukan huruf di tabel mana pun, jadi tidak dapat tertukar dengan huruf. Peraturan itu tidak menetapkan penanda ini: ini adalah cara alat ini sendiri.",
                },
                {
                    p: "Angka dan tanda baca punya sinyal yang sama di keduanya, jadi tidak perlu berganti tabel. Tombol “Hangul/Latin”, yang ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”, memasukkan sinyal itu dan mengganti huruf pada tombol ke huruf yang lain.",
                },
                { h: "Angka dan tanda baca" },
                {
                    p: "Saat dibaca sebagai bahasa Korea, angka dan tanda baca mengikuti standar internasional (ITU-R M.1677-1). Masing-masing terdiri atas lima atau enam unsur, jadi tidak ada yang tertukar dengan huruf Hangul, yang terdiri atas empat unsur atau kurang.",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Peraturan tentang Pengoperasian Stasiun Radio)",
                            by: "Kantor Pusat Pengelolaan Radio, Republik Korea — Pusat Informasi Hukum Korea",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Lampiran 1, “1. Kode Morse untuk radiotelegrafi”, A. Korea; “sinyal untuk memulai komunikasi” di antara tanda-tandanya",
                        },
                        {
                            title: "한글 맞춤법 (Ejaan Korea)",
                            by: "Pengumuman Kementerian Kebudayaan, Olahraga, dan Pariwisata 2017-12 — Institut Nasional Bahasa Korea",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Pasal 4, catatan 1: huruf yang ditulis dengan menggabungkan dua huruf atau lebih",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, edisi bahasa Korea)",
                            by: "International Amateur Radio Union (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Halaman 25, catatan penerjemah tentang jeda antarkarakter Hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uni Telekomunikasi Internasional (ITU), Oktober 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Sinyal mulai; angka dan tanda baca",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Bahasa Jepang",
            summary: "Peraturan Pengoperasian Stasiun Radio, Tabel Lampiran 1",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal kana mengikuti 「無線局運用規則」 (Peraturan Pengoperasian Stasiun Radio, Peraturan Komisi Pengawas Radio No. 17 Tahun 1950) Jepang. Pasal 12-nya menjadikan kode Morse dalam Tabel Lampiran 1 sebagai kode radio Morse, dan bagian tabel “1 和文” (teks Jepang) memberi sinyal untuk 48 kana, tanda dakuten (゛) dan handakuten (゜), angka, serta lima tanda.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Kana juga berbagi sinyal dengan kode internasional: `.-` adalah A dalam kode internasional dan イ dalam bahasa Jepang. Jadi untuk mengubah kode Morse kembali menjadi teks, Anda memilih bahasa untuk membacanya di “Bahasa kode Morse”.",
                },
                {
                    p: "Angka memakai sinyal internasional. Tabel menuliskannya 一 … 〇; alat ini mengirim 一 … 〇 dan 1 … 0 dengan sinyal yang sama, dan membacanya kembali sebagai 1 … 0.",
                },
                { h: "Kana bersuara, kana kecil, hiragana" },
                {
                    p: "Dalam tabel, dakuten (゛) dan handakuten (゜) adalah karakter dengan sinyalnya sendiri. Jadi alat ini mengirim ガ sebagai カ dan ゛, パ sebagai ハ dan ゜, dan saat membaca kode Morse kembali, alat ini menggabungkan ゛ atau ゜ ke kana sebelumnya. Unicode juga menguraikan ガ menjadi カ dan tanda dakuten (dekomposisi kanonis).",
                },
                { chart: "voiced" },
                {
                    p: "Kana dalam tabel adalah katakana, dan tabel tidak punya kana kecil (ッ ャ ュ ョ dan sejenisnya). Alat ini mengirim hiragana sebagai katakana dan kana kecil sebagai kana berukuran penuh, sehingga がっこう dibaca kembali sebagai ガツコウ.",
                },
                {
                    p: "Kanji, titik `。`, dan kurung pembuka `「` tidak ada dalam tabel dan tampil sebagai `#`. Kanji harus ditulis sebagai kana sesuai cara membacanya.",
                },
                { h: "Bahasa Jepang bercampur huruf Latin" },
                {
                    p: "Tabel Lampiran 2 peraturan itu mencantumkan, di antara singkatan yang hanya untuk penggunaan dalam negeri, ホレ (“本文”, isi pesan) dan ラタ (“和文通報の終了又は訂正”, akhir pesan berbahasa Jepang, atau koreksi), dan menyatakan bahwa singkatan bergaris atas dikirim sebagai satu sinyal. Pasal 29 menetapkan bahwa pesan berbahasa Jepang diakhiri dengan ラタ.",
                },
                {
                    p: "Jadi alat ini menaruh ラタ `...-.` di tempat teks beralih dari kana ke huruf Latin, dan ホレ `-..---` di tempat teks beralih kembali, dan saat membaca kode Morse, alat ini berganti tabel ketika menemui sinyal-sinyal itu. Berbeda dengan sinyal untuk bahasa Korea, ini adalah sinyal dari peraturan itu; memakainya untuk berganti aksara di tengah teks adalah cara alat ini sendiri. Alat ini tidak menambahkan ラタ di akhir pesan.",
                },
                {
                    p: "Peraturan itu, saat pertama kali diundangkan pada 1950, memiliki singkatan tersendiri untuk beralih antara teks Jepang dan teks Eropa, ツツ (「和欧文切替符号」). Peraturan yang berlaku sekarang tidak lagi memuatnya, jadi alat ini memakai ラタ dan ホレ, yang masih ada di dalamnya.",
                },
                {
                    p: "Angka, dan tanda baca internasional yang sinyalnya bukan sinyal kana mana pun (, : ? ' - @), tidak perlu berganti tabel. Tanda baca yang berbagi sinyal dengan kana atau tanda dikirim setelah ラタ: titik internasional `.-.-.-` adalah 、 dalam bahasa Jepang.",
                },
                {
                    p: "Tombol “Ke Latin” dan “Ke kana”, yang ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”, memasukkan sinyal-sinyal ini. Tombol kana disusun menurut urutan silabari (gojūon).",
                },
                { h: "Durasi" },
                {
                    p: "Catatan pada Tabel Lampiran 1 menetapkan panjang yang sama dengan standar internasional: garis sama dengan tiga titik; jeda antarbagian dalam satu sinyal adalah satu titik, antarsinyal tiga, antarkata tujuh.",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Peraturan Pengoperasian Stasiun Radio)",
                            by: "Peraturan Komisi Pengawas Radio No. 17 Tahun 1950 — e-Gov Law Search, Jepang",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Pasal 12; Tabel Lampiran 1, “1 和文” dan catatannya; Tabel Lampiran 2, “2 (2) singkatan hanya untuk penggunaan dalam negeri”, ホレ dan ラタ; Pasal 29 ayat 3",
                        },
                        {
                            title: "官報 号外第126号 (Lembaran Negara, edisi tambahan no. 126, 30 November 1950)",
                            by: "Biro Percetakan, Kementerian Keuangan — Koleksi Digital Perpustakaan Diet Nasional",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Peraturan seperti saat diundangkan: singkatan ツツ, 「和欧文切替符号」, dalam Tabel Lampiran 2 (hlm. 42). Tabel 和文 dalam Tabel Lampiran 1 (hlm. 32–33) sama dengan yang sekarang",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, diuraikan menjadi 30AB (カ) 3099 (tanda dakuten)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Bahasa Tionghoa (Aksara Sederhana)",
            summary: "Nomor empat angka — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Telegram berbahasa Tionghoa mengirim aksara Han sebagai nomor. Sebuah buku kode memberi setiap aksara nomor empat angka, dan keempat angka itu dikirim sebagai pengganti aksara tersebut. Nomor 142 Peraturan Telegraf ITU (Jenewa, 1958) membolehkan isi telegram yang berasal dari atau ditujukan ke Tiongkok dinyatakan seluruhnya dengan kelompok empat angka yang diambil dari kamus telegraf resmi. Alat ini mengubah aksara Han menjadi empat angka nomornya dan mengirimnya dengan sinyal angka standar internasional (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Nomor-nomornya berasal dari 标准电码本 (修订本) (人民邮电出版社, 1983). Buku itu memuat satu nomor empat angka dan satu aksara Han di setiap sel. Sel-selnya berisi bentuk sederhana (电 7193, 报 1032), meskipun ada yang berisi bentuk yang bukan bentuk sederhana, seperti 並 (0017). Tabel alat ini memuat 7.078 aksara.",
                },
                {
                    p: "Empat angka sebuah aksara dikirim sebagai satu kata tersendiri, dengan jeda kata sebelum dan sesudahnya. 电报 adalah 7193 1032, yang dalam kode Morse menjadi dua kata `--... .---- ----. ...--` dan `.---- ----- ...-- ..---`.",
                },
                { h: "Asal nomor" },
                {
                    p: "Nomor-nomornya diambil dari properti kMainlandTelegraph dalam Basis Data Han Unicode (Unihan, Unicode 18.0). Properti ini bersifat Provisional (sementara), bukan bagian normatif dari Standar Unicode. Menurut uraian Unicode (UAX #38), nilainya berasal dari tabel konversi yang terbit pada 1984, dan pada 2018 nilai itu dikoreksi dengan mencocokkannya pada buku ini (dokumen Unicode L2/18-096). Alat ini membandingkan dua halaman buku yang direproduksi dalam dokumen itu (0000–0099 dan 3200–3299) dengan tabelnya, sel demi sel, dan mendapati keduanya sama. Alat ini tidak membandingkan seluruh buku.",
                },
                { h: "Buku kode" },
                {
                    p: "Inilah tabel yang dipakai alat ini. Tabel dilipat per seribu nomor; bila dibuka, setiap tabel seratus nomor adalah satu halaman buku. Tiga angka di awal baris dan angka di atas sel membentuk nomor sel itu.",
                },
                { codebook: true },
                { h: "Yang ditetapkan alat ini" },
                {
                    list: [
                        "Membaca kembali — kata yang hanya terdiri atas empat angka dibaca sebagai aksara yang ada di buku pada nomor itu, dan tetap berupa angka jika buku tidak punya aksara di nomor itu. Bilangan empat angka yang ditulis dalam teks juga dibaca sebagai aksara bila buku punya aksara di nomor itu: tidak satu pun dokumen yang dibaca alat ini memiliki sinyal yang membedakan bilangan dari nomor aksara.",
                        "Spasi di samping aksara Han — saat dibaca kembali, aksara Han ditulis menempel pada yang ada sebelum dan sesudahnya. Spasi yang ditulis di sampingnya tidak kembali.",
                        "Huruf Latin, angka, dan tanda baca — dikirim dengan sinyal standar internasional. 。 dikirim sebagai titik, 、 sebagai koma, dan 「」 『』 sebagai tanda petik (tabel di bawah), lalu dibaca kembali sebagai tanda internasional.",
                        "Aksara yang tidak ada di buku — aksara Han tanpa nomor menjadi `#`. Bentuk sederhana dan bentuk tradisional tidak dikirim sebagai pengganti satu sama lain. Jika teks berisi aksara yang tidak ada di buku ini dan buku “繁體中文” dapat membaca lebih banyak bagian teks, “Bahasa kode Morse” beralih ke sana.",
                        "Teks bahasa Jepang atau Korea — selama “Bahasa kode Morse” adalah Jepang atau Korea, dan bila teks berisi kana atau Hangul, aksara Han tidak dikirim dengan nomor ini: aksara itu juga merupakan aksara bahasa-bahasa tersebut.",
                        "Kode tiga huruf dan angka singkat — buku itu juga memberi setiap sel kode tiga huruf Latin, dan nomor 125–126 Peraturan Telegraf ITU (1958) membolehkan sinyal angka singkat dalam telegram yang seluruhnya berupa angka. Alat ini tidak memakai keduanya: aksara Han dikirim dengan nomor empat angkanya, dan angka dengan sinyal pada tabel di atas.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Pasal 19, no. 142 — kelompok empat angka dalam telegram yang berasal dari atau ditujukan ke Tiongkok; Pasal 16, no. 124–126 — angka dan sinyal angka singkat",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — nomor setiap aksara",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Uraian kMainlandTelegraph — properti Provisional, diturunkan dari tabel konversi tahun 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, dokumen Komite Teknis Unicode L2/18-096, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Nilai yang dikoreksi berdasarkan buku, dan gambar halaman-halamannya",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — catatan katalog Perpustakaan Diet Nasional Jepang",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Catatan buku — penyusun, penerbit, dan tahunnya",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Bahasa Tionghoa (Aksara Tradisional)",
            summary: "Nomor empat angka — 電碼新編, 1976",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Telegram berbahasa Tionghoa mengirim aksara Han sebagai nomor. Sebuah buku kode memberi setiap aksara nomor empat angka, dan keempat angka itu dikirim sebagai pengganti aksara tersebut. Nomor 142 Peraturan Telegraf ITU (Jenewa, 1958) membolehkan isi telegram yang berasal dari atau ditujukan ke Tiongkok dinyatakan seluruhnya dengan kelompok empat angka yang diambil dari kamus telegraf resmi. Alat ini mengubah aksara Han menjadi empat angka nomornya dan mengirimnya dengan sinyal angka standar internasional (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Nomor-nomornya berasal dari 電碼新編 (1976). Begitulah dokumen Unicode menyebut buku itu; alat ini tidak dapat memastikan penerbitnya. Buku itu memuat satu nomor empat angka dan satu aksara Han di setiap sel. Sel-selnya berisi bentuk tradisional (電 7193, 報 1032). Tabel alat ini memuat 9.026 aksara.",
                },
                {
                    p: "Empat angka sebuah aksara dikirim sebagai satu kata tersendiri, dengan jeda kata sebelum dan sesudahnya. 電報 adalah 7193 1032, yang dalam kode Morse menjadi dua kata `--... .---- ----. ...--` dan `.---- ----- ...-- ..---`.",
                },
                { h: "Asal nomor" },
                {
                    p: "Nomor-nomornya diambil dari properti kTaiwanTelegraph dalam Basis Data Han Unicode (Unihan, Unicode 18.0). Properti ini bersifat Provisional (sementara), bukan bagian normatif dari Standar Unicode. Menurut uraian Unicode (UAX #38), nilainya berasal dari tabel konversi yang terbit pada 1984, dan pada 2018 nilai itu dikoreksi dengan mencocokkannya pada buku ini (dokumen Unicode L2/18-289). Alat ini membandingkan dua halaman buku yang direproduksi dalam dokumen itu (0000–0099 dan 3900–3999) dengan tabelnya, sel demi sel, dan mendapati keduanya sama. Alat ini tidak membandingkan seluruh buku.",
                },
                { h: "Buku kode" },
                {
                    p: "Inilah tabel yang dipakai alat ini. Tabel dilipat per seribu nomor; bila dibuka, setiap tabel seratus nomor adalah satu halaman buku. Tiga angka di awal baris dan angka di atas sel membentuk nomor sel itu.",
                },
                { codebook: true },
                { h: "Yang ditetapkan alat ini" },
                {
                    list: [
                        "Membaca kembali — kata yang hanya terdiri atas empat angka dibaca sebagai aksara yang ada di buku pada nomor itu, dan tetap berupa angka jika buku tidak punya aksara di nomor itu. Bilangan empat angka yang ditulis dalam teks juga dibaca sebagai aksara bila buku punya aksara di nomor itu: tidak satu pun dokumen yang dibaca alat ini memiliki sinyal yang membedakan bilangan dari nomor aksara.",
                        "Spasi di samping aksara Han — saat dibaca kembali, aksara Han ditulis menempel pada yang ada sebelum dan sesudahnya. Spasi yang ditulis di sampingnya tidak kembali.",
                        "Huruf Latin, angka, dan tanda baca — dikirim dengan sinyal standar internasional. 。 dikirim sebagai titik, 、 sebagai koma, dan 「」 『』 sebagai tanda petik (tabel di bawah), lalu dibaca kembali sebagai tanda internasional.",
                        "Bentuk di buku dan bentuk masa kini — di 61 sel, bentuk yang dicetak buku bukan bentuk yang ditulis sekarang (爲 3634, 説 6141, 戸 2073, dan lainnya). Sel-sel itu dibaca sebagai bentuk masa kini (為, 說, 戶), dan bentuk di buku dikirim dengan nomor yang sama. Bentuk masa kini adalah aksara yang dicantumkan tabel pemetaan CNS 11643 pada sel itu. Sel 0066 dan 2210 berisi bentuk lain dari aksara yang punya sel sendiri (况 0400, 拼 2178): keduanya dibaca sebagai aksara itu, yang dikirim sebagai 0400 dan 2178.",
                        "Aksara yang tidak ada di buku — aksara Han tanpa nomor menjadi `#`. Bentuk sederhana dan bentuk tradisional tidak dikirim sebagai pengganti satu sama lain. Jika teks berisi aksara yang tidak ada di buku ini dan buku “简体中文” dapat membaca lebih banyak bagian teks, “Bahasa kode Morse” beralih ke sana.",
                        "Teks bahasa Jepang atau Korea — selama “Bahasa kode Morse” adalah Jepang atau Korea, dan bila teks berisi kana atau Hangul, aksara Han tidak dikirim dengan nomor ini: aksara itu juga merupakan aksara bahasa-bahasa tersebut.",
                        "Kode tiga huruf dan angka singkat — buku itu juga memberi setiap sel kode tiga huruf Latin, dan nomor 125–126 Peraturan Telegraf ITU (1958) membolehkan sinyal angka singkat dalam telegram yang seluruhnya berupa angka. Alat ini tidak memakai keduanya: aksara Han dikirim dengan nomor empat angkanya, dan angka dengan sinyal pada tabel di atas.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Pasal 19, no. 142 — kelompok empat angka dalam telegram yang berasal dari atau ditujukan ke Tiongkok; Pasal 16, no. 124–126 — angka dan sinyal angka singkat",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — nomor setiap aksara",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Uraian kTaiwanTelegraph — properti Provisional, diturunkan dari tabel konversi tahun 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, dokumen Komite Teknis Unicode L2/18-289, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Nilai yang dikoreksi berdasarkan buku, dan gambar halaman-halamannya",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Kementerian Urusan Digital), 2026 — data terbuka dengan Lisensi Data Pemerintah Terbuka, versi 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Bentuk yang ditulis sekarang pada sel 0000–7902 — 61 sel dibaca dengan bentuk ini",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Bahasa Rusia",
            summary: "Pedoman penerbangan sipil Uni Soviet (1974), Lampiran 4",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Sirilik mengikuti Lampiran 4, “Sinyal kode Morse internasional”, dari pedoman telekomunikasi penerbangan internasional (Методические указания по вопросам международной авиационной электросвязи) yang disetujui Kementerian Penerbangan Sipil Uni Soviet pada 1973 dan diterbitkan pada 1974. Tabelnya menuliskan setiap huruf Rusia di samping huruf Latin yang bersinyal sama, dan memberi sinyal untuk 31 huruf Rusia.",
                },
                {
                    p: "Sinyal huruf Rusia diselaraskan dengan sinyal huruf Latin melalui perintah kekaisaran tanggal 21 Juni 1856. Perintah itu mengganti tabel tanda telegraf mulai 1 September tahun itu dengan tabel baru, yang menurut perintah itu menyatakan huruf Rusia yang sama dengan huruf Latin dengan tanda yang sama sejauh mungkin. Ketiga puluh huruf yang ada di tabel itu dan di tabel pedoman memiliki sinyal yang sama. Dalam tabel 1856, `..-..` adalah milik Ѣ, dan tidak ada Э.",
                },
                { chart: "letters" },
                {
                    p: "Kami tidak menemukan tabel sinyal Sirilik dalam peraturan perundang-undangan Rusia yang berlaku. Peraturan cabang olahraga radiosport dari Kementerian Olahraga Rusia (2022) mendefinisikan kode Morse sebagai titik dan garis menurut ITU-R M.1677-1, dan membolehkan radiogram ditulis dalam huruf Latin atau Sirilik, tetapi tidak memberi tabel untuk Sirilik. Jadi huruf-hurufnya mengikuti tabel pedoman itu.",
                },
                {
                    p: "Sinyal huruf Rusia adalah sinyal huruf Latin. `.--` adalah W dalam kode internasional dan В dalam bahasa Rusia. Jadi, saat kode Morse diubah kembali menjadi teks, pilih bahasa untuk membacanya di “Bahasa kode Morse”.",
                },
                { h: "Huruf yang tidak ada di tabel — Ё dan Ъ" },
                {
                    p: "Tabel pedoman tidak memuat Ё dan Ъ. Alat ini mengirim Ё dengan sinyal Е, dan saat membacanya kembali menuliskan Е. Ini adalah keputusan alat ini sendiri.",
                },
                {
                    p: "Tabel 1856 juga tidak memuat Ъ. Buku pelajaran Angkatan Laut Soviet dari penerbit angkatan bersenjata, “Наблюдение и связь на военном корабле” (pengamatan dan komunikasi di kapal perang, 1949), dan manual Departemen Perang AS TM 11-459 (1943) sama-sama menuliskan Ъ sebagai `.--.-.` dalam tabel kode Morse Rusia mereka, dan alat ini mengikuti keduanya. Sinyal itu adalah @ dalam kode internasional, jadi dalam bahasa Rusia @ dikirim setelah berganti tabel.",
                },
                { h: "Angka dan tanda baca" },
                {
                    p: "Angka mengikuti kode internasional. Tabel pedoman menuliskan titik sebagai `......`, koma sebagai `.-.-.-`, tanda seru sebagai `--..--`, tanda kurung sebagai `-.--.-`, dan titik koma sebagai `-.-.-.`, dan menandai kelima tanda ini “hanya dipakai di Uni Soviet”. Koma itu adalah titik internasional, dan tanda seru itu adalah koma internasional.",
                },
                {
                    p: "Alat ini mengirim tanda baca sesuai standar internasional (ITU-R M.1677-1), karena peraturan radiosport saat ini mendefinisikan kode Morse dengan standar itu. Jadi `.-.-.-` juga adalah titik dalam bahasa Rusia.",
                },
                { h: "Bahasa Rusia bercampur huruf Latin" },
                {
                    p: "Tidak satu pun dokumen yang kami baca memiliki sinyal untuk beralih antara huruf Rusia dan huruf Latin di dalam satu pesan. Alat ini melakukan hal yang sama seperti untuk bahasa Korea: menaruh `-.-.-` di tempat teks beralih antara huruf Sirilik dan Latin, dan saat membaca kode Morse, berganti tabel pada sinyal itu. Sinyal ini adalah sinyal mulai dalam standar internasional dan bukan huruf di tabel mana pun. Ini adalah cara alat ini sendiri. Angka dan tanda baca tidak perlu berganti tabel.",
                },
                {
                    p: "Tombol “Ke Latin” dan “Ke Sirilik”, yang ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”, memasukkan sinyal ini. Tombol huruf Rusia disusun seperti pada papan ketik Rusia (ЙЦУКЕН).",
                },
                { h: "Durasi" },
                {
                    p: "Aturan 18.1.2.4 dalam peraturan radiosport menetapkan panjang yang sama dengan standar internasional: titik dan garis 1 banding 3; jeda di dalam satu sinyal satu titik, antarsinyal tiga, antarkata tujuh.",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Kementerian Penerbangan Sipil Uni Soviet, 1974 — pindaian di Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Lampiran 4, “Сигналы международного кода Морзе” (hlm. 94) — 31 huruf Rusia, dan tanda baca yang “hanya dipakai di Uni Soviet”",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Himpunan Lengkap Undang-Undang Kekaisaran Rusia, seri ke-2, jilid 31, bagian 1)",
                            by: "Kekaisaran Rusia, 1856 — perpustakaan elektronik Perpustakaan Sejarah Umum Negara Rusia",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "No. 30631 tanggal 21 Juni 1856, “О введении в Русской телеграфной азбуке единообразных знаков с иностранною” (hlm. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (jilid yang sama, bagian 2)",
                            by: "Kekaisaran Rusia, 1856 — perpustakaan elektronik Perpustakaan Sejarah Umum Negara Rusia",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "Tabel untuk No. 30631, “Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук” (hlm. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Peraturan cabang olahraga radiosport)",
                            by: "Perintah Kementerian Olahraga Rusia No. 230 tanggal 28 Maret 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definisi kode Morse; 18.1.2.4, durasi; 18.2.4.29, radiogram dalam huruf Sirilik",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departemen Perang AS, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Lampiran VII, 2 “Russian Morse characters” (hlm. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (edisi ke-3)",
                            by: "S. N. Arkhipov — Penerbit Militer Kementerian Angkatan Bersenjata Uni Soviet, 1949 — pindaian di Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Lampiran II, “Азбука Морзе” (hlm. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Bahasa Arab",
            summary: "Manual Departemen Perang AS TM 11-459 (1943)",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Kami tidak menemukan tabel kode Morse Arab dalam undang-undang, peraturan, atau standar negara-negara Arab, maupun dalam dokumen Uni Telekomunikasi Internasional (ITU). ITU-R M.1677-1 hanya memuat huruf Latin, juga dalam edisi bahasa Arabnya. Jadi sinyal huruf Arab mengikuti Lampiran VII, 3 “Arabic Morse characters”, dari manual TM 11-459, “Instructions for Learning International Morse Characters”, yang diterbitkan Departemen Perang AS pada 1943.",
                },
                {
                    p: "Tabel itu adalah gambar yang sama, sampai ke bentuk huruf yang digambar tangan, dengan tabel dalam artikel W. H. Worrell “The Arabic Telegraphic Alphabet” di QST, jurnal American Radio Relay League (ARRL), edisi Januari 1943 — dua cetakan dari satu tabel, bukan dua tabel yang saling menguatkan. Artikel itu menyebutkan bahwa tabel tersebut berasal dari operator telegraf di sebuah kantor telegraf di Mesir Hulu pada musim semi 1936. Tabel ini bukan tabel yang dicocokkan dengan dokumen negara Arab.",
                },
                {
                    p: "Di luar tabel itu, artikel ahli bahasa A. N. Tucker dalam jurnal Bantu Studies, Maret 1936, memuat sinyal delapan huruf — ا ء ي خ ط ث ص ض — sebagai contoh “sistem pengiriman bahasa Arab di Mesir dan Sudan”. Kedelapannya sama dengan tabel ini. Ini adalah artikel dalam jurnal ilmiah, bukan peraturan atau manual.",
                },
                { chart: "letters" },
                {
                    p: "Tabel itu memberi sinyal untuk 28 huruf Arab dan hamzah ء. Semua kecuali ز `---.`, ش `----`, dan ع `.-.-` berbagi sinyal dengan huruf internasional. `.-` adalah A dalam kode internasional dan ا dalam bahasa Arab. Jadi, saat kode Morse diubah kembali menjadi teks, pilih bahasa untuk membacanya di “Bahasa kode Morse”.",
                },
                { p: "Tabel itu mencetak huruf untuk y, ī sebagai ى. Alat ini menuliskannya ي." },
                {
                    p: "Pada sel `...-`, kedua cetakan menggambar hurufnya sebagai ص, tanpa titik, dengan ḍ dalam huruf Latin di sampingnya. QST mengoreksi hal ini pada Maret 1943: huruf itu seharusnya bertitik di atasnya, dan titik itu hilang di suatu tahap menuju percetakan. Manual itu mencetak titik tersebut di atas huruf d di sampingnya, bukan di atas huruf Arabnya. Jadi alat ini menuliskan sel ini sebagai ض — seperti artikel Tucker untuk `...-`.",
                },
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Tabel tidak memuat ة, huruf yang membawa hamzah (أ إ آ ؤ ئ), dan ى di akhir kata. Alat ini mengirim masing-masing sebagai huruf tempatnya ditulis: ة sebagai ه, أ إ آ sebagai ا, ؤ sebagai و, ئ dan ى sebagai ي. Saat dibaca kembali, huruf itulah yang ditulis. Ini adalah keputusan alat ini sendiri.",
                },
                { chart: "sentAs" },
                {
                    p: "Tanda vokal pendek (ـَ ـُ ـِ dan sejenisnya) dan tanda pemanjang ـ tidak dikirim. Artikel QST menyebutkan bahwa vokal pendek, walaupun diperlukan untuk makna, ditinggalkan karena pembaca bahasa itu dapat melengkapinya dari konteks.",
                },
                { h: "Angka dan tanda baca" },
                {
                    p: "Kedua dokumen itu tidak membahas angka atau tanda baca. Alat ini mengirimnya sesuai standar internasional (ITU-R M.1677-1). Angka Arab-Indik (٠ … ٩) dikirim dengan sinyal 0 … 9 dan dibaca kembali sebagai 0 … 9. Koma Arab ، dan tanda tanya ؟ dikirim sebagai koma dan tanda tanya internasional, dan dibaca kembali sebagai , dan ?. ؛, yang tidak ada dalam kode internasional, tampil sebagai `#`. Ini adalah keputusan alat ini sendiri.",
                },
                { chart: "figures" },
                { h: "Bahasa Arab bercampur huruf Latin" },
                {
                    p: "Kedua dokumen itu tidak memiliki sinyal untuk beralih antara huruf Arab dan huruf Latin di dalam satu pesan. Artikel QST menyebutkan bahwa telegram berbahasa Arab dikirim dengan kode Arab dan telegram berbahasa Eropa dengan kode internasional: satu kode untuk setiap telegram.",
                },
                {
                    p: "Alat ini melakukan hal yang sama seperti untuk bahasa Korea dan Rusia: menaruh `-.-.-` di tempat teks beralih antara huruf Arab dan Latin, dan saat membaca kode Morse, berganti tabel pada sinyal itu. Sinyal ini adalah sinyal mulai dalam standar internasional dan bukan huruf di tabel mana pun. Ini adalah cara alat ini sendiri. Angka dan tanda baca tidak perlu berganti tabel.",
                },
                {
                    p: "Tombol “Ke Latin” dan “Ke Arab”, yang ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”, memasukkan sinyal ini. Tombol huruf Arab disusun seperti pada papan ketik Arab.",
                },
                { h: "Durasi" },
                {
                    p: "Kedua dokumen itu tidak menetapkan panjang tersendiri untuk bahasa Arab. Alat ini memakai panjang standar internasional.",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departemen Perang AS, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Lampiran VII, 3 “Arabic Morse characters” (hlm. 72)",
                        },
                        {
                            title: "QST, Januari 1943",
                            by: "American Radio Relay League (ARRL) — pindaian di Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, “The Arabic Telegraphic Alphabet” (hlm. 34), dan catatan tentang penulis di hlm. 16 — asal tabel, vokal pendek, telegram berbahasa Arab dan berbahasa Eropa",
                        },
                        {
                            title: "QST, Maret 1943",
                            by: "American Radio Relay League (ARRL) — pindaian di Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "“Feed Back” (hlm. 90) — titik yang hilang di atas huruf untuk ḍ pada tabel edisi Januari",
                        },
                        {
                            title: "Bantu Studies, vol. 10, no. 1 (Maret 1936)",
                            by: "A. N. Tucker, “African Alphabets and the Telegraph Problem” — artikel dalam jurnal ilmiah, pindaian di Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "hlm. 67–68 — delapan huruf sistem pengiriman bahasa Arab di Mesir dan Sudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uni Telekomunikasi Internasional (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Hanya huruf Latin, angka, dan tanda baca, termasuk dalam edisi bahasa Arabnya",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Bahasa Thai",
            summary: "Angkatan Laut Kerajaan Thailand, buku pedoman prosedur komunikasi angkatan laut (2012)",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Kami tidak menemukan tabel kode Morse Thai dalam peraturan perundang-undangan Thailand maupun dalam dokumen regulator telekomunikasinya (NBTC). Jadi sinyal huruf Thai mengikuti 203.2, “สัญญาณมอร์สไทย” (kode Morse Thai), dari buku pedoman “หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี” (prosedur komunikasi angkatan laut), yang diterbitkan Departemen Komunikasi dan Teknologi Informasi Angkatan Laut Kerajaan Thailand pada 2012. Departemen itu menulis bahwa kode Morse Thai dipakai secara resmi sejak 1 November 1912. Kami tidak menemukan tabel yang pertama kali diterbitkan saat itu.",
                },
                {
                    p: "Tabel yang sama dicetak dalam buku pelajaran Direktorat Komunikasi dan Elektronika Angkatan Udara Kerajaan Thailand, “ตำราวิชาปฏิบัติการสื่อสาร” (praktik komunikasi, 2024), dan dalam jilid 7 “สารานุกรมไทยสำหรับเยาวชนฯ”, Ensiklopedia Thai untuk Remaja yang disusun atas titah raja. Ketiganya sepakat pada setiap konsonan dan vokal. Ketiganya berbeda pada beberapa sel tanda nada dan tanda lain. Alat ini mengikuti buku pedoman Angkatan Laut, dan pada sel yang di kedua dokumen lainnya sama-sama dicetak berbeda, alat ini mengikuti kedua dokumen itu. Setiap sel seperti itu dicatat di bawah.",
                },
                { chart: "consonants" },
                {
                    p: "Tabel itu menaruh konsonan yang sebunyi, seperti ค dan ฆ, dalam satu sel dengan satu sinyal: ค ฆ adalah `-.-`, ส ศ ษ adalah `...`. Saat dibaca kembali, huruf pertama sel itulah yang ditulis: ฆ kembali sebagai ค, ศ dan ษ sebagai ส. Menulis huruf pertama adalah keputusan alat ini sendiri.",
                },
                {
                    p: "Banyak sinyal Thai juga merupakan sinyal huruf internasional. `--.` adalah G dalam kode internasional dan ก dalam bahasa Thai. Jadi, saat kode Morse diubah kembali menjadi teks, pilih bahasa untuk membacanya di “Bahasa kode Morse”.",
                },
                { h: "Vokal, tanda nada, dan tanda lain" },
                {
                    p: "Tabel itu juga memberi sinyal untuk setiap tanda vokal, tanda nada, dan tanda lainnya. Tabel tidak menyebutkan urutan pengiriman tanda-tanda dalam satu suku kata. Alat ini mengirimnya menurut urutan penulisan: ที่ sebagai ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ dan ไ berbagi satu sel dan `.-..-`. Saat dibaca kembali, yang ditulis adalah ใ." },
                { chart: "tones" },
                {
                    p: "Tabel itu memberi ั้ (ไม้ทั้ง, dua tanda pada ทั้ง) sinyal tersendiri, `.---.`, jadi alat ini mengirim ั yang diikuti ้ sebagai satu sinyal itu. Buku pelajaran Angkatan Udara mencetak sel ini sebagai `.----`, yang merupakan angka 1 dalam buku itu sendiri. Tabel ensiklopedia sesuai dengan buku pedoman Angkatan Laut.",
                },
                {
                    p: "Buku pedoman Angkatan Laut memberi ็ (ไม้ไต่คู้) sinyal แ, `.-.-`. Buku pelajaran Angkatan Udara memberinya `---..`, dan catatan di bawah tabel ensiklopedia menyebutkan bahwa ไม้ตรี memakai angka 7 dan ไม้ไต่คู้ memakai angka 8; `---..` adalah sinyal angka 8. Buku pedoman itu juga salah mencetak F sebagai `-.` dan U sebagai `--.-` dalam tabel internasional di bagian yang sama. Jadi alat ini menganggap sel ini juga salah cetak dan mengirim ็ sebagai `---..`.",
                },
                {
                    p: "๊ memiliki `--...`, sinyal angka 7, dan ็ memiliki `---..`, sinyal angka 8. ๊ hanya muncul tepat setelah konsonan atau tanda vokal di atas atau di bawahnya, dan ็ hanya tepat setelah konsonan. Alat ini membaca `--...` di posisi itu sebagai ๊ dan `---..` di posisi itu sebagai ็, dan di posisi lain membacanya sebagai 7 dan 8. Angka 7 atau 8 di posisi seperti itu dikirim setelah beralih ke huruf Latin. Membedakannya dengan cara ini adalah keputusan alat ini sendiri.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ juga punya sinyal tersendiri dan dikirim sebagai satu sinyal. Buku pedoman Angkatan Laut memberi ๆ `-.---` dan ฯลฯ `---.-`; buku pelajaran Angkatan Udara sebaliknya. Tabel ensiklopedia memberi ๆ `---.-`, seperti buku pelajaran Angkatan Udara, jadi alat ini mengirim ๆ sebagai `---.-` dan ฯลฯ sebagai `-.---`. Tanda petik adalah tanda dalam tabel, dengan sinyal yang sama seperti tanda petik internasional.",
                },
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Tabel tidak memuat ฃ dan ฅ, yang sudah tidak ditulis lagi, serta ๅ pada ฤๅ. Alat ini mengirimnya sebagai huruf yang sebunyi: ฃ sebagai ข, ฅ sebagai ค, ๅ sebagai า. Ini adalah keputusan alat ini sendiri.",
                },
                { chart: "sentAs" },
                {
                    p: "Tabel itu menaruh ฤ, ฤา, ฦ, dan ฦา dalam satu sel dengan satu sinyal, `.-.--`. Jika dikirim sebagai satu sinyal itu, ฤา akan terbaca kembali sebagai ฤ, jadi alat ini mengirim ฤา sebagai ฤ dan า. ฦ kembali sebagai ฤ. Tanda untuk menulis bahasa Pali dan Sanskerta, seperti ฺ dan ํ, serta ฿ tidak ada di tabel dan tampil sebagai `#`.",
                },
                { h: "Angka dan tanda baca" },
                {
                    p: "Buku pedoman itu menyebutkan bahwa angka mengikuti angka internasional (2.5). Angka Thai (๐ … ๙) dikirim dengan sinyal 0 … 9 dan dibaca kembali sebagai 0 … 9. Ini adalah keputusan alat ini sendiri.",
                },
                { chart: "figures" },
                {
                    p: "Tanda baca lainnya mengikuti standar internasional (ITU-R M.1677-1). / ( = +, yang sinyalnya adalah sinyal huruf atau tanda Thai, dikirim setelah beralih ke huruf Latin.",
                },
                { h: "Bahasa Thai bercampur huruf Latin" },
                {
                    p: "Bagian 2.7 buku pedoman itu, “mengirim pesan berbahasa campuran”, menetapkan bahwa “EG EG” dikirim sebelum teks berhuruf Latin dan “ท ท” sebelum teks berhuruf Thai, dan “ท ท” tidak dikirim sebelum huruf pertama pesan yang diawali bahasa Thai. Alat ini memakai sinyal-sinyal tersebut: menaruhnya di tempat teks beralih antara huruf Thai dan Latin, dan saat membaca kode Morse, berganti tabel pada sinyal itu. “EG EG” dibaca sebagai sinyal hanya selama huruf Thai dibaca, dan “ท ท” hanya selama kode internasional dibaca; di sisi lain keduanya adalah huruf. Angka, dan tanda baca yang sinyalnya tidak dimiliki huruf Thai mana pun, tidak perlu berganti tabel.",
                },
                {
                    p: "Buku pedoman itu membatasi cara ini pada teks pesan, dan pada komunikasi Angkatan Laut Kerajaan Thailand sendiri. Memakainya untuk teks apa pun adalah keputusan alat ini sendiri. Buku pedoman itu tidak menetapkan jeda antara dua kelompok “EG EG” atau “ท ท”; alat ini mengirimnya dengan jeda huruf: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Tombol “Ke Latin” dan “Ke Thai”, yang ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”, memasukkan sinyal-sinyal ini. Tombol Thai memuat konsonan menurut urutan ก … ฮ, dengan tanda vokal, tanda nada, dan tanda lain di bawahnya: papan ketik Thai menyebar konsonan di dua lapisan.",
                },
                { h: "Durasi dan spasi" },
                {
                    p: "Buku pedoman itu menyebutkan bahwa panjang dan jeda kode Morse Thai tidak ditetapkannya (2.8.1). Alat ini memakai panjang standar internasional.",
                },
                {
                    p: "Bila kata atau kalimat harus dipisahkan, buku pedoman itu menetapkan pengiriman tanda spasi `.--.--` (2.8.2). Alat ini mengirim spasi di antara kata Thai sebagai tanda ini, dan saat membaca kode Morse, membaca tanda ini maupun jeda kata sebagai spasi. Tombol ␣, yang ada di antara tombol saat “Isi tombol” diatur ke “Per karakter” atau “Keduanya”, memasukkan tanda ini.",
                },
                {
                    p: "Buku pelajaran Angkatan Udara mencetak tanda spasi sebagai `.-..--`, berbeda satu unsur dari milik Angkatan Laut. Kami tidak menemukan dokumen ketiga untuk memastikan mana yang benar. Alat ini mengirim milik Angkatan Laut, dan saat membaca kode Morse, membaca keduanya sebagai spasi.",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Angkatan Laut Kerajaan Thailand, Departemen Komunikasi dan Teknologi Informasi Angkatan Laut, 2012 — situs Komando Pelatihan Armada Angkatan Laut",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (hlm. 39–42): tabel, angka, pesan campuran, durasi, tanda spasi",
                        },
                        {
                            title: "ยุคแรก (Era pertama)",
                            by: "Angkatan Laut Kerajaan Thailand, Departemen Komunikasi dan Teknologi Informasi Angkatan Laut",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Kode Morse Thai dipakai secara resmi sejak 1 November 1912 (B.E. 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Angkatan Udara Kerajaan Thailand, Direktorat Komunikasi dan Elektronika, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "“ประมวลสัญญาณมอร์สไทย” (hlm. 27–29): sinyal ็, ั้, ๆ, ฯลฯ, dan tanda spasi",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Yayasan Ensiklopedia Thai untuk Remaja — ensiklopedia yang disusun atas titah raja, bukan peraturan atau manual",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "“โทรคมนาคม (ภาคแรก)”, hlm. 269: tabel “รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455” dan catatannya — sinyal ั้ dan ๆ, serta ไม้ไต่คู้ sebagai angka 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Uni Telekomunikasi Internasional (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Angka dan tanda baca",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Bahasa Spanyol",
            summary: "Peraturan Telegraf ITU (1958), no. 131",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Spanyol yang tidak ada dalam standar internasional (ITU-R M.1677-1) — Á, Ñ, Ü, dan CH — mengikuti nomor 131 Peraturan Telegraf Uni Telekomunikasi Internasional (ITU) (Jenewa, 1958). É dan huruf lainnya, angka, tanda baca, dan durasi mengikuti standar internasional. Kami tidak menemukan tabel huruf Morse dalam peraturan perundang-undangan Spanyol.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Dari huruf-huruf ini, alat ini memasukkan huruf Spanyol Á, Ñ, Ü, dan CH ke tabel Spanyol. Nomor 131 memberi á dan å satu sinyal; jika dibaca dalam bahasa Spanyol, `.--.-` adalah Á.",
                },
                CH,
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Í, Ó, dan Ú tidak punya sinyal; huruf-huruf ini dikirim sebagai I, O, dan U, tanpa tandanya, dan dibaca kembali sebagai huruf tersebut.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ dan ¡ tidak dikirim: tidak ada tabel yang memuatnya, dan ? atau ! di akhir kalimat sudah menyatakan hal yang sama. Ini adalah keputusan alat ini sendiri. Tanda ! itu sendiri, yang tidak ada dalam standar internasional, tampil sebagai `#` di kotak kode Morse.",
                },
                { h: "Sumber" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Bahasa Prancis",
            summary: "Kementerian Urusan Militer Polandia, instruksi tentang Morse (1928), alfabet Prancis",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Prancis yang tidak ada dalam standar internasional (ITU-R M.1677-1), À dan Ç, mengikuti § 6 “Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a” (Instruksi pelatihan mengirim dan menerima tanda Morse, Łącz. 59), yang diterbitkan Kementerian Urusan Militer Polandia pada 1928. Tabelnya menyandingkan alfabet Polandia, Prancis, Jerman, dan Rusia; kolom “alfabet Prancis” (Alfabet francuski) memuat à dan â `.--.-`, ç `-.-..`, ch `----`, serta é, è, dan ê `..-..`.",
                },
                {
                    p: "Kami tidak menemukan dokumen Negara Prancis yang memberi sinyal untuk À dan Ç, jadi alat ini memakai dokumen pemerintah negara lain. Dua manual dari penerbit militer Prancis Charles-Lavauzelle memberi sinyal yang sama: “Manuel du gradé du génie” (1931) memuat ç `-.-..` dan, dalam satu baris, é è ê `..-..`; “Manuel du personnel des transmissions des corps de troupe” karya Kapten Robert dan Kapten Dain (1935) memuat à `.--.-`, ç `-.-..`, dan é `..-..`. Keduanya tidak diterbitkan oleh Kementerian Perang Prancis. Kami tidak menemukan peraturan sinyal Angkatan Darat Prancis yang dapat dibaca.",
                },
                {
                    p: "Ini adalah sinyal yang dipakai Angkatan Darat Prancis di antara dua perang dunia, bukan tabel yang dicocokkan dengan aturan yang berlaku. Aturan untuk telegram tidak memuatnya: tabel huruf dalam Peraturan Telegraf internasional (1928, 1958) tidak memuat à maupun ç.",
                },
                { chart: "letters" },
                {
                    p: "Instruksi itu menaruh à dan â dalam satu sel, serta é, è, dan ê dalam satu sel. Alat ini mengirim Â dengan sinyal À, serta È dan Ê dengan sinyal É, dan membacanya kembali sebagai huruf pertama sel, À dan É: TRÈS kembali sebagai TRÉS. Membaca kembali sebagai huruf pertama adalah keputusan alat ini sendiri.",
                },
                {
                    p: "Ü `..--` tidak ada di kolom Prancis instruksi itu. Huruf ini termasuk huruf yang menurut nomor 131 Peraturan Telegraf ITU (Jenewa, 1958) boleh dipakai “dalam hubungan antarnegara yang menerimanya”, dan kedua manual Prancis itu memuatnya. Bahasa Prancis menuliskannya, jadi huruf ini ada di tabel. ä dan ö dalam manual-manual itu bukan huruf Prancis, dan tidak dimasukkan.",
                },
                {
                    p: "Sinyal À, `.--.-`, adalah sinyal huruf opsional ITU Á dan Å, dan sinyal Ç, `-.-..`, adalah sinyal Ć Polandia. Jadi, saat kode Morse diubah kembali menjadi teks, pilih bahasa untuk membacanya di “Bahasa kode Morse”. Angka, tanda baca, dan durasi mengikuti standar internasional (ITU-R M.1677-1). Sebagian tanda baca dalam manual-manual itu bukan standar masa kini — titiknya `......` — dan tidak dipakai.",
                },
                CH,
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û, dan Ÿ tidak punya sinyal; huruf-huruf ini dikirim tanpa tandanya, dan Œ sebagai OE, lalu dibaca kembali sebagai huruf tersebut.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Kementerian Urusan Militer Polandia (Ministerstwo Spraw Wojskowych), Warsawa, 1928 — disetujui untuk penggunaan resmi oleh Wakil Menteri Kedua, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 “Znaki Morse'a wg. kolejności alfabetycznej” (hlm. 6–7) — kolom “Alfabet francuski”",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — manual dari penerbit militer Prancis, pindaian di Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "“Suppléments. I. Signaux Morse. 1° Alphabet Morse” (hlm. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert dan Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — manual dari penerbit militer Prancis, pindaian di Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "“1re partie. Étude du Morse. 4° Lettres avec accent ou signe” (hlm. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Bahasa Portugis",
            summary: "Peraturan Telegraf ITU (1958), no. 131",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Portugis yang tidak ada dalam standar internasional (ITU-R M.1677-1), Á, mengikuti nomor 131 Peraturan Telegraf ITU (Jenewa, 1958). Portugal menerbitkan peraturan ini dalam bahasa Portugis melalui Dekret No. 43:367 tahun 1960, dengan tabel yang sama pada nomor 131-nya. É dan huruf lainnya, angka, tanda baca, dan durasi mengikuti standar internasional.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Dari huruf-huruf ini, alat ini memasukkan huruf Portugis Á ke tabel Portugis. Nomor 131 memberi á dan å satu sinyal; jika dibaca dalam bahasa Portugis, `.--.-` adalah Á.",
                },
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ, dan Ú tidak punya sinyal; huruf-huruf ini dikirim tanpa tandanya, dan dibaca kembali sebagai huruf tersebut. Kami tidak menemukan sinyal untuknya dalam peraturan perundang-undangan yang berlaku di Portugal maupun Brasil.",
                },
                { chart: "sentAs" },
                {
                    p: "Peraturan telegraf Brasil tahun 1901 (Dekret No. 4.053, Pasal 138) memberi, di bawah huruf-huruf kode internasional, dua huruf lagi “dalam layanan dalam negeri”: ç `-.-..` dan ão `..-.-`. Peraturan-peraturan sesudahnya tidak memuatnya. Peraturan pos dan telekomunikasi tahun 1951 (Dekret No. 29.151, Pasal 161; dicabut pada 1979) mencantumkan huruf telegram sebagai A sampai Z, dan menghilangkan aksen huruf bila perangkat tidak dapat mereproduksinya. Peraturan telegraf Portugal tahun 1922 (Dekret No. 8.069, Pasal 195) hanya membolehkan sinyal yang disahkan untuk layanan internasional, tanpa penggantian atau perubahan. Jadi alat ini tidak memasukkan sinyal tahun 1901, dan mengirim Ç sebagai C dan Ã sebagai A.",
                },
                PLAIN,
                { h: "Sumber" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Kementerian Komunikasi Portugal, Diário do Governo, 30 November 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "No. 131 (hlm. 2628) — huruf dan sinyal antarnegara yang menerimanya",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Dekret Presiden Brasil — portal peraturan Senat Federal. Tabelnya dibaca pada pindaian “Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901”, bagian II, hlm. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Pasal 138 — sinyal perangkat Morse; “No serviço interior tem mais”, ç dan ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Kementerian Perdagangan dan Komunikasi Portugal, Diário do Govêrno, seri I, No. 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Pasal 195 (hlm. 280) — hanya sinyal yang disahkan untuk layanan internasional, tanpa penggantian atau perubahan",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Bahasa Jerman",
            summary: "Peraturan Telegraf ITU (1958), no. 131",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Jerman yang tidak ada dalam standar internasional (ITU-R M.1677-1) — Ä, Ö, Ü, dan CH — mengikuti nomor 131 Peraturan Telegraf ITU (Jenewa, 1958). Huruf lainnya, angka, tanda baca, dan durasi mengikuti standar internasional. Kami tidak menemukan tabel huruf Morse dalam peraturan perundang-undangan Jerman.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Dari huruf-huruf ini, alat ini memasukkan huruf Jerman Ä, Ö, Ü, dan CH ke tabel Jerman. Æ dan Ø dikirim dengan sinyal Ä dan Ö, yang diberikan nomor 131 kepadanya, dan dibaca kembali sebagai Ä dan Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Tidak satu pun dokumen Morse yang kami baca memiliki sinyal untuk ß. Aturan resmi ejaan bahasa Jerman (“Amtliches Regelwerk der deutschen Rechtschreibung”, 2024), § 25 E2, menyatakan: bila ß tidak tersedia, tulislah ss. Alat ini mengikutinya, mengirim ß sebagai dua s dan membacanya kembali sebagai SS. Bahwa SS boleh ditulis dengan huruf kapital tercantum dalam E3 aturan yang sama.",
                },
                { chart: "sentAs" },
                { h: "Huruf yang tidak ada di tabel" },
                { p: "Huruf bertanda yang tidak ada di tabel Jerman, seperti Á dan Ñ, dikirim tanpa tandanya." },
                PLAIN,
                { h: "Sumber" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Dewan Ortografi Jerman (Rat für deutsche Rechtschreibung) — salinan Kementerian Pendidikan Niedersachsen",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss bila ß tidak tersedia; E3, SS dalam huruf kapital",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Bahasa Polandia",
            summary: "Kementerian Pos dan Telegraf Polandia, perintah tahun 1919",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Polandia Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż, dan Ź mengikuti perintah Kementerian Pos dan Telegraf Polandia tanggal 12 September 1919, “Tambahan alfabet telegraf untuk perangkat Morse” (No. 22515/265/VIII). Karena alfabet Morse dalam peraturan telegraf internasional tidak memuat sembilan huruf Polandia ini, sehingga kata-kata dalam telegram menjadi kacau, perintah itu menetapkan pemakaian sinyalnya dalam telegram dalam negeri. Telegram Polandia ke luar negeri tetap harus dikirim dengan alfabet internasional.",
                },
                { chart: "letters" },
                {
                    p: "Buku pegangan telegrafi karya W. Jasiński, yang diterbitkan Direktorat Pos dan Telegraf di Warsawa sekitar 1929, mengutip perintah itu dan mencetak “alfabet Polandia-Latin tanda telegraf Morse (37)”: huruf-huruf internasional, sembilan huruf ini, serta CH dan Ü, dengan Ą dan Ä, Ę dan É, Ó dan Ö masing-masing ditulis di satu tempat. Tabel Polandia alat ini mengikuti 37 huruf ini: Ä, É, dan Ö dikirim dengan sinyal Ą, Ę, dan Ó, dan dibaca kembali sebagai Ą, Ę, dan Ó.",
                },
                {
                    p: "Sinyal Ą, Ń, dan Ó adalah sinyal huruf opsional ITU Ä, Ñ, dan Ö, dan sinyal Ę adalah sinyal É internasional. Ć, Ł, Ś, Ż, dan Ź punya sinyal yang tidak dimiliki tabel lain. Jadi, saat kode Morse diubah kembali menjadi teks, pilih bahasa untuk membacanya di “Bahasa kode Morse”. Angka, tanda baca, dan durasi mengikuti standar internasional (ITU-R M.1677-1).",
                },
                CH,
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Setiap huruf Polandia punya sinyal. Huruf bertanda dari bahasa lain yang tidak ada di tabel Polandia, seperti Á dan Ñ, dikirim tanpa tandanya.",
                },
                PLAIN,
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Kementerian Pos dan Telegraf Polandia, 12 September 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Butir 4 (hlm. 7) — sinyal sembilan huruf, untuk lalu lintas dalam negeri",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Direktorat Pos dan Telegraf di Warsawa, sekitar 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "hlm. 7, perintah tahun 1919; hlm. 9, “Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Bahasa Belanda",
            summary: "Peraturan Telegraf ITU (1958), no. 131",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Belanda yang tidak ada dalam standar internasional (ITU-R M.1677-1) — Ä, Ö, dan Ü — mengikuti nomor 131 Peraturan Telegraf ITU (Jenewa, 1958). Belanda menerbitkan peraturan ini dalam naskah asli bahasa Prancis dan terjemahan bahasa Belanda di Himpunan Perjanjiannya (Tractatenblad) 1959 No. 190, dengan tabel yang sama pada nomor 131. É dan huruf lainnya, angka, tanda baca, dan durasi mengikuti standar internasional.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Dari huruf-huruf ini, alat ini memasukkan Ä, Ö, dan Ü ke tabel Belanda. Æ dan Ø dikirim dengan sinyal Ä dan Ö, yang diberikan nomor 131 kepadanya, dan dibaca kembali sebagai Ä dan Ö.",
                },
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Ë dan Ï tidak punya sinyal; huruf-huruf ini dikirim sebagai E dan I, tanpa tandanya, dan dibaca kembali sebagai huruf tersebut. Begitu juga huruf beraksen lainnya, seperti È dan Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sumber" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Kerajaan Belanda, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "No. 131 (hlm. 211) — naskah asli bahasa Prancis dan terjemahan bahasa Belanda",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Bahasa Swedia",
            summary: "Peraturan Telegraf ITU (1958), no. 131",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf Swedia Å, Ä, dan Ö mengikuti nomor 131 Peraturan Telegraf ITU (Jenewa, 1958). É dan huruf lainnya, angka, tanda baca, dan durasi mengikuti standar internasional (ITU-R M.1677-1). Kami tidak menemukan tabel huruf Morse dalam peraturan perundang-undangan Swedia.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Dari huruf-huruf ini, alat ini memasukkan Å, Ä, dan Ö ke tabel Swedia. Nomor 131 memberi á dan å satu sinyal; jika dibaca dalam bahasa Swedia, `.--.-` adalah Å. Æ dan Ø dikirim dengan sinyal Ä dan Ö, yang diberikan nomor 131 kepadanya, dan dibaca kembali sebagai Ä dan Ö.",
                },
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Setiap huruf Swedia punya sinyal. Huruf bertanda yang tidak ada di tabel Swedia, seperti Á dan Ü, dikirim tanpa tandanya.",
                },
                PLAIN,
                { h: "Sumber" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Bahasa Turki",
            summary: "Peraturan Telegraf ITU (1958), no. 131; modul Kementerian Pendidikan Nasional Türkiye (2012)",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Sinyal huruf bahasa Turki Ö dan Ü mengikuti nomor 131 Peraturan Telegraf ITU (Jenewa, 1958). Türkiye menerbitkan peraturan ini dalam lembaran negaranya (Resmî Gazete) No. 12163 tanggal 29 November 1965, dalam bahasa Turki berdampingan dengan naskah bahasa Prancis, dengan tabel yang sama pada nomor 131. Huruf lainnya, angka, tanda baca, dan durasi mengikuti standar internasional (ITU-R M.1677-1).",
                },
                {
                    p: "Sinyal Ş, `----`, mengikuti “Mors Kodlu Haberleşme” (Komunikasi dengan kode Morse, 2012), modul untuk sekolah kejuruan dari Kementerian Pendidikan Nasional Türkiye (MEB). Modul itu menyebutkan bahwa negara-negara menambahkan huruf dari alfabet mereka sendiri ke alfabet Morse untuk lalu lintas lokal mereka, dan bahwa di Türkiye ditambahkan huruf seperti Ş, Ö, dan Ü. Tabel pada gambar 1.2-nya memuat Ş `----`, Ö `---.`, dan Ü `..--`. “Haberleşme Teknikleri” (Teknik komunikasi, 2015) dari kementerian yang sama memuat gambar yang sama. Gambar itu tidak menyebutkan asal tabelnya. Kami tidak menemukan sinyal untuk Ş dalam peraturan perundang-undangan Türkiye maupun lembaran negaranya.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Dari huruf-huruf ini, alat ini memasukkan Ö dan Ü ke tabel bahasa Turki. Ø dikirim dengan sinyal Ö, yang diberikan nomor 131 kepadanya, dan dibaca kembali sebagai Ö.",
                },
                {
                    p: "`----` adalah sinyal CH dalam nomor 131, dan tabel dalam lembaran negara Türkiye memuatnya sebagai ch. Bahasa Turki tidak menulis ch. Jika dibaca dalam bahasa Turki, `----` adalah Ş.",
                },
                { h: "Huruf yang tidak ada di tabel" },
                {
                    p: "Ç dan Ğ tidak punya sinyal; huruf-huruf ini dikirim sebagai C dan G, tanpa tandanya, dan dibaca kembali sebagai huruf tersebut. Tabel kementerian itu juga tidak punya baris untuk Ç, Ğ, atau İ. ı tanpa titik dikirim dengan sinyal I, `..`. Dalam bahasa Turki, huruf kapital ı adalah I dan huruf kapital i adalah İ; keduanya dikirim sebagai `..` dan dibaca kembali sebagai I. Ini adalah keputusan alat ini sendiri.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sumber" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Lembaran negara Türkiye — keputusan (Kararname) yang mengesahkan Peraturan Telegraf dan Telepon yang dilampirkan pada Konvensi Telekomunikasi Internasional",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "No. 131 (hlm. 11) — huruf dan sinyal antarnegara yang menerimanya, dalam bahasa Turki berdampingan dengan naskah bahasa Prancis",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Kementerian Pendidikan Nasional Türkiye (Millî Eğitim Bakanlığı), Ankara, 2012 — modul untuk sekolah kejuruan",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "hlm. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; hlm. 6, gambar 1.2 “Mors alfabesi”",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Kementerian Pendidikan Nasional Türkiye (Millî Eğitim Bakanlığı), Ankara, 2015 — modul untuk sekolah kejuruan",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Gambar 2.2 “Mors alfabesi” — tabel yang sama",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Bahasa Vietnam",
            summary: "Ejaan telegraf — Dekret No. 44-CP (1961) Dewan Pemerintah Vietnam, Pasal 30",
            blocks: [
                { h: "Yang diikuti" },
                {
                    p: "Kami tidak menemukan dokumen yang menetapkan tabel Morse untuk bahasa Vietnam. Peraturan telegraf Vietnam mengharuskan telegram yang tidak menuliskan tandanya untuk mengeja huruf bertanda dan tanda nada dengan huruf A sampai Z. Alat ini menyebut cara penulisan itu ejaan telegraf. Alat ini menulis huruf Vietnam dengan ejaan telegraf dan mengirimnya dengan sinyal standar internasional (ITU-R M.1677-1). Huruf, angka, tanda baca, dan durasi mengikuti standar internasional.",
                },
                {
                    p: "Ejaan itu adalah ejaan dalam Pasal 30 peraturan tentang pengoperasian dan penggunaan telegraf dan telepon, yang dikeluarkan melalui Dekret No. 44-CP tanggal 24 April 1961 dari Dewan Pemerintah Vietnam (Hội đồng Chính phủ). Pasal itu mengharuskan telegram berbahasa Vietnam menuliskan tandanya dengan jelas, atau memakai huruf-huruf di bawah ini sebagai pengganti tanda.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Karena đ ditulis D, d tanpa tanda ditulis Z. Ư adalah W dan ơ adalah OW, tetapi keduanya bersama, ươ, adalah WO. Jadi Việt Nam dikirim sebagai VIEETJ NAM, Đức sebagai DWCS, du lịch sebagai ZU LICHJ, dan người sebagai NGWOIF.",
                },
                { h: "Peraturan itu saat ini" },
                {
                    p: "Peraturan ini digantikan oleh peraturan dalam Dekret No. 94-CP (1973). Pasal 32 peraturan baru hanya menyebutkan bahwa telegram berbahasa Vietnam harus diberi tanda atau memakai huruf sebagai pengganti tanda, dan tidak mencantumkan huruf-hurufnya. Alat ini membaca kedua dekret itu sebagaimana ditranskripsikan oleh sebuah basis data hukum swasta; kami tidak menemukan gambar lembaran negaranya. Kami juga tidak menemukan aturan berlaku yang menetapkan ejaan ini: ini adalah cara teks dikirim pada masa telegraf, bukan aturan yang berlaku.",
                },
                { h: "Yang ditetapkan alat ini" },
                {
                    p: "Hal-hal yang tidak disebutkan peraturan itu ditetapkan oleh alat ini.",
                },
                {
                    list: [
                        "Letak huruf tanda nada — peraturan itu hanya menyebutkan bahwa sebuah huruf menggantikan tanda nada, bukan di mana huruf itu diletakkan. Alat ini meletakkannya di akhir kata: huruf-huruf kata tetap dalam urutan penulisannya, dan huruf nada menyusul sesudahnya (Hoàng sebagai HOANGF). Dalam kata yang digabung dengan tanda hubung, huruf itu diletakkan di akhir setiap bagian (Tổng-chủ-giáo sebagai TOONGR-CHUR-GIAOS).",
                        "Teks yang memuat kata bahasa lain — peraturan itu berbicara tentang telegram yang ditulis dalam bahasa Vietnam, dan tidak menyebutkan apa yang dilakukan terhadap kata bahasa lain. Jika sebuah teks sama sekali tidak memuat tanda Vietnam, alat ini menganggap tidak ada yang perlu dieja dan mengirimnya sebagaimana ditulis, d-nya sebagai D (radio sebagai RADIO). Jika teks memuat satu saja, alat ini menganggap teks itu berbahasa Vietnam dan mengirim setiap d sebagai Z, termasuk dalam kata bahasa lain (đài radio sebagai DAIF RAZIO).",
                        "Semua teks yang diubah menjadi kode Morse — peraturan itu mengatur telegram. Memakai ejaannya untuk semua teks yang diubah menjadi kode Morse adalah keputusan alat ini sendiri.",
                    ],
                },
                {
                    p: "Kode Morse dibaca kembali sebagai huruf-huruf ejaan itu: `...- .. . . - .---` adalah VIEETJ. Kami tidak menemukan dokumen yang menetapkan aturan untuk mengubah ejaan itu kembali menjadi huruf bertanda. Apakah OO adalah Ô atau dua huruf O, dan apakah S di akhir kata adalah nada atau huruf, hanya dapat diketahui dengan mengenal katanya, jadi alat ini tidak mengubahnya kembali.",
                },
                {
                    p: "Huruf dieja dengan ejaan telegraf bila “Bahasa kode Morse” adalah bahasa Vietnam. Jika dibaca dalam bahasa lain, huruf Vietnam dikirim tanpa tandanya (Việt sebagai VIET). Dalam bahasa Vietnam, É adalah E dengan nada sắc, jadi dikirim sebagai E dan S di akhir kata, bukan sebagai É `..-..` standar internasional. Huruf dengan tanda yang tidak dipakai dalam bahasa Vietnam (Ñ, Ü) dikirim tanpa tandanya.",
                },
                {
                    p: "Alat ini menganggap serangkaian huruf Latin yang bersambung sebagai satu kata. Jika kata-kata tidak ditulis terpisah dan satu kata memiliki dua tanda nada, kedua hurufnya diletakkan di akhir kata itu, sesuai urutan (Hànội sebagai HANOOIFJ).",
                },
                { h: "Sumber" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Dewan Pemerintah (Hội đồng Chính phủ) Republik Demokratik Vietnam; digantikan pada 1973 — sebagaimana ditranskripsikan oleh basis data hukum swasta caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Pasal 30 peraturan itu — huruf yang dipakai sebagai pengganti tanda",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Dewan Pemerintah (Hội đồng Chính phủ) Republik Demokratik Vietnam — sebagaimana ditranskripsikan oleh basis data hukum swasta caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Pasal 2 — menggantikan peraturan tahun 1961; Pasal 32 peraturan telegraf, “phải đánh dấu hoặc dùng chữ cái thay dấu”",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Huruf",
        figures: "Angka",
        marks: "Tanda baca dan tanda",
        signals: "Sinyal",
        consonants: "Konsonan",
        vowels: "Vokal",
        joined: "Huruf yang dikirim sebagai huruf-huruf pembentuknya",
        kana: "Kana",
        voiced: "Kana yang dikirim dengan ゛ atau ゜",
        sentAs: "Huruf yang tidak ada di tabel, dikirim sebagai huruf lain",
        tones: "Tanda nada",
        signs: "Tanda",
    },
    signals: {
        understood: "Dimengerti",
        error: "Salah",
        invitationToTransmit: "Silakan kirim",
        wait: "Tunggu",
        endOfWork: "Akhir kerja",
        starting: "Sinyal mulai",
    },
    code: "Sinyal",
    sameAs: "Dalam kode internasional",
    madeOf: "Dikirim sebagai",
};
