<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">網頁版Morse Code Translator</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hant/services/morse-code-translator/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/morse-code-translator/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個Web Component，能把文字轉換成摩斯電碼、把摩斯電碼轉換回文字，把它當成聲音播放，把聲音儲存為WAV檔，
還能從按鍵、用手按下的電鍵、音訊檔或麥克風讀取摩斯電碼。除了國際電碼，它還能書寫和讀取另外16種語言的摩斯電碼——
韓文、日文、中文（兩本電碼本）、俄文、阿拉伯文、泰文、越南文，以及8種使用拉丁字母的語言——每一種都依據某個標準、
法規或手冊中的電碼表，出處在工具中和[下文](#摩斯電碼的語言及其出處)中註明。一切都在瀏覽器內完成：
輸入的文字、選擇的音訊檔和麥克風聽到的聲音都不會傳送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="停在「Translate」分頁的Morse Code Translator：「Text」框中是「KOREA 한국」，「Morse code」框中是它的摩斯電碼，拉丁字母之前和諺文之前各有一個起始信號-.-.-。「Text」框下方是摩斯電碼的語言한국어（韓文）及其出處——韓國關於無線電臺運用的規定，附表1；「Morse code」框下方是「Notation」、「Play」、「WAV」和播放速度。再往下是輸入摩斯電碼的方式——「Keys」、「Telegraph key」、「Audio file」、「Microphone」——以及按鍵：點、劃、字母間隔、音節間隔、詞間隔和退格">
  </picture>
</p>

| 輸入的文字    | 摩斯電碼的語言   | 摩斯電碼                                                      | 讀回的結果     |
| ------------- | ---------------- | ------------------------------------------------------------- | -------------- |
| SOS           | 國際（拉丁字母） | `... --- ...`                                                 | SOS            |
| Hello, world! | 國際（拉丁字母） | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | 韓文             | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | 韓文             | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | 日文             | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | 日文             | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | 俄文             | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | 阿拉伯文         | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | 泰文             | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | 簡體中文         | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | 繁體中文         | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | 越南文           | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | 德文             | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | 西班牙文         | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | 波蘭文           | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | 土耳其文         | `---- . -.- . .-.`                                            | ŞEKER          |

- **雙向**：一個「Text」框和一個「Morse code」框；在任一框中輸入，另一個框會立即跟著變化。
  沒有信號的字元在「Morse code」框中顯示為`#`（上表中的`!`），不對應任何字元的信號在「Text」框中顯示為`#`。
  文字逐字轉換成摩斯電碼，每個字元使用它所在的電碼表，因此混用多種文字的文字內容也能轉換。
- **聲音**：「**Play**」（播放）以600 Hz的音調、依播放速度（每分鐘5到40個詞，一開始為20個詞）播放「Morse code」框的內容。
  「**WAV**」（Download WAV）把同樣的聲音儲存為`morse-code.wav`：16位元PCM、單聲道、8,000 Hz，前後各有0.2秒的靜音。
  取樣由工具自己產生，因此在每種瀏覽器中得到的檔案都相同。
- **Keys**（按鍵）：框下方用來輸入摩斯電碼的鍵帽。「**What the keys hold**」（按鍵內容）：
  「**Dot and dash**」（點和劃，另有間隔鍵和退格鍵）、「**Per character**」（摩斯電碼的語言中每個字元各一個鍵，
  鍵上標有它的信號）或「**Both**」（兩者都有）。韓文另有音節間隔鍵。在「Per character」中，有切換信號的語言有對應的鍵：
  「**Hangul/Latin**」、「**To Latin**」、「**To kana**」、「**To Cyrillic**」、「**To Arabic**」、「**To Thai**」。
- **Telegraph key**（電鍵）：一個大鍵：按住時發聲，短按是點，長按是劃。選取後，空白鍵也可以使用。
  它依手的速度讀取（「**Follow the hand**」，從每分鐘12個詞開始），或依「**Set speed**」（設定的速度）讀取，
  這個速度與播放速度分開設定。
- **Audio file**（音訊檔）：選擇一段摩斯電碼的錄音，工具會根據整段錄音自行找出音調（200到3,000 Hz之間）和速度，
  並說明讀到了什麼（「Read at 600 Hz, 20 words a minute.」）。瀏覽器能開啟的聲音它都能讀取；
  在Chrome中，WAV、MP3、M4A（AAC）、Ogg（Opus）和FLAC都能開啟。工具儲存的檔案在每分鐘5到40個詞的速度下都能照原樣讀回。
- **Microphone**（麥克風）：麥克風聽到的內容會邊聽邊寫進「Morse code」框。它依找到的速度讀取（「**Follow the sender**」），
  或依「**Set speed**」讀取（一開始為每分鐘20個詞）：因為是邊聽邊讀，它無法像讀檔案那樣等整則訊息聽完再找速度；
  在每分鐘10個詞以下，跟隨速度會讀錯開頭的幾個字母。播放聲音時聆聽會停止，開始聆聽時播放會停止。
- **Morse code language**（摩斯電碼的語言）：位於「Text」框下方，是讀回摩斯電碼時使用的電碼表——
  因為信號本身不會說明它是用哪種文字發送的：`.-`在國際電碼中是A，在韓文中是ㅗ，在日文中是イ，在俄文中是А，
  在阿拉伯文中是ا，在泰文中是า。如果有對應頁面語言的電碼表，它一開始就是頁面的語言，否則是國際電碼；
  當你寫下所選語言無法讀回的文字時，它會切換到能讀回的語言。下方的一行註明該電碼表的出處，
  按一下即可開啟「Guide」中該語言的頁面。
- **版面與記法**：兩個框可以左右並排或上下排列，哪一個在前都可以；點和劃寫作`.` `-`或`·` `−`。
  兩個框高度一致，在輸入摩斯電碼時始終顯示末尾。
- **Guide**（說明）：第二個分頁：每種語言一頁，內容包括它的電碼表依據什麼、直接以工具所用的那張表繪出的電碼表、
  在文件沒有規定之處工具所做的決定，以及出處。

<p align="center"><img src="../.github/keys.png" width="720" alt="「Translate」分頁：「Text」框中是「NHKテレビ」，摩斯電碼的語言是日本語（日文），「What the keys hold」設為「Per character」：有數字、依五十音圖順序排列的假名、濁音符和半濁音符以及標點的鍵帽，每個鍵下方標有它的信號，然後是「To Latin」、「Word space」和退格鍵"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="開啟日文頁面的「Guide」分頁：左側是語言清單，每種語言下方註有出處；右側是該電碼表所依據的文件——日本《無線局運用規則》附表第1號——以及假名表，每個假名都附有它的信號和具有相同信號的國際電碼字母"></p>

工具的介面和說明提供22種語言，並跟隨所在頁面的語言；其他語言會顯示英文。
配色跟隨裝置的淺色或深色設定，頁面傳遞自己的設定時則跟隨頁面。

本儲存庫的原始碼採用MIT授權條款。`src/data/codebook-tables.ts`中兩本中文電碼本的編號是取自
Unicode漢字資料庫（Unicode License v3）和CNS 11643對照表（Open Government Data License, version 1.0）的資料——
請參閱[`licenses/data.txt`](../licenses/data.txt)。最上方的圖像僅供展示：它不適用MIT授權條款，而是採用CC BY-SA 4.0
（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），從本儲存庫建置的版本不包含它。

## 摩斯電碼的語言及其出處

工具使用的每一張電碼表都取自一份文件——標準、法律或法規，或手冊——並閱讀了原文；沒有任何信號是憑記憶寫下的。
文件沒有說明做法的地方（表中沒有的字母怎麼發送、同一段文字中怎麼在兩張表之間切換），由工具決定，
並在說明中註明這是工具的決定。工具中的「Guide」為每種語言提供一頁，列有同樣的出處和完整的電碼表。

| 摩斯電碼的語言                           | 電碼表                                                       | 切換到拉丁字母及切換回來  |
| ---------------------------------------- | ------------------------------------------------------------ | ------------------------- |
| 國際（拉丁字母）                         | ITU-R M.1677-1建議書（2009）                                 | —                         |
| 韓文                                     | 《무선국의 운용 등에 관한 규정》（大韓民國），附表1          | 雙向皆為`-.-.-`           |
| 日文                                     | 《無線局運用規則》（日本），附表第1號，和文                  | ラタ`...-.`和ホレ`-..---` |
| 簡體中文                                 | 《标准电码本（修订本）》（1983）的四位數編號                 | —（數字為國際電碼）       |
| 繁體中文                                 | 《電碼新編》（1976）的四位數編號                             | —（數字為國際電碼）       |
| 俄文                                     | 蘇聯民用航空部，國際航空電信指南（1974）                     | 雙向皆為`-.-.-`           |
| 阿拉伯文                                 | 美國陸軍部，TM 11-459（1943），附錄VII                       | 雙向皆為`-.-.-`           |
| 泰文                                     | 泰國皇家海軍，海軍通信程序手冊（2012），203.2                | EG EG和ท ท                |
| 越南文                                   | 第44-CP號議定（1961）第30條的電報拼寫，以國際電碼發送        | —                         |
| 西班牙文、葡萄牙文、德文、荷蘭文、瑞典文 | ITU電報規則（日內瓦，1958），第131號                         | —                         |
| 土耳其文                                 | ITU電報規則（1958）第131號，以及國民教育部的教材模組（2012） | —                         |
| 波蘭文                                   | 波蘭郵電部1919年9月12日的命令                                | —                         |
| 法文                                     | 波蘭軍事部關於摩斯電碼收發訓練的指示（1928），§ 6            | —                         |

### 時長、速度和書寫

- **時長**：ITU-R M.1677-1建議書第2節規定的長度：一劃等於三個點；一個字母內各部分之間的間隔為一個點，
  字母之間為三個點，詞之間為七個點。聲音依這些長度播放，音訊檔、麥克風和電鍵也依同樣的比例讀取。
- **速度**：建議書沒有規定速度。「每分鐘詞數」計算的是每分鐘能發送多少次PARIS這個詞：
  PARIS連同其後的間隔共長50個點，因此在每分鐘20個詞時，一個點持續60毫秒。
- **書寫**：建議書沒有規定摩斯電碼怎麼書寫。工具把點寫作`.`，劃寫作`-`（或`·` `−`），字母之間用一個空格，
  詞之間用`/`。在「Morse code」框中，它也接受寫作`·`或`•`的點，寫作`−`、`–`或`_`的劃，
  以及用`|`或三個以上空格分隔的詞。

### 國際（拉丁字母）

- **電碼表**：ITU-R M.1677-1建議書第1.1節中的字母、數字、標點符號和信號，不含其中沒有的任何字元。
  乘號×當成X發送（3.2），「邀請發送」是K的信號；兩者讀回時都是字母。
- **工具的決定**：建議書中沒有的字元（`!` `&` `$` `;` `%`等）變為`#`。帶有建議書中沒有的符號的拉丁字母
  （à、ç、ñ、ö等）去掉符號發送——ß當成ss（德文正字法官方規則§ 25 E2），đ當成d，œ當成o和e。
  像Ł這樣本身是一個字母、而不是加了符號的字母，會把摩斯電碼的語言切換為擁有它的語言。
- **出處**：[Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，
  國際電信聯盟（ITU），2009年10月：1.1 字母、數字、標點符號和信號；2 時長；3.2 乘號。

### 韓文

- **電碼表**：《무선국의 운용 등에 관한 규정》（無線電臺運用等相關規定，韓國中央電波管理所的告示）附表1，
  「1. 無線電報用摩斯電碼——A. 韓文」：14個子音和12個母音。每個都是國際電碼中某個拉丁字母的信號
  （`.-`在那裡是A，在這裡是ㅗ）。數字和標點符號是國際電碼的。
- **工具的決定**
  - 電碼表中沒有緊音ㄲ ㄸ ㅃ ㅆ ㅉ和母音ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ的信號；《韓文正字法》第4項附註1把它們列為
    「由兩個以上字母組合書寫」的字母。它們都依組成它們的字母、按書寫順序發送（ㅙ當成ㅗ ㅐ），複合收音（ㄳ ㄺ …）也是如此。
  - 規定沒有規定音節之間的間隔。IARU的「Ethics and Operating Procedures for the Radio Amateur」韓文版註明
    諺文字元之間為五個點；工具在字母之間留三個點、音節之間五個點、詞之間七個點，書寫時音節之間隔兩個空格。
    沒有音節間隔的摩斯電碼會像韓文鍵盤那樣組合成音節，因此緊音可能以另一種方式出現
    （`-.- . .-- .-- .`可以是아빠，也可以是압바）。
  - 文字在諺文和拉丁字母之間切換的地方，發送起始信號`-.-.-`——它是國際電碼的起始信號，
    也是該規定中的「통신개시의 신호」（通信開始信號），在兩張表中都不是字元——讀取時也在這裡切換電碼表。
    這是工具自己的做法，並不是規定為此設定的信號。
- **出處**
  - [무선국의 운용 등에 관한 규정（無線電臺運用等相關規定）](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정)，
    大韓民國中央電波管理所——國家法令資訊中心：附表1「1. 無線電報用摩斯電碼」，A. 韓文；其中各種信號裡的「通信開始信號」。
  - [한글 맞춤법（韓文正字法）](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162)，
    文化體育觀光部告示第2017-12號——國立國語院：第4項附註1。
  - [아마추어무선 운용윤리와 운용절차（Ethics and Operating Procedures for the Radio Amateur，韓文版）](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf)，
    國際業餘無線電聯盟（IARU）：第25頁，譯者關於諺文字元之間間隔的註釋。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：起始信號；數字和標點符號。

### 日文

- **電碼表**：《無線局運用規則》（無線電臺運用規則）附表第1號「1 和文」及其註釋。數字和表中沒有的標點是國際電碼的。
- **工具的決定**
  - 濁音和半濁音假名當成該假名加゛或゜發送，讀回時再組合（ガ是カ和゛）。平假名當成片假名發送，
    小假名當成大假名發送，半形當成全形發送：がっこう讀回為ガツコウ。漢字數字一到〇當成1到0發送，並讀回為1到0。
    漢字、句號。和引號「不在表中，變為`#`。
  - 文字從假名轉為拉丁字母時發送ラタ`...-.`，轉回時發送ホレ`-..---`——它們是同一規則附表第2號中僅限國內使用的略語。
    在文字中用它們切換電碼表是工具自己的做法，訊息末尾也不加ラタ。規則最初公布時（1950）的「和欧文切替符号」ツツ
    已不在現行規則中，因此不使用。
  - 假名鍵依五十音圖的順序排列，雖然規則依伊呂波順序列出它們。
- **出處**
  - [無線局運用規則（無線電臺運用規則）](https://laws.e-gov.go.jp/law/325M50080000017)，1950年電波監理委員會規則第17號——
    e-Gov法令檢索：第12條；附表第1號「1 和文」及其註釋；附表第2號「2 (2) 僅限國內使用的略語」，ホレ和ラタ；第29條第3項。
  - [官報 号外第126号（官報，號外第126號，1950年11月30日）](https://dl.ndl.go.jp/pid/2963714/1/33)，大藏省印刷局——
    國立國會圖書館數位典藏：公布時的規則，附表第2號中有「和欧文切替符号」ツツ（第42頁）；
    和文表（第32–33頁）與現行的相同。
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt)，
    Unicode聯盟：30AC KATAKANA LETTER GA，分解為30AB（カ）和3099（濁音符）。

### 簡體中文和繁體中文

- **電碼表**：漢字當成它在電報電碼本中編號的四位數字發送，自成一個詞：發自或發往中國的電報可以用四位數字組書寫
  （ITU電報規則，1958，第142號）。電碼本有兩本，因此語言也有兩種：**簡體中文**讀取《标准电码本（修订本）》
  （人民邮电出版社，1983；7,078字），**繁體中文**讀取《電碼新編》（1976；9,026字）。
  `zh-hans`頁面一開始用前者，`zh-hant`頁面一開始用後者。
- **編號的來源**：Unicode漢字資料庫的kMainlandTelegraph和kTaiwanTelegraph屬性：暫定（Provisional）屬性，
  源自1984年的一份轉換表，並於2018年對照兩本書做了更正。《電碼新編》中有61格依CNS 11643對照表如今在該位置的字形讀取
  （爲讀作為）；印刷的字形也以同一編號發送。該表由`scripts/make-codebooks.mjs`產生，不是手寫的。
- **工具的決定**
  - 拉丁字母、數字和標點是國際電碼的。句號。當成國際電碼的句點，頓號、當成逗號，「」『』當成引號發送。
    不使用電碼本中的三字母信號、漢字以外字元的編號，以及ITU的縮寫數字。
  - 電碼本中沒有的字元變為`#`；簡體字和繁體字不互相替換——寫下另一本電碼本更能讀取的文字時，語言會切換為那一種。
  - 讀回時，只由四位數字組成的詞就是電碼本中該編號的字元，漢字前後連寫。文字中的四位數字也會讀回為字元。
  - 漢字也是日文和韓文的文字：當摩斯電碼的語言是日文或韓文，或文字中有假名或諺文時，漢字不編號（`#`）。
    在其他語言中，寫下漢字會把語言切換為中文。
  - 兩本電碼本是一個約60 kB的獨立檔案，在第一次選擇中文語言、寫下漢字或開啟「Guide」的中文頁面時載入；
    在此之前，漢字顯示為`#`。
- **出處**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf)，
    ITU，1959——ITU圖書館與檔案館：第19條第142號，發自或發往中國的電報中的四位數字組；
    第16條第124–126號，數字和縮寫數字信號。
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)，
    Unicode聯盟，2026：kMainlandTelegraph和kTaiwanTelegraph，每個字的編號。
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/)，Unicode聯盟，2026：
    兩個屬性的說明——暫定（Provisional），源自1984年的一份轉換表（漢字電報コード変換表）。
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf)，Jaemin Chung，
    Unicode技術委員會文件L2/18-096，2018，以及
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf)，L2/18-289，2018：
    對照兩本書更正的值，附有書頁的圖片。
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301)，中华人民共和国邮电部 编，人民邮电出版社，
    1983——日本國立國會圖書館的書目紀錄。
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961)，數位發展部，2026——
    依Open Government Data License, version 1.0開放的資料：0000–7902各格如今的字形。

