<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="应用图标"></p>

<h1 align="center">网页版Morse Code Translator</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/zh-hans/services/morse-code-translator/">网站</a> · <a href="https://hobbyworker.me/zh-hans/projects/morse-code-translator/">博客</a> · <a href="mailto:support@hobbyworker.me">联系我们</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <b>简体中文</b> · <a href="README.zh-Hant.md">繁體中文</a></p>

这是一个Web组件，能把文字转换成摩尔斯电码、把摩尔斯电码转换回文字，把它作为声音播放，把声音保存为WAV文件，
还能从按键、用手按下的电键、音频文件或麦克风读取摩尔斯电码。除了国际电码，它还能书写和读取另外16种语言的摩尔斯电码——
韩语、日语、中文（两本电码本）、俄语、阿拉伯语、泰语、越南语，以及8种使用拉丁字母的语言——每一种都依据某个标准、
法规或手册中的电码表，出处在工具中和[下文](#摩尔斯电码的语言及其出处)中注明。一切都在浏览器中完成：
输入的文字、选择的音频文件和麦克风听到的声音都不会发送到任何地方。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="停在“Translate”标签页的Morse Code Translator：“Text”框中是“KOREA 한국”，“Morse code”框中是它的摩尔斯电码，拉丁字母之前和谚文之前各有一个起始信号-.-.-。“Text”框下方是摩尔斯电码的语言한국어（韩语）及其出处——韩国关于无线电台运用的规定，附表1；“Morse code”框下方是“Notation”“Play”“WAV”和播放速度。再往下是输入摩尔斯电码的方式——“Keys”“Telegraph key”“Audio file”“Microphone”——以及按键：点、划、字母间隔、音节间隔、词间隔和退格">
  </picture>
</p>

| 输入的文字    | 摩尔斯电码的语言 | 摩尔斯电码                                                    | 读回的结果     |
| ------------- | ---------------- | ------------------------------------------------------------- | -------------- |
| SOS           | 国际（拉丁字母） | `... --- ...`                                                 | SOS            |
| Hello, world! | 国际（拉丁字母） | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | 韩语             | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | 韩语             | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | 日语             | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | 日语             | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | 俄语             | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | 阿拉伯语         | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | 泰语             | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | 简体中文         | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | 繁體中文         | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | 越南语           | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | 德语             | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | 西班牙语         | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | 波兰语           | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | 土耳其语         | `---- . -.- . .-.`                                            | ŞEKER          |

- **双向**：一个“Text”框和一个“Morse code”框；在任一框中输入，另一个框会立即跟着变化。
  没有信号的字符在“Morse code”框中显示为`#`（上表中的`!`），不对应任何字符的信号在“Text”框中显示为`#`。
  文字逐个字符转换成摩尔斯电码，每个字符使用它所在的电码表，因此混用多种文字的文本也能转换。
- **声音**：“**Play**”（播放）以600 Hz的音调、按播放速度（每分钟5到40词，初始为20词）播放“Morse code”框的内容。
  “**WAV**”（Download WAV）把同样的声音保存为`morse-code.wav`：16位PCM、单声道、8,000 Hz，前后各有0.2秒的静音。
  采样由工具自己生成，因此在每种浏览器中得到的文件都相同。
- **Keys**（按键）：框下方用来输入摩尔斯电码的键帽。“**What the keys hold**”（按键内容）：
  “**Dot and dash**”（点和划，另有间隔键和退格键）、“**Per character**”（摩尔斯电码的语言中每个字符各一个键，
  键上标有它的信号）或“**Both**”（两者都有）。韩语另有音节间隔键。在“Per character”中，有切换信号的语言有对应的键：
  “**Hangul/Latin**”“**To Latin**”“**To kana**”“**To Cyrillic**”“**To Arabic**”“**To Thai**”。
- **Telegraph key**（电键）：一个大键：按住时发声，短按是点，长按是划。选中后，空格键也可以使用。
  它按手的速度读取（“**Follow the hand**”，从每分钟12词开始），或按“**Set speed**”（设定的速度）读取，
  这个速度与播放速度分开设置。
- **Audio file**（音频文件）：选择一段摩尔斯电码的录音，工具会根据整段录音自行找出音调（200到3,000 Hz之间）和速度，
  并说明读到了什么（“Read at 600 Hz, 20 words a minute.”）。浏览器能打开的声音它都能读取；
  在Chrome中，WAV、MP3、M4A（AAC）、Ogg（Opus）和FLAC都能打开。工具保存的文件在每分钟5到40词的速度下都能按原样读回。
- **Microphone**（麦克风）：麦克风听到的内容会随听随写进“Morse code”框。它按找到的速度读取（“**Follow the sender**”），
  或按“**Set speed**”读取（初始为每分钟20词）：因为是随听随读，它无法像读文件那样等整条消息听完再找速度；
  在每分钟10词以下，跟随速度会读错开头的几个字母。播放声音时监听会停止，开始监听时播放会停止。
- **Morse code language**（摩尔斯电码的语言）：位于“Text”框下方，是读回摩尔斯电码时使用的电码表——
  因为信号本身不会说明它是用哪种文字发送的：`.-`在国际电码中是A，在韩语中是ㅗ，在日语中是イ，在俄语中是А，
  在阿拉伯语中是ا，在泰语中是า。如果有对应页面语言的电码表，它一开始就是页面的语言，否则是国际电码；
  当你写下所选语言无法读回的文字时，它会切换到能读回的语言。下方的一行注明该电码表的出处，
  点击可打开“Guide”中该语言的页面。
- **布局和记法**：两个框可以左右并排或上下排列，哪一个在前都可以；点和划写作`.` `-`或`·` `−`。
  两个框高度一致，在输入摩尔斯电码时始终显示末尾。
- **Guide**（说明）：第二个标签页：每种语言一页，内容包括它的电码表依据什么、直接用工具所用的那张表绘出的电码表、
  在文件没有规定之处工具所作的决定，以及出处。

<p align="center"><img src="../.github/keys.png" width="720" alt="“Translate”标签页：“Text”框中是“NHKテレビ”，摩尔斯电码的语言是日本語（日语），“What the keys hold”设为“Per character”：有数字、按五十音图顺序排列的假名、浊音符和半浊音符以及标点的键帽，每个键下方标有它的信号，然后是“To Latin”“Word space”和退格键"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="打开日语页面的“Guide”标签页：左侧是语言列表，每种语言下方注有出处；右侧是该电码表所依据的文件——日本《無線局運用規則》附表第1号——以及假名表，每个假名都附有它的信号和具有相同信号的国际电码字母"></p>

工具的界面和说明提供22种语言，跟随所在页面的语言；其他语言显示英语。
配色跟随设备的浅色或深色设置，页面传递自己的设置时则跟随页面。

本仓库的源码采用MIT许可证。`src/data/codebook-tables.ts`中两本中文电码本的编号是取自
Unicode汉字数据库（Unicode License v3）和CNS 11643对照表（Open Government Data License, version 1.0）的数据——
参见[`licenses/data.txt`](../licenses/data.txt)。顶部的图标仅作展示：它不适用MIT许可证，而是采用CC BY-SA 4.0
（[`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)），从本仓库构建的产物中不包含它。

## 摩尔斯电码的语言及其出处

工具使用的每一张电码表都取自一份文件——标准、法律或法规，或手册——并阅读了原文；没有任何信号是凭记忆写下的。
文件没有说明做法的地方（表中没有的字母怎样发送、同一段文字中怎样在两张表之间切换），由工具决定，
并在说明中注明这是工具的决定。工具中的“Guide”为每种语言提供一页，列有同样的出处和完整的电码表。

| 摩尔斯电码的语言                         | 电码表                                                       | 切换到拉丁字母及切换回来  |
| ---------------------------------------- | ------------------------------------------------------------ | ------------------------- |
| 国际（拉丁字母）                         | ITU-R M.1677-1建议书（2009）                                 | —                         |
| 韩语                                     | 《무선국의 운용 등에 관한 규정》（大韩民国），附表1          | 双向均为`-.-.-`           |
| 日语                                     | 《無線局運用規則》（日本），附表第1号，和文                  | ラタ`...-.`和ホレ`-..---` |
| 简体中文                                 | 《标准电码本（修订本）》（1983）的四位数编号                 | —（数字为国际电码）       |
| 繁體中文                                 | 《電碼新編》（1976）的四位数编号                             | —（数字为国际电码）       |
| 俄语                                     | 苏联民用航空部，国际航空电信指南（1974）                     | 双向均为`-.-.-`           |
| 阿拉伯语                                 | 美国陆军部，TM 11-459（1943），附录VII                       | 双向均为`-.-.-`           |
| 泰语                                     | 泰国皇家海军，海军通信程序手册（2012），203.2                | EG EG和ท ท                |
| 越南语                                   | 第44-CP号议定（1961）第30条的电报拼写，以国际电码发送        | —                         |
| 西班牙语、葡萄牙语、德语、荷兰语、瑞典语 | ITU电报规则（日内瓦，1958），第131号                         | —                         |
| 土耳其语                                 | ITU电报规则（1958）第131号，以及国民教育部的教材模块（2012） | —                         |
| 波兰语                                   | 波兰邮电部1919年9月12日的命令                                | —                         |
| 法语                                     | 波兰军事部关于摩尔斯电码收发训练的指示（1928），§ 6          | —                         |

### 时长、速度和书写

- **时长**：ITU-R M.1677-1建议书第2节规定的长度：一划等于三个点；一个字母内各部分之间的间隔为一个点，
  字母之间为三个点，词之间为七个点。声音按这些长度播放，音频文件、麦克风和电键也按同样的比例读取。
- **速度**：建议书没有规定速度。“每分钟词数”计算的是每分钟能发送多少次PARIS这个词：
  PARIS连同其后的间隔共长50个点，因此在每分钟20词时，一个点持续60毫秒。
- **书写**：建议书没有规定摩尔斯电码怎样书写。工具把点写作`.`，划写作`-`（或`·` `−`），字母之间用一个空格，
  词之间用`/`。在“Morse code”框中，它也接受写作`·`或`•`的点，写作`−`、`–`或`_`的划，
  以及用`|`或三个以上空格分隔的词。

### 国际（拉丁字母）

- **电码表**：ITU-R M.1677-1建议书第1.1节中的字母、数字、标点符号和信号，不含其中没有的任何字符。
  乘号×作为X发送（3.2），“邀请发送”是K的信号；两者读回时都是字母。
- **工具的决定**：建议书中没有的字符（`!` `&` `$` `;` `%`等）变为`#`。带有建议书中没有的符号的拉丁字母
  （à、ç、ñ、ö等）去掉符号发送——ß作为ss（德语正字法官方规则§ 25 E2），đ作为d，œ作为o和e。
  像Ł这样本身是一个字母、而不是加了符号的字母，会把摩尔斯电码的语言切换为拥有它的语言。
- **出处**：[Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，
  国际电信联盟（ITU），2009年10月：1.1 字母、数字、标点符号和信号；2 时长；3.2 乘号。

### 韩语

- **电码表**：《무선국의 운용 등에 관한 규정》（无线电台运用等相关规定，韩国中央电波管理所的告示）附表1，
  “1. 无线电报用摩尔斯电码——A. 韩语”：14个辅音和12个元音。每个都是国际电码中某个拉丁字母的信号
  （`.-`在那里是A，在这里是ㅗ）。数字和标点符号是国际电码的。
- **工具的决定**
  - 电码表中没有紧音ㄲ ㄸ ㅃ ㅆ ㅉ和元音ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ的信号；《韩文正字法》第4项附注1把它们列为
    “由两个以上字母组合书写”的字母。它们都按组成它们的字母、以书写顺序发送（ㅙ作为ㅗ ㅐ），复合收音（ㄳ ㄺ …）也是如此。
  - 规定没有规定音节之间的间隔。IARU的“Ethics and Operating Procedures for the Radio Amateur”韩语版注明
    谚文字符之间为五个点；工具在字母之间留三个点、音节之间五个点、词之间七个点，书写时音节之间隔两个空格。
    没有音节间隔的摩尔斯电码会像韩语键盘那样组合成音节，因此紧音可能以另一种方式出现
    （`-.- . .-- .-- .`可以是아빠，也可以是압바）。
  - 文字在谚文和拉丁字母之间切换的地方，发送起始信号`-.-.-`——它是国际电码的起始信号，
    也是该规定中的“통신개시의 신호”（通信开始信号），在两张表中都不是字符——读取时也在这里切换电码表。
    这是工具自己的做法，并不是规定为此设定的信号。
- **出处**
  - [무선국의 운용 등에 관한 규정（无线电台运用等相关规定）](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정)，
    大韩民国中央电波管理所——国家法令信息中心：附表1“1. 无线电报用摩尔斯电码”，A. 韩语；其中各种信号里的“通信开始信号”。
  - [한글 맞춤법（韩文正字法）](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162)，
    文化体育观光部告示第2017-12号——国立国语院：第4项附注1。
  - [아마추어무선 운용윤리와 운용절차（Ethics and Operating Procedures for the Radio Amateur，韩语版）](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf)，
    国际业余无线电联盟（IARU）：第25页，译者关于谚文字符之间间隔的注释。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：起始信号；数字和标点符号。

### 日语

- **电码表**：《無線局運用規則》（无线电台运用规则）附表第1号“1 和文”及其注释。数字和表中没有的标点是国际电码的。
- **工具的决定**
  - 浊音和半浊音假名作为该假名加゛或゜发送，读回时再组合（ガ是カ和゛）。平假名作为片假名发送，
    小假名作为大假名发送，半角作为全角发送：がっこう读回为ガツコウ。汉字数字一到〇作为1到0发送，并读回为1到0。
    汉字、句号。和引号「不在表中，变为`#`。
  - 文字从假名转为拉丁字母时发送ラタ`...-.`，转回时发送ホレ`-..---`——它们是同一规则附表第2号中仅限国内使用的略语。
    在文本中用它们切换电码表是工具自己的做法，消息末尾也不加ラタ。规则最初公布时（1950）的“和欧文切替符号”ツツ
    已不在现行规则中，因此不使用。
  - 假名键按五十音图的顺序排列，虽然规则按伊吕波顺序列出它们。
- **出处**
  - [無線局運用規則（无线电台运用规则）](https://laws.e-gov.go.jp/law/325M50080000017)，1950年电波监理委员会规则第17号——
    e-Gov法令检索：第12条；附表第1号“1 和文”及其注释；附表第2号“2 (2) 仅限国内使用的略语”，ホレ和ラタ；第29条第3款。
  - [官報 号外第126号（官报，号外第126号，1950年11月30日）](https://dl.ndl.go.jp/pid/2963714/1/33)，大藏省印刷局——
    国立国会图书馆数字馆藏：公布时的规则，附表第2号中有“和欧文切替符号”ツツ（第42页）；
    和文表（第32–33页）与现行的相同。
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt)，
    Unicode联盟：30AC KATAKANA LETTER GA，分解为30AB（カ）和3099（浊音符）。

### 简体中文和繁體中文

- **电码表**：汉字作为它在电报电码本中编号的四位数字发送，自成一个词：发自或发往中国的电报可以用四位数字组书写
  （ITU电报规则，1958，第142号）。电码本有两本，因此语言也有两种：**简体中文**读取《标准电码本（修订本）》
  （人民邮电出版社，1983；7,078字），**繁體中文**读取《電碼新編》（1976；9,026字）。
  `zh-hans`页面一开始用前者，`zh-hant`页面一开始用后者。
- **编号的来源**：Unicode汉字数据库的kMainlandTelegraph和kTaiwanTelegraph属性：暂定（Provisional）属性，
  源自1984年的一份转换表，并于2018年对照两本书作了更正。《電碼新編》中有61格按CNS 11643对照表如今在该位置的字形读取
  （爲读作為）；印刷的字形也以同一编号发送。该表由`scripts/make-codebooks.mjs`生成，不是手写的。
- **工具的决定**
  - 拉丁字母、数字和标点是国际电码的。句号。作为国际电码的句点，顿号、作为逗号，「」『』作为引号发送。
    不使用电码本中的三字母信号、汉字以外字符的编号，以及ITU的缩写数字。
  - 电码本中没有的字符变为`#`；简体字和繁体字不互相替换——写下另一本电码本更能读取的文字时，语言会切换为那一种。
  - 读回时，只由四位数字组成的词就是电码本中该编号的字符，汉字前后连写。文本中的四位数字也会读回为字符。
  - 汉字也是日语和韩语的文字：当摩尔斯电码的语言是日语或韩语，或文本中有假名或谚文时，汉字不编号（`#`）。
    在其他语言中，写下汉字会把语言切换为中文。
  - 两本电码本是一个约60 kB的独立文件，在第一次选择中文语言、写下汉字或打开“Guide”的中文页面时加载；
    在此之前，汉字显示为`#`。
- **出处**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf)，
    ITU，1959——ITU图书馆和档案馆：第19条第142号，发自或发往中国的电报中的四位数字组；
    第16条第124–126号，数字和缩写数字信号。
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)，
    Unicode联盟，2026：kMainlandTelegraph和kTaiwanTelegraph，每个字的编号。
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/)，Unicode联盟，2026：
    两个属性的说明——暂定（Provisional），源自1984年的一份转换表（漢字電報コード変換表）。
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf)，Jaemin Chung，
    Unicode技术委员会文件L2/18-096，2018，以及
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf)，L2/18-289，2018：
    对照两本书更正的值，附有书页的图片。
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301)，中华人民共和国邮电部 编，人民邮电出版社，
    1983——日本国立国会图书馆的书目记录。
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961)，數位發展部，2026——
    依Open Government Data License, version 1.0开放的数据：0000–7902各格现在的字形。

