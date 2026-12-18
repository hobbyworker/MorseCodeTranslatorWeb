<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone do app"></p>

<h1 align="center">Morse Code Translator para a web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/pt-br/services/morse-code-translator/">Site</a> · <a href="https://hobbyworker.me/pt-br/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contato</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <b>Português (Brasil)</b> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que transforma texto em código Morse e código Morse de volta em texto, toca o código como som, salva
o som como arquivo WAV e lê código Morse a partir de teclas, de um manipulador telegráfico que você mantém pressionado,
de um arquivo de áudio ou do microfone. Além do código internacional, ele escreve e lê o código Morse de mais 16
idiomas — coreano, japonês, chinês (dois livros de códigos), russo, árabe, tailandês, vietnamita e oito idiomas de
letras latinas —, cada um a partir de uma tabela de uma norma, de um regulamento ou de um manual, citada na ferramenta e
[abaixo](#idiomas-do-código-morse-e-suas-fontes). Tudo acontece no navegador: o que é digitado, os arquivos de áudio
escolhidos e o que o microfone ouve nunca são enviados a lugar nenhum.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="O Morse Code Translator na aba Translate: “KOREA 한국” na caixa de texto e seu código Morse na caixa de código Morse, com o sinal de início -.-.- antes das letras latinas e de novo antes do hangul. Abaixo da caixa de texto, o idioma do código Morse, 한국어 (coreano), e sua fonte, o regulamento da Coreia sobre a operação de estações de rádio, Anexo 1; abaixo da caixa de código Morse, Notation, Play, WAV e a velocidade de reprodução. Mais abaixo, as formas de inserir código Morse — Keys, Telegraph key, Audio file, Microphone — com as teclas: ponto, traço, espaço entre letras, espaço entre sílabas, espaço entre palavras e apagar">
  </picture>
</p>

| Digitado      | Idioma do código Morse | Código Morse                                                  | Lido de volta  |
| ------------- | ---------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | Internacional (latino) | `... --- ...`                                                 | SOS            |
| Hello, world! | Internacional (latino) | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Coreano                | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Coreano                | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japonês                | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japonês                | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Russo                  | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Árabe                  | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Tailandês              | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Chinês (simplificado)  | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Chinês (tradicional)   | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamita             | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Alemão                 | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Espanhol               | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Polonês                | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Turco                  | `---- . -.- . .-.`                                            | ŞEKER          |

- **Nos dois sentidos** — uma caixa de texto e uma caixa de código Morse; digite em qualquer uma delas e a outra
  acompanha na hora. Um caractere sem sinal aparece como `#` na caixa de código Morse (o `!` acima), e um sinal que não é
  nenhum caractere aparece como `#` na caixa de texto. O texto vira Morse caractere por caractere, cada um a partir da
  tabela em que está, então um texto que mistura sistemas de escrita também é convertido.
- **Som** — **Play** toca a caixa de código Morse como um tom de 600 Hz na velocidade de reprodução (de 5 a 40 palavras
  por minuto, 20 no início). **WAV** (Download WAV) salva o mesmo som como `morse-code.wav`: PCM de 16 bits, um canal,
  8.000 Hz, com 0,2 segundo de silêncio antes e depois. A própria ferramenta gera as amostras, então o arquivo é o mesmo
  em todos os navegadores.
- **Keys** (teclas) — teclas abaixo das caixas que inserem código Morse. **What the keys hold** (o que as teclas
  contêm): **Dot and dash** (com os espaços e uma tecla de apagar), **Per character** (uma tecla para cada caractere do
  idioma do código Morse, com o sinal dele) ou **Both**. O coreano acrescenta um espaço entre sílabas. Em Per character,
  os idiomas com um sinal de mudança têm uma tecla para ele: **Hangul/Latin**, **To Latin**, **To kana**,
  **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (manipulador telegráfico) — uma tecla grande: ela soa enquanto você a mantém pressionada; um toque
  curto é um ponto, e um longo, um traço. Depois que ela é selecionada, a barra de espaço também funciona. Ela lê na
  velocidade da sua mão (**Follow the hand**, começando em 12 palavras por minuto) ou em **Set speed** (velocidade
  definida), separada da velocidade de reprodução.
- **Audio file** (arquivo de áudio) — escolha uma gravação de código Morse: a ferramenta encontra sozinha o tom (entre
  200 e 3.000 Hz) e a velocidade, a partir da gravação inteira, e diz o que leu (“Read at 600 Hz, 20 words a minute.”).
  Ela lê qualquer som que o navegador consiga abrir; o Chrome abriu WAV, MP3, M4A (AAC), Ogg (Opus) e FLAC. Um arquivo
  salvo pela ferramenta é lido de volta como era, de 5 a 40 palavras por minuto.
- **Microphone** (microfone) — o que o microfone ouve vai para a caixa de código Morse à medida que chega. Ele lê na
  velocidade que encontra (**Follow the sender**) ou em **Set speed** (20 palavras por minuto no início): como ouve à
  medida que o som chega, ele não pode esperar a mensagem inteira para encontrar a velocidade, como um arquivo pode, e
  abaixo de 10 palavras por minuto acompanhar a velocidade faz as primeiras letras serem lidas errado. A escuta para
  quando um som é tocado, e a reprodução para quando a escuta começa.
- **Morse code language** (idioma do código Morse) — abaixo da caixa de texto: a tabela com que o código Morse é lido de
  volta, já que um sinal não diz nada sobre a escrita em que foi enviado — `.-` é A no código internacional, ㅗ em
  coreano, イ em japonês, А em russo, ا em árabe e า em tailandês. Ele começa como o idioma da página quando há uma
  tabela para ele; senão, como o código internacional. Quando você escreve um texto que o idioma escolhido não consegue
  ler de volta, ele muda para o idioma que consegue. A linha abaixo dele cita a fonte da tabela e abre a página
  correspondente no guia.
- **Layout** e **Notation** (disposição e notação) — as duas caixas lado a lado ou uma acima da outra, qualquer uma
  primeiro; pontos e traços escritos `.` `-` ou `·` `−`. As caixas têm a mesma altura e mantêm o final à vista à medida
  que o código Morse entra.
- **Guide** (guia) — a segunda aba: uma página para cada idioma, com o que a tabela dele segue, a tabela desenhada a
  partir da mesma tabela que a ferramenta usa, o que a ferramenta decidiu onde nenhum documento diz e as fontes.

<p align="center"><img src="../.github/keys.png" width="720" alt="A aba Translate com “NHKテレビ” na caixa de texto, o idioma do código Morse 日本語 (japonês) e What the keys hold definido como Per character: teclas para os algarismos, os kana na ordem da tabela gojūon, as marcas de sonorização e de semissonorização e a pontuação, cada uma com seu sinal embaixo, depois To Latin, Word space e a tecla de apagar"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="A aba Guide aberta em japonês: a lista de idiomas à esquerda, cada um com sua fonte embaixo; à direita, o que a tabela segue — a Tabela anexa 1 das Regras de Operação de Estações de Rádio do Japão — e o quadro dos kana, cada um com seu sinal e a letra do código internacional que tem o mesmo sinal"></p>

A interface da ferramenta e o guia dela estão disponíveis em 22 idiomas e seguem o idioma da página em que estão
inseridos; os outros idiomas recebem o inglês. As cores seguem a configuração de modo claro ou escuro do dispositivo, ou
a da própria página, quando a página a repassa.

O código-fonte deste repositório está sob a licença MIT. Os números dos dois livros de códigos chineses em
`src/data/codebook-tables.ts` são dados obtidos do Unicode Han Database (Unicode License v3) e das tabelas de
correspondência do CNS 11643 (Open Government Data License, versão 1.0) — veja [`licenses/data.txt`](../licenses/data.txt).
O ícone no topo é mostrado apenas como referência: ele não está coberto pela licença MIT, mas pela CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), e as compilações deste repositório não o incluem.

