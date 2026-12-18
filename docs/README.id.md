<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ikon aplikasi"></p>

<h1 align="center">Morse Code Translator untuk web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/id/services/morse-code-translator/">Situs web</a> · <a href="https://hobbyworker.me/id/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Kontak</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <b>Bahasa Indonesia</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Komponen web yang mengubah teks menjadi kode Morse dan kode Morse kembali menjadi teks, membunyikannya, menyimpan
suaranya sebagai file WAV, dan membaca kode Morse dari tombol, dari kunci telegraf yang ditekan dan ditahan, dari file
audio, atau dari mikrofon. Selain kode internasional, alat ini menulis dan membaca kode Morse 16 bahasa lain — bahasa
Korea, Jepang, Tionghoa (dua buku kode), Rusia, Arab, Thai, Vietnam, dan delapan bahasa berhuruf Latin — masing-masing
dari tabel dalam sebuah standar, peraturan, atau buku pedoman, yang disebutkan di dalam alat ini dan
[di bawah](#bahasa-kode-morse-dan-sumbernya). Semuanya berlangsung di browser: apa yang diketik, file audio yang
dipilih, dan apa yang didengar mikrofon tidak pernah dikirim ke mana pun.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator pada tab Translate: “KOREA 한국” di kotak Text dan kode Morse-nya di kotak Morse code, dengan sinyal awal -.-.- sebelum huruf Latin dan sekali lagi sebelum Hangul. Di bawah kotak Text terdapat bahasa kode Morse, 한국어 (bahasa Korea), beserta sumbernya, Lampiran 1 peraturan Korea tentang pengoperasian stasiun radio; di bawah kotak Morse code terdapat Notation, Play, WAV, dan kecepatan pemutaran. Di bawahnya, cara-cara memasukkan kode Morse — Keys, Telegraph key, Audio file, Microphone — dengan tombol-tombol: titik, garis, jeda huruf, jeda suku kata, jeda kata, dan backspace">
  </picture>
</p>

| Diketik       | Bahasa kode Morse      | Kode Morse                                                    | Dibaca kembali |
| ------------- | ---------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | Internasional (Latin)  | `... --- ...`                                                 | SOS            |
| Hello, world! | Internasional (Latin)  | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Korea                  | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Korea                  | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Jepang                 | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Jepang                 | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Rusia                  | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arab                   | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Thai                   | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Tionghoa (Sederhana)   | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Tionghoa (Tradisional) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnam                | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Jerman                 | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Spanyol                | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Polandia               | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Turki                  | `---- . -.- . .-.`                                            | ŞEKER          |

- **Dua arah** — kotak Text dan kotak Morse code; ketik di salah satunya dan yang lain langsung mengikuti. Karakter yang
  tidak memiliki sinyal ditampilkan sebagai `#` di kotak Morse code (`!` di atas), dan sinyal yang bukan karakter apa
  pun ditampilkan sebagai `#` di kotak Text. Teks diubah menjadi kode Morse karakter demi karakter, masing-masing dari
  tabel yang memuatnya, sehingga teks yang mencampur beberapa aksara juga ikut diubah.
- **Suara** — **Play** membunyikan isi kotak Morse code sebagai nada 600 Hz pada kecepatan pemutaran (5 sampai 40 kata
  per menit, 20 pada awalnya). **WAV** (Download WAV) menyimpan suara yang sama sebagai `morse-code.wav`: PCM 16-bit,
  satu kanal, 8.000 Hz, dengan hening 0,2 detik di awal dan di akhir. Alat ini menghitung sendiri sampel-sampelnya,
  sehingga filenya sama di setiap browser.
- **Keys** (tombol) — tombol berbentuk keycap di bawah kedua kotak untuk memasukkan kode Morse. **What the keys hold**:
  **Dot and dash** (beserta jeda-jedanya dan backspace), **Per character** (satu tombol untuk setiap karakter bahasa
  kode Morse, dengan sinyalnya tertera di tombol) atau **Both**. Bahasa Korea menambahkan jeda suku kata. Pada Per
  character, bahasa yang memiliki sinyal peralihan punya tombol untuk sinyal itu: **Hangul/Latin**, **To Latin**,
  **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (kunci telegraf) — satu tombol besar: berbunyi selama Anda menahannya, tekanan pendek adalah titik
  dan tekanan panjang adalah garis. Setelah cara ini dipilih, tombol spasi juga dapat dipakai. Pembacaannya mengikuti
  kecepatan tangan Anda (**Follow the hand**, mulai dari 12 kata per menit) atau kecepatan yang ditetapkan
  (**Set speed**), yang terpisah dari kecepatan pemutaran.
- **Audio file** (file audio) — pilih rekaman kode Morse: alat ini sendiri yang menemukan nadanya (antara 200 dan 3.000
  Hz) dan kecepatannya, dari seluruh rekaman, lalu memberi tahu apa yang dibacanya (“Read at 600 Hz, 20 words a
  minute.”). Alat ini membaca suara apa pun yang dapat dibuka browser; Chrome berhasil membuka WAV, MP3, M4A (AAC), Ogg
  (Opus), dan FLAC. File yang disimpan alat ini dibaca kembali persis seperti semula, pada 5 sampai 40 kata per menit.
- **Microphone** (mikrofon) — apa yang didengar mikrofon masuk ke kotak Morse code saat itu juga. Mikrofon membaca pada
  kecepatan yang ditemukannya (**Follow the sender**) atau pada **Set speed** (20 kata per menit pada awalnya): karena
  didengar sambil berlangsung, mikrofon tidak dapat menunggu seluruh pesan untuk menemukan kecepatannya seperti pada
  file, dan di bawah 10 kata per menit, mengikuti pengirim membuat huruf-huruf pertama salah dibaca. Mendengarkan
  berhenti saat suara diputar, dan pemutaran berhenti saat mulai mendengarkan.
- **Morse code language** (bahasa kode Morse) — di bawah kotak Text: tabel yang dipakai untuk membaca kembali kode
  Morse, karena sebuah sinyal tidak mengatakan apa pun tentang aksara yang dipakai untuk mengirimnya — `.-` adalah A
  dalam kode internasional, ㅗ dalam bahasa Korea, イ dalam bahasa Jepang, А dalam bahasa Rusia, ا dalam bahasa Arab, dan
  า dalam bahasa Thai. Awalnya ini adalah bahasa halaman jika ada tabel untuknya, jika tidak, kode internasional; saat
  Anda menulis teks yang tidak dapat dibaca kembali oleh bahasa yang dipilih, bahasanya berganti ke bahasa yang dapat
  membacanya. Baris di bawahnya menyebut sumber tabel dan membuka halaman panduan untuk bahasa itu.
- **Tata letak dan notasi** (**Layout**, **Notation**) — kedua kotak berdampingan atau bertumpuk, mana pun yang lebih
  dulu; titik dan garis ditulis `.` `-` atau `·` `−`. Kedua kotak sama tingginya, dan bagian akhirnya tetap terlihat
  saat kode Morse masuk.
- **Guide** (panduan) — tab kedua: satu halaman untuk setiap bahasa, berisi apa yang diikuti tabelnya, tabel yang
  digambar dari tabel yang sama persis dengan yang dipakai alat ini, apa yang diputuskan alat ini di tempat yang tidak
  diatur dokumen mana pun, dan sumber-sumbernya.

<p align="center"><img src="../.github/keys.png" width="720" alt="Tab Translate dengan “NHKテレビ” di kotak Text, bahasa kode Morse 日本語 (bahasa Jepang), dan What the keys hold disetel ke Per character: tombol untuk angka, kana menurut urutan tabel gojūon, tanda bersuara dan setengah bersuara, serta tanda baca, masing-masing dengan sinyalnya di bawahnya, lalu To Latin, Word space, dan backspace"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Guide yang terbuka pada bahasa Jepang: daftar bahasa di kiri, masing-masing dengan sumbernya di bawahnya; di kanan, apa yang diikuti tabelnya — Tabel Lampiran 1 Peraturan Operasi Stasiun Radio Jepang — dan bagan kana, masing-masing dengan sinyalnya dan huruf internasional yang memiliki sinyal yang sama"></p>

Antarmuka alat ini dan panduannya tersedia dalam 22 bahasa, dan mengikuti bahasa halaman tempatnya berada; bahasa lain
mendapat bahasa Inggris. Warnanya mengikuti setelan terang atau gelap perangkat, atau setelan halaman jika halaman
meneruskannya.

Kode sumber di repositori ini berlisensi MIT. Nomor-nomor dari dua buku kode Tionghoa di `src/data/codebook-tables.ts`
adalah data yang diambil dari Unicode Han Database (Unicode License v3) dan tabel pemetaan CNS 11643 (Open Government
Data License, version 1.0) — lihat [`licenses/data.txt`](../licenses/data.txt). Ikon di bagian atas hanya ditampilkan
sebagai gambaran: ikon itu tidak dicakup lisensi MIT, melainkan berlisensi CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), dan tidak disertakan dalam hasil build dari repositori
ini.