### 俄文

- **電碼表**：蘇聯民用航空部《Методические указания по вопросам международной авиационной электросвязи》（1974）
  附錄4中的31個俄文字母。在俄羅斯現行法律中沒有找到西里爾字母摩斯電碼表：體育部的無線電運動規則（2022）
  把摩斯電碼定義為ITU-R M.1677-1，沒有給出西里爾字母的電碼表。數字和標點是國際電碼的；
  該指南標為「僅在蘇聯使用」的標點（句號`......`、逗號`.-.-.-`等）不使用，因為現行規則把摩斯電碼定義為國際電碼。
- **工具的決定**
  - Ъ不在該指南中：它是`.--.-.`，蘇聯S. N. Arkhipov的海軍教材（1949）和美國陸軍部的TM 11-459（1943）都這樣給出——
    也就是國際電碼的@，因此俄文中的@要切換到拉丁字母發送。
  - Ё當成Е發送。
  - 文字在西里爾字母和拉丁字母之間切換的地方，與韓文一樣發送起始信號`-.-.-`——這些文件沒有給出切換信號。
  - 按鍵依照ЙЦУКЕН鍵盤排列。
  - 「Guide」的頁面從1856年的敕令（《法律全集》第30631號）及其電碼表講起，介紹電碼表的歷史。