### 俄语

- **电码表**：苏联民用航空部《Методические указания по вопросам международной авиационной электросвязи》（1974）
  附录4中的31个俄语字母。在俄罗斯现行法律中没有找到西里尔字母摩尔斯电码表：体育部的无线电运动规则（2022）
  把摩尔斯电码定义为ITU-R M.1677-1，没有给出西里尔字母的电码表。数字和标点是国际电码的；
  该指南标为“仅在苏联使用”的标点（句号`......`、逗号`.-.-.-`等）不使用，因为现行规则把摩尔斯电码定义为国际电码。
- **工具的决定**
  - Ъ不在该指南中：它是`.--.-.`，苏联S. N. Arkhipov的海军教材（1949）和美国陆军部的TM 11-459（1943）都这样给出——
    即国际电码的@，因此俄语中的@要切换到拉丁字母发送。
  - Ё作为Е发送。
  - 文字在西里尔字母和拉丁字母之间切换的地方，与韩语一样发送起始信号`-.-.-`——这些文件没有给出切换信号。
  - 按键依照ЙЦУКЕН键盘排列。
  - “Guide”的页面从1856年的敕令（《法律全集》第30631号）及其电码表讲起，介绍电码表的历史。
- **出处**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974)，
    苏联民用航空部，1974——Internet Archive上的扫描件：附录4，“Сигналы международного кода Морзе”（第94页）。
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    和[отд. 2](https://elib.shpl.ru/ru/nodes/350)，俄罗斯帝国，1856——俄罗斯国家公共历史图书馆电子图书馆：
    1856年6月21日第30631号（第366页）及其电码表（第204页）。
  - [Правила вида спорта «радиоспорт»（无线电运动规则）](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/)，
    俄罗斯体育部2022年3月28日第230号令：1.24，摩尔斯电码的定义；18.1.2.4，时长；18.2.4.29，西里尔字母的无线电报。
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf)，
    美国陆军部，1943——govinfo.gov：附录VII，2 “Russian Morse characters”（第71页），Ъ。
  - [Наблюдение и связь на военном корабле（第3版）](https://archive.org/details/nabljudenieisvjaznavoennomkorable74)，
    S. N. Arkhipov——苏联武装力量部军事出版社，1949——Internet Archive上的扫描件：附录II，“Азбука Морзе”（第89页），Ъ。

### 阿拉伯语

- **电码表**：没有找到阿拉伯国家或ITU发布的电码表，因此工具读取美国陆军部TM 11-459（1943）附录VII 3的电码表：
  28个字母和ء。同一幅图同年也刊登在美国无线电中继联盟（American Radio Relay League）的期刊QST上，
  文章说这张表于1936年得自上埃及一个电报局的报务员——这是同一张表的两次印刷，而不是相互印证的两张表。
  其中8个字母与1936年一篇关于埃及和苏丹所用系统的文章一致。两次印刷都把`...-`这一格画成没有ض的点；
  QST在1943年3月作了更正，工具写作ض。
- **工具的决定**
  - 表中没有的字母作为它所依附的字母发送：ة作为ه，أ إ آ ٱ作为ا，ؤ作为و，ئ ى作为ي（表中的ى写作ي）。
    短元音和延长符ـ不发送，与QST所说的一致。
  - 阿拉伯-印度数字和东阿拉伯-印度数字作为0–9发送，، ؟作为国际电码的逗号和问号发送；؛为`#`。
  - 文字在阿拉伯字母和拉丁字母之间切换的地方，与韩语一样发送`-.-.-`。
  - 按键依照阿拉伯语键盘排列。“Text”框采用所写第一个字母的方向。
- **出处**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf)，
    美国陆军部，1943——govinfo.gov：附录VII，3 “Arabic Morse characters”（第72页）。
  - [QST, January 1943](https://archive.org/details/sim_qst_1943-01_27_1)，American Radio Relay League——
    Internet Archive上的扫描件：W. H. Worrell，“The Arabic Telegraphic Alphabet”（第34页），以及作者简介（第16页）。
  - [QST, March 1943](https://archive.org/details/sim_qst_1943-03_27_3)，ARRL：“Feed Back”（第90页），表示ḍ的字母上漏掉的点。
  - [Bantu Studies, vol. 10, no. 1 (March 1936)](https://archive.org/details/african-studies_1936-03_10_1)，A. N. Tucker，
    “African Alphabets and the Telegraph Problem”——学术期刊上的文章：第67–68页，埃及和苏丹发送阿拉伯语所用系统的8个字母。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：
    只有拉丁字母、数字和标点，其阿拉伯语版本也是如此。

### 泰语

- **电码表**：没有找到泰国法律或NBTC发布的电码表，因此工具读取泰国皇家海军
  《หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี》（2012）203.2的电码表。泰国皇家空军的
  《ตำราวิชาปฏิบัติการสื่อสาร》（2024）和泰国青少年百科全书（第7卷）一致与它不同之处，工具依从这两者：
  ็为`---..`（海军给出的是`.-.-`，即แ的信号），ๆ为`---.-`，ฯลฯ为`-.---`（海军把这两个颠倒了）。
- **工具的决定**
  - 同一格中的字母共用该格的信号，读回时为该格的第一个字母（ฆ读作ค，ไ读作ใ）。ั้和ฯลฯ各为一个信号。
    表中没有的ฃ ฅ ๅ作为读音相同的ข ค า发送，ฤา作为ฤ和า发送。泰文数字作为0–9发送。字符按书写顺序发送。
  - ๊与数字7的信号相同，็与数字8的信号相同：๊只有紧跟在辅音或写在上下方的元音之后时才读作它本身，
    ็只有紧跟在辅音之后时才读作它本身；在这些位置上的7或8要切换到拉丁字母发送。
  - 泰语词与词之间的空格作为表中的空格符号`.--.--`（2.8.2）发送；空军给出的`.-..--`也读作空格。
  - 文字转为拉丁字母时发送EG EG，转回时发送ท ท（手册的2.7，用于海军本身的电文），相隔一个字母间隔：
    `. --. . --.`、`-..-- -..--`。EG EG只在读泰语时作为信号读取，ท ท只在读国际电码时作为信号读取。
    把它们用于任何文本是工具自己的选择。
  - 辅音键按ก到ฮ的顺序排列。
- **出处**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf)，泰国皇家海军海军通信与信息技术局，2012：
    203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย”（第39–42页）——电码表、数字、混合电文、时长、空格符号。
  - [ยุคแรก（第一个时代）](https://www.ncit.navy.mi.th/The-first-era)，泰国皇家海军海军通信与信息技术局：
    泰语摩尔斯电码自1912年11月1日（佛历2455年）起正式使用。
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf)，
    泰国皇家空军通信电子局，2024：“ประมวลสัญญาณมอร์สไทย”（第27–29页）——็、ั้、ๆ、ฯลฯ的信号和空格符号。
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272)，泰国青少年百科全书基金会——
    奉王命编纂的百科全书，不是法规或手册：“โทรคมนาคม (ภาคแรก)”，第269页，
    1912年11月1日首次使用的泰国电报摩尔斯电码表及其注释。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：数字和标点。

### 越南语

- **电码表**：没有越南语字母的摩尔斯电码表。带符号的字母和声调用A–Z字母拼写出来——
  即政府会议第44-CP号议定（1961）所颁布条例第30条的电报拼写——再以国际电码发送：
  Ă AW、Â AA、Đ D、D Z、Ê EE、Ô OO、Ơ OW、Ư W、ƯƠ WO；声调sắc S、huyền F、hỏi R、ngã X、nặng J。
  该议定只读过一个私营法律数据库转录的文本，说明中也如此注明。
- **工具的决定**（该条没有规定）
  - 声调字母放在词尾——词是一串连续的拉丁字母（Hoàng作为HOANGF）；用连字符连接的词每一部分单独处理；
    一个词中有两个声调符号时依次放置（Hànội作为HANOOIFJ）。Việt Nam作为VIEETJ NAM发送，Đức作为DWCS，người作为NGWOIF。
  - 没有任何越南语符号的文本按原样发送（d作为D）。只要有一个，所有的d都作为Z发送——混在其中的其他语言的词也一样。
  - 仅在摩尔斯电码的语言为越南语时如此；此时元音上的符号按越南语读取（É是E和S）。在其他语言中，
    越南语字母作为去掉符号的字母发送，越南语文本也不会切换语言。
  - 读回时，拼写保持原样（VIEETJ）：没有文件给出恢复符号的规则。按键是国际电码的按键。
- **出处**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh)，
    政府会议（Hội đồng Chính phủ），1973年被取代——私营法律数据库caselaw.vn的转录：条例第30条，代替符号使用的字母。
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh)，
    政府会议——caselaw.vn的转录：第2条，取代1961年的条例；电报条例第32条，“phải đánh dấu hoặc dùng chữ cái thay dấu”。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：字母、数字、标点和时长。

