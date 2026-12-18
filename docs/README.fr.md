<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Icône de l’app"></p>

<h1 align="center">Morse Code Translator pour le web</h1>

<p align="center">
  <img alt="Web Component" src="https://img.shields.io/badge/Web%20Component-custom%20element-29ABE2?logo=webcomponentsdotorg&logoColor=white">
  <img alt="Runs in the browser: no server, no requests" src="https://img.shields.io/badge/runs%20in%20the%20browser-no%20server%20·%20no%20requests-2EA44F">
  <img alt="ITU-R M.1677-1" src="https://img.shields.io/badge/ITU--R-M.1677--1-1E73BE">
  <img alt="TypeScript 6" src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white">
  <img alt="Svelte 5" src="https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://hobbyworker.me/fr/services/morse-code-translator/">Site web</a> · <a href="https://hobbyworker.me/fr/projects/morse-code-translator/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español (España)</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <b>Français</b> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Un composant web qui transforme du texte en code Morse et le code Morse en texte, le fait entendre, enregistre le son
dans un fichier WAV, et lit le code Morse venu de touches, d’un manipulateur télégraphique que l’on maintient enfoncé,
d’un fichier audio ou du microphone. Outre le code international, il écrit et lit le code Morse de 16 autres langues —
coréen, japonais, chinois (deux livres de codes), russe, arabe, thaï, vietnamien et huit langues à alphabet latin —,
chacune d’après la table d’une norme, d’un règlement ou d’un manuel, citée dans l’outil et
[plus bas](#langues-du-code-morse-et-leurs-sources). Tout se passe dans le navigateur : ce qui est saisi, les fichiers
audio choisis et ce qu’entend le microphone ne sont jamais envoyés nulle part.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../.github/screenshot-dark.png">
    <img src="../.github/screenshot.png" width="720" alt="Morse Code Translator sur l’onglet Translate : « KOREA 한국 » dans la zone de texte et son code Morse dans la zone de code Morse, avec le signal de début -.-.- avant les lettres latines et de nouveau avant le hangeul. Sous la zone de texte, la langue du code Morse, 한국어 (coréen), et sa source, le règlement de la Corée sur l’exploitation des stations radioélectriques, annexe 1 ; sous la zone de code Morse, Notation, Play, WAV et la vitesse de lecture. En dessous, les façons de saisir du code Morse — Keys, Telegraph key, Audio file, Microphone — avec les touches : point, trait, espace entre lettres, espace entre syllabes, espace entre mots et retour arrière">
  </picture>
</p>

| Saisi         | Langue du code Morse   | Code Morse                                                    | Relu           |
| ------------- | ---------------------- | ------------------------------------------------------------- | -------------- |
| SOS           | International (latin)  | `... --- ...`                                                 | SOS            |
| Hello, world! | International (latin)  | `.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. #`        | HELLO, WORLD#  |
| 안녕하세요    | Coréen                 | `-.- . ..-.  ..-. ... -.-  .--- .  --. -.--  -.- -.`          | 안녕하세요     |
| KOREA 한국    | Coréen                 | `-.-.- -.- --- .-. . .- / -.-.-  .--- . ..-.  .-.. .... .-..` | KOREA 한국     |
| こんにちは    | Japonais               | `---- .-.-. -.-. ..-. -...`                                   | コンニチハ     |
| NHKテレビ     | Japonais               | `...-. -. .... -.- -..--- .-.-- --- --..- ..`                 | NHKテレビ      |
| Привет        | Russe                  | `.--. .-. .. .-- . -`                                         | ПРИВЕТ         |
| مرحبا         | Arabe                  | `-- .-. .... -... .-`                                         | مرحبا          |
| สวัสดี          | Thaï                   | `... .-- .--.- ... -.. ..`                                    | สวัสดี           |
| 电报          | Chinois (simplifié)    | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 电报           |
| 電報          | Chinois (traditionnel) | `--... .---- ----. ...-- / .---- ----- ...-- ..---`           | 電報           |
| Tiếng Việt    | Vietnamien             | `- .. . . -. --. ... / ...- .. . . - .---`                    | TIEENGS VIEETJ |
| Größe         | Allemand               | `--. .-. ---. ... ... .`                                      | GRÖSSE         |
| Ñandú         | Espagnol               | `--.-- .- -. -.. ..-`                                         | ÑANDU          |
| Łódź          | Polonais               | `.-..- ---. -.. --..-.`                                       | ŁÓDŹ           |
| Şeker         | Turc                   | `---- . -.- . .-.`                                            | ŞEKER          |

- **Dans les deux sens** : une zone de texte et une zone de code Morse ; tapez dans l’une ou l’autre, et l’autre suit
  aussitôt. Un caractère sans signal s’affiche comme `#` dans la zone de code Morse (le `!` ci-dessus), et un signal qui
  ne correspond à aucun caractère s’affiche comme `#` dans la zone de texte. Le texte passe en Morse caractère par
  caractère, chacun d’après la table où il se trouve, si bien qu’un texte qui mêle plusieurs écritures passe aussi.
- **Son** : **Play** fait entendre la zone de code Morse sous la forme d’une tonalité de 600 Hz à la vitesse de lecture
  (de 5 à 40 mots par minute, 20 au départ). **WAV** (Download WAV) enregistre le même son sous le nom
  `morse-code.wav` : PCM 16 bits, un canal, 8 000 Hz, avec 0,2 seconde de silence avant et après. L’outil calcule
  lui-même les échantillons, si bien que le fichier est le même dans tous les navigateurs.
- **Keys** (touches) : des touches sous les zones, qui insèrent du code Morse. **What the keys hold** (ce que portent les
  touches) : **Dot and dash** (avec les espaces et une touche d’effacement), **Per character** (une touche pour chaque
  caractère de la langue du code Morse, avec son signal) ou **Both**. Le coréen ajoute un espace entre syllabes. En mode
  Per character, les langues dotées d’un signal de changement ont une touche pour lui : **Hangul/Latin**, **To Latin**,
  **To kana**, **To Cyrillic**, **To Arabic**, **To Thai**.
- **Telegraph key** (manipulateur télégraphique) : une grande touche, qui sonne tant qu’on la maintient enfoncée ; un
  appui bref donne un point, un appui long un trait. Une fois la touche sélectionnée, la barre d’espace fonctionne
  aussi. Elle lit à la vitesse de votre main (**Follow the hand**, en partant de 12 mots par minute) ou en **Set speed**
  (vitesse fixée), indépendante de la vitesse de lecture.
- **Audio file** (fichier audio) : choisissez un enregistrement de code Morse ; l’outil trouve lui-même la tonalité
  (entre 200 et 3 000 Hz) et la vitesse, à partir de l’enregistrement entier, et indique ce qu’il a lu (« Read at
  600 Hz, 20 words a minute. »). Il lit tout son que le navigateur sait ouvrir ; Chrome a ouvert WAV, MP3, M4A (AAC),
  Ogg (Opus) et FLAC. Un fichier enregistré par l’outil se relit tel qu’il était, de 5 à 40 mots par minute.
- **Microphone** : ce qu’entend le microphone arrive dans la zone de code Morse au fur et à mesure. Il lit à la vitesse
  qu’il trouve (**Follow the sender**) ou en **Set speed** (20 mots par minute au départ) : comme il entend le son au fur
  et à mesure, il ne peut pas attendre le message entier pour trouver la vitesse, comme le peut un fichier, et au-dessous
  de 10 mots par minute, suivre la vitesse fait mal lire les premières lettres. L’écoute s’arrête quand un son est joué,
  et la lecture s’arrête quand l’écoute commence.
- **Morse code language** (langue du code Morse) : sous la zone de texte, la table avec laquelle le code Morse est
  relu, puisqu’un signal ne dit rien de l’écriture dans laquelle il a été envoyé — `.-` est A dans le code
  international, ㅗ en coréen, イ en japonais, А en russe, ا en arabe et า en thaï. Elle est d’abord la langue de la page
  quand il existe une table pour celle-ci, sinon le code international ; quand vous écrivez un texte que la langue
  choisie ne peut pas relire, elle passe à la langue qui le peut. La ligne en dessous nomme la source de la table et
  ouvre sa page dans le guide.
- **Layout** et **Notation** (disposition et notation) : les deux zones côte à côte ou l’une au-dessus de l’autre, dans
  un ordre ou dans l’autre ; points et traits écrits `.` `-` ou `·` `−`. Les zones ont la même hauteur et gardent leur
  fin en vue à mesure que le code Morse arrive.
- **Guide** : le deuxième onglet — une page par langue, avec ce que suit sa table, la table tracée à partir de celle-là
  même qu’utilise l’outil, ce que l’outil a décidé là où aucun document ne dit rien, et les sources.

<p align="center"><img src="../.github/keys.png" width="720" alt="L’onglet Translate avec « NHKテレビ » dans la zone de texte, la langue du code Morse 日本語 (japonais) et What the keys hold réglé sur Per character : des touches pour les chiffres, les kana dans l’ordre du tableau gojūon, les marques de voisement et de semi-voisement et la ponctuation, chacune avec son signal en dessous, puis To Latin, Word space et la touche d’effacement"></p>

<p align="center"><img src="../.github/guide.png" width="720" alt="L’onglet Guide ouvert sur le japonais : la liste des langues à gauche, chacune avec sa source en dessous ; à droite, ce que suit la table — le tableau annexé n° 1 des Règles d’exploitation des stations radioélectriques du Japon — et le tableau des kana, chacun avec son signal et la lettre du code international qui a le même signal"></p>

L’interface de l’outil et son guide existent en 22 langues et suivent la langue de la page où ils sont placés ; les
autres langues reçoivent l’anglais. Ses couleurs suivent le réglage clair ou sombre de l’appareil, ou celui de la page
lorsqu’elle le lui transmet.

Le code source de ce dépôt est sous licence MIT. Les numéros des deux livres de codes chinois dans
`src/data/codebook-tables.ts` sont des données tirées de l’Unicode Han Database (Unicode License v3) et des tables de
correspondance de la CNS 11643 (Open Government Data License, version 1.0) — voir
[`licenses/data.txt`](../licenses/data.txt). L’icône en haut de la page n’est présentée qu’à titre d’illustration : elle
n’est pas couverte par la licence MIT mais par la licence CC BY-SA 4.0
([`licenses/CC-BY-SA-4.0.txt`](../licenses/CC-BY-SA-4.0.txt)), et n’est pas incluse dans les compilations issues de ce
dépôt.

## Langues du code Morse et leurs sources

Chaque table utilisée par l’outil est tirée d’un document — une norme, une loi ou un règlement, ou un manuel — lu dans
l’original ; aucun signal n’est écrit de mémoire. Là où les documents ne disent pas comment faire (comment envoyer une
lettre absente d’une table, comment passer d’une table à l’autre dans un même texte), l’outil décide, et son guide
indique que c’est lui qui l’a fait. Le guide de l’outil a une page par langue, avec les mêmes sources et les tables
complètes.

| Langue du code Morse                                | Table                                                                                                         | Passage aux lettres latines et retour            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| International (latin)                               | Recommandation ITU-R M.1677-1 (2009)                                                                          | —                                                |
| Coréen                                              | 「무선국의 운용 등에 관한 규정」 (République de Corée), annexe 1                                              | `-.-.-` dans les deux sens                       |
| Japonais                                            | 「無線局運用規則」 (Japon), tableau annexé n° 1, 和文                                                         | ラタ `...-.` et ホレ `-..---`                    |
| Chinois (simplifié)                                 | Numéros à quatre chiffres du 「标准电码本（修订本）」 (1983)                                                  | — (les chiffres sont ceux du code international) |
| Chinois (traditionnel)                              | Numéros à quatre chiffres du 「電碼新編」 (1976)                                                              | — (les chiffres sont ceux du code international) |
| Russe                                               | Ministère de l’Aviation civile de l’URSS, guide des télécommunications aéronautiques internationales (1974)   | `-.-.-` dans les deux sens                       |
| Arabe                                               | Département de la Guerre des États-Unis, TM 11-459 (1943), appendice VII                                      | `-.-.-` dans les deux sens                       |
| Thaï                                                | Marine royale thaïlandaise, manuel des procédures de communication navale (2012), 203.2                       | EG EG et ท ท                                     |
| Vietnamien                                          | Orthographe télégraphique du décret n° 44-CP (1961), article 30, envoyée en code international                | —                                                |
| Espagnol, portugais, allemand, néerlandais, suédois | Règlement télégraphique de l’UIT (Genève, 1958), n° 131                                                       | —                                                |
| Turc                                                | Règlement télégraphique de l’UIT (1958), n° 131, et module du ministère de l’Éducation nationale (2012)       | —                                                |
| Polonais                                            | Ministère des Postes et Télégraphes de Pologne, arrêté du 12 septembre 1919                                   | —                                                |
| Français                                            | Ministère des Affaires militaires de Pologne, instruction sur l’émission et la réception du Morse (1928), § 6 | —                                                |

### Durées, vitesse et écriture

- **Durées** : les durées de la Recommandation ITU-R M.1677-1, section 2 : un trait vaut trois points ; l’espace entre
  les éléments d’une lettre vaut un point, entre les lettres trois, entre les mots sept. Le son est joué avec ces
  durées, et le fichier audio, le microphone et le manipulateur sont lus selon les mêmes proportions.
- **Vitesse** : la Recommandation n’en fixe aucune. « Mots par minute » compte combien de fois par minute le mot PARIS
  serait envoyé : PARIS dure 50 points avec l’espace qui le suit, donc à 20 mots par minute un point dure 60
  millisecondes.
- **Écriture** : la Recommandation ne dit pas comment le Morse s’écrit. L’outil écrit un point `.` et un trait `-` (ou
  `·` `−`), un espace entre les lettres et `/` entre les mots. Dans la zone de code Morse, il accepte aussi les points
  écrits `·` ou `•`, les traits écrits `−`, `–` ou `_`, et les mots séparés par `|` ou par trois espaces ou plus.

### International (latin)

- **Table** : les lettres, les chiffres, les signes de ponctuation et les signaux de la Recommandation ITU-R M.1677-1,
  section 1.1, et rien de ce qui lui manque. Le signe de multiplication × est envoyé comme X (3.2), et « invitation à
  transmettre » est le signal de K ; tous deux se relisent comme la lettre.
- **Décidé par l’outil** : un caractère absent de la Recommandation (`!` `&` `$` `;` `%` et d’autres) devient `#`. Une
  lettre latine portant des signes que la Recommandation n’a pas (à, ç, ñ, ö et d’autres) est envoyée sans ces signes —
  ß comme ss (§ 25 E2 des règles officielles de l’orthographe allemande), đ comme d, œ comme o et e. Une lettre qui est
  une lettre à part entière et non une lettre portant un signe, comme Ł, fait passer la langue du code Morse à une langue
  qui la possède.
- **Source** : [Recommendation ITU-R M.1677-1 — International Morse code](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en),
  Union internationale des télécommunications (UIT), octobre 2009 : 1.1 lettres, chiffres, signes de ponctuation et
  signaux ; 2 durées ; 3.2 le signe de multiplication.

### Coréen

- **Table** : l’annexe 1 du 「무선국의 운용 등에 관한 규정」 (Règlement sur l’exploitation des stations
  radioélectriques, un avis du Bureau central de gestion des radiocommunications de Corée), « 1. Code Morse pour la
  radiotélégraphie — A. Coréen » : 14 consonnes et 12 voyelles. Chacune a le signal d’une lettre latine du code
  international (`.-` est A là-bas et ㅗ ici). Les chiffres et les signes de ponctuation sont ceux du code
  international.
- **Décidé par l’outil**
  - Le tableau n’a pas de signal pour les consonnes doubles ㄲ ㄸ ㅃ ㅆ ㅉ ni pour les voyelles ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ ;
    l’Orthographe coréenne, article 4, note 1, les range parmi les lettres « écrites en combinant deux lettres ou
    plus ». Chacune est envoyée comme les lettres qui la composent, dans l’ordre d’écriture (ㅙ comme ㅗ ㅐ), de même
    qu’un groupe de consonnes finales (ㄳ ㄺ …).
  - Le règlement ne fixe pas l’espace entre les syllabes. L’édition coréenne de « Ethics and Operating Procedures for
    the Radio Amateur » de l’IARU mentionne cinq points entre les caractères hangeul ; l’outil laisse trois points entre
    les lettres, cinq entre les syllabes et sept entre les mots, et écrit les syllabes séparées par deux espaces. Le
    Morse sans espaces entre syllabes est regroupé en syllabes comme le fait un clavier coréen, si bien qu’une consonne
    double peut sortir autrement (`-.- . .-- .-- .` donne 아빠 ou 압바).
  - Là où le texte passe du hangeul aux lettres latines ou inversement, le signal de début `-.-.-` est envoyé — le
    signal de début du code international et le « signal de début de communication » (통신개시의 신호) du règlement,
    qui n’est un caractère d’aucune des deux tables — et la lecture change de table à cet endroit. C’est une façon de
    faire propre à l’outil, et non un signal que le règlement prévoit pour cela.
- **Sources**
  - [무선국의 운용 등에 관한 규정 (Règlement sur l’exploitation des stations radioélectriques)](https://www.law.go.kr/행정규칙/무선국의운용등에관한규정),
    Bureau central de gestion des radiocommunications, République de Corée — Centre d’information juridique de Corée :
    annexe 1, « 1. Code Morse pour la radiotélégraphie », A. Coréen ; le « signal de début de communication » parmi ses
    signaux.
  - [한글 맞춤법 (Orthographe coréenne)](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162),
    avis 2017-12 du ministère de la Culture, des Sports et du Tourisme — Institut national de la langue coréenne :
    article 4, note 1.
  - [아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, édition coréenne)](https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf),
    Union internationale des radioamateurs (IARU) : page 25, la note du traducteur sur l’espace entre les caractères
    hangeul.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009 : le signal de
    début ; chiffres et signes de ponctuation.

### Japonais

- **Table** : le tableau annexé n° 1 du 「無線局運用規則」 (Règles d’exploitation des stations radioélectriques),
  « 1 和文 », et ses notes. Les chiffres et la ponctuation absents du tableau sont ceux du code international.
- **Décidé par l’outil**
  - Les kana voisés et semi-voisés sont envoyés comme le kana suivi de ゛ ou ゜, et réunis à la relecture (ガ est カ et
    ゛). Les hiragana sont envoyés comme des katakana, les petits kana comme des grands, la demi-chasse comme la pleine
    chasse : がっこう se relit ガツコウ. Les chiffres kanji 一 à 〇 sont envoyés comme 1 à 0 et se relisent 1 à 0. Les
    kanji, 。 et 「 ne figurent pas dans le tableau et deviennent `#`.
  - Un texte qui passe des kana aux lettres latines envoie ラタ `...-.`, et au retour ホレ `-..---` — des abréviations
    réservées à l’usage intérieur dans le tableau annexé n° 2 des mêmes Règles. Les utiliser au sein d’un texte pour
    changer de table est une façon de faire propre à l’outil, qui n’ajoute pas ラタ à la fin d’un message. Le
    「和欧文切替符号」 ツツ des Règles telles que promulguées à l’origine (1950) n’y figure plus et n’est pas utilisé.
  - Les touches des kana sont disposées dans l’ordre du tableau gojūon, bien que les Règles les donnent dans l’ordre
    iroha.
- **Sources**
  - [無線局運用規則 (Règles d’exploitation des stations radioélectriques)](https://laws.e-gov.go.jp/law/325M50080000017),
    règlement n° 17 de 1950 de la Commission de réglementation des radiocommunications — recherche de lois e-Gov :
    article 12 ; tableau annexé n° 1, « 1 和文 » et ses notes ; tableau annexé n° 2, « 2 (2) abréviations réservées à
    l’usage intérieur », ホレ et ラタ ; article 29, alinéa 3.
  - [官報 号外第126号 (Journal officiel, numéro extraordinaire n° 126, 30 novembre 1950)](https://dl.ndl.go.jp/pid/2963714/1/33),
    Bureau de l’imprimerie, ministère des Finances — collections numériques de la Bibliothèque nationale de la Diète :
    les Règles telles que promulguées, avec 「和欧文切替符号」 ツツ dans le tableau annexé n° 2 (p. 42) ; le tableau 和文
    (p. 32–33) est le même qu’aujourd’hui.
  - [Unicode Character Database — UnicodeData.txt](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt),
    Consortium Unicode : 30AC KATAKANA LETTER GA, décomposé en 30AB (カ) et 3099 (la marque de voisement).

### Chinois (simplifié et traditionnel)

- **Table** : un sinogramme est envoyé sous la forme des quatre chiffres de son numéro dans un livre de codes
  télégraphiques, comme un mot à part entière : les télégrammes en provenance ou à destination de la Chine pouvaient
  être écrits par groupes de quatre chiffres (Règlement télégraphique de l’UIT, 1958, n° 142). Il y a deux livres, et
  donc deux langues : le **chinois (simplifié)** lit le 「标准电码本（修订本）」 (人民邮电出版社, 1983 ; 7 078 caractères),
  et le **chinois (traditionnel)** le 「電碼新編」 (1976 ; 9 026 caractères). Une page en `zh-hans` commence avec le
  premier, une page en `zh-hant` avec le second.
- **D’où viennent les numéros** : des propriétés kMainlandTelegraph et kTaiwanTelegraph de l’Unicode Han Database — des
  propriétés provisoires, dérivées d’une table de conversion de 1984 et corrigées d’après les deux livres en 2018.
  61 cases du 電碼新編 sont lues sous la forme que les tables de correspondance de la CNS 11643 y donnent aujourd’hui (爲
  comme 為) ; la forme imprimée est envoyée sous le même numéro. La table est produite par `scripts/make-codebooks.mjs`
  et n’est pas écrite à la main.
- **Décidé par l’outil**
  - Les lettres latines, les chiffres et la ponctuation sont ceux du code international. 。 est envoyé comme le point,
    、 comme la virgule, 「」『』 comme des guillemets. Les signaux de trois lettres des livres, leurs numéros pour les
    caractères autres que les sinogrammes et les chiffres abrégés de l’UIT ne sont pas utilisés.
  - Un caractère absent du livre devient `#` ; les formes simplifiées et traditionnelles ne sont pas substituées les
    unes aux autres — écrire un texte que l’autre livre lit mieux fait passer la langue à celui-ci.
  - À la relecture, un mot composé uniquement de quatre chiffres est le caractère du livre pour ce numéro, et les
    sinogrammes sont écrits accolés. Un nombre de quatre chiffres dans le texte se relit lui aussi comme un caractère.
  - Les sinogrammes sont aussi des lettres du japonais et du coréen : quand la langue du code Morse est le japonais ou le
    coréen, ou que le texte contient des kana ou du hangeul, les sinogrammes ne sont pas numérotés (`#`). Dans une autre
    langue, écrire des sinogrammes fait passer la langue au chinois.
  - Les deux livres forment un fichier séparé d’environ 60 ko, chargé la première fois qu’une langue chinoise est
    choisie, que des sinogrammes sont écrits ou qu’une page chinoise du guide est ouverte ; d’ici là, un sinogramme
    s’affiche comme `#`.
- **Sources**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    UIT, 1959 — Bibliothèque et archives de l’UIT : article 19, n° 142, groupes de quatre chiffres dans les
    télégrammes en provenance ou à destination de la Chine ; article 16, nos 124–126, les chiffres et les signaux de
    chiffres abrégés.
  - [Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip),
    Consortium Unicode, 2026 : kMainlandTelegraph et kTaiwanTelegraph, le numéro de chaque caractère.
  - [Unicode Standard Annex #38: Unicode Han Database (Unihan)](https://www.unicode.org/reports/tr38/), Consortium
    Unicode, 2026 : la description des deux propriétés — provisoires, dérivées d’une table de conversion de 1984
    (漢字電報コード変換表).
  - [Proposed kMainlandTelegraph changes](https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf), Jaemin Chung,
    document L2/18-096 du Comité technique d’Unicode, 2018, et
    [Proposed kTaiwanTelegraph changes](https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf), L2/18-289, 2018 :
    les valeurs corrigées d’après les livres, avec des images de leurs pages.
  - [标准电码本 : 修订本](https://ndlsearch.ndl.go.jp/books/R100000002-I027377301), 中华人民共和国邮电部 编, 人民邮电出版社,
    1983 — la notice de catalogue de la Bibliothèque nationale de la Diète (Japon).
  - [CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)](https://data.gov.tw/dataset/5961), 數位發展部 (ministère
    des Affaires numériques), 2026 — données ouvertes sous Open Government Data License, version 1.0 : les formes écrites
    aujourd’hui dans les cases 0000–7902.

### Russe

- **Table** : les 31 lettres russes du 「Методические указания по вопросам международной авиационной электросвязи」
  (1974) du ministère de l’Aviation civile de l’URSS, appendice 4. Aucune table du Morse cyrillique n’a été trouvée dans
  les lois en vigueur en Russie : les règles du radiosport du ministère des Sports (2022) définissent le code Morse comme
  ITU-R M.1677-1 et ne donnent aucune table pour le cyrillique. Les chiffres et la ponctuation sont ceux du code
  international ; la ponctuation que le guide marque comme « utilisée uniquement en URSS » (le point `......`, la
  virgule `.-.-.-` et d’autres) n’est pas utilisée, puisque les règles d’aujourd’hui définissent le Morse comme le code
  international.
- **Décidé par l’outil**
  - Ъ ne figure pas dans le guide : c’est `.--.-.`, comme le donnent à la fois le manuel naval soviétique de
    S. N. Arkhipov (1949) et le TM 11-459 (1943) du département de la Guerre des États-Unis — le @ du code
    international, que le russe envoie donc après être passé aux lettres latines.
  - Ё est envoyé comme Е.
  - Là où le texte passe des lettres cyrilliques aux lettres latines ou inversement, le signal de début `-.-.-` est
    envoyé, comme en coréen — les documents ne donnent aucun signal de changement.
  - Les touches suivent le clavier ЙЦУКЕН.
  - La page du guide retrace l’histoire de la table à partir du décret de 1856 (Recueil complet des lois, n° 30631) et
    de sa table.
- **Sources**
  - [Методические указания по вопросам международной авиационной электросвязи](https://archive.org/details/mupvmaes1974),
    ministère de l’Aviation civile de l’URSS, 1974 — numérisation sur Internet Archive : appendice 4, « Сигналы
    международного кода Морзе » (p. 94).
  - [Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1](https://elib.shpl.ru/ru/nodes/349)
    et [отд. 2](https://elib.shpl.ru/ru/nodes/350), Empire russe, 1856 — bibliothèque électronique de la Bibliothèque
    historique publique d’État de Russie : n° 30631 du 21 juin 1856 (p. 366) et sa table (p. 204).
  - [Правила вида спорта «радиоспорт» (Règles du radiosport)](https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/),
    arrêté du ministère des Sports de Russie n° 230 du 28 mars 2022 : 1.24, définition du code Morse ; 18.1.2.4,
    durées ; 18.2.4.29, radiogrammes en cyrillique.
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    département de la Guerre des États-Unis, 1943 — govinfo.gov : appendice VII, 2 « Russian Morse characters »
    (p. 71), Ъ.
  - [Наблюдение и связь на военном корабле (3e éd.)](https://archive.org/details/nabljudenieisvjaznavoennomkorable74),
    S. N. Arkhipov — Éditions militaires du ministère des Forces armées de l’URSS, 1949 — numérisation sur Internet
    Archive : appendice II, « Азбука Морзе » (p. 89), Ъ.

### Arabe

- **Table** : aucune table publiée par un pays arabe ou par l’UIT n’a été trouvée ; l’outil lit donc la table du
  TM 11-459 (1943) du département de la Guerre des États-Unis, appendice VII 3 : 28 lettres et ء. Le même dessin a été
  imprimé la même année dans QST, la revue de l’American Radio Relay League, dans un article indiquant que la table
  provenait du télégraphiste d’un bureau télégraphique de Haute-Égypte en 1936 — deux impressions d’une même table, et
  non deux tables qui se confirment l’une l’autre. Huit de ses lettres concordent avec un article de 1936 sur le système
  utilisé en Égypte et au Soudan. Les deux impressions ont dessiné la case `...-` sans le point du ض ; QST l’a corrigé en
  mars 1943, et l’outil écrit ض.
- **Décidé par l’outil**
  - Une lettre absente de la table est envoyée comme la lettre sur laquelle elle s’écrit : ة comme ه, أ إ آ ٱ comme ا,
    ؤ comme و, ئ ى comme ي (le ى de la table s’écrit ي). Les voyelles brèves et le tatweel ـ ne sont pas envoyés, comme
    l’indique QST.
  - Les chiffres arabes-indiens et arabes-indiens orientaux sont envoyés comme 0–9, et ، ؟ comme la virgule et le point
    d’interrogation du code international ; ؛ devient `#`.
  - Là où le texte passe des lettres arabes aux lettres latines ou inversement, `-.-.-` est envoyé, comme en coréen.
  - Les touches suivent le clavier arabe. La zone de texte prend la direction de la première lettre écrite.
- **Sources**
  - [TM 11-459 Instructions for Learning International Morse Characters](https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf),
    département de la Guerre des États-Unis, 1943 — govinfo.gov : appendice VII, 3 « Arabic Morse characters »
    (p. 72).
  - [QST, janvier 1943](https://archive.org/details/sim_qst_1943-01_27_1), American Radio Relay League — numérisation
    sur Internet Archive : W. H. Worrell, « The Arabic Telegraphic Alphabet » (p. 34), et la note sur l’auteur (p. 16).
  - [QST, mars 1943](https://archive.org/details/sim_qst_1943-03_27_3), ARRL : « Feed Back » (p. 90), le point manquant
    sur la lettre de ḍ.
  - [Bantu Studies, vol. 10, n° 1 (mars 1936)](https://archive.org/details/african-studies_1936-03_10_1), A. N. Tucker,
    « African Alphabets and the Telegraph Problem » — un article dans une revue savante : p. 67–68, huit lettres du
    système d’envoi de l’arabe en Égypte et au Soudan.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009 : uniquement les
    lettres latines, les chiffres et la ponctuation, y compris dans son édition arabe.

### Thaï

- **Table** : aucune table publiée par une loi thaïlandaise ou par la NBTC n’a été trouvée ; l’outil lit donc la table
  du 「หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี」 (2012) de la Marine royale thaïlandaise, 203.2. Là où le
  「ตำราวิชาปฏิบัติการสื่อสาร」 (2024) de l’Armée de l’air royale thaïlandaise et l’Encyclopédie thaïe pour la jeunesse
  (vol. 7) s’accordent contre elle, l’outil les suit : ็ est `---..` (la marine donne `.-.-`, le signal de แ), ๆ est
  `---.-` et ฯลฯ est `-.---` (la marine les a dans l’autre sens).
- **Décidé par l’outil**
  - Les lettres d’une même case partagent son signal et se relisent comme la première lettre de la case (ฆ comme ค, ไ
    comme ใ). ั้ et ฯลฯ ont chacun un seul signal. ฃ ฅ ๅ, absents de la table, sont envoyés comme ข ค า, qui se
    prononcent de même, et ฤา comme ฤ et า. Les chiffres thaïs sont envoyés comme 0–9. Les caractères sont envoyés dans
    l’ordre où ils sont écrits.
  - ๊ a le signal du chiffre 7 et ็ celui du 8 : ๊ ne se lit comme lui-même que juste après une consonne ou une voyelle
    écrite au-dessus ou au-dessous, et ็ que juste après une consonne ; un 7 ou un 8 à ces endroits est envoyé après
    passage aux lettres latines.
  - Un espace entre des mots thaïs est envoyé comme le signe d’espace de la table, `.--.--` (2.8.2) ; `.-..--`, que
    donne l’armée de l’air, se lit aussi comme un espace.
  - Là où le texte passe aux lettres latines, EG EG est envoyé, et ท ท là où il en revient (le 2.7 du manuel, pour les
    textes des messages de la marine elle-même), séparés par l’intervalle entre lettres : `. --. . --.`, `-..-- -..--`.
    EG EG n’est lu comme ce signal que pendant la lecture du thaï, et ท ท que pendant la lecture du code international.
    Les employer dans n’importe quel texte est un choix propre à l’outil.
  - Les touches des consonnes suivent l’ordre de ก à ฮ.
- **Sources**
  - [หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี](https://ftc.navy.mi.th/e-books/599.pdf), Marine royale thaïlandaise,
    Département des communications et des technologies de l’information navales, 2012 : 203 « สัญญาณมอร์สสากล
    และสัญญาณมอร์สไทย » (p. 39–42) — la table, les chiffres, les messages mixtes, les durées, le signe d’espace.
  - [ยุคแรก (La première époque)](https://www.ncit.navy.mi.th/The-first-era), Marine royale thaïlandaise, Département des
    communications et des technologies de l’information navales : le Morse thaï en usage officiel depuis le
    1er novembre 1912 (B.E. 2455).
  - [ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗](https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf),
    Armée de l’air royale thaïlandaise, Direction des communications et de l’électronique, 2024 :
    « ประมวลสัญญาณมอร์สไทย » (p. 27–29) — les signaux de ็, ั้, ๆ, ฯลฯ et le signe d’espace.
  - [สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗](https://saranukromthai.or.th/ebooks/?page_id=272), Fondation de l’Encyclopédie
    thaïe pour la jeunesse — une encyclopédie réalisée sur ordre royal, et non un règlement ou un manuel : « โทรคมนาคม
    (ภาคแรก) », p. 269, la table du Morse télégraphique thaï utilisé pour la première fois le 1er novembre 1912, et sa
    note.
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009 : chiffres et
    ponctuation.

### Vietnamien

- **Table** : il n’existe pas de table Morse des lettres vietnamiennes. Les lettres à signes et les tons sont épelés
  avec les lettres A–Z — l’orthographe télégraphique de l’article 30 du règlement promulgué par le décret n° 44-CP
  (1961) du Conseil de gouvernement — et envoyés en code international : Ă AW, Â AA, Đ D, D Z, Ê EE, Ô OO, Ơ OW, Ư W,
  ƯƠ WO ; les tons sắc S, huyền F, hỏi R, ngã X, nặng J. Le décret n’a été lu que dans la transcription d’une base de
  données juridique privée, et le guide le précise.
- **Décidé par l’outil** (l’article ne le dit pas)
  - La lettre du ton va à la fin du mot — une suite de lettres latines (Hoàng donne HOANGF) ; chaque partie d’un mot à
    trait d’union séparément ; deux signes de ton dans un même mot l’un après l’autre (Hànội donne HANOOIFJ). Việt Nam
    donne VIEETJ NAM, Đức DWCS, người NGWOIF.
  - Un texte sans aucun signe vietnamien est envoyé tel qu’il est écrit (d comme D). Un texte qui en a au moins un est
    envoyé avec chaque d en Z — y compris un mot d’une autre langue qui s’y mêle.
  - Seulement quand la langue du code Morse est le vietnamien ; un signe sur une voyelle est alors lu comme vietnamien
    (É donne E et S). Dans une autre langue, les lettres vietnamiennes sont envoyées comme leurs lettres simples, et un
    texte vietnamien ne change pas la langue.
  - À la relecture, l’orthographe reste telle quelle (VIEETJ) : aucun document ne donne de règle pour remettre les
    signes. Les touches sont celles du code international.
- **Sources**
  - [Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại](https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Conseil de gouvernement (Hội đồng Chính phủ), remplacé en 1973 — selon la transcription de la base de données
    juridique privée caselaw.vn : article 30 du règlement, les lettres utilisées à la place des signes.
  - [Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại](https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh),
    Conseil de gouvernement — selon la transcription de caselaw.vn : article 2, qui remplace le règlement de 1961 ;
    article 32 du règlement télégraphique, « phải đánh dấu hoặc dùng chữ cái thay dấu ».
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009 : lettres, chiffres,
    ponctuation et durées.

### Langues à alphabet latin

L’espagnol, le portugais, l’allemand, le néerlandais, le suédois, le polonais, le français et le turc lisent le code
international et celles de leurs lettres propres pour lesquelles un document donne des signaux. Leurs pages ont en
commun ce qui suit :

- **Les lettres facultatives** : le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958) permet de les utiliser
  dans les relations entre les pays qui les acceptent : ä ou æ `.-.-`, á ou å `.--.-`, ch `----`, ñ `--.--`, ö ou
  ø `---.`, ü `..--`. Dans le règlement de Bruxelles de 1928, elles figuraient dans la table des lettres ; la
  Recommandation F.1 du CCITT (1980) est le document de l’UIT le plus récent trouvé qui les donne ; ITU-R M.1677-1 n’en
  a aucune, seulement É. Leurs signaux ne sont ceux d’aucune lettre du code international, si bien qu’elles se relisent
  dans la langue choisie : `---.` est Ö en allemand et Ó en polonais.
- **CH** : c et h envoyés en un seul signal. Un ch dans la zone de texte est envoyé comme c et h (ainsi le « ch »
  anglais reste deux lettres), et `----` se relit CH.
- **Les lettres absentes d’une table** sont envoyées sans leurs signes et comptent comme relues — un Ó écrit en
  espagnol est envoyé comme O, bien que le polonais ait un signal pour lui, et ne fait pas passer la langue au polonais.
  Seule une lettre qui est une lettre à part entière, et non une lettre portant un signe (Ł, Æ, Ø), change la langue.
  C’est un choix propre à l’outil ; les fondements les plus proches sont les règles télégraphiques de la Pologne de 1931
  (§ 88), le règlement des services postaux et des télécommunications du Brésil de 1951 (article 161) et le règlement
  de l’UIT de 1958 (n° 89).
- **Touches** : les lettres propres à une langue se trouvent là où son clavier les place (les Ü Ö Ä du QWERTZ
  allemand, l’AZERTY pour le français, le Ñ espagnol, les Å Ö Ä suédois, les Ü Ş Ö du clavier Q turc) ; les lettres que
  son clavier n’a pas suivent la dernière rangée de lettres, et le polonais a ses neuf lettres sur une seule rangée.
- **Sources communes**
  - [Telegraph Regulations (Geneva revision, 1958)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf),
    UIT, 1959 — Bibliothèque et archives de l’UIT : article 16, n° 131 (p. 21) ; n° 89 (p. 15), le e accentué sur les
    télégraphes imprimeurs.
  - [Règlement de service international, édition de 1928 (révision de Bruxelles)](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf),
    Bureau de l’Union télégraphique internationale (Berne), 1928 : section A, « Signaux du code Morse » (p. 41).
  - [CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1](https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf),
    CCITT, 1980 : B19, « Transmission of accented letters (other than e) » (p. 40).
  - [Recommendation ITU-R M.1677-1](https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en), UIT, 2009 : les lettres a–z et
    le e accentué ; chiffres, ponctuation et durées.
  - [Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej](https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf),
    Dziennik Ustaw 1931, n° 36, position 275 — la base de données des actes du Sejm : § 88, les lettres latines à
    signes, sans ces signes là où il est difficile de les transmettre.
  - [Decreto nº 29.151, de 17 de janeiro de 1951](https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm),
    règlement des services postaux et des télécommunications du Brésil, abrogé en 1979 — présidence de la République du
    Brésil : article 161, les lettres d’un télégramme vont de A à Z ; les accents que l’appareil ne peut pas reproduire
    sont omis (§ 1).

#### Espagnol

Á Ñ Ü CH, du n° 131. Í Ó Ú sont envoyés comme I O U. ¿ et ¡ ne sont pas envoyés : aucune table ne les a, et le ? ou
le ! en fin de phrase dit la même chose (le ! lui-même, absent du code international, devient `#`).

#### Portugais

Á, du n° 131. Ç Ã Õ ne sont pas ajoutés : le décret n° 4.053 de 1901 du Brésil donnait des signaux pour ç et ão dans
le service intérieur, mais le règlement brésilien de 1951 faisait omettre les accents, et celui du Portugal de 1922
n’autorisait que les signaux du service international.

- [Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)](https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf),
  ministère des Communications du Portugal, Diário do Governo, 30 novembre 1960 : n° 131 (p. 2628).
- [Decreto n. 4.053, de 24 de junho de 1901](https://legis.senado.leg.br/norma/403243/publicacao/15628755), décret du
  président du Brésil — le portail législatif du Sénat fédéral (la table lue sur la numérisation du recueil des lois de
  1901, partie II, p. 677) : article 138, « No serviço interior tem mais », ç et ão.
- [Decreto n.º 8:069, de 18 de Março de 1922](https://dre.pt/application/conteudo/569165), ministère du Commerce et
  des Communications du Portugal, Diário do Govêrno : article 195 (p. 280), seulement les signaux autorisés pour le
  service international.

#### Allemand

Ä Ö Ü CH, du n° 131 ; Æ Ø sont envoyés avec les signaux de Ä Ö et se relisent Ä Ö. ß est envoyé comme ss — § 25 E2 des
règles officielles de l’orthographe allemande, pour les cas où ß n’est pas disponible.

- [Amtliches Regelwerk der deutschen Rechtschreibung (2024)](https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf),
  Conseil pour l’orthographe allemande — la copie du ministère de l’Éducation de Basse-Saxe : § 25 E2 et E3.

#### Néerlandais

Ä Ö Ü, du n° 131 ; Æ Ø sont envoyés avec les signaux de Ä Ö et se relisent Ä Ö. Ë Ï sont envoyés comme E I.

- [Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)](https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf),
  Royaume des Pays-Bas, 1959 : n° 131 (p. 211), l’original français et la traduction néerlandaise.

#### Suédois

Å Ä Ö, du n° 131 ; Æ Ø sont envoyés avec les signaux de Ä Ö et se relisent Ä Ö.

#### Turc

Ö Ü du n° 131, et Ş `----` des modules du ministère de l’Éducation nationale pour les écoles
professionnelles (2012, 2015) — le signal de CH dans le n° 131, que le turc n’utilise pas. Ø est envoyé avec le signal
de Ö. Ç et Ğ, dont les signaux n’ont pas été trouvés, sont envoyés sans leurs signes ; ı et İ sont envoyés comme I.

- [Resmî Gazete, 29 Kasım 1965, Sayı 12163](https://www.resmigazete.gov.tr/arsiv/12163.pdf), journal officiel de la
  Türkiye : n° 131 (p. 11), en turc à côté du texte français.
- [Mors Kodlu Haberleşme (840UH0103)](https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf),
  ministère de l’Éducation nationale, Ankara, 2012 : p. 5, « ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye
  eklenmiştir » ; p. 6, figure 1.2 « Mors alfabesi ».
- [Haberleşme Teknikleri](https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf),
  ministère de l’Éducation nationale, Ankara, 2015 : figure 2.2 « Mors alfabesi », la même table.

#### Polonais

Les neuf lettres de l’arrêté de 1919 du ministère des Postes et Télégraphes (Ą Ć Ę Ł Ń Ó Ś Ź Ż), avec CH et Ü comme
dans les 37 signaux du manuel de la Direction des postes et télégraphes (vers 1929) ; Ä É Ö partagent les cases de
Ą Ę Ó.

- [Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)](https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc),
  ministère des Postes et Télégraphes de Pologne, 12 septembre 1919 — Dziennik Urzędowy Ministerstwa Poczt i
  Telegrafów 1919, n° 14, Polona : point 4 (p. 7), les signaux des neuf lettres, pour le trafic intérieur.
- [Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku](https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1),
  W. Jasiński, Direction des postes et télégraphes de Varsovie, vers 1929 — Polona : p. 7, l’arrêté de 1919 ; p. 9,
  l’alphabet polono-latin de 37 signaux.

#### Français

Aucun document publié en France donnant des signaux pour à et ç n’a été trouvé ; l’outil lit donc l’« Alfabet
francuski » de l’instruction du ministère des Affaires militaires de Pologne sur l’émission et la réception du Morse
(1928), § 6 : À Ç É — les mêmes que dans deux manuels d’un éditeur militaire français — et Ü CH du n° 131. Â, que
l’instruction place dans la case de À, est envoyé avec son signal, et È Ê avec celui de É ; à la relecture, une case
donne sa première lettre (TRÈS se relit TRÉS). Ë Î Ï Ô Ù Û Ÿ sont envoyés sans leurs signes, et Œ comme OE.

- [Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)](https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a),
  ministère des Affaires militaires de Pologne, Varsovie, 1928 — Polona : § 6 « Znaki Morse'a wg. kolejności
  alfabetycznej » (p. 6–7), la colonne « Alfabet francuski ».
- [Manuel du gradé du génie (partie militaire), 14e édition](https://archive.org/details/manueldugradedugenie...bpt6k96236247),
  Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — numérisation sur Internet Archive : « Suppléments. I. Signaux
  Morse » (p. 1071), ç, é è ê.
- [Manuel du personnel des transmissions des corps de troupe, 5e édition](https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co),
  Capitaine Robert et Capitaine Dain, Charles-Lavauzelle et Cie, 1935 — numérisation sur Internet Archive : « 4° Lettres
  avec accent ou signe » (p. 5), ä, à, ç, é, ö, ü.

### Lues en code international

- **Italien et indonésien** : aucun document donnant des signaux pour leurs lettres à signes n’a été trouvé ; ils
  lisent le code international, et leurs lettres sont envoyées sans leurs signes.
- **Hindi** : le service télégraphique de l’Inde a mis en place le Morse en hindi à partir de 1949, mais aucune table
  qu’il ait publiée n’a été trouvée ; la seule table trouvée figure dans l’article d’un linguiste (A. R. Kelkar, 1969),
  sans règle pour la relire. Le hindi lit le code international.

## Essayer

Morse Code Translator est en ligne sur [hobbyworker.me](https://hobbyworker.me/fr/services/morse-code-translator/).

## Prérequis

- Un navigateur récent : Chrome ou Edge 123 ou version ultérieure, Safari 17.5 ou version ultérieure, Firefox 125 ou
  version ultérieure — les premières versions qui disposent de tout ce qu’utilise l’outil (CSS `light-dark()`,
  `Intl.Segmenter`), d’après les données de compatibilité de MDN. Il a été essayé dans Chrome sous macOS.
- Le son est produit avec la Web Audio API et ne démarre qu’après un appui, comme l’exigent les navigateurs.
- Le microphone nécessite une page sécurisée (HTTPS, ou `localhost`) et l’autorisation du visiteur ; dans une
  `<iframe>`, le cadre doit l’autoriser (`allow="microphone"`). Il lit le son avec un `AudioWorklet` chargé depuis une
  adresse `blob:`.
- Aucun serveur n’est contacté : l’outil n’émet aucune requête en dehors du chargement de ses propres fichiers — le
  module et ses chunks, depuis le dossier où se trouve le module. Une Content Security Policy doit autoriser ces
  fichiers et le worklet du microphone (`script-src 'self' blob:`) ainsi que les styles que l’élément place dans son
  propre shadow root (`style-src 'unsafe-inline'`).

## Compilation

```sh
npm install
npm run dev     # la page de démonstration sur le port 5198, avec sélecteurs de langue, de thème et de largeur
npm test        # tests unitaires (Vitest)
npm run check   # formatage, types, et la vérification que chaque import pointe vers l’intérieur
npm run build   # dist/morse-code-translator.js, ses chunks et THIRD_PARTY_LICENSES.txt
```

La compilation et les tests ont été vérifiés avec Node.js 24.

`dist/morse-code-translator.js` est un module ES qui embarque Svelte et enregistre `<morse-code-translator>` à son
chargement. À côté de lui se trouvent les fichiers qu’il charge à la demande : les textes et le guide de chaque langue
(`morse-code-translator-en-….js`, `morse-code-translator-ko-….js`) et les deux livres de codes chinois
(`morse-code-translator-codebook-tables-….js`). Gardez-les dans un même dossier et distribuez `THIRD_PARTY_LICENSES.txt`
avec eux.

Les livres de codes de `src/data/codebook-tables.ts` sont générés, et non écrits à la main :
`node scripts/make-codebooks.mjs <Unihan folder> <CNS folder>` les régénère à partir de `Unihan_OtherMappings.txt` (dans
[Unihan.zip](https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip)) et des tables de correspondance de la CNS 11643
([MapingTables.zip](https://data.cns11643.gov.tw/opendata/MapingTables.zip)).

## Utilisation

1. **Translate**, le premier onglet : tapez dans la zone **Text** et le code Morse apparaît dans la zone **Morse code**,
   ou mettez du code Morse dans sa zone et le texte apparaît.
2. Sous la zone de texte, **Morse code language** indique avec quelle table le code Morse est relu. Choisissez-en une
   autre pour relire avec elle la zone de code Morse ; la ligne en dessous nomme la source de la table, et appuyer
   dessus ouvre la page de cette langue dans le guide.
3. Sous la zone de code Morse, choisissez la **Notation** et la **Playback speed**, appuyez sur **Play** pour écouter et
   sur **WAV** pour enregistrer.
4. Sous les zones, choisissez une façon de saisir du code Morse : **Keys**, **Telegraph key**, **Audio file** ou
   **Microphone**. Chacune place ce qu’elle lit à la fin de la zone de code Morse. Les options de chacune se trouvent
   au-dessus d’elle : **What the keys hold**, **Telegraph key speed** et la **Listening speed** du microphone.
5. **Layout**, en haut, place les zones côte à côte ou l’une au-dessus de l’autre.
6. **Guide**, le deuxième onglet, liste les langues et affiche la page de celle qui est choisie — la langue lue au
   moment où l’onglet est ouvert. Quitter l’onglet Translate arrête le son et le microphone.

## Utilisation dans une page

```html
<script type="module" src="morse-code-translator.js"></script>
<morse-code-translator></morse-code-translator>
```

L’élément n’a aucun attribut qui lui soit propre.

- La langue est celle de l’attribut `lang` de l’élément ou de son ancêtre le plus proche — en général `<html lang>` — et
  change avec lui. La langue du navigateur n’est utilisée que si aucun élément n’en déclare une. Les langues sont `en`
  `ko` `ja` `zh-hans` `zh-hant` `id` `es` (Espagne) `es-419` (Amérique latine) `fr` `pt` (Portugal) `pt-br` (Brésil)
  `vi` `de` `it` `pl` `ru` `th` `ar` `nl` `sv` `tr` `hi` ; les étiquettes telles que `zh-TW` ou `pt-BR` sont ramenées à
  la langue correspondante. L’interface et le guide existent dans chacune d’elles, et la langue de la page choisit aussi
  la langue du code Morse au départ. En arabe, l’outil est disposé de droite à gauche, et le code Morse reste de gauche
  à droite.
- Le mode clair ou sombre vient de la propriété CSS `color-scheme`, qui reprend par défaut le réglage de l’appareil.
  Pour suivre le mode sombre de la page, définissez cette propriété sur l’élément :
  `morse-code-translator { color-scheme: inherit; }` reprend celle de la page, ou
  `morse-code-translator { color-scheme: dark; }` tant que la page est sombre.
- L’élément occupe la largeur que lui donne son conteneur et se réorganise lorsqu’elle est étroite.
- Rien n’est conservé : ni `localStorage`, ni cookies, rien dans l’adresse de la page. Ce qui est saisi, les fichiers
  audio choisis et ce qu’entend le microphone restent dans la page jusqu’à sa fermeture, et les options reviennent à
  leurs valeurs initiales.
- Ce que fait le visiteur est émis sous la forme d’un événement `morse-code-translator` qui remonte (bubbling) et est
  composé (composed). Son `detail` contient des types, des langues, des vitesses et des résultats, jamais le texte ni le
  code Morse écrits, un son, le nom ou le contenu d’un fichier, ni ce qu’entend le microphone. La saisie, la
  manipulation et les curseurs de vitesse sont envoyés une fois immobiles depuis 1,5 seconde :

  | `detail.type` | Envoyé                                                                                                                                                | Autres champs                                                                                                                                                                                                     |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `translate`   | La zone de texte ou la zone de code Morse a été remplie à la main. Une zone vide, et le même texte à nouveau dans la même langue, ne sont pas envoyés | `direction` (`encode`, `decode`), `language`, `result` (`ok`, ou `unknown` quand quelque chose n’avait pas d’équivalent)                                                                                          |
  | `language`    | La langue du code Morse a changé                                                                                                                      | `language`, `how` (`manual`, ou `automatic` quand elle a suivi le texte)                                                                                                                                          |
  | `play`        | On a appuyé sur Play alors qu’il y avait quelque chose à lire                                                                                         | `wpm`, `result` (`playing`, ou `silent` quand le navigateur n’a pas de son)                                                                                                                                       |
  | `download`    | Le fichier WAV a été téléchargé                                                                                                                       | `wpm`, `result` (`saved`, `failed`), `format` (`wav`)                                                                                                                                                             |
  | `input`       | Du code Morse a été saisi avec les touches ou le manipulateur télégraphique                                                                           | `way` (`keys`, `telegraph_key`), `language` et, pour le manipulateur, `wpm` tel qu’il a été lu                                                                                                                    |
  | `recording`   | Un fichier audio a été lu                                                                                                                             | `result` (`read`, `no_tone`, `unreadable`), `wpm` s’il a été lu, `format` (`wav`, `mp3`, `m4a`, `ogg`, `webm`, `flac`, `other`)                                                                                   |
  | `microphone`  | Le microphone a démarré ou s’est arrêté                                                                                                               | `action` (`start`, `stop`) ; au démarrage, `result` (`listening`, `refused`, `missing`, `busy`, `unsupported`) ; à l’arrêt, `wpm` (`null` quand rien n’a été entendu)                                             |
  | `setting`     | Une option a été choisie, ou une vitesse réglée                                                                                                       | `setting` (`layout`, `keys`, `notation`, `key_speed`, `listen_speed`) avec `value`, l’identifiant du choix en snake case, comme `text_over_morse` ; ou `setting` (`play_wpm`, `key_wpm`, `listen_wpm`) avec `wpm` |
  | `tab`         | Un onglet a été choisi                                                                                                                                | `tab` (`translate`, `explain`, `keys`, `telegraph_key`, `recording`, `microphone`)                                                                                                                                |
  | `explain`     | La page d’une langue du guide a été choisie                                                                                                           | `language`, `from` (`list`, ou `basis` pour la ligne sous la langue du code Morse)                                                                                                                                |

  `language` vaut `international` ou le code de la langue : `ko` `ja` `zh-hans` `zh-hant` `ru` `ar` `th` `es` `fr` `pt`
  `de` `pl` `nl` `sv` `tr` `vi`.

`TAG`, `EVENT`, `LOCALES`, `isRightToLeft` et les types `Locale`, `LanguageTag` et `TranslatorEvent` sont exportés.

En compilant sa propre variante, on peut ajouter deux parties à l’outil. `buttonRowItem()` fournit un composant Svelte
affiché au bout de la rangée des façons de saisir du code Morse, et `footer()` un composant affiché tout en bas ;
chacun reçoit la langue affichée (`{ language }`, le type `PartProps`) et prend place dans le shadow root de l’outil,
avec ses couleurs (les propriétés personnalisées `--mct-*`) :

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

`src/app/index.ts` n’enregistre rien ; la sous-classe peut donc prendre le nom `morse-code-translator`. Le code source
utilise les alias de chemin définis dans `vite.config.ts` (`$domain`, `$data`, `$presentation`, `$ui`) et charge ses
chunks avec `import()` depuis le dossier du module ; toute variante qui le compile a besoin des mêmes alias.

## Structure

```
src/
├── domain/         les tables et les règles de chaque langue, le passage du texte au code Morse et retour, les durées, la détection des tonalités et de la vitesse dans le son, le calcul du fichier WAV (sans entrées-sorties)
├── data/           le son, le microphone, les fichiers audio et les téléchargements, les minuteurs, la langue de la page, les livres de codes
├── presentation/   ce que l’interface affiche : les zones, les choix, les touches, le manipulateur, le fichier audio, le microphone, la lecture, le guide
├── ui/             l’interface (Svelte), ses textes (words/) et les pages du guide (explain/)
└── app/            l’élément <morse-code-translator> — index.ts est l’API publique et n’enregistre rien, main.ts est le point d’entrée du bundle
tests/              Vitest — les tables et les règles de chaque langue, les durées, les tonalités et la vitesse lues dans le son (les fichiers enregistrés par l’outil, relus), le fichier WAV, les zones, les touches et les entrées, le guide
scripts/            make-codebooks.mjs, qui produit les livres de codes, et la vérification que chaque import pointe vers l’intérieur : ui → presentation → domain ← data
licenses/           les mentions des données des livres de codes (Unicode, CNS 11643), et CC BY-SA 4.0
docs/               ces README
index.html          la page de démonstration
```

Seuls `ui` et `app` importent Svelte ; `npm run check` s’en assure. Les textes de chaque langue ont les mêmes clés que
l’anglais ; le vérificateur de types s’en assure.

## Limites

- Certains messages sonnent exactement de la même façon à des vitesses différentes, si bien qu’aucune lecture du son ne
  peut les distinguer : TTT à 40 mots par minute est S à 13⅓, et TTTTT à 15 est le chiffre 5 à 5. Un fichier dont tous
  les signaux ont la même durée est lu à la vitesse la plus proche de 20 mots par minute — corrigez la zone si l’outil
  s’est trompé.
- Le microphone entend une tonalité à la fois, et le bruit, d’autres tonalités et une main irrégulière lui font mal
  lire. Il a été essayé avec un vrai microphone, et dans Chrome et Safari avec des enregistrements fournis à la place du
  microphone ; pas encore avec une radio.
- À la relecture, le code Morse ressort en majuscules, dans une seule langue. Deux écritures sans signal de changement
  entre elles (le hangeul et les kana, par exemple) se relisent dans une seule, et l’outil le signale.
- Le vietnamien se relit dans son orthographe télégraphique (VIEETJ), et non avec ses signes. Une case de lettres se
  relit comme sa première lettre (le ไ thaï comme ใ, le È français comme É).
- Les caractères qu’aucune table ne possède deviennent `#`, parmi lesquels des signes de ponctuation hors norme que
  certains opérateurs envoient (`!`, `&`).
- La hauteur et le volume de la tonalité sont fixes (600 Hz).

## Licence

MIT — voir [LICENSE](../LICENSE). Les numéros des deux livres de codes chinois dans `src/data/codebook-tables.ts` : la
Unicode License v3 et l’Open Government Data License, version 1.0 — voir [licenses/data.txt](../licenses/data.txt). Les
licences de Svelte et des données des livres de codes se trouvent dans `THIRD_PARTY_LICENSES.txt`, écrit lors de la
compilation. L’icône en haut de la page : CC BY-SA 4.0 — voir [licenses/CC-BY-SA-4.0.txt](../licenses/CC-BY-SA-4.0.txt).