- **出處**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974)，
    蘇聯民用航空部，1974——Internet Archive上的掃描檔：附錄4，「Сигналы международного кода Морзе」（第94頁）。
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    和[отд. 2](https://elib.shpl.ru/ru/nodes/350)，俄羅斯帝國，1856——俄羅斯國家公共歷史圖書館電子圖書館：
    1856年6月21日第30631號（第366頁）及其電碼表（第204頁）。
  - [Правила вида спорта «радиоспорт»（無線電運動規則）](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/)，
    俄羅斯體育部2022年3月28日第230號令：1.24，摩斯電碼的定義；18.1.2.4，時長；18.2.4.29，西里爾字母的無線電報。
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf)，
    美國陸軍部，1943——govinfo.gov：附錄VII，2「Russian Morse characters」（第71頁），Ъ。
  - [Наблюдение и связь на военном корабле（第3版）](https://archive.org/details/nabljudenieisvjaznavoennomkorable74)，
    S. N. Arkhipov——蘇聯武裝力量部軍事出版社，1949——Internet Archive上的掃描檔：附錄II，「Азбука Морзе」（第89頁），Ъ。

### 阿拉伯文

- **電碼表**：沒有找到阿拉伯國家或ITU發布的電碼表，因此工具讀取美國陸軍部TM 11-459（1943）附錄VII 3的電碼表：
  28個字母和ء。同一幅圖同年也刊登在美國無線電中繼聯盟（American Radio Relay League）的期刊QST上，
  文章說這張表於1936年得自上埃及一個電報局的報務員——這是同一張表的兩次印刷，而不是相互印證的兩張表。
  其中8個字母與1936年一篇關於埃及和蘇丹所用系統的文章一致。兩次印刷都把`...-`這一格畫成沒有ض的點；
  QST在1943年3月做了更正，工具寫作ض。
- **工具的決定**
  - 表中沒有的字母當成它所依附的字母發送：ة當成ه，أ إ آ ٱ當成ا，ؤ當成و，ئ ى當成ي（表中的ى寫作ي）。
    短母音和延長符ـ不發送，與QST所說的一致。
  - 阿拉伯-印度數字和東阿拉伯-印度數字當成0–9發送，، ؟當成國際電碼的逗號和問號發送；؛為`#`。
  - 文字在阿拉伯字母和拉丁字母之間切換的地方，與韓文一樣發送`-.-.-`。
  - 按鍵依照阿拉伯文鍵盤排列。「Text」框採用所寫第一個字母的方向。
- **出處**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf)，
    美國陸軍部，1943——govinfo.gov：附錄VII，3「Arabic Morse characters」（第72頁）。
  - [QST, January 1943](https://archive.org/details/sim_qst_1943-01_27_1)，American Radio Relay League——
    Internet Archive上的掃描檔：W. H. Worrell，「The Arabic Telegraphic Alphabet」（第34頁），以及作者簡介（第16頁）。
  - [QST, March 1943](https://archive.org/details/sim_qst_1943-03_27_3)，ARRL：「Feed Back」（第90頁），表示ḍ的字母上漏掉的點。
  - [Bantu Studies, vol. 10, no. 1 (March 1936)](https://archive.org/details/african-studies_1936-03_10_1)，A. N. Tucker，
    「African Alphabets and the Telegraph Problem」——學術期刊上的文章：第67–68頁，埃及和蘇丹發送阿拉伯文所用系統的8個字母。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：
    只有拉丁字母、數字和標點，其阿拉伯文版本也是如此。

### 泰文

- **電碼表**：沒有找到泰國法律或NBTC發布的電碼表，因此工具讀取泰國皇家海軍
  《หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี》（2012）203.2的電碼表。泰國皇家空軍的
  《ตำราวิชาปฏิบัติการสื่อสาร》（2024）和泰國青少年百科全書（第7冊）一致與它不同之處，工具依從這兩者：
  ็為`---..`（海軍給出的是`.-.-`，即แ的信號），ๆ為`---.-`，ฯลฯ為`-.---`（海軍把這兩個顛倒了）。
- **工具的決定**
  - 同一格中的字母共用該格的信號，讀回時為該格的第一個字母（ฆ讀作ค，ไ讀作ใ）。ั้和ฯลฯ各為一個信號。
    表中沒有的ฃ ฅ ๅ當成讀音相同的ข ค า發送，ฤา當成ฤ和า發送。泰文數字當成0–9發送。字元依書寫順序發送。
  - ๊與數字7的信號相同，็與數字8的信號相同：๊只有緊接在子音或寫在上下方的母音之後時才讀作它本身，
    ็只有緊接在子音之後時才讀作它本身；在這些位置上的7或8要切換到拉丁字母發送。
  - 泰文詞與詞之間的空格當成表中的空格符號`.--.--`（2.8.2）發送；空軍給出的`.-..--`也讀作空格。
  - 文字轉為拉丁字母時發送EG EG，轉回時發送ท ท（手冊的2.7，用於海軍本身的電文），相隔一個字母間隔：
    `. --. . --.`、`-..-- -..--`。EG EG只在讀泰文時當成信號讀取，ท ท只在讀國際電碼時當成信號讀取。
    把它們用於任何文字是工具自己的選擇。
  - 子音鍵依ก到ฮ的順序排列。
- **出處**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf)，泰國皇家海軍海軍通信與資訊技術局，2012：
    203「สัญญาณมอร์สสากล และสัญญาณมอร์สไทย」（第39–42頁）——電碼表、數字、混合電文、時長、空格符號。
  - [ยุคแรก（第一個時代）](https://www.ncit.navy.mi.th/The-first-era)，泰國皇家海軍海軍通信與資訊技術局：
    泰文摩斯電碼自1912年11月1日（佛曆2455年）起正式使用。
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf)，
    泰國皇家空軍通信電子局，2024：「ประมวลสัญญาณมอร์สไทย」（第27–29頁）——็、ั้、ๆ、ฯลฯ的信號和空格符號。
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272)，泰國青少年百科全書基金會——
    奉王命編纂的百科全書，不是法規或手冊：「โทรคมนาคม (ภาคแรก)」，第269頁，
    1912年11月1日首次使用的泰國電報摩斯電碼表及其註釋。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：數字和標點。

### 越南文

- **電碼表**：沒有越南文字母的摩斯電碼表。帶符號的字母和聲調用A–Z字母拼寫出來——
  也就是政府會議第44-CP號議定（1961）所頒布條例第30條的電報拼寫——再以國際電碼發送：
  Ă AW、Â AA、Đ D、D Z、Ê EE、Ô OO、Ơ OW、Ư W、ƯƠ WO；聲調sắc S、huyền F、hỏi R、ngã X、nặng J。
  該議定只讀過一個私營法律資料庫轉錄的文本，說明中也如此註明。
- **工具的決定**（該條沒有規定）
  - 聲調字母放在詞尾——詞是一串連續的拉丁字母（Hoàng當成HOANGF）；用連字號連接的詞每一部分單獨處理；
    一個詞中有兩個聲調符號時依序放置（Hànội當成HANOOIFJ）。Việt Nam當成VIEETJ NAM發送，Đức當成DWCS，người當成NGWOIF。
  - 沒有任何越南文符號的文字照原樣發送（d當成D）。只要有一個，所有的d都當成Z發送——混在其中的其他語言的詞也一樣。
  - 僅在摩斯電碼的語言為越南文時如此；此時母音上的符號依越南文讀取（É是E和S）。在其他語言中，
    越南文字母當成去掉符號的字母發送，越南文的文字也不會切換語言。
  - 讀回時，拼寫保持原樣（VIEETJ）：沒有文件給出恢復符號的規則。按鍵是國際電碼的按鍵。
- **出處**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh)，
    政府會議（Hội đồng Chính phủ），1973年被取代——私營法律資料庫caselaw.vn的轉錄：條例第30條，代替符號使用的字母。
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh)，
    政府會議——caselaw.vn的轉錄：第2條，取代1961年的條例；電報條例第32條，「phải đánh dấu hoặc dùng chữ cái thay dấu」。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：字母、數字、標點和時長。