## Bahasa kode Morse dan sumbernya

Setiap tabel yang dipakai alat ini diambil dari sebuah dokumen — standar, undang-undang atau peraturan, atau buku
pedoman — yang dibaca dari naskah aslinya; tidak ada sinyal yang ditulis dari ingatan. Di tempat dokumen tidak
mengatakan bagaimana melakukan sesuatu (cara mengirim huruf yang tidak ada dalam tabel, cara beralih antara dua tabel
dalam satu teks), alat ini memutuskan sendiri, dan panduannya menyebutkan hal itu. Panduan di dalam alat ini memiliki
satu halaman untuk setiap bahasa dengan sumber yang sama dan tabel lengkapnya.

| Bahasa kode Morse                          | Tabel                                                                                             | Beralih ke huruf Latin dan kembali |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Internasional (Latin)                      | Rekomendasi ITU-R M.1677-1 (2009)                                                                 | —                                  |
| Korea                                      | 「무선국의 운용 등에 관한 규정」 (Republik Korea), Lampiran 1                                     | `-.-.-` dua arah                   |
| Jepang                                     | 「無線局運用規則」 (Jepang), Tabel Lampiran 1, 和文                                               | ラタ `...-.` dan ホレ `-..---`     |
| Tionghoa (Sederhana)                       | Nomor empat angka dalam 「标准电码本（修订本）」 (1983)                                           | — (angkanya internasional)         |
| Tionghoa (Tradisional)                     | Nomor empat angka dalam 「電碼新編」 (1976)                                                       | — (angkanya internasional)         |
| Rusia                                      | Kementerian Penerbangan Sipil Uni Soviet, pedoman telekomunikasi penerbangan internasional (1974) | `-.-.-` dua arah                   |
| Arab                                       | Departemen Perang AS, TM 11-459 (1943), Lampiran VII                                              | `-.-.-` dua arah                   |
| Thai                                       | Angkatan Laut Kerajaan Thailand, buku pegangan prosedur komunikasi angkatan laut (2012), 203.2    | EG EG dan ท ท                      |
| Vietnam                                    | Ejaan telegraf Dekret No. 44-CP (1961), pasal 30, dikirim dalam kode internasional                | —                                  |
| Spanyol, Portugis, Jerman, Belanda, Swedia | Peraturan Telegraf ITU (Jenewa, 1958), no. 131                                                    | —                                  |
| Turki                                      | Peraturan Telegraf ITU (1958), no. 131, dan modul Kementerian Pendidikan Nasional (2012)          | —                                  |
| Polandia                                   | Kementerian Pos dan Telegraf Polandia, perintah tanggal 12 September 1919                         | —                                  |
| Prancis                                    | Kementerian Urusan Militer Polandia, instruksi pengiriman dan penerimaan Morse (1928), § 6        | —                                  |

### Durasi, kecepatan, dan penulisan

- **Durasi** — panjang-panjang menurut Rekomendasi ITU-R M.1677-1, bagian 2: satu garis sama dengan tiga titik; jeda di
  antara bagian-bagian satu huruf adalah satu titik, antarhuruf tiga, antarkata tujuh. Suara diputar dengan
  panjang-panjang ini, dan file audio, mikrofon, serta kunci telegraf dibaca dengan perbandingan yang sama.
- **Kecepatan** — Rekomendasi itu tidak menetapkannya. “Kata per menit” menghitung berapa kali dalam semenit kata PARIS
  akan dikirim: PARIS panjangnya 50 titik termasuk jeda sesudahnya, jadi pada 20 kata per menit satu titik berlangsung
  60 milidetik.
- **Penulisan** — Rekomendasi itu tidak mengatur cara menuliskan Morse. Alat ini menulis titik sebagai `.` dan garis
  sebagai `-` (atau `·` `−`), satu spasi antarhuruf dan `/` antarkata. Di kotak Morse code, alat ini juga menerima titik
  yang ditulis `·` atau `•`, garis yang ditulis `−`, `–`, atau `_`, dan kata yang dipisahkan dengan `|` atau dengan tiga
  spasi atau lebih.

### Internasional (Latin)

- **Tabel** — huruf, angka, tanda baca, dan sinyal dari Rekomendasi ITU-R M.1677-1, bagian 1.1, dan tidak ada yang tidak
  tercantum di dalamnya. Tanda kali × dikirim sebagai X (3.2), dan “undangan untuk mengirim” adalah sinyal K; keduanya
  dibaca kembali sebagai hurufnya.
- **Diputuskan oleh alat ini** — karakter yang tidak ada dalam Rekomendasi (`!` `&` `$` `;` `%` dan lainnya) menjadi
  `#`. Huruf Latin dengan tanda yang tidak ada di sana (à, ç, ñ, ö, dan lainnya) dikirim tanpa tandanya — ß sebagai ss
  (§ 25 E2 aturan resmi ejaan bahasa Jerman), đ sebagai d, œ sebagai o dan e. Huruf yang merupakan huruf tersendiri,
  bukan huruf yang diberi tanda, seperti Ł, mengubah bahasa kode Morse ke bahasa yang memilikinya.
- **Sumber** —
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), Uni
  Telekomunikasi Internasional (ITU), Oktober 2009: 1.1 huruf, angka, tanda baca, dan sinyal; 2 durasi; 3.2 tanda kali.

### Bahasa Korea