### 使用拉丁字母的语言

西班牙语、葡萄牙语、德语、荷兰语、瑞典语、波兰语、法语和土耳其语读取国际电码，以及有文件给出信号的本语言字母。
它们的页面有以下共同点：

- **可选字母**：ITU电报规则（日内瓦，1958）第131号允许“在接受它们的国家之间的通信中”使用这些字母：
  ä或æ `.-.-`、á或å `.--.-`、ch `----`、ñ `--.--`、ö或ø `---.`、ü `..--`。在1928年的布鲁塞尔规则中，
  它们在字母表中；CCITT F.1建议书（1980）是找到的给出它们的最新ITU文件；ITU-R M.1677-1中一个也没有，只有É。
  它们的信号不是任何国际电码字母的信号，因此按所选的语言读回：`---.`在德语中是Ö，在波兰语中是Ó。
- **CH**：c和h作为一个信号发送。“Text”框中的ch作为c和h发送（因此英语的“ch”仍是两个字母），`----`读回为CH。
- **表中没有的字母**去掉符号发送，并视为已读回——用西班牙语写的Ó即使波兰语有它的信号也作为O发送，
  不会把语言切换为波兰语。只有本身是一个独立字母、而不是加了符号的字母（Ł、Æ、Ø）才会切换语言。
  这是工具自己的选择；最接近的依据是波兰1931年的电报规则（§ 88）、巴西1951年的邮政和电信规则（第161条）
  以及1958年的ITU规则（第89号）。
