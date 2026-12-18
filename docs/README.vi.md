<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Biểu tượng ứng dụng"></p>

<h1 align="center">Morse Code Translator cho web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/vi/services/morse-code-translator/">Trang web</a> · <a href="https://hobbyworker.me/vi/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Liên hệ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <b>Tiếng Việt</b> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Một web component chuyển văn bản thành mã Morse và mã Morse trở lại thành văn bản, phát mã thành âm thanh, lưu âm thanh
thành tệp WAV, và đọc mã Morse từ các phím, từ một khóa điện báo mà bạn nhấn giữ, từ một tệp âm thanh hoặc từ micrô.
Ngoài mã quốc tế, công cụ còn viết và đọc mã Morse của 16 ngôn ngữ khác — tiếng Hàn, tiếng Nhật, tiếng Trung (hai sách
mã), tiếng Nga, tiếng Ả Rập, tiếng Thái, tiếng Việt và tám ngôn ngữ dùng chữ Latinh — mỗi ngôn ngữ theo một bảng trong
một tiêu chuẩn, một quy định hoặc một cẩm nang, được nêu tên trong công cụ và ở
[bên dưới](#ngôn-ngữ-mã-morse-và-nguồn-của-chúng). Mọi thứ diễn ra trong trình duyệt: những gì được gõ, các tệp âm thanh
được chọn và những gì micrô nghe được không bao giờ được gửi đi đâu.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator ở tab Translate: “KOREA 한국” trong ô Text và mã Morse của nó trong ô Morse code, với tín hiệu bắt đầu -.-.- đứng trước các chữ Latinh và một lần nữa trước chữ Hangul. Dưới ô Text là ngôn ngữ mã Morse, 한국어 (tiếng Hàn), và nguồn của nó, Phụ lục 1 của quy định của Hàn Quốc về vận hành đài vô tuyến điện; dưới ô Morse code là Notation, Play, WAV và tốc độ phát. Bên dưới là các cách nhập mã Morse — Keys, Telegraph key, Audio file, Microphone — cùng các phím: chấm, gạch, khoảng cách giữa chữ cái, khoảng cách giữa âm tiết, khoảng cách giữa từ và xóa lùi">
  </picture>
</p>

| Gõ vào        | Ngôn ngữ mã Morse      | Mã Morse                                                      | Đọc lại        |
| ------------- | ---------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | Quốc tế (Latinh)       | `... --- ...`                                                 | SOS            |
| Hello, world! | Quốc tế (Latinh)       | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Tiếng Hàn              | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Tiếng Hàn              | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Tiếng Nhật             | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Tiếng Nhật             | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Tiếng Nga              | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Tiếng Ả Rập            | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Tiếng Thái             | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Tiếng Trung (Giản thể) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Tiếng Trung (Phồn thể) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Tiếng Việt             | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Tiếng Đức              | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Tiếng Tây Ban Nha      | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Tiếng Ba Lan           | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Tiếng Thổ Nhĩ Kỳ       | `---- . -.- . .-.`                                            | ŞEKER          |

- **Hai chiều** — một ô Text và một ô Morse code; gõ vào ô nào thì ô kia cũng thay đổi theo ngay. Ký tự không có tín
  hiệu hiện thành `#` trong ô Morse code (dấu `!` ở trên), và tín hiệu không ứng với ký tự nào hiện thành `#` trong ô
  Text. Văn bản được chuyển sang mã Morse từng ký tự một, mỗi ký tự theo bảng có chứa nó, nên văn bản trộn nhiều hệ chữ
  cũng chuyển được.
- **Âm thanh** — **Play** phát nội dung ô Morse code thành âm 600 Hz ở tốc độ phát (5 đến 40 từ mỗi phút, ban đầu là
  20). **WAV** (Download WAV) lưu cùng âm thanh đó thành `morse-code.wav`: PCM 16 bit, một kênh, 8.000 Hz, với 0,2 giây
  im lặng ở trước và sau. Công cụ tự tính các mẫu âm thanh, nên tệp giống hệt nhau trên mọi trình duyệt.
- **Keys** (phím) — các phím hình keycap dưới hai ô để nhập mã Morse. **What the keys hold**: **Dot and dash** (kèm các
  khoảng cách và phím xóa lùi), **Per character** (mỗi ký tự của ngôn ngữ mã Morse một phím, có in tín hiệu của nó) hoặc
  **Both**. Tiếng Hàn có thêm khoảng cách âm tiết. Ở chế độ Per character, các ngôn ngữ có tín hiệu chuyển bảng có một
  phím cho tín hiệu đó: **Hangul/Latin**, **To Latin**, **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (khóa điện báo) — một phím lớn: phím kêu khi bạn giữ nó, nhấn ngắn là chấm và nhấn dài là gạch. Khi
  cách nhập này đã được chọn, phím cách cũng dùng được. Phím đọc theo tốc độ tay của bạn (**Follow the hand**, bắt đầu
  từ 12 từ mỗi phút) hoặc theo một tốc độ đặt sẵn (**Set speed**), tách riêng với tốc độ phát.
- **Audio file** (tệp âm thanh) — chọn một bản ghi mã Morse: công cụ tự tìm âm (trong khoảng 200 đến 3.000 Hz) và tốc
  độ, dựa trên toàn bộ bản ghi, rồi cho biết nó đã đọc như thế nào (“Read at 600 Hz, 20 words a minute.”). Công cụ đọc
  mọi âm thanh mà trình duyệt mở được; Chrome đã mở được WAV, MP3, M4A (AAC), Ogg (Opus) và FLAC. Tệp do công cụ lưu
  được đọc lại đúng như cũ, ở tốc độ 5 đến 40 từ mỗi phút.
- **Microphone** (micrô) — những gì micrô nghe được đi vào ô Morse code ngay khi đến. Micrô đọc theo tốc độ mà nó tìm ra
  (**Follow the sender**) hoặc theo **Set speed** (ban đầu là 20 từ mỗi phút): vì nghe đến đâu đọc đến đó, nó không thể
  chờ hết cả bức điện để tìm tốc độ như với một tệp, và dưới 10 từ mỗi phút, việc đi theo tốc độ người gửi sẽ đọc sai
  những chữ đầu tiên. Việc nghe dừng lại khi âm thanh được phát, và việc phát dừng lại khi bắt đầu nghe.
- **Morse code language** (ngôn ngữ mã Morse) — dưới ô Text: bảng dùng để đọc mã Morse trở lại thành chữ, vì một tín
  hiệu không cho biết nó được gửi bằng hệ chữ nào — `.-` là A trong mã quốc tế, ㅗ trong tiếng Hàn, イ trong tiếng Nhật, А
  trong tiếng Nga, ا trong tiếng Ả Rập và า trong tiếng Thái. Ban đầu đó là ngôn ngữ của trang nếu có bảng cho ngôn ngữ
  ấy, nếu không thì là mã quốc tế; khi bạn viết văn bản mà ngôn ngữ đang chọn không đọc lại được, nó đổi sang ngôn ngữ
  đọc được. Dòng bên dưới nêu nguồn của bảng và mở trang của ngôn ngữ đó trong phần hướng dẫn.
- **Bố cục và cách viết** (**Layout**, **Notation**) — hai ô đặt cạnh nhau hoặc chồng lên nhau, ô nào đứng trước cũng
  được; chấm và gạch được viết `.` `-` hoặc `·` `−`. Hai ô luôn cao bằng nhau, và giữ phần cuối trong tầm nhìn khi mã
  Morse được nhập vào.
- **Guide** (hướng dẫn) — tab thứ hai: mỗi ngôn ngữ một trang, cho biết bảng của nó theo tài liệu nào, bảng được vẽ từ
  chính bảng mà công cụ dùng, những gì công cụ đã quyết định ở những chỗ không có tài liệu nào nói đến, và các nguồn.

<p align="center"><img src="../.github/keys.png" width="720" alt="Tab Translate với “NHKテレビ” trong ô Text, ngôn ngữ mã Morse 日本語 (tiếng Nhật), và What the keys hold được đặt là Per character: các phím cho chữ số, các kana theo thứ tự của bảng gojūon, dấu hữu thanh và bán hữu thanh và các dấu câu, mỗi phím có tín hiệu của nó bên dưới, sau đó là To Latin, Word space và xóa lùi"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="Tab Guide đang mở ở tiếng Nhật: danh sách ngôn ngữ ở bên trái, mỗi ngôn ngữ có nguồn của nó bên dưới; bên phải là tài liệu mà bảng tuân theo — Bảng đính kèm 1 của Quy tắc khai thác đài vô tuyến của Nhật Bản — và bảng kana, mỗi chữ có tín hiệu của nó và chữ cái quốc tế có cùng tín hiệu"></p>

Giao diện và phần hướng dẫn của công cụ có sẵn bằng 22 ngôn ngữ, và theo ngôn ngữ của trang chứa công cụ; các ngôn ngữ
khác hiển thị bằng tiếng Anh. Màu sắc theo thiết lập sáng hoặc tối của thiết bị, hoặc theo thiết lập của chính trang khi
trang truyền thiết lập đó cho công cụ.

Mã nguồn trong kho này được cấp phép MIT. Số hiệu của hai sách mã tiếng Trung trong `src/data/codebook-tables.ts` là dữ
liệu lấy từ Unicode Han Database (Unicode License v3) và các bảng đối chiếu CNS 11643 (Open Government Data License,
version 1.0) — xem [`licenses/data.txt`](../licenses/data.txt). Biểu tượng ở đầu trang chỉ để minh họa: biểu tượng này
không thuộc phạm vi giấy phép MIT mà được cấp phép CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), và không có trong các bản build từ kho này.