- **Tabel** — Lampiran 1 dari 「무선국의 운용 등에 관한 규정」 (Peraturan tentang Pengoperasian Stasiun Radio, pengumuman Kantor Pusat
  Pengelolaan Radio Korea), “1. Kode Morse untuk radiotelegrafi — A. Bahasa Korea”: 14 konsonan dan 12 vokal.
  Masing-masing adalah sinyal sebuah huruf Latin dalam kode internasional (`.-` di sana adalah A dan di sini ㅗ). Angka
  dan tanda baca adalah yang internasional.
- **Diputuskan oleh alat ini**
  - Bagan itu tidak memiliki sinyal untuk konsonan ganda ㄲ ㄸ ㅃ ㅆ ㅉ atau vokal ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; Ejaan Bahasa Korea,
    pasal 4, catatan 1, mencantumkannya sebagai huruf yang “ditulis dengan menggabungkan dua huruf atau lebih”.
    Masing-masing dikirim sebagai huruf-huruf pembentuknya, menurut urutan penulisan (ㅙ sebagai ㅗ ㅐ), demikian pula
    gugus konsonan akhir (ㄳ ㄺ …).
  - Peraturan itu tidak menetapkan jeda antarsuku kata. Edisi bahasa Korea dari “Etika dan Prosedur Operasi bagi Amatir
    Radio” terbitan IARU mencatat lima titik di antara karakter Hangul; alat ini memberi tiga titik antarhuruf, lima
    antarsuku kata, dan tujuh antarkata, serta menulis suku kata dengan dua spasi di antaranya. Morse tanpa jeda suku
    kata dirangkai menjadi suku kata seperti yang dilakukan papan ketik Korea, sehingga konsonan ganda dapat muncul
    dengan cara lain (`-.- . .-- .-- .` adalah 아빠 atau 압바).
  - Di tempat teks beralih antara Hangul dan huruf Latin, sinyal awal `-.-.-` dikirim — sinyal awal kode internasional
    dan “sinyal untuk memulai komunikasi” (통신개시의 신호) dalam peraturan itu, bukan karakter di kedua tabel — dan pembacaan
    beralih tabel di situ. Ini cara alat ini sendiri, bukan sinyal yang ditetapkan peraturan itu untuk keperluan ini.
