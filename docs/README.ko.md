<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="앱 아이콘"></p>

<h1 align="center">웹에서 쓰는 Morse Code Translator</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/ko/services/morse-code-translator/">웹사이트</a> · <a href="https://hobbyworker.me/ko/projects/morse-code-translator/">블로그</a> · <a href="mailto:support@hobbyworker.me">문의</a></p>

<p align="center"><a href="../README.md">English</a> · <b>한국어</b> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

글을 모스 부호로, 모스 부호를 다시 글로 바꾸고, 그것을 소리로 들려주고, 그 소리를 WAV 파일로 저장하며, 키 버튼 · 누르고
떼는 전신 키 · 소리 파일 · 마이크에서 모스 부호를 읽는 웹 컴포넌트입니다. 국제 부호 말고도 16개 언어의 모스 부호를 쓰고
읽습니다 — 한국어, 일본어, 중국어(부호책 둘), 러시아어, 아랍어, 태국어, 베트남어, 그리고 라틴 문자를 쓰는 여덟 언어.
언어마다 표준이나 규정, 교범에 실린 표를 따르고, 그 표가 무엇인지 도구 안과 [아래](#모스-부호-언어와-출처)에 밝힙니다.
모든 일이 브라우저 안에서 끝납니다 — 쓴 글, 고른 소리 파일, 마이크가 들은 것은 어디로도 보내지 않습니다.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator 의 변환 탭 — 글 칸에 「KOREA 한국」, 모스 부호 칸에 그 모스 부호가 있고, 라틴 글자 앞과 한글 앞에 시작 신호 -.-.- 가 들어 있음. 글 칸 아래에 모스 부호 언어 한국어와 그 근거인 대한민국 「무선국의 운용 등에 관한 규정」 별표 1, 모스 부호 칸 아래에 모스 표기 · 재생 · WAV · 재생 속도. 그 아래에 모스 부호를 넣는 방법(키 버튼 · 전신 키 · 소리 파일 · 마이크)과 키 — 점, 선, 자모 띄움, 음절 띄움, 낱말 띄움, 지우기">
  </picture>
</p>

| 쓴 글         | 모스 부호 언어 | 모스 부호                                                     | 되돌린 글      |
| ------------- | -------------- | ------------------------------------------------------------- | -------------- |
| SOS           | 국제 (영문)    | `... --- ...`                                                 | SOS            |
| Hello, world! | 국제 (영문)    | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | 한국어         | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | 한국어         | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | 일본어         | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | 일본어         | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | 러시아어       | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | 아랍어         | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | 태국어         | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | 중국어 간체    | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | 중국어 번체    | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | 베트남어       | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | 독일어         | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | 스페인어       | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | 폴란드어       | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | 튀르키예어     | `---- . -.- . .-.`                                            | ŞEKER          |

- **두 방향** — 글 칸과 모스 부호 칸이 있고, 어느 쪽에 쓰든 다른 쪽이 바로 따라 바뀝니다. 부호가 없는 글자는 모스 부호
  칸에 `#` 으로 보이고(위의 `!`), 어느 글자도 아닌 부호는 글 칸에 `#` 으로 보입니다. 글은 글자마다 그 글자가 든 표로
  모스 부호가 되므로, 여러 문자가 섞인 글도 바뀝니다.
- **소리** — **재생** 은 모스 부호 칸을 재생 속도(분당 5에서 40단어, 처음은 20단어)에 맞춰 600 Hz 의 소리로 들려줍니다.
  **WAV**(WAV 내려받기)는 같은 소리를 `morse-code.wav` 로 저장합니다 — 16비트 PCM, 한 채널, 8,000 Hz, 앞뒤에 0.2초의
  조용함. 표본은 도구가 직접 그리므로, 어느 브라우저에서나 같은 파일이 나옵니다.
- **키 버튼** — 칸 아래에 있는 키캡 모양의 키로 모스 부호를 넣습니다. **키 버튼에 둘 것** 은 **점 · 선**(띄움 키와
  지우기 키도 함께), **글자마다**(모스 부호 언어의 글자마다 키가 하나씩 있고, 키에 그 부호가 찍혀 있음), **둘 다**
  가운데에서 고릅니다. 한국어에는 음절 띄움 키가 더 있습니다. **글자마다** 에서는 문자를 바꾸는 신호가 있는 언어에 그
  신호의 키가 있습니다 — **한/영**, **영문으로**, **가나로**, **키릴 문자로**, **아랍 문자로**, **태국 문자로**.
- **전신 키** — 큰 키 하나입니다. 누르고 있는 동안 소리가 나고, 짧게 누르면 점, 길게 누르면 선입니다. 전신 키를 고른
  뒤에는 스페이스 바로도 누를 수 있습니다. 누르는 손의 속도로 읽거나(**누르는 사람 따라가기**, 분당 12단어에서 시작)
  **정한 속도** 로 읽고, 이 속도는 재생 속도와 따로 둡니다.
- **소리 파일** — 모스 부호를 녹음한 파일을 고릅니다. 도구가 녹음 전체에서 음(200에서 3,000 Hz 사이)과 속도를 스스로
  찾고, 무엇으로 읽었는지 알려 줍니다(「600 Hz, 분당 20단어로 읽었습니다.」). 브라우저가 열 수 있는 소리는 무엇이든
  읽습니다 — Chrome 은 WAV, MP3, M4A(AAC), Ogg(Opus), FLAC 을 열었습니다. 도구가 저장한 파일은 분당 5에서 40단어까지
  모두 그대로 되읽힙니다.
- **마이크** — 마이크가 듣는 것이 들리는 대로 모스 부호 칸에 들어갑니다. 찾은 속도로 읽거나(**보내는 속도 따라가기**)
  **정한 속도**(처음은 분당 20단어)로 읽습니다. 들리는 대로 읽으므로 파일처럼 통보 전체를 다 듣고 속도를 찾을 수 없고,
  분당 10단어보다 느리면 따라가기는 첫 글자들을 잘못 읽습니다. 소리를 재생하면 듣기가 멈추고, 듣기를 시작하면 재생이
  멈춥니다.
- **모스 부호 언어** — 글 칸 아래에 있고, 모스 부호를 글로 되돌릴 때 읽는 표입니다. 부호만으로는 어느 문자로 보낸 것인지
  알 수 없기 때문입니다 — `.-` 는 국제 부호로는 A, 한국어로는 ㅗ, 일본어로는 イ, 러시아어로는 А, 아랍어로는 ا,
  태국어로는 า 입니다. 처음에는 그 표가 있으면 페이지의 언어이고, 없으면 국제 부호입니다. 고른 언어로 되돌릴 수 없는
  글을 쓰면 되돌릴 수 있는 언어로 바뀝니다. 그 아래 줄은 표의 출처를 밝히고, 설명에서 그 언어의 쪽을 엽니다.
- **레이아웃과 모스 표기** — 두 칸을 나란히 또는 위아래로 놓고, 어느 칸이든 먼저 둘 수 있습니다. 점과 선은 `.` `-` 나
  `·` `−` 로 적습니다. 두 칸은 높이가 같고, 모스 부호가 들어오는 동안 칸의 끝이 보이게 따라갑니다.
- **설명** — 둘째 탭입니다. 언어마다 한 쪽이 있고, 그 표가 무엇을 따르는지, 도구가 쓰는 바로 그 표에서 그린 부호 표,
  문서가 말하지 않는 곳에서 도구가 정한 것, 출처를 싣습니다.

<p align="center"><img src="../.github/keys.png" width="720" alt="글 칸에 「NHKテレビ」, 모스 부호 언어는 日本語(일본어), 「키 버튼에 둘 것」을 「글자마다」로 고른 변환 탭 — 숫자, 오십음도 차례의 가나, 탁점 · 반탁점, 문장 부호의 키캡과 각각 그 아래의 부호, 이어서 영문으로 · 낱말 띄움 · 지우기"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="일본어 쪽을 연 설명 탭 — 왼쪽에 언어 목록과 언어마다 그 아래의 출처, 오른쪽에 표가 따르는 것(일본 「無線局運用規則」 별표 제1호)과 가나 표 — 가나마다 그 부호와, 같은 부호를 쓰는 국제 부호의 글자"></p>

도구의 화면과 설명은 22개 언어로 되어 있고, 놓인 페이지의 언어를 따릅니다. 그 밖의 언어에서는 영어로 나옵니다. 색은
기기의 라이트 · 다크 설정을 따르고, 페이지가 넘겨주면 페이지의 것을 따릅니다.

이 저장소의 소스는 MIT 라이선스입니다. `src/data/codebook-tables.ts` 에 든 두 중국어 부호책의 번호는 유니코드 한자
데이터베이스(Unicode License v3)와 CNS 11643 대조표(Open Government Data License, version 1.0)에서 가져온 자료입니다 —
[`licenses/data.txt`](../licenses/data.txt) 를 보세요. 맨 위의 아이콘은 보여 주려고 둔 것으로 MIT 가 아니라 CC BY-SA
4.0 이고([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), 이 저장소의 빌드에는 들어가지 않습니다.

## 모스 부호 언어와 출처

도구가 쓰는 표는 모두 원문으로 읽은 문서 — 표준, 법령이나 규정, 교범 — 에서 옮겼고, 기억으로 적은 부호는 없습니다.
문서가 어떻게 할지 말하지 않는 곳(표에 없는 글자를 어떻게 보낼지, 한 글 안에서 두 표 사이를 어떻게 바꿀지)은 도구가
정하고, 설명에 그렇게 정했다고 밝힙니다. 도구 안의 설명에는 언어마다 같은 출처와 전체 표를 실은 쪽이 있습니다.

| 모스 부호 언어                                     | 표                                                          | 라틴 글자로 바꾸고 돌아올 때  |
| -------------------------------------------------- | ----------------------------------------------------------- | ----------------------------- |
| 국제 (영문)                                        | 권고 ITU-R M.1677-1(2009)                                   | —                             |
| 한국어                                             | 「무선국의 운용 등에 관한 규정」(대한민국) 별표 1           | 양쪽 모두 `-.-.-`             |
| 일본어                                             | 「無線局運用規則」(일본) 별표 제1호, 和文                   | ラタ `...-.` 와 ホレ `-..---` |
| 중국어 간체                                        | 「标准电码本（修订本）」(1983)의 네 자리 번호               | —(숫자는 국제 부호)           |
| 중국어 번체                                        | 「電碼新編」(1976)의 네 자리 번호                           | —(숫자는 국제 부호)           |
| 러시아어                                           | 소련 민간항공부의 국제 항공 전기통신 지침(1974)             | 양쪽 모두 `-.-.-`             |
| 아랍어                                             | 미국 육군성 TM 11-459(1943) 부록 VII                        | 양쪽 모두 `-.-.-`             |
| 태국어                                             | 태국 해군의 해군 통신 절차 교범(2012) 203.2                 | EG EG 와 ท ท                  |
| 베트남어                                           | 법령 제44-CP호(1961) 제30조의 전신 철자를 국제 부호로       | —                             |
| 스페인어, 포르투갈어, 독일어, 네덜란드어, 스웨덴어 | ITU 「전신 규칙」(제네바, 1958) 131                         | —                             |
| 튀르키예어                                         | ITU 「전신 규칙」(1958) 131 과 튀르키예 교육부의 교재(2012) | —                             |
| 폴란드어                                           | 폴란드 체신부의 1919년 9월 12일 명령                        | —                             |
| 프랑스어                                           | 폴란드 군사부의 모스 부호 송수신 교육 지침(1928) § 6        | —                             |

### 길이 · 속도 · 글로 적는 꼴

- **길이** — 권고 ITU-R M.1677-1 의 2절에 있는 길이입니다. 선은 점 셋이고, 한 글자 안의 점과 선 사이는 점 하나, 글자
  사이는 점 셋, 낱말 사이는 점 일곱입니다. 소리는 이 길이로 내고, 소리 파일 · 마이크 · 전신 키도 같은 비율로 읽습니다.
- **속도** — 권고는 속도를 정하지 않습니다. 「분당 단어」는 PARIS 라는 낱말을 1분에 몇 번 보내는 빠르기인지로 셉니다.
  PARIS 는 뒤의 낱말 사이까지 점 50개 길이라서, 분당 20단어이면 점 하나가 60밀리초입니다.
- **글로 적는 꼴** — 권고는 모스 부호를 글자로 적는 법을 말하지 않습니다. 도구는 점을 `.`, 선을 `-`(또는 `·` `−`)로
  적고, 글자 사이를 한 칸 띄우고, 낱말 사이에 `/` 를 넣습니다. 모스 부호 칸에서는 `·` 나 `•` 로 적은 점, `−` · `–` ·
  `_` 로 적은 선, `|` 나 세 칸 이상 띄워 가른 낱말도 받습니다.

### 국제 (영문)

- **표** — 권고 ITU-R M.1677-1 의 1.1절에 있는 글자 · 숫자 · 문장 부호 · 신호이고, 권고에 없는 것은 넣지 않았습니다.
  곱하기 기호 × 는 X 로 보내고(3.2), 「보내라」(invitation to transmit)는 K 의 신호입니다. 둘 다 되돌리면 그 글자로
  읽힙니다.
- **이 도구가 정한 것** — 권고에 없는 글자(`!` `&` `$` `;` `%` 등)는 `#` 이 됩니다. 권고에 없는, 표시가 붙은 라틴
  글자(à, ç, ñ, ö 등)는 표시를 빼고 보냅니다 — ß 는 ss(독일어 맞춤법 공식 규정의 § 25 E2), đ 는 d, œ 는 o 와 e 로.
  Ł 처럼 표시를 얹은 글자가 아니라 글자 하나로 된 것은 그 글자가 있는 언어로 모스 부호 언어를 바꿉니다.
- **출처** —
  [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  국제전기통신연합(ITU), 2009년 10월: 1.1 글자 · 숫자 · 문장 부호 · 신호, 2 길이, 3.2 곱하기 기호.

### 한국어

- **표** — 「무선국의 운용 등에 관한 규정」(중앙전파관리소 고시) 별표 1 의 「1. 무선전신용 모르스부호표 — 가. 국문」:
  자음 14자와 모음 12자. 모두 국제 부호의 라틴 글자 하나와 신호가 같습니다(`.-` 는 국제 부호로는 A, 여기서는 ㅗ). 숫자와
  문장 부호는 국제 부호의 것입니다.
- **이 도구가 정한 것**
  - 표에는 쌍자음 ㄲ ㄸ ㅃ ㅆ ㅉ 과 모음 ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ 의 부호가 없습니다. 「한글 맞춤법」 제4항 [붙임 1]은
    이것들을 「두 개 이상의 자모를 어울러서」 적는 글자로 듭니다. 그래서 이루는 자모를 쓰는 차례대로 보내고(ㅙ 는 ㅗ
    ㅐ), 겹받침(ㄳ ㄺ …)도 그렇게 보냅니다.
  - 규정은 음절 사이를 정하지 않습니다. 국제아마추어무선연맹(IARU)의 「아마추어무선 운용윤리와 운용절차」 한국어판은
    한글의 글자와 글자 사이에 점 다섯을 둔다고 적습니다. 도구는 자모 사이에 점 셋, 음절 사이에 점 다섯, 낱말 사이에 점
    일곱을 두고, 글로 적을 때는 음절 사이를 두 칸 띄웁니다. 음절 사이를 띄우지 않은 모스 부호는 한글 자판이 하듯 음절로
    모으므로, 쌍자음이 다르게 모일 수 있습니다(`-.- . .-- .-- .` 는 아빠 또는 압바).
  - 글이 한글과 라틴 글자 사이에서 바뀌는 자리에 시작 신호 `-.-.-` 를 보내고 — 국제 부호의 시작 신호이자 규정의
    「통신개시의 신호」로, 두 표의 어느 글자도 아닙니다 — 되돌릴 때 이 신호에서 읽는 표를 바꿉니다. 이것은 이 도구가
    정한 방법이지, 규정이 이 일에 정한 신호가 아닙니다.
- **출처**
  - [무선국의 운용 등에 관한 규정](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정), 대한민국 중앙전파관리소 —
    국가법령정보센터: 별표 1 「1. 무선전신용 모르스부호표」의 가. 국문, 기호 가운데 「통신개시의 신호」.
  - [한글 맞춤법](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162), 문화체육관광부
    고시 제2017-12호 — 국립국어원: 제4항 [붙임 1].
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur 한국어판)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    국제아마추어무선연맹(IARU): 25쪽, 한글의 글자 사이에 관한 옮긴이 주.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: 시작 신호, 숫자와
    문장 부호.

### 일본어

- **표** — 「無線局運用規則」(무선국운용규칙)의 별표 제1호 「1 和文」과 그 주. 숫자와, 표에 없는 문장 부호는 국제
  부호입니다.
- **이 도구가 정한 것**
  - 탁음 · 반탁음은 그 가나와 ゛ 또는 ゜ 로 보내고, 되돌릴 때 합칩니다(ガ 는 カ 와 ゛). 히라가나는 가타카나로, 작은
    가나는 큰 가나로, 반각은 전각으로 보냅니다 — がっこう 는 ガツコウ 로 돌아옵니다. 한자 숫자 一 … 〇 은 1 … 0 으로
    보내고 1 … 0 으로 되돌립니다. 한자, 。, 「 는 표에 없어 `#` 이 됩니다.
  - 글이 가나에서 라틴 글자로 바뀌면 ラタ `...-.` 를, 다시 돌아오면 ホレ `-..---` 를 보냅니다 — 같은 규칙의 별표 제2호에
    있는, 국내 통신에만 쓰는 약부호입니다. 글 안에서 표를 바꾸는 데 쓰는 것은 이 도구가 정한 방법이고, 통보의 끝에
    ラタ 를 붙이지는 않습니다. 처음 공포된 규칙(1950)에 있던 「和欧文切替符号」 ツツ 는 지금 규칙에 없어 쓰지 않습니다.
  - 규칙은 가나를 이로하 차례로 싣지만, 가나 키는 오십음도의 차례로 놓았습니다.
- **출처**
  - [無線局運用規則 (무선국운용규칙)](https://laws.e-gov.go.jp/law/325M50080000017), 1950년 전파감리위원회 규칙 제17호 —
    e-Gov 법령 검색: 제12조, 별표 제1호 「1 和文」과 그 주, 별표 제2호 「2 (2) 국내 통신에만 쓰는 약부호」의 ホレ 와
    ラタ, 제29조 제3항.
  - [官報 号外第126号 (관보 호외 제126호, 1950년 11월 30일)](https://dl.ndl.go.jp/pid/2963714/1/33), 대장성 인쇄국 —
    국립국회도서관 디지털 컬렉션: 공포 당시의 규칙, 별표 제2호의 「和欧文切替符号」 ツツ(42쪽). 和文 표(32–33쪽)는
    지금의 것과 같습니다.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    유니코드 컨소시엄: 30AC KATAKANA LETTER GA 를 30AB(カ)와 3099(탁점)로 나누는 분해.

### 중국어 간체 · 번체

- **표** — 한자는 전신 부호책에서 그 글자의 번호인 숫자 넷을 따로 한 낱말로 보냅니다. 중국에서 보내거나 중국으로 가는
  전보는 네 자리 숫자의 묶음으로 적을 수 있었습니다(ITU 「전신 규칙」, 1958, 142). 책이 둘이라 언어도 둘입니다 —
  **중국어 간체** 는 「标准电码本（修订本）」(人民邮电出版社, 1983; 7,078자)으로, **중국어 번체** 는 「電碼新編」(1976;
  9,026자)으로 읽습니다. `zh-hans` 페이지에서는 앞의 것으로, `zh-hant` 페이지에서는 뒤의 것으로 시작합니다.
- **번호의 자료** — 유니코드 한자 데이터베이스의 속성 kMainlandTelegraph 와 kTaiwanTelegraph 입니다. 잠정(Provisional)
  속성이고, 1984년의 변환표에서 옮긴 값을 2018년에 두 책과 대조해 고쳤습니다. 電碼新編 의 61칸은 CNS 11643 대조표가 지금
  그 칸에 둔 글자꼴로 읽고(爲 는 為), 책에 찍힌 글자꼴도 같은 번호로 보냅니다. 표는 `scripts/make-codebooks.mjs` 가
  만들고, 손으로 적지 않습니다.
- **이 도구가 정한 것**
  - 라틴 글자 · 숫자 · 문장 부호는 국제 부호입니다. 。 는 마침표로, 、 는 쉼표로, 「」『』 는 따옴표로 보냅니다. 책의 세
    글자 부호, 한자가 아닌 글자에 매긴 책의 번호, ITU 의 줄인 숫자는 쓰지 않습니다.
  - 책에 없는 글자는 `#` 이 됩니다. 간체자와 번체자를 서로 바꿔 보내지 않습니다 — 다른 책이 더 잘 읽는 글을 쓰면 언어가
    그쪽으로 바뀝니다.
  - 되돌릴 때 숫자 넷으로만 된 낱말은 책에서 그 번호의 글자로 읽고, 한자는 붙여 적습니다. 글에 쓴 네 자리 숫자도 글자로
    되돌아옵니다.
  - 한자는 일본어와 한국어의 글자이기도 합니다. 모스 부호 언어가 일본어나 한국어일 때, 또는 글에 가나나 한글이 있을 때는
    한자를 번호로 바꾸지 않습니다(`#`). 다른 언어에서 한자를 쓰면 중국어로 바뀝니다.
  - 두 책은 약 60 kB 의 따로 떨어진 파일이고, 중국어를 처음 고를 때, 한자를 처음 쓸 때, 또는 설명의 중국어 쪽을 처음 열
    때 불러옵니다. 그 전까지 한자는 `#` 으로 보입니다.
- **출처**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU 도서관 · 기록보관소: 19조 142, 중국에서 보내거나 중국으로 가는 전보의 네 자리 숫자 묶음; 16조
    124–126, 숫자와 줄인 숫자 신호.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    유니코드 컨소시엄, 2026: kMainlandTelegraph 와 kTaiwanTelegraph, 글자마다의 번호.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), 유니코드
    컨소시엄, 2026: 두 속성의 설명 — 잠정 속성, 1984년의 변환표(漢字電報コード変換表)에서 옮긴 값.
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    유니코드 기술위원회 문서 L2/18-096, 2018, 그리고
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    책과 대조해 고친 값과 책의 쪽 그림.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编,
    人民邮电出版社, 1983 — 일본 국립국회도서관의 서지.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961),
    數位發展部(디지털발전부), 2026 — Open Government Data License, version 1.0 으로 공개된 자료: 0000–7902 의 칸에 지금
    쓰는 글자꼴.

### 러시아어

- **표** — 소련 민간항공부의 지침 「Методические указания по вопросам международной авиационной электросвязи」(1974)
  부록 4 에 있는 러시아 글자 31자. 러시아의 지금 법령에서는 키릴 문자의 모스 부호 표를 찾지 못했습니다 — 체육부의 라디오
  스포츠 규칙(2022)은 모스 부호를 ITU-R M.1677-1 로 정하고 키릴 문자의 표는 두지 않습니다. 숫자와 문장 부호는 국제
  부호의 것입니다. 지침이 「소련에서만 쓴다」고 표시한 문장 부호(마침표 `......`, 쉼표 `.-.-.-` 등)는 쓰지 않습니다 —
  지금의 규칙이 모스 부호를 국제 부호로 정하기 때문입니다.
- **이 도구가 정한 것**
  - Ъ 는 지침에 없습니다. S. N. Arkhipov 의 소련 해군 교재(1949)와 미국 육군성의 TM 11-459(1943)가 함께 적는 대로
    `.--.-.` 로 보냅니다 — 국제 부호의 @ 이므로, 러시아어에서 @ 는 영문으로 바꿔 보냅니다.
  - Ё 는 Е 로 보냅니다.
  - 글이 키릴 문자와 라틴 글자 사이에서 바뀌는 자리에, 한국어처럼 시작 신호 `-.-.-` 를 보냅니다 — 문서들에 바꾸는 신호가
    없습니다.
  - 키는 ЙЦУКЕН 자판을 따릅니다.
  - 설명의 러시아어 쪽은 1856년의 칙령(법령 전집 제30631호)과 그 표에서 시작해 표의 내력을 싣습니다.
- **출처**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    소련 민간항공부, 1974 — Internet Archive 의 스캔본: 부록 4 「Сигналы международного кода Морзе」(94쪽).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349) 과
    [отд. 2](https://elib.shpl.ru/ru/nodes/350), 러시아 제국, 1856 — 러시아 국립 공공 역사 도서관의 전자 도서관: 1856년
    6월 21일의 제30631호(366쪽)와 그 표(204쪽).
  - [Правила вида спорта «радиоспорт» (라디오 스포츠 종목 규칙)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    러시아 체육부 명령 2022년 3월 28일 제230호: 1.24 모스 부호의 정의, 18.1.2.4 길이, 18.2.4.29 키릴 문자로 적는 무선
    전보.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    미국 육군성, 1943 — govinfo.gov: 부록 VII 2 「Russian Morse characters」(71쪽), Ъ.
  - [Наблюдение и связь на военном корабле (제3판)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — 소련 군사부 군사출판사, 1949 — Internet Archive 의 스캔본: 부록 II 「Азбука Морзе」(89쪽), Ъ.

### 아랍어

- **표** — 아랍 나라나 ITU 가 낸 표를 찾지 못해, 미국 육군성의 TM 11-459(1943) 부록 VII 3 의 표를 읽습니다 — 28자와 ء.
  같은 그림이 같은 해 미국 아마추어무선연맹(American Radio Relay League)의 회지 QST 에도 실렸고, 그 글은 표를 1936년
  상이집트의 한 전신국 전신수에게서 받았다고 적습니다 — 서로를 확인해 주는 두 표가 아니라 한 표의 두 인쇄입니다. 그 표의
  여덟 글자는 이집트와 수단에서 쓰던 방식을 다룬 1936년의 글과 같습니다. 두 인쇄 모두 `...-` 칸을 ض 의 점 없이 그렸고,
  QST 가 1943년 3월에 이를 바로잡았고, 이 도구는 ض 로 적습니다.
- **이 도구가 정한 것**
  - 표에 없는 글자는 그 글자가 얹힌 글자로 보냅니다 — ة 는 ه, أ إ آ ٱ 는 ا, ؤ 는 و, ئ ى 는 ي(표의 ى 는 ي 로 적습니다).
    짧은 모음 부호와 글자를 늘이는 ـ(타트윌)는 QST 의 글대로 보내지 않습니다.
  - 아랍-인도 숫자와 동부 아랍-인도 숫자는 0–9 로, ، ؟ 는 국제 부호의 쉼표와 물음표로 보냅니다. ؛ 는 `#` 입니다.
  - 글이 아랍 문자와 라틴 글자 사이에서 바뀌는 자리에, 한국어처럼 `-.-.-` 를 보냅니다.
  - 키는 아랍어 자판을 따릅니다. 글 칸은 처음 쓴 글자의 방향을 따릅니다.
- **출처**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    미국 육군성, 1943 — govinfo.gov: 부록 VII 3 「Arabic Morse characters」(72쪽).
  - [QST, 1943년 1월호](https://archive.org/details/sim_qst_1943-01_27_1), 미국 아마추어무선연맹 — Internet Archive 의
    스캔본: W. H. Worrell 「The Arabic Telegraphic Alphabet」(34쪽)과 글쓴이 소개(16쪽).
  - [QST, 1943년 3월호](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: 「Feed Back」(90쪽), ḍ 를 나타내는 글자
    위에 빠진 점.
  - [Bantu Studies, 제10권 제1호 (1936년 3월)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker
    「African Alphabets and the Telegraph Problem」 — 학술지의 논문: 67–68쪽, 이집트와 수단에서 아랍어를 보내는 방식의
    여덟 글자.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: 아랍어판을 포함해
    라틴 글자 · 숫자 · 문장 부호만.

### 태국어

- **표** — 태국의 법령이나 방송통신위원회(NBTC)가 낸 표를 찾지 못해, 태국 해군의 「หนังสือคู่มือ
  ระเบียบปฏิบัติการสื่อสารราชนาวี」(2012) 203.2 의 표를 읽습니다. 태국 공군의 「ตำราวิชาปฏิบัติการสื่อสาร」(2024)와 태국
  청소년 백과사전(제7권)이 함께 이와 다르게 적는 칸은 그 둘을 따릅니다 — ็ 는 `---..`(해군은 แ 의 신호인 `.-.-`), ๆ 는
  `---.-`, ฯลฯ 는 `-.---`(해군은 이 둘을 서로 바꿔 적습니다).
- **이 도구가 정한 것**
  - 한 칸의 글자는 그 칸의 신호를 나눠 쓰고, 되돌리면 칸의 맨 앞 글자가 됩니다(ฆ 는 ค, ไ 는 ใ). ั้ 와 ฯลฯ 는 각각 한
    신호입니다. 표에 없는 ฃ ฅ ๅ 는 소리가 같은 ข ค า 로, ฤา 는 ฤ 와 า 로 보냅니다. 태국 숫자는 0–9 로 보냅니다. 글자는
    쓰는 차례대로 보냅니다.
  - ๊ 는 숫자 7 의, ็ 는 숫자 8 의 신호를 씁니다. ๊ 는 자음이나 위아래에 쓰는 모음 바로 뒤에서만, ็ 는 자음 바로
    뒤에서만 그 글자로 읽습니다. 그 자리의 7 이나 8 은 영문으로 바꿔 보냅니다.
  - 태국어 낱말 사이의 띄어쓰기는 표의 띄어쓰기 기호 `.--.--` 로 보냅니다(2.8.2). 공군이 적는 `.-..--` 도 띄어쓰기로
    읽습니다.
  - 글이 라틴 글자로 바뀌는 자리에 EG EG 를, 돌아오는 자리에 ท ท 를 글자의 틈으로 이어 보냅니다(교범의 2.7 — 해군 자체의
    전문에 쓰는 것): `. --. . --.`, `-..-- -..--`. EG EG 는 태국어를 읽는 동안에만, ท ท 는 국제 부호를 읽는 동안에만
    신호로 읽습니다. 이것을 모든 글에 쓰는 것은 이 도구가 정한 것입니다.
  - 자음 키는 ก 에서 ฮ 까지의 차례로 놓았습니다.
- **출처**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), 태국 해군 통신정보기술국,
    2012: 203 「สัญญาณมอร์สสากล และสัญญาณมอร์สไทย」(39–42쪽) — 표, 숫자, 섞인 전문, 길이, 띄어쓰기 기호.
  - [ยุคแรก (첫 시대)](https://www.ncit.navy.mi.th/The-first-era), 태국 해군 통신정보기술국: 1912년 11월 1일(불기
    2455년)부터 공식으로 쓴 태국 모스 부호.
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    태국 공군 통신전자국, 2024: 「ประมวลสัญญาณมอร์สไทย」(27–29쪽) — ็, ั้, ๆ, ฯลฯ 와 띄어쓰기 기호의 신호.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), 태국 청소년 백과사전 재단 —
    규정이나 교범이 아니라 왕명으로 엮은 백과사전: 「โทรคมนาคม (ภาคแรก)」 269쪽, 1912년 11월 1일에 처음 쓴 태국 전신
    모스 부호의 표와 그 주.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: 숫자와 문장 부호.

### 베트남어

- **표** — 베트남어 글자의 모스 부호 표는 없습니다. 표시가 붙은 글자와 성조는 A–Z 의 글자로 풀어 쓰고 — 정부평의회의
  법령 제44-CP호(1961)로 공포한 조례의 제30조에 있는 전신 철자 — 국제 부호로 보냅니다: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO,
  Ơ OW, Ư W, ƯƠ WO, 성조는 sắc S, huyền F, hỏi R, ngã X, nặng J. 법령은 민간 법령 데이터베이스가 옮겨 적은 글로만
  읽었고, 설명에 그렇게 밝힙니다.
- **이 도구가 정한 것**(조문에 없는 것)
  - 성조의 글자는 낱말 — 라틴 글자가 이어진 한 덩어리 — 의 끝에 붙입니다(Hoàng 은 HOANGF). 붙임표로 이은 말은 마디마다
    따로, 한 낱말에 성조 부호가 둘이면 차례로 붙입니다(Hànội 는 HANOOIFJ). Việt Nam 은 VIEETJ NAM, Đức 은 DWCS, người 는
    NGWOIF 로 갑니다.
  - 베트남어의 표시가 하나도 없는 글은 쓴 그대로 보냅니다(d 는 D). 하나라도 있으면 그 글의 d 를 모두 Z 로 보냅니다 —
    섞인 다른 언어의 낱말도.
  - 이렇게 푸는 것은 모스 부호 언어가 베트남어일 때뿐이고, 그때 모음에 얹은 표시는 베트남어의 것으로 읽습니다(É 는 E 와
    S). 다른 언어에서는 베트남어의 글자를 표시를 뺀 글자로 보내고, 베트남어 글 때문에 언어가 바뀌지 않습니다.
  - 되돌릴 때는 철자를 그대로 둡니다(VIEETJ) — 표시를 되살리는 규칙을 적은 문서가 없습니다. 키는 국제 부호의 것입니다.
- **출처**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    정부평의회(Hội đồng Chính phủ), 1973년에 대체됨 — 민간 법령 데이터베이스 caselaw.vn 이 옮겨 적은 글: 조례 제30조,
    표시 대신 쓰는 글자.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    정부평의회 — caselaw.vn 이 옮겨 적은 글: 1961년의 조례를 대신하는 제2조, 전보 조례 제32조 「phải đánh dấu hoặc dùng
    chữ cái thay dấu」.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: 글자, 숫자, 문장
    부호, 길이.

### 라틴 문자 언어들

스페인어, 포르투갈어, 독일어, 네덜란드어, 스웨덴어, 폴란드어, 프랑스어, 튀르키예어는 국제 부호에, 문서가 신호를 준 그
언어의 글자를 더해 읽습니다. 이 언어들의 쪽이 함께 싣는 것은 다음과 같습니다.

- **선택 글자** — ITU 「전신 규칙」(제네바, 1958)의 131 은 다음 글자를 「받아들이는 나라 사이에서」 쓸 수 있게 합니다:
  ä 또는 æ `.-.-`, á 또는 å `.--.-`, ch `----`, ñ `--.--`, ö 또는 ø `---.`, ü `..--`. 1928년 브뤼셀의 규칙에서는 글자
  표에 들어 있었고, 이 글자들을 적은 ITU 문서로 찾은 가장 늦은 것은 CCITT 권고 F.1(1980)이며, ITU-R M.1677-1 에는 이
  가운데 아무것도 없고 É 만 있습니다. 이 신호들은 국제 부호의 어느 글자의 것도 아니어서, 고른 언어로 되돌려 읽습니다 —
  `---.` 는 독일어로는 Ö, 폴란드어로는 Ó 입니다.
- **CH** — c 와 h 를 한 신호로 보내는 것입니다. 글 칸의 ch 는 c 와 h 로 보내고(그래서 영어의 「ch」는 두 글자로
  남습니다), `----` 는 CH 로 되돌립니다.
- **표에 없는 글자** 는 표시를 빼고 보내고, 되돌려 읽은 것으로 칩니다 — 스페인어로 쓴 Ó 는 폴란드어에 신호가 있어도 O 로
  보내고, 언어를 폴란드어로 바꾸지 않습니다. 표시를 얹은 글자가 아니라 따로 한 글자인 것(Ł, Æ, Ø)만 언어를 바꿉니다. 이
  도구가 정한 것이고, 가장 가까운 근거는 폴란드의 1931년 전신 규칙(§ 88), 브라질의 1951년 우편 · 전기통신 규정(161조),
  ITU 의 1958년 규칙(89)입니다.
- **키** — 그 언어의 글자는 그 언어의 자판에 있는 자리에 둡니다(독일어 QWERTZ 의 Ü Ö Ä, 프랑스어의 AZERTY, 스페인어의 Ñ,
  스웨덴어의 Å Ö Ä, 튀르키예어 Q 자판의 Ü Ş Ö). 자판에 없는 글자는 마지막 글자 줄 뒤에 두고, 폴란드어는 아홉 글자를 한
  줄에 둡니다.
- **함께 쓰는 출처**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    ITU, 1959 — ITU 도서관 · 기록보관소: 16조 131(21쪽), 89(15쪽) 인쇄 전신기의 악센트가 있는 e.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    국제전신연합 사무국(베른), 1928: Section A 「Signaux du code Morse」(41쪽).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19 「Transmission of accented letters (other than e)」(40쪽).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), ITU, 2009: 글자 a–z 와 악센트가
    있는 e, 숫자, 문장 부호, 길이.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931 제36호 275 — Sejm(하원)의 법령 데이터베이스: § 88, 표시가 붙은 라틴 글자 — 보내기 어려우면 표시
    없이.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    브라질의 우편 · 전기통신 업무 규정, 1979년 폐지 — 브라질 대통령실: 161조, 전보의 글자는 A 에서 Z, 기기가 나타낼 수
    없는 악센트는 뺀다(§ 1).

#### 스페인어

Á Ñ Ü CH 는 131 에서 왔습니다. Í Ó Ú 는 I O U 로 보냅니다. ¿ 와 ¡ 는 보내지 않습니다 — 어느 표에도 없고, 문장 끝의 ? 나
! 가 같은 것을 나타냅니다(국제 부호에 없는 ! 자체는 `#` 입니다).

#### 포르투갈어

Á 는 131 에서 왔습니다. Ç Ã Õ 는 넣지 않았습니다 — 브라질의 1901년 법령 제4.053호가 ç 와 ão 의 국내용 신호를 두었지만,
브라질의 1951년 규정은 악센트를 빼게 했고, 포르투갈의 1922년 규정은 국제 업무의 신호만 허락했습니다.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  포르투갈 통신부, Diário do Governo, 1960년 11월 30일: 131(2628쪽).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), 브라질
  대통령령 — 브라질 연방 상원의 법령 포털(표는 1901년 법령집 제2부 677쪽의 스캔본으로 읽음): 138조 「No serviço interior
  tem mais」, ç 와 ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), 포르투갈 상업통신부, Diário
  do Govêrno: 195조(280쪽), 국제 업무에 허락된 신호만.

#### 독일어

Ä Ö Ü CH 는 131 에서 왔습니다. Æ Ø 는 Ä Ö 의 신호로 보내고 Ä Ö 로 되돌립니다. ß 는 ss 로 보냅니다 — ß 를 쓸 수 없을 때를
정한 독일어 맞춤법 공식 규정의 § 25 E2.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  독일어 맞춤법 위원회 — 니더작센주 교육부가 올린 사본: § 25 E2 와 E3.

#### 네덜란드어

Ä Ö Ü 는 131 에서 왔습니다. Æ Ø 는 Ä Ö 의 신호로 보내고 Ä Ö 로 되돌립니다. Ë Ï 는 E I 로 보냅니다.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  네덜란드 왕국, 1959: 131(211쪽), 프랑스어 원문과 네덜란드어 번역.

#### 스웨덴어

Å Ä Ö 는 131 에서 왔습니다. Æ Ø 는 Ä Ö 의 신호로 보내고 Ä Ö 로 되돌립니다.

#### 튀르키예어

Ö Ü 는 131 에서, Ş `----` 는 튀르키예 교육부의 직업학교 교재(2012, 2015)에서 왔습니다 — 131 에서는 CH 의 신호이지만,
튀르키예어는 CH 를 쓰지 않습니다. Ø 는 Ö 의 신호로 보냅니다. 신호를 찾지 못한 Ç 와 Ğ 는 표시를 빼고 보내고, ı 와 İ 는
I 로 보냅니다.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), 튀르키예 관보: 131(11쪽),
  프랑스어 원문 옆의 튀르키예어.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  튀르키예 교육부, 앙카라, 2012: 5쪽 「ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir」, 6쪽 그림 1.2 「Mors
  alfabesi」.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  튀르키예 교육부, 앙카라, 2015: 그림 2.2 「Mors alfabesi」, 같은 표.

#### 폴란드어

체신부의 1919년 명령에 있는 아홉 글자(Ą Ć Ę Ł Ń Ó Ś Ź Ż)에, 체신청 교본(1929년 무렵)의 37개 신호대로 CH 와 Ü 를
더했습니다. Ä É Ö 는 Ą Ę Ó 의 칸을 나눠 씁니다.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  폴란드 체신부, 1919년 9월 12일 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 제14호, Polona: 4번(7쪽), 아홉
  글자의 신호, 국내 통신용.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, 바르샤바 체신청, 1929년 무렵 — Polona: 7쪽 1919년의 명령, 9쪽 37개 신호의 폴란드-라틴 자모.

#### 프랑스어

프랑스에서 낸 문서 가운데 à 와 ç 의 신호를 준 것을 찾지 못해, 폴란드 군사부의 모스 부호 송수신 교육 지침(1928) § 6 에
있는 프랑스어 자모 「Alfabet francuski」를 읽습니다 — À Ç É(프랑스의 한 군사 출판사가 낸 교범 둘과 같습니다), 그리고
131 의 Ü CH. 지침이 À 의 칸에 둔 Â 는 그 신호로, È Ê 는 É 의 신호로 보내고, 되돌리면 칸의 맨 앞 글자가 됩니다(TRÈS 는
TRÉS 로 돌아옵니다). Ë Î Ï Ô Ù Û Ÿ 는 표시를 빼고, Œ 는 OE 로 보냅니다.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  폴란드 군사부, 바르샤바, 1928 — Polona: § 6 「Znaki Morse'a wg. kolejności alfabetycznej」(6–7쪽), 「Alfabet
  francuski」 열.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — Internet Archive 의 스캔본: 「Suppléments. I. Signaux
  Morse」(1071쪽), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert · Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — Internet Archive 의 스캔본: 「4° Lettres avec
  accent ou signe」(5쪽), ä, à, ç, é, ö, ü.

### 국제 부호로 읽는 언어

- **이탈리아어와 인도네시아어** — 표시가 붙은 글자의 신호를 준 문서를 찾지 못했습니다. 국제 부호로 읽고, 그 글자들은
  표시를 빼고 보냅니다.
- **힌디어** — 인도의 전신 업무는 1949년부터 힌디어 모스 통신을 도입했지만, 그 업무가 낸 표는 찾지 못했습니다. 찾은 표는
  언어학자의 논문(A. R. Kelkar, 1969)에 실린 하나뿐이고, 되돌려 읽는 규칙이 없습니다. 힌디어는 국제 부호로 읽습니다.

## 써 보기

Morse Code Translator 는 [hobbyworker.me](https://hobbyworker.me/ko/services/morse-code-translator/) 에서 쓸 수
있습니다.

## 요구 사항

- 최신 브라우저 — Chrome · Edge 123 이상, Safari 17.5 이상, Firefox 125 이상. MDN 의 호환성 자료로 보아 도구가 쓰는
  것(CSS `light-dark()`, `Intl.Segmenter`)을 모두 갖춘 첫 버전입니다. macOS 의 Chrome 에서 해 보았습니다.
- 소리는 Web Audio API 로 내고, 브라우저가 요구하는 대로 누른 뒤에만 시작합니다.
- 마이크는 안전한 페이지(HTTPS 또는 `localhost`)와 방문자의 허락이 있어야 합니다. `<iframe>` 안에서는 프레임이 마이크를
  허용해야 합니다(`allow="microphone"`). 소리는 `blob:` 주소에서 불러온 `AudioWorklet` 으로 읽습니다.
- 아무 곳에도 접속하지 않습니다. 도구는 자기 파일을 불러오는 것 말고는 요청을 보내지 않습니다. 그 파일은 모듈과 그
  조각들이고, 모두 모듈이 있는 폴더에서 불러옵니다. Content Security Policy 는 그 파일들과 마이크의
  워클릿(`script-src 'self' blob:`), 그리고 요소가 자기 섀도 루트에 넣는 스타일(`style-src 'unsafe-inline'`)을 허용해야
  합니다.

## 빌드

```sh
npm install
npm run dev     # 데모 페이지(포트 5198) — 언어 · 테마 · 너비 전환
npm test        # 단위 테스트 (Vitest)
npm run check   # 서식 · 타입 · 모든 import 가 안쪽을 향하는지 검사
npm run build   # dist/morse-code-translator.js, 그 조각들, THIRD_PARTY_LICENSES.txt
```

Node.js 24 에서 빌드와 테스트를 확인했습니다.

`dist/morse-code-translator.js` 는 Svelte 를 담은 ES 모듈이고, 불러오면 `<morse-code-translator>` 를 등록합니다. 그 옆에
필요할 때 불러오는 파일들이 있습니다 — 언어마다의 문구와 설명(`morse-code-translator-en-….js`,
`morse-code-translator-ko-….js`), 그리고 두 중국어 부호책(`morse-code-translator-codebook-tables-….js`). 모두 한 폴더에
두고, 배포할 때는 `THIRD_PARTY_LICENSES.txt` 를 함께 둡니다.

`src/data/codebook-tables.ts` 의 부호책은 손으로 적지 않고 만듭니다.
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` 가
`Unihan_OtherMappings.txt`([Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip) 안)와 CNS
11643 대조표([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip))에서 다시 씁니다.

## 쓰는 법

1. 첫째 탭 **변환** — **글** 칸에 쓰면 **모스 부호** 칸에 모스 부호가 나오고, 모스 부호 칸에 모스 부호를 넣으면 글이
   나옵니다.
2. 글 칸 아래의 **모스 부호 언어** 는 모스 부호를 어느 표로 되돌려 읽는지 보여 줍니다. 다른 언어를 고르면 모스 부호 칸을
   그 언어로 다시 읽습니다. 그 아래 줄은 표의 출처를 밝히고, 누르면 설명에서 그 언어의 쪽이 열립니다.
3. 모스 부호 칸 아래에서 **모스 표기** 와 **재생 속도** 를 고르고, **재생** 을 눌러 듣고 **WAV** 를 눌러 저장합니다.
4. 칸 아래에서 모스 부호를 넣는 방법을 고릅니다 — **키 버튼**, **전신 키**, **소리 파일**, **마이크**. 어느 것이든 읽은
   것을 모스 부호 칸의 끝에 넣습니다. 각각의 옵션은 그 위에 있습니다 — **키 버튼에 둘 것**, **전신 키 속도**, 마이크의
   **듣는 속도**.
5. 맨 위의 **레이아웃** 은 칸을 나란히 또는 위아래로 놓습니다.
6. 둘째 탭 **설명** 은 언어 목록과 거기서 고른 언어의 쪽을 보여 줍니다 — 탭을 열 때는 지금 읽고 있는 언어의 쪽입니다.
   변환 탭을 떠나면 소리와 마이크가 멈춥니다.

## 페이지에 넣기

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

요소에는 자기만의 속성이 없습니다.

- 언어는 요소의 `lang`, 없으면 가장 가까운 조상의 `lang` — 보통 `<html lang>` — 이고, 그것이 바뀌면 따라 바뀝니다. 어느
  요소도 언어를 밝히지 않았을 때만 브라우저의 언어를 씁니다. 언어는 `en` `ko` `ja` `zh-hans` `zh-hant` `id` `es`(스페인)
  `es-419`(중남미) `fr` `pt`(포르투갈) `pt-br`(브라질) `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` 이고,
  `zh-TW` · `pt-BR` 같은 태그는 알맞은 것으로 맞춥니다. 화면과 설명은 그 모든 언어로 되어 있고, 처음의 모스 부호 언어도
  페이지의 언어로 정해집니다. 아랍어에서는 도구가 오른쪽에서 왼쪽으로 놓이고, 모스 부호는 왼쪽에서 오른쪽 그대로입니다.
- 라이트 · 다크는 CSS `color-scheme` 에서 오고, 기본은 기기의 설정입니다. 페이지의 다크 모드를 따르게 하려면 요소에
  `color-scheme` 을 줍니다 — `morse-code-translator { color-scheme: inherit; }` 는 페이지의 것을 받고, 페이지가 어두운
  동안에는 `morse-code-translator { color-scheme: dark; }` 도 됩니다.
- 요소는 담긴 곳이 주는 너비를 채우고, 좁으면 배치를 바꿉니다.
- 아무것도 남기지 않습니다 — `localStorage` 도, 쿠키도, 페이지 주소에도. 쓴 글, 고른 소리 파일, 마이크가 들은 것은
  페이지를 닫을 때까지만 페이지에 있고, 옵션은 처음 값으로 돌아갑니다.
- 방문자가 하는 일은 `morse-code-translator` 이벤트로 나갑니다 — 버블링되고 composed 입니다. `detail` 에는 종류 · 언어 ·
  속도 · 결과가 담기고, 쓴 글과 모스 부호, 소리, 파일의 이름과 내용, 마이크가 들은 것은 담기지 않습니다. 글을 쓰는
  것, 키로 넣는 것, 속도 슬라이더는 1.5초 동안 멈추면 보냅니다.

  | `detail.type` | 보내는 때                                                                                          | 다른 필드                                                                                                                                                                                                          |
  | ------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `translate`   | 글 칸이나 모스 부호 칸에 손으로 썼을 때. 빈 칸, 같은 언어로 같은 것을 다시 쓴 것은 보내지 않습니다 | `direction`(`encode`, `decode`), `language`, `result`(`ok`, 짝이 없는 것이 있었으면 `unknown`)                                                                                                                     |
  | `language`    | 모스 부호 언어가 바뀌었을 때                                                                       | `language`, `how`(`manual`, 글을 따라 바뀌었으면 `automatic`)                                                                                                                                                      |
  | `play`        | 재생할 것이 있는 상태에서 재생을 눌렀을 때                                                         | `wpm`, `result`(`playing`, 브라우저에 소리가 없으면 `silent`)                                                                                                                                                      |
  | `download`    | WAV 파일을 내려받았을 때                                                                           | `wpm`, `result`(`saved`, `failed`), `format`(`wav`)                                                                                                                                                                |
  | `input`       | 키 버튼이나 전신 키로 모스 부호를 넣었을 때                                                        | `way`(`keys`, `telegraph_key`), `language`, 전신 키이면 읽은 대로의 `wpm`                                                                                                                                          |
  | `recording`   | 소리 파일을 읽었을 때                                                                              | `result`(`read`, `no_tone`, `unreadable`), 읽었으면 `wpm`, `format`(`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                           |
  | `microphone`  | 마이크가 시작하거나 멈췄을 때                                                                      | `action`(`start`, `stop`); 시작할 때는 `result`(`listening`, `refused`, `missing`, `busy`, `unsupported`), 멈출 때는 `wpm`(아무것도 듣지 못했으면 `null`)                                                          |
  | `setting`     | 옵션을 고르거나 속도를 정했을 때                                                                   | `setting`(`layout`, `keys`, `notation`, `key_speed`, `listen_speed`)과 `value` — 고른 것의 id 를 스네이크 케이스로 쓴 것, 예를 들어 `text_over_morse`; 또는 `setting`(`play_wpm`, `key_wpm`, `listen_wpm`)과 `wpm` |
  | `tab`         | 탭을 골랐을 때                                                                                     | `tab`(`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                                  |
  | `explain`     | 설명에서 한 언어의 쪽을 골랐을 때                                                                  | `language`, `from`(`list`, 모스 부호 언어 아래 줄에서 열었으면 `basis`)                                                                                                                                            |

  `language` 는 `international` 이거나 그 언어의 코드입니다 — `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr`
  `pt` `de` `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` 와 `Locale`, `LanguageTag`, `TranslatorEvent` 타입을 내보냅니다.

자기 빌드를 만들면 도구에 두 부분을 더할 수 있습니다. `buttonRowItem()` 은 모스 부호를 넣는 방법 줄의 끝에 그릴 Svelte
컴포넌트를, `footer()` 는 맨 아래에 그릴 컴포넌트를 돌려줍니다. 둘 다 지금 보이는 언어(`{ language }`,
`PartProps` 타입)를 받고, 도구의 섀도 루트 안에서 도구의 색(`--mct-*` 사용자 지정 속성)으로 그려집니다.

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

`src/app/index.ts` 는 아무것도 등록하지 않으므로, 하위 클래스가 `morse-code-translator` 라는 이름을 가질 수 있습니다.
소스는 `vite.config.ts` 에 둔 경로 별칭(`$domain`, `$data`, `$presentation`, `$ui`)으로 쓰여 있고, 조각들을 모듈 옆에서
`import()` 로 불러옵니다. 이를 컴파일하는 빌드에는 같은 별칭이 있어야 합니다.

## 구조

```
src/
├── domain/         언어마다의 표와 규칙 · 글을 모스 부호로 바꾸고 되돌리기 · 길이 · 소리에서 음과 속도 찾기 · WAV 파일 그리기 (입출력 없음)
├── data/           소리 · 마이크 · 소리 파일과 내려받기 · 타이머 · 페이지의 언어 · 부호책
├── presentation/   화면이 그리는 것 — 칸 · 고르는 것 · 키 버튼 · 전신 키 · 소리 파일 · 마이크 · 재생 · 설명
├── ui/             화면 (Svelte) · 그 문구 (words/) · 설명의 쪽 (explain/)
└── app/            <morse-code-translator> 요소 — index.ts 는 공개 API 이고 아무것도 등록하지 않음, main.ts 는 번들의 진입점
tests/              Vitest — 언어마다의 표와 규칙 · 길이 · 소리에서 읽은 음과 속도(도구가 저장한 파일을 되읽기) · WAV 파일 · 칸 · 키 버튼과 입력 · 설명
scripts/            부호책을 만드는 make-codebooks.mjs, 그리고 모든 import 가 안쪽을 향하는지 검사 — ui → presentation → domain ← data
licenses/           부호책 자료의 고지 (Unicode, CNS 11643) · CC BY-SA 4.0
docs/               이 README 들
index.html          데모 페이지
```

Svelte 는 `ui` 와 `app` 만 import 합니다. `npm run check` 가 이를 지킵니다. 모든 언어의 문구는 영어와 키가 같고, 타입
검사가 이것도 지킵니다.

## 한계

- 어떤 통보는 다른 속도에서 소리가 똑같아, 소리를 어떻게 읽어도 가릴 수 없습니다 — 분당 40단어의 TTT 는 분당 13⅓단어의
  S 이고, 분당 15단어의 TTTTT 는 분당 5단어의 숫자 5 입니다. 신호가 모두 한 길이인 파일은 분당 20단어에 가까운 쪽 속도로
  읽습니다 — 잘못 짐작했으면 칸을 고치세요.
- 마이크는 한 번에 한 음만 듣고, 잡음 · 다른 음 · 고르지 않은 손은 잘못 읽게 만듭니다. 실제 마이크로 해 보았고,
  Chrome 과 Safari 에서 녹음을 마이크 입력으로 넣어서도 해 보았습니다. 무선기로는 아직 해 보지 않았습니다.
- 되돌린 모스 부호는 대문자로, 한 언어로 나옵니다. 서로 바꾸는 신호가 없는 두 문자(한글과 가나 등)는 한 언어로 되돌려
  읽히고, 도구가 그렇다고 알립니다.
- 베트남어는 표시가 붙은 글자가 아니라 전신 철자(VIEETJ)로 되돌아옵니다. 여러 글자가 든 칸은 맨 앞 글자로
  되돌아옵니다(태국어 ไ 는 ใ, 프랑스어 È 는 É).
- 어느 표에도 없는 글자는 `#` 이 됩니다. 표준 밖이지만 일부 운용자가 보내는 문장 부호(`!`, `&`)도 그렇습니다.
- 소리의 높이와 크기는 정해져 있습니다(600 Hz).

## 라이선스

MIT — [LICENSE](../LICENSE) 를 보세요. `src/data/codebook-tables.ts` 에 든 두 중국어 부호책의 번호는 Unicode License
v3 와 Open Government Data License, version 1.0 — [licenses/data.txt](../licenses/data.txt) 를 보세요. Svelte 와 부호책
자료의 라이선스는 빌드가 만드는 `THIRD_PARTY_LICENSES.txt` 에 있습니다. 맨 위의 아이콘은 CC BY-SA 4.0 —
[licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt) 를 보세요.