## Ngôn ngữ mã Morse và nguồn của chúng

Mọi bảng mà công cụ dùng đều lấy từ một tài liệu — một tiêu chuẩn, một luật hay quy định, hoặc một cẩm nang — được đọc ở
bản gốc; không tín hiệu nào được viết theo trí nhớ. Ở những chỗ tài liệu không nói phải làm thế nào (cách gửi một chữ
cái mà bảng không có, cách chuyển giữa hai bảng trong cùng một văn bản), công cụ tự quyết định, và phần hướng dẫn của nó
nói rõ là đã làm như vậy. Phần hướng dẫn trong công cụ có một trang cho mỗi ngôn ngữ, với cùng các nguồn và bảng đầy đủ.

| Ngôn ngữ mã Morse                                                             | Bảng                                                                                    | Chuyển sang chữ Latinh và ngược lại |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------- |
| Quốc tế (Latinh)                                                              | Khuyến nghị ITU-R M.1677-1 (2009)                                                       | —                                   |
| Tiếng Hàn                                                                     | 「무선국의 운용 등에 관한 규정」 (Đại Hàn Dân Quốc), Phụ lục 1                          | `-.-.-` cả hai chiều                |
| Tiếng Nhật                                                                    | 「無線局運用規則」 (Nhật Bản), Bảng đính kèm 1, 和文                                    | ラタ `...-.` và ホレ `-..---`       |
| Tiếng Trung (Giản thể)                                                        | Số hiệu bốn chữ số trong 「标准电码本（修订本）」 (1983)                                | — (các chữ số là của mã quốc tế)    |
| Tiếng Trung (Phồn thể)                                                        | Số hiệu bốn chữ số trong 「電碼新編」 (1976)                                            | — (các chữ số là của mã quốc tế)    |
| Tiếng Nga                                                                     | Bộ Hàng không Dân dụng Liên Xô, bản chỉ dẫn về viễn thông hàng không quốc tế (1974)     | `-.-.-` cả hai chiều                |
| Tiếng Ả Rập                                                                   | Bộ Chiến tranh Hoa Kỳ, TM 11-459 (1943), Phụ lục VII                                    | `-.-.-` cả hai chiều                |
| Tiếng Thái                                                                    | Hải quân Hoàng gia Thái Lan, sổ tay quy trình thông tin liên lạc hải quân (2012), 203.2 | EG EG và ท ท                        |
| Tiếng Việt                                                                    | Cách viết điện báo của Nghị định số 44-CP (1961), điều 30, gửi bằng mã quốc tế          | —                                   |
| Tiếng Tây Ban Nha, tiếng Bồ Đào Nha, tiếng Đức, tiếng Hà Lan, tiếng Thụy Điển | Thể lệ Điện báo của ITU (Genève, 1958), số 131                                          | —                                   |
| Tiếng Thổ Nhĩ Kỳ                                                              | Thể lệ Điện báo của ITU (1958), số 131, và mô-đun của Bộ Giáo dục Quốc gia (2012)       | —                                   |
| Tiếng Ba Lan                                                                  | Bộ Bưu chính và Điện báo Ba Lan, lệnh ngày 12 tháng 9 năm 1919                          | —                                   |
| Tiếng Pháp                                                                    | Bộ Quân vụ Ba Lan, bản chỉ dẫn về gửi và nhận mã Morse (1928), § 6                      | —                                   |

### Thời lượng, tốc độ và cách viết

- **Thời lượng** — các độ dài của Khuyến nghị ITU-R M.1677-1, mục 2: một gạch dài bằng ba chấm; khoảng cách giữa các
  phần của một chữ cái là một chấm, giữa các chữ cái là ba, giữa các từ là bảy. Âm thanh được phát theo các độ dài này,
  và tệp âm thanh, micrô và khóa điện báo được đọc theo cùng các tỷ lệ đó.
- **Tốc độ** — Khuyến nghị không quy định tốc độ. “Từ mỗi phút” đếm số lần từ PARIS được gửi trong một phút: PARIS dài
  50 chấm tính cả khoảng cách phía sau, nên ở 20 từ mỗi phút, một chấm kéo dài 60 mili giây.
- **Cách viết** — Khuyến nghị không nói mã Morse được viết ra như thế nào. Công cụ viết chấm là `.` và gạch là `-` (hoặc
  `·` `−`), một dấu cách giữa các chữ cái và `/` giữa các từ. Trong ô Morse code, công cụ cũng nhận chấm viết là `·`
  hoặc `•`, gạch viết là `−`, `–` hoặc `_`, và các từ được ngăn bằng `|` hoặc bằng ba dấu cách trở lên.

### Quốc tế (Latinh)

- **Bảng** — các chữ cái, chữ số, dấu câu và tín hiệu của Khuyến nghị ITU-R M.1677-1, mục 1.1, và không có gì mà Khuyến
  nghị không có. Dấu nhân × được gửi thành X (3.2), và “mời truyền” là tín hiệu của K; cả hai được đọc lại thành chữ
  cái.
- **Do công cụ quyết định** — ký tự mà Khuyến nghị không có (`!` `&` `$` `;` `%` và các ký tự khác) thành `#`. Chữ cái
  Latinh mang dấu mà Khuyến nghị không có (à, ç, ñ, ö và các chữ khác) được gửi không có dấu — ß thành ss (§ 25 E2 của
  quy tắc chính thức về chính tả tiếng Đức), đ thành d, œ thành o và e. Một chữ cái là chữ cái riêng chứ không phải chữ
  cái mang dấu, như Ł, sẽ đổi ngôn ngữ mã Morse sang ngôn ngữ có chữ cái đó.
- **Nguồn** —
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), Liên
  minh Viễn thông Quốc tế (ITU), tháng 10 năm 2009: 1.1 chữ cái, chữ số, dấu câu và tín hiệu; 2 thời lượng; 3.2 dấu
  nhân.