### 使用拉丁字母的語言

西班牙文、葡萄牙文、德文、荷蘭文、瑞典文、波蘭文、法文和土耳其文讀取國際電碼，以及有文件給出信號的本語言字母。
它們的頁面有以下共同點：

- **可選字母**：ITU電報規則（日內瓦，1958）第131號允許「在接受它們的國家之間的通信中」使用這些字母：
  ä或æ `.-.-`、á或å `.--.-`、ch `----`、ñ `--.--`、ö或ø `---.`、ü `..--`。在1928年的布魯塞爾規則中，
  它們在字母表中；CCITT F.1建議書（1980）是找到的給出它們的最新ITU文件；ITU-R M.1677-1中一個也沒有，只有É。
  它們的信號不是任何國際電碼字母的信號，因此依所選的語言讀回：`---.`在德文中是Ö，在波蘭文中是Ó。
- **CH**：c和h當成一個信號發送。「Text」框中的ch當成c和h發送（因此英文的「ch」仍是兩個字母），`----`讀回為CH。
- **表中沒有的字母**去掉符號發送，並視為已讀回——用西班牙文寫的Ó即使波蘭文有它的信號也當成O發送，
  不會把語言切換為波蘭文。只有本身是一個獨立字母、而不是加了符號的字母（Ł、Æ、Ø）才會切換語言。
  這是工具自己的選擇；最接近的依據是波蘭1931年的電報規則（§ 88）、巴西1951年的郵政和電信規則（第161條）
  以及1958年的ITU規則（第89號）。