## Idiomas do código Morse e suas fontes

Toda tabela que a ferramenta usa foi tirada de um documento — uma norma, uma lei ou um regulamento, ou um manual — lido
no original; nenhum sinal foi escrito de memória. Onde os documentos não dizem como fazer algo (como enviar uma letra
que falta numa tabela, como alternar entre duas tabelas num mesmo texto), a ferramenta decide, e o guia dela diz que
decidiu. O guia na ferramenta tem uma página para cada idioma, com as mesmas fontes e as tabelas completas.

| Idioma do código Morse                       | Tabela                                                                                                    | Mudança para letras latinas e de volta        |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Internacional (latino)                       | Recomendação ITU-R M.1677-1 (2009)                                                                        | —                                             |
| Coreano                                      | 「무선국의 운용 등에 관한 규정」 (República da Coreia), Anexo 1                                           | `-.-.-` nos dois sentidos                     |
| Japonês                                      | 「無線局運用規則」 (Japão), Tabela anexa 1, 和文                                                          | ラタ `...-.` e ホレ `-..---`                  |
| Chinês (simplificado)                        | Números de quatro algarismos do 「标准电码本（修订本）」 (1983)                                           | — (os algarismos são do código internacional) |
| Chinês (tradicional)                         | Números de quatro algarismos do 「電碼新編」 (1976)                                                       | — (os algarismos são do código internacional) |
| Russo                                        | Ministério da Aviação Civil da URSS, guia de telecomunicações aeronáuticas internacionais (1974)          | `-.-.-` nos dois sentidos                     |
| Árabe                                        | Departamento de Guerra dos EUA, TM 11-459 (1943), Apêndice VII                                            | `-.-.-` nos dois sentidos                     |
| Tailandês                                    | Marinha Real Tailandesa, manual de procedimentos de comunicação naval (2012), 203.2                       | EG EG e ท ท                                   |
| Vietnamita                                   | Grafia telegráfica do Decreto nº 44-CP (1961), artigo 30, enviada no código internacional                 | —                                             |
| Espanhol, português, alemão, holandês, sueco | Regulamento Telegráfico da UIT (Genebra, 1958), nº 131                                                    | —                                             |
| Turco                                        | Regulamento Telegráfico da UIT (1958), nº 131, e o módulo do Ministério da Educação Nacional (2012)       | —                                             |
| Polonês                                      | Ministério dos Correios e Telégrafos da Polônia, portaria de 12 de setembro de 1919                       | —                                             |
| Francês                                      | Ministério dos Assuntos Militares da Polônia, instrução sobre transmissão e recepção de Morse (1928), § 6 | —                                             |

### Tempos, velocidade e escrita

- **Tempos** — as durações da Recomendação ITU-R M.1677-1, seção 2: um traço vale três pontos; o espaço entre as partes
  de uma letra é de um ponto, entre letras, de três, e entre palavras, de sete. O som é tocado com essas durações, e o
  arquivo de áudio, o microfone e o manipulador telegráfico são lidos pelas mesmas proporções.
- **Velocidade** — a Recomendação não define nenhuma. “Palavras por minuto” conta quantas vezes por minuto a palavra
  PARIS seria enviada: PARIS dura 50 pontos com o espaço depois dela, então a 20 palavras por minuto um ponto dura 60
  milissegundos.
- **Escrita** — a Recomendação não diz como o Morse é escrito no papel. A ferramenta escreve um ponto como `.` e um traço
  como `-` (ou `·` `−`), um espaço entre letras e `/` entre palavras. Na caixa de código Morse, ela também aceita pontos
  escritos `·` ou `•`, traços escritos `−`, `–` ou `_`, e palavras separadas por `|` ou por três espaços ou mais.

### Internacional (latino)

- **Tabela** — as letras, os algarismos, os sinais de pontuação e os sinais da Recomendação ITU-R M.1677-1, seção 1.1, e
  nada que falte nela. O sinal de multiplicação × é enviado como X (3.2), e “convite para transmitir” é o sinal de K;
  ambos são lidos de volta como a letra.
- **Decidido pela ferramenta** — um caractere que falta na Recomendação (`!` `&` `$` `;` `%` e outros) vira `#`. Uma
  letra latina com diacríticos que faltam nela (à, ç, ñ, ö e outras) é enviada sem eles — ß como ss (§ 25 E2 das regras
  oficiais da ortografia alemã), đ como d, œ como “o” e “e”. Uma letra que é uma letra própria, e não uma letra com um
  diacrítico, como Ł, muda o idioma do código Morse para um que a tenha.
