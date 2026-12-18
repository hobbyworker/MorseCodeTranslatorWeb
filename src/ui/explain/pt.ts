import type { Block, Explanation, Source } from "./table";

/** What the languages that read the ITU's optional letters say alike. */
const ITU_SET: readonly Block[] = [
    {
        p: "O n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958) permite usar estas letras e sinais «nas relações entre os países que os aceitem»: ä ou æ `.-.-`, á ou å `.--.-`, ch `----`, ñ `--.--`, ö ou ø `---.`, ü `..--`. As duas letras unidas por «ou» são um só sinal; quem recebe não consegue saber qual delas foi enviada.",
    },
    {
        p: "No regulamento de Bruxelas de 1928, estas letras estavam na tabela das letras Morse. No regulamento de Genebra de 1958 são para os países que as aceitem, e a Recomendação F.1 do CCITT (1980) prevê-as «nas relações em que o uso de certas letras acentuadas tenha sido autorizado por acordo especial entre Administrações». A norma atual, ITU-R M.1677-1, não tem nenhuma delas, só o e acentuado (É). Dos documentos da UIT que o tradutor encontrou, a F.1 (1980) é o mais recente que as indica.",
    },
    {
        p: "Os seus sinais não são de nenhuma letra internacional, mas o tradutor lê-os como letras próprias de cada idioma: `---.` é Ö em alemão e Ó em polaco, e `.--.-` é Á em espanhol e Å em sueco. Por isso, ao converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler.",
    },
];

/** CH, in the tables that have it. */
const CH: Block = {
    p: "CH são as letras c e h enviadas como um só sinal. O tradutor envia o ch da caixa de texto como c e h — para que o ch do inglês e de outros idiomas não se transforme em `----` — e lê `----` em código Morse como CH. A tecla CH aparece entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos».",
};

/** Why a letter a table has no signal for goes without its marks. */
const PLAIN: Block = {
    p: "Enviar uma letra sem sinal na tabela como a mesma letra sem diacríticos é uma escolha do próprio tradutor. Os regulamentos da UIT só permitem as letras da tabela e não dizem como enviar as outras. O regulamento telegráfico da Polónia de 1931 (§ 88) permitia escrever num telegrama letras latinas com diacríticos, mas reproduzi-las sem eles quando fosse difícil transmiti-los; o regulamento dos serviços postais e de telecomunicações do Brasil de 1951 (art. 161) mandava omitir os acentos das letras quando o aparelho não os pudesse reproduzir; e o regulamento da UIT de 1958 (n.º 89) manda enviar o e acentuado como e nos telégrafos impressores, não em Morse. O tradutor faz isto com todas as letras com diacríticos. Uma letra que falte na tabela do idioma escolhido é enviada sem diacríticos mesmo quando a tabela de outro idioma tem um sinal para ela — em espanhol, Ó segue como O, embora o polaco tenha um sinal para Ó. Uma letra que é uma letra à parte, e não uma letra com um diacrítico, como Ł, mantém-se: escrevê-la muda o «Idioma do código Morse» para um idioma que a tenha.",
};

const ITU_1958: Source = {
    title: "Telegraph Regulations (Geneva revision, 1958)",
    by: "União Internacional de Telecomunicações (UIT), 1959 — Biblioteca e Arquivos da UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.37.48.en.100.pdf",
    note: "Art. 16, n.º 131 (p. 21), letras e sinais entre os países que os aceitem; n.º 89 (p. 15), o e acentuado nos telégrafos impressores",
};

const ITU_1928: Source = {
    title: "Règlement de service international, édition de 1928 (révision de Bruxelles)",
    by: "Bureau da União Telegráfica Internacional (Berna), 1928 — Biblioteca e Arquivos da UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/1.33.48.fr.200.pdf",
    note: "Secção A, «Signaux du code Morse» (p. 41) — ä, á ou å, ch, é, ñ, ö, ü na tabela das letras",
};

const F1_1980: Source = {
    title: "CCITT Yellow Book, Volume II — Fascicle II.4, Recommendation F.1",
    by: "Comité Consultivo Internacional Telegráfico e Telefónico (CCITT), 1980 — Biblioteca e Arquivos da UIT",
    url: "https://search.itu.int/history/HistoryDigitalCollectionDocLibrary/4.258.43.en.1005.pdf",
    note: "B19, «Transmission of accented letters (other than e)» (p. 40)",
};

const M1677: Source = {
    title: "Recommendation ITU-R M.1677-1 — International Morse code",
    by: "União Internacional de Telecomunicações (UIT), 2009",
    url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
    note: "Letras a–z e o e acentuado; algarismos, pontuação e temporização",
};

const POLAND_1931: Source = {
    title: "Rozporządzenie Ministra Poczt i Telegrafów z dnia 2 marca 1931 r. w sprawie ordynacji telegraficznej",
    by: "Ministro dos Correios e Telégrafos da Polónia, Dziennik Ustaw 1931 n.º 36, posição 275 — base de dados de atos jurídicos do Sejm",
    url: "https://api.sejm.gov.pl/eli/acts/DU/1931/275/text.pdf",
    note: "§ 88 — letras latinas com diacríticos, sem eles quando transmiti-los é difícil",
};

const BRAZIL_1951: Source = {
    title: "Decreto nº 29.151, de 17 de janeiro de 1951 — Regulamento dos Serviços Postais e de Telecomunicações",
    by: "Decreto do Presidente da República do Brasil, revogado em 1979 — Presidência da República do Brasil (Planalto)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1950-1969/D29151.htm",
    note: "Art. 161 — as letras de um telegrama são de A a Z; os acentos que o aparelho não possa reproduzir são omitidos (§ 1)",
};

/** The sources every page of the ITU's optional letters rests on, after its own. */
const ITU_SOURCES: readonly Source[] = [ITU_1928, F1_1980, M1677, POLAND_1931, BRAZIL_1951];

