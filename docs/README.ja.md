<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">Web向けMorse Code Translator</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ja/services/morse-code-translator/">Webサイト</a> · <a href="https://hobbyworker.me/ja/projects/morse-code-translator/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

テキストをモールス符号に、モールス符号をテキストに変換し、それを音として再生し、その音をWAVファイルに保存し、
キー、押して使う電鍵、音声ファイル、マイクからモールス符号を読み取るWebコンポーネントです。
国際符号のほかに、さらに16の言語のモールス符号を書き表し、読み取ります。韓国語、日本語、中国語（2つの電碼本）、
ロシア語、アラビア語、タイ語、ベトナム語と、ラテン文字を使う8つの言語です。どれも規格、規則、教本のいずれかにある表に基づき、
その出典はツールの中と[下記](#モールス符号の言語とその出典)に示しています。すべての処理はブラウザー内で行われ、
入力したテキスト、選んだ音声ファイル、マイクが拾った音がどこかへ送信されることはありません。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="「Translate」タブを開いたMorse Code Translator。「Text」欄に「KOREA 한국」、「Morse code」欄にそのモールス符号があり、ラテン文字の前とハングルの前にそれぞれ開始符号-.-.-がある。「Text」欄の下にはモールス符号の言語の한국어（韓国語）と、その出典である韓国の無線局の運用に関する規定の別表1、「Morse code」欄の下には「Notation」、「Play」、「WAV」と再生速度がある。その下にモールス符号を入れる方法の「Keys」、「Telegraph key」、「Audio file」、「Microphone」と、短点、長点、字間、音節間、語間、バックスペースのキーが並ぶ">
  </picture>
</p>

| 入力した文字  | モールス符号の言語 | モールス符号                                                  | 読み戻した結果 |
| ------------- | ------------------ | ------------------------------------------------------------- | -------------- |
| SOS           | 国際（ラテン文字） | `... --- ...`                                                 | SOS            |
| Hello, world! | 国際（ラテン文字） | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | 韓国語             | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | 韓国語             | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | 日本語             | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | 日本語             | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | ロシア語           | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | アラビア語         | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | タイ語             | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | 中国語（簡体字）   | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | 中国語（繁体字）   | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | ベトナム語         | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | ドイツ語           | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | スペイン語         | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | ポーランド語       | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | トルコ語           | `---- . -.- . .-.`                                            | ŞEKER          |

- **双方向**：「Text」欄と「Morse code」欄があり、どちらに入力しても、もう一方がすぐに追従します。
  符号のない文字は「Morse code」欄に`#`と表示され（上の表の`!`）、どの文字にも当たらない符号は「Text」欄に`#`と表示されます。
  テキストは1文字ずつ、その文字が含まれる表でモールス符号になるので、複数の文字体系が混ざったテキストも変換できます。
- **音**：「**Play**」（再生）は「Morse code」欄の内容を600 Hzの音にして、再生速度（毎分5〜40語、最初は20語）で鳴らします。
  「**WAV**」（Download WAV）は同じ音を`morse-code.wav`として保存します。16ビットPCM、1チャンネル、8,000 Hzで、
  前後に0.2秒の無音が付きます。サンプルはツール自身が描くので、どのブラウザーでも同じファイルになります。
- **Keys**（キー）：入力欄の下にある、モールス符号を入れるためのキーキャップです。「**What the keys hold**」（キーの内容）で、
  「**Dot and dash**」（短点と長点。スペースとバックスペース付き）、「**Per character**」（モールス符号の言語のすべての文字のキーで、
  キーにはその符号が書かれています）、「**Both**」（両方）を選べます。韓国語では音節間のスペースが加わります。
  「Per character」では、切替符号を持つ言語にそのためのキーがあります：「**Hangul/Latin**」、「**To Latin**」、「**To kana**」、
  「**To Cyrillic**」、「**To Arabic**」、「**To Thai**」。
- **Telegraph key**（電鍵）：大きなキー1つで、押している間だけ鳴り、短く押せば短点、長く押せば長点になります。
  選択すると、スペースバーも使えます。手の速さに合わせて読む（「**Follow the hand**」、毎分12語から始まる）か、
  「**Set speed**」（決めた速度）で読みます。この速度は再生速度とは別です。
- **Audio file**（音声ファイル）：モールス符号の録音を選ぶと、ツールが録音全体から音の周波数（200〜3,000 Hz）と速度を自分で見つけ、
  何を読み取ったかを表示します（「Read at 600 Hz, 20 words a minute.」）。ブラウザーが開ける音なら何でも読みます。
  ChromeではWAV、MP3、M4A（AAC）、Ogg（Opus）、FLACを開けました。ツールが保存したファイルは、
  毎分5〜40語のどの速度でも、保存したとおりに読み戻せます。
- **Microphone**（マイク）：マイクが拾った音は、聞こえたそばから「Morse code」欄に入ります。見つけた速度で読む
  （「**Follow the sender**」）か、「**Set speed**」（最初は毎分20語）で読みます。聞こえたそばから読むので、
  ファイルのようにメッセージ全体を待って速度を見つけることはできず、毎分10語未満では、速度に合わせる方式は最初の数文字を読み誤ります。
  音を再生すると聞き取りは止まり、聞き取りを始めると再生は止まります。
- **Morse code language**（モールス符号の言語）：「Text」欄の下にある、モールス符号を読み戻すときに使う表です。
  符号は、それがどの文字体系で送られたかを何も語らないからです。`.-`は国際符号ではA、韓国語ではㅗ、日本語ではイ、
  ロシア語ではА、アラビア語ではا、タイ語ではาです。その表があればページの言語から始まり、なければ国際符号から始まります。
  選んでいる言語で読み戻せないテキストを書くと、読み戻せる言語に切り替わります。その下の行は表の出典を示し、
  押すと「Guide」のその言語のページが開きます。
- **レイアウトと表記**：2つの欄を左右に並べるか上下に重ねるか、どちらを先にするかを選べます。
  短点と長点は`.` `-`または`·` `−`で書きます。2つの欄は同じ高さになり、モールス符号が入っていく間も末尾が見えるようにします。
- **Guide**（解説）：2つ目のタブです。言語ごとに1ページあり、その表が何に従っているか、
  ツールが実際に使っている表そのものから描いた表、文書が定めていないところでツールが決めたこと、出典を示します。

<p align="center"><img src="../.github/keys.png" width="720" alt="「Text」欄に「NHKテレビ」、モールス符号の言語が日本語、「What the keys hold」が「Per character」の「Translate」タブ。数字、五十音順の仮名、濁点と半濁点、句読点のキーキャップがそれぞれの符号を下に添えて並び、続いて「To Latin」、「Word space」、バックスペースがある"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="日本語を開いた「Guide」タブ。左に言語の一覧があり、それぞれの下に出典がある。右には表が従うもの（日本の無線局運用規則の別表第1号）と仮名の表があり、仮名ごとに符号と、同じ符号を持つ国際符号の文字が示されている"></p>

ツールの画面と解説は22の言語に対応し、置かれたページの言語に従います。それ以外の言語では英語で表示されます。
配色はデバイスのライト／ダーク設定に従い、ページが自身の設定を渡した場合はページの設定に従います。

このリポジトリのソースはMITライセンスです。`src/data/codebook-tables.ts`にある2つの中国語の電碼本の番号は、
Unicode漢字データベース（Unicode License v3）とCNS 11643の対照表（Open Government Data License, version 1.0）から取ったデータです。
[`licenses/data.txt`](../licenses/data.txt)を参照してください。冒頭のアイコンは紹介のために置いた画像で、
MITライセンスではなくCC BY-SA 4.0です（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)）。
このリポジトリからビルドしたものには含まれません。

