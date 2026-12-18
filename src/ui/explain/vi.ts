import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Số 131 của Thể lệ Điện báo của ITU (Genève, 1958) cho phép dùng các chữ cái và tín hiệu sau “trong quan hệ giữa các nước chấp nhận chúng”: ä hoặc æ `.-.-`, á hoặc å `.--.-`, ch `----`, ñ `--.--`, ö hoặc ø `---.`, ü `..--`. Hai chữ cái nối bằng “hoặc” là một tín hiệu; bên nhận không thể biết chữ nào đã được gửi.",
    },
    {
        p: "Trong thể lệ Bruxelles năm 1928, các chữ cái này nằm trong bảng chữ cái Morse. Trong thể lệ Genève năm 1958, chúng dành cho các nước chấp nhận chúng, và Khuyến nghị F.1 của CCITT (1980) dùng chúng “trong các quan hệ mà việc sử dụng một số chữ cái có dấu đã được cho phép theo thỏa thuận đặc biệt giữa các Cơ quan quản lý”. Tiêu chuẩn ngày nay, ITU-R M.1677-1, không có chữ nào trong số đó, chỉ có chữ e có dấu (É). Trong các tài liệu của ITU mà công cụ tìm được, F.1 (1980) là tài liệu muộn nhất còn ghi các chữ này.",
    },
    {
        p: "Tín hiệu của chúng không trùng với chữ cái nào của mã quốc tế, nhưng công cụ đọc chúng thành chữ cái riêng của từng ngôn ngữ: `---.` là Ö trong tiếng Đức và Ó trong tiếng Ba Lan, còn `.--.-` là Á trong tiếng Tây Ban Nha và Å trong tiếng Thụy Điển. Vì vậy, khi chuyển mã Morse ngược lại thành văn bản, hãy chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH là hai chữ c và h được gửi bằng một tín hiệu. Công cụ gửi ch trong ô văn bản thành c và h — để ch trong tiếng Anh và các ngôn ngữ khác không biến thành `----` — và đọc `----` trong mã Morse thành CH. Phím CH có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”.",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Gửi một chữ cái không có tín hiệu trong bảng thành chữ cái bỏ dấu là lựa chọn riêng của công cụ. Thể lệ của ITU chỉ cho phép các chữ cái trong bảng và không nói cách gửi các chữ khác. Quy tắc điện báo năm 1931 của Ba Lan (§ 88) cho phép viết chữ Latinh có dấu trong bức điện, nhưng truyền đi không có dấu khi khó gửi; quy chế bưu chính và viễn thông năm 1951 của Brazil (Điều 161) cho bỏ dấu của chữ cái khi thiết bị không thể tái hiện; và thể lệ của ITU năm 1958 (số 89) cho gửi chữ e có dấu thành e trên máy điện báo in chữ, không phải trong mã Morse. Công cụ làm như vậy với mọi chữ cái có dấu. Một chữ cái mà bảng của ngôn ngữ đã chọn không có sẽ được gửi bỏ dấu, kể cả khi bảng của ngôn ngữ khác có tín hiệu cho nó — trong tiếng Tây Ban Nha, Ó được gửi thành O, dù tiếng Ba Lan có tín hiệu cho Ó. Một chữ cái là một chữ riêng chứ không phải một chữ được đặt dấu lên, như Ł, thì được giữ nguyên: viết chữ như vậy sẽ đổi “Ngôn ngữ mã Morse” sang một ngôn ngữ có chữ đó.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Liên minh Viễn thông Quốc tế (ITU), 1959 — Thư viện và Lưu trữ ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Điều 16, số 131 (tr. 21), chữ cái và tín hiệu giữa các nước chấp nhận chúng; số 89 (tr. 15), chữ e có dấu trên máy điện báo in chữ",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Văn phòng Liên minh Điện báo Quốc tế (Bern), 1928 — Thư viện và Lưu trữ ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Section A, “Signaux du code Morse” (tr. 41) — ä, á hoặc å, ch, é, ñ, ö, ü trong bảng chữ cái",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Ủy ban Tư vấn Quốc tế về Điện báo và Điện thoại (CCITT), 1980 — Thư viện và Lưu trữ ITU",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, “Transmission of accented letters (other than e)” (tr. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Liên minh Viễn thông Quốc tế (ITU), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Chữ cái a–z và chữ e có dấu; chữ số, dấu câu và độ dài",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Bộ trưởng Bộ Bưu chính và Điện báo Ba Lan, Dziennik Ustaw 1931 số 36 mục 275 — cơ sở dữ liệu văn bản pháp luật của Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — chữ Latinh có dấu, bỏ dấu khi khó gửi",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Sắc lệnh của Tổng thống Brazil, bị bãi bỏ năm 1979 — Phủ Tổng thống Brazil (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Điều 161 — chữ cái của bức điện là A đến Z; bỏ các dấu mà thiết bị không tái hiện được (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in Vietnamese, made from the English.
export const vi: Explanation = {
    list: "Giải thích theo ngôn ngữ",
    pages: {
        international: {
            title: "Quốc tế (Latinh)",
            summary: "Tiêu chuẩn ITU-R M.1677-1",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Khuyến nghị ITU-R M.1677-1, “International Morse code” (tháng 10 năm 2009), của Liên minh Viễn thông Quốc tế (ITU): tiêu chuẩn định nghĩa mã Morse quốc tế đang dùng ngày nay. Các chữ cái, chữ số, dấu câu và tín hiệu trong các bảng dưới đây được lấy từ mục 1.1 của khuyến nghị, và không thêm gì mà khuyến nghị không có.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Có hai cặp dùng chung một tín hiệu. Dấu nhân × được gửi thành chữ X, như khuyến nghị quy định (3.2), nên `-..-` được đọc ngược lại thành X. “Mời phát” là tín hiệu của K và được đọc ngược lại thành K.",
                },
                {
                    p: "Ký tự mà khuyến nghị không có (! & $ ; % và các ký tự khác) không được chuyển thành mã Morse; nó hiện thành `#` trong ô mã Morse. Một tín hiệu không ứng với ký tự nào hiện thành `#` trong ô văn bản.",
                },
                {
                    p: "Chữ Latinh có dấu mà khuyến nghị không có (à, ç, ñ, ö và các chữ khác) được gửi bỏ dấu, và đọc ngược lại thành chữ đó — ß thành ss (quy tắc chính tả tiếng Đức), đ thành d, œ thành o và e. Đây là lựa chọn riêng của công cụ. Chọn ở “Ngôn ngữ mã Morse” một ngôn ngữ có tín hiệu cho chữ đó (tiếng Đức, tiếng Tây Ban Nha, tiếng Ba Lan và các ngôn ngữ khác) thì chữ được gửi bằng tín hiệu ấy. Một chữ cái là một chữ riêng chứ không phải một chữ được đặt dấu lên, như Ł, sẽ đổi “Ngôn ngữ mã Morse” sang một ngôn ngữ có chữ đó.",
                },
                { h: "Độ dài" },
                {
                    p: "Mục 2 của khuyến nghị quy định mọi độ dài theo đơn vị chấm. Một gạch dài ba chấm; khoảng cách giữa các phần của một chữ là một chấm, giữa các chữ là ba, giữa các từ là bảy. Công cụ phát âm thanh theo các độ dài này, và khi đọc tệp âm thanh, micrô hay khóa điện báo, nó phân biệt chấm với gạch, chữ với từ theo cùng tỉ lệ.",
                },
                { h: "Tốc độ" },
                {
                    p: "Khuyến nghị không quy định tốc độ. Tốc độ “từ mỗi phút” của công cụ đếm số lần từ PARIS được gửi trong một phút. Theo các độ dài trên, PARIS dài 50 chấm, tính cả khoảng cách sau nó, nên ở 20 từ mỗi phút một chấm kéo dài 60 mili giây.",
                },
                { h: "Cách viết" },
                {
                    p: "Khuyến nghị không nói mã Morse được viết ra thành văn bản thế nào. Công cụ viết chấm là `.` và gạch là `-` (“Ký hiệu” đổi chúng thành `·` `−`), đặt một dấu cách giữa các chữ và `/` giữa các từ.",
                },
                {
                    p: "Mã Morse nhập vào ô mã Morse cũng có thể viết theo cách khác: chấm là `.` `·` `•`, gạch là `-` `−` `–` `_`, các từ cách nhau bằng `/`, `|` hoặc từ ba dấu cách trở lên.",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Liên minh Viễn thông Quốc tế (ITU), tháng 10 năm 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 chữ cái, chữ số, dấu câu và tín hiệu; 2 độ dài; 3.2 dấu nhân",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Tiếng Hàn",
            summary: "Quy định về đài vô tuyến điện của Hàn Quốc, Phụ lục 1",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ Hangul theo Phụ lục 1 của 「무선국의 운용 등에 관한 규정」 (Quy định về khai thác đài vô tuyến điện, thông báo của Văn phòng Quản lý Vô tuyến Trung ương) của Đại Hàn Dân Quốc, “Mã Morse dùng cho vô tuyến điện báo — A. Tiếng Hàn”: 14 phụ âm và 12 nguyên âm, tổng cộng 26 chữ.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Mỗi tín hiệu trong 26 tín hiệu đều là tín hiệu của một chữ Latinh trong mã quốc tế: `.-` là A trong mã quốc tế và ㅗ trong tiếng Hàn. Chỉ nhìn tín hiệu thì không biết là chữ nào, nên để chuyển mã Morse ngược lại thành văn bản, bạn chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”.",
                },
                { h: "Phụ âm đôi, nguyên âm ghép, phụ âm cuối kép" },
                {
                    p: "Bảng của quy định không có tín hiệu cho ㄲ ㄸ ㅃ ㅆ ㅉ, cũng không có cho ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. Quy tắc chính tả tiếng Hàn (한글 맞춤법), điều 4, ghi chú 1, liệt kê chúng là những chữ “viết bằng cách ghép từ hai chữ trở lên”. Vì vậy công cụ gửi mỗi chữ thành các chữ cấu tạo nên nó, theo thứ tự viết. Phụ âm cuối kép (ㄳ ㄺ và các chữ tương tự) là hai phụ âm viết liền nhau, và được gửi theo cùng cách.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ và ㅔ có tín hiệu trong quy định, nên ㅙ được gửi thành ㅗ ㅐ và ㅞ thành ㅜ ㅔ.",
                },
                { h: "Giữa các âm tiết" },
                {
                    p: "Quy định không đặt khoảng cách giữa các âm tiết. Bản tiếng Hàn của “Ethics and Operating Procedures for the Radio Amateur” của Liên đoàn Vô tuyến Nghiệp dư Quốc tế (IARU) có thêm ghi chú của người dịch: “với Hangul, để năm chấm giữa một ký tự và ký tự tiếp theo”. Công cụ làm theo: ba chấm giữa các chữ, như giữa các chữ của mã quốc tế; năm chấm giữa các âm tiết; bảy chấm giữa các từ. Khi viết ra, các âm tiết cách nhau hai dấu cách.",
                },
                {
                    p: "Mã Morse không có khoảng cách giữa các âm tiết được gom thành âm tiết từng chữ một, như bàn phím tiếng Hàn ghép các chữ gõ liên tiếp. Khi đó một từ có phụ âm đôi có thể ra cách khác: `-.- . .-- .-- .` có thể là 아빠 hoặc 압바. Mã Morse có khoảng cách giữa các âm tiết trở về như cũ, không phải đoán gì.",
                },
                { h: "Tiếng Hàn trộn với chữ Latinh" },
                {
                    p: "Quy định không có tín hiệu để chuyển từ tiếng Hàn sang chữ Latinh trong một bức điện. Vì cùng một tín hiệu là chữ khác nhau trong mỗi bảng, văn bản trộn lẫn gửi đi không có dấu hiệu sẽ khiến bên nhận không biết chữ Latinh bắt đầu từ đâu.",
                },
                {
                    p: "Vì vậy công cụ đặt `-.-.-` ở chỗ văn bản chuyển từ Hangul sang chữ Latinh hoặc ngược lại, và khi đọc mã Morse, nó đổi bảng khi gặp tín hiệu đó. Trong ITU-R M.1677-1 đây là tín hiệu bắt đầu, gửi “trước mỗi lần phát”, và trong Phụ lục 1 của quy định là “tín hiệu bắt đầu liên lạc”. Nó không phải chữ cái của bảng nào, nên không thể bị nhầm thành chữ. Quy định không đặt ra dấu hiệu này: đó là cách riêng của công cụ.",
                },
                {
                    p: "Chữ số và dấu câu có tín hiệu giống nhau ở cả hai bảng, nên không cần đổi bảng. Phím “Hangul/Latinh”, có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”, chèn tín hiệu này và chuyển các phím sang bộ chữ kia.",
                },
                { h: "Chữ số và dấu câu" },
                {
                    p: "Khi đọc là tiếng Hàn, chữ số và dấu câu theo tiêu chuẩn quốc tế (ITU-R M.1677-1). Mỗi ký tự dài năm hoặc sáu tín hiệu, nên không ký tự nào bị nhầm thành chữ Hangul, vốn dài bốn hoặc ít hơn.",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Quy định về khai thác đài vô tuyến điện)",
                            by: "Văn phòng Quản lý Vô tuyến Trung ương, Đại Hàn Dân Quốc — Trung tâm Thông tin Pháp luật Hàn Quốc",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Phụ lục 1, “1. Mã Morse dùng cho vô tuyến điện báo”, A. Tiếng Hàn; “tín hiệu bắt đầu liên lạc” trong các ký hiệu của phụ lục",
                        },
                        {
                            title: "한글 맞춤법 (Quy tắc chính tả tiếng Hàn)",
                            by: "Thông báo 2017-12 của Bộ Văn hóa, Thể thao và Du lịch — Viện Quốc ngữ Quốc gia Hàn Quốc",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Điều 4, ghi chú 1: chữ viết bằng cách ghép từ hai chữ trở lên",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, bản tiếng Hàn)",
                            by: "Liên đoàn Vô tuyến Nghiệp dư Quốc tế (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Trang 25, ghi chú của người dịch về khoảng cách giữa các ký tự Hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Liên minh Viễn thông Quốc tế (ITU), tháng 10 năm 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Tín hiệu bắt đầu; chữ số và dấu câu",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Tiếng Nhật",
            summary: "Quy tắc khai thác đài vô tuyến điện, Bảng kèm theo số 1",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của kana theo 「無線局運用規則」 (Quy tắc khai thác đài vô tuyến điện, Quy tắc số 17 năm 1950 của Ủy ban Quản lý Vô tuyến điện) của Nhật Bản. Điều 12 của quy tắc lấy mã Morse trong Bảng kèm theo số 1 làm mã của vô tuyến Morse, và phần “1 和文” (văn bản tiếng Nhật) của bảng cho tín hiệu của 48 kana, dấu hữu thanh (゛) và dấu bán hữu thanh (゜), chữ số và năm dấu.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Kana cũng dùng chung tín hiệu với mã quốc tế: `.-` là A trong mã quốc tế và イ trong tiếng Nhật. Vì vậy để chuyển mã Morse ngược lại thành văn bản, bạn chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”.",
                },
                {
                    p: "Chữ số có tín hiệu quốc tế. Bảng viết chúng là 一 … 〇; công cụ gửi 一 … 〇 và 1 … 0 như nhau, và đọc ngược lại thành 1 … 0.",
                },
                { h: "Kana hữu thanh, kana nhỏ, hiragana" },
                {
                    p: "Trong bảng, dấu hữu thanh (゛) và dấu bán hữu thanh (゜) là các ký tự có tín hiệu riêng. Vì vậy công cụ gửi ガ thành カ và ゛, パ thành ハ và ゜, và khi đọc mã Morse ngược lại, nó ghép ゛ hoặc ゜ vào kana đứng trước. Unicode cũng phân tách ガ thành カ và dấu hữu thanh (phân tách chính tắc).",
                },
                { chart: "voiced" },
                {
                    p: "Kana của bảng là katakana, và bảng không có kana nhỏ (ッ ャ ュ ョ và các chữ tương tự). Công cụ gửi hiragana thành katakana và kana nhỏ thành kana cỡ thường, nên がっこう được đọc ngược lại thành ガツコウ.",
                },
                {
                    p: "Kanji, dấu chấm `。` và ngoặc mở `「` không có trong bảng và hiện thành `#`. Kanji phải được viết thành kana theo cách đọc.",
                },
                { h: "Tiếng Nhật trộn với chữ Latinh" },
                {
                    p: "Bảng kèm theo số 2 của quy tắc, trong số các chữ tắt chỉ dùng trong nước, có ホレ (“本文”, phần văn bản) và ラタ (“和文通報の終了又は訂正”, kết thúc bức điện tiếng Nhật, hoặc sửa chữa), và nói rằng chữ tắt có gạch ngang bên trên được gửi thành một tín hiệu. Điều 29 cho bức điện tiếng Nhật kết thúc bằng ラタ.",
                },
                {
                    p: "Vì vậy công cụ đặt ラタ `...-.` ở chỗ văn bản chuyển từ kana sang chữ Latinh, và ホレ `-..---` ở chỗ chuyển lại, và khi đọc mã Morse, nó đổi bảng khi gặp chúng. Khác với tiếng Hàn, đây là các tín hiệu có trong quy tắc; dùng chúng để đổi chữ viết trong một văn bản là cách riêng của công cụ. Công cụ không thêm ラタ ở cuối bức điện.",
                },
                {
                    p: "Quy tắc khi mới ban hành năm 1950 có một chữ tắt riêng để chuyển giữa văn bản tiếng Nhật và văn bản châu Âu, ツツ (「和欧文切替符号」). Quy tắc hiện hành không còn chữ tắt này, nên công cụ dùng ラタ và ホレ, là những chữ tắt vẫn còn.",
                },
                {
                    p: "Chữ số, và các dấu câu quốc tế có tín hiệu không trùng với kana nào (, : ? ' - @), không cần đổi bảng. Dấu câu dùng chung tín hiệu với một kana hoặc một dấu được gửi sau ラタ: dấu chấm quốc tế `.-.-.-` là 、 trong tiếng Nhật.",
                },
                {
                    p: "Các phím “Sang chữ Latinh” và “Sang kana”, có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”, chèn các tín hiệu này. Các phím kana được xếp theo thứ tự bảng âm (gojūon).",
                },
                { h: "Độ dài" },
                {
                    p: "Các ghi chú của Bảng kèm theo số 1 đặt cùng độ dài như tiêu chuẩn quốc tế: một gạch dài ba chấm; khoảng cách giữa các phần của một tín hiệu là một chấm, giữa các tín hiệu là ba, giữa các từ là bảy.",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Quy tắc khai thác đài vô tuyến điện)",
                            by: "Quy tắc số 17 năm 1950 của Ủy ban Quản lý Vô tuyến điện — e-Gov Law Search, Nhật Bản",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Điều 12; Bảng kèm theo số 1, “1 和文” và các ghi chú; Bảng kèm theo số 2, “2 (2) chữ tắt chỉ dùng trong nước”, ホレ và ラタ; Điều 29, khoản 3",
                        },
                        {
                            title: "官報 号外第126号 (Công báo, số đặc biệt 126, ngày 30 tháng 11 năm 1950)",
                            by: "Cục In ấn, Bộ Tài chính — Thư viện số của Thư viện Quốc hội Quốc gia (National Diet Library)",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Quy tắc khi ban hành: chữ tắt ツツ, 「和欧文切替符号」, trong Bảng kèm theo số 2 (tr. 42). Bảng 和文 của Bảng kèm theo số 1 (tr. 32–33) giống bảng ngày nay",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Unicode Consortium",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, phân tách thành 30AB (カ) 3099 (dấu hữu thanh)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Tiếng Trung (giản thể)",
            summary: "Mã bốn chữ số — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Điện báo tiếng Trung gửi chữ Hán bằng số. Một cuốn mã cho mỗi chữ một số gồm bốn chữ số, và bốn chữ số ấy được gửi thay cho chữ. Số 142 của Thể lệ Điện báo của ITU (Genève, 1958) cho phép nội dung bức điện đi từ hoặc đến Trung Quốc được thể hiện hoàn toàn bằng các nhóm bốn chữ số lấy từ từ điển điện báo chính thức. Công cụ chuyển một chữ Hán thành bốn chữ số trong số của nó và gửi bằng tín hiệu chữ số của tiêu chuẩn quốc tế (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Các số là của 标准电码本 (修订本) (人民邮电出版社, 1983). Mỗi ô của cuốn sách có một số bốn chữ số và một chữ Hán. Các ô chứa dạng giản thể (电 7193, 报 1032), dù một số ô chứa dạng không phải giản thể, như 並 (0017). Bảng của công cụ có 7.078 chữ.",
                },
                {
                    p: "Bốn chữ số của một chữ được gửi thành một từ riêng, có khoảng cách từ ở trước và sau. 电报 là 7193 1032, trong mã Morse là hai từ `--... .---- ----. ...--` và `.---- ----- ...-- ..---`.",
                },
                { h: "Nguồn gốc của các số" },
                {
                    p: "Các số được lấy từ thuộc tính kMainlandTelegraph của Cơ sở dữ liệu chữ Hán Unicode (Unihan, Unicode 18.0). Đây là thuộc tính tạm thời (Provisional), không phải phần chuẩn tắc của Tiêu chuẩn Unicode. Theo mô tả của Unicode (UAX #38), các giá trị của nó lấy từ một bảng chuyển đổi xuất bản năm 1984, và năm 2018 đã được sửa theo cuốn sách này (tài liệu Unicode L2/18-096). Công cụ đã so hai trang của cuốn sách được in lại trong tài liệu đó (0000–0099 và 3200–3299) với bảng của mình, từng ô một, và thấy giống nhau. Công cụ không so toàn bộ cuốn sách.",
                },
                { h: "Cuốn mã" },
                {
                    p: "Đây là bảng công cụ dùng. Bảng được gấp lại theo từng nghìn số; khi mở ra, mỗi bảng một trăm số là một trang của cuốn sách. Ba chữ số của một hàng và chữ số ở trên một ô tạo thành số của ô đó.",
                },
                { codebook: true },
                { h: "Những điều công cụ quyết định" },
                {
                    list: [
                        "Đọc ngược lại — một từ chỉ gồm bốn chữ số được đọc thành chữ mà cuốn sách có ở số đó, và giữ nguyên là chữ số nếu cuốn sách không có. Một số bốn chữ số viết trong văn bản cũng được đọc thành chữ nếu cuốn sách có chữ ở số đó: không tài liệu nào công cụ đã đọc có tín hiệu phân biệt một con số với số của một chữ.",
                        "Dấu cách cạnh chữ Hán — khi đọc ngược lại, chữ Hán đứng liền với những gì ở trước và sau nó. Dấu cách viết cạnh chữ Hán không trở lại.",
                        "Chữ Latinh, chữ số và dấu câu — gửi bằng tín hiệu của tiêu chuẩn quốc tế. 。 được gửi thành dấu chấm, 、 thành dấu phẩy, và 「」 『』 thành dấu ngoặc kép (bảng dưới), và được đọc ngược lại thành các dấu quốc tế.",
                        "Chữ mà cuốn sách không có — chữ Hán không có số là `#`. Dạng giản thể và phồn thể không được gửi thay cho nhau. Khi văn bản có chữ mà cuốn sách này không có và cuốn sách của “繁體中文” đọc được nhiều hơn, “Ngôn ngữ mã Morse” chuyển sang đó.",
                        "Văn bản tiếng Nhật hoặc tiếng Hàn — khi “Ngôn ngữ mã Morse” là tiếng Nhật hoặc tiếng Hàn, và khi văn bản có kana hoặc Hangul, chữ Hán không được gửi bằng các số này: chúng cũng là chữ của các ngôn ngữ đó.",
                        "Mã ba chữ cái và chữ số viết tắt — cuốn sách còn cho mỗi ô một mã gồm ba chữ Latinh, và số 125–126 của Thể lệ Điện báo của ITU (1958) cho phép tín hiệu chữ số viết tắt trong bức điện chỉ gồm chữ số. Công cụ không dùng cái nào: chữ Hán được gửi bằng số bốn chữ số của nó, và chữ số bằng các tín hiệu trong bảng trên.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Điều 19, số 142 — nhóm bốn chữ số trong bức điện đi từ hoặc đến Trung Quốc; Điều 16, số 124–126 — chữ số và tín hiệu chữ số viết tắt",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — số của từng chữ",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Mô tả của kMainlandTelegraph — thuộc tính tạm thời (Provisional), lấy từ một bảng chuyển đổi năm 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, tài liệu L2/18-096 của Ủy ban Kỹ thuật Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Các giá trị được sửa theo cuốn sách, và ảnh các trang sách",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — bản ghi thư mục của Thư viện Quốc hội Quốc gia Nhật Bản",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "Bản ghi của cuốn sách — người biên soạn, nhà xuất bản và năm",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Tiếng Trung (phồn thể)",
            summary: "Mã bốn chữ số — 電碼新編, 1976",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Điện báo tiếng Trung gửi chữ Hán bằng số. Một cuốn mã cho mỗi chữ một số gồm bốn chữ số, và bốn chữ số ấy được gửi thay cho chữ. Số 142 của Thể lệ Điện báo của ITU (Genève, 1958) cho phép nội dung bức điện đi từ hoặc đến Trung Quốc được thể hiện hoàn toàn bằng các nhóm bốn chữ số lấy từ từ điển điện báo chính thức. Công cụ chuyển một chữ Hán thành bốn chữ số trong số của nó và gửi bằng tín hiệu chữ số của tiêu chuẩn quốc tế (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Các số là của 電碼新編 (1976). Đó là tên các tài liệu của Unicode dùng cho cuốn sách; công cụ không xác định được nhà xuất bản. Mỗi ô của cuốn sách có một số bốn chữ số và một chữ Hán. Các ô chứa dạng phồn thể (電 7193, 報 1032). Bảng của công cụ có 9.026 chữ.",
                },
                {
                    p: "Bốn chữ số của một chữ được gửi thành một từ riêng, có khoảng cách từ ở trước và sau. 電報 là 7193 1032, trong mã Morse là hai từ `--... .---- ----. ...--` và `.---- ----- ...-- ..---`.",
                },
                { h: "Nguồn gốc của các số" },
                {
                    p: "Các số được lấy từ thuộc tính kTaiwanTelegraph của Cơ sở dữ liệu chữ Hán Unicode (Unihan, Unicode 18.0). Đây là thuộc tính tạm thời (Provisional), không phải phần chuẩn tắc của Tiêu chuẩn Unicode. Theo mô tả của Unicode (UAX #38), các giá trị của nó lấy từ một bảng chuyển đổi xuất bản năm 1984, và năm 2018 đã được sửa theo cuốn sách này (tài liệu Unicode L2/18-289). Công cụ đã so hai trang của cuốn sách được in lại trong tài liệu đó (0000–0099 và 3900–3999) với bảng của mình, từng ô một, và thấy giống nhau. Công cụ không so toàn bộ cuốn sách.",
                },
                { h: "Cuốn mã" },
                {
                    p: "Đây là bảng công cụ dùng. Bảng được gấp lại theo từng nghìn số; khi mở ra, mỗi bảng một trăm số là một trang của cuốn sách. Ba chữ số của một hàng và chữ số ở trên một ô tạo thành số của ô đó.",
                },
                { codebook: true },
                { h: "Những điều công cụ quyết định" },
                {
                    list: [
                        "Đọc ngược lại — một từ chỉ gồm bốn chữ số được đọc thành chữ mà cuốn sách có ở số đó, và giữ nguyên là chữ số nếu cuốn sách không có. Một số bốn chữ số viết trong văn bản cũng được đọc thành chữ nếu cuốn sách có chữ ở số đó: không tài liệu nào công cụ đã đọc có tín hiệu phân biệt một con số với số của một chữ.",
                        "Dấu cách cạnh chữ Hán — khi đọc ngược lại, chữ Hán đứng liền với những gì ở trước và sau nó. Dấu cách viết cạnh chữ Hán không trở lại.",
                        "Chữ Latinh, chữ số và dấu câu — gửi bằng tín hiệu của tiêu chuẩn quốc tế. 。 được gửi thành dấu chấm, 、 thành dấu phẩy, và 「」 『』 thành dấu ngoặc kép (bảng dưới), và được đọc ngược lại thành các dấu quốc tế.",
                        "Dạng chữ trong sách và ngày nay — ở 61 ô, dạng chữ cuốn sách in không phải dạng viết ngày nay (爲 3634, 説 6141, 戸 2073 và các chữ khác). Các ô đó được đọc thành dạng ngày nay (為, 說, 戶), và dạng trong sách được gửi bằng cùng số. Dạng ngày nay là chữ mà các bảng đối chiếu CNS 11643 có ở ô đó. Các ô 0066 và 2210 chứa một dạng khác của một chữ có ô riêng (况 0400, 拼 2178): chúng được đọc thành chữ đó, chữ này được gửi thành 0400 và 2178.",
                        "Chữ mà cuốn sách không có — chữ Hán không có số là `#`. Dạng giản thể và phồn thể không được gửi thay cho nhau. Khi văn bản có chữ mà cuốn sách này không có và cuốn sách của “简体中文” đọc được nhiều hơn, “Ngôn ngữ mã Morse” chuyển sang đó.",
                        "Văn bản tiếng Nhật hoặc tiếng Hàn — khi “Ngôn ngữ mã Morse” là tiếng Nhật hoặc tiếng Hàn, và khi văn bản có kana hoặc Hangul, chữ Hán không được gửi bằng các số này: chúng cũng là chữ của các ngôn ngữ đó.",
                        "Mã ba chữ cái và chữ số viết tắt — cuốn sách còn cho mỗi ô một mã gồm ba chữ Latinh, và số 125–126 của Thể lệ Điện báo của ITU (1958) cho phép tín hiệu chữ số viết tắt trong bức điện chỉ gồm chữ số. Công cụ không dùng cái nào: chữ Hán được gửi bằng số bốn chữ số của nó, và chữ số bằng các tín hiệu trong bảng trên.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Điều 19, số 142 — nhóm bốn chữ số trong bức điện đi từ hoặc đến Trung Quốc; Điều 16, số 124–126 — chữ số và tín hiệu chữ số viết tắt",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Unicode Consortium (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — số của từng chữ",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Unicode Consortium, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "Mô tả của kTaiwanTelegraph — thuộc tính tạm thời (Provisional), lấy từ một bảng chuyển đổi năm 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, tài liệu L2/18-289 của Ủy ban Kỹ thuật Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Các giá trị được sửa theo cuốn sách, và ảnh các trang sách",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Bộ Các vấn đề Kỹ thuật số), 2026 — dữ liệu mở theo Open Government Data License, phiên bản 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Dạng chữ viết ngày nay ở các ô 0000–7902 — 61 ô được đọc thành các dạng này",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Tiếng Nga",
            summary: "Hướng dẫn của ngành hàng không dân dụng Liên Xô (1974), Phụ lục 4",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu chữ Kirin theo Phụ lục 4, “Tín hiệu của mã Morse quốc tế”, của bản hướng dẫn về viễn thông hàng không quốc tế (Методические указания по вопросам международной авиационной электросвязи) do Bộ Hàng không Dân dụng Liên Xô phê duyệt năm 1973 và xuất bản năm 1974. Bảng của nó viết mỗi chữ cái tiếng Nga bên cạnh chữ Latinh có cùng tín hiệu, và cho tín hiệu của 31 chữ cái tiếng Nga.",
                },
                {
                    p: "Tín hiệu tiếng Nga được đưa về thống nhất với tín hiệu Latinh bằng một chỉ dụ của hoàng đế ngày 21 tháng 6 năm 1856. Chỉ dụ cho thay bảng ký hiệu điện báo bằng một bảng mới từ ngày 1 tháng 9 năm đó, trong đó, theo lời chỉ dụ, các chữ cái tiếng Nga giống chữ Latinh được biểu thị bằng cùng ký hiệu trong chừng mực có thể. Ba mươi chữ cái có trong cả bảng đó và bảng của bản hướng dẫn mang cùng tín hiệu. Trong bảng năm 1856, `..-..` thuộc về Ѣ, và không có Э.",
                },
                { chart: "letters" },
                {
                    p: "Chúng tôi không tìm thấy bảng tín hiệu Kirin trong pháp luật hiện hành của Nga. Quy tắc môn thể thao vô tuyến (radiosport) của Bộ Thể thao Nga (2022) định nghĩa mã Morse là chấm và gạch theo ITU-R M.1677-1, và cho phép viết bức điện vô tuyến bằng chữ Latinh hoặc chữ Kirin, nhưng không có bảng cho chữ Kirin. Vì vậy các chữ cái theo bảng của bản hướng dẫn.",
                },
                {
                    p: "Tín hiệu của chữ cái tiếng Nga là tín hiệu của chữ Latinh. `.--` là W trong mã quốc tế và В trong tiếng Nga. Vì vậy, khi chuyển mã Morse ngược lại thành văn bản, hãy chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”.",
                },
                { h: "Chữ không có trong bảng — Ё và Ъ" },
                {
                    p: "Bảng của bản hướng dẫn không có Ё và Ъ. Công cụ gửi Ё bằng tín hiệu của Е, và khi đọc ngược lại thì viết Е. Đây là lựa chọn riêng của công cụ.",
                },
                {
                    p: "Bảng năm 1856 cũng không có Ъ. Một giáo trình của Hải quân Liên Xô do nhà xuất bản của các lực lượng vũ trang ấn hành, “Наблюдение и связь на военном корабле” (quan sát và liên lạc trên tàu chiến, 1949), và sách hướng dẫn TM 11-459 của Bộ Chiến tranh Hoa Kỳ (1943) đều viết Ъ là `.--.-.` trong bảng mã Morse tiếng Nga, và công cụ làm theo. Tín hiệu đó là @ trong mã quốc tế, nên trong tiếng Nga @ được gửi sau khi đổi bảng.",
                },
                { h: "Chữ số và dấu câu" },
                {
                    p: "Chữ số là chữ số quốc tế. Bảng của bản hướng dẫn viết dấu chấm là `......`, dấu phẩy là `.-.-.-`, dấu chấm than là `--..--`, dấu ngoặc là `-.--.-` và dấu chấm phẩy là `-.-.-.`, và ghi năm dấu này “chỉ dùng ở Liên Xô”. Dấu phẩy đó là dấu chấm quốc tế, và dấu chấm than đó là dấu phẩy quốc tế.",
                },
                {
                    p: "Công cụ gửi dấu câu theo tiêu chuẩn quốc tế (ITU-R M.1677-1), vì quy tắc thể thao vô tuyến ngày nay định nghĩa mã Morse theo tiêu chuẩn đó. Vì vậy `.-.-.-` cũng là dấu chấm trong tiếng Nga.",
                },
                { h: "Tiếng Nga trộn với chữ Latinh" },
                {
                    p: "Không tài liệu nào chúng tôi đã đọc có tín hiệu để chuyển giữa chữ Nga và chữ Latinh trong một bức điện. Công cụ làm như với tiếng Hàn: đặt `-.-.-` ở chỗ văn bản chuyển giữa chữ Kirin và chữ Latinh, và khi đọc mã Morse thì đổi bảng ở tín hiệu đó. Đây là tín hiệu bắt đầu của tiêu chuẩn quốc tế và không phải chữ cái của bảng nào. Đây là cách riêng của công cụ. Chữ số và dấu câu không cần đổi bảng.",
                },
                {
                    p: "Các phím “Sang chữ Latinh” và “Sang chữ Kirin”, có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”, chèn tín hiệu này. Các phím chữ Nga được xếp như trên bàn phím tiếng Nga (ЙЦУКЕН).",
                },
                { h: "Độ dài" },
                {
                    p: "Mục 18.1.2.4 của quy tắc thể thao vô tuyến đặt cùng độ dài như tiêu chuẩn quốc tế: chấm và gạch theo tỉ lệ 1 với 3; khoảng cách trong một tín hiệu là một chấm, giữa các tín hiệu là ba, giữa các từ là bảy.",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Bộ Hàng không Dân dụng Liên Xô, 1974 — bản quét trên Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Phụ lục 4, “Сигналы международного кода Морзе” (tr. 94) — 31 chữ cái tiếng Nga, và các dấu câu “chỉ dùng ở Liên Xô”",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Toàn tập luật Đế quốc Nga, bộ thứ hai, tập 31, phần 1)",
                            by: "Đế quốc Nga, 1856 — thư viện điện tử của Thư viện Lịch sử Công cộng Quốc gia Nga",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "Số 30631 ngày 21 tháng 6 năm 1856, “О введении в Русской телеграфной азбуке единообразных знаков с иностранною” (tr. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (cùng tập, phần 2)",
                            by: "Đế quốc Nga, 1856 — thư viện điện tử của Thư viện Lịch sử Công cộng Quốc gia Nga",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "Bảng kèm Số 30631, “Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук” (tr. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Quy tắc môn thể thao vô tuyến)",
                            by: "Lệnh số 230 ngày 28 tháng 3 năm 2022 của Bộ Thể thao Nga",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, định nghĩa mã Morse; 18.1.2.4, độ dài; 18.2.4.29, bức điện vô tuyến bằng chữ Kirin",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Bộ Chiến tranh Hoa Kỳ, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Phụ lục VII, 2 “Russian Morse characters” (tr. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (bản in lần thứ 3)",
                            by: "S. N. Arkhipov — Nhà xuất bản Quân sự của Bộ Các lực lượng vũ trang Liên Xô, 1949 — bản quét trên Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Phụ lục II, “Азбука Морзе” (tr. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Tiếng Ả Rập",
            summary: "Sách hướng dẫn TM 11-459 của Bộ Chiến tranh Hoa Kỳ (1943)",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Chúng tôi không tìm thấy bảng mã Morse tiếng Ả Rập trong luật, quy định hay tiêu chuẩn của các quốc gia Ả Rập, hay trong tài liệu của Liên minh Viễn thông Quốc tế (ITU). ITU-R M.1677-1 chỉ có chữ Latinh, kể cả trong bản tiếng Ả Rập. Vì vậy tín hiệu tiếng Ả Rập theo Phụ lục VII, 3 “Arabic Morse characters”, của sách hướng dẫn TM 11-459, “Instructions for Learning International Morse Characters”, do Bộ Chiến tranh Hoa Kỳ xuất bản năm 1943.",
                },
                {
                    p: "Bảng đó là cùng một hình vẽ, đến cả nét của các chữ viết tay, với bảng trong bài “The Arabic Telegraphic Alphabet” của W. H. Worrell trên QST, tạp chí của American Radio Relay League (ARRL), số tháng 1 năm 1943 — hai bản in của một bảng, không phải hai bảng xác nhận lẫn nhau. Bài viết nói bảng này có được từ nhân viên điện báo của một trạm điện báo ở Thượng Ai Cập vào mùa xuân năm 1936. Đây không phải bảng đã được đối chiếu với tài liệu của một quốc gia Ả Rập.",
                },
                {
                    p: "Ngoài bảng đó, một bài của nhà ngôn ngữ học A. N. Tucker trên tạp chí Bantu Studies, tháng 3 năm 1936, cho tín hiệu của tám chữ cái — ا ء ي خ ط ث ص ض — làm ví dụ về “hệ thống truyền tiếng Ả Rập ở Ai Cập và Sudan”. Cả tám đều giống bảng này. Đó là một bài trên tạp chí học thuật, không phải quy định hay sách hướng dẫn.",
                },
                { chart: "letters" },
                {
                    p: "Bảng cho tín hiệu của 28 chữ cái Ả Rập và hamza ء. Trừ ز `---.`, ش `----` và ع `.-.-`, tất cả đều dùng chung tín hiệu với chữ cái quốc tế. `.-` là A trong mã quốc tế và ا trong tiếng Ả Rập. Vì vậy, khi chuyển mã Morse ngược lại thành văn bản, hãy chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”.",
                },
                { p: "Bảng in chữ cho y, ī là ى. Công cụ viết nó là ي." },
                {
                    p: "Ở ô của `...-`, cả hai bản in đều vẽ chữ là ص, không có chấm, với ḍ bằng chữ Latinh bên cạnh. QST đã đính chính điều này vào tháng 3 năm 1943: chữ này phải có một chấm bên trên, bị mất đâu đó trên đường đến nhà in. Sách hướng dẫn in chấm đó trên chữ d bên cạnh, không phải trên chữ Ả Rập. Vì vậy công cụ viết ô này là ض — như bài của Tucker ghi cho `...-`.",
                },
                { h: "Chữ không có trong bảng" },
                {
                    p: "Bảng không có ة, không có các chữ mang hamza (أ إ آ ؤ ئ), và không có ى cuối từ. Công cụ gửi mỗi chữ thành chữ mà nó được viết lên: ة thành ه, أ إ آ thành ا, ؤ thành و, ئ và ى thành ي. Khi đọc ngược lại thì viết chữ đó. Đây là lựa chọn riêng của công cụ.",
                },
                { chart: "sentAs" },
                {
                    p: "Các dấu nguyên âm ngắn (ـَ ـُ ـِ và các dấu tương tự) và nét kéo dài ـ không được gửi. Bài trên QST nói các nguyên âm ngắn, dù cần cho nghĩa, được bỏ đi vì người đọc ngôn ngữ này tự bổ sung từ ngữ cảnh.",
                },
                { h: "Chữ số và dấu câu" },
                {
                    p: "Cả hai tài liệu đều không nói về chữ số hay dấu câu. Công cụ gửi chúng theo tiêu chuẩn quốc tế (ITU-R M.1677-1). Chữ số Ả Rập-Ấn (٠ … ٩) được gửi bằng tín hiệu của 0 … 9 và đọc ngược lại thành 0 … 9. Dấu phẩy Ả Rập ، và dấu hỏi ؟ được gửi thành dấu phẩy và dấu hỏi quốc tế, và đọc ngược lại thành , và ?. ؛, dấu mà mã quốc tế không có, hiện thành `#`. Đây là lựa chọn riêng của công cụ.",
                },
                { chart: "figures" },
                { h: "Tiếng Ả Rập trộn với chữ Latinh" },
                {
                    p: "Cả hai tài liệu đều không có tín hiệu để chuyển giữa chữ Ả Rập và chữ Latinh trong một bức điện. Bài trên QST nói bức điện tiếng Ả Rập được gửi bằng mã Ả Rập và bức điện bằng các ngôn ngữ châu Âu bằng mã quốc tế: mỗi bức điện một mã.",
                },
                {
                    p: "Công cụ làm như với tiếng Hàn và tiếng Nga: đặt `-.-.-` ở chỗ văn bản chuyển giữa chữ Ả Rập và chữ Latinh, và khi đọc mã Morse thì đổi bảng ở tín hiệu đó. Đây là tín hiệu bắt đầu của tiêu chuẩn quốc tế và không phải chữ cái của bảng nào. Đây là cách riêng của công cụ. Chữ số và dấu câu không cần đổi bảng.",
                },
                {
                    p: "Các phím “Sang chữ Latinh” và “Sang chữ Ả Rập”, có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”, chèn tín hiệu này. Các phím chữ Ả Rập được xếp như trên bàn phím tiếng Ả Rập.",
                },
                { h: "Độ dài" },
                {
                    p: "Cả hai tài liệu đều không đặt độ dài riêng cho tiếng Ả Rập. Công cụ dùng độ dài của tiêu chuẩn quốc tế.",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Bộ Chiến tranh Hoa Kỳ, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Phụ lục VII, 3 “Arabic Morse characters” (tr. 72)",
                        },
                        {
                            title: "QST, tháng 1 năm 1943",
                            by: "American Radio Relay League (ARRL) — bản quét trên Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, “The Arabic Telegraphic Alphabet” (tr. 34), và ghi chú về tác giả ở tr. 16 — nguồn gốc của bảng, các nguyên âm ngắn, bức điện bằng tiếng Ả Rập và bằng các ngôn ngữ châu Âu",
                        },
                        {
                            title: "QST, tháng 3 năm 1943",
                            by: "American Radio Relay League (ARRL) — bản quét trên Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "“Feed Back” (tr. 90) — dấu chấm bị thiếu trên chữ cho ḍ trong bảng của số tháng 1",
                        },
                        {
                            title: "Bantu Studies, tập 10, số 1 (tháng 3 năm 1936)",
                            by: "A. N. Tucker, “African Alphabets and the Telegraph Problem” — một bài trên tạp chí học thuật, bản quét trên Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "tr. 67–68 — tám chữ cái của hệ thống truyền tiếng Ả Rập ở Ai Cập và Sudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Liên minh Viễn thông Quốc tế (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Chỉ có chữ Latinh, chữ số và dấu câu, kể cả bản tiếng Ả Rập",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Tiếng Thái",
            summary: "Hải quân Hoàng gia Thái Lan, sổ tay quy trình thông tin hải quân (2012)",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Chúng tôi không tìm thấy bảng mã Morse tiếng Thái trong pháp luật của Thái Lan hay trong tài liệu của cơ quan quản lý viễn thông nước này (NBTC). Vì vậy tín hiệu tiếng Thái theo mục 203.2, “สัญญาณมอร์สไทย” (mã Morse tiếng Thái), của sổ tay “หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี” (quy trình thông tin hải quân) do Cục Thông tin và Công nghệ Thông tin Hải quân thuộc Hải quân Hoàng gia Thái Lan xuất bản năm 2012. Cục này viết rằng mã Morse tiếng Thái được dùng chính thức từ ngày 1 tháng 11 năm 1912. Chúng tôi không tìm thấy bảng được công bố lần đầu khi đó.",
                },
                {
                    p: "Cùng bảng này được in trong một giáo trình của Cục Thông tin và Điện tử thuộc Không quân Hoàng gia Thái Lan, “ตำราวิชาปฏิบัติการสื่อสาร” (thực hành thông tin, 2024), và trong tập 7 của “สารานุกรมไทยสำหรับเยาวชนฯ”, Bách khoa toàn thư Thái Lan cho thanh thiếu niên được biên soạn theo lệnh của nhà vua. Ba tài liệu thống nhất về mọi phụ âm và nguyên âm. Chúng khác nhau ở vài ô của dấu thanh và ký hiệu. Công cụ theo sổ tay của Hải quân, và ở ô mà hai tài liệu kia cùng in khác thì theo hai tài liệu đó. Từng ô như vậy được ghi dưới đây.",
                },
                { chart: "consonants" },
                {
                    p: "Bảng xếp các phụ âm cùng âm, như ค và ฆ, vào một ô với một tín hiệu: ค ฆ là `-.-`, ส ศ ษ là `...`. Khi đọc ngược lại thì viết chữ đầu tiên của ô: ฆ trở lại thành ค, ศ và ษ thành ส. Viết chữ đầu tiên là lựa chọn riêng của công cụ.",
                },
                {
                    p: "Nhiều tín hiệu tiếng Thái cũng là tín hiệu của chữ cái quốc tế. `--.` là G trong mã quốc tế và ก trong tiếng Thái. Vì vậy, khi chuyển mã Morse ngược lại thành văn bản, hãy chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”.",
                },
                { h: "Nguyên âm, dấu thanh và ký hiệu" },
                {
                    p: "Bảng cũng cho mỗi dấu nguyên âm, dấu thanh và ký hiệu khác một tín hiệu. Bảng không nói các dấu của một âm tiết được gửi theo thứ tự nào. Công cụ gửi theo thứ tự viết: ที่ thành ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ và ไ chung một ô và `.-..-`. Khi đọc ngược lại thì viết ใ." },
                { chart: "tones" },
                {
                    p: "Bảng cho ั้ (ไม้ทั้ง, hai dấu của ทั้ง) một tín hiệu riêng, `.---.`, nên công cụ gửi ั theo sau là ้ thành một tín hiệu đó. Giáo trình của Không quân in ô này là `.----`, chính là chữ số 1 của giáo trình. Bảng của bách khoa toàn thư thống nhất với sổ tay của Hải quân.",
                },
                {
                    p: "Sổ tay của Hải quân cho ็ (ไม้ไต่คู้) tín hiệu của แ, `.-.-`. Giáo trình của Không quân cho nó `---..`, và một ghi chú dưới bảng của bách khoa toàn thư nói rằng ไม้ตรี dùng chữ số 7 và ไม้ไต่คู้ dùng chữ số 8; `---..` là tín hiệu của chữ số 8. Sổ tay cũng in nhầm F thành `-.` và U thành `--.-` trong bảng quốc tế của cùng mục. Vì vậy công cụ coi ô này cũng là in nhầm và gửi ็ thành `---..`.",
                },
                {
                    p: "๊ có `--...`, tín hiệu của chữ số 7, và ็ có `---..`, tín hiệu của chữ số 8. ๊ chỉ đứng ngay sau một phụ âm hoặc một dấu nguyên âm ở trên hay dưới phụ âm, và ็ chỉ đứng ngay sau một phụ âm. Công cụ đọc `--...` ở vị trí đó thành ๊ và `---..` ở vị trí đó thành ็, và đọc chúng ở chỗ khác thành 7 và 8. Chữ số 7 hoặc 8 ở vị trí như vậy được gửi sau khi đổi sang chữ Latinh. Phân biệt chúng theo cách này là lựa chọn riêng của công cụ.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ cũng có tín hiệu riêng và được gửi thành một tín hiệu. Sổ tay của Hải quân cho ๆ `-.---` và ฯลฯ `---.-`; giáo trình của Không quân thì ngược lại. Bảng của bách khoa toàn thư cho ๆ `---.-`, như giáo trình của Không quân, nên công cụ gửi ๆ thành `---.-` và ฯลฯ thành `-.---`. Dấu ngoặc kép là một ký hiệu của bảng, có cùng tín hiệu với dấu ngoặc kép quốc tế.",
                },
                { h: "Chữ không có trong bảng" },
                {
                    p: "Bảng không có ฃ và ฅ, hai chữ không còn được viết, và ๅ của ฤๅ. Công cụ gửi chúng thành các chữ cùng âm: ฃ thành ข, ฅ thành ค, ๅ thành า. Đây là lựa chọn riêng của công cụ.",
                },
                { chart: "sentAs" },
                {
                    p: "Bảng xếp ฤ, ฤา, ฦ và ฦา vào một ô với một tín hiệu, `.-.--`. Nếu gửi bằng một tín hiệu đó, ฤา sẽ được đọc ngược lại thành ฤ, nên công cụ gửi ฤา thành ฤ và า. ฦ trở lại thành ฤ. Các ký hiệu để viết tiếng Pali và tiếng Phạn, như ฺ và ํ, và ฿ không có trong bảng và hiện thành `#`.",
                },
                { h: "Chữ số và dấu câu" },
                {
                    p: "Sổ tay nói chữ số là chữ số quốc tế (2.5). Chữ số Thái (๐ … ๙) được gửi bằng tín hiệu của 0 … 9 và đọc ngược lại thành 0 … 9. Đây là lựa chọn riêng của công cụ.",
                },
                { chart: "figures" },
                {
                    p: "Các dấu câu khác theo tiêu chuẩn quốc tế (ITU-R M.1677-1). / ( = +, có tín hiệu trùng với chữ hoặc ký hiệu tiếng Thái, được gửi sau khi đổi sang chữ Latinh.",
                },
                { h: "Tiếng Thái trộn với chữ Latinh" },
                {
                    p: "Mục 2.7 của sổ tay, “gửi bức điện có nhiều ngôn ngữ”, cho gửi “EG EG” trước văn bản bằng chữ Latinh và “ท ท” trước văn bản tiếng Thái, và không đặt “ท ท” trước chữ đầu tiên của bức điện bắt đầu bằng tiếng Thái. Công cụ dùng các tín hiệu này: đặt chúng ở chỗ văn bản chuyển giữa chữ Thái và chữ Latinh, và khi đọc mã Morse thì đổi bảng ở đó. “EG EG” chỉ được đọc là tín hiệu khi đang đọc tiếng Thái, và “ท ท” chỉ khi đang đọc mã quốc tế; ở phía bên kia chúng là chữ cái. Chữ số, và các dấu câu có tín hiệu không trùng với chữ Thái nào, không cần đổi bảng.",
                },
                {
                    p: "Sổ tay chỉ dùng cách này cho nội dung bức điện, và cho liên lạc của chính Hải quân Hoàng gia Thái Lan. Dùng nó cho mọi văn bản là lựa chọn riêng của công cụ. Sổ tay không đặt khoảng cách giữa hai nhóm của “EG EG” hay “ท ท”; công cụ gửi chúng cách nhau bằng khoảng cách chữ: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Các phím “Sang chữ Latinh” và “Sang chữ Thái”, có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”, chèn các tín hiệu này. Các phím tiếng Thái có các phụ âm theo thứ tự ก … ฮ, và các dấu nguyên âm, dấu thanh và ký hiệu ở dưới: bàn phím tiếng Thái rải các phụ âm trên hai lớp.",
                },
                { h: "Độ dài và khoảng trắng" },
                {
                    p: "Sổ tay nói nó không đặt độ dài và khoảng cách của mã Morse tiếng Thái (2.8.1). Công cụ dùng độ dài của tiêu chuẩn quốc tế.",
                },
                {
                    p: "Khi cần tách các từ hay câu, sổ tay cho gửi ký hiệu khoảng trắng `.--.--` (2.8.2). Công cụ gửi khoảng trắng giữa các từ tiếng Thái bằng ký hiệu này, và khi đọc mã Morse thì đọc cả ký hiệu này lẫn khoảng cách từ thành khoảng trắng. Phím ␣, có trong các phím khi “Phím hiển thị” là “Từng ký tự” hoặc “Cả hai”, chèn ký hiệu này.",
                },
                {
                    p: "Giáo trình của Không quân in ký hiệu khoảng trắng là `.-..--`, khác của Hải quân một phần tử. Chúng tôi không tìm được tài liệu thứ ba để xác định bên nào đúng. Công cụ gửi theo của Hải quân, và khi đọc mã Morse thì đọc cả hai thành khoảng trắng.",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Hải quân Hoàng gia Thái Lan, Cục Thông tin và Công nghệ Thông tin Hải quân, 2012 — trang của Bộ Tư lệnh Huấn luyện Hạm đội thuộc Hải quân",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย” (tr. 39–42): bảng, chữ số, bức điện nhiều ngôn ngữ, độ dài, ký hiệu khoảng trắng",
                        },
                        {
                            title: "ยุคแรก (Thời kỳ đầu)",
                            by: "Hải quân Hoàng gia Thái Lan, Cục Thông tin và Công nghệ Thông tin Hải quân",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Mã Morse tiếng Thái được dùng chính thức từ ngày 1 tháng 11 năm 1912 (Phật lịch 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Không quân Hoàng gia Thái Lan, Cục Thông tin và Điện tử, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "“ประมวลสัญญาณมอร์สไทย” (tr. 27–29): tín hiệu của ็, ั้, ๆ, ฯลฯ và ký hiệu khoảng trắng",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Quỹ Bách khoa toàn thư Thái Lan cho thanh thiếu niên — một bộ bách khoa toàn thư biên soạn theo lệnh của nhà vua, không phải quy định hay sách hướng dẫn",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "“โทรคมนาคม (ภาคแรก)”, tr. 269: bảng “รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455” và ghi chú của nó — tín hiệu của ั้ và ๆ, và ไม้ไต่คู้ là chữ số 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Liên minh Viễn thông Quốc tế (ITU), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Chữ số và dấu câu",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Tiếng Tây Ban Nha",
            summary: "Thể lệ Điện báo của ITU (1958), số 131",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Tây Ban Nha mà tiêu chuẩn quốc tế (ITU-R M.1677-1) không có — Á, Ñ, Ü và CH — theo số 131 của Thể lệ Điện báo của Liên minh Viễn thông Quốc tế (ITU) (Genève, 1958). É và các chữ cái khác, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế. Chúng tôi không tìm thấy bảng chữ Morse trong pháp luật của Tây Ban Nha.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Trong số đó, công cụ đưa các chữ tiếng Tây Ban Nha Á, Ñ, Ü và CH vào bảng tiếng Tây Ban Nha. Số 131 cho á và å một tín hiệu; khi đọc bằng tiếng Tây Ban Nha, `.--.-` là Á.",
                },
                CH,
                { h: "Chữ không có trong bảng" },
                {
                    p: "Í, Ó và Ú không có tín hiệu; chúng được gửi thành I, O và U, bỏ dấu, và đọc ngược lại thành các chữ đó.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ và ¡ không được gửi: không bảng nào có chúng, và dấu ? hay ! ở cuối câu đã nói cùng điều đó. Đây là lựa chọn riêng của công cụ. Bản thân dấu !, dấu mà tiêu chuẩn quốc tế không có, hiện thành `#` trong ô mã Morse.",
                },
                { h: "Nguồn" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Tiếng Pháp",
            summary: "Bộ Quân vụ Ba Lan, hướng dẫn về mã Morse (1928), bảng chữ cái tiếng Pháp",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Pháp mà tiêu chuẩn quốc tế (ITU-R M.1677-1) không có, À và Ç, theo § 6 của “Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a” (Hướng dẫn huấn luyện gửi và nhận ký hiệu Morse, Łącz. 59), do Bộ Quân vụ Ba Lan xuất bản năm 1928. Bảng của nó đặt các bảng chữ cái tiếng Ba Lan, Pháp, Đức và Nga cạnh nhau; cột “bảng chữ cái tiếng Pháp” (Alfabet francuski) có à và â `.--.-`, ç `-.-..`, ch `----`, và é, è và ê `..-..`.",
                },
                {
                    p: "Chúng tôi không tìm thấy tài liệu nào của Nhà nước Pháp cho tín hiệu của À và Ç, nên công cụ dùng tài liệu của một chính phủ khác. Hai sách hướng dẫn của nhà xuất bản quân sự Pháp Charles-Lavauzelle cho cùng tín hiệu: “Manuel du gradé du génie” (1931) có ç `-.-..` và, trên một dòng, é è ê `..-..`; “Manuel du personnel des transmissions des corps de troupe” của Đại úy Robert và Đại úy Dain (1935) có à `.--.-`, ç `-.-..` và é `..-..`. Không cuốn nào do Bộ Chiến tranh Pháp ban hành. Chúng tôi không tìm thấy quy định tín hiệu nào của Lục quân Pháp có thể đọc được.",
                },
                {
                    p: "Đây là các tín hiệu Lục quân Pháp dùng giữa hai cuộc chiến tranh thế giới, không phải một bảng đã đối chiếu với quy định hiện hành. Các quy tắc về bức điện không có chúng: bảng chữ cái của Thể lệ Điện báo quốc tế (1928, 1958) không có à và ç.",
                },
                { chart: "letters" },
                {
                    p: "Bản hướng dẫn xếp à và â vào một ô, và é, è và ê vào một ô. Công cụ gửi Â bằng tín hiệu của À, È và Ê bằng tín hiệu của É, và đọc ngược lại thành chữ đầu tiên của ô, À và É: TRÈS trở lại thành TRÉS. Đọc ngược lại thành chữ đầu tiên là lựa chọn riêng của công cụ.",
                },
                {
                    p: "Ü `..--` không có trong cột tiếng Pháp của bản hướng dẫn. Đó là một trong các chữ mà số 131 của Thể lệ Điện báo của ITU (Genève, 1958) cho phép dùng “trong quan hệ giữa các nước chấp nhận chúng”, và cả hai sách hướng dẫn của Pháp đều có nó. Tiếng Pháp có viết chữ này, nên nó có trong bảng. Các chữ ä và ö của các sách hướng dẫn không phải chữ tiếng Pháp, và được bỏ ra.",
                },
                {
                    p: "Tín hiệu của À, `.--.-`, là tín hiệu của Á và Å tùy chọn của ITU, và tín hiệu của Ç, `-.-..`, là tín hiệu của Ć tiếng Ba Lan. Vì vậy, khi chuyển mã Morse ngược lại thành văn bản, hãy chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”. Chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế (ITU-R M.1677-1). Một số dấu câu của các sách hướng dẫn không phải tiêu chuẩn ngày nay — dấu chấm là `......` — và không được dùng.",
                },
                CH,
                { h: "Chữ không có trong bảng" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û và Ÿ không có tín hiệu; chúng được gửi bỏ dấu, Œ thành OE, và đọc ngược lại thành các chữ đó.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Bộ Quân vụ Ba Lan (Ministerstwo Spraw Wojskowych), Warszawa, 1928 — được Thứ trưởng thứ hai phê duyệt dùng chính thức, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 “Znaki Morse'a wg. kolejności alfabetycznej” (tr. 6–7) — cột “Alfabet francuski”",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — sách hướng dẫn của một nhà xuất bản quân sự Pháp, bản quét trên Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "“Suppléments. I. Signaux Morse. 1° Alphabet Morse” (tr. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert và Capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — sách hướng dẫn của một nhà xuất bản quân sự Pháp, bản quét trên Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "“1re partie. Étude du Morse. 4° Lettres avec accent ou signe” (tr. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Tiếng Bồ Đào Nha",
            summary: "Thể lệ Điện báo của ITU (1958), số 131",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của chữ cái tiếng Bồ Đào Nha mà tiêu chuẩn quốc tế (ITU-R M.1677-1) không có, Á, theo số 131 của Thể lệ Điện báo của ITU (Genève, 1958). Bồ Đào Nha công bố thể lệ này bằng tiếng Bồ Đào Nha theo Sắc lệnh số 43:367 năm 1960, với cùng bảng ở số 131. É và các chữ cái khác, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Trong số đó, công cụ đưa chữ tiếng Bồ Đào Nha Á vào bảng tiếng Bồ Đào Nha. Số 131 cho á và å một tín hiệu; khi đọc bằng tiếng Bồ Đào Nha, `.--.-` là Á.",
                },
                { h: "Chữ không có trong bảng" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ và Ú không có tín hiệu; chúng được gửi bỏ dấu, và đọc ngược lại thành các chữ đó. Chúng tôi không tìm thấy tín hiệu cho chúng trong pháp luật hiện hành của Bồ Đào Nha hay Brazil.",
                },
                { chart: "sentAs" },
                {
                    p: "Quy chế điện báo năm 1901 của Brazil (Sắc lệnh số 4.053, Điều 138) cho thêm, dưới các chữ cái của mã quốc tế, hai chữ “trong dịch vụ trong nước”: ç `-.-..` và ão `..-.-`. Các quy chế sau không có chúng. Quy chế bưu chính và viễn thông năm 1951 (Sắc lệnh số 29.151, Điều 161; bị bãi bỏ năm 1979) liệt kê chữ cái của bức điện là A đến Z, và cho bỏ dấu của chữ cái khi thiết bị không thể tái hiện. Quy chế điện báo năm 1922 của Bồ Đào Nha (Sắc lệnh số 8.069, Điều 195) chỉ cho phép các tín hiệu được phép dùng trong dịch vụ quốc tế, không thay thế hay thay đổi chúng. Vì vậy công cụ bỏ các tín hiệu năm 1901, và gửi Ç thành C và Ã thành A.",
                },
                PLAIN,
                { h: "Nguồn" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Bộ Giao thông Liên lạc Bồ Đào Nha, Diário do Governo, ngày 30 tháng 11 năm 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "Số 131 (tr. 2628) — chữ cái và tín hiệu giữa các nước chấp nhận chúng",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Sắc lệnh của Tổng thống Brazil — cổng thông tin pháp luật của Thượng viện Liên bang. Bảng được đọc trên bản quét của “Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901”, phần II, tr. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Điều 138 — tín hiệu của máy Morse; “No serviço interior tem mais”, ç và ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Bộ Thương mại và Giao thông Liên lạc Bồ Đào Nha, Diário do Govêrno, loạt I, số 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Điều 195 (tr. 280) — chỉ các tín hiệu được phép dùng trong dịch vụ quốc tế, không thay thế hay thay đổi",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Tiếng Đức",
            summary: "Thể lệ Điện báo của ITU (1958), số 131",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Đức mà tiêu chuẩn quốc tế (ITU-R M.1677-1) không có — Ä, Ö, Ü và CH — theo số 131 của Thể lệ Điện báo của ITU (Genève, 1958). Các chữ cái khác, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế. Chúng tôi không tìm thấy bảng chữ Morse trong pháp luật của Đức.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Trong số đó, công cụ đưa các chữ tiếng Đức Ä, Ö, Ü và CH vào bảng tiếng Đức. Æ và Ø được gửi bằng tín hiệu của Ä và Ö, như số 131 cho chúng, và đọc ngược lại thành Ä và Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Không tài liệu Morse nào chúng tôi đã đọc có tín hiệu cho ß. Quy tắc chính thức về chính tả tiếng Đức (“Amtliches Regelwerk der deutschen Rechtschreibung”, 2024), § 25 E2, nói: khi không có ß, viết ss. Công cụ làm theo, gửi ß thành hai chữ s và đọc ngược lại thành SS. Việc SS có thể viết bằng chữ hoa nằm ở E3 của cùng quy tắc.",
                },
                { chart: "sentAs" },
                { h: "Chữ không có trong bảng" },
                { p: "Các chữ có dấu mà bảng tiếng Đức không có, như Á và Ñ, được gửi bỏ dấu." },
                PLAIN,
                { h: "Nguồn" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Hội đồng Chính tả tiếng Đức (Rat für deutsche Rechtschreibung) — bản của Bộ Giáo dục bang Niedersachsen",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss khi không có ß; E3, SS bằng chữ hoa",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Tiếng Ba Lan",
            summary: "Bộ Bưu chính và Điện báo Ba Lan, lệnh năm 1919",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Ba Lan Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż và Ź theo lệnh ngày 12 tháng 9 năm 1919 của Bộ Bưu chính và Điện báo Ba Lan, “Bổ sung bảng chữ cái điện báo cho máy Morse” (số 22515/265/VIII). Nhận thấy bảng chữ cái Morse của thể lệ điện báo quốc tế thiếu chín chữ cái tiếng Ba Lan này, làm sai lệch các từ trong bức điện, lệnh cho dùng tín hiệu của chúng trong bức điện trong nước. Bức điện tiếng Ba Lan gửi ra nước ngoài vẫn phải gửi bằng bảng chữ cái quốc tế.",
                },
                { chart: "letters" },
                {
                    p: "Sách giáo khoa điện báo của W. Jasiński, do Tổng cục Bưu chính và Điện báo ở Warszawa xuất bản khoảng năm 1929, dẫn lệnh này và in một “bảng chữ cái Ba Lan-Latinh của ký hiệu điện báo Morse (37)”: các chữ cái quốc tế, chín chữ này, và CH và Ü, với Ą và Ä, Ę và É, Ó và Ö mỗi cặp viết ở một chỗ. Bảng tiếng Ba Lan của công cụ theo 37 chữ này: Ä, É và Ö được gửi bằng tín hiệu của Ą, Ę và Ó, và đọc ngược lại thành Ą, Ę và Ó.",
                },
                {
                    p: "Tín hiệu của Ą, Ń và Ó là tín hiệu của các chữ tùy chọn Ä, Ñ và Ö của ITU, và tín hiệu của Ę là của É quốc tế. Ć, Ł, Ś, Ż và Ź có tín hiệu mà không bảng nào khác có. Vì vậy, khi chuyển mã Morse ngược lại thành văn bản, hãy chọn ngôn ngữ để đọc ở “Ngôn ngữ mã Morse”. Chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế (ITU-R M.1677-1).",
                },
                CH,
                { h: "Chữ không có trong bảng" },
                {
                    p: "Mọi chữ cái tiếng Ba Lan đều có tín hiệu. Các chữ có dấu của ngôn ngữ khác mà bảng tiếng Ba Lan không có, như Á và Ñ, được gửi bỏ dấu.",
                },
                PLAIN,
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Bộ Bưu chính và Điện báo Ba Lan, ngày 12 tháng 9 năm 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 số 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Mục 4 (tr. 7) — tín hiệu của chín chữ cái, cho liên lạc trong nước",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Tổng cục Bưu chính và Điện báo ở Warszawa, khoảng năm 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "tr. 7, lệnh năm 1919; tr. 9, “Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)”",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Tiếng Hà Lan",
            summary: "Thể lệ Điện báo của ITU (1958), số 131",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Hà Lan mà tiêu chuẩn quốc tế (ITU-R M.1677-1) không có — Ä, Ö và Ü — theo số 131 của Thể lệ Điện báo của ITU (Genève, 1958). Hà Lan công bố thể lệ này bằng bản gốc tiếng Pháp và bản dịch tiếng Hà Lan trong Tập điều ước (Tractatenblad) 1959 số 190, với cùng bảng ở số 131. É và các chữ cái khác, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Trong số đó, công cụ đưa Ä, Ö và Ü vào bảng tiếng Hà Lan. Æ và Ø được gửi bằng tín hiệu của Ä và Ö, như số 131 cho chúng, và đọc ngược lại thành Ä và Ö.",
                },
                { h: "Chữ không có trong bảng" },
                {
                    p: "Ë và Ï không có tín hiệu; chúng được gửi thành E và I, bỏ dấu, và đọc ngược lại thành các chữ đó. Các chữ có dấu khác, như È và Ê, cũng vậy.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Nguồn" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Vương quốc Hà Lan, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "Số 131 (tr. 211) — bản gốc tiếng Pháp và bản dịch tiếng Hà Lan",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Tiếng Thụy Điển",
            summary: "Thể lệ Điện báo của ITU (1958), số 131",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Thụy Điển Å, Ä và Ö theo số 131 của Thể lệ Điện báo của ITU (Genève, 1958). É và các chữ cái khác, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế (ITU-R M.1677-1). Chúng tôi không tìm thấy bảng chữ Morse trong pháp luật của Thụy Điển.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Trong số đó, công cụ đưa Å, Ä và Ö vào bảng tiếng Thụy Điển. Số 131 cho á và å một tín hiệu; khi đọc bằng tiếng Thụy Điển, `.--.-` là Å. Æ và Ø được gửi bằng tín hiệu của Ä và Ö, như số 131 cho chúng, và đọc ngược lại thành Ä và Ö.",
                },
                { h: "Chữ không có trong bảng" },
                {
                    p: "Mọi chữ cái tiếng Thụy Điển đều có tín hiệu. Các chữ có dấu mà bảng tiếng Thụy Điển không có, như Á và Ü, được gửi bỏ dấu.",
                },
                PLAIN,
                { h: "Nguồn" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Tiếng Thổ Nhĩ Kỳ",
            summary: "Thể lệ Điện báo của ITU (1958), số 131; mô-đun của Bộ Giáo dục Quốc gia Türkiye (2012)",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Tín hiệu của các chữ cái tiếng Thổ Nhĩ Kỳ Ö và Ü theo số 131 của Thể lệ Điện báo của ITU (Genève, 1958). Türkiye công bố thể lệ này trong công báo (Resmî Gazete) số 12163 ngày 29 tháng 11 năm 1965, bằng tiếng Thổ Nhĩ Kỳ bên cạnh văn bản tiếng Pháp, với cùng bảng ở số 131. Các chữ cái khác, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế (ITU-R M.1677-1).",
                },
                {
                    p: "Tín hiệu của Ş, `----`, theo “Mors Kodlu Haberleşme” (Liên lạc bằng mã Morse, 2012), một mô-đun cho các trường nghề của Bộ Giáo dục Quốc gia Türkiye (MEB). Mô-đun nói các nước đã thêm chữ cái của bảng chữ cái riêng vào bảng chữ Morse cho liên lạc trong nước, và ở Türkiye đã thêm các chữ như Ş, Ö và Ü. Bảng trong hình 1.2 của nó có Ş `----`, Ö `---.` và Ü `..--`. “Haberleşme Teknikleri” (Kỹ thuật liên lạc, 2015) của Bộ có cùng hình. Hình không nói bảng lấy từ đâu. Chúng tôi không tìm thấy tín hiệu cho Ş trong pháp luật hay công báo của Türkiye.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Trong số đó, công cụ đưa Ö và Ü vào bảng tiếng Thổ Nhĩ Kỳ. Ø được gửi bằng tín hiệu của Ö, như số 131 cho nó, và đọc ngược lại thành Ö.",
                },
                {
                    p: "`----` là tín hiệu của CH ở số 131, và bảng trong công báo của Türkiye ghi nó là ch. Tiếng Thổ Nhĩ Kỳ không viết ch. Khi đọc bằng tiếng Thổ Nhĩ Kỳ, `----` là Ş.",
                },
                { h: "Chữ không có trong bảng" },
                {
                    p: "Ç và Ğ không có tín hiệu; chúng được gửi thành C và G, bỏ dấu, và đọc ngược lại thành các chữ đó. Bảng của Bộ cũng không có dòng cho Ç, Ğ hay İ. Chữ ı không chấm được gửi bằng tín hiệu của I, `..`. Trong tiếng Thổ Nhĩ Kỳ, chữ hoa của ı là I và chữ hoa của i là İ; cả hai được gửi thành `..` và đọc ngược lại thành I. Đây là lựa chọn riêng của công cụ.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Nguồn" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Công báo của Türkiye — nghị định (Kararname) phê chuẩn Thể lệ Điện báo và Điện thoại kèm theo Công ước Viễn thông Quốc tế",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "Số 131 (tr. 11) — chữ cái và tín hiệu giữa các nước chấp nhận chúng, bằng tiếng Thổ Nhĩ Kỳ bên cạnh văn bản tiếng Pháp",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Bộ Giáo dục Quốc gia Türkiye (Millî Eğitim Bakanlığı), Ankara, 2012 — một mô-đun cho các trường nghề",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "tr. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; tr. 6, hình 1.2 “Mors alfabesi”",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Bộ Giáo dục Quốc gia Türkiye (Millî Eğitim Bakanlığı), Ankara, 2015 — một mô-đun cho các trường nghề",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Hình 2.2 “Mors alfabesi” — cùng bảng",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Tiếng Việt",
            summary: "Cách viết điện báo — Nghị định số 44-CP (1961) của Hội đồng Chính phủ Việt Nam, Điều 30",
            blocks: [
                { h: "Căn cứ" },
                {
                    p: "Chúng tôi không tìm thấy tài liệu nào quy định bảng mã Morse cho tiếng Việt. Thể lệ điện báo của Việt Nam từng cho bức điện không viết dấu được viết các chữ có dấu và các dấu thanh ra bằng các chữ A đến Z. Công cụ gọi cách viết đó là cách viết điện báo. Công cụ viết chữ tiếng Việt theo cách viết điện báo và gửi bằng tín hiệu của tiêu chuẩn quốc tế (ITU-R M.1677-1). Chữ cái, chữ số, dấu câu và độ dài theo tiêu chuẩn quốc tế.",
                },
                {
                    p: "Cách viết này là của Điều 30 trong điều lệ khai thác và sử dụng điện báo và điện thoại, ban hành kèm theo Nghị định số 44-CP ngày 24 tháng 4 năm 1961 của Hội đồng Chính phủ. Điều này cho bức điện viết bằng tiếng Việt phải ghi dấu rõ ràng, hoặc nếu không thì dùng các chữ dưới đây thay cho dấu.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Vì đ được viết là D, d không dấu được viết là Z. Ư là W và ơ là OW, nhưng hai chữ đi liền nhau, ươ, là WO. Vì vậy Việt Nam được gửi thành VIEETJ NAM, Đức thành DWCS, du lịch thành ZU LICHJ và người thành NGWOIF.",
                },
                { h: "Điều lệ ngày nay" },
                {
                    p: "Điều lệ này đã được thay bằng điều lệ của Nghị định số 94-CP (1973). Điều 32 của điều lệ mới chỉ nói bức điện bằng tiếng Việt phải đánh dấu hoặc dùng chữ cái thay dấu, và không ghi các chữ đó. Công cụ đọc cả hai nghị định qua bản chép lại của một cơ sở dữ liệu pháp luật tư nhân; chúng tôi không tìm thấy bản chụp của công báo. Chúng tôi cũng không tìm thấy quy định hiện hành nào đặt ra cách viết này: đây là cách gửi văn bản thời điện báo, không phải quy định hiện hành.",
                },
                { h: "Những điều công cụ quyết định" },
                {
                    p: "Những gì điều lệ không nói, công cụ tự quyết định.",
                },
                {
                    list: [
                        "Vị trí chữ của dấu thanh — điều lệ chỉ nói dùng một chữ thay cho dấu thanh, không nói đặt chữ đó ở đâu. Công cụ đặt nó ở cuối từ: các chữ của từ giữ nguyên thứ tự viết, và chữ của dấu thanh đứng sau (Hoàng thành HOANGF). Trong các từ nối bằng gạch nối, nó đứng ở cuối mỗi phần (Tổng-chủ-giáo thành TOONGR-CHUR-GIAOS).",
                        "Văn bản có từ của ngôn ngữ khác — điều lệ nói về bức điện viết bằng tiếng Việt, và không nói làm gì với từ của ngôn ngữ khác. Khi văn bản không có dấu tiếng Việt nào, công cụ coi là không có gì cần viết ra và gửi như đã viết, d của nó là D (radio thành RADIO). Khi có dù chỉ một dấu, công cụ coi văn bản là tiếng Việt và gửi mọi d thành Z, kể cả trong từ của ngôn ngữ khác (đài radio thành DAIF RAZIO).",
                        "Mọi văn bản chuyển sang mã Morse — điều lệ nói về bức điện. Dùng cách viết của nó cho mọi văn bản chuyển sang mã Morse là lựa chọn riêng của công cụ.",
                    ],
                },
                {
                    p: "Mã Morse được đọc ngược lại thành các chữ của cách viết: `...- .. . . - .---` là VIEETJ. Chúng tôi không tìm thấy tài liệu nào đặt quy tắc chuyển cách viết ngược lại thành chữ có dấu. OO là Ô hay hai chữ O, và S ở cuối từ là dấu thanh hay chữ cái, chỉ phân biệt được khi biết từ đó, nên công cụ không chuyển ngược lại.",
                },
                {
                    p: "Chữ được viết ra theo cách viết điện báo khi “Ngôn ngữ mã Morse” là tiếng Việt. Khi đọc bằng ngôn ngữ khác, chữ tiếng Việt được gửi bỏ dấu (Việt thành VIET). Trong tiếng Việt, É là E mang thanh sắc, nên được gửi thành E và một S ở cuối từ, không phải É `..-..` của tiêu chuẩn quốc tế. Chữ có dấu mà tiếng Việt không viết (Ñ, Ü) được gửi bỏ dấu.",
                },
                {
                    p: "Công cụ coi một chuỗi chữ Latinh liền nhau là một từ. Khi các từ không được viết cách nhau và một từ có hai dấu thanh, cả hai chữ đứng ở cuối từ, theo thứ tự (Hànội thành HANOOIFJ).",
                },
                { h: "Nguồn" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Hội đồng Chính phủ nước Việt Nam Dân chủ Cộng hòa; được thay thế năm 1973 — theo bản chép lại của cơ sở dữ liệu pháp luật tư nhân caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Điều 30 của điều lệ — các chữ dùng thay cho dấu",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Hội đồng Chính phủ nước Việt Nam Dân chủ Cộng hòa — theo bản chép lại của cơ sở dữ liệu pháp luật tư nhân caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Điều 2 — thay thế điều lệ năm 1961; Điều 32 của điều lệ điện báo, “phải đánh dấu hoặc dùng chữ cái thay dấu”",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Chữ cái",
        figures: "Chữ số",
        marks: "Dấu câu và ký hiệu",
        signals: "Tín hiệu",
        consonants: "Phụ âm",
        vowels: "Nguyên âm",
        joined: "Chữ được gửi thành các chữ ghép nên nó",
        kana: "Kana",
        voiced: "Kana gửi kèm ゛ hoặc ゜",
        sentAs: "Chữ không có trong bảng, gửi thành chữ khác",
        tones: "Dấu thanh",
        signs: "Ký hiệu",
    },
    signals: {
        understood: "Đã hiểu",
        error: "Sai",
        invitationToTransmit: "Mời phát",
        wait: "Chờ",
        endOfWork: "Kết thúc công việc",
        starting: "Tín hiệu bắt đầu",
    },
    code: "Tín hiệu",
    sameAs: "Trong mã quốc tế",
    madeOf: "Gửi thành",
};