- **按键**：一种语言自己的字母放在该语言键盘上的位置（德语QWERTZ的Ü Ö Ä、法语的AZERTY、西班牙语的Ñ、
  瑞典语的Å Ö Ä、土耳其语Q键盘的Ü Ş Ö）；键盘上没有的字母接在最后一行字母之后，波兰语的九个字母排成一行。
- **共同的出处**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf)，
    ITU，1959——ITU图书馆和档案馆：第16条第131号（第21页）；第89号（第15页），印字电报机上带重音的e。
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf)，
    国际电报联盟事务局（伯尔尼），1928：A节，“Signaux du code Morse”（第41页）。
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf)，
    CCITT，1980：B19，“Transmission of accented letters (other than e)”（第40页）。
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en)，ITU，2009：
    字母a–z和带重音的e；数字、标点和时长。
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf)，
    Dziennik Ustaw 1931 No. 36 item 275——众议院（Sejm）的法令数据库：§ 88，带符号的拉丁字母，在难以发送时不带符号。
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm)，
    巴西邮政和电信业务规则，1979年废止——巴西总统府：第161条，电报的字母为A到Z；设备无法再现的重音省略（§ 1）。

#### 西班牙语

第131号中的Á Ñ Ü CH。Í Ó Ú作为I O U发送。¿和¡不发送：没有哪张表有它们，而句末的?或!表达的意思相同
（!本身国际电码中没有，为`#`）。