## モールス符号の言語とその出典

ツールが使う表はどれも、原文で読んだ文書（規格、法令や規則、教本）から取ったもので、記憶で書いた符号はありません。
文書がやり方を定めていないところ（表にない文字をどう送るか、1つのテキストの中で2つの表をどう切り替えるか）はツールが決め、
そのことを解説に明記しています。ツールの「Guide」には言語ごとのページがあり、同じ出典と表の全体を載せています。

| モールス符号の言語                                             | 表                                                                  | ラテン文字への切り替えと戻り |
| -------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------- |
| 国際（ラテン文字）                                             | 勧告ITU-R M.1677-1（2009）                                          | —                            |
| 韓国語                                                         | 「무선국의 운용 등에 관한 규정」（大韓民国）、別表1                 | 往復とも`-.-.-`              |
| 日本語                                                         | 「無線局運用規則」（日本）、別表第1号、和文                         | ラタ`...-.`とホレ`-..---`    |
| 中国語（簡体字）                                               | 「标准电码本（修订本）」（1983）の4桁の番号                         | —（数字は国際符号）          |
| 中国語（繁体字）                                               | 「電碼新編」（1976）の4桁の番号                                     | —（数字は国際符号）          |
| ロシア語                                                       | ソ連民間航空省、国際航空電気通信に関する指針（1974）                | 往復とも`-.-.-`              |
| アラビア語                                                     | 米国陸軍省、TM 11-459（1943）、付録VII                              | 往復とも`-.-.-`              |
| タイ語                                                         | タイ王国海軍、海軍通信手順の手引書（2012）、203.2                   | EG EGとท ท                   |
| ベトナム語                                                     | 政令第44-CP号（1961）第30条の電信用のつづりを、国際符号で送る       | —                            |
| スペイン語、ポルトガル語、ドイツ語、オランダ語、スウェーデン語 | ITU電信規則（ジュネーブ、1958）、第131号                            | —                            |
| トルコ語                                                       | ITU電信規則（1958）第131号と、国民教育省のモジュール（2012）        | —                            |
| ポーランド語                                                   | ポーランド郵便電信省、1919年9月12日の命令                           | —                            |
| フランス語                                                     | ポーランド軍事省、モールス符号の送受信教育に関する指示（1928）、§ 6 | —                            |

### タイミング、速度、表記

- **タイミング**：勧告ITU-R M.1677-1の第2節の長さです。長点は短点3つ分、1文字の中の要素の間は短点1つ分、
  文字の間は3つ分、語の間は7つ分です。音はこの長さで再生され、音声ファイル、マイク、電鍵も同じ比率で読み取ります。
- **速度**：勧告は速度を定めていません。「毎分語数」は、PARISという語を1分間に何回送るかを数えたものです。
  PARISは後ろの間隔を含めて短点50個分の長さなので、毎分20語では短点1つが60ミリ秒です。
- **表記**：勧告はモールス符号の書き表し方を定めていません。ツールは短点を`.`、長点を`-`（または`·` `−`）と書き、
  文字の間に空白を1つ、語の間に`/`を置きます。「Morse code」欄では、`·`や`•`で書いた短点、`−`、`–`、`_`で書いた長点、
  `|`や3つ以上の空白で区切った語も受け付けます。

### 国際（ラテン文字）

- **表**：勧告ITU-R M.1677-1の1.1節にある文字、数字、句読点、信号で、そこにないものは含みません。
  乗算記号×はXとして送り（3.2）、「送信の勧誘」はKの符号です。どちらも読み戻すと文字になります。
- **ツールが決めたこと**：勧告にない文字（`!` `&` `$` `;` `%`など）は`#`になります。
  勧告にない記号の付いたラテン文字（à、ç、ñ、öなど）は記号を外して送ります。ßはss（ドイツ語正書法の公式規則の§ 25 E2）、
  đはd、œはoとeです。Łのように、記号の付いた文字ではなくそれ自体が1つの文字であるものは、
  モールス符号の言語をその文字を持つ言語に変えます。
- **出典**：[Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)、
  国際電気通信連合（ITU）、2009年10月：1.1 文字、数字、句読点、信号。2 タイミング。3.2 乗算記号。

### 韓国語

- **表**：「무선국의 운용 등에 관한 규정」（無線局の運用等に関する規定。韓国の中央電波管理所の告示）の別表1、
  「1. 無線電信用モールス符号 — A. 韓国語」：子音14と母音12。それぞれが国際符号のラテン文字のどれかと同じ符号です
  （`.-`は国際符号ではA、ここではㅗ）。数字と句読点は国際符号のものです。