- **按鍵**：一種語言自己的字母放在該語言鍵盤上的位置（德文QWERTZ的Ü Ö Ä、法文的AZERTY、西班牙文的Ñ、
  瑞典文的Å Ö Ä、土耳其文Q鍵盤的Ü Ş Ö）；鍵盤上沒有的字母接在最後一列字母之後，波蘭文的九個字母排成一列。
- **共同的出處**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf)，
    ITU，1959——ITU圖書館與檔案館：第16條第131號（第21頁）；第89號（第15頁），印字電報機上帶重音的e。
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf)，
    國際電報聯盟事務局（伯恩），1928：A節，「Signaux du code Morse」（第41頁）。
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf)，
    CCITT，1980：B19，「Transmission of accented letters (other than e)」（第40頁）。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：
    字母a–z和帶重音的e；數字、標點和時長。
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf)，
    Dziennik Ustaw 1931 No. 36 item 275——眾議院（Sejm）的法令資料庫：§ 88，帶符號的拉丁字母，在難以發送時不帶符號。
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm)，
    巴西郵政和電信業務規則，1979年廢止——巴西總統府：第161條，電報的字母為A到Z；設備無法重現的重音省略（§ 1）。

#### 西班牙文

第131號中的Á Ñ Ü CH。Í Ó Ú當成I O U發送。¿和¡不發送：沒有哪張表有它們，而句末的?或!表達的意思相同
（!本身國際電碼中沒有，為`#`）。