#### 葡萄牙语

第131号中的Á。不加入Ç Ã Õ：巴西1901年的第4.053号法令给出了ç和ão的国内信号，但其1951年的规则规定省略重音，
而葡萄牙1922年的规则只允许国际业务的信号。

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf)，
  葡萄牙通信部，Diário do Governo，1960年11月30日：第131号（第2628页）。
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755)，巴西总统的法令——
  联邦参议院立法门户（电码表在1901年法律汇编第II部分第677页的扫描件上读取）：第138条，“No serviço interior tem mais”，ç和ão。
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165)，葡萄牙商业与通信部，
  Diário do Govêrno：第195条（第280页），只允许国际业务所准许的信号。

#### 德语

第131号中的Ä Ö Ü CH；Æ Ø使用Ä Ö的信号发送，读回为Ä Ö。ß作为ss发送——依据德语正字法官方规则§ 25 E2，
用于没有ß可用的场合。

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf)，
  德语正字法委员会——下萨克森州教育部的副本：§ 25 E2和E3。

#### 荷兰语

第131号中的Ä Ö Ü；Æ Ø使用Ä Ö的信号发送，读回为Ä Ö。Ë Ï作为E I发送。

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf)，
  荷兰王国，1959：第131号（第211页），法语原文和荷兰语译文。