- **ツールが決めたこと**
  - 表には、濃音のㄲ ㄸ ㅃ ㅆ ㅉと、母音のㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢの符号がありません。
    ハングル正書法の第4項の付記1は、これらを「2つ以上の文字を合わせて書く」文字として挙げています。
    それぞれを構成する文字として書く順に送り（ㅙはㅗ ㅐ）、終声の子音連結（ㄳ ㄺ …）も同様です。
  - 規定は音節の間隔を定めていません。IARUの「Ethics and Operating Procedures for the Radio Amateur」の韓国語版は、
    ハングルの文字の間を短点5つ分とする注を付けています。ツールは文字の間を短点3つ分、音節の間を5つ分、
    語の間を7つ分とし、音節は空白2つ離して書きます。音節の間隔のないモールス符号は韓国語キーボードと同じように音節にまとめるので、
    濃音が別の形になることがあります（`-.- . .-- .-- .`は아빠とも압바ともなります）。
  - テキストがハングルとラテン文字の間で切り替わるところでは、開始符号`-.-.-`を送ります。
    国際符号の開始符号であり、規定の「통신개시의 신호」（通信開始の信号）でもあって、どちらの表の文字でもありません。
    読むときもこの符号で表を切り替えます。これはツール独自の方法で、規定がこの目的に定めた信号ではありません。
- **出典**
  - [무선국의 운용 등에 관한 규정（無線局の運用等に関する規定）](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정)、
    大韓民国 中央電波管理所 — 国家法令情報センター：別表1「1. 無線電信用モールス符号」のA. 韓国語。
    記号の中の「通信開始の信号」。
  - [한글 맞춤법（ハングル正書法）](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162)、
    文化体育観光部告示第2017-12号 — 国立国語院：第4項の付記1。
  - [아마추어무선 운용윤리와 운용절차（Ethics and Operating Procedures for the Radio Amateur、韓国語版）](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf)、
    国際アマチュア無線連合（IARU）：25ページ、ハングルの文字の間隔についての訳注。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)、ITU、2009：開始符号。数字と句読点。

### 日本語

- **表**：「無線局運用規則」の別表第1号「1 和文」とその注。数字と、表にない句読点は国際符号です。
- **ツールが決めたこと**
  - 濁音と半濁音の仮名は、その仮名と゛または゜として送り、読み戻すときに結合します（ガはカと゛）。
    ひらがなはカタカナとして、小さい仮名は大きい仮名として、半角は全角として送ります。がっこうはガツコウと読み戻されます。
    漢数字の一〜〇は1〜0として送り、1〜0として読み戻します。漢字、句点の。、かぎかっこの「は表にないので`#`になります。
  - 仮名からラテン文字に変わるところではラタ`...-.`を、戻るところではホレ`-..---`を送ります。
    どちらも同じ規則の別表第2号にある、国内通信専用の略符号です。テキストの中で表を切り替えるのに使うのはツール独自の方法で、
    通報の終わりにラタを付けることはしません。公布当初（1950年）の規則にあった「和欧文切替符号」ツツは、
    今の規則にはないので使いません。
  - 規則では仮名はいろは順に並んでいますが、仮名のキーは五十音順に並べています。
- **出典**
  - [無線局運用規則](https://laws.e-gov.go.jp/law/325M50080000017)、1950年電波監理委員会規則第17号 — e-Gov法令検索：
    第12条。別表第1号「1 和文」とその注。別表第2号の2 (2)（国内通信専用の略符号）のホレとラタ。第29条第3項。
  - [官報 号外第126号（1950年11月30日）](https://dl.ndl.go.jp/pid/2963714/1/33)、大蔵省印刷局 —
    国立国会図書館デジタルコレクション：公布時の規則。別表第2号に「和欧文切替符号」ツツがある（42ページ）。
    和文の表（32〜33ページ）は今のものと同じ。
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt)、
    Unicodeコンソーシアム：30AC KATAKANA LETTER GAは30AB（カ）と3099（濁点）に分解される。

### 中国語（簡体字・繁体字）

- **表**：漢字は、電報の電碼本にあるその字の番号を4桁の数字で、1つの語として送ります。
  中国発または中国あての電報は、4桁の数字の組で書くことができました（ITU電信規則、1958、第142号）。
  電碼本は2冊あり、そのため言語も2つあります。**中国語（簡体字）**は「标准电码本（修订本）」（人民邮电出版社、1983年、7,078字）を、
  **中国語（繁体字）**は「電碼新編」（1976年、9,026字）を読みます。`zh-hans`のページは前者で、`zh-hant`のページは後者で始まります。
- **番号の出所**：Unicode漢字データベースのkMainlandTelegraphとkTaiwanTelegraphの2つのプロパティです。
  暫定（Provisional）のプロパティで、1984年の変換表から作られ、2018年に2冊の本と照合して修正されました。
  電碼新編の61のセルは、CNS 11643の対照表が今その位置に持つ字形で読みます（爲は為）。印刷された字形も同じ番号で送ります。
  表は`scripts/make-codebooks.mjs`が作るもので、手で書いたものではありません。
- **ツールが決めたこと**
  - ラテン文字、数字、句読点は国際符号です。句点の。はピリオド、読点の、はコンマ、かぎかっこの「」『』は引用符として送ります。
    電碼本にある3文字の信号、漢字以外の文字の番号、ITUの略数字は使いません。
  - 電碼本にない文字は`#`になります。簡体字と繁体字を互いに置き換えることはしません。
    もう一方の電碼本のほうがよく読めるテキストを書くと、言語がそちらに変わります。
  - 読み戻すとき、4桁の数字だけでできた語は、電碼本でその番号に当たる文字になり、漢字は前後と続けて書きます。
    テキスト中の4桁の数字も文字として読み戻されます。
  - 漢字は日本語と韓国語の文字でもあります。モールス符号の言語が日本語か韓国語のとき、
    またはテキストに仮名かハングルがあるときは、漢字に番号を付けません（`#`）。ほかの言語のときに漢字を書くと、
    言語は中国語に変わります。
  - 2冊の電碼本は約60 kBの別ファイルで、中国語の言語を初めて選んだとき、漢字を書いたとき、
    または「Guide」の中国語のページを開いたときに読み込まれます。それまで漢字は`#`と表示されます。
- **出典**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf)、
    ITU、1959 — ITU図書館・アーカイブ：第19条第142号、中国発または中国あての電報の4桁の数字の組。
    第16条第124〜126号、数字と略数字の信号。
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)、
    Unicodeコンソーシアム、2026：kMainlandTelegraphとkTaiwanTelegraph、各字の番号。
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/)、
    Unicodeコンソーシアム、2026：両プロパティの説明。暫定（Provisional）で、1984年の変換表（漢字電報コード変換表）から作られた。
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf)、Jaemin Chung、
    Unicode技術委員会文書L2/18-096、2018、および
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf)、L2/18-289、2018：
    本と照合して修正した値と、本のページの画像。
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301)、中华人民共和国邮电部 编、人民邮电出版社、
    1983 — 日本の国立国会図書館の書誌情報。
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961)、數位發展部（デジタル発展部）、
    2026 — Open Government Data License, version 1.0によるオープンデータ：セル0000〜7902の今の字形。