#### 葡萄牙文

第131號中的Á。不加入Ç Ã Õ：巴西1901年的第4.053號法令給出了ç和ão的國內信號，但其1951年的規則規定省略重音，
而葡萄牙1922年的規則只允許國際業務的信號。

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf)，
  葡萄牙通信部，Diário do Governo，1960年11月30日：第131號（第2628頁）。
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755)，巴西總統的法令——
  聯邦參議院立法入口網站（電碼表在1901年法律彙編第II部分第677頁的掃描檔上讀取）：第138條，「No serviço interior tem mais」，ç和ão。
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165)，葡萄牙商業與通信部，
  Diário do Govêrno：第195條（第280頁），只允許國際業務所准許的信號。

#### 德文

第131號中的Ä Ö Ü CH；Æ Ø使用Ä Ö的信號發送，讀回為Ä Ö。ß當成ss發送——依據德文正字法官方規則§ 25 E2，
用於沒有ß可用的場合。

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf)，
  德文正字法委員會——下薩克森邦教育部的副本：§ 25 E2和E3。

#### 荷蘭文

第131號中的Ä Ö Ü；Æ Ø使用Ä Ö的信號發送，讀回為Ä Ö。Ë Ï當成E I發送。

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf)，
  荷蘭王國，1959：第131號（第211頁），法文原文和荷蘭文譯文。

#### 瑞典文

第131號中的Å Ä Ö；Æ Ø使用Ä Ö的信號發送，讀回為Ä Ö。

#### 土耳其文

第131號中的Ö Ü，以及國民教育部職業學校教材模組（2012、2015）中的Ş `----`——它在第131號中是CH的信號，
而土耳其文不使用CH。Ø使用Ö的信號發送。沒有找到信號的Ç和Ğ去掉符號發送；ı和İ當成I發送。

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf)，土耳其官方公報：
  第131號（第11頁），土耳其文與法文文本並列。
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf)，
  國民教育部，安卡拉，2012：第5頁，「ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir」；第6頁，圖1.2「Mors alfabesi」。
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf)，
  國民教育部，安卡拉，2015：圖2.2「Mors alfabesi」，同一張表。

#### 波蘭文

郵電部1919年命令中的九個字母（Ą Ć Ę Ł Ń Ó Ś Ź Ż），再依照郵電管理局手冊（約1929年）中的37個信號加上CH和Ü；
Ä É Ö與Ą Ę Ó共用一格。

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc)，
  波蘭郵電部，1919年9月12日——Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14，Polona：
  第4項（第7頁），九個字母的信號，用於國內通信。
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1)，
  W. Jasiński，華沙郵電管理局，約1929年——Polona：第7頁，1919年的命令；第9頁，37個信號的波蘭-拉丁字母表。

#### 法文

沒有找到在法國出版、給出à和ç信號的文件，因此工具讀取波蘭軍事部關於摩斯電碼收發訓練的指示（1928）§ 6中的
「Alfabet francuski」：À Ç É——與一家法國軍事出版社的兩本手冊相同——以及第131號中的Ü CH。指示放在À那一格中的Â
使用À的信號發送，È Ê使用É的信號發送；讀回時，一格讀作它的第一個字母（TRÈS讀回為TRÉS）。
Ë Î Ï Ô Ù Û Ÿ去掉符號發送，Œ當成OE發送。

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a)，
  波蘭軍事部，華沙，1928——Polona：§ 6「Znaki Morse'a wg. kolejności alfabetycznej」（第6–7頁），「Alfabet francuski」一欄。
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247)，
  Charles-Lavauzelle et Cie, éditeurs militaires，1931——Internet Archive上的掃描檔：「Suppléments. I. Signaux Morse」
  （第1071頁），ç、é è ê。
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co)，
  Capitaine Robert和Capitaine Dain，Charles-Lavauzelle et Cie，1935——Internet Archive上的掃描檔：
  「4° Lettres avec accent ou signe」（第5頁），ä、à、ç、é、ö、ü。

### 依國際電碼讀取的語言

- **義大利文和印尼文**：沒有找到給出其帶符號字母信號的文件；它們依國際電碼讀取，帶符號的字母去掉符號發送。
- **印地文**：印度的電報業務自1949年起引進印地文摩斯電碼通信，但沒有找到它發布的電碼表；
  找到的唯一一張表出自一位語言學家的文章（A. R. Kelkar，1969），沒有讀回的規則。印地文依國際電碼讀取。