### Tiếng Hàn

- **Bảng** — Phụ lục 1 của 「무선국의 운용 등에 관한 규정」 (Quy định về vận hành đài vô tuyến điện, một thông báo của Sở Quản lý Vô
  tuyến điện Trung ương Hàn Quốc), “1. Mã Morse dùng cho vô tuyến điện báo — A. Tiếng Hàn”: 14 phụ âm và 12 nguyên âm.
  Mỗi chữ là tín hiệu của một chữ cái Latinh trong mã quốc tế (`.-` ở đó là A còn ở đây là ㅗ). Chữ số và dấu câu là của
  mã quốc tế.
- **Do công cụ quyết định**
  - Bảng không có tín hiệu cho các phụ âm đôi ㄲ ㄸ ㅃ ㅆ ㅉ hay các nguyên âm ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; Quy tắc chính tả tiếng Hàn,
    điều 4, ghi chú 1, liệt kê chúng là những chữ “viết bằng cách ghép hai chữ cái trở lên”. Mỗi chữ được gửi thành các
    chữ cái tạo nên nó, theo thứ tự viết (ㅙ thành ㅗ ㅐ), và phụ âm cuối ghép (ㄳ ㄺ …) cũng vậy.
  - Quy định không đặt khoảng cách giữa các âm tiết. Bản tiếng Hàn của “Đạo đức và quy trình khai thác dành cho người
    chơi vô tuyến nghiệp dư” của IARU có ghi chú năm chấm giữa các chữ Hangul; công cụ để ba chấm giữa các chữ cái, năm
    chấm giữa các âm tiết và bảy chấm giữa các từ, và viết các âm tiết cách nhau hai dấu cách. Mã Morse không có khoảng
    cách âm tiết được ghép thành âm tiết như bàn phím tiếng Hàn vẫn làm, nên một phụ âm đôi có thể ra cách khác
    (`-.- . .-- .-- .` là 아빠 hoặc 압바).
  - Ở chỗ văn bản chuyển giữa chữ Hangul và chữ Latinh, tín hiệu bắt đầu `-.-.-` được gửi — tín hiệu bắt đầu của mã quốc
    tế và là “tín hiệu bắt đầu liên lạc” (통신개시의 신호) của quy định, không phải ký tự nào trong hai bảng — và việc đọc
    chuyển bảng tại đó. Đây là cách riêng của công cụ, không phải tín hiệu mà quy định đặt ra cho việc này.