#### 瑞典语

第131号中的Å Ä Ö；Æ Ø使用Ä Ö的信号发送，读回为Ä Ö。

#### 土耳其语

第131号中的Ö Ü，以及国民教育部职业学校教材模块（2012、2015）中的Ş `----`——它在第131号中是CH的信号，
而土耳其语不使用CH。Ø使用Ö的信号发送。没有找到信号的Ç和Ğ去掉符号发送；ı和İ作为I发送。

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf)，土耳其官方公报：
  第131号（第11页），土耳其语与法语文本并列。
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf)，
  国民教育部，安卡拉，2012：第5页，“ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”；第6页，图1.2 “Mors alfabesi”。
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf)，
  国民教育部，安卡拉，2015：图2.2 “Mors alfabesi”，同一张表。

#### 波兰语

邮电部1919年命令中的九个字母（Ą Ć Ę Ł Ń Ó Ś Ź Ż），再按照邮电管理局手册（约1929年）中的37个信号加上CH和Ü；
Ä É Ö与Ą Ę Ó共用一格。

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc)，
  波兰邮电部，1919年9月12日——Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 No. 14，Polona：
  第4项（第7页），九个字母的信号，用于国内通信。
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1)，
  W. Jasiński，华沙邮电管理局，约1929年——Polona：第7页，1919年的命令；第9页，37个信号的波兰-拉丁字母表。

#### 法语

没有找到在法国出版的、给出à和ç信号的文件，因此工具读取波兰军事部关于摩尔斯电码收发训练的指示（1928）§ 6中的
“Alfabet francuski”：À Ç É——与一家法国军事出版社的两本手册相同——以及第131号中的Ü CH。指示放在À那一格中的Â
使用À的信号发送，È Ê使用É的信号发送；读回时，一格读作它的第一个字母（TRÈS读回为TRÉS）。
Ë Î Ï Ô Ù Û Ÿ去掉符号发送，Œ作为OE发送。

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a)，
  波兰军事部，华沙，1928——Polona：§ 6 “Znaki Morse'a wg. kolejności alfabetycznej”（第6–7页），“Alfabet francuski”一栏。
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247)，
  Charles-Lavauzelle et Cie, éditeurs militaires，1931——Internet Archive上的扫描件：“Suppléments. I. Signaux Morse”
  （第1071页），ç、é è ê。
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co)，
  Capitaine Robert和Capitaine Dain，Charles-Lavauzelle et Cie，1935——Internet Archive上的扫描件：
  “4° Lettres avec accent ou signe”（第5页），ä、à、ç、é、ö、ü。

### 按国际电码读取的语言

- **意大利语和印度尼西亚语**：没有找到给出其带符号字母信号的文件；它们按国际电码读取，带符号的字母去掉符号发送。
- **印地语**：印度的电报业务自1949年起引入印地语摩尔斯电码通信，但没有找到它发布的电码表；
  找到的唯一一张表出自一位语言学家的文章（A. R. Kelkar，1969），没有读回的规则。印地语按国际电码读取。