// The explanations in European Portuguese, made from the English.
export const pt: Explanation = {
    list: "Explicações por idioma",
    pages: {
        international: {
            title: "Internacional (latino)",
            summary: "Norma ITU-R M.1677-1",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "A Recomendação ITU-R M.1677-1, «International Morse code» (outubro de 2009), da União Internacional de Telecomunicações (UIT): a norma que define o código Morse internacional usado hoje. As letras, os algarismos, os sinais de pontuação e os sinais de serviço das tabelas abaixo são tirados da sua secção 1.1, e não se acrescenta nada que ela não tenha.",
                },
                { chart: "letters" },
                { chart: "figures" },
                { chart: "marks" },
                { chart: "signals" },
                {
                    p: "Há dois pares que partilham um sinal. O sinal de multiplicação × é enviado como a letra X, como diz a Recomendação (3.2), por isso `-..-` é lido de volta como X. O «Convite para transmitir» é o sinal de K e é lido de volta como K.",
                },
                {
                    p: "Um carácter que a Recomendação não tem (! & $ ; % e outros) não é convertido em código Morse; aparece como `#` na caixa do código Morse. Um sinal que não corresponde a nenhum carácter aparece como `#` na caixa de texto.",
                },
                {
                    p: "Uma letra latina com diacríticos que a Recomendação não tem (à, ç, ñ, ö e outras) é enviada sem eles e lida de volta como essa letra sem diacríticos — ß como ss (a regra da ortografia alemã), đ como d, œ como as duas letras o e e. Esta é uma escolha do próprio tradutor. Se escolher em «Idioma do código Morse» um idioma que tenha um sinal para a letra (alemão, espanhol, polaco e outros), ela é enviada com esse sinal. Uma letra que é uma letra à parte, e não uma letra com um diacrítico, como Ł, muda o «Idioma do código Morse» para um idioma que a tenha.",
                },
                { h: "Temporização" },
                {
                    p: "A secção 2 da Recomendação define todas as durações em pontos. Um traço vale três pontos; o espaço entre as partes de uma letra é de um ponto, entre letras de três e entre palavras de sete. O tradutor reproduz o som com estas durações e, ao ler um ficheiro de áudio, o microfone ou o manipulador telegráfico, distingue os pontos dos traços, e as letras das palavras, pelas mesmas proporções.",
                },
                { h: "Velocidade" },
                {
                    p: "A Recomendação não define nenhuma velocidade. A velocidade do tradutor em «palavras por minuto» conta quantas vezes por minuto seria enviada a palavra PARIS. Pelas durações acima, PARIS tem 50 pontos de comprimento, contando o espaço que se lhe segue, por isso a 20 palavras por minuto um ponto dura 60 milissegundos.",
                },
                { h: "Como se escreve" },
                {
                    p: "A Recomendação não diz como se escreve o código Morse em texto. O tradutor escreve o ponto como `.` e o traço como `-` («Notação» troca-os por `·` `−`), e põe um espaço entre letras e `/` entre palavras.",
                },
                {
                    p: "O código Morse introduzido na caixa do código Morse também pode ser escrito de outras formas: pontos como `.` `·` `•`, traços como `-` `−` `–` `_`, palavras separadas por `/`, `|` ou três ou mais espaços.",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "União Internacional de Telecomunicações (UIT), outubro de 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "1.1 letras, algarismos, sinais de pontuação e sinais de serviço; 2 temporização; 3.2 o sinal de multiplicação",
                        },
                    ],
                },
            ],
        },
        korean: {
            title: "Coreano",
            summary: "Regulamento de estações de rádio da Coreia, anexo 1",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras hangul seguem o anexo 1 do 「무선국의 운용 등에 관한 규정」 (Regulamento sobre a Operação de Estações de Rádio, um aviso do Gabinete Central de Gestão de Rádio) da República da Coreia, «Código Morse para radiotelegrafia — A. Coreano»: 14 consoantes e 12 vogais, 26 letras ao todo.",
                },
                { chart: "consonants" },
                { chart: "vowels" },
                {
                    p: "Cada um dos 26 sinais é o sinal de uma letra latina do código internacional: `.-` é A no código internacional e ㅗ em coreano. O sinal sozinho não permite saber qual delas é, por isso, para converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler.",
                },
                { h: "Consoantes duplas, vogais compostas, grupos consonânticos finais" },
                {
                    p: "A tabela do regulamento não tem sinal para ㄲ ㄸ ㅃ ㅆ ㅉ, nem para ㅒ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ. A Ortografia Coreana (한글 맞춤법), artigo 4.º, nota 1, enumera-as como letras «escritas combinando duas ou mais letras». Por isso, o tradutor envia cada uma como as letras que a compõem, pela ordem em que se escrevem. Um grupo consonântico final (ㄳ ㄺ e afins) são duas consoantes escritas juntas, e é enviado da mesma forma.",
                },
                { chart: "joined" },
                {
                    p: "ㅐ e ㅔ têm sinais no regulamento, por isso ㅙ é enviado como ㅗ ㅐ e ㅞ como ㅜ ㅔ.",
                },
                { h: "Entre sílabas" },
                {
                    p: "O regulamento não define o espaço entre sílabas. A edição coreana de «Ethics and Operating Procedures for the Radio Amateur», da União Internacional de Radioamadores (IARU), acrescenta uma nota de tradução: «para o hangul, deixe cinco pontos entre um carácter e o seguinte». O tradutor segue-a: três pontos entre letras, como entre as letras do código internacional; cinco entre sílabas; sete entre palavras. Por escrito, as sílabas ficam separadas por dois espaços.",
                },
                {
                    p: "O código Morse sem espaço entre sílabas é agrupado em sílabas letra a letra, como um teclado coreano junta as letras escritas umas a seguir às outras. Uma palavra com consoante dupla pode então sair de outra forma: `-.- . .-- .-- .` pode ser 아빠 ou 압바. O código Morse com as sílabas espaçadas volta tal como estava, sem nada para adivinhar.",
                },
                { h: "Coreano misturado com letras latinas" },
                {
                    p: "O regulamento não tem sinal para passar do coreano às letras latinas dentro de uma mensagem. Como o mesmo sinal é uma letra diferente em cada tabela, um texto misto enviado sem nenhuma marca deixa quem recebe sem saber onde começam as letras latinas.",
                },
                {
                    p: "Por isso, o tradutor põe `-.-.-` onde o texto passa do hangul às letras latinas ou volta atrás e, ao ler código Morse, muda de tabela quando encontra esse sinal. Na ITU-R M.1677-1 é o sinal de início, enviado «antes de cada transmissão», e no anexo 1 do regulamento o «sinal de início de comunicação». Não é letra de nenhuma das tabelas, por isso não pode ser confundido com uma. O regulamento não define esta marca: é um método do próprio tradutor.",
                },
                {
                    p: "Os algarismos e os sinais de pontuação têm os mesmos sinais nas duas, por isso não precisam de mudança de tabela. A tecla «Hangul/latino», que aparece entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos», insere o sinal e passa as teclas para as outras letras.",
                },
                { h: "Algarismos e sinais de pontuação" },
                {
                    p: "Lidos como coreano, os algarismos e os sinais de pontuação são os da norma internacional (ITU-R M.1677-1). Cada um tem cinco ou seis elementos, por isso nenhum é confundido com uma letra hangul, que tem quatro ou menos.",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "무선국의 운용 등에 관한 규정 (Regulamento sobre a Operação de Estações de Rádio)",
                            by: "Gabinete Central de Gestão de Rádio, República da Coreia — Centro de Informação Jurídica da Coreia",
                            url: "https://www.law.go.kr/행정규칙/무선국의운용등에관한규정",
                            note: "Anexo 1, «1. Código Morse para radiotelegrafia», A. Coreano; o «sinal de início de comunicação» entre os seus sinais",
                        },
                        {
                            title: "한글 맞춤법 (Ortografia Coreana)",
                            by: "Aviso 2017-12 do Ministério da Cultura, Desporto e Turismo — Instituto Nacional da Língua Coreana",
                            url: "https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001&regltn_no=162",
                            note: "Artigo 4.º, nota 1: letras escritas combinando duas ou mais letras",
                        },
                        {
                            title: "아마추어무선 운용윤리와 운용절차 (Ethics and Operating Procedures for the Radio Amateur, edição coreana)",
                            by: "União Internacional de Radioamadores (IARU)",
                            url: "https://www.iaru-r1.org/wp-content/uploads/2019/10/IARU_아마추어무선-운용윤리와-운용절차.pdf",
                            note: "Página 25, a nota de tradução sobre o espaço entre caracteres hangul",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "União Internacional de Telecomunicações (UIT), outubro de 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "O sinal de início; algarismos e sinais de pontuação",
                        },
                    ],
                },
            ],
        },
        japanese: {
            title: "Japonês",
            summary: "Regras de Operação de Estações de Rádio, tabela anexa 1",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais dos kana seguem as 「無線局運用規則」 (Regras de Operação de Estações de Rádio, Regra n.º 17 de 1950 da Comissão de Regulação de Rádio) do Japão. O seu artigo 12.º faz do código Morse da tabela anexa 1 o código da radiotelegrafia Morse, e a parte «1 和文» (texto japonês) da tabela dá sinais a 48 kana, à marca de sonorização (゛) e à marca de meia sonorização (゜), aos algarismos e a cinco símbolos.",
                },
                { chart: "kana" },
                { chart: "marks" },
                { chart: "figures" },
                {
                    p: "Os kana também partilham os seus sinais com o código internacional: `.-` é A no código internacional e イ em japonês. Por isso, para converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler.",
                },
                {
                    p: "Os algarismos têm os sinais internacionais. A tabela escreve-os 一 … 〇; o tradutor envia 一 … 〇 e 1 … 0 da mesma forma, e lê-os de volta como 1 … 0.",
                },
                { h: "Kana sonorizados, kana pequenos, hiragana" },
                {
                    p: "Na tabela, a marca de sonorização (゛) e a marca de meia sonorização (゜) são caracteres com sinais próprios. Por isso, o tradutor envia ガ como カ e ゛, パ como ハ e ゜, e, ao ler código Morse de volta, junta um ゛ ou ゜ ao kana anterior. O Unicode também decompõe ガ em カ e a marca de sonorização (decomposição canónica).",
                },
                { chart: "voiced" },
                {
                    p: "Os kana da tabela são katakana, e ela não tem kana pequenos (ッ ャ ュ ョ e afins). O tradutor envia o hiragana como katakana e os kana pequenos como kana de tamanho normal, por isso がっこう é lido de volta como ガツコウ.",
                },
                {
                    p: "Os kanji, o ponto final `。` e o parêntese de abertura `「` não estão na tabela e aparecem como `#`. Os kanji têm de ser escritos com os kana da sua leitura.",
                },
                { h: "Japonês misturado com letras latinas" },
                {
                    p: "A tabela anexa 2 das Regras dá, entre as abreviaturas apenas para uso interno, ホレ («本文», o texto) e ラタ («和文通報の終了又は訂正», o fim de uma mensagem em japonês, ou uma correção), e diz que uma abreviatura com um traço por cima é enviada como um só sinal. O artigo 29.º manda terminar uma mensagem em japonês com ラタ.",
                },
                {
                    p: "Por isso, o tradutor põe ラタ `...-.` onde o texto passa dos kana às letras latinas, e ホレ `-..---` onde volta atrás, e, ao ler código Morse, muda de tabela quando os encontra. Ao contrário do sinal do coreano, estes são sinais das Regras; usá-los para mudar de escrita dentro de um texto é um método do próprio tradutor. O tradutor não acrescenta ラタ no fim de uma mensagem.",
                },
                {
                    p: "As Regras, tal como promulgadas em 1950, tinham uma abreviatura própria para alternar entre texto japonês e europeu, ツツ (「和欧文切替符号」). As Regras em vigor já não a têm, por isso o tradutor usa ラタ e ホレ, que elas têm.",
                },
                {
                    p: "Os algarismos, e os sinais de pontuação internacionais cujos sinais não são de nenhum kana (, : ? ' - @), não precisam de mudança de tabela. Um sinal de pontuação que partilha o seu sinal com um kana ou um símbolo é enviado depois de ラタ: o ponto final internacional `.-.-.-` é 、 em japonês.",
                },
                {
                    p: "As teclas «Para latino» e «Para kana», que aparecem entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos», inserem estes sinais. As teclas dos kana estão dispostas pela ordem do silabário (gojūon).",
                },
                { h: "Temporização" },
                {
                    p: "As notas da tabela anexa 1 definem as mesmas durações que a norma internacional: um traço vale três pontos; o espaço entre as partes de um sinal é de um ponto, entre sinais de três e entre palavras de sete.",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "無線局運用規則 (Regras de Operação de Estações de Rádio)",
                            by: "Regra n.º 17 de 1950 da Comissão de Regulação de Rádio — pesquisa de legislação e-Gov, Japão",
                            url: "https://laws.e-gov.go.jp/law/325M50080000017",
                            note: "Artigo 12.º; tabela anexa 1, «1 和文» e as suas notas; tabela anexa 2, «2 (2) abreviaturas apenas para uso interno», ホレ e ラタ; artigo 29.º, parágrafo 3",
                        },
                        {
                            title: "官報 号外第126号 (Diário Oficial, número extraordinário 126, 30 de novembro de 1950)",
                            by: "Departamento de Impressão do Ministério das Finanças — Coleções Digitais da Biblioteca Nacional da Dieta",
                            url: "https://dl.ndl.go.jp/pid/2963714/1/33",
                            note: "As Regras tal como promulgadas: a abreviatura ツツ, 「和欧文切替符号」, na tabela anexa 2 (p. 42). A tabela 和文 da tabela anexa 1 (pp. 32–33) é igual à atual",
                        },
                        {
                            title: "Unicode Character Database — UnicodeData.txt",
                            by: "Consórcio Unicode",
                            url: "https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt",
                            note: "30AC KATAKANA LETTER GA, decomposto como 30AB (カ) 3099 (marca de sonorização)",
                        },
                    ],
                },
            ],
        },
        chineseSimplified: {
            title: "Chinês (simplificado)",
            summary: "Números de quatro algarismos — 标准电码本 (修订本), 1983",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Um telegrama em chinês envia os caracteres han como números. Um livro de códigos dá a cada carácter um número de quatro algarismos, e os quatro algarismos são enviados em vez do carácter. O n.º 142 do Regulamento Telegráfico da UIT (Genebra, 1958) permite que o texto de um telegrama com origem ou destino na China seja expresso inteiramente por grupos de quatro algarismos tirados do dicionário telegráfico oficial. O tradutor converte um carácter han nos quatro algarismos do seu número e envia-os com os sinais dos algarismos da norma internacional (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Os números são os do 标准电码本 (修订本) (人民邮电出版社, 1983). O livro tem um número de quatro algarismos e um carácter han em cada célula. As células têm formas simplificadas (电 7193, 报 1032), embora algumas tenham uma forma que não é simplificada, como 並 (0017). A tabela do tradutor tem 7078 caracteres.",
                },
                {
                    p: "Os quatro algarismos de um carácter são enviados como uma palavra própria, com um espaço de palavra antes e depois. 电报 é 7193 1032, que em código Morse são as duas palavras `--... .---- ----. ...--` e `.---- ----- ...-- ..---`.",
                },
                { h: "De onde vêm os números" },
                {
                    p: "Os números foram tirados da propriedade kMainlandTelegraph da Base de Dados Han do Unicode (Unihan, Unicode 18.0). É uma propriedade provisória, não uma parte normativa da norma Unicode. Segundo a descrição do Unicode (UAX #38), os seus valores vêm de uma tabela de conversão publicada em 1984 e, em 2018, foram corrigidos com base neste livro (documento do Unicode L2/18-096). O tradutor comparou célula a célula duas páginas do livro reproduzidas nesse documento (0000–0099 e 3200–3299) com a sua tabela e verificou que coincidem. Não comparou o livro inteiro.",
                },
                { h: "O livro de códigos" },
                {
                    p: "Esta é a tabela que o tradutor usa. Está recolhida em blocos de mil números; ao abrir um, cada tabela de cem é uma página do livro. Os três algarismos de uma linha e o algarismo por cima de uma célula formam o número da célula.",
                },
                { codebook: true },
                { h: "O que o tradutor decidiu" },
                {
                    list: [
                        "Leitura de volta — uma palavra só de quatro algarismos é lida como o carácter que o livro tem nesse número, e fica em algarismos quando o livro não tem nenhum. Um número de quatro algarismos escrito no texto também é lido como carácter, se o livro tiver um nesse número: nenhum dos documentos que o tradutor leu tem um sinal que distinga um número do número de um carácter.",
                        "Espaços junto a um carácter han — na leitura de volta, um carácter han fica encostado ao que está antes e depois dele. Um espaço escrito ao lado de um não volta.",
                        "Letras latinas, algarismos e pontuação — enviados com os sinais da norma internacional. 。 segue como ponto final, 、 como vírgula, e 「」 『』 como aspas (a tabela abaixo), e são lidos de volta como os sinais internacionais.",
                        "Caracteres que o livro não tem — um carácter han sem número é `#`. As formas simplificadas e tradicionais não são enviadas umas em vez das outras. Quando o texto tem caracteres que faltam neste livro e o livro do «繁體中文» lê mais do texto, o «Idioma do código Morse» passa para ele.",
                        "Texto em japonês ou coreano — enquanto o «Idioma do código Morse» for japonês ou coreano, e quando o texto tiver kana ou hangul, os caracteres han não são enviados por estes números: são também caracteres dessas línguas.",
                        "Os códigos de três letras e os algarismos abreviados — o livro também dá a cada célula um código de três letras latinas, e os n.ºs 125–126 do Regulamento Telegráfico da UIT (1958) permitiam sinais abreviados de algarismos num telegrama composto só por algarismos. O tradutor não usa nenhum dos dois: um carácter han segue pelo seu número de quatro algarismos, e um algarismo pelos sinais da tabela acima.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n.º 142 — grupos de quatro algarismos em telegramas com origem ou destino na China; art. 16, n.ºs 124–126 — algarismos e sinais abreviados de algarismos",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consórcio Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kMainlandTelegraph — o número de cada carácter",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consórcio Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "A descrição de kMainlandTelegraph — uma propriedade provisória, derivada de uma tabela de conversão de 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kMainlandTelegraph changes",
                            by: "Jaemin Chung, documento L2/18-096 do Comité Técnico do Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18096-telegraph-upd.pdf",
                            note: "Os valores corrigidos com base no livro, e imagens das suas páginas",
                        },
                        {
                            title: "标准电码本 : 修订本",
                            by: "中华人民共和国邮电部 编, 人民邮电出版社, 1983 — registo do catálogo da Biblioteca Nacional da Dieta, Japão",
                            url: "https://ndlsearch.ndl.go.jp/books/R100000002-I027377301",
                            note: "O registo do livro — quem o compilou, a editora e o ano",
                        },
                        M1677,
                    ],
                },
            ],
        },
        chineseTraditional: {
            title: "Chinês (tradicional)",
            summary: "Números de quatro algarismos — 電碼新編, 1976",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Um telegrama em chinês envia os caracteres han como números. Um livro de códigos dá a cada carácter um número de quatro algarismos, e os quatro algarismos são enviados em vez do carácter. O n.º 142 do Regulamento Telegráfico da UIT (Genebra, 1958) permite que o texto de um telegrama com origem ou destino na China seja expresso inteiramente por grupos de quatro algarismos tirados do dicionário telegráfico oficial. O tradutor converte um carácter han nos quatro algarismos do seu número e envia-os com os sinais dos algarismos da norma internacional (ITU-R M.1677-1).",
                },
                { chart: "figures" },
                {
                    p: "Os números são os do 電碼新編 (1976). É assim que os documentos do Unicode designam o livro; o tradutor não conseguiu apurar a editora. O livro tem um número de quatro algarismos e um carácter han em cada célula. As células têm formas tradicionais (電 7193, 報 1032). A tabela do tradutor tem 9026 caracteres.",
                },
                {
                    p: "Os quatro algarismos de um carácter são enviados como uma palavra própria, com um espaço de palavra antes e depois. 電報 é 7193 1032, que em código Morse são as duas palavras `--... .---- ----. ...--` e `.---- ----- ...-- ..---`.",
                },
                { h: "De onde vêm os números" },
                {
                    p: "Os números foram tirados da propriedade kTaiwanTelegraph da Base de Dados Han do Unicode (Unihan, Unicode 18.0). É uma propriedade provisória, não uma parte normativa da norma Unicode. Segundo a descrição do Unicode (UAX #38), os seus valores vêm de uma tabela de conversão publicada em 1984 e, em 2018, foram corrigidos com base neste livro (documento do Unicode L2/18-289). O tradutor comparou célula a célula duas páginas do livro reproduzidas nesse documento (0000–0099 e 3900–3999) com a sua tabela e verificou que coincidem. Não comparou o livro inteiro.",
                },
                { h: "O livro de códigos" },
                {
                    p: "Esta é a tabela que o tradutor usa. Está recolhida em blocos de mil números; ao abrir um, cada tabela de cem é uma página do livro. Os três algarismos de uma linha e o algarismo por cima de uma célula formam o número da célula.",
                },
                { codebook: true },
                { h: "O que o tradutor decidiu" },
                {
                    list: [
                        "Leitura de volta — uma palavra só de quatro algarismos é lida como o carácter que o livro tem nesse número, e fica em algarismos quando o livro não tem nenhum. Um número de quatro algarismos escrito no texto também é lido como carácter, se o livro tiver um nesse número: nenhum dos documentos que o tradutor leu tem um sinal que distinga um número do número de um carácter.",
                        "Espaços junto a um carácter han — na leitura de volta, um carácter han fica encostado ao que está antes e depois dele. Um espaço escrito ao lado de um não volta.",
                        "Letras latinas, algarismos e pontuação — enviados com os sinais da norma internacional. 。 segue como ponto final, 、 como vírgula, e 「」 『』 como aspas (a tabela abaixo), e são lidos de volta como os sinais internacionais.",
                        "As formas do livro e as de hoje — em 61 células, a forma que o livro imprimiu não é a que se escreve hoje (爲 3634, 説 6141, 戸 2073 e outras). Essas células são lidas na forma de hoje (為, 說, 戶), e a forma do livro é enviada pelo mesmo número. A forma de hoje é o carácter que as tabelas de correspondência CNS 11643 têm nessa célula. As células 0066 e 2210 têm outra forma de um carácter que tem uma célula própria (况 0400, 拼 2178): são lidas como esse carácter, que é enviado como 0400 e 2178.",
                        "Caracteres que o livro não tem — um carácter han sem número é `#`. As formas simplificadas e tradicionais não são enviadas umas em vez das outras. Quando o texto tem caracteres que faltam neste livro e o livro do «简体中文» lê mais do texto, o «Idioma do código Morse» passa para ele.",
                        "Texto em japonês ou coreano — enquanto o «Idioma do código Morse» for japonês ou coreano, e quando o texto tiver kana ou hangul, os caracteres han não são enviados por estes números: são também caracteres dessas línguas.",
                        "Os códigos de três letras e os algarismos abreviados — o livro também dá a cada célula um código de três letras latinas, e os n.ºs 125–126 do Regulamento Telegráfico da UIT (1958) permitiam sinais abreviados de algarismos num telegrama composto só por algarismos. O tradutor não usa nenhum dos dois: um carácter han segue pelo seu número de quatro algarismos, e um algarismo pelos sinais da tabela acima.",
                    ],
                },
                { chart: "sentAs" },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            ...ITU_1958,
                            note: "Art. 19, n.º 142 — grupos de quatro algarismos em telegramas com origem ou destino na China; art. 16, n.ºs 124–126 — algarismos e sinais abreviados de algarismos",
                        },
                        {
                            title: "Unicode Han Database (Unihan), Unicode 18.0.0 — Unihan_OtherMappings.txt",
                            by: "Consórcio Unicode (Unicode, Inc.), 2026",
                            url: "https://www.unicode.org/Public/18.0.0/ucd/Unihan.zip",
                            note: "kTaiwanTelegraph — o número de cada carácter",
                        },
                        {
                            title: "Unicode Standard Annex #38: Unicode Han Database (Unihan)",
                            by: "Consórcio Unicode, 2026",
                            url: "https://www.unicode.org/reports/tr38/",
                            note: "A descrição de kTaiwanTelegraph — uma propriedade provisória, derivada de uma tabela de conversão de 1984 (漢字電報コード変換表)",
                        },
                        {
                            title: "Proposed kTaiwanTelegraph changes",
                            by: "Jaemin Chung, documento L2/18-289 do Comité Técnico do Unicode, 2018",
                            url: "https://www.unicode.org/L2/L2018/18289-fix-taiwan-tele.pdf",
                            note: "Os valores corrigidos com base no livro, e imagens das suas páginas",
                        },
                        {
                            title: "CNS 11643 中文標準交換碼全字庫 — 中文碼對照表 (CNS2DCI.txt)",
                            by: "數位發展部 (Ministério dos Assuntos Digitais), 2026 — dados abertos sob a Open Government Data License, versão 1.0",
                            url: "https://data.gov.tw/dataset/5961",
                            note: "As formas escritas hoje nas células 0000–7902 — 61 células são lidas nestas formas",
                        },
                        M1677,
                    ],
                },
            ],
        },
        russian: {
            title: "Russo",
            summary: "Guia da aviação civil da URSS (1974), apêndice 4",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais cirílicos seguem o apêndice 4, «Sinais do código Morse internacional», do guia de telecomunicações aeronáuticas internacionais (Методические указания по вопросам международной авиационной электросвязи) que o Ministério da Aviação Civil da URSS aprovou em 1973 e publicou em 1974. A sua tabela escreve cada letra russa ao lado da letra latina com o mesmo sinal e dá sinais a 31 letras russas.",
                },
                {
                    p: "Os sinais russos foram harmonizados com os latinos por um decreto imperial de 21 de junho de 1856, que mandou substituir a tabela de sinais telegráficos, a partir de 1 de setembro desse ano, por uma nova, na qual, diz, as letras russas iguais às latinas são representadas, tanto quanto possível, pelos mesmos sinais. As trinta letras que essa tabela e a do guia têm em comum têm os mesmos sinais. Na tabela de 1856, `..-..` pertence a Ѣ, e não há Э.",
                },
                { chart: "letters" },
                {
                    p: "Não encontrámos nenhuma tabela dos sinais cirílicos nas leis em vigor na Rússia. As regras do radiodesporto do Ministério do Desporto da Rússia (2022) definem o código Morse como pontos e traços segundo a ITU-R M.1677-1 e permitem escrever radiogramas em letras latinas ou cirílicas, mas não dão nenhuma tabela para o cirílico. Por isso, as letras seguem a tabela do guia.",
                },
                {
                    p: "Os sinais das letras russas são os sinais das letras latinas. `.--` é W no código internacional e В em russo. Por isso, ao converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler.",
                },
                { h: "Letras fora da tabela — Ё e Ъ" },
                {
                    p: "A tabela do guia não tem Ё nem Ъ. O tradutor envia Ё com o sinal de Е e, na leitura de volta, escreve Е. Esta é uma escolha do próprio tradutor.",
                },
                {
                    p: "A tabela de 1856 também não tem Ъ. Um livro de texto da Marinha soviética, da editora das forças armadas, «Наблюдение и связь на военном корабле» (observação e comunicações num navio de guerra, 1949), e o manual TM 11-459 do Departamento de Guerra dos EUA (1943) escrevem ambos Ъ como `.--.-.` nas suas tabelas de Morse russo, e o tradutor segue-os. Esse sinal é @ no código internacional, por isso, em russo, @ é enviado depois de uma mudança de tabela.",
                },
                { h: "Algarismos e pontuação" },
                {
                    p: "Os algarismos são os internacionais. A tabela do guia escreve o ponto final como `......`, a vírgula como `.-.-.-`, o ponto de exclamação como `--..--`, os parênteses como `-.--.-` e o ponto e vírgula como `-.-.-.`, e marca estes cinco como «usados apenas na URSS». Essa vírgula é o ponto final internacional, e esse ponto de exclamação a vírgula internacional.",
                },
                {
                    p: "O tradutor envia a pontuação tal como a norma internacional (ITU-R M.1677-1) a define, porque as regras atuais do radiodesporto definem o código Morse por essa norma. Por isso, `.-.-.-` é ponto final também em russo.",
                },
                { h: "Russo misturado com letras latinas" },
                {
                    p: "Nenhum dos documentos que lemos tem um sinal para alternar entre letras russas e latinas dentro de uma mensagem. O tradutor faz como no coreano: põe `-.-.-` onde o texto passa entre letras cirílicas e latinas e, ao ler código Morse, muda de tabela nesse sinal. É o sinal de início da norma internacional e não é letra de nenhuma das tabelas. Este é um método do próprio tradutor. Os algarismos e a pontuação não precisam de mudança de tabela.",
                },
                {
                    p: "As teclas «Para latino» e «Para cirílico», que aparecem entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos», inserem este sinal. As teclas das letras russas estão dispostas como num teclado russo (ЙЦУКЕН).",
                },
                { h: "Temporização" },
                {
                    p: "A regra 18.1.2.4 das regras do radiodesporto define as mesmas durações que a norma internacional: pontos e traços estão na razão de 1 para 3; o espaço dentro de um sinal é de um ponto, entre sinais de três e entre palavras de sete.",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "Методические указания по вопросам международной авиационной электросвязи",
                            by: "Ministério da Aviação Civil da URSS, 1974 — digitalização no Internet Archive",
                            url: "https://archive.org/details/mupvmaes1974",
                            note: "Apêndice 4, «Сигналы международного кода Морзе» (p. 94) — 31 letras russas, e a pontuação «usada apenas na URSS»",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 1 (Coleção Completa das Leis do Império Russo, 2.ª série, vol. 31, parte 1)",
                            by: "Império Russo, 1856 — biblioteca eletrónica da Biblioteca Histórica Pública Estatal da Rússia",
                            url: "https://elib.shpl.ru/ru/nodes/349",
                            note: "N.º 30631 de 21 de junho de 1856, «О введении в Русской телеграфной азбуке единообразных знаков с иностранною» (p. 366)",
                        },
                        {
                            title: "Полное собрание законов Российской империи. Собрание второе, т. XXXI, отд. 2 (o mesmo volume, parte 2)",
                            by: "Império Russo, 1856 — biblioteca eletrónica da Biblioteca Histórica Pública Estatal da Rússia",
                            url: "https://elib.shpl.ru/ru/nodes/350",
                            note: "A tabela do n.º 30631, «Высочайше утвержденные телеграфические знаки Морзе для Латинской и Русской азбук» (p. 204)",
                        },
                        {
                            title: "Правила вида спорта «радиоспорт» (Regras do radiodesporto)",
                            by: "Despacho do Ministério do Desporto da Rússia n.º 230, de 28 de março de 2022",
                            url: "https://legalacts.ru/doc/pravila-vida-sporta-radiosport-utv-prikazom-minsporta-rossii-ot_2/",
                            note: "1.24, definição do código Morse; 18.1.2.4, temporização; 18.2.4.29, radiogramas em cirílico",
                        },
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departamento de Guerra dos EUA, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Apêndice VII, 2 «Russian Morse characters» (p. 71) — Ъ",
                        },
                        {
                            title: "Наблюдение и связь на военном корабле (3.ª ed.)",
                            by: "S. N. Arkhipov — Editora Militar do Ministério das Forças Armadas da URSS, 1949 — digitalização no Internet Archive",
                            url: "https://archive.org/details/nabljudenieisvjaznavoennomkorable74",
                            note: "Apêndice II, «Азбука Морзе» (p. 89) — Ъ",
                        },
                    ],
                },
            ],
        },
        arabic: {
            title: "Árabe",
            summary: "Manual TM 11-459 do Departamento de Guerra dos EUA (1943)",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Não encontrámos nenhuma tabela de Morse árabe nas leis, regulamentos ou normas dos Estados árabes, nem nos documentos da União Internacional de Telecomunicações (UIT). A ITU-R M.1677-1 só tem letras latinas, também na sua edição árabe. Por isso, os sinais árabes seguem o apêndice VII, 3 «Arabic Morse characters», do manual TM 11-459, «Instructions for Learning International Morse Characters», que o Departamento de Guerra dos EUA publicou em 1943.",
                },
                {
                    p: "Essa tabela é o mesmo desenho, até à forma das suas letras desenhadas à mão, que a do artigo de W. H. Worrell «The Arabic Telegraphic Alphabet» na QST, a revista da American Radio Relay League (ARRL), de janeiro de 1943 — duas impressões de uma só tabela, não duas tabelas que se confirmam uma à outra. O artigo diz que a tabela veio do telegrafista de uma estação telegráfica do Alto Egito, na primavera de 1936. Não é uma tabela verificada com um documento de um Estado árabe.",
                },
                {
                    p: "Além dessa tabela, um artigo do linguista A. N. Tucker na revista Bantu Studies, de março de 1936, dá os sinais de oito letras — ا ء ي خ ط ث ص ض — como exemplo do «sistema de transmissão do árabe no Egito e no Sudão». As oito são iguais às desta tabela. É um artigo numa revista científica, não um regulamento nem um manual.",
                },
                { chart: "letters" },
                {
                    p: "A tabela dá sinais às 28 letras árabes e ao hamza ء. Todas, exceto ز `---.`, ش `----` e ع `.-.-`, partilham os seus sinais com letras internacionais. `.-` é A no código internacional e ا em árabe. Por isso, ao converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler.",
                },
                { p: "A tabela imprime a letra de y, ī como ى. O tradutor escreve-a ي." },
                {
                    p: "Na célula de `...-`, as duas impressões desenham a letra como ص, sem ponto, com ḍ em letras latinas ao lado. A QST corrigiu isto em março de 1943: a letra devia ter um ponto por cima, perdido algures a caminho da tipografia. O manual imprime esse ponto sobre o d ao lado da letra, não sobre a letra árabe. Por isso, o tradutor escreve esta célula ض — como faz o artigo de Tucker para `...-`.",
                },
                { h: "Letras fora da tabela" },
                {
                    p: "A tabela não tem ة, nem letras com hamza (أ إ آ ؤ ئ), nem ى final. O tradutor envia cada uma como a letra sobre a qual se escreve: ة como ه, أ إ آ como ا, ؤ como و, ئ e ى como ي. Na leitura de volta, escreve essa letra. Esta é uma escolha do próprio tradutor.",
                },
                { chart: "sentAs" },
                {
                    p: "As marcas de vogal breve (ـَ ـُ ـِ e afins) e o alongamento ـ não são enviados. O artigo da QST diz que as vogais breves, embora necessárias para o sentido, são omitidas porque quem lê a língua as deduz do contexto.",
                },
                { h: "Algarismos e pontuação" },
                {
                    p: "Nenhum dos documentos trata de algarismos nem de pontuação. O tradutor envia-os tal como a norma internacional (ITU-R M.1677-1) os tem. Os algarismos arábico-índicos (٠ … ٩) são enviados com os sinais de 0 … 9 e lidos de volta como 0 … 9. A vírgula árabe ، e o ponto de interrogação árabe ؟ são enviados como a vírgula e o ponto de interrogação internacionais, e lidos de volta como , e ?. ؛, que o código internacional não tem, aparece como `#`. Esta é uma escolha do próprio tradutor.",
                },
                { chart: "figures" },
                { h: "Árabe misturado com letras latinas" },
                {
                    p: "Nenhum dos documentos tem um sinal para alternar entre letras árabes e latinas dentro de uma mensagem. O artigo da QST diz que os telegramas em árabe são enviados no código árabe e os telegramas em línguas europeias no código internacional: um código por telegrama.",
                },
                {
                    p: "O tradutor faz como no coreano e no russo: põe `-.-.-` onde o texto passa entre letras árabes e latinas e, ao ler código Morse, muda de tabela nesse sinal. É o sinal de início da norma internacional e não é letra de nenhuma das tabelas. Este é um método do próprio tradutor. Os algarismos e a pontuação não precisam de mudança de tabela.",
                },
                {
                    p: "As teclas «Para latino» e «Para árabe», que aparecem entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos», inserem este sinal. As teclas das letras árabes estão dispostas como num teclado árabe.",
                },
                { h: "Temporização" },
                {
                    p: "Nenhum dos documentos define durações próprias para o árabe. O tradutor usa as da norma internacional.",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "TM 11-459 Instructions for Learning International Morse Characters",
                            by: "Departamento de Guerra dos EUA, 1943 — govinfo.gov",
                            url: "https://www.govinfo.gov/content/pkg/GOVPUB-W-824b48e17943859ed2af2b45952379df/pdf/GOVPUB-W-824b48e17943859ed2af2b45952379df.pdf",
                            note: "Apêndice VII, 3 «Arabic Morse characters» (p. 72)",
                        },
                        {
                            title: "QST, janeiro de 1943",
                            by: "American Radio Relay League (ARRL) — digitalização no Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-01_27_1",
                            note: "W. H. Worrell, «The Arabic Telegraphic Alphabet» (p. 34), e a nota sobre o autor na p. 16 — a origem da tabela, as vogais breves, os telegramas em árabe e em línguas europeias",
                        },
                        {
                            title: "QST, março de 1943",
                            by: "American Radio Relay League (ARRL) — digitalização no Internet Archive",
                            url: "https://archive.org/details/sim_qst_1943-03_27_3",
                            note: "«Feed Back» (p. 90) — o ponto que faltava sobre a letra de ḍ na tabela de janeiro",
                        },
                        {
                            title: "Bantu Studies, vol. 10, n.º 1 (março de 1936)",
                            by: "A. N. Tucker, «African Alphabets and the Telegraph Problem» — um artigo numa revista científica, digitalização no Internet Archive",
                            url: "https://archive.org/details/african-studies_1936-03_10_1",
                            note: "pp. 67–68 — oito letras do sistema de transmissão do árabe no Egito e no Sudão",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "União Internacional de Telecomunicações (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Só letras latinas, algarismos e pontuação, incluindo na sua edição árabe",
                        },
                    ],
                },
            ],
        },
        thai: {
            title: "Tailandês",
            summary: "Marinha Real Tailandesa, manual de procedimentos de comunicações navais (2012)",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Não encontrámos nenhuma tabela de Morse tailandês nas leis da Tailândia nem nos documentos do seu regulador das telecomunicações (NBTC). Por isso, os sinais tailandeses seguem o ponto 203.2, «สัญญาณมอร์สไทย» (Morse tailandês), do manual «หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี» (procedimentos de comunicações navais), que o Departamento de Comunicações e Tecnologias de Informação Navais da Marinha Real Tailandesa publicou em 2012. O departamento escreve que o Morse tailandês está em uso oficial desde 1 de novembro de 1912. Não encontrámos a tabela publicada pela primeira vez nessa altura.",
                },
                {
                    p: "A mesma tabela está impressa num livro de texto da Direção de Comunicações e Eletrónica da Força Aérea Real Tailandesa, «ตำราวิชาปฏิบัติการสื่อสาร» (prática de comunicações, 2024), e no volume 7 da «สารานุกรมไทยสำหรับเยาวชนฯ», a Enciclopédia Tailandesa para a Juventude, feita por ordem real. As três concordam em todas as consoantes e vogais. Diferem em algumas células das marcas de tom e dos símbolos. O tradutor segue o manual da Marinha e, numa célula em que os outros dois imprimem ambos outra coisa, segue esses dois. Cada uma dessas células é indicada abaixo.",
                },
                { chart: "consonants" },
                {
                    p: "A tabela põe consoantes do mesmo som, como ค e ฆ, numa só célula com um só sinal: ค ฆ são `-.-`, ส ศ ษ são `...`. Na leitura de volta, escreve-se a primeira letra da célula: ฆ volta como ค, ศ e ษ como ส. Escrever a primeira letra é uma escolha do próprio tradutor.",
                },
                {
                    p: "Muitos sinais tailandeses também são sinais de letras internacionais. `--.` é G no código internacional e ก em tailandês. Por isso, ao converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler.",
                },
                { h: "Vogais, marcas de tom e símbolos" },
                {
                    p: "A tabela também dá um sinal a cada símbolo vocálico, marca de tom e outro símbolo. Não diz por que ordem se enviam os símbolos de uma sílaba. O tradutor envia-os pela ordem em que se escrevem: ที่ como ท, ี, ่.",
                },
                { chart: "vowels" },
                { p: "ใ e ไ partilham uma célula e `.-..-`. Na leitura de volta, escreve-se ใ." },
                { chart: "tones" },
                {
                    p: "A tabela dá a ั้ (ไม้ทั้ง, as duas marcas de ทั้ง) um sinal próprio, `.---.`, por isso o tradutor envia ั seguido de ้ como esse único sinal. O livro de texto da Força Aérea imprime esta célula como `.----`, que é também o seu algarismo 1. A tabela da enciclopédia concorda com o manual da Marinha.",
                },
                {
                    p: "O manual da Marinha dá a ็ (ไม้ไต่คู้) o sinal de แ, `.-.-`. O livro de texto da Força Aérea dá-lhe `---..`, e uma nota sob a tabela da enciclopédia diz que ไม้ตรี usa o algarismo 7 e ไม้ไต่คู้ o algarismo 8; `---..` é o sinal do algarismo 8. O manual também imprime por engano F como `-.` e U como `--.-` na tabela internacional da mesma secção. Por isso, o tradutor considera também esta célula uma gralha e envia ็ como `---..`.",
                },
                {
                    p: "๊ tem `--...`, o sinal do algarismo 7, e ็ tem `---..`, o sinal do algarismo 8. ๊ só aparece logo a seguir a uma consoante ou a um símbolo vocálico por cima ou por baixo de uma, e ็ só logo a seguir a uma consoante. O tradutor lê aí `--...` como ๊ e `---..` como ็, e em qualquer outro lugar como 7 e 8. Um algarismo 7 ou 8 nesse lugar é enviado depois de uma mudança para letras latinas. Distingui-los desta forma é uma escolha do próprio tradutor.",
                },
                { chart: "signs" },
                {
                    p: "ฯลฯ também tem um sinal próprio e é enviado como um só. O manual da Marinha dá a ๆ `-.---` e a ฯลฯ `---.-`; o livro de texto da Força Aérea tem-nos ao contrário. A tabela da enciclopédia dá a ๆ `---.-`, como o livro de texto da Força Aérea, por isso o tradutor envia ๆ como `---.-` e ฯลฯ como `-.---`. As aspas são um símbolo da tabela, com o mesmo sinal que as internacionais.",
                },
                { h: "Letras fora da tabela" },
                {
                    p: "A tabela não tem ฃ e ฅ, que já não se escrevem, nem o ๅ de ฤๅ. O tradutor envia-os como as letras do mesmo som: ฃ como ข, ฅ como ค, ๅ como า. Esta é uma escolha do próprio tradutor.",
                },
                { chart: "sentAs" },
                {
                    p: "A tabela põe ฤ, ฤา, ฦ e ฦา numa só célula com um só sinal, `.-.--`. Enviado como esse único sinal, ฤา seria lido de volta como ฤ, por isso o tradutor envia ฤา como ฤ e า. ฦ volta como ฤ. Os símbolos para escrever páli e sânscrito, como ฺ e ํ, e ฿ não estão na tabela e aparecem como `#`.",
                },
                { h: "Algarismos e pontuação" },
                {
                    p: "O manual diz que os algarismos são os internacionais (2.5). Os algarismos tailandeses (๐ … ๙) são enviados com os sinais de 0 … 9 e lidos de volta como 0 … 9. Esta é uma escolha do próprio tradutor.",
                },
                { chart: "figures" },
                {
                    p: "A restante pontuação é a da norma internacional (ITU-R M.1677-1). / ( = +, cujos sinais são de letras ou símbolos tailandeses, são enviados depois de uma mudança para letras latinas.",
                },
                { h: "Tailandês misturado com letras latinas" },
                {
                    p: "A secção 2.7 do manual, «envio de uma mensagem em línguas mistas», manda enviar «EG EG» antes de texto em letras latinas e «ท ท» antes de texto em tailandês, e não pôr «ท ท» antes da primeira letra de uma mensagem que começa em tailandês. O tradutor usa estes sinais: põe-nos onde o texto passa entre o tailandês e as letras latinas e, ao ler código Morse, muda de tabela neles. «EG EG» só é lido como sinal enquanto se lê tailandês, e «ท ท» só enquanto se lê o código internacional; do outro lado, são letras. Os algarismos, e a pontuação cujos sinais não são de nenhuma letra tailandesa, não precisam de mudança de tabela.",
                },
                {
                    p: "O manual limita isto aos textos das mensagens e às comunicações da própria Marinha Real Tailandesa. Usá-lo para qualquer texto é uma escolha do próprio tradutor. O manual não define o intervalo entre os dois grupos de «EG EG» ou «ท ท»; o tradutor envia-os separados por um espaço de letra: `. --. . --.`, `-..-- -..--`.",
                },
                {
                    p: "As teclas «Para latino» e «Para tailandês», que aparecem entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos», inserem estes sinais. As teclas tailandesas têm as consoantes pela ordem ก … ฮ, e os símbolos vocálicos, as marcas de tom e os símbolos por baixo delas: um teclado tailandês espalha as consoantes por duas camadas.",
                },
                { h: "Temporização e espaços" },
                {
                    p: "O manual diz que não define as durações nem os intervalos do Morse tailandês (2.8.1). O tradutor usa os da norma internacional.",
                },
                {
                    p: "Onde é preciso separar palavras ou frases, o manual manda enviar o sinal de espaço `.--.--` (2.8.2). O tradutor envia um espaço entre palavras tailandesas como este sinal e, ao ler código Morse, lê tanto este sinal como um espaço de palavra como um espaço. A tecla ␣, que aparece entre as teclas quando «Conteúdo das teclas» é «Por carácter» ou «Ambos», insere este sinal.",
                },
                {
                    p: "O livro de texto da Força Aérea imprime o sinal de espaço como `.-..--`, a um elemento de diferença do da Marinha. Não encontrámos um terceiro documento que decida qual está certo. O tradutor envia o da Marinha e, ao ler código Morse, lê ambos como um espaço.",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "หนังสือคู่มือ ระเบียบปฏิบัติการสื่อสารราชนาวี",
                            by: "Marinha Real Tailandesa, Departamento de Comunicações e Tecnologias de Informação Navais, 2012 — site do Comando de Treino da Esquadra da Marinha",
                            url: "https://ftc.navy.mi.th/e-books/599.pdf",
                            note: "203 «สัญญาณมอร์สสากล และสัญญาณมอร์สไทย» (pp. 39–42): a tabela, os algarismos, as mensagens mistas, a temporização, o sinal de espaço",
                        },
                        {
                            title: "ยุคแรก (A primeira era)",
                            by: "Marinha Real Tailandesa, Departamento de Comunicações e Tecnologias de Informação Navais",
                            url: "https://www.ncit.navy.mi.th/The-first-era",
                            note: "Morse tailandês em uso oficial desde 1 de novembro de 1912 (2455 da era budista)",
                        },
                        {
                            title: "ตำราวิชาปฏิบัติการสื่อสาร พ.ศ. ๒๕๖๗",
                            by: "Força Aérea Real Tailandesa, Direção de Comunicações e Eletrónica, 2024",
                            url: "https://comm.rtaf.mi.th/wp-content/uploads/2024/12/06-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2-%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%9A%E0%B8%B1%E0%B8%95%E0%B8%B4%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AA%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%AA%E0%B8%B2%E0%B8%A3-67-ok.pdf",
                            note: "«ประมวลสัญญาณมอร์สไทย» (pp. 27–29): os sinais de ็, ั้, ๆ, ฯลฯ e o sinal de espaço",
                        },
                        {
                            title: "สารานุกรมไทยสำหรับเยาวชนฯ เล่ม ๗",
                            by: "Fundação da Enciclopédia Tailandesa para a Juventude — uma enciclopédia feita por ordem real, não um regulamento nem um manual",
                            url: "https://saranukromthai.or.th/ebooks/?page_id=272",
                            note: "«โทรคมนาคม (ภาคแรก)», p. 269: a tabela «รหัสสัญญาณโทรเลขมอร์สภาษาไทย ที่เริ่มใช้เมื่อ 1 พฤศจิกายน 2455» e a sua nota — os sinais de ั้ e ๆ, e ไม้ไต่คู้ como o algarismo 8",
                        },
                        {
                            title: "Recommendation ITU-R M.1677-1 — International Morse code",
                            by: "União Internacional de Telecomunicações (UIT), 2009",
                            url: "https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en",
                            note: "Algarismos e pontuação",
                        },
                    ],
                },
            ],
        },
        spanish: {
            title: "Espanhol",
            summary: "Regulamento Telegráfico da UIT (1958), n.º 131",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras espanholas que a norma internacional (ITU-R M.1677-1) não tem — Á, Ñ, Ü e CH — seguem o n.º 131 do Regulamento Telegráfico da União Internacional de Telecomunicações (UIT) (Genebra, 1958). O É e as restantes letras, os algarismos, a pontuação e a temporização são os da norma internacional. Não encontrámos nenhuma tabela de letras Morse nas leis de Espanha.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Destas, o tradutor põe as letras espanholas Á, Ñ, Ü e CH na tabela espanhola. O n.º 131 dá a á e a å um só sinal; lido em espanhol, `.--.-` é Á.",
                },
                CH,
                { h: "Letras fora da tabela" },
                {
                    p: "Í, Ó e Ú não têm sinal; são enviadas como I, O e U, sem os seus diacríticos, e lidas de volta como essas letras.",
                },
                { chart: "sentAs" },
                PLAIN,
                {
                    p: "¿ e ¡ não são enviados: nenhuma tabela os tem, e o ? ou o ! no fim da frase diz o mesmo. Esta é uma escolha do próprio tradutor. O próprio !, que a norma internacional não tem, aparece como `#` na caixa do código Morse.",
                },
                { h: "Fontes" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        french: {
            title: "Francês",
            summary: "Ministério dos Assuntos Militares da Polónia, instrução sobre o Morse (1928), alfabeto francês",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras francesas que a norma internacional (ITU-R M.1677-1) não tem, À e Ç, seguem o § 6 da «Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a» (Instrução para o treino na emissão e receção de sinais Morse, Łącz. 59), que o Ministério dos Assuntos Militares da Polónia publicou em 1928. A sua tabela põe lado a lado os alfabetos polaco, francês, alemão e russo; a coluna «alfabeto francês» (Alfabet francuski) tem à e â `.--.-`, ç `-.-..`, ch `----`, e é, è e ê `..-..`.",
                },
                {
                    p: "Não encontrámos nenhum documento do Estado francês que dê sinais a À e Ç, por isso o tradutor usa o de outro governo. Dois manuais da editora militar francesa Charles-Lavauzelle dão os mesmos sinais: o «Manuel du gradé du génie» (1931) tem ç `-.-..` e, numa linha, é è ê `..-..`; o «Manuel du personnel des transmissions des corps de troupe», dos capitães Robert e Dain (1935), tem à `.--.-`, ç `-.-..` e é `..-..`. Nenhum dos dois foi emitido pelo Ministério da Guerra francês. Não encontrámos regulamentos de sinais do Exército francês que se possam ler.",
                },
                {
                    p: "Estes são os sinais que o Exército francês usava entre as duas guerras mundiais, não uma tabela verificada com uma regra em vigor. As regras dos telegramas não os têm: as tabelas de letras do Regulamento Telegráfico internacional (1928, 1958) não têm à nem ç.",
                },
                { chart: "letters" },
                {
                    p: "A instrução põe à e â numa célula, e é, è e ê noutra. O tradutor envia Â com o sinal de À, e È e Ê com o sinal de É, e lê-os de volta como a primeira letra da célula, À e É: TRÈS volta como TRÉS. Ler de volta a primeira letra é uma escolha do próprio tradutor.",
                },
                {
                    p: "Ü `..--` não está na coluna francesa da instrução. É uma das letras que o n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958) permite usar «nas relações entre os países que os aceitem», e ambos os manuais franceses a têm. O francês escreve-a, por isso está na tabela. O ä e o ö dos manuais não são letras francesas e ficam de fora.",
                },
                {
                    p: "O sinal de À, `.--.-`, é o do Á e do Å opcionais da UIT, e o sinal de Ç, `-.-..`, é o do Ć polaco. Por isso, ao converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler. Os algarismos, a pontuação e a temporização são os da norma internacional (ITU-R M.1677-1). Parte da pontuação dos manuais não é a da norma atual — o ponto final é `......` — e não é usada.",
                },
                CH,
                { h: "Letras fora da tabela" },
                {
                    p: "Ë, Î, Ï, Ô, Ù, Û e Ÿ não têm sinal; são enviadas sem os seus diacríticos, e Œ como OE, e lidas de volta como essas letras.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "Instrukcja szkolenia w nadawaniu i odbiorze znaków Morse'a (Łącz. 59)",
                            by: "Ministério dos Assuntos Militares da Polónia (Ministerstwo Spraw Wojskowych), Varsóvia, 1928 — aprovada para uso oficial pelo segundo vice-ministro, Polona",
                            url: "https://polona.pl/item-view/2c775f8a-51c3-4f15-9eb2-6443945cc49a",
                            note: "§ 6 «Znaki Morse'a wg. kolejności alfabetycznej» (pp. 6–7) — a coluna «Alfabet francuski»",
                        },
                        {
                            title: "Manuel du gradé du génie (partie militaire), 14e édition",
                            by: "Charles-Lavauzelle et Cie, éditeurs militaires, 1931 — um manual de uma editora militar francesa, digitalização no Internet Archive",
                            url: "https://archive.org/details/manueldugradedugenie...bpt6k96236247",
                            note: "«Suppléments. I. Signaux Morse. 1° Alphabet Morse» (p. 1071) — ç, é è ê",
                        },
                        {
                            title: "Manuel du personnel des transmissions des corps de troupe, 5e édition",
                            by: "Capitão Robert e Capitão Dain, Charles-Lavauzelle et Cie, éditeurs militaires, 1935 — um manual de uma editora militar francesa, digitalização no Internet Archive",
                            url: "https://archive.org/details/capitaine-robert-et-capitaine-dain.-manuel-du-personnel-des-transmissions-des-co",
                            note: "«1re partie. Étude du Morse. 4° Lettres avec accent ou signe» (p. 5) — ä, à, ç, é, ö, ü",
                        },
                        ITU_1958,
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        portuguese: {
            title: "Português",
            summary: "Regulamento Telegráfico da UIT (1958), n.º 131",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "O sinal da letra portuguesa que a norma internacional (ITU-R M.1677-1) não tem, Á, segue o n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958). Portugal publicou este regulamento em português pelo Decreto n.º 43:367, de 1960, com a mesma tabela no seu n.º 131. O É e as restantes letras, os algarismos, a pontuação e a temporização são os da norma internacional.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Destas, o tradutor põe a letra portuguesa Á na tabela portuguesa. O n.º 131 dá a á e a å um só sinal; lido em português, `.--.-` é Á.",
                },
                { h: "Letras fora da tabela" },
                {
                    p: "À, Â, Ã, Ç, Ê, Í, Ó, Ô, Õ e Ú não têm sinal; são enviadas sem os seus diacríticos e lidas de volta como essas letras. Não encontrámos sinais para elas nas leis em vigor em Portugal nem no Brasil.",
                },
                { chart: "sentAs" },
                {
                    p: "O regulamento telegráfico do Brasil de 1901 (Decreto n.º 4.053, art. 138) dava, a seguir às letras do código internacional, mais duas «no serviço interior»: ç `-.-..` e ão `..-.-`. Os regulamentos posteriores não as têm. O regulamento dos serviços postais e de telecomunicações de 1951 (Decreto n.º 29.151, art. 161; revogado em 1979) enumera as letras de um telegrama de A a Z e manda omitir os acentos das letras quando o aparelho não os possa reproduzir. O regulamento dos serviços telegráficos de Portugal de 1922 (Decreto n.º 8:069, art. 195.º) só admite os sinais autorizados para o serviço internacional, sem substituição nem alteração. Por isso, o tradutor deixa de fora os sinais de 1901 e envia Ç como C e Ã como A.",
                },
                PLAIN,
                { h: "Fontes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Decreto n.º 43:367 — Regulamento Telegráfico (revisão de Genebra, 1958)",
                            by: "Ministério das Comunicações de Portugal, Diário do Governo, 30 de novembro de 1960 — Diário da República",
                            url: "https://files.diariodarepublica.pt/1s/1960/11/27800/26212672.pdf",
                            note: "N.º 131 (p. 2628) — letras e sinais entre os países que os aceitem",
                        },
                        {
                            title: "Decreto n. 4.053, de 24 de junho de 1901 — regulamento da Repartição Geral dos Telegraphos",
                            by: "Decreto do Presidente da República do Brasil — portal de legislação do Senado Federal. A tabela foi lida na digitalização da «Collecção das Leis da Republica dos Estados Unidos do Brazil de 1901», parte II, p. 677",
                            url: "https://legis.senado.leg.br/norma/403243/publicacao/15628755",
                            note: "Art. 138 — os sinais do aparelho Morse; «No serviço interior tem mais», ç e ão",
                        },
                        {
                            title: "Decreto n.º 8:069, de 18 de Março de 1922 — regulamento dos serviços telegráficos",
                            by: "Ministério do Comércio e Comunicações de Portugal, Diário do Govêrno, série I, n.º 54 — Diário da República",
                            url: "https://dre.pt/application/conteudo/569165",
                            note: "Art. 195.º (p. 280) — só os sinais autorizados para o serviço internacional, sem substituição nem alteração",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        german: {
            title: "Alemão",
            summary: "Regulamento Telegráfico da UIT (1958), n.º 131",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras alemãs que a norma internacional (ITU-R M.1677-1) não tem — Ä, Ö, Ü e CH — seguem o n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958). As restantes letras, os algarismos, a pontuação e a temporização são os da norma internacional. Não encontrámos nenhuma tabela de letras Morse nas leis da Alemanha.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Destas, o tradutor põe as letras alemãs Ä, Ö, Ü e CH na tabela alemã. Æ e Ø são enviadas com os sinais de Ä e Ö, que o n.º 131 lhes dá, e lidas de volta como Ä e Ö.",
                },
                CH,
                { h: "ß" },
                {
                    p: "Nenhum dos documentos sobre Morse que lemos tem um sinal para ß. As regras oficiais da ortografia alemã («Amtliches Regelwerk der deutschen Rechtschreibung», 2024), § 25 E2, dizem: quando não houver ß disponível, escreve-se ss. O tradutor segue isto, enviando ß como dois s e lendo-o de volta como SS. Que SS pode ser escrito em maiúsculas está no E3 das mesmas regras.",
                },
                { chart: "sentAs" },
                { h: "Letras fora da tabela" },
                {
                    p: "As letras com diacríticos que a tabela alemã não tem, como Á e Ñ, são enviadas sem os seus diacríticos.",
                },
                PLAIN,
                { h: "Fontes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Amtliches Regelwerk der deutschen Rechtschreibung (2024)",
                            by: "Conselho para a Ortografia Alemã (Rat für deutsche Rechtschreibung) — a cópia do Ministério da Educação da Baixa Saxónia",
                            url: "https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf",
                            note: "§ 25 E2, ss quando não há ß disponível; E3, SS em maiúsculas",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        polish: {
            title: "Polaco",
            summary: "Ministério dos Correios e Telégrafos da Polónia, ordem de 1919",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras polacas Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ż e Ź seguem a ordem do Ministério dos Correios e Telégrafos da Polónia de 12 de setembro de 1919, «Complemento ao alfabeto telegráfico para aparelhos Morse» (n.º 22515/265/VIII). Constatando que o alfabeto Morse do regulamento telegráfico internacional não tinha estas nove letras polacas, o que deturpava as palavras dos telegramas, a ordem mandou usar os seus sinais nos telegramas internos. Os telegramas polacos para o estrangeiro continuavam a ser enviados no alfabeto internacional.",
                },
                { chart: "letters" },
                {
                    p: "O manual de telegrafia de W. Jasiński, publicado pela Direção dos Correios e Telégrafos de Varsóvia por volta de 1929, cita a ordem e imprime um «alfabeto polaco-latino de sinais telegráficos Morse (37)»: as letras internacionais, estas nove, e CH e Ü, com Ą e Ä, Ę e É, Ó e Ö escritas, cada par, num só lugar. A tabela polaca do tradutor segue estes 37: Ä, É e Ö são enviadas com os sinais de Ą, Ę e Ó, e lidas de volta como Ą, Ę e Ó.",
                },
                {
                    p: "Os sinais de Ą, Ń e Ó são os das letras opcionais da UIT Ä, Ñ e Ö, e o de Ę é o do É internacional. Ć, Ł, Ś, Ż e Ź têm sinais que nenhuma outra tabela tem. Por isso, ao converter código Morse de volta em texto, escolha em «Idioma do código Morse» o idioma em que o quer ler. Os algarismos, a pontuação e a temporização são os da norma internacional (ITU-R M.1677-1).",
                },
                CH,
                { h: "Letras fora da tabela" },
                {
                    p: "Todas as letras polacas têm sinal. As letras de outras línguas com diacríticos que a tabela polaca não tem, como Á e Ñ, são enviadas sem os seus diacríticos.",
                },
                PLAIN,
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "Uzupełnienie abecadła telegraficznego dla aparatów systemu Morse'a (L. 22515/265/VIII)",
                            by: "Ministério dos Correios e Telégrafos da Polónia, 12 de setembro de 1919 — Dziennik Urzędowy Ministerstwa Poczt i Telegrafów 1919 n.º 14, Polona",
                            url: "https://polona.pl/item-view/6e58b0b1-fb6f-4dff-a745-ac32c0bc3ccc",
                            note: "Ponto 4 (p. 7) — os sinais das nove letras, para o tráfego interno",
                        },
                        {
                            title: "Podręcznik do nauki telegrafowania na aparatach morzowskim, stukawce i brzęczyku",
                            by: "W. Jasiński, Direção dos Correios e Telégrafos de Varsóvia, por volta de 1929 — Polona",
                            url: "https://polona.pl/item-view/bcf1be5a-cbf9-4b88-b5a4-fa037e00baa1",
                            note: "p. 7, a ordem de 1919; p. 9, «Polsko-łaciński alfabet morzowskich znaków telegr. (37 sztuk)»",
                        },
                        POLAND_1931,
                        M1677,
                    ],
                },
            ],
        },
        dutch: {
            title: "Neerlandês",
            summary: "Regulamento Telegráfico da UIT (1958), n.º 131",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras neerlandesas que a norma internacional (ITU-R M.1677-1) não tem — Ä, Ö e Ü — seguem o n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958). Os Países Baixos publicaram este regulamento no original francês e numa tradução neerlandesa na sua coletânea de tratados (Tractatenblad) 1959 n.º 190, com a mesma tabela no n.º 131. O É e as restantes letras, os algarismos, a pontuação e a temporização são os da norma internacional.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Destas, o tradutor põe Ä, Ö e Ü na tabela neerlandesa. Æ e Ø são enviadas com os sinais de Ä e Ö, que o n.º 131 lhes dá, e lidas de volta como Ä e Ö.",
                },
                { h: "Letras fora da tabela" },
                {
                    p: "Ë e Ï não têm sinal; são enviadas como E e I, sem os seus diacríticos, e lidas de volta como essas letras. O mesmo acontece com outras letras acentuadas, como È e Ê.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fontes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Tractatenblad van het Koninkrijk der Nederlanden 1959 Nr. 190 — Telegraafreglement (Genève, 1958)",
                            by: "Reino dos Países Baixos, 1959 — officielebekendmakingen.nl",
                            url: "https://zoek.officielebekendmakingen.nl/trb-1959-190.pdf",
                            note: "N.º 131 (p. 211) — o original francês e a tradução neerlandesa",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        swedish: {
            title: "Sueco",
            summary: "Regulamento Telegráfico da UIT (1958), n.º 131",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras suecas Å, Ä e Ö seguem o n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958). O É e as restantes letras, os algarismos, a pontuação e a temporização são os da norma internacional (ITU-R M.1677-1). Não encontrámos nenhuma tabela de letras Morse nas leis da Suécia.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Destas, o tradutor põe Å, Ä e Ö na tabela sueca. O n.º 131 dá a á e a å um só sinal; lido em sueco, `.--.-` é Å. Æ e Ø são enviadas com os sinais de Ä e Ö, que o n.º 131 lhes dá, e lidas de volta como Ä e Ö.",
                },
                { h: "Letras fora da tabela" },
                {
                    p: "Todas as letras suecas têm sinal. As letras com diacríticos que a tabela sueca não tem, como Á e Ü, são enviadas sem os seus diacríticos.",
                },
                PLAIN,
                { h: "Fontes" },
                { sources: [ITU_1958, ...ITU_SOURCES] },
            ],
        },
        turkish: {
            title: "Turco",
            summary:
                "Regulamento Telegráfico da UIT (1958), n.º 131; módulo do Ministério da Educação Nacional da Türkiye (2012)",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Os sinais das letras turcas Ö e Ü seguem o n.º 131 do Regulamento Telegráfico da UIT (Genebra, 1958). A Türkiye publicou este regulamento no seu jornal oficial (Resmî Gazete) n.º 12163, de 29 de novembro de 1965, em turco ao lado do texto francês, com a mesma tabela no seu n.º 131. As restantes letras, os algarismos, a pontuação e a temporização são os da norma internacional (ITU-R M.1677-1).",
                },
                {
                    p: "O sinal de Ş, `----`, segue «Mors Kodlu Haberleşme» (Comunicação em código Morse, 2012), um módulo para escolas profissionais do Ministério da Educação Nacional da Türkiye (MEB). O módulo diz que os países acrescentaram ao alfabeto Morse letras dos seus próprios alfabetos para o seu tráfego local, e que na Türkiye foram acrescentadas letras como Ş, Ö e Ü. A tabela da sua figura 1.2 tem Ş `----`, Ö `---.` e Ü `..--`. O «Haberleşme Teknikleri» (Técnicas de comunicação, 2015) do Ministério tem a mesma figura. A figura não diz de onde vem a tabela. Não encontrámos nenhum sinal para Ş nas leis da Türkiye nem no seu jornal oficial.",
                },
                { chart: "letters" },
                ...ITU_SET,
                {
                    p: "Destas, o tradutor põe Ö e Ü na tabela turca. Ø é enviada com o sinal de Ö, que o n.º 131 lhe dá, e lida de volta como Ö.",
                },
                {
                    p: "`----` é o sinal de CH no n.º 131, e a tabela do jornal oficial da Türkiye tem-no como ch. O turco não escreve ch. Lido em turco, `----` é Ş.",
                },
                { h: "Letras fora da tabela" },
                {
                    p: "Ç e Ğ não têm sinal; são enviadas como C e G, sem os seus diacríticos, e lidas de volta como essas letras. A tabela do Ministério também não tem nenhuma linha para Ç, Ğ ou İ. O ı sem ponto é enviado com o sinal de I, `..`. Em turco, a maiúscula de ı é I e a maiúscula de i é İ; ambas são enviadas como `..` e lidas de volta como I. Esta é uma escolha do próprio tradutor.",
                },
                { chart: "sentAs" },
                PLAIN,
                { h: "Fontes" },
                {
                    sources: [
                        ITU_1958,
                        {
                            title: "Resmî Gazete, 29 Kasım 1965, Sayı 12163",
                            by: "Jornal oficial da Türkiye — o decreto (Kararname) que aprova os Regulamentos Telegráfico e Telefónico anexos à Convenção Internacional das Telecomunicações",
                            url: "https://www.resmigazete.gov.tr/arsiv/12163.pdf",
                            note: "N.º 131 (p. 11) — letras e sinais entre os países que os aceitem, em turco ao lado do texto francês",
                        },
                        {
                            title: "Mors Kodlu Haberleşme (840UH0103)",
                            by: "Ministério da Educação Nacional da Türkiye (Millî Eğitim Bakanlığı), Ancara, 2012 — um módulo para escolas profissionais",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller_pdf/Mors%20Kodlu%20Haberle%C5%9Fme.pdf",
                            note: "p. 5, «ülkemizde Ş,Ö,Ü gibi harfler … bu alfabeye eklenmiştir»; p. 6, figura 1.2 «Mors alfabesi»",
                        },
                        {
                            title: "Haberleşme Teknikleri",
                            by: "Ministério da Educação Nacional da Türkiye (Millî Eğitim Bakanlığı), Ancara, 2015 — um módulo para escolas profissionais",
                            url: "https://megep.meb.gov.tr/mte_program_modul/moduller/Haberle%C5%9Fme%20Teknikleri.pdf",
                            note: "Figura 2.2 «Mors alfabesi» — a mesma tabela",
                        },
                        ...ITU_SOURCES,
                    ],
                },
            ],
        },
        vietnamese: {
            title: "Vietnamita",
            summary: "Grafia telegráfica — Decreto n.º 44-CP (1961) do Conselho de Governo do Vietname, artigo 30.º",
            blocks: [
                { h: "Em que se baseia" },
                {
                    p: "Não encontrámos nenhum documento que defina uma tabela Morse para o vietnamita. O regulamento telegráfico do Vietname mandava que um telegrama sem diacríticos escrevesse por extenso, com as letras de A a Z, as letras com diacríticos e as marcas de tom. O tradutor chama a essa forma de escrever a grafia telegráfica. Escreve as letras vietnamitas na grafia telegráfica e envia-as com os sinais da norma internacional (ITU-R M.1677-1). As letras, os algarismos, a pontuação e a temporização são os da norma internacional.",
                },
                {
                    p: "A grafia é a do artigo 30.º do regulamento de exploração e utilização do telégrafo e do telefone, promulgado pelo Decreto n.º 44-CP, de 24 de abril de 1961, do Conselho de Governo do Vietname (Hội đồng Chính phủ). O artigo manda que um telegrama escrito em vietnamita tenha os seus diacríticos bem legíveis ou, caso contrário, use as letras abaixo em vez dos diacríticos.",
                },
                { chart: "sentAs" },
                { chart: "tones" },
                {
                    p: "Como đ se escreve D, um d sem diacrítico escreve-se Z. Ư é W e ơ é OW, mas os dois juntos, ươ, são WO. Assim, Việt Nam segue como VIEETJ NAM, Đức como DWCS, du lịch como ZU LICHJ e người como NGWOIF.",
                },
                { h: "O regulamento hoje" },
                {
                    p: "Este regulamento foi substituído pelo do Decreto n.º 94-CP (1973). O artigo 32.º do novo diz apenas que um telegrama em vietnamita deve ter os diacríticos ou usar letras em vez deles, e não indica as letras. O tradutor leu os dois decretos tal como uma base de dados jurídica privada os transcreve; não encontrámos uma imagem do jornal oficial. Também não encontrámos uma regra em vigor que defina esta grafia: é a forma como se enviava texto no tempo do telégrafo, não uma regra em vigor.",
                },
                { h: "O que o tradutor decidiu" },
                {
                    p: "O que o regulamento não diz, decidiu-o o tradutor.",
                },
                {
                    list: [
                        "Onde fica a letra de uma marca de tom — o regulamento diz apenas que uma letra substitui uma marca de tom, não onde se põe a letra. O tradutor põe-na no fim da palavra: as letras da palavra ficam pela ordem em que se escrevem, e a letra do tom vem depois delas (Hoàng como HOANGF). Em palavras unidas por hífenes, vai no fim de cada parte (Tổng-chủ-giáo como TOONGR-CHUR-GIAOS).",
                        "Texto com palavras de outra língua — o regulamento fala de um telegrama escrito em vietnamita e não diz o que se faz com palavras de outra língua. Quando um texto não tem nenhum diacrítico vietnamita, o tradutor considera que não há nada a escrever por extenso e envia-o como está escrito, o seu d como D (radio como RADIO). Quando tem pelo menos um, o tradutor considera o texto vietnamita e envia cada d como Z, também numa palavra de outra língua (đài radio como DAIF RAZIO).",
                        "Todo o texto que passa a código Morse — o regulamento trata de telegramas. Usar a sua grafia para todo o texto que passa a código Morse é uma escolha do próprio tradutor.",
                    ],
                },
                {
                    p: "O código Morse é lido de volta como as letras da grafia: `...- .. . . - .---` é VIEETJ. Não encontrámos nenhum documento que defina regras para converter a grafia de volta em letras com diacríticos. Saber se OO é Ô ou duas letras O, e se um S no fim de uma palavra é um tom ou uma letra, só é possível conhecendo a palavra, por isso o tradutor não a converte de volta.",
                },
                {
                    p: "As letras são escritas na grafia telegráfica quando o «Idioma do código Morse» é vietnamita. Lidas noutro idioma, as letras vietnamitas seguem sem os seus diacríticos (Việt como VIET). Em vietnamita, É é E com o tom sắc, por isso segue como E e um S no fim da palavra, não como o É `..-..` da norma internacional. Uma letra com um diacrítico que o vietnamita não escreve (Ñ, Ü) é enviada sem o diacrítico.",
                },
                {
                    p: "O tradutor considera uma sequência de letras latinas como uma palavra. Quando as palavras não estão escritas separadas e uma tem duas marcas de tom, as duas letras vão para o fim dela, por ordem (Hànội como HANOOIFJ).",
                },
                { h: "Fontes" },
                {
                    sources: [
                        {
                            title: "Nghị định số 44-CP ngày 24-4-1961 ban hành điều lệ khai thác và sử dụng điện báo và điện thoại",
                            by: "Conselho de Governo (Hội đồng Chính phủ) da República Democrática do Vietname; substituído em 1973 — tal como transcrito pela base de dados jurídica privada caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/122043-nghi-dinh-44-cp-nam-1961-ve-dieu-le-khai-thac-va-su-dung-dien-bao-va-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artigo 30.º do regulamento — as letras usadas em vez dos diacríticos",
                        },
                        {
                            title: "Nghị định số 94-CP ngày 7-5-1973 ban hành Điều lệ thông tin điện báo và Điều lệ thông tin điện thoại",
                            by: "Conselho de Governo (Hội đồng Chính phủ) da República Democrática do Vietname — tal como transcrito pela base de dados jurídica privada caselaw.vn",
                            url: "https://caselaw.vn/van-ban-phap-luat/121900-nghi-dinh-94-cp-nam-1973-ve-dieu-le-thong-tin-dien-bao-va-dieu-le-thong-tin-dien-thoai-do-hoi-dong-chinh-phu-ban-hanh",
                            note: "Artigo 2.º — substitui o regulamento de 1961; artigo 32.º do regulamento telegráfico, «phải đánh dấu hoặc dùng chữ cái thay dấu»",
                        },
                        M1677,
                    ],
                },
            ],
        },
    },
    groups: {
        letters: "Letras",
        figures: "Algarismos",
        marks: "Pontuação e símbolos",
        signals: "Sinais de serviço",
        consonants: "Consoantes",
        vowels: "Vogais",
        joined: "Letras enviadas como as letras que as compõem",
        kana: "Kana",
        voiced: "Kana enviados com ゛ ou ゜",
        sentAs: "Letras fora da tabela, enviadas como outra",
        tones: "Marcas de tom",
        signs: "Símbolos",
    },
    signals: {
        understood: "Compreendido",
        error: "Erro",
        invitationToTransmit: "Convite para transmitir",
        wait: "Espera",
        endOfWork: "Fim do trabalho",
        starting: "Sinal de início",
    },
    code: "Sinal",
    sameAs: "No código internacional",
    madeOf: "Enviado como",
};