- **Nguồn**
  - [무선국의 운용 등에 관한 규정 (Quy định về vận hành đài vô tuyến điện)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정), Sở Quản lý Vô
    tuyến điện Trung ương, Đại Hàn Dân Quốc — Trung tâm Thông tin Pháp luật Hàn Quốc: Phụ lục 1, “1. Mã Morse dùng cho
    vô tuyến điện báo”, A. Tiếng Hàn; “tín hiệu bắt đầu liên lạc” trong số các ký hiệu của quy định.
  - [한글 맞춤법 (Quy tắc chính tả tiếng Hàn)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    thông báo 2017-12 của Bộ Văn hóa, Thể thao và Du lịch — Viện Quốc gia về tiếng Hàn: điều 4, ghi chú 1.
  - [아마추어무선 운용윤리와 운용절차 (Đạo đức và quy trình khai thác dành cho người chơi vô tuyến nghiệp dư, bản tiếng Hàn)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    Liên đoàn Vô tuyến Nghiệp dư Quốc tế (IARU): trang 25, ghi chú của người dịch về khoảng cách giữa các chữ Hangul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: tín hiệu bắt đầu;
    chữ số và dấu câu.

### Tiếng Nhật

- **Bảng** — Bảng đính kèm 1 của 「無線局運用規則」 (Quy tắc khai thác đài vô tuyến), “1 和文”, và các ghi chú của nó. Chữ số và
  các dấu câu mà bảng không có là của mã quốc tế.
- **Do công cụ quyết định**
  - Kana hữu thanh và bán hữu thanh được gửi thành kana gốc kèm ゛ hoặc ゜, và được ghép lại khi đọc lại (ガ là カ và ゛).
    Hiragana được gửi thành katakana, kana nhỏ thành kana lớn, nửa độ rộng thành toàn độ rộng: がっこう được đọc lại thành
    ガツコウ. Chữ số kanji 一 đến 〇 được gửi thành 1 đến 0 và đọc lại thành 1 đến 0. Kanji, 。 và 「 không có trong bảng và
    thành `#`.
  - Văn bản chuyển từ kana sang chữ Latinh thì gửi ラタ `...-.`, còn chuyển ngược lại thì gửi ホレ `-..---` — những chữ viết
    tắt chỉ dùng trong nước ở Bảng đính kèm 2 của cùng Quy tắc đó. Dùng chúng ở giữa văn bản để chuyển bảng là cách
    riêng của công cụ, và công cụ không thêm ラタ vào cuối bức điện. 「和欧文切替符号」 ツツ của Quy tắc khi mới ban hành (1950) nay
    không còn trong Quy tắc và không được dùng.
  - Các phím kana được xếp theo thứ tự của bảng gojūon, dù Quy tắc liệt kê chúng theo thứ tự iroha.
- **Nguồn**
  - [無線局運用規則 (Quy tắc khai thác đài vô tuyến)](https://laws.e-gov.go.jp/law/325M50080000017), Quy tắc số 17 năm 1950 của
    Ủy ban Quản lý Vô tuyến điện — e-Gov Law Search: điều 12; Bảng đính kèm 1, “1 和文” và các ghi chú; Bảng đính kèm 2,
    “2 (2) chữ viết tắt chỉ dùng trong nước”, ホレ và ラタ; điều 29, khoản 3.
  - [官報 号外第126号 (Công báo, số phụ trương 126, ngày 30 tháng 11 năm 1950)](https://dl.ndl.go.jp/pid/2963714/1/33), Cục In
    ấn, Bộ Tài chính — National Diet Library Digital Collections: Quy tắc như khi được ban hành, với 「和欧文切替符号」 ツツ trong
    Bảng đính kèm 2 (tr. 42); bảng 和文 (tr. 32–33) giống bảng ngày nay.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Unicode Consortium: 30AC KATAKANA LETTER GA, được phân tách thành 30AB (カ) và 3099 (dấu hữu thanh).

### Tiếng Trung (Giản thể và Phồn thể)

- **Bảng** — mỗi chữ Hán được gửi bằng bốn chữ số của số hiệu của nó trong một sách mã điện báo, thành một từ riêng:
  điện báo đi và đến Trung Quốc có thể được viết thành các nhóm bốn chữ số (Thể lệ Điện báo của ITU, 1958, số 142). Có
  hai cuốn sách, nên có hai ngôn ngữ: **Tiếng Trung (Giản thể)** đọc theo 「标准电码本（修订本）」 (人民邮电出版社, 1983; 7.078 chữ), và
  **Tiếng Trung (Phồn thể)** theo 「電碼新編」 (1976; 9.026 chữ). Trang bằng `zh-hans` bắt đầu với cuốn thứ nhất, trang bằng
  `zh-hant` với cuốn thứ hai.
- **Nguồn gốc các số hiệu** — các thuộc tính kMainlandTelegraph và kTaiwanTelegraph của Unicode Han Database: thuộc tính
  Provisional (tạm thời), được lấy từ một bảng chuyển đổi năm 1984, và được hiệu đính theo hai cuốn sách vào năm 2018.
  61 ô của 電碼新編 được đọc theo tự dạng mà các bảng đối chiếu CNS 11643 ngày nay ghi ở đó (爲 thành 為); tự dạng in trong
  sách cũng được gửi bằng cùng số hiệu. Bảng được tạo bởi `scripts/make-codebooks.mjs`, không viết tay.
- **Do công cụ quyết định**
  - Chữ cái Latinh, chữ số và dấu câu là của mã quốc tế. 。 được gửi thành dấu chấm, 、 thành dấu phẩy, 「」『』 thành dấu
    ngoặc kép. Các tín hiệu ba chữ cái của sách, số hiệu của sách cho các ký tự không phải chữ Hán, và chữ số rút gọn
    của ITU không được dùng.
  - Ký tự không có trong sách thành `#`; tự dạng giản thể và phồn thể không được đổi cho nhau — viết văn bản mà cuốn
    sách kia đọc được tốt hơn sẽ đổi ngôn ngữ sang cuốn đó.
  - Khi đọc lại, một từ chỉ gồm bốn chữ số là chữ ứng với số hiệu đó trong sách, và các chữ Hán được viết liền nhau. Một
    số bốn chữ số trong văn bản cũng được đọc lại thành một chữ.
  - Chữ Hán cũng là chữ của tiếng Nhật và tiếng Hàn: khi ngôn ngữ mã Morse là tiếng Nhật hoặc tiếng Hàn, hoặc văn bản có
    kana hay Hangul, chữ Hán không được đổi thành số hiệu (`#`). Ở ngôn ngữ khác, viết chữ Hán sẽ đổi ngôn ngữ sang
    tiếng Trung.
  - Hai cuốn sách nằm trong một tệp riêng khoảng 60 kB, được tải vào lần đầu một ngôn ngữ tiếng Trung được chọn, chữ Hán
    được viết, hoặc một trang tiếng Trung của phần hướng dẫn được mở; trước đó, chữ Hán hiện thành `#`.
- **Nguồn**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — Thư viện & Lưu trữ ITU: điều 19, số 142, các nhóm bốn chữ số trong điện báo xuất phát từ hoặc gửi đến
    Trung Quốc; điều 16, số 124–126, chữ số và các tín hiệu chữ số rút gọn.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Unicode Consortium, 2026: kMainlandTelegraph và kTaiwanTelegraph, số hiệu của từng chữ.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Unicode
    Consortium, 2026: mô tả của cả hai thuộc tính — Provisional, được lấy từ một bảng chuyển đổi năm 1984 (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung, tài
    liệu L2/18-096 của Ủy ban Kỹ thuật Unicode, 2018, và
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    các giá trị được hiệu đính theo hai cuốn sách, kèm ảnh chụp các trang sách.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社, 1983 — bản ghi thư
    mục của Thư viện Quốc hội Nhật Bản (National Diet Library).
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Bộ Kỹ thuật số), 2026 — dữ
    liệu mở theo Open Government Data License, version 1.0: các tự dạng được ghi ngày nay ở các ô 0000–7902.

### Tiếng Nga

- **Bảng** — 31 chữ cái tiếng Nga trong 「Методические указания по вопросам международной авиационной электросвязи」
  (1974) của Bộ Hàng không Dân dụng Liên Xô, Phụ lục 4. Không tìm thấy bảng mã Morse chữ Kirin nào trong các luật đang
  có hiệu lực của Nga: quy tắc môn thể thao vô tuyến điện (2022) của Bộ Thể thao định nghĩa mã Morse là ITU-R M.1677-1
  và không đưa ra bảng nào cho chữ Kirin. Chữ số và dấu câu là của mã quốc tế; các dấu câu mà bản chỉ dẫn ghi là “chỉ
  dùng ở Liên Xô” (dấu chấm `......`, dấu phẩy `.-.-.-` và các dấu khác) không được dùng, vì quy tắc ngày nay định nghĩa
  mã Morse là mã quốc tế.
- **Do công cụ quyết định**
  - Ъ không có trong bản chỉ dẫn: tín hiệu của nó là `.--.-.`, như giáo trình hải quân Liên Xô của S. N. Arkhipov (1949)
    và TM 11-459 (1943) của Bộ Chiến tranh Hoa Kỳ đều ghi — chính là @ của mã quốc tế, vì vậy trong tiếng Nga @ được gửi
    bằng cách chuyển sang chữ Latinh.
  - Ё được gửi thành Е.
  - Ở chỗ văn bản chuyển giữa chữ Kirin và chữ Latinh, tín hiệu bắt đầu `-.-.-` được gửi, như trong tiếng Hàn — các tài
    liệu không đưa ra tín hiệu chuyển bảng nào.
  - Các phím theo bàn phím ЙЦУКЕН.
  - Trang của phần hướng dẫn trình bày lịch sử của bảng, từ sắc lệnh năm 1856 (Toàn tập luật lệ, số 30631) và bảng của
    sắc lệnh đó.
- **Nguồn**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Bộ Hàng không Dân dụng Liên Xô, 1974 — bản quét trên Internet Archive: Phụ lục 4, “Сигналы международного кода
    Морзе” (tr. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349) và
    [отд. 2](https://elib.shpl.ru/ru/nodes/350), Đế quốc Nga, 1856 — thư viện điện tử của Thư viện Lịch sử Công cộng
    Quốc gia Nga: số 30631 ngày 21 tháng 6 năm 1856 (tr. 366) và bảng của nó (tr. 204).
  - [Правила вида спорта «радиоспорт» (Quy tắc môn thể thao vô tuyến điện)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    lệnh số 230 ngày 28 tháng 3 năm 2022 của Bộ Thể thao Nga: 1.24, định nghĩa mã Morse; 18.1.2.4, thời lượng;
    18.2.4.29, bức điện bằng chữ Kirin.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Bộ Chiến tranh Hoa Kỳ, 1943 — govinfo.gov: Phụ lục VII, 2 “Russian Morse characters” (tr. 71), Ъ.
  - [Наблюдение и связь на военном корабле (xuất bản lần thứ 3)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Nhà xuất bản Quân sự của Bộ Các lực lượng Vũ trang Liên Xô, 1949 — bản quét trên Internet Archive:
    Phụ lục II, “Азбука Морзе” (tr. 89), Ъ.

### Tiếng Ả Rập

- **Bảng** — không tìm thấy bảng nào do một nước Ả Rập hay ITU công bố, nên công cụ đọc theo bảng trong TM 11-459 (1943)
  của Bộ Chiến tranh Hoa Kỳ, Phụ lục VII 3: 28 chữ cái và ء. Cùng hình vẽ đó được in trong cùng năm trên QST, tạp chí
  của American Radio Relay League, trong một bài báo nói rằng bảng này có từ nhân viên điện báo của một trạm điện báo ở
  Thượng Ai Cập năm 1936 — hai bản in của một bảng, không phải hai bảng xác nhận lẫn nhau. Tám chữ cái của bảng khớp với
  một bài báo năm 1936 về hệ thống được dùng ở Ai Cập và Sudan. Cả hai bản in đều vẽ ô `...-` thiếu dấu chấm của ض; QST
  đã đính chính vào tháng 3 năm 1943, và công cụ viết ض.
- **Do công cụ quyết định**
  - Chữ không có trong bảng được gửi thành chữ nền mà nó được viết lên: ة thành ه, أ إ آ ٱ thành ا, ؤ thành و, ئ ى thành
    ي (ى của bảng được viết là ي). Nguyên âm ngắn và tatweel ـ không được gửi, như QST viết.
  - Chữ số Ả Rập-Ấn và chữ số Ả Rập-Ấn phương Đông được gửi thành 0–9, và ، ؟ thành dấu phẩy và dấu hỏi của mã quốc tế;
    ؛ thành `#`.
  - Ở chỗ văn bản chuyển giữa chữ Ả Rập và chữ Latinh, `-.-.-` được gửi, như trong tiếng Hàn.
  - Các phím theo bàn phím tiếng Ả Rập. Ô Text lấy hướng viết của chữ cái đầu tiên được viết.
- **Nguồn**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Bộ Chiến tranh Hoa Kỳ, 1943 — govinfo.gov: Phụ lục VII, 3 “Arabic Morse characters” (tr. 72).
  - [QST, tháng 1 năm 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — bản quét
    trên Internet Archive: W. H. Worrell, “The Arabic Telegraphic Alphabet” (tr. 34), và phần giới thiệu tác giả (tr.
    16).
  - [QST, tháng 3 năm 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: “Feed Back” (tr. 90), dấu chấm bị
    thiếu trên chữ cái của ḍ.
  - [Bantu Studies, tập 10, số 1 (tháng 3 năm 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N.
    Tucker, “African Alphabets and the Telegraph Problem” — một bài báo trên tạp chí học thuật: tr. 67–68, tám chữ cái
    của hệ thống gửi tiếng Ả Rập ở Ai Cập và Sudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: chỉ có chữ cái
    Latinh, chữ số và dấu câu, kể cả bản tiếng Ả Rập của Khuyến nghị.

### Tiếng Thái

- **Bảng** — không tìm thấy bảng nào do luật của Thái Lan hay NBTC công bố, nên công cụ đọc theo bảng trong 「หนังสือคู่มือ
  ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) của Hải quân Hoàng gia Thái Lan, mục 203.2. Ở những chỗ 「ตำราวิชาปฏิบัติการสื่อสาร」 (2024)
  của Không quân Hoàng gia Thái Lan và Bách khoa toàn thư Thái Lan dành cho thanh thiếu niên (tập 7) cùng khác với bảng
  đó, công cụ theo hai nguồn này: ็ là `---..` (hải quân ghi `.-.-`, tín hiệu của แ), ๆ là `---.-` và ฯลฯ là `-.---` (hải
  quân ghi hai tín hiệu này ngược lại).
- **Do công cụ quyết định**
  - Các chữ trong cùng một ô dùng chung tín hiệu của ô và được đọc lại thành chữ đầu tiên của ô (ฆ thành ค, ไ thành ใ). ั้
    và ฯลฯ mỗi thứ là một tín hiệu. ฃ ฅ ๅ, không có trong bảng, được gửi thành ข ค า, những chữ có cùng âm, và ฤา thành
    ฤ và า. Chữ số Thái được gửi thành 0–9. Các ký tự được gửi theo thứ tự viết.
  - ๊ có tín hiệu của chữ số 7 và ็ có tín hiệu của 8: ๊ chỉ được đọc là chính nó khi đứng ngay sau một phụ âm hoặc một
    nguyên âm viết ở trên hay ở dưới, và ็ chỉ khi đứng ngay sau một phụ âm; số 7 hay 8 ở những vị trí đó được gửi bằng
    cách chuyển sang chữ Latinh.
  - Khoảng cách giữa các từ tiếng Thái được gửi thành ký hiệu khoảng cách của bảng, `.--.--` (2.8.2); `.-..--`, tín hiệu
    mà không quân ghi, cũng được đọc là khoảng cách.
  - Ở chỗ văn bản chuyển sang chữ Latinh, EG EG được gửi, và ท ท ở chỗ chuyển ngược lại (mục 2.7 của sổ tay, dành cho
    văn bản bức điện của chính hải quân), cách nhau một khoảng cách chữ cái: `. --. . --.`, `-..-- -..--`. EG EG chỉ
    được đọc là tín hiệu chuyển khi đang đọc tiếng Thái, và ท ท chỉ khi đang đọc mã quốc tế. Dùng chúng trong mọi văn
    bản là lựa chọn riêng của công cụ.
  - Các phím phụ âm được xếp theo thứ tự từ ก đến ฮ.
- **Nguồn**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Hải quân Hoàng gia Thái Lan, Cục Thông
    tin và Công nghệ Thông tin Hải quân, 2012: 203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (tr. 39–42) — bảng, chữ số, bức điện
    hỗn hợp, thời lượng, ký hiệu khoảng cách.
  - [ยุคแรก (Thời kỳ đầu)](https://www.ncit.navy.mi.th/The-first-era), Hải quân Hoàng gia Thái Lan, Cục Thông tin và Công
    nghệ Thông tin Hải quân: mã Morse tiếng Thái được dùng chính thức từ ngày 1 tháng 11 năm 1912 (Phật lịch 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Không quân Hoàng gia Thái Lan, Cục Thông tin và Điện tử, 2024: “ประมวลสัญญาณมอร์สไทย” (tr. 27–29) — tín hiệu của ็, ั้,
    ๆ, ฯลฯ và ký hiệu khoảng cách.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Quỹ Bách khoa toàn thư Thái Lan
    dành cho thanh thiếu niên — một bộ bách khoa toàn thư được biên soạn theo lệnh của nhà vua, không phải quy định hay
    cẩm nang: “โทรคมนาคม (ภาคแรก)”, tr. 269, bảng mã Morse điện báo tiếng Thái được dùng lần đầu ngày 1 tháng 11 năm
    1912 và ghi chú của bảng.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: chữ số và dấu câu.

### Tiếng Việt

- **Bảng** — không có bảng mã Morse cho chữ cái tiếng Việt. Các chữ cái có dấu và các thanh điệu được viết ra bằng các
  chữ cái A–Z — theo cách viết điện báo ở điều 30 của điều lệ ban hành kèm Nghị định số 44-CP (1961) của Hội đồng Chính
  phủ — rồi gửi bằng mã quốc tế: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; các thanh sắc S, huyền F, hỏi R,
  ngã X, nặng J. Nghị định này chỉ được đọc qua bản chép lại của một cơ sở dữ liệu pháp luật tư nhân, và phần hướng dẫn
  có nói rõ điều đó.
- **Do công cụ quyết định** (điều 30 không nói đến)
  - Chữ cái của thanh điệu được đặt ở cuối từ — một chuỗi chữ cái Latinh liền nhau (Hoàng thành HOANGF); mỗi phần của
    một từ có gạch nối được tính riêng; hai dấu thanh trong một từ được đặt lần lượt nối tiếp nhau (Hànội thành
    HANOOIFJ). Việt Nam được gửi thành VIEETJ NAM, Đức thành DWCS, người thành NGWOIF.
  - Văn bản không có dấu tiếng Việt nào được gửi như đã viết (d thành D). Văn bản có dù chỉ một dấu thì mọi chữ d đều
    được gửi thành Z — kể cả trong từ của ngôn ngữ khác xen vào.
  - Cách viết này chỉ được dùng khi ngôn ngữ mã Morse là tiếng Việt; khi đó, dấu trên một nguyên âm được hiểu theo tiếng
    Việt (É là E và S). Ở ngôn ngữ khác, chữ cái tiếng Việt được gửi thành chữ cái không dấu, và văn bản tiếng Việt
    không làm đổi ngôn ngữ.
  - Khi đọc lại, cách viết được giữ nguyên (VIEETJ): không có tài liệu nào đưa ra quy tắc để đặt lại dấu. Các phím là
    phím của mã quốc tế.
- **Nguồn**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Hội đồng Chính phủ, được thay thế năm 1973 — theo bản chép lại của cơ sở dữ liệu pháp luật tư nhân caselaw.vn: điều
    30 của điều lệ, các chữ cái dùng thay cho dấu.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Hội đồng Chính phủ — theo bản chép lại của caselaw.vn: điều 2, điều thay thế điều lệ năm 1961; điều 32 của điều lệ
    điện báo, “phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: chữ cái, chữ số, dấu
    câu và thời lượng.

### Các ngôn ngữ dùng chữ Latinh

Tiếng Tây Ban Nha, tiếng Bồ Đào Nha, tiếng Đức, tiếng Hà Lan, tiếng Thụy Điển, tiếng Ba Lan, tiếng Pháp và tiếng Thổ Nhĩ
Kỳ đọc theo mã quốc tế, cùng những chữ cái riêng của mình mà có tài liệu đưa ra tín hiệu. Các trang của chúng có chung
những điểm sau:

- **Các chữ cái tùy chọn** — số 131 của Thể lệ Điện báo của ITU (Genève, 1958) cho phép dùng những chữ cái này “trong
  quan hệ giữa các nước chấp nhận chúng”: ä hoặc æ `.-.-`, á hoặc å `.--.-`, ch `----`, ñ `--.--`, ö hoặc ø `---.`, ü
  `..--`. Trong thể lệ Brussels năm 1928, chúng nằm trong bảng chữ cái; Khuyến nghị F.1 của CCITT (1980) là tài liệu mới
  nhất của ITU được tìm thấy có ghi chúng; ITU-R M.1677-1 không có chữ nào trong số đó, chỉ có É. Tín hiệu của chúng
  không phải tín hiệu của chữ cái quốc tế nào, nên chúng được đọc lại theo ngôn ngữ được chọn: `---.` là Ö trong tiếng
  Đức và Ó trong tiếng Ba Lan.
- **CH** — c và h được gửi thành một tín hiệu. ch trong ô Text được gửi thành c và h (nên “ch” trong tiếng Anh vẫn là
  hai chữ cái), và `----` được đọc lại thành CH.
- **Chữ cái mà bảng không có** được gửi không có dấu và được tính là đã đọc lại được — Ó viết trong tiếng Tây Ban Nha
  được gửi thành O dù tiếng Ba Lan có tín hiệu cho nó, và không đổi ngôn ngữ sang tiếng Ba Lan. Chỉ một chữ cái là chữ
  cái riêng, không phải chữ cái mang dấu (Ł, Æ, Ø), mới làm đổi ngôn ngữ. Đây là lựa chọn riêng của công cụ; căn cứ gần
  nhất là quy tắc điện báo năm 1931 của Ba Lan (§ 88), điều lệ bưu chính và viễn thông năm 1951 của Brazil (điều 161) và
  thể lệ năm 1958 của ITU (số 89).
- **Phím** — các chữ cái riêng của một ngôn ngữ nằm ở vị trí mà bàn phím của ngôn ngữ đó đặt chúng (Ü Ö Ä của bàn phím
  QWERTZ tiếng Đức, AZERTY cho tiếng Pháp, Ñ của tiếng Tây Ban Nha, Å Ö Ä của tiếng Thụy Điển, Ü Ş Ö của bàn phím Q
  tiếng Thổ Nhĩ Kỳ); các chữ cái mà bàn phím không có được xếp sau hàng chữ cái cuối cùng, và tiếng Ba Lan có chín chữ
  cái của mình trên một hàng.
- **Nguồn chung**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — Thư viện & Lưu trữ ITU: điều 16, số 131 (tr. 21); số 89 (tr. 15), chữ e có dấu trên máy điện báo in chữ.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Văn phòng Liên minh Điện báo Quốc tế (Berne), 1928: mục A, “Signaux du code Morse” (tr. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, “Transmission of accented letters (other than e)” (tr. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: chữ cái a–z và chữ e
    có dấu; chữ số, dấu câu và thời lượng.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 số 36 mục 275 — cơ sở dữ liệu văn bản pháp luật của Sejm: § 88, chữ cái Latinh có dấu, được bỏ
    dấu ở nơi khó gửi dấu.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    điều lệ các dịch vụ bưu chính và viễn thông của Brazil, bị bãi bỏ năm 1979 — Phủ Tổng thống Brazil: điều 161, các
    chữ cái của một bức điện là A đến Z; các dấu mà thiết bị không tái hiện được thì bỏ đi (§ 1).

#### Tiếng Tây Ban Nha

Á Ñ Ü CH, theo số 131. Í Ó Ú được gửi thành I O U. ¿ và ¡ không được gửi: không bảng nào có chúng, và dấu ? hay ! ở cuối
câu đã nói lên điều tương tự (bản thân dấu !, thứ mà mã quốc tế không có, thành `#`).

#### Tiếng Bồ Đào Nha

Á, theo số 131. Ç Ã Õ không được thêm vào: nghị định số 4.053 năm 1901 của Brazil đưa ra tín hiệu dùng trong nước cho ç
và ão, nhưng điều lệ năm 1951 của Brazil cho bỏ dấu, còn điều lệ năm 1922 của Bồ Đào Nha chỉ cho phép các tín hiệu của
dịch vụ quốc tế.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Bộ Giao thông Liên lạc Bồ Đào Nha, Diário do Governo, ngày 30 tháng 11 năm 1960: số 131 (tr. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), sắc lệnh của
  Tổng thống Brazil — cổng thông tin pháp luật của Thượng viện Liên bang (bảng được đọc trên bản quét của tuyển tập luật
  năm 1901, phần II, tr. 677): điều 138, “No serviço interior tem mais”, ç và ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Bộ Thương mại và Giao thông
  Liên lạc Bồ Đào Nha, Diário do Govêrno: điều 195 (tr. 280), chỉ các tín hiệu được phép cho dịch vụ quốc tế.

#### Tiếng Đức

Ä Ö Ü CH, theo số 131; Æ Ø được gửi bằng tín hiệu của Ä Ö và đọc lại thành Ä Ö. ß được gửi thành ss — § 25 E2 của quy
tắc chính thức về chính tả tiếng Đức, cho trường hợp không có ß.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Hội đồng Chính tả tiếng Đức — bản của Bộ Giáo dục bang Niedersachsen: § 25 E2 và E3.

#### Tiếng Hà Lan

Ä Ö Ü, theo số 131; Æ Ø được gửi bằng tín hiệu của Ä Ö và đọc lại thành Ä Ö. Ë Ï được gửi thành E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Vương quốc Hà Lan, 1959: số 131 (tr. 211), bản gốc tiếng Pháp và bản dịch tiếng Hà Lan.

#### Tiếng Thụy Điển

Å Ä Ö, theo số 131; Æ Ø được gửi bằng tín hiệu của Ä Ö và đọc lại thành Ä Ö.

#### Tiếng Thổ Nhĩ Kỳ

Ö Ü theo số 131, và Ş `----` theo các mô-đun dành cho trường dạy nghề của Bộ Giáo dục Quốc gia (2012, 2015) — tín hiệu
của CH trong số 131, thứ mà tiếng Thổ Nhĩ Kỳ không dùng. Ø được gửi bằng tín hiệu của Ö. Ç và Ğ, những chữ không tìm
thấy tín hiệu, được gửi không có dấu; ı và İ được gửi thành I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), công báo của Türkiye: số
  131 (tr. 11), bằng tiếng Thổ Nhĩ Kỳ bên cạnh văn bản tiếng Pháp.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Bộ Giáo dục Quốc gia, Ankara, 2012: tr. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; tr. 6, hình 1.2
  “Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf), Bộ Giáo
  dục Quốc gia, Ankara, 2015: hình 2.2 “Mors alfabesi”, cùng bảng đó.

#### Tiếng Ba Lan

Chín chữ cái trong lệnh năm 1919 của Bộ Bưu chính và Điện báo (Ą Ć Ę Ł Ń Ó Ś Ź Ż), cùng CH và Ü như trong 37 tín hiệu
của sổ tay do Sở Bưu chính và Điện báo soạn (khoảng năm 1929); Ä É Ö dùng chung ô với Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Bộ Bưu chính và Điện báo Ba Lan, ngày 12 tháng 9 năm 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 số
  14, Polona: mục 4 (tr. 7), tín hiệu của chín chữ cái, dùng cho liên lạc trong nước.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Sở Bưu chính và Điện báo Warszawa, khoảng năm 1929 — Polona: tr. 7, lệnh năm 1919; tr. 9, bảng chữ cái Ba
  Lan-Latinh gồm 37 tín hiệu.

#### Tiếng Pháp

Không tìm thấy tài liệu nào được xuất bản ở Pháp đưa ra tín hiệu cho à và ç, nên công cụ đọc theo “Alfabet francuski”
trong bản chỉ dẫn về gửi và nhận mã Morse (1928) của Bộ Quân vụ Ba Lan, § 6: À Ç É — giống với hai cẩm nang của một nhà
xuất bản quân sự Pháp — và Ü CH theo số 131. Â, chữ mà bản chỉ dẫn đặt trong ô của À, được gửi bằng tín hiệu của À, và È
Ê bằng tín hiệu của É; khi đọc lại, một ô là chữ đầu tiên của nó (TRÈS được đọc lại thành TRÉS). Ë Î Ï Ô Ù Û Ÿ được gửi
không có dấu, và Œ thành OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Bộ Quân vụ Ba Lan, Warszawa, 1928 — Polona: § 6 “Znaki Morse'a wg. kolejności alfabetycznej” (tr. 6–7), cột “Alfabet
  francuski”.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — bản quét trên Internet Archive: “Suppléments. I. Signaux Morse”
  (tr. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert và Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — bản quét trên Internet Archive: “4° Lettres avec
  accent ou signe” (tr. 5), ä, à, ç, é, ö, ü.

### Đọc theo mã quốc tế

- **Tiếng Ý và tiếng Indonesia** — không tìm thấy tài liệu nào đưa ra tín hiệu cho các chữ cái có dấu của hai ngôn ngữ
  này; chúng đọc theo mã quốc tế, và các chữ cái của chúng được gửi không có dấu.
- **Tiếng Hindi** — ngành điện báo của Ấn Độ đưa mã Morse tiếng Hindi vào sử dụng từ năm 1949, nhưng không tìm thấy bảng
  nào do ngành này công bố; bảng duy nhất tìm được nằm trong một bài báo của một nhà ngôn ngữ học (A. R. Kelkar, 1969),
  không kèm quy tắc để đọc lại. Tiếng Hindi đọc theo mã quốc tế.

## Dùng thử

Morse Code Translator chạy trên [hobbyworker.me](https://hobbyworker.me/vi/services/morse-code-translator/).

## Yêu cầu

- Trình duyệt phiên bản mới: Chrome hoặc Edge 123 trở lên, Safari 17.5 trở lên, Firefox 125 trở lên — những phiên bản
  đầu tiên có mọi thứ mà công cụ dùng (CSS `light-dark()`, `Intl.Segmenter`), theo dữ liệu tương thích của MDN. Công cụ
  đã được thử trên Chrome chạy trên macOS.
- Âm thanh được tạo bằng Web Audio API và chỉ bắt đầu sau một lần nhấn, theo yêu cầu của trình duyệt.
- Micrô cần một trang an toàn (HTTPS, hoặc `localhost`) và sự cho phép của người truy cập; bên trong một `<iframe>`,
  khung phải cho phép micrô (`allow="microphone"`). Công cụ đọc âm thanh từ micrô bằng một `AudioWorklet` được tải từ
  một địa chỉ `blob:`.
- Không kết nối tới đâu cả: công cụ không gửi yêu cầu nào ngoài việc tải các tệp của chính nó — module và các chunk của
  nó, từ thư mục chứa module. Content Security Policy phải cho phép các tệp đó và worklet của micrô
  (`script-src 'self' blob:`) cùng các style mà phần tử đặt vào shadow root của chính nó (`style-src 'unsafe-inline'`).

## Build

```sh
npm install
npm run dev     # trang demo ở cổng 5198, có nút chuyển ngôn ngữ, chủ đề và chiều rộng
npm test        # kiểm thử đơn vị (Vitest)
npm run check   # định dạng, kiểu, và phần kiểm tra rằng mọi import đều hướng vào trong
npm run build   # dist/morse-code-translator.js, các chunk của nó và THIRD_PARTY_LICENSES.txt
```

Việc build và kiểm thử đã được kiểm tra với Node.js 24.

`dist/morse-code-translator.js` là một ES module có kèm Svelte và đăng ký `<morse-code-translator>` khi được tải. Bên
cạnh nó là các tệp được tải khi cần: chuỗi giao diện và phần hướng dẫn của từng ngôn ngữ
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) và hai sách mã tiếng Trung
(`morse-code-translator-codebook-tables-….js`). Hãy để tất cả trong cùng một thư mục, và phát hành
`THIRD_PARTY_LICENSES.txt` cùng với chúng.

Các sách mã trong `src/data/codebook-tables.ts` được tạo ra, không viết tay:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` viết lại chúng từ `Unihan_OtherMappings.txt` (trong
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) và các bảng đối chiếu CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Cách dùng

1. **Translate**, tab đầu tiên: gõ vào ô **Text** và mã Morse sẽ hiện ra trong ô **Morse code**, hoặc nhập mã Morse vào
   ô của nó và văn bản sẽ hiện ra.
2. Dưới ô Text, **Morse code language** cho biết mã Morse được đọc lại theo bảng nào. Chọn ngôn ngữ khác để đọc lại ô
   Morse code theo ngôn ngữ đó; dòng bên dưới nêu nguồn của bảng, và nhấn vào dòng đó sẽ mở trang của ngôn ngữ ấy trong
   phần hướng dẫn.
3. Dưới ô Morse code, chọn **Notation** và **Playback speed**, nhấn **Play** để nghe và **WAV** để lưu.
4. Bên dưới hai ô, chọn một cách nhập mã Morse: **Keys**, **Telegraph key**, **Audio file** hoặc **Microphone**. Mỗi
   cách đều đưa những gì nó đọc được vào cuối ô Morse code. Tùy chọn của từng cách nằm phía trên nó:
   **What the keys hold**, **Telegraph key speed**, và **Listening speed** của micrô.
5. **Layout**, ở trên cùng, đặt hai ô cạnh nhau hoặc chồng lên nhau.
6. **Guide**, tab thứ hai, liệt kê các ngôn ngữ và hiển thị trang của ngôn ngữ được chọn — là ngôn ngữ đang được dùng để
   đọc khi tab được mở. Rời tab Translate sẽ dừng âm thanh và micrô.

## Dùng trong trang web

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

Phần tử không có thuộc tính riêng nào.

- Ngôn ngữ là `lang` của phần tử hoặc của phần tử tổ tiên gần nhất — thường là `<html lang>` — và thay đổi theo nó. Chỉ
  khi không phần tử nào khai báo ngôn ngữ thì ngôn ngữ của trình duyệt mới được dùng. Các ngôn ngữ là `en` `ko` `ja`
  `zh-hans` `zh-hant` `id` `es` (Tây Ban Nha) `es-419` (Mỹ Latinh) `fr` `pt` (Bồ Đào Nha) `pt-br` (Brazil) `vi` `de`
  `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`; các thẻ như `zh-TW` hay `pt-BR` được ánh xạ sang ngôn ngữ tương ứng.
  Giao diện và phần hướng dẫn có sẵn bằng từng ngôn ngữ đó, và ngôn ngữ của trang cũng quyết định ngôn ngữ mã Morse ban
  đầu. Với tiếng Ả Rập, công cụ được bố trí từ phải sang trái, còn mã Morse vẫn giữ chiều từ trái sang phải.
- Sáng hay tối là do `color-scheme` của CSS quyết định, mặc định theo thiết lập của thiết bị. Để theo chế độ tối của
  trang, hãy đặt `color-scheme` cho phần tử: `morse-code-translator { color-scheme: inherit; }` lấy giá trị của trang,
  hoặc `morse-code-translator { color-scheme: dark; }` trong lúc trang đang ở chế độ tối.
- Phần tử lấp đầy chiều rộng mà phần tử chứa nó cấp cho và tự sắp xếp lại khi chiều rộng đó hẹp.
- Không có gì được lưu lại: không `localStorage`, không cookie, không có gì trong địa chỉ trang. Những gì được gõ, các
  tệp âm thanh được chọn và những gì micrô nghe được chỉ ở lại trong trang cho đến khi trang được đóng, và các tùy chọn
  trở về giá trị ban đầu.
- Những gì khách truy cập làm được gửi đi dưới dạng sự kiện `morse-code-translator` có bubbling và composed. `detail`
  của nó chứa loại, ngôn ngữ, tốc độ và kết quả, không bao giờ chứa văn bản hay mã Morse đã viết, âm thanh, tên hay nội
  dung của tệp, hoặc những gì micrô nghe được. Việc gõ, việc nhập bằng phím và các thanh trượt tốc độ được gửi khi chúng
  đứng yên 1,5 giây:

  | `detail.type` | Gửi khi                                                                                                                     | Các trường khác                                                                                                                                                                                                 |
  | ------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | Ô Text hoặc ô Morse code được viết vào bằng tay. Ô trống, và cùng nội dung được viết lại bằng cùng ngôn ngữ, không được gửi | `direction` (`encode`, `decode`), `language`, `result` (`ok`, hoặc `unknown` khi có thứ không có cái tương ứng)                                                                                                 |
  | `language`    | Ngôn ngữ mã Morse thay đổi                                                                                                  | `language`, `how` (`manual`, hoặc `automatic` khi nó đổi theo văn bản)                                                                                                                                          |
  | `play`        | Play được nhấn khi có thứ để phát                                                                                           | `wpm`, `result` (`playing`, hoặc `silent` khi trình duyệt không có âm thanh)                                                                                                                                    |
  | `download`    | Tệp WAV được tải xuống                                                                                                      | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                           |
  | `input`       | Mã Morse được nhập bằng phím hoặc khóa điện báo                                                                             | `way` (`keys`, `telegraph_key`), `language`, và với khóa điện báo là `wpm` như đã đọc được                                                                                                                      |
  | `recording`   | Một tệp âm thanh được đọc                                                                                                   | `result` (`read`, `no_tone`, `unreadable`), `wpm` khi đọc được, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                  |
  | `microphone`  | Micrô bắt đầu hoặc dừng                                                                                                     | `action` (`start`, `stop`); khi bắt đầu có `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`), khi dừng có `wpm` (`null` khi không nghe được gì)                                               |
  | `setting`     | Một tùy chọn được chọn, hoặc một tốc độ được đặt                                                                            | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) cùng `value`, là id của lựa chọn ở dạng snake case như `text_over_morse`; hoặc `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) cùng `wpm` |
  | `tab`         | Một tab được chọn                                                                                                           | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                              |
  | `explain`     | Trang của một ngôn ngữ trong phần hướng dẫn được chọn                                                                       | `language`, `from` (`list`, hoặc `basis` cho dòng bên dưới ngôn ngữ mã Morse)                                                                                                                                   |

  `language` là `international` hoặc mã của ngôn ngữ: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de`
  `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` và các kiểu `Locale`, `LanguageTag`, `TranslatorEvent` được export.

Một bản build riêng có thể thêm hai phần vào công cụ. `buttonRowItem()` trả về một component Svelte được vẽ ở cuối hàng
các cách nhập mã Morse, còn `footer()` trả về một component được vẽ ở dưới cùng; mỗi component nhận ngôn ngữ đang hiển
thị (`{ language }`, kiểu `PartProps`) và nằm bên trong shadow root của công cụ, dùng màu của công cụ (các custom
property `--mct-*`):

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

`src/app/index.ts` không đăng ký gì, nên lớp con có thể lấy tên `morse-code-translator`. Mã nguồn được viết với các
alias đường dẫn đặt trong `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`), và tải các chunk của nó bằng
`import()` từ bên cạnh module; bản build biên dịch mã nguồn này cần các alias đó.

## Cấu trúc

```
src/
├── domain/         các bảng và quy tắc của từng ngôn ngữ, chuyển văn bản thành mã Morse và ngược lại, thời lượng, tìm âm và tốc độ trong âm thanh, tạo tệp WAV (không có nhập xuất)
├── data/           âm thanh, micrô, tệp âm thanh và tải xuống, bộ hẹn giờ, ngôn ngữ của trang, các sách mã
├── presentation/   những gì giao diện vẽ: các ô, các lựa chọn, các phím, khóa điện báo, tệp âm thanh, micrô, việc phát, phần hướng dẫn
├── ui/             giao diện (Svelte), chuỗi giao diện (words/) và các trang của phần hướng dẫn (explain/)
└── app/            phần tử <morse-code-translator> — index.ts là API công khai và không đăng ký gì, main.ts là điểm vào của bundle
tests/              Vitest — các bảng và quy tắc của từng ngôn ngữ, thời lượng, âm và tốc độ đọc từ âm thanh (các tệp công cụ lưu được đọc lại), tệp WAV, các ô, các phím và các cách nhập, phần hướng dẫn
scripts/            make-codebooks.mjs, tạo các sách mã, và phần kiểm tra rằng mọi import đều hướng vào trong: ui → presentation → domain ← data
licenses/           thông báo về dữ liệu của các sách mã (Unicode, CNS 11643), và CC BY-SA 4.0
docs/               các README này
index.html          trang demo
```

Chỉ `ui` và `app` import Svelte; `npm run check` đảm bảo điều đó. Chuỗi giao diện của mọi ngôn ngữ có cùng khóa với
tiếng Anh; trình kiểm tra kiểu đảm bảo điều này.

## Hạn chế

- Một số bức điện nghe giống hệt nhau ở các tốc độ khác nhau, nên không cách đọc âm thanh nào phân biệt được chúng: TTT
  ở 40 từ mỗi phút là S ở 13⅓, và TTTTT ở 15 là chữ số 5 ở 5. Tệp mà mọi tín hiệu đều cùng một độ dài được đọc ở tốc độ
  gần 20 từ mỗi phút hơn — hãy sửa ô nếu công cụ đoán sai.
- Micrô nghe mỗi lần một âm, và tiếng ồn, các âm khác hay bàn tay gõ không đều khiến nó đọc sai. Micrô đã được thử với
  micrô thật, và trên Chrome và Safari với các bản ghi được đưa vào thay cho micrô; chưa thử với máy vô tuyến.
- Khi đọc lại, mã Morse ra chữ in hoa, theo một ngôn ngữ. Hai hệ chữ không có tín hiệu chuyển giữa chúng (chẳng hạn
  Hangul và kana) được đọc lại theo một ngôn ngữ, và công cụ có báo điều này.
- Tiếng Việt được đọc lại theo cách viết điện báo (VIEETJ), không có dấu. Một ô gồm nhiều chữ được đọc lại thành chữ đầu
  tiên của ô (ไ của tiếng Thái thành ใ, È của tiếng Pháp thành É).
- Các ký tự mà không bảng nào có thành `#`, trong đó có các dấu câu ngoài tiêu chuẩn mà một số điện báo viên gửi (`!`,
  `&`).
- Cao độ và âm lượng của âm là cố định (600 Hz).

## Giấy phép

MIT — xem [LICENSE](../LICENSE). Số hiệu của hai sách mã tiếng Trung trong `src/data/codebook-tables.ts`: Unicode
License v3 và Open Government Data License, version 1.0 — xem [licenses/data.txt](../licenses/data.txt). Giấy phép của
Svelte và của dữ liệu sách mã nằm trong `THIRD_PARTY_LICENSES.txt`, do quá trình build ghi ra. Biểu tượng ở đầu trang:
CC BY-SA 4.0 — xem [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
