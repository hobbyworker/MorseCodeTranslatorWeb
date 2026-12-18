import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "Le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958) permet d’employer ces lettres et signaux « dans les relations entre les pays qui les admettent » : ä ou æ `.-.-`, á ou å `.--.-`, ch `----`, ñ `--.--`, ö ou ø `---.`, ü `..--`. Les deux lettres reliées par « ou » n’ont qu’un seul signal ; le destinataire ne peut pas savoir laquelle a été envoyée.",
    },
    {
        p: "Dans le règlement de Bruxelles de 1928, ces lettres figuraient dans le tableau des lettres Morse. Dans le règlement de Genève de 1958, elles sont réservées aux pays qui les admettent, et la recommandation F.1 du CCITT (1980) les prévoit « dans les relations où l’emploi de certaines lettres accentuées a été autorisé par accord particulier entre Administrations ». La norme actuelle, UIT-R M.1677-1, n’en contient aucune, seulement le e accentué (É). Parmi les documents de l’UIT trouvés par le traducteur, F.1 (1980) est le plus récent qui les donne.",
    },
    {
        p: "Leurs signaux ne sont ceux d’aucune lettre du code international, mais le traducteur les lit comme les lettres propres à chaque langue : `---.` est Ö en allemand et Ó en polonais, et `.--.-` est Á en espagnol et Å en suédois. Pour reconvertir le Morse en texte, choisissez donc la langue de lecture dans « Langue du code Morse ».",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH, ce sont les lettres c et h envoyées en un seul signal. Le traducteur envoie le ch de la zone de texte comme c et h — pour que le ch de l’anglais et d’autres langues ne devienne pas `----` — et lit `----` en Morse comme CH. La touche CH figure parmi les touches lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux ».",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Envoyer une lettre qui n’a pas de signal dans le tableau comme la même lettre sans ses diacritiques est un choix propre au traducteur. Les règlements de l’UIT n’admettent que les lettres du tableau et ne disent pas comment envoyer les autres. Le règlement télégraphique polonais de 1931 (§ 88) permet d’écrire dans un télégramme des lettres latines à diacritiques, mais de les reproduire sans diacritiques là où leur transmission est difficile ; le règlement brésilien des services postaux et des télécommunications de 1951 (art. 161) faisait omettre les accents des lettres que l’appareil ne pouvait pas reproduire ; et le règlement de l’UIT de 1958 (n° 89) fait envoyer le e accentué comme e sur les télégraphes imprimeurs, et non en Morse. Le traducteur procède ainsi pour toute lettre à diacritiques. Une lettre absente du tableau de la langue choisie est envoyée sans ses diacritiques même si le tableau d’une autre langue a un signal pour elle — en espagnol, Ó part comme O, bien que le polonais ait un signal pour Ó. Une lettre qui est une lettre à part entière plutôt qu’une lettre portant un signe, comme Ł, reste telle quelle : en écrire une fait passer la « Langue du code Morse » à une langue qui la possède.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "Union internationale des télécommunications (UIT), 1959 — Bibliothèque et archives de l’UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, n° 131 (p. 21), lettres et signaux entre les pays qui les admettent ; n° 89 (p. 15), le e accentué sur les télégraphes imprimeurs",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Bureau de l’Union télégraphique internationale (Berne), 1928 — Bibliothèque et archives de l’UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Section A, « Signaux du code Morse » (p. 41) — ä, á ou å, ch, é, ñ, ö, ü dans le tableau des lettres",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Comité consultatif international télégraphique et téléphonique (CCITT), 1980 — Bibliothèque et archives de l’UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, « Transmission of accented letters (other than e) » (p. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "Union internationale des télécommunications (UIT), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Lettres a–z et le e accentué ; chiffres, ponctuation et durées",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Ministre polonais des Postes et Télégraphes, Dziennik Ustaw 1931 n° 36, position 275 — base des actes juridiques du Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — lettres latines à diacritiques, sans diacritiques là où leur transmission est difficile",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Décret du président du Brésil, abrogé en 1979 — Présidence de la République du Brésil (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — les lettres d’un télégramme vont de A à Z ; les accents que l’appareil ne peut pas reproduire sont omis (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in French, made from the English.
export const fr: Explanation = {
    list: "Explications par langue",
    pages: {
        international: {
            title: "International (latin)",
            summary: "Norme UIT-R M.1677-1",
            blocks: [
                { h: "Référence" },
                {
                    p: "La recommandation UIT-R M.1677-1, « Code Morse international » (octobre 2009), de l’Union internationale des télécommunications (UIT) : la norme qui définit le code Morse international en usage aujourd’hui. Les lettres, chiffres, signes de ponctuation et signaux des tableaux ci-dessous sont tirés de sa section 1.1, et rien de ce qu’elle ne contient pas n’y est ajouté.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Deux paires partagent un signal. Le signe de multiplication × est envoyé comme la lettre X, ainsi que le dit la recommandation (3.2) ; `-..-` se relit donc X. « Invitation à transmettre » est le signal de K et se relit K.",
                },
                {
                    p: "Un caractère absent de la recommandation (! & $ ; % et d’autres) n’est pas converti en Morse ; il apparaît comme `#` dans la zone du code Morse. Un signal qui ne correspond à aucun caractère apparaît comme `#` dans la zone de texte.",
                },
                {
                    p: "Une lettre latine à diacritiques absente de la recommandation (à, ç, ñ, ö et d’autres) est envoyée sans ses diacritiques et se relit ainsi — ß comme ss (la règle de l’orthographe allemande), đ comme d, œ comme o et e. C’est un choix propre au traducteur. Choisir dans « Langue du code Morse » une langue qui a un signal pour la lettre (allemand, espagnol, polonais et d’autres) l’envoie avec ce signal. Une lettre qui est une lettre à part entière plutôt qu’une lettre portant un signe, comme Ł, fait passer la « Langue du code Morse » à une langue qui la possède.",
                },
                { h: "Durées" },
                {
                    p: "La section 2 de la recommandation fixe toutes les durées en points. Un trait vaut trois points ; l’espace entre les éléments d’une lettre vaut un point, entre les lettres trois, entre les mots sept. Le traducteur produit le son avec ces durées, et lorsqu’il lit un fichier audio, le microphone ou le manipulateur, il distingue les points des traits, et les lettres des mots, selon les mêmes proportions.",
                },
                { h: "Vitesse" },
                {
                    p: "La recommandation ne fixe aucune vitesse. La vitesse du traducteur en « mots par minute » compte combien de fois par minute le mot PARIS serait envoyé. Selon les durées ci-dessus, PARIS dure 50 points, espace qui le suit compris ; à 20 mots par minute, un point dure donc 60 millisecondes.",
                },
                { h: "Notation écrite" },
                {
                    p: "La recommandation ne dit pas comment écrire le Morse dans un texte. Le traducteur écrit un point `.` et un trait `-` (« Notation » les remplace par `·` `−`), met une espace entre les lettres et `/` entre les mots.",
                },
                {
                    p: "Le Morse saisi dans la zone du code Morse peut aussi s’écrire autrement : points `.` `·` `•`, traits `-` `−` `–` `_`, mots séparés par `/`, `|` ou trois espaces ou plus.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Union internationale des télécommunications (UIT), octobre 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 lettres, chiffres, signes de ponctuation et signaux ; 2 durées ; 3.2 le signe de multiplication",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Coréen",
            summary: "Règlement coréen sur les stations radioélectriques, annexe 1",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres du hangul suivent l’annexe 1 du 「무선국의 운용 등에 관한 규정」 (Règlement sur l’exploitation des stations radioélectriques, avis de l’Office central de gestion des radiocommunications) de la République de Corée, « Code Morse pour la radiotélégraphie — A. Coréen » : 14 consonnes et 12 voyelles, soit 26 lettres en tout.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Chacun des 26 signaux est le signal d’une lettre latine du code international : `.-` est A dans le code international et ㅗ en coréen. Le signal seul ne permet pas de savoir laquelle ; pour reconvertir le Morse en texte, on choisit donc la langue de lecture dans « Langue du code Morse ».",
                },
                { h: "Consonnes doubles, voyelles composées, groupes de consonnes finales" },
                {
                    p: "Le tableau du règlement n’a pas de signal pour ㄲ ㄸ ㅃ ㅆ ㅉ, ni pour ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. L’orthographe coréenne (한글 맞춤법), article 4, remarque 1, les range parmi les lettres « écrites en combinant deux lettres ou plus ». Le traducteur envoie donc chacune comme les lettres qui la composent, dans l’ordre d’écriture. Un groupe de consonnes finales (ㄳ ㄺ et autres) est formé de deux consonnes écrites ensemble et s’envoie de la même façon.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ et ㅔ ont des signaux dans le règlement ; ㅙ est donc envoyé comme ㅗ ㅐ et ㅞ comme ㅜ ㅔ.",
                },
                { h: "Entre les syllabes" },
                {
                    p: "Le règlement ne fixe pas l’espace entre les syllabes. L’édition coréenne de « Éthique et procédures opérationnelles pour le radioamateur » de l’Union internationale des radioamateurs (IARU) ajoute en note de traduction : « pour le hangul, laisser cinq points entre un caractère et le suivant ». Le traducteur suit cette note : trois points entre les lettres, comme entre les lettres du code international ; cinq entre les syllabes ; sept entre les mots. À l’écrit, les syllabes sont séparées par deux espaces.",
                },
                {
                    p: "Le Morse sans espace entre les syllabes est regroupé en syllabes lettre par lettre, comme un clavier coréen assemble les lettres tapées l’une après l’autre. Un mot contenant une consonne double peut alors ressortir autrement : `-.- . .-- .-- .` peut être 아빠 ou 압바. Le Morse dont les syllabes sont espacées revient tel qu’il était, sans rien à deviner.",
                },
                { h: "Coréen mêlé de lettres latines" },
                {
                    p: "Le règlement n’a pas de signal pour passer du coréen aux lettres latines dans un même message. Comme le même signal est une lettre différente dans chaque tableau, un texte mixte envoyé sans marque ne permet pas au destinataire de savoir où commencent les lettres latines.",
                },
                {
                    p: "Le traducteur place donc `-.-.-` là où le texte passe du hangul aux lettres latines ou inversement, et à la lecture du Morse il change de tableau quand il rencontre ce signal. Dans UIT-R M.1677-1, c’est le signal de commencement, envoyé « au début de chaque transmission », et dans l’annexe 1 du règlement, le « signal de début de communication ». Ce n’est une lettre d’aucun des deux tableaux ; il ne peut donc pas être pris pour une lettre. Le règlement ne prévoit pas cette marque : c’est une méthode propre au traducteur.",
                },
                {
                    p: "Les chiffres et les signes de ponctuation ont les mêmes signaux dans les deux tableaux et ne demandent donc pas de changement de tableau. La touche « Hangul/latin », présente lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux », insère ce signal et fait passer les touches aux autres lettres.",
                },
                { h: "Chiffres et signes de ponctuation" },
                {
                    p: "En lecture coréenne, les chiffres et les signes de ponctuation sont ceux de la norme internationale (UIT-R M.1677-1). Chacun compte cinq ou six éléments ; aucun n’est donc pris pour une lettre du hangul, qui en compte quatre ou moins.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Règlement sur l’exploitation des stations radioélectriques)",
                            by: "Office central de gestion des radiocommunications, République de Corée — Centre d’information juridique de Corée",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Annexe 1, « 1. Code Morse pour la radiotélégraphie », A. Coréen ; le « signal de début de communication » parmi ses signes",
                        },
                        {
                            title: "한글 맞춤법 (Orthographe coréenne)",
                            by: "Avis 2017-12 du ministère de la Culture, des Sports et du Tourisme — Institut national de la langue coréenne",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Article 4, remarque 1 : lettres écrites en combinant deux lettres ou plus",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Éthique et procédures opérationnelles pour le radioamateur, édition coréenne)",
                            by: "Union internationale des radioamateurs (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Page 25, la note de traduction sur l’espace entre les caractères hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Union internationale des télécommunications (UIT), octobre 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Le signal de commencement ; chiffres et signes de ponctuation",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japonais",
            summary: "Règles d’exploitation des stations radioélectriques, tableau annexe 1",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des kana suivent les 「無線局運用規則」 (Règles d’exploitation des stations radioélectriques, règle n° 17 de 1950 de la Commission de réglementation des radiocommunications) du Japon. Leur article 12 fait du code Morse de leur tableau annexe 1 le code de la radiotélégraphie Morse, et la partie « 1 和文 » (texte japonais) du tableau donne des signaux à 48 kana, à la marque de voisement (゛) et à la marque de semi-voisement (゜), aux chiffres et à cinq signes.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Les kana partagent eux aussi leurs signaux avec le code international : `.-` est A dans le code international et イ en japonais. Pour reconvertir le Morse en texte, on choisit donc la langue de lecture dans « Langue du code Morse ».",
                },
                {
                    p: "Les chiffres ont les signaux internationaux. Le tableau les écrit 一 … 〇 ; le traducteur envoie de la même façon 一 … 〇 et 1 … 0, et les relit comme 1 … 0.",
                },
                { h: "Kana voisés, petits kana, hiragana" },
                {
                    p: "Dans le tableau, la marque de voisement (゛) et la marque de semi-voisement (゜) sont des caractères qui ont leur propre signal. Le traducteur envoie donc ガ comme カ et ゛, パ comme ハ et ゜, et à la relecture du Morse il joint un ゛ ou un ゜ au kana qui le précède. Unicode aussi décompose ガ en カ et la marque de voisement (décomposition canonique).",
                },
                { chart: "voiced" },
                {
                    p: "Les kana du tableau sont des katakana, et il n’a pas de petits kana (ッ ャ ュ ョ et autres). Le traducteur envoie les hiragana comme des katakana et les petits kana comme des kana de taille normale ; がっこう se relit donc ガツコウ.",
                },
                {
                    p: "Les kanji, le point `。` et le crochet ouvrant `「` ne figurent pas dans le tableau et apparaissent comme `#`. Les kanji doivent être écrits avec les kana de leur lecture.",
                },
                { h: "Japonais mêlé de lettres latines" },
                {
                    p: "Le tableau annexe 2 des Règles donne, parmi les abréviations réservées au service intérieur, ホレ (« 本文 », le texte) et ラタ (« 和文通報の終了又は訂正 », la fin d’un message en japonais, ou une correction), et précise qu’une abréviation surmontée d’un trait s’envoie en un seul signal. L’article 29 fait terminer un message en japonais par ラタ.",
                },
                {
                    p: "Le traducteur place donc ラタ `...-.` là où le texte passe des kana aux lettres latines, et ホレ `-..---` là où il revient aux kana, et à la lecture du Morse il change de tableau quand il les rencontre. Contrairement au signal du coréen, ce sont des signaux des Règles ; s’en servir pour changer d’écriture au sein d’un texte est une méthode propre au traducteur. Il n’ajoute pas ラタ à la fin d’un message.",
                },
                {
                    p: "Les Règles, dans leur version promulguée en 1950, avaient leur propre abréviation pour passer du texte japonais au texte européen et inversement, ツツ (「和欧文切替符号」). Les Règles en vigueur ne l’ont plus ; le traducteur emploie donc ラタ et ホレ, qu’elles ont.",
                },
                {
                    p: "Les chiffres, et les signes de ponctuation internationaux dont les signaux ne sont ceux d’aucun kana (, : ? ' - @), ne demandent pas de changement de tableau. Un signe de ponctuation qui partage son signal avec un kana ou un signe est envoyé après ラタ : le point international `.-.-.-` est 、 en japonais.",
                },
                {
                    p: "Les touches « Passer au latin » et « Passer aux kana », présentes lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux », insèrent ces signaux. Les touches des kana sont disposées dans l’ordre du syllabaire (gojūon).",
                },
                { h: "Durées" },
                {
                    p: "Les notes du tableau annexe 1 fixent les mêmes durées que la norme internationale : un trait vaut trois points ; l’espace entre les éléments d’un signal vaut un point, entre les signaux trois, entre les mots sept.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Règles d’exploitation des stations radioélectriques)",
                            by: "Règle n° 17 de 1950 de la Commission de réglementation des radiocommunications — e-Gov, recherche de textes de loi, Japon",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Article 12 ; tableau annexe 1, « 1 和文 » et ses notes ; tableau annexe 2, « 2 (2) abréviations réservées au service intérieur », ホレ et ラタ ; article 29, alinéa 3",
                        },
                        {
                            title: "官報 号外第126号 (Journal officiel, numéro extraordinaire 126, 30 novembre 1950)",
                            by: "Bureau d’impression, ministère des Finances — Collections numériques de la Bibliothèque nationale de la Diète",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "Les Règles telles que promulguées : l’abréviation ツツ, 「和欧文切替符号」, dans le tableau annexe 2 (p. 42). Le tableau 和文 du tableau annexe 1 (p. 32–33) est le même qu’aujourd’hui",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Consortium Unicode",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, décomposé en 30AB (カ) 3099 (marque de voisement)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chinois (simplifié)",
            summary: "Nombres à quatre chiffres — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Référence" },
                {
                    p: "Un télégramme chinois envoie les caractères han sous forme de nombres. Un livre de codes attribue à chaque caractère un nombre de quatre chiffres, et ces quatre chiffres sont envoyés à la place du caractère. Le n° 142 du Règlement télégraphique de l’UIT (Genève, 1958) permet d’exprimer entièrement le texte d’un télégramme en provenance ou à destination de la Chine par des groupes de quatre chiffres tirés du dictionnaire télégraphique officiel. Le traducteur convertit un caractère han en les quatre chiffres de son numéro et les envoie avec les signaux des chiffres de la norme internationale (UIT-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Les numéros sont ceux du 标准电码本 (修订本) (人民邮电出版社, 1983). Chaque case du livre contient un nombre de quatre chiffres et un caractère han. Les cases contiennent des formes simplifiées (电 7193, 报 1032), bien que certaines contiennent une forme non simplifiée, comme 並 (0017). Le tableau du traducteur compte 7 078 caractères.",
                },
                {
                    p: "Les quatre chiffres d’un caractère sont envoyés comme un mot à part, avec un espace entre mots avant et après. 电报 donne 7193 1032, soit en Morse les deux mots `--... .---- ----. ...--` et `.---- ----- ...-- ..---`.",
                },
                { h: "D’où viennent les numéros" },
                {
                    p: "Les numéros sont tirés de la propriété kMainlandTelegraph de la base de données des caractères han d’Unicode (Unihan, Unicode 18.0). C’est une propriété provisoire (Provisional), qui ne fait pas partie normative du standard Unicode. D’après la description d’Unicode (UAX #38), ses valeurs proviennent d’une table de conversion publiée en 1984, et elles ont été corrigées en 2018 d’après ce livre (document Unicode L2/18-096). Le traducteur a comparé, case par case, deux pages du livre reproduites dans ce document (0000–0099 et 3200–3299) avec son tableau, et les a trouvées identiques. Il n’a pas comparé le livre entier.",
                },
                { h: "Le livre de codes" },
                {
                    p: "Voici le tableau qu’utilise le traducteur. Il est replié par tranches de mille numéros ; une fois déplié, chaque tableau de cent numéros correspond à une page du livre. Les trois chiffres d’une ligne et le chiffre au-dessus d’une case forment le numéro de la case.",
                },
                { codebook: true },
                { h: "Ce que le traducteur a décidé" },
                {
                    list: [
                        "Relecture — un mot de quatre chiffres et rien d’autre se relit comme le caractère que le livre a à ce numéro, et reste en chiffres si le livre n’en a pas. Un nombre de quatre chiffres écrit dans le texte se relit lui aussi comme un caractère si le livre en a un à ce numéro : aucun des documents lus par le traducteur n’a de signal qui distingue un nombre du numéro d’un caractère.",
                        "Espaces à côté d’un caractère han — à la relecture, un caractère han est accolé à ce qui le précède et à ce qui le suit. Une espace écrite à côté de lui ne revient pas.",
                        "Lettres latines, chiffres et ponctuation — envoyés avec les signaux de la norme internationale. 。 part comme un point, 、 comme une virgule, et 「」 『』 comme des guillemets (tableau ci-dessous) ; ils se relisent comme les signes internationaux.",
                        "Caractères absents du livre — un caractère han sans numéro donne `#`. Les formes simplifiées et traditionnelles ne sont pas envoyées l’une à la place de l’autre. Si le texte contient des caractères que ce livre n’a pas et que le livre de « 繁體中文 » lit une plus grande partie du texte, la « Langue du code Morse » passe à celui-ci.",
                        "Texte en japonais ou en coréen — tant que la « Langue du code Morse » est le japonais ou le coréen, et si le texte contient des kana ou du hangul, les caractères han ne sont pas envoyés par ces numéros : ce sont aussi des caractères de ces langues.",
                        "Les codes de trois lettres et les chiffres abrégés — le livre donne aussi à chaque case un code de trois lettres latines, et les n°s 125–126 du Règlement télégraphique de l’UIT (1958) autorisaient des signaux abrégés pour les chiffres dans un télégramme composé uniquement de chiffres. Le traducteur n’emploie ni l’un ni l’autre : un caractère han part par son numéro de quatre chiffres, et un chiffre par les signaux du tableau ci-dessus.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Sources" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n° 142 — groupes de quatre chiffres dans les télégrammes en provenance ou à destination de la Chine ; art. 16, n°s 124–126 — chiffres et signaux abrégés des chiffres",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consortium Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — le numéro de chaque caractère",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consortium Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "La description de kMainlandTelegraph — propriété provisoire (Provisional), tirée d’une table de conversion de 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, document L2/18-096 du Comité technique d’Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Les valeurs corrigées d’après le livre, et des images de ses pages",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — notice du catalogue de la Bibliothèque nationale de la Diète, Japon",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "La notice du livre — qui l’a compilé, son éditeur et son année",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chinois (traditionnel)",
            summary: "Nombres à quatre chiffres — 電碼新編, 1976",
            blocks: [
                { h: "Référence" },
                {
                    p: "Un télégramme chinois envoie les caractères han sous forme de nombres. Un livre de codes attribue à chaque caractère un nombre de quatre chiffres, et ces quatre chiffres sont envoyés à la place du caractère. Le n° 142 du Règlement télégraphique de l’UIT (Genève, 1958) permet d’exprimer entièrement le texte d’un télégramme en provenance ou à destination de la Chine par des groupes de quatre chiffres tirés du dictionnaire télégraphique officiel. Le traducteur convertit un caractère han en les quatre chiffres de son numéro et les envoie avec les signaux des chiffres de la norme internationale (UIT-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Les numéros sont ceux du 電碼新編 (1976). C’est ainsi que les documents d’Unicode nomment le livre ; le traducteur n’a pas pu en établir l’éditeur. Chaque case du livre contient un nombre de quatre chiffres et un caractère han. Les cases contiennent des formes traditionnelles (電 7193, 報 1032). Le tableau du traducteur compte 9 026 caractères.",
                },
                {
                    p: "Les quatre chiffres d’un caractère sont envoyés comme un mot à part, avec un espace entre mots avant et après. 電報 donne 7193 1032, soit en Morse les deux mots `--... .---- ----. ...--` et `.---- ----- ...-- ..---`.",
                },
                { h: "D’où viennent les numéros" },
                {
                    p: "Les numéros sont tirés de la propriété kTaiwanTelegraph de la base de données des caractères han d’Unicode (Unihan, Unicode 18.0). C’est une propriété provisoire (Provisional), qui ne fait pas partie normative du standard Unicode. D’après la description d’Unicode (UAX #38), ses valeurs proviennent d’une table de conversion publiée en 1984, et elles ont été corrigées en 2018 d’après ce livre (document Unicode L2/18-289). Le traducteur a comparé, case par case, deux pages du livre reproduites dans ce document (0000–0099 et 3900–3999) avec son tableau, et les a trouvées identiques. Il n’a pas comparé le livre entier.",
                },
                { h: "Le livre de codes" },
                {
                    p: "Voici le tableau qu’utilise le traducteur. Il est replié par tranches de mille numéros ; une fois déplié, chaque tableau de cent numéros correspond à une page du livre. Les trois chiffres d’une ligne et le chiffre au-dessus d’une case forment le numéro de la case.",
                },
                { codebook: true },
                { h: "Ce que le traducteur a décidé" },
                {
                    list: [
                        "Relecture — un mot de quatre chiffres et rien d’autre se relit comme le caractère que le livre a à ce numéro, et reste en chiffres si le livre n’en a pas. Un nombre de quatre chiffres écrit dans le texte se relit lui aussi comme un caractère si le livre en a un à ce numéro : aucun des documents lus par le traducteur n’a de signal qui distingue un nombre du numéro d’un caractère.",
                        "Espaces à côté d’un caractère han — à la relecture, un caractère han est accolé à ce qui le précède et à ce qui le suit. Une espace écrite à côté de lui ne revient pas.",
                        "Lettres latines, chiffres et ponctuation — envoyés avec les signaux de la norme internationale. 。 part comme un point, 、 comme une virgule, et 「」 『』 comme des guillemets (tableau ci-dessous) ; ils se relisent comme les signes internationaux.",
                        "Les formes du livre et celles d’aujourd’hui — dans 61 cases, la forme imprimée par le livre n’est pas celle qu’on écrit aujourd’hui (爲 3634, 説 6141, 戸 2073 et d’autres). Ces cases se relisent sous la forme d’aujourd’hui (為, 說, 戶), et la forme du livre est envoyée par le même numéro. La forme d’aujourd’hui est le caractère que les tables de correspondance CNS 11643 donnent pour la case. Les cases 0066 et 2210 contiennent une autre forme d’un caractère qui a sa propre case (况 0400, 拼 2178) : elles se relisent comme ce caractère, qui est envoyé comme 0400 et 2178.",
                        "Caractères absents du livre — un caractère han sans numéro donne `#`. Les formes simplifiées et traditionnelles ne sont pas envoyées l’une à la place de l’autre. Si le texte contient des caractères que ce livre n’a pas et que le livre de « 简体中文 » lit une plus grande partie du texte, la « Langue du code Morse » passe à celui-ci.",
                        "Texte en japonais ou en coréen — tant que la « Langue du code Morse » est le japonais ou le coréen, et si le texte contient des kana ou du hangul, les caractères han ne sont pas envoyés par ces numéros : ce sont aussi des caractères de ces langues.",
                        "Les codes de trois lettres et les chiffres abrégés — le livre donne aussi à chaque case un code de trois lettres latines, et les n°s 125–126 du Règlement télégraphique de l’UIT (1958) autorisaient des signaux abrégés pour les chiffres dans un télégramme composé uniquement de chiffres. Le traducteur n’emploie ni l’un ni l’autre : un caractère han part par son numéro de quatre chiffres, et un chiffre par les signaux du tableau ci-dessus.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Sources" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n° 142 — groupes de quatre chiffres dans les télégrammes en provenance ou à destination de la Chine ; art. 16, n°s 124–126 — chiffres et signaux abrégés des chiffres",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consortium Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — le numéro de chaque caractère",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consortium Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "La description de kTaiwanTelegraph — propriété provisoire (Provisional), tirée d’une table de conversion de 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, document L2/18-289 du Comité technique d’Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Les valeurs corrigées d’après le livre, et des images de ses pages",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (ministère des Affaires numériques), 2026 — données ouvertes sous licence Open Government Data License, version 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "Les formes écrites aujourd’hui dans les cases 0000–7902 — 61 cases se relisent sous ces formes",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Russe",
            summary: "Guide de l’aviation civile de l’URSS (1974), annexe 4",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux cyrilliques suivent l’annexe 4, « Signaux du code Morse international », du guide des télécommunications aéronautiques internationales (Методические указания по вопросам международной авиационной электросвязи) que le ministère de l’Aviation civile de l’URSS a approuvé en 1973 et publié en 1974. Son tableau écrit chaque lettre russe à côté de la lettre latine qui a le même signal, et donne des signaux à 31 lettres russes.",
                },
                {
                    p: "Les signaux russes ont été alignés sur les signaux latins par une ordonnance impériale du 21 juin 1856. Elle faisait remplacer, à partir du 1er septembre de cette année-là, le tableau des signes télégraphiques par un nouveau tableau, dans lequel, dit-elle, les lettres russes identiques aux lettres latines sont représentées autant que possible par les mêmes signes. Les trente lettres que ce tableau et celui du guide ont en commun portent les mêmes signaux. Dans le tableau de 1856, `..-..` appartient à Ѣ, et il n’y a pas de Э.",
                },
                { chart: "letters" },
                {
                    p: "Nous n’avons trouvé aucun tableau des signaux cyrilliques dans les lois en vigueur en Russie. Les règles du radiosport du ministère des Sports de Russie (2022) définissent le code Morse comme des points et des traits conformes à UIT-R M.1677-1, et permettent d’écrire les radiogrammes en lettres latines ou cyrilliques, mais ne donnent pas de tableau pour le cyrillique. Les lettres suivent donc le tableau du guide.",
                },
                {
                    p: "Les signaux des lettres russes sont ceux des lettres latines. `.--` est W dans le code international et В en russe. Pour reconvertir le Morse en texte, choisissez donc la langue de lecture dans « Langue du code Morse ».",
                },
                { h: "Lettres absentes du tableau — Ё et Ъ" },
                {
                    p: "Le tableau du guide n’a ni Ё ni Ъ. Le traducteur envoie Ё avec le signal de Е, et à la relecture écrit Е. C’est un choix propre au traducteur.",
                },
                {
                    p: "Le tableau de 1856 n’a pas non plus de Ъ. Un manuel de la marine soviétique publié par la maison d’édition des forces armées, « Наблюдение и связь на военном корабле » (observation et communication à bord d’un navire de guerre, 1949), et le manuel TM 11-459 du département de la Guerre des États-Unis (1943) écrivent tous deux Ъ `.--.-.` dans leurs tableaux du Morse russe, et le traducteur les suit. Ce signal est @ dans le code international ; en russe, @ est donc envoyé après un changement de tableau.",
                },
                { h: "Chiffres et ponctuation" },
                {
                    p: "Les chiffres sont les chiffres internationaux. Le tableau du guide écrit le point `......`, la virgule `.-.-.-`, le point d’exclamation `--..--`, les parenthèses `-.--.-` et le point-virgule `-.-.-.`, et indique que ces cinq signes sont « utilisés uniquement en URSS ». Cette virgule est le point international, et ce point d’exclamation la virgule internationale.",
                },
                {
                    p: "Le traducteur envoie la ponctuation telle que la donne la norme internationale (UIT-R M.1677-1), parce que les règles actuelles du radiosport définissent le code Morse par cette norme. `.-.-.-` est donc un point en russe aussi.",
                },
                { h: "Russe mêlé de lettres latines" },
                {
                    p: "Aucun des documents que nous avons lus n’a de signal pour passer des lettres russes aux lettres latines dans un même message. Le traducteur fait comme pour le coréen : il place `-.-.-` là où le texte passe du cyrillique aux lettres latines ou inversement, et à la lecture du Morse il change de tableau à ce signal. C’est le signal de commencement de la norme internationale, et ce n’est une lettre d’aucun des deux tableaux. C’est une méthode propre au traducteur. Les chiffres et la ponctuation ne demandent pas de changement de tableau.",
                },
                {
                    p: "Les touches « Passer au latin » et « Passer au cyrillique », présentes lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux », insèrent ce signal. Les touches des lettres russes sont disposées comme sur un clavier russe (ЙЦУКЕН).",
                },
                { h: "Durées" },
                {
                    p: "La règle 18.1.2.4 des règles du radiosport fixe les mêmes durées que la norme internationale : points et traits sont dans le rapport de 1 à 3 ; l’espace à l’intérieur d’un signal vaut un point, entre les signaux trois, entre les mots sept.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministère de l’Aviation civile de l’URSS, 1974 — numérisation sur Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Annexe 4, « Сигналы международного кода Морзе » (p. 94) — 31 lettres russes, et la ponctuation « utilisée uniquement en URSS »",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Collection complète des lois de l’Empire russe, 2e série, t. 31, 1re partie)",
                            by: "Empire russe, 1856 — bibliothèque électronique de la Bibliothèque historique publique d’État de Russie",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "N° 30631 du 21 juin 1856, « О введении в Русской телеграфной азбуке единообразных знаков с иностранною » (p. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (même volume, 2e partie)",
                            by: "Empire russe, 1856 — bibliothèque électronique de la Bibliothèque historique publique d’État de Russie",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "Le tableau du n° 30631, « Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук » (p. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Règles du radiosport)",
                            by: "Arrêté du ministère des Sports de Russie n° 230 du 28 mars 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, définition du code Morse ; 18.1.2.4, durées ; 18.2.4.29, radiogrammes en cyrillique",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Département de la Guerre des États-Unis, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Annexe VII, 2 « Russian Morse characters » (p. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3e éd.)",
                            by: "S. N. Arkhipov — Maison d’édition militaire du ministère des Forces armées de l’URSS, 1949 — numérisation sur Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Annexe II, « Азбука Морзе » (p. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Arabe",
            summary: "Manuel TM 11-459 du département de la Guerre des États-Unis (1943)",
            blocks: [
                { h: "Référence" },
                {
                    p: "Nous n’avons trouvé aucun tableau de Morse arabe dans les lois, règlements ou normes des États arabes, ni dans les documents de l’Union internationale des télécommunications (UIT). UIT-R M.1677-1 ne contient que des lettres latines, y compris dans son édition arabe. Les signaux arabes suivent donc l’annexe VII, 3 « Arabic Morse characters », du manuel TM 11-459, « Instructions for Learning International Morse Characters », que le département de la Guerre des États-Unis a publié en 1943.",
                },
                {
                    p: "Ce tableau est le même dessin, jusqu’à la forme de ses lettres tracées à la main, que celui de l’article de W. H. Worrell « The Arabic Telegraphic Alphabet » paru dans QST, la revue de l’American Radio Relay League (ARRL), en janvier 1943 — deux impressions d’un même tableau, et non deux tableaux qui se confirment l’un l’autre. L’article dit que le tableau provient du télégraphiste d’un bureau télégraphique de Haute-Égypte, au printemps 1936. Ce n’est pas un tableau vérifié d’après un document d’un État arabe.",
                },
                {
                    p: "En dehors de ce tableau, un article du linguiste A. N. Tucker dans la revue Bantu Studies, en mars 1936, donne les signaux de huit lettres — ا ء ي خ ط ث ص ض — comme exemple du « système de transmission de l’arabe en Égypte et au Soudan ». Les huit sont identiques à ceux de ce tableau. C’est un article de revue savante, et non un règlement ni un manuel.",
                },
                { chart: "letters" },
                {
                    p: "Le tableau donne des signaux aux 28 lettres arabes et à la hamza ء. Toutes sauf ز `---.`, ش `----` et ع `.-.-` partagent leurs signaux avec des lettres internationales. `.-` est A dans le code international et ا en arabe. Pour reconvertir le Morse en texte, choisissez donc la langue de lecture dans « Langue du code Morse ».",
                },
                { p: "Le tableau imprime la lettre de y, ī sous la forme ى. Le traducteur l’écrit ي." },
                {
                    p: "Dans la case de `...-`, les deux impressions dessinent la lettre comme ص, sans point, avec ḍ en lettres latines à côté. QST l’a corrigé en mars 1943 : la lettre devait porter un point au-dessus, perdu quelque part avant l’impression. Le manuel imprime ce point sur le d à côté de la lettre, et non sur la lettre arabe. Le traducteur écrit donc cette case ض — comme le fait l’article de Tucker pour `...-`.",
                },
                { h: "Lettres absentes du tableau" },
                {
                    p: "Le tableau n’a pas de ة, pas de lettres portant une hamza (أ إ آ ؤ ئ), ni de ى final. Le traducteur envoie chacune comme la lettre sur laquelle elle s’écrit : ة comme ه, أ إ آ comme ا, ؤ comme و, ئ et ى comme ي. La relecture écrit cette lettre. C’est un choix propre au traducteur.",
                },
                { chart: "sentAs" },
                {
                    p: "Les signes de voyelles brèves (ـَ ـُ ـِ et autres) et le trait d’allongement ـ ne sont pas envoyés. L’article de QST dit que les voyelles brèves, bien que nécessaires au sens, sont omises parce qu’un lecteur de la langue les restitue d’après le contexte.",
                },
                { h: "Chiffres et ponctuation" },
                {
                    p: "Aucun des deux documents ne traite des chiffres ni de la ponctuation. Le traducteur les envoie tels que les donne la norme internationale (UIT-R M.1677-1). Les chiffres arabes orientaux (٠ … ٩) sont envoyés avec les signaux de 0 … 9 et se relisent 0 … 9. La virgule arabe ، et le point d’interrogation arabe ؟ sont envoyés comme la virgule et le point d’interrogation internationaux, et se relisent , et ?. ؛, que le code international n’a pas, apparaît comme `#`. C’est un choix propre au traducteur.",
                },
                { chart: "figures" },
                { h: "Arabe mêlé de lettres latines" },
                {
                    p: "Aucun des deux documents n’a de signal pour passer des lettres arabes aux lettres latines dans un même message. L’article de QST dit que les télégrammes en arabe sont envoyés dans le code arabe et ceux en langues européennes dans le code international : un seul code par télégramme.",
                },
                {
                    p: "Le traducteur fait comme pour le coréen et le russe : il place `-.-.-` là où le texte passe des lettres arabes aux lettres latines ou inversement, et à la lecture du Morse il change de tableau à ce signal. C’est le signal de commencement de la norme internationale, et ce n’est une lettre d’aucun des deux tableaux. C’est une méthode propre au traducteur. Les chiffres et la ponctuation ne demandent pas de changement de tableau.",
                },
                {
                    p: "Les touches « Passer au latin » et « Passer à l’arabe », présentes lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux », insèrent ce signal. Les touches des lettres arabes sont disposées comme sur un clavier arabe.",
                },
                { h: "Durées" },
                {
                    p: "Aucun des deux documents ne fixe de durées propres à l’arabe. Le traducteur emploie celles de la norme internationale.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Département de la Guerre des États-Unis, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Annexe VII, 3 « Arabic Morse characters » (p. 72)",
                        },
                        {
                            title: "QST, janvier 1943",
                            by: "American Radio Relay League (ARRL) — numérisation sur Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, « The Arabic Telegraphic Alphabet » (p. 34), et la note sur l’auteur en p. 16 — l’origine du tableau, les voyelles brèves, les télégrammes en arabe et en langues européennes",
                        },
                        {
                            title: "QST, mars 1943",
                            by: "American Radio Relay League (ARRL) — numérisation sur Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "« Feed Back » (p. 90) — le point manquant sur la lettre de ḍ dans le tableau de janvier",
                        },
                        {
                            title: "Bantu Studies, vol. 10, n° 1 (mars 1936)",
                            by: "A. N. Tucker, « African Alphabets and the Telegraph Problem » — article d’une revue savante, numérisation sur Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "p. 67–68 — huit lettres du système de transmission de l’arabe en Égypte et au Soudan",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Union internationale des télécommunications (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Lettres latines, chiffres et ponctuation uniquement, édition arabe comprise",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Thaï",
            summary: "Marine royale thaïlandaise, manuel des procédures de communication navale (2012)",
            blocks: [
                { h: "Référence" },
                {
                    p: "Nous n’avons trouvé aucun tableau de Morse thaï dans les lois de la Thaïlande ni dans les documents de son autorité de régulation des télécommunications (NBTC). Les signaux thaïs suivent donc le point 203.2, « สัญญาณมอร์สไทย » (Morse thaï), du manuel « หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี » (procédures de communication navale), publié en 2012 par le département des communications navales et des technologies de l’information de la Marine royale thaïlandaise. Le département écrit que le Morse thaï est en usage officiel depuis le 1er novembre 1912. Nous n’avons pas trouvé le tableau publié à l’origine à cette date.",
                },
                {
                    p: "Le même tableau figure dans un manuel de la direction des communications et de l’électronique de l’Armée de l’air royale thaïlandaise, « ตำราวิชาปฏิบัติการสื่อสาร » (pratique des communications, 2024), et dans le volume 7 de « สารานุกรมไทยสำหรับเยาวชนฯ », l’encyclopédie thaïe pour la jeunesse réalisée sur ordre royal. Les trois concordent pour toutes les consonnes et voyelles. Ils diffèrent dans quelques cases des marques de ton et des signes. Le traducteur suit le manuel de la Marine, et dans une case où les deux autres impriment tous deux autre chose, il suit ces deux-là. Chacune de ces cases est signalée ci-dessous.",
                },
                { chart: "consonants" },
                {
                    p: "Le tableau place les consonnes d’un même son, comme ค et ฆ, dans une même case avec un seul signal : ค ฆ sont `-.-`, ส ศ ษ sont `...`. La relecture écrit la première lettre de la case : ฆ revient comme ค, ศ et ษ comme ส. Écrire la première lettre est un choix propre au traducteur.",
                },
                {
                    p: "Beaucoup de signaux thaïs sont aussi des signaux de lettres internationales. `--.` est G dans le code international et ก en thaï. Pour reconvertir le Morse en texte, choisissez donc la langue de lecture dans « Langue du code Morse ».",
                },
                { h: "Voyelles, marques de ton et signes" },
                {
                    p: "Le tableau donne aussi un signal à chaque signe de voyelle, marque de ton et autre signe. Il ne dit pas dans quel ordre envoyer les signes d’une même syllabe. Le traducteur les envoie dans l’ordre où ils s’écrivent : ที่ comme ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ et ไ partagent une case et `.-..-`. La relecture écrit ใ." },
                { chart: "tones" },
                {
                    p: "Le tableau donne à ั้ (ไม้ทั้ง, les deux marques de ทั้ง) un signal propre, `.---.` ; le traducteur envoie donc ั suivi de ้ en ce seul signal. Le manuel de l’Armée de l’air imprime cette case `.----`, qui est son propre chiffre 1. Le tableau de l’encyclopédie concorde avec le manuel de la Marine.",
                },
                {
                    p: "Le manuel de la Marine donne à ็ (ไม้ไต่คู้) le signal de แ, `.-.-`. Le manuel de l’Armée de l’air lui donne `---..`, et une note sous le tableau de l’encyclopédie dit que ไม้ตรี emploie le chiffre 7 et ไม้ไต่คู้ le chiffre 8 ; `---..` est le signal du chiffre 8. Le manuel de la Marine imprime aussi par erreur F `-.` et U `--.-` dans le tableau international de la même section. Le traducteur tient donc cette case elle aussi pour une coquille et envoie ็ comme `---..`.",
                },
                {
                    p: "๊ a `--...`, le signal du chiffre 7, et ็ a `---..`, le signal du chiffre 8. ๊ ne vient que juste après une consonne ou un signe de voyelle placé au-dessus ou au-dessous d’elle, et ็ que juste après une consonne. Le traducteur lit `--...` à cette place comme ๊ et `---..` comme ็, et les lit partout ailleurs comme 7 et 8. Un chiffre 7 ou 8 à une telle place est envoyé après un passage aux lettres latines. Les distinguer ainsi est un choix propre au traducteur.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ a lui aussi un signal propre et s’envoie en un seul signal. Le manuel de la Marine donne ๆ `-.---` et ฯลฯ `---.-` ; le manuel de l’Armée de l’air les inverse. Le tableau de l’encyclopédie donne ๆ `---.-`, comme le manuel de l’Armée de l’air ; le traducteur envoie donc ๆ comme `---.-` et ฯลฯ comme `-.---`. Les guillemets sont un signe du tableau, avec le même signal que les guillemets internationaux.",
                },
                { h: "Lettres absentes du tableau" },
                {
                    p: "Le tableau n’a ni ฃ ni ฅ, qui ne s’écrivent plus, ni le ๅ de ฤๅ. Le traducteur les envoie comme les lettres de même son : ฃ comme ข, ฅ comme ค, ๅ comme า. C’est un choix propre au traducteur.",
                },
                { chart: "sentAs" },
                {
                    p: "Le tableau place ฤ, ฤา, ฦ et ฦา dans une même case avec un seul signal, `.-.--`. Envoyé en ce seul signal, ฤา se relirait ฤ ; le traducteur envoie donc ฤา comme ฤ et า. ฦ revient comme ฤ. Les signes servant à écrire le pali et le sanskrit, comme ฺ et ํ, ainsi que ฿, ne figurent pas dans le tableau et apparaissent comme `#`.",
                },
                { h: "Chiffres et ponctuation" },
                {
                    p: "Le manuel dit que les chiffres sont les chiffres internationaux (2.5). Les chiffres thaïs (๐ … ๙) sont envoyés avec les signaux de 0 … 9 et se relisent 0 … 9. C’est un choix propre au traducteur.",
                },
                { chart: "figures" },
                {
                    p: "Le reste de la ponctuation est celui de la norme internationale (UIT-R M.1677-1). / ( = +, dont les signaux sont ceux de lettres ou de signes thaïs, sont envoyés après un passage aux lettres latines.",
                },
                { h: "Thaï mêlé de lettres latines" },
                {
                    p: "La section 2.7 du manuel, « envoi d’un message en langues mêlées », fait envoyer « EG EG » avant un texte en lettres latines et « ท ท » avant un texte en thaï, sans « ท ท » avant la première lettre d’un message qui commence en thaï. Le traducteur emploie ces signaux : il les place là où le texte passe du thaï aux lettres latines ou inversement, et à la lecture du Morse il change de tableau quand il les rencontre. « EG EG » n’est lu comme un signal que pendant la lecture du thaï, et « ท ท » que pendant la lecture du code international ; de l’autre côté, ce sont des lettres. Les chiffres, et la ponctuation dont aucune lettre thaïe n’a le signal, ne demandent pas de changement de tableau.",
                },
                {
                    p: "Le manuel réserve cela aux textes des messages, et aux communications propres à la Marine royale thaïlandaise. L’employer pour tout texte est un choix propre au traducteur. Le manuel ne fixe pas l’espace entre les deux groupes de « EG EG » ou de « ท ท » ; le traducteur les sépare d’un espace entre lettres : `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "Les touches « Passer au latin » et « Passer au thaï », présentes lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux », insèrent ces signaux. Les touches thaïes présentent les consonnes dans l’ordre ก … ฮ, avec en dessous les signes de voyelle, les marques de ton et les signes : un clavier thaï répartit les consonnes sur deux niveaux.",
                },
                { h: "Durées et espaces" },
                {
                    p: "Le manuel dit qu’il ne fixe pas les durées et les espaces du Morse thaï (2.8.1). Le traducteur emploie ceux de la norme internationale.",
                },
                {
                    p: "Là où des mots ou des phrases doivent être séparés, le manuel fait envoyer le signe d’espace `.--.--` (2.8.2). Le traducteur envoie une espace entre des mots thaïs sous la forme de ce signe, et à la lecture du Morse il lit aussi bien ce signe qu’un espace entre mots comme une espace. La touche ␣, présente lorsque « Contenu des touches » est réglé sur « Par caractère » ou « Les deux », insère ce signe.",
                },
                {
                    p: "Le manuel de l’Armée de l’air imprime le signe d’espace `.-..--`, à un élément près de celui de la Marine. Nous n’avons trouvé aucun troisième document pour trancher. Le traducteur envoie celui de la Marine, et à la lecture du Morse il lit les deux comme une espace.",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Marine royale thaïlandaise, département des communications navales et des technologies de l’information, 2012 — site du commandement de l’entraînement de la flotte de la Marine",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 « สัญญาณมอร์สสากล และสัญญาณมอร์สไทย » (p. 39–42) : le tableau, les chiffres, les messages mêlés, les durées, le signe d’espace",
                        },
                        {
                            title: "ยุคแรก (La première époque)",
                            by: "Marine royale thaïlandaise, département des communications navales et des technologies de l’information",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Morse thaï en usage officiel depuis le 1er novembre 1912 (ère bouddhique 2455)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Armée de l’air royale thaïlandaise, direction des communications et de l’électronique, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "« ประมวลสัญญาณมอร์สไทย » (p. 27–29) : les signaux de ็, ั้, ๆ, ฯลฯ et le signe d’espace",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Fondation de l’encyclopédie thaïe pour la jeunesse — une encyclopédie réalisée sur ordre royal, et non un règlement ni un manuel",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "« โทรคมนาคม (ภาคแรก) », p. 269 : le tableau « รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455 » et sa note — les signaux de ั้ et ๆ, et ไม้ไต่คู้ comme le chiffre 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "Union internationale des télécommunications (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Chiffres et ponctuation",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Espagnol",
            summary: "Règlement télégraphique de l’UIT (1958), n° 131",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres espagnoles absentes de la norme internationale (UIT-R M.1677-1) — Á, Ñ, Ü et CH — suivent le n° 131 du Règlement télégraphique de l’Union internationale des télécommunications (UIT) (Genève, 1958). É et les autres lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale. Nous n’avons trouvé aucun tableau de lettres Morse dans les lois de l’Espagne.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Parmi elles, le traducteur place les lettres espagnoles Á, Ñ, Ü et CH dans le tableau espagnol. Le n° 131 donne un seul signal à á et å ; lu en espagnol, `.--.-` est Á.",
                },
                CH,
                { h: "Lettres absentes du tableau" },
                {
                    p: "Í, Ó et Ú n’ont pas de signal ; elles sont envoyées comme I, O et U, sans leurs diacritiques, et se relisent ainsi.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ et ¡ ne sont pas envoyés : aucun tableau ne les a, et le ? ou le ! en fin de phrase dit la même chose. C’est un choix propre au traducteur. Le ! lui-même, que la norme internationale n’a pas, apparaît comme `#` dans la zone du code Morse.",
                },
                { h: "Sources" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Français",
            summary: "Ministère polonais des Affaires militaires, instruction sur le Morse (1928), alphabet français",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres françaises absentes de la norme internationale (UIT-R M.1677-1), À et Ç, suivent le § 6 de « Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a » (Instruction pour l’entraînement à l’émission et à la réception des signes Morse, Łącz. 59), publiée en 1928 par le ministère polonais des Affaires militaires. Son tableau met côte à côte les alphabets polonais, français, allemand et russe ; la colonne « alphabet français » (Alfabet francuski) donne à et â `.--.-`, ç `-.-..`, ch `----`, et é, è et ê `..-..`.",
                },
                {
                    p: "Nous n’avons trouvé aucun document de l’État français qui donne des signaux à À et à Ç ; le traducteur emploie donc celui d’un autre gouvernement. Deux manuels de l’éditeur militaire français Charles-Lavauzelle donnent les mêmes signaux : le « Manuel du gradé du génie » (1931) a ç `-.-..` et, sur une même ligne, é è ê `..-..` ; le « Manuel du personnel des transmissions des corps de troupe » des capitaines Robert et Dain (1935) a à `.--.-`, ç `-.-..` et é `..-..`. Aucun des deux n’a été publié par le ministère de la Guerre français. Nous n’avons trouvé aucun règlement sur les signaux de l’Armée française qui puisse être consulté.",
                },
                {
                    p: "Ce sont les signaux qu’employait l’Armée française entre les deux guerres mondiales, et non un tableau vérifié d’après une règle en vigueur. Les règles des télégrammes ne les ont pas : les tableaux de lettres du Règlement télégraphique international (1928, 1958) n’ont ni à ni ç.",
                },
                { chart: "letters" },
                {
                    p: "L’instruction place à et â dans une même case, et é, è et ê dans une autre. Le traducteur envoie Â avec le signal de À, et È et Ê avec le signal de É, et les relit comme la première lettre de la case, À et É : TRÈS revient comme TRÉS. Relire la première lettre est un choix propre au traducteur.",
                },
                {
                    p: "Ü `..--` ne figure pas dans la colonne française de l’instruction. C’est l’une des lettres que le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958) permet d’employer « dans les relations entre les pays qui les admettent », et les deux manuels français l’ont. Le français l’écrit ; elle est donc dans le tableau. Les ä et ö des manuels ne sont pas des lettres françaises et sont laissés de côté.",
                },
                {
                    p: "Le signal de À, `.--.-`, est celui des lettres facultatives Á et Å de l’UIT, et le signal de Ç, `-.-..`, celui du Ć polonais. Pour reconvertir le Morse en texte, choisissez donc la langue de lecture dans « Langue du code Morse ». Les chiffres, la ponctuation et les durées sont ceux de la norme internationale (UIT-R M.1677-1). Une partie de la ponctuation des manuels n’est pas celle de la norme actuelle — le point y est `......` — et n’est pas employée.",
                },
                CH,
                { h: "Lettres absentes du tableau" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û et Ÿ n’ont pas de signal ; elles sont envoyées sans leurs diacritiques, et Œ comme OE, et se relisent ainsi.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Ministère polonais des Affaires militaires (Ministerstwo Spraw Wojskowych), Varsovie, 1928 — approuvée pour l’usage officiel par le second vice-ministre, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 « Znaki Morse'a wg. kolejności alfabetycznej » (p. 6–7) — la colonne « Alfabet francuski »",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — manuel d’un éditeur militaire français, numérisation sur Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "« Suppléments. I. Signaux Morse. 1° Alphabet Morse » (p. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitaine Robert et capitaine Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — manuel d’un éditeur militaire français, numérisation sur Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "« 1re partie. Étude du Morse. 4° Lettres avec accent ou signe » (p. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Portugais",
            summary: "Règlement télégraphique de l’UIT (1958), n° 131",
            blocks: [
                { h: "Référence" },
                {
                    p: "Le signal de la lettre portugaise absente de la norme internationale (UIT-R M.1677-1), Á, suit le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958). Le Portugal a publié ce règlement en portugais par le décret n° 43:367 de 1960, avec le même tableau en son n° 131. É et les autres lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Parmi elles, le traducteur place la lettre portugaise Á dans le tableau portugais. Le n° 131 donne un seul signal à á et å ; lu en portugais, `.--.-` est Á.",
                },
                { h: "Lettres absentes du tableau" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ et Ú n’ont pas de signal ; elles sont envoyées sans leurs diacritiques, et se relisent ainsi. Nous n’avons trouvé de signaux pour elles ni dans les lois en vigueur au Portugal ni dans celles en vigueur au Brésil.",
                },
                { chart: "sentAs" },
                {
                    p: "Le règlement télégraphique brésilien de 1901 (décret n° 4.053, art. 138) donnait, sous les lettres du code international, deux lettres de plus « dans le service intérieur » : ç `-.-..` et ão `..-.-`. Les règlements ultérieurs ne les ont pas. Le règlement des services postaux et des télécommunications de 1951 (décret n° 29.151, art. 161 ; abrogé en 1979) énumère les lettres d’un télégramme de A à Z et fait omettre les accents des lettres que l’appareil ne peut pas reproduire. Le règlement télégraphique portugais de 1922 (décret n° 8:069, art. 195) n’admet que les signaux autorisés pour le service international, sans substitution ni modification. Le traducteur laisse donc de côté les signaux de 1901, et envoie Ç comme C et Ã comme A.",
                },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Ministère portugais des Communications, Diário do Governo, 30 novembre 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "N° 131 (p. 2628) — lettres et signaux entre les pays qui les admettent",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Décret du président du Brésil — portail législatif du Sénat fédéral. Le tableau a été lu sur la numérisation de la « Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901 », partie II, p. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — les signaux de l’appareil Morse ; « No serviço interior tem mais », ç et ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Ministère portugais du Commerce et des Communications, Diário do Govêrno, série I, n° 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195 (p. 280) — seulement les signaux autorisés pour le service international, sans substitution ni modification",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Allemand",
            summary: "Règlement télégraphique de l’UIT (1958), n° 131",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres allemandes absentes de la norme internationale (UIT-R M.1677-1) — Ä, Ö, Ü et CH — suivent le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958). Les autres lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale. Nous n’avons trouvé aucun tableau de lettres Morse dans les lois de l’Allemagne.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Parmi elles, le traducteur place les lettres allemandes Ä, Ö, Ü et CH dans le tableau allemand. Æ et Ø sont envoyés avec les signaux de Ä et Ö, que le n° 131 leur donne, et se relisent Ä et Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Aucun des documents sur le Morse que nous avons lus n’a de signal pour ß. Les règles officielles de l’orthographe allemande (« Amtliches Regelwerk der deutschen Rechtschreibung », 2024), § 25 E2, disent : si ß n’est pas disponible, écrire ss. Le traducteur suit cette règle : il envoie ß comme deux s et le relit SS. Que SS puisse s’écrire en majuscules figure en E3 des mêmes règles.",
                },
                { chart: "sentAs" },
                { h: "Lettres absentes du tableau" },
                {
                    p: "Les lettres à diacritiques absentes du tableau allemand, comme Á et Ñ, sont envoyées sans leurs diacritiques.",
                },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Conseil pour l’orthographe allemande (Rat für deutsche Rechtschreibung) — exemplaire du ministère de l’Éducation de Basse-Saxe",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss si ß n’est pas disponible ; E3, SS en majuscules",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polonais",
            summary: "Ministère polonais des Postes et Télégraphes, ordonnance de 1919",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres polonaises Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż et Ź suivent l’ordonnance du ministère polonais des Postes et Télégraphes du 12 septembre 1919, « Supplément à l’alphabet télégraphique pour les appareils Morse » (n° 22515/265/VIII). Constatant que l’alphabet Morse du règlement télégraphique international ne comprenait pas ces neuf lettres polonaises, ce qui déformait les mots des télégrammes, l’ordonnance faisait employer leurs signaux dans les télégrammes intérieurs. Les télégrammes polonais à destination de l’étranger devaient toujours être envoyés dans l’alphabet international.",
                },
                { chart: "letters" },
                {
                    p: "Le manuel de télégraphie de W. Jasiński, publié par la direction des Postes et Télégraphes de Varsovie vers 1929, cite l’ordonnance et imprime un « alphabet polono-latin des signes télégraphiques Morse (37) » : les lettres internationales, ces neuf lettres, ainsi que CH et Ü, avec Ą et Ä, Ę et É, Ó et Ö écrites chaque fois à une même place. Le tableau polonais du traducteur suit ces 37 signes : Ä, É et Ö sont envoyées avec les signaux de Ą, Ę et Ó, et se relisent Ą, Ę et Ó.",
                },
                {
                    p: "Les signaux de Ą, Ń et Ó sont ceux des lettres facultatives Ä, Ñ et Ö de l’UIT, et celui de Ę est celui du É international. Ć, Ł, Ś, Ż et Ź ont des signaux qu’aucun autre tableau n’a. Pour reconvertir le Morse en texte, choisissez donc la langue de lecture dans « Langue du code Morse ». Les chiffres, la ponctuation et les durées sont ceux de la norme internationale (UIT-R M.1677-1).",
                },
                CH,
                { h: "Lettres absentes du tableau" },
                {
                    p: "Chaque lettre polonaise a un signal. Les lettres à diacritiques d’autres langues absentes du tableau polonais, comme Á et Ñ, sont envoyées sans leurs diacritiques.",
                },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Ministère polonais des Postes et Télégraphes, 12 septembre 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 n° 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Point 4 (p. 7) — les signaux des neuf lettres, pour le trafic intérieur",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, direction des Postes et Télégraphes de Varsovie, vers 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "p. 7, l’ordonnance de 1919 ; p. 9, « Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk) »",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Néerlandais",
            summary: "Règlement télégraphique de l’UIT (1958), n° 131",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres néerlandaises absentes de la norme internationale (UIT-R M.1677-1) — Ä, Ö et Ü — suivent le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958). Les Pays-Bas ont publié ce règlement dans l’original français et dans une traduction néerlandaise dans leur recueil des traités (Tractatenblad) 1959 n° 190, avec le même tableau en son n° 131. É et les autres lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Parmi elles, le traducteur place Ä, Ö et Ü dans le tableau néerlandais. Æ et Ø sont envoyés avec les signaux de Ä et Ö, que le n° 131 leur donne, et se relisent Ä et Ö.",
                },
                { h: "Lettres absentes du tableau" },
                {
                    p: "Ë et Ï n’ont pas de signal ; elles sont envoyées comme E et I, sans leurs diacritiques, et se relisent ainsi. Il en va de même pour d’autres lettres accentuées, comme È et Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Royaume des Pays-Bas, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "N° 131 (p. 211) — l’original français et la traduction néerlandaise",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Suédois",
            summary: "Règlement télégraphique de l’UIT (1958), n° 131",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres suédoises Å, Ä et Ö suivent le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958). É et les autres lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale (UIT-R M.1677-1). Nous n’avons trouvé aucun tableau de lettres Morse dans les lois de la Suède.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Parmi elles, le traducteur place Å, Ä et Ö dans le tableau suédois. Le n° 131 donne un seul signal à á et å ; lu en suédois, `.--.-` est Å. Æ et Ø sont envoyés avec les signaux de Ä et Ö, que le n° 131 leur donne, et se relisent Ä et Ö.",
                },
                { h: "Lettres absentes du tableau" },
                {
                    p: "Chaque lettre suédoise a un signal. Les lettres à diacritiques absentes du tableau suédois, comme Á et Ü, sont envoyées sans leurs diacritiques.",
                },
                PLAIN,
                { h: "Sources" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turc",
            summary:
                "Règlement télégraphique de l’UIT (1958), n° 131 ; module du ministère turc de l’Éducation nationale (2012)",
            blocks: [
                { h: "Référence" },
                {
                    p: "Les signaux des lettres turques Ö et Ü suivent le n° 131 du Règlement télégraphique de l’UIT (Genève, 1958). La Türkiye a publié ce règlement dans son journal officiel (Resmî Gazete) n° 12163 du 29 novembre 1965, en turc à côté du texte français, avec le même tableau en son n° 131. Les autres lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale (UIT-R M.1677-1).",
                },
                {
                    p: "Le signal de Ş, `----`, suit « Mors Kodlu Haberleşme » (Communication en code Morse, 2012), un module pour les lycées professionnels du ministère de l’Éducation nationale de la Türkiye (MEB). Le module dit que les pays ont ajouté à l’alphabet Morse des lettres de leur propre alphabet pour leur trafic local, et qu’en Türkiye des lettres comme Ş, Ö et Ü ont été ajoutées. Le tableau de sa figure 1.2 donne Ş `----`, Ö `---.` et Ü `..--`. « Haberleşme Teknikleri » (Techniques de communication, 2015), du même ministère, a la même figure. La figure ne dit pas d’où vient son tableau. Nous n’avons trouvé aucun signal pour Ş dans les lois de la Türkiye ni dans son journal officiel.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Parmi elles, le traducteur place Ö et Ü dans le tableau turc. Ø est envoyé avec le signal de Ö, que le n° 131 lui donne, et se relit Ö.",
                },
                {
                    p: "`----` est le signal de CH au n° 131, et le tableau du journal officiel de la Türkiye l’a sous la forme ch. Le turc n’écrit pas ch. Lu en turc, `----` est Ş.",
                },
                { h: "Lettres absentes du tableau" },
                {
                    p: "Ç et Ğ n’ont pas de signal ; elles sont envoyées comme C et G, sans leurs diacritiques, et se relisent ainsi. Le tableau du ministère n’a pas non plus de ligne pour Ç, Ğ ou İ. Le ı sans point est envoyé avec le signal de I, `..`. En turc, la majuscule de ı est I et la majuscule de i est İ ; toutes deux sont envoyées comme `..` et se relisent I. C’est un choix propre au traducteur.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Sources" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Journal officiel de la Türkiye — le décret (Kararname) approuvant les règlements télégraphique et téléphonique annexés à la Convention internationale des télécommunications",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "N° 131 (p. 11) — lettres et signaux entre les pays qui les admettent, en turc à côté du texte français",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Ministère turc de l’Éducation nationale (Millî Eğitim Bakanlığı), Ankara, 2012 — module pour les lycées professionnels",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "p. 5, « ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir » ; p. 6, figure 1.2 « Mors alfabesi »",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Ministère turc de l’Éducation nationale (Millî Eğitim Bakanlığı), Ankara, 2015 — module pour les lycées professionnels",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figure 2.2 « Mors alfabesi » — le même tableau",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamien",
            summary:
                "Orthographe télégraphique — décret n° 44-CP (1961) du Conseil de gouvernement du Vietnam, article 30",
            blocks: [
                { h: "Référence" },
                {
                    p: "Nous n’avons trouvé aucun document qui fixe un tableau Morse pour le vietnamien. Les règlements télégraphiques du Vietnam faisaient écrire, dans un télégramme qui n’écrit pas ses signes diacritiques, les lettres à diacritiques et les marques de ton au moyen des lettres A à Z. Le traducteur appelle cette façon d’écrire l’orthographe télégraphique. Il transcrit les lettres vietnamiennes en orthographe télégraphique et les envoie avec les signaux de la norme internationale (UIT-R M.1677-1). Les lettres, les chiffres, la ponctuation et les durées sont ceux de la norme internationale.",
                },
                {
                    p: "L’orthographe est celle de l’article 30 du règlement sur l’exploitation et l’utilisation du télégraphe et du téléphone, promulgué par le décret n° 44-CP du 24 avril 1961 du Conseil de gouvernement (Hội đồng Chính phủ) du Vietnam. L’article demande qu’un télégramme rédigé en vietnamien porte clairement ses signes, ou sinon emploie les lettres ci-dessous à la place des signes.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Comme đ s’écrit D, un d sans signe s’écrit Z. Ư s’écrit W et ơ OW, mais les deux ensemble, ươ, s’écrivent WO. Việt Nam part donc comme VIEETJ NAM, Đức comme DWCS, du lịch comme ZU LICHJ et người comme NGWOIF.",
                },
                { h: "Le règlement aujourd’hui" },
                {
                    p: "Ce règlement a été remplacé par celui du décret n° 94-CP (1973). L’article 32 du nouveau règlement dit seulement qu’un télégramme en vietnamien doit porter ses signes ou employer des lettres à leur place, sans donner les lettres. Le traducteur a lu les deux décrets dans la transcription d’une base de données juridique privée ; nous n’avons pas trouvé d’image du journal officiel. Nous n’avons pas non plus trouvé de règle en vigueur qui fixe cette orthographe : c’est ainsi qu’on envoyait les textes à l’époque du télégraphe, et non une règle en vigueur.",
                },
                { h: "Ce que le traducteur a décidé" },
                {
                    p: "Ce que le règlement ne dit pas, le traducteur l’a décidé.",
                },
                {
                    list: [
                        "Place de la lettre d’une marque de ton — le règlement dit seulement qu’une lettre remplace une marque de ton, et non où placer cette lettre. Le traducteur la met à la fin du mot : les lettres du mot restent dans l’ordre où elles s’écrivent, et la lettre du ton vient après elles (Hoàng donne HOANGF). Dans les mots reliés par des traits d’union, elle va à la fin de chaque partie (Tổng-chủ-giáo donne TOONGR-CHUR-GIAOS).",
                        "Texte contenant des mots d’une autre langue — le règlement parle d’un télégramme rédigé en vietnamien et ne dit pas ce qu’on fait des mots d’une autre langue. Si un texte n’a aucun signe vietnamien, le traducteur considère qu’il n’y a rien à transcrire et l’envoie tel qu’il est écrit, ses d comme D (radio donne RADIO). S’il en a ne serait-ce qu’un, le traducteur tient le texte pour vietnamien et envoie chaque d comme Z, y compris dans un mot d’une autre langue (đài radio donne DAIF RAZIO).",
                        "Tout texte converti en Morse — le règlement porte sur les télégrammes. Employer son orthographe pour tout texte converti en Morse est un choix propre au traducteur.",
                    ],
                },
                {
                    p: "Le Morse se relit avec les lettres de l’orthographe télégraphique : `...- .. . . - .---` donne VIEETJ. Nous n’avons trouvé aucun document qui fixe des règles pour retransformer cette orthographe en lettres à diacritiques. Savoir si OO est Ô ou deux lettres O, et si un S en fin de mot est un ton ou une lettre, n’est possible qu’en connaissant le mot ; le traducteur ne fait donc pas cette retransformation.",
                },
                {
                    p: "Les lettres sont transcrites en orthographe télégraphique lorsque la « Langue du code Morse » est le vietnamien. Lues dans une autre langue, les lettres vietnamiennes partent sans leurs diacritiques (Việt donne VIET). En vietnamien, É est un E avec le ton sắc ; il part donc comme E suivi d’un S en fin de mot, et non comme le É `..-..` de la norme internationale. Une lettre à diacritique que le vietnamien n’écrit pas (Ñ, Ü) est envoyée sans son diacritique.",
                },
                {
                    p: "Le traducteur considère une suite de lettres latines comme un seul mot. Si des mots ne sont pas séparés et que l’un d’eux a deux marques de ton, les deux lettres vont à sa fin, dans l’ordre (Hànội donne HANOOIFJ).",
                },
                { h: "Sources" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Conseil de gouvernement (Hội đồng Chính phủ) de la République démocratique du Vietnam ; remplacé en 1973 — dans la transcription de la base de données juridique privée caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Article 30 du règlement — les lettres employées à la place des signes",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Conseil de gouvernement (Hội đồng Chính phủ) de la République démocratique du Vietnam — dans la transcription de la base de données juridique privée caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Article 2 — remplace le règlement de 1961 ; article 32 du règlement télégraphique, « phải đánh dấu hoặc dùng chữ cái thay dấu »",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Lettres",
        figures: "Chiffres",
        marks: "Signes de ponctuation et signes divers",
        signals: "Signaux",
        consonants: "Consonnes",
        vowels: "Voyelles",
        joined: "Lettres envoyées comme les lettres qui les composent",
        kana: "Kana",
        voiced: "Kana envoyés avec ゛ ou ゜",
        sentAs: "Lettres absentes du tableau, envoyées comme une autre",
        tones: "Marques de ton",
        signs: "Signes",
    },
    signals: {
        understood: "Compris",
        error: "Erreur",
        invitationToTransmit: "Invitation à transmettre",
        wait: "Attente",
        endOfWork: "Fin de travail",
        starting: "Signal de commencement",
    },
    code: "Signal",
    sameAs: "Dans le code international",
    madeOf: "Envoyé comme",
};