### ロシア語

- **表**：ソ連民間航空省の「Методические указания по вопросам международной авиационной электросвязи」（1974）の
  付録4にあるロシア文字31字。現行のロシアの法令には、キリル文字のモールス符号の表は見つかりませんでした。
  スポーツ省のラジオスポーツ規則（2022）は、モールス符号をITU-R M.1677-1と定義しており、キリル文字の表はありません。
  数字と句読点は国際符号のものです。指針が「ソ連でのみ使用」と記す句読点（終止符`......`、コンマ`.-.-.-`など）は、
  今の規則がモールス符号を国際符号と定義しているので使いません。
- **ツールが決めたこと**
  - Ъは指針にありません。S. N. Arkhipovのソ連海軍の教本（1949）と米国陸軍省のTM 11-459（1943）がともに示す`.--.-.`とします。
    これは国際符号の@なので、ロシア語では@をラテン文字に切り替えて送ります。
  - ЁはЕとして送ります。
  - テキストがキリル文字とラテン文字の間で切り替わるところでは、韓国語と同じく開始符号`-.-.-`を送ります。
    文書には切替符号がありません。
  - キーはЙЦУКЕН配列に従います。
  - 「Guide」のページは、1856年の勅令（法令全集第30631号）とその表から、表の歴史を示しています。
- **出典**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974)、
    ソ連民間航空省、1974 — Internet Archiveのスキャン：付録4「Сигналы международного кода Морзе」（94ページ）。
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)と
    [отд. 2](https://elib.shpl.ru/ru/nodes/350)、ロシア帝国、1856 — ロシア国立公共歴史図書館の電子図書館：
    1856年6月21日の第30631号（366ページ）とその表（204ページ）。
  - [Правила вида спорта «радиоспорт»（ラジオスポーツ規則）](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/)、
    ロシア・スポーツ省の2022年3月28日付命令第230号：1.24 モールス符号の定義。18.1.2.4 タイミング。
    18.2.4.29 キリル文字の無線電報。
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf)、
    米国陸軍省、1943 — govinfo.gov：付録VII、2「Russian Morse characters」（71ページ）、Ъ。
  - [Наблюдение и связь на военном корабле（第3版）](https://archive.org/details/nabljudenieisvjaznavoennomkorable74)、
    S. N. Arkhipov — ソ連軍事省軍事出版所、1949 — Internet Archiveのスキャン：付録II「Азбука Морзе」（89ページ）、Ъ。

### アラビア語

- **表**：アラブの国やITUが公表した表は見つからなかったので、ツールは米国陸軍省のTM 11-459（1943）付録VII 3の表を読みます：
  28字とء。同じ図は同じ年に、米国アマチュア無線連盟（American Radio Relay League）の機関誌QSTにも、
  この表は1936年に上エジプトの電信局の電信手から得たものだとする記事とともに載りました。
  同じ1つの表が2か所に印刷されたもので、互いを裏付ける2つの表ではありません。そのうち8字は、
  エジプトとスーダンで使われていた方式についての1936年の論文と一致します。どちらの印刷も`...-`のセルをضの点なしで描いていました。
  QSTは1943年3月に訂正しており、ツールはضと書きます。
- **ツールが決めたこと**
  - 表にない文字は、その文字が乗っている土台の文字として送ります：ةはه、أ إ آ ٱはا、ؤはو、ئ ىはي（表のىはيと書きます）。
    短母音とタトウィールـは、QSTが言うとおり送りません。
  - アラビア・インド数字と東アラビア・インド数字は0〜9として、، ؟は国際符号のコンマと疑問符として送ります。؛は`#`です。
  - テキストがアラビア文字とラテン文字の間で切り替わるところでは、韓国語と同じく`-.-.-`を送ります。
  - キーはアラビア語キーボードに従います。「Text」欄は、最初に書いた文字の方向をとります。
- **出典**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf)、
    米国陸軍省、1943 — govinfo.gov：付録VII、3「Arabic Morse characters」（72ページ）。
  - [QST, January 1943](https://archive.org/details/sim_qst_1943-01_27_1)、American Radio Relay League —
    Internet Archiveのスキャン：W. H. Worrell「The Arabic Telegraphic Alphabet」（34ページ）と、著者についての紹介（16ページ）。
  - [QST, March 1943](https://archive.org/details/sim_qst_1943-03_27_3)、ARRL：「Feed Back」（90ページ）、
    ḍに当たる文字の上の点の脱落。
  - [Bantu Studies, vol. 10, no. 1 (March 1936)](https://archive.org/details/african-studies_1936-03_10_1)、A. N. Tucker
    「African Alphabets and the Telegraph Problem」 — 学術誌の論文：67〜68ページ、エジプトとスーダンでアラビア語を送る方式の8字。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)、ITU、2009：
    ラテン文字、数字、句読点のみ。アラビア語版も同じ。

### タイ語

- **表**：タイの法令やNBTCが公表した表は見つからなかったので、ツールはタイ王国海軍の
  「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」（2012）203.2の表を読みます。タイ王国空軍の
  「ตำราวิชาปฏิบัติการสื่อสาร」（2024）とタイ青少年百科事典（第7巻）がそろって海軍と異なるところは、その2つに従います：
  ็は`---..`（海軍はแの符号の`.-.-`）、ๆは`---.-`、ฯลฯは`-.---`です（海軍ではこの2つが逆）。
- **ツールが決めたこと**
  - 1つのセルの文字はそのセルの符号を共有し、読み戻すとセルの最初の文字になります（ฆはค、ไはใ）。
    ั้とฯลฯはそれぞれ1つの符号です。表にないฃ ฅ ๅは、同じ音のข ค าとして、ฤาはฤとาとして送ります。
    タイ数字は0〜9として送ります。文字は書いた順に送ります。
  - ๊は数字7と、็は数字8と同じ符号です。๊は子音か上下に書く母音の直後でだけ、็は子音の直後でだけ、その文字として読みます。
    その位置にある7や8は、ラテン文字に切り替えて送ります。
  - タイ語の語と語の間の空白は、表の空白記号`.--.--`（2.8.2）として送ります。空軍が示す`.-..--`も空白として読みます。
  - ラテン文字に変わるところではEG EGを、戻るところではท ทを、文字の間隔をあけて送ります
    （手引書の2.7。海軍自身の電文の本文のためのもの）：`. --. . --.`、`-..-- -..--`。
    EG EGはタイ語を読んでいる間だけ、ท ทは国際符号を読んでいる間だけ、信号として読みます。
    これをどんなテキストにも使うのはツール独自の選択です。
  - 子音のキーはกからฮの順に並びます。
- **出典**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf)、タイ王国海軍 海軍通信情報技術局、2012：
    203「สัญญาณมอร์สสากล และสัญญาณมอร์สไทย」（39〜42ページ）— 表、数字、混在した電文、タイミング、空白記号。
  - [ยุคแรก（最初の時代）](https://www.ncit.navy.mi.th/The-first-era)、タイ王国海軍 海軍通信情報技術局：
    1912年11月1日（仏暦2455年）から公式に使われているタイ語のモールス符号。
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf)、
    タイ王国空軍 通信電子局、2024：「ประมวลสัญญาณมอร์สไทย」（27〜29ページ）— ็、ั้、ๆ、ฯลฯと空白記号の符号。
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272)、タイ青少年百科事典財団 —
    国王の命により作られた百科事典で、規則や教本ではない：「โทรคมนาคม (ภาคแรก)」、269ページ、
    1912年11月1日に初めて使われたタイの電信用モールス符号の表とその注。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)、ITU、2009：数字と句読点。