## 試用

Morse Code Translator在[hobbyworker.me](https://hobbyworker.me/zh-hant/services/morse-code-translator/)上執行。

## 需求

- 新版瀏覽器：Chrome或Edge 123以上、Safari 17.5以上、Firefox 125以上——根據MDN的相容性資料，
  這是具備工具所用全部功能（CSS的`light-dark()`、`Intl.Segmenter`）的最早版本。已在macOS上的Chrome中試用過。
- 聲音由Web Audio API產生，並且依照瀏覽器的要求，只有在按下之後才會開始。
- 麥克風需要安全的頁面（HTTPS或`localhost`）和訪客的許可；在`<iframe>`中，框架必須允許它（`allow="microphone"`）。
  它用從`blob:`位址載入的`AudioWorklet`讀取聲音。
- 不會連線到任何地方：除了載入自己的檔案——模組和它的chunk，全都來自模組所在的資料夾——本工具不會發出任何請求。
  Content Security Policy必須允許這些檔案和麥克風的worklet（`script-src 'self' blob:`），
  以及元素放進自己shadow root的樣式（`style-src 'unsafe-inline'`）。

## 建置

```sh
npm install
npm run dev     # 示範頁面，連接埠5198，可切換語言、主題和寬度
npm test        # 單元測試（Vitest）
npm run check   # 格式、型別，以及檢查所有import都指向內層
npm run build   # dist/morse-code-translator.js、它的chunk，以及THIRD_PARTY_LICENSES.txt
```

建置和測試已在Node.js 24上確認過。

`dist/morse-code-translator.js`是內含Svelte的ES模組，載入時會註冊`<morse-code-translator>`。
旁邊是需要時才會載入的檔案：每種語言的介面文字和說明（`morse-code-translator-en-….js`、
`morse-code-translator-ko-….js`），以及兩本中文電碼本（`morse-code-translator-codebook-tables-….js`）。
請將它們放在同一個資料夾，並一併附上`THIRD_PARTY_LICENSES.txt`。

`src/data/codebook-tables.ts`中的電碼本是產生出來的，不是手寫的：
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>`會根據`Unihan_OtherMappings.txt`
（在[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)中）和CNS 11643對照表
（[MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)）重新產生它們。

## 使用方式

1. 第一個分頁「**Translate**」：在「**Text**」框中輸入，摩斯電碼就會出現在「**Morse code**」框中；
   或者把摩斯電碼放進它的框中，文字就會出現。
2. 「Text」框下方的「**Morse code language**」表示用哪張電碼表讀回摩斯電碼。選擇另一種語言，
   就會用它重新讀取「Morse code」框；下方的一行註明該電碼表的出處，按一下它會開啟該語言在「Guide」中的頁面。
3. 在「Morse code」框下方選擇「**Notation**」（記法）和「**Playback speed**」（播放速度），按下「**Play**」收聽，
   按下「**WAV**」儲存。
4. 在框的下方選擇輸入摩斯電碼的方式：「**Keys**」、「**Telegraph key**」、「**Audio file**」或「**Microphone**」。
   每種方式都把讀到的內容放在「Morse code」框的末尾。各自的選項位於其上方：「**What the keys hold**」、
   「**Telegraph key speed**」，以及麥克風的「**Listening speed**」。
5. 頂端的「**Layout**」把兩個框左右並排或上下排列。
6. 第二個分頁「**Guide**」列出各種語言，並顯示所選語言的頁面——也就是開啟該分頁時正在讀取的語言。
   離開「Translate」分頁會停止聲音和麥克風。

## 在頁面中使用

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

此元素沒有自己專屬的屬性。

- 語言取自元素的`lang`，沒有的話則取自最近的祖先元素（通常是`<html lang>`），並隨之改變。只有在沒有任何元素宣告語言時，
  才會使用瀏覽器的語言。支援的語言有`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙）`es-419`（拉丁美洲）
  `fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；
  `zh-TW`或`pt-BR`這類標籤會對應到相符的語言。介面和說明都提供這些語言，頁面的語言也會決定一開始的摩斯電碼的語言。
  在阿拉伯文中，本工具會由右至左排版，摩斯電碼則維持由左至右。
- 淺色或深色由CSS的`color-scheme`決定，預設跟隨裝置的設定。要跟隨頁面的深色模式，請為元素指定`color-scheme`：
  `morse-code-translator { color-scheme: inherit; }`會沿用頁面的設定，
  也可以在頁面為深色時套用`morse-code-translator { color-scheme: dark; }`。
- 元素會填滿容器給它的寬度，寬度較窄時會重新排列版面。
- 不保存任何東西：不使用`localStorage`、不使用Cookie，也不在頁面的網址中寫入任何內容。輸入的文字、
  選擇的音訊檔和麥克風聽到的聲音都只留在頁面中，直到頁面關閉，選項也會恢復為初始值。
- 訪客的操作會以`morse-code-translator`事件送出，此事件會冒泡，並且是composed的。`detail`只包含種類、語言、速度和結果，
  絕不包含寫下的文字或摩斯電碼、聲音、檔案的名稱或內容，也不包含麥克風聽到的聲音。輸入文字、
  用按鍵或電鍵輸入以及拖動速度滑桿，都會在停下1.5秒後才送出：

  | `detail.type` | 送出時機                                                                                     | 其他欄位                                                                                                                                                                                        |
  | ------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | 手動在「Text」框或「Morse code」框中書寫時。框為空時，或以同一語言再次寫入相同內容時，不送出 | `direction`（`encode`、`decode`）、`language`、`result`（`ok`；有內容無法對應時為`unknown`）                                                                                                    |
  | `language`    | 摩斯電碼的語言改變時                                                                         | `language`、`how`（`manual`；隨文字自動改變時為`automatic`）                                                                                                                                    |
  | `play`        | 有內容可播放時按下「Play」                                                                   | `wpm`、`result`（`playing`；瀏覽器沒有聲音時為`silent`）                                                                                                                                        |
  | `download`    | 下載WAV檔時                                                                                  | `wpm`、`result`（`saved`、`failed`）、`format`（`wav`）                                                                                                                                         |
  | `input`       | 用按鍵或電鍵輸入摩斯電碼時                                                                   | `way`（`keys`、`telegraph_key`）、`language`；電鍵另有讀取到的`wpm`                                                                                                                             |
  | `recording`   | 讀取音訊檔時                                                                                 | `result`（`read`、`no_tone`、`unreadable`）、讀出時的`wpm`、`format`（`wav`、`mp3`、`m4a`、`ogg`、`webm`、`flac`、`other`）                                                                     |
  | `microphone`  | 麥克風開始或停止時                                                                           | `action`（`start`、`stop`）；開始時有`result`（`listening`、`refused`、`missing`、`busy`、`unsupported`），停止時有`wpm`（什麼都沒聽到時為`null`）                                              |
  | `setting`     | 選擇了選項或設定了速度時                                                                     | `setting`（`layout`、`keys`、`notation`、`key_speed`、`listen_speed`）和`value`，即所選項目的ID的蛇形命名形式，例如`text_over_morse`；或`setting`（`play_wpm`、`key_wpm`、`listen_wpm`）和`wpm` |
  | `tab`         | 選擇了分頁時                                                                                 | `tab`（`translate`、`explain`、`keys`、`telegraph_key`、`recording`、`microphone`）                                                                                                             |
  | `explain`     | 在「Guide」中選擇了某種語言的頁面時                                                          | `language`、`from`（`list`；從摩斯電碼的語言下方那一行開啟時為`basis`）                                                                                                                         |

  `language`是`international`或該語言的代碼：`ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de` `pl` `nl`
  `sv` `tr` `vi`。

`TAG`、`EVENT`、`LOCALES`、`isRightToLeft`以及`Locale`、`LanguageTag`和`TranslatorEvent`型別都有匯出。

自行建置的版本可以為本工具加上兩個部分。`buttonRowItem()`回傳的Svelte元件會繪製在輸入摩斯電碼的方式那一列的末端，
`footer()`回傳的元件則繪製在最底部；兩者都會收到目前顯示的語言（`{ language }`，即`PartProps`型別），
並位於本工具的shadow root內，套用本工具的配色（`--mct-*`自訂屬性）：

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

`src/app/index.ts`不會註冊任何東西，因此子類別可以使用`morse-code-translator`這個名稱。
原始碼使用了`vite.config.ts`中設定的路徑別名（`$domain`、`$data`、`$presentation`、`$ui`），
並以`import()`從模組旁邊載入它的chunk；要編譯這份原始碼的建置也需要相同的別名。

## 結構

```
src/
├── domain/         各語言的電碼表和規則、文字與摩斯電碼的相互轉換、時長、從聲音中找出音調和速度、產生WAV檔（不涉及輸入輸出）
├── data/           聲音、麥克風、音訊檔和下載、計時器、頁面的語言、電碼本
├── presentation/   介面要繪製的內容：兩個框、選項、按鍵、電鍵、音訊檔、麥克風、播放、說明
├── ui/             介面（Svelte）、介面文字（words/）和說明的頁面（explain/）
└── app/            <morse-code-translator>元素：index.ts是公開API，不註冊任何東西；main.ts是bundle的進入點
tests/              Vitest：各語言的電碼表和規則、時長、從聲音中讀出的音調和速度（工具儲存的檔案能讀回）、WAV檔、兩個框、按鍵和輸入、說明
scripts/            產生電碼本的make-codebooks.mjs，以及檢查所有import都指向內層：ui → presentation → domain ← data
licenses/           電碼本資料（Unicode、CNS 11643）的授權聲明，以及CC BY-SA 4.0
docs/               這些README
index.html          示範頁面
```

只有`ui`和`app`會匯入Svelte；`npm run check`會確認這一點。每種語言的介面文字，鍵都與英文相同；
型別檢查器會確認這一點。

## 限制

- 有些訊息在不同的速度下聽起來完全相同，因此任何對聲音的讀取都無法區分它們：每分鐘40個詞的TTT就是每分鐘13⅓個詞的S，
  每分鐘15個詞的TTTTT就是每分鐘5個詞的數字5。所有信號長度都相同的檔案，依較接近每分鐘20個詞的速度讀取——
  如果猜錯了，請修改框中的內容。
- 麥克風一次只能聽一個音調，雜訊、其他音調和不穩定的手法都會導致讀錯。它已用真實的麥克風試用過，
  也已在Chrome和Safari中把錄音當成麥克風輸入試用過；還沒有用無線電臺試過。
- 讀回時，摩斯電碼以大寫字母、以一種語言輸出。兩種之間沒有切換信號的文字（例如諺文和假名）會依一種語言讀回，
  工具會說明這一點。
- 越南文讀回為它的電報拼寫（VIEETJ），不帶符號。一格中有多個字母時，讀回為該格的第一個字母
  （泰文的ไ讀作ใ，法文的È讀作É）。
- 任何表中都沒有的字元變為`#`，其中包括一些報務員會發送的標準以外的標點（`!`、`&`）。
- 音調的音高和音量是固定的（600 Hz）。

## 授權條款

MIT，詳見[LICENSE](../LICENSE)。`src/data/codebook-tables.ts`中兩本中文電碼本的編號：
Unicode License v3和Open Government Data License, version 1.0——請參閱[licenses/data.txt](../licenses/data.txt)。
Svelte和電碼本資料的授權條款收錄在建置時產生的`THIRD_PARTY_LICENSES.txt`。
最上方的圖像採用CC BY-SA 4.0——請參閱[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