- **Fonte** — [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  União Internacional de Telecomunicações (UIT), outubro de 2009: 1.1 letras, algarismos, sinais de pontuação e sinais;
  2 tempos; 3.2 o sinal de multiplicação.

### Coreano

- **Tabela** — o Anexo 1 do 「무선국의 운용 등에 관한 규정」 (Regulamento sobre a Operação de Estações de Rádio, um aviso
  do Escritório Central de Gestão de Rádio da Coreia), “1. Código Morse para radiotelegrafia — A. Coreano”: 14
  consoantes e 12 vogais. Cada uma é o sinal de uma letra latina do código internacional (`.-` é A lá e ㅗ aqui). Os
  algarismos e os sinais de pontuação são os do código internacional.
- **Decidido pela ferramenta**
  - O quadro não tem sinal para as consoantes duplas ㄲ ㄸ ㅃ ㅆ ㅉ nem para as vogais ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ; a
    Ortografia Coreana, artigo 4, nota 1, lista-as como letras “escritas combinando duas ou mais letras”. Cada uma é
    enviada como as letras de que é feita, na ordem de escrita (ㅙ como ㅗ ㅐ), e o mesmo vale para um grupo consonantal
    final (ㄳ ㄺ …).
  - O regulamento não define o espaço entre sílabas. A edição coreana do “Ethics and Operating Procedures for the Radio
    Amateur” da IARU registra cinco pontos entre caracteres hangul; a ferramenta deixa três pontos entre letras, cinco
    entre sílabas e sete entre palavras, e escreve as sílabas separadas por dois espaços. Morse sem espaços entre sílabas
    é montado em sílabas como faz um teclado coreano, então uma consoante dupla pode sair de outro jeito
    (`-.- . .-- .-- .` é 아빠 ou 압바).
  - Onde o texto passa entre hangul e letras latinas, é enviado o sinal de início `-.-.-` — o sinal de início do código
    internacional e o “sinal para iniciar a comunicação” (통신개시의 신호) do regulamento, que não é caractere de nenhuma
    das duas tabelas — e a leitura muda nele. Esse é um modo próprio da ferramenta, não um sinal que o regulamento
    define para isso.
- **Fontes**
  - [무선국의 운용 등에 관한 규정 (Regulamento sobre a Operação de Estações de Rádio)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Escritório Central de Gestão de Rádio, República da Coreia — Centro de Informação Jurídica da Coreia: Anexo 1, “1.
    Código Morse para radiotelegrafia”, A. Coreano; o “sinal para iniciar a comunicação” entre os seus sinais.
  - [한글 맞춤법 (Ortografia Coreana)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    aviso 2017-12 do Ministério da Cultura, Esportes e Turismo — Instituto Nacional da Língua Coreana: artigo 4, nota 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, edição coreana)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    União Internacional de Radioamadores (IARU): página 25, a nota do tradutor sobre o espaço entre caracteres hangul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: o sinal de início;
    algarismos e sinais de pontuação.

### Japonês

- **Tabela** — a Tabela anexa 1 do 「無線局運用規則」 (Regras de Operação de Estações de Rádio), “1 和文”, e suas notas. Os
  algarismos e a pontuação que faltam na tabela são os do código internacional.
- **Decidido pela ferramenta**
  - Os kana sonoros e semissonoros vão como o kana e ゛ ou ゜, e são juntados na leitura de volta (ガ é カ e ゛). Hiragana
    vai como katakana, kana pequenos como grandes, meia largura como largura inteira: がっこう é lido de volta como
    ガツコウ. Os algarismos kanji 一 a 〇 vão como 1 a 0 e são lidos de volta como 1 a 0. Kanji, 。 e 「 não estão na
    tabela e viram `#`.
  - Um texto que passa de kana para letras latinas envia ラタ `...-.`, e, ao voltar, ホレ `-..---` — abreviaturas
    exclusivamente para uso interno na Tabela anexa 2 das mesmas Regras. Usá-las dentro de um texto para trocar de tabela
    é um modo próprio da ferramenta, e ela não acrescenta ラタ no fim de uma mensagem. O 「和欧文切替符号」 ツツ das Regras
    tal como foram promulgadas pela primeira vez (1950) não está mais nelas e não é usado.
  - As teclas de kana estão dispostas na ordem da tabela gojūon, embora as Regras os listem na ordem iroha.
- **Fontes**
  - [無線局運用規則 (Regras de Operação de Estações de Rádio)](https://laws.e-gov.go.jp/law/325M50080000017), Regra nº 17
    de 1950 da Comissão Reguladora de Rádio — busca de leis do e-Gov: artigo 12; Tabela anexa 1, “1 和文” e suas notas;
    Tabela anexa 2, “2 (2) abreviaturas exclusivamente para uso interno”, ホレ e ラタ; artigo 29, parágrafo 3.
  - [官報 号外第126号 (Diário Oficial, edição extra nº 126, 30 de novembro de 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Departamento de Impressão, Ministério das Finanças — Coleções Digitais da Biblioteca Nacional da Dieta: as Regras tal
    como promulgadas, com 「和欧文切替符号」 ツツ na Tabela anexa 2 (p. 42); a tabela 和文 (pp. 32–33) é a mesma de hoje.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Consórcio Unicode: 30AC KATAKANA LETTER GA, decomposto como 30AB (カ) e 3099 (a marca de sonorização).

### Chinês (simplificado e tradicional)

- **Tabela** — um caractere han é enviado como os quatro algarismos do seu número num livro de códigos telegráficos,
  como uma palavra à parte: telegramas com origem ou destino na China podiam ser escritos em grupos de quatro algarismos
  (Regulamento Telegráfico da UIT, 1958, nº 142). Há dois livros e, portanto, dois idiomas: o **chinês (simplificado)**
  lê o 「标准电码本（修订本）」 (人民邮电出版社, 1983; 7.078 caracteres), e o **chinês (tradicional)**, o 「電碼新編」
  (1976; 9.026 caracteres). Uma página em `zh-hans` começa com o primeiro, e uma página em `zh-hant`, com o segundo.
- **De onde vêm os números** — das propriedades kMainlandTelegraph e kTaiwanTelegraph do Unicode Han Database:
  propriedades provisórias, derivadas de uma tabela de conversão de 1984 e corrigidas em comparação com os dois livros
  em 2018. 61 células do 電碼新編 são lidas na forma que as tabelas de correspondência do CNS 11643 têm ali hoje (爲 como
  為); a forma impressa vai pelo mesmo número. A tabela é gerada por `scripts/make-codebooks.mjs`, e não escrita à mão.
- **Decidido pela ferramenta**
  - Letras latinas, algarismos e pontuação são os do código internacional. 。 vai como o ponto final, 、 como a vírgula,
    「」『』 como aspas. Os sinais de três letras dos livros, os números deles para caracteres que não são han e os
    algarismos abreviados da UIT não são usados.
  - Um caractere que não está no livro vira `#`; formas simplificadas e tradicionais não são trocadas umas pelas outras —
    escrever um texto que o outro livro lê melhor muda o idioma para ele.
  - Na leitura de volta, uma palavra só de quatro algarismos é o caractere do livro para aquele número, e os caracteres
    han são escritos juntos. Um número de quatro algarismos no texto também é lido de volta como caractere.
  - Os caracteres han também são letras do japonês e do coreano: quando o idioma do código Morse é japonês ou coreano, ou
    o texto tem kana ou hangul, os caracteres han não são numerados (`#`). Em outro idioma, escrever caracteres han muda o
    idioma para chinês.
  - Os dois livros são um arquivo separado de cerca de 60 kB, carregado na primeira vez que um idioma chinês é escolhido,
    que caracteres han são escritos ou que uma página chinesa do guia é aberta; até lá, um caractere han aparece como
    `#`.
- **Fontes**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    UIT, 1959 — Biblioteca e Arquivos da UIT: artigo 19, nº 142, grupos de quatro algarismos em telegramas com origem
    ou destino na China; artigo 16, nºs 124–126, os algarismos e os sinais de algarismos abreviados.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Consórcio Unicode, 2026: kMainlandTelegraph e kTaiwanTelegraph, o número de cada caractere.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Consórcio
    Unicode, 2026: a descrição das duas propriedades — provisórias, derivadas de uma tabela de conversão de 1984
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    documento L2/18-096 do Comitê Técnico do Unicode, 2018, e
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018:
    os valores corrigidos em comparação com os livros, com imagens das páginas deles.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社,
    1983 — o registro de catálogo da Biblioteca Nacional da Dieta, Japão.
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (Ministério
    de Assuntos Digitais), 2026 — dados abertos sob a Open Government Data License, versão 1.0: as formas escritas hoje
    nas células 0000–7902.

### Russo

- **Tabela** — as 31 letras russas do 「Методические указания по вопросам международной авиационной электросвязи」
  (1974) do Ministério da Aviação Civil da URSS, Apêndice 4. Não foi encontrada nenhuma tabela de Morse cirílico nas leis
  em vigor na Rússia: as regras do radioesporte do Ministério do Esporte (2022) definem o código Morse como ITU-R
  M.1677-1 e não dão nenhuma tabela para o cirílico. Os algarismos e a pontuação são os do código internacional; a
  pontuação que o guia marca como “usada só na URSS” (o ponto final `......`, a vírgula `.-.-.-` e outros) não é usada,
  já que as regras de hoje definem o Morse como o código internacional.
- **Decidido pela ferramenta**
  - Ъ não está no guia: é `.--.-.`, como o dão tanto o manual naval soviético de S. N. Arkhipov (1949) quanto o
    TM 11-459 (1943) do Departamento de Guerra dos EUA — o @ do código internacional, que o russo, por isso, envia
    depois de mudar para o latino.
  - Ё vai como Е.
  - Onde o texto passa entre letras cirílicas e latinas, é enviado o sinal de início `-.-.-`, como no coreano — os
    documentos não dão nenhum sinal de mudança.
  - As teclas seguem o teclado ЙЦУКЕН.
  - A página do guia traz a história da tabela a partir do decreto de 1856 (Coleção Completa das Leis, nº 30631) e da
    tabela dele.
- **Fontes**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    Ministério da Aviação Civil da URSS, 1974 — digitalização no Internet Archive: Apêndice 4, “Сигналы международного
    кода Морзе” (p. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    e [отд. 2](https://elib.shpl.ru/ru/nodes/350), Império Russo, 1856 — biblioteca eletrônica da Biblioteca Histórica
    Pública Estatal da Rússia: nº 30631 de 21 de junho de 1856 (p. 366) e a tabela dele (p. 204).
  - [Правила вида спорта «радиоспорт» (Regras do radioesporte)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    portaria nº 230 do Ministério do Esporte da Rússia, de 28 de março de 2022: 1.24, definição do código Morse;
    18.1.2.4, tempos; 18.2.4.29, radiogramas em cirílico.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departamento de Guerra dos EUA, 1943 — govinfo.gov: Apêndice VII, 2 “Russian Morse characters” (p. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3ª ed.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Editora Militar do Ministério das Forças Armadas da URSS, 1949 — digitalização no Internet
    Archive: Apêndice II, “Азбука Морзе” (p. 89), Ъ.

### Árabe

- **Tabela** — não foi encontrada nenhuma tabela publicada por um país árabe ou pela UIT, então a ferramenta lê a tabela
  do TM 11-459 (1943) do Departamento de Guerra dos EUA, Apêndice VII 3: 28 letras e ء. O mesmo desenho foi impresso no
  mesmo ano na QST, a revista da American Radio Relay League, num artigo que diz que a tabela veio do telegrafista de uma
  estação telegráfica do Alto Egito em 1936 — duas impressões de uma mesma tabela, e não duas tabelas que se confirmam.
  Oito das suas letras coincidem com um artigo de 1936 sobre o sistema usado no Egito e no Sudão. As duas impressões
  desenharam a célula `...-` sem o ponto do ض; a QST corrigiu isso em março de 1943, e a ferramenta escreve ض.
- **Decidido pela ferramenta**
  - Uma letra que não está na tabela vai como a letra sobre a qual é escrita: ة como ه, أ إ آ ٱ como ا, ؤ como و, ئ ى
    como ي (o ى da tabela é escrito ي). As vogais curtas e o tatweel ـ não são enviados, como diz a QST.
  - Os algarismos arábico-índicos e arábico-índicos orientais vão como 0–9, e ، ؟ como a vírgula e o ponto de
    interrogação do código internacional; ؛ é `#`.
  - Onde o texto passa entre letras árabes e latinas, é enviado `-.-.-`, como no coreano.
  - As teclas seguem o teclado árabe. A caixa de texto assume a direção da primeira letra escrita.
- **Fontes**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    Departamento de Guerra dos EUA, 1943 — govinfo.gov: Apêndice VII, 3 “Arabic Morse characters” (p. 72).
  - [QST, janeiro de 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — digitalização
    no Internet Archive: W. H. Worrell, “The Arabic Telegraphic Alphabet” (p. 34), e a nota sobre o autor (p. 16).
  - [QST, março de 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL: “Feed Back” (p. 90), o ponto que
    faltava sobre a letra de ḍ.
  - [Bantu Studies, vol. 10, nº 1 (março de 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N.
    Tucker, “African Alphabets and the Telegraph Problem” — um artigo numa revista acadêmica: pp. 67–68, oito letras do
    sistema para enviar árabe no Egito e no Sudão.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: só letras latinas,
    algarismos e pontuação, inclusive na sua edição em árabe.

### Tailandês

- **Tabela** — não foi encontrada nenhuma tabela publicada por uma lei tailandesa ou pela NBTC, então a ferramenta lê a
  tabela do 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) da Marinha Real Tailandesa, 203.2. Onde o
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) da Força Aérea Real Tailandesa e a Enciclopédia Tailandesa para Jovens (vol. 7)
  concordam entre si contra ela, a ferramenta segue os dois: ็ é `---..` (a marinha dá `.-.-`, o sinal de แ), ๆ é
  `---.-` e ฯลฯ é `-.---` (a marinha tem estes dois ao contrário).
- **Decidido pela ferramenta**
  - As letras de uma célula compartilham o sinal dela e são lidas de volta como a primeira letra da célula (ฆ como ค, ไ
    como ใ). ั้ e ฯลฯ são um sinal cada. ฃ ฅ ๅ, que não estão na tabela, vão como ข ค า, que soam igual, e ฤา como ฤ e
    า. Os algarismos tailandeses vão como 0–9. Os caracteres são enviados na ordem em que são escritos.
  - ๊ tem o sinal do algarismo 7, e ็, o do 8: ๊ só é lido como ele mesmo logo depois de uma consoante ou de uma vogal
    escrita acima ou abaixo, e ็, só logo depois de uma consoante; um 7 ou um 8 nesses lugares é enviado depois de mudar
    para o latino.
  - Um espaço entre palavras em tailandês vai como o sinal de espaço da tabela, `.--.--` (2.8.2); `.-..--`, que a força
    aérea dá, também é lido como espaço.
  - Onde o texto passa para letras latinas, é enviado EG EG, e ท ท onde ele volta (o 2.7 do manual, para os textos das
    mensagens da própria marinha), separados pelo intervalo entre letras: `. --. . --.`, `-..-- -..--`. EG EG só é lido
    como o sinal enquanto o tailandês está sendo lido, e ท ท só enquanto o código internacional está sendo lido. Usá-los
    em qualquer texto é uma escolha própria da ferramenta.
  - As teclas de consoantes vão na ordem de ก a ฮ.
- **Fontes**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Marinha Real Tailandesa,
    Departamento de Comunicações e Tecnologia da Informação Naval, 2012: 203 “สัญญาณมอร์สสากล และสัญญาณมอร์สไทย”
    (pp. 39–42) — a tabela, os algarismos, as mensagens mistas, os tempos, o sinal de espaço.
  - [ยุคแรก (A primeira era)](https://www.ncit.navy.mi.th/The-first-era), Marinha Real Tailandesa, Departamento de
    Comunicações e Tecnologia da Informação Naval: o Morse tailandês em uso oficial desde 1º de novembro de 1912
    (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Força Aérea Real Tailandesa, Diretoria de Comunicações e Eletrônica, 2024: “ประมวลสัญญาณมอร์สไทย” (pp. 27–29) — os
    sinais de ็, ั้, ๆ, ฯลฯ e o sinal de espaço.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Fundação da Enciclopédia
    Tailandesa para Jovens — uma enciclopédia feita por ordem real, não um regulamento nem um manual: “โทรคมนาคม
    (ภาคแรก)”, p. 269, a tabela do Morse telegráfico tailandês usado pela primeira vez em 1º de novembro de 1912 e a
    nota dela.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: algarismos e
    pontuação.

### Vietnamita

- **Tabela** — não há uma tabela Morse de letras vietnamitas. As letras com diacríticos e os tons são soletrados com as
  letras A–Z — a grafia telegráfica do artigo 30 do regulamento promulgado pelo Decreto nº 44-CP (1961) do Conselho de
  Governo — e enviados no código internacional: Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W, ƯƠ WO; os tons sắc S,
  huyền F, hỏi R, ngã X, nặng J. O decreto só foi lido tal como transcrito por uma base de dados jurídica privada, e o
  guia diz isso.
- **Decidido pela ferramenta** (o artigo não diz)
  - A letra do tom vai no fim da palavra — uma sequência de letras latinas (Hoàng como HOANGF); cada parte de uma palavra
    com hífen, separadamente; dois sinais de tom numa palavra, um depois do outro (Hànội como HANOOIFJ). Việt Nam vai
    como VIEETJ NAM, Đức como DWCS, người como NGWOIF.
  - Um texto sem nenhum diacrítico vietnamita vai como foi escrito (d como D). Um texto com pelo menos um vai com todo d
    como Z — inclusive numa palavra de outro idioma misturada a ele.
  - Só quando o idioma do código Morse é vietnamita; então, um diacrítico sobre uma vogal é lido como vietnamita (É é
    lido como E e S). Em outro idioma, as letras vietnamitas vão como as letras simples, e um texto vietnamita não muda
    o idioma.
  - Na leitura de volta, a grafia fica como está (VIEETJ): nenhum documento dá uma regra para recolocar os diacríticos.
    As teclas são as do código internacional.
- **Fontes**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Conselho de Governo (Hội đồng Chính phủ), substituído em 1973 — tal como transcrito pela base de dados jurídica
    privada caselaw.vn: artigo 30 do regulamento, as letras usadas no lugar dos diacríticos.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Conselho de Governo — tal como transcrito pela caselaw.vn: artigo 2, que substitui o regulamento de 1961; artigo 32
    do regulamento telegráfico, “phải đánh dấu hoặc dùng chữ cái thay dấu”.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: letras, algarismos,
    pontuação e tempos.

### Idiomas de letras latinas

Espanhol, português, alemão, holandês, sueco, polonês, francês e turco leem o código internacional e as letras próprias
para as quais um documento dá sinais. As páginas deles compartilham o seguinte:

- **As letras opcionais** — o nº 131 do Regulamento Telegráfico da UIT (Genebra, 1958) permite que estas sejam usadas
  “nas relações entre os países que as aceitam”: ä ou æ `.-.-`, á ou å `.--.-`, ch `----`, ñ `--.--`, ö ou ø `---.`, ü
  `..--`. No regulamento de Bruxelas de 1928, elas estavam na tabela de letras; a Recomendação F.1 do CCITT (1980) é o
  documento mais recente da UIT encontrado que as traz; a ITU-R M.1677-1 não tem nenhuma delas, só o É. Os sinais delas
  não são de nenhuma letra do código internacional, então elas são lidas de volta no idioma escolhido: `---.` é Ö em
  alemão e Ó em polonês.
- **CH** — c e h enviados como um único sinal. ch na caixa de texto vai como c e h (assim o “ch” do inglês continua
  sendo duas letras), e `----` é lido de volta como CH.
- **Letras que faltam numa tabela** vão sem diacríticos e contam como lidas de volta — Ó escrito em espanhol vai como O,
  embora o polonês tenha um sinal para ele, e não muda o idioma para polonês. Só uma letra que é uma letra própria, e
  não uma letra com diacrítico (Ł, Æ, Ø), muda o idioma. Essa é uma escolha própria da ferramenta; os fundamentos mais
  próximos são as regras telegráficas da Polônia de 1931 (§ 88), o regulamento dos serviços postais e de
  telecomunicações do Brasil de 1951 (artigo 161) e o regulamento da UIT de 1958 (nº 89).
- **Teclas** — as letras próprias de um idioma ficam onde o teclado dele as tem (o Ü Ö Ä do QWERTZ alemão, AZERTY para
  o francês, o Ñ espanhol, o Å Ö Ä sueco, o Ü Ş Ö do teclado Q turco); as letras que faltam no teclado vêm depois da
  última fileira de letras, e o polonês tem as suas nove letras numa só fileira.
- **Fontes comuns**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    UIT, 1959 — Biblioteca e Arquivos da UIT: artigo 16, nº 131 (p. 21); nº 89 (p. 15), o e acentuado nos telégrafos
    impressores.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Bureau da União Telegráfica Internacional (Berna), 1928: seção A, “Signaux du code Morse” (p. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980: B19, “Transmission of accented letters (other than e)” (p. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009: as letras a–z e o e
    acentuado; algarismos, pontuação e tempos.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931, nº 36, item 275 — a base de dados de atos normativos do Sejm: § 88, letras latinas com
    diacríticos, sem eles onde enviá-los é difícil.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    regulamento dos serviços postais e de telecomunicações do Brasil, revogado em 1979 — Presidência da República:
    artigo 161, as letras de um telegrama são de A a Z; os acentos que o aparelho não consegue reproduzir são omitidos
    (§ 1).

#### Espanhol

Á Ñ Ü CH, do nº 131. Í Ó Ú vão como I O U. ¿ e ¡ não são enviados: nenhuma tabela os tem, e o ? ou o ! no fim da frase
diz o mesmo (o próprio !, que falta no código internacional, é `#`).

#### Português

Á, do nº 131. Ç Ã Õ não são acrescentados: o decreto nº 4.053 de 1901 do Brasil dava sinais para ç e ão no serviço
interno, mas o regulamento brasileiro de 1951 mandou omitir os acentos, e o de Portugal de 1922 só permitia os sinais do
serviço internacional.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  Ministério das Comunicações de Portugal, Diário do Governo, 30 de novembro de 1960: nº 131 (p. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), decreto do
  presidente da República — o portal de legislação do Senado Federal (a tabela lida na digitalização da coleção de leis
  de 1901, parte II, p. 677): artigo 138, “No serviço interior tem mais”, ç e ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), Ministério do Comércio e
  Comunicações de Portugal, Diário do Govêrno: artigo 195 (p. 280), só os sinais autorizados para o serviço
  internacional.

#### Alemão

Ä Ö Ü CH, do nº 131; Æ Ø vão com os sinais de Ä Ö e são lidos de volta como Ä Ö. ß vai como ss — § 25 E2 das regras
oficiais da ortografia alemã, para quando o ß não está disponível.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Conselho para a Ortografia Alemã — a cópia do Ministério da Educação da Baixa Saxônia: § 25 E2 e E3.

#### Holandês

Ä Ö Ü, do nº 131; Æ Ø vão com os sinais de Ä Ö e são lidos de volta como Ä Ö. Ë Ï vão como E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Reino dos Países Baixos, 1959: nº 131 (p. 211), o original em francês e a tradução para o holandês.

#### Sueco

Å Ä Ö, do nº 131; Æ Ø vão com os sinais de Ä Ö e são lidos de volta como Ä Ö.

#### Turco

Ö Ü do nº 131, e Ş `----` dos módulos do Ministério da Educação Nacional para escolas profissionalizantes (2012, 2015)
— o sinal de CH no nº 131, que o turco não usa. Ø vai com o sinal de Ö. Ç e Ğ, cujos sinais não foram encontrados, vão
sem diacríticos; ı e İ vão como I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), diário oficial da Türkiye:
  nº 131 (p. 11), em turco ao lado do texto em francês.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  Ministério da Educação Nacional, Ancara, 2012: p. 5, “ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir”; p. 6,
  figura 1.2 “Mors alfabesi”.
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  Ministério da Educação Nacional, Ancara, 2015: figura 2.2 “Mors alfabesi”, a mesma tabela.

#### Polonês

As nove letras da portaria de 1919 do Ministério dos Correios e Telégrafos (Ą Ć Ę Ł Ń Ó Ś Ź Ż), com CH e Ü como nos 37
sinais do manual da Diretoria de Correios e Telégrafos (por volta de 1929); Ä É Ö compartilham as células de Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  Ministério dos Correios e Telégrafos da Polônia, 12 de setembro de 1919 — Dziennik Urzędowy Ministerstwa Poczt i
  Telegrafów 1919, nº 14, Polona: item 4 (p. 7), os sinais das nove letras, para o tráfego interno.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Diretoria de Correios e Telégrafos de Varsóvia, por volta de 1929 — Polona: p. 7, a portaria de 1919;
  p. 9, o alfabeto polonês-latino de 37 sinais.

#### Francês

Não foi encontrado nenhum documento publicado na França que dê sinais para à e ç, então a ferramenta lê o “Alfabet
francuski” da instrução sobre transmissão e recepção de Morse (1928) do Ministério dos Assuntos Militares da Polônia,
§ 6: À Ç É — os mesmos de dois manuais de um editor militar francês — e Ü CH do nº 131. Â, que a instrução põe na célula
de À, vai com o sinal dele, e È Ê, com o de É; na leitura de volta, uma célula é a sua primeira letra (TRÈS é lido de
volta como TRÉS). Ë Î Ï Ô Ù Û Ÿ vão sem diacríticos, e Œ como OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  Ministério dos Assuntos Militares da Polônia, Varsóvia, 1928 — Polona: § 6 “Znaki Morse'a wg. kolejności
  alfabetycznej” (pp. 6–7), a coluna “Alfabet francuski”.
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — digitalização no Internet Archive: “Suppléments. I. Signaux
  Morse” (p. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert e Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — digitalização no Internet Archive: “4° Lettres
  avec accent ou signe” (p. 5), ä, à, ç, é, ö, ü.

### Lidos no código internacional

- **Italiano e indonésio** — não foi encontrado nenhum documento que dê sinais para as suas letras com diacríticos; eles
  leem o código internacional, e as suas letras vão sem diacríticos.
- **Hindi** — o serviço telegráfico da Índia passou a trabalhar com Morse em hindi a partir de 1949, mas não foi
  encontrada nenhuma tabela publicada por ele; a única tabela encontrada está num artigo de um linguista (A. R. Kelkar,
  1969), sem nenhuma regra para a leitura de volta. O hindi lê o código internacional.

## Experimente

O Morse Code Translator roda em [hobbyworker.me](https://hobbyworker.me/pt-br/services/morse-code-translator/).

## Requisitos

- Um navegador atual: Chrome ou Edge 123 ou posterior, Safari 17.5 ou posterior, Firefox 125 ou posterior — as
  primeiras versões com tudo o que a ferramenta usa (CSS `light-dark()`, `Intl.Segmenter`), segundo os dados de
  compatibilidade do MDN. Ela foi testada no Chrome no macOS.
- O som é gerado com a Web Audio API e só começa a partir de um clique ou toque, como os navegadores exigem.
- O microfone precisa de uma página segura (HTTPS, ou `localhost`) e da permissão do visitante; dentro de um `<iframe>`,
  o frame tem de permiti-lo (`allow="microphone"`). Ele lê o som com um `AudioWorklet` carregado de um endereço `blob:`.
- Nenhum endereço é acessado: a ferramenta não faz requisições além de carregar os próprios arquivos — o módulo e os
  chunks dele, da pasta em que o módulo está. Uma Content Security Policy precisa permitir esses arquivos e o worklet do
  microfone (`script-src 'self' blob:`) e os estilos que o elemento coloca na própria shadow root
  (`style-src 'unsafe-inline'`).

## Compilação

```sh
npm install
npm run dev     # a página de demonstração na porta 5198, com seletores de idioma, tema e largura
npm test        # testes unitários (Vitest)
npm run check   # formatação, tipos e a verificação de que todo import aponta para dentro
npm run build   # dist/morse-code-translator.js, os chunks dele e THIRD_PARTY_LICENSES.txt
```

A compilação e os testes foram verificados no Node.js 24.

`dist/morse-code-translator.js` é um módulo ES que inclui o Svelte e registra `<morse-code-translator>` ao ser
carregado. Ao lado dele ficam os arquivos que ele carrega quando necessário: os textos e o guia de cada idioma
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) e os dois livros de códigos chineses
(`morse-code-translator-codebook-tables-….js`). Mantenha todos na mesma pasta e distribua o `THIRD_PARTY_LICENSES.txt`
junto com eles.

Os livros de códigos em `src/data/codebook-tables.ts` são gerados, não escritos:
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` os gera de novo a partir de `Unihan_OtherMappings.txt` (em
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) e das tabelas de correspondência do CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Como usar

1. **Translate**, a primeira aba: digite na caixa **Text** e o código Morse aparece na caixa **Morse code**, ou coloque
   código Morse na caixa dele e o texto aparece.
2. Abaixo da caixa de texto, **Morse code language** diz com qual tabela o código Morse é lido de volta. Escolha outro
   idioma para ler de novo a caixa de código Morse nele; a linha abaixo dele cita a fonte da tabela, e clicar nela abre a
   página desse idioma no guia.
3. Abaixo da caixa de código Morse, escolha a **Notation** e a **Playback speed**, clique em **Play** para ouvir e em
   **WAV** para salvar.
4. Abaixo das caixas, escolha uma forma de inserir código Morse: **Keys**, **Telegraph key**, **Audio file** ou
   **Microphone**. Cada uma coloca o que lê no fim da caixa de código Morse. As opções de cada uma ficam acima dela:
   **What the keys hold**, **Telegraph key speed** e a **Listening speed** do microfone.
5. **Layout**, no topo, coloca as caixas lado a lado ou uma acima da outra.
6. **Guide**, a segunda aba, lista os idiomas e mostra a página do escolhido — o idioma que está sendo lido quando a aba
   é aberta. Sair da aba Translate interrompe o som e o microfone.

## Como usar em uma página

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

O elemento não tem atributos próprios.

- O idioma é o do `lang` do elemento ou do ancestral mais próximo — normalmente `<html lang>` — e muda junto com ele. Só
  quando nenhum elemento declara um idioma é que o do navegador é usado. Os idiomas são `en` `ko` `ja` `zh-hans`
  `zh-hant` `id` `es` (Espanha) `es-419` (América Latina) `fr` `pt` (Portugal) `pt-br` (Brasil) `vi` `de` `it` `pl` `ru`
  `th` `ar` `nl` `sv` `tr` `hi`; tags como `zh-TW` ou `pt-BR` são mapeadas para o idioma correspondente. A interface e o
  guia estão disponíveis em cada um deles, e o idioma da página também escolhe o idioma do código Morse no início. Em
  árabe, a ferramenta é disposta da direita para a esquerda, e o código Morse continua da esquerda para a direita.
- O modo claro ou escuro vem do `color-scheme` do CSS; por padrão, é o do dispositivo. Para seguir o modo escuro da
  página, dê ao elemento um `color-scheme`: `morse-code-translator { color-scheme: inherit; }` herda o da página, ou use
  `morse-code-translator { color-scheme: dark; }` enquanto a página estiver escura.
- O elemento ocupa toda a largura que o contêiner lhe dá e se reorganiza quando ela é estreita.
- Nada é guardado: nenhum `localStorage`, nenhum cookie, nada no endereço da página. O que é digitado, os arquivos de
  áudio escolhidos e o que o microfone ouve ficam na página até ela ser fechada, e as opções voltam aos valores
  iniciais.
- O que o visitante faz sai como um evento `morse-code-translator` que se propaga para cima (bubbling) e é composed. O
  `detail` dele traz tipos, idiomas, velocidades e resultados, nunca o texto ou o código Morse escritos, um som, o nome
  ou o conteúdo de um arquivo, nem o que o microfone ouve. A digitação, a entrada pelas teclas e os controles
  deslizantes de velocidade são enviados quando ficam parados por 1,5 segundo:

  | `detail.type` | Enviado quando                                                                                                                               | Outros campos                                                                                                                                                                                          |
  | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
  | `translate`   | A caixa de texto ou a caixa de código Morse foi preenchida à mão. Uma caixa vazia, e o mesmo texto de novo no mesmo idioma, não são enviados | `direction` (`encode`, `decode`), `language`, `result` (`ok`, ou `unknown` quando algo não tinha correspondente)                                                                                       |
  | `language`    | O idioma do código Morse mudou                                                                                                               | `language`, `how` (`manual`, ou `automatic` quando acompanhou o texto)                                                                                                                                 |
  | `play`        | Play foi clicado com algo para tocar                                                                                                         | `wpm`, `result` (`playing`, ou `silent` quando o navegador não tem som)                                                                                                                                |
  | `download`    | O arquivo WAV foi baixado                                                                                                                    | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                  |
  | `input`       | Código Morse foi inserido pelas teclas ou pelo manipulador telegráfico                                                                       | `way` (`keys`, `telegraph_key`), `language` e, para o manipulador, `wpm` conforme foi lido                                                                                                             |
  | `recording`   | Um arquivo de áudio foi lido                                                                                                                 | `result` (`read`, `no_tone`, `unreadable`), `wpm` quando lido, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                          |
  | `microphone`  | O microfone foi iniciado ou parado                                                                                                           | `action` (`start`, `stop`); ao iniciar, `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`); ao parar, `wpm` (`null` quando nada foi ouvido)                                           |
  | `setting`     | Uma opção foi escolhida, ou uma velocidade ajustada                                                                                          | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) com `value`, o id da escolha em snake case, como `text_over_morse`; ou `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) com `wpm` |
  | `tab`         | Uma aba foi escolhida                                                                                                                        | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                     |
  | `explain`     | A página de um idioma no guia foi escolhida                                                                                                  | `language`, `from` (`list`, ou `basis` para a linha abaixo do idioma do código Morse)                                                                                                                  |

  `language` é `international` ou o código do idioma: `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt` `de`
  `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` e os tipos `Locale`, `LanguageTag` e `TranslatorEvent` são exportados.

Quem fizer a própria compilação pode acrescentar duas partes à ferramenta. `buttonRowItem()` retorna um componente
Svelte desenhado no fim da linha das formas de inserir código Morse, e `footer()` retorna um desenhado na parte de
baixo; cada um recebe o idioma que está sendo exibido (`{ language }`, o tipo `PartProps`) e fica dentro da shadow root
da ferramenta, com as cores dela (as propriedades personalizadas `--mct-*`):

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

`src/app/index.ts` não registra nada, então a subclasse pode ficar com o nome `morse-code-translator`. O código-fonte
foi escrito com os aliases de caminho definidos em `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) e
carrega os seus chunks com `import()` a partir da pasta do módulo; quem for compilá-lo precisa dos mesmos aliases.

## Estrutura

```
src/
├── domain/         as tabelas e regras de cada idioma, a conversão de texto em código Morse e de volta, os tempos, a detecção de tons e velocidade no som, a geração do arquivo WAV (sem entrada nem saída)
├── data/           o som, o microfone, os arquivos de áudio e os downloads, os temporizadores, o idioma da página, os livros de códigos
├── presentation/   o que a interface desenha: as caixas, as escolhas, as teclas, o manipulador telegráfico, o arquivo de áudio, o microfone, a reprodução, o guia
├── ui/             a interface (Svelte), seus textos (words/) e as páginas do guia (explain/)
└── app/            o elemento <morse-code-translator> — index.ts é a API pública e não registra nada, main.ts é o ponto de entrada do bundle
tests/              Vitest — as tabelas e regras de cada idioma, os tempos, os tons e a velocidade lidos do som (arquivos salvos pela ferramenta lidos de volta), o arquivo WAV, as caixas, as teclas e as entradas, o guia
scripts/            make-codebooks.mjs, que gera os livros de códigos, e a verificação de que todo import aponta para dentro: ui → presentation → domain ← data
licenses/           os avisos dos dados dos livros de códigos (Unicode, CNS 11643) e CC BY-SA 4.0
docs/               estes READMEs
index.html          a página de demonstração
```

Só `ui` e `app` importam o Svelte; `npm run check` garante isso. Os textos de cada idioma têm as mesmas chaves que o
inglês; o verificador de tipos garante isso.

## Limitações

- Algumas mensagens soam exatamente iguais em velocidades diferentes, então nenhuma leitura de som consegue
  distingui-las: TTT a 40 palavras por minuto é S a 13⅓, e TTTTT a 15 é o algarismo 5 a 5. Um arquivo de sinais todos
  de uma mesma duração é lido na velocidade mais próxima de 20 palavras por minuto — corrija a caixa se o palpite estiver
  errado.
- O microfone ouve um tom por vez, e ruído, outros tons e uma mão instável fazem-no ler errado. Ele foi testado com um
  microfone real e, no Chrome e no Safari, com gravações usadas como entrada do microfone; ainda não com um rádio.
- Na leitura de volta, o código Morse sai em maiúsculas, num só idioma. Duas escritas sem sinal de mudança entre elas
  (hangul e kana, por exemplo) são lidas de volta numa só, e a ferramenta avisa isso.
- O vietnamita é lido de volta na sua grafia telegráfica (VIEETJ), não com os diacríticos. Uma célula de letras é lida
  de volta como a sua primeira letra (o ไ tailandês como ใ, o È francês como É).
- Caracteres que nenhuma tabela tem viram `#`, entre eles sinais de pontuação fora da norma que alguns operadores enviam
  (`!`, `&`).
- A altura e o volume do tom são fixos (600 Hz).

## Licença

MIT — veja [LICENSE](../LICENSE). Os números dos dois livros de códigos chineses em `src/data/codebook-tables.ts`: a
Unicode License v3 e a Open Government Data License, versão 1.0 — veja [licenses/data.txt](../licenses/data.txt). As
licenças do Svelte e dos dados dos livros de códigos estão em `THIRD_PARTY_LICENSES.txt`, gerado pela compilação. O
ícone no topo: CC BY-SA 4.0 — veja [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