### ベトナム語

- **表**：ベトナム語の文字のモールス符号表はありません。記号の付いた文字と声調はA〜Zの文字でつづり、国際符号で送ります。
  このつづりは、政府評議会の政令第44-CP号（1961）が公布した条例の第30条にある電信用のつづりです：
  Ă AW、Â AA、Đ D、D Z、Ê EE、Ô OO、Ơ OW、Ư W、ƯƠ WO。声調はsắc S、huyền F、hỏi R、ngã X、nặng J。
  この政令は民間の法令データベースが書き写したものでしか読んでおらず、解説にもそう書いています。
- **ツールが決めたこと**（条文は定めていない）
  - 声調の文字は語の末尾に付けます。語とはラテン文字の連なりです（HoàngはHOANGF）。ハイフンでつないだ語は部分ごとに付け、
    1つの語に声調記号が2つあれば順に付けます（HànộiはHANOOIFJ）。Việt NamはVIEETJ NAM、ĐứcはDWCS、ngườiはNGWOIFとして送ります。
  - ベトナム語の記号が1つもないテキストは書いたとおりに送ります（dはD）。1つでもあれば、そのテキストのdはすべてZとして送ります。
    混ざったほかの言語の語も同じです。
  - これはモールス符号の言語がベトナム語のときだけです。そのとき、母音に付いた記号はベトナム語のものとして読みます（ÉはEとS）。
    ほかの言語では、ベトナム語の文字は記号を外した文字として送り、ベトナム語のテキストで言語が変わることはありません。
  - 読み戻すと、つづりはそのまま残ります（VIEETJ）。記号を戻す規則を示した文書はありません。キーは国際符号のものです。
- **出典**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh)、
    政府評議会（Hội đồng Chính phủ）、1973年に置き換え — 民間の法令データベースcaselaw.vnによる書き写し：
    条例の第30条、記号の代わりに使う文字。
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh)、
    政府評議会 — caselaw.vnによる書き写し：1961年の条例を置き換える第2条。電信条例の第32条
    「phải đánh dấu hoặc dùng chữ cái thay dấu」。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)、ITU、2009：
    文字、数字、句読点、タイミング。

### ラテン文字の言語

スペイン語、ポルトガル語、ドイツ語、オランダ語、スウェーデン語、ポーランド語、フランス語、トルコ語は、
国際符号と、文書が符号を示しているその言語独自の文字を読みます。これらのページに共通するのは次のとおりです：

- **任意の文字**：ITU電信規則（ジュネーブ、1958）の第131号は、これらを「受け入れる国の間の通信で」使うことを認めています：
  ä または æ `.-.-`、á または å `.--.-`、ch `----`、ñ `--.--`、ö または ø `---.`、ü `..--`。
  1928年のブリュッセルの規則では文字の表に入っていました。CCITT勧告F.1（1980）が、これらを示すITUの文書で見つかった最も新しいものです。
  ITU-R M.1677-1にはどれもなく、あるのはÉだけです。これらの符号はどの国際符号の文字のものでもないので、
  選んだ言語で読み戻します：`---.`はドイツ語ではÖ、ポーランド語ではÓです。
- **CH**：cとhを1つの符号で送るものです。「Text」欄のchはcとhとして送り（英語の「ch」は2文字のまま）、
  `----`はCHとして読み戻します。
- **表にない文字**は記号を外して送り、読み戻せたものとして扱います。スペイン語で書いたÓは、
  ポーランド語に符号があってもOとして送り、言語をポーランド語に変えません。記号の付いた文字ではなく、
  それ自体が1つの文字であるもの（Ł、Æ、Ø）だけが言語を変えます。これはツール独自の選択です。
  最も近い根拠は、ポーランドの1931年の電信規則（§ 88）、ブラジルの1951年の郵便・電気通信規則（第161条）、
  1958年のITUの規則（第89号）です。