## 试用

Morse Code Translator在[hobbyworker.me](https://hobbyworker.me/zh-hans/services/morse-code-translator/)上运行。

## 运行要求

- 较新的浏览器：Chrome或Edge 123及以上版本、Safari 17.5及以上版本、Firefox 125及以上版本——根据MDN的兼容性数据，
  这是具备工具所用全部功能（CSS的`light-dark()`、`Intl.Segmenter`）的最早版本。已在macOS上的Chrome中试用过。
- 声音由Web Audio API生成，并且按照浏览器的要求，只有在按下之后才开始。
- 麦克风需要安全的页面（HTTPS或`localhost`）和访问者的许可；在`<iframe>`中，框架必须允许它（`allow="microphone"`）。
  它用从`blob:`地址加载的`AudioWorklet`读取声音。
- 不与任何外部通信：除了加载自身的文件——模块及其分块，都来自模块所在的文件夹——工具不发出任何请求。
  Content Security Policy需要允许这些文件和麦克风的worklet（`script-src 'self' blob:`），
  以及元素放进自身影子根的样式（`style-src 'unsafe-inline'`）。

## 构建

```sh
npm install
npm run dev     # 演示页面，端口5198，可切换语言、主题和宽度
npm test        # 单元测试（Vitest）
npm run check   # 格式、类型，以及检查所有import都指向内层
npm run build   # dist/morse-code-translator.js、它的分块和THIRD_PARTY_LICENSES.txt
```

构建和测试已在Node.js 24上验证。

`dist/morse-code-translator.js`是一个包含Svelte的ES模块，加载时会注册`<morse-code-translator>`。
与它放在一起的是按需加载的文件：每种语言的界面文字和说明（`morse-code-translator-en-….js`、
`morse-code-translator-ko-….js`）以及两本中文电码本（`morse-code-translator-codebook-tables-….js`）。
请把它们放在同一个文件夹中，并随附`THIRD_PARTY_LICENSES.txt`一起发布。

`src/data/codebook-tables.ts`中的电码本是生成的，不是手写的：
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>`会根据`Unihan_OtherMappings.txt`
（在[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)中）和CNS 11643对照表
（[MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)）重新生成它们。

## 使用方法

1. 第一个标签页“**Translate**”：在“**Text**”框中输入，摩尔斯电码就会出现在“**Morse code**”框中；
   或者把摩尔斯电码放进它的框中，文字就会出现。
2. “Text”框下方的“**Morse code language**”表示用哪张电码表读回摩尔斯电码。选择另一种语言，
   就会用它重新读取“Morse code”框；下方的一行注明该电码表的出处，点击它会打开该语言在“Guide”中的页面。
3. 在“Morse code”框下方选择“**Notation**”（记法）和“**Playback speed**”（播放速度），点击“**Play**”收听，
   点击“**WAV**”保存。
4. 在框的下方选择输入摩尔斯电码的方式：“**Keys**”“**Telegraph key**”“**Audio file**”或“**Microphone**”。
   每种方式都把读到的内容放在“Morse code”框的末尾。各自的选项位于其上方：“**What the keys hold**”
   “**Telegraph key speed**”，以及麦克风的“**Listening speed**”。
5. 顶部的“**Layout**”把两个框左右并排或上下排列。
6. 第二个标签页“**Guide**”列出各种语言，并显示所选语言的页面——即打开该标签页时正在读取的语言。
   离开“Translate”标签页会停止声音和麦克风。

## 在页面中使用

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

该元素没有自己特有的属性。

- 语言取自元素的`lang`，没有时取最近的祖先元素的`lang`（通常是`<html lang>`），并随之变化。
  只有在没有任何元素声明语言时，才使用浏览器的语言。支持的语言有`en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`（西班牙）
  `es-419`（拉丁美洲）`fr` `pt`（葡萄牙）`pt-br`（巴西）`vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi`；
  `zh-TW`、`pt-BR`这样的标签会映射到对应的语言。界面和说明都提供这些语言，页面的语言也会决定最初的摩尔斯电码的语言。
  在阿拉伯语中，工具从右到左排版，摩尔斯电码保持从左到右。
- 浅色还是深色由CSS的`color-scheme`决定，默认跟随设备的设置。要跟随页面的深色模式，请为元素指定`color-scheme`：
  `morse-code-translator { color-scheme: inherit; }`会沿用页面的值，
  也可以在页面处于深色时使用`morse-code-translator { color-scheme: dark; }`。
- 元素会占满容器给它的宽度，宽度较窄时会重新排列。
- 不保存任何内容：不使用`localStorage`，不使用Cookie，也不在页面地址中写入任何内容。输入的文字、
  选择的音频文件和麦克风听到的声音都只留在页面中，直到页面关闭，选项也会恢复为初始值。
- 访问者的操作会作为`morse-code-translator`事件发出，该事件会冒泡，并且是composed的。`detail`中只有类型、语言、
  速度和结果，绝不包含写下的文字或摩尔斯电码、声音、文件的名称或内容，也不包含麦克风听到的声音。输入文字、
  用按键或电键输入以及拖动速度滑块，都会在停下1.5秒后才发送：

  | `detail.type` | 发送时机                                                                                 | 其他字段                                                                                                                                                                                    |
  | ------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | 手动在“Text”框或“Morse code”框中书写时。框为空时，或以同一语言再次写入相同内容时，不发送 | `direction`（`encode`、`decode`）、`language`、`result`（`ok`；有内容无法对应时为`unknown`）                                                                                                |
  | `language`    | 摩尔斯电码的语言改变时                                                                   | `language`、`how`（`manual`；随文字自动改变时为`automatic`）                                                                                                                                |
  | `play`        | 有内容可播放时点击“Play”                                                                 | `wpm`、`result`（`playing`；浏览器没有声音时为`silent`）                                                                                                                                    |
  | `download`    | 下载WAV文件时                                                                            | `wpm`、`result`（`saved`、`failed`）、`format`（`wav`）                                                                                                                                     |
  | `input`       | 用按键或电键输入摩尔斯电码时                                                             | `way`（`keys`、`telegraph_key`）、`language`；电键还有读取到的`wpm`                                                                                                                         |
  | `recording`   | 读取音频文件时                                                                           | `result`（`read`、`no_tone`、`unreadable`）、读出时的`wpm`、`format`（`wav`、`mp3`、`m4a`、`ogg`、`webm`、`flac`、`other`）                                                                 |
  | `microphone`  | 麦克风开始或停止时                                                                       | `action`（`start`、`stop`）；开始时有`result`（`listening`、`refused`、`missing`、`busy`、`unsupported`），停止时有`wpm`（什么都没听到时为`null`）                                          |
  | `setting`     | 选择了选项或设定了速度时                                                                 | `setting`（`layout`、`keys`、`notation`、`key_speed`、`listen_speed`）和`value`，即所选项的ID的蛇形命名形式，如`text_over_morse`；或`setting`（`play_wpm`、`key_wpm`、`listen_wpm`）和`wpm` |
  | `tab`         | 选择了标签页时                                                                           | `tab`（`translate`、`explain`、`keys`、`telegraph_key`、`recording`、`microphone`）                                                                                                         |
  | `explain`     | 在“Guide”中选择了某种语言的页面时                                                        | `language`、`from`（`list`；从摩尔斯电码的语言下方那一行打开时为`basis`）                                                                                                                   |

  `language`是`international`或该语言的代码：`ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de` `pl` `nl`
  `sv` `tr` `vi`。

`TAG`、`EVENT`、`LOCALES`、`isRightToLeft`以及`Locale`、`LanguageTag`和`TranslatorEvent`类型均已导出。

自行构建时，可以给工具加上两个部分。`buttonRowItem()`返回一个Svelte组件，绘制在输入摩尔斯电码的方式那一行的末尾；
`footer()`返回的组件绘制在最底部。两者都会收到当前显示的语言（`{ language }`，即`PartProps`类型），
并位于工具的影子根之内，使用工具的配色（`--mct-*`自定义属性）：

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

`src/app/index.ts`不注册任何元素，因此子类可以使用`morse-code-translator`这个名称。
源码使用了`vite.config.ts`中设置的路径别名（`$domain`、`$data`、`$presentation`、`$ui`），
并用`import()`从模块旁边加载它的分块；编译这些源码的构建需要同样的别名。

## 结构

```
src/
├── domain/         各语言的电码表和规则、文字与摩尔斯电码的相互转换、时长、从声音中找出音调和速度、生成WAV文件（无输入输出）
├── data/           声音、麦克风、音频文件和下载、计时器、页面的语言、电码本
├── presentation/   界面要绘制的内容：两个框、选项、按键、电键、音频文件、麦克风、播放、说明
├── ui/             界面（Svelte）、界面文字（words/）和说明的页面（explain/）
└── app/            <morse-code-translator>元素：index.ts是公开API，不注册任何元素；main.ts是打包入口
tests/              Vitest：各语言的电码表和规则、时长、从声音中读出的音调和速度（工具保存的文件能读回）、WAV文件、两个框、按键和输入、说明
scripts/            生成电码本的make-codebooks.mjs，以及检查所有import都指向内层：ui → presentation → domain ← data
licenses/           电码本数据（Unicode、CNS 11643）的许可声明，以及CC BY-SA 4.0
docs/               这些README
index.html          演示页面
```

只有`ui`和`app`导入Svelte；`npm run check`负责检查这一点。每种语言的界面文字都与英语有相同的键；
这一点由类型检查器保证。

## 限制

- 有些消息在不同的速度下听起来完全相同，因此任何对声音的读取都无法区分它们：每分钟40词的TTT就是每分钟13⅓词的S，
  每分钟15词的TTTTT就是每分钟5词的数字5。所有信号长度都相同的文件，按更接近每分钟20词的速度读取——
  如果猜错了，请修改框中的内容。
- 麦克风一次只能听一个音调，噪声、其他音调和不稳定的手法都会导致读错。它已用真实的麦克风试用过，
  也已在Chrome和Safari中把录音作为麦克风输入试用过；还没有用无线电台试过。
- 读回时，摩尔斯电码以大写字母、以一种语言输出。两种之间没有切换信号的文字（例如谚文和假名）会按一种语言读回，
  工具会说明这一点。
- 越南语读回为它的电报拼写（VIEETJ），不带符号。一格中有多个字母时，读回为该格的第一个字母
  （泰语的ไ读作ใ，法语的È读作É）。
- 任何表中都没有的字符变为`#`，其中包括一些报务员会发送的标准以外的标点（`!`、`&`）。
- 音调的音高和音量是固定的（600 Hz）。

## 许可证

MIT，详见[LICENSE](../LICENSE)。`src/data/codebook-tables.ts`中两本中文电码本的编号：
Unicode License v3和Open Government Data License, version 1.0——参见[licenses/data.txt](../licenses/data.txt)。
Svelte和电码本数据的许可证都在构建时生成的`THIRD_PARTY_LICENSES.txt`中。
顶部的图标采用CC BY-SA 4.0——参见[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt)。