- **Sumber**
  - [무선국의 운용 등에 관한 규정 (Peraturan tentang Pengoperasian Stasiun Radio)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정), Kantor
    Pusat Pengelolaan Radio, Republik Korea — Pusat Informasi Hukum Korea: Lampiran 1, “1. Kode Morse untuk
    radiotelegrafi”, A. Bahasa Korea; “sinyal untuk memulai komunikasi” di antara tanda-tandanya.
  - [한글 맞춤법 (Ejaan Bahasa Korea)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    pengumuman Kementerian Kebudayaan, Olahraga, dan Pariwisata 2017-12 — Institut Nasional Bahasa Korea: pasal 4,
    catatan 1.
  - [아마추어무선 운용윤리와 운용절차 (Etika dan Prosedur Operasi bagi Amatir Radio, edisi bahasa Korea)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    International Amateur Radio Union (IARU): halaman 25, catatan penerjemah tentang jeda di antara karakter Hangul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: sinyal awal; angka
    dan tanda baca.

### Bahasa Jepang

- **Tabel** — Tabel Lampiran 1 dari 「無線局運用規則」 (Peraturan Operasi Stasiun Radio), “1 和文”, beserta catatannya. Angka dan
  tanda baca yang tidak ada dalam tabel itu adalah yang internasional.
- **Diputuskan oleh alat ini**
  - Kana bersuara dan setengah bersuara dikirim sebagai kana dasarnya dan ゛ atau ゜, lalu digabungkan kembali saat dibaca
    kembali (ガ adalah カ dan ゛). Hiragana dikirim sebagai katakana, kana kecil sebagai kana besar, lebar-setengah sebagai
    lebar-penuh: がっこう dibaca kembali sebagai ガツコウ. Angka kanji 一 sampai 〇 dikirim sebagai 1 sampai 0 dan dibaca kembali
    sebagai 1 sampai 0. Kanji, 。, dan 「 tidak ada dalam tabel dan menjadi `#`.
  - Teks yang beralih dari kana ke huruf Latin mengirim ラタ `...-.`, dan yang beralih kembali mengirim ホレ `-..---` —
    singkatan yang hanya untuk penggunaan dalam negeri di Tabel Lampiran 2 Peraturan yang sama. Memakainya di dalam teks
    untuk beralih tabel adalah cara alat ini sendiri, dan alat ini tidak menambahkan ラタ di akhir pesan. 「和欧文切替符号」 ツツ
    dalam Peraturan sebagaimana pertama kali diundangkan (1950) tidak lagi ada di dalamnya dan tidak dipakai.
  - Tombol kana disusun menurut urutan tabel gojūon, meskipun Peraturan mencantumkannya dalam urutan iroha.
- **Sumber**
  - [無線局運用規則 (Peraturan Operasi Stasiun Radio)](https://laws.e-gov.go.jp/law/325M50080000017), Peraturan Komisi Pengatur
    Radio No. 17 tahun 1950 — e-Gov Law Search: pasal 12; Tabel Lampiran 1, “1 和文” dan catatannya; Tabel Lampiran 2, “2
    (2) singkatan hanya untuk penggunaan dalam negeri”, ホレ dan ラタ; pasal 29, ayat 3.
  - [官報 号外第126号 (Lembaran Resmi, edisi tambahan no. 126, 30 November 1950)](https://dl.ndl.go.jp/pid/2963714/1/33), Biro
    Percetakan, Kementerian Keuangan — National Diet Library Digital Collections: Peraturan sebagaimana diundangkan,
    dengan 「和欧文切替符号」 ツツ di Tabel Lampiran 2 (hlm. 42); tabel 和文 (hlm. 32–33) sama dengan yang sekarang.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Consortium: 30AC KATAKANA LETTER GA, diurai menjadi 30AB (カ) dan 3099 (tanda bersuara).

### Bahasa Tionghoa (Sederhana dan Tradisional)

- **Tabel** — karakter Han dikirim sebagai empat angka nomornya dalam buku kode telegraf, sebagai satu kata tersendiri:
  telegram ke dan dari Tiongkok boleh ditulis dalam kelompok empat angka (Peraturan Telegraf ITU, 1958, no. 142). Ada
  dua buku, sehingga ada dua bahasa: **Tionghoa (Sederhana)** membaca 「标准电码本（修订本）」 (人民邮电出版社, 1983; 7.078 karakter), dan
  **Tionghoa (Tradisional)** 「電碼新編」 (1976; 9.026 karakter). Halaman berbahasa `zh-hans` dimulai dengan buku pertama,
  halaman berbahasa `zh-hant` dengan buku kedua.
- **Asal nomor-nomornya** — properti kMainlandTelegraph dan kTaiwanTelegraph dari Unicode Han Database: properti
  Provisional (sementara), diturunkan dari sebuah tabel konversi tahun 1984, dan dikoreksi berdasarkan kedua buku itu
  pada 2018. 61 sel 電碼新編 dibaca sebagai bentuk yang dimiliki tabel pemetaan CNS 11643 di sel itu saat ini (爲 sebagai 為);
  bentuk yang tercetak dikirim dengan nomor yang sama. Tabelnya dibuat oleh `scripts/make-codebooks.mjs`, tidak ditulis
  tangan.
- **Diputuskan oleh alat ini**
  - Huruf Latin, angka, dan tanda baca adalah yang internasional. 。 dikirim sebagai titik, 、 sebagai koma, 「」『』 sebagai
    tanda kutip. Sinyal tiga huruf dari buku-buku itu, nomor-nomornya untuk karakter selain Han, dan angka singkat ITU
    tidak dipakai.
  - Karakter yang tidak ada dalam buku menjadi `#`; bentuk sederhana dan tradisional tidak saling dipertukarkan —
    menulis teks yang lebih baik dibaca oleh buku yang satunya mengubah bahasa ke buku itu.
  - Saat dibaca kembali, kata yang hanya terdiri atas empat angka adalah karakter buku untuk nomor itu, dan karakter Han
    ditulis rapat. Bilangan empat angka di dalam teks juga dibaca kembali sebagai karakter.
  - Karakter Han juga merupakan huruf bahasa Jepang dan Korea: saat bahasa kode Morse adalah Jepang atau Korea, atau
    teksnya mengandung kana atau Hangul, karakter Han tidak diberi nomor (`#`). Dalam bahasa lain, menulis karakter Han
    mengubah bahasanya menjadi Tionghoa.
  - Kedua buku berada dalam file terpisah berukuran sekitar 60 kB, yang dimuat saat pertama kali bahasa Tionghoa
    dipilih, karakter Han ditulis, atau halaman panduan berbahasa Tionghoa dibuka; sampai saat itu karakter Han
    ditampilkan sebagai `#`.
- **Sumber**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: pasal 19, no. 142, kelompok empat angka dalam telegram yang berasal dari atau
    ditujukan ke Tiongkok; pasal 16, no. 124–126, angka dan sinyal angka singkat.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Consortium, 2026: kMainlandTelegraph dan kTaiwanTelegraph, nomor setiap karakter.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Consortium, 2026: deskripsi kedua properti — Provisional, diturunkan dari sebuah tabel konversi tahun 1984
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    dokumen Unicode Technical Committee L2/18-096, 2018, dan
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    nilai-nilai yang dikoreksi berdasarkan buku-buku itu, dengan gambar halaman-halamannya.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社, 1983 — catatan
    katalog National Diet Library, Jepang.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Kementerian Urusan Digital),
    2026 — data terbuka di bawah Open Government Data License, version 1.0: bentuk-bentuk yang ditulis saat ini di sel
    0000–7902.

### Bahasa Rusia

- **Tabel** — 31 huruf Rusia dari 「Методические указания по вопросам международной авиационной электросвязи」 (1974)
  terbitan Kementerian Penerbangan Sipil Uni Soviet, Lampiran 4. Tidak ditemukan tabel Morse Kiril dalam undang-undang
  Rusia yang berlaku: aturan olahraga radio (2022) dari Kementerian Olahraga mendefinisikan kode Morse sebagai ITU-R
  M.1677-1 dan tidak memberikan tabel untuk aksara Kiril. Angka dan tanda baca adalah yang internasional; tanda baca
  yang oleh pedoman itu ditandai “hanya dipakai di Uni Soviet” (titik `......`, koma `.-.-.-`, dan lainnya) tidak
  dipakai, karena aturan masa kini mendefinisikan Morse sebagai kode internasional.
- **Diputuskan oleh alat ini**
  - Ъ tidak ada dalam pedoman itu: sinyalnya `.--.-.`, sebagaimana dicantumkan oleh buku ajar angkatan laut Soviet karya
    S. N. Arkhipov (1949) dan TM 11-459 (1943) dari Departemen Perang AS — yaitu @ internasional, sehingga dalam bahasa
    Rusia @ dikirim dengan beralih ke huruf Latin.
  - Ё dikirim sebagai Е.
  - Di tempat teks beralih antara huruf Kiril dan Latin, sinyal awal `-.-.-` dikirim, seperti dalam bahasa Korea —
    dokumen-dokumen itu tidak memberikan sinyal peralihan.
  - Tombolnya mengikuti papan ketik ЙЦУКЕН.
  - Halaman panduannya memuat sejarah tabel itu sejak dekret tahun 1856 (Himpunan Lengkap Undang-Undang, No. 30631) dan
    tabelnya.
- **Sumber**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Kementerian Penerbangan Sipil Uni Soviet, 1974 — pindaian di Internet Archive: Lampiran 4, “Сигналы международного
    кода Морзе” (hlm. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    dan [отд. 2](https://elib.shpl.ru/ru/nodes/350), Kekaisaran Rusia, 1856 — perpustakaan elektronik Perpustakaan
    Sejarah Publik Negara Rusia: No. 30631 tanggal 21 Juni 1856 (hlm. 366) dan tabelnya (hlm. 204).
  - [Правила вида спорта «радиоспорт» (Aturan olahraga radio)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    perintah Kementerian Olahraga Rusia No. 230 tanggal 28 Maret 2022: 1.24, definisi kode Morse; 18.1.2.4, durasi;
    18.2.4.29, radiogram dalam aksara Kiril.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departemen Perang AS, 1943 — govinfo.gov: Lampiran VII, 2 “Russian Morse characters” (hlm. 71), Ъ.
  - [Наблюдение и связь на военном корабле (edisi ke-3)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Penerbit Militer Kementerian Angkatan Bersenjata Uni Soviet, 1949 — pindaian di Internet Archive:
    Lampiran II, “Азбука Морзе” (hlm. 89), Ъ.

### Bahasa Arab

- **Tabel** — tidak ditemukan tabel yang diterbitkan oleh negara Arab atau ITU, sehingga alat ini membaca tabel dalam TM
  11-459 (1943) dari Departemen Perang AS, Lampiran VII 3: 28 huruf dan ء. Gambar yang sama dicetak pada tahun yang sama
  dalam QST, jurnal American Radio Relay League, dalam sebuah artikel yang menyebut tabel itu berasal dari petugas
  telegraf di sebuah kantor telegraf di Mesir Hulu pada 1936 — dua cetakan dari satu tabel, bukan dua tabel yang saling
  menguatkan. Delapan hurufnya sesuai dengan sebuah artikel tahun 1936 tentang sistem yang dipakai di Mesir dan Sudan.
  Kedua cetakan menggambar sel `...-` tanpa titik ض; QST mengoreksinya pada Maret 1943, dan alat ini menulis ض.
- **Diputuskan oleh alat ini**
  - Huruf yang tidak ada dalam tabel dikirim sebagai huruf dasar tempat ia ditulis: ة sebagai ه, أ إ آ ٱ sebagai ا, ؤ
    sebagai و, ئ ى sebagai ي (ى dalam tabel ditulis ي). Vokal pendek dan tatweel ـ tidak dikirim, sebagaimana dikatakan
    QST.
  - Angka Arab-Indik dan Arab-Indik Timur dikirim sebagai 0–9, dan ، ؟ sebagai koma dan tanda tanya internasional; ؛
    menjadi `#`.
  - Di tempat teks beralih antara huruf Arab dan Latin, `-.-.-` dikirim, seperti dalam bahasa Korea.
  - Tombolnya mengikuti papan ketik Arab. Kotak Text mengambil arah huruf pertama yang ditulis.
- **Sumber**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departemen Perang AS, 1943 — govinfo.gov: Lampiran VII, 3 “Arabic Morse characters” (hlm. 72).
  - [QST, Januari 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — pindaian di
    Internet Archive: W. H. Worrell, “The Arabic Telegraphic Alphabet” (hlm. 34), dan keterangan tentang penulisnya
    (hlm. 16).
  - [QST, Maret 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: “Feed Back” (hlm. 90), titik yang hilang
    di atas huruf untuk ḍ.
  - [Bantu Studies, vol. 10, no. 1 (Maret 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N.
    Tucker, “African Alphabets and the Telegraph Problem” — artikel dalam jurnal ilmiah: hlm. 67–68, delapan huruf
    sistem pengiriman bahasa Arab di Mesir dan Sudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: hanya huruf Latin,
    angka, dan tanda baca, termasuk dalam edisi bahasa Arabnya.

### Bahasa Thai

- **Tabel** — tidak ditemukan tabel yang diterbitkan oleh undang-undang Thailand atau oleh NBTC, sehingga alat ini
  membaca tabel dalam 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) dari Angkatan Laut Kerajaan Thailand, 203.2. Di tempat
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) dari Angkatan Udara Kerajaan Thailand dan Ensiklopedia Thai untuk Remaja (jilid 7)
  sama-sama berbeda darinya, alat ini mengikuti keduanya: ็ adalah `---..` (angkatan laut memberi `.-.-`, sinyal untuk
  แ), ๆ adalah `---.-` dan ฯลฯ adalah `-.---` (angkatan laut memberi keduanya secara terbalik).
- **Diputuskan oleh alat ini**
  - Huruf dalam satu sel berbagi sinyal sel itu dan dibaca kembali sebagai huruf pertama sel (ฆ sebagai ค, ไ sebagai ใ). ั้
    dan ฯลฯ masing-masing satu sinyal. ฃ ฅ ๅ, yang tidak ada dalam tabel, dikirim sebagai ข ค า, yang bunyinya sama, dan
    ฤา sebagai ฤ dan า. Angka Thai dikirim sebagai 0–9. Karakter dikirim menurut urutan penulisannya.
  - ๊ memiliki sinyal angka 7 dan ็ sinyal angka 8: ๊ dibaca sebagai dirinya sendiri hanya tepat setelah konsonan atau
    vokal yang ditulis di atas atau di bawah, dan ็ hanya tepat setelah konsonan; angka 7 atau 8 di posisi itu dikirim
    dengan beralih ke huruf Latin.
  - Spasi di antara kata-kata Thai dikirim sebagai tanda spasi dalam tabel, `.--.--` (2.8.2); `.-..--`, yang diberikan
    angkatan udara, juga dibaca sebagai spasi.
  - Di tempat teks beralih ke huruf Latin, EG EG dikirim, dan ท ท di tempat teks beralih kembali (2.7 dalam buku
    pegangan itu, untuk naskah pesan angkatan laut sendiri), berjarak satu jeda huruf: `. --. . --.`, `-..-- -..--`. EG
    EG dibaca sebagai sinyal itu hanya selama bahasa Thai yang dibaca, dan ท ท hanya selama kode internasional yang
    dibaca. Memakainya dalam teks apa pun adalah pilihan alat ini sendiri.
  - Tombol konsonan disusun menurut urutan ก sampai ฮ.
- **Sumber**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Angkatan Laut Kerajaan Thailand,
    Departemen Komunikasi dan Teknologi Informasi Angkatan Laut, 2012: 203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (hlm. 39–42)
    — tabel, angka, pesan campuran, durasi, tanda spasi.
  - [ยุคแรก (Era pertama)](https://www.ncit.navy.mi.th/The-first-era), Angkatan Laut Kerajaan Thailand, Departemen
    Komunikasi dan Teknologi Informasi Angkatan Laut: Morse Thai dipakai secara resmi sejak 1 November 1912 (tahun 2455
    Era Buddhis).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Angkatan Udara Kerajaan Thailand, Direktorat Komunikasi dan Elektronika, 2024: “ประมวลสัญญาณมอร์สไทย” (hlm. 27–29) —
    sinyal untuk ็, ั้, ๆ, ฯลฯ dan tanda spasi.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Yayasan Ensiklopedia Thai untuk
    Remaja — ensiklopedia yang dibuat atas titah kerajaan, bukan peraturan atau buku pedoman: “โทรคมนาคม (ภาคแรก)”, hlm.
    269, tabel Morse telegraf Thai yang pertama kali dipakai pada 1 November 1912 beserta catatannya.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: angka dan tanda
    baca.

### Bahasa Vietnam

- **Tabel** — tidak ada tabel Morse untuk huruf-huruf Vietnam. Huruf bertanda dan nada dieja dengan huruf A–Z — ejaan
  telegraf pasal 30 peraturan yang diterbitkan dengan Dekret No. 44-CP (1961) dari Dewan Pemerintah — lalu dikirim dalam
  kode internasional: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; nada sắc S, huyền F, hỏi R, ngã X, nặng J.
  Dekret itu hanya dibaca sebagaimana disalin oleh sebuah basis data hukum swasta, dan panduannya menyebutkan hal itu.
- **Diputuskan oleh alat ini** (pasal itu tidak mengaturnya)
  - Huruf nada diletakkan di akhir kata — rangkaian huruf Latin (Hoàng sebagai HOANGF); setiap bagian kata yang
    dihubungkan tanda hubung diperlakukan tersendiri; dua tanda nada dalam satu kata diletakkan berurutan (Hànội sebagai
    HANOOIFJ). Việt Nam dikirim sebagai VIEETJ NAM, Đức sebagai DWCS, người sebagai NGWOIF.
  - Teks tanpa satu pun tanda Vietnam dikirim seperti yang ditulis (d sebagai D). Teks yang mengandung satu saja dikirim
    dengan setiap d sebagai Z — termasuk kata dari bahasa lain yang tercampur di dalamnya.
  - Ejaan ini hanya dipakai saat bahasa kode Morse adalah Vietnam; dalam hal itu, tanda pada vokal dibaca sebagai tanda
    Vietnam (É adalah E dan S). Dalam bahasa lain, huruf Vietnam dikirim sebagai huruf polosnya, dan teks Vietnam tidak
    mengubah bahasanya.
  - Saat dibaca kembali, ejaannya tetap seperti adanya (VIEETJ): tidak ada dokumen yang memberikan aturan untuk
    mengembalikan tandanya. Tombolnya adalah tombol internasional.
- **Sumber**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Dewan Pemerintah (Hội đồng Chính phủ), digantikan pada 1973 — sebagaimana disalin oleh basis data hukum swasta
    caselaw.vn: pasal 30 peraturan itu, huruf-huruf yang dipakai sebagai pengganti tanda.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Dewan Pemerintah — sebagaimana disalin oleh caselaw.vn: pasal 2, yang menggantikan peraturan tahun 1961; pasal 32
    peraturan telegraf, “phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: huruf, angka, tanda
    baca, dan durasi.

### Bahasa berhuruf Latin

Bahasa Spanyol, Portugis, Jerman, Belanda, Swedia, Polandia, Prancis, dan Turki membaca kode internasional serta
huruf-huruf khas masing-masing yang sinyalnya diberikan oleh suatu dokumen. Halaman-halaman bahasa itu sama-sama memuat
hal berikut:

- **Huruf opsional** — no. 131 Peraturan Telegraf ITU (Jenewa, 1958) mengizinkan huruf-huruf ini dipakai “dalam hubungan
  antara negara-negara yang menerimanya”: ä atau æ `.-.-`, á atau å `.--.-`, ch `----`, ñ `--.--`, ö atau ø `---.`, ü
  `..--`. Dalam peraturan Brussel tahun 1928, huruf-huruf ini ada di tabel huruf; Rekomendasi CCITT F.1 (1980) adalah
  dokumen ITU terakhir yang ditemukan memuatnya; ITU-R M.1677-1 tidak memuat satu pun, hanya É. Sinyalnya bukan sinyal
  huruf internasional mana pun, sehingga dibaca kembali dalam bahasa yang dipilih: `---.` adalah Ö dalam bahasa Jerman
  dan Ó dalam bahasa Polandia.
- **CH** — c dan h dikirim sebagai satu sinyal. ch di kotak Text dikirim sebagai c dan h (sehingga “ch” bahasa Inggris
  tetap dua huruf), dan `----` dibaca kembali sebagai CH.
- **Huruf yang tidak ada dalam tabel** dikirim tanpa tandanya dan dianggap terbaca kembali — Ó yang ditulis dalam bahasa
  Spanyol dikirim sebagai O meskipun bahasa Polandia memiliki sinyal untuknya, dan tidak mengubah bahasa ke Polandia.
  Hanya huruf yang merupakan huruf tersendiri, bukan huruf bertanda (Ł, Æ, Ø), yang mengubah bahasa. Ini pilihan alat
  ini sendiri; dasar terdekatnya adalah aturan telegraf Polandia tahun 1931 (§ 88), peraturan layanan pos dan
  telekomunikasi Brasil tahun 1951 (pasal 161), dan peraturan ITU tahun 1958 (no. 89).
- **Tombol** — huruf khas suatu bahasa diletakkan di posisi yang sama dengan pada papan ketiknya (Ü Ö Ä pada QWERTZ
  Jerman, AZERTY untuk bahasa Prancis, Ñ Spanyol, Å Ö Ä Swedia, Ü Ş Ö pada papan ketik Q Turki); huruf yang tidak ada
  pada papan ketiknya diletakkan setelah baris huruf terakhir, dan bahasa Polandia menaruh sembilan hurufnya dalam satu
  baris.
- **Sumber bersama**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU Library & Archives: pasal 16, no. 131 (hlm. 21); no. 89 (hlm. 15), huruf e beraksen pada telegraf
    cetak.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Biro Persatuan Telegraf Internasional (Bern), 1928: bagian A, “Signaux du code Morse” (hlm. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, “Transmission of accented letters (other than e)” (hlm. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: huruf a–z dan e
    beraksen; angka, tanda baca, dan durasi.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 No. 36 butir 275 — basis data peraturan Sejm: § 88, huruf Latin bertanda, tanpa tandanya jika
    tanda itu sulit dikirim.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    peraturan layanan pos dan telekomunikasi Brasil, dicabut pada 1979 — Kepresidenan Brasil: pasal 161, huruf-huruf
    telegram adalah A sampai Z; aksen yang tidak dapat direproduksi oleh perangkat dihilangkan (§ 1).

#### Bahasa Spanyol

Á Ñ Ü CH, dari no. 131. Í Ó Ú dikirim sebagai I O U. ¿ dan ¡ tidak dikirim: tidak ada tabel yang memuatnya, dan ? atau !
di akhir kalimat sudah menyatakan hal yang sama (! itu sendiri, yang tidak ada dalam kode internasional, menjadi `#`).

#### Bahasa Portugis

Á, dari no. 131. Ç Ã Õ tidak ditambahkan: dekret Brasil No. 4.053 tahun 1901 memberikan sinyal dalam negeri untuk ç dan
ão, tetapi peraturan Brasil tahun 1951 menghilangkan aksen, dan peraturan Portugal tahun 1922 hanya mengizinkan sinyal
layanan internasional.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Kementerian Komunikasi Portugal, Diário do Governo, 30 November 1960: no. 131 (hlm. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), dekret
  Presiden Brasil — portal legislasi Senat Federal (tabel dibaca pada pindaian himpunan undang-undang tahun 1901, bagian
  II, hlm. 677): pasal 138, “No serviço interior tem mais”, ç dan ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Kementerian Perdagangan dan
  Komunikasi Portugal, Diário do Govêrno: pasal 195 (hlm. 280), hanya sinyal yang diizinkan untuk layanan internasional.

#### Bahasa Jerman

Ä Ö Ü CH, dari no. 131; Æ Ø dikirim dengan sinyal Ä Ö dan dibaca kembali sebagai Ä Ö. ß dikirim sebagai ss — § 25 E2
aturan resmi ejaan bahasa Jerman, untuk keadaan ketika ß tidak tersedia.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Dewan Ejaan Bahasa Jerman — salinan Kementerian Pendidikan Niedersachsen: § 25 E2 dan E3.

#### Bahasa Belanda

Ä Ö Ü, dari no. 131; Æ Ø dikirim dengan sinyal Ä Ö dan dibaca kembali sebagai Ä Ö. Ë Ï dikirim sebagai E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Kerajaan Belanda, 1959: no. 131 (hlm. 211), naskah asli bahasa Prancis dan terjemahan bahasa Belanda.

#### Bahasa Swedia

Å Ä Ö, dari no. 131; Æ Ø dikirim dengan sinyal Ä Ö dan dibaca kembali sebagai Ä Ö.

#### Bahasa Turki

Ö Ü dari no. 131, dan Ş `----` dari modul Kementerian Pendidikan Nasional untuk sekolah kejuruan (2012, 2015) — sinyal
CH dalam no. 131, yang tidak dipakai bahasa Turki. Ø dikirim dengan sinyal Ö. Ç dan Ğ, yang sinyalnya tidak ditemukan,
dikirim tanpa tandanya; ı dan İ dikirim sebagai I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), lembaran resmi Türkiye: no.
  131 (hlm. 11), dalam bahasa Turki di samping teks bahasa Prancis.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Kementerian Pendidikan Nasional, Ankara, 2012: hlm. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; hlm.
  6, gambar 1.2 “Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Kementerian Pendidikan Nasional, Ankara, 2015: gambar 2.2 “Mors alfabesi”, tabel yang sama.

#### Bahasa Polandia

Sembilan huruf dari perintah Kementerian Pos dan Telegraf tahun 1919 (Ą Ć Ę Ł Ń Ó Ś Ź Ż), dengan CH dan Ü seperti dalam
37 sinyal buku pegangan Direktorat Pos dan Telegraf (sekitar 1929); Ä É Ö berbagi sel dengan Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Kementerian Pos dan Telegraf Polandia, 12 September 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No.
  14, Polona: butir 4 (hlm. 7), sinyal sembilan huruf itu, untuk lalu lintas dalam negeri.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Direktorat Pos dan Telegraf di Warsawa, sekitar 1929 — Polona: hlm. 7, perintah tahun 1919; hlm. 9,
  alfabet Polandia-Latin yang terdiri atas 37 sinyal.

#### Bahasa Prancis

Tidak ditemukan dokumen terbitan Prancis yang memberikan sinyal untuk à dan ç, sehingga alat ini membaca “Alfabet
francuski” dalam instruksi Kementerian Urusan Militer Polandia tentang pengiriman dan penerimaan Morse (1928), § 6: À Ç
É — sama dengan dua buku pedoman dari sebuah penerbit militer Prancis — dan Ü CH dari no. 131. Â, yang oleh instruksi
itu ditaruh di sel À, dikirim dengan sinyal À, dan È Ê dengan sinyal É; saat dibaca kembali, sebuah sel menjadi huruf
pertamanya (TRÈS dibaca kembali TRÉS). Ë Î Ï Ô Ù Û Ÿ dikirim tanpa tandanya, dan Œ sebagai OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Kementerian Urusan Militer Polandia, Warsawa, 1928 — Polona: § 6 “Znaki Morse'a wg. kolejności alfabetycznej” (hlm.
  6–7), kolom “Alfabet francuski”.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — pindaian di Internet Archive: “Suppléments. I. Signaux Morse”
  (hlm. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert dan Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — pindaian di Internet Archive: “4° Lettres avec
  accent ou signe” (hlm. 5), ä, à, ç, é, ö, ü.

### Dibaca sebagai kode internasional

- **Bahasa Italia dan bahasa Indonesia** — tidak ditemukan dokumen yang memberikan sinyal untuk huruf-huruf bertanda
  kedua bahasa ini; keduanya membaca kode internasional, dan hurufnya dikirim tanpa tanda.
- **Bahasa Hindi** — layanan telegraf India mulai memakai Morse Hindi sejak 1949, tetapi tidak ditemukan tabel yang
  diterbitkannya; satu-satunya tabel yang ditemukan ada dalam artikel seorang ahli bahasa (A. R. Kelkar, 1969), tanpa
  aturan untuk membacanya kembali. Bahasa Hindi membaca kode internasional.

## Coba

Morse Code Translator dapat digunakan di [hobbyworker.me](https://hobbyworker.me/id/services/morse-code-translator/).

## Persyaratan

- Browser terkini: Chrome atau Edge 123 ke atas, Safari 17.5 ke atas, Firefox 125 ke atas — versi pertama yang memiliki
  semua yang dipakai alat ini (CSS `light-dark()`, `Intl.Segmenter`), menurut data kompatibilitas MDN. Alat ini sudah
  dicoba di Chrome pada macOS.
- Suara dibuat dengan Web Audio API dan hanya dimulai dari sebuah tekanan, sebagaimana diwajibkan browser.
- Mikrofon memerlukan halaman yang aman (HTTPS, atau `localhost`) dan izin pengunjung; di dalam `<iframe>`, frame itu
  harus mengizinkannya (`allow="microphone"`). Mikrofon membaca suara dengan `AudioWorklet` yang dimuat dari alamat
  `blob:`.
- Tidak ada yang dihubungi: alat ini tidak mengirim permintaan apa pun selain memuat file-filenya sendiri — modul dan
  chunk-nya, dari folder tempat modul berada. Content Security Policy harus mengizinkan file-file itu dan worklet
  mikrofon (`script-src 'self' blob:`) serta gaya yang ditempatkan elemen di shadow root-nya sendiri
  (`style-src 'unsafe-inline'`).

## Build

```sh
npm install
npm run dev     # halaman demo di port 5198, dengan pengalih bahasa, tema, dan lebar
npm test        # pengujian unit (Vitest)
npm run check   # pemformatan, tipe, dan pemeriksaan bahwa setiap import mengarah ke dalam
npm run build   # dist/morse-code-translator.js, chunk-nya, dan THIRD_PARTY_LICENSES.txt
```

Build dan pengujian telah diperiksa dengan Node.js 24.

`dist/morse-code-translator.js` adalah modul ES yang menyertakan Svelte dan mendaftarkan `<morse-code-translator>` saat
dimuat. Di sampingnya terdapat file-file yang dimuatnya saat diperlukan: teks antarmuka dan panduan setiap bahasa
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) dan kedua buku kode Tionghoa
(`morse-code-translator-codebook-tables-….js`). Simpan semuanya dalam satu folder, dan sertakan
`THIRD_PARTY_LICENSES.txt` bersamanya.

Buku kode di `src/data/codebook-tables.ts` dibuat, bukan ditulis:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` menulisnya ulang dari `Unihan_OtherMappings.txt` (di
dalam [Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) dan tabel pemetaan CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Cara menggunakan

1. **Translate**, tab pertama: ketik di kotak **Text** dan kode Morse muncul di kotak **Morse code**, atau masukkan kode
   Morse ke kotaknya dan teksnya muncul.
2. Di bawah kotak Text, **Morse code language** menunjukkan tabel yang dipakai untuk membaca kembali kode Morse. Pilih
   bahasa lain untuk membaca ulang kotak Morse code dengan bahasa itu; baris di bawahnya menyebut sumber tabel, dan
   menekannya membuka halaman panduan untuk bahasa itu.
3. Di bawah kotak Morse code, pilih **Notation** dan **Playback speed**, tekan **Play** untuk mendengarkan dan **WAV**
   untuk menyimpan.
4. Di bawah kedua kotak, pilih cara memasukkan kode Morse: **Keys**, **Telegraph key**, **Audio file**, atau
   **Microphone**. Masing-masing meletakkan apa yang dibacanya di akhir kotak Morse code. Opsi masing-masing ada di
   atasnya: **What the keys hold**, **Telegraph key speed**, dan **Listening speed** untuk mikrofon.
5. **Layout**, di bagian atas, menata kedua kotak berdampingan atau bertumpuk.
6. **Guide**, tab kedua, mencantumkan bahasa-bahasa dan menampilkan halaman bahasa yang dipilih — bahasa yang sedang
   dipakai untuk membaca saat tab dibuka. Meninggalkan tab Translate menghentikan suara dan mikrofon.

## Menggunakannya di halaman

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Elemen ini tidak memiliki atribut sendiri.

- Bahasanya adalah `lang` milik elemen atau milik leluhur terdekatnya — biasanya `<html lang>` — dan ikut berubah
  bersamanya. Bahasa browser hanya dipakai jika tidak ada elemen yang menyatakan bahasa. Bahasa yang tersedia adalah
  `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Spanyol) `es-419` (Amerika Latin) `fr` `pt` (Portugal) `pt-br` (Brasil)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; tag seperti `zh-TW` atau `pt-BR` dipetakan ke bahasa yang
  sesuai. Antarmuka dan panduan tersedia dalam setiap bahasa tersebut, dan bahasa halaman juga menentukan bahasa kode
  Morse pada awalnya. Dalam bahasa Arab, alat ini ditata dari kanan ke kiri, dengan kode Morse tetap dari kiri ke kanan.
- Terang atau gelap ditentukan oleh `color-scheme` CSS, yang secara bawaan mengikuti setelan perangkat. Untuk mengikuti
  mode gelap halaman, beri elemen itu `color-scheme`: `morse-code-translator { color-scheme: inherit; }` mengambil milik
  halaman, atau `morse-code-translator { color-scheme: dark; }` selama halaman dalam mode gelap.
- Elemen ini mengisi lebar yang diberikan kontainernya dan menata ulang dirinya saat lebar itu sempit.
- Tidak ada yang disimpan: tidak ada `localStorage`, tidak ada cookie, tidak ada apa pun di alamat halaman. Apa yang
  diketik, file audio yang dipilih, dan apa yang didengar mikrofon tetap berada di halaman sampai halaman ditutup, dan
  opsi-opsinya kembali ke nilai awal.
- Apa yang dilakukan pengunjung dikirim sebagai event `morse-code-translator` yang bubbling dan composed. `detail`-nya
  berisi jenis, bahasa, kecepatan, dan hasil, tidak pernah teks atau kode Morse yang ditulis, suara, nama atau isi file,
  ataupun apa yang didengar mikrofon. Pengetikan, penekanan tombol, dan penggeser kecepatan dikirim setelah diam selama
  1,5 detik:

  | `detail.type` | Dikirim saat                                                                                                                                   | Field lain                                                                                                                                                                                                     |
  | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Kotak Text atau kotak Morse code ditulisi secara manual. Kotak kosong, dan tulisan yang sama dalam bahasa yang sama sekali lagi, tidak dikirim | `direction` (`encode`, `decode`), `language`, `result` (`ok`, atau `unknown` jika ada yang tidak punya padanan)                                                                                                |
  | `language`    | Bahasa kode Morse berubah                                                                                                                      | `language`, `how` (`manual`, atau `automatic` jika berubah mengikuti teks)                                                                                                                                     |
  | `play`        | Play ditekan saat ada yang bisa diputar                                                                                                        | `wpm`, `result` (`playing`, atau `silent` jika browser tidak bersuara)                                                                                                                                         |
  | `download`    | File WAV diunduh                                                                                                                               | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                          |
  | `input`       | Kode Morse dimasukkan lewat tombol atau kunci telegraf                                                                                         | `way` (`keys`, `telegraph_key`), `language`, dan untuk kunci telegraf, `wpm` sebagaimana terbaca                                                                                                               |
  | `recording`   | File audio dibaca                                                                                                                              | `result` (`read`, `no_tone`, `unreadable`), `wpm` jika terbaca, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                 |
  | `microphone`  | Mikrofon dimulai atau dihentikan                                                                                                               | `action` (`start`, `stop`); saat dimulai `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), saat dihentikan `wpm` (`null` jika tidak ada yang terdengar)                                     |
  | `setting`     | Sebuah opsi dipilih, atau kecepatan diatur                                                                                                     | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) dengan `value`, id pilihan dalam snake case seperti `text_over_morse`; atau `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) dengan `wpm` |
  | `tab`         | Sebuah tab dipilih                                                                                                                             | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                             |
  | `explain`     | Halaman sebuah bahasa di panduan dipilih                                                                                                       | `language`, `from` (`list`, atau `basis` untuk baris di bawah bahasa kode Morse)                                                                                                                               |

  `language` berisi `international` atau kode bahasanya: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt`
  `de` `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft`, serta tipe `Locale`, `LanguageTag`, dan `TranslatorEvent` diekspor.

Build buatan sendiri dapat menambahkan dua bagian ke alat ini. `buttonRowItem()` mengembalikan komponen Svelte yang
digambar di ujung deretan cara memasukkan kode Morse, dan `footer()` komponen yang digambar di bagian paling bawah;
masing-masing menerima bahasa yang sedang ditampilkan (`{ language }`, tipe `PartProps`) dan berada di dalam shadow root
alat ini, dengan warna-warnanya (custom property `--mct-*`):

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

`src/app/index.ts` tidak mendaftarkan apa pun, sehingga subkelas dapat memakai nama `morse-code-translator`. Kode sumber
ditulis dengan alias path yang ditetapkan di `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`), dan memuat
chunk-nya dengan `import()` di samping modul; build yang mengompilasinya memerlukan alias yang sama.

## Struktur

```
src/
├── domain/         tabel dan aturan setiap bahasa, mengubah teks menjadi kode Morse dan kembali, durasi, mencari nada dan kecepatan dalam suara, membuat file WAV (tanpa input atau output)
├── data/           suara, mikrofon, file audio dan unduhan, timer, bahasa halaman, buku kode
├── presentation/   apa yang digambar antarmuka: kedua kotak, pilihan, tombol, kunci telegraf, file audio, mikrofon, pemutaran, panduan
├── ui/             antarmuka (Svelte), teksnya (words/) dan halaman-halaman panduan (explain/)
└── app/            elemen <morse-code-translator> — index.ts adalah API publik dan tidak mendaftarkan apa pun, main.ts adalah titik masuk bundle
tests/              Vitest — tabel dan aturan setiap bahasa, durasi, nada dan kecepatan yang dibaca dari suara (file yang disimpan alat ini dibaca kembali), file WAV, kedua kotak, tombol dan cara memasukkan, panduan
scripts/            make-codebooks.mjs, yang membuat buku kode, dan pemeriksaan bahwa setiap import mengarah ke dalam: ui → presentation → domain ← data
licenses/           pemberitahuan untuk data buku kode (Unicode, CNS 11643), dan CC BY-SA 4.0
docs/               file-file README ini
index.html          halaman demo
```

Hanya `ui` dan `app` yang mengimpor Svelte; `npm run check` memastikannya. Teks antarmuka setiap bahasa memiliki kunci
yang sama dengan bahasa Inggris; pemeriksa tipe memastikannya.

## Batasan

- Beberapa pesan terdengar persis sama pada kecepatan yang berbeda, sehingga tidak ada pembacaan suara yang dapat
  membedakannya: TTT pada 40 kata per menit adalah S pada 13⅓, dan TTTTT pada 15 adalah angka 5 pada 5. File yang semua
  sinyalnya sama panjang dibaca pada kecepatan yang lebih dekat ke 20 kata per menit — perbaiki isi kotaknya jika
  tebakannya salah.
- Mikrofon mendengar satu nada dalam satu waktu, dan derau, nada lain, serta tangan yang tidak ajek membuatnya salah
  membaca. Mikrofon sudah dicoba dengan mikrofon sungguhan, dan di Chrome serta Safari dengan rekaman yang dimasukkan
  sebagai mikrofon; belum dengan radio.
- Saat dibaca kembali, kode Morse keluar dalam huruf kapital, dalam satu bahasa. Dua aksara tanpa sinyal peralihan di
  antaranya (misalnya Hangul dan kana) dibaca kembali dalam satu bahasa, dan alat ini memberitahukannya.
- Bahasa Vietnam dibaca kembali sebagai ejaan telegrafnya (VIEETJ), bukan dengan tanda-tandanya. Sel berisi beberapa
  huruf dibaca kembali sebagai huruf pertamanya (ไ Thai sebagai ใ, È Prancis sebagai É).
- Karakter yang tidak ada di tabel mana pun menjadi `#`, di antaranya tanda baca di luar standar yang dikirim sebagian
  operator (`!`, `&`).
- Tinggi dan volume nadanya tetap (600 Hz).

## Lisensi

MIT — lihat [LICENSE](../LICENSE). Nomor-nomor dari dua buku kode Tionghoa di `src/data/codebook-tables.ts`: Unicode
License v3 dan Open Government Data License, version 1.0 — lihat [licenses/data.txt](../licenses/data.txt). Lisensi
Svelte dan data buku kode ada di `THIRD_PARTY_LICENSES.txt`, yang ditulis oleh proses build. Ikon di bagian atas: CC
BY-SA 4.0 — lihat [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