- **キー**：その言語独自の文字は、その言語のキーボードにある位置に置きます（ドイツのQWERTZのÜ Ö Ä、フランス語のAZERTY、
  スペイン語のÑ、スウェーデン語のÅ Ö Ä、トルコのQキーボードのÜ Ş Ö）。キーボードにない文字は最後の文字の列の後に続き、
  ポーランド語は9文字を1列に並べます。
- **共通の出典**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf)、
    ITU、1959 — ITU図書館・アーカイブ：第16条第131号（21ページ）。第89号（15ページ）、印刷電信機でのアクセント付きのe。
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf)、
    国際電信連合事務局（ベルン）、1928：A節「Signaux du code Morse」（41ページ）。
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf)、
    CCITT、1980：B19「Transmission of accented letters (other than e)」（40ページ）。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)、ITU、2009：
    文字a〜zとアクセント付きのe。数字、句読点、タイミング。
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf)、
    Dziennik Ustaw 1931 No. 36 item 275 — セイム（Sejm）の法令データベース：§ 88、記号付きのラテン文字。
    送るのが難しい場合は記号なしで送る。
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm)、
    ブラジルの郵便・電気通信業務の規則、1979年に廃止 — ブラジル大統領府：第161条、電報の文字はA〜Z。
    装置が再現できないアクセントは省く（§ 1）。

#### スペイン語

第131号のÁ Ñ Ü CH。Í Ó ÚはI O Uとして送ります。¿と¡は送りません。どの表にもなく、
文末の?や!が同じことを表すからです（!そのものは国際符号にないので`#`です）。

#### ポルトガル語

第131号のÁ。Ç Ã Õは加えていません。ブラジルの1901年の政令第4.053号はçとãoの国内用の符号を定めていましたが、
1951年の規則ではアクセントは省かれることになり、ポルトガルの1922年の規則は国際業務の符号だけを認めていました。

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf)、
  ポルトガル通信省、Diário do Governo、1960年11月30日：第131号（2628ページ）。
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755)、
  ブラジル大統領の政令 — 連邦上院の法令ポータル（表は1901年の法令集第II部677ページのスキャンで読んだ）：
  第138条「No serviço interior tem mais」、çとão。
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165)、ポルトガル商業通信省、
  Diário do Govêrno：第195条（280ページ）、国際業務に認められた符号のみ。

#### ドイツ語

第131号のÄ Ö Ü CH。Æ ØはÄ Öの符号で送り、Ä Öとして読み戻します。ßはssとして送ります。
ßが使えない場合についての、ドイツ語正書法の公式規則の§ 25 E2によります。

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf)、
  ドイツ語正書法評議会 — ニーダーザクセン州文部省が掲載したもの：§ 25 E2とE3。

#### オランダ語

第131号のÄ Ö Ü。Æ ØはÄ Öの符号で送り、Ä Öとして読み戻します。Ë ÏはE Iとして送ります。

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf)、
  オランダ王国、1959：第131号（211ページ）、フランス語の原文とオランダ語訳。

#### スウェーデン語

第131号のÅ Ä Ö。Æ ØはÄ Öの符号で送り、Ä Öとして読み戻します。

#### トルコ語

第131号のÖ Üと、国民教育省の職業学校向けモジュール（2012、2015）にあるŞ `----`。
Şの符号は第131号ではCHの符号ですが、トルコ語はCHを使いません。ØはÖの符号で送ります。
符号が見つからなかったÇとĞは記号を外して送り、ıとİはIとして送ります。

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf)、トルコの官報：
  第131号（11ページ）、フランス語の本文と並べたトルコ語。
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf)、
  国民教育省、アンカラ、2012：5ページ「ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir」。
  6ページ、図1.2「Mors alfabesi」。
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf)、
  国民教育省、アンカラ、2015：図2.2「Mors alfabesi」、同じ表。

#### ポーランド語

郵便電信省の1919年の命令にある9文字（Ą Ć Ę Ł Ń Ó Ś Ź Ż）に、郵便電信管理局の教本（1929年ごろ）の37の符号のとおり、
CHとÜを加えます。Ä É ÖはĄ Ę Óのセルを共有します。

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc)、
  ポーランド郵便電信省、1919年9月12日 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14、Polona：
  第4項（7ページ）、9文字の符号、国内通信用。
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1)、
  W. Jasiński、ワルシャワ郵便電信管理局、1929年ごろ — Polona：7ページ、1919年の命令。
  9ページ、37の符号からなるポーランド・ラテン字母。

#### フランス語

フランスで刊行された文書で、àとçの符号を示すものは見つからなかったので、ツールはポーランド軍事省の
モールス符号の送受信教育に関する指示（1928）§ 6の「Alfabet francuski」を読みます：
À Ç É（フランスの軍事出版社の教本2冊と同じ）と、第131号のÜ CH。指示がÀのセルに置いているÂはその符号で、
È ÊはÉの符号で送ります。読み戻すと、セルはその最初の文字になります（TRÈSはTRÉSと読み戻されます）。
Ë Î Ï Ô Ù Û Ÿは記号を外して、ŒはOEとして送ります。

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a)、
  ポーランド軍事省、ワルシャワ、1928 — Polona：§ 6「Znaki Morse'a wg. kolejności alfabetycznej」（6〜7ページ）、
  「Alfabet francuski」の列。
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247)、
  Charles-Lavauzelle et Cie, éditeurs militaires、1931 — Internet Archiveのスキャン：「Suppléments. I. Signaux Morse」
  （1071ページ）、ç、é è ê。
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co)、
  Capitaine RobertとCapitaine Dain、Charles-Lavauzelle et Cie、1935 — Internet Archiveのスキャン：
  「4° Lettres avec accent ou signe」（5ページ）、ä、à、ç、é、ö、ü。

### 国際符号で読む言語

- **イタリア語とインドネシア語**：記号の付いた文字の符号を示す文書は見つかりませんでした。国際符号で読み、
  記号の付いた文字は記号を外して送ります。
- **ヒンディー語**：インドの電信業務は1949年からヒンディー語のモールス通信を導入しましたが、
  それが公表した表は見つかりませんでした。見つかった唯一の表は言語学者の論文（A. R. Kelkar、1969）にあるもので、
  読み戻すための規則はありません。ヒンディー語は国際符号で読みます。

## 試してみる

Morse Code Translatorは[hobbyworker.me](https://hobbyworker.me/ja/services/morse-code-translator/)で動いています。

## 動作要件

- 最新のブラウザー：ChromeまたはEdge 123以降、Safari 17.5以降、Firefox 125以降。MDNの互換性データによると、
  ツールが使うもの（CSSの`light-dark()`、`Intl.Segmenter`）がすべてそろった最初のバージョンです。macOSのChromeで試しています。
- 音はWeb Audio APIで作り、ブラウザーが求めるとおり、押す操作があって初めて鳴り始めます。
- マイクには安全なページ（HTTPSまたは`localhost`）と訪問者の許可が必要です。`<iframe>`の中では、
  フレームがそれを許可していなければなりません（`allow="microphone"`）。音は`blob:`アドレスから読み込む`AudioWorklet`で読み取ります。
- 外部への通信はありません。ツールは、自身のファイルを読み込む以外のリクエストを送りません。そのファイルとは、
  モジュールとそのチャンクで、どれもモジュールと同じフォルダーから読み込みます。Content Security Policyでは、
  これらのファイルとマイクのワークレット（`script-src 'self' blob:`）、
  要素が自身のシャドウルートに入れるスタイル（`style-src 'unsafe-inline'`）を許可する必要があります。

## ビルド

```sh
npm install
npm run dev     # デモページ（ポート5198）。言語、テーマ、幅を切り替えられる
npm test        # 単体テスト（Vitest）
npm run check   # フォーマット、型、すべてのimportが内側を向いていることの検査
npm run build   # dist/morse-code-translator.js、そのチャンク、THIRD_PARTY_LICENSES.txt
```

ビルドとテストはNode.js 24で確認しています。

`dist/morse-code-translator.js`はSvelteを含むESモジュールで、読み込まれると`<morse-code-translator>`を登録します。
その隣に、必要になったときに読み込まれるファイルがあります。各言語の文言と解説（`morse-code-translator-en-….js`、
`morse-code-translator-ko-….js`）と、2つの中国語の電碼本（`morse-code-translator-codebook-tables-….js`）です。
これらを1つのフォルダーにまとめて置き、`THIRD_PARTY_LICENSES.txt`も一緒に配布してください。

`src/data/codebook-tables.ts`の電碼本は手で書いたものではなく、生成したものです。
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>`が、`Unihan_OtherMappings.txt`
（[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)の中）とCNS 11643の対照表
（[MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)）から作り直します。

## 使い方

1. 1つ目のタブ「**Translate**」：「**Text**」欄に入力すると「**Morse code**」欄にモールス符号が現れます。
   モールス符号をその欄に入れると、テキストが現れます。
2. 「Text」欄の下の「**Morse code language**」は、モールス符号をどの表で読み戻すかを示します。
   別の言語を選ぶと、「Morse code」欄をその言語で読み直します。その下の行は表の出典を示し、
   押すと「Guide」のその言語のページが開きます。
3. 「Morse code」欄の下で「**Notation**」（表記）と「**Playback speed**」（再生速度）を選び、
   「**Play**」で聞き、「**WAV**」で保存します。
4. 欄の下で、モールス符号を入れる方法を選びます：「**Keys**」、「**Telegraph key**」、「**Audio file**」、「**Microphone**」。
   どれも読み取ったものを「Morse code」欄の末尾に入れます。それぞれのオプションはその上にあります：
   「**What the keys hold**」、「**Telegraph key speed**」、マイクの「**Listening speed**」。
5. 上部の「**Layout**」で、欄を左右に並べるか上下に重ねるかを選びます。
6. 2つ目のタブ「**Guide**」は、言語の一覧と、選んだ言語のページを表示します。
   タブを開いたときに選ばれているのは、そのとき読んでいる言語です。「Translate」タブを離れると、音とマイクは止まります。

## ページに組み込む

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

この要素に独自の属性はありません。

- 言語は、要素の`lang`、なければ最も近い祖先の`lang`（通常は`<html lang>`）で決まり、その値が変われば切り替わります。
  どの要素にも指定がない場合に限り、ブラウザーの言語を使います。対応する言語は`en` `ko` `ja` `zh-hans` `zh-hant`
  `id` `es`（スペイン）`es-419`（ラテンアメリカ）`fr` `pt`（ポルトガル）`pt-br`（ブラジル）`vi` `de` `it` `pl` `ru` `th` `ar`
  `nl` `sv` `tr` `hi`で、`zh-TW`や`pt-BR`のようなタグは対応する言語に読み替えます。画面と解説はいずれの言語にも対応し、
  最初のモールス符号の言語もページの言語で決まります。アラビア語では、
  ツールは右から左へ配置され、モールス符号は左から右のままです。
- ライトかダークかはCSSの`color-scheme`で決まり、既定ではデバイスの設定に従います。ページのダークモードに合わせるには、
  要素に`color-scheme`を指定します。`morse-code-translator { color-scheme: inherit; }`ならページの値を引き継ぎます。
  ページがダークの間だけ`morse-code-translator { color-scheme: dark; }`を指定する方法もあります。
- 要素はコンテナーから与えられた幅いっぱいに広がり、幅が狭いときは配置を変えます。
- 何も保存しません。`localStorage`もクッキーも使わず、ページのアドレスにも何も入れません。入力したテキスト、
  選んだ音声ファイル、マイクが拾った音はページを閉じるまでページの中にとどまり、オプションは最初の値に戻ります。
- 訪問者の操作は`morse-code-translator`イベントとして送られます（バブリングし、composedです）。`detail`に入るのは種類、
  言語、速度、結果だけで、書いたテキストやモールス符号、音、ファイルの名前や中身、
  マイクが拾った音が入ることはありません。テキストの入力、キーや電鍵での入力、速度のスライダーは、
  1.5秒止まってから送られます。

  | `detail.type` | 送るとき                                                                                                 | ほかのフィールド                                                                                                                                                                                                  |
  | ------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | 「Text」欄か「Morse code」欄に手で書いたとき。空の欄と、同じ言語で同じ内容をもう一度書いたものは送らない | `direction`（`encode`、`decode`）、`language`、`result`（`ok`、対応するものがない部分があったときは`unknown`）                                                                                                    |
  | `language`    | モールス符号の言語が変わったとき                                                                         | `language`、`how`（`manual`、テキストに合わせて変わったときは`automatic`）                                                                                                                                        |
  | `play`        | 再生するものがある状態で「Play」を押したとき                                                             | `wpm`、`result`（`playing`、ブラウザーで音が出ないときは`silent`）                                                                                                                                                |
  | `download`    | WAVファイルをダウンロードしたとき                                                                        | `wpm`、`result`（`saved`、`failed`）、`format`（`wav`）                                                                                                                                                           |
  | `input`       | 「Keys」か「Telegraph key」でモールス符号を入れたとき                                                    | `way`（`keys`、`telegraph_key`）、`language`、電鍵では読み取ったときの`wpm`                                                                                                                                       |
  | `recording`   | 音声ファイルを読んだとき                                                                                 | `result`（`read`、`no_tone`、`unreadable`）、読めたときは`wpm`、`format`（`wav`、`mp3`、`m4a`、`ogg`、`webm`、`flac`、`other`）                                                                                   |
  | `microphone`  | マイクを開始または停止したとき                                                                           | `action`（`start`、`stop`）。開始時は`result`（`listening`、`refused`、`missing`、`busy`、`unsupported`）、停止時は`wpm`（何も聞こえなかったときは`null`）                                                        |
  | `setting`     | オプションを選んだとき、または速度を設定したとき                                                         | `setting`（`layout`、`keys`、`notation`、`key_speed`、`listen_speed`）と`value`（選んだもののIDをスネークケースにしたもの。例：`text_over_morse`）。または`setting`（`play_wpm`、`key_wpm`、`listen_wpm`）と`wpm` |
  | `tab`         | タブを選んだとき                                                                                         | `tab`（`translate`、`explain`、`keys`、`telegraph_key`、`recording`、`microphone`）                                                                                                                               |
  | `explain`     | 「Guide」で言語のページを選んだとき                                                                      | `language`、`from`（`list`、モールス符号の言語の下の行から開いたときは`basis`）                                                                                                                                   |

  `language`は`international`か、言語のコード（`ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de` `pl`
  `nl` `sv` `tr` `vi`）です。

`TAG`、`EVENT`、`LOCALES`、`isRightToLeft`と、`Locale`型、`LanguageTag`型、`TranslatorEvent`型をエクスポートしています。

独自のビルドを作れば、ツールに2つの部品を追加できます。`buttonRowItem()`はモールス符号を入れる方法の並びの末尾に描画する
Svelteコンポーネントを、`footer()`は最下部に描画するコンポーネントを返します。どちらも表示中の言語
（`{ language }`、`PartProps`型）を受け取り、ツールのシャドウルートの中に、ツールの配色（`--mct-*`カスタムプロパティ）で描画されます。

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

`src/app/index.ts`は何も登録しないので、サブクラスが`morse-code-translator`という名前を使えます。
ソースは`vite.config.ts`で設定したパスエイリアス（`$domain`、`$data`、`$presentation`、`$ui`）を使って書かれ、
チャンクをモジュールの隣から`import()`で読み込みます。これをコンパイルするビルドには同じエイリアスが必要です。

## 構成

```
src/
├── domain/         各言語の表と規則、テキストとモールス符号の相互変換、タイミング、音からの周波数と速度の検出、WAVファイルの生成（入出力なし）
├── data/           音、マイク、音声ファイルとダウンロード、タイマー、ページの言語、電碼本
├── presentation/   UIが描画する内容：入力欄、選択肢、キー、電鍵、音声ファイル、マイク、再生、解説
├── ui/             UI（Svelte）、文言（words/）、解説のページ（explain/）
└── app/            <morse-code-translator>要素。index.tsは公開APIで何も登録しない。main.tsはバンドルのエントリーポイント
tests/              Vitest：各言語の表と規則、タイミング、音から読み取る周波数と速度（ツールが保存したファイルを読み戻す）、WAVファイル、入力欄、キーと入力、解説
scripts/            電碼本を作るmake-codebooks.mjsと、すべてのimportが内側を向いていることの検査：ui → presentation → domain ← data
licenses/           電碼本のデータ（Unicode、CNS 11643）のライセンス表示と、CC BY-SA 4.0
docs/               これらのREADME
index.html          デモページ
```

Svelteをimportするのは`ui`と`app`だけで、`npm run check`がこれを確認します。各言語の文言は英語と同じキーを持ち、
型チェッカーがこれを確認します。

## 制限事項

- 異なる速度でもまったく同じに聞こえるメッセージがあり、音をどう読んでも区別できません。
  毎分40語のTTTは毎分13⅓語のSと、毎分15語のTTTTTは毎分5語の数字5と同じです。
  すべての符号が同じ長さのファイルは、毎分20語に近いほうの速度で読みます。推測が外れたら欄を直してください。
- マイクは一度に1つの音しか聞き取れず、雑音、ほかの音、不安定な手は読み誤りの原因になります。実際のマイクで試し、
  ChromeとSafariでは録音をマイクとして入力しても試しました。無線機ではまだ試していません。
- 読み戻したモールス符号は大文字で、1つの言語で出てきます。切替符号のない2つの文字体系（たとえばハングルと仮名）は
  1つの言語で読み戻され、ツールはそのことを表示します。
- ベトナム語は記号付きではなく、電信用のつづり（VIEETJ）で読み戻されます。複数の文字が入ったセルは、
  その最初の文字として読み戻されます（タイ語のไはใ、フランス語のÈはÉ）。
- どの表にもない文字は`#`になります。一部の通信士が送る、規格外の句読点（`!`、`&`）もそうです。
- 音の高さと音量は固定です（600 Hz）。

## ライセンス

MITライセンスです。[LICENSE](../LICENSE)を参照してください。`src/data/codebook-tables.ts`にある2つの中国語の電碼本の番号は、
Unicode License v3とOpen Government Data License, version 1.0です。[licenses/data.txt](../licenses/data.txt)を参照してください。
Svelteと電碼本のデータのライセンスは、ビルド時に生成される`THIRD_PARTY_LICENSES.txt`にあります。
冒頭のアイコンはCC BY-SA 4.0 — [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)を参照してください。
